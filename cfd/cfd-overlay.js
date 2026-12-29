import { buildUI } from './cfd-ui.js';
// 가스 확산(CFD) 볼륨 오버레이 - Needle Engine 빌드 결과물(demo.nambu)에 덧붙이는 독립 모듈
// 방식: modhouse.cyborg007.com 과 같다 - 농도 볼륨의 Z 슬라이스를 타일로 늘어놓은 아틀라스를 H.264 mp4 로 굽고,
//       <video> 디코딩 결과(VideoTexture)를 레이마칭 셰이더가 2D 타일 두 장 보간으로 3D 처럼 샘플링한다.
// 데이터: ./data/manifest.json(조합 목록) -> <Case>_<Wind>.json (layout) + .mp4, 좌표 정합: ./data/calib.json (현장 m -> L_MainDT_All 로컬)
const BASE = new URL('./data/', import.meta.url);

// 단계 경계·색 - UE DT_CfdTypes.h(케이스별 ppm 경계) · DT_CfdConcentrationLegend.cpp(SwatchColors) 와 같은 값
const STAGES = {
  NG: { ppm: [10, 500, 5000], colors: ['#FF4400', '#979797', '#000000'] },
  H2: { ppm: [100, 2000, 4000], colors: ['#FF4400', '#979797', '#000000'] },
  Ethanol: { ppm: [25, 1650, 3300], colors: ['#FF4400', '#979797', '#000000'] },
};
const lognorm = (ppm) => Math.min(1, Math.max(0, (Math.log10(ppm) - 1) / 5));

const waitFor = async (fn, ms = 200) => { for (;;) { const v = fn(); if (v) return v; await new Promise((r) => setTimeout(r, ms)); } };

const VERT = /* glsl */`
varying vec3 vObj;
varying vec4 vClip;
void main() {
  vObj = position;
  vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = vClip;
}`;

const FRAG = /* glsl */`
precision highp float;
precision highp sampler3D;
varying vec3 vObj;
varying vec4 vClip;
uniform sampler2D uAtlas;
uniform sampler2D uDepth;
uniform sampler3D uNoise;
uniform float uUseDepth;
uniform vec3 uCamObj;          // 카메라 위치(볼륨 로컬 0..1 공간)
uniform mat4 uObjToWorld;
uniform mat4 uWorldToObj;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uDims;            // nx, ny, nz
uniform vec4 uTile;            // tileW, tileH, pad, cols
uniform vec2 uAtlasSize;       // W, H
uniform float uSteps;
uniform float uDensity;        // 월드(m) 당 소광 계수 배율
uniform float uThreshold;      // 바이트 하한(영상 압축 잡음 컷)
uniform vec3 uStageV;          // 단계 경계(lognorm)
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
uniform vec3 uSunDirObj;       // 태양 쪽 방향, 월드 1m 당 로컬 변화량
uniform vec3 uSunDirWorld;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform float uTime;
uniform vec3 uWind;            // 노이즈 흐름(월드 m/s)
uniform float uNoiseAmt;
uniform float uZGamma;         // 슬라이스 높이 분포(1 = 균등)
uniform float uShell;          // 단계 경계 껍질 강조
uniform float uFloorV;         // 표시 하한(가스별 1단계, lognorm) - NG 10ppm=0, H2 100ppm, 에탄올 25ppm

vec2 tileUV(float k, vec2 vxy) {
  float col = mod(k, uTile.w);
  float row = floor(k / uTile.w);
  vec2 px = vec2(col * uTile.x, row * uTile.y) + uTile.z + clamp(vxy, vec2(0.0), uDims.xy - 1.0) + 0.5;
  return px / uAtlasSize;
}
float sampleByte(vec3 p) {
  vec3 v = p * uDims - 0.5;
  v.z = pow(clamp(p.z, 0.0, 1.0), 1.0 / uZGamma) * uDims.z - 0.5;   // 비균등 슬라이스(아래 촘촘)
  float kz = clamp(v.z, 0.0, uDims.z - 1.0);
  float k0 = floor(kz);
  float k1 = min(k0 + 1.0, uDims.z - 1.0);
  float a = texture2D(uAtlas, tileUV(k0, v.xy)).r;
  float b = texture2D(uAtlas, tileUV(k1, v.xy)).r;
  return mix(a, b, kz - k0) * 255.0;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// lognorm(0..1) -> 소광 계수(월드 m 당). 외곽은 부드럽게 0 으로, 1단계 옅은 연무 -> 2·3단계 짙은 연기
// 단계마다 밀도를 계단처럼 올리고, 각 단계 경계(10/500/5,000ppm)에 얇은 껍질을 더해 기준 영상의 등면처럼 모양이 읽히게 한다
float sigmaOf(float v) {
  float s2 = smoothstep(uStageV.y - 0.03, uStageV.y + 0.03, v);
  float s3 = smoothstep(uStageV.z - 0.03, uStageV.z + 0.03, v);
  float fl = smoothstep(uFloorV - 0.03, uFloorV + 0.01, v);   // 하한 바로 아래 성긴 원본(H2 원거리 등)이 점처럼 끊기지 않게 부드럽게
  float body = 0.04 * fl * smoothstep(uFloorV, uFloorV + 0.05, v) + 0.5 * s2 + 2.4 * s3;
  float shell = 0.35 * fl * exp(-pow((v - uFloorV - 0.03) / 0.035, 2.0))
              + 0.8 * exp(-pow((v - uStageV.y) / 0.04, 2.0))
              + 1.4 * exp(-pow((v - uStageV.z) / 0.04, 2.0));
  return uDensity * (body + uShell * shell);
}
float detail(vec3 w) {
  vec3 q = w - uWind * uTime;
  float n = texture(uNoise, q * 0.09).r;
  return mix(1.0, 0.4 + 1.2 * n, uNoiseAmt);
}
vec3 albedoOf(float v) {
  vec3 c = mix(uC1, uC2, smoothstep(uStageV.y - 0.03, uStageV.y + 0.03, v));
  return mix(c, uC3, smoothstep(uStageV.z - 0.03, uStageV.z + 0.03, v));
}
// 태양 쪽 투과율: 짧은 그림자 레이(월드 0.25~4.5m = 현장 약 4~70m)
float sunTransmittance(vec3 p) {
  float od = 0.0;
  float s = 0.25;
  for (int k = 0; k < 5; k++) {
    vec3 q = p + uSunDirObj * s;
    if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) break;
    float b = sampleByte(q);
    if (b > uThreshold) od += sigmaOf((b - 1.0) / 254.0) * s * 0.6;
    s *= 1.8;
  }
  return exp(-od);
}

void main() {
  vec3 ro = uCamObj;
  vec3 rd = normalize(vObj - ro);
  vec3 inv = 1.0 / (rd + vec3(1e-7));
  vec3 t0 = (vec3(0.0) - ro) * inv, t1 = (vec3(1.0) - ro) * inv;
  vec3 tmn = min(t0, t1), tmx = max(t0, t1);
  float tNear = max(max(max(tmn.x, tmn.y), tmn.z), 0.0);
  float tFar = min(min(tmx.x, tmx.y), tmx.z);
  // 장면 깊이로 가림 - 건물 뒤 가스는 안 보이게
  if (uUseDepth > 0.5) {
    vec2 suv = vClip.xy / vClip.w * 0.5 + 0.5;
    float d = texture2D(uDepth, suv).r;
    if (d < 1.0) {
      vec4 vpos = uInvProj * vec4(suv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vpos /= vpos.w;
      vec4 op = uWorldToObj * (uCamWorld * vpos);
      tFar = min(tFar, dot(op.xyz - ro, rd));
    }
  }
  if (tFar <= tNear) discard;
  vec3 rdWorld = (uObjToWorld * vec4(rd, 0.0)).xyz;
  float worldPerT = length(rdWorld);
  rdWorld /= worldPerT;
  // 헤니-그린스타인 위상(전방 산란) - 해를 등진 가스 가장자리가 밝게 빛난다
  float mu = dot(rdWorld, uSunDirWorld);
  float g = 0.25;
  float phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.25;
  float dt = (tFar - tNear) / uSteps;
  float t = tNear + dt * hash(gl_FragCoord.xy);
  vec3 col = vec3(0.0); float trans = 1.0;
  for (int i = 0; i < 512; i++) {
    if (float(i) >= uSteps || trans < 0.02) break;
    vec3 p = ro + rd * t;
    float b = sampleByte(p);
    if (b > uThreshold) {
      float v = (b - 1.0) / 254.0;
      vec3 w = (uObjToWorld * vec4(p, 1.0)).xyz;
      float sig = sigmaOf(v) * detail(w);
      if (sig > 1e-4) {
        float a = 1.0 - exp(-sig * dt * worldPerT);
        vec3 alb = albedoOf(v);
        float h = clamp(p.z * 3.0, 0.0, 1.0);                 // 높을수록 하늘빛, 낮을수록 지면 반사
        vec3 amb = mix(uGroundColor, uSkyColor, 0.5 + 0.5 * h) * 0.55;
        vec3 light = uSunColor * sunTransmittance(p) * (0.55 + 1.2 * phase) + amb;
        col += trans * a * alb * light;
        trans *= 1.0 - a;
      }
    }
    t += dt;
  }
  float alpha = 1.0 - trans;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col / alpha, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 진행·오류 안내 - POI 를 누르기 전에는 숨긴다(오류만 보인다)
const boot = document.createElement('div');
boot.id = 'cfd-boot';
boot.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483000;width:340px;padding:12px 16px;border-radius:12px;background:rgba(16,22,29,.9);color:#ffb5ae;font:13px/1.45 Pretendard,system-ui,sans-serif;display:none';
(document.body ? Promise.resolve() : new Promise((r) => addEventListener('DOMContentLoaded', r, { once: true }))).then(() => document.body.appendChild(boot));
const fail = (msg) => { boot.textContent = '가스 확산: ' + msg; boot.style.display = ''; console.error('[CFD]', msg); };

const WIND_KO = { East: '동풍', West: '서풍', South: '남풍', North: '북풍' };
const WIND_ORDER = ['East', 'West', 'South', 'North'];
// 노이즈 흐름 방향(L_MainDT_All 로컬 = 장면 월드 축과 같음): 현장 +x = 로컬 +x, 현장 +y(북) = 로컬 -z
const WIND_FLOW = { East: [-0.35, 0.02, 0], West: [0.35, 0.02, 0], North: [0, 0.02, 0.35], South: [0, 0.02, -0.35] };
const gasOf = (c) => (c.includes('H2') ? 'H2' : c.includes('Ethanol') ? 'Ethanol' : 'NG');

async function main() {
  const THREE = await waitFor(() => globalThis.THREE);
  const Needle = await waitFor(() => globalThis.Needle);
  const ctx = await waitFor(() => {
    const c = Needle.Context?.Current || document.querySelector('needle-engine')?.context;
    return c && c.scene && c.scene.getObjectByName('L_MainDT_All') && c.mainCamera ? c : null;
  }, 300);
  const [manifest, calib] = await Promise.all([
    fetch(new URL('manifest.json', BASE)).then((r) => r.json()),
    fetch(new URL('calib.json', BASE)).then((r) => r.json()),
  ]);

  // 깊이 프리패스(절반 해상도)
  const depthRT = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: true });
  depthRT.depthTexture = new THREE.DepthTexture(2, 2, THREE.UnsignedIntType);
  const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });
  const blank = new THREE.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true;

  const uniforms = {
    uAtlas: { value: blank }, uDepth: { value: depthRT.depthTexture }, uUseDepth: { value: 1 },
    uCamObj: { value: new THREE.Vector3() }, uObjToWorld: { value: new THREE.Matrix4() }, uWorldToObj: { value: new THREE.Matrix4() },
    uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() },
    uDims: { value: new THREE.Vector3(1, 1, 1) }, uTile: { value: new THREE.Vector4(1, 1, 0, 1) }, uAtlasSize: { value: new THREE.Vector2(1, 1) },
    uSteps: { value: 320 }, uDensity: { value: 1.0 }, uThreshold: { value: 3.0 },
    uStageV: { value: new THREE.Vector3() }, uFloorV: { value: 0 },
    // 범례 색(1단계 주황 / 2단계 회색 / 3단계 검정)의 색조를 유지한 연기 알베도 - 순색 그대로면 플라스틱처럼 보인다
    uC1: { value: new THREE.Color('#FF4400').lerp(new THREE.Color(1.0, 0.75, 0.55), 0.12) },
    uC2: { value: new THREE.Color('#979797').multiplyScalar(0.85) },
    uC3: { value: new THREE.Color(0.025, 0.022, 0.02) },
    uNoise: { value: makeNoise(THREE) }, uNoiseAmt: { value: 0.25 }, uZGamma: { value: 1 }, uShell: { value: 1 }, uTime: { value: 0 },
    uWind: { value: new THREE.Vector3(-0.35, 0.02, 0) },
    uSunDirObj: { value: new THREE.Vector3(0, 0, 1) }, uSunDirWorld: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(1.0, 0.95, 0.86).multiplyScalar(1.6) },
    uSkyColor: { value: new THREE.Color(0.55, 0.64, 0.78) }, uGroundColor: { value: new THREE.Color(0.32, 0.31, 0.29) },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false, toneMapped: true });
  const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0.5, 0.5, 0.5);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CFD_Volume'; mesh.frustumCulled = false; mesh.renderOrder = 1000; mesh.raycast = () => {}; mesh.visible = false;
  const parent = ctx.scene.getObjectByName(calib.parentNode);
  const m = calib.siteToLocalRowMajor;
  const siteToLocal = new THREE.Matrix4().set(...m[0], ...m[1], ...m[2], ...m[3]);
  const heightOffset = { v: 0 }, siteOffset = { x: 0, y: 0, z: 0 };   // siteOffset = 현장 m(동 +x · 북 +y · 위 +z), 케이스별 위치 조정
  let bounds = [[0, 1], [0, 1], [0, 1]];
  const applyPlacement = () => {
    const [bx, by, bz] = bounds;
    const box = new THREE.Matrix4().makeTranslation(bx[0], by[0], bz[0]).multiply(new THREE.Matrix4().makeScale(bx[1] - bx[0], by[1] - by[0], bz[1] - bz[0]));
    mesh.matrix.copy(new THREE.Matrix4().makeTranslation(0, heightOffset.v, 0).multiply(siteToLocal).multiply(new THREE.Matrix4().makeTranslation(siteOffset.x, siteOffset.y, siteOffset.z)).multiply(box));
    mesh.matrixAutoUpdate = false; mesh.matrixWorldNeedsUpdate = true;
  };
  parent.add(mesh);

  const size = new THREE.Vector2(), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmp = new THREE.Matrix4();
  let sunLight = null, noDepth = null, noDepthAge = 0;
  Needle.onBeforeRender(() => {
    if (!mesh.visible) return;
    const r = ctx.renderer, cam = ctx.mainCamera;
    mesh.updateMatrixWorld(true);
    uniforms.uObjToWorld.value.copy(mesh.matrixWorld);
    uniforms.uWorldToObj.value.copy(tmp.copy(mesh.matrixWorld).invert());
    uniforms.uCamObj.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(uniforms.uWorldToObj.value);
    uniforms.uInvProj.value.copy(cam.projectionMatrixInverse);
    uniforms.uCamWorld.value.copy(cam.matrixWorld);
    uniforms.uTime.value = performance.now() / 1000;
    const sun = sunLight || (sunLight = ctx.scene.getObjectByProperty('isDirectionalLight', true));
    if (sun?.target) {
      const d = sun.getWorldPosition(tmpV).sub(sun.target.getWorldPosition(tmpV2)).normalize();
      uniforms.uSunDirWorld.value.copy(d);
      // 방향 벡터(월드 1m)를 로컬로: 선형부만 적용, 정규화하지 않는다
      const e = uniforms.uWorldToObj.value.elements;
      uniforms.uSunDirObj.value.set(e[0] * d.x + e[4] * d.y + e[8] * d.z, e[1] * d.x + e[5] * d.y + e[9] * d.z, e[2] * d.x + e[6] * d.y + e[10] * d.z);
    }
    if (uniforms.uUseDepth.value > 0.5) {
      r.getDrawingBufferSize(size);
      const w = Math.max(1, size.x >> 1), h = Math.max(1, size.y >> 1);
      if (depthRT.width !== w || depthRT.height !== h) depthRT.setSize(w, h);
      const prevRT = r.getRenderTarget(), prevOverride = ctx.scene.overrideMaterial, prevShadow = r.shadowMap.enabled, prevAuto = r.autoClear;
      mesh.visible = false;
      // 실제 화면에서 깊이를 쓰지 않는 것(하늘 돔·연기 셰이더 판 등)은 가림에서 뺀다 - overrideMaterial 은 원래 재질의 depthWrite 를 무시한다
      if (!noDepth || ++noDepthAge > 120) { noDepth = []; noDepthAge = 0; ctx.scene.traverse((o) => { if (o !== mesh && (o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.visible && [].concat(o.material).every((m) => !m || m.depthWrite === false || m.colorWrite === false)) noDepth.push(o); }); }
      const hid = []; for (const o of noDepth) if (o.visible) { o.visible = false; hid.push(o); }
      ctx.scene.overrideMaterial = depthOnly; r.shadowMap.enabled = false; r.autoClear = true;
      r.setRenderTarget(depthRT); r.clear(); r.render(ctx.scene, cam);
      r.setRenderTarget(prevRT); ctx.scene.overrideMaterial = prevOverride; r.shadowMap.enabled = prevShadow; r.autoClear = prevAuto;
      for (const o of hid) o.visible = true;
      mesh.visible = true;
    }
  });

  // ── 조합(케이스 x 방위) 불러오기: 한 번에 영상 하나만 들고 있는다(메모리) ──
  const layoutCache = new Map();
  let cur = null, loadSerial = 0;
  const unloadVideo = () => {
    if (!cur?.video) return;
    cur.video.pause(); cur.tex?.dispose(); cur.video.removeAttribute('src'); cur.video.load();
    cur.video = null; cur.tex = null; uniforms.uAtlas.value = blank;
  };
  async function load(key, onProgress) {
    const serial = ++loadSerial;
    if (cur?.key === key && cur.video) return cur;   // 같은 조합으로 돌아오면 다시 받지 않는다
    const entry = manifest.combos.find((c) => c.key === key);
    if (!entry) throw new Error(`${key} 데이터 없음`);
    const layout = layoutCache.get(key) || await fetch(new URL(entry.json, BASE)).then((r) => r.json());
    layoutCache.set(key, layout);
    if (serial !== loadSerial) return null;
    unloadVideo();
    const video = document.createElement('video');
    video.muted = true; video.playsInline = true; video.loop = false; video.preload = 'auto'; video.crossOrigin = 'anonymous';
    video.src = new URL(layout.video, BASE).href;
    const onProg = () => { try { const b = video.buffered; if (b.length && video.duration) onProgress?.(b.end(b.length - 1) / video.duration); } catch {} };
    video.addEventListener('progress', onProg);
    await new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error('영상 로드 시간 초과(60초)')), 60000);
      video.addEventListener('loadeddata', () => { clearTimeout(to); res(); }, { once: true });
      video.addEventListener('error', () => { clearTimeout(to); rej(new Error(`영상 디코딩/로드 실패 (코드 ${video.error?.code ?? '?'}) - 이 브라우저가 ${layout.width}×${layout.height} H.264 를 못 열 수 있음`)); }, { once: true });
      video.load();
    });
    video.removeEventListener('progress', onProg);
    if (serial !== loadSerial) { video.removeAttribute('src'); video.load(); return null; }
    const tex = new THREE.VideoTexture(video);
    tex.flipY = false; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.colorSpace = THREE.NoColorSpace;
    const gas = gasOf(layout.case), stage = STAGES[gas], sv = stage.ppm.map(lognorm);
    uniforms.uAtlas.value = tex;
    uniforms.uDims.value.set(...layout.dimensions);
    uniforms.uTile.value.set(layout.tileLayout.tileWidth, layout.tileLayout.tileHeight, layout.tileLayout.padding, layout.tileLayout.columns);
    uniforms.uAtlasSize.value.set(layout.width, layout.height);
    uniforms.uZGamma.value = layout.zWarp?.gamma ?? 1;
    uniforms.uStageV.value.set(...sv); uniforms.uFloorV.value = sv[0];
    uniforms.uWind.value.set(...(WIND_FLOW[layout.wind] || WIND_FLOW.East));
    bounds = layout.boundsSiteM; applyPlacement();
    cur = { key, layout, video, tex, gas, stage, times: layout.timesSeconds, N: layout.frames };
    return cur;
  }

  globalThis.__cfd = { uniforms, mesh, heightOffset, applyPlacement, manifest, get cur() { return cur; }, get video() { return cur?.video; }, get layout() { return cur?.layout; } };   // 확인·조정용
  const spread = await fetch(new URL('spread.json', BASE)).then((r) => r.json()).catch(() => null);   // 범례 확산 거리(UE 표 이식)
  buildUI({ THREE, ctx, manifest, uniforms, mesh, heightOffset, siteOffset, applyPlacement, load, getCur: () => cur, findComponent, STAGES, gasOf, spread });
  console.log('[CFD] overlay ready', manifest.combos.map((c) => c.key).join(', '));
}

// 이음매 없는 3D 값 노이즈(32^3) - 박스 블러 3회로 부드럽게
function makeNoise(THREE) {
  const N = 32; let a = new Float32Array(N * N * N);
  let seed = 7; for (let i = 0; i < a.length; i++) { seed = (seed * 1664525 + 1013904223) >>> 0; a[i] = seed / 4294967296; }
  const idx = (x, y, z) => ((z + N) % N) * N * N + ((y + N) % N) * N + ((x + N) % N);
  for (let pass = 0; pass < 3; pass++) for (let axis = 0; axis < 3; axis++) {
    const b = new Float32Array(a.length);
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let s = 0; for (let k = -1; k <= 1; k++) s += axis === 0 ? a[idx(x + k, y, z)] : axis === 1 ? a[idx(x, y + k, z)] : a[idx(x, y, z + k)];
      b[idx(x, y, z)] = s / 3;
    }
    a = b;
  }
  let lo = Infinity, hi = -Infinity; for (const v of a) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const u8 = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u8[i] = Math.round((a[i] - lo) / (hi - lo) * 255);
  const t = new THREE.Data3DTexture(u8, N, N, N);
  t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

function findComponent(obj, pred) {
  for (let o = obj; o; o = o.parent) {
    const list = o.userData?.components || o.components || [];
    for (const c of list) if (pred(c)) return c;
  }
  return null;
}

main().catch((e) => fail('실패 - ' + (e?.message || e)));

import{buildUI as oe}from"./cfd-ui.js";import{createQuality as ae}from"./cfd-quality.js";const O=new URL("./data/",import.meta.url),B={NG:{ppm:[10,500,5e3],colors:["#FF4400","#979797","#000000"]},H2:{ppm:[100,2e3,4e3],colors:["#FF4400","#979797","#000000"]},Ethanol:{ppm:[25,1650,3300],colors:["#FF4400","#979797","#000000"]}},re=e=>Math.min(1,Math.max(0,(Math.log10(e)-1)/5)),_=async(e,T=200)=>{for(;;){const r=e();if(r)return r;await new Promise(d=>setTimeout(d,T))}},H=`
varying vec3 vObj;
varying vec4 vClip;
void main() {
  vObj = position;
  vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = vClip;
}`,I=`
#ifndef SUN_N
#define SUN_N 5
#define SUN_GROW 1.8
#define SUN_W 0.6
#define AO_N 3
#define AO_S 0.15
#define AO_W 1.0
#endif
precision highp float;
precision highp sampler3D;
varying vec3 vObj;
varying vec4 vClip;
uniform sampler2D uAtlas;
uniform sampler2D uDepth;
uniform sampler3D uNoise;
uniform float uUseDepth;
uniform vec3 uCamObj;
uniform mat4 uObjToWorld;
uniform mat4 uWorldToObj;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uDims;
uniform vec4 uTile;
uniform vec2 uAtlasSize;
uniform float uSteps;
uniform float uDensity;
uniform float uThreshold;
uniform vec3 uStageV;
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
uniform vec3 uSunDirObj;
uniform vec3 uSunDirWorld;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform float uTime;
uniform vec3 uWind;
uniform float uNoiseAmt;
uniform float uZGamma;
uniform float uShell;
uniform float uFloorV;
uniform float uS1Base;
uniform float uS1Ramp;
uniform float uTopV;
uniform float uS1Shade;
uniform float uHalo;
uniform float uHaloV;
uniform float uShadowGain;
uniform float uAoGain;
uniform vec3 uUpObj;
uniform float uGroundTol;
uniform vec2 uDepthTexel;
uniform float uShadowFloor;
uniform float uS1Cap;
uniform float uErode;
uniform float uWispScale;
uniform float uWarp;
vec2 tileUV(float k, vec2 vxy) {
float col = mod(k, uTile.w);
float row = floor(k / uTile.w);
vec2 px = vec2(col * uTile.x, row * uTile.y) + uTile.z + clamp(vxy, vec2(0.0), uDims.xy - 1.0) + 0.5;
return px / uAtlasSize;
}
float sampleByte(vec3 p) {
vec3 v = p * uDims - 0.5;
v.z = pow(clamp(p.z, 0.0, 1.0), 1.0 / uZGamma) * uDims.z - 0.5;
float kz = clamp(v.z, 0.0, uDims.z - 1.0);
float k0 = floor(kz);
float k1 = min(k0 + 1.0, uDims.z - 1.0);
float a = texture2D(uAtlas, tileUV(k0, v.xy)).r;
float b = texture2D(uAtlas, tileUV(k1, v.xy)).r;
return mix(a, b, kz - k0) * 255.0;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float rampOf(float v) { return clamp((v - uFloorV) / max(uTopV - uFloorV, 0.01), 0.0, 1.0); }
float sigmaOf(float v) {
float s2 = smoothstep(uStageV.y - 0.03, uStageV.y + 0.03, v);
float s3 = smoothstep(uStageV.z - 0.03, uStageV.z + 0.03, v);
float fl = smoothstep(uFloorV - 0.03, uFloorV + 0.01, v);
float r = rampOf(v);
float s1 = min(0.04 * uS1Base * (1.0 + uS1Ramp * r * sqrt(r)), uS1Cap);
float halo = uHalo * 0.04 * smoothstep(uHaloV - 0.02, uHaloV + 0.04, v) * (1.0 - fl);
float body = s1 * fl * smoothstep(uFloorV, uFloorV + 0.05, v) + halo + 0.5 * s2 + 2.4 * s3;
float shell = 0.35 * fl * exp(-pow((v - uFloorV - 0.03) / 0.035, 2.0))
+ 0.8 * exp(-pow((v - uStageV.y) / 0.04, 2.0))
+ 1.4 * exp(-pow((v - uStageV.z) / 0.04, 2.0));
return uDensity * (body + uShell * shell);
}
float fbm(vec3 q) {
return texture(uNoise, q).r * 0.55 + texture(uNoise, q * 2.03 + 0.31).r * 0.3 + texture(uNoise, q * 4.11 + 0.67).r * 0.15;
}
float detail(vec3 w, float v) {
vec3 q = w - uWind * uTime;
if (uErode <= 0.0 && uWarp <= 0.0) return mix(1.0, 0.4 + 1.2 * texture(uNoise, q * 0.09).r, uNoiseAmt);
vec3 wq = q * 0.045 + vec3(0.0, -uTime * 0.004, 0.0);
vec3 warp = vec3(texture(uNoise, wq).r, texture(uNoise, wq + 0.5).r, texture(uNoise, wq + 0.25).r) - 0.5;
float n = fbm(q * 0.09 * uWispScale + warp * uWarp + vec3(0.0, -uTime * 0.02, 0.0));
float base = mix(1.0, 0.4 + 1.2 * n, uNoiseAmt);
if (uErode <= 0.0) return base;
float edge = 1.0 - smoothstep(0.0, 0.55, rampOf(v));
float th = uErode * edge;
return base * smoothstep(th - 0.12, th + 0.18, n) * (1.0 + 0.6 * uErode * edge);
}
vec3 albedoOf(float v) {
vec3 c1 = uC1 * (1.0 - uS1Shade * rampOf(v));
vec3 c = mix(c1, uC2, smoothstep(uStageV.y - 0.03, uStageV.y + 0.03, v));
return mix(c, uC3, smoothstep(uStageV.z - 0.03, uStageV.z + 0.03, v));
}
float sunTransmittance(vec3 p) {
float od = 0.0;
float s = 0.25;
for (int k = 0; k < SUN_N; k++) {
vec3 q = p + uSunDirObj * s;
if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) break;
float b = sampleByte(q);
if (b > uThreshold) od += sigmaOf((b - 1.0) / 254.0) * s * SUN_W;
s *= SUN_GROW;
}
return mix(uShadowFloor, 1.0, exp(-od * uShadowGain));
}
float skyOcclusion(vec3 p) {
if (uAoGain <= 0.0) return 1.0;
float od = 0.0, s = AO_S;
for (int k = 0; k < AO_N; k++) {
vec3 q = p + uUpObj * s;
if (q.z > 1.0) break;
float b = sampleByte(q);
if (b > uThreshold) od += sigmaOf((b - 1.0) / 254.0) * s * AO_W;
s *= 2.0;
}
return exp(-od * uAoGain);
}
vec3 depthToWorld(vec2 suv, float d) {
vec4 vpos = uInvProj * vec4(suv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
return (uCamWorld * (vpos / vpos.w)).xyz;
}
void main() {
vec3 ro = uCamObj;
vec3 rd = normalize(vObj - ro);
vec3 inv = 1.0 / (rd + vec3(1e-7));
vec3 t0 = (vec3(0.0) - ro) * inv, t1 = (vec3(1.0) - ro) * inv;
vec3 tmn = min(t0, t1), tmx = max(t0, t1);
float tNear = max(max(max(tmn.x, tmn.y), tmn.z), 0.0);
float tFar = min(min(tmx.x, tmx.y), tmx.z);
if (uUseDepth > 0.5) {
vec2 suv = vClip.xy / vClip.w * 0.5 + 0.5;
float d = texture2D(uDepth, suv).r;
if (d < 1.0) {
vec3 wp = depthToWorld(suv, d);
vec4 op = uWorldToObj * vec4(wp, 1.0);
float tHit = dot(op.xyz - ro, rd);
if (uGroundTol > 0.0) {
float dx = texture2D(uDepth, suv + vec2(uDepthTexel.x, 0.0)).r, dy = texture2D(uDepth, suv + vec2(0.0, uDepthTexel.y)).r;
if (dx < 1.0 && dy < 1.0) {
vec3 n = normalize(cross(depthToWorld(suv + vec2(uDepthTexel.x, 0.0), dx) - wp, depthToWorld(suv + vec2(0.0, uDepthTexel.y), dy) - wp));
float up = abs(n.y);
if (up > 0.8) {
vec3 rw = (uObjToWorld * vec4(rd, 0.0)).xyz;
float wpt = length(rw), dn = max(0.25, -rw.y / wpt);
tHit += uGroundTol / dn / wpt;
}
}
}
tFar = min(tFar, tHit);
}
}
if (tFar <= tNear) discard;
vec3 rdWorld = (uObjToWorld * vec4(rd, 0.0)).xyz;
float worldPerT = length(rdWorld);
rdWorld /= worldPerT;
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
float sig = sigmaOf(v) * detail(w, v);
if (sig > 1e-4) {
float a = 1.0 - exp(-sig * dt * worldPerT);
vec3 alb = albedoOf(v);
float h = clamp(p.z * 3.0, 0.0, 1.0);
vec3 amb = mix(uGroundColor, uSkyColor, 0.5 + 0.5 * h) * 0.55 * skyOcclusion(p);
vec3 light = uSunColor * sunTransmittance(p) * (0.55 + 1.2 * phase) + amb;
col += trans * a * alb * light;
trans *= 1.0 - a;
}
}
t += dt;
}
float alpha = 1.0 - trans;
#ifdef LOW_RES
gl_FragColor = vec4(col, alpha);
#else
if (alpha < 0.003) discard;
gl_FragColor = vec4(col / alpha, alpha);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#endif
}`,le=e=>{globalThis.__cfdError=e,dispatchEvent(new Event("cfd-error")),console.error("[CFD]",e)},fe={East:"\uB3D9\uD48D",West:"\uC11C\uD48D",South:"\uB0A8\uD48D",North:"\uBD81\uD48D"},de=["East","West","South","North"],Z={East:[-.35,.02,0],West:[.35,.02,0],North:[0,.02,.35],South:[0,.02,-.35]},$=e=>e.includes("H2")?"H2":e.includes("Ethanol")?"Ethanol":"NG";async function ue(){const e=await _(()=>globalThis.THREE),T=await _(()=>globalThis.Needle),r=await _(()=>{const t=T.Context?.Current||document.querySelector("needle-engine")?.context;return t&&t.scene&&t.scene.getObjectByName("L_MainDT_All")&&t.mainCamera?t:null},300),[d,m]=await Promise.all([fetch(new URL("manifest.json",O)).then(t=>t.json()),fetch(new URL("calib.json",O)).then(t=>t.json())]),v=new e.WebGLRenderTarget(2,2,{depthBuffer:!0});v.depthTexture=new e.DepthTexture(2,2,e.UnsignedIntType);const D=new e.MeshBasicMaterial({colorWrite:!1}),W=new e.DataTexture(new Uint8Array(4),1,1);W.needsUpdate=!0;const o={uAtlas:{value:W},uDepth:{value:v.depthTexture},uUseDepth:{value:1},uCamObj:{value:new e.Vector3},uObjToWorld:{value:new e.Matrix4},uWorldToObj:{value:new e.Matrix4},uInvProj:{value:new e.Matrix4},uCamWorld:{value:new e.Matrix4},uDims:{value:new e.Vector3(1,1,1)},uTile:{value:new e.Vector4(1,1,0,1)},uAtlasSize:{value:new e.Vector2(1,1)},uSteps:{value:320},uDensity:{value:1},uThreshold:{value:3},uStageV:{value:new e.Vector3},uFloorV:{value:0},uS1Base:{value:1},uS1Ramp:{value:0},uTopV:{value:.34},uS1Shade:{value:0},uHalo:{value:0},uHaloV:{value:0},uShadowGain:{value:1},uAoGain:{value:0},uGroundTol:{value:0},uS1Cap:{value:10},uShadowFloor:{value:0},uErode:{value:0},uWispScale:{value:1},uWarp:{value:0},uDepthTexel:{value:new e.Vector2(1,1)},uUpObj:{value:new e.Vector3(0,0,1)},uC1:{value:new e.Color("#FF4400").lerp(new e.Color(1,.75,.55),.12)},uC2:{value:new e.Color("#979797").multiplyScalar(.85)},uC3:{value:new e.Color(.025,.022,.02)},uNoise:{value:ne(e)},uNoiseAmt:{value:.25},uZGamma:{value:1},uShell:{value:1},uTime:{value:0},uWind:{value:new e.Vector3(-.35,.02,0)},uSunDirObj:{value:new e.Vector3(0,0,1)},uSunDirWorld:{value:new e.Vector3(0,1,0)},uSunColor:{value:new e.Color(1,.95,.86).multiplyScalar(1.6)},uSkyColor:{value:new e.Color(.55,.64,.78)},uGroundColor:{value:new e.Color(.32,.31,.29)}},i=new e.ShaderMaterial({vertexShader:H,fragmentShader:I,uniforms:o,side:e.BackSide,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!0}),y=new e.BoxGeometry(1,1,1);y.translate(.5,.5,.5);const l=new e.Mesh(y,i);l.name="CFD_Volume",l.frustumCulled=!1,l.renderOrder=1e3,l.raycast=()=>{},l.visible=!1;const S=r.scene.getObjectByName(m.parentNode),p=m.siteToLocalRowMajor,b=new e.Matrix4().set(...p[0],...p[1],...p[2],...p[3]),N={v:0},w={x:0,y:0,z:0},V=[0,0,0];let L=[[0,1],[0,1],[0,1]];const A=()=>{const[t,x,g]=L,u=new e.Matrix4().makeTranslation(t[0],x[0],g[0]).multiply(new e.Matrix4().makeScale(t[1]-t[0],x[1]-x[0],g[1]-g[0]));l.matrix.copy(new e.Matrix4().makeTranslation(0,N.v,0).multiply(b).multiply(new e.Matrix4().makeTranslation(V[0]+w.x,V[1]+w.y,V[2]+w.z)).multiply(u)),l.matrixAutoUpdate=!1,l.matrixWorldNeedsUpdate=!0};S.add(l);const U=new e.Vector2,K=new e.Vector3,Q=new e.Vector3,Y=new e.Matrix4,j=ae({THREE:e,ctx:r,mesh:l,uniforms:o,vert:H,frag:I,getVideo:()=>s?.video});let R=null,F=null,E=0;T.onBeforeRender(()=>{if(j.onFrame(performance.now()),!l.visible)return;const t=r.renderer,x=r.mainCamera;l.updateMatrixWorld(!0),o.uObjToWorld.value.copy(l.matrixWorld),o.uWorldToObj.value.copy(Y.copy(l.matrixWorld).invert()),o.uCamObj.value.setFromMatrixPosition(x.matrixWorld).applyMatrix4(o.uWorldToObj.value),o.uInvProj.value.copy(x.projectionMatrixInverse),o.uCamWorld.value.copy(x.matrixWorld),o.uTime.value=performance.now()/1e3;const g=R||(R=r.scene.getObjectByProperty("isDirectionalLight",!0));if(g?.target){const u=g.getWorldPosition(K).sub(g.target.getWorldPosition(Q)).normalize();o.uSunDirWorld.value.copy(u);const a=o.uWorldToObj.value.elements;o.uSunDirObj.value.set(a[0]*u.x+a[4]*u.y+a[8]*u.z,a[1]*u.x+a[5]*u.y+a[9]*u.z,a[2]*u.x+a[6]*u.y+a[10]*u.z)}{const u=o.uWorldToObj.value.elements;o.uUpObj.value.set(u[4],u[5],u[6])}if(o.uUseDepth.value>.5&&!j.lowDepth){t.getDrawingBufferSize(U);const u=Math.max(1,U.x>>1),a=Math.max(1,U.y>>1);(v.width!==u||v.height!==a)&&(v.setSize(u,a),o.uDepthTexel.value.set(1/u,1/a));const n=t.getRenderTarget(),z=r.scene.overrideMaterial,h=t.shadowMap.enabled,M=t.autoClear;l.visible=!1,(!F||++E>120)&&(F=[],E=0,r.scene.traverse(c=>{c!==l&&(c.isMesh||c.isPoints||c.isLine||c.isSprite)&&c.visible&&[].concat(c.material).every(f=>!f||f.depthWrite===!1||f.colorWrite===!1)&&F.push(c)}));const C=[];for(const c of F)c.visible&&(c.visible=!1,C.push(c));r.scene.overrideMaterial=D,t.shadowMap.enabled=!1,t.autoClear=!0,t.setRenderTarget(v),t.clear(),t.render(r.scene,x),t.setRenderTarget(n),r.scene.overrideMaterial=z,t.shadowMap.enabled=h,t.autoClear=M;for(const c of C)c.visible=!0;l.visible=!0}});const G=new Map;let s=null,k=0;const J=()=>{s?.video&&(s.video.pause(),s.tex?.dispose(),s.video.removeAttribute("src"),s.video.load(),s.video=null,s.tex=null,o.uAtlas.value=W)};async function X(t,x){const g=++k;if(s?.key===t&&s.video)return s;const u=d.combos.find(f=>f.key===t);if(!u)throw new Error(`${t} \uB370\uC774\uD130 \uC5C6\uC74C`);const a=G.get(t)||await fetch(new URL(u.json,O)).then(f=>f.json());if(G.set(t,a),g!==k)return null;J();const n=document.createElement("video");n.muted=!0,n.playsInline=!0,n.loop=!1,n.preload="auto",n.crossOrigin="anonymous",n.src=new URL(a.video,O).href;const z=()=>{try{const f=n.buffered;f.length&&n.duration&&x?.(f.end(f.length-1)/n.duration)}catch{}};if(n.addEventListener("progress",z),await new Promise((f,q)=>{const P=setTimeout(()=>q(new Error("\uC601\uC0C1 \uB85C\uB4DC \uC2DC\uAC04 \uCD08\uACFC(60\uCD08)")),6e4);n.addEventListener("loadeddata",()=>{clearTimeout(P),f()},{once:!0}),n.addEventListener("error",()=>{clearTimeout(P),q(new Error(`\uC601\uC0C1 \uB514\uCF54\uB529/\uB85C\uB4DC \uC2E4\uD328 (\uCF54\uB4DC ${n.error?.code??"?"}) - \uC774 \uBE0C\uB77C\uC6B0\uC800\uAC00 ${a.width}\xD7${a.height} H.264 \uB97C \uBABB \uC5F4 \uC218 \uC788\uC74C`))},{once:!0}),n.load()}),n.removeEventListener("progress",z),g!==k)return n.removeAttribute("src"),n.load(),null;const h=new e.VideoTexture(n);h.flipY=!1,h.generateMipmaps=!1,h.minFilter=h.magFilter=e.LinearFilter,h.colorSpace=e.NoColorSpace,h.needsUpdate=!0,n.addEventListener("seeked",()=>{h.needsUpdate=!0});const M=$(a.case),C=B[M],c=C.ppm.map(re);return o.uAtlas.value=h,o.uDims.value.set(...a.dimensions),o.uTile.value.set(a.tileLayout.tileWidth,a.tileLayout.tileHeight,a.tileLayout.padding,a.tileLayout.columns),o.uAtlasSize.value.set(a.width,a.height),o.uZGamma.value=a.zWarp?.gamma??1,o.uStageV.value.set(...c),o.uFloorV.value=c[0],o.uWind.value.set(...Z[a.wind]||Z.East),V.splice(0,3,...m.caseOffsetSiteM?.[/Case(\d)/.exec(a.case)?.[1]]||[0,0,0]),L=a.boundsSiteM,A(),s={key:t,layout:a,video:n,tex:h,gas:M,stage:C,times:a.timesSeconds,N:a.frames},s}new URLSearchParams(location.search).has("qa")&&(globalThis.__cfd={uniforms:o,mesh:l,heightOffset:N,applyPlacement:A,manifest:d,quality:j,get cur(){return s},get video(){return s?.video},get layout(){return s?.layout}});const ee=await fetch(new URL("spread.json",O)).then(t=>t.json()).catch(()=>null),te=await fetch(new URL("frame.json",O)).then(t=>t.json()).catch(()=>null);oe({THREE:e,ctx:r,manifest:d,uniforms:o,mesh:l,heightOffset:N,siteOffset:w,applyPlacement:A,load:X,getCur:()=>s,findComponent:ie,STAGES:B,gasOf:$,spread:ee,frame:te,quality:j}),console.log("[CFD] overlay ready",d.combos.map(t=>t.key).join(", "))}function ne(e){let r=new Float32Array(32768),d=7;for(let i=0;i<r.length;i++)d=d*1664525+1013904223>>>0,r[i]=d/4294967296;const m=(i,y,l)=>(l+32)%32*32*32+(y+32)%32*32+(i+32)%32;for(let i=0;i<3;i++)for(let y=0;y<3;y++){const l=new Float32Array(r.length);for(let S=0;S<32;S++)for(let p=0;p<32;p++)for(let b=0;b<32;b++){let N=0;for(let w=-1;w<=1;w++)N+=y===0?r[m(b+w,p,S)]:y===1?r[m(b,p+w,S)]:r[m(b,p,S+w)];l[m(b,p,S)]=N/3}r=l}let v=1/0,D=-1/0;for(const i of r)v=Math.min(v,i),D=Math.max(D,i);const W=new Uint8Array(r.length);for(let i=0;i<r.length;i++)W[i]=Math.round((r[i]-v)/(D-v)*255);const o=new e.Data3DTexture(W,32,32,32);return o.format=e.RedFormat,o.type=e.UnsignedByteType,o.minFilter=o.magFilter=e.LinearFilter,o.wrapS=o.wrapT=o.wrapR=e.RepeatWrapping,o.unpackAlignment=1,o.needsUpdate=!0,o}function ie(e,T){for(let r=e;r;r=r.parent){const d=r.userData?.components||r.components||[];for(const m of d)if(T(m))return m}return null}ue().catch(e=>le("\uC2E4\uD328 - "+(e?.message||e)));

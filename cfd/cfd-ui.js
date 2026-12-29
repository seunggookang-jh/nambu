// 가스 확산 UI - UE(AIDT) CFD 화면 재현: 우측 설정 드로어 · 재생바 · 농도별 확산거리 범례 · 종료 확인 모달 · 페이드 컷
// 값 근거: UE 소스(Source/AIDT) - UI/Panels/Cfd/DT_CfdSettingsPanel.cpp, DT_CfdPlaybackPanel.cpp, DT_CfdConcentrationLegend.cpp,
//   UI/Foundation/Base/DT_SidePanelBase.cpp, UI/Modals/System/DT_CfdExitConfirmModal.cpp, World/Managers/DT_CfdManager.cpp,
//   World/Managers/DT_CameraManager.cpp(구도), World/Actors/DT_PoiAnchor.cpp(카드 값). 좌표는 1920x1080 디자인 px.
// 웹이 UE 와 다르게 정한 것(사용자 결정 26-12-16): 재생은 원본 시간 기준(2340 시각, 1× = 시뮬레이션 30초/실제 1초),
//   단계별 비상조치 탭(DT-CFD-004/005)은 제외 - 실행 중 드로어는 설정 화면을 읽기 전용으로 둔다.

const ICON = new URL('./icons/', import.meta.url);
const SIM_PER_SEC = 30;
const WINDS = [['East', 'E 동'], ['West', 'W 서'], ['South', 'S 남'], ['North', 'N 북']];   // UE 칩 순서 = enum 순서
// 케이스 카드 값 - DT_PoiAnchor::BuildCfdInfoForCase (기획 가데이터)
const CASE_INFO = {
  1: { zone: '발전동', equip: '연소실 인입배관', sub: 'NG', type: '대안', wind: '3', stab: 'D', rate: '7.797', dur: '2,400', total: '18,712.8', h: '1.5', dia: '50' },
  2: { zone: '발전동', equip: 'Gas Generator', sub: 'H2', type: '대안', wind: '3', stab: 'D', rate: '0.177', dur: '2,400', total: '424.8', h: '3.5', dia: '15' },
  3: { zone: '발전동', equip: 'E-1820', sub: '환원제', type: '대안', wind: '3', stab: 'D', rate: '0.033', dur: '2,400', total: '79.2', h: '2.5', dia: '15' },
  4: { zone: '발전동', equip: '연료전지', sub: 'NG', type: '대안', wind: '3', stab: 'D', rate: '0.672', dur: '2,400', total: '1,612.8', h: '1', dia: '50' },
};
const PPM_LABELS = { NG: ['10 ppm', '500 ppm', '5,000 ppm'], H2: ['100 ppm', '2,000 ppm', '4,000 ppm'], Ethanol: ['25 ppm', '1,650 ppm', '3,300 ppm'] };
// 카메라 구도 - DT_CameraManager.cpp GetCfdPoiFocusView / GetCfdRunViewOverride (UE 회전 [피치, 요], 거리 UE 단위)
const POI_VIEW = { 1: [-40.244, -176.129, 731.5], 2: [-40.496, 152.233, 783.0], 3: [-47.102, -98.330, 826.5], 4: [-33.533, -100.840, 566.0] };
const RUN_VIEW = {
  1: { East: [-37.996, -151.455, 2148.0], West: [-30.181, -30.099, 1938.5], South: [-34.670, -96.610, 1500.0], North: [-33.299, 116.853, 1500.0] },
  2: { East: [-35.316, 160.685, 1500.0], West: [-33.154, 17.805, 1500.0], South: [-39.713, -107.469, 1749.5], North: [-35.960, 110.832, 1938.5] },
  3: { East: [-48.699, -90.733, 1500.0], West: [-48.699, -90.733, 1500.0], South: [-48.699, -90.733, 1500.0], North: [-48.699, -90.733, 1500.0] },
  4: { East: [-34.966, -147.606, 1500.0], West: [-33.784, -30.577, 1500.0], South: [-33.309, -106.603, 1500.0], North: [-31.459, 113.466, 1500.0] },
};
const FADE_OUT = 0.4, FADE_HOLD = 0.05, FADE_IN = 0.8;   // UDT_CameraManager::ViewFade* + 검정 대기
const SETTLE = 0.5, ARRIVE_TIMEOUT = 6.0;                // DT_CfdManager TickDeferredVolumeSpawn

const CSS = `
.cfdx{position:fixed;z-index:2147483000;font-family:Pretendard,"Noto Sans KR",system-ui,sans-serif;color:#131416;box-sizing:border-box;-webkit-font-smoothing:antialiased}
.cfdx *{box-sizing:border-box}
.cfdx button{font-family:inherit;cursor:pointer;border:0;padding:0;margin:0}
.cfdx-glass{backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.cfdx-sh{box-shadow:0 10px 15px -3px rgba(5,27,60,.122)}
/* 우측 드로어 396x970 (탭 24 + 본체 372), 우 20 · 상 90 */
#cfdx-drawer{width:396px;height:970px;transform-origin:top right;transition:none}
#cfdx-drawer .frame{position:absolute;inset:0;transition:transform .4s cubic-bezier(.65,0,.35,1)}
#cfdx-drawer.collapsed .frame{transform:translateX(392px)}
#cfdx-drawer .handle{position:absolute;left:0;top:425px;width:24px;height:50px;background:rgba(255,255,255,.6);border-radius:10px 0 0 10px;display:flex;align-items:center;justify-content:center}
#cfdx-drawer .handle svg{transition:transform .4s cubic-bezier(.65,0,.35,1)}
#cfdx-drawer.collapsed .handle svg{transform:rotate(180deg)}
#cfdx-drawer .body{position:absolute;left:24px;top:0;width:372px;height:970px;border-radius:10px;overflow:hidden}
#cfdx-drawer .surface{position:absolute;left:0;top:44px;width:372px;height:926px;background:rgba(255,255,255,.6)}
#cfdx-drawer .head{position:absolute;left:0;top:0;width:372px;height:44px;background:rgba(255,255,255,.8);border-radius:10px 10px 0 0;box-shadow:0 10px 15px -3px rgba(5,27,60,.078);z-index:1}
#cfdx-drawer .back{position:absolute;left:12px;top:6px;width:32px;height:32px;background:#fff;border:1px solid #AEB9C2 !important;border-radius:6px;display:flex;align-items:center;justify-content:center}
#cfdx-drawer .back:hover{background:#E9F2FF}#cfdx-drawer .back:active{background:#CCDCF5}
#cfdx-drawer .title{position:absolute;left:52px;top:0;height:44px;line-height:44px;font-size:16px;font-weight:600;color:#131416;white-space:nowrap}
#cfdx-drawer .scroll{position:absolute;left:0;top:44px;width:372px;bottom:68px;overflow-y:auto;overflow-x:hidden;padding:12px 12px 12px;scrollbar-width:thin}
.cfdx-card{position:relative;width:348px;margin-bottom:12px;background:#fff;border-radius:10px;overflow:hidden}
.cfdx-card .ct{height:40px;padding:0 10px;display:flex;align-items:center;font-size:14px;font-weight:600;color:#131416}
.cfdx-card .cl{height:1px;background:#D3D5D7}
.cfdx-card .cb{padding:10px}
.cfdx-kpi{display:grid;grid-template-columns:159px 159px;grid-template-rows:62px 62px;gap:10px}
.cfdx-kpi>div{background:#E9F2FF;border:1px solid #CED5DB;border-radius:6px;padding:8px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.cfdx-kpi .l{font-size:12px;font-weight:600;color:#464C53;white-space:nowrap}
.cfdx-kpi .v{font-size:18px;font-weight:600;color:#131416;margin-top:2px;white-space:nowrap}
.cfdx-tbl{width:328px;border-collapse:collapse;table-layout:fixed}
.cfdx-tbl td{padding:0 12px;font-size:12px;font-weight:400;color:#131416;height:32px;border-bottom:1px solid #CED5DB;white-space:nowrap;overflow:hidden}
.cfdx-tbl tr.h td{height:28px;background:#ECF0F7;color:#464C53}
.cfdx-chips{display:flex;gap:10px;margin-top:4px}
.cfdx-chips button{flex:1;height:28px;border-radius:14px;background:#fff;border:1px solid #CCDCF5 !important;font-size:12px;font-weight:500;color:#464C53;display:flex;align-items:center;justify-content:center;gap:2px}
.cfdx-chips button:hover{background:#E9F2FF}.cfdx-chips button:active{background:#CCDCF5}
.cfdx-chips button.on{background:#3C79D7;border:0 !important;font-weight:600;color:#fff}
.cfdx-chips button.na{opacity:.5;cursor:not-allowed}
.cfdx-chips.ro{opacity:.5;pointer-events:none}
#cfdx-drawer .cta{position:absolute;left:0;top:902px;width:372px;height:68px;background:rgba(255,255,255,.4);border-radius:10px;box-shadow:0 -10px 15px 0 rgba(5,27,60,.078)}
#cfdx-drawer .cta button{position:absolute;left:16px;top:16px;width:340px;height:36px;border-radius:8px;background:#0D47A1;color:#fff;font-size:14px;font-weight:500}
#cfdx-drawer .cta button:hover{background:#0B3D8A}#cfdx-drawer .cta button:active{background:#093373}
#cfdx-drawer .ldg{margin:-4px 0 12px;width:348px;font-size:12px;font-weight:500;color:#6D7882}
.cfdx-adj .ar{display:flex;align-items:center;height:30px;gap:8px}
.cfdx-adj .ar label{width:76px;flex:none;font-size:12px;font-weight:500;color:#464C53;white-space:nowrap}
.cfdx-adj .ar input[type=range]{flex:1;min-width:0;accent-color:#3C79D7;height:16px}
.cfdx-adj .ar .nv{width:64px;flex:none;text-align:right;font-size:12px;font-weight:500;color:#131416;font-variant-numeric:tabular-nums}
.cfdx-adj .sub{font-size:12px;font-weight:600;color:#131416;margin:6px 0 2px}.cfdx-adj .sub span{font-weight:500;color:#6D7882;margin-left:6px}
.cfdx-adj .hr{height:1px;background:#D3D5D7;margin:8px 0}
.cfdx-adj .seg2{display:flex;gap:6px;flex:1}.cfdx-adj .seg2 button{flex:1;height:24px;border-radius:12px;background:#fff;border:1px solid #CCDCF5 !important;font-size:12px;font-weight:500;color:#464C53}
.cfdx-adj .seg2 button.on{background:#3C79D7;border:0 !important;color:#fff;font-weight:600}
.cfdx-adj .btns{display:flex;gap:8px;margin-top:8px}.cfdx-adj .btns button{flex:1;height:30px;border-radius:6px;background:#fff;border:1px solid #AEB9C2 !important;font-size:12px;font-weight:500;color:#131416}
.cfdx-adj .btns button:hover{background:#E9F2FF}.cfdx-adj .btns button:active{background:#CCDCF5}
/* 재생바 884x102, 하단 중앙 · 하 20 */
#cfdx-bar{width:884px;height:102px;background:#fff;border-radius:8px;transform-origin:bottom center}
#cfdx-bar .b{position:absolute;top:35px;width:32px;height:32px;border-radius:6px;display:flex;align-items:center;justify-content:center;background:#3C79D7}
#cfdx-bar .b:hover{background:#3267B8}#cfdx-bar .b:active{background:#285599}
#cfdx-bar .b img{width:20px;height:20px;display:block}
#cfdx-bar .b.close,#cfdx-bar .b.close:hover,#cfdx-bar .b.close:active{background:#CCCCCC}
#cfdx-bar .seg{position:absolute;left:112px;top:46px;width:700px;height:20px;cursor:pointer}
#cfdx-bar .seg .tr{position:absolute;left:0;top:6px;width:700px;height:8px;border-radius:2px;background:#EBEDEF;box-shadow:inset 0 1px 2px 0 rgba(5,27,60,.122);overflow:hidden}
#cfdx-bar .seg .fl{position:absolute;left:0;top:0;height:8px;background:#90B6ED}
#cfdx-bar .seg .hd{position:absolute;top:3px;width:14px;height:14px;border-radius:7px;background:#0D47A1;border:2px solid #fff;box-shadow:0 1px 3px rgba(5,27,60,.25);transform:translateX(-50%)}
#cfdx-bar .rd{position:absolute;right:72px;top:20px;height:20px;display:flex;align-items:center;font-size:14px;font-variant-numeric:tabular-nums}
#cfdx-bar .rd .c{font-weight:600;color:#131416}#cfdx-bar .rd .s{font-weight:500;color:#6D7882;padding:0 4px}#cfdx-bar .rd .t{font-weight:500;color:#6D7882}
#cfdx-bar .tk{position:absolute;top:66px;font-size:12px;font-weight:500;color:#464C53}
#cfdx-bar .tip{position:absolute;top:17px;height:24px;padding:4px 8px;background:#0D47A1;border-radius:5px;color:#fff;font-size:12px;font-weight:500;line-height:16px;white-space:nowrap;box-shadow:0 4px 6px -1px rgba(5,27,60,.122);transform:translateX(-50%);font-variant-numeric:tabular-nums}
#cfdx-bar .tail{position:absolute;top:36.75px;width:8.49px;height:8.49px;background:#0D47A1;transform:translateX(-50%) rotate(45deg)}
/* 범례 280x142, 좌 20 · 하 215 */
#cfdx-legend{width:280px;height:142px;padding:16px;background:rgba(255,255,255,.6);border-radius:10px;transform-origin:bottom left;transition:transform .4s cubic-bezier(.65,0,.35,1)}
#cfdx-legend .tt{display:flex;align-items:center;gap:4px;height:20px;margin-bottom:10px;font-size:16px;font-weight:600;color:#131416;position:relative}
#cfdx-legend .tt img{width:16px;height:16px}
#cfdx-legend .r{display:flex;align-items:center;height:20px;margin-bottom:8px}
#cfdx-legend .sw{width:64px;height:18px;padding:4px;border-radius:9px;background:rgba(255,255,255,.8);margin-right:8px;flex:none}
#cfdx-legend .sw i{display:block;height:10px;border-radius:5px}
#cfdx-legend .st{font-size:14px;font-weight:600;color:#464C53}
#cfdx-legend .pp{font-size:14px;font-weight:500;color:#6D7882;margin-left:6px}
#cfdx-legend .ds{margin-left:auto;font-size:14px;font-weight:500;color:#464C53;font-variant-numeric:tabular-nums}
#cfdx-legend .itip{position:absolute;left:146px;top:28px;height:24px;padding:4px 8px;background:#33363D;border-radius:5px;color:#fff;font-size:12px;font-weight:500;line-height:16px;white-space:nowrap;box-shadow:0 4px 6px -1px rgba(5,27,60,.122);transform:translateX(-50%);display:none}
#cfdx-legend .itip:before{content:"";position:absolute;left:50%;top:-4px;width:8.49px;height:8.49px;background:#33363D;transform:translateX(-50%) rotate(45deg)}
/* 종료 확인 모달 */
#cfdx-dim{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483001;display:flex;align-items:center;justify-content:center}
#cfdx-modal{box-sizing:border-box;width:400px;height:220px;background:#E9EAEB;border-radius:8px;padding:50px 32px 32px;display:flex;flex-direction:column;align-items:center;font-family:Pretendard,system-ui,sans-serif}
#cfdx-modal .mt{font-size:20px;font-weight:600;color:#131416;text-align:center}
#cfdx-modal .mb{margin-top:10px;font-size:14px;font-weight:400;color:#464C53;text-align:center;white-space:pre-line}
#cfdx-modal .mr{margin-top:24px;display:flex;gap:8px}
#cfdx-modal button{width:80px;height:36px;border-radius:8px;font-size:14px;font-weight:500;font-family:inherit;cursor:pointer}
#cfdx-modal .cancel{background:#fff;border:1px solid #AEB9C2;color:#131416}
#cfdx-modal .cancel:hover{background:#E9F2FF}#cfdx-modal .cancel:active{background:#CCDCF5}
#cfdx-modal .ok{background:#3C79D7;border:0;color:#fff}
#cfdx-modal .ok:hover{background:#3267B8}#cfdx-modal .ok:active{background:#285599}
#cfdx-fade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2147483002}
/* 개발용(?cfddebug) */
#cfdx-debug{right:16px;bottom:16px;width:300px;padding:10px 12px;border-radius:10px;background:rgba(16,22,29,.86);color:#edf4fc;font-size:12px}
#cfdx-debug .row{display:flex;align-items:center;gap:6px;margin:4px 0}#cfdx-debug label{width:70px;color:#9fb0c3}#cfdx-debug input[type=range]{flex:1}
`;
// raw 원본이 없는 아이콘(UE 는 .uasset 만): 같은 크기·색의 단순 벡터로 대체 - caret-left 20 · arrow-right 18 · Chip-check 12
const SVG_CARET_LEFT = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.5 4.5L7 10l5.5 5.5" stroke="#464C53" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_ARROW_RIGHT = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3.5 9h11M10 4.5L14.5 9 10 13.5" stroke="#464C53" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.3 2.3 4.7-4.9" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function buildUI(d) {
  const { THREE, ctx, manifest, uniforms, mesh, heightOffset, siteOffset, applyPlacement, load, getCur, findComponent, STAGES, gasOf, spread } = d;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const fmt = (n) => Number(n).toLocaleString('ko-KR');
  const mk = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  // ── 화면 배율: 1920x1080 기준으로 짧은 쪽에 맞춘다(UE DPI 배율과 같은 방식) ──
  let S = 1;
  const placed = [];
  const place = (el, pos) => { placed.push([el, pos]); document.body.appendChild(el); };
  const relayout = () => {
    S = Math.min(innerWidth / 1920, innerHeight / 1080);
    for (const [el, p] of placed) {
      el.style.transform = `${p.extra ? p.extra() + ' ' : ''}scale(${S})`;
      for (const k of ['left', 'right', 'top', 'bottom']) el.style[k] = p[k] != null ? `${p[k] * S}px` : '';
      if (p.centerX) { el.style.left = `${innerWidth / 2 - (p.w * S) / 2}px`; el.style.transformOrigin = 'top left'; }
    }
  };
  addEventListener('resize', relayout);

  // ── 우측 드로어 ──
  const drawer = mk(`<div id="cfdx-drawer" class="cfdx collapsed" style="display:none">
    <div class="frame">
      <button class="handle cfdx-glass cfdx-sh" title="">${SVG_ARROW_RIGHT}</button>
      <div class="body cfdx-sh cfdx-glass">
        <div class="surface"></div>
        <div class="head"><button class="back">${SVG_CARET_LEFT}</button><div class="title">CFD 시뮬레이션 설정</div></div>
        <div class="scroll">
        <div class="cfdx-card" style="height:195px"><div class="ct">대상 정보</div><div class="cl"></div><div class="cb"><div class="cfdx-kpi" data-k="kpi"></div></div></div>
        <div class="cfdx-card" style="height:153px"><div class="ct">환경 조건</div><div class="cl"></div><div class="cb"><table class="cfdx-tbl" data-k="env"></table></div></div>
        <div class="cfdx-card" style="height:249px"><div class="ct">누출 조건</div><div class="cl"></div><div class="cb"><table class="cfdx-tbl" data-k="leak"></table></div></div>
        <div class="cfdx-card" style="height:97px"><div class="ct">풍향 선택</div><div class="cl"></div><div class="cb"><div class="cfdx-chips" data-k="chips">${WINDS.map(([w, l]) => `<button data-w="${w}"><span>${l}</span></button>`).join('')}</div></div></div>
        <div class="ldg" data-k="ldg"></div>
        <div class="cfdx-card cfdx-adj"><div class="ct">표시 조정</div><div class="cl"></div><div class="cb">
          <div class="sub" data-k="posTitle">누출 위치 보정</div>
          <div class="ar"><label>동서 (동 +)</label><input data-k="px" type="range" min="-80" max="80" step="0.5"><span class="nv" data-k="pxv"></span></div>
          <div class="ar"><label>남북 (북 +)</label><input data-k="py" type="range" min="-80" max="80" step="0.5"><span class="nv" data-k="pyv"></span></div>
          <div class="ar"><label>높이 (위 +)</label><input data-k="pz" type="range" min="-30" max="30" step="0.5"><span class="nv" data-k="pzv"></span></div>
          <div class="hr"></div>
          <div class="sub">표현</div>
          <div class="ar"><label>농도 표현</label><input data-k="den" type="range" min="0.1" max="4" step="0.05"><span class="nv" data-k="denv"></span></div>
          <div class="ar"><label>단계 경계</label><input data-k="sh" type="range" min="0" max="3" step="0.05"><span class="nv" data-k="shv"></span></div>
          <div class="ar"><label>재생 속도</label><div class="seg2" data-k="sp">${[0.5, 1, 2, 4, 10].map((v) => `<button data-v="${v}">${v}×</button>`).join('')}</div></div>
          <div class="ar"><label>건물 가림</label><div class="seg2" data-k="dp"><button data-v="1">켜기</button><button data-v="0">끄기</button></div></div>
          <div class="btns"><button data-k="reset">기본값으로</button><button data-k="copy">설정값 복사</button></div>
        </div></div>
        </div>
        <div class="cta cfdx-glass"><button>CFD 시뮬레이션 실행</button></div>
      </div>
    </div></div>`);
  place(drawer, { right: 20, top: 90 });
  const q = (el, k) => el.querySelector(`[data-k="${k}"]`);
  const colgroup = '<colgroup><col><col style="width:100px"><col style="width:80px"></colgroup>';
  const row = (a, b, c) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`;
  const fillCards = (n) => {
    const i = CASE_INFO[n] || {};
    q(drawer, 'kpi').innerHTML = [['대상 구역', i.zone], ['대상 설비', i.equip], ['물질', i.sub], ['타입', i.type]].map(([l, v]) => `<div><span class="l">${l}</span><span class="v">${v ?? '-'}</span></div>`).join('');
    q(drawer, 'env').innerHTML = colgroup + '<tr class="h"><td>항목</td><td>값</td><td>단위</td></tr>' + row('풍속 (10m 기준)', i.wind, 'm/s') + row('대기 안정도', i.stab, '-');
    q(drawer, 'leak').innerHTML = colgroup + '<tr class="h"><td>항목</td><td>값</td><td>단위</td></tr>' + row('누출률', i.rate, 'kg/s') + row('누출 시간', i.dur, 's') + row('총 누출량', i.total, 'kg') + row('누출 높이', i.h, 'm') + row('누출 직경', i.dia, 'mm');
  };
  const chips = q(drawer, 'chips');
  const setDrawerCollapsed = (c) => drawer.classList.toggle('collapsed', c);
  drawer.querySelector('.handle').onclick = () => setDrawerCollapsed(!drawer.classList.contains('collapsed'));

  // ── 재생바 ──
  // 진행 막대: UE 는 프레임 25칸 분절 막대지만 웹은 연속 슬라이더(사용자 결정 26-12-16) - 색은 UE 막대 색(지난 #90B6ED · 남은 #EBEDEF · 현재 #0D47A1)
  const bar = mk(`<div id="cfdx-bar" class="cfdx cfdx-sh" style="display:none">
    <button class="b play" style="left:20px"><img src="${new URL('CFD_Play.svg', ICON)}" style="margin-right:2px"></button>
    <button class="b reset" style="left:60px"><img src="${new URL('CFD_Reset.svg', ICON)}"></button>
    <div class="seg"><div class="tr"><div class="fl"></div></div><div class="hd"></div></div>
    <div class="tip">0s</div><div class="tail"></div>
    <div class="rd"><span class="c">0s</span><span class="s">/</span><span class="t">7200s</span></div>
    <div class="tk" style="left:112px">0s</div><div class="tk tkr" style="right:72px">7200s</div>
    <button class="b close" style="left:832px"><img src="${new URL('CFD_button.svg', ICON)}"></button></div>`);
  place(bar, { bottom: 20, centerX: true, w: 884 });
  bar.style.transformOrigin = 'bottom left';
  const fillEl = bar.querySelector('.seg .fl'), headEl = bar.querySelector('.seg .hd'), tip = bar.querySelector('.tip'), tail = bar.querySelector('.tail');

  // ── 범례 ──
  const legend = mk(`<div id="cfdx-legend" class="cfdx cfdx-glass cfdx-sh" style="display:none">
    <div class="tt">농도별 확산거리<img src="${new URL('CFD_info.svg', ICON)}"><div class="itip">누출원 기준 최대 확산 거리</div></div>
    ${[0, 1, 2].map((i) => `<div class="r"><span class="sw"><i style="background:${['#FF4400', '#979797', '#000000'][i]}"></i></span><span class="st">${i + 1}단계</span><span class="pp" data-k="pp${i}"></span><span class="ds" data-k="ds${i}">-</span></div>`).join('')}</div>`);
  place(legend, { left: 20, bottom: 215 });
  const info = legend.querySelector('.tt img'), itip = legend.querySelector('.itip');
  info.onmouseenter = () => (itip.style.display = 'block'); info.onmouseleave = () => (itip.style.display = 'none');

  const fade = mk('<div id="cfdx-fade"></div>'); document.body.appendChild(fade);
  relayout();

  // ── 상태 ──
  let speed = 1;
  let activeCase = null, lastCase = null, wind = 'East', running = false, playing = false, simT = 1, lastNow = performance.now();
  let seeking = false, wantKey = null, returnView = null, labelsWas = true, cutting = false, modal = null;
  let spawnWait = 0, settled = 0, autoPlayed = false, volumeShown = false;
  const camComp = () => findComponent(ctx.mainCamera, (c) => typeof c.flyTo === 'function');
  const combosOf = (n) => manifest.combos.filter((c) => c.case.startsWith(`Case${n}_`));
  const ready = () => { const c = getCur(); return c && c.video && c.key === wantKey ? c : null; };
  const T1 = () => ready()?.times.at(-1) ?? 7200;

  // UE 회전·거리 -> 장면 카메라: 장면 로컬 = (UE.X, UE.Z, UE.Y)/100, 피벗 = 누출 기준점(BP_CFDn)
  const pivotOf = (n) => { const o = ctx.scene.getObjectByName(`BP_CFD${n}`); if (!o) return null; o.updateWorldMatrix(true, false); return o.getWorldPosition(new THREE.Vector3()); };
  const viewOf = (n, v) => {
    const pv = pivotOf(n); if (!pv || !v) return null;
    const [p, y, dist] = v, P = p * Math.PI / 180, Y = y * Math.PI / 180;
    const f = new THREE.Vector3(Math.cos(P) * Math.cos(Y), Math.sin(P), Math.cos(P) * Math.sin(Y));   // UE (X,Y,Z) 앞방향 -> (X, Z, Y)
    const eye = pv.clone().addScaledVector(f, -dist / 100);
    const quat = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(eye, pv, new THREE.Vector3(0, 1, 0)));
    return { pos: eye, quat };
  };
  const flyTo = (v, sec) => { const c = camComp(); if (!v) return; if (c) c.flyTo(v.pos, v.quat, sec); else { ctx.mainCamera.position.copy(v.pos); ctx.mainCamera.quaternion.copy(v.quat); } };
  const curView = () => ({ pos: ctx.mainCamera.getWorldPosition(new THREE.Vector3()), quat: ctx.mainCamera.getWorldQuaternion(new THREE.Quaternion()) });
  const animFade = (to, sec) => new Promise((r) => { fade.style.transition = `opacity ${sec}s linear`; fade.style.pointerEvents = 'auto'; requestAnimationFrame(() => { fade.style.opacity = String(to); setTimeout(r, sec * 1000); }); });
  // 컷: 어두워짐 0.4 -> 검정 대기 0.05 -> [교체] -> 밝아짐 0.8 (UDT_CameraManager::CutWithCover)
  const cut = async (swap) => {
    cutting = true;
    await animFade(1, FADE_OUT); await new Promise((r) => setTimeout(r, FADE_HOLD * 1000));
    try { swap(); } catch (e) { console.error('[CFD] cut', e); }
    await new Promise((r) => setTimeout(r, 80));
    await animFade(0, FADE_IN); fade.style.pointerEvents = 'none'; cutting = false;
  };

  // ── 드로어 채우기·풍향 ──
  const refreshChips = () => {
    const list = combosOf(activeCase);
    chips.querySelectorAll('button').forEach((b) => {
      const on = b.dataset.w === wind, ok = list.some((c) => c.wind === b.dataset.w);
      b.classList.toggle('on', on); b.classList.toggle('na', !ok);
      b.title = ok ? '' : '이 풍향의 확산 데이터는 아직 준비되지 않았습니다.';
      b.innerHTML = `<span>${WINDS.find((w) => w[0] === b.dataset.w)[1]}</span>${on ? SVG_CHECK : ''}`;
    });
    chips.classList.toggle('ro', running);
  };
  const setLdg = (t) => (q(drawer, 'ldg').textContent = t || '');
  const prefetch = async () => {
    const entry = combosOf(activeCase).find((c) => c.wind === wind);
    wantKey = entry?.key ?? null;
    if (!entry) { setLdg('이 지점·풍향의 확산 데이터는 아직 준비되지 않았습니다.'); return; }
    setLdg('확산 데이터 불러오는 중…');
    try {
      const c = await load(entry.key, (r) => wantKey === entry.key && setLdg(`확산 데이터 불러오는 중… ${Math.round(r * 100)}%`));
      if (c && c.key === wantKey) { setLdg(''); simT = c.times[0]; showFrame(c, 0); }
    } catch (e) { setLdg('불러오기 실패 - ' + (e?.message || e)); }
  };
  chips.querySelectorAll('button').forEach((b) => (b.onclick = () => {
    if (running || b.classList.contains('na') || b.dataset.w === wind) return;
    wind = b.dataset.w; refreshChips(); prefetch();
  }));

  // ── 재생 시계(시뮬레이션 시간 기준) ──
  const frameAt = (c, t) => { const ts = c.times; let lo = 0, hi = c.N - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (ts[m] <= t) lo = m; else hi = m - 1; } return lo; };
  const gapAt = (c, f) => (f < c.N - 1 ? c.times[f + 1] - c.times[f] : c.times[f] - c.times[f - 1]);
  const showFrame = (c, f) => { const want = (f + 0.5) / c.layout.fps; if (Math.abs(c.video.currentTime - want) > 0.5 / c.layout.fps && !c.video.seeking) c.video.currentTime = want; };
  const setPlaying = (v) => { playing = v; bar.querySelector('.play img').src = new URL(v ? 'CFD_Pause.svg' : 'CFD_Play.svg', ICON); bar.querySelector('.play img').style.marginRight = v ? '0' : '2px'; };
  const seekTo = (t) => { const c = ready(); if (!c) return; simT = Math.max(c.times[0], Math.min(c.times.at(-1), t)); c.video.pause(); showFrame(c, frameAt(c, simT)); };

  bar.querySelector('.play').onclick = () => { if (!ready()) return; if (!playing && simT >= T1()) simT = ready().times[0]; setPlaying(!playing); };
  bar.querySelector('.reset').onclick = () => { const c = ready(); if (!c) return; seekTo(c.times[0]); };   // 재생 중이면 계속, 멈춤이면 처음에서 정지 (UE Restart)
  bar.querySelector('.close').onclick = () => openExitModal();
  const segEl = bar.querySelector('.seg');
  const segSeek = (e) => { const r = segEl.getBoundingClientRect(); const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); seekTo(1 + x * (T1() - 1)); };
  segEl.onpointerdown = (e) => { seeking = true; segEl.setPointerCapture(e.pointerId); segSeek(e); };
  segEl.onpointermove = (e) => { if (seeking) segSeek(e); };
  segEl.onpointerup = () => { seeking = false; };

  // ── 종료 확인 모달 ──
  function openExitModal(body = '진행 상태와 재생 위치가 초기화되고\n실행 전 시점으로 돌아갑니다.', onOk = null) {
    if (modal || !running || cutting) return;
    const wasPlaying = playing; setPlaying(false);
    modal = mk(`<div id="cfdx-dim"><div id="cfdx-modal" class="cfdx-sh"><div class="mt">CFD 시뮬레이션을 종료하시겠습니까?</div><div class="mb"></div><div class="mr"><button class="cancel">취소</button><button class="ok">종료</button></div></div></div>`);
    modal.querySelector('.mb').textContent = body;
    const m = modal.querySelector('#cfdx-modal'); m.style.transform = `scale(${S})`;
    const close = (resume) => { modal?.remove(); modal = null; if (resume && wasPlaying) setPlaying(true); };
    modal.querySelector('.cancel').onclick = () => close(true);
    modal.querySelector('.ok').onclick = () => { close(false); (onOk || exitRun)(); };
    document.body.appendChild(modal);
  }

  // ── 실행·종료 ──
  const runSim = () => {
    if (running || cutting || !activeCase) return;
    returnView = curView();
    running = true;   // 컷이 시작되는 순간부터 진입 상태 - 어두워지는 사이 다른 곳을 고르면 아래 watchPoi 가 종료한다
    cut(() => {
      if (!running) return;
      refreshChips(); drawer.querySelector('.cta').style.display = 'none';
      bar.style.display = ''; legend.style.display = ''; legend.style.transform = `scale(${S})`;
      fillLegendPpm();
      labelsWas = globalThis.__labels?.labelsOn ?? true; if (globalThis.__labels) globalThis.__labels.labelsOn = false;   // UE: 진입 중 POI 억제
      const c = ready(); if (c) { simT = c.times[0]; showFrame(c, 0); }
      setPlaying(false); autoPlayed = false; spawnWait = 0; settled = 0; volumeShown = false; mesh.visible = false;
      flyTo(viewOf(activeCase, RUN_VIEW[activeCase]?.[wind]), 0.05);
    });
  };
  const endRunState = () => {
    running = false; setPlaying(false); mesh.visible = false; volumeShown = false;
    const c = getCur(); if (c?.video) { c.video.pause(); simT = c.times[0]; showFrame(c, 0); }
    bar.style.display = 'none'; legend.style.display = 'none'; drawer.querySelector('.cta').style.display = '';
    if (globalThis.__labels) globalThis.__labels.labelsOn = labelsWas;
    modal?.remove(); modal = null; refreshChips();
  };
  // [종료] 확정 - 검정 안에서 세션 종료 후 실행 직전 시점으로 복귀 (UE TryExitCfdSimulation)
  const exitRun = () => cut(() => { endRunState(); setDrawerCollapsed(false); if (returnView) flyTo(returnView, 0.05); });

  drawer.querySelector('.cta button').onclick = runSim;
  drawer.querySelector('.back').onclick = () => {
    if (running) { openExitModal(); return; }
    globalThis.__labels?.onClick(null);   // 실행 전: 선택 해제 = 이전 시점으로 (UE PopFocus)
  };
  addEventListener('keydown', (e) => {
    if (!activeCase || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
    if (e.key === 'Enter' && !running && !modal) { e.preventDefault(); runSim(); }
    else if (e.key === 'Escape') {
      if (modal) { modal.querySelector('.cancel').click(); e.preventDefault(); e.stopPropagation(); }
      else if (running) { openExitModal(); e.preventDefault(); e.stopPropagation(); }
    }
  }, true);

  // ── POI 연동 ──
  const fillLegendPpm = () => { const g = gasOf(combosOf(activeCase)[0]?.case ?? 'NG'); PPM_LABELS[g].forEach((t, i) => (q(legend, 'pp' + i).textContent = t)); };
  const watchPoi = () => {
    const m = /가스 누출 예상 지점 - (\d+)/.exec(globalThis.__labels?.atBuilding ?? '');
    const n = m ? Number(m[1]) : null;
    if (n === activeCase) return;
    if (running) { // 다른 곳으로 이동 = 확인 없이 세션 종료(시점 복원 없음) - UE HandleSelectionChanged
      endRunState();
    }
    activeCase = n;
    if (!n) { drawer.classList.add('collapsed'); setTimeout(() => { if (!activeCase) drawer.style.display = 'none'; }, 400); return; }
    if (n !== lastCase) wind = 'East';   // UE SyncWindToCase: 다른 케이스면 동풍, 같은 케이스로 돌아오면 유지
    lastCase = n;
    fillCards(n); refreshChips(); applyAdj(); drawer.style.display = '';
    requestAnimationFrame(() => setDrawerCollapsed(false));   // 400ms 미끄러져 펼침
    flyTo(viewOf(n, POI_VIEW[n]), 1.8);   // UE 접근 구도로 덮어쓴다(사이트 기본 point_N_Camera 대신)
    prefetch();
  };

  // ── 매 프레임 ──
  const drive = () => {
    watchPoi();
    const now = performance.now(), dt = Math.min(0.1, (now - lastNow) / 1000); lastNow = now;
    const c = ready();
    // 볼륨 표시·자동 재생: 카메라가 0.5초 연속 멈추면(최대 6초) 1회 (UE TickDeferredVolumeSpawn + 재생바 자동재생)
    if (running && !cutting && !volumeShown) {
      spawnWait += dt; settled = camComp()?.moving ? 0 : settled + dt;
      if (c && (settled >= SETTLE || spawnWait >= ARRIVE_TIMEOUT)) { volumeShown = true; mesh.visible = true; if (!autoPlayed) { autoPlayed = true; setPlaying(true); } }
    }
    if (c && running && playing && !seeking && !modal) {
      const v = c.video, fps = c.layout.fps, end = c.times.at(-1);
      const f = frameAt(c, simT), framesPerSec = SIM_PER_SEC * speed / gapAt(c, f);
      if (framesPerSec >= 8 && f < c.N - 1) {
        v.playbackRate = Math.min(16, framesPerSec / fps);
        if (v.paused) { if (!v.seeking) { showFrame(c, f); v.play().catch(() => {}); } }
        else { const vf = v.currentTime * fps - 0.5, vi = Math.max(0, Math.min(c.N - 2, Math.floor(vf))); simT = Math.max(simT, c.times[vi] + Math.max(0, Math.min(1, vf - vi)) * (c.times[vi + 1] - c.times[vi])); }
      } else { if (!v.paused) v.pause(); simT += dt * SIM_PER_SEC * speed; showFrame(c, frameAt(c, Math.min(simT, end))); }
      if (simT >= end) { simT = end; setPlaying(false); v.pause(); showFrame(c, c.N - 1); }
    } else if (c && !c.video.paused) c.video.pause();
    if (running) paintBar(c);
    requestAnimationFrame(drive);
  };
  let lastLegendT = -1;
  const paintBar = (c) => {
    const end = c ? c.times.at(-1) : 7200, t = Math.round(simT);
    const x = 700 * Math.max(0, Math.min(1, (simT - 1) / Math.max(1, end - 1)));
    fillEl.style.width = `${x}px`; headEl.style.left = `${x}px`;
    bar.querySelector('.rd .c').textContent = `${t}s`; bar.querySelector('.rd .t').textContent = `${end}s`; bar.querySelector('.tkr').textContent = `${end}s`;
    const cx = 112 + x;
    tip.textContent = `${t}s`; tip.style.left = tail.style.left = `${cx}px`;
    const rdLeft = 884 - 72 - bar.querySelector('.rd').offsetWidth, hide = cx + tip.offsetWidth / 2 + 4 > rdLeft;
    tip.style.visibility = tail.style.visibility = hide ? 'hidden' : 'visible';
    // 범례 거리: UE DT_GetCfdSpreadDistances 와 같은 행 규칙, 초가 바뀔 때만
    if (t !== lastLegendT && c) {
      lastLegendT = t;
      const tbl = spread?.tables?.[c.key];
      let idx = t <= 1800 ? t - 1 : 1800 + Math.round((t - 1800) / 10) - 1;
      idx = Math.max(0, Math.min(2339, idx));
      for (let i = 0; i < 3; i++) q(legend, 'ds' + i).textContent = tbl && t >= 1 ? `${fmt(tbl[idx * 3 + i])}m` : '-';
    }
  };
  requestAnimationFrame(drive);

  // ── 표시 조정(우측 드로어 '표시 조정' 카드) - 브라우저에 저장(localStorage), 위치는 케이스별 현장 m ──
  const ADJ_KEY = 'cfd.adjust.v1', DEF = { den: 1, sh: 1, sp: 1, dp: 1 };
  let adj = { pos: {}, ...DEF };
  try { Object.assign(adj, JSON.parse(localStorage.getItem(ADJ_KEY) || '{}')); } catch {}
  const saveAdj = () => { try { localStorage.setItem(ADJ_KEY, JSON.stringify(adj)); } catch {} };
  const posOf = (n) => (adj.pos[n] ||= { x: 0, y: 0, z: 0 });
  const signed = (v) => `${v > 0 ? '+' : ''}${Number(v).toFixed(1)} m`;
  const applyAdj = () => {
    const p = activeCase ? posOf(activeCase) : { x: 0, y: 0, z: 0 };
    Object.assign(siteOffset, p); applyPlacement();
    uniforms.uDensity.value = adj.den; uniforms.uShell.value = adj.sh; uniforms.uUseDepth.value = adj.dp ? 1 : 0; speed = adj.sp;
    for (const k of ['x', 'y', 'z']) { q(drawer, 'p' + k).value = p[k]; q(drawer, 'p' + k + 'v').textContent = signed(p[k]); }
    q(drawer, 'posTitle').innerHTML = `누출 위치 보정<span>${activeCase ? '지점 ' + activeCase + ' 전 풍향 공통' : ''}</span>`;
    q(drawer, 'den').value = adj.den; q(drawer, 'denv').textContent = adj.den.toFixed(2);
    q(drawer, 'sh').value = adj.sh; q(drawer, 'shv').textContent = adj.sh.toFixed(2);
    q(drawer, 'sp').querySelectorAll('button').forEach((b) => b.classList.toggle('on', Number(b.dataset.v) === adj.sp));
    q(drawer, 'dp').querySelectorAll('button').forEach((b) => b.classList.toggle('on', Number(b.dataset.v) === adj.dp));
  };
  for (const k of ['x', 'y', 'z']) q(drawer, 'p' + k).oninput = (e) => { if (!activeCase) return; posOf(activeCase)[k] = Number(e.target.value); saveAdj(); applyAdj(); };
  q(drawer, 'den').oninput = (e) => { adj.den = Number(e.target.value); saveAdj(); applyAdj(); };
  q(drawer, 'sh').oninput = (e) => { adj.sh = Number(e.target.value); saveAdj(); applyAdj(); };
  q(drawer, 'sp').onclick = (e) => { const v = e.target.closest('button')?.dataset.v; if (v) { adj.sp = Number(v); saveAdj(); applyAdj(); } };
  q(drawer, 'dp').onclick = (e) => { const v = e.target.closest('button')?.dataset.v; if (v) { adj.dp = Number(v); saveAdj(); applyAdj(); } };
  q(drawer, 'reset').onclick = () => { if (activeCase) adj.pos[activeCase] = { x: 0, y: 0, z: 0 }; Object.assign(adj, DEF); saveAdj(); applyAdj(); };
  q(drawer, 'copy').onclick = async (e) => {
    const txt = JSON.stringify(adj); const b = e.target; try { await navigator.clipboard.writeText(txt); b.textContent = '복사됨'; } catch { prompt('설정값', txt); }
    setTimeout(() => (b.textContent = '설정값 복사'), 1200);
  };
  applyAdj();

  Object.assign(globalThis.__cfd, { seekTime: seekTo, setPlaying, runSim, exitRun: () => exitRun(), openExitModal: () => openExitModal(), setWind: (w) => { wind = w; refreshChips(); prefetch(); } });
  Object.defineProperty(globalThis.__cfd, 'simT', { get: () => simT });
  Object.defineProperty(globalThis.__cfd, 'ready', { get: () => !!ready() });
  Object.defineProperty(globalThis.__cfd, 'state', { get: () => ({ activeCase, wind, running, playing, volumeShown, cutting, modal: !!modal }) });
}

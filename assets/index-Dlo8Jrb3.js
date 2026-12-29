const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./register_types.C2XvC2Zw.js","./needle-engine@5.1.16.js","./rolldown-runtime.BLXQ4ufn.js","./three@0.169.19.js","./needle-engine-ui.D3pmrM7r.js","./materialx.DvJMl2Rl.js","./three-mesh-ui.O34mAuWa.js","./three-examples@0.169.19.js","./gltf-progressive.p8-ugxSO.js","./needle-engine-webxr.BqK0S-7d.js","./needle-engine.extras.dw3EEzL0.js","./needle-engine-particles.Blj0ut_N.js","./three-quarks.DOzKtc4U.js","./needle-engine.extras.sHZmGvxT.js","./three-mesh-bvh.ChRejLuE.js"])))=>i.map(i=>d[i]);
import{n as e}from"./materialx.DvJMl2Rl.js";import"./needle-engine@5.1.16.js";import{Cs as t,E as n,Ma as r,Pr as i,Xi as a,Zi as o,ea as s,ht as c,k as l,na as u,pt as d,sn as f,ta as p,ui as m,ws as h,wt as g}from"./needle-engine-ui.D3pmrM7r.js";import{$ as _,$t as v,B as y,Bt as b,Dn as x,Dr as S,E as C,Er as w,F as T,H as E,It as D,Jn as O,Jt as k,Lr as A,Mr as j,Nr as M,O as N,On as P,Pr as F,Qt as I,Rr as L,Rt as R,Tr as ee,Wn as te,Xt as z,Y as ne,Yn as re,Z as ie,Zn as B,Zt as V,_n as ae,_t as oe,b as se,bn as ce,dt as le,er as ue,f as de,fn as H,gn as fe,gt as pe,h as U,in as me,ir as W,it as he,mn as ge,nr as G,on as _e,ot as ve,pr as ye,qn as be,rt as xe,st as Se,tr as Ce,u as we,v as Te,vn as Ee,wn as K,wr as q,y as De,yr as Oe,yt as ke}from"./three@0.169.19.js";import{t as Ae}from"./three-examples.extras@0.169.19.js";import{i as je}from"./gltf-progressive.p8-ugxSO.js";import{Dt as Me,Et as Ne,Rt as Pe,Wt as Fe,Zt as Ie,xt as Le}from"./needle-engine-webxr.BqK0S-7d.js";import{B as Re}from"./needle-engine.extras.dw3EEzL0.js";import{c as ze,g as Be,l as Ve,r as He,s as Ue,w as We}from"./needle-engine.extras.sHZmGvxT.js";import{t as Ge}from"./needle-engine-particles.Blj0ut_N.js";import{A as Ke,M as qe}from"./three-examples@0.169.19.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),globalThis[`needle:dependencies:ready`]=e(()=>import(`./register_types.C2XvC2Zw.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url);var Je=[];globalThis[`needle:codegen_files`]=Je,Je.push(`./assets/AIDT_01.glb`),typeof window<`u`&&document.addEventListener(`DOMContentLoaded`,()=>{let e=document.querySelector(`needle-engine`);e&&e.getAttribute(`src`)===null&&(e.setAttribute(`hash`,`1798527740678`),e.setAttribute(`src`,JSON.stringify(Je)))}),console.log(`Made with ♥ by 🌵 Needle - https://needle.tools — Version 5.1.16`);var Ye=1<<29,Xe=-536870913,J={inside:!1};function Ze(e){return e.layers.mask===Ye}var Qe=class extends d{moveSpeed=7;fastMultiplier=3;lookSensitivity=.2;minMoveSpeed=.1;maxMoveSpeed=100;positionDamping=20;rotationDamping=20;flyAcceleration=15;showAllLayers=!0;framedAtFov=40;minZoomDistance=9;maxZoomDistance=50;minHeight=4;maxHeight=60;groundLevel=-6.5;zoomSmoothing=7;zoomEaseZone=4;pendingZoom=0;originalCullingMask=null;target={pos:new M,yaw:0,pitch:0,dist:10};current={pos:new M,yaw:0,pitch:0,dist:10};velocity=new M;orbitAnchored=!1;home={pos:new M,yaw:0,pitch:0,dist:10};pendingOrbit=!1;orbitAboveGround=!1;mode=`none`;keys=new Set;lastX=0;lastY=0;downX=0;downY=0;downButton=-1;activePointer=-1;fingers=new Map;pinch={x:0,y:0,gap:0};touchPanRange=60;room=null;outside=null;turnDist=null;selected=null;selectionHelper=null;showSelectionBox=!1;exported={pos:new M,quat:new K};transition=null;clickAt=null;raycaster=new O;tmpQuat=new K;tmpEuler=new _(0,0,0,`YXZ`);tmpVec=new M;get canvas(){return this.context.renderer.domElement}get fovRad(){let e=this.context.mainCamera;return k.degToRad(e?.fov??60)}awake(){this.exported.pos.copy(this.gameObject.worldPosition),this.exported.quat.copy(this.gameObject.worldQuaternion),this.syncFromTransform()}get exportedPose(){return{pos:this.exported.pos.clone(),quat:this.exported.quat.clone()}}get view(){return{pos:this.target.pos.clone(),quat:this.rotationOf(this.target).clone()}}get moving(){return this.transition!==null}get locked(){return!!this.transition?.locked}flyTo(e,t,n=1.8,r=!1){let i={pos:e.clone(),yaw:0,pitch:0,dist:this.target.dist};this.tmpEuler.setFromQuaternion(t,`YXZ`),i.pitch=this.tmpEuler.x,i.yaw=this.tmpEuler.y;let a={pos:this.current.pos.clone(),yaw:this.current.yaw,pitch:this.current.pitch,dist:this.current.dist};i.yaw=a.yaw+k.euclideanModulo(i.yaw-a.yaw+Math.PI,Math.PI*2)-Math.PI;let o=new M(0,0,-1).applyQuaternion(t).y,s=i.pos.y-this.groundLevel;o<-.02&&s>0&&(i.dist=s/-o),this.pendingZoom=0,this.velocity.set(0,0,0),this.orbitAnchored=!1,this.transition={from:a,to:i,t:0,seconds:Math.max(.05,n),locked:r}}enterRoom(e){this.stopMove(),this.outside??={home:et(this.home),target:et(this.target),values:$e.map(([e])=>this[e])};for(let[e,t]of $e)this[e]=t;this.groundLevel=e.floor,this.room=e.box.clone(),this.tmpEuler.setFromQuaternion(e.quat,`YXZ`);let t={pos:e.pos.clone(),yaw:this.tmpEuler.y,pitch:this.tmpEuler.x,dist:2},n=this.forwardOf(t).y;n<-.02&&(t.dist=(t.pos.y-e.floor)/-n),this.jumpTo(t),tt(this.home,t),this.applyLayerVisibility()}leaveRoom(){let e=this.outside;e&&(this.outside=null,this.room=null,$e.forEach(([t],n)=>{this[t]=e.values[n]}),tt(this.home,e.home),this.jumpTo(e.target),this.applyLayerVisibility())}jumpTo(e){this.transition=null,this.pendingZoom=0,this.velocity.set(0,0,0),this.orbitAnchored=!1,this.pendingOrbit=!1,this.mode=`none`,this.clickAt=null,this.setSelected(null),tt(this.target,e),tt(this.current,e),this.gameObject.worldPosition=e.pos,this.gameObject.worldQuaternion=this.rotationOf(e)}stopMove(){if(!this.transition)return;this.transition=null;let e=this.current,t=this.target;t.pos.copy(e.pos),t.yaw=e.yaw,t.pitch=e.pitch,t.dist=e.dist}updateTransition(e){let t=this.transition;t.t=Math.min(t.seconds,t.t+e);let n=t.t/t.seconds,r=n<.5?4*n*n*n:1-(-2*n+2)**3/2,i=this.current,a=t.from,o=t.to;i.pos.lerpVectors(a.pos,o.pos,r),i.yaw=k.lerp(a.yaw,o.yaw,r),i.pitch=k.lerp(a.pitch,o.pitch,r),i.dist=k.lerp(a.dist,o.dist,r);let s=this.target;s.pos.copy(i.pos),s.yaw=i.yaw,s.pitch=i.pitch,s.dist=i.dist,this.gameObject.worldPosition=i.pos,this.gameObject.worldQuaternion=this.rotationOf(i),n>=1&&(this.transition=null)}start(){let e=this.gameObject.getComponent(l)?.controls?.target;if(e){let t=this.current.pos.distanceTo(e);t>.01&&(this.current.dist=this.target.dist=t)}this.pullBackForLens(),this.home.pos.copy(this.current.pos),this.home.yaw=this.current.yaw,this.home.pitch=this.current.pitch,this.home.dist=this.current.dist,this.applyLayerVisibility()}pullBackForLens(){let e=this.context.mainCamera?.fov;if(!e||!(this.framedAtFov>e))return;let t=Math.tan(k.degToRad(this.framedAtFov)/2)/Math.tan(k.degToRad(e)/2);for(let e of[this.current,this.target]){let n=e.pos.clone().addScaledVector(this.forwardOf(e),e.dist);e.dist*=t,e.pos.copy(n).addScaledVector(this.forwardOf(e),-e.dist)}this.moveSpeed*=t}get desiredCullingMask(){return this.originalCullingMask===null?null:this.room?1<<29:(this.showAllLayers?0xffffffff:this.originalCullingMask)&Xe}applyLayerVisibility(){let e=this.context.mainCameraComponent,t=this.context.mainCamera;if(!e||!t)return;this.originalCullingMask===null&&(this.originalCullingMask=e.cullingMask);let n=this.desiredCullingMask;e.cullingMask=n,t.layers.mask=n,this.raycaster.layers.mask=n}onEnable(){this.syncFromTransform();let e=this.canvas;e.addEventListener(`pointerdown`,this.handlePointerDown),e.addEventListener(`pointermove`,this.handlePointerMove),e.addEventListener(`pointerup`,this.handlePointerUp),e.addEventListener(`pointercancel`,this.handlePointerUp),e.addEventListener(`wheel`,this.handleWheel,{passive:!1}),e.addEventListener(`contextmenu`,this.handleContextMenu),e.addEventListener(`dblclick`,this.handleDoubleClick),window.addEventListener(`keydown`,this.handleKeyDown),window.addEventListener(`keyup`,this.handleKeyUp),window.addEventListener(`blur`,this.handleBlur)}onDisable(){let e=this.canvas;e.removeEventListener(`pointerdown`,this.handlePointerDown),e.removeEventListener(`pointermove`,this.handlePointerMove),e.removeEventListener(`pointerup`,this.handlePointerUp),e.removeEventListener(`pointercancel`,this.handlePointerUp),e.removeEventListener(`wheel`,this.handleWheel),e.removeEventListener(`contextmenu`,this.handleContextMenu),e.removeEventListener(`dblclick`,this.handleDoubleClick),window.removeEventListener(`keydown`,this.handleKeyDown),window.removeEventListener(`keyup`,this.handleKeyUp),window.removeEventListener(`blur`,this.handleBlur),this.setSelected(null),this.mode=`none`,this.fingers.clear(),this.activePointer=-1,this.keys.clear(),this.velocity.set(0,0,0)}update(){let e=Math.min(this.context.time.deltaTime,.1);if(e<=0)return;this.transition?this.updateTransition(e):(this.updateFly(e),this.followTwoFingers(),this.updateZoom(e),this.keepHeight(),this.updateSmoothing(e)),this.selectionHelper?.update();let t=this.context.mainCamera,n=this.desiredCullingMask;t&&(n===null||(t.layers.mask|0)!=(n|0))&&this.applyLayerVisibility()}updateZoom(e){if(this.pendingZoom===0)return;if(this.mode===`fly`){this.pendingZoom=0;return}let t=this.pendingZoom*it(this.zoomSmoothing,e);this.pendingZoom-=t,Math.abs(this.pendingZoom)<1e-4&&(this.pendingZoom=0),this.dolly(t)===0&&(this.pendingZoom=0)}maxDistanceNow(e){let t=Math.max(0,-e);return this.maxHeight>0?Math.max(this.maxZoomDistance,this.maxHeight*t):this.maxZoomDistance}keepHeight(){let e=this.target.pos,t=this.minHeight>0?this.groundLevel+this.minHeight:-1/0,n=this.maxHeight>0?this.groundLevel+this.maxHeight:1/0;e.y<t?e.y=t:e.y>n&&(e.y=n),this.room?.clampPoint(e,e)}distanceToViewCentre(){let e=this.forwardOf(this.target).y,t=this.target.pos.y-this.groundLevel;return e>-.02||t<=0?-1:t/-e}updateFly(e){let t=this.tmpVec.set(0,0,0);if(this.mode===`fly`&&(this.keys.has(`KeyW`)&&--t.z,this.keys.has(`KeyS`)&&(t.z+=1),this.keys.has(`KeyA`)&&--t.x,this.keys.has(`KeyD`)&&(t.x+=1),this.keys.has(`KeyE`)&&(t.y+=1),this.keys.has(`KeyQ`)&&--t.y,t.lengthSq()>0)){let e=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`);t.normalize().multiplyScalar(this.moveSpeed*(e?this.fastMultiplier:1)).applyQuaternion(this.rotationOf(this.target))}this.velocity.lerp(t,it(this.flyAcceleration,e)),this.velocity.lengthSq()<1e-8?this.velocity.set(0,0,0):(this.orbitAnchored=!1,this.target.pos.addScaledVector(this.velocity,e))}updateSmoothing(e){let t=it(this.positionDamping,e),n=it(this.rotationDamping,e),r=this.current,i=this.target;if(this.orbitAnchored){let e=this.pivotOf(r),a=this.pivotOf(i);e.lerp(a,t),r.yaw=k.lerp(r.yaw,i.yaw,n),r.pitch=k.lerp(r.pitch,i.pitch,n),r.dist=k.lerp(r.dist,i.dist,t),r.pos.copy(e).addScaledVector(this.forwardOf(r),-r.dist)}else r.pos.lerp(i.pos,t),r.yaw=k.lerp(r.yaw,i.yaw,n),r.pitch=k.lerp(r.pitch,i.pitch,n),r.dist=k.lerp(r.dist,i.dist,t);if(r.pos.distanceToSquared(i.pos)<1e-10&&Math.abs(r.yaw-i.yaw)<1e-6&&Math.abs(r.pitch-i.pitch)<1e-6){if(this.isAtTransform())return;r.pos.copy(i.pos),r.yaw=i.yaw,r.pitch=i.pitch,r.dist=i.dist}this.gameObject.worldPosition=r.pos,this.gameObject.worldQuaternion=this.rotationOf(r)}handlePointerDown=e=>{if(!this.locked){if(e.pointerType===`touch`){if(this.fingers.size>=2)return;if(this.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.fingers.size===2){this.startTwoFingers(e.pointerId);return}}this.activePointer===-1&&(this.stopMove(),this.turnDist=null,this.mode=e.button===2?e.altKey?`zoom`:`fly`:e.button===1?`pan`:e.button===0&&e.altKey?e.ctrlKey?`pan`:`orbit`:`none`,this.mode===`orbit`?this.orbitAnchored=!0:this.mode!==`none`&&(this.orbitAnchored=!1),this.pendingOrbit=e.button===0&&this.mode===`none`,this.orbitAboveGround=!1,this.activePointer=e.pointerId,this.downButton=e.button,this.lastX=this.downX=e.clientX,this.lastY=this.downY=e.clientY,this.canvas.setPointerCapture(e.pointerId),e.button===1&&e.preventDefault())}};handlePointerMove=e=>{let t=this.fingers.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY),this.fingers.size===2||e.pointerId!==this.activePointer)return;let n=e.clientX-this.lastX,r=e.clientY-this.lastY;if(this.lastX=e.clientX,this.lastY=e.clientY,n===0&&r===0)return;if(this.pendingOrbit){if(Math.hypot(e.clientX-this.downX,e.clientY-this.downY)<rt(e))return;this.pendingOrbit=!1,this.pivotAtViewCentre(),this.turnDist=null,this.mode=`orbit`,this.orbitAnchored=!0,this.orbitAboveGround=!0}let i=this.target;switch(this.mode){case`fly`:this.rotate(n,r);break;case`orbit`:{let e=this.pivotOf(i),t=i.pitch;this.rotate(n,r),this.orbitAboveGround&&(i.pitch=Math.min(i.pitch,Math.max(t,-.06))),this.room&&(this.turnDist??=i.dist,i.dist=Math.min(this.turnDist,Math.max(.2,nt(this.room,e,this.forwardOf(i).negate())))),i.pos.copy(e).addScaledVector(this.forwardOf(i),-i.dist);break}case`pan`:{let e=2*Math.tan(this.fovRad/2)*i.dist/Math.max(1,this.canvas.clientHeight),t=this.rotationOf(i),a=new M(1,0,0).applyQuaternion(t),o=new M(0,1,0).applyQuaternion(t);i.pos.addScaledVector(a,-n*e).addScaledVector(o,r*e);break}case`zoom`:this.dolly((n-r)*.01)}};handlePointerUp=e=>{let t=this.fingers.size===2;if(t&&this.followTwoFingers(),this.fingers.delete(e.pointerId)&&t){this.endTwoFingers(e.pointerId);return}if(e.pointerId!==this.activePointer)return;let n=Math.hypot(e.clientX-this.downX,e.clientY-this.downY);this.downButton===0&&this.mode===`none`&&n<rt(e)&&(this.clickAt=new j(e.clientX,e.clientY)),this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId),this.activePointer=-1,this.downButton=-1,this.mode=`none`,this.pendingOrbit=!1};startTwoFingers(e){this.locked||(this.stopMove(),this.canvas.setPointerCapture(e),this.activePointer=-1,this.downButton=-1,this.mode=`none`,this.pendingOrbit=!1,this.orbitAnchored=!1,this.pendingZoom=0,this.clickAt=null,this.pinch=this.betweenFingers())}betweenFingers(){let[e,t]=[...this.fingers.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,gap:Math.hypot(e.x-t.x,e.y-t.y)}}followTwoFingers(){if(this.fingers.size!==2)return;let{x:e,y:t,gap:n}=this.pinch;this.pinch=this.betweenFingers();let{x:r,y:i,gap:a}=this.pinch;if(e===r&&t===i&&n===a||(this.slide(e,t,r,i),n<1||a<1||n===a))return;let o=this.belowHorizon(i),s=this.groundAt(r,o);this.dolly(k.clamp(1-n/a,-.5,.5))!==0&&this.shift(s.sub(this.groundAt(r,o)))}endTwoFingers(e){this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e);let[t]=[...this.fingers.entries()];t&&(this.activePointer=t[0],this.downButton=-1,this.mode=`none`,this.pendingOrbit=!0,this.orbitAboveGround=!1,this.lastX=this.downX=t[1].x,this.lastY=this.downY=t[1].y)}slide(e,t,n,r){let i=Math.max(0,this.belowHorizon(t)-t,this.belowHorizon(r)-r);this.shift(this.groundAt(e,t+i).sub(this.groundAt(n,r+i)))}shift(e){let t=this.target.pos;if(this.touchPanRange>0){let t=this.centreOf(this.target),n=this.centreOf(this.home),r=Math.hypot(t.x-n.x,t.z-n.z),i=Math.hypot(t.x+e.x-n.x,t.z+e.z-n.z);if(i>this.touchPanRange&&i>r)return}t.x+=e.x,t.z+=e.z}belowHorizon(e){let t=this.canvas.getBoundingClientRect(),n=k.clamp(-Math.asin(.2)-this.target.pitch,-1.2,1.2),r=t.top+t.height/2*(1-Math.tan(n)/Math.tan(this.fovRad/2));return Math.max(e,r)}groundAt(e,t){let n=this.canvas.getBoundingClientRect(),r=Math.tan(this.fovRad/2)/(n.height/2),i=new M((e-n.left-n.width/2)*r,-(t-n.top-n.height/2)*r,-1).applyQuaternion(this.rotationOf(this.target)),a=Math.max(.1,this.target.pos.y-this.groundLevel);return i.multiplyScalar(a/Math.max(.05,-i.y)).add(this.target.pos)}centreOf(e){let t=this.forwardOf(e),n=e.pos.y-this.groundLevel;return e.pos.clone().addScaledVector(t,t.y<-.02&&n>0?n/-t.y:e.dist)}handleWheel=e=>{if(e.preventDefault(),this.locked)return;this.stopMove();let t=-Math.sign(e.deltaY);t!==0&&(this.mode===`fly`?this.moveSpeed=k.clamp(this.moveSpeed*1.2**t,this.minMoveSpeed,this.maxMoveSpeed):(this.orbitAnchored=!1,this.pendingZoom=k.clamp(this.pendingZoom+t*.15,-1.2,1.2)))};handleDoubleClick=e=>{if(e.button!==0||e.altKey)return;let t=this.pick(e.clientX,e.clientY);t&&(this.setSelected(t),this.frameSelected())};handleContextMenu=e=>e.preventDefault();handleKeyDown=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(this.keys.add(e.code),this.locked||(this.transition&&/^(Key[WASDQERF]|Escape)$/.test(e.code)&&this.stopMove(),this.mode!==`fly`&&(e.code===`KeyF`?this.frameSelected():e.code===`KeyR`&&!e.ctrlKey&&!e.metaKey&&!e.altKey?this.goHome():e.code===`Escape`?(this.clickAt=null,this.setSelected(null)):e.code===`KeyH`&&(this.showAllLayers=!this.showAllLayers,this.applyLayerVisibility()))))};handleKeyUp=e=>{this.keys.delete(e.code)};handleBlur=()=>{this.keys.clear()};syncFromTransform(){let e=this.current;e.pos.copy(this.gameObject.worldPosition),this.tmpEuler.setFromQuaternion(this.gameObject.worldQuaternion,`YXZ`),e.pitch=this.tmpEuler.x,e.yaw=this.tmpEuler.y,this.target.pos.copy(e.pos),this.target.yaw=e.yaw,this.target.pitch=e.pitch,this.target.dist=e.dist,this.velocity.set(0,0,0)}isAtTransform(){return this.gameObject.worldPosition.distanceToSquared(this.current.pos)<1e-10}rotationOf(e){return this.tmpEuler.set(e.pitch,e.yaw,0,`YXZ`),this.tmpQuat.setFromEuler(this.tmpEuler)}forwardOf(e){return new M(0,0,-1).applyQuaternion(this.rotationOf(e))}pivotOf(e){return e.pos.clone().addScaledVector(this.forwardOf(e),e.dist)}rotate(e,t){let n=k.degToRad(this.lookSensitivity);this.target.yaw-=e*n,this.target.pitch=k.clamp(this.target.pitch-t*n,-Math.PI/2+.001,Math.PI/2-.001)}pivotAtViewCentre(){let e=this.context.mainCamera;if(!e)return;this.raycaster.setFromCamera(new j(0,0),e);let t=this.raycaster.intersectObjects(this.context.scene.children,!0);for(let e of t){let t=e.object;if(!(!t.isMesh||!t.visible||e.distance<.05)){this.target.pos.copy(this.current.pos),this.target.yaw=this.current.yaw,this.target.pitch=this.current.pitch,this.velocity.set(0,0,0),this.current.dist=this.target.dist=e.distance;return}}}goHome(){this.orbitAnchored=!1,this.velocity.set(0,0,0);let e=this.target,t=this.current;e.pos.copy(this.home.pos),e.pitch=this.home.pitch,e.dist=this.home.dist;let n=Math.PI*2,r=(this.home.yaw-t.yaw)%n;r>Math.PI?r-=n:r<-Math.PI&&(r+=n),e.yaw=t.yaw+r}dolly(e){let t=this.target,n=this.forwardOf(t),r=this.distanceToViewCentre();r>0&&(t.dist=r);let i=t.dist*e,a=1/0;if(i>0?(r>0&&this.minZoomDistance>0&&(a=Math.min(a,r-this.minZoomDistance)),n.y<-.001&&this.minHeight>0&&(a=Math.min(a,(t.pos.y-this.groundLevel-this.minHeight)/-n.y)),n.y>.001&&this.maxHeight>0&&(a=Math.min(a,(this.groundLevel+this.maxHeight-t.pos.y)/n.y))):i<0&&(r>0&&this.maxZoomDistance>0&&(a=Math.min(a,this.maxDistanceNow(n.y)-r)),n.y<-.001&&this.maxHeight>0&&(a=Math.min(a,(this.groundLevel+this.maxHeight-t.pos.y)/-n.y)),n.y>.001&&this.minHeight>0&&(a=Math.min(a,(t.pos.y-this.groundLevel-this.minHeight)/n.y))),this.room&&i!==0&&(a=Math.min(a,nt(this.room,t.pos,n.clone().multiplyScalar(Math.sign(i))))),a!==1/0){a=Math.max(0,a);let e=this.zoomEaseZone>0?Math.min(1,a/this.zoomEaseZone):1,t=Math.min(Math.abs(i)*Math.max(e,.08),a);i=Math.sign(i)*(t<1e-4?0:t)}return t.pos.addScaledVector(n,i),t.dist=Math.max(.2,t.dist-i),i}pick(e,t){let n=this.context.mainCamera;if(!n)return null;let r=this.canvas.getBoundingClientRect(),i=new j((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);this.raycaster.setFromCamera(i,n);let a=this.raycaster.intersectObjects(this.context.scene.children,!0);for(let e of a){let t=e.object;if(t.isMesh&&t.visible)return e.object}return null}setSelected(e){this.selected=e,this.selectionHelper&&=(this.selectionHelper.removeFromParent(),this.selectionHelper.geometry.dispose(),null),e&&this.showSelectionBox&&(this.selectionHelper=new Te(e,0xffa500),this.selectionHelper.raycast=()=>{},this.context.scene.add(this.selectionHelper))}frameSelected(){if(this.clickAt&&=(this.setSelected(this.pick(this.clickAt.x,this.clickAt.y)),null),!this.selected)return;let e=new U().setFromObject(this.selected);if(e.isEmpty())return;let t=e.getCenter(new M),n=Math.max(.1,e.getSize(new M).length()/2)/Math.sin(this.fovRad/2)*1.1;this.minZoomDistance>0&&(n=Math.max(n,this.minZoomDistance)),this.maxZoomDistance>0&&(n=Math.min(n,this.maxDistanceNow(this.forwardOf(this.target).y))),this.orbitAnchored=!1,this.velocity.set(0,0,0),this.target.dist=n,this.target.pos.copy(t).addScaledVector(this.forwardOf(this.target),-n)}},$e=[[`minZoomDistance`,.8],[`maxZoomDistance`,0],[`minHeight`,0],[`maxHeight`,0],[`groundLevel`,0],[`zoomEaseZone`,.4],[`touchPanRange`,0],[`moveSpeed`,1.2]];function et(e){return{pos:e.pos.clone(),yaw:e.yaw,pitch:e.pitch,dist:e.dist}}function tt(e,t){e.pos.copy(t.pos),e.yaw=t.yaw,e.pitch=t.pitch,e.dist=t.dist}function nt(e,t,n){let r=1/0;for(let i of[`x`,`y`,`z`])Math.abs(n[i])<1e-6||(r=Math.min(r,((n[i]>0?e.max[i]:e.min[i])-t[i])/n[i]));return Math.max(0,r)}function rt(e){return e.pointerType===`touch`?10:4}function it(e,t){return 1-Math.exp(-e*t)}G.fog_fragment=`
#ifdef USE_FOG
    #ifdef FOG_EXP2
        float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
        float aerialK = 1.0 - exp( - fogDensity * ${1.6.toFixed(3)} * vFogDepth );
        float aerialLuma = dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
        gl_FragColor.rgb = mix( gl_FragColor.rgb, vec3( aerialLuma ), aerialK * ${.45.toFixed(3)} );
        fogFactor = 1.0 - ( 1.0 - fogFactor ) * ( 1.0 - aerialK * ${.14.toFixed(3)} );
        #ifdef TOD_FAR
            // light grade (TimeOfDay): far land one step bluer and hazier
            gl_FragColor.rgb = mix( gl_FragColor.rgb, todFarColor, todFar.x * smoothstep( todFar.y, todFar.z, vFogDepth ) );
        #endif
    #else
        float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var at=class{context;settings;base;fog;dome;skyColor;hazeColor;_on=!1;tint=new N(1,1,1);get on(){return this._on}constructor(e,t,n){this.context=e,this.settings=n,this.fog=t,this.base={density:t.density,color:t.color.clone()},this.hazeColor=new N(n.color),this.skyColor=new N(n.skyColor??n.color);let r=(e.mainCamera?.far??1e3)*.9,i=new ye(r,48,32),a=i.attributes.position,o=new Float32Array(a.count*4);for(let e=0;e<a.count;e++){let t=Math.asin(Math.max(-1,Math.min(1,a.getY(e)/r)))*180/Math.PI,i=t<=0?1:Math.exp(-t/n.skyFalloffDeg);o[e*4]=o[e*4+1]=o[e*4+2]=1,o[e*4+3]=n.skyZenith+(n.skyHorizon-n.skyZenith)*i}i.setAttribute(`color`,new xe(o,4));let s=new I({color:new N(n.skyColor??n.color),vertexColors:!0,transparent:!0,side:1,depthWrite:!1,fog:!1});this.dome=new V(i,s),this.dome.name=`HazeSky`,this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,this.dome.raycast=()=>{},this.dome.visible=!1,e.scene.add(this.dome)}set(e){this._on=e,this.fog.density=e?this.settings.density:this.base.density,this.dome.visible=e,this.applyColors()}applyColors(){this.fog.color.copy(this._on?this.hazeColor:this.base.color).multiply(this.tint),this.dome.material.color.copy(this.skyColor).multiply(this.tint)}toggle(){this.set(!this._on)}update(){if(this.applyColors(),!this._on)return;let e=this.context.mainCamera;e&&e.getWorldPosition(this.dome.position)}},ot={uniforms:{tSrc:{value:null},texel:{value:new j},dir:{value:new j(1,0)},sigma:{value:1},stepPx:{value:1},lod:{value:0}},vertexShader:`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D tSrc;
uniform vec2 texel;
uniform vec2 dir;
uniform float sigma;
uniform float stepPx;
uniform float lod;
varying vec2 vUv;
void main() {
    vec3 sum = textureLod( tSrc, vUv, lod ).rgb;
    float wsum = 1.0;
    float k = -0.5 / ( sigma * sigma );
    for ( int i = 1; i <= 24; i++ ) {
        float x = float( i ) * stepPx;
        if ( x > 3.0 * sigma ) break;
        float w = exp( x * x * k );
        vec2 o = dir * texel * x;
        sum += ( textureLod( tSrc, vUv + o, lod ).rgb + textureLod( tSrc, vUv - o, lod ).rgb ) * w;
        wsum += 2.0 * w;
    }
    gl_FragColor = vec4( sum / wsum, 1.0 );
}`},st=class extends d{floors=[];floorName=`Floor`;strength=1;coat=.7;coatPower=3;blur=.2;distortion=.03;resolutionScale=.5;samples=4;roughness=null;idleInterval=.2;skipSmallerThan=2;skipLowerThan=1.5;uniforms={reflMap:{value:null},reflMatrix:{value:new z},reflStrength:{value:1},reflCoat:{value:.5},reflCoatPower:{value:3},reflDistortion:{value:.03},reflTexel:{value:new j(1,1)}};patched=new Map;hidden=[];hiddenState=[];skipped=[];skippedState=[];nextSkipScan=0;lastView=new Float64Array(34);lastLights=``;lastRender=-1;renders=0;rendersFrom=0;lights=[];virtualCam=new fe;rt;blurA;blurB;blurMaterial=new W({uniforms:ot.uniforms,vertexShader:ot.vertexShader,fragmentShader:ot.fragmentShader,depthTest:!1,depthWrite:!1});quad=new Ae(this.blurMaterial);planeY=0;size=new j;box=new U;v0=new M;v1=new M;v2=new M;planeNormal=new M(0,1,0);rot=new z;plane=new ae;clip=new F;q=new F;start(){if(!this.floors.length){let e=RegExp(`^${this.floorName}(_\\d+)?$`);this.context.scene.traverse(t=>{t.isMesh&&e.test(t.name)&&this.floors.push(t)})}if(!this.floors.length)console.warn(`[FloorReflection] No mesh named "${this.floorName}" found`),this.enabled=!1;else{this.planeY=-1/0;for(let e of this.floors)e.updateWorldMatrix(!0,!1),this.planeY=Math.max(this.planeY,this.box.setFromObject(e).max.y);for(let e of this.floors)this.assignMaterial(e);this.context.scene.traverse(e=>{let t=e;t.isMesh&&t.geometry&&!t.isInstancedMesh&&!t.isSkinnedMesh&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&(t.updateWorldMatrix(!0,!1),this.box.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),this.box.max.y<=this.planeY+.005&&this.hidden.push(t)))});for(let e of this.floors)this.hidden.includes(e)||this.hidden.push(e)}}onDisable(){this.uniforms.reflStrength.value=0,this.uniforms.reflCoat.value=0}onDestroy(){this.rt?.dispose(),this.blurA?.dispose(),this.blurB?.dispose(),this.blurMaterial.dispose(),this.quad.dispose()}onBeforeRender(){if(J.inside)return;let e=this.context.renderer,t=this.context.mainCamera;if(!t||!this.floors.length||e.xr.isPresenting)return;for(let e of this.floors)this.assignMaterial(e);this.uniforms.reflStrength.value=this.strength,this.uniforms.reflCoat.value=this.coat,this.uniforms.reflCoatPower.value=this.coatPower,this.uniforms.reflDistortion.value=this.distortion,t.updateMatrixWorld();let n=this.v0.setFromMatrixPosition(t.matrixWorld);if(n.y<=this.planeY){this.uniforms.reflStrength.value=0,this.uniforms.reflCoat.value=0;return}this.ensureTargets();let r=this.rt;if(!this.needsRender(t))return;let i=this.v1.set(n.x,this.planeY,n.z),a=this.planeNormal,o=this.virtualCam,s=this.v2.subVectors(i,n).reflect(a).negate().add(i);o.position.copy(s),this.rot.extractRotation(t.matrixWorld);let c=new M(0,0,-1).applyMatrix4(this.rot).add(n),l=new M().subVectors(i,c).reflect(a).negate().add(i);o.up.set(0,1,0).applyMatrix4(this.rot).reflect(a),o.lookAt(l),o.far=t.far??1e3,o.layers.mask=t.layers.mask,o.updateMatrixWorld(),o.projectionMatrix.copy(t.projectionMatrix),this.uniforms.reflMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(a,i).applyMatrix4(o.matrixWorldInverse),this.clip.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant);let u=o.projectionMatrix.elements;this.q.set((Math.sign(this.clip.x)+u[8])/u[0],(Math.sign(this.clip.y)+u[9])/u[5],-1,(1+u[10])/u[14]),this.clip.multiplyScalar(2/this.clip.dot(this.q)),u[2]=this.clip.x,u[6]=this.clip.y,u[10]=this.clip.z+1,u[14]=this.clip.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();for(let e=0;e<this.hidden.length;e++)this.hiddenState[e]=this.hidden[e].visible,this.hidden[e].visible=!1;for(let e=0;e<this.skipped.length;e++)this.skippedState[e]=this.skipped[e].visible,this.skipped[e].visible=!1;let d=e.getRenderTarget(),f=e.xr.enabled,p=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(r),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear();try{e.render(this.context.scene,o)}finally{for(let e=0;e<this.hidden.length;e++)this.hidden[e].visible=this.hiddenState[e];for(let e=0;e<this.skipped.length;e++)this.skipped[e].visible=this.skippedState[e]}let m=this.blur*.06*r.height;if(m>.35){let t=Math.max(1,m/6),n=Math.log2(t),i=this.blurMaterial.uniforms;i.sigma.value=m,i.stepPx.value=t,i.lod.value=n,i.texel.value.set(1/r.width,1/r.height),i.tSrc.value=r.texture,i.dir.value.set(1,0),e.setRenderTarget(this.blurA),this.quad.render(e),i.tSrc.value=this.blurA.texture,i.dir.value.set(0,1),e.setRenderTarget(this.blurB),this.quad.render(e),this.uniforms.reflMap.value=this.blurB.texture}else this.uniforms.reflMap.value=r.texture;e.xr.enabled=f,e.shadowMap.autoUpdate=p,e.setRenderTarget(d)}needsRender(e){let t=this.context.time.realtimeSinceStartup;t>=this.nextSkipScan&&(this.nextSkipScan=t+(t<60?3:15),this.findSkipped());let n=this.lastView,r=this.lastRender>=0,i=(e,t)=>{n[e]!==t&&(n[e]=t,r=!1)},a=e.matrixWorld.elements,o=e.projectionMatrix.elements;for(let e=0;e<16;e++)i(e,a[e]),i(16+e,o[e]);i(32,this.size.x),i(33,this.size.y);let s=``;for(let e of this.lights){let t=e.matrixWorld.elements;s+=`${+!!e.visible}${t[12].toFixed(2)},${t[13].toFixed(2)},${t[14].toFixed(2)},${e.intensity.toFixed(3)},${e.color.r.toFixed(3)}${e.color.g.toFixed(3)}${e.color.b.toFixed(3)};`}return s!==this.lastLights&&(this.lastLights=s,r=!1),r&&this.idleInterval>0&&t-this.lastRender<this.idleInterval?!1:(this.lastRender=t,this.renders++,!0)}findSkipped(){let e=[],t=[],n=this.box,r=this.v2;this.context.scene.traverse(i=>{if(i.isDirectionalLight){t.push(i);return}let a=i;a.isMesh&&a.geometry&&!a.isSkinnedMesh&&!this.hidden.includes(a)&&(a.geometry.boundingBox||a.geometry.computeBoundingBox(),a.geometry.boundingBox&&(n.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld),n.getSize(r),(Math.max(r.x,r.y,r.z)<this.skipSmallerThan||n.max.y-this.planeY<this.skipLowerThan)&&e.push(a)))}),this.skipped=e,this.skippedState=e.map(()=>!0),this.lights=t}get mirrorStats(){let e=this.context.time.realtimeSinceStartup,t=this.renders/Math.max(.001,e-this.rendersFrom);return this.renders=0,this.rendersFrom=e,{perSecond:+t.toFixed(1),skipped:this.skipped.length}}ensureTargets(){this.context.renderer.getDrawingBufferSize(this.size);let e=Math.max(1,Math.round(this.size.x*this.resolutionScale)),t=Math.max(1,Math.round(this.size.y*this.resolutionScale)),n=(n,r,i)=>{let a=new L(e,t,{type:le,generateMipmaps:r,minFilter:r?R:D,magFilter:D,depthBuffer:n===`FloorReflection`,samples:i});return a.texture.name=n,a};this.rt?(this.rt.width!==e||this.rt.height!==t)&&(this.rt.setSize(e,t),this.blurA.setSize(e,t),this.blurB.setSize(e,t)):(this.rt=n(`FloorReflection`,!0,this.samples),this.blurA=n(`FloorReflection_BlurH`,!0,0),this.blurB=n(`FloorReflection_BlurV`,!1,0)),this.uniforms.reflTexel.value.set(1/e,1/t)}assignMaterial(e){let t=e.material;if(Array.isArray(t)||t.__floorReflection)return;let n=this.patched.get(t);if(!n){if(!t.isMeshStandardMaterial){console.warn(`[FloorReflection] ${e.name}: material "${t.name}" is not a Lit/Standard material`);return}n=this.patchMaterial(t.clone()),this.patched.set(t,n)}let r=e.getComponent?.(Le);r?r.sharedMaterials[0]=n:e.material=n}patchMaterial(e){e.__floorReflection=!0,e.name+=` (FloorReflection)`,this.roughness!==null&&(e.roughness=this.roughness);let t=this.uniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 reflMatrix;
varying vec4 vReflUv;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vReflUv = reflMatrix * modelMatrix * vec4( transformed, 1.0 );`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D reflMap;
uniform float reflStrength;
uniform float reflCoat;
uniform float reflCoatPower;
uniform float reflDistortion;
uniform vec2 reflTexel;
varying vec4 vReflUv;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
vec3 floorRefl;
{
    vec2 ruv = vReflUv.xy / vReflUv.w;
    ruv += ( normal.xy - nonPerturbedNormal.xy ) * reflDistortion; // normal map wobble
    ruv = clamp( ruv, reflTexel, 1.0 - reflTexel );
    // already blurred on the GPU (gaussian); always read the full-res level so it can't pop between mips
    floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb;
}
#if defined( RE_IndirectSpecular )
    // physical part: replaces the probe reflection, the PBR BRDF (fresnel/roughness/metal) is applied after this
    radiance = mix( radiance, floorRefl, reflStrength );
#endif`).replace(`#include <opaque_fragment>`,`{
    // art part: glossy coat on top (like a lacquered / epoxy floor), stronger at grazing angles
    float floorNdotV = saturate( dot( normal, normalize( vViewPosition ) ) );
    float floorF = reflCoat * mix( 0.15, 1.0, pow( 1.0 - floorNdotV, reflCoatPower ) );
    outgoingLight = mix( outgoingLight, floorRefl, floorF );
}
#include <opaque_fragment>`)};let r=e.customProgramCacheKey?.bind(e);return e.customProgramCacheKey=()=>(r?.()??``)+`|floorReflection`,e.needsUpdate=!0,e}},ct=32,lt=.15,ut=.75,dt=.3,ft=6;function pt(e,t,n,r,i,a,o,s){let c=i,l=r.size/c,u=new W({uniforms:{waterY:{value:n},range:{value:ct}},vertexShader:`
uniform float waterY;
varying float vH;
void main() {
    vec4 w = modelMatrix * vec4( position, 1.0 );
    vH = w.y - waterY;
    gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`
uniform float range;
varying float vH;
void main() {
    float t = clamp( vH / ( 2.0 * range ) + 0.5, 0.0, 1.0 ) * 255.0;
    gl_FragColor = vec4( floor( t ) / 255.0, fract( t ), 0.0, 1.0 );
}`,side:2}),d=new Ce,f=new Ce,p=[],m=n+1;for(let e of t){let t=mt(e,n+lt);for(let[e,n]of[[t.ground,d],[t.hanging,f]]){if(!e)continue;p.push(e);let t=new V(e,u);t.matrixAutoUpdate=!1,t.frustumCulled=!1,n.add(t)}m=Math.max(m,t.top)}let h=r.size/2,g=new ge(-h,h,h,-h,.5,m-n+ct+12);g.position.set(r.minX+h,m+10,r.maxZ-h),g.up.set(0,0,-1),g.lookAt(r.minX+h,n,r.maxZ-h),g.updateMatrixWorld();let _=new L(c,c,{depthBuffer:!0}),v=new Uint8Array(c*c*4),b=e.getRenderTarget(),x=e.xr.enabled,S=e.autoClear,w=e.shadowMap.autoUpdate,T=e.getClearColor(new N),O=e.getClearAlpha();e.xr.enabled=!1,e.autoClear=!0,e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.setRenderTarget(_),e.state.buffers.depth.setMask(!0),e.render(d,g),e.readRenderTargetPixels(_,0,0,c,c,v);let k=new Uint8Array(c*c*4);e.render(f,g),e.readRenderTargetPixels(_,0,0,c,c,k),e.setRenderTarget(b),e.setClearColor(T,O),e.xr.enabled=x,e.autoClear=S,e.shadowMap.autoUpdate=w,_.dispose(),u.dispose();for(let e of p)e.dispose();let A=-1e3,j=(e,t)=>e[t*4+3]===0?A:((e[t*4]+e[t*4+1]/255)/255-.5)*2*ct,M=new Float32Array(c*c),F=new Float32Array(c*c);for(let e=0;e<c*c;e++)M[e]=j(v,e),F[e]=Math.max(0,j(k,e));let I=e=>M[e]>0,R=new Float32Array(c*c),ee=s?Math.hypot(s.x,s.z):0;if(s&&s.y>.05&&ee>1e-4){let e=ee/s.y/l,t=-s.x/ee,n=s.z/ee,r=(r,i,a,o)=>{let s=Math.ceil(o*e);for(let l=Math.max(1,Math.floor(a*e));l<=s;l++){let a=Math.round(r+t*l),s=Math.round(i+n*l);if(a<0||s<0||a>=c||s>=c)break;let u=s*c+a;if(I(u)){if(M[u]>=o-l/e)break}else R[u]=1}};for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=e*c+t;M[n]>0&&r(t,e,0,M[n]),F[n]>0&&r(t,e,Math.max(0,F[n]-dt),F[n])}let i=new Float32Array(c*c);for(let e=0;e<2;e++){for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=Math.max(0,t-1),r=Math.min(c-1,t+1);i[e*c+t]=(R[e*c+n]+R[e*c+t]+R[e*c+r])/3}for(let e=0;e<c;e++){let t=Math.max(0,e-1)*c,n=Math.min(c-1,e+1)*c;for(let r=0;r<c;r++)R[e*c+r]=(i[t+r]+i[e*c+r]+i[n+r])/3}}}let te=1e20,z=new Float64Array(c*c);for(let e=0;e<c*c;e++)z[e]=I(e)?0:te;let ne=new Float64Array(c),re=new Float64Array(c),ie=new Int32Array(c),B=new Float64Array(c+1),ae=e=>{let t=0;ie[0]=0,B[0]=-1e20,B[1]=te;let n=(e,t)=>(ne[t]+t*t-(ne[e]+e*e))/(2*t-2*e);for(let r=1;r<e;r++){let e=n(ie[t],r);for(;t>0&&e<=B[t];)t--,e=n(ie[t],r);t++,ie[t]=r,B[t]=e,B[t+1]=te}t=0;for(let n=0;n<e;n++){for(;B[t+1]<n;)t++;let e=ie[t];re[n]=(n-e)*(n-e)+ne[e]}};for(let e=0;e<c;e++){for(let t=0;t<c;t++)ne[t]=z[t*c+e];ae(c);for(let t=0;t<c;t++)z[t*c+e]=re[t]}for(let e=0;e<c;e++){for(let t=0;t<c;t++)ne[t]=z[e*c+t];ae(c);for(let t=0;t<c;t++)z[e*c+t]=re[t]}let oe=new Float32Array(c*c).fill(ft),se=ft,ce=(e,t)=>{let n=Math.max(0,Math.ceil(e-se)),r=Math.min(c-1,Math.floor(e+se)),i=Math.max(0,Math.ceil(t-se)),a=Math.min(c-1,Math.floor(t+se));for(let o=i;o<=a;o++)for(let i=n;i<=r;i++){let n=Math.hypot(i-e,o-t);n<oe[o*c+i]&&(oe[o*c+i]=n)}},ue=(e,t)=>t===A||e-t>1?.5:Math.min(.95,Math.max(.05,e/(e-t)));for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=e*c+t;I(n)&&(t+1<c&&!I(n+1)&&ce(t+ue(M[n],M[n+1]),e),t>0&&!I(n-1)&&ce(t-ue(M[n],M[n-1]),e),e+1<c&&!I(n+c)&&ce(t,e+ue(M[n],M[n+c])),e>0&&!I(n-c)&&ce(t,e-ue(M[n],M[n-c])))}let de=new Uint16Array(c*c*4);for(let e=0;e<c*c;e++){let t=0,n=0;if(!I(e)){let r=Math.max(0,Math.sqrt(z[e])-.5),i=Math.min(1,Math.max(0,(oe[e]-4)/2));t=Math.min(a,(oe[e]*(1-i)+Math.max(r,oe[e])*i)*l),n=M[e]===A?o:Math.min(o,-M[e])}de[e*4]=E.toHalfFloat(t),de[e*4+1]=E.toHalfFloat(n),de[e*4+2]=E.toHalfFloat(R[e])}let H=new y(de,c,c,P,le);return H.name=`ShoreMap`,H.wrapS=H.wrapT=C,H.magFilter=H.minFilter=D,H.generateMipmaps=!1,H.colorSpace=``,H.needsUpdate=!0,H}function mt(e,t){let n=e.geometry.attributes.position,r=e.geometry.index,i=n.count,a=new Float32Array(i*3),o=new M,s=new Int32Array(i),c=new Map,l=-1/0;for(let t=0;t<i;t++){o.fromBufferAttribute(n,t).applyMatrix4(e.matrixWorld),a[t*3]=o.x,a[t*3+1]=o.y,a[t*3+2]=o.z,l=Math.max(l,o.y);let r=o.x.toFixed(3)+`,`+o.y.toFixed(3)+`,`+o.z.toFixed(3),i=c.get(r);i===void 0&&c.set(r,t),s[t]=i??t}let u=r?r.count:i,d=e=>s[r?r.getX(e):e],f=new Map;for(let e=0;e+2<u;e+=3)for(let t=0;t<3;t++){let n=d(e+t),r=d(e+(t+1)%3);if(n===r)continue;let a=n<r?n*i+r:r*i+n;f.set(a,(f.get(a)??0)+1)}let p=[];for(let[e,n]of f){if(n!==1)continue;let r=Math.floor(e/i),o=e%i;a[r*3+1]>t&&a[o*3+1]>t&&p.push(r,o)}let m=new Uint8Array(i),h=ut,g=e=>{if(m[e])return m[e]===1;let t=a[e*3],n=a[e*3+1],r=a[e*3+2];m[e]=2;for(let i=0;i<p.length;i+=2){let o=p[i]*3,s=p[i+1]*3,c=a[o],l=a[o+1],u=a[o+2],d=a[s],f=a[s+1],g=a[s+2];if(t<Math.min(c,d)-h||t>Math.max(c,d)+h||r<Math.min(u,g)-h||r>Math.max(u,g)+h||n<Math.min(l,f)-h||n>Math.max(l,f)+h)continue;let _=d-c,v=f-l,y=g-u,b=_*_+v*v+y*y,x=b>0?Math.min(1,Math.max(0,((t-c)*_+(n-l)*v+(r-u)*y)/b)):0,S=t-c-_*x,C=n-l-v*x,w=r-u-y*x;if(S*S+C*C+w*w<=h*h){m[e]=1;break}}return m[e]===1},_=Math.floor(u/3),v=new Uint8Array(_);if(p.length){for(let e=0;e<_;e++)v[e]=g(d(e*3))&&g(d(e*3+1))&&g(d(e*3+2))?1:0;let e=new Set,n=(e,t)=>e<t?e*i+t:t*i+e;for(let r=0;r<2;r++){e.clear();for(let t=0;t<_;t++)if(v[t])for(let r=0;r<3;r++)e.add(n(d(t*3+r),d(t*3+(r+1)%3)));for(let r=0;r<_;r++)if(!v[r])for(let i=0;i<3;i++){let o=d(r*3+i),s=d(r*3+(i+1)%3);if(a[d(r*3+(i+2)%3)*3+1]>t&&g(o)&&g(s)&&e.has(n(o,s))){v[r]=1;break}}}}let y=[],b=[];for(let e=0;e<_;e++)(v[e]?b:y).push(d(e*3),d(e*3+1),d(e*3+2));let x=new De(a,3),S=e=>{if(!e.length)return null;let t=new se;return t.setAttribute(`position`,x),t.setIndex(e),t};return{ground:S(y),hanging:S(b),top:l}}var ht=/^(Cruise_liner|Tanker_ship)$/,gt=class extends st{floorName=`water`;waterColor=new N(2639965);skyReflection=.05;skyReflectionExtra=0;reflectionTint=new N(0xd7e3f3);fogAmount=.55;surfaceRoughness=.16;sunGlint=.15;moonDirection=new M(0,1,0);moonLight=new N(0,0,0);moonRipples=.45;moonSoftness=.32;rippleSize=new j(6,16);swellSize=50;rippleStrength=.6;swell=1.7;rippleFadeDistance=400;speed=.64;shallowColor=new N(3899274);shallowStrength=.45;shallowReach=1.6;shallowDepth=.4;foam=.9;foamWidth=.32;foamSurge=5.5;foamOpacity=.72;foamBubble=.5;foamBreak=.28;shadow=.9;shoreMapSize=2048;waterUniforms={waterNormals:{value:null},waterTime:{value:0},waterTiles:{value:new F(1,1,1,1)},waterStrength:{value:new j(.2,1)},waterGlint:{value:1},waterShore:{value:null},waterShoreRect:{value:new F(0,0,0,0)},waterShoreParams:{value:new F(1,1,1,0)},waterFoam:{value:new F(0,1,0,0)},waterFoamShape:{value:new F(1,.55,.5,.45)},waterShallow:{value:new N},waterSkyReflection:{value:1},waterFog:{value:1},waterReflectionTint:{value:new N(1,1,1)},waterMoonDir:{value:new M(0,1,0)},waterMoonLight:{value:new N(0,0,0)},waterMoonShape:{value:new j(.45,.32)}};noShore=Tt();shoreKey=``;shoreCheckAt=0;shoreStart=-1;baked={state:`none`};awake(){this.strength=1,this.coat=0,this.coatPower=3.2,this.blur=.06,this.distortion=.1,this.resolutionScale=.5,this.waterUniforms.waterNormals.value=Et(256),this.waterUniforms.waterShore.value=this.noShore,bt!==`compute`&&this.loadBakedShore(),globalThis.__bakeShore=()=>this.bakeShore()}update(){let e=this.waterUniforms;e.waterTime.value=this.context.time.time*this.speed,e.waterTiles.value.set(this.rippleSize.x,this.rippleSize.y,this.swellSize,this.rippleFadeDistance),e.waterStrength.value.set(this.rippleStrength,this.swell),e.waterGlint.value=this.sunGlint,e.waterShoreParams.value.set(Math.max(.01,this.shallowReach),Math.max(.01,this.shallowDepth),this.shallowStrength,this.shadow),e.waterFoam.value.x=this.foam,e.waterFoam.value.y=Math.max(.01,this.foamWidth),e.waterFoamShape.value.set(2*Math.PI/Math.max(.5,this.foamSurge)/this.speed,this.foamOpacity,Math.max(.02,this.foamBubble),this.foamBreak),e.waterShallow.value.copy(this.shallowColor),e.waterSkyReflection.value=Math.min(1,this.skyReflection+this.skyReflectionExtra),e.waterFog.value=this.fogAmount,e.waterReflectionTint.value.copy(this.reflectionTint),e.waterMoonDir.value.copy(this.moonDirection).normalize(),e.waterMoonLight.value.copy(this.moonLight),e.waterMoonShape.value.set(Math.min(1,Math.max(0,this.moonRipples)),Math.min(1,Math.max(.02,this.moonSoftness))),this.updateShoreMap()}updateShoreMap(){if(this.baked.state===`used`)return;let e=this.context.time.time;if(this.shoreStart<0&&(this.shoreStart=e),this.baked.state===`loading`&&e-this.shoreStart<xt||e<this.shoreCheckAt||!this.floors.length||this.shoreMapSize<=0)return;this.shoreCheckAt=e+(e-this.shoreStart<60?1:10);let t=this.findLand();if(!t)return;let{land:n,waterY:r,region:i,toSun:a}=t;if(this.baked.state===`ready`){let e=this.baked.meta,t=St(n,r,a),i=wt(e.land,t);if(!i){this.useBakedShore();return}console.warn(`[Water] the baked shore map (public/shore) was made from other land (${i}) - working it out here. Make a new one with __bakeShore().`),this.baked={state:`none`}}let o=n.map(e=>e.geometry.uuid).join(`|`)+`|`+this.shoreMapSize;if(o===this.shoreKey)return;this.shoreKey=o;let s=Math.min(this.shoreMapSize,this.context.renderer.capabilities.maxTextureSize),c=this.waterUniforms,l=c.waterShore.value;c.waterShore.value=pt(this.context.renderer,n,r,i,s,vt,yt,a),c.waterShoreRect.value.set(i.minX,i.maxZ,1/i.size,1),c.waterFoam.value.z=vt,c.waterFoam.value.w=yt,l&&l!==this.noShore&&l.dispose()}findLand(){let e=new U;for(let t of this.floors)e.expandByObject(t);let t=e.max.y,n=[],r=new U,i=new U;if(this.context.scene.traverse(a=>{let o=a;if(o.isMesh&&o.geometry&&!this.floors.includes(o)&&_t(o)){for(let e=o;e;e=e.parent)if(ht.test(e.name))return;o.geometry.boundingBox||o.geometry.computeBoundingBox(),o.geometry.boundingBox&&(i.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),i.min.y>t-.01||i.max.y<t+.01||i.min.x<=e.min.x&&i.max.x>=e.max.x&&i.min.z<=e.min.z&&i.max.z>=e.max.z||(n.push(o),r.union(i)))}}),!n.length)return null;let a=Math.max(e.min.x,r.min.x-15),o=Math.min(e.max.x,r.max.x+15),s=Math.max(e.min.z,r.min.z-15),c=Math.min(e.max.z,r.max.z+15),l=Math.max(o-a,c-s);if(!(l>0))return null;let u={minX:(a+o-l)/2,maxZ:(s+c+l)/2,size:l},d=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);return{land:n,waterY:t,region:u,toSun:d?d.getWorldPosition(new M).sub(d.target.getWorldPosition(new M)).normalize():void 0}}async loadBakedShore(){this.baked={state:`loading`};try{let e=await(await fetch(new URL(`shore/shore.json`,document.baseURI),{cache:`no-cache`})).json(),t=await fetch(new URL(`shore/shore.png?v=${encodeURIComponent(e.made)}`,document.baseURI));if(!t.ok)throw Error(`shore.png: ${t.status}`);let n=await createImageBitmap(await t.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`,imageOrientation:`none`});this.baked={state:`ready`,meta:e,image:n}}catch(e){console.warn(`[Water] no baked shore map (public/shore) - working it out here`,e),this.baked={state:`none`}}}useBakedShore(){let{meta:e,image:t}=this.baked,n=new Oe(t);n.name=`ShoreMap (baked)`,n.flipY=!1,n.premultiplyAlpha=!1,n.wrapS=n.wrapT=C,n.magFilter=n.minFilter=D,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0;let r=this.waterUniforms,i=r.waterShore.value;r.waterShore.value=n,r.waterShoreRect.value.set(e.region.minX,e.region.maxZ,1/e.region.size,2),r.waterFoam.value.z=e.far,r.waterFoam.value.w=e.deep,i&&i!==this.noShore&&i.dispose(),this.baked={state:`used`,meta:e}}async bakeShore(e=!0){let t=this.findLand();if(!t)throw Error(`no land found`);let{land:n,waterY:r,region:i,toSun:a}=t,o=Math.min(this.shoreMapSize,this.context.renderer.capabilities.maxTextureSize),s=pt(this.context.renderer,n,r,i,o,vt,yt,a),c=s.image.data,l=new Uint8ClampedArray(o*o*4);for(let e=0;e<o*o;e++)l[e*4]=Math.round(Math.sqrt(Math.min(1,E.fromHalfFloat(c[e*4])/vt))*255),l[e*4+1]=Math.round(Math.min(1,E.fromHalfFloat(c[e*4+1])/yt)*255),l[e*4+2]=Math.round(Math.min(1,E.fromHalfFloat(c[e*4+2]))*255),l[e*4+3]=255;s.dispose();let u=new OffscreenCanvas(o,o);u.getContext(`2d`).putImageData(new ImageData(l,o,o),0,0);let d=await u.convertToBlob({type:`image/png`}),f={land:St(n,r,a),region:i,far:vt,deep:yt,pixels:o,made:new Date().toISOString()},p=new Blob([JSON.stringify(f,null,1)],{type:`application/json`});if(e)for(let[e,t]of[[`shore.png`,d],[`shore.json`,p]]){let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}return{meta:f,png:d,json:p}}onDestroy(){super.onDestroy(),this.waterUniforms.waterNormals.value?.dispose(),this.waterUniforms.waterShore.value?.dispose(),this.noShore.dispose()}patchMaterial(e){e.color.copy(this.waterColor),e.map=null,e.normalMap=null,e.roughnessMap=null,e.metalnessMap=null,e.aoMap=null,e.metalness=0,e.roughness=this.surfaceRoughness,super.patchMaterial(e),e.name=`Water`;let t=this.waterUniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWaterWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWaterWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D waterNormals;
uniform float waterTime;
uniform vec4 waterTiles;
uniform vec2 waterStrength;
uniform float waterGlint;
uniform sampler2D waterShore;
uniform vec4 waterShoreRect;
uniform vec4 waterShoreParams;
uniform vec4 waterFoam;
uniform vec4 waterFoamShape;
uniform vec3 waterShallow;
uniform float waterSkyReflection;
uniform float waterFog;
uniform vec3 waterReflectionTint;
uniform vec3 waterMoonDir;
uniform vec3 waterMoonLight;
uniform vec2 waterMoonShape;
varying vec3 vWaterWorld;
float waterFoamAmount = 0.0;
float waterShade = 0.0;`).replace(`#include <color_fragment>`,`#include <color_fragment>
if ( waterShoreRect.w > 0.5 ) {
    // red = distance to the shore, green = depth of the water there (units), blue = shadow; outside the map: open sea
    vec2 suv = vec2( vWaterWorld.x - waterShoreRect.x, waterShoreRect.y - vWaterWorld.z ) * waterShoreRect.z;
    vec3 shore = texture2D( waterShore, suv ).rgb;
    // baked map (8 bit): red holds the square root of distance / far, green depth / deep
    if ( waterShoreRect.w > 1.5 ) shore = vec3( shore.r * shore.r * waterFoam.z, shore.g * waterFoam.w, shore.b );
    float inMap = step( 0.0, suv.x ) * step( suv.x, 1.0 ) * step( 0.0, suv.y ) * step( suv.y, 1.0 );
    waterShade = shore.b * inMap * waterShoreParams.w;
    float shoreDist = mix( waterFoam.z, shore.r, inMap );
    float shoreDepth = mix( waterFoam.w, shore.g, inMap );

    // shallow water: lighter and greener towards the shore, and where the sea bed is close under the surface
    float shallow = max( exp( - shoreDist / waterShoreParams.x ), 1.0 - smoothstep( 0.0, waterShoreParams.y, shoreDepth ) );
    diffuseColor.rgb = mix( diffuseColor.rgb, waterShallow, shallow * waterShoreParams.z );

    // foam: the water surges up the wall and falls back; the foam band grows and shrinks with it, made of
    // drifting bubbles that thin out and break into patches as the water falls back. Never solid.
    vec2 fp = vWaterWorld.xz;
    float w = waterFoam.y, bub = waterFoamShape.z;
    // each stretch of shore surges in its own rhythm (a slow, large noise sets the timing)
    float rhythm = texture2D( waterNormals, fp / 19.0 ).x * 9.0 + texture2D( waterNormals, fp.yx / 7.0 ).y * 3.0;
    float surge = sin( waterTime * waterFoamShape.x + rhythm ) * 0.5 + 0.5;
    surge = surge * surge * ( 3.0 - 2.0 * surge );
    // bubbles: three layers of noise drifting in different directions, centred around 0
    float b1 = texture2D( waterNormals, fp / ( bub * 2.6 ) + waterTime * vec2( 0.035, -0.05 ) ).x;
    float b2 = texture2D( waterNormals, fp.yx / bub - waterTime * vec2( 0.07, 0.03 ) ).y;
    float b3 = texture2D( waterNormals, fp / ( bub * 0.45 ) + waterTime * vec2( -0.09, 0.11 ) ).x;
    float bubbles = ( ( b1 - 0.5 ) * 0.9 + ( b2 - 0.5 ) * 0.7 + ( b3 - 0.5 ) * 0.5 ) * 3.5;
    // the band: reaches out with the surge, its edge ragged by the bubbles
    float reach = w * ( 0.3 + 0.85 * surge ) * ( 1.0 + 0.35 * bubbles );
    float band = 1.0 - smoothstep( 0.0, max( reach, 1e-3 ), shoreDist );
    // falling back: the foam opens up into patches and thins out
    float open = waterFoamShape.w * ( 1.2 - surge );
    float patches = smoothstep( open - 0.35, open + 0.45, bubbles + band * 0.9 );
    // where the water touches the wall: a thin wet line that comes and goes with the surge
    float contact = ( 1.0 - smoothstep( 0.0, w * 0.1, shoreDist ) ) * ( 0.35 + 0.4 * surge );
    // the water running back leaves a few faint streaks that drift away from the wall
    float back = smoothstep( 0.75, 1.0, sin( shoreDist / w * 4.0 - waterTime * waterFoamShape.x * 1.3 + rhythm ) * 0.5 + 0.5 );
    back *= exp( - shoreDist / ( w * 2.2 ) ) * smoothstep( 0.1, 0.6, bubbles ) * ( 1.0 - surge ) * 0.35;
    // from far away the band is thinner than a pixel: let it fade instead of flicker
    float seen = 1.0 - smoothstep( 0.6, 2.0, fwidth( shoreDist ) / w );
    waterFoamAmount = clamp( band * patches + contact + back, 0.0, 1.0 ) * waterFoamShape.y * waterFoam.x * seen;
    diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.8, 0.85, 0.87 ), waterFoamAmount );
}`).replace(`floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb;`,`floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb * waterReflectionTint;`).replace(`radiance = mix( radiance, floorRefl, reflStrength );`,`radiance = mix( radiance, floorRefl, reflStrength );
    {
        // waves: the surface never mirrors more than this share of the sky, even seen edge-on
        float waterFresnel = 0.04 + 0.96 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 );
        radiance *= min( 1.0, waterSkyReflection / waterFresnel );
    }`).replace(`#include <fog_fragment>`,`#ifdef USE_FOG
    #ifdef FOG_EXP2
        float waterFogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
    #else
        float waterFogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, waterFogFactor * waterFog );
#endif`).replace(`#include <opaque_fragment>`,`{
    // moonlight: glitter on the ripples along a path towards the moon. Added here, after the light of the
    // time of day has darkened the sunlight, and before the fog.
    vec3 moonView = normalize( ( viewMatrix * vec4( waterMoonDir, 0.0 ) ).xyz );
    // only part of the ripples, and soft glints: a calm path of light instead of sparks scattered over the sea
    vec3 moonN = normalize( mix( geometryNormal, normal, waterMoonShape.x ) );
    PhysicalMaterial moonMat = material;
    moonMat.roughness = max( material.roughness, waterMoonShape.y );
    float moonNL = saturate( dot( moonN, moonView ) );
    outgoingLight += BRDF_GGX( moonView, geometryViewDir, moonN, moonMat ) * moonNL * waterMoonLight * ( 1.0 - waterFoamAmount );
}
#include <opaque_fragment>`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.85, waterFoamAmount ); // foam is matt`).replace(`outgoingLight = mix( outgoingLight, floorRefl, floorF );`,`outgoingLight = mix( outgoingLight, floorRefl, floorF * ( 1.0 - waterFoamAmount * 0.85 ) ); // ... and does not mirror`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directSpecular *= waterGlint * ( 1.0 - waterShade );
reflectedLight.directDiffuse *= 1.0 - waterShade;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
    // three layers of the same ripple map, moving in different directions (never repeats visibly)
    vec2 p = vWaterWorld.xz;
    vec2 sA = texture2D( waterNormals, p / waterTiles.x + waterTime * vec2( 0.31, 0.19 ) ).xy * 2.0 - 1.0;
    vec2 sB = texture2D( waterNormals, p.yx / waterTiles.y + waterTime * vec2( -0.11, 0.17 ) ).xy * 2.0 - 1.0;
    // large waves: the same pattern running against itself, so the surface heaves up and down
    // in place instead of only sliding in one direction
    vec2 sC = texture2D( waterNormals, p / waterTiles.z + waterTime * vec2( 0.045, 0.02 ) ).xy * 2.0 - 1.0;
    vec2 sD = texture2D( waterNormals, p.yx / ( waterTiles.z * 0.83 ) - waterTime * vec2( 0.035, 0.03 ) + 0.37 ).xy * 2.0 - 1.0;
    float fade = 1.0 / ( 1.0 + length( vViewPosition ) / waterTiles.w );
    vec2 slope = ( sA * 0.6 + sB + ( sC + sD.yx ) * 0.6 * waterStrength.y ) * waterStrength.x * fade;
    vec3 waterN = normalize( vec3( slope.x, 1.0, slope.y ) );   // world space, the surface is horizontal
    normal = normalize( ( viewMatrix * vec4( waterN, 0.0 ) ).xyz );
}`)};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>r()+`|water8`,e.needsUpdate=!0,e}};function _t(e){if(e.isBatchedMesh||e.isInstancedMesh)return!1;for(let t=e;t;t=t.parent)if(!t.visible)return!1;if(e.renderOrder<0)return!1;let t=Array.isArray(e.material)?e.material:[e.material];return t.length>0&&t.every(e=>!!e&&e.isMeshStandardMaterial&&!e.transparent&&e.depthWrite&&e.side!==1&&e.opacity>=1)}var vt=12,yt=2,bt=new URLSearchParams(location.search).get(`shore`),xt=8;function St(e,t,n){let r=new U,i=e=>Math.round(e*100)/100;return{meshes:e.map(e=>(r.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),{name:e.name,box:[r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].map(i)})).sort((e,t)=>e.name<t.name?-1:e.name>t.name?1:e.box[0]-t.box[0]),waterY:i(t),sun:n?[n.x,n.y,n.z].map(i):null}}var Ct=1;function wt(e,t){if(!e?.meshes)return`old file`;if(Math.abs(e.waterY-t.waterY)>.01)return`water level ${e.waterY} -> ${t.waterY}`;let n=e=>e?e.join(`,`):`-`;if(!e.sun!=!t.sun||e.sun&&t.sun&&e.sun.some((e,n)=>Math.abs(e-t.sun[n])>.02))return`sun ${n(e.sun)} -> ${n(t.sun)}`;if(e.meshes.length!==t.meshes.length)return`${e.meshes.length} -> ${t.meshes.length} land meshes`;for(let n=0;n<t.meshes.length;n++){let r=e.meshes[n],i=t.meshes[n];if(r.name!==i.name)return`mesh ${r.name} -> ${i.name}`;if(r.box.some((e,t)=>Math.abs(e-i.box[t])>Ct))return`${i.name} moved or changed`}return``}function Tt(){let e=new y(new Uint8Array([255,255,255,255]),1,1,P,S);return e.colorSpace=``,e.needsUpdate=!0,e}function Et(e){let t=0x9e3779b9,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=new Float32Array(e*e),i=1;for(let t of[4,8,16,32,64]){let a=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=(s+1)%t,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*t,d=Math.floor(u),f=(d+1)%t,p=u-d;p=p*p*(3-2*p);let m=a[s*t+d]+(a[s*t+f]-a[s*t+d])*p,h=a[c*t+d]+(a[c*t+f]-a[c*t+d])*p;r[n*e+o]+=(m+(h-m)*l)*i}}i*=.6}let a=new Float32Array(e*e),o=new Float32Array(e*e),s=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=t*e+n;a[i]=r[t*e+(n+1)%e]-r[t*e+(n+e-1)%e],o[i]=r[(t+1)%e*e+n]-r[(t+e-1)%e*e+n],s+=a[i]*a[i]+o[i]*o[i]}let c=.35/Math.sqrt(s/(e*e)),l=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)l[t*4]=Math.max(0,Math.min(255,Math.round((a[t]*c*.5+.5)*255))),l[t*4+1]=Math.max(0,Math.min(255,Math.round((o[t]*c*.5+.5)*255))),l[t*4+2]=255,l[t*4+3]=255;let u=new y(l,e,e,P,S);return u.name=`WaterRipples`,u.wrapS=u.wrapT=B,u.magFilter=D,u.minFilter=R,u.generateMipmaps=!0,u.anisotropy=8,u.colorSpace=``,u.needsUpdate=!0,u}var Dt=.1,Ot=400,kt=24,At=10,jt=.8,Mt=11,Nt=class extends d{stacks=[];height=11;scatterFrom=.35;topRadius=1.5;riseSpeed=.42;windDirection=new M(.8,0,.6);windDrift=3;density=.85;raggedness=.7;litColor=new N(1.5,1.48,1.42);shadeColor=new N(.27,.34,.51);dayLit=new N(1,1,1);dayShade=new N(1,1,1);glow=new N(0,0,0);puffs=110;mesh;material;noise;rand=new Float32Array;depth=new Float32Array;order=new Uint32Array;scratch=new Float32Array;aPos;aData;aExtra;history=new Float32Array(Ot);historyTime=-1;windNow=NaN;bendTable=new Float32Array;toSun=new M(-.68,.68,.26).normalize();v0=new M;v1=new M;start(){if(!this.stacks.length){this.enabled=!1;return}let e=this.stacks.length*this.puffs,t=625341585,n=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);this.rand=new Float32Array(e*6);for(let e=0;e<this.rand.length;e++)this.rand[e]=n();this.depth=new Float32Array(e),this.order=new Uint32Array(e),this.scratch=new Float32Array(e*8);let r=new oe;r.setAttribute(`position`,new De(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.aPos=new pe(new Float32Array(e*3),3),this.aData=new pe(new Float32Array(e*4),4),this.aExtra=new pe(new Float32Array(e*2),2);for(let e of[this.aPos,this.aData,this.aExtra])e.setUsage(ie);r.setAttribute(`iPos`,this.aPos),r.setAttribute(`iData`,this.aData),r.setAttribute(`iExtra`,this.aExtra),r.instanceCount=e,this.noise=Lt(128),this.material=new W({name:`Steam`,uniforms:w.merge([ee.fog,{steamNoise:{value:null},steamTime:{value:0},steamToSun:{value:new M},steamLit:{value:new N},steamShade:{value:new N},steamRagged:{value:.7}}]),vertexShader:Ft,fragmentShader:It,transparent:!0,depthWrite:!1,blending:1,fog:!0}),this.material.uniforms.steamNoise.value=this.noise,this.mesh=new V(r,this.material),this.mesh.name=`SteamPlumes`,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=10,this.context.scene.add(this.mesh)}updateWind(e){let t=this.history;if(this.windNow!==this.windNow||this.historyTime<0||e<this.historyTime){this.windNow=this.windDrift,t.fill(this.windDrift),this.historyTime=e;return}let n=Math.min(1,e-this.historyTime);this.windNow+=(this.windDrift-this.windNow)*(1-Math.exp(-n/jt));let r=Math.floor((e-this.historyTime)/Dt);r<=0?t[t.length-1]=this.windNow:(this.historyTime+=r*Dt,r=Math.min(r,t.length),t.copyWithin(0,r),t.fill(this.windNow,t.length-r))}windAgo(e){let t=this.history,n=t.length-1-e/Dt;if(n<=0)return t[0];let r=Math.floor(n);return r>=t.length-1?t[t.length-1]:t[r]+(t[r+1]-t[r])*(n-r)}fillBend(e,t){e[0]=0;for(let n=1;n<=kt;n++){let r=n/kt,i=0;for(let e=0;e<At;e++){let n=r*e/At,a=r*(e+1)/At,o=(n+a)/2;i+=(a**1.5-n**1.5)*this.windAgo((r-o)*t)}e[n]=i}}onEnable(){this.mesh&&(this.mesh.visible=!0)}onDisable(){this.mesh&&(this.mesh.visible=!1)}onDestroy(){this.mesh?.removeFromParent(),this.mesh?.geometry.dispose(),this.material?.dispose(),this.noise?.dispose()}onBeforeRender(){let e=this.mesh,t=this.context.mainCamera;if(!e||!t||!this.material)return;let n=this.context.time.time,r=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);r?.target&&this.toSun.copy(r.getWorldPosition(this.v0)).sub(r.target.getWorldPosition(this.v1)).normalize();let i=this.material.uniforms;i.steamTime.value=n,i.steamToSun.value.copy(this.toSun),i.steamLit.value.copy(this.litColor).multiply(this.dayLit).add(this.glow),i.steamShade.value.copy(this.shadeColor).multiply(this.dayShade).add(this.glow),i.steamRagged.value=this.raggedness;let a=t.getWorldPosition(this.v0),o=t.getWorldDirection(this.v1),s=this.windDirection,c=Math.hypot(s.x,s.z)||1,l=s.x/c,u=s.z/c,d=-u,f=l,p=this.toSun.x,m=this.toSun.y,h=this.toSun.z,g=this.puffs,_=this.scratch,v=this.rand,y=0;this.updateWind(n),this.bendTable.length!==this.stacks.length*25&&(this.bendTable=new Float32Array(this.stacks.length*25));for(let e=0;e<this.stacks.length;e++){let t=this.stacks[e],r=t.scale??1,i=this.height*r,s=i/this.riseSpeed,c=this.bendTable.subarray(e*25,(e+1)*25);this.fillBend(c,s);let b=t.diameter*.25,x=this.topRadius*r,S=e*1.618;for(let C=0;C<g;C++){let w=(e*g+C)*6,T=(n/s+(C+v[w])/g+S)%1,E=i*T,D=1+.22*Math.sin(E*1.6-n*this.riseSpeed*1.6+S*3)*Math.min(1,T*5),O=(b+(x-b)*T**.7)*D,k=T*kt,A=Math.min(23,Math.floor(k)),j=r*this.height/Mt*(c[A]+(c[A+1]-c[A])*(k-A))+Math.sin(E*.9-n*.2+S*2)*.2*T,M=Math.sin(E*.55+n*.12+S)*.35*T,N=v[w+1]*6.2831853+n*.12*(v[w+5]-.5),P=Pt(this.scatterFrom,1,T),F=Math.sqrt(v[w+2])*O*(.7+.9*P),I=Math.cos(N)*F,L=Math.sin(N)*F,R=(v[w+4]-.5)*O*(.6+.8*P),ee=t.x+l*j+d*M+I,te=t.y+E+R,z=t.z+u*j+f*M+L,ne=Pt(0,.03,T),re=(1-P)*(1-P),ie=this.density*ne*re*(1-T*.6*v[w+5]),B=.5+.5*Math.max(-1,Math.min(1,(I*p+R*m+L*h)/(.5*O))),V=y*8;_[V]=ee,_[V+1]=te,_[V+2]=z,_[V+3]=O*(.55+.6*v[w+3])*(1+.5*P),_[V+4]=ie,_[V+5]=v[w+1],_[V+6]=B,_[V+7]=T,this.depth[y]=(ee-a.x)*o.x+(te-a.y)*o.y+(z-a.z)*o.z,this.order[y]=y,y++}}let b=this.depth;this.order.sort((e,t)=>b[t]-b[e]);let x=this.aPos.array,S=this.aData.array,C=this.aExtra.array;for(let e=0;e<y;e++){let t=this.order[e]*8;x[e*3]=_[t],x[e*3+1]=_[t+1],x[e*3+2]=_[t+2],S[e*4]=_[t+3],S[e*4+1]=_[t+4],S[e*4+2]=_[t+5],S[e*4+3]=0,C[e*2]=_[t+6],C[e*2+1]=_[t+7]}this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aExtra.needsUpdate=!0}};function Pt(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var Ft=`
attribute vec3 iPos;    // world position of the puff
attribute vec4 iData;   // size, alpha, seed, -
attribute vec2 iExtra;  // column shade, age
uniform vec3 steamToSun;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vSun;
#include <common>
#include <fog_pars_vertex>
void main() {
    vUv = position.xy;
    vData = vec4( iData.y, iData.z, iExtra.x, iExtra.y );
    vSun = ( viewMatrix * vec4( steamToSun, 0.0 ) ).xyz;
    vec4 mvPosition = viewMatrix * vec4( iPos, 1.0 );
    mvPosition.xy += position.xy * iData.x;   // always faces the camera
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
}`,It=`
uniform sampler2D steamNoise;
uniform float steamTime;
uniform vec3 steamLit;
uniform vec3 steamShade;
uniform float steamRagged;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vSun;
#include <common>
#include <fog_pars_fragment>
void main() {
    float r2 = dot( vUv, vUv );
    if ( r2 >= 1.0 ) discard;
    float alpha = vData.x, seed = vData.y, shade = vData.z, age = vData.w;

    // every puff looks at a different, slowly moving piece of the noise pattern
    float ang = seed * 6.2831853;
    mat2 rot = mat2( cos( ang ), -sin( ang ), sin( ang ), cos( ang ) );
    vec2 q = rot * vUv * 0.17 + vec2( seed * 7.13, seed * 3.71 - steamTime * 0.012 );
    vec4 nA = texture2D( steamNoise, q );
    vec4 nB = texture2D( steamNoise, q * 2.3 + 0.37 );
    float n = nA.r * 0.65 + nB.g * 0.35;

    // soft ball with a ragged outline; older puffs break up more
    float body = 1.0 - r2;
    float a = smoothstep( 0.0, 0.45, body - n * mix( steamRagged, 1.0, age ) ) * alpha;
    if ( a < 0.004 ) discard;

    // shaded like a lumpy ball (view space)
    vec2 lump = ( nA.ba * 2.0 - 1.0 ) * rot;
    vec3 N = normalize( vec3( vUv + lump * 1.3, sqrt( body ) + 0.3 ) );
    float d = clamp( ( dot( N, normalize( vSun ) ) + 0.5 ) / 1.5, 0.0, 1.0 );
    float light = smoothstep( 0.0, 1.0, d * 0.75 + shade * 0.55 - 0.15 );

    gl_FragColor = vec4( mix( steamShade, steamLit, light ), a );
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
}`;function Lt(e){let t=305441741,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=()=>{let t=new Float32Array(e*e),r=1;for(let i of[4,8,16,32]){let a=new Float32Array(i*i);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*i,s=Math.floor(o),c=(s+1)%i,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*i,d=Math.floor(u),f=(d+1)%i,p=u-d;p=p*p*(3-2*p);let m=a[s*i+d]+(a[s*i+f]-a[s*i+d])*p,h=a[c*i+d]+(a[c*i+f]-a[c*i+d])*p;t[n*e+o]+=(m+(h-m)*l)*r}}r*=.55}let i=1/0,a=-1/0;for(let e of t)e<i&&(i=e),e>a&&(a=e);for(let e=0;e<t.length;e++)t[e]=(t[e]-i)/(a-i);return t},i=r(),a=r(),o=new Uint8Array(e*e*4),s=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,c=i[t*e+(n+1)%e]-i[t*e+(n+e-1)%e],l=i[(t+1)%e*e+n]-i[(t+e-1)%e*e+n];o[r*4]=s(i[r]),o[r*4+1]=s(a[r]),o[r*4+2]=s(.5-c*6),o[r*4+3]=s(.5-l*6)}let c=new y(o,e,e,P,S);return c.name=`SteamNoise`,c.wrapS=c.wrapT=B,c.magFilter=D,c.minFilter=R,c.generateMipmaps=!0,c.colorSpace=``,c.needsUpdate=!0,c}var Rt=class extends d{mapSize=4096;maxFootprint=70;noShadow=/^(SM_SkySphere|Area_Horizon|LandSub|water|HazeSky|SteamPlumes)$/;normalBias=.02;bias=-3e-4;light;frustum=[0,0,0,0,0,0];lastPos=new M;lastRot=new K;p=new M;q=new K;startTime=0;nextLoadRefresh=0;refreshAt=0;drawnFrom=``;start(){let e=this.context.scene,t=e.getObjectByProperty(`isDirectionalLight`,!0);if(!t?.shadow||!t.castShadow){console.warn(`[StaticSunShadow] no shadow casting directional light found`),this.enabled=!1;return}this.light=t,e.traverse(e=>{e.isMesh&&this.noShadow.test(e.name)&&(e.castShadow=!1)}),e.updateMatrixWorld(!0);let n=t.shadow.camera;t.shadow.updateMatrices(t);let r=n.matrixWorldInverse,i=new U,a=new U,o=new M;if(e.traverse(e=>{let t=e;if(t.isMesh&&t.castShadow&&t.visible&&t.geometry&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&(a.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),!(a.max.x-a.min.x>this.maxFootprint||a.max.z-a.min.z>this.maxFootprint))))for(let e=0;e<8;e++)o.set(e&1?a.max.x:a.min.x,e&2?a.max.y:a.min.y,e&4?a.max.z:a.min.z),i.expandByPoint(o.applyMatrix4(r))}),i.isEmpty()){this.enabled=!1;return}this.frustum=[i.min.x-2,i.max.x+2,i.min.y-2,i.max.y+2,-i.max.z-60,-i.min.z+5],this.applyFrustum();let s=Math.min(this.mapSize,this.context.renderer.capabilities.maxTextureSize);t.shadow.mapSize.set(s,s),t.shadow.map?.dispose(),t.shadow.map=null,t.shadow.bias=this.bias,t.shadow.normalBias=this.normalBias,this.context.renderer.shadowMap.autoUpdate=!1,this.context.renderer.shadowMap.needsUpdate=!0,this.castersChanged(),this.startTime=this.context.time.time,console.log(`[StaticSunShadow] ${s}px over ${(this.frustum[1]-this.frustum[0]).toFixed(0)} x ${(this.frustum[3]-this.frustum[2]).toFixed(0)} units`)}onDisable(){this.context.renderer.shadowMap.autoUpdate=!0}castersChanged(){let e=[];this.context.scene.traverseVisible(t=>{let n=t;if(!n.isMesh||!n.castShadow||!n.geometry)return;let r=Array.isArray(n.material)?n.material[0]:n.material,i=n.geometry.getAttribute(`position`);e.push(n.id,n.geometry.id,i?i.version??0:0,n.geometry.index?.count??0,r?.alphaTest>0?(r.map?.id??0)+`:`+(r.map?.image?.width??0):0)});let t=e.join(`,`);return t!==this.drawnFrom&&(this.drawnFrom=t,!0)}applyFrustum(){let e=this.light.shadow.camera,t=this.frustum;e.left=t[0],e.right=t[1],e.bottom=t[2],e.top=t[3],e.near=t[4],e.far=t[5],e.updateProjectionMatrix()}update(){let e=this.light,t=this.context.mainCamera;if(!e||!t)return;let n=this.context.renderer,r=this.context.time.time,i=!1,a=!1;(e.shadow.camera.right!==this.frustum[1]||e.shadow.camera.far!==this.frustum[5])&&(this.applyFrustum(),i=a=!0),n.shadowMap.autoUpdate&&(n.shadowMap.autoUpdate=!1),r<this.startTime+30&&r>=this.nextLoadRefresh&&(this.nextLoadRefresh=r+1.5,i=!0),t.getWorldPosition(this.p),t.getWorldQuaternion(this.q),this.p.distanceToSquared(this.lastPos)>1e-6||Math.abs(this.q.dot(this.lastRot))<.999999?(this.lastPos.copy(this.p),this.lastRot.copy(this.q),this.refreshAt=r+.4):this.refreshAt&&r>=this.refreshAt&&(this.refreshAt=0,i=!0),i&&(a||this.castersChanged())&&(n.shadowMap.needsUpdate=!0)}},zt=.2,Bt=.8,Vt=.3,Ht=`irradiance += lightMapIrradiance;`,Ut=`( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`;{let e=G.lights_fragment_maps;e.includes(Ht)?G.lights_fragment_maps=e.replace(Ht,`
		#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
		{
			// the last shadow casting sun is a helper without light (GroundShadows.ts)
			vec3 gsHelper = directionalLights[ NUM_DIR_LIGHT_SHADOWS - 1 ].color;
			if ( receiveShadow && gsHelper.r + gsHelper.g + gsHelper.b == 0.0 ) {
				DirectionalLightShadow gsShadow = directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS - 1 ];
				float gsLit = getShadow( directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS - 1 ], gsShadow.shadowMapSize, gsShadow.shadowIntensity, gsShadow.shadowBias, gsShadow.shadowRadius, vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS - 1 ] );
				vec3 gsSun = directionalLights[ 0 ].color * saturate( dot( geometryNormal, directionalLights[ 0 ].direction ) );
				vec3 gsFloor = min( lightMapIrradiance, directionalLights[ 0 ].color * ${zt.toFixed(3)} ) * ${Bt.toFixed(3)};
				vec3 gsDark = max( lightMapIrradiance - gsSun * ( 1.0 - gsLit ), gsFloor );
				const vec3 gsLuma = vec3( 0.2126, 0.7152, 0.0722 );
				float gsRatio = dot( gsDark, gsLuma ) / max( dot( lightMapIrradiance, gsLuma ), 0.0001 );
				lightMapIrradiance = min( lightMapIrradiance, mix( lightMapIrradiance * gsRatio, gsDark, ${Vt.toFixed(3)} ) );
			}
		}
		#endif
		${Ht}`):console.warn(`[GroundShadows] lightmap line not found - no tree shadows on the baked ground.`);let t=G.lights_fragment_begin;t.includes(Ut)&&(G.lights_fragment_begin=t.replace(Ut,`( directLight.visible && receiveShadow && directLight.color != vec3( 0.0 ) ) ? getShadow( directionalShadowMap[ i ]`))}var Wt=/^(trees?|vehicles?|cars?|props?)([ _\-.(]|\d|$)/i,Gt=/^props?([ _\-.(]|\d|$)/i;function Kt(e,t=Wt){for(;e;e=e.parent)if(t.test(e.name))return!0;return!1}var qt=class extends d{groups=Wt;mapSize=2048;strength=1;softness=1.5;helper;sun;casters=new Set;parked=[];sunAuto=!0;drawing=!1;drawn=!1;want=!0;startTime=0;nextLoadRefresh=0;refreshAt=0;lastPos=new M;lastRot=new K;p=new M;q=new K;start(){let e=this.context.scene,t=e.getObjectByProperty(`isDirectionalLight`,!0);if(this.collect(),!t?.shadow||!t.castShadow||!this.casters.size){this.enabled=!1;return}this.sun=t,e.updateMatrixWorld(!0);let n=new U,r=new U,i=[...this.casters].filter(e=>!e.isBatchedMesh&&!e.isInstancedMesh);for(let e of i)n.union(this.boxOf(e,r));let a=n.getCenter(new M),o=t.getWorldPosition(new M).sub(t.target.getWorldPosition(new M)).normalize(),s=new ne(0,0);s.name=`GroundShadowHelper`,s.castShadow=!0,s.target.position.copy(a),s.position.copy(a).addScaledVector(o,100),e.add(s.target),e.add(s),s.updateMatrixWorld(!0),s.target.updateMatrixWorld(!0);let c=s.shadow;c.updateMatrices(s);let l=c.camera.matrixWorldInverse,u=new U,d=new M;for(let e of i){this.boxOf(e,r);for(let e=0;e<8;e++)d.set(e&1?r.max.x:r.min.x,e&2?r.max.y:r.min.y,e&4?r.max.z:r.min.z),u.expandByPoint(d.applyMatrix4(l))}let f=c.camera;f.left=u.min.x-1,f.right=u.max.x+1,f.bottom=u.min.y-1,f.top=u.max.y+1,f.near=-u.max.z-5,f.far=-u.min.z+80,f.updateProjectionMatrix();let p=Math.min(this.mapSize,this.context.renderer.capabilities.maxTextureSize);c.mapSize.set(p,p),c.bias=0,c.normalBias=0,c.radius=this.softness,c.intensity=0,c.autoUpdate=!1,this.helper=s,this.startTime=this.context.time.time,console.log(`[GroundShadows] ${this.casters.size} casters, ${p}px over ${(f.right-f.left).toFixed(0)} x ${(f.top-f.bottom).toFixed(0)} units`)}collect(){let e=this.context.scene;this.casters.clear();let t=new Set,n=new Set;e.traverse(e=>{let r=e;if(r.isMesh&&Kt(r,Gt)){r.castShadow=!0;for(let e of Array.isArray(r.material)?r.material:[r.material])n.add(e)}if(r.isMesh&&r.castShadow&&Kt(r,this.groups)){this.casters.add(r);for(let e of Array.isArray(r.material)?r.material:[r.material])t.add(e)}}),e.traverse(e=>{let r=e;if(!(r.isBatchedMesh||r.isInstancedMesh)||this.casters.has(r))return;let i=Array.isArray(r.material)?r.material:[r.material];i.length&&i.every(e=>t.has(e))&&(!r.castShadow&&i.every(e=>n.has(e))&&(r.castShadow=!0),r.castShadow&&this.casters.add(r))})}boxOf(e,t){return e.geometry.boundingBox||e.geometry.computeBoundingBox(),t.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld)}onDestroy(){this.restore(),this.helper&&(this.helper.removeFromParent(),this.helper.target.removeFromParent(),this.helper.shadow.map?.dispose())}update(){let e=this.helper,t=this.context.mainCamera;if(!e||!t)return;e.shadow.radius=this.softness,this.drawn&&(e.shadow.intensity=this.strength);let n=this.context.time.time;n<this.startTime+30&&n>=this.nextLoadRefresh&&(this.nextLoadRefresh=n+1.5,this.want=!0),t.getWorldPosition(this.p),t.getWorldQuaternion(this.q),this.p.distanceToSquared(this.lastPos)>1e-6||Math.abs(this.q.dot(this.lastRot))<.999999?(this.lastPos.copy(this.p),this.lastRot.copy(this.q),this.refreshAt=n+.5):this.refreshAt&&n>=this.refreshAt&&(this.refreshAt=0,this.want=!0)}onBeforeRender(){let e=this.helper,t=this.sun;if(!e||!t||!this.want||this.drawing||J.inside)return;let n=this.context.renderer.shadowMap;n.enabled&&!n.needsUpdate&&(this.collect(),this.context.scene.traverse(e=>{e.castShadow&&e.isMesh&&!this.casters.has(e)&&(e.castShadow=!1,this.parked.push(e))}),this.sunAuto=t.shadow.autoUpdate,t.shadow.autoUpdate=!1,t.shadow.needsUpdate=!1,e.shadow.needsUpdate=!0,n.needsUpdate=!0,this.drawing=!0)}onAfterRender(){if(!this.drawing)return;let e=this.helper.shadow.needsUpdate===!1;this.restore(),e&&(this.want=!1,this.drawn=!0)}restore(){if(this.drawing){for(let e of this.parked)e.castShadow=!0;this.parked.length=0,this.sun&&(this.sun.shadow.autoUpdate=this.sunAuto),this.drawing=!1}}},Jt=new URLSearchParams(location.search).has(`treeshadowwind`),Yt=`uniform vec4 foliageParams;
uniform vec4 foliageWind;
uniform vec4 foliageGust;
uniform vec2 foliageGustTop;
uniform float foliageTreeHeight;
uniform float foliageTime;
float foliageHash( float n ) { return fract( sin( n * 127.1 ) * 43758.5453 ); }`,Xt=`{
    // wind: one way only; the tree stands bent a little, gusts bend it further and let go (see "wind" above)
    mat4 foliageM = modelMatrix;
    #ifdef USE_BATCHING
        foliageM = foliageM * batchingMatrix;
    #endif
    #ifdef USE_INSTANCING
        foliageM = foliageM * instanceMatrix;
    #endif
    vec3 foliageFoot = ( foliageM * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
    vec3 foliageAt = ( foliageM * vec4( transformed, 1.0 ) ).xyz;
    float foliageUp = max( foliageAt.y - foliageFoot.y, 0.0 );
    float foliageTall = max( foliageTreeHeight, 0.1 );
    vec2 foliageTo = vec2( foliageWind.x, foliageWind.y );
    float foliageOwn = fract( sin( dot( foliageFoot.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    // where the gust is: it runs across the site with the wind (+ a little of the tree's own)
    float foliageCycle = ( foliageTime - dot( foliageFoot.xz, foliageTo ) / foliageGust.y ) / foliageGust.x + foliageOwn * 0.15;
    float foliageK = floor( foliageCycle ), foliageW = fract( foliageCycle );
    float foliageAmp = 0.25 + 0.75 * foliageHash( foliageK );
    // quick to come (first 15 % of the cycle), slow to go, a small swing back past rest, then still
    float foliageGustNow = foliageW < 0.15
        ? smoothstep( 0.0, 0.15, foliageW )
        : exp( - ( foliageW - 0.15 ) * 5.0 ) * cos( ( foliageW - 0.15 ) * 6.0 );
    // the end of the last gust fades into this one
    float foliageLast = 0.25 + 0.75 * foliageHash( foliageK - 1.0 );
    foliageGustNow = foliageAmp * foliageGustNow + foliageLast * exp( - ( foliageW + 0.85 ) * 5.0 ) * cos( ( foliageW + 0.85 ) * 6.0 );
    // 12-29: the strongest moments (a strong gust on top of the end of the last one) laid the trees down: above
    // foliageGustTop.x only foliageGustTop.y of the gust counts
    if ( foliageGustNow > foliageGustTop.x ) foliageGustNow = foliageGustTop.x + ( foliageGustNow - foliageGustTop.x ) * foliageGustTop.y;
    float foliageLean = foliageWind.z * ( foliageGust.w + foliageGust.z * foliageGustNow );
    // foot stays, the top bends: the sideways move grows with the square of the height
    float foliageBend = foliageUp * foliageUp / foliageTall;
    vec3 foliageMove = vec3( foliageTo.x, 0.0, foliageTo.y ) * foliageLean * foliageBend;
    foliageMove.y -= 0.5 * foliageLean * foliageLean * foliageBend;
    if ( foliageParams.w > 0.0 ) {
        // leaves shimmer: small, quick, sideways only, stronger in a gust; neighbouring leaves out of step
        float foliageWave = foliageTime * 9.0 + dot( foliageAt, vec3( 9.1, 7.3, 8.7 ) );
        float foliageFlutter = foliageWind.w * foliageTall * ( 0.6 + 0.6 * max( foliageGustNow, 0.0 ) ) * min( foliageUp / foliageTall, 1.0 );
        foliageMove.xz += vec2( sin( foliageWave ), cos( foliageWave * 1.13 ) ) * foliageFlutter;
    }
    transformed += inverse( mat3( foliageM ) ) * foliageMove;
}`,Zt=class extends d{groups=/^trees?([ _\-.(]|\d|$)/i;skyLight=new N(.82,.93,1.1);groundLight=new N(.6,.62,.52);fill=.85;translucency=.45;scatter=.22;throughColor=new N(1,1.08,.75);saturation=.75;bottom=.25;top=1.1;gradientFrom=.3;gradientTo=.95;gradientOnSun=.9;topOnSun=.75;airColor=new N(.92,.97,1.06);shadeToAir=.6;shadeBelow=.12;veil=0;skySheen=.15;variety=.12;mipAlpha=.3;wind=15;windDirection=new M(1,0,0);leanStill=.03;leanPerWind=.02;leanMax=.3;leanSteady=.5;gustStrength=1.2;gustKnee=.5;gustTop=.5;gustEvery=5;gustSpeed=14;flutterStill=.005;flutterPerWind=3e-4;vivid=.2;backlight=.45;looks={"Lemon Branch Terain":{saturation:.5,tint:[1.02,.92,.93],sun:.55,shade:.95,gradient:.4,air:.5,sheen:.5}};shared={foliageSky:{value:new N},foliageGround:{value:new N},foliageThrough:{value:new N},foliageHeights:{value:null},foliageRect:{value:new F(0,0,0,0)},foliageGradient:{value:new F(1,1,0,1)},foliageOnSun:{value:1},foliageSunTop:{value:1},foliageAir:{value:new F(0,0,.1,0)},foliageAirColor:{value:new N(1,1,1)},foliageVariety:{value:new F(0,0,0,0)},foliageWind:{value:new F(1,0,0,0)},foliageGust:{value:new F(5,14,.8,.5)},foliageGustTop:{value:new j(.5,.5)},foliageTreeHeight:{value:3},foliageTime:{value:0}};heightsKey=``;leafParams={value:new F};barkParams={value:new F};daylight=1;done=new Set;shadowOf=new Map;leaves=[];barkGradient={value:1};barkTint={value:new N(1,1,1)};barkLook={value:new F(1,1,1,1)};nextScan=0;windNow=15;update(){this.shared.foliageSky.value.copy(this.skyLight).multiplyScalar(this.fill),this.shared.foliageGround.value.copy(this.groundLight).multiplyScalar(this.fill),this.shared.foliageThrough.value.copy(this.throughColor),this.leafParams.value.set(this.translucency,this.scatter,this.saturation,1);for(let e of this.leaves){let t=this.looks[e.name];e.params.value.set(this.translucency,this.scatter,t?.saturation??this.saturation,1),t?.tint?e.tint.value.setRGB(t.tint[0],t.tint[1],t.tint[2]):e.tint.value.setRGB(1,1,1),e.look.value.set(t?.sun??1,t?.shade??1,t?.air??1,t?.sheen??1),e.gradient.value=t?.gradient??1}this.shared.foliageAir.value.set(this.shadeToAir,this.veil*this.daylight,Math.max(.001,this.shadeBelow),this.skySheen*this.daylight);let e=this.shared.foliageAirColor.value.copy(this.airColor);e.multiplyScalar(1/Math.max(.001,.2126*e.r+.7152*e.g+.0722*e.b)),this.barkParams.value.set(0,0,1,0),this.shared.foliageGradient.value.set(this.bottom,this.top,this.gradientFrom,Math.max(this.gradientFrom+.01,this.gradientTo)),this.shared.foliageOnSun.value=this.gradientOnSun,this.shared.foliageSunTop.value=this.topOnSun,this.shared.foliageVariety.value.set(this.variety,this.mipAlpha,this.vivid,this.backlight);let t=Math.min(.1,this.context.time.deltaTime);this.windNow+=(this.wind-this.windNow)*(1-Math.exp(-t/.8));let n=this.windDirection,r=Math.hypot(n.x,n.z)||1;this.shared.foliageWind.value.set(n.x/r,n.z/r,Math.min(this.leanMax,this.leanStill+this.leanPerWind*this.windNow),this.flutterStill+this.flutterPerWind*this.windNow),this.shared.foliageTime.value=this.context.time.time%3600,this.shared.foliageGust.value.set(Math.max(.5,this.gustEvery),Math.max(.1,this.gustSpeed),this.gustStrength,this.leanSteady),this.shared.foliageGustTop.value.set(this.gustKnee,this.gustTop);let i=this.context.time.time;if(i<this.nextScan)return;this.nextScan=i+(i<60?2:20);let a=[];this.context.scene.traverse(e=>{let t=e;if(t.isMesh&&t.geometry&&Kt(t,this.groups)){a.push(t);for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&!this.done.has(e)&&this.patch(e)}}),Jt&&this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||Array.isArray(t.material))return;let n=this.shadowOf.get(t.material);n&&t.customDepthMaterial!==n&&(t.customDepthMaterial=n)}),this.updateHeights(a)}onDestroy(){this.shared.foliageHeights.value?.dispose()}updateHeights(e){let t=new Map,n=new U;for(let r of e){if(r.geometry.boundingBox||r.geometry.computeBoundingBox(),!r.geometry.boundingBox)continue;n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);let e=r.parent&&!this.groups.test(r.parent.name)?r.parent:r,i=t.get(e);i?i.union(n):t.set(e,n.clone())}let r=[...t.values()];r.length&&(this.shared.foliageTreeHeight.value=r.reduce((e,t)=>e+t.max.y-t.min.y,0)/r.length);let i=new U,a=``;for(let e of r)i.union(e),a+=`${e.min.x.toFixed(2)},${e.min.y.toFixed(2)},${e.max.y.toFixed(2)},${e.max.z.toFixed(2)};`;if(!r.length||a===this.heightsKey)return;this.heightsKey=a;let o=Math.max(i.max.x-i.min.x,i.max.z-i.min.z)+2,s=i.getCenter(new M),c=s.x-o/2,l=s.z+o/2,u=i.min.y,d=Math.max(64,Math.min(1024,Math.ceil(o/.08))),f=o/d,p=new Float32Array(d*d),m=new Float32Array(d*d),h=new Float32Array(d*d);for(let e of r){let t=(e.min.x+e.max.x)/2,n=(e.min.z+e.max.z)/2,r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)*.5*1.45,i=Math.max(0,Math.floor((t-r-c)/f)),a=Math.min(d-1,Math.ceil((t+r-c)/f)),o=Math.max(0,Math.floor((l-n-r)/f)),s=Math.min(d-1,Math.ceil((l-n+r)/f));for(let u=o;u<=s;u++)for(let o=i;o<=a;o++){let i=c+(o+.5)*f-t,a=l-(u+.5)*f-n,s=Math.sqrt(i*i+a*a)/r;if(s>=1)continue;let g=(1-s*s)*(1-s*s)+.001,_=u*d+o;p[_]+=g,m[_]+=g*e.min.y,h[_]+=g*e.max.y}}let g=new Uint16Array(d*d*2);for(let e=0;e<d*d;e++)p[e]<=0||(g[e*2]=E.toHalfFloat(m[e]/p[e]-u+1),g[e*2+1]=E.toHalfFloat(h[e]/p[e]-u+1));let _=new y(g,d,d,te,le);_.name=`FoliageHeights`,_.wrapS=_.wrapT=C,_.magFilter=_.minFilter=D,_.generateMipmaps=!1,_.colorSpace=``,_.needsUpdate=!0,this.shared.foliageHeights.value?.dispose(),this.shared.foliageHeights.value=_,this.shared.foliageRect.value.set(c,l,1/o,u-1)}patch(e){this.done.add(e);let t=e.alphaTest>0;t&&(e.shadowSide=2);let n=t?{name:e.name,params:{value:this.leafParams.value.clone()},tint:{value:new N(1,1,1)},look:{value:new F(1,1,1,1)},gradient:{value:1}}:null;n&&this.leaves.push(n);let r={...this.shared,foliageParams:n?n.params:this.barkParams,foliageTint:n?n.tint:this.barkTint,foliageLook:n?n.look:this.barkLook,foliageGradientAmount:n?n.gradient:this.barkGradient},i=new v({depthPacking:x});i.name=e.name+` (shadow, wind)`,i.onBeforeCompile=e=>{Object.assign(e.uniforms,{foliageParams:r.foliageParams,foliageWind:this.shared.foliageWind,foliageGust:this.shared.foliageGust,foliageGustTop:this.shared.foliageGustTop,foliageTreeHeight:this.shared.foliageTreeHeight,foliageTime:this.shared.foliageTime}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Yt}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Xt}`)},i.customProgramCacheKey=()=>`foliage-wind-shadow1`,this.shadowOf.set(e,i);let a=e.onBeforeCompile;e.onBeforeCompile=(t,n)=>{a?.call(e,t,n),Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${Yt}
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${Xt}`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 foliagePos = vec4( transformed, 1.0 );
    vec4 foliageRoot = vec4( 0.0, 0.0, 0.0, 1.0 );
    #ifdef USE_BATCHING
        foliagePos = batchingMatrix * foliagePos;
        foliageRoot = batchingMatrix * foliageRoot;
    #endif
    #ifdef USE_INSTANCING
        foliagePos = instanceMatrix * foliagePos;
        foliageRoot = instanceMatrix * foliageRoot;
    #endif
    vFoliageWorld = ( modelMatrix * foliagePos ).xyz;
    // two random numbers per tree, from where the tree stands
    vec3 foliageAt = ( modelMatrix * foliageRoot ).xyz;
    vFoliageTree = fract( sin( vec2( dot( foliageAt.xz, vec2( 12.9898, 78.233 ) ), dot( foliageAt.xz, vec2( 39.346, 11.135 ) ) ) ) * 43758.5453 );
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 foliageSky;
uniform vec3 foliageGround;
uniform vec3 foliageThrough;
uniform vec4 foliageParams;
uniform vec3 foliageTint;
uniform vec4 foliageLook;
uniform float foliageGradientAmount;
uniform sampler2D foliageHeights;
uniform vec4 foliageRect;
uniform vec4 foliageGradient;
uniform float foliageOnSun;
uniform float foliageSunTop;
uniform vec4 foliageAir;
uniform vec3 foliageAirColor;
uniform vec4 foliageVariety;
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <alphatest_fragment>`,`#if defined( USE_MAP ) && defined( USE_ALPHATEST )
{
    // keep the crown as full far away as near by: raise the alpha with the mip level the texture is read from
    vec2 foliageTexel = vMapUv * vec2( textureSize( map, 0 ) );
    vec2 foliageDx = dFdx( foliageTexel ), foliageDy = dFdy( foliageTexel );
    float foliageMip = max( 0.0, 0.5 * log2( max( dot( foliageDx, foliageDx ), dot( foliageDy, foliageDy ) ) ) );
    diffuseColor.a *= 1.0 + foliageMip * foliageVariety.y;
}
#endif
#include <alphatest_fragment>`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = mix( vec3( dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), diffuseColor.rgb, foliageParams.z ) * foliageTint;
if ( foliageParams.w > 0.0 ) {
    // every tree a little different: brighter or darker, a little more yellow or more green
    diffuseColor.rgb *= ( 1.0 + ( vFoliageTree.x * 2.0 - 1.0 ) * foliageVariety.x ) * mix( vec3( 1.0, 1.0, 1.0 ), vec3( 1.06, 1.0, 0.86 ), vFoliageTree.y * foliageVariety.x * 4.0 );
}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectDiffuse )
{
    // fill light: sky from above, bounce from below, instead of the reflection probe
    float foliageUp = inverseTransformDirection( geometryNormal, viewMatrix ).y * 0.5 + 0.5;
    iblIrradiance = vec3( 0.0 );
    irradiance += mix( foliageGround, foliageSky, foliageUp );
}
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
if ( foliageParams.x + foliageParams.y > 0.0 ) {
    float foliageLit = 1.0;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    {
        DirectionalLightShadow foliageShadow = directionalLightShadows[ 0 ];
        foliageLit = receiveShadow ? getShadow( directionalShadowMap[ 0 ], foliageShadow.shadowMapSize, foliageShadow.shadowIntensity, foliageShadow.shadowBias, foliageShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] ) : 1.0;
    }
    #endif
    // through the leaf from behind + sunlight scattered into the shaded inside of the crown
    float foliageBack = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
    float foliageAmount = foliageBack * foliageLit * foliageParams.x + ( 1.0 - foliageLit ) * foliageParams.y;
    reflectedLight.directDiffuse += directionalLights[ 0 ].color * foliageAmount * BRDF_Lambert( material.diffuseColor * foliageThrough );
    #ifdef USE_COLOR
    if ( foliageParams.w > 0.0 && foliageVariety.w > 0.0 ) {
        // backlight: looking towards the sun, the outer leaves of the crown glow yellow-green with the light coming
        // through them; the leaves deep inside (darker vertex colour, see TreeLook) stay dark
        // compared on the ground plane: the site is mostly seen from above, the sun stands high, so "towards the sun"
        // means facing the sun's side of the sky
        vec3 foliageSunW = inverseTransformDirection( directionalLights[ 0 ].direction, viewMatrix );
        vec3 foliageLookW = vFoliageWorld - cameraPosition;
        float foliageToSun = saturate( dot( normalize( foliageLookW.xz + 1e-4 ), normalize( foliageSunW.xz + 1e-4 ) ) );
        float foliageBackFace = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
        float foliageGlow = pow( foliageToSun, 2.0 ) * ( 0.35 + 0.65 * foliageBackFace );
        float foliageOuter = smoothstep( 0.6, 1.0, vColor.r );
        reflectedLight.directDiffuse += directionalLights[ 0 ].color * ( foliageGlow * foliageOuter * ( 0.4 + 0.6 * foliageLit ) * foliageVariety.w ) * material.diffuseColor * foliageThrough;
    }
    #endif
}
#endif
float foliageShade = 1.0;
if ( foliageRect.z > 0.0 ) {
    // brighter at the top of the tree, darker towards its foot (red = ground level, green = top of the tree here)
    vec2 foliageUv = vec2( vFoliageWorld.x - foliageRect.x, foliageRect.y - vFoliageWorld.z ) * foliageRect.z;
    vec2 foliageSpan = texture2D( foliageHeights, foliageUv ).rg;
    if ( foliageSpan.g > 0.0 ) {
        float foliageH = clamp( ( vFoliageWorld.y - foliageRect.w - foliageSpan.r ) / max( foliageSpan.g - foliageSpan.r, 0.05 ), 0.0, 1.0 );
        foliageShade = mix( 1.0, mix( foliageGradient.x, foliageGradient.y, smoothstep( foliageGradient.z, foliageGradient.w, foliageH ) ), foliageGradientAmount );
        reflectedLight.indirectDiffuse *= foliageShade;
        reflectedLight.directDiffuse *= mix( 1.0, min( foliageShade, foliageSunTop ), foliageOnSun );
    }
}
// the look of this material: sunlight and all other light, each on its own
reflectedLight.directDiffuse *= foliageLook.x;
reflectedLight.indirectDiffuse *= foliageLook.y;`).replace(`#include <opaque_fragment>`,`if ( foliageParams.w > 0.0 && foliageVariety.z > 0.0 ) {
    // leaves in the sun: some colour back and a little warmer, so the trees look fresh; the shade is left alone
    float foliageAll = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) + 1e-4;
    float foliageSunShare = clamp( dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) ) / foliageAll, 0.0, 1.0 );
    float foliageVivid = foliageVariety.z * foliageSunShare;
    outgoingLight = max( mix( vec3( foliageAll ), outgoingLight, 1.0 + foliageVivid ), 0.0 ) * mix( vec3( 1.0 ), vec3( 1.03, 1.06, 0.9 ), foliageVivid );
}
if ( foliageParams.w > 0.0 ) {
    // same air as the rest of the scene: leaves in the shade take the colour of the air, leaves facing up mirror the sky
    float foliageLuma = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    float foliageInShade = 1.0 - smoothstep( 0.0, foliageAir.z, foliageLuma );
    outgoingLight = mix( outgoingLight, foliageLuma * foliageAirColor, foliageInShade * foliageAir.x * foliageLook.z );
    outgoingLight += foliageAirColor * foliageAir.y * foliageInShade;
    float foliageFresnel = min( 0.04 + 0.96 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 ), 0.5 );
    float foliageUpward = saturate( inverseTransformDirection( geometryNormal, viewMatrix ).y );
    outgoingLight += foliageSky * foliageFresnel * foliageUpward * clamp( foliageShade, 0.0, 1.0 ) * foliageAir.w * foliageLook.w;
}
#include <opaque_fragment>`)};let o=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>o()+`|foliage8`,e.needsUpdate=!0}},Qt={hornbeam:`./trees/hornbeam_field_01.glb`},$t=[12,30],en=.9,tn=2,nn=.2,rn=class{ctx;group;url;lodDistances=[...$t];levels=[];spots=[];lastCam=new M(1/0,0,0);lastDist=``;ready=!1;constructor(e,t,n){this.ctx=e,this.group=t,this.url=n}async load(){let e=(await new Ke().loadAsync(this.url)).scene;e.updateMatrixWorld(!0);let t=this.group.children.slice(),n=new U;for(let e of t){if(n.setFromObject(e),n.isEmpty())continue;let t=n.getSize(new M),r=new M((n.min.x+n.max.x)/2,n.min.y,(n.min.z+n.max.z)/2);this.spots.push({pos:r,m:new z().compose(r,new K,new M(t.y,t.y,t.y))}),e.visible=!1}let r=new U().setFromObject(e),i=r.max.y-r.min.y,a=new z().makeScale(1/i,1/i,1/i).multiply(new z().makeTranslation(-(r.min.x+r.max.x)/2,-r.min.y,-(r.min.z+r.max.z)/2)),o=new Map;e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t,r=-1;for(;n&&r<0;){let e=/_LOD(\d+)$/.exec(n.name);e&&(r=+e[1]),n=n.parent}r<0||(o.get(r)??o.set(r,[]).get(r)).push(t)}),e.traverse(e=>{let t=e;if(t.isMesh)for(let e of[t.material].flat())e.vertexColors=!1,/Leaves/.test(e.name)&&(e.roughness=en,e.color.setScalar(tn),e.alphaTest=nn,e.alphaToCoverage=!1),e.needsUpdate=!0});let s=globalThis.__foliage;s?.looks&&(s.looks.M_Hornbeam_Leaves={saturation:1,air:.5,sheen:.3});let c=this.spots.length;this.group.updateWorldMatrix(!0,!1);let l=this.group.matrixWorld.clone().invert();for(let e of[...o.keys()].sort((e,t)=>e-t)){let t=o.get(e).map(t=>{let n=t.geometry.clone().applyMatrix4(new z().multiplyMatrices(a,t.matrixWorld)),r=new ke(n,t.material,c);return r.name=`hornbeam_LOD${e}_${t.material.name}`,r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.matrix.copy(l),r.count=0,r});this.levels.push({parts:t});for(let e of t)this.group.add(e)}let u=7,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=new K,p=new M(0,1,0);for(let e of this.spots){let t=new M().setFromMatrixScale(e.m);e.m.compose(e.pos,f.setFromAxisAngle(p,d()*Math.PI*2),t)}this.ready=!0,console.log(`[TreeSwap] ${c} trees, levels ${this.levels.map(e=>e.parts.length).join(`/`)}`)}update(){if(!this.ready)return;let e=this.ctx.mainCamera?.getWorldPosition(new M);if(!e)return;let t=this.lodDistances.join(`,`);if(e.distanceToSquared(this.lastCam)<.04&&t===this.lastDist)return;this.lastCam.copy(e),this.lastDist=t;let n=this.levels.map(()=>0);for(let t of this.spots){let r=t.pos.distanceTo(e),i=0;for(;i<this.levels.length-1&&r>this.lodDistances[i];)i++;for(let e of this.levels[i].parts)e.setMatrixAt(n[i],t.m);n[i]++}this.levels.forEach((e,t)=>e.parts.forEach(e=>{e.count=n[t],e.instanceMatrix.needsUpdate=!0}))}stats(){return this.levels.map((e,t)=>({level:t,trees:e.parts[0]?.count??0,triangles:e.parts.reduce((e,t)=>e+(t.geometry.index?.count??0)/3,0)}))}},an=class extends d{groups=/^trees?([ _\-.(]|\d|$)/i;crownNormals=.75;crownCentreDrop=.15;sizeVariation=.12;turn=!0;innerLayer=.8;innerTurn=2.4;crownShade=.45;crownShadeTo=.9;groundAO=.45;groundAOReach=1.15;groundAOLift=.12;started=!1;group=null;edited=new Map;fuller=new Map;synced=new WeakMap;leafMaterials=new Set;nextScan=0;info={trees:0,leafGeometries:0,bundlesSynced:0,layered:0,groundAO:0};start(){this.setUp()}setUp(){if(this.started)return;let e=this.context.scene.children.find(e=>this.groups.test(e.name))??this.context.scene.getObjectByName(`tree`);e&&(this.started=!0,this.group=e,this.vary(e),this.groundAO>0&&this.addGroundAO(e),this.bendNormals(e))}addGroundAO(e){let t=new Uint8Array(16384);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=(n+.5)/64*2-1,i=(e+.5)/64*2-1,a=Math.min(1,Math.sqrt(r*r+i*i)),o=(1-a*a)**1.6*(1-.35*Math.max(0,1-a*3));t.set([0,0,0,Math.round(255*o)],(e*64+n)*4)}let n=new y(t,64,64,P);n.magFilter=n.minFilter=D,n.needsUpdate=!0;let r=new I({color:0,map:n,transparent:!0,opacity:this.groundAO,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,fog:!0}),i=e.children,a=[],o=[],s=[],c=new U,l=new M,u=0;for(let e of i){if(c.setFromObject(e),c.isEmpty())continue;let t=Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5*this.groundAOReach;e.getWorldPosition(l);let n=l.y+this.groundAOLift,r=u*4;a.push(l.x-t,n,l.z+t,l.x+t,n,l.z+t,l.x+t,n,l.z-t,l.x-t,n,l.z-t),o.push(0,0,1,0,1,1,0,1),s.push(r,r+1,r+2,r,r+2,r+3),u++}let d=new se;d.setAttribute(`position`,new De(new Float32Array(a),3)),d.setAttribute(`uv`,new De(new Float32Array(o),2)),d.setIndex(s),d.computeBoundingBox(),d.computeBoundingSphere();let f=new V(d,r);f.name=`TreeGroundAO`,f.castShadow=f.receiveShadow=!1,f.renderOrder=-1,this.context.scene.add(f),this.info.groundAO=u}update(){this.setUp();let e=this.context.time.time;e<this.nextScan||!this.group||(this.nextScan=e+(e<30?.25:1),this.bendNormals(this.group)&&(this.synced=new WeakMap),this.syncBundles())}vary(e){for(let t of e.children){let e=t.position,n=on(e.x*12.9898+e.z*78.233),r=on(e.x*39.346+e.z*11.135+.5);this.turn&&t.rotateY(n*Math.PI*2),t.scale.multiplyScalar(1+(r*2-1)*this.sizeVariation),t.updateMatrixWorld(!0),f.markDirty(t),this.info.trees++}}bendNormals(e){let t=0;return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];if(!r.some(e=>e&&e.alphaTest>0))return;for(let e of r)this.leafMaterials.add(e);let i=n.geometry;if(this.edited.has(i)||!i.attributes.normal)return;if(this.innerLayer>0&&i.index){let e=this.fuller.get(i);if(e||(e=ln(i,this.innerLayer,this.innerTurn,this.crownCentreDrop),this.fuller.set(i,e),this.info.layered++),this.swap(n,e)&&(i=e),this.edited.has(i))return}let a=i.attributes.position,o=i.attributes.normal,s=new Float32Array(a.count*3);for(let e=0;e<a.count;e++)s.set([a.getX(e),a.getY(e),a.getZ(e)],e*3);let c=new Float32Array(o.count*3),l=new Float32Array(o.count);cn(s,o,this.crownNormals,this.crownCentreDrop,c,l);for(let e=0;e<o.count;e++)o.setXYZ(e,c[e*3],c[e*3+1],c[e*3+2]);o.needsUpdate=!0;let u=i.attributes.color;if(u&&this.crownShade<1){for(let e=0;e<u.count;e++){let t=Math.min(1,l[e]/this.crownShadeTo),n=this.crownShade+(1-this.crownShade)*t*t*(3-2*t);u.setXYZ(e,n,n,n)}u.needsUpdate=!0}this.edited.set(i,s),this.info.leafGeometries++,t++}),t}swap(e,t){for(let n=e;n;n=n.parent){let r=(n.userData?.components??[]).find(e=>`_handles`in e);if(!r)continue;let i=r._handles?.find(t=>t.object===e);if(!i)break;return i.setGeometry(t)?(e.geometry=t,!0):!1}return e.geometry=t,!0}syncBundles(){this.edited.size&&this.context.scene.traverse(e=>{let t=e;if(!t.isBatchedMesh||!this.leafMaterials.has(t.material)||!t._reservedRanges)return;let n=t._reservedRanges.length;if(this.synced.get(t)===n)return;let r=t.geometry.attributes.position,i=t.geometry.attributes.normal;if(i){for(let e of t._reservedRanges)for(let[n,a]of this.edited){let o=n.attributes.position.count;if(o>e.vertexCount||!sn(r,e.vertexStart,a))continue;let s=n.attributes.normal;for(let t=0;t<o;t++)i.setXYZ(e.vertexStart+t,s.getX(t),s.getY(t),s.getZ(t));i.addUpdateRange(e.vertexStart*3,o*3),i.needsUpdate=!0;let c=t.geometry.attributes.color,l=n.attributes.color;if(c&&l&&c.itemSize===l.itemSize){let t=c.itemSize;for(let n=0;n<o;n++)for(let r=0;r<t;r++)c.setComponent(e.vertexStart+n,r,l.getComponent(n,r));c.addUpdateRange(e.vertexStart*t,o*t),c.needsUpdate=!0}break}this.synced.set(t,n),this.info.bundlesSynced++}})}};function on(e){let t=Math.sin(e)*43758.5453;return t-Math.floor(t)}function sn(e,t,n){let r=n.length/3;for(let i of[0,r>>1,r-1])if(Math.abs(e.getX(t+i)-n[i*3])>1e-4||Math.abs(e.getY(t+i)-n[i*3+1])>1e-4||Math.abs(e.getZ(t+i)-n[i*3+2])>1e-4)return!1;return!0}function cn(e,t,n,r,i,a){let o=new U,s=new M,c=new M,l=new M;for(let t=0;t<e.length;t+=3)o.expandByPoint(s.fromArray(e,t));let u=o.getCenter(new M),d=o.getSize(new M);u.y-=d.y*r;let f=1/Math.max(d.x,1e-4),p=1/Math.max(d.y,1e-4),m=1/Math.max(d.z,1e-4);for(let r=0;r<t.count;r++)s.fromArray(e,r*3).sub(u),l.set(s.x*f,s.y*p,s.z*m),a[r]=Math.min(1,l.length()*2),l.lengthSq()<1e-8&&l.set(0,1,0),l.normalize(),c.set(t.getX(r),t.getY(r),t.getZ(r)).normalize(),c.lerp(l,n).normalize(),c.toArray(i,r*3)}function ln(e,t,n,r){let i=e.attributes.position,a=new U().setFromBufferAttribute(i),o=a.getCenter(new M);o.y-=a.getSize(new M).y*r;let s=Math.cos(n),c=Math.sin(n),l=i.count,u=new se;for(let[n,r]of Object.entries(e.attributes)){let e=r,i=e.itemSize,a=new Float32Array(l*2*i);for(let t=0;t<l;t++)for(let n=0;n<i;n++)a[t*i+n]=e.getComponent(t,n);for(let e=0;e<l;e++){let r=e*i,u=(l+e)*i;for(let e=0;e<i;e++)a[u+e]=a[r+e];if(n===`position`){let e=a[r]-o.x,n=a[r+1]-o.y,i=a[r+2]-o.z;a[u]=o.x+(e*s+i*c)*t,a[u+1]=o.y+n*t,a[u+2]=o.z+(-e*c+i*s)*t}else if(n===`normal`||n===`tangent`){let e=a[r],t=a[r+2];a[u]=e*s+t*c,a[u+2]=-e*c+t*s}}u.setAttribute(n,new De(a,i,e.normalized))}let d=e.index,f=new Uint32Array(d.count*2);for(let e=0;e<d.count;e++)f[e]=d.getX(e),f[d.count+e]=d.getX(e)+l;return u.setIndex(new De(f,1)),u.name=e.name,u.userData=e.userData,u.computeBoundingBox(),u.computeBoundingSphere(),u}var un=4,dn=class extends d{materials=/^$/;ground=/^$/;amount=1;variation=.15;fade=.35;dirt=.6;dirtColor=new N(0xd6cfc4);stains=.3;stainCover=.4;stainEdge=.08;streaks=.3;streakLength=20;flatBelow=.03;pitchedFrom=.12;gloss=.25;wallVariation=.06;wallStreaks=.45;wallBase=.8;wallBaseHeight=.15;panels=[];panelDust=.05;panelDustColor=new N(0xb5aa98);panelEdge=.12;panelStreaks=.05;panelSpots=.3;panelMatte=.5;patchSize=5;stainSize=1.6;grainSize=.45;streakSize=.6;uniforms={weatherNoise:{value:null},weatherA:{value:new F},weatherB:{value:new F},weatherScale:{value:new F},weatherSlope:{value:new F},weatherDirtColor:{value:new N},weatherWall:{value:new F},weatherGround:{value:null},weatherGroundRect:{value:new F(0,0,0,0)},weatherFootReach:{value:fn*2.5},weatherPanelAmount:{value:new F},weatherPanelColor:{value:new N},weatherPanelMatte:{value:0}};groundKey=``;groundJob=null;done=new Set;nextScan=0;awake(){this.uniforms.weatherNoise.value=hn(256),this.uniforms.weatherGround.value=mn(new Uint16Array([E.toHalfFloat(pn)]),1)}onDestroy(){this.uniforms.weatherNoise.value?.dispose(),this.uniforms.weatherGround.value?.dispose()}update(){let e=this.uniforms;if(e.weatherA.value.set(this.variation,this.fade,this.dirt,this.stains),e.weatherB.value.set(this.streaks,this.gloss,this.stainCover,this.amount),e.weatherScale.value.set(1/this.patchSize,1/this.stainSize,1/this.grainSize,1/this.streakSize),e.weatherSlope.value.set(this.flatBelow,Math.max(this.flatBelow+.001,this.pitchedFrom),1/Math.max(1,this.streakLength),Math.max(.005,this.stainEdge)),e.weatherDirtColor.value.copy(this.dirtColor),e.weatherWall.value.set(this.wallVariation,this.wallStreaks,this.wallBase,Math.max(.001,this.wallBaseHeight)),e.weatherPanelAmount.value.set(this.panelDust,this.panelEdge,this.panelStreaks,this.panelSpots),e.weatherPanelColor.value.copy(this.panelDustColor),e.weatherPanelMatte.value=this.panelMatte,this.groundJob){let e=performance.now()+un;for(;performance.now()<e;)if(this.groundJob.next().done){this.groundJob=null;break}}let t=this.context.time.time;if(t<this.nextScan)return;this.nextScan=t+(t<60?2:20);let n=new U,r=new U,i=[],a=[];this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry||Ze(e))return;this.ground.test(t.name)&&i.push(t);let o=!1;for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&this.materials.test(e.name)&&(o=!0,this.done.has(e)||this.patch(e));o&&(a.push(t),t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&n.union(r.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld)))}),this.updateGround(n,i,a)}updateGround(e,t,n){if(e.isEmpty()||!t.length)return;let r=`${e.min.x.toFixed(1)},${e.min.z.toFixed(1)},${e.max.x.toFixed(1)},${e.max.z.toFixed(1)},${t.length},${n.length}`;if(this.context.time.time<60)for(let e of[...t,...n])r+=`,`+e.geometry.attributes.position?.count;r!==this.groundKey&&(this.groundKey=r,this.groundJob=this.makeGround(e.clone(),t,n))}*makeGround(e,t,n){let r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)+2,i=(e.min.x+e.max.x)/2-r/2,a=(e.min.z+e.max.z)/2+r/2,o=Math.max(64,Math.min(1024,Math.ceil(r/fn))),s=r/o,c=new Float32Array(o*o).fill(-1/0),l=new M,u=new M,d=new M,f=new M,p=new M,m=function*(e,t){let n=e.geometry.attributes.position,r=e.geometry.index;if(!n)return;let m=r?r.count:n.count;for(let h=0;h+2<m;h+=3){if(h%6e3==0&&(yield),l.fromBufferAttribute(n,r?r.getX(h):h).applyMatrix4(e.matrixWorld),u.fromBufferAttribute(n,r?r.getX(h+1):h+1).applyMatrix4(e.matrixWorld),d.fromBufferAttribute(n,r?r.getX(h+2):h+2).applyMatrix4(e.matrixWorld),t&&(f.subVectors(u,l).cross(p.subVectors(d,l)),Math.abs(f.y)<.5*f.length()))continue;let m=(l.x-i)/s,g=(a-l.z)/s,_=(u.x-i)/s,v=(a-u.z)/s,y=(d.x-i)/s,b=(a-d.z)/s,x=Math.max(0,Math.floor(Math.min(m,_,y)-.5)),S=Math.min(o-1,Math.ceil(Math.max(m,_,y)-.5)),C=Math.max(0,Math.floor(Math.min(g,v,b)-.5)),w=Math.min(o-1,Math.ceil(Math.max(g,v,b)-.5)),T=(v-b)*(m-y)+(y-_)*(g-b);if(x>S||C>w||Math.abs(T)<1e-9)continue;let E=!1;for(let e=C;e<=w;e++)for(let t=x;t<=S;t++){let n=t+.5-y,r=e+.5-b,i=((v-b)*n+(y-_)*r)/T,a=((b-g)*n+(m-y)*r)/T;if(i<-.001||a<-.001||i+a>1.001)continue;E=!0;let s=i*l.y+a*u.y+(1-i-a)*d.y;s>c[e*o+t]&&(c[e*o+t]=s)}if(!E){let e=Math.floor((m+_+y)/3),t=Math.floor((g+v+b)/3);e>=0&&t>=0&&e<o&&t<o&&(c[t*o+e]=Math.max(c[t*o+e],(l.y+u.y+d.y)/3))}}};for(let e of t)yield*m(e,!1);for(let e of n)yield*m(e,!0);let h=1/0;for(let e of c)e>-1/0&&e<h&&(h=e);if(h===1/0)return;yield;let g=new Uint16Array(o*o);for(let e=0;e<o*o;e++)e%65536==0&&(yield),g[e]=E.toHalfFloat(c[e]>-1/0?c[e]-h:pn);this.uniforms.weatherGround.value?.dispose(),this.uniforms.weatherGround.value=mn(g,o),this.uniforms.weatherGroundRect.value.set(i,a,1/r,h)}patch(e){this.done.add(e);let t=this.panels.find(t=>t.materials.test(e.name)),n={...this.uniforms,weatherPanelRect:{value:new F(...t?t.rect:[0,0,0,0])},weatherPanelModules:{value:new j(...t?t.modules:[1,1])}},r=e.onBeforeCompile;e.onBeforeCompile=(t,i)=>{r?.call(e,t,i),Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWeatherWorld;
varying vec3 vWeatherNormal;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 weatherPos = vec4( transformed, 1.0 );
    #ifdef USE_BATCHING
        weatherPos = batchingMatrix * weatherPos;
    #endif
    #ifdef USE_INSTANCING
        weatherPos = instanceMatrix * weatherPos;
    #endif
    vWeatherWorld = ( modelMatrix * weatherPos ).xyz;
    vWeatherNormal = inverseTransformDirection( transformedNormal, viewMatrix );
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D weatherNoise;
uniform vec4 weatherA;
uniform vec4 weatherB;
uniform vec4 weatherScale;
uniform vec4 weatherSlope;
uniform vec3 weatherDirtColor;
uniform vec4 weatherWall;
uniform sampler2D weatherGround;
uniform vec4 weatherGroundRect;
uniform float weatherFootReach;
uniform vec4 weatherPanelRect;
uniform vec2 weatherPanelModules;
uniform vec4 weatherPanelAmount;
uniform vec3 weatherPanelColor;
uniform float weatherPanelMatte;
varying vec3 vWeatherWorld;
varying vec3 vWeatherNormal;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float weatherGloss = 0.0;
float weatherPanelDust = 0.0;
{
    // roofs only: what faces up (the geometry, not the normal map)
    vec3 weatherN = normalize( vWeatherNormal );
    float weatherUp = smoothstep( 0.3, 0.7, weatherN.y ) * weatherB.w;
    float weatherFlat = 1.0 - smoothstep( weatherSlope.x, weatherSlope.y, length( weatherN.xz ) );
    vec2 weatherP = vWeatherWorld.xz;
    // every lookup outside of the branches: inside one the texture detail level is undefined
    vec4 weatherLow = texture2D( weatherNoise, weatherP * weatherScale.x );
    vec4 weatherMid = texture2D( weatherNoise, vec2( weatherP.x * 0.8 - weatherP.y * 0.6, weatherP.x * 0.6 + weatherP.y * 0.8 ) * weatherScale.y );
    vec4 weatherFine = texture2D( weatherNoise, weatherP.yx * weatherScale.z );
    vec2 weatherDir = normalize( weatherN.xz + vec2( 1e-4 ) );      // down the slope
    vec2 weatherRun = vec2( dot( weatherP, vec2( - weatherDir.y, weatherDir.x ) ), dot( weatherP, weatherDir ) * weatherSlope.z ) * weatherScale.w;
    float weatherLine = texture2D( weatherNoise, weatherRun ).a;
    // walls: what stands upright. Pattern coordinates: along the wall and up
    float weatherSide = ( 1.0 - smoothstep( 0.15, 0.4, abs( weatherN.y ) ) ) * weatherB.w;
    float weatherAlong = dot( weatherP, normalize( vec2( - weatherN.z, weatherN.x ) + vec2( 1e-4 ) ) );
    vec4 weatherFace = texture2D( weatherNoise, vec2( weatherAlong, vWeatherWorld.y ) * weatherScale.y );
    float weatherDrip = texture2D( weatherNoise, vec2( weatherAlong, vWeatherWorld.y * weatherSlope.z ) * weatherScale.w ).a;
    // what the wall stands on: looked up a little way out in front of it (at the wall itself the map already has the roof)
    vec2 weatherOut = weatherP + weatherDir * weatherFootReach;
    float weatherFloor = texture2D( weatherGround, vec2( weatherOut.x - weatherGroundRect.x, weatherGroundRect.y - weatherOut.y ) * weatherGroundRect.z ).r + weatherGroundRect.w;
    // solar panels: a part of the texture sheet. Position inside the grid of modules, and which way is down
    // in that grid (from how height and texture coordinates change across the picture: outside of the branches too)
    float weatherIsPanel = 0.0;
    vec2 weatherCell = vec2( 0.0 );
    #ifdef USE_MAP
        vec2 weatherUv = fract( vMapUv - 0.0005 );
        weatherIsPanel = step( weatherPanelRect.x, weatherUv.x ) * step( weatherUv.x, weatherPanelRect.z ) * step( weatherPanelRect.y, weatherUv.y ) * step( weatherUv.y, weatherPanelRect.w );
        weatherCell = ( vMapUv - weatherPanelRect.xy ) / max( weatherPanelRect.zw - weatherPanelRect.xy, vec2( 1e-6 ) ) * weatherPanelModules;
    #endif
    vec2 weatherCx = dFdx( weatherCell ), weatherCy = dFdy( weatherCell );
    float weatherHx = dFdx( vWeatherWorld.y ), weatherHy = dFdy( vWeatherWorld.y );
    float weatherDet = weatherCx.x * weatherCy.y - weatherCx.y * weatherCy.x;
    vec2 weatherRise = abs( weatherDet ) > 1e-12 ? vec2( weatherHx * weatherCy.y - weatherHy * weatherCx.y, weatherHy * weatherCx.x - weatherHx * weatherCy.x ) / weatherDet : vec2( 0.0 );
    // from far away a module is smaller than a pixel: then every module counts as an average one
    float weatherModules = 1.0 - smoothstep( 0.25, 0.6, max( length( weatherCx ), length( weatherCy ) ) );
    weatherUp *= 1.0 - weatherIsPanel;
    if ( weatherIsPanel * weatherB.w > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        vec2 weatherIn = fract( weatherCell );
        float weatherModule = mix( 0.5, fract( sin( dot( floor( weatherCell ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ), weatherModules );
        float weatherTilt = smoothstep( 0.03, 0.15, length( weatherN.xz ) );
        // a film of dust over everything, thicker in places, and not the same on every module
        float weatherFilm = ( 0.4 + 0.6 * smoothstep( 0.25, 0.75, weatherLow.g * 0.5 + weatherMid.r * 0.5 ) ) * ( 0.7 + 0.6 * weatherModule );
        // rain washes the dust down a module: it stays in a band above the lower frame
        float weatherLowEdge = abs( weatherRise.x ) > abs( weatherRise.y )
            ? ( weatherRise.x > 0.0 ? weatherIn.x : 1.0 - weatherIn.x )
            : ( weatherRise.y > 0.0 ? weatherIn.y : 1.0 - weatherIn.y );
        float weatherBand = ( 1.0 - smoothstep( 0.05, 0.15 + 0.45 * weatherMid.g, weatherLowEdge ) ) * ( 0.5 + 0.5 * weatherModule );
        weatherBand = mix( 0.3, weatherBand, weatherModules ) * weatherTilt;
        // dried runs down the slope, pale spots
        float weatherTrail = smoothstep( 0.55, 0.9, weatherLine ) * ( 0.4 + 0.6 * weatherMid.b ) * weatherTilt;
        float weatherSpot = smoothstep( 0.8, 0.86, weatherFine.a * 0.7 + weatherLow.b * 0.3 ) * weatherPanelAmount.w * weatherB.w;
        float weatherDust = clamp( weatherPanelAmount.x * weatherFilm + weatherPanelAmount.y * weatherBand + weatherPanelAmount.z * weatherTrail, 0.0, 1.0 ) * weatherB.w;
        weatherColor = mix( weatherColor, weatherPanelColor, weatherDust );
        weatherColor = mix( weatherColor, vec3( 0.7 ), weatherSpot );
        diffuseColor.rgb = weatherColor;
        weatherPanelDust = clamp( weatherDust * 3.0 + weatherSpot, 0.0, 1.0 );
    }
    if ( weatherSide > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        weatherColor *= 1.0 + weatherWall.x * ( weatherFace.r * 2.0 - 1.0 ) * weatherSide;
        // rain streaks, stronger in some places than in others
        float weatherRunoff = smoothstep( 0.5, 0.85, weatherDrip ) * ( 0.3 + 0.7 * weatherFace.g );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherRunoff * weatherWall.y * weatherSide );
        // grime splashed up from the ground, with a ragged upper edge
        float weatherFoot = 1.0 - smoothstep( 0.0, weatherWall.w * ( 0.4 + 1.2 * weatherFace.b ), vWeatherWorld.y - weatherFloor );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherFoot * weatherWall.z * weatherSide );
        diffuseColor.rgb = weatherColor;
    }
    if ( weatherUp > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        // sun-bleached paint, in large slow patches
        float weatherPatch = ( weatherLow.r * 0.65 + weatherMid.g * 0.35 ) * 2.0 - 1.0;
        float weatherLuma = dot( weatherColor, vec3( 0.2126, 0.7152, 0.0722 ) );
        weatherColor = mix( weatherColor, vec3( weatherLuma ), weatherA.y * ( 0.6 + 0.4 * weatherPatch ) * weatherUp );
        weatherColor *= 1.0 + weatherA.x * weatherPatch * weatherUp;
        // dust and grime
        float weatherDirt = smoothstep( 0.35, 0.8, weatherMid.r * 0.55 + weatherFine.a * 0.25 + weatherLow.g * 0.2 );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherDirt * weatherA.z * weatherUp );
        // flat roofs: stains where water stood
        float weatherEdge = 1.0 - weatherB.z;
        float weatherStain = smoothstep( weatherEdge, weatherEdge + weatherSlope.w, weatherMid.b * 0.6 + weatherLow.b * 0.4 + ( weatherFine.r - 0.5 ) * 0.15 ) * weatherFlat;
        weatherColor *= 1.0 - weatherA.w * weatherStain * weatherUp;
        // pitched roofs: streaks down the slope, stronger in some places than in others
        float weatherStreak = smoothstep( 0.55, 0.9, weatherLine ) * ( 0.4 + 0.6 * weatherMid.r ) * ( 1.0 - weatherFlat );
        weatherColor *= 1.0 - weatherB.x * weatherStreak * weatherUp;
        diffuseColor.rgb = weatherColor;
        weatherGloss = ( weatherPatch * 0.6 - weatherStain - weatherDirt * 0.4 ) * weatherB.y * weatherUp;
    }
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp( roughnessFactor * ( 1.0 - weatherGloss ), 0.04, 1.0 );
roughnessFactor = mix( roughnessFactor, max( roughnessFactor, 0.9 ), weatherPanelDust * weatherPanelMatte );`)};let i=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>i()+`|weather4`,e.needsUpdate=!0}},fn=.125,pn=-100;function mn(e,t){let n=new y(e,t,t,re,le);return n.name=`WeatherGround`,n.wrapS=n.wrapT=C,n.magFilter=n.minFilter=D,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0,n}function hn(e){let t=625341585,n=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296),r=(t,r)=>{let i=new Float32Array(e*e),a=1;for(let o=0;o<r;o++,t*=2,a*=.5){let r=new Float32Array(t*t);for(let e=0;e<r.length;e++)r[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=o-s,l=c*c*(3-2*c),u=s%t*t,d=(s+1)%t*t;for(let o=0;o<e;o++){let s=o/e*t,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=c%t,h=(c+1)%t,g=r[u+m]+(r[u+h]-r[u+m])*p,_=r[d+m]+(r[d+h]-r[d+m])*p;i[n*e+o]+=(g+(_-g)*l)*a}}}let o=1/0,s=-1/0;for(let e of i)o=Math.min(o,e),s=Math.max(s,e);for(let e=0;e<i.length;e++)i[e]=(i[e]-o)/(s-o);return i},i=[r(2,5),r(3,4),r(5,4),r(16,3)],a=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)for(let e=0;e<4;e++)a[t*4+e]=Math.round(i[e][t]*255);let o=new y(a,e,e,P,S);return o.name=`WeatherNoise`,o.wrapS=o.wrapT=B,o.magFilter=D,o.minFilter=R,o.generateMipmaps=!0,o.anisotropy=8,o.colorSpace=``,o.needsUpdate=!0,o}var gn=4,_n=1024,vn=class{settings;uniforms={glassParams:{value:new F},glassTilt:{value:0},glassProbeCount:{value:0},glassBoxMin:{value:[]},glassBoxMax:{value:[]},glassProbePos:{value:[]},glassFaceSize:{value:256},glassEnv0:{value:null},glassEnv1:{value:null},glassEnv2:{value:null},glassEnv3:{value:null},glassGlow:{value:new F(0,0,0,0)}};captures=[];patched=new Map;noPanes=yn(new Uint8Array([128,128,0,0]),1);meshes=[];startTime=-1;nextCapture=0;queue=[];constructor(e){this.settings=e;let t=this.uniforms;for(let e=0;e<gn;e++)t.glassBoxMin.value.push(new M),t.glassBoxMax.value.push(new M),t.glassProbePos.value.push(new M);this.update()}update(){let e=this.settings;this.uniforms.glassParams.value.set(e.roughness,e.reflectivity,e.tint,e.skyLift),this.uniforms.glassTilt.value=e.paneTilt*Math.PI/180;for(let[t,n]of this.patched){n.panes.value=e.panes[t.name]??e.panes[``]??64;let r=e.rules[t.name]??{};n.rule.value.set(r.blueMax??10,r.greenMin??.015,0,0),n.ranges.value.set(r.metal?.[0]??-1,r.metal?.[1]??2,r.rough?.[0]??-1,r.rough?.[1]??2),n.source=null}}apply(e){return e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=!1;for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;if(!t?.isMeshStandardMaterial||!t.map||!this.settings.materials.test(t.name)||(n=!0,this.patched.has(t)))continue;let r={panes:{value:64},rule:{value:new F(10,.015,0,0)},ranges:{value:new F(-1,2,-1,2)},paneMap:{value:this.noPanes},source:null,sourceMR:null,sourceWidth:0};this.patched.set(t,r),this.patch(t,r)}n&&!this.meshes.includes(t)&&this.meshes.push(t)}),this.update(),this.patched.size}tick(e){let t=this.settings;if(e.renderer.xr.isPresenting||(this.updatePaneMaps(e.renderer),t.captureSize<=0)||(this.startTime<0&&(this.startTime=e.time.time,this.setupCaptures(e)),!this.captures.length))return;let n=e.time.time-this.startTime;!this.queue.length&&this.nextCapture<t.captureAt.length&&n>=t.captureAt[this.nextCapture]&&(this.nextCapture++,this.queue=[...this.captures]);let r=this.queue.shift();r&&this.capture(e,r)}recapture(){this.queue=[...this.captures]}setupCaptures(e){let t=e.scene.getComponentsInChildren(Pe).filter(e=>e.enabled&&e.size&&e.center).map(e=>{let t=e.gameObject.worldPosition.clone(),n=t.clone().add(e.center),r=e.size.clone().multiplyScalar(.5);return{name:e.gameObject.name,pos:t,min:n.clone().sub(r),max:n.clone().add(r),volume:r.x*r.y*r.z}}).sort((e,t)=>e.volume-t.volume).slice(0,gn),n=new O,r=new M(0,-1,0),i=new U,a=new M,o=this.uniforms,s=new Set;for(let c of t){n.set(c.pos,r),n.far=Math.max(.01,c.pos.y-c.min.y);let t=n.intersectObjects(e.scene.children,!0).find(e=>e.object.isMesh&&e.object.visible&&!this.meshes.includes(e.object));t&&(c.min.y=Math.max(c.min.y,t.point.y));let l=new A(this.settings.captureSize,{type:le,generateMipmaps:!0,minFilter:R,magFilter:D});l.texture.name=`GlassSurroundings `+c.name;let u=new T(.02,5e3,l);u.position.copy(c.pos),u.updateMatrixWorld(!0);let d=this.meshes.filter(e=>{if(s.has(e))return!1;i.setFromObject(e).getCenter(a);let t=a.x>c.min.x&&a.x<c.max.x&&a.z>c.min.z&&a.z<c.max.z&&a.y<c.max.y;return t&&s.add(e),t}),f=this.captures.length;this.captures.push({name:c.name,pos:c.pos,min:c.min,max:c.max,target:l,camera:u,hide:d}),o.glassBoxMin.value[f].copy(c.min),o.glassBoxMax.value[f].copy(c.max),o.glassProbePos.value[f].copy(c.pos)}o.glassFaceSize.value=this.settings.captureSize}capture(e,t){let n=e.renderer,r=[...t.hide];e.scene.traverse(e=>{e.name===`SteamPlumes`&&r.push(e)});let i=r.map(e=>e.visible);for(let e of r)e.visible=!1;let a=n.getRenderTarget(),o=n.xr.enabled,s=n.shadowMap.autoUpdate,c=n.autoClear;n.xr.enabled=!1,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.state.buffers.depth.setMask(!0);let l=this.captures.indexOf(t),u=this.uniforms[`glassEnv`+l];u.value=null;try{t.camera.update(n,e.scene)}finally{n.xr.enabled=o,n.shadowMap.autoUpdate=s,n.autoClear=c,n.setRenderTarget(a);for(let e=0;e<r.length;e++)r[e].visible=i[e]}let d=this.captures.indexOf(t),f=this.uniforms;f[`glassEnv`+d].value=t.target.texture,f.glassProbeCount.value=Math.max(f.glassProbeCount.value,d+1)}updatePaneMaps(e){for(let[t,n]of this.patched){let r=t.map,i=r?.image?.width??0,a=n.ranges.value.x>=0||n.ranges.value.z>=0?t.metalnessMap??t.roughnessMap:null;if(!r||r===n.source&&i===n.sourceWidth&&a===n.sourceMR||(n.source=r,n.sourceMR=a,n.sourceWidth=i,i<512))continue;let o=xn(e,r,a,n.rule.value,n.ranges.value);n.paneMap.value!==this.noPanes&&n.paneMap.value.dispose(),n.paneMap.value=o}}patch(e,t){let n={...this.uniforms,glassPanes:t.panes,glassPaneMap:t.paneMap,glassRule:t.rule,glassRanges:t.ranges},r=e.onBeforeCompile;e.onBeforeCompile=(t,i)=>{r?.call(e,t,i),Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGlassWorldPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vGlassWorldPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 glassParams;
uniform vec4 glassGlow;
uniform float glassTilt;
uniform float glassPanes;
uniform vec4 glassRule;
uniform vec4 glassRanges;
uniform sampler2D glassPaneMap;
uniform int glassProbeCount;
uniform vec3 glassBoxMin[ ${gn} ];
uniform vec3 glassBoxMax[ ${gn} ];
uniform vec3 glassProbePos[ ${gn} ];
uniform float glassFaceSize;
uniform samplerCube glassEnv0;
uniform samplerCube glassEnv1;
uniform samplerCube glassEnv2;
uniform samplerCube glassEnv3;
varying vec3 vGlassWorldPos;
float glassMask = 0.0;

vec2 glassHash( vec2 p ) {
    vec3 p3 = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) );
    p3 += dot( p3, p3.yzx + 33.33 );
    return fract( ( p3.xx + p3.yz ) * p3.zy );
}

// the captured surroundings as seen in direction "dir" from the point "p" on the glass. a = 0 outside every box
vec4 glassSurroundings( vec3 p, vec3 dir, float lod ) {
    for ( int i = 0; i < ${gn}; i ++ ) {
        if ( i >= glassProbeCount ) break;
        vec3 a = p - glassBoxMin[ i ];
        vec3 b = glassBoxMax[ i ] - p;
        // inside in plan and below the top; the box is open to the sky and its bottom is the ground
        float inside = min( min( min( a.x, a.z ), min( b.x, b.z ) ), b.y );
        if ( inside <= 0.0 ) continue;
        vec3 d = dir + vec3( 1e-5 ) * ( 1.0 - abs( sign( dir ) ) );
        vec3 t = mix( a, - b, step( 0.0, d ) ) / - d;   // distance to the wall the ray leaves through, per axis
        float dist = min( t.x, t.z );
        if ( d.y < 0.0 ) dist = min( dist, max( t.y, 0.0 ) );
        vec3 q = normalize( p + dir * dist - glassProbePos[ i ] );
        vec3 c;
        if ( i == 0 ) c = textureLod( glassEnv0, q, lod ).rgb;
        else if ( i == 1 ) c = textureLod( glassEnv1, q, lod ).rgb;
        else if ( i == 2 ) c = textureLod( glassEnv2, q, lod ).rgb;
        else c = textureLod( glassEnv3, q, lod ).rgb;
        return vec4( c, smoothstep( 0.0, 0.3, inside ) );
    }
    return vec4( 0.0 );
}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
{
    // glass = the blue-green texels of the sheet (linear colour: blue clearly above red, green in between;
    // pure blue paint has less green than red and is left alone)
    // judged on the texture colour itself, not on the material tint multiplied into diffuseColor
    float glassBlue = sampledDiffuseColor.b - sampledDiffuseColor.r;
    float glass = smoothstep( 0.05, 0.10, glassBlue )
        * smoothstep( glassRule.y - 0.015, glassRule.y + 0.015, sampledDiffuseColor.g - sampledDiffuseColor.r )
        * ( 1.0 - smoothstep( glassRule.x - 0.02, glassRule.x + 0.02, glassBlue ) );
    #ifdef USE_METALNESSMAP
        glass *= step( glassRanges.x, texelMetalness.b ) * step( texelMetalness.b, glassRanges.y );
    #endif
    #ifdef USE_ROUGHNESSMAP
        glass *= step( glassRanges.z, texelRoughness.g ) * step( texelRoughness.g, glassRanges.w );
    #endif
    glassMask = glass;
    roughnessFactor = mix( roughnessFactor, min( roughnessFactor, glassParams.x ), glass );
    metalnessFactor = mix( metalnessFactor, glassParams.y, glass );
    // keep the hue of the glass, lift it to the brightness a coated pane reflects with
    vec3 hue = diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 1e-4 ) );
    hue = mix( vec3( 1.0 ), hue, 0.5 ); // half way to neutral: a pane mostly shows the colour of what it reflects
    diffuseColor.rgb = mix( diffuseColor.rgb, mix( diffuseColor.rgb, hue * glassParams.z, glassParams.y ), glass );
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
    // every pane leans a little differently. Panes smaller than a pixel would only sparkle: fade out there
    vec2 paneUv = vMapUv * glassPanes;
    float paneFade = 1.0 - smoothstep( 0.35, 1.0, max( fwidth( paneUv.x ), fwidth( paneUv.y ) ) );
    // night: light behind some of the windows (each pane on or off, and not all equally bright)
    vec4 glowPane = texture2D( glassPaneMap, vMapUv );
    vec2 glowRandom = glassHash( glowPane.rg * 255.0 + floor( vMapUv ) * 37.0 + 11.0 );
    float glowLit = step( 1.0 - glassGlow.a, glowRandom.x ) * ( 0.45 + 0.55 * glowRandom.y );
    totalEmissiveRadiance += glassGlow.rgb * glassMask * mix( 0.2, glowLit, glowPane.a );
    if ( glassMask > 0.0 && glassTilt > 0.0 ) {
        // rg = the pane's own random pair, a = 1 on a pane. The texture repeats along a wall: every repeat leans differently
        vec4 pane = texture2D( glassPaneMap, vMapUv );
        vec2 lean = glassHash( pane.rg * 255.0 + floor( vMapUv ) * 37.0 ) - 0.5;
        lean *= 2.0 * glassTilt * paneFade * glassMask * pane.a;
        vec3 wn = inverseTransformDirection( normal, viewMatrix );
        vec3 side = abs( wn.y ) > 0.99 ? vec3( 1.0, 0.0, 0.0 ) : normalize( cross( wn, vec3( 0.0, 1.0, 0.0 ) ) );
        wn = normalize( wn + side * lean.x + cross( wn, side ) * lean.y );
        normal = normalize( ( viewMatrix * vec4( wn, 0.0 ) ).xyz );
    }
}`),t.fragmentShader.includes(`#include <envmap_physical_pars_fragment>`)&&(t.fragmentShader=t.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,G.envmap_physical_pars_fragment));let a=`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );`,o=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`;t.fragmentShader.includes(a)&&t.fragmentShader.includes(o)?t.fragmentShader=t.fragmentShader.replace(a,`${a}
			vec3 glassDir = reflectVec;
			// blur for the roughness, and for panes that cover less than a texel of the picture
			vec3 glassDx = dFdx( glassDir ), glassDy = dFdy( glassDir );
			float glassLod = max( roughness * 6.0, log2( max( sqrt( max( dot( glassDx, glassDx ), dot( glassDy, glassDy ) ) ) * glassFaceSize * 0.64, 1e-4 ) ) );
			// without surroundings: fold downward reflections up into the sky
			reflectVec.y = mix( reflectVec.y, abs( reflectVec.y ) + 0.04, glassMask * glassParams.w );
			reflectVec = normalize( reflectVec );`).replace(o,`${o}
			if ( glassMask > 0.0 && glassProbeCount > 0 ) {
				vec4 around = glassSurroundings( vGlassWorldPos, glassDir, glassLod );
				envMapColor.rgb = mix( envMapColor.rgb, around.rgb / max( envMapIntensity, 1e-3 ), around.a * glassMask );
			}`):console.warn(`GlassReflection: reflection lookup not patched on`,e.name)};let i=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(i?.()??``)+`|glass3`,e.needsUpdate=!0}};function yn(e,t){let n=new y(e,t,t,P,S);return n.name=`GlassPanes`,n.minFilter=n.magFilter=_e,n.wrapS=n.wrapT=B,n.needsUpdate=!0,n}function bn(e,t,n){let r=new L(n,n,{depthBuffer:!1}),i=new W({uniforms:{t:{value:t}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; void main() { gl_FragColor = texture2D( t, vUv ); }`,depthTest:!1,depthWrite:!1}),a=new V(new Ee(2,2),i);a.frustumCulled=!1;let o=new Ce;o.add(a);let s=new Uint8Array(n*n*4),c=e.getRenderTarget(),l=e.xr.enabled,u=e.autoClear;return e.xr.enabled=!1,e.autoClear=!0,e.setRenderTarget(r),e.render(o,new ge(-1,1,1,-1,0,1)),e.readRenderTargetPixels(r,0,0,n,n,s),e.setRenderTarget(c),e.xr.enabled=l,e.autoClear=u,r.dispose(),i.dispose(),a.geometry.dispose(),s}function xn(e,t,n,r,i){let a=_n,o=bn(e,t,a),s=n?bn(e,n,a):null,c=new Uint8Array(a*a);for(let e=0;e<a*a;e++){let t=o[e*4],n=o[e*4+1],a=o[e*4+2],l=a-t>19.125&&a-t<r.x*255&&n-t>r.y*255;if(l&&s){let t=s[e*4+1]/255,n=s[e*4+2]/255;l=n>=i.x&&n<=i.y&&t>=i.z&&t<=i.w}c[e]=+!!l}let l=new Uint8Array(a*a*4);for(let e=0;e<a*a;e++)l[e*4]=128,l[e*4+1]=128;let u=new Int32Array(a*a),d=12345,f=()=>(d=d*1664525+0x3c6ef35f>>>0)>>>24;for(let e=0;e<a*a;e++){if(c[e]!==1)continue;let t=f(),n=f(),r=0;for(u[r++]=e,c[e]=2;r;){let e=u[--r];l[e*4]=t,l[e*4+1]=n,l[e*4+3]=255;let i=e%a;i>0&&c[e-1]===1&&(c[e-1]=2,u[r++]=e-1),i<1023&&c[e+1]===1&&(c[e+1]=2,u[r++]=e+1),e>=a&&c[e-a]===1&&(c[e-a]=2,u[r++]=e-a),e<a*a-a&&c[e+a]===1&&(c[e+a]=2,u[r++]=e+a)}}return yn(l,a)}var Sn=`position:fixed;top:14px;z-index:1000;width:230px;padding:5px 12px 4px;border-radius:9px;box-sizing:content-box;background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#1f2329;font:500 11px/1.15 'Pretendard',system-ui,'Malgun Gothic',sans-serif;user-select:none;box-shadow:0 2px 12px rgba(0,0,0,0.16),0 0 0 1px rgba(0,0,0,0.05);`,Cn=!1;function wn(e,t){if(!Cn){Cn=!0;let e=document.createElement(`style`);e.textContent=`
.ui-range{-webkit-appearance:none;appearance:none;display:block;width:100%;height:16px;margin:0;background:transparent;cursor:pointer;}
.ui-range::-webkit-slider-runnable-track{height:4px;border-radius:2px;
  background:linear-gradient(to right,var(--c) 0,var(--c) var(--fill),#d5dae1 var(--fill),#d5dae1 100%);}
.ui-range::-moz-range-track{height:4px;border-radius:2px;
  background:linear-gradient(to right,var(--c) 0,var(--c) var(--fill),#d5dae1 var(--fill),#d5dae1 100%);}
.ui-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-5px;border-radius:50%;
  background:#fff;border:2px solid var(--c);box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,0.25);}
.ui-range::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid var(--c);
  box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,0.25);}
.ui-range:focus{outline:none;}`,document.head.appendChild(e)}e.classList.add(`ui-range`),e.style.setProperty(`--c`,t),e.addEventListener(`input`,()=>Tn(e)),Tn(e)}function Tn(e){let t=Number(e.min)||0,n=Number(e.max)||100,r=(Number(e.value)-t)/(n-t||1);e.style.setProperty(`--fill`,`${(Math.min(1,Math.max(0,r))*100).toFixed(2)}%`)}function En(e){for(let t of[`pointerdown`,`mousedown`,`touchstart`,`wheel`,`dblclick`,`contextmenu`])e.addEventListener(t,e=>e.stopPropagation())}var Dn=class{onChange;panel=document.createElement(`div`);input=document.createElement(`input`);shown=document.createElement(`span`);_value;constructor(e,t,n=276){this.onChange=t,this._value=e;let r=this.panel,i=this.input;r.style.cssText=`position:fixed;top:14px;z-index:1000;width:230px;padding:5px 12px 4px;border-radius:9px;box-sizing:content-box;background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#1f2329;font:500 11px/1.15 'Pretendard',system-ui,'Malgun Gothic',sans-serif;user-select:none;box-shadow:0 2px 12px rgba(0,0,0,0.16),0 0 0 1px rgba(0,0,0,0.05);left:${n}px;`,i.type=`range`,i.min=`0`,i.max=`30`,i.step=`0.1`,i.value=String(e),i.setAttribute(`aria-label`,`바람 세기`),wn(i,`#2f6be0`);let a=document.createElement(`div`);a.style.cssText=`display:flex;justify-content:space-between;letter-spacing:0.02em;`;let o=document.createElement(`span`),s=document.createElement(`span`);o.textContent=`0`,s.textContent=`30`;for(let[e,t]of[[o,0],[s,30]])e.style.cursor=`pointer`,e.addEventListener(`click`,()=>this.set(t));a.append(o,this.shown,s),this.showValue(),i.addEventListener(`input`,()=>this.set(Number(i.value))),i.addEventListener(`change`,()=>i.blur()),En(r),r.append(i,a),document.body.appendChild(r),t(e)}get value(){return this._value}set value(e){this.set(e)}get visible(){return this.panel.style.display!==`none`}set visible(e){this.panel.style.display=e?``:`none`}set(e){e=Math.min(30,Math.max(0,e)),this._value=e,Number(this.input.value)!==e&&(this.input.value=String(e)),Tn(this.input),this.showValue(),this.onChange(e)}showValue(){this.shown.textContent=`바람 세기 ${this._value.toFixed(1).replace(/\.0$/,``)}`}},On=.5,kn=4,An=class extends d{value=0;looks=[{at:0,sun:[1,1,1],sky:[1,1,1],bake:[1,1,1],flat:0,skyLow:[1,1,1],skyHigh:[1,1,1],glow:[0,0,0],fog:[1,1,1],steamLit:[1,1,1],steamShade:[1,1,1],sunDisc:0,sea:0,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0},{at:.28,sun:[1,.8,.58],sky:[.82,.82,.92],bake:[.95,.78,.6],flat:.1,skyLow:[1,.86,.68],skyHigh:[.7,.76,.95],glow:[.3,.14,.04],fog:[.98,.84,.7],steamLit:[1,.86,.68],steamShade:[.85,.8,.85],sunDisc:0,sea:.1,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0},{at:.5,sun:[.5,.22,.07],sky:[.22,.14,.16],bake:[.24,.13,.095],flat:.25,skyLow:[1,.16,.03],skyHigh:[.03,.022,.06],glow:[1.6,.26,.025],fog:[.48,.15,.075],steamLit:[.8,.27,.075],steamShade:[.6,.18,.13],sunDisc:1,sea:.5,contrast:.55,colour:.12,moon:0,exposure:1,stars:0,lights:.15},{at:.72,sun:[.12,.1,.16],sky:[.14,.16,.28],bake:[.13,.15,.26],flat:.5,skyLow:[.42,.22,.22],skyHigh:[.05,.07,.18],glow:[.22,.06,.03],fog:[.16,.16,.26],steamLit:[.16,.12,.16],steamShade:[.2,.2,.32],sunDisc:0,sea:.3,contrast:0,colour:0,moon:.35,exposure:1.2,stars:.3,lights:.9},{at:1,sun:[.02,.03,.06],sky:[.02,.03,.06],bake:[.022,.032,.065],flat:.5,skyLow:[.03,.04,.075],skyHigh:[.006,.009,.022],glow:[0,0,0],fog:[.02,.028,.055],steamLit:[.03,.04,.07],steamShade:[.03,.04,.07],sunDisc:0,sea:.15,contrast:0,colour:0,moon:1,exposure:1.4,stars:1,lights:1}];skyBand=15;glowWide=.05;sunDiscHeight=2.5;sunDiscColor=new N(1,.5,.16);moonAzimuth=-28;moonHeight=6;moonColor=new N(.78,.85,1);moonDisc=3;moonGlitter=.05;bakeMid=2;lampMaterials=/^$/;lampHeights=[0,1];lampSpacing=1.3;lampDensity=.3;lampGlow=7;lampSize=.07;lampPool=2.2;lampReach=.55;stacks=[];stackRise=2.7;stackAbove=1.2;stackLight=3.3;stackMiddle=!0;windowGlow=2.2;windowsLit=.22;windowColor=new N(1,.7,.4);daySun=.9;lightGrade=1;gradeWarm=new N(1.14,1.03,.86);gradeCool=new N(.78,.86,1);gradeContrast=.14;gradeFar=.32;gradeFarFrom=180;gradeFarTo=520;gradeFarColor=new N(0x9fb8d8);floodColor=new N(1.1,.75,.44);floodStrength=.9;floodHeight=1.6;floodSpacing=1.1;floodSpread=.35;floodShare=.65;sodiumBelow=.4;steamGlow=new N(.035,.025,.014);haze;steam;foliage;glass;water;grade;slider=!0;exposure=1;white={value:new N(1,1,1)};uniforms={todSun:{value:new N(1,1,1)},todSky:{value:new N(1,1,1)},todBake:{value:new N(1,1,1)},todSpecular:{value:new N(1,1,1)},todFlat:{value:new j(0,2)},todLampMap:{value:null},todLampRect:{value:new F(0,0,0,0)},todLights:{value:0},todFlood:{value:new N(0,0,0)},todFloodShape:{value:new F(0,1,1,.3)},todFloodShare:{value:.65},todWarm:{value:new N(1,1,1)},todCool:{value:new N(1,1,1)},todFar:{value:new F(0,180,520,0)},todFarColor:{value:new N(1,1,1)}};skyUniforms={todSkyLow:{value:new N(1,1,1)},todSkyHigh:{value:new N(1,1,1)},todGlow:{value:new N(0,0,0)},todSunAz:{value:new M(1,0,0)},todSunDir:{value:new M(1,0,0)},todSunDisc:{value:new N(0,0,0)},todMoonDir:{value:new M(0,1,0)},todMoon:{value:new N(0,0,0)},todStars:{value:0},todSkyShape:{value:new j(.26,.05)}};lampUniforms={lampScale:{value:700},lampTime:{value:0},lampOn:{value:0},lampGlow:{value:1},lampFog:{value:0}};done=new Set;look={at:0,sun:[1,1,1],sky:[1,1,1],bake:[1,1,1],flat:0,skyLow:[1,1,1],skyHigh:[1,1,1],glow:[0,0,0],fog:[1,1,1],steamLit:[1,1,1],steamShade:[1,1,1],sunDisc:0,sea:0,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0};tintDome;glowDome;lamps=null;lampKey=``;lampJob=null;glassValue=NaN;stillValue=NaN;stillSince=0;nextScan=0;panel=null;input=null;v0=new M;v1=new M;size=new j;awake(){this.uniforms.todLampMap.value=Mn(new Uint16Array(4),1);let e=(this.context.mainCamera?.far??1e3)*.8,t=new ye(e,48,32),n=`
varying vec3 vDir;
void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;this.tintDome=new V(t,new W({name:`TimeOfDaySkyTint`,uniforms:this.skyUniforms,vertexShader:n,fragmentShader:`
uniform vec3 todSkyLow;
uniform vec3 todSkyHigh;
uniform vec2 todSkyShape;
varying vec3 vDir;
void main() {
    float up = clamp( normalize( vDir ).y, 0.0, 1.0 );
    gl_FragColor = vec4( mix( todSkyLow, todSkyHigh, smoothstep( 0.0, todSkyShape.x, up ) ), 1.0 );
}`,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201})),this.glowDome=new V(t,new W({name:`TimeOfDaySkyGlow`,uniforms:this.skyUniforms,vertexShader:n,fragmentShader:`
uniform vec3 todGlow;
uniform vec3 todSunAz;
uniform vec3 todSunDir;
uniform vec3 todSunDisc;
uniform vec3 todMoonDir;
uniform vec3 todMoon;
uniform vec2 todSkyShape;
uniform float todStars;
varying vec3 vDir;
vec3 todHash( vec3 p ) {
    p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
    p += dot( p, p.yxz + 33.33 );
    return fract( ( p.xxy + p.yxx ) * p.zyx );
}
void main() {
    vec3 d = normalize( vDir );
    float up = max( d.y, 0.0 );
    // towards the sun: a bright band at the horizon and a wider, fainter glow above it
    float towards = dot( normalize( d.xz + vec2( 1e-5 ) ), todSunAz.xz ) * 0.5 + 0.5;
    vec3 c = todGlow * ( exp( - up * 7.0 ) * ( 0.15 + 0.85 * pow( towards, 4.0 ) ) + todSkyShape.y * exp( - up * 2.5 ) * towards * towards );
    // the setting sun: a disc, and the light around it
    float sunCos = max( dot( d, todSunDir ), 0.0 );
    c += todSunDisc * ( 6.0 * smoothstep( 0.99972, 0.99988, sunCos ) + 0.9 * pow( sunCos, 600.0 ) + 0.22 * pow( sunCos, 40.0 ) );
    // the moon: a disc with a little shading at one side, a bright halo close to it and a faint wide one
    float moonCos = max( dot( d, todMoonDir ), 0.0 );
    float moonIn = smoothstep( 0.99994, 0.999965, moonCos );
    vec3 moonSide = normalize( cross( todMoonDir, vec3( 0.0, 1.0, 0.0 ) ) + vec3( 0.0, 0.3, 0.0 ) );
    float moonShade = 0.75 + 0.25 * smoothstep( -0.01, 0.01, dot( d - todMoonDir, moonSide ) );
    c += todMoon * ( 4.0 * moonIn * moonShade + 0.35 * pow( moonCos, 3000.0 ) + 0.06 * pow( moonCos, 120.0 ) );
    // stars: one in some of the cells of a grid on the sky, fewer and fainter towards the horizon
    vec3 p = d * 130.0;
    vec3 r = todHash( floor( p ) );
    float star = step( 0.972, r.x ) * smoothstep( 0.16, 0.02, length( fract( p ) - 0.5 - ( r - 0.5 ) * 0.5 ) );
    c += vec3( 0.8, 0.86, 1.0 ) * star * ( 0.25 + 2.0 * r.y * r.y ) * todStars * smoothstep( 0.02, 0.3, d.y );
    gl_FragColor = vec4( c, 1.0 );
}`,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:2}));for(let[e,t]of[[this.tintDome,-1002],[this.glowDome,-1001]])e.name=e.material.name,e.renderOrder=t,e.frustumCulled=!1,e.raycast=()=>{},e.visible=!1,this.context.scene.add(e)}start(){this.slider&&this.makeSlider()}get panelVisible(){return this.panel?this.panel.style.display!==`none`:!1}set panelVisible(e){this.panel&&(this.panel.style.display=e?``:`none`)}onDestroy(){this.panel?.remove(),this.tintDome?.removeFromParent(),this.glowDome?.removeFromParent(),this.lamps?.removeFromParent(),this.uniforms.todLampMap.value?.dispose()}update(){let e=this.blend(Math.min(1,Math.max(0,this.value))),t=this.uniforms,n=this.skyUniforms;t.todSun.value.fromArray(e.sun),t.todSky.value.fromArray(e.sky),t.todBake.value.fromArray(e.bake),t.todSpecular.value.fromArray(e.sky),t.todFlat.value.set(e.flat,Math.max(.01,this.bakeMid)),t.todSun.value.multiplyScalar(1+(this.daySun-1)*(1-e.lights)*(1-Math.min(1,e.sunDisc)));let r=Math.min(1,Math.max(0,this.lightGrade))*(1-e.lights)*(1-Math.min(1,e.sunDisc));r>0?(t.todWarm.value.setRGB(1,1,1).lerp(this.gradeWarm,r),t.todCool.value.setRGB(1,1,1).lerp(this.gradeCool,r),t.todSun.value.multiply(t.todWarm.value),t.todSky.value.multiply(t.todCool.value),t.todSpecular.value.multiply(t.todCool.value),t.todFlat.value.x-=this.gradeContrast*r,t.todFar.value.set(this.gradeFar*r,this.gradeFarFrom,Math.max(this.gradeFarFrom+1,this.gradeFarTo),0),t.todFarColor.value.copy(this.gradeFarColor).convertSRGBToLinear()):(t.todWarm.value.setRGB(1,1,1),t.todCool.value.setRGB(1,1,1),t.todFar.value.x=0),t.todLights.value=e.lights*this.lampPool,t.todFlood.value.copy(this.floodColor).multiplyScalar(this.floodStrength*e.lights),t.todFloodShape.value.set(this.lampHeights[0]-.3,Math.max(.05,this.floodHeight),Math.max(.1,this.floodSpacing),Math.max(.02,this.floodSpread)),t.todFloodShare.value=this.floodShare,n.todSkyLow.value.fromArray(e.skyLow),n.todSkyHigh.value.fromArray(e.skyHigh),n.todGlow.value.fromArray(e.glow),n.todStars.value=e.stars,n.todSkyShape.value.set(Math.sin(Math.min(90,Math.max(1,this.skyBand))*Math.PI/180),this.glowWide),this.grade&&(this.grade.contrastExtra=J.inside?0:e.contrast,this.grade.saturationExtra=J.inside?0:e.colour),this.exposure=J.inside?1:e.exposure;let i=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);i?.target&&(this.v0.copy(i.getWorldPosition(this.v0)).sub(i.target.getWorldPosition(this.v1)),this.v0.y=0,this.v0.lengthSq()>1e-8&&n.todSunAz.value.copy(this.v0.normalize()));let a=this.sunDiscHeight*Math.PI/180;n.todSunDir.value.copy(n.todSunAz.value).multiplyScalar(Math.cos(a)).setY(Math.sin(a)),n.todSunDisc.value.copy(this.sunDiscColor).multiplyScalar(e.sunDisc);let o=this.moonAzimuth*Math.PI/180,s=this.moonHeight*Math.PI/180;n.todMoonDir.value.set(Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)),n.todMoon.value.copy(this.moonColor).multiplyScalar(e.moon*this.moonDisc/4);let c=this.context.mainCamera,l=this.value>5e-4;if(this.tintDome.visible=this.glowDome.visible=l,c&&(c.getWorldPosition(this.tintDome.position),this.glowDome.position.copy(this.tintDome.position)),this.haze?.tint.fromArray(e.fog),this.steam&&(this.steam.dayLit.fromArray(e.steamLit),this.steam.dayShade.fromArray(e.steamShade),this.steam.glow.copy(this.steamGlow).multiplyScalar(e.lights)),this.foliage&&(this.foliage.daylight=Math.min(1,.2126*e.sky[0]+.7152*e.sky[1]+.0722*e.sky[2])),this.water&&(this.water.skyReflectionExtra=e.sea,this.water.moonDirection.copy(n.todMoonDir.value),this.water.moonLight.copy(this.moonColor).multiplyScalar(e.moon*this.moonGlitter)),this.glass){let t=this.windowGlow*e.lights;this.glass.uniforms.glassGlow.value.set(this.windowColor.r*t,this.windowColor.g*t,this.windowColor.b*t,this.windowsLit);let n=this.context.time.time;this.value!==this.stillValue&&(this.stillValue=this.value,this.stillSince=n),Number.isNaN(this.glassValue)?this.glassValue=this.value:Math.abs(this.value-this.glassValue)>.005&&n-this.stillSince>.3&&(this.glassValue=this.value,this.glass.recapture())}let u=this.lampUniforms;if(this.lights=e.lights,u.lampOn.value=e.lights,u.lampGlow.value=this.lampGlow,u.lampTime.value=this.context.time.time,u.lampFog.value=this.context.scene.fog?.density??0,c&&(u.lampScale.value=this.context.renderer.getDrawingBufferSize(this.size).y/(2*Math.tan((c.fov??45)*Math.PI/360))),this.lamps&&(this.lamps.visible=e.lights>.001),this.input&&document.activeElement!==this.input){let e=String(Math.round(this.value*1e3));this.input.value!==e&&(this.input.value=e,Tn(this.input))}if(this.lampJob){let e=performance.now()+kn;for(;performance.now()<e;)if(this.lampJob.next().done){this.lampJob=null;break}}let d=this.context.time.time;if(d<this.nextScan)return;this.nextScan=d+(d<60?2:20);let f=[];this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||Ze(e))return;let n=!1;for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&(this.done.has(e)||this.patch(e),this.lampMaterials.test(e.name)&&(n=!0));n&&t.geometry?.attributes.position&&!t.isBatchedMesh&&f.push(t)});let p=f.length+`,`+this.stacks.length+`,`+this.stackRise+`,`+this.stackAbove+`,`+this.lampSpacing+`,`+this.lampDensity+`,`+this.lampReach;d>4&&f.length&&p!==this.lampKey&&(this.lampKey=p,this.lampJob=this.placeLamps(f))}blend(e){let t=this.looks,n=this.look,r=0;for(;r<t.length-2&&e>t[r+1].at;)r++;let i=t[r],a=t[Math.min(r+1,t.length-1)],o=a.at>i.at?Math.min(1,Math.max(0,(e-i.at)/(a.at-i.at))):0;for(let e of[`sun`,`sky`,`bake`,`skyLow`,`skyHigh`,`glow`,`fog`,`steamLit`,`steamShade`])for(let t=0;t<3;t++)n[e][t]=i[e][t]+(a[e][t]-i[e][t])*o;for(let e of[`flat`,`sunDisc`,`sea`,`contrast`,`colour`,`moon`,`exposure`,`stars`,`lights`])n[e]=i[e]+(a[e]-i[e])*o;return n.at=e,n}patch(e){this.done.add(e);let t=e.__floorReflection?{...this.uniforms,todSpecular:this.white}:this.uniforms,n=this.lampMaterials.test(e.name),r=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTodWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 todPos = vec4( transformed, 1.0 );
    #ifdef USE_BATCHING
        todPos = batchingMatrix * todPos;
    #endif
    #ifdef USE_INSTANCING
        todPos = instanceMatrix * todPos;
    #endif
    vTodWorld = ( modelMatrix * todPos ).xyz;
}`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 todSun;
uniform vec3 todSky;
uniform vec3 todBake;
uniform vec3 todSpecular;
uniform vec2 todFlat;
uniform sampler2D todLampMap;
uniform vec4 todLampRect;
uniform float todLights;
uniform vec3 todFlood;
uniform vec4 todFloodShape;
uniform float todFloodShare;
uniform vec3 todWarm;
uniform vec3 todCool;
uniform vec4 todFar;
uniform vec3 todFarColor;
#define TOD_FAR
varying vec3 vTodWorld;`).replace(`#include <lights_fragment_end>`,`#if defined( RE_IndirectDiffuse ) && defined( USE_LIGHTMAP )
{
    // baked light at this time of day: less difference between sun and shade, then the colour of the light
    float todLuma = max( dot( irradiance, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-4 );
    irradiance *= pow( todLuma / todFlat.y, - todFlat.x ) * todBake;
    // light grade: the brighter (sunlit) part of the baked light warmer, the darker (shade) part cooler
    irradiance *= mix( todCool, todWarm, smoothstep( 0.55, 1.5, todLuma / todFlat.y ) );
}
#endif
#include <lights_fragment_end>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{
    reflectedLight.directDiffuse *= todSun;
    reflectedLight.directSpecular *= todSun;
    #ifndef USE_LIGHTMAP
        reflectedLight.indirectDiffuse *= todSky;
    #endif
    reflectedLight.indirectSpecular *= todSpecular;
    // lamps: a map of their light seen from above, and how high they hang (what is above a lamp stays dark)
    vec4 todLamp = texture2D( todLampMap, vec2( vTodWorld.x - todLampRect.x, todLampRect.y - vTodWorld.z ) * todLampRect.z );
    float todBelow = 1.0 - smoothstep( - 0.05, 0.2, vTodWorld.y - ( todLamp.a + todLampRect.w ) );
    reflectedLight.indirectDiffuse += todLamp.rgb * ( todBelow * todLights ) * material.diffuseColor;
    #ifdef TOD_FLOOD
    // floodlights at the foot of the walls: a cone of light per lamp, wider and weaker higher up
    // (skipped by day, and where a mesh has no usable normal: one NaN pixel would spread over the whole picture
    // through the bloom and the frame blending)
    // the normal of the surface itself, not the one of the normal map: with the bumps of corrugated panels the
    // wall, the lamp and the side would change from texel to texel (white grain on the walls at night)
    vec3 todNw = ( vec4( nonPerturbedNormal, 0.0 ) * viewMatrix ).xyz;
    if ( todFlood.r + todFlood.g + todFlood.b > 0.0 && dot( todNw, todNw ) > 1e-6 ) {
        vec3 todN = normalize( todNw );
        float todWall = smoothstep( 0.35, 0.8, 1.0 - abs( todN.y ) );
        float todH = max( vTodWorld.y - todFloodShape.x, 0.0 );
        float todFade = exp( - todH / todFloodShape.y ) * smoothstep( 0.0, 0.1, todH );
        if ( todWall * todFade > 0.002 ) {
            // the lamps stand on a fixed grid on the ground (some places empty), each lighting the wall in front
            // of it: the light depends only on where the point is, so round tanks and chimneys get no stripes,
            // and nothing jumps when the camera moves
            float todS = todFloodShape.z;
            float todWidth = todFloodShape.w * ( 0.3 + todH * 0.6 );
            vec2 todNh = normalize( todN.xz + 1e-5 );
            vec2 todG = floor( vTodWorld.xz / todS );
            float todSum = 0.0;
            for ( int todJ = - 2; todJ <= 2; todJ ++ ) {
                for ( int todI = - 2; todI <= 2; todI ++ ) {
                    vec2 todC = todG + vec2( float( todI ), float( todJ ) );
                    float todHas = step( fract( sin( dot( todC, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ), todFloodShare );
                    vec2 todV = ( todC + 0.5 ) * todS - vTodWorld.xz;
                    float todPerp = dot( todV, todNh );
                    float todAlong2 = max( dot( todV, todV ) - todPerp * todPerp, 0.0 );
                    float todFront = smoothstep( - 0.1 * todS, 0.15 * todS, todPerp ) * ( 1.0 - smoothstep( 0.7 * todS, 1.2 * todS, todPerp ) );
                    todSum += todHas * todFront * exp( - todAlong2 / ( todWidth * todWidth ) );
                }
            }
            // where a cone is smaller than a few pixels (far away), or the surface turns faster than the pixels
            // (fins, grilles), the cones would flicker: use their average there
            float todAvg = todFloodShare * 0.85 * 1.77 * todWidth / todS;
            float todPx = length( fwidth( vTodWorld ) );
            float todBusy = max( smoothstep( 0.15, 0.6, todPx / todWidth ), smoothstep( 0.03, 0.25, length( fwidth( todN ) ) ) );
            float todLit = todWall * mix( min( todSum, 1.5 ), min( todAvg, 1.0 ), todBusy );
            reflectedLight.indirectDiffuse += todFlood * ( todLit * todFade ) * material.diffuseColor;
        }
    }
    #endif
}`),n&&(i.defines={...i.defines,TOD_FLOOD:``})};let i=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>i()+(n?`|time7f`:`|time7`),e.needsUpdate=!0}*placeLamps(e){let t=Math.max(.2,this.lampSpacing),[n,r]=this.lampHeights,i=new Map,a=new M,o=new M,s=new M,c=new M,l=new M;for(let u of e){let e=u.geometry.attributes.position,d=u.geometry.index,f=d?d.count:e.count;for(let p=0;p+2<f;p+=3){if(p%6e3==0&&(yield),a.fromBufferAttribute(e,d?d.getX(p):p).applyMatrix4(u.matrixWorld),o.fromBufferAttribute(e,d?d.getX(p+1):p+1).applyMatrix4(u.matrixWorld),s.fromBufferAttribute(e,d?d.getX(p+2):p+2).applyMatrix4(u.matrixWorld),Math.max(a.y,o.y,s.y)<n||Math.min(a.y,o.y,s.y)>r)continue;c.subVectors(o,a).cross(l.subVectors(s,a));let f=c.length();if(f<.004||Math.abs(c.y)>.25*f)continue;let m=Math.hypot(c.x,c.z),h=Math.min(8,Math.max(1,Math.round(f/(t*t))));for(let e=0;e<h;e++){let l=jn(p,e,1),u=jn(p,e,2);l+u>1&&(l=1-l,u=1-u);let d=a.x+(o.x-a.x)*l+(s.x-a.x)*u,f=a.y+(o.y-a.y)*l+(s.y-a.y)*u,h=a.z+(o.z-a.z)*l+(s.z-a.z)*u;if(f<n||f>r)continue;let g=Math.floor(d/t),_=Math.floor(h/t),v=(g+4096)*8192+(_+4096),y=jn(Math.round(d*50),Math.round(h*50),Math.round(f*50)),b=i.get(v);(!b||y>b.score)&&i.set(v,{score:y,x:d,y:f,z:h,nx:c.x/m,nz:c.z/m})}}}let u=[];for(let[e,t]of i){let i=Math.floor(e/8192),a=e%8192;if(jn(i,a,7)>this.lampDensity)continue;let o=jn(i,a,3),s=(t.y-n)/Math.max(.001,r-n)<this.sodiumBelow?o<.85?[1,.58,.24]:[1,.84,.62]:o<.6?[1,.72,.44]:o<.9?[1,.82,.6]:[1,.58,.26];u.push({x:t.x+t.nx*.04,y:t.y,z:t.z+t.nz*.04,nx:t.nx,nz:t.nz,color:s,power:.6+.8*jn(i,a,9),blink:-1,order:jn(i,a,5)})}let d=u.length,f=[...this.stacks],p=yield*this.findStacks(e);for(let e of p)f.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<.8)||f.push(e);this.foundStacks=f.length;let m=this.stackMiddle?yield*this.findColourBreaks(f,e):[];this.middleLights=0;for(let e=0;e<f.length;e++){let t=f[e];for(let n of[-1,1])u.push({x:t.x+n*t.diameter*.5,y:t.y+.03,z:t.z,nx:0,nz:0,color:[1,.05,.03],power:this.stackLight,blink:jn(e,0,4),order:0});let n=m[e];if(n){for(let r of[-1,1])u.push({x:t.x+r*(n.radius+.03),y:n.y,z:t.z,nx:0,nz:0,color:[1,.05,.03],power:this.stackLight,blink:jn(e,0,4),order:0});this.middleLights+=2}}let h=new Float32Array(u.length*3),g=new Float32Array(u.length*3),_=new Float32Array(u.length*3);u.forEach((e,t)=>{h.set([e.x,e.y,e.z],t*3),g.set([e.color[0]*e.power,e.color[1]*e.power,e.color[2]*e.power],t*3),_.set([this.lampSize*(e.blink>=0?1.4:1),e.blink,e.order],t*3)});let v=new se;if(v.setAttribute(`position`,new xe(h,3)),v.setAttribute(`lampColor`,new xe(g,3)),v.setAttribute(`lampData`,new xe(_,3)),this.lamps?(this.lamps.geometry.dispose(),this.lamps.geometry=v):(this.lamps=new ce(v,new W({name:`TimeOfDayLamps`,uniforms:this.lampUniforms,vertexShader:`
attribute vec3 lampColor;
attribute vec3 lampData;      // size, place in the blinking (-1 = steady), order of switching on
uniform float lampScale;
uniform float lampTime;
uniform float lampOn;
uniform float lampGlow;
uniform float lampFog;
varying vec3 vLamp;
void main() {
    vec4 mv = modelViewMatrix * vec4( position, 1.0 );
    gl_Position = projectionMatrix * mv;
    float dist = max( - mv.z, 0.01 );
    // never smaller than two pixels (it would flicker): fainter instead
    float size = lampData.x * lampScale / dist;
    float shown = max( size, 2.0 );
    gl_PointSize = shown;
    // the lamps do not all come on at the same moment
    float on = smoothstep( lampData.z * 0.7, lampData.z * 0.7 + 0.15, lampOn );
    if ( lampData.y >= 0.0 ) on *= 0.25 + 0.75 * smoothstep( 0.0, 0.2, sin( lampTime * 2.2 + lampData.y * 6.2832 ) );
    float haze = exp( - lampFog * lampFog * dist * dist );
    vLamp = lampColor * ( lampGlow * on * haze * size * size / ( shown * shown ) );
}`,fragmentShader:`
varying vec3 vLamp;
void main() {
    float d = length( gl_PointCoord - 0.5 ) * 2.0;
    float a = max( 1.0 - d, 0.0 );
    gl_FragColor = vec4( vLamp * a * a, 1.0 );
}`,transparent:!0,depthWrite:!1,fog:!1,blending:2})),this.lamps.name=`TimeOfDayLamps`,this.lamps.frustumCulled=!1,this.lamps.renderOrder=10,this.lamps.raycast=()=>{},this.lamps.visible=!1,this.context.scene.add(this.lamps)),!d)return;let y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e=0;e<d;e++)y=Math.min(y,u[e].x),b=Math.max(b,u[e].x),x=Math.min(x,u[e].z),S=Math.max(S,u[e].z);let C=Math.max(.05,this.lampReach),w=Math.max(b-y,S-x)+C*8,T=(y+b)/2-w/2,D=(x+S)/2+w/2,O=Math.max(64,Math.min(768,Math.ceil(w/.12))),k=w/O,A=new Float32Array(O*O*3),j=new Float32Array(O*O),N=new Float32Array(O*O),P=Math.ceil(C*3.5/k);for(let e=0;e<d;e++){let t=u[e],n=(t.x+t.nx*.2-T)/k,r=(D-(t.z+t.nz*.2))/k,i=Math.max(0,Math.floor(n-P)),a=Math.min(O-1,Math.ceil(n+P)),o=Math.max(0,Math.floor(r-P)),s=Math.min(O-1,Math.ceil(r+P));for(let e=o;e<=s;e++)for(let o=i;o<=a;o++){let i=Math.hypot(o+.5-n,e+.5-r)*k/C;if(i>3.5)continue;let a=1/(1+i*i),s=t.power*a*a*(1-i/3.5),c=e*O+o;A[c*3]+=t.color[0]*s,A[c*3+1]+=t.color[1]*s,A[c*3+2]+=t.color[2]*s,j[c]+=s,N[c]+=t.y*s}}let F=new Uint16Array(O*O*4);for(let e=0;e<O*O;e++)F[e*4]=E.toHalfFloat(A[e*3]),F[e*4+1]=E.toHalfFloat(A[e*3+1]),F[e*4+2]=E.toHalfFloat(A[e*3+2]),F[e*4+3]=E.toHalfFloat(j[e]>1e-5?N[e]/j[e]-n:(r-n)/2);this.uniforms.todLampMap.value?.dispose(),this.uniforms.todLampMap.value=Mn(F,O),this.uniforms.todLampRect.value.set(T,D,1/w,n)}foundStacks=0;lights=0;*findStacks(e){if(!(this.stackRise>0))return[];let t=.15,n=65536,r=32768,i=new Map,a=new M;for(let o of e){let e=o.geometry.attributes.position;for(let s=0;s<e.count;s++){s%8192==0&&(yield),a.fromBufferAttribute(e,s).applyMatrix4(o.matrixWorld);let c=(Math.floor(a.x/t)+r)*n+(Math.floor(a.z/t)+r),l=i.get(c);(l===void 0||a.y>l)&&i.set(c,a.y)}}let o=this.lampHeights[0]+this.stackRise,s=[],c=0;for(let[e,a]of i){if(++c%4096==0&&(yield),a<o)continue;let l=Math.floor(e/n),u=e%n,d=-1/0,f=!1,p=0,m=0,h=0;for(let e=-10;e<=10&&!f;e++)for(let t=-10;t<=10;t++){let r=i.get((l+e)*n+(u+t));if(r!==void 0){if(Math.hypot(e,t)>=6.5)d=Math.max(d,r);else if(r>a+1e-4){f=!0;break}else r>a-.12&&(p+=e,m+=t,h++)}}if(f||a-d<this.stackAbove)continue;let g=(l-r+.5+p/h)*t,_=(u-r+.5+m/h)*t;if(s.some(e=>Math.hypot(e.x-g,e.z-_)<.9))continue;let v=0;for(let e=-6;e<=6;e++)for(let o=-6;o<=6;o++){let s=i.get((l+e)*n+(u+o));s!==void 0&&s>a-.12&&(v=Math.max(v,Math.hypot((l+e-r+.5)*t-g,(u+o-r+.5)*t-_)))}s.push({x:g,y:a,z:_,diameter:Math.max(.3,Math.min(1.6,2*v+t))})}return s}middleLights=0;*findColourBreaks(e,t){let n=e.map(()=>[]),r=new Map,i=(e,t)=>(Math.floor(e/2)+4096)*8192+(Math.floor(t/2)+4096);e.forEach((e,t)=>{for(let n of[-1,0,1])for(let a of[-1,0,1]){let o=i(e.x+n*2,e.z+a*2);r.has(o)||r.set(o,[]);let s=r.get(o);s.includes(t)||s.push(t)}});let a=new M,o=new M,s=new M;for(let c of t){let t=c.geometry,l=t.attributes.position,u=t.attributes.uv;if(!u)continue;let d=[].concat(c.material),f=t.index,p=f?f.count:l.count,m=t.groups.length?t.groups:[{start:0,count:p,materialIndex:0}];for(let t of m){let p=d[t.materialIndex??0]?.map;if(p&&p.image?.width)for(let d=t.start;d<t.start+t.count;d+=3){(d-t.start)%6e3==0&&(yield);let m=f?f.getX(d):d,h=f?f.getX(d+1):d+1,g=f?f.getX(d+2):d+2;a.fromBufferAttribute(l,m).applyMatrix4(c.matrixWorld);let _=r.get(i(a.x,a.z));if(!_)continue;o.fromBufferAttribute(l,h).applyMatrix4(c.matrixWorld),s.fromBufferAttribute(l,g).applyMatrix4(c.matrixWorld);let v=(a.x+o.x+s.x)/3,y=(a.y+o.y+s.y)/3,b=(a.z+o.z+s.z)/3;for(let t of _){let r=e[t];Math.hypot(v-r.x,b-r.z)>r.diameter*.5+.4||y>r.y+.2||y<r.y-8-1||n[t].push({a:a.clone(),b:o.clone(),c:s.clone(),ua:new j(u.getX(m),u.getY(m)),ub:new j(u.getX(h),u.getY(h)),uc:new j(u.getX(g),u.getY(g)),map:p})}}}}let c=new Map,l=this.context.renderer,u=e=>{if(c.has(e))return c.get(e);let t=null;try{let n=e.image,r=Math.min(1024,n.width),i=Math.max(1,Math.round(r*n.height/n.width)),a=new L(r,i,{type:S,format:P,depthBuffer:!1}),o=e.colorSpace===ue,s=new V(new Ee(2,2),new W({uniforms:{map:{value:e}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv;
                        void main() {
                            vec3 c = texture2D( map, vec2( vUv.x, ${e.flipY?`vUv.y`:`1.0 - vUv.y`} ) ).rgb;
                            ${o?`c = pow( c, vec3( 1.0 / 2.2 ) );`:``}
                            gl_FragColor = vec4( c, 1.0 );
                        }`,depthTest:!1,depthWrite:!1}));s.frustumCulled=!1;let c=new Ce;c.add(s);let u=l.getRenderTarget(),d=l.xr.enabled;l.xr.enabled=!1,l.setRenderTarget(a),l.render(c,new ge(-1,1,1,-1,0,1));let f=new Uint8Array(r*i*4);l.readRenderTargetPixels(a,0,0,r,i,f),l.setRenderTarget(u),l.xr.enabled=d;let p=new Uint8Array(f.length),m=r*4;for(let e=0;e<i;e++)p.set(f.subarray((i-1-e)*m,(i-e)*m),e*m);t={data:p,w:r,h:i},a.dispose(),s.geometry.dispose(),s.material.dispose()}catch(e){console.warn(`[TimeOfDay] could not read a chimney texture`,e),t=null}return c.set(e,t),t},d=new be,f=new M,p=new M,m=new j,h=new M,g=new M,_=new M,v=[[1,0],[-1,0],[0,1],[0,-1]],y=(e,t)=>{let r=n[t];if(!r.length)return null;let i=t=>{let n=0,i=0,a=0;for(let[o,s]of v){d.origin.set(e.x+o*3,t,e.z+s*3),d.direction.set(-o,0,-s);let c=1/0,l=null;for(let e of r)if(d.intersectTriangle(e.a,e.b,e.c,!1,f)){let t=f.distanceTo(d.origin);t<c&&(c=t,l=e)}if(!l)continue;d.at(c,f),h.subVectors(l.b,l.a),g.subVectors(l.c,l.a),_.subVectors(f,l.a);let v=h.dot(h),y=h.dot(g),b=g.dot(g),x=_.dot(h),S=_.dot(g),C=v*b-y*y;if(Math.abs(C)<1e-12)continue;p.y=(b*x-y*S)/C,p.z=(v*S-y*x)/C,p.x=1-p.y-p.z,m.set(0,0).addScaledVector(l.ua,p.x).addScaledVector(l.ub,p.y).addScaledVector(l.uc,p.z),l.map.updateMatrix(),l.map.transformUv(m);let w=u(l.map);if(!w)continue;let T=Math.min(w.w-1,Math.max(0,Math.floor(m.x*w.w))),E=(Math.min(w.h-1,Math.max(0,Math.floor(m.y*w.h)))*w.w+T)*4,D=w.data[E],O=w.data[E+1],k=w.data[E+2],A=Math.max(D,O,k);A>150&&(A-Math.min(D,O,k))/A<.18?n++:i++,a=Math.max(a,Math.hypot(f.x-e.x,f.z-e.z))}return{v:n+i===0?-1:+(n>=i),radius:a}},a=0,o=0,s=0,c=0;for(let t=e.y-.1;t>e.y-8;t-=.05){let e=i(t);if(e.v===1)a++,o=0;else if(e.v===0&&a>=6){if(o===0&&(s=t,c=e.radius),++o>=4)return{y:s+.025,radius:Math.max(.1,c)}}else{if(e.v===-1&&a>=6)break;o=0,e.v===0&&(a=0)}}return null},b=[];for(let t=0;t<e.length;t++)yield,b.push(y(e[t],t));return b}get lampCount(){return this.lamps?.geometry.attributes.position.count??0}makeSlider(){let e=document.createElement(`div`);e.style.cssText=Sn+`left:14px;`;let t=document.createElement(`input`);t.type=`range`,t.min=`0`,t.max=`1000`,t.step=`1`,t.value=String(Math.round(this.value*1e3)),t.setAttribute(`aria-label`,`시간대`),wn(t,`#f0962e`);let n=document.createElement(`div`);n.style.cssText=`display:flex;justify-content:space-between;letter-spacing:0.02em;`;let r=[[`낮`,0],[`해질녘`,On],[`밤`,1]];for(let[e,i]of r){let r=document.createElement(`span`);r.textContent=e,r.style.cursor=`pointer`,r.addEventListener(`click`,()=>{this.value=i,t.value=String(Math.round(i*1e3)),Tn(t)}),n.appendChild(r)}t.addEventListener(`input`,()=>{this.value=Number(t.value)/1e3}),t.addEventListener(`change`,()=>t.blur()),En(e),e.append(t,n),document.body.appendChild(e),this.panel=e,this.input=t}};function jn(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function Mn(e,t){let n=new y(e,t,t,P,le);return n.name=`TimeOfDayLamps`,n.wrapS=n.wrapT=C,n.magFilter=n.minFilter=D,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0,n}var Nn=4,Pn=8;function Fn(e,t,n){let r=e*.6180339887+t;return r-Math.floor(r)<n}var In=class extends d{bridges=[];mesh=/^LandSub$/;time=null;waterLevel=-7.6;lampSpacing=2.2;lampHeight=.55;lampColor=new N(1,.78,.5);lampGlow=3;lampSize=.4;lampShare=.3;roadPool=.9;poolSize=.9;towerColor=new N(.72,.84,1);towerWash=.55;beaconColor=new N(1,.06,.03);beaconGlow=5;reflection=.2;found={lamps:0,towers:0,decks:[]};points=null;mirror=null;placed=!1;nextTry=0;size=new j;pointUniforms={blScale:{value:700},blTime:{value:0},blOn:{value:0},blWater:{value:-7.6},blReflect:{value:0},blViewH:{value:600}};meshUniforms={blDeckA:{value:Array.from({length:Nn},()=>new F)},blDeckB:{value:Array.from({length:Nn},()=>new F)},blTower:{value:Array.from({length:Pn},()=>new F)},blTowerSize:{value:Array.from({length:Pn},()=>0)},blLamp:{value:new F},blPool:{value:new j},blWash:{value:new M},blCounts:{value:new j}};onDestroy(){this.points?.removeFromParent(),this.mirror?.removeFromParent()}update(){let e=this.context.time.time;!this.placed&&e>this.nextTry&&(this.nextTry=e+2,this.place());let t=this.time?.lights??0,n=this.pointUniforms,r=this.meshUniforms;n.blOn.value=t,n.blTime.value=e,n.blWater.value=this.waterLevel,n.blReflect.value=this.reflection;let i=this.context.mainCamera;n.blViewH.value=this.context.renderer.getDrawingBufferSize(this.size).y,i&&(n.blScale.value=this.size.y/(2*Math.tan((i.fov??45)*Math.PI/360))),this.points&&(this.points.visible=t>.001),this.mirror&&(this.mirror.visible=t>.001&&this.reflection>0),r.blLamp.value.set(this.lampColor.r*this.roadPool*t,this.lampColor.g*this.roadPool*t,this.lampColor.b*this.roadPool*t,this.lampSpacing),r.blPool.value.set(Math.max(.05,this.poolSize),this.lampShare),r.blWash.value.set(this.towerColor.r,this.towerColor.g,this.towerColor.b).multiplyScalar(this.towerWash*t)}place(){let e=null;if(this.context.scene.traverse(t=>{!e&&t.isMesh&&this.mesh.test(t.name)&&(e=t)}),!e||!this.bridges.length)return;let t=e;if(!t.geometry?.attributes.position)return;this.placed=!0,t.updateMatrixWorld(!0);let n=t.geometry.attributes.position,r=t.geometry.index,i=r?r.count:n.count,a=new Float32Array(i*3),o=new M;for(let e=0;e<i;e++)o.fromBufferAttribute(n,r?r.getX(e):e).applyMatrix4(t.matrixWorld),a.set([o.x,o.y,o.z],e*3);let s=[],c=this.meshUniforms,l=0;this.found={lamps:0,towers:0,decks:[]},this.bridges.slice(0,Nn).forEach((e,t)=>{let n=e.towers.map(([e,t])=>this.towerTop(a,e,t)),r=n[0],i=n[n.length-1],o=Math.hypot(i.x-r.x,i.z-r.z)||1,u=(i.x-r.x)/o,d=(i.z-r.z)/o,f=(e,t)=>[(e-r.x)*u+(t-r.z)*d,-(e-r.x)*d+(t-r.z)*u],p=[];for(let e=0;e+8<a.length;e+=9){let t=a[e],n=a[e+1],i=a[e+2],o=a[e+3],s=a[e+4],c=a[e+5],l=a[e+6],u=a[e+7],d=a[e+8],m=(s-n)*(d-i)-(c-i)*(u-n),h=(c-i)*(l-t)-(o-t)*(d-i),g=(o-t)*(u-n)-(s-n)*(l-t),_=Math.hypot(m,h,g);if(_<1e-8||Math.abs(h)<.85*_||Math.max(n,s,u)<this.waterLevel+1.2||Math.max(n,s,u)>r.y-3)continue;let[v,y]=f(t,i),[b,x]=f(o,c),[S,C]=f(l,d);Math.max(y,x,C)<-9||Math.min(y,x,C)>9||p.push([v,y,n,b,x,s,S,C,u])}let m=(e,t)=>{let n=-1/0;for(let r of p){let i=(r[4]-r[7])*(r[0]-r[6])+(r[6]-r[3])*(r[1]-r[7]);if(Math.abs(i)<1e-9)continue;let a=((r[4]-r[7])*(e-r[6])+(r[6]-r[3])*(t-r[7]))/i,o=((r[7]-r[1])*(e-r[6])+(r[0]-r[6])*(t-r[7]))/i,s=1-a-o;if(a<-1e-4||o<-1e-4||s<-1e-4)continue;let c=a*r[2]+o*r[5]+s*r[8];c>this.waterLevel+1.2&&(n=Math.max(n,c))}return n},h=e=>{let t=.2,n=1/0,r=-1/0,i=1/0,a=[];for(let n=-8;n<=8.000001;n+=t)a.push(m(e,n)>-1/0);for(let e=0;e<a.length;e++)a[e]&&Math.abs(e-40)<Math.abs(i-40)&&(i=e);if(!isFinite(i))return null;let o=i,s=i;for(;o>0&&a[o-1];)o--;for(;s<a.length-1&&a[s+1];)s++;return o===0||s===a.length-1?null:(n=-8+o*t,r=-8+s*t,{lo:n,hi:r})},g=Math.max(.5,this.lampSpacing),_=o/2,v=[];for(let e of[-1,1]){let t=0;for(let n=e>0?0:1;n<400;n++){let r=_+e*n*g,i=h(r);if(i)t=0,v.push({t:r,...i});else if(++t>1)break}}if(!v.length)return;v.sort((e,t)=>e.t-t.t);let y=v[0].t,b=v[v.length-1].t,x=v.reduce((e,t)=>e+(t.hi-t.lo)/2,0)/v.length,S=n.map(e=>f(e.x,e.z)[0]);for(let e of v){if(S.some(t=>Math.abs(t-e.t)<.8))continue;let t=Math.round((e.t-_)/g);for(let[n,i]of[[e.lo+.15,0],[e.hi-.15,.5]]){if(!Fn(t,i,this.lampShare))continue;let a=m(e.t,n);a>-1/0&&s.push({x:r.x+u*e.t-d*n,y:a+this.lampHeight,z:r.z+d*e.t+u*n,color:[this.lampColor.r,this.lampColor.g,this.lampColor.b],size:this.lampSize,blink:-1})}}c.blDeckA.value[t].set(r.x,r.z,u,d),c.blDeckB.value[t].set(y-g/2,b+g/2,x,_),this.found.decks.push({from:+y.toFixed(1),to:+b.toFixed(1),width:+(x*2).toFixed(2)});for(let e=0;e<n.length&&l<Pn;e++){let r=n[e],i=m(S[e],0),a=i>-1/0?i:this.waterLevel+3;c.blTower.value[l].set(r.x,r.z,a,r.y),c.blTowerSize.value[l]=Math.max(1.5,x*1.6),l++,s.push({x:r.x,y:r.y+.15,z:r.z,color:[this.beaconColor.r*this.beaconGlow/this.lampGlow,this.beaconColor.g*this.beaconGlow/this.lampGlow,this.beaconColor.b*this.beaconGlow/this.lampGlow],size:this.lampSize*1.2,blink:(e*.37+t*.21)%1})}}),c.blCounts.value.set(this.found.decks.length,l),this.found.lamps=s.length,this.found.towers=l,this.patchMaterials(t),this.makePoints(s)}towerTop(e,t,n){let r=-1/0;for(let i=0;i<e.length;i+=3)Math.hypot(e[i]-t,e[i+2]-n)<5&&e[i+1]>r&&(r=e[i+1]);let i=0,a=0,o=0;for(let s=0;s<e.length;s+=3)Math.hypot(e[s]-t,e[s+2]-n)<5&&e[s+1]>r-.5&&(i+=e[s],a+=e[s+2],o++);return o?{x:i/o,y:r,z:a/o}:{x:t,y:0,z:n}}patchMaterials(e){let t=this.meshUniforms;for(let n of Array.isArray(e.material)?e.material:[e.material]){if(!n||!n.isMeshStandardMaterial||n.__bridgeLights)continue;n.__bridgeLights=!0;let e=n.onBeforeCompile;n.onBeforeCompile=(r,i)=>{e?.call(n,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBlWorld;
varying vec3 vBlNormal;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vBlWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
vBlNormal = normalize( mat3( modelMatrix ) * objectNormal );`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBlWorld;
varying vec3 vBlNormal;
uniform vec4 blDeckA[ ${Nn} ];
uniform vec4 blDeckB[ ${Nn} ];
uniform vec4 blTower[ ${Pn} ];
uniform float blTowerSize[ ${Pn} ];
uniform vec4 blLamp;
uniform vec2 blPool;      // pool size, share of the lamp places that have a lamp
uniform vec3 blWash;
uniform vec2 blCounts;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
    vec3 blLight = vec3( 0.0 );
    // pools of the street lamps on the road (the lamps stand at the edges, one every blLamp.w along)
    if ( blLamp.r + blLamp.g + blLamp.b > 0.0 && vBlNormal.y > 0.6 ) {
        for ( int i = 0; i < ${Nn}; i++ ) {
            if ( float( i ) >= blCounts.x ) break;
            vec2 r = vBlWorld.xz - blDeckA[ i ].xy;
            float t = dot( r, blDeckA[ i ].zw ), s = - r.x * blDeckA[ i ].w + r.y * blDeckA[ i ].z;
            if ( t < blDeckB[ i ].x || t > blDeckB[ i ].y || abs( s ) > blDeckB[ i ].z + 0.4 ) continue;
            float dt = t - blDeckB[ i ].w;
            float cell = floor( dt / blLamp.w + 0.5 );
            dt -= blLamp.w * cell;
            // only where there is a lamp (the same choice as keepLamp in the script)
            if ( fract( cell * 0.6180339887 + ( s > 0.0 ? 0.5 : 0.0 ) ) >= blPool.y ) continue;
            float edge = blDeckB[ i ].z - abs( s );
            float d2 = ( dt * dt + edge * edge ) / ( blPool.x * blPool.x );
            blLight += blLamp.rgb * ( 0.15 + exp( - d2 * 1.5 ) );
        }
    }
    // the towers, lit from below: strongest near the deck, fading upward, a little light again at the top
    if ( blWash.r + blWash.g + blWash.b > 0.0 ) {
        for ( int i = 0; i < ${Pn}; i++ ) {
            if ( float( i ) >= blCounts.y ) break;
            vec4 tw = blTower[ i ];
            float d = length( vBlWorld.xz - tw.xy );
            float r = blTowerSize[ i ];
            if ( d > r || vBlWorld.y < tw.z - 0.3 ) continue;
            float h = clamp( ( vBlWorld.y - tw.z ) / max( 0.5, tw.w - tw.z ), 0.0, 1.0 );
            float side = 1.0 - smoothstep( r * 0.55, r, d );
            float up = 1.0 - abs( vBlNormal.y ) * 0.6;
            blLight += blWash * side * up * ( 0.3 + 0.7 * exp( - h * 2.2 ) + 0.35 * smoothstep( 0.85, 1.0, h ) );
        }
    }
    totalEmissiveRadiance += blLight * diffuseColor.rgb;
}`)};let r=n.customProgramCacheKey.bind(n);n.customProgramCacheKey=()=>r()+`|bridge2`,n.needsUpdate=!0}}makePoints(e){let t=new Float32Array(e.length*3),n=new Float32Array(e.length*3),r=new Float32Array(e.length*3);e.forEach((e,i)=>{t.set([e.x,e.y,e.z],i*3),n.set([e.color[0]*this.lampGlow,e.color[1]*this.lampGlow,e.color[2]*this.lampGlow],i*3),r.set([e.size,e.blink,i*.6180339%1],i*3)});let i=new se;i.setAttribute(`position`,new xe(t,3)),i.setAttribute(`blColor`,new xe(n,3)),i.setAttribute(`blData`,new xe(r,3));let a=e=>{let t=new ce(i,new W({name:e?`BridgeLightsMirror`:`BridgeLights`,uniforms:this.pointUniforms,defines:e?{BL_MIRROR:``}:{},vertexShader:`
attribute vec3 blColor;
attribute vec3 blData;      // size, place in the blinking (-1 = steady), random
uniform float blScale;
uniform float blTime;
uniform float blOn;
uniform float blWater;
uniform float blReflect;
uniform float blViewH;
varying vec3 vColor;
varying float vSeed;
varying float vWidth;
varying vec2 vDepth;
varying float vStart;
varying float vLen;      // length of the reflection on screen (pixels)
void main() {
    vec4 mv = modelViewMatrix * vec4( position, 1.0 );
    float dist = max( - mv.z, 0.01 );
    float size = blData.x * blScale / dist;
    float on = smoothstep( blData.z * 0.5, blData.z * 0.5 + 0.2, blOn );
    if ( blData.y >= 0.0 ) on *= 0.15 + 0.85 * smoothstep( 0.55, 0.75, fract( blTime * 0.5 + blData.y ) );
    vSeed = blData.z;
    vWidth = 0.0;
    vDepth = vec2( 0.0 );
    vStart = 0.2;
    vLen = 1.0;
    #ifdef BL_MIRROR
        // the reflection: a soft column on the water that starts at the water line under the lamp and runs down
        // the picture (towards the eye), fading out. Its top is the water under the lamp (that also gives the
        // depth, a little nearer, so the water does not hide it but what stands in front does). It covers a stretch
        // of water from under the lamp towards the eye, longer for higher lamps; its length on the screen is that
        // stretch seen from here (short when looked at from low and near, it lies flat on the water).
        vec3 lamp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;
        vec3 under = vec3( lamp.x, blWater, lamp.z );
        vec2 toEye = cameraPosition.xz - under.xz;
        float across0 = max( length( toEye ), 1e-3 );
        float reach = min( min( lamp.y - blWater, 6.0 ) * ( 2.2 + 0.8 * fract( blData.z * 7.31 ) ), across0 * 0.85 );
        vec4 mw = viewMatrix * vec4( under, 1.0 );
        vec4 ct = projectionMatrix * mw;
        vec4 ce = projectionMatrix * viewMatrix * vec4( under + vec3( toEye.x, 0.0, toEye.y ) / across0 * reach, 1.0 );
        float wdist = max( - mw.z, 0.01 );
        // (the stretch seen from here came out too flat from afar: the length is taken as if it stood upright)
        float lengthPx = min( lamp.y - blWater, 6.0 ) * ( 2.2 + 0.8 * fract( blData.z * 7.31 ) ) * blScale / wdist;
        float shown = clamp( lengthPx, 4.0, 900.0 );
        vStart = min( 0.2, 10.0 / shown );     // the soft start under the lamp: a few pixels
        float widthPx = max( 5.0, blData.x * blScale / wdist * 3.6 );
        gl_Position = projectionMatrix * mw;
        vec2 top = gl_Position.xy / gl_Position.w;
        // the point is drawn around its centre: move it down by half its size so that its top is the water line
        gl_Position.y -= shown / blViewH * gl_Position.w;
        // each pixel of the column gets the depth of the water it lies on (depth is linear on the screen for a
        // plane), from the place under the lamp to the place on the water at the bottom end of the column; both
        // pulled 1 % towards the eye (that keeps them at the same place on the screen) so the water does not hide it
        vec3 ray = vec3( top.x / projectionMatrix[ 0 ][ 0 ], ( top.y - 2.0 * shown / blViewH ) / projectionMatrix[ 1 ][ 1 ], - 1.0 );
        vec3 rayWorld = transpose( mat3( viewMatrix ) ) * ray;
        vec4 nearTop = projectionMatrix * vec4( mw.xyz * 0.99, 1.0 );
        float depthTop = nearTop.z / nearTop.w, depthEnd = depthTop;
        if ( rayWorld.y < -1e-5 ) {
            vec3 end = cameraPosition + rayWorld * ( ( blWater - cameraPosition.y ) / rayWorld.y );
            vec4 nearEnd = projectionMatrix * vec4( ( viewMatrix * vec4( end, 1.0 ) ).xyz * 0.99, 1.0 );
            depthEnd = nearEnd.z / nearEnd.w;
        }
        vDepth = vec2( depthTop, depthEnd );
        vLen = shown;
        gl_PointSize = shown;
        vWidth = min( 0.5, widthPx / shown );
        vColor = blColor * on * blReflect * min( 1.0, size * size / 4.0 ) * ( blData.y >= 0.0 ? 0.35 : 1.0 );   // the red tower lights: fainter
    #else
        gl_Position = projectionMatrix * mv;
        float shown = clamp( size, 2.0, 48.0 );
        gl_PointSize = shown;
        float fade = size < 2.0 ? size * size / 4.0 : 1.0;      // never smaller than two pixels (it would flicker): fainter instead
        vColor = blColor * on * fade;
    #endif
}`,fragmentShader:`
uniform float blTime;
varying vec3 vColor;
varying float vSeed;
varying float vWidth;
varying vec2 vDepth;
varying float vStart;
varying float vLen;      // length of the reflection on screen (pixels)
// smooth 1D value noise, 0..1
float blHash( float n ) { return fract( sin( n * 127.1 ) * 43758.5453 ); }
float blNoise( float x ) {
    float i = floor( x ), f = fract( x );
    return mix( blHash( i ), blHash( i + 1.0 ), f * f * ( 3.0 - 2.0 * f ) );
}
void main() {
    vec2 q = gl_PointCoord - 0.5;
    #ifdef BL_MIRROR
        // y: 0 at the water line under the lamp, 1 at the far end towards the eye
        float y = clamp( gl_PointCoord.y, 0.0, 1.0 );     // (a hair outside 0..1 happens; pow of a negative would be NaN and blacken the picture through the bloom)
        gl_FragDepth = clamp( mix( vDepth.x, vDepth.y, y ) * 0.5 + 0.5, 0.0, 1.0 );
        // the waves: the reflection breaks into short bright dashes, one per ripple, each pushed sideways
        // by the slope of its ripple; nearer the eye (further down) the ripples look bigger, the dashes
        // wander further and more gaps open between them. All of it moves slowly with the waves.
        float yPx = y * vLen;
        float rip = yPx / ( 2.0 + 3.5 * y );                       // ripple number along the reflection
        float t = blTime;
        float sway = blNoise( rip * 0.35 + t * 0.5 + vSeed * 17.0 ) * 0.45 + blNoise( rip * 2.9 - t * 1.3 + vSeed * 5.0 ) * 0.55;
        float w = max( 1e-3, vWidth * ( 0.45 + 0.3 * y ) * ( 0.7 + 0.6 * blNoise( rip * 1.7 + t * 0.5 + vSeed * 3.0 ) ) );
        float reach = min( vWidth * ( 0.3 + 1.1 * y ), max( 0.5 - w, 0.0 ) );   // how far a dash may wander (stays inside the sprite)
        float dx = q.x - ( sway * 2.0 - 1.0 ) * reach;
        float across = exp( - dx * dx / ( w * w ) * 3.0 );
        // dash or gap: each ripple faces the lamp or not; fewer face it further down
        float face = blNoise( rip * 1.3 - t * 1.4 + vSeed * 29.0 );
        float dash = smoothstep( 0.12 + 0.3 * y, 0.32 + 0.3 * y, face );
        // inside a ripple: brightest at its crest, soft edges
        float crest = 0.55 + 0.45 * sin( fract( rip ) * 6.2832 );
        // soft start under the lamp (a solid glow there), then fading away downwards
        float along = smoothstep( 0.0, vStart, y ) * exp( - y * 2.2 ) * pow( max( 1.0 - y, 0.0 ), 1.2 );
        float near = 1.0 - smoothstep( 0.0, 0.12, y );                 // right under the lamp the water is not broken up yet
        float shimmer = mix( dash * crest * 1.5, 1.0, near );
        gl_FragColor = vec4( vColor * ( across * along * shimmer ), 1.0 );
    #else
        float d = length( q ) * 2.0;
        float a = max( 1.0 - d, 0.0 );
        gl_FragColor = vec4( vColor * ( a * a + 2.0 * pow( a, 8.0 ) ), 1.0 );
    #endif
}`,transparent:!0,depthWrite:!1,fog:!1,blending:2}));return t.name=e?`BridgeLightsMirror`:`BridgeLights`,t.frustumCulled=!1,t.renderOrder=10,t.raycast=()=>{},t.visible=!1,this.context.scene.add(t),t};this.points?.removeFromParent(),this.mirror?.removeFromParent(),this.points=a(!1),this.mirror=a(!0)}},Ln=class extends We{get typeName(){return`ContactShadows`}order=Ue.SSAO+1;length=.2;thickness=.12;strength=.4;on=!0;_effect;sun=new M;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`ContactShadows`,Rn,{attributes:e.EffectAttribute.DEPTH,blendFunction:e.BlendFunction.NORMAL,defines:new Map([[`CS_STEPS`,`24`]]),uniforms:new Map([[`csProjection`,new q(new z)],[`csProjectionInverse`,new q(new z)],[`csSun`,new q(new M(0,1,0))],[`csParams`,new q(new F(.2,.12,0,0))]])}),this._effect}updateView(e,t){if(!this._effect)return;let n=this._effect.uniforms;n.get(`csProjection`).value.copy(e.projectionMatrix),n.get(`csProjectionInverse`).value.copy(e.projectionMatrixInverse),n.get(`csSun`).value.copy(this.sun.copy(t).transformDirection(e.matrixWorldInverse));let r=e.isPerspectiveCamera;n.get(`csParams`).value.set(this.length,this.thickness,this.on&&r?this.strength:0,0)}},Rn=`
uniform mat4 csProjection;
uniform mat4 csProjectionInverse;
uniform vec3 csSun;     // view space, towards the sun
uniform vec4 csParams;  // length, thickness, strength, -

vec3 csViewPos( const in vec2 uv ) {
    float depth = readDepth( uv );
    float viewZ = getViewZ( depth );
    float clipW = csProjection[ 2 ][ 3 ] * viewZ + csProjection[ 3 ][ 3 ];
    vec4 clip = vec4( ( vec3( uv, depth ) - 0.5 ) * 2.0, 1.0 ) * clipW;
    return ( csProjectionInverse * clip ).xyz;
}

float csNoise( const in vec2 p ) {
    return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) );
}

void mainImage( const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor ) {
    outputColor = inputColor;
    if ( csParams.z <= 0.0 || depth >= 0.99999 ) return; // off, or sky

    vec3 P = csViewPos( uv );
    float dist = - P.z;
    // size of one pixel at this distance; too far away to show a shadow this short
    float px = dist * 2.0 / ( csProjection[ 1 ][ 1 ] * resolution.y );
    float len = csParams.x;
    if ( len < px * 3.0 ) return;

    // surface direction from the depth of the neighbours (the nearer neighbour on each axis, so edges stay clean)
    vec3 Pl = csViewPos( uv - vec2( texelSize.x, 0.0 ) ), Pr = csViewPos( uv + vec2( texelSize.x, 0.0 ) );
    vec3 Pd = csViewPos( uv - vec2( 0.0, texelSize.y ) ), Pu = csViewPos( uv + vec2( 0.0, texelSize.y ) );
    vec3 dx = abs( Pl.z - P.z ) < abs( Pr.z - P.z ) ? P - Pl : Pr - P;
    vec3 dy = abs( Pd.z - P.z ) < abs( Pu.z - P.z ) ? P - Pd : Pu - P;
    vec3 N = normalize( cross( dx, dy ) );
    float facing = dot( N, csSun );
    if ( facing <= 0.0 ) return; // faces away from the sun: already dark

    // walk towards the sun
    vec3 origin = P + N * px * 1.5;
    float jitter = csNoise( gl_FragCoord.xy );
    float hit = 0.0;
    for ( int i = 0; i < CS_STEPS; i ++ ) {
        float t = ( float( i ) + jitter ) / float( CS_STEPS );
        vec3 S = origin + csSun * ( t * len );
        vec4 c = csProjection * vec4( S, 1.0 );
        vec2 suv = c.xy / c.w * 0.5 + 0.5;
        if ( suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0 ) break;
        float inFront = getViewZ( readDepth( suv ) ) - S.z; // > 0: something on screen is in front of this point
        if ( inFront > px && inFront < csParams.y ) {
            hit = 1.0 - t * t * 0.5; // softer towards the end of the reach
            break;
        }
    }
    if ( hit <= 0.0 ) return;

    // not on top of what is already in shadow (baked ground shadows, the big sun shadow)
    float lum = dot( inputColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    float sunlit = smoothstep( 0.03, 0.15, lum );
    float fade = 1.0 - smoothstep( 0.5, 1.0, px * 3.0 / len ); // fades out with distance instead of popping
    float shadow = hit * csParams.z * smoothstep( 0.0, 0.2, facing ) * sunlit * fade;
    outputColor = vec4( inputColor.rgb * ( 1.0 - shadow ), inputColor.a );
}`,zn=class extends We{get typeName(){return`CloudShadows`}order=Ue.SSAO+2;coverage=.34;strength=.5;softness=.11;size=170;speed=1.2;direction=25;tint=new N(.9,.97,1.1);on=!0;_effect;offset=new M;lastTime=-1;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`CloudShadows`,Bn,{attributes:e.EffectAttribute.DEPTH,blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`clProjection`,new q(new z)],[`clProjectionInverse`,new q(new z)],[`clCameraWorld`,new q(new z)],[`clSun`,new q(new M(0,1,0))],[`clNoise`,new q(Vn(256))],[`clParams`,new q(new F(0,.3,.1,0))],[`clMove`,new q(new F(0,0,170,1))],[`clTint`,new q(new M(1,1,1))]])}),this._effect}updateView(e,t,n,r){if(!this._effect)return;let i=this.lastTime<0?0:Math.min(.25,Math.max(0,n-this.lastTime));this.lastTime=n;let a=this.direction*Math.PI/180;this.offset.x-=Math.cos(a)*this.speed*i,this.offset.z-=Math.sin(a)*this.speed*i;let o=this._effect.uniforms;o.get(`clProjection`).value.copy(e.projectionMatrix),o.get(`clProjectionInverse`).value.copy(e.projectionMatrixInverse),o.get(`clCameraWorld`).value.copy(e.matrixWorld),o.get(`clSun`).value.copy(t),o.get(`clParams`).value.set(this.on?this.strength:0,this.coverage,Math.max(.005,this.softness),r),o.get(`clMove`).value.set(this.offset.x,this.offset.z,this.size,0),o.get(`clTint`).value.set(this.tint.r,this.tint.g,this.tint.b)}},Bn=`
uniform mat4 clProjection;
uniform mat4 clProjectionInverse;
uniform mat4 clCameraWorld;
uniform vec3 clSun;       // world space, towards the sun
uniform sampler2D clNoise;
uniform vec4 clParams;    // strength, coverage, softness, fog density
uniform vec4 clMove;      // offset x, z, size, -
uniform vec3 clTint;

vec3 clViewPos( const in vec2 uv, const in float depth ) {
    float viewZ = getViewZ( depth );
    float clipW = clProjection[ 2 ][ 3 ] * viewZ + clProjection[ 3 ][ 3 ];
    vec4 clip = vec4( ( vec3( uv, depth ) - 0.5 ) * 2.0, 1.0 ) * clipW;
    return ( clProjectionInverse * clip ).xyz;
}

void mainImage( const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor ) {
    outputColor = inputColor;
    if ( clParams.x <= 0.0 || depth >= 0.99999 ) return; // off, or sky

    vec3 P = clViewPos( uv, depth );
    vec3 W = ( clCameraWorld * vec4( P, 1.0 ) ).xyz;
    // where the ray from this point towards the sun passes the cloud layer (the height of the layer only
    // shifts the whole pattern, so the ground level is used)
    vec2 g = W.xz - clSun.xz * ( W.y / max( clSun.y, 0.2 ) ) + clMove.xy;

    // two layers of the same pattern at different sizes; the smaller one moves a little faster and
    // sideways, so the shapes change slowly instead of only sliding along
    float big = texture2D( clNoise, g / clMove.z ).r;
    float small = texture2D( clNoise, ( g.yx + clMove.yx * 0.35 ) / ( clMove.z * 0.43 ) + 0.37 ).r;
    float n = big * 0.72 + small * 0.28;
    float edge = 1.0 - clParams.y;
    float cloud = smoothstep( edge - clParams.z, edge + clParams.z, n );
    if ( cloud <= 0.0 ) return;

    // places that are in shadow already only lose a little (they never had the sun)
    float lum = dot( inputColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    float sunlit = mix( 0.35, 1.0, smoothstep( 0.03, 0.22, lum ) );
    // behind the fog and far away there is nothing left to shade
    float dist = length( P );
    float fog = clParams.w * dist;
    float clear = exp( - fog * fog ) * ( 1.0 - smoothstep( 400.0, 800.0, dist ) );

    float shade = cloud * sunlit * clear;
    vec3 k = mix( vec3( 1.0 ), clTint * ( 1.0 - clParams.x ), shade );
    outputColor = vec4( inputColor.rgb * k, inputColor.a );
}`;function Vn(e){let t=49734321,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=new Float32Array(e*e),i=1;for(let t of[3,6,12,24,48]){let a=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=(s+1)%t,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*t,d=Math.floor(u),f=(d+1)%t,p=u-d;p=p*p*(3-2*p);let m=a[s*t+d]+(a[s*t+f]-a[s*t+d])*p,h=a[c*t+d]+(a[c*t+f]-a[c*t+d])*p;r[n*e+o]+=(m+(h-m)*l)*i}}i*=.5}let a=new Uint32Array(e*e);for(let e=0;e<a.length;e++)a[e]=e;a.sort((e,t)=>r[e]-r[t]);let o=new Uint8Array(e*e*4);for(let e=0;e<a.length;e++){let t=a[e]*4;o[t]=o[t+1]=o[t+2]=Math.round(e/(a.length-1)*255),o[t+3]=255}let s=new y(o,e,e,P,S);return s.name=`CloudShadowPattern`,s.wrapS=s.wrapT=B,s.magFilter=D,s.minFilter=R,s.generateMipmaps=!0,s.colorSpace=``,s.needsUpdate=!0,s}var Hn=class extends We{get typeName(){return`FilmGrade`}order=Ue.BrightnessContrast+5;contrast=.12;saturation=1.08;shadowTint=new N(.44,.5,.58);highlightTint=new N(.56,.51,.43);splitTone=0;vignette=.08;grain=.015;grainOn=!0;grainColour=.06;grainTint=new N(1,.9,.62);grainSize=1;grainRate=10;grainBlend=`screen`;grainLift=.05;on=!0;contrastExtra=0;saturationExtra=0;_effect;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`FilmGrade`,Un,{blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`fgParams`,new q(new F(0,1,0,0))],[`fgGrain`,new q(new F(0,0,0,1))],[`fgGrainTint`,new q(new M(1,1,1))],[`fgGrainLayer`,new q(new j(0,0))],[`fgShadow`,new q(new M(.5,.5,.5))],[`fgHighlight`,new q(new M(.5,.5,.5))]])}),this._effect}updateLook(e){if(!this._effect)return;let t=this._effect.uniforms,n=+!!this.on;t.get(`fgParams`).value.set(this.contrast*n+this.contrastExtra,1+(this.saturation-1)*n+this.saturationExtra,this.splitTone*n,this.vignette*n),t.get(`fgGrain`).value.set(this.grainOn?this.grain:0,e*this.grainRate%1e3,this.grainColour,Math.max(.5,this.grainSize));let r=this.grainTint,i=.2126*r.r+.7152*r.g+.0722*r.b||1;t.get(`fgGrainTint`).value.set(r.r/i,r.g/i,r.b/i);let a=this.grainBlend===`screen`?2:+(this.grainBlend===`add`);t.get(`fgGrainLayer`).value.set(this.grainOn?a:0,this.grainLift),t.get(`fgShadow`).value.set(this.shadowTint.r,this.shadowTint.g,this.shadowTint.b),t.get(`fgHighlight`).value.set(this.highlightTint.r,this.highlightTint.g,this.highlightTint.b)}},Un=`
uniform vec4 fgParams;   // contrast, saturation, split tone, vignette
uniform vec4 fgGrain;    // amount, time in patterns, colour share, size in pixels
uniform vec3 fgGrainTint;
uniform vec2 fgGrainLayer;   // blend (0 none, 1 add, 2 screen), strength
uniform vec3 fgShadow;
uniform vec3 fgHighlight;

float fgHash( vec2 p ) {
    vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
    p3 += dot( p3, p3.yzx + 33.33 );
    return fract( ( p3.x + p3.y ) * p3.z );
}

// soft noise between -1 and 1: random values at the corners of cells of the grain size, blended
float fgSoft( vec2 p, vec2 seed ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    float a = fgHash( i + seed ), b = fgHash( i + vec2( 1.0, 0.0 ) + seed );
    float c = fgHash( i + vec2( 0.0, 1.0 ) + seed ), d = fgHash( i + vec2( 1.0, 1.0 ) + seed );
    return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y ) * 2.0 - 1.0;
}

void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
    // work on the picture the way the eye sees it (display curve), not on light amounts
    vec3 c = pow( clamp( inputColor.rgb, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );

    c = mix( c, c * c * ( 3.0 - 2.0 * c ), fgParams.x );                 // contrast
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = mix( vec3( l ), c, fgParams.y );                                 // saturation
    float dark = ( 1.0 - l ) * ( 1.0 - l ), bright = l * l;
    c += ( ( fgShadow - 0.5 ) * dark + ( fgHighlight - 0.5 ) * bright ) * 2.0 * fgParams.z;

    vec2 q = ( uv - 0.5 ) * 2.0;
    c *= 1.0 - fgParams.w * smoothstep( 0.3, 1.0, dot( q, q ) * 0.5 );   // vignette

    // grain, following the light like light scattered in the air: fine soft grains, warm, strong where it is
    // lit, faint in the shadows, a slight sparkle at the top. Two patterns fade into each other over time
    // (divided by the length of the blend so the strength does not pulse).
    if ( fgGrain.x > 0.0 ) {
        vec2 px = uv * resolution / fgGrain.w;
        float frame = floor( fgGrain.y ), k = fgGrain.y - frame;
        k = k * k * ( 3.0 - 2.0 * k );
        vec2 sa = frame * vec2( 17.13, 31.71 ), sb = ( frame + 1.0 ) * vec2( 17.13, 31.71 );
        float g = ( fgSoft( px, sa ) * ( 1.0 - k ) + fgSoft( px, sb ) * k ) / sqrt( ( 1.0 - k ) * ( 1.0 - k ) + k * k );
        vec3 gc = vec3( fgSoft( px, sa + 11.1 ), fgSoft( px, sa + 23.7 ), fgSoft( px, sa + 41.9 ) ) * ( 1.0 - k )
                + vec3( fgSoft( px, sb + 11.1 ), fgSoft( px, sb + 23.7 ), fgSoft( px, sb + 41.9 ) ) * k;
        float lit = 0.3 + 0.9 * smoothstep( 0.04, 0.6, l );
        float top = 1.0 - smoothstep( 0.85, 1.0, l ) * 0.5;
        float sparkle = 1.0 + max( g, 0.0 ) * smoothstep( 0.5, 0.9, l ) * 0.6;
        // the light grains carry the warm tint, the dark ones stay grey (so dark grains do not turn blue)
        vec3 tinted = g > 0.0 ? g * fgGrainTint : vec3( g );
        c += ( tinted + gc * fgGrain.z ) * fgGrain.x * lit * top * sparkle;

        // the same grain as a warm light layer over the picture (0 .. strength), laid on by "add" or "screen"
        if ( fgGrainLayer.x > 0.5 ) {
            vec3 layer = clamp( 0.5 + 0.5 * g, 0.0, 1.0 ) * fgGrainLayer.y * fgGrainTint;
            c = fgGrainLayer.x > 1.5 ? 1.0 - ( 1.0 - clamp( c, 0.0, 1.0 ) ) * ( 1.0 - layer ) : c + layer;
        }
    }

    outputColor = vec4( pow( clamp( c, 0.0, 1.0 ), vec3( 2.2 ) ), inputColor.a );
}`,Wn=.25,Gn={x:-90,y:-66},Kn=26,qn=8,Jn=.04,Yn=class extends We{get typeName(){return`OutlineGlow`}order=Ue.BrightnessContrast+6;strokeWidth=3;strokeColor=new N(.24,.65,1);coreColor=new N(.78,.94,1);coreWidth=.4;glowRadius=18;glowColor=new N(.16,.53,1);glowStrength=2.2;meshes=[];amount=0;clip=null;occluders=[];_effect;mask=null;white=new I({color:0xffffff,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1});clipBelow=new ae(new M(0,1,0),0);clipAbove=new ae(new M(0,-1,0),0);whiteClipped=new I({color:0xffffff,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,clippingPlanes:[this.clipBelow,this.clipAbove]});depthOnly=new I({colorWrite:!1,side:2});whiteVisible=new I({color:0xffffff,depthTest:!0,depthWrite:!1,depthFunc:3,side:2,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});whiteVisibleClipped=this.whiteVisible.clone();onCreateEffect(){let e=i.POSTPROCESSING.MODULE;if(this._effect)return this._effect;let t=new e.Effect(`OutlineGlow`,Xn,{blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`olMask`,new q(null)],[`olTexel`,new q(new j(1,1))],[`olShape`,new q(new M(0,1.6,11))],[`olStroke`,new q(new M(1,1,1))],[`olCore`,new q(new F(1,1,1,.4))],[`olGlow`,new q(new F(.4,.7,1,.75))]])}),n=t.update?.bind(t);return t.update=(e,t,r)=>{n?.(e,t,r),this.drawMask(e,t)},this._effect=t,t}onDestroy(){this.mask?.dispose(),this.white.dispose(),this.whiteClipped.dispose(),this.depthOnly.dispose(),this.whiteVisible.dispose(),this.whiteVisibleClipped.dispose()}drawMask(e,t){let n=this._effect.uniforms,r=n.get(`olShape`).value,i=this.context,a=i?.mainCamera;if(this.amount<=.001||!this.meshes.length||!a){r.x=0;return}let o=t.width,s=t.height;this.mask&&this.mask.width===o&&this.mask.height===s||(this.mask?.dispose(),this.mask=new L(o,s,{samples:4,depthBuffer:!0}),this.mask.texture.name=`OutlineGlowMask`);let c={target:e.getRenderTarget(),autoClear:e.autoClear,alpha:e.getClearAlpha(),color:e.getClearColor(new N),localClipping:e.localClippingEnabled},l=this.occluders.length>0,u=l?this.whiteVisible:this.white;this.clip&&(this.clipBelow.constant=Number.isFinite(this.clip[0])?-this.clip[0]:1e9,this.clipAbove.constant=Number.isFinite(this.clip[1])?this.clip[1]:1e9,this.whiteVisibleClipped.clippingPlanes=this.whiteClipped.clippingPlanes,e.localClippingEnabled=!0,u=l?this.whiteVisibleClipped:this.whiteClipped),e.setRenderTarget(this.mask),e.setClearColor(0,0),e.autoClear=!1,e.clear(!0,l,!1);let d=(t,n)=>{for(let r of t){if(!r.visible||!r.parent)continue;let t=r.material,i=r.children;r.material=n,r.children=[];try{e.render(r,a)}finally{r.material=t,r.children=i}}};l&&d(this.occluders,this.depthOnly),d(this.meshes,u),e.setClearColor(c.color,c.alpha),e.autoClear=c.autoClear,e.localClippingEnabled=c.localClipping,e.setRenderTarget(c.target);let f=o/Math.max(1,i.renderer.domElement.clientWidth);n.get(`olMask`).value=this.mask.texture,n.get(`olTexel`).value.set(1/o,1/s),r.set(this.amount,this.strokeWidth*f,this.glowRadius*f),n.get(`olStroke`).value.set(this.strokeColor.r,this.strokeColor.g,this.strokeColor.b),n.get(`olCore`).value.set(this.coreColor.r,this.coreColor.g,this.coreColor.b,this.coreWidth),n.get(`olGlow`).value.set(this.glowColor.r,this.glowColor.g,this.glowColor.b,this.glowStrength)}},Xn=`
uniform sampler2D olMask;
uniform vec2 olTexel;
uniform vec3 olShape;    // amount, stroke width, glow radius (drawing-buffer pixels)
uniform vec3 olStroke;
uniform vec4 olCore;     // colour, share of the line width
uniform vec4 olGlow;     // colour, strength

void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
    if ( olShape.x <= 0.0 ) { outputColor = inputColor; return; }
    float inside = texture2D( olMask, uv ).a;
    float stroke = 0.0, core = 0.0, glow = 0.0;
    // 16 directions; the line looks at two distances inside its width, the glow at three further out
    for ( int i = 0; i < 16; i++ ) {
        float a = float( i ) * 0.3926991;
        vec2 d = vec2( cos( a ), sin( a ) ) * olTexel;
        stroke = max( stroke, texture2D( olMask, uv + d * olShape.y ).a );
        stroke = max( stroke, texture2D( olMask, uv + d * olShape.y * 0.5 ).a );
        core = max( core, texture2D( olMask, uv + d * olShape.y * olCore.a ).a );
        glow += texture2D( olMask, uv + d * olShape.z * 0.3 ).a * 0.5
              + texture2D( olMask, uv + d * olShape.z * 0.62 ).a * 0.32
              + texture2D( olMask, uv + d * olShape.z ).a * 0.18;
    }
    glow /= 16.0;
    float outside = 1.0 - inside;
    stroke *= outside;
    core *= outside;
    glow = glow * glow * ( 3.0 - 2.0 * glow ) * outside;

    // laid over the picture as the eye sees it (display curve), then back to light amounts
    vec3 c = pow( clamp( inputColor.rgb, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );
    c = clamp( c + olGlow.rgb * glow * olGlow.a * olShape.x, 0.0, 1.0 );   // glow: added light
    c = mix( c, olStroke, stroke * olShape.x );
    c = mix( c, olCore.rgb, core * olShape.x );                         // bright inner part of the line
    outputColor = vec4( pow( c, vec3( 2.2 ) ), inputColor.a );
}
`,Zn=class{ctx;outline;highlighted=null;hideLabelsWhenSelected=!0;labelsOn=!0;paused=!1;fadeSpeed=9;flySeconds=1.8;get hoveredFloor(){return this.overFloor?.name??null}get selectedFloor(){return this.selFloor?.name??null}selectFloor(e){this.selFloor=this.floorAt(e)}previewFloor(e){this.panelFloor=this.floorAt(e)}floorAt(e){let t=this.path[this.path.length-1];return e&&t?.floors.find(t=>t.name===e)||null}get atBuilding(){return this.path[this.path.length-1]?.spec.title??null}path=[];fresh=new Set;mainView=null;returning=!1;down=null;buildings=[];layer;svg;pointer=new j;pointerInside=!1;pointerMoved=!1;overLabel=null;overScene=null;overFloor=null;selFloor=null;panelFloor=null;raycaster=new O;tmp=new M;origin=new M;dir=new M;get names(){return this.buildings.map(e=>`${e.spec.title}: ${e.meshes.length} meshes`)}constructor(e,t,n){this.ctx=e,this.outline=n,this.layer=document.createElement(`div`),this.layer.className=`bl-layer`,this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:900;overflow:hidden;font:600 14px/1.2 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;user-select:none;`,this.svg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),this.svg.setAttribute(`width`,`100%`),this.svg.setAttribute(`height`,`100%`),this.svg.style.cssText=`position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 0 1.5px rgba(0,0,0,0.45));`,this.layer.appendChild(this.svg),document.body.appendChild(this.layer);for(let n of t){let t=[],r=new U,i=null;if(n.point){let t=e.scene.getObjectByName(n.point);if(!t){console.warn(`[BuildingLabels] spot not found:`,n.point);continue}t.updateWorldMatrix(!0,!1),i=t.getWorldPosition(new M)}else if(n.objects){let i=n.objects,a=e=>Array.isArray(i)?i.includes(e.name):i.test(e.name);e.scene.traverse(e=>{let n=e,r=!1;for(;n;n=n.parent)if(a(n)){r=!0;break}r&&e.isMesh&&t.push(e)});for(let e of t)r.expandByObject(e)}if(!i&&!t.length){console.warn(`[BuildingLabels] no objects found for`,n.title);continue}let a={spec:n,meshes:t,box:r,anchor:new M,heights:null,cols:0,rows:0,label:this.makeLabel(n),dot:this.makeDot(n),line:this.makeLine(),shot:this.findShot(n),parent:null,hasChildren:!1,floors:[],floorMeshes:[]};for(let e of n.floors??[]){let r=t.filter(t=>{for(let n=t;n;n=n.parent)if(e.objects.includes(n.name))return!0;return!1});r.length?(a.floors.push({name:e.name,meshes:r,clip:[-1/0,1/0]}),a.floorMeshes.push(...r)):console.warn(`[BuildingLabels] no objects found for`,n.title,e.name)}let o=a.floors.map(e=>$n(e.meshes[0]));if(a.floors.forEach((e,t)=>{e.clip=[t===0?-1/0:o[t]-Jn,t===a.floors.length-1?1/0:o[t+1]+Jn]}),i)a.anchor.copy(i);else{this.buildHeights(a);let[e,t]=n.anchor??[.5,.5],i=Qn(r.min.x,r.max.x,e),o=Qn(r.min.z,r.max.z,t);a.anchor.set(i,this.heightAt(a,i,o)??r.max.y,o)}a.label.addEventListener(`pointerenter`,()=>{this.overLabel=a}),a.label.addEventListener(`pointerleave`,()=>{this.overLabel===a&&(this.overLabel=null)}),a.label.addEventListener(`click`,()=>this.onClick(a)),a.label.addEventListener(`wheel`,t=>{t.preventDefault(),e.renderer.domElement.dispatchEvent(new WheelEvent(`wheel`,t))},{passive:!1}),this.buildings.push(a)}for(let e of this.buildings)e.spec.under&&(e.parent=this.buildings.find(t=>t.spec.title===e.spec.under)??null,e.parent?e.parent.hasChildren=!0:console.warn(`[BuildingLabels] label not found:`,e.spec.under));let r=e.renderer.domElement;r.addEventListener(`pointermove`,this.onMove),r.addEventListener(`pointerleave`,()=>{this.pointerInside=!1,this.overScene=null,this.overFloor=null}),r.addEventListener(`pointerdown`,e=>{this.down=!this.paused&&e.isPrimary&&e.button===0&&!e.altKey&&!e.ctrlKey?{x:e.clientX,y:e.clientY,id:e.pointerId}:null}),r.addEventListener(`pointerup`,e=>{let t=this.down;if(this.down=null,!t||e.pointerId!==t.id||e.button!==0||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=rt(e))return;this.setPointer(e);let n=this.pick(),r=this.path[this.path.length-1];if(r?.floors.length&&this.ctx.mainCamera){let e=n===r?this.pickFloor(r,this.ctx.mainCamera):null;if(e){this.selFloor=e;return}if(this.selFloor&&!(n?.spec.hover&&n!==r)){this.selFloor=null;return}}this.onClick(n?.spec.hover?n:null)})}findShot(e){if(!e.camera)return null;let t=this.ctx.scene.getObjectByName(e.camera);if(!t)return console.warn(`[BuildingLabels] camera not found:`,e.camera),null;let n=(t.userData?.components??[]).find(e=>e instanceof Qe);return n?n.exportedPose:(t.updateWorldMatrix(!0,!1),{pos:t.getWorldPosition(new M),quat:t.getWorldQuaternion(new K)})}onClick(e){let t=this.ctx.mainCamera?.getComponent?.(Qe);if(t&&!(this.returning&&t.locked)){if(e?.shot){if(this.path[this.path.length-1]===e)return;!this.path.length&&!(this.returning&&t.moving)&&(this.mainView=t.view);let n=[];for(let t=e;t;t=t.parent)n.unshift(t);this.fresh=new Set(n.filter(e=>!this.path.includes(e))),this.path=n,this.selFloor=this.panelFloor=null,this.returning=!1,t.flyTo(e.shot.pos,e.shot.quat,this.flySeconds)}else if(this.path.length){for(this.path.pop(),this.selFloor=this.panelFloor=null;this.path.length&&!this.path[this.path.length-1].shot;)this.path.pop();this.fresh.clear();let e=this.path[this.path.length-1];e?.shot?t.flyTo(e.shot.pos,e.shot.quat,this.flySeconds):this.mainView&&(this.returning=!0,t.flyTo(this.mainView.pos,this.mainView.quat,this.flySeconds,!0))}}}shown(e,t){return e.parent?this.path.includes(e.parent)&&!this.fresh.has(e.parent):!this.hideLabelsWhenSelected||this.path.length===0&&!(this.returning&&t)}setPointer(e){let t=this.ctx.renderer.domElement.getBoundingClientRect();this.pointer.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}onMove=e=>{this.setPointer(e),this.pointerInside=!0,this.pointerMoved=e.buttons===0,e.buttons!==0&&(this.overScene=null,this.overFloor=null)};update(e){let t=this.ctx.mainCamera;if(!t)return;let n=this.path[this.path.length-1];this.pointerMoved&&this.pointerInside&&!this.paused&&(this.pointerMoved=!1,this.overScene=this.pick(),this.overFloor=this.overScene&&this.overScene===n&&this.overScene.floors.length?this.pickFloor(this.overScene,t):null);let r=!!t.getComponent?.(Qe)?.moving;r||this.fresh.clear();let i=!this.labelsOn||this.paused;this.layer.classList.contains(`bl-hidden`)!==i&&(this.layer.classList.toggle(`bl-hidden`,i),i&&(this.overLabel=null));for(let e of this.buildings){let t=!this.shown(e,r);e.label.classList.contains(`bl-off`)!==t&&(e.label.classList.toggle(`bl-off`,t),e.dot.classList.toggle(`bl-off`,t),e.line.classList.toggle(`bl-off`,t),t&&this.overLabel===e&&(this.overLabel=null))}if(this.paused){this.overLabel=this.overScene=this.overFloor=null,this.pointerMoved=!0,this.highlighted=null,this.ctx.renderer.domElement.style.cursor=``,this.outline&&(this.outline.amount=0,this.outline.meshes=[]);return}let a=this.overLabel??this.overScene,o=a&&a.spec.hover?a:null,s=!!n?.floors.length&&(!o||o===n);s&&o===n||(this.overFloor=null);let c=s?this.overFloor??this.panelFloor??this.selFloor:null,l=s?c?.meshes??null:o?.meshes??null;if(this.highlighted=s?c?n.spec.title+` `+c.name:null:o?.spec.title??null,this.ctx.renderer.domElement.style.cursor=(s?this.overFloor:o)?`pointer`:``,this.outline){l&&this.outline.meshes!==l&&(this.outline.meshes.length&&this.outline.amount>.05&&(this.outline.amount=0),this.outline.meshes=l,this.outline.clip=c?.clip??null,this.outline.occluders=c?n.meshes:[]);let t=+!!l,r=1-Math.exp(-this.fadeSpeed*e);this.outline.amount+=(t-this.outline.amount)*r,!l&&this.outline.amount<.01&&(this.outline.amount=0,this.outline.meshes=[])}let u=this.ctx.renderer.domElement.getBoundingClientRect();for(let e of this.buildings){let n=this.tmp.copy(e.anchor).project(t),r=n.z>-1&&n.z<1&&Math.abs(n.x)<1.3&&Math.abs(n.y)<1.3,i=r?``:`none`;if(e.label.style.display=e.dot.style.display=i,e.line.style.display=i,!r)continue;let s=u.left+(n.x*.5+.5)*u.width,c=u.top+(-n.y*.5+.5)*u.height,l=e.label.offsetWidth,d=e.label.offsetHeight,[f,p]=e.spec.offset??[Gn.x,Gn.y],m=s+f,h=c+p,g=Math.max(qn,Math.min(m-l,u.right-qn-l)),_=Math.max(qn,h-d);e.label.style.transform=`translate(${Math.round(g)}px, ${Math.round(_)}px)`,e.dot.style.transform=`translate(${s-4.5}px, ${c-4.5}px)`;let v=g+l,y=_+d/2,b=Math.min(v+Kn,Math.max(v,s));e.line.setAttribute(`points`,`${v},${y} ${b},${y} ${s},${c}`);let x=!!e.parent&&e===this.path[this.path.length-1];e.label.classList.toggle(`bl-active`,e===o||x||!!e.spec.camera&&e===this.overLabel),e.label.style.zIndex=e===a?`2`:`1`}}pick(){let e=this.ctx.mainCamera;if(!e)return null;this.origin.setFromMatrixPosition(e.matrixWorld),this.dir.set(this.pointer.x,this.pointer.y,.5).unproject(e).sub(this.origin).normalize();let t=null,n=1/0;if(this.path.some(e=>e.hasChildren))return null;for(let e of this.buildings){if(!e.meshes.length||e.parent)continue;let r=this.hitBuilding(e,n);r<n&&(n=r,t=e)}return t}pickFloor(e,t){this.raycaster.setFromCamera(this.pointer,t),this.raycaster.layers.enableAll();let n=this.raycaster.intersectObjects(e.floorMeshes,!1)[0];return n?e.floors.find(e=>e.meshes.includes(n.object))??null:null}hitBuilding(e,t){let n=this.origin,r=this.dir,i=e.box,a=0,o=t;for(let e of[`x`,`y`,`z`]){let t=1/(r[e]||1e-9),s=(i.min[e]-n[e])*t,c=(i.max[e]-n[e])*t;if(s>c){let e=s;s=c,c=e}if(a=Math.max(a,s),o=Math.min(o,c),a>o)return 1/0}if(!e.heights)return a;let s=Wn*.5;for(let t=a;t<=o;t+=s){let i=n.x+r.x*t,a=n.y+r.y*t,o=n.z+r.z*t,s=this.heightAt(e,i,o);if(s!==null&&a<=s)return t}return 1/0}heightAt(e,t,n){if(!e.heights)return null;let r=Math.floor((t-e.box.min.x)/Wn),i=Math.floor((n-e.box.min.z)/Wn);if(r<0||i<0||r>=e.cols||i>=e.rows)return null;let a=e.heights[i*e.cols+r];return a>-1e8?a:null}buildHeights(e){let t=Math.max(1,Math.ceil((e.box.max.x-e.box.min.x)/Wn)),n=Math.max(1,Math.ceil((e.box.max.z-e.box.min.z)/Wn));if(t*n>4e6)return;let r=new Float32Array(t*n).fill(-1e9),i=new M,a=new M,o=new M,s=e.box.min.x,c=e.box.min.z;for(let l of e.meshes){let e=l.geometry,u=e.attributes.position;if(!u)continue;l.updateWorldMatrix(!0,!1);let d=e.index,f=d?d.count:u.count;for(let e=0;e+2<f;e+=3){let f=d?d.getX(e):e,p=d?d.getX(e+1):e+1,m=d?d.getX(e+2):e+2;i.fromBufferAttribute(u,f).applyMatrix4(l.matrixWorld),a.fromBufferAttribute(u,p).applyMatrix4(l.matrixWorld),o.fromBufferAttribute(u,m).applyMatrix4(l.matrixWorld);let h=Math.max(i.y,a.y,o.y),g=Math.max(0,Math.floor((Math.min(i.x,a.x,o.x)-s)/Wn)),_=Math.min(t-1,Math.floor((Math.max(i.x,a.x,o.x)-s)/Wn)),v=Math.max(0,Math.floor((Math.min(i.z,a.z,o.z)-c)/Wn)),y=Math.min(n-1,Math.floor((Math.max(i.z,a.z,o.z)-c)/Wn));for(let e=v;e<=y;e++)for(let n=g;n<=_;n++){let i=e*t+n;r[i]<h&&(r[i]=h)}}}e.heights=r,e.cols=t,e.rows=n}makeLabel(e){tr();let t=document.createElement(`div`);t.className=e.status===`warn`?`bl-label bl-label-warn`:`bl-label`;let n=document.createElement(`span`);if(n.textContent=e.title,t.appendChild(n),e.status===`ok`){let e=document.createElement(`span`);e.className=`bl-ok`,e.textContent=`정상`,t.appendChild(e)}else{let e=document.createElement(`span`);e.className=`bl-warn`,e.innerHTML=`<svg width="18" height="16" viewBox="0 0 18 16" aria-label="경고"><path d="M9 1.6 L16.9 15 H1.1 Z" fill="none" stroke="#e5383b" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 6 V10.2" stroke="#e5383b" stroke-width="1.7" stroke-linecap="round"/><circle cx="9" cy="12.6" r="1" fill="#e5383b"/></svg>`,t.appendChild(e)}return(e.hover||e.camera)&&(t.style.cursor=`pointer`),this.layer.appendChild(t),t}makeDot(e){let t=document.createElement(`div`);return t.className=e.status===`warn`?`bl-dot bl-dot-warn`:`bl-dot`,this.layer.appendChild(t),t}makeLine(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`polyline`);return e.setAttribute(`fill`,`none`),e.setAttribute(`stroke`,`rgba(255,255,255,0.92)`),e.setAttribute(`stroke-width`,`1.2`),e.setAttribute(`stroke-linejoin`,`round`),e.setAttribute(`class`,`bl-line`),this.svg.appendChild(e),e}};function Qn(e,t,n){return e+(t-e)*n}function $n(e){let t=e.geometry.attributes.position;e.updateWorldMatrix(!0,!1);let n=new M,r=new Float32Array(t.count);for(let i=0;i<t.count;i++)r[i]=n.fromBufferAttribute(t,i).applyMatrix4(e.matrixWorld).y;return r.sort(),r[Math.floor(r.length*.02)]??0}var er=!1;function tr(){if(er)return;er=!0;let e=document.createElement(`style`);e.textContent=`
.bl-label{position:absolute;left:0;top:0;touch-action:none;display:flex;align-items:center;gap:22px;padding:6px 8px 6px 12px;
  background:rgba(255,255,255,0.96);color:#1f2329;border-radius:6px;white-space:nowrap;pointer-events:auto;
  box-shadow:0 2px 10px rgba(0,0,0,0.22),0 0 0 1px rgba(0,0,0,0.06);transition:box-shadow .15s ease,opacity .35s ease;}
.bl-label.bl-active{box-shadow:0 2px 12px rgba(0,0,0,0.25),0 0 0 2px #2f6be0;}
.bl-layer{opacity:1;transition:opacity .35s ease;}
.bl-layer.bl-hidden{opacity:0;}
.bl-layer.bl-hidden .bl-label{pointer-events:none;}
.bl-dot,.bl-line{transition:opacity .35s ease;}
.bl-label.bl-off,.bl-dot.bl-off,.bl-line.bl-off{opacity:0;pointer-events:none;}
.bl-label-warn{gap:12px;padding-right:9px;}
/* Pretendard sits a little high in its line: 1.3 px more room above than below puts the letters in the middle */
.bl-ok{display:inline-block;padding:3.3px 9px 0.7px;border-radius:999px;background:#1fa64c;color:#fff;font-size:11px;font-weight:700;line-height:1.35;}
.bl-ok.bl-idle{background:#4a5160;}
.bl-warn{display:inline-flex;align-items:center;}
.bl-dot{position:absolute;left:0;top:0;width:9px;height:9px;box-sizing:border-box;border-radius:50%;
  background:#fff;border:2px solid #3b7ee8;box-shadow:0 0 3px rgba(0,0,0,0.4);}
.bl-dot-warn{border-color:#e5383b;}
`,document.head.appendChild(e)}var nr={w:1600,h:855},rr=(e,t,n,r)=>[{label:`현재 유효전력`,value:e,unit:`kW`},{label:`일간 전력사용량`,value:t,unit:`kWh`},{label:`현재 역률`,value:n,unit:`%`},{label:`전일 동시간 대비 유효전력`,value:r,unit:`%`}],ir={"":{title:`사무동 운영 현황`,floor:!1,status:{ok:98,late:0,lost:0},cards:rr(`106.4`,`870.5`,`91.2`,`-4.8`),max:120,act:{night:12,day:108,up:[7.3,9],down:[18,19.6],wobble:5},ai:{night:15,day:100,up:[7.6,9.3],down:[17.8,19.3],wobble:2.5,seed:1},prev:{night:10,day:94,up:[7.9,9.7],down:[17.4,19],wobble:4,seed:2},eventsTitle:`층별 이벤트 발생 빈도`,events:[{name:`1층`,count:105},{name:`2층`,count:77},{name:`3층`,count:73},{name:`4층`,count:43},{name:`사무동(공용)`,count:16}]},"1층":{title:`사무동 1층 운영 현황`,floor:!0,status:{ok:33,late:0,lost:0},cards:rr(`31.6`,`421.6`,`91.6`,`-3.9`),max:36,act:{night:18,day:33.5,up:[8,9.2],down:[23,24],dip:10,wobble:.6},ai:{night:9,day:9.5,up:[8,9],down:[20,21],bumps:[{at:12.2,h:8,w:.35},{at:16.4,h:7,w:.3}],wobble:.8,seed:1},prev:{night:16,day:31,late:12,up:[8.2,9.4],down:[20.5,22.5],dip:6,wobble:.8,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`기계팀 M…`,count:23},{name:`지하실 M…`,count:20},{name:`보안동 M…`,count:17},{name:`1층(총합)`,count:17},{name:`매점 냉장…`,count:6},{name:`기타`,count:22}]},"2층":{title:`사무동 2층 운영 현황`,floor:!0,status:{ok:26,late:0,lost:0},cards:rr(`31.0`,`318.6`,`91.8`,`+2.6`),max:36,act:{night:4.5,day:31.5,up:[8.2,9.2],down:[18.4,19.4],lunch:3,wobble:.5},ai:{night:2.5,day:6,up:[8,9],down:[18,19],bumps:[{at:12.8,h:22,w:.35},{at:13.6,h:18,w:.35}],wobble:.6,seed:1},prev:{night:3,day:30,up:[8.6,9.8],down:[17.6,19.8],lunch:2,wobble:.8,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`총무부 M…`,count:24},{name:`강당 MAIN`,count:24},{name:`2층(총합)`,count:13},{name:`CATV증…`,count:7},{name:`출렬표시…`,count:6},{name:`기타`,count:3}]},"3층":{title:`사무동 3층 운영 현황`,floor:!0,status:{ok:22,late:0,lost:0},cards:rr(`27.4`,`295.8`,`91.2`,`+0.4`),max:32,act:{night:1.8,day:29,up:[7.6,8.8],down:[18.4,19.4],lunch:3.5,wobble:.5},ai:{night:2,day:5,up:[8,9],down:[18,19],bumps:[{at:13.6,h:22,w:.45},{at:16.9,h:12,w:.35}],wobble:.6,seed:1},prev:{night:1.2,day:24,up:[8,9.6],down:[17.8,19.6],lunch:4,wobble:1,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`전기팀 M…`,count:24},{name:`4층 분전반`,count:23},{name:`3층(총합)`,count:14},{name:`PSDM실…`,count:5},{name:`계단 센서등`,count:4},{name:`기타`,count:3}]},"4층":{title:`사무동 4층 운영 현황`,floor:!0,status:{ok:17,late:0,lost:0},cards:rr(`16.8`,`166.9`,`90.9`,`+3.4`),max:20,act:{night:2.6,day:16.6,up:[7.8,9],down:[18.3,19.3],wobble:.35},ai:{night:2,day:13.5,up:[8,9.5],down:[17.8,19],lunch:2,bumps:[{at:16.6,h:3,w:.5}],wobble:.5,seed:1},prev:{night:1.6,day:15,up:[8.2,9.8],down:[17.6,19.2],wobble:.6,seed:3},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`L-4A`,count:23},{name:`4층(총합)`,count:19},{name:`예비실 및…`,count:1}]}},ar=[{name:`1F`,floor:`1층`,pf:`91.4%`,kw:`35.6kW`},{name:`2F`,floor:`2층`,pf:`91.9%`,kw:`31.6kW`},{name:`3F`,floor:`3층`,pf:`91.1%`,kw:`29.9kW`},{name:`4F`,floor:`4층`,pf:`89.8%`,kw:`18.2kW`}],or=[`#1f3f7a`,`#2f6be0`,`#5b8ff0`,`#9dbcf3`,`#d3e0f6`],sr=[{name:`가스터빈 GT-01`,label:`안전도`,value:`-%`,on:!0},{name:`가스터빈 GT-02`,label:`안전도`,value:`-%`,on:!1}],cr=`#b4bac4`,lr={ok:392,late:0,lost:0,alarms:2,dept:`개발본부`,user:`백용호님`},Y={x0:24,x1:244,y0:12,y1:118},ur=1800,dr=1100,fr=450,pr=120,mr=class{top;legend;left;right;view;column;plant;plantButton;office=!1;plantOn=!1;plantAt=`outside`;collapsed=!1;floor=null;shown=null;onFloorClick=null;onFloorHover=null;onBack=null;onEnterPlant=null;onLeavePlant=null;raf=0;lastClock=``;constructor(){Dr(),this.top=this.panel(`hud-top`,xr()),this.legend=this.panel(`hud-legend`,Sr()),this.left=this.panel(`hud-floors hud-slide-left`,Cr()),this.right=this.panel(`hud-office hud-slide-right`,`<button class="hud-tab" title="패널 접기/펴기"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M2 1 L6.5 6 L2 11" fill="none" stroke="#6b7280" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="hud-view"></div>`),this.view=this.right.querySelector(`.hud-view`),this.column=document.createElement(`div`),this.column.className=`hud-col`,this.plant=this.panel(`hud-plant hud-slide-left`,wr()),this.plantButton=this.plant.querySelector(`.hud-enter`),this.plantButton.addEventListener(`click`,()=>{this.plantAt===`outside`?this.onEnterPlant?.():this.plantAt===`inside`&&this.onLeavePlant?.()});let e=document.createElement(`div`);e.className=`hud-slot`,e.append(this.left,this.plant),this.column.append(e,this.legend),document.body.appendChild(this.column),this.right.querySelector(`.hud-tab`).addEventListener(`click`,()=>{this.collapsed=!this.collapsed,this.right.classList.toggle(`hud-collapsed`,this.collapsed),this.collapsed||this.animate(fr)});for(let e of Array.from(this.left.querySelectorAll(`.hud-floor`))){let t=e.dataset.floor;e.addEventListener(`click`,()=>this.onFloorClick?.(t)),e.addEventListener(`pointerenter`,()=>this.onFloorHover?.(t)),e.addEventListener(`pointerleave`,()=>this.onFloorHover?.(null))}let t=()=>{let e=Math.max(.7,Math.min(1.5,Math.min(innerWidth/nr.w,innerHeight/nr.h)));for(let t of[this.top,this.column,this.right])t.style.zoom=String(e)};t(),addEventListener(`resize`,t),this.render(ir[``],0),this.tickClock(),setInterval(()=>this.tickClock(),1e3)}setOffice(e){e!==this.office&&(this.office=e,this.left.classList.toggle(`hud-in`,e),this.right.classList.toggle(`hud-in`,e),e&&(this.collapsed=!1,this.right.classList.remove(`hud-collapsed`),this.render(this.currentView(),fr)))}setPlant(e){e!==this.plantOn&&(this.plantOn=e,this.plant.classList.toggle(`hud-in`,e))}setPlantPlace(e){e!==this.plantAt&&(this.plantAt=e,this.plantButton.disabled=e===`busy`,e!==`busy`&&(this.plantButton.textContent=e===`inside`?`외부로 나가기`:`내부 진입`))}setFloor(e){if(e===this.floor)return;this.floor=e;for(let t of Array.from(this.left.querySelectorAll(`.hud-floor`)))t.classList.toggle(`hud-sel`,t.dataset.floor===e);let t=this.currentView();t!==this.shown&&this.render(t,this.office?pr:0,this.office)}currentView(){return this.floor&&ir[this.floor]||ir[``]}panel(e,t){let n=document.createElement(`div`);return n.className=`hud `+e,n.innerHTML=t,n.addEventListener(`wheel`,e=>e.stopPropagation(),{passive:!0}),document.body.appendChild(n),n}rangeText(){let e=new Date,t=new Date(e.getTime()-5184e5);return`${X(t.getMonth()+1)}-${X(t.getDate())} 00:00 ~ ${X(e.getMonth()+1)}-${X(e.getDate())} ${X(e.getHours())}:${X(e.getMinutes())}`}tickClock(){let e=new Date,t=`${e.getFullYear()}년 ${e.getMonth()+1}월 ${e.getDate()}일 ${`일월화수목금토`[e.getDay()]}요일 ${X(e.getHours())}:${X(e.getMinutes())}`;if(t===this.lastClock)return;this.lastClock=t,this.top.querySelector(`.hud-clock`).textContent=t;let n=this.view.querySelector(`.hud-range`);n&&(n.textContent=this.rangeText())}render(e,t,n=!1){this.shown=e,this.view.innerHTML=Tr(e),this.view.querySelector(`.hud-range`).textContent=this.rangeText(),this.view.querySelector(`.hud-detail`).addEventListener(`click`,()=>console.log(`[HUD] 상세 분석`,e.title)),this.view.querySelector(`.hud-back`)?.addEventListener(`click`,()=>this.onBack?.()),this.fillChart(e),n&&(this.view.classList.remove(`hud-swap`),this.view.offsetWidth,this.view.classList.add(`hud-swap`)),this.animate(t)}fillChart(e){let t=new Date,n=t.getHours()+t.getMinutes()/60,r=this.view.querySelector(`.hud-chart`),i=gr(e.act),a=gr(e.ai),o=gr(e.prev),s=t=>vr(t,e.max),c=(e,t)=>{let n=[];for(let r=0;r<=t+1e-6;r+=.25)n.push(`${_r(r).toFixed(1)},${s(e(r)).toFixed(1)}`);return t%.25&&n.push(`${_r(t).toFixed(1)},${s(e(t)).toFixed(1)}`),n},l=c(i,n);r.querySelector(`.hud-l-act`).setAttribute(`points`,l.join(` `)),r.querySelector(`.hud-l-area`).setAttribute(`points`,`${_r(0)},${Y.y1} ${l.join(` `)} ${_r(n).toFixed(1)},${Y.y1}`),r.querySelector(`.hud-l-ai`).setAttribute(`points`,c(a,24).join(` `)),r.querySelector(`.hud-l-prev`).setAttribute(`points`,c(o,24).join(` `));let u=r.querySelector(`.hud-future`);u&&(u.setAttribute(`x`,_r(n).toFixed(1)),u.setAttribute(`width`,(_r(24)-_r(n)).toFixed(1)));let d=Math.floor(n),f=_r(n),p=s(i(n)),m=r.querySelector(`.hud-marker`);m.querySelector(`line`).setAttribute(`x1`,f.toFixed(1)),m.querySelector(`line`).setAttribute(`x2`,f.toFixed(1));let h=m.querySelector(`circle`);h.setAttribute(`cx`,f.toFixed(1)),h.setAttribute(`cy`,p.toFixed(1));let g=m.querySelector(`.hud-tip`),_=f+6+66>Y.x1+4?f-6-66:f+6;g.setAttribute(`transform`,`translate(${_.toFixed(1)}, ${Math.max(Y.y0,Math.min(Y.y1-34,p+4)).toFixed(1)})`),g.querySelector(`.hud-tip-time`).textContent=`${X(d)}:00`,g.querySelector(`.hud-tip-val`).textContent=i(d).toFixed(1),m.__x=f}animate(e){cancelAnimationFrame(this.raf);let t=this.view.querySelector(`.hud-chart`),n=t.querySelector(`.hud-clip rect`),r=t.querySelector(`.hud-marker`),i=Array.from(this.view.querySelectorAll(`.hud-arc`)),a=r.__x??Y.x1,o=Y.x1-Y.x0+8;n.setAttribute(`width`,`0`),r.classList.remove(`hud-on`);let s=i.length?Number(i[0].dataset.full):0,c=e=>{for(let t of i){let n=Number(t.dataset.start),r=Number(t.dataset.len);t.setAttribute(`stroke-dasharray`,`${Math.max(0,Math.min(r,e*s-n)).toFixed(2)} ${s.toFixed(2)}`)}};c(0);let l=performance.now()+e,u=e=>{let t=Math.max(0,Math.min(1,(e-l)/ur)),i=1-(1-t)**3;n.setAttribute(`width`,(o*i).toFixed(1)),Y.x0-4+o*i>=a&&r.classList.add(`hud-on`);let s=Math.max(0,Math.min(1,(e-l)/dr));c(1-(1-s)**3),(t<1||s<1)&&(this.raf=requestAnimationFrame(u))};this.raf=requestAnimationFrame(u)}};function hr(e,t,n){let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)}function gr(e){let t=e.late??e.night,n=e.seed??0,r=e.wobble??0;return i=>{let a=e.night+(e.day-e.night)*hr(i,e.up[0],e.up[1])-(e.day-t)*hr(i,e.down[0],e.down[1]);e.lunch&&(a-=e.lunch*Math.exp(-(((i-12.6)/.45)**2))),e.dip&&(a-=e.dip*Math.exp(-(((i-7.4)/.35)**2)));for(let t of e.bumps??[])a+=t.h*Math.exp(-(((i-t.at)/t.w)**2));return a+=r*(.6*Math.sin(i*2.1+n)+.4*Math.sin(i*5.3+n*2)),Math.max(0,a)}}function _r(e){return Y.x0+(Y.x1-Y.x0)*(e/24)}function vr(e,t){return Y.y1-(Y.y1-Y.y0)*Math.max(0,Math.min(1,e/t))}function X(e){return String(e).padStart(2,`0`)}function yr(e){let t=e===`ok`?`#22a44a`:e===`late`?`#e3a400`:`#e5383b`,n=e===`late`?2:4,r=``;for(let e=0;e<4;e++){let i=3+e*2.5;r+=`<rect x="${1+e*3.2}" y="${12-i}" width="2" height="${i}" rx="0.4" fill="${e<n?t:`#d3d7de`}"/>`}let i=e===`lost`?`<path d="M1 1.5 L13.5 12" stroke="${t}" stroke-width="1.4" stroke-linecap="round"/>`:``;return`<svg class="hud-sig" width="15" height="13" viewBox="0 0 15 13">${r}${i}</svg>`}function br(e){return`<span class="hud-st">${yr(`ok`)}정상 <b>${e.ok}</b></span><span class="hud-st">${yr(`late`)}지연 <b>${e.late}</b></span><span class="hud-st">${yr(`lost`)}끊김 <b>${e.lost}</b></span>`}function xr(){return`<span class="hud-clock"></span>
<span class="hud-top-status"><span class="hud-muted">데이터 수신상태</span>${br(lr)}</span>
<span class="hud-bell" title="알림"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2b2f36" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg><i>${lr.alarms}</i></span>
<span class="hud-user"><span class="hud-muted">${lr.dept}</span> <b>${lr.user}</b></span>`}function Sr(){let e=(e,t)=>`<span class="hud-lv"><i style="background:${e}"></i>${t}</span>`,t=(e,t)=>`<span class="hud-lv"><i class="hud-lv-sig">${yr(e)}</i>${t}</span>`;return`<div class="hud-h">이벤트 위험등급</div>
<div class="hud-lv-row">${e(`#22a44a`,`정상`)}${e(`#e3b400`,`주의`)}${e(`#ef4048`,`이상`)}</div>
<div class="hud-h">데이터 수신상태</div>
<div class="hud-lv-row">${t(`ok`,`정상`)}${t(`late`,`지연`)}${t(`lost`,`끊김`)}</div>`}function Cr(){return`<div class="hud-h">사무동 운영 현황</div><div class="hud-plate">${ar.map(e=>`<div class="hud-floor" data-floor="${e.floor}"><span class="hud-fl">${e.name}</span>
<span class="hud-fl-k">역률<br>유효전력</span><span class="hud-fl-v">${e.pf}<br>${e.kw}</span></div>`).join(``)}</div>`}function wr(){return`<div class="hud-h">발전동 운영 현황</div><div class="hud-plate">${sr.map(e=>`<div class="hud-gt${e.on?``:` hud-off`}"><span class="hud-gt-n">${e.name}</span>
<span class="hud-gt-k">${e.label}</span><span class="hud-gt-v">${e.value}</span></div>`).join(``)}</div><button class="hud-enter">내부 진입</button>`}function Tr(e){let t=e.cards.map(e=>`<div class="hud-card"><div class="hud-card-k">${e.label}</div><div class="hud-card-v">${e.value}<small>${e.unit}</small></div></div>`).join(``),n=e.events.reduce((e,t)=>e+t.count,0),r=(e,t)=>e.name===`기타`?cr:or[Math.min(t,or.length-1)],i=2*Math.PI*30,a=e.events.length>1?1.6:0,o=0,s=``;e.events.forEach((e,t)=>{let c=e.count/n*i;s+=`<circle class="hud-arc" data-start="${o.toFixed(2)}" data-len="${Math.max(0,c-a).toFixed(2)}" data-full="${i.toFixed(2)}" cx="40" cy="40" r="30" fill="none" stroke="${r(e,t)}" stroke-width="9" stroke-dasharray="0 ${i.toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}" transform="rotate(-90 40 40)"/>`,o+=c});let c=e.events.map((e,t)=>`<div class="hud-ev"><i style="background:${r(e,t)}"></i><span class="hud-ev-n" title="${e.name}">${e.name}</span><b>${e.count}건</b><span class="hud-ev-p">${(e.count/n*100).toFixed(1)}%</span></div>`).join(``),l=[0,1,2,3,4].map(t=>e.max*t/4).map(t=>`<line x1="${Y.x0}" x2="${Y.x1}" y1="${vr(t,e.max)}" y2="${vr(t,e.max)}" stroke="#e6e9ef" stroke-width="0.6"/><text x="${Y.x0-4}" y="${vr(t,e.max)+2}" text-anchor="end">${Math.round(t)}</text>`).join(``),u=[0,8,16,24].map(e=>`<text x="${_r(e)}" y="${Y.y1+11}" text-anchor="middle">${X(e)}:00</text>`).join(``),d=e.floor?`<button class="hud-back" title="사무동 전체"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M6 1 L1.5 6 L6 11" fill="none" stroke="#374151" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:``,f=e.floor?`<rect class="hud-future" y="${Y.y0}" height="${Y.y1-Y.y0}" fill="#dbe8fb" fill-opacity="0.6"/>`:``;return`<div class="hud-title">${d}<span>${e.title}</span></div>
<div class="hud-plate">
  <div class="hud-status">${br(e.status)}</div>
  <div class="hud-sec"><div class="hud-sec-h">주요 운영 현황</div><div class="hud-cards">${t}</div></div>
  <div class="hud-sec"><div class="hud-sec-h">시간대별 전력사용량</div>
    <div class="hud-chart-box">
      <svg class="hud-chart" viewBox="0 0 250 150" width="100%">
        <defs>
          <clipPath id="hud-clip" class="hud-clip"><rect x="${Y.x0-4}" y="0" width="0" height="150"/></clipPath>
          <linearGradient id="hud-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2cf" stop-opacity="0.55"/><stop offset="1" stop-color="#c9d4e4" stop-opacity="0.12"/></linearGradient>
        </defs>
        <text x="${Y.x0-4}" y="7" text-anchor="start" class="hud-unit">kWh</text>
        ${l}${u}
        <g clip-path="url(#hud-clip)">
          ${f}
          <polygon class="hud-l-area" fill="url(#hud-area)"/>
          <polyline class="hud-l-prev" fill="none" stroke="#8fb0e6" stroke-width="1" stroke-dasharray="1.2 1.8"/>
          <polyline class="hud-l-ai" fill="none" stroke="#2f6be0" stroke-width="1.2" stroke-dasharray="4 2.5"/>
          <polyline class="hud-l-act" fill="none" stroke="#1f3f7a" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
        <g class="hud-marker">
          <line y1="${Y.y0}" y2="${Y.y1}" stroke="#1f2329" stroke-width="0.8" stroke-dasharray="2 2"/>
          <circle r="2.4" fill="#1f3f7a" stroke="#fff" stroke-width="1"/>
          <g class="hud-tip">
            <rect width="66" height="32" rx="3" fill="#fff" stroke="#d6dbe3" stroke-width="0.6"/>
            <text x="5" y="10.5" class="hud-tip-k">현재</text><text x="61" y="10.5" text-anchor="end" class="hud-tip-time hud-tip-k"></text>
            <circle cx="7.5" cy="22" r="1.8" fill="#1f3f7a"/>
            <text x="12" y="25.5" class="hud-tip-v"><tspan class="hud-tip-val"></tspan><tspan class="hud-tip-u" dx="2">kWh</tspan></text>
          </g>
        </g>
      </svg>
      <div class="hud-note">단위: kWh · 집계 구간: 1시간</div>
      <div class="hud-keys"><span><i class="k-act"></i>실측 전력사용량</span><span><i class="k-ai"></i>AI 예측 전력사용량</span><span><i class="k-prev"></i>전일 동시간대</span></div>
    </div>
  </div>
  <div class="hud-sec"><div class="hud-sec-h hud-sec-h2">${e.eventsTitle}<span class="hud-range"></span></div>
    <div class="hud-donut-box">
      <div class="hud-donut"><svg viewBox="0 0 80 80" width="88" height="88"><circle cx="40" cy="40" r="30" fill="none" stroke="#eef1f5" stroke-width="9"/>${s}</svg><div class="hud-donut-c"><span>합계</span><b>${n}<small>건</small></b></div></div>
      <div class="hud-evs">${c}</div>
    </div>
  </div>
  <div class="hud-fill"></div>
  <button class="hud-detail">상세 분석</button>
</div>`}var Er=!1;function Dr(){if(Er)return;Er=!0;let e=document.createElement(`style`);e.textContent=`
.hud{position:fixed;z-index:950;touch-action:none;box-sizing:border-box;color:#1f2329;user-select:none;
  font:500 12px/1.3 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;}
.hud *{box-sizing:border-box;}
.hud b{font-weight:700;}
.hud-muted{color:#6b7280;font-size:11.5px;}
.hud-sig{flex:none;}
.hud-st{display:inline-flex;align-items:center;gap:4px;color:#2f343b;font-size:12px;}
.hud-st b{font-weight:600;}

/* top status bar */
.hud-top{top:6px;right:6px;min-width:662px;height:56px;display:flex;align-items:center;gap:16px;padding:0 20px;white-space:nowrap;
  background:rgba(255,255,255,0.93);border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,0.16);}
.hud-clock{font-size:15px;font-weight:500;color:#1f2329;white-space:nowrap;}
.hud-top-status{display:inline-flex;align-items:center;gap:9px;margin-left:auto;padding:6px 10px;border-radius:6px;background:#f2f4f7;white-space:nowrap;}
.hud-bell{position:relative;display:inline-flex;margin-left:6px;cursor:pointer;}
.hud-bell i{position:absolute;top:-6px;right:-7px;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:#f0a020;color:#fff;
  font:700 9px/14px 'Pretendard',system-ui,sans-serif;text-align:center;font-style:normal;}
.hud-user{white-space:nowrap;font-size:12px;}
.hud-user b{font-size:13px;margin-left:3px;}
.hud-top .hud-st,.hud-top .hud-muted{font-size:11px;}

/* legend, bottom left */
.hud-col{position:fixed;left:6px;bottom:6px;width:232px;z-index:950;display:flex;flex-direction:column;gap:8px;pointer-events:none;}
.hud-slot{display:grid;align-items:end;}
.hud-slot > .hud{grid-area:1/1;}
.hud-col > .hud,.hud-slot > .hud{position:relative;left:auto;right:auto;top:auto;bottom:auto;width:100%;}
.hud-legend{pointer-events:auto;padding:14px 16px 12px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-legend .hud-h{font-size:14px;font-weight:600;margin:0 0 10px;}
.hud-legend .hud-h + .hud-lv-row{margin-bottom:18px;}
.hud-legend .hud-lv-row:last-child{margin-bottom:0;}
.hud-lv-row{display:flex;gap:14px;}
.hud-lv{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#2f343b;}
.hud-lv i{width:20px;height:20px;border-radius:50%;border:4px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.22);}
.hud-lv i.hud-lv-sig{display:inline-flex;align-items:center;justify-content:center;background:#fff;border:0;width:22px;height:22px;}

/* slide in and out */
.hud-slide-left,.hud-slide-right{transition:transform .55s cubic-bezier(.22,.8,.26,1),opacity .4s ease;opacity:0;pointer-events:none;}
.hud-slide-left{transform:translateX(calc(-100% - 20px));}
.hud-slide-right{transform:translateX(calc(100% + 20px));}
.hud-slide-left.hud-in,.hud-slide-right.hud-in{transform:none;opacity:1;pointer-events:auto;}
.hud-slide-right.hud-in{transition-delay:.05s;}
.hud-slide-right.hud-in.hud-collapsed{transform:translateX(100%);}

/* floor values, left */
.hud-floors{padding:12px 10px 10px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-floors .hud-h{font-size:14px;font-weight:600;margin:2px 6px 10px;}
.hud-floors .hud-plate{display:flex;flex-direction:column;gap:8px;padding:8px;background:rgba(255,255,255,0.55);border-radius:6px;}
.hud-floor{display:flex;align-items:center;gap:10px;padding:8px 10px;background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.06);
  border:1px solid transparent;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-floor:hover{border-color:#bcd3f5;}
.hud-floor.hud-sel{background:#eef4fd;border-color:#3b7ee8;}
.hud-fl{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid #c9ced6;border-radius:4px;font-weight:700;font-size:13px;background:#fff;}
.hud-floor.hud-sel .hud-fl{border-color:#3b7ee8;color:#1c5fd0;}
.hud-fl-k{font-size:11.5px;color:#4b5563;line-height:1.5;}
.hud-fl-v{margin-left:auto;text-align:right;font-size:12.5px;font-weight:600;line-height:1.5;}

/* power plant, left */
.hud-plant{padding:12px 10px 10px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-plant .hud-h{font-size:14px;font-weight:600;margin:2px 6px 10px;}
.hud-plant .hud-plate{display:flex;flex-direction:column;gap:8px;padding:8px;background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.06);}
.hud-gt{display:flex;align-items:center;gap:8px;padding:8px;background:#f1f3f6;border-radius:5px;white-space:nowrap;}
.hud-gt-n{padding:5px 8px;border:1px solid #c9ced6;border-radius:4px;background:#fff;font-size:12px;font-weight:700;}
.hud-gt-k{margin-left:auto;font-size:11.5px;color:#4b5563;}
.hud-gt-v{font-size:12.5px;font-weight:600;min-width:22px;text-align:right;}
.hud-gt.hud-off > *{opacity:.4;}
.hud-enter{display:block;width:100%;height:36px;margin-top:8px;border:1px solid #d3d8df;border-radius:6px;background:#fff;color:#1f2329;
  font:600 13px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-enter:hover{background:#eef4fd;border-color:#3b7ee8;}
.hud-enter:disabled{color:#8a919c;background:#f4f5f7;border-color:#d3d8df;cursor:default;}

/* office dashboard, right */
.hud-office{top:68px;right:6px;bottom:6px;width:306px;display:flex;flex-direction:column;padding:6px;border-radius:8px;
  background:rgba(226,229,234,0.78);backdrop-filter:blur(6px);box-shadow:0 2px 14px rgba(0,0,0,0.16);}
.hud-tab{position:absolute;left:-14px;top:50%;width:14px;height:40px;margin-top:-20px;padding:0;border:0;border-radius:6px 0 0 6px;
  background:rgba(255,255,255,0.92);box-shadow:-2px 0 6px rgba(0,0,0,0.12);cursor:pointer;display:flex;align-items:center;justify-content:center;}
.hud-collapsed .hud-tab svg{transform:scaleX(-1);}
.hud-view{flex:1;display:flex;flex-direction:column;min-height:0;}
.hud-view.hud-swap{animation:hud-swap .32s ease;}
@keyframes hud-swap{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}
.hud-title{display:flex;align-items:center;gap:8px;padding:10px 10px 9px;background:#fff;border-radius:6px 6px 0 0;font-size:14px;font-weight:700;}
.hud-back{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:-3px 0;padding:0;border:1px solid #cfd5dd;border-radius:5px;
  background:#fff;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-back:hover{background:#eef4fd;border-color:#3b7ee8;}
.hud-office .hud-plate{flex:1;display:flex;flex-direction:column;gap:8px;padding:8px 6px 6px;min-height:0;}
.hud-status{display:flex;gap:16px;padding:2px 8px 4px;}
.hud-sec{background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.05);}
.hud-sec-h{padding:9px 12px;font-size:12.5px;font-weight:700;border-bottom:1px solid #eef0f3;}
.hud-sec-h2{display:flex;align-items:center;}
.hud-range{margin-left:auto;font-size:10px;font-weight:500;color:#4b5563;}
.hud-cards{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px;}
.hud-card{padding:7px 8px 6px;border-radius:5px;background:#eef4fd;border:1px solid #d5e3f7;}
.hud-card-k{font-size:10.5px;color:#374151;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hud-card-v{font-size:21px;font-weight:700;margin-top:2px;letter-spacing:-0.01em;}
.hud-card-v small{font-size:11px;font-weight:500;margin-left:2px;color:#4b5563;}
.hud-chart-box{margin:8px;padding:6px 6px 8px;border:1px solid #e3e7ed;border-radius:5px;}
.hud-chart{display:block;font:500 7px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;fill:#7a818c;overflow:visible;}
.hud-chart .hud-unit{font-size:5.5px;}
.hud-marker{opacity:0;transition:opacity .35s ease;}
.hud-marker.hud-on{opacity:1;}
.hud-tip-k{font-size:6.5px;fill:#5b616b;}
.hud-tip-v{font-size:10.5px;font-weight:700;fill:#1f2329;}
.hud-tip-u{font-size:6px;font-weight:500;fill:#5b616b;}
.hud-note{font-size:9px;color:#6b7280;margin:2px 0 6px 4px;}
.hud-keys{display:flex;justify-content:center;gap:7px;font-size:8.5px;color:#374151;white-space:nowrap;}
.hud-keys span{display:inline-flex;align-items:center;gap:3px;}
.hud-keys i{display:inline-block;width:12px;border-top:1.6px solid #1f3f7a;}
.hud-keys i.k-ai{border-top:1.4px dashed #2f6be0;}
.hud-keys i.k-prev{border-top:1.4px dotted #8fb0e6;}
.hud-donut-box{display:flex;align-items:center;gap:8px;margin:8px;padding:8px 8px 8px 6px;border:1px solid #e3e7ed;border-radius:5px;}
.hud-donut{position:relative;width:88px;height:88px;flex:none;}
.hud-donut-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.hud-donut-c span{font-size:10px;color:#5b616b;}
.hud-donut-c b{font-size:17px;}
.hud-donut-c small{font-size:8px;font-weight:500;margin-left:1px;color:#5b616b;}
.hud-evs{flex:1;display:flex;flex-direction:column;gap:5px;padding-left:8px;border-left:1px solid #eef0f3;}
.hud-ev{display:flex;align-items:center;gap:5px;font-size:10.5px;}
.hud-ev i{width:6px;height:6px;border-radius:50%;flex:none;}
.hud-ev-n{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:66px;}
.hud-ev b{width:36px;text-align:right;font-weight:700;}
.hud-ev-p{width:32px;text-align:right;color:#5b616b;}
.hud-fill{flex:1;}
.hud-detail{height:34px;border:0;border-radius:6px;background:#1c47a8;color:#fff;font:600 13px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;cursor:pointer;
  box-shadow:0 2px 6px rgba(28,71,168,0.35);transition:background .15s ease;}
.hud-detail:hover{background:#2456c4;}
`,document.head.appendChild(e)}var Or=4,kr=class extends d{static isNeeded(e){return e.trails?.enabled===!0&&e.renderer?.renderMode===Or}ps=null;mesh=null;matrix=new z;scale=new M;pos=new M;noRotation=new K;start(){let e=this.gameObject.getComponent(Ge);if(!e||!e.particleSystem)return;this.ps=e;let t=Math.max(1,e.main.maxParticles??1e3),n=new ke(this.resolveGeometry(e),this.resolveMaterial(e),t);n.name=`${this.gameObject.name} (particle meshes)`,n.instanceMatrix.setUsage(ie),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1,n.count=0,n.layers.mask=this.gameObject.layers.mask,n.raycast=()=>{},e.container.add(n),this.mesh=n}onDestroy(){this.mesh?.removeFromParent(),this.mesh?.dispose(),this.mesh=null}onBeforeRender(){let e=this.ps,t=this.mesh,n=e?.particleSystem;if(!e||!t||!n||(t.visible=e.activeAndEnabled,!t.visible))return;let r=t.instanceMatrix.count,i=0;for(let e=0;e<n.particleNum&&i<r;e++){let r=n.particles[e];if(!r||r.age>=r.life)continue;let a=r.size;a.x<=0&&a.y<=0&&a.z<=0||(this.scale.set(a.x,a.y,a.z),this.pos.set(r.position.x,r.position.y,r.position.z),this.matrix.compose(this.pos,this.noRotation,this.scale),t.setMatrixAt(i++,this.matrix))}t.count=i,t.instanceMatrix.needsUpdate=!0}resolveGeometry(e){let t=e.renderer.particleMesh;return t instanceof V?t.geometry:new ye(.5,16,12)}resolveMaterial(e){let t=e.renderer.particleMaterial,n=t?.name,r=null;if(n&&this.context.scene.traverse(e=>{r||=[].concat(e.material??[]).find(e=>e&&e.name===n&&e!==t&&e.isMeshStandardMaterial)??null}),r)return r;let i=new me({roughness:1,metalness:0});return t?.color&&i.color.copy(t.color),i}},Ar=Symbol(`envBoxProjection`),jr=`
uniform float envBoxBlend;
float envBoxWeight() {
    vec3 d = min( vEnvBoxWorldPos - envBoxMin, envBoxMax - vEnvBoxWorldPos ) / envBoxBlend;
    return clamp( min( d.x, min( d.y, d.z ) ), 0.0, 1.0 );
}
vec3 envBoxSky( vec3 dir, float rough ) {
    vec3 above = vec3( 0.066, 0.1, 0.179 ) / ( max( dir.y, 0.0 ) + 0.5 * rough * rough + vec3( 0.063, 0.109, 0.334 ) );
    float w = 0.03 + rough;
    return mix( vec3( 0.072, 0.041, 0.012 ), above, smoothstep( -w, w, dir.y ) );
}`,Mr=class extends d{probe=null;uniforms={envBoxEnabled:{value:1},envBoxMin:{value:new M},envBoxMax:{value:new M},envBoxProbePos:{value:new M},envBoxBlend:{value:1}};frame=0;skyBlend=0;root;start(){this.probe??=this.context.scene.getComponentInChildren(Pe)??null,this.probe?(this.updateBox(),this.patchScene()):(console.warn(`[EnvBoxProjection] No ReflectionProbe in the scene`),this.enabled=!1)}onEnable(){this.uniforms.envBoxEnabled.value=1}onDisable(){this.uniforms.envBoxEnabled.value=0}update(){this.frame++,(this.frame===10||this.frame===120)&&this.patchScene(),this.updateBox()}updateBox(){let e=this.probe;if(!e)return;let t=e.gameObject.worldPosition,n=t.clone().add(e.center),r=e.size.clone().multiplyScalar(.5);this.uniforms.envBoxBlend.value=Math.max(.001,this.skyBlend),this.uniforms.envBoxMin.value.copy(n).sub(r),this.uniforms.envBoxMax.value.copy(n).add(r),this.uniforms.envBoxProbePos.value.copy(t)}patchScene(){(this.root??this.context.scene).traverse(e=>{let t=e;if(!t.isMesh||!t.material||!this.root&&Ze(e))return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n)this.patchMaterial(e)})}patchMaterial(e){if(!e.isMeshStandardMaterial||e[Ar])return;e[Ar]=!0;let t=this.uniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vEnvBoxWorldPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vEnvBoxWorldPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`);let a=this.skyBlend>0,o=G.envmap_physical_pars_fragment.replace(`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );`,`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
${a?`vec3 envBoxDir = reflectVec;`:``}
			reflectVec = envBoxProject( reflectVec );`);if(a)for(let[e,t]of[[`return PI * envMapColor.rgb * envMapIntensity;`,`return PI * envBoxSky( worldNormal, 1.0 );`],[`return envMapColor.rgb * envMapIntensity;`,`return mix( envBoxSky( envBoxDir, roughness ), envMapColor.rgb * envMapIntensity, envBoxWeight() );`]])o.includes(e)||console.warn(`[EnvBoxProjection] three.js changed, not found:`,e),o=o.replace(e,t);r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float envBoxEnabled;
uniform vec3 envBoxMin;
uniform vec3 envBoxMax;
uniform vec3 envBoxProbePos;
varying vec3 vEnvBoxWorldPos;
// world-space reflection direction -> direction from the probe to where the ray hits the box
vec3 envBoxProject( vec3 dir ) {
    vec3 p = vEnvBoxWorldPos;
    if ( envBoxEnabled < 0.5
        || any( lessThan( p, envBoxMin - 0.25 ) )
        || any( greaterThan( p, envBoxMax + 0.25 ) ) ) return dir;
    vec3 d = dir + vec3( 1e-5 ) * ( 1.0 - abs( sign( dir ) ) ); // avoid division by zero
    vec3 tMax = ( envBoxMax - p ) / d;
    vec3 tMin = ( envBoxMin - p ) / d;
    vec3 t = mix( tMin, tMax, step( 0.0, d ) );              // exit plane on each axis
    float dist = max( 0.0, min( min( t.x, t.y ), t.z ) );
    return normalize( p + dir * dist - envBoxProbePos );
}
${a?jr:``}`).replace(`#include <envmap_physical_pars_fragment>`,o)};let r=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(r?.()??``)+`|envBoxProjection`+(this.skyBlend>0?`Sky`:``),e.needsUpdate=!0}},Nr=new M(0,-300,0),Pr=450,Fr=600,Ir=8e3,Lr=class{ctx;settings;links;root=null;at=`outside`;cover=document.createElement(`div`);text=document.createElement(`div`);ref=null;prefetched=null;view={pos:new M,quat:new K,fov:55,near:.05,far:60,box:new U,floor:0};before=null;constructor(e,t,n){this.ctx=e,this.settings=t,this.links=n,this.cover.style.cssText=`position:fixed;inset:0;z-index:940;background:#000;opacity:0;pointer-events:none;transition:opacity ${Pr}ms ease;display:flex;align-items:center;justify-content:center;touch-action:none;`,this.text.style.cssText=`color:#e8ecf2;font:500 15px/1.4 'Pretendard',system-ui,'Malgun Gothic',sans-serif;opacity:0;transition:opacity .3s ease;`,this.cover.appendChild(this.text),document.body.appendChild(this.cover)}get place(){return this.at}metalBoost={};metalAo={};metalDesat={};get asset(){return this.ref??=m.getOrCreateFromUrl(this.settings.url,this.ctx)}prefetch(){this.root||this.prefetched||(this.prefetched=this.asset.preload().catch(()=>{this.prefetched=null}))}async enter(){if(this.at!==`outside`)return;this.setPlace(`busy`),this.showText(``);let e=setTimeout(()=>this.showText(`발전동 내부를 불러오는 중`),700);try{let[t]=await Promise.all([this.load(),this.fade(!0)]);this.switchIn(t),await this.settled(),clearTimeout(e),this.showText(``),this.setPlace(`inside`),await this.fade(!1)}catch(t){console.error(`[PlantInterior]`,t),clearTimeout(e),J.inside&&this.switchOut(),this.prefetched=null,this.showText(`발전동 내부를 불러오지 못했습니다`),await zr(2200),this.showText(``),await this.fade(!1),this.setPlace(`outside`)}}async leave(){this.at===`inside`&&(this.setPlace(`busy`),await this.fade(!0),this.switchOut(),await zr(120),this.setPlace(`outside`),await this.fade(!1))}setPlace(e){this.at=e,this.links.onPlace(e)}async load(){if(this.root)return this.root;let e=this.asset;this.prefetched&&await this.prefetched;let t=await e.loadAssetAsync();if(!t)throw Error(`could not load `+this.settings.url);return this.prepare(t),this.root=t,t}prepare(e){let t=this.settings,r=this.view;e.position.copy(Nr),e.updateMatrixWorld(!0);let i=e.getObjectByName(t.camera);i?(i.getWorldPosition(r.pos),i.getWorldQuaternion(r.quat),r.fov=Rr(i).find(e=>e instanceof n)?.fieldOfView??r.fov):console.warn(`[PlantInterior] camera not found:`,t.camera);let a=null;if(e.traverse(e=>{for(let r of Rr(e))r instanceof n?(r.enabled=!1,r.gameObject.userData.tag=`Untagged`):r instanceof Ie||r instanceof Fe||r instanceof Re&&r.isBaked?r.enabled=!1:r instanceof Pe&&(a??=r,r.center.x*=-1,r.intensity=t.probe.intensity,r.__lightmapIntensityScale=!1)}),t.metal?.length){let n=new Set;e.traverse(e=>{if(e.isMesh)for(let r of[e.material].flat()){if(!r?.isMeshStandardMaterial||n.has(r))continue;let e=t.metal.find(e=>e.materials.test(r.name));if(!e)continue;n.add(r),r.roughness=e.roughness;let i=this.metalBoost[r.name]??={value:e.envIntensity},a=this.metalAo[r.name]??={value:e.ao??0},o=this.metalDesat[r.name]??={value:e.desaturate??0},s=r.onBeforeCompile;r.onBeforeCompile=(e,t)=>{s?.call(r,e,t),e.uniforms.envBoost=i,e.uniforms.metalAo=a,e.uniforms.metalDesat=o,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float envBoost;
uniform float metalAo;
uniform float metalDesat;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
radiance *= envBoost;
radiance = mix( radiance, vec3( dot( radiance, vec3( 0.2126, 0.7152, 0.0722 ) ) ), metalDesat );`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
#ifdef USE_AOMAP
	reflectedLight.indirectSpecular *= pow( saturate( ambientOcclusion ), metalAo );
#endif`)};let c=r.customProgramCacheKey?.bind(r);r.customProgramCacheKey=()=>(c?.()??``)+`|envBoost|metalAo|metalDesat`,r.needsUpdate=!0}})}r.box.setFromObject(e.getObjectByName(t.walls)??e),r.floor=r.box.min.y;let o=a;o&&r.box.setFromCenterAndSize(o.gameObject.getWorldPosition(new M).add(o.center),o.size),r.box.expandByVector(new M(-t.wallGap,0,-t.wallGap)),r.box.min.y=r.floor+t.heights[0],r.box.max.y=r.floor+t.heights[1],r.box.expandByPoint(r.pos),this.toLayer(e),this.ctx.scene.add(e),a?g(e,Mr,{probe:a,root:e,skyBlend:t.probe.blend}):console.warn(`[PlantInterior] no Reflection Probe in the scene: the metal will look dull`)}toLayer(e){e.traverse(e=>e.layers.set(29))}get controls(){return this.ctx.mainCamera?.getComponent?.(Qe)}switchIn(e){let t=this.ctx,n=t.mainCamera,r=this.view,i=this.links.ao;this.before={fov:n.fov,near:n.near,far:n.far,fog:t.scene.fog,background:t.scene.background,ao:i?[i.aoRadius.value,i.falloff.value,i.intensity.value]:[0,0,0],off:this.links.off.map(e=>!!e?.on),look:{saturation:this.links.colour?.saturation.value??0,bloom:{intensity:this.links.bloom?.intensity.value??0,threshold:this.links.bloom?.threshold.value??1,scatter:this.links.bloom?.scatter.value??.7}}},this.toLayer(e),J.inside=!0,t.scene.fog=null,t.scene.background=new N(0),this.setLook(this.settings.look),this.setAo(this.settings.ao.radius,this.settings.ao.falloff,this.settings.ao.intensity);for(let e of this.links.off)e&&(e.on=!1);this.setLens(r.fov,r.near,r.far),this.controls?.enterRoom({pos:r.pos,quat:r.quat,box:r.box,floor:r.floor})}switchOut(){let e=this.before;e&&(this.before=null,J.inside=!1,this.ctx.scene.fog=e.fog,this.ctx.scene.background=e.background,this.setLook(e.look),this.setAo(...e.ao),this.links.off.forEach((t,n)=>{t&&(t.on=e.off[n])}),this.setLens(e.fov,e.near,e.far),this.controls?.leaveRoom())}setLook(e){let{bloom:t,colour:n}=this.links;n&&(n.saturation.value=e.saturation),t&&(t.intensity.value=e.bloom.intensity,t.threshold.value=e.bloom.threshold,t.scatter.value=e.bloom.scatter)}setAo(e,t,n){let r=this.links.ao;r&&(r.aoRadius.value=e,r.falloff.value=t,r.intensity.value=n)}setLens(e,t,n){let r=this.ctx.mainCameraComponent;r&&(r.fieldOfView=e,r.nearClipPlane=t,r.farClipPlane=n);let i=this.ctx.mainCamera;i.fov=e,i.near=t,i.far=n,i.updateProjectionMatrix()}async fade(e){this.cover.style.pointerEvents=e?`auto`:`none`,this.cover.style.opacity=e?`1`:`0`,await zr(480)}showText(e){e&&(this.text.textContent=e),this.text.style.opacity=e?`1`:`0`}async settled(){let e=performance.now(),t=e,n=this.ctx.lodsManager?.manager?.addEventListener?.(`changed`,()=>{t=performance.now()});for(await Br(3),t=performance.now();performance.now()-t<Fr&&performance.now()-e<Ir;)await zr(50);typeof n==`function`&&n()}};function Rr(e){return e.userData?.components??[]}function zr(e){return new Promise(t=>setTimeout(t,e))}function Br(e){return Promise.race([zr(4e3),new Promise(t=>{let n=()=>{e--<=0?t():requestAnimationFrame(n)};n()})])}var Vr=[-90,-66],Hr=26,Ur=8,Wr=class{ctx;specs;layer=document.createElement(`div`);svg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);items=[];root=null;tmp=new M;constructor(e,t){this.ctx=e,this.specs=t,tr(),this.layer.className=`bl-layer bl-hidden`,this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:900;overflow:hidden;font:600 14px/1.2 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;user-select:none;`,this.svg.setAttribute(`width`,`100%`),this.svg.setAttribute(`height`,`100%`),this.svg.style.cssText=`position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 0 1.5px rgba(0,0,0,0.45));`,this.layer.appendChild(this.svg),document.body.appendChild(this.layer)}get names(){return this.items.map(e=>`${e.spec.title}: ${e.spec.object}`)}attach(e){if(this.root!==e){this.root=e,e.updateMatrixWorld(!0);for(let t of this.specs){let n=e.getObjectByName(t.object);if(!n){console.warn(`[TurbineLabels] object not found:`,t.object);continue}let r=new U().setFromObject(n),[i,a,o]=t.anchor??[.5,1,.5],s=new M(r.min.x+(r.max.x-r.min.x)*i,r.min.y+(r.max.y-r.min.y)*a,r.min.z+(r.max.z-r.min.z)*o);this.items.push({spec:t,anchor:s,label:this.makeLabel(t),dot:this.makeDot(),line:this.makeLine()})}}}update(e){let t=!e||!this.items.length;if(this.layer.classList.contains(`bl-hidden`)!==t&&this.layer.classList.toggle(`bl-hidden`,t),t)return;let n=this.ctx.mainCamera;if(!n)return;let r=this.ctx.renderer.domElement.getBoundingClientRect();for(let e of this.items){let t=this.tmp.copy(e.anchor).project(n),i=t.z>-1&&t.z<1&&Math.abs(t.x)<1.3&&Math.abs(t.y)<1.3,a=i?``:`none`;if(e.label.style.display=e.dot.style.display=e.line.style.display=a,!i)continue;let o=r.left+(t.x*.5+.5)*r.width,s=r.top+(-t.y*.5+.5)*r.height,c=e.label.offsetWidth,l=e.label.offsetHeight,[u,d]=e.spec.offset??Vr,f=o+u,p=s+d,m=Math.max(Ur,Math.min(f-c,r.right-Ur-c)),h=Math.max(Ur,p-l);e.label.style.transform=`translate(${Math.round(m)}px, ${Math.round(h)}px)`,e.dot.style.transform=`translate(${o-4.5}px, ${s-4.5}px)`;let g=m+c,_=h+l/2,v=Math.min(g+Hr,Math.max(g,o));e.line.setAttribute(`points`,`${g},${_} ${v},${_} ${o},${s}`)}}makeLabel(e){let t=document.createElement(`div`);t.className=`bl-label`,t.style.pointerEvents=`none`;let n=document.createElement(`span`);n.textContent=e.title;let r=document.createElement(`span`);return r.className=e.status===`ok`?`bl-ok`:`bl-ok bl-idle`,r.textContent=e.status===`ok`?`정상`:`비활성`,t.append(n,r),this.layer.appendChild(t),t}makeDot(){let e=document.createElement(`div`);return e.className=`bl-dot`,this.layer.appendChild(e),e}makeLine(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`polyline`);return e.setAttribute(`fill`,`none`),e.setAttribute(`stroke`,`rgba(255,255,255,0.92)`),e.setAttribute(`stroke-width`,`1.2`),e.setAttribute(`stroke-linejoin`,`round`),e.setAttribute(`class`,`bl-line`),this.svg.appendChild(e),e}},Gr=[0,.03,-.03,.06,-.06,.09,-.09,.12,-.12,.15,-.15,.18,-.18,.21,-.21,.24,-.24],Kr=[0,.04,-.04,.08,-.08],qr=.015,Jr=.13,Yr=.04,Xr=.03,Zr=3;function Qr(e,t={}){let n=t.merge??!0,r={vehicles:e.children.length,physicsRemoved:0,meshes:0,merged:0,triangles:0,scaled:0,moved:[],hidden:[],buildingCheck:!1};e.traverse(e=>{let t=e.userData?.components??[];for(let e of[...t]){let t=e?.constructor?.name??``;(e?.isCollider||/Rigidbody|Collider/.test(t))&&(e.enabled=!1,e.destroy?.(),r.physicsRemoved++)}}),t.sizes?.length&&ti(e,t,r),e.updateMatrixWorld(!0);let i=e.matrixWorld.clone().invert(),a=new Map;for(let t of[...e.children])t.visible&&t.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry||Array.isArray(t.material))return;r.meshes++;let i=t.geometry;if(r.triangles+=(i.index?i.index.count:i.attributes.position.count)/3,!n)return;let o=t.material,s=Object.keys(i.attributes).sort().map(e=>{let t=i.attributes[e];return`${e}:${t.itemSize}${t.normalized?`n`:``}${t.array?.constructor?.name??`?`}`}).join(`,`),c=o.uuid+`|`+s+`|`+(i.index?`i`:`n`),l=a.get(c);l||a.set(c,l={material:o,meshes:[]}),l.meshes.push(t)});if(!n)return r;for(let n of a.values()){if(n.meshes.length<2)continue;let a=null;if(!t.mergeCopies)try{a=$r(n.meshes,n.material,i)}catch(e){console.warn(`[ParkedVehicles] parts could not be batched, merged instead`,e),a=null}if(a??=ei(n.meshes,n.material,i),a){a.name=`ParkedVehicles_`+(n.material.name||`material`),a.castShadow=n.meshes.some(e=>e.castShadow),a.receiveShadow=n.meshes.some(e=>e.receiveShadow),a.layers.mask=n.meshes[0].layers.mask,e.add(a);for(let e of n.meshes)e.visible=!1;r.merged++}}return r}function $r(e,t,n){let r=new Map,i=0,a=0;for(let t of e){let e=t.geometry;r.has(e)||(r.set(e,-1),i+=e.attributes.position.count,a+=e.index?e.index.count:0)}let o=new de(e.length,i,a,t);o.sortObjects=!1;for(let e of r.keys())r.set(e,o.addGeometry(e));let s=new z;for(let t of e){let e=o.addInstance(r.get(t.geometry));o.setMatrixAt(e,s.multiplyMatrices(n,t.matrixWorld))}return o.computeBoundingBox(),o.computeBoundingSphere(),o.geometry.boundingBox=o.boundingBox.clone(),o.geometry.boundingSphere=o.boundingSphere.clone(),o}function ei(e,t,n){let r=[];for(let t of e){let e=t.geometry.clone();for(let t of Object.keys(e.morphAttributes))delete e.morphAttributes[t];e.applyMatrix4(new z().multiplyMatrices(n,t.matrixWorld)),r.push(e)}let i=qe(r,!1);for(let e of r)e.dispose();return i?(i.computeBoundingBox(),i.computeBoundingSphere(),new V(i,t)):null}function ti(e,t,n){e.updateMatrixWorld(!0);let r=[];for(let n of e.children){if(!n.visible)continue;let e=t.sizes.find(e=>e.name.test(n.name)),i=n.matrixWorld.clone().invert(),a=new U;if(n.traverse(e=>{let t=e;t.isMesh&&t.geometry&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),a.union(t.geometry.boundingBox.clone().applyMatrix4(new z().multiplyMatrices(i,t.matrixWorld))))}),a.isEmpty())continue;let o=e?e.scale/n.scale.x:1,s=Math.max(a.max.x-a.min.x,a.max.z-a.min.z)*n.scale.x*o;r.push({vehicle:n,box:a,factor:o,length:s})}let i=(e,t,n=0,r=0)=>{let i=e.vehicle,a=e.box,o=i.scale.x*t,s=new M((a.min.x+a.max.x)/2,a.min.y,(a.min.z+a.max.z)/2).applyMatrix4(i.matrix),c=new M(1,0,0).applyQuaternion(i.quaternion),l=new M(0,0,1).applyQuaternion(i.quaternion),u=(a.max.x-a.min.x)/2*o,d=(a.max.z-a.min.z)/2*o,[f,p]=d>=u?[l,c]:[c,l];return{center:s.clone().addScaledVector(f,n).addScaledVector(p,r),ax:c,az:l,hx:u,hz:d,bottom:s,height:(a.max.y-a.min.y)*o}},a=r.map(e=>i(e,e.factor)),o=t.scene&&t.renderer?ri(e,a,t.scene,t.renderer):null;n.buildingCheck=!!o;let s=[];for(let t of[...r].sort((e,t)=>t.length-e.length)){let r=t.vehicle,a=null;e:for(let n of Gr)for(let r of Kr){let c=i(t,t.factor,n,r);if(!s.some(e=>ni(e,c,qr))&&!(o&&o.blocked(e,c))){s.push(c),a={along:n,across:r};break e}}if(!a)r.visible=!1,n.hidden.push(r.name);else{if(t.factor!==1){let e=i(t,1).bottom;r.position.sub(e).multiplyScalar(t.factor).add(e),r.scale.multiplyScalar(t.factor),n.scaled++}if(a.along||a.across){let e=i(t,1),[o,s]=e.hz>=e.hx?[e.az,e.ax]:[e.ax,e.az];r.position.addScaledVector(o,a.along).addScaledVector(s,a.across),n.moved.push(`${r.name} ${a.along}/${a.across}`)}r.updateMatrix()}}e.updateMatrixWorld(!0)}function ni(e,t,n){let r=t.center.clone().sub(e.center);for(let i of[e.ax,e.az,t.ax,t.az]){let a=e.hx*Math.abs(i.dot(e.ax))+e.hz*Math.abs(i.dot(e.az)),o=t.hx*Math.abs(i.dot(t.ax))+t.hz*Math.abs(i.dot(t.az));if(Math.abs(r.dot(i))>a+o+n)return!1}return!0}function ri(e,t,n,r){if(!t.length||!r.extensions.has(`EXT_color_buffer_float`))return null;e.updateMatrixWorld(!0);let i=new U,a=0;for(let n of t){let t=Math.hypot(n.hx,n.hz)+.5,r=n.center.clone().applyMatrix4(e.matrixWorld);i.expandByPoint(new M(r.x-t,r.y,r.z-t)).expandByPoint(new M(r.x+t,r.y,r.z+t)),a=Math.max(a,n.height)}let o=i.max.x-i.min.x,s=i.max.z-i.min.z,c=Math.max(Yr,o/4096,s/4096),l=Math.ceil(o/c),u=Math.ceil(s/c),d=i.min.y-.01,f=Jr,p=Jr+a+.5,m=new ge(-o/2,o/2,s/2,-s/2,f,p);m.position.set((i.min.x+i.max.x)/2,d,(i.min.z+i.max.z)/2),m.up.set(0,0,1),m.lookAt(m.position.x,d+1,m.position.z),m.updateMatrixWorld(),m.layers.enableAll();let h=new L(l,u,{type:he}),g=new v({side:2,depthPacking:we}),_=[],y=e=>{e.visible&&(e.visible=!1,_.push(e))};y(e),n.traverse(e=>{let t=e;(e.isPoints||e.isLine||e.isSprite||t.isMesh&&!Array.isArray(t.material)&&t.material?.isShaderMaterial)&&y(e)});let b=n.background,x=n.fog,S=n.overrideMaterial,C=r.getRenderTarget(),w=r.getClearColor(new N),T=r.getClearAlpha(),E=r.shadowMap.autoUpdate,D=new Float32Array(l*u*4);try{n.background=null,n.fog=null,n.overrideMaterial=g,r.shadowMap.autoUpdate=!1,r.setRenderTarget(h),r.setClearColor(0,0),r.clear(),r.render(n,m),r.readRenderTargetPixels(h,0,0,l,u,D)}finally{r.setRenderTarget(C),r.setClearColor(w,T),r.shadowMap.autoUpdate=E,n.background=b,n.fog=x,n.overrideMaterial=S;for(let e of _)e.visible=!0;h.dispose(),g.dispose()}let O=new M,k=(e,t)=>{O.set(e,d+1,t).project(m);let n=Math.floor((O.x*.5+.5)*l),r=Math.floor((O.y*.5+.5)*u);if(n<0||r<0||n>=l||r>=u)return 1/0;let i=D[(r*l+n)*4];return i>0?d+f+(1-i)*(p-f):1/0};return{blocked(e,t){let n=t.center.clone().applyMatrix4(e.matrixWorld),r=n.y+t.height+.02,i=Math.max(2,Math.ceil(t.hx/Xr)),a=Math.max(2,Math.ceil(t.hz/Xr)),o=new M,s=0;for(let e=0;e<=i;e++)for(let c=0;c<=a;c++)if(o.copy(n).addScaledVector(t.ax,(e/i*2-1)*t.hx).addScaledVector(t.az,(c/a*2-1)*t.hz),k(o.x,o.z)<r&&++s>Zr)return!0;return!1}}}var ii=/^Lifeboat/,ai=class{speed=1;wake={value:1};ships=[];time={value:0};v=new M;parts=[];windowGlow=.7;windowColor=new N(1,.78,.5);windows=new Map;windowsLit={value:.7};seaGlow=1;deckGlow=1;glowNight={value:0};deckNight={value:0};base(e){return this.h.set(0,e.y,0)}h=new M;renderer;constructor(e,t,n,r){this.renderer=t;let i=new U,a=new M,o=new M;for(let t of n){let n=e.getObjectByName(t.name);if(!n)continue;n.updateMatrixWorld(!0),i.setFromObject(n),i.getSize(a),i.getCenter(o);let s=Math.sign(t.to-t.from)||1,l=new M().subVectors(n.getWorldPosition(new M),o);n.traverse(e=>{let t=c.getComponent(e,Le);t&&(t.shadowCastingMode=0),t&&(c.isUsingInstancing(e)||t.enableInstancing)&&Le.setInstanced(e,!1)});let u=[];n.traverse(e=>{e.isMesh&&(e.castShadow=!1,u.push(e)),e.matrixAutoUpdate=!0});let d=a.z,f=Math.max(a.x,.5),p=d*3.2,m=d*.8,h=new Ee(m,p,1,1);h.rotateX(-Math.PI/2),h.translate(0,0,p/2-d*.42);let g=new V(h,oi(this.time,this.wake,f/d,d/p));g.name=t.name+`_wake`,g.renderOrder=5,g.frustumCulled=!1,g.raycast=()=>{};let _=g.material;g.onBeforeRender=(e,t,n,r,i)=>{r.setDrawRange(0,i===_?1/0:0)},g.position.set(t.x,-7.585,0),g.rotation.y=s>0?Math.PI:0,e.add(g);let v=new Ee(1,1).rotateX(-Math.PI/2),y=new V(v,di(this.glowNight,this.time));y.name=t.name+`_seaGlow`,y.scale.set(Math.max(f*4,d*.35),1,d*1.35),y.renderOrder=4,y.frustumCulled=!1,y.raycast=()=>{};let b=y.material;y.onBeforeRender=(e,t,n,r,i)=>{r.setDrawRange(0,i===b?1/0:0)},y.position.set(t.x,-7.58,0),e.add(y);let x=null;if(t.deckY!==void 0){let n=t.deckLights??10;x=new ke(new Ee(1,1),fi(this.deckNight),n*2+1),x.name=t.name+`_deckLights`,x.frustumCulled=!1,x.raycast=()=>{},x.renderOrder=6;let r=new z,o=Math.min(.12,Math.max(.05,d*.009)),c=0;for(let e of[-1,1])for(let a=0;a<n;a++){let s=(a/(n-1)-.5)*d*.84;x.setMatrixAt(c++,r.makeScale(o,o,1).setPosition(e*f*.52,t.deckY-i.min.y,s))}x.setMatrixAt(c,r.makeScale(o*1.3,o*1.3,1).setPosition(0,a.y+.04,-s*d*.1)),x.position.set(t.x,i.min.y,0),e.add(x)}for(let e of u)for(let t of[].concat(e.material))li(t);this.parts.push(...u);for(let e of u)for(let t of[].concat(e.material))/window/i.test(t.name)&&t.emissive&&!this.windows.has(t)&&(this.windows.set(t,t.emissive.clone()),ui(t,this.windowsLit));r?.hidden?.push(...u,g,y,...x?[x]:[]),this.ships.push({lane:t,obj:n,z:o.z,y:o.y+l.y,dir:s,offset:l.setY(0),wake:g,glow:y,deck:x})}t.shadowMap.needsUpdate=!0}update(e){this.time.value+=e;let t=!1;for(let e of this.parts)e.visible=!ii.test(e.name),e.castShadow&&(e.castShadow=!1,t=!0);t&&this.renderer&&(this.renderer.shadowMap.needsUpdate=!0);let n=globalThis.__time?.lights??0,r=n*this.windowGlow;this.glowNight.value=n*this.seaGlow,this.deckNight.value=n*this.deckGlow;for(let[e,t]of this.windows)e.emissive.copy(this.windowColor).multiplyScalar(r).add(t),e.emissiveIntensity!==1&&(e.emissiveIntensity=1);for(let t of this.ships){let{lane:r}=t;t.z+=t.dir*r.speed*this.speed*e,(t.z-r.to)*t.dir>0&&(t.z=r.from);let i=this.v.set(r.x+t.offset.x,0,t.z+t.offset.z).add(this.base(t));t.obj.position.copy(t.obj.parent?t.obj.parent.worldToLocal(i):i),t.wake.position.x=r.x,t.wake.position.z=t.z,t.wake.visible=this.wake.value>0,t.wake.material.uniforms.color.value.setRGB(.957,.973,.98).multiplyScalar(1-.88*n),t.wake.material.uniforms.wakeNight.value=n,t.glow.position.z=t.z,t.glow.visible=n*this.seaGlow>.01,t.deck&&(t.deck.position.z=t.z,t.deck.visible=n*this.deckGlow>.01)}}};function oi(e,t,n,r){let i=new W({uniforms:w.merge([ee.fog,{color:{value:new N(0xf4f8fa)},hullWide:{value:n},hullLong:{value:r}}]),vertexShader:`
            varying vec2 vUv;
            varying vec3 vW;
            #include <fog_pars_vertex>
            void main() {
                vUv = uv;
                vec4 w = modelMatrix * vec4(position, 1.0);
                vW = w.xyz;
                vec4 mvPosition = viewMatrix * w;
                gl_Position = projectionMatrix * mvPosition;
                #include <fog_vertex>
            }`,fragmentShader:`
            uniform vec3 color;
            uniform float wakeTime;
            uniform float wakeStrength;
            uniform float wakeNight;
            uniform float hullWide;
            uniform float hullLong;
            varying vec2 vUv;
            varying vec3 vW;
            #include <fog_pars_fragment>
            float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
            float noise(vec2 p) {
                vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
                return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
            }
            void main() {
                // u: across, -1..1 (the strip is wakeWide across); v: 0 at the front edge .. 1 far behind
                float u = (vUv.x - 0.5) * 2.0;
                float v = 1.0 - vUv.y;
                // distance behind the stern, in hull lengths (the strip starts 0.42 lengths in front of the middle)
                float d = v / hullLong - 0.92;
                float across = abs(u) * 0.4;                  // distance from the middle line, in hull lengths (strip: 0.8 lengths wide)
                if (d < -0.1) discard;
                float dd = max(d, 0.0);
                // churned water right behind the stern: as wide as the hull, widening a little, fading over ~1.5 lengths
                // 12-29: narrows towards the middle line and runs longer ("thinner to the middle, longer")
                float churnW = hullWide * 0.5 * max(0.12, 1.0 - dd * 0.4);   // hullWide: in hull lengths
                float churn = (1.0 - smoothstep(churnW * 0.4, churnW, across)) * exp(-dd * 0.9) * smoothstep(-0.1, 0.05, d);
                // the V: arms at tan(19.5 deg) = 0.35, thin near the ship, wider and weaker further back
                float arm = abs(across - (dd * 0.35 + hullWide * 0.45));
                float armW = 0.01 + dd * 0.025;
                float vee = (1.0 - smoothstep(0.0, armW, arm)) * exp(-dd * 2.5) * smoothstep(0.0, 0.15, dd);
                // foam: noise in world space drifting slowly, so it breaks up and does not move with the ship
                vec2 p = vW.xz * 6.0;
                float n = noise(p + vec2(wakeTime * 0.3, 0.0)) * 0.6 + noise(p * 2.3 - vec2(0.0, wakeTime * 0.4)) * 0.4;
                float foam = churn * (0.45 + 0.75 * n) + vee * smoothstep(0.35, 0.75, n) * 0.9;
                float a = clamp(foam, 0.0, 1.0) * 0.35 * wakeStrength * (1.0 - 0.8 * wakeNight);   // 12-29: fainter at night
                a *= 1.0 - smoothstep(0.5, 1.0, v);           // the far end fades out
                a *= 1.0 - smoothstep(0.85, 1.0, abs(u));     // and the sides
                if (a < 0.003) discard;
                gl_FragColor = vec4(color, a);
                #include <fog_fragment>
            }`,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return i.uniforms.wakeTime=e,i.uniforms.wakeStrength=t,i.uniforms.wakeNight={value:0},i}var si=.7,ci=new WeakSet;function li(e){if(ci.has(e))return;ci.add(e);let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r);let i=G.fog_fragment.replace(/fogDensity/g,`shipFogDensity`);n.fragmentShader=n.fragmentShader.replace(`#include <fog_fragment>`,`#ifdef FOG_EXP2\n float shipFogDensity = fogDensity * ${si.toFixed(3)};\n#endif\n`+i)};let n=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(n?n():``)+`|shipfog`,e.needsUpdate=!0}function ui(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.shipWindowsLit=t,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vShipWin;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShipWin = position;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vShipWin;
uniform float shipWindowsLit;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
            {
                vec3 cell = floor(vShipWin / vec3(2.0, 2.6, 2.0));
                float h1 = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
                float h2 = fract(sin(dot(cell, vec3(39.346, 11.135, 83.155))) * 24634.6345);
                totalEmissiveRadiance *= step(h1, shipWindowsLit) * (0.55 + 0.45 * h2);
            }`)};let r=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(r?r():``)+`|shipwin`,e.needsUpdate=!0}function di(e,t){return new W({uniforms:{strength:e,shipTime:t},vertexShader:`
            varying vec2 vP;
            varying vec3 vW;
            void main() {
                vP = position.xz * 2.0;
                vec4 w = modelMatrix * vec4(position, 1.0);
                vW = w.xyz;
                gl_Position = projectionMatrix * viewMatrix * w;
            }`,fragmentShader:`
            uniform float strength;
            uniform float shipTime;
            varying vec2 vP;
            varying vec3 vW;
            float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
            float noise(vec2 p) {
                vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
                return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
            }
            void main() {
                float r = length(vP);
                if (r > 1.0) discard;
                // 12-29: blurred ("the streaks looked odd"): a soft glow, the waves only shading it a little
                float oval = exp(-r * r * 4.5) * (1.0 - smoothstep(0.7, 1.0, r));
                float waves = noise(vec2(vW.x * 1.5, vW.z * 5.0 + shipTime * 0.4));
                float a = oval * (0.75 + 0.25 * waves) * strength * 0.15;   // 0.3: too bright
                if (a < 0.002) discard;
                gl_FragColor = vec4(vec3(1.0, 0.62, 0.3) * a, 1.0);
            }`,blending:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})}function fi(e){return new W({uniforms:{strength:e},vertexShader:`
            varying vec2 vP;
            void main() {
                vP = position.xy * 2.0;
                vec4 c = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0);
                float size = max(length(instanceMatrix[0].xyz), 0.0022 * -c.z);
                c.xy += position.xy * size;
                gl_Position = projectionMatrix * c;
            }`,fragmentShader:`
            uniform float strength;
            varying vec2 vP;
            void main() {
                float r = length(vP);
                if (r > 1.0) discard;
                float a = exp(-r * r * 6.0) + 0.5 * (1.0 - smoothstep(0.0, 0.25, r));
                gl_FragColor = vec4(vec3(1.0, 0.88, 0.65) * a * strength * 0.9, 1.0);
            }`,blending:2,transparent:!0,depthWrite:!1})}var pi=class{root=new H;glow=1;distance=600;turnLeft=18;mesh;strength={value:0};flash={value:0};center=new M;side=new M;fwd=new M;plane=null;wait=20;clock=0;m=new z;p=new M;d=new M;right=new M;constructor(e){this.root.name=`Airplanes`,e.updateMatrixWorld(),e.getWorldDirection(this.fwd),this.fwd.y=0,this.fwd.lengthSq()<1e-6&&this.fwd.set(0,0,1),this.fwd.normalize().applyAxisAngle(new M(0,1,0),this.turnLeft*Math.PI/180),this.center.copy(e.getWorldPosition(new M)).addScaledVector(this.fwd,this.distance),this.side.set(this.fwd.z,0,-this.fwd.x),this.mesh=new ke(new Ee(1,1),mi(this.strength,this.flash),3),this.mesh.name=`Airplanes_lights`,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=7,this.mesh.castShadow=this.mesh.receiveShadow=!1;let t=new N(1,1,1),n=new N(1,.1,.06),r=new N(.2,1,.35);this.mesh.setColorAt(0,t),this.mesh.setColorAt(1,n),this.mesh.setColorAt(2,r),this.mesh.visible=!1,this.root.add(this.mesh)}next(){let e=Math.random()<.5?1:-1,t=this.distance*(.7+Math.random()*.3),n=(Math.random()-.5)*this.distance*.2,r=18+Math.random()*22,i=(Math.random()-.5)*this.distance*.2,a=this.p.copy(this.center).addScaledVector(this.fwd,n),o=a.clone().addScaledVector(this.side,-t*e).addScaledVector(this.fwd,-i),s=a.clone().addScaledVector(this.side,t*e).addScaledVector(this.fwd,i);o.y=s.y=r,this.plane={from:o,to:s,t:0,time:o.distanceTo(s)/4}}update(e){this.clock+=e;let t=(globalThis.__time?.lights??0)*this.glow;if(this.strength.value=t,this.flash.value=this.clock,t<.05){this.mesh.visible=!1;return}if(!this.plane&&(this.wait-=e,this.wait<=0&&this.next(),this.mesh.visible=!1,!this.plane))return;let n=this.plane;if(n.t+=e/n.time,n.t>=1){this.plane=null,this.wait=30+Math.random()*60,this.mesh.visible=!1;return}this.p.lerpVectors(n.from,n.to,n.t),this.d.subVectors(n.to,n.from).normalize(),this.right.set(-this.d.z,0,this.d.x);let r=1.2;this.m.makeScale(1,1,1).setPosition(this.p),this.mesh.setMatrixAt(0,this.m),this.m.setPosition(this.p.x-this.right.x*r,this.p.y,this.p.z-this.right.z*r),this.mesh.setMatrixAt(1,this.m),this.m.setPosition(this.p.x+this.right.x*r,this.p.y,this.p.z+this.right.z*r),this.mesh.setMatrixAt(2,this.m),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=!0}};function mi(e,t){return new W({uniforms:{strength:e,flash:t},vertexShader:`
            varying vec2 vP;
            varying vec3 vC;
            varying float vOn;
            uniform float flash;
            void main() {
                vP = position.xy * 2.0;
                vC = instanceColor;
                bool beacon = gl_InstanceID == 0;
                float ph = fract(flash * 0.9);
                vOn = beacon ? (ph < 0.08 ? 1.0 : 0.0) : 0.55;
                vec4 c = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0);
                float size = (beacon ? 0.0032 : 0.0022) * -c.z;
                c.xy += position.xy * size;
                gl_Position = projectionMatrix * c;
            }`,fragmentShader:`
            uniform float strength;
            varying vec2 vP;
            varying vec3 vC;
            varying float vOn;
            void main() {
                float r = length(vP);
                if (r > 1.0 || vOn <= 0.0) discard;
                float a = exp(-r * r * 6.0) + 0.5 * (1.0 - smoothstep(0.0, 0.25, r));
                gl_FragColor = vec4(vC * a * vOn * strength * 1.4, 1.0);
            }`,blending:2,transparent:!0,depthWrite:!1})}function hi(e,t=`all_colors`){let n=new Set;return e.traverse(e=>{let r=e.material;if(r)for(let e of Array.isArray(r)?r:[r])!e||e.name!==t||n.has(e)||e.__glassGrey||(n.add(e),gi(e))}),n.size}function gi(e){e.__glassGrey=!0;let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
#ifdef USE_MAP
{
    // the glass block of the palette: its blue texels become dark grey
    vec2 gUv = fract( vMapUv );
    vec3 gc = diffuseColor.rgb;
    float gBlue = step( gc.r + 0.06, gc.b ) * step( gc.g + 0.02, gc.b );
    float gIn = step( gUv.x, 0.5 ) * step( 0.6875, gUv.y ) * step( gUv.y, 0.875 );
    float gL = dot( gc, vec3( 0.2126, 0.7152, 0.0722 ) );
    diffuseColor.rgb = mix( gc, vec3( 0.03, 0.033, 0.037 ) + 0.035 * gL, gBlue * gIn );
}
#endif`)};let n=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(n?n():``)+`|glassgrey`,e.needsUpdate=!0}var _i=.2,vi=1.2,yi=2.4,bi=1.5,xi=class{options;root=new H;speed=1;cars=[];shadows;lamps;lampGlow=1;beamGlow=.18;beamLong=2.6;beamWide=2.4;beams;beamNight={value:0};lampNight={value:0};heights;constructor(e,t,n){this.options=e,this.root.name=`MovingTraffic`;let r=e.models.map(t=>e.source.getObjectByName(t)).filter(e=>!!e).map(Si);if(!r.length)return;let i=e.routes.map(e=>Ci(e)),a=new Map;e.routes.forEach((e,t)=>{e.group&&a.set(e.group,Math.max(a.get(e.group)??0,i[t].length))}),e.routes.forEach((e,t)=>{e.group&&(i[t].length=a.get(e.group))}),this.heights=Ti(e.ground,i,t,n);let o=0,s=new Map,c=new Map;e.routes.forEach(e=>{e.group&&c.set(e.group,(c.get(e.group)??0)+e.cars)}),e.routes.forEach((e,t)=>{let n=i[t];for(let t of e.twoWay?[1,-1]:[1]){let i=e.group?e.group+t:``,a=e.group?c.get(e.group):e.cars;for(let c=0;c<e.cars;c++){let l=e.group?s.get(i)??0:c;e.group&&s.set(i,l+1);let u=(l+(t<0?.5:0))/a*n.length;this.cars.push({path:n,route:e,model:r[o++%r.length],s:u,dir:t,ids:[],index:this.cars.length})}}});let l=new Map;for(let e of this.cars)for(let t of e.model.parts){let e=t.material.uuid+`|`+Ei(t.geometry),n=l.get(e);n||l.set(e,n={material:t.material,parts:[]}),n.parts.push(t)}let u=new Map;for(let[e,t]of l){let n=new Map,r=0,i=0;for(let e of t.parts)n.has(e.geometry)||(n.set(e.geometry,-1),r+=e.geometry.attributes.position.count,i+=e.geometry.index?.count??0);let a=new de(t.parts.length,r,i,t.material);a.name=`MovingTraffic_`+(t.material.name||`material`),a.sortObjects=!1,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!0,a.raycast=()=>{};for(let e of n.keys())n.set(e,a.addGeometry(e));this.root.add(a),u.set(e,{batch:a,shapes:n})}for(let e of this.cars)for(let t of e.model.parts){let n=u.get(t.material.uuid+`|`+Ei(t.geometry));e.ids.push({batch:n.batch,id:n.batch.addInstance(n.shapes.get(t.geometry))})}let d=new Ee(1,1).rotateX(-Math.PI/2);this.shadows=new ke(d,ki(e.shadow??.7),this.cars.length),this.shadows.name=`MovingTraffic_shadows`,this.shadows.frustumCulled=!1,this.shadows.castShadow=this.shadows.receiveShadow=!1,this.shadows.raycast=()=>{},this.shadows.renderOrder=1,this.root.add(this.shadows),this.lamps=new ke(new Ee(1,1),Di(this.lampNight),this.cars.length*4),this.lamps.name=`MovingTraffic_lamps`,this.lamps.frustumCulled=!1,this.lamps.castShadow=this.lamps.receiveShadow=!1,this.lamps.raycast=()=>{},this.lamps.renderOrder=6;let f=new N(1,.95,.85),p=new N(1,.08,.04);for(let e of this.cars)for(let t=0;t<4;t++)this.lamps.setColorAt(e.index*4+t,t<2?f:p);this.root.add(this.lamps);let m=new Ee(1,1).rotateX(-Math.PI/2).translate(0,0,.5);this.beams=new ke(m,Oi(this.beamNight),this.cars.length),this.beams.name=`MovingTraffic_beams`,this.beams.frustumCulled=!1,this.beams.castShadow=this.beams.receiveShadow=!1,this.beams.raycast=()=>{},this.beams.renderOrder=2,this.root.add(this.beams),this.update(0)}get count(){return this.cars.length}m=new z;q=new K;pos=new M;scl=new M;lampTurn=new z;zero=new M;one=new M(1,1,1);up=new M(0,1,0);carM=new z;partM=new z;update(e){for(let t of this.cars){let{path:n,route:r}=t;t.s+=t.dir*r.speed*this.speed*e,t.s=(t.s%n.length+n.length)%n.length;let i=1;n.closed||(i=t.s>=n.visible?0:Math.min(1,t.s/vi,(n.visible-t.s)/vi));let a=Math.min(t.s,n.visible-.001)/n.step,o=Math.min(Math.floor(a),n.x.length-2),s=a-o,c=n.x[o]+(n.x[o+1]-n.x[o])*s,l=n.z[o]+(n.z[o+1]-n.z[o])*s,u=Math.max(0,o-2),d=Math.min(n.x.length-1,o+3),f=n.x[d]-n.x[u],p=n.z[d]-n.z[u],m=Math.hypot(f,p)||1;f=f/m*t.dir,p=p/m*t.dir,c+=-p*r.lane,l+=f*r.lane;let h=this.heights(c,l);isFinite(h)||(i=0);let g=Math.atan2(f,p);this.q.setFromAxisAngle(this.up,g);let _=Math.max(i,1e-4);this.carM.compose(this.pos.set(c,isFinite(h)?h:0,l),this.q,this.scl.set(_,_,_)),t.model.parts.forEach((e,n)=>{let r=t.ids[n];r.batch.setMatrixAt(r.id,this.partM.multiplyMatrices(this.carM,e.local)),r.batch.setVisibleAt(r.id,i>0)}),this.m.compose(this.pos.set(c,(isFinite(h)?h:0)+.01,l),this.q,this.scl.set(t.model.width*yi*_,1,t.model.length*bi*_)),this.shadows.setMatrixAt(t.index,this.m);{let e=t.model;this.zero.set(0,0,e.length*.5*_).applyQuaternion(this.q),this.m.compose(this.pos.set(c+this.zero.x,(isFinite(h)?h:0)+.015,l+this.zero.z),this.q,this.scl.set(i>0?e.width*this.beamWide*_:0,1,e.length*this.beamLong*_)),this.beams.setMatrixAt(t.index,this.m)}let v=t.model,y=v.width*.36,b=v.length*.5+.01,x=Math.max(.03,v.height*.28),S=v.width*.32*_;for(let e=0;e<4;e++){let n=(e%2?1:-1)*y,r=e<2?b:-b;this.pos.set(n,x,r).multiplyScalar(_).applyMatrix4(this.lampTurn.compose(this.zero.set(c,isFinite(h)?h:0,l),this.q,this.one)),this.m.makeScale(i>0?S:0,i>0?S:0,1).setPosition(this.pos),this.lamps.setMatrixAt(t.index*4+e,this.m)}}this.shadows.instanceMatrix.needsUpdate=!0;let t=(globalThis.__time?.lights??0)*this.lampGlow;this.lampNight.value=t,this.lamps.visible=t>.01,this.lamps.visible&&(this.lamps.instanceMatrix.needsUpdate=!0),this.beamNight.value=t*this.beamGlow,this.beams.visible=this.beamNight.value>.003,this.beams.visible&&(this.beams.instanceMatrix.needsUpdate=!0)}};function Si(e){e.updateMatrixWorld(!0);let t=e.getWorldScale(new M),n=e.matrixWorld.clone().invert(),r=[],i=new U;e.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry||Array.isArray(t.material))return;let a=new z().multiplyMatrices(n,t.matrixWorld);t.geometry.boundingBox||t.geometry.computeBoundingBox(),i.union(t.geometry.boundingBox.clone().applyMatrix4(a)),r.push({geometry:t.geometry,material:t.material,local:a})});let a=i.getSize(new M),o=a.x>a.z?new z().makeRotationY(-Math.PI/2):new z,s=new z().makeScale(t.x,t.y,t.z).multiply(o).multiply(new z().makeTranslation(-(i.min.x+i.max.x)/2,-i.min.y,-(i.min.z+i.max.z)/2));for(let e of r)e.local.premultiply(s);let c=Math.max(a.x,a.z),l=Math.min(a.x,a.z);return{parts:r,length:c*t.z,width:l*t.x,height:a.y*t.y}}function Ci(e){let t=e.points.map(e=>({x:e[0],z:e[1]}));e.closed&&(t[0].x!==t[t.length-1].x||t[0].z!==t[t.length-1].z)&&t.push({...t[0]});let n=e.corner??.6,r=[],i=t.length;for(let a=0;a<i;a++){let o=!e.closed&&(a===0||a===i-1);if(e.closed&&a===i-1)break;if(o){r.push(t[a]);continue}let s=i-1,c=t[a],l=e.closed?t[(a-1+s)%s]:t[a-1],u=e.closed?t[(a+1)%s]:t[a+1],d=Math.hypot(l.x-c.x,l.z-c.z),f=Math.hypot(u.x-c.x,u.z-c.z),p=Math.min(n,d/2),m=Math.min(n,f/2),h={x:c.x+(l.x-c.x)/d*p,z:c.z+(l.z-c.z)/d*p},g={x:c.x+(u.x-c.x)/f*m,z:c.z+(u.z-c.z)/f*m};for(let e=0;e<=8;e++){let t=e/8,n=1-t;r.push({x:n*n*h.x+2*n*t*c.x+t*t*g.x,z:n*n*h.z+2*n*t*c.z+t*t*g.z})}}e.closed&&r.push({...r[0]});let a=[r[0].x],o=[r[0].z],s=0;for(let e=1;e<r.length;e++){let t=r[e-1],n=r[e],i=Math.hypot(n.x-t.x,n.z-t.z),c=_i-s;for(;c<=i;)a.push(t.x+(n.x-t.x)*c/i),o.push(t.z+(n.z-t.z)*c/i),c+=_i;s=i-(c-_i)}let c=(a.length-1)*_i;return{x:new Float32Array(a),z:new Float32Array(o),step:_i,visible:c,length:c,closed:!!e.closed}}var wi=30;function Ti(e,t,n,r){let i=new U;for(let e of t)for(let t=0;t<e.x.length;t++)i.expandByPoint(new M(e.x[t],0,e.z[t]));i.expandByScalar(2);let a=new U;for(let t of e)a.union(new U().setFromObject(t));let o=a.max.y+1,s=a.min.y-1,c=i.max.x-i.min.x,l=i.max.z-i.min.z,u=Math.max(.1,c/2048,l/2048),d=Math.ceil(c/u),f=Math.ceil(l/u),p=(a.min.y+a.max.y)/2;if(!n.extensions.has(`EXT_color_buffer_float`))return()=>p;let m=new ge(-c/2,c/2,l/2,-l/2,0,o-s);m.position.set((i.min.x+i.max.x)/2,o,(i.min.z+i.max.z)/2),m.up.set(0,0,-1),m.lookAt(m.position.x,s,m.position.z),m.updateMatrixWorld(),m.layers.set(wi);let h=new L(d,f,{type:he}),g=new v({side:2,depthPacking:we}),_=new Float32Array(d*f*4),y=n.getRenderTarget(),b=n.getClearColor(new N),x=n.getClearAlpha(),S=n.shadowMap.autoUpdate,C=r.background,w=r.fog,T=r.overrideMaterial,E=e.map(e=>e.layers.isEnabled(wi));try{for(let t of e)t.layers.enable(wi);r.background=null,r.fog=null,r.overrideMaterial=g,n.shadowMap.autoUpdate=!1,n.setRenderTarget(h),n.setClearColor(0,0),n.clear(),n.render(r,m),n.readRenderTargetPixels(h,0,0,d,f,_)}finally{e.forEach((e,t)=>{E[t]||e.layers.disable(wi)}),r.background=C,r.fog=w,r.overrideMaterial=T,n.shadowMap.autoUpdate=S,n.setRenderTarget(y),n.setClearColor(b,x),h.dispose(),g.dispose()}let D=new M;return(e,t)=>{D.set(e,0,t).project(m);let n=Math.floor((D.x*.5+.5)*d),r=Math.floor((D.y*.5+.5)*f);if(n<0||r<0||n>=d||r>=f)return NaN;let i=_[(r*d+n)*4];return i>0?o-(1-i)*(o-s):NaN}}function Ei(e){return Object.keys(e.attributes).sort().map(t=>{let n=e.attributes[t];return`${t}:${n.itemSize}${n.normalized?`n`:``}${n.array?.constructor?.name??`?`}`}).join(`,`)+(e.index?`|i`:`|n`)}function Di(e){return new W({uniforms:{night:e},vertexShader:`
            varying vec2 vP;
            varying vec3 vC;
            void main() {
                vP = position.xy * 2.0;
                vC = instanceColor;
                vec4 c = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0);
                float size = length(instanceMatrix[0].xyz);
                if (size > 0.0) size = max(size, 0.0028 * -c.z);   // far away a lamp keeps a few pixels (it vanished)
                c.xy += position.xy * size;
                gl_Position = projectionMatrix * c;
            }`,fragmentShader:`
            uniform float night;
            varying vec2 vP;
            varying vec3 vC;
            void main() {
                float r = length(vP);
                if (r > 1.0) discard;
                float a = exp(-r * r * 6.0) + 0.6 * (1.0 - smoothstep(0.0, 0.25, r));
                gl_FragColor = vec4(vC * a * night * 1.5, 1.0);
            }`,blending:2,transparent:!0,depthWrite:!1})}function Oi(e){return new W({uniforms:{strength:e},vertexShader:`
            varying vec2 vP;
            void main() {
                vP = vec2(position.x * 2.0, position.z);   // across -1..1, along 0 (at the vehicle) .. 1
                gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            }`,fragmentShader:`
            uniform float strength;
            varying vec2 vP;
            void main() {
                float f = clamp(vP.y, 0.0, 1.0);          // (pow of a value below 0 = NaN: it blacked out the whole picture through the bloom)
                // 12-29: two beams, one from each lamp (lamps at 0.3 of the half width), weak in the middle at the
                // start; they widen and run into each other further out
                float c = 0.3 - 0.22 * f, w = 0.12 + 1.0 * f;   // ("more merged")
                float across = min(1.0, (1.0 - smoothstep(0.0, w, abs(vP.x - c))) + (1.0 - smoothstep(0.0, w, abs(vP.x + c))));
                float along = pow(1.0 - f, 2.0) * smoothstep(0.0, 0.15, f);
                float a = across * along * strength;
                if (a < 0.002) discard;
                gl_FragColor = vec4(vec3(1.0, 0.92, 0.75) * a, 1.0);
            }`,blending:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function ki(e){return new W({uniforms:{opacity:{value:e},footprint:{value:[1/yi,1/bi]}},vertexShader:`
            varying vec2 vP;
            void main() {
                vP = position.xz * 2.0;
                gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            }`,fragmentShader:`
            uniform float opacity;
            uniform vec2 footprint;
            varying vec2 vP;
            void main() {
                vec2 q = max(abs(vP) - footprint, 0.0) / (1.0 - footprint);   // 0 on the footprint, 1 at the edge
                float a = 1.0 - smoothstep(0.0, 1.0, length(q));
                gl_FragColor = vec4(0.0, 0.0, 0.0, opacity * a * a);
            }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}var Ai={strength:{value:1},marksMap:{value:new y(new Uint8Array([0]),1,1,re)},marksArea:{value:new F(0,0,1,1)},marks:{value:1.8}};Ai.marksMap.value.needsUpdate=!0;function ji(e){for(let t of e){let e=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{e?.call(t,n,r),n.uniforms.groundDetail=Ai.strength,n.uniforms.groundMarksMap=Ai.marksMap,n.uniforms.groundMarksArea=Ai.marksArea,n.uniforms.groundMarks=Ai.marks,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGroundW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vGroundW = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+Mi).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = groundDetailApply( diffuseColor.rgb, vGroundW.xz );`)};let n=t.customProgramCacheKey.bind(t);t.customProgramCacheKey=()=>n()+`|ground2`,t.needsUpdate=!0}globalThis.__groundDetail=Ai}var Mi=`
varying vec3 vGroundW;
uniform float groundDetail;
uniform sampler2D groundMarksMap;
uniform vec4 groundMarksArea;
uniform float groundMarks;

float gdHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
vec2 gdHash2( vec2 p ) { return fract( sin( vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) ) ) * 43758.5453 ); }
float gdNoise( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    vec2 u = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( gdHash( i ), gdHash( i + vec2( 1.0, 0.0 ) ), u.x ), mix( gdHash( i + vec2( 0.0, 1.0 ) ), gdHash( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
}
float gdFbm( vec2 p ) { return gdNoise( p ) * 0.55 + gdNoise( p * 2.07 + 13.1 ) * 0.3 + gdNoise( p * 4.13 + 7.7 ) * 0.15; }

vec3 groundDetailApply( vec3 albedo, vec2 w ) {
    if ( groundDetail <= 0.0 ) return albedo;
    // grey and not dark = paved
    float hi = max( albedo.r, max( albedo.g, albedo.b ) ), lo = min( albedo.r, min( albedo.g, albedo.b ) );
    float paved = ( 1.0 - smoothstep( 0.03, 0.08, hi - lo ) ) * smoothstep( 0.06, 0.14, hi );
    if ( groundDetail > 9.0 ) return mix( albedo, vec3( 1.0, 0.0, 0.0 ), paved );     // 10: show where it applies
    if ( paved <= 0.0 ) return albedo;

    float k = 1.0;
    // large patches of older / newer surface
    float big = gdFbm( w * 0.18 );
    k *= mix( 0.76, 1.1, big );
    vec3 tint = mix( vec3( 1.04, 1.0, 0.95 ), vec3( 0.97, 1.0, 1.04 ), gdNoise( w * 0.11 + 31.0 ) );

    // repair patches: in some cells of a 1.4 unit grid, a rectangle of darker asphalt
    vec2 cell = floor( w / 1.4 ), f = fract( w / 1.4 );
    vec2 r = gdHash2( cell );
    if ( r.x < 0.22 ) {
        vec2 size = 0.12 + 0.3 * gdHash2( cell + 5.3 );           // half sizes (cell units)
        vec2 c = 0.5 + ( r - 0.5 ) * 0.3;
        vec2 d = abs( f - c ) - size;
        float inside = 1.0 - smoothstep( -0.01, 0.01, max( d.x, d.y ) );
        k *= mix( 1.0, 0.68 + 0.1 * r.y, inside );
    }

    // oil and water stains: soft dark spots in some cells of a 0.5 unit grid
    vec2 sc = floor( w / 0.5 ), sf = fract( w / 0.5 );
    vec2 sr = gdHash2( sc + 17.0 );
    if ( sr.x < 0.12 ) {
        vec2 o = 0.3 + 0.4 * gdHash2( sc + 3.1 );
        float rad = 0.12 + 0.22 * sr.y;
        float spot = 1.0 - smoothstep( rad * 0.3, rad, length( sf - o ) + ( gdNoise( w * 9.0 ) - 0.5 ) * 0.12 );
        k *= 1.0 - 0.35 * spot;
    }

    // tyre marks
    vec2 muv = ( w - groundMarksArea.xy ) / groundMarksArea.zw;
    if ( muv.x > 0.0 && muv.y > 0.0 && muv.x < 1.0 && muv.y < 1.0 )
        k *= 1.0 - 0.6 * clamp( texture2D( groundMarksMap, muv ).r * groundMarks, 0.0, 1.0 );

    // fine grain
    k *= 0.94 + 0.1 * gdNoise( w * 14.0 );

    vec3 detailed = albedo * k * tint;
    return mix( albedo, detailed, paved * clamp( groundDetail, 0.0, 1.5 ) );
}
`,Ni=2048,Pi=2.6,Fi=e=>Math.min(1,e*Pi),Ii=.2,Li=2.5,Ri=.5;function zi(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Bi(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0,o=(e,t)=>{n=Math.min(n,e),i=Math.max(i,e),r=Math.min(r,t),a=Math.max(a,t)};for(let t of e)for(let[e,n]of t.points)o(e,n);for(let e of t)o(e.box[0],e.box[1]),o(e.box[2],e.box[3]);n-=3,r-=3,i+=3,a+=3;let s=i-n,c=a-r,l=Ni/Math.max(s,c),u=Math.ceil(s*l),d=Math.ceil(c*l),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);p.fillStyle=`#000`,p.fillRect(0,0,u,d),p.strokeStyle=`#fff`,p.lineCap=`round`,p.lineJoin=`round`;let m=e=>(e-n)*l,h=e=>(e-r)*l,g=zi(1229);for(let t of e){let e=Ci(t),n=e.x.length,r=t.twoWay?[t.lane,-t.lane]:[t.lane];for(let t of r)for(let[r,i,a]of[[-.13,.07,.2],[.13,.07,.2],[0,.04,.13]]){let o=Array.from({length:Math.ceil(n*Ii/Li)+2},()=>g()),s=e=>{let t=e*Ii/Li,n=Math.floor(t),r=t-n,i=r*r*(3-2*r);return o[n]*(1-i)+o[n+1]*i};for(let o=0;o<n-1;o+=3){let c=Math.max(0,(s(o)-Ri)/.5);if(!(c<=.02)){p.globalAlpha=Fi(a*c*(.7+.6*g())),p.lineWidth=i*l,p.beginPath();for(let i=o;i<=Math.min(n-1,o+3);i++){let a=Math.max(0,i-2),s=Math.min(n-1,i+2),c=e.x[s]-e.x[a],l=e.z[s]-e.z[a],u=Math.hypot(c,l)||1;c/=u,l/=u;let d=t+r,f=e.x[i]-l*d,g=e.z[i]+c*d;i===o?p.moveTo(m(f),h(g)):p.lineTo(m(f),h(g))}p.stroke()}}}let i=t.points,a=i.length;for(let e=0;e<a;e++){if(!t.closed&&(e===0||e===a-1))continue;let n=i[e],r=i[(e-1+a)%a],o=i[(e+1)%a],s=r[0]-n[0],c=r[1]-n[1],u=o[0]-n[0],d=o[1]-n[1],f=Math.hypot(s,c),_=Math.hypot(u,d);if(!(Math.abs(Math.atan2(s*d-c*u,s*u+c*d))>2.8)){for(let e=0;e<4;e++){let e=.5+g()*1,t=.5+g()*1,r=n[0]+s/f*Math.min(e,f/2),i=n[1]+c/f*Math.min(e,f/2),a=n[0]+u/_*Math.min(t,_/2),o=n[1]+d/_*Math.min(t,_/2),v=(g()-.5)*.5,y=(g()-.5)*.5;p.globalAlpha=Fi(.06+g()*.1),p.lineWidth=.05*l,p.beginPath(),p.moveTo(m(r+v*.4),h(i+y*.4)),p.quadraticCurveTo(m(n[0]+v),h(n[1]+y),m(a+v*.4),h(o+y*.4)),p.stroke()}if(g()<.5){let e=-s/f,r=-c/f,i=.8+g()*1.2,a=.3+g()*.4,o=t.lane*(g()<.5?1:-1),u=n[0]-e*i-r*o,d=n[1]-r*i+e*o;p.globalAlpha=Fi(.25+g()*.15),p.lineWidth=.04*l;for(let t of[-.12,.12]){let n=-r*t,i=e*t;p.beginPath(),p.moveTo(m(u+n),h(d+i)),p.lineTo(m(u+n+e*a),h(d+i+r*a)),p.stroke()}}}}}for(let e of t){let[t,n,r,i]=e.box;for(let a=0;a<e.count;a++){let e=t+g()*(r-t),a=n+g()*(i-n),o=.4+g()*.9,s=g()*Math.PI*2,c=.6+g()*1.2;p.globalAlpha=Fi(.06+g()*.1),p.lineWidth=.045*l;for(let t of[-.12,.12])p.beginPath(),p.arc(m(e),h(a),(o+t)*l,s,s+c),p.stroke()}}let _=document.createElement(`canvas`);_.width=u,_.height=d;let v=_.getContext(`2d`);v.filter=`blur(1px)`,v.drawImage(f,0,0);let b=v.getImageData(0,0,u,d).data,x=new Uint8Array(u*d);for(let e=0;e<x.length;e++)x[e]=b[e*4];let w=new y(x,u,d,re,S);return w.unpackAlignment=1,w.wrapS=w.wrapT=C,w.magFilter=D,w.minFilter=R,w.generateMipmaps=!0,w.needsUpdate=!0,Ai.marksMap.value=w,Ai.marksArea.value.set(n,r,u/l,d/l),w}var Z={idleFps:30,idleAfter:2,idle:!1,enabled:!0};function Vi(e){let t=new URLSearchParams(location.search);Z.enabled=t.get(`idle`)!==`off`;let n=e.targetFrameRate,r=0,i=()=>{r=performance.now(),Z.idle&&a(!1)};for(let e of[`pointerdown`,`pointermove`,`pointerup`,`wheel`,`touchstart`,`touchmove`,`keydown`])window.addEventListener(e,i,{passive:!0,capture:!0});let a=t=>{Z.idle=t,e.targetFrameRate=t?Z.idleFps:n},s=new Float64Array(16);o(()=>{let t=e.mainCamera;if(t){let e=t.matrixWorld.elements,n=!1;for(let t=0;t<16;t++)Math.abs(s[t]-e[t])>1e-5&&(n=!0,s[t]=e[t]);n&&i()}let n=Z.enabled&&performance.now()-r>Z.idleAfter*1e3;n!==Z.idle&&a(n)}),globalThis.__pacing=Z,t.has(`stats`)&&Hi(e)}function Hi(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;left:250px;bottom:6px;z-index:960;padding:6px 9px;border-radius:6px;background:rgba(15,20,30,0.78);color:#e8eef8;font:500 11px/1.45 ui-monospace,Consolas,monospace;white-space:pre;pointer-events:none;`,document.body.appendChild(t);let n=0,r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=e=>r(t=>{let r=performance.now();try{e(t)}finally{n+=performance.now()-r}});let i=e.renderer.info;i.autoReset=!1;let o=0,s=0,c=performance.now();a(()=>{o++,s+=i.render.calls,i.reset()}),setInterval(()=>{let r=performance.now(),i=(r-c)/1e3,a=globalThis.__aa,l=globalThis.__water,u=a?.gpuMs>=0?`${a.gpuMs.toFixed(1)} ms`:`-`,d=l?.mirrorStats;t.textContent=`${(o/i).toFixed(0)} fps${Z.idle?` (idle `+Z.idleFps+`)`:``}\ncpu  ${o?(n/o).toFixed(1):`-`} ms / frame\ngpu  ${u}\ndraw ${o?Math.round(s/o):`-`} calls\n`+(d?`water mirror ${d.perSecond}/s, ${d.skipped} left out\n`:``)+`${e.renderer.domElement.width} x ${e.renderer.domElement.height}`,o=0,s=0,n=0,c=r},1e3)}var Ui=new URLSearchParams(location.search).has(`shaderlog`),Wi=[];if(Ui){globalThis.__shaderLog=Wi,globalThis.__shaderLogSummary=()=>{let e={};for(let t of Wi){let n=`env ${t.env||`-`} | sun ${t.dirLights}/${t.dirShadows} | ${t.colorSpace} | ${t.from}`;e[n]=(e[n]??0)+1}return Object.entries(e).sort((e,t)=>t[1]-e[1])};let e=()=>{let t=document.querySelector(`needle-engine`)?.context,n=t?.renderer,r=n?.info?.programs;if(!r){setTimeout(e,5);return}let i=r.push.bind(r);r.push=(...e)=>{for(let r of e){let e=String(r.cacheKey??``).split(`,`),i=(Error().stack??``).split(`
`).slice(2,24).map(e=>e.trim().replace(/^at /,``).replace(/\s*\(.*$/,``)).filter(e=>e&&!/^(Array|Object)\./.test(e)),a=t.scene?.environment,o=a?.image??a?.source?.data;Wi.push({t:Math.round(performance.now()),name:r.name??``,colorSpace:e[4]??``,env:e[6]??``,dirLights:e[35]??``,dirShadows:e[41]??``,target:n.getRenderTarget()?.texture?.name||(n.getRenderTarget()?`render target`:`screen`),sceneEnv:a?`${a.name} ${o?.height}`:`none`,from:i.slice(0,4).join(` < `),full:i.join(` < `)})}return i(...e)},console.log(`[ShaderLog] recording shader builds: __shaderLog, __shaderLogSummary()`)};e()}if(new URLSearchParams(location.search).has(`starttimes`)){let e=r,n=h,i=t,a={};globalThis.__startTimes=()=>Object.entries(a).filter(e=>e[1]>=0).sort((e,t)=>t[1]-e[1]).map(([e,t])=>`${Math.round(t)} ms  ${e}`);let o=()=>{for(let[t,n]of e._types){let e=n?.prototype;if(e)for(let n of[`awake`,`onEnable`,`start`,`update`]){if(!Object.prototype.hasOwnProperty.call(e,n)||typeof e[n]!=`function`)continue;let r=e[n];if(r.__timed)continue;let i=0;e[n]=function(...e){if(n===`update`&&++i>3)return r.apply(this,e);let o=performance.now();try{return r.apply(this,e)}finally{let e=`${t}.${n}`;a[e]=(a[e]??0)+performance.now()-o}},e[n].__timed=!0}}};o(),globalThis.__startTimesTypes=e._types.size,n.registerCallback(i.ContextCreationStart,o)}var Gi=new URLSearchParams(location.search),Ki=Gi.get(`kick`)!==`off`,qi=Number(Gi.get(`cap`)??(document.getElementById(`loading`)?1024:0)),Ji=Gi.get(`meshes`)!==`now`,Yi=Ki,Xi=Gi.get(`sharp`)===`off`?null:/^TS_|Trim|^Lemon |^Area_Buildings|_APT_/i;function Zi(){Gi.get(`lift`)!==`off`&&(Yi=!1,$i())}var Qi=null;function $i(){let e=Qi;if(!Xi||!e)return;let t=new Set;e.scene.traverse(e=>{let n=e;if(n.isMesh)for(let e of Array.isArray(n.material)?n.material:[n.material])e&&!t.has(e)&&(Xi.test(e.name??``)||Xi.test(e.map?.name??``))&&(t.add(e),je.assignTextureLOD(e,0)?.catch?.(()=>{}))})}Ki&&p(e=>{Qi=e;let t=e.lodsManager?.manager;!t?.calculateLodLevel||!t?.updateLODs?console.warn(`[LoadKick] progressive loader not found - nothing changed`):(ea(t),ta(e,t))},{once:!0});function ea(e){let t=e.calculateLodLevel.bind(e);e.calculateLodLevel=(e,n,r,i,a)=>{if(t(e,n,r,i,a),!Yi){let e=n.material;Xi&&a.texture_lod>0&&e&&!Array.isArray(e)&&(Xi.test(e.name??``)||Xi.test(e.map?.name??``))&&(a.texture_lod=0);return}if(Ji&&(a.mesh_lod=-1),a.texture_lod<0||!n.material)return;if(qi<=0){a.texture_lod=-1;return}let o=je.getMaterialMinMaxLODsCount(n.material)?.lods;if(!o?.length)return;let s=Math.round(a.texture_lod);for(;s<o.length-1&&o[s]?.max_height>qi;)s++;a.texture_lod=s}}function ta(e,t){let n=e.mainCamera;if(!n)return;let r=new Se,i=new z,a=[];e.scene.updateMatrixWorld(!0),n.updateMatrixWorld?.(!0),i.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.setFromProjectionMatrix(i),e.scene.traverseVisible(e=>{let t=e;t.isMesh&&t.material&&t.geometry&&(!t.isInstancedMesh&&!t.isBatchedMesh&&(t.geometry.boundingSphere??t.geometry.computeBoundingSphere(),t.frustumCulled&&!r.intersectsObject(t))||a.push(t))});let o=performance.now();t.projectionScreenMatrix?.copy?.(i);let s=0,c=()=>{t.projectionScreenMatrix?.copy?.(i);for(let r of a)try{t.updateLODs(e.scene,n,r,t.targetTriangleDensity)}catch{}++s};for(;s<4;)c();globalThis.__loadKick={meshes:a.length,ms:Math.round(performance.now()-o),at:Math.round(o)}}var na=12,ra=10,ia=600,aa=.25,oa=1,sa=document.getElementById(`loading`),ca=sa?.querySelector(`.loading-fill`)??null,la=0,ua=0,da=!1;function fa(e){ua=Math.max(ua,Math.min(1,e))}function pa(e,t,n,r=6){let i=(performance.now()-n)/1e3;fa(e+(t-e)*(1-Math.exp(-i/r)))}function ma(){sa&&ca&&(la+=(ua-la)*(da?.5:.08),ua-la<5e-4&&(la=ua),ca.style.width=`${(la*100).toFixed(2)}%`,sa.setAttribute(`aria-valuenow`,String(Math.round(la*100))),da&&la>=.999?(sa.classList.add(`done`),setTimeout(()=>{sa.remove(),Zi()},400)):requestAnimationFrame(ma))}var Q={},ha=e=>{Q[e]=Math.round(performance.now())},ga=[];globalThis.__longTasks=ga;try{new PerformanceObserver(e=>{for(let t of e.getEntries())ga.push({start:t.startTime,ms:t.duration})}).observe({type:`longtask`,buffered:!0})}catch{}p(()=>ha(`scene`));var _a=!1;a(e=>{_a||Q.scene===void 0||(e.renderer?.info?.render?.calls??0)>0&&(_a=!0,ha(`drawn`))});var va=new URLSearchParams(location.search).get(`warmup`)??`ours`,ya=3,ba=3e3,xa=new URLSearchParams(location.search).get(`hold`)!==`off`;if(xa){let e=null;(va===`ours`||va===`none`)&&h.registerCallback(t.ContextCreationStart,e=>{e.context.renderer.compileAsync=()=>Promise.resolve()}),s(t=>{let n=t;n.renderNow=()=>!1;let r=setTimeout(()=>e?.(),ba);e=()=>{clearTimeout(r),Object.prototype.hasOwnProperty.call(n,`renderNow`)&&delete n.renderNow,Object.prototype.hasOwnProperty.call(n.renderer,`compileAsync`)&&delete n.renderer.compileAsync,ha(`firstFrame`),e=null}},{once:!0}),p(()=>{let t=0,n=()=>{e&&(++t>=ya?e():requestAnimationFrame(n))};requestAnimationFrame(n)},{once:!0})}function Sa(e){ha(`ready`);let t=performance.getEntriesByType(`navigation`)[0];t&&(Q.page=Math.round(t.responseEnd));let n=ga.filter(e=>e.start<Q.ready);Q.frozenMs=Math.round(n.reduce((e,t)=>e+t.ms,0)),Q.longestMs=Math.round(Math.max(0,...n.map(e=>e.ms)));let r=e=>Q[e]===void 0?``:`${e} ${(Q[e]/1e3).toFixed(1)} s`,i=Object.keys(Q).filter(e=>/^(textures|shaders)\d$/.test(e));console.log(`[Load] ${[r(`page`),r(`scene`),r(`firstFrame`),...i.map(r),r(`ready`)].filter(Boolean).join(`, `)}, frozen ${(Q.frozenMs/1e3).toFixed(1)} s in total (longest ${(Q.longestMs/1e3).toFixed(1)} s) (${e})`),globalThis.__loadTimes=Q}if(!sa||!ca||new URLSearchParams(location.search).get(`loading`)===`off`){sa?.remove();let e=!1,t=()=>{e||(e=!0,ha(`lifted`),Zi(),setTimeout(()=>Sa(`no loading screen`),3e3))};p(()=>{let n=0,r=()=>{e||((Q.firstFrame!==void 0||!xa)&&++n>=2?setTimeout(t,300):requestAnimationFrame(r))};requestAnimationFrame(r),setTimeout(t,5e3)},{once:!0})}else{requestAnimationFrame(ma);let e=()=>{let n=document.querySelector(`needle-engine`);fa(.55*(typeof n?.loadingProgress01==`number`?n.loadingProgress01:0)),t||requestAnimationFrame(e)},t=!1;requestAnimationFrame(e),p(e=>{t=!0,fa(.55);let n=performance.now(),r=setTimeout(()=>i(`gave up waiting`),na*1e3),i=e=>{da||(clearTimeout(r),da=!0,fa(1),console.log(`[Loading] ready after ${((performance.now()-n)/1e3).toFixed(1)} s (${e})`),Sa(e))};(async()=>{for(let t=0;t<oa;t++){if(await ja(e),ha(`textures`+t),await Pa(e),ha(`shaders`+t),t===0)return`first view ready, details fill in after`;if(!await Na(e))return`textures and effects ready`}return`still loading details after ${oa} passes`})().then(e=>i(e)).catch(e=>{console.warn(`[Loading]`,e),i(`error while waiting`)})})}var Ca=!1,wa=15e3,Ta=/\.(glb|gltf|bin|ktx2|webp|png|jpe?g)(\?|#|$)/i,Ea=new Map;(function(){let e=globalThis.fetch;if(typeof e==`function`){globalThis.fetch=function(t,n){let r=``;try{r=new URL(typeof t==`string`||t instanceof URL?t:t.url,location.href).href}catch{}let i=r&&Ta.test(r);i&&Ea.set(r,performance.now());let a=e.call(this,t,n);return i&&a.catch(()=>Ea.delete(r)),a};try{new PerformanceObserver(e=>{for(let t of e.getEntries())Ea.delete(t.name)}).observe({type:`resource`,buffered:!1})}catch{}}})();function Da(){let e=performance.now();for(let[t,n]of Ea)e-n>wa&&Ea.delete(t);return Ea.size}var Oa=Number(new URLSearchParams(location.search).get(`texwait`)??0),ka=150,Aa=6;async function ja(e){let t=performance.now(),n=!0,r=()=>{n&&(pa(.55,.85,t,8),requestAnimationFrame(r))};requestAnimationFrame(r);let i=performance.now(),a=0,o=Ma(e,()=>{i=performance.now(),a=0});try{await new Promise(e=>{let t=()=>{let n=Q.firstFrame!==void 0||!xa;!n||Da()>0?(i=performance.now(),a=0):a++,n&&Q.firstFrame!==void 0&&performance.now()-Q.firstFrame>=Oa||a>=Aa&&performance.now()-i>ka?e():requestAnimationFrame(t)};requestAnimationFrame(t)})}finally{n=!1,o()}fa(.85)}function Ma(e,t){let n=(e.lodsManager?.manager)?.addEventListener?.(`changed`,t),r=null;try{r=new PerformanceObserver(e=>{e.getEntries().some(e=>/\.(glb|gltf|bin|ktx2|webp|png|jpe?g)(\?|#|$)/i.test(e.name))&&t()}),r.observe({type:`resource`,buffered:!1})}catch{r=null}return()=>{typeof n==`function`&&n(),r?.disconnect()}}async function Na(e){let t=!1,n=Ma(e,()=>{t=!0});return await new Promise(e=>setTimeout(e,ia)),n(),t}async function Pa(e){let t=e.renderer,n=performance.now(),r=!0,i=()=>{r&&(pa(.85,.99,n,3),requestAnimationFrame(i))};requestAnimationFrame(i);try{(va===`all`||va===`ours`)&&!Ca&&t.compileAsync&&e.mainCamera&&await t.compileAsync(e.scene,e.mainCamera),Ca=!0}catch(e){console.warn(`[Loading] compiling ahead failed, waiting for the frames instead`,e)}await new Promise(e=>{let n=-1,r=0,i=performance.now(),a=()=>{let o=performance.now(),s=(o-i)/1e3>aa&&!document.hidden;i=o;let c=t.info?.programs?.length??0;c!==n||s?(n=c,r=0):r++,r>=ra?e():requestAnimationFrame(a)};requestAnimationFrame(a)}),r=!1}var Fa=`KHR_materials_pbrSpecularGlossiness`,Ia=.55,La=class{parser;name=Fa;constructor(e){this.parser=e}extendMaterialParams(e,t){let n=this.parser.json.materials?.[e],r=n?.extensions?.[Fa];if(!r){let e=n?.pbrMetallicRoughness;return e&&e.metallicFactor===0&&(e.roughnessFactor??1)<.05&&!e.metallicRoughnessTexture&&(t.roughness=Ia),null}let i=r.diffuseFactor??[1,1,1,1];t.color=new N().setRGB(i[0],i[1],i[2],b),t.opacity=i[3],t.metalness=0,t.roughness=Math.max(Ia,1-(r.glossinessFactor??1));let a=[];return r.diffuseTexture!==void 0&&a.push(this.parser.assignTexture(t,`map`,r.diffuseTexture,ue)),Promise.all(a)}};Me({name:`SpecGlossMaterials`,onImport:e=>{e.register(e=>new La(e))}});var Ra=`lightMapTexel.rgb *= lightMapTexel.a * 8.;`,za=`lightMapTexel = conv_sRGBToLinear(lightMapTexel);`,Ba=`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );`,Va=[`AIDT_01`];if(new URLSearchParams(location.search).get(`lightmap`)===`needle`)console.log(`[UnityLightmapFix] disabled (?lightmap=needle)`);else{let e=G.lights_fragment_maps;e.includes(Ra)&&e.includes(za)?(e=e.replace(Ra,`lightMapTexel.rgb *= 34.493242 * pow( lightMapTexel.a, 2.2 ) * PI; // Unity RGBM (linear) + Lambert PI`).replace(za,``),G.lights_fragment_maps=e):console.warn(`[UnityLightmapFix] Needle's lightmap decode not found - Needle version changed? Lightmap decode not patched.`);let t=`iblIrradiance += getIBLIrradiance( geometryNormal );`;e=G.lights_fragment_maps,e.includes(t)?G.lights_fragment_maps=e.replace(t,`
#ifndef USE_LIGHTMAP
		iblIrradiance += getIBLIrradiance( geometryNormal );
#endif`):console.warn(`[UnityLightmapFix] IBL diffuse line not found - lightmapped objects still get probe diffuse light.`);let n=G.lights_fragment_begin;n.includes(Ba)?G.lights_fragment_begin=n.replace(Ba,`
#ifdef USE_LIGHTMAP
	vec3 irradiance = vec3( 0.0 ); // ambient is already baked into the lightmap (Unity behaviour)
#else
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#endif`):console.warn(`[UnityLightmapFix] ambient line not found - lightmapped objects still get ambient light.`);let r=globalThis[`needle:codegen_files`]??[],i=Va.some(e=>r.some(t=>t.includes(e))),a=new URLSearchParams(location.search).get(`sun`)===`double`;if(i&&!a){let e=`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`,t=G.lights_fragment_begin;t.includes(e)?(G.lights_fragment_begin=t.replace(e,e+` && ! defined( USE_LIGHTMAP )`),console.log(`[UnityLightmapFix] Subtractive scene: lightmapped objects skip the realtime sun`)):console.warn(`[UnityLightmapFix] directional light loop not found - lightmapped objects are lit by the sun twice.`)}}{let e=Ne.getStartInstanceCount;Ne.getStartInstanceCount=t=>/^Lemon_Tree/i.test(t.name)?64:e(t)}var Ha=new URLSearchParams(location.search).has(`starttimes`),Ua=globalThis.__onStartTimes??={},$=(e,t)=>{if(!Ha)return p(e,t);let n=(Error().stack??``).split(`
`)[2]?.match(/main\.ts[^:]*:(\d+)/)?.[1]??`?`;return p(t=>{let r=performance.now();try{return e(t)}finally{Ua[`main.ts:`+n]=Math.round(performance.now()-r)}},t)},Wa={AIDT_01:.002},Ga={AIDT_01:{density:.0025,color:0xbdd4f0,skyColor:0xccdcef,skyHorizon:.35,skyZenith:.07,skyFalloffDeg:9}},Ka=!0;$(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(Wa).find(e=>t.some(t=>t.includes(e)));if(!n||!e.scene.fog)return;let r=new ve(e.scene.fog.color,Wa[n]);if(e.scene.fog=r,!Ga[n])return;let i=new at(e,r,Ga[n]),a=new URLSearchParams(location.search).get(`haze`);i.set(a===`on`||a!==`off`&&Ka),o(()=>i.update()),window.addEventListener(`keydown`,e=>{if(e.code!==`KeyM`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&i.toggle()}),globalThis.__haze=i});var qa=`Main_Camera`,Ja=[`Plant_Camera`,`Office_Camera`];$(e=>{let t=[...new Set([...Ja,...Ao.flatMap(e=>e.camera?[e.camera]:[])])].map(t=>e.scene.getObjectByName(t)).filter(e=>!!e);for(let e of t)for(let t of[...e.userData?.components??[]])typeof t.enabled==`boolean`&&(t.enabled=!1);let r=e.scene.getObjectByName(qa)?.getComponent(n)??null;r||e.scene.traverse(e=>{!r&&!t.includes(e)&&(r=e.getComponent(n)??null)}),r&&e.mainCameraComponent!==r&&e.setCurrentCamera(r)}),$(e=>{let t=e.mainCamera;if(!t)return;let n=t.getComponent(l);n&&(n.enabled=!1),t.getComponent(Qe)||t.addComponent(Qe)}),$(e=>{for(let t of e.scene.getComponentsInChildren(Ge))kr.isNeeded(t)&&!t.gameObject.getComponent(kr)&&t.gameObject.addComponent(kr)}),$(e=>{let t=e.scene.getComponentsInChildren(Pe);for(let e of t)e.__lightmapIntensityScale=!1;t.length&&g(e.scene,Mr)});var Ya=.2;$(e=>{let t=0,n=!1;for(let r of e.scene.getComponentsInChildren(He))for(let e of r.sharedProfile?.components??[]){let r=e;r.postExposure!==void 0&&(t=Number(r.postExposure.value)||0),e instanceof Be&&r.active!==!1&&(n=Number(r.mode?.value??r.mode)===2)}let r=new URLSearchParams(location.search).get(`ev`),i=r!==null&&isFinite(Number(r))?Number(r):Ya,a=2**(t+i)*(n?.6:1),s=()=>2**Oo.look.exposure*(n?.6:1);o(e=>{e.renderer.toneMappingExposure=J.inside?s():a*(globalThis.__time?.exposure??1)})});var Xa={AIDT_01:{radius:.6,falloff:1,intensity:4}};$(e=>{if(new URLSearchParams(location.search).get(`ao`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(Xa).find(e=>t.some(t=>t.includes(e))),r=e.scene.getComponentsInChildren(He).find(e=>e.sharedProfile);if(!n||!r)return;let i=Xa[n],a=new ze;a.quality=Ve.High,a.screenspaceRadius=!1,a.aoRadius.value=i.radius,a.falloff.value=i.falloff,a.intensity.value=i.intensity,r.addEffect(a),globalThis.__ao=a});var Za={AIDT_01:{materials:/^(TS_LandMark[A-D]_Inst|Area_Buildings_APT_Inst)( \d+)?$/,factor:.3}};$(e=>{if(new URLSearchParams(location.search).get(`metal`)===`unity`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(Za).find(e=>t.some(t=>t.includes(e)));if(!n)return;let{materials:r,factor:i}=Za[n],a=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])e&&!a.has(e)&&typeof e.metalness==`number`&&r.test(e.name)&&(a.add(e),e.metalness*=i)})});var Qa=[`AIDT_01`];$(e=>{if(new URLSearchParams(location.search).get(`water`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[];Qa.some(e=>t.some(t=>t.includes(e)))&&e.scene.getObjectByName(`water`)&&(globalThis.__water=g(e.scene,gt))});var $a={AIDT_01:{name:`Area_Horizon`,below:-5,to:-9}};$(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($a).find(e=>t.some(t=>t.includes(e)));if(!n)return;let{name:r,below:i,to:a}=$a[n],o=e.scene.getObjectByName(r);if(!o?.isMesh)return;o.updateWorldMatrix(!0,!1);let s=o.matrixWorld.clone().invert(),c=o.geometry.attributes.position,l=o.position.clone(),u=0;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e).applyMatrix4(o.matrixWorld),l.y>=i||(l.y=a,l.applyMatrix4(s),c.setXYZ(e,l.x,l.y,l.z),u++);c.needsUpdate=!0,o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),globalThis.__horizonMoved=u});var eo={AIDT_01:[`car`]},to=[{name:/^bus/i,scale:.135},{name:/^car/i,scale:.145},{name:/^van/i,scale:.16},{name:/^truck/i,scale:.155}];$(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(eo).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=new URLSearchParams(location.search).get(`vehicles`),i={merge:r!==`raw`,mergeCopies:r===`merged`,sizes:r===`scaled`?to:[],scene:e.scene,renderer:e.renderer},a=[];for(let t of eo[n]){let n=e.scene.getObjectByName(t);n&&a.push(Qr(n,i))}globalThis.__vehicles=a}),$(e=>{new URLSearchParams(location.search).get(`ground`)!==`off`&&(ji([`LandMain`,`LandSub`].map(t=>e.scene.getObjectByName(t)?.material).filter(e=>e&&!Array.isArray(e))),setTimeout(()=>Bi(ro,no),3e3))});var no=[{box:[-64,-15,-53,-8.5],count:26},{box:[-48,-14.2,-42,-8.5],count:10},{box:[-67.5,-14,-65,0],count:8}],ro=[{points:[[5.43,-42.84],[5.7,-35],[5.45,-20],[5.55,-10],[6.2,-5],[7.55,0],[8.85,3],[10.55,6],[12.25,9],[14.85,12],[17.25,15],[19.2,18],[21.9,22],[23.5,27],[24.15,31],[24.6,32.89]],lane:.55,speed:1.3,cars:2,twoWay:!0,corner:.8},{points:[[-68.18,-15.15],[-32.44,-15.15],[-32.45,-4.35],[-68.18,-4.35]],closed:!0,lane:.3,speed:.6,cars:4,twoWay:!0,corner:.8},{points:[[-32.61,-4.3],[2.95,-4.3],[2.95,7],[1.9,8.4],[.8,9.7],[-32.61,9.7]],closed:!0,lane:.25,speed:.6,cars:3,twoWay:!0,corner:.5}],io=[`truck_6_black`,`bus_1_yellow_(1)`,`truck_2_white`,`truck_6_orange_(1)`,`truck_1_blue`,`truck_6_brown`,`truck_2_green`];$(e=>{if(new URLSearchParams(location.search).get(`traffic`)===`off`)return;let t=e.scene.getObjectByName(`car`),n=[`LandMain`,`LandSub`].map(t=>e.scene.getObjectByName(t)).filter(e=>!!e);if(!t||!n.length)return;let r=null;setTimeout(()=>{r=new xi({source:t,models:io,ground:n,routes:ro},e.renderer,e.scene),e.scene.add(r.root),globalThis.__traffic=r},2500),u(e=>{r&&!J.inside&&r.update(Math.min(e.time.deltaTime,.1))})});var ao=[{name:`Cruise_liner`,x:-112,from:-55,to:470,speed:.4,deckY:-6.5,deckLights:9},{name:`Tanker_ship`,x:-135,from:470,to:-55,speed:.3,deckY:-6.5,deckLights:14}];$(e=>{if(new URLSearchParams(location.search).get(`glass`)!==`blue`)for(let t of[0,3e3,8e3])setTimeout(()=>hi(e.scene),t)}),$(e=>{if(new URLSearchParams(location.search).get(`ships`)===`off`)return;let t=null;setTimeout(()=>{t=new ai(e.scene,e.renderer,ao,globalThis.__water),globalThis.__ships=t},2600),u(e=>{t&&!J.inside&&t.update(Math.min(e.time.deltaTime,.1))})}),$(e=>{if(new URLSearchParams(location.search).get(`planes`)===`off`)return;let t=null;setTimeout(()=>{e.mainCamera&&(t=new pi(e.mainCamera),e.scene.add(t.root),globalThis.__planes=t)},3e3),u(e=>{t&&!J.inside&&t.update(Math.min(e.time.deltaTime,.1))})});var oo={AIDT_01:[{x:-27.82,y:-1.89,z:6.21,diameter:.58,scale:.95},{x:-25.28,y:-1.89,z:6.21,diameter:.58,scale:1.05},{x:-18.31,y:-1.89,z:6.21,diameter:.58,scale:1},{x:-15.77,y:-1.89,z:6.21,diameter:.58,scale:.9},{x:-11.04,y:-1.9,z:6.21,diameter:.58,scale:1.05},{x:-8.5,y:-1.9,z:6.21,diameter:.58,scale:.95},{x:-1.53,y:-1.9,z:6.21,diameter:.58,scale:1},{x:1.01,y:-1.9,z:6.21,diameter:.58,scale:1.1}]},so=!0,co=11/3,lo=1.2,uo=new M(1,0,0).normalize(),fo=10.5,po=.4;$(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(oo).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=[];e.scene.traverse(e=>{if(!/^steam/i.test(e.name)||e.name===`SteamPlumes`)return;let t=e.getWorldPosition(new M),n=e.getWorldScale(new M).x||1;r.push({x:t.x,y:t.y,z:t.z,diameter:.58*n,scale:n})});let i=r.length?r:oo[n],a=g(e.scene,Nt,{stacks:i,windDirection:uo.clone(),height:co,topRadius:lo}),o=new URLSearchParams(location.search).get(`steam`),s=o===`on`||o!==`off`&&so;a.enabled=s,window.addEventListener(`keydown`,e=>{if(e.code!==`KeyN`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(s=!s)});let c=null;u(()=>{c??=document.getElementById(`cfdx-bar`);let e=!!c&&c.style.display!==`none`,t=s&&!e;a.enabled!==t&&(a.enabled=t)}),globalThis.__steam=a});var mo=[`AIDT_01`],ho=!0;$(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!mo.some(e=>t.some(t=>t.includes(e))))return;let n=new URLSearchParams(location.search);n.get(`shadow`)!==`off`&&(globalThis.__sunShadow=g(e.scene,Rt));let r=e.scene.getComponentsInChildren(He).find(e=>e.sharedProfile);if(!r)return;let i=new Ln,a=n.get(`detail`);i.on=a===`on`||a!==`off`&&ho,r.addEffect(i);let s=new M(0,1,0),c=new M,l=new M;o(e=>{let t=e.mainCamera,n=e.scene.getObjectByProperty(`isDirectionalLight`,!0);t&&n?.target&&(s.copy(n.getWorldPosition(c)).sub(n.target.getWorldPosition(l)).normalize(),i.updateView(t,s))}),window.addEventListener(`keydown`,e=>{if(e.code!==`KeyB`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(i.on=!i.on)}),globalThis.__detailShadows=i});var go={AIDT_01:{materials:/^(TS_LandMarkA_Inst|TS_LandMarkB_Inst|TS_LandMarkD_Inst|Area_Buildings_APT_Inst)( \d+)?$/,roughness:.05,reflectivity:1,tint:.5,skyLift:1,paneTilt:1.2,panes:{"":64,Area_Buildings_APT_Inst:32},rules:{TS_LandMarkA_Inst:{blueMax:.19,greenMin:.045,metal:[.6,.76],rough:[.62,.78]},TS_LandMarkD_Inst:{blueMax:.19},"TS_LandMarkD_Inst 1":{blueMax:.19},"TS_LandMarkD_Inst 2":{blueMax:.19}},captureSize:512,captureAt:[2,8,20]}};$(e=>{let t=new URLSearchParams(location.search).get(`glass`);if(t===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys(go).find(e=>n.some(t=>t.includes(e)));if(!r)return;let i={...go[r]};t===`sky`&&(i.captureSize=0);let a=new vn(i);a.apply(e.scene),o(e=>{J.inside||a.tick(e)}),globalThis.__glass=a});var _o=[`AIDT_01`];$(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!_o.some(e=>t.some(t=>t.includes(e))))return;let n=new URLSearchParams(location.search);n.get(`treelook`)!==`off`&&!n.get(`tree`)&&(globalThis.__treeLook=g(e.scene,an)),n.get(`treeshadow`)!==`off`&&n.get(`shadow`)!==`off`&&(globalThis.__groundShadows=g(e.scene,qt)),n.get(`foliage`)!==`off`&&(globalThis.__foliage=g(e.scene,Zt,{windDirection:uo.clone()}));let r=Qt[n.get(`tree`)??``];if(r){let t=e.scene.getObjectByName(`tree`);if(!t){console.warn(`[TreeSwap] no 'tree' group in the scene`);return}let n=new rn(e,t,r);globalThis.__treeSwap=n,n.load().catch(e=>console.error(`[TreeSwap]`,e)),u(()=>n.update())}});var vo={AIDT_01:{materials:/^(TS_LandMark[A-D]_Inst|BuildingP_Internal_FactoryRoof_Inst)( \d+)?$/,ground:/^Land/,panels:[{materials:/^TS_LandMarkD_Inst( \d+)?$/,rect:[0,.9375,1,1],modules:[80,10]}]}};$(e=>{if(new URLSearchParams(location.search).get(`weather`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(vo).find(e=>t.some(t=>t.includes(e)));n&&(globalThis.__weather=g(e.scene,dn,vo[n]))});var yo={AIDT_01:{lamps:/^TS_LandMark[A-D]_Inst( \d+)?$/,lampHeights:[-6.25,-3.6]}};$(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(yo).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=globalThis,i=new URLSearchParams(location.search).get(`time`),a=i===`sunset`?On:i===`night`?1:i!==null&&isFinite(Number(i))?Math.min(1,Math.max(0,Number(i))):0;r.__time=g(e.scene,An,{value:a,lampMaterials:yo[n].lamps,lampHeights:yo[n].lampHeights,stacks:oo[n]??[],haze:r.__haze,steam:r.__steam,foliage:r.__foliage,glass:r.__glass,water:r.__water}),new URLSearchParams(location.search).get(`look`)===`off`&&(r.__time.lightGrade=0),window.addEventListener(`keydown`,e=>{if(e.code!==`KeyL`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(r.__time.lightGrade=r.__time.lightGrade>0?0:1)}),bo[n]&&(r.__bridges=g(e.scene,In,{bridges:bo[n],time:r.__time}))});var bo={AIDT_01:[{towers:[[-206.3,-45.3],[-154.3,-66.6]]},{towers:[[-112.9,143.3],[-77,142]]}]};function xo(e,t){if(e.code!==t||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return!1;let n=e.target;return n instanceof HTMLInputElement&&n.type===`range`||!n||n.tagName!==`INPUT`&&n.tagName!==`TEXTAREA`&&!n.isContentEditable}var So=[`AIDT_01`],Co=!1,wo=!0,To=!0;$(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!So.some(e=>t.some(t=>t.includes(e))))return;let n=e.scene.getComponentsInChildren(He).find(e=>e.sharedProfile);if(!n)return;let r=new URLSearchParams(location.search),i=(e,t)=>r.get(e)===`on`||r.get(e)!==`off`&&t,a=new zn;a.on=i(`clouds`,Co),n.addEffect(a),a.direction=Math.atan2(uo.z,uo.x)*180/Math.PI;let s=new Hn;s.on=i(`grade`,wo),s.grainOn=i(`grain`,To),s.grainSize=Math.max(1,window.devicePixelRatio||1),n.addEffect(s);let c=new M(0,1,0),l=new M,u=new M;o(e=>{s.updateLook(e.time.time);let t=e.mainCamera,n=e.scene.getObjectByProperty(`isDirectionalLight`,!0);if(!t||!n?.target)return;c.copy(n.getWorldPosition(l)).sub(n.target.getWorldPosition(u)).normalize();let r=e.scene.fog;a.updateView(t,c,e.time.time,r?.isFogExp2?r.density:0)}),window.addEventListener(`keydown`,e=>{xo(e,`KeyC`)&&(a.on=!a.on),xo(e,`KeyG`)&&(s.on=!s.on)}),globalThis.__clouds=a,globalThis.__grade=s;let d=globalThis.__time;d&&(d.grade=s)});var Eo=[`AIDT_01`],Do=`발전동`,Oo={url:`./assets/AIDT_Engine.glb`,camera:`Turbine_Camera`,walls:`PowerPlant12_Wall`,wallGap:.05,heights:[.35,1.5],ao:{radius:.3,falloff:1,intensity:8},look:{exposure:.3,saturation:0,bloom:{intensity:.25,threshold:1,scatter:.5}},probe:{intensity:2,blend:0},metal:[{materials:/^GasTrubine1_Inst$/,roughness:.45,envIntensity:2,ao:2},{materials:/^GasTrubine2_Inst$/,roughness:.45,envIntensity:1.3,ao:2,desaturate:.8}]},ko=[{object:`PV_Turbin1`,title:`가스터빈 GT-01`,status:`ok`},{object:`PV_Turbin2`,title:`가스터빈 GT-02`,status:`off`}],Ao=[{title:`가스 누출 시뮬레이션`,status:`warn`,objects:[`PV_BuildingP_E`],hover:!1,anchor:[.4,.3],camera:`Gas_Camera`},{title:`발전동`,status:`ok`,objects:[`PV_BuildingP_W`],hover:!0,anchor:[.5,.3],camera:`Plant_Camera`},{title:`사무동`,status:`ok`,objects:/^BP_BuildingO_/,hover:!0,anchor:[.5,.5],camera:`Office_Camera`,floors:[{name:`1층`,objects:[`BP_BuildingO_GF01`]},{name:`2층`,objects:[`BP_BuildingO_GF02`]},{name:`3층`,objects:[`BP_BuildingO_GF03`]},{name:`4층`,objects:[`BP_BuildingO_GF04`,`BP_BuildingO_GF05`]}]},...[[1,[-90,-50]],[2,[-60,-20]],[3,[-60,-110]],[4,[-90,-66]]].map(([e,t])=>({title:`가스 누출 예상 지점 - ${e}`,status:`warn`,point:`point_${e}`,under:`가스 누출 시뮬레이션`,camera:`point_${e}_Camera`,offset:t}))];$(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!Eo.some(e=>t.some(t=>t.includes(e))))return;let n=e.scene.getComponentsInChildren(He).find(e=>e.sharedProfile),r=null;n&&(r=new Yn,n.addEffect(r));let i=new Zn(e,Ao,r),a=new mr;a.onFloorClick=e=>i.selectFloor(e),a.onFloorHover=e=>i.previewFloor(e),a.onBack=()=>i.selectFloor(null);let o=globalThis,s=e=>(n?.sharedProfile?.components)?.find(t=>t.typeName===e)??null,c=new Lr(e,Oo,{ao:o.__ao,bloom:s(`Bloom`),colour:s(`ColorAdjustments`),off:[o.__detailShadows,o.__clouds],onPlace:e=>a.setPlantPlace(e)});a.onEnterPlant=()=>c.enter(),a.onLeavePlant=()=>c.leave(),window.addEventListener(`keydown`,e=>{xo(e,`Escape`)&&c.leave()}),o.__interior=c;let l=new Wr(e,ko);o.__turbines=l;let d=new Dn(fo,e=>{o.__steam&&(o.__steam.windDrift=e),o.__clouds&&(o.__clouds.speed=po*e),o.__foliage&&(o.__foliage.wind=e*.5)});o.__wind=d;let f=!0;u(e=>{i.paused=c.place!==`outside`,i.update(e.time.deltaTime),c.root&&l.attach(c.root),l.update(c.place===`inside`&&i.labelsOn);let t=i.atBuilding===Do;a.setPlant(t),t&&!e.mainCamera?.getComponent?.(Qe)?.moving&&c.prefetch();let n=i.labelsOn&&!J.inside;n!==f&&(f=n,o.__time&&(o.__time.panelVisible=n),d.visible=n);let r=i.atBuilding===`사무동`;a.setOffice(r),a.setFloor(r?i.selectedFloor:null)}),window.addEventListener(`keydown`,e=>{(xo(e,`Digit1`)||xo(e,`Numpad1`))&&(i.labelsOn=!i.labelsOn)}),globalThis.__labels=i,globalThis.__hud=a,globalThis.__outline=r});var jo=[`AIDT_01`],Mo=1.5,No=9e6,Po=[[!1,4],[!1,8],[!0,4],[!0,8]],Fo=12,Io=[8,4.5,8];$(e=>{let t=new URLSearchParams(location.search).get(`aa`);if(t===`off`)return;let n=globalThis[`needle:codegen_files`]??[];if(!jo.some(e=>n.some(t=>t.includes(e))))return;let r=e.renderer.capabilities.getMaxAnisotropy(),i=()=>{e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])for(let t of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`]){let n=e?.[t];!n?.isTexture||n.isRenderTargetTexture||n.anisotropy>=r||(n.anisotropy=r,n.needsUpdate=!0)}})},s=0,c=e.renderer.getContext(),l=c.getExtension(`EXT_disjoint_timer_query_webgl2`),d=[],f=null,p=-1,m=-1;l&&(u(()=>{f||d.length>6||document.hidden||(f=c.createQuery(),f&&c.beginQuery(l.TIME_ELAPSED_EXT,f))}),a(e=>{f&&=(c.endQuery(l.TIME_ELAPSED_EXT),d.push(f),null);let t=c.getParameter(l.GPU_DISJOINT_EXT);for(;d.length&&c.getQueryParameter(d[0],c.QUERY_RESULT_AVAILABLE);){let n=d.shift(),r=c.getQueryParameter(n,c.QUERY_RESULT)/1e6;c.deleteQuery(n),!t&&r>0&&(p=p<0?r:p+(r-p)*.1,m=e.time.realtimeSinceStartup)}}));let h=e.scene.getComponentsInChildren(He).find(e=>e.sharedProfile),g=e.renderer.capabilities.maxSamples,_=Po.length-1,v=Po.map(()=>0),y=Po.map(()=>0),b=0,x=-1,S=-1,C=``,w=t=>{let n=Math.min(2,window.devicePixelRatio),r=e.renderer.domElement,i=Math.max(1,r.clientWidth*r.clientHeight*n*n),a=Math.min(Mo,t?Mo:Math.sqrt(No/i));return a>=1.2?Math.round(n*a*100)/100:0},T=e=>{let[n,r]=Po[b],i=n?w(t===`high`):0,a=Math.min(g,r),o=i+`/`+a;if(o===C)return;C=o,e.devicePixelRatio=i>0?i:`auto`,h&&(h.multisampling=a);let s=p>=0?`, ${p.toFixed(1)} ms on the graphics card`:``;console.log(`[AA] step ${b}: ${a} x smoothing${i>0?`, picture drawn ${i} x larger`:``}${s}`)},E=e=>{let[t,n]=Po[e];return t&&w(!1)===0?!1:e===0||n<=g||t!==Po[e-1][0]},D=(e,t)=>E(e)&&v[e]<2&&t>=y[e];o(e=>{let n=e.time.realtimeSinceStartup;if(n>=s&&(s=n+(n<90?2:15),i()),t===`high`){b=_,T(e);return}for(x<0&&(x=n+4);b>0&&!E(b);)b--;if(T(e),document.hidden){S=-1,x=Math.max(x,n);return}if(n-x<3){S=-1;return}let r=p>=0&&n-m<2,a=e.time.smoothedFps;if(!r&&Z.idle){S=-1;return}let o=r?p>Fo:a<48,c=e=>r?p<Io[e]:a>=55;if(o&&b>0)S<0?S=n:n-S>1.5&&(v[b]++,y[b]=n+30,b--,x=n,S=-1,T(e));else if(S=-1,b<_&&n-x>6&&c(b)){let t=b+1;for(;t<_&&!E(t);)t++;D(t,n)&&(b=t,x=n,T(e))}}),globalThis.__aa={get gpuMs(){return p>=0&&e.time.realtimeSinceStartup-m<2?p:-1},get info(){let t=e.renderer.domElement,n=p>=0?`${p.toFixed(1)} ms on the graphics card`:l?`graphics card time not measured yet`:`graphics card time not available, frame rate decides`;return`step ${b} (${C}), picture ${t.width} x ${t.height}, ${e.time.smoothedFps.toFixed(0)} fps, ${n}, too heavy so far: ${v.join(` `)}`}}}),$(e=>Vi(e));export{Ln as a,dn as c,qt as d,Rt as f,Qe as g,st as h,zn as i,an as l,gt as m,Yn as n,In as o,Nt as p,Hn as r,An as s,Mr as t,Zt as u};
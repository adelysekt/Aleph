/* Simulations du module Espace, temps, gravitation. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- 1.1 : la pierre et le mât ---------- */
/* Mât de 20 m, g = 9,81 m/s² : chute de √(2h/g) ≈ 2,02 s. Transformation de Galilée x' = x − v t. */
const NV={v:5,frame:'ship',t0:0,raf:0};
function nvDraw(ts){const cv=document.getElementById('nvCv');if(!cv){cancelAnimationFrame(NV.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.75:.4);
  if(!NV.t0)NV.t0=ts||0;const T=Math.sqrt(2*20/9.81),cyc=T+1.2;let t=(((ts||0)-NV.t0)/1000)%cyc;const fall=Math.min(t,T);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const sea=h*.78,px=w/Math.max(60,NV.v*cyc*1.15+30);
  const shipX=NV.frame==='ship'?w*.35:w*.12+NV.v*t*px;const shoreOff=NV.frame==='ship'?-NV.v*t*px:0;
  /* quai et repères */
  c.fillStyle='rgba(255,255,255,.18)';for(let k=-40;k<40;k++){const x=k*10*px+shoreOff+w*.12;if(x<-20||x>w+20)continue;c.fillRect(x,sea+20,2,10);}
  c.fillStyle='rgba(127,178,255,.25)';c.fillRect(0,sea,w,h-sea);
  /* navire */
  const L=narrow?110:150,mh=20*(sea-30)/24;c.fillStyle=css('--acc');c.globalAlpha=.85;c.beginPath();c.moveTo(shipX-L*.5,sea-14);c.lineTo(shipX+L*.5,sea-14);c.lineTo(shipX+L*.38,sea+6);c.lineTo(shipX-L*.4,sea+6);c.fill();c.globalAlpha=1;
  c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(shipX,sea-14);c.lineTo(shipX,sea-14-mh);c.stroke();c.lineWidth=1;
  /* trajectoire */
  c.strokeStyle='rgba(255,255,255,.5)';c.setLineDash([4,4]);c.beginPath();for(let i=0;i<=40;i++){const tt=fall*i/40,y=sea-14-mh+mh*(tt*tt/(T*T));const xb=NV.frame==='ship'?shipX:w*.12+NV.v*tt*px;i?c.lineTo(xb,y):c.moveTo(xb,y);}c.stroke();c.setLineDash([]);
  const yb=sea-14-mh+mh*(fall*fall/(T*T));c.fillStyle=css('--acc2');c.beginPath();c.arc(shipX,yb,7,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.8)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText(NV.frame==='ship'?'vu depuis le navire':'vu depuis le quai',12,18);
  NV.raf=requestAnimationFrame(nvDraw);}
function nvUpd(){const T=Math.sqrt(2*20/9.81);document.getElementById('nvVv').textContent=nf(NV.v,0)+' m/s ('+nf(NV.v*3.6,0)+' km/h)';document.getElementById('nvTv').textContent=nf(T,2)+' s';
  document.getElementById('nvDv').textContent=nf(NV.v*T,1)+' m';document.getElementById('nvN').textContent=NV.frame==='ship'?"Pour les marins, la pierre tombe en ligne droite le long du mât, quelle que soit la vitesse du navire.":"Pour quelqu'un sur le quai, la pierre décrit une parabole : pendant sa chute, elle avance avec le navire de "+nf(NV.v*T,1)+" mètres. Elle touche pourtant le pont au pied du mât.";}
window.SIMS.navire={html:()=>box('simNV','Simulation','Lâche une pierre du haut du mât',`<canvas id="nvCv" aria-label="Pierre lâchée du haut du mât d'un navire en mouvement"></canvas>
<div class="ctrls"><label>Point de vue ${sel('nvF',[['ship','depuis le navire'],['shore','depuis le quai']])}</label><label>Vitesse du navire <input type="range" id="nvR" min="0" max="15" step="0.5" value="5"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse du navire</span><br><span class="readout" id="nvVv"></span></span><span><span class="note">durée de la chute</span><br><span class="readout" id="nvTv"></span></span><span><span class="note">avance du navire pendant la chute</span><br><span class="readout" id="nvDv"></span></span></div>
<p class="note" style="margin-top:8px" id="nvN"></p>
<p class="note" style="margin-top:10px">Mât de 20 mètres, air négligé. La durée de la chute ne dépend pas de la vitesse du navire : le mouvement horizontal et la chute sont indépendants. Passer d'un point de vue à l'autre revient à appliquer la transformation de Galilée x' = x − v t.</p>`),init:()=>{NV.v=5;NV.frame='ship';NV.t0=0;cancelAnimationFrame(NV.raf);nvUpd();NV.raf=requestAnimationFrame(nvDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='nvR'){NV.v=+e.target.value;NV.t0=0;nvUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='nvF'){NV.frame=e.target.value;NV.t0=0;nvUpd();}});

/* ---------- 1.2 : le canon de Newton ---------- */
/* Intégration numérique (Verlet) d'un projectile tiré horizontalement depuis 300 km d'altitude,
   G M = 3,986e14 m³/s², rayon terrestre 6 371 km, sans air. */
const CN={v:7.7,raf:0,path:[],st:0};
const GM=3.986e14,RE=6.371e6,H0=3e5;
function cnRun(){const r0=RE+H0;let x=0,y=r0,vx=CN.v*1000,vy=0,dt=5;const pts=[[x,y]];let st='orbite';for(let i=0;i<9000;i++){const r=Math.hypot(x,y),a=-GM/(r*r*r);vx+=a*x*dt;vy+=a*y*dt;x+=vx*dt;y+=vy*dt;if(i%3===0)pts.push([x,y]);const rr=Math.hypot(x,y);if(rr<RE){st='chute';pts.push([x,y]);break;}if(rr>6*RE){st='libre';break;}if(i>50&&Math.hypot(x,y-r0)<CN.v*1000*dt*1.5&&x>0){st='orbite';break;}}CN.path=pts;CN.st=st;}
function cnDraw(){const cv=document.getElementById('nwCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.9:.5);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const sc=Math.min(w,h)/(2*RE)*.36,cx=w/2,cy=h/2+ (narrow?0:0);
  c.fillStyle='#4F86C6';c.beginPath();c.arc(cx,cy,RE*sc,0,7);c.fill();c.fillStyle='rgba(95,175,106,.7)';c.beginPath();c.arc(cx-RE*sc*.2,cy-RE*sc*.1,RE*sc*.35,0,7);c.fill();
  c.fillStyle='#fff';c.fillRect(cx-3,cy-(RE+H0)*sc-2,6,6);
  c.strokeStyle=css('--acc');c.lineWidth=2.2;c.beginPath();CN.path.forEach(([x,y],i)=>{const X=cx+x*sc,Y=cy-y*sc;i?c.lineTo(X,Y):c.moveTo(X,Y);});c.stroke();c.lineWidth=1;
  const last=CN.path[CN.path.length-1];if(last){c.fillStyle=css('--acc2');c.beginPath();c.arc(cx+last[0]*sc,cy-last[1]*sc,5,0,7);c.fill();}}
function cnUpd(){cnRun();document.getElementById('nwVv').textContent=nf(CN.v,1)+' km/s';const v1=Math.sqrt(GM/(RE+H0))/1000,vl=Math.sqrt(2*GM/(RE+H0))/1000;
  document.getElementById('nwSv').textContent=CN.st==='chute'?'retombe sur la Terre':CN.st==='libre'?'s\'échappe':'en orbite';
  document.getElementById('nwN').textContent=CN.st==='chute'?"Le boulet retombe : il tombe vers la Terre plus vite que la surface ne se dérobe sous lui.":CN.st==='libre'?"Au-delà de "+nf(vl,1)+" km/s, le boulet échappe à la Terre : sa trajectoire ne se referme plus.":Math.abs(CN.v-v1)<.15?"Orbite presque circulaire : le boulet tombe en permanence, mais la Terre se courbe sous lui exactement au même rythme. C'est ce que fait la Station spatiale internationale.":"Orbite elliptique : comme la Lune, le boulet tombe sans jamais atteindre le sol.";cnDraw();}
window.SIMS.canon={html:()=>box('simNW','Simulation','Le canon de Newton',`<canvas id="nwCv" aria-label="Trajectoire d'un boulet tiré horizontalement depuis une haute montagne"></canvas>
<div class="ctrls"><label>Vitesse de tir <input type="range" id="nwR" min="3" max="11.5" step="0.1" value="7.7"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse</span><br><span class="readout" id="nwVv"></span></span><span><span class="note">le boulet</span><br><span class="readout" id="nwSv"></span></span></div>
<p class="note" style="margin-top:8px" id="nwN"></p>
<p class="note" style="margin-top:10px">Newton imagine dans son Traité du système du monde un canon posé sur une montagne immense. Ici, tir horizontal depuis 300 km d'altitude, sans air, gravitation de Newton calculée pas à pas. Vitesse d'orbite circulaire à cette altitude : environ 7,7 km/s ; vitesse de libération : environ 10,9 km/s.</p>`),init:()=>{CN.v=7.7;const r=document.getElementById('nwR');if(r)r.value=7.7;cnUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='nwR'){CN.v=+e.target.value;cnUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('nwCv'))cnDraw();});

/* ---------- 1.3 : le vent d'éther ---------- */
/* Bras de longueur L dans un éther qui défile à la vitesse v.
   Bras parallèle : t = 2L/c / (1 − β²) ; bras perpendiculaire : t = 2L/c / √(1 − β²).
   Décalage attendu dans l'appareil de 1887 : N = 2 D β² / λ, D = 11 m, λ = 590 nm. Animation exagérée. */
const ET={v:30,ctr:false,t0:0,raf:0};
function etDraw(ts){const cv=document.getElementById('etCv');if(!cv){cancelAnimationFrame(ET.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const b=Math.min(.75,ET.v/60*.7),ox=narrow?w*.25:w*.3,oy=narrow?h*.75:h*.72,L=Math.min(w*.5,h*.55);
  const Lp=ET.ctr?L*Math.sqrt(1-b*b):L;const tPar=2*Lp/(1-b*b),tPer=2*L/Math.sqrt(1-b*b),T=Math.max(tPar,tPer)*1.15;
  if(!ET.t0)ET.t0=ts||0;const t=(((ts||0)-ET.t0)/1000*L*.9)%T;
  /* vent d'éther */
  c.strokeStyle='rgba(255,255,255,.12)';for(let k=0;k<12;k++){const y=(k+.5)*h/12,x=((t*b*1.2+k*37)%w);c.beginPath();c.moveTo(x,y);c.lineTo(x+24,y);c.stroke();}
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+Lp,oy);c.moveTo(ox,oy);c.lineTo(ox,oy-L);c.stroke();c.lineWidth=1;
  c.fillStyle='#fff';c.fillRect(ox+Lp-2,oy-14,4,28);c.fillRect(ox-14,oy-L-2,28,4);
  const pos=(tt,par)=>{if(par){const t1=Lp/(1-b);if(tt<t1)return [ox+tt*(1-b),oy];const t2=Lp/(1+b);if(tt<t1+t2)return [ox+Lp-(tt-t1)*(1+b),oy];return null;}const s=Math.sqrt(1-b*b),t1=L/s;if(tt<t1)return [ox,oy-tt*s];if(tt<2*t1)return [ox,oy-L+(tt-t1)*s];return null;};
  [[true,css('--acc')],[false,css('--acc2')]].forEach(([par,col])=>{const p=pos(t,par);c.fillStyle=col;if(p){c.beginPath();c.arc(p[0],p[1],7,0,7);c.fill();}else{c.beginPath();c.arc(ox,oy,5,0,7);c.fill();}});
  c.fillStyle='rgba(255,255,255,.8)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText('vent d\'éther →',12,18);c.fillText('bras parallèle',ox+8,oy+22);c.save();c.translate(ox-10,oy-L*.5);c.rotate(-Math.PI/2);c.textAlign='center';c.fillText('bras perpendiculaire',0,0);c.restore();
  ET.raf=requestAnimationFrame(etDraw);}
function etUpd(){const beta=ET.v/299792.458,N=ET.ctr?0:2*11*beta*beta/5.9e-7;const b=Math.min(.75,ET.v/60*.7);
  document.getElementById('etVv').textContent=nf(ET.v,0)+' km/s';document.getElementById('etNv').textContent=nf(N,2)+' frange';
  document.getElementById('etRv').textContent=ET.ctr?'identiques':nf(100*(1/Math.sqrt(1-b*b)-1),1)+' % plus long';
  document.getElementById('etN').textContent=ET.ctr?"Avec la contraction de Lorentz-FitzGerald, le bras parallèle raccourcit juste assez : les deux allers-retours durent autant, et l'expérience ne peut rien voir. C'est ce qu'on observe.":ET.v===0?"Sans mouvement dans l'éther, les deux trajets sont identiques.":"Sans contraction, le trajet parallèle au vent dure plus longtemps : en tournant l'appareil, les franges devraient se déplacer de "+nf(N,2)+" frange. Michelson et Morley mesurent moins de 0,01.";}
window.SIMS.ether={html:()=>box('simET','Simulation','Cherche le vent d’éther',`<canvas id="etCv" aria-label="Deux impulsions de lumière dans les bras d'un interféromètre traversé par un vent d'éther"></canvas>
<div class="ctrls"><label>Vitesse de la Terre dans l'éther <input type="range" id="etR" min="0" max="60" step="1" value="30"></label><label><input type="checkbox" id="etC"> Appliquer la contraction de Lorentz-FitzGerald</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse</span><br><span class="readout" id="etVv"></span></span><span><span class="note">aller-retour parallèle (animation)</span><br><span class="readout" id="etRv"></span></span><span><span class="note">décalage attendu en 1887</span><br><span class="readout" id="etNv"></span></span></div>
<p class="note" style="margin-top:8px" id="etN"></p>
<p class="note" style="margin-top:10px">L'animation exagère énormément l'effet : à 30 km/s, la différence réelle de durée n'est que d'un cent-millionième. Le décalage affiché est celui qu'aurait dû voir l'appareil de 1887 (trajet de 11 m, lumière jaune de 590 nm), en tenant compte de la rotation de 90°. 30 km/s est la vitesse de la Terre sur son orbite autour du Soleil.</p>`),init:()=>{ET.v=30;ET.ctr=false;ET.t0=0;cancelAnimationFrame(ET.raf);etUpd();ET.raf=requestAnimationFrame(etDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='etR'){ET.v=+e.target.value;ET.t0=0;etUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='etC'){ET.ctr=e.target.checked;ET.t0=0;etUpd();}});

/* ---------- 2.1 : l'éclair au milieu du wagon ---------- */
/* Wagon de longueur propre L, éclair au centre. Repère du quai : arrière atteint à (L/2γ)/(c+v),
   avant à (L/2γ)/(c−v) ; écart Δt = γ v L / c². Repère du train : les deux en même temps, L/2c. */
const SI={b:.5,fr:'train',t0:0,raf:0};
function siDraw(ts){const cv=document.getElementById('siCv');if(!cv){cancelAnimationFrame(SI.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.65:.32);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const b=SI.b,g=1/Math.sqrt(1-b*b),U=narrow?w*.5:w*.45;/* longueur propre affichée */
  const tf=SI.fr==='train'?.5:(.5/g)/(1-b),tr=SI.fr==='train'?.5:(.5/g)/(1+b),T=Math.max(tf,.5)*1.6+.5;
  if(!SI.t0)SI.t0=ts||0;const t=Math.min((((ts||0)-SI.t0)/1000*.35)%T,Math.max(tf,tr)+.3);
  const Lw=SI.fr==='train'?U:U/g,cx=w*.5;const shift=SI.fr==='train'?0:b*t*U;const xr=cx-Lw/2+shift,xf=cx+Lw/2+shift,yb=h*.62;
  c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(0,yb+26);c.lineTo(w,yb+26);c.stroke();
  c.fillStyle=css('--acc');c.globalAlpha=.35;c.fillRect(xr,yb-24,Lw,46);c.globalAlpha=1;c.strokeStyle=css('--acc');c.strokeRect(xr,yb-24,Lw,46);
  /* fronts de lumière */
  const R=t*U;c.strokeStyle='#FFE08A';c.lineWidth=2;const x0=cx;[[-1,tr],[1,tf]].forEach(([s,tt])=>{const done=t>=tt;const x=done?(s<0?xr:xf):x0+s*R;c.beginPath();c.moveTo(x0,yb);c.lineTo(x,yb);c.stroke();if(done){c.fillStyle='#FFE08A';c.beginPath();c.arc(x,yb,8,0,7);c.fill();}});c.lineWidth=1;
  c.fillStyle='#fff';c.beginPath();c.arc(x0,yb,4,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText(SI.fr==='train'?'repère du train':'repère du quai : le train roule vers la droite',12,18);
  SI.raf=requestAnimationFrame(siDraw);}
function siUpd(){const b=SI.b,g=1/Math.sqrt(1-b*b);document.getElementById('siBv').textContent=nf(b,2)+' c';document.getElementById('siGv').textContent=nf(g,3);
  const dt=g*b;/* en unités de L/c */document.getElementById('siDv').textContent=SI.fr==='train'?'0':nf(dt,2)+' × L/c';
  document.getElementById('siN').textContent=SI.fr==='train'?"Dans le train, la lumière parcourt la même distance vers l'avant et vers l'arrière, à la même vitesse : elle atteint les deux bouts en même temps.":b===0?"Train immobile : les deux arrivées sont simultanées pour tout le monde.":"Vu du quai, l'arrière du train vient à la rencontre de la lumière et l'avant la fuit : la lumière touche l'arrière d'abord. Pour un wagon de 30 m à "+nf(b,2)+" c, l'écart est de "+nf(dt*1e-7*1e9,0)+" nanosecondes.";}
window.SIMS.simultaneite={html:()=>box('simSI','Simulation','Un éclair au milieu du wagon',`<canvas id="siCv" aria-label="Lumière émise au centre d'un wagon, vue du train ou du quai"></canvas>
<div class="ctrls"><label>Point de vue ${sel('siF',[['train','depuis le train'],['quai','depuis le quai']])}</label><label>Vitesse du train <input type="range" id="siR" min="0" max="0.9" step="0.01" value="0.5"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse</span><br><span class="readout" id="siBv"></span></span><span><span class="note">facteur de Lorentz γ</span><br><span class="readout" id="siGv"></span></span><span><span class="note">écart entre les deux arrivées</span><br><span class="readout" id="siDv"></span></span></div>
<p class="note" style="margin-top:8px" id="siN"></p>
<p class="note" style="margin-top:10px">L : longueur du wagon dans son propre repère. Vu du quai, l'écart vaut γ v L / c², et le wagon paraît raccourci d'un facteur γ (chapitre 2.2). La lumière va toujours à c dans les deux repères : c'est ce qui rend la simultanéité relative.</p>`),init:()=>{SI.b=.5;SI.fr='train';SI.t0=0;cancelAnimationFrame(SI.raf);siUpd();SI.raf=requestAnimationFrame(siDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='siR'){SI.b=+e.target.value;SI.t0=0;siUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='siF'){SI.fr=e.target.value;SI.t0=0;siUpd();}});
})();

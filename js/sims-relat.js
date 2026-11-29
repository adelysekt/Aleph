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

/* ---------- 2.2 : le voyage des jumeaux ---------- */
/* Aller-retour à vitesse constante v vers une étoile à D années-lumière (accélérations négligées).
   Temps sur Terre : 2D/v ; temps du voyageur : 2D/(v γ). */
const TW={b:.8,k:'alpha',raf:0,t0:0};
const TWD={alpha:['Alpha du Centaure',4.37],sirius:['Sirius',8.6],vega:['Véga',25],bet:['Bételgeuse',550]};
function twDraw(ts){const cv=document.getElementById('twCv');if(!cv){cancelAnimationFrame(TW.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.6:.3);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const D=TWD[TW.k][1],b=TW.b,g=1/Math.sqrt(1-b*b),Te=2*D/b,Tv=Te/g;
  if(!TW.t0)TW.t0=ts||0;const f=((((ts||0)-TW.t0)/6000)%1.15);const ff=Math.min(f,1);
  const x0=40,x1=w-40,y=h*.42,pos=ff<.5?ff*2:2-ff*2;
  c.fillStyle='#4F86C6';c.beginPath();c.arc(x0,y,12,0,7);c.fill();c.fillStyle='#FFE08A';c.beginPath();c.arc(x1,y,9,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.25)';c.setLineDash([4,6]);c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.setLineDash([]);
  const sx=x0+(x1-x0)*pos;c.fillStyle=css('--acc2');c.beginPath();c.moveTo(sx+(ff<.5?10:-10),y);c.lineTo(sx-(ff<.5?8:-8),y-6);c.lineTo(sx-(ff<.5?8:-8),y+6);c.fill();
  c.font='600 13px Inter, sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText('Terre : '+nf(Te*ff,1)+' ans',x0-20,h-30);c.textAlign='right';c.fillStyle=css('--acc2');c.fillText('voyageur : '+nf(Tv*ff,1)+' ans',x1+20,h-30);
  c.textAlign='right';c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.fillText(TWD[TW.k][0],x1+10,y-18);
  TW.raf=requestAnimationFrame(twDraw);}
function twUpd(){const D=TWD[TW.k][1],b=TW.b,g=1/Math.sqrt(1-b*b),Te=2*D/b,Tv=Te/g;document.getElementById('twBv').textContent=nf(b*100,b>.99?2:0)+' % de c';document.getElementById('twGv').textContent=nf(g,g<10?2:0);
  const fy=x=>x>=100?nf(Math.round(x),0)+' ans':nf(x,1)+' ans';document.getElementById('twEv').textContent=fy(Te);document.getElementById('twVv').textContent=fy(Tv);document.getElementById('twDv').textContent=fy(Te-Tv);
  document.getElementById('twN').textContent=b<.3?"À cette vitesse, l'écart reste modeste : la dilatation ne devient importante qu'en approchant la vitesse de la lumière.":g>20?"Le voyageur vieillit à peine pendant que des générations passent sur Terre : un aller simple vers les étoiles est possible pour lui, pas un retour parmi les siens.":"Le voyageur revient plus jeune que son jumeau. C'est lui qui a changé de repère au demi-tour : les deux situations ne sont pas symétriques.";}
window.SIMS.jumeaux={html:()=>box('simTW','Simulation','Le voyage des jumeaux',`<canvas id="twCv" aria-label="Vaisseau faisant l'aller-retour vers une étoile, avec l'âge des deux jumeaux"></canvas>
<div class="ctrls"><label>Destination ${sel('twS',Object.keys(TWD).map(k=>[k,TWD[k][0]+' ('+String(TWD[k][1]).replace('.',',')+' a.-l.)']))}</label><label>Vitesse du vaisseau <input type="range" id="twR" min="0.1" max="0.9999" step="0.0001" value="0.8"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse</span><br><span class="readout" id="twBv"></span></span><span><span class="note">facteur γ</span><br><span class="readout" id="twGv"></span></span><span><span class="note">durée pour le jumeau resté sur Terre</span><br><span class="readout" id="twEv"></span></span><span><span class="note">durée pour le voyageur</span><br><span class="readout" id="twVv"></span></span><span><span class="note">écart d'âge au retour</span><br><span class="readout" id="twDv"></span></span></div>
<p class="note" style="margin-top:8px" id="twN"></p>
<p class="note" style="margin-top:10px">Aller-retour à vitesse constante, accélérations et demi-tour supposés instantanés. Durée sur Terre : 2D/v ; durée pour le voyageur : 2D/(γv). Aucun vaisseau actuel n'approche ces vitesses : la sonde la plus rapide, Parker Solar Probe, atteint environ 0,06 % de c.</p>`),init:()=>{TW.b=.8;TW.k='alpha';TW.t0=0;cancelAnimationFrame(TW.raf);twUpd();TW.raf=requestAnimationFrame(twDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='twR'){TW.b=+e.target.value;TW.t0=0;twUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='twS'){TW.k=e.target.value;TW.t0=0;twUpd();}});

/* ---------- 2.3 : accélérer une particule ---------- */
/* Énergie de mouvement K donnée en multiples de mc². Newton : v = c √(2K) ; Einstein : v = c √(1 − 1/(1+K)²). */
const EN={lk:-1,p:'e'};const ENP={e:['un électron',0.511,'MeV'],p:['un proton',938.3,'MeV']};
function enDraw(){const cv=document.getElementById('enCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.6:.28);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const K=Math.pow(10,EN.lk),vN=Math.sqrt(2*K),vE=Math.sqrt(1-1/((1+K)*(1+K)));
  const x0=30,x1=w-30,X=v=>x0+(x1-x0)*Math.min(v,2)/2;
  c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(x0,h*.3);c.lineTo(x1,h*.3);c.moveTo(x0,h*.65);c.lineTo(x1,h*.65);c.stroke();
  c.strokeStyle='#FFE08A';c.setLineDash([5,5]);c.beginPath();c.moveTo(X(1),10);c.lineTo(X(1),h-10);c.stroke();c.setLineDash([]);
  c.fillStyle='#FFE08A';c.font='600 12px Inter, sans-serif';c.textAlign='center';c.fillText('c',X(1),h-2);
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(X(vN),h*.3,8,0,7);c.fill();c.fillStyle=css('--acc');c.beginPath();c.arc(X(vE),h*.65,8,0,7);c.fill();
  c.textAlign='left';c.font='12px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.75)';c.fillText('selon Newton'+(vN>2?' (hors cadre)':''),x0,h*.3-14);c.fillStyle=css('--acc');c.fillText('selon la relativité',x0,h*.65-14);}
function enUpd(){const K=Math.pow(10,EN.lk),[nm,m0,u]=ENP[EN.p],vN=Math.sqrt(2*K),vE=Math.sqrt(1-1/((1+K)*(1+K)));const E=K*m0;
  document.getElementById('enKv').textContent=(E>=1000?nf(E/1000,E>=1e5?0:1)+' G':nf(E,E<1?3:1)+' M')+'eV';document.getElementById('enRv').textContent=K<.01?nf(K,4):K<10?nf(K,2):nf(Math.round(K),0);
  document.getElementById('enNv').textContent=nf(vN*100,vN<.1?2:0)+' % de c';const pct=vE*100;document.getElementById('enEv').textContent=(pct>99.99?pct.toFixed(Math.min(9,Math.max(4,Math.ceil(-Math.log10(1-vE))+1))).replace('.',','):nf(pct,pct<10?2:1))+' % de c';
  document.getElementById('enN').textContent=K<.01?"Aux faibles énergies, les deux calculs coïncident : la mécanique de Newton est une excellente approximation.":vN>1?"Newton prédirait une vitesse supérieure à celle de la lumière. La relativité donne une vitesse toujours inférieure à c : l'énergie supplémentaire sert de moins en moins à accélérer.":"Les deux calculs commencent à diverger : la relativité donne une vitesse plus faible pour la même énergie.";enDraw();}
window.SIMS.energie={html:()=>box('simEN','Simulation','Accélère une particule',`<canvas id="enCv" aria-label="Vitesse d'une particule selon Newton et selon la relativité"></canvas>
<div class="ctrls"><label>Particule ${sel('enP',Object.keys(ENP).map(k=>[k,ENP[k][0]]))}</label><label>Énergie fournie <input type="range" id="enR" min="-4" max="4" step="0.01" value="-1"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">énergie de mouvement</span><br><span class="readout" id="enKv"></span></span><span><span class="note">en multiples de mc²</span><br><span class="readout" id="enRv"></span></span><span><span class="note">vitesse selon Newton</span><br><span class="readout" id="enNv"></span></span><span><span class="note">vitesse selon la relativité</span><br><span class="readout" id="enEv"></span></span></div>
<p class="note" style="margin-top:8px" id="enN"></p>
<p class="note" style="margin-top:10px">Énergie de masse : 0,511 MeV pour l'électron, 938 MeV pour le proton. Newton : énergie de mouvement = ½mv². Relativité : (γ − 1)mc². Au LHC, les protons reçoivent 6,8 TeV, environ sept mille fois leur énergie de masse.</p>`),init:()=>{EN.lk=-1;EN.p='e';enUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='enR'){EN.lk=+e.target.value;enUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='enP'){EN.p=e.target.value;enUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('enCv'))enDraw();});

/* ---------- 3.1 : la cabine d'Einstein ---------- */
const AS={k:'terre',t0:0,raf:0,mys:null};
const ASS={terre:['Posée sur la Terre',1],fusee:['Fusée qui accélère dans l\'espace',1],chute:['En chute libre près de la Terre',0],espace:['Immobile loin de toute masse',0]};
function asDraw(ts){const cv=document.getElementById('asCv');if(!cv){cancelAnimationFrame(AS.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const k=AS.k==='mystere'?AS.mys:AS.k,heavy=ASS[k][1];
  if(!AS.t0)AS.t0=ts||0;const t=((((ts||0)-AS.t0)/1000)%3.2)/1.6;const tt=Math.min(t,1);
  const bx=w*.15,by=h*.1,bw=w*.7,bh=h*.78;c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(bx,by,bw,bh);c.lineWidth=1;
  /* bille lâchée au milieu */
  const yb=heavy?by+bh*.25+(bh*.7-12)*Math.min(1,tt*tt):by+bh*.25;c.fillStyle=css('--acc2');c.beginPath();c.arc(bx+bw*.5,yb,10,0,7);c.fill();
  /* rayon lumineux horizontal, courbure exagérée */
  c.strokeStyle='#FFE08A';c.lineWidth=2.4;c.beginPath();for(let i=0;i<=40;i++){const f=i/40*tt;const x=bx+bw*f,y=by+bh*.12+(heavy?bh*.35*f*f:0);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineWidth=1;
  c.fillStyle='rgba(255,255,255,.8)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText('vue de l\'intérieur de la cabine (courbure de la lumière très exagérée)',12,h-10);
  AS.raf=requestAnimationFrame(asDraw);}
function asUpd(){const myst=AS.k==='mystere';if(myst&&!AS.mys){const ks=Object.keys(ASS);AS.mys=ks[Math.floor(Math.random()*4)];}const k=myst?AS.mys:AS.k,heavy=ASS[k][1];
  document.getElementById('asSv').textContent=myst?'?':ASS[k][0];document.getElementById('asBv').textContent=heavy?'tombe vers le plancher':'flotte';document.getElementById('asLv').textContent=heavy?'s\'incurve vers le bas':'va en ligne droite';
  document.getElementById('asN').textContent=myst?(heavy?"La bille tombe et la lumière s'incurve. Êtes-vous posé sur la Terre ou dans une fusée qui accélère ? Aucune expérience faite dans la cabine ne permet de le savoir : c'est le principe d'équivalence.":"Tout flotte et la lumière va droit. Êtes-vous en chute libre près de la Terre ou loin de toute masse ? Impossible de le savoir de l'intérieur."):heavy?"Comparez avec l'autre situation où l'on sent son poids : la cabine se comporte exactement de la même façon.":"Comparez avec l'autre situation où l'on flotte : rien ne permet de les distinguer, tant que la cabine est petite.";}
window.SIMS.ascenseur={html:()=>box('simAS','Simulation','La cabine d’Einstein',`<canvas id="asCv" aria-label="Bille et rayon lumineux dans une cabine fermée"></canvas>
<div class="ctrls"><label>Situation ${sel('asK',[...Object.keys(ASS).map(k=>[k,ASS[k][0]]),['mystere','Situation mystère']])}</label><button type="button" class="btn" id="asM" style="min-height:40px">Nouvelle situation mystère</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">situation</span><br><span class="readout" id="asSv" style="font-size:20px"></span></span><span><span class="note">la bille lâchée</span><br><span class="readout" id="asBv" style="font-size:20px"></span></span><span><span class="note">le rayon lumineux</span><br><span class="readout" id="asLv" style="font-size:20px"></span></span></div>
<p class="note" style="margin-top:8px" id="asN"></p>
<p class="note" style="margin-top:10px">Cabine petite et fermée, sans fenêtre. Dans une grande cabine, les effets de marée finiraient par trahir la présence de la Terre (chapitre 3.2). La déviation réelle de la lumière sur quelques mètres est de l'ordre d'un millionième de milliardième de mètre.</p>`),init:()=>{AS.k='terre';AS.mys=null;AS.t0=0;cancelAnimationFrame(AS.raf);asUpd();AS.raf=requestAnimationFrame(asDraw);}};
document.addEventListener('change',e=>{if(e.target.id==='asK'){AS.k=e.target.value;AS.mys=null;AS.t0=0;asUpd();}});
document.addEventListener('click',e=>{if(e.target&&e.target.id==='asM'){AS.k='mystere';AS.mys=null;AS.t0=0;const s=document.getElementById('asK');if(s)s.value='mystere';asUpd();}});

/* ---------- 3.2 : deux voyageurs vers le nord ---------- */
/* Sphère de rayon 6 371 km. Écart entre deux méridiens : d₀ cos(latitude). */
const GL={d0:100,lat:0};
function glDraw(){const cv=document.getElementById('glCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const cx=narrow?w*.5:w*.3,cy=h*.55,R=Math.min(w*(narrow?.4:.25),h*.42),tilt=.35;
  c.fillStyle='rgba(79,134,198,.35)';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.3)';c.stroke();
  const P=(lat,lon)=>{const x=Math.cos(lat)*Math.sin(lon),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(lon);const y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);return [cx+R*x,cy-R*y2,z2];};
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([3,4]);c.beginPath();for(let i=0;i<=60;i++){const [x,y,z]=P(0,-Math.PI/2+i/60*Math.PI);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.setLineDash([]);
  const dl=Math.max(GL.d0/6371,.02)*(GL.d0<300?6:1);const L=GL.lat*Math.PI/180;
  [[-dl/2,css('--acc')],[dl/2,css('--acc2')]].forEach(([lon,col])=>{c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();for(let i=0;i<=40;i++){const la=L*i/40,[x,y]=P(la,lon);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineWidth=1;const [x,y]=P(L,lon);c.fillStyle=col;c.beginPath();c.arc(x,y,6,0,7);c.fill();});
  const [px,py]=P(Math.PI/2,0);c.fillStyle='#fff';c.beginPath();c.arc(px,py,3,0,7);c.fill();c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText('pôle Nord',px+6,py-4);
  c.fillStyle='rgba(255,255,255,.7)';c.fillText(GL.d0<300?'écart de départ agrandi pour être visible':'',12,h-10);}
function glUpd(){const d=GL.d0*Math.cos(GL.lat*Math.PI/180),km=6371*GL.lat*Math.PI/180;document.getElementById('glDv').textContent=nf(km,0)+' km';document.getElementById('glLv').textContent=nf(GL.lat,0)+'° N';
  document.getElementById('glSv').textContent=(d<1?nf(d*1000,0)+' m':nf(d,d<10?1:0)+' km');document.getElementById('glN').textContent=GL.lat>=89.9?"Les deux voyageurs se retrouvent au pôle, sans avoir jamais tourné ni subi la moindre force.":"Chacun avance tout droit, sans jamais tourner. Pourtant leur écart a diminué de "+nf(100*(1-Math.cos(GL.lat*Math.PI/180)),0)+" % : c'est l'effet de la courbure de la Terre, comme les effets de marée sont celui de la courbure de l'espace-temps.";glDraw();}
window.SIMS.globe={html:()=>box('simGL','Simulation','Deux voyageurs vers le nord',`<canvas id="glCv" aria-label="Deux voyageurs partis de l'équateur vers le nord sur un globe"></canvas>
<div class="ctrls"><label>Écart au départ ${sel('glS',[['100','100 km'],['1000','1 000 km'],['10','10 km']])}</label><label>Distance parcourue vers le nord <input type="range" id="glR" min="0" max="90" step="0.5" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">distance parcourue</span><br><span class="readout" id="glDv"></span></span><span><span class="note">latitude atteinte</span><br><span class="readout" id="glLv"></span></span><span><span class="note">écart entre les deux</span><br><span class="readout" id="glSv"></span></span></div>
<p class="note" style="margin-top:8px" id="glN"></p>
<p class="note" style="margin-top:10px">Terre sphérique de 6 371 km de rayon ; l'écart entre deux méridiens vaut l'écart à l'équateur multiplié par le cosinus de la latitude. Analogie : en relativité générale, ce sont des trajectoires dans l'espace-temps, et non à la surface d'une sphère, qui convergent.</p>`),init:()=>{GL.d0=100;GL.lat=0;glUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='glR'){GL.lat=+e.target.value;glUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='glS'){GL.d0=+e.target.value;glUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('glCv'))glDraw();});

/* ---------- 3.3 : la lumière déviée ---------- */
/* Déviation α = 4GM/(c²b), Newton (grains de lumière) : 2GM/(c²b). */
const EC={k:'sun',x:1};const ECO={sun:['Le Soleil',1.989e30,6.957e8],jup:['Jupiter',1.898e27,6.9911e7],wd:['Sirius B (naine blanche)',2.04e30,5.8e6],ns:['Une étoile à neutrons',2.8e30,1.24e4],gal:['Une galaxie (10¹² masses solaires)',1.989e42,1.5e20]};
function ecDraw(){const cv=document.getElementById('ecCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.6:.3);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const [,M,Rr]=ECO[EC.k],b=Rr*EC.x,a=4*6.674e-11*M/(299792458**2*b);
  const cx=w*.5,cy=h*.62,rr=Math.min(h*.18,40);c.fillStyle=EC.k==='ns'?'#CFE0FF':EC.k==='gal'?'rgba(255,224,138,.5)':'#FFC94A';c.beginPath();c.arc(cx,cy,rr,0,7);c.fill();
  const y0=cy-rr*Math.min(EC.x,2.6),ang=Math.max(.03,Math.min(.45,.25*(Math.log10(a)+9)/6));/* angle très exagéré */
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([4,5]);c.beginPath();c.moveTo(10,y0);c.lineTo(w-10,y0);c.stroke();c.setLineDash([]);
  c.strokeStyle='#FFE08A';c.lineWidth=2.4;c.beginPath();c.moveTo(10,y0);c.lineTo(cx,y0);c.lineTo(w-10,y0+Math.tan(ang)*(w-10-cx));c.stroke();c.lineWidth=1;
  c.fillStyle='rgba(255,255,255,.75)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText('trajet de la lumière (angle très exagéré)',12,18);}
function ecUpd(){const [,M,Rr]=ECO[EC.k],b=Rr*EC.x,a=4*6.674e-11*M/(299792458**2*b),as=a*206264.8;const f=v=>v>=3600?nf(v/3600,1)+'°':v>=.1?nf(v,2)+'″':v>=1e-3?nf(v*1000,2)+' millièmes de ″':nf(v*1e6,2)+' millionièmes de ″';
  document.getElementById('ecXv').textContent=nf(EC.x,1)+' rayons';document.getElementById('ecEv').textContent=f(as);document.getElementById('ecNv').textContent=f(as/2);
  document.getElementById('ecN').textContent=EC.k==='ns'?"Près d'une étoile à neutrons, la déviation est énorme : la lumière fait presque le tour de l'astre, ce qui permet de voir une partie de sa face cachée.":EC.k==='gal'?"Une galaxie dévie la lumière des objets situés derrière elle de quelques secondes d'arc : c'est le principe des lentilles gravitationnelles, qui produisent arcs et images multiples.":EC.k==='jup'?"Jupiter dévie la lumière d'environ 16 millièmes de seconde d'arc au ras de sa surface : c'est mesurable par les radiotélescopes.":"Au bord du Soleil, 1,75 seconde d'arc : la valeur testée pendant l'éclipse de 1919. Elle diminue comme l'inverse de la distance.";ecDraw();}
window.SIMS.eclipse={html:()=>box('simEC','Simulation','La lumière déviée',`<canvas id="ecCv" aria-label="Rayon lumineux dévié par un astre"></canvas>
<div class="ctrls"><label>Astre ${sel('ecK',Object.keys(ECO).map(k=>[k,ECO[k][0]]))}</label><label>Distance du rayon au centre <input type="range" id="ecR" min="1" max="10" step="0.1" value="1"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">passage à</span><br><span class="readout" id="ecXv"></span></span><span><span class="note">déviation selon Einstein</span><br><span class="readout" id="ecEv"></span></span><span><span class="note">selon Newton (grains de lumière)</span><br><span class="readout" id="ecNv"></span></span></div>
<p class="note" style="margin-top:8px" id="ecN"></p>
<p class="note" style="margin-top:10px">Formule de champ faible α = 4GM/(c²b), où b est la distance du rayon au centre de l'astre, exprimée ici en rayons de l'astre. Pour l'étoile à neutrons, la formule n'est qu'une approximation : la vraie déviation est encore plus forte. Une seconde d'arc est 1/3 600 de degré.</p>`),init:()=>{EC.k='sun';EC.x=1;ecUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='ecR'){EC.x=+e.target.value;ecUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='ecK'){EC.k=e.target.value;ecUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('ecCv'))ecDraw();});

/* ---------- 4.1 : le passage d'une onde ---------- */
const GW={lh:-21,pol:'plus',raf:0};
function gwDraw(ts){const cv=document.getElementById('gwCv');if(!cv){cancelAnimationFrame(GW.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.34);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const t=(ts||0)/1000,s=.28*Math.sin(2*Math.PI*t*.6);
  const cx=narrow?w*.5:w*.25,cy=narrow?h*.42:h*.5,R=Math.min(w,h)*(narrow?.22:.3);
  for(let j=0;j<16;j++){const a=j/16*6.283;let x=Math.cos(a),y=Math.sin(a);if(GW.pol==='plus'){x*=1+s;y*=1-s;}else{const u=x,v=y;x=u+s*v;y=v+s*u;}c.fillStyle=css('--acc');c.beginPath();c.arc(cx+R*x,cy+R*y,5,0,7);c.fill();}
  c.strokeStyle='rgba(255,255,255,.2)';c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  if(!narrow){const ox=w*.58,oy=h*.82,L=Math.min(w*.3,h*.6),sx=1+s*.4,sy=1-s*.4;c.strokeStyle='#FFE08A';c.lineWidth=2;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+L*sx,oy);c.moveTo(ox,oy);c.lineTo(ox,oy-L*sy);c.stroke();c.lineWidth=1;c.fillStyle='#fff';c.fillRect(ox+L*sx-2,oy-10,4,20);c.fillRect(ox-10,oy-L*sy-2,20,4);c.font='12px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.7)';c.fillText('bras d\'un interféromètre',ox,oy+20);}
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText('déformation exagérée '+(GW.lh>-3?'':'environ 10'+String(Math.round(-GW.lh-.55)).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])+' fois'),12,18);
  GW.raf=requestAnimationFrame(gwDraw);}
function gwUpd(){const hh=Math.pow(10,GW.lh),dL=hh*4000;document.getElementById('gwHv').textContent='10'+String(Math.round(GW.lh*10)/10).replace('-','⁻').replace('.',',').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  const f=v=>v>=1e-3?nf(v*1000,2)+' mm':v>=1e-9?nf(v*1e9,2)+' nm':v>=1e-15?nf(v*1e15,2)+' fm':nf(v*1e18,1)+' × 10⁻¹⁸ m';document.getElementById('gwLv').textContent=f(dL);
  document.getElementById('gwPv').textContent=dL>=1.7e-15?nf(dL/1.7e-15,0)+' fois sa taille':'1/'+nf(Math.round(1.7e-15/dL),0)+' de sa taille';
  document.getElementById('gwN').textContent=GW.lh<=-20.5?"C'est l'ordre de grandeur des signaux réellement captés par LIGO : une variation bien plus petite qu'un noyau atomique sur 4 kilomètres.":GW.lh<-15?"Une onde de cette amplitude serait celle d'une fusion de trous noirs très proche de nous, à l'échelle de la galaxie.":"Une telle onde n'existerait qu'au voisinage immédiat d'une fusion : elle étirerait sensiblement les objets.";}
window.SIMS.onde={html:()=>box('simGW','Simulation','Le passage d’une onde gravitationnelle',`<canvas id="gwCv" aria-label="Anneau de particules et bras d'interféromètre déformés par une onde"></canvas>
<div class="ctrls"><label>Polarisation ${sel('gwP',[['plus','« plus »'],['croix','« croix »']])}</label><label>Amplitude de l'onde <input type="range" id="gwR" min="-23" max="-1" step="0.1" value="-21"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">amplitude h</span><br><span class="readout" id="gwHv"></span></span><span><span class="note">variation d'un bras de 4 km</span><br><span class="readout" id="gwLv"></span></span><span><span class="note">comparée à un proton</span><br><span class="readout" id="gwPv"></span></span></div>
<p class="note" style="margin-top:8px" id="gwN"></p>
<p class="note" style="margin-top:10px">ΔL = h × L pour un bras de 4 km ; diamètre d'un proton : environ 1,7 × 10⁻¹⁵ m. L'onde se propage perpendiculairement à l'écran. Les deux polarisations diffèrent par une rotation de 45°.</p>`),init:()=>{GW.lh=-21;GW.pol='plus';cancelAnimationFrame(GW.raf);gwUpd();GW.raf=requestAnimationFrame(gwDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='gwR'){GW.lh=+e.target.value;gwUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='gwP'){GW.pol=e.target.value;}});

/* ---------- 4.2 : la courbe de rotation d'une galaxie ---------- */
/* Disque visible : v_d(r) ≈ v₀ √((1 − e^(−x)(1 + x)) / x), x = r/a (masse concentrée vers le centre) ;
   halo de matière noire « isotherme » : v_h(r) = v_h∞ √(1 − (r_c/r) arctan(r/r_c)). Points : courbe plate schématique. */
const RO={vh:0};
const roVis=r=>{const x=r/3;return 260*Math.sqrt((1-Math.exp(-x)*(1+x))/x);};
const roHal=(r,vh)=>vh*Math.sqrt(Math.max(0,1-(4/r)*Math.atan(r/4)));
const roObs=[2,4,6,8,10,12,15,18,21,24,27,30].map(r=>[r,220*(1-Math.exp(-r/2.2))+((r*7)%5-2)*2]);
function roDraw(){const cv=document.getElementById('roCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const x0=46,x1=w-14,yt=16,yb=h-34,X=r=>x0+(x1-x0)*r/30,Y=v=>yb-(yb-yt)*v/300;
  c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(x0,yt);c.lineTo(x0,yb);c.lineTo(x1,yb);c.stroke();
  c.fillStyle='rgba(255,255,255,.6)';c.font='11px Inter, sans-serif';c.textAlign='center';[0,10,20,30].forEach(r=>c.fillText(r+' kpc',X(r),yb+15));c.textAlign='right';[100,200,300].forEach(v=>c.fillText(String(v),x0-5,Y(v)+4));
  const plot=(fn,col,dash,wd)=>{c.strokeStyle=col;c.lineWidth=wd;c.setLineDash(dash);c.beginPath();for(let i=1;i<=150;i++){const r=i/5,v=fn(r);i>1?c.lineTo(X(r),Y(v)):c.moveTo(X(r),Y(v));}c.stroke();c.setLineDash([]);c.lineWidth=1;};
  plot(roVis,'rgba(255,255,255,.6)',[5,4],1.6);if(RO.vh>0)plot(r=>roHal(r,RO.vh),css('--acc2'),[2,4],1.6);plot(r=>Math.hypot(roVis(r),roHal(r,RO.vh)),css('--acc'),[],2.6);
  roObs.forEach(([r,v])=>{c.fillStyle='#fff';c.beginPath();c.arc(X(r),Y(v),3.5,0,7);c.fill();});
  c.textAlign='left';c.font='12px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.75)';c.fillText(narrow?'points : mesures ; trait : total':'points : mesures ; tirets : matière visible ; trait : total',x0+8,yt+12);}
function roUpd(){const res=Math.sqrt(roObs.reduce((s,[r,v])=>s+(Math.hypot(roVis(r),roHal(r,RO.vh))-v)**2,0)/roObs.length);
  const Mvis=1,Mh=RO.vh?(RO.vh*RO.vh*30)/(260*260*3*.3):0;document.getElementById('roHv').textContent=nf(RO.vh,0)+' km/s';document.getElementById('roEv').textContent=nf(res,0)+' km/s';
  document.getElementById('roN').textContent=RO.vh<60?"Avec la seule matière visible, la vitesse devrait baisser loin du centre, comme pour les planètes du système solaire. Les mesures disent le contraire.":res<15?"Le halo invisible rend la courbe plate et reproduit les mesures. Il contient alors plusieurs fois plus de masse que les étoiles et le gaz : c'est l'hypothèse de la matière noire.":"Le halo améliore l'accord, mais pas encore assez : ajustez sa vitesse caractéristique.";roDraw();}
window.SIMS.rotation={html:()=>box('simRO','Simulation','Ajoute un halo de matière noire',`<canvas id="roCv" aria-label="Courbe de rotation d'une galaxie avec et sans halo de matière noire"></canvas>
<div class="ctrls"><label>Halo de matière noire <input type="range" id="roR" min="0" max="250" step="1" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">vitesse caractéristique du halo</span><br><span class="readout" id="roHv"></span></span><span><span class="note">écart moyen avec les mesures</span><br><span class="readout" id="roEv"></span></span></div>
<p class="note" style="margin-top:8px" id="roN"></p>
<p class="note" style="margin-top:10px">Modèle simplifié : disque visible concentré vers le centre et halo sphérique « isotherme », dont la masse croît proportionnellement à la distance. Les points imitent une courbe de rotation plate typique, comme celles mesurées par Vera Rubin et Kent Ford. La gravité modifiée (MOND) propose une autre façon d'obtenir ce résultat.</p>`),init:()=>{RO.vh=0;const r=document.getElementById('roR');if(r)r.value=0;roUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='roR'){RO.vh=+e.target.value;roUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('roCv'))roDraw();});

/* ---------- 4.3 : le bilan relativiste d'une horloge ---------- */
/* Par rapport à une horloge au sol : gravité +GM/c² (1/R − 1/(R+h)), vitesse −v²/2c² (rotation du sol négligée). */
const HL={k:'gps'};const HLO={everest:["Sommet de l'Everest",8849,0],avion:['Avion de ligne',10000,250],iss:['Station spatiale',400e3,7660],gps:['Satellite GPS',20200e3,3874],geo:['Satellite géostationnaire',35786e3,3075],lune:['Distance de la Lune',384000e3,1022]};
function hlCalc(){const [,hh,v]=HLO[HL.k],GM=3.986e14,R=6.371e6,c2=299792458**2;const gr=GM/c2*(1/R-1/(R+hh)),sr=-v*v/(2*c2);return {gr,sr,tot:gr+sr};}
const hlFmt=x=>{const d=x*86400;const a=Math.abs(d);return (d<0?'−':'+')+(a>=1e-6?nf(a*1e6,a*1e6<10?1:0)+' μs':nf(a*1e9,a*1e9<10?1:0)+' ns')+'/jour';};
function hlDraw(){const cv=document.getElementById('hlCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.6:.28);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const r=hlCalc(),m=Math.max(Math.abs(r.gr),Math.abs(r.sr),Math.abs(r.tot),1e-16),cx=w*.5,sc=(w*.42)/m;
  c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.moveTo(cx,10);c.lineTo(cx,h-10);c.stroke();
  [['altitude (gravité)',r.gr,css('--acc')],['vitesse',r.sr,css('--acc2')],['bilan',r.tot,'#fff']].forEach(([t,v,col],i)=>{const y=h*(.2+i*.28);c.fillStyle=col;c.globalAlpha=i===2?.9:.75;c.fillRect(Math.min(cx,cx+v*sc),y-10,Math.abs(v*sc),20);c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.85)';c.font='12px Inter, sans-serif';c.textAlign=v>=0?'right':'left';c.fillText(t,cx+(v>=0?-6:6),y+4);});
  c.textAlign='left';c.fillStyle='rgba(255,255,255,.6)';c.fillText('← retarde',8,h-8);c.textAlign='right';c.fillText('avance →',w-8,h-8);}
function hlUpd(){const r=hlCalc(),[,hh,v]=HLO[HL.k];document.getElementById('hlAv').textContent=hh>=1e6?nf(hh/1e3,0)+' km':nf(hh,0)+' m';document.getElementById('hlVv').textContent=v>=1000?nf(v/1000,2)+' km/s':nf(v,0)+' m/s';
  document.getElementById('hlGv').textContent=hlFmt(r.gr);document.getElementById('hlSv').textContent=hlFmt(r.sr);document.getElementById('hlTv').textContent=hlFmt(r.tot);
  document.getElementById('hlN').textContent=HL.k==='iss'?"Dans la Station spatiale, la vitesse l'emporte : les astronautes vieillissent un peu moins vite que nous, d'environ 5 millièmes de seconde en six mois.":HL.k==='gps'?"Pour le GPS, l'altitude l'emporte : les horloges avancent de 38 microsecondes par jour, que le système corrige en permanence.":HL.k==='everest'?"Au sommet de l'Everest, le temps passe un peu plus vite qu'au niveau de la mer : environ 80 nanosecondes par jour.":"Selon l'altitude et la vitesse, la relativité restreinte et la relativité générale se combinent ou se compensent.";hlDraw();}
window.SIMS.horloges={html:()=>box('simHL','Simulation','Le bilan relativiste d’une horloge',`<canvas id="hlCv" aria-label="Avance ou retard d'une horloge selon son altitude et sa vitesse"></canvas>
<div class="ctrls"><label>Horloge ${sel('hlK',Object.keys(HLO).map(k=>[k,HLO[k][0]]))}</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">altitude</span><br><span class="readout" id="hlAv"></span></span><span><span class="note">vitesse</span><br><span class="readout" id="hlVv"></span></span><span><span class="note">effet de l'altitude</span><br><span class="readout" id="hlGv"></span></span><span><span class="note">effet de la vitesse</span><br><span class="readout" id="hlSv"></span></span><span><span class="note">bilan par rapport au sol</span><br><span class="readout" id="hlTv"></span></span></div>
<p class="note" style="margin-top:8px" id="hlN"></p>
<p class="note" style="margin-top:10px">Effet de la gravité : GM/c² × (1/R − 1/(R + h)) ; effet de la vitesse : −v²/2c². Comparaison avec une horloge immobile au niveau de la mer, rotation de la Terre négligée. Valeurs proches de celles des chapitres 2.2 et 3.3.</p>`),init:()=>{HL.k='gps';const s=document.getElementById('hlK');if(s)s.value='gps';hlUpd();}};
document.addEventListener('change',e=>{if(e.target.id==='hlK'){HL.k=e.target.value;hlUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('hlCv'))hlDraw();});
})();

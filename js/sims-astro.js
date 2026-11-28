/* Simulations du module Astrophysique. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- 1.1 : la distance par une céphéide ---------- */
/* Loi de Leavitt en bande V : M = −2,43 (log P − 1) − 4,05 (Benedict et al. 2007). Extinction négligée. */
const GAL={lmc:['Grand Nuage de Magellan',49.6e3],smc:['Petit Nuage de Magellan',62e3],m31:['Andromède (M31)',765e3],m100:['Galaxie M100',17e6]};
const CE={g:'lmc',P:10,t0:0,raf:0};
const Mv=P=>-2.43*(Math.log10(P)-1)-4.05;
const appm=(P,d)=>Mv(P)+5*Math.log10(d/10);
const lyr=pc=>pc*3.2616;
function fmtD(pc){const ly=lyr(pc);return ly>=1e6?nf(ly/1e6,ly>=1e7?0:1)+' millions d\'a.l.':nf(ly/1e3,0)+' 000 a.l.';}
function ceDraw(ts){const cv=document.getElementById('ceCv');if(!cv){cancelAnimationFrame(CE.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.75:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const t=(ts||0)/1000,ph=((t/(CE.P/4))%1+1)%1;/* 1 jour simulé = 0,25 s */
  const light=ph<.15?ph/.15:1-(ph-.15)/.85;/* courbe en dents de scie */
  const sx=narrow?w*.22:w*.13,sy=h*.45,rad=(narrow?26:30)*(1+.25*light);
  const gr=c.createRadialGradient(sx,sy,2,sx,sy,rad*2.2);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.35,acc2);gr.addColorStop(1,'rgba(0,0,0,0)');
  c.globalAlpha=.55+.45*light;c.fillStyle=gr;c.beginPath();c.arc(sx,sy,rad*2.2,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.textAlign='center';c.fillText('céphéide',sx,h-14);
  /* courbe de lumière */
  const x0=narrow?w*.42:w*.28,x1=w-16,y0=h*.18,y1=h*.72;c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.strokeStyle=acc;c.lineWidth=2.5;c.beginPath();const span=CE.P*3;for(let i=0;i<=200;i++){const tt=i/200*span,p=((tt/CE.P)%1),l=p<.15?p/.15:1-(p-.15)/.85;const x=x0+(x1-x0)*i/200,y=y1-(y1-y0)*(.1+.8*l);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  const cur=((t/(CE.P/4))%3+3)%3/3;c.fillStyle=acc2;c.beginPath();c.arc(x0+(x1-x0)*cur,y1-(y1-y0)*(.1+.8*light),5,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';c.textAlign='left';c.fillText('éclat',x0+4,y0-6);c.textAlign='right';c.fillText('temps : trois périodes de '+nf(CE.P,1)+' jours',x1,y1+18);
  CE.raf=requestAnimationFrame(ceDraw);}
function ceUpd(){const d=GAL[CE.g][1],m=appm(CE.P,d),M=Mv(CE.P);
  document.getElementById('ceP').textContent=nf(CE.P,1)+' j';document.getElementById('ceM').textContent=nf(M,2);
  document.getElementById('cem').textContent=nf(m,2);document.getElementById('ceD').textContent=fmtD(d);
  document.getElementById('ceN').textContent=m>26?"Trop faible pour la plupart des télescopes : il faut Hubble ou JWST.":m>20?"Accessible aux grands télescopes.":"Visible avec un télescope moyen.";}
window.SIMS.cepheide={html:()=>box('simCE','Simulation','Mesure la distance d’une galaxie',`<canvas id="ceCv" aria-label="Céphéide pulsante et sa courbe de lumière"></canvas>
<div class="ctrls"><label>Galaxie ${sel('ceG',Object.keys(GAL).map(k=>[k,GAL[k][0]]))}</label><label>Période de la céphéide <input type="range" id="ceR" min="3" max="60" step="0.5" value="10"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">1 · période mesurée</span><br><span class="readout" id="ceP"></span></span><span><span class="note">2 · magnitude absolue (loi de Leavitt)</span><br><span class="readout" id="ceM"></span></span><span><span class="note">3 · magnitude apparente mesurée</span><br><span class="readout" id="cem"></span></span><span><span class="note">4 · distance déduite</span><br><span class="readout" id="ceD"></span></span></div>
<p class="note" style="margin-top:8px" id="ceN"></p>
<p class="note" style="margin-top:10px">La période donne la magnitude absolue M, c'est-à-dire la luminosité réelle. L'écart avec la magnitude apparente m mesurée au télescope donne la distance : d = 10^((m − M + 5) / 5) parsecs. Calcul avec la loi de Leavitt calibrée par les parallaxes du télescope Hubble (Benedict et al., 2007), sans tenir compte de la poussière, qui en pratique atténue la lumière et doit être corrigée.</p>`),init:()=>{CE.g='lmc';CE.P=10;ceUpd();cancelAnimationFrame(CE.raf);CE.raf=requestAnimationFrame(ceDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='ceR'){CE.P=+e.target.value;ceUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='ceG'){CE.g=e.target.value;ceUpd();}});

/* ---------- 1.2 : la température commande les raies de l'hydrogène ---------- */
/* Équations de Boltzmann et de Saha pour l'hydrogène, pression électronique fixée à 20 Pa
   (valeur d'école, cf. Carroll et Ostlie, An Introduction to Modern Astrophysics, chap. 8). */
const kB=1.380649e-23,me=9.109e-31,hP=6.626e-34,eV=1.602e-19,Pe=20;
const hy=T=>{const b=4*Math.exp(-10.2*eV/(kB*T)),ex=b/(1+b);
  const ion=(2*kB*T/Pe)*(1/2)*Math.pow(2*Math.PI*me*kB*T/(hP*hP),1.5)*Math.exp(-13.6*eV/(kB*T));const neu=1/(1+ion);return {ex,neu,f:ex*neu};};
let HMAX=0;for(let T=3000;T<=40000;T+=50)HMAX=Math.max(HMAX,hy(T).f);
const cls=T=>T>=30000?'O':T>=10000?'B':T>=7500?'A':T>=6000?'F':T>=5200?'G':T>=3700?'K':'M';
const planck=(l,T)=>1/(Math.pow(l,5)*(Math.exp(hP*2.998e8/(l*kB*T))-1));
const bbCol=T=>{const v=[650e-9,550e-9,450e-9].map(l=>planck(l,T)),m=Math.max(...v);return v.map(x=>Math.round(255*Math.pow(x/m,.45)));};
const STARS={sun:['Soleil',5772],vega:['Véga',9600],rigel:['Rigel',12100],betel:['Bételgeuse',3600],spica:['Spica',22400]};
const RA={T:5772};
function raDraw(){const cv=document.getElementById('raCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.9:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const col=bbCol(RA.T),sx=narrow?w*.5:w*.12,sy=narrow?h*.12:h*.45,rad=narrow?20:34;
  const gr=c.createRadialGradient(sx,sy,2,sx,sy,rad*2);gr.addColorStop(0,'#fff');gr.addColorStop(.45,`rgb(${col})`);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.arc(sx,sy,rad*2,0,7);c.fill();
  c.fillStyle='#fff';c.font='700 15px Inter, sans-serif';c.textAlign='center';c.fillText('type '+cls(RA.T),sx,narrow?sy+rad*2+8:h-16);
  /* courbes en fonction de la température (échelle log) */
  const x0=narrow?28:w*.27,x1=w-30,y0=narrow?h*.5:h*.1,y1=h-44;const lT=T=>x0+(x1-x0)*(Math.log10(T)-Math.log10(3000))/(Math.log10(40000)-Math.log10(3000));
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.textAlign='center';
  [3000,5000,10000,20000,40000].forEach(T=>{const x=lT(T);c.fillText(nf(T,0),x,y1+16);c.beginPath();c.moveTo(x,y1);c.lineTo(x,y1-4);c.stroke();});
  const plot=(fn,color,wd,dash)=>{c.strokeStyle=color;c.lineWidth=wd;c.setLineDash(dash||[]);c.beginPath();for(let i=0;i<=240;i++){const T=3000*Math.pow(40000/3000,i/240),v=fn(T);const x=lT(T),y=y1-(y1-y0)*v;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.setLineDash([]);};
  plot(T=>hy(T).neu,'rgba(255,255,255,.55)',1.5,[5,5]);
  plot(T=>hy(T).f/HMAX,acc,3);
  const xc=lT(RA.T);c.strokeStyle=acc2;c.lineWidth=2;c.beginPath();c.moveTo(xc,y0);c.lineTo(xc,y1);c.stroke();
  const ly=narrow?y0-26:y0+16;c.textAlign='left';c.fillStyle=acc;c.font='700 12px Inter, sans-serif';c.fillText('force des raies de l\'hydrogène',narrow?x0:x0+8,ly);
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.fillText('- - atomes encore neutres',narrow?x0:x0+8,ly+15);
  c.textAlign='right';c.fillText('température de surface (K)',x1,y1+34);}
function raUpd(){const T=RA.T,r=hy(T);document.getElementById('raT').textContent=nf(T,0)+' K';document.getElementById('raC').textContent=cls(T);
  document.getElementById('raL').textContent=nf(2.898e6/T,0)+' nm';{const v=100*r.f/HMAX;document.getElementById('raF').textContent=v<1?'moins de 1 %':nf(v,0)+' %';}
  document.getElementById('raN').textContent=T<7000?"Trop froid : presque tous les atomes d'hydrogène sont dans leur état le plus bas, d'où ils ne peuvent pas absorber la lumière visible.":T>13000?"Trop chaud : l'hydrogène est presque entièrement ionisé ; un atome sans électron ne produit plus de raie.":"Zone idéale : assez d'atomes excités, et encore assez d'atomes neutres. Les raies de l'hydrogène sont au plus fort.";
  raDraw();}
window.SIMS.raies={html:()=>box('simRA','Simulation','Pourquoi l’hydrogène se cache',`<canvas id="raCv" aria-label="Couleur de l'étoile et force des raies de l'hydrogène selon la température"></canvas>
<div class="ctrls"><label>Étoile ${sel('raS',[['', 'au choix'],...Object.keys(STARS).map(k=>[k,STARS[k][0]])])}</label><label>Température de surface <input type="range" id="raR" min="3000" max="40000" step="50" value="5772"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">température</span><br><span class="readout" id="raT"></span></span><span><span class="note">type spectral</span><br><span class="readout" id="raC"></span></span><span><span class="note">pic d'émission (loi de Wien)</span><br><span class="readout" id="raL"></span></span><span><span class="note">force des raies de l'hydrogène</span><br><span class="readout" id="raF"></span></span></div>
<p class="note" style="margin-top:8px" id="raN"></p>
<p class="note" style="margin-top:10px">Une raie visible de l'hydrogène (série de Balmer) n'apparaît que si l'atome est neutre et déjà excité sur son deuxième niveau d'énergie. L'équation de Boltzmann donne la part d'atomes excités, celle de Saha la part d'atomes ionisés ; leur produit culmine vers 10 000 K. Calcul pour une pression électronique fixée à 20 pascals, valeur d'école ; la composition est la même partout : seule la température change. C'est le raisonnement de Cecilia Payne en 1925.</p>`),init:()=>{RA.T=5772;const r=document.getElementById('raR');if(r)r.value=5772;raUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='raR'){RA.T=+e.target.value;const s=document.getElementById('raS');if(s)s.value='';raUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='raS'&&STARS[e.target.value]){RA.T=STARS[e.target.value][1];document.getElementById('raR').value=RA.T;raUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('raCv'))raDraw();});
})();

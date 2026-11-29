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

/* ---------- 1.3 : placer une étoile sur le diagramme HR ---------- */
/* L = R² (T / 5 772)⁴ en unités solaires (loi de Stefan-Boltzmann). Rayon typique de la séquence
   principale estimé par R ∝ T^1,68 (déduit de L ∝ M^3,5 et R ∝ M^0,8) : ordre de grandeur. */
const HRP={sun:['Soleil',5772,1],proxima:['Proxima du Centaure',3040,.15],sirius:['Sirius A',9940,1.7],siriusb:['Sirius B',25000,.0084],aldeb:['Aldébaran',3900,45],betel:['Bételgeuse',3600,760],rigel:['Rigel',12100,79]};
const HR={T:5772,R:1};
const hrL=(T,R)=>R*R*Math.pow(T/5772,4);
const hrKind=(T,R)=>{const L=hrL(T,R),rms=Math.pow(T/5772,1.68),q=R/rms;
  if(R<.05)return ['Naine blanche',"Un cœur d'étoile éteinte, de la taille d'une planète : très chaud mais minuscule, donc peu lumineux."];
  if(q<2.5&&q>.3)return ['Séquence principale',"Une étoile dans la force de l'âge, qui transforme de l'hydrogène en hélium dans son cœur, comme le Soleil."];
  if(L>1e4)return ['Supergéante',"Une étoile très massive en fin de vie, gonflée et extrêmement lumineuse ; elle finira probablement en supernova."];
  if(q>=2.5)return ['Géante',"Une étoile qui a épuisé l'hydrogène de son cœur et s'est dilatée : c'est l'avenir du Soleil, dans environ 5 milliards d'années."];
  return ['Cas inhabituel',"Ni sur la séquence principale ni parmi les géantes : peu d'étoiles réelles occupent cette zone."];};
function hrDraw(){const cv=document.getElementById('hrCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.95:.5);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const x0=narrow?40:60,x1=w-16,y0=16,y1=h-40;
  const X=T=>x0+(x1-x0)*(Math.log10(40000)-Math.log10(T))/(Math.log10(40000)-Math.log10(2500)),Y=L=>y1-(y1-y0)*(Math.log10(L)+5)/11;
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.strokeRect(x0,y0,x1-x0,y1-y0);
  /* séquence principale */
  c.strokeStyle=acc;c.globalAlpha=.25;c.lineWidth=narrow?16:22;c.lineCap='round';c.beginPath();for(let i=0;i<=40;i++){const T=2800*Math.pow(38000/2800,i/40),L=hrL(T,Math.pow(T/5772,1.68));const x=X(T),y=Y(L);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.globalAlpha=1;c.lineCap='butt';
  /* rayons constants */
  c.setLineDash([3,5]);c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;c.font='11px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.55)';
  [.01,1,100].forEach(r=>{c.beginPath();let st=0,lx=0,ly=0;for(let i=0;i<=40;i++){const T=2600*Math.pow(39000/2600,i/40),L=hrL(T,r),y=Y(L);if(y<y0||y>y1)continue;const x=X(T);st?c.lineTo(x,y):c.moveTo(x,y);st=1;lx=x;ly=y;}c.stroke();});
  c.setLineDash([]);
  /* repères */
  c.textAlign='center';[30000,10000,5000,3000].forEach(T=>c.fillText(nf(T,0),X(T),y1+15));c.fillText('température (K)',(x0+x1)/2,y1+31);
  c.textAlign='right';[-4,-2,0,2,4,6].forEach(e=>c.fillText(e?'10^'+e:'1',x0-5,Y(Math.pow(10,e))+4));
  /* étoiles de référence */
  c.textAlign='left';Object.values(HRP).forEach(([nm,T,R])=>{const x=X(T),y=Y(hrL(T,R));c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(x,y,3,0,7);c.fill();if(!narrow||nm==='Soleil')c.fillText(nm,x+6,y-5);});
  /* l'étoile choisie */
  const x=X(HR.T),y=Y(hrL(HR.T,HR.R)),col=`rgb(${bbCol(HR.T)})`;const rr=Math.max(4,Math.min(narrow?18:24,5+3*Math.log10(HR.R*100)));
  c.fillStyle=col;c.beginPath();c.arc(x,y,rr,0,7);c.fill();c.strokeStyle=acc2;c.lineWidth=2;c.beginPath();c.arc(x,y,rr+4,0,7);c.stroke();}
function hrUpd(){const L=hrL(HR.T,HR.R),[k,d]=hrKind(HR.T,HR.R);
  document.getElementById('hrTv').textContent=nf(HR.T,0)+' K';document.getElementById('hrRv').textContent=(HR.R<.1?nf(HR.R,3):HR.R<10?nf(HR.R,2):nf(HR.R,0))+' R☉';
  document.getElementById('hrLv').textContent=L<.01?nf(L,4):L<10?nf(L,2):nf(Math.round(L),0);document.getElementById('hrMv').textContent=nf(4.74-2.5*Math.log10(L),1);
  document.getElementById('hrK').textContent=k;document.getElementById('hrD').textContent=d;hrDraw();}
window.SIMS.hr={html:()=>box('simHR','Simulation','Place une étoile sur le diagramme',`<canvas id="hrCv" aria-label="Diagramme de Hertzsprung-Russell avec l'étoile choisie"></canvas>
<div class="ctrls"><label>Étoile ${sel('hrS',[['','au choix'],...Object.keys(HRP).map(k=>[k,HRP[k][0]])])}</label><label>Température <input type="range" id="hrT" min="2600" max="38000" step="50" value="5772"></label><label>Rayon <input type="range" id="hrR" min="-2.3" max="3" step="0.01" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">température</span><br><span class="readout" id="hrTv"></span></span><span><span class="note">rayon (Soleil = 1)</span><br><span class="readout" id="hrRv"></span></span><span><span class="note">luminosité (Soleil = 1)</span><br><span class="readout" id="hrLv"></span></span><span><span class="note">magnitude absolue</span><br><span class="readout" id="hrMv"></span></span></div>
<p style="margin:10px 0 0"><b class="lab" id="hrK"></b> <span id="hrD"></span></p>
<p class="note" style="margin-top:10px">La luminosité se calcule par la loi de Stefan-Boltzmann : L = R² × (T / 5 772)⁴, en prenant le Soleil pour unité. Une même température avec un rayon cent fois plus grand donne dix mille fois plus de lumière. Pointillés : rayon de 0,01, 1 et 100 fois celui du Soleil. Les étoiles de référence ont des valeurs approchées ; la bande colorée est la séquence principale, tracée en ordre de grandeur.</p>`),init:()=>{HR.T=5772;HR.R=1;hrUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='hrT'){HR.T=+e.target.value;}else if(e.target.id==='hrR'){HR.R=Math.pow(10,+e.target.value);}else return;const s=document.getElementById('hrS');if(s)s.value='';hrUpd();});
document.addEventListener('change',e=>{if(e.target.id==='hrS'&&HRP[e.target.value]){const [,T,R]=HRP[e.target.value];HR.T=T;HR.R=R;document.getElementById('hrT').value=T;document.getElementById('hrR').value=Math.log10(R);hrUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('hrCv'))hrDraw();});

/* ---------- 2.1 : chaîne proton-proton ou cycle CNO ? ---------- */
/* Lois de puissance de Bethe (1939) : chaîne pp ∝ T^3,5 (ici T^4), cycle CNO ∝ T^16 ;
   normalisées pour que le cycle CNO fournisse 1 % de l'énergie à 15,7 millions de degrés (Borexino, 2020). */
const FU={T:15.7};
const fuR=T=>{const pp=Math.pow(T/15.7,4),cno=.0101*Math.pow(T/15.7,16);return {pp,cno,f:cno/(pp+cno)};};
function fuDraw(){const cv=document.getElementById('fuCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const x0=narrow?40:60,x1=w-20,y0=20,y1=h-40,X=T=>x0+(x1-x0)*(T-10)/20,Y=v=>y1-(y1-y0)*v;
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.textAlign='center';[10,15,20,25,30].forEach(T=>c.fillText(T+' M',X(T),y1+15));c.fillText('température au cœur (millions de degrés)',(x0+x1)/2,y1+31);
  c.textAlign='right';[0,.5,1].forEach(v=>c.fillText(Math.round(v*100)+' %',x0-6,Y(v)+4));
  const plot=(fn,col)=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();for(let i=0;i<=200;i++){const T=10+20*i/200,v=fn(T);i?c.lineTo(X(T),Y(v)):c.moveTo(X(T),Y(v));}c.stroke();};
  plot(T=>1-fuR(T).f,acc);plot(T=>fuR(T).f,acc2);
  c.strokeStyle='#fff';c.setLineDash([4,4]);c.lineWidth=1.5;c.beginPath();c.moveTo(X(FU.T),y0);c.lineTo(X(FU.T),y1);c.stroke();c.setLineDash([]);
  c.textAlign='left';c.font='700 12px Inter, sans-serif';c.fillStyle=acc;c.fillText('chaîne proton-proton',x0+8,y0+16);c.fillStyle=acc2;c.fillText('cycle CNO',x0+8,y0+32);
  c.fillStyle='#fff';c.font='12px Inter, sans-serif';c.fillText('Soleil',X(15.7)+4,y1-8);}
function fuUpd(){const r=fuR(FU.T),rate=r.pp+r.cno;document.getElementById('fuTv').textContent=nf(FU.T,1)+' millions K';
  document.getElementById('fuC').textContent=nf(100*r.f,r.f<.1?1:0)+' %';document.getElementById('fuP').textContent='× '+(rate<10?nf(rate,1):nf(rate,0));
  document.getElementById('fuN').textContent=FU.T<14?"Une étoile plus petite et plus froide que le Soleil : la chaîne proton-proton fait presque tout, lentement. Ces étoiles vivent des dizaines de milliards d'années.":FU.T<17.5?"Le cas du Soleil : la chaîne proton-proton domine, le cycle CNO fournit environ 1 % de l'énergie.":r.f<.5?"Une étoile un peu plus massive que le Soleil : le cycle CNO, très sensible à la température, monte vite.":"Une étoile massive : le cycle CNO domine. Une petite hausse de température y multiplie la production d'énergie, d'où des étoiles très brillantes et de courte vie.";
  fuDraw();}
window.SIMS.fusion={html:()=>box('simFU','Simulation','Deux moteurs pour une étoile',`<canvas id="fuCv" aria-label="Part de la chaîne proton-proton et du cycle CNO selon la température"></canvas>
<div class="ctrls"><label>Température au cœur <input type="range" id="fuR" min="10" max="30" step="0.1" value="15.7"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">température au cœur</span><br><span class="readout" id="fuTv"></span></span><span><span class="note">part du cycle CNO</span><br><span class="readout" id="fuC"></span></span><span><span class="note">production d'énergie (Soleil = 1)</span><br><span class="readout" id="fuP"></span></span></div>
<p class="note" style="margin-top:8px" id="fuN"></p>
<p class="note" style="margin-top:10px">Les deux réactions transforment l'hydrogène en hélium, mais n'ont pas la même sensibilité à la température. Bethe (1939) l'estimait en T^3,5 pour la chaîne proton-proton et en T^16 pour le cycle CNO ; on prend ici T^4 et T^16, en calant le cycle CNO sur 1 % de l'énergie du Soleil, la valeur mesurée par Borexino en 2020. Ces lois simplifiées donnent des ordres de grandeur ; la densité et la composition du cœur comptent aussi.</p>`),init:()=>{FU.T=15.7;fuUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='fuR'){FU.T=+e.target.value;fuUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('fuCv'))fuDraw();});

/* ---------- 2.2 : un nuage s'effondre-t-il ? ---------- */
/* Masse de Jeans M_J = (π^(5/2)/6) c_s³ / (G^(3/2) ρ^(1/2)), gaz moléculaire μ = 2,33 ; temps de chute libre √(3π / 32 G ρ). */
const JE={T:10,lg:4,M:10};const Gc=6.674e-11,mH=1.6735e-27,Msun=1.989e30,yr=3.156e7;
const jeR=()=>{const n=Math.pow(10,JE.lg)*1e6,rho=n*2.33*mH,cs=Math.sqrt(1.380649e-23*JE.T/(2.33*mH));const MJ=Math.pow(Math.PI,2.5)/6*Math.pow(cs,3)/(Math.pow(Gc,1.5)*Math.sqrt(rho))/Msun;const tff=Math.sqrt(3*Math.PI/(32*Gc*rho))/yr;const R=Math.cbrt(3*JE.M*Msun/(4*Math.PI*rho))/3.086e16;return {MJ,tff,R};};
function jeDraw(){const cv=document.getElementById('jeCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const r=jeR(),col=JE.M>r.MJ;const cx=w/2,cy=h/2,base=Math.min(w,h)*.34;
  const t=performance.now()/1000;const sh=col?(1-.25*((t%4)/4)):1;
  for(let i=0;i<60;i++){const a=i*2.399,d=base*Math.sqrt((i+.5)/60)*sh,jit=(col?0:3*Math.sin(t*3+i));c.fillStyle=`rgba(${col?'255,181,108':'157,180,255'},${.35+.4*((i%5)/5)})`;c.beginPath();c.arc(cx+Math.cos(a)*d+jit,cy+Math.sin(a)*d*.8+jit,5+((i*7)%6),0,7);c.fill();}
  if(col){c.fillStyle='#FFE6A8';c.beginPath();c.arc(cx,cy,4+6*((t%4)/4),0,7);c.fill();}
  c.fillStyle='#fff';c.font='700 14px Inter, sans-serif';c.textAlign='center';c.fillText(col?'la gravité l\'emporte : le nuage s\'effondre':'la pression l\'emporte : le nuage tient',cx,h-14);
  JE.raf=requestAnimationFrame(jeDraw);}
function jeUpd(){const r=jeR();const f=(x,d)=>x>=100?nf(Math.round(x),0):nf(x,d);
  document.getElementById('jeTv').textContent=nf(JE.T,0)+' K';document.getElementById('jeNv').textContent=(JE.lg>=6?'1 000 000':nf(Math.round(Math.pow(10,JE.lg)),0))+' /cm³';
  document.getElementById('jeMv').textContent=f(JE.M,1)+' M☉';document.getElementById('jeJ').textContent=f(r.MJ,1)+' M☉';
  document.getElementById('jeF').textContent=r.tff>=1e6?nf(r.tff/1e6,1)+' millions d\'années':nf(Math.round(r.tff/1000)*1000,0)+' ans';
  document.getElementById('jeR2').textContent=r.R<1?nf(r.R,2)+' parsec':nf(r.R,1)+' parsecs';}
window.SIMS.jeans={html:()=>box('simJE','Simulation','Le nuage va-t-il s’effondrer ?',`<canvas id="jeCv" aria-label="Nuage de gaz qui s'effondre ou reste stable"></canvas>
<div class="ctrls"><label>Température <input type="range" id="jeT" min="5" max="100" step="1" value="10"></label><label>Densité <input type="range" id="jeN" min="2" max="6" step="0.05" value="4"></label><label>Masse du nuage <input type="range" id="jeM" min="-0.5" max="3" step="0.05" value="1"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">température</span><br><span class="readout" id="jeTv"></span></span><span><span class="note">densité (molécules)</span><br><span class="readout" id="jeNv"></span></span><span><span class="note">masse du nuage</span><br><span class="readout" id="jeMv"></span></span><span><span class="note">masse de Jeans</span><br><span class="readout" id="jeJ"></span></span><span><span class="note">durée de l'effondrement</span><br><span class="readout" id="jeF"></span></span><span><span class="note">rayon du nuage</span><br><span class="readout" id="jeR2"></span></span></div>
<p class="note" style="margin-top:10px">Le nuage s'effondre si sa masse dépasse la masse de Jeans, calculée pour de l'hydrogène moléculaire mêlé d'hélium (Jeans, 1902). La durée affichée est le temps de chute libre, sans résistance : l'effondrement réel est plus lent, freiné par la turbulence, la rotation et le champ magnétique, que ce calcul ignore.</p>`),init:()=>{JE.T=10;JE.lg=4;JE.M=10;cancelAnimationFrame(JE.raf);jeUpd();JE.raf=requestAnimationFrame(jeDraw);}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='jeT')JE.T=+e.target.value;else if(id==='jeN')JE.lg=+e.target.value;else if(id==='jeM')JE.M=Math.pow(10,+e.target.value);else return;jeUpd();});

/* ---------- 3.1 : la naine blanche selon sa masse ---------- */
/* R ≈ 0,0126 R☉ M^(−1/3) [1 − (M/1,44)^(4/3)]^(1/2) (approximation de Nauenberg, 1972, carbone-oxygène). */
const NB={M:.6};const Rsun=6.957e8;
const nbR=M=>M>=1.44?0:.0126*Math.pow(M,-1/3)*Math.sqrt(1-Math.pow(M/1.44,4/3));
function nbDraw(){const cv=document.getElementById('nbCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.62:.32);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const R=nbR(NB.M)*Rsun/1e3,Re=6371;const sc=(narrow?w*.17:h*.36)/9000;
  const ex=w*.3,wx=w*.7,cy=h*.46;c.fillStyle='#4F86C6';c.beginPath();c.arc(ex,cy,Re*sc,0,7);c.fill();c.fillStyle='#fff';c.font='600 13px Inter, sans-serif';c.textAlign='center';c.fillText('la Terre',ex,h-14);
  if(R>0){const g=c.createRadialGradient(wx,cy,R*sc,wx,cy,R*sc*1.5);g.addColorStop(0,'rgba(207,232,255,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(wx,cy,R*sc*1.5,0,7);c.fill();c.fillStyle='#EAF4FF';c.beginPath();c.arc(wx,cy,R*sc,0,7);c.fill();c.fillStyle='#fff';c.fillText('la naine blanche',wx,h-14);}
  else{c.fillStyle=css('--acc2');c.fillText('effondrement : plus de naine blanche',wx,cy);}}
function nbUpd(){const M=NB.M,Rr=nbR(M);document.getElementById('nbMv').textContent=nf(M,2)+' M☉';
  if(Rr<=0){['nbRv','nbDv','nbGv'].forEach(id=>document.getElementById(id).textContent='—');document.getElementById('nbN').textContent="Au-delà de 1,44 masse solaire, la pression des électrons ne peut plus équilibrer la gravité : l'astre s'effondre en étoile à neutrons ou en trou noir (chapitres 3.3 et 3.4).";nbDraw();return;}
  const R=Rr*Rsun,rho=M*Msun/(4/3*Math.PI*R*R*R),g=Gc*M*Msun/(R*R);
  document.getElementById('nbRv').textContent=nf(Math.round(R/1e3/10)*10,0)+' km';document.getElementById('nbDv').textContent=(rho/1e9<10?nf(rho/1e9,1):nf(Math.round(rho/1e9),0))+' t/cm³';document.getElementById('nbGv').textContent='× '+nf(Math.round(g/9.81/1000)*1000,0);
  document.getElementById('nbN').textContent=M<.5?"Une naine blanche légère, plus grande que la Terre. Un cœur aussi léger ne peut sortir que d'une étoile de faible masse, ou d'un couple d'étoiles qui ont échangé de la matière.":Math.abs(M-1.018)<.03?"La masse de Sirius B : 1,018 masse solaire. Son rayon mesuré est d'environ 5 600 km, un peu plus que cette approximation pour une naine blanche froide : elle est encore jeune et chaude.":M<.75?"La masse typique d'une naine blanche, et celle que devrait avoir le Soleil à la fin de sa vie : un peu plus de la moitié de sa masse actuelle.":M>1.3?"Près de la limite : le rayon fond. Une naine blanche qui gagne encore de la matière peut exploser en supernova de type Ia (chapitre 3.2).":"Plus de masse, rayon plus petit : la gravité comprime davantage la matière dégénérée.";
  nbDraw();}
window.SIMS.naine={html:()=>box('simNB','Simulation','Pèse une naine blanche',`<canvas id="nbCv" aria-label="Taille d'une naine blanche comparée à la Terre"></canvas>
<div class="ctrls"><label>Masse de la naine blanche <input type="range" id="nbM" min="0.2" max="1.5" step="0.005" value="0.6"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">masse</span><br><span class="readout" id="nbMv"></span></span><span><span class="note">rayon</span><br><span class="readout" id="nbRv"></span></span><span><span class="note">densité moyenne</span><br><span class="readout" id="nbDv"></span></span><span><span class="note">gravité en surface (Terre = 1)</span><br><span class="readout" id="nbGv"></span></span></div>
<p class="note" style="margin-top:8px" id="nbN"></p>
<p class="note" style="margin-top:10px">Rayon calculé avec une approximation de la relation de Chandrasekhar (Nauenberg, 1972) pour une naine blanche de carbone et d'oxygène, froide et sans rotation. La Terre et la naine blanche sont dessinées à la même échelle. Une tonne par centimètre cube : la masse d'une voiture dans un dé à coudre.</p>`),init:()=>{NB.M=.6;const r=document.getElementById('nbM');if(r)r.value=.6;nbUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='nbM'){NB.M=+e.target.value;nbUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('nbCv'))nbDraw();});

/* ---------- 3.2 : le destin d'une étoile selon sa masse ---------- */
const DE={lg:0};
const deLife=M=>{const t=M<=10?1e10*Math.pow(M,-2.5):3.16e7*Math.pow(M/10,-1);return Math.max(t,3e6);};
const deFate=M=>M<.08?['Naine brune',"Trop légère pour allumer la fusion de l'hydrogène : elle se refroidit lentement.","Aucun élément nouveau.",'#8A6A55']:
  M<.5?['Naine blanche d\'hélium (dans un avenir lointain)',"Elle brûle si lentement que l'univers n'est pas assez vieux pour qu'une seule de ces étoiles soit déjà morte.","De l'hélium, gardé en son sein.",'#FF9A6A']:
  M<8?['Naine blanche de carbone et d\'oxygène',"Géante rouge, puis nébuleuse planétaire ; le cœur reste une naine blanche (chapitre 3.1).","Carbone, azote, et des éléments lourds lents comme le strontium ou le baryum, rejetés dans l'espace.",'#FFE08A']:
  M<25?['Supernova, puis étoile à neutrons',"Le cœur de fer s'effondre ; l'étoile explose et laisse une étoile à neutrons (chapitre 3.3).","Oxygène, néon, magnésium, silicium, calcium, une partie du fer, projetés par l'explosion.",'#9DB4FF']:
  ['Trou noir, avec ou sans explosion',"Le cœur est trop lourd même pour les neutrons : il devient un trou noir (chapitre 3.4). Le seuil exact est incertain et dépend de la composition et de la perte de masse.","Une partie des éléments peut rester piégée dans le trou noir.",'#B794FF'];
function deDraw(){const cv=document.getElementById('deCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.55:.26);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const M=Math.pow(10,DE.lg),[,,,col]=deFate(M);
  const r=Math.max(4,Math.min(h*.38,10*Math.pow(M,.6)));const g=c.createRadialGradient(w*.5,h*.5,1,w*.5,h*.5,r*1.8);g.addColorStop(0,'#fff');g.addColorStop(.5,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(w*.5,h*.5,r*1.8,0,7);c.fill();}
function deUpd(){const M=Math.pow(10,DE.lg),[f,d,el]=deFate(M),t=deLife(M);document.getElementById('deMv').textContent=(M<1?nf(M,2):M<10?nf(M,1):nf(M,0))+' M☉';
  document.getElementById('deTv').textContent=M<.08?'—':t>=1e9?(t>1e12?'plus de 1 000 milliards d\'années':nf(t/1e9,t<1e10?1:0)+' milliards d\'années'):nf(Math.round(t/1e6),0)+' millions d\'années';
  document.getElementById('deF').textContent=f;document.getElementById('deD').textContent=d;document.getElementById('deE').textContent=el;deDraw();}
window.SIMS.destin={html:()=>box('simDE','Simulation','Le destin d’une étoile',`<canvas id="deCv" aria-label="Étoile dont la masse est réglable"></canvas>
<div class="ctrls"><label>Masse de l'étoile à sa naissance <input type="range" id="deR" min="-1.3" max="1.85" step="0.01" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">masse</span><br><span class="readout" id="deMv"></span></span><span><span class="note">durée de vie sur la séquence principale</span><br><span class="readout" id="deTv"></span></span></div>
<p style="margin:10px 0 0"><b class="lab" id="deF"></b><br><span id="deD"></span></p><p class="note" style="margin-top:6px"><b>Ce qu'elle rend à l'univers :</b> <span id="deE"></span></p>
<p class="note" style="margin-top:10px">Durées en ordre de grandeur : 10 milliards d'années pour le Soleil, et environ M^−2,5 en dessous de 10 masses solaires (chapitre 1.3) ; les étoiles les plus massives ne vivent que quelques millions d'années. Seuils approximatifs : 0,08 masse solaire pour la fusion de l'hydrogène, environ 8 pour une supernova ; le seuil des trous noirs, autour de 20 à 25, est incertain.</p>`),init:()=>{DE.lg=0;const r=document.getElementById('deR');if(r)r.value=0;deUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='deR'){DE.lg=+e.target.value;deUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('deCv'))deDraw();});

/* ---------- 3.3 : le phare d'une étoile à neutrons ---------- */
const PU={lg:Math.log10(1.337),raf:0,t0:0};const PSR={bell:['Le pulsar de Jocelyn Bell',1.337],crab:['Le pulsar du Crabe',.0337],vela:['Le pulsar de Vela',.0893],fast:['Le plus rapide connu',.0014]};
function psDraw(ts){const cv=document.getElementById('psCv');if(!cv){cancelAnimationFrame(PU.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.34);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const P=Math.pow(10,PU.lg),slow=Math.max(1,.6/P);/* on ralentit l'animation des pulsars rapides */
  const t=(ts||0)/1000,ang=2*Math.PI*t/(P*slow);const cx=narrow?w*.5:w*.22,cy=narrow?h*.38:h*.5,rr=narrow?14:18;
  const inc=.6;const bx=Math.sin(ang)*Math.sin(inc),by=-Math.cos(inc);
  [1,-1].forEach(sg=>{c.save();c.translate(cx,cy);const L=narrow?h*.35:h*.45;const dx=sg*Math.sin(ang)*Math.sin(inc)*L,dy=sg*-Math.cos(inc)*L*.6;c.fillStyle='rgba(127,178,255,.35)';c.beginPath();c.moveTo(0,0);c.lineTo(dx-dy*.25,dy+dx*.25);c.lineTo(dx+dy*.25,dy-dx*.25);c.fill();c.restore();});
  c.fillStyle='#CFE0FF';c.beginPath();c.arc(cx,cy,rr,0,7);c.fill();
  /* train d'impulsions reçu */
  const x0=narrow?20:w*.42,x1=w-16,yb=narrow?h-30:h*.62;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(x0,yb);c.lineTo(x1,yb);c.stroke();
  c.strokeStyle=css('--acc');c.lineWidth=2;c.beginPath();const span=4*P*slow;for(let i=0;i<=400;i++){const tt=t-span+span*i/400,ph=((tt/(P*slow))%1+1)%1,pk=Math.exp(-((ph-.25)**2)/.0006);const x=x0+(x1-x0)*i/400,y=yb-pk*(narrow?40:h*.4);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineWidth=1;
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.textAlign='right';c.fillText(slow>1.01?'impulsions reçues (animation ralentie ×'+nf(slow,0)+')':'impulsions reçues',x1,yb+18);
  PU.raf=requestAnimationFrame(psDraw);}
function psUpd(){const P=Math.pow(10,PU.lg),v=2*Math.PI*12.4/P;document.getElementById('psPv').textContent=P<1?nf(P*1000,P<.01?2:1)+' ms':nf(P,3)+' s';
  document.getElementById('psFv').textContent=nf(1/P,1/P<10?2:0);document.getElementById('psVv').textContent=nf(Math.round(v),0)+' km/s';document.getElementById('psCv2').textContent=nf(100*v/299792,v/299792<.01?2:1)+' %';
  document.getElementById('psN').textContent=P<.005?"Un pulsar milliseconde : il a probablement été accéléré en aspirant la matière d'une étoile voisine. Plus vite, il risquerait de se disloquer.":P<.2?"Un pulsar jeune et rapide, comme celui du Crabe, né de la supernova de 1054 ; il ralentit peu à peu en rayonnant son énergie.":"Un pulsar plus âgé, qui a déjà beaucoup ralenti, comme le premier découvert par Jocelyn Bell.";}
window.SIMS.pulsar={html:()=>box('simPS','Simulation','Fais tourner une étoile à neutrons',`<canvas id="psCv" aria-label="Pulsar dont les faisceaux tournent, et impulsions reçues"></canvas>
<div class="ctrls"><label>Pulsar ${sel('psS',[['','au choix'],...Object.keys(PSR).map(k=>[k,PSR[k][0]])])}</label><label>Période de rotation <input type="range" id="psR" min="-2.85" max="0.7" step="0.01" value="${Math.log10(1.337).toFixed(3)}"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">période</span><br><span class="readout" id="psPv"></span></span><span><span class="note">tours par seconde</span><br><span class="readout" id="psFv"></span></span><span><span class="note">vitesse à l'équateur</span><br><span class="readout" id="psVv"></span></span><span><span class="note">en part de la vitesse de la lumière</span><br><span class="readout" id="psCv2"></span></span></div>
<p class="note" style="margin-top:8px" id="psN"></p>
<p class="note" style="margin-top:10px">Vitesse à l'équateur v = 2πR/P pour un rayon de 12,4 km (NICER, 2021). Les pulsars rapides sont animés au ralenti pour rester visibles. L'angle entre l'axe magnétique et l'axe de rotation est fixé arbitrairement.</p>`),init:()=>{PU.lg=Math.log10(1.337);cancelAnimationFrame(PU.raf);psUpd();PU.raf=requestAnimationFrame(psDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='psR'){PU.lg=+e.target.value;const s=document.getElementById('psS');if(s)s.value='';psUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='psS'&&PSR[e.target.value]){PU.lg=Math.log10(PSR[e.target.value][1]);document.getElementById('psR').value=PU.lg;psUpd();}});

/* ---------- 3.4 : l'horizon et le temps ---------- */
const HZ={k:'sun',x:3};const HZO={earth:['La Terre',5.972e24],sun:['Le Soleil',1.989e30],cyg:['Cygnus X-1 (≈ 21 M☉)',21*1.989e30],gw:['Le trou noir de GW150914 (62 M☉)',62*1.989e30],sgr:['Sagittarius A* (4 millions de M☉)',4e6*1.989e30],m87:['M87* (6,5 milliards de M☉)',6.5e9*1.989e30]};
const fmtL=m=>m<1e-2?nf(m*1000,1)+' mm':m<1e3?nf(m,0)+' m':m<1e6?nf(m/1e3,1)+' km':m<1e9?nf(m/1e3,0)+' km':m<1.5e11?nf(m/1e9,1)+' millions de km':nf(m/1.496e11,0)+' fois la distance Terre-Soleil';
function hzDraw(){const cv=document.getElementById('hzCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.6:.3);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const cx=w*.3,cy=h*.5,u=Math.min(h*.18,w*.06);
  c.strokeStyle='rgba(255,201,74,.6)';c.lineWidth=u*.5;c.beginPath();c.ellipse(cx,cy,u*4.5,u*.9,0,0,7);c.stroke();c.lineWidth=1;
  c.fillStyle='#000';c.beginPath();c.arc(cx,cy,u,0,7);c.fill();c.strokeStyle='#FFC94A';c.lineWidth=2;c.beginPath();c.arc(cx,cy,u*1.02,0,7);c.stroke();
  const r=HZ.x*u,ax=cx+r;c.fillStyle=css('--acc2');c.beginPath();c.arc(Math.min(ax,w-12),cy,6,0,7);c.fill();
  c.fillStyle='#fff';c.font='12px Inter, sans-serif';c.textAlign='center';c.fillText('horloge',Math.min(ax,w-30),cy-12);
  const f=Math.sqrt(1-1/HZ.x);c.textAlign='left';c.fillText('Une seconde pour l\'horloge = '+nf(1/f,1/f<10?2:0)+' s vues de loin',narrow?12:w*.52,h-16);}
function hzUpd(){const M=HZO[HZ.k][1],Rs=2*6.674e-11*M/(299792458**2);document.getElementById('hzRv').textContent=fmtL(Rs);
  const f=Math.sqrt(1-1/HZ.x);document.getElementById('hzXv').textContent=nf(HZ.x,2)+' × R_s';document.getElementById('hzD').textContent=fmtL(HZ.x*Rs);document.getElementById('hzTv').textContent='× '+nf(1/f,1/f<10?2:0);
  document.getElementById('hzN').textContent=HZ.x<1.1?"Tout près de l'horizon, le temps de l'horloge semble presque figé pour un observateur lointain, et sa lumière arrive de plus en plus rougie.":HZ.x<1.6?"Sous la sphère des photons (1,5 R_s), même la lumière ne peut plus tourner en orbite : aucune orbite n'est stable.":HZ.x<3?"La dernière orbite stable pour la matière est à 3 R_s : plus près, le gaz du disque plonge vers l'horizon.":"Loin de l'horizon, l'effet devient faible : le trou noir attire comme n'importe quelle masse.";hzDraw();}
window.SIMS.horizon={html:()=>box('simHZ','Simulation','Le temps au bord d’un trou noir',`<canvas id="hzCv" aria-label="Horloge placée près d'un trou noir"></canvas>
<div class="ctrls"><label>Objet ${sel('hzO',Object.keys(HZO).map(k=>[k,HZO[k][0]]))}</label><label>Distance de l'horloge <input type="range" id="hzX" min="1.01" max="10" step="0.01" value="3"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">rayon de l'horizon s'il devenait trou noir</span><br><span class="readout" id="hzRv"></span></span><span><span class="note">distance de l'horloge</span><br><span class="readout" id="hzXv"></span></span><span><span class="note">soit</span><br><span class="readout" id="hzD"></span></span><span><span class="note">ralentissement du temps</span><br><span class="readout" id="hzTv"></span></span></div>
<p class="note" style="margin-top:8px" id="hzN"></p>
<p class="note" style="margin-top:10px">Rayon de Schwarzschild R_s = 2GM/c². Ralentissement d'une horloge immobile à la distance r : 1/√(1 − R_s/r), pour un trou noir sans rotation. Pour la Terre et le Soleil, le rayon affiché est celui qu'aurait leur horizon s'ils étaient comprimés en trou noir.</p>`),init:()=>{HZ.k='sun';HZ.x=3;const o=document.getElementById('hzO');if(o)o.value='sun';hzUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='hzX'){HZ.x=+e.target.value;hzUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='hzO'){HZ.k=e.target.value;hzUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('hzCv'))hzDraw();});

/* ---------- 4.1 : observer un transit ---------- */
/* Profondeur (Rp/R*)², période de Kepler P = √(a³/M), durée ≈ P/π × R★/a, probabilité R★/a (orbite circulaire). */
const TRS={sun:['Une étoile comme le Soleil',1,1,5772],k:['Une naine orange',.7,.7,4500],m:['Une naine rouge (type TRAPPIST-1)',.09,.12,2560]};
const TRP={earth:['une Terre',1],sup:['une super-Terre (1,6 Terre)',1.6],nep:['un Neptune',3.9],jup:['un Jupiter',11.2]};
const TR={s:'sun',p:'earth',lga:0,raf:0};
function trCalc(){const [,M,Rst]=TRS[TR.s],rp=TRP[TR.p][1],a=Math.pow(10,TR.lga);const k=rp/(Rst*109.1),dep=k*k,P=Math.sqrt(a*a*a/M)*365.25,dur=P/Math.PI*(Rst*.00465)/a*24,pr=Rst*.00465/a;return {dep,P,dur,pr,k};}
function trDraw(ts){const cv=document.getElementById('trCv');if(!cv){cancelAnimationFrame(TR.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const r=trCalc(),Te=TRS[TR.s][3];
  const cx=narrow?w*.5:w*.2,cy=narrow?h*.25:h*.45,Rs=narrow?h*.16:h*.3;const ph=(((ts||0)/1000)/4)%1;
  const g=c.createRadialGradient(cx,cy,Rs*.2,cx,cy,Rs);const col=`rgb(${bbCol(Te)})`;g.addColorStop(0,'#fff');g.addColorStop(.6,col);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.arc(cx,cy,Rs,0,7);c.fill();
  const rp=Math.max(1.5,Rs*r.k*(r.k<.03?3:1)),px=cx-Rs*1.5+3*Rs*ph,py=cy+Rs*.2;c.fillStyle='#0a0a0a';c.beginPath();c.arc(px,py,rp,0,7);c.fill();
  /* courbe de lumière */
  const x0=narrow?16:w*.42,x1=w-16,yt=narrow?h*.55:h*.18,yb=narrow?h*.9:h*.8;c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(x0,yt,x1-x0,yb-yt);
  const real=r.dep/0.03,dpx=(yb-yt)*.75*Math.min(1,Math.max(real,.25));c.strokeStyle=css('--acc');c.lineWidth=2.2;c.beginPath();
  for(let i=0;i<=300;i++){const f=i/300,xp=-1.5+3*f,ins=Math.abs(xp)<1-r.k?1:Math.abs(xp)<1+r.k?(1+r.k-Math.abs(xp))/(2*r.k):0;const y=yt+(yb-yt)*.12+ins*dpx;const x=x0+(x1-x0)*f;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineWidth=1;
  const mx=x0+(x1-x0)*ph;c.strokeStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(mx,yt);c.lineTo(mx,yb);c.stroke();
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText(real<.25?'lumière reçue (baisse agrandie ×'+nf(.25/real,0)+')':'lumière reçue',x0+6,yb-8);
  TR.raf=requestAnimationFrame(trDraw);}
function trUpd(){const r=trCalc(),a=Math.pow(10,TR.lga);document.getElementById('trAv').textContent=nf(a,a<.1?3:2)+' UA';
  document.getElementById('trDv').textContent=r.dep<1e-3?nf(r.dep*1e6,0)+' ppm':nf(r.dep*100,2)+' %';document.getElementById('trPv').textContent=r.P<2?nf(r.P*24,1)+' heures':r.P<800?nf(r.P,1)+' jours':nf(r.P/365.25,1)+' ans';
  document.getElementById('trTv').textContent=nf(r.dur,1)+' h';document.getElementById('trXv').textContent=nf(r.pr*100,r.pr<.01?2:1)+' %';
  document.getElementById('trN').textContent=r.dep<2e-4?"Une baisse de quelques dizaines de millionièmes : il faut un télescope spatial et de nombreux transits pour la distinguer du bruit de l'étoile.":r.dep<3e-3?"Accessible à Kepler ou TESS, à condition d'observer plusieurs transits.":"Une baisse visible même depuis le sol, avec un bon petit télescope : c'est ainsi qu'ont été trouvés les premiers Jupiters chauds en transit.";}
window.SIMS.transit={html:()=>box('simTR','Simulation','Observe une planète passer devant son étoile',`<canvas id="trCv" aria-label="Planète passant devant son étoile et courbe de lumière"></canvas>
<div class="ctrls"><label>Étoile ${sel('trS',Object.keys(TRS).map(k=>[k,TRS[k][0]]))}</label><label>Planète ${sel('trP',Object.keys(TRP).map(k=>[k,TRP[k][0]]))}</label><label>Distance à l'étoile <input type="range" id="trA" min="-2" max="0.7" step="0.01" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">distance</span><br><span class="readout" id="trAv"></span></span><span><span class="note">baisse de lumière</span><br><span class="readout" id="trDv"></span></span><span><span class="note">période</span><br><span class="readout" id="trPv"></span></span><span><span class="note">durée du transit</span><br><span class="readout" id="trTv"></span></span><span><span class="note">chance d'être aligné</span><br><span class="readout" id="trXv"></span></span></div>
<p class="note" style="margin-top:8px" id="trN"></p>
<p class="note" style="margin-top:10px">Profondeur = (R_planète / R_étoile)² ; période par la troisième loi de Kepler ; durée et probabilité d'alignement pour une orbite circulaire, transit central. Les petites planètes sont dessinées agrandies. ppm : parties par million.</p>`),init:()=>{TR.s='sun';TR.p='earth';TR.lga=0;cancelAnimationFrame(TR.raf);trUpd();TR.raf=requestAnimationFrame(trDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='trA'){TR.lga=+e.target.value;trUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='trS'){TR.s=e.target.value;trUpd();}else if(e.target.id==='trP'){TR.p=e.target.value;trUpd();}});

/* ---------- 4.2 : refaire le calcul de Hubble ---------- */
/* V1 : période 31,4 j, magnitude moyenne V ≈ 19,1 (illustratif). Loi actuelle : M = −2,43 (log P − 1) − 4,05.
   Étalonnage « 1925 » : céphéides supposées 1,5 magnitude moins lumineuses (confusion des deux familles corrigée par Baade). */
const AN={P:31.4,m:19.1,cal:'now'};
function anDist(){const M=-2.43*(Math.log10(AN.P)-1)-4.05+(AN.cal==='old'?1.5:0);return Math.pow(10,(AN.m-M+5)/5)*3.2616/1e6;}
function anDraw(){const cv=document.getElementById('anCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.55:.26);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const d=anDist(),x0=24,x1=w-24,X=v=>x0+(x1-x0)*v/3.2,y=h*.5;
  c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.font='11px Inter, sans-serif';c.textAlign='center';
  [0,1,2,3].forEach(v=>{c.fillText(v+(v?' M a.-l.':''),X(v),y+30);c.fillRect(X(v)-.5,y-4,1,8);});
  c.fillStyle='rgba(255,201,74,.55)';c.beginPath();c.ellipse(X(0),y,Math.max(3,X(.05)-X(0)),6,0,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.55)';c.setLineDash([4,4]);c.beginPath();c.moveTo(X(.15),y-26);c.lineTo(X(.15),y+12);c.stroke();c.setLineDash([]);c.fillStyle='rgba(255,255,255,.75)';c.textAlign='left';c.fillText(narrow?'Shapley':'bord de la Voie lactée selon Shapley',X(.15)+4,y-30);
  const ax=Math.min(X(d),x1-10);const g=c.createRadialGradient(ax,y,1,ax,y,22);g.addColorStop(0,'#fff');g.addColorStop(.4,css('--acc'));g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(ax,y,26,10,-.4,0,7);c.fill();
  c.fillStyle='#fff';c.textAlign='center';c.font='600 12px Inter, sans-serif';c.fillText('Andromède',ax,y-20);}
function anUpd(){const d=anDist();document.getElementById('anPv').textContent=nf(AN.P,1)+' jours';document.getElementById('anMv').textContent=nf(AN.m,1);
  document.getElementById('anDv').textContent=nf(d,2)+' millions a.-l.';document.getElementById('anR').textContent='× '+nf(d/.15,0);
  document.getElementById('anN').textContent=AN.cal==='old'?"Avec l'étalonnage de l'époque, la distance tombe à environ la moitié de la valeur actuelle : c'est l'ordre de grandeur de l'erreur de Hubble. Mais même ainsi, Andromède est bien au-delà de la Voie lactée de Shapley.":"Avec l'étalonnage actuel, on retrouve à peu près les 2,5 millions d'années-lumière admis aujourd'hui.";anDraw();}
window.SIMS.andromede={html:()=>box('simAN','Simulation','Refais le calcul de Hubble',`<canvas id="anCv" aria-label="Échelle des distances avec la Voie lactée et Andromède"></canvas>
<div class="ctrls"><label>Étalonnage des céphéides ${sel('anC',[['now','actuel'],['old','de 1925 (avant Baade)']])}</label><label>Période mesurée <input type="range" id="anP" min="10" max="60" step="0.1" value="31.4"></label><label>Éclat apparent (magnitude) <input type="range" id="anM" min="17" max="21" step="0.1" value="19.1"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">période</span><br><span class="readout" id="anPv"></span></span><span><span class="note">magnitude apparente</span><br><span class="readout" id="anMv"></span></span><span><span class="note">distance calculée</span><br><span class="readout" id="anDv"></span></span><span><span class="note">par rapport au rayon de la Voie lactée de Shapley</span><br><span class="readout" id="anR"></span></span></div>
<p class="note" style="margin-top:8px" id="anN"></p>
<p class="note" style="margin-top:10px">Relation de Leavitt en bande V : M = −2,43 (log P − 1) − 4,05 (Benedict et al., 2007), puis d = 10^((m − M + 5)/5) parsecs. Valeurs de V1 illustratives ; la poussière est négligée. L'étalonnage « 1925 » décale les céphéides de 1,5 magnitude, l'ordre de grandeur de la correction de Baade.</p>`),init:()=>{AN.P=31.4;AN.m=19.1;AN.cal='now';anUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='anP'){AN.P=+e.target.value;anUpd();}else if(e.target.id==='anM'){AN.m=+e.target.value;anUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='anC'){AN.cal=e.target.value;anUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('anCv'))anDraw();});

/* ---------- 4.3 : faire vieillir un amas d'étoiles ---------- */
/* 500 étoiles tirées selon une loi de Salpeter (dN/dM ∝ M^−2,35, de 0,1 à 40 M☉). Durées de vie : deLife (chapitre 3.2).
   Séquence principale : L ≈ M^3,5 (0,23 M^2,3 sous 0,43 M☉) ; température interpolée sur des valeurs typiques. */
const AM={lg:7};
const AMS=(()=>{let s=12345;const r=()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};const a=-1.35,lo=Math.pow(.1,a),hi=Math.pow(40,a),out=[];for(let i=0;i<500;i++){out.push([Math.pow(lo+(hi-lo)*r(),1/a),r(),r()]);}return out;})();
const amT=M=>{const t=[[.1,2900],[.5,3800],[1,5772],[2,9000],[5,15500],[10,25000],[20,33000],[40,42000]];for(let i=1;i<t.length;i++)if(M<=t[i][0]){const f=(Math.log(M)-Math.log(t[i-1][0]))/(Math.log(t[i][0])-Math.log(t[i-1][0]));return Math.exp(Math.log(t[i-1][1])+f*(Math.log(t[i][1])-Math.log(t[i-1][1])));}return 42000;};
const amL=M=>M<.43?.23*Math.pow(M,2.3):Math.pow(M,3.5);
function amState(){const age=Math.pow(10,AM.lg),st={ms:0,gi:0,wd:0,ns:0,bh:0,pts:[]};AMS.forEach(([M,u,v])=>{const t=deLife(M);if(age<.9*t){st.ms++;st.pts.push([amT(M)*(1+(u-.5)*.04),amL(M)*(1+(v-.5)*.3),0]);}else if(age<t){st.gi++;st.pts.push([M>8?4200:4600,amL(M)*(M>8?1.5:30),1]);}else if(M<8){st.wd++;st.pts.push([12000+u*14000,.0005+v*.004,2]);}else if(M<25)st.ns++;else st.bh++;});
  let lo=.08,hi=40;for(let i=0;i<40;i++){const m=Math.sqrt(lo*hi);if(deLife(m)>age)lo=m;else hi=m;}st.to=lo;return st;}
function amDraw(){const cv=document.getElementById('amCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.95:.48);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const x0=narrow?40:60,x1=w-16,y0=16,y1=h-40;
  const X=T=>x0+(x1-x0)*(Math.log10(45000)-Math.log10(T))/(Math.log10(45000)-Math.log10(2600)),Y=L=>y1-(y1-y0)*(Math.log10(L)+4)/11;
  c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(x0,y0,x1-x0,y1-y0);c.fillStyle='rgba(255,255,255,.55)';c.font='11px Inter, sans-serif';c.textAlign='center';
  [30000,10000,5000,3000].forEach(T=>c.fillText(nf(T,0),X(T),y1+15));c.fillText('température (K)',(x0+x1)/2,y1+31);c.textAlign='right';[-4,-2,0,2,4,6].forEach(e=>c.fillText(e?'10^'+e:'1',x0-5,Y(Math.pow(10,e))+4));
  const st=amState();st.pts.forEach(([T,L,k])=>{const x=X(T),y=Y(L);if(y<y0||y>y1||x<x0||x>x1)return;c.fillStyle=k===2?'rgba(220,230,255,.9)':`rgb(${bbCol(T)})`;c.beginPath();c.arc(x,y,k===1?3.6:k===2?1.8:2.2,0,7);c.fill();});
  c.textAlign='left';c.fillStyle='rgba(255,255,255,.7)';const sx=X(5772),sy=Y(1);c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(sx,sy,6,0,7);c.stroke();c.fillText('Soleil',sx+8,sy-6);}
function amUpd(){const age=Math.pow(10,AM.lg),st=amState();document.getElementById('amAv').textContent=age>=1e9?nf(age/1e9,age<1e10?1:0)+' milliards d\'années':nf(Math.round(age/1e6),0)+' millions d\'années';
  document.getElementById('amTv').textContent=nf(st.to,st.to<2?2:1)+' M☉';document.getElementById('amWv').textContent=st.wd;document.getElementById('amNv').textContent=st.ns;document.getElementById('amBv').textContent=st.bh;
  document.getElementById('amN').textContent=age<2e7?"Un amas jeune : les étoiles bleues massives dominent ; les plus grosses ont déjà explosé en supernovae.":age<2e9?"Les étoiles bleues ont disparu : la séquence principale s'arrête plus bas, et les premières naines blanches apparaissent.":"Un amas vieux, comme les amas globulaires : seules restent sur la séquence principale les étoiles plus légères que le Soleil, et la bifurcation donne l'âge de l'amas.";amDraw();}
window.SIMS.amas={html:()=>box('simAM','Simulation','Fais vieillir un amas d’étoiles',`<canvas id="amCv" aria-label="Diagramme de Hertzsprung-Russell d'un amas qui vieillit"></canvas>
<div class="ctrls"><label>Âge de l'amas <input type="range" id="amR" min="6" max="10.14" step="0.01" value="7"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">âge</span><br><span class="readout" id="amAv"></span></span><span><span class="note">masse au point de bifurcation</span><br><span class="readout" id="amTv"></span></span><span><span class="note">naines blanches</span><br><span class="readout" id="amWv"></span></span><span><span class="note">étoiles à neutrons</span><br><span class="readout" id="amNv"></span></span><span><span class="note">trous noirs</span><br><span class="readout" id="amBv"></span></span></div>
<p class="note" style="margin-top:8px" id="amN"></p>
<p class="note" style="margin-top:10px">Cinq cents étoiles nées ensemble, avec plus de petites que de grandes (loi de Salpeter). Chacune quitte la séquence principale à la fin de sa durée de vie (chapitre 3.2), devient géante, puis naine blanche, étoile à neutrons ou trou noir selon sa masse. Modèle très simplifié : il montre comment les astronomes datent les amas.</p>`),init:()=>{AM.lg=7;const r=document.getElementById('amR');if(r)r.value=7;amUpd();}};
document.addEventListener('input',e=>{if(e.target.id==='amR'){AM.lg=+e.target.value;amUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('amCv'))amDraw();});
})();

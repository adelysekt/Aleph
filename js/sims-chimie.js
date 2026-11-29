/* Simulations du module Chimie. Préfixes d'identifiants : cl, cp, cv, cg. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- 1.1 : la balance de Lavoisier ---------- */
/* Calcination d'un métal dans un ballon contenant de l'air (21 % d'O₂ en masse ≈ 23 %).
   Étain : Sn + O₂ → SnO₂ (facteur 150,71/118,71). Mercure : 2 Hg + O₂ → 2 HgO (216,59/200,59).
   Ballon fermé : masse totale constante. Ballon ouvert : l'air extérieur remplace l'oxygène consommé, la masse augmente. */
const CL={m:'Sn',mass:100,open:false,t:0,raf:0,t0:0};
const MET={Sn:{nom:'étain',f:150.71/118.71,col:'#B9C2CC',ox:'#EDE6D4',oxn:"oxyde d'étain (chaux d'étain)"},Hg:{nom:'mercure',f:216.59/200.59,col:'#D5DDE6',ox:'#C8412F',oxn:'oxyde de mercure (rouge)'}};
const AIR=60;/* g d'air dans le ballon, dont 23 % d'oxygène en masse */
function clState(){const M=MET[CL.m],o2max=CL.open?1e9:AIR*.23,need=CL.mass*(M.f-1);const frac=Math.min(1,o2max/need)*CL.t;const gain=need*frac;
  const solid=CL.mass+gain,air=CL.open?AIR:AIR-gain;return {M,frac,gain,solid,air,total:solid+air+5};}
function clDraw(ts){const cv=document.getElementById('clCv');if(!cv){cancelAnimationFrame(CL.raf);return;}
  if(CL.t0){CL.t=Math.min(1,(ts-CL.t0)/3500);}const S=clState();const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.78:.44);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const fx=w*.32,fy=h*.5,R=Math.min(w*.2,h*.32);
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.arc(fx,fy,R,0.42*Math.PI+Math.PI*0,2.58*Math.PI);c.stroke();
  c.beginPath();c.moveTo(fx-R*.25,fy-R*.97);c.lineTo(fx-R*.25,fy-R*1.45);c.moveTo(fx+R*.25,fy-R*.97);c.lineTo(fx+R*.25,fy-R*1.45);c.stroke();
  if(!CL.open){c.fillStyle='rgba(255,255,255,.8)';c.fillRect(fx-R*.32,fy-R*1.52,R*.64,R*.12);}
  /* air : points rouges = oxygène restant */
  const o2=CL.open?1:Math.max(0,1-S.gain/(AIR*.23));let rnd=7;const rr=()=>{rnd=(rnd*9301+49297)%233280;return rnd/233280;};
  for(let i=0;i<60;i++){const a=rr()*6.28,d=Math.sqrt(rr())*R*.85,x=fx+Math.cos(a)*d,y=fy-R*.15+Math.sin(a)*d*.7;if(y>fy+R*.45)continue;const isO=i%5===0;if(isO&&rr()>o2)continue;c.fillStyle=isO?'#FF6B6B':'rgba(255,255,255,.35)';c.beginPath();c.arc(x,y,isO?3.2:2.2,0,7);c.fill();}
  const M=S.M;const bh=R*.32;c.fillStyle=M.col;c.fillRect(fx-R*.5,fy+R*.55-bh,R,bh);c.fillStyle=M.ox;c.globalAlpha=S.frac;c.fillRect(fx-R*.5,fy+R*.55-bh,R,bh);c.globalAlpha=1;
  c.fillStyle='rgba(255,180,60,'+(CL.t0&&CL.t<1?.8:0)+')';c.beginPath();c.moveTo(fx-R*.2,fy+R*1.3);c.quadraticCurveTo(fx,fy+R*.75,fx+R*.2,fy+R*1.3);c.fill();
  /* balance */
  const bx=w*.76,by=h*.62;c.fillStyle='rgba(255,255,255,.85)';c.font=(narrow?13:15)+'px Inter, sans-serif';c.textAlign='center';
  c.fillText(nf(S.total,1)+' g',bx,by-24);c.font='11px Inter, sans-serif';c.fillText('masse totale du ballon',bx,by-8);
  c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(bx-60,by+10);c.lineTo(bx+60,by+10);c.moveTo(bx,by+10);c.lineTo(bx,by+50);c.moveTo(bx-30,by+50);c.lineTo(bx+30,by+50);c.stroke();
  document.getElementById('clS').textContent=nf(S.solid,1)+' g';document.getElementById('clA').textContent=CL.open?'renouvelé':nf(S.air,1)+' g';document.getElementById('clT').textContent=nf(S.total,1)+' g';
  document.getElementById('clN').textContent=CL.t<=0?"Chauffe le métal pour lancer la calcination.":(CL.open?`Ballon ouvert : le métal fixe de l'oxygène et l'air extérieur le remplace, la masse totale augmente de ${nf(S.gain,1)} g. C'est ce que voyaient les chimistes : la chaux pèse plus que le métal.`:(S.frac<CL.t-1e-9||o2<=0.001?`Ballon fermé : tout l'oxygène est consommé et la calcination s'arrête, incomplète. Le métal a gagné ${nf(S.gain,1)} g, l'air en a perdu autant. La masse totale ne change pas.`:`Ballon fermé : le métal gagne ${nf(S.gain,1)} g, l'air en perd exactement autant. La masse totale reste ${nf(S.total,1)} g.`));
  if(CL.t0&&CL.t<1)CL.raf=requestAnimationFrame(clDraw);else CL.t0=0;}
function clReset(){cancelAnimationFrame(CL.raf);CL.t=0;CL.t0=0;clDraw();}
window.SIMS.balance={html:()=>box('simCL','Simulation','Refais la calcination de Lavoisier',`<canvas id="clCv" aria-label="Ballon contenant un métal chauffé dans l'air, et sa masse"></canvas>
<div class="ctrls"><label>Métal ${sel('clM',[['Sn','étain'],['Hg','mercure']])}</label><label>Masse de métal <input type="range" id="clR" min="20" max="200" step="10" value="100"></label><label>Ballon ${sel('clO',[['0','fermé'],['1','ouvert']])}</label><button id="clGo" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">Chauffer</button><button id="clZ" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:inherit;cursor:pointer">Recommencer</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">métal et chaux</span><br><span class="readout" id="clS"></span></span><span><span class="note">air du ballon</span><br><span class="readout" id="clA"></span></span><span><span class="note">total</span><br><span class="readout" id="clT"></span></span></div>
<p class="note" style="margin-top:8px" id="clN"></p>
<p class="note" style="margin-top:10px">Le ballon contient 60 g d'air, dont environ 23 % d'oxygène en masse (points rouges) ; le verre pèse ici 5 g. Masses molaires : étain 118,7, mercure 200,6, oxygène 16. La théorie du phlogistique prédisait une perte de masse : c'est l'inverse qu'on observe, et en vase clos, rien ne change.</p>`),init:()=>{CL.m='Sn';CL.mass=100;CL.open=false;clReset();}};
document.addEventListener('input',e=>{if(e.target.id==='clR'){CL.mass=+e.target.value;clReset();}});
document.addEventListener('change',e=>{if(e.target.id==='clM'){CL.m=e.target.value;clReset();}if(e.target.id==='clO'){CL.open=e.target.value==='1';clReset();}});
document.addEventListener('click',e=>{const id=e.target&&e.target.id;if(id==='clGo'){CL.t=0;CL.t0=performance.now();cancelAnimationFrame(CL.raf);CL.raf=requestAnimationFrame(clDraw);}if(id==='clZ')clReset();});

/* ---------- 1.2 : le tableau au fil du temps ---------- */
/* Z, symbole, nom, masse, électronégativité (Pauling), année de découverte (≤ 0 : Antiquité), famille, période, groupe */
const EL=[[1,'H','Hydrogène',1.008,2.20,1766,'nm',1,1],[2,'He','Hélium',4.003,null,1895,'gn',1,18],[3,'Li','Lithium',6.94,.98,1817,'alc',2,1],[4,'Be','Béryllium',9.012,1.57,1798,'ate',2,2],[5,'B','Bore',10.81,2.04,1808,'met',2,13],[6,'C','Carbone',12.011,2.55,-1,'nm',2,14],[7,'N','Azote',14.007,3.04,1772,'nm',2,15],[8,'O','Oxygène',15.999,3.44,1774,'nm',2,16],[9,'F','Fluor',18.998,3.98,1886,'hal',2,17],[10,'Ne','Néon',20.18,null,1898,'gn',2,18],
[11,'Na','Sodium',22.99,.93,1807,'alc',3,1],[12,'Mg','Magnésium',24.305,1.31,1755,'ate',3,2],[13,'Al','Aluminium',26.982,1.61,1825,'pm',3,13],[14,'Si','Silicium',28.085,1.90,1824,'met',3,14],[15,'P','Phosphore',30.974,2.19,1669,'nm',3,15],[16,'S','Soufre',32.06,2.58,-1,'nm',3,16],[17,'Cl','Chlore',35.45,3.16,1774,'hal',3,17],[18,'Ar','Argon',39.948,null,1894,'gn',3,18],
[19,'K','Potassium',39.098,.82,1807,'alc',4,1],[20,'Ca','Calcium',40.078,1.00,1808,'ate',4,2],[21,'Sc','Scandium',44.956,1.36,1879,'tr',4,3],[22,'Ti','Titane',47.867,1.54,1791,'tr',4,4],[23,'V','Vanadium',50.942,1.63,1801,'tr',4,5],[24,'Cr','Chrome',51.996,1.66,1797,'tr',4,6],[25,'Mn','Manganèse',54.938,1.55,1774,'tr',4,7],[26,'Fe','Fer',55.845,1.83,-1,'tr',4,8],[27,'Co','Cobalt',58.933,1.88,1735,'tr',4,9],[28,'Ni','Nickel',58.693,1.91,1751,'tr',4,10],[29,'Cu','Cuivre',63.546,1.90,-1,'tr',4,11],[30,'Zn','Zinc',65.38,1.65,1746,'tr',4,12],[31,'Ga','Gallium',69.723,1.81,1875,'pm',4,13],[32,'Ge','Germanium',72.63,2.01,1886,'met',4,14],[33,'As','Arsenic',74.922,2.18,1250,'met',4,15],[34,'Se','Sélénium',78.971,2.55,1817,'nm',4,16],[35,'Br','Brome',79.904,2.96,1826,'hal',4,17],[36,'Kr','Krypton',83.798,3.00,1898,'gn',4,18]];
const FAM={nm:'non-métal',gn:'gaz noble',alc:'métal alcalin',ate:'alcalino-terreux',met:'métalloïde',hal:'halogène',pm:'métal pauvre',tr:'métal de transition'};
const FCOL={nm:'#9BE3B0',gn:'#C9A6FF',alc:'#FF9E8A',ate:'#FFD36B',met:'#8FE3E8',hal:'#5BD6FF',pm:'#C7C7C7',tr:'#F5B3D0'};
const CP={year:1869,mode:'fam',sel:31};
const PRED={21:'éka-bore',31:'éka-aluminium',32:'éka-silicium'};
function cpDraw(){const el=document.getElementById('cpG');if(!el)return;const y=CP.year;let h='';
  for(let p=1;p<=4;p++)for(let g=1;g<=18;g++){const e=EL.find(x=>x[7]===p&&x[8]===g);if(!e){h+=`<div></div>`;continue;}const known=e[5]<=y;let bg='transparent',fg='var(--ink3)',bd='1px dashed var(--line)';
    if(known){fg='#111';bd='1px solid var(--ink3)';if(CP.mode==='fam')bg=FCOL[e[6]];else if(CP.mode==='en'){if(e[4]==null){bg='#ddd';}else{const t=(e[4]-.7)/3.3;bg=`hsl(${Math.round(200-t*200)} 75% ${Math.round(78-t*20)}%)`;}}else{const t=(e[3])/84;bg=`hsl(80 70% ${Math.round(85-t*45)}%)`;}}
    const pr=!known&&PRED[e[0]]&&y>=1871;const on=CP.sel===e[0];
    h+=`<button data-z="${e[0]}" class="cpc" style="aspect-ratio:1;min-width:0;padding:0;border:${on?'2.5px solid var(--acc)':bd};background:${pr?'repeating-linear-gradient(45deg,transparent 0 4px,rgba(182,240,74,.35) 4px 8px)':bg};color:${known?fg:'var(--ink3)'};font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="font-size:.6em;font-weight:400;opacity:.8">${e[0]}</span>${known||pr?e[1]:'?'}</button>`;}
  el.innerHTML=h;const n=EL.filter(e=>e[5]<=y).length;document.getElementById('cpYv').textContent=y;document.getElementById('cpN').textContent=n+' / 36';
  const e=EL.find(x=>x[0]===CP.sel);const known=e[5]<=y;
  document.getElementById('cpI').innerHTML=`<b>${e[2]} (${e[1]})</b> · Z = ${e[0]} · masse ${nf(e[3],3)} · ${FAM[e[6]]}${e[4]!=null?' · électronégativité '+nf(e[4],2):''}<br>${e[5]<=0?'Connu depuis l\'Antiquité.':'Découvert en '+e[5]+'.'} ${!known?(PRED[e[0]]&&y>=1871?`En ${y}, case vide : Mendeleïev l'appelle ${PRED[e[0]]} et en prédit les propriétés.`:`En ${y}, cet élément est encore inconnu.`):''}`;}
window.SIMS.tableau={html:()=>box('simCP','Simulation','Remonte le temps du tableau périodique',`<div style="overflow-x:auto"><div id="cpG" style="display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:2px;min-width:540px"></div></div>
<div class="ctrls"><label>Année <input type="range" id="cpY" min="1700" max="1900" step="1" value="1869"></label><label>Couleurs ${sel('cpM',[['fam','familles'],['en','électronégativité'],['mass','masse atomique']])}</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">année</span><br><span class="readout" id="cpYv"></span></span><span><span class="note">éléments connus (Z ≤ 36)</span><br><span class="readout" id="cpN"></span></span></div>
<p class="note" style="margin-top:8px" id="cpI"></p>
<p class="note" style="margin-top:10px">Les 36 premiers éléments. En 1869, les gaz nobles sont inconnus et trois cases restent vides (hachurées à partir de 1871) : Mendeleïev y prédit le scandium, le gallium et le germanium. Clique sur une case pour l'afficher. Dates de découverte usuelles, parfois discutées.</p>`),init:()=>{CP.year=1869;CP.mode='fam';CP.sel=31;cpDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='cpY'){CP.year=+e.target.value;cpDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='cpM'){CP.mode=e.target.value;cpDraw();}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cpc');if(b){CP.sel=+b.dataset.z;cpDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('clCv'))clDraw();});

/* ---------- 1.3 : la forme des molécules (VSEPR) ---------- */
const CV={k:'CH4',a:0,raf:0,drag:false,lx:0};
const GEO={
 CO2:{n:'CO₂',c:'C',l:'O',b:2,lp:0,geo:'linéaire',ang:'180°',v:[[1,0,0],[-1,0,0]]},
 BF3:{n:'BF₃',c:'B',l:'F',b:3,lp:0,geo:'triangulaire plane',ang:'120°',v:[[1,0,0],[-.5,.866,0],[-.5,-.866,0]]},
 CH4:{n:'CH₄',c:'C',l:'H',b:4,lp:0,geo:'tétraédrique',ang:'109,5°',v:[[0,1,0],[.943,-.333,0],[-.471,-.333,.816],[-.471,-.333,-.816]]},
 NH3:{n:'NH₃',c:'N',l:'H',b:3,lp:1,geo:'pyramide trigonale',ang:'107°',v:[[.94,-.34,0],[-.47,-.34,.81],[-.47,-.34,-.81],[0,1,0]]},
 H2O:{n:'H₂O',c:'O',l:'H',b:2,lp:2,geo:'coudée',ang:'104,5°',v:[[.79,-.61,0],[-.79,-.61,0],[0,.58,.82],[0,.58,-.82]]},
 PCl5:{n:'PCl₅',c:'P',l:'Cl',b:5,lp:0,geo:'bipyramide trigonale',ang:'90° et 120°',v:[[0,1,0],[0,-1,0],[1,0,0],[-.5,0,.866],[-.5,0,-.866]]},
 SF6:{n:'SF₆',c:'S',l:'F',b:6,lp:0,geo:'octaédrique',ang:'90°',v:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]}};
const ACOL={C:'#555',B:'#F5B3D0',N:'#6FA8FF',O:'#FF6B6B',P:'#FFB86B',S:'#FFD36B',H:'#F2F2F2',F:'#9BE3B0',Cl:'#7ED957'};
function cvDraw(){const cv=document.getElementById('cvCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.46);const G=GEO[CV.k];
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,L=Math.min(w,h)*.3,ca=Math.cos(CV.a),sa=Math.sin(CV.a),tilt=.35,ct=Math.cos(tilt),st=Math.sin(tilt);
  const P=G.v.map((v,i)=>{let x=v[0]*ca+v[2]*sa,z=-v[0]*sa+v[2]*ca,y=v[1];const y2=y*ct-z*st,z2=y*st+z*ct;return {x:cx+x*L,y:cy-y2*L,z:z2,lp:i>=G.b};});
  const items=P.map(p=>({...p})).concat([{x:cx,y:cy,z:0,center:true}]).sort((a,b)=>a.z-b.z);
  P.filter(p=>!p.lp).forEach(p=>{c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4*(1+p.z*.15);c.beginPath();c.moveTo(cx,cy);c.lineTo(p.x,p.y);c.stroke();});c.lineWidth=1;
  items.forEach(p=>{if(p.center){c.fillStyle=ACOL[G.c];c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,L*.22,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font=`bold ${Math.round(L*.18)}px Inter, sans-serif`;c.textAlign='center';c.fillText(G.c,cx,cy+L*.06);return;}
    const sc=1+p.z*.15;if(p.lp){c.fillStyle='rgba(182,240,74,.28)';c.strokeStyle=css('--acc');c.beginPath();c.ellipse(cx+(p.x-cx)*.62,cy+(p.y-cy)*.62,L*.2*sc,L*.12*sc,Math.atan2(p.y-cy,p.x-cx),0,7);c.fill();c.stroke();c.fillStyle=css('--acc');[-1,1].forEach(k=>{const a=Math.atan2(p.y-cy,p.x-cx)+Math.PI/2;c.beginPath();c.arc(cx+(p.x-cx)*.62+Math.cos(a)*k*5,cy+(p.y-cy)*.62+Math.sin(a)*k*5,3,0,7);c.fill();});return;}
    const r=(G.l==='H'?L*.12:L*.16)*sc;c.fillStyle=ACOL[G.l];c.strokeStyle='#222';c.beginPath();c.arc(p.x,p.y,r,0,7);c.fill();c.stroke();c.fillStyle='#111';c.font=`bold ${Math.round(r*.9)}px Inter, sans-serif`;c.textAlign='center';c.fillText(G.l,p.x,p.y+r*.32);});
  document.getElementById('cvG').textContent=G.geo;document.getElementById('cvA').textContent=G.ang;document.getElementById('cvP').textContent=`${G.b} liante${G.b>1?'s':''} + ${G.lp} libre${G.lp>1?'s':''}`;
  document.getElementById('cvN').textContent=G.lp?`Les ${G.lp>1?'paires libres':'paire libre'} (en vert) occupent de la place sans être visibles dans la forme de la molécule : elles repoussent plus fortement les liaisons et réduisent l'angle sous 109,5°.`:`${G.b} paires d'électrons s'écartent au maximum autour de l'atome central : la forme est ${G.geo}.`;}
function cvLoop(){if(!document.getElementById('cvCv'))return;if(!CV.drag)CV.a+=.008;cvDraw();CV.raf=requestAnimationFrame(cvLoop);}
window.SIMS.vsepr={html:()=>box('simCV','Simulation','Fais tourner une molécule',`<canvas id="cvCv" aria-label="Molécule en trois dimensions selon le modèle VSEPR" style="touch-action:none;cursor:grab"></canvas>
<div class="ctrls"><label>Molécule ${sel('cvK',Object.entries(GEO).map(([k,v])=>[k,v.n+' · '+v.geo]))}</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">paires autour de l'atome central</span><br><span class="readout" id="cvP"></span></span><span><span class="note">forme</span><br><span class="readout" id="cvG"></span></span><span><span class="note">angle</span><br><span class="readout" id="cvA"></span></span></div>
<p class="note" style="margin-top:8px" id="cvN"></p>
<p class="note" style="margin-top:10px">Fais glisser la molécule pour la tourner. Le méthane, l'ammoniac et l'eau ont tous quatre paires d'électrons autour de l'atome central, disposées en tétraèdre ; seule change la part de paires libres, d'où trois formes différentes. Angles expérimentaux.</p>`),init:()=>{CV.k='CH4';CV.a=.3;const sk=document.getElementById('cvK');if(sk)sk.value='CH4';cancelAnimationFrame(CV.raf);CV.raf=requestAnimationFrame(cvLoop);}};
document.addEventListener('change',e=>{if(e.target.id==='cvK'){CV.k=e.target.value;cvDraw();}});
document.addEventListener('pointerdown',e=>{if(e.target.id==='cvCv'){CV.drag=true;CV.lx=e.clientX;}});
document.addEventListener('pointermove',e=>{if(CV.drag){CV.a+=(e.clientX-CV.lx)*.01;CV.lx=e.clientX;}});
document.addEventListener('pointerup',()=>{CV.drag=false;});

/* ---------- 2.1 : l'énergie libre de Gibbs ---------- */
const CG={dH:-92.2,dS:-198.7,T:298};
const PRE={nh3:['Synthèse de l\'ammoniac : N₂ + 3 H₂ → 2 NH₃',-92.2,-198.7],ice:['Fusion de la glace',6.01,22.0],nitr:["Dissolution du nitrate d'ammonium",25.7,108.7],ch4:['Combustion du méthane',-890,-243],photo:['Glucose à partir de CO₂ et d\'eau',2803,-262]};
function cgDraw(){const cv=document.getElementById('cgCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const T0=0,T1=1500,G=T=>CG.dH-T*CG.dS/1000;const g0=G(T0),g1=G(T1);const gmax=Math.max(20,Math.abs(g0),Math.abs(g1))*1.1;
  const pl=40,pb=24,X=T=>pl+(T-T0)/(T1-T0)*(w-pl-10),Y=gv=>(h-pb)/2-gv/gmax*((h-pb)/2-8);
  c.fillStyle='rgba(182,240,74,.12)';c.fillRect(pl,Y(0),w-pl-10,(h-pb)-Y(0));c.fillStyle='rgba(255,255,255,.6)';c.font='11px Inter, sans-serif';c.textAlign='left';c.fillText('ΔG < 0 : spontanée',pl+6,h-pb-8);c.fillText('ΔG > 0 : non spontanée',pl+6,14);
  c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.moveTo(pl,Y(0));c.lineTo(w-10,Y(0));c.stroke();
  c.textAlign='center';[0,300,600,900,1200,1500].forEach(t=>{c.fillText(t+' K',X(t),h-6);});
  c.strokeStyle=css('--acc');c.lineWidth=2.6;c.beginPath();c.moveTo(X(T0),Y(g0));c.lineTo(X(T1),Y(g1));c.stroke();c.lineWidth=1;
  const gT=G(CG.T);c.fillStyle=css('--acc2');c.beginPath();c.arc(X(CG.T),Y(gT),6,0,7);c.fill();
  if(CG.dS!==0){const Tc=CG.dH*1000/CG.dS;if(Tc>0&&Tc<T1){c.setLineDash([4,4]);c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(X(Tc),8);c.lineTo(X(Tc),h-pb);c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.fillText(Math.round(Tc)+' K',X(Tc),24);}}
  document.getElementById('cgHv').textContent=nf(CG.dH,1)+' kJ';document.getElementById('cgSv').textContent=nf(CG.dS,1)+' J/K';document.getElementById('cgTv').textContent=CG.T+' K ('+Math.round(CG.T-273)+' °C)';
  document.getElementById('cgGv').textContent=nf(gT,1)+' kJ';const Tc=CG.dS?CG.dH*1000/CG.dS:null;
  document.getElementById('cgN').textContent=(gT<0?'Spontanée à cette température. ':'Non spontanée à cette température. ')+(CG.dH<0&&CG.dS>0?'Exothermique et entropie croissante : spontanée à toute température.':CG.dH>0&&CG.dS<0?"Endothermique et entropie décroissante : jamais spontanée, il faut un apport d'énergie extérieur.":CG.dH>0?`Le terme d'entropie l'emporte au-dessus de ${Math.round(Tc)} K (${Math.round(Tc-273)} °C).`:`Favorisée en dessous de ${Math.round(Tc)} K (${Math.round(Tc-273)} °C) ; au-delà, l'entropie l'emporte.`);}
window.SIMS.gibbs={html:()=>box('simCG','Simulation','Joue avec ΔH, ΔS et la température',`<canvas id="cgCv" aria-label="Énergie libre en fonction de la température"></canvas>
<div class="ctrls"><label>Réaction ${sel('cgP',Object.entries(PRE).map(([k,v])=>[k,v[0]]))}</label><label>Température <input type="range" id="cgT" min="0" max="1500" step="5" value="298"></label></div>
<div class="ctrls"><label>ΔH (kJ) <input type="range" id="cgH" min="-300" max="300" step="1" value="-92"></label><label>ΔS (J/K) <input type="range" id="cgS" min="-300" max="300" step="1" value="-199"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">ΔH</span><br><span class="readout" id="cgHv"></span></span><span><span class="note">ΔS</span><br><span class="readout" id="cgSv"></span></span><span><span class="note">T</span><br><span class="readout" id="cgTv"></span></span><span><span class="note">ΔG = ΔH − TΔS</span><br><span class="readout" id="cgGv"></span></span></div>
<p class="note" style="margin-top:8px" id="cgN"></p>
<p class="note" style="margin-top:10px">Valeurs standard approchées, par mole de réaction, supposées indépendantes de la température. La droite coupe zéro à T = ΔH/ΔS : c'est la température où la réaction s'inverse (0 °C pour la glace). Être spontanée ne dit rien de la vitesse : l'ammoniac ne se forme pas à température ambiante sans catalyseur.</p>`),init:()=>{const v=PRE.nh3;CG.dH=v[1];CG.dS=v[2];CG.T=298;cgDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='cgT'){CG.T=+e.target.value;cgDraw();}if(id==='cgH'){CG.dH=+e.target.value;cgDraw();}if(id==='cgS'){CG.dS=+e.target.value;cgDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='cgP'){const v=PRE[e.target.value];CG.dH=v[1];CG.dS=v[2];const h=document.getElementById('cgH'),s=document.getElementById('cgS');if(h)h.value=Math.max(-300,Math.min(300,v[1]));if(s)s.value=Math.max(-300,Math.min(300,v[2]));cgDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('cgCv'))cgDraw();});

})();

/* Simulations du module Chimie. Préfixes d'identifiants : cl, cp, cv, cg, ck, ca, cx, cf, cc, cd, cy, cq. */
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


/* ---------- 2.2 : cinétique et catalyse ---------- */
/* Réaction du premier ordre, k = A exp(−Ea/RT), A = 1e13 s⁻¹ (ordre de grandeur usuel).
   Le catalyseur abaisse Ea d'un tiers. Demi-vie t½ = ln2 / k. */
const CK={Ea:100,T:298,cat:false};
const ckFmt=s=>{if(s<1e-3)return nf(s*1e6,1)+' µs';if(s<1)return nf(s*1e3,1)+' ms';if(s<120)return nf(s,1)+' s';if(s<7200)return nf(s/60,1)+' min';if(s<172800)return nf(s/3600,1)+' h';if(s<3.15e7*2)return nf(s/86400,1)+' jours';const y=s/3.156e7;if(y<1e6)return Math.round(y).toLocaleString('fr-FR')+' ans';if(y<1e9)return nf(y/1e6,1)+' millions d\'années';return nf(y/1e9,1)+' milliards d\'années';};
function ckDraw(){const cv=document.getElementById('ckCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const R=8.314e-3,Ea=CK.cat?CK.Ea*2/3:CK.Ea;
  const ox=36,oy=18,gw=w-ox-16,gh=h-oy-40,Emax=Math.max(60,CK.Ea*1.25),X=e=>ox+e/Emax*gw;
  const RT=R*CK.T,f=e=>Math.sqrt(e)*Math.exp(-e/RT)/Math.pow(RT,1.5),RT0=R*298,peak=f(RT0/2)*1.1,Y=v=>oy+gh-Math.min(1.05,v/peak)*gh;
  c.beginPath();c.moveTo(X(Ea),oy+gh);for(let e=Ea;e<=Emax;e+=Emax/400)c.lineTo(X(e),Y(f(e)));c.lineTo(X(Emax),oy+gh);c.closePath();c.fillStyle=css('--acc');c.globalAlpha=.45;c.fill();c.globalAlpha=1;
  c.beginPath();for(let e=0;e<=Emax;e+=Emax/400){const x=X(e),y=Y(f(e));e?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
  [[CK.Ea,'rgba(255,255,255,.5)','Eₐ'],...(CK.cat?[[Ea,css('--acc2'),'Eₐ catalysée']]:[])].forEach(([e,col,l],i)=>{c.strokeStyle=col;c.setLineDash(i?[]:[5,4]);c.beginPath();c.moveTo(X(e),oy);c.lineTo(X(e),oy+gh);c.stroke();c.setLineDash([]);c.fillStyle=col;c.font='12px system-ui';c.textAlign=i?'right':'left';c.fillText(l,X(e)+(i?-5:5),oy+12+i*16);});
  c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(ox,oy+gh);c.lineTo(ox+gw,oy+gh);c.stroke();c.fillStyle='rgba(255,255,255,.75)';c.textAlign='center';c.font='12px system-ui';c.fillText('énergie des molécules (kJ/mol)',ox+gw/2,h-12);
  c.textAlign='left';for(let e=0;e<=Emax;e+=Emax>150?50:20){c.fillText(String(e),X(e)-6,oy+gh+14);}
  const k=1e13*Math.exp(-Ea/RT),k0=1e13*Math.exp(-CK.Ea/RT0),t=Math.LN2/k;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set('ckTv',Math.round(CK.T)+' K ('+Math.round(CK.T-273.15)+' °C)');set('ckEv',nf(Ea,0)+' kJ/mol');set('ckHv',ckFmt(t));
  const ratio=k/k0;set('ckRv',ratio>=1e4||ratio<1e-3?'× 10^'+nf(Math.log10(ratio),1):'× '+nf(ratio,ratio<10?2:0));
  const r10=Math.exp(Ea/R*(1/CK.T-1/(CK.T+10)));set('ckN',`À cette température, 10 °C de plus multiplient la vitesse par ${nf(r10,1)}. La zone colorée représente les molécules assez énergétiques pour réagir.`);}
window.SIMS.cinetique={html:()=>box('simCK','Simulation','Chauffe, abaisse la barrière, ajoute un catalyseur',`<canvas id="ckCv" aria-label="Distribution des énergies moléculaires et énergie d'activation"></canvas>
<div class="ctrls"><label>Énergie d'activation <input type="range" id="ckE" min="20" max="180" step="1" value="100"></label><label>Température <input type="range" id="ckT" min="200" max="900" step="1" value="298"></label></div>
<div class="ctrls"><label style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" id="ckC" style="width:22px;height:22px"> Catalyseur (barrière abaissée d'un tiers)</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Température</span><br><span class="readout" id="ckTv"></span></span><span><span class="note">Eₐ effective</span><br><span class="readout" id="ckEv"></span></span><span><span class="note">Demi-vie</span><br><span class="readout" id="ckHv"></span></span><span><span class="note">Vitesse / 25 °C sans catalyseur</span><br><span class="readout" id="ckRv"></span></span></div>
<p class="note" style="margin-top:8px" id="ckN"></p>
<p class="note" style="margin-top:10px">Modèle simplifié : réaction du premier ordre, k = A·e^(−Eₐ/RT) avec un facteur A de 10¹³ par seconde, ordre de grandeur courant. Les valeurs sont indicatives. Avec 100 kJ/mol, la demi-vie à 25 °C est de quelques heures ; à 130 kJ/mol, de plus d'un siècle ; à 150 kJ/mol, de centaines de milliers d'années.</p>`),init:()=>{CK.Ea=100;CK.T=298;CK.cat=false;ckDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='ckE'){CK.Ea=+e.target.value;ckDraw();}if(id==='ckT'){CK.T=+e.target.value;ckDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='ckC'){CK.cat=e.target.checked;ckDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('ckCv'))ckDraw();});

/* ---------- 2.3 : dosage acide-base ---------- */
/* 20 mL d'acide à 0,1 mol/L dosés par la soude à 0,1 mol/L. pH obtenu en résolvant l'électroneutralité
   [H⁺] + [Na⁺] = [OH⁻] + [A⁻], avec [A⁻] = Ca·Ka/(Ka + [H⁺]), par dichotomie sur log[H⁺]. */
const CA={acid:'hcl',v:0};
const ACIDS={hcl:['Acide chlorhydrique (fort)',1e3],ac:['Acide acétique, vinaigre (pKa 4,76)',Math.pow(10,-4.76)],nh:['Ion ammonium (pKa 9,25)',Math.pow(10,-9.25)]};
const IND=[['Hélianthine',3.1,4.4,'#E8432E','#F2C14E'],['Bleu de bromothymol',6.0,7.6,'#F2D14E','#3B6FD6'],['Phénolphtaléine',8.2,10,'rgba(255,255,255,.15)','#E04FB0']];
function caPH(v,Ka){const Va=20,C=.1,Ct=Va*C/(Va+v),Na=v*C/(Va+v),Kw=1e-14;let lo=-15,hi=1;for(let i=0;i<80;i++){const m=(lo+hi)/2,H=Math.pow(10,m);const g=H+Na-Kw/H-Ct*Ka/(Ka+H);if(g>0)hi=m;else lo=m;}return -(lo+hi)/2;}
function caDraw(){const cv=document.getElementById('caCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.78:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const Ka=ACIDS[CA.acid][1];
  const gx0=36,gy0=14,gw=(narrow?w:w*.68)-gx0-12,gh=(narrow?h*.62:h)-gy0-34,X=v=>gx0+v/40*gw,Y=p=>gy0+gh-p/14*gh;
  c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=1;for(let p=0;p<=14;p+=2){c.beginPath();c.moveTo(gx0,Y(p));c.lineTo(gx0+gw,Y(p));c.stroke();}
  c.fillStyle='rgba(255,255,255,.7)';c.font='11px system-ui';c.textAlign='right';for(let p=0;p<=14;p+=2)c.fillText(String(p),gx0-6,Y(p)+4);c.textAlign='center';for(let v=0;v<=40;v+=10)c.fillText(v+' mL',X(v),gy0+gh+16);
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([4,4]);c.beginPath();c.moveTo(X(20),gy0);c.lineTo(X(20),gy0+gh);c.stroke();c.setLineDash([]);c.fillText('équivalence',X(20),gy0+10);
  c.beginPath();for(let v=0;v<=40;v+=.1){const x=X(v),y=Y(caPH(v,Ka));v?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
  const pH=caPH(CA.v,Ka);c.beginPath();c.arc(X(CA.v),Y(pH),7,0,7);c.fillStyle=css('--acc');c.fill();
  /* bécher */
  const bx=narrow?w*.12:w*.74,by=narrow?h*.7:h*.22,bw=narrow?w*.3:w*.2,bh=narrow?h*.26:h*.6;
  const ind=IND[+document.getElementById('caI')?.value||0];const tt=Math.max(0,Math.min(1,(pH-ind[1])/(ind[2]-ind[1])));
  const mix=(a,b)=>{const ctx=document.createElement('canvas').getContext('2d');ctx.fillStyle=a;const A=ctx.fillStyle;ctx.fillStyle=b;const B=ctx.fillStyle;const p=s=>s.startsWith('#')?[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)).concat(1):s.match(/[\d.]+/g).map(Number);const pa=p(A),pb=p(B);return `rgba(${pa.slice(0,3).map((x,i)=>Math.round(x+(pb[i]-x)*tt)).join(',')},${(pa[3]??1)+((pb[3]??1)-(pa[3]??1))*tt})`;};
  const lvl=bh*(.35+.4*CA.v/40);c.fillStyle=mix(ind[3],ind[4]);c.fillRect(bx+2,by+bh-lvl,bw-4,lvl-2);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by+bh);c.lineTo(bx+bw,by+bh);c.lineTo(bx+bw,by);c.stroke();
  c.fillStyle='rgba(255,255,255,.8)';c.textAlign='left';c.font='12px system-ui';const tx=narrow?bx+bw+16:bx;const ty=narrow?by+16:by+bh+20;c.fillText(ind[0],tx,ty);c.fillText('virage : pH '+nf(ind[1],1)+' à '+nf(ind[2],1),tx,ty+16);
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};set('caVv',nf(CA.v,1)+' mL');set('caPv',nf(pH,2));
  const Hc=Math.pow(10,-pH);set('caHv',Hc>=1e-3?nf(Hc*1e3,2)+' mmol/L':'10^−'+nf(pH,1)+' mol/L');
  let n;if(CA.v<.05)n='Avant tout ajout : seul l\'acide est présent.';else if(Math.abs(CA.v-20)<.3)n='Équivalence : toute la quantité d\'acide a réagi avec la soude.'+(CA.acid==='hcl'?' Le pH vaut 7.':' Le pH n\'est pas 7 : la base conjuguée formée réagit avec l\'eau.');else if(CA.v<20)n=CA.acid==='hcl'?'La soude neutralise peu à peu l\'acide ; le pH monte lentement, puis brusquement près de l\'équivalence.':(Math.abs(CA.v-10)<.6?'Demi-équivalence : pH = pKa. Le mélange acide / base conjuguée forme une solution tampon.':'Zone tampon : le pH varie peu, car acide et base conjuguée coexistent.');else n='Au-delà de l\'équivalence, l\'excès de soude fixe le pH.';
  set('caN',n);}
window.SIMS.titrage={html:()=>box('simCA','Simulation','Verse la soude goutte à goutte',`<canvas id="caCv" aria-label="Courbe de dosage acide-base et couleur de l'indicateur"></canvas>
<div class="ctrls"><label>Acide dosé ${sel('caA',Object.entries(ACIDS).map(([k,v])=>[k,v[0]]))}</label><label>Indicateur coloré ${sel('caI',IND.map((x,i)=>[i,x[0]]))}</label></div>
<div class="ctrls"><label>Soude versée <input type="range" id="caV" min="0" max="40" step="0.1" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Volume de soude</span><br><span class="readout" id="caVv"></span></span><span><span class="note">pH</span><br><span class="readout" id="caPv"></span></span><span><span class="note">[H₃O⁺]</span><br><span class="readout" id="caHv"></span></span></div>
<p class="note" style="margin-top:8px" id="caN"></p>
<p class="note" style="margin-top:10px">20 mL d'acide à 0,1 mol/L, dosés par de la soude (NaOH) à 0,1 mol/L, à 25 °C. Le pH est calculé exactement à partir de l'électroneutralité de la solution, sans approximation. Le bon indicateur est celui qui change de couleur dans le saut de pH.</p>`),init:()=>{CA.acid='hcl';CA.v=0;caDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='caV'){CA.v=+e.target.value;caDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='caA'){CA.acid=e.target.value;caDraw();}if(e.target.id==='caI')caDraw();});
window.addEventListener('resize',()=>{if(document.getElementById('caCv'))caDraw();});


/* ---------- 3.1 : la molécule et son miroir ---------- */
/* Tétraèdre régulier ; B est l'image miroir (x → −x) de A, que l'on fait tourner librement.
   L'écart est la somme des distances entre groupes de même couleur (au mieux des permutations pour les groupes identiques). */
const CX={ax:0,ay:0,az:0,same:false};
const CXV=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(x=>x/Math.sqrt(3)));
const CXC=()=>CX.same?['#FF6B6B','#6FA8FF','#9BE36B','#9BE36B']:['#FF6B6B','#6FA8FF','#9BE36B','#F2F2F2'];
const cxRot=(v,ax,ay,az)=>{let [x,y,z]=v,c,s;c=Math.cos(ax);s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(ay);s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(az);s=Math.sin(az);[x,y]=[x*c-y*s,x*s+y*c];return [x,y,z];};
const cxB=(ax,ay,az)=>CXV.map(v=>cxRot([-v[0],v[1],v[2]],ax,ay,az));
const cxErr=B=>{const d=(i,j)=>Math.hypot(B[i][0]-CXV[j][0],B[i][1]-CXV[j][1],B[i][2]-CXV[j][2]);let e=d(0,0)+d(1,1);e+=CX.same?Math.min(d(2,2)+d(3,3),d(2,3)+d(3,2)):d(2,2)+d(3,3);return e;};
function cxDraw(){const cv=document.getElementById('cxCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.62:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const col=CXC(),s=Math.min(w*.17,h*.34);
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([6,5]);c.beginPath();c.moveTo(w/2,12);c.lineTo(w/2,h-12);c.stroke();c.setLineDash([]);
  const mol=(P,cx,cy)=>{const pr=p=>{const k=3/(3+p[2]);return [cx+p[0]*s*k,cy-p[1]*s*k,k];};const items=P.map((p,i)=>({p,i,z:p[2]}));items.sort((a,b)=>b.z-a.z);
    const back=items.filter(o=>o.z>0),front=items.filter(o=>o.z<=0);const bond=o=>{const q=pr(o.p);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy);c.lineTo(q[0],q[1]);c.stroke();};
    const ball=o=>{const q=pr(o.p);c.beginPath();c.arc(q[0],q[1],s*.22*q[2],0,7);c.fillStyle=col[o.i];c.fill();c.strokeStyle='#111';c.lineWidth=1.2;c.stroke();};
    back.forEach(o=>{bond(o);ball(o);});c.beginPath();c.arc(cx,cy,s*.17,0,7);c.fillStyle='#4A4A4A';c.fill();c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='bold 12px system-ui';c.textAlign='center';c.fillText('C',cx,cy+4);front.forEach(o=>{bond(o);ball(o);});};
  mol(CXV,w*.25,h*.52);const B=cxB(CX.ax,CX.ay,CX.az);mol(B,w*.75,h*.52);
  c.fillStyle='rgba(255,255,255,.75)';c.font='12px system-ui';c.textAlign='center';c.fillText('molécule',w*.25,18);c.fillText('son image, que tu fais tourner',w*.75,18);
  const e=cxErr(B),ok=e<.12;const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};set('cxEv',nf(e,2));
  const n=document.getElementById('cxN');if(n){n.textContent=ok?(CX.same?'Superposées : avec deux groupes identiques, la molécule est sa propre image. Elle n\'est pas chirale.':'Superposées.'):(CX.same?'Pas encore superposées. Cherche, ou lance la recherche automatique : ici, c\'est possible.':'Pas superposées. Essaie toutes les rotations : avec quatre groupes différents, l\'écart ne descend jamais à zéro.');n.style.color=ok?css('--acc'):'';}}
function cxSearch(){let best=[1e9,0,0,0];const st=Math.PI/12;for(let a=0;a<24;a++)for(let b=0;b<24;b++)for(let d=0;d<24;d++){const e=cxErr(cxB(a*st,b*st,d*st));if(e<best[0])best=[e,a*st,b*st,d*st];}
  [CX.ax,CX.ay,CX.az]=best.slice(1);['cxX','cxY','cxZ'].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.value=Math.round(best[i+1]*180/Math.PI);});cxDraw();
  const m=document.getElementById('cxM');if(m)m.textContent='Meilleure rotation trouvée parmi 13 824 essais : écart '+nf(best[0],2)+'.';}
window.SIMS.miroir={html:()=>box('simCX','Simulation','Essaie de superposer une molécule et son image',`<canvas id="cxCv" aria-label="Une molécule tétraédrique et son image miroir, que l'on peut faire tourner"></canvas>
<div class="ctrls"><label>Rotation autour de x <input type="range" id="cxX" min="0" max="360" step="1" value="0"></label><label>autour de y <input type="range" id="cxY" min="0" max="360" step="1" value="0"></label><label>autour de z <input type="range" id="cxZ" min="0" max="360" step="1" value="0"></label></div>
<div class="ctrls"><label style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" id="cxS" style="width:22px;height:22px"> Rendre deux groupes identiques</label><button class="btn" id="cxB" type="button">Chercher la meilleure superposition</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Écart entre les deux</span><br><span class="readout" id="cxEv"></span></span></div>
<p class="note" style="margin-top:8px" id="cxN"></p><p class="note" id="cxM"></p>
<p class="note" style="margin-top:10px">L'écart additionne les distances entre groupes de même couleur (rayon des liaisons = 1). Avec quatre groupes différents, il ne descend jamais sous 3,2 environ : la molécule est chirale. La recherche automatique teste toutes les rotations par pas de 15°.</p>`),init:()=>{CX.ax=CX.ay=CX.az=0;CX.same=false;cxDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='cxX'||id==='cxY'||id==='cxZ'){CX[{cxX:'ax',cxY:'ay',cxZ:'az'}[id]]=+e.target.value*Math.PI/180;const m=document.getElementById('cxM');if(m)m.textContent='';cxDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='cxS'){CX.same=e.target.checked;cxDraw();}});
document.addEventListener('click',e=>{if(e.target.id==='cxB')cxSearch();});
window.addEventListener('resize',()=>{if(document.getElementById('cxCv'))cxDraw();});

/* ---------- 3.2 : diagramme de phases ---------- */
/* Lignes approchées à partir de points mesurés (voir schemas-chimie.js) ; ligne de fusion linéaire (pente de Clapeyron).
   Les formes de glace haute pression ne sont pas représentées. */
const CF={sub:'w',T:298,lp:5.0057,raf:0,parts:[]};
function cfState(){const C=window.PHCURVES(CF.sub),S=C.S,T=CF.T,P=Math.pow(10,CF.lp);
  if(T>=S.Tc&&P>=S.Pc)return 'supercritique';
  const Pm=C.melt(T);
  if(S.Php&&P>S.Php)return T<S.Thp+(P-S.Php)/(1e9-S.Php)*(300-S.Thp)?'solide':(T>=S.Tc?'supercritique':'liquide');
  if(T<S.Tt){if(P<C.sub(T))return 'gaz';return (S.mslope<0&&P>Pm)?'liquide':'solide';}
  if(S.mslope>0&&P>Pm)return 'solide';
  if(T<S.Tc&&P>C.vap(T))return 'liquide';
  if(T>=S.Tc)return 'gaz';return 'gaz';}
function cfDraw(ts){const cv=document.getElementById('cfCv');if(!cv){cancelAnimationFrame(CF.raf);CF.raf=0;return;}
  const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?1.05:.45);c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const C=window.PHCURVES(CF.sub),S=C.S;const gx=46,gy=12,gw=(narrow?w:w*.64)-gx-10,gh=(narrow?h*.6:h)-gy-30;const T0=150,T1=750,X=t=>gx+(t-T0)/(T1-T0)*gw,Y=lp=>gy+gh-(lp-1)/8*gh;
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.fillStyle='rgba(255,255,255,.65)';c.font='10.5px system-ui';
  for(let k=1;k<=9;k+=2){c.beginPath();c.moveTo(gx,Y(k));c.lineTo(gx+gw,Y(k));c.stroke();c.textAlign='right';c.fillText(['10 Pa','1 kPa','100 kPa','10 MPa','1 GPa'][(k-1)/2],gx-4,Y(k)+4);}
  c.textAlign='center';for(let t=200;t<=700;t+=100)c.fillText((t-273)+' °C',X(t),gy+gh+16);
  const line=(f,a,b)=>{c.beginPath();let st=false;for(let i=0;i<=120;i++){const t=a+(b-a)*i/120,p=f(t);if(!(p>10&&p<1e9))continue;const x=X(t),y=Y(Math.log10(p));st?c.lineTo(x,y):c.moveTo(x,y);st=true;}c.strokeStyle='#fff';c.lineWidth=2;c.stroke();};
  line(C.sub,T0,S.Tt);line(C.vap,S.Tt,S.Tc);c.beginPath();c.moveTo(X(S.Tt),Y(Math.log10(S.Pt)));const lpm=S.Php?Math.log10(S.Php):9;for(let lp=Math.log10(S.Pt);lp<=lpm+1e-9;lp+=.05){const P=Math.pow(10,Math.min(lp,lpm)),t=S.Tt+(P-S.Pt)/S.mslope;if(t<T0||t>T1)break;c.lineTo(X(t),Y(Math.log10(P)));}if(S.Php){c.lineTo(X(S.Thp),Y(lpm));c.stroke();c.setLineDash([4,4]);c.beginPath();for(let lp=lpm;lp<=9;lp+=.02){const P=Math.pow(10,lp),t=S.Thp+(P-S.Php)/(1e9-S.Php)*(300-S.Thp);lp===lpm?c.moveTo(X(t),Y(lp)):c.lineTo(X(t),Y(lp));}}c.stroke();c.setLineDash([]);
  c.fillStyle=css('--acc2');c.beginPath();c.arc(X(S.Tc),Y(Math.log10(S.Pc)),5,0,7);c.fill();c.fillStyle=css('--acc');c.beginPath();c.arc(X(S.Tt),Y(Math.log10(S.Pt)),5,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([4,4]);c.beginPath();c.moveTo(gx,Y(5.0057));c.lineTo(gx+gw,Y(5.0057));c.stroke();c.setLineDash([]);c.fillStyle='rgba(255,255,255,.6)';c.textAlign='right';c.fillText('1 atm',gx+gw-4,Y(5.0057)-4);
  const px=X(CF.T),py=Y(CF.lp);c.beginPath();c.arc(px,py,8,0,7);c.fillStyle=css('--acc');c.fill();c.strokeStyle='#111';c.stroke();
  /* boîte de particules */
  const st=cfState();const bx=narrow?w*.2:w*.68,by=narrow?h*.66:h*.12,bw=narrow?w*.6:w*.28,bh=narrow?h*.24:h*.6;
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.strokeRect(bx,by,bw,bh);
  const N=36;if(CF.parts.length!==N)CF.parts=Array.from({length:N},(_,i)=>({x:Math.random(),y:Math.random(),vx:0,vy:0}));
  const sp={solide:0,liquide:.004,gaz:.018,supercritique:.009}[st];
  CF.parts.forEach((p,i)=>{if(st==='solide'){const tx=.12+(i%6)*.152,ty=.12+Math.floor(i/6)*.152;p.x+=(tx-p.x)*.12+(Math.random()-.5)*.006;p.y+=(ty-p.y)*.12+(Math.random()-.5)*.006;p.vx=p.vy=0;}
    else{p.vx+=(Math.random()-.5)*sp*.6;p.vy+=(Math.random()-.5)*sp*.6;const v=Math.hypot(p.vx,p.vy)||1e-9;p.vx*=sp/v;p.vy*=sp/v;p.x+=p.vx;p.y+=p.vy;const ymin=st==='liquide'?.38:.04;
      if(p.x<.04){p.x=.04;p.vx=Math.abs(p.vx);}if(p.x>.96){p.x=.96;p.vx=-Math.abs(p.vx);}if(p.y<ymin){p.y+=(ymin-p.y)*.2;p.vy=Math.abs(p.vy);}if(p.y>.96){p.y=.96;p.vy=-Math.abs(p.vy);}}
    c.beginPath();c.arc(bx+p.x*bw,by+p.y*bh,Math.min(bw,bh)*(narrow?.05:.034),0,7);c.fillStyle=st==='solide'?css('--acc'):'#fff';c.globalAlpha=st==='gaz'?.8:1;c.fill();c.globalAlpha=1;});
  c.fillStyle='#fff';c.font='bold 15px system-ui';c.textAlign='center';c.fillText(st.toUpperCase(),bx+bw/2,by+bh+22);
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};const P=Math.pow(10,CF.lp);
  set('cfTv',Math.round(CF.T-273.15)+' °C');set('cfPv',P>=1e8?nf(P/1e9,2)+' GPa':P>=1e5?nf(P/1e5,P>=1e6?0:2)+' bar':P>=1e3?nf(P/1e3,1)+' kPa':nf(P,0)+' Pa');set('cfSv',st);
  CF.raf=requestAnimationFrame(cfDraw);}
const CFPRE={amb:['Conditions ambiantes','w',298,101325],eve:["Eau au sommet de l'Everest (bout vers 70 °C)",'w',343,33700],coc:['Cocotte-minute (≈ 2 bar)','w',393,2e5],mars:['Eau sur Mars (≈ 600 Pa)','w',250,600],crit:["Au-delà du point critique de l'eau",'w',680,3e7],gla:['Glace carbonique à 1 atm','c',195,101325],sc:['CO₂ supercritique (décaféination)','c',313,1e7]};
window.SIMS.phases={html:()=>box('simCF','Simulation','Change la température et la pression',`<canvas id="cfCv" aria-label="Diagramme de phases et état de la matière"></canvas>
<div class="ctrls"><label>Substance ${sel('cfSub',[['w','Eau'],['c','Dioxyde de carbone']])}</label><label>Exemples ${sel('cfPre',[['','Choisir…']].concat(Object.entries(CFPRE).map(([k,v])=>[k,v[0]])))}</label></div>
<div class="ctrls"><label>Température <input type="range" id="cfT" min="150" max="750" step="1" value="298"></label><label>Pression (échelle log) <input type="range" id="cfP" min="1" max="9" step="0.01" value="5.01"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Température</span><br><span class="readout" id="cfTv"></span></span><span><span class="note">Pression</span><br><span class="readout" id="cfPv"></span></span><span><span class="note">État</span><br><span class="readout" id="cfSv"></span></span></div>
<p class="note" style="margin-top:10px">Lignes approchées à partir de valeurs mesurées : point triple (vert), point critique (jaune) et un point intermédiaire de vaporisation. Au-dessus de 2 100 bar, d'autres formes de glace apparaissent (pointillés, très schématiques). Sous 1 atm, le CO₂ n'est jamais liquide : la glace carbonique se sublime directement.</p>`),init:()=>{CF.sub='w';CF.T=298;CF.lp=5.0057;if(!CF.raf)CF.raf=requestAnimationFrame(cfDraw);}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='cfT')CF.T=+e.target.value;if(id==='cfP')CF.lp=+e.target.value;});
document.addEventListener('change',e=>{const id=e.target.id;if(id==='cfSub')CF.sub=e.target.value;if(id==='cfPre'&&CFPRE[e.target.value]){const v=CFPRE[e.target.value];CF.sub=v[1];CF.T=v[2];CF.lp=Math.log10(v[3]);const q=k=>document.getElementById(k);if(q('cfSub'))q('cfSub').value=v[1];if(q('cfT'))q('cfT').value=v[2];if(q('cfP'))q('cfP').value=CF.lp.toFixed(2);}});


/* ---------- 3.3 : la famille des alcanes ---------- */
/* Températures d'ébullition et de fusion des alcanes linéaires (°C, valeurs usuelles des tables) ;
   nombre d'isomères de constitution (suite OEIS A000602). */
const CC={n:8};
const CCB=[-161.5,-88.6,-42.1,-0.5,36.1,68.7,98.4,125.7,150.8,174.1,195.9,216.3,235.4,253.6,270.6,286.9,302,316.3,329.9,343];
const CCF=[-182.5,-182.8,-187.7,-138.3,-129.7,-95.3,-90.6,-56.8,-53.5,-29.7,-25.6,-9.6,-5.4,5.9,9.9,18.2,22,28.2,32,36.7];
const CCI=[1,1,1,2,3,5,9,18,35,75,159,355,802,1858,4347,10359,24894,60523,148284,366319];
const CCN=['méthane','éthane','propane','butane','pentane','hexane','heptane','octane','nonane','décane','undécane','dodécane','tridécane','tétradécane','pentadécane','hexadécane','heptadécane','octadécane','nonadécane','icosane'];
const ccUse=n=>n<=2?'gaz naturel':n<=4?'gaz en bouteille (GPL)':n<=10?'essence':n<=16?'kérosène, gazole':'huiles, paraffines, bougies';
function ccDraw(){const cv=document.getElementById('ccCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.75:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const n=CC.n,top=narrow?h*.08:h*.1,zh=narrow?h*.3:h*.42;
  const step=Math.min(48,(w-60)/Math.max(n,2)),x0=(w-step*(n-1))/2,yc=top+zh/2;const P=[];for(let i=0;i<n;i++)P.push([x0+i*step,yc+(i%2?-1:1)*Math.min(18,step*.35)]);
  const rC=Math.max(5,Math.min(11,step*.24)),rH=rC*.6;
  P.forEach(([x,y],i)=>{const up=i%2===1,hs=[[ -.45,up?-1:1],[.45,up?-1:1]];if(i===0)hs.push([-1,0]);if(i===n-1)hs.push([1,0]);if(n===1)hs.push([0,up?1:-1]);
    hs.forEach(([dx,dy])=>{const hx=x+dx*rC*2.6,hy=y+dy*rC*2.4;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(hx,hy);c.stroke();c.beginPath();c.arc(hx,hy,rH,0,7);c.fillStyle='#F2F2F2';c.fill();});});
  c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  P.forEach(([x,y])=>{c.beginPath();c.arc(x,y,rC,0,7);c.fillStyle=css('--acc');c.fill();c.strokeStyle='#111';c.lineWidth=1;c.stroke();});
  /* thermomètre */
  const gx=narrow?30:60,gy=narrow?h*.56:h*.66,gw=w-gx*2,X=t=>gx+(t+200)/560*gw;
  c.fillStyle='rgba(255,255,255,.08)';c.fillRect(gx,gy-10,gw,20);
  const f=CCF[n-1],b=CCB[n-1];c.fillStyle='#6FA8FF';c.fillRect(gx,gy-10,X(f)-gx,20);c.fillStyle=css('--acc');c.fillRect(X(f),gy-10,X(b)-X(f),20);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(X(b),gy-10,gx+gw-X(b),20);
  c.fillStyle='rgba(255,255,255,.85)';c.font='11px system-ui';c.textAlign='center';(narrow?[-200,0,200]:[-200,-100,0,100,200,300]).forEach(t=>c.fillText(t+' °C',X(t),gy+26));
  c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(X(25),gy-18);c.lineTo(X(25),gy+12);c.stroke();c.fillStyle='#fff';c.fillText('25 °C',X(25),gy-22);
  c.font='12px system-ui';c.textAlign='left';c.fillStyle='#6FA8FF';c.fillText('solide',gx,gy+44);c.fillStyle=css('--acc');c.fillText('liquide',gx+60,gy+44);c.fillStyle='rgba(255,255,255,.7)';c.fillText('gaz',gx+128,gy+44);
  const st=25<f?'solide':25<b?'liquide':'gaz';const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set('ccNv',CCN[n-1]);set('ccFv','C'+(n>1?String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]):'')+'H'+String(2*n+2).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]));set('ccBv',nf(b,1)+' °C');set('ccIv',CCI[n-1].toLocaleString('fr-FR'));set('ccSv',st);set('ccUv',ccUse(n));}
window.SIMS.alcanes={html:()=>box('simCC','Simulation','Allonge la chaîne de carbones',`<canvas id="ccCv" aria-label="Chaîne d'alcane et domaine liquide sur une échelle de températures"></canvas>
<div class="ctrls"><label>Nombre de carbones <input type="range" id="ccN" min="1" max="20" step="1" value="8"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Nom</span><br><span class="readout" id="ccNv"></span></span><span><span class="note">Formule</span><br><span class="readout" id="ccFv"></span></span><span><span class="note">Ébullition</span><br><span class="readout" id="ccBv"></span></span><span><span class="note">À 25 °C</span><br><span class="readout" id="ccSv"></span></span></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Isomères de constitution</span><br><span class="readout" id="ccIv"></span></span><span><span class="note">Usage typique</span><br><span class="readout" id="ccUv" style="font-size:1.1em"></span></span></div>
<p class="note" style="margin-top:10px">Alcanes linéaires, valeurs des tables usuelles. Plus la chaîne est longue, plus les forces de van der Waals entre molécules sont fortes et plus il faut chauffer pour les séparer : c'est le principe de la distillation du pétrole. Le nombre d'isomères compte toutes les façons d'enchaîner n carbones, ramifications comprises.</p>`),init:()=>{CC.n=8;ccDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='ccN'){CC.n=+e.target.value;ccDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('ccCv'))ccDraw();});

/* ---------- 4.1 : le code génétique ---------- */
const CDT=(()=>{const b='TCAG',a='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';const t={};let k=0;for(const x of b)for(const y of b)for(const z of b)t[x+y+z]=a[k++];return t;})();
const CDN={A:'Ala',R:'Arg',N:'Asn',D:'Asp',C:'Cys',Q:'Gln',E:'Glu',G:'Gly',H:'His',I:'Ile',L:'Leu',K:'Lys',M:'Met',F:'Phe',P:'Pro',S:'Ser',T:'Thr',W:'Trp',Y:'Tyr',V:'Val','*':'STOP'};
const CDP={hbb:['β-globine (hémoglobine), début','ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAG'],ins:['Préproinsuline humaine, début','ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTGGCGCTGCTGGCCCTCTGGGGACCTGACCCAGCCGCAGCCTTTGTGAACCAACACCTG']};
const CD={key:'hbb',seq:'',orig:''};
function cdTr(s){const out=[];for(let i=0;i+2<s.length;i+=3){const a=CDT[s.slice(i,i+3)];out.push(a);if(a==='*')break;}return out;}
function cdDraw(){const el=document.getElementById('cdSeq');if(!el)return;const cs={A:'#FF6B6B',T:'#F2C14E',G:'#6FA8FF',C:'#9BE36B'};
  const p=cdTr(CD.seq),p0=cdTr(CD.orig);let h='';for(let i=0;i<CD.seq.length;i+=3){const cod=CD.seq.slice(i,i+3),k=i/3,a=p[k],a0=p0[k];const ch=cod!==CD.orig.slice(i,i+3),stopped=k>=p.length;
    h+=`<span style="display:inline-flex;flex-direction:column;align-items:center;margin:0 5px 10px 0;opacity:${stopped?.35:1}"><span style="display:flex">`+[...cod].map((b,j)=>`<button type="button" class="cdB" data-i="${i+j}" aria-label="base ${b}, position ${i+j+1}" style="width:24px;height:30px;border:${CD.orig[i+j]!==b?'2px solid #fff':'0'};background:${cs[b]};color:#111;font:700 13px system-ui;cursor:pointer;padding:0">${b}</button>`).join('')+`</span><span style="font:700 12px system-ui;margin-top:3px;color:${a==='*'?'#FF6B6B':ch&&a!==a0?'var(--acc2)':'inherit'}">${stopped?'':CDN[a]||'?'}</span></span>`;}
  el.innerHTML=h;const one=p.join('').replace('*','·'),set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};set('cdP',one);
  let diff=[];for(let k=0;k<Math.max(p.length,p0.length);k++)if(p[k]!==p0[k])diff.push(k);let msg;
  if(CD.seq===CD.orig)msg='Séquence d\'origine. Touche une base pour la changer (A → C → G → T).';
  else if(!diff.length)msg='Mutation silencieuse : le codon change, mais il désigne le même acide aminé (le code est redondant).';
  else if(p.includes('*')&&p.length<p0.length)msg=`Mutation non-sens : un codon STOP apparaît en position ${p.length}. La protéine est tronquée.`;
  else{const k=diff[0];msg=`Mutation faux-sens : ${CDN[p0[k]]} devient ${CDN[p[k]]} en position ${k+1}.`+(CD.key==='hbb'&&k===6&&p0[k]==='E'&&p[k]==='V'?' C\'est la mutation de la drépanocytose (Glu6Val, numérotée sans la méthionine initiale).':'');}
  set('cdN',msg);}
window.SIMS.code={html:()=>box('simCD','Simulation','Mute l\'ADN, regarde la protéine',`<div class="ctrls"><label>Gène ${sel('cdG',Object.entries(CDP).map(([k,v])=>[k,v[0]]))}</label><button class="btn" id="cdS" type="button">Mutation de la drépanocytose</button><button class="btn" id="cdR" type="button">Rétablir</button></div>
<div id="cdSeq" style="display:flex;flex-wrap:wrap;margin-top:12px"></div>
<p class="note" style="margin-top:6px">Protéine (code à une lettre)</p><p class="readout" id="cdP" style="font-size:1.05em;word-break:break-all"></p>
<p class="note" style="margin-top:8px" id="cdN"></p>
<p class="note" style="margin-top:10px">Brin codant de l'ADN, lu par triplets à partir du codon d'initiation ATG (méthionine). Séquences réelles des gènes humains HBB et INS (début de la région codante). Le code génétique standard compte 64 codons, dont 3 signaux d'arrêt.</p>`),init:()=>{CD.key='hbb';CD.seq=CD.orig=CDP.hbb[1];cdDraw();}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cdB');if(b){const i=+b.dataset.i,nx={A:'C',C:'G',G:'T',T:'A'};CD.seq=CD.seq.slice(0,i)+nx[CD.seq[i]]+CD.seq.slice(i+1);cdDraw();return;}
  if(e.target.id==='cdR'){CD.seq=CD.orig;cdDraw();}
  if(e.target.id==='cdS'){CD.key='hbb';CD.orig=CDP.hbb[1];CD.seq=CD.orig.slice(0,19)+'T'+CD.orig.slice(20);const g=document.getElementById('cdG');if(g)g.value='hbb';cdDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='cdG'){CD.key=e.target.value;CD.seq=CD.orig=CDP[CD.key][1];cdDraw();}});


/* ---------- 4.2 : la persistance des polluants ---------- */
/* Fraction restante après une émission ponctuelle. Durées de vie (perturbation) : GIEC AR6, chap. 7, annexe 7.SM.
   CO₂ : fonction de réponse de Joos et al. (2013), Atmos. Chem. Phys. 13, 2793 (moyenne multimodèle). */
const CEG={co2:['CO₂',null],ch4:['Méthane (CH₄)',11.8],n2o:['Protoxyde d\'azote (N₂O)',109],cfc11:['CFC-11',52],cfc12:['CFC-12',102]};
const CE={on:{co2:true,ch4:true,cfc11:true,n2o:false,cfc12:false},t:100};
const ceF=(k,t)=>k==='co2'?.2173+.2240*Math.exp(-t/394.4)+.2824*Math.exp(-t/36.54)+.2763*Math.exp(-t/4.304):Math.exp(-t/CEG[k][1]);
const CECOL={co2:'#FFFFFF',ch4:'#B6F04A',n2o:'#5BD6FF',cfc11:'#FFD36B',cfc12:'#FF7AC6'};
function ceDraw(){const cv=document.getElementById('cyCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const ox=44,oy=14,gw=w-ox-16,gh=h-oy-34,X=t=>ox+Math.log10(1+t)/3*gw,Y=f=>oy+gh-f*gh;
  c.strokeStyle='rgba(255,255,255,.12)';c.fillStyle='rgba(255,255,255,.65)';c.font='11px system-ui';
  for(let f=0;f<=1;f+=.25){c.beginPath();c.moveTo(ox,Y(f));c.lineTo(ox+gw,Y(f));c.stroke();c.textAlign='right';c.fillText(Math.round(f*100)+' %',ox-5,Y(f)+4);}
  c.textAlign='center';[0,1,10,100,1000].forEach(t=>c.fillText(t+(t===1000?' ans':''),X(t),oy+gh+16));
  c.strokeStyle='rgba(255,255,255,.5)';c.setLineDash([4,4]);c.beginPath();c.moveTo(X(CE.t),oy);c.lineTo(X(CE.t),oy+gh);c.stroke();c.setLineDash([]);
  const rows=[];Object.keys(CEG).forEach(k=>{if(!CE.on[k])return;c.beginPath();for(let i=0;i<=300;i++){const t=Math.pow(10,i/100)-1;const x=X(t),y=Y(ceF(k,t));i?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle=CECOL[k];c.lineWidth=2.4;c.stroke();
    const v=ceF(k,CE.t);c.beginPath();c.arc(X(CE.t),Y(v),5,0,7);c.fillStyle=CECOL[k];c.fill();rows.push(`<span><span class="note" style="color:${k==='co2'?'inherit':CECOL[k]}">${CEG[k][0]}</span><br><span class="readout">${nf(v*100,v<.1?1:0)} %</span></span>`);});
  const r=document.getElementById('cyR');if(r)r.innerHTML=rows.join('');const tv=document.getElementById('cyTv');if(tv)tv.textContent=CE.t+(CE.t>1?' ans':' an');}
window.SIMS.persistance={html:()=>box('simCY','Simulation','Combien en reste-t-il, et pour combien de temps ?',`<canvas id="cyCv" aria-label="Fraction restante de différents gaz après une émission, en fonction du temps"></canvas>
<div class="ctrls" style="gap:8px 18px">${Object.entries(CEG).map(([k,v])=>`<label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" class="cyC" data-k="${k}" ${CE.on[k]?'checked':''} style="width:20px;height:20px"> ${v[0]}</label>`).join('')}</div>
<div class="ctrls"><label>Années après l'émission : <span id="cyTv"></span> <input type="range" id="cyT" min="0" max="1000" step="1" value="100"></label></div>
<div class="ctrls" id="cyR" style="gap:18px 26px"></div>
<p class="note" style="margin-top:10px">Part restante dans l'atmosphère d'une émission ponctuelle, temps en échelle logarithmique. Durées de vie du GIEC (AR6). Le CO₂ n'a pas de durée de vie unique : il est absorbé par les océans et la végétation en quelques décennies à quelques siècles, mais environ un cinquième reste pendant des millénaires (modèle de Joos et al., 2013).</p>`),init:()=>{CE.t=100;ceDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='cyT'){CE.t=+e.target.value;ceDraw();}});
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('cyC')){CE.on[e.target.dataset.k]=e.target.checked;ceDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('cyCv'))ceDraw();});

/* ---------- 4.3 : le mur du calcul ---------- */
/* Ordres de grandeur : interaction de configurations complète avec N électrons dans 2N orbitales
   (nombre de déterminants C(2N, N/2)²), comparée à des méthodes en N³ (DFT) et N⁷ (CCSD(T)).
   Constantes arbitraires calées pour qu'un calcul DFT sur 10 électrons prenne environ 1 seconde ; machine de 10¹⁸ opérations/s. */
const CQ={N:10};
const lnC=(n,k)=>{let s=0;for(let i=1;i<=k;i++)s+=Math.log(n-k+i)-Math.log(i);return s;};
const cqTime=lgOps=>{const lg=lgOps-18;const s=Math.pow(10,lg);if(lg<-6)return 'moins d\'une microseconde';if(s<1)return nf(s*1e3,2)+' ms';if(s<60)return nf(s,1)+' s';if(s<3600)return nf(s/60,1)+' min';if(s<86400)return nf(s/3600,1)+' h';if(s<3.156e7)return nf(s/86400,1)+' jours';const y=s/3.156e7;if(y<1e9)return y<1e6?Math.round(y).toLocaleString('fr-FR')+' ans':nf(y/1e6,1)+' millions d\'années';if(y<1.38e10)return nf(y/1e9,1)+' milliards d\'années';return '10^'+Math.round(Math.log10(y/1.38e10))+' fois l\'âge de l\'Univers';};
function cqDraw(){const N=CQ.N,set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  const lgDet=2*lnC(2*N,Math.floor(N/2))/Math.LN10;const lgDFT=18+3*Math.log10(N/10),lgCC=18+7*Math.log10(N/10)+1,lgFCI=Math.max(lgDet*2+4,0);
  set('cqNv',N+' électrons');set('cqDv','≈ 10^'+nf(lgDet,1));set('cqA',cqTime(lgDFT));set('cqB',cqTime(lgCC));set('cqC',cqTime(lgFCI));
  set('cqE',N===2?'H₂':N===10?'eau, ammoniac, méthane':N===16?'O₂':N===42?'benzène':N===94?'aspirine':N===96?'glucose':N===102?'caféine':'—');}
window.SIMS.calcul={html:()=>box('simCQ','Simulation','Combien coûte une molécule exacte ?',`<div class="ctrls"><label>Nombre d'électrons <input type="range" id="cqN" min="2" max="120" step="2" value="10"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">Taille</span><br><span class="readout" id="cqNv"></span></span><span><span class="note">Exemple</span><br><span class="readout" id="cqE" style="font-size:1.1em"></span></span><span><span class="note">Configurations électroniques à considérer</span><br><span class="readout" id="cqDv"></span></span></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">DFT (∝ N³)</span><br><span class="readout" id="cqA"></span></span><span><span class="note">Méthode de référence CCSD(T) (∝ N⁷)</span><br><span class="readout" id="cqB"></span></span><span><span class="note">Calcul exact</span><br><span class="readout" id="cqC"></span></span></div>
<div class="ctrls"><button class="btn cqP" type="button" data-n="2">H₂</button><button class="btn cqP" type="button" data-n="10">Eau</button><button class="btn cqP" type="button" data-n="42">Benzène</button><button class="btn cqP" type="button" data-n="94">Aspirine</button><button class="btn cqP" type="button" data-n="102">Caféine</button></div>
<p class="note" style="margin-top:10px">Ordres de grandeur seulement, pour une machine de 10¹⁸ opérations par seconde. Le calcul exact (interaction de configurations complète) est estimé avec deux orbitales par électron ; les constantes des méthodes approchées sont arbitraires. Les temps réels dépendent beaucoup de la base, du code et de la machine ; seule la forme des croissances compte ici.</p>`),init:()=>{CQ.N=10;cqDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='cqN'){CQ.N=+e.target.value;cqDraw();}});
document.addEventListener('click',e=>{if(e.target.classList&&e.target.classList.contains('cqP')){CQ.N=+e.target.dataset.n;const s=document.getElementById('cqN');if(s)s.value=CQ.N;cqDraw();}});

})();

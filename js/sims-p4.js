/* Simulations de la partie 4 : paires EPR-Bohm. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- EPR-Bohm ---------- */
const EP={a:0,b:0,n:0,opp:0,bp:0,last:[]};
function epReset(){EP.n=0;EP.opp=0;EP.bp=0;EP.last=[];}
function epShoot(k){const th=(EP.b-EP.a)*Math.PI/180,pOpp=Math.cos(th/2)**2;
  for(let i=0;i<k;i++){const A=Math.random()<.5?1:-1,B=Math.random()<pOpp?-A:A;EP.n++;if(B===-A)EP.opp++;if(B===1)EP.bp++;EP.last.unshift([A,B]);}
  EP.last=EP.last.slice(0,14);epDraw();}
function epDraw(){const cv=document.getElementById('epCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.78:.4);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const top=narrow?h*.3:h*.42,xa=w*.14,xb=w*.86,cx=w/2;
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([5,5]);c.lineWidth=1.5;c.beginPath();c.moveTo(xa+30,top);c.lineTo(xb-30,top);c.stroke();c.setLineDash([]);
  c.fillStyle=acc2;c.beginPath();c.arc(cx,top,9,0,7);c.fill();
  const det=(x,ang,label)=>{c.save();c.translate(x,top);c.rotate(ang*Math.PI/180);c.fillStyle='#C9D2DE';c.fillRect(-26,-34,52,14);c.fillRect(-26,20,52,14);c.restore();
    c.fillStyle='#fff';c.font='600 13px Inter, sans-serif';c.textAlign='center';c.fillText(label,x,top+58);};
  det(xa,EP.a,'Alice · '+EP.a+'°');det(xb,EP.b,'Bob · '+EP.b+'°');
  if(EP.last.length){const [A,B]=EP.last[0];const sp=(x,ang,s,col)=>{const r=(ang+(s<0?180:0))*Math.PI/180,L=18;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=3.5;
      const dx=Math.sin(r)*L,dy=-Math.cos(r)*L;c.beginPath();c.moveTo(x-dx,top-dy);c.lineTo(x+dx,top+dy);c.stroke();c.beginPath();c.arc(x+dx,top+dy,4.5,0,7);c.fill();};
    sp(xa,EP.a,A,acc);sp(xb,EP.b,B,acc2);}
  c.textAlign='left';
  /* bande des dernières paires */
  const y0=narrow?h*.76:h*.84,step=Math.min(34,(w-40)/14);c.font='600 11px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.7)';c.fillText('dernières paires (A en haut, B en bas)',16,y0-22);
  EP.last.forEach((p,i)=>{const x=20+i*step;[0,1].forEach(k=>{c.fillStyle=p[k]>0?(k?acc2:acc):'rgba(255,255,255,.25)';c.fillRect(x,y0-12+k*18,step-6,14);});});
  document.getElementById('epN').textContent=EP.n.toLocaleString('fr-FR');
  document.getElementById('epO').textContent=EP.n?nf(100*EP.opp/EP.n,1)+' %':'–';
  document.getElementById('epB').textContent=EP.n?nf(100*EP.bp/EP.n,1)+' %':'–';
  const th=(EP.b-EP.a)*Math.PI/180;document.getElementById('epP').textContent=nf(100*Math.cos(th/2)**2,1)+' %';}
window.SIMS.epr={html:()=>box('simEP','Simulation','Tire des paires intriquées',`<canvas id="epCv" aria-label="Paires de spins intriqués mesurées par Alice et Bob"></canvas>
<div class="ctrls"><label>Axe d'Alice ${sel('epA',[[0,'0° (z)'],[90,'90° (x)']])}</label><label>Axe de Bob ${sel('epBx',[[0,'0° (z)'],[45,'45°'],[90,'90° (x)'],[180,'180°']])}</label></div>
<div class="ctrls"><button class="btn" type="button" data-ep="1">1 paire</button><button class="btn ghost" type="button" data-ep="200">+ 200</button><button class="btn ghost" type="button" data-ep="0">Effacer</button></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">paires</span><br><span class="readout" id="epN">0</span></span><span><span class="note">résultats opposés</span><br><span class="readout" id="epO">–</span></span><span><span class="note">prévu par la théorie</span><br><span class="readout" id="epP"></span></span><span><span class="note">Bob seul voit « + »</span><br><span class="readout" id="epB">–</span></span></div>
<p class="note" style="margin-top:10px">État singulet : avec le même axe, les résultats sont toujours opposés ; avec des axes séparés d'un angle θ, ils le sont avec une probabilité cos²(θ/2). Change l'axe d'Alice : Bob, qui ne regarde que ses propres résultats, voit toujours environ 50 % de « + ». Sans comparer les listes, il ne peut pas savoir ce qu'Alice a choisi : aucun message ne passe.</p>`),init:()=>{EP.a=0;EP.b=0;epReset();epDraw();}};
document.addEventListener('change',e=>{if(e.target.id==='epA'||e.target.id==='epBx'){EP.a=+document.getElementById('epA').value;EP.b=+document.getElementById('epBx').value;epReset();epDraw();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-ep]');if(!t||!document.getElementById('epCv'))return;const v=+t.dataset.ep;if(v===0){epReset();epDraw();}else epShoot(v);});
window.addEventListener('resize',()=>{epDraw();});

/* ---------- Test de Bell (CHSH) ---------- */
const BL={ang:{a:0,a2:90,b:45,b2:135},model:'q',E:null,S:null,hist:[]};
function blPair(x,y){/* renvoie le produit des résultats ±1 */
  const d=(x-y)*Math.PI/180;
  if(BL.model==='q'){const pSame=(1-Math.cos(d))/2;return Math.random()<pSame?1:-1;}
  const lam=Math.random()*2*Math.PI;const A=Math.cos(x*Math.PI/180-lam)>=0?1:-1;const B=Math.cos(y*Math.PI/180-lam)>=0?-1:1;return A*B;}
function blRun(N){const g=BL.ang;const pairs=[[g.a,g.b],[g.a,g.b2],[g.a2,g.b],[g.a2,g.b2]];
  BL.E=pairs.map(([x,y])=>{let s=0;for(let i=0;i<N;i++)s+=blPair(x,y);return s/N;});
  BL.S=BL.E[0]-BL.E[1]+BL.E[2]+BL.E[3];BL.hist.unshift([Math.abs(BL.S),BL.model]);BL.hist=BL.hist.slice(0,12);blDraw();}
function blDraw(){const cv=document.getElementById('blCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.62:.32);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const L=24,R=w-24,y=h*.42,X=v=>L+(R-L)*v/4;
  c.fillStyle='rgba(255,255,255,.14)';c.fillRect(X(0),y-14,X(2)-X(0),28);c.fillStyle=acc;c.globalAlpha=.35;c.fillRect(X(2),y-14,X(2*Math.SQRT2)-X(2),28);c.globalAlpha=1;
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([4,4]);c.strokeRect(X(2*Math.SQRT2),y-14,X(4)-X(2*Math.SQRT2),28);c.setLineDash([]);
  c.font='600 12px Inter, sans-serif';c.fillStyle='#fff';c.textAlign='center';
  [0,1,2,3,4].forEach(v=>{c.fillText(String(v),X(v),y+32);});
  c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(X(2),y-26);c.lineTo(X(2),y+14);c.stroke();c.fillText('2',X(2),y-32);
  c.strokeStyle=acc;c.beginPath();c.moveTo(X(2*Math.SQRT2),y-26);c.lineTo(X(2*Math.SQRT2),y+14);c.stroke();c.fillStyle=acc;c.fillText('2,83',X(2*Math.SQRT2),y-32);
  BL.hist.forEach((hh,i)=>{if(i===0)return;c.globalAlpha=Math.max(.15,.6-i*.05);c.fillStyle=hh[1]==='q'?acc:'#fff';c.beginPath();c.arc(X(Math.min(4,hh[0])),y,4,0,7);c.fill();});c.globalAlpha=1;
  if(BL.S!==null){const v=Math.min(4,Math.abs(BL.S));c.fillStyle=acc2;c.beginPath();c.moveTo(X(v),y-16);c.lineTo(X(v)-9,y-30);c.lineTo(X(v)+9,y-30);c.closePath();c.fill();c.beginPath();c.arc(X(v),y,7,0,7);c.fill();}
  /* axes de mesure */
  const cy=h*.8,r=Math.min(30,h*.14);[[w*.3,[BL.ang.a,BL.ang.a2],'Alice',acc],[w*.7,[BL.ang.b,BL.ang.b2],'Bob',acc2]].forEach(([x,angs,nm,col])=>{
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;c.beginPath();c.arc(x,cy,r,0,7);c.stroke();
    angs.forEach((a,k)=>{const t=a*Math.PI/180;c.strokeStyle=col;c.lineWidth=k?2:3.5;c.setLineDash(k?[4,3]:[]);c.beginPath();c.moveTo(x-Math.sin(t)*r,cy+Math.cos(t)*r);c.lineTo(x+Math.sin(t)*r,cy-Math.cos(t)*r);c.stroke();c.setLineDash([]);});
    c.fillStyle='#fff';c.textAlign='left';c.fillText(nm,x+r+10,cy+4);});
  c.textAlign='left';
  document.getElementById('blS').textContent=BL.S===null?'–':nf(Math.abs(BL.S),3);
  document.getElementById('blV').textContent=BL.S===null?'':(Math.abs(BL.S)>2.05?'au-delà de 2 : aucun modèle local ne peut le faire':Math.abs(BL.S)>1.95?'à la limite des modèles locaux':'compatible avec des variables cachées locales');
  document.getElementById('blE').textContent=BL.E?BL.E.map(e=>nf(e,2)).join('  ·  '):'–';
  ['a','a2','b','b2'].forEach(k=>{document.getElementById('blo_'+k).textContent=BL.ang[k]+'°';});}
const rng=(id,v)=>`<input type="range" id="bl_${id}" min="0" max="180" step="5" value="${v}" style="width:120px"> <b class="ui" id="blo_${id}" style="font-size:13px"></b>`;
window.SIMS.bell={html:()=>box('simBL','Simulation','Fais ton propre test de Bell',`<canvas id="blCv" aria-label="Valeur du paramètre S de Bell et axes de mesure"></canvas>
<div class="ctrls"><label>Modèle ${sel('blM',[['q','Mécanique quantique'],['l','Variables cachées locales']])}</label></div>
<div class="ctrls"><label>a ${rng('a',0)}</label><label>a′ ${rng('a2',90)}</label><label>b ${rng('b',45)}</label><label>b′ ${rng('b2',135)}</label></div>
<div class="ctrls"><button class="btn" type="button" data-bl="2000">Mesurer 4 × 2 000 paires</button><button class="btn ghost" type="button" data-bl="opt">Réglages de Bell</button><button class="btn ghost" type="button" data-bl="0">Effacer</button></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">|S|</span><br><span class="readout" id="blS">–</span></span><span style="max-width:340px"><span class="note">verdict</span><br><b id="blV" class="ui" style="font-size:14px"></b></span></div>
<p class="note" style="margin:6px 0 0">Corrélations E(a,b), E(a,b′), E(a′,b), E(a′,b′) : <span id="blE">–</span></p>
<p class="note" style="margin-top:10px">S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′). Dans le modèle local, chaque paire emporte un axe caché tiré au hasard qui fixe d'avance les deux résultats : essaie tous les réglages, |S| ne dépasse jamais 2, aux fluctuations statistiques près. En mode quantique, les réglages de Bell (0°, 90°, 45°, 135°) donnent 2√2 ≈ 2,83.</p>`),init:()=>{BL.ang={a:0,a2:90,b:45,b2:135};BL.model='q';BL.E=null;BL.S=null;BL.hist=[];blDraw();}};
document.addEventListener('input',e=>{const m=e.target.id&&e.target.id.match(/^bl_(a|a2|b|b2)$/);if(m){BL.ang[m[1]]=+e.target.value;BL.E=null;BL.S=null;blDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='blM'){BL.model=e.target.value;BL.E=null;BL.S=null;blDraw();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-bl]');if(!t||!document.getElementById('blCv'))return;const v=t.dataset.bl;
  if(v==='0'){BL.E=null;BL.S=null;BL.hist=[];blDraw();}else if(v==='opt'){BL.ang={a:0,a2:90,b:45,b2:135};['a','a2','b','b2'].forEach(k=>{document.getElementById('bl_'+k).value=BL.ang[k];});BL.E=null;BL.S=null;blDraw();}else blRun(+v);});
window.addEventListener('resize',()=>{blDraw();});
})();

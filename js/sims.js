/* Simulations légères (canvas, JavaScript pur). */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
function fit(cv,ratio){const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};}

/* --- fentes de Young, une particule à la fois --- */
window.simFentesHTML=()=>`<div class="sim" id="simF"><div class="sh"><span class="lab">Simulation</span><span class="ui" style="font-size:13px">Envoie des électrons un par un</span></div><div class="sb">
<canvas id="fCv" aria-label="Écran de détection : chaque point est un électron, l'histogramme compte les impacts"></canvas>
<div class="ctrls">
 <span class="seg" role="group" aria-label="Dispositif"><button type="button" data-fm="franges" aria-pressed="true">Sans détecteur</button><button type="button" data-fm="chemin" aria-pressed="false">Détecteur à la fente</button></span>
 <label>Écart entre fentes <input type="range" id="fA" min="1" max="5" step="0.5" value="3"></label>
</div>
<div class="ctrls">
 <button class="btn" type="button" data-f="1">1 électron</button><button class="btn ghost" type="button" data-f="100">+ 100</button><button class="btn acc" type="button" data-f="run" id="fRun">Rafale</button><button class="btn ghost" type="button" data-f="clr">Effacer</button>
 <span><span class="readout" id="fN">0</span> <span class="note">électrons détectés</span></span>
</div>
<p class="note" style="margin-top:10px">Chaque impact est tiré au hasard selon la probabilité prévue par la théorie. Avec le détecteur, on additionne les probabilités des deux chemins : les franges disparaissent. Plus les fentes sont écartées, plus les franges se resserrent.</p>
</div></div>`;
const F={hits:[],mode:'franges',a:3,run:null};
const pF=(u)=>{const env=Math.exp(-u*u/1.8);if(F.mode==='chemin')return (Math.exp(-((u-.35*F.a/3)**2)/.35)+Math.exp(-((u+.35*F.a/3)**2)/.35))*.55;return env*Math.cos(F.a*1.25*u)**2;};
function fShoot(n){for(let i=0;i<n;i++){let g=0;while(g++<400){const u=(Math.random()*2-1)*2.6;if(Math.random()<pF(u)){F.hits.push([u,Math.random()]);break;}}}if(F.hits.length>60000)F.hits=F.hits.slice(-60000);fDraw();}
function fDraw(){const cv=document.getElementById('fCv');if(!cv)return;const {c,w,h}=fit(cv,(cv.clientWidth||600)>600?.46:.72);const sh=h*.62;
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const X=u=>w/2+u/2.6*(w/2-10);
  c.fillStyle='#fff';const n=F.hits.length,rad=n>4000?0.9:n>600?1.3:2;c.globalAlpha=n>4000?.55:.9;
  for(const [u,v] of F.hits){c.beginPath();c.arc(X(u),8+v*(sh-16),rad,0,7);c.fill();}
  c.globalAlpha=1;const B=90,bins=new Array(B).fill(0);for(const [u] of F.hits){const k=Math.floor((u+2.6)/5.2*B);if(k>=0&&k<B)bins[k]++;}
  const mx=Math.max(1,...bins);c.fillStyle=css('--acc');const bw=(w-20)/B;
  for(let k=0;k<B;k++){const bh=bins[k]/mx*(h-sh-14);c.fillRect(10+k*bw,h-6-bh,bw-1,bh);}
  c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(0,sh);c.lineTo(w,sh);c.stroke();
  const el=document.getElementById('fN');if(el)el.textContent=n.toLocaleString('fr-FR');}
function fStop(){if(F.run){clearInterval(F.run);F.run=null;}const b=document.getElementById('fRun');if(b)b.textContent='Rafale';}
window.simFentesInit=()=>{F.hits=[];fStop();fShoot(400);};
document.addEventListener('click',e=>{const t=e.target.closest('[data-f],[data-fm]');if(!t||!document.getElementById('simF'))return;
  if(t.dataset.fm){F.mode=t.dataset.fm;document.querySelectorAll('[data-fm]').forEach(b=>b.setAttribute('aria-pressed',b===t?'true':'false'));F.hits=[];fDraw();return;}
  const v=t.dataset.f;if(v==='clr'){F.hits=[];fDraw();}else if(v==='run'){if(F.run)fStop();else{F.run=setInterval(()=>{if(!document.getElementById('fCv')){fStop();return;}fShoot(25);},60);t.textContent='Pause';}}else fShoot(+v);});
document.addEventListener('input',e=>{if(e.target.id==='fA'){F.a=+e.target.value;F.hits=[];fDraw();}});

/* --- paquet d'onde : position et impulsion --- */
window.simIncertHTML=()=>`<div class="sim" id="simI"><div class="sh"><span class="lab">Simulation</span><span class="ui" style="font-size:13px">Confine un électron</span></div><div class="sb">
<canvas id="iCv" aria-label="À gauche la répartition en position, à droite la répartition en impulsion"></canvas>
<div class="ctrls"><label>Largeur en position σx <input type="range" id="iS" min="0.02" max="1" step="0.01" value="0.1"></label></div>
<div class="ctrls" style="gap:18px 28px">
 <span><span class="note">σx</span><br><span class="readout" id="iX">0,10 nm</span></span>
 <span><span class="note">flou minimal sur la vitesse</span><br><span class="readout" id="iV">580 km/s</span></span>
 <span><span class="note">σx · σp, en unités de ħ</span><br><span class="readout" id="iP">0,50</span></span>
</div>
<p class="note" style="margin-top:10px">Paquet gaussien : c'est le cas où le produit atteint exactement la borne ħ/2. Tout autre forme donne un produit plus grand. Calcul : σv = ħ / (2 m σx), avec la masse de l'électron.</p>
</div></div>`;
function iDraw(){const cv=document.getElementById('iCv');if(!cv)return;const s=+document.getElementById('iS').value;const {c,w,h}=fit(cv,.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const half=w/2-12;
  const plot=(x0,sig,range,col,lbl)=>{c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(x0,h-24);c.lineTo(x0+half,h-24);c.stroke();
    c.beginPath();for(let i=0;i<=200;i++){const u=(i/200-.5)*2*range;const y=Math.exp(-u*u/(2*sig*sig));const px=x0+i/200*half,py=h-24-y*(h-60);i?c.lineTo(px,py):c.moveTo(px,py);}
    c.lineTo(x0+half,h-24);c.lineTo(x0,h-24);c.closePath();c.fillStyle=col;c.globalAlpha=.85;c.fill();c.globalAlpha=1;
    c.fillStyle='#fff';c.font='600 13px Inter, sans-serif';c.fillText(lbl,x0+4,18);};
  plot(6,s,1,css('--acc'),'Position (nm)');plot(w/2+6,0.5/s,6,css('--acc2'),'Impulsion');
  const hb=1.0546e-34,me=9.109e-31,v=hb/(2*me*s*1e-9);
  document.getElementById('iX').textContent=s.toFixed(2).replace('.',',')+' nm';
  document.getElementById('iV').textContent=v>=1000?Math.round(v/1000).toLocaleString('fr-FR')+' km/s':Math.round(v)+' m/s';
  document.getElementById('iP').textContent='0,50';}
window.simIncertInit=()=>iDraw();
document.addEventListener('input',e=>{if(e.target.id==='iS')iDraw();});
window.addEventListener('resize',()=>{fDraw();iDraw();});
window.SIMS=window.SIMS||{};window.SIMS.fentes={html:window.simFentesHTML,init:window.simFentesInit};window.SIMS.incert={html:window.simIncertHTML,init:window.simIncertInit};
})();

/* Simulation de la partie 6 : cryptographie quantique BB84. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
window.SIMS=window.SIMS||{};
const BB={eve:false,rows:[],sent:0,kept:0,err:0};
const rb=()=>Math.random()<.5?1:0;
function bbSend(k){for(let i=0;i<k;i++){const a=rb(),ab=rb(),bob=rb();let b=a,bas=ab,eb=null;
    if(BB.eve){eb=rb();if(eb!==bas){b=rb();}bas=eb;}/* Ève mesure puis renvoie dans sa base */
    let res=(bob===bas)?b:rb();const keep=ab===bob;BB.sent++;if(keep){BB.kept++;if(res!==a)BB.err++;}
    BB.rows.unshift({a,ab,bob,res,keep,eb});}
  BB.rows=BB.rows.slice(0,16);bbDraw();}
function bbDraw(){const cv=document.getElementById('bbCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.95:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const ya=h*.16,ax=w*.08,bx=w*.92,ex=w*.5;c.font='700 13px Inter, sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('Alice',ax,ya-14);c.fillText('Bob',bx,ya-14);
  c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([5,5]);c.beginPath();c.moveTo(ax+30,ya);c.lineTo(bx-30,ya);c.stroke();c.setLineDash([]);
  [ax,bx].forEach(x=>{c.fillStyle=acc;c.beginPath();c.arc(x,ya,10,0,7);c.fill();});
  if(BB.eve){c.fillStyle=acc2;c.beginPath();c.arc(ex,ya,10,0,7);c.fill();c.fillStyle=acc2;c.fillText('Ève intercepte',ex,ya-14);}
  const sym=(b,base)=>base?(b?'⤢':'⤡'):(b?'↕':'↔');
  const n=Math.min(BB.rows.length,narrow?8:16),cw=(w-110)/(narrow?8:16),y0=h*.38,rh=narrow?h*.1:h*.13;
  c.textAlign='left';c.font='600 11px Inter, sans-serif';c.fillStyle='rgba(255,255,255,.75)';['photon d\'Alice','base de Bob','résultat de Bob','gardé ?'].forEach((t,j)=>c.fillText(t,10,y0+j*rh+4));
  c.textAlign='center';
  for(let i=0;i<n;i++){const r=BB.rows[i],x=110+i*cw+cw/2;c.font='600 16px Inter, sans-serif';c.fillStyle='#fff';c.fillText(sym(r.a,r.ab),x,y0+5);c.font='600 14px Inter, sans-serif';c.fillText(r.bob?'×':'+',x,y0+rh+5);c.fillText(String(r.res),x,y0+2*rh+5);
    if(r.keep){const bad=r.res!==r.a;c.fillStyle=bad?acc2:acc;c.fillRect(x-cw*.35,y0+3*rh-10,cw*.7,18);c.fillStyle='#0B1B33';c.font='700 12px Inter, sans-serif';c.fillText(bad?(narrow?'✕':'erreur'):'ok',x,y0+3*rh+3);}
    else{c.fillStyle='rgba(255,255,255,.35)';c.font='12px Inter, sans-serif';c.fillText('—',x,y0+3*rh+4);}}
  const q=BB.kept?BB.err/BB.kept:0;
  document.getElementById('bbN').textContent=BB.sent.toLocaleString('fr-FR');document.getElementById('bbK').textContent=BB.kept.toLocaleString('fr-FR');
  document.getElementById('bbE').textContent=BB.kept?nf(q*100,1)+' %':'–';
  document.getElementById('bbV').textContent=!BB.kept?'':(q>.11?'Trop d\'erreurs : quelqu\'un écoute. On jette la clé.':'Taux d\'erreur normal : la clé peut servir.');}
window.SIMS.bb84={html:()=>box('simBB','Simulation','Échange une clé secrète',`<canvas id="bbCv" aria-label="Échange de clé BB84 entre Alice et Bob, avec ou sans espionne"></canvas>
<div class="ctrls"><label><input type="checkbox" id="bbEve"> Ajouter une espionne (Ève)</label></div>
<div class="ctrls"><button class="btn" type="button" data-bb="1">1 photon</button><button class="btn ghost" type="button" data-bb="1000">+ 1 000</button><button class="btn ghost" type="button" data-bb="0">Effacer</button></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">photons envoyés</span><br><span class="readout" id="bbN">0</span></span><span><span class="note">bits gardés</span><br><span class="readout" id="bbK">0</span></span><span><span class="note">erreurs dans la clé</span><br><span class="readout" id="bbE">–</span></span></div>
<p style="margin:8px 0 0"><b class="ui" id="bbV" style="font-size:14px"></b></p>
<p class="note" style="margin-top:10px">Bases : + pour les polarisations ↕ et ↔, × pour les diagonales. Sans espionne, les bits gardés concordent tous (ici, sans bruit). Avec Ève, qui doit deviner la base avant de renvoyer un photon, environ un bit gardé sur quatre est faux. Alice et Bob le détectent en comparant publiquement un échantillon de leur clé.</p>`),init:()=>{BB.eve=false;BB.rows=[];BB.sent=0;BB.kept=0;BB.err=0;bbDraw();}};
document.addEventListener('change',e=>{if(e.target.id==='bbEve'){BB.eve=e.target.checked;BB.rows=[];BB.sent=0;BB.kept=0;BB.err=0;bbDraw();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-bb]');if(!t||!document.getElementById('bbCv'))return;const v=+t.dataset.bb;if(v===0){BB.rows=[];BB.sent=0;BB.kept=0;BB.err=0;bbDraw();}else bbSend(v);});
window.addEventListener('resize',()=>{bbDraw();});
})();

/* Simulations de la partie 5 : décohérence. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
window.SIMS=window.SIMS||{};

/* ---------- décohérence ---------- */
const DC={p:0,hits:[]};const NB=90;
const vis=()=>Math.exp(-DC.p*0.9);
function dcShoot(k){const V=vis();for(let i=0;i<k;i++){let u;for(;;){u=(Math.random()*2-1);const env=Math.exp(-u*u*2.2),pr=env*(1+V*Math.cos(u*15))/2;if(Math.random()<pr)break;}DC.hits.push(u);}if(DC.hits.length>20000)DC.hits=DC.hits.slice(-20000);dcDraw();}
function dcDraw(){const cv=document.getElementById('dcCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?1.2:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');const V=vis();
  /* écran : points à gauche, histogramme à droite (ou en bas en étroit) */
  const sx=narrow?16:w*.05,sw=narrow?w-32:w*.5,sy=16,sh=narrow?h*.45:h-32;
  c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(sx,sy,sw,sh);
  const bins=new Array(NB).fill(0);DC.hits.forEach(u=>{const b=Math.min(NB-1,Math.floor((u+1)/2*NB));bins[b]++;});
  const shown=DC.hits.slice(-3000);c.fillStyle=acc;shown.forEach((u,i)=>{const x=sx+(u+1)/2*sw,y=sy+4+((i*7919)%997)/997*(sh-8);c.globalAlpha=.75;c.fillRect(x,y,1.6,1.6);});c.globalAlpha=1;
  const mx=Math.max(1,...bins);c.fillStyle=acc2;bins.forEach((v,i)=>{const bh=v/mx*(narrow?h*.14:sh*.3);c.fillRect(sx+i*sw/NB,sy+sh-bh,sw/NB-1,bh);});
  /* matrice densité */
  const mx0=narrow?w/2-60:w*.62,my0=narrow?h*.56:h*.22,cs=narrow?52:Math.min(80,w*.08);
  c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.textAlign='left';c.fillText('état de l’objet (matrice densité)',narrow?16:mx0,my0-12);
  const cell=(i,j,val,col)=>{const x=mx0+j*(cs+6),y=my0+i*(cs+6);c.strokeStyle='rgba(255,255,255,.35)';c.strokeRect(x,y,cs,cs);c.fillStyle=col;c.globalAlpha=.2+.8*val;const r=cs/2*Math.sqrt(val);c.beginPath();c.arc(x+cs/2,y+cs/2,Math.max(1.5,r),0,7);c.fill();c.globalAlpha=1;};
  cell(0,0,1,acc);cell(1,1,1,acc);cell(0,1,V,acc2);cell(1,0,V,acc2);
  c.fillStyle='rgba(255,255,255,.75)';c.font='11px Inter, sans-serif';const tx=narrow?16:mx0;c.fillText('diagonale : chemin A, chemin B',tx,my0+2*cs+(narrow?22:30));c.fillText('hors diagonale : la superposition',tx,my0+2*cs+(narrow?38:46));
  document.getElementById('dcV').textContent=nf(V*100,0)+' %';document.getElementById('dcN').textContent=DC.hits.length.toLocaleString('fr-FR');document.getElementById('dcP').textContent=nf(DC.p,1);}
window.SIMS.decoh={html:()=>box('simDC','Simulation','Laisse entrer le gaz',`<canvas id="dcCv" aria-label="Franges d'interférence et matrice densité selon la pression du gaz"></canvas>
<div class="ctrls"><label>Pression du gaz (unité arbitraire) <input type="range" id="dcR" min="0" max="5" step="0.1" value="0"></label><span class="readout" id="dcP" style="font-size:22px">0</span></div>
<div class="ctrls"><button class="btn" type="button" data-dc="1">1 molécule</button><button class="btn ghost" type="button" data-dc="2000">+ 2 000</button><button class="btn ghost" type="button" data-dc="0">Effacer</button></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">molécules détectées</span><br><span class="readout" id="dcN">0</span></span><span><span class="note">contraste des franges</span><br><span class="readout" id="dcV"></span></span></div>
<p class="note" style="margin-top:10px">Chaque collision avec le gaz emporte une trace du chemin suivi. Le contraste décroît exponentiellement avec la pression, comme dans l'expérience de Vienne (2003). Dans la matrice densité, les cases hors diagonale, qui portent la superposition, s'éteignent ; la diagonale reste. L'objet se comporte alors comme s'il était passé par A ou par B, sans que la théorie dise lequel.</p>`),init:()=>{DC.p=0;DC.hits=[];dcShoot(1500);}};
document.addEventListener('input',e=>{if(e.target.id==='dcR'){DC.p=+e.target.value;DC.hits=[];dcDraw();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-dc]');if(!t||!document.getElementById('dcCv'))return;const v=+t.dataset.dc;if(v===0){DC.hits=[];dcDraw();}else dcShoot(v);});
window.addEventListener('resize',()=>{dcDraw();});

/* ---------- une mesure, cinq récits ---------- */
const IP={mode:'cop',n:0,up:0,last:null,pos:null};
const IPTXT={cop:["Copenhague","Avant la mesure, ψ donne 50 % à chaque résultat. La mesure la réduit d'un coup à l'état observé. La théorie ne dit pas ce qui se passe « pendant » : elle prédit des résultats."],
 eve:["Everett","Rien n'est réduit. Les deux résultats se réalisent, chacun dans une branche où une copie de l'observatrice voit l'un d'eux. Le compteur suit la branche où « vous » vous trouvez."],
 bohm:["Bohm","La particule avait une position cachée, tirée au hasard selon |ψ|² (le point blanc). L'onde la guide vers l'un des deux faisceaux : le résultat était déterminé depuis le début."],
 grw:["Effondrement objectif (GRW)","Une particule isolée subit une localisation spontanée en moyenne une fois en quelques centaines de millions d'années. Mais l'aiguille de l'appareil en contient environ 10²³ : sa superposition s'effondre en moins d'une microseconde."],
 qb:["QBism","ψ n'est pas un objet du monde : c'est le pari de l'agente sur ce qu'elle va vivre. Elle parie 50/50 ; après l'expérience, elle met à jour ses croyances. Rien ne « s'effondre » ailleurs que dans son carnet de paris."]};
function ipMeasure(k){for(let i=0;i<k;i++){const pos=(Math.random()<.5?-1:1)*(Math.abs(Math.sqrt(-2*Math.log(Math.random()||1e-9))*Math.cos(6.283*Math.random()))*.25+.6);const r=pos>0?1:0;IP.n++;IP.up+=r;IP.last=r;IP.pos=pos;}ipDraw();}
function ipDraw(){const cv=document.getElementById('ipCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.38);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');const L=IP.last;
  const sx=w*.12,cy=h*.5,ex=w*.55;c.fillStyle=acc2;c.beginPath();c.arc(sx,cy,8,0,7);c.fill();
  c.fillStyle='#C9D2DE';c.fillRect(w*.24,cy-28,w*.06,56);c.font='600 11px Inter, sans-serif';c.textAlign='center';c.fillText('aimant',w*.27,cy+44);
  const beam=(s,al,col,wd)=>{c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=wd;c.beginPath();c.moveTo(sx+10,cy);c.lineTo(w*.3,cy);c.quadraticCurveTo(w*.42,cy,ex,cy+s*h*.28);c.stroke();c.globalAlpha=1;};
  const m=IP.mode;
  if(L===null){beam(-1,.8,acc,3);beam(1,.8,acc,3);}
  else if(m==='cop'||m==='grw'||m==='qb'){beam(-1,L?1:.15,acc,L?4:2);beam(1,L?.15:1,acc2,L?2:4);}
  else if(m==='eve'){beam(-1,1,acc,4);beam(1,1,acc2,4);}
  else if(m==='bohm'){beam(-1,.45,acc,3);beam(1,.45,acc2,3);const s=L?-1:1;c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();c.moveTo(sx+10,cy+IP.pos*6*-1);c.lineTo(w*.3,cy-IP.pos*6);c.quadraticCurveTo(w*.42,cy-IP.pos*6,ex,cy+s*h*.28);c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.beginPath();c.arc(sx+18,cy-IP.pos*6,4,0,7);c.fill();}
  /* détecteurs / observatrices */
  const obs=(y,col,txt,al)=>{c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.arc(ex+30,y-14,7,0,7);c.fill();c.fillRect(ex+22,y-6,16,16);c.font='700 13px Inter, sans-serif';c.textAlign='left';c.fillText(txt,ex+48,y+4);c.globalAlpha=1;};
  const yu=cy-h*.28,yd=cy+h*.28;
  if(L===null){obs(yu,acc,'↑ ?',.5);obs(yd,acc2,'↓ ?',.5);}
  else if(m==='eve'){obs(yu,acc,'voit ↑',1);obs(yd,acc2,'voit ↓',1);c.fillStyle='rgba(255,255,255,.8)';c.font='12px Inter, sans-serif';c.fillText('vous êtes ici →',ex-90,(L?yu:yd)+4);}
  else if(m==='qb'){obs(L?yu:yd,L?acc:acc2,'son expérience : '+(L?'↑':'↓'),1);}
  else obs(L?yu:yd,L?acc:acc2,'résultat '+(L?'↑':'↓'),1);
  if(m==='qb'){const bx=narrow?w*.62:w*.82,by=narrow?h*.08:h*.2;c.fillStyle='rgba(255,255,255,.85)';c.font='600 11px Inter, sans-serif';c.textAlign='left';c.fillText('paris de l’agente',bx,by);const pu=L===null?.5:L,pd=1-pu;[[pu,acc,'↑'],[pd,acc2,'↓']].forEach(([v,col,t],i)=>{c.fillStyle=col;c.fillRect(bx+i*34,by+70-60*v,24,60*v);c.fillStyle='#fff';c.fillText(t,bx+i*34+8,by+86);});}
  if(m==='grw'){const bx=narrow?w*.06:w*.8,by=narrow?h*.86:h*.16;c.fillStyle='rgba(255,255,255,.85)';c.font='600 11px Inter, sans-serif';c.textAlign='left';c.fillText('1 particule : ~3 × 10⁸ ans',bx,by);c.fillText('aiguille (10²³) : < 1 µs',bx,by+16);}
  document.getElementById('ipT').textContent=IPTXT[m][1];document.getElementById('ipH').textContent=IPTXT[m][0];
  document.getElementById('ipN').textContent=IP.n.toLocaleString('fr-FR');document.getElementById('ipU').textContent=IP.n?nf(100*IP.up/IP.n,1)+' %':'–';}
window.SIMS.interp={html:()=>box('simIP','Simulation','Une mesure, cinq récits',`<canvas id="ipCv" aria-label="Une mesure de spin racontée par cinq interprétations"></canvas>
<div class="ctrls" role="group" aria-label="Interprétation">${Object.keys(IPTXT).map((k,i)=>`<button class="btn ${i?'ghost':''}" type="button" data-ipm="${k}">${IPTXT[k][0].split(' (')[0]}</button>`).join('')}</div>
<div class="ctrls"><button class="btn" type="button" data-ip="1">Mesurer un spin</button><button class="btn ghost" type="button" data-ip="1000">+ 1 000</button><button class="btn ghost" type="button" data-ip="0">Effacer</button></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">mesures</span><br><span class="readout" id="ipN">0</span></span><span><span class="note">résultats ↑</span><br><span class="readout" id="ipU">–</span></span></div>
<p style="margin:10px 0 4px"><b class="lab" id="ipH"></b></p><p class="note" id="ipT" style="margin-top:0"></p>
<p class="note" style="margin-top:10px">Change d'interprétation : le récit change, les statistiques jamais. C'est toute la difficulté du choix.</p>`),init:()=>{IP.mode='cop';IP.n=0;IP.up=0;IP.last=null;ipDraw();}};
document.addEventListener('click',e=>{const m=e.target.closest('[data-ipm]');if(m&&document.getElementById('ipCv')){IP.mode=m.dataset.ipm;document.querySelectorAll('[data-ipm]').forEach(b=>b.classList.toggle('ghost',b!==m));ipDraw();return;}
  const t=e.target.closest('[data-ip]');if(!t||!document.getElementById('ipCv'))return;const v=+t.dataset.ip;if(v===0){IP.n=0;IP.up=0;IP.last=null;ipDraw();}else ipMeasure(v);});
window.addEventListener('resize',()=>{ipDraw();});
})();

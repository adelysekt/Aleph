/* Simulations du module Mathématiques. Préfixes d'identifiants : mb, mq, mc, md, mt, ms, mg, me, mu, mn, mk, mw. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- 1.1 : un nombre dans plusieurs bases ---------- */
const MB={n:2027,b:7};
const digits=(n,b)=>{if(n===0)return [0];const d=[];while(n>0){d.unshift(n%b);n=Math.floor(n/b);}return d;};
const roman=n=>{if(n>3999)return null;const T=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,l] of T)while(n>=v){s+=l;n-=v;}return s;};
const sup=k=>String(k).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const expand=(d,b)=>d.map((x,i)=>{const p=d.length-1-i;return x+(p===0?'':' × '+b+(p>1?sup(p):''));}).join(' + ');
const sym='0123456789ABCDEFGHIJ';
const mayaSvg=d=>d.map(v=>{const bars=Math.floor(v/5),dots=v%5;let s=`<svg width="44" height="40" viewBox="0 0 44 40" style="display:block;margin:2px 0"><rect x="1" y="1" width="42" height="38" rx="5" fill="none" stroke="currentColor" opacity=".35"/>`;
  if(v===0)s+=`<ellipse cx="22" cy="20" rx="12" ry="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 20 q8 -6 16 0" fill="none" stroke="currentColor"/>`;
  for(let j=0;j<dots;j++)s+=`<circle cx="${22-(dots-1)*4.5+j*9}" cy="9" r="3" fill="currentColor"/>`;for(let j=0;j<bars;j++)s+=`<rect x="7" y="${16+j*7}" width="30" height="4.5" fill="currentColor"/>`;return s+'</svg>';}).join('');
const babSvg=d=>d.map(v=>{const t=Math.floor(v/10),u=v%10;let s=`<svg width="${Math.max(24,t*9+Math.min(u,5)*8+12)}" height="34" viewBox="0 0 ${Math.max(24,t*9+Math.min(u,5)*8+12)} 34" style="display:inline-block;vertical-align:middle;margin-right:10px">`;let x=4;
  if(v===0)s+=`<text x="4" y="22" font-size="13" fill="currentColor" opacity=".6">vide</text>`;
  for(let i=0;i<t;i++){s+=`<path d="M${x+7} 6 L${x} 16 L${x+7} 26" fill="none" stroke="currentColor" stroke-width="2"/>`;x+=9;}x+=3;
  for(let i=0;i<u;i++){const r=i<5?0:1,c=i<5?i:i-5,yy=u>5?(r?18:3):6,hh=u>5?12:20;s+=`<path d="M${x+c*8} ${yy} L${x+c*8+7} ${yy} L${x+c*8+3.5} ${yy+5}Z" fill="currentColor"/><line x1="${x+c*8+3.5}" y1="${yy+4}" x2="${x+c*8+3.5}" y2="${yy+hh}" stroke="currentColor" stroke-width="1.6"/>`;}
  return s+'</svg>';}).join('<span style="opacity:.5;margin-right:10px">|</span>');
function mbUpd(){const n=MB.n,b=MB.b;
  const d10=digits(n,10),d2=digits(n,2),d60=digits(n,60),d20=digits(n,20),db=digits(n,b);
  const eg=[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10];
  const rows=[
   ['Base 10, position (Inde)',`<b style="font-size:20px">${d10.join('')}</b>`,expand(d10,10)],
   ['Base 2, position (ordinateurs)',`<b style="font-family:ui-monospace,monospace;font-size:16px;word-break:break-all">${d2.join('')}</b>`,`${d2.length} chiffres binaires`],
   ['Base 60, position (Babylone)',`<span style="color:var(--ink)">${babSvg(d60)}</span>`,d60.join(' ; ')+' → '+expand(d60,60)],
   ['Base 20, position (Mayas)',`<span style="display:flex;gap:6px;color:var(--ink)">${mayaSvg(d20)}</span>`,d20.join(' | ')+' → '+expand(d20,20)+' (les Mayas écrivent de haut en bas)'],
   ['Égypte, base 10 additive',`<b>${eg[0]?eg[0]+' lotus ':''}${eg[1]?eg[1]+' corde'+(eg[1]>1?'s':'')+' ':''}${eg[2]?eg[2]+' anse'+(eg[2]>1?'s':'')+' ':''}${eg[3]?eg[3]+' trait'+(eg[3]>1?'s':''):''}</b>`,`${eg.reduce((a,c)=>a+c,0)} signes à graver ; l'ordre ne change rien à la valeur`],
   ['Rome, additive et soustractive',`<b style="font-family:Georgia,serif;font-size:18px;letter-spacing:1px">${roman(n)||'—'}</b>`,roman(n)?`${roman(n).length} lettres`:"Au-delà de 3 999, il faut des signes spéciaux (barres)"],
   [`Base ${b} (ton choix)`,`<b style="font-size:18px">${db.map(x=>sym[x]).join('')}</b>`,expand(db,b)]
  ];
  document.getElementById('mbT').innerHTML=rows.map(r=>`<div style="padding:10px 0;border-top:1px solid var(--line)"><div class="note" style="margin-bottom:4px">${r[0]}</div><div>${r[1]}</div><div class="note" style="margin-top:4px">${r[2]}</div></div>`).join('');
  document.getElementById('mbNv').textContent=n.toLocaleString('fr-FR');document.getElementById('mbBv').textContent=b;}
window.SIMS.bases={html:()=>box('simMB','Simulation','Écris un nombre dans six systèmes',`
<div class="ctrls"><label>Nombre <input type="range" id="mbR" min="1" max="9999" step="1" value="2027"></label><label>ou tape-le <input type="number" id="mbI" min="1" max="99999" value="2027" style="width:110px;min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px"></label><label>Base libre <input type="range" id="mbB" min="2" max="20" step="1" value="7"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">nombre</span><br><span class="readout" id="mbNv"></span></span><span><span class="note">base libre</span><br><span class="readout" id="mbBv"></span></span></div>
<div id="mbT" style="margin-top:6px"></div>
<p class="note" style="margin-top:10px">Lotus = 1 000, corde enroulée = 100, anse = 10, trait = 1. Dans un système à valeur de position, il suffit d'un petit nombre de chiffres et d'un zéro ; dans un système additif, le nombre de signes grandit avec la valeur. En base 60, les Babyloniens n'avaient longtemps aucun signe pour une place vide : essaie 3 601 (1 ; 0 ; 1).</p>`),init:()=>{MB.n=2027;MB.b=7;mbUpd();}};
document.addEventListener('input',e=>{const t=e.target;if(t.id==='mbR'){MB.n=+t.value;const i=document.getElementById('mbI');if(i)i.value=MB.n;mbUpd();}
  if(t.id==='mbI'){const v=Math.max(1,Math.min(99999,Math.round(+t.value||1)));MB.n=v;const r=document.getElementById('mbR');if(r)r.value=Math.min(9999,v);mbUpd();}
  if(t.id==='mbB'){MB.b=+t.value;mbUpd();}});

/* ---------- 1.2 : soustractions successives (anthyphérèse) ---------- */
/* On retire du rectangle le plus grand carré possible, autant de fois que possible, puis on recommence
   avec le rectangle restant. Si les côtés ont une commune mesure, le procédé s'arrête ; sinon il ne s'arrête jamais. */
const MQ={k:'21:13',n:6};
const RAT={'21:13':[21,13,true],'17:12':[17,12,true],'8:3':[8,3,true],'r2':[Math.SQRT2,1,false],'phi':[(1+Math.sqrt(5))/2,1,false]};
function mqRun(){const [A,B,ex]=RAT[MQ.k];let w=A,h=B,x=0,y=0;const sq=[],qs=[];let done=false;
  for(let s=0;s<MQ.n;s++){const big=Math.max(w,h),sm=Math.min(w,h);if(sm<=(ex?0:1e-9)){done=true;break;}let q=Math.floor(big/sm+(ex?0:1e-12));if(ex)q=Math.floor(big/sm);
    for(let i=0;i<q;i++){if(w>=h){sq.push([x,y,h,s]);x+=h;}else{sq.push([x,y,w,s]);y+=w;}}
    if(w>=h)w-=q*h;else h-=q*w;qs.push(q);if(ex&&(w===0||h===0)){done=true;break;}}
  return {A,B,ex,sq,qs,done,rest:[x,y,w,h]};}
function mqDraw(){const cv=document.getElementById('mqCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.78:.5);const R=mqRun();
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const pad=16,k=Math.min((w-2*pad)/R.A,(h-2*pad)/R.B),ox=(w-R.A*k)/2,oy=(h-R.B*k)/2;
  const cols=[css('--acc'),css('--acc2'),'#7FB2FF','#9BE3B0','#FFD36B','#C9A6FF','#FF9E8A','#8FE3E8','#F5B3D0','#D6E68A'];
  R.sq.forEach(([x,y,s,st])=>{c.fillStyle=cols[st%cols.length];c.globalAlpha=.5;c.fillRect(ox+x*k,oy+y*k,s*k,s*k);c.globalAlpha=1;c.strokeStyle='#fff';c.lineWidth=1;c.strokeRect(ox+x*k,oy+y*k,s*k,s*k);});
  c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(ox,oy,R.A*k,R.B*k);
  const [rx,ry,rw,rh]=R.rest;if(rw>0&&rh>0){c.setLineDash([4,4]);c.strokeStyle=css('--acc2');c.strokeRect(ox+rx*k,oy+ry*k,rw*k,rh*k);c.setLineDash([]);}
  c.fillStyle='rgba(255,255,255,.85)';c.font='12px Inter, sans-serif';c.textAlign='left';c.fillText(R.done?'le procédé s\'arrête':'reste en pointillés',ox,oy-4>12?oy-4:12);
  document.getElementById('mqQ').textContent='['+R.qs.join(', ')+(R.done?']':', …]');
  const sm=R.sq.length?R.sq[R.sq.length-1][2]:R.B;
  document.getElementById('mqN').textContent=R.ex?(R.done?`Le procédé s'arrête au bout de ${R.qs.length} étapes. Le dernier carré a pour côté ${sm} : c'est la plus grande commune mesure des deux côtés (leur PGCD). Ici ${R.A} et ${R.B} sont des multiples entiers de cette unité.`:`Pas encore fini : augmente le nombre d'étapes. Avec des côtés entiers, le procédé s'arrête toujours.`):(MQ.k==='r2'?`Pour un rectangle de côtés √2 et 1, le motif se répète sans fin : 1, puis toujours 2. Le rectangle restant a toujours la même forme, en plus petit. Il n'existe donc aucune commune mesure : c'est une preuve géométrique de l'incommensurabilité.`:`Pour le nombre d'or, chaque étape ne retire qu'un carré : la suite de quotients est 1, 1, 1, … sans fin. Le nombre d'or est le plus « lent » de tous les irrationnels à approcher par des fractions.`);
  document.getElementById('mqSv').textContent=MQ.n;}
window.SIMS.anthyph={html:()=>box('simMQ','Simulation','Cherche une commune mesure',`<canvas id="mqCv" aria-label="Découpage d'un rectangle en carrés successifs"></canvas>
<div class="ctrls"><label>Rectangle ${sel('mqK',[['21:13','21 × 13'],['17:12','17 × 12 (proche de √2)'],['8:3','8 × 3'],['r2','√2 × 1'],['phi','nombre d\'or × 1']])}</label><label>Étapes <input type="range" id="mqR" min="1" max="10" step="1" value="6"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">étapes</span><br><span class="readout" id="mqSv"></span></span><span><span class="note">carrés retirés à chaque étape</span><br><span class="readout" id="mqQ"></span></span></div>
<p class="note" style="margin-top:8px" id="mqN"></p>
<p class="note" style="margin-top:10px">C'est l'algorithme d'Euclide (Éléments VII, 1-2 pour les nombres, X, 2 pour les grandeurs), que les Grecs appelaient anthyphérèse. La suite des quotients est le développement en fraction continue du rapport des côtés. Certains historiens pensent que l'incommensurable a d'abord été découvert ainsi, plutôt que par l'argument du pair et de l'impair.</p>`),init:()=>{MQ.k='21:13';MQ.n=6;mqDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='mqR'){MQ.n=+e.target.value;mqDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='mqK'){MQ.k=e.target.value;mqDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('mqCv'))mqDraw();});

/* ---------- 1.3 : multiplier, c'est tourner et étirer ---------- */
/* Puissances successives d'un complexe w = r (cos θ + i sin θ) : chaque multiplication ajoute l'angle θ et multiplie la longueur par r. */
const MC={r:1,t:90,n:8};
function mcDraw(){const cv=document.getElementById('mcCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.95:.55);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const cx=w/2,cy=h/2;
  const pts=[];let re=1,im=0;const a=MC.t*Math.PI/180,wr=MC.r*Math.cos(a),wi=MC.r*Math.sin(a);for(let k=0;k<=MC.n;k++){pts.push([re,im]);const nr=re*wr-im*wi,ni=re*wi+im*wr;re=nr;im=ni;}
  const M=Math.max(1.6,...pts.map(p=>Math.hypot(p[0],p[1])))*1.12,u=Math.min(w,h)/2/M;
  c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;c.beginPath();c.moveTo(0,cy);c.lineTo(w,cy);c.moveTo(cx,0);c.lineTo(cx,h);c.stroke();
  c.setLineDash([3,4]);c.beginPath();c.arc(cx,cy,u,0,7);c.stroke();c.setLineDash([]);
  c.fillStyle='rgba(255,255,255,.7)';c.font='12px Inter, sans-serif';c.fillText('1',cx+u+4,cy-6);c.fillText('i',cx+5,cy-u-4);c.fillText('−1',cx-u-18,cy-6);
  c.strokeStyle=css('--acc');c.lineWidth=1.6;c.beginPath();pts.forEach((p,k)=>{const x=cx+p[0]*u,y=cy-p[1]*u;k?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
  pts.forEach((p,k)=>{const x=cx+p[0]*u,y=cy-p[1]*u;c.fillStyle=k===1?css('--acc2'):css('--acc');c.beginPath();c.arc(x,y,k===1?7:5,0,7);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.fillText('w'+sup(k),x+8,y+14);});
  const f=x=>(Math.abs(x)<5e-4?0:x).toLocaleString('fr-FR',{maximumFractionDigits:2});
  document.getElementById('mcW').textContent=f(wr)+(wi< -5e-4?' − ':' + ')+f(Math.abs(wi))+' i';document.getElementById('mcRv').textContent=MC.r.toLocaleString('fr-FR',{maximumFractionDigits:2});document.getElementById('mcTv').textContent=MC.t+'°';
  const last=pts[pts.length-1];document.getElementById('mcL').textContent=f(last[0])+(last[1]< -5e-4?' − ':' + ')+f(Math.abs(last[1]))+' i';
  document.getElementById('mcN').textContent=MC.r===1&&MC.t===90?"w = i : chaque multiplication fait tourner d'un quart de tour. Après deux tours, on est sur −1 ; après quatre, revenu à 1.":(MC.r===1?"Avec une longueur 1, les puissances restent sur le cercle : multiplier ne fait que tourner.":(MC.r>1?"Avec une longueur supérieure à 1, les puissances s'éloignent en spirale.":"Avec une longueur inférieure à 1, les puissances s'enroulent vers l'origine."));}
window.SIMS.complexes={html:()=>box('simMC','Simulation','Multiplie un nombre complexe par lui-même',`<canvas id="mcCv" aria-label="Puissances successives d'un nombre complexe dans le plan"></canvas>
<div class="ctrls"><label>Longueur de w <input type="range" id="mcR" min="0.7" max="1.3" step="0.02" value="1"></label><label>Angle de w <input type="range" id="mcT" min="0" max="180" step="5" value="90"></label><label>Puissances <input type="range" id="mcK" min="1" max="16" step="1" value="8"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">w</span><br><span class="readout" id="mcW"></span></span><span><span class="note">longueur</span><br><span class="readout" id="mcRv"></span></span><span><span class="note">angle</span><br><span class="readout" id="mcTv"></span></span><span><span class="note">dernière puissance</span><br><span class="readout" id="mcL"></span></span></div>
<p class="note" style="margin-top:8px" id="mcN"></p>
<p class="note" style="margin-top:10px">Multiplier deux complexes revient à multiplier leurs longueurs et à additionner leurs angles. C'est cette propriété qui rend les complexes si commodes pour décrire les rotations et les ondes, de l'électricité à la mécanique quantique.</p>`),init:()=>{MC.r=1;MC.t=90;MC.n=8;mcDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='mcR'){MC.r=+e.target.value;mcDraw();}if(id==='mcT'){MC.t=+e.target.value;mcDraw();}if(id==='mcK'){MC.n=+e.target.value;mcDraw();}});

/* ---------- 2.1 : de la sécante à la tangente ---------- */
const MD={f:'sq',a:1,lh:0};
const FN={sq:{f:x=>x*x,d:x=>2*x,t:'x²',dt:'2x',x0:-2,x1:2.5},sin:{f:Math.sin,d:Math.cos,t:'sin x',dt:'cos x',x0:-3.2,x1:3.2},cub:{f:x=>x*x*x-3*x,d:x=>3*x*x-3,t:'x³ − 3x',dt:'3x² − 3',x0:-2.4,x1:2.4},exp:{f:Math.exp,d:Math.exp,t:'eˣ',dt:'eˣ',x0:-2.5,x1:1.8}};
function mdDraw(){const cv=document.getElementById('mdCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.5);const F=FN[MD.f],hh=Math.pow(10,MD.lh);
  let lo=1e9,hi=-1e9;for(let x=F.x0;x<=F.x1;x+=.02){const y=F.f(x);lo=Math.min(lo,y);hi=Math.max(hi,y);}const pad=(hi-lo)*.12;lo-=pad;hi+=pad;
  const X=x=>(x-F.x0)/(F.x1-F.x0)*w,Y=y=>h-(y-lo)/(hi-lo)*h;c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();if(lo<0&&hi>0){c.moveTo(0,Y(0));c.lineTo(w,Y(0));}if(F.x0<0&&F.x1>0){c.moveTo(X(0),0);c.lineTo(X(0),h);}c.stroke();
  c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();for(let x=F.x0;x<=F.x1;x+=.01){const p=[X(x),Y(F.f(x))];x===F.x0?c.moveTo(...p):c.lineTo(...p);}c.stroke();
  const a=MD.a,fa=F.f(a),s=(F.f(a+hh)-fa)/hh,d=F.d(a);
  const line=(m,col,wd)=>{c.strokeStyle=col;c.lineWidth=wd;c.beginPath();c.moveTo(X(F.x0),Y(fa+m*(F.x0-a)));c.lineTo(X(F.x1),Y(fa+m*(F.x1-a)));c.stroke();};
  line(d,css('--acc2'),2.4);line(s,css('--acc'),1.6);c.lineWidth=1;
  c.fillStyle=css('--acc2');c.beginPath();c.arc(X(a),Y(fa),6,0,7);c.fill();c.fillStyle=css('--acc');c.beginPath();c.arc(X(a+hh),Y(F.f(a+hh)),5,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.font='12px Inter, sans-serif';c.fillText('f(x) = '+F.t,10,18);
  const nf2=(x,dg)=>x.toLocaleString('fr-FR',{maximumFractionDigits:dg,minimumFractionDigits:dg});
  document.getElementById('mdHv').textContent=hh<.01?nf2(hh,4):nf2(hh,2);document.getElementById('mdAv').textContent=nf2(a,2);
  document.getElementById('mdS').textContent=nf2(s,5);document.getElementById('mdD').textContent=nf2(d,5);document.getElementById('mdE').textContent=Math.abs(s-d).toExponential(1).replace('.',',');
  document.getElementById('mdN').textContent=`Dérivée de ${F.t} : ${F.dt}. La pente de la sécante (rose) s'approche de celle de la tangente (jaune) à mesure que h diminue ; l'écart est à peu près proportionnel à h.`;}
window.SIMS.derivee={html:()=>box('simMD','Simulation','Fais tendre h vers zéro',`<canvas id="mdCv" aria-label="Sécante et tangente à une courbe"></canvas>
<div class="ctrls"><label>Fonction ${sel('mdF',[['sq','x²'],['sin','sin x'],['cub','x³ − 3x'],['exp','eˣ']])}</label><label>Point a <input type="range" id="mdA" min="-1.8" max="1.6" step="0.05" value="1"></label><label>Écart h <input type="range" id="mdH" min="-3" max="0" step="0.05" value="0"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">a</span><br><span class="readout" id="mdAv"></span></span><span><span class="note">h</span><br><span class="readout" id="mdHv"></span></span><span><span class="note">pente de la sécante</span><br><span class="readout" id="mdS"></span></span><span><span class="note">dérivée exacte</span><br><span class="readout" id="mdD"></span></span><span><span class="note">écart</span><br><span class="readout" id="mdE"></span></span></div>
<p class="note" style="margin-top:8px" id="mdN"></p>
<p class="note" style="margin-top:10px">Le curseur h suit une échelle logarithmique, de 1 à 0,001. On ne pose jamais h = 0, qui donnerait 0/0 : la dérivée est la valeur dont la pente s'approche, c'est-à-dire une limite. C'est exactement la réponse de Cauchy et Weierstrass à l'objection de Berkeley.</p>`),init:()=>{MD.f='sq';MD.a=1;MD.lh=0;mdDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='mdA'){MD.a=+e.target.value;mdDraw();}if(id==='mdH'){MD.lh=+e.target.value;mdDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='mdF'){MD.f=e.target.value;mdDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('mcCv'))mcDraw();if(document.getElementById('mdCv'))mdDraw();});


/* ---------- 2.2 : la somme des angles d'un triangle selon la courbure ---------- */
/* Triangle équilatéral de côté a sur une surface de courbure constante K.
   K > 0 (sphère de rayon 1/√K) : cos A = (cos(a√K) − cos²(a√K)) / sin²(a√K)
   K < 0 (hyperbolique) : cos A = (cosh²(a√−K) − cosh(a√−K)) / sinh²(a√−K)
   Aire = (3A − π) / K (formule de Gauss-Bonnet). */
const MT={k:0.5,a:1};
const triAngle=(K,a)=>{if(Math.abs(K)<1e-6)return Math.PI/3;if(K>0){const x=a*Math.sqrt(K),c=Math.cos(x),s=Math.sin(x);return Math.acos(Math.max(-1,Math.min(1,(c-c*c)/(s*s))));}const x=a*Math.sqrt(-K),c=Math.cosh(x),s=Math.sinh(x);return Math.acos(Math.max(-1,Math.min(1,(c*c-c)/(s*s))));};
function mtDraw(){const cv=document.getElementById('mtCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.46);
  const K=MT.k,a=MT.a,A=triAngle(K,a),sum=3*A*180/Math.PI;c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const cx=w/2,cy=h*.56,L=Math.min(w*.32,h*.42)*(.55+a*.25);const P=[0,1,2].map(i=>{const t=-Math.PI/2+i*2*Math.PI/3;return [cx+L*Math.cos(t),cy+L*Math.sin(t)];});
  const exc=(sum-180)/180;const bulge=Math.max(-.45,Math.min(.45,exc*1.1))*L*.55;
  c.fillStyle=K>0?'rgba(255,211,107,.18)':(K<0?'rgba(255,122,198,.18)':'rgba(255,255,255,.1)');c.strokeStyle='#fff';c.lineWidth=2.4;c.beginPath();c.moveTo(...P[0]);
  for(let i=0;i<3;i++){const p=P[i],q=P[(i+1)%3],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=mx-cx,dy=my-cy,dl=Math.hypot(dx,dy);c.quadraticCurveTo(mx+dx/dl*bulge*2,my+dy/dl*bulge*2,q[0],q[1]);}
  c.fill();c.stroke();
  c.fillStyle=css('--acc2');P.forEach(p=>{c.beginPath();c.arc(p[0],p[1],5,0,7);c.fill();});
  c.fillStyle='rgba(255,255,255,.9)';c.font='13px Inter, sans-serif';c.textAlign='center';P.forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,dl=Math.hypot(dx,dy);c.fillText(nfx(A*180/Math.PI,1)+'°',p[0]+dx/dl*24,p[1]+dy/dl*24+4);});
  c.textAlign='left';c.fillText(K>0?'surface sphérique':(K<0?'surface hyperbolique':'plan euclidien'),10,18);
  document.getElementById('mtKv').textContent=nfx(K,2);document.getElementById('mtAv').textContent=nfx(a,2);document.getElementById('mtSv').textContent=nfx(sum,1)+'°';
  document.getElementById('mtEv').textContent=(sum>=180?'+':'−')+nfx(Math.abs(sum-180),1)+'°';
  document.getElementById('mtN').textContent=Math.abs(K)<1e-6?"Courbure nulle : la somme vaut exactement 180°, quelle que soit la taille du triangle.":(K>0?`Sur une sphère, la somme dépasse 180°. L'excès est égal à la courbure multipliée par l'aire : agrandis le triangle pour le voir grandir.`:`Sur une surface hyperbolique, la somme est inférieure à 180°. Plus le triangle est grand, plus le défaut est fort ; il ne peut jamais dépasser 180°.`);}
const nfx=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
window.SIMS.triangles={html:()=>box('simMT','Simulation','Change la courbure de l\'espace',`<canvas id="mtCv" aria-label="Triangle équilatéral sur une surface courbe"></canvas>
<div class="ctrls"><label>Courbure K <input type="range" id="mtK" min="-1" max="1" step="0.05" value="0.5"></label><label>Côté du triangle <input type="range" id="mtA" min="0.1" max="2.5" step="0.05" value="1"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">courbure</span><br><span class="readout" id="mtKv"></span></span><span><span class="note">côté</span><br><span class="readout" id="mtAv"></span></span><span><span class="note">somme des angles</span><br><span class="readout" id="mtSv"></span></span><span><span class="note">écart à 180°</span><br><span class="readout" id="mtEv"></span></span></div>
<p class="note" style="margin-top:8px" id="mtN"></p>
<p class="note" style="margin-top:10px">Triangle équilatéral dont les côtés sont des géodésiques. Les angles sont calculés exactement par la trigonométrie sphérique ou hyperbolique ; le dessin courbe les côtés pour suggérer l'écart. Avec un petit triangle, la somme reste proche de 180° quelle que soit la courbure : c'est pourquoi la géométrie d'Euclide marche si bien à notre échelle.</p>`),init:()=>{MT.k=.5;MT.a=1;mtDraw();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='mtK'){MT.k=+e.target.value;if(MT.k>0&&MT.a*Math.sqrt(MT.k)>2.05){MT.a=2.05/Math.sqrt(MT.k);const r=document.getElementById('mtA');if(r)r.value=MT.a;}mtDraw();}if(id==='mtA'){MT.a=+e.target.value;if(MT.k>0&&MT.a*Math.sqrt(MT.k)>2.05){MT.a=2.05/Math.sqrt(MT.k);e.target.value=MT.a;}mtDraw();}});

/* ---------- 2.3 : composer des symétries du carré ---------- */
/* État = (k, f) : k quarts de tour, f = 1 si retourné. Élément noté r^k s^f.
   Composer : appliquer s après r^k s^f donne r^(−k) s^(1−f) ; appliquer r donne r^(k+1) s^f (rotation appliquée en dernier). */
const MS={k:0,f:0,hist:[]};
const msName=(k,f)=>{const r=['','r','r²','r³'][((k%4)+4)%4];return (r+(f?'s':''))||'e';};
function msApply(op){if(op==='r'){MS.k=(MS.k+1)%4;}else{MS.k=(4-MS.k)%4;MS.f=1-MS.f;}MS.hist.push(op);if(MS.hist.length>12)MS.hist.shift();msUpd();}
function msUpd(){const el=document.getElementById('msG');if(!el)return;const tr=`rotate(${-90*MS.k}) ${MS.f?'scale(-1 1)':''}`;
  el.setAttribute('transform',tr);document.getElementById('msE').textContent=msName(MS.k,MS.f);document.getElementById('msH').textContent=MS.hist.length?MS.hist.join(' puis '):'aucune';
  document.getElementById('msN').textContent=MS.k===0&&MS.f===0&&MS.hist.length?"Retour à la position de départ : la suite d'opérations vaut l'identité e.":"Essaie « r puis s » puis, après réinitialisation, « s puis r » : les positions finales diffèrent. Le groupe des symétries du carré n'est pas commutatif.";}
window.SIMS.symetries={html:()=>box('simMS','Simulation','Compose les symétries du carré',`<div style="display:flex;justify-content:center"><svg viewBox="-110 -110 220 220" style="width:min(320px,80%);height:auto;background:var(--scene);border-radius:10px" aria-label="Un carré portant la lettre F, que l'on tourne et retourne">
<line x1="-100" y1="0" x2="100" y2="0" stroke="rgba(255,255,255,.2)"/><line x1="0" y1="-100" x2="0" y2="100" stroke="rgba(255,255,255,.2)"/>
<g id="msG" style="transition:transform .45s ease"><rect x="-70" y="-70" width="140" height="140" fill="var(--acc)" opacity=".25" stroke="#fff" stroke-width="2"/><path d="M-28 46 L-28 -46 L32 -46 M-28 -4 L18 -4" fill="none" stroke="var(--acc2)" stroke-width="12" stroke-linecap="round"/><circle cx="-70" cy="-70" r="7" fill="#fff"/></g></svg></div>
<div class="ctrls" style="justify-content:center"><button id="msR" class="btn" style="min-height:44px;padding:6px 16px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">r : quart de tour</button><button id="msS" class="btn" style="min-height:44px;padding:6px 16px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">s : miroir vertical</button><button id="msZ" class="btn" style="min-height:44px;padding:6px 16px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:inherit;cursor:pointer">Réinitialiser</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">élément obtenu</span><br><span class="readout" id="msE"></span></span><span style="flex:1;min-width:200px"><span class="note">opérations appliquées</span><br><span id="msH" style="font-weight:700"></span></span></div>
<p class="note" style="margin-top:8px" id="msN"></p>
<p class="note" style="margin-top:10px">Toute suite de quarts de tour et de retournements aboutit à l'une des huit positions du groupe D₄. Deux générateurs, r et s, suffisent à les obtenir toutes ; ils obéissent aux règles r⁴ = e, s² = e et s r = r³ s.</p>`),init:()=>{MS.k=0;MS.f=0;MS.hist=[];msUpd();}};
document.addEventListener('click',e=>{const id=e.target&&e.target.id;if(id==='msR')msApply('r');if(id==='msS')msApply('s');if(id==='msZ'){MS.k=0;MS.f=0;MS.hist=[];msUpd();}});
window.addEventListener('resize',()=>{if(document.getElementById('mtCv'))mtDraw();});


/* ---------- 3.1 : la loi des grands nombres ---------- */
const MG={p:.5,n:0,k:0,hist:[],seed:7};
const mgRand=()=>{MG.seed=(Math.imul(MG.seed^MG.seed>>>15,2246822507)+0x9e3779b9)>>>0;return MG.seed/4294967296;};
function mgThrow(m){for(let i=0;i<m&&MG.n<100000;i++){MG.n++;if(mgRand()<MG.p)MG.k++;const n=MG.n;if(n<=50||n%Math.max(1,Math.floor(n/60))===0||i===m-1)MG.hist.push([n,MG.k/n]);}mgDraw();}
function mgDraw(){const cv=document.getElementById('mgCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.75:.42);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const pl=34,pr=30,pt=12,pb=26,X=n=>pl+Math.log10(n)/5*(w-pl-pr),Y=f=>pt+(1-f)*(h-pt-pb);
  c.strokeStyle='rgba(255,255,255,.2)';c.fillStyle='rgba(255,255,255,.6)';c.font='11px Inter, sans-serif';
  [1,10,100,1000,10000,100000].forEach(n=>{c.beginPath();c.moveTo(X(n),pt);c.lineTo(X(n),h-pb);c.stroke();c.textAlign='center';c.fillText(n.toLocaleString('fr-FR'),X(n),h-8);});
  [0,.25,.5,.75,1].forEach(f=>{c.textAlign='right';c.fillText(String(f).replace('.',','),pl-4,Y(f)+4);});
  c.strokeStyle=css('--acc2');c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.moveTo(X(1),Y(MG.p));c.lineTo(X(100000),Y(MG.p));c.stroke();c.setLineDash([]);
  /* enveloppe ± 2 écarts types */
  c.fillStyle='rgba(255,255,255,.08)';c.beginPath();for(let e=0;e<=5;e+=.05){const n=Math.pow(10,e);c.lineTo(X(n),Y(Math.min(1,MG.p+2*Math.sqrt(MG.p*(1-MG.p)/n))));}for(let e=5;e>=0;e-=.05){const n=Math.pow(10,e);c.lineTo(X(n),Y(Math.max(0,MG.p-2*Math.sqrt(MG.p*(1-MG.p)/n))));}c.fill();
  c.strokeStyle=css('--acc');c.lineWidth=2;c.beginPath();MG.hist.forEach(([n,f],i)=>{i?c.lineTo(X(n),Y(f)):c.moveTo(X(n),Y(f));});c.stroke();
  const f=MG.n?MG.k/MG.n:0;document.getElementById('mgN').textContent=MG.n.toLocaleString('fr-FR');document.getElementById('mgF').textContent=MG.n?f.toLocaleString('fr-FR',{maximumFractionDigits:4,minimumFractionDigits:4}):'—';
  document.getElementById('mgE').textContent=MG.n?Math.abs(f-MG.p).toLocaleString('fr-FR',{maximumFractionDigits:4,minimumFractionDigits:4}):'—';document.getElementById('mgPv').textContent=MG.p.toLocaleString('fr-FR');
  document.getElementById('mgK').textContent=MG.n?`${MG.k.toLocaleString('fr-FR')} succès, ${(MG.n-MG.k).toLocaleString('fr-FR')} échecs. L'écart en nombre (${Math.abs(MG.k-MG.p*MG.n).toFixed(0)}) peut grandir, mais l'écart en proportion se resserre.`:'Lance des pièces pour commencer.';}
window.SIMS.grandsnombres={html:()=>box('simMG','Simulation','Lance des milliers de pièces',`<canvas id="mgCv" aria-label="Fréquence des succès en fonction du nombre de lancers"></canvas>
<div class="ctrls"><label>Probabilité p <input type="range" id="mgP" min="0.05" max="0.95" step="0.05" value="0.5"></label></div>
<div class="ctrls" style="justify-content:flex-start;gap:8px">${[1,10,100,1000,10000].map(m=>`<button id="mgB${m}" style="min-height:44px;padding:6px 12px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">+${m.toLocaleString('fr-FR')}</button>`).join('')}<button id="mgZ" style="min-height:44px;padding:6px 12px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:inherit;cursor:pointer">Effacer</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">p</span><br><span class="readout" id="mgPv"></span></span><span><span class="note">lancers</span><br><span class="readout" id="mgN"></span></span><span><span class="note">fréquence observée</span><br><span class="readout" id="mgF"></span></span><span><span class="note">écart à p</span><br><span class="readout" id="mgE"></span></span></div>
<p class="note" style="margin-top:8px" id="mgK"></p>
<p class="note" style="margin-top:10px">Axe horizontal logarithmique. La zone claire contient environ 95 % des trajectoires possibles : sa largeur diminue comme 1/√n. La loi des grands nombres ne dit pas que le hasard « rattrape » une série : chaque lancer reste indépendant des précédents.</p>`),init:()=>{MG.p=.5;MG.n=0;MG.k=0;MG.hist=[];MG.seed=(Date.now()>>>0)||7;mgDraw();}};
document.addEventListener('click',e=>{const id=e.target&&e.target.id||'';if(id.startsWith('mgB'))mgThrow(+id.slice(3));if(id==='mgZ'){MG.n=0;MG.k=0;MG.hist=[];mgDraw();}});
document.addEventListener('input',e=>{if(e.target.id==='mgP'){MG.p=+e.target.value;MG.n=0;MG.k=0;MG.hist=[];mgDraw();}});

/* ---------- 3.2 : cent études, un vrai effet ou aucun ---------- */
/* Chaque étude compare deux groupes de n personnes ; l'effet observé suit N(d, √(2/n)) en unités d'écart type.
   Résultat « significatif » si |z| > 1,96 (p < 0,05, bilatéral). */
const ME={d:0,n:20,seed:11,res:[]};
const meR=()=>{ME.seed=(Math.imul(ME.seed^ME.seed>>>15,2246822507)+0x9e3779b9)>>>0;return ME.seed/4294967296;};
const meG=()=>{let u=0,v=0;while(!u)u=meR();v=meR();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
function meRun(){const se=Math.sqrt(2/ME.n);ME.res=[];for(let i=0;i<100;i++){const x=ME.d+se*meG();ME.res.push([x,Math.abs(x/se)>1.96]);}meDraw();}
function meDraw(){const cv=document.getElementById('meCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.7:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const lo=-1.5,hi=1.5,X=x=>12+(x-lo)/(hi-lo)*(w-24);
  c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(X(0),8);c.lineTo(X(0),h-22);c.stroke();
  c.strokeStyle=css('--acc2');c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.moveTo(X(ME.d),8);c.lineTo(X(ME.d),h-22);c.stroke();c.setLineDash([]);c.lineWidth=1;
  const bins={};ME.res.forEach(([x,s])=>{const b=Math.round(Math.max(lo,Math.min(hi,x))*20);bins[b]=(bins[b]||0)+1;const k=bins[b];c.fillStyle=s?css('--acc'):'rgba(255,255,255,.35)';c.beginPath();c.arc(X(b/20),h-28-(k-1)*9,4,0,7);c.fill();});
  c.fillStyle='rgba(255,255,255,.7)';c.font='11px Inter, sans-serif';c.textAlign='center';[-1,-.5,0,.5,1].forEach(v=>c.fillText(String(v).replace('.',','),X(v),h-6));
  const sig=ME.res.filter(r=>r[1]),ms=sig.length?sig.reduce((a,r)=>a+Math.abs(r[0]),0)/sig.length:0;
  document.getElementById('meS').textContent=sig.length+' %';document.getElementById('meM').textContent=sig.length?ms.toLocaleString('fr-FR',{maximumFractionDigits:2,minimumFractionDigits:2}):'—';
  document.getElementById('meDv').textContent=ME.d.toLocaleString('fr-FR',{minimumFractionDigits:1});document.getElementById('meNv').textContent=ME.n;
  document.getElementById('meX').textContent=ME.d===0?`Aucun effet réel, et pourtant ${sig.length} études sur 100 sont « significatives » : ce sont des faux positifs. Si seules celles-là sont publiées, la littérature décrit un effet qui n'existe pas.`:(ME.n<50?`Avec de petits échantillons, peu d'études détectent l'effet, et celles qui le détectent le surestiment (${ms.toLocaleString('fr-FR',{maximumFractionDigits:2})} au lieu de ${ME.d.toLocaleString('fr-FR')}). C'est ce que les réplications ont mis en évidence.`:`Avec des échantillons assez grands, la plupart des études détectent l'effet et l'estiment correctement.`);}
window.SIMS.echantillon={html:()=>box('simME','Simulation','Lance cent études',`<canvas id="meCv" aria-label="Effets observés par cent études simulées"></canvas>
<div class="ctrls"><label>Effet réel <input type="range" id="meD" min="0" max="0.8" step="0.1" value="0"></label><label>Personnes par groupe <input type="range" id="meN" min="10" max="300" step="10" value="20"></label><button id="meGo" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">Relancer</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">effet réel</span><br><span class="readout" id="meDv"></span></span><span><span class="note">taille des groupes</span><br><span class="readout" id="meNv"></span></span><span><span class="note">études significatives</span><br><span class="readout" id="meS"></span></span><span><span class="note">effet moyen publié</span><br><span class="readout" id="meM"></span></span></div>
<p class="note" style="margin-top:8px" id="meX"></p>
<p class="note" style="margin-top:10px">Chaque point est une étude qui compare deux groupes ; sa position est l'effet mesuré, en écarts types. Les points roses sont « significatifs » (p < 0,05). L'« effet moyen publié » est la moyenne des effets des seules études significatives, comme si les autres restaient dans les tiroirs.</p>`),init:()=>{ME.d=0;ME.n=20;ME.seed=(Date.now()>>>0)||11;meRun();}};
document.addEventListener('input',e=>{const id=e.target.id;if(id==='meD'){ME.d=+e.target.value;meRun();}if(id==='meN'){ME.n=+e.target.value;meRun();}});
document.addEventListener('click',e=>{if(e.target&&e.target.id==='meGo')meRun();});
window.addEventListener('resize',()=>{if(document.getElementById('mgCv'))mgDraw();if(document.getElementById('meCv'))meDraw();});


/* ---------- 3.3 : une machine de Turing pas à pas ---------- */
/* Deux programmes : « ajouter 1 » en binaire, et « doubler les 1 » (unaire, recopie). */
const MU={prog:'inc',tape:{},pos:0,state:'',steps:0,halted:false,timer:0};
const PROGS={
 inc:{start:'ajoute',init:'1011',rules:{'ajoute,1':['0',-1,'ajoute'],'ajoute,0':['1',0,'fin'],'ajoute,_':['1',0,'fin']},desc:"Ajoute 1 au nombre binaire écrit sur le ruban, en partant du dernier chiffre."},
 copy:{start:'cherche',init:'111',rules:{'cherche,1':['X',1,'va'],'cherche,Y':['Y',1,'cherche'],'cherche,_':['_',-1,'nettoie'],'va,1':['1',1,'va'],'va,Y':['Y',1,'va'],'va,_':['Y',-1,'retour'],'retour,1':['1',-1,'retour'],'retour,Y':['Y',-1,'retour'],'retour,X':['X',1,'cherche'],'nettoie,Y':['1',-1,'nettoie'],'nettoie,X':['1',-1,'nettoie'],'nettoie,_':['_',1,'fin']},desc:"Double une suite de 1 : marque chaque 1 d'un X et ajoute un Y à droite, puis remplace X et Y par des 1."}};
function muReset(){clearInterval(MU.timer);MU.timer=0;const P=PROGS[MU.prog];MU.tape={};const s=P.init;for(let i=0;i<s.length;i++)MU.tape[i]=s[i];MU.pos=MU.prog==='inc'?s.length-1:0;MU.state=P.start;MU.steps=0;MU.halted=false;muDraw();}
function muStep(){if(MU.halted)return;const P=PROGS[MU.prog],sym=MU.tape[MU.pos]||'_',r=P.rules[MU.state+','+sym];if(!r){MU.halted=true;muDraw();return;}MU.tape[MU.pos]=r[0];MU.pos+=r[1];MU.state=r[2];MU.steps++;if(MU.state==='fin')MU.halted=true;muDraw();}
function muDraw(){const el=document.getElementById('muT');if(!el)return;let h='';const lo=Math.min(-2,MU.pos-4),hi=Math.max(8,MU.pos+4);
  for(let i=lo;i<=hi;i++){const c=MU.tape[i]||'_',on=i===MU.pos;h+=`<span style="display:inline-flex;flex-direction:column;align-items:center;margin:0 1px"><span style="height:16px;color:var(--acc2);font-size:14px">${on?'▼':''}</span><span style="display:inline-block;width:30px;height:34px;line-height:34px;text-align:center;border:1.5px solid ${on?'var(--acc)':'var(--line)'};background:${on?'var(--acc)':'var(--card)'};color:${on?'var(--on-acc)':'var(--ink)'};font-family:ui-monospace,monospace;font-size:17px;font-weight:700">${c==='_'?'·':c}</span></span>`;}
  el.innerHTML=h;document.getElementById('muS').textContent=MU.state;document.getElementById('muN').textContent=MU.steps;
  const P=PROGS[MU.prog];document.getElementById('muR').innerHTML=Object.entries(P.rules).map(([k,v])=>{const [st,sy]=k.split(',');const cur=!MU.halted&&st===MU.state&&sy===(MU.tape[MU.pos]||'_');const td='style="padding:3px 10px"';return `<tr style="${cur?'background:var(--acc);color:var(--on-acc);font-weight:700':''}"><td ${td}>${st}</td><td ${td}>${sy==='_'?'·':sy}</td><td ${td}>${v[0]==='_'?'·':v[0]}</td><td ${td}>${v[1]<0?'←':(v[1]>0?'→':'·')}</td><td ${td}>${v[2]}</td></tr>`;}).join('');
  document.getElementById('muX').textContent=MU.halted?`Arrêt après ${MU.steps} étapes.`+(MU.prog==='inc'?' Le ruban contient 1100, soit 12 : on avait 11.':' Il y a maintenant six 1 : la suite a doublé.'):P.desc;}
window.SIMS.turing={html:()=>box('simMU','Simulation','Fais tourner une machine de Turing',`<div id="muT" style="overflow-x:auto;white-space:nowrap;padding:6px 0;text-align:center"></div>
<div class="ctrls"><label>Programme ${sel('muP',[['inc','ajouter 1 (binaire)'],['copy','doubler une suite de 1']])}</label><button id="muStep" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">Un pas</button><button id="muRun" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">Lancer</button><button id="muZ" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:inherit;cursor:pointer">Réinitialiser</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">état</span><br><span class="readout" id="muS"></span></span><span><span class="note">étapes</span><br><span class="readout" id="muN"></span></span></div>
<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:13px;font-family:ui-monospace,monospace;margin-top:6px"><thead><tr style="color:var(--ink3)"><th style="text-align:left;padding:2px 10px 2px 0">état</th><th style="padding:2px 8px">lit</th><th style="padding:2px 8px">écrit</th><th style="padding:2px 8px">va</th><th style="text-align:left;padding:2px 8px">nouvel état</th></tr></thead><tbody id="muR"></tbody></table></div>
<p class="note" style="margin-top:8px" id="muX"></p>
<p class="note" style="margin-top:10px">La ligne surlignée est la règle qui va s'appliquer. La machine ne « comprend » rien : elle consulte sa table, écrit, se déplace, change d'état. Turing a montré que ce mécanisme suffit pour tout calcul effectif, et qu'aucune table ne peut prédire l'arrêt de toutes les autres.</p>`),init:()=>{MU.prog='inc';muReset();}};
document.addEventListener('click',e=>{const id=e.target&&e.target.id;if(id==='muStep')muStep();if(id==='muZ')muReset();if(id==='muRun'){if(MU.timer){clearInterval(MU.timer);MU.timer=0;return;}MU.timer=setInterval(()=>{if(!document.getElementById('muT')||MU.halted){clearInterval(MU.timer);MU.timer=0;return;}muStep();},380);}});
document.addEventListener('change',e=>{if(e.target.id==='muP'){MU.prog=e.target.value;muReset();}});

/* ---------- 4.1 : la diagonale de Cantor ---------- */
const MN={rows:[],seed:5};
const mnR=()=>{MN.seed=(Math.imul(MN.seed^MN.seed>>>15,2246822507)+0x9e3779b9)>>>0;return MN.seed/4294967296;};
const mnNew=()=>{MN.rows=[];for(let i=0;i<8;i++){const r=[];for(let j=0;j<10;j++)r.push(mnR()<.5?1:0);MN.rows.push(r);}};
function mnDraw(){const el=document.getElementById('mnT');if(!el)return;const n=MN.rows.length,L=Math.max(10,n+2);
  MN.rows.forEach(r=>{while(r.length<L)r.push(mnR()<.5?1:0);});
  const d=MN.rows.map((r,i)=>1-r[i]);
  const cell=(b,hl,col)=>`<td style="width:24px;height:26px;text-align:center;font-family:ui-monospace,monospace;font-weight:${hl?700:400};background:${hl?col:'transparent'};color:${hl?'var(--on-acc)':'var(--ink)'};border:1px solid var(--line)">${b}</td>`;
  let h='';MN.rows.forEach((r,i)=>{h+=`<tr><td style="padding-right:8px;color:var(--ink3);font-size:12px;white-space:nowrap">x${i+1} = 0,</td>${r.slice(0,L).map((b,j)=>cell(b,i===j,'var(--acc)')).join('')}<td style="color:var(--ink3)">…</td></tr>`;});
  h+=`<tr><td colspan="${L+2}" style="height:10px"></td></tr><tr><td style="padding-right:8px;font-weight:700;color:var(--acc-ink);white-space:nowrap">d = 0,</td>${d.map(b=>cell(b,true,'var(--acc2)')).join('')}${Array(Math.max(0,L-n)).fill('<td style="border:1px solid var(--line);text-align:center;color:var(--ink3)">?</td>').join('')}<td style="color:var(--ink3)">…</td></tr>`;
  el.innerHTML=h;document.getElementById('mnN').textContent=n;
  document.getElementById('mnX').textContent=`d diffère de x1 en position 1, de x2 en position 2… et de x${n} en position ${n} : il n'est pas dans la liste. Ajoute-le, et une nouvelle diagonale produira un nouveau nombre absent.`;}
window.SIMS.diagonale={html:()=>box('simMN','Simulation','Construis un nombre absent de la liste',`<div style="overflow-x:auto"><table id="mnT" style="border-collapse:collapse;font-size:14px;margin:4px 0"></table></div>
<div class="ctrls"><button id="mnAdd" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;cursor:pointer">Ajouter d à la liste</button><button id="mnNew" style="min-height:44px;padding:6px 14px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:inherit;cursor:pointer">Nouvelle liste</button></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">nombres dans la liste</span><br><span class="readout" id="mnN"></span></span></div>
<p class="note" style="margin-top:8px" id="mnX"></p>
<p class="note" style="margin-top:10px">Chaque ligne est le début du développement binaire d'un nombre entre 0 et 1. Le nombre d s'obtient en inversant les chiffres de la diagonale. Ajouter d en tête de liste ne sert à rien : la diagonale change, et un nouveau nombre échappe à la liste. Aucune liste, même infinie, ne contient tous les réels.</p>`),init:()=>{MN.seed=(Date.now()>>>0)||5;mnNew();mnDraw();}};
document.addEventListener('click',e=>{const id=e.target&&e.target.id;if(id==='mnAdd'){const d=MN.rows.map((r,i)=>1-r[i]);MN.rows.unshift(d);if(MN.rows.length>14)MN.rows.pop();mnDraw();}if(id==='mnNew'){mnNew();mnDraw();}});


/* ---------- 4.2 : les suites de Goodstein ---------- */
/* Écrire n en base b « héréditaire » (exposants eux-mêmes écrits en base b), remplacer b par b + 1, retirer 1.
   La suite finit toujours à 0 (Goodstein, 1944) ; Kirby et Paris (1982) : c'est indémontrable dans l'arithmétique de Peano. */
const MK={n:4,steps:14};
const hb=(n,b)=>{/* représentation héréditaire : liste de [exposant (représentation), coefficient] */const out=[];let e=0n;while(n>0n){const c=n%b;if(c>0n)out.push([e===0n?[]:hb(e,b),c,e]);n/=b;e++;}return out;};
const ev=(rep,b)=>{let s=0n;for(const [er,c] of rep){const e=er.length?ev(er,b):0n;s+=c*(b**e);}return s;};
const bump=(n,b)=>ev(hb(n,b),b+1n);
const fmt=(rep,b)=>rep.slice().reverse().map(([er,c])=>{const e=er.length?fmt(er,b):'0';const base=String(b);const t=e==='0'?String(c):(e==='1'?base:base+'^'+(/[ ·^]/.test(e)?'('+e+')':e));return (c>1n&&e!=='0'?c+'·':'')+(e==='0'?String(c):t);}).join(' + ');
function mkRun(){const el=document.getElementById('mkT');if(!el)return;let n=BigInt(MK.n),b=2n,rows=[];
  for(let k=0;k<MK.steps&&n>0n;k++){const rep=hb(n,b);const s=n.toString();rows.push(`<tr><td style="padding:3px 10px 3px 0;color:var(--ink3)">base ${b}</td><td style="padding:3px 10px;font-family:ui-monospace,monospace;font-size:12.5px;max-width:360px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${fmt(rep,b)}</td><td style="padding:3px 0;text-align:right;font-weight:700;white-space:nowrap">${s.length>18?s.slice(0,6)+'… ('+s.length+' chiffres)':Number(n).toLocaleString('fr-FR')}</td></tr>`);n=bump(n,b)-1n;b++;}
  if(n===0n)rows.push(`<tr><td style="padding:3px 10px 3px 0;color:var(--ink3)">base ${b}</td><td style="padding:3px 10px">—</td><td style="text-align:right;font-weight:700;color:var(--acc-ink)">0</td></tr>`);
  el.innerHTML=rows.join('');document.getElementById('mkNv').textContent=MK.n;
  document.getElementById('mkX').textContent=n===0n?`La suite de ${MK.n} atteint 0 après ${rows.length-1} étapes.`:(MK.n===4?"Pour 4, la suite grandit pendant un temps immense : elle n'atteint 0 qu'après environ 3 × 2^402 653 211 étapes, un nombre de plus de 100 millions de chiffres. Elle finit pourtant par y arriver.":`La suite de ${MK.n} grandit très vite ; le théorème de Goodstein garantit qu'elle finira à 0, mais après un nombre d'étapes inimaginable.`);}
window.SIMS.goodstein={html:()=>box('simMK','Simulation','Suis une suite de Goodstein',`<div class="ctrls"><label>Point de départ <input type="range" id="mkN" min="1" max="12" step="1" value="4"></label><span><span class="note">n</span><br><span class="readout" id="mkNv"></span></span></div>
<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:13px;width:100%;font-family:inherit;color:var(--ink)"><tbody id="mkT"></tbody></table></div>
<p class="note" style="margin-top:8px" id="mkX"></p>
<p class="note" style="margin-top:10px">Règle : on écrit le nombre en base b, en écrivant aussi les exposants en base b ; on remplace partout b par b + 1, puis on retire 1. Essaie 3 : la suite s'éteint vite. Dès 4, elle grandit pendant un temps démesuré. Goodstein a démontré en 1944, avec des ordinaux infinis, qu'elle revient toujours à 0 ; Kirby et Paris ont montré en 1982 que l'arithmétique de Peano ne peut pas le démontrer.</p>`),init:()=>{MK.n=4;mkRun();}};
document.addEventListener('input',e=>{if(e.target.id==='mkN'){MK.n=+e.target.value;mkRun();}});

/* ---------- 4.3 : une seule équation pour les coniques et les orbites ---------- */
const MW={e:.2};
const ORB=[['Cercle',0],['Terre',.017],['Mars',.093],['Mercure',.206],['Pluton',.249],['Comète de Halley',.967],['Parabole',1],['Oumuamua',1.2]];
function mwDraw(){const cv=document.getElementById('mwCv');if(!cv)return;const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.8:.46);const e=MW.e;
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const fx=w*(narrow?.62:.62),fy=h/2,p=Math.min(w,h)*.2;
  c.strokeStyle='rgba(255,255,255,.15)';c.beginPath();c.moveTo(0,fy);c.lineTo(w,fy);c.stroke();
  c.strokeStyle=css('--acc');c.lineWidth=2.4;c.beginPath();let pen=false;for(let t=-Math.PI;t<=Math.PI+1e-9;t+=.005){const den=1+e*Math.cos(t);if(den<.02){pen=false;continue;}const r=p/den;const x=fx+r*Math.cos(t),y=fy-r*Math.sin(t);if(x<-50||x>w+50||y<-50||y>h+50){pen=false;continue;}pen?c.lineTo(x,y):c.moveTo(x,y);pen=true;}c.stroke();c.lineWidth=1;
  c.fillStyle=css('--acc2');c.beginPath();c.arc(fx,fy,7,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.font='12px Inter, sans-serif';c.fillText('foyer (Soleil)',fx+10,fy-10);
  const kind=e===0?'cercle':(e<1?'ellipse':(e===1?'parabole':'hyperbole'));const near=ORB.reduce((a,o)=>Math.abs(o[1]-e)<Math.abs(a[1]-e)?o:a);
  document.getElementById('mwEv').textContent=e.toLocaleString('fr-FR',{maximumFractionDigits:3});document.getElementById('mwK').textContent=kind;document.getElementById('mwO').textContent=Math.abs(near[1]-e)<.03?near[0]:'—';
  document.getElementById('mwX').textContent=e<1?`Une ellipse fermée : l'orbite d'un corps lié au Soleil. Les planètes ont des excentricités faibles (Terre 0,017), les comètes périodiques très fortes (Halley 0,967).`:(e===1?"Une parabole : la limite entre orbite liée et trajectoire libre.":"Une hyperbole : le corps passe une fois et repart pour toujours, comme l'objet interstellaire 1I/ʻOumuamua en 2017.");}
window.SIMS.coniques={html:()=>box('simMW','Simulation',"Fais varier l'excentricité",`<canvas id="mwCv" aria-label="Conique de foyer le Soleil selon l'excentricité"></canvas>
<div class="ctrls"><label>Excentricité e <input type="range" id="mwE" min="0" max="1.5" step="0.001" value="0.2"></label><label>Exemple ${sel('mwS',[['',"choisir…"]].concat(ORB.map(o=>[String(o[1]),o[0]+' ('+String(o[1]).replace('.',',')+')'])))}</label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">excentricité</span><br><span class="readout" id="mwEv"></span></span><span><span class="note">courbe</span><br><span class="readout" id="mwK"></span></span><span><span class="note">exemple proche</span><br><span class="readout" id="mwO"></span></span></div>
<p class="note" style="margin-top:8px" id="mwX"></p>
<p class="note" style="margin-top:10px">Apollonius classait les coniques comme des sections d'un cône, vers 200 avant notre ère. Kepler y a reconnu les orbites en 1609, et Newton a démontré en 1687 que toute trajectoire sous l'attraction d'une masse ponctuelle est l'une d'elles. La même équation r = p / (1 + e cos θ) décrit les deux.</p>`),init:()=>{MW.e=.2;mwDraw();}};
document.addEventListener('input',e=>{if(e.target.id==='mwE'){MW.e=+e.target.value;mwDraw();}});
document.addEventListener('change',e=>{if(e.target.id==='mwS'&&e.target.value!==''){MW.e=+e.target.value;const r=document.getElementById('mwE');if(r)r.value=MW.e;mwDraw();}});
window.addEventListener('resize',()=>{if(document.getElementById('mwCv'))mwDraw();});

})();

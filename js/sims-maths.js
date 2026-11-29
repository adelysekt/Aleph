/* Simulations du module Mathématiques. Préfixes d'identifiants : mb, mq. */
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
})();

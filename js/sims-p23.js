/* Simulations : de Broglie, puits quantique, Stern-Gerlach, effet tunnel. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const sci=x=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));const m=x/10**e;if(e>=-2&&e<=4)return nf(x,e<0?3:2);return nf(m,1)+' × 10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};
const hP=6.62607015e-34,hb=1.054571817e-34,me=9.1093837e-31,eV=1.602176634e-19;

/* de Broglie */
const OBJ={el:['Électron',me,1e-15,'≈ ponctuel'],ne:['Neutron',1.675e-27,1.7e-15,'1,7 fm'],c60:['Fullerène C₆₀',1.197e-24,1e-9,'1 nm'],mol:['Molécule de 2 000 atomes',4.15e-23,5e-9,'≈ 5 nm'],ball:['Balle de tennis',0.057,0.067,'6,7 cm']};
function dbDraw(){const cv=document.getElementById('dbCv');if(!cv)return;const o=OBJ[document.getElementById('dbO').value];const lv=+document.getElementById('dbV').value,v=10**lv;
  const lam=hP/(o[1]*v);const {c,w,h}=fit(cv,W0(cv)>600?.3:.5);c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const ratio=lam/o[2];const show=Math.min(1,Math.max(0,(Math.log10(ratio)+6)/6));const nWaves=Math.max(1.5,Math.min(40,3/Math.max(show,.05)));
  c.strokeStyle=css('--acc');c.lineWidth=3;c.beginPath();for(let x=0;x<=w;x+=2){const y=h/2-Math.sin(x/w*nWaves*2*Math.PI)*h*.3*Math.max(show,.02);x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,Math.max(4,h*.08),0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.8)';c.font='600 13px Inter, sans-serif';c.fillText(ratio>1e-3?'onde mesurable : interférences possibles':'onde infime : comportement classique',12,h-12);
  document.getElementById('dbVv').textContent=sci(v)+' m/s';document.getElementById('dbL').textContent=sci(lam)+' m';document.getElementById('dbR').textContent=sci(ratio);}
window.SIMS.debroglie={html:()=>box('simDB','Simulation',"Calcule l'onde d'un objet",`<canvas id="dbCv" aria-label="Représentation de l'onde associée à l'objet choisi"></canvas>
<div class="ctrls"><label>Objet ${sel('dbO',Object.keys(OBJ).map(k=>[k,OBJ[k][0]]))}</label><label>Vitesse <input type="range" id="dbV" min="-1" max="7" step="0.1" value="6"></label></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">vitesse</span><br><span class="readout" id="dbVv"></span></span><span><span class="note">longueur d'onde λ = h/mv</span><br><span class="readout" id="dbL"></span></span><span><span class="note">λ / taille de l'objet</span><br><span class="readout" id="dbR"></span></span></div>
<p class="note" style="margin-top:10px">Calcul non relativiste (valable bien en dessous de la vitesse de la lumière). L'amplitude dessinée est symbolique : elle traduit la taille de l'onde par rapport à l'objet.</p>`),init:dbDraw};
document.addEventListener('input',e=>{if(e.target.id==='dbV')dbDraw();});document.addEventListener('change',e=>{if(e.target.id==='dbO')dbDraw();});

/* puits quantique */
const PU={n:1};
function puDraw(){const cv=document.getElementById('puCv');if(!cv)return;const {c,w,h}=fit(cv,W0(cv)>600?.42:.75);const L=+document.getElementById('puL').value,n=PU.n,showP=document.getElementById('puP').checked;
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const x0=w*.12,x1=w*.88,base=h*.85,top=h*.12;
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,top,x0,base-top);c.fillRect(x1,top,w-x1,base-top);
  for(let k=1;k<=5;k++){const y=base-(k*k)/25*(base-top-20);c.strokeStyle=k===n?css('--acc'):'rgba(255,255,255,.25)';c.setLineDash(k===n?[]:[4,5]);c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();}c.setLineDash([]);
  const yn=base-(n*n)/25*(base-top-20),amp=Math.min(60,(base-top)*.18);
  c.lineWidth=3;c.strokeStyle=showP?css('--acc2'):'#fff';c.beginPath();for(let i=0;i<=200;i++){const u=i/200,x=x0+u*(x1-x0);const psi=Math.sin(n*Math.PI*u);const y=yn-(showP?psi*psi*amp*1.4:psi*amp);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineWidth=1;
  c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.fillText(showP?'|ψ|² : probabilité de présence':'ψ : amplitude',x0+4,top+14);
  const E=(n*n*Math.PI*Math.PI*hb*hb)/(2*me*(L*1e-9)**2)/eV;document.getElementById('puE').textContent=sci(E)+' eV';document.getElementById('puN').textContent=n;document.getElementById('puZ').textContent=n-1;}
window.SIMS.puits={html:()=>box('simPU','Simulation','Enferme un électron dans une boîte',`<canvas id="puCv" aria-label="Fonction d'onde d'un électron dans une boîte"></canvas>
<div class="ctrls"><span class="note">Niveau n</span><span class="seg" role="group" aria-label="Niveau">${[1,2,3,4,5].map(k=>`<button type="button" data-pu="${k}" aria-pressed="${k===1}">${k}</button>`).join('')}</span><label>Largeur de la boîte <input type="range" id="puL" min="0.2" max="5" step="0.1" value="1"></label><label><input type="checkbox" id="puP"> Afficher |ψ|²</label></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">niveau</span><br><span class="readout" id="puN"></span></span><span><span class="note">énergie</span><br><span class="readout" id="puE"></span></span><span><span class="note">nœuds (probabilité nulle)</span><br><span class="readout" id="puZ"></span></span></div>
<p class="note" style="margin-top:10px">Solutions exactes de l'équation de Schrödinger pour un puits infini : E = n²h² / (8mL²). L'énergie croît comme n² et explose quand on rétrécit la boîte : c'est l'incertitude du chapitre 2.3 en action.</p>`),init:()=>{PU.n=1;puDraw();}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-pu]');if(!t||!document.getElementById('puCv'))return;PU.n=+t.dataset.pu;document.querySelectorAll('[data-pu]').forEach(b=>b.setAttribute('aria-pressed',b===t?'true':'false'));puDraw();});
document.addEventListener('input',e=>{if(e.target.id==='puL')puDraw();});document.addEventListener('change',e=>{if(e.target.id==='puP')puDraw();});

/* Stern-Gerlach en cascade */
const SG={a2:90,a3:0,keep1:1,keep2:1,counts:[0,0],n:0};
function sgShoot(N){for(let i=0;i<N;i++){let s=0;/* préparé + selon 0° après le premier appareil */
    const p2=Math.cos((SG.a2-s)*Math.PI/360)**2;const r2=Math.random()<p2?1:-1;if(r2!==SG.keep2)continue;const s2=r2===1?SG.a2:SG.a2+180;
    const p3=Math.cos((SG.a3-s2)*Math.PI/360)**2;const r3=Math.random()<p3?0:1;SG.counts[r3]++;SG.n++;}sgDraw();}
function sgDraw(){const cv=document.getElementById('sgCv');if(!cv)return;const {c,w,h}=fit(cv,W0(cv)>600?.3:.55);c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const bx=[w*.08,w*.38,w*.68],bw=w*.16,bh=h*.4,by=h*.3;['0°',SG.a2+'°',SG.a3+'°'].forEach((t,i)=>{c.fillStyle='#C9D2DE';c.fillRect(bx[i],by,bw,bh);c.fillStyle='#0B1B33';c.font='700 15px Inter, sans-serif';c.fillText('SG '+t,bx[i]+8,by+bh/2+5);});
  c.strokeStyle=css('--acc');c.lineWidth=3;c.beginPath();c.moveTo(0,by+bh/2);c.lineTo(bx[0],by+bh/2);c.moveTo(bx[0]+bw,by+bh*.3);c.lineTo(bx[1],by+bh/2);c.moveTo(bx[1]+bw,by+bh*.3);c.lineTo(bx[2],by+bh/2);c.stroke();
  const tot=Math.max(1,SG.n);[0,1].forEach(k=>{const frac=SG.counts[k]/tot;const y=k?by+bh*.85:by+bh*.15;c.fillStyle=k?css('--acc2'):css('--acc');c.fillRect(bx[2]+bw+8,y-8,(w-bx[2]-bw-16)*frac,16);c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.fillText((k?'− ':'+ ')+Math.round(frac*100)+' %',bx[2]+bw+10,y-12);});
  document.getElementById('sgN').textContent=SG.n.toLocaleString('fr-FR');const th=Math.cos((SG.a3-SG.a2-(SG.keep2===1?0:180))*Math.PI/360)**2;document.getElementById('sgT').textContent=Math.round(th*100)+' %';}
window.SIMS.stern={html:()=>box('simSG','Simulation','Enchaîne trois aimants',`<canvas id="sgCv" aria-label="Trois appareils de Stern-Gerlach en série et résultats"></canvas>
<div class="ctrls"><label>Angle du 2ᵉ aimant ${sel('sgA2',[[0,'0° (comme le 1ᵉʳ)'],[45,'45°'],[90,'90° (horizontal)'],[180,'180°']])}</label><label>Angle du 3ᵉ aimant ${sel('sgA3',[[0,'0° (vertical)'],[45,'45°'],[90,'90°'],[180,'180°']])}</label></div>
<div class="ctrls"><button class="btn" type="button" data-sg="1">1 atome</button><button class="btn ghost" type="button" data-sg="500">+ 500</button><button class="btn ghost" type="button" data-sg="0">Effacer</button><span><span class="readout" id="sgN">0</span> <span class="note">atomes au bout</span></span><span><span class="note">« + » prévu</span> <b id="sgT" class="lab" style="font-size:16px"></b></span></div>
<p class="note" style="margin-top:10px">Le 1ᵉʳ aimant garde les atomes « + » selon la verticale, le 2ᵉ garde ceux qui sortent « + » selon son axe. Le 3ᵉ mesure. Probabilités : cos²(θ/2), où θ est l'angle entre deux axes successifs.</p>`),init:()=>{SG.a2=90;SG.a3=0;SG.counts=[0,0];SG.n=0;document.getElementById('sgA2').value=90;sgDraw();}};
document.addEventListener('change',e=>{if(e.target.id==='sgA2'||e.target.id==='sgA3'){SG.a2=+document.getElementById('sgA2').value;SG.a3=+document.getElementById('sgA3').value;SG.counts=[0,0];SG.n=0;sgDraw();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-sg]');if(!t||!document.getElementById('sgCv'))return;const v=+t.dataset.sg;if(v===0){SG.counts=[0,0];SG.n=0;sgDraw();}else sgShoot(v);});

/* effet tunnel */
function tuDraw(){const cv=document.getElementById('tuCv');if(!cv)return;const {c,w,h}=fit(cv,W0(cv)>600?.36:.62);const a=+document.getElementById('tuA').value,dV=+document.getElementById('tuV').value,p=document.getElementById('tuP').value;
  const m=p==='e'?me:p==='p'?1.6726e-27:1.6605e-22;const kap=Math.sqrt(2*m*dV*eV)/hb;const T=Math.exp(-2*kap*a*1e-9);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const bx=w*.45,bw=Math.max(6,Math.min(w*.3,a/2*w*.3)),base=h*.78;c.fillStyle='rgba(255,255,255,.18)';c.fillRect(bx,h*.15,bw,base-h*.15);
  const amp=h*.25,k=0.09;c.strokeStyle=css('--acc');c.lineWidth=3;c.beginPath();for(let x=0;x<=w;x+=2){let A;if(x<bx)A=amp;else if(x<bx+bw){A=amp*Math.pow(Math.max(T,1e-12),(x-bx)/bw/2);}else A=amp*Math.sqrt(Math.max(T,0));const y=base-amp-Math.sin(x*k)*A;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.fillText('barrière : '+nf(a,2)+' nm',bx,h*.12);
  document.getElementById('tuT').textContent=T>1e-3?nf(T*100,T>.1?1:3)+' %':sci(T);document.getElementById('tuK').textContent=nf(kap*1e-9,2)+' nm⁻¹';}
window.SIMS.tunnel={html:()=>box('simTU','Simulation','Fais traverser une barrière',`<canvas id="tuCv" aria-label="Onde traversant une barrière ; amplitude transmise"></canvas>
<div class="ctrls"><label>Particule ${sel('tuP',[['e','Électron'],['p','Proton'],['m','Molécule de 100 000 u']])}</label><label>Épaisseur <input type="range" id="tuA" min="0.05" max="2" step="0.05" value="0.5"></label><label>Énergie manquante <input type="range" id="tuV" min="0.1" max="5" step="0.1" value="1"></label></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">probabilité de passage</span><br><span class="readout" id="tuT"></span></span><span><span class="note">κ (décroissance dans la barrière)</span><br><span class="readout" id="tuK"></span></span></div>
<p class="note" style="margin-top:10px">Approximation T ≈ e^(−2κa), valable pour une barrière épaisse ; l'énergie manquante est en électronvolts. Essaie le proton : 1 836 fois plus lourd que l'électron, il passe beaucoup moins bien.</p>`),init:tuDraw};
document.addEventListener('input',e=>{if(e.target.id==='tuA'||e.target.id==='tuV')tuDraw();});document.addEventListener('change',e=>{if(e.target.id==='tuP')tuDraw();});
window.addEventListener('resize',()=>{dbDraw();puDraw();sgDraw();tuDraw();});
})();

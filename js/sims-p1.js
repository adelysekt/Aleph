/* Simulations de la partie 1 : corps noir, effet photoélectrique, atome de Bohr. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const wl=l=>window.SCH.wl(l);
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
window.SIMS=window.SIMS||{};

/* corps noir */
const bbColor=Tk=>{const t=Tk/100;let r,g,b;r=t<=66?255:329.7*Math.pow(t-60,-.1332);g=t<=66?99.47*Math.log(t)-161.1:288.1*Math.pow(t-60,-.0755);b=t>=66?255:t<=19?0:138.5*Math.log(t-10)-305;const c=x=>Math.max(0,Math.min(255,Math.round(x)));return `rgb(${c(r)},${c(g)},${c(b)})`;};
function cnDraw(){const cv=document.getElementById('cnCv');if(!cv)return;const Tk=+document.getElementById('cnT').value,showRJ=document.getElementById('cnRJ').checked;
  const {c,w,h}=fit(cv,w0(cv)>600?.42:.66);const P=window.SCH.planck,RJ=window.SCH.rj;const x0=40,x1=w-12,y0=h-30,y1=16,L0=100,L1=3000;const X=l=>x0+(l-L0)/(L1-L0)*(x1-x0);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  for(let l=380;l<750;l+=3){c.fillStyle=wl(l);c.globalAlpha=.22;c.fillRect(X(l),y1,X(l+3)-X(l)+.5,y0-y1);}c.globalAlpha=1;
  const mx=P(2.898e-3/Tk,Tk),Y=v=>y0-v/mx*(y0-y1-10);
  if(showRJ){c.strokeStyle='rgba(255,255,255,.6)';c.setLineDash([6,5]);c.lineWidth=2;c.beginPath();let st=false;for(let l=L0+20;l<=L1;l+=6){const y=Y(RJ(l*1e-9,Tk));if(y<y1){continue;}st?c.lineTo(X(l),y):(c.moveTo(X(l),y),st=true);}c.stroke();c.setLineDash([]);}
  c.strokeStyle=css('--acc');c.lineWidth=3;c.beginPath();for(let l=L0;l<=L1;l+=4){const y=Y(P(l*1e-9,Tk));l===L0?c.moveTo(X(l),y):c.lineTo(X(l),y);}c.stroke();
  const lp=2.898e6/Tk;if(lp<L1){c.fillStyle='#fff';c.beginPath();c.arc(X(lp),Y(mx),5,0,7);c.fill();}
  c.fillStyle='rgba(255,255,255,.75)';c.font='12px Inter, sans-serif';[500,1000,1500,2000,2500,3000].forEach(l=>c.fillText(l>=1000?nf(l/1000,1).replace(',0','')+' µm':l+' nm',X(l)-16,h-10));
  document.getElementById('cnTv').textContent=nf(Tk,0)+' K';document.getElementById('cnL').textContent=lp<1000?Math.round(lp)+' nm':nf(lp/1000,2)+' µm';
  document.getElementById('cnP').textContent='× '+nf(Math.pow(Tk/5772,4),Tk<2000?3:2);document.getElementById('cnC').style.background=bbColor(Tk);}
const w0=cv=>cv.clientWidth||600;
window.SIMS.corpsnoir={html:()=>box('simCN','Simulation','Chauffe un corps noir',`<canvas id="cnCv" aria-label="Spectre du corps noir à la température choisie"></canvas>
<div class="ctrls"><label>Température <input type="range" id="cnT" min="1000" max="12000" step="100" value="5800"></label><label><input type="checkbox" id="cnRJ" checked> Prédiction classique</label></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">température</span><br><span class="readout" id="cnTv"></span></span><span><span class="note">pic d'émission</span><br><span class="readout" id="cnL"></span></span><span><span class="note">puissance / Soleil</span><br><span class="readout" id="cnP"></span></span><span><span class="note">couleur perçue (approx.)</span><br><span id="cnC" style="display:inline-block;width:64px;height:30px;border:2px solid var(--ink)"></span></span></div>
<p class="note" style="margin-top:10px">Courbe calculée avec la loi de Planck. La puissance rayonnée croît comme T⁴ (loi de Stefan-Boltzmann) : un corps deux fois plus chaud rayonne seize fois plus. Couleur perçue : approximation.</p>`),init:cnDraw};
document.addEventListener('input',e=>{if(e.target.id==='cnT')cnDraw();});document.addEventListener('change',e=>{if(e.target.id==='cnRJ')cnDraw();});

/* effet photoélectrique */
const PE={raf:null,parts:[],t:0};
const METALS={cs:['Césium',2.1],na:['Sodium',2.3],zn:['Zinc',4.3],cu:['Cuivre',4.7]};
function peState(){const l=+document.getElementById('peL').value,I=+document.getElementById('peI').value,m=METALS[document.getElementById('peM').value];const E=1239.84/l,Ek=E-m[1];return {l,I,m,E,Ek};}
function peUpdate(){const s=peState();document.getElementById('peLv').textContent=s.l+' nm';document.getElementById('peE').textContent=nf(s.E,2)+' eV';document.getElementById('peK').textContent=s.Ek>0?nf(s.Ek,2)+' eV':'aucun électron';}
function peLoop(){const cv=document.getElementById('peCv');if(!cv){cancelAnimationFrame(PE.raf);PE.raf=null;return;}const s=peState();const {c,w,h}=fit(cv,w0(cv)>600?.36:.6);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const px=w*.62;c.fillStyle='#C9D2DE';c.fillRect(px,10,18,h-20);c.fillStyle='rgba(255,255,255,.85)';c.font='600 12px Inter, sans-serif';c.fillText(s.m[0],px-4,h-4);
  const col=s.l>=380&&s.l<=750?wl(s.l):(s.l<380?'#B79BFF':'#9B2B1E');c.strokeStyle=col;c.lineWidth=2;PE.t+=1;
  const nRays=Math.max(1,Math.round(s.I/12));for(let i=0;i<nRays;i++){const y=20+i*(h-40)/nRays;c.beginPath();for(let x=0;x<px;x+=3){const yy=y+Math.sin((x-PE.t*3)/Math.max(4,s.l/40))*5;x?c.lineTo(x,yy):c.moveTo(x,yy);}c.globalAlpha=.65;c.stroke();}c.globalAlpha=1;
  if(s.Ek>0&&Math.random()<s.I/100){PE.parts.push({x:px+20,y:20+Math.random()*(h-40),v:1+Math.sqrt(s.Ek)*2.4,a:(Math.random()-.5)*.8});}
  c.fillStyle=css('--acc2');PE.parts.forEach(p=>{p.x+=p.v*Math.cos(p.a);p.y+=p.v*Math.sin(p.a);c.beginPath();c.arc(p.x,p.y,4,0,7);c.fill();});PE.parts=PE.parts.filter(p=>p.x<w+10&&p.y>-10&&p.y<h+10);
  if(s.Ek<=0){c.fillStyle='rgba(255,255,255,.8)';c.font='600 14px Inter, sans-serif';c.fillText('Sous le seuil : rien ne sort',px+28,h/2);}
  PE.raf=requestAnimationFrame(peLoop);}
window.SIMS.photo={html:()=>box('simPE','Simulation','Éclaire une plaque de métal',`<canvas id="peCv" aria-label="Lumière frappant une plaque de métal ; électrons éjectés"></canvas>
<div class="ctrls"><label>Longueur d'onde <input type="range" id="peL" min="200" max="750" step="5" value="450"></label><label>Intensité <input type="range" id="peI" min="5" max="100" step="5" value="50"></label>
<label>Métal <select id="peM" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px"><option value="cs">Césium (≈ 2,1 eV)</option><option value="na">Sodium (≈ 2,3 eV)</option><option value="zn">Zinc (≈ 4,3 eV)</option><option value="cu">Cuivre (≈ 4,7 eV)</option></select></label></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">longueur d'onde</span><br><span class="readout" id="peLv"></span></span><span><span class="note">énergie d'un photon</span><br><span class="readout" id="peE"></span></span><span><span class="note">énergie max. d'un électron</span><br><span class="readout" id="peK"></span></span></div>
<p class="note" style="margin-top:10px">Essaie : en rouge sur le zinc, monte l'intensité au maximum, rien ne sort. Passe dans l'ultraviolet : les électrons jaillissent, et l'intensité ne change que leur nombre. Travaux d'extraction approximatifs.</p>`),init:()=>{PE.parts=[];peUpdate();if(!PE.raf)peLoop();}};
document.addEventListener('input',e=>{if(['peL','peI'].includes(e.target.id))peUpdate();});document.addEventListener('change',e=>{if(e.target.id==='peM'){PE.parts=[];peUpdate();}});

/* atome de Bohr */
const BO={up:3,lo:2};
function boDraw(){const cv=document.getElementById('boCv');if(!cv)return;const {c,w,h}=fit(cv,w0(cv)>600?.5:.95);c.fillStyle=css('--scene');c.fillRect(0,0,w,h);
  const narrow=w<520,cx=narrow?w/2:w*.3,cy=narrow?h*.36:h/2,sc=Math.min(narrow?w*.45:w*.27,narrow?h*.34:h*.45)/36;
  for(let n=1;n<=6;n++){c.beginPath();c.arc(cx,cy,n*n*sc,0,7);c.strokeStyle=n===BO.up||n===BO.lo?css('--acc'):'rgba(255,255,255,.28)';c.lineWidth=n===BO.up||n===BO.lo?2.5:1;c.stroke();}
  c.fillStyle=css('--acc2');c.beginPath();c.arc(cx,cy,5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cx+BO.lo*BO.lo*sc,cy,5,0,7);c.fill();
  const R=1.09678e7,inv=R*(1/(BO.lo*BO.lo)-1/(BO.up*BO.up)),lam=1e9/inv,E=13.6*(1/(BO.lo*BO.lo)-1/(BO.up*BO.up));
  const col=lam>=380&&lam<=750?wl(lam):lam<380?'#B79BFF':'#C0503A';
  const bx=narrow?20:w*.58,bw=narrow?w-40:w*.38,by=narrow?h*.8:h*.55;c.fillStyle='#05080F';c.fillRect(bx,by,bw,36);for(let l=380;l<750;l+=2){c.fillStyle=wl(l);c.globalAlpha=.25;c.fillRect(bx+(l-380)/370*bw,by,bw/185+.5,36);}c.globalAlpha=1;
  if(lam>=380&&lam<=750){c.fillStyle=col;c.fillRect(bx+(lam-380)/370*bw-2,by-6,5,48);}
  c.fillStyle='#fff';c.font='600 13px Inter, sans-serif';c.fillText('spectre visible',bx,by+56);c.fillText(lam<380?'← ultraviolet : invisible':lam>750?'infrarouge : invisible →':'',bx,by-12);
  document.getElementById('boT').textContent='n = '+BO.up+' → n = '+BO.lo;document.getElementById('boL').textContent=lam<1000?nf(lam,1)+' nm':nf(lam/1000,2)+' µm';document.getElementById('boE').textContent=nf(E,2)+' eV';
  document.getElementById('boS').textContent=BO.lo===1?'Lyman (ultraviolet)':BO.lo===2?'Balmer (visible)':'Paschen (infrarouge)';}
window.SIMS.bohr={html:()=>box('simBO','Simulation','Fais sauter l\'électron',`<canvas id="boCv" aria-label="Orbites de Bohr et raie émise"></canvas>
<div class="ctrls"><span class="note">Départ</span><span class="seg" role="group" aria-label="Niveau de départ">${[2,3,4,5,6].map(n=>`<button type="button" data-bu="${n}" aria-pressed="${n===3}" ${n<=2?'disabled':''}>${n}</button>`).join('')}</span><span class="note">Arrivée</span><span class="seg" role="group" aria-label="Niveau d'arrivée">${[1,2,3].map(n=>`<button type="button" data-bl="${n}" aria-pressed="${n===2}">${n}</button>`).join('')}</span></div>
<div class="ctrls" style="gap:18px 28px"><span><span class="note">saut</span><br><span class="readout" id="boT"></span></span><span><span class="note">longueur d'onde émise</span><br><span class="readout" id="boL"></span></span><span><span class="note">énergie du photon</span><br><span class="readout" id="boE"></span></span><span><span class="note">série</span><br><b id="boS" class="lab" style="font-size:15px"></b></span></div>
<p class="note" style="margin-top:10px">Calcul avec la formule de Rydberg (R ≈ 1,0968 × 10⁷ m⁻¹ pour l'hydrogène), longueurs d'onde dans le vide : 656,5 nm pour Hα, soit 656,3 nm dans l'air. Les orbites sont dessinées avec un rayon proportionnel à n², comme dans le modèle de Bohr ; la mécanique quantique les a remplacées par des nuages de probabilité.</p>`),init:boDraw};
document.addEventListener('click',e=>{const t=e.target.closest('[data-bu],[data-bl]');if(!t||!document.getElementById('boCv'))return;
  if(t.dataset.bu){const v=+t.dataset.bu;if(v<=BO.lo)return;BO.up=v;}else{const v=+t.dataset.bl;if(v>=BO.up)BO.up=Math.min(6,v+1);BO.lo=v;}
  document.querySelectorAll('[data-bu]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.bu===BO.up?'true':'false');b.disabled=+b.dataset.bu<=BO.lo;});
  document.querySelectorAll('[data-bl]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.bl===BO.lo?'true':'false'));boDraw();});
window.addEventListener('resize',()=>{cnDraw();boDraw();});
})();

/* Simulations du module Astrophysique. */
(function(){
'use strict';
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim()||'#fff';
const fit=(cv,ratio)=>{const w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(w*ratio*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h:w*ratio};};
const W0=cv=>cv.clientWidth||600;
const nf=(x,d)=>x.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const box=(id,title,sub,body)=>`<div class="sim" id="${id}"><div class="sh"><span class="lab">${title}</span><span class="ui" style="font-size:13px">${sub}</span></div><div class="sb">${body}</div></div>`;
const sel=(id,opts)=>`<select id="${id}" style="min-height:40px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:inherit;padding:4px 8px">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
window.SIMS=window.SIMS||{};

/* ---------- 1.1 : la distance par une céphéide ---------- */
/* Loi de Leavitt en bande V : M = −2,43 (log P − 1) − 4,05 (Benedict et al. 2007). Extinction négligée. */
const GAL={lmc:['Grand Nuage de Magellan',49.6e3],smc:['Petit Nuage de Magellan',62e3],m31:['Andromède (M31)',765e3],m100:['Galaxie M100',17e6]};
const CE={g:'lmc',P:10,t0:0,raf:0};
const Mv=P=>-2.43*(Math.log10(P)-1)-4.05;
const appm=(P,d)=>Mv(P)+5*Math.log10(d/10);
const lyr=pc=>pc*3.2616;
function fmtD(pc){const ly=lyr(pc);return ly>=1e6?nf(ly/1e6,ly>=1e7?0:1)+' millions d\'a.l.':nf(ly/1e3,0)+' 000 a.l.';}
function ceDraw(ts){const cv=document.getElementById('ceCv');if(!cv){cancelAnimationFrame(CE.raf);return;}const narrow=W0(cv)<560;const {c,w,h}=fit(cv,narrow?.75:.36);
  c.fillStyle=css('--scene');c.fillRect(0,0,w,h);const acc=css('--acc'),acc2=css('--acc2');
  const t=(ts||0)/1000,ph=((t/(CE.P/4))%1+1)%1;/* 1 jour simulé = 0,25 s */
  const light=ph<.15?ph/.15:1-(ph-.15)/.85;/* courbe en dents de scie */
  const sx=narrow?w*.22:w*.13,sy=h*.45,rad=(narrow?26:30)*(1+.25*light);
  const gr=c.createRadialGradient(sx,sy,2,sx,sy,rad*2.2);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.35,acc2);gr.addColorStop(1,'rgba(0,0,0,0)');
  c.globalAlpha=.55+.45*light;c.fillStyle=gr;c.beginPath();c.arc(sx,sy,rad*2.2,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#fff';c.font='600 12px Inter, sans-serif';c.textAlign='center';c.fillText('céphéide',sx,h-14);
  /* courbe de lumière */
  const x0=narrow?w*.42:w*.28,x1=w-16,y0=h*.18,y1=h*.72;c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.strokeStyle=acc;c.lineWidth=2.5;c.beginPath();const span=CE.P*3;for(let i=0;i<=200;i++){const tt=i/200*span,p=((tt/CE.P)%1),l=p<.15?p/.15:1-(p-.15)/.85;const x=x0+(x1-x0)*i/200,y=y1-(y1-y0)*(.1+.8*l);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  const cur=((t/(CE.P/4))%3+3)%3/3;c.fillStyle=acc2;c.beginPath();c.arc(x0+(x1-x0)*cur,y1-(y1-y0)*(.1+.8*light),5,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';c.textAlign='left';c.fillText('éclat',x0+4,y0-6);c.textAlign='right';c.fillText('temps : trois périodes de '+nf(CE.P,1)+' jours',x1,y1+18);
  CE.raf=requestAnimationFrame(ceDraw);}
function ceUpd(){const d=GAL[CE.g][1],m=appm(CE.P,d),M=Mv(CE.P);
  document.getElementById('ceP').textContent=nf(CE.P,1)+' j';document.getElementById('ceM').textContent=nf(M,2);
  document.getElementById('cem').textContent=nf(m,2);document.getElementById('ceD').textContent=fmtD(d);
  document.getElementById('ceN').textContent=m>26?"Trop faible pour la plupart des télescopes : il faut Hubble ou JWST.":m>20?"Accessible aux grands télescopes.":"Visible avec un télescope moyen.";}
window.SIMS.cepheide={html:()=>box('simCE','Simulation','Mesure la distance d’une galaxie',`<canvas id="ceCv" aria-label="Céphéide pulsante et sa courbe de lumière"></canvas>
<div class="ctrls"><label>Galaxie ${sel('ceG',Object.keys(GAL).map(k=>[k,GAL[k][0]]))}</label><label>Période de la céphéide <input type="range" id="ceR" min="3" max="60" step="0.5" value="10"></label></div>
<div class="ctrls" style="gap:18px 26px"><span><span class="note">1 · période mesurée</span><br><span class="readout" id="ceP"></span></span><span><span class="note">2 · magnitude absolue (loi de Leavitt)</span><br><span class="readout" id="ceM"></span></span><span><span class="note">3 · magnitude apparente mesurée</span><br><span class="readout" id="cem"></span></span><span><span class="note">4 · distance déduite</span><br><span class="readout" id="ceD"></span></span></div>
<p class="note" style="margin-top:8px" id="ceN"></p>
<p class="note" style="margin-top:10px">La période donne la magnitude absolue M, c'est-à-dire la luminosité réelle. L'écart avec la magnitude apparente m mesurée au télescope donne la distance : d = 10^((m − M + 5) / 5) parsecs. Calcul avec la loi de Leavitt calibrée par les parallaxes du télescope Hubble (Benedict et al., 2007), sans tenir compte de la poussière, qui en pratique atténue la lumière et doit être corrigée.</p>`),init:()=>{CE.g='lmc';CE.P=10;ceUpd();cancelAnimationFrame(CE.raf);CE.raf=requestAnimationFrame(ceDraw);}};
document.addEventListener('input',e=>{if(e.target.id==='ceR'){CE.P=+e.target.value;ceUpd();}});
document.addEventListener('change',e=>{if(e.target.id==='ceG'){CE.g=e.target.value;ceUpd();}});
})();

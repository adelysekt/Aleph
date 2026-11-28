/* Scènes et infographies dessinées en SVG.
   Couleurs : variables du thème (--ink, --acc, --scene…), donc clair et sombre et couleur du module.
   Chaque infographie existe en deux mises en page : large (≥ 640 px) et étroite (téléphone). */
(function(){
'use strict';
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const R=seed=>{let s=seed>>>0||1;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=(x,y,s,a)=>`<text x="${x}" y="${y}" ${a||''}>${s}</text>`;
const f1=x=>Math.round(x*10)/10;
/* distribution d'interférence à deux fentes (unités réduites) */
const fringe=(u,k)=>{const env=Math.exp(-u*u/2.2);return env*Math.cos(k*u)**2;};
const twoBumps=u=>Math.exp(-((u-.9)**2)/.5)+Math.exp(-((u+.9)**2)/.5);
function sample(rnd,f,n,lo,hi,max){const o=[];let g=0;while(o.length<n&&g<n*80){g++;const u=lo+(hi-lo)*rnd();if(rnd()*max<f(u))o.push(u);}return o;}

/* ---------- SCÈNES (fonds sombres : couleurs fixes claires + accent) ---------- */
const SC={};
SC.covers={};
SC.cover=(id,narrow)=>{
  if(SC.covers[id])return SC.covers[id](narrow);
  const r=R(H(id+'cov')),W=1200,Hh=760,cx=narrow?600:985,nb=narrow?6:3,sp=narrow?44:42,y0=narrow?60:90,y1=narrow?600:520;let g='';
  g+=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<80;i++){g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh*.7)}" r="${f1(.6+r()*1.4)}" fill="#fff" opacity="${f1(.2+r()*.5)}"/>`;}
  for(let i=-nb;i<=nb;i++){const op=Math.cos(i*.62)**2*Math.exp(-i*i/(nb*nb*.9));for(let k=0;k<6;k++){const ya=y0+(y1-y0)*k/6;g+=`<rect class="pop" style="animation-delay:${(.1+Math.abs(i)*.06+k*.03).toFixed(2)}s" x="${cx+i*sp-11}" y="${f1(ya)}" width="22" height="${f1((y1-y0)/6+.5)}" fill="var(--acc)" opacity="${(op*.85*(k<4?1:k===4?.6:.3)).toFixed(2)}"/>`;}}
  sample(r,u=>Math.cos(u*.62)**2*Math.exp(-u*u/(nb*nb*.9)),narrow?380:300,-nb-.5,nb+.5,1).forEach(u=>{g+=`<circle cx="${f1(cx+u*sp)}" cy="${f1(y0+r()*(y1-y0))}" r="${f1(1.2+r()*1.6)}" fill="#fff" opacity="${f1(.35+r()*.5)}"/>`;});
  const py=narrow?230:250;
  g+=`<g fill="none" stroke="#fff">${[22,48,82,124].map((rr,i)=>`<circle class="dr" style="animation-delay:${i*.15}s" cx="${cx}" cy="${py}" r="${rr}" stroke-width="${(1.6-i*.3).toFixed(1)}" opacity="${(.8-i*.17).toFixed(2)}"/>`).join('')}</g><circle cx="${cx}" cy="${py}" r="10" fill="#fff"/>`;
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;
};
SC.covers.home=(narrow)=>{ /* accueil : la constellation des modules, dans l'ordre du parcours */
  const r=R(H('homecov')),W=1200,Hh=760;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<170;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh*.82)}" r="${f1(.5+r()*1.4)}" fill="#fff" opacity="${f1(.15+r()*.55)}"/>`;
  const M=window.MODULES||[],U=window.UPCOMING||[];
  const fond=[...M.filter(m=>(m.ray||'fond')==='fond').map(m=>({ac:m.ac,on:1})),...U.filter(u=>u.ray!=='gq'&&!M.some(m=>m.id===u.id)).map(u=>({ac:u.ac,on:0}))];
  const gq=U.filter(u=>u.ray==='gq');
  const cx=narrow?600:900,cy=narrow?270:290,n=fond.length;
  const P=fond.map((f,i)=>{const t=i/(Math.max(1,n-1)),a=-2.6+t*4.6,rr=narrow?150+t*230:80+t*190;return [cx+Math.cos(a)*rr*(narrow?1.3:1.1),cy+Math.sin(a)*rr*(narrow?.85:.95)];});
  let d='';P.forEach((p,i)=>{d+=(i?' L':'M')+f1(p[0])+' '+f1(p[1]);});
  g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 7" opacity=".55"/>`;
  gq.forEach((q,i)=>{const a=i/gq.length*6.283+.4,rr=narrow?460:300,x=cx+Math.cos(a)*rr*(narrow?1.2:1),y=cy+Math.sin(a)*rr*(narrow?.5:.75);if(y>Hh-150||y<40||(!narrow&&x<720))return;
    g+=`<g class="pop" style="animation-delay:${(1+i*.06).toFixed(2)}s"><rect x="${f1(x-7)}" y="${f1(y-7)}" width="14" height="14" transform="rotate(45 ${f1(x)} ${f1(y)})" fill="none" stroke="${q.ac}" stroke-width="1.6" opacity=".85"/></g>`;});
  fond.forEach((f,i)=>{const [x,y]=P[i],rad=(f.on?20:9)*(narrow?1.5:1);
    g+=`<g class="pop" style="animation-delay:${(.3+i*.09).toFixed(2)}s">${f.on?`<circle cx="${f1(x)}" cy="${f1(y)}" r="${rad+14}" fill="none" stroke="${f.ac}" stroke-width="1.4" opacity=".6"/>`:''}<circle cx="${f1(x)}" cy="${f1(y)}" r="${rad}" fill="${f.on?f.ac:'none'}" stroke="${f.ac}" stroke-width="2"/></g>`;});
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;};
SC.issue=(id,sc,ac)=>{ /* petites couvertures du kiosque */
  const r=R(H(id)),W=300,Hh=380;let g=`<rect width="${W}" height="${Hh}" fill="${sc}"/>`;
  if(id==='quantique'){for(let i=-4;i<=4;i++){g+=`<rect x="${150+i*26-7}" y="30" width="14" height="230" fill="${ac}" opacity="${(Math.cos(i*.6)**2*.85).toFixed(2)}"/>`;}g+=`<circle cx="150" cy="120" r="6" fill="#fff"/><circle cx="150" cy="120" r="22" fill="none" stroke="#fff" opacity=".5"/>`;}
  else if(id==='gq-age'){for(let i=0;i<6;i++)g+=`<circle cx="150" cy="140" r="${20+i*22}" fill="none" stroke="${ac}" stroke-width="1.4" opacity="${(.9-i*.13).toFixed(2)}"/>`;for(let i=0;i<60;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*260)}" r="${f1(.5+r()*1.4)}" fill="#fff" opacity=".7"/>`;}
  else if(id==='evolution'||id==='gq-vie'){const br=(x,y,a,l,d)=>{if(d>6)return '';const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;return `<path d="M${f1(x)} ${f1(y)} L${f1(x2)} ${f1(y2)}" stroke="${ac}" stroke-width="${Math.max(1,6-d)}" opacity="${(1-d*.1).toFixed(2)}"/>`+br(x2,y2,a-.42,l*.76,d+1)+br(x2,y2,a+.38,l*.74,d+1);};g+=br(150,270,-Math.PI/2,70,0);}
  else if(id==='astro'){for(let i=0;i<70;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*300)}" r="${f1(.5+r()*1.3)}" fill="#fff" opacity="${f1(.3+r()*.5)}"/>`;for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%2?60:110;g+=`<line x1="150" y1="140" x2="${f1(150+Math.cos(a)*l)}" y2="${f1(140+Math.sin(a)*l)}" stroke="${ac}" stroke-width="${i%2?1.5:3}" opacity=".85"/>`;}g+=`<circle cx="150" cy="140" r="34" fill="${ac}"/><circle cx="150" cy="140" r="58" fill="none" stroke="${ac}" stroke-width="1.5" opacity=".5"/>`;}
  else if(id==='relat'){for(let i=0;i<9;i++){let d='',e='';for(let t=0;t<=300;t+=6){const dy=60*Math.exp(-((t-150)**2)/3000);d+=(t?' L':'M')+t+' '+f1(30+i*26+dy*(1-Math.abs(i-4)/5));e+=(t?' L':'M')+f1(30+i*30+(150-30-i*30)*.25*Math.exp(-((t-130)**2)/4000))+' '+f1(t*.85);}g+=`<path d="${d}" fill="none" stroke="${ac}" stroke-width="1.2" opacity=".7"/><path d="${e}" fill="none" stroke="${ac}" stroke-width="1.2" opacity=".5"/>`;}g+=`<circle cx="150" cy="150" r="22" fill="#fff"/>`;}
  else if(id==='maths'||id==='gq-maths'){const ph=(1+Math.sqrt(5))/2;let d='';for(let t=0;t<=4*Math.PI;t+=.08){const rr=3*Math.pow(ph,t*2/Math.PI);d+=(t?' L':'M')+f1(150+Math.cos(t)*rr)+' '+f1(130+Math.sin(t)*rr);}g+=`<path d="${d}" fill="none" stroke="${ac}" stroke-width="2.4"/>`;for(let k=3;k<=8;k++){let p='';for(let j=0;j<=k;j++){const a=j*2*Math.PI/k-Math.PI/2;p+=(j?' L':'M')+f1(150+Math.cos(a)*(30+k*12))+' '+f1(130+Math.sin(a)*(30+k*12));}g+=`<path d="${p}" fill="none" stroke="#fff" stroke-width="1" opacity="${(.15+k*.06).toFixed(2)}"/>`;}}
  else if(id==='chimie'){const hx=(x,y,s)=>{let p='';for(let j=0;j<=6;j++){const a=j*Math.PI/3+Math.PI/6;p+=(j?' L':'M')+f1(x+Math.cos(a)*s)+' '+f1(y+Math.sin(a)*s);}return p;};[[150,130,52],[240,78,30],[64,190,30]].forEach(([x,y,s],i)=>{g+=`<path d="${hx(x,y,s)}" fill="none" stroke="${i?'#fff':ac}" stroke-width="${i?1.4:3}"/>`;if(!i)g+=`<circle cx="150" cy="130" r="28" fill="none" stroke="${ac}" stroke-width="1.6" stroke-dasharray="4 5"/>`;});for(let j=0;j<6;j++){const a=j*Math.PI/3+Math.PI/6;g+=`<circle cx="${f1(150+Math.cos(a)*52)}" cy="${f1(130+Math.sin(a)*52)}" r="7" fill="${ac}"/>`;}}
  else if(id==='cellule'){g+=`<ellipse cx="150" cy="135" rx="120" ry="95" fill="${ac}" opacity=".18" stroke="${ac}" stroke-width="2.4"/><circle cx="160" cy="130" r="36" fill="${ac}" opacity=".55"/><circle cx="168" cy="124" r="9" fill="#fff"/>`;for(let i=0;i<14;i++){const a=r()*6.28,d=50+r()*55;g+=`<ellipse cx="${f1(150+Math.cos(a)*d)}" cy="${f1(135+Math.sin(a)*d*.75)}" rx="${f1(5+r()*8)}" ry="${f1(3+r()*4)}" fill="#fff" opacity="${f1(.3+r()*.5)}"/>`;}}
  else if(id==='terre'||id==='gq-continents'){for(let i=0;i<6;i++){let d='';for(let x=0;x<=300;x+=10)d+=(x?' L':'M')+x+' '+f1(60+i*34+Math.sin(x/40+i*.7)*10+(x>150?-i*3:0));d+=` L300 ${60+i*34+40} L0 ${60+i*34+40}Z`;g+=`<path d="${d}" fill="${i%2?ac:'#fff'}" opacity="${(.12+i*.1).toFixed(2)}"/>`;}g+=`<path d="M150 40 L162 260" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`;}
  else if(id==='neuro'||id==='gq-conscience'){const n=[];for(let i=0;i<18;i++)n.push([30+r()*240,30+r()*220]);n.forEach((p,i)=>{n.slice(i+1).forEach(q=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<85)g+=`<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${ac}" stroke-width="1.2" opacity=".55"/>`;});});n.forEach((p,i)=>{g+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${i%4?4:8}" fill="${i%4?ac:'#fff'}"/>`;});}
  else if(id==='gq-seuls'){for(let i=0;i<60;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*260)}" r="${f1(.5+r()*1.2)}" fill="#fff" opacity=".6"/>`;g+=`<circle cx="210" cy="90" r="34" fill="${ac}"/><ellipse cx="150" cy="150" rx="110" ry="34" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 6" opacity=".7"/><circle cx="62" cy="168" r="14" fill="#5FD3FF"/><circle cx="62" cy="168" r="14" fill="none" stroke="#fff" stroke-width="1"/>`;}
  else if(id==='gq-hasard'){[[90,110,-12],[195,150,14]].forEach(([x,y,rot])=>{g+=`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-48" y="-48" width="96" height="96" rx="14" fill="none" stroke="${ac}" stroke-width="2.6"/>`;const pts=x<150?[[-22,-22],[0,0],[22,22]]:[[-22,-22],[22,-22],[0,0],[-22,22],[22,22]];pts.forEach(([a,b])=>g+=`<circle cx="${a}" cy="${b}" r="7" fill="#fff"/>`);g+='</g>';});}
  else if(id==='ecologie'){for(let i=0;i<5;i++){let d='';for(let x=0;x<=300;x+=6)d+=(x?' L':'M')+x+' '+f1(70+i*40+Math.sin(x/(18+i*5)+i)*16);g+=`<path d="${d}" fill="none" stroke="${i%2?'#fff':ac}" stroke-width="${i%2?1.2:2.4}" opacity="${(.9-i*.12).toFixed(2)}"/>`;}}
  else {g+=`<circle cx="210" cy="80" r="40" fill="${ac}" opacity=".9"/>`;let d='M10 250';for(let x=10;x<=290;x+=10){d+=` L${x} ${f1(250-Math.exp((x-10)/80)*6-Math.sin(x/9)*5)}`;}g+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="3"/>`;}
  g+=`<defs><linearGradient id="fd${H(id)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc}" stop-opacity="0"/><stop offset=".55" stop-color="${sc}" stop-opacity=".92"/></linearGradient></defs><rect y="170" width="${W}" height="${Hh-170}" fill="url(#fd${H(id)})"/>`;
  g+=`<ellipse cx="60" cy="350" rx="140" ry="50" fill="#000" opacity=".25"/><ellipse cx="260" cy="365" rx="170" ry="55" fill="#000" opacity=".2"/>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
};
SC.scenes={};
SC.chapter=(id)=>{
  const W=1200,Hh=400,r=R(H(id));let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<40;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh)}" r="${f1(.5+r()*1.2)}" fill="#fff" opacity="${f1(.2+r()*.4)}"/>`;
  if(SC.scenes[id]){g+=SC.scenes[id](r,W,Hh);return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;}
  const wave=(x0,x1,y,a,k,env,col,sw,op)=>{let d='';for(let x=x0;x<=x1;x+=4){const u=(x-(x0+x1)/2)/((x1-x0)/2);const yy=y-a*Math.cos(k*u*6)*(env?Math.exp(-u*u*env):1);d+=(d?' L':'M')+x+' '+f1(yy);}return `<path class="dr" d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`;};
  if(id==='qa5'){
    for(let x=60;x<360;x+=28)g+=`<line x1="${x}" y1="40" x2="${x}" y2="360" stroke="var(--acc)" stroke-width="2" opacity=".35"/>`;
    g+=`<rect x="380" y="20" width="22" height="130" fill="#E8ECF3"/><rect x="380" y="172" width="22" height="56" fill="#E8ECF3"/><rect x="380" y="250" width="22" height="130" fill="#E8ECF3"/>`;
    [161,239].forEach((sy,j)=>{for(let k=1;k<11;k++)g+=`<path class="dr" style="animation-delay:${(k*.07).toFixed(2)}s" d="M${402} ${sy-k*34} A ${k*34} ${k*34} 0 0 1 ${402} ${sy+k*34}" fill="none" stroke="var(--acc)" stroke-width="1.6" opacity="${(.7-k*.05).toFixed(2)}"/>`;});
    g+=`<rect x="1040" y="20" width="10" height="360" fill="#E8ECF3" opacity=".8"/>`;
    let d='';for(let y=20;y<=380;y+=3){const u=(y-200)/60;d+=(d?' L':'M')+f1(1060+fringe(u,2.6)*110)+' '+y;}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;
    sample(r,u=>fringe(u,2.6),260,-3,3,1).forEach(u=>{g+=`<circle cx="${f1(1000+r()*36)}" cy="${f1(200+u*60)}" r="2" fill="#fff" opacity=".85"/>`;});
  }else if(id==='qa6'){
    g+=wave(140,1060,200,120,4.2,5.5,'var(--acc)',4,1);
    g+=wave(140,1060,200,120,4.2,5.5,'#fff',1,.25);
    g+=`<g stroke="#fff" stroke-width="2" fill="none"><path class="dr" d="M470 340 L470 360 L730 360 L730 340"/></g>${T(600,392,'Δx','fill="#fff" font-size="28" text-anchor="middle" class="tt"')}`;
    for(let i=0;i<9;i++){const a=-.5+i*.125,l=60+r()*70;g+=`<path class="dr" style="animation-delay:${(.5+i*.06).toFixed(2)}s" d="M1080 200 L${f1(1080+Math.cos(a)*l)} ${f1(200+Math.sin(a)*l*1.6)}" stroke="#fff" stroke-width="2" opacity=".7"/>`;}
    g+=T(1110,80,'Δp','fill="var(--acc)" font-size="34" class="tt"');
  }else{
    const k=H(id)%5;
    if(k===0){for(let i=0;i<5;i++)g+=`<ellipse class="dr" cx="600" cy="200" rx="${70+i*80}" ry="${(70+i*80)*.32}" fill="none" stroke="${i%2?'#fff':'var(--acc)'}" stroke-width="1.6" opacity=".8" transform="rotate(${-12+i*6} 600 200)"/>`;g+=`<circle cx="600" cy="200" r="16" fill="var(--acc)"/>`;}
    else if(k===1){for(let i=0;i<14;i++){const x=120+i*70;g+=`<rect class="pop" style="animation-delay:${(i*.04).toFixed(2)}s" x="${x}" y="60" width="${4+(i%3)*4}" height="280" fill="${i%4?'#fff':'var(--acc)'}" opacity="${(.3+r()*.6).toFixed(2)}"/>`;}}
    else if(k===2){g+=`<rect x="560" y="40" width="70" height="320" fill="#fff" opacity=".18"/>`+wave(80,560,200,90,3,0,'var(--acc)',3,1)+wave(630,1120,200,30,3,0,'var(--acc)',3,.8);}
    else if(k===3){g+=`<circle cx="600" cy="200" r="12" fill="#fff"/>`;[-1,1].forEach(s=>{g+=`<path class="dr" d="M600 200 L${600+s*460} ${200-s*60}" stroke="var(--acc)" stroke-width="3" stroke-dasharray="10 8"/><circle cx="${600+s*460}" cy="${200-s*60}" r="14" fill="var(--acc)"/>`;});}
    else {const br=(x,y,a,l,d)=>{if(d>6)return '';const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;return `<path class="dr" d="M${f1(x)} ${f1(y)} L${f1(x2)} ${f1(y2)}" stroke="${d%2?'#fff':'var(--acc)'}" stroke-width="2" opacity=".85"/>`+br(x2,y2,a-.35,l*.8,d+1)+br(x2,y2,a+.35,l*.8,d+1);};g+=br(120,200,0,150,0);}
  }
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
};

/* ---------- INFOGRAPHIES ---------- */
const FIG={};
const lab=(x,y,s,a)=>T(x,y,esc(s),`class="tl" font-size="15" fill="var(--ink)" ${a||''}`);
const small=(x,y,s,a)=>T(x,y,esc(s),`font-size="13.5" fill="var(--ink2)" ${a||''}`);
/* dispositif à deux fentes vu de dessus, dans une boîte w×h */
function slits(x,y,w,h,mode,seed){
  const r=R(seed);const cid='cl'+(seed%100000)+'_'+Math.round(x)+'_'+Math.round(y);let g=`<clipPath id="${cid}"><rect x="${x}" y="${y}" width="${w*.86-x+x}" height="${h}"/></clipPath>`;const bx=x+w*.32,sx=x+w*.86,cy=y+h/2;
  g+=`<circle cx="${x+14}" cy="${cy}" r="7" fill="var(--ink)"/>`;
  g+=`<rect x="${bx}" y="${y}" width="7" height="${h*.36}" fill="var(--ink)"/><rect x="${bx}" y="${y+h*.44}" width="7" height="${h*.12}" fill="var(--ink)"/><rect x="${bx}" y="${y+h*.64}" width="7" height="${h*.36}" fill="var(--ink)"/>`;
  g+=`<rect x="${sx}" y="${y}" width="5" height="${h}" fill="var(--ink3)"/>`;
  const s1=y+h*.40,s2=y+h*.60;
  if(mode==='balle'){for(let i=0;i<7;i++){const t=r();const ty=(r()<.5?s1:s2)+(r()-.5)*h*.25;g+=`<path d="M${x+14} ${cy} L${bx+3} ${(r()<.5?s1:s2)} L${sx} ${f1(ty)}" fill="none" stroke="var(--ink3)" stroke-width="1" opacity=".6"/>`;}}
  else{g+=`<g clip-path="url(#${cid})">`;[s1,s2].forEach(sy=>{for(let k=1;k<6;k++){const rr=k*(w*.1);g+=`<path class="dr" d="M${bx+7} ${f1(sy-rr)} A ${f1(rr)} ${f1(rr)} 0 0 1 ${bx+7} ${f1(sy+rr)}" fill="none" stroke="var(--acc-ink)" stroke-width="1.3" opacity="${(.8-k*.12).toFixed(2)}"/>`;}});g+='</g>';}
  /* résultat à droite de l'écran */
  const pw=w*.12,px=sx+8;let d='';
  const f=mode==='balle'?(u=>twoBumps(u)/1.05):(u=>fringe(u,3.2));
  for(let yy=y;yy<=y+h;yy+=2){const u=(yy-cy)/(h*.2);d+=(d?' L':'M')+f1(px+f(u)*pw)+' '+yy;}
  g+=`<path class="dr" d="${d}" fill="none" stroke="${mode==='balle'?'var(--ink)':'var(--acc2)'}" stroke-width="2.6"/>`;
  if(mode==='electron'){sample(r,u=>fringe(u,3.2),70,-2.6,2.6,1).forEach(u=>{g+=`<circle cx="${f1(sx-6-r()*10)}" cy="${f1(cy+u*h*.2)}" r="1.8" fill="var(--ink)"/>`;});}
  return g;
}
FIG['qa5-tri']=n=>{
  const cols=[['balle','Des billes','Deux tas, face aux fentes'],['onde','Des vagues','Des franges : bosses et creux'],['electron','Des électrons, un par un','Des points… qui dessinent des franges']];
  const W=n?360:900,cw=n?360:300,ch=n?190:230,Hh=n?cols.length*(ch+70)+10:ch+90;let g='';
  cols.forEach((c,i)=>{const x=n?0:i*cw,y=n?i*(ch+70):0;
    g+=`<g class="pop" style="animation-delay:${i*.25}s">${lab(x+8,y+22,c[1],c[0]==='electron'?'fill="var(--acc-ink)"':'')}${slits(x+8,y+36,cw-30,ch-20,c[0],H(c[0]))}${small(x+8,y+ch+40,c[2])}</g>`;});
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Billes, vagues et électrons à travers deux fentes">${g}</svg>`;
};
FIG['qa5-build']=n=>{
  const steps=[[14,'Quelques impacts'],[160,'Quelques centaines'],[900,'Quelques milliers'],[2600,'Des dizaines de milliers']];
  const per=n?2:4,pw=n?170:212,ph=n?190:250,gap=n?20:16,W=per*pw+(per-1)*gap,Hh=(n?2:1)*(ph+46);
  let g='';const r=R(7);
  steps.forEach((s,i)=>{const x=(i%per)*(pw+gap),y=Math.floor(i/per)*(ph+46);
    g+=`<rect x="${x}" y="${y}" width="${pw}" height="${ph}" fill="var(--scene)"/>`;
    sample(r,u=>fringe(u,2.9),s[0],-3,3,1).forEach(u=>{g+=`<circle cx="${f1(x+pw/2+u*pw/6.4)}" cy="${f1(y+6+r()*(ph-12))}" r="${s[0]>1000?1.1:1.8}" fill="#fff" opacity="${s[0]>1000?.75:.95}"/>`;});
    g+=n?small(x,y+ph+22,s[1],'font-weight="600" fill="var(--ink)"'):lab(x,y+ph+24,s[1]);});
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Construction des franges impact après impact">${g}</svg>`;
};
FIG['qa5-which']=n=>{
  const W=n?360:900,rowH=n?250:200,Hh=rowH*2+20;let g='';
  [['Sans information de chemin','|a₁ + a₂|²','on additionne les amplitudes : franges','onde'],['Avec un détecteur à une fente','|a₁|² + |a₂|²','on additionne les probabilités : deux taches','balle']].forEach((row,i)=>{
    const y=i*(rowH+20),sw=n?W:520;
    g+=`<g class="pop" style="animation-delay:${i*.3}s">${lab(0,y+20,row[0],i?'':'fill="var(--acc-ink)"')}${slits(0,y+32,sw-40,rowH-60,row[3],H(row[0]))}`;
    if(i===1){const bx=(sw-40)*.32;g+=`<g transform="translate(${f1(bx-34)} ${f1(y+32+(rowH-60)*.40-12)})"><rect width="26" height="24" rx="4" fill="var(--acc)"/><circle cx="13" cy="12" r="6" fill="none" stroke="var(--on-acc)" stroke-width="2"/><circle cx="13" cy="12" r="2.4" fill="var(--on-acc)"/></g>`;}
    const tx=n?0:sw+20,ty=n?y+rowH-6:y+90;
    g+=T(tx,ty,row[1],`class="fm" font-size="${n?28:42}" fill="var(--ink)"`)+small(tx,ty+(n?20:30),row[2])+'</g>';});
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="L'information de chemin efface les franges">${g}</svg>`;
};
FIG['qa5-scale']=n=>{
  const items=[[0.00055,'Électron','Jönsson 1961, Tonomura 1989'],[1.0087,'Neutron','Zeilinger et al., 1988'],[720,'Fullerène C₆₀','Arndt et al., 1999'],[25000,'Molécule de 2 000 atomes','Fein et al., 2019']];
  const W=n?360:900,Hh=n?470:300;let g='';
  const lo=-4,hi=5;
  if(!n){const X=v=>40+(Math.log10(v)-lo)/(hi-lo)*820,y0=200;
    g+=`<line class="dr" x1="40" y1="${y0}" x2="860" y2="${y0}" stroke="var(--ink)" stroke-width="2.5"/>`;
    for(let e=lo;e<=hi;e++){g+=`<line x1="${X(10**e)}" y1="${y0}" x2="${X(10**e)}" y2="${y0+8}" stroke="var(--ink)"/>`+T(X(10**e),y0+26,'10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]),'font-size="13" fill="var(--ink3)" text-anchor="middle"');}
    g+=T(860,y0+50,'masse, en unités de masse atomique (échelle logarithmique)','font-size="13" fill="var(--ink3)" text-anchor="end"');
    items.forEach((it,i)=>{const x=X(it[0]),rr=6+i*7,ly=i%2?y0-rr*2-30:y0-rr*2-92,anc=i===3?'end':'middle',lx=i===3?Math.min(x+rr,880):x;g+=`<g class="pop" style="animation-delay:${.3+i*.2}s"><circle cx="${f1(x)}" cy="${y0-rr-4}" r="${rr}" fill="${i===3?'var(--acc)':'var(--ink)'}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${f1(x)}" y1="${y0-rr*2-6}" x2="${f1(x)}" y2="${ly+6}" stroke="var(--ink3)" stroke-dasharray="2 3"/>${lab(lx,ly-20,it[1],`text-anchor="${anc}"`)}${small(lx,ly,it[2],`text-anchor="${anc}"`)}</g>`;});
  }else{const Y=v=>40+(Math.log10(v)-lo)/(hi-lo)*370,x0=60;
    g+=`<line class="dr" x1="${x0}" y1="40" x2="${x0}" y2="410" stroke="var(--ink)" stroke-width="2.5"/>`;
    for(let e=lo;e<=hi;e+=1){g+=`<line x1="${x0-8}" y1="${f1(Y(10**e))}" x2="${x0}" y2="${f1(Y(10**e))}" stroke="var(--ink)"/>`+T(x0-12,f1(Y(10**e))+4,'10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]),'font-size="12" fill="var(--ink3)" text-anchor="end"');}
    items.forEach((it,i)=>{const y=Y(it[0]),rr=5+i*4;g+=`<g class="pop" style="animation-delay:${.3+i*.2}s"><circle cx="${x0+18+rr}" cy="${f1(y)}" r="${rr}" fill="${i===3?'var(--acc)':'var(--ink)'}" stroke="var(--ink)" stroke-width="1.5"/>${lab(x0+60,y-2,it[1])}${small(x0+60,y+16,it[2])}</g>`;});
    g+=T(0,450,'masse en u, échelle logarithmique','font-size="12.5" fill="var(--ink3)"');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Des électrons aux grosses molécules : masses des objets ayant interféré">${g}</svg>`;
};
FIG['qa6-pairs']=n=>{
  const rows=[.35,.8,1.8];const W=n?360:900,rh=n?120:120,Hh=rows.length*rh+40;let g='';
  const cw=n?150:360,gx=n?210:520;
  g+=lab(0,18,'Position')+lab(gx,18,'Impulsion');
  const bell=(x,y,w,s,col)=>{let d='';for(let i=0;i<=80;i++){const u=(i/80-.5)*2;d+=(i?' L':'M')+f1(x+i/80*w)+' '+f1(y-Math.exp(-(u*u)/(2*s*s*.18))*70);}return `<path class="dr" d="${d}" fill="none" stroke="${col}" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="var(--line)" stroke-width="1.5"/>`;};
  rows.forEach((s,i)=>{const y=40+(i+1)*rh-14;
    g+=`<g class="pop" style="animation-delay:${i*.25}s">`+bell(0,y,cw,s,'var(--acc-ink)')+bell(gx,y,cw,1/s*.45,'var(--acc2)');
    g+=T(n?cw+30:cw+80,y-30,'×','font-size="34" fill="var(--ink3)" text-anchor="middle"')+(n?'':T(cw+80,y-6,'produit ≥ ħ/2','font-size="13" fill="var(--ink3)" text-anchor="middle"'))+'</g>';});
  g+=small(0,Hh-4,n?'Étroit d\'un côté, large de l\'autre.':'Un paquet étroit en position exige un large éventail d\'impulsions, et inversement.');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Paquets d'onde : largeur en position et en impulsion">${g}</svg>`;
};
FIG['qa6-micro']=n=>{
  const W=n?360:900,Hh=n?520:420;let g='';
  const cx=n?180:300,ey=n?380:330,ly=n?220:170,lw=n?150:200;
  g+=`<ellipse cx="${cx}" cy="${ly}" rx="${lw}" ry="20" fill="var(--acc)" opacity=".55" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<path class="dr" d="M${cx} ${ey} L${cx-lw} ${ly} M${cx} ${ey} L${cx+lw} ${ly}" stroke="var(--ink3)" stroke-dasharray="6 6" stroke-width="1.5" fill="none"/>`;
  let d='M'+(n?10:40)+' '+ey;for(let x=(n?10:40);x<=cx-14;x+=3)d+=' L'+x+' '+f1(ey+Math.sin((x)/6)*7);
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc2)" stroke-width="2.6"/>`;
  g+=`<circle cx="${cx}" cy="${ey}" r="9" fill="var(--ink)"/>`;
  for(let i=0;i<7;i++){const a=Math.PI/2+(-.55+i*.18);g+=`<path class="dr" style="animation-delay:${(.6+i*.05).toFixed(2)}s" d="M${cx} ${ey} L${f1(cx+Math.cos(a)*70)} ${f1(ey+Math.sin(a)*48)}" stroke="var(--ink)" stroke-width="2" opacity=".75"/>`;}
  g+=`<path d="M${cx-30} ${ey-40} A 40 40 0 0 1 ${cx+30} ${ey-40}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`+T(cx,ey-52,'ε','font-size="18" fill="var(--ink)" text-anchor="middle"');
  g+=`<path class="dr" d="M${cx} ${ly-24} L${cx} ${n?40:30}" stroke="var(--ink)" stroke-width="2"/><polygon points="${cx-7},${n?50:40} ${cx+7},${n?50:40} ${cx},${n?36:26}" fill="var(--ink)"/>`;
  const notes=[['Photon γ','courte longueur d\'onde λ : localisation fine'],['Lentille d\'ouverture ε','δx ≈ λ / sin ε'],['Recul de l\'électron','direction inconnue dans le cône : δp ≈ h sin ε / λ'],['Résultat','δx · δp ≈ h']];
  if(n){g+=small(0,ey-60,'photon γ')+small(cx+lw-60,ly-30,'lentille')+lab(0,ey+76,'δx ≈ λ / sin ε')+lab(0,ey+98,'δp ≈ h sin ε / λ')+T(0,ey+134,'δx · δp ≈ h','class="fm" font-size="30" fill="var(--ink)"');}
  else notes.forEach((nt,i)=>{const y=70+i*82;g+=`<g class="pop" style="animation-delay:${.4+i*.2}s">${lab(560,y,nt[0],i===3?'fill="var(--acc-ink)"':'')}${small(560,y+22,nt[1])}</g>`;});
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Le microscope à rayons gamma de Heisenberg">${g}</svg>`;
};
FIG['qa6-scale']=n=>{
  const rows=[['Électron dans un atome','Δx = 0,1 nm',5.8e5,'≈ 580 km/s'],['Atome de rubidium dans un piège','Δx = 1 µm',3.7e-4,'≈ 0,4 mm/s'],['Grain de poussière (1 microgramme)','Δx = 1 µm',5.3e-20,'≈ 5 × 10⁻²⁰ m/s'],['Balle de tennis (57 g)','Δx = 1 mm',9.3e-31,'≈ 10⁻³⁰ m/s']];
  const W=n?360:900,rh=n?84:64,Hh=rows.length*rh+50;let g='';
  const lo=-32,hi=7,x0=n?0:300,bw=n?340:560,X=v=>x0+(Math.log10(v)-lo)/(hi-lo)*bw;
  rows.forEach((r_,i)=>{const y=i*rh+(n?24:30);
    if(n){g+=lab(0,y,r_[0])+small(0,y+18,r_[1]);}else{g+=lab(0,y+6,r_[0])+small(0,y+26,r_[1]);}
    const by=n?y+28:y-8;
    g+=`<rect class="pop" style="animation-delay:${i*.15}s" x="${x0}" y="${by}" width="${f1(X(r_[2])-x0)}" height="22" fill="${i===0?'var(--acc)':'var(--ink)'}" opacity="${i===0?1:.85}"/>`+(X(r_[2])+130>W?T(f1(X(r_[2])-8),by+16,r_[3],`font-size="14" fill="var(--on-acc)" font-weight="700" text-anchor="end"`):T(f1(X(r_[2])+8),by+16,r_[3],`font-size="14" fill="var(--ink)" font-weight="600"`));});
  g+=small(x0,Hh-6,n?'Échelle logarithmique':'Vitesse minimale de flou, échelle logarithmique (de 10⁻³² à 10⁷ m/s)');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Flou minimal sur la vitesse selon la masse">${g}</svg>`;
};
FIG['qa6-lect']=n=>{
  const lanes=[['Relations de préparation','dispersion d\'un même état (théorème)',[[1927,'Kennard','σx·σp ≥ ħ/2'],[1929,'Robertson','toute paire A, B']]],['Erreur et perturbation','précision d\'un instrument (forme discutée)',[[1927,'Heisenberg','microscope γ'],[2003,'Ozawa','relation corrigée'],[2012,'Vienne','test sur neutrons'],[2013,'Busch, Lahti, Werner','autre définition']]]];
  const W=n?360:900;let g='',Hh;
  if(!n){Hh=300;lanes.forEach((L,i)=>{const y=i?220:90;g+=lab(0,y-52,L[0],i?'':'fill="var(--acc-ink)"')+small(0,y-32,L[1]);
      const xs=L[2].map((_,j)=>40+j*215);g+=`<line class="dr" x1="20" y1="${y}" x2="${xs[xs.length-1]+40}" y2="${y}" stroke="${i?'var(--acc2)':'var(--acc-ink)'}" stroke-width="3"/>`;
      L[2].forEach((p,j)=>{const x=xs[j];g+=`<g class="pop" style="animation-delay:${.3+j*.15}s"><circle cx="${x}" cy="${y}" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>${T(x+16,y+30,p[0],'class="tt" font-size="24" fill="var(--ink)"')}${T(x+16,y+50,esc(p[1]),'font-size="14" font-weight="600" fill="var(--ink)"')}${T(x+16,y+68,esc(p[2]),'font-size="13" fill="var(--ink3)"')}</g>`;});});}
  else{let y=20;lanes.forEach((L,i)=>{g+=lab(0,y,L[0],i?'':'fill="var(--acc-ink)"')+small(0,y+18,L[1]);y+=44;g+=`<line x1="12" y1="${y-8}" x2="12" y2="${y+(L[2].length-1)*50+4}" stroke="${i?'var(--acc2)':'var(--acc-ink)'}" stroke-width="3"/>`;L[2].forEach(p=>{g+=`<circle cx="12" cy="${y}" r="7" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>`+T(30,y+5,p[0]+' · '+esc(p[1]),'font-size="14" font-weight="600" fill="var(--ink)"')+small(30,y+23,p[2]);y+=50;});y+=24;});Hh=y;}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Deux familles de relations d'incertitude">${g}</svg>`;
};
const FIGMETA={
 'qa5-tri':{k:'Infographie',t:'Trois projectiles, trois écrans',c:"Des billes donnent deux tas ; des vagues, des franges. Des électrons envoyés un par un arrivent comme des billes, en points isolés, mais se répartissent comme des vagues.",s:"D'après la présentation de Feynman, Lectures vol. III, chap. 1"},
 'qa5-build':{k:'Expérience',t:'Les franges apparaissent point par point',c:"Reconstitution schématique de la construction des franges : chaque point est un électron. Le motif n'existe que dans la statistique.",s:"Schéma inspiré de Tonomura et al., Am. J. Phys. 57, 117 (1989) ; nombres de points illustratifs"},
 'qa5-which':{k:'Mécanisme',t:"Savoir par où il passe efface les franges",c:"Sans information de chemin, on additionne deux amplitudes puis on élève au carré : le terme croisé dessine les franges. Avec un détecteur, on additionne deux probabilités, et le terme croisé disparaît.",s:"Règle de Born ; complémentarité de Bohr"},
 'qa5-scale':{k:'Échelle',t:'De plus en plus gros, toujours quantique',c:"Masses des objets dont on a observé l'interférence, sur une échelle logarithmique : chaque graduation multiplie la masse par dix.",s:"Jönsson 1961 ; Zeilinger et al., Rev. Mod. Phys. 60 (1988) ; Arndt et al., Nature 401 (1999) ; Fein et al., Nature Physics 15 (2019)"},
 'qa6-pairs':{k:'Mécanisme',t:'Étroit ici, large là',c:"Pour un paquet d'onde gaussien, la largeur en position et la largeur en impulsion varient en sens inverse : leur produit ne descend jamais sous ħ/2.",s:"Relation de Kennard (1927)"},
 'qa6-micro':{k:"Expérience de pensée",t:'Le microscope de Heisenberg',c:"Pour voir l'électron, il faut qu'un photon rebondisse sur lui et traverse la lentille. On ne sait pas par quel bord de la lentille il est passé, donc on ignore le recul exact de l'électron.",s:"Heisenberg 1927 ; analyse dans J. Uffink, SEP"},
 'qa6-scale':{k:'Ordres de grandeur',t:"Énorme pour un électron, nul pour une balle",c:"Flou minimal sur la vitesse, Δv ≥ ħ / (2 m Δx), pour quatre objets. Les valeurs sont calculées ici avec ħ ≈ 1,055 × 10⁻³⁴ J·s.",s:"Calcul de la plateforme"},
 'qa6-lect':{k:'Frise',t:'Deux familles de relations',c:"On confond souvent deux énoncés : une borne sur la dispersion d'un état (théorème) et un compromis entre erreur de mesure et perturbation (dont la forme exacte est discutée).",s:"J. Uffink, SEP ; Erhart et al., Nature Physics 8 (2012)"}
};
window.figHTML=(id,narrow)=>{const m=FIGMETA[id];if(!FIG[id]||!m)return '';
  return `<figure class="fig" data-fig="${id}"><div class="fh"><span class="fk">${esc(m.k)}</span><span class="ft">${esc(m.t)}</span></div><div class="fsvg">${FIG[id](narrow)}</div><figcaption>${esc(m.c)}<span class="src">Source : ${esc(m.s)}</span></figcaption></figure>`;};

/* ---------- bandeau sous les titres de page ---------- */
window.ornHTML=key=>{
  const r=R(H(key)),k=H(key)%3;let g='';const C=['var(--acc-ink)','var(--ink)','var(--acc2)'];
  if(k===0){for(let i=0;i<5;i++){const rx=22+i*10,ry=Math.round(rx*(.22+r()*.3)),rot=Math.round(r()*180);g+=`<ellipse class="dr" style="animation-delay:${i*.1}s" cx="90" cy="60" rx="${rx}" ry="${ry}" transform="rotate(${rot} 90 60)" stroke="${C[i%3]}"/>`;}
    g+=`<path class="dr" d="M180 60 L1000 60" stroke="var(--acc-ink)" stroke-dasharray="2 7" stroke-width="2.4"/>`+[0,1,2,3].map(j=>`<circle class="pop" style="animation-delay:${.6+j*.1}s" cx="${300+j*190}" cy="60" r="${4+(j%2)*3}" fill="${C[j%3]}"/>`).join('');}
  else if(k===1){for(let i=0;i<4;i++){const y=60,a=14+r()*30;g+=`<path class="dr" style="animation-delay:${i*.1}s" d="M0 ${y} C 160 ${y-a}, 330 ${y+a}, 500 ${y} S 840 ${y-a}, 1000 ${y}" stroke="${C[i%3]}" ${i===1?'stroke-dasharray="2 7" stroke-width="2.4"':''}/>`;}}
  else{for(let i=0;i<8;i++){const rr=12+r()*26;g+=`<ellipse class="dr" style="animation-delay:${i*.08}s" cx="${50+i*125}" cy="60" rx="${(rr*1.8)|0}" ry="${(rr*.5)|0}" stroke="${C[i%3]}"/>`;}g+=`<path class="dr" d="M0 60 L1000 60" stroke="var(--acc-ink)" stroke-dasharray="2 7" stroke-width="2.2"/>`;}
  return `<div class="orn" aria-hidden="true"><svg viewBox="0 0 1000 120" preserveAspectRatio="xMinYMid meet" fill="none" stroke-width="1.8">${g}</svg></div>`;
};

/* ---------- carte des notions (viewBox calé sur la boîte englobante) ---------- */
const wrap=(s,n)=>{const w=String(s).split(' ');const L=[];let cur='';for(const x of w){if((cur+' '+x).trim().length>n&&cur){L.push(cur);cur=x;}else cur=(cur+' '+x).trim();}if(cur)L.push(cur);return L.slice(0,3);};
window.mapHTML=(c,narrow)=>{
  const N=(c.notions||[]).slice(0,7);if(N.length<2)return '';
  const cx=0,cy=0,RX=narrow?150:300,RY=narrow?230:150,fs=narrow?15:16,wr=narrow?14:18;let lines='',nodes='',x0=-60,x1=60,y0=-60,y1=60;
  N.forEach((n,i)=>{const a=-Math.PI/2+i*2*Math.PI/N.length,x=cx+Math.cos(a)*RX,y=cy+Math.sin(a)*RY;
    lines+=`<path class="dr" style="animation-delay:${i*.08}s" d="M0 0 L${x|0} ${y|0}" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="3 5"/>`;
    const L=wrap(n.t,wr),h=fs*1.3*L.length+16,w=Math.max(...L.map(l=>l.length))*fs*.58+26;
    x0=Math.min(x0,x-w/2);x1=Math.max(x1,x+w/2);y0=Math.min(y0,y-h/2);y1=Math.max(y1,y+h/2);
    nodes+=`<g class="pop" style="animation-delay:${.3+i*.08}s"><rect x="${(x-w/2)|0}" y="${(y-h/2)|0}" width="${w|0}" height="${h|0}" fill="var(--card)" stroke="${i%2?'var(--acc2)':'var(--ink)'}" stroke-width="2"/><title>${esc(n.d)}</title>${L.map((l,j)=>T(x|0,(y-h/2+fs*1.3*(j+1)+3)|0,esc(l),`text-anchor="middle" font-size="${fs}" font-weight="600" fill="var(--ink)"`)).join('')}</g>`;});
  const ctr=`<circle cx="0" cy="0" r="52" fill="var(--acc)"/>${T(0,8,esc(c.num),'class="tt" text-anchor="middle" font-size="26" fill="var(--on-acc)"')}`;
  return `<figure class="fig"><div class="fh"><span class="fk">Carte</span><span class="ft">Les notions du chapitre</span></div><div class="fsvg"><svg viewBox="${Math.floor(x0-10)} ${Math.floor(y0-10)} ${Math.ceil(x1-x0+20)} ${Math.ceil(y1-y0+20)}" role="img" aria-label="Carte des notions">${lines}${ctr}${nodes}</svg></div><figcaption>Survole ou touche une notion pour afficher sa définition.</figcaption></figure>`;
};

/* ---------- monogrammes des savant·es (jamais de portrait) ---------- */
window.monoSVG=(name)=>{const ws=name.replace(/\(.*$/,'').trim().split(/\s+/).filter(w=>/^[A-ZÀ-Ý]/.test(w)&&!/^[A-Z]\.$/.test(w));const ini=(ws[0]||' ')[0]+(ws.length>1?ws[ws.length-1][0]:'');const k=H(name)%3;
  const m=k===0?`<circle cx="40" cy="14" r="5" fill="var(--on-acc)"/>`:k===1?`<path d="M6 46 Q 27 30 48 46" fill="none" stroke="var(--on-acc)" stroke-width="2"/>`:`<rect x="38" y="38" width="10" height="10" fill="var(--on-acc)"/>`;
  return `<svg viewBox="0 0 54 54" aria-hidden="true"><rect width="54" height="54" fill="var(--acc)"/>${m}<text x="27" y="35" text-anchor="middle" class="tt" font-size="22" fill="var(--on-acc)">${esc(ini)}</text></svg>`;};

/* ---------- visuels des fiches d'actualité ---------- */
window.actuSVG=(vis,seed)=>{const r=R(H(seed)),W=480,Hh=240;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<30;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh)}" r="${f1(.5+r())}" fill="#fff" opacity=".4"/>`;
  if(vis==='photons'){g+=`<circle cx="240" cy="120" r="10" fill="#fff"/>`;[-1,1].forEach(s=>{let d=`M240 120`;for(let x=0;x<=200;x+=4)d+=` L${240+s*x} ${f1(120+Math.sin(x/7)*8)}`;g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="3"/><rect x="${240+s*205-14}" y="96" width="28" height="48" fill="#fff" opacity=".9"/>`;});g+=`<path d="M100 200 Q 240 150 380 200" fill="none" stroke="#fff" stroke-dasharray="3 6" stroke-width="2"/>`;}
  else if(vis==='virus'){for(let i=0;i<3;i++){const cx=110+i*130,cy=120+(i%2?-20:20),rr=40-i*6;let p='';for(let k=0;k<20;k++){const a=k/20*Math.PI*2;p+=`<line x1="${f1(cx+Math.cos(a)*rr)}" y1="${f1(cy+Math.sin(a)*rr)}" x2="${f1(cx+Math.cos(a)*(rr+12))}" y2="${f1(cy+Math.sin(a)*(rr+12))}" stroke="var(--acc)" stroke-width="2"/>`;}g+=p+`<polygon points="${[0,1,2,3,4,5].map(k=>{const a=k/6*Math.PI*2;return f1(cx+Math.cos(a)*rr)+','+f1(cy+Math.sin(a)*rr);}).join(' ')}" fill="var(--scene2)" stroke="#fff" stroke-width="2"/>`;}}
  else if(vis==='cristal'){for(let i=0;i<9;i++)for(let j=0;j<4;j++){const x=50+i*48,y=50+j*46;g+=`<circle class="pop" style="animation-delay:${((i+j)*.03).toFixed(2)}s" cx="${x}" cy="${y}" r="${f1(9+4*Math.cos(i*.8)**2)}" fill="var(--acc)" opacity="${f1(.4+.5*Math.cos(i*.8)**2)}"/>`;}let d='M20 230';for(let x=20;x<=460;x+=4)d+=` L${x} ${f1(215-Math.cos(x/30)**2*20)}`;g+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="2"/>`;}
  else if(vis==='attoseconde'){g+=`<path d="M180 20 L240 110 L300 20 Z" fill="#fff" opacity=".9"/><rect x="40" y="170" width="400" height="26" fill="#fff" opacity=".25"/>`;let d='M40 150';for(let x=40;x<=440;x+=3){const u=(x-240)/60;d+=` L${x} ${f1(150-Math.exp(-u*u)*Math.cos(u*9)*40)}`;}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;}
  else if(vis==='zeta'){g+=`<line x1="240" y1="10" x2="240" y2="230" stroke="var(--acc)" stroke-width="3" stroke-dasharray="6 6"/>`;for(let i=0;i<9;i++)g+=`<circle class="pop" style="animation-delay:${i*.08}s" cx="240" cy="${30+i*24}" r="6" fill="#fff"/>`;g+=T(268,60,'½','class="tt" font-size="40" fill="var(--acc)"');for(let i=0;i<14;i++){g+=T(f1(30+r()*150),f1(30+r()*190),[2,3,5,7,11,13,17,19,23,29,31,37,41,43][i],'font-size="15" fill="#fff" opacity=".7"');}}
  else{for(let i=0;i<5;i++)g+=`<circle class="dr" cx="240" cy="120" r="${20+i*22}" fill="none" stroke="${i%2?'#fff':'var(--acc)'}" stroke-width="2"/>`;}
  return `<svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;};

window.SC=SC;window.FIG=FIG;window.FIGMETA=FIGMETA;window.SCH={R,H,T,f1,esc,lab,small,sample,fringe};
})();

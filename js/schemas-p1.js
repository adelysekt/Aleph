/* Partie 1 du module quantique : scènes, infographies. */
(function(){
'use strict';
const {R,H,T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
/* couleur approximative d'une longueur d'onde visible (nm) */
const wl=(l)=>{let r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1;}else if(l<490){g=(l-440)/50;b=1;}else if(l<510){g=1;b=-(l-510)/20;}else if(l<580){r=(l-510)/70;g=1;}else if(l<645){r=1;g=-(l-645)/65;}else{r=1;}
  const f=l<420?.3+.7*(l-380)/40:l>700?.3+.7*(780-l)/80:1;const c=x=>Math.round(255*Math.pow(Math.max(0,Math.min(1,x*f)),.8));return `rgb(${c(r)},${c(g)},${c(b)})`;};
window.SCH.wl=wl;
/* loi de Planck (W·sr⁻¹·m⁻³), λ en m */
const hP=6.62607015e-34,cL=2.99792458e8,kB=1.380649e-23;
const planck=(lm,Tk)=>2*hP*cL*cL/Math.pow(lm,5)/(Math.exp(hP*cL/(lm*kB*Tk))-1);
const rj=(lm,Tk)=>2*cL*kB*Tk/Math.pow(lm,4);
window.SCH.planck=planck;window.SCH.rj=rj;
const axisLbl=(x,y,s,a)=>T(x,y,esc(s),`font-size="13" fill="var(--ink3)" ${a||''}`);

/* ---------- scènes ---------- */
SC.scenes.qa1=(r,W,Hh)=>{let g='';
  for(let i=0;i<7;i++)g+=`<circle cx="230" cy="210" r="${40+i*26}" fill="var(--acc2)" opacity="${(.5-i*.065).toFixed(2)}"/>`;
  g+=`<circle cx="230" cy="210" r="40" fill="#fff" opacity=".92"/>`;
  [[3000,'var(--acc2)'],[4500,'#fff'],[6000,'var(--acc)']].forEach(([Tk,col],j)=>{const mx=planck(2.898e-3/6000,6000);let d='';for(let i=0;i<=200;i++){const l=(150+i*12)*1e-9;const x=480+i*3.4,y=360-planck(l,Tk)/mx*300;d+=(i?' L':'M')+f1(x)+' '+f1(y);}g+=`<path class="dr" style="animation-delay:${j*.25}s" d="${d}" fill="none" stroke="${col}" stroke-width="4"/>`;});
  g+=`<line x1="470" y1="362" x2="1170" y2="362" stroke="#fff" opacity=".4"/>`;return g;};
SC.scenes.qa2=(r,W,Hh)=>{let g=`<rect x="0" y="330" width="${W}" height="70" fill="#C9D2DE"/><rect x="0" y="330" width="${W}" height="8" fill="#fff" opacity=".6"/>`;
  for(let i=0;i<6;i++){const x0=120+i*170,y0=20;let d=`M${x0} ${y0}`;for(let t=0;t<=1;t+=.02){const x=x0+t*130,y=y0+t*300;d+=` L${f1(x+Math.sin(t*60)*7)} ${f1(y)}`;}g+=`<path class="dr" style="animation-delay:${i*.12}s" d="${d}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;
    g+=`<g class="pop" style="animation-delay:${(.8+i*.12).toFixed(2)}s"><circle cx="${x0+150}" cy="${300-r()*60}" r="9" fill="#fff"/><path d="M${x0+150} ${290-r()*40} l40 -${f1(60+r()*80)}" stroke="#fff" stroke-width="2" stroke-dasharray="4 5"/></g>`;}
  return g;};
SC.scenes.qa3=(r,W,Hh)=>{let g='';const cx=330,cy=200;
  for(let n=1;n<=4;n++)g+=`<circle class="dr" style="animation-delay:${n*.12}s" cx="${cx}" cy="${cy}" r="${n*n*11+8}" fill="none" stroke="${n===3?'var(--acc)':'#fff'}" stroke-width="${n===3?3:1.4}" opacity="${n===3?1:.6}"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="10" fill="var(--acc2)"/><circle cx="${cx+107}" cy="${cy}" r="8" fill="#fff"/><circle cx="${cx+52}" cy="${cy}" r="8" fill="#fff" opacity=".35"/>`;
  g+=`<path class="dr" d="M${cx+107} ${cy} Q ${cx+80} ${cy-40} ${cx+52} ${cy}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;
  let d=`M${cx+70} ${cy-30}`;for(let x=0;x<=320;x+=4)d+=` L${cx+70+x} ${f1(cy-30-x*.35+Math.sin(x/8)*8)}`;g+=`<path class="dr" style="animation-delay:.6s" d="${d}" fill="none" stroke="${wl(656)}" stroke-width="3"/>`;
  g+=`<rect x="760" y="120" width="380" height="160" fill="#05080F"/>`;[[410.2],[434],[486.1],[656.3]].forEach(([l],i)=>{const x=760+(l-380)/320*380;g+=`<rect class="pop" style="animation-delay:${(.9+i*.15).toFixed(2)}s" x="${f1(x-3)}" y="120" width="6" height="160" fill="${wl(l)}"/>`;});
  return g;};

/* ---------- infographies ---------- */
FIG['qa1-curves']=n=>{
  const W=n?360:900,Hh=n?330:400,x0=n?36:60,x1=W-(n?10:30),y0=n?290:340,y1=30,L0=100,L1=2500;
  const X=l=>x0+(l-L0)/(L1-L0)*(x1-x0),mx=planck(2.898e-3/6000,6000),Y=v=>y0-v/mx*(y0-y1-20);let g='';
  for(let l=380;l<700;l+=4)g+=`<rect x="${f1(X(l))}" y="${y1}" width="${f1(X(l+4)-X(l)+.5)}" height="${y0-y1}" fill="${wl(l)}" opacity=".16"/>`;
  g+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--ink)" stroke-width="1.5"/>`;
  [500,1000,1500,2000,2500].forEach(l=>{g+=`<line x1="${X(l)}" y1="${y0}" x2="${X(l)}" y2="${y0+5}" stroke="var(--ink)"/>`+axisLbl(X(l),y0+20,l===2500&&!n?'2 500 nm':l>=1000?(l/1000).toString().replace('.',',')+' µm':l+' nm','text-anchor="middle"');});
  let d='';for(let l=L0+60;l<=L1;l+=8){const v=rj(l*1e-9,6000);const y=Y(v);if(y<y1-10){d+=(d?' L':'M')+f1(X(l))+' '+(y1-10);continue;}d+=(d?' L':'M')+f1(X(l))+' '+f1(y);}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink3)" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  [[6000,'var(--acc-ink)','6 000 K'],[4500,'var(--acc2)','4 500 K'],[3000,'var(--ink)','3 000 K']].forEach(([Tk,col,lb],j)=>{let d2='';for(let l=L0;l<=L1;l+=6){d2+=(d2?' L':'M')+f1(X(l))+' '+f1(Y(planck(l*1e-9,Tk)));}g+=`<path class="dr" style="animation-delay:${.2+j*.2}s" d="${d2}" fill="none" stroke="${col}" stroke-width="3.2"/>`;const lp=2.898e6/Tk;g+=`<circle cx="${f1(X(lp))}" cy="${f1(Y(planck(lp*1e-9,Tk)))}" r="5" fill="${col}"/>`+T(f1(X(lp)+(n?12:16)),f1(Y(planck(lp*1e-9,Tk))+(Tk===6000?14:-8)),lb,`font-size="${n?13:15}" font-weight="700" fill="${col}"`);});
  g+=T(f1(X(n?1050:1150)),y1+8,'Rayleigh-Jeans (classique) → ∞',`font-size="${n?12.5:14}" fill="var(--ink2)" font-style="italic"`);
  g+=axisLbl(x0+6,y1-12,'intensité émise');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Spectres de corps noir à trois températures et prédiction classique">${g}</svg>`;};
FIG['qa1-cavity']=n=>{
  const W=n?360:900,Hh=n?420:300;let g='';const bx=n?40:60,by=n?20:40,bw=n?280:330,bh=n?200:210;
  g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="var(--scene)" stroke="var(--ink)" stroke-width="6"/>`;
  g+=`<rect x="${bx+bw-6}" y="${by+bh/2-12}" width="12" height="24" fill="var(--card)"/>`;
  const pts=[[bx+bw+60,by+bh/2-50],[bx+bw,by+bh/2-4],[bx+80,by+40],[bx+40,by+bh-50],[bx+bw-90,by+bh-30],[bx+120,by+bh/2]];
  g+=`<path class="dr" d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;
  pts.slice(2).forEach((p,i)=>{g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${5-i}" fill="var(--acc)" opacity="${(1-i*.22).toFixed(2)}"/>`;});
  for(let i=0;i<5;i++){const a=-.35+i*.175;g+=`<path class="dr" style="animation-delay:${(.8+i*.08).toFixed(2)}s" d="M${bx+bw+8} ${by+bh/2+6} l${f1(Math.cos(a)*90)} ${f1(Math.sin(a)*90)}" stroke="var(--acc2)" stroke-width="3"/>`;}
  g+=`<g fill="var(--acc2)" opacity=".75">${[0,1,2,3,4,5,6].map(i=>`<path d="M${bx+20+i*44} ${by+bh+16} q 8 -12 0 -24 q -8 -12 0 -24" fill="none" stroke="var(--acc2)" stroke-width="3"/>`).join('')}</g>`;
  if(n){g+=lab(0,by+bh+60,'Une cavité chauffée percée d\'un trou')+small(0,by+bh+82,'La lumière qui entre s\'y perd : absorbée.')+small(0,by+bh+102,'Celle qui sort ne dépend que de T.')+small(0,by+bh+122,'C\'est le « corps noir » idéal.');}
  else{const tx=480;g+=lab(tx,70,'La lumière qui entre s\'y perd',`fill="var(--acc-ink)"`)+small(tx,92,'Elle rebondit et finit absorbée : le trou est parfaitement noir.')+lab(tx,150,'Celle qui sort ne dépend que de T',`fill="var(--acc2-ink)"`)+small(tx,172,'Ni du métal, ni de la forme : c\'est une loi universelle.')+lab(tx,230,'On chauffe la cavité')+small(tx,252,'Kirchhoff, 1859-1860 : trouver cette loi devient un défi.');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Le corps noir réalisé par une cavité percée d'un trou">${g}</svg>`;};
FIG['qa1-steps']=n=>{
  const W=n?360:900,ph=n?200:240,Hh=n?ph*2+120:ph+90;let g='';
  const panel=(x,y,w,title,sub,kind)=>{let p=lab(x,y+18,title,kind==='c'?'':'fill="var(--acc-ink)"')+small(x,y+38,sub);const bx=x+10,by=y+ph-10,bw=w-30,bh=ph-70;
    p+=`<line x1="${bx}" y1="${by}" x2="${bx+bw}" y2="${by}" stroke="var(--ink)"/><line x1="${bx}" y1="${by}" x2="${bx}" y2="${by-bh}" stroke="var(--ink)"/>`;
    if(kind==='c'){p+=`<path class="dr" d="M${bx} ${by} L${bx+bw} ${by-bh}" stroke="var(--ink)" stroke-width="3"/>`;}
    else{[[.08,'var(--acc-ink)','basse fréquence : petites marches'],[.3,'var(--acc2)','haute fréquence : marches hautes']].forEach(([st,col,lb],j)=>{let d=`M${bx+(j?bw*.5:0)} ${by}`;let yy=by,xx=bx+(j?bw*.5:0);const sx=(bw*.5-10)/(1/st)*(j?1:.9),sy=bh*st;for(let k=0;k<Math.floor(1/st)&&yy-sy>by-bh-1;k++){xx+=sx;d+=` L${f1(xx)} ${f1(yy)}`;yy-=sy;d+=` L${f1(xx)} ${f1(yy)}`;}p+=`<path class="dr" style="animation-delay:${j*.3}s" d="${d}" fill="none" stroke="${col}" stroke-width="3"/>`;p+=T(f1(bx+(j?bw*.5:0)),by+18,esc(lb),`font-size="12" fill="${col}"`);});}
    p+=T(bx-4,by-bh-6,'énergie','font-size="12" fill="var(--ink3)"');return p;};
  if(n){g+=panel(0,0,W,'Classique','toute valeur d\'énergie est permise','c')+panel(0,ph+40,W,'Planck, 1900','l\'énergie s\'échange par marches de hν','q');}
  else{g+=panel(0,0,420,'Classique','toute valeur d\'énergie est permise','c')+panel(470,0,430,'Planck, 1900','l\'énergie s\'échange par marches de hν','q');}
  g+=small(0,Hh-14,n?'Les modes de haute fréquence restent vides :':'Aux hautes fréquences, une marche coûte plus que l\'énergie thermique disponible : ces modes restent vides,')+small(0,Hh+4-(n?0:0),n?'plus de catastrophe ultraviolette.':'et la catastrophe ultraviolette disparaît.');
  return `<svg viewBox="0 0 ${W} ${Hh+10}" role="img" aria-label="Énergie continue contre énergie par marches">${g}</svg>`;};
FIG['qa1-wien']=n=>{
  const it=[[20000,'Étoile très chaude','20 000 K'],[5772,'Soleil','5 772 K'],[2800,'Filament de lampe','2 800 K'],[310,'Corps humain','310 K'],[2.725,'Fond cosmologique','2,725 K']];
  const W=n?360:900;let g='',Hh;const lp=Tk=>2.898e-3/Tk;
  if(!n){Hh=260;const lo=-7.2,hi=-2.6,X=v=>40+(Math.log10(v)-lo)/(hi-lo)*820,y0=170;
    g+=`<rect x="${f1(X(380e-9))}" y="${y0-14}" width="${f1(X(750e-9)-X(380e-9))}" height="28" fill="var(--acc)" opacity=".35"/>`+T(f1(X(520e-9)),y0+44,'visible','font-size="12.5" fill="var(--ink3)" text-anchor="middle"');
    g+=`<line class="dr" x1="40" y1="${y0}" x2="860" y2="${y0}" stroke="var(--ink)" stroke-width="2.5"/>`;
    [[1e-7,'100 nm'],[1e-6,'1 µm'],[1e-5,'10 µm'],[1e-4,'100 µm'],[1e-3,'1 mm']].forEach(([v,s])=>{g+=`<line x1="${f1(X(v))}" y1="${y0-6}" x2="${f1(X(v))}" y2="${y0+6}" stroke="var(--ink)"/>`+axisLbl(f1(X(v)),y0+26,s,'text-anchor="middle"');});
    it.forEach((o,i)=>{const x=X(lp(o[0])),up=i%2===0,ly=up?y0-62:y0-118;g+=`<g class="pop" style="animation-delay:${.3+i*.15}s"><circle cx="${f1(x)}" cy="${y0}" r="8" fill="${i===1?'var(--acc)':'var(--ink)'}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${f1(x)}" y1="${y0-10}" x2="${f1(x)}" y2="${ly+8}" stroke="var(--ink3)" stroke-dasharray="2 3"/>${lab(f1(x),ly-14,o[1],'text-anchor="middle"')}${small(f1(x),ly+4,o[2],'text-anchor="middle"')}</g>`;});
    g+=small(40,Hh-6,'Longueur d\'onde du pic d\'émission, échelle logarithmique : λmax ≈ 2,898 mm·K / T');}
  else{let y=24;Hh=it.length*62+40;it.forEach((o,i)=>{const lpm=lp(o[0]);const s=lpm<1e-6?Math.round(lpm*1e9)+' nm':lpm<1e-3?(lpm*1e6).toFixed(lpm<1e-5?2:1).replace('.',',')+' µm':(lpm*1e3).toFixed(2).replace('.',',')+' mm';
      g+=`<g class="pop" style="animation-delay:${i*.12}s"><circle cx="10" cy="${y-5}" r="7" fill="${i===1?'var(--acc)':'var(--ink)'}"/>${lab(26,y,o[1])}${small(26,y+19,o[2]+' → pic à '+s)}</g>`;y+=62;});g+=small(0,Hh-8,'λmax ≈ 2,898 mm·K / T');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Pic d'émission selon la température">${g}</svg>`;};

FIG['qa2-cell']=n=>{
  const W=n?360:900,Hh=n?380:300;let g='';const cx=n?40:120,cy=n?40:40;
  g+=`<circle cx="${cx}" cy="${cy+30}" r="22" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/><rect x="${cx-10}" y="${cy+50}" width="20" height="16" fill="var(--ink)"/>`;
  const px=n?170:420,py=cy+20,ph=160;
  g+=`<rect x="${px}" y="${py}" width="16" height="${ph}" fill="var(--ink3)"/><rect x="${px+(n?140:300)}" y="${py}" width="10" height="${ph}" fill="var(--ink)"/>`;
  for(let i=0;i<4;i++){const y=py+20+i*38;let d=`M${cx+24} ${cy+30}`;for(let t=0;t<=1;t+=.02){d+=` L${f1(cx+24+t*(px-cx-24))} ${f1(cy+30+t*(y-cy-30)+Math.sin(t*50)*5)}`;}g+=`<path class="dr" style="animation-delay:${i*.1}s" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2"/>`;}
  for(let i=0;i<5;i++){const y=py+18+i*30;g+=`<g class="pop" style="animation-delay:${(.9+i*.1).toFixed(2)}s"><circle cx="${px+40+i*((n?90:240)/5)}" cy="${y}" r="6" fill="var(--acc2)"/><path d="M${px+48+i*((n?90:240)/5)} ${y} l18 0" stroke="var(--acc2)" stroke-width="2"/></g>`;}
  const ax=px+(n?70:150),ay=py+ph+50;
  g+=`<path d="M${px+8} ${py+ph} L${px+8} ${ay} L${ax-18} ${ay} M${ax+18} ${ay} L${px+(n?145:305)} ${ay} L${px+(n?145:305)} ${py+ph}" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="${ax}" cy="${ay}" r="18" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`+T(ax,ay+6,'A','text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)"');
  if(n){g+=small(cx-30,cy+92,'lumière')+small(px-10,py-8,'métal')+small(px+110,py-8,'collecteur')+small(0,Hh-30,'Chaque électron arraché fait passer un courant.')+small(0,Hh-10,'Le seuil dépend de la couleur, pas de la puissance.');}
  else{g+=lab(cx-40,cy+100,'Lumière')+lab(px-30,py-12,'Plaque de métal')+lab(px+260,py-12,'Collecteur')+small(ax+30,ay+5,'le courant compte les électrons arrachés');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Montage de l'effet photoélectrique">${g}</svg>`;};
FIG['qa2-line']=n=>{
  const W=n?360:900,Hh=n?320:340,x0=n?40:70,x1=W-(n?14:40),y0=n?270:290,y1=30;let g='';
  const nuMax=20e14,eMax=4.2,X=nu=>x0+nu/nuMax*(x1-x0),Y=e=>y0-e/eMax*(y0-y1),hEv=4.1357e-15;
  g+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--ink)" stroke-width="1.5"/>`;
  [0,5,10,15,20].forEach(v=>{g+=axisLbl(X(v*1e14),y0+20,v+'','text-anchor="middle"');});g+=axisLbl(x1,y0+38,'fréquence (10¹⁴ Hz)','text-anchor="end"');
  [1,2,3,4].forEach(e=>{g+=axisLbl(x0-8,Y(e)+4,e+' eV','text-anchor="end"');});
  for(let l=380;l<750;l+=5){const nu=3e8/(l*1e-9);g+=`<rect x="${f1(X(nu))}" y="${y0-8}" width="${f1(Math.abs(X(3e8/((l+5)*1e-9))-X(nu))+.6)}" height="8" fill="${wl(l)}"/>`;}
  [[2.1,'Césium ≈ 2,1 eV','var(--acc-ink)'],[4.3,'Zinc ≈ 4,3 eV','var(--acc2)']].forEach(([W0,lb,col],j)=>{const nu0=W0/hEv;const nuE=Math.min(nuMax,(eMax-.1+W0)/hEv);g+=`<circle cx="${f1(X(nu0))}" cy="${y0}" r="6" fill="${col}"/><path class="dr" style="animation-delay:${j*.3}s" d="M${f1(X(nu0))} ${y0} L${f1(X(nuE))} ${f1(Y(hEv*nuE-W0))}" stroke="${col}" stroke-width="3.2"/>`+T(f1(X(nu0)+8),y0-14-j*(n?0:0),esc(lb),`font-size="${n?12:14}" font-weight="700" fill="${col}" transform="rotate(-${n?40:33} ${f1(X(nu0)+8)} ${y0-14})"`);});
  g+=small(n?x0+6:x0+20,y1+10,n?'Pente = h pour tous les métaux':'Même pente h pour tous les métaux : Millikan, 1916');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Énergie des électrons selon la fréquence de la lumière">${g}</svg>`;};
FIG['qa2-compton']=n=>{
  const W=n?360:900,Hh=n?300:280;let g='';const ex=n?170:380,ey=n?120:130;
  const wave=(x0,y0,x1,y1,lam,col,amp,del)=>{const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;let d=`M${x0} ${y0}`;for(let s=0;s<=L;s+=2){const a=Math.sin(s/lam*2*Math.PI)*amp;d+=` L${f1(x0+ux*s-uy*a)} ${f1(y0+uy*s+ux*a)}`;}return `<path class="dr" style="animation-delay:${del}s" d="${d}" fill="none" stroke="${col}" stroke-width="2.6"/>`;};
  g+=wave(10,ey,ex-14,ey,n?10:14,'var(--acc-ink)',8,0);
  g+=wave(ex+10,ey-6,ex+(n?150:300),ey-(n?100:110),n?20:28,'var(--acc2)',8,.6);
  g+=`<circle cx="${ex}" cy="${ey}" r="11" fill="var(--ink)"/><path class="dr" style="animation-delay:.6s" d="M${ex+6} ${ey+8} L${ex+(n?90:180)} ${ey+(n?110:110)}" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  g+=`<path d="M${ex+60} ${ey} A 60 60 0 0 0 ${f1(ex+60*Math.cos(.64))} ${f1(ey-60*Math.sin(.64))}" fill="none" stroke="var(--ink3)"/>`+T(ex+70,ey-14,'θ','font-size="16" fill="var(--ink)"')+`<line x1="${ex}" y1="${ey}" x2="${ex+90}" y2="${ey}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
  if(n){g+=small(0,ey-22,'rayon X, λ courte')+small(ex+30,ey-110,'λ plus longue')+small(ex+20,ey+130,'électron éjecté')+T(0,Hh-14,'Δλ = (h/mc)(1 − cos θ)','class="fm" font-size="24" fill="var(--ink)"');}
  else{g+=lab(10,ey-28,'Rayon X incident','fill="var(--acc-ink)"')+small(10,ey-10,'longueur d\'onde λ')+lab(ex+200,ey-120,'Rayon X diffusé','fill="var(--acc2-ink)"')+small(ex+200,ey-102,'longueur d\'onde plus grande')+lab(ex+190,ey+120,'Électron de recul')+T(600,ey+20,'Δλ = (h/mc)(1 − cos θ)','class="fm" font-size="32" fill="var(--ink)"')+small(600,ey+46,'comme une collision entre deux billes');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Effet Compton">${g}</svg>`;};
FIG['qa2-split']=n=>{
  const W=n?360:900,rh=n?200:190,Hh=rh*2+20;let g='';
  const row=(y,title,sub,mode)=>{const sx=n?150:200;let p=lab(0,y+18,title,mode==='p'?'fill="var(--acc-ink)"':'')+small(0,y+38,sub);const cy=y+80;
    p+=`<path d="M10 ${cy} L${sx} ${cy}" stroke="${mode==='p'?'var(--acc-ink)':'var(--acc2)'}" stroke-width="${mode==='p'?3:6}" opacity="${mode==='p'?1:.6}"/>`;
    if(mode==='p')p+=`<circle cx="${sx-50}" cy="${cy}" r="7" fill="var(--acc-ink)"/>`;
    p+=`<rect x="${sx-4}" y="${cy-30}" width="8" height="60" fill="var(--ink3)" transform="rotate(45 ${sx} ${cy})"/>`;
    p+=`<path d="M${sx} ${cy} L${sx+(n?120:200)} ${cy}" stroke="${mode==='p'?'var(--acc-ink)':'var(--acc2)'}" stroke-width="${mode==='p'?2:4}" opacity="${mode==='p'?.35:.5}" stroke-dasharray="${mode==='p'?'4 4':''}"/><path d="M${sx} ${cy} L${sx} ${cy+58}" stroke="${mode==='p'?'var(--acc-ink)':'var(--acc2)'}" stroke-width="${mode==='p'?2:4}" opacity="${mode==='p'?.35:.5}" stroke-dasharray="${mode==='p'?'4 4':''}"/>`;
    const d1x=sx+(n?130:210),d2y=cy+98;
    p+=`<rect x="${d1x}" y="${cy-14}" width="28" height="28" fill="${mode==='p'?'var(--acc)':'var(--acc2)'}" stroke="var(--ink)" stroke-width="2"/><rect x="${sx-14}" y="${d2y-28}" width="28" height="28" fill="${mode==='p'?'var(--card)':'var(--acc2)'}" stroke="var(--ink)" stroke-width="2"/>`;
    p+=T(d1x+34,cy+5,mode==='p'?'clic':'signal','font-size="13" font-weight="700" fill="var(--ink)"')+T(sx+20,d2y-10,mode==='p'?'rien':'signal','font-size="13" font-weight="700" fill="var(--ink)"');
    if(!n)p+=small(560,cy-10,mode==='p'?'Un seul détecteur clique à chaque photon :':'L\'onde se partage : les deux détecteurs')+small(560,cy+10,mode==='p'?'jamais les deux à la fois (Orsay, 1986).':'réagissent ensemble, des coïncidences sont inévitables.');
    return p;};
  g+=row(0,'Onde classique','elle se partage entre les deux voies','o')+row(rh+20,'Photon unique','il n\'est détecté qu\'une fois','p');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Photon unique sur une lame séparatrice">${g}</svg>`;};

FIG['qa3-lines']=n=>{
  const W=n?360:900,Hh=n?220:220,x0=n?10:40,x1=W-(n?10:40),X=l=>x0+(l-380)/(700-380)*(x1-x0);let g='';
  g+=`<rect x="${x0}" y="40" width="${x1-x0}" height="90" fill="#05080F"/>`;
  [[410.2,'Hδ'],[434.0,'Hγ'],[486.1,'Hβ'],[656.3,'Hα']].forEach(([l,nm],i)=>{g+=`<rect class="pop" style="animation-delay:${i*.15}s" x="${f1(X(l)-3)}" y="40" width="6" height="90" fill="${wl(l)}"/>`+T(f1(X(l)),30,nm,'text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)"')+T(f1(X(l)),150,String(l).replace('.',','),`text-anchor="middle" font-size="${n?11.5:13}" fill="var(--ink2)"`);});
  for(let l=380;l<700;l+=2)g+=`<rect x="${f1(X(l))}" y="166" width="${f1(X(l+2)-X(l)+.4)}" height="10" fill="${wl(l)}"/>`;
  g+=small(x0,Hh-8,n?'Longueurs d\'onde en nm (série de Balmer)':'Les quatre raies visibles de l\'hydrogène (série de Balmer), en nanomètres, au-dessus du spectre continu');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Spectre d'émission de l'hydrogène">${g}</svg>`;};
FIG['qa3-levels']=n=>{
  const W=n?360:900,Hh=n?420:400,x0=n?70:120,x1=W-(n?10:60),y0=n?380:360,y1=40,E=k=>-13.6/(k*k),Y=e=>y1+(-e)/13.6*(y0-y1);let g='';
  for(let k=1;k<=6;k++){g+=`<line x1="${x0}" y1="${f1(Y(E(k)))}" x2="${x1}" y2="${f1(Y(E(k)))}" stroke="var(--ink)" stroke-width="${k===1?3:1.6}"/>`+(k<=3?T(x0-8,f1(Y(E(k))+4),'n = '+k,'font-size="13" font-weight="600" text-anchor="end" fill="var(--ink)"'):k===4?T(x0-8,f1(Y(E(5))+4),'n = 4, 5, 6','font-size="12" text-anchor="end" fill="var(--ink2)"'):'');}
  g+=`<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="var(--ink3)" stroke-dasharray="5 5"/>`+T(x0-8,y1-6,'∞','font-size="14" text-anchor="end" fill="var(--ink)"')+T(x1,y1-8,'0 eV : électron libre','font-size="12.5" text-anchor="end" fill="var(--ink3)"')+T(x1,f1(Y(-13.6))-8,'−13,6 eV','font-size="12.5" text-anchor="end" fill="var(--ink3)"');
  const arr=(x,a,b,col,del)=>`<path class="dr" style="animation-delay:${del}s" d="M${f1(x)} ${f1(Y(E(a)))} L${f1(x)} ${f1(Y(E(b))-8)}" stroke="${col}" stroke-width="3"/><polygon points="${f1(x-5)},${f1(Y(E(b))-9)} ${f1(x+5)},${f1(Y(E(b))-9)} ${f1(x)},${f1(Y(E(b)))}" fill="${col}"/>`;
  const span=(x1-x0);const s=(a,b)=>1/(1/(b*b)-1/(a*a))/1.0968e7*1e9;
  [[2,1],[3,1],[4,1]].forEach(([a,b],i)=>{g+=arr(x0+span*.08+i*span*.05,a,b,'#7B5BD6',i*.1);});
  [[3,2],[4,2],[5,2],[6,2]].forEach(([a,b],i)=>{g+=arr(x0+span*.4+i*span*.06,a,b,wl(s(a,b)),.3+i*.1);});
  [[4,3],[5,3]].forEach(([a,b],i)=>{g+=arr(x0+span*.78+i*span*.06,a,b,'#8C2F1E',.6+i*.1);});
  g+=T(x0+span*.08,f1(Y(-13.6))+26,'Lyman · ultraviolet','font-size="13" font-weight="700" fill="#7B5BD6"')+T(x0+span*.4,f1(Y(E(2)))+24,'Balmer · visible','font-size="13" font-weight="700" fill="var(--ink)"')+T(x0+span*.74,f1(Y(E(3)))+24,n?'Paschen · IR':'Paschen · infrarouge','font-size="13" font-weight="700" fill="#8C2F1E"');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Niveaux d'énergie de l'hydrogène et séries de raies">${g}</svg>`;};
FIG['qa3-models']=n=>{
  const L=[['1904','Thomson','charges dans une sphère positive'],['1911','Rutherford','un noyau minuscule'],['1913','Bohr','des orbites permises'],['1926','Schrödinger','un nuage de probabilité']];
  const per=n?2:4,cw=n?180:225,ch=n?220:250,W=per*cw,Hh=Math.ceil(4/per)*ch;let g='';const r=R(9);
  L.forEach((m,i)=>{const x=(i%per)*cw,y=Math.floor(i/per)*ch,cx=x+cw/2,cy=y+95,rr=n?62:72;let a='';
    if(i===0){a+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="var(--acc2)" opacity=".28" stroke="var(--acc2)" stroke-width="2"/>`;for(let k=0;k<9;k++){const t=r()*6.28,d=r()*rr*.8;a+=`<circle cx="${f1(cx+Math.cos(t)*d)}" cy="${f1(cy+Math.sin(t)*d)}" r="5" fill="var(--ink)"/>`;}}
    else if(i===1){a+=`<ellipse cx="${cx}" cy="${cy}" rx="${rr}" ry="${rr*.4}" fill="none" stroke="var(--ink)" stroke-width="1.6" transform="rotate(-25 ${cx} ${cy})"/><ellipse cx="${cx}" cy="${cy}" rx="${rr}" ry="${rr*.4}" fill="none" stroke="var(--ink)" stroke-width="1.6" transform="rotate(35 ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="4" fill="var(--acc2)"/><circle cx="${f1(cx+rr*.9)}" cy="${f1(cy-rr*.35)}" r="5" fill="var(--ink)"/>`;}
    else if(i===2){[1,2,3].forEach(k=>{a+=`<circle cx="${cx}" cy="${cy}" r="${k*k*7+8}" fill="none" stroke="${k===2?'var(--acc-ink)':'var(--ink)'}" stroke-width="${k===2?2.6:1.4}"/>`;});a+=`<circle cx="${cx}" cy="${cy}" r="5" fill="var(--acc2)"/><circle cx="${cx+36}" cy="${cy}" r="5" fill="var(--ink)"/>`;}
    else{for(let k=0;k<420;k++){const rad=-Math.log(1-r()*.98)*rr*.28,t=r()*6.28;a+=`<circle cx="${f1(cx+Math.cos(t)*rad)}" cy="${f1(cy+Math.sin(t)*rad)}" r="1.3" fill="var(--acc-ink)" opacity=".7"/>`;}a+=`<circle cx="${cx}" cy="${cy}" r="4" fill="var(--acc2)"/>`;}
    g+=`<g class="pop" style="animation-delay:${i*.2}s">${a}${T(cx,y+ch-60,m[0],'class="tt" font-size="26" text-anchor="middle" fill="var(--ink)"')}${T(cx,y+ch-36,m[1],'font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)"')}${T(cx,y+ch-17,m[2],`font-size="${n?11.5:12.5}" text-anchor="middle" fill="var(--ink2)"`)}</g>`;});
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Quatre modèles de l'atome de 1904 à 1926">${g}</svg>`;};
FIG['qa3-fall']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const panel=(cx,cy,kind)=>{let p='';if(kind==='c'){let d='';for(let t=0;t<=1;t+=.004){const rr=110*(1-t)+6,a=t*28;d+=(d?' L':'M')+f1(cx+Math.cos(a)*rr)+' '+f1(cy+Math.sin(a)*rr*.85);}p+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc2)" stroke-width="2.2"/>`;for(let k=1;k<4;k++)p+=`<circle cx="${cx}" cy="${cy}" r="${120+k*14}" fill="none" stroke="var(--acc2)" stroke-width="1.2" opacity="${(.5-k*.12).toFixed(2)}" stroke-dasharray="3 6"/>`;}
    else{p+=`<circle class="dr" cx="${cx}" cy="${cy}" r="${n?70:90}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/><circle cx="${cx+(n?70:90)}" cy="${cy}" r="7" fill="var(--ink)"/>`;}
    return p+`<circle cx="${cx}" cy="${cy}" r="8" fill="var(--ink)"/>`;};
  if(n){g+=panel(180,110,'c')+lab(0,250,'Atome classique')+small(0,270,'l\'électron rayonne et s\'effondre (≈ 10⁻¹¹ s)')+panel(180,350,'q')+lab(0,Hh-4,'Bohr : orbite stationnaire, aucun rayonnement');}
  else{g+=panel(170,140,'c')+panel(640,140,'q')+lab(40,290,'Atome classique : effondrement en ≈ 10⁻¹¹ s')+lab(500,290,'Bohr, 1913 : orbite stationnaire stable','fill="var(--acc-ink)"');}
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Effondrement classique contre orbite stationnaire">${g}</svg>`;};

Object.assign(META,{
 'qa1-curves':{k:'Mesure',t:'Trois températures, trois courbes',c:"Spectres du corps noir calculés avec la loi de Planck. Le pic glisse vers le bleu quand on chauffe. En pointillés, la prédiction classique de Rayleigh-Jeans pour 6 000 K, qui s'envole aux courtes longueurs d'onde.",s:"Calcul de la plateforme avec la loi de Planck (1900) ; intensités normalisées"},
 'qa1-cavity':{k:'Dispositif',t:'Un trou parfaitement noir',c:"Le corps noir idéal n'existe pas, mais une cavité percée d'un petit trou s'en approche : la lumière qui entre ne ressort presque jamais, et celle qui sort ne dépend que de la température des parois.",s:"Kirchhoff (1859-1860)"},
 'qa1-steps':{k:'Mécanisme',t:"L'énergie par marches",c:"Avec Planck, un oscillateur de fréquence ν ne peut gagner ou perdre de l'énergie que par multiples de hν. À haute fréquence, une seule marche coûte trop cher : ces modes ne s'excitent presque pas.",s:"Planck, 14 décembre 1900"},
 'qa1-wien':{k:'Échelle',t:'Chaque température a sa couleur',c:"Longueur d'onde du pic d'émission de cinq objets, de l'étoile très chaude au fond cosmologique, calculée avec la loi de Wien.",s:"Calcul de la plateforme : λmax = 2,898 mm·K / T"},
 'qa2-cell':{k:'Dispositif',t:"L'effet photoélectrique",c:"La lumière frappe une plaque de métal et en arrache des électrons, collectés en face : le courant mesure leur nombre, une tension de freinage mesure leur énergie.",s:"Montage de type Lenard (1902) et Millikan (1916)"},
 'qa2-line':{k:'Mesure',t:'Une droite de pente h',c:"L'énergie maximale des électrons croît en ligne droite avec la fréquence. Le seuil dépend du métal, la pente est la même pour tous : c'est la constante de Planck.",s:"Équation d'Einstein (1905), vérifiée par Millikan (1916) ; travaux d'extraction approximatifs"},
 'qa2-compton':{k:'Expérience',t:'La lumière qui rebondit',c:"Un rayon X diffusé par un électron ressort avec une longueur d'onde plus grande, selon l'angle de diffusion : il a cédé une partie de son énergie et de son impulsion à l'électron.",s:"A. H. Compton, Phys. Rev. 21, 483 (1923)"},
 'qa2-split':{k:'Preuve',t:"Un photon n'est détecté qu'une fois",c:"Une onde classique se partage à la lame séparatrice et peut faire réagir les deux détecteurs ensemble. Un photon unique ne déclenche qu'un détecteur : c'est l'anticorrélation observée à Orsay.",s:"Grangier, Roger et Aspect, Europhys. Lett. 1, 173 (1986)"},
 'qa3-lines':{k:'Spectre',t:"Le code-barres de l'hydrogène",c:"L'hydrogène chauffé n'émet que quelques couleurs précises. Balmer en trouve la formule en 1885, sans savoir pourquoi.",s:"Longueurs d'onde des raies de Balmer dans l'air"},
 'qa3-levels':{k:'Mécanisme',t:'Les niveaux et les sauts',c:"Chaque raie correspond à un saut entre deux niveaux. Les sauts vers n = 1 donnent l'ultraviolet (Lyman), vers n = 2 le visible (Balmer), vers n = 3 l'infrarouge (Paschen).",s:"Modèle de Bohr (1913) : Eₙ = −13,6 eV / n²"},
 'qa3-models':{k:'Frise',t:"Quatre images de l'atome",c:"En vingt-deux ans, l'atome passe d'une sphère garnie de charges à un nuage de probabilité. Chaque modèle corrige le précédent à partir d'une expérience précise.",s:"Thomson, Rutherford, Bohr, Schrödinger"},
 'qa3-fall':{k:'Problème',t:"Pourquoi l'atome ne s'effondre pas",c:"Selon l'électromagnétisme classique, l'électron en orbite perd de l'énergie en rayonnant et s'écrase sur le noyau. Bohr pose qu'il existe des orbites où il ne rayonne pas.",s:"Estimation classique de l'ordre de 10⁻¹¹ s"}
});
})();

/* Module 2 · Astrophysique : couverture, scènes et infographies. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
const arr=(x1,y1,x2,y2,col,w,extra)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.max(8,w*3.2),s=Math.max(4.5,w*1.9);
  const bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L,px=-Math.sin(a)*s,py=Math.cos(a)*s;
  return `<g ${extra||''}><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx+px)} ${f1(by+py)} L${f1(bx-px)} ${f1(by-py)} Z" fill="${col}"/></g>`;};
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const R=seed=>{let s=seed>>>0||1;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};
/* petite galaxie spirale vue de biais */
const galaxy=(x,y,s,rot,col,op)=>{let g=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s} ${f1(s*.45)})" opacity="${op}">`;
  for(let k=0;k<2;k++){let d='';for(let t=0;t<=3.6;t+=.12){const r=4+t*7,a=t*1.7+k*Math.PI;d+=(t?' L':'M')+f1(Math.cos(a)*r)+' '+f1(Math.sin(a)*r);}g+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2"/>`;}
  return g+`<circle r="5" fill="#fff"/></g>`;};

/* ---------- couverture du module ---------- */
SC.covers.astro=(narrow)=>{
  const r=R(H('astrocov')),W=1200,Hh=760,cx=narrow?600:930,cy=narrow?250:300;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<150;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh*.8)}" r="${f1(.5+r()*1.5)}" fill="#fff" opacity="${f1(.2+r()*.6)}"/>`;
  /* couronne : rayons alternés */
  for(let i=0;i<48;i++){const a=i*Math.PI/24,l=(i%2?120:190)+r()*40;g+=`<line class="dr" style="animation-delay:${(i*.02).toFixed(2)}s" x1="${f1(cx+Math.cos(a)*92)}" y1="${f1(cy+Math.sin(a)*92)}" x2="${f1(cx+Math.cos(a)*l)}" y2="${f1(cy+Math.sin(a)*l)}" stroke="${i%3?'var(--acc)':'#fff'}" stroke-width="${i%2?1.2:2}" opacity="${f1(.45+r()*.4)}"/>`;}
  /* couches internes de l'étoile */
  [[86,'var(--acc)',.95],[62,'#fff',.35],[40,'var(--acc2)',.5],[18,'#fff',.9]].forEach(([rr,c,o],i)=>{g+=`<circle class="pop" style="animation-delay:${(.2+i*.12).toFixed(2)}s" cx="${cx}" cy="${cy}" r="${rr}" fill="${c}" opacity="${o}"/>`;});
  g+=`<circle class="dr" cx="${cx}" cy="${cy}" r="250" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 8" opacity=".5"/>`;
  /* la suite de la vie d'une étoile : géante, naine, résidu */
  const seq=narrow?[[150,560,34],[330,600,16],[470,620,6]]:[[180,520,46],[380,580,22],[540,615,8]];
  seq.forEach(([x,y,rr],i)=>{g+=`<circle class="pop" style="animation-delay:${(.8+i*.15).toFixed(2)}s" cx="${x}" cy="${y}" r="${rr}" fill="${i===2?'#fff':'var(--acc)'}" opacity="${i===0?.55:.9}"/><circle cx="${x}" cy="${y}" r="${rr+12}" fill="none" stroke="var(--acc)" stroke-width="1.2" opacity=".5"/>`;});
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;};

/* ---------- 1.1 L'échelle des distances ---------- */
SC.scenes.as1=(r,W,Hh)=>{let g='';const sx=230,sy=200;
  g+=`<ellipse class="dr" cx="${sx}" cy="${sy}" rx="150" ry="52" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 6" opacity=".7"/><circle cx="${sx}" cy="${sy}" r="16" fill="var(--acc2)"/>`;
  [[sx-150,sy],[sx+150,sy]].forEach(([x,y],i)=>{g+=`<circle class="pop" style="animation-delay:${(.3+i*.2).toFixed(1)}s" cx="${x}" cy="${y}" r="8" fill="var(--acc)"/>`;g+=`<line class="dr" style="animation-delay:${(.5+i*.2).toFixed(1)}s" x1="${x}" y1="${y}" x2="1040" y2="96" stroke="var(--acc)" stroke-width="1.6" opacity=".8"/>`;});
  g+=`<circle cx="1040" cy="96" r="7" fill="#fff"/>`;
  for(let i=0;i<5;i++){const x=600+i*120,y=300-i*14,s=1-i*.12;g+=`<circle class="pop" style="animation-delay:${(.8+i*.12).toFixed(2)}s" cx="${x}" cy="${y}" r="${f1(9*s)}" fill="#fff" opacity="${f1(.9-i*.12)}"/><circle cx="${x}" cy="${y}" r="${f1(22*s)}" fill="none" stroke="var(--acc)" stroke-width="1.5" opacity="${f1(.7-i*.1)}"/>`;}
  return g;};

FIG['as1-parallax']=n=>{
  const W=n?360:900,Hh=n?430:340;let g='';
  const sx=n?110:200,sy=n?170:180,rx=n?80:120,ry=n?30:44,starX=n?210:470,starY=n?56:60,bgY=n?20:22;
  g+=`<rect x="${n?150:420}" y="${bgY-12}" width="${n?210:460}" height="24" fill="var(--bg2)"/>`+T(n?255:650,bgY+4,'étoiles très lointaines (fond fixe)','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  g+=`<ellipse class="dr" cx="${sx}" cy="${sy}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="${sx}" cy="${sy}" r="13" fill="var(--acc2)"/>`+T(sx,sy+34,'Soleil','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  const e1=[sx-rx,sy],e2=[sx+rx,sy];
  [[e1,'janvier'],[e2,'juillet']].forEach(([[x,y],t],i)=>{g+=`<circle cx="${x}" cy="${y}" r="8" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="1.5"/>`+T(x,y+28,t,'font-size="12" text-anchor="middle" fill="var(--ink2)"');
    g+=`<line class="dr" style="animation-delay:${.3+i*.2}s" x1="${x}" y1="${y}" x2="${starX}" y2="${starY+20}" stroke="var(--acc-ink)" stroke-width="1.8"/>`;
    const k=(starY+20-y)/(starX-x);let xb=starX+(bgY+6-(starY+20))/k,yb=bgY+6;const xm=W-14;if(xb>xm){yb=starY+20+(xm-starX)*k;xb=xm;}
    g+=`<line x1="${starX}" y1="${starY+20}" x2="${f1(xb)}" y2="${f1(yb)}" stroke="var(--acc-ink)" stroke-width="1" stroke-dasharray="3 4"/><circle class="pop" style="animation-delay:${.7+i*.2}s" cx="${f1(xb)}" cy="${f1(yb)}" r="4" fill="var(--acc-ink)"/>`;});
  g+=`<circle cx="${starX}" cy="${starY+20}" r="9" fill="var(--ink)"/>`+T(starX+16,starY+26,'étoile proche','font-size="13" font-weight="700" fill="var(--ink)"');
  {const cx0=starX,cy0=starY+20,a1=Math.atan2(e1[1]-cy0,e1[0]-cx0),a2=Math.atan2(e2[1]-cy0,e2[0]-cx0),rr=n?46:70;
   g+=`<path d="M${f1(cx0+Math.cos(a1)*rr)} ${f1(cy0+Math.sin(a1)*rr)} A ${rr} ${rr} 0 0 0 ${f1(cx0+Math.cos(a2)*rr)} ${f1(cy0+Math.sin(a2)*rr)}" fill="none" stroke="var(--acc2)" stroke-width="3"/>`+T(f1(cx0+Math.cos((a1+a2)/2)*(rr+16)-40),f1(cy0+Math.sin((a1+a2)/2)*(rr+16)+16),'angle p','font-size="13" font-weight="700" fill="var(--acc2-ink)"');}
  if(!n){g+=lab(620,180,'Distance = 1 / p')+small(620,200,'d en parsecs, p en secondes d\'arc')+small(620,226,'1 seconde d\'arc = 1/3 600 de degré :')+small(620,244,'une pièce de 1 € vue à 5 km.')+lab(620,270,'Bessel, 1838 : p = 0,314″','fill="var(--acc-ink)"')+small(620,290,'61 du Cygne, à environ 10 années-lumière');}
  else{g+=lab(0,262,'Distance = 1 / p')+small(0,282,'d en parsecs, p en secondes d\'arc ;')+small(0,300,'1″ = 1/3 600 de degré.')+lab(0,340,'Bessel, 1838 : p = 0,314″','fill="var(--acc-ink)"')+small(0,360,'61 du Cygne, environ 10 années-lumière.')+small(0,396,'Angles exagérés : le vrai décalage est')+small(0,414,'des milliers de fois plus petit.');}
  if(!n)g+=small(20,Hh-8,'Angles très exagérés : le décalage réel de 61 du Cygne est des milliers de fois plus petit que sur ce schéma.');
  return svg(W,Hh,"Parallaxe : une étoile proche se déplace sur le fond du ciel au fil de l'année",g);};

FIG['as1-leavitt']=n=>{
  const W=n?360:900,Hh=n?380:320;let g='';const L=n?46:70,R=n?W-14:560,T0=26,B=Hh-(n?110:56);
  const X=lp=>L+(R-L)*(lp-0.0)/2.1,Y=m=>T0+(B-T0)*(m-11.5)/5.5;
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [1,3,10,30,100].forEach(p=>{const x=X(Math.log10(p));g+=`<line x1="${f1(x)}" y1="${B}" x2="${f1(x)}" y2="${B+4}" stroke="var(--ink)"/>`+T(f1(x),B+18,p+' j','font-size="12" text-anchor="middle" fill="var(--ink3)"');});
  [12,14,16].forEach(m=>{g+=T(L-8,f1(Y(m)+4),String(m),'font-size="12" text-anchor="end" fill="var(--ink3)"');});
  const rr=R0=>{let s=H('leav')>>>0;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};const rnd=rr();
  const line=lp=>16.3-2.1*lp;
  g+=`<line class="dr" x1="${f1(X(.1))}" y1="${f1(Y(line(.1)))}" x2="${f1(X(2.05))}" y2="${f1(Y(line(2.05)))}" stroke="var(--acc-ink)" stroke-width="2.5"/>`;
  for(let i=0;i<25;i++){const lp=.2+rnd()*1.8,m=line(lp)+(rnd()-.5)*.55;g+=`<circle class="pop" style="animation-delay:${(.2+i*.03).toFixed(2)}s" cx="${f1(X(lp))}" cy="${f1(Y(m))}" r="5" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="1.2"/>`;}
  g+=T(f1((L+R)/2),B+38,'période de variation (échelle logarithmique)','font-size="12.5" text-anchor="middle" fill="var(--ink3)"')+T(L-36,T0-10,'éclat (magnitude : plus petit = plus brillant)','font-size="12" fill="var(--ink3)"');
  if(!n){const lx=600;g+=lab(lx,60,'25 céphéides du')+lab(lx,80,'Petit Nuage de Magellan')+small(lx,100,'toutes à peu près à la même distance')+lab(lx,150,'Plus la période est longue,','fill="var(--acc-ink)"')+lab(lx,170,'plus l\'étoile est brillante','fill="var(--acc-ink)"')+small(lx,196,'Mesurer la période donne donc la')+small(lx,214,'luminosité réelle de l\'étoile.')+small(lx,262,'Allure schématique des données')+small(lx,280,'de Leavitt (1912).');}
  else{g+=lab(0,Hh-50,'Plus la période est longue, plus','fill="var(--acc-ink)"')+lab(0,Hh-30,'l\'étoile est brillante.','fill="var(--acc-ink)"')+small(0,Hh-8,'Allure schématique des données de 1912.');}
  return svg(W,Hh,"Relation période-luminosité des céphéides découverte par Henrietta Leavitt",g);};

FIG['as1-ladder']=n=>{
  const rungs=[['Radar et sondes','Système solaire',-5,-3.5],['Parallaxe','Gaia : quelques milliers d\'a.l.',0,4],['Céphéides','jusqu\'à ~100 millions d\'a.l.',3,8.2],['Supernovae Ia','jusqu\'à des milliards d\'a.l.',7,10],['Décalage vers le rouge','tout l\'univers observable',8.5,10.6]];
  const W=n?360:900;let g='',Hh;const lo=-5.5,hi=11;
  if(!n){Hh=330;const L=200,R=880,X=v=>L+(R-L)*(v-lo)/(hi-lo);
    [-4,0,4,8].forEach(v=>{g+=`<line x1="${f1(X(v))}" y1="20" x2="${f1(X(v))}" y2="${Hh-50}" stroke="var(--line)"/>`+T(f1(X(v)),Hh-30,'10'+String(v).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])+' a.l.','font-size="12" text-anchor="middle" fill="var(--ink3)"');});
    rungs.forEach((o,i)=>{const y=40+i*52;g+=T(L-14,y+4,esc(o[0]),'font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)"')+T(L-14,y+20,esc(o[1]),'font-size="11.5" text-anchor="end" fill="var(--ink3)"');
      g+=`<rect class="pop" style="animation-delay:${(i*.12).toFixed(2)}s" x="${f1(X(o[2]))}" y="${y-12}" width="${f1(X(o[3])-X(o[2]))}" height="22" rx="11" fill="${i%2?'var(--acc)':'var(--acc-ink)'}" opacity="${i%2?.85:.9}"/>`;
      if(i<rungs.length-1)g+=`<path d="M${f1(X(rungs[i+1][2])+6)} ${y+12} L${f1(X(rungs[i+1][2])+6)} ${y+38}" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="3 3"/>`;});
    const yc=Hh-12;g+=small(20,yc,'Chaque barreau est étalonné sur le précédent, dans la zone où les deux méthodes se recouvrent (pointillés).');}
  else{Hh=rungs.length*70+40;rungs.forEach((o,i)=>{const y=i*70+20,X=v=>10+(W-20)*(v-lo)/(hi-lo);g+=T(0,y,esc(o[0]),'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(W,y,esc(o[1]),'font-size="11" text-anchor="end" fill="var(--ink3)"')+`<rect x="10" y="${y+12}" width="${W-20}" height="14" rx="7" fill="var(--bg2)"/><rect class="pop" style="animation-delay:${(i*.1).toFixed(1)}s" x="${f1(X(o[2]))}" y="${y+12}" width="${f1(X(o[3])-X(o[2]))}" height="14" rx="7" fill="${i%2?'var(--acc)':'var(--acc-ink)'}"/>`;});
    g+=small(0,Hh-10,'Échelle logarithmique ; chaque barreau étalonne le suivant.');}
  return svg(W,Hh,"L'échelle des distances cosmiques",g);};

FIG['as1-candle']=n=>{
  const W=n?360:900,Hh=n?380:280;let g='';
  const bulb=(x,y,s,op)=>`<circle cx="${x}" cy="${y}" r="${18*s}" fill="var(--acc2)" opacity="${op}"/><circle cx="${x}" cy="${y}" r="${34*s}" fill="none" stroke="var(--acc2)" stroke-width="1.5" opacity="${op*.6}"/>`;
  const eye=(x,y)=>`<path d="M${x-16} ${y} Q ${x} ${y-12} ${x+16} ${y} Q ${x} ${y+12} ${x-16} ${y} Z" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4" fill="var(--ink)"/>`;
  if(!n){const ey=70,y2=190;g+=eye(40,ey)+eye(40,y2);
    g+=`<line x1="60" y1="${ey}" x2="240" y2="${ey}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`+bulb(260,ey,1,1)+T(150,ey-14,'distance d','font-size="12.5" text-anchor="middle" fill="var(--ink3)"');
    g+=`<line x1="60" y1="${y2}" x2="440" y2="${y2}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`+bulb(460,y2,1,1)+T(250,y2-14,'distance 2d','font-size="12.5" text-anchor="middle" fill="var(--ink3)"');
    g+=T(300,ey+6,'éclat perçu : 1','font-size="14" font-weight="700" fill="var(--ink)"')+T(500,y2+6,'éclat perçu : ¼','font-size="14" font-weight="700" fill="var(--acc2-ink)"');
    const bx=650;g+=lab(bx,50,'Chandelle standard')+small(bx,70,'Un objet dont on connaît la')+small(bx,88,'luminosité réelle L.')+lab(bx,130,'Éclat = L / (4π d²)','fill="var(--acc-ink)"')+small(bx,150,'On mesure l\'éclat, on connaît L :')+small(bx,168,'on en déduit la distance d.')+small(bx,214,'Céphéides, supernovae Ia :')+small(bx,232,'les chandelles de la cosmologie.');}
  else{const ey=40,y2=130;g+=eye(20,ey)+eye(20,y2)+`<line x1="40" y1="${ey}" x2="130" y2="${ey}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`+bulb(150,ey,.8,1)+`<line x1="40" y1="${y2}" x2="270" y2="${y2}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`+bulb(290,y2,.8,1);
    g+=T(85,ey-12,'d','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(155,y2-12,'2d','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(190,ey+5,'éclat : 1','font-size="13" font-weight="700" fill="var(--ink)"')+T(200,y2+44,'éclat : ¼','font-size="13" font-weight="700" fill="var(--acc2-ink)"');
    g+=lab(0,230,'Chandelle standard')+small(0,250,'Luminosité réelle L connue.')+lab(0,290,'Éclat = L / (4π d²)','fill="var(--acc-ink)"')+small(0,310,'On mesure l\'éclat, on en déduit d.')+small(0,346,'Céphéides et supernovae Ia sont les')+small(0,364,'chandelles de la cosmologie.');}
  return svg(W,Hh,"Chandelle standard : l'éclat diminue comme le carré de la distance",g);};

Object.assign(META,{
 'as1-parallax':{k:'Méthode',t:'Mesurer par la géométrie',c:"Quand la Terre fait le tour du Soleil, une étoile proche semble se déplacer devant les étoiles lointaines. L'angle de ce va-et-vient donne directement sa distance. C'est la seule mesure qui ne suppose rien sur la nature des étoiles.",s:"Bessel (1838) ; schéma de la plateforme"},
 'as1-leavitt':{k:'Découverte',t:'La loi de Leavitt',c:"Dans le Petit Nuage de Magellan, Henrietta Leavitt remarque que les céphéides les plus brillantes varient le plus lentement. Comme elles sont toutes à peu près à la même distance, cette différence d'éclat est une différence de luminosité réelle.",s:"Leavitt et Pickering, Harvard College Observatory Circular 173 (1912) ; tracé schématique"},
 'as1-ladder':{k:'Échelle',t:'Une échelle à cinq barreaux',c:"Aucune méthode ne couvre seule toutes les distances. Chaque technique sert à étalonner la suivante, plus puissante mais moins directe. Une erreur sur un barreau se propage à tous ceux du dessus.",s:"Synthèse de la plateforme ; portées indicatives"},
 'as1-candle':{k:'Principe',t:'La chandelle standard',c:"Une lampe deux fois plus loin paraît quatre fois moins brillante. Si l'on connaît la puissance réelle d'une source, son éclat apparent suffit à calculer sa distance.",s:"Loi en inverse du carré de la distance"}
});

/* ---------- 1.2 La lumière décomposée ---------- */
/* couleur approximative d'une longueur d'onde visible (nm) */
const wl=l=>{let r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1;}else if(l<490){g=(l-440)/50;b=1;}else if(l<510){g=1;b=-(l-510)/20;}else if(l<580){r=(l-510)/70;g=1;}else if(l<645){r=1;g=-(l-645)/65;}else{r=1;}
  const f=l<420?.3+.7*(l-380)/40:l>680?.3+.7*(720-l)/40:1;const c=v=>Math.round(255*Math.pow(Math.max(0,Math.min(1,v*f)),.8));return `rgb(${c(r)},${c(g)},${c(b)})`;};
/* bande de spectre entre x0 et x1, de 390 à 700 nm ; lines = [[nm, épaisseur, couleur]] */
const band=(id,x0,y0,w,h,lines,mode)=>{const X=l=>x0+(l-390)/(700-390)*w;let g='';
  if(mode==='emit'){g+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#05060A"/>`;lines.forEach(([l,t])=>{g+=`<rect x="${f1(X(l)-t/2)}" y="${y0}" width="${t}" height="${h}" fill="${wl(l)}"/>`;});}
  else{let st='';for(let l=390;l<=700;l+=10)st+=`<stop offset="${f1((l-390)/310)}" stop-color="${wl(l)}"/>`;g+=`<defs><linearGradient id="${id}">${st}</linearGradient></defs><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#${id})"/>`;
    if(mode==='abs')lines.forEach(([l,t])=>{g+=`<rect x="${f1(X(l)-t/2)}" y="${y0}" width="${t}" height="${h}" fill="#05060A"/>`;});}
  return g;};
const NM=(x0,w,l)=>x0+(l-390)/310*w;
const HL=[[656.3,3],[486.1,3],[434.0,2.5],[410.2,2]],NA=[[589.0,2],[589.6,2]],HE=[[587.6,3],[667.8,2],[501.6,2],[447.1,2.5],[492.2,1.5]];

SC.scenes.as2=(r,W,Hh)=>{let g='';
  /* un spectre-étalon : bande étalée sur toute la largeur, traversée de raies sombres */
  const y0=150,h=70,x0=430,w=740,X=l=>x0+(l-390)/310*w;let st='';for(let l=390;l<=700;l+=10)st+=`<stop offset="${f1((l-390)/310)}" stop-color="${wl(l)}"/>`;
  g+=`<defs><linearGradient id="as2sc">${st}</linearGradient></defs><rect class="pop" x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#as2sc)" opacity=".95"/>`;
  const L=[[656.3,4],[589.0,3],[589.6,3],[527,2.5],[517.3,2.5],[486.1,4],[430.8,2.5],[434,2],[410.2,2]];
  for(let i=0;i<60;i++){const l=392+r()*306;g+=`<rect x="${f1(X(l))}" y="${y0}" width="${f1(.6+r()*1.2)}" height="${h}" fill="#05060A" opacity="${f1(.3+r()*.5)}"/>`;}
  L.forEach(([l,t],i)=>{g+=`<rect class="pop" style="animation-delay:${(.6+i*.08).toFixed(2)}s" x="${f1(X(l)-t/2)}" y="${y0-8}" width="${t}" height="${h+16}" fill="#05060A"/>`;});
  /* repères des lettres de Fraunhofer */
  [[656.3,'C'],[589.3,'D'],[486.1,'F']].forEach(([l,k])=>{g+=`<line x1="${f1(X(l))}" y1="${y0+h+14}" x2="${f1(X(l))}" y2="${y0+h+34}" stroke="#fff" opacity=".7"/><text x="${f1(X(l))}" y="${y0+h+56}" font-size="22" font-weight="700" text-anchor="middle" fill="#fff" opacity=".85">${k}</text>`;});
  /* graduations */
  for(let l=400;l<=700;l+=20)g+=`<line x1="${f1(X(l))}" y1="${y0-22}" x2="${f1(X(l))}" y2="${y0-(l%100?14:4)}" stroke="#fff" opacity=".5"/>`;
  return g;};

FIG['as2-prism']=n=>{
  const W=n?360:900,Hh=n?470:350;let g='';
  const x0=n?20:60,w=n?320:780,y0=n?150:120,h=n?60:70;
  const FL=[[656.3,'C','hydrogène'],[589.3,'D','sodium'],[527.0,'E','fer'],[517.3,'b','magnésium'],[486.1,'F','hydrogène'],[430.8,'G','fer, calcium']];
  g+=T(x0,y0-58,n?'Spectre du Soleil, du violet au rouge':'Spectre du Soleil, du violet au rouge (de 390 à 700 nanomètres)','font-size="13" fill="var(--ink3)"');
  g+=band('as2pr',x0,y0,w,h,FL.map(f=>[f[0],f[1]==='D'?4:2.5]),'abs');
  for(let i=0;i<34;i++){const l=395+((i*37)%300);g+=`<rect x="${f1(NM(x0,w,l))}" y="${y0}" width="1" height="${h}" fill="#05060A" opacity=".5"/>`;}
  FL.forEach(([l,k,e],i)=>{const x=NM(x0,w,l),up=i%2===0;
    g+=`<line x1="${f1(x)}" y1="${up?y0-8:y0+h+8}" x2="${f1(x)}" y2="${up?y0-26:y0+h+26}" stroke="var(--ink3)"/>`+T(f1(x),up?y0-32:y0+h+42,k,'font-size="15" font-weight="700" text-anchor="middle" fill="var(--ink)"');});
  [400,500,600,700].forEach(l=>{g+=T(f1(NM(x0,w,Math.min(l,698))),y0+h+(n?78:84),l+' nm','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  const ly=n?y0+h+112:y0+h+118;
  if(!n){g+=lab(x0,ly,'Les raies de Fraunhofer (1814)')+small(x0,ly+22,'C et F : hydrogène · D : sodium · E : fer · b : magnésium · G : fer et calcium.')+small(x0,ly+44,'Chaque raie sombre est une couleur absente : de la lumière absorbée par les atomes de l\'atmosphère solaire.');}
  else{g+=lab(0,ly,'Raies de Fraunhofer (1814)')+small(0,ly+22,'C, F : hydrogène · D : sodium')+small(0,ly+40,'E : fer · b : magnésium')+small(0,ly+58,'G : fer et calcium')+small(0,ly+90,'Chaque raie sombre est une couleur')+small(0,ly+108,'absorbée par les atomes de')+small(0,ly+126,'l\'atmosphère du Soleil.');}
  return svg(W,Hh,"Spectre du Soleil traversé de raies sombres, désignées par des lettres depuis Fraunhofer",g);};

FIG['as2-kirchhoff']=n=>{
  const W=n?360:900,Hh=n?610:340;let g='';
  const rows=[['Corps chaud et dense','spectre continu','cont',[]],['Gaz chaud et peu dense','raies brillantes (émission)','emit',HL],['Gaz froid devant une source chaude','raies sombres (absorption)','abs',HL]];
  rows.forEach(([t,sub,mode,ls],i)=>{const yb=n?18+i*190:30+i*98;
    const sx=n?40:60,sy=n?yb+52:yb+38;
    if(i!==1)g+=`<circle cx="${sx}" cy="${sy}" r="20" fill="#FFB347"/>`;
    else g+=`<ellipse cx="${sx}" cy="${sy}" rx="26" ry="18" fill="none" stroke="var(--acc-ink)" stroke-width="2" stroke-dasharray="3 3"/><ellipse cx="${sx}" cy="${sy}" rx="18" ry="11" fill="var(--acc)" opacity=".5"/>`;
    if(i===2)g+=`<ellipse cx="${sx+50}" cy="${sy}" rx="16" ry="26" fill="var(--bg2)" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    const ax=i===2?sx+72:sx+32,bx=n?ax+40:230,bw=n?W-bx-6:380,by=sy-18;
    g+=`<line x1="${ax}" y1="${sy}" x2="${bx-14}" y2="${sy}" stroke="var(--ink3)" stroke-width="1.5"/><path d="M${bx-14} ${sy-5} L${bx-6} ${sy} L${bx-14} ${sy+5}Z" fill="var(--ink3)"/>`;
    g+=band('as2k'+i,bx,by,bw,36,ls,mode);
    if(!n){g+=T(bx,by-10,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(bx+bw+16,sy+5,sub);}
    else{g+=T(0,yb,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(bx,by+58,sub);}
  });
  g+=small(n?0:20,Hh-6,n?'Mêmes couleurs en émission et en absorption.':'Lois de Kirchhoff (1859-1860), ici avec l\'hydrogène : les raies sombres tombent exactement aux couleurs des raies brillantes.');
  return svg(W,Hh,"Les trois lois de Kirchhoff : spectre continu, raies d'émission, raies d'absorption",g);};

FIG['as2-barcode']=n=>{
  const W=n?360:900,Hh=n?410:350;let g='';
  const x0=n?20:150,w=n?320:600,bh=n?30:34;
  const rows=[['Hydrogène','emit',HL],['Sodium','emit',NA],['Hélium','emit',HE],['Soleil','abs',[...HL,...NA,[527,2],[517.3,2],[430.8,2]]]];
  rows.forEach(([t,mode,ls],i)=>{const y=(n?40:36)+i*(n?78:62)+(i===3?(n?16:14):0);
    g+=band('as2b'+i,x0,y,w,bh,ls,mode);
    g+=n?T(x0,y-8,t,'font-size="13" font-weight="700" fill="var(--ink)"'):T(x0-14,y+bh/2+5,t,'font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)"');});
  const yS=(n?40:36)+3*(n?78:62)+(n?16:14);
  [...HL,...NA].forEach(([l])=>{const x=NM(x0,w,l);g+=`<line x1="${f1(x)}" y1="${n?40:36}" x2="${f1(x)}" y2="${yS}" stroke="var(--ink3)" stroke-width="1" stroke-dasharray="2 4"/>`;});
  const ly=yS+bh+(n?36:40);
  if(!n){g+=lab(x0,ly,'Chaque élément a sa signature')+small(x0,ly+22,'On retrouve dans le Soleil les raies de l\'hydrogène et du sodium. La raie jaune de l\'hélium')+small(x0,ly+42,'(587,6 nm), vue en 1868 dans une éclipse, n\'appartenait à aucun élément connu sur Terre.');}
  else{g+=lab(0,ly,'Chaque élément a sa signature')+small(0,ly+22,'Les raies de l\'hydrogène et du sodium')+small(0,ly+40,'se retrouvent dans le Soleil. L\'hélium')+small(0,ly+58,'fut d\'abord vu dans le Soleil (1868).');}
  return svg(W,Hh,"Signatures spectrales de l'hydrogène, du sodium et de l'hélium comparées au spectre du Soleil",g);};

FIG['as2-sequence']=n=>{
  const W=n?360:900,Hh=n?470:360;let g='';
  const C=[['O','> 30 000','#9DB4FF'],['B','10 000-30 000','#AABFFF'],['A','7 500-10 000','#CAD8FF'],['F','6 000-7 500','#F8F7FF'],['G','5 200-6 000','#FFF4E8'],['K','3 700-5 200','#FFD2A1'],['M','2 400-3 700','#FFB56C']];
  const L=n?36:70,R=n?W-16:600,top=n?40:40,B=n?250:230,step=(R-L)/6;
  g+=`<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  C.forEach(([k,t,c],i)=>{const x=L+i*step;g+=`<circle cx="${f1(x)}" cy="${B+28}" r="${n?11:14}" fill="${c}" stroke="var(--ink3)"/>`+T(f1(x),B+(n?60:64),k,'font-size="17" font-weight="700" text-anchor="middle" fill="var(--ink)"');
    if(!n)g+=T(f1(x),B+82,t,'font-size="11" text-anchor="middle" fill="var(--ink3)"');});
  /* force des raies (allure qualitative) */
  const curve=(pk,wd,col,lbl,dy)=>{let d='';for(let i=0;i<=60;i++){const u=i/60*6,v=Math.exp(-((u-pk)**2)/(2*wd*wd));d+=(i?' L':'M')+f1(L+u*step)+' '+f1(B-8-v*(B-top-20));}
    const xl=L+pk*step;return `<path class="dr" d="${d}" fill="none" stroke="${col}" stroke-width="3"/>`+T(f1(xl),f1(top+dy),lbl,`font-size="12.5" font-weight="700" text-anchor="middle" fill="${col}"`);};
  g+=curve(2,.8,'var(--acc-ink)','hydrogène',4)+curve(4.3,.7,'var(--acc2-ink)','calcium ionisé',4)+curve(6,.5,'var(--ink2)','',24)+T(f1(R-(n?30:40)),f1(top+(n?60:70)),'molécules','font-size="12.5" font-weight="700" text-anchor="end" fill="var(--ink2)"');
  g+=T(L-6,top-16,'force des raies','font-size="12" fill="var(--ink3)"');
  if(!n){g+=T((L+R)/2,B+104,'température de surface (kelvins), de la plus chaude à la plus froide','font-size="12" text-anchor="middle" fill="var(--ink3)"');
    const lx=640;g+=lab(lx,60,'O B A F G K M')+small(lx,82,'Classement d\'Annie Jump Cannon')+small(lx,100,'(Henry Draper Catalogue, 1918-1924).')+lab(lx,146,'Une raie faible ne veut pas dire','fill="var(--acc-ink)"')+lab(lx,166,'un élément rare','fill="var(--acc-ink)"')+small(lx,190,'Trop chaud, l\'hydrogène s\'ionise ;')+small(lx,208,'trop froid, ses atomes ne sont pas')+small(lx,226,'dans le bon état pour absorber.')+small(lx,252,'Saha (1920), puis Payne (1925).')+small(lx,280,'Le Soleil est de type G2.');}
  else{g+=T(W/2,B+82,'du plus chaud au plus froid','font-size="12" text-anchor="middle" fill="var(--ink3)"')+lab(0,Hh-110,'Une raie faible ne veut pas dire','fill="var(--acc-ink)"')+lab(0,Hh-90,'un élément rare.','fill="var(--acc-ink)"')+small(0,Hh-66,'Les raies de l\'hydrogène culminent')+small(0,Hh-48,'vers 10 000 K (type A). Le Soleil')+small(0,Hh-30,'est de type G2.')+small(0,Hh-8,'Allure qualitative. Saha 1920, Payne 1925.');}
  if(!n)g+=small(20,Hh-6,'Allure qualitative de la force des raies selon la température.');
  return svg(W,Hh,"La séquence spectrale OBAFGKM et la force des raies selon la température",g);};

Object.assign(META,{
 'as2-prism':{k:'Observation',t:'Un code-barres dans la lumière',c:"Étalé par un prisme, le spectre du Soleil est traversé de centaines de raies sombres. Fraunhofer les cartographie en 1814 et nomme les plus nettes par des lettres, toujours utilisées.",s:"Fraunhofer (1814-1815) ; longueurs d'onde modernes ; schéma de la plateforme"},
 'as2-kirchhoff':{k:'Loi',t:'Trois sortes de spectres',c:"Un corps chaud et dense donne un arc-en-ciel continu. Un gaz chaud et peu dense émet des raies brillantes. Le même gaz, plus froid et placé devant une source chaude, absorbe exactement les mêmes couleurs.",s:"Kirchhoff et Bunsen (1859-1860) ; schéma de la plateforme"},
 'as2-barcode':{k:'Méthode',t:'Une signature par élément',c:"Chaque élément émet et absorbe ses propres couleurs. En comparant les raies du Soleil à celles mesurées en laboratoire, on lit sa composition à 150 millions de kilomètres.",s:"Longueurs d'onde : NIST Atomic Spectra Database ; schéma de la plateforme"},
 'as2-sequence':{k:'Classement',t:'La température commande les raies',c:"Les étoiles se rangent en sept types, du bleu très chaud au rouge plus froid. La force d'une raie dépend surtout de la température : c'est la clé qui a permis à Cecilia Payne de mesurer la vraie composition des étoiles.",s:"Cannon (1918-1924), Saha (1920), Payne (1925) ; allure qualitative"}
});

/* ---------- 1.3 Le diagramme de Hertzsprung-Russell ---------- */
/* étoiles de référence : température (K), luminosité (Soleil = 1), valeurs approchées */
const HRS=[['Soleil',5772,1],['Sirius A',9940,25],['Véga',9600,40],['Rigel',12100,1.2e5],['Bételgeuse',3600,1e5],['Aldébaran',3900,440],['Proxima du Centaure',3040,.0016],['Sirius B',25000,.025],['40 Eridani B',16500,.013]];
const hrAxes=(L,R,T0,B)=>{const X=t=>L+(R-L)*(Math.log10(40000)-Math.log10(t))/(Math.log10(40000)-Math.log10(2500)),Y=l=>B-(B-T0)*(Math.log10(l)+5)/11;return {X,Y};};
SC.scenes.as3=(r,W,Hh)=>{let g='';const {X,Y}=hrAxes(420,1160,40,370);
  for(let i=0;i<220;i++){const t=Math.log10(3000)+r()*(Math.log10(30000)-Math.log10(3000)),T=Math.pow(10,t),lm=7.2*Math.log10(T/5772)+(r()-.5)*.8;const x=X(T),y=Y(Math.pow(10,lm));if(y<30||y>390)continue;
    const c=wl(700-(t-3.47)/(4.48-3.47)*300);g+=`<circle class="pop" style="animation-delay:${(i*.004).toFixed(3)}s" cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5+r()*2.5)}" fill="${c}" opacity="${f1(.5+r()*.5)}"/>`;}
  for(let i=0;i<40;i++){const T=3500+r()*1800,l=Math.pow(10,1.6+r()*1.6);g+=`<circle cx="${f1(X(T))}" cy="${f1(Y(l))}" r="${f1(2.5+r()*3)}" fill="#FFB56C" opacity=".8"/>`;}
  for(let i=0;i<14;i++){const T=8000+r()*14000,l=Math.pow(10,-3.3+r()*1.3);g+=`<circle cx="${f1(X(T))}" cy="${f1(Y(l))}" r="2" fill="#fff" opacity=".85"/>`;}
  return g;};

FIG['as3-diagram']=n=>{
  const W=n?360:900,Hh=n?520:470;let g='';
  const L=n?44:80,R=n?W-12:620,T0=24,B=n?330:400;const {X,Y}=hrAxes(L,R,T0,B);
  /* zones */
  let ms='';for(let i=0;i<=40;i++){const t=Math.log10(2800)+i/40*(Math.log10(38000)-Math.log10(2800)),T=Math.pow(10,t),lm=7.2*Math.log10(T/5772);ms+=(i?' L':'M')+f1(X(T))+' '+f1(Y(Math.pow(10,lm)));}
  g+=`<path d="${ms}" fill="none" stroke="var(--acc)" stroke-width="${n?20:28}" stroke-linecap="round" opacity=".35"/>`;
  g+=`<ellipse cx="${f1(X(4300))}" cy="${f1(Y(200))}" rx="${n?36:60}" ry="${n?26:36}" fill="#FFB56C" opacity=".35"/>`;
  g+=`<rect x="${f1(X(30000))}" y="${f1(Y(1e6))}" width="${f1(X(3200)-X(30000))}" height="${f1(Y(1e4)-Y(1e6))}" rx="12" fill="var(--acc2)" opacity=".18"/>`;
  g+=`<ellipse cx="${f1(X(15000))}" cy="${f1(Y(.004))}" rx="${n?26:46}" ry="${n?14:20}" fill="var(--ink3)" opacity=".25"/>`;
  /* rayons constants : L = R² (T/5772)^4 */
  [[.01,'0,01 R☉'],[1,'1 R☉'],[100,'100 R☉']].forEach(([rr,lb])=>{let d='',last=null;for(let i=0;i<=30;i++){const t=Math.log10(2600)+i/30*(Math.log10(39000)-Math.log10(2600)),T=Math.pow(10,t),l=rr*rr*Math.pow(T/5772,4);const y=Y(l);if(y<T0||y>B)continue;d+=(d?' L':'M')+f1(X(T))+' '+f1(y);last=[X(T),y];}
    if(d)g+=`<path d="${d}" fill="none" stroke="var(--ink3)" stroke-width="1" stroke-dasharray="3 5"/>`;});
  /* axes */
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [-4,-2,0,2,4,6].forEach(e=>{const y=Y(Math.pow(10,e));g+=`<line x1="${L-4}" y1="${f1(y)}" x2="${L}" y2="${f1(y)}" stroke="var(--ink)"/>`+T(L-8,f1(y+4),e===0?'1':'10'+({'-4':'⁻⁴','-2':'⁻²','2':'²','4':'⁴','6':'⁶'}[e]),'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  (n?[30000,10000,5000,3000]:[30000,10000,6000,4000,3000]).forEach(t=>{const x=X(t);g+=`<line x1="${f1(x)}" y1="${B}" x2="${f1(x)}" y2="${B+4}" stroke="var(--ink)"/>`+T(f1(x),B+17,t>=10000?(t/1000)+' 000':String(t).replace(/(\d)(\d{3})$/,'$1 $2'),'font-size="11" text-anchor="middle" fill="var(--ink3)"');});
  g+=T((L+R)/2,B+34,n?'température de surface (K)':'température de surface (K) · de la plus chaude à la plus froide','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');
  g+=T(L-6,T0-8,'luminosité (Soleil = 1)','font-size="11.5" fill="var(--ink3)"');
  /* zones nommées */
  g+=T(f1(X(16000)),f1(Y(300)),'séquence principale','font-size="13" font-weight="700" fill="var(--acc-ink)" transform="rotate(-38 '+f1(X(16000))+' '+f1(Y(300))+')"');
  g+=T(f1(X(4300)),f1(Y(200)-(n?32:44)),'géantes','font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  g+=T(f1(X(9000)),f1(Y(1e6)+16),'supergéantes','font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  g+=T(f1(X(15000)),f1(Y(.004)+(n?28:36)),'naines blanches','font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  /* étoiles */
  const show=n?['Soleil','Rigel','Bételgeuse','Proxima du Centaure','Sirius B']:HRS.map(h=>h[0]);
  HRS.filter(h=>show.includes(h[0])).forEach(([nm,t,l],i)=>{const x=X(t),y=Y(l),sun=nm==='Soleil';
    g+=`<circle class="pop" style="animation-delay:${(.2+i*.06).toFixed(2)}s" cx="${f1(x)}" cy="${f1(y)}" r="${sun?7:5}" fill="${sun?'var(--acc2)':'var(--ink)'}" stroke="var(--bg)" stroke-width="1.5"/>`;
    const right=t<7000?false:true,dx=right?9:-9,anc=right?'start':'end';const lbl=n&&nm==='Proxima du Centaure'?'Proxima':nm;
    g+=T(f1(x+(nm==='Proxima du Centaure'?-9:dx)),f1(y+4+(nm==='Véga'?-10:nm==='Sirius A'?10:0)),esc(lbl),`font-size="12" font-weight="${sun?700:500}" text-anchor="${nm==='Proxima du Centaure'?'end':anc}" fill="var(--ink)"`);});
  if(!n){const lx=650;g+=lab(lx,40,'Lire le diagramme')+small(lx,62,'En haut, les étoiles lumineuses ;')+small(lx,80,'à gauche, les plus chaudes.')+lab(lx,120,'9 étoiles sur 10','fill="var(--acc-ink)"')+small(lx,142,'sont sur la séquence principale :')+small(lx,160,'elles transforment de l\'hydrogène')+small(lx,178,'en hélium dans leur cœur.')+small(lx,214,'Pointillés : rayon constant.')+small(lx,232,'Une même température avec plus')+small(lx,250,'de lumière veut dire une étoile')+small(lx,268,'plus grande.')+small(lx,310,'Valeurs approchées ; le Soleil')+small(lx,328,'est le point coloré.');}
  else{g+=lab(0,B+64,'9 étoiles sur 10 sur la séquence','fill="var(--acc-ink)"')+lab(0,B+84,'principale.','fill="var(--acc-ink)"')+small(0,B+108,'Pointillés : rayon constant (0,01, 1 et')+small(0,B+126,'100 fois celui du Soleil). Le Soleil')+small(0,B+144,'est le point coloré. Valeurs approchées.');}
  return svg(W,Hh,"Diagramme de Hertzsprung-Russell : luminosité en fonction de la température des étoiles",g);};

FIG['as3-maury']=n=>{
  const W=n?360:900,Hh=n?380:290;let g='';const x0=n?20:220,w=n?320:420;
  const lines=[[656.3],[486.1],[434.0],[410.2],[589.3],[527],[430.8]];
  const strip=(y,wd,id)=>{let gg=band(id,x0,y,w,40,[],'cont');lines.forEach(([l],i)=>{const x=NM(x0,w,l);gg+=`<defs><linearGradient id="${id}${i}" x1="0" x2="1"><stop offset="0" stop-color="#05060A" stop-opacity="0"/><stop offset=".5" stop-color="#05060A" stop-opacity=".95"/><stop offset="1" stop-color="#05060A" stop-opacity="0"/></linearGradient></defs><rect x="${f1(x-wd/2)}" y="${y}" width="${wd}" height="40" fill="url(#${id}${i})"/>`;});return gg;};
  const y1=n?44:50,y2=n?150:140;
  g+=strip(y1,3,'mya')+strip(y2,12,'myb');
  if(!n){g+=lab(20,y1+16,'Géante')+small(20,y1+36,'raies fines')+lab(20,y2+16,'Naine')+small(20,y2+36,'raies élargies');
    g+=small(x0+w+20,y1+16,'atmosphère étendue,')+small(x0+w+20,y1+34,'gaz peu dense')+small(x0+w+20,y2+16,'atmosphère compacte,')+small(x0+w+20,y2+34,'gaz plus dense');
    g+=lab(20,y2+90,'Même type spectral, même température, mais pas la même taille')+small(20,y2+112,'Dans un gaz dense, les atomes se bousculent et leurs raies s\'élargissent. Antonia Maury remarque dès 1897')+small(20,y2+130,'des étoiles aux raies particulièrement fines ; Hertzsprung montre en 1905 qu\'elles sont bien plus lumineuses.');}
  else{g+=T(x0,y1-8,'Géante : raies fines','font-size="13" font-weight="700" fill="var(--ink)"')+T(x0,y2-8,'Naine : raies élargies','font-size="13" font-weight="700" fill="var(--ink)"');
    g+=lab(0,y2+80,'Même température,')+lab(0,y2+100,'pas la même taille')+small(0,y2+124,'Dans un gaz dense, les raies')+small(0,y2+142,'s\'élargissent. Maury (1897) repère les')+small(0,y2+160,'raies fines ; Hertzsprung (1905) montre')+small(0,y2+178,'que ces étoiles sont plus lumineuses.');}
  return svg(W,Hh,"Raies fines d'une géante et raies élargies d'une naine de même type spectral",g);};

FIG['as3-radius']=n=>{
  const W=n?360:900,Hh=n?470:330;let g='';
  /* tailles à l'échelle relative, Bételgeuse tronquée */
  const cy=n?150:150,sunR=n?10:14;
  g+=`<defs><clipPath id="as3rc"><rect x="0" y="0" width="${W}" height="${n?250:Hh}"/></clipPath></defs><circle clip-path="url(#as3rc)" cx="${n?-560:-760}" cy="${cy}" r="${n?660:900}" fill="#FFB56C" opacity=".55"/>`;
  const bx=n?120:200;g+=T(n?10:14,cy-(n?110:120),'Bételgeuse (bord)','font-size="12.5" font-weight="700" fill="var(--ink)"');
  const sx=n?190:380;g+=`<circle class="pop" cx="${sx}" cy="${cy}" r="${sunR}" fill="var(--acc2)"/>`+T(sx,cy+sunR+20,'Soleil','font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  const wx=n?250:470;g+=`<circle class="pop" cx="${wx}" cy="${cy}" r="1.6" fill="var(--ink)"/>`+T(wx,cy+22,'Sirius B','font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(wx,cy+38,'(taille de la Terre)','font-size="11" text-anchor="middle" fill="var(--ink3)"');
  if(!n){const lx=600;g+=lab(lx,50,'L = 4π R² σ T⁴','fill="var(--acc-ink)"')+small(lx,72,'Loi de Stefan-Boltzmann : connaissant la')+small(lx,90,'luminosité L et la température T, on en')+small(lx,108,'déduit le rayon R.')+lab(lx,150,'Bételgeuse')+small(lx,170,'3 600 K, environ 100 000 Soleils :')+small(lx,188,'un rayon de plusieurs centaines de Soleils.')+lab(lx,226,'Sirius B')+small(lx,246,'25 000 K, mais environ 40 fois moins lumineuse')+small(lx,264,'que le Soleil : un rayon de l\'ordre de')+small(lx,282,'1 % de celui du Soleil.');
    g+=small(170,Hh-8,'Soleil et Sirius B à la même échelle ; Bételgeuse déborderait largement le cadre.');}
  else{g+=lab(0,270,'L = 4π R² σ T⁴','fill="var(--acc-ink)"')+small(0,292,'Luminosité et température donnent')+small(0,310,'le rayon (loi de Stefan-Boltzmann).')+small(0,340,'Bételgeuse : 3 600 K, ~100 000 Soleils,')+small(0,358,'rayon de plusieurs centaines de Soleils.')+small(0,388,'Sirius B : 25 000 K, mais 40 fois moins')+small(0,406,'lumineuse que le Soleil : environ 1 %')+small(0,424,'de son rayon, la taille de la Terre.')+small(0,456,'Même échelle pour le Soleil et Sirius B.');}
  return svg(W,Hh,"Tailles comparées de Bételgeuse, du Soleil et de la naine blanche Sirius B",g);};

FIG['as3-mass']=n=>{
  const W=n?360:900,Hh=n?500:320;let g='';
  const rows=[[.5,'0,5'],[1,'1 (Soleil)'],[2,'2'],[5,'5'],[10,'10'],[20,'20']];
  const L0=n?100:150,R=n?W-110:470,top=n?40:40,rh=n?40:38;
  const ly=m=>Math.log10(Math.pow(m,3.5)),ty=m=>Math.log10(10e9*Math.pow(m,-2.5));
  g+=T(n?0:L0,top-14,n?'luminosité (Soleil = 1) et durée de vie':'luminosité (Soleil = 1) et durée de vie sur la séquence principale','font-size="12" fill="var(--ink3)"');
  rows.forEach(([m,lb],i)=>{const y=top+i*rh*(n?1.5:1.25);const lum=Math.pow(m,3.5),life=10e9*Math.pow(m,-2.5);
    const wl1=(R-L0)*(Math.log10(lum)+1.2)/6.2,wl2=(R-L0)*(Math.log10(life)-6.5)/4.6;
    g+=T(L0-10,y+12,lb+' M☉','font-size="12.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<rect class="pop" style="animation-delay:${(i*.06).toFixed(2)}s" x="${L0}" y="${y}" width="${f1(Math.max(4,wl1))}" height="12" fill="var(--acc2)"/>`+T(f1(L0+Math.max(4,wl1)+6),y+11,(lum>=100?Math.round(lum).toLocaleString('fr-FR'):lum.toLocaleString('fr-FR',{maximumFractionDigits:2}))+' L☉','font-size="11.5" fill="var(--ink2)"');
    g+=`<rect class="pop" style="animation-delay:${(.3+i*.06).toFixed(2)}s" x="${L0}" y="${y+15}" width="${f1(Math.max(4,wl2))}" height="12" fill="var(--acc)"/>`+T(f1(L0+Math.max(4,wl2)+6),y+26,life>=1e9?(life/1e9).toLocaleString('fr-FR',{maximumFractionDigits:0})+(n?' milliards':' milliards d\'années'):Math.round(life/1e6).toLocaleString('fr-FR')+(n?' millions':' millions d\'années'),'font-size="11.5" fill="var(--ink2)"');});
  if(!n){const lx=680;g+=lab(lx,60,'L ≈ M^3,5','fill="var(--acc-ink)"')+small(lx,82,'Eddington, 1924 : sur la séquence')+small(lx,100,'principale, la luminosité dépend')+small(lx,118,'surtout de la masse.')+lab(lx,160,'Les grosses étoiles')+lab(lx,180,'vivent vite')+small(lx,202,'Deux fois plus de carburant, mais')+small(lx,220,'onze fois plus dépensé : leur vie')+small(lx,238,'est bien plus courte.')+small(lx,276,'Ordres de grandeur, échelles')+small(lx,294,'logarithmiques.');}
  else{g+=lab(0,Hh-80,'L ≈ M^3,5 (Eddington, 1924)','fill="var(--acc-ink)"')+small(0,Hh-56,'Les grosses étoiles brillent bien plus')+small(0,Hh-38,'et vivent bien moins longtemps.')+small(0,Hh-10,'Ordres de grandeur, échelles log.');}
  return svg(W,Hh,"Relation masse-luminosité et durée de vie des étoiles sur la séquence principale",g);};

Object.assign(META,{
 'as3-diagram':{k:'Carte',t:'Le diagramme de Hertzsprung-Russell',c:"En plaçant chaque étoile selon sa température et sa luminosité, on découvre qu'elles ne se répartissent pas au hasard. La plupart s'alignent sur une diagonale, la séquence principale ; quelques-unes sont des géantes, d'autres de minuscules naines blanches.",s:"Hertzsprung (1911), Russell (1914) ; valeurs approchées ; schéma de la plateforme"},
 'as3-maury':{k:'Indice',t:'Des raies fines pour les géantes',c:"Deux étoiles de même couleur peuvent avoir des raies plus ou moins larges. Les raies fines trahissent une atmosphère étendue et peu dense : celle d'une géante.",s:"Maury (1897), Hertzsprung (1905) ; schéma de la plateforme"},
 'as3-radius':{k:'Calcul',t:'Peser la lumière pour mesurer la taille',c:"Une étoile émet d'autant plus qu'elle est chaude et grande. Connaissant sa luminosité et sa température, on calcule son rayon, sans jamais la voir comme un disque.",s:"Loi de Stefan-Boltzmann ; valeurs approchées"},
 'as3-mass':{k:'Loi',t:'La masse décide de tout',c:"Sur la séquence principale, une étoile deux fois plus massive brille environ onze fois plus. Elle épuise donc son carburant bien plus vite : la masse fixe à la fois l'éclat et la durée de vie.",s:"Eddington (1924) ; ordres de grandeur avec L ∝ M^3,5 et une durée de 10 milliards d'années pour le Soleil"}
});

/* ---------- 2.1 Pourquoi le Soleil brille ---------- */
SC.scenes.as4=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  [[170,'#FFB347',.25],[120,'#FFC94A',.35],[70,'#FFE08A',.55],[30,'#FFFFFF',.9]].forEach(([rr,c,o],i)=>{g+=`<circle class="pop" style="animation-delay:${(i*.12).toFixed(2)}s" cx="${cx}" cy="${cy}" r="${rr}" fill="${c}" opacity="${o}"/>`;});
  /* marche au hasard d'un photon */
  let x=cx,y=cy,d=`M${x} ${y}`;for(let i=0;i<70;i++){const a=r()*6.283,l=8+r()*10;x+=Math.cos(a)*l;y+=Math.sin(a)*l;if(Math.hypot(x-cx,y-cy)>165)break;d+=` L${f1(x)} ${f1(y)}`;}
  g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9"/>`;
  /* neutrinos en ligne droite */
  for(let i=0;i<7;i++){const a=-2.6+i*.18;g+=`<line class="dr" style="animation-delay:${(.5+i*.08).toFixed(2)}s" x1="${cx}" y1="${cy}" x2="${f1(cx+Math.cos(a)*900)}" y2="${f1(cy+Math.sin(a)*900)}" stroke="var(--acc2)" stroke-width="1.4" stroke-dasharray="2 6" opacity=".8"/>`;}
  return g;};

FIG['as4-budget']=n=>{
  const W=n?360:900,Hh=n?430:300;let g='';
  const rows=[['Combustion (charbon)',3e3,'#A9A9A9','quelques milliers d\'années'],['Contraction (Kelvin)',3e7,'var(--acc2)','quelques dizaines de millions d\'années'],['Fusion de l\'hydrogène',1e10,'var(--acc)','environ 10 milliards d\'années']];
  const L0=n?0:210,R=n?W-10:560,top=n?44:50,lg=v=>(Math.log10(v)-3)/(10.5-3),rh=n?84:62;
  rows.forEach(([t,v,c,lb],i)=>{const y=top+i*rh;const w=Math.max(6,(R-L0)*lg(v));
    if(n)g+=T(0,y-8,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"');else g+=T(L0-12,y+16,esc(t),'font-size="13.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<rect class="pop" style="animation-delay:${(i*.15).toFixed(2)}s" x="${L0}" y="${y}" width="${f1(w)}" height="24" fill="${c}"/>`+T(n?0:L0,n?y+42:y+40,esc(lb),'font-size="12" fill="var(--ink2)"');});
  /* repères : âge exigé par la géologie, âge du Soleil */
  [[3e8,n?'Darwin : 300 millions d\'années':'Darwin (1859) : au moins 300 millions d\'années'],[4.6e9,n?'âge du Soleil : 4,6 milliards':'âge du Soleil : 4,6 milliards d\'années']].forEach(([v,t],i)=>{const x=L0+(R-L0)*lg(v),y1=top-14,y2=top+3*rh-(n?10:20);g+=`<line x1="${f1(x)}" y1="${y1}" x2="${f1(x)}" y2="${y2}" stroke="var(--ink)" stroke-dasharray="4 4"/>`+T(f1(x),y2+16+i*16,esc(t),`font-size="11.5" text-anchor="${n?'end':'middle'}" fill="var(--ink)"`);});
  if(!n)g+=lab(700,70,'Quel carburant ?')+small(700,92,'Seule la fusion tient')+small(700,110,'des milliards d\'années.')+small(700,140,'Échelle logarithmique.');
  else g+=small(0,Hh-8,'Échelle logarithmique.');
  return svg(W,Hh,"Durée de vie du Soleil selon trois sources d'énergie possibles",g);};

FIG['as4-pp']=n=>{
  const W=n?360:900,Hh=n?520:370;let g='';
  const P=(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r||10}" fill="#FF6F5E"/><text x="${f1(x)}" y="${f1(y+4)}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">p</text>`;
  const N=(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r||10}" fill="#6B8BD6"/><text x="${f1(x)}" y="${f1(y+4)}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">n</text>`;
  const arrow=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2-8}" y2="${y2}" stroke="var(--ink3)" stroke-width="1.5"/><path d="M${x2-8} ${y2-5} L${x2} ${y2} L${x2-8} ${y2+5}Z" fill="var(--ink3)"/>`;
  const steps=[
    [g1=>P(g1[0]-12,g1[1])+P(g1[0]+12,g1[1]),g1=>P(g1[0]-11,g1[1])+N(g1[0]+11,g1[1]),'1. Deux protons fusionnent ; l\'un devient neutron','deutérium + positron + neutrino'],
    [g1=>P(g1[0]-11,g1[1])+N(g1[0]+11,g1[1])+P(g1[0]+40,g1[1]),g1=>P(g1[0]-12,g1[1]-9)+P(g1[0]+12,g1[1]-9)+N(g1[0],g1[1]+11),'2. Le deutérium capte un proton','hélium 3 + rayon gamma'],
    [g1=>P(g1[0]-12,g1[1]-9)+P(g1[0]+12,g1[1]-9)+N(g1[0],g1[1]+11)+P(g1[0]+48,g1[1]-9)+P(g1[0]+72,g1[1]-9)+N(g1[0]+60,g1[1]+11),g1=>P(g1[0]-11,g1[1]-11)+P(g1[0]+11,g1[1]+11)+N(g1[0]+11,g1[1]-11)+N(g1[0]-11,g1[1]+11),'3. Deux hélium 3 se rencontrent','hélium 4 + deux protons libérés']];
  steps.forEach(([a,b,t,res],i)=>{const y=n?60+i*150:70+i*80;const xa=n?40:90,xb=n?220:330;
    g+=`<g class="pop" style="animation-delay:${(i*.25).toFixed(2)}s">${a([xa,y])}${arrow(n?(xa+(i===2?100:i===1?60:30)):(xa+(i===2?100:i===1?60:30)),y,xb-30,y)}${b([xb,y])}</g>`;
    if(!n)g+=T(420,y-4,esc(t),'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(420,y+15,esc(res),'font-size="12.5" fill="var(--ink2)"');
    else g+=T(0,y-34,esc(t),'font-size="12.5" font-weight="700" fill="var(--ink)"')+T(0,y+46,esc(res),'font-size="12" fill="var(--ink2)"');});
  const ly=n?Hh-58:Hh-56;
  g+=lab(n?0:20,ly,n?'Bilan : 4 protons → 1 hélium 4':'Bilan : 4 protons → 1 hélium 4 + 0,7 % de masse transformée en énergie','fill="var(--acc-ink)"');
  if(n)g+=small(0,ly+20,'0,7 % de la masse devient de l\'énergie.')+small(0,ly+40,'Étapes 1 et 2 ont lieu deux fois.');
  else g+=small(20,ly+22,'Les étapes 1 et 2 ont lieu deux fois pour chaque noyau d\'hélium formé.')+small(20,ly+40,'La première est très lente : un proton du cœur attend en moyenne des milliards d\'années avant de réagir.');
  return svg(W,Hh,"La chaîne proton-proton : quatre protons deviennent un noyau d'hélium",g);};

FIG['as4-interior']=n=>{
  const W=n?360:900,Hh=n?520:360;let g='';const cx=n?180:220,cy=n?190:180,R=n?150:160;
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFB347" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="${f1(R*.7)}" fill="#FFC94A" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${f1(R*.25)}" fill="#FFF2B0"/>`;
  /* convection : petites boucles */
  for(let i=0;i<12;i++){const a=i/12*6.283,rr=R*.85;g+=`<circle cx="${f1(cx+Math.cos(a)*rr)}" cy="${f1(cy+Math.sin(a)*rr)}" r="${f1(R*.11)}" fill="none" stroke="#C2622A" stroke-width="1.2" opacity=".6"/>`;}
  /* marche au hasard */
  const rr0=H('as4walk');let s=rr0||1;const rnd=()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};
  let x=cx,y=cy,d=`M${x} ${y}`;for(let i=0;i<120;i++){const a=rnd()*6.283,l=5+rnd()*6;const nx=x+Math.cos(a)*l,ny=y+Math.sin(a)*l;if(Math.hypot(nx-cx,ny-cy)>R*.7)break;x=nx;y=ny;d+=` L${f1(x)} ${f1(y)}`;}
  g+=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
  g+=`<line x1="${cx}" y1="${cy}" x2="${cx+R+(n?10:60)}" y2="${cy-R-(n?10:20)}" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="3 5"/>`;
  const lbl=[[0,'Cœur : environ 15 millions de degrés','fusion de l\'hydrogène'],[1,'Zone radiative','la lumière y erre des dizaines de milliers d\'années'],[2,'Zone convective','la chaleur monte par brassage'],[3,'Surface : 5 772 K','la lumière part : 8 minutes jusqu\'à la Terre']];
  if(!n){lbl.forEach(([i,t,d2])=>{const y0=60+i*64,xr=[R*.12,R*.5,R*.85,R][i];g+=`<line x1="${f1(cx+xr*.71)}" y1="${f1(cy+xr*.71)}" x2="440" y2="${y0+38-20}" stroke="var(--ink3)"/>`;g+=lab(450,y0+16,t)+small(450,y0+36,d2);});
    g+=T(450,330,'Pointillés : un neutrino sort du cœur en deux secondes, sans obstacle.','font-size="13" fill="var(--acc2-ink)"');}
  else{lbl.forEach(([i,t,d2])=>{const y0=360+i*36;g+=T(0,y0,esc(t),'font-size="12.5" font-weight="700" fill="var(--ink)"')+T(0,y0+15,esc(d2),'font-size="11.5" fill="var(--ink2)"');});g+=T(0,Hh-6,'Pointillés : un neutrino sort en deux secondes.','font-size="11.5" fill="var(--acc2-ink)"');}
  return svg(W,Hh,"Coupe du Soleil : cœur, zone radiative, zone convective et surface",g);};

FIG['as4-neutrino']=n=>{
  const W=n?360:900,Hh=n?440:320;let g='';
  const rows=[['Prévision du modèle solaire',1,'var(--ink3)'],['Davis, Homestake (1967-1994)',.33,'var(--acc2)'],['SNO : neutrinos de type électron',.35,'var(--acc2)'],['SNO : tous les types (2002)',1,'var(--acc)']];
  const L0=n?0:290,R=n?W-60:580,top=n?44:50,rh=n?84:56;
  rows.forEach(([t,v,c],i)=>{const y=top+i*rh,w=(R-L0)*v;
    if(n)g+=T(0,y-8,esc(t),'font-size="12.5" font-weight="700" fill="var(--ink)"');else g+=T(L0-12,y+16,esc(t),'font-size="13.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<rect class="pop" style="animation-delay:${(i*.15).toFixed(2)}s" x="${L0}" y="${y}" width="${f1(w)}" height="24" fill="${c}"/>`+T(f1(L0+w+8),y+17,v===1?'100 %':'≈ '+Math.round(v*100)+' %','font-size="12.5" font-weight="700" fill="var(--ink2)"');});
  if(!n)g+=lab(690,64,'Le mystère résolu')+small(690,86,'Les neutrinos changent de')+small(690,104,'type en chemin. Le détecteur')+small(690,122,'de Davis ne voyait que l\'un')+small(690,140,'des trois types.')+small(690,176,'Valeurs arrondies, flux des')+small(690,194,'neutrinos les plus énergétiques.');
  else g+=small(0,Hh-46,'Les neutrinos changent de type en chemin ;')+small(0,Hh-28,'Davis n\'en voyait qu\'un sur trois.')+small(0,Hh-8,'Valeurs arrondies.');
  return svg(W,Hh,"Neutrinos solaires mesurés comparés à la prévision du modèle du Soleil",g);};

Object.assign(META,{
 'as4-budget':{k:'Énigme',t:'Quel carburant pour le Soleil ?',c:"Un Soleil en charbon s'éteindrait en quelques milliers d'années ; un Soleil qui se contracte, en quelques dizaines de millions. Seule la fusion nucléaire tient les 4,6 milliards d'années que révèlent les roches et les météorites.",s:"Kelvin (1862), Darwin (1859) ; ordres de grandeur ; échelle logarithmique"},
 'as4-pp':{k:'Mécanisme',t:'La chaîne proton-proton',c:"En trois étapes, quatre protons deviennent un noyau d'hélium. À chaque noyau formé, 0,7 % de la masse est libérée sous forme d'énergie, et deux neutrinos s'échappent.",s:"Bethe et Critchfield (1938) ; schéma simplifié"},
 'as4-interior':{k:'Coupe',t:"Le long voyage de l'énergie",c:"L'énergie naît au cœur, à quinze millions de degrés. La lumière erre des dizaines de milliers d'années avant d'atteindre la surface ; les neutrinos, eux, sortent en deux secondes.",s:"Modèle standard du Soleil ; proportions approchées"},
 'as4-neutrino':{k:'Mesure',t:'Le tiers manquant',c:"Pendant trente ans, on a capté trois fois moins de neutrinos solaires que prévu. En 2002, l'observatoire de Sudbury compte tous les types de neutrinos et retrouve exactement la prévision.",s:"Davis (Homestake), SNO (2001-2002) ; valeurs arrondies"}
});

/* ---------- 2.2 La naissance des étoiles ---------- */
const arrow2=(x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,S=5,bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L;return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w||1.8}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx-Math.sin(a)*S)} ${f1(by+Math.cos(a)*S)} L${f1(bx+Math.sin(a)*S)} ${f1(by-Math.cos(a)*S)}Z" fill="${col}"/>`;};
SC.scenes.as5=(r,W,Hh)=>{let g='';
  for(let i=0;i<26;i++){const rr=40+r()*120,x=520+r()*(680-rr*1.05),y=r()*Hh;g+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rr)}" ry="${f1(rr*.5)}" fill="#3A2A1A" opacity="${f1(.25+r()*.35)}"/>`;}
  [[760,150],[930,250],[1080,120]].forEach(([x,y],i)=>{g+=`<g class="pop" style="animation-delay:${(.3+i*.2).toFixed(1)}s"><ellipse cx="${x}" cy="${y}" rx="60" ry="12" fill="none" stroke="var(--acc)" stroke-width="1.6" opacity=".8"/><circle cx="${x}" cy="${y}" r="7" fill="#FFE6A8"/><line x1="${x}" y1="${y-14}" x2="${x}" y2="${y-70}" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 4" opacity=".7"/><line x1="${x}" y1="${y+14}" x2="${x}" y2="${y+70}" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 4" opacity=".7"/></g>`;});
  return g;};

FIG['as5-jeans']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';
  const cloud=(cx,cy,R,col)=>{let d='';for(let i=0;i<=36;i++){const a=i/36*6.283,rr=R*(1+.08*Math.sin(5*a)+.05*Math.cos(3*a));d+=(i?' L':'M')+f1(cx+Math.cos(a)*rr)+' '+f1(cy+Math.sin(a)*rr*.85);}return `<path d="${d}Z" fill="${col}" opacity=".5"/>`;};
  const pan=(cx,cy,R,t,sub,inw,outw,tag,col)=>{let s2=cloud(cx,cy,R,col);
    for(let k=0;k<8;k++){const a=k/8*6.283,x1=cx+Math.cos(a)*R*1.25,y1=cy+Math.sin(a)*R*1.05,x2=cx+Math.cos(a)*R*.55,y2=cy+Math.sin(a)*R*.47;
      s2+=k%2?arrow2(x1,y1,x1+(x2-x1)*inw,y1+(y2-y1)*inw,'var(--ink)',1.6):arrow2(cx+Math.cos(a)*R*.5,cy+Math.sin(a)*R*.42,cx+Math.cos(a)*R*(.5+outw),cy+Math.sin(a)*R*(.42+outw*.85),'var(--acc2-ink)',1.6);}
    s2+=T(cx,cy+R+30,esc(t),'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(cx,cy+R+48,esc(sub),'font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(cx,cy+5,esc(tag),'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"');return s2;};
  if(!n){g+=pan(170,120,62,'Petit nuage tiède','la pression l\'emporte',.55,.9,'stable','#9DB4FF')+pan(450,120,82,'Grand nuage froid','la gravité l\'emporte',.9,.35,'s\'effondre','#FFB56C');
    g+=lab(640,60,'Gravité contre pression')+T(640,84,'→ vers le centre : la gravité','font-size="13" fill="var(--ink)"')+T(640,104,'→ vers l\'extérieur : la pression du gaz','font-size="13" fill="var(--acc2-ink)"')+small(640,140,'Plus un nuage est massif et froid,')+small(640,158,'plus il est instable (Jeans, 1902).')+small(640,194,'Masse de Jeans : quelques masses')+small(640,212,'solaires pour un cœur dense à 10 K.');}
  else{g+=pan(90,90,50,'Petit nuage tiède','stable',.55,.9,'stable','#9DB4FF')+pan(270,90,60,'Grand et froid','s\'effondre',.9,.35,'chute','#FFB56C');
    g+=lab(0,250,'Gravité contre pression')+T(0,274,'flèches noires : la gravité','font-size="12.5" fill="var(--ink)"')+T(0,292,'flèches colorées : la pression','font-size="12.5" fill="var(--acc2-ink)"')+small(0,322,'Plus un nuage est massif et froid,')+small(0,340,'plus il est instable (Jeans, 1902).')+small(0,372,'Masse de Jeans : quelques masses')+small(0,390,'solaires pour un cœur dense à 10 K.');}
  return svg(W,Hh,"Critère de Jeans : la gravité contre la pression dans un nuage de gaz",g);};

FIG['as5-stages']=n=>{
  const W=n?360:900,Hh=n?640:290;let g='';
  const st=[['Nuage moléculaire','froid, sombre','≈ 10 K'],['Cœur dense','s\'effondre','≈ 100 000 ans'],['Proto-étoile','disque et jets','quelques 10⁵ ans'],['Jeune étoile','disque de poussière','≈ 1 à 10 millions d\'ans'],['Étoile et planètes','fusion allumée','séquence principale']];
  const draw=(i,x,y)=>{let s2='';if(i===0){for(let k=0;k<6;k++)s2+=`<ellipse cx="${f1(x-20+k*8)}" cy="${f1(y-6+(k%2)*10)}" rx="26" ry="15" fill="#6B5A48" opacity=".45"/>`;}
    if(i===1){s2+=`<ellipse cx="${x}" cy="${y}" rx="34" ry="24" fill="#6B5A48" opacity=".35"/><circle cx="${x}" cy="${y}" r="14" fill="#6B5A48" opacity=".75"/>`;}
    if(i>=2){const dr=i===2?36:i===3?40:44;s2+=`<ellipse cx="${x}" cy="${y}" rx="${dr}" ry="8" fill="none" stroke="#C2622A" stroke-width="${i===4?1:5}" opacity="${i===4?.5:.6}"/>`;}
    if(i===2)s2+=`<line x1="${x}" y1="${y-10}" x2="${x}" y2="${y-40}" stroke="var(--acc2)" stroke-width="2"/><line x1="${x}" y1="${y+10}" x2="${x}" y2="${y+40}" stroke="var(--acc2)" stroke-width="2"/>`;
    if(i===3)s2+=`<ellipse cx="${x}" cy="${y}" rx="28" ry="5" fill="none" stroke="var(--bg)" stroke-width="2"/>`;
    if(i===4){[[18,4],[30,3],[42,5]].forEach(([d,r2],k)=>{s2+=`<circle cx="${x+d}" cy="${y+(k===1?-3:2)}" r="${r2}" fill="var(--ink2)"/>`;});}
    if(i>=2)s2+=`<circle cx="${x}" cy="${y}" r="${i===2?7:i===3?8:9}" fill="${i===4?'#FFC94A':'#FFB347'}"/>`;
    return s2;};
  st.forEach(([t,sub,d],i)=>{const x=n?70:90+i*180,y=n?60+i*120:110;g+=`<g class="pop" style="animation-delay:${(i*.15).toFixed(2)}s">${draw(i,x,y)}</g>`;
    if(!n){g+=T(x,y+66,esc(t),'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(x,y+84,esc(sub),'font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(x,y+102,esc(d),'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');if(i<4)g+=arrow2(x+52,y,x+128,y,'var(--ink3)',1.4);}
    else{g+=T(140,y-6,esc(t),'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(140,y+12,esc(sub),'font-size="12" fill="var(--ink2)"')+T(140,y+30,esc(d),'font-size="11.5" fill="var(--ink3)"');if(i<4)g+=arrow2(x,y+46,x,y+72,'var(--ink3)',1.4);}});
  g+=small(n?0:20,Hh-8,n?'Durées : ordres de grandeur, étoile comme le Soleil.':'Durées : ordres de grandeur pour une étoile comme le Soleil ; elles varient beaucoup avec la masse.');
  return svg(W,Hh,"Les étapes de la naissance d'une étoile, du nuage moléculaire à l'étoile et ses planètes",g);};

FIG['as5-disk']=n=>{
  const W=n?360:900,Hh=n?430:350;let g='';const cx=n?180:250,cy=n?150:160,S=n?1.3:1.4;
  /* disque vu de face : anneaux et sillons (rayons en unités astronomiques, allure schématique) */
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(105*S)}" fill="#C2622A" opacity=".12"/>`;
  [[100,10,.25],[86,6,.45],[60,10,.5],[45,6,.6],[30,8,.7],[14,8,.85]].forEach(([rr,w,o])=>{g+=`<circle cx="${cx}" cy="${cy}" r="${f1(rr*S)}" fill="none" stroke="#E07A3C" stroke-width="${f1(w*S)}" opacity="${o}"/>`;});
  [[24,'sillon'],[72,'sillon']].forEach(([rr],i)=>{g+=`<circle cx="${cx}" cy="${cy}" r="${f1(rr*S)}" fill="none" stroke="var(--bg)" stroke-width="${f1(4*S)}"/>`;});
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(5*S)}" fill="#FFE6A8"/>`;
  /* planètes supposées dans les sillons */
  [[24,.6],[72,-1.1]].forEach(([rr,a])=>{g+=`<circle class="pop" cx="${f1(cx+Math.cos(a)*rr*S)}" cy="${f1(cy+Math.sin(a)*rr*S)}" r="5" fill="var(--ink)" stroke="var(--bg)" stroke-width="1.5"/>`;});
  /* échelle */
  const sy=cy+112*S;g+=`<line x1="${cx}" y1="${f1(sy)}" x2="${f1(cx+50*S)}" y2="${f1(sy)}" stroke="var(--ink)" stroke-width="2"/>`+T(f1(cx+25*S),f1(sy-6),'50 au','font-size="11.5" text-anchor="middle" fill="var(--ink)"');
  if(!n){g+=lab(520,60,'Un système solaire en construction')+small(520,82,'HL Tauri : environ un million d\'années,')+small(520,100,'à 450 années-lumière (ALMA, 2014).')+small(520,136,'Anneaux brillants : poussière.')+small(520,154,'Sillons sombres, vers 20 à 30 et')+small(520,172,'vers 70 unités astronomiques :')+small(520,190,'probablement creusés par des planètes')+small(520,208,'(points noirs, positions supposées).')+small(520,244,'1 au = distance Terre-Soleil.')+small(520,280,'Schéma inspiré des mesures, non à l\'échelle exacte.');}
  else{g+=lab(0,Hh-104,'HL Tauri, un million d\'années')+small(0,Hh-82,'Anneaux de poussière et sillons,')+small(0,Hh-64,'probablement creusés par des planètes')+small(0,Hh-46,'(points noirs, positions supposées).')+small(0,Hh-16,'Schéma ; 1 au = distance Terre-Soleil.');}
  return svg(W,Hh,"Disque protoplanétaire avec anneaux et sillons, d'après les observations d'ALMA",g);};

FIG['as5-imf']=n=>{
  const W=n?360:900,Hh=n?400:300;let g='';
  /* Kroupa (2001) : pente 1,3 de 0,08 à 0,5 M☉, 2,3 au-delà ; nombre d'étoiles par tranche pour 1 000 étoiles */
  const xi=m=>m<.5?2*Math.pow(m,-1.3):Math.pow(m,-2.3),N=(a,b)=>{let s3=0;const k=400;for(let i=0;i<k;i++){const m=a*Math.pow(b/a,(i+.5)/k),dm=a*Math.pow(b/a,(i+1)/k)-a*Math.pow(b/a,i/k);s3+=xi(m)*dm;}return s3;};
  const bins=[[.08,.5,'0,08 à 0,5'],[.5,1,'0,5 à 1'],[1,2,'1 à 2'],[2,8,'2 à 8'],[8,120,'plus de 8']];const tot=N(.08,120),v=bins.map(([a,b])=>1000*N(a,b)/tot);
  const L0=n?110:200,R=n?W-40:600,top=n?40:40,rh=n?56:46;
  g+=T(n?0:L0,top-16,'Sur 1 000 étoiles qui naissent, combien dans chaque tranche de masse ?','font-size="12" fill="var(--ink3)"'.replace('',''));
  bins.forEach(([a,b,lb],i)=>{const y=top+i*rh,w=Math.max(3,(R-L0)*v[i]/v[0]);
    g+=T(L0-10,y+15,lb+' M☉','font-size="12.5" font-weight="700" text-anchor="end" fill="var(--ink)"')+`<rect class="pop" style="animation-delay:${(i*.1).toFixed(1)}s" x="${L0}" y="${y}" width="${f1(w)}" height="22" fill="${i===4?'var(--acc2)':'var(--acc)'}"/>`+T(f1(L0+w+8),y+16,(v[i]>=10?Math.round(v[i]):v[i].toLocaleString('fr-FR',{maximumFractionDigits:1})),'font-size="12.5" font-weight="700" fill="var(--ink2)"');});
  if(!n)g+=lab(660,60,'Beaucoup de petites')+lab(660,80,'étoiles, peu de grosses')+small(660,104,'Pour une étoile de plus de')+small(660,122,'huit masses solaires, il en naît')+small(660,140,'plus d\'une centaine plus petites')+small(660,158,'que le Soleil.')+small(660,196,'Fonction de masse initiale de')+small(660,214,'Kroupa (2001), qui prolonge celle')+small(660,232,'de Salpeter (1955) ; ordres de grandeur.');
  else g+=small(0,Hh-46,'Fonction de masse initiale de Kroupa')+small(0,Hh-28,'(2001), qui prolonge Salpeter (1955).')+small(0,Hh-8,'Ordres de grandeur.');
  return svg(W,Hh,"Répartition des masses des étoiles à leur naissance",g);};

/* ---------- 3.1 Les naines blanches ---------- */
SC.scenes.as6=(r,W,Hh)=>{let g='';const cx=900,cy=200;
  for(let i=0;i<5;i++)g+=`<ellipse class="dr" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${cx}" cy="${cy}" rx="${70+i*40}" ry="${55+i*30}" fill="none" stroke="${i%2?'var(--acc)':'#7FE3F0'}" stroke-width="${3-i*.4}" opacity="${(.7-i*.1).toFixed(2)}"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="9" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#fff" opacity=".5"/>`;return g;};

FIG['as6-pauli']=n=>{
  const W=n?360:900,Hh=n?470:320;let g='';
  const box=(x,y,w,h,levels,fill,label,sub)=>{let s2=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
    for(let k=0;k<levels;k++){const ly=y+h-14-k*(h-24)/9;s2+=`<line x1="${x+10}" y1="${f1(ly)}" x2="${x+w-10}" y2="${f1(ly)}" stroke="var(--line)"/>`;if(k<fill){s2+=`<circle cx="${x+w/2-9}" cy="${f1(ly-5)}" r="4.5" fill="var(--acc-ink)"/><circle cx="${x+w/2+9}" cy="${f1(ly-5)}" r="4.5" fill="var(--acc-ink)"/>`;}}
    s2+=T(x+w/2,y+h+22,esc(label),'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(x+w/2,y+h+40,esc(sub),'font-size="12" text-anchor="middle" fill="var(--ink2)"');return s2;};
  if(!n){g+=box(60,40,140,200,10,3,'Gaz ordinaire','électrons en bas, à froid')+box(300,40,140,200,10,10,'Matière comprimée','électrons forcés vers le haut');
    g+=arrow2(216,140,284,140,'var(--ink3)',1.6)+T(250,128,'compression','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');
    g+=T(30,40,'énergie','font-size="11.5" fill="var(--ink3)" transform="rotate(-90 30 40)" text-anchor="end"');
    g+=lab(500,60,'Le principe d\'exclusion de Pauli')+small(500,82,'Deux électrons au plus par niveau')+small(500,100,'(un par sens de spin).')+small(500,134,'Comprimés, les électrons doivent occuper')+small(500,152,'des niveaux de plus en plus énergétiques.')+small(500,170,'Cette énergie forcée crée une pression,')+small(500,188,'même au zéro absolu : la pression')+small(500,206,'de dégénérescence (Fowler, 1926).')+small(500,242,'C\'est elle qui soutient les naines blanches.');}
  else{g+=box(20,20,130,190,10,3,'Gaz ordinaire','à froid')+box(210,20,130,190,10,10,'Comprimé','forcés vers le haut');
    g+=lab(0,290,'Principe d\'exclusion de Pauli')+small(0,312,'Deux électrons au plus par niveau.')+small(0,340,'Comprimés, ils occupent des niveaux de')+small(0,358,'plus en plus énergétiques : cela crée')+small(0,376,'une pression, même au zéro absolu.')+small(0,406,'Elle soutient les naines blanches')+small(0,424,'(Fowler, 1926).');}
  return svg(W,Hh,"Pression de dégénérescence : les électrons comprimés occupent des niveaux d'énergie de plus en plus hauts",g);};

FIG['as6-massradius']=n=>{
  const W=n?360:900,Hh=n?460:340;let g='';
  const L=n?52:80,R=n?W-14:560,T0=24,B=n?280:280;const X=m=>L+(R-L)*m/1.6,Y=r=>B-(B-T0)*r/.025;
  const Rch=m=>m>=1.44?0:.0126*Math.pow(m,-1/3)*Math.sqrt(1-Math.pow(m/1.44,4/3)),Rfo=m=>.0126*Math.pow(m,-1/3);
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [0,.5,1,1.5].forEach(m=>{const x=X(m);g+=`<line x1="${f1(x)}" y1="${B}" x2="${f1(x)}" y2="${B+4}" stroke="var(--ink)"/>`+T(f1(x),B+17,String(m).replace('.',','),'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  [0,.01,.02].forEach(r=>{const y=Y(r);g+=T(L-8,f1(y+4),String(r).replace('.',','),'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  g+=T((L+R)/2,B+36,'masse (masses solaires)','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(L-4,T0-8,'rayon (rayons solaires)','font-size="12" fill="var(--ink3)"');
  let d1='',d2='';for(let i=1;i<=200;i++){const m=.25+1.35*i/200;if(Rfo(m)<.026)d1+=(d1?' L':'M')+f1(X(m))+' '+f1(Y(Rfo(m)));if(m<1.44)d2+=(d2?' L':'M')+f1(X(m))+' '+f1(Y(Rch(m)));}
  d2+=` L${f1(X(1.44))} ${f1(Y(0))}`;
  g+=`<path d="${d1}" fill="none" stroke="var(--ink3)" stroke-width="2" stroke-dasharray="5 5"/><path class="dr" d="${d2}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/>`;
  g+=`<line x1="${f1(X(1.44))}" y1="${T0}" x2="${f1(X(1.44))}" y2="${B}" stroke="var(--acc2-ink)" stroke-width="1.5" stroke-dasharray="4 4"/>`+T(f1(X(1.44)-6),T0+12,'1,44 M☉','font-size="12.5" font-weight="700" text-anchor="end" fill="var(--acc2-ink)"');
  [[1.018,.0081,'Sirius B'],[.573,.0131,'40 Eridani B']].forEach(([m,r,nm])=>{g+=`<circle cx="${f1(X(m))}" cy="${f1(Y(r))}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`+T(f1(X(m)+10),f1(Y(r)-8),nm,'font-size="12.5" font-weight="700" fill="var(--ink)"');});
  if(!n){const lx=600;g+=lab(lx,50,'Plus lourde, plus petite')+T(lx,76,'trait plein : Chandrasekhar','font-size="13" fill="var(--acc-ink)"')+small(lx,94,'(avec la relativité)')+T(lx,120,'tirets : Fowler (sans relativité)','font-size="13" fill="var(--ink3)"')+small(lx,156,'Avec la relativité, le rayon tombe')+small(lx,174,'à zéro à 1,44 masse solaire :')+small(lx,192,'au-delà, plus d\'équilibre possible.')+small(lx,228,'Points : masses et rayons mesurés.')+small(lx,264,'Courbe : approximation de')+small(lx,282,'Nauenberg (1972), carbone-oxygène.');}
  else{g+=T(0,B+64,'trait plein : Chandrasekhar (relativité)','font-size="12.5" fill="var(--acc-ink)"')+T(0,B+82,'tirets : Fowler (sans relativité)','font-size="12.5" fill="var(--ink3)"')+small(0,B+110,'Le rayon tombe à zéro à 1,44 M☉ :')+small(0,B+128,'au-delà, plus d\'équilibre possible.')+small(0,B+156,'Points : mesures de Sirius B et 40 Eri B.');}
  return svg(W,Hh,"Relation masse-rayon des naines blanches et limite de Chandrasekhar",g);};

FIG['as6-future']=n=>{
  const W=n?360:900,Hh=n?600:300;let g='';
  const st=[['Aujourd\'hui','4,6 milliards d\'années',22,'#FFC94A'],['Fin de l\'hydrogène','dans ≈ 5 milliards d\'années',26,'#FFB347'],['Géante rouge','engloutit Mercure et Vénus',60,'#E2663C'],['Nébuleuse planétaire','quelques milliers d\'années',44,'none'],['Naine blanche','≈ la moitié de la masse',6,'#fff']];
  st.forEach(([t,sub,rr,c],i)=>{const x=n?60:90+i*180,y=n?60+i*112:110;
    if(i===3){g+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="#7FE3F0" opacity=".25"/><circle cx="${x}" cy="${y}" r="${rr*.7}" fill="none" stroke="#7FE3F0" stroke-width="3" opacity=".7"/><circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="var(--ink)"/>`;}
    else g+=`<circle class="pop" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${x}" cy="${y}" r="${n?Math.min(rr,46):rr}" fill="${c}" ${i===4?'stroke="var(--ink)"':''}/>`;
    if(!n){g+=T(x,y+80,esc(t),'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(x,y+98,esc(sub),'font-size="12" text-anchor="middle" fill="var(--ink2)"');if(i<4)g+=arrow2(x+(i===2?64:rr+10),y,x+180-(i===2?50:i===1?64:i===3?14:30),y,'var(--ink3)',1.4);}
    else{g+=T(130,y-4,esc(t),'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(130,y+14,esc(sub),'font-size="12" fill="var(--ink2)"');}});
  g+=small(n?0:20,Hh-8,n?'Tailles non à l\'échelle.':'Tailles non à l\'échelle : la géante rouge serait des centaines de fois plus grande que le Soleil actuel, la naine blanche cent fois plus petite.');
  return svg(W,Hh,"L'avenir du Soleil : géante rouge, nébuleuse planétaire, puis naine blanche",g);};

FIG['as6-limit']=n=>{
  const W=n?360:900,Hh=n?440:290;let g='';
  const bx=n?20:40,bw=n?320:820,by=n?70:80;
  /* échelle de masse du cœur mort */
  const X=m=>bx+bw*m/3.2;
  g+=`<rect x="${bx}" y="${by}" width="${f1(X(1.44)-bx)}" height="34" fill="#7FE3F0" opacity=".6"/><rect x="${f1(X(1.44))}" y="${by}" width="${f1(X(2.3)-X(1.44))}" height="34" fill="var(--acc2)" opacity=".55"/><rect x="${f1(X(2.3))}" y="${by}" width="${f1(bx+bw-X(2.3))}" height="34" fill="var(--ink)" opacity=".75"/>`;
  [0,1,1.44,2,3].forEach(m=>{const x=X(m);g+=`<line x1="${f1(x)}" y1="${by+34}" x2="${f1(x)}" y2="${by+40}" stroke="var(--ink)"/>`+T(f1(x),by+54,String(m).replace('.',','),`font-size="11.5" text-anchor="middle" fill="var(--ink3)" ${m===1.44?'font-weight="700"':''}`);});
  g+=T(bx,by-14,'Masse du cœur restant après la mort de l\'étoile (masses solaires)','font-size="12" fill="var(--ink3)"'.replace('',''));
  const lb=[[.72,'Naine blanche','pression des électrons'],[1.87,'Étoile à neutrons','pression des neutrons'],[2.75,'Trou noir','rien ne résiste']];
  lb.forEach(([m,t,s3],i)=>{const x=X(m);if(!n){g+=T(f1(x),by+86,t,'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(f1(x),by+104,s3,'font-size="12" text-anchor="middle" fill="var(--ink2)"');}
    else{const y=by+80+i*44;g+=T(0,y,t,'font-size="13" font-weight="700" fill="var(--ink)"')+T(0,y+17,s3,'font-size="12" fill="var(--ink2)"');}});
  if(!n)g+=small(bx,by+150,'Limite de Chandrasekhar : 1,44 masse solaire. La frontière entre étoile à neutrons et trou noir, vers 2 à 3 masses solaires,')+small(bx,by+168,'est encore mal connue (chapitres 3.3 et 3.4).');
  else g+=small(0,Hh-46,'Limite de Chandrasekhar : 1,44 M☉.')+small(0,Hh-28,'Frontière neutrons/trou noir : vers')+small(0,Hh-10,'2 à 3 M☉, encore mal connue.');
  return svg(W,Hh,"Ce que devient un cœur d'étoile mort selon sa masse",g);};

/* ---------- 3.2 Supernovae ---------- */
SC.scenes.as7=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  for(let i=0;i<70;i++){const a=r()*6.283,d=40+r()*260;g+=`<line class="dr" style="animation-delay:${(r()*.6).toFixed(2)}s" x1="${f1(cx+Math.cos(a)*d*.25)}" y1="${f1(cy+Math.sin(a)*d*.25*.8)}" x2="${f1(cx+Math.cos(a)*d)}" y2="${f1(cy+Math.sin(a)*d*.8)}" stroke="${['#FFC94A','#FF6F5E','#7FB2FF','#fff'][i%4]}" stroke-width="${f1(.8+r()*1.6)}" opacity="${f1(.4+r()*.5)}"/>`;}
  g+=`<circle cx="${cx}" cy="${cy}" r="16" fill="#fff"/>`;return g;};

FIG['as7-onion']=n=>{
  const W=n?360:900,Hh=n?520:360;let g='';const cx=n?180:200,cy=n?170:180,R=n?150:160;
  const L=[['Hydrogène','#9DB4FF',1],['Hélium','#B8E0F0',.78],['Carbone','#F2D27A',.6],['Oxygène, néon','#F0A860',.45],['Silicium','#E07A5C',.3],['Fer','#7A6A6A',.15]];
  L.forEach(([t,c,f],i)=>{g+=`<circle class="pop" style="animation-delay:${(i*.1).toFixed(1)}s" cx="${cx}" cy="${cy}" r="${f1(R*f)}" fill="${c}" stroke="var(--bg)" stroke-width="1.5"/>`;});
  if(!n){L.forEach(([t,c,f],i)=>{const y=40+i*44,xr=R*(f-.08);g+=`<line x1="${f1(cx+xr*.7)}" y1="${f1(cy-xr*.7)}" x2="420" y2="${y-4}" stroke="var(--ink3)"/>`+T(430,y,t,'font-size="13.5" font-weight="700" fill="var(--ink)"');});
    g+=lab(620,60,'Une étoile en oignon')+small(620,82,'Plus de huit masses solaires.')+small(620,100,'Chaque couche fusionne les cendres')+small(620,118,'de la précédente, de plus en plus vite.')+small(620,154,'Au centre, le fer : sa fusion')+small(620,172,'consomme de l\'énergie. Quand ce cœur')+small(620,190,'dépasse 1,44 masse solaire, il')+small(620,208,'s\'effondre en une fraction de seconde.')+small(620,244,'Épaisseurs non à l\'échelle.');}
  else{L.forEach(([t],i)=>{const y=350+i*20;g+=`<rect x="0" y="${y-11}" width="12" height="12" fill="${L[i][1]}"/>`+T(18,y,t,'font-size="12.5" fill="var(--ink)"');});g+=small(170,362,'Au centre, le fer : sa')+small(170,380,'fusion consomme de')+small(170,398,'l\'énergie. Au-delà de')+small(170,416,'1,44 M☉, le cœur')+small(170,434,'s\'effondre.')+small(0,Hh-8,'Épaisseurs non à l\'échelle.');}
  return svg(W,Hh,"Structure en couches d'une étoile massive avant son explosion",g);};

FIG['as7-binding']=n=>{
  const W=n?360:900,Hh=n?440:330;let g='';
  const L=n?44:70,R=n?W-14:560,T0=24,B=n?260:260;const X=A=>L+(R-L)*Math.log10(A)/Math.log10(250),Y=e=>B-(B-T0)*e/9.5;
  /* énergie de liaison par nucléon (MeV), valeurs tabulées arrondies */
  const P=[[2,1.11,'²H'],[4,7.07,'⁴He'],[7,5.61,'⁷Li'],[12,7.68,'¹²C'],[16,7.98,'¹⁶O'],[20,8.03,''],[28,8.45,'²⁸Si'],[40,8.55,'⁴⁰Ca'],[56,8.79,'⁵⁶Fe'],[62,8.79,''],[90,8.71,''],[120,8.5,''],[197,7.92,'¹⁹⁷Au'],[238,7.57,'²³⁸U']];
  g+=`<rect x="${f1(X(56))}" y="${T0}" width="${f1(R-X(56))}" height="${B-T0}" fill="var(--acc2)" opacity=".08"/><rect x="${L}" y="${T0}" width="${f1(X(56)-L)}" height="${B-T0}" fill="var(--acc)" opacity=".1"/>`;
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [0,2,4,6,8].forEach(e=>g+=T(L-8,f1(Y(e)+4),String(e),'font-size="11.5" text-anchor="end" fill="var(--ink3)"'));
  [2,10,50,200].forEach(A=>{const x=X(A);g+=`<line x1="${f1(x)}" y1="${B}" x2="${f1(x)}" y2="${B+4}" stroke="var(--ink)"/>`+T(f1(x),B+17,String(A),'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  g+=T((L+R)/2,B+36,'nombre de nucléons du noyau (échelle logarithmique)','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(L-4,T0-8,'énergie de liaison par nucléon (MeV)','font-size="12" fill="var(--ink3)"');
  let d='';P.forEach(([A,e],i)=>{d+=(i?' L':'M')+f1(X(A))+' '+f1(Y(e));});g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  P.filter(p=>p[2]&&(!n||['⁴He','¹²C','⁵⁶Fe','²³⁸U'].includes(p[2]))).forEach(([A,e,nm])=>{g+=`<circle cx="${f1(X(A))}" cy="${f1(Y(e))}" r="${nm==='⁵⁶Fe'?6:4}" fill="${nm==='⁵⁶Fe'?'var(--acc2)':'var(--ink)'}"/>`+T(f1(X(A)),f1(Y(e)+(A<5||A>230?18:-10)),nm,`font-size="12" text-anchor="middle" font-weight="${nm==='⁵⁶Fe'?700:500}" fill="var(--ink)"`);});
  g+=T(f1((L+X(56))/2),f1(B-14),n?'libère':'fusion : libère de l\'énergie','font-size="12" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"')+T(f1((X(56)+R)/2),f1(B-14),n?'consomme':'fusion : en consomme','font-size="12" text-anchor="middle" fill="var(--acc2-ink)" font-weight="700"');
  if(!n){const lx=600;g+=lab(lx,50,'Le fer, fin de partie')+small(lx,72,'Les noyaux les plus solidement liés')+small(lx,90,'sont ceux du fer et du nickel.')+small(lx,126,'Fusionner des noyaux légers vers le')+small(lx,144,'fer libère de l\'énergie : c\'est ce qui')+small(lx,162,'fait briller les étoiles.')+small(lx,198,'Au-delà du fer, il faut en fournir :')+small(lx,216,'les éléments lourds naissent autrement,')+small(lx,234,'par captures de neutrons.')+small(lx,270,'Valeurs arrondies.');}
  else g+=small(0,Hh-64,'Les noyaux du fer sont les plus liés :')+small(0,Hh-46,'au-delà, la fusion consomme de l\'énergie,')+small(0,Hh-28,'et les éléments lourds naissent par')+small(0,Hh-10,'captures de neutrons. Valeurs arrondies.');
  return svg(W,Hh,"Énergie de liaison par nucléon selon la taille du noyau, maximale vers le fer",g);};

FIG['as7-1987']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const D=[['Kamiokande II (Japon)',11],['IMB (États-Unis)',8],['Baksan (Russie)',5]];
  const L0=n?0:230,R=n?W-100:470,top=n?50:56,rh=n?72:46;
  D.forEach(([t,v],i)=>{const y=top+i*rh,w=(R-L0)*v/11;if(n)g+=T(0,y-8,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"');else g+=T(L0-12,y+16,esc(t),'font-size="13.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<rect class="pop" style="animation-delay:${(i*.15).toFixed(2)}s" x="${L0}" y="${y}" width="${f1(w)}" height="22" fill="var(--acc2)"/>`+T(f1(L0+w+8),y+16,v+' neutrinos','font-size="12.5" font-weight="700" fill="var(--ink2)"');});
  const ty=n?top+3*rh+10:top+3*rh+20;
  if(!n){g+=lab(560,60,'23 février 1987')+small(560,84,'7 h 35 (temps universel) : les trois')+small(560,102,'détecteurs captent une bouffée de')+small(560,120,'neutrinos en quelques secondes.')+small(560,156,'Quelques heures plus tard : la lumière.')+small(560,174,'Vue le 24 février au Chili.')+small(560,210,'Grand Nuage de Magellan,')+small(560,228,'environ 160 000 années-lumière.');g+=small(20,Hh-8,'24 événements en tout, sur des milliards de milliards de neutrinos qui ont traversé la Terre.');}
  else{g+=lab(0,ty,'23 février 1987, 7 h 35 TU')+small(0,ty+22,'Les neutrinos arrivent quelques heures')+small(0,ty+40,'avant la lumière, vue le 24 au Chili.')+small(0,ty+68,'Grand Nuage de Magellan,')+small(0,ty+86,'≈ 160 000 années-lumière.');}
  return svg(W,Hh,"Neutrinos de la supernova 1987A captés par trois détecteurs",g);};

FIG['as7-origins']=n=>{
  const W=n?360:900,Hh=n?620:380;let g='';
  const SRC=[['Big bang','#9DB4FF',['H','He','Li']],['Étoiles moyennes en fin de vie','#F2D27A',['C','N','Sr','Ba','Pb']],['Étoiles massives et leurs supernovae','#F0A860',['O','Ne','Mg','Si','S','Ca']],['Naines blanches qui explosent (type Ia)','#7FE3F0',['Fe','Ni','Mn']],['Fusions d\'étoiles à neutrons','#FF6F5E',['Au','Pt','Eu','U']]];
  SRC.forEach(([t,c,els],i)=>{const y=n?40+i*112:40+i*56;const x0=n?0:330;
    if(n)g+=T(0,y,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"');else g+=T(x0-14,y+24,esc(t),'font-size="13.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    els.forEach((e,k)=>{const bx=n?k*62:x0+k*70,by=n?y+12:y;const ww=e.length>3?(n?58:64):(n?50:56);g+=`<rect class="pop" style="animation-delay:${(i*.1+k*.04).toFixed(2)}s" x="${bx}" y="${by}" width="${ww}" height="38" rx="4" fill="${c}" stroke="var(--ink)" stroke-width="1"/>`+T(bx+ww/2,by+25,e,`font-size="${e.length>3?11:16}" font-weight="700" text-anchor="middle" fill="#111"`);});});
  if(!n)g+=small(20,Hh-26,'Quelques exemples ; la plupart des éléments ont plusieurs origines. L\'or vient aussi peut-être de supernovae rares (débattu).')+small(20,Hh-8,'D\'après B²FH (1957) et les observations de la kilonova de 2017.');
  else g+=small(0,Hh-44,'Quelques exemples ; la plupart des éléments')+small(0,Hh-26,'ont plusieurs origines.')+small(0,Hh-8,'D\'après B²FH (1957) et la kilonova de 2017.');
  return svg(W,Hh,"Origine cosmique de quelques éléments chimiques",g);};

Object.assign(META,{
 'as5-jeans':{k:'Principe',t:'Gravité contre pression',c:"Un nuage de gaz est un équilibre fragile : sa gravité le comprime, l'agitation de ses molécules le fait gonfler. Assez massif ou assez froid, il perd la partie et s'effondre.",s:"Jeans (1902) ; schéma de la plateforme"},
 'as5-stages':{k:'Étapes',t:"Du nuage à l'étoile",c:"Un cœur dense s'effondre, la rotation forme un disque, des jets s'échappent par les pôles. Quand le centre atteint dix millions de degrés, la fusion s'allume ; le disque restant forme des planètes.",s:"Ordres de grandeur ; schéma de la plateforme"},
 'as5-disk':{k:'Observation',t:'Des planètes déjà en route',c:"Autour d'une étoile d'un million d'années, le disque de poussière est sillonné d'anneaux. Les sillons sont probablement creusés par des planètes en formation, bien plus tôt qu'on ne le pensait.",s:"ALMA (2014) ; schéma inspiré des observations"},
 'as5-imf':{k:'Statistique',t:'La répartition des masses',c:"Les étoiles naissent surtout petites. Les étoiles massives, rares, sont pourtant celles qui fabriquent la plupart des éléments lourds et sculptent leur galaxie.",s:"Kroupa (2001), Salpeter (1955) ; ordres de grandeur"},
 'as6-pauli':{k:'Mécanisme',t:'Ce qui soutient une étoile morte',c:"Deux électrons ne peuvent pas partager le même état. Comprimés, ils sont forcés vers des états de plus en plus énergétiques, et cette agitation imposée crée une pression qui ne dépend pas de la température.",s:"Fowler (1926) ; schéma de la plateforme"},
 'as6-massradius':{k:'Loi',t:'Plus lourde, plus petite',c:"Une naine blanche rétrécit quand on lui ajoute de la masse. En tenant compte de la relativité, le rayon tombe à zéro à 1,44 masse solaire : au-delà, aucun équilibre n'existe.",s:"Chandrasekhar (1935) ; approximation de Nauenberg (1972) ; Bond et al. (2017)"},
 'as6-future':{k:'Avenir',t:'La fin du Soleil',c:"Dans environ cinq milliards d'années, le Soleil gonflera en géante rouge, soufflera ses couches externes, puis laissera un cœur chaud et minuscule qui se refroidira pendant des milliards d'années.",s:"Modèles d'évolution stellaire ; tailles non à l'échelle"},
 'as6-limit':{k:'Seuils',t:"Trois destins pour un cœur mort",c:"Sous 1,44 masse solaire, les électrons tiennent : naine blanche. Au-dessus, ce sont les neutrons, jusqu'à 2 ou 3 masses solaires. Au-delà, plus rien ne résiste à la gravité.",s:"Chandrasekhar (1935) ; frontière supérieure incertaine"},
 'as7-onion':{k:'Structure',t:"L'oignon d'une étoile massive",c:"En fin de vie, une étoile massive brûle plusieurs combustibles à la fois, en couches emboîtées. Le cœur de fer qui s'accumule au centre ne peut plus produire d'énergie.",s:"B²FH (1957) ; modèles d'évolution ; épaisseurs non à l'échelle"},
 'as7-binding':{k:'Physique',t:'Pourquoi tout s\'arrête au fer',c:"L'énergie qui lie les nucléons d'un noyau est maximale pour le fer. Fusionner jusqu'au fer libère de l'énergie ; au-delà, il en faut. C'est la clé de la vie et de la mort des étoiles.",s:"Valeurs arrondies des tables de masses nucléaires"},
 'as7-1987':{k:'Preuve',t:"Les neutrinos d'une supernova",c:"Vingt-quatre neutrinos, captés en quelques secondes sur trois continents, ont signé l'effondrement d'un cœur d'étoile à 160 000 années-lumière, quelques heures avant que l'explosion ne devienne visible.",s:"Kamiokande, IMB, Baksan (1987)"},
 'as7-origins':{k:'Synthèse',t:"D'où viennent les éléments",c:"Le big bang n'a fabriqué que les plus légers. Les autres viennent des étoiles, de leurs vents, de leurs explosions et de leurs collisions : chaque famille de sources laisse sa signature dans la composition de la matière.",s:"B²FH (1957), Kasen et al. (2017) ; exemples simplifiés"}
});

/* ---------- 3.3 Pulsars ---------- */
SC.scenes.as8=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<g transform="rotate(-25 ${cx} ${cy})"><path class="dr" d="M${cx} ${cy} L${cx-60} ${cy-260} L${cx+60} ${cy-260}Z" fill="#7FB2FF" opacity=".22"/><path class="dr" d="M${cx} ${cy} L${cx-60} ${cy+260} L${cx+60} ${cy+260}Z" fill="#7FB2FF" opacity=".22"/></g>`;
  for(let i=0;i<6;i++)g+=`<ellipse cx="${cx}" cy="${cy}" rx="${20+i*16}" ry="${40+i*30}" fill="none" stroke="#fff" stroke-width="1" opacity="${(.5-i*.07).toFixed(2)}" transform="rotate(-25 ${cx} ${cy})"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="14" fill="#fff"/>`;
  /* train d'impulsions */
  let d='M40 330';for(let x=40;x<=620;x+=4){const ph=((x-40)%96);d+=` L${x} ${f1(330-(ph<6?60*Math.exp(-((ph-3)**2)/3):r()*4))}`;}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="2"/>`;return g;};

FIG['as8-chart']=n=>{
  const W=n?360:900,Hh=n?360:260;let g='';const x0=n?10:40,x1=n?W-10:620,y0=n?90:110;
  g+=`<rect x="${x0}" y="${y0-60}" width="${x1-x0}" height="110" fill="#FFFDF4" stroke="var(--line)"/>`;
  for(let k=0;k<=10;k++){const x=x0+(x1-x0)*k/10;g+=`<line x1="${f1(x)}" y1="${y0-60}" x2="${f1(x)}" y2="${y0+50}" stroke="#E8D9B0" stroke-width="1"/>`;}
  const rnd=R(H('bellchart'));let d=`M${x0} ${y0}`;const per=(x1-x0)/(n?4.2:7.5);
  for(let x=x0;x<=x1;x+=1.5){const ph=(x-x0)%per,pk=ph<5?42*Math.exp(-((ph-2.5)**2)/2.5):0;d+=` L${f1(x)} ${f1(y0-pk+(rnd()-.5)*5)}`;}
  g+=`<path d="${d}" fill="none" stroke="#2A2A6A" stroke-width="1.3"/>`;
  g+=`<line x1="${f1(x0+2.5)}" y1="${y0+60}" x2="${f1(x0+2.5+per)}" y2="${y0+60}" stroke="var(--acc2-ink)" stroke-width="2"/>`+T(f1(x0+2.5+per/2),y0+78,'1,337 s','font-size="13" font-weight="700" text-anchor="middle" fill="var(--acc2-ink)"');
  if(!n)g+=lab(650,50,'28 novembre 1967')+small(650,72,'Un enregistrement plus rapide')+small(650,90,'révèle des impulsions d\'une')+small(650,108,'régularité d\'horloge.')+small(650,144,'Surnom provisoire : LGM-1,')+small(650,162,'« petits hommes verts ».')+small(20,Hh-8,'Allure schématique de l\'enregistrement sur papier ; les vraies impulsions étaient noyées dans le bruit.');
  else g+=lab(0,y0+110,'28 novembre 1967')+small(0,y0+132,'Des impulsions d\'une régularité')+small(0,y0+150,'d\'horloge. Surnom : LGM-1.')+small(0,Hh-8,'Allure schématique.');
  return svg(W,Hh,"Impulsions régulières du premier pulsar sur l'enregistrement papier",g);};

FIG['as8-lighthouse']=n=>{
  const W=n?360:900,Hh=n?440:330;let g='';const cx=n?180:220,cy=n?170:165;
  const a=-.42;/* axe magnétique incliné */
  g+=`<line x1="${cx}" y1="${cy-140}" x2="${cx}" y2="${cy+140}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 5"/>`+T(cx+6,cy-128,'axe de rotation','font-size="11.5" fill="var(--ink3)"');
  const bx=Math.sin(a),by=-Math.cos(a);
  [1,-1].forEach(sg=>{const tx=cx+sg*bx*150,ty=cy+sg*by*150,px=-by*40,py=bx*40;g+=`<path d="M${cx} ${cy} L${f1(tx+px)} ${f1(ty+py)} L${f1(tx-px)} ${f1(ty-py)}Z" fill="var(--acc2)" opacity=".35"/>`;});
  for(let k=1;k<=4;k++){g+=`<path d="M${f1(cx-k*14)} ${cy} C ${f1(cx-k*18)} ${cy-k*30} ${f1(cx+k*18)} ${cy-k*30} ${f1(cx+k*14)} ${cy}" fill="none" stroke="var(--ink3)" opacity=".5" transform="rotate(${f1(a*57.3)} ${cx} ${cy})"/><path d="M${f1(cx-k*14)} ${cy} C ${f1(cx-k*18)} ${cy+k*30} ${f1(cx+k*18)} ${cy+k*30} ${f1(cx+k*14)} ${cy}" fill="none" stroke="var(--ink3)" opacity=".5" transform="rotate(${f1(a*57.3)} ${cx} ${cy})"/>`;}
  g+=`<circle cx="${cx}" cy="${cy}" r="14" fill="#9DB4FF" stroke="var(--ink)"/>`;
  g+=`<path d="M${cx-34} ${cy-110} A 34 10 0 1 0 ${cx+34} ${cy-110}" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M${cx+34} ${cy-110} l-6 -6 l1 9z" fill="var(--ink)"/>`;
  g+=T(f1(cx+bx*155+8),f1(cy+by*155),'faisceau','font-size="12" font-weight="700" fill="var(--acc2-ink)"')+T(f1(cx+30),f1(cy+50),'lignes de champ magnétique','font-size="11.5" fill="var(--ink3)"');
  if(!n){g+=lab(470,50,'Un phare cosmique')+small(470,72,'L\'étoile à neutrons émet deux faisceaux')+small(470,90,'le long de son axe magnétique.')+small(470,126,'Cet axe est incliné par rapport à l\'axe')+small(470,144,'de rotation : les faisceaux tournent et')+small(470,162,'balaient l\'espace comme un phare.')+small(470,198,'Chaque fois qu\'un faisceau croise la')+small(470,216,'Terre, on reçoit une impulsion.')+small(470,252,'Thomas Gold, 1968.');
    g+=`<path d="M470 290 L520 290 L524 270 L528 290 L620 290 L624 270 L628 290 L720 290 L724 270 L728 290 L800 290" fill="none" stroke="var(--acc2-ink)" stroke-width="2"/>`+T(470,310,'ce que reçoit le radiotélescope','font-size="11.5" fill="var(--ink3)"');}
  else{g+=lab(0,Hh-104,'Un phare cosmique')+small(0,Hh-82,'Deux faisceaux le long de l\'axe magnétique,')+small(0,Hh-64,'incliné sur l\'axe de rotation : ils')+small(0,Hh-46,'balaient l\'espace. À chaque passage')+small(0,Hh-28,'sur la Terre, une impulsion.')+small(0,Hh-8,'Thomas Gold, 1968.');}
  return svg(W,Hh,"Modèle du phare : une étoile à neutrons en rotation dont les faisceaux balaient l'espace",g);};

FIG['as8-size']=n=>{
  const W=n?360:900,Hh=n?420:300;let g='';
  /* comparaison : étoile à neutrons (rayon 12,4 km) et une ville (cercle de 10 km de diamètre, l'ordre de grandeur de Paris intra-muros) */
  const sc=n?6:8.5,cx=n?180:230,cy=n?140:150;
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(12.4*sc)}" fill="#9DB4FF" opacity=".55" stroke="var(--ink)"/>`;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="${f1(5.8*sc)}" ry="${f1(4.6*sc)}" fill="none" stroke="var(--acc2-ink)" stroke-width="2.5" stroke-dasharray="5 4"/>`+T(cx,cy+4,'Paris (≈ 10 km)','font-size="12" font-weight="700" text-anchor="middle" fill="var(--acc2-ink)"');
  g+=`<line x1="${cx}" y1="${f1(cy+12.4*sc+16)}" x2="${f1(cx+12.4*sc)}" y2="${f1(cy+12.4*sc+16)}" stroke="var(--ink)" stroke-width="2"/>`+T(f1(cx+6.2*sc),f1(cy+12.4*sc+32),'12,4 km','font-size="12" text-anchor="middle" fill="var(--ink)"');
  if(!n){const lx=470;g+=lab(lx,50,'Plus lourde que le Soleil,')+lab(lx,70,'grande comme une ville')+small(lx,96,'1,4 masse solaire dans 12,4 km de rayon')+small(lx,114,'(mesure NICER, 2021).')+small(lx,150,'Un dé à coudre de cette matière pèserait')+small(lx,168,'des centaines de millions de tonnes.')+small(lx,204,'La plus lourde connue : 2,08 masses')+small(lx,222,'solaires. Au-delà de 2 à 3, l\'étoile')+small(lx,240,'s\'effondrerait en trou noir.');}
  else{g+=lab(0,Hh-104,'Plus lourde que le Soleil,')+lab(0,Hh-84,'grande comme une ville')+small(0,Hh-60,'1,4 masse solaire dans 12,4 km de rayon')+small(0,Hh-42,'(NICER, 2021). Un dé à coudre de cette')+small(0,Hh-24,'matière : des centaines de millions')+small(0,Hh-6,'de tonnes.');}
  return svg(W,Hh,"Taille d'une étoile à neutrons comparée à celle de Paris",g);};

FIG['as8-binary']=n=>{
  const W=n?360:900,Hh=n?440:320;let g='';
  const L=n?50:80,R=n?W-14:560,T0=30,B=n?250:250;const X=y=>L+(R-L)*(y-1975)/45,Y=s=>T0+(B-T0)*s/52;
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${T0}" x2="${R}" y2="${T0}" stroke="var(--ink)"/>`;
  [1975,1985,1995,2005,2015].forEach(y=>{const x=X(y);g+=T(f1(x),T0-8,String(y),'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  [0,-10,-20,-30,-40,-50].forEach(s=>{g+=T(L-8,f1(Y(-s)+4),String(s),'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  /* décalage cumulé du périastre : parabole prévue par la relativité générale (allure, environ −40 s en 2015) */
  let d='';for(let i=0;i<=80;i++){const y=1975+45*i/80,s=40*((y-1975)/40)**2;d+=(i?' L':'M')+f1(X(y))+' '+f1(Y(s));}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.5"/>`;
  const rnd=R2();function R2(){let s3=H('hulse')>>>0;return()=>{s3=(Math.imul(s3^s3>>>15,2246822507)+0x9e3779b9)>>>0;return s3/4294967296;};}
  [1975,1978,1981,1984,1988,1992,1997,2000,2003,2006,2009,2013].forEach(y=>{const s=40*((y-1975)/40)**2+(rnd()-.5)*.8;g+=`<circle cx="${f1(X(y))}" cy="${f1(Y(s))}" r="4" fill="var(--acc2)" stroke="var(--ink)"/>`;});
  g+=T(L-6,B+24,'avance cumulée du passage au plus près (secondes)','font-size="12" fill="var(--ink3)"');
  if(!n){const lx=600;g+=lab(lx,50,'Einstein au rendez-vous')+T(lx,74,'courbe : relativité générale','font-size="13" fill="var(--acc-ink)"')+T(lx,92,'points : mesures','font-size="13" fill="var(--acc2-ink)"')+small(lx,128,'Le couple d\'étoiles à neutrons perd')+small(lx,146,'de l\'énergie en ondes gravitationnelles :')+small(lx,164,'l\'orbite rétrécit et les passages')+small(lx,182,'arrivent de plus en plus tôt.')+small(lx,218,'Allure schématique des données')+small(lx,236,'de Taylor et Weisberg.');}
  else{g+=T(0,B+50,'courbe : relativité générale ; points : mesures','font-size="12" fill="var(--ink)"')+small(0,B+76,'L\'orbite rétrécit car le couple perd')+small(0,B+94,'de l\'énergie en ondes gravitationnelles.')+small(0,B+120,'Allure schématique.');}
  return svg(W,Hh,"Rétrécissement de l'orbite du pulsar binaire comparé à la prédiction de la relativité générale",g);};

/* ---------- 3.4 Les trous noirs ---------- */
SC.scenes.as9=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="260" ry="54" fill="none" stroke="#FFB347" stroke-width="16" opacity=".55"/><ellipse cx="${cx}" cy="${cy}" rx="200" ry="40" fill="none" stroke="#FFE08A" stroke-width="9" opacity=".7"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="92" fill="none" stroke="#FFC94A" stroke-width="6" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="80" fill="#000"/>`;
  g+=`<path d="M${cx-200} ${cy} A 200 40 0 0 0 ${cx+200} ${cy}" fill="none" stroke="#FFE08A" stroke-width="9" opacity=".8"/>`;return g;};

FIG['as9-escape']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const rows=[['Terre',6371e3,8.9e-3,'9 mm'],['Soleil',696e6,2.95e3,'3 km'],['Sagittarius A*',null,1.18e10,'12 millions de km']];
  const L0=n?0:200;
  rows.forEach(([nm,Rr,rs,lb],i)=>{const y=n?60+i*110:60+i*76;
    if(!n)g+=T(L0-14,y+6,esc(nm),'font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)"');else g+=T(0,y-26,esc(nm),'font-size="13.5" font-weight="700" fill="var(--ink)"');
    if(Rr){g+=`<circle cx="${L0+30}" cy="${y}" r="22" fill="${i?'#FFC94A':'#4F86C6'}"/>`+arrow2(L0+60,y,L0+150,y,'var(--ink3)',1.4)+`<circle cx="${L0+172}" cy="${y}" r="3" fill="#000" stroke="var(--ink)"/>`+T(L0+186,y+5,'comprimé(e) dans '+lb+' de rayon','font-size="12.5" fill="var(--ink2)"');}
    else{g+=`<circle cx="${L0+30}" cy="${y}" r="22" fill="#000" stroke="#FFC94A" stroke-width="3"/>`+T(L0+66,y+5,'4 millions de masses solaires : horizon de '+lb+' de rayon','font-size="12.5" fill="var(--ink2)"');}});
  if(!n)g+=lab(20,Hh-46,'R = 2 G M / c²','fill="var(--acc-ink)"')+small(200,Hh-46,'Le rayon de l\'horizon ne dépend que de la masse. Pour en faire un trou noir, il faudrait')+small(200,Hh-28,'comprimer la Terre à la taille d\'une bille, le Soleil à celle d\'une ville.');
  else g+=lab(0,Hh-62,'R = 2 G M / c²','fill="var(--acc-ink)"')+small(0,Hh-40,'La Terre devrait tenir dans une bille,')+small(0,Hh-22,'le Soleil dans une ville.');
  return svg(W,Hh,"Rayon de Schwarzschild de la Terre, du Soleil et de Sagittarius A*",g);};

FIG['as9-anatomy']=n=>{
  const W=n?360:900,Hh=n?440:330;let g='';const cx=n?180:230,cy=n?160:165,u=n?24:30;/* u = R_s */
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="${f1(u*5)}" ry="${f1(u*1.1)}" fill="none" stroke="#FFB347" stroke-width="${f1(u*.7)}" opacity=".45"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(u*2.6)}" fill="none" stroke="#FFC94A" stroke-width="5" opacity=".85"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(u*1.5)}" fill="none" stroke="var(--ink3)" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="${u}" fill="#000"/>`;
  g+=`<path d="M${f1(cx-u*5)} ${cy} A ${f1(u*5)} ${f1(u*1.1)} 0 0 0 ${f1(cx+u*5)} ${cy}" fill="none" stroke="#FFB347" stroke-width="${f1(u*.7)}" opacity=".8"/>`;
  const L=[[u,'Horizon','rien ne ressort',-.9],[u*1.5,'Sphère des photons','la lumière y tourne en rond',-.45],[u*2.6,'Bord de l\'ombre','l\'anneau photographié',-.1],[u*4.6,'Disque d\'accrétion','gaz à des millions de degrés',.35]];
  if(!n){L.forEach(([rr,t,d],i)=>{const y=50+i*62,xa=cx+rr*.72,ya=cy-rr*.7*(i===3?.24:1);g+=`<line x1="${f1(xa)}" y1="${f1(ya)}" x2="480" y2="${y-4}" stroke="var(--ink3)"/>`+lab(490,y,t)+small(490,y+20,d);});
    g+=small(20,Hh-8,'Trou noir sans rotation vu par la tranche ; proportions en rayons de Schwarzschild (horizon = 1 ; sphère des photons = 1,5 ; ombre ≈ 2,6).');}
  else{L.forEach(([rr,t,d],i)=>{const y=cy+150+i*40;g+=T(0,y,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"')+T(0,y+16,esc(d),'font-size="12" fill="var(--ink2)"');});}
  return svg(W,Hh,"Anatomie d'un trou noir : horizon, sphère des photons, ombre et disque d'accrétion",g);};

FIG['as9-s2']=n=>{
  const W=n?360:900,Hh=n?420:320;let g='';const cx=n?150:230,cy=n?150:160,a=n?120:150,e=.886,b=a*Math.sqrt(1-e*e);
  /* foyer = trou noir ; orbite de S2 (excentricité 0,886) */
  const fx=cx+a*e;
  g+=`<ellipse class="dr" cx="${cx}" cy="${cy}" rx="${a}" ry="${f1(b)}" fill="none" stroke="var(--acc-ink)" stroke-width="2.5"/>`;
  for(let k=0;k<16;k++){const M=k/16*2*Math.PI;let E=M;for(let j=0;j<20;j++)E=M+e*Math.sin(E);const x=cx+a*Math.cos(E),y=cy+b*Math.sin(E);g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3.5" fill="var(--acc2)"/>`;}
  g+=`<circle cx="${f1(fx)}" cy="${cy}" r="6" fill="#000" stroke="#FFC94A" stroke-width="2"/>`+T(f1(fx+10),cy+22,'Sgr A*','font-size="12.5" font-weight="700" fill="var(--ink)"');
  g+=T(f1(cx-a),f1(cy+b+24),'au plus près : 17 heures-lumière, 7 600 km/s','font-size="11.5" fill="var(--ink2)"');
  if(!n){const lx=470;g+=lab(lx,50,'Peser un trou noir invisible')+small(lx,74,'L\'étoile S2 fait le tour de Sagittarius A*')+small(lx,92,'en 16 ans, sur une ellipse très allongée.')+small(lx,128,'Points : une position par année.')+small(lx,146,'Elle accélère fortement près du foyer.')+small(lx,182,'La taille et la durée de l\'orbite donnent')+small(lx,200,'la masse centrale : quatre millions de')+small(lx,218,'masses solaires, dans un volume minuscule.')+small(lx,254,'Genzel et Ghez, prix Nobel 2020.');}
  else{g+=lab(0,Hh-98,'Peser un trou noir invisible')+small(0,Hh-76,'S2 fait le tour en 16 ans (un point')+small(0,Hh-58,'par année). L\'orbite donne la masse :')+small(0,Hh-40,'quatre millions de masses solaires.')+small(0,Hh-14,'Genzel et Ghez, prix Nobel 2020.');}
  return svg(W,Hh,"Orbite de l'étoile S2 autour de Sagittarius A*",g);};

FIG['as9-chirp']=n=>{
  const W=n?360:900,Hh=n?380:280;let g='';const x0=n?10:40,x1=n?W-10:620,y0=n?110:120,amp=n?60:70;
  /* allure du signal : fréquence et amplitude croissantes, puis amortissement */
  let d='';const tc=.82;for(let i=0;i<=1200;i++){const t=i/1200;let y;if(t<tc){const tau=(tc-t)/tc,ph=-14*Math.pow(tau,.625),A=Math.min(1,.18*Math.pow(tau+.002,-.25));y=A*Math.cos(2*Math.PI*ph);}else{const tt=t-tc;y=Math.exp(-tt*55)*Math.cos(2*Math.PI*tt*40+Math.PI*2*-14*Math.pow(.0001,.625));}d+=(i?' L':'M')+f1(x0+(x1-x0)*t)+' '+f1(y0-amp*y);}
  g+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--line)"/><path class="dr" d="${d}" fill="none" stroke="var(--acc2-ink)" stroke-width="1.8"/>`;
  [['spirale',.4,'middle',0],['fusion',tc,'end',0],['puis vibration finale',tc+.01,'start',16]].forEach(([t,f,an,dy])=>{const x=x0+(x1-x0)*f;g+=T(f1(x),y0+amp+(n?26:30)+dy,t,`font-size="12" text-anchor="${n&&an==='start'?'end':an}" fill="var(--ink)" font-weight="700"`);});
  g+=T(x0,y0+amp+(n?52:56),'≈ 0,2 seconde','font-size="11.5" fill="var(--ink3)"');
  if(!n)g+=lab(650,50,'14 septembre 2015')+small(650,72,'Deux trous noirs de 36 et 29 masses')+small(650,90,'solaires tournent de plus en plus vite,')+small(650,108,'puis fusionnent : le signal monte en')+small(650,126,'fréquence et en amplitude (« chirp »).')+small(650,162,'Trois masses solaires converties en')+small(650,180,'ondes gravitationnelles.')+small(650,216,'Allure schématique du signal.');
  else g+=lab(0,Hh-60,'14 septembre 2015, LIGO')+small(0,Hh-38,'Deux trous noirs fusionnent ; trois')+small(0,Hh-20,'masses solaires deviennent des ondes.');
  return svg(W,Hh,"Allure du signal d'ondes gravitationnelles GW150914",g);};

Object.assign(META,{
 'as8-chart':{k:'Découverte',t:'La trace sur le papier',c:"Le radiotélescope de Cambridge produisait des dizaines de mètres de papier par jour. Jocelyn Bell y remarque une petite irrégularité, qui se révèle être une suite d'impulsions parfaitement espacées.",s:"Bell et Hewish (1967) ; allure schématique"},
 'as8-lighthouse':{k:'Mécanisme',t:'Le modèle du phare',c:"Une étoile à neutrons concentre son rayonnement en deux faisceaux le long de son axe magnétique. Comme cet axe est incliné sur l'axe de rotation, les faisceaux balaient l'espace.",s:"T. Gold (1968) ; schéma de la plateforme"},
 'as8-size':{k:'Échelle',t:'Une ville plus lourde que le Soleil',c:"Une étoile à neutrons a un rayon d'une douzaine de kilomètres. Sa densité dépasse celle d'un noyau atomique : toute une étoile comprimée à l'échelle d'une ville.",s:"NICER (2021) ; comparaison approximative"},
 'as8-binary':{k:'Preuve',t:'Une horloge pour tester Einstein',c:"Le pulsar binaire de Hulse et Taylor perd de l'énergie exactement au rythme prévu par la relativité générale pour l'émission d'ondes gravitationnelles.",s:"Taylor (1978) et suivants ; allure schématique"},
 'as9-escape':{k:'Calcul',t:"La taille d'un trou noir",c:"Le rayon de l'horizon est proportionnel à la masse. La Terre devrait être comprimée à la taille d'une bille pour devenir un trou noir.",s:"R = 2GM/c² ; valeurs arrondies"},
 'as9-anatomy':{k:'Structure',t:"Anatomie d'un trou noir",c:"Autour de l'horizon, la lumière peut tourner en orbite, et le gaz forme un disque brûlant. L'image de l'Event Horizon Telescope montre l'anneau de lumière et l'ombre qu'il entoure.",s:"Relativité générale ; trou noir sans rotation"},
 'as9-s2':{k:'Mesure',t:"L'étoile qui pèse un trou noir",c:"En suivant l'orbite de l'étoile S2 pendant plus de vingt-cinq ans, deux équipes ont montré que quatre millions de masses solaires sont concentrées au centre de la Voie lactée.",s:"Genzel, Ghez ; Académie royale des sciences de Suède (2020)"},
 'as9-chirp':{k:'Signal',t:'Entendre deux trous noirs fusionner',c:"Le signal du 14 septembre 2015 monte en fréquence pendant que les deux trous noirs spiralent, culmine à la fusion, puis s'éteint quand le trou noir final se stabilise.",s:"LIGO (2016) ; allure schématique"}
});

/* ---------- 4.1 Exoplanètes ---------- */
SC.scenes.as10=(r,W,Hh)=>{let g='';const cx=900,cy=200;
  g+=`<circle cx="${cx}" cy="${cy}" r="120" fill="#FFC94A" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="#FFC94A" opacity=".25" stroke-width="20"/>`;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="260" ry="60" fill="none" stroke="#fff" opacity=".35" stroke-dasharray="4 6"/><circle cx="${cx-60}" cy="${cy+50}" r="16" fill="#1E1505"/>`;
  let d='M40 330';for(let x=40;x<=600;x+=4){const ph=(x-40)%140;d+=` L${x} ${ph>60&&ph<90?346:330}`;}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="2.4"/>`;return g;};

FIG['as10-wobble']=n=>{
  const W=n?360:900,Hh=n?500:300;let g='';
  const cx=n?90:120,cy=n?110:140;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="${n?70:90}" ry="${n?22:28}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/><circle cx="${cx+(n?70:90)}" cy="${cy}" r="6" fill="var(--ink)"/>`+T(cx+(n?70:90),cy-12,'planète','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="10" ry="3" fill="none" stroke="var(--acc-ink)" stroke-width="1.5"/><circle cx="${cx-10}" cy="${cy}" r="${n?20:24}" fill="#FFC94A" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="2" fill="var(--ink)"/>`;
  g+=T(cx-10,cy+(n?40:46),'étoile','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+arrow2(cx-10,cy+(n?60:70),cx-10,cy+(n?84:100),'var(--acc2-ink)',1.6)+T(cx-10,cy+(n?98:116),'vers nous','font-size="11.5" text-anchor="middle" fill="var(--acc2-ink)"');
  /* courbe de vitesse de 51 Pegasi */
  const x0=n?20:300,x1=n?W-10:620,yc=n?300:140,A=n?50:70;
  g+=`<line x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}" stroke="var(--line)"/>`+T(x0,yc-A-10,'+56 m/s','font-size="11.5" fill="var(--ink3)"')+T(x0,yc+A+18,'−56 m/s','font-size="11.5" fill="var(--ink3)"');
  let d='';for(let i=0;i<=200;i++){const t=i/200*2;d+=(i?' L':'M')+f1(x0+(x1-x0)*i/200)+' '+f1(yc-A*Math.sin(2*Math.PI*t));}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2"/>`;
  const rnd=R(H('51peg'));for(let k=0;k<22;k++){const t=rnd()*2;g+=`<circle cx="${f1(x0+(x1-x0)*t/2)}" cy="${f1(yc-A*Math.sin(2*Math.PI*t)+(rnd()-.5)*12)}" r="3.5" fill="var(--acc2)" stroke="var(--ink)" stroke-width=".6"/>`;}
  g+=T(f1(x0+(x1-x0)/2),yc+A+38,'4,2 jours','font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)"')+`<line x1="${x0}" y1="${yc+A+26}" x2="${f1(x0+(x1-x0)/2)}" y2="${yc+A+26}" stroke="var(--ink)"/>`;
  if(!n)g+=lab(650,50,'51 Pegasi, 1995')+small(650,72,'La planète et l\'étoile tournent autour')+small(650,90,'de leur centre de masse commun.')+small(650,126,'L\'étoile se rapproche puis s\'éloigne de')+small(650,144,'nous : ses raies se décalent vers le bleu,')+small(650,162,'puis vers le rouge (effet Doppler).')+small(650,198,'Amplitude : 56 m/s, la vitesse d\'une')+small(650,216,'voiture sur autoroute, mesurée à')+small(650,234,'50 années-lumière.')+small(20,Hh-8,'Points : allure schématique des mesures ; courbe : orbite circulaire.');
  else g+=lab(0,Hh-80,'51 Pegasi, 1995')+small(0,Hh-58,'L\'étoile avance et recule de 56 m/s')+small(0,Hh-40,'tous les 4,2 jours (effet Doppler).')+small(0,Hh-12,'Allure schématique des mesures.');
  return svg(W,Hh,"Méthode des vitesses radiales : le va-et-vient de l'étoile 51 Pegasi",g);};

FIG['as10-transit']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';
  const cx=n?180:160,cy=n?80:110,Rs=n?60:80;
  g+=`<circle cx="${cx}" cy="${cy}" r="${Rs}" fill="#FFC94A"/>`;
  [-.75,-.25,.25,.75].forEach((f,i)=>{g+=`<circle cx="${f1(cx+f*Rs*1.4)}" cy="${f1(cy+Rs*.25)}" r="${n?9:11}" fill="var(--ink)" opacity="${i===1?1:.25}"/>`;});
  g+=arrow2(cx-Rs*1.2,cy+Rs*.25+22,cx+Rs*1.2,cy+Rs*.25+22,'var(--ink3)',1.2);
  const x0=n?20:320,x1=n?W-10:620,yt=n?210:70,yb=n?300:170;
  g+=`<line x1="${x0}" y1="${yt}" x2="${x0}" y2="${yb+10}" stroke="var(--ink3)"/>`+T(x0+4,yt-6,'lumière reçue','font-size="11.5" fill="var(--ink3)"');
  const a=x0+(x1-x0)*.35,b=x0+(x1-x0)*.65,dy=(yb-yt)*.6;
  g+=`<path class="dr" d="M${x0} ${yt+10} L${f1(a-10)} ${yt+10} L${f1(a+12)} ${f1(yt+10+dy)} L${f1(b-12)} ${f1(yt+10+dy)} L${f1(b+10)} ${yt+10} L${x1} ${yt+10}" fill="none" stroke="var(--acc-ink)" stroke-width="2.4"/>`;
  g+=`<line x1="${f1(b+20)}" y1="${yt+10}" x2="${f1(b+20)}" y2="${f1(yt+10+dy)}" stroke="var(--acc2-ink)" stroke-width="1.6"/>`+T(f1(b+26),f1(yt+14+dy/2),'(R_p / R★)²','font-size="12" font-weight="700" fill="var(--acc2-ink)"');
  g+=T(f1((a+b)/2),f1(yt+30+dy),'durée du transit','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  if(!n){g+=lab(650,50,'Une éclipse minuscule')+small(650,72,'Jupiter devant le Soleil : 1 %.')+small(650,90,'La Terre devant le Soleil : 0,008 %.')+small(650,126,'La profondeur donne le rayon de la')+small(650,144,'planète, la répétition sa période.')+small(650,180,'Avec la masse (vitesses radiales),')+small(650,198,'on obtient la densité : roche, glace')+small(650,216,'ou gaz.')+small(20,Hh-8,'Profondeur fortement exagérée pour la lisibilité.');}
  else g+=lab(0,Hh-100,'Une éclipse minuscule')+small(0,Hh-78,'Jupiter devant le Soleil : 1 % ;')+small(0,Hh-60,'la Terre : 0,008 %. La profondeur')+small(0,Hh-42,'donne le rayon de la planète.')+small(0,Hh-12,'Profondeur exagérée.');
  return svg(W,Hh,"Méthode des transits : la baisse de lumière quand la planète passe devant son étoile",g);};

FIG['as10-zoo']=n=>{
  const W=n?360:900,Hh=n?470:360;let g='';
  const L=n?44:70,Rr=n?W-10:580,Tp=20,B=n?300:300;
  const X=p=>L+(Rr-L)*(Math.log10(p)-(-0.3))/(5.3),Y=m=>B-(B-Tp)*(Math.log10(m)-(-0.5))/4.5;
  g+=`<rect x="${L}" y="${Tp}" width="${Rr-L}" height="${B-Tp}" fill="none" stroke="var(--line)"/>`;
  [[1,'1 j'],[10,'10 j'],[365,'1 an'],[4332,'12 ans'],[60000,'']].forEach(([p,t])=>{if(t)g+=T(f1(X(p)),B+16,t,'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  [[1,'1'],[10,'10'],[100,'100'],[1000,'1 000']].forEach(([m,t])=>{g+=T(L-6,f1(Y(m)+4),t,'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  g+=T(f1((L+Rr)/2),B+34,'période orbitale','font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(L,Tp-6,'masse (Terre = 1)','font-size="12" fill="var(--ink2)"');
  const rnd=R(H('zoo'));const cl=(n0,pc,ps,mc,ms,col)=>{for(let i=0;i<n0;i++){const u=rnd(),v=rnd(),w=rnd(),z=rnd();const p=Math.pow(10,pc+ps*(u+v-1)),m=Math.pow(10,mc+ms*(w+z-1));const x=X(p),y=Y(m);if(x<L+3||x>Rr-3||y<Tp+3||y>B-3)continue;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="${col}" opacity=".55"/>`;}};
  cl(n?70:110,.55,.5,2.65,.6,'var(--acc-ink)');cl(n?150:240,1.1,.9,.9,.7,'#E0785A');cl(n?60:90,2.9,.8,2.7,.8,'#6A8FD0');
  const SS=[['Terre',365,1],['Vénus',225,.82],['Jupiter',4332,318],['Saturne',10759,95],['Neptune',60190,17]];
  SS.forEach(([nm,p,m])=>{const x=X(p),y=Y(m);g+=`<rect x="${f1(x-5)}" y="${f1(y-5)}" width="10" height="10" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;if(!n||nm==='Terre'||nm==='Jupiter')g+=T(f1(x+(nm==='Neptune'||nm==='Vénus'?-8:8)),f1(y+(nm==='Vénus'?18:-8)),nm,`font-size="11.5" ${nm==='Neptune'||nm==='Vénus'?'text-anchor="end"':''} fill="var(--ink)"`);});
  const px=X(4.23),py=Y(150);g+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="6" fill="none" stroke="var(--ink)" stroke-width="2"/>`+T(f1(px+10),f1(py+20),'51 Peg b','font-size="12" font-weight="700" fill="var(--ink)" paint-order="stroke" stroke="var(--card)" stroke-width="3"');
  if(!n){const lx=610;g+=lab(lx,50,'Un zoo inattendu')+T(lx,76,'● Jupiters chauds','font-size="13" fill="var(--acc-ink)"')+T(lx,96,'● super-Terres et mini-Neptunes','font-size="13" fill="#C0583A"')+T(lx,116,'● géantes lointaines','font-size="13" fill="#6A8FD0"')+T(lx,136,'□ planètes du système solaire','font-size="13" fill="var(--ink)"')+small(lx,172,'Les planètes les plus fréquentes,')+small(lx,190,'entre la Terre et Neptune, n\'ont')+small(lx,208,'pas d\'équivalent chez nous.')+small(lx,244,'Les Terres sur une orbite d\'un an')+small(lx,262,'sont encore hors de portée :')+small(lx,280,'la case de la Terre est presque vide.')+small(20,Hh-8,'Répartition schématique, inspirée du catalogue de la NASA ; elle reflète aussi les biais des méthodes de détection.');}
  else g+=T(0,B+60,'● Jupiters chauds','font-size="12.5" fill="var(--acc-ink)"')+T(0,B+80,'● super-Terres, mini-Neptunes','font-size="12.5" fill="#C0583A"')+T(0,B+100,'● géantes lointaines   □ système solaire','font-size="12.5" fill="#6A8FD0"')+small(0,B+126,'Les plus fréquentes n\'ont pas')+small(0,B+144,'d\'équivalent chez nous.')+small(0,Hh-6,'Répartition schématique.');
  return svg(W,Hh,"Répartition schématique des exoplanètes connues selon leur masse et leur période",g);};

FIG['as10-zone']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const L=n?10:170,Rr=n?W-10:620,X=a=>L+(Rr-L)*(Math.log10(a)+2)/(Math.log10(3)+2);
  const rows=[['Soleil',5772,.95,1.67,[['Vénus',.72],['Terre',1],['Mars',1.52]]],['Naine orange',4500,.42,.75,[]],['Proxima du Centaure',3040,.039,.069,[['b',.0485]]],['TRAPPIST-1',2560,.022,.039,[['d',.022],['e',.029],['f',.038],['g',.047]]]];
  rows.forEach(([nm,Te,a1,a2,pl],i)=>{const y=n?50+i*78:50+i*56;
    if(n)g+=T(0,y-16,nm,'font-size="12.5" font-weight="700" fill="var(--ink)"');else g+=T(L-12,y+5,nm,'font-size="13" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" stroke="var(--line)"/><rect x="${f1(X(a1))}" y="${y-9}" width="${f1(X(a2)-X(a1))}" height="18" rx="9" fill="var(--acc2)" opacity=".35"/>`;
    pl.forEach(([p,a],k)=>{const x=X(a);g+=`<circle cx="${f1(x)}" cy="${y}" r="5" fill="var(--ink)"/>`+T(f1(x),y+(k%2?22:-12),p,'font-size="11" text-anchor="middle" fill="var(--ink2)"');});});
  const yb=n?50+3*78+34:50+3*56+30;[[.01,'0,01'],[.1,'0,1'],[1,'1'],[3,'3 UA']].forEach(([a,t])=>{g+=T(f1(X(a)),yb,t,'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  g+=T(f1((L+Rr)/2),yb+16,'distance à l\'étoile (1 UA = distance Terre-Soleil)','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  if(!n)g+=lab(650,50,'La zone habitable')+small(650,72,'Bande colorée : distances où une')+small(650,90,'planète rocheuse pourrait garder')+small(650,108,'de l\'eau liquide en surface.')+small(650,144,'Plus l\'étoile est froide, plus la')+small(650,162,'zone est proche : les planètes y')+small(650,180,'reçoivent alors de violentes')+small(650,198,'éruptions de leur étoile.')+small(20,Hh-8,'Limites approchées, d\'après les modèles de Kopparapu et al. (2013) ; échelle logarithmique.');
  else g+=small(0,Hh-46,'Bande : là où l\'eau pourrait rester')+small(0,Hh-28,'liquide. Plus l\'étoile est froide,')+small(0,Hh-10,'plus la zone est proche.');
  return svg(W,Hh,"Zone habitable autour d'étoiles de températures différentes",g);};

/* ---------- 4.2 Le Grand Débat ---------- */
SC.scenes.as11=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="250" ry="70" fill="#FFC94A" opacity=".12" transform="rotate(-28 ${cx} ${cy})"/><ellipse cx="${cx}" cy="${cy}" rx="160" ry="44" fill="#FFC94A" opacity=".2" transform="rotate(-28 ${cx} ${cy})"/><ellipse cx="${cx}" cy="${cy}" rx="60" ry="18" fill="#FFE08A" opacity=".75" transform="rotate(-28 ${cx} ${cy})"/>`;
  for(let i=0;i<60;i++){const a=r()*6.283,d=r();const x=cx+Math.cos(a)*d*240,y=cy+Math.sin(a)*d*70;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.8+r()*1.4)}" fill="#fff" opacity="${f1(.3+r()*.6)}" transform="rotate(-28 ${cx} ${cy})"/>`;}
  g+=`<circle cx="${cx+110}" cy="${cy-70}" r="22" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;return g;};

FIG['as11-models']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';
  const panel=(ox,oy,w,title,who,R0,sun,inside,col)=>{let s=T(ox,oy,title,'font-size="14" font-weight="700" fill="var(--ink)"')+T(ox,oy+18,who,'font-size="12" fill="var(--ink3)"');
    const cx=ox+w/2,cy=oy+(n?100:110);
    s+=`<ellipse cx="${cx}" cy="${cy}" rx="${R0}" ry="${f1(R0*.22)}" fill="${col}" opacity=".35" stroke="var(--ink)"/>`;
    s+=`<circle cx="${f1(cx+sun*R0)}" cy="${cy}" r="4.5" fill="var(--acc2)" stroke="var(--ink)"/>`+T(f1(cx+sun*R0),cy+(n?28:30),'Soleil','font-size="11.5" text-anchor="middle" fill="var(--acc2-ink)"');
    const sp=(x,y,r)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${r}" ry="${f1(r*.45)}" fill="none" stroke="var(--acc-ink)" stroke-width="1.5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="1.6" fill="var(--acc-ink)"/>`;
    if(inside)[[-.6,-.4],[-.05,-.6],[.22,.5],[-.35,.5]].forEach(([a,b])=>{s+=sp(cx+a*R0,cy+b*R0*.2,7);});
    else[[-.42,-.55],[.36,-.6],[.44,.62],[-.3,.66]].forEach(([a,b])=>{s+=sp(cx+a*w*1,cy+b*(n?90:100),8);});
    return s;};
  if(!n){g+=panel(20,30,400,'Shapley : une seule immense galaxie','300 000 années-lumière ; les spirales sont dedans',170,.55,true,'var(--acc2)');
    g+=panel(470,30,400,'Curtis : des univers-îles','30 000 années-lumière ; les spirales sont d\'autres galaxies',60,0,false,'var(--acc2)');
    g+=small(20,Hh-30,'Aujourd\'hui : un disque d\'environ 100 000 années-lumière, le Soleil à 26 000 années-lumière du centre,')+small(20,Hh-12,'et des centaines de milliards de galaxies. Spirales : nébuleuses spirales (schéma, échelles indicatives).');}
  else{g+=panel(0,24,360,'Shapley : une immense galaxie','300 000 a.-l., spirales dedans',150,.55,true,'var(--acc2)');
    g+=panel(0,264,360,'Curtis : des univers-îles','30 000 a.-l., spirales dehors',55,0,false,'var(--acc2)');
    g+=small(0,Hh-46,'Aujourd\'hui : 100 000 a.-l., Soleil à')+small(0,Hh-28,'26 000 a.-l. du centre, et des centaines')+small(0,Hh-10,'de milliards de galaxies.');}
  return svg(W,Hh,"Les deux visions de l'univers défendues par Shapley et Curtis en 1920",g);};

FIG['as11-scores']=n=>{
  const W=n?360:900,Hh=n?500:300;let g='';
  const Q=[['Taille de la Voie lactée','300 000 a.-l.','30 000 a.-l.','≈ 100 000 a.-l. : entre les deux',0],['Position du Soleil','loin du centre','près du centre','Shapley avait raison',1],['Nature des spirales','nuages proches','autres galaxies','Curtis avait raison',2],['Nova de 1885 dans Andromède','trop brillante si loin','—','c\'était une supernova',2],['Rotation des spirales (van Maanen)','preuve qu\'elles sont proches','mesure douteuse','erreur de mesure',2]];
  const ok='<tspan fill="var(--acc-ink)" font-weight="700">✓ </tspan>';
  if(!n){const cols=[20,290,490,680];['Question','Shapley','Curtis','Aujourd\'hui'].forEach((t,i)=>{g+=T(cols[i],34,t,'font-size="13" font-weight="700" fill="var(--ink)"');});
    g+=`<line x1="20" y1="44" x2="${W-20}" y2="44" stroke="var(--ink)"/>`;
    Q.forEach(([q,s,c,a,w],i)=>{const y=74+i*44;g+=T(cols[0],y,esc(q),'font-size="13" fill="var(--ink)"')+T(cols[1],y,(w===1?ok:'')+esc(s),'font-size="13" fill="var(--ink2)"')+T(cols[2],y,(w===2&&c!=='—'&&i!==4?ok:'')+esc(c),'font-size="13" fill="var(--ink2)"')+T(cols[3],y,esc(a),'font-size="13" fill="var(--ink2)"')+`<line x1="20" y1="${y+16}" x2="${W-20}" y2="${y+16}" stroke="var(--line)"/>`;});}
  else Q.forEach(([q,s,c,a,w],i)=>{const y=26+i*94;g+=T(0,y,esc(q),'font-size="13" font-weight="700" fill="var(--ink)"')+T(0,y+20,(w===1?ok:'')+'Shapley : '+esc(s),'font-size="12.5" fill="var(--ink2)"')+T(0,y+38,(w===2&&c!=='—'&&i!==4?ok:'')+'Curtis : '+esc(c),'font-size="12.5" fill="var(--ink2)"')+T(0,y+56,'→ '+esc(a),'font-size="12.5" fill="var(--acc-ink)"');});
  return svg(W,Hh,"Tableau des arguments du Grand Débat et de ce qu'on sait aujourd'hui",g);};

FIG['as11-var']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';
  const px=n?20:30,py=24,pw=n?320:300,ph=n?190:230;
  g+=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#1A1A1A"/>`;
  const rnd=R(H('m31plate'));for(let i=0;i<260;i++){const x=px+rnd()*pw,y=py+rnd()*ph;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.4+rnd()*1.1)}" fill="#fff" opacity="${f1(.25+rnd()*.6)}"/>`;}
  g+=`<ellipse cx="${px+pw*.42}" cy="${py+ph*.55}" rx="${pw*.42}" ry="${ph*.16}" fill="#fff" opacity=".12" transform="rotate(-30 ${px+pw*.42} ${py+ph*.55})"/>`;
  const sx=px+pw*.72,sy=py+ph*.28;g+=`<circle cx="${f1(sx)}" cy="${f1(sy)}" r="3" fill="#fff"/><line x1="${f1(sx+6)}" y1="${f1(sy-6)}" x2="${f1(sx+30)}" y2="${f1(sy-24)}" stroke="#fff"/>`;
  g+=`<text x="${f1(sx+32)}" y="${f1(sy-26)}" font-size="20" fill="#E8E0C8" font-family="'Caveat','Comic Sans MS',cursive">N</text><line x1="${f1(sx+30)}" y1="${f1(sy-30)}" x2="${f1(sx+46)}" y2="${f1(sy-42)}" stroke="#E8E0C8" stroke-width="2"/><text x="${f1(sx+58)}" y="${f1(sy-26)}" font-size="20" fill="#E8E0C8" font-family="'Caveat','Comic Sans MS',cursive">VAR!</text>`;
  /* courbe de lumière de V1 */
  const x0=n?20:380,x1=n?W-10:620,yt=n?270:60,yb=n?370:190;
  g+=`<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="var(--line)"/>`;let d='';for(let i=0;i<=200;i++){const t=i/200*2.2,p=t%1,l=p<.2?p/.2:1-(p-.2)/.8;d+=(i?' L':'M')+f1(x0+(x1-x0)*i/200)+' '+f1(yb-10-(yb-yt-20)*l);}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2"/>`+T(f1(x0+(x1-x0)/2.2),yb+18,'31,4 jours','font-size="12" text-anchor="middle" font-weight="700" fill="var(--ink)"');
  if(!n)g+=lab(650,50,'5-6 octobre 1923')+small(650,72,'Hubble prend V1 pour une nova.')+small(650,90,'En comparant avec des plaques plus')+small(650,108,'anciennes, il voit qu\'elle varie')+small(650,126,'régulièrement : une céphéide.')+small(650,162,'Il corrige l\'annotation à la main.')+small(650,198,'Sa période donne sa luminosité,')+small(650,216,'donc sa distance.')+small(20,Hh-8,'Reconstitution schématique de la plaque et de la courbe de lumière ; position de l\'étoile indicative.');
  else g+=lab(0,Hh-64,'5-6 octobre 1923')+small(0,Hh-42,'La « nova » est une céphéide : sa')+small(0,Hh-24,'période donne sa distance.')+small(0,Hh-4,'Reconstitution schématique.');
  return svg(W,Hh,"La plaque d'Andromède annotée par Hubble et la courbe de lumière de la céphéide V1",g);};

FIG['as11-distance']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const D=[['Limite de la Voie lactée selon Shapley (1920)',.3,'var(--ink3)'],['Öpik (1922), par la rotation',1.5,'var(--acc2)'],['Hubble (1925), par les céphéides',.93,'var(--acc-ink)'],['Après la correction de Baade (1952)',2,'var(--acc-ink)'],['Aujourd\'hui',2.5,'var(--ink)']];
  const L=n?0:330,Rr=n?W-60:760,X=v=>L+(Rr-L)*v/2.6;
  D.forEach(([t,v,c],i)=>{const y=n?40+i*70:40+i*44;
    if(n)g+=T(0,y-8,esc(t),'font-size="12.5" fill="var(--ink)"');else g+=T(L-12,y+14,esc(t),'font-size="13" text-anchor="end" fill="var(--ink)"');
    g+=`<rect class="pop" x="${L}" y="${y}" width="${f1(X(v)-L)}" height="20" fill="${c}" opacity="${i===0?.45:.85}"/>`+T(f1(X(v)+6),y+15,nf2(v)+' M a.-l.','font-size="12.5" font-weight="700" fill="var(--ink)"');});
  function nf2(v){return String(v).replace('.',',');}
  if(!n)g+=small(20,Hh-30,'Distances d\'Andromède en millions d\'années-lumière. L\'estimation d\'Öpik, fondée sur la vitesse de rotation, était plus juste')+small(20,Hh-12,'que celle de Hubble, mais moins directe. Valeur de 1952 arrondie.');
  else g+=small(0,Hh-28,'Distances d\'Andromède (millions')+small(0,Hh-10,'d\'années-lumière). Valeur 1952 arrondie.');
  return svg(W,Hh,"Estimations successives de la distance d'Andromède",g);};

/* ---------- 4.3 Synthèse ---------- */
SC.scenes.as12=(r,W,Hh)=>{let g='';const cx=880,cy=200;const C=[['#FF9A6A',70],['#FFE08A',120],['#9DB4FF',170],['#B794FF',220]];
  C.forEach(([c,rr],i)=>{g+=`<circle class="dr" cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 7" opacity=".7" style="animation-delay:${i*.15}s"/>`;const a=-.8+i*.9;g+=`<circle cx="${f1(cx+Math.cos(a)*rr)}" cy="${f1(cy+Math.sin(a)*rr)}" r="${6+i*2}" fill="${c}"/>`;});
  g+=`<circle cx="${cx}" cy="${cy}" r="26" fill="#FFC94A"/>`;return g;};

FIG['as12-paths']=n=>{
  const W=n?360:900,Hh=n?600:380;let g='';
  const rows=[['< 0,08 M☉',['naine brune'],'#8A6A55'],['0,08 à 0,5',['naine rouge','(très lentement)','naine blanche d\'hélium'],'#FF9A6A'],['0,5 à 8',['géante rouge','nébuleuse planétaire','naine blanche'],'#FFE08A'],['8 à ≈ 25',['supergéante','supernova','étoile à neutrons'],'#9DB4FF'],['> ≈ 25',['supergéante','supernova ou effondrement','trou noir'],'#B794FF']];
  if(!n){g+=T(20,26,'masse initiale','font-size="12" fill="var(--ink3)"')+`<circle cx="190" cy="${40+2*66+14}" r="28" fill="#5A5A6A" opacity=".35"/>`+T(190,40+2*66+60,'nuage','font-size="12" text-anchor="middle" fill="var(--ink2)"');
    rows.forEach(([m,st,c],i)=>{const y=40+i*66;g+=T(20,y+20,m,'font-size="13.5" font-weight="700" fill="var(--ink)"')+`<path d="M218 ${40+2*66+14} C 250 ${40+2*66+14} 250 ${y+14} 280 ${y+14}" fill="none" stroke="var(--ink3)"/>`;
      st.forEach((s,k)=>{const x=290+k*205;g+=`<rect class="pop" x="${x}" y="${y}" width="185" height="30" rx="15" fill="${c}" opacity="${k===st.length-1?.9:.4}" style="animation-delay:${(i*.1+k*.15).toFixed(2)}s"/>`+T(x+92,y+20,esc(s),'font-size="12.5" text-anchor="middle"'+(k===st.length-1?' font-weight="700" fill="#1E1505"':' fill="var(--ink)"'));if(k)g+=arrow2(x-18,y+15,x-3,y+15,'var(--ink3)',1.3);});});
    g+=small(20,Hh-12,'Seuils approximatifs ; celui des trous noirs, vers 20 à 25 masses solaires, dépend de la composition et de la perte de masse.');}
  else{rows.forEach(([m,st,c],i)=>{const y=20+i*112;g+=T(0,y+14,m,'font-size="13.5" font-weight="700" fill="var(--ink)"');st.forEach((s,k)=>{const yy=y+24+k*26;g+=`<rect x="20" y="${yy}" width="300" height="22" rx="11" fill="${c}" opacity="${k===st.length-1?.9:.4}"/>`+T(170,yy+15,esc(s),'font-size="12" text-anchor="middle"'+(k===st.length-1?' font-weight="700" fill="#1E1505"':' fill="var(--ink)"'));});});
    g+=small(0,Hh-8,'Seuils approximatifs.');}
  return svg(W,Hh,"Les destins des étoiles selon leur masse initiale",g);};

FIG['as12-cycle']=n=>{
  const W=n?360:900,Hh=n?480:400;let g='';const cx=n?180:240,cy=n?190:180,Rr=n?120:130;
  const S=[['nuage froid','gaz, poussière',-90,'#9AA6B8'],['étoiles et planètes','chapitres 2.1 et 4.1',0,'#FFC94A'],['fin de vie','vents, nébuleuses, supernovae',90,'#FF6F5E'],['milieu enrichi','C, O, Fe, Au…',180,'#7FB2FF']];
  g+=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="var(--ink3)" stroke-width="1.4" stroke-dasharray="5 6"/>`;
  for(let k=0;k<4;k++){const a=(-90+k*90+45)*Math.PI/180,x=cx+Math.cos(a)*Rr,y=cy+Math.sin(a)*Rr,t=a+Math.PI/2;g+=`<path d="M${f1(x-Math.cos(t)*8-Math.cos(a)*6)} ${f1(y-Math.sin(t)*8-Math.sin(a)*6)} L${f1(x+Math.cos(t)*4)} ${f1(y+Math.sin(t)*4)} L${f1(x-Math.cos(t)*8+Math.cos(a)*6)} ${f1(y-Math.sin(t)*8+Math.sin(a)*6)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;}
  S.forEach(([t,d,a,c])=>{const r=a*Math.PI/180,x=cx+Math.cos(r)*Rr,y=cy+Math.sin(r)*Rr;g+=`<circle class="pop" cx="${f1(x)}" cy="${f1(y)}" r="${n?18:22}" fill="${c}"/>`;
    const right=Math.cos(r)>.5,left=Math.cos(r)<-.5,an=right?'start':left?'end':'middle',dx=right?28:left?-28:0,dy=Math.sin(r)<-.5?-30:Math.sin(r)>.5?40:-4;
    if(n&&(right||left)){const xx=right?W-4:4,a2=right?'end':'start',yy=y+38;g+=T(xx,yy,esc(t),`font-size="12.5" font-weight="700" text-anchor="${a2}" fill="var(--ink)"`)+T(xx,yy+16,esc(d),`font-size="11.5" text-anchor="${a2}" fill="var(--ink2)"`);}
    else g+=T(f1(x+dx),f1(y+dy),esc(t),`font-size="13" font-weight="700" text-anchor="${an}" fill="var(--ink)"`)+T(f1(x+dx),f1(y+dy+16),esc(d),`font-size="11.5" text-anchor="${an}" fill="var(--ink2)"`);});
  if(!n)g+=lab(540,60,'Le grand recyclage')+small(540,84,'Chaque génération d\'étoiles enrichit')+small(540,102,'le gaz en éléments lourds.')+small(540,138,'Le Big Bang n\'a laissé que de')+small(540,156,'l\'hydrogène, de l\'hélium et un peu')+small(540,174,'de lithium. Le carbone, l\'oxygène')+small(540,192,'et le fer du système solaire ont')+small(540,210,'été fabriqués dans des étoiles')+small(540,228,'disparues avant le Soleil.')+small(20,Hh-10,'Schéma ; une partie de la matière reste piégée dans les naines blanches, étoiles à neutrons et trous noirs.');
  else g+=lab(0,Hh-64,'Le grand recyclage')+small(0,Hh-42,'Chaque génération d\'étoiles enrichit')+small(0,Hh-24,'le gaz en éléments lourds.');
  return svg(W,Hh,"Le cycle de la matière entre le gaz interstellaire et les étoiles",g);};

FIG['as12-dates']=n=>{
  const D=[['1838','Bessel : première distance d\'une étoile','1.1'],['1859','Kirchhoff et Bunsen : la spectroscopie','1.2'],['1913','Russell : le diagramme H-R','1.3'],['1930','Chandrasekhar : la masse limite','3.1'],['1938','Bethe : la fusion dans les étoiles','2.1'],['1957','B²FH : l\'origine des éléments','3.2'],['1967','Bell : le premier pulsar','3.3'],['1995','Mayor et Queloz : 51 Pegasi b','4.1'],['2015','LIGO : deux trous noirs fusionnent','3.4'],['2019','EHT : l\'ombre d\'un trou noir','3.4']];
  const W=n?360:900;let g='';
  if(!n){const Hh=330,y=150,X=yr=>40+(W-80)*(yr-1830)/195;g+=`<line x1="30" y1="${y}" x2="${W-30}" y2="${y}" stroke="var(--ink)" stroke-width="2"/>`;
    D.forEach(([yr,t,ch],i)=>{const x=X(+yr),up=i%2===0,yy=up?y-24-(i%4===0?50:0):y+34+(i%4===1?50:0);g+=`<circle class="pop" cx="${f1(x)}" cy="${y}" r="5" fill="var(--acc2)" stroke="var(--ink)"/><line x1="${f1(x)}" y1="${y}" x2="${f1(x)}" y2="${up?yy+6:yy-16}" stroke="var(--ink3)"/>`;
      const words=t.split(' : ');g+=T(f1(x),yy-(up?16:0),yr+' · '+ch,'font-size="12" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"')+T(f1(x),yy+(up?0:16),esc(words[0]),'font-size="12" text-anchor="middle" fill="var(--ink)"')+(words[1]?T(f1(x),yy+(up?16:32),esc(words[1]),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"'):'');});
    return svg(W,Hh,"Frise des grandes dates du module",g);}
  const Hh=40+D.length*48;g+=`<line x1="40" y1="20" x2="40" y2="${Hh-20}" stroke="var(--ink)" stroke-width="2"/>`;
  D.forEach(([yr,t,ch],i)=>{const y=34+i*48;g+=`<circle cx="40" cy="${y}" r="5" fill="var(--acc2)" stroke="var(--ink)"/>`+T(0,y+4,yr,'font-size="11.5" font-weight="700" fill="var(--acc-ink)"')+T(54,y,esc(t.split(' : ')[0])+' · '+ch,'font-size="12.5" font-weight="700" fill="var(--ink)"')+T(54,y+17,esc(t.split(' : ')[1]||''),'font-size="12" fill="var(--ink2)"');});
  return svg(W,Hh,"Frise des grandes dates du module",g);};

FIG['as12-map']=n=>{
  const C=[['1.1','Distances',1],['1.2','Lumière',1],['1.3','Diagramme H-R',1],['2.1','Fusion',2],['2.2','Naissance',2],['3.1','Naines blanches',3],['3.2','Supernovae',3],['3.3','Pulsars',3],['3.4','Trous noirs',3],['4.1','Exoplanètes',4],['4.2','Grand Débat',4]];
  const E=[['1.1','1.3'],['1.2','1.3'],['1.3','2.1'],['2.2','2.1'],['2.1','3.1'],['2.1','3.2'],['3.2','3.3'],['3.2','3.4'],['3.3','3.4'],['3.1','3.2'],['2.2','4.1'],['1.1','4.2'],['1.2','4.1'],['3.3','4.1']];
  const W=n?360:900,Hh=n?560:340;let g='';const P={};
  const cols={1:[],2:[],3:[],4:[]};C.forEach(c=>cols[c[2]].push(c));
  const PL={1:'Mesurer et lire le ciel',2:'Le moteur des étoiles',3:'La mort des étoiles',4:'Planètes et galaxies'};
  Object.keys(cols).forEach(p=>{cols[p].forEach((c,i)=>{const k=cols[p].length;let x,y;if(!n){x=110+(p-1)*226;y=80+(i+.5)*(220/k)+ (k===2?20:0);}else{x=i%2?250:105;y=40+(p-1)*132+Math.floor(i/2)*52+20;}P[c[0]]=[x,y];});
    if(!n)g+=T(110+(p-1)*226,40,PL[p],'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"');else g+=T(0,30+(p-1)*132,PL[p],'font-size="12.5" font-weight="700" fill="var(--acc-ink)"');});
  E.forEach(([a,b])=>{const [x1,y1]=P[a],[x2,y2]=P[b];g+=`<path class="dr" d="M${x1} ${y1} Q ${f1((x1+x2)/2)} ${f1((y1+y2)/2-20)} ${x2} ${y2}" fill="none" stroke="var(--ink3)" stroke-width="1.2" opacity=".6"/>`;});
  C.forEach(([id,t])=>{const [x,y]=P[id],w=n?132:150;g+=`<g class="pop"><rect x="${f1(x-w/2)}" y="${y-15}" width="${w}" height="30" rx="15" fill="var(--card)" stroke="var(--ink)"/>`+T(x,y+5,id+' '+esc(t),'font-size="12.5" text-anchor="middle" fill="var(--ink)"')+'</g>';});
  if(!n)g+=small(20,Hh-10,'Les liens indiquent les chapitres qui s\'appuient l\'un sur l\'autre.');
  return svg(W,Hh,"Carte des chapitres du module et de leurs liens",g);};

Object.assign(META,{
 'as10-wobble':{k:'Méthode',t:"L'étoile qui danse",c:"Une planète invisible fait tourner son étoile autour de leur centre de masse commun. Le spectre de l'étoile se décale périodiquement, ce qui trahit la planète et donne une limite inférieure de sa masse.",s:"Mayor et Queloz (1995) ; allure schématique"},
 'as10-transit':{k:'Méthode',t:"L'ombre d'une planète",c:"Quand une planète passe devant son étoile, elle en masque une petite fraction. La méthode a fourni la majorité des exoplanètes connues, grâce à Kepler et TESS.",s:"Charbonneau et al. (2000) ; schéma de la plateforme"},
 'as10-zoo':{k:'Population',t:'Le zoo des exoplanètes',c:"Les planètes connues se répartissent en grandes familles. Le système solaire, avec ses géantes lointaines et sans super-Terre, n'est pas un modèle type.",s:"D'après le NASA Exoplanet Archive ; répartition schématique"},
 'as10-zone':{k:'Habitabilité',t:'La zone habitable',c:"La zone où l'eau pourrait rester liquide dépend de la luminosité de l'étoile. Autour des naines rouges, elle est si proche que les planètes ont probablement toujours la même face tournée vers l'étoile.",s:"Kopparapu et al. (2013) ; valeurs approchées"},
 'as11-models':{k:'Modèles',t:'Deux univers en 1920',c:"Shapley et Curtis disposaient des mêmes observations, mais ne leur accordaient pas le même poids. Chacun en tirait une image cohérente de l'univers.",s:"D'après APS News et Physics World ; schéma"},
 'as11-scores':{k:'Bilan',t:'Qui avait raison\u00a0?',c:"Le Grand Débat n'a pas de vainqueur net : chacun avait raison sur une question et tort sur une autre.",s:"Synthèse de la plateforme"},
 'as11-var':{k:'Découverte',t:'VAR\u00a0!',c:"Une seule étoile variable dans Andromède a suffi à changer l'échelle de l'univers. La plaque originale est conservée aux archives de l'observatoire Carnegie.",s:"AAVSO (2023) ; reconstitution schématique"},
 'as11-distance':{k:'Mesure',t:"La distance d'Andromède",c:"Chaque nouvelle méthode a repoussé Andromède. L'écart entre Hubble et la valeur actuelle vient de l'étalonnage des céphéides, corrigé par Baade en 1952.",s:"Space.com (2025) ; valeurs arrondies"},
 'as12-paths':{k:'Synthèse',t:'Cinq destins',c:"La masse initiale fixe toute la suite : naine brune, naine blanche, étoile à neutrons ou trou noir.",s:"Chapitres 2.2 à 3.4"},
 'as12-cycle':{k:'Synthèse',t:'Le grand recyclage',c:"Les étoiles naissent du gaz, le transforment et le rendent enrichi. Chaque génération d'étoiles et de planètes hérite de la précédente.",s:"Chapitres 2.2, 3.2 et 4.1"},
 'as12-dates':{k:'Repères',t:'Deux siècles de découvertes',c:"De la première distance d'étoile en 1838 à la première image d'un trou noir en 2019, les étapes du module.",s:"Synthèse de la plateforme"},
 'as12-map':{k:'Carte',t:'Le module en un coup d’œil',c:"Les chapitres forment un réseau : la lumière et les distances servent partout, la fusion explique la vie des étoiles, et leur mort produit les objets compacts et les éléments.",s:"Synthèse de la plateforme"}
});
})();

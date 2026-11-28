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
})();

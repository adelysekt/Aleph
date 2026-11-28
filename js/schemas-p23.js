/* Chapitres 2.1, 3.1, 3.2, 3.3 : scènes et infographies. */
(function(){
'use strict';
const {R,H,T,f1,esc,lab,small,wl}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const ax=(x,y,s,a)=>T(x,y,esc(s),`font-size="13" fill="var(--ink3)" ${a||''}`);
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;

/* ---------- scènes ---------- */
SC.scenes.qa4=(r,W,Hh)=>{let g='';const cx=300,cy=200,R0=120;
  g+=`<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>`;
  let d='';for(let i=0;i<=360;i++){const a=i*Math.PI/180,rr=R0+18*Math.sin(5*a);d+=(i?' L':'M')+f1(cx+Math.cos(a)*rr)+' '+f1(cy+Math.sin(a)*rr);}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="4"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="12" fill="var(--acc2)"/>`;
  for(let i=0;i<5;i++){g+=`<ellipse class="dr" style="animation-delay:${(.4+i*.12).toFixed(2)}s" cx="900" cy="200" rx="${40+i*34}" ry="${(40+i*34)*.35}" fill="none" stroke="${i%2?'#fff':'var(--acc)'}" stroke-width="2" opacity="${(.9-i*.13).toFixed(2)}"/>`;}
  g+=`<circle cx="900" cy="200" r="8" fill="#fff"/>`;let d2='M470 200';for(let x=470;x<=860;x+=3)d2+=` L${x} ${f1(200+Math.sin((x-470)/9)*14)}`;g+=`<path class="dr" style="animation-delay:.3s" d="${d2}" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`;return g;};
SC.scenes.qa7=(r,W,Hh)=>{let g='';for(let k=0;k<900;k++){const rad=-Math.log(1-r()*.985)*55,t=r()*6.28;const lobe=Math.abs(Math.cos(t));g+=`<circle cx="${f1(320+Math.cos(t)*rad*(.6+lobe))}" cy="${f1(200+Math.sin(t)*rad*(.6+lobe)*.8)}" r="1.4" fill="${k%5?'var(--acc)':'#fff'}" opacity=".75"/>`;}
  g+=`<circle cx="320" cy="200" r="7" fill="var(--acc2)"/>`;let d='';for(let x=620;x<=1160;x+=3){const u=(x-890)/90;d+=(x>620?' L':'M')+x+' '+f1(200-Math.exp(-u*u)*Math.cos(u*6)*110);}g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  let d2='';for(let x=620;x<=1160;x+=3){const u=(x-890)/90;d2+=(x>620?' L':'M')+x+' '+f1(330-Math.exp(-2*u*u)*Math.cos(u*6)**2*110);}g+=`<path class="dr" style="animation-delay:.4s" d="${d2}" fill="none" stroke="var(--acc)" stroke-width="3.5"/>`;return g;};
SC.scenes.qa8=(r,W,Hh)=>{let g=`<circle cx="160" cy="200" r="36" fill="var(--acc2)"/><circle cx="160" cy="200" r="20" fill="#fff" opacity=".85"/>`;
  g+=`<path d="M470 60 L560 60 L540 190 L490 190 Z" fill="#C9D2DE"/><path d="M470 340 L560 340 L530 215 L500 215 Z" fill="#C9D2DE"/>`;
  g+=`<path class="dr" d="M200 200 L470 200" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`;
  [[-1,'var(--acc)'],[1,'var(--acc)']].forEach(([s,c],i)=>{g+=`<path class="dr" style="animation-delay:${.4+i*.1}s" d="M470 200 Q 620 200 1000 ${200+s*110}" fill="none" stroke="${c}" stroke-width="4"/><ellipse class="pop" style="animation-delay:${.9+i*.1}s" cx="1060" cy="${200+s*110}" rx="18" ry="34" fill="${c}"/>`;});
  g+=`<rect x="1090" y="40" width="14" height="320" fill="#fff" opacity=".7"/>`;return g;};
SC.scenes.qa9=(r,W,Hh)=>{let g=`<rect x="560" y="60" width="110" height="300" fill="#fff" opacity=".14"/><rect x="560" y="60" width="110" height="300" fill="none" stroke="#fff" opacity=".5"/>`;
  let d='M60 220';for(let x=60;x<=560;x+=3)d+=` L${x} ${f1(220-Math.sin(x/16)*90)}`;for(let x=560;x<=670;x+=3){const a=90*Math.exp(-(x-560)/30);d+=` L${x} ${f1(220-Math.sin(x/16)*a)}`;}for(let x=670;x<=1160;x+=3){d+=` L${x} ${f1(220-Math.sin(x/16)*90*Math.exp(-110/30))}`;}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="4"/>`;
  g+=`<circle cx="1000" cy="220" r="11" fill="#fff"/><circle cx="1000" cy="220" r="26" fill="none" stroke="#fff" opacity=".4"/>`;return g;};

/* ---------- 2.1 ---------- */
FIG['qa4-standing']=n=>{
  const W=n?360:900,Hh=n?440:290;let g='';
  const ring=(cx,cy,R0,k,ok,lbl,sub)=>{let p=`<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;let d='';for(let i=0;i<=(ok?360:400);i++){const a=i*Math.PI/180,rr=R0+14*Math.sin(k*a);d+=(i?' L':'M')+f1(cx+Math.cos(a)*rr)+' '+f1(cy+Math.sin(a)*rr);}
    p+=`<path class="dr" d="${d}" fill="none" stroke="${ok?'var(--acc-ink)':'var(--acc2)'}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/>`;return p+lab(cx,cy+R0+40,lbl,'text-anchor="middle"')+small(cx,cy+R0+60,sub,'text-anchor="middle"');};
  if(n){g+=ring(100,100,60,4,true,'4 longueurs d\'onde','l\'onde se referme : permise')+ring(260,100,60,3.6,false,'3,6 longueurs d\'onde','elle se brouille : interdite')+small(0,Hh-60,'Condition : n λ = 2π r.')+small(0,Hh-40,'Elle redonne exactement la règle')+small(0,Hh-20,'de quantification de Bohr.');}
  else{g+=ring(140,120,80,5,true,'5 longueurs d\'onde','l\'onde se referme : orbite permise')+ring(420,120,80,4.6,false,'4,6 longueurs d\'onde','l\'onde se brouille : orbite interdite')+T(610,90,'n λ = 2π r','class="fm" font-size="34" fill="var(--ink)"')+small(610,122,'Un nombre entier de longueurs d\'onde')+small(610,142,'sur la circonférence : c\'est la règle')+small(610,162,'de Bohr, retrouvée sans postulat.');}
  return svg(W,Hh,"Ondes stationnaires sur une orbite",g);};
FIG['qa4-dg']=n=>{
  const W=n?360:900,Hh=n?430:330;let g='';const cx=n?180:260,cy=n?250:250;
  g+=`<rect x="${cx-90}" y="${cy}" width="180" height="34" fill="var(--ink3)"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${cx-80+i*20}" cy="${cy+10}" r="4" fill="var(--card)"/>`).join('')}`;
  g+=`<rect x="${cx-14}" y="${n?40:30}" width="28" height="50" fill="var(--ink)"/><path class="dr" d="M${cx} ${n?90:80} L${cx} ${cy-4}" stroke="var(--acc-ink)" stroke-width="3"/>`;
  const a=50*Math.PI/180;g+=`<path class="dr" style="animation-delay:.5s" d="M${cx} ${cy-4} L${f1(cx+Math.sin(a)*150)} ${f1(cy-4-Math.cos(a)*150)}" stroke="var(--acc2)" stroke-width="3"/><rect x="${f1(cx+Math.sin(a)*150-12)}" y="${f1(cy-4-Math.cos(a)*150-12)}" width="24" height="24" fill="var(--acc2)" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<path d="M${cx} ${cy-64} A 60 60 0 0 1 ${f1(cx+Math.sin(a)*60)} ${f1(cy-4-Math.cos(a)*60)}" fill="none" stroke="var(--ink)"/>`+T(cx+16,cy-70,'50°','font-size="14" font-weight="700" fill="var(--ink)"');
  for(let k=0;k<5;k++){const aa=-80+k*16;g+=`<path d="M${cx} ${cy-4} L${f1(cx+Math.sin(aa*Math.PI/180)*90)} ${f1(cy-4-Math.cos(aa*Math.PI/180)*90)}" stroke="var(--ink3)" stroke-width="1" opacity=".5" stroke-dasharray="3 4"/>`;}
  if(n){g+=small(cx+20,n?60:50,'canon à électrons, 54 eV')+small(cx-90,cy+56,'cristal de nickel')+small(cx+70,cy-130,'détecteur : un pic à 50°')+small(0,Hh-30,'λ mesurée ≈ λ = h/p prévue,')+small(0,Hh-10,'soit environ 0,17 nm.');}
  else{g+=lab(cx+24,50,'Canon à électrons')+small(cx+24,70,'énergie 54 eV')+lab(cx-90,cy+60,'Cristal de nickel')+small(cx-90,cy+80,'ses atomes forment un réseau régulier')+lab(cx+130,cy-160,'Détecteur')+small(cx+130,cy-140,'un pic très net à 50°')+T(560,130,'λ = h / p ≈ 0,17 nm','class="fm" font-size="32" fill="var(--acc-ink)"')+small(560,160,'La position du pic correspond à la longueur')+small(560,180,'d\'onde de de Broglie des électrons de 54 eV.')+small(560,200,'Davisson et Germer, Nature, avril 1927.');}
  return svg(W,Hh,"L'expérience de Davisson et Germer",g);};
FIG['qa4-scale']=n=>{
  const it=[[8.4e-34,'Balle de tennis à 50 km/h','calculé ici'],[5.3e-14,'Molécule de 2 000 atomes','Vienne, 2019 : 53 fm'],[1.8e-10,'Neutron « thermique »','diffraction des matériaux'],[1.23e-10,'Électron de 100 eV','≈ taille d\'un atome'],[5e-7,'Lumière verte','pour comparer']];
  const W=n?360:900;let g='',Hh;const lo=-34,hi=-6;
  if(!n){Hh=290;const X=v=>40+(Math.log10(v)-lo)/(hi-lo)*820,y0=200;g+=`<line class="dr" x1="40" y1="${y0}" x2="860" y2="${y0}" stroke="var(--ink)" stroke-width="2.5"/>`;
    [-34,-30,-25,-20,-15,-10,-6].forEach(e=>{g+=`<line x1="${f1(X(10**e))}" y1="${y0-6}" x2="${f1(X(10**e))}" y2="${y0+6}" stroke="var(--ink)"/>`+ax(f1(X(10**e)),y0+26,'10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])+' m','text-anchor="middle"');});
    g+=`<rect x="${f1(X(1e-15))}" y="${y0-12}" width="${f1(X(1e-14)-X(1e-15))}" height="24" fill="var(--acc2)" opacity=".25"/>`+ax(f1(X(3e-15)),y0+48,'taille d\'un noyau','text-anchor="middle"');
    const ord=[0,1,3,2,4];ord.forEach((idx,j)=>{const o=it[idx],x=X(o[0]),lx=[130,320,500,670,830][j];g+=`<g class="pop" style="animation-delay:${.2+j*.15}s"><circle cx="${f1(x)}" cy="${y0}" r="8" fill="${idx===3?'var(--acc)':'var(--ink)'}" stroke="var(--ink)" stroke-width="1.5"/><path d="M${f1(x)} ${y0-10} L${lx} ${y0-70}" stroke="var(--ink3)" stroke-dasharray="2 3" fill="none"/>${lab(lx,y0-112,o[1],'text-anchor="middle"')}${small(lx,y0-92,o[2],'text-anchor="middle"')}</g>`;});
    g+=small(40,Hh-4,'Longueur d\'onde λ = h / p, échelle logarithmique');}
  else{let y=22;Hh=it.length*60+30;it.forEach((o,i)=>{const e=Math.floor(Math.log10(o[0]));g+=`<g class="pop" style="animation-delay:${i*.12}s"><circle cx="10" cy="${y-5}" r="7" fill="${i===3?'var(--acc)':'var(--ink)'}"/>${lab(26,y,o[1])}${small(26,y+19,'λ ≈ 10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])+' m · '+o[2])}</g>`;y+=60;});g+=small(0,Hh-6,'λ = h / p');}
  return svg(W,Hh,"Longueurs d'onde de de Broglie d'objets variés",g);};
FIG['qa4-thomson']=n=>{
  const W=n?360:900,ph=n?210:240,Hh=n?ph*2+30:ph+20;let g='';
  const p1=(x,y,w)=>{let p=lab(x,y+18,'1897 · J. J. Thomson','')+small(x,y+38,'l\'électron est une particule : Nobel 1906');const cy=y+130;
    p+=`<rect x="${x+10}" y="${cy-20}" width="40" height="40" fill="var(--ink)"/><rect x="${x+w*.35}" y="${cy-50}" width="${w*.25}" height="10" fill="var(--acc2)"/><rect x="${x+w*.35}" y="${cy+40}" width="${w*.25}" height="10" fill="var(--ink3)"/>`;
    p+=`<path class="dr" d="M${x+50} ${cy} L${x+w*.35} ${cy} Q ${x+w*.6} ${cy} ${x+w-20} ${cy-50}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/><circle cx="${x+w-20}" cy="${cy-50}" r="6" fill="var(--acc-ink)"/>`;return p+small(x+w*.35,cy+70,'rayon dévié comme des corpuscules chargés');};
  const p2=(x,y,w)=>{let p=lab(x,y+18,'1927 · G. P. Thomson','fill="var(--acc-ink)"')+small(x,y+38,'son fils : l\'électron est aussi une onde, Nobel 1937');const cx=x+w*.62,cy=y+135;
    p+=`<path class="dr" d="M${x+10} ${cy} L${x+w*.3} ${cy}" stroke="var(--acc-ink)" stroke-width="3"/><rect x="${x+w*.3}" y="${cy-30}" width="6" height="60" fill="var(--ink3)"/>`;
    [16,38,58,76].forEach((rr,i)=>{p+=`<circle class="dr" style="animation-delay:${(.3+i*.15).toFixed(2)}s" cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="var(--acc-ink)" stroke-width="${3-i*.4}"/>`;});p+=`<circle cx="${cx}" cy="${cy}" r="5" fill="var(--ink)"/>`;return p+small(x+w*.3-10,cy+60,'feuille mince');};
  if(n){g+=p1(0,0,360)+p2(0,ph+20,360);}else{g+=p1(0,0,430)+p2(470,0,430);}
  return svg(W,Hh,"Le père et le fils Thomson",g);};

/* ---------- 3.1 ---------- */
FIG['qa7-eq']=n=>{
  const W=n?360:900,Hh=n?330:250;let g='';const parts=n?[[30,'iħ ∂ψ/∂t'],[160,'='],[200,'Ĥ ψ']]:[[150,'iħ ∂ψ/∂t'],[430,'='],[500,'Ĥ ψ']];
  const fs=n?40:64,y=n?110:120;parts.forEach(p=>{g+=T(p[0],y,p[1],`class="fm" font-size="${fs}" fill="var(--ink)"`);});
  const note=(x1,x2,yy,t1,t2,col)=>`<path d="M${x1} ${y+16} L${x1} ${yy-18} M${x2} ${y+16} L${x2} ${yy-18} M${x1} ${yy-18} L${x2} ${yy-18}" fill="none" stroke="${col}" stroke-width="2"/>`+lab((x1+x2)/2,yy,t1,`text-anchor="middle" fill="${col}"`)+small((x1+x2)/2,yy+20,t2,'text-anchor="middle"');
  if(n){g+=note(30,150,y+70,'Comment ψ change','dans le temps','var(--acc-ink)')+note(200,300,y+140,'Ce que vaut l\'énergie','l\'hamiltonien agit sur ψ','var(--acc2-ink)')+small(0,26,'L\'équation de Schrödinger (1926)');}
  else{g+=note(150,400,y+76,'Comment ψ change dans le temps','i : nombre imaginaire ; ħ : constante de Planck réduite','var(--acc-ink)')+note(500,620,y+76,'L\'énergie du système','l\'hamiltonien Ĥ agit sur ψ','var(--acc2-ink)')+small(150,30,'L\'équation de Schrödinger (1926) : déterministe, linéaire, elle décrit une onde dans l\'espace des configurations');}
  return svg(W,Hh,"Anatomie de l'équation de Schrödinger",g);};
FIG['qa7-born']=n=>{
  const W=n?360:900,Hh=n?520:260;let g='';const r=R(31);const cols=n?1:3,pw=n?360:280,ph=n?150:170;
  const P=(i,x,y)=>{const bx=x+10,by=y+ph-20,bw=pw-30;let p='';p+=`<line x1="${bx}" y1="${by}" x2="${bx+bw}" y2="${by}" stroke="var(--ink)"/>`;
    const f=u=>Math.exp(-u*u*1.6)*Math.cos(u*5),X=u=>bx+bw/2+u*bw/5;
    if(i===0){let d='';for(let u=-2.5;u<=2.5;u+=.02)d+=(d?' L':'M')+f1(X(u))+' '+f1(by-50-f(u)*45);p+=`<line x1="${bx}" y1="${by-50}" x2="${bx+bw}" y2="${by-50}" stroke="var(--line)"/><path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/>`;}
    else if(i===1){let d='';for(let u=-2.5;u<=2.5;u+=.02)d+=(d?' L':'M')+f1(X(u))+' '+f1(by-f(u)**2*100);p+=`<path class="dr" d="${d} L${bx+bw} ${by} L${bx} ${by} Z" fill="var(--acc)" fill-opacity=".35" stroke="var(--acc-ink)" stroke-width="3"/>`;}
    else{for(let k=0;k<260;k++){let u;do{u=(r()-.5)*5;}while(r()>f(u)**2);p+=`<circle cx="${f1(X(u))}" cy="${f1(by-6-r()*100)}" r="2" fill="var(--ink)" opacity=".8"/>`;}}
    return p;};
  const L=[['Amplitude ψ','une onde, avec des signes + et −'],['Probabilité |ψ|²','on élève au carré : toujours positive'],['Détections','chaque mesure donne un point au hasard']];
  L.forEach((l,i)=>{const x=n?0:i*(pw+30),y=n?i*(ph+20):0;g+=`<g class="pop" style="animation-delay:${i*.25}s">${lab(x+10,y+18,l[0],i===1?'fill="var(--acc-ink)"':'')}${small(x+10,y+38,l[1])}${P(i,x,y+10)}</g>`;if(!n&&i<2)g+=T(x+pw+4,y+ph/2+20,'→','font-size="30" fill="var(--ink3)"');});
  return svg(W,Hh+(n?0:10),"De la fonction d'onde aux détections",g);};
FIG['qa7-orb']=n=>{
  const L=[['1s','sphère',0],['2p','haltère',1],['3d','trèfle',2],['2s','sphère à nœud',3]];const per=n?2:4,cw=n?180:225,ch=n?200:220,W=per*cw,Hh=Math.ceil(4/per)*ch;let g='';const r=R(77);
  L.forEach((o,i)=>{const x=(i%per)*cw,y=Math.floor(i/per)*ch,cx=x+cw/2,cy=y+85;let p='';
    for(let k=0;k<700;k++){let px,py,ok=false,tries=0;while(!ok&&tries<40){tries++;const a=r()*6.283,rad=r()*72;px=Math.cos(a)*rad;py=Math.sin(a)*rad;const rr=rad/72;let w;
      if(o[2]===0)w=Math.exp(-rr*5);else if(o[2]===1)w=(Math.cos(a)**2)*rr*Math.exp(-rr*3.2)*3;else if(o[2]===2)w=(Math.cos(2*a)**2)*rr*rr*Math.exp(-rr*3)*5;else w=Math.abs((1-rr*3.2))*Math.exp(-rr*2.6);ok=r()<w;}
      if(ok)p+=`<circle cx="${f1(cx+px)}" cy="${f1(cy+py)}" r="1.3" fill="var(--acc-ink)" opacity=".7"/>`;}
    g+=`<g class="pop" style="animation-delay:${i*.15}s">${p}<circle cx="${cx}" cy="${cy}" r="3" fill="var(--acc2)"/>${T(cx,y+ch-40,o[0],'class="tt" font-size="26" text-anchor="middle" fill="var(--ink)"')}${small(cx,y+ch-18,o[1],'text-anchor="middle"')}</g>`;});
  return svg(W,Hh,"Formes des orbitales de l'hydrogène",g);};
FIG['qa7-config']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';
  const left=(x,y,w)=>{let p=lab(x,y+18,'Dans notre espace')+small(x,y+38,'deux particules sur une ligne');p+=`<line x1="${x+10}" y1="${y+100}" x2="${x+w-10}" y2="${y+100}" stroke="var(--ink)" stroke-width="2"/><circle cx="${x+w*.3}" cy="${y+100}" r="9" fill="var(--acc-ink)"/><circle cx="${x+w*.7}" cy="${y+100}" r="9" fill="var(--acc2)"/>`+T(x+w*.3,y+130,'x₁','font-size="15" text-anchor="middle" fill="var(--ink)"')+T(x+w*.7,y+130,'x₂','font-size="15" text-anchor="middle" fill="var(--ink)"');return p;};
  const right=(x,y,w)=>{let p=lab(x,y+18,'Où vit ψ(x₁, x₂)','fill="var(--acc-ink)"')+small(x,y+38,'un plan : une dimension par particule');const ox=x+30,oy=y+230,s=Math.min(w-60,180);
    p+=`<line x1="${ox}" y1="${oy}" x2="${ox+s}" y2="${oy}" stroke="var(--ink)" stroke-width="2"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy-s}" stroke="var(--ink)" stroke-width="2"/>`+T(ox+s,oy+18,'x₁','font-size="14" fill="var(--ink)"')+T(ox-20,oy-s,'x₂','font-size="14" fill="var(--ink)"');
    for(let k=1;k<5;k++)p+=`<ellipse cx="${ox+s*.35}" cy="${oy-s*.65}" rx="${k*14}" ry="${k*9}" fill="var(--acc)" fill-opacity="${(.32-k*.06).toFixed(2)}" stroke="var(--acc-ink)" stroke-width="1"/>`;
    p+=`<circle cx="${ox+s*.35}" cy="${oy-s*.65}" r="4" fill="var(--ink)"/>`;return p;};
  if(n){g+=left(0,0,360)+right(0,160,360);}else{g+=left(0,0,380)+right(470,0,430)+small(0,Hh-30,'Avec N particules, ψ vit dans un espace à 3N dimensions.')+small(0,Hh-10,'C\'est un argument fort contre l\'idée d\'une onde de matière étalée dans notre espace.');}
  return svg(W,Hh,"La fonction d'onde vit dans l'espace des configurations",g);};

/* ---------- 3.2 ---------- */
FIG['qa8-setup']=n=>{
  const W=n?360:900,Hh=n?400:300;let g='';const y0=n?110:140;
  const ox=n?20:40,mx=n?130:330,px=n?300:760;
  g+=`<rect x="${ox}" y="${y0-26}" width="50" height="52" rx="6" fill="var(--acc2)"/>`+small(ox,y0+50,'four à argent');
  g+=`<path class="dr" d="M${ox+50} ${y0} L${mx} ${y0}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="4 5"/>`;
  g+=`<path d="M${mx} ${y0-80} L${mx+90} ${y0-80} L${mx+70} ${y0-14} L${mx+20} ${y0-14} Z" fill="var(--ink3)"/><path d="M${mx} ${y0+80} L${mx+90} ${y0+80} L${mx+60} ${y0+16} L${mx+30} ${y0+16} Z" fill="var(--ink3)"/>`+T(mx+45,y0-90,'N','font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(mx+45,y0+100,'S','font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  [-1,1].forEach((s,i)=>{g+=`<path class="dr" style="animation-delay:${.3+i*.1}s" d="M${mx} ${y0} Q ${mx+150} ${y0} ${px} ${y0+s*(n?40:60)}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/>`;});
  g+=`<rect x="${px}" y="${y0-110}" width="12" height="220" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`;
  g+=`<rect x="${px+20}" y="${y0-80}" width="16" height="160" fill="var(--ink3)" opacity=".3"/><ellipse class="pop" style="animation-delay:.9s" cx="${px+28}" cy="${y0-(n?40:60)}" rx="8" ry="16" fill="var(--acc-ink)"/><ellipse class="pop" style="animation-delay:1s" cx="${px+28}" cy="${y0+(n?40:60)}" rx="8" ry="16" fill="var(--acc-ink)"/>`;
  if(n){g+=small(0,Hh-60,'Gris : la bande continue attendue')+small(0,Hh-40,'classiquement. Turquoise : les deux')+small(0,Hh-20,'taches observées en 1922.');}
  else{g+=lab(mx-20,y0+140,'Aimant à champ inhomogène')+lab(px-160,y0-130,'Plaque de détection')+small(px-150,y0+150,'gris : attendu classiquement')+small(px-150,y0+170,'turquoise : observé en 1922');}
  return svg(W,Hh,"L'expérience de Stern et Gerlach",g);};
FIG['qa8-chain']=n=>{
  const W=n?360:900,Hh=n?470:240;let g='';
  const box=(x,y,axis,lbl)=>`<rect x="${x}" y="${y}" width="${n?90:110}" height="64" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`+T(x+(n?45:55),y+40,'SG '+axis,'class="tt" font-size="22" text-anchor="middle" fill="var(--ink)"')+small(x+(n?45:55),y+82,lbl,'text-anchor="middle"');
  if(!n){const y=70;g+=box(40,y,'z','mesure verticale')+box(340,y,'x','mesure horizontale')+box(640,y,'z','vertical, à nouveau');
    g+=`<path class="dr" d="M150 ${y+20} L340 ${y+20}" stroke="var(--acc-ink)" stroke-width="3"/>`+lab(170,y+12,'haut 50 %','fill="var(--acc-ink)"')+`<path d="M150 ${y+48} L230 ${y+80}" stroke="var(--ink3)" stroke-width="2"/>`+small(170,y+106,'bas 50 % : bloqué');
    g+=`<path class="dr" style="animation-delay:.3s" d="M450 ${y+20} L640 ${y+20}" stroke="var(--acc-ink)" stroke-width="3"/>`+lab(470,y+12,'droite 50 %','fill="var(--acc-ink)"')+`<path d="M450 ${y+48} L530 ${y+80}" stroke="var(--ink3)" stroke-width="2"/>`+small(470,y+106,'gauche 50 % : bloqué');
    g+=`<path class="dr" style="animation-delay:.6s" d="M750 ${y+20} L870 ${y-10}" stroke="var(--acc2)" stroke-width="3"/><path class="dr" style="animation-delay:.6s" d="M750 ${y+44} L870 ${y+74}" stroke="var(--acc2)" stroke-width="3"/>`+lab(780,y-16,'haut 50 %','fill="var(--acc2-ink)"')+lab(780,y+100,'bas 50 %','fill="var(--acc2-ink)"');
    g+=small(40,Hh-10,'La mesure selon x efface l\'information sur z : on retrouve « bas » alors qu\'on avait éliminé tous les « bas ».');}
  else{[['z','haut 50 % retenu'],['x','droite 50 % retenu'],['z','haut 50 % · bas 50 %']].forEach((b,i)=>{const y=10+i*140;g+=box(20,y,b[0],'')+lab(130,y+30,b[1],i===2?'fill="var(--acc2-ink)"':'fill="var(--acc-ink)"');if(i<2)g+=`<path d="M65 ${y+64} L65 ${y+140}" stroke="var(--acc-ink)" stroke-width="3"/>`;});g+=small(0,Hh-30,'Le « bas » réapparaît : mesurer selon x')+small(0,Hh-10,'a effacé l\'information sur z.');}
  return svg(W,Hh,"Mesures successives de Stern-Gerlach",g);};
FIG['qa8-rot']=n=>{
  const W=n?360:900,Hh=n?420:260;let g='';const steps=[[0,'0°','+ψ'],[180,'180°',''],[360,'360°','−ψ'],[540,'540°',''],[720,'720°','+ψ']];
  const per=n?3:5,cw=n?120:176;steps.forEach((s,i)=>{const x=(i%per)*cw+cw/2,y=(n?Math.floor(i/per)*170:0)+80;const a=s[0]*Math.PI/180;
    g+=`<g class="pop" style="animation-delay:${i*.15}s"><circle cx="${x}" cy="${y}" r="44" fill="none" stroke="var(--line)" stroke-width="2"/><path d="M${x} ${y} L${f1(x+Math.sin(a)*44)} ${f1(y-Math.cos(a)*44)}" stroke="var(--ink)" stroke-width="3"/><circle cx="${f1(x+Math.sin(a/2)*44)}" cy="${f1(y-Math.cos(a/2)*44)}" r="8" fill="${i===2?'var(--acc2)':i===4?'var(--acc)':'var(--acc-ink)'}"/>${T(x,y+72,s[1],'class="tt" font-size="22" text-anchor="middle" fill="var(--ink)"')}${T(x,y+94,s[2],'font-size="15" font-weight="700" text-anchor="middle" fill="var(--ink2)"')}</g>`;});
  g+=small(0,Hh-10,n?'Trait : l\'objet tourne. Point : la phase de ψ, deux fois plus lente.':'Le trait noir montre la rotation de l\'objet ; le point coloré, la phase de la fonction d\'onde, qui tourne deux fois moins vite. À 360°, ψ a changé de signe.');
  return svg(W,Hh,"Rotation d'un spin un demi",g);};
FIG['qa8-pauli']=n=>{
  const at=[['H',1],['He',2],['Li',3],['C',6],['Ne',10]];const W=n?360:900,Hh=n?420:280;let g='';const per=n?3:5,cw=n?120:176;
  at.forEach((a,i)=>{const x=(i%per)*cw+cw/2,y=(n?Math.floor(i/per)*200:0)+30;let e=a[1];const lv=[[0,'1s'],[1,'2s'],[2,'2p'],[2,'2p'],[2,'2p']];const slots=[[0,0],[1,0],[2,-1],[2,0],[2,1]];
    let p=T(x,y+10,a[0],'class="tt" font-size="30" text-anchor="middle" fill="var(--ink)"');
    const box=(bx,by,k)=>{let q=`<rect x="${bx-18}" y="${by-16}" width="36" height="32" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`;if(k>0)q+=`<path d="M${bx-7} ${by+10} L${bx-7} ${by-10} M${bx-11} ${by-5} L${bx-7} ${by-11} L${bx-3} ${by-5}" stroke="var(--acc-ink)" stroke-width="2.4" fill="none"/>`;if(k>1)q+=`<path d="M${bx+7} ${by-10} L${bx+7} ${by+10} M${bx+3} ${by+5} L${bx+7} ${by+11} L${bx+11} ${by+5}" stroke="var(--acc2)" stroke-width="2.4" fill="none"/>`;return q;};
    const fill=[Math.min(2,e)];e-=fill[0];const s2=Math.min(2,Math.max(0,e));e-=s2;const p2=[0,0,0];for(let k=0;k<e;k++)p2[k%3]++;
    p+=box(x,y+150,fill[0])+T(x-30,y+155,'1s','font-size="12" text-anchor="end" fill="var(--ink3)"');if(a[1]>2){p+=box(x,y+105,s2)+T(x-30,y+110,'2s','font-size="12" text-anchor="end" fill="var(--ink3)"');}
    if(a[1]>4){[-40,0,40].forEach((dx,k)=>{p+=box(x+dx,y+60,p2[k]);});}
    g+=`<g class="pop" style="animation-delay:${i*.15}s">${p}</g>`;});
  g+=small(0,Hh-10,n?'Au plus deux électrons par case, de spins opposés.':'Au plus deux électrons par case, de spins opposés (Pauli, 1925) : le remplissage des couches dessine le tableau périodique.');
  return svg(W,Hh,"Principe d'exclusion et remplissage des couches",g);};

/* ---------- 3.3 ---------- */
FIG['qa9-barrier']=n=>{
  const W=n?360:900,ph=n?190:180,Hh=n?ph*2+40:ph*2+30;let g='';const x0=10,x1=W-10,bx=x0+(x1-x0)*.48,bw=(x1-x0)*.1;
  const row=(y,title,sub,mode)=>{let p=lab(0,y+18,title,mode==='q'?'fill="var(--acc-ink)"':'')+small(0,y+38,sub);const base=y+ph-20;
    p+=`<rect x="${bx}" y="${base-110}" width="${bw}" height="110" fill="var(--ink3)" opacity=".25" stroke="var(--ink3)"/><line x1="${x0}" y1="${base}" x2="${x1}" y2="${base}" stroke="var(--ink)"/>`+T(bx+bw/2,base-116,'barrière','font-size="12" text-anchor="middle" fill="var(--ink3)"');
    if(mode==='c'){p+=`<path class="dr" d="M${x0+20} ${base-50} L${bx-30} ${base-50} Q ${bx-6} ${base-50} ${bx-30} ${base-40} L${x0+60} ${base-30}" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="${bx-30}" cy="${base-50}" r="9" fill="var(--ink)"/>`+T(bx+bw+20,base-40,'rien ne passe','font-size="13" fill="var(--ink3)"');}
    else{let d='';const k=n?.12:.08;for(let x=x0;x<=x1;x+=2){let a;if(x<bx)a=44;else if(x<bx+bw)a=44*Math.exp(-(x-bx)/(bw/2.6));else a=44*Math.exp(-2.6);d+=(d?' L':'M')+x+' '+f1(base-55-Math.sin(x*k)*a);}p+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/>`+T(bx+bw+20,base-80,'une petite onde ressort','font-size="13" font-weight="600" fill="var(--acc-ink)"');}
    return p;};
  g+=row(0,'Bille classique','elle rebondit','c')+row(ph+20,'Onde quantique','elle décroît dans la barrière, puis ressort, atténuée','q');
  return svg(W,Hh,"Barrière : classique contre quantique",g);};
FIG['qa9-alpha']=n=>{
  const W=n?360:900,Hh=n?340:300;let g='';const x0=n?14:40,x1=W-(n?10:30),yb=Hh-70,cx=x0+(n?90:200),rN=n?40:70,top=70;
  const V=x=>{const d=Math.abs(x-cx);if(d<rN)return yb;return Math.min(yb,top+(yb-top)*(1-rN/d)*0+ (yb-top)*0)+0;};
  let d='';for(let x=x0;x<=x1;x+=2){const dd=Math.abs(x-cx);const y=dd<rN?yb:yb-(yb-top)*rN/dd;d+=(d?' L':'M')+x+' '+f1(y);}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  const E=yb-(yb-top)*.42;const xin=cx+rN,xout=cx+rN/.42;
  g+=`<rect x="${f1(xin)}" y="${f1(top)}" width="${f1(xout-xin)}" height="${f1(E-top)}" fill="var(--acc2)" opacity=".12"/>`;
  g+=`<line x1="${x0}" y1="${f1(E)}" x2="${x1}" y2="${f1(E)}" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="6 5"/>`+T(x1,f1(E)-10,n?'énergie de l\'alpha':'énergie de la particule alpha','font-size="12.5" text-anchor="end" fill="var(--acc2-ink)"');
  g+=`<circle cx="${cx}" cy="${f1(E)}" r="10" fill="var(--acc2)"/><path class="dr" style="animation-delay:.6s" d="M${cx+14} ${f1(E)} L${f1(Math.min(x1-40,xout+(n?50:120)))} ${f1(E)}" stroke="var(--acc2)" stroke-width="3"/><circle class="pop" style="animation-delay:1.2s" cx="${f1(Math.min(x1-30,xout+(n?60:130)))}" cy="${f1(E)}" r="10" fill="var(--acc2)"/>`;
  g+=T(cx,yb+22,'noyau','font-size="13" text-anchor="middle" fill="var(--ink3)"')+T(f1((xin+xout)/2),top-10,n?'zone interdite':'zone classiquement interdite','font-size="13" text-anchor="middle" fill="var(--acc2-ink)"');
  g+=small(x0,Hh-14,n?'Gamow ; Gurney et Condon, 1928':'Gamow ; Gurney et Condon (1928) : l\'alpha traverse une barrière plus haute que son énergie');
  return svg(W,Hh,"Radioactivité alpha par effet tunnel",g);};
FIG['qa9-stm']=n=>{
  const W=n?360:900,Hh=n?380:280;let g='';const sy=n?250:220,tx=n?180:300;
  for(let i=0;i<(n?9:13);i++){const x=(n?20:40)+i*(n?40:40);g+=`<circle cx="${x}" cy="${sy}" r="17" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="1.5"/>`;}
  g+=`<path d="M${tx-40} 20 L${tx+40} 20 L${tx+4} ${sy-40} L${tx-4} ${sy-40} Z" fill="var(--ink3)"/><circle cx="${tx}" cy="${sy-38}" r="4" fill="var(--ink)"/>`;
  for(let k=0;k<6;k++)g+=`<path class="dr" style="animation-delay:${(k*.1).toFixed(2)}s" d="M${tx-6+k*2.4} ${sy-34} L${tx-6+k*2.4} ${sy-18}" stroke="var(--acc2)" stroke-width="2"/>`;
  let d='';for(let x=(n?10:30);x<=(n?350:540);x+=2){const ph=((x-(n?20:40))/40)*2*Math.PI;d+=(d?' L':'M')+x+' '+f1(sy-60-6*Math.cos(ph));}g+=`<path class="dr" style="animation-delay:.4s" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 4"/>`;
  if(n){g+=small(0,Hh-50,'Une pointe balaie la surface à moins')+small(0,Hh-30,'d\'un nanomètre : le courant tunnel')+small(0,Hh-10,'change fortement à chaque atome.');}
  else{g+=lab(600,60,'Pointe métallique')+small(600,80,'finie par un seul atome')+lab(600,130,'Courant tunnel','fill="var(--acc2-ink)"')+small(600,150,'il chute d\'environ un facteur 10')+small(600,170,'quand la distance augmente d\'un dixième de nm')+lab(600,220,'Surface : les atomes','fill="var(--acc-ink)"')+small(600,240,'le pointillé suit leur relief');}
  return svg(W,Hh,"Microscope à effet tunnel",g);};
FIG['qa9-uses']=n=>{
  const it=[['1928','Radioactivité alpha','Gamow ; Gurney et Condon'],['1929','Fusion dans les étoiles','Atkinson et Houtermans'],['1957','Diode tunnel','Esaki, Nobel 1973'],['1981','Microscope à effet tunnel','Binnig et Rohrer, Nobel 1986'],['1985','Tunnel macroscopique','Clarke, Devoret, Martinis, Nobel 2025'],['Auj.','Mémoires flash et qubits','téléphones, clés USB, ordinateurs quantiques']];
  const W=n?360:900;let g='',Hh;
  if(!n){Hh=250;const xs=it.map((_,i)=>60+i*156);g+=`<line class="dr" x1="40" y1="110" x2="880" y2="110" stroke="var(--ink)" stroke-width="2.5"/>`;it.forEach((o,i)=>{const up=i%2===0;g+=`<g class="pop" style="animation-delay:${i*.12}s"><circle cx="${xs[i]}" cy="110" r="9" fill="${i===4?'var(--acc)':'var(--card)'}" stroke="var(--ink)" stroke-width="2.5"/>${T(xs[i],up?80:150,o[0],'class="tt" font-size="24" text-anchor="middle" fill="var(--ink)"')}${T(xs[i],up?40:180,esc(o[1]),'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')}${T(xs[i],up?58:198,esc(o[2]),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"')}</g>`;});}
  else{let y=24;Hh=it.length*58+10;it.forEach((o,i)=>{g+=`<g class="pop" style="animation-delay:${i*.1}s"><circle cx="10" cy="${y-5}" r="7" fill="${i===4?'var(--acc)':'var(--ink)'}"/>${T(26,y,o[0]+' · '+esc(o[1]),'font-size="14" font-weight="700" fill="var(--ink)"')}${small(26,y+19,o[2])}</g>`;y+=58;});}
  return svg(W,Hh,"Applications de l'effet tunnel",g);};

Object.assign(META,{
 'qa4-standing':{k:'Mécanisme',t:"L'onde qui se referme",c:"Une orbite n'est permise que si l'onde de l'électron s'y referme sur elle-même, avec un nombre entier de longueurs d'onde. Sinon, elle interfère avec elle-même et s'annule.",s:"De Broglie (1924)"},
 'qa4-dg':{k:'Expérience',t:'Des électrons diffractés par un cristal',c:"Un faisceau d'électrons de 54 eV frappe un cristal de nickel. Au lieu de se disperser dans toutes les directions, les électrons repartent préférentiellement à 50°, comme une onde réfléchie par les plans d'atomes.",s:"Davisson et Germer, Nature 119, 558 (1927)"},
 'qa4-scale':{k:'Échelle',t:"De la balle à l'électron",c:"Longueur d'onde de de Broglie d'objets de masses très différentes. Celle d'une balle de tennis est des milliards de milliards de fois plus petite qu'un noyau : aucun dispositif ne peut la révéler.",s:"Calcul de la plateforme ; Fein et al., Nature Physics (2019) pour les molécules"},
 'qa4-thomson':{k:'Histoire',t:'Le père, le fils et les deux faces',c:"J. J. Thomson dévie des rayons cathodiques avec des champs : l'électron est une particule chargée. Trente ans plus tard, son fils obtient des anneaux de diffraction : il est aussi une onde.",s:"Nobel 1906 et 1937"},
 'qa7-eq':{k:'Anatomie',t:"L'équation de Schrödinger",c:"À gauche, la façon dont la fonction d'onde change dans le temps ; à droite, l'opérateur d'énergie qui commande ce changement. L'équation est déterministe : le hasard n'intervient qu'à la mesure.",s:"E. Schrödinger, Annalen der Physik (1926)"},
 'qa7-born':{k:'Mécanisme',t:'De l\'onde aux points',c:"L'amplitude ψ a des parties positives et négatives ; son carré donne une densité de probabilité ; chaque mesure tire un point selon cette densité, et l'accumulation des points reconstitue |ψ|².",s:"Règle de Born (1926)"},
 'qa7-orb':{k:'Formes',t:"Les nuages de l'hydrogène",c:"Répartition des positions de détection de l'électron pour quatre orbitales. Ces formes déterminent la géométrie des molécules et l'organisation du tableau périodique.",s:"Solutions de l'équation de Schrödinger ; points tirés selon |ψ|², schéma simplifié en deux dimensions"},
 'qa7-config':{k:'Mécanisme',t:'Une onde dans un espace abstrait',c:"Pour deux particules sur une ligne, ψ n'est pas deux ondes dans notre espace : c'est une seule fonction de deux variables, qui vit dans un plan. Pour N particules en trois dimensions, il faut 3N dimensions.",s:"Formalisme de Schrödinger"},
 'qa8-setup':{k:'Expérience',t:'Deux taches au lieu d\'une bande',c:"Un jet d'atomes d'argent traverse un aimant au champ inhomogène. La physique classique prévoit une bande continue ; la plaque montre deux taches.",s:"Stern et Gerlach, Francfort, 1922"},
 'qa8-chain':{k:'Mécanisme',t:"Mesurer efface",c:"Trois appareils à la suite. Après avoir gardé les atomes « haut » puis « droite », on retrouve des atomes « bas » : la mesure horizontale a effacé l'information verticale.",s:"Expérience de pensée classique des cours de mécanique quantique (Feynman, Sakurai)"},
 'qa8-rot':{k:'Étrangeté',t:"Il faut deux tours",c:"Pour une particule de spin ½, une rotation complète de 360° change le signe de la fonction d'onde. Il faut 720° pour revenir exactement à l'état de départ, ce que des interférences de neutrons ont vérifié.",s:"Rauch et al. ; Werner et al. (1975)"},
 'qa8-pauli':{k:'Conséquence',t:'Le spin organise la matière',c:"Chaque case accepte au plus deux électrons, de spins opposés. Le remplissage successif des couches explique les propriétés chimiques des éléments.",s:"Principe d'exclusion de Pauli (1925)"},
 'qa9-barrier':{k:'Mécanisme',t:'Rebondir ou traverser',c:"Une bille sans assez d'énergie rebondit sur la barrière. L'onde quantique pénètre dans la barrière en décroissant, et une partie ressort de l'autre côté.",s:"Équation de Schrödinger, barrière rectangulaire"},
 'qa9-alpha':{k:'Application',t:"Comment la particule alpha s'échappe",c:"La particule alpha est retenue dans le noyau par une barrière électrique plus haute que son énergie. Elle finit par la traverser par effet tunnel : c'est la radioactivité alpha.",s:"Gamow ; Gurney et Condon (1928) ; profil schématique"},
 'qa9-stm':{k:'Instrument',t:'Voir les atomes',c:"Une pointe très fine balaie la surface sans la toucher. Le courant tunnel entre pointe et surface varie si vite avec la distance qu'il révèle chaque atome.",s:"Binnig et Rohrer, IBM Zurich (1981)"},
 'qa9-uses':{k:'Frise',t:"Un siècle d'effet tunnel",c:"De la radioactivité aux qubits, l'effet tunnel est passé d'une curiosité théorique à un ingrédient de la technologie quotidienne.",s:"Prix Nobel 1973, 1986 et 2025"}
});
})();

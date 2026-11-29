/* Module 3 · Espace, temps, gravitation : couverture, scènes et infographies. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const R=seed=>{let s=seed>>>0||1;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};
const arrow=(x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,S=5,bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L;return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w||1.8}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx-Math.sin(a)*S)} ${f1(by+Math.cos(a)*S)} L${f1(bx+Math.sin(a)*S)} ${f1(by-Math.cos(a)*S)}Z" fill="${col}"/>`;};

/* ---------- couverture : une grille d'espace-temps creusée par une masse ---------- */
SC.covers.relat=(narrow)=>{
  const r=R(H('relatcov')),W=1200,Hh=760,cx=narrow?600:900,cy=narrow?300:330;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<110;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh*.7)}" r="${f1(.5+r()*1.3)}" fill="#fff" opacity="${f1(.2+r()*.5)}"/>`;
  const well=(x,z)=>{const d=Math.hypot(x-cx,(z-cy)*2.2);return 150*Math.exp(-(d*d)/36000);};
  for(let k=0;k<14;k++){let d='';const z=cy-210+k*32;for(let x=cx-480;x<=cx+480;x+=12){const y=z+well(x,z);d+=(x===cx-480?'M':' L')+f1(x)+' '+f1(y);}g+=`<path class="dr" style="animation-delay:${(k*.04).toFixed(2)}s" d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.2" opacity="${f1(.25+.04*k)}"/>`;}
  for(let k=0;k<17;k++){let d='';const x=cx-480+k*60;for(let z=cy-210;z<=cy+210;z+=8){const y=z+well(x,z);d+=(z===cy-210?'M':' L')+f1(x)+' '+f1(y);}g+=`<path class="dr" style="animation-delay:${(.3+k*.03).toFixed(2)}s" d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.2" opacity=".35"/>`;}
  g+=`<circle class="pop" cx="${cx}" cy="${cy+118}" r="38" fill="#FFE08A"/><circle cx="${cx}" cy="${cy+118}" r="60" fill="#FFE08A" opacity=".15"/>`;
  let d='';for(let t=0;t<=6.3;t+=.05){d+=(t?' L':'M')+f1(cx+Math.cos(t)*230)+' '+f1(cy+70+Math.sin(t)*62);}g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 7" opacity=".6"/><circle class="pop" cx="${cx+230}" cy="${cy+70}" r="10" fill="var(--acc2)"/>`;
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;};

/* ---------- 1.1 Le mouvement est-il relatif ? ---------- */
SC.scenes.rg1=(r,W,Hh)=>{let g='';
  g+=`<path class="dr" d="M620 300 L1100 300 L1040 350 L680 350 Z" fill="none" stroke="var(--acc)" stroke-width="2"/><line x1="860" y1="300" x2="860" y2="110" stroke="var(--acc)" stroke-width="2"/><path d="M864 120 L960 220 L864 220Z" fill="var(--acc)" opacity=".25"/>`;
  for(let i=0;i<6;i++)g+=`<circle class="pop" style="animation-delay:${(.2+i*.1).toFixed(1)}s" cx="852" cy="${130+i*28}" r="5" fill="#fff" opacity="${f1(1-i*.12)}"/>`;
  let d='';for(let x=560;x<=1160;x+=10)d+=(x===560?'M':' L')+x+' '+f1(360+Math.sin(x/30)*6);g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" opacity=".5"/>`;return g;};

FIG['rg1-ship']=n=>{
  const W=n?360:900,Hh=n?470:320;let g='';
  const x0=n?20:30,y0=40,w=n?320:420,h=n?230:240;
  g+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<path d="M${x0} ${y0+h} Q ${x0+w/2} ${y0+h+30} ${x0+w} ${y0+h}" fill="none" stroke="var(--ink3)"/>`;
  const bx=x0+w*.62,by=y0+h-60;g+=`<rect x="${bx-40}" y="${by}" width="80" height="50" rx="12" fill="#7FB2FF" opacity=".35" stroke="var(--ink)"/>`;
  [[bx-18,by+26,1],[bx+14,by+34,-1]].forEach(([x,y,s])=>{g+=`<path d="M${x-8*s} ${y} q ${6*s} -6 ${14*s} 0 q ${-8*s} 6 ${-14*s} 0 l ${-5*s} -4 l 0 8z" fill="var(--acc-ink)"/>`;});
  const dx=x0+w*.22;g+=`<path d="M${dx-10} ${y0+16} l20 0 l-4 30 l-12 0z" fill="none" stroke="var(--ink)"/>`;for(let k=0;k<4;k++)g+=`<circle cx="${dx}" cy="${y0+62+k*34}" r="3" fill="#7FB2FF"/>`;g+=`<rect x="${dx-26}" y="${y0+h-28}" width="52" height="16" fill="none" stroke="var(--ink)"/>`;
  const rnd=R(H('papillons'));for(let k=0;k<7;k++){const x=x0+40+rnd()*(w-80),y=y0+30+rnd()*(h-120),a=rnd()*6.28;g+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a*57)})"><ellipse cx="-4" cy="0" rx="4" ry="6" fill="var(--acc2)" opacity=".8"/><ellipse cx="4" cy="0" rx="4" ry="6" fill="var(--acc2)" opacity=".8"/></g>`;g+=arrow(x+6,y,x+6+Math.cos(a)*16,y+Math.sin(a)*16,'var(--ink3)',1);}
  g+=arrow(x0+w-30,y0-14,x0+w+(n?0:30),y0-14,'var(--acc-ink)',2)+T(x0+w-40,y0-20,'navire en mouvement uniforme','font-size="12" text-anchor="end" fill="var(--acc-ink)"');
  if(!n)g+=lab(490,60,'La cabine de Galilée, 1632')+small(490,84,'Papillons, poissons, gouttes : tout se passe')+small(490,102,'exactement comme si le navire était à quai.')+small(490,138,'Les gouttes tombent droit dans le vase,')+small(490,156,'les papillons ne s\'entassent pas vers')+small(490,174,'l\'arrière, les poissons nagent aussi')+small(490,192,'facilement dans tous les sens.')+small(490,228,'Aucune expérience intérieure ne révèle')+small(490,246,'un mouvement uniforme.');
  else g+=lab(0,Hh-104,'La cabine de Galilée, 1632')+small(0,Hh-80,'Gouttes, papillons, poissons : tout se')+small(0,Hh-62,'passe comme si le navire était à quai.')+small(0,Hh-36,'Aucune expérience intérieure ne révèle')+small(0,Hh-18,'un mouvement uniforme.');
  return svg(W,Hh,"La cabine du navire de Galilée : aucune expérience intérieure ne révèle le mouvement",g);};

FIG['rg1-mast']=n=>{
  const W=n?360:900,Hh=n?580:330;let g='';
  const panel=(ox,oy,title,moving)=>{let s=T(ox,oy,title,'font-size="13.5" font-weight="700" fill="var(--ink)"');const bw=n?300:340,base=oy+190;
    const sh=moving?(n?150:180):0;
    if(moving){s+=`<path d="M${ox} ${base} L${ox+bw*.55} ${base} L${ox+bw*.5} ${base+18} L${ox+5} ${base+18}Z" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/><line x1="${ox+bw*.27}" y1="${base}" x2="${ox+bw*.27}" y2="${oy+30}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;}
    const sx=ox+(moving?sh:0);
    s+=`<path d="M${sx} ${base} L${sx+bw*.55} ${base} L${sx+bw*.5} ${base+18} L${sx+5} ${base+18}Z" fill="var(--acc2)" opacity=".35" stroke="var(--ink)"/><line x1="${sx+bw*.27}" y1="${base}" x2="${sx+bw*.27}" y2="${oy+30}" stroke="var(--ink)" stroke-width="2"/>`;
    let d='';for(let i=0;i<=20;i++){const t=i/20,x=ox+bw*.27+(moving?sh*t:0),y=oy+34+(base-oy-40)*t*t;d+=(i?' L':'M')+f1(x)+' '+f1(y);}
    s+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2" stroke-dasharray="${moving?'':'2 0'}"/>`;
    for(let i=0;i<=4;i++){const t=i/4,x=ox+bw*.27+(moving?sh*t:0),y=oy+34+(base-oy-40)*t*t;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="var(--acc-ink)" opacity="${f1(.35+.16*i)}"/>`;}
    if(moving)s+=arrow(ox+20,base+40,ox+sh,base+40,'var(--ink3)',1.4)+T(ox+20,base+58,'le navire avance pendant la chute','font-size="11.5" fill="var(--ink3)"');
    return s;};
  if(!n){g+=panel(30,30,'Vu depuis le navire : une chute verticale',false)+panel(470,30,'Vu depuis le quai : une parabole',true);g+=small(30,Hh-10,'Dans les deux cas, la pierre touche le pont au pied du mât : elle a gardé la vitesse du navire (inertie).');}
  else{g+=panel(10,24,'Vu depuis le navire',false)+panel(10,290,'Vu depuis le quai',true);g+=small(0,Hh-10,'La pierre tombe au pied du mât.');}
  return svg(W,Hh,"Une pierre lâchée du haut du mât, vue depuis le navire et depuis le quai",g);};

FIG['rg1-bucket']=n=>{
  const W=n?360:900,Hh=n?570:320;let g='';
  const st=[['1. Au repos','seau et eau immobiles',0,0],['2. Le seau tourne','l\'eau ne suit pas encore : surface plate',1,0],['3. L\'eau tourne aussi','surface creusée',1,1],['4. On arrête le seau','l\'eau tourne encore : toujours creusée',0,1]];
  st.forEach(([t,d,sb,sw],i)=>{const ox=n?(i%2)*180+10:20+i*220,oy=n?40+Math.floor(i/2)*250:50,bw=n?130:150;const cx=ox+bw/2;
    g+=T(ox,oy,t,'font-size="13" font-weight="700" fill="var(--ink)"');
    g+=`<line x1="${cx}" y1="${oy+10}" x2="${cx}" y2="${oy+40}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
    g+=`<path d="M${ox+10} ${oy+50} L${ox+bw-10} ${oy+50} L${ox+bw-24} ${oy+170} L${ox+24} ${oy+170}Z" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    const yw=oy+90,dep=sw?26:0;g+=`<path d="M${ox+14} ${yw-dep*.4} Q ${cx} ${yw+dep*1.4} ${ox+bw-14} ${yw-dep*.4} L${ox+bw-24} ${oy+170} L${ox+24} ${oy+170}Z" fill="#7FB2FF" opacity=".55"/>`;
    if(sb)g+=`<path d="M${ox+18} ${oy+186} A ${bw/2-18} 10 0 0 0 ${ox+bw-18} ${oy+186}" fill="none" stroke="var(--acc-ink)" stroke-width="2"/><path d="M${ox+bw-18} ${oy+186} l-8 -6 l1 10z" fill="var(--acc-ink)"/>`;
    if(sw)g+=`<path d="M${ox+40} ${oy+120} A ${bw/2-40} 8 0 0 0 ${ox+bw-40} ${oy+120}" fill="none" stroke="#2A5FA8" stroke-width="1.6"/>`;
    g+=T(ox,oy+(n?206:210),esc(d.split(' : ')[0]),'font-size="11.5" fill="var(--ink2)"')+(d.includes(' : ')?T(ox,oy+(n?220:226),esc(d.split(' : ')[1]),'font-size="11.5" fill="var(--ink2)"'):'');});
  if(!n)g+=small(20,Hh-10,'La surface se creuse quand l\'eau tourne elle-même, pas quand elle bouge par rapport au seau. Pour Newton : la rotation est absolue.');
  else g+=small(0,Hh-28,'L\'eau se creuse quand elle tourne elle-')+small(0,Hh-10,'même : pour Newton, la rotation est absolue.');
  return svg(W,Hh,"Les quatre étapes de l'expérience du seau de Newton",g);};

FIG['rg1-foucault']=n=>{
  const W=n?360:900,Hh=n?490:320;let g='';const cx=n?180:180,cy=n?150:160,Rr=n?110:120;
  g+=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
  for(let k=0;k<9;k++){const a=k*Math.PI/9*.45;g+=`<line x1="${f1(cx-Math.cos(a)*Rr*.92)}" y1="${f1(cy-Math.sin(a)*Rr*.92)}" x2="${f1(cx+Math.cos(a)*Rr*.92)}" y2="${f1(cy+Math.sin(a)*Rr*.92)}" stroke="var(--acc-ink)" stroke-width="1.6" opacity="${f1(.2+k*.09)}"/>`;}
  g+=`<path d="M${f1(cx+Rr+14)} ${cy} A ${Rr+14} ${Rr+14} 0 0 1 ${f1(cx+(Rr+14)*Math.cos(.6))} ${f1(cy+(Rr+14)*Math.sin(.6))}" fill="none" stroke="var(--acc2-ink)" stroke-width="2"/>`+T(cx,cy+Rr+28,'plan d\'oscillation, vu d\'en haut, heure par heure','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');
  /* courbe période / latitude */
  const x0=n?40:400,x1=n?W-10:620,yb=n?440:250,yt=n?336:60;const X=l=>x0+(x1-x0)*l/90,Y=hh=>yb-(yb-yt)*Math.min(hh,100)/100;
  g+=`<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="var(--ink3)"/><line x1="${x0}" y1="${yt}" x2="${x0}" y2="${yb}" stroke="var(--ink3)"/>`;
  let d='';for(let l=12;l<=90;l+=1){const hh=23.93/Math.sin(l*Math.PI/180);d+=(l===12?'M':' L')+f1(X(l))+' '+f1(Y(hh));}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2"/>`;
  [[0,'0°'],[45,'45°'],[90,'90°']].forEach(([l,t])=>{g+=T(f1(X(l)),yb+16,t,'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  [[24,'24 h'],[48,'48 h'],[96,'96 h']].forEach(([hh,t])=>{g+=T(x0-6,f1(Y(hh)+4),t,'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  const px=X(48.85),py=Y(31.8);g+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="5" fill="var(--acc2)" stroke="var(--ink)"/>`+T(f1(px+8),f1(py-8),'Paris : 31,8 h','font-size="12" font-weight="700" fill="var(--ink)"');
  g+=T(f1((x0+x1)/2),yb+32,'latitude','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+T(x0,yt-8,'durée d\'un tour du plan','font-size="11.5" fill="var(--ink2)"');
  if(!n)g+=lab(660,60,'Panthéon, 1851')+small(660,84,'Le pendule garde son plan')+small(660,102,'d\'oscillation ; la Terre tourne')+small(660,120,'sous lui.')+small(660,156,'Un tour par jour sidéral aux')+small(660,174,'pôles, aucun à l\'équateur.')+small(660,210,'Une rotation se détecte de')+small(660,228,'l\'intérieur, sans regarder')+small(660,246,'le ciel.');
  return svg(W,Hh,"Le pendule de Foucault : rotation du plan d'oscillation selon la latitude",g);};

/* ---------- 1.2 La gravitation universelle ---------- */
SC.scenes.rg2=(r,W,Hh)=>{let g='';const cx=880,cy=230;
  g+=`<circle cx="${cx}" cy="${cy}" r="70" fill="#4F86C6"/><path d="M${cx-50} ${cy-20} q20 -20 40 -10 q20 10 30 -5 q10 30 -20 40 q-30 5 -50 -25z" fill="#5FAF6A" opacity=".8"/>`;
  g+=`<ellipse class="dr" cx="${cx}" cy="${cy}" rx="270" ry="90" fill="none" stroke="#fff" stroke-dasharray="4 8" opacity=".55"/><circle class="pop" cx="${cx+270}" cy="${cy}" r="18" fill="#E8E8E8"/>`;
  g+=`<path d="M${cx-180} ${cy-170} q12 -14 24 0 q-12 22 -24 0z" fill="#E04848"/><line x1="${cx-168}" y1="${cy-150}" x2="${cx-168}" y2="${cy-100}" stroke="#fff" stroke-dasharray="3 5" opacity=".7"/>`;return g;};

FIG['rg2-moon']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';const ex=n?40:70,ey=n?150:150,er=n?24:30,Ro=n?250:360;
  g+=`<circle cx="${ex}" cy="${ey}" r="${er}" fill="#4F86C6"/>`+T(ex,ey+er+18,'Terre','font-size="12" text-anchor="middle" fill="var(--ink)"');
  const A=n?.4:.36;g+=`<path d="M${f1(ex+Ro*Math.cos(-A))} ${f1(ey+Ro*Math.sin(-A))} A ${Ro} ${Ro} 0 0 1 ${f1(ex+Ro*Math.cos(A))} ${f1(ey+Ro*Math.sin(A))}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 5"/>`;
  const th=-.18,mx2=ex+Ro*Math.cos(th),my=ey+Ro*Math.sin(th);
  g+=`<circle cx="${f1(mx2)}" cy="${f1(my)}" r="9" fill="#C8C8C8" stroke="var(--ink)"/>`+T(f1(mx2+12),f1(my-8),'Lune','font-size="12" fill="var(--ink)"');
  const ang=th+Math.PI/2,L=n?70:90,tx=mx2+Math.cos(ang)*L,ty=my+Math.sin(ang)*L;
  g+=arrow(mx2,my,tx,ty,'var(--acc-ink)',2)+(n?T(f1(mx2-14),f1(my+4),'sans gravité','font-size="11.5" text-anchor="end" fill="var(--acc-ink)"'):T(f1(tx+8),f1(ty+4),'sans gravité','font-size="11.5" fill="var(--acc-ink)"'));
  g+=arrow(tx,ty,tx-(n?18:22),ty-(n?2:2),'var(--acc2-ink)',2)+T(f1(tx-26),f1(ty+18),'chute','font-size="11.5" text-anchor="end" fill="var(--acc2-ink)"');
  g+=`<path d="M${ex+er*.6} ${ey-er-30} q5 -6 10 0 q-5 10 -10 0z" fill="#E04848"/>`+arrow(ex+er*.6+5,ey-er-22,ex+er*.6+5,ey-er-4,'var(--acc2-ink)',1.6);
  if(!n)g+=lab(520,50,'Le test de la Lune')+small(520,74,'À la surface, un corps tombe de 4,9 m')+small(520,92,'pendant la première seconde.')+small(520,128,'La Lune est 60 fois plus loin du centre')+small(520,146,'de la Terre : la pesanteur y est 60² = 3 600')+small(520,164,'fois plus faible.')+small(520,200,'Elle doit donc « tomber » de 1,4 mm par')+small(520,218,'seconde par rapport à la ligne droite.')+small(520,236,'C\'est ce qu\'indique son orbite.')+small(20,Hh-8,'Schéma ; distances non à l\'échelle.');
  else g+=lab(0,Hh-104,'Le test de la Lune')+small(0,Hh-80,'60 fois plus loin, la pesanteur est')+small(0,Hh-62,'3 600 fois plus faible : la Lune')+small(0,Hh-44,'« tombe » de 1,4 mm par seconde.')+small(0,Hh-12,'Schéma, hors échelle.');
  return svg(W,Hh,"La chute de la Lune comparée à celle d'une pomme",g);};

FIG['rg2-cavendish']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';const cx=n?170:180,cy=n?150:160,L=n?110:150;
  g+=`<line x1="${cx}" y1="${cy-120}" x2="${cx}" y2="${cy}" stroke="var(--ink)" stroke-width="1.2"/>`+T(cx+8,cy-100,'fil de torsion','font-size="11.5" fill="var(--ink3)"');
  const a=-.12;const p=(s)=>[cx+Math.cos(a)*L*s,cy+Math.sin(a)*L*s*.35];
  const [x1,y1]=p(1),[x2,y2]=p(-1);g+=`<line x1="${f1(x2)}" y1="${f1(y2)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="var(--ink)" stroke-width="2.4"/><circle cx="${f1(x1)}" cy="${f1(y1)}" r="7" fill="#777"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="7" fill="#777"/>`;
  g+=`<line x1="${cx-L}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
  g+=`<circle cx="${f1(x1+6)}" cy="${f1(y1+40)}" r="${n?22:26}" fill="#555"/><circle cx="${f1(x2-6)}" cy="${f1(y2-40)}" r="${n?22:26}" fill="#555"/>`;
  g+=arrow(x1,y1+8,x1+2,y1+18,'var(--acc2-ink)',1.6)+arrow(x2,y2-8,x2-2,y2-18,'var(--acc2-ink)',1.6);
  g+=`<path d="M${cx+30} ${cy+12} A 30 10 0 0 1 ${cx+8} ${cy+22}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6"/>`+T(cx,cy+(n?100:110),'la tige tourne d\'un angle minuscule','font-size="11.5" text-anchor="middle" fill="var(--acc-ink)"');
  g+=T(f1(x1),f1(y1-16),'boule de 0,73 kg','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+T(f1(x1+(n?32:38)),f1(y1+46),n?'158 kg':'boule de 158 kg','font-size="11.5" fill="var(--ink2)"');
  if(!n)g+=lab(470,50,'Peser la Terre, 1798')+small(470,74,'Les grosses boules de plomb attirent les')+small(470,92,'petites : la tige tourne d\'un angle infime,')+small(470,110,'observé à la lunette depuis l\'extérieur')+small(470,128,'pour ne pas perturber l\'air.')+small(470,164,'En comparant cette attraction au poids des')+small(470,182,'petites boules, Cavendish obtient la densité')+small(470,200,'de la Terre : 5,48 fois celle de l\'eau.')+small(470,236,'Balance conçue par John Michell.')+small(20,Hh-8,'Schéma ; masses arrondies.');
  else g+=lab(0,Hh-80,'Peser la Terre, 1798')+small(0,Hh-58,'L\'attraction des grosses boules fait')+small(0,Hh-40,'tourner la tige : densité de la Terre')+small(0,Hh-22,'= 5,48 fois celle de l\'eau.');
  return svg(W,Hh,"La balance de torsion de Cavendish",g);};

FIG['rg2-neptune']=n=>{
  const W=n?360:900,Hh=n?460:340;let g='';const cx=n?150:200,cy=n?150:170,s=n?4:4.5;
  g+=`<circle cx="${cx}" cy="${cy}" r="8" fill="#FFC94A"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="${f1(19.2*s)}" fill="none" stroke="#7FB2FF" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="${f1(30*s)}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6" stroke-dasharray="5 5"/>`;
  const ua=-.6,na=-.95;const ux=cx+Math.cos(ua)*19.2*s,uy=cy+Math.sin(ua)*19.2*s,nx=cx+Math.cos(na)*30*s,ny=cy+Math.sin(na)*30*s;
  g+=`<circle cx="${f1(ux)}" cy="${f1(uy)}" r="7" fill="#7FB2FF" stroke="var(--ink)"/>`+T(f1(ux+10),f1(uy+16),'Uranus','font-size="12" fill="var(--ink)"');
  g+=`<circle cx="${f1(nx)}" cy="${f1(ny)}" r="7" fill="#3E5FC4" stroke="var(--ink)"/>`+arrow(nx,ny,ux+(nx-ux)*.25,uy+(ny-uy)*.25,'var(--acc2-ink)',1.8)+T(f1(nx+10),f1(ny-6),'planète inconnue','font-size="12" font-weight="700" fill="var(--acc-ink)"');
  g+=`<line x1="${cx}" y1="${cy}" x2="${f1(cx+Math.cos(na-.02)*32*s)}" y2="${f1(cy+Math.sin(na-.02)*32*s)}" stroke="var(--ink3)" stroke-dasharray="2 4"/>`;
  if(!n)g+=lab(470,50,'Trouver une planète par le calcul')+small(470,74,'Uranus s\'écarte de l\'orbite prévue : une')+small(470,92,'masse inconnue, plus lointaine, la tire.')+small(470,128,'Le Verrier calcule où elle doit être et')+small(470,146,'écrit à l\'observatoire de Berlin.')+small(470,182,'Le 23 septembre 1846, Johann Galle trouve')+small(470,200,'Neptune la nuit même, à un degré de la')+small(470,218,'position annoncée.')+small(20,Hh-8,'Schéma ; orbites circulaires à l\'échelle approximative (19 et 30 fois la distance Terre-Soleil).');
  else g+=lab(0,Hh-80,'Trouver une planète par le calcul')+small(0,Hh-58,'Les écarts d\'Uranus révèlent une masse')+small(0,Hh-40,'inconnue. Galle trouve Neptune le')+small(0,Hh-22,'23 septembre 1846, à 1° de la prévision.');
  return svg(W,Hh,"La découverte de Neptune à partir des perturbations d'Uranus",g);};

FIG['rg2-mercury']=n=>{
  const W=n?360:900,Hh=n?480:320;let g='';const cx=n?150:190,cy=n?150:160,a=n?100:120,e=.45,b=a*Math.sqrt(1-e*e);
  for(let k=0;k<5;k++){const rot=k*10;g+=`<ellipse cx="${f1(cx-a*e)}" cy="${cy}" rx="${a}" ry="${f1(b)}" fill="none" stroke="var(--acc-ink)" stroke-width="1.4" opacity="${f1(.25+k*.17)}" transform="rotate(${rot} ${cx} ${cy})"/>`;}
  g+=`<circle cx="${cx}" cy="${cy}" r="9" fill="#FFC94A"/>`;
  g+=`<path d="M${f1(cx+a*(1-e)+10)} ${cy} A ${f1(a*(1-e)+10)} ${f1(a*(1-e)+10)} 0 0 1 ${f1(cx+(a*(1-e)+10)*Math.cos(.7))} ${f1(cy+(a*(1-e)+10)*Math.sin(.7))}" fill="none" stroke="var(--acc2-ink)" stroke-width="2"/>`+T(f1(cx+a*(1-e)+14),cy-8,'périhélie','font-size="11.5" fill="var(--acc2-ink)"');
  /* barre décomposition 574 = 531 + 43 */
  const x0=n?10:440,x1=n?W-10:840,y=n?330:110,Sc=(x1-x0)/574;
  g+=`<rect x="${x0}" y="${y}" width="${f1(531*Sc)}" height="24" fill="var(--acc2)" opacity=".55"/><rect x="${f1(x0+531*Sc)}" y="${y}" width="${f1(43*Sc)}" height="24" fill="var(--acc-ink)"/>`;
  g+=T(x0,y-10,'avance observée : 574″ par siècle','font-size="12.5" font-weight="700" fill="var(--ink)"')+T(x0+6,y+17,'531″ : attraction des autres planètes','font-size="11.5" fill="var(--ink)"')+T(x1,y+44,'43″ inexpliqués','font-size="12" font-weight="700" text-anchor="end" fill="var(--acc-ink)"');
  if(!n)g+=small(440,200,'Le Verrier (1859) trouve un excès de 38″,')+small(440,218,'Newcomb (1882) le porte à 43″. On cherche')+small(440,236,'une planète cachée, Vulcain, en vain.')+small(440,272,'En 1915, la relativité générale donne')+small(440,290,'exactement 43″.')+small(20,Hh-8,'Rotation de l\'orbite fortement exagérée ; valeurs arrondies.');
  else g+=small(0,y+70,'Le Verrier cherche Vulcain ; en 1915,')+small(0,y+88,'la relativité générale donne 43″.')+small(0,Hh-8,'Rotation exagérée.');
  return svg(W,Hh,"L'avance du périhélie de Mercure et sa décomposition",g);};

Object.assign(META,{
 'rg1-ship':{k:'Expérience de pensée',t:'La cabine du navire',c:"Galilée imagine une cabine fermée sur un navire. Rien de ce qui s'y passe ne permet de savoir si le navire avance d'un mouvement uniforme ou s'il est à quai.",s:"Galilée, Dialogue (1632), deuxième journée"},
 'rg1-mast':{k:'Inertie',t:'La pierre et le mât',c:"Lâchée du haut du mât, la pierre conserve la vitesse du navire. Elle tombe au pied du mât, en ligne droite pour les marins et selon une parabole pour quelqu'un sur le quai.",s:"Schéma de la plateforme"},
 'rg1-bucket':{k:'Argument',t:'Le seau de Newton',c:"La surface de l'eau ne dépend pas de son mouvement par rapport au seau, mais de sa rotation propre. Newton y voit la preuve d'un espace absolu ; Mach, une rotation par rapport aux étoiles lointaines.",s:"Newton, Principia (1687), Scholie"},
 'rg1-foucault':{k:'Expérience',t:'Le pendule de Foucault',c:"Le plan d'oscillation d'un pendule libre reste fixe par rapport aux étoiles ; la Terre tourne en dessous. La vitesse apparente dépend de la latitude.",s:"Foucault (1851) ; T = 23,93 h / sin(latitude)"},
 'rg2-moon':{k:'Calcul',t:'La pomme et la Lune',c:"Une même force, affaiblie par la distance, fait tomber la pomme et courbe l'orbite de la Lune. C'est le cœur de l'idée d'universalité.",s:"Newton, Principia (1687), livre III"},
 'rg2-cavendish':{k:'Expérience',t:'La balance de Cavendish',c:"Une tige suspendue tourne sous l'attraction de grosses boules de plomb. La mesure, faite en 1797-1798, donne la densité de la Terre et, indirectement, la constante G.",s:"Cavendish, Philosophical Transactions (1798)"},
 'rg2-neptune':{k:'Prédiction',t:'Neptune au bout du calcul',c:"Les irrégularités d'Uranus révèlent une planète invisible. C'est le triomphe le plus spectaculaire de la mécanique de Newton.",s:"APS News (2020) ; schéma"},
 'rg2-mercury':{k:'Anomalie',t:'Les 43 secondes de Mercure',c:"L'orbite de Mercure tourne lentement sur elle-même. Presque toute cette rotation s'explique par les autres planètes, mais pas le dernier petit reste.",s:"Le Verrier (1859), Newcomb (1882) ; valeurs arrondies"}
});

/* ---------- 1.3 La lumière et l'éther ---------- */
SC.scenes.rg3=(r,W,Hh)=>{let g='';const cx=860,cy=210;
  g+=`<rect x="${cx-150}" y="${cy-20}" width="300" height="40" fill="none" stroke="#fff" opacity=".35"/>`;
  g+=`<line class="dr" x1="${cx-300}" y1="${cy}" x2="${cx+230}" y2="${cy}" stroke="var(--acc)" stroke-width="2.5"/><line class="dr" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-180}" stroke="var(--acc)" stroke-width="2.5"/>`;
  g+=`<rect x="${cx-12}" y="${cy-12}" width="24" height="24" transform="rotate(45 ${cx} ${cy})" fill="none" stroke="#fff" stroke-width="2"/><line x1="${cx+230}" y1="${cy-26}" x2="${cx+230}" y2="${cy+26}" stroke="#fff" stroke-width="4"/><line x1="${cx-26}" y1="${cy-180}" x2="${cx+26}" y2="${cy-180}" stroke="#fff" stroke-width="4"/>`;
  for(let i=0;i<8;i++){g+=`<line class="pop" style="animation-delay:${(.4+i*.08).toFixed(2)}s" x1="${cx-30+i*8}" y1="${cy+90}" x2="${cx-30+i*8}" y2="${cy+140}" stroke="var(--acc2)" stroke-width="3" opacity="${f1(.3+.6*Math.cos(i*.8)**2)}"/>`;}return g;};

FIG['rg3-maxwell']=n=>{
  const W=n?360:900,Hh=n?420:290;let g='';const x0=n?20:30,x1=n?W-10:560,yc=n?110:140,A=n?50:70;
  g+=`<line x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}" stroke="var(--ink3)"/>`;
  let d='',e='';for(let i=0;i<=200;i++){const t=i/200,x=x0+(x1-x0)*t,s=Math.sin(t*4*2*Math.PI);d+=(i?' L':'M')+f1(x)+' '+f1(yc-A*s);e+=(i?' L':'M')+f1(x+s*A*.45)+' '+f1(yc+s*A*.22);}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2"/><path class="dr" d="${e}" fill="none" stroke="var(--acc2-ink)" stroke-width="2" opacity=".85"/>`;
  g+=arrow(x1-40,yc+A+20,x1,yc+A+20,'var(--ink)',1.6)+T(x1-46,yc+A+24,'c','font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)"');
  g+=T(x0,yc-A-12,'champ électrique','font-size="12" fill="var(--acc-ink)"')+T(x0+(n?120:150),yc-A-12,'champ magnétique','font-size="12" fill="var(--acc2-ink)"');
  if(!n)g+=lab(600,50,'La lumière, onde électrique')+small(600,74,'En 1865, les équations de Maxwell')+small(600,92,'prédisent des ondes qui vont à')+small(600,110,'310 740 km/s, une valeur tirée de')+small(600,128,'simples mesures électriques.')+small(600,164,'C\'est la vitesse de la lumière.')+small(600,182,'Mais par rapport à quoi ?')+small(600,200,'On répond : par rapport à l\'éther.')+small(20,Hh-8,'Schéma : les deux champs oscillent perpendiculairement entre eux et à la direction de propagation.');
  else g+=lab(0,Hh-80,'La lumière, onde électrique')+small(0,Hh-58,'Les équations de Maxwell donnent une')+small(0,Hh-40,'vitesse, c. Mais par rapport à quoi ?')+small(0,Hh-14,'Schéma.');
  return svg(W,Hh,"Une onde électromagnétique selon Maxwell",g);};

FIG['rg3-interfero']=n=>{
  const W=n?360:900,Hh=n?440:370;let g='';const cx=n?160:220,cy=n?200:200,L=n?120:150;
  g+=`<rect x="${cx-L-60}" y="${cy-L-30}" width="${2*L+90}" height="${L*2}" rx="16" fill="#9AA0A6" opacity=".18" stroke="var(--ink3)"/>`+T(cx-L-50,cy+L-40,'dalle de pierre sur mercure','font-size="11.5" fill="var(--ink3)"');
  g+=`<line x1="${cx-L-40}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="var(--acc-ink)" stroke-width="2.2"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-L}" stroke="var(--acc2-ink)" stroke-width="2.2"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy+L*.7}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>`;
  g+=`<circle cx="${cx-L-40}" cy="${cy}" r="8" fill="#FFE08A" stroke="var(--ink)"/>`+T(cx-L-40,cy-14,'source','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  g+=`<line x1="${cx-12}" y1="${cy+12}" x2="${cx+12}" y2="${cy-12}" stroke="var(--ink)" stroke-width="3"/>`+T(cx+14,cy+20,'lame séparatrice','font-size="11.5" fill="var(--ink2)"');
  g+=`<line x1="${cx+L}" y1="${cy-18}" x2="${cx+L}" y2="${cy+18}" stroke="var(--ink)" stroke-width="5"/><line x1="${cx-18}" y1="${cy-L}" x2="${cx+18}" y2="${cy-L}" stroke="var(--ink)" stroke-width="5"/>`+T(cx+L+8,cy+4,'miroir','font-size="11.5" fill="var(--ink2)"')+T(cx+22,cy-L+4,'miroir','font-size="11.5" fill="var(--ink2)"');
  g+=`<rect x="${cx-14}" y="${cy+L*.7}" width="28" height="14" fill="var(--ink)"/>`+T(cx+20,cy+L*.7+12,'franges','font-size="11.5" fill="var(--ink2)"');
  g+=arrow(cx+L*.4,cy+L*.55,cx+L*.9,cy+L*.55,'var(--acc-ink)',1.6)+T(cx+L*.4,cy+L*.55-8,'vent d\'éther supposé','font-size="11.5" fill="var(--acc-ink)"');
  if(!n)g+=lab(520,50,'L\'interféromètre, Cleveland 1887')+small(520,74,'Un faisceau est coupé en deux par une lame')+small(520,92,'à demi argentée. Les deux moitiés font')+small(520,110,'un aller-retour dans deux bras perpendi-')+small(520,128,'culaires, puis se recombinent.')+small(520,164,'Contre le vent d\'éther, l\'aller-retour devrait')+small(520,182,'être un peu plus long que de travers.')+small(520,218,'En tournant la dalle, on échange les bras :')+small(520,236,'les franges devraient se déplacer.')+small(20,Hh-8,'Schéma ; dans l\'appareil réel, des miroirs multiples allongent chaque bras à 11 mètres.');
  else g+=lab(0,Hh-80,'L\'interféromètre, 1887')+small(0,Hh-58,'Deux allers-retours perpendiculaires :')+small(0,Hh-40,'le vent d\'éther devrait les rendre')+small(0,Hh-22,'inégaux et déplacer les franges.');
  return svg(W,Hh,"Schéma de l'interféromètre de Michelson et Morley",g);};

FIG['rg3-null']=n=>{
  const W=n?360:900,Hh=n?400:300;let g='';const x0=n?40:60,x1=n?W-10:600,yc=n?140:150,A=n?80:100;
  g+=`<line x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}" stroke="var(--ink3)"/><line x1="${x0}" y1="${yc-A-10}" x2="${x0}" y2="${yc+A+10}" stroke="var(--ink3)"/>`;
  [[.4,'+0,4'],[0,'0'],[-.4,'−0,4']].forEach(([v,t])=>{g+=T(x0-6,f1(yc-v/.4*A+4),t,'font-size="11.5" text-anchor="end" fill="var(--ink3)"');});
  let d='',e='';const rnd=R(H('mm1887'));for(let i=0;i<=200;i++){const t=i/200,x=x0+(x1-x0)*t,s=Math.cos(t*4*Math.PI);d+=(i?' L':'M')+f1(x)+' '+f1(yc-A*s);}
  g+=`<path d="${d}" fill="none" stroke="var(--ink3)" stroke-width="2" stroke-dasharray="6 5"/>`;
  for(let k=0;k<=16;k++){const t=k/16,x=x0+(x1-x0)*t,v=(rnd()-.5)*.03+.012*Math.cos(t*4*Math.PI);e+=(k?' L':'M')+f1(x)+' '+f1(yc-v/.4*A);g+=`<circle cx="${f1(x)}" cy="${f1(yc-v/.4*A)}" r="3.5" fill="var(--acc-ink)"/>`;}
  g+=`<path class="dr" d="${e}" fill="none" stroke="var(--acc-ink)" stroke-width="2"/>`;
  [[0,'0°'],[.25,'90°'],[.5,'180°'],[.75,'270°'],[1,'360°']].forEach(([t,s])=>{g+=T(f1(x0+(x1-x0)*t),yc+A+28,s,'font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  g+=T(f1((x0+x1)/2),yc+A+46,'orientation de la dalle','font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(x0,yc-A-20,'décalage des franges','font-size="12" fill="var(--ink2)"');
  if(!n)g+=lab(640,60,'Le résultat nul')+T(640,86,'— — attendu avec l\'éther','font-size="13" fill="var(--ink3)"')+T(640,106,'●— mesuré','font-size="13" fill="var(--acc-ink)"')+small(640,142,'Le décalage observé est certainement')+small(640,160,'inférieur au vingtième de l\'effet')+small(640,178,'attendu, probablement au quarantième.')+small(640,214,'Points : allure schématique,')+small(640,232,'d\'après la figure de l\'article de 1887.');
  else g+=small(0,Hh-46,'Pointillés : attendu avec l\'éther.')+small(0,Hh-28,'Points : mesuré, moins d\'un 40ᵉ.')+small(0,Hh-8,'Allure schématique.');
  return svg(W,Hh,"Décalage des franges attendu et mesuré par Michelson et Morley",g);};

FIG['rg3-contraction']=n=>{
  const W=n?360:900,Hh=n?460:300;let g='';
  const items=[[1887,'Michelson et Morley','pas de vent d\'éther'],[1889,'FitzGerald','les corps se contractent dans le sens du mouvement'],[1892,'Lorentz','même idée, avec une théorie des électrons'],[1898,'Poincaré','la simultanéité de deux lieux éloignés est une convention'],[1904,'Lorentz','transformations complètes et «\u00a0temps local\u00a0»'],[1905,'Poincaré, puis Einstein','principe de relativité ; Einstein supprime l\'éther']];
  if(!n){const y=150,X=yr=>60+(W-120)*(yr-1886)/20;g+=`<line x1="40" y1="${y}" x2="${W-40}" y2="${y}" stroke="var(--ink)" stroke-width="2"/>`;
    items.forEach(([yr,who,what],i)=>{const x=X(yr),up=i%2===0,yy=up?y-60:y+50;g+=`<circle cx="${f1(x)}" cy="${y}" r="6" fill="${i===5?'var(--acc-ink)':'var(--acc2)'}" stroke="var(--ink)"/><line x1="${f1(x)}" y1="${y}" x2="${f1(x)}" y2="${up?yy+8:yy-14}" stroke="var(--ink3)"/>`+T(f1(x),yy-(up?18:0),yr+' · '+esc(who),'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"');
      const w=what.length>34?[what.slice(0,what.lastIndexOf(' ',34)),what.slice(what.lastIndexOf(' ',34)+1)]:[what];w.forEach((l,k)=>{g+=T(f1(x),yy+(up?0:16)+k*15,esc(l),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');});});
    g+=small(40,Hh-10,'De 1887 à 1905, l\'éther est sauvé par des hypothèses de plus en plus élaborées, jusqu\'à devenir inutile.');}
  else{g+=`<line x1="30" y1="20" x2="30" y2="${Hh-40}" stroke="var(--ink)" stroke-width="2"/>`;items.forEach(([yr,who,what],i)=>{const y=34+i*64;g+=`<circle cx="30" cy="${y}" r="5" fill="${i===5?'var(--acc-ink)':'var(--acc2)'}" stroke="var(--ink)"/>`+T(44,y+4,yr+' · '+esc(who),'font-size="12.5" font-weight="700" fill="var(--ink)"');const w=what.length>38?[what.slice(0,what.lastIndexOf(' ',38)),what.slice(what.lastIndexOf(' ',38)+1)]:[what];w.forEach((l,k)=>{g+=T(44,y+21+k*15,esc(l),'font-size="11.5" fill="var(--ink2)"');});});}
  return svg(W,Hh,"De l'expérience de 1887 à la relativité : les tentatives pour sauver l'éther",g);};

/* ---------- 2.1 1905 : la lumière fixe la règle ---------- */
SC.scenes.rg4=(r,W,Hh)=>{let g='';
  g+=`<rect x="600" y="230" width="480" height="70" rx="10" fill="none" stroke="var(--acc)" stroke-width="2"/><line x1="560" y1="320" x2="1160" y2="320" stroke="#fff" opacity=".5"/>`;
  [[600,'M600 60 L585 130 L605 130 L590 220'],[1080,'M1080 60 L1065 130 L1085 130 L1070 220']].forEach(([x,d],i)=>{g+=`<path class="dr" style="animation-delay:${(.2+i*.15).toFixed(2)}s" d="${d}" fill="none" stroke="#FFE08A" stroke-width="3"/>`;});
  for(let k=1;k<4;k++){g+=`<circle class="pop" style="animation-delay:${(.5+k*.12).toFixed(2)}s" cx="600" cy="265" r="${k*40}" fill="none" stroke="#FFE08A" opacity="${f1(.6-k*.15)}"/><circle class="pop" style="animation-delay:${(.5+k*.12).toFixed(2)}s" cx="1080" cy="265" r="${k*40}" fill="none" stroke="#FFE08A" opacity="${f1(.6-k*.15)}"/>`;}
  g+=`<circle cx="840" cy="265" r="10" fill="var(--acc2)"/>`;return g;};

FIG['rg4-postulats']=n=>{
  const W=n?360:900,Hh=n?470:280;let g='';
  const card=(x,y,w,h,num,t,lines,col)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="var(--card)" stroke="${col}" stroke-width="2"/>`+T(x+16,y+30,num,`font-size="13" font-weight="700" fill="${col}"`)+T(x+16,y+54,esc(t),'font-size="15" font-weight="700" fill="var(--ink)"');lines.forEach((l,k)=>{s+=T(x+16,y+80+k*18,esc(l),'font-size="12.5" fill="var(--ink2)"');});return s;};
  if(!n){g+=card(20,30,400,170,'POSTULAT 1','Relativité',['Les lois de la physique, mécanique, optique','et électrodynamique, sont les mêmes dans','tous les repères en mouvement uniforme.','Galilée, étendu à toute la physique.'],'var(--acc-ink)');
    g+=card(470,30,400,170,'POSTULAT 2','Constance de la vitesse de la lumière',['Dans le vide, la lumière va toujours à la','vitesse c, quel que soit le mouvement de','sa source. Maxwell, pris au pied de','la lettre.'],'var(--acc2-ink)');
    g+=small(20,236,'Ensemble, ils semblent contradictoires. Pour les concilier, Einstein renonce au temps absolu :')+small(20,254,'l\'éther devient superflu et la simultanéité dépend du repère.');}
  else{g+=card(0,10,360,160,'POSTULAT 1','Relativité',['Les lois de la physique sont les mêmes','dans tous les repères en mouvement','uniforme.'],'var(--acc-ink)');
    g+=card(0,190,360,160,'POSTULAT 2','Vitesse de la lumière',['Dans le vide, la lumière va toujours à c,','quel que soit le mouvement de','sa source.'],'var(--acc2-ink)');
    g+=small(0,Hh-46,'Pour les concilier, Einstein renonce au')+small(0,Hh-28,'temps absolu : l\'éther devient superflu.');}
  return svg(W,Hh,"Les deux postulats de la relativité restreinte",g);};

FIG['rg4-sync']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';const xa=n?50:90,xb=n?310:470,y0=50,y1=n?300:250;
  [[xa,'A'],[xb,'B']].forEach(([x,t])=>{g+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="var(--ink)" stroke-width="2"/>`+T(x,y0-12,'horloge '+t,'font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');});
  const tA=y0+30,tB=(y0+30+y1-20)/2,tA2=y1-20;
  g+=`<line class="dr" x1="${xa}" y1="${tA}" x2="${xb}" y2="${f1(tB)}" stroke="#E0A800" stroke-width="2.2"/><line class="dr" x1="${xb}" y1="${f1(tB)}" x2="${xa}" y2="${tA2}" stroke="#E0A800" stroke-width="2.2"/>`;
  [[xa,tA,'départ t_A'],[xb,tB,'réflexion t_B'],[xa,tA2,'retour t′_A']].forEach(([x,y,t],i)=>{g+=`<circle cx="${x}" cy="${f1(y)}" r="5" fill="var(--acc-ink)"/>`+T(x+(i===1?-10:10),f1(y+4),t,`font-size="12" ${i===1?'text-anchor="end"':''} fill="var(--ink)"`);});
  g+=arrow(n?20:40,y0+10,n?20:40,y1,'var(--ink3)',1.2)+T(n?14:34,y1+16,'temps','font-size="11.5" fill="var(--ink3)"');
  if(!n)g+=lab(540,60,'Régler deux horloges éloignées')+small(540,84,'On envoie un éclair de A vers B, où un')+small(540,102,'miroir le renvoie vers A.')+T(540,138,'Convention : t_B − t_A = t′_A − t_B','font-size="13" font-weight="700" fill="var(--acc-ink)"')+small(540,164,'L\'aller et le retour sont supposés durer')+small(540,182,'le même temps. On en déduit l\'heure')+small(540,200,'qu\'il faut afficher en B.')+small(540,236,'Einstein, 1905, § 1 : sans une telle')+small(540,254,'règle, « en même temps » n\'a pas de sens.');
  else g+=T(0,Hh-74,'t_B − t_A = t′_A − t_B','font-size="13" font-weight="700" fill="var(--acc-ink)"')+small(0,Hh-50,'On suppose l\'aller et le retour égaux :')+small(0,Hh-32,'c\'est la règle de synchronisation')+small(0,Hh-14,'d\'Einstein (1905, § 1).');
  return svg(W,Hh,"La synchronisation d'horloges par aller-retour de lumière",g);};

FIG['rg4-train']=n=>{
  const W=n?360:900,Hh=n?540:330;let g='';
  const scene=(oy,title,shift,first)=>{let s=T(n?0:30,oy,title,'font-size="13.5" font-weight="700" fill="var(--ink)"');const x0=n?20:60,len=n?300:460,mid=x0+len/2;
    s+=`<line x1="${x0-20}" y1="${oy+86}" x2="${x0+len+40}" y2="${oy+86}" stroke="var(--ink3)"/><rect x="${x0+shift}" y="${oy+46}" width="${len}" height="36" rx="8" fill="var(--acc2)" opacity=".3" stroke="var(--ink)"/>`;
    s+=`<path d="M${x0} ${oy+12} l-6 14 l8 0 l-6 16" fill="none" stroke="#E0A800" stroke-width="2.5"/><path d="M${x0+len} ${oy+12} l-6 14 l8 0 l-6 16" fill="none" stroke="#E0A800" stroke-width="2.5"/>`;
    s+=`<circle cx="${mid}" cy="${oy+100}" r="6" fill="var(--ink)"/>`+T(mid,oy+120,'quai','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
    s+=`<circle cx="${mid+shift}" cy="${oy+64}" r="6" fill="var(--acc-ink)"/>`+T(mid+shift,oy+40,'voyageur','font-size="11.5" text-anchor="middle" fill="var(--acc-ink)"');
    return s;};
  if(!n){g+=scene(30,'1. Deux éclairs frappent les extrémités, simultanés pour le quai',0)+arrow(560,92,610,92,'var(--ink3)',1.4);
    g+=scene(180,'2. Le voyageur avance vers l\'avant : il reçoit d\'abord la lumière de l\'avant',60);
    {const yv=180+64,xv=60+230+60;g+=arrow(60+460,yv,xv+10,yv,'#E0A800',2.2)+`<line x1="60" y1="${yv}" x2="${xv-150}" y2="${yv}" stroke="#E0A800" stroke-width="2.2" stroke-dasharray="5 4"/>`+T(80,yv-46,'la lumière de l\'arrière est encore en route','font-size="11" fill="#B88A00"');}
    g+=lab(620,60,'Qui a raison ?')+small(620,84,'Pour le quai, les éclairs sont')+small(620,102,'simultanés.')+small(620,138,'Pour le voyageur, la lumière va à c')+small(620,156,'dans les deux sens : s\'il reçoit l\'avant')+small(620,174,'en premier, c\'est que l\'éclair de l\'avant')+small(620,192,'a frappé en premier.')+small(620,228,'Les deux ont raison, chacun dans')+small(620,246,'son repère.');}
  else{g+=scene(20,'1. Simultanés pour le quai',0)+scene(180,'2. Le voyageur reçoit l\'avant d\'abord',40);{const yv=244,xv=20+150+40;g+=arrow(320,yv,xv+8,yv,'#E0A800',2.2)+`<line x1="20" y1="${yv}" x2="${xv-90}" y2="${yv}" stroke="#E0A800" stroke-width="2.2" stroke-dasharray="5 4"/>`;}g+=small(0,Hh-130,'Pour le voyageur, la lumière va à c dans')+small(0,Hh-112,'les deux sens : s\'il reçoit l\'avant en')+small(0,Hh-94,'premier, c\'est que l\'éclair de l\'avant a')+small(0,Hh-76,'frappé en premier.')+lab(0,Hh-46,'Les deux ont raison,')+lab(0,Hh-24,'chacun dans son repère.');}
  return svg(W,Hh,"Le train et les éclairs : la relativité de la simultanéité",g);};

FIG['rg4-diagram']=n=>{
  const W=n?360:900,Hh=n?460:340;let g='';const ox=n?60:90,oy=n?300:290,S=n?220:240;const b=.45;
  g+=arrow(ox,oy,ox+S,oy,'var(--ink)',1.6)+arrow(ox,oy,ox,oy-S,'var(--ink)',1.6)+T(ox+S,oy+18,'x (quai)','font-size="12" text-anchor="end" fill="var(--ink)"')+T(ox-8,oy-S+6,'t','font-size="13" text-anchor="end" fill="var(--ink)"');
  g+=`<line x1="${ox}" y1="${oy}" x2="${ox+S*.95}" y2="${oy-S*.95}" stroke="#E0A800" stroke-width="1.6" stroke-dasharray="5 4"/>`+T(ox+S*.95,oy-S*.95-6,'lumière','font-size="11.5" text-anchor="end" fill="#B88A00"');
  g+=`<line x1="${ox}" y1="${oy}" x2="${f1(ox+S*b*.95)}" y2="${f1(oy-S*.95)}" stroke="var(--acc-ink)" stroke-width="2"/><line x1="${ox}" y1="${oy}" x2="${f1(ox+S*.95)}" y2="${f1(oy-S*b*.95)}" stroke="var(--acc-ink)" stroke-width="2"/>`+T(f1(ox+S*b*.95+6),f1(oy-S*.95+10),"t′ (train)",'font-size="12" fill="var(--acc-ink)"')+T(f1(ox+S*.95),f1(oy-S*b*.95-8),"x′",'font-size="12" text-anchor="end" fill="var(--acc-ink)"');
  for(let k=1;k<=3;k++){const y=oy-k*S*.25;g+=`<line x1="${ox}" y1="${f1(y)}" x2="${ox+S}" y2="${f1(y)}" stroke="var(--ink3)" stroke-width="1" opacity=".5"/>`;const y2=oy-k*S*.25;g+=`<line x1="${ox}" y1="${f1(y2)}" x2="${f1(ox+S)}" y2="${f1(y2-S*b)}" stroke="var(--acc-ink)" stroke-width="1" opacity=".55"/>`;}
  const e1=[ox+S*.2,oy-S*.5],e2=[ox+S*.8,oy-S*.5];[e1,e2].forEach(([x,y],i)=>{g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`+T(f1(x),f1(y+20),i?'éclair avant':'éclair arrière','font-size="11.5" text-anchor="middle" fill="var(--ink)"');});
  if(!n)g+=lab(420,60,'Le diagramme d\'espace-temps')+small(420,84,'Lignes grises : les instants « simultanés »')+small(420,102,'pour le quai, horizontales.')+small(420,138,'Lignes violettes : les instants simultanés pour')+small(420,156,'le train, inclinées. Plus le train va vite,')+small(420,174,'plus elles se rapprochent de la diagonale')+small(420,192,'de la lumière.')+small(420,228,'Les deux éclairs sont sur la même ligne grise :')+small(420,246,'simultanés pour le quai. Pour le train,')+small(420,264,'l\'éclair avant est sur une ligne plus basse :')+small(420,282,'il a lieu avant.')+small(20,Hh-8,'Train à 45 % de la vitesse de la lumière ; unités où c = 1.');
  else g+=small(0,Hh-64,'Gris : simultané pour le quai.')+small(0,Hh-46,'Violet : simultané pour le train (incliné).')+small(0,Hh-28,'Pour le train, l\'éclair avant a lieu avant.')+small(0,Hh-8,'Train à 0,45 c.');
  return svg(W,Hh,"Diagramme d'espace-temps : lignes de simultanéité du quai et du train",g);};

Object.assign(META,{
 'rg3-maxwell':{k:'Théorie',t:'La lumière électromagnétique',c:"Les équations de Maxwell prédisent des ondes qui vont à la vitesse de la lumière. Elles ne disent pas par rapport à quoi : le XIXᵉ siècle répond, l'éther.",s:"Maxwell, Philosophical Transactions (1865)"},
 'rg3-interfero':{k:'Instrument',t:"L'interféromètre",c:"Deux faisceaux font un aller-retour dans deux directions perpendiculaires. La moindre différence de durée déplace les franges d'interférence.",s:"Michelson et Morley (1887) ; schéma"},
 'rg3-null':{k:'Résultat',t:'Rien',c:"La dalle tourne, les franges devraient osciller de 0,4 frange. Elles bougent à peine, dans les limites des erreurs de mesure.",s:"American Journal of Science 34 (1887) ; allure schématique"},
 'rg3-contraction':{k:'Chronologie',t:"Sauver l'éther",c:"Contraction, temps local, convention de simultanéité : en dix-huit ans, les physiciens réunissent presque tous les ingrédients de la relativité, sans abandonner l'éther.",s:"Synthèse de la plateforme"},
 'rg4-postulats':{k:'Principes',t:'Deux postulats',c:"Einstein élève deux régularités au rang de principes. Toute la relativité restreinte en découle.",s:"Einstein, Annalen der Physik 17 (1905)"},
 'rg4-sync':{k:'Définition',t:'Régler les horloges',c:"Pour comparer des instants en deux lieux, il faut une règle. Celle d'Einstein suppose que la lumière met le même temps à l'aller et au retour.",s:"Einstein (1905), § 1"},
 'rg4-train':{k:'Expérience de pensée',t:'Le train et les éclairs',c:"Deux éclairs simultanés pour le quai ne le sont pas pour le voyageur. Aucun des deux points de vue n'est privilégié.",s:"Einstein, La Relativité (1916)"},
 'rg4-diagram':{k:'Diagramme',t:'Les lignes de simultanéité',c:"Dans un diagramme où le temps monte et l'espace s'étend à l'horizontale, ce qui est « en même temps » pour un repère en mouvement forme des lignes inclinées.",s:"Schéma de la plateforme"}
});

/* ---------- 2.2 Le temps qui ralentit ---------- */
SC.scenes.rg5=(r,W,Hh)=>{let g='';const cx=860,cy=200;
  for(let k=0;k<3;k++){const x=cx-220+k*220,R=70-k*6;g+=`<circle class="pop" style="animation-delay:${(.2+k*.15).toFixed(2)}s" cx="${x}" cy="${cy}" r="${R}" fill="none" stroke="var(--acc)" stroke-width="2.4" opacity="${f1(1-k*.2)}"/>`;const a=-Math.PI/2+(k+1)*1.3;g+=`<line x1="${x}" y1="${cy}" x2="${f1(x+Math.cos(a)*R*.8)}" y2="${f1(cy+Math.sin(a)*R*.8)}" stroke="#fff" stroke-width="3"/><line x1="${x}" y1="${cy}" x2="${x}" y2="${cy-R*.55}" stroke="#fff" stroke-width="2"/>`;}
  for(let i=0;i<30;i++){const x=600+r()*560,y=40+r()*60;g+=`<line class="dr" x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x-30)}" y2="${f1(y+90)}" stroke="var(--acc2)" opacity=".35"/>`;}return g;};

FIG['rg5-clock']=n=>{
  const W=n?360:900,Hh=n?470:300;let g='';
  const clk=(x,yb,h,lab2)=>`<line x1="${x-22}" y1="${yb}" x2="${x+22}" y2="${yb}" stroke="var(--ink)" stroke-width="4"/><line x1="${x-22}" y1="${yb-h}" x2="${x+22}" y2="${yb-h}" stroke="var(--ink)" stroke-width="4"/>`+T(x,yb+20,lab2,'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  const h=n?120:150,yb=n?170:200;
  g+=T(n?0:30,30,'Dans le train','font-size="13.5" font-weight="700" fill="var(--ink)"')+clk(n?60:100,yb,h,'un tic')+`<line class="dr" x1="${n?60:100}" y1="${yb}" x2="${n?60:100}" y2="${yb-h}" stroke="#E0A800" stroke-width="2.4"/>`;
  const x0=n?150:280,dx=n?60:110;g+=T(x0,30,'Vu du quai','font-size="13.5" font-weight="700" fill="var(--ink)"');
  [0,1,2].forEach(k=>{g+=`<g opacity="${k===1?1:.35}">`+clk(x0+k*dx,yb,h,'')+'</g>';});
  g+=`<path class="dr" d="M${x0} ${yb} L${x0+dx} ${yb-h} L${x0+2*dx} ${yb}" fill="none" stroke="#E0A800" stroke-width="2.4"/>`+arrow(x0,yb+30,x0+2*dx,yb+30,'var(--ink3)',1.4)+T(x0+dx,yb+46,'le train avance','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');
  if(!n)g+=lab(560,60,'L\'horloge à lumière')+small(560,84,'Un éclair rebondit entre deux miroirs.')+small(560,102,'Pour le voyageur, il monte et descend.')+small(560,138,'Vu du quai, il suit des diagonales,')+small(560,156,'plus longues, à la même vitesse c :')+small(560,174,'chaque tic dure plus longtemps.')+T(560,210,'Δt = γ Δτ,  γ = 1 / √(1 − v²/c²)','font-size="13.5" font-weight="700" fill="var(--acc-ink)"')+small(20,Hh-8,'Schéma ; à 87 % de la vitesse de la lumière, γ = 2.');
  else g+=T(0,Hh-80,'Δt = γ Δτ','font-size="14" font-weight="700" fill="var(--acc-ink)"')+small(0,Hh-56,'Vu du quai, la lumière suit des')+small(0,Hh-38,'diagonales plus longues à la même')+small(0,Hh-20,'vitesse : chaque tic dure plus.');
  return svg(W,Hh,"L'horloge à lumière dans le train et vue du quai",g);};

FIG['rg5-muons']=n=>{
  const W=n?360:900,Hh=n?470:320;let g='';const top=40,bot=n?260:270,x1=n?90:140,x2=n?250:340;
  g+=`<rect x="0" y="${top}" width="${n?W:440}" height="${bot-top}" fill="#7FB2FF" opacity=".12"/>`+`<line x1="0" y1="${bot}" x2="${n?W:440}" y2="${bot}" stroke="var(--ink)" stroke-width="2"/>`;
  g+=T(4,top+16,'15 km','font-size="11.5" fill="var(--ink3)"')+T(4,bot-6,'sol','font-size="11.5" fill="var(--ink3)"');
  const col=(x,surv,title)=>{let s=T(x,top-10,title,'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"');const rnd=R(H(title));for(let k=0;k<40;k++){const xx=x+(rnd()-.5)*70,life=surv?bot-top:(bot-top)*(.05+rnd()*.22);const ys=top+8,ye=Math.min(bot-4,ys+life*(.4+rnd()*.6));const reach=surv&&rnd()<.72;const yend=reach?bot-4:ye;s+=`<line x1="${f1(xx)}" y1="${ys}" x2="${f1(xx-4)}" y2="${f1(yend)}" stroke="var(--acc-ink)" stroke-width="1" opacity=".45"/>`+(reach?`<circle cx="${f1(xx-4)}" cy="${f1(yend)}" r="2.6" fill="var(--acc-ink)"/>`:`<circle cx="${f1(xx-4)}" cy="${f1(yend)}" r="2.4" fill="none" stroke="var(--acc2-ink)"/>`);}return s;};
  g+=col(x1,false,'sans dilatation')+col(x2,true,'avec dilatation');
  g+=T(x1,bot+22,'≈ 27 sur 563','font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--acc2-ink)"')+T(x2,bot+22,'≈ 412 sur 563','font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"');
  if(!n)g+=lab(480,60,'Les muons du mont Washington, 1963')+small(480,84,'Un muon vit 2,2 μs : même à la vitesse')+small(480,102,'de la lumière, il ne parcourt que 660 m.')+small(480,138,'Frisch et Smith comptent 563 muons')+small(480,156,'par heure au sommet (1 900 m) ; sans')+small(480,174,'dilatation, une trentaine seulement')+small(480,192,'devraient atteindre le niveau de la mer.')+small(480,228,'Ils en trouvent environ 412. À 0,995 c,')+small(480,246,'leur temps s\'écoule près de 9 fois')+small(480,264,'plus lentement.')+small(20,Hh-8,'Schéma : ● parvient au sol, ○ se désintègre en route.');
  else g+=small(0,Hh-82,'563 muons par heure au sommet ; sans')+small(0,Hh-64,'dilatation, ~27 au niveau de la mer.')+small(0,Hh-46,'On en mesure ~412 : leur temps')+small(0,Hh-28,'s\'écoule ~9 fois plus lentement.')+small(0,Hh-8,'Frisch et Smith, 1963.');
  return svg(W,Hh,"Muons cosmiques : survivants attendus sans et avec dilatation du temps",g);};

FIG['rg5-flights']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const B=n?[[0,'vers l\'est',-40,-59],[1,'vers l\'ouest',275,273]]:[[0,'vers l\'est',-40,-59],[1,'vers l\'ouest',275,273]];
  const x0=n?75:120,x1=n?W-80:560,Z=x0+(x1-x0)*100/400,X=v=>Z+(x1-x0)*v/400;
  g+=`<line x1="${f1(Z)}" y1="30" x2="${f1(Z)}" y2="${n?230:220}" stroke="var(--ink)"/>`;
  [-100,0,100,200,300].forEach(v=>{g+=T(f1(X(v)),n?248:238,(v>0?'+':'')+v+' ns','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  B.forEach(([i,t,p,m])=>{const y=n?60+i*90:60+i*80;g+=T(n?0:x0-10,y-(n?14:-18),t,`font-size="13" font-weight="700" ${n?'':'text-anchor="end"'} fill="var(--ink)"`);
    g+=`<rect class="pop" x="${f1(Math.min(X(0),X(p)))}" y="${y}" width="${f1(Math.abs(X(p)-X(0)))}" height="16" fill="var(--ink3)" opacity=".35"/><rect class="pop" x="${f1(Math.min(X(0),X(m)))}" y="${y+20}" width="${f1(Math.abs(X(m)-X(0)))}" height="16" fill="var(--acc-ink)"/>`;
    g+=T(f1(X(p)+(p<0?-6:6)),y+13,'prévu '+(p>0?'+':'')+p,`font-size="11.5" ${p<0?'text-anchor="end"':''} fill="var(--ink2)"`)+T(f1(X(m)+(m<0?-6:6)),y+33,'mesuré '+(m>0?'+':'')+m,`font-size="11.5" font-weight="700" ${m<0?'text-anchor="end"':''} fill="var(--acc-ink)"`);});
  if(!n)g+=lab(620,60,'Le tour du monde, octobre 1971')+small(620,84,'Quatre horloges à césium à bord de vols')+small(620,102,'commerciaux, comparées ensuite à')+small(620,120,'celles de l\'observatoire naval.')+small(620,156,'Deux effets : la vitesse ralentit,')+small(620,174,'l\'altitude accélère. Vers l\'est, l\'avion')+small(620,192,'s\'ajoute à la rotation de la Terre et')+small(620,210,'va plus vite par rapport à son centre.')+small(20,Hh-8,'Temps gagné ou perdu par rapport au sol, en nanosecondes ; incertitudes omises.');
  else g+=small(0,Hh-64,'Temps gagné ou perdu (ns) par')+small(0,Hh-46,'rapport au sol : vitesse et altitude')+small(0,Hh-28,'se combinent.')+small(0,Hh-8,'Hafele et Keating, 1971.');
  return svg(W,Hh,"Résultats de l'expérience de Hafele et Keating",g);};

FIG['rg5-gps']=n=>{
  const W=n?360:900,Hh=n?420:280;let g='';const x0=n?80:60,x1=n?W-90:560,Z=x0+(x1-x0)*10/60,X=v=>Z+(x1-x0)*v/60;
  g+=`<line x1="${f1(Z)}" y1="30" x2="${f1(Z)}" y2="${n?230:200}" stroke="var(--ink)"/>`;
  [[-7,'vitesse (relativité restreinte)','var(--acc2-ink)'],[45,'altitude (relativité générale)','var(--acc-ink)'],[38,'bilan','var(--ink)']].forEach(([v,t,c],i)=>{const y=n?50+i*60:50+i*48;g+=`<rect class="pop" x="${f1(Math.min(Z,X(v)))}" y="${y}" width="${f1(Math.abs(X(v)-Z))}" height="22" fill="${c}" opacity="${i===2?.85:.6}"/>`+T(f1(X(v)+(v<0?-6:6)),y+16,(v>0?'+':'−')+Math.abs(v)+' μs/jour',`font-size="12.5" font-weight="700" ${v<0?'text-anchor="end"':''} fill="var(--ink)"`)+T(f1(Z+6),y-6,t,'font-size="11.5" fill="var(--ink2)"');});
  if(!n)g+=lab(620,60,'Le GPS corrige la relativité')+small(620,84,'Les satellites filent à 3,9 km/s à')+small(620,102,'20 200 km d\'altitude.')+small(620,138,'Sans correction, l\'écart de 38 μs par')+small(620,156,'jour fausserait les positions de')+small(620,174,'plus de dix kilomètres par jour.')+small(20,Hh-8,'Valeurs arrondies, d\'après N. Ashby, Living Reviews in Relativity (2003).');
  else g+=small(0,Hh-46,'Sans correction : plus de 10 km')+small(0,Hh-28,'d\'erreur par jour.')+small(0,Hh-8,'D\'après Ashby (2003).');
  return svg(W,Hh,"Décalage quotidien des horloges GPS dû à la relativité",g);};

/* ---------- 2.3 E = mc² et l'espace-temps ---------- */
SC.scenes.rg6=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<path class="dr" d="M${cx-200} ${cy-170} L${cx} ${cy} L${cx+200} ${cy-170}" fill="none" stroke="var(--acc)" stroke-width="2"/><path class="dr" d="M${cx-200} ${cy+170} L${cx} ${cy} L${cx+200} ${cy+170}" fill="none" stroke="var(--acc)" stroke-width="2" opacity=".6"/>`;
  g+=`<ellipse cx="${cx}" cy="${cy-170}" rx="200" ry="34" fill="var(--acc)" opacity=".15" stroke="var(--acc)"/><ellipse cx="${cx}" cy="${cy+170}" rx="200" ry="34" fill="none" stroke="var(--acc)" opacity=".5"/>`;
  g+=`<circle class="pop" cx="${cx}" cy="${cy}" r="9" fill="#FFE08A"/>`;let d='';for(let t=-1;t<=1;t+=.05)d+=(t===-1?'M':' L')+f1(cx+Math.sin(t*2)*40)+' '+f1(cy+t*190);g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc2)" stroke-width="2"/>`;return g;};

FIG['rg6-mass']=n=>{
  const W=n?360:900,Hh=n?440:350;let g='';const bx=n?30:60,by=n?150:150;
  const ball=(x,y,r,c,t)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--ink)"/>`+T(x,y+4,t,'font-size="10" text-anchor="middle" fill="#fff" font-weight="700"');
  [[0,0],[26,0],[0,26],[26,26]].forEach(([dx,dy])=>{g+=ball(bx+dx,by-40+dy,12,'#C8553D','p');});
  g+=T(bx+13,by+20,'4 protons','font-size="12" text-anchor="middle" fill="var(--ink)"');
  g+=arrow(bx+60,by-27,bx+(n?120:150),by-27,'var(--ink)',1.6);
  const hx=bx+(n?160:200);[[0,0,'#C8553D','p'],[22,0,'#5A7DC8','n'],[0,22,'#5A7DC8','n'],[22,22,'#C8553D','p']].forEach(([dx,dy,c,t])=>{g+=ball(hx+dx,by-38+dy,11,c,t);});
  g+=T(hx+11,by+20,'1 noyau d\'hélium','font-size="12" text-anchor="middle" fill="var(--ink)"');
  for(let k=0;k<5;k++){const a=-.6+k*.3;g+=`<path d="M${f1(hx+40)} ${by-27} q 10 ${f1(-6+k*3)} 20 0 t 20 0" transform="rotate(${f1(a*57)} ${hx+40} ${by-27})" fill="none" stroke="#E0A800" stroke-width="1.6"/>`;}
  const yb=n?240:240,sx=n?20:60,sw=n?320:420;
  g+=`<rect x="${sx}" y="${yb}" width="${sw}" height="18" fill="#C8553D" opacity=".55"/><rect x="${sx}" y="${yb+26}" width="${f1(sw*.993)}" height="18" fill="#5A7DC8" opacity=".55"/><rect x="${f1(sx+sw*.993)}" y="${yb+26}" width="${f1(sw*.007)}" height="18" fill="#E0A800"/>`;
  g+=T(sx,yb-6,'masse avant','font-size="11.5" fill="var(--ink2)"')+T(sx,yb+60,'masse après + 0,7 % devenu énergie','font-size="11.5" fill="var(--ink2)"');
  if(!n)g+=lab(560,60,'La masse manquante')+small(560,84,'Quatre protons qui fusionnent en hélium')+small(560,102,'perdent 0,7 % de leur masse.')+small(560,138,'Cette masse devient de l\'énergie,')+small(560,156,'E = Δm c² : c\'est ce qui fait briller')+small(560,174,'le Soleil, qui perd ainsi quatre millions')+small(560,192,'de tonnes par seconde.')+small(20,Hh-8,'Schéma simplifié : la fusion passe par plusieurs étapes, avec émission de positrons et de neutrinos.');
  else g+=small(0,Hh-46,'0,7 % de la masse devient énergie :')+small(0,Hh-28,'c\'est ce qui fait briller le Soleil.')+small(0,Hh-8,'Schéma simplifié.');
  return svg(W,Hh,"Défaut de masse lors de la fusion de l'hydrogène en hélium",g);};

FIG['rg6-gamma']=n=>{
  const W=n?360:900,Hh=n?420:300;let g='';const x0=n?40:70,x1=n?W-20:560,yb=n?260:250,yt=30,X=v=>x0+(x1-x0)*v/1.2,Y=e=>yb-(yb-yt)*Math.min(e,5)/5;
  g+=`<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="var(--ink)"/><line x1="${x0}" y1="${yt}" x2="${x0}" y2="${yb}" stroke="var(--ink)"/>`;
  g+=`<line x1="${f1(X(1))}" y1="${yt}" x2="${f1(X(1))}" y2="${yb}" stroke="var(--ink3)" stroke-dasharray="4 4"/>`+T(f1(X(1)),yb+16,'c','font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  [0,.5].forEach(v=>{g+=T(f1(X(v)),yb+16,v?'0,5 c':'0','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');});
  let d='',e='';for(let i=0;i<=200;i++){const v=i/200*1.2;const en=.5*v*v;d+=(i?' L':'M')+f1(X(v))+' '+f1(Y(en));}for(let i=0;i<=200;i++){const v=i/200*.9985;const en=1/Math.sqrt(1-v*v)-1;e+=(i?' L':'M')+f1(X(v))+' '+f1(Y(en));}
  g+=`<path d="${d}" fill="none" stroke="var(--ink3)" stroke-width="2" stroke-dasharray="6 4"/><path class="dr" d="${e}" fill="none" stroke="var(--acc-ink)" stroke-width="2.6"/>`;
  g+=T(f1(X(1.15)),f1(Y(.5*1.15*1.15)-8),'Newton','font-size="12" text-anchor="end" fill="var(--ink3)"')+T(f1(X(.93)),yt+20,'Einstein','font-size="12" text-anchor="end" font-weight="700" fill="var(--acc-ink)"');
  g+=T(x0,yt-10,'énergie de mouvement (en unités de mc²)','font-size="11.5" fill="var(--ink2)"')+T(f1((x0+x1)/2),yb+34,'vitesse','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  if(!n)g+=lab(620,60,'Le mur de la lumière')+small(620,84,'Chez Newton, l\'énergie de mouvement')+small(620,102,'croît comme v² : rien n\'empêche de')+small(620,120,'dépasser c.')+small(620,156,'Avec la relativité, elle vaut (γ − 1)mc²')+small(620,174,'et devient infinie à l\'approche de c.')+small(620,210,'Au LHC, un proton reçoit environ sept mille')+small(620,228,'fois son énergie de masse : il atteint')+small(620,246,'99,999999 % de c, jamais c.');
  else g+=small(0,Hh-64,'L\'énergie de mouvement (γ − 1)mc²')+small(0,Hh-46,'devient infinie à l\'approche de c :')+small(0,Hh-28,'aucune particule massive ne l\'atteint.');
  return svg(W,Hh,"Énergie de mouvement en fonction de la vitesse selon Newton et selon la relativité",g);};

FIG['rg6-cone']=n=>{
  const W=n?360:900,Hh=n?460:380;let g='';const cx=n?180:220,cy=n?190:170,h=n?140:140,rx=n?140:140,ry=n?30:32;
  g+=`<path d="M${cx-rx} ${cy-h} L${cx} ${cy} L${cx+rx} ${cy-h}" fill="var(--acc-ink)" opacity=".12"/><path d="M${cx-rx} ${cy+h} L${cx} ${cy} L${cx+rx} ${cy+h}" fill="var(--acc2)" opacity=".15"/>`;
  g+=`<line x1="${cx-rx}" y1="${cy-h}" x2="${cx+rx}" y2="${cy+h}" stroke="var(--acc-ink)" stroke-width="1.6"/><line x1="${cx+rx}" y1="${cy-h}" x2="${cx-rx}" y2="${cy+h}" stroke="var(--acc-ink)" stroke-width="1.6"/>`;
  g+=`<ellipse cx="${cx}" cy="${cy-h}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6"/><ellipse cx="${cx}" cy="${cy+h}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--acc-ink)" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#E0A800" stroke="var(--ink)"/>`+T(cx+10,cy+4,'ici, maintenant','font-size="12" font-weight="700" fill="var(--ink)"');
  g+=T(cx,cy-h*.55,'futur','font-size="13" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"')+T(cx,cy+h*.6,'passé','font-size="13" font-weight="700" text-anchor="middle" fill="var(--acc2-ink)"');
  g+=T(cx-rx-6,cy+4,'ailleurs','font-size="12" text-anchor="end" fill="var(--ink3)"')+T(cx+rx+6,cy+4,'ailleurs','font-size="12" fill="var(--ink3)"');
  g+=arrow(n?20:40,cy+h,n?20:40,cy-h,'var(--ink3)',1.2)+T(n?24:44,cy-h+4,'temps','font-size="11.5" fill="var(--ink3)"');
  if(!n)g+=lab(470,60,'Le cône de lumière')+small(470,84,'Les rayons lumineux qui partent d\'un événement')+small(470,102,'dessinent un cône dans l\'espace-temps.')+small(470,138,'Futur : ce que l\'événement peut influencer.')+small(470,156,'Passé : ce qui a pu l\'influencer.')+small(470,174,'Ailleurs : ce qui lui est causalement')+small(470,192,'inaccessible ; l\'ordre temporel de ces')+small(470,210,'événements dépend de l\'observateur.')+small(470,246,'Tous les observateurs s\'accordent sur la forme')+small(470,264,'du cône, parce que c est la même pour tous.')+small(20,Hh-8,'Schéma avec deux dimensions d\'espace ; la troisième est omise.');
  else g+=small(0,Hh-64,'Futur : ce que l\'événement peut influencer.')+small(0,Hh-46,'Passé : ce qui a pu l\'influencer.')+small(0,Hh-28,'Ailleurs : causalement inaccessible.');
  return svg(W,Hh,"Le cône de lumière d'un événement dans l'espace-temps",g);};

FIG['rg6-worldlines']=n=>{
  const W=n?360:900,Hh=n?460:340;let g='';const x0=n?40:80,yb=n?320:300,yt=40,xm=n?200:280;
  g+=arrow(x0,yb,x0,yt,'var(--ink3)',1.2)+arrow(x0,yb,n?W-20:440,yb,'var(--ink3)',1.2)+T(x0-6,yt+4,'t','font-size="12" text-anchor="end" fill="var(--ink3)"')+T(n?W-20:440,yb+16,'x','font-size="12" text-anchor="end" fill="var(--ink3)"');
  g+=`<line class="dr" x1="${x0+20}" y1="${yb}" x2="${x0+20}" y2="${yt+10}" stroke="var(--acc-ink)" stroke-width="3"/>`;
  const ym=(yb+yt+10)/2;g+=`<path class="dr" d="M${x0+20} ${yb} L${xm} ${f1(ym)} L${x0+20} ${yt+10}" fill="none" stroke="var(--acc2-ink)" stroke-width="3"/>`;
  for(let k=1;k<10;k++){const y=yb-(yb-yt-10)*k/10;g+=`<circle cx="${x0+20}" cy="${f1(y)}" r="3" fill="var(--acc-ink)"/>`;}
  for(let k=1;k<6;k++){const f=k/6,y=f<=.5?yb-(yb-ym)*f*2:ym-(ym-yt-10)*(f-.5)*2,x=f<=.5?x0+20+(xm-x0-20)*f*2:xm-(xm-x0-20)*(f-.5)*2;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="var(--acc2-ink)"/>`;}
  g+=T(x0+28,yt+14,'retrouvailles','font-size="11.5" fill="var(--ink)"')+T(x0+28,yb-6,'départ','font-size="11.5" fill="var(--ink)"')+T(xm+8,f1(ym+4),'demi-tour','font-size="11.5" fill="var(--ink)"');
  if(!n)g+=lab(500,60,'Les jumeaux dans l\'espace-temps')+T(500,86,'— resté sur Terre : 10 années','font-size="13" fill="var(--acc-ink)"')+T(500,106,'— voyageur à 0,8 c : 6 années','font-size="13" fill="var(--acc2-ink)"')+small(500,142,'Chaque point marque une année de temps')+small(500,160,'propre. Le trajet coudé paraît plus long')+small(500,178,'sur le dessin, mais il accumule moins')+small(500,196,'de temps.')+small(500,232,'En géométrie de Minkowski, la ligne')+small(500,250,'droite entre deux événements est celle')+small(500,268,'qui dure le plus.');
  else g+=T(0,Hh-82,'— sur Terre : 10 années','font-size="12.5" fill="var(--acc-ink)"')+T(0,Hh-62,'— voyageur à 0,8 c : 6 années','font-size="12.5" fill="var(--acc2-ink)"')+small(0,Hh-38,'La ligne droite est celle qui dure')+small(0,Hh-20,'le plus.');
  return svg(W,Hh,"Lignes d'univers des deux jumeaux dans un diagramme d'espace-temps",g);};

Object.assign(META,{
 'rg5-clock':{k:'Raisonnement',t:"L'horloge à lumière",c:"Un raisonnement de quelques lignes suffit à déduire la dilatation du temps des deux postulats : la lumière parcourt un chemin plus long à la même vitesse.",s:"Schéma de la plateforme"},
 'rg5-muons':{k:'Expérience',t:'Les muons qui arrivent trop nombreux',c:"Des particules qui devraient se désintégrer en haute atmosphère atteignent le sol, parce que leur temps s'écoule plus lentement que le nôtre.",s:"Frisch et Smith, American Journal of Physics (1963)"},
 'rg5-flights':{k:'Expérience',t:'Des horloges en avion',c:"Le tour du monde de quatre horloges atomiques a mesuré, à quelques dizaines de nanosecondes près, la combinaison des effets de la vitesse et de l'altitude.",s:"Hafele et Keating, Science (1972)"},
 'rg5-gps':{k:'Application',t:'Le GPS et la relativité',c:"Les horloges des satellites GPS avancent chaque jour de 38 microsecondes par rapport au sol. Le système compense cet écart dès la conception.",s:"N. Ashby, Living Reviews in Relativity (2003)"},
 'rg6-mass':{k:'Bilan',t:'La masse manquante',c:"Dans la fusion de l'hydrogène, le produit pèse moins que les ingrédients. La différence est rayonnée sous forme d'énergie.",s:"Schéma de la plateforme ; voir module 2, chapitre 2.1"},
 'rg6-gamma':{k:'Courbe',t:'Le mur de la lumière',c:"Plus une particule va vite, plus il faut d'énergie pour l'accélérer encore. La vitesse de la lumière est une limite qu'on approche sans l'atteindre.",s:"E = γmc² ; schéma"},
 'rg6-cone':{k:'Géométrie',t:'Le cône de lumière',c:"Le cône de lumière découpe l'espace-temps autour de chaque événement en passé, futur et « ailleurs ». C'est la structure causale de la relativité.",s:"Minkowski (1908) ; schéma"},
 'rg6-worldlines':{k:'Géométrie',t:'Le chemin le plus long',c:"Dans l'espace-temps, le jumeau qui ne bouge pas suit la ligne droite et vieillit le plus. Le paradoxe devient une question de géométrie.",s:"Schéma de la plateforme ; γ = 5/3 à 0,8 c"}
});
})();

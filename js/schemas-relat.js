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
})();

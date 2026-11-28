/* Partie 5 : mesure, décohérence, interprétations. Scènes et infographies. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
const arr=(x1,y1,x2,y2,col,w,extra)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.max(8,w*3.2),s=Math.max(4.5,w*1.9);
  const bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L,px=-Math.sin(a)*s,py=Math.cos(a)*s;
  return `<g ${extra||''}><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx+px)} ${f1(by+py)} L${f1(bx-px)} ${f1(by-py)} Z" fill="${col}"/></g>`;};
/* silhouette de chat générique, assis, vue de profil */
const cat=(x,y,s,col,lying)=>{if(lying)return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="11" fill="${col}"/><circle cx="36" cy="-4" r="10" fill="${col}"/><path d="M30 -12 L33 -22 L38 -13 Z M38 -13 L44 -21 L45 -10 Z" fill="${col}"/><path d="M-34 0 Q -52 2 -56 -6" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M33 -6 L37 -2 M37 -6 L33 -2" stroke="var(--card)" stroke-width="1.6"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0 Q -22 -34 -4 -42 Q 14 -46 18 -20 Q 20 -6 16 0 Z" fill="${col}"/><circle cx="2" cy="-52" r="13" fill="${col}"/><path d="M-9 -60 L-8 -74 L1 -63 Z M3 -63 L12 -74 L13 -60 Z" fill="${col}"/><path d="M16 -2 Q 34 -4 32 -24" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-2" cy="-54" r="1.8" fill="var(--card)"/><circle cx="7" cy="-54" r="1.8" fill="var(--card)"/></g>`;};

/* ---------- scènes ---------- */
SC.scenes.qa12=(r,W,Hh)=>{let g='';const y0=200;
  for(let k=0;k<9;k++){const x=120+k*120,amp=110*Math.exp(-k*.38);let d='';for(let y=60;y<=340;y+=3){const v=Math.cos((y-y0)/14)**2;d+=(y>60?' L':'M')+f1(x+v*amp*.35)+' '+y;}
    g+=`<path class="dr" style="animation-delay:${(k*.07).toFixed(2)}s" d="${d}" fill="none" stroke="${k<3?'var(--acc)':'#fff'}" stroke-width="${k<3?3:2}" opacity="${(1-k*.08).toFixed(2)}"/>`;}
  for(let i=0;i<70;i++){const x=300+r()*860,y=60+r()*280,a=r()*6.28;g+=`<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x+Math.cos(a)*10)}" y2="${f1(y+Math.sin(a)*10)}" stroke="var(--acc2)" stroke-width="2" opacity="${(.3+r()*.6).toFixed(2)}"/>`;}
  return g;};

/* ---------- 5.1 ---------- */
FIG['qa12-cat']=n=>{
  const W=n?360:900,Hh=n?470:330;let g='';
  const bx=n?10:30,by=n?18:40,bw=n?340:400,bh=n?210:230;
  g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`+T(bx+8,by-8,'boîte fermée','font-size="12" fill="var(--ink3)"');
  const ax=bx+40,ay=by+50;g+=`<circle cx="${ax}" cy="${ay}" r="10" fill="var(--acc2)"/>`+T(ax,ay+28,'atome','font-size="11.5" text-anchor="middle" fill="var(--ink3)"');
  g+=`<rect x="${ax+40}" y="${ay-14}" width="58" height="28" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`+T(ax+69,ay+4,'Geiger','font-size="11" text-anchor="middle" fill="var(--ink)"');
  g+=`<path d="M${ax+98} ${ay} L${ax+130} ${ay} L${ax+130} ${ay+40}" fill="none" stroke="var(--ink3)" stroke-width="1.5"/><rect x="${ax+122}" y="${ay+40}" width="16" height="30" fill="var(--ink3)"/>`+T(ax+150,ay+56,'marteau','font-size="11" fill="var(--ink3)"');
  g+=`<path d="M${ax+122} ${ay+120} L${ax+122} ${ay+96} L${ax+116} ${ay+86} L${ax+144} ${ay+86} L${ax+138} ${ay+96} L${ax+138} ${ay+120} Z" fill="var(--acc)" opacity=".5" stroke="var(--ink)" stroke-width="1.2"/>`+T(ax+150,ay+112,'poison','font-size="11" fill="var(--ink3)"');
  g+=cat(bx+bw-(n?70:90),by+bh-24,n?1:1.2,'var(--ink)');
  if(!n){const x0=bx+bw+40,yv=110,ym=230;
    g+=T(x0-10,175,'=','font-size="30" fill="var(--ink3)"');
    g+=`<g class="pop" style="animation-delay:.4s">`+T(x0+40,yv-40,'atome intact','font-size="13" font-weight="700" fill="var(--acc-ink)"')+cat(x0+80,yv+40,1,'var(--acc-ink)')+`</g>`;
    g+=T(x0+190,180,'+','font-size="30" text-anchor="middle" fill="var(--ink3)"');
    g+=`<g class="pop" style="animation-delay:.7s">`+T(x0+250,yv-40,'atome désintégré','font-size="13" font-weight="700" fill="var(--acc2-ink)"')+cat(x0+300,yv+30,1,'var(--acc2)',1)+`</g>`;
    g+=T(x0+30,ym+30,'chat vivant','font-size="12.5" fill="var(--ink2)"')+T(x0+250,ym+30,'chat mort','font-size="12.5" fill="var(--ink2)"');
    g+=small(bx,Hh-14,"Si l'équation de Schrödinger s'appliquait sans restriction, au bout d'une heure le contenu de la boîte serait dans les deux états à la fois.");}
  else{const y=by+bh+44;g+=T(10,y,'Après une heure, selon la théorie :','font-size="13" font-weight="700" fill="var(--ink)"');
    g+=`<g class="pop" style="animation-delay:.4s">`+cat(70,y+96,.9,'var(--acc-ink)')+T(70,y+124,'atome intact,','font-size="12" text-anchor="middle" fill="var(--acc-ink)"')+T(70,y+140,'chat vivant','font-size="12" text-anchor="middle" fill="var(--acc-ink)"')+`</g>`;
    g+=T(180,y+80,'+','font-size="28" text-anchor="middle" fill="var(--ink3)"');
    g+=`<g class="pop" style="animation-delay:.7s">`+cat(270,y+86,.9,'var(--acc2)',1)+T(270,y+124,'atome désintégré,','font-size="12" text-anchor="middle" fill="var(--acc2-ink)"')+T(270,y+140,'chat mort','font-size="12" text-anchor="middle" fill="var(--acc2-ink)"')+`</g>`;}
  return svg(W,Hh,"Le chat de Schrödinger : dispositif et superposition",g);};

FIG['qa12-env']=n=>{
  const W=n?360:900;let g='',Hh;const P=[['Isolé',0,'les deux chemins interfèrent'],['Quelques collisions',.45,'les franges pâlissent'],['Environnement normal',.98,'plus aucune frange']];
  const panel=(ox,oy,pw,ph,p,i)=>{let s=T(ox,oy+16,p[0],'font-size="14" font-weight="700" fill="var(--ink)"');const cy=oy+ph*.42,x1=ox+pw*.22,y1=cy-24,y2=cy+24;
    s+=`<circle cx="${x1}" cy="${y1}" r="9" fill="var(--acc)"/><circle cx="${x1}" cy="${y2}" r="9" fill="var(--acc)" opacity=".85"/>`;
    const nP=Math.round(p[1]*14);for(let k=0;k<nP;k++){const a=(k*137.5)%360*Math.PI/180,rr=24+(k%3)*10;const px=x1+Math.cos(a)*rr,py=cy+Math.sin(a)*rr*1.2;s+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="3" fill="var(--acc2)"/>`+arr(px,py,px+Math.cos(a)*14,py+Math.sin(a)*14,'var(--acc2)',1.2);}
    const sx=ox+pw*.55,sw=pw*.4,top=oy+34,bot=oy+ph-38;let d='';for(let y=top;y<=bot;y+=2){const u=(y-(top+bot)/2)/(bot-top)*2;const env=Math.exp(-u*u*2);const v=env*(1+(1-p[1])*Math.cos(u*16))/2;d+=(y>top?' L':'M')+f1(sx+v*sw)+' '+y;}
    s+=`<line x1="${sx}" y1="${top}" x2="${sx}" y2="${bot}" stroke="var(--ink3)"/><path class="dr" style="animation-delay:${(.2+i*.2).toFixed(1)}s" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.5"/>`;
    s+=`<line x1="${x1+12}" y1="${y1}" x2="${sx-6}" y2="${cy-6}" stroke="var(--ink3)" stroke-dasharray="3 4"/><line x1="${x1+12}" y1="${y2}" x2="${sx-6}" y2="${cy+6}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
    s+=T(ox,oy+ph-10,p[2],'font-size="12.5" fill="var(--ink2)"');return s;};
  if(!n){Hh=260;P.forEach((p,i)=>{g+=panel(10+i*300,0,270,250,p,i);if(i<2)g+=`<line x1="${295+i*300}" y1="20" x2="${295+i*300}" y2="240" stroke="var(--line)"/>`;});}
  else{Hh=3*210;P.forEach((p,i)=>{g+=panel(0,i*210,W,200,p,i);});}
  return svg(W,Hh,"Décohérence : l'environnement efface les interférences",g);};

FIG['qa12-fullerene']=n=>{
  const W=n?360:900,Hh=n?320:290;let g='';const L=n?44:70,R=W-(n?14:330),T0=24,B=Hh-(n?84:60);
  const X=p=>L+(R-L)*p,Y=v=>B-(B-T0)*v;
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [0,.5,1].forEach(v=>{g+=T(L-8,f1(Y(v)+4),v===1?'max':v===0?'0':'½','font-size="12" text-anchor="end" fill="var(--ink3)"');});
  let d='';for(let p=0;p<=1.001;p+=.01){d+=(p?' L':'M')+f1(X(p))+' '+f1(Y(Math.exp(-p*3.2)));}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="3"/>`;
  [[.02,.96],[.12,.70],[.25,.44],[.38,.30],[.55,.17],[.72,.10],[.9,.06]].forEach(([p,v],i)=>{g+=`<circle class="pop" style="animation-delay:${(.4+i*.08).toFixed(2)}s" cx="${f1(X(p))}" cy="${f1(Y(v))}" r="5" fill="var(--acc2)"/>`;});
  g+=T(f1((L+R)/2),B+28,'pression du gaz résiduel →','font-size="12.5" text-anchor="middle" fill="var(--ink3)"')+T(L-36,T0-8,'contraste des franges','font-size="12.5" fill="var(--ink3)"');
  if(!n){const lx=R+40;g+=lab(lx,50,'Fullerènes C₇₀')+small(lx,70,"70 atomes de carbone, environ 840 u")+lab(lx,120,'Chaque collision avec une','fill="var(--acc2-ink)"')+lab(lx,140,'molécule du gaz','fill="var(--acc2-ink)"')+small(lx,160,'emporte une trace du chemin suivi.')+lab(lx,210,'Décroissance exponentielle','fill="var(--acc-ink)"')+small(lx,230,"conforme à la théorie de la décohérence");}
  else{g+=small(0,Hh-38,"Points : allure schématique des mesures. Courbe :")+small(0,Hh-18,"décroissance exponentielle prévue par la théorie.");}
  return svg(W,Hh,"Décohérence par collisions : expérience des fullerènes de Vienne",g);};

FIG['qa12-border']=n=>{
  const it=[['Électron','1927',Math.log10(5.5e-4),'diffraction'],['Atome de sodium','1991',Math.log10(23),'interféromètre'],['Fullerène C₆₀','1999',Math.log10(720),'Vienne'],['Molécules géantes','2019',Math.log10(25000),'plus de 25 000 u'],['Cristal de 16 µg','2023',Math.log10(9.6e18),'≈ 10¹⁷ atomes, ETH']];
  const W=n?360:900;let g='',Hh;const lo=-4,hi=28;
  if(!n){Hh=290;const L=40,R=860,y=150,X=v=>L+(R-L)*(v-lo)/(hi-lo);
    g+=`<line class="dr" x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="var(--ink)" stroke-width="2.5"/>`;
    [-4,0,4,8,12,16,20,24,28].forEach(v=>{g+=`<line x1="${f1(X(v))}" y1="${y-5}" x2="${f1(X(v))}" y2="${y+5}" stroke="var(--ink)"/>`+T(f1(X(v)),y+24,'10'+String(v).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]),'font-size="12" text-anchor="middle" fill="var(--ink3)"');});
    g+=T(R,y+44,'masse en unités atomiques (u)','font-size="12" text-anchor="end" fill="var(--ink3)"');
    it.forEach((o,i)=>{const x=X(o[2]),up=i%2===0,ty=up?y-64:y+80,lx=x+[0,-50,0,70,0][i];g+=`<g class="pop" style="animation-delay:${(.2+i*.15).toFixed(2)}s"><circle cx="${f1(x)}" cy="${y}" r="8" fill="${i===4?'var(--acc2)':'var(--acc)'}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${f1(x)}" y1="${up?y-10:y+10}" x2="${f1(lx)}" y2="${up?ty+8:ty-30}" stroke="var(--ink3)"/>`+T(f1(lx),ty-18,esc(o[0])+' · '+o[1],'font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(f1(lx),ty,esc(o[3]),'font-size="12" text-anchor="middle" fill="var(--ink2)"')+`</g>`;});
    const xc=X(27.4);g+=`<g class="pop" style="animation-delay:1s">`+cat(xc,y-20,.55,'var(--ink3)')+T(xc,y-100,'un chat','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(xc,y-86,'≈ 10²⁷ u','font-size="12" text-anchor="middle" fill="var(--ink3)"')+`</g>`;
    g+=`<rect x="${f1(X(19.2))}" y="${y-8}" width="${f1(X(27)-X(19.2))}" height="16" fill="var(--ink3)" opacity=".12"/>`+T(f1((X(19.2)+X(27))/2),y+76,'territoire inexploré','font-size="12" font-style="italic" text-anchor="middle" fill="var(--ink3)"');}
  else{const rows=[...it,['Un chat','',27.4,'≈ 10²⁷ u : hors d\'atteinte']];Hh=rows.length*66+40;const X=v=>8+(W-16)*(v-lo)/(hi-lo);
    rows.forEach((o,i)=>{const y=i*66+20,last=i===rows.length-1;g+=`<g class="pop" style="animation-delay:${(.2+i*.12).toFixed(2)}s">`+T(0,y,esc(o[0])+(o[1]?' · '+o[1]:''),`font-size="13" font-weight="700" fill="${last?'var(--ink3)':'var(--ink)'}"`)+T(W,y,esc(o[3]),'font-size="11.5" text-anchor="end" fill="var(--ink2)"')+`<line x1="8" y1="${y+22}" x2="${W-8}" y2="${y+22}" stroke="var(--line)" stroke-width="3"/><line x1="8" y1="${y+22}" x2="${f1(X(o[2]))}" y2="${y+22}" stroke="${last?'var(--ink3)':i===4?'var(--acc2)':'var(--acc)'}" stroke-width="3"/><circle cx="${f1(X(o[2]))}" cy="${y+22}" r="6" fill="${last?'var(--card)':i===4?'var(--acc2)':'var(--acc)'}" stroke="var(--ink)" stroke-width="1.5"/></g>`;});
    g+=small(0,Hh-8,'Masse en u, échelle logarithmique.');}
  return svg(W,Hh,"Objets placés en superposition, du plus léger au plus lourd",g);};

Object.assign(META,{
 'qa12-cat':{k:'Expérience de pensée',t:'Le chat dans la boîte',c:"Schrödinger relie un atome radioactif à un chat par un mécanisme mortel. Si la théorie s'appliquait telle quelle, le chat serait dans une superposition de vivant et de mort. Il voulait montrer l'absurdité d'une lecture naïve.",s:"E. Schrödinger, Die Naturwissenschaften 23 (1935)"},
 'qa12-env':{k:'Mécanisme',t:"L'environnement observe",c:"Un objet est en superposition de deux positions. Chaque photon ou molécule qui le heurte emporte une information sur sa position. Plus il y a de témoins, plus les franges d'interférence s'effacent.",s:"Zeh (1970) ; Zurek (1981, 1991)"},
 'qa12-fullerene':{k:'Expérience',t:'Du gaz dans l’interféromètre',c:"À Vienne, des molécules de fullerène traversent un interféromètre où l'on laisse entrer un peu de gaz. Plus la pression augmente, plus le contraste des franges chute, exactement comme le prévoit la théorie.",s:"Hornberger et al., Phys. Rev. Lett. 90, 160401 (2003) ; tracé schématique"},
 'qa12-border':{k:'Échelle',t:'Jusqu’où va la superposition ?',c:"Les objets placés dans une superposition sont de plus en plus massifs. Aucune limite n'a été trouvée, mais un écart immense sépare encore le record de 2023 d'un chat.",s:"Davisson-Germer (1927) ; Keith et al. (1991) ; Arndt et al. (1999) ; Fein et al. (2019) ; Bild et al., Science 380, 274 (2023)"}
});

/* ---------- 5.2 ---------- */
SC.scenes.qa13=(r,W,Hh)=>{let g='';const br=(x,y,dy,lvl,del)=>{if(lvl>4)return;const x2=x+200,ya=y-dy,yb=y+dy;
    g+=`<path class="dr" style="animation-delay:${del.toFixed(2)}s" d="M${x} ${y} C ${x+90} ${y} ${x+110} ${ya} ${x2} ${ya}" fill="none" stroke="${lvl%2?'#fff':'var(--acc)'}" stroke-width="${5-lvl}" opacity="${(1-lvl*.12).toFixed(2)}"/><path class="dr" style="animation-delay:${del.toFixed(2)}s" d="M${x} ${y} C ${x+90} ${y} ${x+110} ${yb} ${x2} ${yb}" fill="none" stroke="${lvl%2?'#fff':'var(--acc)'}" stroke-width="${5-lvl}" opacity="${(1-lvl*.12).toFixed(2)}"/>`;
    br(x2,ya,dy/2,lvl+1,del+.25);br(x2,yb,dy/2,lvl+1,del+.25);};
  g+=`<circle cx="160" cy="200" r="12" fill="var(--acc2)"/>`;br(170,200,96,0,.1);return g;};

const TICK='<circle r="7" fill="var(--acc-ink)"/>',CROSS='<circle r="7" fill="none" stroke="var(--ink3)" stroke-width="1.6"/>',HALF='<path d="M0 -7 A7 7 0 0 1 0 7 Z" fill="var(--acc2)"/><circle r="7" fill="none" stroke="var(--acc2)" stroke-width="1.6"/>';
FIG['qa13-map']=n=>{
  const cols=['ψ est réelle','effondrement','un seul résultat','déterministe','change la théorie'];
  const rows=[['Copenhague',[0,1,1,0,0]],['Everett (mondes multiples)',[1,0,0,1,0]],['Bohm (onde pilote)',[1,0,1,1,.5]],['Effondrement objectif',[1,1,1,0,1]],['QBism',[0,.5,1,0,0]],['Relationnelle (Rovelli)',[.5,.5,.5,0,0]]];
  const sym=v=>v===1?TICK:v===0?CROSS:HALF;const W=n?360:900;let g='',Hh;
  if(!n){Hh=rows.length*46+120;const x0=250,cw=(W-x0-10)/cols.length;
    cols.forEach((c,j)=>{g+=T(f1(x0+cw*j+cw/2),34,esc(c),'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"');});
    rows.forEach((r,i)=>{const y=70+i*46;g+=`<g class="pop" style="animation-delay:${(i*.1).toFixed(1)}s">`+(i%2?'':`<rect x="0" y="${y-22}" width="${W}" height="46" fill="var(--bg2)"/>`)+T(10,y+5,esc(r[0]),'font-size="14" font-weight="700" fill="var(--ink)"');
      r[1].forEach((v,j)=>{g+=`<g transform="translate(${f1(x0+cw*j+cw/2)} ${y})">${sym(v)}</g>`;});g+=`</g>`;});
    const ly=Hh-22;g+=`<g transform="translate(14 ${ly-4})">${TICK}</g>`+T(28,ly,'oui','font-size="12.5" fill="var(--ink2)"')+`<g transform="translate(84 ${ly-4})">${CROSS}</g>`+T(98,ly,'non','font-size="12.5" fill="var(--ink2)"')+`<g transform="translate(154 ${ly-4})">${HALF}</g>`+T(168,ly,"nuancé (relatif à l'observateur, à l'agent, ou ajout de variables)",'font-size="12.5" fill="var(--ink2)"');}
  else{const short=['ψ réelle','effondr.','résultat unique','détermin.','change la théorie'];Hh=rows.length*86+60;
    rows.forEach((r,i)=>{const y=i*86+20;g+=`<g class="pop" style="animation-delay:${(i*.08).toFixed(2)}s">`+T(0,y,esc(r[0]),'font-size="14" font-weight="700" fill="var(--ink)"');
      r[1].forEach((v,j)=>{const x=6+j*70;g+=`<g transform="translate(${x+8} ${y+24})">${sym(v)}</g>`+T(x,y+50,esc(short[j].split(' ')[0]),'font-size="10.5" fill="var(--ink3)"')+(short[j].split(' ')[1]?T(x,y+63,esc(short[j].split(' ').slice(1).join(' ')),'font-size="10.5" fill="var(--ink3)"'):'');});g+=`</g>`;});
    const ly=Hh-14;g+=`<g transform="translate(8 ${ly-4})">${TICK}</g>`+T(20,ly,'oui','font-size="12" fill="var(--ink2)"')+`<g transform="translate(66 ${ly-4})">${CROSS}</g>`+T(78,ly,'non','font-size="12" fill="var(--ink2)"')+`<g transform="translate(124 ${ly-4})">${HALF}</g>`+T(136,ly,'nuancé','font-size="12" fill="var(--ink2)"');}
  return svg(W,Hh,"Tableau comparatif des interprétations de la mécanique quantique",g);};

FIG['qa13-survey']=n=>{
  const d=[['Copenhague',36],['Épistémiques (dont QBism)',17],['Everett',15],['Bohm',7]];const W=n?360:900;let g='',Hh;
  if(!n){Hh=290;const x0=250,x1=640,bw=x1-x0;d.forEach((o,i)=>{const y=30+i*50,w=bw*o[1]/40;g+=T(x0-14,y+22,esc(o[0]),'font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)"')+`<rect class="pop" style="animation-delay:${(i*.12).toFixed(2)}s" x="${x0}" y="${y}" width="${f1(w)}" height="30" fill="${i?'var(--acc)':'var(--acc-ink)'}"/>`+T(f1(x0+w+10),y+22,o[1]+' %','class="tt" font-size="22" fill="var(--ink)"');});
    g+=small(x0,250,'Le reste se répartit entre d\'autres interprétations, ou aucune.');
    const bx=700;g+=`<rect x="${bx}" y="30" width="180" height="200" fill="var(--bg2)"/>`+T(bx+90,110,'24 %','class="tt" font-size="56" text-anchor="middle" fill="var(--acc2-ink)"')+T(bx+90,140,'se disent sûrs que','font-size="13" text-anchor="middle" fill="var(--ink)"')+T(bx+90,158,'leur interprétation','font-size="13" text-anchor="middle" fill="var(--ink)"')+T(bx+90,176,'est la bonne','font-size="13" text-anchor="middle" fill="var(--ink)"');}
  else{Hh=380;d.forEach((o,i)=>{const y=10+i*62,w=(W-60)*o[1]/40;g+=T(0,y+14,esc(o[0]),'font-size="13.5" font-weight="700" fill="var(--ink)"')+`<rect class="pop" style="animation-delay:${(i*.12).toFixed(2)}s" x="0" y="${y+22}" width="${f1(w)}" height="22" fill="${i?'var(--acc)':'var(--acc-ink)'}"/>`+T(f1(w+8),y+40,o[1]+' %','class="tt" font-size="19" fill="var(--ink)"');});
    g+=`<rect x="0" y="266" width="${W}" height="70" fill="var(--bg2)"/>`+T(14,314,'24 %','class="tt" font-size="40" fill="var(--acc2-ink)"')+T(110,298,'se disent sûrs que leur','font-size="13" fill="var(--ink)"')+T(110,316,'interprétation est la bonne','font-size="13" fill="var(--ink)"')+small(0,Hh-14,'Le reste : autres interprétations, ou aucune.');}
  return svg(W,Hh,"Interprétations préférées des physiciens, enquête Nature 2025",g);};

FIG['qa13-everett']=n=>{
  const W=n?360:900,Hh=n?360:300;let g='';const x0=n?20:60,ym=Hh/2-10,L=n?100:220;
  const person=(x,y,col,sc)=>`<g transform="translate(${x} ${y}) scale(${sc||1})"><circle cx="0" cy="-26" r="8" fill="${col}"/><path d="M-9 0 L-9 -12 Q -9 -17 -4 -17 L4 -17 Q 9 -17 9 -12 L9 0 Z" fill="${col}"/></g>`;
  g+=`<circle cx="${x0}" cy="${ym}" r="9" fill="var(--acc2)"/>`+T(x0,ym+28,'spin','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  g+=person(x0+(n?52:90),ym+10,'var(--ink)')+T(x0+(n?52:90),ym+30,'observatrice','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  const bx=x0+(n?90:150);[[-1,'↑','var(--acc-ink)'],[1,'↓','var(--acc2)']].forEach(([s,t,col],i)=>{const y2=ym+s*(n?90:90);
    g+=`<path class="dr" style="animation-delay:${.3+i*.1}s" d="M${bx} ${ym} C ${bx+L*.4} ${ym} ${bx+L*.5} ${y2} ${bx+L} ${y2}" fill="none" stroke="${col}" stroke-width="3.5"/>`;
    g+=`<g class="pop" style="animation-delay:${.8+i*.1}s">`+person(bx+L+30,y2+10,col)+T(bx+L+56,y2+2,'voit '+t,'font-size="15" font-weight="700" fill="'+col+'"')+`</g>`;});
  if(!n){const tx=bx+L+150;g+=lab(tx,60,'Pas d\'effondrement')+small(tx,80,"L'équation de Schrödinger s'applique toujours.")+lab(tx,130,'Deux branches','fill="var(--acc-ink)"')+small(tx,150,"L'observatrice s'intrique avec le spin. La")+small(tx,170,'décohérence rend les branches indépendantes.')+lab(tx,220,'Le problème des probabilités','fill="var(--acc2-ink)"')+small(tx,240,'Si tout arrive, que signifie « 50 % » ?');}
  else{g+=small(0,Hh-38,"Pas d'effondrement : l'observatrice s'intrique")+small(0,Hh-18,'avec le spin. Chaque branche voit un résultat.');}
  return svg(W,Hh,"Interprétation d'Everett : la mesure crée deux branches",g);};

FIG['qa13-bohm']=n=>{
  const W=n?360:900,Hh=n?440:330;let g='';
  /* calcul des trajectoires de Bohm (ħ = m = 1) pour deux paquets gaussiens */
  const s0=.5,dd=8,Tm=30,steps=900,dt=Tm/steps;
  const psiV=(x,t)=>{let re=0,im=0,dre=0,dim=0;[-dd,dd].forEach(xk=>{const sr=s0,si=t/(2*s0);/* σ(t)=s0+i t/(2 s0) */
      const den=4*s0*(sr*sr+si*si);const u=x-xk;/* exponent = -u²/(4 s0 σ) = -u²(sr - i si)/(4 s0 |σ|²) */
      const er=-u*u*sr/den,ei=u*u*si/den;const amp=Math.exp(er)/Math.pow(sr*sr+si*si,.25);const ph=ei-.5*Math.atan2(si,sr);
      const pr=amp*Math.cos(ph),pi=amp*Math.sin(ph);re+=pr;im+=pi;
      /* dérivée : ψ·(-2u(sr - i si)/den) */
      const fr=-2*u*sr/den,fi=2*u*si/den;dre+=pr*fr-pi*fi;dim+=pr*fi+pi*fr;});
    const n2=re*re+im*im;return (re*dim-im*dre)/Math.max(n2,1e-300);};
  const starts=[];const q=[.08,.16,.25,.34,.43,.5,.57,.66,.75,.84,.92];const inv=p=>{/* quantile approx gaussienne */const a=p<.5?-1:1,pp=p<.5?p:1-p;const t=Math.sqrt(-2*Math.log(pp));return a*(t-(2.515517+.802853*t+.010328*t*t)/(1+1.432788*t+.189269*t*t+.001308*t*t*t));};
  [-dd,dd].forEach(xk=>q.forEach(p=>starts.push(xk-inv(p)*s0)));
  const x0=n?20:60,x1=W-(n?20:280),y0=n?50:40,y1=Hh-(n?110:40),Xr=54,X=x=>(x0+x1)/2+x/Xr*(x1-x0)/2,Y=t=>y0+(y1-y0)*t/Tm;
  g+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--ink)" stroke-width="4"/>`;[-dd,dd].forEach(xk=>{g+=`<rect x="${f1(X(xk)-5)}" y="${y0-4}" width="10" height="8" fill="var(--card)"/>`;});
  starts.forEach((xs,i)=>{let x=xs,d=`M${f1(X(x))} ${f1(Y(0))}`;for(let k=1;k<=steps;k++){const t=k*dt;x+=psiV(x,t-dt/2)*dt;if(k%6===0)d+=` L${f1(Math.max(x0,Math.min(x1,X(x))))} ${f1(Y(t))}`;}
    g+=`<path class="dr" style="animation-delay:${(i*.03).toFixed(2)}s" d="${d}" fill="none" stroke="${xs<0?'var(--acc-ink)':'var(--acc2)'}" stroke-width="1.6" opacity=".9"/>`;});
  g+=`<line x1="${x0}" y1="${y1+6}" x2="${x1}" y2="${y1+6}" stroke="var(--ink3)"/>`+T((x0+x1)/2,y1+24,'écran','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(x0,y0-12,'deux fentes','font-size="12" fill="var(--ink3)"');
  if(!n){const tx=x1+30;g+=lab(tx,70,'Des trajectoires réelles')+small(tx,90,'Chaque particule passe par une seule')+small(tx,110,"fente ; l'onde, par les deux, la guide.")+lab(tx,160,'Elles ne se croisent jamais','fill="var(--acc-ink)"')+small(tx,180,'Celles de la fente de gauche restent')+small(tx,200,'à gauche, celles de droite à droite.')+lab(tx,250,'Elles se regroupent en franges','fill="var(--acc2-ink)"')+small(tx,270,'Résultat : la figure d\'interférence.');}
  else{g+=small(0,Hh-66,"Chaque particule passe par une seule fente ;")+small(0,Hh-46,"l'onde, par les deux, la guide. Les trajectoires")+small(0,Hh-26,"ne se croisent jamais et se regroupent en franges.");}
  return svg(W,Hh,"Trajectoires de Bohm à travers deux fentes",g);};

Object.assign(META,{
 'qa13-map':{k:'Comparatif',t:'Six manières de lire la même théorie',c:"Chaque interprétation répond différemment à quelques questions simples. Toutes font les mêmes prédictions dans les expériences actuelles, à l'exception des modèles d'effondrement objectif, qui modifient la théorie et peuvent être testés.",s:"Synthèse de la plateforme, d'après la Stanford Encyclopedia of Philosophy et Schlosshauer, Rev. Mod. Phys. 76 (2004)"},
 'qa13-survey':{k:'Enquête',t:'Ce que pensent les physiciens',c:"Nature a interrogé plus de 1 100 chercheurs, surtout des physiciens, pour le centenaire de la mécanique quantique. Aucune interprétation n'est majoritaire, et peu de répondants se disent certains de la leur.",s:"E. Gibney, Nature 643, 1175 (2025)"},
 'qa13-everett':{k:'Mécanisme',t:'Une mesure, deux branches',c:"Chez Everett, la mesure ne réduit rien. L'appareil et l'observatrice s'intriquent avec le système, et chaque résultat se réalise dans une branche, qui ignore l'autre.",s:"H. Everett, Rev. Mod. Phys. 29, 454 (1957)"},
 'qa13-bohm':{k:'Calcul',t:'Les trajectoires de l’onde pilote',c:"Trajectoires de Bohm calculées pour 22 particules passant par deux fentes. Leurs positions de départ suivent la distribution |ψ|². Chacune suit une courbe bien définie, et l'ensemble reconstitue les franges d'interférence.",s:"Calcul de la plateforme (paquets gaussiens, unités réduites), d'après Philippidis, Dewdney et Hiley (1979)"}
});
})();

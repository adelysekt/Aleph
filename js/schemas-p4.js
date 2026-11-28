/* Partie 4 : intrication. Scènes et infographies des chapitres 4.1 et 4.2. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
/* flèche : trait + pointe pleine (pas de <marker>, pour éviter les identifiants en double) */
const arr=(x1,y1,x2,y2,col,w,extra)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.max(8,w*3.2),s=Math.max(4.5,w*1.9);
  const bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L,px=-Math.sin(a)*s,py=Math.cos(a)*s;
  return `<g ${extra||''}><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx+px)} ${f1(by+py)} L${f1(bx-px)} ${f1(by-py)} Z" fill="${col}"/></g>`;};
/* boîte à plusieurs lignes */
const boxL=(x,y,w,h,lines,o)=>{o=o||{};let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.fill||'var(--card)'}" stroke="${o.stroke||'var(--ink)'}" stroke-width="${o.sw||1.5}" ${o.dash?`stroke-dasharray="${o.dash}"`:''}/>`;
  const lh=o.lh||18,y0=y+h/2-(lines.length-1)*lh/2+5;
  lines.forEach((l,i)=>{const b=i===0&&o.head;g+=T(x+w/2,f1(y0+i*lh),esc(l),`text-anchor="middle" font-size="${b?14:13}" ${b?'font-weight="700"':''} fill="${o.ink||(b?'var(--ink)':'var(--ink2)')}"`);});return g;};

/* ---------- scènes ---------- */
SC.scenes.qa10=(r,W,Hh)=>{let g='';const cy=200;
  for(let i=0;i<4;i++)g+=`<circle class="dr" style="animation-delay:${(i*.12).toFixed(2)}s" cx="600" cy="${cy}" r="${16+i*16}" fill="none" stroke="#fff" stroke-width="1.5" opacity="${(.7-i*.15).toFixed(2)}"/>`;
  g+=`<circle cx="600" cy="${cy}" r="10" fill="var(--acc2)"/>`;
  let d1='',d2='';for(let x=0;x<=420;x+=3){const env=Math.sin(Math.PI*x/420),y=Math.sin(x/14)*26*env;d1+=(x?' L':'M')+f1(600-x-30)+' '+f1(cy+y);d2+=(x?' L':'M')+f1(630+x)+' '+f1(cy-y);}
  g+=`<path class="dr" style="animation-delay:.3s" d="${d1}" fill="none" stroke="var(--acc)" stroke-width="3"/><path class="dr" style="animation-delay:.3s" d="${d2}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;
  [[150,1],[1050,-1]].forEach(([x,s],i)=>{g+=`<circle class="pop" style="animation-delay:${.8+i*.1}s" cx="${x}" cy="${cy}" r="16" fill="#fff"/>`;
    g+=`<path class="dr" style="animation-delay:${1+i*.1}s" d="M${x} ${cy-60*s} L${x} ${cy+60*s}" stroke="var(--acc)" stroke-width="4"/><path class="pop" style="animation-delay:${1.3+i*.1}s" d="M${x} ${cy-74*s} L${x-10} ${cy-56*s} L${x+10} ${cy-56*s} Z" fill="var(--acc)"/>`;});
  g+=`<path d="M80 ${cy+110} L220 ${cy+110}" stroke="#fff" stroke-width="1" stroke-dasharray="4 5" opacity=".6"/><path d="M980 ${cy+110} L1120 ${cy+110}" stroke="#fff" stroke-width="1" stroke-dasharray="4 5" opacity=".6"/>`;
  return g;};

/* ---------- 4.1 ---------- */
FIG['qa10-setup']=n=>{
  const W=n?360:900,Hh=n?470:330;let g='';
  const cy=n?96:96,cx=W/2,xa=n?40:110,xb=W-(n?40:110);
  g+=T(xa,cy-46,'Alice','class="tl" font-size="15" text-anchor="middle" fill="var(--ink)"')+T(xb,cy-46,'Bob','class="tl" font-size="15" text-anchor="middle" fill="var(--ink)"');
  g+=`<circle cx="${cx}" cy="${cy}" r="13" fill="var(--acc2)"/>`+T(cx,cy+34,'source','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  g+=arr(cx-18,cy,xa+20,cy,'var(--ink)',2.5,'class="dr"')+arr(cx+18,cy,xb-20,cy,'var(--ink)',2.5,'class="dr"');
  g+=`<circle class="pop" style="animation-delay:.6s" cx="${xa}" cy="${cy}" r="11" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="1.5"/><circle class="pop" style="animation-delay:.6s" cx="${xb}" cy="${cy}" r="11" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="1.5"/>`;
  g+=T(xa,cy+30,'particule 1','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(xb,cy+30,'particule 2','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  if(!n){
    const y1=180,y2=244,xl=40,xr=520;
    g+=`<line x1="${xl}" y1="150" x2="${W-40}" y2="150" stroke="var(--line)"/>`;
    [[y1,'Alice mesure la position x₁','Bob connaît x₂ = x₁ − L'],[y2,"Alice mesure l'impulsion p₁",'Bob connaît p₂ = −p₁']].forEach(([y,a,b],i)=>{
      g+=`<g class="pop" style="animation-delay:${.9+i*.25}s">`+T(xl,y,esc(a),'font-size="15" font-weight="600" fill="var(--ink)"')+arr(xl+300,y-5,xr-20,y-5,'var(--acc-ink)',2.5)+T(xr,y,esc(b),'class="fm" font-size="16" font-weight="700" fill="var(--acc-ink)"')+T(xr,y+20,'sans avoir touché la particule 2','font-size="12.5" fill="var(--ink3)"')+`</g>`;});
    g+=small(xl,Hh-14,"Conclusion d'EPR : x₂ et p₂ ont chacun une valeur réelle, ce que la fonction d'onde ne décrit pas.");
  }else{
    let y=176;g+=`<line x1="0" y1="146" x2="${W}" y2="146" stroke="var(--line)"/>`;
    [["Alice mesure la position x₁",'Bob connaît x₂ = x₁ − L'],["Alice mesure l'impulsion p₁",'Bob connaît p₂ = −p₁']].forEach(([a,b],i)=>{
      g+=`<g class="pop" style="animation-delay:${.9+i*.25}s">`+T(0,y,esc(a),'font-size="14.5" font-weight="600" fill="var(--ink)"')+arr(14,y+10,14,y+40,'var(--acc-ink)',2.5)+T(30,y+34,esc(b),'class="fm" font-size="16" font-weight="700" fill="var(--acc-ink)"')+T(30,y+54,'sans avoir touché la particule 2','font-size="12.5" fill="var(--ink3)"')+`</g>`;y+=100;});
    g+=small(0,Hh-50,"Conclusion d'EPR : x₂ et p₂ ont chacun")+small(0,Hh-30,"une valeur réelle, ce que la fonction")+small(0,Hh-10,"d'onde ne décrit pas.");
  }
  return svg(W,Hh,"Expérience de pensée EPR : deux particules corrélées en position et en impulsion",g);};

FIG['qa10-logic']=n=>{
  const W=n?360:900;let g='',Hh;
  const P=[["Corrélations parfaites","prédites par la théorie","elle-même"],["Localité","rien de ce que fait Alice","ne change la particule de Bob"],["Critère de réalité","prédire sans perturber","⇒ élément de réalité"]];
  if(!n){Hh=364;const bw=262,bh=86,xs=[20,319,618];
    P.forEach((p,i)=>{g+=`<g class="pop" style="animation-delay:${i*.15}s">`+boxL(xs[i],16,bw,bh,p,{head:1})+`</g>`;g+=arr(xs[i]+bw/2,16+bh,i===0?300:i===1?450:600,150,'var(--ink3)',1.8,'class="dr"');});
    g+=`<g class="pop" style="animation-delay:.6s">`+boxL(210,154,480,50,["x₂ et p₂ ont tous deux une valeur réelle"],{head:1,lh:18})+`</g>`;
    g+=arr(450,204,450,236,'var(--ink3)',1.8,'class="dr"');
    g+=`<g class="pop" style="animation-delay:.8s">`+boxL(210,240,480,50,["Or ψ ne peut leur donner une valeur à la fois"],{head:0})+`</g>`;
    g+=arr(450,290,450,310,'var(--ink3)',1.8);
    g+=`<g class="pop" style="animation-delay:1s">`+boxL(250,312,400,40,["La mécanique quantique est incomplète"],{head:1,fill:'var(--acc)',stroke:'var(--acc-ink)',ink:'var(--on-acc)'})+`</g>`;
    g+=`<path class="dr" style="animation-delay:1.1s" d="M${618+bw-30} ${16+bh} L${618+bw-30} 236 L700 236" fill="none" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="5 5"/>`;
    g+=T(706,262,'Bohr conteste ce point :','font-size="13" font-weight="700" fill="var(--acc2-ink)"')+T(706,280,'le choix de la mesure','font-size="13" fill="var(--acc2-ink)"')+T(706,298,'fait partie du phénomène','font-size="13" fill="var(--acc2-ink)"');
  }else{const bw=W,bh=70;let y=4;Hh=0;
    P.forEach((p,i)=>{g+=`<g class="pop" style="animation-delay:${i*.15}s">`+boxL(0,y,bw,bh,p,{head:1,lh:17})+`</g>`;y+=bh+(i<2?8:0);});
    g+=arr(W/2,y,W/2,y+26,'var(--ink3)',1.8);y+=30;
    g+=boxL(0,y,bw,46,["x₂ et p₂ ont tous deux","une valeur réelle"],{head:1,lh:17});y+=46;g+=arr(W/2,y,W/2,y+24,'var(--ink3)',1.8);y+=28;
    g+=boxL(0,y,bw,46,["Or ψ ne peut leur donner","une valeur à la fois"],{lh:17});y+=46;g+=arr(W/2,y,W/2,y+24,'var(--ink3)',1.8);y+=28;
    g+=boxL(0,y,bw,46,["La mécanique quantique","est incomplète"],{head:1,lh:17,fill:'var(--acc)',stroke:'var(--acc-ink)',ink:'var(--on-acc)'});y+=46;
    g+=T(0,y+28,'Bohr conteste le critère de réalité : le choix','font-size="13" fill="var(--acc2-ink)"')+T(0,y+46,'de la mesure fait partie du phénomène.','font-size="13" fill="var(--acc2-ink)"');Hh=y+56;}
  return svg(W,Hh,"Structure logique de l'argument EPR",g);};

FIG['qa10-bohm']=n=>{
  const W=n?360:900,rh=n?150:110;let g='';const Hh=n?rh*2+120:rh*2+80;
  const spin=(x,y,ang,col,delay)=>{const a=ang*Math.PI/180,L=n?26:30,dx=Math.sin(a)*L,dy=-Math.cos(a)*L;
    return `<circle cx="${x}" cy="${y}" r="${n?20:22}" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`+arr(x-dx,y-dy,x+dx,y+dy,col,3.5,`class="pop" style="animation-delay:${delay}s"`);};
  const rows=[['selon z','↑','↓',0,180],['selon x','→','←',90,270]];
  rows.forEach((r,i)=>{const y=(n?40:46)+i*rh,cx=W/2,xa=n?44:170,xb=W-(n?44:170);
    g+=T(0,y-(n?24:20),'Alice mesure '+r[0],'class="tl" font-size="14.5" fill="var(--ink)"');
    g+=`<circle cx="${cx}" cy="${y+18}" r="8" fill="var(--acc2)"/>`+`<line class="dr" x1="${cx-12}" y1="${y+18}" x2="${xa+28}" y2="${y+18}" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="4 4"/><line class="dr" x1="${cx+12}" y1="${y+18}" x2="${xb-28}" y2="${y+18}" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    g+=spin(xa,y+18,r[3],'var(--acc-ink)',.4+i*.3)+spin(xb,y+18,r[4],'var(--acc2)',.7+i*.3);
    if(!n){g+=T(xa-40,y+26,'A','font-size="13" text-anchor="end" fill="var(--ink3)"')+T(xb+40,y+12,'B trouve l\'opposé','font-size="14" font-weight="700" fill="var(--acc2-ink)"')+T(xb+40,y+30,'à coup sûr','font-size="13" fill="var(--ink2)"');}
    else{g+=T(xa,y+58,'A','font-size="13" text-anchor="middle" fill="var(--ink3)"')+T(xb,y+58,'B : l\'opposé, à coup sûr','font-size="13" text-anchor="end" font-weight="700" fill="var(--acc2-ink)"');}
  });
  const yb=Hh-(n?52:40);g+=`<line x1="0" y1="${yb-26}" x2="${W}" y2="${yb-26}" stroke="var(--line)"/>`;
  if(!n){g+=T(0,yb,"Mais si Alice mesure selon x et Bob selon z, Bob obtient ↑ ou ↓ au hasard, 50 % / 50 %.",'font-size="14" fill="var(--ink)"')+small(0,yb+22,'État singulet de deux spins ½ (Bohm, 1951) : le spin total est nul, quelle que soit la direction.');}
  else{g+=T(0,yb,"Si Alice mesure x et Bob z : 50 % / 50 %.",'font-size="14" fill="var(--ink)"')+small(0,yb+20,'État singulet, version de Bohm (1951).');}
  return svg(W,Hh,"Version de Bohm : deux spins opposés dans toutes les directions",g);};

FIG['qa10-gloves']=n=>{
  const W=n?360:900;let g='',Hh;
  const glove=(x,y,s,left,col)=>{const k=left?1:-1,p=`M${x-14*s} ${y+30*s} L${x-14*s} ${y-8*s} Q ${x-14*s} ${y-26*s} ${x} ${y-26*s} Q ${x+14*s} ${y-26*s} ${x+14*s} ${y-8*s} L${x+14*s} ${y+30*s} Z`;
    const th=`<ellipse cx="${f1(x+k*19*s)}" cy="${f1(y+4*s)}" rx="${f1(6*s)}" ry="${f1(13*s)}" transform="rotate(${-k*28} ${f1(x+k*19*s)} ${f1(y+4*s)})" fill="${col}"/>`;
    return th+`<path d="${p}" fill="${col}"/>`;};
  const boxS=(x,y,w,h,open)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`+(open?`<path d="M${x} ${y} L${x+w*.2} ${y-h*.35} L${x+w*1.2} ${y-h*.35} L${x+w} ${y}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--ink3)" opacity=".18"/>`);
  const panelA=(ox,oy,pw)=>{let p=lab(ox,oy,'Deux gants, deux boîtes')+small(ox,oy+20,'corrélation classique');const bw=86,bh=86,y=oy+62;
    p+=boxS(ox+10,y,bw,bh,1)+`<g class="pop" style="animation-delay:.4s">${glove(ox+10+bw/2,y+bh/2+2,1.1,1,'var(--acc)')}</g>`;
    p+=boxS(ox+pw-bw-10,y,bw,bh,0)+T(ox+pw-bw/2-10,y+bh/2+10,'?','font-size="30" text-anchor="middle" font-weight="700" fill="var(--ink2)"');
    p+=T(ox+10,y+bh+30,'Gant gauche ici ⇒ gant droit là-bas.','font-size="13.5" font-weight="600" fill="var(--ink)"')+small(ox+10,y+bh+50,"La propriété existait avant l'ouverture.");return p;};
  const panelB=(ox,oy,pw)=>{let p=lab(ox,oy,'Deux spins intriqués','fill="var(--acc-ink)"')+small(ox,oy+20,'corrélation quantique');const y=oy+105,xa=ox+52,xb=ox+pw-52;
    [xa,xb].forEach((x,i)=>{p+=`<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="var(--acc-ink)" stroke-width="2"/>`;
      [0,90,180,270].forEach((a,k)=>{const r=a*Math.PI/180;p+=`<line class="dr" style="animation-delay:${(.3+k*.08+i*.1).toFixed(2)}s" x1="${x}" y1="${y}" x2="${f1(x+Math.sin(r)*24)}" y2="${f1(y-Math.cos(r)*24)}" stroke="var(--acc-ink)" stroke-width="1.5" opacity=".55"/>`;});p+=T(x,y+56,'axe non défini','font-size="12" text-anchor="middle" fill="var(--ink3)"');});
    p+=`<path class="dr" d="M${xa+36} ${y} Q ${(xa+xb)/2} ${y-34} ${xb-36} ${y}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    p+=T(ox+10,oy+190,'Opposés selon z, opposés selon x…','font-size="13.5" font-weight="600" fill="var(--ink)"')+small(ox+10,oy+210,'mais on ne peut mesurer qu\'un seul axe à la fois.');return p;};
  if(!n){Hh=330;g+=panelA(20,24,380)+`<line x1="450" y1="20" x2="450" y2="236" stroke="var(--line)"/>`+panelB(490,24,380);
    g+=`<rect x="20" y="258" width="860" height="56" fill="var(--acc)" opacity=".14"/>`+T(36,282,"EPR : les spins aussi doivent porter des « gants » cachés, des valeurs fixées dès la source.",'font-size="14" font-weight="600" fill="var(--ink)"')+T(36,302,"Bell (1964) montrera que cette hypothèse a des conséquences testables. Suite au chapitre 4.2.",'font-size="13" fill="var(--ink2)"');}
  else{Hh=560;g+=panelA(0,20,W)+`<line x1="0" y1="236" x2="${W}" y2="236" stroke="var(--line)"/>`+panelB(0,262,W);
    g+=`<rect x="0" y="476" width="${W}" height="80" fill="var(--acc)" opacity=".14"/>`+T(10,500,"EPR : les spins aussi auraient des",'font-size="13.5" font-weight="600" fill="var(--ink)"')+T(10,518,"valeurs cachées, fixées dès la source.",'font-size="13.5" font-weight="600" fill="var(--ink)"')+T(10,542,"Bell (1964) rendra l'idée testable (4.2).",'font-size="13" fill="var(--ink2)"');}
  return svg(W,Hh,"Analogie des gants : corrélation classique et corrélation quantique",g);};

Object.assign(META,{
 'qa10-setup':{k:'Expérience de pensée',t:'Deviner sans toucher',c:"Deux particules interagissent puis s'éloignent. Leur écart de position et leur impulsion totale sont fixés. En mesurant la particule 1, Alice peut prédire au choix la position ou l'impulsion de la particule 2, sans jamais l'approcher.",s:"Einstein, Podolsky et Rosen, Phys. Rev. 47, 777 (1935)"},
 'qa10-logic':{k:'Argument',t:'Trois prémisses, une conclusion',c:"L'argument EPR combine trois idées qui semblent évidentes. Si on les accepte toutes, la fonction d'onde ne dit pas tout. Bohr rejette la troisième : on ne peut pas parler de réalité en faisant abstraction du dispositif de mesure.",s:"Reconstruction d'après la Stanford Encyclopedia of Philosophy, entrée « The Einstein-Podolsky-Rosen Argument »"},
 'qa10-bohm':{k:'Version moderne',t:'Le paradoxe avec des spins',c:"David Bohm remplace positions et impulsions par deux spins ½ dans l'état singulet. Mesurés selon le même axe, ils sont toujours opposés. Mesurés selon deux axes perpendiculaires, ils sont sans lien.",s:"D. Bohm, Quantum Theory (1951)"},
 'qa10-gloves':{k:'Analogie',t:'Des gants ou autre chose ?',c:"Une paire de gants séparée dans deux boîtes donne une corrélation parfaite sans mystère : chaque gant était déjà gauche ou droit. EPR pensaient que la quantique cachait des propriétés de ce genre. La question restera philosophique jusqu'à Bell.",s:"Analogie classique (gants, ou chaussettes de Bertlmann chez Bell)"}
});
/* ---------- 4.2 ---------- */
SC.scenes.qa11=(r,W,Hh)=>{let g='';const x0=80,x1=1120,y0=200,A=120;
  g+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#fff" stroke-width="1" opacity=".35"/>`;
  let dq='',dl='';for(let x=x0;x<=x1;x+=3){const t=(x-x0)/(x1-x0)*2*Math.PI*1.5;dq+=(x>x0?' L':'M')+x+' '+f1(y0-Math.cos(t)*A);const u=((t/Math.PI)%2+2)%2;const tri=u<1?1-2*u:2*u-3;dl+=(x>x0?' L':'M')+x+' '+f1(y0-tri*A);}
  g+=`<path class="dr" d="${dl}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 6" opacity=".8"/><path class="dr" style="animation-delay:.3s" d="${dq}" fill="none" stroke="var(--acc)" stroke-width="4"/>`;
  for(let k=0;k<6;k++){const t=(k+.5)/6*2*Math.PI*1.5*0+[.25,.75,1.25,1.75,2.25,2.75][k]*Math.PI;const x=x0+t/(3*Math.PI)*(x1-x0);const u=((t/Math.PI)%2+2)%2;const tri=u<1?1-2*u:2*u-3;
    g+=`<path class="pop" style="animation-delay:${(.8+k*.08).toFixed(2)}s" d="M${f1(x)} ${f1(y0-Math.cos(t)*A)} L${f1(x)} ${f1(y0-tri*A)}" stroke="var(--acc2)" stroke-width="5"/>`;}
  return g;};

FIG['qa11-curve']=n=>{
  const W=n?360:900,Hh=n?380:330;let g='';const L=n?40:70,R=W-(n?14:250),T0=n?30:30,B=n?250:270,ym=(T0+B)/2,A=(B-T0)/2;
  const X=d=>L+(R-L)*d/180,Y=e=>ym-e*A;
  g+=`<line x1="${L}" y1="${ym}" x2="${R}" y2="${ym}" stroke="var(--line)"/><line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [0,45,90,135,180].forEach(d=>{g+=T(X(d),B+18,d+'°','font-size="12" text-anchor="middle" fill="var(--ink3)"')+`<line x1="${X(d)}" y1="${B}" x2="${X(d)}" y2="${B+4}" stroke="var(--ink)"/>`;});
  [[1,'+1'],[0,'0'],[-1,'−1']].forEach(([e,t])=>{g+=T(L-8,f1(Y(e)+4),t,'font-size="12" text-anchor="end" fill="var(--ink3)"');});
  let dq='',dl='';for(let d=0;d<=180;d+=2){dq+=(d?' L':'M')+f1(X(d))+' '+f1(Y(-Math.cos(d*Math.PI/180)));dl+=(d?' L':'M')+f1(X(d))+' '+f1(Y(-1+2*d/180));}
  g+=`<path class="dr" d="${dl}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="7 5"/><path class="dr" style="animation-delay:.3s" d="${dq}" fill="none" stroke="var(--acc-ink)" stroke-width="3.5"/>`;
  [45,135].forEach((d,i)=>{const yq=Y(-Math.cos(d*Math.PI/180)),yl=Y(-1+2*d/180);g+=`<line class="pop" style="animation-delay:${.9+i*.15}s" x1="${X(d)}" y1="${f1(yq)}" x2="${X(d)}" y2="${f1(yl)}" stroke="var(--acc2)" stroke-width="4"/>`;});
  g+=T(f1((L+R)/2),Hh-(n?100:20),"angle entre les axes d'Alice et de Bob",'font-size="12.5" text-anchor="middle" fill="var(--ink3)"');
  if(!n){const lx=R+24;g+=`<line x1="${lx}" y1="60" x2="${lx+34}" y2="60" stroke="var(--acc-ink)" stroke-width="3.5"/>`+T(lx+42,64,'Mécanique quantique','font-size="13.5" font-weight="700" fill="var(--acc-ink)"')+small(lx+42,82,'corrélation −cos θ');
    g+=`<line x1="${lx}" y1="120" x2="${lx+34}" y2="120" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="7 5"/>`+T(lx+42,124,'Variables cachées','font-size="13.5" font-weight="700" fill="var(--ink)"')+small(lx+42,142,'modèle local simple');
    g+=`<line x1="${lx+17}" y1="172" x2="${lx+17}" y2="200" stroke="var(--acc2)" stroke-width="4"/>`+T(lx+42,184,"L'écart","font-size=\"13.5\" font-weight=\"700\" fill=\"var(--acc2-ink)\"")+small(lx+42,202,'maximal vers 45° et 135° :')+small(lx+42,220,'c\'est là que Bell tend')+small(lx+42,238,'son piège.');}
  else{let y=Hh-66;g+=`<line x1="0" y1="${y}" x2="26" y2="${y}" stroke="var(--acc-ink)" stroke-width="3.5"/>`+T(34,y+4,'Quantique : −cos θ','font-size="13" font-weight="700" fill="var(--acc-ink)"');y+=24;
    g+=`<line x1="0" y1="${y}" x2="26" y2="${y}" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="7 5"/>`+T(34,y+4,'Variables cachées locales simples','font-size="13" font-weight="700" fill="var(--ink)"');y+=24;
    g+=`<line x1="13" y1="${y-8}" x2="13" y2="${y+8}" stroke="var(--acc2)" stroke-width="4"/>`+T(34,y+4,"L'écart, maximal vers 45° et 135°",'font-size="13" font-weight="700" fill="var(--acc2-ink)"');}
  return svg(W,Hh,"Corrélation en fonction de l'angle : prédiction quantique et modèle à variables cachées",g);};

FIG['qa11-scale']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const pts=[['Orsay 1982',2.697,0.015,'photons'],['Delft 2015',2.42,0.20,'spins, 1,3 km'],['Zurich 2023',2.0747,0.0033,'circuits supra.']];
  if(!n){const L=60,R=860,y=150,X=v=>L+(R-L)*v/4;
    g+=`<rect x="${X(0)}" y="${y-18}" width="${X(2)-X(0)}" height="36" fill="var(--ink3)" opacity=".16"/><rect x="${X(2)}" y="${y-18}" width="${X(2*Math.SQRT2)-X(2)}" height="36" fill="var(--acc)" opacity=".35"/><rect x="${X(2*Math.SQRT2)}" y="${y-18}" width="${X(4)-X(2*Math.SQRT2)}" height="36" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;
    [0,1,2,3,4].forEach(v=>{g+=`<line x1="${X(v)}" y1="${y+18}" x2="${X(v)}" y2="${y+26}" stroke="var(--ink)"/>`+T(X(v),y+44,String(v),'class="tt" font-size="20" text-anchor="middle" fill="var(--ink)"');});
    g+=T(X(1),y-30,'possible avec des variables cachées locales','font-size="13" text-anchor="middle" fill="var(--ink2)"')+T(X(2.41),y-30,'quantique seulement','font-size="13" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"')+T(X(3.41),y-30,'interdit même en quantique','font-size="13" text-anchor="middle" fill="var(--ink3)"');
    g+=`<line x1="${X(2)}" y1="${y-60}" x2="${X(2)}" y2="${y+18}" stroke="var(--ink)" stroke-width="3"/>`+T(X(2),y-66,'limite de Bell : 2','font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"');
    g+=`<line x1="${X(2*Math.SQRT2)}" y1="${y-60}" x2="${X(2*Math.SQRT2)}" y2="${y+18}" stroke="var(--acc-ink)" stroke-width="3"/>`+T(X(2*Math.SQRT2),y-66,'2√2 ≈ 2,83 (Tsirelson)','class="fm" font-size="14" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"');
    pts.forEach((p,i)=>{const yy=y+80+i*0,xx=X(p[1]),lx=[X(2.9)+50,X(2.42),X(2.1)-110][i];const ty=y+86+(i===1?36:0);
      g+=`<g class="pop" style="animation-delay:${.5+i*.2}s"><line x1="${f1(X(p[1]-p[2]))}" y1="${y}" x2="${f1(X(p[1]+p[2]))}" y2="${y}" stroke="var(--acc2)" stroke-width="4"/><circle cx="${f1(xx)}" cy="${y}" r="7" fill="var(--acc2)" stroke="var(--card)" stroke-width="2"/><line x1="${f1(xx)}" y1="${y+8}" x2="${f1(lx)}" y2="${ty-16}" stroke="var(--acc2)" stroke-width="1"/>`+T(f1(lx),ty,p[0]+' · S = '+String(p[1]).replace('.',','),'font-size="13" font-weight="700" text-anchor="middle" fill="var(--acc2-ink)"')+T(f1(lx),ty+17,p[3],'font-size="12" text-anchor="middle" fill="var(--ink3)"')+`</g>`;});
  }else{const L=40,y0=20,y1=Hh-140,Y=v=>y1-(y1-y0)*v/4,x=L+20;
    g+=`<rect x="${x-14}" y="${Y(2)}" width="28" height="${Y(0)-Y(2)}" fill="var(--ink3)" opacity=".16"/><rect x="${x-14}" y="${Y(2*Math.SQRT2)}" width="28" height="${Y(2)-Y(2*Math.SQRT2)}" fill="var(--acc)" opacity=".4"/><rect x="${x-14}" y="${Y(4)}" width="28" height="${Y(2*Math.SQRT2)-Y(4)}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;
    [0,1,2,3,4].forEach(v=>{g+=T(L-12,f1(Y(v)+6),String(v),'class="tt" font-size="18" text-anchor="end" fill="var(--ink)"');});
    g+=`<line x1="${x-20}" y1="${Y(2)}" x2="${W}" y2="${Y(2)}" stroke="var(--ink)" stroke-width="2"/>`+T(W,f1(Y(2)+18),'limite de Bell : 2','font-size="12.5" font-weight="700" text-anchor="end" fill="var(--ink)"');
    g+=`<line x1="${x-20}" y1="${Y(2*Math.SQRT2)}" x2="${W}" y2="${Y(2*Math.SQRT2)}" stroke="var(--acc-ink)" stroke-width="2"/>`+T(W,f1(Y(2*Math.SQRT2)-8),'2√2 ≈ 2,83 (Tsirelson)','class="fm" font-size="13" font-weight="700" text-anchor="end" fill="var(--acc-ink)"');
    pts.forEach((p,i)=>{const yy=Y(p[1]);g+=`<g class="pop" style="animation-delay:${.4+i*.2}s"><line x1="${x}" y1="${f1(Y(p[1]+p[2]))}" x2="${x}" y2="${f1(Y(p[1]-p[2]))}" stroke="var(--acc2)" stroke-width="4"/><circle cx="${x}" cy="${f1(yy)}" r="6" fill="var(--acc2)"/></g>`;});
    let ty=y1+30;pts.forEach(p=>{g+=T(0,ty,p[0]+' · S = '+String(p[1]).replace('.',','),'font-size="13" font-weight="700" fill="var(--acc2-ink)"')+small(186,ty,p[3]);ty+=22;});
    g+=small(0,Hh-14,'Gris : variables cachées locales ; turquoise : quantique.');}
  return svg(W,Hh,"Échelle du paramètre S de Bell et valeurs mesurées",g);};

FIG['qa11-orsay']=n=>{
  const W=n?360:900,Hh=n?400:340;let g='';const cy=n?110:120,cx=W/2,sx=n?52:230;
  g+=`<circle cx="${cx}" cy="${cy}" r="16" fill="var(--acc2)"/>`+T(cx,cy+36,n?'atomes de calcium':'source : atomes de calcium','font-size="12" text-anchor="middle" fill="var(--ink3)"');
  [[-1,'A'],[1,'B']].forEach(([s,lbl],i)=>{const xs=cx+s*(cx-sx);
    g+=`<line class="dr" x1="${cx+s*20}" y1="${cy}" x2="${xs-s*14}" y2="${cy}" stroke="var(--acc)" stroke-width="3"/>`;
    g+=`<rect x="${xs-12}" y="${cy-22}" width="24" height="44" fill="var(--ink)"/>`+T(xs,cy-30,'commutateur','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
    const ex=xs+s*(n?0:90);[-1,1].forEach((k,j)=>{const px=n?xs+s*0:ex,py=cy+k*(n?70:62);
      g+=`<line class="dr" style="animation-delay:${.5+j*.1}s" x1="${xs}" y1="${cy+k*14}" x2="${px}" y2="${py-k*14}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="${j?'5 4':''}"/>`;
      g+=`<rect x="${px-18}" y="${py-7}" width="36" height="14" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5" transform="rotate(${k*s*25+(j?s*20:0)} ${px} ${py})"/>`+`<circle cx="${px}" cy="${py+k*24}" r="6" fill="var(--ink3)"/>`;});
    g+=T(n?(s<0?1:W-3):xs+s*46,cy+(n?122:112),'polariseurs '+lbl+' et '+lbl+'′',`font-size="12" text-anchor="${n?(s<0?'start':'end'):'middle'}" fill="var(--ink3)"`);});
  if(!n){g+=lab(40,Hh-58,'Le choix change pendant le vol des photons')+small(40,Hh-36,"Chaque commutateur aiguille la lumière vers l'un de deux polariseurs d'orientations différentes, plusieurs fois")+small(40,Hh-16,"pendant le trajet : aucun signal à la vitesse de la lumière ne peut prévenir l'autre côté à temps.");}
  else{g+=lab(0,Hh-100,'Le choix change pendant le vol')+small(0,Hh-78,'Chaque commutateur envoie la lumière vers')+small(0,Hh-58,"l'un de deux polariseurs, plusieurs fois pendant")+small(0,Hh-38,'le trajet : aucun signal lumineux ne peut')+small(0,Hh-18,"prévenir l'autre côté à temps.");}
  return svg(W,Hh,"Expérience d'Aspect, Dalibard et Roger à Orsay (1982)",g);};

FIG['qa11-loopholes']=n=>{
  const it=[['Localité',"Un signal aurait-il pu prévenir l'autre côté ?","Réglages changés pendant le vol, puis tirés au hasard",'Orsay 1982 ; Innsbruck 1998'],['Détection',"Et si seuls les photons « complices » étaient détectés ?","Détecteurs assez efficaces pour compter presque tout",'Delft, Vienne, NIST 2015'],['Liberté de choix',"Et si les réglages étaient corrélés aux paires dès le départ ?","Choix par 100 000 volontaires, puis par la lumière de quasars",'BIG Bell Test 2016 ; Cosmic Bell 2018']];
  const W=n?360:900;let g='',Hh;
  const icon=(x,y,i)=>{if(i===0)return `<circle cx="${x-18}" cy="${y}" r="7" fill="var(--acc2)"/><circle cx="${x+18}" cy="${y}" r="7" fill="var(--acc2)"/><path d="M${x-8} ${y} L${x+8} ${y}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3"/><path d="M${x-4} ${y-8} L${x+4} ${y+8} M${x+4} ${y-8} L${x-4} ${y+8}" stroke="var(--ink)" stroke-width="2"/>`;
    if(i===1)return `<path d="M${x-22} ${y+14} L${x-22} ${y-6} Q ${x-22} ${y-18} ${x-10} ${y-18} L${x+10} ${y-18} Q ${x+22} ${y-18} ${x+22} ${y-6} L${x+22} ${y+14} Z" fill="none" stroke="var(--ink)" stroke-width="2"/>`+[-12,-4,4,12].map((dx,k)=>`<circle cx="${x+dx}" cy="${y-30-(k%2)*6}" r="3.5" fill="${k<3?'var(--acc)':'var(--ink3)'}"/>`).join('');
    return `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${x} ${y} L${x} ${y-12} M${x} ${y} L${x+9} ${y+5}" stroke="var(--acc2)" stroke-width="2.5"/>`;};
  if(!n){Hh=300;const cw=280;it.forEach((o,i)=>{const x=10+i*(cw+15);g+=`<g class="pop" style="animation-delay:${i*.15}s"><rect x="${x}" y="10" width="${cw}" height="280" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/><rect x="${x}" y="10" width="${cw}" height="6" fill="var(--acc)"/>`+icon(x+cw/2,70,i)+T(x+cw/2,130,esc(o[0]),'class="tt" font-size="22" text-anchor="middle" fill="var(--ink)"');
      const wrap=(s,max)=>{const w=s.split(' '),L=[];let c='';w.forEach(t=>{if((c+' '+t).trim().length>max){L.push(c.trim());c=t;}else c+=' '+t;});L.push(c.trim());return L;};
      let y=158;wrap(o[1],36).forEach(l=>{g+=T(x+16,y,esc(l),'font-size="13" font-style="italic" fill="var(--ink2)"');y+=18;});y+=10;
      g+=T(x+16,y,'Parade','font-size="11" font-weight="700" fill="var(--acc-ink)" letter-spacing="1"');y+=18;wrap(o[2],36).forEach(l=>{g+=T(x+16,y,esc(l),'font-size="13" fill="var(--ink)"');y+=18;});
      g+=T(x+16,276,esc(o[3]),'font-size="12" font-weight="700" fill="var(--acc2-ink)"')+`</g>`;});}
  else{let y=0;Hh=it.length*176;it.forEach((o,i)=>{g+=`<g class="pop" style="animation-delay:${i*.12}s"><rect x="0" y="${y}" width="${W}" height="164" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/><rect x="0" y="${y}" width="5" height="164" fill="var(--acc)"/>`+icon(W-40,y+44,i)+T(16,y+30,esc(o[0]),'class="tt" font-size="20" fill="var(--ink)"');
      const wrap=(s,max)=>{const w=s.split(' '),L=[];let c='';w.forEach(t=>{if((c+' '+t).trim().length>max){L.push(c.trim());c=t;}else c+=' '+t;});L.push(c.trim());return L;};
      let yy=y+56;wrap(o[1],40).forEach(l=>{g+=T(16,yy,esc(l),'font-size="12.5" font-style="italic" fill="var(--ink2)"');yy+=17;});yy+=4;wrap('Parade : '+o[2],42).forEach(l=>{g+=T(16,yy,esc(l),'font-size="12.5" fill="var(--ink)"');yy+=17;});
      g+=T(16,y+152,esc(o[3]),'font-size="12" font-weight="700" fill="var(--acc2-ink)"')+`</g>`;y+=176;});}
  return svg(W,Hh,"Les trois échappatoires des tests de Bell et leurs parades",g);};

Object.assign(META,{
 'qa11-curve':{k:'Mécanisme',t:'La courbe et la droite',c:"Corrélation entre les résultats d'Alice et de Bob selon l'angle entre leurs axes. Un modèle simple à variables cachées locales donne une droite brisée ; la mécanique quantique, une sinusoïde. Elles coïncident à 0°, 90° et 180°, et s'écartent ailleurs.",s:"Singulet de spins ½ ; modèle local de Bell (1964)"},
 'qa11-scale':{k:'Échelle',t:'Au-delà de 2',c:"Le paramètre S combine quatre corrélations. Toute théorie locale à variables cachées donne S ≤ 2 ; la mécanique quantique va jusqu'à 2√2. Les expériences tombent du côté quantique.",s:"CHSH (1969) ; Tsirelson (1980) ; Aspect et al. (1982) ; Hensen et al. (2015) ; Storz et al. (2023)"},
 'qa11-orsay':{k:'Expérience',t:'Changer d’avis en vol',c:"À Orsay, en 1982, Alain Aspect, Jean Dalibard et Gérard Roger font basculer l'orientation de mesure pendant que les photons sont en route. Les corrélations violent toujours l'inégalité de Bell.",s:"Aspect, Dalibard, Roger, Phys. Rev. Lett. 49, 1804 (1982) ; schéma simplifié"},
 'qa11-loopholes':{k:'Méthode',t:'Fermer les portes de sortie',c:"Une violation de l'inégalité ne réfute le réalisme local que si trois failles sont fermées. Elles l'ont été une à une, puis toutes ensemble à partir de 2015.",s:"Hensen et al. (2015) ; Giustina et al. et Shalm et al. (2015) ; BIG Bell Test (2018) ; Rauch et al. (2018)"}
});

})();

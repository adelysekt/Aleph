/* Module 4 · Mathématiques : couverture, scènes et infographies. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const R=seed=>{let s=seed>>>0||1;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};
const arrow=(x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,S=5,bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L;return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w||1.8}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx-Math.sin(a)*S)} ${f1(by+Math.cos(a)*S)} L${f1(bx+Math.sin(a)*S)} ${f1(by-Math.cos(a)*S)}Z" fill="${col}"/>`;};
const isP=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
/* spirale d'Ulam : coordonnées de l'entier n sur une grille */
const ulam=N=>{const pts=[[0,0]];let x=0,y=0,step=1,dir=0;const D=[[1,0],[0,-1],[-1,0],[0,1]];while(pts.length<N){for(let k=0;k<2;k++){for(let i=0;i<step&&pts.length<N;i++){x+=D[dir][0];y+=D[dir][1];pts.push([x,y]);}dir=(dir+1)%4;}step++;}return pts;};
/* glyphes cunéiformes simplifiés : clou vertical (1) et chevron (10) */
const wedge=(x,y,s)=>`<path d="M${f1(x-3*s)} ${f1(y)} L${f1(x+3*s)} ${f1(y)} L${f1(x)} ${f1(y+4*s)}Z" fill="var(--ink)"/><line x1="${f1(x)}" y1="${f1(y+3*s)}" x2="${f1(x)}" y2="${f1(y+11*s)}" stroke="var(--ink)" stroke-width="${f1(1.4*s)}"/>`;
const chev=(x,y,s)=>`<path d="M${f1(x+5*s)} ${f1(y)} L${f1(x)} ${f1(y+5.5*s)} L${f1(x+5*s)} ${f1(y+11*s)}" fill="none" stroke="var(--ink)" stroke-width="${f1(1.6*s)}"/>`;
const babNum=(x,y,n,s)=>{let g='',cx=x;const t=Math.floor(n/10),u=n%10;for(let i=0;i<t;i++){g+=chev(cx,y,s);cx+=6*s;}cx+=2*s;for(let i=0;i<u;i++){const row=i<5?0:1,col=i<5?i:i-5;g+=wedge(cx+col*6*s+3*s,y+(u>5?row*6*s-1*s:0)+(u>5?0:0),u>5?s*.62:s);}const w=t*6*s+2*s+Math.min(u,5)*6*s;return {g,w};};

/* ---------- couverture : spirale d'Ulam et diagonale du carré ---------- */
SC.covers.maths=(narrow)=>{
  const W=1200,Hh=760,cx=narrow?600:960,cy=narrow?300:320;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  const sp=narrow?13:14,pts=ulam(1681);
  pts.forEach(([x,y],i)=>{const n=i+1,X=cx+x*sp,Y=cy+y*sp;if(X<(narrow?-10:800)||X>W+10||Y<-10||Y>Hh)return;if(isP(n))g+=`<circle class="pop" style="animation-delay:${f1(Math.min(1.6,i/1000))}s" cx="${f1(X)}" cy="${f1(Y)}" r="3.4" fill="var(--acc)"/>`;else g+=`<circle cx="${f1(X)}" cy="${f1(Y)}" r="1.2" fill="#fff" opacity=".22"/>`;});
  const s=narrow?260:300,x0=cx-s/2,y0=cy-s/2;
  g+=`<rect class="dr" x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".75"/><line class="dr" x1="${x0}" y1="${y0+s}" x2="${x0+s}" y2="${y0}" stroke="var(--acc2)" stroke-width="2.4"/>`;
  g+=`<circle class="dr" cx="${x0}" cy="${y0+s}" r="${f1(s*Math.SQRT2)}" fill="none" stroke="var(--acc2)" stroke-width="1.2" stroke-dasharray="4 8" opacity=".55"/>`;
  g+=`<text x="${x0+s/2+18}" y="${y0+s/2-10}" font-size="30" font-style="italic" fill="var(--acc2)" font-family="Georgia, serif">√2</text>`;
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;};

/* ---------- 1.1 Compter ---------- */
SC.scenes.ma1=(r,W,Hh)=>{let g='';
  let d='M560 230 Q 760 180 980 205 Q 1060 214 1110 200';g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="26" stroke-linecap="round" opacity=".28"/>`;
  [[11,600],[13,700],[17,810],[19,940]].forEach(([n,x0],k)=>{for(let i=0;i<n;i++){const x=x0+i*5.2,y=205-((x-560)/550)*12;g+=`<line class="pop" style="animation-delay:${f1(.2+k*.15)}s" x1="${f1(x)}" y1="${f1(y-11)}" x2="${f1(x)}" y2="${f1(y+11)}" stroke="#fff" stroke-width="1.6"/>`;}});
  g+=`<circle class="dr" cx="900" cy="320" r="58" fill="none" stroke="var(--acc2)" stroke-width="2"/><rect x="868" y="288" width="64" height="64" fill="none" stroke="var(--acc2)" stroke-width="1.4" transform="rotate(45 900 320)"/>`;return g;};

FIG['ma1-ishango']=n=>{
  const W=n?360:900;const rows=[['Rangée G',[11,13,17,19],"11, 13, 17, 19 : les nombres premiers entre 10 et 20"],['Rangée M',[3,6,4,8,10,5,5,7],"3 et 6, 4 et 8, 10 et 5 : des doublements ?"],['Rangée D',[11,21,19,9],"10 + 1, 20 + 1, 20 − 1, 10 − 1"]];
  const st=n?4.1:8,gap=n?9:22,rh=n?118:84,top=n?20:40,x0=n?10:140,Hh=top+rows.length*rh+(n?96:74);let g='';
  rows.forEach(([nm,gr,note],k)=>{const y=top+k*rh+(n?26:0);let x=x0;
    if(n)g+=T(0,y-10,esc(nm),'font-size="13" font-weight="700" fill="var(--ink)"');else g+=T(0,y+16,esc(nm),'font-size="13.5" font-weight="700" fill="var(--ink)"');
    g+=`<rect x="${x0-8}" y="${y-4}" width="${(n?W-6:800)-x0+8}" height="40" rx="18" fill="var(--acc)" opacity=".13"/>`;
    gr.forEach((c,j)=>{const xs=x;for(let i=0;i<c;i++){const h=24+((i*7+j*3)%5)*1.6;g+=`<line class="pop" style="animation-delay:${f1(k*.2+j*.06)}s" x1="${f1(x)}" y1="${f1(y+18-h/2)}" x2="${f1(x)}" y2="${f1(y+18+h/2)}" stroke="var(--ink)" stroke-width="${n?1.3:1.8}"/>`;x+=st;}g+=T(f1((xs+x-st)/2),y+(n?52:56),String(c),'font-size="12" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"');x+=gap;});
    const sum=gr.reduce((a,b)=>a+b,0);if(!n)g+=T(830,y+22,'= '+sum,'font-size="13" fill="var(--ink2)"');
    g+=small(n?0:x0,y+(n?72:76),note,'font-size="12.5"');if(n)g+=T(W,y-10,'total '+sum,'font-size="12" text-anchor="end" fill="var(--ink3)"');});
  const yb=top+rows.length*rh+(n?30:26);
  if(n){g+=small(0,yb,"Interprétations débattues : nombres premiers,")+small(0,yb+18,"base 12, calendrier lunaire, ou simple")+small(0,yb+36,"décompte. Certaines encoches sont usées.");}
  else g+=small(0,yb,"Lectures proposées : nombres premiers, base 10 ou 12, calendrier lunaire, simple décompte. Certaines encoches sont usées,")+small(0,yb+20,"ce qui rend chaque comptage incertain. Les sommes (60, 48, 60) ont nourri beaucoup d'hypothèses, sans consensus.");
  return svg(W,Hh,"Les trois rangées d'encoches de l'os d'Ishango et leurs interprétations",g);};

FIG['ma1-ybc']=n=>{
  const W=n?360:900,Hh=n?600:360;let g='';const cx=n?180:180,cy=n?160:170,r=n?135:145;
  g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--acc2)" opacity=".22" stroke="var(--ink)" stroke-width="1.5"/>`;
  const s=r*1.05,q=s/2;g+=`<g transform="rotate(-45 ${cx} ${cy})"><rect class="dr" x="${f1(cx-q)}" y="${f1(cy-q)}" width="${f1(s)}" height="${f1(s)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/><line class="dr" x1="${f1(cx-q)}" y1="${f1(cy-q)}" x2="${f1(cx+q)}" y2="${f1(cy+q)}" stroke="var(--ink)" stroke-width="1.4"/><line class="dr" x1="${f1(cx+q)}" y1="${f1(cy-q)}" x2="${f1(cx-q)}" y2="${f1(cy+q)}" stroke="var(--ink)" stroke-width="1.4"/></g>`;
  /* « 30 » le long du côté haut-gauche, puis 1;24,51,10 et 42;25,35 sur la diagonale horizontale */
  const b30=babNum(0,0,30,1);g+=`<g transform="translate(${f1(cx-q*.95)} ${f1(cy-q*.9)}) rotate(-45)">${b30.g}</g>`;
  let xx=cx-q*1.2;[1,24,51,10].forEach(v=>{const b=babNum(xx,cy-18,v,.8);g+=b.g;xx+=b.w+7;});
  xx=cx-q*1.0;[42,25,35].forEach(v=>{const b=babNum(xx,cy+8,v,.8);g+=b.g;xx+=b.w+7;});
  const tx=n?0:360,ty=n?330:40;
  g+=lab(tx,ty,'YBC 7289, vers 1800-1600 av. J.-C.');
  const L=[["côté :","30"],["diagonale :","42 ; 25, 35"],["rapport :","1 ; 24, 51, 10"]];
  L.forEach(([a,b],i)=>{g+=T(tx,ty+32+i*26,esc(a),'font-size="13.5" fill="var(--ink2)"')+T(tx+(n?110:120),ty+32+i*26,esc(b),'font-size="15" font-weight="700" fill="var(--acc-ink)"');});
  const y2=ty+32+3*26+10;
  g+=small(tx,y2,'1 + 24/60 + 51/60² + 10/60³ = 1,41421296…')+small(tx,y2+20,'Vraie valeur : √2 = 1,41421356…');
  if(n)g+=small(tx,y2+52,"Écart : moins d'un millionième.")+small(tx,y2+72,"La diagonale vaut 30 × 1;24,51,10,")+small(tx,y2+92,"soit 42;25,35. Le scribe a sans doute")+small(tx,y2+112,"recopié le coefficient d'une table.");
  else g+=small(tx,y2+46,"Écart : moins d'un millionième. La diagonale d'un carré")+small(tx,y2+66,"de côté 30 vaut 30 × 1;24,51,10, soit 42;25,35. L'élève a sans")+small(tx,y2+86,"doute recopié ce coefficient dans une table de constantes.")+small(tx,y2+116,"Le chevron vaut 10, le clou vertical vaut 1 ; leur position")+small(tx,y2+136,"dans le nombre fixe la puissance de 60.");
  return svg(W,Hh,"La tablette YBC 7289 : un carré, ses diagonales et une valeur de racine de deux en base 60",g);};

FIG['ma1-systems']=n=>{
  const W=n?360:900;const rows=['eg','ro','ba','ma','in','bi'];const rh=n?88:60,top=n?10:40,Hh=top+rows.length*rh+(n?40:44);let g='';
  if(!n)g+=T(0,22,'Le nombre 2 027 dans six systèmes','font-size="15" font-weight="700" fill="var(--ink)"');
  const name={eg:['Égypte','base 10, additif'],ro:['Rome','additif et soustractif'],ba:['Babylone','base 60, position'],ma:['Mayas','base 20, position'],in:['Inde, puis monde arabe','base 10, position, zéro'],bi:['Binaire','base 2, position']};
  const lotus=(x,y)=>`<path d="M${x} ${y+16} q -8 -10 0 -20 q 8 10 0 20 M${x} ${y+16} q -10 -4 -12 -14 M${x} ${y+16} q 10 -4 12 -14" fill="none" stroke="var(--ink)" stroke-width="1.6"/><line x1="${x}" y1="${y+16}" x2="${x}" y2="${y+26}" stroke="var(--ink)" stroke-width="1.6"/>`;
  const heel=(x,y)=>`<path d="M${x-6} ${y+26} L${x-6} ${y+10} Q ${x} ${y} ${x+6} ${y+10} L${x+6} ${y+26}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
  const bar=(x,y)=>`<line x1="${x}" y1="${y+4}" x2="${x}" y2="${y+26}" stroke="var(--ink)" stroke-width="1.8"/>`;
  rows.forEach((k,i)=>{const y=top+i*rh;const nx=n?0:0,vx=n?0:250,vy=n?y+30:y;
    if(i)g+=`<line x1="0" y1="${y-8}" x2="${W}" y2="${y-8}" stroke="var(--line)"/>`;
    g+=T(nx,y+(n?14:14),esc(name[k][0]),'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(n?W:nx,y+(n?14:32),esc(name[k][1]),`font-size="12" fill="var(--ink3)" ${n?'text-anchor="end"':''}`);
    let s='',x=vx;
    if(k==='eg'){s+=lotus(x+8,vy)+lotus(x+28,vy);x+=48;s+=heel(x+6,vy)+heel(x+22,vy);x+=40;for(let j=0;j<7;j++)s+=bar(x+j*7,vy);s+=T(x+70,vy+22,'2 × 1 000 + 2 × 10 + 7','font-size="12" fill="var(--ink3)"');}
    if(k==='ro'){s+=T(x,vy+22,'MMXXVII','font-size="20" font-family="Georgia, serif" letter-spacing="2" fill="var(--ink)"')+T(x+120,vy+22,'M = 1 000, X = 10, V = 5, I = 1','font-size="12" fill="var(--ink3)"');}
    if(k==='ba'){const a=babNum(x,vy+6,33,1.15);s+=a.g;const b=babNum(x+a.w+18,vy+6,47,1.15);s+=b.g;s+=T(x+a.w+b.w+34,vy+22,'33 × 60 + 47','font-size="12" fill="var(--ink3)"');}
    if(k==='ma'){const cell=(cx,v)=>{let t=`<rect x="${cx}" y="${vy}" width="40" height="30" rx="4" fill="none" stroke="var(--ink3)"/>`;const bars=Math.floor(v/5),dots=v%5;for(let j=0;j<dots;j++)t+=`<circle cx="${cx+20-(dots-1)*4+j*8}" cy="${vy+8}" r="2.8" fill="var(--ink)"/>`;for(let j=0;j<bars;j++)t+=`<rect x="${cx+6}" y="${vy+14+j*6}" width="28" height="4" fill="var(--ink)"/>`;return t;};s+=cell(x,5)+cell(x+48,1)+cell(x+96,7)+T(x+150,vy+20,'5 × 400 + 1 × 20 + 7','font-size="12" fill="var(--ink3)"');}
    if(k==='in'){s+=T(x,vy+23,'2 0 2 7','font-size="22" font-weight="700" fill="var(--acc-ink)"')+T(x+80,vy+22,'2 × 10³ + 0 × 10² + 2 × 10 + 7','font-size="12" fill="var(--ink3)"');}
    if(k==='bi'){s+=T(x,vy+22,'11111101011','font-size="17" font-family="ui-monospace, monospace" fill="var(--ink)"')+T(x+(n?0:140),vy+(n?40:22),'1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 + 1','font-size="12" fill="var(--ink3)"');}
    g+=s;});
  const yb=top+rows.length*rh+(n?14:12);
  g+=small(0,yb,n?"Le zéro de position évite l'ambiguïté.":"Avec la valeur de position, un même chiffre change de valeur selon sa place ; le zéro marque une place vide.");
  return svg(W,Hh,"Le nombre 2027 écrit en numération égyptienne, romaine, babylonienne, maya, indo-arabe et binaire",g);};

FIG['ma1-zero']=n=>{
  const ev=[[-300,'Babylone','signe de place vide',0],[0,'Mayas','zéro de position, en coquillage',1],[300,'Bakhshali','un point pour zéro (date contestée)',0],[628,'Brahmagupta','zéro devient un nombre',1],[825,'Al-Khwarizmi','le calcul indien à Bagdad',0],[1202,'Fibonacci','les chiffres arrivent en Europe',1]];
  if(n){const W=360,Hh=60+ev.length*74;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-30}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=40+i*74;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-4,esc(y<0?(-y)+' av. J.-C. (vers)':(y===0?'début de notre ère':String(y))),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+15,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+33,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise de l'histoire du zéro",g);}
  const W=900,Hh=300,x=y=>60+(y+400)/(1700)*780;let g=`<line x1="40" y1="160" x2="860" y2="160" stroke="var(--ink3)" stroke-width="1.5"/>`;
  [-400,0,400,800,1200].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,y<0?(-y)+' av.':String(y),'font-size="11.5" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=lv?222:98;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${lv?Y-16:Y+28}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.12)}s" cx="${f1(X)}" cy="160" r="7" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-10:(i===ev.length-1?10:0);
    g+=T(f1(X+dx),Y,esc(t),`font-size="14" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+18,esc(d),`font-size="12" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,30,"Du signe de place vide au nombre zéro : plus de mille ans d'histoire.");
  return svg(W,Hh,"Frise de l'histoire du zéro, de Babylone à Fibonacci",g);};

/* ---------- 1.2 Démontrer ---------- */
SC.scenes.ma2=(r,W,Hh)=>{let g='';const ax=760,ay=290,bx=1000,by=290,cx=760,cy=130;
  g+=`<path class="dr" d="M${ax} ${ay} L${bx} ${by} L${cx} ${cy} Z" fill="none" stroke="#fff" stroke-width="2"/>`;
  g+=`<rect class="dr" x="${ax}" y="${ay}" width="240" height="240" fill="var(--acc)" opacity=".18" stroke="var(--acc)"/><rect class="dr" x="${ax-160}" y="${cy}" width="160" height="160" fill="var(--acc2)" opacity=".2" stroke="var(--acc2)"/>`;
  g+=`<circle class="dr" cx="${ax}" cy="${ay}" r="240" fill="none" stroke="#fff" stroke-dasharray="3 7" opacity=".4"/>`;return g;};

FIG['ma2-pyth']=n=>{
  const W=n?360:900,Hh=n?450:330,s=n?160:220,a=s*.36,b=s-a;let g='';
  const sq=(ox,oy,left)=>{let t=`<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    const tri=(p,del)=>`<path class="pop" style="animation-delay:${del}s" d="M${p.map(q=>f1(ox+q[0])+' '+f1(oy+q[1])).join(' L')}Z" fill="var(--acc2)" opacity=".45" stroke="var(--ink)"/>`;
    if(left){t+=tri([[0,0],[a,0],[0,b]],.1)+tri([[a,0],[s,0],[s,a]],.2)+tri([[s,a],[s,s],[b,s]],.3)+tri([[b,s],[0,s],[0,b]],.4);
      t+=`<path d="M${f1(ox+a)} ${oy} L${ox+s} ${f1(oy+a)} L${f1(ox+b)} ${oy+s} L${ox} ${f1(oy+b)}Z" fill="var(--acc)" opacity=".35"/>`+T(ox+s/2,oy+s/2+7,'c²','font-size="20" text-anchor="middle" font-style="italic" fill="var(--acc-ink)" font-weight="700"');}
    else{t+=`<rect x="${ox}" y="${oy}" width="${f1(a)}" height="${f1(a)}" fill="var(--acc)" opacity=".35"/><rect x="${f1(ox+a)}" y="${f1(oy+a)}" width="${f1(b)}" height="${f1(b)}" fill="var(--acc)" opacity=".35"/>`;
      t+=tri([[a,0],[s,0],[s,a]],.1)+tri([[a,0],[a,a],[s,a]],.2)+tri([[0,a],[a,a],[a,s]],.3)+tri([[0,a],[0,s],[a,s]],.4);
      t+=T(ox+a/2,oy+a/2+6,'a²','font-size="17" text-anchor="middle" font-style="italic" fill="var(--acc-ink)" font-weight="700"')+T(ox+a+b/2,oy+a+b/2+7,'b²','font-size="20" text-anchor="middle" font-style="italic" fill="var(--acc-ink)" font-weight="700"');}
    t+=T(ox+a/2,oy-6,'a','font-size="12" text-anchor="middle" font-style="italic" fill="var(--ink2)"')+T(ox+a+b/2,oy-6,'b','font-size="12" text-anchor="middle" font-style="italic" fill="var(--ink2)"');return t;};
  if(n){g+=sq(10,24,true)+sq(190,24,false);const y=230;g+=T(90,y,'4 triangles + c²','font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(270,y,'4 triangles + a² + b²','font-size="12" text-anchor="middle" fill="var(--ink2)"');
    g+=lab(0,y+46,'Une preuve par réarrangement')+small(0,y+72,"Les deux grands carrés ont le même côté a + b,")+small(0,y+92,"donc la même aire. Chacun contient quatre")+small(0,y+112,"triangles identiques. Ce qui reste est donc")+small(0,y+132,"égal : c² = a² + b².")+small(0,y+164,"La figure convainc, mais la preuve")+small(0,y+184,"demande de justifier que l'espace central")+small(0,y+204,"est bien un carré (angles droits).");}
  else{g+=sq(20,50,true)+sq(280,50,false);g+=T(130,298,'4 triangles + c²','font-size="12.5" text-anchor="middle" fill="var(--ink2)"')+T(390,298,'4 triangles + a² + b²','font-size="12.5" text-anchor="middle" fill="var(--ink2)"');
    g+=lab(540,60,'Une preuve par réarrangement')+small(540,90,'Les deux grands carrés ont le même côté a + b,')+small(540,110,'donc la même aire. Chacun contient quatre')+small(540,130,'triangles rectangles identiques.')+small(540,160,'Ce qui reste est donc égal :')+T(540,194,'c² = a² + b²','font-size="20" font-weight="700" font-style="italic" fill="var(--acc-ink)"')+small(540,230,'La figure convainc ; la démonstration')+small(540,250,"exige aussi de justifier que la partie")+small(540,270,"centrale est un carré. Euclide (I, 47)")+small(540,290,'procède autrement, par aires de triangles.');}
  return svg(W,Hh,"Démonstration du théorème de Pythagore par réarrangement de quatre triangles",g);};

FIG['ma2-irr']=n=>{
  const steps=[["Supposons","√2 = p/q, fraction irréductible"],["On élève au carré","p² = 2 q² : p² est pair"],["Donc p est pair","un impair au carré est impair ; p = 2k"],["On remplace","4k² = 2q², soit q² = 2k²"],["Donc q est pair","comme p plus haut"],["Contradiction","p et q pairs : la fraction n'était pas irréductible"]];
  const W=n?360:900;let g='';
  if(n){const bh=64,gap=22,Hh=20+steps.length*(bh+gap)+60;steps.forEach(([a,b],i)=>{const y=14+i*(bh+gap),last=i===steps.length-1;g+=`<rect class="pop" style="animation-delay:${f1(i*.12)}s" x="0" y="${y}" width="${W}" height="${bh}" rx="10" fill="${last?'var(--acc)':'var(--card)'}" opacity="${last?.3:1}" stroke="var(--ink)"/>`+T(14,y+26,(i+1)+'. '+esc(a),'font-size="14" font-weight="700" fill="var(--ink)"')+T(14,y+48,esc(b),'font-size="12.5" fill="var(--ink2)"');if(!last)g+=arrow(W/2,y+bh+2,W/2,y+bh+gap-2,'var(--acc-ink)',1.6);});
    const yb=14+steps.length*(bh+gap)+6;g+=small(0,yb,"Conclusion : aucune fraction ne vaut √2.")+small(0,yb+20,"Le côté et la diagonale sont incommensurables.");return svg(W,Hh,"Preuve par l'absurde de l'irrationalité de racine de deux",g);}
  const Hh=330,bw=270,bh=86;steps.forEach(([a,b],i)=>{const c=i%3,r=Math.floor(i/3),x=10+c*(bw+40),y=40+r*(bh+70),last=i===5;
    g+=`<rect class="pop" style="animation-delay:${f1(i*.12)}s" x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${last?'var(--acc)':'var(--card)'}" opacity="${last?.3:1}" stroke="var(--ink)"/>`+T(x+14,y+30,(i+1)+'. '+esc(a),'font-size="14.5" font-weight="700" fill="var(--ink)"')+T(x+14,y+56,esc(b.length>38?b.slice(0,b.lastIndexOf(' ',38)):b),'font-size="12.5" fill="var(--ink2)"')+(b.length>38?T(x+14,y+74,esc(b.slice(b.lastIndexOf(' ',38)+1)),'font-size="12.5" fill="var(--ink2)"'):'');
    if(c<2)g+=arrow(x+bw+4,y+bh/2,x+bw+36,y+bh/2,'var(--acc-ink)',1.6);});
  g+=`<path d="M${10+2*(bw+40)+bw/2} ${40+bh+4} C ${10+2*(bw+40)+bw/2} ${40+bh+40}, ${10+bw/2} ${40+bh+30}, ${10+bw/2} ${40+bh+66}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6"/>`+arrow(10+bw/2,40+bh+50,10+bw/2,40+bh+68,'var(--acc-ink)',1.6);
  g+=small(10,24,"La preuve rapportée par Aristote : si la diagonale était commensurable au côté, un même nombre serait pair et impair.");
  g+=small(10,Hh-6,"Conclusion : aucune fraction ne vaut exactement √2, quelle que soit la finesse de la mesure.");
  return svg(W,Hh,"Preuve par l'absurde de l'irrationalité de racine de deux, en six étapes",g);};

FIG['ma2-post']=n=>{
  const P=[["1","Tracer une droite","d'un point à un autre."],["2","Prolonger","un segment indéfiniment."],["3","Tracer un cercle","de centre et rayon donnés."],["4","Les angles droits","sont tous égaux."],["5","Les parallèles","si deux angles font moins de deux droits, les droites se coupent de ce côté."]];
  const icon=(k,x,y,w)=>{let t='';const c='var(--ink)',a='var(--acc-ink)';
    if(k===0)t+=`<circle cx="${x+15}" cy="${y+50}" r="4" fill="${a}"/><circle cx="${x+w-15}" cy="${y+20}" r="4" fill="${a}"/><line class="dr" x1="${x+15}" y1="${y+50}" x2="${x+w-15}" y2="${y+20}" stroke="${c}" stroke-width="1.8"/>`;
    if(k===1)t+=`<line x1="${x+30}" y1="${y+35}" x2="${x+w-30}" y2="${y+35}" stroke="${c}" stroke-width="2.4"/><line class="dr" x1="${x}" y1="${y+35}" x2="${x+w}" y2="${y+35}" stroke="${a}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    if(k===2)t+=`<circle class="dr" cx="${x+w/2}" cy="${y+35}" r="28" fill="none" stroke="${c}" stroke-width="1.8"/><circle cx="${x+w/2}" cy="${y+35}" r="3" fill="${a}"/><line x1="${x+w/2}" y1="${y+35}" x2="${x+w/2+28}" y2="${y+35}" stroke="${a}"/>`;
    if(k===3)t+=`<path d="M${x+10} ${y+60} L${x+10} ${y+12} M${x+10} ${y+60} L${x+52} ${y+60}" stroke="${c}" stroke-width="1.8" fill="none"/><path d="M${x+10} ${y+50} h10 v10" fill="none" stroke="${a}"/><g transform="rotate(-30 ${x+w-34} ${y+56})"><path d="M${x+w-34} ${y+56} L${x+w-34} ${y+14} M${x+w-34} ${y+56} L${x+w+4} ${y+56}" stroke="${c}" stroke-width="1.8" fill="none"/><path d="M${x+w-34} ${y+46} h10 v10" fill="none" stroke="${a}"/></g>`;
    if(k===4)t+=`<line x1="${x+18}" y1="${y}" x2="${x+18}" y2="${y+70}" stroke="var(--ink3)"/><line class="dr" x1="${x}" y1="${y+10}" x2="${x+w}" y2="${y+30}" stroke="${c}" stroke-width="1.8"/><line class="dr" x1="${x}" y1="${y+60}" x2="${x+w}" y2="${y+38}" stroke="${c}" stroke-width="1.8"/><circle class="pop" cx="${f1(x+w*.86)}" cy="${f1(y+10+20*.86+0.2)}" r="0" fill="none"/><path d="M${x+28} ${y+12} a10 10 0 0 1 -10 8" fill="none" stroke="${a}" stroke-width="1.6"/><path d="M${x+28} ${y+56} a10 10 0 0 0 -10 -8" fill="none" stroke="${a}" stroke-width="1.6"/>`;
    return t;};
  if(n){const W=360,rh=118,Hh=20+P.length*rh+30;let g='';P.forEach(([nu,t,d],i)=>{const y=14+i*rh;g+=`<rect x="0" y="${y}" width="${W}" height="${rh-12}" rx="10" fill="${i===4?'var(--acc)':'var(--card)'}" opacity="${i===4?.18:1}" stroke="var(--line)"/>`+icon(i,10,y+12,100)+T(126,y+26,'Postulat '+nu,'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(126,y+46,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"');
      const words=d.split(' ');let line='',ly=y+66;words.forEach(w=>{if((line+' '+w).length>28){g+=T(126,ly,esc(line.trim()),'font-size="12" fill="var(--ink2)"');ly+=16;line='';}line+=' '+w;});g+=T(126,ly,esc(line.trim()),'font-size="12" fill="var(--ink2)"');});
    g+=small(0,Hh-14,"Le cinquième seul n'a rien d'évident.");return svg(W,Hh,"Les cinq postulats d'Euclide",g);}
  const W=900,Hh=290,pw=168;let g='';P.forEach(([nu,t,d],i)=>{const x=6+i*(pw+11);g+=`<rect x="${x}" y="10" width="${pw}" height="236" rx="10" fill="${i===4?'var(--acc)':'var(--card)'}" opacity="${i===4?.18:1}" stroke="var(--line)"/>`+icon(i,x+20,30,pw-40)+T(x+12,132,'Postulat '+nu,'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(x+12,154,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"');
    const words=d.split(' ');let line='',ly=176;words.forEach(w=>{if((line+' '+w).length>22){g+=T(x+12,ly,esc(line.trim()),'font-size="12" fill="var(--ink2)"');ly+=17;line='';}line+=' '+w;});g+=T(x+12,ly,esc(line.trim()),'font-size="12" fill="var(--ink2)"');});
  g+=small(6,Hh-12,"Quatre constructions simples ; le cinquième, plus complexe, a résisté à deux mille ans de tentatives de preuve.");
  return svg(W,Hh,"Les cinq postulats d'Euclide, dont celui des parallèles",g);};

FIG['ma2-primes']=n=>{
  const W=n?360:900;let g='';const chip=(x,y,v,hl)=>{const w=String(v).length*9+18;return {s:`<rect class="pop" x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${hl?'var(--acc)':'var(--card)'}" opacity="${hl?.4:1}" stroke="var(--ink)"/>`+T(x+w/2,y+19,String(v),'font-size="13.5" text-anchor="middle" font-weight="700" fill="var(--ink)"'),w};};
  const block=(x,y,list,prod,res,news,note)=>{let s='',xx=x;s+=T(x,y,'Liste supposée complète','font-size="12" fill="var(--ink3)"');list.forEach(v=>{const c=chip(xx,y+10,v,false);s+=c.s;xx+=c.w+6;});
    s+=T(x,y+66,esc(prod),'font-size="14" fill="var(--ink)"');s+=T(x,y+90,esc(res),'font-size="13" fill="var(--ink2)"');xx=x;news.forEach(v=>{const c=chip(xx,y+102,v,true);s+=c.s;xx+=c.w+6;});s+=T(xx+6,y+121,esc(note),'font-size="12" fill="var(--acc-ink)"');return s;};
  if(n){const Hh=480;g+=block(0,20,[2,3,5,7],'2 × 3 × 5 × 7 + 1 = 211','211 est premier, absent de la liste :',[211],'nouveau');
    g+=block(0,190,[2,3,5,7,11,13],'2×3×5×7×11×13 + 1 = 30 031','30 031 = 59 × 509 :',[59,509],'nouveaux');
    g+=lab(0,370,'Euclide, Éléments IX, 20')+small(0,396,"Le nombre produit + 1 n'est divisible par")+small(0,416,"aucun premier de la liste (reste 1). Ses")+small(0,436,"facteurs premiers manquaient donc : la")+small(0,456,"liste n'est jamais complète.");return svg(W,Hh,"La preuve d'Euclide de l'infinité des nombres premiers",g);}
  const Hh=330;g+=block(20,30,[2,3,5,7],'2 × 3 × 5 × 7 + 1 = 211','211 est premier, et absent de la liste :',[211],'nouveau premier');
  g+=block(20,190,[2,3,5,7,11,13],'2 × 3 × 5 × 7 × 11 × 13 + 1 = 30 031','30 031 n\'est pas premier, mais 30 031 = 59 × 509 :',[59,509],'nouveaux premiers');
  g+=`<line x1="470" y1="30" x2="470" y2="310" stroke="var(--line)"/>`;
  g+=lab(500,50,'Euclide, Éléments, livre IX, proposition 20')+small(500,80,'Prenons une liste finie de nombres premiers.')+small(500,100,'Leur produit, plus 1, laisse un reste de 1')+small(500,120,'quand on le divise par chacun d\'eux.')+small(500,150,'Ce nombre est donc premier lui-même,')+small(500,170,'ou divisible par un premier absent de la liste.')+small(500,200,'Aucune liste finie n\'est complète :')+T(500,232,'les nombres premiers sont infinis.','font-size="16" font-weight="700" fill="var(--acc-ink)"')+small(500,268,'Euclide ne parle pas d\'infini actuel : il dit que')+small(500,286,'les premiers sont plus nombreux que toute quantité donnée.');
  return svg(W,Hh,"La preuve d'Euclide de l'infinité des nombres premiers, avec deux exemples",g);};

Object.assign(META,{
 'ma1-ishango':{k:'Archéologie',t:"Les encoches de l'os d'Ishango",c:"Trois rangées de groupes d'encoches, sur un os d'environ 20 000 ans. Les régularités frappent, mais leur sens reste débattu, et certaines encoches sont difficiles à compter.",s:"D'après J. de Heinzelin (1962) et D. Huylebrouck, V. Pletser"},
 'ma1-ybc':{k:'Source',t:'La tablette YBC 7289',c:"Un exercice d'école paléo-babylonien : sur la diagonale d'un carré, une valeur de √2 juste à moins d'un millionième près, écrite en base 60.",s:"Yale Babylonian Collection ; Fowler et Robson (1998)"},
 'ma1-systems':{k:'Comparaison',t:'Un nombre, six écritures',c:"Systèmes additifs ou à valeur de position, bases 10, 20, 60 ou 2 : la même quantité s'écrit très différemment, et certaines écritures rendent le calcul bien plus simple.",s:"Schéma de la plateforme"},
 'ma1-zero':{k:'Frise',t:'Histoire du zéro',c:"Le zéro de position apparaît à Babylone et chez les Mayas ; en Inde, il devient un nombre avec lequel on calcule, puis gagne le monde arabe et l'Europe.",s:"D'après Bodleian Libraries (2017) et Plofker et al. (2017)"},
 'ma2-pyth':{k:'Démonstration',t:'Pythagore par réarrangement',c:"Deux carrés de même côté contiennent les mêmes quatre triangles. Les aires restantes sont donc égales : c² d'un côté, a² + b² de l'autre.",s:"Schéma de la plateforme ; Euclide, Éléments I, 47 pour une autre preuve"},
 'ma2-irr':{k:'Démonstration',t:"√2 n'est pas une fraction",c:"La preuve par l'absurde mentionnée par Aristote : supposer √2 = p/q conduit à ce que p et q soient tous deux pairs, ce qui est impossible pour une fraction irréductible.",s:"Aristote, Premiers Analytiques I, 23"},
 'ma2-post':{k:'Axiomes',t:"Les cinq postulats d'Euclide",c:"Quatre postulats énoncent des constructions simples. Le cinquième, celui des parallèles, est d'une autre nature ; sa négation donnera les géométries non euclidiennes.",s:"Euclide, Éléments, livre I"},
 'ma2-primes':{k:'Démonstration',t:'Une infinité de nombres premiers',c:"Multiplier les premiers d'une liste et ajouter 1 donne un nombre dont les facteurs premiers sont forcément absents de la liste.",s:"Euclide, Éléments IX, 20"}
});
/* ---------- 1.3 Les nombres inattendus ---------- */
SC.scenes.ma3=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<line x1="560" y1="${cy}" x2="1180" y2="${cy}" stroke="#fff" opacity=".4"/><line x1="${cx}" y1="20" x2="${cx}" y2="380" stroke="#fff" opacity=".4"/>`;
  g+=`<circle class="dr" cx="${cx}" cy="${cy}" r="130" fill="none" stroke="var(--acc)" stroke-width="2"/>`;
  for(let k=0;k<12;k++){const a=k*Math.PI/6;g+=`<circle class="pop" style="animation-delay:${f1(k*.08)}s" cx="${f1(cx+130*Math.cos(a))}" cy="${f1(cy-130*Math.sin(a))}" r="${k%3?4:7}" fill="${k%3?'#fff':'var(--acc2)'}"/>`;}
  g+=arrow(cx,cy,cx+130,cy,'var(--acc2)',2.4)+arrow(cx,cy,cx,cy-130,'var(--acc)',2.4);return g;};

FIG['ma3-ladder']=n=>{
  const L=[['ℕ','Entiers naturels','0, 1, 2, 3…','compter'],['ℤ','Entiers relatifs','−3, −2, −1…','soustraire sans limite'],['ℚ','Rationnels','1/3, −7/2…','diviser'],['ℝ','Réels','√2, π…','mesurer toute longueur'],['ℂ','Complexes','i, 2 + 3i…','résoudre toute équation polynomiale']];
  const W=n?360:900;let g='';
  if(n){const Hh=290;L.forEach(([s,t,e,op],i)=>{const k=L.length-1-i,pad=k*9,y=14+k*40,h=Hh-y-10-k*10;
      g+=`<rect class="pop" style="animation-delay:${f1(i*.12)}s" x="${pad}" y="${y}" width="${W-2*pad}" height="${Math.max(40,h)}" rx="14" fill="var(--acc)" opacity="${f1(.07+i*.05)}" stroke="var(--ink3)"/>`;});
    L.forEach(([s,t,e,op],i)=>{const k=L.length-1-i,y=14+k*40;g+=T(k*9+12,y+27,s,'font-size="20" font-weight="700" fill="var(--acc-ink)" font-family="Georgia, serif"')+T(k*9+40,y+18,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"')+T(k*9+40,y+34,esc(e+' · '+op),'font-size="11.5" fill="var(--ink2)"');});
    return svg(W,Hh,"Les ensembles de nombres emboîtés, des entiers naturels aux complexes",g);}
  const Hh=330;L.forEach(([s,t,e,op],i)=>{const k=L.length-1-i,x=10+k*44,y=20+k*28,w=880-k*88,h=290-k*56;
    g+=`<rect class="pop" style="animation-delay:${f1(i*.12)}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="var(--acc)" opacity="${f1(.07+i*.05)}" stroke="var(--ink3)"/>`;});
  L.forEach(([s,t,e,op],i)=>{const k=L.length-1-i,x=10+k*44,y=20+k*28;g+=T(x+14,y+22,s,'font-size="20" font-weight="700" fill="var(--acc-ink)" font-family="Georgia, serif"')+T(x+44,y+20,esc(t)+'  ·  '+esc(e),'font-size="13" font-weight="700" fill="var(--ink)"');
    g+=T(x+w0(k)-14,y+20,esc('pour '+op),'font-size="12" fill="var(--ink2)" text-anchor="end"');});
  function w0(k){return 880-k*88;}
  g+=T(450,236,'Chaque extension garde les règles de calcul','font-size="13" text-anchor="middle" fill="var(--ink2)"')+T(450,254,'et rend possible une opération nouvelle.','font-size="13" text-anchor="middle" fill="var(--ink2)"');
  return svg(W,Hh,"Les ensembles de nombres emboîtés, des entiers naturels aux complexes",g);};

FIG['ma3-bombelli']=n=>{
  const W=n?360:900,Hh=n?570:340;let g='';
  const gx=n?20:30,gy=n?20:30,gw=n?320:400,gh=n?250:280,X=x=>gx+(x+5)/10*gw,Y=y=>gy+gh/2-y/60*gh/2;
  g+=`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="var(--card)" stroke="var(--line)"/><line x1="${gx}" y1="${Y(0)}" x2="${gx+gw}" y2="${Y(0)}" stroke="var(--ink3)"/><line x1="${X(0)}" y1="${gy}" x2="${X(0)}" y2="${gy+gh}" stroke="var(--ink3)"/>`;
  let d='',pen=false;for(let x=-5;x<=5.001;x+=.05){const y=x*x*x-15*x-4;if(Math.abs(y)>60){pen=false;continue;}d+=(pen?' L':' M')+f1(X(x))+' '+f1(Y(y));pen=true;}
  g+=`<path class="dr" d="${d.trim()}" fill="none" stroke="var(--acc-ink)" stroke-width="2.2"/>`;
  [4,-2+Math.sqrt(3),-2-Math.sqrt(3)].forEach((x,i)=>{g+=`<circle class="pop" style="animation-delay:${f1(.4+i*.15)}s" cx="${f1(X(x))}" cy="${f1(Y(0))}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`;});
  g+=T(f1(X(4)),Y(0)+22,'x = 4','font-size="12.5" text-anchor="middle" font-weight="700" fill="var(--ink)"')+T(gx+8,gy+18,'y = x³ − 15x − 4','font-size="12.5" fill="var(--acc-ink)"');
  const tx=n?0:470,ty=n?gy+gh+36:46;const Lb=n?[['Trois solutions réelles :','4 ; −2 + √3 ; −2 − √3'],['La formule de Cardano donne :','∛(2 + √−121) + ∛(2 − √−121)'],['Bombelli remarque que','(2 + √−1)³ = 2 + √−121'],['donc la somme vaut','(2 + √−1) + (2 − √−1) = 4']]:[['La courbe coupe l\'axe trois fois : trois solutions réelles,','4, −2 + √3 et −2 − √3.'],['Pourtant, la formule de Cardano donne','∛(2 + √−121) + ∛(2 − √−121)'],['Bombelli calcule avec √−1 comme avec un nombre :','(2 + √−1)³ = 2 + 11√−1 = 2 + √−121'],['Les racines cubiques valent 2 ± √−1, et leur somme','(2 + √−1) + (2 − √−1) = 4']];
  g+=lab(tx,ty,'Bombelli, 1572 : x³ = 15x + 4');Lb.forEach(([a,b],i)=>{g+=small(tx,ty+30+i*(n?56:62),a)+T(tx,ty+52+i*(n?56:62),esc(b),'font-size="14.5" font-weight="700" fill="var(--acc-ink)"');});
  return svg(W,Hh,"L'équation de Bombelli : trois solutions réelles atteintes en passant par des racines de nombres négatifs",g);};

FIG['ma3-plane']=n=>{
  const W=n?360:900,Hh=n?560:340;let g='';const cx=n?180:200,cy=n?180:170,u=n?52:58;
  g+=`<line x1="${cx-3.2*u}" y1="${cy}" x2="${cx+3.2*u}" y2="${cy}" stroke="var(--ink3)"/><line x1="${cx}" y1="${cy-2.8*u}" x2="${cx}" y2="${cy+2.8*u}" stroke="var(--ink3)"/>`;
  for(let k=-3;k<=3;k++)if(k){g+=`<line x1="${cx+k*u}" y1="${cy-3}" x2="${cx+k*u}" y2="${cy+3}" stroke="var(--ink3)"/>`;}
  g+=T(cx+3.2*u-4,cy-8,'réels','font-size="11.5" text-anchor="end" fill="var(--ink3)"')+T(cx+6,cy-2.8*u+12,'imaginaires','font-size="11.5" fill="var(--ink3)"');
  g+=`<circle cx="${cx}" cy="${cy}" r="${u}" fill="none" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
  const P=[[1,0,'1'],[0,1,'i'],[-1,0,'i² = −1'],[0,-1,'i³ = −i']];P.forEach(([a,b,l],i)=>{const x=cx+a*u,y=cy-b*u;g+=`<circle class="pop" style="animation-delay:${f1(i*.2)}s" cx="${x}" cy="${y}" r="6" fill="var(--acc)" stroke="var(--ink)"/>`+T(x+(a<0?-10:10),y+(b<0?20:-10),esc(l),`font-size="13" font-weight="700" fill="var(--acc-ink)" text-anchor="${a<0?'end':'start'}"`);});
  for(let i=0;i<3;i++){const a0=i*Math.PI/2+.15,a1=(i+1)*Math.PI/2-.15,r=u*1.35;g+=`<path class="dr" style="animation-delay:${f1(.3+i*.2)}s" d="M${f1(cx+r*Math.cos(a0))} ${f1(cy-r*Math.sin(a0))} A ${r} ${r} 0 0 0 ${f1(cx+r*Math.cos(a1))} ${f1(cy-r*Math.sin(a1))}" fill="none" stroke="var(--acc2)" stroke-width="2"/>`;}
  const zx=cx+2*u,zy=cy-1.4*u;g+=arrow(cx,cy,zx,zy,'var(--ink)',1.8)+T(zx+8,zy-4,'z = 2 + 1,4 i','font-size="12.5" fill="var(--ink)"');
  g+=`<line x1="${zx}" y1="${zy}" x2="${zx}" y2="${cy}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
  const tx=n?0:470,ty=n?cy+3*u+20:50;
  g+=lab(tx,ty,'Le plan de Wessel, Argand et Gauss');
  const lines=n?["Un complexe a + ib est un point :","a en abscisse, b en ordonnée.","Multiplier par i fait tourner d'un","quart de tour autour de l'origine.","Deux quarts de tour font un demi-tour :","c'est pourquoi i² = −1."]:["Un nombre complexe a + ib est un point du plan :","a en abscisse, b en ordonnée.","","Multiplier par i fait tourner d'un quart de tour","autour de l'origine (flèches jaunes).","Deux quarts de tour font un demi-tour, qui envoie 1","sur −1 : c'est pourquoi i² = −1.","","Le mystère algébrique devient une évidence géométrique."];
  lines.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Le plan complexe : multiplier par i revient à tourner d'un quart de tour",g);};

FIG['ma3-frise']=n=>{
  const ev=[[100,'Neuf Chapitres','négatifs en rouge et noir',0],[628,'Brahmagupta','règles des signes',1],[1545,'Cardano','√ de négatifs',0],[1572,'Bombelli','calculer avec √−1',1],[1637,'Descartes','« imaginaires »',0],[1748,'Euler','e^(iθ) = cos θ + i sin θ',1],[1806,'Argand','le plan complexe',0],[1843,'Hamilton','quaternions',1]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,String(y===100?'vers 100':y),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise des nombres négatifs et imaginaires",g);}
  const W=900,Hh=300,x=y=>y<1500?60+(y-0)/1500*260:330+(y-1500)/360*530;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/><path d="M322 150 l6 20 M330 150 l6 20" stroke="var(--ink3)"/>`;
  [0,500,1000,1500,1600,1700,1800].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=lv?222:92;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${lv?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,String(y===100?'vers 100':y),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,28,"Deux échelles de temps : l'axe est dilaté après 1500.");
  return svg(W,Hh,"Frise des nombres négatifs et imaginaires, de la Chine à Hamilton",g);};

/* ---------- 2.1 Le calcul infinitésimal ---------- */
SC.scenes.ma4=(r,W,Hh)=>{let g='';const X=x=>600+x*55,Y=y=>340-y*26;
  let d='';for(let x=0;x<=10;x+=.1)d+=(x?' L':'M')+f1(X(x))+' '+f1(Y(2+Math.sin(x*.8)*1.6+x*.6));g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="2.4"/>`;
  for(let i=0;i<20;i++){const x=i*.5,y=2+Math.sin((x+.25)*.8)*1.6+(x+.25)*.6;g+=`<rect class="pop" style="animation-delay:${f1(i*.04)}s" x="${f1(X(x))}" y="${f1(Y(y))}" width="${f1(.5*55-2)}" height="${f1(340-Y(y))}" fill="var(--acc)" opacity=".28"/>`;}
  const x0=6,y0=2+Math.sin(x0*.8)*1.6+x0*.6,s=Math.cos(x0*.8)*1.6*.8+.6;g+=`<line x1="${f1(X(x0-2.5))}" y1="${f1(Y(y0-2.5*s))}" x2="${f1(X(x0+2.5))}" y2="${f1(Y(y0+2.5*s))}" stroke="var(--acc2)" stroke-width="2.4"/><circle cx="${f1(X(x0))}" cy="${f1(Y(y0))}" r="7" fill="var(--acc2)"/>`;return g;};

FIG['ma4-exhaust']=n=>{
  const W=n?360:900,Hh=n?560:320;let g='';const sides=[6,12,24],R=n?52:62;
  const poly=(cx,cy,k,r,inn)=>{let d='';for(let j=0;j<=k;j++){const a=j*2*Math.PI/k-Math.PI/2;const rr=inn?r:r/Math.cos(Math.PI/k);d+=(j?' L':'M')+f1(cx+rr*Math.cos(a))+' '+f1(cy+rr*Math.sin(a));}return d;};
  sides.forEach((k,i)=>{const cx=n?60+i*120:90+i*170,cy=n?90:110;g+=`<path d="${poly(cx,cy,k,R,false)}" fill="var(--acc2)" opacity=".3" stroke="var(--ink)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--acc-ink)" stroke-width="2"/><path class="dr" d="${poly(cx,cy,k,R,true)}" fill="var(--acc)" opacity=".35" stroke="var(--ink)"/>`+T(cx,cy+R+(n?28:34),k+' côtés','font-size="13" text-anchor="middle" font-weight="700" fill="var(--ink)"');
    const lo=k*Math.sin(Math.PI/k),hi=k*Math.tan(Math.PI/k);g+=T(cx,cy+R+(n?46:54),lo.toFixed(4).replace('.',',')+' < π < '+hi.toFixed(4).replace('.',','),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');});
  const tx=n?0:560,ty=n?250:40;
  g+=lab(tx,ty,'Archimède : 96 côtés');g+=T(tx,ty+34,'3 10/71 < π < 3 1/7','font-size="18" font-weight="700" fill="var(--acc-ink)"')+small(tx,ty+58,'soit 3,1408 < π < 3,1429');
  const L=n?["Le cercle est pris en étau entre deux","polygones réguliers. En doublant le nombre","de côtés (6, 12, 24, 48, 96), l'écart se","resserre. Archimède calcule les racines","nécessaires à la main, sans notation","décimale. La méthode d'exhaustion","conclut par l'absurde : l'aire ne peut","être ni plus grande ni plus petite."]:["Le cercle est pris en étau entre deux polygones","réguliers. En doublant le nombre de côtés","(6, 12, 24, 48, 96), l'écart se resserre.","","Archimède calcule à la main les racines carrées","nécessaires, sans notation décimale.","La méthode d'exhaustion conclut par l'absurde :","l'aire ne peut être ni plus grande ni plus petite."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+88+i*20,t);});
  return svg(W,Hh,"Le cercle encadré par des polygones inscrits et circonscrits de 6, 12 et 24 côtés",g);};

FIG['ma4-tangent']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';const gx=n?20:30,gy=20,gw=n?320:440,gh=n?280:290,X=x=>gx+x/3*gw,Y=y=>gy+gh-y/7*gh;
  g+=`<defs><clipPath id="mtg${n?1:0}"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}"/></clipPath></defs><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="var(--card)" stroke="var(--line)"/><g clip-path="url(#mtg${n?1:0})">`;
  let d='';for(let x=0;x<=2.6;x+=.02)d+=(x?' L':'M')+f1(X(x))+' '+f1(Y(x*x));g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`;
  const a=1;[1.2,.6,.25].forEach((h,i)=>{const s=2*a+h;const x1=.15,x2=2.6;g+=`<line class="dr" style="animation-delay:${f1(i*.25)}s" x1="${f1(X(x1))}" y1="${f1(Y(a*a+s*(x1-a)))}" x2="${f1(X(x2))}" y2="${f1(Y(a*a+s*(x2-a)))}" stroke="var(--acc-ink)" stroke-width="1.3" opacity="${f1(.4+i*.2)}"/><circle cx="${f1(X(a+h))}" cy="${f1(Y((a+h)*(a+h)))}" r="4.5" fill="var(--acc-ink)" opacity="${f1(.4+i*.2)}"/>`;});
  g+=`<line x1="${f1(X(.2))}" y1="${f1(Y(1+2*(.2-1)))}" x2="${f1(X(2.6))}" y2="${f1(Y(1+2*1.6))}" stroke="var(--acc2)" stroke-width="3"/><circle cx="${X(a)}" cy="${Y(1)}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`+T(X(a)+10,Y(1)+18,'x = 1','font-size="12" fill="var(--ink)"')+'</g>'+T(gx+8,gy+18,'f(x) = x²','font-size="12.5" fill="var(--ink)"');
  const tx=n?0:500,ty=n?gy+gh+36:46;g+=lab(tx,ty,'De la sécante à la tangente');
  const rows=[['h = 1,2','pente 3,2'],['h = 0,6','pente 2,6'],['h = 0,25','pente 2,25'],['h → 0','pente → 2']];
  rows.forEach(([a1,b1],i)=>{g+=T(tx,ty+30+i*22,a1,'font-size="13" fill="var(--ink2)"')+T(tx+110,ty+30+i*22,b1,`font-size="13" font-weight="700" fill="${i===3?'var(--acc-ink)':'var(--ink)'}"`);});
  const L=n?["La pente de la sécante vaut 2 + h.","Quand h tend vers 0, elle tend vers 2 :","c'est la pente de la tangente, la","dérivée de x² en 1."]:["La pente de la sécante entre 1 et 1 + h vaut","[(1 + h)² − 1] / h = 2 + h.","Quand h tend vers 0, elle tend vers 2 : c'est la","pente de la tangente (en jaune), la dérivée en 1.","Leibniz la note dy/dx, Newton parle de fluxion."];
  L.forEach((t,i)=>g+=small(tx,ty+130+i*20,t));
  return svg(W,Hh,"Des sécantes de plus en plus proches de la tangente à la parabole",g);};

FIG['ma4-area']=n=>{
  const W=n?360:900,Hh=n?600:330;let g='';
  const panel=(ox,oy,w,h,N)=>{const X=x=>ox+x/2*w,Y=y=>oy+h-y/4.4*h;let s=`<rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="var(--card)" stroke="var(--line)"/>`;let sum=0;
    for(let i=0;i<N;i++){const x=i*2/N,y=(x+1/N)*(x+1/N);sum+=y*2/N;s+=`<rect class="pop" style="animation-delay:${f1(i*.03)}s" x="${f1(X(x))}" y="${f1(Y(y))}" width="${f1(w/N)}" height="${f1(oy+h-Y(y))}" fill="var(--acc)" opacity=".45" stroke="var(--ink)" stroke-width=".6"/>`;}
    let d='';for(let x=0;x<=2;x+=.02)d+=(x?' L':'M')+f1(X(x))+' '+f1(Y(x*x));s+=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    s+=T(ox+w/2,oy+h+20,N+' rectangles : '+sum.toFixed(3).replace('.',','),'font-size="12" text-anchor="middle" fill="var(--ink2)"');return s;};
  if(n){g+=panel(10,20,160,150,4)+panel(190,20,160,150,16);}else{g+=panel(20,30,180,190,4)+panel(220,30,180,190,16)+panel(420,30,180,190,64);}
  const tx=n?0:630,ty=n?236:50;g+=lab(tx,ty,'Aire sous y = x², de 0 à 2');g+=T(tx,ty+34,'limite : 8/3 ≈ 2,667','font-size="16" font-weight="700" fill="var(--acc-ink)"');
  const L=n?["Plus les rectangles sont étroits, plus la","somme approche l'aire exacte. Leibniz","note cette limite ∫ x² dx.","","Le théorème fondamental donne la valeur","sans additionner : une fonction dont la","dérivée est x² est x³/3, et","2³/3 − 0³/3 = 8/3."]:["Plus les rectangles sont étroits, plus","la somme approche l'aire exacte.","Leibniz note la limite ∫ x² dx.","","Le théorème fondamental donne la valeur","sans additionner : x³/3 a pour dérivée x²,","donc l'aire vaut 2³/3 − 0 = 8/3."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+66+i*20,t);});
  return svg(W,Hh,"Approximation de l'aire sous une parabole par des rectangles de plus en plus nombreux",g);};

FIG['ma4-frise']=n=>{
  const ev=[[-250,'Archimède','exhaustion, π, parabole',0],[1636,'Fermat','maxima et tangentes',1],[1666,'Newton','fluxions (non publiées)',2],[1684,'Leibniz','Nova Methodus, dx et ∫',3],[1734,'Berkeley','The Analyst',0],[1821,'Cauchy','la limite',1],[1861,'Weierstrass','ε et δ',0],[1961,'Robinson','analyse non standard',1]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,y<0?'vers 250 av. J.-C.':(y===1636||y===1861?'vers '+y:String(y)),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise du calcul infinitésimal",g);}
  const W=900,Hh=300,x=y=>y<0?70:150+(y-1620)/360*700;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/><path d="M110 150 l6 20 M118 150 l6 20" stroke="var(--ink3)"/>`;
  [1650,1700,1750,1800,1850,1900,1950].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=[96,222,62,262][lv],dn=lv%2===1;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${dn?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,y<0?'≈ 250 av.':String(y),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,16,"Des Grecs à Robinson : une méthode féconde, longtemps sans fondement.");
  return svg(W,Hh,"Frise du calcul infinitésimal, d'Archimède à Robinson",g);};

Object.assign(META,{
 'ma3-ladder':{k:'Structure',t:'Des nombres emboîtés',c:"Chaque ensemble contient le précédent et permet une opération nouvelle : soustraire, diviser, mesurer toute longueur, résoudre toute équation polynomiale.",s:"Schéma de la plateforme"},
 'ma3-bombelli':{k:'Calcul',t:"L'équation de Bombelli",c:"L'équation x³ = 15x + 4 a trois solutions réelles, mais la formule de Cardano passe par √−121. En calculant avec √−1, Bombelli retrouve x = 4.",s:"R. Bombelli, L'Algebra (1572)"},
 'ma3-plane':{k:'Géométrie',t:'Le plan complexe',c:"Représenter a + ib comme un point du plan donne un sens concret à i : multiplier par i, c'est tourner d'un quart de tour.",s:"Wessel (1797), Argand (1806), Gauss (1831)"},
 'ma3-frise':{k:'Frise',t:'Négatifs et imaginaires',c:"Deux mille ans séparent les baguettes rouges et noires de la Chine des quaternions de Hamilton.",s:"D'après Merino (2006) et Bakker et al. (2015)"},
 'ma4-exhaust':{k:'Méthode',t:"L'étau d'Archimède",c:"Des polygones inscrits et circonscrits encadrent le cercle de plus en plus étroitement. Avec 96 côtés, Archimède obtient π à deux millièmes près.",s:"Archimède, De la mesure du cercle, proposition 3"},
 'ma4-tangent':{k:'Dérivée',t:'De la sécante à la tangente',c:"La pente d'une sécante entre deux points proches tend vers une valeur limite quand l'écart diminue : c'est la dérivée.",s:"Schéma de la plateforme"},
 'ma4-area':{k:'Intégrale',t:'Des rectangles à l\'aire',c:"Additionner des rectangles de plus en plus étroits approche l'aire sous la courbe ; le théorème fondamental la donne directement.",s:"Schéma de la plateforme"},
 'ma4-frise':{k:'Frise',t:'Du calcul à l\'analyse',c:"Les méthodes infinitésimales précèdent de loin leurs fondements : il faut attendre Cauchy et Weierstrass, puis Robinson.",s:"D'après Wikipédia et Katz (2011)"}
});

/* ---------- 2.2 Géométries non euclidiennes ---------- */
SC.scenes.ma5=(r,W,Hh)=>{let g='';const cx=880,cy=200,R=170;
  g+=`<circle class="dr" cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  const geo=(a1,a2,col,del)=>{const p1=[cx+R*Math.cos(a1),cy+R*Math.sin(a1)],p2=[cx+R*Math.cos(a2),cy+R*Math.sin(a2)];const da=(a2-a1)/2,rr=R*Math.tan(Math.abs(da));const sw=da>0?0:1;return `<path class="dr" style="animation-delay:${del}s" d="M${f1(p1[0])} ${f1(p1[1])} A ${f1(rr)} ${f1(rr)} 0 0 ${sw} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${col}" stroke-width="2"/>`;};
  for(let k=0;k<7;k++){const a=k*.9;g+=geo(a,a+1.6+.3*(k%3),k%2?'var(--acc)':'var(--acc2)',f1(k*.12));}return g;};

FIG['ma5-three']=n=>{
  const W=n?360:900,Hh=n?640:330;let g='';
  const P=[['Euclidienne','une seule parallèle','angles = 180°','courbure nulle',0],['Sphérique','aucune parallèle','angles > 180°','courbure positive',1],['Hyperbolique','une infinité de parallèles','angles < 180°','courbure négative',-1]];
  P.forEach(([t,a,b,c,k],i)=>{const ox=n?0:i*300,oy=n?i*210:0,cx=ox+(n?90:150),cy=oy+(n?96:120);
    if(k===0)g+=`<path d="M${cx-80} ${cy+40} L${cx+60} ${cy+52} L${cx+80} ${cy-30} L${cx-60} ${cy-42}Z" fill="var(--acc)" opacity=".12" stroke="var(--ink3)"/>`;
    if(k===1)g+=`<circle cx="${cx}" cy="${cy}" r="78" fill="var(--acc)" opacity=".12" stroke="var(--ink3)"/><ellipse cx="${cx}" cy="${cy}" rx="78" ry="22" fill="none" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
    if(k===-1)g+=`<path d="M${cx-85} ${cy-40} Q ${cx} ${cy+20} ${cx+85} ${cy-40} L ${cx+85} ${cy+30} Q ${cx} ${cy+5} ${cx-85} ${cy+30}Z" fill="var(--acc)" opacity=".12" stroke="var(--ink3)"/><path d="M${cx-85} ${cy-40} Q ${cx-95} ${cy-5} ${cx-85} ${cy+30} M${cx+85} ${cy-40} Q ${cx+95} ${cy-5} ${cx+85} ${cy+30}" fill="none" stroke="var(--ink3)"/>`;
    const A=[cx-48,cy+28],B=[cx+48,cy+28],C=[cx,cy-46],bulge=k*14;
    const side=(p,q)=>{const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),nx=dy/L,ny=-dx/L;const ccx=(A[0]+B[0]+C[0])/3,ccy=(A[1]+B[1]+C[1])/3;const s=((mx-ccx)*nx+(my-ccy)*ny)>0?1:-1;return ` Q ${f1(mx+nx*s*bulge)} ${f1(my+ny*s*bulge)} ${q[0]} ${q[1]}`;};
    g+=`<path class="dr" style="animation-delay:${f1(i*.2)}s" d="M${A[0]} ${A[1]}${side(A,B)}${side(B,C)}${side(C,A)}Z" fill="var(--acc2)" opacity=".55" stroke="var(--acc-ink)" stroke-width="2"/>`;
    const tx=n?ox+190:ox+20,ty=n?oy+40:oy+226;g+=T(tx,ty,esc(t),'font-size="15" font-weight="700" fill="var(--ink)"')+T(tx,ty+22,esc(a),'font-size="12.5" fill="var(--ink2)"')+T(tx,ty+42,esc(b),'font-size="13" font-weight="700" fill="var(--acc-ink)"')+T(tx,ty+62,esc(c),'font-size="12.5" fill="var(--ink2)"');});
  return svg(W,Hh,"Trois géométries : euclidienne, sphérique et hyperbolique, avec leurs triangles",g);};

FIG['ma5-disc']=n=>{
  const W=n?360:900,Hh=n?600:340;let g='';const cx=n?180:180,cy=n?170:170,R=n?150:150;
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`;
  const arc=(a1,a2,col,w,del)=>{const p1=[cx+R*Math.cos(a1),cy-R*Math.sin(a1)],p2=[cx+R*Math.cos(a2),cy-R*Math.sin(a2)];let da=a2-a1;const rr=R*Math.tan(Math.abs(da)/2);return `<path class="dr" style="animation-delay:${del}s" d="M${f1(p1[0])} ${f1(p1[1])} A ${f1(rr)} ${f1(rr)} 0 0 ${da>0?1:0} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${col}" stroke-width="${w}"/>`;};
  /* droite d (horizontale, un diamètre) et un point P au-dessus ; plusieurs droites par P ne coupant pas d */
  /* une géodésique = arc d'un cercle orthogonal au bord ; on échantillonne ce cercle et on garde la partie intérieure */
  const orth=(ox,oy,col,w,del)=>{const rr=Math.sqrt(ox*ox+oy*oy-1);let d='',pen=false;for(let k=0;k<=360;k++){const a=k*Math.PI/180,x=ox+rr*Math.cos(a),y=oy+rr*Math.sin(a);if(x*x+y*y>1.0005){pen=false;continue;}d+=(pen?' L':' M')+f1(cx+x*R)+' '+f1(cy-y*R);pen=true;}return `<path class="dr" style="animation-delay:${del}s" d="${d.trim()}" fill="none" stroke="${col}" stroke-width="${w}"/>`;};
  g+=orth(0,-2.2,'var(--ink)',2.6,0);
  const P=[cx,cy-40],py=40/R,my=(py+1/py)/2;
  [-1.5,-0.6,0.6,1.5].forEach((t,i)=>g+=orth(t,my,i%2?'var(--acc-ink)':'var(--acc)',2,f1(.3+i*.15)));
  g+=`<circle cx="${P[0]}" cy="${P[1]}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`+T(P[0]+10,P[1]-8,'P','font-size="14" font-weight="700" fill="var(--ink)"')+T(cx,cy+R*.38,'d','font-size="14" font-style="italic" fill="var(--ink)" text-anchor="middle"');
  const tx=n?0:380,ty=n?cy+R+40:50;g+=lab(tx,ty,'Le disque de Poincaré');
  const L=n?["Le plan hyperbolique tout entier tient","dans le disque. Les « droites » sont des","arcs de cercle perpendiculaires au bord.","Par le point P passent plusieurs droites","qui ne coupent jamais d : le postulat","des parallèles est faux. Le bord est à","une distance infinie."]:["Le plan hyperbolique tout entier tient dans le disque.","Les « droites » sont des arcs de cercle qui coupent le","bord à angle droit (et les diamètres).","","Par le point P passent plusieurs droites qui ne","rencontrent jamais la droite d : le postulat des","parallèles est faux, et pourtant aucune contradiction.","","Près du bord, les longueurs s'allongent sans fin :","le bord est à une distance infinie de tout point."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Le disque de Poincaré : plusieurs parallèles à une droite passent par un même point",g);};

FIG['ma5-sphere']=n=>{
  const W=n?360:900,Hh=n?540:320;let g='';const cx=n?180:170,cy=n?150:160,R=n?120:130;
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--acc)" opacity=".1" stroke="var(--ink)" stroke-width="1.6"/>`;
  const tilt=.35,pt=(lat,lon)=>{const x=Math.cos(lat)*Math.sin(lon),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(lon);const y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);return [cx+x*R,cy-y2*R,z2];};
  const path=(f,t0,t1,col,w,dash)=>{let d='',pen=false;for(let t=t0;t<=t1+1e-9;t+=(t1-t0)/80){const p=f(t);if(p[2]<-.02){pen=false;continue;}d+=(pen?' L':' M')+f1(p[0])+' '+f1(p[1]);pen=true;}return `<path d="${d.trim()}" fill="none" stroke="${col}" stroke-width="${w}" ${dash?'stroke-dasharray="3 4"':''}/>`;};
  g+=path(t=>pt(0,t),-Math.PI,Math.PI,'var(--ink3)',1,true);
  g+=path(t=>pt(t,-Math.PI/4),0,Math.PI/2,'var(--acc-ink)',3)+path(t=>pt(t,Math.PI/4),0,Math.PI/2,'var(--acc-ink)',3)+path(t=>pt(0,t),-Math.PI/4,Math.PI/4,'var(--acc-ink)',3);
  const N=pt(Math.PI/2,0),A=pt(0,-Math.PI/4),B=pt(0,Math.PI/4);[N,A,B].forEach(p=>g+=`<circle class="pop" cx="${f1(p[0])}" cy="${f1(p[1])}" r="6" fill="var(--acc2)" stroke="var(--ink)"/>`);
  g+=T(f1(N[0]),f1(N[1]-12),'pôle Nord','font-size="12" text-anchor="middle" fill="var(--ink)"')+T(f1(A[0]-8),f1(A[1]+20),'90°','font-size="12.5" text-anchor="end" fill="var(--acc-ink)" font-weight="700"')+T(f1(B[0]+8),f1(B[1]+20),'90°','font-size="12.5" fill="var(--acc-ink)" font-weight="700"')+T(f1(N[0]),f1(N[1]+26),'90°','font-size="12.5" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"');
  const tx=n?0:360,ty=n?cy+R+40:50;g+=lab(tx,ty,'Un triangle à trois angles droits');g+=T(tx,ty+32,'90° + 90° + 90° = 270°','font-size="17" font-weight="700" fill="var(--acc-ink)"');
  const L=n?["Deux méridiens écartés de 90° et un quart","d'équateur forment un triangle. Chaque","côté est un arc de grand cercle, le plus","court chemin sur la sphère. Le triangle","couvre un huitième de la sphère : l'excès","de 90° est proportionnel à cette aire."]:["Deux méridiens écartés de 90° et un quart d'équateur","forment un triangle dont chaque côté est un arc de grand","cercle, le plus court chemin sur la sphère.","","Ce triangle couvre un huitième de la sphère. L'excès sur","180°, ici 90°, est proportionnel à son aire. Un petit","triangle, comme un champ, paraît euclidien : son excès","est imperceptible."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+62+i*20,t);});
  return svg(W,Hh,"Un triangle tracé sur la sphère, avec trois angles droits",g);};

FIG['ma5-frise']=n=>{
  const ev=[[-300,'Euclide','5ᵉ postulat',0],[1733,'Saccheri','nier pour réfuter',1],[1829,'Lobatchevski','première publication',0],[1832,'Bolyai','Appendix',1],[1854,'Riemann','espaces courbes',2],[1868,'Beltrami','un modèle',3],[1899,'Hilbert','axiomes de la géométrie',0],[1915,'Einstein','relativité générale',1]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,y<0?'vers 300 av. J.-C.':String(y),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise des géométries non euclidiennes",g);}
  const W=900,Hh=300,x=y=>y<0?70:150+(y-1720)/210*700;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/><path d="M110 150 l6 20 M118 150 l6 20" stroke="var(--ink3)"/>`;
  [1750,1800,1850,1900].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=[96,222,62,262][lv],dn=lv%2===1;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${dn?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,y<0?'≈ 300 av.':String(y),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,16,"Deux mille ans d'efforts pour démontrer un postulat, puis un siècle pour s'en affranchir.");
  return svg(W,Hh,"Frise des géométries non euclidiennes, d'Euclide à Einstein",g);};

/* ---------- 2.3 Symétries et structures ---------- */
SC.scenes.ma6=(r,W,Hh)=>{let g='';for(let i=0;i<6;i++)for(let j=0;j<4;j++){const x=620+i*95,y=40+j*95;g+=`<g transform="translate(${x} ${y}) rotate(${(i+j)%2?0:45} 40 40)"><path class="pop" style="animation-delay:${f1((i+j)*.06)}s" d="M40 6 L52 32 L80 40 L52 48 L40 74 L28 48 L0 40 L28 32Z" fill="${(i+j)%2?'var(--acc)':'var(--acc2)'}" opacity=".5"/></g>`;}return g;};

const Fglyph=(x,y,s,tr,col)=>`<g transform="translate(${x} ${y}) ${tr}"><rect x="${-s}" y="${-s}" width="${2*s}" height="${2*s}" fill="none" stroke="var(--ink3)" stroke-width="1"/><path d="M${f1(-s*.4)} ${f1(s*.65)} L${f1(-s*.4)} ${f1(-s*.65)} L${f1(s*.45)} ${f1(-s*.65)} M${f1(-s*.4)} ${f1(-s*.05)} L${f1(s*.25)} ${f1(-s*.05)}" fill="none" stroke="${col}" stroke-width="${f1(s*.16)}" stroke-linecap="round"/></g>`;

FIG['ma6-square']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';
  const E=[['e','identité',''],['r','rotation 90°','rotate(-90)'],['r²','rotation 180°','rotate(180)'],['r³','rotation 270°','rotate(90)'],['s','miroir vertical','scale(-1 1)'],['rs','miroir diagonal','rotate(-90) scale(-1 1)'],['r²s','miroir horizontal','rotate(180) scale(-1 1)'],['r³s','autre diagonale','rotate(90) scale(-1 1)']];
  const cols=n?2:4,cw=n?180:200,ch=n?118:130,ox=n?0:40,oy=n?10:20;
  E.forEach(([nm,d,tr],i)=>{const c=i%cols,rw=Math.floor(i/cols),x=ox+c*cw+(n?50:60),y=oy+rw*ch+48;g+=`<g class="pop" style="animation-delay:${f1(i*.08)}s">${Fglyph(x,y,30,tr,i<4?'var(--acc-ink)':'var(--ink)')}</g>`+T(x+44,y-6,nm,'font-size="16" font-weight="700" fill="var(--acc-ink)" font-family="Georgia, serif"')+T(x+44,y+14,esc(d),'font-size="11.5" fill="var(--ink2)"');});
  const yb=oy+(E.length/cols)*ch+(n?16:4);g+=small(0,yb,n?"Quatre rotations, quatre réflexions :":"Quatre rotations (en couleur) et quatre réflexions laissent le carré inchangé. Composer deux d'entre elles en donne une troisième :")+small(0,yb+20,n?"le groupe D₄. Composer deux symétries":"c'est le groupe D₄. La lettre F, sans symétrie propre, montre l'effet de chaque opération.")+(n?small(0,yb+40,"en donne une troisième."):'');
  return svg(W,Hh,"Les huit symétries du carré, montrées par l'effet sur une lettre F",g);};

FIG['ma6-galois']=n=>{
  const W=n?360:900,Hh=n?580:350;let g='';
  const R=[['2','Babylone, Antiquité','2','oui'],['3','del Ferro, Tartaglia, Cardano (1545)','6','oui'],['4','Ferrari (1545)','24','oui'],['5','Ruffini (1799), Abel (1824)','120','non']];
  const x0=n?0:20,cw=n?[50,0,70,60]:[90,380,170,140],y0=n?40:50,rh=n?84:52;
  const hd=n?['Degré','','Permutations','Formule ?']:['Degré','Qui','Permutations des racines','Formule générale ?'];
  let xx=x0;hd.forEach((h,i)=>{if(cw[i]){g+=T(xx,y0-14,esc(h),'font-size="12" font-weight="700" fill="var(--ink3)"');xx+=cw[i]+(n?40:0);}});
  R.forEach(([d,w,p,o],i)=>{const y=y0+i*rh;g+=`<rect x="${x0-8}" y="${y}" width="${W-x0-8}" height="${rh-8}" rx="8" fill="${o==='non'?'var(--acc)':'var(--card)'}" opacity="${o==='non'?.22:1}" stroke="var(--line)"/>`;
    let x=x0;g+=T(x+6,y+(n?30:28),d,'font-size="18" font-weight="700" fill="var(--ink)"');x+=cw[0]+(n?40:0);
    if(!n){g+=T(x,y+28,esc(w),'font-size="12.5" fill="var(--ink2)"');x+=cw[1];}else g+=T(x0+6,y+(n?62:0),esc(w),'font-size="11.5" fill="var(--ink2)"');
    g+=T(x,y+(n?30:28),p,'font-size="15" font-weight="700" fill="var(--acc-ink)"');x+=cw[2]+(n?40:0);g+=T(x,y+(n?30:28),o,`font-size="15" font-weight="700" fill="${o==='non'?'var(--acc-ink)':'var(--ink)'}"`);});
  const ty=y0+4*rh+(n?20:24);g+=lab(0,ty,"L'idée de Galois (1830-1832)");
  const L=n?["Le groupe des symétries des racines","décide de tout. Jusqu'au degré 4, il se","décompose en étapes simples (groupe","« résoluble »). À partir du degré 5, le","groupe des 120 permutations contient un","bloc indécomposable : pas de formule."]:["Le groupe des symétries des racines décide de tout. Jusqu'au degré 4, il se décompose en étapes","simples et commutatives (groupe « résoluble »), auxquelles correspondent des extractions de racines.","À partir du degré 5, le groupe des 120 permutations contient un bloc de 60 éléments indécomposable : pas de formule."];
  L.forEach((t,i)=>g+=small(0,ty+26+i*20,t));
  return svg(W,Hh,"Pourquoi il n'y a pas de formule générale au-delà du quatrième degré",g);};

FIG['ma6-wallpaper']=n=>{
  const W=n?360:900;let g='';
  const motif=(tr,col)=>`<g transform="${tr}"><path d="M0 0 L14 0 L14 5 L5 5 L5 9 L11 9 L11 13 L5 13 L5 20 L0 20Z" fill="${col}"/></g>`;
  const tiles=[['p1','translations seules',(i,j)=>''],['p2','demi-tours',(i,j)=>(i+j)%2?'rotate(180 7 10)':''],['pm','miroirs',(i,j)=>i%2?'translate(14 0) scale(-1 1)':''],['p4m','carré : rotations et miroirs',(i,j)=>{const k=(i%2)+2*(j%2);return ['','translate(14 0) scale(-1 1)','translate(0 20) scale(1 -1)','translate(14 20) scale(-1 -1)'][k];}]];
  const cell=n?160:200,pw=n?170:215,ox=n?0:10,cs=36;let Hh=n?460:330;
  tiles.forEach(([nm,d,f],k)=>{const c=n?k%2:k,rw=n?Math.floor(k/2):0,x0=ox+c*pw,y0=10+rw*210;
    g+=`<rect x="${x0}" y="${y0}" width="${cell}" height="${cell-20}" rx="8" fill="var(--card)" stroke="var(--line)"/>`;
    g+=`<clipPath id="wp${n?1:0}${k}"><rect x="${x0}" y="${y0}" width="${cell}" height="${cell-20}" rx="8"/></clipPath><g clip-path="url(#wp${n?1:0}${k})">`;
    for(let i=0;i<6;i++)for(let j=0;j<5;j++)g+=`<g transform="translate(${x0+6+i*cs*.78} ${y0+6+j*cs*.78})">${motif(f(i,j),i%2===j%2?'var(--acc-ink)':'var(--acc)')}</g>`;
    g+='</g>'+T(x0,y0+cell+2,nm,'font-size="15" font-weight="700" fill="var(--acc-ink)" font-family="Georgia, serif"')+T(x0+(nm.length*10+12),y0+cell+2,esc(d),'font-size="11.5" fill="var(--ink2)"');});
  const ty=n?440:250;if(!n){g+=lab(10,ty+20,'4 des 17 groupes de papier peint')+small(10,ty+44,"Tout motif qui se répète dans deux directions du plan appartient à l'un des 17 types, définis par leurs symétries.")+small(10,ty+64,"Seules des rotations d'un demi, tiers, quart ou sixième de tour sont compatibles avec une répétition périodique.");}
  else{Hh=520;g+=lab(0,ty,'4 des 17 papiers peints')+small(0,ty+24,"Tout motif périodique du plan appartient")+small(0,ty+42,"à l'un des 17 types possibles.");}
  return svg(W,Hh,"Quatre des dix-sept groupes de papier peint, illustrés par un même motif",g);};

FIG['ma6-noether']=n=>{
  const W=n?360:900;const P=[['Les lois sont les mêmes à tout instant','translation dans le temps','énergie'],['Les lois sont les mêmes en tout lieu','translation dans l\'espace','quantité de mouvement'],['Les lois sont les mêmes dans toutes les directions','rotation','moment cinétique']];let g='';
  const Hh=n?520:300;
  P.forEach(([a,b,c],i)=>{if(n){const y=20+i*150;g+=`<rect x="0" y="${y}" width="${W}" height="56" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(12,y+22,'Symétrie : '+esc(b),'font-size="13" font-weight="700" fill="var(--ink)"')+T(12,y+42,esc(a),'font-size="11.5" fill="var(--ink2)"')+arrow(W/2,y+60,W/2,y+86,'var(--acc-ink)',2)+`<rect x="0" y="${y+90}" width="${W}" height="40" rx="10" fill="var(--acc)" opacity=".25" stroke="var(--ink)"/>`+T(12,y+115,'Conservation : '+esc(c),'font-size="13.5" font-weight="700" fill="var(--acc-ink)"');}
    else{const y=30+i*80;g+=`<rect x="10" y="${y}" width="420" height="60" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(24,y+25,'Symétrie : '+esc(b),'font-size="14" font-weight="700" fill="var(--ink)"')+T(24,y+46,esc(a),'font-size="12" fill="var(--ink2)"')+arrow(440,y+30,520,y+30,'var(--acc-ink)',2.2)+`<rect x="530" y="${y+8}" width="350" height="44" rx="10" fill="var(--acc)" opacity=".25" stroke="var(--ink)"/>`+T(546,y+36,'Conservation : '+esc(c),'font-size="14" font-weight="700" fill="var(--acc-ink)"');}});
  g+=small(n?0:10,Hh-12,n?"Emmy Noether, 1918.":"Emmy Noether, 1918 : à chaque symétrie continue des lois de la nature correspond une grandeur conservée.");
  return svg(W,Hh,"Le théorème de Noether : trois symétries et les trois lois de conservation qui en découlent",g);};

Object.assign(META,{
 'ma5-three':{k:'Comparaison',t:'Trois géométries',c:"Le nombre de parallèles par un point fixe la géométrie : une seule (Euclide), aucune (sphère), une infinité (hyperbolique). La somme des angles d'un triangle suit.",s:"Schéma de la plateforme"},
 'ma5-disc':{k:'Modèle',t:'Le disque de Poincaré',c:"Un modèle du plan hyperbolique, où les droites sont des arcs perpendiculaires au bord. Il prouve que nier le postulat des parallèles ne mène à aucune contradiction.",s:"D'après H. Poincaré (1882)"},
 'ma5-sphere':{k:'Géométrie sphérique',t:'Trois angles droits',c:"Sur la sphère, un triangle peut avoir trois angles droits. L'excès sur 180° est proportionnel à l'aire du triangle.",s:"Schéma de la plateforme"},
 'ma5-frise':{k:'Frise',t:'Du postulat à la courbure',c:"De la tentative de Saccheri à la relativité générale, la géométrie devient l'étude de tous les espaces possibles.",s:"D'après MacTutor et Reich et al."},
 'ma6-square':{k:'Groupe',t:'Les huit symétries du carré',c:"Quatre rotations et quatre réflexions forment un groupe : on peut les composer, chacune a un inverse, et l'identité ne change rien.",s:"Schéma de la plateforme"},
 'ma6-galois':{k:'Théorie de Galois',t:'Pourquoi pas de formule au degré 5',c:"La possibilité d'une formule dépend de la structure du groupe des permutations des racines, qui cesse d'être résoluble à partir du degré 5.",s:"D'après Britannica et la correspondance de Galois"},
 'ma6-wallpaper':{k:'Classification',t:'Les papiers peints',c:"Un même motif, répété avec des symétries différentes, donne des types de papier peint différents. Il en existe exactement 17.",s:"Fedorov (1891), Pólya (1924)"},
 'ma6-noether':{k:'Physique',t:'Le théorème de Noether',c:"Les grandes lois de conservation de la physique découlent de symétries des lois elles-mêmes.",s:"E. Noether, Invariante Variationsprobleme (1918)"}
});

/* ---------- 3.1 Probabilités ---------- */
SC.scenes.ma7=(r,W,Hh)=>{let g='';const ox=640,oy=40;
  for(let row=0;row<8;row++)for(let k=0;k<=row;k++){const x=ox+260+(k-row/2)*46,y=oy+row*34;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="4" fill="#fff" opacity=".6"/>`;}
  const bins=[1,7,21,35,35,21,7,1];bins.forEach((b,i)=>{const x=ox+260+(i-3.5)*46;g+=`<rect class="pop" style="animation-delay:${f1(i*.08)}s" x="${f1(x-18)}" y="${f1(390-b*3.4)}" width="36" height="${f1(b*3.4)}" fill="var(--acc)" opacity=".6"/>`;});
  let d='';for(let x=-4;x<=4;x+=.1)d+=(x>-4?' L':'M')+f1(ox+260+x*46)+' '+f1(390-35*3.4*Math.exp(-x*x/3.5));g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc2)" stroke-width="2.4"/>`;return g;};

FIG['ma7-partis']=n=>{
  const W=n?360:900,Hh=n?560:320;let g='';
  const nodes=n?{r:[180,40],a:[70,140],b:[250,140],ba:[168,240],bb:[296,240]}:{r:[220,50],a:[110,150],b:[330,150],ba:[260,250],bb:[400,250]};
  const box=(p,t,sub,col)=>`<rect class="pop" x="${p[0]-62}" y="${p[1]-22}" width="124" height="44" rx="10" fill="${col}" fill-opacity="${col==='var(--card)'?1:.35}" stroke="var(--ink)"/>`+T(p[0],p[1]-3,esc(t),'font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(p[0],p[1]+14,esc(sub),'font-size="11" text-anchor="middle" fill="var(--ink2)"');
  const edge=(p,q,l)=>`<line x1="${p[0]}" y1="${p[1]+22}" x2="${q[0]}" y2="${q[1]-22}" stroke="var(--ink3)" stroke-width="1.5"/>`+T((p[0]+q[0])/2+(q[0]<p[0]?-12:12),(p[1]+q[1])/2+4,esc(l),`font-size="11.5" fill="var(--acc-ink)" text-anchor="${q[0]<p[0]?'end':'start'}"`);
  g+=edge(nodes.r,nodes.a,'A gagne ½')+edge(nodes.r,nodes.b,'B gagne ½')+edge(nodes.b,nodes.ba,'A ½')+edge(nodes.b,nodes.bb,'B ½');
  g+=box(nodes.r,'Partie arrêtée','A : 2 pts, B : 1 pt','var(--card)')+box(nodes.a,'A atteint 3','A emporte tout','var(--acc)')+box(nodes.b,'2 partout','une manche décide','var(--card)')+box(nodes.ba,'A atteint 3','A emporte tout','var(--acc)')+box(nodes.bb,'B atteint 3','B emporte tout','var(--acc2)');
  const tx=n?0:500,ty=n?320:50;g+=lab(tx,ty,'Le problème des partis');
  const L=n?["Partie en 3 points, mise de 32 pistoles","chacun. On s'arrête à 2 contre 1.","A gagne avec probabilité ½ + ½ × ½ = ¾.","Partage équitable : 48 pistoles pour A,","16 pour B. Tout se joue sur ce qui","aurait pu arriver."]:["Partie en 3 points, mise de 32 pistoles chacun.","On doit s'arrêter quand A mène 2 à 1.","","A gagne si la manche suivante lui revient (½),","ou si elle va à B puis la suivante à A (¼).","Probabilité de victoire de A : ¾.","","Partage équitable : 48 pistoles pour A, 16 pour B.","Pascal raisonne sur les parties qui n'ont pas eu lieu."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Arbre du problème des partis : la part de chaque joueur selon ses chances de gagner",g);};

FIG['ma7-galton']=n=>{
  const W=n?360:900,Hh=n?560:400;let g='';const rows=10,ox=n?180:230,oy=24,dx=n?28:34,dy=n?18:20;
  for(let r=0;r<rows;r++)for(let k=0;k<=r;k++)g+=`<circle cx="${f1(ox+(k-r/2)*dx)}" cy="${oy+r*dy}" r="3" fill="var(--ink3)"/>`;
  const C=k=>{let c=1;for(let i=0;i<k;i++)c=c*(rows-i)/(i+1);return c;};const base=oy+rows*dy+(n?150:150),sc=n?.55:.55;
  for(let k=0;k<=rows;k++){const x=ox+(k-rows/2)*dx,h=C(k)*sc;g+=`<rect class="pop" style="animation-delay:${f1(k*.05)}s" x="${f1(x-dx/2+2)}" y="${f1(base-h)}" width="${dx-4}" height="${f1(h)}" fill="var(--acc)" opacity=".7" stroke="var(--ink)" stroke-width=".6"/>`;}
  let d='';for(let x=-rows/2-.5;x<=rows/2+.5;x+=.05){const y=C(5)*sc*Math.exp(-x*x/(rows/2));d+=(d?' L':'M')+f1(ox+x*dx)+' '+f1(base-y);}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc2)" stroke-width="2.4"/>`;
  g+=`<line x1="${ox-(rows/2+1)*dx}" y1="${base}" x2="${ox+(rows/2+1)*dx}" y2="${base}" stroke="var(--ink)"/>`;
  const tx=n?0:520,ty=n?base+36:50;g+=lab(tx,ty,'La planche de Galton');
  const L=n?["À chaque clou, une bille part à gauche","ou à droite avec la même chance. Le","nombre de façons d'arriver dans chaque","case suit la loi binomiale, que De Moivre","approche par la courbe en cloche."]:["À chaque clou, une bille part à gauche ou à droite","avec la même probabilité. Après 10 rangées, le nombre","de chemins qui mènent à chaque case vaut 1, 10, 45,","120, 210, 252… : la loi binomiale.","","Quand le nombre de rangées augmente, l'histogramme","épouse la courbe en cloche (en jaune). C'est le","théorème de De Moivre, cas particulier du","théorème central limite."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"La planche de Galton et l'apparition de la courbe en cloche",g);};

FIG['ma7-monty']=n=>{
  const W=n?360:900,Hh=n?600:330;let g='';
  const door=(x,y,s,lab2,op)=>`<rect x="${x}" y="${y}" width="${s}" height="${s*1.35}" rx="4" fill="${op==='car'?'var(--acc)':(op==='open'?'var(--card)':'var(--acc2)')}" opacity="${op==='car'?.55:(op==='open'?1:.45)}" stroke="var(--ink)"/>`+T(x+s/2,y+s*.8,esc(lab2),`font-size="${f1(s*.24)}" text-anchor="middle" fill="var(--ink)" font-weight="700"`);
  const cases=[['Prix derrière la porte 1','car','open','goat','gagne','perd'],['Prix derrière la porte 2','goat','car','open','perd','gagne'],['Prix derrière la porte 3','goat','open','car','perd','gagne']];
  const s=n?34:40;
  cases.forEach(([t,a,b,c,k,ch],i)=>{const y=(n?60:50)+i*(n?150:96);const x0=n?0:20;
    g+=T(x0,y-10,esc(t),'font-size="12.5" font-weight="700" fill="var(--ink)"');
    [a,b,c].forEach((o,j)=>{g+=door(x0+j*(s+10),y,s,o==='car'?'prix':(o==='open'?'ouverte':'chèvre'),o);});
    g+=`<path d="M${x0+s/2-6} ${y+s*1.35+10} l6 -8 l6 8" fill="var(--acc-ink)"/>`;
    const tx=n?x0:x0+200;const ty=n?y+s*1.35+36:y+20;g+=T(tx,ty,'Garder : '+k,`font-size="13" fill="${k==='gagne'?'var(--acc-ink)':'var(--ink2)'}" font-weight="${k==='gagne'?700:400}"`)+T(tx+(n?150:160),ty,'Changer : '+ch,`font-size="13" fill="${ch==='gagne'?'var(--acc-ink)':'var(--ink2)'}" font-weight="${ch==='gagne'?700:400}"`);});
  const tx=n?0:540,ty=n?530:60;
  if(n)g+=T(0,ty,'Garder : 1 fois sur 3. Changer : 2 fois sur 3.','font-size="13.5" font-weight="700" fill="var(--acc-ink)"')+small(0,ty+24,"L'animateur sait où est le prix.");
  else{g+=lab(tx,ty,'Le jeu de Monty Hall');g+=T(tx,ty+32,'Garder : 1/3   Changer : 2/3','font-size="17" font-weight="700" fill="var(--acc-ink)"');["Le candidat choisit toujours la porte 1 (flèche).","L'animateur, qui sait où est le prix, ouvre une","porte perdante parmi les deux autres.","","Dans deux cas sur trois, le prix était ailleurs :","changer gagne alors à coup sûr. L'ouverture","d'une porte n'est pas un hasard, c'est une information."].forEach((t2,i)=>{if(t2)g+=small(tx,ty+62+i*20,t2);});}
  return svg(W,Hh,"Les trois cas du jeu de Monty Hall : changer de porte gagne deux fois sur trois",g);};

FIG['ma7-bayes']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';
  const nodes=n?{r:[180,40,'100 000 personnes',''],m:[90,150,'100 malades','1 sur 1 000'],s:[270,150,'99 900 sains',''],mp:[50,270,'99 positifs','test juste'],mn:[140,270,'1 négatif',''],sp:[230,270,'999 positifs','1 % d\'erreur'],sn:[320,270,'98 901 négatifs','']}:{r:[260,40,'100 000 personnes',''],m:[130,140,'100 malades','1 sur 1 000'],s:[390,140,'99 900 sains',''],mp:[70,250,'99 positifs','test juste à 99 %'],mn:[190,250,'1 négatif',''],sp:[330,250,'999 positifs','1 % de faux positifs'],sn:[460,250,'98 901 négatifs','']};
  const E=[['r','m'],['r','s'],['m','mp'],['m','mn'],['s','sp'],['s','sn']];
  E.forEach(([a,b])=>{const p=nodes[a],q=nodes[b];g+=`<line x1="${p[0]}" y1="${p[1]+18}" x2="${q[0]}" y2="${q[1]-18}" stroke="var(--ink3)"/>`;});
  Object.entries(nodes).forEach(([k,[x,y,t,s]])=>{const hl=k==='mp'||k==='sp';const w=n?(k==='r'?124:86):116;g+=`<rect class="pop" x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="8" fill="${hl?'var(--acc)':'var(--card)'}" opacity="${hl?.4:1}" stroke="var(--ink)"/>`+T(x,y+(s?-1:5),esc(t),`font-size="${n?10.5:12}" font-weight="700" text-anchor="middle" fill="var(--ink)"`)+(s?T(x,y+13,esc(s),`font-size="${n?9.5:10.5}" text-anchor="middle" fill="var(--ink2)"`):'');});
  const tx=n?0:560,ty=n?340:50;g+=lab(tx,ty,'Positif : malade ?');g+=T(tx,ty+32,'99 / (99 + 999) ≈ 9 %','font-size="17" font-weight="700" fill="var(--acc-ink)"');
  const L=n?["Sur 1 098 tests positifs, seuls 99 sont","de vrais malades. La rareté de la maladie","(probabilité de départ) l'emporte sur la","fiabilité du test. C'est la formule de","Bayes, en fréquences naturelles."]:["Sur 1 098 tests positifs, seuls 99 viennent de","vrais malades. La rareté de la maladie, c'est-à-dire","la probabilité de départ, l'emporte sur la fiabilité du test.","","C'est la formule de Bayes, présentée en fréquences","naturelles. Cette présentation réduit fortement les","erreurs de raisonnement, y compris chez les médecins."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+62+i*20,t);});
  return svg(W,Hh,"Arbre de fréquences d'un dépistage : la plupart des positifs sont de faux positifs",g);};

/* ---------- 3.2 Statistiques ---------- */
SC.scenes.ma8=(r,W,Hh)=>{let g='';const X=x=>880+x*80,Y=y=>350-y*600;let d='';for(let x=-3.8;x<=3.8;x+=.05)d+=(x>-3.8?' L':'M')+f1(X(x))+' '+f1(Y(Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)));
  let a=`M${X(1.96)} ${Y(0)}`;for(let x=1.96;x<=3.8;x+=.05)a+=` L${f1(X(x))} ${f1(Y(Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)))}`;a+=` L${X(3.8)} ${Y(0)}Z`;
  g+=`<path d="${a}" fill="var(--acc)" opacity=".6"/><path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="2.4"/>`;
  for(let i=0;i<60;i++){const x=(r()+r()+r()-1.5)*2.4;g+=`<circle cx="${f1(X(x))}" cy="${f1(360+r()*20)}" r="3" fill="var(--acc2)" opacity=".8"/>`;}return g;};

FIG['ma8-bell']=n=>{
  const W=n?360:900,Hh=n?470:320;let g='';const ox=n?20:30,w=n?320:500,base=n?220:250,hh=n?180:200,X=x=>ox+(x+4)/8*w,Y=y=>base-y/0.4*hh;
  const band=(a,b,col,op)=>{let d=`M${f1(X(a))} ${base}`;for(let x=a;x<=b+1e-9;x+=.05)d+=` L${f1(X(x))} ${f1(Y(Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)))}`;d+=` L${f1(X(b))} ${base}Z`;return `<path d="${d}" fill="${col}" opacity="${op}"/>`;};
  g+=band(-3,3,'var(--acc)',.15)+band(-2,2,'var(--acc)',.25)+band(-1,1,'var(--acc)',.4);
  let d='';for(let x=-4;x<=4;x+=.05)d+=(x>-4?' L':'M')+f1(X(x))+' '+f1(Y(Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)));g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.2"/><line x1="${ox}" y1="${base}" x2="${ox+w}" y2="${base}" stroke="var(--ink)"/>`;
  [-3,-2,-1,0,1,2,3].forEach(k=>g+=`<line x1="${f1(X(k))}" y1="${base}" x2="${f1(X(k))}" y2="${base+5}" stroke="var(--ink)"/>`+T(f1(X(k)),base+20,k===0?'μ':(k>0?'+':'−')+(Math.abs(k)===1?'':Math.abs(k))+'σ','font-size="11.5" text-anchor="middle" fill="var(--ink2)"'));
  [[1,'68 %',.30],[2,'95 %',.10],[3,'99,7 %',.025]].forEach(([k,t,yy],i)=>{const y=Y(yy)-(i===0?0:0);g+=`<line x1="${f1(X(-k))}" y1="${f1(Y(yy))}" x2="${f1(X(k))}" y2="${f1(Y(yy))}" stroke="var(--acc-ink)" stroke-width="1.2" stroke-dasharray="${i?'3 3':''}"/>`+T(f1(X(0)),f1(Y(yy)-5),t,'font-size="12.5" text-anchor="middle" font-weight="700" fill="var(--acc-ink)"');});
  const tx=n?0:570,ty=n?base+56:50;g+=lab(tx,ty,'La loi normale');
  const L=n?["Moyenne μ et écart type σ suffisent à","la décrire. 68 % des valeurs sont à moins","d'un σ de la moyenne, 95 % à moins de","deux, 99,7 % à moins de trois."]:["Moyenne μ et écart type σ suffisent à la décrire.","68 % des valeurs tombent à moins d'un écart type","de la moyenne, 95 % à moins de deux, 99,7 % à","moins de trois.","","Les queues décroissent très vite : un écart de","5 σ, seuil des physiciens des particules, a environ","3 chances sur 10 millions de se produire par hasard."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"La courbe en cloche et les proportions à un, deux et trois écarts types",g);};

FIG['ma8-pvalue']=n=>{
  const W=n?360:900,Hh=n?500:320;let g='';const ox=n?10:30,w=n?340:520,base=n?200:230,hh=n?160:180,X=x=>ox+(x+4)/8*w,Y=y=>base-y/0.4*hh,phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  const tail=(a,b)=>{let d=`M${f1(X(a))} ${base}`;for(let x=a;x<=b+1e-9;x+=.05)d+=` L${f1(X(x))} ${f1(Y(phi(x)))}`;d+=` L${f1(X(b))} ${base}Z`;return `<path d="${d}" fill="var(--acc)" opacity=".55"/>`;};
  g+=tail(2.2,4)+tail(-4,-2.2);let d='';for(let x=-4;x<=4;x+=.05)d+=(x>-4?' L':'M')+f1(X(x))+' '+f1(Y(phi(x)));g+=`<path class="dr" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.2"/><line x1="${ox}" y1="${base}" x2="${ox+w}" y2="${base}" stroke="var(--ink)"/>`;
  g+=`<line x1="${X(2.2)}" y1="${base+4}" x2="${X(2.2)}" y2="${Y(.25)}" stroke="var(--acc2)" stroke-width="3"/>`+T(X(2.2)+6,Y(.25)+4,'résultat observé','font-size="12" fill="var(--ink)"');
  g+=T(X(0),Y(.42)-4,'si H₀ est vraie','font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(X(3.1),base-12,'p/2','font-size="12" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"')+T(X(-3.1),base-12,'p/2','font-size="12" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"');
  const tx=n?0:590,ty=n?base+46:50;g+=lab(tx,ty,'La valeur p');g+=T(tx,ty+30,'p ≈ 0,028','font-size="17" font-weight="700" fill="var(--acc-ink)"');
  const L=n?["Si l'hypothèse nulle était vraie, des","données au moins aussi extrêmes auraient","2,8 % de chances. Ce n'est ni la","probabilité que H₀ soit vraie, ni la","taille de l'effet."]:["Courbe : ce qu'on attendrait si l'hypothèse nulle H₀","(aucun effet) était vraie. Les zones colorées","donnent la probabilité d'un résultat au moins","aussi extrême que celui observé : 2,8 %.","","Ce n'est ni la probabilité que H₀ soit vraie, ni","la taille de l'effet, ni la probabilité de","reproduire le résultat."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+60+i*20,t);});
  return svg(W,Hh,"La valeur p comme aire sous la courbe de l'hypothèse nulle",g);};

FIG['ma8-crisis']=n=>{
  const W=n?360:900,Hh=n?480:300;let g='';
  const bars=[['Résultats significatifs',97,36,'%'],['Taille moyenne des effets (r)',0.403,0.197,'']];
  bars.forEach(([t,a,b,u],i)=>{const ox=n?0:20+i*300,oy=n?20+i*190:30,bw=n?60:70,hmax=n?120:170,mx=u?100:.45;g+=T(ox,oy,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"');
    [[a,'originales','var(--ink3)'],[b,'réplications','var(--acc)']].forEach(([v,l,c],j)=>{const x=ox+20+j*(bw+30),h=v/mx*hmax,y=oy+20+hmax-h;g+=`<rect class="pop" style="animation-delay:${f1(j*.2)}s" x="${x}" y="${f1(y)}" width="${bw}" height="${f1(h)}" fill="${c}" opacity=".7" stroke="var(--ink)"/>`+T(x+bw/2,f1(y-6),(u?v+' %':String(v).replace('.',',')),'font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(x+bw/2,oy+hmax+38,l,'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');});});
  const tx=n?0:640,ty=n?410:50;
  if(n)g+=small(0,ty,"100 études de psychologie répliquées par")+small(0,ty+18,"270 chercheurs (Science, 2015).");
  else{g+=lab(tx,ty,'Reproducibility Project, 2015');["100 études de psychologie publiées en","2008, répliquées par 270 chercheurs avec","des protocoles fidèles et de plus grands","échantillons.","","Causes identifiées : petits échantillons,","analyses multiples, publication sélective."].forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});}
  return svg(W,Hh,"La crise de la reproductibilité : résultats significatifs et tailles d'effet, originaux et réplications",g);};

FIG['ma8-frise']=n=>{
  const ev=[[1662,'Graunt','tables de mortalité',0],[1733,'De Moivre','courbe en cloche',1],[1809,'Gauss','moindres carrés',0],[1810,'Laplace','central limite',3],[1888,'Galton','corrélation',1],[1925,'Fisher','tests, seuil 5 %',0],[2015,'Réplications','36 % significatives',1]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,String(y),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise de la statistique",g);}
  const W=900,Hh=300,x=y=>70+(y-1650)/380*780;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/>`;
  [1700,1750,1800,1850,1900,1950,2000].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=[96,222,62,262][lv],dn=lv%2===1;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${dn?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,String(y),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,16,"Des registres de décès aux essais cliniques : trois siècles et demi de raisonnement sur l'incertain.");
  return svg(W,Hh,"Frise de la statistique, de Graunt à la crise de la reproductibilité",g);};

Object.assign(META,{
 'ma7-partis':{k:'Problème historique',t:'Le problème des partis',c:"Pour partager les mises d'une partie interrompue, Pascal et Fermat calculent les chances qu'aurait eues chaque joueur s'il avait continué.",s:"Correspondance de Pascal et Fermat (1654)"},
 'ma7-galton':{k:'Expérience',t:'La planche de Galton',c:"Des billes qui rebondissent au hasard dessinent une loi binomiale, qui se rapproche de la courbe en cloche quand le nombre de rangées augmente.",s:"F. Galton, Natural Inheritance (1889)"},
 'ma7-monty':{k:'Paradoxe',t:'Le jeu de Monty Hall',c:"En ouvrant une porte perdante, l'animateur donne une information : changer de porte double les chances de gagner.",s:"Schéma de la plateforme"},
 'ma7-bayes':{k:'Formule de Bayes',t:'Le piège des faux positifs',c:"Un test fiable à 99 % pour une maladie rare donne une majorité de faux positifs : la probabilité de départ compte autant que la fiabilité du test.",s:"Schéma de la plateforme"},
 'ma8-bell':{k:'Loi normale',t:'La courbe en cloche',c:"Décrite par sa moyenne et son écart type, la loi normale concentre 95 % des valeurs à moins de deux écarts types de la moyenne.",s:"De Moivre (1733), Gauss (1809), Laplace (1810)"},
 'ma8-pvalue':{k:'Test',t:'Ce que mesure une valeur p',c:"La valeur p est l'aire des queues de la distribution attendue sous l'hypothèse nulle, au-delà du résultat observé.",s:"Schéma de la plateforme"},
 'ma8-crisis':{k:'Données',t:'La crise de la reproductibilité',c:"Sur 100 études de psychologie, 97 % des originaux étaient significatifs contre 36 % des réplications, avec des effets deux fois plus faibles.",s:"Open Science Collaboration, Science 349 (2015)"},
 'ma8-frise':{k:'Frise',t:'Trois siècles de statistique',c:"La statistique naît de la démographie et de l'astronomie, puis devient la méthode commune des sciences expérimentales.",s:"D'après Stigler (1986) et Bingham"}
});

/* ---------- 3.3 Information et calcul ---------- */
SC.scenes.ma9=(r,W,Hh)=>{let g='';const y=200;for(let i=0;i<14;i++){const x=560+i*44,b=r()<.5?1:0;g+=`<rect x="${x}" y="${y-22}" width="40" height="44" fill="none" stroke="#fff" opacity=".6"/>`+`<text x="${x+20}" y="${y+8}" font-size="22" text-anchor="middle" fill="${b?'var(--acc)':'#fff'}" font-family="ui-monospace, monospace" class="pop" style="animation-delay:${f1(i*.05)}s">${b}</text>`;}
  g+=`<path class="pop" d="M${560+7*44+20} ${y-34} l-14 -26 h28z" fill="var(--acc2)"/>`;for(let k=0;k<5;k++){let d='';for(let x=560;x<=1180;x+=6)d+=(x>560?' L':'M')+x+' '+f1(y+80+k*18+Math.sin(x/(14+k*3))*6*(k%2?1:-1));g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.3" opacity="${f1(.6-k*.1)}"/>`;}return g;};

FIG['ma9-machine']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';const cells=['_','1','0','1','1','_','_'],cw=n?44:56,ox=n?(W-cells.length*cw)/2:30,oy=50;
  cells.forEach((c,i)=>{g+=`<rect x="${ox+i*cw}" y="${oy}" width="${cw}" height="${cw}" fill="var(--card)" stroke="var(--ink)"/>`+T(ox+i*cw+cw/2,oy+cw*.68,c==='_'?'·':c,`font-size="${f1(cw*.45)}" text-anchor="middle" fill="var(--ink)" font-family="ui-monospace, monospace"`);});
  g+=T(ox-6,oy+cw*.6,'…','font-size="18" text-anchor="end" fill="var(--ink3)"')+T(ox+cells.length*cw+6,oy+cw*.6,'…','font-size="18" fill="var(--ink3)"');
  const hx=ox+4*cw+cw/2;g+=`<path class="pop" d="M${hx} ${oy-4} l-11 -20 h22z" fill="var(--acc2)" stroke="var(--ink)"/>`+T(hx,oy-30,'tête : état « ajoute »','font-size="12" text-anchor="middle" fill="var(--ink)"');
  g+=T(ox,oy+cw+22,'Ruban : le nombre 1011 (onze en binaire)','font-size="12" fill="var(--ink2)"');
  const rules=[['ajoute','1','0','gauche','ajoute'],['ajoute','0','1','—','fin'],['ajoute','·','1','—','fin']];
  const tx=n?0:460,ty=n?oy+cw+60:50;g+=lab(tx,ty,'Table de règles : ajouter 1');
  const cols=['état','lit','écrit','va','nouvel état'],cx=n?[0,70,120,175,250]:[0,90,140,200,280];
  cols.forEach((c,i)=>g+=T(tx+cx[i],ty+30,c,'font-size="11.5" font-weight="700" fill="var(--ink3)"'));
  rules.forEach((r,j)=>{const y=ty+54+j*26;g+=`<rect x="${tx-6}" y="${y-17}" width="${n?W-tx+6:420}" height="24" rx="5" fill="${j===0?'var(--acc)':'var(--card)'}" opacity="${j===0?.25:1}" stroke="var(--line)"/>`;r.forEach((c,i)=>g+=T(tx+cx[i],y,esc(c),'font-size="12.5" fill="var(--ink)" font-family="ui-monospace, monospace"'));});
  const L=n?["Partant de la droite, la tête change les 1","en 0 en reculant, jusqu'à un 0 ou une","case vide qu'elle met à 1. Résultat :","1100, douze. Trois règles suffisent."]:["Partant du dernier chiffre, la tête change les 1 en 0 en","reculant, jusqu'à trouver un 0 ou une case vide, qu'elle","met à 1. Ici : 1011 devient 1100, soit 11 + 1 = 12.","Trois règles suffisent. Toute machine, aussi complexe soit-elle,","n'est qu'une table plus longue."];
  L.forEach((t,i)=>g+=small(tx,ty+148+i*20,t));
  return svg(W,Hh,"Une machine de Turing qui ajoute 1 à un nombre binaire",g);};

FIG['ma9-halt']=n=>{
  const W=n?360:900,Hh=n?580:320;let g='';
  const bx=(x,y,w,h,t,s,hl)=>`<rect class="pop" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${hl?'var(--acc)':'var(--card)'}" opacity="${hl?.28:1}" stroke="var(--ink)"/>`+T(x+12,y+24,esc(t),'font-size="13.5" font-weight="700" fill="var(--ink)"')+s.map((l,i)=>T(x+12,y+44+i*17,esc(l),'font-size="11.5" fill="var(--ink2)"')).join('');
  if(n){g+=bx(0,10,W,76,'1. Supposons un décideur A',["A(P, x) répond « s'arrête » ou « boucle »","pour tout programme P et toute donnée x."]);g+=arrow(W/2,90,W/2,112,'var(--acc-ink)',1.6);
    g+=bx(0,116,W,94,'2. Construisons D',["D(P) demande A(P, P) :","si A dit « s'arrête », D boucle à jamais ;","si A dit « boucle », D s'arrête."]);g+=arrow(W/2,214,W/2,236,'var(--acc-ink)',1.6);
    g+=bx(0,240,W,94,'3. Que fait D(D) ?',["S'il s'arrête, c'est que A dit qu'il boucle.","S'il boucle, c'est que A dit qu'il s'arrête.","A se trompe forcément."],true);
    g+=lab(0,370,"Conclusion")+small(0,394,"Aucun programme ne peut décider l'arrêt de")+small(0,412,"tous les programmes. C'est l'argument")+small(0,430,"diagonal de Cantor, appliqué aux programmes.");}
  else{g+=bx(10,30,270,100,'1. Supposons un décideur A',["A(P, x) répond « s'arrête » ou « boucle »,","pour tout programme P et toute donnée x."]);g+=arrow(286,80,316,80,'var(--acc-ink)',1.6);
    g+=bx(320,30,270,100,'2. Construisons D',["D(P) demande A(P, P) :","si « s'arrête », D boucle à jamais ;","si « boucle », D s'arrête."]);g+=arrow(596,80,626,80,'var(--acc-ink)',1.6);
    g+=bx(630,30,260,100,'3. Que fait D(D) ?',["S'il s'arrête, A disait qu'il boucle ;","s'il boucle, A disait qu'il s'arrête."],true);
    g+=lab(10,180,"Conclusion : le décideur A ne peut pas exister");g+=small(10,206,"Aucun algorithme ne peut décider, pour tout programme et toute donnée, si le calcul finira. La preuve applique à des programmes")+small(10,226,"l'argument diagonal de Cantor : on fait parler le programme de lui-même. Le même schéma sert à Gödel pour l'incomplétude.")+small(10,262,"Conséquence pratique : aucun outil ne peut détecter à coup sûr toutes les boucles infinies ou tous les virus.");}
  return svg(W,Hh,"La preuve par l'absurde de l'indécidabilité du problème de l'arrêt",g);};

FIG['ma9-bits']=n=>{
  const W=n?360:900,Hh=n?600:330;let g='';
  const ox=n?10:20,oy=20,gw=n?150:240,gh=n?150:240;for(let i=0;i<8;i++)for(let j=0;j<8;j++)g+=`<rect x="${ox+i*gw/8}" y="${oy+j*gh/8}" width="${gw/8}" height="${gh/8}" fill="${(i+j)%2?'var(--ink3)':'var(--card)'}" opacity="${(i+j)%2?.35:1}" stroke="var(--line)"/>`;
  g+=`<rect x="${ox+5*gw/8}" y="${oy+2*gh/8}" width="${gw/8}" height="${gh/8}" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<line x1="${ox+gw/2}" y1="${oy-4}" x2="${ox+gw/2}" y2="${oy+gh+4}" stroke="var(--acc-ink)" stroke-width="2" stroke-dasharray="4 3"/><line x1="${ox-4}" y1="${oy+gh/2}" x2="${ox+gw+4}" y2="${oy+gh/2}" stroke="var(--acc-ink)" stroke-width="2" stroke-dasharray="4 3"/>`;
  g+=T(ox,oy+gh+22,'64 cases : 6 questions oui/non = 6 bits','font-size="12" fill="var(--ink2)"');
  const px=n?190:300,pw=n?160:240,ph=n?130:200,py=oy,X=p=>px+p*pw,Y=h=>py+ph-h*ph;g+=`<line x1="${px}" y1="${py+ph}" x2="${px+pw}" y2="${py+ph}" stroke="var(--ink)"/><line x1="${px}" y1="${py}" x2="${px}" y2="${py+ph}" stroke="var(--ink)"/>`;
  let d='';for(let p=.001;p<1;p+=.01){const h=-(p*Math.log2(p)+(1-p)*Math.log2(1-p));d+=(d?' L':'M')+f1(X(p))+' '+f1(Y(h));}g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.4"/>`;
  g+=T(px+pw/2,py+ph+18,'probabilité de « pile »','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+T(px+4,py+12,'1 bit','font-size="11.5" fill="var(--ink2)"')+T(X(.9)-10,Y(.47)+4,'p = 0,9 : 0,47 bit','font-size="11" text-anchor="end" fill="var(--acc-ink)"')+`<circle cx="${f1(X(.9))}" cy="${f1(Y(.469))}" r="4" fill="var(--acc2)" stroke="var(--ink)"/>`;
  const tx=n?0:580,ty=n?220:40;g+=lab(tx,ty,"Mesurer l'information");
  const L=n?["Un bit répond à une question oui/non","également incertaine. Désigner une case","parmi 64 demande 6 bits.","","Une pièce truquée surprend moins :","son entropie est plus faible, ses","résultats se compressent mieux.","Une pièce à 90 % ne produit en moyenne","que 0,47 bit par lancer."]:["Un bit répond à une question oui/non","également incertaine. Désigner une case","parmi 64 demande 6 bits (2⁶ = 64).","","Une pièce truquée surprend moins : son","entropie est plus faible et ses résultats","se compressent mieux. Une pièce à 90 %","ne produit que 0,47 bit par lancer.","","Shannon : on ne peut pas comprimer en","moyenne au-dessous de l'entropie."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Le bit : six questions pour une case de l'échiquier, et l'entropie d'une pièce",g);};

FIG['ma9-pnp']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';const cx=n?180:250,cy=n?150:165,s=n?.72:1;
  g+=`<ellipse cx="${cx}" cy="${cy}" rx="${f1(220*s)}" ry="${f1(140*s)}" fill="var(--ink3)" opacity=".08" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;
  g+=`<ellipse cx="${cx}" cy="${cy+12*s}" rx="${f1(170*s)}" ry="${f1(105*s)}" fill="var(--acc2)" opacity=".25" stroke="var(--ink)"/>`;
  g+=`<ellipse cx="${f1(cx-55*s)}" cy="${f1(cy+30*s)}" rx="${f1(85*s)}" ry="${f1(55*s)}" fill="var(--acc)" opacity=".35" stroke="var(--ink)"/>`;
  g+=`<ellipse cx="${f1(cx+90*s)}" cy="${f1(cy+5*s)}" rx="${f1(62*s)}" ry="${f1(40*s)}" fill="var(--acc)" opacity=".18" stroke="var(--acc-ink)" stroke-dasharray="3 3"/>`;
  g+=T(f1(cx-55*s),f1(cy+16*s),'P','font-size="18" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"')+T(f1(cx-55*s),f1(cy+36*s),'trier, plus court','font-size="11" text-anchor="middle" fill="var(--ink)"')+T(f1(cx-55*s),f1(cy+50*s),'chemin, primalité','font-size="11" text-anchor="middle" fill="var(--ink)"');
  g+=T(cx,f1(cy-62*s),'NP','font-size="18" font-weight="700" text-anchor="middle" fill="var(--ink)"');
  g+=T(f1(cx+90*s),f1(cy-2*s),'NP-complets','font-size="11.5" font-weight="700" text-anchor="middle" fill="var(--acc-ink)"')+T(f1(cx+90*s),f1(cy+13*s),'voyageur, sudoku','font-size="10.5" text-anchor="middle" fill="var(--ink)"')+T(f1(cx+90*s),f1(cy+26*s),'généralisé','font-size="10.5" text-anchor="middle" fill="var(--ink)"');
  g+=T(cx,f1(cy-120*s),'problèmes décidables','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  const tx=n?0:520,ty=n?cy+130:40;g+=lab(tx,ty,'Trouver ou vérifier');
  const L=n?["P : problèmes résolus en temps","raisonnable. NP : problèmes dont on","vérifie vite une solution proposée.","Les NP-complets sont les plus durs de NP :","en résoudre un vite les résoudrait tous.","Si P = NP, les deux ensembles se","confondent. La question est ouverte."]:["P : problèmes résolus en un temps qui croît","comme une puissance de la taille des données.","NP : problèmes dont on vérifie vite une","solution proposée, comme une grille de sudoku.","","Les problèmes NP-complets sont les plus durs","de NP : un algorithme rapide pour l'un en","donnerait un pour tous. Si P = NP, toutes ces","zones se confondent. Personne ne le sait."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Les classes de complexité P et NP, et les problèmes NP-complets",g);};

/* ---------- 4.1 L'infini de Cantor ---------- */
SC.scenes.ma10=(r,W,Hh)=>{let g='';for(let i=0;i<9;i++)for(let j=0;j<9;j++){const x=640+i*56,y=30+j*40,on=i===j;g+=`<text x="${x}" y="${y}" font-size="20" fill="${on?'var(--acc)':'#fff'}" opacity="${on?1:.35}" font-family="ui-monospace, monospace" class="${on?'pop':''}" style="animation-delay:${f1(i*.08)}s">${(i*7+j*3+i*j)%2}</text>`;}
  let d='';g+=`<line class="dr" x1="630" y1="12" x2="1120" y2="372" stroke="var(--acc2)" stroke-width="2"/>`;return g;};

FIG['ma10-hotel']=n=>{
  const W=n?360:900,Hh=n?520:300;let g='';const N=n?6:10,cw=n?54:80,ox=n?14:40;
  const row=(y,lbl,f,col)=>{let s=T(ox,y-14,esc(lbl),'font-size="12.5" font-weight="700" fill="var(--ink)"');for(let i=1;i<=N;i++){const x=ox+(i-1)*cw;s+=`<rect x="${x}" y="${y}" width="${cw-8}" height="34" rx="4" fill="var(--card)" stroke="var(--ink)"/>`+T(x+(cw-8)/2,y+22,String(i),'font-size="13" text-anchor="middle" fill="var(--ink)"');}
    for(let i=1;i<=N;i++){const j=f(i);if(j>N)continue;const x1=ox+(i-1)*cw+(cw-8)/2,x2=ox+(j-1)*cw+(cw-8)/2;s+=`<path class="dr" d="M${x1} ${y+38} Q ${(x1+x2)/2} ${y+62+(j-i)*3} ${x2} ${y+38}" fill="none" stroke="${col}" stroke-width="1.6"/>`;}
    s+=T(ox+N*cw-4,y+22,'…','font-size="16" fill="var(--ink3)"');return s;};
  g+=row(40,'Un client de plus : n → n + 1',i=>i+1,'var(--acc-ink)');
  g+=row(n?170:150,'Une infinité de clients : n → 2n',i=>2*i,'var(--acc2)');
  const ty=n?300:262;
  if(n)g+=small(0,ty,"L'hôtel est complet, et pourtant la chambre 1")+small(0,ty+18,"se libère (en haut), puis toutes les impaires")+small(0,ty+36,"(en bas). Une partie d'un ensemble infini")+small(0,ty+54,"peut avoir autant d'éléments que le tout.");
  else g+=small(ox,ty,"L'hôtel est complet. En décalant chaque client, la chambre 1 se libère ; en doublant les numéros, toutes les impaires se libèrent.")+small(ox,ty+20,"Une partie d'un ensemble infini peut avoir autant d'éléments que le tout : c'est la définition de l'infini selon Dedekind.");
  return svg(W,Hh,"L'hôtel de Hilbert : un hôtel infini complet peut toujours accueillir de nouveaux clients",g);};

FIG['ma10-diag']=n=>{
  const W=n?360:900,Hh=n?580:330;let g='';const rows=[[0,1,1,0,1,0,0,1],[1,1,0,0,1,1,0,1],[0,0,0,1,0,1,1,0],[1,0,1,1,1,0,0,0],[0,1,0,0,0,1,1,1],[1,1,1,0,1,0,1,0],[0,0,1,1,0,0,1,1],[1,0,0,1,1,1,0,1]];
  const cw=n?28:30,ox=n?66:80,oy=30;
  rows.forEach((r,i)=>{g+=T(ox-12,oy+i*cw+20,'x'+'₁₂₃₄₅₆₇₈'[i]+' = 0,','font-size="13" text-anchor="end" fill="var(--ink2)"');r.forEach((b,j)=>{const d=i===j;g+=`<rect x="${ox+j*cw}" y="${oy+i*cw}" width="${cw-2}" height="${cw-2}" fill="${d?'var(--acc)':'var(--card)'}" opacity="${d?.4:1}" stroke="var(--line)"/>`+T(ox+j*cw+cw/2-1,oy+i*cw+cw*.68,String(b),`font-size="14" text-anchor="middle" fill="var(--ink)" font-weight="${d?700:400}" font-family="ui-monospace, monospace"`);});g+=T(ox+8*cw+6,oy+i*cw+20,'…','font-size="14" fill="var(--ink3)"');});
  g+=T(ox+cw*4,oy+8*cw+16,'⋮','font-size="16" text-anchor="middle" fill="var(--ink3)"');
  const yd=oy+8*cw+44;g+=T(ox-12,yd+20,'d = 0,','font-size="14" text-anchor="end" font-weight="700" fill="var(--acc-ink)"');rows.forEach((r,j)=>{g+=`<rect class="pop" style="animation-delay:${f1(j*.1)}s" x="${ox+j*cw}" y="${yd}" width="${cw-2}" height="${cw-2}" fill="var(--acc2)" opacity=".6" stroke="var(--ink)"/>`+T(ox+j*cw+cw/2-1,yd+cw*.68,String(1-r[j]),'font-size="14" text-anchor="middle" font-weight="700" fill="var(--ink)" font-family="ui-monospace, monospace"');});
  const tx=n?0:440,ty=n?yd+66:40;g+=lab(tx,ty,"L'argument de la diagonale (1891)");
  const L=n?["Supposons une liste de tous les nombres","entre 0 et 1, écrits en binaire. On forme d","en changeant la n-ième décimale du n-ième","nombre (diagonale). d diffère de chaque","nombre de la liste : la liste n'était pas","complète. Les réels ne sont pas dénombrables."]:["Supposons qu'on ait mis en liste tous les nombres","entre 0 et 1, écrits ici en binaire.","","On forme d en changeant la n-ième décimale du","n-ième nombre (la diagonale colorée).","","d diffère de x₁ en 1ʳᵉ position, de x₂ en 2ᵉ, et ainsi","de suite : il n'est nulle part dans la liste. Aucune","liste ne peut être complète. Les réels ne sont pas","dénombrables."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"L'argument diagonal de Cantor : un nombre qui échappe à toute liste",g);};

FIG['ma10-tower']=n=>{
  const W=n?360:900,Hh=n?520:320;let g='';
  const L=[['ℵ₀','entiers, fractions, nombres algébriques, programmes','dénombrable'],['2^ℵ₀','nombres réels, points d\'une droite, d\'un plan, de l\'espace','le continu'],['2^(2^ℵ₀)','toutes les fonctions de ℝ dans ℝ, toutes les parties de ℝ',''],['…','toujours plus grand : |P(E)| > |E|','']];
  L.forEach(([a,d,t],i)=>{const k=L.length-1-i;const y=n?20+k*110:20+k*70,w=n?W-k*18:860-k*80,x=n?k*9:20+k*40;
    g+=`<rect class="pop" style="animation-delay:${f1(i*.15)}s" x="${x}" y="${y}" width="${w}" height="${n?96:58}" rx="10" fill="var(--acc)" opacity="${f1(.12+i*.08)}" stroke="var(--ink3)"/>`;
    g+=T(x+14,y+(n?30:36),esc(a),'font-size="20" font-weight="700" fill="var(--acc-ink)" font-family="Georgia, serif"');
    if(n){const words=d.split(' ');let ln='',ly=y+54;words.forEach(wd=>{if((ln+' '+wd).length>40){g+=T(x+14,ly,esc(ln.trim()),'font-size="12" fill="var(--ink)"');ly+=16;ln='';}ln+=' '+wd;});g+=T(x+14,ly,esc(ln.trim()),'font-size="12" fill="var(--ink)"');if(t)g+=T(x+w-12,y+30,esc(t),'font-size="11.5" text-anchor="end" fill="var(--ink2)"');}
    else{g+=T(x+150,y+34,esc(d),'font-size="13" fill="var(--ink)"');if(t)g+=T(x+w-14,y+34,esc(t),'font-size="12" text-anchor="end" fill="var(--ink2)"');}});
  const ty=n?470:310;g+=small(n?0:20,ty-(n?0:6),n?"Hypothèse du continu : rien entre ℵ₀ et 2^ℵ₀ ?":"Hypothèse du continu : n'y a-t-il aucun infini entre ℵ₀ et 2^ℵ₀ ? Ni démontrable ni réfutable dans ZFC.");
  return svg(W,Hh,"La tour sans fin des infinis de Cantor",g);};

FIG['ma10-russell']=n=>{
  const W=n?360:900,Hh=n?520:300;let g='';const cx=n?180:200,cy=n?140:150,r=n?80:95;
  g+=`<circle cx="${cx}" cy="${cy}" r="${r+40}" fill="var(--acc)" opacity=".1" stroke="var(--ink)"/>`;
  g+=T(cx,cy-r-14,'R = { ensembles qui ne se contiennent pas }','font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="700"');
  const items=[['{1, 2}',-55,-40],['∅',40,-55],['{chats}',-60,30],['ℕ',50,25]];items.forEach(([t,dx,dy])=>g+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="22" fill="var(--card)" stroke="var(--ink3)"/>`+T(cx+dx,cy+dy+5,esc(t),'font-size="12" text-anchor="middle" fill="var(--ink)"'));
  g+=`<circle cx="${cx}" cy="${cy+r+48}" r="20" fill="var(--acc2)" stroke="var(--ink)"/>`+T(cx,cy+r+53,'R','font-size="15" text-anchor="middle" font-weight="700" fill="var(--ink)"')+T(cx+28,cy+r+53,'R ∈ R ?','font-size="13" fill="var(--acc-ink)" font-weight="700"');
  const tx=n?0:440,ty=n?cy+r+100:40;
  g+=`<rect x="${tx}" y="${ty}" width="${n?W:420}" height="${n?56:62}" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(tx+12,ty+24,'Si R se contient,','font-size="13" font-weight="700" fill="var(--ink)"')+T(tx+12,ty+44,'il ne vérifie pas la condition : il ne se contient pas.','font-size="12" fill="var(--ink2)"');
  g+=`<rect x="${tx}" y="${ty+(n?70:78)}" width="${n?W:420}" height="${n?56:62}" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(tx+12,ty+(n?94:102),'S\'il ne se contient pas,','font-size="13" font-weight="700" fill="var(--ink)"')+T(tx+12,ty+(n?114:122),'il vérifie la condition : il se contient.','font-size="12" fill="var(--ink2)"');
  g+=small(tx,ty+(n?150:170),n?"Contradiction. Russell à Frege, 1902.":"Contradiction dans les deux cas. Russell l'écrit à Frege en 1902.")+small(tx,ty+(n?168:190),n?"Solution : des axiomes qui interdisent":"Solution adoptée : des axiomes (Zermelo, 1908) qui interdisent")+small(tx,ty+(n?186:210),n?"« l'ensemble de tous les ensembles ».":"de former « l'ensemble de tous les ensembles ».");
  return svg(W,Hh,"Le paradoxe de Russell : l'ensemble des ensembles qui ne se contiennent pas eux-mêmes",g);};

Object.assign(META,{
 'ma9-machine':{k:'Modèle',t:'Une machine de Turing',c:"Un ruban, une tête et trois règles suffisent pour ajouter 1 à un nombre binaire. Tout calcul se ramène à une table de règles de ce type.",s:"A. Turing, On Computable Numbers (1936)"},
 'ma9-halt':{k:'Démonstration',t:"L'arrêt est indécidable",c:"Un programme qui prédirait l'arrêt de tous les autres pourrait être retourné contre lui-même, ce qui mène à une contradiction.",s:"A. Turing (1936)"},
 'ma9-bits':{k:'Information',t:'Compter en bits',c:"Le bit mesure l'information d'une réponse oui ou non également incertaine. L'entropie d'une source baisse quand ses résultats deviennent prévisibles.",s:"C. Shannon (1948)"},
 'ma9-pnp':{k:'Complexité',t:'P et NP',c:"Résoudre et vérifier ne semblent pas aussi faciles l'un que l'autre. Savoir si P = NP est l'une des grandes questions ouvertes des mathématiques.",s:"S. Cook (1971), Institut Clay (2000)"},
 'ma10-hotel':{k:'Expérience de pensée',t:"L'hôtel de Hilbert",c:"Un hôtel infini complet peut toujours accueillir un client de plus, et même une infinité dénombrable de clients.",s:"D. Hilbert (1924), popularisé par G. Gamow"},
 'ma10-diag':{k:'Démonstration',t:'La diagonale de Cantor',c:"En changeant la diagonale d'une liste supposée complète, on construit un nombre qui n'y figure pas : les réels ne sont pas dénombrables.",s:"G. Cantor (1891)"},
 'ma10-tower':{k:'Hiérarchie',t:'Des infinis sans fin',c:"L'ensemble des parties d'un ensemble est toujours plus grand que lui : il existe une infinité d'infinis de tailles différentes.",s:"Théorème de Cantor"},
 'ma10-russell':{k:'Paradoxe',t:'Le paradoxe de Russell',c:"L'ensemble de tous les ensembles qui ne se contiennent pas eux-mêmes ne peut ni se contenir ni ne pas se contenir.",s:"B. Russell, lettre à Frege (1902)"}
});

/* ---------- 4.2 Gödel ---------- */
SC.scenes.ma11=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  for(let k=0;k<6;k++){const s=300-k*46;g+=`<rect class="dr" style="animation-delay:${f1(k*.12)}s" x="${cx-s/2}" y="${cy-s/2*.62}" width="${s}" height="${f1(s*.62)}" fill="none" stroke="${k%2?'var(--acc)':'#fff'}" stroke-width="1.6" opacity="${f1(.9-k*.1)}" transform="rotate(${k*4} ${cx} ${cy})"/>`;}
  g+=`<text x="${cx}" y="${cy+12}" font-size="34" text-anchor="middle" fill="var(--acc2)" font-family="Georgia, serif" font-style="italic" class="pop">G</text>`;return g;};

FIG['ma11-hilbert']=n=>{
  const W=n?360:900,Hh=n?560:300;let g='';
  const Q=[['Cohérence','Ne jamais démontrer A et non-A','Indémontrable de l\'intérieur','Gödel, 1931 (2ᵉ théorème)'],['Complétude','Tout énoncé vrai est démontrable','Non','Gödel, 1931 (1ᵉʳ théorème)'],['Décidabilité','Une méthode mécanique tranche tout','Non','Church et Turing, 1936']];
  Q.forEach(([t,d,a,w],i)=>{if(n){const y=20+i*168;g+=`<rect x="0" y="${y}" width="${W}" height="64" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(12,y+26,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+T(12,y+48,esc(d),'font-size="12" fill="var(--ink2)"')+arrow(W/2,y+68,W/2,y+92,'var(--acc-ink)',1.8)+`<rect x="0" y="${y+96}" width="${W}" height="56" rx="10" fill="var(--acc)" fill-opacity=".25" stroke="var(--ink)"/>`+T(12,y+120,esc(a),'font-size="13.5" font-weight="700" fill="var(--acc-ink)"')+T(12,y+140,esc(w),'font-size="11.5" fill="var(--ink2)"');}
    else{const x=10+i*300;g+=`<rect x="${x}" y="30" width="270" height="80" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(x+14,58,esc(t),'font-size="15" font-weight="700" fill="var(--ink)"')+T(x+14,84,esc(d),'font-size="12" fill="var(--ink2)"')+arrow(x+135,116,x+135,150,'var(--acc-ink)',1.8)+`<rect x="${x}" y="156" width="270" height="70" rx="10" fill="var(--acc)" fill-opacity=".25" stroke="var(--ink)"/>`+T(x+14,186,esc(a),'font-size="14" font-weight="700" fill="var(--acc-ink)"')+T(x+14,208,esc(w),'font-size="12" fill="var(--ink2)"');}});
  g+=small(n?0:10,Hh-14,n?"Les trois vœux du programme de Hilbert.":"Les trois vœux du programme de Hilbert pour l'arithmétique formalisée, et les réponses obtenues entre 1931 et 1936.");
  return svg(W,Hh,"Le programme de Hilbert et les réponses de Gödel, Church et Turing",g);};

FIG['ma11-coding']=n=>{
  const W=n?360:900,Hh=n?520:300;let g='';
  const sy=[['0','6'],['=','5'],['0','6']],P=['2','3','5'];const ox=n?20:40,cw=n?90:110;
  g+=T(ox,30,'La formule « 0 = 0 »','font-size="13.5" font-weight="700" fill="var(--ink)"');
  sy.forEach(([s,c],i)=>{const x=ox+i*cw;g+=`<rect class="pop" style="animation-delay:${f1(i*.12)}s" x="${x}" y="46" width="${cw-14}" height="46" rx="8" fill="var(--card)" stroke="var(--ink)"/>`+T(x+(cw-14)/2,77,s,'font-size="22" text-anchor="middle" fill="var(--ink)" font-family="Georgia, serif"');
    g+=arrow(x+(cw-14)/2,96,x+(cw-14)/2,122,'var(--acc-ink)',1.4)+T(x+(cw-14)/2,146,'code '+c,'font-size="12.5" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"')+arrow(x+(cw-14)/2,154,x+(cw-14)/2,178,'var(--acc-ink)',1.4)+T(x+(cw-14)/2,200,P[i]+({'5':'⁵','6':'⁶'}[c]),'font-size="14" text-anchor="middle" fill="var(--ink)"');});
  g+=T(ox,240,'2⁶ × 3⁵ × 5⁶ = 243 000 000','font-size="16" font-weight="700" fill="var(--acc-ink)"');
  const tx=n?0:420,ty=n?290:40;g+=lab(tx,ty,"L'arithmétique parle d'elle-même");
  const L=n?["Chaque symbole reçoit un nombre ; une","formule devient le produit des nombres","premiers successifs élevés à ces codes.","Une démonstration, suite de formules,","devient elle aussi un nombre.","« x est le code d'une démonstration de","la formule y » devient une relation","entre deux nombres, exprimable dans","l'arithmétique. D'où l'autoréférence."]:["Chaque symbole reçoit un nombre ; une formule devient le","produit des nombres premiers successifs élevés à ces codes.","Par unicité de la décomposition en facteurs premiers, on","retrouve la formule à partir du nombre.","","Une démonstration, suite de formules, devient elle aussi","un nombre. « x code une démonstration de y » devient une","relation arithmétique entre deux nombres : la théorie peut","parler de ses propres démonstrations."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Le codage de Gödel : une formule transformée en nombre",g);};

FIG['ma11-sentence']=n=>{
  const W=n?360:900,Hh=n?520:300;let g='';
  const cx=n?180:180,cy=n?110:130;g+=`<rect class="pop" x="${cx-150}" y="${cy-40}" width="300" height="80" rx="14" fill="var(--acc2)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.6"/>`+T(cx,cy-8,'G :','font-size="16" text-anchor="middle" font-weight="700" fill="var(--ink)" font-family="Georgia, serif"')+T(cx,cy+18,'« G n\'est pas démontrable »','font-size="15" text-anchor="middle" fill="var(--ink)"');
  g+=`<path class="dr" d="M${cx+150} ${cy} C ${cx+200} ${cy-90}, ${cx-200} ${cy-110}, ${cx-150} ${cy-10}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6"/>`+arrow(cx-160,cy-24,cx-151,cy-8,'var(--acc-ink)',1.6);
  const rows=[['Si G est démontrable','la théorie démontre un énoncé faux : elle est incohérente.'],['Donc, si elle est cohérente','G n\'est pas démontrable…'],['…ce que G affirme','G est vrai, mais indémontrable.']];
  const tx=n?0:400,ty=n?cy+80:40;rows.forEach(([a,b],i)=>{const y=ty+i*(n?96:78);g+=`<rect x="${tx}" y="${y}" width="${n?W:480}" height="${n?84:64}" rx="10" fill="${i===2?'var(--acc)':'var(--card)'}" fill-opacity="${i===2?.25:1}" stroke="var(--line)"/>`+T(tx+14,y+26,esc(a),'font-size="13.5" font-weight="700" fill="var(--ink)"');
    if(n){const w=b.split(' ');let ln='',ly=y+48;w.forEach(x=>{if((ln+' '+x).length>44){g+=T(tx+14,ly,esc(ln.trim()),'font-size="12" fill="var(--ink2)"');ly+=17;ln='';}ln+=' '+x;});g+=T(tx+14,ly,esc(ln.trim()),'font-size="12" fill="var(--ink2)"');}else g+=T(tx+14,y+48,esc(b),'font-size="12.5" fill="var(--ink2)"');});
  return svg(W,Hh,"L'énoncé de Gödel, qui affirme sa propre indémontrabilité",g);};

FIG['ma11-machines']=n=>{
  const ev=[[1976,'Quatre couleurs','1 936 cas vérifiés par ordinateur',0],[1994,'Fermat','Wiles, preuve humaine de 100 pages',1],[1998,'Kepler','Hales, preuve assistée par calcul',0],[2005,'Quatre couleurs','preuve formelle en Coq (Gonthier)',3],[2012,'Ordre impair','formalisé en Coq',2],[2014,'Flyspeck','Kepler vérifiée formellement',1],[2024,'Castor affairé','BB(5) démontré en Coq',0]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,String(y),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise des preuves assistées par ordinateur",g);}
  const W=900,Hh=300,x=y=>70+(y-1970)/58*780;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/>`;
  [1980,1990,2000,2010,2020].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=[96,222,62,262][lv],dn=lv%2===1;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${dn?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,String(y),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,16,"De la vérification de cas par ordinateur aux preuves entièrement formalisées.");
  return svg(W,Hh,"Frise des preuves assistées par ordinateur, de 1976 à 2024",g);};

/* ---------- 4.3 La déraisonnable efficacité ---------- */
SC.scenes.ma12=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  [[0,'#fff'],[.5,'var(--acc)'],[.8,'var(--acc2)'],[1,'#fff'],[1.4,'var(--acc)']].forEach(([e,c],k)=>{let d='',pen=false;const p=70;for(let t=-Math.PI;t<=Math.PI;t+=.02){const den=1+e*Math.cos(t);if(den<.05){pen=false;continue;}const rr=p/den;if(rr>420){pen=false;continue;}const x=cx+rr*Math.cos(t),y=cy-rr*Math.sin(t);d+=(pen?' L':' M')+f1(x)+' '+f1(y);pen=true;}g+=`<path class="dr" style="animation-delay:${f1(k*.15)}s" d="${d.trim()}" fill="none" stroke="${c}" stroke-width="1.8" opacity=".8"/>`;});
  g+=`<circle cx="${cx}" cy="${cy}" r="9" fill="var(--acc2)"/>`;return g;};

FIG['ma12-lag']=n=>{
  const R=[['Coniques','≈ −200','Apollonius','1609','orbites de Kepler'],['Nombres complexes','1572','Bombelli','1926','mécanique quantique'],['Géométrie courbe','1854','Riemann','1915','relativité générale'],['Groupes','1832','Galois','1961','particules (SU(3))'],['Nombres premiers','≈ −300','Euclide','1977','cryptographie RSA']];
  const W=n?360:900;let g='';
  if(n){const Hh=40+R.length*92;R.forEach(([t,y1,a,y2,b],i)=>{const y=14+i*92;g+=`<rect x="0" y="${y}" width="${W}" height="80" rx="10" fill="var(--card)" stroke="var(--line)"/>`+T(12,y+22,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+T(12,y+44,esc(y1+' · '+a),'font-size="12" fill="var(--ink2)"')+T(12,y+64,esc('→ '+y2+' · '+b),'font-size="12.5" font-weight="700" fill="var(--acc-ink)"');});return svg(W,Hh,"Des mathématiques pures devenues indispensables aux sciences, avec leur délai",g);}
  const Hh=330,X=y=>220+(y+400)/2400*620;g+=`<line x1="220" y1="290" x2="840" y2="290" stroke="var(--ink3)"/>`;[-300,0,500,1000,1500,2000].forEach(y=>g+=`<line x1="${f1(X(y))}" y1="286" x2="${f1(X(y))}" y2="294" stroke="var(--ink3)"/>`+T(f1(X(y)),310,y<0?(-y)+' av.':String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  R.forEach(([t,y1,a,y2,b],i)=>{const y=40+i*50,a1=+y1.replace('≈ ','').replace('−','-'),a2=+y2;g+=T(0,y+4,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"')+T(0,y+20,esc(a+' → '+b),'font-size="11" fill="var(--ink2)"');
    g+=`<line class="dr" style="animation-delay:${f1(i*.12)}s" x1="${f1(X(a1))}" y1="${y}" x2="${f1(X(a2))}" y2="${y}" stroke="var(--acc)" stroke-width="6" stroke-linecap="round" opacity=".55"/><circle cx="${f1(X(a1))}" cy="${y}" r="6" fill="var(--card)" stroke="var(--ink)"/><circle cx="${f1(X(a2))}" cy="${y}" r="6" fill="var(--acc-ink)"/>`+T(f1(X(a2)+10),y+4,esc(String(a2-a1)+' ans'),'font-size="11.5" fill="var(--acc-ink)" font-weight="700"');});
  return svg(W,Hh,"Des mathématiques pures devenues indispensables aux sciences, avec le délai entre invention et application",g);};

FIG['ma12-schools']=n=>{
  const S=[['Platonisme','Les objets mathématiques existent hors de nous ; on les découvre.','Gödel, Tegmark','Comment connaître des objets abstraits ?'],['Formalisme','Des symboles et des règles ; pas d\'objets à découvrir.','Hilbert, Curry','Pourquoi ces jeux s\'appliquent-ils au monde ?'],['Constructivisme','N\'existe que ce qui se construit pas à pas.','Brouwer, Bishop','Il faut renoncer à une partie des mathématiques classiques.'],['Empirisme et structuralisme','Idéalisation de régularités réelles ; étude de structures.','Quine, Putnam, Shapiro','Et les mathématiques sans application ?']];
  const W=n?360:900,Hh=n?600:330;let g='';
  S.forEach(([t,d,a,o],i)=>{const c=n?0:i%2,r=n?i:Math.floor(i/2),w=n?W:430,h=n?138:140,x=c*450,y=10+r*(h+(n?10:14));
    g+=`<rect class="pop" style="animation-delay:${f1(i*.1)}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="var(--card)" stroke="var(--line)"/><rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="var(--acc)"/>`+T(x+18,y+28,esc(t),'font-size="15" font-weight="700" fill="var(--ink)"');
    const wrap=(s,max,yy,att)=>{const ws=s.split(' ');let ln='',out='';ws.forEach(x2=>{if((ln+' '+x2).length>max){out+=T(x+18,yy,esc(ln.trim()),att);yy+=17;ln='';}ln+=' '+x2;});out+=T(x+18,yy,esc(ln.trim()),att);return {out,yy};};
    const m=n?44:56;let q=wrap(d,m,y+52,'font-size="12.5" fill="var(--ink)"');g+=q.out;g+=T(x+18,q.yy+22,esc(a),'font-size="11.5" fill="var(--acc-ink)" font-weight="700"');const q2=wrap('Difficulté : '+o,m,q.yy+42,'font-size="11.5" fill="var(--ink2)" font-style="italic"');g+=q2.out;});
  return svg(W,Hh,"Quatre grandes positions sur la nature des mathématiques",g);};

FIG['ma12-spectrum']=n=>{
  const D=[['Électrodynamique quantique','10 chiffres',1],['Mécanique céleste','éclipses prévues des siècles à l\'avance',.95],['Chimie quantique','molécules simples précises',.75],['Climat','tendances robustes, détails incertains',.55],['Biologie des populations','modèles qualitatifs',.4],['Économie','prévisions fragiles',.25]];
  const W=n?360:900,Hh=n?520:340;let g='';const ox=n?0:20,bw=n?W:540,lw=n?0:0;
  D.forEach(([t,d,v],i)=>{const y=n?20+i*74:30+i*44;const w=v*(n?W-10:360);if(n){g+=T(0,y,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"')+`<rect x="0" y="${y+8}" width="${f1(w)}" height="16" rx="4" fill="var(--acc)" opacity="${f1(.3+v*.6)}"/>`+T(0,y+42,esc(d),'font-size="11.5" fill="var(--ink2)"');}
    else{g+=T(ox,y+12,esc(t),'font-size="13" font-weight="700" fill="var(--ink)"')+`<rect class="pop" style="animation-delay:${f1(i*.08)}s" x="${ox+220}" y="${y}" width="${f1(w)}" height="18" rx="4" fill="var(--acc)" opacity="${f1(.3+v*.6)}"/>`+T(ox+228+w,y+13,esc(d),'font-size="11.5" fill="var(--ink2)"');}});
  if(!n){g+=small(20,Hh-30,"Échelle qualitative de précision prédictive. Plus un système est simple et isolable, plus les mathématiques y sont efficaces ;")+small(20,Hh-12,"pour les systèmes complexes, elles restent indispensables mais approximatives (Abbott parle de « raisonnable inefficacité »).");}
  else g+=small(0,Hh-28,"Échelle qualitative. L'efficacité dépend de la")+small(0,Hh-10,"simplicité des systèmes étudiés.");
  return svg(W,Hh,"Une efficacité inégale : précision des modèles mathématiques selon les domaines",g);};

FIG['ma12-map']=n=>{
  const N=[['1.1','Compter',0,0],['1.2','Démontrer',1,0],['1.3','Nombres nouveaux',2,0],['2.1','Calcul',0,1],['2.2','Géométries',1,1],['2.3','Structures',2,1],['3.1','Probabilités',0,2],['3.2','Statistiques',1,2],['3.3','Calcul et info',2,2],['4.1','Infini',0,3],['4.2','Gödel',1,3],['4.3','Efficacité',2,3]];
  const E=[[0,2],[1,4],[1,10],[2,3],[2,5],[3,6],[4,5],[6,7],[8,10],[9,10],[9,8],[1,9],[5,11],[2,11],[4,11],[7,11]];
  const W=n?360:900,Hh=n?560:340;let g='';const P=i=>{const [,,c,r]=N[i];return n?[60+c*120,40+r*140]:[120+r*220,60+c*110];};
  E.forEach(([a,b])=>{const p=P(a),q=P(b);g+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--ink3)" stroke-width="1.2" opacity=".6"/>`;});
  N.forEach(([k,t],i)=>{const [x,y]=P(i);const last=i===11;g+=`<rect class="pop" style="animation-delay:${f1(i*.05)}s" x="${x-(n?54:70)}" y="${y-22}" width="${n?108:140}" height="44" rx="10" fill="${last?'var(--acc)':'var(--card)'}" fill-opacity="${last?.4:1}" stroke="var(--ink)"/>`+T(x,y-3,k,'font-size="11" text-anchor="middle" fill="var(--acc-ink)" font-weight="700"')+T(x,y+13,esc(t),`font-size="${n?10.5:12.5}" text-anchor="middle" fill="var(--ink)" font-weight="700"`);});
  g+=small(n?0:10,Hh-10,n?"Les chapitres du module et leurs liens.":"Les douze chapitres du module et leurs principaux liens : tous convergent vers la question de l'efficacité.");
  return svg(W,Hh,"Carte du module Mathématiques et des liens entre chapitres",g);};

Object.assign(META,{
 'ma11-hilbert':{k:'Programme',t:'Les trois vœux de Hilbert',c:"Cohérence, complétude, décidabilité : les deux dernières sont impossibles, et la première ne peut pas se démontrer de l'intérieur.",s:"D'après Zach, Hilbert's Program"},
 'ma11-coding':{k:'Méthode',t:'Le codage de Gödel',c:"En transformant formules et démonstrations en nombres, Gödel permet à l'arithmétique de parler de ses propres démonstrations.",s:"K. Gödel (1931), exemple simplifié"},
 'ma11-sentence':{k:'Démonstration',t:"L'énoncé qui parle de lui-même",c:"G affirme qu'il n'est pas démontrable. Si la théorie est cohérente, il est en effet indémontrable, donc vrai.",s:"K. Gödel (1931)"},
 'ma11-machines':{k:'Frise',t:'Les preuves et les machines',c:"Depuis 1976, l'ordinateur vérifie des cas, puis des démonstrations entières formalisées dans des assistants de preuve.",s:"D'après Avigad (2018) et l'ICM 2018"},
 'ma12-lag':{k:'Exemples',t:'Mathématiques pures, usages tardifs',c:"Des théories développées pour elles-mêmes ont trouvé, des décennies ou des siècles plus tard, une place centrale dans les sciences et les techniques.",s:"Schéma de la plateforme"},
 'ma12-schools':{k:'Philosophie',t:'Que sont les mathématiques ?',c:"Platonisme, formalisme, constructivisme, empirisme et structuralisme : chaque position explique certains traits des mathématiques et bute sur d'autres.",s:"D'après Horsten, Stanford Encyclopedia of Philosophy"},
 'ma12-spectrum':{k:'Nuance',t:'Une efficacité inégale',c:"Spectaculaire en physique fondamentale, l'efficacité des mathématiques devient plus limitée pour les systèmes complexes.",s:"Échelle qualitative de la plateforme ; d'après Abbott (2013)"},
 'ma12-map':{k:'Synthèse',t:'Carte du module',c:"Nombres, preuves, changement, formes, hasard, calcul et fondements : les douze chapitres se répondent.",s:"Schéma de la plateforme"}
});

})();

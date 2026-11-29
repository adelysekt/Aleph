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
  const W=1200,Hh=760,cx=narrow?600:860,cy=narrow?300:320;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  const sp=narrow?13:15,pts=ulam(1681);
  pts.forEach(([x,y],i)=>{const n=i+1,X=cx+x*sp,Y=cy+y*sp;if(X<-10||X>W+10||Y<-10||Y>Hh)return;if(isP(n))g+=`<circle class="pop" style="animation-delay:${f1(Math.min(1.6,i/1000))}s" cx="${f1(X)}" cy="${f1(Y)}" r="3.4" fill="var(--acc)"/>`;else g+=`<circle cx="${f1(X)}" cy="${f1(Y)}" r="1.2" fill="#fff" opacity=".22"/>`;});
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
})();

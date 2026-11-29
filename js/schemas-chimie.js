/* Module 5 · Chimie : couverture, scènes et infographies. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const R=seed=>{let s=seed>>>0||1;return()=>{s=(Math.imul(s^s>>>15,2246822507)+0x9e3779b9)>>>0;return s/4294967296;};};
const arrow=(x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,S=5,bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L;return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${col}" stroke-width="${w||1.8}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(bx-Math.sin(a)*S)} ${f1(by+Math.cos(a)*S)} L${f1(bx+Math.sin(a)*S)} ${f1(by-Math.cos(a)*S)}Z" fill="${col}"/>`;};
const hexP=(x,y,s,rot)=>{let p='';for(let j=0;j<=6;j++){const a=j*Math.PI/3+(rot||Math.PI/6);p+=(j?' L':'M')+f1(x+Math.cos(a)*s)+' '+f1(y+Math.sin(a)*s);}return p;};
const atom=(x,y,r,col,lbl,tc)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="var(--ink)" stroke-width="1.2"/>`+(lbl?T(f1(x),f1(y+r*.38),lbl,`font-size="${f1(r*1.05)}" text-anchor="middle" font-weight="700" fill="${tc||'var(--ink)'}"`):'');
const COL={H:'#F2F2F2',O:'#FF6B6B',C:'#4A4A4A',N:'#6FA8FF',Sn:'#B9C2CC',Hg:'#C9D3DD'};

/* ---------- couverture : un réseau de cycles benzéniques ---------- */
SC.covers.chimie=(narrow)=>{
  const r=R(H('chimiecov')),W=1200,Hh=760,cx=narrow?600:900,cy=narrow?280:320;let g=`<rect width="${W}" height="${Hh}" fill="var(--scene)"/>`;
  for(let i=0;i<90;i++)g+=`<circle cx="${f1(r()*W)}" cy="${f1(r()*Hh*.7)}" r="${f1(.5+r()*1.2)}" fill="#fff" opacity="${f1(.15+r()*.35)}"/>`;
  const s=46,dx=s*Math.sqrt(3);const cells=[[0,0],[1,0],[-1,0],[.5,1],[-.5,1],[.5,-1],[1.5,-1],[-.5,-1],[0,2],[2,0],[1.5,1]];
  cells.forEach(([a,b],k)=>{const x=cx+a*dx,y=cy+b*s*1.5;if(!narrow&&x<620)return;g+=`<path class="dr" style="animation-delay:${f1(k*.08)}s" d="${hexP(x,y,s)}" fill="none" stroke="var(--acc)" stroke-width="2.4"/>`;if(k%3===0)g+=`<circle class="pop" style="animation-delay:${f1(.4+k*.06)}s" cx="${f1(x)}" cy="${f1(y)}" r="${f1(s*.55)}" fill="none" stroke="var(--acc)" stroke-width="1.4" opacity=".6"/>`;
    for(let j=0;j<6;j++){const ang=j*Math.PI/3+Math.PI/6;g+=`<circle cx="${f1(x+Math.cos(ang)*s)}" cy="${f1(y+Math.sin(ang)*s)}" r="5" fill="#fff" opacity=".85"/>`;}});
  [[cx+2.6*dx,cy-30,'var(--acc2)'],[cx-1.7*dx,cy+120,'#FF6B6B'],[cx+.2*dx,cy-190,'var(--acc2)']].forEach(([x,y,c],i)=>{if(!narrow&&x<620)return;g+=`<circle class="pop" style="animation-delay:${f1(.8+i*.15)}s" cx="${f1(x)}" cy="${f1(y)}" r="14" fill="${c}"/>`;});
  g+=`<ellipse cx="150" cy="${narrow?690:640}" rx="330" ry="90" fill="var(--scene2)"/><ellipse cx="950" cy="${narrow?700:665}" rx="420" ry="105" fill="var(--scene2)"/><ellipse cx="560" cy="740" rx="720" ry="120" fill="var(--scene3)"/>`;
  return `<svg class="scene" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="${narrow?'xMidYMid':'xMaxYMid'} slice" aria-hidden="true">${g}</svg>`;};

/* ---------- 1.1 De l'alchimie à Lavoisier ---------- */
SC.scenes.ch1=(r,W,Hh)=>{let g='';const bx=880,by=230;
  g+=`<line x1="${bx}" y1="60" x2="${bx}" y2="${by-80}" stroke="#fff" stroke-width="3"/><line class="dr" x1="${bx-220}" y1="${by-80}" x2="${bx+220}" y2="${by-80}" stroke="#fff" stroke-width="4"/><path d="M${bx-30} 360 L${bx} ${by-80} L${bx+30} 360Z" fill="var(--scene2)" stroke="#fff"/>`;
  [[-1,'var(--acc)'],[1,'var(--acc2)']].forEach(([s,c])=>{const x=bx+s*200;g+=`<line x1="${x}" y1="${by-80}" x2="${x-40}" y2="${by}" stroke="#fff" opacity=".6"/><line x1="${x}" y1="${by-80}" x2="${x+40}" y2="${by}" stroke="#fff" opacity=".6"/><path d="M${x-60} ${by} Q ${x} ${by+40} ${x+60} ${by}Z" fill="${c}" opacity=".7"/>`;});
  for(let i=0;i<6;i++)g+=`<circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(bx-200+(r()-.5)*60)}" cy="${f1(by-20-r()*40)}" r="${f1(5+r()*6)}" fill="#fff" opacity=".5"/>`;return g;};

FIG['ch1-elements']=n=>{
  const W=n?360:900,Hh=n?620:330;let g='';const cx=n?180:180,cy=n?150:160,R0=n?108:110;
  const E=[['Feu','chaud, sec',0,-1],['Air','chaud, humide',1,0],['Eau','froid, humide',0,1],['Terre','froid, sec',-1,0]];
  g+=`<path d="M${cx} ${cy-R0} L${cx+R0} ${cy} L${cx} ${cy+R0} L${cx-R0} ${cy}Z" fill="var(--acc)" fill-opacity=".12" stroke="var(--ink3)"/>`;
  E.forEach(([t,q,dx,dy],i)=>{const x=cx+dx*R0,y=cy+dy*R0;g+=`<circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${x}" cy="${y}" r="${n?38:38}" fill="var(--card)" stroke="var(--ink)"/>`+T(x,y+2,t,'font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--ink)"')+T(x,y+17,q,'font-size="8.5" text-anchor="middle" fill="var(--ink2)"');});
  g+=T(cx,cy+5,'Aristote','font-size="12" text-anchor="middle" fill="var(--ink3)" font-style="italic"');
  const tx=n?0:400,ty=n?cy+R0+60:40;g+=lab(tx,ty,'Lavoisier, 1789 : 33 substances simples');
  const G=[['Gaz et impondérables','lumière, calorique, oxygène, azote, hydrogène'],['Non-métaux','soufre, phosphore, carbone, radicaux muriatique, fluorique, boracique'],['Métaux (17)','antimoine, argent, arsenic, bismuth, cobalt, cuivre, étain, fer, manganèse, mercure, molybdène, nickel, or, platine, plomb, tungstène, zinc'],['Terres','chaux, magnésie, baryte, alumine, silice']];
  let y=ty+18;G.forEach(([a,b],i)=>{g+=T(tx,y+16,esc(a),'font-size="12.5" font-weight="700" fill="var(--acc-ink)"');y+=20;const ws=b.split(' ');let ln='';ws.forEach(w2=>{if((ln+' '+w2).length>(n?50:68)){g+=T(tx,y+14,esc(ln.trim()),'font-size="12" fill="var(--ink)"');y+=17;ln='';}ln+=' '+w2;});g+=T(tx,y+14,esc(ln.trim()),'font-size="12" fill="var(--ink)"');y+=26;});
  g+=small(tx,y+8,n?"Les « terres » seront décomposées au XIXᵉ s.":"Les « terres » et la lumière disparaîtront de la liste :")+(n?'':small(tx,y+26,"un élément est ce qu'on ne sait pas encore décomposer."));
  return svg(W,Hh,"Des quatre éléments d'Aristote aux 33 substances simples de Lavoisier",g);};

FIG['ch1-phlogiston']=n=>{
  const W=n?360:900,Hh=n?600:330;let g='';
  const panel=(ox,oy,title,sub,out,col,mass)=>{let s=T(ox,oy,esc(title),'font-size="14" font-weight="700" fill="var(--ink)"')+T(ox,oy+18,esc(sub),'font-size="11.5" fill="var(--ink2)"');
    s+=`<rect x="${ox}" y="${oy+40}" width="70" height="40" rx="6" fill="#B9C2CC" stroke="var(--ink)"/>`+T(ox+35,oy+65,'métal','font-size="12" text-anchor="middle" fill="#222"');
    s+=arrow(ox+80,oy+60,ox+130,oy+60,'var(--ink3)',1.6)+T(ox+105,oy+50,'feu','font-size="11" text-anchor="middle" fill="var(--ink3)"');
    s+=`<rect x="${ox+140}" y="${oy+40}" width="80" height="40" rx="6" fill="#E6DCC8" stroke="var(--ink)"/>`+T(ox+180,oy+65,'chaux','font-size="12" text-anchor="middle" fill="#222"');
    if(out)s+=`<path class="dr" d="M${ox+108} ${oy+48} q 30 -24 70 -18 q 40 6 62 -6" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="4 3"/>`+T(ox+244,oy+28,'phlogistique s\'échappe','font-size="11" fill="'+col+'"');
    else s+=`<path class="dr" d="M${ox+240} ${oy+30} q -50 -6 -70 20" fill="none" stroke="${col}" stroke-width="2"/>`+atom(ox+248,oy+30,8,'#FF6B6B','O')+T(ox+262,oy+34,'oxygène de l\'air fixé','font-size="11" fill="'+col+'"');
    s+=T(ox,oy+110,esc(mass),`font-size="13" font-weight="700" fill="${out?'var(--ink2)':'var(--acc-ink)'}"`);return s;};
  if(n){g+=panel(10,20,'Théorie du phlogistique','Stahl, début du XVIIIᵉ siècle',true,'var(--ink3)','Prédit : la chaux est plus légère');g+=panel(10,170,'Théorie de Lavoisier','vers 1777',false,'var(--acc-ink)','Prédit : la chaux est plus lourde');
    g+=lab(0,330,'La balance tranche')+small(0,354,"100 g d'étain donnent 127 g de chaux. Le")+small(0,372,"gain correspond exactement à l'oxygène")+small(0,390,"disparu de l'air du vase clos. Le métal")+small(0,408,"n'a rien perdu : il a gagné de l'oxygène.");}
  else{g+=panel(20,40,'Théorie du phlogistique','Stahl, début du XVIIIᵉ siècle',true,'var(--ink3)','Prédit : la chaux est plus légère que le métal');g+=panel(20,190,'Théorie de Lavoisier','vers 1777',false,'var(--acc-ink)','Prédit : la chaux est plus lourde que le métal');
    g+=lab(420,60,'La balance tranche');["En vase clos, 100 g d'étain calciné donnent environ","127 g de chaux, et l'air du vase a perdu exactement","27 g. La masse totale ne change pas.","","Le phlogistique devait s'échapper et alléger le métal :","il aurait fallu lui donner une masse négative.","Lavoisier inverse l'explication : le métal ne perd rien,","il se combine à l'oxygène de l'air."].forEach((t,i)=>{if(t)g+=small(420,88+i*20,t);});}
  return svg(W,Hh,"Deux explications de la calcination d'un métal : perte de phlogistique ou fixation d'oxygène",g);};

FIG['ch1-water']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const mol=(x,y,s)=>atom(x,y,s,COL.O,'O','#fff')+atom(x-s*1.1,y+s*.8,s*.62,COL.H,'H')+atom(x+s*1.1,y+s*.8,s*.62,COL.H,'H');
  const h2=(x,y,s)=>atom(x-s*.55,y,s*.62,COL.H,'H')+atom(x+s*.55,y,s*.62,COL.H,'H');const o2=(x,y,s)=>atom(x-s*.75,y,s*.8,COL.O,'O','#fff')+atom(x+s*.75,y,s*.8,COL.O,'O','#fff');
  const s=n?14:18,y1=n?70:90;
  if(n){g+=h2(50,y1,s)+h2(50,y1+46,s)+T(100,y1+28,'+','font-size="22" fill="var(--ink)"')+o2(150,y1+22,s)+arrow(200,y1+22,240,y1+22,'var(--acc-ink)',2)+mol(290,y1,s)+mol(290,y1+50,s);
    g+=T(10,y1+100,'2 H₂ + O₂ → 2 H₂O','font-size="16" font-weight="700" fill="var(--acc-ink)"');}
  else{g+=h2(80,y1,s)+h2(80,y1+60,s)+T(150,y1+38,'+','font-size="26" fill="var(--ink)"')+o2(220,y1+30,s)+arrow(290,y1+30,360,y1+30,'var(--acc-ink)',2.2)+T(325,y1+18,'combustion','font-size="11" text-anchor="middle" fill="var(--ink3)"')+arrow(360,y1+50,290,y1+50,'var(--ink3)',1.6)+T(325,y1+70,'décomposition','font-size="11" text-anchor="middle" fill="var(--ink3)"')+mol(430,y1,s)+mol(430,y1+64,s);
    g+=T(40,y1+130,'2 H₂ + O₂ → 2 H₂O','font-size="18" font-weight="700" fill="var(--acc-ink)"')+T(40,y1+156,'4 g d\'hydrogène + 32 g d\'oxygène → 36 g d\'eau','font-size="13" fill="var(--ink)"');}
  const tx=n?0:530,ty=n?y1+140:50;g+=lab(tx,ty,"L'eau n'est pas un élément");
  const L=n?["Cavendish brûle de l'« air inflammable »","et obtient de l'eau (1781-1784).","Lavoisier et Meusnier décomposent","la vapeur sur du fer chauffé, puis","recomposent l'eau (1783-1785).","Les masses se conservent exactement."]:["Cavendish brûle de l'« air inflammable » et obtient","de l'eau (1781-1784). Lavoisier le nomme hydrogène,","« qui engendre l'eau ».","","Avec Meusnier, il fait passer de la vapeur sur du fer","chauffé au rouge et recueille l'hydrogène, puis il","recompose l'eau (1783-1785). Un pilier des quatre","éléments tombe."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"La synthèse et la décomposition de l'eau : hydrogène et oxygène",g);};

FIG['ch1-frise']=n=>{
  const ev=[[-350,'Aristote','quatre éléments',0],[800,'Jabir','alchimie arabe',1],[1661,'Boyle','Le Chimiste sceptique',0],[1703,'Stahl','phlogistique',1],[1774,'Priestley','air déphlogistiqué',2],[1777,'Lavoisier','combustion',1],[1789,'Traité','33 éléments',4]];
  if(n){const W=360,Hh=50+ev.length*64;let g=`<line x1="20" y1="20" x2="20" y2="${Hh-24}" stroke="var(--ink3)" stroke-width="1.5"/>`;
    ev.forEach(([y,t,d],i)=>{const yy=36+i*64;g+=`<circle class="pop" cx="20" cy="${yy}" r="7" fill="var(--acc)" stroke="var(--ink)"/>`+T(40,yy-6,y<0?'vers 350 av. J.-C.':(y===800?'vers 800':String(y)),'font-size="12" fill="var(--acc-ink)" font-weight="700"')+T(40,yy+12,esc(t),'font-size="14" font-weight="700" fill="var(--ink)"')+small(40,yy+30,d,'font-size="12.5"');});
    return svg(W,Hh,"Frise de l'alchimie à Lavoisier",g);}
  const W=900,Hh=330,x=y=>y<1600?60+(y+400)/2000*160:250+(y-1640)/155*610;let g=`<line x1="40" y1="160" x2="870" y2="160" stroke="var(--ink3)" stroke-width="1.5"/><path d="M226 150 l6 20 M234 150 l6 20" stroke="var(--ink3)"/>`;
  [1650,1700,1750,1800].forEach(y=>g+=`<line x1="${f1(x(y))}" y1="155" x2="${f1(x(y))}" y2="165" stroke="var(--ink3)"/>`+T(f1(x(y)),182,String(y),'font-size="11" text-anchor="middle" fill="var(--ink3)"'));
  ev.forEach(([y,t,d,lv],i)=>{const X=x(y),Y=[96,222,62,262,306][lv],dn=lv%2===1||lv===4;g+=`<line x1="${f1(X)}" y1="160" x2="${f1(X)}" y2="${dn?Y-16:Y+26}" stroke="var(--acc-ink)" stroke-dasharray="2 3"/><circle class="pop" style="animation-delay:${f1(i*.1)}s" cx="${f1(X)}" cy="160" r="6.5" fill="var(--acc)" stroke="var(--ink)"/>`;
    const anc=i===0?'start':(i===ev.length-1?'end':'middle'),dx=i===0?-8:(i===ev.length-1?8:0);
    g+=T(f1(X+dx),Y-18,y<0?'≈ 350 av.':(y===800?'≈ 800':String(y)),`font-size="11.5" fill="var(--acc-ink)" font-weight="700" text-anchor="${anc}"`)+T(f1(X+dx),Y,esc(t),`font-size="13.5" font-weight="700" fill="var(--ink)" text-anchor="${anc}"`)+T(f1(X+dx),Y+17,esc(d),`font-size="11.5" fill="var(--ink2)" text-anchor="${anc}"`);});
  g+=small(40,16,"Deux mille ans d'éléments qualitatifs, puis un siècle et demi pour une chimie de la mesure.");
  return svg(W,Hh,"Frise de l'alchimie à Lavoisier",g);};

/* ---------- 1.2 Atomes et tableau périodique ---------- */
SC.scenes.ch2=(r,W,Hh)=>{let g='';const ox=640,oy=60,c=34;const shape=[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]];
  shape.forEach((row,i)=>row.forEach((v,j)=>{if(!v)return;const hl=(i===3&&j===13)||(i===3&&j===12)||(i===3&&j===2);g+=`<rect class="pop" style="animation-delay:${f1((i+j)*.03)}s" x="${ox+j*c}" y="${oy+i*c}" width="${c-4}" height="${c-4}" rx="3" fill="${hl?'var(--acc)':'none'}" stroke="${hl?'var(--acc)':'#fff'}" opacity="${hl?.9:.45}"/>`;}));return g;};

FIG['ch2-dalton']=n=>{
  const W=n?360:900,Hh=n?560:320;let g='';const s=n?15:18;
  const row=(x,y,name,o,mass)=>{let t=T(x,y-28,esc(name),'font-size="13.5" font-weight="700" fill="var(--ink)"')+atom(x+s,y,s,COL.C,'C','#fff');for(let k=0;k<o;k++)t+=atom(x+s*3+k*s*2,y,s*.9,COL.O,'O','#fff');t+=T(x,y+s+22,esc(mass),'font-size="12" fill="var(--ink2)"');return t;};
  if(n){g+=row(10,60,'Monoxyde de carbone (CO)',1,'12 g de carbone + 16 g d\'oxygène')+row(10,160,'Dioxyde de carbone (CO₂)',2,'12 g de carbone + 32 g d\'oxygène');g+=T(10,250,'16 : 32 = 1 : 2','font-size="17" font-weight="700" fill="var(--acc-ink)"');}
  else{g+=row(30,70,'Monoxyde de carbone (CO)',1,'12 g de carbone + 16 g d\'oxygène')+row(30,180,'Dioxyde de carbone (CO₂)',2,'12 g de carbone + 32 g d\'oxygène');g+=T(30,280,'16 g : 32 g = 1 : 2','font-size="18" font-weight="700" fill="var(--acc-ink)"');}
  const tx=n?0:440,ty=n?290:40;g+=lab(tx,ty,'Les proportions multiples (Dalton)');
  const L=n?["Pour une même masse de carbone, les","masses d'oxygène sont dans un rapport","simple. Si la matière était continue,","rien n'imposerait ces nombres entiers.","Avec des atomes, c'est évident : un","atome d'oxygène, ou deux.","","Dalton ne connaissait pas les formules :","ses masses étaient souvent fausses."]:["Pour une même masse de carbone, les masses d'oxygène","dans les deux composés sont dans un rapport simple, 1 : 2.","Si la matière était continue, rien n'imposerait ces","nombres entiers. Avec des atomes, c'est immédiat :","un atome d'oxygène par atome de carbone, ou deux.","","Dalton ne pouvait pas connaître les formules des","molécules : il supposait l'eau HO, et ses masses","atomiques étaient souvent fausses."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"La loi des proportions multiples illustrée par CO et CO₂",g);};

FIG['ch2-avogadro']=n=>{
  const W=n?360:900,Hh=n?560:320;let g='';const bw=n?76:110,bh=n?100:130,s=n?9:11,oy=40;
  const box=(x,lbl,mols,kind)=>{let t=`<rect x="${x}" y="${oy}" width="${bw}" height="${bh}" rx="8" fill="var(--card)" stroke="var(--ink)"/>`+T(x+bw/2,oy+bh+20,esc(lbl),'font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="700"');
    mols.forEach(([mx,my])=>{const X=x+mx*bw,Y=oy+my*bh;if(kind==='H')t+=atom(X-s*.5,Y,s*.65,COL.H,'')+atom(X+s*.5,Y,s*.65,COL.H,'');if(kind==='O')t+=atom(X-s*.6,Y,s*.75,COL.O,'')+atom(X+s*.6,Y,s*.75,COL.O,'');if(kind==='W')t+=atom(X,Y,s*.8,COL.O,'')+atom(X-s*.8,Y+s*.6,s*.5,COL.H,'')+atom(X+s*.8,Y+s*.6,s*.5,COL.H,'');});return t;};
  const P=[[.3,.25],[.7,.3],[.35,.7],[.7,.72]];
  const xs=n?[0,92,184]:[30,200,370];
  g+=box(xs[0],'1 volume H₂',P,'H')+box(xs[0]+(n?0:0),'',[],'')+'';
  if(n){g='';g+=box(0,'H₂',P,'H')+box(88,'H₂',P,'H')+box(176,'O₂',P,'O')+T(270,oy+bh/2+6,'→','font-size="24" fill="var(--acc-ink)"');
    const oy2=oy+bh+50;g+=`<g transform="translate(0 ${bh+50})">${box(40,'H₂O',P,'W')+box(140,'H₂O',P,'W')}</g>`;g+=T(0,oy2+bh+60,'2 volumes + 1 volume → 2 volumes','font-size="13.5" font-weight="700" fill="var(--acc-ink)"');
    g+=small(0,oy2+bh+88,"Des volumes égaux contiennent autant de")+small(0,oy2+bh+106,"molécules. Les gaz simples sont diatomiques :")+small(0,oy2+bh+124,"sinon, on n'obtiendrait qu'un volume d'eau.");}
  else{g='';g+=box(20,'1 vol. H₂',P,'H')+box(150,'1 vol. H₂',P,'H')+T(278,oy+bh/2+8,'+','font-size="24" fill="var(--ink)"')+box(300,'1 vol. O₂',P,'O')+T(432,oy+bh/2+8,'→','font-size="26" fill="var(--acc-ink)"')+box(470,'1 vol. H₂O',P,'W')+box(600,'1 vol. H₂O',P,'W');
    g+=T(20,oy+bh+60,'2 volumes d\'hydrogène + 1 volume d\'oxygène → 2 volumes de vapeur d\'eau','font-size="14" font-weight="700" fill="var(--acc-ink)"');
    g+=small(20,oy+bh+88,"Gay-Lussac mesure ces rapports simples (1808). Avogadro les explique (1811) : des volumes égaux contiennent autant")+small(20,oy+bh+108,"de molécules, et les gaz simples sont diatomiques. Sinon, on n'obtiendrait qu'un seul volume de vapeur d'eau.");}
  return svg(W,Hh,"Les volumes gazeux de Gay-Lussac expliqués par les molécules d'Avogadro",g);};

FIG['ch2-predict']=n=>{
  const W=n?360:900,Hh=n?540:320;let g='';
  const rows=[['Propriété','Éka-aluminium (1871)','Gallium (1875)'],['Masse atomique','≈ 68','69,7'],['Densité (g/cm³)','5,9','5,94'],['Fusion','basse','29,8 °C'],['Oxyde','Ea₂O₃','Ga₂O₃']];
  const rows2=[['Propriété','Éka-silicium (1871)','Germanium (1886)'],['Masse atomique','72','72,6'],['Densité (g/cm³)','5,5','5,47'],['Oxyde','EsO₂','GeO₂']];
  const tab=(ox,oy,R,cw)=>{let s='';R.forEach((r,i)=>{const y=oy+i*26;if(i>0)s+=`<rect x="${ox-6}" y="${y-17}" width="${cw[0]+cw[1]+cw[2]+6}" height="24" fill="${i%2?'var(--card)':'transparent'}"/>`;let x=ox;r.forEach((c,j)=>{s+=T(x,y,esc(c),`font-size="${i===0?11.5:12.5}" font-weight="${i===0||j===2?700:400}" fill="${i===0?'var(--ink3)':(j===2?'var(--acc-ink)':'var(--ink)')}"`);x+=cw[j];});});return s;};
  if(n){g+=tab(6,24,rows,[120,120,100])+tab(6,200,rows2,[120,120,100]);g+=small(0,330,"Mendeleïev prédit masse, densité, formule")+small(0,348,"des oxydes. Le gallium (Lecoq de Boisbaudran)")+small(0,366,"puis le germanium (Winkler) confirment,")+small(0,384,"comme le scandium (Nilson, 1879).");}
  else{g+=tab(20,40,rows,[140,180,140])+tab(20,200,rows2,[140,180,140]);g+=lab(520,50,'Des éléments prédits');["Mendeleïev laisse des cases vides dans son","tableau et décrit par avance les éléments qui","doivent les occuper : masse, densité, formule","des oxydes et des chlorures.","","Le gallium (1875), le scandium (1879) et le","germanium (1886) correspondent. D'autres","prédictions de Mendeleïev ont échoué, mais ces","trois succès ont imposé son système."].forEach((t,i)=>{if(t)g+=small(520,78+i*20,t);});}
  return svg(W,Hh,"Les prédictions de Mendeleïev comparées aux éléments découverts",g);};

FIG['ch2-blocks']=n=>{
  const W=n?360:900,Hh=n?380:440;let g='';const c=n?19:34,ox=n?6:20,oy=n?30:30;
  const blk=(col,per)=>{if(col<=2)return 's';if(col>=13)return 'p';return 'd';};
  const has=(p,col)=>{if(p===1)return col===1||col===18;if(p<=3)return col<=2||col>=13;return true;};
  const BC={s:'var(--acc2)',p:'var(--acc)',d:'#C9A6FF',f:'#FFB86B'};
  for(let p=1;p<=7;p++)for(let col=1;col<=18;col++){if(!has(p,col))continue;let b=blk(col,p);if(p===1&&col===18)b='s';g+=`<rect x="${ox+(col-1)*c}" y="${oy+(p-1)*c}" width="${c-2}" height="${c-2}" rx="2" fill="${BC[b]}" fill-opacity=".55" stroke="var(--ink3)" stroke-width=".5"/>`;}
  for(let r=0;r<2;r++)for(let k=0;k<14;k++)g+=`<rect x="${ox+(k+3)*c}" y="${oy+(7.4+r)*c}" width="${c-2}" height="${c-2}" rx="2" fill="${BC.f}" fill-opacity=".55" stroke="var(--ink3)" stroke-width=".5"/>`;
  [['H',1,1],['He',1,18],['C',2,14],['O',2,16],['Na',3,1],['Fe',4,8],['Ga',4,13],['Ge',4,14],['Au',6,11],['Og',7,18]].forEach(([s,p,col])=>{g+=T(ox+(col-1)*c+(c-2)/2,oy+(p-1)*c+(c-2)*.68,s,`font-size="${n?8.5:15}" text-anchor="middle" font-weight="700" fill="var(--ink)"`);});
  const lg=[['s','bloc s'],['p','bloc p'],['d','bloc d (transition)'],['f','bloc f (terres rares)']];const ly=n?oy+9.6*c+10:oy+9.6*c+14;
  lg.forEach(([k,t],i)=>{const x=n?(i%2)*180:ox+i*200,y=n?ly+Math.floor(i/2)*22:ly;g+=`<rect x="${x}" y="${y-11}" width="14" height="14" fill="${BC[k]}" fill-opacity=".7"/>`+T(x+20,y,esc(t),'font-size="12" fill="var(--ink)"');});
  g+=small(n?0:ox,n?ly+56:ly+28,n?"118 éléments ; les blocs suivent le remplissage":"118 éléments en 7 périodes. Les blocs correspondent aux sous-couches électroniques en cours de remplissage (s, p, d, f).");
  if(n)g+=small(0,ly+74,"des sous-couches électroniques (s, p, d, f).");
  return svg(W,Hh,"Le tableau périodique moderne et ses blocs s, p, d, f",g);};

Object.assign(META,{
 'ch1-elements':{k:'Comparaison',t:'Des quatre éléments aux substances simples',c:"Aux quatre éléments qualitatifs d'Aristote, Lavoisier substitue une liste de substances qu'on ne sait pas décomposer, où figurent encore la lumière et le calorique.",s:"A. Lavoisier, Traité élémentaire de chimie (1789)"},
 'ch1-phlogiston':{k:'Expérience',t:'Phlogistique ou oxygène ?',c:"Les deux théories prédisent des variations de masse opposées lors de la calcination. La balance donne raison à Lavoisier.",s:"D'après Science History Institute et ACS"},
 'ch1-water':{k:'Expérience',t:"La composition de l'eau",c:"La synthèse et la décomposition de l'eau montrent qu'elle est un composé d'hydrogène et d'oxygène, en proportions fixes.",s:"Cavendish (1784), Lavoisier et Meusnier (1785)"},
 'ch1-frise':{k:'Frise',t:"De l'alchimie à Lavoisier",c:"Des quatre éléments à la chimie quantitative : l'essentiel de la révolution chimique se joue entre 1770 et 1790.",s:"D'après ACS et Science History Institute"},
 'ch2-dalton':{k:'Loi',t:'Les proportions multiples',c:"Les masses d'oxygène combinées à une même masse de carbone sont dans un rapport entier simple, ce que l'hypothèse atomique explique.",s:"J. Dalton, A New System of Chemical Philosophy (1808)"},
 'ch2-avogadro':{k:'Hypothèse',t:'Volumes et molécules',c:"Deux volumes d'hydrogène et un d'oxygène donnent deux volumes de vapeur : les gaz simples sont des molécules diatomiques.",s:"Gay-Lussac (1808), Avogadro (1811)"},
 'ch2-predict':{k:'Prédiction',t:'Les cases vides de Mendeleïev',c:"Les propriétés prédites pour l'éka-aluminium et l'éka-silicium correspondent à celles du gallium et du germanium découverts ensuite.",s:"Mendeleïev (1871) ; Purdue University, Science News"},
 'ch2-blocks':{k:'Structure',t:'Le tableau moderne',c:"Le tableau compte 118 éléments. Sa forme reflète le remplissage des sous-couches électroniques prévu par la mécanique quantique.",s:"IUPAC ; schéma de la plateforme"}
});
/* ---------- 1.3 La liaison chimique ---------- */
SC.scenes.ch3=(r,W,Hh)=>{let g='';const cx=880,cy=200;
  g+=`<ellipse class="pop" cx="${cx}" cy="${cy}" rx="150" ry="80" fill="var(--acc)" opacity=".18"/>`;
  [[-70,'#fff'],[70,'#fff']].forEach(([dx,c])=>{g+=`<circle cx="${cx+dx}" cy="${cy}" r="26" fill="${c}" opacity=".85"/>`;for(let k=1;k<4;k++)g+=`<circle class="dr" cx="${cx+dx}" cy="${cy}" r="${26+k*22}" fill="none" stroke="var(--acc)" stroke-width="1" opacity="${f1(.6-k*.15)}"/>`;});
  g+=`<circle class="pop" cx="${cx-8}" cy="${cy-6}" r="7" fill="var(--acc2)"/><circle class="pop" style="animation-delay:.2s" cx="${cx+8}" cy="${cy+6}" r="7" fill="var(--acc2)"/>`;return g;};

FIG['ch3-lewis']=n=>{
  const W=n?360:900,Hh=n?540:300;let g='';
  const dot=(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="var(--acc-ink)"/>`;
  const pair=(x,y,vert)=>vert?dot(x,y-5)+dot(x,y+5):dot(x-5,y)+dot(x+5,y);
  const sym=(x,y,s)=>T(x,y+8,s,'font-size="24" text-anchor="middle" font-weight="700" fill="var(--ink)" font-family="Georgia, serif"');
  const bond=(x1,x2,y,k)=>{let t='';for(let i=0;i<k;i++){const yy=y+(i-(k-1)/2)*7;t+=`<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="var(--ink)" stroke-width="2"/>`;}return t;};
  const M=[['H₂','2 électrons partagés',x=>sym(x-26,0,'H')+bond(x-14,x+14,0,1)+sym(x+26,0,'H')],
   ['H₂O','2 liaisons, 2 paires libres',x=>sym(x,0,'O')+bond(x-42,x-14,0,1)+sym(x-54,0,'H')+bond(x+14,x+42,0,1)+sym(x+54,0,'H')+pair(x,-20,false)+pair(x,20,false)],
   ['CO₂','2 liaisons doubles',x=>sym(x-56,0,'O')+bond(x-42,x-14,0,2)+sym(x,0,'C')+bond(x+14,x+42,0,2)+sym(x+56,0,'O')+pair(x-56,-20,false)+pair(x-56,20,false)+pair(x+56,-20,false)+pair(x+56,20,false)],
   ['N₂','1 liaison triple',x=>sym(x-26,0,'N')+bond(x-14,x+14,0,3)+sym(x+26,0,'N')+pair(x-46,0,true)+pair(x+46,0,true)]];
  M.forEach(([t,d,f],i)=>{const cx=n?(i%2)*180+90:110+i*225,cy=n?70+Math.floor(i/2)*150:90;g+=`<g transform="translate(0 ${cy})">${f(cx)}</g>`+T(cx,cy+50,t,'font-size="15" text-anchor="middle" font-weight="700" fill="var(--acc-ink)"')+T(cx,cy+68,esc(d),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');});
  const ty=n?370:210;g+=lab(n?0:20,ty,'Structures de Lewis (1916)');g+=small(n?0:20,ty+26,n?"Un trait = une paire d'électrons partagée.":"Un trait représente une paire d'électrons partagée ; les points, des paires non liantes. Chaque atome (sauf H) s'entoure de huit électrons.")+small(n?0:20,ty+46,n?"Les points : paires non liantes. Chaque":"Les liaisons doubles et triples sont plus courtes et plus fortes : 74 pm pour H–H, 110 pm pour N≡N, la liaison la plus solide de l'air.");
  if(n)g+=small(0,ty+66,"atome, sauf H, s'entoure de huit électrons.");
  return svg(W,Hh,"Structures de Lewis de H₂, H₂O, CO₂ et N₂",g);};

FIG['ch3-ionic']=n=>{
  const W=n?360:900,Hh=n?560:320;let g='';
  const ion=(x,y,r,col,t)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="var(--ink)"/>`+T(f1(x),f1(y+4),t,'font-size="11" text-anchor="middle" font-weight="700" fill="#111"');
  const ox=n?30:40,oy=n?50:60;g+=ion(ox+20,oy,18,'#B9A6FF','Na')+T(ox+60,oy+5,'+','font-size="20" fill="var(--ink)"')+ion(ox+100,oy,24,'#9BE3B0','Cl');
  g+=`<circle cx="${ox+38}" cy="${oy-14}" r="4" fill="var(--acc2)"/><path class="dr" d="M${ox+40} ${oy-18} Q ${ox+60} ${oy-50} ${ox+92} ${oy-26}" fill="none" stroke="var(--acc-ink)" stroke-width="1.6"/>`+arrow(ox+88,oy-30,ox+96,oy-24,'var(--acc-ink)',1.4)+T(ox+64,oy-46,'un électron passe','font-size="11" text-anchor="middle" fill="var(--acc-ink)"');
  g+=arrow(ox+140,oy,ox+180,oy,'var(--ink3)',1.6)+ion(ox+205,oy,13,'#B9A6FF','Na⁺')+ion(ox+250,oy,27,'#9BE3B0','Cl⁻');
  const lx=n?60:520,ly=n?150:60,c=n?40:44;for(let i=0;i<5;i++)for(let j=0;j<5;j++){const na=(i+j)%2===0;g+=`<g class="pop" style="animation-delay:${f1((i+j)*.04)}s">${ion(lx+i*c,ly+j*c,na?11:17,na?'#B9A6FF':'#9BE3B0','')}</g>`;}
  for(let i=0;i<5;i++){g+=`<line x1="${lx}" y1="${ly+i*c}" x2="${lx+4*c}" y2="${ly+i*c}" stroke="var(--ink3)" stroke-width=".6"/><line x1="${lx+i*c}" y1="${ly}" x2="${lx+i*c}" y2="${ly+4*c}" stroke="var(--ink3)" stroke-width=".6"/>`;}
  const tx=n?0:40,ty=n?ly+4*c+50:140;g+=lab(tx,ty,'La liaison ionique (Kossel, 1916)');
  const L=n?["Le sodium cède son électron externe au","chlore : les deux ions ont une couche","complète. Leur attraction électrique, sans","direction privilégiée, empile les ions en","un cristal cubique : le sel de cuisine."]:["Le sodium cède son électron externe au chlore : les deux ions","obtiennent une couche complète, comme les gaz nobles.","","Leur attraction électrostatique agit dans toutes les directions.","Les ions s'empilent en un réseau cubique alterné (à droite) :","il n'y a pas de « molécule » de sel, mais un cristal."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Transfert d'un électron du sodium au chlore et cristal de sel",g);};

FIG['ch3-h2']=n=>{
  const W=n?360:900,Hh=n?520:320;let g='';const ox=n?40:60,oy=n?20:30,gw=n?300:440,gh=n?220:240;
  const X=r=>ox+(r-30)/270*gw,Y=E=>oy+gh*.25-E/500*gh*.75;
  g+=`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy+gh}" stroke="var(--ink)"/><line x1="${ox}" y1="${Y(0)}" x2="${ox+gw}" y2="${Y(0)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
  const De=436,a=0.0194,re=74;let d='';for(let r=42;r<=300;r+=2){const E=De*(Math.pow(1-Math.exp(-a*(r-re)),2)-1);if(Y(E)<oy)continue;d+=(d?' L':'M')+f1(X(r))+' '+f1(Y(E));}
  g+=`<path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.6"/>`;
  g+=`<line x1="${X(74)}" y1="${Y(0)}" x2="${X(74)}" y2="${Y(-436)}" stroke="var(--acc2)" stroke-width="2"/>`+T(X(74)+8,Y(-218),'436 kJ/mol','font-size="12" fill="var(--ink)" font-weight="700"')+`<circle cx="${X(74)}" cy="${Y(-436)}" r="5" fill="var(--acc2)" stroke="var(--ink)"/>`+T(X(74),Y(-436)+20,'74 pm','font-size="11.5" text-anchor="middle" fill="var(--ink)"');
  g+=T(ox+gw,Y(0)-6,'atomes séparés','font-size="11" text-anchor="end" fill="var(--ink2)"')+T(ox+gw/2,oy+gh+18,'distance entre les noyaux (pm)','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+T(ox+8,oy+12,'énergie','font-size="11.5" fill="var(--ink2)"')+T(X(48),oy+30,'répulsion','font-size="11" fill="var(--ink2)"');
  const tx=n?0:560,ty=n?oy+gh+56:50;g+=lab(tx,ty,'La liaison, un creux d\'énergie');
  const L=n?["Deux atomes d'hydrogène qui s'approchent","voient leur énergie baisser jusqu'à un","minimum à 74 pm : c'est la liaison. Plus","près, les noyaux se repoussent. Heitler","et London (1927) montrent que ce creux","vient du partage quantique des électrons."]:["Quand deux atomes d'hydrogène s'approchent,","l'énergie baisse jusqu'à un minimum, à 74 pm :","c'est la longueur de la liaison. Plus près, les","noyaux se repoussent.","","Il faut fournir 436 kJ par mole pour séparer","les atomes. Heitler et London (1927) montrent","que ce creux vient du partage quantique des","électrons de spins opposés."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Courbe d'énergie de la molécule d'hydrogène en fonction de la distance entre noyaux",g);};

FIG['ch3-polar']=n=>{
  const W=n?360:900,Hh=n?540:310;let g='';
  const B=[['H–H',0,'covalente pure'],['C–H',.35,'peu polaire'],['O–H',1.24,'polaire'],['H–F',1.78,'très polaire'],['Na–Cl',2.23,'ionique']];
  const ox=n?10:40,w=n?340:820,y=n?60:70;let d=`<defs><linearGradient id="chpol${n?1:0}" x1="0" x2="1"><stop offset="0" stop-color="#9BE3B0"/><stop offset=".55" stop-color="#FFD36B"/><stop offset="1" stop-color="#FF9E8A"/></linearGradient></defs>`;
  g+=d+`<rect x="${ox}" y="${y}" width="${w}" height="16" rx="8" fill="url(#chpol${n?1:0})"/>`;
  B.forEach(([t,v,l],i)=>{const x=ox+v/2.6*w;const up=n?i%2===0:true;g+=`<line x1="${f1(x)}" y1="${y-6}" x2="${f1(x)}" y2="${y+22}" stroke="var(--ink)" stroke-width="1.4"/>`+T(f1(x),up?y-14:y+40,t,`font-size="${n?12:14}" text-anchor="${i===0?'start':(i===4?'end':'middle')}" font-weight="700" fill="var(--ink)"`)+T(f1(x),up?y+40-(n?0:0)+(n?0:0)+(up?0:16):y+56,(n?'':'Δχ = ')+String(v).replace('.',','),`font-size="11" text-anchor="${i===0?'start':(i===4?'end':'middle')}" fill="var(--ink2)"`);});
  g+=T(ox,y+(n?80:74),'partage égal','font-size="11.5" fill="var(--ink2)"')+T(ox+w,y+(n?80:74),'transfert d\'électron','font-size="11.5" text-anchor="end" fill="var(--ink2)"');
  const wx=n?100:180,wy=n?250:210,s=n?1:1.1;g+=`<g transform="translate(${wx} ${wy}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="34" fill="#FF6B6B" opacity=".35"/><circle cx="0" cy="0" r="22" fill="#FF6B6B" stroke="var(--ink)"/><text x="0" y="6" font-size="16" text-anchor="middle" fill="#fff" font-weight="700">O</text><circle cx="-34" cy="26" r="13" fill="#eee" stroke="var(--ink)"/><text x="-34" y="31" font-size="12" text-anchor="middle" fill="#111" font-weight="700">H</text><circle cx="34" cy="26" r="13" fill="#eee" stroke="var(--ink)"/><text x="34" y="31" font-size="12" text-anchor="middle" fill="#111" font-weight="700">H</text><text x="0" y="-40" font-size="15" text-anchor="middle" fill="var(--acc-ink)" font-weight="700">δ−</text><text x="-50" y="52" font-size="14" text-anchor="middle" fill="var(--acc-ink)" font-weight="700">δ+</text><text x="50" y="52" font-size="14" text-anchor="middle" fill="var(--acc-ink)" font-weight="700">δ+</text></g>`;
  const tx=n?0:330,ty=n?340:170;g+=lab(tx,ty,'Une molécule polaire : l\'eau');
  const L=n?["L'oxygène, très électronégatif, attire les","électrons : il porte une charge partielle","négative, les hydrogènes une charge","positive. Les molécules d'eau s'attirent","par liaisons hydrogène, d'où un point","d'ébullition très élevé pour sa taille."]:["L'oxygène, très électronégatif (3,44 contre 2,20 pour l'hydrogène),","attire les électrons des liaisons : il porte une charge partielle","négative, les hydrogènes une charge partielle positive.","Les molécules d'eau s'attirent par liaisons hydrogène : l'eau bout à","100 °C, alors que des molécules de taille voisine sont gazeuses."];
  L.forEach((t,i)=>g+=small(tx,ty+28+i*20,t));
  return svg(W,Hh,"De la liaison covalente à la liaison ionique selon la différence d'électronégativité, et la polarité de l'eau",g);};

/* ---------- 2.1 Énergie et spontanéité ---------- */
SC.scenes.ch4=(r,W,Hh)=>{let g='';const Y=t=>{const base=t<.3?150:t>.7?320:150+(t-.3)/.4*170;return base-130*Math.exp(-Math.pow((t-.5)/.1,2));};let d='';
  for(let i=0;i<=120;i++){const t=i/120;d+=(i?' L':'M')+f1(580+t*600)+' '+f1(Y(t));}
  g+=`<path class="dr" d="${d}" fill="none" stroke="#fff" stroke-width="2.6"/><circle class="pop" cx="640" cy="${f1(Y(.1)-14)}" r="13" fill="var(--acc)"/>`;
  for(let i=0;i<10;i++)g+=`<path class="pop" style="animation-delay:${f1(.3+i*.07)}s" d="M${f1(1040+r()*120)} ${f1(300-r()*20)} q 6 -18 0 -36" stroke="var(--acc2)" fill="none" stroke-width="1.6" opacity=".7"/>`;return g;};

FIG['ch4-profile']=n=>{
  const W=n?360:900,Hh=n?560:310;let g='';
  const prof=(ox,oy,w,h,e1,e2,ttl,lbl)=>{let s=T(ox,oy,esc(ttl),'font-size="13.5" font-weight="700" fill="var(--ink)"');const Y=e=>oy+20+h*(1-e);let d='';for(let i=0;i<=60;i++){const t=i/60;const base=e1+(e2-e1)*(t<.3?0:t>.7?1:(t-.3)/.4);const bump=.35*Math.exp(-Math.pow((t-.5)/.12,2));d+=(i?' L':'M')+f1(ox+t*w)+' '+f1(Y(base+bump));}
    s+=`<line x1="${ox}" y1="${oy+20}" x2="${ox}" y2="${oy+20+h}" stroke="var(--ink3)"/><path class="dr" d="${d}" fill="none" stroke="var(--acc-ink)" stroke-width="2.4"/>`;
    s+=T(ox+w*.12,Y(e1)-8,'réactifs','font-size="11" text-anchor="middle" fill="var(--ink2)"')+T(ox+w*.88,Y(e2)-8,'produits','font-size="11" text-anchor="middle" fill="var(--ink2)"');
    s+=`<line x1="${f1(ox+w*.95)}" y1="${f1(Y(e1))}" x2="${f1(ox+w*.95)}" y2="${f1(Y(e2))}" stroke="var(--acc2)" stroke-width="2"/>`+T(f1(ox+w*.97),f1((Y(e1)+Y(e2))/2+4),esc(lbl),'font-size="11.5" fill="var(--ink)" font-weight="700"');
    s+=T(ox+w*.5,Y(Math.max(e1,e2)+.36)-6,"barrière d'activation",'font-size="10.5" text-anchor="middle" fill="var(--ink3)"');return s;};
  if(n){g+=prof(10,20,240,150,.55,.1,'Exothermique (combustion)','ΔH < 0')+prof(10,230,240,150,.15,.5,'Endothermique (glace qui fond)','ΔH > 0');g+=small(0,440,"La chaleur échangée est la différence")+small(0,458,"entre réactifs et produits. La bosse")+small(0,476,"centrale règle la vitesse (chapitre 2.2).");}
  else{g+=prof(20,30,330,170,.55,.1,'Réaction exothermique (combustion)','ΔH < 0')+prof(450,30,330,170,.15,.5,'Réaction endothermique (fusion de la glace)','ΔH > 0');
    g+=small(20,262,"ΔH est la différence d'énergie entre réactifs et produits. La barrière d'activation ne change pas ce bilan : elle règle la vitesse")+small(20,282,"de la réaction (chapitre 2.2). Une réaction endothermique peut être spontanée si l'entropie augmente assez.");}
  return svg(W,Hh,"Profils d'énergie d'une réaction exothermique et d'une réaction endothermique",g);};

FIG['ch4-hess']=n=>{
  const W=n?360:900,Hh=n?440:300;let g='';
  const lv=(x,y,w,t,col)=>`<line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="${col||'var(--ink)'}" stroke-width="3"/>`+T(x+w+8,y+4,esc(t),'font-size="13" fill="var(--ink)" font-weight="700"');
  const ox=n?20:60,Y=e=>(n?40:40)+(-e)/400*(n?260:200);
  g+=lv(ox,Y(0),n?90:120,'C + O₂')+lv(ox+(n?120:200),Y(-110.5),n?70:110,'CO + ½ O₂')+lv(ox,Y(-393.5),n?90:120,'CO₂');
  g+=arrow(ox+20,Y(0)+4,ox+20,Y(-393.5)-4,'var(--acc-ink)',2.2)+T(ox+28,Y(-200),'− 393,5 kJ','font-size="12.5" fill="var(--acc-ink)" font-weight="700"');
  const bx=ox+(n?150:250);g+=arrow(bx,Y(0)+4,bx,Y(-110.5)-4,'var(--ink3)',1.8)+T(bx+8,Y(-55),'− 110,5','font-size="12" fill="var(--ink2)"')+arrow(bx,Y(-110.5)+4,bx-(n?40:60),Y(-393.5)-4,'var(--ink3)',1.8)+T(bx+4,Y(-260),'− 283,0','font-size="12" fill="var(--ink2)"');
  const tx=n?0:520,ty=n?Y(-393.5)+40:50;g+=lab(tx,ty,'La loi de Hess (1840)');
  const L=n?["Brûler le carbone en une étape ou en","deux (par le monoxyde) libère la même","chaleur : − 110,5 − 283,0 = − 393,5 kJ.","On peut ainsi calculer des chaleurs","impossibles à mesurer directement."]:["Brûler du carbone directement en CO₂, ou en deux","étapes en passant par le monoxyde CO, libère","exactement la même chaleur :","− 110,5 − 283,0 = − 393,5 kJ par mole.","","La première étape seule est impossible à mesurer","proprement (on obtient un mélange) : la loi de Hess","permet de la calculer par différence."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Cycle de Hess pour la combustion du carbone",g);};

FIG['ch4-micro']=n=>{
  const W=n?360:900,Hh=n?520:300;let g='';
  const boxes=(ox,oy,N,lab2,sub)=>{const bw=n?150:170,bh=n?110:130;let s=`<rect x="${ox}" y="${oy}" width="${bw*2+6}" height="${bh}" rx="6" fill="var(--card)" stroke="var(--ink)"/><line x1="${ox+bw+3}" y1="${oy}" x2="${ox+bw+3}" y2="${oy+bh}" stroke="var(--ink)" stroke-width="2" ${N==='all'?'stroke-dasharray="6 6"':''}/>`;
    const r=R(H('m'+N+ox));for(let i=0;i<14;i++){const left=N==='left'||i%2===0;const x=ox+(left?8+r()*(bw-16):bw+11+r()*(bw-16)),y=oy+8+r()*(bh-16);s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="var(--acc)" stroke="var(--ink)" stroke-width=".8"/>`;}
    s+=T(ox,oy+bh+20,esc(lab2),'font-size="13" font-weight="700" fill="var(--ink)"')+T(ox,oy+bh+38,esc(sub),'font-size="11.5" fill="var(--ink2)"');return s;};
  if(n){g+=boxes(20,20,'left','Toutes à gauche','1 configuration sur 2¹⁴ = 16 384')+boxes(20,220,'all','Réparties des deux côtés','des milliers de configurations');g+=small(0,440,"Le gaz se répand parce que les états")+small(0,458,"répartis sont incomparablement plus")+small(0,476,"nombreux : S = k ln W augmente.");}
  else{g+=boxes(20,30,'left','Toutes les molécules à gauche','une seule configuration parmi 2¹⁴ = 16 384')+boxes(400,30,'all','Réparties des deux côtés','3 432 configurations pour un partage 7-7');
    g+=arrow(370,95,395,95,'var(--acc-ink)',2);g+=small(20,250,"Avec 14 molécules, le partage 7-7 est 3 432 fois plus probable que « toutes à gauche ». Avec 10²³ molécules, le retour vers")+small(20,270,"un seul côté est si improbable qu'il n'est jamais observé : S = k ln W augmente, et le processus est irréversible en pratique.");}
  return svg(W,Hh,"L'entropie comme nombre de configurations : un gaz qui se répand",g);};

FIG['ch4-quadrant']=n=>{
  const W=n?360:900,Hh=n?440:400;let g='';const ox=n?40:60,oy=n?30:30,s=n?140:175;
  const Q=[['ΔH < 0, ΔS > 0','toujours spontanée','combustion',0,0,.45],['ΔH > 0, ΔS > 0','spontanée à haute T','fusion de la glace',1,0,.25],['ΔH < 0, ΔS < 0','spontanée à basse T','synthèse de l\'ammoniac',0,1,.25],['ΔH > 0, ΔS < 0','jamais spontanée','glucose sans lumière',1,1,.08]];
  Q.forEach(([a,b,c,i,j,op])=>{const x=ox+i*s,y=oy+j*s;g+=`<rect class="pop" x="${x}" y="${y}" width="${s-4}" height="${s-4}" rx="8" fill="var(--acc)" fill-opacity="${op}" stroke="var(--ink3)"/>`+T(x+10,y+24,a,`font-size="${n?11:13}" font-weight="700" fill="var(--ink)"`)+T(x+10,y+(n?46:52),esc(b),`font-size="${n?11:13}" fill="var(--acc-ink)" font-weight="700"`)+T(x+10,y+(n?66:78),esc(c),`font-size="${n?10.5:12}" fill="var(--ink2)"`);});
  g+=T(ox+s,oy+2*s+20,'enthalpie : exothermique ← → endothermique','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  if(!n){g+=lab(560,60,'ΔG = ΔH − T ΔS');["Le signe de ΔG décide de la spontanéité.","Quand ΔH et ΔS sont de même signe,","la température tranche : la glace fond","au-dessus de 0 °C, l'ammoniac se forme","plus favorablement à basse température.","","Dans le dernier cas, il faut un apport","d'énergie extérieur : la lumière pour","la photosynthèse, l'électricité pour","l'électrolyse de l'eau."].forEach((t,i)=>{if(t)g+=small(560,88+i*20,t);});}
  else g+=small(0,oy+2*s+44,"ΔG = ΔH − TΔS : la température tranche")+small(0,oy+2*s+62,"quand ΔH et ΔS ont le même signe.");
  return svg(W,Hh,"Les quatre cas de spontanéité selon les signes de ΔH et ΔS",g);};

Object.assign(META,{
 'ch3-lewis':{k:'Représentation',t:'Les structures de Lewis',c:"Traits pour les paires partagées, points pour les paires libres : une écriture simple qui prévoit liaisons simples, doubles et triples.",s:"G. N. Lewis, The Atom and the Molecule (1916)"},
 'ch3-ionic':{k:'Liaison ionique',t:'Du transfert au cristal',c:"Le sodium cède un électron au chlore ; les ions s'attirent dans toutes les directions et s'empilent en cristal cubique.",s:"W. Kossel (1916)"},
 'ch3-h2':{k:'Mécanique quantique',t:"Le creux d'énergie de H₂",c:"L'énergie de deux atomes d'hydrogène passe par un minimum à 74 pm : la liaison est un état de plus basse énergie, d'origine quantique.",s:"Heitler et London (1927) ; valeurs expérimentales"},
 'ch3-polar':{k:'Électronégativité',t:'Du partage au transfert',c:"Selon la différence d'électronégativité, une liaison va du partage égal au transfert d'électron. L'eau est une molécule polaire.",s:"Échelle de Pauling"},
 'ch4-profile':{k:'Énergie',t:'Exothermique et endothermique',c:"Une réaction libère ou absorbe de la chaleur selon l'énergie des produits par rapport aux réactifs ; la barrière d'activation règle la vitesse.",s:"Schéma de la plateforme"},
 'ch4-hess':{k:'Loi',t:'Le cycle de Hess',c:"La chaleur d'une réaction ne dépend pas du chemin : on peut calculer celle d'une étape impossible à isoler.",s:"G. Hess (1840) ; enthalpies standard"},
 'ch4-micro':{k:'Entropie',t:'Compter les configurations',c:"Un gaz se répand parce que les configurations réparties sont bien plus nombreuses : c'est le sens de S = k ln W.",s:"L. Boltzmann (1877)"},
 'ch4-quadrant':{k:'Gibbs',t:'Quatre cas de spontanéité',c:"Selon les signes de ΔH et ΔS, une réaction est toujours, jamais, ou seulement à certaines températures spontanée.",s:"J. W. Gibbs (1876)"}
});

/* ---------- 2.2 Vitesse et catalyse ---------- */
SC.scenes.ch5=(r,W,Hh)=>{let g='';const Y=(t,h)=>{const base=t<.3?260:t>.7?320:260+(t-.3)/.4*60;return base-h*Math.exp(-Math.pow((t-.5)/.11,2));};
  [[190,'#fff',2.4],[90,'var(--acc)',2.8]].forEach(([h,c,w],k)=>{let d='';for(let i=0;i<=120;i++){const t=i/120;d+=(i?' L':'M')+f1(580+t*600)+' '+f1(Y(t,h));}g+=`<path class="dr" style="animation-delay:${k*.3}s" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${k?'':'stroke-dasharray="6 5"'} opacity="${k?1:.6}"/>`;});
  g+=`<circle class="pop" cx="${f1(580+.5*600)}" cy="${f1(Y(.5,90)-14)}" r="11" fill="var(--acc2)"/>`;return g;};

FIG['ch5-maxwell']=n=>{
  const W=n?360:900,Hh=n?520:320;let g='';const ox=n?30:40,oy=20,gw=n?310:480,gh=n?220:240,X=e=>ox+e/10*gw;
  const mb=(e,T)=>Math.sqrt(e)*Math.exp(-e/T)/Math.pow(T,1.5);const ymax=mb(0.5*1,1)*1.15,Y=v=>oy+gh-v/ymax*gh;
  const Ea=5;[[1,'var(--ink3)','25 °C'],[1.35,'var(--acc-ink)','+ chaud']].forEach(([Tk,c,l],k)=>{let d='',a=`M${X(Ea)} ${oy+gh}`;for(let e=0;e<=10;e+=.05){d+=(e?' L':'M')+f1(X(e))+' '+f1(Y(mb(e,Tk)));if(e>=Ea)a+=` L${f1(X(e))} ${f1(Y(mb(e,Tk)))}`;}a+=` L${X(10)} ${oy+gh}Z`;g+=`<path d="${a}" fill="${c}" opacity="${k?.35:.2}"/><path class="dr" d="${d}" fill="none" stroke="${c}" stroke-width="2.2"/>`;g+=T(f1(X(Tk*.5)+(k?40:-6)),f1(Y(mb(Tk*.5,Tk))-8),l,`font-size="12" fill="${c}" font-weight="700" text-anchor="middle"`);});
  g+=`<line x1="${X(Ea)}" y1="${oy}" x2="${X(Ea)}" y2="${oy+gh}" stroke="var(--acc2)" stroke-width="2"/>`+T(X(Ea)+6,oy+14,'Eₐ','font-size="13" fill="var(--ink)" font-weight="700"')+`<line x1="${ox}" y1="${oy+gh}" x2="${ox+gw}" y2="${oy+gh}" stroke="var(--ink)"/>`+T(ox+gw/2,oy+gh+18,'énergie des molécules','font-size="11.5" text-anchor="middle" fill="var(--ink2)"')+T(ox+gw*.64,oy+8,'nombre de molécules','font-size="11" fill="var(--ink2)"');
  const tx=n?0:570,ty=n?oy+gh+50:50;g+=lab(tx,ty,'Pourquoi la chaleur accélère');
  const L=n?["Seules les molécules qui dépassent","l'énergie d'activation (à droite du trait)","peuvent réagir. En chauffant, la courbe","s'étale et cette fraction augmente","beaucoup : c'est l'effet exponentiel","décrit par Arrhenius (1889)."]:["Seules les molécules dont l'énergie dépasse","l'énergie d'activation Eₐ (à droite du trait)","peuvent réagir.","","Quand on chauffe, la distribution s'étale vers","les hautes énergies : la fraction qui dépasse Eₐ","augmente bien plus que la température.","C'est l'effet exponentiel de l'équation","d'Arrhenius (1889)."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Distribution des énergies moléculaires à deux températures et fraction au-dessus de l'énergie d'activation",g);};

FIG['ch5-catalyst']=n=>{
  const W=n?360:900,Hh=n?500:300;let g='';const ox=n?20:40,oy=30,w=n?320:480,h=n?200:210,Y=e=>oy+h*(1-e);
  const pr=(peak,c,dash)=>{let d='';for(let i=0;i<=80;i++){const t=i/80;const base=.3+(t<.25?0:t>.75?-.18:-(t-.25)/.5*.18);const b=peak*Math.exp(-Math.pow((t-.5)/.12,2));d+=(i?' L':'M')+f1(ox+t*w)+' '+f1(Y(base+b));}return `<path class="dr" d="${d}" fill="none" stroke="${c}" stroke-width="2.4" ${dash?'stroke-dasharray="6 5"':''}/>`;};
  g+=pr(.62,'var(--ink3)',true)+pr(.3,'var(--acc-ink)',false);
  g+=T(ox+w*.5,Y(.92)-6,'sans catalyseur','font-size="12" text-anchor="middle" fill="var(--ink2)"')+T(ox+w*.7,Y(.45),'avec catalyseur','font-size="12" text-anchor="start" fill="var(--acc-ink)" font-weight="700"');
  g+=T(ox+w*.08,Y(.3)-8,'réactifs','font-size="11.5" fill="var(--ink2)"')+T(ox+w*.92,Y(.12)-8,'produits','font-size="11.5" text-anchor="end" fill="var(--ink2)"');
  g+=`<line x1="${ox+w*.2}" y1="${Y(.3)}" x2="${ox+w*.2}" y2="${Y(.88)}" stroke="var(--ink3)" stroke-dasharray="2 3"/>`;
  const tx=n?0:560,ty=n?oy+h+50:50;g+=lab(tx,ty,'Un autre chemin, un col plus bas');
  const L=n?["Le catalyseur ne change ni le départ ni","l'arrivée : l'équilibre reste le même. Il","ouvre un chemin dont la barrière est","plus basse, franchie par beaucoup plus","de molécules. Il ressort intact."]:["Le catalyseur ne change ni les réactifs ni les","produits, donc ni la chaleur de réaction ni","l'équilibre final.","","Il ouvre un chemin dont la barrière est plus","basse, que beaucoup plus de molécules peuvent","franchir. Il accélère l'aller comme le retour,","et ressort intact (Ostwald)."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Profil d'énergie d'une réaction avec et sans catalyseur",g);};

FIG['ch5-haber']=n=>{
  const W=n?360:900,Hh=n?560:330;let g='';
  const bx=(x,y,w,h,t,s,col)=>`<rect class="pop" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col||'var(--card)'}" stroke="var(--ink)"/>`+T(x+w/2,y+h/2-(s?4:-4),esc(t),`font-size="13" text-anchor="middle" font-weight="700" fill="${col?'#13240A':'var(--ink)'}"`)+(s?T(x+w/2,y+h/2+14,esc(s),`font-size="11" text-anchor="middle" fill="${col?'#13240A':'var(--ink2)'}"`):'');
  if(n){g+=bx(10,20,150,50,'Air → N₂','78 % de l\'air')+bx(200,20,150,50,'Méthane → H₂','vaporeformage')+arrow(85,74,150,120,'var(--ink3)',1.6)+arrow(275,74,210,120,'var(--ink3)',1.6);
    g+=bx(60,124,240,80,'Réacteur','fer catalyseur · 400-500 °C · 150-300 bar','var(--acc)');g+=arrow(180,208,180,240,'var(--ink3)',1.6)+bx(60,244,240,50,'Refroidissement','l\'ammoniac se condense');g+=arrow(180,298,180,330,'var(--acc-ink)',2)+bx(60,334,240,50,'NH₃ → engrais','~ 180 Mt d\'ammoniac par an','var(--acc2)');
    g+=small(0,420,"Les gaz qui n'ont pas réagi sont recyclés")+small(0,438,"(environ 15 % de conversion par passage).")+small(0,462,"Le procédé consomme 1 à 2 % de l'énergie")+small(0,480,"mondiale et émet beaucoup de CO₂, par")+small(0,498,"l'hydrogène tiré du gaz naturel.");}
  else{g+=bx(20,40,170,56,'Air → N₂','78 % de l\'air')+bx(20,200,170,56,'Méthane → H₂','vaporeformage')+arrow(194,68,270,120,'var(--ink3)',1.6)+arrow(194,228,270,170,'var(--ink3)',1.6);
    g+=bx(274,100,230,90,'Réacteur','fer · 400-500 °C · 150-300 bar','var(--acc)')+arrow(508,145,560,145,'var(--ink3)',1.6)+bx(564,115,150,60,'Refroidissement','NH₃ se condense')+arrow(718,145,760,145,'var(--acc-ink)',2)+bx(764,115,120,60,'Engrais','NH₃, nitrates','var(--acc2)');
    g+=`<path d="M640 180 Q 640 240 390 240 L 390 196" fill="none" stroke="var(--ink3)" stroke-dasharray="5 4" stroke-width="1.6"/>`+arrow(390,206,390,194,'var(--ink3)',1.4)+T(520,256,'gaz non transformés recyclés','font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
    g+=small(20,288,"Haute pression : favorise NH₃ (moins de molécules de gaz). Température élevée : compromis entre vitesse et rendement.")+small(20,308,"Le procédé consomme 1 à 2 % de l'énergie mondiale.");}
  return svg(W,Hh,"Schéma du procédé Haber-Bosch de synthèse de l'ammoniac",g);};

FIG['ch5-enzymes']=n=>{
  const D=[['OMP décarboxylase','78 millions d\'années',16.3],['Nucléase staphylococcique','130 000 ans',12.7],['Carboxypeptidase A','7,3 ans',8.4],['Triose phosphate isomérase','1,9 jour',5.2],['Anhydrase carbonique','5 secondes',0.7]];
  const W=n?360:900,Hh=n?520:320;let g='';const ox=n?0:20,bw=n?330:420,lx=n?0:20;
  g+=T(lx,20,'Demi-vie de la réaction sans enzyme, dans l\'eau à 25 °C','font-size="12.5" fill="var(--ink2)"');
  D.forEach(([t,v,lg],i)=>{const y=(n?44:44)+i*(n?62:46);const w=lg/17*bw;g+=T(lx,y+12,esc(t),'font-size="12.5" font-weight="700" fill="var(--ink)"')+`<rect class="pop" style="animation-delay:${f1(i*.08)}s" x="${n?0:220}" y="${y+(n?18:0)}" width="${f1(Math.max(4,w))}" height="16" rx="3" fill="var(--acc)" opacity=".7"/>`+T((n?0:220)+Math.max(4,w)+8,y+(n?31:13),esc(v),'font-size="12" fill="var(--ink)"');});
  const tx=n?0:20,ty=n?380:280;g+=small(tx,ty,n?"Échelle logarithmique. Avec l'enzyme, toutes":"Échelle logarithmique des demi-vies sans catalyseur. Avec leur enzyme, ces réactions se font toutes en quelques millisecondes :")+small(tx,ty+18,n?"se font en quelques millisecondes : jusqu'à":"l'accélération atteint 10¹⁷ pour la première (Radzicka et Wolfenden, 1995).");
  if(n)g+=small(tx,ty+36,"10¹⁷ fois plus vite (Wolfenden, 1995).");
  return svg(W,Hh,"Demi-vies de réactions biologiques sans enzyme",g);};

/* ---------- 2.3 Acides, bases et électrons ---------- */
SC.scenes.ch6=(r,W,Hh)=>{let g='';for(let i=0;i<15;i++){const x=620+i*36,hue=i/14;g+=`<rect class="pop" style="animation-delay:${f1(i*.04)}s" x="${x}" y="110" width="32" height="180" rx="6" fill="hsl(${Math.round(0+hue*280)} 70% 58%)" opacity=".75"/>`;}
  g+=T(636,320,'0','font-size="16" fill="#fff" text-anchor="middle"')+T(870,320,'7','font-size="16" fill="#fff" text-anchor="middle"')+T(1124,320,'14','font-size="16" fill="#fff" text-anchor="middle"');return g;};

FIG['ch6-scale']=n=>{
  const S=[[1.5,'suc gastrique'],[2.2,'citron'],[2.9,'vinaigre'],[4.5,'tomate'],[5,'café'],[7,'eau pure'],[7.4,'sang'],[8.1,'eau de mer'],[8.3,'bicarbonate'],[10,'savon'],[11.6,'ammoniaque'],[12.5,'eau de Javel']];
  const W=n?360:900,Hh=n?600:330;let g='';
  if(n){const x0=30,y0=20,h=540;for(let p=0;p<14;p++)g+=`<rect x="${x0}" y="${f1(y0+p/14*h)}" width="30" height="${f1(h/14+.5)}" fill="hsl(${Math.round(p/13*280)} 70% 58%)"/>`;
    for(let p=0;p<=14;p+=1)g+=T(x0-6,f1(y0+p/14*h+4),String(p),'font-size="10.5" text-anchor="end" fill="var(--ink2)"');
    let last=-99;S.forEach(([v,t],i)=>{const y=y0+v/14*h,ly=Math.max(y,last+15);last=ly;g+=`<path d="M${x0+30} ${f1(y)} L${x0+42} ${f1(y)} L${x0+48} ${f1(ly)}" fill="none" stroke="var(--ink)"/>`+T(x0+54,f1(ly+4),esc(t)+' · '+String(v).replace('.',','),'font-size="12" fill="var(--ink)"');});
    return svg(W,Hh,"L'échelle de pH et des exemples courants",g);}
  const x0=40,y0=120,w=820;for(let p=0;p<14;p++)g+=`<rect x="${f1(x0+p/14*w)}" y="${y0}" width="${f1(w/14+.5)}" height="34" fill="hsl(${Math.round(p/13*280)} 70% 58%)"/>`;
  for(let p=0;p<=14;p++)g+=T(f1(x0+p/14*w),y0+52,String(p),'font-size="11.5" text-anchor="middle" fill="var(--ink2)"');
  S.forEach(([v,t],i)=>{const x=x0+v/14*w,up=i%2===0;const y=up?y0-12-(i%4===0?28:0):y0+70+(i%4===1?26:0);g+=`<line x1="${f1(x)}" y1="${up?y0:y0+36}" x2="${f1(x)}" y2="${up?y+4:y-14}" stroke="var(--ink3)"/>`+T(f1(x),y,esc(t),'font-size="11.5" text-anchor="middle" fill="var(--ink)" font-weight="700"');});
  g+=T(x0,y0+150,'acide','font-size="13" fill="var(--ink)" font-weight="700"')+T(x0+w/2,y0+150,'neutre','font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700"')+T(x0+w,y0+150,'basique','font-size="13" text-anchor="end" fill="var(--ink)" font-weight="700"');
  g+=small(x0,y0+176,"Chaque unité de pH correspond à un facteur dix dans la concentration en ions hydrogène :")+small(x0,y0+196,"le citron (pH 2) en contient 100 000 fois plus que l'eau pure (pH 7).");
  return svg(W,Hh,"L'échelle de pH et des exemples courants",g);};

FIG['ch6-proton']=n=>{
  const W=n?360:900,Hh=n?520:330;let g='';const s=n?13:15;
  const mol=(x,y,parts)=>parts.map(([dx,dy,el,r])=>atom(x+dx*s,y+dy*s,r*s,el==='H'?'#F2F2F2':(el==='O'?'#FF6B6B':(el==='N'?'#6FA8FF':'#9BE3B0')),el==='Cl'?'Cl':el,el==='H'?'#111':'#fff')).join('');
  const HCl=[[0,0,'Cl',1],[1.4,0,'H',.6]],H2O=[[0,0,'O',.9],[-.9,.7,'H',.55],[.9,.7,'H',.55]],H3O=[[0,0,'O',.9],[-.9,.7,'H',.55],[.9,.7,'H',.55],[0,-1.2,'H',.55]],Cl=[[0,0,'Cl',1.1]];
  const row=(y,a,b,c,d,la,lb,lc,ld)=>{const xs=n?[40,130,230,320]:[90,250,500,680];let t=mol(xs[0],y,a)+T(xs[0]+(n?30:50),y+4,'+','font-size="18" fill="var(--ink)"')+mol(xs[1],y,b)+arrow(xs[1]+(n?26:60),y,xs[2]-(n?30:60),y,'var(--acc-ink)',2)+mol(xs[2],y,c)+T(xs[2]+(n?30:50),y+4,'+','font-size="18" fill="var(--ink)"')+mol(xs[3],y,d);
    [[la,0],[lb,1],[lc,2],[ld,3]].forEach(([l,i])=>t+=T(xs[i],y+(n?36:42),esc(l),`font-size="${n?10:11.5}" text-anchor="middle" fill="var(--ink2)"`));return t;};
  g+=T(n?0:40,28,'Un acide cède un proton à l\'eau','font-size="13.5" font-weight="700" fill="var(--ink)"');
  g+=row(n?80:90,HCl,H2O,H3O,Cl,'HCl, acide','H₂O, base','H₃O⁺','Cl⁻');
  const NH3=[[0,0,'N',.95],[-.9,.7,'H',.55],[.9,.7,'H',.55],[0,-1.2,'H',.55]],NH4=[[0,0,'N',.95],[-.9,.7,'H',.55],[.9,.7,'H',.55],[0,-1.2,'H',.55],[1.1,-.6,'H',.55]],OH=[[0,0,'O',.9],[.9,.7,'H',.55]];
  const y2=n?220:230;g+=T(n?0:40,y2-62,'Une base accepte un proton de l\'eau','font-size="13.5" font-weight="700" fill="var(--ink)"');
  g+=row(y2,NH3,H2O,NH4,OH,'NH₃, base','H₂O, acide','NH₄⁺','OH⁻');
  const ty=n?310:300;g+=small(n?0:40,ty,n?"L'eau joue tour à tour les deux rôles.":"L'eau joue tour à tour le rôle de base et d'acide. Chaque acide a sa base conjuguée (HCl / Cl⁻, NH₄⁺ / NH₃) : Brønsted et Lowry, 1923.");
  if(n)g+=small(0,ty+20,"Chaque acide a sa base conjuguée :")+small(0,ty+40,"HCl / Cl⁻, NH₄⁺ / NH₃ (Brønsted et Lowry).");
  return svg(W,Hh,"Transferts de proton selon Brønsted et Lowry : l'acide chlorhydrique et l'ammoniac dans l'eau",g);};

FIG['ch6-pile']=n=>{
  const W=n?360:900,Hh=n?580:370;let g='';const ox=n?20:40,oy=n?110:110,bw=n?120:150,bh=n?130:150,gap=n?80:140;
  const beaker=(x,col,metal,ion)=>`<path d="M${x} ${oy} L${x} ${oy+bh} L${x+bw} ${oy+bh} L${x+bw} ${oy}" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${x+2}" y="${oy+30}" width="${bw-4}" height="${bh-32}" fill="${col}" opacity=".35"/><rect x="${x+bw/2-12}" y="${oy-30}" width="24" height="${bh-10}" fill="${metal==='Zn'?'#B9C2CC':'#D9915A'}" stroke="var(--ink)"/>`+T(x+bw/2,oy-38,metal,'font-size="14" text-anchor="middle" font-weight="700" fill="var(--ink)"')+T(x+bw/2,oy+bh-12,ion,'font-size="12" text-anchor="middle" fill="var(--ink)"');
  const x1=ox,x2=ox+bw+gap;g+=beaker(x1,'#C9D3DD','Zn','Zn²⁺')+beaker(x2,'#6FA8FF','Cu','Cu²⁺');
  g+=`<path d="M${x1+bw-20} ${oy+50} L${x1+bw-20} ${oy+10} L${x2+20} ${oy+10} L${x2+20} ${oy+50}" fill="none" stroke="var(--ink3)" stroke-width="10" stroke-linejoin="round" opacity=".5"/>`+T((x1+bw+x2)/2,oy+4,'pont salin','font-size="11" text-anchor="middle" fill="var(--ink2)"');
  const wy=oy-70;g+=`<path d="M${x1+bw/2} ${oy-30} L${x1+bw/2} ${wy} L${x2+bw/2} ${wy} L${x2+bw/2} ${oy-30}" fill="none" stroke="var(--ink)" stroke-width="1.6"/><circle cx="${(x1+x2+bw)/2}" cy="${wy}" r="16" fill="var(--card)" stroke="var(--ink)"/>`+T((x1+x2+bw)/2,wy+5,'1,1 V','font-size="10.5" text-anchor="middle" fill="var(--ink)" font-weight="700"');
  g+=arrow(x1+bw/2+30,wy-10,x1+bw/2+80,wy-10,'var(--acc-ink)',1.8)+T(x1+bw/2+55,wy-18,'électrons','font-size="11" text-anchor="middle" fill="var(--acc-ink)"');
  g+=T(x1+bw/2,oy+bh+22,'oxydation','font-size="12.5" text-anchor="middle" font-weight="700" fill="var(--acc-ink)"')+T(x1+bw/2,oy+bh+40,'Zn → Zn²⁺ + 2 e⁻','font-size="11.5" text-anchor="middle" fill="var(--ink)"')+T(x2+bw/2,oy+bh+22,'réduction','font-size="12.5" text-anchor="middle" font-weight="700" fill="var(--acc-ink)"')+T(x2+bw/2,oy+bh+40,'Cu²⁺ + 2 e⁻ → Cu','font-size="11.5" text-anchor="middle" fill="var(--ink)"');
  const tx=n?0:540,ty=n?oy+bh+80:50;g+=lab(tx,ty,'La pile Daniell (1836)');
  const L=n?["Le zinc cède des électrons, les ions","cuivre en captent. Séparées, les deux","réactions forcent les électrons à passer","dans le fil : un courant d'environ 1,1 V.","Le pont salin ferme le circuit."]:["Le zinc cède ses électrons, les ions cuivre en","captent. Si l'on mettait le zinc directement","dans la solution de cuivre, l'échange se ferait","sur place, en chaleur.","","Séparées dans deux récipients, les deux moitiés","forcent les électrons à passer dans le fil :","environ 1,1 volt. Le pont salin laisse passer","les ions et ferme le circuit."];
  L.forEach((t,i)=>{if(t)g+=small(tx,ty+28+i*20,t);});
  return svg(W,Hh,"Pile Daniell zinc-cuivre : oxydation, réduction et circulation des électrons",g);};

FIG['ch6-redox']=n=>{
  const R2=[['Rouille','4 Fe + 3 O₂ → 2 Fe₂O₃','le fer cède des électrons à l\'oxygène'],['Respiration','glucose + 6 O₂ → 6 CO₂ + 6 H₂O','oxydation lente, en une trentaine d\'étapes'],['Photosynthèse','6 CO₂ + 6 H₂O → glucose + 6 O₂','la lumière force la réaction inverse'],['Batterie lithium-ion','Li⁺ + e⁻ ⇄ Li dans le graphite','les ions vont et viennent entre les électrodes']];
  const W=n?360:900,Hh=n?560:300;let g='';
  R2.forEach(([t,e,d],i)=>{const c=n?0:i%2,r=n?i:Math.floor(i/2),x=c*450,y=10+r*(n?132:130),w=n?W:430,h=n?118:116;
    g+=`<rect class="pop" style="animation-delay:${f1(i*.1)}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--card)" stroke="var(--line)"/><rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${i===2?'var(--acc2)':'var(--acc)'}"/>`+T(x+18,y+28,esc(t),'font-size="14.5" font-weight="700" fill="var(--ink)"')+T(x+18,y+56,esc(e),`font-size="${n?12.5:13.5}" fill="var(--acc-ink)" font-weight="700"`)+T(x+18,y+84,esc(d),'font-size="12" fill="var(--ink2)"');});
  return svg(W,Hh,"Quatre réactions d'oxydoréduction : rouille, respiration, photosynthèse et batterie",g);};

Object.assign(META,{
 'ch5-maxwell':{k:'Cinétique',t:"L'énergie des molécules",c:"Seules les molécules qui dépassent l'énergie d'activation réagissent ; en chauffant, leur proportion augmente fortement.",s:"Maxwell-Boltzmann ; S. Arrhenius (1889)"},
 'ch5-catalyst':{k:'Catalyse',t:'Un col plus bas',c:"Un catalyseur ouvre un chemin de plus faible énergie d'activation, sans modifier l'équilibre final.",s:"W. Ostwald ; schéma de la plateforme"},
 'ch5-haber':{k:'Procédé',t:'Le procédé Haber-Bosch',c:"Azote de l'air et hydrogène se combinent sur un catalyseur au fer, sous haute pression : la base des engrais azotés.",s:"Science History Institute ; données industrielles usuelles"},
 'ch5-enzymes':{k:'Enzymes',t:'Des réactions lentes, rendues rapides',c:"Sans enzyme, certaines réactions du vivant prendraient des millions d'années ; avec elle, quelques millisecondes.",s:"Radzicka et Wolfenden, Science (1995)"},
 'ch6-scale':{k:'Mesure',t:"L'échelle de pH",c:"Du suc gastrique à l'eau de Javel, le pH couvre de nombreux ordres de grandeur d'acidité ; chaque unité est un facteur dix.",s:"S. Sørensen (1909) ; valeurs usuelles"},
 'ch6-proton':{k:'Brønsted-Lowry',t:'Le transfert de proton',c:"Un acide cède un proton, une base l'accepte ; l'eau peut jouer les deux rôles.",s:"Brønsted et Lowry (1923)"},
 'ch6-pile':{k:'Électrochimie',t:'La pile Daniell',c:"En séparant oxydation du zinc et réduction du cuivre, on force les électrons à circuler dans un fil.",s:"J. F. Daniell (1836)"},
 'ch6-redox':{k:'Oxydoréduction',t:"Des électrons qui changent de mains",c:"Rouille, respiration, photosynthèse et batteries reposent sur des transferts d'électrons.",s:"Schéma de la plateforme"}
});

})();

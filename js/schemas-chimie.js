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
})();

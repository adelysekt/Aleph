/* Partie 6 : technologies quantiques. Scène et infographies du chapitre 6.1. */
(function(){
'use strict';
const {T,f1,esc,lab,small}=window.SCH, FIG=window.FIG, META=window.FIGMETA, SC=window.SC;
const svg=(W,Hh,lbl,g)=>`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(lbl)}">${g}</svg>`;

SC.scenes.qa14=(r,W,Hh)=>{let g='';const nx=12,ny=5,x0=180,y0=80,dx=80,dy=60;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*dx,y=y0+j*dy;if(i<nx-1)g+=`<line x1="${x}" y1="${y}" x2="${x+dx}" y2="${y}" stroke="#fff" stroke-width="1" opacity=".25"/>`;if(j<ny-1)g+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+dy}" stroke="#fff" stroke-width="1" opacity=".25"/>`;}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*dx,y=y0+j*dy,on=r()<.35,lg=(i>=4&&i<=6&&j>=1&&j<=3);
    g+=`<circle class="pop" style="animation-delay:${((i+j)*.04).toFixed(2)}s" cx="${x}" cy="${y}" r="${lg?13:9}" fill="${lg?'var(--acc)':on?'#fff':'none'}" stroke="${lg?'var(--acc)':'#fff'}" stroke-width="2" opacity="${lg?1:on?.85:.5}"/>`;}
  g+=`<rect class="dr" x="${x0+4*dx-26}" y="${y0+dy-26}" width="${2*dx+52}" height="${2*dy+52}" fill="none" stroke="var(--acc2)" stroke-width="3" stroke-dasharray="8 6"/>`;return g;};

FIG['qa14-waves']=n=>{
  const A=[['1947','Transistor'],['1955','Horloge atomique'],['1960','Laser'],['1973','IRM'],['1990s','LED bleue']];
  const B=[['1984','Cryptographie BB84'],['1994','Algorithme de Shor'],['2017','Satellite Micius'],['2024','Correction sous le seuil'],['2026','Qubits logiques']];
  const W=n?360:900;let g='',Hh;
  const row=(y,items,col,title,sub,x0,x1)=>{let s=lab(x0,y-56,title,`fill="${col}"`)+small(x0,y-38,sub)+`<line class="dr" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${col}" stroke-width="3"/>`;
    items.forEach((o,i)=>{const x=x0+20+i*(x1-x0-40)/(items.length-1);s+=`<g class="pop" style="animation-delay:${(i*.1).toFixed(1)}s"><circle cx="${f1(x)}" cy="${y}" r="7" fill="var(--card)" stroke="${col}" stroke-width="3"/>`+T(f1(x),y+28,o[0],'class="tt" font-size="17" text-anchor="middle" fill="var(--ink)"')+T(f1(x),y+46,esc(o[1]),'font-size="12" text-anchor="middle" fill="var(--ink2)"')+`</g>`;});return s;};
  if(!n){Hh=330;g+=row(90,A,'var(--ink)','Première révolution quantique','exploiter le comportement collectif de milliards de particules',30,870)+row(250,B,'var(--acc-ink)','Seconde révolution quantique','contrôler des systèmes isolés, leurs superpositions et leur intrication',30,870);}
  else{Hh=2*(5*44+80)+10;const col=(y0,items,c,title,sub)=>{let s=lab(0,y0,title,`fill="${c}"`)+small(0,y0+18,sub)+`<line x1="10" y1="${y0+34}" x2="10" y2="${y0+34+items.length*44-20}" stroke="${c}" stroke-width="3"/>`;items.forEach((o,i)=>{const y=y0+44+i*44;s+=`<circle cx="10" cy="${y-5}" r="6" fill="var(--card)" stroke="${c}" stroke-width="3"/>`+T(28,y,o[0],'class="tt" font-size="16" fill="var(--ink)"')+T(84,y,esc(o[1]),'font-size="13" fill="var(--ink2)"');});return s;};
    g+=col(16,A,'var(--ink)','Première révolution','effets collectifs')+col(16+5*44+80,B,'var(--acc-ink)','Seconde révolution','systèmes isolés, intrication');}
  return svg(W,Hh,"Les deux révolutions quantiques",g);};

FIG['qa14-qubit']=n=>{
  const W=n?360:900,Hh=n?545:300;let g='';
  const bit=(x,y)=>`<rect x="${x-30}" y="${y-30}" width="60" height="60" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`+T(x,y+10,'0','class="tt" font-size="30" text-anchor="middle" fill="var(--ink)"')+T(x+80,y+10,'ou','font-size="13" text-anchor="middle" fill="var(--ink3)"')+`<rect x="${x+130}" y="${y-30}" width="60" height="60" fill="var(--ink)"/>`+T(x+160,y+10,'1','class="tt" font-size="30" text-anchor="middle" fill="var(--card)"');
  const bloch=(x,y,R)=>{let s=`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${R}" ry="${R*.3}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;
    s+=T(x,y-R-8,'|0⟩','font-size="14" text-anchor="middle" fill="var(--ink)"')+T(x,y+R+20,'|1⟩','font-size="14" text-anchor="middle" fill="var(--ink)"');
    const ax=x+R*.62,ay=y-R*.5;s+=`<line class="dr" x1="${x}" y1="${y}" x2="${ax}" y2="${ay}" stroke="var(--acc-ink)" stroke-width="3.5"/><circle class="pop" style="animation-delay:.6s" cx="${ax}" cy="${ay}" r="7" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="2"/>`;return s;};
  const rows=[['1 qubit','2'],['10 qubits','1 024'],['50 qubits','≈ 10¹⁵'],['300 qubits','≈ 10⁹⁰']];
  if(!n){g+=lab(30,36,'Un bit')+small(30,56,'toujours 0 ou 1')+bit(70,130);
    g+=lab(330,36,'Un qubit','fill="var(--acc-ink)"')+small(330,56,'toute superposition de |0⟩ et |1⟩')+bloch(400,150,72);
    g+=lab(580,36,'N qubits : 2ᴺ amplitudes');rows.forEach((r,i)=>{const y=86+i*42;g+=T(580,y,r[0],'font-size="14" font-weight="700" fill="var(--ink)"')+T(870,y,r[1],'class="tt" font-size="22" text-anchor="end" fill="var(--acc-ink)"')+`<line x1="580" y1="${y+12}" x2="870" y2="${y+12}" stroke="var(--line)"/>`;});
    g+=small(580,248,'300 qubits : plus que d\'atomes dans')+small(580,266,'l\'univers observable (environ 10⁸⁰).')+small(580,284,'Mais une mesure ne lit que N bits.');}
  else{g+=lab(0,24,'Un bit')+small(0,44,'toujours 0 ou 1')+bit(40,100);g+=lab(0,170,'Un qubit','fill="var(--acc-ink)"')+small(0,190,'toute superposition de |0⟩ et |1⟩')+bloch(180,292,58);
    g+=lab(0,398,'N qubits : 2ᴺ amplitudes');rows.forEach((r,i)=>{const y=426+i*28;g+=T(0,y,r[0],'font-size="13.5" font-weight="700" fill="var(--ink)"')+T(W,y,r[1],'class="tt" font-size="18" text-anchor="end" fill="var(--acc-ink)"');});
    g+=small(0,Hh-6,'Mais une mesure ne lit que N bits.');}
  return svg(W,Hh,"Bit, qubit et croissance exponentielle des amplitudes",g);};

FIG['qa14-qec']=n=>{
  const W=n?360:900,Hh=n?420:320;let g='';
  const d=[[3,.65],[5,.306],[7,.143]];/* % par cycle ; d = 7 publié, autres déduits de Λ = 2,14 */
  const L=n?50:90,R=n?W-20:520,T0=30,B=n?240:250,lg=v=>Math.log10(v),Y=v=>T0+(B-T0)*(lg(1)-lg(v))/(lg(1)-lg(.01)),X=dd=>L+(R-L)*(dd-2)/7;
  g+=`<line x1="${L}" y1="${T0}" x2="${L}" y2="${B}" stroke="var(--ink)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--ink)"/>`;
  [[1,'1 %'],[.1,'0,1 %'],[.01,'0,01 %']].forEach(([v,t])=>{g+=T(L-8,f1(Y(v)+4),t,'font-size="12" text-anchor="end" fill="var(--ink3)"')+`<line x1="${L}" y1="${f1(Y(v))}" x2="${R}" y2="${f1(Y(v))}" stroke="var(--line)"/>`;});
  [3,5,7,9].forEach(dd=>{g+=T(f1(X(dd)),B+20,'d = '+dd,'font-size="12" text-anchor="middle" fill="var(--ink3)"');});
  g+=`<path class="dr" d="M${f1(X(3))} ${f1(Y(.65))} L${f1(X(7))} ${f1(Y(.143))}" stroke="var(--acc-ink)" stroke-width="3"/><path class="dr" style="animation-delay:.4s" d="M${f1(X(7))} ${f1(Y(.143))} L${f1(X(9))} ${f1(Y(.143/2.14))}" stroke="var(--acc-ink)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  g+=`<path class="dr" style="animation-delay:.2s" d="M${f1(X(3))} ${f1(Y(.65))} L${f1(X(9))} ${f1(Y(.98))}" stroke="var(--acc2)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  d.forEach(([dd,v],i)=>{g+=`<circle class="pop" style="animation-delay:${(.3+i*.15).toFixed(2)}s" cx="${f1(X(dd))}" cy="${f1(Y(v))}" r="7" fill="var(--acc)" stroke="var(--acc-ink)" stroke-width="2"/>`;});
  g+=T(f1(X(7)+10),f1(Y(.143)-12),'0,143 % (d = 7)','font-size="12.5" font-weight="700" fill="var(--acc-ink)"')+T(f1(X(7.6)),f1(Y(1)-8),'au-dessus du seuil','font-size="12.5" text-anchor="middle" fill="var(--acc2-ink)"')+T(f1(X(8.2)),f1(Y(.143/2.14)+22),'sous le seuil','font-size="12.5" text-anchor="middle" fill="var(--acc-ink)"');
  g+=T(f1(L+4),T0-12,'erreur logique par cycle','font-size="12" fill="var(--ink3)"');
  const grid=(x,y,k,s)=>{let o='';for(let i=0;i<k;i++)for(let j=0;j<k;j++)o+=`<circle cx="${x+i*s}" cy="${y+j*s}" r="${s*.3}" fill="${(i+j)%2?'var(--ink3)':'var(--acc)'}"/>`;return o;};
  if(!n){const gx=600;g+=lab(gx,40,'Un qubit logique')+small(gx,60,'= beaucoup de qubits physiques')+grid(gx+10,90,7,16)+T(gx+60,220,'49 qubits de données','font-size="12" text-anchor="middle" fill="var(--ink3)"')+T(gx+60,236,'+ 48 de mesure (d = 7)','font-size="12" text-anchor="middle" fill="var(--ink3)"');
    g+=small(gx+150,110,'Chaque fois que la')+small(gx+150,128,'distance d augmente')+small(gx+150,146,'de 2, l\'erreur est')+small(gx+150,164,'divisée par 2,14.');
    g+=small(L,Hh-14,'Points : processeur Willow de Google (2024), d = 7 publié, d = 3 et 5 approchés à partir du facteur 2,14.');}
  else{g+=small(0,Hh-118,'Chaque fois que la distance du code')+small(0,Hh-98,'augmente de 2, l\'erreur logique est')+small(0,Hh-78,'divisée par 2,14 (Willow, Google, 2024).')+small(0,Hh-48,'Au-dessus du seuil, ajouter des qubits')+small(0,Hh-28,'augmenterait au contraire les erreurs.');}
  return svg(W,Hh,"Correction d'erreurs quantiques sous le seuil",g);};

FIG['qa14-bb84']=n=>{
  const bits=[1,0,0,1,1,0,1,0],ba=['+','×','+','+','×','×','+','×'],bb=['+','+','×','+','×','+','×','×'];
  const pol=(b,base)=>base==='+'?(b?'↕':'↔'):(b?'⤢':'⤡');
  const W=n?360:900;let g='',Hh;const N=bits.length;
  const rowsL=["Bit d'Alice","Base d'Alice",'Photon envoyé','Base de Bob','Même base ?','Clé gardée'];
  const lw=n?96:170,cw=(W-lw-(n?0:10))/N,rh=n?36:34;Hh=rowsL.length*rh+(n?90:70);
  rowsL.forEach((t,j)=>{const y=30+j*rh;g+=T(0,y,esc(t),`font-size="${n?11.5:13}" font-weight="700" fill="var(--ink)"`);if(j%2===0)g+=`<rect x="${lw-6}" y="${y-22}" width="${N*cw}" height="${rh}" fill="var(--bg2)" opacity=".7"/>`;});
  for(let i=0;i<N;i++){const x=lw+i*cw+cw/2-6,same=ba[i]===bb[i];const cells=[String(bits[i]),ba[i],pol(bits[i],ba[i]),bb[i],same?'oui':'non',same?String(bits[i]):''];
    cells.forEach((c,j)=>{const y=30+j*rh;const col=j===5?'var(--acc-ink)':j===4?(same?'var(--acc-ink)':'var(--acc2-ink)'):'var(--ink)';g+=T(f1(x),y,esc(c),`font-size="${j===2?20:15}" text-anchor="middle" font-weight="${j>=4?700:500}" fill="${col}"`);});}
  const yb=30+rowsL.length*rh;
  if(!n){g+=small(0,yb+6,"Alice et Bob comparent publiquement leurs bases, jamais leurs bits, et ne gardent que les cas où elles coïncident.")+small(0,yb+26,"Une espionne qui intercepte les photons doit deviner la base : elle introduit environ 25 % d'erreurs dans la clé gardée.");}
  else{g+=small(0,yb+4,'Alice et Bob comparent leurs bases, pas')+small(0,yb+22,'leurs bits. Une espionne qui intercepte')+small(0,yb+40,"introduit environ 25 % d'erreurs.");}
  return svg(W,Hh,"Protocole de cryptographie quantique BB84",g);};

Object.assign(META,{
 'qa14-waves':{k:'Frise',t:'Deux révolutions',c:"La première révolution quantique a exploité le comportement de milliards de particules : transistors, lasers, IRM. La seconde manipule des systèmes un par un et fait de la superposition et de l'intrication des ressources.",s:"Dates : Nobel 1956 (transistor), 1964 (laser) ; Bennett et Brassard (1984) ; Shor (1994) ; Yin et al. (2017) ; Google (2024) ; IBM (2026)"},
 'qa14-qubit':{k:'Mécanisme',t:'Du bit au qubit',c:"Un bit vaut 0 ou 1. Un qubit peut être dans n'importe quelle superposition, représentée par un point sur une sphère. Décrire N qubits exige 2ᴺ nombres, mais une mesure n'en livre que N bits : tout l'art des algorithmes quantiques est de faire interférer les amplitudes.",s:"Sphère de Bloch ; ordres de grandeur calculés"},
 'qa14-qec':{k:'Ingénierie',t:'Plus de qubits, moins d’erreurs',c:"Un qubit logique est encodé dans une grille de qubits physiques. Si leurs erreurs restent sous un seuil, agrandir la grille réduit l'erreur logique de façon exponentielle. Google l'a montré en 2024 ; au-dessus du seuil, ce serait l'inverse.",s:"Google Quantum AI, Nature 638, 920 (2025)"},
 'qa14-bb84':{k:'Protocole',t:'Une clé que l’on ne peut pas espionner discrètement',c:"Alice code chaque bit dans la polarisation d'un photon, selon une base choisie au hasard. Bob mesure dans une base au hasard. Ils ne gardent que les bits mesurés dans la bonne base. Toute interception laisse des traces.",s:"C. H. Bennett et G. Brassard (1984)"}
});
})();

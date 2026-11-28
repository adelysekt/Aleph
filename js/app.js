/* Moteur de la plateforme Aleph, dérivé de Philosophie L3. */
const MARK='<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" fill="var(--acc)"/><g fill="none" stroke="var(--on-acc)" stroke-width="3.4" stroke-linecap="round"><path d="M6.5 5.5 L21.5 22.5" stroke-width="4.4"/><path d="M13.6 11.6 L19.2 10.4 L19.8 4.8" stroke-linejoin="round"/><path d="M14.4 16.6 L9.4 17.6 L8.6 22.8 L5.2 22.8" stroke-linejoin="round"/></g></svg>';
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const store=(()=>{const mem={},P='ordresG:';return{get:k=>{try{const v=localStorage.getItem(P+k);if(v!==null)return JSON.parse(v);}catch(e){}return mem[k]===undefined?null:mem[k];},set:(k,v)=>{mem[k]=v;try{localStorage.setItem(P+k,JSON.stringify(v));}catch(e){}}};})();

const MODS=window.MODULES||[], ACTU=(window.ACTU||[]).slice().sort((a,b)=>b.date.localeCompare(a.date));
const ALLCH=MODS.flatMap(m=>m.chapitres.map(c=>(c.mid=m.id,c)));
const chapById=id=>ALLCH.find(c=>c.id===id), modById=id=>MODS.find(m=>m.id===id);
const ft=c=>c.titre+(c.titreAcc?' '+c.titreAcc:'');
const ST={etabli:'Établi',probable:'Probable',debattu:'Débattu',speculatif:'Spéculatif'};
const stTag=s=>`<span class="st ${esc(s)}">${ST[s]||esc(s)}</span>`;
const fdate=d=>{try{return new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}catch(e){return d;}};
const narrow=()=>window.innerWidth<640;
let NARROW=narrow();
const covStack=()=>{const w=window.innerWidth;return w<900||(w>=1000&&w<1200);};
let COVS=covStack();

/* ---------- état et synchronisation ---------- */
const state={chap:new Set(store.get('chap')||[]),quiz:store.get('quiz')||{},last:store.get('last')||{},rev:store.get('rev')||{},notes:store.get('notes')||{}};
const SYNC={base:null,localT:store.get('syncT')||{},last:{},timers:{},busy:{},again:{}};
const groups=()=>({prog:{chap:[...state.chap],quiz:state.quiz,last:state.last,rev:state.rev,notes:state.notes}});
function applyGroup(k,d){if(k==='prog'){state.chap=new Set(d.chap||[]);state.quiz=d.quiz||{};state.last=d.last||{};state.rev=d.rev||{};state.notes=d.notes||{};}}
function setStatus(st){const el=$('#syncPill');if(!el)return;el.textContent={local:'Sauvegarde sur cet appareil',login:'Se connecter pour synchroniser',syncing:'Enregistrement…',ok:'Synchronisé',err:'Hors ligne : sauvegarde locale'}[st]+(st==='err'&&window.__syncErr?' · '+window.__syncErr:'');el.dataset.st=st;el.title=st==='err'&&window.__syncErr?window.__syncErr:'';}
async function pushGroup(k){if(!SYNC.base)return;if(SYNC.busy[k]){SYNC.again[k]=true;return;}SYNC.busy[k]=true;setStatus('syncing');
  try{const body=groups()[k];const json=JSON.stringify(body);await SYNC.base.doc(k).set({...JSON.parse(json),t:SYNC.localT[k]||Date.now()});SYNC.last[k]=json;setStatus('ok');}
  catch(e){if(e&&e.status===401){SYNC.base=null;setStatus('login');}else{window.__syncErr=(e&&e.status?e.status+' ':'')+(e&&e.message||'erreur réseau');setStatus('err');}}
  SYNC.busy[k]=false;if(SYNC.again[k]){SYNC.again[k]=false;pushGroup(k);}}
function save(){store.set('chap',[...state.chap]);store.set('quiz',state.quiz);store.set('last',state.last);store.set('rev',state.rev);store.set('notes',state.notes);
  const g=groups(),now=Date.now();Object.keys(g).forEach(k=>{const j=JSON.stringify(g[k]);if(j!==SYNC.last[k]){SYNC.last[k]=j;SYNC.localT[k]=now;if(SYNC.base&&SYNC.pulled){clearTimeout(SYNC.timers[k]);SYNC.timers[k]=setTimeout(()=>pushGroup(k),1200);}}});store.set('syncT',SYNC.localT);}
Object.entries(groups()).forEach(([k,v])=>{SYNC.last[k]=JSON.stringify(v);});
/* fusion : rien de ce qui est coché ou répondu sur un appareil n'est effacé par un autre */
function mergeProg(loc,rem,remNewer){const uni=(a,b)=>{const o=[...(a||[])];(b||[]).forEach(x=>{if(!o.includes(x))o.push(x);});return o;};
  const q={...(rem.quiz||{})};Object.entries(loc.quiz||{}).forEach(([k,v])=>{q[k]=(v===true||q[k]===true)?true:v;});
  /* révisions : l'entrée la plus récemment révisée l'emporte ; carnet : la note la plus récente */
  const rv={...(rem.rev||{})};Object.entries(loc.rev||{}).forEach(([k,v])=>{const o=rv[k];if(!o||(v.last||'')>(o.last||'')||((v.last||'')===(o.last||'')&&(v.lvl||0)>(o.lvl||0)))rv[k]=v;});
  const nt={...(rem.notes||{})};Object.entries(loc.notes||{}).forEach(([k,v])=>{const o=nt[k];if(!o||(v.d||0)>(o.d||0))nt[k]=v;});
  const merged={chap:uni(loc.chap,rem.chap),quiz:q,last:(remNewer?rem.last:loc.last)||loc.last||rem.last||{},rev:rv,notes:nt};
  const rq=rem.quiz||{},needPush=JSON.stringify(rv)!==JSON.stringify(rem.rev||{})||JSON.stringify(nt)!==JSON.stringify(rem.notes||{})||merged.chap.length!==(rem.chap||[]).length||Object.keys(q).length!==Object.keys(rq).length||Object.keys(q).some(k=>q[k]!==rq[k])||JSON.stringify(merged.last)!==JSON.stringify(rem.last||{});
  return {merged,needPush};}
async function pullAll(){if(!SYNC.base)return;try{const snap=await SYNC.base.get();let ch=false;const seen={};
  snap.docs.forEach(d=>{if(!d.exists)return;const b=d.data()||{};seen[d.id]=b.t||0;if(d.id==='prog'){const {t,...rest}=b,loc=groups().prog,mg=mergeProg(loc,rest,(b.t||0)>(SYNC.localT.prog||0));if(JSON.stringify(mg.merged)!==JSON.stringify(loc)){applyGroup('prog',mg.merged);ch=true;}SYNC.localT.prog=mg.needPush?Date.now():Math.max(SYNC.localT.prog||0,b.t||0);SYNC.last.prog=JSON.stringify(groups().prog);return;}if((b.t||0)>(SYNC.localT[d.id]||0)){const {t,...rest}=b;applyGroup(d.id,rest);SYNC.localT[d.id]=b.t;SYNC.last[d.id]=JSON.stringify(groups()[d.id]);ch=true;}});
  store.set('chap',[...state.chap]);store.set('quiz',state.quiz);store.set('last',state.last);store.set('rev',state.rev);store.set('notes',state.notes);store.set('syncT',SYNC.localT);
  Object.keys(groups()).forEach(k=>{if((SYNC.localT[k]||0)>(seen[k]||0))pushGroup(k);});SYNC.pulled=true;setStatus('ok');if(ch)rerender();}
  catch(e){if(e&&e.status===401){SYNC.base=null;setStatus('login');}else{window.__syncErr=(e&&e.status?e.status+' ':'')+(e&&e.message||'erreur réseau');setStatus('err');}}}
async function startSync(b){SYNC.base=b;await pullAll();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pullAll();});}
window.__syncStart=startSync;window.__syncStop=()=>{SYNC.base=null;setStatus('login');};
(async()=>{
  if(window.SUPA_SYNC){const p=$('#syncPill');if(p){p.classList.add('clickable');p.tabIndex=0;p.setAttribute('role','button');p.addEventListener('click',()=>window.SUPA_SYNC.open());}
    const b=window.SUPA_SYNC.base();if(b){setStatus('syncing');await startSync(b);}else setStatus('login');return;}
  if(!window.claude||typeof window.claude.use!=='function'){setStatus('local');return;}
  try{const db=await window.claude.use('db');const user=await window.claude.use('user');const id=user?await user.id():null;if(!db||!id||!db.collection){setStatus('local');return;}await startSync(db.collection('data/users/'+id));}catch(e){setStatus('local');}
})();

/* ---------- révisions espacées, carnet, maîtrise ---------- */
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>dstr(new Date());
const addD=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return dstr(d);};
const STEP=[1,7,30,90];/* niveau 0 : J+1 · 1 : J+7 · 2 : J+30 · 3 : J+90 */
const qByKey=k=>{const m=k.match(/^(.*)-(\d+)$/);if(!m)return null;const c=chapById(m[1]);return c&&!c.soon&&c.quiz[+m[2]]?{c,q:c.quiz[+m[2]],i:+m[2]}:null;};
function enroll(k){if(!state.rev[k]&&qByKey(k))state.rev[k]={lvl:0,due:addD(1),last:today()};}
/* questions déjà répondues avant l'arrivée des révisions : disponibles dès aujourd'hui */
Object.keys(state.quiz).forEach(k=>{if(!state.rev[k]&&qByKey(k))state.rev[k]={lvl:0,due:today(),last:''};});
const dueKeys=()=>Object.keys(state.rev).filter(k=>qByKey(k)&&state.rev[k].due<=today()).sort((a,b)=>state.rev[a].due.localeCompare(state.rev[b].due)||a.localeCompare(b));
function review(k,ok){const r=state.rev[k]||{lvl:0};const lvl=ok?Math.min(3,(r.lvl||0)+1):0;state.rev[k]={lvl,due:addD(ok?STEP[lvl]:1),last:today()};save();}
const qPct=c=>c.quiz.length?c.quiz.filter((q,i)=>state.quiz[`${c.id}-${i}`]===true).length/c.quiz.length:0;
const rev7=c=>c.quiz.filter((q,i)=>(state.rev[`${c.id}-${i}`]||{}).lvl>=2).length;
const autoM=c=>!c.soon&&qPct(c)>=.8&&rev7(c)>=Math.ceil(c.quiz.length/2);
const mastered=c=>!c.soon&&(state.chap.has(c.id)||autoM(c));
function masteryHTML(c){const p=Math.round(100*qPct(c)),n=rev7(c),need=Math.ceil(c.quiz.length/2),okQ=p>=80,okR=n>=need;
  return `<div class="maitrise" id="mt-${c.id}"><span class="lab">Maîtrise</span><span class="${okQ?'ok':''}">${okQ?'✓':'○'} Quiz réussi à 80 % ou plus (${p} %)</span><span class="${okR?'ok':''}">${okR?'✓':'○'} Révision réussie au moins 7 jours plus tard (${n} / ${need} questions)</span>${autoM(c)?'<b>Chapitre maîtrisé</b>':''}</div>`;}
const shuf=(n,seed)=>{let h=2166136261;for(const ch of String(seed))h=Math.imul(h^ch.charCodeAt(0),16777619);const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=Math.imul(h^h>>>13,1274126177)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
let RVS=null;/* session de révision en cours */
function viewRevision(){
  const due=dueKeys();if(!RVS||RVS.day!==today())RVS={day:today(),keys:due.slice(0,10),done:{}};
  const keys=RVS.keys.filter(k=>qByKey(k)),left=keys.filter(k=>RVS.done[k]===undefined).length;
  const up=Object.values(state.rev).map(r=>r.due).filter(d=>d>today()).sort(),nx=up[0];
  const total=Object.keys(state.rev).length;
  const card=k=>{const {c,q,i}=qByKey(k),d=RVS.done[k],ord=shuf(q.c.length,k+RVS.day);
    return `<div class="quiz-q rv" data-key="${k}"><div class="qk"><a href="#${c.id}">${esc(modById(c.mid).court)} · ${esc(c.num)} ${esc(ft(c))}</a></div><div class="qt">${esc(q.q)}</div><div class="opts">${ord.map(oi=>`<button class="opt${d!==undefined&&oi===q.r?' good':''}${d!==undefined&&d===oi&&oi!==q.r?' bad':''}" data-act="ropt" data-o="${oi}" data-r="${q.r}" ${d!==undefined?'disabled':''}>${esc(q.c[oi])}</button>`).join('')}</div><div class="expl ${d!==undefined?'show':''}"><b>Réponse : ${esc(q.c[q.r])}.</b> ${esc(q.e)}</div></div>`;};
  return `<div class="wrap"><h1 style="margin-top:34px">À réviser <span style="color:var(--acc-ink)">aujourd'hui</span></h1>${ornHTML('revision')}
  <p class="lead">Retrouver une réponse de mémoire l'ancre mieux que relire. Chaque question revient 1 jour, puis 7 jours, puis 30 jours après une bonne réponse ; une erreur la fait revenir dès le lendemain. Une session compte 10 questions au plus, environ 5 minutes.</p>
  ${!total?`<div class="veille">Aucune question en révision pour l'instant. Réponds au quiz d'un chapitre : ses questions reviendront ici le lendemain.</div>`:
   !keys.length?`<div class="veille"><b>Rien à réviser aujourd'hui.</b> ${total} question${total>1?'s':''} en cours de révision${nx?` · prochaine échéance le ${esc(fdate(nx))}`:''}.</div>`:
   `<div class="veille" id="rvHead">${left?`<b>${left} question${left>1?'s':''}</b> à faire dans cette session${due.length>keys.length?` · ${due.length-keys.length} autre${due.length-keys.length>1?'s':''} en attente`:''}.`:`<b>Session terminée.</b> ${nx?`Prochaine échéance le ${esc(fdate(nx))}.`:''}`}</div>${keys.map(card).join('')}`}
  </div>`;}
function viewCarnet(){
  const has=MODS.map(m=>({m,ch:m.chapitres.filter(c=>state.notes[c.id]&&state.notes[c.id].t)})).filter(x=>x.ch.length);
  return `<div class="wrap"><h1 style="margin-top:34px">Mon <span style="color:var(--acc-ink)">carnet</span></h1>${ornHTML('carnet')}
  <p class="lead">Tes reformulations, chapitre par chapitre. Expliquer avec ses mots révèle ce qu'on a compris et ce qui reste flou ; relis-les en les comparant à « À retenir ».</p>
  ${has.length?has.map(({m,ch})=>`<h2>${esc(m.num)} · ${esc(m.titre)}</h2>${ch.map(c=>`<div class="carnet"><a class="ck" href="#${c.id}">${esc(c.num)} · ${esc(ft(c))}</a><p>${esc(state.notes[c.id].t).replace(/\n/g,'<br>')}</p><span class="note">Écrit le ${esc(new Date(state.notes[c.id].d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}))}</span></div>`).join('')}`).join(''):`<div class="veille">Ton carnet est vide. À la fin de chaque chapitre, la section « À toi de jouer » te propose d'expliquer l'idée centrale en trois phrases.</div>`}
  </div>`;}

/* ---------- navigation latérale ---------- */
let CUR=MODS[0]?MODS[0].id:'';
const UPC=()=>(window.UPCOMING||[]).filter(u=>!MODS.some(m=>m.id===u.id));
const FEAT=()=>MODS.find(m=>m.une)||MODS[MODS.length-1];
function renderSide(r){
  const m=modById(CUR)||MODS[0];const done=m.chapitres.filter(c=>mastered(c)).length,tot=m.chapitres.filter(c=>!c.soon).length;
  $('#sideBody').innerHTML=`
  <a href="#home" class="${r==='home'||r==='kiosque'?'on':''}">Accueil et kiosque</a>
  <div class="sgrp-t">Savoirs fondamentaux</div>
  ${MODS.map(x=>`<a class="mtab ${x.id===m.id?'on':''}" href="#${x.id}"><span class="dot" style="background:${x.ac}"></span>${esc(x.num)} · ${esc(x.titre)}</a>`).join('')}
  <div class="progress"><div class="pbar"><span style="width:${tot?Math.round(100*done/tot):0}%"></span></div><div class="ptext">${done} / ${tot} chapitre${tot>1?'s':''} maîtrisé${done>1?'s':''} · ${m.chapitres.length-tot} en préparation</div></div>
  ${Object.keys(m.parts).map(p=>`<div class="sgrp-t">${esc(m.parts[p])}</div>${m.chapitres.filter(c=>String(c.p)===p).map(c=>`<a href="#${c.id}" class="${r===c.id?'on':''} ${c.soon?'soon':''}"><span class="n">${esc(c.num)}</span>${esc(ft(c))}${mastered(c)?' ✓':''}</a>`).join('')}`).join('')}
  <div class="sgrp-t">Partout</div>
  <a href="#revision" class="${r==='revision'?'on':''}">À réviser aujourd'hui${dueKeys().length?` <span class="cnt">${dueKeys().length}</span>`:''}</a>
  <a href="#carnet" class="${r==='carnet'?'on':''}">Mon carnet</a>
  <a href="#actu" class="${r==='actu'?'on':''}">Actualité de la semaine</a>
  <a href="#glossaire" class="${r==='glossaire'?'on':''}">Glossaire</a>
  <a href="#sources" class="${r==='sources'?'on':''}">Sources</a>
  <a href="#methode" class="${r==='methode'?'on':''}">Comment lire ce site</a>
  ${UPC().length?'<div class="sgrp-t">Fondamentaux à venir</div>':''}
  ${UPC().filter(u=>u.ray!=='gq').map(u=>`<a class="mtab soon" href="#kiosque"><span class="dot" style="background:${u.ac}"></span>${esc(u.court)}</a>`).join('')}
  <div id="syncPill" class="sync">Sauvegarde sur cet appareil</div>`;
  if(window.SUPA_SYNC){const p=$('#syncPill');p.classList.add('clickable');p.addEventListener('click',()=>window.SUPA_SYNC.open());}
}

/* ---------- vues ---------- */
function cover(m){
  const ch=m.chapitres.filter(c=>!c.soon), a=ACTU.filter(x=>x.mod===m.id)[0];
  const tz=[...ch.map(c=>({k:c.num+' · '+ft(c),h:'#'+c.id,s:c.accroche.split('.')[0]})),...(a?[{k:'Actu',h:'#actu',s:a.titre,box:1}]:[]),...(m.chapitres.length>ch.length?[{k:'En préparation',h:'#'+m.id,s:`${m.chapitres.length-ch.length} chapitres${m.prep?', '+m.prep:''}`}]:[])].slice(0,4);
  return `<section class="cover" aria-label="Couverture du module">${SC.cover(m.id,COVS)}
  <div class="ctop"><div class="issue">${MARK}aleph<small>culture scientifique · ordres de grandeur · module ${esc(m.num)}</small></div>${m===FEAT()?'<span class="badge">Nouveau module</span>':''}</div>
  <div class="cbot"><div class="ckick">${esc(m.couv.kick)}</div><h1>${esc(m.couv.t1)}<em>${esc(m.couv.t2)}</em></h1><p class="clead">${esc(m.couv.lead)}</p>
  <div class="cta"><a class="btn acc" href="#${ch[0]?ch[0].id:m.id}">Commencer : ${esc(ch[0]?ch[0].num:'')}</a><a class="btn ghost-w" href="#${m.id}">Sommaire</a></div></div>
  <div class="teasers">${tz.map(t=>`<a class="tz" href="${t.h}"><b class="${t.box?'box':''}">${esc(t.k)}</b><span>${esc(t.s)}</span></a>`).join('')}</div></section>`;
}
function actuCard(x){const ch=x.ch&&chapById(x.ch);
  return `<article class="acard"><div class="av">${actuSVG(x.vis,x.id)}</div><div class="ab">
  <div class="ad"><span class="disc">${esc(x.disc)}</span><span>${esc(fdate(x.date))}</span>${stTag(x.statut)}</div>
  <h3>${esc(x.titre)}</h3><p>${esc(x.resume)}</p><div class="why"><b>Pourquoi c'est important.</b> ${esc(x.why)}</div>
  ${x.limite?`<p style="font-size:14.5px"><b class="lab" style="font-size:12px">Limites</b> ${esc(x.limite)}</p>`:''}
  ${ch?`<a class="lk" href="#${ch.id}">→ Dans le module : ${esc(ch.num)} ${esc(ft(ch))}${ch.soon?' (en préparation)':''}</a>`:''}
  <div class="src">Sources : ${x.src.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(' · ')}</div></div></article>`;}
function kioskHTML(){return `
  <h2>Le kiosque</h2><p class="lead" style="font-size:18px">Deux rayons. Les savoirs fondamentaux posent les bases de chaque grande science, autour de sa question fondatrice ; les grandes questions mobilisent ces bases pour explorer un débat scientifique d'hier ou d'aujourd'hui.</p>
  ${[['fond','Savoirs fondamentaux','Un cours général par science, dans l’ordre où les notions s’appuient les unes sur les autres.'],['gq','Grandes questions','Des dossiers transversaux, ouverts une fois leurs fondamentaux en ligne.']].map(([ray,h,p])=>{const ms=MODS.filter(x=>(x.ray||'fond')===ray),us=UPC().filter(u=>(u.ray||'fond')===ray);if(!ms.length&&!us.length)return '';return `<h3 class="rayon">${h}</h3><p class="note" style="margin-top:4px">${p}</p>
  <div class="kiosk">${ms.map(x=>{const n=x.chapitres.filter(c=>!c.soon).length,tot=x.chapitres.length;return `<a class="issuecard" href="#${x.id}" style="--sc:${x.sc};--ac:${x.ac}">${SC.issue(x.id,x.sc,x.ac)}<span class="tag">${n<tot?'En cours':'Complet'}</span><span class="ik">${ray==='gq'?'Grande question':'Module '+esc(x.num)}</span><span class="it">${esc(x.titre)}</span><span class="im">${n<tot?`${n} chapitre${n>1?'s':''} rédigé${n>1?'s':''} sur ${tot}`:`${tot} chapitres`}</span></a>`;}).join('')}
  ${us.map(u=>`<div class="issuecard soon" style="--sc:${u.sc};--ac:${u.ac}">${SC.issue(u.id,u.sc,u.ac)}<span class="ik">${esc(u.k)}</span><span class="it">${esc(ray==='gq'?u.t:u.court)}</span><span class="im">${ray==='gq'?'Mobilise : '+esc(u.court):esc(u.t)}</span></div>`).join('')}</div>`;}).join('')}`;}
function viewHome(){
  const m=FEAT();CUR=m.id;document.body.dataset.mod='home';
  const nCh=MODS.reduce((s,x)=>s+x.chapitres.filter(c=>!c.soon).length,0),nGq=UPC().filter(u=>u.ray==='gq').length;
  const last=state.last&&state.last.any&&chapById(state.last.any),a0=ACTU[0],m1=m.chapitres.find(c=>!c.soon);
  const nxt=m.chapitres.find(c=>c.soon);
  const tz=[{k:'À la une',h:'#'+m.id,s:`Module ${m.num} · ${m.titre}`},
    last?{k:'Reprendre',h:'#'+last.id,s:`${last.num} · ${ft(last)}`}:{k:'Commencer',h:'#'+MODS[0].id,s:`Module 1 · ${MODS[0].titre}`},
    ...(a0?[{k:'Cette semaine',h:'#actu',s:a0.titre,box:1}]:[]),
    ...(dueKeys().length?[{k:'À réviser',h:'#revision',s:`${dueKeys().length} question${dueKeys().length>1?'s':''} aujourd'hui`}]:nxt?[{k:'Bientôt',h:'#'+m.id,s:`${nxt.num} · ${ft(nxt)}`}]:[])];
  return `<section class="cover" aria-label="Accueil">${SC.cover('home',COVS)}
  <div class="ctop"><div class="issue">${MARK}aleph<small>culture scientifique · ordres de grandeur</small></div></div>
  <div class="cbot"><div class="ckick">${MODS.length} modules en ligne · ${nCh} chapitres · ${nGq} grandes questions en préparation</div><h1>Comprendre les sciences<em>de leurs bases à leurs grandes questions</em></h1>
  <p class="clead">Des cours fondamentaux, de la physique quantique aux neurosciences, puis des dossiers sur les débats qui animent la recherche. Chaque affirmation dit d'où elle vient et à quel point elle est sûre.</p>
  <div class="cta"><a class="btn acc" href="${last?'#'+last.id:'#kiosque'}">${last?'Reprendre : '+esc(last.num):'Voir le kiosque'}</a><a class="btn ghost-w" href="#${m.id}">À la une : ${esc(m.court)}</a></div></div>
  <div class="teasers">${tz.slice(0,4).map(t=>`<a class="tz" href="${t.h}"><b class="${t.box?'box':''}">${esc(t.k)}</b><span>${esc(t.s)}</span></a>`).join('')}</div></section>
  <div id="kiosque"></div>${kioskHTML()}
  <div class="hstrip" style="margin-top:44px"><h2 style="margin:0">Cette semaine</h2><a class="btn ghost" href="#actu">Toute l'actualité</a></div>
  <p class="note" style="margin-top:8px">Veille mise à jour chaque semaine à partir de sources primaires et institutionnelles · dernière mise à jour le ${esc(fdate(window.ACTU_MAJ||''))}</p>
  <div class="actus">${ACTU.slice(0,3).map(actuCard).join('')}</div>
  <h2>Comment lire</h2><div class="legend">${Object.keys(ST).map(s=>stTag(s)+' '+({etabli:'confirmé par des expériences indépendantes',probable:'fortement soutenu, pas encore consolidé',debattu:'les spécialistes ne sont pas d\'accord',speculatif:'hypothèse sans confirmation'}[s])).map(x=>`<span>${x}</span>`).join('')}</div>`;
}
function viewModule(m){
  return `${cover(m)}<div class="wrap"><h2>Sommaire</h2><p class="lead" style="font-size:18px">${esc(m.lead)}</p>
  <div class="toc">${Object.keys(m.parts).map(p=>`<div class="part">Partie ${p} · ${esc(m.parts[p])}</div>${m.chapitres.filter(c=>String(c.p)===p).map(c=>`<a class="trow ${c.soon?'soon':''}" href="#${c.id}"><span class="tn">${esc(c.num)}</span><span><b>${esc(c.titre)}${c.titreAcc?' '+esc(c.titreAcc):''}</b><span>${esc(c.accroche)}</span></span><span class="chip ${c.soon?'':'f'}">${c.soon?'Bientôt':state.chap.has(c.id)?'Maîtrisé':'Lire'}</span></a>`).join('')}`).join('')}</div></div>`;
}
function attachNotes(paras,textes){const calls=paras.map(()=>[]);if(textes.every(t=>t.p!==undefined)){textes.forEach((t,i)=>calls[Math.min(t.p,paras.length-1)].push(i+1));return calls;}const W=t=>new Set(norm(t).split(' ').filter(w=>w.length>4));
  textes.forEach((t,i)=>{const w=W(t.t+' '+t.ref);let best=0,sc=-1;paras.forEach((p,j)=>{const pw=W(p);let k=0;w.forEach(x=>{if(pw.has(x))k++;});if(k>sc){sc=k;best=j;}});calls[best].push(i+1);});return calls;}
const qOrder=(key,n)=>{let h=2166136261;for(const ch of key){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}const a=[...Array(n).keys()];for(let k=n-1;k>0;k--){h=Math.imul(h^h>>>13,1274126177)>>>0;const j=h%(k+1);[a[k],a[j]]=[a[j],a[k]];}return a;};
function quizQ(q,id,i){const ord=qOrder(id+'-'+i,q.c.length);return `<div class="quiz-q" data-key="${id}-${i}"><div class="qk">Question ${i+1}</div><div class="qt">${esc(q.q)}</div><div class="opts">${ord.map(oi=>`<button class="opt" data-act="opt" data-o="${oi}" data-r="${q.r}">${esc(q.c[oi])}</button>`).join('')}</div><div class="expl"><b>Réponse : ${esc(q.c[q.r])}.</b> ${esc(q.e)}</div></div>`;}
function scoreText(c){const n=c.quiz.length,d=c.quiz.filter((q,i)=>state.quiz[`${c.id}-${i}`]!==undefined).length,g=c.quiz.filter((q,i)=>state.quiz[`${c.id}-${i}`]===true).length;return d?`Score : ${g} / ${n} (${d} réponse${d>1?'s':''})`:'Réponds pour voir ton score.';}
function viewChapter(c){
  const m=modById(c.mid),L=m.chapitres,i=L.indexOf(c),prev=L[i-1],next=L[i+1];
  const head=`<header class="chead">${SC.chapter(c.id)}<div class="ch-in"><div class="kick">${esc(m.court)} · Partie ${c.p} · ${esc(m.parts[c.p])} · ${esc(c.num)}</div><h1>${esc(c.titre)}${c.titreAcc?` <em>${esc(c.titreAcc)}</em>`:''}</h1><p class="lead">${esc(c.accroche)}</p>
    ${c.soon?'':`<div class="chips"><span class="chip f">Lecture ≈ ${Math.max(8,Math.round(c.synthese.join(' ').split(' ').length/200)+4)} min</span><span class="chip">${c.figs.length} infographies</span><span class="chip">Simulation</span><span class="chip">Quiz · ${c.quiz.length}</span></div>`}</div></header>`;
  const foot=`<div class="foot">${prev?`<a href="#${prev.id}">← ${esc(prev.num)} ${esc(ft(prev))}</a>`:'<span></span>'}${next?`<a href="#${next.id}">${esc(next.num)} ${esc(ft(next))} →</a>`:`<a href="#${m.id}">Sommaire →</a>`}</div>`;
  if(c.soon) return `${head}<div class="wrap">${ornHTML(c.id)}<div class="veille"><b class="lab">Chapitre en préparation.</b> Il sera rédigé sur le même modèle que les chapitres déjà publiés : récit, infographies, expériences, débats, simulation et quiz, avec ses sources.</div>${foot}</div>`;
  const calls=attachNotes(c.synthese,c.textes), slots={1:0,3:1,5:2};
  const syn=c.synthese.map((p,j)=>`<p>${esc(p)}${calls[j].length?`<sup>${calls[j].map(n=>`<a href="#${c.id}" data-scroll="n-${c.id}-${n}" aria-label="note ${n}">${n}</a>`).join(',')}</sup>`:''}</p>${slots[j]!==undefined&&c.figs[slots[j]]?figHTML(c.figs[slots[j]],NARROW):''}`).join('');
  const rel=ACTU.filter(x=>x.ch===c.id||(c.liens||[]).includes(x.ch)&&x.ch);
  const SIM=(window.SIMS||{})[c.sim];const sim=SIM?SIM.html():'';
  return `${head}
  <nav class="subnav" aria-label="Sections du chapitre"><a href="#${c.id}" data-scroll="s-k">L'essentiel</a><a href="#${c.id}" data-scroll="s-r">Le récit</a><a href="#${c.id}" data-scroll="s-x">Comment on sait</a><a href="#${c.id}" data-scroll="s-d">Débats</a><a href="#${c.id}" data-scroll="s-n">Notions</a><a href="#${c.id}" data-scroll="s-s">À toi</a><a href="#${c.id}" data-scroll="s-q">Quiz</a><a href="#${c.id}" data-scroll="s-p">Plus loin</a></nav>
  <div class="wrap" style="max-width:none">
  ${ornHTML(c.id)}
  <h2 id="s-k" style="margin-top:10px">L'essentiel en chiffres</h2>
  <div class="kpis">${c.chiffres.map(k=>`<div class="kpi"><div class="v">${esc(k.v)}${k.u?`<small>${esc(k.u)}</small>`:''}</div><div class="l">${esc(k.l)}</div></div>`).join('')}</div>
  <h2 id="s-r">Le récit</h2>
  <div class="syn">${syn}<aside class="notes" aria-label="Notes et sources"><h4 class="lab">Notes et sources</h4><ol>${c.textes.map((t,k)=>`<li id="n-${c.id}-${k+1}"><b>${k+1}</b><span>${esc(t.t)}<i>${t.url?`<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.ref)}</a>`:esc(t.ref)}</i></span></li>`).join('')}</ol></aside></div>
  ${c.formules.map(f=>`<div class="formule"><div class="f">${esc(f.f)}</div><div class="d">${esc(f.d)}</div></div>`).join('')}
  ${c.figs[3]?figHTML(c.figs[3],NARROW):''}
  <h2 id="s-x">Comment on sait</h2>
  <ol class="xp">${c.experiences.map(x=>`<li><div class="y">${esc(x.y)}</div><div class="t">${esc(x.t)}</div><p>${esc(x.d)}</p><div class="r">${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.ref)}</a>`:esc(x.ref)}</div></li>`).join('')}</ol>
  <div class="etrange"><span class="lab">Étrange mais vrai</span><p>${esc(c.etrange)}</p></div>
  <h2 id="s-d">Débats et idées reçues</h2>
  <div class="legend">${Object.keys(ST).map(s=>stTag(s)).join('')}</div>
  <div class="debats">${c.debats.map(d=>`<div class="debat">${stTag(d.statut)}<h3>${esc(d.t)}</h3><p>${esc(d.d)}</p></div>`).join('')}</div>
  <h2 id="s-n">Notions</h2>
  ${mapHTML(c,NARROW)}
  <div class="concepts">${c.notions.map(n=>`<div class="concept"><b>${esc(n.t)}</b><span>${esc(n.d)}</span></div>`).join('')}</div>
  <h2>Savantes et savants</h2>
  <div class="savants">${c.auteurs.map(a=>`<div class="sv">${monoSVG(a.a)}<div><b>${esc(a.a)}</b><span>${esc(a.d)}</span></div></div>`).join('')}</div>
  <h2 id="s-s">À toi de jouer</h2>${sim}
  <div class="reform"><span class="lab">Explique-le avec tes mots</span><p class="note">En trois phrases, l'idée centrale du chapitre, comme à quelqu'un qui ne l'a pas lu. Puis compare avec « À retenir ».</p>
  <textarea id="nt-${c.id}" rows="5" placeholder="L'idée centrale, c'est que…">${esc((state.notes[c.id]||{}).t||'')}</textarea>
  <div class="cta-r"><button class="btn acc" data-act="nsave" data-id="${c.id}">Enregistrer et comparer</button>${(state.notes[c.id]||{}).t?'':`<button class="btn ghost" data-act="nshow" data-id="${c.id}">Voir sans écrire</button>`}<span class="note" id="ns-${c.id}">${(state.notes[c.id]||{}).d?'Enregistré dans ton carnet.':''}</span></div></div>
  <div class="retenir ${(state.notes[c.id]||{}).t?'':'veil'}" id="rt-${c.id}"><span class="lab">À retenir</span><ul>${c.retenir.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <h2 id="s-q">Quiz</h2>
  <div>${c.quiz.map((q,k)=>quizQ(q,c.id,k)).join('')}<div class="score-row"><span id="score-${c.id}">${scoreText(c)}</span><button class="btn ghost" data-act="qreset" data-m="${c.id}">Refaire le quiz</button></div></div>
  ${masteryHTML(c)}
  <label class="chk"><input type="checkbox" data-act="chapdone" data-id="${c.id}" ${state.chap.has(c.id)?'checked':''}> Je le considère comme maîtrisé</label>
  <h2 id="s-p">Pour aller plus loin</h2>
  <div class="plus">${c.plus.map(p=>p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener"><span class="pk">${esc(p.k)}</span><b>${esc(p.t)}</b><span>${esc(p.s)}</span></a>`:`<div><span class="pk">${esc(p.k)}</span><b>${esc(p.t)}</b><span>${esc(p.s)}</span></div>`).join('')}</div>
  ${rel.length?`<h2>L'actualité liée</h2><div class="actus">${rel.map(actuCard).join('')}</div>`:''}
  ${foot}</div>`;
}
let AF='all';
function viewActu(){const discs=[...new Set(ACTU.map(x=>x.disc))];
  return `<div class="wrap" style="max-width:none"><h1 style="margin-top:34px">L'actualité <span style="color:var(--acc-ink)">scientifique</span></h1>${ornHTML('actu')}
  <p class="lead">Chaque semaine, une sélection de résultats publiés ou relayés par des revues et des institutions de recherche. Chaque fiche indique sa source primaire, son statut et ce qui reste incertain, et renvoie au chapitre concerné quand il existe.</p>
  <div class="veille">Dernière mise à jour : <b>${esc(fdate(window.ACTU_MAJ||''))}</b>. Sources suivies : Nature, Science, Nature Physics, Science Advances, Physical Review, CNRS, CEA, Inserm, ESA, NASA, NIST, Quanta Magazine, et les communiqués des universités. Une tâche programmée ajoute chaque semaine de nouvelles fiches et republie le site.</div>
  <div class="afilters" role="group" aria-label="Filtrer par discipline"><button type="button" data-af="all" aria-pressed="${AF==='all'}">Tout</button><button type="button" data-af="mod" aria-pressed="${AF==='mod'}">Liées aux modules</button>${discs.map(d=>`<button type="button" data-af="${esc(d)}" aria-pressed="${AF===d}">${esc(d)}</button>`).join('')}</div>
  <div class="actus" id="aList">${actuList()}</div></div>`;}
function actuList(){const L=ACTU.filter(x=>AF==='all'||(AF==='mod'?!!x.mod:x.disc===AF));return L.length?L.map(actuCard).join(''):'<p class="note">Aucune fiche pour ce filtre.</p>';}

/* glossaire */
const GL_AUT=()=>[...new Set(ALLCH.flatMap(c=>(c.auteurs||[]).map(a=>a.a.replace(/\s*\(.*$/,''))))];
function glAll(){const out=[];const A=GL_AUT();
  ALLCH.filter(c=>!c.soon).forEach(c=>{const m=modById(c.mid);
    c.notions.forEach(n=>{const W=new Set(norm(n.t+' '+n.d).split(' ').filter(w=>w.length>4));
      const best=(arr,get)=>{let b=null,s=0;arr.forEach(x=>{const t=norm(get(x));let k=0;W.forEach(w=>{if(t.includes(w))k++;});if(k>s){s=k;b=x;}});return b;};
      const par=best(c.synthese,x=>x), cit=best(c.textes,x=>x.t)||best(c.formules.map(f=>({t:f.f+' : '+f.d,ref:'Énoncé clé'})),x=>x.t)||{t:c.formules[0].f+' : '+c.formules[0].d,ref:'Énoncé clé du chapitre '+c.num};
      const blob=' '+norm(c.titre+' '+n.t+' '+n.d+' '+(par||''))+' ';
      const auts=A.filter(a=>{const last=norm(a).split(' ').pop();return blob.includes(' '+last+' ');});
      out.push({t:n.t,d:n.d,mid:m.id,mc:m.court,th:m.parts[c.p],auts,ch:c,par,cit});});});
  return out.sort((a,b)=>a.t.localeCompare(b.t,'fr'));}
let gl={q:'',m:'all',th:'all',a:'all'},GL=null;
function viewGloss(){GL=glAll();const ths=[...new Set(GL.map(x=>x.th))],auts=[...new Set(GL.flatMap(x=>x.auts))].sort((a,b)=>a.localeCompare(b,'fr'));
  const sel=(id,lab,opts,v)=>`<label class="glsel"><span>${lab}</span><select id="${id}">${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===v?'selected':''}>${esc(o[1])}</option>`).join('')}</select></label>`;
  const cov=Math.round(100*GL.filter(x=>x.cit).length/Math.max(1,GL.length));
  return `<div class="wrap" style="max-width:none"><h1 style="margin-top:34px">Glossaire</h1>${ornHTML('glossaire')}
  <p class="lead">${GL.length} notions, chacune avec sa définition, son passage dans le module et un énoncé clé sourcé (couverture : ${cov} %).</p>
  <div class="glbar"><input class="search" type="text" id="glQ" placeholder="Chercher une notion" aria-label="Chercher une notion" value="${esc(gl.q)}">
  ${sel('glM','Module',[['all','Tous']].concat(MODS.map(m=>[m.id,m.court])),gl.m)}${sel('glT','Thème',[['all','Tous']].concat(ths.map(t=>[t,t])),gl.th)}${sel('glA','Savant·e',[['all','Tous']].concat(auts.map(a=>[a,a])),gl.a)}</div>
  <p class="note" id="glN"></p><div id="glList"></div></div>`;}
function glDraw(){const n=norm(gl.q||'');const L=(GL||glAll()).filter(x=>(gl.m==='all'||x.mid===gl.m)&&(gl.th==='all'||x.th===gl.th)&&(gl.a==='all'||x.auts.includes(gl.a))&&(!n||norm(x.t+' '+x.d).includes(n)));
  $('#glN').textContent=L.length+' notion'+(L.length>1?'s':'');
  $('#glList').innerHTML=L.length?L.map(x=>`<details class="gl-card"><summary><b>${esc(x.t)}</b><span class="gl-tags"><span>${esc(x.mc)}</span><span>${esc(x.th)}</span></span><span class="gl-d">${esc(x.d)}</span></summary><div class="gl-body">
  ${x.par?`<h4>Dans le module</h4><p>${esc(x.par)}</p>`:''}${x.cit?`<h4>Énoncé clé</h4><blockquote>${esc(x.cit.t)}</blockquote><p class="gl-ref">${x.cit.url?`<a href="${esc(x.cit.url)}" target="_blank" rel="noopener">${esc(x.cit.ref)}</a>`:esc(x.cit.ref)}</p>`:''}
  ${x.auts.length?`<h4>Savant·es</h4><p>${x.auts.map(a=>`<button class="gl-a" data-act="gla" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</p>`:''}
  <a class="btn ghost" href="#${x.ch.id}">${esc(x.ch.num)} · ${esc(ft(x.ch))} →</a></div></details>`).join(''):'<p class="note">Aucune notion ne correspond à ces filtres.</p>';}
function viewSources(){const ch=ALLCH.filter(c=>!c.soon);
  return `<div class="wrap"><h1 style="margin-top:34px">Sources</h1>${ornHTML('sources')}<p class="lead">Toutes les références utilisées, avec un lien vers la source quand elle est en ligne. Les articles originaux et les encyclopédies académiques sont privilégiés.</p>
  ${ch.map(c=>{const seen=new Set();const items=[...c.textes.map(t=>({t:t.ref,u:t.url})),...c.experiences.map(x=>({t:x.ref,u:x.url})),...c.plus.filter(p=>p.url).map(p=>({t:p.t+' · '+p.s,u:p.url}))].filter(x=>{const k=x.t+x.u;if(seen.has(k))return false;seen.add(k);return true;});
    return `<h2>${esc(c.num)} · ${esc(ft(c))}</h2><ul class="srcl">${items.map(x=>`<li>${x.u?`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`:esc(x.t)}</li>`).join('')}</ul>`;}).join('')}
  <h2>Actualité</h2><ul class="srcl">${ACTU.map(a=>`<li>${esc(a.titre)}<span>${a.src.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(' · ')}</span></li>`).join('')}</ul></div>`;}
function viewMethode(){return `<div class="wrap"><h1 style="margin-top:34px">Comment lire ce site</h1>${ornHTML('methode')}
  <p class="lead">Chaque chapitre raconte l'histoire d'un problème, montre comment on sait ce qu'on sait, puis expose ce qui reste ouvert.</p>
  <h2>Quatre statuts</h2><div class="debats">${[['etabli','Confirmé par des expériences indépendantes et reproductibles, ou démontré à l\'intérieur de la théorie.'],['probable','Fortement soutenu par les données, mais pas encore consolidé par des confirmations indépendantes.'],['debattu','Les spécialistes ne sont pas d\'accord : le site présente les positions et leurs arguments.'],['speculatif','Hypothèse cohérente mais sans confirmation expérimentale.']].map(s=>`<div class="debat">${stTag(s[0])}<p style="margin-top:8px">${s[1]}</p></div>`).join('')}</div>
  <h2>Les sources</h2><p>Les énoncés et citations renvoient aux articles originaux, aux encyclopédies académiques (Stanford Encyclopedia of Philosophy), aux cours de référence en accès libre et aux institutions de recherche. Les citations sont courtes et vérifiées mot pour mot. Les chiffres calculés sur la plateforme sont signalés comme tels.</p>
  <h2>Les images</h2><p>Toutes les illustrations sont des dessins faits pour le site, à partir des expériences et des modèles décrits. Les savantes et savants sont représentés par un monogramme, jamais par un portrait.</p>
  <h2>La veille</h2><p>Une tâche programmée parcourt chaque semaine les publications et communiqués des revues et des institutions, ajoute des fiches sourcées et republie le site.</p></div>`;}

/* ---------- routeur ---------- */
function route(){
  let r=(location.hash||'#home').slice(1);const main=$('#main');let html;const wantK=r==='kiosque';
  const m=modById(r),c=chapById(r);
  if(c)CUR=c.mid;else if(m)CUR=m.id;
  document.body.dataset.mod=CUR;
  if(m)html=viewModule(m);else if(c)html=viewChapter(c);else if(r==='actu')html=viewActu();else if(r==='glossaire')html=viewGloss();else if(r==='sources')html=viewSources();else if(r==='methode')html=viewMethode();else if(r==='revision')html=viewRevision();else if(r==='carnet')html=viewCarnet();else{r='home';html=viewHome();}
  main.innerHTML=html;renderSide(r);
  if(r==='glossaire')glDraw();
  if(c&&!c.soon&&window.SIMS&&SIMS[c.sim])SIMS[c.sim].init();
  if(c&&!c.soon){restoreQuiz(c);if(state.last.any!==c.id){state.last.any=c.id;save();}}
  document.title=(c?c.titre+' · ':m?m.titre+' · ':r==='actu'?'Actualité · ':r==='glossaire'?'Glossaire · ':r==='revision'?'Révisions · ':r==='carnet'?'Carnet · ':'')+'Aleph';
  window.scrollTo(0,0);main.focus({preventScroll:true});closeMenu();
  if(wantK){const k=document.getElementById('kiosque');if(k)k.scrollIntoView();}
}
function rerender(){const y=window.scrollY;route();window.scrollTo(0,y);}
function restoreQuiz(c){c.quiz.forEach((q,i)=>{const v=state.quiz[`${c.id}-${i}`];if(v===undefined)return;const box=$(`.quiz-q[data-key="${c.id}-${i}"]`);if(!box)return;$$('.opt',box).forEach(b=>{b.disabled=true;if(+b.dataset.o===q.r)b.classList.add('good');});$('.expl',box).classList.add('show');});}

/* ---------- événements ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act],[data-scroll],[data-af]');if(!t)return;
  if(t.dataset.scroll){e.preventDefault();const el=document.getElementById(t.dataset.scroll);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('hl');setTimeout(()=>el.classList.remove('hl'),1600);}return;}
  if(t.dataset.af){AF=t.dataset.af;$$('[data-af]').forEach(b=>b.setAttribute('aria-pressed',b===t?'true':'false'));$('#aList').innerHTML=actuList();return;}
  const act=t.dataset.act;
  if(act==='opt'){const box=t.closest('.quiz-q'),key=box.dataset.key,ok=+t.dataset.o===+t.dataset.r;$$('.opt',box).forEach(b=>{b.disabled=true;if(+b.dataset.o===+t.dataset.r)b.classList.add('good');});if(!ok)t.classList.add('bad');$('.expl',box).classList.add('show');state.quiz[key]=ok;enroll(key);save();const id=key.replace(/-\d+$/,''),c=chapById(id),el=$('#score-'+id);if(c&&el)el.textContent=scoreText(c);const mt=$('#mt-'+id);if(c&&mt)mt.outerHTML=masteryHTML(c);renderSide(id);}
  else if(act==='qreset'){const id=t.dataset.m,c=chapById(id);Object.keys(state.quiz).forEach(k=>{if(k.startsWith(id+'-'))delete state.quiz[k];});save();$$('.quiz-q').forEach(q=>{$$('.opt',q).forEach(b=>{b.disabled=false;b.classList.remove('good','bad');});$('.expl',q).classList.remove('show');});$('#score-'+id).textContent=scoreText(c);}
  else if(act==='ropt'){const box=t.closest('.quiz-q'),key=box.dataset.key,ok=+t.dataset.o===+t.dataset.r;if(!RVS||RVS.done[key]!==undefined)return;RVS.done[key]=+t.dataset.o;review(key,ok);
    $$('.opt',box).forEach(b=>{b.disabled=true;if(+b.dataset.o===+t.dataset.r)b.classList.add('good');});if(!ok)t.classList.add('bad');$('.expl',box).classList.add('show');
    const left=RVS.keys.filter(k=>RVS.done[k]===undefined).length,h=$('#rvHead');if(h)h.innerHTML=left?`<b>${left} question${left>1?'s':''}</b> à faire dans cette session.`:'<b>Session terminée.</b> Les questions réussies reviendront plus tard, les autres dès demain.';renderSide('revision');}
  else if(act==='nsave'){const id=t.dataset.id,v=($('#nt-'+id)||{}).value||'';state.notes[id]={t:v.trim(),d:Date.now()};if(!v.trim())delete state.notes[id];save();const rt=$('#rt-'+id);if(rt){rt.classList.remove('veil');rt.scrollIntoView({behavior:'smooth',block:'center'});}const nb=$(`[data-act=nshow][data-id="${id}"]`);if(nb&&v.trim())nb.remove();const ns=$('#ns-'+id);if(ns)ns.textContent=v.trim()?'Enregistré dans ton carnet. Compare avec « À retenir » ci-dessous.':'';}
  else if(act==='nshow'){const rt=$('#rt-'+t.dataset.id);if(rt)rt.classList.remove('veil');t.remove();}
  else if(act==='gla'){gl.a=t.dataset.a;gl.m='all';$('#glA').value=gl.a;$('#glM').value='all';glDraw();window.scrollTo({top:0,behavior:'smooth'});}
});
document.addEventListener('change',e=>{const t=e.target;
  if(t.matches('[data-act=chapdone]')){const id=t.dataset.id;t.checked?state.chap.add(id):state.chap.delete(id);save();renderSide(id);}
  else if(t.id==='glM'){gl.m=t.value;glDraw();}else if(t.id==='glT'){gl.th=t.value;glDraw();}else if(t.id==='glA'){gl.a=t.value;glDraw();}});
document.addEventListener('input',e=>{if(e.target.id==='glQ'){gl.q=e.target.value;glDraw();}});
function closeMenu(){$('#sidebar').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');}
$('#menuBtn').addEventListener('click',()=>{const o=$('#sidebar').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o);});
$('#scrim').addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('hashchange',route);
window.addEventListener('resize',()=>{const n=narrow(),c=covStack();if(n!==NARROW||c!==COVS){NARROW=n;COVS=c;rerender();}});

/* thème clair / sombre */
{const modes=['auto','light','dark'],lbl={auto:'Auto',light:'Clair',dark:'Sombre'};let md=store.get('mode')||'auto';
 const apply=()=>{if(md==='auto')delete document.documentElement.dataset.mode;else document.documentElement.dataset.mode=md;$('#modeLbl').textContent=lbl[md];};apply();
 $('#modeBtn').addEventListener('click',()=>{md=modes[(modes.indexOf(md)+1)%3];store.set('mode',md);apply();});}
route();
})();

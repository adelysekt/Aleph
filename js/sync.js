
/* Synchronisation autonome par Supabase (connexion par adresse mail et mot de passe).
   Inactif tant que window.SUPA (config.js) n'est pas renseigné : la version Claude n'est pas concernée. */
(function(){
  const C = window.SUPA;
  if(!C || !C.url || !C.key){ return; }
  const URL0 = C.url.replace(/\/$/,''), KEY = C.key, SK = 'ordresG:session', TB = C.table || 'aleph_progress';
  let sess = (()=>{ try{ return JSON.parse(localStorage.getItem(SK)||'null'); }catch(e){ return null; } })();
  const keep = s => { sess = s; try{ s ? localStorage.setItem(SK, JSON.stringify(s)) : localStorage.removeItem(SK); }catch(e){} };
  const H = (extra) => Object.assign({ apikey: KEY, 'Content-Type': 'application/json' }, extra||{});

  async function auth(path, body){
    const r = await fetch(URL0 + '/auth/v1/' + path, { method:'POST', headers:H(), body:JSON.stringify(body) });
    const j = await r.json().catch(()=>({}));
    if(!r.ok) throw Object.assign(new Error(j.msg || j.error_description || j.message || ('Erreur ' + r.status)), { status:r.status });
    return j;
  }
  function stamp(j){ return { access:j.access_token, refresh:j.refresh_token, exp:(j.expires_at ? j.expires_at*1000 : Date.now() + (j.expires_in||3600)*1000), uid:(j.user&&j.user.id)||(sess&&sess.uid), email:(j.user&&j.user.email)||(sess&&sess.email) }; }
  async function refresh(){
    if(!sess || !sess.refresh) throw new Error('no session');
    const j = await auth('token?grant_type=refresh_token', { refresh_token: sess.refresh });
    keep(stamp(j)); return sess;
  }
  async function token(){
    if(!sess) throw Object.assign(new Error('no session'), { status:401 });
    if(Date.now() > sess.exp - 60000){
      try{ await refresh(); }
      catch(e){ if(e.status >= 400 && e.status < 500){ keep(null); } throw Object.assign(e, { status: e.status||0 }); }
    }
    return sess.access;
  }
  async function rest(method, path, body, prefer){
    for(let attempt=0; attempt<2; attempt++){
      const tk = await token();
      const r = await fetch(URL0 + '/rest/v1/' + path, { method, headers:H(Object.assign({ Authorization:'Bearer ' + tk }, prefer ? { Prefer:prefer } : {})), body: body ? JSON.stringify(body) : undefined });
      if(r.status === 401 && attempt === 0){ try{ await refresh(); continue; }catch(e){ keep(null); throw Object.assign(new Error('session'), { status:401 }); } }
      if(!r.ok){ const j = await r.json().catch(()=>({})); throw Object.assign(new Error((j.code ? j.code + ' : ' : '') + (j.message || ('Erreur ' + r.status))), { status:r.status }); }
      return r.status === 204 ? null : r.json().catch(()=>null);
    }
  }
  /* même interface que la base Claude : doc(k).set(obj) et get() */
  const base = {
    doc: k => ({ set: obj => rest('POST', TB + '?on_conflict=user_id,grp', [{ user_id: sess.uid, grp: k, data: obj, t: obj.t || Date.now() }], 'resolution=merge-duplicates,return=minimal') }),
    get: async () => { const rows = await rest('GET', TB + '?select=grp,data,t') || []; return { docs: rows.map(r => ({ id:r.grp, exists:true, data:()=>Object.assign({}, r.data, { t:r.t }) })) }; }
  };

  /* lien de réinitialisation du mot de passe (#access_token=…&type=recovery) */
  let recovery=null;
  (function(){
    const h=location.hash||'';
    if(/access_token=/.test(h) && /type=recovery/.test(h)){
      const q=new URLSearchParams(h.slice(1));
      recovery={ access:q.get('access_token'), refresh:q.get('refresh_token') };
      try{ history.replaceState(null,'',location.pathname+location.search+'#home'); }catch(e){ location.hash='#home'; }
    }
  })();

  /* fenêtre de connexion */
  function dialog(){
    let d = document.getElementById('loginDlg');
    if(!d){
      d = document.createElement('dialog'); d.id = 'loginDlg'; d.className = 'login';
      document.body.appendChild(d);
      d.addEventListener('click', e => { if(e.target === d) d.close(); });
    }
    return d;
  }
  function step(html){ const d = dialog(); d.innerHTML = `<form method="dialog" class="login-in">${html}</form>`; if(!d.open) d.showModal(); return d; }
  const esc2 = x => String(x||'').replace(/[<>&"]/g,'');
  function askLogin(msg){
    const d = step(`<div class="kicker">Synchronisation</div><h2>Se connecter</h2>
      <p>${msg || 'Connecte-toi une fois sur cet appareil : ta progression sera ensuite la même partout.'}</p>
      <label for="lgMail">Adresse mail</label><input id="lgMail" type="email" autocomplete="username" required value="${esc2((sess&&sess.email)||C.email)}">
      <label for="lgPass">Mot de passe</label><input id="lgPass" type="password" autocomplete="current-password" required>
      <p class="lg-msg" id="lgMsg" role="status"></p>
      <div class="lg-act"><button class="btn ghost" value="cancel" formnovalidate>Plus tard</button><button class="btn" id="lgOk" value="ok">Se connecter</button></div>`);
    const m = d.querySelector('#lgMsg');
    d.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{ m.textContent=''; }));
    setTimeout(()=>{ const i=d.querySelector(d.querySelector('#lgMail').value?'#lgPass':'#lgMail'); i&&i.focus(); }, 50);
    d.querySelector('#lgOk').addEventListener('click', async e => {
      e.preventDefault(); const email = d.querySelector('#lgMail').value.trim(), password = d.querySelector('#lgPass').value;
      if(!/^\S+@\S+\.\S+$/.test(email)){ m.textContent = 'Adresse mail invalide.'; return; }
      if(!password){ m.textContent = 'Indique ton mot de passe.'; return; }
      m.textContent = 'Connexion…';
      try{ const j = await auth('token?grant_type=password', { email, password }); keep(stamp(j)); d.close(); window.__syncStart && window.__syncStart(base); }
      catch(err){ m.textContent = navigator.onLine === false ? 'Pas de connexion pour le moment.' : (err.status === 400 || err.status === 401 ? 'Adresse ou mot de passe incorrect.' : (err.status === 429 ? 'Trop de tentatives : attends une minute.' : 'Connexion impossible : ' + err.message)); }
    });
  }
  function askNewPassword(){
    const d = step(`<div class="kicker">Synchronisation</div><h2>Nouveau mot de passe</h2>
      <p>Choisis ton nouveau mot de passe (au moins 8 caractères).</p>
      <label for="lgNew">Nouveau mot de passe</label><input id="lgNew" type="password" autocomplete="new-password" minlength="8" required>
      <p class="lg-msg" id="lgMsg" role="status"></p>
      <div class="lg-act"><button class="btn" id="lgOk" value="ok">Enregistrer</button></div>`);
    const m = d.querySelector('#lgMsg');
    d.querySelector('#lgOk').addEventListener('click', async e => {
      e.preventDefault(); const pw = d.querySelector('#lgNew').value;
      if(pw.length < 8){ m.textContent = 'Au moins 8 caractères.'; return; }
      m.textContent = 'Enregistrement…';
      try{
        const r = await fetch(URL0 + '/auth/v1/user', { method:'PUT', headers:H({ Authorization:'Bearer ' + recovery.access }), body:JSON.stringify({ password: pw }) });
        const u = await r.json().catch(()=>({})); if(!r.ok) throw new Error(u.msg || u.message || ('Erreur ' + r.status));
        recovery = null; askLogin('Mot de passe modifié. Connecte-toi avec le nouveau.');
      }catch(err){ m.textContent = 'Échec : ' + err.message + '. Le lien a peut-être expiré : redemande-en un depuis Supabase.'; }
    });
  }
  function account(){
    const d = step(`<div class="kicker">Synchronisation</div><h2>Ton compte</h2>
      <p>Connectée avec <b>${(sess&&sess.email||'').replace(/[<>&"]/g,'')}</b>. Ta progression est enregistrée automatiquement et se retrouve sur tous les appareils où tu te connectes.</p>
      <div class="lg-act"><button class="btn ghost" id="lgOut">Se déconnecter de cet appareil</button><button class="btn" value="ok">Fermer</button></div>`);
    d.querySelector('#lgOut').addEventListener('click', async e => {
      e.preventDefault();
      try{ await fetch(URL0 + '/auth/v1/logout', { method:'POST', headers:H({ Authorization:'Bearer ' + sess.access }) }); }catch(err){}
      keep(null); d.close(); window.__syncStop && window.__syncStop();
    });
  }

  window.SUPA_SYNC = {
    base: () => sess ? base : null,
    signedIn: () => !!sess,
    open: () => recovery ? askNewPassword() : (sess ? account() : askLogin())
  };
  if(recovery){ setTimeout(askNewPassword, 300); }
})();


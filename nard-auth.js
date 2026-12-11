/* Nard Club — comptes joueurs et base de données (Firebase) pour la version publique du site. */
(function(){
  'use strict';
  const cfg = window.NARD_FIREBASE;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const N = window.NARD = { enabled:false, user:null, name:null };
  if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

  const STAR = '<svg viewBox="-2 -2 104 104" width="54" height="54" aria-hidden="true"><polygon points="50.0,2.0 59.2,27.8 83.9,16.1 72.2,40.8 98.0,50.0 72.2,59.2 83.9,83.9 59.2,72.2 50.0,98.0 40.8,72.2 16.1,83.9 27.8,59.2 2.0,50.0 27.8,40.8 16.1,16.1 40.8,27.8" fill="#0F6E70" stroke="#D9B86E" stroke-width="1.4" stroke-linejoin="round"/><rect x="36" y="36" width="28" height="28" transform="rotate(45 50 50)" fill="#D9A520"/><polygon points="50.0,41.0 51.7,45.8 56.4,43.6 54.2,48.3 59.0,50.0 54.2,51.7 56.4,56.4 51.7,54.2 50.0,59.0 48.3,54.2 43.6,56.4 45.8,51.7 41.0,50.0 45.8,48.3 43.6,43.6 48.3,45.8" fill="#F6EEDC"/></svg>';
  const CSS = `
.nauth{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:18px;background:rgba(4,7,6,.78);backdrop-filter:blur(6px)}
.nauth[hidden]{display:none!important}
.nacard{position:relative;width:min(420px,100%);max-height:calc(100dvh - 36px);overflow:auto;background:linear-gradient(180deg,#141d19,#0d1311);border:1px solid rgba(217,184,110,.28);border-radius:22px;padding:26px 22px 20px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.nacard h2{font-family:var(--serif,Georgia,serif);font-size:30px;margin:8px 0 4px;color:#f4e8c9}
.nacard p{margin:0 0 14px;color:var(--mut,#9aa59f);font-size:14.5px;line-height:1.45}
.nacard form{display:grid;gap:9px;margin:0 0 6px}
.nacard input{width:100%;box-sizing:border-box;min-height:46px;border-radius:12px;border:1px solid rgba(217,184,110,.25);background:#0a0f0d;color:#f4e8c9;font:inherit;font-size:16px;padding:0 14px}
.nacard input:focus{outline:2px solid #D9B86E;outline-offset:1px}
.nacard button.nab{width:100%;min-height:48px;border-radius:13px;font:inherit;font-weight:700;font-size:15.5px;cursor:pointer;border:1px solid rgba(217,184,110,.3);background:#18221e;color:#f4e8c9}
.nacard button.nab.pri{background:linear-gradient(180deg,#e6c77c,#c9a24f);color:#1a1408;border-color:transparent}
.nacard button.nab.danger{background:#5a1f1b;border-color:#93332d;color:#ffe9e4}
.nacard .nasep{display:flex;align-items:center;gap:10px;margin:14px 0 10px;color:var(--mut,#9aa59f);font-size:12.5px}.nacard .nasep:before,.nacard .nasep:after{content:"";flex:1;height:1px;background:rgba(217,184,110,.18)}
.nacard .nasmall{font-size:13px;margin:10px 0 0}.nacard a{color:#e6c77c}
.nacard .namsg{min-height:1.2em;color:#f0a39b;font-size:13.5px;margin:8px 0 0}.nacard .namsg.ok{color:#7fd1c4}
.nacard .nax{position:absolute;top:10px;right:12px;width:38px;height:38px;border-radius:50%;border:0;background:transparent;color:#9aa59f;font-size:24px;cursor:pointer}
.nacard .naguest{margin-top:12px;background:none;border:0;color:var(--mut,#9aa59f);text-decoration:underline;text-underline-offset:4px;font:inherit;font-size:14px;cursor:pointer}
.nacard .nalegal{font-size:12px;margin:14px 0 0}
.nacc h3{margin:0 0 6px}.nacc .nacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.nacc .nacts button{min-height:42px;padding:0 14px}.nacc .nacts .danger{color:#f0a39b}.nacc .nasmall{font-size:13px;margin:12px 0 0}.nacc a{color:#e6c77c}
.natoast{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:90;max-width:min(92vw,460px);background:#18221e;border:1px solid rgba(217,184,110,.3);color:#f4e8c9;padding:12px 16px;border-radius:14px;font-size:14.5px;box-shadow:0 12px 40px rgba(0,0,0,.5)}
.ninst{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 12px 12px 14px;border:1px solid rgba(217,184,110,.3);border-radius:16px;background:linear-gradient(90deg,rgba(15,110,112,.22),rgba(217,184,110,.08))}
.ninst img{width:46px;height:46px;border-radius:11px;flex:none}
.ninst .t{flex:1;min-width:0}.ninst .t b{display:block;color:#f4e8c9;font-size:15px}.ninst .t span{display:block;color:var(--mut,#9aa59f);font-size:13px;line-height:1.35}
.ninst .go{flex:none;min-height:40px;padding:0 16px}.ninst .x{flex:none;width:32px;height:32px;border:0;background:none;color:var(--mut,#9aa59f);font-size:22px;cursor:pointer}
.nacard ol{text-align:left;margin:4px 0 14px;padding-left:22px;color:#d6d0bf;line-height:1.55}.nacard ol li{margin:6px 0}`;
  let overlay, nameBox, delBox, toastEl;
  function mount(){
    if (overlay) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const wrap = document.createElement('div');
    wrap.innerHTML = `
<div class="nauth" id="nauth" hidden role="dialog" aria-modal="true" aria-labelledby="natitle"><div class="nacard">
  <button class="nax" id="naclose" aria-label="Fermer">×</button>${STAR}
  <h2 id="natitle">Entre au club</h2>
  <p id="nasub">Un compte pour jouer en ligne, entrer au classement et garder tes statistiques.</p>
  <button class="nab pri" id="nagoogle" type="button">Continuer avec Google</button>
  <div class="nasep">ou avec ton e-mail</div>
  <form id="naform" novalidate>
    <input type="email" id="naemail" autocomplete="email" placeholder="Adresse e-mail" required>
    <input type="password" id="napass" autocomplete="current-password" placeholder="Mot de passe (6 caractères min.)" minlength="6" required>
    <button class="nab" type="submit" id="nasubmit">Se connecter</button>
  </form>
  <p class="nasmall"><a href="#" id="naswitch">Pas encore de compte ? Crée-le ici</a> · <a href="#" id="naforgot">Mot de passe oublié</a></p>
  <p class="namsg" id="namsg" role="status"></p>
  <button class="naguest" id="naguest" type="button">Continuer sans compte (contre l’IA seulement)</button>
  <p class="nalegal">En créant un compte, tu acceptes les <a href="legal.html#conditions" target="_blank" rel="noopener">conditions d’utilisation</a> et la <a href="legal.html#confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>.</p>
</div></div>
<div class="nauth" id="nname" hidden role="dialog" aria-modal="true" aria-labelledby="nntitle"><div class="nacard">${STAR}
  <h2 id="nntitle">Ton nom de joueur</h2>
  <p>C’est ce nom que les autres joueurs verront dans le classement et pendant les parties.</p>
  <form id="nnform" novalidate><input id="nninput" maxlength="20" autocomplete="nickname" placeholder="Ton pseudo"><button class="nab pri" type="submit">Valider</button></form>
  <p class="namsg" id="nnmsg" role="status"></p>
</div></div>
<div class="nauth" id="ndel" hidden role="dialog" aria-modal="true" aria-labelledby="ndtitle"><div class="nacard">
  <button class="nax" id="ndclose" aria-label="Fermer">×</button>
  <h2 id="ndtitle">Supprimer ton compte ?</h2>
  <p>Ton profil, ton pseudo, ton classement et tes statistiques seront effacés. Les parties déjà jouées restent dans l’historique de tes adversaires, sans ton nom. C’est définitif.</p>
  <form id="ndform" novalidate><input type="password" id="ndpass" autocomplete="current-password" placeholder="Ton mot de passe, pour confirmer" hidden><button class="nab danger" type="submit" id="ndgo">Supprimer définitivement</button></form>
  <p class="namsg" id="ndmsg" role="status"></p>
</div></div>`;
    document.body.appendChild(wrap);
    overlay = document.getElementById('nauth'); nameBox = document.getElementById('nname'); delBox = document.getElementById('ndel');
  }
  function toast(t){
    mount(); if (!toastEl){ toastEl = document.createElement('div'); toastEl.className = 'natoast'; toastEl.setAttribute('role','status'); document.body.appendChild(toastEl) }
    toastEl.textContent = t; toastEl.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { toastEl.hidden = true }, 4200);
  }
  function accountHTML(){
    const legal = (isStandalone() ? '' : '<p class="nasmall"><a href="#" id="accinst">Installer l’appli sur cet appareil</a></p>') + '<p class="nasmall"><a href="legal.html" target="_blank" rel="noopener">Mentions légales, confidentialité et conditions</a></p>';
    if (N.user) return `<div class="card nacc" style="margin-top:16px"><h3>Mon compte</h3><p class="mut" style="margin:0">Connecté en tant que <b>${esc(N.name || 'Joueur')}</b>${N.user.email ? ' · ' + esc(N.user.email) : ''}</p><div class="nacts"><button id="accname">Changer de nom</button><button id="accout">Se déconnecter</button><button id="accdel" class="danger">Supprimer mon compte</button></div>${legal}</div>`;
    return `<div class="card nacc" style="margin-top:16px"><h3>Compte</h3><p class="mut" style="margin:0">Tu joues sans compte : tes parties contre l’IA restent sur cet appareil.</p><div class="nacts"><button class="pri" id="accin">Se connecter ou créer un compte</button></div>${legal}</div>`;
  }
  N.accountHTML = accountHTML;
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f };
  N.bindAccount = () => { on('accinst', e => { e.preventDefault(); N.install() }); on('accin', () => N.login()); on('accout', () => N.logout()); on('accname', () => N.askName(N.name, true)); on('accdel', () => N.confirmDelete()) };


  /* ---------- installer l'appli (écran d'accueil) ---------- */
  let installEvt = null;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMobile = isIOS || /android/i.test(navigator.userAgent);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; showInstall() });
  addEventListener('appinstalled', () => { installEvt = null; const b = document.getElementById('ninst'); if (b) b.remove(); toast('Nard Club est installé sur ton écran d’accueil.') });
  function installHelp(){
    mount(); let box = document.getElementById('ninsthelp');
    if (!box){ box = document.createElement('div'); box.className = 'nauth'; box.id = 'ninsthelp'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); document.body.appendChild(box) }
    const steps = isIOS
      ? '<ol><li>Touche le bouton <b>Partager</b> de ton navigateur (le carré avec une flèche vers le haut).</li><li>Fais défiler et touche <b>Sur l’écran d’accueil</b>.</li><li>Touche <b>Ajouter</b> : l’icône Nard Club apparaît avec tes autres applis.</li></ol>'
      : '<ol><li>Ouvre le <b>menu</b> de ton navigateur (les trois points ⋮).</li><li>Touche <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.</li><li>Confirme : l’icône Nard Club apparaît avec tes autres applis.</li></ol>';
    box.innerHTML = `<div class="nacard"><button class="nax" aria-label="Fermer">×</button>${STAR}<h2>Installer Nard Club</h2><p>En trois gestes, Nard Club s’ouvre comme une appli : en plein écran, depuis ton écran d’accueil.</p>${steps}<button class="nab pri" type="button">J’ai compris</button></div>`;
    box.hidden = false; box.querySelectorAll('.nax,.nab').forEach(b => b.onclick = () => { box.hidden = true });
  }
  N.install = async () => {
    if (installEvt){ installEvt.prompt(); try { await installEvt.userChoice } catch (e) {} installEvt = null; return }
    installHelp();
  };
  function showInstall(){
    if (isStandalone()) return;
    let hidden = false; try { hidden = localStorage.getItem('nard.installHide') === '1' } catch (e) {}
    if (hidden || !(installEvt || isMobile)) return;
    const host = document.getElementById('v-jouer'); if (!host || document.getElementById('ninst')) return;
    mount();
    const b = document.createElement('div'); b.className = 'ninst'; b.id = 'ninst';
    b.innerHTML = '<img src="icons/icon-192.png" alt=""><div class="t"><b>Nard Club sur ton téléphone</b><span>Plein écran, sur ton écran d’accueil, même hors connexion.</span></div><button class="pri go" type="button">Installer</button><button class="x" type="button" aria-label="Masquer">×</button>';
    host.prepend(b);
    b.querySelector('.go').onclick = () => N.install();
    b.querySelector('.x').onclick = () => { b.remove(); try { localStorage.setItem('nard.installHide', '1') } catch (e) {} };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showInstall); else showInstall();
  /* ---------- sans configuration : jeu contre l'IA seulement ---------- */
  if (!cfg || !window.firebase){
    if (!(window.claude && window.claude.use)) window.claude = { use: async () => null };
    const why = cfg ? 'Connexion au club impossible. Vérifie ton réseau puis recharge la page.' : 'Le jeu en ligne ouvre très bientôt. En attendant, défie l’IA !';
    N.login = () => toast(why); N.logout = () => {}; N.askName = () => {}; N.confirmDelete = () => {};
    N.accountHTML = () => `<div class="card nacc" style="margin-top:16px"><h3>Compte</h3><p class="mut" style="margin:0">${esc(why)}</p><p class="nasmall"><a href="legal.html" target="_blank" rel="noopener">Mentions légales, confidentialité et conditions</a></p></div>`;
    return;
  }

  /* ---------- Firebase ---------- */
  firebase.initializeApp(cfg);
  const auth = firebase.auth(), fs = firebase.firestore();
  try { fs.settings({ ignoreUndefinedProperties: true }) } catch (e) {}
  N.enabled = true;
  let resolveUser; const userP = new Promise(r => { resolveUser = r });
  let booted = false;
  const defaultName = u => ((u.displayName || '').trim().split(/\s+/)[0] || (u.email || '').split('@')[0] || 'Joueur').replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 20) || 'Joueur';
  const ERR = {
    'auth/invalid-credential':'E-mail ou mot de passe incorrect.','auth/wrong-password':'E-mail ou mot de passe incorrect.','auth/user-not-found':'Aucun compte avec cet e-mail. Crée-le avec le lien ci-dessous.',
    'auth/email-already-in-use':'Un compte existe déjà avec cet e-mail : connecte-toi.','auth/weak-password':'Choisis un mot de passe d’au moins 6 caractères.','auth/invalid-email':'Adresse e-mail invalide.',
    'auth/missing-password':'Entre ton mot de passe.','auth/too-many-requests':'Trop de tentatives. Réessaie dans quelques minutes.','auth/network-request-failed':'Connexion impossible. Vérifie ton réseau.',
    'auth/unauthorized-domain':'Ce site n’est pas encore autorisé pour la connexion. Réessaie un peu plus tard.','auth/popup-closed-by-user':'','auth/cancelled-popup-request':'',
    'auth/operation-not-allowed':'Ce mode de connexion n’est pas encore activé.','auth/requires-recent-login':'Par sécurité, reconnecte-toi puis recommence.'
  };
  const errText = e => (e && e.code in ERR) ? ERR[e.code] : 'Ça n’a pas marché. Réessaie dans un instant.';

  auth.onAuthStateChanged(async u => {
    if (booted){ if (!!u !== !!N.user) location.reload(); return }
    booted = true; N.user = u;
    if (u){
      try { const s = await fs.doc('names/' + u.uid).get(); N.name = s.exists && s.data().name || null } catch (e) {}
      if (!N.name) await N.askName(defaultName(u), false);
    }
    resolveUser(u);
    if (!u){ let seen = false; try { seen = localStorage.getItem('nard.guest') === '1' } catch (e) {} if (!seen) setTimeout(() => N.login(), 700) }
  });

  window.claude = { use: async n => {
    const u = await userP; if (!u) return null;
    if (n === 'db') return fs;
    if (n === 'user') return { id: async () => u.uid, profiles: async ids => {
      const out = {};
      await Promise.all(ids.map(async id => {
        if (id === u.uid && N.name){ out[id] = { name: N.name }; return }
        try { const s = await fs.doc('names/' + id).get(); if (s.exists) out[id] = { name: s.data().name } } catch (e) {}
      }));
      return out } };
    return null } };

  let signup = false;
  function setMode(up){ signup = up;
    document.getElementById('nasubmit').textContent = up ? 'Créer mon compte' : 'Se connecter';
    document.getElementById('naswitch').textContent = up ? 'Déjà un compte ? Connecte-toi' : 'Pas encore de compte ? Crée-le ici';
    document.getElementById('napass').setAttribute('autocomplete', up ? 'new-password' : 'current-password') }
  function say(id, t, ok){ const m = document.getElementById(id); m.textContent = t || ''; m.classList.toggle('ok', !!ok) }
  N.login = why => {
    mount(); setMode(false); say('namsg', '');
    document.getElementById('nasub').textContent = why || 'Un compte pour jouer en ligne, entrer au classement et garder tes statistiques.';
    overlay.hidden = false;
    const close = () => { overlay.hidden = true; try { localStorage.setItem('nard.guest', '1') } catch (e) {} };
    on('naclose', close); on('naguest', close);
    on('naswitch', e => { e.preventDefault(); setMode(!signup); say('namsg', '') });
    on('naforgot', async e => { e.preventDefault(); const em = document.getElementById('naemail').value.trim();
      if (!em){ say('namsg', 'Entre ton e-mail ci-dessus, puis touche à nouveau « Mot de passe oublié ».'); return }
      try { await auth.sendPasswordResetEmail(em); say('namsg', 'C’est envoyé : regarde ta boîte mail (et les indésirables).', true) } catch (err) { say('namsg', errText(err)) } });
    on('nagoogle', async () => { say('namsg', ''); const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      try { await auth.signInWithPopup(p) } catch (err) {
        if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment')){ try { await auth.signInWithRedirect(p) } catch (e2) { say('namsg', errText(e2)) } }
        else say('namsg', errText(err)) } });
    document.getElementById('naform').onsubmit = async e => { e.preventDefault(); say('namsg', '');
      const em = document.getElementById('naemail').value.trim(), pw = document.getElementById('napass').value;
      if (!em){ say('namsg', 'Entre ton adresse e-mail.'); return } if (pw.length < 6){ say('namsg', 'Le mot de passe doit faire au moins 6 caractères.'); return }
      const b = document.getElementById('nasubmit'); b.disabled = true;
      try { if (signup) await auth.createUserWithEmailAndPassword(em, pw); else await auth.signInWithEmailAndPassword(em, pw) } catch (err) { say('namsg', errText(err)) }
      b.disabled = false };
  };
  N.askName = (start, change) => new Promise(res => {
    mount(); const inp = document.getElementById('nninput'); inp.value = start || ''; say('nnmsg', ''); nameBox.hidden = false; setTimeout(() => inp.focus(), 50);
    document.getElementById('nnform').onsubmit = async e => { e.preventDefault();
      const v = inp.value.trim().replace(/\s+/g, ' ');
      if (v.length < 2 || v.length > 20){ say('nnmsg', 'Entre 2 et 20 caractères.'); return }
      try { await fs.doc('names/' + auth.currentUser.uid).set({ name: v, updated: Date.now() }); N.name = v; nameBox.hidden = true; res(v); if (change) location.reload() }
      catch (err) { say('nnmsg', 'Impossible d’enregistrer ce nom pour l’instant.') } };
  });
  N.logout = async () => { try { localStorage.removeItem('nard.local') } catch (e) {} await auth.signOut() };
  N.confirmDelete = () => {
    mount(); const u = auth.currentUser; if (!u) return;
    const pwd = u.providerData.some(p => p.providerId === 'password') && !u.providerData.some(p => p.providerId === 'google.com');
    const pin = document.getElementById('ndpass'); pin.hidden = !pwd; pin.value = ''; say('ndmsg', ''); delBox.hidden = false;
    on('ndclose', () => { delBox.hidden = true });
    document.getElementById('ndform').onsubmit = async e => { e.preventDefault(); const b = document.getElementById('ndgo'); b.disabled = true; say('ndmsg', 'Suppression en cours…', true);
      try {
        if (pwd){ if (!pin.value){ say('ndmsg', 'Entre ton mot de passe pour confirmer.'); b.disabled = false; return }
          await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pin.value)) }
        else await u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
        const waiting = await fs.collection('games').where('p0', '==', u.uid).where('status', '==', 'waiting').get();
        await Promise.all(waiting.docs.map(d => d.ref.delete()));
        await fs.doc('players/' + u.uid).delete(); await fs.doc('names/' + u.uid).delete();
        try { localStorage.removeItem('nard.local'); localStorage.removeItem('nard.guest') } catch (e) {}
        await u.delete();
      } catch (err) { say('ndmsg', errText(err)); b.disabled = false } };
  };
})();

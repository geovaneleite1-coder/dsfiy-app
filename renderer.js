'use strict';
// DSfiy - Versão Web Standalone com Painel Admin, IndexedDB e Pasta assets/audio/ Automática

// COLOQUE SEU E-MAIL DE ADMINISTRADOR AQUI (em letras minúsculas):
const ADMIN_EMAIL = 'geovaneferreira082020@gmail.com';

const DEFAULT_SONGS = [
  {"id": "mz1", "artist": "Marzuku", "title": "Cybergrind", "album": "Single", "dur": 195, "hue": 280},
  {"id": "mz2", "artist": "Marzuku", "title": "Versus (Remix)", "album": "Single", "dur": 212, "hue": 280},
  {"id": "mz3", "artist": "Marzuku", "title": "Order (Marzuku Remix)", "album": "ULTRAKILL OST", "dur": 212, "hue": 280, "path": "assets/audio/ULTRAKILL OST - Order (Marzuku Remix) - Marzuku.mp3"},
  {"id": "mz4", "artist": "Marzuku", "title": "A Shattered Illusion", "album": "Single", "dur": 210, "hue": 280, "path": "assets/audio/A Shattered Illusion - Heaven Pierce Her.mp3"},
  {"id": "mz5", "artist": "Marzuku", "title": "Overdrive", "album": "Single", "dur": 185, "hue": 280},
  {"id": "mz6", "artist": "Marzuku", "title": "Valley Of Fools [8-1 OST]", "album": "ULTRAKILL Fraudulence", "dur": 235, "hue": 280, "path": "assets/audio/ULTRAKILL Fraudulence Custom Campaign - Valley Of Fools [8-1 OST] - Marzuku.mp3"},
  {"id": "hp1", "artist": "Heaven Pierce Her", "title": "Order", "album": "Single", "dur": 215, "hue": 350, "path": "assets/audio/Heaven Pierce Her - ORDER (ULTRAKILL P-1 Theme #2) - Hakita.mp3"},
  {"id": "hp2", "artist": "Heaven Pierce Her", "title": "The Death of God's Will", "album": "ULTRAKILL OST", "dur": 272, "hue": 350, "path": "assets/audio/Heaven Pierce Her - The Death of God's Will - Heaven Pierce Her - Topic.mp3"},
  {"id": "hp3", "artist": "Heaven Pierce Her", "title": "Tenebre Rosso Sangue", "album": "Single", "dur": 274, "hue": 350},
  {"id": "hp4", "artist": "Heaven Pierce Her", "title": "War Without Reason", "album": "Single", "dur": 200, "hue": 350, "path": "assets/audio/Heaven Pierce Her - War Without Reason (ULTRAKILL 7-4 Theme) - Hakita.mp3"},
  {"id": "hp5", "artist": "Heaven Pierce Her", "title": "Altars of Apostasy", "album": "Single", "dur": 260, "hue": 350},
  {"id": "sl1", "artist": "Slipknot", "title": "Duality", "album": "Vol. 3: The Subliminal Verses", "dur": 252, "hue": 15, "path": "assets/audio/Slipknot - Duality [OFFICIAL VIDEO] [HD] - Slipknot.mp3"},
  {"id": "sl2", "artist": "Slipknot", "title": "Psychosocial", "album": "All Hope Is Gone", "dur": 285, "hue": 15, "path": "assets/audio/Slipknot - Psychosocial [OFFICIAL VIDEO] [HD] - Slipknot.mp3"},
  {"id": "sl3", "artist": "Slipknot", "title": "Before I Forget", "album": "Vol. 3: The Subliminal Verses", "dur": 238, "hue": 15, "path": "assets/audio/Slipknot - Before I Forget [OFFICIAL VIDEO] [HD] - Slipknot.mp3"},
  {"id": "sl4", "artist": "Slipknot", "title": "Wait and Bleed", "album": "Slipknot", "dur": 147, "hue": 15, "path": "assets/audio/Slipknot - Wait and Bleed [OFFICIAL VIDEO] [HD] - Slipknot.mp3"},
  {"id": "sl5", "artist": "Slipknot", "title": "The Devil in I", "album": ".5: The Gray Chapter", "dur": 280, "hue": 15, "path": "assets/audio/Slipknot - The Devil In I [OFFICIAL VIDEO] - Slipknot.mp3"},
  {"id": "kn1", "artist": "Korn", "title": "Freak On a Leash", "album": "Follow the Leader", "dur": 266, "hue": 200, "path": "assets/audio/Korn - Freak On A Leash (Official Video) - KornVEVO.mp3"},
  {"id": "kn2", "artist": "Korn", "title": "Blind", "album": "Korn", "dur": 260, "hue": 200},
  {"id": "kn3", "artist": "Korn", "title": "Falling Away from Me", "album": "Issues", "dur": 273, "hue": 200, "path": "assets/audio/Korn - Falling Away From Me (Official Video) - KornVEVO.mp3"},
  {"id": "kn4", "artist": "Korn", "title": "Coming Undone", "album": "See You on the Other Side", "dur": 182, "hue": 200},
  {"id": "kn5", "artist": "Korn", "title": "Got the Life", "album": "Follow the Leader", "dur": 227, "hue": 200, "path": "assets/audio/Korn - Got The Life (Official Video) - KornVEVO.mp3"},
  {"id": "td1", "artist": "Three Days Grace", "title": "Animal I Have Become", "album": "One-X", "dur": 231, "hue": 150},
  {"id": "td2", "artist": "Three Days Grace", "title": "I Hate Everything About You", "album": "Three Days Grace", "dur": 232, "hue": 150, "path": "assets/audio/Three Days Grace - I Hate Everything About You (Official Video) - ThreeDaysGraceVEVO.mp3"},
  {"id": "td3", "artist": "Three Days Grace", "title": "Never Too Late", "album": "One-X", "dur": 237, "hue": 150},
  {"id": "td4", "artist": "Three Days Grace", "title": "Riot", "album": "Life Starts Now", "dur": 195, "hue": 150, "path": "assets/audio/Three Days Grace - Riot (Official Audio) - ThreeDaysGraceVEVO.mp3"},
  {"id": "td5", "artist": "Three Days Grace", "title": "Pain", "album": "One-X", "dur": 190, "hue": 150},
  {"id": "sk1", "artist": "Skillet", "title": "Monster", "album": "Awake", "dur": 178, "hue": 40, "path": "assets/audio/Skillet - Monster (Official Video) - Atlantic Records.mp3"},
  {"id": "sk2", "artist": "Skillet", "title": "Hero", "album": "Awake", "dur": 188, "hue": 40, "path": "assets/audio/Skillet - Hero (Official Video) - Atlantic Records.mp3"},
  {"id": "sk3", "artist": "Skillet", "title": "Awake and Alive", "album": "Awake", "dur": 202, "hue": 40},
  {"id": "sk4", "artist": "Skillet", "title": "Feel Invincible", "album": "Unleashed", "dur": 230, "hue": 40, "path": "assets/audio/Skillet - Feel Invincible [Official Music Video] - Skillet.mp3"},
  {"id": "sk5", "artist": "Skillet", "title": "The Resistance", "album": "Single", "dur": 190, "hue": 40},
  {"id": "fh1", "artist": "Fifth Harmony", "title": "I'm In Love With a Monster", "album": "Hotel Transylvania 2", "dur": 218, "hue": 320, "path": "assets/audio/Fifth_Harmony_-_Im_In_Love_With_a_Monster_Waveya_ver._(mp3.pm).mp3"}
];

/* ---------- Banco de Áudio Permanente (IndexedDB) ---------- */
const audioDB = (() => {
  const DB_NAME = 'dsfiy_audio_db';
  const STORE = 'tracks';
  let dbp = null;

  const open = () => {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbp;
  };

  return {
    put: async (key, fileOrBlob) => {
      const db = await open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(fileOrBlob, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    },
    get: async key => {
      const db = await open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    },
    del: async key => {
      const db = await open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }
  };
})();

/* ---------- Camada de Persistência Web ---------- */
const webApi = (() => {
  const DB_KEY = 'dsfiy_users_v1';
  const SESS_KEY = 'dsfiy_session_v1';
  const GLOBAL_SONGS_KEY = 'dsfiy_global_songs_v1';
  const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const KEYS = ['playlists', 'likes', 'history', 'plays', 'links', 'custom', 'rpm', 'vol'];
  let curId = null;

  const getUsers = () => { try { return JSON.parse(localStorage.getItem(DB_KEY) || '{}'); } catch { return {}; } };
  const saveUsers = u => localStorage.setItem(DB_KEY, JSON.stringify(u));
  const getExtraSongs = () => { try { return JSON.parse(localStorage.getItem(GLOBAL_SONGS_KEY) || '[]'); } catch { return []; } };
  const saveExtraSongs = s => localStorage.setItem(GLOBAL_SONGS_KEY, JSON.stringify(s));
  const pub = (id, u) => ({ id, name: u.name, email: u.email, avatar: u.avatar, data: u.data });
  const bad = err => ({ ok: false, err });
  const checkAdmin = () => {
    const u = getUsers(), me = u[curId];
    return me && me.email.toLowerCase() === ADMIN_EMAIL.toLowerCase().trim();
  };

  async function hashPass(pass, salt) {
    const raw = salt + ':' + pass;
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < raw.length; i++) h = Math.imul(31, h) + raw.charCodeAt(i) | 0;
    return 'fb_' + h.toString(16);
  }

  function pickFiles({ accept, multi }) {
    return new Promise(resolve => {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = accept;
      if (multi) inp.multiple = true;
      inp.onchange = () => resolve(Array.from(inp.files || []));
      inp.oncancel = () => resolve([]);
      inp.click();
    });
  }

  return {
    songs: async () => [...DEFAULT_SONGS, ...getExtraSongs()],

    reg: async a => {
      const u = getUsers();
      const id = String(a.id || '').toLowerCase().trim();
      const email = String(a.email || '').toLowerCase().trim();
      if (!/^[a-z0-9_]{3,20}$/.test(id)) return bad('Usuário: 3 a 20 caracteres (a-z, 0-9, _).');
      if (!MAIL.test(email)) return bad('E-mail inválido.');
      if (String(a.pass || '').length < 6) return bad('A senha precisa ter ao menos 6 caracteres.');
      if (u[id] || Object.values(u).some(x => x.email === email)) return bad('Usuário ou e-mail já cadastrado.');
      const salt = Math.random().toString(36).slice(2, 14);
      u[id] = {
        name: String(a.name || id).trim().slice(0, 40) || id,
        email,
        salt,
        hash: await hashPass(a.pass, salt),
        avatar: '',
        data: { playlists: [], likes: [], history: [], plays: {}, links: {}, custom: [], rpm: 33, vol: 0.8 }
      };
      saveUsers(u);
      curId = id;
      sessionStorage.setItem(SESS_KEY, id);
      return { ok: true, user: pub(id, u[id]) };
    },

    login: async a => {
      const u = getUsers();
      const k = String(a.id || '').toLowerCase().trim();
      const id = u[k] ? k : Object.keys(u).find(i => u[i].email === k);
      if (!id) return bad('Credenciais inválidas.');
      const h = await hashPass(String(a.pass || ''), u[id].salt);
      if (h !== u[id].hash) return bad('Credenciais inválidas.');
      curId = id;
      if (a.remember) localStorage.setItem(SESS_KEY, id);
      else { localStorage.removeItem(SESS_KEY); sessionStorage.setItem(SESS_KEY, id); }
      return { ok: true, user: pub(id, u[id]) };
    },

    session: async () => {
      const u = getUsers();
      const id = curId || sessionStorage.getItem(SESS_KEY) || localStorage.getItem(SESS_KEY);
      if (id && u[id]) { curId = id; return { ok: true, user: pub(id, u[id]) }; }
      return { ok: false };
    },

    logout: async () => {
      curId = null;
      sessionStorage.removeItem(SESS_KEY);
      localStorage.removeItem(SESS_KEY);
      return { ok: true };
    },

    update: async a => {
      const u = getUsers(), me = u[curId];
      if (!me) return bad('Sem sessão.');
      if (a.email !== undefined) {
        const email = String(a.email).toLowerCase().trim();
        if (!MAIL.test(email)) return bad('E-mail inválido.');
        if (Object.keys(u).some(i => i !== curId && u[i].email === email)) return bad('E-mail já em uso.');
        me.email = email;
      }
      if (a.name !== undefined) me.name = String(a.name).trim().slice(0, 40) || me.name;
      if (a.avatar !== undefined) me.avatar = String(a.avatar);
      saveUsers(u);
      return { ok: true, user: pub(curId, me) };
    },

    pass: async a => {
      const u = getUsers(), me = u[curId];
      if (!me) return bad('Sem sessão.');
      const oldH = await hashPass(String(a.old || ''), me.salt);
      if (oldH !== me.hash) return bad('Senha atual incorreta.');
      if (String(a.next || '').length < 6) return bad('Nova senha: mínimo de 6 caracteres.');
      me.salt = Math.random().toString(36).slice(2, 14);
      me.hash = await hashPass(a.next, me.salt);
      saveUsers(u);
      return { ok: true };
    },

    del: async a => {
      const u = getUsers(), me = u[curId];
      if (!me) return bad('Sem sessão.');
      const c = String(a.confirm || '');
      const h = await hashPass(c, me.salt);
      if (c !== 'EXCLUIR' && h !== me.hash) return bad('Confirmação incorreta.');
      delete u[curId];
      saveUsers(u);
      curId = null;
      sessionStorage.removeItem(SESS_KEY);
      localStorage.removeItem(SESS_KEY);
      return { ok: true };
    },

    set: async patch => {
      const u = getUsers(), me = u[curId];
      if (!me) return bad('Sem sessão.');
      for (const k of KEYS) {
        if (k in patch) me.data[k] = patch[k];
      }
      saveUsers(u);
      return { ok: true };
    },

    audio: async a => {
      return await pickFiles({ accept: 'audio/*,.mp3,.wav,.ogg,.flac,.m4a', multi: !!a.multi });
    },

    image: async () => {
      const [f] = await pickFiles({ accept: 'image/png,image/jpeg,image/webp,image/gif', multi: false });
      if (!f) return null;
      if (f.size > 2 * 1024 * 1024) return bad('Imagem acima de 2 MB.');
      return new Promise(resolve => {
        const rd = new FileReader();
        rd.onload = () => resolve({ ok: true, url: rd.result });
        rd.onerror = () => resolve(bad('Falha ao ler imagem.'));
        rd.readAsDataURL(f);
      });
    },

    /* --- Métodos Exclusivos de Admin --- */
    adminUsers: async () => {
      if (!checkAdmin()) return bad('Acesso negado.');
      const u = getUsers();
      return {
        ok: true,
        list: Object.entries(u).map(([id, info]) => ({
          id,
          name: info.name,
          email: info.email,
          playlists: (info.data?.playlists || []).length,
          likes: (info.data?.likes || []).length
        }))
      };
    },

    adminDelUser: async targetId => {
      if (!checkAdmin()) return bad('Acesso negado.');
      if (targetId === curId) return bad('Você não pode excluir sua própria conta de admin por aqui.');
      const u = getUsers();
      if (!u[targetId]) return bad('Usuário não encontrado.');
      delete u[targetId];
      saveUsers(u);
      return { ok: true };
    },

    adminAddSong: async s => {
      if (!checkAdmin()) return bad('Acesso negado.');
      const title = String(s.title || '').trim();
      const artist = String(s.artist || '').trim();
      if (!title || !artist) return bad('Preencha título e artista.');
      const extra = getExtraSongs();
      extra.push({
        id: 'adm_' + Date.now(),
        title,
        artist,
        album: String(s.album || 'Single').trim() || 'Single',
        dur: Math.max(0, parseInt(s.dur, 10) || 180),
        hue: Math.floor(Math.random() * 360),
        isExtra: true
      });
      saveExtraSongs(extra);
      return { ok: true };
    },

    adminDelSong: async songId => {
      if (!checkAdmin()) return bad('Acesso negado.');
      saveExtraSongs(getExtraSongs().filter(x => x.id !== songId));
      return { ok: true };
    },

    adminResetPlays: async () => {
      if (!checkAdmin()) return bad('Acesso negado.');
      const u = getUsers();
      for (const id of Object.keys(u)) {
        if (u[id].data) u[id].data.plays = {};
      }
      saveUsers(u);
      return { ok: true };
    }
  };
})();

const api = window.api || webApi;

/* ---------- Aplicação Principal ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => isFinite(s) && s > 0 ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
let U = null, catalog = [], Q = [], qi = -1, view = 'now', viewArg = null, filter = '', ctx, an, buf, eqBlocked = false;
let adminCacheUsers = [];
const blobCache = {};
const au = new Audio();
const D = () => U.data;
const isAdmin = () => U && U.email && U.email.toLowerCase() === ADMIN_EMAIL.toLowerCase().trim();
const toast = m => { const t = $('#toast'); t.textContent = m; clearTimeout(t.t); t.t = setTimeout(() => t.textContent = '', 4000); };
const save = p => { Object.assign(U.data, p); return api.set(p); };
const all = () => [...catalog, ...(D().custom || [])];
const byId = id => all().find(s => s.id === id);
const hasLink = s => Boolean((D().links || {})[s.id] || s.idbKey || s.path);
const cur = () => byId(Q[qi]);
const trending = () => [...all()].sort((a, b) => (D().plays?.[b.id] || 0) - (D().plays?.[a.id] || 0));

async function storeAudioFile(songId, file) {
  const key = `${U.id}_${songId}`;
  await audioDB.put(key, file);
  if (blobCache[key]) URL.revokeObjectURL(blobCache[key]);
  blobCache[key] = URL.createObjectURL(file);
  return key;
}

async function resolveAudioUrl(s) {
  const key = (D().links || {})[s.id] || s.idbKey;
  if (key && String(key).startsWith('idb:')) {
    const rawKey = key.slice(4);
    if (blobCache[rawKey]) return blobCache[rawKey];
    const file = await audioDB.get(rawKey);
    if (!file) return null;
    blobCache[rawKey] = URL.createObjectURL(file);
    return blobCache[rawKey];
  }
  if (s.path && !String(s.path).startsWith('blob:')) {
    if (String(s.path).startsWith('assets/')) {
      return s.path.split('/').map(encodeURIComponent).join('/');
    }
    return 'media://local/' + encodeURIComponent(s.path);
  }
  return null;
}

const cover = s => {
  const h = s.hue ?? (s.artist.length * 47) % 360;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},45%,32%)"/><stop offset="1" stop-color="hsl(${(h + 40) % 360},55%,14%)"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="100" cy="92" r="60" fill="#111" opacity=".85"/><circle cx="100" cy="92" r="21" fill="#E2B94B"/><circle cx="100" cy="92" r="4" fill="#111"/><text x="100" y="184" font-size="13" text-anchor="middle" fill="#F3EDE2" font-family="Georgia">${esc(s.title.slice(0, 22))}</text></svg>`);
};

/* ---------- Modal / Termos ---------- */
const modal = html => { const m = $('#modal'); m.innerHTML = `<div class="card auth">${html}</div>`; m.classList.remove('hidden'); };
const closeModal = () => $('#modal').classList.add('hidden');
const TERMS = `<h2>Termos de Uso e Privacidade</h2><div class="terms">
<p><b>1. Uso pessoal.</b> O DSfiy é um reprodutor para uso pessoal e não comercial. Você só deve reproduzir arquivos de áudio que possui ou tem o direito de ouvir.</p>
<p><b>2. Armazenamento local.</b> Contas, playlists e arquivos .mp3 vinculados ficam salvos localmente no navegador.</p></div>
<div class="hr"><button class="btn" data-act="close">Fechar</button></div>`;

/* ---------- Autenticação ---------- */
function authView(reg) {
  const a = $('#auth'); a.classList.remove('hidden'); $('#app').classList.add('hidden');
  a.innerHTML = `<div class="card auth"><h2>DSfiy</h2><small>${reg ? 'Criar conta' : 'Entrar'}</small>
  ${reg ? `<input id="a-user" placeholder="Usuário (a-z, 0-9, _)"><input id="a-name" placeholder="Nome de exibição"><input id="a-mail" placeholder="E-mail">` : `<input id="a-user" placeholder="Usuário ou e-mail">`}
  <input id="a-pass" type="password" placeholder="Senha">${reg ? `<input id="a-pass2" type="password" placeholder="Repetir senha">
  <label class="chk"><input type="checkbox" id="a-terms"> Li e aceito os&nbsp;<span class="link" data-act="terms">Termos e Privacidade</span></label>` : ''}
  <label class="chk"><input type="checkbox" id="a-rem"> Lembrar sessão</label><div class="err" id="a-err"></div>
  <button class="btn" data-act="${reg ? 'doreg' : 'dologin'}">${reg ? 'Cadastrar' : 'Entrar'}</button>
  <span class="link" data-act="${reg ? 'tolog' : 'toreg'}">${reg ? 'Já tenho conta' : 'Criar uma conta'}</span></div>`;
}
const err = m => { const e = $('#a-err'); if (e) e.textContent = m; };

function enter(user) {
  U = user; $('#auth').classList.add('hidden'); $('#app').classList.remove('hidden');
  au.volume = D().vol ?? 0.8; $('#vol').value = au.volume; applyRpm();

  const items = ['Now Playing:now', 'Browse:browse', 'Collection:coll', 'Charts:charts', 'Settings:set'];
  if (isAdmin()) items.push('Admin 🛡️:admin');
  $('#nav').innerHTML = items.map(x => { const [n, v] = x.split(':'); return `<button data-v="${v}">${n}</button>`; }).join('');

  go('now');

  if (isAdmin()) {
    modal(`
      <span class="badge">ACESSO ADMINISTRADOR</span>
      <h2>Olá, ${esc(U.name)}!</h2>
      <p style="line-height:1.5">Seu e-mail tem permissão de <b>Administrador</b>. Como você deseja continuar?</p>
      <div class="hr" style="margin-top:8px">
        <button class="btn" data-act="goadmin">Ir para Seção Admin</button>
        <button class="btn alt" data-act="close">Continuar como Usuário</button>
      </div>
    `);
  }
}

function leave() { au.pause(); au.removeAttribute('src'); Q = []; qi = -1; U = null; authView(false); }

/* ---------- Player ---------- */
function ctxInit() {
  if (ctx || eqBlocked) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaElementSource(au);
    an = ctx.createAnalyser(); an.fftSize = 64; buf = new Uint8Array(an.frequencyBinCount);
    src.connect(an); an.connect(ctx.destination);
  } catch {
    eqBlocked = true;
  }
}

async function link(s) {
  const files = await api.audio({ multi: false });
  if (!files || !files.length) return null;
  const f = files[0];
  if (typeof f === 'string') {
    await save({ links: { ...D().links, [s.id]: f } });
    return 'media://local/' + encodeURIComponent(f);
  }
  const key = await storeAudioFile(s.id, f);
  await save({ links: { ...D().links, [s.id]: 'idb:' + key } });
  return blobCache[key];
}

async function load(i, auto) {
  const s = byId(Q[i]); if (!s) return false;
  let url = await resolveAudioUrl(s);
  if (!url) {
    if (auto) return false;
    toast(`Escolha o arquivo .mp3 de "${s.title}".`);
    url = await link(s);
    if (!url) return false;
  }
  qi = i;
  au.src = url;
  au.playbackRate = D().rpm == 45 ? 1.06 : 1;
  try {
    ctxInit();
    if (ctx) await ctx.resume();
    await au.play();
  } catch (e) {
    toast('Não foi possível tocar. Confira se o arquivo está em assets/audio/.');
    return false;
  }
  const plays = { ...D().plays }; plays[s.id] = (plays[s.id] || 0) + 1;
  save({ history: [s.id, ...(D().history || []).filter(x => x !== s.id)].slice(0, 20), plays });
  render(); return true;
}

async function next(auto) {
  for (let j = qi + 1; j < Q.length; j++) { const s = byId(Q[j]); if (s && hasLink(s) && await load(j, true)) return; }
  auto ? au.pause() : toast('Fim da fila (ou faixas sem arquivo vinculado).');
}
async function prev() {
  if (au.currentTime > 3) { au.currentTime = 0; return; }
  for (let j = qi - 1; j >= 0; j--) { const s = byId(Q[j]); if (s && hasLink(s) && await load(j, true)) return; }
}
function toggle() {
  if (qi < 0) return toast('Escolha uma faixa primeiro.');
  if (au.paused) { ctxInit(); if (ctx) ctx.resume(); au.play(); } else au.pause();
}
const tick = () => {
  const f = $('#pf'); if (f && au.duration) { f.style.width = au.currentTime / au.duration * 100 + '%'; $('#tc').textContent = fmt(au.currentTime); $('#td').textContent = fmt(au.duration); }
  const p = $('#pp'); if (p) p.textContent = au.paused ? '▶' : '❚❚';
};
au.ontimeupdate = tick; au.onended = () => next(true);
au.onplay = au.onpause = () => { document.body.classList.toggle('playing', !au.paused); tick(); };
const applyRpm = () => { document.documentElement.style.setProperty('--spd', D().rpm == 45 ? '1.33s' : '1.8s'); au.playbackRate = D().rpm == 45 ? 1.06 : 1; };
$('#vol').oninput = e => { au.volume = +e.target.value; save({ vol: au.volume }); };

// Visualizador dourado no centro do disco
const g = $('#eq').getContext('2d');
(function draw() {
  requestAnimationFrame(draw); g.clearRect(0, 0, 160, 160);
  const playing = !au.paused;
  const live = an && playing && !eqBlocked;
  if (live) an.getByteFrequencyData(buf);
  g.fillStyle = '#E2B94B';
  for (let i = 0; i < 12; i++) {
    let v = 0.06 + 0.03 * Math.sin(Date.now() / 400 + i);
    if (live && buf[i + 1] > 0) v = buf[i + 1] / 255;
    else if (playing) v = 0.25 + 0.35 * Math.abs(Math.sin(Date.now() / 160 + i * 0.7));
    const h = 8 + v * 110;
    g.fillRect(10 + i * 12.5, 80 - h / 2, 8, h);
  }
})();

/* ---------- Views ---------- */
const rowHtml = (s, pre, x = '') => `<div class="row" data-act="play" data-id="${s.id}">${pre ? `<b>${pre}</b>` : ''}<img src="${cover(s)}"><div class="t">${esc(s.title)}<br><small>${esc(s.artist)} · ${esc(s.album)}</small></div><small>${hasLink(s) ? '🎵 ' : ''}${fmt(s.dur)}</small>${x}</div>`;

function nowHtml() {
  const s = cur(), nx = byId(Q[qi + 1]), liked = s && (D().likes || []).includes(s.id);
  const rec = (D().history || []).map(byId).filter(Boolean).slice(0, 4), tr = trending().slice(0, 5);
  return `<div class="card np">${s ? `<img src="${cover(s)}"><div class="meta"><span class="badge">${D().rpm || 33} RPM</span>
  <h1>${esc(s.title)}</h1><div>${esc(s.artist)} · <small>${esc(s.album)}</small></div>
  <div id="bar" data-act="seek"><div id="pf"></div></div><div class="times"><span id="tc">0:00</span><span id="td">${fmt(au.duration || s.dur)}</span></div>
  <div class="ctl"><button data-act="like" class="${liked ? 'liked' : ''}">${liked ? '♥' : '♡'}</button><button data-act="prev">⏮</button><button class="pp" id="pp" data-act="toggle">▶</button><button data-act="next">⏭</button><button data-act="menu">⋯</button></div>
  <div><p class="sec">UP NEXT</p>${nx ? esc(nx.title) + ' <small>— ' + esc(nx.artist) + '</small>' : '<small>Fila vazia</small>'}</div></div>`
    : `<div class="meta"><h1>Nada tocando</h1><p>As 20 músicas com ícone 🎵 já estão prontas para tocar direto da pasta <b>assets/audio/</b>!</p></div>`}</div>
  <div class="card"><p class="sec">RECENTLY PLAYED</p>${rec.length ? `<div class="grid4">${rec.map(x => `<img data-act="play" data-id="${x.id}" src="${cover(x)}" title="${esc(x.title)}">`).join('')}</div>` : '<small>Nenhuma faixa ainda.</small>'}
  <p class="sec" style="margin-top:16px">TRENDING</p>${tr.map((x, i) => rowHtml(x, '#' + (i + 1))).join('')}</div>`;
}

function listHtml() {
  let t, L, x = '';
  if (view === 'browse') { t = 'Browse'; L = all().filter(s => (s.title + s.artist + s.album).toLowerCase().includes(filter)); }
  else if (view === 'coll') { t = 'Collection ♥'; L = (D().likes || []).map(byId).filter(Boolean); }
  else if (view === 'charts') { t = 'Charts'; L = trending(); }
  else {
    const p = (D().playlists || []).find(p => p.id === viewArg); if (!p) { view = 'now'; return nowHtml(); }
    t = p.name; L = p.ids.map(byId).filter(Boolean); x = `<div class="hr"><button class="btn red" data-act="delpl">Excluir playlist</button></div>`;
  }
  return `<div class="card"><p class="sec">${esc(t).toUpperCase()}</p>${L.length ? L.map((s, i) => rowHtml(s, view === 'charts' ? '#' + (i + 1) : '', view === 'pl' ? `<button class="btn alt" data-act="rm" data-id="${s.id}">×</button>` : '')).join('') : '<small>Nada aqui ainda.</small>'}${x}</div>`;
}

function setHtml() {
  const rpm = D().rpm || 33;
  const L = catalog.map(s => `<div class="row"><div class="t">${esc(s.artist)} — ${esc(s.title)}</div><small>${(D().links || {})[s.id] ? '💾 salva no navegador' : s.path ? '📁 assets/audio/' : 'sem arquivo'}</small><button class="btn alt" data-act="linkone" data-id="${s.id}">Vincular</button>${(D().links || {})[s.id] ? `<button class="btn alt" data-act="unlinkone" data-id="${s.id}" title="Remover arquivo salvo">×</button>` : ''}</div>`).join('');
  const C = (D().custom || []).map(s => `<div class="row"><div class="t">${esc(s.title)} <small>(Importada)</small></div><small>💾 salva</small><button class="btn red" data-act="delcustom" data-id="${s.id}">Excluir</button></div>`).join('');
  return `<div class="card"><p class="sec">PERFIL</p><div class="hr"><div class="av big" style="background-image:url(${U.avatar || ''})">${U.avatar ? '' : esc(U.name[0].toUpperCase())}</div><button class="btn alt" data-act="avatar">Escolher foto</button></div>
  <div class="form"><input id="s-name" value="${esc(U.name)}" placeholder="Nome de exibição"><input id="s-mail" value="${esc(U.email)}" placeholder="E-mail"><button class="btn" data-act="saveprof">Salvar perfil</button></div>
  <p class="sec">ALTERAR SENHA</p><div class="form"><input id="s-old" type="password" placeholder="Senha atual"><input id="s-new" type="password" placeholder="Nova senha"><button class="btn" data-act="savepass">Alterar senha</button></div></div>
  <div class="card"><p class="sec">VELOCIDADE DO VINIL</p><div class="hr"><button class="btn ${rpm == 33 ? 'on' : 'alt'}" data-act="rpm" data-id="33">33 RPM</button><button class="btn ${rpm == 45 ? 'on' : 'alt'}" data-act="rpm" data-id="45">45 RPM</button></div></div>
  <div class="card"><p class="sec">MÚSICAS DO CATÁLOGO E ARQUIVOS LOCAIS</p><small>As 20 faixas marcadas com 📁 já apontam direto para <b>assets/audio/</b>. Você também pode importar outras faixas pelo botão abaixo.</small>
  <div class="hr"><button class="btn" data-act="import">Importar e salvar arquivos (.mp3/.wav)</button></div>
  <div class="files">${L}</div>
  ${C ? `<p class="sec" style="margin-top:14px">FAIXAS IMPORTADAS</p><div class="files">${C}</div>` : ''}</div>
  <div class="card"><p class="sec">LEGAL E SESSÃO</p><div class="hr"><button class="btn alt" data-act="terms">Termos de Uso e Privacidade</button><button class="btn alt" data-act="logout">Sair da conta</button></div></div>
  <div class="card danger"><p class="sec">ZONA DE PERIGO</p><button class="btn red" data-act="delask">Excluir Minha Conta</button></div>`;
}

function adminHtml() {
  if (!isAdmin()) { view = 'now'; return nowHtml(); }
  const extraSongs = catalog.filter(s => s.isExtra);
  return `
  <div class="card">
    <span class="badge">PAINEL DE CONTROLE</span>
    <h1 style="font:700 26px Georgia,serif;margin:8px 0">Administração DSfiy</h1>
    <small>Logado como administrador: <b>${esc(U.email)}</b></small>
  </div>

  <div class="card">
    <p class="sec">USUÁRIOS CADASTRADOS (${adminCacheUsers.length})</p>
    ${adminCacheUsers.map(u => `
      <div class="row">
        <div class="t">
          <b>${esc(u.name)}</b> <small>(@${esc(u.id)})</small>
          ${u.email.toLowerCase() === ADMIN_EMAIL.toLowerCase().trim() ? '<span class="badge" style="margin-left:6px">ADMIN</span>' : ''}
          <br><small>${esc(u.email)} · ${u.playlists} playlists · ${u.likes} curtidas</small>
        </div>
        ${u.id !== U.id ? `<button class="btn red" data-act="admdeluser" data-id="${esc(u.id)}">Excluir</button>` : '<small>Você</small>'}
      </div>
    `).join('')}
  </div>

  <div class="card">
    <p class="sec">ADICIONAR MÚSICA AO CATÁLOGO GLOBAL</p>
    <div class="form">
      <input id="adm-title" placeholder="Título da música">
      <input id="adm-artist" placeholder="Artista">
      <input id="adm-album" placeholder="Álbum (opcional)">
      <input id="adm-dur" type="number" placeholder="Duração em segundos (ex: 210)">
      <button class="btn" data-act="admaddsong">Adicionar ao Catálogo</button>
    </div>
    ${extraSongs.length ? `<p class="sec" style="margin-top:14px">MÚSICAS ADICIONADAS PELO ADMIN</p>` + extraSongs.map(s => `
      <div class="row">
        <div class="t">${esc(s.artist)} — ${esc(s.title)} <small>(${esc(s.album)})</small></div>
        <button class="btn alt" data-act="admdelsong" data-id="${esc(s.id)}">Remover</button>
      </div>
    `).join('') : ''}
  </div>

  <div class="card danger">
    <p class="sec">MANUTENÇÃO DO SISTEMA</p>
    <div class="hr">
      <button class="btn red" data-act="admresetplays">Zerar Contadores de Trending</button>
    </div>
  </div>`;
}

function render() {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === view));
  $('#pls').innerHTML = (D().playlists || []).map(p => `<div class="pl ${view === 'pl' && viewArg === p.id ? 'on' : ''}" data-act="openpl" data-id="${p.id}">♫ ${esc(p.name)}</div>`).join('');
  $('#me').innerHTML = `<div class="av" style="background-image:url(${U.avatar || ''})">${U.avatar ? '' : esc(U.name[0].toUpperCase())}</div>${esc(U.name)}${isAdmin() ? ' 🛡️' : ''}`;
  $('#view').innerHTML = view === 'now' ? nowHtml() : view === 'set' ? setHtml() : view === 'admin' ? adminHtml() : listHtml();
  tick();
}

async function go(v, a) {
  if (v === 'admin') {
    if (!isAdmin()) return toast('Acesso restrito ao administrador.');
    const r = await api.adminUsers();
    if (r.ok) adminCacheUsers = r.list;
  }
  view = v; viewArg = a; render();
}

/* ---------- Eventos ---------- */
$('#q').oninput = e => { filter = e.target.value.toLowerCase(); view === 'browse' ? render() : go('browse'); };
document.addEventListener('click', async e => {
  const nv = e.target.closest('#nav button'); if (nv) return go(nv.dataset.v);
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id, v = k => $(k)?.value ?? '';
  switch (a) {
    case 'close': closeModal(); break;
    case 'goadmin': closeModal(); go('admin'); break;
    case 'terms': modal(TERMS); break;
    case 'toreg': authView(true); break;
    case 'tolog': authView(false); break;
    case 'dologin': { const r = await api.login({ id: v('#a-user'), pass: v('#a-pass'), remember: $('#a-rem').checked }); r.ok ? enter(r.user) : err(r.err); break; }
    case 'doreg': {
      if (v('#a-pass') !== v('#a-pass2')) return err('As senhas não coincidem.');
      if (!$('#a-terms').checked) return err('Aceite os Termos e a Política de Privacidade.');
      const r = await api.reg({ id: v('#a-user'), name: v('#a-name'), email: v('#a-mail'), pass: v('#a-pass') }); r.ok ? enter(r.user) : err(r.err); break;
    }
    case 'logout': await api.logout(); leave(); break;
    case 'play': { const ids = [...new Set([...document.querySelectorAll('#view [data-act=play]')].map(x => x.dataset.id))]; Q = ids; load(ids.indexOf(id)); break; }
    case 'toggle': toggle(); break;
    case 'next': next(false); break;
    case 'prev': prev(); break;
    case 'seek': if (au.duration) au.currentTime = (e.offsetX / el.clientWidth) * au.duration; break;
    case 'like': { const s = cur(), L = D().likes || []; await save({ likes: L.includes(s.id) ? L.filter(x => x !== s.id) : [...L, s.id] }); render(); break; }
    case 'menu': {
      const P = D().playlists || [];
      modal(`<h2>Faixa atual</h2>${P.length ? '<p class="sec">ADICIONAR À PLAYLIST</p>' + P.map(p => `<div class="row" data-act="addpl" data-id="${p.id}">♫ ${esc(p.name)}</div>`).join('') : '<small>Crie uma playlist na barra lateral.</small>'}
      <div class="hr"><button class="btn alt" data-act="linkcur">Trocar arquivo de áudio</button><button class="btn" data-act="close">Fechar</button></div>`); break;
    }
    case 'addpl': { const P = D().playlists.map(p => p.id === id && !p.ids.includes(cur().id) ? { ...p, ids: [...p.ids, cur().id] } : p); await save({ playlists: P }); closeModal(); toast('Adicionada à playlist.'); break; }
    case 'linkcur': closeModal(); { const p = await link(cur()); if (p) { toast('Arquivo salvo no navegador.'); load(qi); } } break;
    case 'newpl': modal(`<h2>Nova playlist</h2><input id="pn" placeholder="Nome da playlist"><div class="hr"><button class="btn" data-act="mkpl">Criar</button><button class="btn alt" data-act="close">Cancelar</button></div>`); break;
    case 'mkpl': { const n = v('#pn').trim().slice(0, 40); if (!n) break; const p = { id: 'p' + Date.now(), name: n, ids: [] }; await save({ playlists: [...D().playlists, p] }); closeModal(); go('pl', p.id); break; }
    case 'openpl': go('pl', id); break;
    case 'delpl': await save({ playlists: D().playlists.filter(p => p.id !== viewArg) }); go('now'); break;
    case 'rm': await save({ playlists: D().playlists.map(p => p.id === viewArg ? { ...p, ids: p.ids.filter(x => x !== id) } : p) }); render(); break;
    case 'profile': go('set'); break;
    case 'avatar': { const r = await api.image(); if (!r) break; if (!r.ok) return toast(r.err); const u = await api.update({ avatar: r.url }); U.avatar = u.user.avatar; render(); break; }
    case 'saveprof': {
      const r = await api.update({ name: v('#s-name'), email: v('#s-mail') });
      if (!r.ok) return toast(r.err);
      U.name = r.user.name; U.email = r.user.email;
      toast('Perfil salvo.'); enter(U); break;
    }
    case 'savepass': { const r = await api.pass({ old: v('#s-old'), next: v('#s-new') }); toast(r.ok ? 'Senha alterada.' : r.err); if (r.ok) render(); break; }
    case 'rpm': await save({ rpm: +id }); applyRpm(); render(); break;
    case 'linkone': { const s = byId(id); if (await link(s)) { toast('Música salva no navegador!'); render(); } break; }
    case 'unlinkone': {
      const links = { ...D().links };
      const k = links[id];
      if (k && String(k).startsWith('idb:')) await audioDB.del(k.slice(4));
      delete links[id];
      await save({ links });
      toast('Arquivo removido.'); render(); break;
    }
    case 'delcustom': {
      const target = (D().custom || []).find(c => c.id === id);
      if (target?.idbKey && String(target.idbKey).startsWith('idb:')) await audioDB.del(target.idbKey.slice(4));
      await save({ custom: (D().custom || []).filter(c => c.id !== id) });
      toast('Faixa removida.'); render(); break;
    }
    case 'import': {
      const files = await api.audio({ multi: true }); if (!files.length) break;
      toast('Salvando músicas no navegador...');
      const links = { ...D().links }, custom = [...(D().custom || [])];
      let m = 0, n = 0;
      for (const f of files) {
        const rawName = typeof f === 'string' ? f.split(/[\\/]/).pop() : f.name;
        const base = rawName.replace(/\.[^.]+$/, ''), low = base.toLowerCase();
        const s = catalog.filter(s => low.includes(s.title.toLowerCase())).sort((x, y) => (low.includes(y.artist.toLowerCase()) - low.includes(x.artist.toLowerCase())) || y.title.length - x.title.length)[0];
        if (s) {
          if (typeof f === 'string') links[s.id] = f;
          else links[s.id] = 'idb:' + await storeAudioFile(s.id, f);
          m++;
        } else {
          const cid = 'c' + Date.now() + '_' + n;
          if (typeof f === 'string') {
            custom.push({ id: cid, title: base, artist: 'Local', album: 'Meus arquivos', dur: 0, path: f });
          } else {
            const key = await storeAudioFile(cid, f);
            custom.push({ id: cid, title: base, artist: 'Local', album: 'Meus arquivos', dur: 0, idbKey: 'idb:' + key });
          }
          n++;
        }
      }
      await save({ links, custom });
      toast(`Salvo permanentemente! ${m} vinculadas, ${n} novas.`);
      render(); break;
    }
    case 'delask': modal(`<h2>Excluir conta</h2><p>Esta ação apaga todos os seus dados locais e não pode ser desfeita. Digite sua senha ou a palavra <b>EXCLUIR</b>.</p><input id="dc" type="password" placeholder="Senha ou EXCLUIR"><div class="err" id="d-err"></div><div class="hr"><button class="btn red" data-act="delgo">Excluir definitivamente</button><button class="btn alt" data-act="close">Cancelar</button></div>`); break;
    case 'delgo': { const r = await api.del({ confirm: v('#dc') }); if (!r.ok) { $('#d-err').textContent = r.err; break; } closeModal(); leave(); break; }

    /* --- Ações de Admin --- */
    case 'admdeluser': {
      const r = await api.adminDelUser(id);
      if (!r.ok) return toast(r.err);
      toast('Usuário removido.'); go('admin'); break;
    }
    case 'admaddsong': {
      const r = await api.adminAddSong({ title: v('#adm-title'), artist: v('#adm-artist'), album: v('#adm-album'), dur: v('#adm-dur') });
      if (!r.ok) return toast(r.err);
      catalog = await api.songs();
      toast('Música adicionada ao catálogo!'); go('admin'); break;
    }
    case 'admdelsong': {
      const r = await api.adminDelSong(id);
      if (!r.ok) return toast(r.err);
      catalog = await api.songs();
      toast('Música removida.'); go('admin'); break;
    }
    case 'admresetplays': {
      const r = await api.adminResetPlays();
      if (!r.ok) return toast(r.err);
      D().plays = {};
      toast('Contadores zerados.'); go('admin'); break;
    }
  }
});

/* ---------- Boot ---------- */
(async () => {
  try {
    catalog = await api.songs();
    const s = await api.session();
    s.ok ? enter(s.user) : authView(false);
  } catch (e) {
    console.error('Falha ao inicializar o DSfiy:', e);
    const a = $('#auth'); a.classList.remove('hidden'); $('#app').classList.add('hidden');
    a.innerHTML = `<div class="card auth"><h2>DSfiy</h2><p class="err">Erro ao carregar.</p><small>${esc(e.message || e)}</small></div>`;
  }
})();
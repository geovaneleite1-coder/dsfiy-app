// DSfiy - processo principal: janela, banco local (electron-store), autenticação e diálogos.
const { app, BrowserWindow, ipcMain, dialog, protocol, net, Menu } = require('electron');
const path = require('path'), fs = require('fs'), crypto = require('crypto');
const { pathToFileURL } = require('url');
const Store = require('electron-store');
const store = new Store({ name: 'dsfiy-db' });

// Esquema "media://" serve os arquivos locais com CORS (necessário para o AnalyserNode funcionar).
protocol.registerSchemesAsPrivileged([{
  scheme: 'media',
  privileges: { standard: true, stream: true, supportFetchAPI: true, corsEnabled: true, bypassCSP: true }
}]);

let cur = null; // id do usuário logado (sessão em memória)
const users = () => store.get('users', {});
const save = u => store.set('users', u);
const hash = (p, salt) => crypto.scryptSync(p, salt, 64).toString('hex');
const passOk = (u, p) => crypto.timingSafeEqual(Buffer.from(hash(p, u.salt), 'hex'), Buffer.from(u.hash, 'hex'));
const pub = (id, u) => ({ id, name: u.name, email: u.email, avatar: u.avatar, data: u.data });
const bad = err => ({ ok: false, err });
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KEYS = ['playlists', 'likes', 'history', 'plays', 'links', 'custom', 'rpm', 'vol'];
const AUDIO = /\.(mp3|wav|ogg|flac|m4a)$/i;

const H = (ch, fn) => ipcMain.handle(ch, (_e, a) => {
  try { return fn(a || {}); } catch (x) { console.error(x); return bad('Erro interno.'); }
});

H('songs', () => require('./songs.json'));

H('reg', a => {
  const u = users(), id = String(a.id || '').toLowerCase().trim(), email = String(a.email || '').toLowerCase().trim();
  if (!/^[a-z0-9_]{3,20}$/.test(id)) return bad('Usuário: 3 a 20 caracteres (a-z, 0-9, _).');
  if (!MAIL.test(email)) return bad('E-mail inválido.');
  if (String(a.pass || '').length < 6) return bad('A senha precisa ter ao menos 6 caracteres.');
  if (u[id] || Object.values(u).some(x => x.email === email)) return bad('Usuário ou e-mail já cadastrado.');
  const salt = crypto.randomBytes(16).toString('hex');
  u[id] = {
    name: String(a.name || id).trim().slice(0, 40) || id, email, salt, hash: hash(a.pass, salt), avatar: '',
    data: { playlists: [], likes: [], history: [], plays: {}, links: {}, custom: [], rpm: 33, vol: 0.8 }
  };
  save(u); cur = id; store.delete('session');
  return { ok: true, user: pub(id, u[id]) };
});

H('login', a => {
  const u = users(), k = String(a.id || '').toLowerCase().trim();
  const id = u[k] ? k : Object.keys(u).find(i => u[i].email === k);
  if (!id || !passOk(u[id], String(a.pass || ''))) return bad('Credenciais inválidas.');
  cur = id; a.remember ? store.set('session', id) : store.delete('session');
  return { ok: true, user: pub(id, u[id]) };
});

H('session', () => {
  const u = users(), id = cur || store.get('session');
  if (id && u[id]) { cur = id; return { ok: true, user: pub(id, u[id]) }; }
  return { ok: false };
});

H('logout', () => { cur = null; store.delete('session'); return { ok: true }; });

H('update', a => {
  const u = users(), me = u[cur]; if (!me) return bad('Sem sessão.');
  if (a.email !== undefined) {
    const email = String(a.email).toLowerCase().trim();
    if (!MAIL.test(email)) return bad('E-mail inválido.');
    if (Object.keys(u).some(i => i !== cur && u[i].email === email)) return bad('E-mail já em uso.');
    me.email = email;
  }
  if (a.name !== undefined) me.name = String(a.name).trim().slice(0, 40) || me.name;
  if (a.avatar !== undefined) me.avatar = String(a.avatar);
  save(u); return { ok: true, user: pub(cur, me) };
});

H('pass', a => {
  const u = users(), me = u[cur]; if (!me) return bad('Sem sessão.');
  if (!passOk(me, String(a.old || ''))) return bad('Senha atual incorreta.');
  if (String(a.next || '').length < 6) return bad('Nova senha: mínimo de 6 caracteres.');
  me.salt = crypto.randomBytes(16).toString('hex'); me.hash = hash(a.next, me.salt);
  save(u); return { ok: true };
});

// Exclusão real: remove usuário, playlists, curtidas, histórico e preferências do armazenamento.
H('del', a => {
  const u = users(), me = u[cur]; if (!me) return bad('Sem sessão.');
  const c = String(a.confirm || '');
  if (c !== 'EXCLUIR' && !passOk(me, c)) return bad('Confirmação incorreta.');
  delete u[cur]; save(u); cur = null; store.delete('session');
  return { ok: true };
});

H('set', patch => {
  const u = users(), me = u[cur]; if (!me) return bad('Sem sessão.');
  for (const k of KEYS) if (k in patch) me.data[k] = patch[k];
  save(u); return { ok: true };
});

H('audio', async a => {
  const r = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow(), {
    properties: ['openFile', ...(a.multi ? ['multiSelections'] : [])],
    filters: [{ name: 'Áudio', extensions: ['mp3', 'wav', 'ogg', 'flac', 'm4a'] }]
  });
  return r.canceled ? [] : r.filePaths;
});

H('image', async () => {
  const r = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow(), {
    properties: ['openFile'], filters: [{ name: 'Imagem', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif'] }]
  });
  if (r.canceled) return null;
  const f = r.filePaths[0];
  if (fs.statSync(f).size > 2 * 1024 * 1024) return bad('Imagem acima de 2 MB.');
  const ext = path.extname(f).slice(1).toLowerCase().replace('jpg', 'jpeg');
  return { ok: true, url: `data:image/${ext};base64,${fs.readFileSync(f).toString('base64')}` };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 1100, minHeight: 680, backgroundColor: '#F3EDE2', title: 'DSfiy',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.webContents.on('preload-error', (_event, preloadPath, error) => {
    console.error(`Falha ao carregar o preload (${preloadPath}):`, error);
  });
  win.webContents.on('did-fail-load', (_event, code, description, url, isMainFrame) => {
    if (isMainFrame) console.error(`Falha ao carregar ${url} (${code}): ${description}`);
  });
  win.loadFile(path.join(__dirname, 'index.html')).catch(error => {
    console.error('Falha ao abrir index.html:', error);
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  protocol.handle('media', async req => {
    const p = decodeURIComponent(new URL(req.url).pathname.slice(1));
    if (!AUDIO.test(p)) return new Response('Forbidden', { status: 403 });
    const r = await net.fetch(pathToFileURL(p).href, { headers: req.headers });
    const h = new Headers(r.headers); h.set('Access-Control-Allow-Origin', '*');
    return new Response(r.body, { status: r.status, headers: h });
  });
  createWindow();
  app.on('activate', () => BrowserWindow.getAllWindows().length || createWindow());
});
app.on('window-all-closed', () => process.platform !== 'darwin' && app.quit());

// Ponte segura: expõe apenas canais IPC explícitos ao renderer (contextIsolation ativo).
const { contextBridge, ipcRenderer } = require('electron');
const ch = ['songs', 'reg', 'login', 'session', 'logout', 'update', 'pass', 'del', 'set', 'audio', 'image'];
contextBridge.exposeInMainWorld('api', Object.fromEntries(ch.map(c => [c, a => ipcRenderer.invoke(c, a)])));

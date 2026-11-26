const { app, BrowserWindow, protocol, shell, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs/promises');

// Optional: set this to load your live https site instead of the bundled copy. Not needed for Google sign-in.
const SITE_URL = '';

const APP_DIR = path.join(__dirname, 'app');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain'
};

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }
]);

if (!app.requestSingleInstanceLock()) { app.quit(); }

// ---- Google sign-in: the browser does the sign-in, then redirects to olympus://auth?credential=... ----
if (process.defaultApp && process.argv.length >= 2) app.setAsDefaultProtocolClient('olympus', process.execPath, [path.resolve(process.argv[1])]);
else app.setAsDefaultProtocolClient('olympus');

let pendingCredential = null;
function handleDeepLink(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'olympus:' || u.hostname !== 'auth') return;
    const cred = u.searchParams.get('credential');
    if (!cred || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(cred)) return;   // must look like a JWT
    if (win && !win.webContents.isLoading()) {
      win.webContents.send('olympus:credential', cred);
      if (win.isMinimized()) win.restore();
      win.focus();
    } else pendingCredential = cred;
  } catch (e) {}
}
app.on('open-url', (e, url) => { e.preventDefault(); handleDeepLink(url); });
ipcMain.on('olympus:google-signin', (_e, url) => { if (/^https:\/\//.test(url)) shell.openExternal(url); });

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1240, height: 820, minWidth: 760, minHeight: 560,
    title: 'Olympus', backgroundColor: '#FAF7F0',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.webContents.on('did-finish-load', () => {
    if (pendingCredential) { win.webContents.send('olympus:credential', pendingCredential); pendingCredential = null; }
  });
  win.loadURL(SITE_URL || 'app://olympus/index.html');

  // links to other sites open in the normal browser
  const home = SITE_URL ? new URL(SITE_URL).origin : 'app://olympus';
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(home)) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); }
  });
}

app.whenReady().then(() => {
  protocol.handle('app', async (req) => {
    try {
      let p = decodeURIComponent(new URL(req.url).pathname);
      if (p === '/' || p === '') p = '/index.html';
      const file = path.normalize(path.join(APP_DIR, p));
      if (!file.startsWith(APP_DIR)) return new Response('Forbidden', { status: 403 });
      const data = await fs.readFile(file);
      return new Response(data, { headers: { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' } });
    } catch (e) {
      return new Response('Not found', { status: 404 });
    }
  });
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: 'appMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' }
  ]));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('second-instance', (_e, argv) => { const l = argv.find(a => a.startsWith('olympus://')); if (l) handleDeepLink(l); if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('olympusDesktop', {
  isDesktop: true,
  // open the browser sign-in page (main only opens https links)
  signIn: (url) => ipcRenderer.send('olympus:google-signin', String(url)),
  // called with the Google credential once the browser hands it back via olympus://auth
  onCredential: (cb) => ipcRenderer.on('olympus:credential', (_e, cred) => cb(cred))
});

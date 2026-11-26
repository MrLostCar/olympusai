// Copies the website files (one folder up) into ./app so the desktop app always matches the site.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..'), dst = path.join(__dirname, '..', 'app');
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
for (const f of ['index.html', 'privacy.html', 'terms.html', 'manifest.webmanifest']) {
  if (fs.existsSync(path.join(src, f))) fs.copyFileSync(path.join(src, f), path.join(dst, f));
}
fs.cpSync(path.join(src, 'icons'), path.join(dst, 'icons'), { recursive: true });
console.log('Copied site files into', dst);

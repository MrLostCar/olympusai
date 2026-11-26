OLYMPUS AI - Cloudflare Pages package
1. Upload this folder/zip to Cloudflare Pages (Direct Upload).
2. Create a Google OAuth client ID with your pages.dev address as an authorized origin.
3. Open index.html, find GOOGLE_CLIENT_ID near the end, paste your ID, re-upload.
Guests work without any setup.

NEW: OLYMPUS HOME PAGE. The site now opens on a home page with no AI on it: the morphing dot-matrix logo, the title, a "Launch AI" button, the Oracle of the day, your stats, and a short About section with the four gods (click one to start a chat with it). The new-chat screen is now just the god picker + the message box. Get back to home any time with "Olympus home" in the sidebar or by clicking the OLYMPUS logo in the sidebar. Launch AI always starts a new chat (older chats stay in the sidebar). The sidebar is hidden on the home page. Signed-out visitors see the home page first; the sign-in / guest card only appears when they press Launch AI.
INSTALL AS AN APP: the home page has a "Download for Mac" button under Launch AI. It installs Olympus as a standalone app (Chrome/Edge: install prompt; Safari: File > Add to Dock). This needs the site to be opened from its https address. Keep manifest.webmanifest, sw.js and the icons/ folder next to index.html when you upload.
GLASS: the whole app now has a frosted-glass look over a soft moving colour backdrop (light, dark and Apollo).
FIXED: "New chat" from inside a chat now brings the message box back to the new-chat screen.

Apollo (god of prophecy and light) — a 4th model with a white + blue "future" look and a dot-matrix logo that re-forms into new shapes every few seconds. Pick him on the home screen or in the model dropdown. Set his model ID in Settings if you want something other than the default.

MODES: every god now uses the same free model (openrouter/free). What changes is how it is used:
  Zeus    - fastest host, low thinking, temp 0.5, short replies, small memory
  Athena  - high thinking, temp 0.3, long detailed replies, biggest memory
  Olympus - balanced: medium thinking, temp 0.7, medium length
  Apollo  - low-latency host, medium thinking, temp 0.85, forward-looking tone
(If you previously typed a custom Model ID for a god in Settings, that is kept. Clear it to use openrouter/free.)

MAC APP (.dmg): "Download for Mac" now downloads a real Olympus-mac.dmg.
The app is an Electron wrapper in desktop-app/ (it bundles this site, so it works as a normal Mac app).
A .dmg can only be built on a Mac, so GitHub builds it for you:
  1. Put this whole folder in a GitHub repo.
  2. Repo > Actions > "Build Mac DMG" > Run workflow (about 5 min). It publishes Olympus-mac.dmg to the repo's Releases.
  3. In index.html find DMG_URL and replace YOUR-USERNAME/olympus-ai with your repo, then re-upload the site.
Or on a Mac: cd desktop-app && npm install && npm run dist  -> desktop-app/dist/Olympus-mac.dmg
The DMG is not Apple-notarized, so the first launch needs right-click > Open.
The button downloads the DMG straight away from DMG_URL (no install-as-web-app steps).
Google sign-in doesn't work inside the app (guest + OpenRouter key do); set SITE_URL in desktop-app/main.js to your https address if you need it.

GOOGLE SIGN-IN IN THE MAC APP: Google blocks sign-in inside embedded windows, so the app opens your browser to sign in,
then your browser hands the login back to the app through an olympus:// link.
  1. In index.html find SITE_URL (right under GOOGLE_CLIENT_ID) and set it to your live https address.
     It must be an address already listed as an authorized JavaScript origin for your Google client ID.
  2. Re-upload the site, then rebuild the DMG (Actions > Build Mac DMG), since the app bundles index.html.
  3. In the app: Launch AI > Continue with Google > finish in the browser > click Open Olympus when asked.

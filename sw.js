// Backlog Wallet - service worker
//
// Goal: behave like an installable app and open without a network too (app.js then shows a
// read-only copy of the library it keeps in this browser).
// We cache ONLY the static shell (HTML/CSS/JS/icons/fonts/CDN libraries).
// Firebase Auth and Firestore requests are NEVER intercepted below - they
// always go straight to the network, because that is live user data and must
// not be served from a stale copy.
//
// IMPORTANT for every deploy that changes index.html / styles.css / app.js:
// bump CACHE_VERSION below by one. Without it, users' browsers may keep
// serving the old version from cache for a while.
//
// There is a second mechanism: styles.css and app.js are loaded from
// index.html with a "?v=" suffix (e.g. app.js?v=28). It gets around the
// host's edge cache (e.g. Cloudflare), which can keep an old copy of a file
// even when the service worker below already has a new CACHE_VERSION - that
// cache sits in front of the browser, not inside it. Whenever those two files
// change, bump BOTH numbers together: CACHE_VERSION here and "?v=" in the
// <script>/<link> tags in index.html (the paths in APP_SHELL below must match
// them exactly, otherwise the precache grabs the old version).

const CACHE_VERSION = 'v128';
const CACHE_NAME = `backlog-wallet-${CACHE_VERSION}`;

// Our own files - they must always match what is actually deployed.
// Paths are relative to the site root.
const APP_SHELL = [
  '/',
  '/index.html',
  '/styles.css?v=128',
  '/app.js?v=128',
  '/manifest.json',
  '/static.css?v=7',
  '/features/',
  '/faq/',
  '/changelog/',
  '/privacy/',
  '/terms/',
  '/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  '/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  '/vendor/fonts/Onest-latin-var.woff2',
  '/vendor/fonts/Onest-latin-ext-var.woff2',
  '/vendor/fonts/IBMPlexMono-Regular.woff',
  '/vendor/fonts/IBMPlexMono-Medium.woff',
  '/vendor/fonts/IBMPlexMono-SemiBold.woff',
  '/vendor/fonts/IBMPlexMono-Bold.woff',
  '/vendor/chartjs/chart-4.4.7.umd.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/og-banner.png'
];

// External libraries - worth having offline, but they are not our files, so we cache them
// on a best-effort basis (stale-while-revalidate) without requiring them at install time
// (so a missing network on the first visit does not break the whole service worker install).
const RUNTIME_CACHEABLE_HOSTS = [
  'www.gstatic.com'
];
// Without these the app cannot tell who is signed in, so they are fetched ahead, when possible.
// Keep in step with the <script> tags in index.html.
const FIREBASE_FILES = ['app', 'auth', 'firestore'].map((n) => `https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`);

// asked for with CORS, so a failed download is recognised and never stored
function fetchLibrary(url) { return fetch(url, { mode: 'cors', credentials: 'omit' }); }
function precacheLibraries(cache) {
  return Promise.all(FIREBASE_FILES.map((u) => fetchLibrary(u).then((res) => (res.ok ? cache.put(u, res) : null)).catch(() => null)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache: 'reload' skips the browser's HTTP cache, so the new version is stored, not an old copy
      .then((cache) => cache.addAll(APP_SHELL.map((u) => new Request(u, { cache: 'reload' }))).then(() => precacheLibraries(cache)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

function isAppShellRequest(url) {
  return url.origin === self.location.origin;
}

function isRuntimeCacheableRequest(url) {
  return RUNTIME_CACHEABLE_HOSTS.includes(url.hostname);
}

// Firebase Auth/Firestore and everything outside these two groups passes by the service worker
// untouched - see the note at the top.
function isNeverCached(url) {
  return url.hostname.includes('firebaseio.com') ||
         url.hostname.includes('googleapis.com') ||
         url.hostname.includes('firebaseapp.com') && url.pathname.includes('/__/auth');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (isNeverCached(url)) return;
  if (!isAppShellRequest(url) && !isRuntimeCacheableRequest(url)) return;

  // Pages (HTML) come from the network first, so an update shows up right away; the cached copy
  // is used offline, or when the network takes longer than 4 seconds.
  // Page loads like /?view=faq or /?source=pwa share one cached shell, so the query part is ignored.
  const isPage = req.mode === 'navigate';
  if (isPage) {
    const fromCache = () => caches.open(CACHE_NAME)
      .then((cache) => cache.match(req, { ignoreSearch: true }).then((m) => m || cache.match('/index.html')));
    event.respondWith(new Promise((resolve) => {
      let done = false;
      const finish = (res) => { if (!done && res) { done = true; resolve(res); } };
      const timer = setTimeout(() => { fromCache().then(finish); }, 4000);
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && !url.search) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          clearTimeout(timer);
          finish(res);
        })
        .catch(() => fromCache().then((m) => { clearTimeout(timer); if (!done) { done = true; resolve(m || Response.error()); } }));
    }));
    return;
  }

  // Other files: stale-while-revalidate - answer from the cache right away if there is one,
  // and fetch a fresher copy in the background for next time. Offline -> the cache stays.
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: isPage }).then((cached) => {
        const network = (isAppShellRequest(url) ? fetch(req) : fetchLibrary(req.url).catch(() => fetch(req)))
          .then((res) => {
            if (res && res.status === 200 && !isPage) cache.put(req, res.clone());
            else if (res && res.status === 200 && !url.search) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached || (isPage ? cache.match('/index.html') : undefined));
        return cached || network;
      })
    )
  );
});

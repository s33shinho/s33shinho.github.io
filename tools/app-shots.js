// Takes the pictures of the app used on the landing page and in manifest.json.
// Run after a visible change of the home or Spending screen:  node tools/app-shots.js
// Needs Playwright (Chromium) and python3 with Pillow (for WebP). The library below is made up.
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'icons');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp' };

// name, store, price in EUR, days ago, status
const LIB = [
    ['Celeste', 'Kluczykarnia', 7.2, 4, 'completed'], ['Hades', 'GOG', 18.74, 9, 'completed'], ['Persona 5 Royal', 'PlayStation', 28.13, 16, 'not_completed'],
    ['Metroid Dread', 'Nintendo', 49.99, 36, 'in_progress'], ['Disco Elysium', 'GOG', 9.99, 31, 'not_completed'], ['Balatro', 'Steam', 13.99, 45, 'endless'],
    ["Baldur's Gate 3", 'Steam', 59.99, 58, 'in_progress'], ['Control', 'Epic Games', 9.89, 74, 'completed'], ['Stardew Valley', 'Nintendo', 13.99, 90, 'endless'],
    ['Outer Wilds', 'Xbox', 22.99, 101, 'completed'], ['Elden Ring', 'Steam', 41.99, 120, 'not_completed'], ['Tunic', 'Epic Games', 13.72, 138, 'not_completed'],
    ['Alan Wake 2', 'Epic Games', 29.99, 155, 'completed'], ['Sekiro', 'Steam', 29.99, 171, 'wont_play'], ['Pentiment', 'Xbox', 19.99, 190, 'completed'],
    ['Animal Well', 'Steam', 22.99, 214, 'not_completed'], ['Slay the Spire', 'Steam', 6.24, 236, 'completed'], ['Lies of P', 'PlayStation', 38.5, 251, null],
    ['Inscryption', 'Steam', 9.99, 280, 'completed'], ['Dredge', 'Steam', 14.99, 301, 'not_completed'], ['Cyberpunk 2077', 'GOG', 29.99, 322, 'completed'],
    ['Sea of Stars', 'Nintendo', 33.99, 351, 'not_completed'], ['Hollow Knight', 'Steam', 7.49, 383, 'completed'], ['Death Stranding', 'PlayStation', 19.99, 402, 'wont_play'],
    ['Pizza Tower', 'Steam', 19.5, 436, 'completed'], ['The Witcher 3', 'GOG', 9.99, 470, 'completed'], ['Return of the Obra Dinn', 'Steam', 17.99, 511, 'completed'],
    ['Red Dead Redemption 2', 'Steam', 23.99, 548, 'not_completed'], ['Portal 2', 'Steam', 1.95, 590, 'completed'], ['Dead Cells', 'Nintendo', 12.49, 641, 'completed'],
    ['Ori and the Will of the Wisps', 'Xbox', 9.89, 702, 'completed'], ['Subnautica', 'Epic Games', 14.99, 766, 'not_completed']
];
// the pictures always show the same day: late in the year and in the month, so every figure has something to show
const TODAY = Date.parse('2026-12-23T12:00:00Z');
const day = (n) => new Date(TODAY - n * 86400000).toISOString().slice(0, 10);
const games = LIB.map(([name, source, price, ago, status], i) => ({ id: 'g' + i, name, source, ownership: source === 'Nintendo' ? 'physical' : 'digital', date: day(ago), price, currency: 'EUR', priceChf: price * 0.94, status }));

// stands in for Firebase: one signed-in account that holds the library above
const FIREBASE = `(() => {
    const DB = { 'users/u1': { games: ${JSON.stringify(games)}, wishGoals: [], profile: { nickname: 'Alex', currency: 'EUR', theme: '' } } };
    const snap = p => ({ exists: !!DB[p], id: p.split('/')[1], data: () => DB[p] && JSON.parse(JSON.stringify(DB[p])) });
    const doc = p => ({ path: p, get: async () => snap(p), set: async d => { DB[p] = Object.assign({}, DB[p], d); }, update: async () => {}, delete: async () => {}, onSnapshot: () => () => {} });
    const list = { docs: [], forEach() {}, size: 0, empty: true };
    const coll = c => { const q = { doc: i => doc(c + '/' + i), orderBy: () => q, limit: () => q, where: () => q, get: async () => list, add: async () => {} }; return q; };
    const u = { uid: 'u1', email: 'alex@example.com', displayName: 'Alex', emailVerified: true, providerData: [], metadata: { creationTime: '2026-01-01T00:00:00Z' }, updateProfile: async () => {}, reload: async () => {}, getIdToken: async () => 'x' };
    const a = { currentUser: u, onAuthStateChanged: f => setTimeout(() => f(u), 20), signOut: async () => {}, setPersistence: async () => {} };
    const auth = () => a; auth.Auth = { Persistence: { LOCAL: 'l', SESSION: 's' } }; auth.EmailAuthProvider = { credential: () => ({}) };
    const firestore = () => ({ collection: coll, runTransaction: async f => f({ get: r => r.get(), set: (r, d) => r.set(d) }) });
    firestore.FieldValue = { delete: () => null, serverTimestamp: () => Date.now(), increment: n => n };
    window.firebase = { initializeApp() {}, auth, firestore };
})();`;

async function shoot(browser, { file, w, h, scale, theme, view, mobile }) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, isMobile: !!mobile, hasTouch: !!mobile, colorScheme: theme, locale: 'en-GB', serviceWorkers: 'block' });
    await ctx.route('**/*', r => {
        const u = new URL(r.request().url());
        if (u.hostname === 'www.gstatic.com') return r.fulfill({ contentType: 'application/javascript', body: u.pathname.endsWith('app-compat.js') ? FIREBASE : '' });
        if (u.hostname !== 'backlogwallet.com') return r.abort();
        const f = path.join(ROOT, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname));
        return fs.existsSync(f) ? r.fulfill({ contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
    });
    const page = await ctx.newPage();
    await page.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }));     // as installed: the bar floats
    await page.addInitScript((today) => { const Real = Date, off = today - Real.now(); window.Date = class extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.now() + off); } static now() { return Real.now() + off; } }; }, TODAY);
    await page.addInitScript(() => { const s = localStorage; s.setItem('storageNoticeSeen', '1'); const now = new Date(); s.setItem('yearCardDismissed', String(now.getFullYear() - (now.getMonth() === 0 ? 1 : 0))); s.setItem('onThisDayDismissed', new Date().toISOString().slice(0, 10)); });
    await page.goto('https://backlogwallet.com/');
    await page.waitForTimeout(1500);
    await page.evaluate(v => showView(v), view);
    await page.waitForTimeout(1800);
    const png = path.join(os.tmpdir(), 'shot-' + path.basename(file) + '.png');
    await page.screenshot({ path: png });
    await ctx.close();
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\ni=Image.open(sys.argv[1]).convert("RGB")\no=sys.argv[2]\ni.save(o,quality=82,method=6) if o.endswith(".webp") else i.quantize(256,dither=0).save(o,optimize=True)', png, path.join(OUT, file)]);
    fs.unlinkSync(png);
    console.log(file, Math.round(fs.statSync(path.join(OUT, file)).size / 1024) + ' KB');
}

(async () => {
    const browser = await chromium.launch();
    const phone = { w: 390, h: 800, scale: 2, mobile: true };
    await Promise.all([
        ...['dark', 'light'].flatMap(theme => ['home', 'spending'].map(view => shoot(browser, { ...phone, theme, view, file: `app-${view}-${theme}.webp` }))),
        shoot(browser, { w: 1280, h: 720, scale: 1, theme: 'light', view: 'home', file: 'screenshot-wide.png' }),
        shoot(browser, { w: 432, h: 936, scale: 1.25, mobile: true, theme: 'light', view: 'home', file: 'screenshot-narrow.png' })
    ]);
    await browser.close();
})();

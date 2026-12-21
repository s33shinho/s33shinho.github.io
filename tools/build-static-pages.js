#!/usr/bin/env node
// Builds the static, crawlable pages (features, faq, changelog, privacy, terms), static.css and sitemap.xml.
// FAQ, Privacy and Terms are taken from the strings in app.js, so they stay in sync with the app.
// The changelog is written by hand in tools/changelog.html (newest release first).
// Run from the repo root after changing those texts:  node tools/build-static-pages.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const SITE = 'https://backlogwallet.com';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function str(key) {
    const m = app.match(new RegExp(key + ': ("(?:[^"\\\\]|\\\\.)*")'));
    if (!m) throw new Error('missing translation ' + key);
    return JSON.parse(m[1]);
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const NAV = [['/', 'App'], ['/features/', 'Features'], ['/faq/', 'FAQ'], ['/changelog/', 'Changelog'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms']];

function page({ slug, title, desc, h1, body, jsonld }) {
    const url = SITE + '/' + (slug ? slug + '/' : '');
    const nav = NAV.map(([href, label]) => {
        const cur = href === '/' + (slug ? slug + '/' : '') ? ' aria-current="page"' : '';
        return `<a href="${href}"${cur}>${label}</a>`;
    }).join('\n            ');
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Backlog Wallet">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${SITE}/icons/og-banner.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#0b0c10" media="(prefers-color-scheme: dark)">
    <meta name="theme-color" content="#f1f2f6" media="(prefers-color-scheme: light)">
    <link rel="icon" type="image/png" href="/icons/icon-192.png">
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
    <link rel="manifest" href="/manifest.json">
    <script>try { var th = localStorage.getItem('theme'); if (th === 'light' || (!th && matchMedia('(prefers-color-scheme: light)').matches)) document.documentElement.setAttribute('data-theme', 'light'); } catch (e) {}</script>
    <link rel="stylesheet" href="/static.css?v=7">${jsonld ? '\n    <script type="application/ld+json">' + JSON.stringify(jsonld) + '</script>' : ''}
</head>
<body>
    <a class="skip-link" href="#content">Skip to content</a>
    <header class="site-head">
        <a class="brand" href="/"><svg class="bw-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="10" class="bw-mark-bg"/><path d="M9 12.5a3 3 0 0 1 3-3h10.5v3.5" class="bw-mark-ln"/><path d="M9 12.5v8a3 3 0 0 0 3 3h12v-11H12a3 3 0 0 1-3-3" class="bw-mark-ln"/><circle cx="20.5" cy="18" r="1.4" class="bw-mark-dot"/></svg>Backlog Wallet</a>
        <nav aria-label="Main">
            ${nav}
        </nav>
    </header>
    <main id="content" tabindex="-1">
        <h1>${esc(h1)}</h1>
${body}
    </main>
    <footer class="site-foot">
        <p class="foot-links"><a href="/">Open the app</a> <a href="/privacy/">Privacy Policy</a> <a href="/terms/">Terms &amp; Conditions</a> <a href="mailto:info@backlogwallet.com">info@backlogwallet.com</a></p>
        <div>Built by one person, updated when I get to it.</div>
    </footer>
</body>
</html>
`;
}

const cta = `<p class="cta"><a class="btn" href="/">Open Backlog Wallet</a></p>`;

// ---------- features
const features = [
    ['Purchases', 'Log the title, price, currency, store, date and whether you own it digitally or physically. Add games one at a time, paste a whole list, import the games on your Steam account, or use Smart import on a Steam purchase history, a screenshot or a photo of a receipt (read on your device, never uploaded) and review the result before anything is saved.'],
    ['Statuses', 'Mark each game as completed, in progress, will play, endless or one you will not play. Set statuses in bulk for many games at once.'],
    ['Currencies', 'Prices stay exactly as you paid them. Totals can be shown in any of 20+ currencies. A price in another currency is converted at the rate from the day you add the game.'],
    ['Spending charts', 'Spending per month, quarter or year, spending per store, digital versus physical, and year-over-year comparison. Every chart can be saved as a PNG.'],
    ['Cost insights', 'Cost per completed game, the value of your unplayed backlog, and how this year compares with the same period last year.'],
    ['Year in Review', 'A summary of your year in games: total spent, number of purchases, the store you used most, most active month and priciest purchase, with a purchase heatmap and slides you can download as images.'],
    ['Savings goals', 'Save up for a game you want and track how far along you are.'],
    ['Virtual shelf, achievements and What to play?', 'See your library as a shelf of generated covers, unlock badges as it grows, or let the app pick something from your backlog when you cannot decide.'],
    ['Sync and backup', 'Your library lives in your account, so it is the same on your phone and your computer. Changes made on two devices are merged. Export to JSON or CSV whenever you like.'],
    ['Installable and works offline', 'Backlog Wallet can be installed like an app from your browser. Without a connection it shows the last saved copy of your library; changes need a connection.'],
    ['Private by design', 'Other users cannot see your library unless you share it. You can share a read-only public link if you choose to, take part in the optional ranking, and delete your account and all data at any time.']
];
const featuresBody = '        <p class="lead">A ledger for the games you buy. Log what you paid, where you bought it and when. Backlog Wallet adds it up, converts it to your currency and shows how much of your library is still unplayed. It is free.</p>\n' +
    features.map(([t, d]) => `        <section class="feature"><h2>${esc(t)}</h2><p>${esc(d)}</p></section>`).join('\n') + '\n        ' + cta;

// ---------- faq
const faqHtml = str('faqHtml');
const faqItems = [];
faqHtml.replace(/<h3>(.*?)<\/h3><p>(.*?)<\/p>/g, (_, q, a) => { faqItems.push([plain(q), plain(a)]); return ''; });
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

// ---------- privacy / terms (strip in-app handlers)
const clean = (h) => h.replace(/<a href='#' onclick="showView\('privacy'\); return false;">/g, '<a href="/privacy/">')
    .replace(/right here: <a href='#' onclick='clearLocalData\(\); return false;'>/g, 'from the Privacy Policy inside the app: <a href="/?view=privacy">');

const pages = [
    { slug: 'features', title: 'Backlog Wallet - Features', h1: 'What Backlog Wallet does',
      desc: 'Track your game purchases, see what your library cost you, convert 20+ currencies, and get a Year in Review. Free.',
      body: featuresBody, jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Backlog Wallet', url: SITE + '/', applicationCategory: 'FinanceApplication', operatingSystem: 'Any (web browser)', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: 'A ledger for the games you buy: track purchases, spending, currencies and backlog progress.' } },
    { slug: 'faq', title: 'Backlog Wallet - FAQ', h1: 'Frequently asked questions',
      desc: 'Answers about Backlog Wallet: is it free, importing Steam purchases, currencies, where your data is stored and deleting your account.',
      body: '        ' + faqHtml.replace(/<h3>/g, '<h2>').replace(/<\/h3>/g, '</h2>') + '\n        ' + cta, jsonld: faqLd },
    { slug: 'changelog', title: 'Backlog Wallet - Changelog', h1: 'Changelog',
      desc: 'What changed in Backlog Wallet, release by release.',
      body: '        ' + fs.readFileSync(path.join(__dirname, 'changelog.html'), 'utf8').trim().replace(/\n/g, '\n        ') },
    { slug: 'privacy', title: 'Backlog Wallet - Privacy Policy', h1: 'Privacy Policy',
      desc: 'What Backlog Wallet stores, why, where, and how you can export or delete your data.',
      body: '        ' + clean(str('privacyHtml')).replace(/<h3>/g, '<h2>').replace(/<\/h3>/g, '</h2>') },
    { slug: 'terms', title: 'Backlog Wallet - Terms & Conditions', h1: 'Terms & Conditions',
      desc: 'The terms for using Backlog Wallet.',
      body: '        ' + clean(str('termsHtml')).replace(/<h3>/g, '<h2>').replace(/<\/h3>/g, '</h2>') }
];
pages.forEach((p) => {
    fs.mkdirSync(path.join(root, p.slug), { recursive: true });
    fs.writeFileSync(path.join(root, p.slug, 'index.html'), page(p));
});

// ---------- shared stylesheet (same tokens as the app)
fs.writeFileSync(path.join(root, 'static.css'), `/* Styles for the static pages (features, faq, changelog, privacy, terms). Generated by tools/build-static-pages.js */
@font-face { font-family: 'Onest'; font-weight: 100 900; font-display: swap; src: url('/vendor/fonts/Onest-latin-var.woff2') format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Onest'; font-weight: 100 900; font-display: swap; src: url('/vendor/fonts/Onest-latin-ext-var.woff2') format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
:root { --bg: #0b0c10; --panel: #16171d; --border: #262832; --text: #c9ccd6; --dim: #9ba0ad; --white: #f4f5f8; --blue: #7084ff; --btn: #7084ff; --btn-ink: #0b0c10; --coin: #7084ff; color-scheme: dark; }
:root[data-theme="light"] { --bg: #f1f2f6; --panel: #ffffff; --border: #e8e9ef; --text: #3b3f4a; --dim: #6b7080; --white: #111318; --blue: #3d5afe; --btn: #3d5afe; --btn-ink: #ffffff; --coin: #3d5afe; color-scheme: light; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.65 'Onest', system-ui, -apple-system, "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
a { color: var(--blue); }
a:focus-visible, .btn:focus-visible { outline: 3px solid var(--blue); outline-offset: 2px; }
#content:focus { outline: none; }
.skip-link { position: fixed; top: 8px; left: 8px; z-index: 10; padding: 10px 16px; background: var(--blue); color: var(--btn-ink); font-weight: 700; border-radius: 999px; text-decoration: none; transform: translateY(-200%); }
.skip-link:focus { transform: none; }
.site-head { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 24px; padding: 12px max(16px, calc((100% - 860px) / 2)); background: color-mix(in srgb, var(--bg) 88%, transparent); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); }
.brand { display: inline-flex; align-items: center; gap: 10px; color: var(--white); font-weight: 700; font-size: 17px; letter-spacing: -0.01em; text-decoration: none; }
.bw-mark { width: 30px; height: 30px; flex: none; }
.bw-mark-bg { fill: var(--white); }
.bw-mark-ln { fill: none; stroke: var(--bg); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.bw-mark-dot { fill: var(--bg); }
.site-head nav { display: flex; flex-wrap: wrap; gap: 4px; }
.site-head nav a { color: var(--dim); text-decoration: none; padding: 6px 12px; border-radius: 999px; font-size: 14.5px; font-weight: 500; }
.site-head nav a:hover { color: var(--white); background: var(--panel); }
.site-head nav a[aria-current="page"] { color: var(--white); background: var(--panel); }
main { max-width: 860px; margin: 0 auto; padding: 28px 16px 48px; }
h1 { color: var(--white); font-weight: 750; font-size: clamp(36px, 7vw, 54px); line-height: 1.05; margin: 0 0 22px; letter-spacing: -0.03em; }
h2, h3 { color: var(--white); font-weight: 700; letter-spacing: -0.015em; line-height: 1.3; margin: 30px 0 8px; }
h2 { font-size: 20px; }
p, ul { margin: 0 0 14px; }
ul { padding-left: 22px; }
.lead { font-size: 18px; }
.feature { background: var(--panel); border-radius: 22px; padding: 4px 22px 10px; margin: 0 0 12px; }
.feature h2 { margin-top: 18px; }
.policy-summary { background: var(--panel); padding: 16px 20px; margin: 12px 0 18px; border-radius: 18px; }
.policy-summary ul { margin: 6px 0 8px 18px; }
.policy-summary p { margin: 0; color: var(--dim); font-size: 14px; }
.log-entry { margin-bottom: 28px; }
.log-head { display: flex; align-items: center; gap: 20px; margin-bottom: 12px; }
.log-title { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.log-rule { flex: 1; border-top: 0; }
.log-table { background: var(--panel); border-radius: 20px; overflow: hidden; }
.log-row { display: grid; grid-template-columns: 112px 1fr; align-items: center; gap: 0 18px; padding: 11px 16px; }
.log-row + .log-row { border-top: 1px solid var(--border); }
.log-tag { justify-self: start; padding: 2px 11px; border-radius: 999px; font-size: 13px; font-weight: 600; line-height: 1.5; color: #fff; }
.log-new { background: var(--blue); color: var(--btn-ink); }
:root[data-theme="light"] .log-new { color: #fff; }
.log-changed { background: #6b7080; }
.log-fixed { background: #11a05a; }
.log-security { background: #8a3a2f; }
.log-text { line-height: 1.5; }
@media (max-width: 620px) { .log-title { font-size: 17px; } .log-row { grid-template-columns: 72px 1fr; gap: 0 10px; padding: 10px 12px; } .log-tag { padding: 2px 8px; font-size: 12.5px; } }
.cta { margin-top: 28px; }
.btn { display: inline-block; padding: 12px 26px; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font-weight: 600; text-decoration: none; }
.btn:hover { opacity: 0.9; }
.site-foot { max-width: 860px; margin: 0 auto; padding: 20px 16px 40px; color: var(--dim); font-size: 14px; }
.site-foot div { margin-top: 6px; }
@media (pointer: coarse) { .site-foot a { display: inline-block; padding: 8px 2px; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`);

// ---------- sitemap + robots
const urls = [['/', '1.0'], ['/features/', '0.8'], ['/faq/', '0.7'], ['/changelog/', '0.5'], ['/privacy/', '0.4'], ['/terms/', '0.3']];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(([u, p]) => `  <url><loc>${SITE}${u}</loc><lastmod>${BUILD_DATE}</lastmod><priority>${p}</priority></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built', pages.map((p) => p.slug).join(', '), '+ static.css, sitemap.xml, robots.txt');

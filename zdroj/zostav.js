// Zo zdroja (kostra zdroj/appka.html + zdroj/styly/*.css + zdroj/kod/*.js, skladá zloz.js) urobí index.html v koreni repozitára (hlava, manifest, offline).
// Spustenie: node zdroj/zostav.js        S --ukazka-ocel pridá do skúšobnej ukážky druhú oceľ (?ocel=b, späť ?ocel=a). Vydanie sa zostavuje vždy bez neho.
const fs = require('fs'), path = require('path');
const ciel = path.join(__dirname, '..', 'index.html');
let s = require('./zloz.js').zloz();
s = s.replace(/^<title>.*<\/title>\n/, '').replace(/^<meta name="claude:viewport-fit-sides"[^\n]*\n/, '');
// temy.js a obrazky.js s číslom verzie: telefón tak nikdy nespojí novú appku so starým súborom z pamäte
const verzia = (s.match(/const VERZIA_APPKY = (\d+);/) || [])[1];
if (!verzia) throw new Error('VERZIA_APPKY sa nenašla');
s = s.replace(/src="(temy|obrazky|misie|kvizy|tyzden|anglictina|rodic-brana|rodic-panel)\.js"/g, (m, n) => `src="${n}.js?v=${verzia}"`);
// úvodné obrázky pre iPhone a iPad (ikony/start, kreslí ich zdroj/uvod-obrazky.js): šírka a výška v bodoch, hustota pixelov
const STARTY = [[440, 956, 3], [420, 912, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3], [390, 844, 3], [375, 812, 3], [414, 896, 3], [414, 896, 2], [414, 736, 3], [375, 667, 2], [320, 568, 2],
  [1032, 1376, 2], [1024, 1366, 2], [834, 1210, 2], [834, 1194, 2], [820, 1180, 2], [834, 1112, 2], [810, 1080, 2], [768, 1024, 2], [744, 1133, 2]];
const starty = STARTY.map(([w, h, d]) => `<link rel="apple-touch-startup-image" media="(device-width: ${w}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${d}) and (orientation: portrait)" href="ikony/start/${w * d}x${h * d}.png">`).join('\n');
const xVzhlad = (s.match(/^const X_VZHLAD = '([a-z-]*)';/m) || [])[1]; // vzhľad rodín s X, vypína sa v kod/03x-svetom-x.js
if (xVzhlad === undefined) throw new Error('X_VZHLAD sa nenašiel');
const koniecHlavy = s.indexOf('</style>') + '</style>'.length;
let hlava = s.slice(0, koniecHlavy), telo = s.slice(koniecHlavy).trim();
hlava = hlava.replace('<style>\n', `<style>
/* Základ stránky (okraje pod lištami telefónu) */
html { padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); }
body { margin: 0; }
[hidden] { display: none !important; }
img { max-width: 100%; }
`);
const OCEL_B = process.argv.includes('--ukazka-ocel');
const ocelB = OCEL_B ? `\n<style>\n${fs.readFileSync(path.join(__dirname, 'ukazka-ocel-b.css'), 'utf8')}</style>\n<script>(function(){try{var m=/[?&]ocel=(a|b)/.exec(location.search);if(m)sessionStorage.setItem('ukazka-ocel',m[1]);if(sessionStorage.getItem('ukazka-ocel')==='b')document.documentElement.dataset.ocel='b';}catch(e){}})()</script>` : '';
const registracia = `<script>
// Offline: appka sa pri prvom otvorení uloží do telefónu.
// Keď príde nová verzia, stránka sa raz sama obnoví, aby ju bolo hneď vidieť.
if ('serviceWorker' in navigator) {
  const mal = !!navigator.serviceWorker.controller;
  let caka = false;
  let posledne = Date.now();
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, () => { posledne = Date.now(); }, { capture: true, passive: true }));
  // Obnova sa nerobí pred očami: až keď dieťa appku opustí (karta sa skryje), alebo keď 30 s nič nerobí a nie je v hre ani v kvíze.
  const obnov = () => {
    let zaneprazdneny = false, hra = false;
    // premena 5.0 sa nesmie prerušiť obnovou (verzia sa zapíše hneď pri jej začiatku, druhá šanca by nebola)
    // ani rozohratá misia, téma do auta, tvorba postavičky, prihlasovanie a mazanie účtu
    try { const C = window.Cloud || {}; hra = !!(st.hra || st.ang || st.flow || st.misia || st.auto || st.faza === 'tvorba' || C.pracuje || C.zmazRozrobene || document.querySelector('.pm')); zaneprazdneny = !!(st.hra || st.ang || st.flow || st.auto || st.faza !== 'appka' || (document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))); } catch (e) {}
    if (!hra && (document.hidden || (!zaneprazdneny && Date.now() - posledne > 30000))) { location.reload(); return; }
    if (!caka) { caka = true; setInterval(obnov, 5000); document.addEventListener('visibilitychange', () => { if (document.hidden) obnov(); }); }
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (mal) obnov(); });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
</script>`;
let html = `<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Svetom</title>
<meta name="description" content="Svetom: každý deň objav niečo nové. Krátke témy o svete pre rodiča a dieťa, aj cestou autom.">
<meta name="theme-color" content="#FBF6EE">
<script>(function(){try{var v=JSON.parse(localStorage.getItem('svet3:rezim'));if(v==='mesacny'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.dataset.rezim='mesacny';document.querySelector('meta[name=theme-color]').content='#1C1A44';}}catch(e){}try{var x=JSON.parse(localStorage.getItem('svet3:x-teraz'));if(x&&(x.do===0||x.do>Date.now()))document.documentElement.dataset.svetomx='1';${xVzhlad ? `if(x&&(x.do===0||x.do>Date.now())){document.documentElement.classList.add('${xVzhlad}');document.querySelector('meta[name=theme-color]').content=document.documentElement.dataset.rezim?'#0A0C16':'#171B30';}` : ''}}catch(e){}})()</script>
<link rel="preload" href="pisma/grandstander-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="pisma/mali-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="pisma/mali-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="ikony/ikona-192.png" type="image/png">
<link rel="apple-touch-icon" href="ikony/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Svetom">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
${starty}
${hlava}${ocelB}
</head>
<body>
${telo}
${registracia}
</body>
</html>
`;
// Bezpečnosť: Content-Security-Policy. Vložené skripty len s presným odtlačkom (sha256), takže podvrhnutý <script> alebo onerror= z textu
// od používateľa sa nespustí. Firebase (gstatic, googleapis), prihlásenie Google (apis.google.com, accounts.google.com, firebaseapp.com),
// emulátor na 127.0.0.1 len pri skúšaní. Hlavičky frame-ancestors, nosniff a ďalšie sú vo firebase.json.
// prehliadač pred výpočtom odtlačku mení CRLF na LF: súbor so CRLF by inak zablokoval všetky vložené skripty
html = html.replace(/\r\n?/g, '\n');
const odtlacky = [...html.matchAll(/<script(?: type="module")?>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${require('crypto').createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${odtlacky.join(' ')} https://www.gstatic.com/firebasejs/ https://apis.google.com`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "connect-src 'self' https://*.googleapis.com https://www.gstatic.com https://apis.google.com http://127.0.0.1:9199 http://127.0.0.1:8180",
  "frame-src 'self' https://svet-za-3-minuty.firebaseapp.com https://accounts.google.com https://apis.google.com",
  "worker-src 'self'", "manifest-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
].join('; ');
const hotove = html.replace('<meta charset="utf-8">\n', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${CSP}">\n`);
if (hotove === html) throw new Error('CSP sa nevložila');
fs.writeFileSync(ciel, hotove);
console.log('index.html', hotove.length, 'znakov,', odtlacky.length, 'odtlačkov skriptov v CSP' + (OCEL_B ? ', SKÚŠOBNÁ UKÁŽKA s oceľou B (nevydávať)' : ''));

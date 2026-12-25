// Offline pre Svetom (Svet za 3 minúty): appka sa pri prvom otvorení uloží do telefónu.
// Vlastné súbory: najprv zo siete, aby nová verzia prišla hneď; bez signálu alebo keď sieť
// mešká viac ako 3 sekundy, z pamäte. Písma, knižnice Firebase a obrázky emoji (e/): z pamäte (nemenia sa).
const VERZIA = 'svet3-v67';
const JADRO = ['./', 'index.html', 'temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js', 'manifest.webmanifest', 'sukromie.html', 'podmienky.html', 'cookies.html', 'licencie.html', 'pravne.css', 'pisma/grandstander-latin.woff2', 'pisma/grandstander-latin-ext.woff2', 'pisma/atkinson-next-latin.woff2', 'pisma/atkinson-next-latin-ext.woff2', 'pisma/mali-400-latin.woff2', 'pisma/mali-400-latin-ext.woff2', 'pisma/mali-600-latin.woff2', 'pisma/mali-600-latin-ext.woff2', 'pisma/mali-700-latin.woff2', 'pisma/mali-700-latin-ext.woff2', 'ikony/ikona-192.png', 'ikony/ikona-512.png', 'z/listok.wav', 'z/strana.wav', 'z/peciatka.wav', 'z/mudra.wav'];

// Veci, ktoré sa medzi verziami nemenia (knižnice Firebase, písma, emoji), majú vlastnú pamäť: nová verzia appky ich nezmaže.
const TRVALE = 'svet3-trvale', FIREBASE = ['app', 'auth', 'firestore'].map(x => 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + x + '.js');

self.addEventListener('install', e => {
  // knižnice hneď pri inštalácii, inak sa po prvom otvorení bez internetu nedá dostať k postupu; keď sa nestiahnu, appka sa nainštaluje aj tak
  const trvale = caches.open(TRVALE).then(c => Promise.all(FIREBASE.map(async u => (await c.match(u)) || c.add(u).catch(() => {}))));
  e.waitUntil(Promise.all([caches.open(VERZIA).then(c => c.addAll(JADRO)), trvale.catch(() => {})]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== VERZIA && x !== TRVALE).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin === location.origin && url.pathname.includes('/a/')) return; // nahrávky hlasu: bez pamäte
  if (url.origin === location.origin && url.pathname.startsWith('/__/')) return; // prihlásenie Firebase: nikdy z pamäte
  const vlastne = url.origin === location.origin, emoji = vlastne && /\/e\/[0-9a-f-]+\.svg$/.test(url.pathname);
  const stale = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'
    || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) || emoji;
  if (vlastne && !emoji) {
    e.respondWith(caches.open(VERZIA).then(async c => {
      // súbor s číslom verzie (temy.js?v=22) z pamäte len vtedy, keď je to tá istá verzia; inak počkať na sieť
      const pamat = await c.match(r, { ignoreSearch: true });
      const ulozene = pamat && url.searchParams.has('v') && new URL(pamat.url).search !== url.search ? null : pamat;
      const zo_siete = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
      const zaloha = () => ulozene || pamat || (r.mode === 'navigate' ? c.match('index.html') : Response.error());
      if (!ulozene) return zo_siete.catch(zaloha);
      const pomaly = new Promise(res => setTimeout(() => res(ulozene), 3000));
      return Promise.race([zo_siete.catch(zaloha), pomaly]);
    }));
  } else if (stale) {
    e.respondWith(caches.open(TRVALE).then(async c => {
      const ulozene = await c.match(r);
      return ulozene || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; });
    }));
  }
});

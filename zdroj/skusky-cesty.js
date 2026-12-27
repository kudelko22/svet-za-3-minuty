// Skúška chodníkov a umiestňovania v Dedinke bez prehliadača: node zdroj/skusky-cesty.js [počet zostáv] [semeno]
// Zostaví náhodné dedinky (rôzny počet vecí, rady, hry, vek, truhlička; veci sa kladú, odoberajú a presúvajú skutočnými volaniami Dedinka.poloz/odober/presun)
// a meria chyby chodníkov a umiestnenia. Premenné: PRIKLADY=1 (ukáž príklady), DBG=1 (podrobnosti), DUMP=n|zle|vsetky + DUMPDIR=priečinok (HTML na pozretie), NOC=1, DIETA=1 (zostavy, aké stavia dieťa, nie náhodné).
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), html = require('./zloz.js').zloz();
const skript = html.match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1];
const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n') + '\n' + skript;
const ctx2d = new Proxy({}, { get: (o, k) => k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : () => {}, set: () => true });
const el = () => ({ hidden: false, innerHTML: '', textContent: '', value: '', dataset: { n: '2' }, children: [], style: { setProperty() {} },
  classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, removeAttribute() {}, addEventListener() {}, appendChild() {}, remove() {}, scrollIntoView() {}, insertAdjacentHTML() {}, replaceWith() {},
  querySelector: () => el(), querySelectorAll: () => [], getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }), getContext: () => ctx2d, isConnected: false, offsetWidth: 0 });
const els = {};
global.document = { getElementById: id => (els[id] ||= el()), addEventListener() {}, querySelectorAll: () => [], querySelector: () => el(), createElement: el, body: el() };
global.window = { scrollTo() {} }; global.location = { hostname: 'kudelko22.github.io' };
global.matchMedia = q => ({ matches: /reduced-motion/.test(String(q)) });
global.addEventListener = () => {}; global.innerWidth = 390; global.innerHeight = 844; global.requestAnimationFrame = () => {}; global.scrollTo = () => {};
global.localStorage = { d: {}, getItem(k) { return k in this.d ? this.d[k] : null; }, setItem(k, v) { this.d[k] = String(v); }, removeItem(k) { delete this.d[k]; } };
global.PRAVIDLA = fs.readFileSync(path.join(R, 'firestore.rules'), 'utf8'); global.Audio = class { play() { return Promise.resolve(); } pause() {} };
global.ULOZ_VETY = () => {}; global.EMO_SUBORY = new Set(); global.__html = html; global.__fs = fs;
const N = +process.argv[2] || 200, SEME = +process.argv[3] || 1;
new Function('__N', '__SEME', src + `{const N=__N,SEME=__SEME, ENV = process.env;
st.faza = 'appka'; st.dietaId = 'sk'; st.avatar = nahodnyAvatar(); st.meno = 'T';
let sm = SEME * 7919 + 13; const rnd = () => (sm = (sm * 1103515245 + 12345) % 2147483648) / 2147483648, ri = n => Math.floor(rnd() * n);
const RAM = dedinkaKresby.RAMCEK, [jx, jy] = typeof DS_JAZERO === 'undefined' ? [178, 318] : DS_JAZERO; // 5.16 nemala stred jazierka ako premennú
const typy = [...DED_VECI, ...DED_VECI_X].filter(v => v.sk !== 'nabytok' && (!v.nekupne || v.x) && dedKresba(v.id)).map(v => v.id), dom = typy.filter(t => DED_VEC[t].sk === 'domcek');
const klAll = Dedinka.kluceMiest();
// jedna zostava: nová dedinka, veci sa kladú skutočnými volaniami; potom pár odobraní a presunov
function zostav(o) {
  st.vek = o.vek; Dedinka.id = 'sk'; Dedinka.d = Dedinka.zalozNovy(); const d = Dedinka.d; d.miesta = {}; d.batoh = {}; d.zem = o.rady; d.truhly.cakaju = o.truhla ? ['vitaj'] : [];
  st.body = o.hviezdy; st.dni = []; d.start = 0; d.dar = 99999; d.minute = 0;
  const kl = klAll.filter(k => +k[1] <= o.rady); let pokus = 0;
  const poloz = (t, k) => { if (DED_VEC[t].x && Object.values(d.miesta).some(v => v[0] === t)) return false; d.batoh[t] = (d.batoh[t] || 0) + 1; const r = Dedinka.poloz(t, k, { zrk: rnd() < .5 }); if (!r.ok) { d.batoh[t]--; if (!d.batoh[t]) delete d.batoh[t]; } return r.ok; };
  if (o.dieta) { // DIETA=1: ako stavia dieťa: zväčša spredu dozadu, vedľa toho, čo už stojí, tretina domčeky (najprv lacné), zvyšok stromy a ozdoby, nič sa nemieša naslepo
    const rad = [5, 5, 5, 4, 4, 3, 2, 1]; let pred = null; while (Object.keys(d.miesta).length < o.pocet && pokus++ < o.pocet * 8) { const r = Math.min(o.rady, rad[ri(rad.length)]), vol = kl.filter(k => +k[1] === r && !d.miesta[k]); if (!vol.length) continue;
      const pri = pred && rnd() < .6 ? vol.filter(k => k[1] === pred[1] && Math.abs(k.slice(3) - pred.slice(3)) <= 2 && k[2] === pred[2]) : [], k = (pri.length ? pri : vol)[ri((pri.length ? pri : vol).length)], dt = Math.min(dom.length, 3 + (o.pocet >> 2)); if (poloz(rnd() < .35 ? dom[ri(dt)] : typy[ri(typy.length)], k)) pred = k; } return d; }
  while (Object.keys(d.miesta).length < o.pocet && pokus++ < o.pocet * 6) poloz(rnd() < o.domy ? dom[ri(dom.length)] : typy[ri(typy.length)], kl[ri(kl.length)]);
  for (let i = 0, n = ri(8); i < n; i++) { const ks = Object.keys(d.miesta), r = rnd();
    if (r < .3 && ks.length) Dedinka.odober(ks[ri(ks.length)]);
    else if (r < .65 && ks.length) Dedinka.presun(ks[ri(ks.length)], kl[ri(kl.length)]);
    else poloz(rnd() < .5 ? dom[ri(dom.length)] : typy[ri(typy.length)], kl[ri(kl.length)]); }
  return d;
}
const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / L2)); return Math.hypot(p.x - a[0] - dx * t, p.y - a[1] - dy * t); };
function kontrola(ch, d) {
  const chyby = [], vec = [], mekke = {}, P = DedScena.prekazky(), PO = P.filter(o => o.typ !== 'kamen_cesta' && o.typ !== 'luka');
  const noha = o => { const s = Math.max(.45, o.s); return { l: o.l + 1, p: o.p - 1, a: o.y - 10 * s, b: o.y + 4 * s }; };     // pôdorys: päta veci
  const telo = o => ({ l: o.l + 1, p: o.p - 1, a: o.y + o.h * .85, b: o.y - 10 * Math.max(.45, o.s) });                    // vec nad pätou (cesta tu je skrytá)
  const v = (r, p) => p.x >= r.l && p.x <= r.p && p.y >= r.a && p.y <= r.b;
  const voda = p => ((p.x - jx) / 70) ** 2 + ((p.y - jy) / 19) ** 2 < 1;
  const dvere = [];
  { const [dx, y, s] = DS_DOM; dvere.push({ x: DS_X + dx + (dedinkaKresby.dvereX('domov') || 0) * s, y, pevne: 'dom' }); }
  DedScena.miestaHier().forEach(m => { if (m.stav !== 'stavba') dvere.push({ x: m.x + (dedinkaKresby.dvereX(m.h.id) || 0) * m.s, y: m.y, pevne: m.h.id }); });
  Object.entries(d.miesta).forEach(([k, [t, z]]) => { const vc = DED_VEC[t], m = dedMiesto(k, vc.sirka); if (vc.sk === 'domcek') dvere.push({ x: m.x + (dedinkaKresby.dvereX(dedKresba(t) || t) || 0) * (z ? -1 : 1) * m.s, y: m.y }); });
  const cx = p => Math.abs(p.x - dsCx(p.y)) < dsCw(p.y) / 2 + 2, nam = p => ((p.x - DS_X) / 86) ** 2 + ((p.y - DS_STROM[1]) / 24) ** 2 < 1;
  const dochod = ch.map(() => false); let zmena = true;
  const vzd = (p, c) => { let m = 1e9; for (let i = 0; i < c.b.length - 1; i++) m = Math.min(m, seg(p, c.b[i], c.b[i + 1])); return m; };
  ch.forEach((c, ci) => { if (!c.dvere) return; const e = { x: c.b[c.b.length - 1][0], y: c.b[c.b.length - 1][1] }; c.koniec = cx(e) || nam(e) || nam({ x: e.x, y: e.y - 8 }); if (c.koniec) dochod[ci] = true; });
  while (zmena) { zmena = false; ch.forEach((c, ci) => { if (!c.dvere || dochod[ci]) return; const e = { x: c.b[c.b.length - 1][0], y: c.b[c.b.length - 1][1] };
    if (ch.some((o, oi) => oi !== ci && dochod[oi] && vzd(e, o) < 12 * dsMier(e.y) + 3)) { dochod[ci] = true; zmena = true; } }); }
  ch.forEach((c, ci) => {
    const pts = []; let LL = 0; for (let i = 0; i < c.b.length - 1; i++) { const [a, b] = [c.b[i], c.b[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let t = i ? 1 : 0; t <= n; t++) pts.push({ x: a[0] + (b[0] - a[0]) * t / n, y: a[1] + (b[1] - a[1]) * t / n, L: (LL += 2) }); }
    let hp = 0, hv = 0, hs = 0, beh = 0, naj = 0, hl = 0, zac = null, kde = null; const LU = P.filter(o => o.typ === 'luka');
    pts.forEach(p => { const own = c.dvere && p.L < 14; if (PO.some(o => v(noha(o), p)) && !own) hp++; else if (!own && PO.some(o => v(telo(o), p)) && !ch.slice(0, ci).some(o => vzd(p, o) < 4)) { /* spoločný úsek dvoch chodníkov sa ráta raz */ hs++; if (!beh) zac = p; if (++beh > naj) { naj = beh; kde = zac; } } else beh = 0; if (LU.some(o => v(noha(o), p))) hl++; if (voda(p)) hv++; });
    if (hp) { chyby.push('cez-patu'); if (ENV.DBG) { const p = pts.find(p => !(c.dvere && p.L < 14) && PO.some(o => v(noha(o), p))), o = PO.find(o => v(noha(o), p)); console.log('cez-patu', ci, c.dvere, o.typ, o.kl, Math.round(p.x), Math.round(p.y), 'start', c.b[0].map(Math.round)); } }
    if (hv) chyby.push('cez-vodu'); if (hl) chyby.push('cez-kvety-luky'); (mekke.useky = mekke.useky || []).push(naj * 2);
    // prejde cez vec: dlhý súvislý skrytý kúsok, ktorý má viditeľné pokračovanie na oboch stranách
    // (keď je už samé vyústenie dverí za vecou, ktorú dieťa postavilo pred ne, chodník inak nemôže: dvere-za-vecou)
    if (naj * 2 > 60) { chyby.push(kde.L < 24 ? 'dvere-za-vecou' : 'dlho-skryty'); if (ENV.DBG) console.log(kde.L < 24 ? 'dvere-za' : 'dlho-skryty', naj * 2, Math.round(kde.x), Math.round(kde.y), 'start', c.b[0].map(Math.round)); } if (hs) mekke.skryte = (mekke.skryte || 0) + hs * 2;
    // zalomenia (úsek aspoň 4 jednotky; začiatok pri dverách sa meria zvlášť: vychod)
    const q = []; c.b.forEach(p => { if (!q.length || Math.hypot(p[0] - q[q.length - 1][0], p[1] - q[q.length - 1][1]) >= 4) q.push(p); });
    for (let i = 1; i < q.length - 1; i++) { const a = Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]), b = Math.atan2(q[i + 1][1] - q[i][1], q[i + 1][0] - q[i][0]); let u = Math.abs(a - b); if (u > Math.PI) u = 2 * Math.PI - u;
      if (u > 1.05) { chyby.push(c.dvere && Math.hypot(q[i][0] - q[0][0], q[i][1] - q[0][1]) < 16 ? 'zalom-pri-dverach' : 'zalom'); if (ENV.DBG) console.log('zalom', ci, c.dvere, q[i].map(Math.round), (u * 57.3).toFixed(0), 'start', c.b[0].map(Math.round)); break; } }
    if (c.dvere) { const p12 = pts.find(p => p.L >= 10); if (p12 && p12.y < c.b[0][1] + 3) chyby.push('vychod-nie-dole');
      let dl = 0; for (let i = 0; i < c.b.length - 1; i++) dl += Math.hypot(c.b[i + 1][0] - c.b[i][0], c.b[i + 1][1] - c.b[i][1]); const e = c.b[c.b.length - 1], pr = Math.hypot(e[0] - c.b[0][0], e[1] - c.b[0][1]) || 1; (mekke.obchadzka = mekke.obchadzka || []).push(dl / pr); if (dl > 140 && dl / pr > 2.4) { chyby.push('slucka'); if (ENV.DBG) console.log('slucka', ci, dl.toFixed(0), pr.toFixed(0), JSON.stringify(c.b.filter((_, i) => i % 5 === 0).map(p => p.map(Math.round)))); } }
    if (c.dvere && !dochod[ci]) chyby.push('bez-spojenia');
    if (c.dvere && !c.koniec) { const e = { x: c.b[c.b.length - 1][0], y: c.b[c.b.length - 1][1] }; if (!ch.some((o, oi) => oi !== ci && vzd(e, o) < 2.5)) chyby.push('spoj-vedla-stredu'); }
  });
  dvere.forEach(dv => { if (!ch.some(c => c.dvere && Math.abs(c.b[0][0] - dv.x) < 1.5 && Math.abs(c.b[0][1] - (dv.y - 1)) < 1.5)) chyby.push('bez-chodnika'); });
  // umiestnenie: veci dieťaťa (päta) nesmú stáť na ceste, námestí, vo vode ani na iných veciach a hrách
  Object.entries(d.miesta).forEach(([k, [t, z]]) => { const vc = DED_VEC[t], kr = dedKresba(t), m = dedMiesto(k, vc.sirka), r = RAM[kr] || [-20, -40, 40, 40], l = z ? m.x - (r[0] + r[2]) * m.s : m.x + r[0] * m.s, w = r[2] * m.s, y = m.y;
    if (t === 'kamen_cesta') return; const a = l + w * .2, b = l + w * .8;
    if (((m.x - DS_X) / 90) ** 2 + ((y - DS_STROM[1]) / 25) ** 2 < 1 || (y < DS_STROM[1] + 6 && y > DS_STROM[1] - 110 && a < DS_X + 56 && b > DS_X - 56)) vec.push('vec-na-namesti');
    if (y > 222 && !(b < dsCx(y) - dsCw(y) / 2 || a > dsCx(y) + dsCw(y) / 2)) vec.push('vec-na-ceste');
    if (!(b < jx - 60 || a > jx + 60) && Math.abs(y - jy) < 22) vec.push('vec-vo-vode');
    if (P.some(o => o.kl !== k && o.typ !== 'luka' && o.typ !== 'kamen_cesta' && !Object.prototype.hasOwnProperty.call(d.miesta, o.kl || '') && !(b <= o.l + (o.p - o.l) * .2 || a >= o.p - (o.p - o.l) * .2) && Math.abs(y - o.y) < 9 * Math.max(o.s, m.s))) vec.push('vec-na-hre-domcu-lampe');
    if (P.some(o => o.kl && o.kl !== k && !(b <= o.l + (o.p - o.l) * .2 || a >= o.p - (o.p - o.l) * .2) && Math.abs(y - o.y) < 6 * Math.max(o.s, m.s))) vec.push('vec-na-vec'); });
  // zakryté vchody: dvere alebo rohožka hry či hlavného domu za vecou dieťaťa, ktorá stojí pred nimi (podľa miesta)
  mekke.vchody = []; dvere.forEach((dv, i) => { if (!dv.pevne) return; P.forEach(o => { if (o.kl && o.y > dv.y + 1 && dv.x > o.l + 3 && dv.x < o.p - 3 && dv.y > o.y + o.h * .85) mekke.vchody.push(o.kl + ' ' + dv.pevne + ' ' + o.typ); }); });
  return { chyby, vec, mekke };
}
// ---------- 5.17: čo vidí oko ----------
// Všetko sa číta z NAKRESLENÉHO obrázka (text SVG z krajina() a veci()), nie z bodov, z ktorých cesta vznikla (dvereX, DVERE_X, chodniky() sa tu nepoužívajú):
// dvere = posledný (navrchu) uzavretý tvar v kresbe budovy, ktorý stojí na zemi a má rozmer dverí; cesta = všetky plochy a ťahy farby cesty, aj tie, ktoré nesie budova.
// Chyby: oko-bez-cesty (pred dverami nie je cesta), oko-vedla (stred cesty nesedí so stredom dverí), oko-siroka (cesta nie je široká ako dvere), oko-bokom (hneď uhne do strany),
// oko-popod-dom (cesta vedie pozdĺž steny), oko-rampa (budova nesie kus cesty s atramentovým okrajom), oko-rohozka (viac hier má rovnaký vstup).
function tvary(d) { // path → zoznam lomených čiar v absolútnych súradniciach
  const T = d.match(/[a-zA-Z]|-?(?:\\d+\\.?\\d*|\\.\\d+)/g) || [], out = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, p = null, qx = 0, qy = 0, cx = 0, cy = 0; const n = () => +T[i++];
  const kr = (f, k = 8) => { for (let t = 1; t <= k; t++) p.push(f(t / k)); };
  while (i < T.length) { if (/[a-zA-Z]/.test(T[i])) c = T[i++]; const r = c === c.toLowerCase(), X = r ? x : 0, Y = r ? y : 0, C = c.toUpperCase(); let kq = false, kc = false;
    if (C === 'M') { x = X + n(); y = Y + n(); sx = x; sy = y; p = [[x, y]]; out.push(p); c = r ? 'l' : 'L'; }
    else if (C === 'Z') { x = sx; y = sy; p.push([x, y]); p.z = true; p = [[x, y]]; out.push(p); if (T[i] && !/[a-zA-Z]/.test(T[i])) i++; }
    else if (C === 'L') { x = X + n(); y = Y + n(); p.push([x, y]); } else if (C === 'H') { x = X + n(); p.push([x, y]); } else if (C === 'V') { y = Y + n(); p.push([x, y]); }
    else if (C === 'Q' || C === 'T') { const [a, b] = C === 'Q' ? [X + n(), Y + n()] : [2 * x - qx, 2 * y - qy], e = X + n(), f = Y + n(), x0 = x, y0 = y; kr(t => { const u = 1 - t; return [u * u * x0 + 2 * u * t * a + t * t * e, u * u * y0 + 2 * u * t * b + t * t * f]; }, 4); qx = a; qy = b; kq = true; x = e; y = f; }
    else if (C === 'C' || C === 'S') { const [a, b] = C === 'C' ? [X + n(), Y + n()] : [2 * x - cx, 2 * y - cy], g = X + n(), h = Y + n(), e = X + n(), f = Y + n(), x0 = x, y0 = y; kr(t => { const u = 1 - t; return [u ** 3 * x0 + 3 * u * u * t * a + 3 * u * t * t * g + t ** 3 * e, u ** 3 * y0 + 3 * u * u * t * b + 3 * u * t * t * h + t ** 3 * f]; }); cx = g; cy = h; kc = true; x = e; y = f; }
    else if (C === 'A') { let rx = Math.abs(n()), ry = Math.abs(n()); n(); const fl = n(), sw = n(), e = X + n(), f = Y + n(), x0 = x, y0 = y; const a = (x0 - e) / 2, b = (y0 - f) / 2, l = (a / rx) ** 2 + (b / ry) ** 2; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
      const q = (fl === sw ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a || 1))), u = q * rx * b / ry, v = -q * ry * a / rx, ox = u + (x0 + e) / 2, oy = v + (y0 + f) / 2;
      let t0 = Math.atan2((b - v) / ry, (a - u) / rx), dt = Math.atan2((-b - v) / ry, (-a - u) / rx) - t0; if (!sw && dt > 0) dt -= 2 * Math.PI; if (sw && dt < 0) dt += 2 * Math.PI; kr(t => [ox + rx * Math.cos(t0 + dt * t), oy + ry * Math.sin(t0 + dt * t)]); x = e; y = f; }
    else i++;
    if (!kq) { qx = x; qy = y; } if (!kc) { cx = x; cy = y; } }
  return out.filter(p => p.length > 1); }
const okr = z => { let a = 1e9, b = -1e9, c = 1e9, e = -1e9; z.forEach(p => p.forEach(([x, y]) => { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > e) e = y; })); return [a, b, c, e]; };
const atr = (t, k) => { const m = new RegExp('[ ]' + k + '="([^"]*)"').exec(t); return m ? m[1] : null; };
// prvky kresby s posunom, mierkou a zdedenou farbou: { d: lomené čiary, fill, ciara, w }
function prvky(svg) { const z = [{ m: [1, 1, 0, 0] }], out = [];
  for (const m of svg.matchAll(/<(\\/?)([a-zA-Z]+)([^>]*?)(\\/?)>/g)) { const [, kon, zn, at, sam] = m; if (kon) { if (z.length > 1) z.pop(); continue; } const r = z[z.length - 1], M = r.m.slice();
    for (const t of (atr(m[0], 'transform') || '').matchAll(/(translate|scale)\\(([^)]*)\\)/g)) { const [a, b] = t[2].split(/[ ,]+/).map(Number); if (t[1] === 'translate') { M[2] += M[0] * a; M[3] += M[1] * (b || 0); } else { M[0] *= a; M[1] *= b === undefined || isNaN(b) ? a : b; } }
    const s = { m: M, fill: atr(m[0], 'fill') || r.fill, ciara: atr(m[0], 'stroke') || r.ciara, w: +(atr(m[0], 'stroke-width') || r.w || 1), tr: ((r.tr || '') + ' ' + (atr(m[0], 'class') || '')).trim(), ded: atr(m[0], 'data-ded') || r.ded, ox: r.ox, oy: r.oy }; if (/ds-vstup/.test(m[0])) { s.ox = M[2]; s.oy = M[3]; }
    let d = null; if (zn === 'path') d = tvary(atr(m[0], 'd') || ''); else if (zn === 'rect') { const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(k => +atr(m[0], k) || 0); d = [Object.assign([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], { z: true })]; }
    else if (zn === 'ellipse' || zn === 'circle') { const [x, y] = [+atr(m[0], 'cx') || 0, +atr(m[0], 'cy') || 0], rx = +(atr(m[0], 'rx') || atr(m[0], 'r')), ry = +(atr(m[0], 'ry') || atr(m[0], 'r')); d = [Object.assign(Array.from({ length: 21 }, (_, i) => [x + rx * Math.cos(i * .31416), y + ry * Math.sin(i * .31416)]), { z: true })]; }
    if (d) out.push({ ...s, loc: d, d: d.map(p => Object.assign(p.map(([x, y]) => [M[2] + M[0] * x, M[3] + M[1] * y]), { z: p.z })), mier: Math.abs(M[1]) }); if (!sam) z.push(s); }
  return out; }
const vnutri = (z, x, y) => { let w = 0; for (const p of z) for (let i = 0, n = p.length; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; if ((a[1] <= y) !== (b[1] <= y)) { const X = a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]); if (X > x) w += b[1] > a[1] ? 1 : -1; } } return w !== 0; };
const BEZ_DVERI = new Set(['slabiky', 'kosiky', 'sova', 'krtko', 'tien', 'skryte', 'hviezdy', 'ine', 'bubliny', 'ihrisko']), DOMY = new Set(dom.map(t => dedKresba(t)).concat('domov', HRY.map(h => h.id)));
const dvereOkom = {}; // dvere z tela kresby (mierka 1): [ľavý okraj, pravý okraj]
const najdiDvere = k => dvereOkom[k] || (dvereOkom[k] = (() => { let naj = null; prvky(dedinkaKresby.telo(k)).forEach(e => { if (!e.fill || e.fill === 'none' || /--dv-st-|opacity/.test(e.fill)) return; e.loc.forEach(p => { if (!p.z) return; const [a, b, c, f] = okr([p]), w = b - a, h = f - c; if (f < -2.2 || f > .5 || w < 10 || w > 27 || h < 10 || h > 32) return; naj = [a, b]; }); }); return naj; })());
// Dom s dvorčekom (skupina ds-vstup v jeho kresbe) má vlastné pravidlá, rozmer dvorčeka sa berie z nakreslených predmetov: oko-dvor-prah (dvorček nezačína v šírke dverí a na ich osi),
// oko-dvor-slepy (z dvorčeka nevychádza súvislá cesta von), oko-dvor-cesta (cudzia cesta vedie cez dvorček), oko-dvor-sused (predmety dvorčeka sa dotýkajú susednej veci alebo jej dvorčeka).
function okom(kraj, veci, prek) {
  const F = 'var(--dv-cesta)', chyby = [], ce = kraj.includes('<g class="ds-cesta">') ? kraj.slice(kraj.indexOf('<g class="ds-cesta">'), kraj.indexOf('<g class="ds-tex">')) : kraj /* 5.16 */, P = [], PV = prvky(veci); let vstupy = 0, skryte = 0, posuv = [], sirky = [], kon = [], triedy = [];
  const pridaj = (e, zeme) => { if (/dv-noc/.test(e.tr)) return; if (zeme && e.ciara === F && e.fill !== F) e.d.forEach(p => P.push({ cary: p, w: e.w / 2, o: okr([p]) })); else if ((e.fill === F || e.fill === 'url(#ds-cv)') && !(!zeme && /ds-brana/.test(e.tr))) P.push({ d: e.d, w: 0, o: okr(e.d) }); };
  prvky(ce).forEach(e => pridaj(e, true)); PV.forEach(e => pridaj(e, false));
  // stavby v scéne: obal <g class="dv dv-kľúč" transform="translate(x y)"> a v ňom druhá skupina s mierkou (záporná = zrkadlená)
  const domy = [...veci.matchAll(/<g class="dv dv-([a-zA-Z0-9_-]+)" transform="translate\\(([-\\d.]+) ([-\\d.]+)\\)"><g transform="scale\\([^)]*\\)"[^>]*>.*?<\\/g><g transform="scale\\((-?[\\d.]+) ([\\d.]+)\\)"/gs)].map(m => ({ k: m[1], x: +m[2], y: +m[3], z: +m[4], s: +m[5], i: m.index })).filter(o => DOMY.has(o.k));
  const dvory = [...veci.matchAll(/<g class="ds-vstup" transform="translate\\(([-\\d.]+) ([-\\d.]+)\\)/g)].map(m => ({ x: +m[1], y: +m[2], d: [] })); PV.forEach(e => { if (/ds-vstup/.test(e.tr) && !/dv-noc/.test(e.tr)) { const o = dvory.find(v => Math.abs(v.x - e.ox) < .1 && Math.abs(v.y - e.oy) < .1); if (o) o.d.push(...e.d); } }); dvory.forEach(v => { v.o = okr(v.d); });
  domy.forEach(o => { const { k, x, y, z, s } = o, bez = BEZ_DVERI.has(k), r = RAM[k]; let a, b, hl = 0;
    if (bez) { const br = PV.filter(e => /ds-brana/.test(e.tr) && e.ded === 'hra:' + k); if (!br.length) { chyby.push('oko-bez-vstupu ' + k); return; } const B = okr(br.flatMap(e => e.d)); a = (x - 9 * s); b = (x + 9 * s); hl = Math.max(0, B[3] - y + .5); if (Math.abs((B[0] + B[1]) / 2 - x) > 5 * s) chyby.push('oko-vstup-bokom ' + k); }
    else { const d = najdiDvere(k); if (!d) { chyby.push('oko-nenasiel-dvere ' + k); return; } a = x + d[0] * z; b = x + d[1] * z; if (a > b) [a, b] = [b, a]; }
    const st = (a + b) / 2; if (prek.some(p => p.y > y + 2 && p.typ !== 'luka' && p.typ !== 'kamen_cesta' && st > p.l + 2 && st < p.p - 2 && y + hl + 7 * s > p.y + p.h * .85)) { skryte++; return; } // vchod zakryla vec, ktorú dieťa postavilo pred neho: oko ho nevidí
    vstupy++; const pred = chyby.length, sd = b - a, bl = P.filter(p => p.o[1] + p.w > x - 70 * s && p.o[0] - p.w < x + 70 * s && p.o[3] + p.w > y - 4 && p.o[2] - p.w < y + 45 * s);
    const je = (X, Y) => bl.some(p => X > p.o[0] - p.w - 1 && X < p.o[1] + p.w + 1 && Y > p.o[2] - p.w - 1 && Y < p.o[3] + p.w + 1 && (p.cary ? p.cary.some((q, i) => i && seg({ x: X, y: Y }, p.cary[i - 1], q) <= p.w) : vnutri(p.d, X, Y)));
    const usek = Y => { let l = st, p = st; if (!je(st, Y)) return null; while (l > st - 60 * s && je(l - 1, Y)) l--; while (p < st + 60 * s && je(p + 1, Y)) p++; return [l, p]; }; // súvislá cesta okolo stredu dverí v hĺbke Y
    // Triedenie hlásenia podľa toho, čo dieťa uvidí na telefóne (1 jednotka = 1,05 bodu). Nič sa neškrtá, hlásenia ostávajú v oko.chyby; trieda je v oko.triedy:
    // vidno = dieťa to uvidí, drobnost = cesta je čitateľná, len predmet dvorčeka stojí na jej kraji alebo je odchýlka do 3 bodov, poplach = vchod ústi rovno na cestu, ktorá vedie pred domom: šírka a stred sa vtedy merali na ceste, nie na chodníku od dverí
    const stlpec = X => { let t = null, d = null; for (let Y = y - 2; Y < y + 48 * s; Y += .5) if (je(X, Y)) { if (t === null) t = Y; d = Y; } else if (t !== null) break; return t === null ? null : [t, d]; }; // zvislý rez cestou pod domom
    const trieda = () => { const B = 1.05;
      if (dv) { let m = 0; [-1, 1].forEach(z => { const b = dv.d.flat().filter(q => (q[0] - st) * z > 14 * s); if (!b.length) return; const kr = z < 0 ? Math.min(...b.map(q => q[0])) : Math.max(...b.map(q => q[0])), r = stlpec(kr + z * 9 * s); if (!r || r[1] - r[0] < 5) return; let u = 0; // na tejto strane cesta vedľa dvorčeka nie je
          for (let X = st + z * 14 * s; (kr - X) * z > 0; X += z * 3 * s) { const pod = b.filter(q => Math.abs(q[0] - X) < 4 * s).map(q => q[1]); if (!pod.length) continue; const od = Math.max(...pod); let v = 0; for (let Y = od + .5; Y < od + 24; Y += .5) if (je(X, Y)) v += .5; if (v * B < 3) u += 3 * s; } m = Math.max(m, u); }); m *= B; return m > 8 ? ['vidno', 'cesta-zmizne-za-predmetom', m] : ['drobnost', 'predmet-na-kraji-cesty', m]; } // na akom dlhom kúsku predmety dvorčeka úplne zakryjú cestu, ktorá okolo neho vedie (pod nimi z nej neostanú vidieť ani 3 body)
      const pr = usek(y + hl + 1.5 * s); if (!pr) return ['vidno', 'prah-bez-cesty', 99]; const vedla = Math.max(0, pr[0] - a, b - pr[1]) * B; // koľko bodov dverí nemá pred sebou cestu
      if (vedla > 3) return ['vidno', 'dvere-na-trave', vedla];
      const l = r ? (z < 0 ? x - (r[0] + r[2]) * s : x + r[0] * s) : a - 20 * s, p = r ? l + r[2] * s : b + 20 * s; let n = 0; const med = []; for (let X = l + 4 * s; X < p - 4 * s; X += 2) { if (X > a - 7 * s && X < b + 7 * s) continue; const q = stlpec(X); if (q) med.push((q[0] - y) * B); n++; } med.sort((q, w) => q - w); // trávnik medzi stenou a cestou
      const tr = med.length ? med[Math.floor(med.length * .25)] : 99; if (tr < 3) return ['vidno', 'cesta-sa-dotyka-steny', tr];
      let u = 0; [-1, 1].forEach(z => { let X = z < 0 ? a : b; while (Math.abs(X - st) < 60 * s && stlpec(X)) X += 2 * z; u = Math.max(u, Math.abs(X - st)); }); // skutočná cesta pokračuje aspoň na jednu stranu, vyduté miesto pri dverách nie
      return u < 28 * s ? ['vidno', 'vydutina', u] : vedla > .5 ? ['drobnost', 'stred-vedla', vedla] : ['poplach', 'vchod-rovno-na-cestu', tr]; };
    kon.push([pred, k, () => triedy.push([k, Math.round(x), Math.round(y), ...trieda()])]);
    const dv = dvory.find(v => Math.abs(v.x - x) < .2 && Math.abs(v.y - y) < .2); if (dv) { const [ol, op, , od] = dv.o, p0 = usek(y + 1 * s);
      if (!p0 || Math.abs((p0[0] + p0[1]) / 2 - st) > 3 * s || (p0[1] - p0[0]) / sd > 1.7 || (p0[1] - p0[0]) / sd < .7) { chyby.push('oko-dvor-prah ' + k); if (!p0) return; } posuv.push(Math.abs((p0[0] + p0[1]) / 2 - st) / s); sirky.push((p0[1] - p0[0]) / sd);
      const G = 2, vid = new Set(), fr = [[Math.round(st / G), Math.ceil((y + 1) / G)]]; let von = false; while (fr.length && !von) { const [i, j] = fr.pop(), h = i * 4096 + j; if (vid.has(h) || !je(i * G, j * G)) continue; vid.add(h); if (i * G < ol - 5 * s || i * G > op + 5 * s || j * G > od + 6 * s || j * G > 636) von = true; else if (j * G > y - 2) fr.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); } if (!von) chyby.push('oko-dvor-slepy ' + k);
      const vl = (DedScena._chodniky || []).find(c => Math.abs(c.b[0][0] - st) < 1.5 && Math.abs(c.b[0][1] - y) < 3), jeVl = (X, Y) => !!vl && vl.b.some(p => Math.hypot(p[0] - X, p[1] - Y) < 8 * s); // z výpočtu sa berie len to, čí je chodník; kde je, meria kresba
      // päta krajných predmetov na každej strane: v tesnom mieste stoja bližšie pri stene a chodník smie viesť pred nimi, nie cez ne
      const pata = m => { let f = y; const kraj = .6 * Math.abs((m < 0 ? ol : op) - x); dv.d.forEach(p => p.forEach(([a, b]) => { if ((a - x) * m > kraj && b > f) f = b; })); return (f - y) / s; }, pt = { '-1': pata(-1), 1: pata(1) };
      if ([5, 9, 13].some(q => { const Y = y + q * s; const kr = [[ol, -1], [op, 1]].filter(([X, m]) => (X - st) * m > 20 * s /* na tej strane dvorček niečo má */ && q < pt[m] - 1 && [-1.5, 2, 4.5].every(i => je(X + m * i * s, Y))); /* cesta prechádza cez bočný okraj dvorčeka; pri jeho spodku smie jedným bokom odísť vlastná, ak nejde aj dole */ return q < 12 ? kr.length > 0 : kr.length > 1 || (kr.length === 1 && (je(st, y + 40 * s) || !jeVl(kr[0][0], Y))); })) chyby.push('oko-dvor-cesta ' + k);
      if (prek.some(q => (Math.abs(q.y - y) > .1 || Math.abs((q.l + q.p) / 2 - x) > 25 * s) && q.typ !== 'luka' && Math.abs(q.y - y) < 13 * s && Math.min(op, q.p) - Math.max(ol, q.l) > 1.5) || dvory.some(v => v !== dv && Math.min(op, v.o[1]) - Math.max(ol, v.o[0]) > 1.5 && Math.min(od, v.o[3]) - Math.max(y, v.y) > 1.5)) chyby.push('oko-dvor-sused ' + k); return; }
    const u1 = usek(y + hl + (bez ? 3 : 5) * s), u2 = usek(y + hl + (bez ? 5.5 : 7.5) * s); if (!u1) { chyby.push('oko-bez-cesty ' + k); return; }
    const po = Math.abs((u1[0] + u1[1]) / 2 - st) / s, si = (u1[1] - u1[0]) / sd; posuv.push(po); sirky.push(si);
    if (po > 3) chyby.push('oko-vedla ' + k); if (si > 1.7 || si < .7) chyby.push('oko-siroka ' + k); if (!u2 || Math.abs((u2[0] + u2[1]) / 2 - st) > 5 * s) chyby.push('oko-bokom ' + k);
    if (r) { const l = z < 0 ? x - (r[0] + r[2]) * s : x + r[0] * s, p = l + r[2] * s; let n = 0, v = 0; for (let X = l + 4 * s; X < p - 4 * s; X += 2) { if (X > a - 7 * s && X < b + 7 * s) continue; n++; if (je(X, y + 6 * s)) v++; } if (n && v / n > .12) chyby.push('oko-popod-dom ' + k); }
  });
  kon.forEach(([od, k, f], i) => { if (chyby.slice(od, i + 1 < kon.length ? kon[i + 1][0] : chyby.length).some(c => c.endsWith(' ' + k))) f(); }); // triedia sa len hlásené vchody
  if (/fill="var\\(--dv-cesta\\)" stroke="none"\\/><path d="M-?[\\d.]+ 0L-?[\\d.]+ 10M/.test(veci)) chyby.push('oko-rampa');
  { const br = [...veci.matchAll(/ds-brana" data-ded="hra:([a-z]+)"[^>]*><g transform="[^"]*"[^>]*>(.*?)<\\/g><\\/g>/gs)], t = br.map(m => m[2].replace(/[\\d.]+/g, '')); if (br.length > 1 && new Set(t).size < br.length) chyby.push('oko-rohozka'); }
  return { chyby, vstupy, skryte, posuv, sirky, triedy };
}
const OKO = +ENV.OKO || Math.min(N, 40), oko = { zostav: 0, sChybou: 0, vstupov: 0, zakrytych: 0, chyby: {}, triedy: { vidno: {}, drobnost: {}, poplach: {} }, hry: {} }, pos = [], sir = []; // text celej scény je veľký, preto sa pozerá prvých 40 zostáv (OKO=200 všetky)
const vch = {}, us = [], casy = []; const suhrn = {}, priklady = {}, ob = []; let zost = 0, zle = 0, zleVec = 0, ms = 0, nCh = 0, skryte = 0, kratke = 0;
const pridaj = (c, hl) => { suhrn[c] = (suhrn[c] || 0) + 1; (priklady[c] = priklady[c] || []).length < 4 && priklady[c].push(hl); };
for (let n = 0; n < N; n++) {
  const o = { rady: 2 + ri(4), pocet: [ri(8), 6 + ri(20), 20 + ri(40), 40 + ri(60)][n % 4], hviezdy: [0, 80, 400, 1500, 5000, 20000][ri(6)], domy: [.3, .6, .9][ri(3)], vek: rnd() < .5 ? 'mladsi' : 'starsi', truhla: rnd() < .3 }; if (ENV.DIETA) { const f = n % 4; Object.assign(o, { dieta: 1, rady: [2, 3, 4, 5][f], pocet: [4, 9, 16, 26][f] + ri(5), hviezdy: [80, 400, 1500, 5000][f] }); }
  const d = zostav(o); DedScena._krKl = null; DedScena._dvere = null; const t9 = process.hrtime.bigint(); let ch; try { ch = DedScena.chodniky(); } catch (e) { pridaj('VYNIMKA', e.message); continue; } { const t = Number(process.hrtime.bigint() - t9) / 1e6; ms += t; if (Object.keys(d.miesta).length >= 50) casy.push(t); } nCh += ch.length;
  if (ENV.DBG) console.log('--- z' + n); const { chyby, vec, mekke } = kontrola(ch, d); zost++; const hl = 'z' + n + ' rady' + o.rady + ' veci' + Object.keys(d.miesta).length + ' hv' + o.hviezdy + ' ' + o.vek + (o.truhla ? ' truhla' : '');
  if (ENV.DUMP && (ENV.DUMP === 'vsetky' || +ENV.DUMP === n || (ENV.DUMP === 'zle' && (chyby.length || vec.length)))) { st.view = 'dedinka';
    const css = __html.slice(__html.indexOf('<style>') + 7, __html.indexOf('</style>')), H = DS_H - DS_Y0, h = DedScena.html().replace('<svg class="ds-svg"', '<svg style="width:1400px;height:' + H + 'px" class="ds-svg"');
    __fs.writeFileSync(ENV.DUMPDIR + '/z' + n + '.html', '<!doctype html><html' + (ENV.NOC ? ' data-rezim="mesacny"' : '') + '><meta charset="utf8"><style>' + css + '</style><body style="margin:0"><div style="width:1400px;height:' + H + 'px;position:relative">' + h + '</div>'); }
  if (chyby.length) zle++; chyby.forEach(c => pridaj(c, hl)); if (vec.length) zleVec++; vec.forEach(c => pridaj(c, hl));
  if (n < OKO) { const o2 = okom(DedScena.krajina(ch), DedScena.veci(), DedScena.prekazky()); oko.zostav++; if (o2.chyby.length) oko.sChybou++; oko.vstupov += o2.vstupy; oko.zakrytych += o2.skryte; o2.triedy.forEach(([k, x, y, t, p, c]) => { const z = oko.triedy[t], i = p + ' ' + k; z.spolu = (z.spolu || 0) + 1; z[i] = (z[i] || 0) + 1; if (ENV.DBG || ENV.TRIEDY) console.log('trieda', t, p, k, x, y, c.toFixed(1), 'z' + n); }); pos.push(...o2.posuv); sir.push(...o2.sirky); o2.chyby.forEach(c => { const [d, k] = c.split(' '); oko.chyby[d] = (oko.chyby[d] || 0) + 1; if (k) { const p = oko.hry[k] = oko.hry[k] || {}; p[d] = (p[d] || 0) + 1; } if (ENV.DBG) console.log(c, hl); }); }
  mekke.vchody.forEach(x => { const k = x.split(' ').slice(0, 2).join(' '); vch[k] = (vch[k] || 0) + 1; }); us.push(...(mekke.useky || [])); skryte += mekke.skryte || 0; (mekke.obchadzka || []).forEach(x => ob.push(x));
}
ob.sort((a, b) => a - b); us.sort((a, b) => a - b); casy.sort((a, b) => a - b);
pos.sort((a, b) => a - b); sir.sort((a, b) => a - b); const kv = (z, q) => z.length ? +z[Math.min(z.length - 1, Math.floor(z.length * q))].toFixed(2) : null;
Object.assign(oko, { posunStredu: { median: kv(pos, .5), p95: kv(pos, .95), max: kv(pos, 1) }, sirkaKuDveram: { median: kv(sir, .5), p95: kv(sir, .95), max: kv(sir, 1) } }); if (!ENV.HRY) delete oko.hry;
console.log(JSON.stringify({ zostav: zost, zostavSChybouChodnika: zle, zostavSChybouUmiestnenia: zleVec, chyby: suhrn, priemerMs: +(ms / zost).toFixed(1), priemerChodnikov: +(nCh / zost).toFixed(1),
  obchadzkaMedian: +ob[ob.length >> 1].toFixed(2), obchadzka95: +ob[Math.floor(ob.length * .95)].toFixed(2), skrytaDlzkaNaZostavu: +(skryte / zost).toFixed(0), najdlhsiSkrytyUsek: { p95: us[Math.floor(us.length * .95)], p99: us[Math.floor(us.length * .99)], max: us[us.length - 1] },
  msPlnaDedinka: { p95: +(casy[Math.floor(casy.length * .95)] || 0).toFixed(0), max: +(casy[casy.length - 1] || 0).toFixed(0) }, zakryteVchody: ENV.VCHODY ? Object.entries(vch).sort((a, b) => b[1] - a[1]).slice(0, 24).map(x => x.join(': ')) : Object.values(vch).reduce((a, b) => a + b, 0), oko }, null, 1));
if (ENV.PRIKLADY) console.log(JSON.stringify(priklady, null, 1)); setTimeout(() => process.exit(0), 10);}
`)(N, SEME);

// Skúška chodníkov a umiestňovania v Dedinke bez prehliadača: node zdroj/skusky-cesty.js [počet zostáv] [semeno]
// Zostaví náhodné dedinky (rôzny počet vecí, rady, hry, vek, truhlička; veci sa kladú, odoberajú a presúvajú skutočnými volaniami Dedinka.poloz/odober/presun)
// a meria chyby chodníkov a umiestnenia. Premenné: PRIKLADY=1 (ukáž príklady), DBG=1 (podrobnosti), DUMP=n|zle|vsetky + DUMPDIR=priečinok (HTML na pozretie), NOC=1.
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
const RAM = dedinkaKresby.RAMCEK, jx = Math.round(dsSx(140));
const typy = DED_VECI.filter(v => v.sk !== 'nabytok' && !v.nekupne && dedKresba(v.id)).map(v => v.id), dom = typy.filter(t => DED_VEC[t].sk === 'domcek');
const klAll = Dedinka.kluceMiest();
// jedna zostava: nová dedinka, veci sa kladú skutočnými volaniami; potom pár odobraní a presunov
function zostav(o) {
  st.vek = o.vek; Dedinka.id = 'sk'; Dedinka.d = Dedinka.zalozNovy(); const d = Dedinka.d; d.miesta = {}; d.batoh = {}; d.zem = o.rady; d.truhly.cakaju = o.truhla ? ['vitaj'] : [];
  st.body = o.hviezdy; st.dni = []; d.start = 0; d.dar = 99999; d.minute = 0;
  const kl = klAll.filter(k => +k[1] <= o.rady); let pokus = 0;
  const poloz = (t, k) => { d.batoh[t] = (d.batoh[t] || 0) + 1; const r = Dedinka.poloz(t, k, { zrk: rnd() < .5 }); if (!r.ok) { d.batoh[t]--; if (!d.batoh[t]) delete d.batoh[t]; } return r.ok; };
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
  const voda = p => ((p.x - jx) / 70) ** 2 + ((p.y - 318) / 19) ** 2 < 1;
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
    if (!(b < jx - 60 || a > jx + 60) && Math.abs(y - 318) < 22) vec.push('vec-vo-vode');
    if (P.some(o => o.kl !== k && o.typ !== 'luka' && o.typ !== 'kamen_cesta' && !Object.prototype.hasOwnProperty.call(d.miesta, o.kl || '') && !(b <= o.l + (o.p - o.l) * .2 || a >= o.p - (o.p - o.l) * .2) && Math.abs(y - o.y) < 9 * Math.max(o.s, m.s))) vec.push('vec-na-hre-domcu-lampe');
    if (P.some(o => o.kl && o.kl !== k && !(b <= o.l + (o.p - o.l) * .2 || a >= o.p - (o.p - o.l) * .2) && Math.abs(y - o.y) < 6 * Math.max(o.s, m.s))) vec.push('vec-na-vec'); });
  // zakryté vchody: dvere alebo rohožka hry či hlavného domu za vecou dieťaťa, ktorá stojí pred nimi (podľa miesta)
  mekke.vchody = []; dvere.forEach((dv, i) => { if (!dv.pevne) return; P.forEach(o => { if (o.kl && o.y > dv.y + 1 && dv.x > o.l + 3 && dv.x < o.p - 3 && dv.y > o.y + o.h * .85) mekke.vchody.push(o.kl + ' ' + dv.pevne + ' ' + o.typ); }); });
  return { chyby, vec, mekke };
}
const vch = {}, us = [], casy = []; const suhrn = {}, priklady = {}, ob = []; let zost = 0, zle = 0, zleVec = 0, ms = 0, nCh = 0, skryte = 0, kratke = 0;
const pridaj = (c, hl) => { suhrn[c] = (suhrn[c] || 0) + 1; (priklady[c] = priklady[c] || []).length < 4 && priklady[c].push(hl); };
for (let n = 0; n < N; n++) {
  const o = { rady: 2 + ri(4), pocet: [ri(8), 6 + ri(20), 20 + ri(40), 40 + ri(60)][n % 4], hviezdy: [0, 80, 400, 1500, 5000, 20000][ri(6)], domy: [.3, .6, .9][ri(3)], vek: rnd() < .5 ? 'mladsi' : 'starsi', truhla: rnd() < .3 };
  const d = zostav(o); DedScena._krKl = null; DedScena._dvere = null; const t9 = process.hrtime.bigint(); let ch; try { ch = DedScena.chodniky(); } catch (e) { pridaj('VYNIMKA', e.message); continue; } { const t = Number(process.hrtime.bigint() - t9) / 1e6; ms += t; if (Object.keys(d.miesta).length >= 50) casy.push(t); } nCh += ch.length;
  if (ENV.DBG) console.log('--- z' + n); const { chyby, vec, mekke } = kontrola(ch, d); zost++; const hl = 'z' + n + ' rady' + o.rady + ' veci' + Object.keys(d.miesta).length + ' hv' + o.hviezdy + ' ' + o.vek + (o.truhla ? ' truhla' : '');
  if (ENV.DUMP && (ENV.DUMP === 'vsetky' || +ENV.DUMP === n || (ENV.DUMP === 'zle' && (chyby.length || vec.length)))) { st.view = 'dedinka';
    const css = __html.slice(__html.indexOf('<style>') + 7, __html.indexOf('</style>')), H = DS_H - DS_Y0, h = DedScena.html().replace('<svg class="ds-svg"', '<svg style="width:1400px;height:' + H + 'px" class="ds-svg"');
    __fs.writeFileSync(ENV.DUMPDIR + '/z' + n + '.html', '<!doctype html><html' + (ENV.NOC ? ' data-rezim="mesacny"' : '') + '><meta charset="utf8"><style>' + css + '</style><body style="margin:0"><div style="width:1400px;height:' + H + 'px;position:relative">' + h + '</div>'); }
  if (chyby.length) zle++; chyby.forEach(c => pridaj(c, hl)); if (vec.length) zleVec++; vec.forEach(c => pridaj(c, hl));
  mekke.vchody.forEach(x => { const k = x.split(' ').slice(0, 2).join(' '); vch[k] = (vch[k] || 0) + 1; }); us.push(...(mekke.useky || [])); skryte += mekke.skryte || 0; (mekke.obchadzka || []).forEach(x => ob.push(x));
}
ob.sort((a, b) => a - b); us.sort((a, b) => a - b); casy.sort((a, b) => a - b);
console.log(JSON.stringify({ zostav: zost, zostavSChybouChodnika: zle, zostavSChybouUmiestnenia: zleVec, chyby: suhrn, priemerMs: +(ms / zost).toFixed(1), priemerChodnikov: +(nCh / zost).toFixed(1),
  obchadzkaMedian: +ob[ob.length >> 1].toFixed(2), obchadzka95: +ob[Math.floor(ob.length * .95)].toFixed(2), skrytaDlzkaNaZostavu: +(skryte / zost).toFixed(0), najdlhsiSkrytyUsek: { p95: us[Math.floor(us.length * .95)], p99: us[Math.floor(us.length * .99)], max: us[us.length - 1] },
  msPlnaDedinka: { p95: +(casy[Math.floor(casy.length * .95)] || 0).toFixed(0), max: +(casy[casy.length - 1] || 0).toFixed(0) }, zakryteVchody: ENV.VCHODY ? Object.entries(vch).sort((a, b) => b[1] - a[1]).slice(0, 24).map(x => x.join(': ')) : Object.values(vch).reduce((a, b) => a + b, 0) }, null, 1));
if (ENV.PRIKLADY) console.log(JSON.stringify(priklady, null, 1)); setTimeout(() => process.exit(0), 10);}
`)(N, SEME);

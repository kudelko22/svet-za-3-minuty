// Skúšky časti Stratený maják: každá hádanka, aj náhodne vytvorená, sa dá vyriešiť; postup sa ukladá podľa zmluvy. Volá ich zdroj/test-x.js.
const L = require('../majak/logika.js'), KOLKO = +(process.env.MAJAK_KOLKO || 2);
module.exports = (A, ok) => {
  const cas = {}, zle = new Set(); let n = 0;
  for (const druh of Object.keys(L.D)) for (const mala of [true, false]) for (let u = 0; u <= (mala ? 3 : 4); u++) for (let i = 0; i < KOLKO; i++) {
    const m = `${druh} ${mala ? 'menšia' : 'väčšia'} ${u}/${i}`, t0 = performance.now(), D = L.D[druh], z = D.nova(L.nahoda(m), mala, u), t = performance.now() - t0; cas[druh] = Math.max(cas[druh] || 0, t); n++;
    let s = JSON.parse(JSON.stringify(D.start(z))); if (D.hotovo(z, s)) zle.add(m + ' je hotová hneď');
    const p = D.plan(z, s); if (!p.length || p[0].spat) { zle.add(m + ' bez riešenia'); continue; }
    for (const k of p) { s = D.tah(z, s, k); if (!s) { zle.add(m + ' ťah ' + JSON.stringify(k)); break; } }
    if (s && !D.hotovo(z, s)) zle.add(m + ' plán neskončil');
    // z rozohranej hádanky (náhodné ťahy) vedie Múdra vždy do konca, prípadne cez krok späť
    const r = L.nahoda('b' + m), H = [D.start(z)]; for (let k = 0; k < 5; k++) { const q = L.nahodnyTah(druh, z, H[H.length - 1], r), x = q && D.tah(z, H[H.length - 1], q); if (x) H.push(x); }
    for (let k = 0; k < 160 && !D.hotovo(z, H[H.length - 1]); k++) { const q = D.plan(z, H[H.length - 1]); if (q[0].spat) { if (H.length < 2) { zle.add(m + ' pomoc: späť zo začiatku'); break; } H.pop(); continue; } for (const y of q) { const x = D.tah(z, H[H.length - 1], y); if (!x) { zle.add(m + ' pomoc ' + JSON.stringify(y)); break; } H.push(x); } }
    if (!D.hotovo(z, H[H.length - 1])) zle.add(m + ' pomoc nedoviedla do konca');
  }
  ok('každá náhodná hádanka majáka sa dá vyriešiť', !zle.size, [...zle].slice(0, 6)); ok('druhov hrania je aspoň 8', Object.keys(L.D).length >= 8);
  const a = JSON.stringify(L.hadanka('d1', 0, 2, 'h1', true)); ok('tá istá zastávka je na každom zariadení rovnaká', a === JSON.stringify(L.hadanka('d1', 0, 2, 'h1', true)) && a !== JSON.stringify(L.hadanka('d2', 0, 2, 'h1', true)) && a !== JSON.stringify(L.hadanka('d1', 1, 2, 'h1', true)));
  // --- skutočné zastávky: všetky ostrovy a zastávky v prvom a poslednom kole v oboch verziách majú riešenie, nedajú sa uhádnuť a h3 s finále sú ťažšie ---
  const zl2 = new Set(), dlzky = {}, sanca = {}, H5 = ['h1', 'h2', 'h3', 'f', 'v'];
  for (const mala of [true, false]) for (let o = 0; o < 6; o++) for (const h of H5) for (let kolo = 0; kolo < 4; kolo++) for (const d of kolo ? kolo < 3 ? [] : ['a1'] : ['a1', 'b2', 'c3', 'd4']) {
    const m = `${mala ? 'menšia' : 'väčšia'} ${o + 1}-${h}/${kolo}`, x = L.hadanka(d, kolo, o, h, mala), D = L.D[x.druh]; let s = JSON.parse(JSON.stringify(x.s)); const p = D.plan(x.z, s); for (const t of p) s = t.spat ? null : s && D.tah(x.z, s, t); if (!s || !D.hotovo(x.z, s) || D.hotovo(x.z, x.s)) zl2.add(m); n++;
    if (h !== 'v' && !kolo) { const k = `${mala ? 'm' : 'v'}-${o}-${h}`; (dlzky[k] = dlzky[k] || []).push(p.length); (sanca[x.druh + (mala ? ' m' : ' v')] = sanca[x.druh + (mala ? ' m' : ' v')] || []).push(L.nahodou(x.druh, x.z, L.nahoda(m), 3 * p.length + 15, 10) / 10); }
  }
  ok('každá zastávka mapy v prvom aj štvrtom kole má riešenie', !zl2.size, [...zl2].slice(0, 6)); const pr = a => a.reduce((x, y) => x + y, 0) / a.length, lah = []; for (const v of 'mv') for (let o = 0; o < 6; o++) for (const [a, b] of [['h1', 'h3'], ['h2', 'f']]) if (pr(dlzky[`${v}-${o}-${b}`]) < pr(dlzky[`${v}-${o}-${a}`])) lah.push(`${v}-${o + 1}-${b}`);
  ok('tretia hádanka a finále nie sú kratšie než prvé dve', !lah.length, lah); const uh = Object.entries(sanca).filter(([k, a]) => pr(a) > (k.endsWith('m') ? .7 : .45)).map(([k, a]) => k + ' ' + pr(a).toFixed(2)); ok('náhodné ťukanie hádanky spoľahlivo nevyrieši', !uh.length, uh);
  // --- vstup v zozname hier, zamknutá a prázdna obrazovka ---
  const fs = require('fs'), path = require('path'), cit = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), { S, st, SvetomX: X, XVeci: V } = A, bolo = { ma: X.ma, id: st.dietaId, body: st.body };
  st.dietaId = 'majakskusky1'; const c = X.casti.majak;
  X.ma = () => false; ok('bez X je vstup zamknutý', /data-x-zamok="Stratený maják"/.test(c.html.hry()) && !/data-x-otvor/.test(c.html.hry())); ok('bez X sa hra neotvorí', !/x-majak-kotva/.test(c.obrazovka()) && /data-x-spat/.test(c.obrazovka()));
  X.ma = () => true; const v = c.html.hry(); ok('s X sa dá otvoriť', /data-x-otvor="majak"/.test(v) && !/zamok/.test(v)); ok('Späť vedie na hry', c.spat() === 'hry');
  // --- postup: kľúče a limity zo zmluvy, zlúčenie dvoch zariadení, nové kolo ---
  const vse = []; for (let o = 1; o <= 6; o++) { for (const h of ['h1', 'h2', 'h3', 'b', 'f', 'v']) vse.push(`o${o}-${h}`); for (const p of 'abc') vse.push(`p-${o}${p}`); vse.push('let' + o); for (const h of ['h1', 'h2', 'h3', 'f', 'v']) vse.push(`o${o}-${h}nm`, `o${o}-${h}nv`); } vse.push('maj', 'hot');
  V.zmen(d => { for (const k of vse) d.majak.s[k] = 1; d.majak.kde = 'ostrov-6'; }); const m = V.daj().majak; ok('celý postup prejde čistením', vse.every(k => m.s[k] === 1) && m.kde === 'ostrov-6', vse.filter(k => m.s[k] !== 1)); ok('kľúče sú podľa zmluvy', vse.length <= 200 && vse.every(k => /^[a-z0-9-]{1,14}$/.test(k)));
  const dok = s => V.cisti({ ...V.daj(), majak: { kolo: 0, kde: 'mapa', s } }), z2 = V.zluc(dok({}), dok({ 'o1-h1': 1, 'p-1a': 2 }), dok({ 'o1-h2': 1, 'p-1a': 1 })).majak.s; ok('dve zariadenia sa spoja', z2['o1-h1'] === 1 && z2['o1-h2'] === 1 && z2['p-1a'] === 2, z2);
  ok('hra nepridáva hviezdy', st.body === bolo.body && !/pripisBody|Hra\.koniec|st\.body|dokonci\(/.test(cit('majak/hra.js') + cit('majak/hadanky.js')));
  X.ma = bolo.ma; st.dietaId = bolo.id;
  // --- súbory hry: existujú, bez emoji, ľudí a stáleho pohybu; zvuky sú všetky ---
  const kod = ['logika', 'kresby', 'hadanky', 'hra'].map(f => cit(`majak/${f}.js`)).join('\n'), css = cit('majak/majak.css') + cit('zdroj/styly/79b-x-majak.css'); ok('zavádzač volá existujúce súbory', [...cit('zdroj/kod/40-x-majak.js').matchAll(/'(majak\/[\w.]+)'/g)].every(x => fs.existsSync(path.join(__dirname, '..', x[1]))));
  ok('žiadne emoji', !/\p{Extended_Pictographic}/u.test(kod + css)); ok('nič sa nehýbe stále', !/infinite|Infinity/.test(kod + css)); const mam = new Set([...kod.matchAll(/P\('(mj-[\w]+)'/g)].map(x => x[1])), vol = new Set([...kod.matchAll(/(?:hraj\(|zvuk: ?)'(mj-[a-z]+)'/g)].map(x => x[1])); ok('každý zvuk hry má recept', [...vol].every(x => mam.has(x) || x === 'mj-o' && mam.has('mj-o5')), [...vol].filter(x => !mam.has(x)));
  if (process.env.MAJAK_CAS) console.log('maják:', n, 'hádanok, najdlhšie vytvorenie (ms):', Object.fromEntries(Object.entries(cas).map(([k, v]) => [k, Math.round(v)])));
};

// Skúšky časti Stratený maják: každá hádanka, aj náhodne vytvorená, sa dá vyriešiť; postup sa ukladá podľa zmluvy. Volá ich zdroj/test-x.js.
const L = require('../majak/logika.js'), KOLKO = +(process.env.MAJAK_KOLKO || 8);
module.exports = (A, ok) => {
  const cas = {}, zle = new Set(); let n = 0;
  for (const druh of Object.keys(L.D)) for (const mala of [true, false]) for (let u = 0; u <= (mala ? 3 : 4); u++) for (let i = 0; i < KOLKO; i++) {
    const m = `${druh} ${mala ? 'menšia' : 'väčšia'} ${u}/${i}`, t0 = performance.now(), D = L.D[druh], z = D.nova(L.nahoda(m), mala, u), t = performance.now() - t0; cas[druh] = Math.max(cas[druh] || 0, t); n++;
    let s = JSON.parse(JSON.stringify(D.start(z))); if (D.hotovo(z, s)) zle.add(m + ' je hotová hneď');
    const p = D.plan(z, s); if (!p.length || p[0].spat) { zle.add(m + ' bez riešenia'); continue; }
    for (const k of p) { s = D.tah(z, s, k); if (!s) { zle.add(m + ' ťah ' + JSON.stringify(k)); break; } }
    if (s && !D.hotovo(z, s)) zle.add(m + ' plán neskončil');
    // z rozohranej hádanky (náhodné ťahy) vedie Múdra vždy do konca, prípadne cez krok späť
    const r = L.nahoda('b' + m), H = [D.start(z)]; for (let k = 0; k < 5; k++) { const q = nahodnyTah(druh, z, H[H.length - 1], r), x = q && D.tah(z, H[H.length - 1], q); if (x) H.push(x); }
    for (let k = 0; k < 90 && !D.hotovo(z, H[H.length - 1]); k++) { const q = D.plan(z, H[H.length - 1]); if (q[0].spat) { if (H.length < 2) { zle.add(m + ' pomoc: späť zo začiatku'); break; } H.pop(); continue; } for (const y of q) { const x = D.tah(z, H[H.length - 1], y); if (!x) { zle.add(m + ' pomoc ' + JSON.stringify(y)); break; } H.push(x); } }
    if (!D.hotovo(z, H[H.length - 1])) zle.add(m + ' pomoc nedoviedla do konca');
  }
  ok('každá náhodná hádanka majáka sa dá vyriešiť', !zle.size, [...zle].slice(0, 6)); ok('druhov hrania je aspoň 8', Object.keys(L.D).length >= 8);
  const a = JSON.stringify(L.hadanka('d1', 0, 2, 'h1', true)); ok('tá istá zastávka je na každom zariadení rovnaká', a === JSON.stringify(L.hadanka('d1', 0, 2, 'h1', true)) && a !== JSON.stringify(L.hadanka('d2', 0, 2, 'h1', true)) && a !== JSON.stringify(L.hadanka('d1', 1, 2, 'h1', true)));
  if (process.env.MAJAK_CAS) console.log('maják:', n, 'hádanok, najdlhšie vytvorenie (ms):', Object.fromEntries(Object.entries(cas).map(([k, v]) => [k, Math.round(v)])));
};
function nahodnyTah(d, z, s, r) {
  switch (d) {
    case 'luc': return { i: +r.z(Object.keys(s)) }; case 'zrkadlo': return { i: r.c(z.w * z.h), c: r.o(0, z.f) }; case 'prudy': return { d: r.c(4) }; case 'vody': return { a: r.c(s.length), b: r.c(s.length) };
    case 'ozvena': case 'huby': return { i: r.c(z.w * z.h) }; case 'tiene': return r() < .4 ? { s: r.c(4) } : { i: r.c(z.w * z.h) }; case 'divadlo': return { k: r.c(z.d.length), x: r.c(z.w), y: r.c(z.h) };
    case 'suhvezdie': return { n: r.c(z.b.length) }; case 'kruhy': return { i: r.c(z.n), d: r() < .5 ? 1 : -1 }; case 'kolesa': return { k: r.c(z.k.length), p: r.c(z.capy.length) }; case 'vozik': return { k: r.c(s.length), x: r.c(z.n) };
  }
}

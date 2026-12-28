/* Stratený maják (Svetom X) 1/3: pravidlá hádaniek bez obrazovky. Načíta sa až pri otvorení hry (zdroj/kod/40-x-majak.js).
   Každý druh: nova(r, mala, u) zadanie, start(z) začiatočný stav, tah(z, s, t) nový stav alebo null (ťah sa nedá), hotovo(z, s),
   plan(z, s) zoznam ťahov až do konca (ten istý pre Múdru, ruku aj skúšky); [{ spat: 1 }] = odtiaľto treba o ťah späť.
   u je náročnosť 0 až 4, r náhoda zo semienka: dieťa, kolo, ostrov a zastávka dajú na každom zariadení tú istú hádanku. */
const MajakLogika = (() => {
  const nahoda = text => { let h = 1779033703 ^ text.length; for (let i = 0; i < text.length; i++) { h = Math.imul(h ^ text.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    let a = h >>> 0; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    f.c = n => Math.floor(f() * n); f.z = p => p[f.c(p.length)]; f.o = (a, b) => a + f.c(b - a + 1); f.mix = p => { const q = p.slice(); for (let i = q.length - 1; i > 0; i--) { const j = f.c(i + 1); [q[i], q[j]] = [q[j], q[i]]; } return q; }; return f; };
  const rad = n => Array.from({ length: n }, (_, i) => i), DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; // 0 hore, 1 vpravo, 2 dole, 3 vľavo
  const stlp = (u, ...x) => x[Math.min(u, x.length - 1)]; // hodnota podľa náročnosti
  // najkratšia cesta: dalsie(s) vráti [ťah, nový stav]; kľúč je text
  function hladaj(s0, hotovo, dalsie, max = 60000, kluc = JSON.stringify) {
    if (hotovo(s0)) return []; const V = new Map([[kluc(s0), null]]), R = [s0];
    for (let i = 0; i < R.length && i < max; i++) { const k = kluc(R[i]); for (const [t, n] of dalsie(R[i])) { const kn = kluc(n); if (V.has(kn)) continue; V.set(kn, [k, t]); if (hotovo(n)) { const p = []; let x = kn; while (V.get(x)) { p.unshift(V.get(x)[1]); x = V.get(x)[0]; } return p; } R.push(n); } }
    return null;
  }
  const D = {};
  // náhodné ťuknutie do hádanky (skúšky a výber zadaní, ktoré sa nedajú vyklikať)
  function nahodnyTah(d, z, s, r) {
    switch (d) {
      case 'luc': return { i: +r.z(Object.keys(s)) }; case 'zrkadlo': return { i: r.c(z.w * z.h), c: r.o(1, z.f) }; case 'prudy': return { d: r.c(4) }; case 'vody': return { a: r.c(s.length), b: r.c(s.length) };
      case 'ozvena': case 'huby': return { i: r.c(z.w * z.h) }; case 'tiene': return r() < .5 ? { s: r.c(4) } : { i: r.c(z.w * z.h) }; case 'divadlo': return { k: r.c(z.d.length), x: r.c(z.w), y: r.c(z.h) };
      case 'suhvezdie': return { n: r.c(z.b.length) }; case 'kruhy': return { i: r.c(z.n), d: r() < .5 ? 1 : -1 }; case 'kolesa': return { k: r.c(z.k.length), p: r.c(z.capy.length) }; case 'vozik': return { k: r.c(s.length), x: r.c(z.n) };
    }
  }
  function nahodou(d, z, r, lim, kolko) { let v = 0; for (let q = 0; q < kolko; q++) { let s = D[d].start(z); for (let n = 0, m = 0; n < lim && m < lim * 12; m++) { const x = D[d].tah(z, s, nahodnyTah(d, z, s, r)); if (!x) continue; s = x; n++; if (D[d].hotovo(z, s)) { v++; break; } } } return v / kolko; }

  /* ---------- 1. Lúč: zrkadlá sa otáčajú, svetlo musí prejsť všetkými kryštálmi ---------- */
  const ODRAZ = [[1, 0, 3, 2], [3, 2, 1, 0]]; // o = 0 je „/“, 1 je „\“
  D.luc = {
    // pole: z zrkadlo, k kryštál, s kameň, h hranol (rozdelí lúč), a b farebné sklo (zafarbí lúč); far = farba, ktorú kryštál chce
    // cesta lúča: kúsky [x1, y1, x2, y2, farba] v políčkach a zasiahnuté kryštály (kr správnou farbou, zle inou)
    luc(z, s) {
      const useky = [], kr = new Set(), zle = new Set(), bolo = new Set(), far = z.far || {}, rada = [[z.zdroj.x - DX[z.zdroj.d], z.zdroj.y - DY[z.zdroj.d], z.zdroj.d, 0]];
      while (rada.length) { let [x, y, d, f] = rada.shift(); let ox = x, oy = y;
        for (;;) { x += DX[d]; y += DY[d]; const k = x + ',' + y + ',' + d + f; if (x < 0 || y < 0 || x >= z.w || y >= z.h) { useky.push([ox, oy, x - DX[d] * .5, y - DY[d] * .5, f]); break; }
          const v = z.pole[y * z.w + x]; if (bolo.has(k)) { useky.push([ox, oy, x, y, f]); break; } bolo.add(k);
          if (v === 'k') { const i = y * z.w + x; (!far[i] || far[i] === f ? kr : zle).add(i); }
          if (v === 'a' || v === 'b') { useky.push([ox, oy, x, y, f]); f = v === 'a' ? 1 : 2; ox = x; oy = y; }
          if (v === 's') { useky.push([ox, oy, x - DX[d] * .4, y - DY[d] * .4, f]); break; }
          if (v === 'z') { useky.push([ox, oy, x, y, f]); d = ODRAZ[s[y * z.w + x]][d]; ox = x; oy = y; }
          if (v === 'h') { useky.push([ox, oy, x, y, f]); rada.push([x, y, (d + 1) % 4, f], [x, y, (d + 3) % 4, f]); break; } } }
      return { useky, kr, zle };
    },
    // najmenej otočení zo stavu s: lúč sa sleduje a vetví len na zrkadle, na ktoré prvý raz príde
    ries1(z, s) {
      const N = z.pole.filter(x => x === 'k').length, far = z.far || {}, z0 = z.zdroj; let naj = null;
      const ide = (x, y, d, f, Q, a, c, kr, bolo) => {
        for (;;) { x += DX[d]; y += DY[d]; const i = y * z.w + x, k = i * 16 + d * 4 + f, von = x < 0 || y < 0 || x >= z.w || y >= z.h, v = von ? 's' : z.pole[i]; let koniec = von || bolo.has(k);
          if (!koniec) { bolo.add(k); if (v === 'k' && (!far[i] || far[i] === f)) { kr.add(i); if (kr.size === N) { if (!naj || c < naj.c) naj = { c, a: [...a] }; return; } } if (v === 'a' || v === 'b') f = v === 'a' ? 1 : 2; if (v === 's') koniec = true; if (v === 'h') { Q.push([x, y, (d + 1) % 4, f], [x, y, (d + 3) % 4, f]); koniec = true; }
            if (v === 'z') { const u = a.find(q => q[0] === i); if (u) d = ODRAZ[u[1]][d]; else { for (const o of [s[i], s[i] ^ 1]) { const c2 = c + (o !== s[i] ? 1 : 0); if (naj && c2 >= naj.c) continue; ide(x, y, ODRAZ[o][d], f, Q.slice(), [...a, [i, o]], c2, new Set(kr), new Set(bolo)); } return; } } }
          if (koniec) { if (!Q.length) return; [x, y, d, f] = Q.shift(); } } };
      ide(z0.x - DX[z0.d], z0.y - DY[z0.d], z0.d, 0, [], [], 0, new Set(), new Set()); return naj;
    },
    nova(r, mala, u) {
      const w = mala ? stlp(u, 5) : 6, h = w, K = mala ? stlp(u, 5, 6, 7) : stlp(u, 8, 9, 9, 10), hranol = !mala || u >= 1, skla = mala ? stlp(u, 0, 0, 1) : stlp(u, 1, 2), kryst = mala ? stlp(u, 1, 2) : stlp(u, 2, 3), kam = mala ? 2 : 3, klam = mala ? stlp(u, 1, 2) : stlp(u, 1, 2), chcem = mala ? stlp(u, 3, 4, 4, 5) : stlp(u, 5, 6, 7);
      for (let p = 0; ; p++) {
        const pole = Array(w * h).fill(''), ries = {}, svetlo = new Set(), d0 = r.c(4), zd = { d: d0, x: d0 === 1 ? 0 : d0 === 3 ? w - 1 : r.c(w), y: d0 === 2 ? 0 : d0 === 0 ? h - 1 : r.c(h) };
        // jedno rameno lúča s n zrkadlami; vráti false, keď sa nezmestilo
        const rameno = (x, y, d, n, prve) => { for (let i = 0; i <= n; i++) { let vol = [], a = x, b = y; for (let j = 0; ; j++) { if (!(prve && !i && !j)) { a += DX[d]; b += DY[d]; } if (a < 0 || b < 0 || a >= w || b >= h || pole[b * w + a]) break; vol.push([a, b]); if (prve && !i && j > 3) break; }
          vol = vol.filter(([a, b], j) => !svetlo.has(b * w + a)); if (!vol.length) return false; const c = r.z(vol); while (x !== c[0] || y !== c[1]) { svetlo.add(y * w + x); x += DX[d]; y += DY[d]; }
          const m = y * w + x; svetlo.add(m); if (i === n) { pole[m] = 'k'; return [x, y, d]; } const o = r.c(2); pole[m] = 'z'; ries[m] = o; d = ODRAZ[o][d]; } };
        let ok;
        if (hranol) { const n1 = 1 + r.c(2), e = rameno(zd.x, zd.y, zd.d, n1, true); if (!e) continue; pole[e[1] * w + e[0]] = 'h'; const zv = K - n1, a = Math.floor(zv / 2); ok = rameno(e[0], e[1], (e[2] + 1) % 4, a) && rameno(e[0], e[1], (e[2] + 3) % 4, zv - a); }
        else ok = rameno(zd.x, zd.y, zd.d, K, true);
        if (!ok) continue;
        const naCeste = r.mix([...svetlo].filter(i => !pole[i])); for (let i = pole.filter(x => x === 'k').length; i < kryst && naCeste.length; i++) pole[naCeste.pop()] = 'k'; for (let i = 0; i < skla && naCeste.length; i++) pole[naCeste.pop()] = 'ab'[i];
        if (pole.filter(x => x === 'k').length < kryst || pole.filter(x => x === 'a' || x === 'b').length < skla) continue;
        const volne = r.mix(rad(w * h).filter(i => !pole[i] && !svetlo.has(i))); for (let i = 0; i < klam && volne.length; i++) { const m = volne.pop(); pole[m] = 'z'; } for (let i = 0; i < kam && volne.length; i++) pole[volne.pop()] = 's';
        const z = { w, h, zdroj: zd, pole, far: {}, s0: {} }, S = { ...Object.fromEntries(rad(w * h).map(i => [i, 0])), ...ries };
        // farba kryštálu podľa toho, aké svetlo k nemu v riešení príde
        if (skla) for (const f of [1, 2]) { const kr = rad(w * h).filter(i => pole[i] === 'k'), Z = { ...z, far: Object.fromEntries(kr.map(i => [i, f])) }; for (const i of this.luc(Z, S).kr) z.far[i] = f; }
        if (skla && new Set(Object.values(z.far)).size < skla || this.luc(z, S).kr.size !== pole.filter(x => x === 'k').length) continue;
        const zr = Object.keys(ries), zle = new Set(r.mix(zr).slice(0, Math.max(chcem, Math.ceil(zr.length * .7)))); pole.forEach((v, i) => { if (v === 'z') z.s0[i] = i in ries ? ries[i] ^ (zle.has(String(i)) ? 1 : 0) : r.c(2); });
        const n = this.ries1(z, z.s0); if (!n || n.c < Math.max(2, chcem - Math.floor(p / 400))) continue; return z;
      }
    },
    start: z => ({ ...z.s0 }), tah: (z, s, t) => t.i in s ? { ...s, [t.i]: s[t.i] ^ 1 } : null,
    hotovo(z, s) { return this.luc(z, s).kr.size === z.pole.filter(x => x === 'k').length; },
    plan(z, s) { return this.hotovo(z, s) ? [] : this.ries1(z, s).a.filter(([i, o]) => s[i] !== o).map(([i]) => ({ i })); },
  };

  /* ---------- 2. Zrkadlenie: doplniť druhú stranu ako odraz ---------- */
  D.zrkadlo = {
    // os x zvislé zrkadlo, y vodorovné, xy obe, d uhlopriečne; par = v zvislom a uhlopriečnom zrkadle sa farby vymenia
    obraz(z, i) { const x = i % z.w, y = Math.floor(i / z.w), X = z.w - 1 - x, Y = z.h - 1 - y; if (z.os === 'd') return x === y ? [[i, 0]] : [[i, 0], [x * z.w + y, 1]]; const v = [[i, 0]]; if (z.os !== 'y') v.push([y * z.w + X, 1]); if (z.os !== 'x') v.push([Y * z.w + x, 0]); if (z.os === 'xy') v.push([Y * z.w + X, 1]); return v; },
    nova(r, mala, u) {
      const os = mala ? stlp(u, 'x', 'xy', 'y', 'd') : stlp(u, 'x', 'd', 'xy', 'd'), w = mala ? stlp(u, 4, 4, 6, 5) : 6, h = mala ? stlp(u, 4, 4, 4, 5) : 6, f = mala ? stlp(u, 2, 3) : stlp(u, 3, 4), z = { w, h, os, f, dane: [], ciel: Array(w * h).fill(0) }, hot = new Set(), par = z.par = mala ? null : f > 3 ? [0, 2, 1, 4, 3] : [0, 2, 1, 3];
      const orb = []; for (let i = 0; i < w * h; i++) { if (hot.has(i)) continue; const o = this.obraz(z, i); o.forEach(x => hot.add(x[0])); if (o.length > 1) orb.push(o); }
      const n = Math.min(orb.length - 1, mala ? stlp(u, 5, 3, 7, 6) : stlp(u, 9, 13, 6, 14));
      r.mix(orb).slice(0, n).forEach((o, k) => { const c = k < f ? k + 1 : r.o(1, f); o.forEach(([i, v]) => { z.ciel[i] = v && par ? par[c] : c; }); z.dane.push(mala && u < 1 ? o[0][0] : r.z(o)[0]); }); return z;
    },
    start: z => z.ciel.map((c, i) => z.dane.includes(i) ? c : 0), tah(z, s, t) { if (z.dane.includes(t.i) || t.c < 0 || t.c > z.f || s[t.i] === t.c) return null; const n = s.slice(); n[t.i] = t.c; return n; },
    plne: (z, s) => s.filter(Boolean).length >= z.ciel.filter(Boolean).length, zle: (z, s) => rad(s.length).filter(i => s[i] && s[i] !== z.ciel[i]),
    hotovo: (z, s) => s.every((c, i) => c === z.ciel[i]), plan: (z, s) => rad(s.length).filter(i => s[i] !== z.ciel[i]).map(i => ({ i, c: z.ciel[i] })),
  };

  /* ---------- 3. Prúdy: plť sa kĺže, kým o niečo nezastaví ---------- */
  D.prudy = {
    // kam plť dopláva: { x, y, m (pozbierané), cesta } alebo null
    plav(z, s, d) {
      let [x, y, m] = s; const cesta = [[x, y]], bolo = new Set();
      for (;;) { const a = x + DX[d], b = y + DY[d], v = a < 0 || b < 0 || a >= z.w || b >= z.h ? 's' : z.pole[b * z.w + a]; if (v === 's') break; x = a; y = b; cesta.push([x, y]);
        const k = z.lampy.indexOf(y * z.w + x); if (k >= 0) m |= 1 << k; if (y * z.w + x === z.ciel) break;
        if ('0123'.includes(v) && v !== '') d = +v; const q = x + ',' + y + ',' + d; if (bolo.has(q)) return null; bolo.add(q); }
      return cesta.length > 1 ? { s: [x, y, m], cesta } : null;
    },
    dalsie(z, s) { const v = []; for (let d = 0; d < 4; d++) { const n = this.plav(z, s, d); if (n) v.push([{ d }, n.s]); } return v; },
    nova(r, mala, u) {
      const w = mala ? stlp(u, 5, 5, 6) : 6, h = w, chcem = mala ? stlp(u, 5, 7, 8) : stlp(u, 8, 10, 11, 12), nl = mala ? stlp(u, 1, 2) : stlp(u, 2, 3), np = mala ? stlp(u, 0, 1) : stlp(u, 2, 3); let naj = null;
      const c = s => s[2] * 64 + s[1] * 8 + s[0];
      for (let p = 0; p < 260; p++) {
        const v = r.mix(rad(w * h)), pole = Array(w * h).fill(''), ks = Math.round(w * h * (mala ? .2 : .22)); const lampy = v.splice(0, nl), ciel = v.pop(), st = v.pop(); for (let i = 0; i < ks; i++) pole[v.pop()] = 's'; for (let i = 0; i < np; i++) pole[v.pop()] = String(r.c(4));
        const z = { w, h, pole, lampy, ciel, st: [st % w, Math.floor(st / w), 0] }, V = new Map(), s0 = z.st; V.set(c(s0), 0); const R = [s0], sp = new Map(); let dl = 0;
        for (let i = 0; i < R.length; i++) for (const [, n] of this.dalsie(z, R[i])) { const kn = c(n); (sp.get(kn) || sp.set(kn, []).get(kn)).push(c(R[i])); if (!V.has(kn)) { V.set(kn, V.get(c(R[i])) + 1); R.push(n); if (!dl && this.hotovo(z, n)) dl = V.get(kn); } }
        if (dl < 2) continue; // koľko miest nevedie do cieľa: menšia verzia nemá žiadne, väčšia len málo (dá sa krok späť)
        const dobre = new Set(R.filter(s => this.hotovo(z, s)).map(c)), Q = [...dobre]; while (Q.length) for (const x of sp.get(Q.pop()) || []) if (!dobre.has(x)) { dobre.add(x); Q.push(x); }
        const pasce = 1 - dobre.size / V.size; if (mala ? pasce : pasce > .5) continue; const sk = Math.abs(dl - chcem) * 10 - V.size * .05 - pasce * 6; if (naj && sk - 4 > naj[0]) continue; const S = sk + 14 * nahodou('prudy', z, r, 3 * dl + 15, 8); if (!naj || S < naj[0]) naj = [S, z];
      }
      return naj ? naj[1] : this.nova(r, mala, Math.max(0, u - 1));
    },
    start: z => z.st.slice(), tah(z, s, t) { const n = this.plav(z, s, t.d); return n ? n.s : null; }, hotovo: (z, s) => s[1] * z.w + s[0] === z.ciel && s[2] === (1 << z.lampy.length) - 1,
    plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => this.dalsie(z, x)) || [{ spat: 1 }]; },
  };

  /* ---------- 4. Farebné vody: prelievať, kým je v každej mušli jedna farba ---------- */
  D.vody = {
    // caps = koľko sa zmestí do každej nádoby; posledná môže byť úzka (len na odkladanie, hotová farba patrí do veľkej)
    nova(r, mala, u) {
      const f = mala ? stlp(u, 3, 4) : stlp(u, 5, 6, 6, 7), cap = mala ? stlp(u, 3, 3, 4) : 4, uzka = mala ? stlp(u, 0, 0, 1) : stlp(u, 1, 2), chcem = mala ? stlp(u, 6, 9, 12) : stlp(u, 14, 17, 18, 20); let naj = null, ok = 0;
      for (let p = 0; p < 90 && ok < (f > 5 ? 2 : 4); p++) { const v = r.mix(rad(f * cap).map(i => 1 + Math.floor(i / cap))), n = rad(f).map(i => v.slice(i * cap, i * cap + cap)); if (n.some(x => x.every(c => c === x[0]))) continue; n.push([]); if (uzka) n.push([]);
        const z = { cap, f, n, caps: n.map((_, i) => uzka && i === n.length - 1 ? uzka : cap) }, q = this.plan(z, n); if (!q[0] || q[0].spat) continue; ok++; const sk = Math.max(0, chcem - q.length, (q.length - 24) / 2) + 10 * nahodou('vody', z, r, 3 * q.length + 15, 10); if (!naj || sk < naj[0]) naj = [sk, z]; }
      return naj ? naj[1] : this.nova(r, mala, u);
    },
    start: z => z.n.map(x => x.slice()),
    kolko(z, s, a, b) { const A = s[a], B = s[b]; if (a === b || !A || !B || !A.length || B.length >= z.caps[b]) return 0; const c = A[A.length - 1]; if (B.length && B[B.length - 1] !== c) return 0; let n = 0; while (n < A.length && A[A.length - 1 - n] === c && B.length + n < z.caps[b]) n++; return n; },
    tah(z, s, t) { const n = this.kolko(z, s, t.a, t.b); if (!n) return null; const v = s.map(x => x.slice()); for (let i = 0; i < n; i++) v[t.b].push(v[t.a].pop()); return v; },
    hotovo: (z, s) => s.every(x => !x.length || x.length === z.cap && x.every(c => c === x[0])),
    // najkratšie riešenie: hľadá sa podľa počtu farebných pásikov (každé preliatie uberie najviac jeden); keď je toho priveľa, stačí hociktoré
    plan(z, s0) {
      const kl = s => s.map((x, i) => x.join('') + '/' + z.caps[i]).sort().join('|'), pas = s => { let n = -z.f; for (const x of s) for (let i = 0; i < x.length; i++) if (!i || x[i] !== x[i - 1]) n++; return n; };
      const V = new Map([[kl(s0), 0]]), R = [[]]; R[pas(s0)] = [[s0, null, null, 0]]; let kr = 0;
      for (let f = 0; f < R.length; f++) { const Q = R[f]; if (!Q) continue; while (Q.length) { const uz = Q.pop(), [s, , , g] = uz; if (this.hotovo(z, s)) { const p = []; for (let x = uz; x[1]; x = x[1]) p.unshift(x[2]); return p; } if (V.get(kl(s)) < g) continue; if (++kr > (z.f > 4 ? 2200 : 1500)) return this.hlbka(z, s0);
        for (let a = 0; a < s.length; a++) { const cela = s[a].every(c => c === s[a][0]); if (!s[a].length || cela && s[a].length === z.cap) continue; let pr = 0; for (let b = 0; b < s.length; b++) { if (!this.kolko(z, s, a, b)) continue; if (!s[b].length) { const t = 1 << z.caps[b]; if (pr & t || cela && z.caps[a] === z.caps[b]) continue; pr |= t; } const n = this.tah(z, s, { a, b }), k = kl(n); if (V.has(k) && V.get(k) <= g + 1) continue; V.set(k, g + 1); const F = Math.max(f, g + 1 + pas(n)); (R[F] || (R[F] = [])).push([n, uz, { a, b }, g + 1]); } } } }
      return [{ spat: 1 }];
    },
    hlbka(z, s) { // hľadanie do hĺbky s pamäťou; najprv ťahy, ktoré spájajú farby
      const bolo = new Set(), p = []; let krok = 0;
      const ide = s => { if (this.hotovo(z, s)) return true; if (++krok > 30000) return false; const k = s.map((x, i) => x.join('') + '/' + z.caps[i]).sort().join('|'); if (bolo.has(k)) return false; bolo.add(k); const T = [];
        for (let b = 0; b < s.length; b++) for (let a = 0; a < s.length; a++) { const n = this.kolko(z, s, a, b), A = s[a]; if (!n) continue; const cela = A.every(c => c === A[0]); if (!s[b].length && cela && z.caps[a] === z.caps[b] || cela && A.length === z.cap) continue; let v = 0; while (v < A.length && A[A.length - 1 - v] === A[A.length - 1]) v++; T.push([(s[b].length ? 10 : 0) + (n === v ? 3 : -5) + (n === A.length ? 4 : 0), a, b]); }
        T.sort((x, y) => y[0] - x[0]); for (const [, a, b] of T) { p.push({ a, b }); if (ide(this.tah(z, s, { a, b }))) return true; p.pop(); } return false; };
      return ide(s) ? p : [{ spat: 1 }];
    },
  };

  /* ---------- 5. Ozvena: vráti sa kruh, na ktorom niekto sedí ---------- */
  D.ozvena = {
    // väčšia verzia má lim zavolaní; keď ich minie a znova netrafí, neobjavení preskočia inam (dal) a volá sa nanovo
    nova(r, mala, u) {
      const w = mala ? 5 : 6, h = w, n = mala ? stlp(u, 2, 3, 3, 4) : stlp(u, 3, 4, 4, 5), lim = mala ? stlp(u, 0, 7) : stlp(u, 5, 6, 5, 6);
      const kde = () => { let v; do v = r.mix(rad(w * h)).slice(0, n); while (v.some((a, i) => v.some((b, j) => j < i && Math.hypot(a % w - b % w, Math.floor(a / w) - Math.floor(b / w)) < 1.9))); return v; }; return { w, h, lim, kde: kde(), dal: lim ? rad(6).map(kde) : [] };
    },
    start: z => ({ v: [], n: [], k: z.kde.slice(), p: 0 }), // v = zavolania [políčko, koho kruh ukazuje], n = nájdení, k = kde práve sedia, p = koľkokrát preskočili
    vzd: (z, a, b) => Math.hypot(a % z.w - b % z.w, Math.floor(a / z.w) - Math.floor(b / z.w)),
    // t.m = zavolanie od Múdrej, do počtu sa neráta
    tah(z, s, t) {
      const k = s.k.indexOf(t.i); if (!(t.i >= 0 && t.i < z.w * z.h)) return null; if (k >= 0) return s.n.includes(k) ? null : { ...s, v: s.v.filter(x => x[1] !== k), n: [...s.n, k] }; if (s.v.some(x => x[0] === t.i)) return null;
      if (z.lim && !t.m && s.v.filter(x => !x[2]).length >= z.lim) { const D = z.dal[s.p % z.dal.length], K = s.k.slice(); K.forEach((_, j) => { if (s.n.includes(j)) return; let c = D[j]; while (K.some((x, q) => q !== j && x === c)) c = (c + 7) % (z.w * z.h); K[j] = c; }); return { v: [], n: s.n, k: K, p: s.p + 1 }; }
      let naj = -1; s.k.forEach((x, j) => { if (!s.n.includes(j) && (naj < 0 || this.vzd(z, x, t.i) < this.vzd(z, s.k[naj], t.i))) naj = j; }); return naj < 0 ? null : { ...s, v: [...s.v, t.m ? [t.i, naj, 1] : [t.i, naj]].slice(-8) };
    },
    // políčka, kde podľa počutých kruhov ešte niekto môže byť
    mozne(z, s) { return rad(z.w * z.h).filter(i => !s.v.some(x => x[0] === i) && !s.n.some(k => s.k[k] === i) && s.v.some(([a, k]) => Math.abs(this.vzd(z, a, i) - this.vzd(z, a, s.k[k])) < .01)); },
    // rada Múdrej: zavolanie z prázdneho miesta, ktoré najviac zúži hľadanie; úkryt neprezradí
    rada(z, s) { let naj = null; for (let i = 0; i < z.w * z.h; i++) { if (s.k.includes(i)) continue; const n = this.tah(z, s, { i, m: 1 }); if (!n) continue; const c = n.v[n.v.length - 1], R = this.vzd(z, c[0], s.k[c[1]]), kol = rad(z.w * z.h).filter(j => Math.abs(this.vzd(z, i, j) - R) < .01 && !n.v.some(x => x[0] === j)).length, sk = kol + (R < 1.1 ? 3 : 0); if (!naj || sk < naj[0]) naj = [sk, i]; } return naj ? [{ i: naj[1], m: 1 }] : this.plan(z, s); },
    hotovo: (z, s) => s.n.length === z.kde.length, plan: (z, s) => s.k.map((i, k) => s.n.includes(k) ? null : { i }).filter(Boolean),
  };

  /* ---------- 6. Spievajúce huby: ťuknutie prepne hubu aj jej susedov ---------- */
  D.huby = {
    // typ 1 (bodkovaná huba) prepne susedov po uhlopriečke
    sus(z, i) { const x = i % z.w, y = Math.floor(i / z.w), v = [i], q = z.t && z.t[i] ? 1 : 0; for (let d = 0; d < 4; d++) { const a = x + (q ? [1, 1, -1, -1][d] : DX[d]), b = y + (q ? [-1, 1, 1, -1][d] : DY[d]); if (a >= 0 && b >= 0 && a < z.w && b < z.h) v.push(b * z.w + a); } return v; },
    nova(r, mala, u) {
      const [w, h] = mala ? stlp(u, [3, 3], [3, 3], [4, 3], [4, 4]) : stlp(u, [4, 4], [4, 4], [5, 4], [5, 5]), n = mala ? stlp(u, 3, 4, 5, 5) : stlp(u, 5, 7, 8, 9), bod = mala ? stlp(u, 0, 0, 2) : stlp(u, 3, 6, 7, 8); let naj = null;
      for (let p = 0; p < 60; p++) { const z = { w, h }; if (bod) { const b = r.mix(rad(w * h)).slice(0, bod); z.t = rad(w * h).map(i => b.includes(i) ? 1 : 0); } z.s0 = Array(w * h).fill(1); for (const i of r.mix(rad(w * h)).slice(0, n + r.c(4))) for (const j of this.sus(z, i)) z.s0[j] ^= 1; const m = this.plan(z, z.s0).length, sk = Math.abs(m - n); if (m && (!naj || sk < naj[0])) naj = [sk, z]; if (m && !sk) break; }
      return naj[1];
    },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.i >= 0 && t.i < s.length)) return null; const n = s.slice(); for (const j of this.sus(z, t.i)) n[j] ^= 1; return n; }, hotovo: (z, s) => s.every(Boolean),
    plan(z, s) { // sústava rovníc párne/nepárne, z riešení to s najmenej ťuknutiami
      const n = s.length, M = rad(n).map(i => s[i] ? 0 : 1 << n), piv = []; let rr = 0; for (let j = 0; j < n; j++) for (const i of this.sus(z, j)) M[i] |= 1 << j;
      for (let c = 0; c < n; c++) { const p = rad(n).slice(rr).find(i => M[i] >> c & 1); if (p === undefined) continue; [M[rr], M[p]] = [M[p], M[rr]]; for (let i = 0; i < n; i++) if (i !== rr && M[i] >> c & 1) M[i] ^= M[rr]; piv.push(c); rr++; }
      const vol = rad(n).filter(c => !piv.includes(c)); let naj = null;
      for (let m = 0; m < 1 << vol.length; m++) { const x = Array(n).fill(0); vol.forEach((c, k) => { x[c] = m >> k & 1; }); piv.forEach((c, i) => { let v = M[i] >> n & 1; for (const f of vol) if (M[i] >> f & 1) v ^= x[f]; x[c] = v; }); const p = rad(n).filter(i => x[i]); if (!naj || p.length < naj.length) naj = p; }
      return naj.map(i => ({ i }));
    },
  };

  /* ---------- 7. Z tieňa do tieňa: slnko sa hýbe, líška smie stáť len v tieni ---------- */
  D.tiene = {
    // tiene pri slnku na strane d (0 hore…): od stĺpa smerom preč od slnka, dlhé ako výška stĺpa
    pam: new WeakMap(),
    tien(z, d) { let p = this.pam.get(z); if (!p) this.pam.set(z, p = []); return p[d] || (p[d] = this.tien1(z, d)); },
    tien1(z, d) { const v = new Set(z.jamy), e = (d + 2) % 4; z.stlpy.forEach(([i, h]) => { let x = i % z.w, y = Math.floor(i / z.w); for (let k = 0; k < h; k++) { x += DX[e]; y += DY[e]; const j = y * z.w + x; if (x < 0 || y < 0 || x >= z.w || y >= z.h || z.stlpy.some(q => q[0] === j)) break; v.add(j); } }); return v; },
    cesta(z, d, a, b) { const T = this.tien(z, d); if (!T.has(b) || a === b) return null; const V = new Map([[a, -1]]), Q = [a]; while (Q.length) { const c = Q.shift(); if (c === b) { const p = []; let x = c; while (x !== -1) { p.unshift(x); x = V.get(x); } return p; } for (let k = 0; k < 4; k++) { const x = c % z.w + DX[k], y = Math.floor(c / z.w) + DY[k], j = y * z.w + x; if (x < 0 || y < 0 || x >= z.w || y >= z.h || V.has(j) || !T.has(j)) continue; V.set(j, c); Q.push(j); } } return null; },
    dosah(z, d, a) { const T = this.tien(z, d), V = new Set([a]), Q = [a]; while (Q.length) { const c = Q.pop(), cx = c % z.w, cy = (c - cx) / z.w; for (let k = 0; k < 4; k++) { const x = cx + DX[k], y = cy + DY[k], j = y * z.w + x; if (x < 0 || y < 0 || x >= z.w || y >= z.h || V.has(j) || !T.has(j)) continue; V.add(j); Q.push(j); } } V.delete(a); return V; },
    // stav [strana slnka, kde je líška, má kľúč]; kľúč zoberie, keď cezeň prejde, domov vojde len s ním
    kl: (z, s) => z.kluc == null ? 1 : s[2],
    dalsie(z, s) { const v = []; for (const d of z.slnka) if (d !== s[0] && this.tien(z, d).has(s[1])) v.push([{ s: d }, [d, s[1], s[2]]]); for (const i of this.dosah(z, s[0], s[1])) v.push([{ i }, [s[0], i, s[2] || (i === z.kluc ? 1 : 0)]]); return v; },
    // najmenej posunov slnka od začiatku do cieľa (súvislé tiene sú jeden bod); -1 = nedá sa
    posuny(z) {
      const n = z.w * z.h, C = z.slnka.map(d => { const T = this.tien(z, d), m = new Int8Array(n).fill(-1); let q = 0; for (const i of T) if (m[i] < 0) { for (const j of this.dosah(z, d, i)) m[j] = q; m[i] = q++; } return m; }), D0 = new Map(), a = z.slnka.indexOf(z.s0[0]), Q = [];
      const pridaj = (d, c, m, v) => { if (z.kluc != null && !m && C[d][z.kluc] === c) m = 1; const k = d * 200 + c * 2 + m; if (D0.has(k)) return; D0.set(k, v); Q.push([d, c, m, v]); }; pridaj(a, C[a][z.s0[1]], z.kluc == null ? 1 : 0, 0);
      for (let i = 0; i < Q.length; i++) { const [d, c, m, v] = Q[i]; if (m && C[d][z.jamy[1]] === c) return v; for (let j = 0; j < n; j++) if (C[d][j] === c) for (let e = 0; e < C.length; e++) if (e !== d && C[e][j] >= 0) pridaj(e, C[e][j], m, v + 1); } return -1;
    },
    nova(r, mala, u) {
      const [w, h] = mala ? stlp(u, [5, 4], [5, 5]) : [6, 6], slnka = mala && u < 1 ? r.mix([0, 1, 2, 3]).slice(0, 3).sort() : [0, 1, 2, 3], chcem = mala ? stlp(u, 2, 3, 4, 5) : stlp(u, 4, 7, 8, 9), n = mala ? stlp(u, 6, 8) : stlp(u, 10, 11), kluc = !mala || u >= 1; let naj = null;
      for (let p = 0; p < (mala || !u ? 800 : 2600); p++) {
        const v = r.mix(rad(w * h)), jamy = v.splice(0, 2); if (Math.abs(jamy[0] % w - jamy[1] % w) + Math.abs(Math.floor(jamy[0] / w) - Math.floor(jamy[1] / w)) < (mala ? 3 : 4)) continue;
        const z = { w, h, jamy, slnka, kluc: kluc ? v.pop() : null, stlpy: v.slice(0, n).map(i => [i, r.o(1, mala ? 3 : 2)]), s0: [r.z(slnka), jamy[0], 0] }, m = this.posuny(z); if (m < 1) continue;
        const sk = Math.abs(m - chcem); if (!naj || sk < naj[0]) naj = [sk, z]; if (!sk) break;
      }
      return naj ? naj[1] : this.nova(r, mala, u);
    },
    start: z => z.s0.slice(), tah(z, s, t) { if ('s' in t) return z.slnka.includes(t.s) && t.s !== s[0] && this.tien(z, t.s).has(s[1]) ? [t.s, s[1], s[2]] : null; const c = this.cesta(z, s[0], s[1], t.i); return c ? [s[0], t.i, s[2] || (c.includes(z.kluc) ? 1 : 0)] : null; },
    hotovo(z, s) { return s[1] === z.jamy[1] && !!this.kl(z, s); }, plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => this.dalsie(z, x), 2000, x => x[0] * 1000 + x[1] * 2 + x[2]) || [{ spat: 1 }]; },
  };

  /* ---------- 8. Tieňové divadlo: vyplniť siluetu dielikmi ---------- */
  // # tieň, o oko (tiež tieň); malé do 14 políčok, veľké nad 17
  const SILUETY = {
    macka: ['#.#..', '#o#..', '###.#', '.####', '.#.#.'], ryba: ['.##.#', '#o###', '.##.#'], domcek: ['.#.', '###', '###', '#.#'], lod: ['..#..', '..##.', '#####', '.###.'], kacka: ['##...', 'o#..#', '.####', '.###.'], huba: ['.###.', '#####', '..#..', '..#..'], zajac: ['#.#', '#.#', '#o#', '###'],
    slon: ['.####.', '#o####', '######', '#.####', '#.#..#'], hrad: ['#.#.#', '#####', '#.#.#', '#####', '##.##'], korytnacka: ['..###..', '.#####.', '#######', 'o#.#.#.', '#......'].slice(0, 4), raketa: ['..#..', '.###.', '.#o#.', '.###.', '#####', '#.#.#'], dino: ['.##...', 'o##...', '.##..#', '.#####', '.####.', '.#..#.'], velryba: ['....#.#', '.....#.', '.#####.', 'o######', '.####..'], sova: ['#...#', '#####', '#o#o#', '#####', '.###.', '.#.#.'],
    majak: ['.###.', '.#o#.', '.###.', '..#..', '.###.', '.###.', '#####'], strom: ['..##..', '.####.', '######', '######', '..##..', '..##..', '.####.'], drak: ['.##....', 'o##...#', '.##..##', '.#####.', '.####..', '.#..#..'], plachetnica: ['...#...', '..##...', '..###..', '..####.', '...#...', '#######', '.#####.'],
  };
  const silueta = n => { const R = SILUETY[n], m = []; let w = 0; R.forEach((q, y) => { w = Math.max(w, q.length); [...q].forEach((c, x) => { if (c !== '.') m.push([x, y, c === 'o' ? 1 : 0]); }); }); return { w, h: R.length, m }; };
  D.divadlo = {
    SILUETY, silueta,
    // klam = dieliky, ktoré do tieňa nepatria (ries je pri nich null)
    nova(r, mala, u) {
      const M = Object.keys(SILUETY).filter(n => { const k = silueta(n).m.length; return mala ? k > stlp(u, 10, 11, 12) && k <= stlp(u, 14, 16, 18, 20) : u < 1 ? k > 16 && k < 23 : k > 19; }), ks = mala ? stlp(u, [4, 4], [5, 5], [5, 6]) : stlp(u, [5, 6], [6, 7], [7, 8]), klam = mala ? stlp(u, 0, 1) : stlp(u, 1, 2), rovno = d => { const x0 = Math.min(...d.map(q => q[0])), y0 = Math.min(...d.map(q => q[1])); return [d.map(([x, y]) => [x - x0, y - y0]).sort((a, b) => a[1] - b[1] || a[0] - b[0]), [x0, y0]]; };
      for (;;) { const meno = r.z(M), S = silueta(meno), vol = new Set(S.m.map(([x, y]) => x + ',' + y)), dieliky = [], naj = mala ? 4 : 5; let ok = true;
        while (vol.size) { // dielik rastie od políčka s najmenej susedmi, aby neostali samoty
          const sus = k => { const [x, y] = k.split(',').map(Number); return rad(4).map(d => (x + DX[d]) + ',' + (y + DY[d])).filter(q => vol.has(q)); }, zac = r.mix([...vol]).sort((a, b) => sus(a).length - sus(b).length)[0], d = [zac], n = r.o(3, naj); vol.delete(zac);
          while (d.length < n) { const v = [...new Set(d.flatMap(sus))]; if (!v.length) break; v.sort((a, b) => sus(a).length - sus(b).length); const q = r() < .6 ? v[0] : r.z(v); d.push(q); vol.delete(q); } if (d.length < 2) { ok = false; break; } dieliky.push(d.map(k => k.split(',').map(Number))); }
        if (!ok || dieliky.length < ks[0] || dieliky.length > ks[1]) continue;
        const d = dieliky.map(p => { const [b, q] = rovno(p); return { b, r: q }; }), uz = new Set(d.map(x => JSON.stringify(x.b)));
        for (let i = 0; i < klam;) { const m = [[0, 0]]; while (m.length < r.o(3, 4)) { const [x, y] = r.z(m), k = r.c(4), q = [x + DX[k], y + DY[k]]; if (!m.some(a => a[0] === q[0] && a[1] === q[1])) m.push(q); } const b = rovno(m)[0], j = JSON.stringify(b); if (uz.has(j)) continue; uz.add(j); d.push({ b, r: null }); i++; }
        const D2 = r.mix(d); return { meno, w: S.w, h: S.h, m: S.m, d: D2.map(x => x.b), ries: D2.map(x => x.r) }; }
    },
    start: z => z.d.map(() => null),
    pasuje(z, s, k, x, y) { const M = new Set(z.m.map(q => q[0] + ',' + q[1])); s.forEach((p, j) => { if (p && j !== k) for (const [a, b] of z.d[j]) M.delete((a + p[0]) + ',' + (b + p[1])); }); return z.d[k].every(([a, b]) => M.has((a + x) + ',' + (b + y))); },
    tah(z, s, t) { if (!z.d[t.k]) return null; const n = s.slice(); if (t.x == null) { if (!s[t.k]) return null; n[t.k] = null; return n; } if (!this.pasuje(z, s, t.k, t.x, t.y)) return null; n[t.k] = [t.x, t.y]; return n; },
    hotovo: (z, s) => s.reduce((n, p, i) => n + (p ? z.d[i].length : 0), 0) === z.m.length,
    dopln(z, s) { // doplní chýbajúce dieliky: vždy zapĺňa prvé prázdne políčko
      const vol = new Set(z.m.map(q => q[0] + ',' + q[1])); s.forEach((p, j) => { if (p) for (const [a, b] of z.d[j]) vol.delete((a + p[0]) + ',' + (b + p[1])); }); const p = [], poc = s.map(Boolean);
      const ide = () => { const q = z.m.find(q => vol.has(q[0] + ',' + q[1])); if (!q) return true; for (let k = 0; k < z.d.length; k++) if (!poc[k]) for (const [a, b] of z.d[k]) { const x = q[0] - a, y = q[1] - b, C = z.d[k].map(([c, e]) => (c + x) + ',' + (e + y)); if (!C.every(c => vol.has(c))) continue; C.forEach(c => vol.delete(c)); poc[k] = true; p.push({ k, x, y }); if (ide()) return true; p.pop(); poc[k] = false; C.forEach(c => vol.add(c)); } return false; };
      return ide() ? p : null; },
    plan(z, s) { const pr = []; let q = s.slice(); for (;;) { const d = this.dopln(z, q); if (d) return [...pr, ...d]; const k = q.map((p, i) => p && (!z.ries[i] || p[0] !== z.ries[i][0] || p[1] !== z.ries[i][1]) ? i : -1).filter(i => i >= 0).pop(); if (k === undefined) return [{ spat: 1 }]; pr.push({ k, x: null }); q[k] = null; } },
  };

  /* ---------- 9. Súhvezdie: jedným ťahom ---------- */
  // body v rámčeku 0 až 100, čiary; každé sa dá nakresliť jedným ťahom
  const SUHVEZDIA = {
    drak: [[[50, 6], [82, 40], [50, 72], [18, 40], [50, 94]], '01 12 23 30 02 24', 0], ryba: [[[8, 50], [40, 24], [40, 76], [66, 50], [94, 26], [94, 74]], '01 13 34 45 53 32 20', 0], domcek: [[[20, 92], [20, 46], [50, 12], [80, 46], [80, 92]], '01 12 23 34 40 13', 0], lodka: [[[12, 66], [88, 66], [70, 90], [30, 90], [50, 10], [78, 54]], '01 12 23 30 04 45', 0], macka: [[[20, 14], [34, 34], [66, 34], [80, 14], [84, 62], [50, 90], [16, 62]], '01 12 23 34 45 56 60', 0], motyl: [[[50, 50], [12, 14], [12, 60], [88, 14], [88, 60], [30, 90], [70, 90]], '01 12 20 03 34 40 05 56 60', 0],
    koruna: [[[10, 26], [26, 60], [50, 14], [74, 60], [90, 26], [82, 90], [18, 90]], '01 12 23 34 45 56 60 13', 1], raketa: [[[50, 4], [70, 34], [70, 70], [30, 70], [30, 34], [92, 92], [8, 92]], '01 12 23 34 40 14 25 53 36 62', 1], sova: [[[24, 10], [50, 26], [76, 10], [86, 52], [50, 92], [14, 52], [50, 56]], '01 12 23 34 45 50 16 64 53', 1], medved: [[[10, 40], [30, 24], [62, 26], [82, 14], [94, 34], [72, 48], [70, 88], [50, 60], [28, 88]], '01 12 23 34 45 52 56 67 75 78 80', 1], labut: [[[50, 4], [50, 34], [8, 26], [92, 26], [50, 62], [34, 92], [66, 92]], '01 12 24 43 31 14 45 56 64', 1], hviezda: [[[50, 4], [79, 94], [4, 38], [96, 38], [21, 94]], '01 12 23 34 40', 1], kvet: [[[50, 46], [24, 24], [50, 6], [76, 24], [90, 56], [66, 72], [34, 72], [10, 56], [50, 96]], '01 12 20 03 34 40 05 56 60 07 71 58 86', 1],
    vlocka: [[[50, 4], [90, 27], [90, 73], [50, 96], [10, 73], [10, 27]], '01 12 23 34 45 50 02 24 40 13 35 51', 2], hrad: [[[8, 92], [8, 42], [30, 42], [30, 10], [70, 10], [70, 42], [92, 42], [92, 92], [50, 66]], '01 12 23 34 45 56 67 70 25 28 85 08 87', 2], velryba: [[[6, 50], [32, 20], [32, 80], [62, 28], [62, 72], [78, 50], [96, 22], [96, 78]], '01 02 12 13 24 34 14 23 35 45 56 57 67', 2],
  };
  D.suhvezdie = {
    SUHVEZDIA, hrany: z => z.e,
    // čiara [a, b, koľkokrát, 1 = len z a do b]
    nova(r, mala, u) {
      const M = Object.keys(SUHVEZDIA).filter(n => mala ? SUHVEZDIA[n][2] === (u > 0 ? 1 : 0) : SUHVEZDIA[n][2] >= (u > 1 ? 2 : 1)), jedno = mala ? stlp(u, 0, 1, 2) : stlp(u, 3, 4), dvoj = mala ? 0 : stlp(u, 0, 1, 1, 2); let naj = null;
      for (let p = 0; p < (mala ? 12 : 8); p++) { const meno = r.z(M), [b, e] = SUHVEZDIA[meno], zr = r() < .5, z = { meno, b: b.map(([x, y]) => [zr ? 100 - x : x, y]), zr, ukaz: mala && u < 1, e: e.split(' ').map(x => [+x[0], +x[1], 1, 0]) };
        for (const i of r.mix(rad(z.e.length)).slice(0, dvoj)) z.e[i][2] = 2; const ces = this.nahodna(z, r); if (!ces) continue;
        for (const k of r.mix(rad(ces.length - 1)).slice(0, jedno + dvoj)) { const i = this.hrana(z, ces[k], ces[k + 1]); if (z.e[i][2] < 2) z.e[i] = [ces[k], ces[k + 1], 1, 1]; }
        // koľko náhodných prechádzok vyjde: vyberie sa podoba, kde ich je najmenej
        let v = 0; for (let q = 0; q < 24; q++) { let s = [r.c(z.b.length)]; for (;;) { const m = rad(z.b.length).filter(n => this.ide1(z, s, n)); if (!m.length) break; s = [...s, r.z(m)]; } if (this.hotovo(z, s)) v++; }
        const dl = z.e.reduce((q, e) => q + e[2], 0), sk = Math.abs(v / 24 - (mala ? stlp(u, .25, .15, .1) : .02)) + (mala ? 0 : Math.max(0, u ? 13 - dl : dl - 12) * .1); if (!naj || sk < naj[0]) naj = [sk, z]; if (mala && sk < .05) break; }
      return naj ? naj[1] : this.nova(r, mala, u);
    },
    hrana: (z, a, b) => z.e.findIndex(e => e[0] === a && e[1] === b || e[1] === a && e[0] === b),
    ide1(z, s, n) { const p = s[s.length - 1], i = this.hrana(z, p, n); return i >= 0 && (!z.e[i][3] || z.e[i][0] === p) && this.pouzite(z, s)[i] < z.e[i][2]; },
    nahodna(z, r) { for (let q = 0; q < 40; q++) { const nep = rad(z.b.length).filter(n => z.e.reduce((c, e) => c + (e[0] === n || e[1] === n ? e[2] : 0), 0) % 2); if (nep.length > 2) return null; let s = [nep.length ? r.z(nep) : r.c(z.b.length)]; for (;;) { const m = rad(z.b.length).filter(n => this.ide1(z, s, n)); if (!m.length) break; s = [...s, r.z(m)]; } if (this.hotovo(z, s)) return s; } return null; },
    start: () => [], pouzite(z, s) { const v = z.e.map(() => 0); for (let i = 1; i < s.length; i++) v[this.hrana(z, s[i - 1], s[i])]++; return v; },
    tah(z, s, t) { if (!z.b[t.n]) return null; if (!s.length) return [t.n]; if (this.ide1(z, s, t.n)) return [...s, t.n]; return s.length === 1 && t.n !== s[0] && this.hrana(z, s[0], t.n) < 0 ? [t.n] : null; },
    hotovo(z, s) { return s.length > 1 && this.pouzite(z, s).every((n, i) => n === z.e[i][2]); },
    dokresli(z, s) {
      const v = z.e.map((e, i) => e[2] - (s.length > 1 ? this.pouzite(z, s)[i] : 0)), p = [], zle = new Set(), st = z.b.map((_, n) => z.e.reduce((q, e, i) => q + (e[0] === n || e[1] === n ? v[i] : 0), 0));
      const ide = n => { if (v.every(x => !x)) return true; const k = n + '/' + v.join(''); if (zle.has(k)) return false; for (let i = 0; i < z.e.length; i++) if (v[i] && (z.e[i][0] === n || z.e[i][1] === n && !z.e[i][3])) { const m = z.e[i][0] === n ? z.e[i][1] : z.e[i][0]; v[i]--; p.push({ n: m }); if (ide(m)) return true; p.pop(); v[i]++; } zle.add(k); return false; };
      const nep = rad(z.b.length).filter(n => st[n] % 2); if (nep.length > 2) return null; if (!s.length) { for (const n of nep.length ? nep : rad(z.b.length)) if (st[n] && ide(n)) return [{ n }, ...p]; return null; } const n = s[s.length - 1]; if (nep.length && !nep.includes(n)) return null; return ide(n) ? p : null; },
    // zle zvolený začiatok sa dá zmeniť, kým nie je nakreslená žiadna čiara
    plan(z, s) { return this.dokresli(z, s) || [{ spat: 1 }]; },
  };

  /* ---------- 10. Kruhy oblohy: prstence sa otáčajú, neskôr aj so susedmi ---------- */
  D.kruhy = {
    // spoj[i] = [[koho ešte pohne, akým smerom], ...]
    nova(r, mala, u) {
      const n = mala ? stlp(u, 3) : stlp(u, 4, 4, 4, 5), k = mala ? stlp(u, 6, 6, 8) : 8, spoj = rad(n).map(i => mala ? u < 1 || i === n - 1 ? [] : u < 2 && i ? [] : [[i + 1, 1]] : [...(i < n - 1 ? [[i + 1, 1]] : []), ...(i && u ? [[i - 1, u < 2 ? 1 : -1]] : [])]), z = { n, k, spoj, obr: r.c(4) }, chcem = mala ? stlp(u, 5, 6, 7) : stlp(u, 9, 10, 11, 12); let naj = null;
      for (let p = 0; p < 24; p++) { let s = Array(n).fill(0); for (let i = 0; i < n; i++) s = this.tah(z, s, { i, d: r.o(0, k - 1) }); if (s.filter(Boolean).length < n - 1) continue; const m = this.najmenej(z, s).reduce((a, b) => a + Math.abs(b), 0), sk = Math.abs(chcem - m); if (!naj || sk < naj[0]) naj = [sk, s]; if (!sk) break; }
      z.s0 = naj[1]; return z;
    },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.i in s)) return null; const n = s.slice(), o = (i, d) => { n[i] = ((n[i] + d) % z.k + z.k) % z.k; }; o(t.i, t.d); for (const [j, q] of z.spoj[t.i]) o(j, q * t.d); return n; }, hotovo: (z, s) => s.every(x => !x),
    // na poradí otočení nezáleží: stačí nájsť, o koľko otočiť každý kruh
    najmenej(z, s) { const { n, k, spoj } = z, a = Array(n).fill(0), v = s.slice(); let naj = null, najC = 1e9; const ide = (i, c) => { if (c >= najC) return; if (i === n) { if (v.every(x => x % k === 0)) { najC = c; naj = a.slice(); } return; } for (let m = 0; m < k; m++) { const d = m <= k / 2 ? m : m - k; v[i] += d; for (const [j, q] of spoj[i]) v[j] += q * d; a[i] = d; ide(i + 1, c + Math.abs(d)); v[i] -= d; for (const [j, q] of spoj[i]) v[j] -= q * d; } }; ide(0, 0); return naj; },
    plan(z, s) { const a = this.najmenej(z, s); return a ? a.flatMap((d, i) => rad(Math.abs(d)).map(() => ({ i, d: Math.sign(d) }))) : [{ spat: 1 }]; },
  };

  /* ---------- 11. Ozubené kolesá: preniesť pohyb od pohonu k mlynu ---------- */
  const POL = [22, 32, 44]; // polomery troch veľkostí, pole 320 × 300
  D.kolesa = {
    POL,
    // hlavná reťaz vedie od pohonu m k mlynu c, vo väčšej verzii sa z nej odpája druhá k mlynu d
    nova(r, mala, u) {
      const chyba = mala ? stlp(u, 4, 5) : 5, bok = mala ? 0 : stlp(u, 1, 2), klK = mala ? stlp(u, 3, 2) : stlp(u, 2, 1), klCap = mala ? 3 : stlp(u, 2, 3), W = 320, H = 300;
      for (;;) {
        const v = [r.c(3), ...rad(chyba).map(() => r.c(3)), r.o(1, 2)], b = [[r.o(46, 90), r.z([r.o(46, 90), r.o(210, 254)])]], P = []; let ok = true;
        // koleso veľkosti q sa dotýka kolesa a, od ostatných má odstup
        const dalsie = (a, q) => { for (let p = 0; p < 24; p++) { const u = r() * Math.PI * 2, d = POL[q] + POL[P[a]], x = b[a][0] + Math.cos(u) * d, y = b[a][1] + Math.sin(u) * d, R = POL[q] + 3; if (x < R || y < R || x > W - R || y > H - R || b.some((c, j) => j !== a && Math.hypot(c[0] - x, c[1] - y) < POL[P[j]] + POL[q] + 7)) continue; b.push([x, y]); P.push(q); return true; } return false; };
        P.push(v[0]); for (let i = 1; i < v.length && ok; i++) ok = dalsie(i - 1, v[i]); if (!ok || Math.hypot(b[0][0] - b[v.length - 1][0], b[0][1] - b[v.length - 1][1]) < 110) continue; const mlyn = [v.length - 1];
        if (bok) { let a = r.o(1, chyba); for (let i = 0; i <= bok && ok; i++) { ok = dalsie(a, i === bok ? r.o(0, 1) : r.c(3)); a = b.length - 1; } if (!ok || Math.hypot(b[a][0] - b[mlyn[0]][0], b[a][1] - b[mlyn[0]][1]) < 90) continue; mlyn.push(a); }
        const nase = rad(b.length).filter(i => i && !mlyn.includes(i)), capy = nase.map(i => [b[i][0], b[i][1], P[i]]), pevne = [0, ...mlyn]; for (let q = 0, n = 0; q < 60 && n < klCap; q++) { const x = r.o(24, W - 24), y = r.o(24, H - 24); if (pevne.some(j => Math.hypot(b[j][0] - x, b[j][1] - y) < POL[P[j]] + 25) || capy.some(c => Math.hypot(c[0] - x, c[1] - y) < 42)) continue; capy.push([x, y, -1]); n++; }
        const z = { W, H, m: [...b[0], P[0]], c: [...b[mlyn[0]], P[mlyn[0]]], d: bok ? [...b[mlyn[1]], P[mlyn[1]]] : null, capy: r.mix(capy).map(c => [Math.round(c[0] * 10) / 10, Math.round(c[1] * 10) / 10, c[2]]), k: r.mix([...nase.map(i => P[i]), ...rad(klK).map(() => r.c(3))]) }; if (z.k.length > 8) continue;
        let s = this.start(z), dob = true; if (this.toci(z, s).ciel) continue; for (const t of this.plan(z, s)) { if (this.hotovo(z, s)) { dob = false; break; } s = t.spat ? null : this.tah(z, s, t); if (!s) { dob = false; break; } } if (dob && this.hotovo(z, s)) return z;
      }
    },
    start: z => z.k.map(() => null), // koleso → čap
    vsetky: (z, s) => [[...z.m, 'm'], [...z.c, 'c'], ...(z.d ? [[...z.d, 'd']] : []), ...s.map((p, k) => p == null ? null : [z.capy[p][0], z.capy[p][1], z.k[k], k]).filter(Boolean)],
    toci(z, s) { const V = this.vsetky(z, s), sm = { 0: 1 }, Q = [0]; let zadrhel = false; while (Q.length) { const a = Q.shift(); V.forEach((b, j) => { if (j === a || Math.abs(Math.hypot(b[0] - V[a][0], b[1] - V[a][1]) - POL[b[2]] - POL[V[a][2]]) > 1.5) return; if (!(j in sm)) { sm[j] = -sm[a]; Q.push(j); } else if (sm[j] === sm[a]) zadrhel = true; }); } const c = 1 in sm, d = !z.d || 2 in sm; return { ciel: c && d && !zadrhel, c, d: !!z.d && 2 in sm, zadrhel, smer: Object.fromEntries(Object.entries(sm).map(([j, d]) => [V[j][3], d * POL[z.m[2]] / POL[V[j][2]]])) }; },
    zmesti(z, s, k, p) { const c = z.capy[p]; if (!c || s.some((q, j) => q === p && j !== k)) return false; return this.vsetky(z, s.map((q, j) => j === k ? null : q)).every(b => Math.hypot(b[0] - c[0], b[1] - c[1]) > POL[b[2]] + POL[z.k[k]] - 1.5); },
    tah(z, s, t) { if (!(t.k in z.k)) return null; const n = s.slice(); if (t.p == null) { if (s[t.k] == null) return null; n[t.k] = null; return n; } if (s[t.k] === t.p || !this.zmesti(z, s, t.k, t.p)) return null; n[t.k] = t.p; return n; },
    hotovo(z, s) { return this.toci(z, s).ciel; },
    plan(z, s) { if (this.hotovo(z, s)) return []; const p = [], q = s.slice(); s.forEach((c, k) => { if (c != null && z.capy[c][2] !== z.k[k]) { p.push({ k, p: null }); q[k] = null; } }); z.capy.forEach((c, i) => { if (c[2] < 0 || q.includes(i)) return; const k = z.k.findIndex((v, j) => v === c[2] && q[j] == null); q[k] = i; p.push({ k, p: i }); }); return p; },
  };

  /* ---------- 12. Uvoľni vozík: posúvať trámy z cesty ---------- */
  D.vozik = {
    // tr = [zvisle?, pevný riadok alebo stĺpec, dĺžka]; stav = začiatky; trám 0 je vozík
    mriezka(z, s) { const g = Array(z.n * z.n).fill(-1); z.tr.forEach(([v, p, l], k) => { for (let i = 0; i < l; i++) g[v ? (s[k] + i) * z.n + p : p * z.n + s[k] + i] = k; }); return g; },
    rozsah(z, s, k, g = this.mriezka(z, s)) { const [v, p, l] = z.tr[k], c = i => g[v ? i * z.n + p : p * z.n + i]; let a = s[k], b = s[k]; while (a > 0 && c(a - 1) < 0) a--; while (b + l < z.n && c(b + l) < 0) b++; return [a, b]; },
    dalsie(z, s) { const g = this.mriezka(z, s), v = []; for (let k = 0; k < s.length; k++) { const [a, b] = this.rozsah(z, s, k, g); for (let x = a; x <= b; x++) if (x !== s[k]) { const n = s.slice(); n[k] = x; v.push([{ k, x }, n]); } } return v; },
    // všetky dosiahnuteľné stavy a susednosť medzi nimi (stav ako číslo v sústave n)
    vsetky(z, s0, max) {
      const { n, tr } = z, K = tr.length, moc = tr.map((_, i) => n ** i), c = x => x.reduce((q, v, i) => q + v * moc[i], 0), V = new Map([[c(s0), 0]]), S = [s0], hr = [[]], g = new Uint8Array(n * n), kr = tr.map(t => t[0] ? n : 1), za = tr.map(t => t[0] ? t[1] : t[1] * n);
      for (let i = 0; i < S.length; i++) { const s = S[i], ci = c(s); g.fill(0); for (let k = 0; k < K; k++) for (let j = 0; j < tr[k][2]; j++) g[za[k] + (s[k] + j) * kr[k]] = 1;
        for (let k = 0; k < K; k++) for (const e of [-1, 1]) for (let x = s[k] + e; x >= 0 && x + tr[k][2] <= n && !g[za[k] + (e < 0 ? x : x + tr[k][2] - 1) * kr[k]]; x += e) { const q = ci + (x - s[k]) * moc[k]; let j = V.get(q); if (j === undefined) { if (S.length >= max) continue; j = S.length; V.set(q, j); const m = s.slice(); m[k] = x; S.push(m); hr.push([]); } hr[i].push(j); } }
      return { s: S, hr };
    },
    vzdial(z, R) { const d = new Int16Array(R.s.length).fill(-1), Q = []; R.s.forEach((x, i) => { if (x[0] === z.n - 2) { d[i] = 0; Q.push(i); } }); for (let i = 0; i < Q.length; i++) for (const j of R.hr[Q[i]]) if (d[j] < 0) { d[j] = d[Q[i]] + 1; Q.push(j); } return d; },
    // dosky sú vopred nájdené a premerané podľa najmenšieho počtu ťahov; trám = písmeno (malé zvisle, veľké vodorovne, riadok alebo stĺpec), dĺžka, začiatok
    DOSKY: {
      m: ['C21e21E22B21D22d21A31a20 C20d22A22E31e22D21B22a23 C20c22B21E22A22e21D23d21 C20D22E21a20c21A22d21e22 C20d22a23A21c21e22E22B23 C20c21B23D21A22E23e22 C20e21E20D21d21A22c21 C20A21E22e21d21B20c21 C20B22D20e23E22A23e21d22 C20A21e21c22E21d21a20 C20D22d21A23E22B21e22A20 C20c21B20A31d22D21e22E21 C20D20e21A21d22E32c22B21 C20e22d21D20E21c22B21',
        'C20E32d21c22A22D23a20e20 C20E22c21B23d22e23a23A31 C21e22c20E22b23A23a21d21 C21b20A23c20e21e23a22d22 C21e20d21e22b20E23a21c23 C20c21a20E22e21D32d21A22 C20A23c22B31e21d22a23E22 C21B23e22E23d22A20c23A22 C21E21A23D20e21E23d21c20 C20A21B22E31e22a20c22d22 C20E21A31d21e22a23c21D22 C20A21a20e20b23E32c21 C20c22E22A32a23b20e23 C20e21d22B22A31E22b23a20',
        'C20c22a23B23e23A32b20E22 C20E32e20c21b23D23a20A22 C21A20e20d22E23a21A22c23 C21a21E20d21c20e23A23E22 C20E21c21e20b20A22E23a23 C20E21e23A23a23c22d23c20 C20a20D22b23c21e22A23A21 C21E20B23c20A20a22E22d22 C21B22c23E23d22B20a22e21 C20B22b20e20a23E32d22c22 C20c22B32E22a20d22e23b23 C20d21B21a20c22A21A23D23 C20A32D21a23e22c21a20d22',
        'C20e20c22E22A22b20e23a23 C20c21e20c23A22E23b23a20 C20A21b23E32a20c21d20D23 C20c22E21B22d23b20A32a23 C20B21a20E22e23e21c22b23 C20c20c22E21e21e23a23d21 C20D21d22c21A32e22a23b20'], // 5 × 5: 5 až 6, 7 až 8, 9 až 10, 11 až 13 ťahov
      v: ['C20f24e22D20b24A24a24f22c23B31B24a20d22 C21E22a32b24e24c20B24d22d20 C20E21d24e23B31e21A21a23a20f32F24A24D31 C21b20F20e24a20B33a32c20e22d22A23 C20D24c20f24d32c22E21a24B23 C22A21e32E20b22a31e20d33f22c24F24B21 C22E22a31D31c20A24f24a24F23b21f21d20e32 C21b33e21f22d32f24A24d20F23c20B20 C22e21f24D21d20e23b21A21a32a20f21A24 C20B33a20c22A22A24f24d32e22f22B21 C20c31E22A24b23f23e23d22F21B33F33A22 C20c31D23b20d24E30a20f24f21 C21a21B23A20E33d22f21e22D21a24A23c20b24 C21d23E24c24a22f21B20e31B22',
        'C20f22A21d22a20c33d20e20c21E23F20 C20B22a23A23f24a20F22c32E23d22e21D24A21 C21e22d20f33B21d22a32f21F20c24E23A24F23 C20e22a33F21a20d33f22A22B33c31A24b20f24 C22D30f22d33F24b21e21e23A23c20f20 C21D22F24B32f31e22A21d24A33E24D20c24 C21d21E32f21D21e21A33c20E20F23f23 C22b22f30D22b24A20c20d24E24B20 C20c24c22d21B21F23f31e31a20a24d23A21 C20d21f20b20E23a24f32D20F23e31F21c21D22 C21b24E32d22f23e22a21D21f21B23a23c20 C21A24a24b24e21F32e23d30E22 C21A20e22f21c20f33B23F20D20F22a21e24 C20b20A23d21c32f20a20E33c20F22',
        'C21e23F23b24a32e21f32d22a20E22D21d20 C21d31e21E23B20b23c20A33a22c23 C21c24d23F24B22a32A22f20F20f22e31E24a20 C20E23b24c31d30F22F24f21f23A24 C20F24d22A22f31e32e20c22c24b20d24 C22e31d24f31D22b23F21B20B22E24A23A21 C20e23d23e21b20f20d21E21a24f32c20c22D20 C20d22B22D24a20E32F32f24a23c22e30 C20d24E21f32F21c20D23B24F24c22a24B20A24 C20f31E22a23F23d20A30c21d22e32e20 C20e21d31b23f32e23a23c31E22 C22e22B32d23F33E24f22A32c23F21f20a24A20 C20a24d24c23A22f23F21A20D23f21e20D20c21 C21d23d21f33a33b24F23A33D21c20e23a21',
        'C20d31f20a20F20e24c22F22A21e21D24B21A23 C21e20e22E23a22B30b24f22c23F32 C20c22f23E30F30e30D23a20d24f21B22A22D20 C21d30a30E23f33c23F32D20f21e21A24B21 C20F24D20c21D23b24A24d24c23f31d20a20 C21f22F24D23c23E33f20b20e20D20d21F31A22 C21E33A20f30F24e22A32d22F31c23a21D20 C20f23f21e23F22F24c22B23a23c20E21d32 C20F32f22f20E24e30a23c23A30c21D23d20 C20f21b24d31e31a33f23F24D21a20c21c24 C21A33D22d21e31a23F20f31F23c20c24b23 C20F33f23d20a20B21e22A24F21E31d22c22f21 C20E21f24e24a23c31d24A32b20D33f20 C21E20A33D31B20e31c24f21F24c20d24f23',
        'C23c32F21a24A20d24f22A32E24D20f20 C21B33f22a32d22b23c20a20F20E22f24e23 C23D20e33b21E31D22A24f21d20F22a24f24c21 C21a20d22F20e24a32E22c20f21F22d20A24f23 C21D33c33A20d21E20f24F20A22e20a21F23 C21D20f22A23E33e31c23A21a30F21F23f20d22 C20d23e32b24B24A21d21f33a20D30F23c24A23 C20c21c23f21d31f24e31F32D20b24 C20c21B24d20f24D20f22E31a24d22'], // 6 × 6: 11 až 12, 15 až 17, 18 až 21, 22 až 25, od 26 ťahov
    },
    nova(r, mala, u) {
      const n = mala ? 5 : 6, P = this.DOSKY[mala ? 'm' : 'v'], hore = r() < .5, tr = [], s0 = [];
      for (const q of r.z(stlp(u, ...P).split(' ')).match(/.../g)) { const v = q[0] >= 'a' ? 1 : 0, p = 'abcdef'.indexOf(q[0].toLowerCase()), l = +q[1], x = +q[2]; tr.push([v, hore && !v ? n - 1 - p : p, l]); s0.push(hore && v ? n - l - x : x); }
      return { n, tr, s0 };
    },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.k in s) || t.x === s[t.k]) return null; const [a, b] = this.rozsah(z, s, t.k); if (t.x < a || t.x > b) return null; const n = s.slice(); n[t.k] = t.x; return n; }, hotovo: (z, s) => s[0] === z.n - 2,
    pam: new WeakMap(),
    plan(z, s) { // vzdialenosti všetkých polôh od východu sa rátajú raz, potom sa ide vždy bližšie
      let P = this.pam.get(z); if (!P) { const R = this.vsetky(z, z.s0, 6000); this.pam.set(z, P = { R, d: this.vzdial(z, R), kde: new Map(R.s.map((x, i) => [x.join(''), i])) }); }
      let i = P.kde.get(s.join('')); const p = []; while (P.d[i] > 0) { const j = P.R.hr[i].find(j => P.d[j] === P.d[i] - 1), a = P.R.s[i], b = P.R.s[j], k = a.findIndex((x, q) => x !== b[q]); p.push({ k, x: b[k] }); i = j; } return p;
    },
  };

  // VERZIA sa zvýši pri každej zmene vytvárania hádaniek: rozohraná hádanka zo staršej verzie sa potom začne odznova
  /* ---------- ostrovy: zastávky h1, h2, h3, finále f a výzva v (nepovinná, za poklad) ---------- */
  const OSTROVY = [['luc', 'zrkadlo'], ['prudy', 'vody'], ['ozvena', 'huby'], ['tiene', 'divadlo'], ['suhvezdie', 'kruhy'], ['kolesa', 'vozik']];
  const ZAST = { h1: [0, 0], h2: [1, 0], h3: [0, 1], f: [1, 1], v: [0, 2] };
  // hádanka zastávky: o = ostrov 0 až 5, h = h1 h2 h3 f v
  function hadanka(dieta, kolo, o, h, mala) {
    const [ab, u] = ZAST[h], druh = OSTROVY[o][h === 'v' && (kolo + o) % 2 ? 1 : ab], uu = Math.min(4, u + Math.min(2, kolo)), r = nahoda([dieta, kolo, o, h, mala ? 'm' : 'v'].join('/')), z = D[druh].nova(r, mala, mala ? Math.min(3, uu) : uu);
    return { druh, z, s: D[druh].start(z) };
  }
  return { VERZIA: 2, nahodnyTah, nahodou, D, OSTROVY, ZAST, hadanka, nahoda, SMER: [DX, DY] };
})();
if (typeof module === 'object' && module.exports) module.exports = MajakLogika;

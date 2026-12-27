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

  /* ---------- 1. Lúč: zrkadlá sa otáčajú, svetlo musí prejsť všetkými kryštálmi ---------- */
  const ODRAZ = [[1, 0, 3, 2], [3, 2, 1, 0]]; // o = 0 je „/“, 1 je „\“
  D.luc = {
    // cesta lúča: kúsky [x1, y1, x2, y2] v políčkach a zasiahnuté kryštály
    luc(z, s) {
      const useky = [], kr = new Set(), bolo = new Set(), rada = [[z.zdroj.x - DX[z.zdroj.d], z.zdroj.y - DY[z.zdroj.d], z.zdroj.d]];
      while (rada.length) { let [x, y, d] = rada.shift(); let ox = x, oy = y;
        for (;;) { x += DX[d]; y += DY[d]; const k = x + ',' + y + ',' + d; if (x < 0 || y < 0 || x >= z.w || y >= z.h) { useky.push([ox, oy, x - DX[d] * .5, y - DY[d] * .5]); break; }
          const v = z.pole[y * z.w + x]; if (bolo.has(k)) { useky.push([ox, oy, x, y]); break; } bolo.add(k);
          if (v === 'k') kr.add(y * z.w + x);
          if (v === 's') { useky.push([ox, oy, x - DX[d] * .4, y - DY[d] * .4]); break; }
          if (v === 'z') { useky.push([ox, oy, x, y]); d = ODRAZ[s[y * z.w + x]][d]; ox = x; oy = y; }
          if (v === 'h') { useky.push([ox, oy, x, y]); rada.push([x, y, (d + 1) % 4], [x, y, (d + 3) % 4]); break; } } }
      return { useky, kr };
    },
    nova(r, mala, u) {
      const w = mala ? stlp(u, 4, 4, 5) : stlp(u, 5, 6, 6), h = mala ? stlp(u, 4, 4, 5) : stlp(u, 5, 6, 6), K = mala ? stlp(u, 2, 3, 4) : stlp(u, 4, 5, 6, 7), hranol = !mala && u >= 1 || mala && u >= 3, kryst = mala ? stlp(u, 1, 2) : stlp(u, 2, 3, 3, 4), kam = mala ? stlp(u, 1, 2, 3) : stlp(u, 3, 4, 5, 5), klam = mala ? stlp(u, 0, 1) : stlp(u, 2, 2, 3);
      for (;;) {
        const pole = Array(w * h).fill(''), ries = {}, svetlo = new Set(), d0 = r.c(4), zd = { d: d0, x: d0 === 1 ? 0 : d0 === 3 ? w - 1 : r.c(w), y: d0 === 2 ? 0 : d0 === 0 ? h - 1 : r.c(h) };
        // jedno rameno lúča s n zrkadlami; vráti false, keď sa nezmestilo
        const rameno = (x, y, d, n, prve) => { for (let i = 0; i <= n; i++) { let vol = [], a = x, b = y; for (let j = 0; ; j++) { if (!(prve && !i && !j)) { a += DX[d]; b += DY[d]; } if (a < 0 || b < 0 || a >= w || b >= h || pole[b * w + a]) break; vol.push([a, b]); if (prve && !i && j > 3) break; }
          vol = vol.filter(([a, b], j) => !svetlo.has(b * w + a)); if (!vol.length) return false; const c = r.z(vol); while (x !== c[0] || y !== c[1]) { svetlo.add(y * w + x); x += DX[d]; y += DY[d]; }
          const m = y * w + x; svetlo.add(m); if (i === n) { pole[m] = 'k'; return [x, y, d]; } const o = r.c(2); pole[m] = 'z'; ries[m] = o; d = ODRAZ[o][d]; } };
        let ok;
        if (hranol) { const n1 = 1 + r.c(2), e = rameno(zd.x, zd.y, zd.d, n1, true); if (!e) continue; pole[e[1] * w + e[0]] = 'h'; const zv = K - n1, a = Math.floor(zv / 2); ok = rameno(e[0], e[1], (e[2] + 1) % 4, a) && rameno(e[0], e[1], (e[2] + 3) % 4, zv - a); }
        else ok = rameno(zd.x, zd.y, zd.d, K, true);
        if (!ok) continue;
        const naCeste = r.mix([...svetlo].filter(i => !pole[i])); for (let i = pole.filter(x => x === 'k').length; i < kryst && naCeste.length; i++) pole[naCeste.pop()] = 'k';
        if (pole.filter(x => x === 'k').length < kryst) continue;
        const volne = r.mix(rad(w * h).filter(i => !pole[i] && !svetlo.has(i))); for (let i = 0; i < klam && volne.length; i++) { const m = volne.pop(); pole[m] = 'z'; } for (let i = 0; i < kam && volne.length; i++) pole[volne.pop()] = 's';
        const z = { w, h, zdroj: zd, pole, ries, s0: {} }; if (this.luc(z, { ...Object.fromEntries(rad(w * h).map(i => [i, 0])), ...ries }).kr.size !== pole.filter(x => x === 'k').length) continue;
        const zr = Object.keys(ries), zle = new Set(r.mix(zr).slice(0, Math.max(mala ? 1 + (u > 0) : 3, Math.ceil(zr.length * .6)))); pole.forEach((v, i) => { if (v === 'z') z.s0[i] = i in ries ? ries[i] ^ (zle.has(String(i)) ? 1 : 0) : r.c(2); });
        if (this.hotovo(z, z.s0)) continue; return z;
      }
    },
    start: z => ({ ...z.s0 }), tah: (z, s, t) => t.i in s ? { ...s, [t.i]: s[t.i] ^ 1 } : null,
    hotovo(z, s) { return this.luc(z, s).kr.size === z.pole.filter(x => x === 'k').length; },
    plan(z, s) { const p = []; if (this.hotovo(z, s)) return p; for (const i of Object.keys(z.ries)) if (s[i] !== z.ries[i]) p.push({ i: +i }); return p; },
  };

  /* ---------- 2. Zrkadlenie: doplniť druhú stranu ako odraz ---------- */
  D.zrkadlo = {
    obraz(z, i) { const x = i % z.w, y = Math.floor(i / z.w), X = z.w - 1 - x, Y = z.h - 1 - y, v = [i]; if (z.os !== 'y') v.push(y * z.w + X); if (z.os !== 'x') v.push(Y * z.w + x); if (z.os === 'xy') v.push(Y * z.w + X); return v; },
    nova(r, mala, u) {
      const os = mala ? stlp(u, 'x', 'y', 'y', 'xy') : stlp(u, r.z(['x', 'y']), 'xy'), w = mala ? stlp(u, 4, 4, 6, 4) : 6, h = mala ? stlp(u, 3, 4) : stlp(u, 4, 6), f = mala ? stlp(u, 2, 2, 3) : stlp(u, 3, 3, 4), z = { w, h, os, f, dane: [], ciel: Array(w * h).fill(0) }, hot = new Set();
      const orb = []; for (let i = 0; i < w * h; i++) { if (hot.has(i)) continue; const o = this.obraz(z, i); o.forEach(x => hot.add(x)); orb.push(o); }
      const n = Math.min(orb.length - 1, mala ? stlp(u, 3, 4, 5, 4) : os === 'xy' ? stlp(u, 6, 6, 7, 8) : 8);
      r.mix(orb).slice(0, n).forEach((o, k) => { const c = k < f ? k + 1 : r.o(1, f); o.forEach(i => { z.ciel[i] = c; }); z.dane.push(mala || u < 1 && r() < .5 ? o[0] : r.z(o)); }); return z;
    },
    start: z => z.ciel.map((c, i) => z.dane.includes(i) ? c : 0), tah(z, s, t) { if (z.dane.includes(t.i) || t.c < 0 || t.c > z.f || s[t.i] === t.c) return null; const n = s.slice(); n[t.i] = t.c; return n; },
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
      const w = mala ? stlp(u, 4, 5, 5) : 6, h = mala ? stlp(u, 4, 5, 5) : 6, chcem = mala ? stlp(u, 2, 3, 4, 5) : stlp(u, 5, 6, 8, 9), nl = mala ? stlp(u, 0, 1) : stlp(u, 1, 2, 2, 3), np = mala ? stlp(u, 0, 0, 1) : stlp(u, 1, 2, 3); let naj = null;
      for (let p = 0; p < 900; p++) {
        const v = r.mix(rad(w * h)), pole = Array(w * h).fill(''), ks = Math.round(w * h * (mala ? .16 : .2)); const lampy = v.splice(0, nl), ciel = v.pop(), st = v.pop(); for (let i = 0; i < ks; i++) pole[v.pop()] = 's'; for (let i = 0; i < np; i++) pole[v.pop()] = String(r.c(4));
        const z = { w, h, pole, lampy, ciel, st: [st % w, Math.floor(st / w), 0] }, V = new Map(), s0 = z.st, k = JSON.stringify; V.set(k(s0), 0); const R = [s0], sp = new Map(); let dl = 0;
        for (let i = 0; i < R.length; i++) for (const [, n] of this.dalsie(z, R[i])) { const kn = k(n); (sp.get(kn) || sp.set(kn, []).get(kn)).push(k(R[i])); if (!V.has(kn)) { V.set(kn, V.get(k(R[i])) + 1); R.push(n); if (!dl && this.hotovo(z, n)) dl = V.get(kn); } }
        if (dl < 2) continue; // odvšadiaľ, kam sa dá doplávať, musí viesť cesta do cieľa
        const dobre = new Set(R.filter(s => this.hotovo(z, s)).map(k)), Q = [...dobre]; while (Q.length) for (const x of sp.get(Q.pop()) || []) if (!dobre.has(x)) { dobre.add(x); Q.push(x); }
        if (dobre.size !== V.size) continue; const sk = Math.abs(dl - chcem); if (!naj || sk < naj[0]) naj = [sk, z]; if (!sk) break;
      }
      return naj ? naj[1] : this.nova(r, mala, Math.max(0, u - 1));
    },
    start: z => z.st.slice(), tah(z, s, t) { const n = this.plav(z, s, t.d); return n ? n.s : null; }, hotovo: (z, s) => s[1] * z.w + s[0] === z.ciel && s[2] === (1 << z.lampy.length) - 1,
    plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => this.dalsie(z, x)) || [{ spat: 1 }]; },
  };

  /* ---------- 4. Farebné vody: prelievať, kým je v každej mušli jedna farba ---------- */
  D.vody = {
    nova(r, mala, u) {
      const f = mala ? stlp(u, 2, 3, 3, 4) : stlp(u, 4, 5, 6), cap = mala ? 3 : 4, pr = mala && u < 1 ? 1 : 2;
      for (;;) { const v = r.mix(rad(f * cap).map(i => 1 + Math.floor(i / cap))), n = rad(f).map(i => v.slice(i * cap, i * cap + cap)); if (n.some(x => x.every(c => c === x[0]))) continue; for (let i = 0; i < pr; i++) n.push([]);
        const z = { cap, f, n }, p = this.plan(z, n); if (p[0] && !p[0].spat && p.length >= (mala ? 2 : f * 2)) return z; }
    },
    start: z => z.n.map(x => x.slice()),
    kolko(z, s, a, b) { const A = s[a], B = s[b]; if (a === b || !A || !B || !A.length || B.length >= z.cap) return 0; const c = A[A.length - 1]; if (B.length && B[B.length - 1] !== c) return 0; let n = 0; while (n < A.length && A[A.length - 1 - n] === c && B.length + n < z.cap) n++; return n; },
    tah(z, s, t) { const n = this.kolko(z, s, t.a, t.b); if (!n) return null; const v = s.map(x => x.slice()); for (let i = 0; i < n; i++) v[t.b].push(v[t.a].pop()); return v; },
    hotovo: (z, s) => s.every(x => !x.length || x.length === z.cap && x.every(c => c === x[0])),
    plan(z, s) { // hľadanie do hĺbky s pamäťou; najprv ťahy, ktoré spájajú farby
      const bolo = new Set(), p = []; let krok = 0;
      const ide = s => { if (this.hotovo(z, s)) return true; if (++krok > 30000) return false; const k = s.map(x => x.join('')).sort().join('|'); if (bolo.has(k)) return false; bolo.add(k); const T = []; let prazdna = false;
        for (let b = 0; b < s.length; b++) { if (!s[b].length) { if (prazdna) continue; prazdna = true; } for (let a = 0; a < s.length; a++) { const n = this.kolko(z, s, a, b), A = s[a]; if (!n) continue; const cela = A.every(c => c === A[0]); if (!s[b].length && cela || cela && A.length === z.cap) continue; let v = 0; while (v < A.length && A[A.length - 1 - v] === A[A.length - 1]) v++; T.push([(s[b].length ? 10 : 0) + (n === v ? 3 : -5) + (n === A.length ? 4 : 0), a, b]); } }
        T.sort((x, y) => y[0] - x[0]); for (const [, a, b] of T) { p.push({ a, b }); if (ide(this.tah(z, s, { a, b }))) return true; p.pop(); } return false; };
      return ide(s) ? p : [{ spat: 1 }];
    },
  };

  /* ---------- 5. Ozvena: vráti sa kruh, na ktorom niekto sedí ---------- */
  D.ozvena = {
    nova(r, mala, u) { const w = mala ? stlp(u, 4, 5) : 6, h = mala ? stlp(u, 4, 4, 5) : stlp(u, 5, 6), n = mala ? stlp(u, 1, 2, 2, 3) : stlp(u, 2, 3, 3, 4); let v; do v = r.mix(rad(w * h)).slice(0, n); while (v.some((a, i) => v.some((b, j) => j < i && Math.hypot(a % w - b % w, Math.floor(a / w) - Math.floor(b / w)) < 1.9))); return { w, h, kde: v }; },
    start: () => ({ v: [], n: [] }), // v = zavolania [políčko, koho kruh ukazuje], n = nájdení
    vzd: (z, a, b) => Math.hypot(a % z.w - b % z.w, Math.floor(a / z.w) - Math.floor(b / z.w)),
    tah(z, s, t) { const k = z.kde.indexOf(t.i); if (t.i < 0 || t.i >= z.w * z.h) return null; if (k >= 0) return s.n.includes(k) ? null : { v: s.v.filter(x => x[1] !== k), n: [...s.n, k] }; if (s.v.some(x => x[0] === t.i)) return null; let naj = -1; z.kde.forEach((x, j) => { if (!s.n.includes(j) && (naj < 0 || this.vzd(z, x, t.i) < this.vzd(z, z.kde[naj], t.i))) naj = j; }); return naj < 0 ? null : { v: [...s.v, [t.i, naj]].slice(-8), n: s.n }; },
    // políčka, kde podľa počutých kruhov ešte niekto môže byť
    mozne(z, s) { return rad(z.w * z.h).filter(i => !s.v.some(x => x[0] === i) && !s.n.some(k => z.kde[k] === i) && s.v.some(([a, k]) => Math.abs(this.vzd(z, a, i) - this.vzd(z, a, z.kde[k])) < .01)); },
    hotovo: (z, s) => s.n.length === z.kde.length, plan: (z, s) => z.kde.map((i, k) => s.n.includes(k) ? null : { i }).filter(Boolean),
  };

  /* ---------- 6. Spievajúce huby: ťuknutie prepne hubu aj jej susedov ---------- */
  D.huby = {
    sus(z, i) { const x = i % z.w, y = Math.floor(i / z.w), v = [i]; for (let d = 0; d < 4; d++) { const a = x + DX[d], b = y + DY[d]; if (a >= 0 && b >= 0 && a < z.w && b < z.h) v.push(b * z.w + a); } return v; },
    nova(r, mala, u) { const [w, h] = mala ? stlp(u, [3, 2], [3, 3], [3, 3]) : stlp(u, [3, 3], [4, 4], [4, 4], [5, 4]), n = mala ? stlp(u, 1, 2, 3) : stlp(u, 4, 4, 6, 7), z = { w, h }; for (;;) { z.s0 = Array(w * h).fill(1); for (const i of r.mix(rad(w * h)).slice(0, n)) for (const j of this.sus(z, i)) z.s0[j] ^= 1; const p = this.plan(z, z.s0).length; if (p >= Math.max(1, n - 1)) return z; } },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.i >= 0 && t.i < s.length)) return null; const n = s.slice(); for (const j of this.sus(z, t.i)) n[j] ^= 1; return n; }, hotovo: (z, s) => s.every(Boolean),
    plan(z, s) { // sústava rovníc párne/nepárne, z riešení to s najmenej ťuknutiami
      const n = s.length, M = rad(n).map(i => { let b = s[i] ? 0 : 1 << n; for (const j of this.sus(z, i)) b |= 1 << j; return b; }), piv = []; let rr = 0;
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
    dalsie(z, s) { const v = []; for (const d of z.slnka) if (d !== s[0] && this.tien(z, d).has(s[1])) v.push([{ s: d }, [d, s[1]]]); for (const i of this.dosah(z, s[0], s[1])) v.push([{ i }, [s[0], i]]); return v; },
    nova(r, mala, u) {
      const [w, h] = mala ? stlp(u, [4, 4], [5, 4], [5, 5]) : stlp(u, [5, 5], [6, 6]), slnka = mala && u < 1 ? r.z([[1, 3], [0, 2]]) : mala && u < 2 ? r.mix([0, 1, 2, 3]).slice(0, 3).sort() : [0, 1, 2, 3], chcem = mala ? stlp(u, 1, 2, 3) : stlp(u, 3, 4, 5, 6), n = mala ? stlp(u, 4, 5, 6) : stlp(u, 7, 9, 9, 10); let naj = null;
      for (let p = 0; p < 500; p++) {
        const v = r.mix(rad(w * h)), jamy = v.splice(0, 2); if (Math.abs(jamy[0] % w - jamy[1] % w) + Math.abs(Math.floor(jamy[0] / w) - Math.floor(jamy[1] / w)) < (mala ? 3 : 5)) continue;
        const z = { w, h, jamy, slnka, stlpy: v.slice(0, n).map(i => [i, r.o(1, 3)]), s0: [r.z(slnka), jamy[0]] }, pl = this.plan(z, z.s0); if (!pl.length || pl[0].spat) continue;
        const zmien = pl.filter(t => 's' in t).length, sk = Math.abs(zmien - chcem); if (!naj || sk < naj[0]) naj = [sk, z]; if (!sk) break;
      }
      return naj ? naj[1] : this.nova(r, mala, u);
    },
    start: z => z.s0.slice(), tah(z, s, t) { if ('s' in t) return z.slnka.includes(t.s) && t.s !== s[0] && this.tien(z, t.s).has(s[1]) ? [t.s, s[1]] : null; return this.cesta(z, s[0], s[1], t.i) ? [s[0], t.i] : null; },
    hotovo: (z, s) => s[1] === z.jamy[1], plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => this.dalsie(z, x), 999, x => x[0] * 100 + x[1]) || [{ spat: 1 }]; },
  };

  /* ---------- 8. Tieňové divadlo: vyplniť siluetu dielikmi ---------- */
  // # tieň, o oko (tiež tieň); malé do 14 políčok, veľké nad 17
  const SILUETY = {
    macka: ['#.#..', '#o#..', '###.#', '.####', '.#.#.'], ryba: ['.##.#', '#o###', '.##.#'], domcek: ['.#.', '###', '###', '#.#'], lod: ['..#..', '..##.', '#####', '.###.'], kacka: ['##...', 'o#..#', '.####', '.###.'], huba: ['.###.', '#####', '..#..', '..#..'], zajac: ['#.#', '#.#', '#o#', '###'],
    slon: ['.####.', '#o####', '######', '#.####', '#.#..#'], hrad: ['#.#.#', '#####', '#.#.#', '#####', '##.##'], korytnacka: ['..###..', '.#####.', '#######', 'o#.#.#.', '#......'].slice(0, 4), raketa: ['..#..', '.###.', '.#o#.', '.###.', '#####', '#.#.#'], dino: ['.##...', 'o##...', '.##..#', '.#####', '.####.', '.#..#.'], velryba: ['....#.#', '.....#.', '.#####.', 'o######', '.####..'], sova: ['#...#', '#####', '#o#o#', '#####', '.###.', '.#.#.'],
  };
  const silueta = n => { const R = SILUETY[n], m = []; let w = 0; R.forEach((q, y) => { w = Math.max(w, q.length); [...q].forEach((c, x) => { if (c !== '.') m.push([x, y, c === 'o' ? 1 : 0]); }); }); return { w, h: R.length, m }; };
  D.divadlo = {
    SILUETY, silueta,
    nova(r, mala, u) {
      const M = Object.keys(SILUETY).filter(n => { const k = silueta(n).m.length; return mala ? k <= stlp(u, 12, 14, 20) && (u < 2 || k > 11) : u < 1 ? k > 13 && k < 22 : k > 17; });
      for (;;) { const meno = r.z(M), S = silueta(meno), vol = new Set(S.m.map(([x, y]) => x + ',' + y)), dieliky = [], naj = mala ? 4 : 5; let ok = true;
        while (vol.size) { // dielik rastie od políčka s najmenej susedmi, aby neostali samoty
          const sus = k => { const [x, y] = k.split(',').map(Number); return rad(4).map(d => (x + DX[d]) + ',' + (y + DY[d])).filter(q => vol.has(q)); }, zac = r.mix([...vol]).sort((a, b) => sus(a).length - sus(b).length)[0], d = [zac], n = r.o(mala ? 3 : 3, naj); vol.delete(zac);
          while (d.length < n) { const v = [...new Set(d.flatMap(sus))]; if (!v.length) break; v.sort((a, b) => sus(a).length - sus(b).length); const q = r() < .6 ? v[0] : r.z(v); d.push(q); vol.delete(q); } if (d.length < 2) { ok = false; break; } dieliky.push(d.map(k => k.split(',').map(Number))); }
        if (!ok || dieliky.length < (mala ? stlp(u, 3, 3, 4) : stlp(u, 4, 5, 5)) || dieliky.length > (mala ? 4 : 7)) continue;
        const d = r.mix(dieliky).map(p => { const x0 = Math.min(...p.map(q => q[0])), y0 = Math.min(...p.map(q => q[1])); return { b: p.map(([x, y]) => [x - x0, y - y0]), r: [x0, y0] }; });
        return { meno, w: S.w, h: S.h, m: S.m, d: d.map(x => x.b), ries: d.map(x => x.r) }; }
    },
    start: z => z.d.map(() => null),
    pasuje(z, s, k, x, y) { const M = new Set(z.m.map(q => q[0] + ',' + q[1])); s.forEach((p, j) => { if (p && j !== k) for (const [a, b] of z.d[j]) M.delete((a + p[0]) + ',' + (b + p[1])); }); return z.d[k].every(([a, b]) => M.has((a + x) + ',' + (b + y))); },
    tah(z, s, t) { if (!z.d[t.k]) return null; const n = s.slice(); if (t.x == null) { if (!s[t.k]) return null; n[t.k] = null; return n; } if (!this.pasuje(z, s, t.k, t.x, t.y)) return null; n[t.k] = [t.x, t.y]; return n; },
    hotovo: (z, s) => s.every(Boolean),
    dopln(z, s) { // doplní chýbajúce dieliky: vždy zapĺňa prvé prázdne políčko
      const vol = new Set(z.m.map(q => q[0] + ',' + q[1])); s.forEach((p, j) => { if (p) for (const [a, b] of z.d[j]) vol.delete((a + p[0]) + ',' + (b + p[1])); }); const p = [], poc = s.map(Boolean);
      const ide = () => { const q = z.m.find(q => vol.has(q[0] + ',' + q[1])); if (!q) return true; for (let k = 0; k < z.d.length; k++) if (!poc[k]) for (const [a, b] of z.d[k]) { const x = q[0] - a, y = q[1] - b, C = z.d[k].map(([c, e]) => (c + x) + ',' + (e + y)); if (!C.every(c => vol.has(c))) continue; C.forEach(c => vol.delete(c)); poc[k] = true; p.push({ k, x, y }); if (ide()) return true; p.pop(); poc[k] = false; C.forEach(c => vol.add(c)); } return false; };
      return ide() ? p : null; },
    plan(z, s) { const pr = []; let q = s.slice(); for (;;) { const d = this.dopln(z, q); if (d) return [...pr, ...d]; const k = q.map((p, i) => p && (p[0] !== z.ries[i][0] || p[1] !== z.ries[i][1]) ? i : -1).filter(i => i >= 0).pop(); if (k === undefined) return [{ spat: 1 }]; pr.push({ k, x: null }); q[k] = null; } },
  };

  /* ---------- 9. Súhvezdie: jedným ťahom ---------- */
  // body v rámčeku 0 až 100, čiary; každé sa dá nakresliť jedným ťahom
  const SUHVEZDIA = {
    drak: [[[50, 6], [82, 40], [50, 72], [18, 40], [50, 94]], '01 12 23 30 02 24', 0], ryba: [[[8, 50], [40, 24], [40, 76], [66, 50], [94, 26], [94, 74]], '01 13 34 45 53 32 20', 0], domcek: [[[20, 92], [20, 46], [50, 12], [80, 46], [80, 92]], '01 12 23 34 40 13', 0], lodka: [[[12, 66], [88, 66], [70, 90], [30, 90], [50, 10], [78, 54]], '01 12 23 30 04 45', 0], macka: [[[20, 14], [34, 34], [66, 34], [80, 14], [84, 62], [50, 90], [16, 62]], '01 12 23 34 45 56 60', 0], motyl: [[[50, 50], [12, 14], [12, 60], [88, 14], [88, 60], [30, 90], [70, 90]], '01 12 20 03 34 40 05 56 60', 0],
    koruna: [[[10, 26], [26, 60], [50, 14], [74, 60], [90, 26], [82, 90], [18, 90]], '01 12 23 34 45 56 60 13', 1], raketa: [[[50, 4], [70, 34], [70, 70], [30, 70], [30, 34], [92, 92], [8, 92]], '01 12 23 34 40 14 25 53 36 62', 1], sova: [[[24, 10], [50, 26], [76, 10], [86, 52], [50, 92], [14, 52], [50, 56]], '01 12 23 34 45 50 16 64 53', 1], medved: [[[10, 40], [30, 24], [62, 26], [82, 14], [94, 34], [72, 48], [70, 88], [50, 60], [28, 88]], '01 12 23 34 45 52 56 67 75 78 80', 1], labut: [[[50, 4], [50, 34], [8, 26], [92, 26], [50, 62], [34, 92], [66, 92]], '01 12 24 43 31 14 45 56 64', 1], hviezda: [[[50, 4], [79, 94], [4, 38], [96, 38], [21, 94]], '01 12 23 34 40', 1], kvet: [[[50, 46], [24, 24], [50, 6], [76, 24], [90, 56], [66, 72], [34, 72], [10, 56], [50, 96]], '01 12 20 03 34 40 05 56 60 07 71 58 86', 1],
  };
  D.suhvezdie = {
    SUHVEZDIA, hrany: z => z.e,
    nova(r, mala, u) {
      const M = Object.keys(SUHVEZDIA).filter(n => SUHVEZDIA[n][2] === (mala ? (u > 1 ? 1 : 0) : u < 1 ? r.c(2) : 1));
      for (;;) { const meno = r.z(M), [b, e] = SUHVEZDIA[meno], zr = r() < .5, z = { meno, b: b.map(([x, y]) => [zr ? 100 - x : x, y]), zr, e: e.split(' ').map(x => [+x[0], +x[1], 1]) };
        // ťažšie: niektoré čiary treba prejsť dvakrát
        if (!mala && u >= 2) for (const i of r.mix(rad(z.e.length)).slice(0, u - 1)) z.e[i][2] = 2; if (this.plan(z, [])[0].spat) { continue; } return z; }
    },
    start: () => [], pouzite(z, s) { const v = z.e.map(() => 0); for (let i = 1; i < s.length; i++) v[z.e.findIndex(([a, b]) => a === s[i - 1] && b === s[i] || b === s[i - 1] && a === s[i])]++; return v; },
    tah(z, s, t) { if (!z.b[t.n]) return null; if (!s.length) return [t.n]; if (s.length === 1 && !z.e.some(([a, b]) => a === s[0] && b === t.n || b === s[0] && a === t.n)) return t.n === s[0] ? null : [t.n]; const p = s[s.length - 1], i = z.e.findIndex(([a, b]) => a === p && b === t.n || b === p && a === t.n); if (i < 0 || this.pouzite(z, s)[i] >= z.e[i][2]) return null; return [...s, t.n]; },
    hotovo(z, s) { return s.length > 1 && this.pouzite(z, s).every((n, i) => n === z.e[i][2]); },
    dokresli(z, s) { const v = z.e.map((e, i) => e[2] - (s.length > 1 ? this.pouzite(z, s)[i] : 0)), p = []; const st = z.b.map((_, n) => z.e.reduce((q, e, i) => q + (e[0] === n || e[1] === n ? v[i] : 0), 0)), ide = n => { if (v.every(x => !x)) return true; for (let i = 0; i < z.e.length; i++) if (v[i] && (z.e[i][0] === n || z.e[i][1] === n)) { const m = z.e[i][0] === n ? z.e[i][1] : z.e[i][0]; v[i]--; p.push({ n: m }); if (ide(m)) return true; p.pop(); v[i]++; } return false; };
      const nep = rad(z.b.length).filter(n => st[n] % 2); if (nep.length > 2) return null; if (!s.length) { const n = nep.length ? nep[0] : 0; return ide(n) ? [{ n }, ...p] : null; } const n = s[s.length - 1]; if (nep.length && !nep.includes(n)) return null; return ide(n) ? p : null; },
    plan(z, s) { return this.dokresli(z, s) || [{ spat: 1 }]; },
  };

  /* ---------- 10. Kruhy oblohy: prstence sa otáčajú, neskôr aj so susedmi ---------- */
  D.kruhy = {
    nova(r, mala, u) {
      const n = mala ? stlp(u, 2, 3, 3) : stlp(u, 3, 4, 4, 5), k = mala ? 6 : 8, spoj = rad(n).map(i => mala ? u < 3 || i === n - 1 ? [] : [[i + 1, 1]] : u < 1 ? i < n - 1 ? [[i + 1, 1]] : [] : [...(i < n - 1 ? [[i + 1, 1]] : []), ...(i ? [[i - 1, u < 2 ? 1 : -1]] : [])]), z = { n, k, spoj, obr: r.c(4) };
      for (;;) { let s = Array(n).fill(0); for (let i = 0; i < n; i++) { const m = r.o(1, k - 1); for (let j = 0; j < m; j++) s = this.tah(z, s, { i, d: 1 }); } if (s.filter(Boolean).length < n - (n > 2 ? 1 : 0)) continue; z.s0 = s; return z; }
    },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.i in s)) return null; const n = s.slice(), o = (i, d) => { n[i] = ((n[i] + d) % z.k + z.k) % z.k; }; o(t.i, t.d); for (const [j, q] of z.spoj[t.i]) o(j, q * t.d); return n; }, hotovo: (z, s) => s.every(x => !x),
    plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => rad(z.n).flatMap(i => [1, -1].map(d => [{ i, d }, this.tah(z, x, { i, d })])), 60000, x => x.join('')) || [{ spat: 1 }]; },
  };

  /* ---------- 11. Ozubené kolesá: preniesť pohyb od pohonu k mlynu ---------- */
  const POL = [22, 32, 44]; // polomery troch veľkostí, pole 320 × 300
  D.kolesa = {
    POL,
    nova(r, mala, u) {
      const chyba = mala ? stlp(u, 1, 2, 3, 3) : stlp(u, 3, 4, 5, 5), klK = mala ? stlp(u, 1, 1, 2) : stlp(u, 2, 2, 2, 3), klCap = mala ? 0 : stlp(u, 1, 2, 3); const W = 320, H = 300;
      for (let p = 0; ; p++) {
        const v = [r.c(3), ...rad(chyba).map(() => r.c(3)), r.o(1, 2)], b = [[r.o(46, 90), r.z([r.o(46, 90), r.o(210, 254)])]]; let ok = true;
        for (let i = 1; i < v.length && ok; i++) { ok = false; for (let q = 0; q < 24; q++) { const a = r() * Math.PI * 2, d = POL[v[i]] + POL[v[i - 1]], x = b[i - 1][0] + Math.cos(a) * d, y = b[i - 1][1] + Math.sin(a) * d, R = POL[v[i]] + 3; if (x < R || y < R || x > W - R || y > H - R || b.some((c, j) => j < i - 1 && Math.hypot(c[0] - x, c[1] - y) < POL[v[j]] + POL[v[i]] + 7)) continue; b.push([x, y]); ok = true; break; } }
        if (!ok || Math.hypot(b[0][0] - b[b.length - 1][0], b[0][1] - b[b.length - 1][1]) < 110) continue;
        const capy = b.slice(1, -1).map((c, i) => [c[0], c[1], v[i + 1]]); for (let q = 0, n = 0; q < 60 && n < klCap; q++) { const x = r.o(24, W - 24), y = r.o(24, H - 24); if ([b[0], b[b.length - 1]].some((c, j) => Math.hypot(c[0] - x, c[1] - y) < POL[j ? v[v.length - 1] : v[0]] + 25) || capy.some(c => Math.hypot(c[0] - x, c[1] - y) < 46)) continue; capy.push([x, y, -1]); n++; }
        const c = r.mix(capy).map(c => [Math.round(c[0] * 10) / 10, Math.round(c[1] * 10) / 10, c[2]]), z = { W, H, m: [...b[0], v[0]], c: [...b[b.length - 1], v[v.length - 1]], capy: c, k: r.mix([...v.slice(1, -1), ...rad(klK).map(() => r.c(3))]) }; if (z.k.length > 8) continue;
        if (this.toci(z, this.start(z)).ciel) continue; let s = this.start(z), dob = true; for (const t of this.plan(z, s)) { s = t.spat ? null : this.tah(z, s, t); if (!s) { dob = false; break; } } if (dob && this.hotovo(z, s)) return z;
      }
    },
    start: z => z.k.map(() => null), // koleso → čap
    vsetky: (z, s) => [[...z.m, 'm'], [...z.c, 'c'], ...s.map((p, k) => p == null ? null : [z.capy[p][0], z.capy[p][1], z.k[k], k]).filter(Boolean)],
    toci(z, s) { const V = this.vsetky(z, s), sm = { 0: 1 }, Q = [0]; let zadrhel = false; while (Q.length) { const a = Q.shift(); V.forEach((b, j) => { if (j === a || Math.abs(Math.hypot(b[0] - V[a][0], b[1] - V[a][1]) - POL[b[2]] - POL[V[a][2]]) > 1.5) return; if (!(j in sm)) { sm[j] = -sm[a]; Q.push(j); } else if (sm[j] === sm[a]) zadrhel = true; }); } return { ciel: 1 in sm && !zadrhel, zadrhel, smer: Object.fromEntries(Object.entries(sm).map(([j, d]) => [V[j][3], d * POL[z.m[2]] / POL[V[j][2]]])) }; },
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
    nova(r, mala, u) {
      const n = mala ? stlp(u, 4, 5, 5) : stlp(u, 5, 6, 6), pocet = mala ? stlp(u, 3, 5, 6, 7) : stlp(u, 7, 8, 9, 10), [od, po] = mala ? stlp(u, [2, 3], [3, 5], [4, 7], [6, 9]) : stlp(u, [6, 9], [8, 13], [11, 17], [13, 22]); let naj = null;
      for (let p = 0; p < 24; p++) {
        const rv = Math.floor((n - 1) / 2), tr = [[0, rv, 2]], s = [0], g = Array(n * n).fill(0); g[rv * n] = g[rv * n + 1] = 1;
        for (let q = 0; q < 80 && tr.length < pocet; q++) { const v = r() < .6 ? 1 : 0, l = r() < .7 || n < 5 ? 2 : 3, pp = r.c(n), x = r.c(n - l + 1); if (!v && pp === rv) continue; const c = rad(l).map(i => v ? (x + i) * n + pp : pp * n + x + i); if (c.some(i => g[i])) continue; c.forEach(i => { g[i] = 1; }); tr.push([v, pp, l]); s.push(x); }
        if (tr.length < Math.min(pocet, 4) && pocet > 3) continue; const z = { n, tr, s0: s }, R = this.vsetky(z, s, 1400), d = this.vzdial(z, R); let max = -1; for (const x of d) if (x > max) max = x; if (max < 1) continue;
        const chcem = Math.min(max, r.o(od, po)), kand = []; d.forEach((x, i) => { if (x === chcem) kand.push(i); }); const z2 = { ...z, s0: R.s[r.z(kand)].slice() }, sk = Math.max(0, od - chcem); if (!naj || sk < naj[0]) naj = [sk, z2]; if (!sk) break;
      }
      return naj ? naj[1] : this.nova(r, mala, u);
    },
    start: z => z.s0.slice(), tah(z, s, t) { if (!(t.k in s) || t.x === s[t.k]) return null; const [a, b] = this.rozsah(z, s, t.k); if (t.x < a || t.x > b) return null; const n = s.slice(); n[t.k] = t.x; return n; }, hotovo: (z, s) => s[0] === z.n - 2,
    plan(z, s) { return hladaj(s, x => this.hotovo(z, x), x => this.dalsie(z, x), 60000, x => x.join('')) || [{ spat: 1 }]; },
  };

  /* ---------- ostrovy: zastávky h1, h2, h3, finále f a výzva v (nepovinná, za poklad) ---------- */
  const OSTROVY = [['luc', 'zrkadlo'], ['prudy', 'vody'], ['ozvena', 'huby'], ['tiene', 'divadlo'], ['suhvezdie', 'kruhy'], ['kolesa', 'vozik']];
  const ZAST = { h1: [0, 0], h2: [1, 0], h3: [0, 1], f: [1, 1], v: [0, 2] };
  // hádanka zastávky: o = ostrov 0 až 5, h = h1 h2 h3 f v
  function hadanka(dieta, kolo, o, h, mala) {
    const [ab, u] = ZAST[h], druh = OSTROVY[o][h === 'v' && (kolo + o) % 2 ? 1 : ab], uu = Math.min(4, u + Math.min(2, kolo)), r = nahoda([dieta, kolo, o, h, mala ? 'm' : 'v'].join('/')), z = D[druh].nova(r, mala, mala ? Math.min(3, uu) : uu);
    return { druh, z, s: D[druh].start(z) };
  }
  return { D, OSTROVY, ZAST, hadanka, nahoda, SMER: [DX, DY] };
})();
if (typeof module === 'object' && module.exports) module.exports = MajakLogika;

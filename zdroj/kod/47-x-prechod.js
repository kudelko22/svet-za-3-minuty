/* Svetom X, časť Prechod na X a zvuky X. Patrí jej tento súbor, 79i-x-prechod.css, zdroj/uvod-x.html a 79k-x-uvod.css.
   XPrechod   premena zo Svetom na Svetom X (asi 13 s): pierko v tme → let nad Dedinkou → X z hviezd → obraz sa rozlomí na svety → pristátie, logo, mená
              Celý obraz je čistá funkcia času kresli(t) na jednom plátne; kresby appky sa pred začiatkom raz prekreslia do obrázkov (priprav), koniec (logo, mená,
              tlačidlo) je obyčajné HTML s animáciami na tej istej osi. Preskočiť = kresli(KON). Na skúšku: XPrechod.hraj(), potom XPrechod.stoj(ms).
              Spustí sa po zadaní kódu v paneli rodiča, inak na najbližšom pokojnom Domove (SvetomX.prechodCaka), a znova z panela rodiča.
   XHudba     hudba k prechodu, skladá sa naživo z tónov (žiadna nahrávka)
   XZvuk      zvuky X: ťuknutia, prechody, okná, odomknutie a úvod. Len kým rodina má X; hry, hlas čítania a zvuky Múdrej sa nemenia. */
const xpM = { // drobná matematika: podiel času a zjemnenia
  k: (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, l: (a, b, p) => a + (b - a) * p,
  io: p => p * p * (3 - 2 * p), i: p => p * p * p, o: p => 1 - Math.pow(1 - p, 3), pr: p => { const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
  nah: s => () => (s = (s * 16807) % 2147483647) / 2147483647,
};
const XPrechod = {
  KON: 13000, el: null, bezi: false, koniec: false, o: null, anim: [], raf: 0, t: 0,
  // Dedinka na jeden let: vec, x, y (krajina 1400 × 640), veľkosť. Skutočné kresby z obchodu Dedinky.
  DED: [['x-hvezdaren', 578, 318, .6], ['mlyn', 838, 316, .6], ['x-hrad', 716, 322, .9], ['chalupka', 612, 384, .74], ['hrib', 800, 390, .78], ['x-mlyn', 505, 400, .74], ['x-zahrada', 925, 408, .72], ['x-strom-dom', 700, 432, .84], ['x-lampa', 640, 446, .7], ['lampa', 764, 448, .7],
    ['x-kolotoc', 572, 494, .95], ['x-cajnik', 838, 498, .95], ['zamocek', 430, 506, .95], ['stodola', 985, 520, .95], ['lampa', 662, 548, .9], ['domov', 590, 608, 1.15], ['sklenik', 812, 612, 1.1], ['x-lampa', 712, 622, .95]],
  pohyb() { try { return !matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return true; } },

  // ---------- príprava kresieb ----------
  styl(tma) { // farby nočnej Dedinky do samostatného obrázka (premenné stránky doň nevidia); tma = zhasnuté okná a lampy
    let c = ''; for (const s of document.styleSheets) try { for (const r of s.cssRules) if (r.selectorText && r.selectorText.includes(':root') && !/x-ocel|svetomx/.test(r.selectorText)) c += r.cssText; } catch (e) { /* cudzí štýl */ }
    return `<style><![CDATA[${c}.dv-noc{display:inline}.dv-den{display:none}${tma ? ':root{--dv-okno:#2E2C66!important;--dv-svetlo:#39366F!important}.dv-noc{display:none!important}' : ''}]]></style>`;
  },
  async obr(vn, box, w, h, st = '', g = 'stroke-linejoin="round" stroke-linecap="round" stroke="var(--ink,#2A2356)" stroke-width="2.2"') { // vnútro SVG → plátno w × h
    const b = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" data-rezim="mesacny" viewBox="${box}" width="${w}" height="${h}">`;
    const skus = async t => { const u = URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' })), im = new Image(); im.src = u; try { await im.decode(); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); return c; } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); } };
    try { return await skus(b + st + `<g ${g}>${vn}</g></svg>`); }
    catch (e) { const d = document.createElement('div'); d.innerHTML = `<svg>${vn}</svg>`; return skus(b + st + `<g ${g}>${new XMLSerializer().serializeToString(d.firstChild).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`); }
  },
  // viac kresieb do jedného obrázka: { meno: [vnútro, x, y, š, v, bodov na jednotku] }; stred kresby ostáva v jej bode 0 0
  async harok(veci, st, sirka = 1800) {
    const m = {}; let x = 0, y = 0, r = 0, vn = '';
    for (const [n, [v, bx, by, w, h, k]] of Object.entries(veci)) {
      const W = Math.ceil(w * k), H = Math.ceil(h * k); if (x + W > sirka) { x = 0; y += r + 4; r = 0; }
      m[n] = [x, y, W, H, bx, by, k]; vn += `<svg x="${x}" y="${y}" width="${W}" height="${H}" viewBox="${bx} ${by} ${w} ${h}">${v}</svg>`; x += W + 4; r = Math.max(r, H);
    }
    return { m, c: await this.obr(vn, `0 0 ${sirka} ${y + r}`, sirka, y + r, st) };
  },
  stmav(c, f) { const g = c.getContext('2d'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = f; g.fillRect(0, 0, c.width, c.height); return c; },
  kopia(c) { const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); return d; },
  ziara(stop) { const c = document.createElement('canvas'), g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); c.width = c.height = 128; stop.forEach(([a, f]) => r.addColorStop(a, f)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; },
  sova(vzhlad, v, o) { XSova.skuska = vzhlad; try { return mudra(v, o).replace(/^<svg[^>]*>|<\/svg>$/g, ''); } finally { XSova.skuska = undefined; } },
  async priprav() {
    const q = this.q, u = Math.min(this.W, this.H * .62), O = this.o = {}, stN = this.styl(0), stT = this.styl(1), R = dedinkaKresby.RAMCEK, NOVA = { perie: 'hviezdne', klobuk: 'koruna' }, BO = 'stroke-linejoin="round" stroke-linecap="round"'; // BO: krajina a obloha majú obrysy vlastné
    const kd = Math.min(3.2, this.kD() * 1.6 * q), dom = {}; for (const [n] of this.DED) if (!dom[n]) { const [x, y, w, h] = R[n]; dom[n] = [dedinkaVec(n, { x: 0, y: 0, s: 1, tien: false }), x - 14, y - 14, w + 28, h + 26, Math.min(kd, 330 / h)]; }
    dom['x-vzducholod'] = [dedinkaVec('x-vzducholod', { x: 0, y: 0, s: 1, tien: false }), ...(([x, y, w, h]) => [x - 6, y - 8, w + 12, h + 16])(R['x-vzducholod']), Math.min(kd, 2)];
    dom.smrek = [`<g stroke="none">${DedScena.smrek(0, 0, 60, dsNah(5))}</g>`, -60, -190, 120, 200, 1.8]; dom.strom = [`<g stroke="none">${DedScena.strom(0, 0, 60, 'dub', dsNah(9))}</g>`, -90, -170, 180, 180, 1.8];
    dom.majak = [XKresby.majak().replace(/<path d="M80 26L[^>]*>/g, ''), 58, -4, 72, 106, 3]; dom.kniha = [XKresby.temy(), 26, 6, 108, 92, Math.min(5, u * q * .8 / 108)];
    const ks = Math.min(1.7, u * .52 / 210 * q + .1), sovy = {}, b = [-52, -50, 304, 282, ks];
    DZ_KRIDLA.slice(0, 8).forEach((a, i) => { sovy['l' + i] = [this.sova(null, 'ahoj', { krid: a }), ...b]; sovy['n' + i] = [this.sova(NOVA, 'radost', { krid: a }), ...b]; });
    for (const [n, z, v] of [['hlada', null, 'premysla'], ['zvedava', null, 'zvedava'], ['radost', null, 'radost'], ['nova', NOVA, 'ahoj'], ['oslava', NOVA, 'oslava']]) sovy[n] = [this.sova(z, v, {}), ...b];
    const kr = Math.min(1.9, this.kD() * 1.15 * q), uv = document.createElement('div'); uv.innerHTML = Uvod.html;
    const kus = s => { const e = uv.querySelector(s); return e ? e.innerHTML : ''; }, znak = SvetomX.znak(), wz = Math.round(Math.max(this.W * 1.18, this.H * .96) * q), tem = [T[0], T[9], T[23]].map(t => svg(t).replace('<svg ', '<svg width="320" height="180" '));
    const s4 = Math.round(Math.min(900, u * 1.02 * q)), sch = Math.round(s4 * .82);
    // každá úloha zvlášť: keď sa jedna nepodarí, premena beží bez nej
    const L = [['kraj', () => this.obr(DedScena.krajina([]), '0 150 1400 500', Math.round(1400 * kr), Math.round(500 * kr), stN, BO)],
      ['nebo', () => this.obr(DedScena.nebo().replace(/^[\s\S]*?<svg[^>]*>|<\/svg><\/div>\s*$/g, ''), '0 90 1000 210', 1400, 294, stN, BO)],
      ['dom', () => this.harok(dom, stN)], ['tma', async () => { const h = await this.harok(dom, stT); this.stmav(h.c, 'rgba(13,14,46,.62)'); return h; }], ['sovy', () => this.harok(sovy, '')],
      ['p1', () => this.obr(kus('.ux-p1 svg') || xPierko(0, '#A48BFF', '#7A5AF8', '#E6DEFF'), kus('.ux-p1 svg') ? '0 0 120 520' : '0 0 64 64', 300, 1300, '', '')], ['p2', () => this.obr(kus('.ux-p2 svg') || xPierko(0, '#FFD766', '#F0A81E', '#FFF6D2'), kus('.ux-p2 svg') ? '0 0 120 520' : '0 0 64 64', 300, 1300, '', '')],
      ['zem', () => this.obr(kus('.ux-zem svg'), '0 0 400 130', Math.min(2200, wz), Math.round(Math.min(2200, wz) * 130 / 400), '', '')],
      ['pierko', () => this.obr(xPierko(0, '#FFD766', '#F0A81E', '#FFF6D2').replace('<g transform="rotate(0 32 32)">', '<g stroke="#5A3A08">'), '18 -4 28 72', 168, 432)],
      ['s1', () => this.obr(XMajak.kresba().replace('<svg ', '<svg width="360" height="170" '), '150 0 210 172', s4, sch, '', BO)],
      ['s2', () => this.obr(`<rect y="-200" width="1400" height="900" fill="#241F5E" stroke="none"/>${DedScena.krajina([])}`, '560 118 270 221', s4, sch, stN, BO)],
      ['s3', () => this.obr(`<rect width="320" height="262" fill="#221A5E" stroke="none"/>${xNebo(320, 262, 9, 46)}`, '0 0 320 262', s4, sch, '', BO)],
      ...tem.map((t, i) => ['tema' + i, () => this.obr(t, '0 0 320 180', 480, 270, stN)])];
    for (const [n, f] of L) { try { O[n] = await f(); } catch (e) { SvetomX.chyba('prechod, kresba ' + n, e); } if (!this.el) return; await new Promise(r => setTimeout(r)); }
    if (O.sovy) { O.sovyT = { m: O.sovy.m, c: this.stmav(this.kopia(O.sovy.c), 'rgba(9,10,32,.82)') }; }
    if (O.nebo) { const g = O.nebo.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 294); l.addColorStop(0, 'rgba(0,0,0,0)'); l.addColorStop(.5, '#000'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = l; g.fillRect(0, 0, 1400, 294); } // horný okraj oblohy sa stratí v hviezdach
    O.zl = this.ziara([[0, 'rgba(255,236,178,1)'], [.18, 'rgba(255,205,96,.62)'], [.5, 'rgba(232,150,52,.17)'], [1, 'rgba(200,110,40,0)']]);
    O.fi = this.ziara([[0, 'rgba(206,190,255,.95)'], [.25, 'rgba(140,108,255,.5)'], [1, 'rgba(90,60,220,0)']]);
    O.bi = this.ziara([[0, 'rgba(255,255,255,1)'], [.12, 'rgba(255,250,230,.8)'], [.4, 'rgba(255,226,160,.18)'], [1, 'rgba(255,210,130,0)']]);
    O.isk = document.createElement('canvas'); O.isk.width = O.isk.height = 64; { const g = O.isk.getContext('2d'); g.fillStyle = '#FFF3CF'; g.translate(32, 32); g.beginPath(); g.moveTo(0, -31); g.quadraticCurveTo(3, -3, 31, 0); g.quadraticCurveTo(3, 3, 0, 31); g.quadraticCurveTo(-3, 3, -31, 0); g.quadraticCurveTo(-3, -3, 0, -31); g.fill(); }
    this.svety();
  },
  // tri svety na úlomkoch: kresba v nepravidelnom oceľovom ráme
  svety() {
    const O = this.o, TV = [[[.06, .1], [.62, .02], [.97, .2], [.9, .82], [.46, .98], [.03, .8]], [[.04, .24], [.4, .03], [.95, .08], [.98, .72], [.6, .97], [.1, .88]], [[.1, .05], [.7, .03], [.97, .34], [.88, .93], [.32, .97], [.03, .6]]];
    O.svet = ['s1', 's2', 's3'].map((n, i) => {
      const z = O[n]; if (!z) return null; const c = document.createElement('canvas'), w = c.width = z.width, h = c.height = z.height, g = c.getContext('2d'), cesta = () => { g.beginPath(); TV[i].forEach(([x, y], j) => g[j ? 'lineTo' : 'moveTo'](x * w, y * h)); g.closePath(); };
      g.save(); cesta(); g.clip(); g.drawImage(z, 0, 0); const t = g.createLinearGradient(0, 0, w, h); t.addColorStop(0, 'rgba(255,255,255,.2)'); t.addColorStop(.3, 'rgba(255,255,255,0)'); t.addColorStop(.7, 'rgba(8,9,24,0)'); t.addColorStop(1, 'rgba(8,9,24,.42)'); g.fillStyle = t; g.fillRect(0, 0, w, h); g.restore();
      g.lineJoin = 'round'; const k = g.createLinearGradient(0, 0, w, h); k.addColorStop(0, '#8790BD'); k.addColorStop(.35, '#59608A'); k.addColorStop(.6, '#353A5E'); k.addColorStop(1, '#59608A');
      cesta(); g.strokeStyle = '#10121F'; g.lineWidth = w * .03; g.stroke(); g.strokeStyle = k; g.lineWidth = w * .019; g.stroke(); return c;
    });
  },

  // ---------- plátno ----------
  kD() { return Math.max(this.H / 660, this.W / 1000); }, // mierka Dedinky
  rozmer() {
    const W = this.W = innerWidth, H = this.H = innerHeight; this.naS = W > H * 1.15; // na šírku: logo vľavo, Múdra vpravo
    // ostrosť: hustota displeja, najviac 1,5 a 1,5 milióna bodov; pomalé zariadenie ju počas prehrávania zníži (tik)
    this.q = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.5e6 / (W * H))); if (this.niz) this.q *= this.niz;
    this.cv.width = Math.round(W * this.q); this.cv.height = Math.round(H * this.q); this.snim = null;
  },
  body() { // hviezdy a body, z ktorých sa skladá X (dve pierka: obrys a stopka)
    const r = xpM.nah(4711); this.hv = Array.from({ length: 150 }, () => ({ x: r(), y: r(), h: .25 + r() * .75, j: r(), f: r() }));
    const w = y => { const t = (y - 4) / 424; return t <= 0 || t >= 1 ? 0 : 47 * Math.pow(Math.sin(Math.PI * Math.pow(t, .8)), .8); }; this.xb = [];
    [-1, 1].forEach((z, p) => { const c = [[60, 6]]; for (let y = 26; y < 424; y += 21) c.push([60 + w(y), y]); c.push([60, 428]); for (let y = 416; y > 20; y -= 21) c.push([60 - w(y), y]); c.push([60, 6]); const s = []; for (let y = 512; y >= 30; y -= 26) s.push([60, y]);
      const u = z * 42 * Math.PI / 180, ot = ([x, y]) => { const a = (x - 60) / 413, b = (y - 260) / 413; return [a * Math.cos(u) - b * Math.sin(u), a * Math.sin(u) + b * Math.cos(u)]; };
      [c, s].forEach((ciara, k) => this.xb.push(ciara.map((b, i) => { const [x, y] = ot(b); return { x, y, ox: r() * 1.3 - .15, oy: r() * 1.2 - .1, t: 5150 + p * 260 + k * 420 + i / ciara.length * 880, z: r() }; }))); });
    this.ulom = []; const luc = [-48, -20, 14, 48, 75, 104, 132, 161, 197, 228, 256, 285].map(a => (a - 90) * Math.PI / 180);
    luc.forEach((a, i) => { const b = luc[(i + 1) % 12] + (i === 11 ? 2 * Math.PI : 0), r1 = .26 + r() * .14, r2 = .26 + (i * 37 % 10) * .014, P = (u, d) => [Math.cos(u) * d, Math.sin(u) * d], st = (a + b) / 2;
      this.ulom.push({ b: [[0, 0], P(a, .33), P(st, r1), P(b, .33)], a: st, v: 1.25 + r() * .5, r: (r() - .5) * 2.4, t: r() * 60 }, { b: [P(a, .33), P(st, r1), P(b, .33), P(b, 1.5), P(st, 1.6), P(a, 1.5)], a: st, v: .8 + r() * .5, r: (r() - .5) * 1.3, t: 50 + r() * 130, r2 }); });
  },
  // kresba z hárka: bod 0 0 kresby príde na x, y; m = bodov obrazovky na jednotku kresby
  sp(h, n, x, y, m, al = 1, rot = 0, sx = 1) {
    const o = h && h.m[n]; if (!o || al <= .004) return; const g = this.g, [a, b, w, v, bx, by, k] = o; g.globalAlpha = al;
    if (rot || sx !== 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, 1); g.drawImage(h.c, a, b, w, v, bx * m, by * m, w / k * m, v / k * m); g.restore(); } else g.drawImage(h.c, a, b, w, v, x + bx * m, y + by * m, w / k * m, v / k * m);
    g.globalAlpha = 1;
  },
  sv(o, x, y, r, al) { if (al <= .004 || r <= 0) return; const g = this.g; g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, al); g.drawImage(o, x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; },
  // Múdra: n = predpona snímok letu (l, n) alebo meno stojacej kresby; vys = výška v bodoch, x y = stred tela
  mu(h, n, x, y, vys, al = 1, rot = 0, sx = 1, sy = 1) { const m = vys / 210, g = this.g; if (al <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); this.sp(h, n, -100 * m, -110 * m, m, al); g.restore(); },
  let(t, r = 1) { const i = Math.floor(t / 62 * r) % 8; return i < 0 ? i + 8 : i; },
  // krivka cez body [čas, x, y, výška]
  cesta(B, t) { let i = 0; while (i < B.length - 2 && t > B[i + 1][0]) i++; const a = B[Math.max(0, i - 1)], b = B[i], c = B[i + 1], d = B[Math.min(B.length - 1, i + 2)], p = xpM.k((t - b[0]) / (c[0] - b[0]));
    return [1, 2, 3].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * p + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * p * p + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * p * p * p)); },
  stopa(B, t, n = 20, od = -1e9) { // zlatý prach za Múdrou
    for (let i = 1; i <= n; i++) { const s = t - i * 42, w = Math.floor(s / 42), tt = w * 42; if (tt < od || tt < B[0][0]) continue; const vek = (t - tt) / (n * 42); if (vek > 1) continue; const [x, y, v] = this.cesta(B, tt), r = xpM.nah(w * 77 + 5); r(); const a = r() * 6.3, d = v * (.08 + .3 * vek) * r();
      const X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d + vek * v * .25, R = v * (.05 + .06 * r()) * (1 - vek * .7); this.g.globalAlpha = (1 - vek) * .95; this.g.drawImage(this.o.isk, X - R, Y - R, 2 * R, 2 * R); this.sv(this.o.zl, X, Y, R * 3, (1 - vek) * .3); } this.g.globalAlpha = 1;
  },
  obloha(t, dy, sila = 1) { // hviezdy v hĺbke; dy posun kamery hore
    const g = this.g, { W, H } = this, k = Math.max(1, Math.min(W, H) / 420); g.fillStyle = '#fff';
    for (const s of this.hv) { const y = ((s.y + dy * s.h * .55) % 1 + 1) % 1, a = (.35 + .6 * s.j) * sila * (.8 + .2 * Math.sin(t / 700 + s.f * 9)), r = (.5 + s.h * 1.15) * k; if (s.f > .9) { g.globalAlpha = a; g.drawImage(this.o.isk, s.x * W - r * 3.4, y * H - r * 3.4, r * 6.8, r * 6.8); } else { g.globalAlpha = a; g.beginPath(); g.arc(s.x * W, y * H, r, 0, 6.3); g.fill(); } } g.globalAlpha = 1;
  },
  plocha(f) { const g = this.g, l = g.createLinearGradient(0, 0, 0, this.H); f.forEach(([a, c]) => l.addColorStop(a, c)); g.fillStyle = l; g.fillRect(0, 0, this.W, this.H); },

  // ---------- 1. pierko v tme (0 až 2,95 s) ----------
  s1(t) {
    const { W, H, g, o: O } = this, M = xpM, P = (a, b) => M.k((t - a) / (b - a)), u = Math.min(W, H * .62), hore = M.i(P(2300, 3100)), gy = H * (this.naS ? .84 : .76) + hore * H * .7, m = u * .5, sx = W / 2 + u * .06;
    const p = P(150, 1850), px = W / 2 - u * .27 - u * .16 * (1 - p) + Math.sin(p * 11) * u * .17 * (1 - p), py = M.l(-H * .1, gy - hore * H * .7 - m * .62, M.o(p) * .55 + p * .45), sv = M.io(P(500, 1750)), kv = .92 + .08 * Math.sin(t / 130), dot = P(1900, 2250);
    this.plocha([[0, '#04050C'], [.6, '#0A0C1E'], [1, '#0D1026']]); this.obloha(t, hore * .5, .35 + .5 * hore);
    this.sv(O.fi, W * .5, gy - H * .22, u * .95, .16 + .1 * sv);
    // les v troch hĺbkach, pri dvíhaní sa rozíde
    for (const [n, x, y, s, a] of [['smrek', -.5, -.02, 1.5, .5], ['smrek', .56, -.02, 1.7, .5], ['strom', -.2, -.01, 1.1, .4], ['smrek', .27, 0, 1.15, .42], ['smrek', -.78, .02, 2.1, .8], ['strom', .84, .03, 2, .8]]) { const h = u / 210 * s; this.sp(O.tma, n, W / 2 + x * u * (1 + hore * .5), gy + y * u + hore * s * 60, h, a + .2 * sv); }
    this.sv(O.zl, px, py, u * (.55 + .5 * sv) * kv, .5 * sv + .12);
    { const l = g.createRadialGradient(px, gy, 0, px, gy, u * .9); l.addColorStop(0, `rgba(${Math.round(20 + 92 * sv)},${Math.round(28 + 78 * sv)},${Math.round(52 + 18 * sv)},1)`); l.addColorStop(1, '#0C1024'); g.fillStyle = l; g.beginPath(); g.moveTo(-9, gy + u * .1); g.quadraticCurveTo(W * .5, gy - u * .1, W + 9, gy + u * .12); g.lineTo(W + 9, H + 9); g.lineTo(-9, H + 9); g.fill(); }
    { const r = M.nah(31); g.lineWidth = Math.max(1.4, u * .006); g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const x = r() * W, q = x / W, yy = gy + u * .1 * (1 - 4 * q * (1 - q)) * 1.05 + r() * u * .05, v = u * (.02 + r() * .035), d = 1 - M.k(Math.abs(x - px) / (u * .55)); g.strokeStyle = `rgba(${Math.round(26 + 190 * d * sv)},${Math.round(44 + 140 * d * sv)},${Math.round(62 + 30 * d * sv)},.9)`; g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x, yy - v * .6, x + (r() - .5) * v, yy - v); g.stroke(); } }
    // Múdra: z tmy ju vynorí svetlo pierka; zazrie ho, poteší sa a vzlietne
    const vz = P(2320, 3050), vyr = t < 1250 ? 'hlada' : t < 1900 ? 'zvedava' : 'radost', my = gy - m * .49, pruz = t >= 1900 ? Math.sin(dot * Math.PI) * m * .16 : 0, zm = Math.max(0, 1 - Math.abs(t - 1250) / 90, 1 - Math.abs(t - 1900) / 90) * .06, dr = P(2250, 2340) * (1 - P(2340, 2480)) * .12;
    if (vz <= 0) { this.mu(O.sovyT, vyr, sx, my - pruz, m, 1, 0, 1 + zm + dr, 1 - zm - dr); this.mu(O.sovy, vyr, sx, my - pruz, m, sv * .97, 0, 1 + zm + dr, 1 - zm - dr); }
    // pierko: do dotyku padá, potom ho nesie pred sebou
    const fx = M.l(px, sx, M.io(P(2150, 2600))), fy = M.l(py, my - m * .5 - M.i(vz) * H * .2, M.io(P(2150, 2600))), fr = Math.sin(p * 11 + .9) * .75 * (1 - p) - .35 + dot * .5, fm = u * .0052;
    if (vz > 0) { const y = my - M.i(vz) * H * .25; this.mu(O.sovy, 'l' + this.let(t - 2320, 1.15), sx, y, m * (1 + .25 * vz)); }
    this.sv(O.zl, fx, fy, u * .3 * kv * (1 + dot), .95); this.sv(O.bi, fx, fy, u * .13 * kv, .8);
    if (O.pierko) { g.save(); g.translate(fx, fy); g.rotate(fr); g.drawImage(O.pierko, -14 * fm, -36 * fm, 28 * fm, 72 * fm); g.restore(); }
    { const r = M.nah(97); for (let i = 0; i < 26; i++) { const z = 200 + r() * 1900, d = r(), a = r() * 6.3, q = (t - z) / 1000; if (q < 0 || q > 1) continue; const pz = M.k((z - 150) / 1700), x = W / 2 - u * .27 - u * .16 * (1 - pz) + Math.sin(pz * 11) * u * .17 * (1 - pz) + Math.cos(a) * u * .05, y = M.l(-H * .1, gy - m * .62, M.o(pz) * .55 + pz * .45) + q * u * .16 * d, R = u * .016 * (1 + d) * Math.sin(Math.PI * q); g.globalAlpha = .9; g.drawImage(O.isk, x - R, y - R, 2 * R, 2 * R); } g.globalAlpha = 1; }
    this.sv(O.zl, sx, H * .45, Math.hypot(W, H) * .75 * M.io(P(2500, 3000)), M.io(P(2550, 3000)) * .9);
  },

  // ---------- 2. let nad Dedinkou a 3. X z hviezd (2,9 až 7,9 s), jeden záber bez strihu ----------
  let2() { const { W, H } = this, u = Math.min(W, H * .62), s = this.naS ? .6 : 1, X = d => W / 2 + d * u * (this.naS ? 1.25 : 1); return [[2800, X(-.5), H * 1.12, u * .5], [3300, X(-.24), H * .72, u * .44], [3900, X(.27), H * .5, u * .3], [4500, X(-.2), H * .44, u * .2], [5100, X(.06), H * .6, u * .2 * s + u * .08], [5900, X(-.1), H * .82, u * .27], [6700, X(.05), H * .72, u * .24], [7350, W / 2, H * .47, u * .13], [7900, W / 2, H * .42, u * .02]]; },
  s2(t) {
    const { W, H, g, o: O } = this, M = xpM, P = (a, b) => M.k((t - a) / (b - a)), u = Math.min(W, H * .62), k0 = this.kD(), hore = M.io(P(4550, 6000)), zo = M.o(P(2900, 5000)), z = k0 * M.l(1.6, 1, zo), pol = H / 2 / z;
    const cx = M.l(628, 706, M.io(P(2900, 4900))) + Math.sin(t / 900) * 5, cy = Math.min(M.l(560, 395, zo), 646 - pol) - hore * H * 1.05 / z, sx = x => W / 2 + (x - cx) * z, sy = y => H / 2 + (y - cy) * z, svieti = P(3200, 4900);
    this.plocha([[0, '#080A1C'], [.45, '#14123C'], [1, '#251E5C']]); this.sv(O.fi, W * .2, H * (.2 + hore * .25), u * 1.1, .3 * hore); this.sv(O.zl, W * .9, H * (.1 + hore * .5), u * .9, .1 * hore);
    this.obloha(t, hore * 1.1, .9); const zem = sy(150);
    if (zem < H + 60) {
      if (O.nebo) { const w = Math.max(W * 1.35, 1000 * z * .8), h = w * .21, y = sy(222) - h * .8 + hore * h * .3; g.drawImage(O.nebo, W / 2 - w / 2 - (cx - 700) * .3, y, w, h); }
      if (O.kraj) { g.drawImage(O.kraj, sx(0), zem, 1400 * z, 500 * z); g.globalAlpha = .6 * (1 - svieti * .8); g.fillStyle = '#080A22'; const zy = sy(214); g.fillRect(0, zy, W, H - zy + 9); g.globalAlpha = 1; }
      // domčeky sa rozsvecujú od najbližšieho po hrad na obzore
      const n = this.DED.length; this.DED.forEach(([m, x, y, s], i) => {
        const X = sx(x), Y = sy(y); if (X < -160 * z || X > W + 160 * z || Y < -20 || Y - 170 * z > H) return; const ts = 3150 + (n - 1 - i) / n * 1500 + (m === 'x-hrad' ? 250 : 0), a = M.k((t - ts) / 260), b = M.k((t - ts) / 700), v = Math.sin(Math.PI * Math.min(1, b)), dv = 1 + .05 * v;
        if (a > 0) this.sv(O.zl, X, Y - 26 * s * z, (70 + 60 * v) * s * z, a * (.3 + .35 * v)); g.globalAlpha = .3; g.fillStyle = '#070A20'; g.beginPath(); g.ellipse(X + 5 * z, Y, 48 * s * z, 8 * s * z, 0, 0, 6.3); g.fill(); g.globalAlpha = 1;
        if (a < 1) this.sp(O.tma, m, X, Y, s * z); if (a > 0) this.sp(O.dom, m, X, Y, s * z * dv, a);
        if (v > 0) for (let j = 0; j < 5; j++) { const q = b, uh = -2.6 + j * .52, d = 58 * s * z * M.o(q), R = 7 * z * s * v; g.globalAlpha = v; g.drawImage(O.isk, X + Math.cos(uh) * d - R, Y - 50 * s * z + Math.sin(uh) * d - R, 2 * R, 2 * R); } g.globalAlpha = 1;
      });
      this.sp(O.dom, 'x-vzducholod', sx(870 - (t - 2900) * .016), sy(212 + Math.sin(t / 600) * 4), z * .62, M.k(svieti * 3));
      // popredie: stromy tesne pri kamere preletia okolo
      const f = P(2900, 4300), ff = M.i(f) + f * .4; for (const [m, x, s] of [['strom', -.62, 4.4], ['smrek', .7, 5], ['smrek', -.95, 6]]) this.sp(O.tma, m, W / 2 + x * u * (1 + ff * 1.3), H * (1.1 + ff * .8), u / 420 * s, .97);
    }
    this.hviezdneX(t);
    const B = this.b2; if (t < 7880) { this.stopa(B, t, 22, 2950); const [x, y, v] = this.cesta(B, t), [x2] = this.cesta(B, t + 60); this.sv(O.zl, x, y, v * .95, .42); this.mu(O.sovy, 'l' + this.let(t, 1.1), x, y, v, 1, M.k((x2 - x) / v * 1.6, -.4, .4)); }
    this.sv(O.zl, W / 2, H * .5, Math.hypot(W, H) * .8, (1 - M.io(P(2900, 3450))) * .9);
  },
  hviezdneX(t) {
    if (t < 5100) return; const { W, H, g, o: O } = this, M = xpM, P = (a, b) => M.k((t - a) / (b - a)), s = Math.min(W * 1.02, H * .64), cx = W / 2, cy = H * .42, bl = 1 + .06 * P(6300, 7100) + 4.6 * Math.pow(P(7050, 7950), 2.6), ko = P(6350, 7000), kk = Math.max(1, s / 400), X = b => cx + b.x * s * bl, Y = b => cy + b.y * s * bl;
    const zh = P(6500, 7200); this.sv(O.fi, cx, cy, s * .85 * bl, .55 * P(5600, 6900)); this.sv(O.zl, cx, cy, s * .42 * bl, .6 * zh);
    // oceľové pierka zo skutočného znaku sa vynoria z hviezdnych čiar
    if (ko > 0) [['p1', 42], ['p2', -42]].forEach(([n, u]) => { const c = O[n]; if (!c) return; const v = s * 1.26 * bl; g.save(); g.globalAlpha = M.io(ko); g.translate(cx, cy); g.rotate(u * Math.PI / 180); g.drawImage(c, -v * .1154, -v / 2, v * .2308, v); g.restore(); });
    const al = 1 - P(7250, 7700); if (al > 0) { g.lineCap = 'round'; this.xb.forEach((c, i) => {
      g.strokeStyle = i < 2 ? '#FFDFA0' : '#CDBEFF'; g.lineWidth = 1.5 * kk; g.globalAlpha = .75 * al; g.beginPath(); c.forEach((b, j) => { if (j && t > b.t + 520) { g.moveTo(X(c[j - 1]), Y(c[j - 1])); g.lineTo(X(b), Y(b)); } }); g.stroke();
      for (const b of c) { const p = M.io(M.k((t - b.t + 80) / 600)); if (p <= 0) continue; const x0 = b.ox * W, y0 = b.oy * H * .85, vy = Math.sin(p * Math.PI), x = M.l(x0, X(b), p) + vy * (cy - y0) * .22, y = M.l(y0, Y(b), p) - vy * (cx - x0) * .22, dop = Math.max(0, 1 - Math.abs(t - b.t - 520) / 260), R = (3 + b.z * 2.6 + dop * 5) * kk; g.globalAlpha = Math.min(1, p * 3) * al; g.drawImage(O.isk, x - R, y - R, 2 * R, 2 * R); if (b.z > .6 || dop) this.sv(O.zl, x, y, R * 2.6, .4 * al); } }); g.globalAlpha = 1; }
    if (zh > 0) { const R = s * .17 * M.pr(P(6750, 7250)) * (1 + (bl - 1) * .55); if (R > 0) { this.sv(O.bi, cx, cy, R * 2.4, .8 * zh); g.globalAlpha = zh * (1 - P(7450, 7850)); g.drawImage(O.isk, cx - R, cy - R, 2 * R, 2 * R); g.globalAlpha = 1; } }
    // rýchlosť: hviezdy sa pri prelete natiahnu od stredu; potom obraz pukne presne po čiarach X
    const ry = P(7250, 7950); if (ry > 0) { const r = M.nah(555), D = Math.hypot(W, H); g.lineWidth = 2 * kk; for (let i = 0; i < 70; i++) { const a = r() * 6.283, z = (r() + M.i(ry) * 1.6 * (.5 + r())) % 1.1, d = D * (.06 + z * .6), dl = D * .16 * ry * z; g.globalAlpha = Math.min(1, z * 2) * ry * .8; g.strokeStyle = i % 3 ? '#E9E4FF' : '#FFDFA0'; g.beginPath(); g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); g.lineTo(cx + Math.cos(a) * (d + dl), cy + Math.sin(a) * (d + dl)); g.stroke(); } g.globalAlpha = 1; }
    const tr = P(7650, 7930); if (tr > 0) { const D = Math.hypot(W, H); g.lineJoin = 'miter'; for (const [i, l] of this.ulom.entries()) { if (!(i % 2)) continue; const hl = i % 6 === 1; g.strokeStyle = hl ? '#FFF3D0' : '#C9D1E4'; g.lineWidth = (hl ? 3.4 : 1.3) * kk; g.globalAlpha = hl ? tr : tr * .7; const [a] = l.b, v = [l.b[0], l.b[5]]; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + v[0][0] * D * Math.min(1, tr * 1.6), cy + v[0][1] * D * Math.min(1, tr * 1.6)); if (tr > .5) g.lineTo(cx + M.l(a[0], v[1][0], tr * 2 - 1) * D, cy + M.l(a[1], v[1][1], tr * 2 - 1) * D); g.stroke(); } g.globalAlpha = 1; }
  },

  // ---------- 4. obraz sa rozlomí na svety (7,95 až 11 s) ----------
  SV: [[7900, 8600, 9080, 9480, -1], [8800, 9400, 9880, 10280, 1], [9600, 10200, 10640, 11040, -1]],
  s4(t) {
    const { W, H, g, o: O } = this, M = xpM, P = (a, b) => M.k((t - a) / (b - a)), u = Math.min(W, H * .62), D = Math.hypot(W, H), leti = (t - 7950) / 3100, cx = W / 2, cy = H * .42;
    this.plocha([[0, '#0C0E24'], [.5, '#161440'], [1, '#0B0D1F']]); this.sv(O.fi, W * (.2 + leti * .2), H * .3, u * 1.2, .5); this.sv(O.zl, W * (.95 - leti * .3), H * .75, u * 1.1, .22);
    { const r = M.nah(808); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const a = r() * 6.283, z = (r() + leti * (.8 + r() * .8)) % 1, d = D * .62 * z * z + D * .02, l = D * .035 * z * z; g.globalAlpha = Math.min(1, z * 1.6); g.strokeStyle = i % 4 ? '#DCE2F4' : '#FFDFA0'; g.lineWidth = .6 + 2 * z; g.beginPath(); g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); g.lineTo(cx + Math.cos(a) * (d + l), cy + Math.sin(a) * (d + l)); g.stroke(); } g.globalAlpha = 1; }
    for (let j = 2; j >= 0; j--) this.svet(j, t);
    // Múdra letí pred kamerou, po prelete cez X už v hviezdnom perí a s korunou
    const B = this.b4, mu = () => { this.stopa(B, t, 18, 8000); const [x, y, v] = this.cesta(B, t), [x2] = this.cesta(B, t + 60); this.sv(O.fi, x, y, v * .9, .5); this.mu(O.sovy, 'n' + this.let(t, 1), x, y, v, M.k((t - 8050) / 200), M.k((x2 - x) / v * 2, -.4, .4)); };
    mu();
    const p0 = t - 7950; if (p0 < 1150) { // úlomky starého obrazu
      if (!this.snim) return; for (const l of this.ulom) { const p = M.k((p0 - l.t) / 900); if (p >= 1) continue; const e = p * p * .75 + p * .25, dx = Math.cos(l.a) * D * .8 * e * l.v, dy = Math.sin(l.a) * D * .8 * e * l.v, zv = 1 + e * 1.1, tx = l.b.reduce((s, b) => s + b[0], 0) / l.b.length * D, ty = l.b.reduce((s, b) => s + b[1], 0) / l.b.length * D;
        g.save(); g.globalAlpha = 1 - M.i(p); g.translate(cx + tx + dx, cy + ty + dy); g.rotate(l.r * e); g.scale(zv * Math.cos(Math.min(1.45, e * 1.5)), zv); g.beginPath(); l.b.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * D - tx, y * D - ty)); g.closePath(); g.save(); g.clip(); g.drawImage(this.snim, -cx - tx, -cy - ty, W, H); g.fillStyle = `rgba(200,212,240,${.16 * Math.sin(p * 3.1)})`; g.fillRect(-D * 2, -D * 2, D * 4, D * 4); g.restore(); g.strokeStyle = '#DCE3F2'; g.lineWidth = Math.max(1.5, u * .006); g.stroke(); g.restore(); } }
  },
  svet(j, t) {
    const [a, b, c, d, z] = this.SV[j]; if (t < a || t > d) return; const { W, H, g, o: O } = this, M = xpM, u = Math.min(W, H * .62), s = this.naS ? 1.5 : 1.02, p1 = M.o(M.k((t - a) / (b - a))), p2 = M.k((t - b) / (c - b)), p3 = M.i(M.k((t - c) / (d - c))), m = M.l(.1, .92, p1) + p2 * .08 + p3 * 2.4, al = M.k((t - a) / 260) * (1 - M.k((t - d + 170) / 170));
    const bx = W / 2 + z * W * (this.naS ? .14 : .035) * p1 + z * W * 1.3 * p3, by = H * M.l(.42, this.naS ? .45 : .4, p1) - H * .12 * p3, w = u * s * m, h = w * .82, na = z * (.16 * (1 - p1) + .05 - p2 * .05), otoc = Math.cos((1 - p1) * 1.1), px = z * (p2 * -.02 - .01); if (al <= 0) return;
    this.sv(j === 1 ? O.fi : O.zl, bx, by, w * .85, .45 * al); g.save(); g.translate(bx, by); g.rotate(na); g.scale(otoc, 1); g.globalAlpha = al; if (O.svet && O.svet[j]) g.drawImage(O.svet[j], -w / 2, -h / 2, w, h);
    // kresby, ktoré z úlomku vystupujú dopredu
    const vy = 1 + p1 * .06 + p2 * .05, e = M.pr(M.k((t - a - 260) / 500)); if (e > 0) {
      if (j === 0) { this.sv(O.bi, w * .068, -h * .22, w * (.13 + .02 * Math.sin(t / 90)), .75 * al); this.sp(O.dom, 'x-vzducholod', -w * (.3 + px), h * (.34 - .02 * Math.sin(t / 260)), w / 330 * vy * e, al); }
      if (j === 1) { this.sp(O.dom, 'x-kolotoc', -w * .3, h * .43, w / 380 * vy * e, al); this.sp(O.dom, 'x-hrad', w * (.09 - px), h * .4, w / 215 * vy * e, al); this.sp(O.dom, 'x-strom-dom', w * .39, h * .46, w / 370 * vy * e, al); }
      if (j === 2) { [[-.27, -.3, -.16, 0], [.05, -.4, .05, 1], [.33, -.24, .17, 2]].forEach(([x, y, r, i]) => { const q = M.pr(M.k((t - a - 380 - i * 90) / 460)), c2 = O['tema' + i], sw = w * .34 * q, sh = sw * .5625; if (!c2 || q <= 0) return; g.save(); g.translate(x * w * q, (y * q + .16 * (1 - q)) * h + Math.sin(t / 300 + i * 2) * h * .008); g.rotate(r); g.fillStyle = '#10121F'; g.fillRect(-sw / 2 - w * .013, -sh / 2 - w * .013, sw + w * .026, sh + w * .026); g.fillStyle = '#8790BD'; g.fillRect(-sw / 2 - w * .009, -sh / 2 - w * .009, sw + w * .018, sh + w * .018); g.drawImage(c2, -sw / 2, -sh / 2, sw, sh); g.restore(); }); this.sv(O.zl, 0, h * .1, w * .34, .7 * al); this.sp(O.dom, 'kniha', -80 * w / 175 * vy * e, h * .2 - 62 * w / 175 * vy * e, w / 175 * vy * e, al); }
    } g.restore(); g.globalAlpha = 1;
  },

  // ---------- 5. pristátie na oceľovej zemeguli (10,8 s až koniec) ----------
  s5(t) {
    const { W, H, g, o: O } = this, M = xpM, P = (a, b) => M.k((t - a) / (b - a)), u = Math.min(W, H * .62), vst = M.o(P(10750, 11500)), wz = Math.max(W * 1.18, H * .96), { S, m, u: U } = this.pris(), zy = this.pris().zy + (1 - vst) * H * .4, R = wz * 422 / 400, al = P(10700, 11000);
    g.globalAlpha = al; this.plocha([[0, '#0B0D1E'], [.5, '#151338'], [1, '#2A2150']]); g.globalAlpha = 1; this.obloha(t, .2 + (1 - vst) * .4, al * .9); this.sv(O.fi, S, zy - u * .1, u * 1.15, .6 * al); this.sv(O.zl, S + u * .1, zy + u * .1, u * .95, .55 * al);
    // skutočné kresby na obzore: maják, hrad, kolotoč a domček na strome vyrastú na zemeguli
    [['x-strom-dom', -.6, .7, 0], ['majak', -.36, .98, 1], ['x-hrad', .34, .9, 2], ['x-kolotoc', .62, .7, 3]].forEach(([n, x, s, i]) => { if (S + Math.abs(x) * U > W + U * .05) return; const u = U, e = M.pr(P(11150 + i * 110, 11650 + i * 110)); if (e <= 0) return; const uh = x * u / R, X = S + Math.sin(uh) * R, Y = zy + R - Math.cos(uh) * R + u * .012, m = u * .0026 * s * e; this.sv(O.zl, X, Y - 40 * m, 95 * m, .3); if (n === 'majak') { this.sv(O.bi, X, Y - 70 * m, 50 * m, .8); g.save(); g.translate(X, Y); g.rotate(uh); this.sp(O.dom, n, -80 * m, -95 * m, m); g.restore(); } else this.sp(O.dom, n, X, Y, m, 1, uh); });
    if (O.zem) { g.globalAlpha = al; g.drawImage(O.zem, S - wz / 2, zy - wz * .02, wz, wz * .325); const y2 = zy + wz * .3; if (y2 < H) { g.fillStyle = '#131625'; g.fillRect(0, y2, W, H - y2); } if (this.naS) { /* na šírku siaha zemeguľa až po ľavý okraj */ } g.globalAlpha = 1; }
    // pristátie: priletí zhora, mäkko dosadne, po oceli sa rozbehne kruh svetla
    const my = zy - m * .47, d = P(10900, 11560), dos = P(11560, 11800), st = Math.sin(dos * Math.PI) * .13 * (1 - dos * .4); const kr = P(11560, 12200); if (kr > 0 && kr < 1) { g.globalAlpha = (1 - kr) * .9; g.strokeStyle = '#FFE3A0'; g.lineWidth = u * .012 * (1 - kr) + 1; g.beginPath(); g.ellipse(S, zy + u * .015, u * .7 * M.o(kr), u * .09 * M.o(kr), 0, 0, 6.3); g.stroke(); g.globalAlpha = 1; }
    this.sv(O.fi, S, my, m * .95, .5 * al);
    if (d <= 0) { /* ešte je nad obrazom */ } else if (d < 1) { const e = M.o(d), x = S + (1 - e) * u * .5, y = my - (1 - e) * H * 1.05; this.stopa(this.b5, t, 14, 10900); this.mu(O.sovy, 'n' + this.let(t, 1 - d * .25), x, y, m * M.l(1.25, 1, e), 1, -.25 * (1 - e)); }
    else { const n = t < 12250 ? 'nova' : 'oslava', q = Math.max(0, 1 - Math.abs(t - 12250) / 100) * .06, sk = t > 12250 ? Math.sin(P(12250, 12600) * Math.PI) * m * .1 : 0; this.mu(O.sovy, n, S, my - sk + (n === 'oslava' ? m * .035 : 0) + st * m * .5, m, 1, 0, 1 + st * .6 + q, 1 - st - q); }
    { const r = M.nah(66), p = P(11560, 12500); if (p > 0 && p < 1) { for (let i = 0; i < 16; i++) { const a = -Math.PI * r(), v = u * (.2 + r() * .5) * M.o(p), Rr = u * .022 * (1 - p) * (.5 + r()); g.globalAlpha = 1 - p; g.drawImage(O.isk, S + Math.cos(a) * v - Rr, zy + Math.sin(a) * v * .7 - Rr, 2 * Rr, 2 * Rr); } g.globalAlpha = 1; } }
  },
  kresli(t) {
    const g = this.g; if (!g || !this.o || !this.o.isk) return; this.t = t; g.setTransform(this.q, 0, 0, this.q, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingQuality = 'medium';
    if (t >= 7950 && t < 9150 && !this.snim) { this.s2(7949); this.snim = this.kopia(this.cv); }
    if (t < 2950) this.s1(t); else if (t < 7950) this.s2(t); else if (t < 11040) { this.s4(t); if (t > 10700) this.s5(t); } else this.s5(t);
    if (t < 350) { g.globalAlpha = 1 - t / 350; g.fillStyle = '#05060D'; g.fillRect(0, 0, this.W, this.H); g.globalAlpha = 1; }
  },

  // ---------- priebeh ----------
  mena() { const d = ((window.Cloud || {}).deti || []).map(x => x.meno).filter(Boolean); return d.length ? d : st.meno ? [st.meno] : []; },
  async hraj() {
    if (this.bezi || typeof document === 'undefined') return; this.bezi = true; this.koniec = false; this.vratFokus = document.activeElement; const el = this.el = document.createElement('div'), mena = this.mena(), dl = Math.max(0, ...mena.map(m => m.length)), h = document.documentElement;
    el.className = 'x-prechod'; el.tabIndex = -1; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Premena na Svetom X');
    // .pm: kým premena beží, stránka sa sama neobnoví na novú verziu a neotvorí sa iné okno
    el.innerHTML = `<i class="pm" hidden></i><canvas class="x-prechod-c" aria-hidden="true"></canvas><i class="x-prechod-zar" aria-hidden="true"></i>
      <div class="x-prechod-k x-prechod-kon"><div class="x-prechod-logo" role="img" aria-label="Svetom X"><span class="x-prechod-s" aria-hidden="true">Svetom</span><span class="x-prechod-s x-prechod-ti" aria-hidden="true">Svetom</span><span class="x-prechod-x">${SvetomX.znak()}</span></div>
        <ul class="x-prechod-mena${mena.length > 4 ? ' vela' : ''}" style="--n:${mena.length};--dl:${Math.max(4, dl)}">${mena.map(m => `<li><b>${esc(m)}</b><i aria-hidden="true"></i></li>`).join('')}</ul></div>
      <button type="button" class="x-prechod-ok x-prechod-kon" data-xp-ok>Poďme objavovať</button><button type="button" class="x-prechod-pr" data-xp-pr>Preskočiť</button>`;
    document.body.appendChild(el); h.classList.add('x-prechod-bezi'); try { Hlas.stop(); } catch (e) { /* nič */ }
    this.cv = el.querySelector('canvas'); this.g = this.cv.getContext('2d', { alpha: false });
    el.addEventListener('click', e => { e.stopPropagation(); XHudba.odomkni(); if (e.target.closest('[data-xp-pr]')) this.naKoniec(); else if (e.target.closest('[data-xp-ok]')) { XZvuk.zahraj('tap'); this.zavri(); } });
    this.kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (this.koniec) this.zavri(); else this.naKoniec(); } else if (e.key === 'Tab') { e.preventDefault(); const b = el.querySelector(this.koniec ? '[data-xp-ok]' : '[data-xp-pr]'); if (b) b.focus(); } };
    this.vel = () => { clearTimeout(this.velT); this.velT = setTimeout(() => { if (!this.el) return; this.rozmer(); this.drahy(); this.kresli(this.koniec ? this.KON : this.t); }, 60); }; this.skr = () => { if (document.hidden && !this.koniec) this.naKoniec(); };
    document.addEventListener('keydown', this.kl, true); addEventListener('resize', this.vel); document.addEventListener('visibilitychange', this.skr); el.focus({ preventScroll: true });
    this.niz = 0; this.rozmer(); this.body(); this.drahy(); XHudba.nachystaj();
    try { await this.priprav(); } catch (e) { SvetomX.chyba('prechod', e); }
    if (this.el !== el) return; if (!this.o || !this.o.isk || !this.o.sovy) { this.zavri(); return; } // bez kresieb sa nič neukazuje
    SvetomX.prechodVidel(); // videla ho, aj keby ho preskočila alebo zavrela appku
    if (this.koniec) { this.kresli(this.KON); return; } // Preskočiť už počas prípravy
    // kresby sa vopred raz ukážu grafike (plátno je takmer priehľadné) a hodiny sa spustia, až keď idú snímky pokojne, najneskôr po 1,8 s
    const sn = () => new Promise(r => { let h = 0; const f = () => { if (!h) { h = 1; r(performance.now()); } }; requestAnimationFrame(f); setTimeout(f, 400); }), od = performance.now(), stale = () => this.el === el && !this.koniec;
    for (const t of [1500, 4300, 6900, 8700, 10100, 11700]) { if (stale()) this.kresli(t); await sn(); } if (stale()) { this.snim = null; this.kresli(0); el.classList.add('x-prechod-ide'); if (this.pohyb() && el.animate) { el.classList.add('x-prechod-hrej'); this.dom(); this.anim.forEach(a => { a.pause(); a.currentTime = this.KON * 1.2; }); } } /* aj písmo záveru sa nahreje vopred */
    for (let p = await sn(), n = 0; stale() && n < 6 && p - od < 1800;) { const x = await sn(); n = x - p < 40 ? n + 1 : 0; p = x; }
    if (stale()) { this.anim.forEach(a => { a.currentTime = 0; }); el.classList.remove('x-prechod-hrej'); await sn(); await sn(); }
    if (this.el !== el || this.koniec) { if (this.el === el) this.kresli(this.KON); return; }
    el.classList.add('x-prechod-hra'); if (!this.pohyb()) return this.pokojna(); if (!el.animate) return this.naKoniec(); this.t0 = performance.now(); this.anim.forEach(a => a.play()); XHudba.hraj(this.t0); this.pom = []; this.tik(this.t0);
  },
  // miesto pristátia: S stred, zy vrch zemegule, m výška Múdrej, u mierka stavieb okolo
  pris() { const { W, H, naS } = this, u = naS ? Math.min(W * .46, H * .9) : Math.min(W, H * .62); return { u, S: naS ? W * .73 : W / 2, zy: H * (naS ? .78 : .73), m: u * (naS ? .56 : .58) }; },
  drahy() { this.b2 = this.let2(); const { W, H } = this, u = Math.min(W, H * .62), { S, m, zy } = this.pris(); this.b4 = [[7900, W / 2, H * .42, u * .05], [8400, W * .56, H * .7, u * .3], [9200, W * .66, H * .8, u * .33], [10000, W * .33, H * .8, u * .33], [10380, W * .46, H * .74, u * .31], [10780, W * .66, -H * .3, u * .36], [11100, W * .7, -H, u * .36]]; this.b5 = [0, .25, .5, .75, 1].map(d => { const e = xpM.o(d); return [10900 + d * 660, S + (1 - e) * u * .5, zy - m * .47 - (1 - e) * H * 1.05, m]; }); },
  tik(ted) {
    if (!this.el || this.koniec) return; const t = Math.max(0, performance.now() - this.t0); if (t >= this.KON) { this.dohrane(); return; } this.kresli(t);
    // pomalé zariadenie: keď je väčšina snímok dlhšia ako 24 ms, plátno sa zjemní raz alebo dvakrát
    if (this.posl) { this.pom.push(ted - this.posl); if (this.pom.length >= 24) { const p = this.pom.sort((a, b) => a - b)[12]; this.pom = []; if (p > 24 && (this.niz || 1) > .5) { this.niz = (this.niz || 1) * .74; const s = this.snim; this.rozmer(); this.snim = s; this.kresli(t); } } } this.posl = ted;
    this.raf = requestAnimationFrame(x => this.tik(x));
  },
  // koniec v HTML: logo Svetom prekreslí svetlo na titán, priletí X, zlatom sa napíšu mená
  dom() {
    const q = s => [...this.el.querySelectorAll(s)], A = (e, kf, od, dl, ea = 'cubic-bezier(.2,.8,.3,1)') => { if (e) this.anim.push(e.animate(kf, { delay: od, duration: dl, easing: ea, fill: 'both' })); };
    A(q('.x-prechod-logo')[0], [{ opacity: 0, transform: 'translateY(14px) scale(.94)' }, { opacity: 1, transform: 'none' }], 11150, 420); A(q('.x-prechod-s')[0], [{ clipPath: 'inset(-20% -5% -20% -5%)' }, { clipPath: 'inset(-20% -5% -20% 105%)' }], 11620, 520, 'ease-in-out'); A(q('.x-prechod-ti')[0], [{ clipPath: 'inset(-20% 105% -20% -5%)' }, { clipPath: 'inset(-20% -5% -20% -5%)' }], 11620, 520, 'ease-in-out');
    A(q('.x-prechod-x')[0], [{ opacity: 0, transform: 'scale(2.6) rotate(70deg)' }, { opacity: 1, transform: 'none' }], 11980, 460, 'cubic-bezier(.3,1.35,.5,1)');
    const n = q('.x-prechod-mena li'), kr = Math.min(240, 520 / Math.max(1, n.length)); n.forEach((li, i) => { const od = 12150 + i * kr, b = li.firstChild; A(b, [{ clipPath: 'inset(-30% 105% -30% -5%)' }, { clipPath: 'inset(-30% -5% -30% -5%)' }], od, 480, 'ease-in-out'); A(li.lastChild, [{ opacity: 0, left: '0%' }, { opacity: 1, left: '10%', offset: .12 }, { opacity: 1, left: '92%', offset: .88 }, { opacity: 0, left: '100%' }], od, 480, 'ease-in-out'); });
    A(q('.x-prechod-ok')[0], [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], 12600, 380);
  },
  // pri obmedzení pohybu: päť pokojných obrazov v rytme hudby, medzi nimi len pomalé prelínanie
  async pokojna() {
    const el = this.el, tu = () => this.el === el && !this.koniec, cak = ms => new Promise(r => setTimeout(r, Math.max(0, ms))), t0 = this.t0 = performance.now(), pr = (o, d) => this.cv.animate({ opacity: o }, { duration: d, fill: 'forwards' }); el.classList.add('x-prechod-pokoj'); XHudba.hraj(t0);
    for (const [od, t] of [[0, 1800], [2950, 4650], [5400, 7000], [7950, 10350], [11000, this.KON]]) { await cak(t0 + od - performance.now()); if (!tu()) return; if (od) { pr([1, 0], 450); await cak(460); if (!tu()) return; } this.kresli(t); pr([0, 1], 600); } await cak(700); if (tu()) this.dohrane();
  },
  dohrane() { if (this.koniec || !this.el) return; this.koniec = true; cancelAnimationFrame(this.raf); this.zaver(); this.hotove(); },
  zaver() { if (this.niz) { this.niz = 0; this.rozmer(); } this.kresli(this.KON); }, // posledný obraz ostáva stáť, preto vždy v plnej ostrosti
  naKoniec() { if (this.koniec || !this.el) return; this.koniec = true; cancelAnimationFrame(this.raf); XHudba.stop(.35); this.anim.forEach(a => { try { a.finish(); } catch (e) { /* nič */ } }); this.zaver(); this.hotove(); },
  hotove() { this.el.classList.remove('x-prechod-hrej'); this.el.classList.add('x-prechod-ide', 'x-prechod-hra', 'x-prechod-hot'); try { this.cv.getAnimations().forEach(a => a.cancel()); } catch (e) { /* nič */ } const b = this.el.querySelector('[data-xp-ok]'); if (b) b.focus({ preventScroll: true }); },
  stoj(ms) { cancelAnimationFrame(this.raf); this.koniec = true; if (!this.anim.length) this.dom(); this.anim.forEach(a => { a.pause(); a.currentTime = ms; }); this.kresli(ms); }, // len na skúšku a pás snímok
  zavri() {
    const el = this.el; if (!el) return; this.koniec = true; cancelAnimationFrame(this.raf); XHudba.stop(.6); document.removeEventListener('keydown', this.kl, true); removeEventListener('resize', this.vel); document.removeEventListener('visibilitychange', this.skr); document.documentElement.classList.remove('x-prechod-bezi'); el.classList.add('pryc');
    setTimeout(() => { el.remove(); this.bezi = false; XZvuk.vopred(); }, 420); this.el = null; this.anim = []; this.o = this.snim = this.g = this.cv = null; const f = this.vratFokus; if (f && f.isConnected && f !== document.body && f.focus) f.focus({ preventScroll: true });
  },
  // prvé ukázanie na Domove: len v úplnom pokoji (žiadna hra, čítanie, okno, novinky ani úvod)
  pokoj: () => st.faza === 'appka' && st.view === 'domov' && !st.flow && !st.hra && !st.auto && !st.ang && !st.misia && !document.hidden && !Novinky.caka && !Sprievodca.el && !(typeof Hlas !== 'undefined' && Hlas.hovori) && !document.querySelector('#uvod, .oslava, .okruh-okno, .akt, .pm, .spr, .novinky, .ud, [aria-modal="true"]'),
  cakaj(n = 0) { clearTimeout(this.cak); if (!SvetomX.prechodCaka() || this.bezi) return; this.cak = setTimeout(() => { if (!SvetomX.prechodCaka() || this.bezi || st.view !== 'domov' || st.faza !== 'appka') return; if (this.pokoj()) this.hraj(); else if (n < 40) this.cakaj(n + 1); }, n ? 900 : 1300); },
};
/* ============ Hudba k prechodu ============
   Jemný kov, sklo a hlboký vesmír, C dur ako celá appka. Skladá sa z tónov počas hrania, dopredu len o vyše sekundy, preto nič nezdrží.
   Vlastný zvukový kontext vznikne pri ťuknutí (iPhone inak nehrá); bez povolenia je premena ticho a hudba sa pridá pri prvom ťuknutí. */
const XHudba = {
  c: null, von: null, cas: 0, i: 0, noty: null, t0: 0,
  // rozpis: [čas v s, nástroj, výška v Hz alebo zoznam, sila, dĺžka]
  rozpis() {
    const h = m => 440 * Math.pow(2, (m - 69) / 12), N = [], p = (t, n, m, v, d) => N.push([t, n, Array.isArray(m) ? m.map(h) : h(m), v, d]);
    // pierko v tme: hlboký tón, padajúce sklo, dotyk
    p(.1, 'hlb', 33, .5, 3.4); p(.2, 'pad', [45, 52, 59, 60], .5, 3.2); [[.25, 88], [.58, 83], [.92, 86], [1.24, 79], [1.55, 81], [1.8, 76]].forEach(([t, m], i) => p(t, 'sklo', m, .3 + i * .03, 1.6)); [60, 67, 76, 84].forEach((m, i) => p(1.95 + i * .045, 'kov', m, .34, 2.4)); p(2.3, 'vzduch', [50, 82], .5, .9);
    // let nad Dedinkou: kroky basu, rozložené akordy a sklíčko za každý rozsvietený domček
    [[2.95, [41, 48, 57, 64], [65, 69, 72, 76]], [3.75, [43, 50, 59, 62], [67, 71, 74, 79]], [4.55, [45, 52, 60, 67], [69, 72, 76, 81]]].forEach(([t, a, ar]) => { p(t, 'pad', a, .75, 1.1); p(t, 'hlb', a[0] - 12, .5, .9); [0, 1, 2, 3].forEach(i => p(t + i * .2, 'kal', ar[(i * 3) % 4], .42, .9)); });
    XPrechod.DED.forEach(([m], i) => p(3.18 + (17 - i) / 18 * 1.5, 'sklo', [84, 88, 91, 86, 93, 96][i % 6], m === 'x-hrad' ? .3 : .15, 1.1));
    // hviezdy sa zbiehajú do X
    p(5.35, 'pad', [41, 48, 57, 64, 67], .85, 1.7); p(5.35, 'hlb', 29, .55, 1.6); p(6.95, 'pad', [43, 50, 55, 62, 69], .95, 1.05); p(6.95, 'hlb', 31, .6, 1); const S = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96]; for (let i = 0; i < 20; i++) p(5.25 + i * .085, 'sklo', S[Math.min(10, Math.floor(i / 2) + (i % 2) * 2)], .1 + i * .006, .9);
    [67, 74, 79, 86].forEach((m, i) => p(6.8 + i * .03, 'kov', m, .3, 1.4)); p(7.0, 'vzduch', [43, 91], .85, .95);
    // obraz sa rozlomí: hlboký úder, kov a rozsypané sklo; tri svety, široká melódia
    p(7.95, 'uder', 36, 1, 1.8); [48, 55, 64, 72, 79].forEach(m => p(7.96, 'kov', m, .4, 3)); for (let i = 0; i < 14; i++) p(8.0 + i * .045 + (i * 7 % 5) * .012, 'sklo', [96, 91, 98, 88, 93, 86, 84][i % 7], .17 - i * .008, .8);
    [[7.97, [48, 55, 64, 67], 24, .9], [8.85, [47, 55, 62, 67], 31, .85], [9.65, [45, 52, 60, 64], 33, .85], [10.45, [41, 48, 57, 60, 67], 29, 1.15]].forEach(([t, a, b, d]) => { p(t, 'pad', a, 1, d); p(t, 'hlb', b, .55, d); a.concat(a[1] + 12).slice(1).forEach((m, i) => p(t + .1 + i * .2, 'kal', m + 12, .28, .8)); });
    [[8.0, 79, .7], [8.42, 84, .9], [8.85, 83, .6], [9.25, 79, .7], [9.65, 81, .6], [10.05, 88, .9], [10.45, 84, .7], [10.88, 86, 1]].forEach(([t, m, d]) => { p(t, 'kov', m, .4, d + 1); p(t, 'spev', m, .3, d); });
    // pristátie, logo, mená
    p(11.05, 'vzduch', [79, 50], .4, .5); p(11.56, 'uder', 36, .6, 1.6); p(11.56, 'pad', [36, 43, 52, 55, 62, 67], 1.05, 3.1); p(11.56, 'hlb', 24, .6, 3); [60, 67, 76].forEach(m => p(11.57, 'kov', m, .34, 3)); [79, 84, 91].forEach((m, i) => p(11.98 + i * .05, 'kov', m, .4, 3.2));
    XPrechod.mena().slice(0, 6).forEach((x, i, a) => p(12.18 + i * Math.min(.26, .62 / a.length), 'sklo', [88, 91, 96, 93, 98, 100][i], .3, 1.8)); [72, 84, 88].forEach((m, i) => p(12.85 + i * .07, 'kov', m, .26, 3.4));
    return N.sort((a, b) => a[0] - b[0]);
  },
  // nástroje; c = kontext, o = výstup, t = čas kontextu
  ton(c, o, t, typ, f, v, d, nab = .005, f2) { const s = c.createOscillator(), g = c.createGain(); s.type = typ; s.frequency.setValueAtTime(f, t); if (f2) s.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + nab); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(o); s.start(t); s.stop(t + d + .03); },
  zahraj(c, o, [, n, f, v, d], t) {
    const T = (...a) => this.ton(c, o, t, ...a);
    if (n === 'sklo') { T('sine', f, v * .17, d, .003); T('sine', f * 2.76, v * .035, d * .4, .002); T('sine', f * 1.003, v * .06, d * 1.1, .003); }
    else if (n === 'kov') [[1, .16, 1, .006], [1.004, .07, 1.1, .01], [2.01, .055, .6, .004], [2.99, .03, .42, .003], [4.16, .02, .28, .002], [5.43, .012, .2, .002]].forEach(([k, s, l, nb]) => f * k < 9000 && T('sine', f * k, v * s, d * l, nb));
    else if (n === 'kal') { T('sine', f, v * .24, d, .004); T('triangle', f * 2, v * .03, d * .4, .003); T('sine', f * 5.4, v * .02, .07, .002); }
    else if (n === 'spev') { const g = c.createGain(); g.gain.value = 1; T('triangle', f / 2, v * .16, d * 1.25, .09); T('sine', f / 2 * 1.005, v * .14, d * 1.25, .12); }
    else if (n === 'hlb') { T('sine', f, v * .5, d + .5, .09); T('sine', f * 2, v * .2, d + .3, .12); T('triangle', f * 3, v * .035, d, .2); }
    else if (n === 'uder') { T('sine', f * 2.6, v * .62, d, .004, f * .8); this.sum(c, o, t, .5, 420, 110, v * .5); this.sum(c, o, t, 1.3, 2600, 700, v * .07); }
    else if (n === 'vzduch') this.sum(c, o, t, d, f[0] * 2, f[1] * 2, v * .2, 1);
    else if (n === 'pad') { const l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.Q.value = .4; l.frequency.setValueAtTime(420, t); l.frequency.linearRampToValueAtTime(1500, t + d * .55); l.frequency.linearRampToValueAtTime(620, t + d + .7); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .1, t + Math.min(.45, d * .4)); g.gain.setValueAtTime(v * .1, t + d * .8); g.gain.linearRampToValueAtTime(.0001, t + d + .8); l.connect(g); g.connect(o);
      for (const x of f) for (const k of [.9965, 1.0035]) { const s = c.createOscillator(); s.type = 'sawtooth'; s.frequency.value = x * k; const q = c.createGain(); q.gain.value = .3; s.connect(q); q.connect(l); s.start(t); s.stop(t + d + .85); } }
  },
  sum(c, o, t, d, f1, f2, v, vlna) { let b = c.xSum; if (!b) { b = c.xSum = c.createBuffer(1, c.sampleRate, c.sampleRate); const k = b.getChannelData(0); for (let i = 0; i < k.length; i++) k[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; l.type = 'bandpass'; l.Q.value = .9; l.frequency.setValueAtTime(f1, t); l.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (vlna ? d * .82 : .008)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l); l.connect(g); g.connect(o); s.start(t, Math.random() * .5); s.stop(t + d + .02); },
  retaz(c, ciel) { // suchý zvuk + veľký chladný priestor + jemný kompresor
    const v = c.createGain(), dry = c.createGain(), wet = c.createGain(), cv = c.createConvolver(), k = c.createDynamicsCompressor(), n = Math.floor(c.sampleRate * 2.4), b = c.createBuffer(2, n, c.sampleRate); dry.gain.value = .78; wet.gain.value = .5; k.threshold.value = -12; k.ratio.value = 3.5; k.knee.value = 8;
    for (let j = 0; j < 2; j++) { const d = b.getChannelData(j); let p = 0; for (let i = 0; i < n; i++) { p = p * .62 + (Math.random() * 2 - 1) * .38; d[i] = p * Math.exp(-i / (c.sampleRate * .62)) * Math.min(1, i / 400); } } cv.buffer = b;
    v.connect(dry); dry.connect(k); v.connect(cv); cv.connect(wet); wet.connect(k); k.connect(ciel); return v;
  },
  hlas() { return Zvuk.on ? (Rezim.tmavy() ? .55 : .85) : 0; },
  odomkni() { try { if (!Zvuk.on || typeof window === 'undefined') return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; if (!this.c) this.c = new C(); if (this.c.state !== 'running') { const p = this.c.resume(); if (p) p.catch(() => {}); } } catch (e) { this.c = null; } },
  nachystaj() { this.odomkni(); try { if (this.c && !this.vst) { this.von = this.c.createGain(); this.von.gain.value = this.hlas(); this.von.connect(this.c.destination); this.vst = this.retaz(this.c, this.von); } } catch (e) { this.vst = null; } },
  hraj(t0) { this.t0 = t0; this.noty = this.rozpis(); this.i = 0; clearInterval(this.cas); if (!Zvuk.on) return; this.cas = setInterval(() => this.krok(), 90); this.krok(); },
  krok() {
    const t = (performance.now() - this.t0) / 1000; if (t > 14 || !this.noty) { clearInterval(this.cas); return; } if (this.c && !this.vst) this.nachystaj(); const hra = this.vst && this.c.state === 'running';
    let q = 0; while (q < 6 && this.i < this.noty.length && this.noty[this.i][0] < t + 1.1) { const n = this.noty[this.i]; if (!hra) { if (n[0] > t) return; this.i++; continue; } this.i++; if (n[0] < t - .06) continue; q++; try { this.zahraj(this.c, this.vst, n, this.c.currentTime + Math.max(.01, n[0] - t)); } catch (e) { /* tón sa vynechá */ } }
  },
  stop(s = .4) { clearInterval(this.cas); this.noty = null; const c = this.c, v = this.von; this.c = this.vst = this.von = null; if (!c) return; try { if (v) { v.gain.setValueAtTime(v.gain.value, c.currentTime); v.gain.linearRampToValueAtTime(0, c.currentTime + s); } setTimeout(() => { try { c.close(); } catch (e) { /* zavretý */ } }, s * 1000 + 80); } catch (e) { /* nič */ } },
};
/* ============ Zvuky X ============
   Matný kov, sklo a hlbší spodok. Rovnaké úlohy a dĺžky ako bežné zvuky, zaklad = bežný zvuk, ktorý ich zastúpi na iPhone v režime súborov. */
const XZvuk = {
  M: { tap: 'x-tap', tuk: 'x-tap', whoosh: 'x-whoosh', strana: 'x-whoosh', pop: 'x-pop', plod: 'x-pop', okno: 'x-okno', zavri: 'x-zavri', karta: 'x-karta', start: 'x-start', zaciatok: 'x-start', cink: 'x-cink', odomknutie: 'x-cink' },
  // hry majú svoje zvuky a tie sa nemenia
  plati: () => SvetomX.ma() && !(st && st.hra) && !(typeof Majak !== 'undefined' && Majak.bezi),
  meno(n) { return Object.prototype.hasOwnProperty.call(this.M, n) && this.plati() ? this.M[n] : n; },
  zahraj(n) { this.povodne(this.M[n] || n); },
  zapoj() { const p = this.povodne = Zvuk.hraj; Zvuk.hraj = Zvuk.play = (n, krok) => { if (XPrechod.bezi) return; return p(this.meno(n), krok); }; }, // počas premeny hrá len jej hudba
  // zvuky sa nakreslia vopred po jednom vo voľných chvíľach
  vopred() { if (this.hot || !Zvuk.on || typeof AudioBuffer !== 'function') return; this.hot = 1; const R = ZvukDielna.R, rad = Object.keys(R).filter(n => /^x-/.test(n)).flatMap(n => Array.from({ length: R[n].v }, (_, k) => [n, k])), pokoj = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 60), dalej = () => { if (XPrechod.bezi) { setTimeout(dalej, 1500); return; } const x = rad.shift(); if (!x) return; try { const z = R[x[0]]; if (!z.bufy[x[1]]) { const d = ZvukDielna.kresli(...x), b = new AudioBuffer({ length: d.length, sampleRate: ZvukDielna.SR, numberOfChannels: 1 }); b.getChannelData(0).set(d); z.bufy[x[1]] = b; } } catch (e) { return; } pokoj(dalej); }; pokoj(dalej); },
  // úvodný zvuk: až keď načítacia obrazovka odchádza (štart nezdrží); keď ho prehliadač nepustí, zaznie pri prvom ťuknutí
  uvod() {
    const u = document.getElementById('uvod'); if (!u || !document.documentElement.classList.contains('x-ocel') || !Zvuk.on || typeof MutationObserver !== 'function') return;
    const mo = new MutationObserver(() => { if (!u.classList.contains('pryc')) return; mo.disconnect(); setTimeout(() => this.uvodHraj(), 40); }); mo.observe(u, { attributes: true, attributeFilter: ['class'] });
  },
  async uvodHraj() {
    if (!Zvuk.on || document.hidden || XPrechod.bezi || !SvetomX.ma()) return; let url = '';
    try { if (Zvuk.ios) throw 0; const d = ZvukDielna.kresli('x-uvod'), n = d.length, b = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((z, i) => b.setUint8(o + i, z.charCodeAt(0))), sr = ZvukDielna.SR; s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true); for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, d[i] * 32767, true);
      url = URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })); const a = new Audio(url); a.volume = Rezim.tmavy() ? .45 : .75; await a.play(); this.uvodAko = 'hneď'; setTimeout(() => URL.revokeObjectURL(url), 6000); }
    catch (e) { if (url) URL.revokeObjectURL(url); this.uvodAko = 'čaká na ťuknutie'; document.addEventListener('click', () => setTimeout(() => { if (!Zvuk.on || !this.plati() || XPrechod.bezi || (typeof Hlas !== 'undefined' && Hlas.hovori)) return; this.uvodAko = 'po ťuknutí'; this.povodne('x-uvod'); }, 30), { capture: true, once: true }); }
  },
};
(() => {
  const { N, pridaj: P } = ZvukDielna, { C5, D5, E5, G5, A5, C6, D6, E6, G6, A6, C7 } = N, KOV = [[1, 1, 1], [2.41, .34, .55], [3.9, .13, .35], [5.6, .05, .2]], hlb = (p, t, f, v, d) => p.ton(t, d, f, v, [1, .5, .22, .08], .02, d * .8);
  P('x-tap', .16, 'tuk', { v: 4, lad: .03, drobny: 1, zaklad: 'tap' }, (p, k) => { p.mody(0, [610, 655, 585, 690][k], .75, .02, KOV); p.mody(0, 290, .7, .02, [[1, 1, 1]]); p.sklo(.003, [E6, D6, G6, C6][k], .07, .035); });
  P('x-whoosh', .62, 'bezny', { v: 3, lad: .04, drobny: 1, zaklad: 'whoosh' }, (p, k) => { p.sum(0, .34, .8, 340, 1500 + k * 180, .8, 'vlna'); hlb(p, 0, x => 118 + 62 * x, .3, .4); p.mody(.2, [G5, A5, E5][k], .2, .1, KOV); p.sklo(.23, [C6, E6, D6][k], .14, .11); });
  P('x-pop', .4, 'bezny', { v: 3, lad: .02, drobny: 1, zaklad: 'pop' }, (p, k) => { p.mody(0, [430, 480, 400][k], .6, .03, KOV); p.sklo(.03, [G5, A5, E5][k], .6, .09); p.sklo(.07, [C6, E6, C6][k], .25, .08); });
  P('x-okno', .8, 'tuk', { drobny: 1, zaklad: 'okno' }, p => { hlb(p, 0, x => 130 + 65 * x, .5, .4); p.mody(0, 480, .4, .03, KOV); p.sklo(.06, G5, .4, .16); p.sklo(.13, C6, .4, .18); });
  P('x-zavri', .5, 'tuk', { drobny: 1, zaklad: 'zavri' }, p => { p.sklo(0, C6, .3, .1); p.sklo(.06, G5, .35, .1); p.mody(.12, 330, .8, .03, KOV); hlb(p, .1, x => 170 - 60 * x, .35, .22); });
  P('x-karta', .2, 'tuk', { v: 3, lad: .03, drobny: 1, zaklad: 'karta' }, (p, k) => { p.sum(0, .06, .7, 1300 + k * 160, 3000, .9, 'vlna'); p.mody(.035, 720 + k * 50, .6, .016, KOV); });
  P('x-start', 1.4, 'sprava', { zaklad: 'start' }, p => { p.sum(0, .3, .35, 300, 1600, .8, 'vlna'); hlb(p, .02, 131, .35, .8); [[.16, G5], [.3, C6], [.44, E6]].forEach(([t, f], i) => { p.mody(t, f, .4 + i * .08, .2, KOV); p.sklo(t, f, .3, .26); }); });
  // odomknutie: tri oceľové závory a čistý akord
  P('x-cink', 1.9, 'sprava', { zaklad: 'cink' }, p => { [0, .09, .18].forEach((t, i) => { p.mody(t, 340 + i * 70, .6, .024, KOV); p.sum(t, .02, .25, 2200, 1400, 1.2); }); hlb(p, .24, 98, .5, 1.2); [[.28, C5], [.34, G5], [.42, D6], [.5, E6]].forEach(([t, f]) => { p.mody(t, f, .34, .3, KOV); p.sklo(t, f, .22, .34); }); });
  // úvod: hlboký vesmír, dve pierka sa skrížia (kov) a hviezda v strede zasvieti (sklo)
  P('x-uvod', 2.3, 'sprava', { oslava: 1, zaklad: 'start' }, p => { hlb(p, 0, x => 65 + 33 * Math.min(1, x * 2), .7, 1.9); hlb(p, 0, x => 98 + 33 * Math.min(1, x * 2), .4, 1.9); p.sum(0, .42, .5, 260, 1800, .8, 'vlna'); p.mody(.3, G5 / 2, .5, .22, KOV); p.mody(.4, C5, .5, .3, KOV); [[.46, G5, .4], [.52, C6, .42], [.6, E6, .36], [.72, G6, .22]].forEach(([t, f, v]) => { p.sklo(t, f, v, .42); p.mody(t, f, v * .4, .34, KOV); }); });
})();
SvetomX.cast('prechod', {
  hraj() { return XPrechod.hraj(); }, // „Pozrieť premenu na Svetom X“ na stránke Svetom X v paneli rodiča
  na: {
    zapnute() { if (st.faza === 'rodicX') { clearTimeout(XPrechod.cak); XPrechod.hraj(); } else if (st.faza === 'appka' && st.view === 'domov') XPrechod.cakaj(); },
    obrazovka(view) { if (SvetomX.ma() && !XZvuk.hot) setTimeout(() => XZvuk.vopred(), 2500); // počas premeny čakajú, nech ju nič nebrzdí
      if (view === 'domov' && SvetomX.prechodCaka()) XPrechod.cakaj(); },
  },
  klik(akcia) { if (akcia === 'hraj') XPrechod.hraj(); },
});
XZvuk.zapoj();
if (typeof document !== 'undefined' && document.addEventListener) {
  // zvuk pre hudbu sa musí odomknúť v samotnom ťuknutí, ktoré premenu spúšťa
  ['click', 'keydown'].forEach(t => document.addEventListener(t, () => { if (!XPrechod.bezi && !XHudba.c && ((st.faza === 'rodicX' && typeof event !== 'undefined' && event.target && event.target.closest && event.target.closest('#x-form, [data-rp-x]')) || (st.faza === 'appka' && SvetomX.prechodCaka()))) XHudba.odomkni(); }, { capture: true, passive: true }));
  try { XZvuk.uvod(); } catch (e) { /* bez úvodného zvuku */ }
}

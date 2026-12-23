/* 5.3 Cesta mesiaca v noci: kresba scény a prechod do nej (obrazovku skladá DedCesta.html v 27-dedinka-cesta.js, štýly 62c-dedinka-cesta-noc.css).
   Cesta ide zdola nahor: začína pri dedinke pod kopcami, stúpa oblohou pomedzi oblaky a lampáše a končí pri veľkom žiariacom mesiaci.
   Svetlo ide od mesiaca zhora: horné hrany sú svetlejšie, tiene padajú nadol. Hore je všetko ďalej, preto užšie a menšie.
   Súradnice: šírka 400, výška podľa počtu zastávok; zastávky (HTML tlačidlá) sa kladú v percentách tých istých súradníc. */
const DedCestaNoc = {
  W: 400,
  // body cesty: [0] = brána v dedinke, [1..n] = zastávky, [n+1] = pod mesiacom
  rozlozenie(n) {
    const R = 124, TOP = 520, ys = i => TOP + (n - i) * R;
    const xs = i => 200 + 94 * Math.sin(i * .92 + .35) * Math.min(1, (n - i) / 2.6);
    const body = [[200, ys(1) + 214]];
    for (let i = 1; i <= n; i++) body.push([+xs(i).toFixed(1), ys(i)]);
    body.push([200, 372]);
    return { n, body, H: body[0][1] + 200, mes: [200, 236], zem: body[0][1] };
  },
  sirka: k => 46 - k * .82, // šírka cesty v úseku k (dole široká, hore pri mesiaci úzka)
  // hladký úsek k (z bodu k do k+1), Catmull-Rom
  usek(b, k) {
    const p0 = b[Math.max(0, k - 1)], p1 = b[k], p2 = b[k + 1], p3 = b[Math.min(b.length - 1, k + 2)], f = v => v.toFixed(1);
    return `M${f(p1[0])} ${f(p1[1])}C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  },
  rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; },
  // ---------- mesiac: teplý žiarivý kotúč s krátermi, bez tmavého obrysu a tieňa (5.16: s tmavým okrajom a cestou až po spodok vyzeral ako panvica) ----------
  mesiac([x, y]) {
    const kr = [[-40, -30, 19], [30, -50, 11], [42, 10, 23], [-18, 42, 14], [-58, 18, 8], [8, -8, 7], [66, -18, 6], [-2, 76, 9], [-70, -12, 5], [22, 60, 6]];
    const krater = ([a, b, r]) => `<g transform="translate(${a} ${b})"><ellipse rx="${r}" ry="${(r * .86).toFixed(1)}" fill="#F0D48C" opacity=".75"/>
      <path d="M${-r * .9} ${-r * .1}a${r} ${r * .86} 0 0 1 ${r * 1.7} ${-r * .48}" fill="none" stroke="#D2A851" stroke-width="${Math.max(1.4, r * .16).toFixed(1)}" stroke-linecap="round" opacity=".5"/>
      <path d="M${r * .85} ${r * .22}a${r} ${r * .86} 0 0 1 ${-r * 1.55} ${r * .52}" fill="none" stroke="#FFFBE8" stroke-width="${Math.max(1.2, r * .13).toFixed(1)}" stroke-linecap="round" opacity=".9"/></g>`;
    return `<g class="ct-mesiac" transform="translate(${x} ${y})">
      <circle r="106" fill="url(#ctn-mes)" stroke="#FFF9E2" stroke-width="3"/>
      ${kr.map(krater).join('')}
      <g fill="#E6C06A" opacity=".5"><circle cx="-30" cy="8" r="2.2"/><circle cx="-8" cy="-62" r="1.8"/><circle cx="54" cy="-60" r="2"/><circle cx="-44" cy="62" r="1.6"/><circle cx="70" cy="40" r="1.8"/><circle cx="-80" cy="-40" r="1.5"/><circle cx="12" cy="26" r="1.6"/></g>
      <path d="M-84 -40a96 96 0 0 1 58 -58" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      <path d="M-14 -94a96 96 0 0 1 14 -2" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".75"/></g>`;
  },
  // žiara za mesiacom (kreslí sa pred cestou, mesiac až po nej); keď je cesta prejdená, svieti ďalej do noci
  ziara([x, y], cil) {
    return `<g transform="translate(${x} ${y})">${cil ? '<circle r="560" fill="url(#ctn-halo)"/>' : ''}<circle r="360" fill="url(#ctn-halo)"/><circle r="190" fill="url(#ctn-halo2)"/>
      <g fill="none" stroke="#EFE6FF"><circle r="152" stroke-width="2.5" opacity=".22" stroke-dasharray="1 14" stroke-linecap="round"/><circle r="184" stroke-width="1.5" opacity=".12"/></g></g>`;
  },
  // ---------- jemný pohyb (5.16): dýchajúca žiara a pár blikajúcich hviezd sú samostatné prvky ZA kresbou. Mení sa len priehľadnosť, preto sa nič
  // neprekresľuje. V samotnej kresbe (SVG) sa nesmie nič stále hýbať: jediný pohyb ju prekreslí celú 60-krát za sekundu (predtým 189 pohybov, 19 snímok/s). ----------
  svetla(sc) {
    const p = (x, y) => `left:${(x / this.W * 100).toFixed(1)}%;top:${(y / sc.H * 100).toFixed(2)}%`, [mx, my] = sc.mes, r = this.rnd(23);
    const bod = [[-150, -70, 22], [146, -96, 17], [160, 60, 24], [-140, 96, 15]].map(([a, b, v]) => [mx + a, my + b, v]);
    for (let i = 0; i < 9; i++) { const y = 720 + i * 330 + r() * 120, st = this.cestaX(sc.body, y) > 200 ? -1 : 1; bod.push([200 + st * (105 + r() * 70), y, 13 + r() * 9]); }
    return `<i class="ct-dych${sc.cil ? ' cil' : ''}" style="${p(mx, my)}" aria-hidden="true"></i>` + bod.map(([x, y, v], i) => `<svg class="ct-iskra" style="${p(x, y)};--v:${v.toFixed(0)}px;--d:-${(i * 1.13).toFixed(1)}s" viewBox="-6 -6 12 12" aria-hidden="true"><path d="M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6z" fill="#FFF6D2"/></svg>`).join('');
  },
  // papierový lampáš, ktorý sa vznáša (hore na oblohe)
  lampas(x, y, s, farba, d) {
    const [f, t] = farba;
    return `<g><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})">
      <circle cy="-4" r="34" fill="url(#ctn-lamp)"/>
      <path d="M0 -40v-12" stroke="#120F33" stroke-width="1.6" fill="none"/>
      <rect x="-7" y="-26" width="14" height="5" rx="1.5" fill="#3A2F5E" stroke="#120F33" stroke-width="2"/>
      <path d="M-13 -21c-6 8-6 26 0 34h26c6-8 6-26 0-34z" fill="${f}" stroke="#120F33" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-5 -21c-3 8-3 26 0 34M5 -21c3 8 3 26 0 34" fill="none" stroke="${t}" stroke-width="1.6" opacity=".8"/>
      <ellipse cx="0" cy="-3" rx="6" ry="9" fill="#FFF6C9" opacity=".85"/>
      <path d="M-10 -17c-3 6-3 16-1 22" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      <rect x="-7" y="13" width="14" height="5" rx="1.5" fill="#3A2F5E" stroke="#120F33" stroke-width="2"/>
      <path d="M0 18v9" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/><circle cy="29" r="2.4" fill="${t}" stroke="#120F33" stroke-width="1.2"/></g></g>`;
  },
  // stojaci lampáš pri ceste dole na kopcoch (kresba lampy z dedinky) so žiarou a svetelnou škvrnou na zemi
  lampaZem(x, y, s, smer) {
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><ellipse cx="${(-smer * 16 * s).toFixed(1)}" cy="2" rx="${(46 * s).toFixed(1)}" ry="${(12 * s).toFixed(1)}" fill="#FFD873" opacity=".22"/>
      <circle cy="${(-58 * s).toFixed(1)}" r="${(40 * s).toFixed(1)}" fill="url(#ctn-lamp)"/></g>${dedinkaVec('lampa', { x: +x.toFixed(1), y: +y.toFixed(1), s, zrkadlo: smer > 0 })}`;
  },
  svetluska(x, y) { return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="11" fill="url(#ctn-sv)"/><circle r="1.9" fill="#FBFFD9"/></g>`; },
  // kopec: mäkký vlnitý hrebeň cez celú šírku (aj mimo stĺpca, na počítači); horná hrana osvetlená mesiacom, na svahu tmavšie škvrny a steblá
  kopec(y, amp, f, seed, hrana) {
    const v = x => y - amp * (.55 * Math.sin(x / 190 + seed) + .3 * Math.sin(x / 77 + seed * 1.7) + .15 * Math.sin(x / 33 + seed * 2.9));
    let d = ''; for (let x = -900; x <= 1300; x += 16) d += (d ? 'L' : 'M') + x + ' ' + v(x).toFixed(1);
    const r = this.rnd(seed * 31 + 5); let tex = '';
    for (let i = 0; i < 26; i++) { const x = -500 + r() * 1400, yy = v(x) + 14 + r() * amp * 1.6, w = 18 + r() * 40;
      tex += i % 3 ? `<path d="M${(x - 4).toFixed(0)} ${yy.toFixed(0)}q1 -4 -1 -7M${x.toFixed(0)} ${yy.toFixed(0)}q0 -5 1 -9M${(x + 4).toFixed(0)} ${yy.toFixed(0)}q-1 -4 2 -6" stroke="#0E0B2C" stroke-width="1.5" fill="none" opacity=".3"/>`
        : `<ellipse cx="${x.toFixed(0)}" cy="${yy.toFixed(0)}" rx="${w.toFixed(0)}" ry="${(w * .22).toFixed(1)}" fill="#0E0B2C" opacity=".12"/>`; }
    return { v, svg: `<path d="${d}V${y + 1200}H-900z" fill="${f}" stroke="#120F33" stroke-width="2.6"/><path d="${d}" fill="none" stroke="${hrana}" stroke-width="4" opacity=".5" transform="translate(0 3.5)"/><g stroke-linecap="round">${tex}</g>` };
  },
  // nočný oblak: vankúše s tmavým obrysom, zospodu tieň, zhora odlesk mesiaca
  oblak(x, y, s, k) {
    const T = [[[-52, 4, 24], [-20, -12, 32], [18, -6, 28], [48, 6, 20]], [[-40, 2, 22], [-8, -14, 30], [28, -2, 24]], [[-58, 6, 18], [-30, -6, 26], [4, -16, 30], [38, -4, 24], [64, 8, 16]]][k % 3];
    const dno = 22, lx = T[0][0] - T[0][2] + 6, px = T[T.length - 1][0] + T[T.length - 1][2] - 6, kr = (o, fill, extra = '') => T.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r + o}" fill="${fill}"${extra}/>`).join('') + `<rect x="${lx - o}" y="0" width="${px - lx + 2 * o}" height="${dno + o}" rx="${10 + o}" fill="${fill}"/>`;
    const lesk = T.map(([a, b, r]) => `<path d="M${(a - r * .72).toFixed(1)} ${(b - r * .3).toFixed(1)}A${r - 5} ${r - 5} 0 0 1 ${(a + r * .2).toFixed(1)} ${(b - r * .78).toFixed(1)}" fill="none" stroke="#B4AEF2" stroke-width="4" stroke-linecap="round" opacity=".75"/>`).join('');
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})"><ellipse cx="4" cy="${dno + 12}" rx="${(px - lx) / 2 + 10}" ry="7" fill="#0B0926" opacity=".25"/>${kr(3, '#120F33')}${kr(0, '#4F4A98')}
      <rect x="${lx}" y="6" width="${px - lx}" height="${dno - 6}" rx="8" fill="#3E3982"/>${lesk}</g>`;
  },
  // x cesty v danej výške (na rozostavenie stromov mimo cesty)
  cestaX(b, y) { for (let i = 1; i < b.length; i++) { const p = b[i - 1], q = b[i]; if (y <= p[1] && y >= q[1]) return p[0] + (q[0] - p[0]) * (p[1] - y) / (p[1] - q[1] || 1); } return 200; },
  // ---------- celá scéna ----------
  svg(sc, plne) { // plne(k) = 0..1, koľko z úseku k je prejdené
    const { body: b, H, zem: G, n } = sc, r = this.rnd(7), f1 = v => v.toFixed(1);
    // hviezdy po celej oblohe, niektoré trblietavé; dve súhvezdia a padajúce hviezdy
    let hv = '';
    for (let i = 0; i < 360; i++) {
      const y = 20 + r() * (G - 560), x = i % 3 ? -120 + r() * 640 : -700 + r() * 1800, dm = Math.hypot(x - sc.mes[0], y - sc.mes[1]); if (dm < 150) continue;
      const v = r(), c = v < .7 ? '#FFF8DE' : '#D9D3FF';
      hv += i % 11 === 0 ? `<path transform="translate(${f1(x)} ${f1(y)}) scale(${(.6 + v * .7).toFixed(2)})" d="M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6z" fill="${c}"/>`
        : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${(.6 + v * 1.6).toFixed(1)}" fill="${c}" opacity="${(.4 + v * .55).toFixed(2)}"/>`;
    }
    const suhv = (x0, y0, s, pts) => `<g transform="translate(${x0} ${y0}) scale(${s})"><path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="#CFC8FF" stroke-width="1.2" stroke-dasharray="3 4" opacity=".45"/>${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2.6 : 3.3}" fill="#FFF8DE"/><circle cx="${x}" cy="${y}" r="7" fill="#FFF8DE" opacity=".15"/>`).join('')}</g>`;
    const padajuca = (x, y, k) => `<g transform="translate(${x} ${y}) rotate(${k})"><path d="M0 0h-70" stroke="url(#ctn-chvost)" stroke-width="3" stroke-linecap="round"/><path d="M0 -4Q.8 -.8 4 0Q.8 .8 0 4Q-.8 .8 -4 0Q-.8 -.8 0 -4z" fill="#FFF8DE"/></g>`;
    hv += suhv(-10, 1180, 1, [[0, 0], [38, -8], [70, 6], [96, 2], [104, 34], [146, 40], [150, 6]]) + suhv(300, 2350, .9, [[0, 0], [30, 22], [58, 4], [86, 26], [116, 8]]) + suhv(-30, 3040, .85, [[0, 30], [26, 0], [60, 14], [44, 50]]);
    hv += padajuca(360, 900, 158) + padajuca(70, 1980, 22) + padajuca(390, 2780, 150);
    // mliečna dráha: jemné fialové a modré opary naprieč oblohou
    const opar = [[200, 1500, 520, 120, -18, '#8C7CFF'], [180, 2650, 560, 110, 14, '#6FB3FF'], [220, 3500, 480, 90, -10, '#B58CFF']].map(([x, y, rx, ry, a, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="url(#ctn-opar)"/>`).join('');
    // oblaky: po stranách cesty; pod niektorými zastávkami prechádza cesta ponad oblak
    let ob = '';
    for (let y = 820, k = 0; y < G - 760; y += 410, k++) {
      const vlavo = k % 2 === 0, x = vlavo ? 20 + r() * 50 : 320 + r() * 60, s = .95 + r() * .45;
      ob += `<g>${this.oblak(x, y, s, k)}</g>`;
      ob += `<g opacity=".75">${this.oblak(vlavo ? 600 + r() * 120 : -220 - r() * 120, y - 160, 1.3, k + 1)}</g>`;
    }
    [9, 16, 23].forEach((i, k) => { const [x, y] = b[i]; ob += `<g>${this.oblak(x + 6, y + 62, 1.15 - k * .08, k + 2)}</g>`; });
    // vznášajúce sa lampáše: na strane oproti ohybu cesty
    const FARBY = [['#FF9E6B', '#E0603A'], ['#FFC85A', '#D9990B'], ['#FF8FB1', '#D9577F'], ['#9FD3FF', '#4C7DFF']];
    let let_ = '';
    for (let i = 5; i < n - 1; i += 3) { const [x, y] = b[i], st = x > 200 ? -1 : 1; let_ += this.lampas(x + st * (88 + r() * 30), y - 50 - r() * 40, .95 - i * .008, FARBY[i % 4], (r() * 3).toFixed(1)); }
    // kopce (vzadu menšie a modrejšie), stromy na hrebeňoch mimo cesty, domčeky dedinky
    const K = [this.kopec(G - 600, 62, 'var(--dv-kopec1)', 2, '#8A95DE'), this.kopec(G - 450, 52, 'var(--dv-kopec2)', 5, '#86A9DA'), this.kopec(G - 300, 40, 'var(--dv-kopec3)', 9, '#8FCBC4')];
    const stromy = (kp, s0, pocet, seed, druh) => { const q = this.rnd(seed); let o = '';
      for (let i = 0; i < pocet; i++) { const x = -520 + q() * 1440, y = kp.v(x) + 10 + q() * 26; if (Math.abs(x - this.cestaX(b, y)) < 46 + s0 * 30) continue;
        o += dedinkaVec(druh[i % druh.length], { x: +f1(x), y: +f1(y), s: +(s0 * (.85 + q() * .3)).toFixed(2), zrkadlo: q() > .5 }); } return o; };
    const hmla = y => `<rect x="-900" y="${y}" width="2200" height="150" fill="url(#ctn-hmla)"/>`;
    const krajina = K[0].svg + stromy(K[0], .42, 26, 3, ['smrek', 'smrek', 'gulaty']) + hmla(G - 560) + K[1].svg + stromy(K[1], .55, 20, 4, ['smrek', 'breza', 'smrek'])
      + dedinkaVec('chalupka', { x: 52, y: +f1(K[1].v(52) + 40), s: .52 }) + dedinkaVec('vezicka', { x: 352, y: +f1(K[1].v(352) + 44), s: .5, zrkadlo: true })
      + hmla(G - 410) + K[2].svg + stromy(K[2], .68, 14, 6, ['smrek', 'gulaty', 'smrek', 'jablon']) + dedinkaVec('hrib', { x: 468, y: +f1(K[2].v(468) + 50), s: .6 }) + dedinkaVec('chalupka', { x: -60, y: +f1(K[2].v(-60) + 52), s: .62, zrkadlo: true }) + hmla(G - 250);
    const Z = this.kopec(G - 120, 20, 'var(--dv-zem)', 11, '#86C9AE');
    const popredie = dedinkaVec('plot', { x: 92, y: G + 6, s: .7 }) + dedinkaVec('plot', { x: 310, y: G + 6, s: .7, zrkadlo: true })
      + dedinkaVec('chalupka', { x: 46, y: G + 92, s: .92 }) + dedinkaVec('domov', { x: 356, y: G + 104, s: .72, zrkadlo: true }) + dedinkaVec('smrek', { x: -46, y: G + 70, s: 1.05 }) + dedinkaVec('smrek', { x: 458, y: G + 64, s: 1.1, zrkadlo: true })
      + dedinkaVec('kvety', { x: 138, y: G + 120, s: .7 }) + dedinkaVec('ker', { x: 266, y: G + 128, s: .74, zrkadlo: true }) + dedinkaVec('tulipany', { x: 150, y: G + 176, s: .66 }) + dedinkaVec('kvety', { x: 262, y: G + 184, s: .62, zrkadlo: true });
    const lampy = [1, 2, 3].map(i => { const [x, y] = b[i], st = x > 200 ? -1 : 1; return this.lampaZem(x + st * (42 - i * 2), y + 16, .62 - i * .04, st); }).join('') + this.lampaZem(150, G + 40, .72, 1) + this.lampaZem(250, G + 40, .72, -1);
    let sv = ''; for (let i = 0; i < 26; i++) { const y = G - 600 + r() * 780, x = -60 + r() * 520; sv += this.svetluska(x, y); }
    for (let i = 4; i < 12; i++) { const [x, y] = b[i]; sv += this.svetluska(x + (r() - .5) * 150, y + (r() - .5) * 70); }
    // cesta: tieň, obrys, kameň, svetlá hrana zhora, dlažba; prejdená časť zlatá so žiarou
    const U = [{ d: `M200 ${G + 108}L${b[0][0]} ${b[0][1]}`, w: 50, p: plne(0) > 0 ? 1 : 0 }].concat(Array.from({ length: n + 1 }, (_, k) => ({ d: this.usek(b, k), w: this.sirka(k), p: plne(k) })));
    const vrstva = (fn) => U.map(u => fn(u.d, u.w, u.p)).join('');
    const zlata = (d, w, p, sir, farba, op, pos = '') => { return p > 0 ? `<path d="${d}"${pos} pathLength="1" stroke-dasharray="${p >= 1 ? '1 0' : p.toFixed(3) + ' 1'}" stroke="${farba}" stroke-width="${f1(sir)}" opacity="${op}"/>` : ''; };
    const cesta = `<g fill="none" stroke-linecap="round">
      ${vrstva((d, w) => `<path d="${d}" stroke="#B9B0FF" stroke-width="${f1(w + 40)}" opacity=".07"/>`)}
      ${vrstva((d, w) => `<path d="${d}" stroke="#0B0926" stroke-width="${f1(w + 12)}" opacity=".35" transform="translate(0 6)"/>`)}
      ${vrstva((d, w) => `<path d="${d}" stroke="#120F33" stroke-width="${f1(w + 6)}"/>`)}
      ${vrstva((d, w) => `<path d="${d}" stroke="#5C579E" stroke-width="${f1(w)}"/>`)}
      ${vrstva((d, w) => `<path d="${d}" stroke="#8F8AD8" stroke-width="${f1(w * .42)}" opacity=".6" transform="translate(-2 -3)"/>`)}
      ${vrstva((d, w, k) => zlata(d, w, k, w + 24, '#FFD873', .14))}
      ${vrstva((d, w, k) => zlata(d, w, k, w + 12, '#FFD873', .22))}
      ${vrstva((d, w, k) => zlata(d, w, k, w - 4, '#F5BE3C', 1))}
      ${vrstva((d, w, k) => zlata(d, w, k, w * .4, '#FFF0B0', .8, ' transform="translate(-2 -3)"'))}
      <g stroke-linecap="butt">${vrstva((d, w) => `<path d="${d}" stroke="#0E0B2C" stroke-width="${f1(w - 3)}" stroke-dasharray="2 ${f1(15 - w * .05)}" opacity=".2"/>`)}</g>
    </g>`;
    let isk = ''; for (let i = 6; i < n; i++) { const [x, y] = b[i], [x2, y2] = b[i + 1]; for (let j = 0; j < 3; j++) { const t = r(), st = r() > .5 ? 1 : -1, w = this.sirka(i) / 2 + 8 + r() * 14; isk += `<path transform="translate(${f1(x + (x2 - x) * t + st * w)} ${f1(y + (y2 - y) * t)}) scale(${(.35 + r() * .35).toFixed(2)})" d="M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6z" fill="#FFF6D2"/>`; } }
    const brana = dedinkaVec('obluk', { x: b[0][0], y: b[0][1] + 6, s: 1.15 });
    return `<svg class="ct-scena-svg dv-nocny" viewBox="0 0 ${this.W} ${H}" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs>
        <radialGradient id="ctn-halo"><stop offset=".26" stop-color="#FFF3CF" stop-opacity=".62"/><stop offset=".4" stop-color="#E3CBFF" stop-opacity=".36"/><stop offset=".68" stop-color="#A48CFF" stop-opacity=".14"/><stop offset="1" stop-color="#7E6FE0" stop-opacity="0"/></radialGradient>
        <radialGradient id="ctn-halo2"><stop offset=".5" stop-color="#FFF8E0" stop-opacity=".62"/><stop offset="1" stop-color="#F3E4FF" stop-opacity="0"/></radialGradient><radialGradient id="ctn-sv"><stop offset="0" stop-color="#F3FFA8" stop-opacity=".7"/><stop offset=".4" stop-color="#E6FF8C" stop-opacity=".22"/><stop offset="1" stop-color="#E6FF8C" stop-opacity="0"/></radialGradient>
        <radialGradient id="ctn-mes" cx=".4" cy=".36" r=".7"><stop offset="0" stop-color="#FFFEF4"/><stop offset=".55" stop-color="#FFF2C6"/><stop offset="1" stop-color="#F3D27E"/></radialGradient>
        <radialGradient id="ctn-opar"><stop offset="0" stop-color="#9A8CFF" stop-opacity=".2"/><stop offset=".6" stop-color="#7C9CFF" stop-opacity=".07"/><stop offset="1" stop-color="#7C9CFF" stop-opacity="0"/></radialGradient>
        <linearGradient id="ctn-chvost" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-70" y2="0"><stop offset="0" stop-color="#FFF8DE"/><stop offset="1" stop-color="#FFF8DE" stop-opacity="0"/></linearGradient>
        <linearGradient id="ctn-hmla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A99CFF" stop-opacity="0"/><stop offset=".7" stop-color="#A99CFF" stop-opacity=".13"/><stop offset="1" stop-color="#A99CFF" stop-opacity="0"/></linearGradient>
        <radialGradient id="ctn-lamp"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".75"/><stop offset=".45" stop-color="#FFD873" stop-opacity=".28"/><stop offset="1" stop-color="#FFD873" stop-opacity="0"/></radialGradient>
      </defs>
      <g class="ct-opar">${opar}</g><g class="ct-hviezdy">${hv}</g>
      ${this.ziara(sc.mes, sc.cil)}
      ${ob}
      <g stroke-linejoin="round" stroke-linecap="round">${krajina}${Z.svg}</g>
      ${let_}
      ${cesta}<g>${isk}</g>
      ${this.mesiac(sc.mes)}<circle cx="${sc.mes[0]}" cy="${sc.mes[1] + 124}" r="86" fill="url(#ctn-halo2)" opacity=".8"/>
      ${this.oblak(sc.mes[0] - 78, sc.mes[1] + 122, 1.02, 0)}${this.oblak(sc.mes[0] + 84, sc.mes[1] + 126, .96, 2)}${this.oblak(sc.mes[0] + 4, sc.mes[1] + 146, .72, 1)}
      <g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(200 ${G + 120})"><ellipse rx="78" ry="24" fill="#0B0926" opacity=".3" transform="translate(0 6)"/><circle r="60" fill="url(#ctn-lamp)" opacity=".7" transform="scale(1.3 .5)"/><ellipse rx="74" ry="22" fill="#A9A2DE" stroke="#120F33" stroke-width="3"/><ellipse rx="30" ry="8" fill="#F5BE3C" stroke="#120F33" stroke-width="2.4"/><path d="M-22 -3a30 8 0 0 1 24 -5" fill="none" stroke="#FFF0B0" stroke-width="2.4" stroke-linecap="round"/><ellipse rx="56" ry="15" fill="none" stroke="#6E68B0" stroke-width="2" stroke-dasharray="10 6" opacity=".7"/><path d="M-66 -8a74 22 0 0 1 70 -14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/></g>${popredie}${brana}${lampy}</g>
      <g class="ct-svetlusky">${sv}</g>
    </svg>`;
  },
  prechodHviezdy() { const r = this.rnd(11); let o = ''; for (let i = 0; i < 90; i++) { const v = r(); o += `<circle cx="${(r() * 100).toFixed(1)}" cy="${(r() * 140).toFixed(1)}" r="${(.12 + v * .3).toFixed(2)}" fill="${v < .7 ? '#FFF8DE' : '#D9D3FF'}" opacity="${(.45 + v * .5).toFixed(2)}"/>`; } return o; },
  // ---------- prechod: pohľad sa posunie nahor do noci, vyjde mesiac ----------
  prechod(akcia) {
    if (Prechod.bezi) return; Prechod.bezi = true;
    let e; try {
      e = document.createElement('div'); e.className = 'ct-prechod'; e.setAttribute('aria-hidden', 'true');
      e.innerHTML = `<div class="ctp-noc"><svg class="ctp-hv" viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice">${this.prechodHviezdy()}</svg><div class="ctp-mes"><svg viewBox="-120 -120 240 240"><defs><radialGradient id="ctp-zar"><stop offset=".45" stop-color="#FFE9A0" stop-opacity=".55"/><stop offset="1" stop-color="#B7A6FF" stop-opacity="0"/></radialGradient></defs><circle r="118" fill="url(#ctp-zar)"/><circle r="62" fill="#FFF3CF" stroke="#FFF9E2" stroke-width="3"/><ellipse cx="-20" cy="-16" rx="12" ry="10" fill="#EDCB78" opacity=".8"/><ellipse cx="24" cy="8" rx="15" ry="13" fill="#EDCB78" opacity=".8"/><ellipse cx="-6" cy="30" rx="8" ry="7" fill="#EDCB78" opacity=".8"/><path d="M-50 -22a54 54 0 0 1 34 -34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></svg></div><b class="ctp-n">Cesta mesiaca</b></div>`;
      if (tiche) e.classList.add('tiche'); document.body.appendChild(e);
    } catch (x) { Prechod.bezi = false; akcia(); return; } // test bez prehliadača
    const [tz, tr] = tiche ? [180, 260] : [820, 650];
    try { (document.querySelector('main') || document.body).classList.add('ct-odchod'); } catch (x) { /* nič */ }
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('hore')));
    setTimeout(() => {
      try { (document.querySelector('main') || document.body).classList.remove('ct-odchod'); akcia(); } finally {
        setTimeout(() => { e.classList.add('prec'); setTimeout(() => { e.remove(); Prechod.bezi = false; }, tr); }, tiche ? 120 : 380);
      }
    }, tz);
  },
};

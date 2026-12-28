/* Ukážky Svetom X, 2/3: filmy Stratený maják, Premena sovy a Dedinka rastie. Rozmery sú v jednotkách návrhu 390 × 620 okolo stredu scény (s.X, s.Y, s.u). */
const XU_O = 'stroke="#120F33" stroke-linejoin="round" stroke-linecap="round"';
const XU_ZNAK = [[12500, 'xu-znak']];

/* ---------- 1. Stratený maják: svetlo zhasne, Múdra preletí pomedzi ostrovy a prinesie šesť iskier späť ---------- */
XFILMY.majak = {
  nebo: 'linear-gradient(#0C1030, #1B1A52 38%, #4A3C8C 74%, #8A63A8)',
  titulky: [[300, 'Maják zhasol.'], [4000, 'Múdra letí hľadať jeho svetlo.'], [6700, 'Na každom ostrove je jedna iskra.'], [9300, 'Šesť iskier letí domov.'], [11000, 'A svet zase svieti.'], [12900, 'Stratený maják']],
  zvuky: [[100, 'xu-melodia'], [1500, 'xu-ticho'], [3500, 'xu-vietor'], [4700, 'xu-iskra'], [5180, 'xu-iskra'], [5660, 'xu-iskra'], [6140, 'xu-iskra'], [6620, 'xu-iskra'], [7100, 'xu-iskra'], [8700, 'xu-vietor'], [10900, 'xu-svetlo'], ...XU_ZNAK],
  pozy: [[0, 900], [2300, 3000], [4300, 6100], [6900, 7900], [9400, 10300], [11100, 12000], [12900, 15000]],
  scena(s) {
    const { u, W, H } = s, X = p => s.X(p), Y = q => s.Y(q), G = (r, v) => ({ r, v }), oblak = (t, o = 1) => G([-90, -72, 180, 78], MK.oblak(0, 0, 1, o, t));
    s.hviezdy(70, 3, { po: .75, vlna: { y: 2, d: 7000 } });
    s.daj(XFilm.ziara('#C98BE0', .5), { x: W / 2, y: H, w: W * 1.5, h: H * .7 });
    // vzdialené oblaky
    for (const [x, y, w, d] of [[-.32, -150, 130, 60], [.3, -215, 100, 44], [.02, -80, 90, 34], [-.46, 40, 150, 70], [.44, 10, 140, 62]]) s.daj(oblak('2'), { x: W / 2 + x * W, y: Y(y), w: w * u, k: [[0, { x: d * u }], [15000, { x: -d * u }, 'l']] });
    // maják: v prvom obraze zhasne, v poslednom sa rozsvieti
    const lx = 0, ly = 44, mw = 420 * u, kam = s.skupina({ bod: [X(0), Y(-90)], k: [[0, { s: 1.24, y: 40 * u, o: 1 }], [3500, { s: 1, y: 0 }, 's'], [3700, { s: .98 }, 'l'], [4100, { s: .9, y: 120 * u, o: 0 }, 'i'], [8850, { s: .92, y: 60 * u, o: 0 }], [9500, { s: 1, y: 0, o: 1 }, 'v'], [12500, { s: 1.07, y: 14 * u }, 's']] });
    const lamp = [X(lx), Y(ly) + (112 - 260 - 6) * mw / 480]; // sklo lampy v kresbe ostrova
    const luc = G([0, -60, 400, 120], '<defs><linearGradient id="a"><stop stop-color="#FFF3B8" stop-opacity=".85"/><stop offset=".55" stop-color="#FFE58A" stop-opacity=".28"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></linearGradient></defs><path d="M0-5L400-60V60L0 5Z" fill="url(#a)"/>');
    const lucW = Math.max(W, H) * .8, svieti = [[1300, { o: 1 }], [2200, { o: 0 }, 's'], [10900, { o: 0 }], [11500, { o: 1 }, 'v']];
    s.daj(XFilm.ziara('#FFE27A', .8), { do: kam, x: lamp[0], y: lamp[1], w: 560 * u, k: [[0, { o: .8, s: .8 }], [1300, { o: .8, s: .8 }], [2200, { o: 0, s: .3 }, 's'], [10900, { o: 0, s: .2 }], [11700, { o: 1, s: 1.2 }, 'v']] });
    for (const [a, b, c] of [[-14, 4, 26], [166, 184, 206]]) { const e = s.daj(null, { do: kam, x: lamp[0], y: lamp[1], w: 2, h: 2, k: svieti }); s.daj(luc, { do: e, x: 1, y: 1, w: lucW, ax: 0, k: [[0, { r: a }], [2200, { r: b }, 'l'], [10900, { r: a - 12 }, 'l'], [15000, { r: c }, 'l']] }); }
    const isl = G([-10, 20, 500, 500], MK_ZIJE.majak(0)), isv = G([-10, 20, 500, 500], MK_ZIJE.majak(6)), om = { do: kam, x: X(lx), y: Y(ly), w: mw * 500 / 480, ay: .48 };
    s.daj(isl, om); s.daj(isv, { ...om, k: svieti });
    const tma = s.plocha('linear-gradient(#070920, #0C1030)', { k: [[1300, { o: 0 }], [2300, { o: .38 }, 's'], [3500, { o: .38 }], [4300, { o: 0 }, 's']] }); void tma;
    // let pomedzi ostrovy (tri vrstvy hĺbky)
    const let1 = s.skupina({ k: [[3500, { o: 0 }], [4200, { o: 1 }, 's'], [8700, { o: 1 }], [9300, { o: 0 }, 's']] }), sir = W / u;
    const ostrov = (o, t, y, w, z) => s.daj(G([-6, 20, 492, 500], MK_OSTROVY.ostrov(o, { mapa: 1 })), { do: let1, x: W / 2, y: Y(y), w: w * u, vlna: { y: 3, d: 3600, f: o * .3 }, k: [[t, { x: W / 2 + w * u * .6 }], [t + z, { x: -W / 2 - w * u * .6 }, 'l']] });
    ostrov(4, 3300, -150, 170, 7600); ostrov(0, 3000, 165, 250, 5200); ostrov(1, 5100, -120, 200, 6300); ostrov(5, 4800, 190, 280, 5000);
    // iskry z ostrovov priletia k lodi a letia s ňou
    const FAR = ['#7FE3E8', '#8FE07A', '#FFB36B', '#D8A6FF', '#BFD4FF', '#FFC533'], lod = [X(sir > 520 ? -30 : 0), Y(-10)], svt = f => G([-46, -46, 92, 92], MK.svetielko(0, 4, .9, f));
    s.daj(G([-134, -164, 252, 224], MK_ZIJE.lod()), { x: lod[0], y: lod[1], w: 236 * u, vlna: { y: 5, r: 1.6, d: 2100 },
      k: [[3600, { x: -W / 2 - 180 * u, y: 70 * u, r: 5, s: 1, o: 1 }], [5000, { x: 0, y: 0, r: 0 }, 'v'], [8500, { x: 16 * u, y: -8 * u, r: -1 }, 's'], [9500, { x: -92 * u - Math.min(120 * u, W * .1), y: -128 * u, s: .52, r: 0 }, 's'], [12500, { x: -86 * u - Math.min(120 * u, W * .1), y: -138 * u }, 's']] });
    FAR.forEach((f, i) => {
      const t = 4700 + i * 480, dx = -106 - (i % 3) * 24, dy = -20 + Math.floor(i / 3) * 40 - (i % 3) * 7, od = [W * .34 + (i % 2) * 30 * u, (i % 2 ? -110 : 140) * u], c = 9700 + i * 190, na = [lamp[0] - lod[0] + (i % 3 - 1) * 9 * u, lamp[1] - lod[1] + (i > 2 ? 8 : -4) * u], p = [-104 * u - Math.min(120 * u, W * .1) + (i % 3) * 17 * u, -66 * u + Math.floor(i / 3) * 18 * u];
      s.daj(svt(f), { x: lod[0], y: lod[1], w: 62 * u, vlna: { y: 3, d: 1500, f: i / 6 }, k: [[t, { x: od[0], y: od[1], s: 0, o: 1 }], [t + 260, { s: 1.15 }, 'p'], [t + 1050, { x: dx * u * .5, y: (dy - 60) * u, s: 1 }, 's'], [t + 1500, { x: dx * u, y: dy * u, s: .8 }, 'v'], [8600, { x: dx * u, y: dy * u }], [9500, { x: p[0], y: p[1], s: .55 }, 's'], [c, { x: p[0], y: p[1], s: .55 }], [c + 460, { x: (p[0] + na[0]) / 2, y: Math.min(p[1], na[1]) - 46 * u, s: .75 }, 's'], [c + 900, { x: na[0], y: na[1], s: .34, o: 1 }, 'i'], [c + 1150, { o: 0 }]] });
    });
    // oblaky vpredu zakryjú strih a spodok obrazu
    for (let i = 0; i < 2; i++) { const t = i ? 8450 : 3150; for (const [x, y, w, d] of [[.1, .3, 1.1, 0], [.55, .72, 1.3, 120], [-.1, .95, 1.2, 60]]) { const w2 = Math.max(W, H * .8) * w; s.daj(oblak('3', 1), { x: W / 2, y: H * y, w: w2, k: [[t + d, { x: (W + w2) * .62 + x * W * .2 }], [t + 1350 + d, { x: -(W + w2) * .62 }, 's']] }); } }
    for (const [x, w, d, t] of [[-.42, .8, 50, '3'], [.42, .9, 70, '3'], [0, .95, 90, '']]) { const w2 = Math.max(W * .7, 330 * u) * w; s.daj(oblak(t), { x: W / 2 + x * W, y: H + w2 * .1, w: w2, ay: 1, k: [[0, { x: d * u }], [15000, { x: -d * u }, 'l']] }); }
    s.znak();
  },
};

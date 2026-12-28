/* Ukážky Svetom X, 2/3: filmy Stratený maják, Premena sovy a Dedinka rastie. Rozmery sú v jednotkách návrhu 390 × 620 okolo stredu scény (s.X, s.Y, s.u). */
const XU_O = 'stroke="#120F33" stroke-linejoin="round" stroke-linecap="round"';
const XU_ZNAK = [[12500, 'xu-znak-z']];

/* ---------- 1. Stratený maják: svetlo zhasne, Múdra preletí pomedzi ostrovy a prinesie šesť iskier späť ---------- */
XFILMY.majak = {
  nebo: 'linear-gradient(#0C1030, #1B1A52 38%, #4A3C8C 74%, #8A63A8)',
  titulky: [[300, 'Maják zhasol.'], [4000, 'Múdra letí hľadať jeho svetlo.'], [6700, 'Na každom ostrove je jedna iskra.'], [9300, 'Šesť iskier letí domov.'], [11000, 'A svet zase svieti.'], [12900, 'Stratený maják']],
  zvuky: [[100, 'xu-melodia-z'], [1500, 'xu-ticho-z'], [3500, 'xu-vietor-z'], [4700, 'xu-iskra-z'], [5180, 'xu-iskra-z'], [5660, 'xu-iskra-z'], [6140, 'xu-iskra-z'], [6620, 'xu-iskra-z'], [7100, 'xu-iskra-z'], [8700, 'xu-vietor-z'], [10900, 'xu-svetlo-z'], ...XU_ZNAK],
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
    for (let i = 0; i < 2; i++) { const t = i ? 8450 : 3150; for (const [x, y, w, d] of [[.1, .3, 1.1, 0], [.55, .72, 1.3, 120], [-.1, .95, 1.2, 60]]) { const w2 = Math.max(W, H * .8) * w; s.daj(xChumac('#4A3C85', '#382E6E', '#938BD6'), { x: W / 2, y: H * y, w: w2, k: [[t + d, { x: (W + w2) * .62 + x * W * .2 }], [t + 1350 + d, { x: -(W + w2) * .62 }, 's']] }); } }
    s.popredie([oblak(''), oblak('3')]);
    s.znak();
  },
};

/* ---------- spoločné pomôcky na kreslenie (cmP, cmT, cmL, cmC, cmK sú z cesty mesiaca) ---------- */
const XG = (r, v, o = {}) => ({ r, v: `<g ${XU_O} stroke-width="2.4">${v}</g>`, ...o });
const xLG = (id, a, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map((f, i) => `<stop offset="${(i / (a.length - 1)).toFixed(2)}" stop-color="${f}"/>`).join('')}</linearGradient>`;
const xOblak = (f = '#FFFFFF', t = '#D5E4FA', l = '#FFFFFF', bez) => XG([-92, -64, 184, 70], `<path d="M-78 0C-96 -2 -94 -30 -70 -30C-68 -54 -34 -60 -20 -42C-6 -64 36 -58 40 -34C62 -44 88 -26 78 0Z" fill="${f}"${bez ? ' stroke="none"' : ''}/><path d="M-78 -2C-60 -14 -40 -8 -26 -14C-8 -22 10 -8 28 -14C48 -20 66 -14 80 -8C80 -4 79 -2 77 -1.500H-78Z" fill="${t}" stroke="none"/>${cmL('M-66 -22q4 -4 9 -3M-46 -44q8 -6 16 -2M6 -46q10 -4 18 2', .85, 3.2).replace('#FFFFFF', l)}`);
const xChumac = (f, t, l) => XG([-104, -68, 204, 118], `<path d="M-78 0C-100 -4 -94 -34 -70 -32C-66 -56 -34 -62 -20 -44C-6 -66 36 -60 40 -36C64 -46 94 -22 76 0C92 22 60 40 42 26C30 46 -4 44 -14 26C-30 44 -66 36 -62 16C-76 18 -86 10 -78 0Z" fill="${f}"/><path d="M-70 8C-50 -4 -36 12 -16 4C4 -6 22 14 44 2C58 -4 70 -4 78 4C86 20 58 38 42 26C30 46 -4 44 -14 26C-30 44 -66 36 -62 16C-66 17 -70 14 -70 8Z" fill="${t}" stroke="none"/><path d="M-66 -24q4 -4 9 -3M-46 -46q8 -6 16 -2M6 -48q10 -4 18 2" fill="none" stroke="${l}" stroke-width="3" opacity=".85"/>`); // oblak bez rovného spodku, na prelety cez obraz
const xVec = (id, x, y, s, zrkadlo) => `<g stroke="var(--ink)" stroke-width="2.2">${dedinkaVec(id, { x, y, s, zrkadlo })}</g>`;
const xHvezdy = (n, z, w, h, f = '#FFFFFF') => { const r = XFilm.nah(z); let v = ''; for (let i = 0; i < n; i++) { const k = r(); v += k > .82 ? mStar4(+(r() * w).toFixed(1), +(r() * h).toFixed(1), 3 + r() * 3, '#FFE9A0') : `<circle cx="${(r() * w).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(.8 + k * 1.2).toFixed(1)}" fill="${f}" opacity="${(.4 + k * .6).toFixed(2)}" stroke="none"/>`; } return v; };

/* ---------- 2. Premena sovy: oceľová šatňa vo vesmírnej lodi, svetelná obruč prejde cez Múdru a zmení ju aj svet za oknom ---------- */
const XU_SVETY = [
  () => [['#0B0F2E', '#2A1F6B', '#5B3F9E'], xHvezdy(34, 5, 320, 250) + `<g transform="rotate(-18 226 96)">${cmK(226, 96, 38, '#FF9E7A')}<path d="M190 84q34 12 72 0M188 100q36 14 76 2" fill="none" stroke="#E0705A" stroke-width="6" opacity=".7"/><path d="M170 100C176 122 276 122 284 96" fill="none" stroke-width="11"/><path d="M170 100C176 122 276 122 284 96" fill="none" stroke="#FFD98C" stroke-width="6"/></g>` + cmK(70, 70, 15, '#8FD3FF') + cmL('M61 64q4 -6 10 -5', .8, 2.6), 1],
  () => [['#1A0F4A', '#43257F', '#8A4FB0'], xHvezdy(30, 9, 320, 170) + `<path d="M86 34a34 34 0 1 0 30 54 27 27 0 0 1 -30 -54z" fill="#FFE27A"/><path d="M0 250Q80 190 170 232T320 214V320H0Z" fill="#2E7A66"/><path d="M0 252Q80 193 170 235T320 217" fill="none" stroke="#6FD0A0" stroke-width="3" opacity=".7"/>` + xVec('x-hvezdaren', 238, 232, 1.05) + xVec('x-huby', 60, 244, 1), 1],
  () => [['#FF9F7A', '#FFC98A', '#FFE9BE'], `${cmK(92, 128, 34, '#FFF3C4', 0)}<circle cx="92" cy="128" r="54" fill="#FFF3C4" opacity=".35" stroke="none"/><path d="M0 178H320V320H0Z" fill="#2E9FC9"/><g transform="translate(240 178)"><path d="M-46 0H50L36 26H-32Z" fill="#9A5B3A"/><path d="M-42 6H46" stroke="#D99A5C" stroke-width="3"/><path d="M2 0V-88" stroke-width="5"/><path d="M8 -84C40 -72 44 -36 38 -14H8Z" fill="#FFF6E2"/><path d="M-4 -78C-30 -62 -36 -30 -34 -14H-4Z" fill="#FF6A4D"/><path d="M2 -88q12 -8 24 0 -10 4 -24 8z" fill="#2B2240"/></g><path d="M0 200q20 -12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0V320H0Z" fill="#1F84B8"/><path d="M0 200q20 -12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#BDEBFF" stroke-width="3"/>` + cmL('M30 236h34M150 226h26M210 250h40M96 262h30', .6, 3), 0],
  () => [['#3E9BE8', '#8CCBFF', '#E4F6FF'], `<g transform="translate(20 60) scale(.62)">${xOblak().v}</g><g transform="translate(262 140) scale(.8)">${xOblak().v}</g>` + [[74, 128, 1, '#FF6A4D', '#FFF3DC'], [250, 66, .66, '#14B8A6', '#FFD766']].map(([x, y, m, a, b]) => `<g transform="translate(${x} ${y}) scale(${m})"><path d="M-9 52h18l-3 16h-12z" fill="#B7794A"/><path d="M-26 28L-8 54M26 28L8 54" fill="none" stroke-width="1.8"/><path d="M0 -44C30 -44 42 -20 38 0C34 18 20 30 12 38H-12C-20 30 -34 18 -38 0C-42 -20 -30 -44 0 -44Z" fill="${a}"/><path d="M0 -44C14 -40 18 -16 14 6C12 22 8 32 5 38H-5C-8 32 -12 22 -14 6C-18 -16 -14 -40 0 -44Z" fill="${b}"/>${cmL('M-28 -14q3 -12 11 -17', .8, 4)}</g>`).join('') + `<g transform="translate(150 300) scale(1.9)">${xOblak().v}</g>`, 0],
  () => [['#2A0F4E', '#6A2A78', '#D9608A'], xHvezdy(20, 14, 320, 120) + '<path d="M0 256Q90 226 170 244T320 236V320H0Z" fill="#4E2A7E"/>' + xVec('sapito', 252, 250, 1.15) + xVec('balonovy-obluk', 62, 256, 1.05) + `<path d="M-6 40Q80 92 164 52T330 34" fill="none" stroke-width="2.6"/>${[[30, 60, '#FFC94A'], [78, 73, '#FF6BA8'], [126, 67, '#5CD6E0'], [178, 48, '#FFC94A'], [228, 40, '#A48BFF'], [280, 38, '#FF6BA8']].map(([x, y, f]) => `<circle cx="${x}" cy="${y + 12}" r="22" fill="${f}" opacity=".22" stroke="none"/><path d="M${x - 9} ${y + 4}h18q5 9 0 17h-18q-5 -8 0 -17z" fill="${f}"/>`).join('')}`, 1],
  () => [['#FF8F6B', '#FFC46B', '#FFF0B8'], `<circle cx="160" cy="120" r="120" fill="#FFF6D0" opacity=".45" stroke="none"/>${xVec('x-hrad', 236, 236, 1.05)}<g transform="translate(236 262) scale(1.05)">${xOblak('#FFF6E8', '#FFD9B0').v}</g><g transform="translate(58 250) scale(.95)">${xOblak('#FFF6E8', '#FFD9B0').v}</g><g transform="translate(62 96) scale(.5)">${xOblak('#FFF6E8', '#FFD9B0').v}</g>`, 0],
];
const xSvetOkna = i => { const [f, v, noc] = XU_SVETY[i](); return XG([0, 0, 320, 320], `<defs>${xLG('n', f)}</defs><path d="M-4 -4H324V324H-4Z" fill="url(#n)" stroke="none"/>${v}<path d="M-4 -4H9V324H-4Z" fill="#41476F"/>`, { noc: !!noc }); };
const xRamOkna = () => { let v = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .26, x = (166 * Math.cos(a)).toFixed(1), y = (166 * Math.sin(a)).toFixed(1); v += `<circle cx="${x}" cy="${y}" r="4.6" fill="#6C749F" stroke-width="1.8"/><circle cx="${x - 1.2}" cy="${y - 1.4}" r="1.5" fill="#E6ECF8" stroke="none"/>`; }
  return XG([-186, -186, 372, 372], `<defs>${xLG('o', ['#666E9A', '#2C3154', '#1A1D36', '#41476F'], .8, 1)}</defs><path fill-rule="evenodd" d="M0 -181a181 181 0 1 0 .1 0zM0 -150a150 150 0 1 1 -.1 0z" fill="url(#o)"/><path d="M-128 -121A176 176 0 0 1 70 -161" fill="none" stroke="#D6DDEA" stroke-width="3" opacity=".8"/>${v}<path d="M-112 -78A137 137 0 0 1 -44 -129" fill="none" stroke="#FFFFFF" stroke-width="9" opacity=".3"/>`); };
XFILMY.sova = {
  nebo: 'linear-gradient(#262B4C, #1B1F3A 58%, #10131F)',
  titulky: [[300, 'Múdra má novú skriňu.'], [3000, 'Dnes je čarodejnica.'], [5100, 'Zajtra pirátka.'], [7100, 'Potom letkyňa.'], [9100, 'Na karneval ide takto.'], [11000, 'A zajtra zase inak.'], [12900, 'Premena sovy']],
  zvuky: [[100, 'xu-zaciatok-z'], [2500, 'xu-obruc-z'], [3600, 'xu-melodia-z'], [4600, 'xu-obruc-z'], [6600, 'xu-obruc-z'], [7600, 'xu-melodia-z'], [8600, 'xu-obruc-z'], [10500, 'xu-obruc-z'], ...XU_ZNAK],
  pozy: [[0, 1600], [2900, 4000], [5000, 6200], [7000, 8200], [9000, 10200], [10900, 12100], [12900, 15000]],
  scena(s) {
    const { u, W, H } = s, X = p => s.X(p), Y = q => s.Y(q), C = [2500, 4600, 6600, 8600, 10500], D = 950, cy = Y(-58), R = 150 * u;
    // stena z plátov, zospodu zlaté svetlo plošiny
    let st = ''; const pl = 118 * u; for (let x = W / 2 - pl * Math.ceil(W / 2 / pl) - pl / 2; x < W + pl; x += pl) st += `<path d="M${x.toFixed(1)} 0V${H}" stroke-width="2.2" opacity=".75"/><path d="M${(x + 2.2).toFixed(1)} 0V${H}" stroke="#6C749F" stroke-width="1.4" opacity=".5"/>`;
    for (const y of [.13, .72]) { st += `<path d="M0 ${H * y}H${W}" stroke-width="2.2" opacity=".75"/><path d="M0 ${H * y + 2.2}H${W}" stroke="#6C749F" stroke-width="1.4" opacity=".5"/>`; for (let x = W / 2 % (59 * u) - 29 * u; x < W; x += 59 * u) st += `<circle cx="${x.toFixed(1)}" cy="${(H * y + 11 * u).toFixed(1)}" r="${2.6 * u}" fill="#41476F" stroke-width="1.2"/>`; }
    s.daj(XG([0, 0, Math.round(W), Math.round(H)], st), { x: 0, y: 0, ax: 0, ay: 0, w: W, h: H });
    s.plocha(`radial-gradient(60% 34% at 50% ${(Y(200) / H * 100).toFixed(0)}%, #FFD77A55, #FFD77A00)`);
    // na širokej obrazovke sú po stranách ďalšie dve okná
    if (W > 640 * u) for (const [i, z] of [[2, -1], [4, 1]]) { const x = X(0) + z * Math.min(W * .33, 420 * u), r = 92 * u, o = s.daj(null, { x, y: Y(-40), w: 2 * r, h: 2 * r, css: 'overflow:hidden;border-radius:50%' }); s.daj(xSvetOkna(i), { do: o, x: r, y: r, w: 2 * r }); s.daj(xRamOkna(), { x, y: Y(-40), w: 2 * r * 372 / 306 }); }
    const ok = s.daj(null, { x: X(0), y: cy, w: 2 * R, h: 2 * R, css: 'overflow:hidden;border-radius:50%' });
    XU_SVETY.forEach((_, i) => s.daj(xSvetOkna(i), { do: ok, x: R, y: R, w: 2 * R + 2, k: [...(i ? [[C[i - 1] + 50, { x: 2 * R }], [C[i - 1] + 1050, { x: 0 }, 'm']] : [[0, { x: 0 }]]), ...(i < 5 ? [[C[i] + 50, { x: 0 }], [C[i] + 1050, { x: -2 * R }, 'm']] : [])] }));
    s.daj(xRamOkna(), { x: X(0), y: cy, w: 2 * R * 372 / 304 });
    // plošina
    s.daj(XG([-170, -40, 340, 130], `<defs>${xLG('p', ['#59608A', '#2C3154', '#1C2039'])}${xLG('q', ['#41476F', '#272B49'])}</defs><path d="M-160 14V38C-160 64 160 64 160 38V14Z" fill="url(#p)"/><ellipse cy="14" rx="160" ry="36" fill="url(#q)"/><ellipse cy="12" rx="128" ry="27" fill="#2A2F55"/><ellipse cy="12" rx="128" ry="27" fill="none" stroke="#FFD26B" stroke-width="4"/><ellipse cy="12" rx="104" ry="20" fill="#3A3F78" stroke="none"/><path d="M-150 34C-130 56 130 56 150 34" fill="none" stroke="#8790BD" stroke-width="2" opacity=".6"/>`), { x: X(0), y: Y(196), w: 330 * u, ay: .4 });
    const w = 400 * u, h = w * 262 / 304, top = Y(200) - .9 * h, br = [X(0), Y(200)], skok = [[0, { y: 0, sx: 1, sy: 1 }]];
    const obruc = z => XG([-160, -44, 320, 88], `<g fill="none"><path d="M-150 0A150 32 0 0 ${z} 150 0" stroke="#FFE9A6" stroke-width="22" opacity=".28"/><path d="M-150 0A150 32 0 0 ${z} 150 0" stroke-width="13"/><path d="M-150 0A150 32 0 0 ${z} 150 0" stroke="#FFC94A" stroke-width="8"/><path d="M-150 0A150 32 0 0 ${z} 150 0" stroke="#FFF6D2" stroke-width="2.6"/></g>`), hy = [[0, { y: -10 * u }]];
    C.forEach((c, i) => { const a = i % 2 ? h - 28 * u : -10 * u, b = i % 2 ? -10 * u : h - 28 * u; hy.push([c, { y: a }], [c + D, { y: b }, 's']); const t = c + D; skok.push([t, { y: 0, sx: 1, sy: 1 }], [t + 130, { sx: 1.05, sy: .94 }, 's'], [t + 370, { y: -24 * u, sx: .97, sy: 1.04 }, 'v'], [t + 600, { y: 0, sx: 1.03, sy: .97 }, 'i'], [t + 760, { sx: 1, sy: 1 }, 's']); });
    const po = { x: X(0), y: top - 0, w: 330 * u };
    s.daj(obruc(1), { ...po, k: hy.map(([t, v, e]) => [t, { y: v.y }, e]) });
    const sk = s.skupina({ bod: br, k: skok });
    [['ahoj', {}], ['radost', { klobuk: 'carodejny', satka: 'plast', perie: 'hviezdne' }], ['stoji', { klobuk: 'piratsky', satka: 'pasikavy', perie: 'orieskove' }], ['radost', { klobuk: 'letecky', okuliare: 'letecke', satka: 'bodkovana', perie: 'modre' }], ['stoji', { kostym: 'k-2027-02' }], ['radost', { klobuk: 'koruna', perie: 'zlate', satka: 'plast' }]].forEach(([v, z], i) => {
      const a = [], b = []; const K = (t, y, e) => { a.push([t, { y }, e]); b.push([t, { y: -y }, e]); };
      if (i) { const c = C[i - 1], y = (i - 1) % 2 ? h : -h; K(c, y); K(c + D, 0, 's'); } else K(0, 0);
      if (i < 5) { K(C[i], 0); K(C[i] + D, i % 2 ? -h : h, 's'); }
      const o = s.daj(null, { do: sk, x: X(0), y: top, w, h, ay: 0, css: 'overflow:hidden', k: a }); s.daj(XFilm.sova(v, z), { do: o, x: 0, y: 0, ax: 0, ay: 0, w, k: b });
    });
    s.daj(obruc(0), { ...po, k: hy });
    s.znak();
  },
};

/* ---------- 3. Dedinka rastie: jeden deň, Múdra oblieta lúku a kde preletí, tam niečo vyrastie ---------- */
XFILMY.dedinka = {
  nebo: '#8CCBFF',
  titulky: [[300, 'Ráno tu bola len lúka.'], [2900, 'Potom prišla Múdra.'], [5000, 'Na obed sa točí kolotoč.'], [7300, 'Večer šumí vodopád.'], [9700, 'A v noci svieti hrad.'], [12900, 'Dedinka rastie']],
  zvuky: [[100, 'xu-melodia-z'], [1900, 'xu-rast-z'], [2800, 'xu-rast-z'], [3700, 'xu-rast-z'], [4700, 'xu-rast-z'], [5400, 'xu-melodia-z'], [5900, 'xu-rast-z'], [6900, 'xu-rast-z'], [7900, 'xu-vietor-z'], [9400, 'xu-svetlo-z'], ...XU_ZNAK],
  pozy: [[0, 1200], [2900, 4400], [5000, 6600], [7300, 8300], [9700, 12000], [12900, 15000]],
  scena(s) {
    const { u, W, H } = s, X = p => s.X(p), Y = q => s.Y(q), kx = Math.min(2.3, Math.max(1, W / u / 420)), V = [7000, 8200], N = [8300, 9700];
    s.plocha('linear-gradient(#FFB08C, #FFD9A6 34%, #FFF2CF 62%)'); s.plocha('linear-gradient(#3F9FEA, #93D0FF 40%, #DDF4FF 66%)', { k: [[900, { o: 0 }], [3400, { o: 1 }, 's']] });
    s.plocha('linear-gradient(#5A3E9A, #E0708C 34%, #FFB878 58%)', { k: [[6300, { o: 0 }], [7900, { o: 1 }, 's']] }); s.plocha('linear-gradient(#0B0F2E, #231C5C 40%, #4A3C8C 66%)', { k: [[N[0], { o: 0 }], [N[1], { o: 1 }, 's']] });
    s.hviezdy(70, 21, { po: .6, k: [[8700, { o: 0 }], [9900, { o: 1 }, 's']] });
    // slnko prejde oblohou, za ním vyjde mesiac
    const obl = (a, b, v) => Array.from({ length: 9 }, (_, i) => { const q = i / 8, uh = Math.PI * (1 - q); return [a + (b - a) * q, { x: Math.cos(uh) * W * .42, y: -Math.sin(uh) * v }, 'l']; });
    s.daj(XFilm.ziara('#FFF1B0', .9), { x: W / 2, y: Y(20), w: 330 * u, k: obl(-600, 8700, 235 * u).map(([t, k, e]) => [Math.max(0, t), k, e]).filter((k, i, a) => !i || k[0] > a[i - 1][0]) });
    s.daj(XG([-34, -34, 68, 68], `${cmK(0, 0, 30, '#FFD85A')}${cmL('M-18 -8q4 -11 14 -13', .9, 4)}`), { x: W / 2, y: Y(20), w: 74 * u, k: obl(-600, 8700, 235 * u).map(([t, k, e]) => [Math.max(0, t), k, e]).filter((k, i, a) => !i || k[0] > a[i - 1][0]) });
    s.daj(XFilm.ziara('#E9E2FF', .7), { x: X(-96 * kx), y: Y(-205), w: 260 * u, k: [[8800, { y: 200 * u, o: 0 }], [11200, { y: 0, o: 1 }, 'v']] });
    s.daj(XG([-34, -34, 68, 68], `${cmK(0, 0, 30, '#FFF3C9')}<g fill="#E9CF8E" stroke="none">${cmK(-9, -7, 6, '#E9CF8E', 0)}${cmK(11, 7, 8, '#E9CF8E', 0)}${cmK(-8, 14, 4, '#E9CF8E', 0)}</g>`), { x: X(-96 * kx), y: Y(-205), w: 66 * u, k: [[8800, { y: 200 * u, o: 0 }], [9200, { o: 1 }], [11200, { y: 0 }, 'v']] });
    for (const [x, y, w, d, i] of [[-.3, -190, 130, 46, 0], [.34, -140, 100, -40, 1], [.06, -245, 84, 60, 2]]) { const k = [[0, { x: -d * u }], [15000, { x: d * u }, 'l']], o = { x: W / 2 + x * W, y: Y(y), w: w * u }; s.daj(xOblak(), { ...o, k: [[0, { x: -d * u, o: 1 }], [N[0], { x: -d * u + 2 * d * u * N[0] / 15000, o: 1 }, 'l'], [N[1], { x: -d * u + 2 * d * u * N[1] / 15000, o: 0 }, 'l']] }); s.daj(xOblak('#5B55A6', '#4A4289', '#938BD6'), { ...o, k: [[N[0], { x: -d * u + 2 * d * u * N[0] / 15000, o: 0 }], [N[1], { x: -d * u + 2 * d * u * N[1] / 15000, o: 1 }, 'l'], [15000, { x: d * u }, 'l']] }); void k; void i; }
    // kamera sa pomaly vzďaľuje, kopce v pozadí pomalšie
    const kop = (f, l, v, z, kv) => { const w = Math.round(W * 1.3), h = Math.round(260 * u + H * .3), r = XFilm.nah(z), d = `M-4 ${v[0] * u}C${w * .18} ${v[1] * u} ${w * .3} ${v[2] * u} ${w * .5} ${v[3] * u}S${w * .84} ${v[4] * u} ${w + 4} ${v[5] * u}V${h + 4}H-4Z`; let t = ''; for (let i = 0; i < 34; i++) { const x = r() * w, y = (70 + r() * 290) * u, c = r(); if (c > .6) { const q = (c > .85 ? 5 : 3.6) * u; t += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}v${-q * 2.4}" fill="none" stroke="${l}" stroke-width="${1.8 * u}"/><circle cx="${x.toFixed(0)}" cy="${(y - q * 3).toFixed(0)}" r="${q}" fill="${kv[i % kv.length]}" stroke-width="${1.6 * u}"/><circle cx="${x.toFixed(0)}" cy="${(y - q * 3).toFixed(0)}" r="${q * .4}" fill="#FFF6D2" stroke="none"/>`; } else t += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}q${-3 * u} ${-7 * u} ${-5 * u} ${-8 * u}M${x.toFixed(0)} ${y.toFixed(0)}q${2 * u} ${-8 * u} ${5 * u} ${-9 * u}" fill="none" stroke="${l}" stroke-width="${2 * u}" opacity=".6"/>`; } return XG([0, 0, w, h], `<defs>${xLG('k', f)}</defs><path d="${d}" fill="url(#k)"/><path d="${d}" fill="none" stroke="${l}" stroke-width="${4 * u}" opacity=".55" transform="translate(0 ${4 * u})"/>${t}`); };
    const zem = (gr, y, den, noc, v, z) => { const o = { do: gr, x: W / 2, y: Y(y), w: W * 1.3, ay: 0 }; s.daj(kop(den[0], den[1], v, z, ['#FFFFFF', '#FFC533', '#FF8FB8', '#A48BFF']), o); s.daj(kop(noc[0], noc[1], v, z, ['#B9B4E8', '#C9A24E', '#A8608E', '#6F5CC4']), { ...o, k: [[V[0], { o: 0 }], [V[1], { o: .35 }, 's'], [N[1], { o: 1 }, 's']] }); };
    const k2 = s.skupina({ bod: [X(0), Y(120)], k: [[0, { s: 1.18, y: 12 * u }], [11800, { s: 1, y: 0 }, 's']] }); zem(k2, -60, [['#A8DDB0', '#7CC58A'], '#E4F9D8'], [['#33457F', '#2A4A6E'], '#7F9BD0'], [50, 4, 30, 34, 8, 40], 4);
    const kam = s.skupina({ bod: [X(-60 * kx), Y(190)], k: [[0, { s: 1.42, y: -34 * u }], [1500, { s: 1.42 }], [9600, W > H ? { s: .9, y: -16 * u } : { s: 1, y: 0 }, 's'], [12500, { s: W > H ? .89 : .98 }, 'l']] });
    zem(kam, 10, [['#8FD68C', '#5DB868'], '#D9F7B8'], [['#28566C', '#1F5F5A'], '#74B8A8'], [34, 12, 40, 26, 4, 30], 8);
    // chodník od popredia k hradu
    const chod = (f, l) => XG([0, 0, 390, 330], `<path d="M150 330C176 292 236 286 232 250C228 214 118 214 130 176C140 142 214 152 208 118C205 104 200 98 199 88" fill="none" stroke-width="25"/><path d="M150 330C176 292 236 286 232 250C228 214 118 214 130 176C140 142 214 152 208 118C205 104 200 98 199 88" fill="none" stroke="${f}" stroke-width="20"/><path d="M160 316q14 -12 30 -18M224 262q4 -14 -4 -24M176 214q-20 -8 -34 -18M150 158q18 -8 34 -12" fill="none" stroke="${l}" stroke-width="4" opacity=".8"/>`), cho = { do: kam, x: X(0), y: Y(-26), w: 390 * u, ay: 0 };
    s.daj(chod('#F5E0B0', '#FFF6DC'), { ...cho, k: [[3300, { o: 0 }], [4500, { o: 1 }, 's']] }); s.daj(chod('#5A5688', '#8A84BE'), { ...cho, k: [[N[0], { o: 0 }], [N[1], { o: 1 }, 's']] });
    // stavby: [kľúč, x, y päty, mierka, čas, pohyblivá časť]
    const VECI = [['x-hrad', 4, 62, 1.12, 9400], ['x-mlyn', 132, 92, .92, 2800, 'mlyn'], ['x-hvezdaren', -136, 96, .95, 6900], ['x-strom-priani', 74, 128, .8, 4700], ['x-strom-dom', -92, 176, 1, 1900], ['x-kolotoc', 118, 214, 1.1, 5000, 'kon'], ['x-cajnik', -146, 252, .82, 3700], ['x-vodopad', -14, 262, 1.02, 7100, 'prud'], ['x-lampa', 66, 280, .74, 8800], ['x-huby', 164, 284, .7, 5900]];
    if (W > 640 * u) VECI.splice(4, 0, ['x-zahrada', 218, 104, .9, 6200], ['x-strom-priani', -206, 120, .84, 3000], ['x-hniezdo', -232, 196, .86, 5400], ['x-strom-priani', 236, 212, .9, 4200], ['x-most', 206, 262, .9, 7600]); // šírka navyše
    for (const [id, px, py, m, t, h] of VECI) {
      const r = XFilm.vec(id, false).r, x = X(px * (Math.abs(px) > 90 ? kx : 1 + (kx - 1) * .7)), y = Y(py), wv = r[2] * m * u, o = s.daj(null, { do: kam, x, y, w: wv, h: wv * r[3] / r[2], ax: -r[0] / r[2], ay: -r[1] / r[3], k: [[t, { sx: .5, sy: 0, o: 0 }], [t + 60, { o: 1 }], [t + 420, { sx: .95, sy: 1.09 }, 'v'], [t + 620, { sx: 1.03, sy: .97 }, 's'], [t + 820, { sx: 1, sy: 1 }, 's']] }), po = { do: o, x: 0, y: 0, ax: 0, ay: 0, w: wv }, nn = { k: [[N[0] - 300, { o: 0 }], [N[1] - 200, { o: 1 }, 's']] };
      const bez = { mlyn: 'vrtula', kon: 'dv-zi-kon', prud: 'nic' }[h]; s.daj(XFilm.vec(id, false, { bez }), po); if (N[1] > t) s.daj(XFilm.vec(id, true, { bez }), { ...po, ...nn }); else s.daj(XFilm.vec(id, true), po);
      if (h === 'mlyn') { const c = { ox: -r[0] / r[2], oy: (-84 - r[1]) / r[3] }; for (const noc of [0, 1]) { const e = s.daj(null, { ...po, h: wv * r[3] / r[2], ...(noc ? nn : {}) }); const l = s.daj(XFilm.vec(id, !!noc, { cast: 'vrtula' }), { do: e, x: 0, y: 0, ax: 0, ay: 0, w: wv, ...c }); s.toc(l, 7000); } }
      if (h === 'kon') for (const noc of [0, 1]) { const e = s.daj(null, { ...po, h: wv * r[3] / r[2], ...(noc ? nn : {}) }); s.daj(XFilm.vec(id, !!noc, { cast: 'dv-zi-kon' }), { do: e, x: 0, y: 0, ax: 0, ay: 0, w: wv, vlna: { y: 2.4, d: 900 } }); }
    }
    // kvety celkom vpredu
    const lem = (a, b, kv) => { let v = '', r = XFilm.nah(77); const w = Math.max(390, W / u); for (let x = -10; x < w + 20; x += 21) { const y = 74 + r() * 20, h = 24 + r() * 30, z = r() * 10 - 5; v += `<path d="M${x.toFixed(0)} 100q${z.toFixed(0)} ${(-h * .6).toFixed(0)} ${(z * 2).toFixed(0)} ${(-h).toFixed(0)}q8 ${(h * .4).toFixed(0)} 9 ${h.toFixed(0)}z" fill="${r() > .5 ? a : b}"/>`; if (r() > .52) { const f = kv[Math.floor(r() * kv.length)], X2 = x + z * 2, Y2 = 100 - h - 12; v += `<path d="M${x.toFixed(0)} 100Q${x.toFixed(0)} ${Y2 + 20} ${X2.toFixed(0)} ${Y2.toFixed(0)}" fill="none" stroke="${b}" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${(X2 + 7 * Math.cos(i * 1.2566)).toFixed(1)}" cy="${(Y2 + 7 * Math.sin(i * 1.2566)).toFixed(1)}" r="5.6" fill="${f}" stroke-width="1.8"/>`).join('')}<circle cx="${X2.toFixed(1)}" cy="${Y2.toFixed(1)}" r="4.6" fill="#FFE9A6" stroke-width="1.6"/>`; } void y; } return XG([0, 0, Math.round(w), 100], v); }, lo = { x: 0, y: H + 6 * u, ax: 0, ay: 1, w: Math.max(390, W / u) * u };
    s.daj(lem('#5DB868', '#2F9A49', ['#FF8FB8', '#FFC533', '#FFFFFF', '#A48BFF']), lo); s.daj(lem('#1F5F5A', '#174A50', ['#8A5C8E', '#A08A5A', '#8F8AC0', '#6A5CB8']), { ...lo, k: [[V[0], { o: 0 }], [V[1], { o: .35 }, 's'], [N[1], { o: 1 }, 's']] });
    // Múdra oblieta miesta tesne predtým, ako tam niečo vyrastie
    const L = [[1200, -240, -120], [1800, -92, 20], [2700, 118, -34], [3600, -128, 128], [4650, 70, 20], [5000, 112, 60], [5900, 40, -60], [6850, -128, -20], [7100, -40, 120], [8000, 40, 90], [8750, 70, 160], [9350, 6, -130], [10400, 80, -150], [12500, 90, -165]];
    const ho = [X(0), Y(0)]; s.letsova('radost', {}, { do: s.el, x: ho[0], y: ho[1], w: 128 * u, k: L.map(([t, x, y], i) => [t, { x: x * (Math.abs(x) > 90 ? kx : 1) * u, y: (y - 30) * u, r: i ? Math.max(-9, Math.min(9, (x - L[i - 1][1]) / 14)) : 0, o: i ? 1 : 1 }, 's']) });
    s.znak();
  },
};

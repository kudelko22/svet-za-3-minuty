/* 5.1 Moja dedinka: scéna (obloha, kopce, rady miest, strom múdrosti na námestí, hlavný dom, miesta hier), presuny s obláčikmi
   a izba v hlavnom dome. Kresby vecí: obrazky.js (dedinkaVec), dáta: 25-dedinka-data.js (Dedinka), štýly: 61-dedinka-scena.css.
   Súradnice scény: šírka DS_W, výška DS_H, stred DS_X. Každá vec stojí pätou na (x, y) a má mierku s (vzadu menšia). */
const DS_W = 1400, DS_H = 640, DS_X = 700, DS_Y0 = 84; // DS_Y0: horný kúsok oblohy sa neukazuje (slnko a mesiac sú celé pod ním)
// 5.1 (20. 11.): scéna je širšia, aby budovy mali vzduch; DS_ROZ = rozostup do strán, dsSx prepočíta pôvodné x (scéna 1100) na nové
const DS_ROZ = 1.27, dsSx = x => DS_X + (x - 550) * DS_ROZ;
// rady miest (1 vzadu, 5 vpredu): päta y, mierka, polovica stredného pásu (cesta, námestie, hry), krok medzi stĺpcami
const DS_RADY = { 1: [262, .56, 196, 50], 2: [330, .67, 236, 54], 3: [410, .78, 340, 62], 4: [492, .89, 360, 72], 5: [585, 1, 380, 78] }; // stredný pás (g) patrí hrám
// miesto r{rad}c{stĺpec}: stĺpce 1–4 vľavo od stredu (1 najďalej), 5–8 vpravo; široká vec (sirka 2) stojí medzi svojím a ďalším stĺpcom
// 5.1: doplnkové miesta r{rad}d{n} (n od 1 zľava): medzi radmi, pri jazierku vľavo vzadu a v predných rohoch; len úzke veci; mimo hier, domu, stromu, cesty a smerovníka
// rad: [päta, mierka, x…] alebo viac skupín za sebou; počty musia sedieť s DED_DOPLNKY (25-dedinka-data.js)
const DS_DOPLNKY = {
  2: [[296, .61, [48, 291, 342, 393, 999, 1050, 1101, 1152, 1203, 1254, 1305]]],
  3: [[370, .72, [48, 108, 168, 288, 1041, 1161, 1281, 1341]]],
  4: [[451, .84, [48, 117, 186, 324, 1042, 1164, 1302]]],
  5: [[539, .95, [48, 126, 204, 282, 1041, 1119, 1197]], [626, 1.05, [48, 135, 222, 1026, 1113, 1200, 1287]]],
};
function dedMiesto(kl, sirka = 1) {
  const m = /^r([1-5])(?:c([1-8])|d(\d{1,2}))$/.exec(kl); if (!m) return null;
  if (m[3]) { // doplnkové miesto: pevný bod, jemne rozhádzaný v y, aby nestáli ako pod pravítkom
    let n = +m[3]; for (const [y, s, xs] of DS_DOPLNKY[m[1]] || []) { if (n <= xs.length) return { x: xs[n - 1], y: y + ((n * 7) % 3 - 1) * 4, s, rad: +m[1] }; n -= xs.length; }
    return null;
  }
  const [y, s, g, k] = DS_RADY[m[1]], x = c => { const l = c <= 4, i = l ? 4 - c : c - 5; return DS_X + (l ? -1 : 1) * (g + (i + .5) * k); };
  const c = +m[2]; return { x: sirka === 2 && c < 8 ? (x(c) + x(c + 1)) / 2 : x(c), y, s, rad: +m[1] };
}
// cesta: jedna súvislá krivka od popredia cez námestie až za kopec; stred x a šírka podľa y (perspektíva)
// 5.17: cesta sa kľukatí v oblúkoch (body [y, posun od stredu], medzi nimi hladká krivka), je užšia a na obzore zájde za hrebeň druhého kopca (DS_HREBEN)
const DS_CESTA = [[200, 6], [228, 0], [268, 46], [308, 84], [350, 62], [404, 0], [452, -20], [504, 0], [560, 28], [612, 4], [664, -34], [760, -30], [1100, 40]];
const dsCx = y => { const B = DS_CESTA, n = B.length; let i = 0; while (i < n - 2 && y > B[i + 1][0]) i++;
  const m = j => j <= 0 || j >= n - 1 ? 0 : ((B[j][1] - B[j - 1][1]) * (B[j + 1][1] - B[j][1]) <= 0 ? 0 : (B[j + 1][1] - B[j - 1][1]) / (B[j + 1][0] - B[j - 1][0]));
  const [y0, a] = B[i], [y1, b] = B[i + 1], h = y1 - y0, t = Math.max(0, Math.min(1, (y - y0) / h)), t2 = t * t, t3 = t2 * t;
  return DS_X + a * (2 * t3 - 3 * t2 + 1) + m(i) * h * (t3 - 2 * t2 + t) + b * (3 * t2 - 2 * t3) + m(i + 1) * h * (t3 - t2); };
const dsCw = y => 7 + 41 * Math.pow(Math.max(0, (y - 205) / 455), 1.1);
const DS_JAZERO = [178, 318]; // stred jazierka (kresba, chodníky aj skúška ciest)
const dsMier = y => Math.max(.4, .6 + (y - 262) * .00155); // mierka krajiny v danej hĺbke
// w = polovica šírky veci pri mierke 1 (dsZem) alebo v scéne (dsTienTvar)
// 5.16 noc: teplé svetlo na tráve pod lampou a pred domčekom (okná svietia, preto má svietiť aj zem); len v noci, bez pohybu a bez filtrov
const DS_SVIETI = new Set(['lampa', 'lucerny', 'lampas', 'lampiony', 'majak']);
const dsSvetlo = (x, y, r) => `<ellipse class="dv-noc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * .3).toFixed(1)}" fill="url(#ds-svetlo)" stroke="none"/>`;
// 5.17 tieň v tráve: svetlo je zľava zhora, preto je pri päte úzky a sýty a mäkký okraj padá doprava dole; farba zelene, nie sivá (dsTienTvar = [mäkký, sýty] kúsok cesty)
const dsElipsa = (x, y, a, b) => `M${(x - a).toFixed(1)} ${y.toFixed(1)}a${a.toFixed(1)} ${b.toFixed(1)} 0 1 1 ${(2 * a).toFixed(1)} 0a${a.toFixed(1)} ${b.toFixed(1)} 0 1 1 ${(-2 * a).toFixed(1)} 0z`;
const dsTienTvar = (x, y, s, w) => [dsElipsa(x + w * .2, y + 2 * s, w * 1.08, w * .17 + 2 * s), dsElipsa(x + w * .07, y + .8 * s, w * .98, w * .1 + 1.300 * s)];
const dsTienFarba = ([m, t]) => `<path d="${m || 'M0 0'}" fill="var(--ds-pod)" opacity=".24" stroke="none"/><path d="${t || 'M0 0'}" fill="var(--ds-pod)" opacity=".42" stroke="none"/>`;
// päta drevenej tabuľky alebo stĺpika: pár kameňov a trsy trávy, aby vec vyrastala z lúky a nestála na nej ako nálepka (0 0 = päta)
const dsPata = (k = 1) => `<g transform="scale(${k})"><path d="M-11 2q-1-6 4.500-6.500Q-1-5-.5 2-5 4-11 2zM.500 3Q0-3 5-3.500 11-3.500 11 2.500 6 5 .5 3z" fill="var(--dv-kamen)" stroke-width="1.500"/><path d="M-8.500-1.500q1-1.500 3-1.500M3.500-.5q1-1.200 2.800-1" fill="none" stroke="var(--dv-biela)" stroke-width="1.300"/><path d="${dsTrs(-14, 4, .8)}${dsTrs(14, 5, .9)}${dsTrs(-2, 6, .5)}" fill="var(--ds-trava)" stroke="none"/></g>`;
const dsZem = (x, y, s, w) => `<g class="ds-pod">${dsTienFarba(dsTienTvar(x, y, s, w * s))}<path d="${dsTrs(x - w * s * .95, y + 1.500 * s, s * .8)}${dsTrs(x + w * s, y + 2 * s, s * .65)}" fill="var(--ds-trava)" stroke="none"/></g>`;
// 5.17 dvorček pred dverami domčeka: chodník sa od prahu lievikovito rozšíri a mäkko vtečie do cesty; [polovica šírky, hĺbka] v jednotkách kresby
const DS_DVOR = { domov: [27, 30], chalupka: [23, 31], zamocek: [25, 34], stan: [34, 28], hrib: [24, 30], stodola: [35, 28], vezicka: [26, 30], mlyn: [33, 28], iglu: [34, 29], sklenik: [17, 30], zvonica: [25, 30] };
const dsDvor = typ => { const q = DS_DVOR[typ === 'dom' ? 'domov' : typ]; return q ? [q[0], q[1], typ === 'dom' ? 50 : typ === 'zamocek' ? 53 : 39] : null; }; // tretie číslo: polovica šírky aj s predmetmi
// predmety dvorčeka: kreslia sa s domom, takže sa s ním presunú aj zrkadlia. Obrys atramentom majú len stojace veci, dlažba len tón v tóne.
const dsVstup = (typ, x, y, s, zrk, k = 1, bok = 0, mal = null) => { // bok: 0 celý dvorček, -1 plná len ľavá a 1 len pravá strana (druhou vedie chodník), 2 tesné miesto (žiadna plná strana)
  // mal = [vľavo, vpravo, stred]: malá vec pri strane bez miesta (1, alebo 2 tesne pri stene) a či sa pred dvere zmestí dlažba; pri chalúpke počet latiek 0 až 3 a ako blízko stene plôtik stojí (1 až 3)
  const b = zrk && bok !== 2 ? -bok : bok, L = b < 1, R = b > -1 && b < 2, m = mal ? zrk ? [mal[1], mal[0], mal[2]] : mal : [0, 0, 1], strany = [-1, 1].filter(z => z < 0 ? L : R), len = z => z.filter(q => q[0] < 0 ? L : R);
  if (!k || !dsDvor(typ)) return '';
  const n = v => +v.toFixed(1), P = (d, f, a = '') => `<path d="${d}" fill="${f}" stroke="none"${a}/>`, I = (d, f, w = 1.7) => `<path d="${d}" fill="${f}" stroke-width="${w}"/>`, C = (d, f, w, a = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"${a}/>`;
  const el = (a, b, p, q) => `M${n(a - p)} ${n(b)}a${p} ${q} 0 1 1 ${2 * p} 0a${p} ${q} 0 1 1 ${-2 * p} 0z`, tien = z => z.length ? P(z.map(k => el(...k)).join(''), 'var(--dv-zem2)', ' opacity=".26"') : '';
  const kruhy = (z, f) => I(z.map(k => el(...k)).join(''), f, 1.500);
  // kvety: guľaté hlávky s obrysom a stredom, z = [x, y, farba 0–2]
  const FK = ['var(--dv-fk1)', 'var(--dv-fk2)', 'var(--dv-fk3)'], bod = z => z.map(([a, b]) => `M${n(a)} ${n(b)}h.01`).join('');
  const kvety = (z, r = 6) => C(bod(z), 'var(--ink)', r + 2.6) + FK.map((f, i) => { const q = z.filter(k => k[2] === i); return q.length ? C(bod(q), f, r) : ''; }).join('') + C(bod(z), 'var(--dv-krem)', r * .34);
  // oblý krík s obrysom, svetlejší vrch
  const krik = (a, b, p, q) => I(`M${a - p} ${b}q${n(-p * .22)} ${n(-q * .75)} ${n(p * .42)} ${n(-q * .82)}q${n(p * .58)} ${n(-q * .5)} ${n(p * 1.16)} 0q${n(p * .64)} ${n(q * .07)} ${n(p * .42)} ${n(q * .82)}z`, 'var(--dv-lis)') + C(`M${n(a - p * .6)} ${n(b - q * .72)}q${n(p * .5)} ${n(-q * .4)} ${n(p)} ${n(-q * .06)}`, 'var(--dv-lis-l)', 2);
  const crep = (a, b, k, z) => krik(a, b - 7 * k, 7 * k, 9 * k) + I(`M${n(a - 6.5 * k)} ${n(b - 9 * k)}h${n(13 * k)}l${n(-1.6 * k)} ${n(9 * k)}h${n(-9.8 * k)}z`, 'var(--coral)') + I(`M${n(a - 7.5 * k)} ${n(b - 10 * k)}h${n(15 * k)}v${n(3.4 * k)}h${n(-15 * k)}z`, 'var(--coral-d)') + kvety(z.map(([p, q, f]) => [a + p * k, b + q * k, f]), 5 * k);
  const lampas = (a, b) => `<circle class="dv-noc" cx="${a}" cy="${b - 33}" r="22" fill="url(#ds-svetlo)" stroke="none"/>` + I(`M${a - 6} ${b}l1.500-4h9l1.500 4z`, 'var(--dv-kamen-d)') + I(`M${a - 1.800} ${b - 4}v-22h3.600v22z`, 'var(--violet-d)') + I(`M${a - 5} ${b - 26}h10l2-12h-14z`, 'var(--dv-svetlo)') + I(`M${a - 8.500} ${b - 38}h17l-8.500-8z`, 'var(--violet)') + C(`M${a - 2.500} ${b - 29}l-.8-6`, '#fff', 1.6);
  const hub = (a, b, k, f) => I(`M${n(a - 3.200 * k)} ${b}q${n(1.400 * k)}-${n(5 * k)} ${n(.6 * k)}-${n(10 * k)}h${n(5.200 * k)}q-.8 ${n(5 * k)} ${n(.6 * k)} ${n(10 * k)}q-3 2-${n(6.400 * k)} 0z`, 'var(--dv-krem)') + I(`M${n(a - 9.500 * k)} ${n(b - 8 * k)}q0-${n(11 * k)} ${n(9.500 * k)}-${n(11 * k)}t${n(9.500 * k)} ${n(11 * k)}q-${n(9.500 * k)} ${n(3.600 * k)}-${n(19 * k)} 0z`, f) + C(bod([[a - 4.500 * k, b - 11 * k], [a + 1 * k, b - 15 * k], [a + 5 * k, b - 10.500 * k]]), '#fff', n(3.400 * k));
  const vrece = (a, b) => I(`M${n(a - 6.500)} ${b}q-3.500-7.500 1-13h11q4.500 5.500 1 13-6.500 2-13 0z`, 'var(--dv-krem)') + I(`M${n(a - 4.500)} ${b - 13}l-2-4.500h13l-2 4.500z`, 'var(--dv-kamen-p)') + C(`M${n(a)} ${n(b - 2.500)}v-6.500m0 3l-2.800-2.400m2.800 2.400l2.800-2.400m-2.800 5.200l-2.800-2.400m2.800 2.400l2.800-2.400`, 'var(--sun-d)', 1.700), tekvica = () => I('M19.500 24.500q-5-6 0-10.500 3-2 5-1 2-1 5 1 5 4.500 0 10.500-5 2-10 0z', 'var(--coral)') + C('M24.500 13.500v11M20.500 15.500q-2 4 .5 8M28.500 15.500q2 4-.5 8', 'var(--coral-d)', 1.200) + C('M24.500 13q0-3 2.500-4', 'var(--dv-lis-d)', 2.400);
  const tesnyPlot = () => { const N = [[-1, m[0]], [1, m[1]]], X = (q, i) => q * (19.500 + 6 * i), d = 4 * m[2] - 4, Y = i => 11.500 - 1.500 * i - d, lat = (p, q) => `M${n(p - 2.700)} ${n(q)}v-12l2.700-3.200 2.700 3.200v12z`;
    return N.map(([q, i]) => { const e = 19.500 + 6 * (i - 1) + 3.500, r = v => `M${n(q * e)} ${n(Y(i - 1) - v)}L${n(q * 13)} ${n(13 - d - v)}`;
      return (i ? (i > 1 ? krik(q * 24.500 - 2, n(6 - d), 7.500, 10) : '') + kvety([[q * 18.500, -1 - d, 2], [q * 25, -3.500 - d, 0], [q * 31.500, -.5 - d, 1]].slice(0, i), 6.500) + C(r(3) + r(9), 'var(--ink)', 4.400) + C(r(3) + r(9), 'var(--dv-kamen-p)', 2) + I(Array.from({ length: i }, (_, j) => lat(X(q, j), Y(j))).join(''), 'var(--dv-biela)', 1.500) : '')
        + I(`M${q * 13} ${14 - d}l${q * 7} 5v-10.500q${-q * 3}-5 ${-q * 7}-5z`, 'var(--teal)') + C(`M${q * 15.400} ${14.500 - d}v-8M${q * 17.800} ${16 - d}v-8`, 'var(--teal-d)', 1.400) + I(`M${q * 13 - 2.800} ${15.500 - d}v-18h5.600v18z`, 'var(--dv-drevo)') + I(el(q * 13, -4 - d, 3.700, 3.700), 'var(--coral)'); }).join(''); };
  // malá vec pri stene na strane, kde pre chodník nie je miesto na celý dvorček: patrí k tomu istému domčeku, päta najviac 10
  const mala = q => ({
    hrib: () => hub(q * 19, 9, .74, 'var(--coral)') + hub(q * 26.500, 6.500, .5, 'var(--sun)'),
    zvonica: () => I(`M${q * 20 - 7} 1Q${q * 20 - 8.500}-7 ${q * 20 - 3.500}-9 ${q * 20 - 3}-14 ${q * 20}-17 ${q * 20 + 3}-14 ${q * 20 + 3.500}-9 ${q * 20 + 8.500}-7 ${q * 20 + 7} 1z`, 'var(--dv-lis)') + C(`M${q * 20 - 4}-3q.8-3 3.600-3.400M${q * 20 - 1.500}-10.500q.4-1.500 1.600-2.200`, 'var(--dv-lis-l)', 1.800) + I(`M${q * 20 - 5.500} 1.500h11l-1.500 8h-8z`, 'var(--violet)') + I(`M${q * 20 - 6.500} 0h13v3h-13z`, 'var(--violet-d)'),
    vezicka: () => C(`M${q * 16} 2V-22`, 'var(--ink)', 4) + C(`M${q * 16} 2V-22`, 'var(--sun)', 1.600) + I(`M${q * 17}-22L${q * 33}-17L${q * 17}-11z`, q > 0 ? 'var(--teal)' : 'var(--coral)') + I(`M${q * 16 - 4.500} 12V3h9V12z`, 'var(--dv-kamen)') + I(`M${q * 16 - 6} 4V0h12V4z`, 'var(--dv-kamen-d)') + C(`M${q * 16 - 3.500} 8h7`, 'var(--dv-kamen-d)', 1.300),
    stodola: () => `<g transform="translate(${n(q * 23 - 19.600)} -10.500) scale(.8)">${tekvica()}</g>`,
    sklenik: () => crep(q * 21, 10, .9, [[-4, -16, 0], [4, -16.500, 1], [0, -20.500, 2]]),
    stan: () => I(`M${q * 21 - 6.500} 2v6.500q6.500 3.500 13 0V2z`, 'var(--dv-drevo)') + I(el(q * 21, 2, 6.500, 2.900), 'var(--dv-kamen-p)') + C(el(q * 21, 2, 3, 1.200), 'var(--dv-drevo-d)', 1.100),
    mlyn: () => vrece(q * 23, 10),
    iglu: () => kruhy([[q * 28.500, 5.500, 3.800, 3.600]], 'var(--dv-sneh)') + kruhy([[q * 21.500, 4.500, 5.600, 5.400]], 'var(--dv-sneh)'),
  }[typ] || (() => krik(q * 23, 8, 8, 10) + kvety([[q * 23 - 5, 1, 1], [q * 23, -2.500, 0], [q * 23 + 5, 1.500, 2]], 5.500)))();
  const V = {
    // hlavný dom: kvetinová záhrada; dva veľké kamenné záhony plné tulipánov lemujú chodník z platní, ktorý sa od dverí rozširuje
    domov: () => { const pl = [[0, 9, 10, 2.800], [-1.500, 16, 13, 3.300], [1.500, 24, 16, 3.900]], T = [[18, 11, 0], [26, 9, 1], [34, 9, 2], [42, 11, 0], [22, 17.500, 2], [30, 16, 0], [38, 17, 1], [45.500, 18, 2], [31, 23, 1], [39.500, 23.500, 0]], zah = 'M13 6Q30 1 47 7 54 14 49 23 41 30 29 27 17 21 13 6z';
      const tul = z => { const v = T.map(([p, q, f]) => [z * p, q, f]), hl = k => k.map(([p, q]) => `M${n(p - 3.800)} ${n(q - 13)}l1.900 2 1.900-3 1.900 3 1.900-2v4q0 4-3.800 4-3.800 0-3.800-4z`).join(''); return C(v.map(([p, q]) => `M${n(p)} ${n(q)}v-6`).join(''), 'var(--dv-lis-d)', 2) + C(v.map(([p, q]) => `M${n(p - 3.500)} ${n(q - 4)}q.5 3 3.500 4 3-1 3.500-4`).join(''), 'var(--dv-lis-l)', 1.800) + FK.map((f, i) => I(hl(v.filter(k => k[2] === i)), f, 1.400)).join(''); };
      return P(pl.map(([p, q, g, h]) => el(p, q + 1.300, g, h)).join(''), 'var(--dv-kamen-d)') + P(pl.map(k => el(...k)).join(''), 'var(--dv-kamen)')
        + strany.map(z => { const d = z > 0 ? zah : zah.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, p, q) => `${-p} ${q}`); return `<g stroke-linejoin="round"><path d="${d}" transform="translate(0 2.500)" fill="var(--dv-kamen-d)" stroke="var(--dv-kamen-d)" stroke-width="4"/><path d="${d}" fill="var(--dv-zem2)" stroke="var(--dv-kamen)" stroke-width="3.500"/></g>` + tul(z); }).join(''); },
    // chalúpka: predzáhradka s bielym laťkovým plotom, otvorenou bránkou a kvetmi za ním
    // v tesnom mieste stojí plôtik bližšie pri stene: bránka aj stĺpiky ostanú celé, latiek je toľko, koľko sa zmestí
    chalupka: () => { if (b === 2) return tesnyPlot(); const lat = (p, q) => `M${n(p - 2.700)} ${n(q)}v-12l2.700-3.200 2.700 3.200v12z`, plot = z => { const q = [0, 1, 2, 3].map(i => [z * (35.500 - 6.100 * i), 12 + 1.700 * i]), r = v => `M${n(q[0][0] + z)} ${n(q[0][1] - v)}L${n(z * 14)} ${n(18.500 - v)}`; return C(r(3) + r(9), 'var(--ink)', 4.400) + C(r(3) + r(9), 'var(--dv-kamen-p)', 2) + I(q.map(k => lat(...k)).join(''), 'var(--dv-biela)', 1.500); };
      return P((L ? 'M-39 3L-39 12L-13 19L-7 4z' : '') + (R ? 'M39 3L39 12L13 19L7 4z' : ''), 'var(--dv-lis-d)', ' opacity=".5"') + strany.map(z => krik(27 * z, 11, 10, 11)).join('') + kvety(len([[-34, 2, 1], [-27, -1, 0], [-20, 3, 2], [34, 2, 1], [27, -1, 2], [20, 3, 0]]), 6.500) + strany.map(plot).join('')
        + strany.map(z => I(`M${z * 14} 19l${z * 9.500} 7v-11.500q${-z * 4}-6 ${-z * 9.500}-6z`, 'var(--teal)') + C(`M${z * 17.200} 20v-9M${z * 20.400} 22v-9`, 'var(--teal-d)', 1.500) + I(`M${z * 14 - 3} 21V1h6v20z`, 'var(--dv-drevo)') + I(el(z * 14, -1, 4, 4), 'var(--coral)')).join(''); },
    // zámoček: vodná priekopa a drevený padací most na reťaziach (kde sa priekopa nezmestí, ostane krátky mostík)
    zamocek: () => b === 2 ? I('M-11 1H11L13 13V15.500H-13V13z', 'var(--dv-drevo-d)') + P('M-10 2H10L11.900 12.500H-11.900z', 'var(--dv-drevo)') + C('M-10.600 5.500H10.600M-11.300 9H11.300', 'var(--dv-drevo-d)', 1.300) : P('M-52 3Q-53 26 0 27 53 26 52 3z', 'var(--dv-kamen-d)') + P('M-50.500 2Q-51 22.500 0 23.500 51 22.500 50.500 2z', 'var(--dv-kamen)') + P('M-46 2.500Q-46 18.500 0 19.500 46 18.500 46 2.500z', 'var(--ds-voda-d)') + P('M-45 5.500Q-43 18 0 18.800 43 18 45 5.500z', 'var(--ds-voda)') + C('M-38 8.500h9M-29 14h7M27 8.500h8M22 14h8', 'var(--ds-voda-l)', 1.800)
      + P(el(-35, 12.500, 4.500, 1.900) + el(36, 12.500, 4, 1.700), 'var(--dv-lis)') + C('M-37 10.500l2 1.500 2-1.500M-35 9v3', 'var(--dv-ruzova)', 3) + I('M-11 1H11L15.500 26V29H-15.500V26z', 'var(--dv-drevo-d)') + P('M-10 2H10L14.300 25.500H-14.300z', 'var(--dv-drevo)') + C('M-10.700 6.500H10.700M-11.700 11.500H11.700M-12.600 16.500H12.600M-13.500 21.500H13.500', 'var(--dv-drevo-d)', 1.300) + C('M-12-24L-14.500 22M12-24L14.500 22', 'var(--ink)', 3.200) + C('M-12-24L-14.500 22M12-24L14.500 22', 'var(--sun)', 1.500, ' stroke-dasharray="2.500 2.200"'),
    // stan: táborák s kameňmi, kmeň na sedenie a batoh
    stan: () => (L ? `<circle class="dv-noc" cx="-23" cy="12" r="26" fill="url(#ds-svetlo)" stroke="none"/>` + tien([[-23, 21, 15, 3.600]]) + kruhy([[-34, 18, 4, 3], [-29, 14.500, 3.600, 2.600], [-17, 14.500, 3.600, 2.600], [-12, 18, 4, 3]], 'var(--dv-kamen)') + I('M-33 20.500l18-6 1.500 3.600-18 6zM-13 20.500l-18-6-1.500 3.600 18 6z', 'var(--dv-drevo)', 1.500)
      + I('M-23 19.500C-34 19.500-34 9-28.500 3.500-28.500 6.500-27 8-25.500 7.500-27.500 0-23-5-20-8-20.500-2-12 2-12.500 10-12.500 16-17 19.500-23 19.500z', 'var(--coral)') + P('M-22.500 17.500C-29 17.500-28.500 11.500-25.500 9.500-24 11-22.500 10-22.500 7-22 3.500-20.500 2.500-19.500 1.500-19.500 5.500-15.500 7.500-16 12-16.300 15.500-19 17.500-22.500 17.500z', 'var(--sun)') + kruhy([[-31, 22.500, 4, 3], [-23, 24, 4.200, 3], [-15, 22.500, 4, 3]], 'var(--dv-kamen)') : '')
      + (R ? tien([[23, 21, 15, 3]]) + I('M24 11V1q0-6 6.500-6T37 1V11z', 'var(--teal)') + I('M24 2.500q0-7.500 6.500-7.500T37 2.500q-6.500 3.500-13 0z', 'var(--teal-d)') + C('M28.500 7.500h4', 'var(--sun)', 2.400) + I('M12 10.500H34a4 5 0 0 1 0 10H12z', 'var(--dv-drevo)') + I(el(12.500, 15.500, 4, 5), 'var(--dv-kamen-p)') + C(el(12.500, 15.500, 1.600, 2.200) + 'M19 14H30M22 17.500H32', 'var(--dv-drevo-d)', 1.200) : ''),
    // hríb: veľké drevené nášľapné kolesá a červené muchotrávky; dvere má o 4 jednotky vľavo
    hrib: () => { const kl = [[-4, 8, 10.500, 3.200], [-7.500, 16, 12, 3.900], [-1.500, 24.500, 13.500, 4.400]], hu = hub;
      return P(kl.map(([a, b, p, q]) => el(a, b + 2, p, q)).join(''), 'var(--dv-drevo-d)') + P(kl.map(k => el(...k)).join(''), 'var(--dv-drevo)') + P(kl.map(([a, b, p, q]) => el(a, b - .2, n(p * .84), n(q * .8))).join(''), 'var(--dv-kamen-p)') + C(kl.map(([a, b, p, q]) => el(a, b, n(p * .5), n(q * .45))).join(''), 'var(--dv-drevo)', 1.200)
        + tien(len([[-28, 21, 9, 2.200], [27, 21, 10, 2.400]])) + (L ? hu(-18.500, 10, .62, 'var(--sun)') + hu(-28, 21, 1.050, 'var(--coral)') : '') + (R ? hu(17, 11, .8, 'var(--coral)') + hu(27.500, 21, 1.150, 'var(--coral)') + hu(17, 25, .6, 'var(--sun)') : ''); },
    // stodola: drevená rampa, slama na zemi, okrúhly a hranatý balík sena a tekvica
    stodola: () => C((L ? 'M-36 14l6 2M-30 24l7-1' : '') + 'M-8 21l6 2M4 25l7-1M12 24l6 1M-17 27l5 1' + (R ? 'M30 23l6-1' : ''), 'var(--sun-d)', 1.700) + tien(len([[-26, 20, 13, 3], [27, 20, 12, 2.800]])) + I('M-13.500 1H13.500L18.500 12.500V15.500H-18.500V12.500z', 'var(--dv-drevo-d)') + P('M-13 1.800H13L17.500 12H-17.500z', 'var(--dv-drevo)') + C('M-14 5H14M-15.500 8.500H15.500', 'var(--dv-drevo-d)', 1.300)
      + (L ? I(el(-26, 8.500, 12, 12), 'var(--sun)') + C('M-26 8.500a2.600 2.600 0 1 1 3 2.600a5 5 0 1 1 1-7.600a8.200 8.200 0 1 1-12 9', 'var(--sun-d)', 1.900) : '') + (R ? I('M16 7H37.500V19.500H16z', 'var(--sun)') + C('M22 7.500V19M31.500 7.500V19', 'var(--coral)', 2.200) + C('M24.500 11h4M25 15.500h4M17.500 13h2.500M34 15h2.500', 'var(--sun-d)', 1.400)
      + tekvica() : ''),
    // vežička: hradbičky so zúbkami a pri vstupe dve zástavky na žrdi
    vezicka: () => { const m = z => { const X = v => n(z * v); return I(`M${X(37.500)} 17V4H${X(32)}V8H${X(27.500)}V4H${X(22)}V8H${X(17)}V22z`, 'var(--dv-kamen)') + C(`M${X(37)} 12.500L${X(17)} 14.500M${X(31)} 8.500V12.500M${X(26)} 13.500V19M${X(21)} 9V14`, 'var(--dv-kamen-d)', 1.300)
        + C(`M${X(15)} 2V-24`, 'var(--ink)', 4) + C(`M${X(15)} 2V-24`, 'var(--sun)', 1.600) + I(`M${X(16)}-24L${X(34)}-18.500L${X(16)}-12z`, z > 0 ? 'var(--teal)' : 'var(--coral)') + I(`M${X(10.500)} 25V4H${X(19.500)}V25z`, 'var(--dv-kamen)') + I(`M${X(9)} 5V1H${X(21)}V5z`, 'var(--dv-kamen-d)') + C(`M${X(11.500)} 11.500H${X(18.500)}M${X(11.500)} 18H${X(18.500)}M${X(15)} 11.500V18`, 'var(--dv-kamen-d)', 1.300); };
      return tien(len([[-26, 21, 12, 2.400], [26, 21, 12, 2.400]])) + strany.map(m).join(''); },
    // mlyn: vrecia múky, opretý mlynský kameň a doskový chodník
    mlyn: () => { const vr = vrece, ds = [[8, 10], [14.500, 12], [21.500, 14]];
      return P(ds.map(([b, w]) => `M${-w} ${b}H${w}v5.500H${-w}z`).join(''), 'var(--dv-drevo-d)') + P(ds.map(([b, w]) => `M${-w} ${b}H${w}v4H${-w}z`).join(''), 'var(--dv-drevo)') + tien(len([[-24, 21, 15, 3], [26, 20, 12, 2.800]])) + (L ? vr(-31, 17) + vr(-20, 5) + vr(-19, 21) : '')
        + (R ? I(el(27.500, 8, 11, 12), 'var(--dv-kamen-d)') + I(el(25.500, 8, 11, 12), 'var(--dv-kamen)') + C('M25.500-1.500V3.500M25.500 12.500V17.500M16.500 8H21M30 8H34.500M19 1.500l3.200 3.200M28.800 11.300l3.200 3.200M32 1.500l-3.200 3.200M22.200 11.300l-3.200 3.200', 'var(--dv-kamen-d)', 1.600) + I(el(25.500, 8, 3, 3.300), 'var(--ink)') : ''); },
    // iglu: zasnežený dvor, vyšliapané stopy, kopa snehových gúľ a červené sánky
    iglu: () => P('M-38.500 4Q-42 24-17 25-8 31 3 27 14 31 21 25 42 23 38.500 4z', 'var(--dv-kamen-m)') + P('M-37.500 2Q-41 21-17 22.500-8 28 3 24.500 14 28 21 22.500 41 20 37.500 2z', 'var(--dv-sneh)') + P(el(-3.500, 11, 3.200, 1.700) + el(3.500, 15, 3.400, 1.800) + el(-3, 19.500, 3.600, 1.900), 'var(--dv-kamen-m)') + tien([[-25, 18.500, 14, 2.600], [25, 20, 13, 2.400]])
      + [[-25, -2, 5, 5], [-29.800, 5.500, 5.300, 5.300], [-20, 5.500, 5.300, 5.300], [-32.500, 13.500, 5.500, 5.500], [-17, 13.500, 5.500, 5.500], [-24.800, 15, 5.800, 5.800]].map(k => kruhy([k], 'var(--dv-sneh)')).join('') + C('M-35.500 11q1-1.500 2.500-1.800M-27.500 12.500q1-1.500 2.500-1.800M-27.500-5q1-1.500 2.500-1.800', 'var(--sky-l)', 1.500)
      + C('M12.500 17H33Q38.500 17 37.500 10M17.500 16V9M30 16V9', 'var(--ink)', 4.200) + C('M12.500 17H33Q38.500 17 37.500 10M17.500 16V9M30 16V9', 'var(--sun)', 1.700) + I('M12 5H35.500V9.500H12z', 'var(--coral)') + C('M14 6.500H26', 'var(--coral-l)', 1.200),
    // skleník: dva drevené vyvýšené záhony, vľavo hlávky kapusty, vpravo mrkva, a krhlička
    sklenik: () => { const deb = z => I(`M${z * 38} 10H${z * 12.500}V21.500H${z * 38}z`, 'var(--dv-drevo)') + C(`M${z * 37} 15.700H${z * 13.500}`, 'var(--dv-drevo-d)', 1.400) + C(`M${z * 34.500} 11V21M${z * 16} 11V21`, 'var(--dv-drevo-d)', 2.400), zem = z => I(`M${z * 36} 5.500H${z * 14.500}L${z * 12.500} 10H${z * 38}z`, 'var(--dv-zem2)'), kap = a => I(el(a, 4, 5.400, 5.200), 'var(--dv-lis-l)') + C(`M${a - 3.500} 2.500q3.500 1 3.500 5.500m3.500-5.500q-3.500 1-3.500 5.500`, 'var(--dv-lis-d)', 1.400);
      const mr = [17.500, 25.300, 33]; return tien(len([[-25, 22, 14, 2.200], [25, 22, 14, 2.200]])) + strany.map(zem).join('') + (L ? [-32.500, -25.300, -18].map(kap).join('') : '') + (R ? C(mr.map(a => `M${a} 1l-3.500-7M${a} 1v-9M${a} 1l3.500-7`).join(''), 'var(--ink)', 4.600) + C(mr.map(a => `M${a} 1l-3.500-7M${a} 1v-9M${a} 1l3.500-7`).join(''), 'var(--dv-lis)', 2.300) + I(mr.map(a => `M${n(a - 3.300)} 0q3.300-2 6.600 0l-1 8.500h-4.600z`).join(''), 'var(--sun-d)') : '') + strany.map(deb).join('')
        + (!L ? '' : C('M-19 24.500l-7-4', 'var(--ink)', 4) + I('M-19.500 19H-9.500V28H-19.500z', 'var(--teal)') + C('M-17.500 18.500q3-5.500 6 0', 'var(--ink)', 2) + C('M-17.500 21.500h3', 'var(--teal-l)', 1.400)); },
    // zvonica: široké kamenné schody a dva štíhle cyprusy v črepníkoch
    zvonica: () => { const cy = z => { const a = z * 28; return I(`M${a - 10} 12Q${a - 12} 1 ${a - 7}-1 ${a - 9}-10 ${a - 4.500}-12 ${a - 5}-20 ${a}-25 ${a + 5}-20 ${a + 4.500}-12 ${a + 9}-10 ${a + 7}-1 ${a + 12} 1 ${a + 10} 12z`, 'var(--dv-lis)') + C(`M${a - 7} 6q1-4 5-4.500M${a - 4.500}-5.500q.5-3 3.500-4M${a - 2.500}-16q.5-2 2-3`, 'var(--dv-lis-l)', 2.200) + C(`M${a - 5} .5q5 3 11-.5M${a - 3}-10.500q3.500 2 7 0`, 'var(--dv-lis-d)', 1.400) + I(`M${a - 7.500} 12h15l-2 11h-11z`, 'var(--violet)') + I(`M${a - 8.800} 10h17.600v4h-17.600z`, 'var(--violet-d)'); };
      return tien(len([[-28, 23, 9, 2.200], [28, 23, 9, 2.200]])) + [[12.500, 14], [7, 11.500]].map(([b, w]) => I(`M${-w - 1.500} ${b}v4.500H${w + 1.500}v-4.500z`, 'var(--dv-kamen-d)') + P(`M${-w} ${b - 4.500}H${w}l1.500 5H${-w - 1.500}z`, 'var(--dv-kamen)')).join('') + C(`M-9 21.500H9`, 'var(--ds-cesta-o)', 1.200) + strany.map(cy).join(''); },
  };
  return `<g class="ds-vstup" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(zrk ? -s * k : s * k).toFixed(3)} ${(s * k).toFixed(3)})">${m[2] ? V[typ === 'dom' ? 'domov' : typ]() : ''}${mal && typ !== 'chalupka' ? [-1, 1].map((q, i) => !m[i] ? '' : m[i] > 1 ? `<g transform="translate(${-3 * q} -4)">${mala(q)}</g>` : mala(q)).join('') : ''}</g>`;
};
// pevné miesta hier (posun od stredu, päta, mierka); hra dostane miesto podľa poradia ceny vo svojom vekovom zozname
// 5.1 (20. 11.): rozložené tak, aby sa budovy hier, hlavný dom, strom, truhlička a smerovník neprekrývali a nestáli na miestach dieťaťa (overené obdĺžnikmi)
const DS_HRY_MIESTA = [[-150, 436, .84], [-95, 526, .95], [190, 440, .86], [110, 540, .95], [-205, 350, .74], [205, 350, .74], // prvé (najlacnejšie) hry vpredu pri strome
  [-300, 464, .9], [250, 515, .93], [-300, 372, .77], [300, 410, .83], [-150, 292, .62], [150, 292, .62], [250, 600, 1.02],
  [-128, 238, .5], [128, 238, .5], [-250, 240, .52], [0, 214, .46]]; // 5.1: miesta pre nové hry (09b-hry-51.js)
const DS_MIESTO_HRY = { zvieromix: [-334, 600, .92] }; // 5.19: hra pridaná neskôr má vlastné miesto, aby sa ostatné hry (a cesty k nim) v uložených dedinkách nepohli
const DS_DOM = [-230, 606, .98]; // hlavný dom vpredu vľavo od cesty, blízko stromu (na telefóne sú pri prvom pohľade oba)
const DS_STROM = [0, 404, .64]; // strom múdrosti na námestí v strede (mierka kresby stromSvg)
// polia na druhom kopci [x0, x1, y0, y1, farba, druh, bodky] a kvety lúky pri ceste [x pred dsSx, päta, mierka, kresba] (chodníky sa im vyhnú)
// 5.17: susedia sa dotýkajú (záhumienky ako prešívaná deka); x platí na spodnej hrane, nahor sa zbiehajú k obzoru (polia())
const DS_POLIA = [[232, 312, 266, 302, 1, 'b', 'var(--ds-kv4)'], [312, 398, 262, 300, 4, 'r'], [398, 466, 265, 298, 2, 'b', 'var(--ds-kv2)'],
  [926, 984, 264, 300, 3, 'r'], [984, 1040, 260, 299, 5, 'b', 'var(--ds-kv3)'], [1040, 1094, 263, 297, 4, 'r'], [1160, 1230, 264, 300, 2, 'b', 'var(--ds-kv2)'], [1230, 1300, 262, 299, 3, 'r']];
const DS_LUKA = [[485, 470, .55, 'kvety'], [626, 532, .6, 'tulipany'], [672, 574, .7, 'ker'], [430, 560, .55, 'kvety']];
// 5.17 zákutia [druh, x, y, veľkosť], kvetinové záhony [x, y, polomer, druh, farba] a kytice [x, y, farba]: pri vode, na úpätiach, v oblúkoch cesty a v rohoch.
// Telefón vidí pri prvom pohľade len x 400 až 780 (tablet 390 až 790, počítač 70 až 1110), preto má stred vlastné skupinky.
const DS_ZAKUTIA = [['smreky', 86, 288, 1.1], ['krik', 122, 292, .8], ['dub', 546, 316, 1], ['ceresna', 588, 330, .86], ['krik', 512, 324, .85], ['smreky', 604, 280, .8], ['krik', 640, 288, .7], ['lipa', 836, 326, .95], ['krik', 866, 334, .8], ['dub', 1112, 316, 1.05], ['krik', 1142, 324, .85],
  ['dub', 112, 404, 1.12], ['ceresna', 164, 416, .92], ['krik', 74, 418, 1], ['breza', 302, 424, .95], ['smreky', 1006, 384, .95], ['krik', 964, 396, .85], ['ceresna', 1088, 412, 1], ['krik', 1122, 420, .9],
  ['breza', 640, 508, .88], ['krik', 604, 516, .75], ['krik', 752, 470, .8], ['dub', 806, 484, .92], ['skala', 218, 480, .9], ['smreky', 62, 508, 1.05], ['lipa', 128, 520, 1], ['krik', 92, 530, .9], ['lipa', 1074, 508, 1.05], ['krik', 1036, 516, .85], ['skala', 900, 482, .7],
  ['krik', 556, 598, .62], ['dub', 72, 634, 1.05], ['krik', 128, 646, .95], ['skala', 316, 644, .85], ['krik', 846, 606, .8], ['smreky', 1092, 622, 1], ['krik', 1048, 634, .85],
  ['lipa', 1186, 350, 1], ['smreky', 1352, 352, 1.1], ['dub', 1262, 392, 1.05], ['ceresna', 1196, 486, 1], ['dub', 1336, 512, 1.1], ['krik', 1288, 520, 1], ['lipa', 1262, 622, 1.05], ['smreky', 1356, 636, 1.05], ['skala', 1196, 636, .9]];
const DS_KOBERCE = [[96, 352, 32, 'margareta', 6], [560, 340, 40, 'margareta', 4], [778, 494, 36, 'levandula', 2], [196, 426, 46, 'margareta', 1], [250, 492, 40, 'levandula', 2], [578, 524, 46, 'margareta', 1], [958, 410, 44, 'mak', 3],
  [150, 536, 42, 'mak', 3], [824, 622, 42, 'margareta', 5], [230, 652, 50, 'levandula', 2], [1040, 644, 46, 'margareta', 1], [1240, 512, 46, 'levandula', 2]];
const DS_KYTICE = [[176, 366, 1], [726, 470, 4], [664, 512, 2], [188, 486, 4], [1290, 640, 4], [1160, 494, 1]];
const dsNah = s => () => (s = (s * 9301 + 49297) % 233280) / 233280; // náhoda so semenom: kresba je vždy rovnaká
const dsR = v => Math.round(v * 10); // desatiny ako celé číslo (relatívne kroky v path sa tak nerozídu)
// kratší zápis path (bez zbytočných núl a medzier): kresba je rovnaká, textu je asi o pätinu menej
const dsSkrat = h => h.replace(/ d="[^"]+"/g, d => d.replace(/(\d)\.0(?!\d)/g, '$1').replace(/(^|[^\d.])0\.(\d)/g, '$1.$2').replace(/ -/g, '-').replace(/([a-zA-Z]) /g, '$1'));
// trs trávy ako kúsok cesty (d) bez transform, aby sa stovky trsov zmestili do jednej path
const dsTrs = (x, y, s) => { const n = v => (v * s).toFixed(1), q = (a, b, c, d) => `q${n(a)} ${n(b)} ${n(c)} ${n(d)}`; return `M${(x - 6 * s).toFixed(1)} ${y.toFixed(1)}${q(-1, -5, -5, -8)}${q(6, 1, 7, 6)}${q(0, -7, -1, -12)}${q(5, 5, 4, 12)}${q(2, -6, 7, -8)}${q(-3, 5, -4, 10)}z`; };
// voľby položenej veci: reťazec, znak i = i-tá voľba z DEDINKA_VOLBY[kľúč] (poradie kľúčov), '0' = základ, '1' = prvá hodnota, '2' = druhá…
function dedVolby(kluc, r) {
  const o = {}, V = (typeof DEDINKA_VOLBY !== 'undefined' && DEDINKA_VOLBY[kluc]) || {};
  Object.keys(V).forEach((dim, i) => {
    const n = parseInt((r || '')[i] || '0', 36), v = n > 0 ? V[dim][n - 1] : undefined; if (v === undefined) return;
    const [a, b] = dim.split('.'); if (b) (o[a] = o[a] || {})[b] = v; else o[a] = v;
  });
  return o;
}
// kľúč kresby veci z katalógu (nábytková lampa má v kresbách iný kľúč; zámoček je v kresbách, hoci katalóg kresbu ešte nemá)
const dedKresba = id => { const v = typeof DED_VEC !== 'undefined' && DED_VEC[id]; if (!v) return null; if (id === 'lampa_izba') return 'nab.lampa'; const k = v.kresba ? v.kresba[1] : id; return dedinkaKresby.RAMCEK[k] ? k : null; };

const DedScena = {
  x: null, // posun scény do strán ako podiel (stred pohľadu / šírka scény): ostane pri návrate z hry, otočení aj pri stavaní, hoci sa zmení mierka
  navrat: null, // {id, zisk}: z ktorej hry sa dieťa vrátilo (hviezdy sa ukážu pri mieste hry)
  hry() { return HRY_VID().sort((a, b) => a.cena - b.cena); },
  // hry v dedinke: odomknuté (aj spiace pri vädnúcom strome) a najbližšia zamknutá ako stavenisko; ostatné ešte nie sú postavené
  miestaHier() {
    const vs = this.hry(), mam = bodyHry(); let dalsia = false, i = 0;
    return vs.map(h => {
      const [dx, y, s] = DS_MIESTO_HRY[h.id] || DS_HRY_MIESTA[i++] || DS_HRY_MIESTA[DS_HRY_MIESTA.length - 1], ok = mam >= h.cena, spi = !ok && st.body >= h.cena;
      if (!ok && !spi) { if (dalsia) return null; dalsia = true; }
      return { h, x: DS_X + dx, y, s, stav: ok ? 'ok' : spi ? 'spi' : 'stavba' };
    }).filter(Boolean);
  },
  stromInfo() {
    const pocet = st.dni.length, i = stromStupen(pocet), s = seria(), S0 = STROM_STUPNE[i], hn = hnStupen(), naStrome = Math.min(s, S0.plody), kos = Math.max(0, s - S0.plody);
    return { i, hn, naStrome, kos, popis: `Strom múdrosti: ${S0.n.toLowerCase()}${hn ? ', ' + HN_TEXT[hn].n.toLowerCase() : ''}. Otvoriť` };
  },
  // jedna vec scény: obal na ťuknutie (bez transform atribútu, aby sa dal jemne zväčšiť) okolo kresby
  tuk(ded, popis, telo, tr = '') { return `<g class="ds-tuk${tr}" data-ded="${ded}" role="button" tabindex="0" aria-label="${esc(popis)}">${telo}</g>`; },
  // cenovka stojí vedľa stavby: prvé miesto (vpravo, vľavo, o kúsok ďalej), kde stĺpik nie je na chodníku a tabuľka neprekrýva suseda; inak najmenej zlé
  cenaKde(m, k, P = this.prekazky()) {
    const y = m.y + 2, d = 26 * m.s + 13 * k, ch = this._chodniky, cesta = x => (ch && ch.maska && ch.maska(x, y)) || Math.abs(x - dsCx(y)) < dsCw(y) / 2 + 3;
    const zle = x => (cesta(x - 2 * k) || cesta(x + 2 * k) ? 5 : 0) + P.filter(o => o.typ !== 'luka' && !(o.typ === 'hra' && Math.abs(o.y - m.y) < .1 && o.l < m.x && o.p > m.x) && o.l < x + 22 * k && o.p > x - 22 * k && (o.y > m.y ? o.y + o.h < y - 14 * k : o.y > y - 30 * k)).length * 2;
    return [d, -d, d + 9 * k, -d - 9 * k, d + 18 * k, -d - 18 * k].map((q, i) => [m.x + q, zle(m.x + q) + i * .1]).reduce((a, b) => b[1] < a[1] ? b : a)[0];
  },
  cenovka(x, y, cena, k = 1) {
    return `<g class="ds-cena" transform="translate(${x.toFixed(1)} ${y}) scale(${k})"><path d="M-2.500 1l.5-15h3.500l.5 15z" fill="var(--dv-drevo-d)" stroke-width="1.8"/><path d="M-24-28.500l2.500-3L23-32.500l1.500 2.500-.5 15.500-2 2.500-45 .5-1.500-2.500z" fill="var(--dv-drevo)" stroke-width="2.200"/><path d="M-20-14.800h13M4-14.200h15M-21-28.800h9M9-29.500h11" fill="none" stroke="var(--dv-drevo-d)" stroke-width="1.300"/>
      <path d="M-14 -27.500l1.400 2.900 3.200.4-2.400 2.200.6 3.100-2.800-1.600-2.800 1.600.6-3.100-2.400-2.200 3.200-.4z" fill="var(--sun)" stroke-width="1.200"/>
      <text x="7" y="-17.500" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="12" fill="var(--dv-biela)" stroke="none">${cena}</text><path d="${dsTrs(-5, 2.500, .6)}${dsTrs(5, 3, .7)}" fill="var(--ds-trava)" stroke="none"/></g>`;
  },
  // v59: prekážky na zemi (veci dieťaťa, hlavný dom, hry, lampy, smerovník, truhlička, kvety na lúke): { l, p, y, h, s, typ }
  // l a p = ľavý a pravý okraj, y = päta, h = výška (záporná, od päty). Chodníky ich obchádzajú, zvieratká sa o ne zastavia.
  prekazky() {
    const R = dedinkaKresby.RAMCEK, out = [], d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2;
    const pridaj = (x, y, s, r, zrk, typ, kl) => { const l = zrk ? x - (r[0] + r[2]) * s : x + r[0] * s; out.push({ l, p: l + r[2] * s, y, h: r[1] * s, s, typ, kl }); };
    Object.entries((d && d.miesta) || {}).forEach(([kl, [typ, zrk]]) => { const vec = DED_VEC[typ], kres = vec && dedKresba(typ), m = kres && dedMiesto(kl, vec.sirka);
      if (m && m.rad <= rady) pridaj(m.x, m.y, m.s, R[kres] || [-20, -40, 40, 40], !!zrk, typ, kl); });
    { const [dx, y, s] = DS_DOM; pridaj(DS_X + dx, y, s, R.domov, false, 'dom'); }
    this.miestaHier().forEach(m => pridaj(m.x, m.y, m.s, R[m.stav === 'stavba' ? 'lesenie' : m.h.id] || [-40, -80, 80, 80], false, 'hra'));
    [-1, 1].forEach(z => pridaj(DS_X + z * 100, 418, .58, [-9, -62, 18, 62], false, 'lampa'));
    pridaj(DS_X + 70, 628, .9, [-12, -64, 26, 64], false, 'smer'); // smerovník Cesta mesiaca (27-dedinka-cesta.js)
    if (typeof Dedinka !== 'undefined' && Dedinka.cakajuTruhly && Dedinka.cakajuTruhly().length) pridaj(DS_X - 84, 618, .78, [-44, -70, 88, 72], false, 'truhla');
    DS_LUKA.forEach(([x0, y, s, k]) => pridaj(dsSx(x0), y, s, R[k] || [-20, -24, 40, 24], false, 'luka'));
    return out;
  },
  // chodníky: zoznam [{ b: body stredu [[x, y]…], w: šírka podľa hĺbky }]. Kreslí ich krajina() pod všetky veci.
  // v59: chodník sa hľadá po mriežke (ako po políčkach): od dverí najprv kúsok dopredu, potom najlacnejšou cestou k hlavnej ceste, k námestiu
  // alebo k už hotovému chodníku. Päty vecí sú zakázané (nič nestojí na chodníku), za vecou (kde by chodník nebolo vidieť), na poliach a tesne pri veciach
  // je drahšie, jazierko a okraj mapy zakázané. Z bodov mriežky sa urobí hladká krivka. Kvety lúky sa potom chodníkom vyhnú (maska).
  chodniky() {
    const K = typeof dedinkaKresby !== 'undefined' ? dedinkaKresby : null, prek = this.prekazky();
    const dedDx = (k, zrk) => { const c = this._dvere || (this._dvere = {}); if (!(k in c)) c[k] = (K && K.dvereX ? K.dvereX(k) : null) || 0; return zrk ? -c[k] : c[k]; };
    const sir = k => K && K.dvereX && K.dvereX(k) != null ? K.dvereSirka(k) : 9; // polovica šírky dverí; vstup hry bez dverí (brana) má 9
    const dvere = [], kamene = [];
    { const [dx, y, s] = DS_DOM; dvere.push({ x: DS_X + dx + dedDx('domov') * s, y, s, w: sir('domov') * s, dvor: dsDvor('dom'), vx: DS_X + dx, typ: 'dom' }); }
    this.miestaHier().forEach(m => { if (m.stav !== 'stavba') dvere.push({ x: m.x + dedDx(m.h.id) * m.s, y: m.y, s: m.s, nov: DS_MIESTO_HRY[m.h.id] ? 1 : 0, w: sir(m.h.id) * m.s, h: K && K.dvereX && K.dvereX(m.h.id) != null ? 0 : 9 * m.s }); }); // hra bez dverí má vlastný vstup (brana)
    const d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2;
    Object.entries((d && d.miesta) || {}).forEach(([kl, [typ, zrk]]) => {
      const vec = DED_VEC[typ], m = vec && dedMiesto(kl, vec.sirka); if (!m || m.rad > rady) return;
      if (vec.sk === 'domcek') dvere.push({ x: m.x + dedDx(dedKresba(typ) || typ, !!zrk) * m.s, y: m.y, s: m.s, w: sir(dedKresba(typ) || typ) * m.s, dvor: dsDvor(typ), vx: m.x, typ });
      if (typ === 'kamen_cesta') kamene.push({ x: m.x, y: m.y - 2 * m.s, s: m.s, kamen: 1 });
    });
    // mriežka: bunka 7 × 4 jednotky scény (výška je v perspektíve stlačená)
    const GX = 7, GY = 4, Y0 = 214, C = Math.ceil(DS_W / GX) + 1, RW = Math.ceil((DS_H + 8 - Y0) / GY) + 1, N = C * RW;
    const cena = new Float32Array(N).fill(1), ciel = new Uint8Array(N);
    const bi = x => Math.max(0, Math.min(C - 1, Math.round(x / GX))), bj = y => Math.max(0, Math.min(RW - 1, Math.round((y - Y0) / GY)));
    const plocha = (x0, x1, y0, y1, f) => { for (let j = bj(y0); j <= bj(y1); j++) for (let i = bi(x0); i <= bi(x1); i++) { const k = j * C + i; if (cena[k] < f) cena[k] = f; } };
    const elipsa = (cx, cy, rx, ry, f) => { for (let j = bj(cy - ry); j <= bj(cy + ry); j++) for (let i = bi(cx - rx); i <= bi(cx + rx); i++) { const x = i * GX, y = Y0 + j * GY; if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && cena[j * C + i] < f) cena[j * C + i] = f; } };
    DS_POLIA.forEach(([x0, x1, y0, y1]) => plocha(x0, x1, y0 - 4, y1 + 2, 3));
    // 5.16: zakázaný je pôdorys (päta) veci; za vecou je chodník drahší len mierne (krátky kúsok skrytý za domom vyzerá prirodzene, veľká slučka okolo neho nie)
    const pody = [], tela = [];
    prek.forEach(o => { if (o.typ === 'kamen_cesta') return; const s = Math.max(.45, o.s), r = [o.l - 2, o.p + 2, o.y - 11 * s, o.y + 5 * s];
      plocha(o.l - 9, o.p + 9, o.y - 15 * s, o.y + 9 * s, 2); plocha(o.l, o.p, o.y + o.h * .85, o.y - 9 * s, 12); plocha(r[0], r[1], r[2], r[3], Infinity); pody.push(r); if (o.typ !== 'luka') tela.push([o.l + 1, o.p - 1, o.y + o.h * .85, r[2]]); });
    // 5.17: pás pred budovou je drahý, aby cesta nešla popod dom; vlastný chodník ním prejde rovno od dverí (začiatok hľadania je až pod ním)
    prek.forEach(o => { if (o.typ === 'dom' || o.typ === 'hra' || (DED_VEC[o.typ] || {}).sk === 'domcek') plocha(o.l - 4, o.p + 4, o.y + 5 * o.s, o.y + 22 * o.s, 3); plocha(o.l - 2, o.p + 2, o.y + 5 * o.s, o.y + 13 * o.s, 10); });
    dvere.forEach(v => plocha(v.x - v.w - 10 * v.s, v.x + v.w + 10 * v.s, v.y + 5 * v.s, v.y + 20 * v.s + (v.h || 0), 8)); // cudzí chodník nevojde do dvora pred dverami
    const [jx, jy] = DS_JAZERO; elipsa(jx, jy, 90, 30, Infinity);
    // veci po veľkých štvorcoch 64 × 32, aby sa pre bod skúšali len blízke (rýchlosť)
    const KX = 24, blok = [], doBloku = (zoz, okr) => { const B = Array.from({ length: KX * 24 }, () => []); zoz.forEach(r => { for (let y = Math.max(0, (r[2] - okr) >> 5); y <= Math.min(23, (r[3] + okr) >> 5); y++) for (let x = Math.max(0, (r[0] - okr) >> 6); x <= Math.min(KX - 1, (r[1] + okr) >> 6); x++) B[y * KX + x].push(r); }); return B; };
    blok.push(doBloku(pody, 17), doBloku(tela, 1));
    const vBloku = (B, x, y, m) => { const z = B[(y >> 5) * KX + (x >> 6)]; if (z) for (const r of z) if (x > r[0] - m && x < r[1] + m && y > r[2] - m && y < r[3] + m) return true; return false; };
    const zakaz = (x, y, m = 0) => ((x - jx) / (80 + m)) ** 2 + ((y - jy) / (25 + m)) ** 2 < 1 || vBloku(blok[0], x, y, m), za = p => vBloku(blok[1], p[0], p[1], 0);
    for (let j = 0; j < RW; j++) { cena[j * C] = cena[j * C + C - 1] = Infinity; if (Y0 + j * GY < 226) for (let i = 0; i < C; i++) if (Math.abs(i * GX - dsCx(226)) > 26) cena[j * C + i] = Infinity; /* za obzorom len pri konci cesty (hra na jej konci) */ }
    // ciele: hlavná cesta, predná polovica námestia; za korunou stromu cesta nie je cieľ (chodník by tam nebolo vidieť)
    for (let j = 0; j < RW; j++) { const y = Y0 + j * GY; if (y < 234) continue; /* 5.17: cesta je nakreslená až od hrebeňa */ const cx = dsCx(y), hw = dsCw(y) / 2 - 1.5;
      for (let i = bi(cx - hw); i <= bi(cx + hw); i++) { const k = j * C + i; ciel[k] = y > DS_STROM[1] - 6 || y < DS_STROM[1] - 178 || Math.abs(i * GX - DS_X) > 74 ? 1 : 0; cena[k] = 1; } } // 5.17: oblúk cesty vedľa koruny je vidieť, tam sa chodník napojiť smie
    plocha(DS_X - 118, DS_X + 118, DS_STROM[1] - 172, DS_STROM[1] - 8, 6);
    for (let j = bj(DS_STROM[1]); j <= bj(DS_STROM[1] + 21); j++) for (let i = bi(DS_X - 82); i <= bi(DS_X + 82); i++) { const x = i * GX, y = Y0 + j * GY; if (((x - DS_X) / 80) ** 2 + ((y - DS_STROM[1]) / 20) ** 2 < 1) ciel[j * C + i] = 1; }
    // hľadanie (Dijkstra s binárnou haldou), skončí pri prvom cieli
    const dist = new Float64Array(N), odkial = new Int32Array(N), H = new Int32Array(N * 12), HD = new Float64Array(N * 12); let nH = 0, minV = 0; // typové polia, aby hľadanie nerobilo smeti
    const vloz = (k, v) => { let i = nH++; while (i) { const r = (i - 1) >> 1; if (HD[r] <= v) break; H[i] = H[r]; HD[i] = HD[r]; i = r; } H[i] = k; HD[i] = v; };
    const vyber = () => { const k = H[0]; minV = HD[0]; nH--; const lk = H[nH], lv = HD[nH]; if (nH) { let i = 0; for (;;) { let a = 2 * i + 1; if (a >= nH) break; if (a + 1 < nH && HD[a + 1] < HD[a]) a++; if (HD[a] >= lv) break; H[i] = H[a]; HD[i] = HD[a]; i = a; } H[i] = lk; HD[i] = lv; } return k; };
    const SUS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [-2, 1], [2, -1], [-2, -1]].map(([a, b]) => [a, b, Math.hypot(a * GX, b * GY * 1.5)]), SA = SUS.map(q => q[0]), SB = SUS.map(q => q[1]), SL = SUS.map(q => q[2]);
    const hladaj = (x, y) => {
      const z = bj(y) * C + bi(x); if (ciel[z]) return [z];
      dist.fill(Infinity); dist[z] = 0; odkial[z] = -1; nH = 0; vloz(z, 0);
      while (nH) { const k = vyber(), v = minV; if (v > dist[k]) continue; if (ciel[k]) { const out = []; for (let q = k; q >= 0; q = odkial[q]) out.push(q); return out.reverse(); }
        const i = k % C, j = (k - i) / C;
        for (let s = 0; s < 12; s++) { const a = SA[s], b = SB[s], l = SL[s], ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= C || jj >= RW) continue; const kk = jj * C + ii, c = cena[kk]; if (c === Infinity) continue;
          if (a && b && (Math.abs(a) === 2 ? cena[j * C + i + a / 2] === Infinity || cena[jj * C + i + a / 2] === Infinity : cena[j * C + ii] === Infinity && cena[jj * C + i] === Infinity)) continue; // 5.16: krok nesmie preskočiť roh veci
          const nv = v + l * c; if (nv < dist[kk]) { dist[kk] = nv; odkial[kk] = k; vloz(kk, nv); } } }
      return null;
    };
    // 5.16: body mriežky → rovnomerné body po 6 jednotkách → postupné vyhladzovanie. Bod sa pohne, len ak ani on, ani úsečky k susedom nezasiahnu pôdorys veci alebo jazierko,
    // takže hladký chodník nikdy nevojde do domu a nikdy sa nevracia k hranatej ceste po políčkach. Začiatok a koniec sú pevné.
    const rovnaj = (b, d) => { const o = [b[0]]; let zv = 0; for (let i = 1; i < b.length; i++) { const p = b[i - 1], q = b[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); let t = d - zv; for (; t < L; t += d) o.push([p[0] + (q[0] - p[0]) * t / L, p[1] + (q[1] - p[1]) * t / L]); zv = L - (t - d); }
      const k = b[b.length - 1], z = o[o.length - 1]; if (o.length > 1 && Math.hypot(k[0] - z[0], k[1] - z[1]) < d * .6) o.pop(); o.push(k); return o; };
    const volny = (p, a, c, m) => !zakaz(p[0], p[1], m) && !zakaz((p[0] + a[0]) / 2, (p[1] + a[1]) / 2, m) && !zakaz((p[0] + c[0]) / 2, (p[1] + c[1]) / 2, m);
    let makke = true; // vyhladenie nesmie zatiahnuť chodník za dom (ibaže by ostal ostrý zlom)
    const hlad = (b, n, m) => { for (let k = 0; k < n; k++) for (let i = 1; i < b.length - 1; i++) { const a = b[i - 1], c = b[i + 1], p = [(a[0] + 2 * b[i][0] + c[0]) / 4, (a[1] + 2 * b[i][1] + c[1]) / 4]; if (volny(p, a, c, m) && (!makke || !za(p) || za(b[i]))) b[i] = p; } return b; };
    // dlhý chodník cez voľnú lúku sa jemne vlní (nie ako pod pravítkom); pri koncoch vlna slabne, aby chodník presne trafil dvere aj cieľ
    const vlna = b => { const n = b.length, L = n * 6; if (L < 120) return b; const fz = (b[0][0] * 13 + b[0][1] * 7) % 6.28;
      const o = b.map((p, i) => { if (!i || i === n - 1) return p; const a = b[i - 1], c = b[i + 1], dx = c[0] - a[0], dy = c[1] - a[1], q = Math.hypot(dx, dy) || 1, t = i / n, v = 4.2 * dsMier(p[1]) * Math.sin(i * 6 / 150 * 6.28 + fz) * Math.min(1, t * 5, (1 - t) * 5); return [p[0] - dy / q * v, p[1] + dx / q * v]; });
      for (let i = 1; i < n - 1; i++) if (!volny(o[i], o[i - 1], o[i + 1]) || (za(o[i]) && !za(b[i]))) return b; return o; };
    // napojenie: koniec chodníka sa pritiahne presne na stred chodníka, ku ktorému prišiel (inak končil vedľa neho guľatým výbežkom)
    const pritiahni = (p, ch) => { let m = 1e9, z = null; ch.forEach(({ b }) => { for (let i = 0; i < b.length - 1; i++) { const a = b[i], c = b[i + 1], dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))), x = a[0] + dx * t, y = a[1] + dy * t, v = Math.hypot(p[0] - x, p[1] - y); if (v < m) { m = v; z = [[x, y], b, i + 1]; } } }); if (m >= 16) return null;
      const o = [z[0]]; let L = 0, u = z[0]; for (let i = z[2]; i < z[1].length && L < 30 * dsMier(u[1]); i++) { const q = z[1][i], d = Math.hypot(q[0] - u[0], q[1] - u[1]); if (d < .5) continue; L += d; o.push(q); u = q; } return o; }; // a ide s ním ešte kúsok smerom k ceste: spoj je oblúk, nie zúbok
    // najostrejší zlom krivky (uhol medzi úsekmi dlhými aspoň 4 jednotky)
    const ostrost = b => { let z = b[0], u = null, m = 0; for (let i = 1; i < b.length; i++) { const p = b[i], dx = p[0] - z[0], dy = p[1] - z[1]; if (dx * dx + dy * dy < 16) continue; const a = Math.atan2(dy, dx); if (u !== null) { const r = Math.abs(a - u); m = Math.max(m, r > Math.PI ? 2 * Math.PI - r : r); } u = a; z = p; } return m; };
    // východ z dverí: kúsok rovno dole (ako schodík) a mäkký oblúk do chodníka; z oblúkov, ktoré sa zmestia, ten najmenej ostrý
    const vychod = (z, b, s) => { let naj = [z].concat(b), nu = ostrost([[z[0], z[1] - 4]].concat(naj.slice(0, 14))); if (b.length < 2) return naj;
      for (const D of [44, 34, 26, 20, 14]) for (const h of [0, 5, 10]) { let L = 0, m = 0; while (m < b.length - 1 && L < D * s) { m++; L += Math.hypot(b[m][0] - b[m - 1][0], b[m][1] - b[m - 1][1]); }
        const k = b[m], nb = Math.max(4, Math.ceil(Math.hypot(k[0] - z[0], k[1] - z[1]) / 5)), o = Array.from({ length: nb + 1 }, (_, i) => { const t = i / nb, u = 1 - t, y = b[0][1] + h * s; return [u * u * z[0] + 2 * u * t * b[0][0] + t * t * k[0], u * u * z[1] + 2 * u * t * y + t * t * k[1]]; });
        if (o.some((p, i) => i > nb * .3 && (zakaz(p[0], p[1]) || (i < nb && zakaz((p[0] + o[i + 1][0]) / 2, (p[1] + o[i + 1][1]) / 2))))) continue; const c = o.concat(b.slice(m + 1)), q = ostrost([[z[0], z[1] - 4]].concat(c.slice(0, 24))); if (q < nu - .08) { nu = q; naj = c; } if (nu < .6) return naj; }
      return naj; };
    const hlavna = new Uint8Array(ciel); // hlavná cesta a námestie (bez chodníkov)
    const oznac = (b, od = 0) => { let L = 0; for (let i = 0; i < b.length - 1; i++) { const [p, q] = [b[i], b[i + 1]]; L += Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < od) continue; /* do dvora pred dverami sa iný chodník nepripája */ const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3);
      for (let t = 0; t <= n; t++) { const x = p[0] + (q[0] - p[0]) * t / n, y = p[1] + (q[1] - p[1]) * t / n, ci = bi(x), cj = bj(y);
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = ci + di, jj = cj + dj; if (ii > 0 && jj >= 0 && ii < C - 1 && jj < RW) { const k = jj * C + ii; ciel[k] = 1; if (cena[k] !== Infinity) cena[k] = 1; } } } } };
    // poradie: najprv dvere najbližšie k ceste, hra s vlastným miestom (DS_MIESTO_HRY) po nich, aby nezmenila chodníky k ostatným, kamienky nakoniec
    const kCeste = v => Math.abs(v.x - dsCx(v.y)) / Math.max(.4, v.s);
    const uzly = dvere.sort((a, b) => (a.nov || 0) - (b.nov || 0) || kCeste(a) - kCeste(b)).concat(kamene.sort((a, b) => kCeste(a) - kCeste(b))), out = [];
    const DVOR = [28, 24, 20, 16, 13], trasa = v => {
      // 5.16: začiatok = prvé voľné políčko pod dverami (v zadnom rade padalo na zakázané políčko vlastnej päty a chodník ostal hranatý)
      // 5.17: dvor pred dverami je rovný (28 jednotiek pri mierke 1); keď tam stojí iná vec alebo by ho zakryla, skráti sa
      let sy = v.y; if (!v.kamen) for (const F of DVOR) { sy = Math.min(DS_H + 6, v.y + Math.max(11, F * v.s) + (v.h || 0)); let ok = true; for (let y = v.y + 8 * v.s; y <= sy + 3; y += 3) if ((cena[bj(y) * C + bi(v.x)] === Infinity && y > v.y + 9 * v.s) || za([v.x, y])) ok = false; if (ok) break; }
      const F = sy - v.y; for (let i = 0; i < 5 && !v.kamen && cena[bj(sy) * C + bi(v.x)] === Infinity && sy < DS_H; i++) sy += GY;
      const cesta = hladaj(v.x, sy); if (!cesta) return null;
      let b = cesta.map(k => { const i = k % C; return [i * GX, Y0 + (k - i) / C * GY]; }); b[0] = [v.x, sy];
      const kon = cesta[cesta.length - 1]; if (!hlavna[kon]) { const z = pritiahni(b[b.length - 1], out); if (z) { if (b.length > 1) b.pop(); b.push(...z); } }
      if (!v.kamen && cesta.length < 4 && hlavna[kon]) { const y = v.y + 26; return { b: [[v.x, v.y - 1], [v.x, v.y + 8], [(v.x + dsCx(y)) / 2, v.y + 17], [dsCx(y), y]], dvere: true, w: v.w, F, dvor: v.dvor, s: v.s, hl: 1 }; } // dvere rovno pri hlavnej ceste (hra na jej konci): len krátky rovný kúsok
      // najprv s odstupom od vecí, potom doladiť: okolo rohu ostane oblúk, nie hrana. Keď je kdesi ostrý zlom, skúsia sa ďalšie odstupy a vyberie sa najhladší výsledok
      const sur = b; let nu = 9;
      const MOZ = [[7, 30, 6], [4, 12, 8], [12, 40, 10], [2, 60, 14], [0, 20, 0], [16, 20, 24], [7, 60, 40], [3, 6, 3], [9, 16, 16], [0, 4, 2], [5, 4, 20], [0, 120, 60]];
      for (let u = 0; u < MOZ.length * 2 && nu >= 1; u++) { const [m, n, k] = MOZ[u % MOZ.length]; makke = u < MOZ.length;
        let c = hlad(rovnaj(hlad(vlna(hlad(rovnaj(sur, 6), n, m)), 6, m / 2), 6), k); if (!v.kamen) c = [[v.x, v.y - 1], [v.x, v.y + F * .25]].concat(vychod([v.x, v.y + F * .5 + (v.h || 0) * .5], c, v.s));
        for (const d of [0, 3, 6]) { if (d) c = hlad(c.slice(), 3); const q = ostrost(c); if (q < nu - .02) { nu = q; b = c; } if (nu < 1) break; } }
      return { b, dvere: !v.kamen, w: v.w, F, dvor: v.dvor, s: v.s, hl: hlavna[kon] };
    };
    // 5.17: medzi stenou a chodníkom, ktorý vedie popred dom, ostane pásik trávy (aspoň 3 body na telefóne) a pred dvorčekom miesto na jeho predmety.
    // Body pri stene sa posunú nižšie a kraj posunu sa vyhladí. Posun platí, len ak chodník nevojde do veci, nepribudne z neho nič schované a nevznikne zlom; inak sa skúsi menší.
    const steny = prek.filter(o => o.typ === 'hra' || (DED_VEC[o.typ] || {}).sk === 'domcek').map(o => [o.l - 4, o.p + 4, o.y + 2 * o.s, o.y + ((DED_VEC[o.typ] || {}).sk === 'domcek' ? Math.max(4, 14 * o.s) : 4)]);
    const skryte = b => { let L = 0, beh = 0, naj = 0; for (let i = 1; i < b.length; i++) { const p = b[i - 1], q = b[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(d / 2); for (let k = 0; k < n; k++) { const x = p[0] + (q[0] - p[0]) * k / n, y = p[1] + (q[1] - p[1]) * k / n; if (za([x, y]) || za([x, y - 1.5])) { L += d / n; beh += d / n; if (beh > naj) naj = beh; } else beh = 0; } } return [L, naj]; }; // [spolu, najdlhší súvislý kúsok]
    const odstup = (b, v, kde) => { const n = b.length, kon = z => { let m = 9, d = 0; for (const c of kde) for (let i = 0; i < c.b0.length; i++) { const x = c.b0[i][0] - z[0]; if (x > 9 || x < -9) continue; const q = Math.hypot(x, c.b0[i][1] - z[1]); if (q < m) { m = q; d = c.b[i][1] - c.b0[i][1]; } } return d; }; // o koľko sa posunul chodník, na ktorý sa tento napája
      const k3 = Math.max(1, n - 3), chv = b.map((p, i) => i < k3 ? 0 : kon(p)), kl = g => { for (let i = k3; i < n; i++) g[i] = chv[i]; return g; }, h = b.map((p, i) => { if (i < 2 || i >= k3 || n < 8 || (!v.kamen && Math.abs(p[0] - v.x) < 6 * v.s && p[1] < v.y + 30 * v.s)) return 0; let d = 0; const m = 8.5 * dsMier(p[1]);
        for (const [l, q, y, t] of steny) if (p[0] > l && p[0] < q && p[1] > y && p[1] < t + m) d = Math.max(d, t + m - p[1]); return Math.min(d, 7); });
      if (!h.some(d => d > .3) && !chv.some(d => d > .3)) return b; const siri = h => { const g = kl(h.slice()); for (let k = 0; k < 8; k++) for (let i = 1; i < k3; i++) g[i] = Math.max(h[i], (g[i - 1] + g[i + 1]) / 2 * .92); return g; }, g = siri(h), u = siri(h.map(() => 0));
      const s0 = skryte(b), u0 = Math.max(1, ostrost(b) + .02);
      for (const f of [1, .7, .45]) { const o = b.map((p, i) => [p[0], p[1] + u[i] + (g[i] - u[i]) * f]); let ok = ostrost(o) <= u0; for (let i = 1; ok && i < n - 1; i++) if (g[i] > .3 && !volny(o[i], o[i - 1], o[i + 1], 0) && volny(b[i], b[i - 1], b[i + 1], 0)) ok = false; if (ok) { const s = skryte(o); if (s[0] <= s0[0] + .5 && (s[1] <= s0[1] + .5 || s[1] < 50)) return o; } } const o = b.map((p, i) => [p[0], p[1] + u[i]]); return ostrost(o) > u0 ? hlad(o, 4, 0) : o; };
    uzly.forEach(v => {
      const c = trasa(v); if (!c) return; c.v = v; if (c.b.length > 1 || v.kamen) out.push(c); oznac(c.b, v.kamen || c.b.length < 5 ? 0 : c.F);
    });
    out.forEach((c, i) => { c.b0 = c.b; c.b = odstup(c.b0, c.v, c.hl ? [] : out.slice(0, i)); }); out.forEach(c => { delete c.b0; delete c.v; }); // až keď sú nájdené všetky, aby posun nezmenil trasy ďalších
    // 5.17 dvorčeky: zmenšia sa, aby cez ne neviedol chodník (ani cudzí, ani vlastný, ktorý sa vracia hore popri dome)
    this._vstupy = {}; dvere.forEach(v => { if (!v.dvor) return; const c = out.find(q => q.b[0][0] === v.x && Math.abs(q.b[0][1] - v.y + 1) < .01), W = v.dvor[2] * v.s, m0 = this.vstupMiesto(v.typ, v.vx, v.y, v.s), MZ = [1, .9, .8, .7, .62], bz = []; let bok = 0;
      out.forEach(q => q.b.forEach(p => { const dx = p[0] - v.vx; if (p[1] > v.y + v.s && p[1] < v.y + 24 * v.s && Math.abs(dx) < W + 20 && !(q === c && Math.abs(p[0] - v.x) < 12 * v.s)) bz.push([dx, p[1] - v.y, q === c, 8.500 * dsMier(p[1])]); }));
      // miesto na strane z: predmety do vzdialenosti X nesmú stáť na cudzom chodníku (päta F) ani na vlastnom, ktorý sa popri nich vracia hore (päta O); vlastný smie z dvorčeka odísť dopredu aj do strany pod nimi (pri iglu ho zakryje sneh)
      const [FC, FV] = v.typ === 'chalupka' ? [19, 15] : [22, 18], miesto = (z, X, F, O) => !bz.some(([dx, h, vl, w]) => dx * z > 0 && (vl ? v.typ !== 'iglu' && h < O * v.s && Math.abs(dx) - w < X * v.s : h < F * v.s && Math.abs(dx) - w < X * v.s));
      const strana = z => MZ.find(k => k <= m0 + .02 && miesto(z, v.dvor[2] * k, FC * k, FV * k)) || 0, l = strana(-1), r = strana(1), q = Math.min(1, m0), naj = Math.max(l, r), stred = !bz.some(([dx, h, vl, w]) => !vl && h < 24 * q * v.s && Math.abs(dx) - w < 11 * q * v.s) ? 1 : 0;
      let k = Math.min(l, r), mal = null; const mala = (z, k) => miesto(z, 29 * k, 16 * k, 14 * k) ? 1 : miesto(z, 25 * k, 12 * k, 10 * k) ? 2 : 0;
      // tesné miesto: chalúpka má vždy celú bránku a toľko latiek, koľko sa zmestí; ostatné majú jednu stranu plnú a pri druhej malú vec, alebo malé veci po oboch stranách
      if (v.typ === 'chalupka' ? k < .8 : k < .7) {
        if (v.typ === 'chalupka') { const lat = (z, d) => [3, 2, 1].find(i => miesto(z, (16.500 + 6 * i) * q, (19 - d) * q, (13 - d) * q)) || 0; mal = [0, 4, 8].filter(d => !bz.some(([dx, h, vl, w]) => !vl && h < (d > 4 ? 8 : 19 - d) * q * v.s && Math.abs(dx) - w < 14 * q * v.s)).map(d => [lat(-1, d), lat(1, d), 1 + d / 4]).reduce((a, b) => a && Math.min(a[0] + a[1], 4) >= Math.min(b[0] + b[1], 4) ? a : b, null); k = mal ? q : 0; bok = mal ? 2 : 0; }
        else if (naj >= .7 && v.typ !== 'zamocek' && v.typ !== 'iglu') { k = naj; bok = l > r ? -1 : 1; mal = [bok > 0 ? mala(-1, k) : 0, bok < 0 ? mala(1, k) : 0, 1]; }
        else if (k < .6) { mal = [mala(-1, q), mala(1, q), stred]; k = stred || mal[0] || mal[1] ? q : 0; bok = 2; }
      }
      if (k < .6 || !c) { k = 0; bok = 0; mal = null; } this._vstupy[Math.round(v.vx) + ' ' + Math.round(v.y)] = mal ? [k, bok, mal] : [k, bok];
      v.dvor = !k || (mal && !mal[2]) ? null : bok === 2 ? [Math.min(v.dvor[0], 20) * k, 22 * k, 32 * k] : v.dvor.map(q => q * k); if (c) c.dvor = v.dvor; });
    // maska pre kvety lúky: bunky chodníkov a ich okolie
    // 5.17: aj miesto pred dverami je obsadené, aby krík ani záhon krajiny nezakryl vchod
    out.maska = (x, y) => { if (dvere.some(v => Math.abs(x - v.x) < (v.dvor ? Math.max(38, v.dvor[0]) * v.s : v.w) + 9 * v.s && y > v.y && y < v.y + (v.dvor ? 84 : 64) * v.s)) return true; const i = bi(x), j = bj(y); return y >= Y0 && ciel[j * C + i] === 1 && Math.abs(x - dsCx(y)) > dsCw(y) / 2 + 10; };
    // vchody pre stromy krajiny: [stred, prah, polovica šírky, hĺbka] dvorčeka alebo dlažby aj s kúskom chodníka pred nimi
    out.vchody = dvere.map(v => [v.x, v.y, (v.dvor ? Math.max(v.dvor[0], 26) : 17) * v.s, (v.dvor ? 38 : 30) * v.s]);
    this._chodniky = out;
    return out;
  },
  // ---------- 5.17 krajina ----------
  // Vzhľad (návrh 517): zem nemá atramentový obrys, ten patrí len veciam na ťuknutie. Kopce delí svetlý hrebeň a tmavšie úpätie, čím ďalej, tým sú bledšie.
  // Ozdoby sú v zákutiach (DS_ZAKUTIA), medzi nimi je pokojná lúka. Každá časť má vlastnú funkciu: kopce, polia, jazero, cestaKresba, zakutia, luka.
  // hladká krivka cez body (Catmull-Rom)
  oblina(b) { const f = v => v.toFixed(1); let d = `M${f(b[0][0])} ${f(b[0][1])}`; for (let i = 0; i < b.length - 1; i++) { const p = b[i - 1] || b[i], q = b[i], r = b[i + 1], s = b[i + 2] || r;
    d += `C${f(q[0] + (r[0] - p[0]) / 6)} ${f(q[1] + (r[1] - p[1]) / 6)} ${f(r[0] - (s[0] - q[0]) / 6)} ${f(r[1] - (s[1] - q[1]) / 6)} ${f(r[0])} ${f(r[1])}`; } return d; },
  // jeden chrbát: svetlo zľava zhora (šikmý prechod hrebeň → úpätie), mäkký tieň v údolí za ním, kosáčik svetla len na slnečnom boku (nie čiara po celom hrebeni) a trsy trávy cez hrebeň
  // n = číslo (id prechodu), p = pás 1 až 5 (farby --ds-slnko, --ds-stred, --ds-up), b = body hrebeňa zľava doprava, dol = kam až siaha svetlo, uk = sklon svetla
  kopec(n, p, b, dol, uk = .16) {
    const d = this.oblina(b), ys = b.map(q => q[1]), y0 = Math.min(...ys), v = b[ys.indexOf(y0)][0], f1 = z => z.toFixed(1), tm = p > 2;
    const hr = b.map(([x, y], i) => { const a = b[Math.max(0, i - 1)], c = b[Math.min(b.length - 1, i + 1)], m = (c[1] - a[1]) / (c[0] - a[0] || 1); return [x, y + (1.6 + p * 1.1) * Math.max(0, Math.min(1, .62 - m * 3.4))]; });
    let tr = ''; if (p > 2) { const rn = dsNah(n * 71 + 5); for (let i = 1; i < b.length - 1; i++) { if (rn() < .35) continue; const o = b[i - 1], q = b[i], r = b[i + 1], u = b[i + 2] || r, B = (t, k) => { const m = 1 - t; return m * m * m * q[k] + 3 * m * m * t * (q[k] + (r[k] - o[k]) / 6) + 3 * m * t * t * (r[k] - (u[k] - q[k]) / 6) + t * t * t * r[k]; }, g = 2 + Math.round(rn() * 3); for (let j = 0; j < g; j++) { const t = .15 + j * .09 + rn() * .06; tr += dsTrs(B(t, 0), B(t, 1) + 3, dsMier(q[1]) * (.5 + rn() * .45)); } } }
    return `<linearGradient id="ds-k${n}" gradientUnits="userSpaceOnUse" x1="${f1(v - dol * uk)}" y1="${f1(y0)}" x2="${f1(v + dol * uk * .4)}" y2="${f1(y0 + dol)}"><stop offset="0" stop-color="var(--ds-slnko${p})"/><stop offset=".45" stop-color="var(--ds-stred${p})"/><stop offset="1" stop-color="var(${p > 4 ? '--dv-zem' : '--ds-up' + p})"/></linearGradient>
      ${tm ? `<path d="${d}" fill="none" stroke="var(--ds-pod)" stroke-width="24" opacity=".06"/><path d="${d}" fill="none" stroke="var(--ds-pod)" stroke-width="10" opacity=".1"/>` : ''}${tr ? `<path d="${tr}" fill="var(--ds-stred${p})"/>` : ''}
      <path d="${d}V${DS_H + 420}H${b[0][0]}Z" fill="url(#ds-k${n})"/><path d="${d}${this.oblina(hr.reverse()).replace('M', 'L')}Z" fill="var(--ds-lem)" opacity=".5"/>`;
  },
  // les na obzore: súvislá silueta korún rôznej výšky, ihličnany v skupinkách, dolu sa stráca v opare; svetlo na ľavom hornom boku korún. y = funkcia úpätia, v = 1 ďaleký bledý, 2 bližší
  les(x0, x1, y, r, sem, v) {
    const rn = dsNah(sem), f = z => z.toFixed(1); let d = '', l = '';
    for (let x = x0; x < x1; x += r * (.62 + rn() * .5)) {
      const kraj = Math.min(1, (x - x0 + r * .6) / (3.5 * r), (x1 - x + r * .6) / (3.5 * r)), q = r * (.72 + .3 * Math.sin(x / (r * 3.1) + sem) + rn() * .3) * (.45 + .55 * kraj), yy = y(x);
      if (Math.sin(x / (r * 6) + sem * 1.7) > .74) { const w = q * .74, h = q * (1.75 + rn() * .7); d += `M${f(x - w)} ${f(yy + 5)}V${f(yy)}Q${f(x - w * .45)} ${f(yy - h * .34)} ${f(x - w * .5)} ${f(yy - h * .4)}L${f(x - w * .72)} ${f(yy - h * .4)}Q${f(x - w * .2)} ${f(yy - h * .62)} ${f(x)} ${f(yy - h)}Q${f(x + w * .2)} ${f(yy - h * .62)} ${f(x + w * .72)} ${f(yy - h * .4)}H${f(x + w * .5)}Q${f(x + w * .45)} ${f(yy - h * .34)} ${f(x + w)} ${f(yy)}V${f(yy + 5)}Z`;
        l += `M${f(x)} ${f(yy - h)}Q${f(x - w * .2)} ${f(yy - h * .62)} ${f(x - w * .72)} ${f(yy - h * .4)}Q${f(x - w * .1)} ${f(yy - h * .5)} ${f(x)} ${f(yy - h)}Z`; }
      else { d += `M${f(x - q)} ${f(yy + 5)}V${f(yy - q * .7)}a${f(q)} ${f(q * 1.06)} 0 0 1 ${f(2 * q)} 0V${f(yy + 5)}Z`; if (rn() < .8) l += `M${f(x - q * .84)} ${f(yy - q * .75)}a${f(q * .86)} ${f(q * .92)} 0 0 1 ${f(q * 1.15)} ${f(-q * .72)}a${f(q * 1.1)} ${f(q * 1.1)} 0 0 0 ${f(-q * 1.15)} ${f(q * .72)}z`; }
    }
    return `<path d="${d}" fill="url(#ds-gl${v})"/><path d="${l}" fill="var(--ds-les-s${v})" opacity=".75"/>`;
  },
  kopce() {
    const vz = [[-20, 214], [120, 201], [300, 213], [470, 197], [640, 214], [790, 219], [960, 203], [1130, 213], [1290, 196], [1420, 208]]; // ďaleké kopce (nie nižšie ako 219, inak je pod oblohou škára)
    const h2 = [[-20, 230], [110, 223], [260, 233], [420, 236], [560, 238], [700, 233], [830, 236], [960, 238], [1120, 230], [1280, 224], [1420, 234]]; // hrebeň, za ktorý zájde cesta (x 650 až 760 nemeniť)
    const na = b => x => { let i = 0; while (i < b.length - 2 && x > b[i + 1][0]) i++; const t = (x - b[i][0]) / (b[i + 1][0] - b[i][0]), u = t * t * (3 - 2 * t); return b[i][1] + (b[i + 1][1] - b[i][1]) * u; };
    const vzY = x => na(vz)(x) + 3, lesY = x => na(h2)(x) + 1;
    // pokračovanie cesty na ďalekom kopci: tenká bledá stužka, ktorá sa stratí za obzorom
    // 5.17: začína presne tam, kde hlavná cesta zájde za hrebeň, a zužuje sa k obzoru; keď na konci cesty stojí hra, vedie cesta k nej a stužka sa nekreslí
    const koniec = this.miestaHier().some(m => m.y < 225 && Math.abs(m.x - DS_X) < 20), stuzka = o => { const S = [[701, 240, 3.4], [703, 233, 3.2], [710, 229, 2.6], [722, 226, 2.1], [729, 222.800, 1.700], [725, 219.800, 1.300], [719, 217, .9]], b = z => S.map(([x, y, w], i) => [x + z * (w + o), y + z * (i > 1 && i < 4 ? .5 : 0) * (w + o)]); return this.oblina(b(-1)) + this.oblina(b(1).reverse()).replace('M', 'L') + 'Z'; };
    const stuha = koniec ? '' : `<path d="${stuzka(.9)}" fill="var(--ds-cesta-d)" opacity=".6"/><path d="${stuzka(0)}" fill="var(--dv-cesta)"/>`;
    const gl = [1, 2].map(i => `<linearGradient id="ds-gl${i}" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="var(--ds-les-h${i})"/><stop offset="1" stop-color="var(--ds-les-n${i})"/></linearGradient>`).join('');
    return `${gl}${this.les(-30, 150, vzY, 6.5, 5, 1)}${this.les(250, 392, vzY, 6, 19, 1)}${this.les(505, 610, vzY, 5.5, 8, 1)}${this.les(885, 1080, vzY, 6.5, 31, 1)}${this.les(1190, 1430, vzY, 6.5, 47, 1)}${this.kopec(1, 1, vz, 40)}${stuha}
      ${this.les(-30, 196, lesY, 12, 11, 2)}${this.les(318, 420, lesY, 9, 23, 2)}${this.les(476, 640, lesY, 10.5, 29, 2)}${this.les(792, 900, lesY, 10, 41, 2)}${this.les(1030, 1196, lesY, 11.5, 57, 2)}${this.les(1290, 1440, lesY, 12, 63, 2)}
      ${this.kopec(2, 2, h2, 135)}${this.kopec(3, 2, [[90, 380], [160, 312], [236, 272], [340, 252], [446, 254], [540, 278], [640, 322], [760, 400]], 90)}${this.kopec(4, 2, [[760, 380], [830, 316], [910, 268], [1010, 247], [1120, 250], [1240, 268], [1420, 300]], 90)}${this.polia()}
      ${this.kopec(5, 3, [[-20, 420], [200, 420], [420, 414], [600, 400], [740, 374], [880, 340], [1010, 320], [1130, 317], [1270, 332], [1420, 352]], 130)}${this.kopec(6, 3, [[180, 420], [270, 366], [350, 338], [440, 328], [530, 336], [630, 362], [740, 408], [860, 480]], 120)}${this.kopec(7, 3, [[-20, 346], [60, 344], [150, 351], [240, 368], [340, 398], [450, 440], [560, 500]], 130)}
      ${this.kopec(8, 4, [[300, 640], [560, 548], [700, 500], [840, 462], [970, 436], [1090, 428], [1220, 440], [1420, 476]], 130)}${this.kopec(9, 4, [[-20, 448], [70, 430], [170, 425], [290, 438], [420, 468], [550, 506], [680, 552], [820, 630]], 155)}
      ${this.kopec(10, 5, [[500, 720], [680, 648], [820, 604], [960, 574], [1100, 556], [1240, 552], [1420, 572]], 120)}${this.kopec(11, 5, [[-20, 556], [70, 546], [160, 553], [270, 584], [380, 628], [520, 700]], 110)}${this.kopec(12, 5, [[170, 720], [280, 640], [370, 592], [460, 574], [550, 580], [650, 612], [760, 666], [860, 740]], 120)}`;
  },
  // polia: záhumienky na vlastnom chrbte. Hrany nie sú podľa pravítka, medzi poľami je trávnatá medza, dolu nízke kríky. Riadky jedného poľa sú jedna path.
  polia() {
    const f1 = v => v.toFixed(1), VX = DS_X, VY = -20, stred = x => x < 700 ? 350 : x < 1140 ? 1000 : 1222, rn = dsNah(37);
    const P = (x, y) => { const X = VX + (x - VX) * (y - VY) / (300 - VY), c = stred(x); return [X, y + 7 * ((X - c) / 100) ** 2 - 3 + 1.2 * Math.sin(X / 17)]; }, B = p => `${f1(p[0])} ${f1(p[1])}`;
    let krD = '', krL = ''; const out = DS_POLIA.map(([x0, x1, y0, y1, c, typ, bod], k) => {
      const w = x1 - x0, a = x0 + 2.2, b = x1 - 2.2, hr = (xa, ya, xb, yb, q) => [0, .25, .5, .75, 1].map(t => { const p = P(xa + (xb - xa) * t, ya + (yb - ya) * t); return [p[0] + (xa === xb ? Math.sin(t * 5 + k) * q : 0), p[1] + (ya === yb ? Math.sin(t * 6 + k * 2) * q : 0)]; });
      const tvar = this.oblina(hr(a, y0, b, y0, 1.3)) + [hr(b, y0, b, y1, .8), hr(b, y1, a, y1, 1.2), hr(a, y1, a, y0, .8)].map(q => this.oblina(q).replace('M', 'L')).join('') + 'Z';
      const n = Math.round(w / (typ === 'b' ? 8 : 10)); let r = '', pas = '';
      for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; r += `M${B(P(x, y0 + 3))}Q${B(P(x, (y0 + y1) / 2))} ${B(P(x, y1 - 2))}`; }
      if (typ === 'r') for (let i = 0; i < n; i += 2) { const x = a + (b - a) * i / n, z = a + (b - a) * (i + 1) / n; pas += `M${B(P(x, y0 + 1))}L${B(P(z, y0 + 1))}L${B(P(z, y1 - 1))}L${B(P(x, y1 - 1))}Z`; }
      for (let x = x0 - 2; x < x1; x += 5 + rn() * 7) { if (rn() < .3) continue; const q = 3 + rn() * 3.4, [X, Y] = P(x, y1 + 2); krD += `M${f1(X - q)} ${f1(Y + 1)}a${f1(q)} ${f1(q * 1.05)} 0 0 1 ${f1(2 * q)} 0z`; krL += `M${f1(X - q * .8)} ${f1(Y - q * .3)}a${f1(q * .8)} ${f1(q * .8)} 0 0 1 ${f1(q)} ${f1(-q * .55)}a${f1(q)} ${f1(q)} 0 0 0 ${f1(-q)} ${f1(q * .55)}z`; }
      return `<path d="${tvar}" fill="var(--ds-pod)" stroke="var(--ds-pod)" stroke-width="6" opacity=".2" transform="translate(.8 1.6)"/><path d="${tvar}" fill="var(--ds-pole${c})" stroke="var(--ds-pole${c})" stroke-width="2.4"/>` + (typ === 'b' ? `<path d="${r}" fill="none" stroke="var(--ds-pod)" stroke-width="3.2" opacity=".3"/><path d="${r}" fill="none" stroke="${bod}" stroke-width="3.3" stroke-dasharray=".1 3.9"/>` : `<path d="${pas}" fill="#fff" opacity=".17"/><path d="${r}" fill="none" stroke="var(--ds-pole-d)" stroke-width="1.3" stroke-dasharray="5 2.4" opacity=".16"/>`); }).join('');
    return `<g class="ds-polia">${out}<path d="${krD}" fill="var(--ds-l1b)"/><path d="${krL}" fill="var(--ds-l1c)"/></g>`;
  },
  jazero() {
    const [x, y] = DS_JAZERO, f1 = v => v.toFixed(1), br = (k, q = 0) => { const b = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.2832, r = 1 + .07 * Math.sin(a * 3 + 1) + .05 * Math.cos(a * 2); b.push([x + Math.cos(a) * 74 * k * r, y + q + Math.sin(a) * 20 * k * r]); } return this.oblina(b) + 'Z'; };
    // trstina po oboch brehoch: listy (jedna path) a pálky (jedna path)
    let list = '', stopky = '', palky = ''; [[-74, 1, 24], [-67, 5, 33], [-60, 2, 21], [-79, -3, 17], [64, 1, 23], [71, -3, 32], [78, 1, 20], [58, 6, 15]].forEach(([a, b, h]) => { const z = a < 0 ? -1 : 1, X = x + a, Y = y + b;
      list += `M${X - 1.6} ${Y}Q${f1(X - 5 * z)} ${f1(Y - h * .5)} ${f1(X - 8 * z)} ${f1(Y - h * .78)}Q${f1(X - 1 * z)} ${f1(Y - h * .5)} ${X + 1.6} ${Y}ZM${X - 1.6} ${Y}Q${f1(X + 5 * z)} ${f1(Y - h * .4)} ${f1(X + 11 * z)} ${f1(Y - h * .6)}Q${f1(X + 4 * z)} ${f1(Y - h * .2)} ${X + 1.8} ${Y}Z`;
      stopky += `M${X} ${Y}q${z} ${f1(-h / 2)} 0 ${-h}`; palky += `M${X} ${Y - h + 1}v-7`; });
    let tr = ''; const rn = dsNah(23); for (let i = 0; i < 15; i++) { const a = .5 + i * .42 + rn() * .2; if (Math.sin(a) < -.75) continue; tr += dsTrs(x + Math.cos(a) * 81, y + 2 + Math.sin(a) * 22.5, .42 + rn() * .3); }
    const kam = [[-34, 21, 8.5, 5], [-22, 23.5, 5, 3.2], [47, 18, 7.5, 4.6], [57, 16, 4, 2.6]], el = (a, b, p, q) => `M${f1(x + a - p)} ${f1(y + b)}a${p} ${q} 0 1 1 ${2 * p} 0a${p} ${q} 0 1 1 ${-2 * p} 0z`;
    return `<g class="ds-jazero" data-ziv-x="jazero"><path d="${br(1.17, 2)}" fill="var(--ds-pod)" opacity=".3"/><path d="${br(1.08)}" fill="var(--ds-breh)"/><path d="${br(1.02, 1)}" fill="var(--ds-voda-d)"/><path d="${br(.97, 2.4)}" fill="var(--ds-voda)"/><path d="${br(.74, .6)}" fill="var(--ds-voda-l)" opacity=".75"/><path d="${br(.4, -2.4)}" fill="#fff" opacity=".22"/>
      <path d="M${x - 44} ${y - 4}q12-3 24 0M${x + 10} ${y + 7}q10-3 20 0M${x - 18} ${y + 3}q7-2 14 0M${x + 26} ${y - 8}q8-2 16 0" fill="none" stroke="#fff" stroke-width="1.8" opacity=".65"/><ellipse class="dv-noc" cx="${x + 22}" cy="${y - 2}" rx="12" ry="3" fill="var(--dv-j-sun)" opacity=".55"/>
      <g fill="var(--dv-lis)"><path d="M${x + 30} ${y + 5}a9 3.2 0 1 0 1-.1l-6 .6zM${x - 26} ${y + 9}a7 2.6 0 1 0 1-.1l-5 .5zM${x + 40} ${y + 10}a5 1.9 0 1 0 1-.1l-3 .3z"/></g><path d="M${x + 28} ${y + 2.6}q-2-4 1-5q1-2 2.500 0q3 1 1 5q-2 1.200-4.500 0z" fill="var(--ds-kv5)"/><path d="M${x + 30.4} ${y + 1}h.01" stroke="var(--ds-kv4)" stroke-width="2"/>
      <path d="${list}" fill="var(--ds-l2b)"/><path d="${stopky}" fill="none" stroke="var(--ds-l2a)" stroke-width="1.7"/><path d="${palky}" fill="none" stroke="var(--dv-drevo-d)" stroke-width="4.2"/>
      <path d="${kam.map(k => el(...k)).join('')}" fill="var(--dv-kamen)"/><path d="${kam.map(([a, b, p, q]) => el(a - p * .15, b - q * .3, +(p * .62).toFixed(1), +(q * .5).toFixed(1))).join('')}" fill="#fff" opacity=".42"/><path d="${tr}" fill="var(--ds-trava)"/></g>`;
  },
  // hlavná cesta a chodníky: mäkký hnedý okraj namiesto atramentu, vyjazdený svetlý stred, trsy trávy cez okraj, kamienky po skupinkách
  // koľko miesta má dvorček: najprv susedia a jazierko (vstupMiesto), potom chodníky (volá chodniky() po ich nájdení). Kde miesto nie je, dvorček sa zmenší až na .6, menší sa nekreslí a ostane len prah.
  vstupMiesto(typ, x, y, s) {
    const W = dsDvor(typ)[2], [jx, jy] = DS_JAZERO; let v = W * s;
    if (typ !== 'dom') this.miestaHier().forEach(m => { const r = dedinkaKresby.RAMCEK[m.h.id]; if (!r || Math.abs(m.y - y) > 16 * s) return; v = Math.min(v, x < m.x ? m.x + r[0] * m.s - x : x - m.x - (r[0] + r[2]) * m.s); });
    for (let q = y; q < y + 30 * s; q += 3) { const t = 1 - ((q - jy) / 29) ** 2; if (t > 0) v = Math.min(v, Math.abs(x - jx) - 86 * Math.sqrt(t)); }
    return v / (W * s);
  },
  vstupK(x, y) { return (this._vstupy || {})[Math.round(x) + ' ' + Math.round(y)] || [0, 0]; },
  // tiene všetkých vecí, ktoré stoja na mieste (domčeky, hry, stromy, ozdoby, smerovník, truhlička), a trsy trávy pri päte: tri spoločné tvary POD chodníkmi, takže tieň nikdy nepadne na cestu.
  // Zvieratká sa prechádzajú, tieň nesú so sebou (dv-tien). V noci svetlo z okien a lámp na tráve.
  tieneDomov() {
    const T = ['', ''], [dx, y, s] = DS_DOM, sv = []; let tr = '';
    this.prekazky().forEach((o, i) => { const v = o.kl && DED_VEC[o.typ], sk = v ? v.sk : o.typ; if (sk === 'luka' || sk === 'zviera' && o.typ !== 'budka' || ['kamen_cesta', 'jazierko', 'rybnik'].includes(o.typ)) return;
      const q = o.p - o.l, stlp = sk === 'lampa' || sk === 'smer' || (sk === 'ozdoba' && -o.h > q * 1.1), w = q * (stlp ? .26 : sk === 'strom' ? .4 : sk === 'kvety' ? .42 : .47), x = (o.l + o.p) / 2;
      dsTienTvar(x, o.y, o.s, w).forEach((d, j) => { T[j] += d; }); tr += dsTrs(x - w - 2 * o.s, o.y + 2 * o.s, o.s * .75) + dsTrs(x + w + 3 * o.s, o.y + 3 * o.s, o.s * .6); if (w > 26 * o.s) tr += dsTrs(x + (i % 2 ? .62 : -.62) * w, o.y + 5 * o.s, o.s * .5);
      if (sk === 'domcek') sv.push(dsSvetlo(x, o.y + 3, 62 * o.s * (v.sirka === 2 ? 1.35 : 1))); });
    return `<g class="ds-pod">${dsTienFarba(T)}<path d="${tr}" fill="var(--ds-trava)" stroke="none"/></g>` + dsSvetlo(DS_X + dx + 6 * s, y + 3, 92 * s) + this.miestaHier().filter(m => m.stav !== 'stavba').map(m => dsSvetlo(m.x, m.y + 3, 66 * m.s)).join('') + sv.join('');
  },
  cestaKresba(chodniky) {
    const f1 = v => v.toFixed(1), H = DS_H, ZAC = 233; let seme = 7; const rnd = () => (seme = (seme * 9301 + 49297) % 233280) / 233280;
    const ys = []; for (let y = ZAC; y <= H + 420; y += y < H + 30 ? 6 : 30) ys.push(y);
    const sir = (y, z) => dsCw(y) * (.5 + .05 * Math.sin(y / 13 + z * 2)); // okraj nie je rovný ako podľa pravítka
    const okraj = (z, k, Y = ys) => Y.map(y => `${f1(dsCx(y) + z * sir(y, z) * k)} ${y}`), pas = (k, Y = ys) => `M${okraj(-1, k, Y).join('L')}L${okraj(1, k, Y).reverse().join('L')}Z`;
    const trs = (x, y, s) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})" d="M-6 1q-2-5-5-7q5 1 7 5q0-6-1-10q4 4 4 10q2-5 6-7q-2 5-3 9z"/>`;
    let tr = '', kam = ''; for (let y = 262, i = 0; y < H + 60; y += (9 + rnd() * 12) * dsMier(y), i++) { const s = dsMier(y), z = rnd() < .5 ? -1 : 1; if (Math.abs(y - DS_STROM[1]) < 26) continue; tr += trs(dsCx(y) + z * (dsCw(y) * .5 + 1), y, s * (.6 + rnd() * .5)); }
    [[286, 1], [372, 1], [447, -1], [523, 1], [598, -1], [655, 1]].forEach(([y, z]) => { const s = dsMier(y), x = dsCx(y) + z * (dsCw(y) * .5 + 5 * s); [[0, 0, 6, 4], [9, 2, 4, 2.8], [-7, 3, 3, 2.1]].forEach(([a, b, w, v]) => { kam += `<ellipse cx="${f1(x + a * s)}" cy="${f1(y + b * s)}" rx="${f1(w * s)}" ry="${f1(v * s)}" fill="var(--dv-kamen)"/><path d="M${f1(x + (a - w * .5) * s)} ${f1(y + (b - v * .45) * s)}q${f1(w * .4 * s)} ${f1(-v * .4 * s)} ${f1(w * .9 * s)} 0" fill="none" stroke="#fff" stroke-width="${f1(1.3 * s)}" opacity=".7"/>`; }); });
    // chodníky: každý je stuha s premennou šírkou. Vychádza z dverí v ich šírke, prejde do šírky chodníka a pri hlavnej ceste sa mäkko roztvorí. Všetky stuhy jednej vrstvy sú jedna path.
    const chW = (y, k = 1) => Math.min(12.8 * dsMier(y), dsCw(y) * .7) * k, ch = chodniky.filter(({ b }) => b.length > 1);
    const stuhy = ch.map(({ b, dvere, w, F, hl, dvor, s: ds }, n) => { const k = dvere ? 1 : .8, B = b.slice(), e = B[B.length - 1], u = B[B.length - 2], m0 = dsMier(e[1]);
      if (hl) { const q = Math.hypot(e[0] - u[0], e[1] - u[1]) || 1, r = Math.min(12, dsCw(e[1]) * .4); B.push([e[0] + (e[0] - u[0]) / q * r, e[1] + (e[1] - u[1]) / q * r]); }
      const L = [0]; for (let i = 1; i < B.length; i++) L.push(L[i - 1] + Math.hypot(B[i][0] - B[i - 1][0], B[i][1] - B[i - 1][1])); const D = L[L.length - (hl ? 2 : 1)], Z = 20 * m0;
      return B.map((p, i) => { const a = B[Math.max(0, i - 1)], c = B[Math.min(B.length - 1, i + 1)], q = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; let sw = chW(p[1], k) / 2 * (1 + .06 * Math.sin(L[i] / 11 + n * 2));
        if (w) { const t = Math.min(1, L[i] / F), h = t * t * (3 - 2 * t); sw = (w + .8) * (1 - h) + sw * h; if (dvor) { const od = L[i] - dvor[1] * ds * .8, dl = 30 * ds; if (od > 0 && od < dl) sw *= 1 + .75 * (1 - od / dl) ** 2; } } if (hl && L[i] > D - Z) sw *= 1 + (p[1] < 300 ? .45 : .9) * Math.min(1, (L[i] - D + Z) / Z) ** 2;
        return { x: p[0], y: p[1], nx: -(c[1] - a[1]) / q, ny: (c[0] - a[0]) / q, w: sw }; }); });
    const obrys = (S, k) => { const l = S.map(p => [p.x + p.nx * p.w * k, p.y + p.ny * p.w * k]), r = S.map(p => [p.x - p.nx * p.w * k, p.y - p.ny * p.w * k]).reverse(), B = p => f1(p[0]) + ' ' + f1(p[1]);
      const hl = q => { let d = B(q[0]); for (let i = 1; i < q.length - 1; i++) d += `Q${B(q[i])} ${B([(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2])}`; return d + 'L' + B(q[q.length - 1]); }; return `M${hl(l)}L${hl(r)}Z`; };
    const vs = k => stuhy.map(S => obrys(S, k)).join(''), VS = vs(1) + ch.map(({ b, w, dvor, s }) => { if (!dvor) return ''; const [x, y] = b[0], W = dvor[0] * s, D = dvor[1] * s + 1, X = v => f1(x + v), Y = v => f1(y + v * D); // dvorček: lievik od prahu s oblým koncom, splynie s chodníkom do jednej plochy
      return `M${X(-w)} ${f1(y)}C${X(-w)} ${Y(.22)} ${X(-W)} ${Y(.1)} ${X(-W)} ${Y(.5)}C${X(-W)} ${Y(.86)} ${X(-W * .5)} ${Y(1)} ${f1(x)} ${Y(1)}S${X(W)} ${Y(.86)} ${X(W)} ${Y(.5)}C${X(W)} ${Y(.1)} ${X(w)} ${Y(.22)} ${X(w)} ${f1(y)}Z`; }).join('');
    ch.forEach(({ b, dvere, F = 0 }, n) => { let dl = 0, L = 0, z = n % 2 ? 1 : -1; for (let i = 1; i < b.length - 3; i++) { const kr = Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1]); L += kr; if (dvere && L < F) continue; dl += kr; if (dl < 26) continue; dl = rnd() * 10; z = -z; const p = stuhy[n][i]; tr += trs(p.x + p.nx * (p.w + 1) * z, p.y + p.ny * (p.w + 1) * z, dsMier(p.y) * .62); } });
    // pri dverách po stranách dvora trsy trávy a pár kvietkov, zakaždým na inej strane
    let kvB = '', kvZ = ''; ch.forEach(({ dvere, F = 0 }, n) => { if (!dvere || ch[n].dvor) return; const i = stuhy[n].findIndex((p, j) => j && p.y - stuhy[n][0].y > F * .5), p = stuhy[n][i]; if (!p) return; const s = dsMier(p.y), z = n % 2 ? 1 : -1, X = (k, d) => p.x + k * (p.w + d * s), volno = (x, y) => Math.abs(x - dsCx(y)) > dsCw(y) / 2 + 4 && !stuhy.some(S => S.some(o => Math.abs(o.x - x) < o.w + 5 * s && Math.abs(o.y - y) < o.w + 3 * s && Math.hypot(o.x - x, o.y - y) < o.w + 2.500 * s));
      [[z, 3.500, 1, .8], [-z, 3.500, 4, .6]].forEach(([k, d, e, m]) => { if (volno(X(k, d), p.y + e * s)) tr += trs(X(k, d), p.y + e * s, s * m); }); if (volno(X(z, 8), p.y + 3 * s)) [[6, 3, 0], [11, 2, 1], [9, 6.500, 1]].forEach(([d, e, b]) => { const q = `M${f1(X(z, d))} ${f1(p.y + e * s)}h.01`; if ((b + n) % 2) kvB += q; else kvZ += q; }); });
    const VSM = VS || 'M0 0', NAM = `M${DS_X - 92} ${DS_STROM[1] + 1}a92 26 0 1 0 184 0a92 26 0 1 0-184 0z`; // piesočný okraj námestia, do ktorého sa cesty vlievajú
    return `${this.tieneDomov()}<g fill="var(--ds-pod)" stroke="var(--ds-pod)" opacity=".28"><path d="${pas(1, ys.filter(y => y > 243))}" stroke-width="7"/><path d="${VSM}" stroke-width="7"/><path d="${NAM}" stroke-width="5"/></g>
      <path d="${VSM}" fill="var(--ds-cesta-o)" stroke="var(--ds-cesta-o)" stroke-width="2.6"/><path d="M${okraj(-1, 1).join('L')}M${okraj(1, 1).join('L')}" fill="none" stroke="var(--ds-cesta-o)" stroke-width="2" stroke-linecap="butt"/><path d="${NAM}" fill="var(--ds-cesta-o)" stroke="var(--ds-cesta-o)" stroke-width="2.6"/><path d="${pas(1)}" fill="var(--dv-cesta)"/><path d="${NAM}" fill="var(--dv-cesta)"/>
      <path d="${VSM}" fill="var(--dv-cesta)"/><g fill="var(--ds-cesta-l)" opacity=".5"><path d="${pas(.58)}"/><path d="${vs(.42) || 'M0 0'}"/></g>
      ${kam}<g class="ds-trs" fill="var(--ds-trava)" stroke="none">${tr}</g><g fill="none" stroke-linecap="round"><path d="${kvB || 'M0 0'}" stroke="var(--ds-kv1)" stroke-width="3.6"/><path d="${kvZ || 'M0 0'}" stroke="var(--ds-kv5)" stroke-width="3.6"/><path d="${kvB + kvZ || 'M0 0'}" stroke="var(--ds-kv4)" stroke-width="1.400"/></g>`;
  },
  // 5.17 zeleň krajiny: obrys z oblúčikov (chumáče lístia), tri tóny jednej farby a svetlo zľava zhora. Farby --ds-l{rodina}{a tmavá, b stredná, c svetlá, d lístky}: 1 dub, 2 lipa a smrek, 3 čerešňa, 4 breza.
  // koruna: uzavretý obrys okolo elipsy; kopa: to isté, len horná polovica s rovným spodkom (krík, trs)
  koruna(x, y, rx, ry, n, rn) {
    const b = Array.from({ length: n }, (_, i) => { const a = (i + (rn() - .5) * .4) / n * 6.2832, q = 1 + (rn() - .5) * .14; return [x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q * (Math.sin(a) > 0 ? .88 : 1)]; });
    let d = `M${b[0][0].toFixed(1)} ${b[0][1].toFixed(1)}`; for (let i = 1; i <= n; i++) { const p = b[i - 1], q = b[i % n], r = (Math.hypot(q[0] - p[0], q[1] - p[1]) * (.55 + rn() * .1)).toFixed(1); d += `a${r} ${r} 0 0 1 ${(dsR(q[0]) - dsR(p[0])) / 10} ${(dsR(q[1]) - dsR(p[1])) / 10}`; } return d + 'Z';
  },
  kopa(x, y, w, h, n, rn) {
    const b = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + i / n * Math.PI, q = i && i < n ? 1 + (rn() - .5) * .16 : 1; return [x + Math.cos(a) * w * q, y + Math.sin(a) * h * q]; });
    let d = `M${b[0][0].toFixed(1)} ${y.toFixed(1)}`; for (let i = 1; i <= n; i++) { const p = b[i - 1], q = b[i], r = (Math.hypot(q[0] - p[0], q[1] - p[1]) * (.55 + rn() * .08)).toFixed(1); d += `a${r} ${r} 0 0 1 ${(dsR(q[0]) - dsR(p[0])) / 10} ${(dsR(q[1]) - dsR(p[1])) / 10}`; } return `${d}Q${x.toFixed(1)} ${(y + h * .16).toFixed(1)} ${b[0][0].toFixed(1)} ${y.toFixed(1)}Z`;
  },
  // listnatý strom (tiene na tráve kreslí krajina() naraz pod kvetmi): kmeň s konármi, koruna z troch zhlukov (tmavý spodok, stred, svetlé chumáče), lístky
  strom(x, y, r, druh, rn) {
    const f = v => v.toFixed(1), [c, rx, ry, vk, kh] = { dub: [1, 1.12, .84, .95, .11], lipa: [2, .86, 1.04, .8, .085], ceresna: [3, 1.02, .8, .85, .085], breza: [4, .7, 1.06, 1.05, .06] }[druh], cy = y - r * (vk + ry * .72), q = r * kh, zh = [[0, -.12, .8], [-.42, .2, .56], [.44, .16, .58]];
    const vr = (dx, dy, k, n) => zh.map(([a, b, m]) => this.koruna(x + (a * rx + dx) * r, cy + (b * ry + dy) * r, r * rx * m * k, r * ry * m * k, n + (m > .7 ? 3 : 0), rn)).join('');
    let li = '', lt = ''; for (let i = 0; i < 9; i++) { const a = rn() * 6.28, m = Math.sqrt(rn()); li += `M${f(x + (-.32 + Math.cos(a) * m * .42) * r * rx)} ${f(cy + (-.36 + Math.sin(a) * m * .36) * r * ry)}q${f(r * .06)} ${f(r * .09)} ${f(r * .15)} ${f(r * .01)}`; if (i < 7) lt += `M${f(x + (.34 + Math.cos(a) * m * .42) * r * rx)} ${f(cy + (.24 + Math.sin(a) * m * .34) * r * ry)}q${f(r * .06)} ${f(r * .09)} ${f(r * .15)} ${f(r * .01)}`; }
    const kmen = `M${f(x - q * 2)} ${f(y + 1)}Q${f(x - q * .9)} ${f(y - r * .1)} ${f(x - q)} ${f(y - r * vk * .6)}L${f(x - r * .34)} ${f(cy + r * .1)}L${f(x - r * .26)} ${f(cy)}L${f(x)} ${f(y - r * vk * .8)}L${f(x + r * .3)} ${f(cy)}L${f(x + r * .37)} ${f(cy + r * .1)}L${f(x + q)} ${f(y - r * vk * .55)}Q${f(x + q * .9)} ${f(y - r * .1)} ${f(x + q * 2.2)} ${f(y + 1)}Q${f(x)} ${f(y + r * .08)} ${f(x - q * 2)} ${f(y + 1)}Z`;
    return `<path d="${kmen}" fill="var(--ds-kmen${c === 4 ? 2 : ''})"/>${c === 4 ? `<path d="M${f(x - q)} ${f(y - r * .22)}h${f(q * 1.1)}M${f(x)} ${f(y - r * .45)}h${f(q)}M${f(x - q)} ${f(y - r * .68)}h${f(q)}" stroke="var(--ds-kmen)" stroke-width="${f(r * .05)}"/>` : `<path d="M${f(x + q * .1)} ${f(y - r * vk * .7)}L${f(x + q)} ${f(y - r * vk * .55)}Q${f(x + q * .9)} ${f(y - r * .1)} ${f(x + q * 2.2)} ${f(y + 1)}H${f(x + q * .5)}Z" fill="var(--ds-tien)" opacity=".2"/>`}
      <path d="${vr(0, 0, 1, 8)}" fill="var(--ds-l${c}a)"/><path d="${vr(-.07, -.1, .84, 8)}" fill="var(--ds-l${c}b)"/><path d="${[[-.36, -.38, .4], [.1, -.62, .3], [-.62, .04, .24], [.28, -.18, .2]].map(([a, b, m]) => this.koruna(x + a * r * rx, cy + b * r * ry, r * rx * m, r * ry * m * .8, 7, rn)).join('')}" fill="var(--ds-l${c}c)"/>
      <path d="${li}" fill="none" stroke="var(--ds-l${c}d)" stroke-width="${f(r * .05)}"/><path d="${lt}" fill="none" stroke="var(--ds-l${c}a)" stroke-width="${f(r * .05)}" opacity=".65"/>`;
  },
  // smrek: štyri poschodia so zvlnenými sukňami; celý tmavý obrys, naň osvetlené ľavé boky a svetlé špičky vetiev (tri path)
  smrek(x, y, r, rn) {
    const f = v => v.toFixed(1), H = r * 2.9, P = [[.74, .16, .56], [.62, .38, .72], [.47, .58, .88], [.3, .76, 1.04]]; let a = '', b = '', c = '';
    P.forEach(([w, d, h], i) => { const W = w * r * (.95 + rn() * .1), yd = y - d * H, yh = y - Math.min(1, h) * H, n = 5, sk = (k0, k1, kk) => { let q = ''; for (let j = k0; j < k1; j++) q += `Q${f(x - W * kk + 2 * W * kk * (j + .5) / n)} ${f(yd + r * .17)} ${f(x - W * kk + 2 * W * kk * (j + 1) / n)} ${f(yd + (j + 1 === n ? r * .04 : 0))}`; return q; };
      a += `M${f(x - W)} ${f(yd + r * .04)}${sk(0, n, 1)}Q${f(x + W * .34)} ${f(yd - (yd - yh) * .4)} ${f(x)} ${f(yh)}Q${f(x - W * .34)} ${f(yd - (yd - yh) * .4)} ${f(x - W)} ${f(yd + r * .04)}Z`;
      const vyr = i < 3 ? y - P[i + 1][1] * H + r * .16 : yh + r * .06, vw = i < 3 ? W * .5 : 0;
      b += `M${f(x - W * .95)} ${f(yd)}${sk(0, 3, .95)}L${f(x + vw * .12)} ${f(vyr)}L${f(x - vw)} ${f(vyr)}Q${f(x - W * .56)} ${f(yd - r * .16)} ${f(x - W * .95)} ${f(yd)}Z`;
      c += `M${f(x - W * .93)} ${f(yd - r * .01)}Q${f(x - W * .74)} ${f(yd + r * .08)} ${f(x - W * .56)} ${f(yd - r * .02)}Q${f(x - W * .5)} ${f(yd - r * .2)} ${f(x - Math.max(vw, r * .02))} ${f(vyr + r * .02)}Q${f(x - W * .6)} ${f(yd - r * .16)} ${f(x - W * .93)} ${f(yd - r * .01)}Z`; });
    return `<path d="M${f(x - r * .12)} ${f(y + 1)}L${f(x - r * .08)} ${f(y - r * .6)}h${f(r * .16)}L${f(x + r * .13)} ${f(y + 1)}Z" fill="var(--ds-kmen)"/><path d="${a}" fill="var(--ds-l5a)"/><path d="${b}" fill="var(--ds-l5b)"/><path d="${c}" fill="var(--ds-l5c)"/>`;
  },
  // krík: kopa lístia v troch tónoch, podľa miesta s kvetmi alebo bobuľami (bodky = jedna path)
  krik(x, y, r, c, bod, rn) {
    const f = v => v.toFixed(1); let k = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + .8 * ((i * .618) % 1)), m = .3 + rn() * .58; k += `M${f(x + Math.cos(a) * r * m)} ${f(y - r * .06 + Math.sin(a) * r * .78 * m)}h.01`; }
    return `<path d="${this.kopa(x - r * .4, y, r * .6, r * .56, 5, rn)}${this.kopa(x + r * .16, y, r * .72, r * .86, 6, rn)}${this.kopa(x + r * .62, y, r * .42, r * .44, 4, rn)}" fill="var(--ds-l${c}a)"/>
      <path d="${this.kopa(x - r * .44, y - r * .06, r * .48, r * .44, 5, rn)}${this.kopa(x + r * .1, y - r * .1, r * .56, r * .7, 6, rn)}" fill="var(--ds-l${c}b)"/><path d="${this.koruna(x - r * .06, y - r * .58, r * .3, r * .2, 6, rn)}${this.koruna(x - r * .54, y - r * .32, r * .22, r * .14, 5, rn)}" fill="var(--ds-l${c}c)"/>${bod ? `<path d="${k}" fill="none" stroke="${bod}" stroke-width="${f(r * .17)}"/>` : ''}`;
  },
  // skala: hranatejší balvan s bokom v tieni, svetlou plochou hore, machom a trsmi trávy pri päte
  skala(x, y, s) {
    const n = v => (v * s).toFixed(1), X = v => (x + v * s).toFixed(1), Y = v => (y + v * s).toFixed(1);
    return `<path d="M${X(-26)} ${Y(1)}Q${X(-28)} ${Y(-11)} ${X(-17)} ${Y(-18)}Q${X(-7)} ${Y(-29)} ${X(6)} ${Y(-26)}Q${X(17)} ${Y(-24)} ${X(20)} ${Y(-13)}Q${X(29)} ${Y(-9)} ${X(28)} ${Y(1)}Q${X(1)} ${Y(5)} ${X(-26)} ${Y(1)}Z" fill="var(--ds-skala)"/>
      <path d="M${X(4)} ${Y(3)}Q${X(1)} ${Y(-9)} ${X(9)} ${Y(-14)}L${X(9)} ${Y(-25)}Q${X(17)} ${Y(-23)} ${X(20)} ${Y(-13)}Q${X(29)} ${Y(-9)} ${X(28)} ${Y(1)}Q${X(16)} ${Y(4)} ${X(4)} ${Y(3)}Z" fill="var(--ds-skala-d)"/><path d="M${X(-17)} ${Y(-15)}Q${X(-7)} ${Y(-26)} ${X(6)} ${Y(-23)}Q${X(1)} ${Y(-17)} ${X(-8)} ${Y(-16)}Q${X(-13)} ${Y(-11)} ${X(-20)} ${Y(-9)}Z" fill="var(--ds-skala-l)"/>
      <path d="${this.kopa(x + 21 * s, y + 2 * s, 9 * s, 6 * s, 4, dsNah(9))}" fill="var(--ds-l1b)"/><path d="${dsTrs(x - 24 * s, y + 3 * s, s * .8)}${dsTrs(x + 5 * s, y + 5 * s, s * .7)}${dsTrs(x + 30 * s, y + 3 * s, s * .6)}" fill="var(--ds-trava)"/>`;
  },
  // zákutia: skupinky na pevných miestach. Ukážu sa, len kým tam dieťa nič nepostavilo a nevedie tade chodník. Krajina sa kreslí pod vecami,
  // preto strom nesmie stáť pred ničím, čo je za ním (vec by mu prekryla korunu); vec pred stromom ho zakryť môže, len nie celý kmeň. Vráti zoznam { x, y päta, w, h, tien, kr() }.
  zakutia(volne, vchody = []) {
    const P = this.prekazky().filter(o => o.typ !== 'luka'), VEL = { dub: [36, 88], lipa: [29, 90], ceresna: [33, 78], breza: [23, 92], smreky: [44, 94], krik: [24, 24], skala: [30, 28] }; // [polovica šírky, výška] pri mierke 1
    // keď je miesto obsadené, strom ustúpi kúsok vedľa (nie na iný strom ani pred chodník), aby aj plná dedinka ostala zelená
    // koruna (od vrchu po spodné konáre) nesmie zasiahnuť vchod ani dvorček domu, ktorý stojí za stromom
    const predVchodom = (x, y, w, h) => vchody.some(([a, b, q, d]) => y > b + 2 && y - h < b + d && Math.abs(a - x) < q + w * .92);
    const miesto = (x, y, w, h, m) => !predVchodom(x, y, w, h) && volne(x, y, 8) && volne(x - m, y, 5) && volne(x + m, y, 5) && !P.some(o => o.y <= y + 3 ? o.l < x + w && o.p > x - w && o.y > y - h : o.l - w * .3 < x && o.p + w * .3 > x && o.y + o.h < y);
    const POSUN = [[0, 0], [44, 0], [-44, 0], [26, -18], [-26, -18], [72, 6], [-72, 6], [0, 20]], stoja = [];
    const vedla = (x, y, w, h) => x > w * .5 && x < DS_W - w * .5 && !stoja.some(([a, b, q]) => Math.abs(a - x) < (q + w) * .7 && Math.abs(b - y) < 30) && [-.6, 0, .6].every(k => volne(x + w * k, y - h * .5, 0) && volne(x + w * k, y - h * .25, 0));
    const ZAK = DS_ZAKUTIA.map(([k, x0, y0, m], i) => { const w0 = k === 'krik' || k === 'skala' || k === 'smreky' ? VEL[k][0] * .8 : 9;
      for (const [n, [dx, dy]] of POSUN.entries()) { const s = dsMier(y0 + dy) * m, x = x0 + dx * s, y = y0 + dy * s, w = VEL[k][0] * s, h = VEL[k][1] * s; if (miesto(x, y, w, h, w0 * s) && (!n || vedla(x, y, w, h))) { stoja.push([x, y, w]); return [k, x, y, s, i]; } } return null; }).filter(Boolean).sort((a, b) => a[2] - b[2]);
    return ZAK.map(([k, x, y, s, i]) => ({ x, y, w: VEL[k][0] * s, h: VEL[k][1] * s, tien: { dub: 1.05, lipa: 1.1, ceresna: 1.05, breza: 1.2 }[k] || 1.02, kr: () => { const rn = dsNah(i * 37 + 11);
      return k === 'smreky' ? this.smrek(x - 20 * s, y - 5 * s, 27 * s, rn) + this.smrek(x + 21 * s, y - 3 * s, 23 * s, rn) + this.smrek(x + 2 * s, y + 3 * s, 32 * s, rn) : k === 'krik' ? this.krik(x, y, 22 * s, i % 2 ? 1 : 2, ['var(--ds-kv5)', 'var(--ds-kv1)', '', 'var(--ds-kv3)'][i % 4], rn) : k === 'skala' ? this.skala(x, y, s) : this.strom(x, y, 34 * s, k, rn); } }));
  },
  // lúka: pár hustých záhonov divých kvetov s nepravidelným okrajom, medzi nimi pokojná tráva. Jeden záhon = najviac 6 prvkov: bodky lupeňov sú ťahy nulovej dĺžky s okrúhlym koncom v jednej path.
  luka(volne) {
    const f = v => v.toFixed(1), F = c => `var(--ds-kv${c})`;
    return DS_KOBERCE.map(([X, Y, R, druh, c], i) => {
      const rn = dsNah(i * 53 + 7), s0 = dsMier(Y), fa = rn() * 6, fb = rn() * 6, obr = a => 1 + .24 * Math.sin(2 * a + fa) + .13 * Math.sin(3 * a + fb), b = [], min = (druh === 'levandula' ? 5.2 : 6.6) * s0; let tr = '';
      for (let k = 0; k < R * 5; k++) { const a = rn() * 6.2832, q = Math.pow(rn(), .72) * obr(a) * R, x = X + Math.cos(a) * q * 1.15, y = Y + Math.sin(a) * q * .36; if (b.some(p => Math.hypot(p[0] - x, (p[1] - y) * 2) < min) || !volne(x, y, 7)) continue; b.push([x, y]); if (b.length % 4 === 0) tr += dsTrs(x + 3, y + 1, dsMier(y) * (.5 + rn() * .4)); }
      if (b.length < 5) return ''; b.sort((p, q) => p[1] - q[1]);
      let st = '', l1 = '', l2 = '', sr = ''; let px = 0, py = 0; const bod = (x, y) => `M${f(x)} ${f(y)}h.01`, dalsi = (x, y) => { const a = dsR(x) - px, b = dsR(y) - py; px += a; py += b; return `m${a / 10} ${b / 10}h.01`; }, prvy = (x, y) => { px = dsR(x); py = dsR(y); return `M${px / 10} ${py / 10}h.01`; }, sirka = v => `stroke-width="${f(v * s0)}"`;
      b.forEach(([x, y], k) => { const s = dsMier(y), h = (druh === 'levandula' ? 6 : 5 + rn() * 3) * s, z = (rn() - .5) * 3 * s, hx = x + z, hy = y - h; st += `M${f(x)} ${f(y)}l${f(z)} ${f(-h)}`;
        if (druh === 'levandula') { for (let j = 0; j < 4; j++) l1 += (j ? dalsi : prvy)(hx + z * j * .12, hy - j * 2.3 * s); l2 += bod(hx - .7 * s, hy - 3.2 * s) + bod(hx - .5 * s + z * .4, hy - 7.6 * s); }
        else if (druh === 'mak') { l1 += bod(hx - 1 * s, hy) + bod(hx + 1 * s, hy); l2 += bod(hx - 1.3 * s, hy - .9 * s); sr += bod(hx, hy + .5 * s); }
        else { for (let j = 0; j < 5; j++) { const a = j * 1.2566 + k; const t = (j ? dalsi : prvy)(hx + Math.cos(a) * 1.9 * s, hy + Math.sin(a) * 1.7 * s); if (k % 7 === 3) l2 += t; else l1 += t; } sr += bod(hx, hy); } });
      const dr = c === 1 ? 5 : c === 4 ? 1 : c === 5 ? 1 : c === 6 ? 1 : 4, zah = Array.from({ length: 13 }, (_, j) => { const a = j / 12 * 6.2832; return [X + Math.cos(a) * obr(a) * R * 1.2, Y + 1 + Math.sin(a) * obr(a) * R * .4]; });
      return `<path d="${this.oblina(zah)}Z" fill="var(--ds-pod)" opacity=".1"/><path d="${tr}" fill="var(--ds-trava)"/><g fill="none" stroke-linecap="round"><path d="${st}" stroke="var(--ds-trava)" ${sirka(1.1)}/>` + (druh === 'levandula' ? `<path d="${l1}" stroke="${F(c)}" ${sirka(3)}/><path d="${l2}" stroke="var(--ds-kv7)" ${sirka(1.5)}/>` : druh === 'mak' ? `<path d="${l1}" stroke="${F(c)}" ${sirka(4.7)}/><path d="${l2}" stroke="#fff" ${sirka(1.5)} opacity=".5"/><path d="${sr}" stroke="var(--ds-kv8)" ${sirka(1.6)}/>` : `<path d="${l1}" stroke="${F(c)}" ${sirka(2.5)}/><path d="${l2}" stroke="${F(dr)}" ${sirka(2.5)}/><path d="${sr}" stroke="${F(c === 4 ? 3 : 4)}" ${sirka(2)}/>`) + '</g>'; }).join('');
  },
  // popredie: trsy dlhých listov a kvetov na spodnom okraji, rámujú obraz (na počítači v rohoch vedľa lišty, na telefóne tesne nad ňou); najtmavšia zeleň, lebo je najbližšie
  popredie(volne) {
    const f = v => v.toFixed(1), list = (x, y, dx, h, w) => `M${f(x - w)} ${f(y)}Q${f(x + dx * .15 - w)} ${f(y - h * .6)} ${f(x + dx)} ${f(y - h)}Q${f(x + dx * .4 + w)} ${f(y - h * .5)} ${f(x + w)} ${f(y)}Z`;
    return [[30, 706, 1.2, 1], [112, 716, 1, 5], [206, 712, .9, 4], [330, 716, 1, 1], [420, 647, .8, 1], [738, 648, .75, 5], [866, 712, .95, 4], [960, 716, .9, 1], [1060, 708, 1.05, 5], [1140, 714, 1.2, 4], [1260, 708, 1, 1], [1370, 710, 1.2, 5]].map(([x, y, s, c], i) => { if (!volne(x, Math.min(y, 640), 16)) return ''; const rn = dsNah(i * 29 + 3); let a = '', b = '', k = '', sr = '', st = '';
      for (let j = 0; j < 11; j++) { const u = (j - 5) / 5, h = (34 - 14 * u * u + rn() * 14) * s, t = list(x + u * 20 * s, y, u * 26 * s, h, (2.2 + rn() * 1.4) * s); if (j % 2) a += t; else b += t; }
      for (let j = 0; j < 4; j++) { const hx = x + (-26 + j * 17 + rn() * 6) * s, hy = y - (36 + rn() * 15) * s; st += `M${f(x + (hx - x) * .6)} ${f(y)}Q${f(x + (hx - x) * .7)} ${f(y - 20 * s)} ${f(hx)} ${f(hy)}`; for (let q = 0; q < 6; q++) k += `M${f(hx)} ${f(hy)}l${f(Math.cos(q * 1.047 + j) * 3.4 * s)} ${f(Math.sin(q * 1.047 + j) * 3 * s)}`; sr += `M${f(hx)} ${f(hy)}h.01`; }
      return `<path d="${a}" fill="var(--ds-l2a)"/><path d="${st}" fill="none" stroke="var(--ds-l2a)" stroke-width="${f(1.6 * s)}"/><path d="${b}" fill="var(--ds-l1b)"/><g fill="none" stroke-linecap="round"><path d="${k}" stroke="var(--ds-kv${c})" stroke-width="${f(3.6 * s)}"/><path d="${sr}" stroke="var(--ds-kv${c === 4 ? 3 : 4})" stroke-width="${f(4 * s)}"/></g>`; }).join('');
  },
  krajina(chodniky = []) {
    const [jx, jy] = DS_JAZERO, mch = chodniky.maska || (() => false);
    const volne = (x, y, m = 10) => Math.abs(x - dsCx(y)) > dsCw(y) / 2 + m && !mch(x, y) && !mch(x - m * .7, y) && !mch(x + m * .7, y) && !mch(x, y + m * .4) && ((x - jx) / 88) ** 2 + ((y - jy) / 30) ** 2 > 1 && ((x - DS_X) / 96) ** 2 + ((y - DS_STROM[1]) / 28) ** 2 > 1;
    const skvrny = [[250, 400, 130, 16, 1], [1080, 372, 160, 18, 1], [470, 368, 110, 14, 1], [980, 490, 150, 18, 1], [170, 470, 130, 16, 1], [480, 630, 170, 18, 1], [1080, 600, 190, 20, 1]].map(([x, y, a, b, l]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#ds-skv${l})"/>`).join('');
    // zákutia a kvety lúky spolu od najvzdialenejšieho; tiene všetkých sú jedna path pod kvetmi. Kytica za korunou stromu sa nekreslí (kreslí sa až po stromoch).
    const kv = DS_LUKA.map(([x0, y, s, k], i) => { const x = dsSx(x0), z = s * 1.25; return { x, y, w: 20 * z, h: 24 * z, tien: 1, kr: () => k === 'ker' ? this.krik(x, y, 26 * s, 2, 'var(--ds-kv3)', dsNah(77)) : this.kytica(x, y, z, k === 'tulipany' ? 5 : i ? 4 : 3) }; });
    const zak = this.zakutia(volne, chodniky.vchody).concat(kv).sort((a, b) => a.y - b.y), kyt = DS_KYTICE.filter(([x, y]) => volne(x, y, 16) && !zak.some(o => Math.abs(x - o.x) < o.w + 8 && y < o.y && y > o.y - o.h)).map(([x, y, n]) => ({ x, y, w: 19 * dsMier(y), tien: 1, kr: () => this.kytica(x, y, dsMier(y), n) }));
    const tiene = zak.concat(kyt).map(({ x, y, w, tien }) => { const r = w * tien, f = v => v.toFixed(1); return `M${f(x + w * .22 - r)} ${f(y + 1.5)}a${f(r)} ${f(r * .19)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r * .19)} 0 1 1 ${f(-2 * r)} 0z`; }).join('');
    return dsSkrat(`<!-- obloha, ďaleké hory, slnko, mesiac, balóny a mraky sú v pevnej vrstve za krajinou: nebo() -->
      <defs><radialGradient id="ds-skv1"><stop offset="0" stop-color="var(--ds-lem)" stop-opacity=".34"/><stop offset="1" stop-color="var(--ds-lem)" stop-opacity="0"/></radialGradient></defs>
      ${this.kopce()}${skvrny}${this.jazero()}
      <g class="ds-cesta">${this.cestaKresba(chodniky)}</g>
      <path d="${tiene}" fill="var(--ds-pod)" opacity=".34"/><g class="ds-tex"><!--o-->${this.luka(volne)}<!--/o--></g><g class="ds-zak">${zak.map(o => o.kr()).join('')}</g>
      <g class="ds-kyt"><!--o-->${kyt.map(o => o.kr()).join('')}${this.popredie(volne)}<!--/o--></g>`) + this.motyle();
  },
  // v58: obloha je pevná vrstva za krajinou (nie v posúvanej scéne): ďaleké hory, slnko, mesiac, hviezdy, balóny a mraky ostanú na mieste, keď dieťa posúva dedinku
  // (hory sú ďaleko, preto je prirodzené, že stoja). Súradnice: x oblohy = x scény − 200 (stred 500), y oblohy = y scény + 60 (spodok 300 = tesne pod prvým kopcom).
  // rozmer() kreslí oblohu v tej istej mierke ako krajinu, so stredom v strede obrazovky a spodkom pod kopcami; čo je mimo, odreže vrstva.
  // Telefón vidí x asi 315–685, tablet 265–735, počítač celé; vo výške je vidieť aspoň y 120–300. Slnko je v doline medzi horami, pod tlačidlom Stavať.
  nebo() {
    const f1 = v => v.toFixed(1), hory = [[-500, 266], [-380, 214], [-300, 246], [-200, 266], [-130, 220], [-30, 266], [80, 220], [180, 246], [280, 200], [407, 242], [508, 224], [622, 250], [775, 210], [902, 244], [1017, 218], [1144, 248], [1258, 206], [1398, 256], [1500, 226], [1620, 262]];
    let hd = `M${hory[0][0]} ${hory[0][1]}`; for (let i = 1; i < hory.length; i++) { const [x, y] = hory[i], [x0, y0] = hory[i - 1]; hd += ` Q${(x0 + x) / 2} ${Math.min(y0, y) - 6} ${x} ${y}`; }
    const sneh = `<g clip-path="url(#ds-hc)">${hory.filter(([, y]) => y < 232).map(([x, y]) => `<path d="M${x} ${y - 1}L${x - 30} ${y + 24}l7-5 6 6 6-6 6 6 5-5 6 5z" fill="var(--ds-sneh)"/><path d="M${x} ${y - 1}L${x + 30} ${y + 24}l-7-5-6 6-6-6-6 6-5-5z" fill="var(--ds-hora-t)" opacity=".4"/>`).join('')}</g>`;
    // v515: tieň na pravom svahu každého štítu (svetlo je zľava) a ďalší, vzdialenejší rad hôr za nimi
    const svah = hory.filter(([, y]) => y < 250).map(([x, y]) => `<path d="M${x} ${y - 2}L${x + 78} 306H${x - 6}Z" fill="var(--ds-hora-t)" opacity=".42"/>`).join('');
    const dalka = hory.map(([x, y], i) => [x + 70 + (i % 3) * 25, Math.max(226, y - 10 - (i % 4) * 5)]); let dd = `M${dalka[0][0] - 160} 290`; dalka.forEach(([x, y], i) => { const [x0, y0] = i ? dalka[i - 1] : [dalka[0][0] - 160, 290]; dd += ` Q${(x0 + x) / 2} ${Math.min(y0, y) - 8} ${x} ${y}`; });
    const hv = [[-180, 150], [-60, 190], [60, 170], [140, 120], [230, 200], [300, 150], [350, 106], [420, 176], [470, 130], [540, 160], [640, 120], [700, 182], [760, 140], [830, 196], [900, 150], [960, 110], [1080, 170], [1180, 140], [380, 216], [610, 206], [250, 240], [800, 226], [690, 100], [560, 84]]
      .map(([x, y], i) => `<circle class="ds-hv" cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.3}" fill="var(--dv-svetlo)" style="--d:${(i % 5) * 1.3}s"/>`).join('');
    let hv2 = '', q = 41; const rn = () => (q = q * 16807 % 2147483647) / 2147483647; // 5.16: drobné hviezdy po celej oblohe (tablet na výšku mal nad horami prázdno); stoja
    for (let i = 0; i < 150; i++) { const x = -420 + rn() * 1840, y = -60 + rn() * 268, v = rn(); hv2 += i % 17 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${(.5 + v * .8).toFixed(1)}" opacity="${(.35 + v * .5).toFixed(2)}"/>` : `<path transform="translate(${f1(x)} ${f1(y)}) scale(${(.5 + v * .4).toFixed(2)})" d="M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6z"/>`; }
    const sx = 466, sy = 190; // slnko a mesiac (polohu nemeniť: na telefóne je medzi hviezdami a tlačidlami vpravo)
    // oblak: nadýchané telo s rovným spodkom a mäkkým tieňom dole, bez obrysu
    const oblak = (x, y, s, z = 1) => `<g transform="translate(${x} ${y}) scale(${s * z} ${s})"><path d="M-44 0a13 13 0 0 1-2-25a20 20 0 0 1 33-15a27 27 0 0 1 47 6a17 17 0 0 1 21 15a10 10 0 0 1-3 19z" fill="var(--dv-oblak)"/><path d="M-44 0a13 13 0 0 1-12-9q12 3 20-3q12 8 25 0q14 9 28 1q14 6 24-2q12 3 17-2q3 13-6 15z" fill="var(--ds-oblak-t)"/></g>`;
    return `<div class="ds-nebo" aria-hidden="true"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><g stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="ds-nebo-g" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="262"><stop offset="0" stop-color="var(--ds-nebo-h)"/><stop offset=".55" stop-color="var(--ds-nebo-h)" stop-opacity="0"/><stop offset="1" stop-color="var(--ds-nebo-t)" stop-opacity=".85"/></linearGradient><radialGradient id="ds-mesiac-g"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset=".4" stop-color="#FFE9A8" stop-opacity=".2"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient><radialGradient id="ds-slnko-z"><stop offset="0" stop-color="#FFF3B8" stop-opacity=".95"/><stop offset=".35" stop-color="#FFEFB0" stop-opacity=".42"/><stop offset="1" stop-color="#FFF3C8" stop-opacity="0"/></radialGradient><radialGradient id="ds-slnko-g" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".55" stop-color="#FFDD62"/><stop offset="1" stop-color="#FFC43A"/></radialGradient><clipPath id="ds-hc"><path d="${hd} V320 H-500Z"/></clipPath><linearGradient id="ds-obzor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--dv-oblak)" stop-opacity="0"/><stop offset="1" stop-color="var(--dv-oblak)" stop-opacity=".55"/></linearGradient></defs>
      <rect x="-1500" y="-1500" width="4000" height="1810" fill="var(--dv-nebo)"/><rect x="-1500" y="-1500" width="4000" height="1810" fill="url(#ds-nebo-g)"/><rect x="-1500" y="170" width="4000" height="140" fill="url(#ds-obzor)"/><g class="dv-noc"><g fill="#EDE8FF" stroke="none">${hv2}</g>${hv}</g>
      <g class="dv-den ds-slm"><circle cx="${sx}" cy="${sy}" r="92" fill="url(#ds-slnko-z)"/><circle cx="${sx}" cy="${sy}" r="30" fill="#FFF0A8" opacity=".45"/><circle cx="${sx}" cy="${sy}" r="21" fill="url(#ds-slnko-g)"/></g>
      <g class="dv-noc ds-slm"><circle cx="${sx}" cy="${sy}" r="74" fill="url(#ds-mesiac-g)"/><path transform="translate(${sx} ${sy}) scale(.9)" d="M11 -24a26 26 0 1 0 14 44a21 21 0 0 1-14-44z" fill="#FFF3C4" stroke="#E9C46A" stroke-width="2.2"/><circle cx="${sx - 9}" cy="${sy + 6}" r="2.6" fill="#E9C46A" opacity=".6"/><circle cx="${sx - 4}" cy="${sy - 8}" r="1.8" fill="#E9C46A" opacity=".6"/></g>
      <g class="ds-dalky" opacity=".6">${oblak(120, 246, 1.5, 1.25)}${oblak(300, 250, 1.05, 1.3)}${oblak(640, 252, 1.15, 1.35)}${oblak(860, 246, 1.55, 1.2)}${oblak(1180, 246, 1.5, 1.2)}${oblak(-190, 246, 1.5, 1.2)}</g><path d="${dd} V320 H-900Z" fill="var(--ds-hora-d)"/><path d="${hd} V320 H-500Z" fill="var(--ds-hora)"/><g clip-path="url(#ds-hc)">${svah}</g>${sneh}
      <g class="ds-mrak" style="--t:46s">${oblak(196, 178, .82)}${oblak(258, 190, .4)}</g><g class="ds-mrak ds-mrak2" style="--t:58s">${oblak(752, 168, .66)}</g><g class="ds-mrak" style="--t:64s">${oblak(566, 206, .46)}</g>
      ${this.balon(376, 178, .7, 0)}${this.balon(656, 230, .36, 1)}</g></svg></div>`;
  },
  // 5.4 farby. Spoločné svetlo zľava zhora: svetlý odlesk vľavo, tieň vpravo dole; obrys ako všetky kresby; noc dostane vlastné svetlá.
  // teplovzdušný balón: pruhy (gule), pás, odlesk, tieň, košík s lanami; v noci svieti horák
  balon(x, y, k, i) {
    const P = [['var(--coral)', 'var(--sun)', 'var(--coral-l, #FF9E8A)', 'var(--violet)'], ['var(--teal)', 'var(--sun)', 'var(--leaf)', 'var(--coral)']][i % 2], id = 'ds-bal' + i;
    const obal = 'M0 -42C24 -42 35 -24 33 -8C31 6 16 15 9 25H-9C-16 15 -31 6 -33 -8C-35 -24 -24 -42 0 -42Z';
    return `<g class="ds-balon${i ? ' b2' : ''}" transform="translate(${x.toFixed(0)} ${y}) scale(${k})"><g class="ds-bal-l" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round">
      <defs><clipPath id="${id}"><path d="${obal}"/></clipPath></defs>
      <path d="M-8 25L-6 36M8 25L6 36" stroke-width="1.8" fill="none"/>
      <path d="${obal}" fill="${P[0]}" stroke="none"/>
      <g clip-path="url(#${id})" stroke="none"><path d="M0 -44C13 -44 19 -24 18 -8C17 6 10 15 5 27H-5C-10 15 -17 6 -18 -8C-19 -24 -13 -44 0 -44Z" fill="${P[1]}"/><path d="M0 -44C5 -44 7 -24 7 -8C7 6 4 15 2 27H-2C-4 15 -7 6 -7 -8C-7 -24 -5 -44 0 -44Z" fill="${P[0]}"/>
        <path d="M-40 -14Q0 -6 40 -14V-4Q0 4 -40 -4Z" fill="${P[3]}"/><path d="M-40 -14Q0 -6 40 -14" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="1 5" stroke-linecap="round" opacity=".8"/>
        <path d="M12 -40C30 -30 34 -6 20 14L40 14V-44Z" fill="var(--ds-tien)" opacity=".16"/><ellipse cx="-17" cy="-24" rx="6" ry="11" transform="rotate(24 -17 -24)" fill="#fff" opacity=".42"/></g>
      <path d="${obal}" fill="none" stroke-width="2.4"/><path d="M-9 25H9" stroke-width="2.4"/>
      <g class="dv-noc"><circle cy="31" r="9" fill="var(--sun)" opacity=".35" stroke="none"/><path d="M0 26c3 2 3 5 0 7c-3-2-3-5 0-7z" fill="var(--sun-l)" stroke="none"/></g>
      <path d="M-7.5 35h15l-1.6 9.5h-11.8z" fill="var(--dv-drevo)" stroke-width="2"/><path d="M-6 39h12M-2 35.5v8.5M2.5 35.5v8.5" stroke="var(--dv-drevo-d)" stroke-width="1.2" fill="none"/></g></g>`;
  },
  // kytica: nízky trs s listami a guľatými kvetmi v dvoch tónoch, bez obrysu (n = farba --ds-kv)
  kytica(x, y, k, n) {
    const rn = dsNah(Math.round(x + y)), f = v => v.toFixed(1); let a = '', b = '', sr = ''; [[-13, -8], [-7, -15], [1, -19], [8, -14], [14, -8], [-3, -8], [5, -7]].forEach(([dx, dy]) => { const hx = x + (dx + rn() * 2) * k, hy = y + (dy + rn() * 2) * k; for (let j = 0; j < 5; j++) { const u = j * 1.2566 + dx; a += `M${f(hx + Math.cos(u) * 2.4 * k)} ${f(hy + Math.sin(u) * 2.2 * k)}h.01`; } b += `M${f(hx - 1.4 * k)} ${f(hy - 1.5 * k)}h.01`; sr += `M${f(hx)} ${f(hy)}h.01`; });
    return `<path d="${this.kopa(x, y, 17 * k, 13 * k, 7, rn)}" fill="var(--ds-l2b)"/><path d="${dsTrs(x - 12 * k, y + 1, k * .8)}${dsTrs(x + 13 * k, y + 1, k * .8)}" fill="var(--ds-l1b)"/>
      <g fill="none" stroke-linecap="round"><path d="${a}" stroke="var(--ds-kv${n})" stroke-width="${f(3.7 * k)}"/><path d="${b}" stroke="#fff" stroke-width="${f(1.6 * k)}" opacity=".5"/><path d="${sr}" stroke="var(--ds-kv${n === 4 ? 3 : 4})" stroke-width="${f(2.6 * k)}"/></g>`;
  },
  // svetlušky v noci (stoja, len svietia); motýle, vtáky a pohyblivé svetlušky kreslí 26b-dedinka-zivot.js mimo veľkej kresby. Zostáva tu aj prechod #ds-svetlo pre svetlá pod vecami.
  motyle() {
    const sv = [[dsSx(120), 470], [dsSx(240), 520], [dsSx(380), 440], [dsSx(520), 590], [dsSx(610), 480], [dsSx(760), 560], [dsSx(880), 470], [dsSx(980), 530], [dsSx(1040), 600], [dsSx(80), 600], [dsSx(330), 610], [dsSx(800), 410]]
      .map(([x, y], i) => `<g class="ds-svet" style="--d:${((i * 0.73) % 3).toFixed(2)}s"><circle cx="${x.toFixed(0)}" cy="${y}" r="13" fill="url(#ds-svetluska)"/><circle cx="${x.toFixed(0)}" cy="${y}" r="2" fill="#FBFFD9"/></g>`).join('');
    return `<g class="dv-noc" stroke="none"><defs><radialGradient id="ds-svetlo"><stop offset="0" stop-color="#FFD98A" stop-opacity=".78"/><stop offset=".5" stop-color="#FFBE55" stop-opacity=".3"/><stop offset="1" stop-color="#FFC95E" stop-opacity="0"/></radialGradient><radialGradient id="ds-svetluska"><stop offset="0" stop-color="#F3FFA8" stop-opacity=".7"/><stop offset=".4" stop-color="#E6FF8C" stop-opacity=".22"/><stop offset="1" stop-color="#E6FF8C" stop-opacity="0"/></radialGradient></defs>${sv}</g>`;
  },
  // vlajočky medzi lampami námestia; v noci medzi nimi svietia žiarovky. Šnúra je priviazaná na stĺpoch lámp tesne pod tienidlom (lampa x ± 100, päta 418, mierka .58).
  // 5.17: visí ZA stromom (kreslí ju namestie() pred stromom) a v strede nemá vlajočky, aby nezakrývala kmeň ani semienko
  girlanda() {
    const x0 = DS_X - 100, x1 = DS_X + 100, y0 = 388, cy = 401, F = ['var(--coral)', 'var(--sun)', 'var(--teal)', 'var(--violet)', 'var(--sky)', 'var(--dv-ruzova)'], f1 = v => v.toFixed(1);
    const bod = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * DS_X + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0];
    let vl = '', lesk = '', zi = '', zl = ''; const n = 15;
    for (let i = 1; i < n; i++) { const [x, y] = bod(i / n), [xa, ya] = bod((i - .36) / n), [xb, yb] = bod((i + .36) / n), [xz, yz] = bod((i + .5) / n); if (Math.abs(x - DS_X) < 24) continue;
      vl += `<path d="M${f1(xa)} ${f1(ya)}L${f1(xb)} ${f1(yb)}L${f1(x)} ${f1(y + 11)}Z" fill="${F[i % 6]}"/>`; lesk += `M${f1(xa + 1.800)} ${f1(ya + 1.200)}L${f1(x)} ${f1(y + 7)}`;
      if (i < n - 1) { zi += `M${f1(xz)} ${f1(yz + 1)}h.01`; } }
    return `<g class="ds-girlanda" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"><path d="M${x0} ${y0}Q${DS_X} ${cy} ${x1} ${y0}" fill="none" stroke-width="1.4"/>${vl}<path d="${lesk}" stroke="#fff" stroke-width="1.1" opacity=".55" fill="none"/><g class="dv-noc" fill="none" stroke-linecap="round"><path d="${zi}" stroke="var(--sun)" stroke-width="13" opacity=".3"/><path d="${zi}" stroke-width="6"/><path d="${zi}" stroke="var(--dv-j-sun)" stroke-width="4.200"/></g></g>`;
  },
  // námestie: dláždený kruh v perspektíve (kamene v troch kruhoch), nízky múrik okolo stromu a v ňom záhon; strom múdrosti z údajov stromu.
  // Piesočný okraj, do ktorého sa cesty vlievajú, kreslí cestaKresba(). Rozmery sa zhodujú s chodníkmi a skúškou ciest (polomer asi 84 × 23).
  namestie() {
    const [dx, y, k] = DS_STROM, x = DS_X + dx, t = this.stromInfo(), f1 = v => v.toFixed(1), KD = 'var(--dv-kamen-d)';
    const strom = stromSvg({ stupen: t.i, plody: t.naStrome, kos: t.kos, novy: -1, hn: t.hn, zem: false })
      .replace('<svg class="os-strom', `<svg x="${(x - 112 * k).toFixed(1)}" y="${(y + 2 - 254 * k).toFixed(1)}" width="${(224 * k).toFixed(1)}" height="${(268 * k).toFixed(1)}" class="os-strom`);
    const el = (cy, a, b) => `M${f1(x - a)} ${f1(cy)}a${a} ${b} 0 1 1 ${2 * a} 0a${a} ${b} 0 1 1 ${-2 * a} 0z`;
    // kameň dlažby = výsek medzi dvoma kruhmi; farby sa striedajú nepravidelne, škáry vidno medzi kameňmi
    const rn = dsNah(61), F = ['', '', '']; [[1, .87, 34], [.86, .74, 30], [.73, .6, 26]].forEach(([r1, r0, n], j) => { for (let i = 0; i < n; i++) { const a = (i + j * .37) / n * 6.2832, b = a + 6.2832 / n - .035 / r1, m = (a + b) / 2, B = (q, r) => `${f1(x + Math.cos(q) * 83 * r)} ${f1(y + 1 + Math.sin(q) * 22.500 * r)}`;
      F[rn() < .5 ? 0 : rn() < .62 ? 1 : 2] += `M${B(a, r1)}Q${B(m, r1 + .012)} ${B(b, r1)}L${B(b, r0)}Q${B(m, r0)} ${B(a, r0)}Z`; } });
    const Y = y - 3, dlazba = `<g stroke="none"><path d="${el(y + 3, 85, 23.500)}" fill="var(--ds-cesta-o)"/><path d="${el(y + 1, 84, 23)}" fill="${KD}"/><path d="${F[0]}" fill="var(--dv-kamen)"/><path d="${F[1]}" fill="var(--ds-kamen-l)"/><path d="${F[2]}" fill="var(--dv-kamen-p)"/><path d="${el(Y + 8, 60, 13)}" fill="var(--ds-tien)" opacity=".2"/></g>`;
    // múrik: zadný okraj a záhon sú za stromom, predná stena pred ním
    let sk = ''; for (let i = 1; i < 14; i++) { const a = i / 14 * Math.PI, X = x + Math.cos(a) * 57, Z = Y + Math.sin(a) * 12.600; sk += `M${f1(X)} ${f1(Z + .5)}v5`; }
    const zahon = `<g stroke="none"><path d="${el(Y, 57, 12.600)}" fill="var(--ds-kamen-l)" stroke="${KD}" stroke-width="1"/><path d="${el(Y + .5, 52, 10.600)}" fill="var(--ds-l2b)"/><path d="${el(Y + 1.800, 50.500, 9.300)}" fill="var(--dv-lis)"/><ellipse cx="${x + 8}" cy="${y - 1}" rx="26" ry="5" fill="var(--ds-tien)" opacity=".16"/></g>`;
    const luk = (z, r, v) => `M${f1(x - 57 * r)} ${f1(Y + z)}A${f1(57 * r)} ${f1(12.600 * r)} 0 0 0 ${f1(x + 57 * r)} ${f1(Y + z)}`;
    const mur = `<g stroke="none"><path d="M${x - 57} ${Y}A57 12.600 0 0 0 ${x + 57} ${Y}V${Y + 5.500}A57 12.600 0 0 1 ${x - 57} ${Y + 5.500}Z" fill="var(--dv-kamen-m)"/><path d="${sk}" stroke="${KD}" stroke-width="1.1" fill="none"/><path d="${luk(5.500, 1)}" fill="none" stroke="${KD}" stroke-width="1.4"/><path d="${luk(0, .965)}" fill="none" stroke="var(--ds-kamen-l)" stroke-width="3.400"/><path d="${luk(1.700, 1)}" fill="none" stroke="${KD}" stroke-width=".9"/></g>`;
    // kvety v záhone po stranách (stred ostáva voľný pre kmeň, semienko a kôš)
    let ls = '', ka = '', kb = '', st = ''; [[-44, 1], [-38, 5], [-31, 3], [-25, 7], [-18, 8.500], [20, 8.500], [27, 7], [34, 4.500], [41, 4], [46, .5]].forEach(([a, b], i) => { const X = x + a, Z = Y + b, h = 5 + (i * 7 % 3); ls += dsTrs(X, Z + 1, .42); const q = [-1, 0, 1, 0].map((c, j) => `M${f1(X + c * 1.700)} ${f1(Z - h + [0, -1.500, 0, 1.500][j])}h.01`).join(''); if (i % 2) ka += q; else kb += q; st += `M${f1(X)} ${f1(Z - h)}h.01`; });
    const kvety = `<g fill="none" stroke-linecap="round"><path d="${ls}" fill="var(--ds-l2a)" stroke="none"/><path d="${ka}" stroke="var(--ds-kv3)" stroke-width="3"/><path d="${kb}" stroke="var(--ds-kv1)" stroke-width="3"/><path d="${st}" stroke="var(--ds-kv4)" stroke-width="2"/></g>`;
    return `<g class="ds-namestie">${dlazba}${zahon}${this.girlanda()}${this.tuk('strom', t.popis, `<g class="ds-strom${t.hn ? ' schne' : ''}" data-strom>${strom}</g>`)}${kvety}${mur}</g>`;
  },
  // všetky veci zoradené zozadu dopredu (päta vyššie = ďalej), aby sa prekrývali ako v krajine
  // ziv (v59, len scéna dedinky, nie úvod): veci dieťaťa reagujú na ťuk (26b-dedinka-zivot.js)
  veci(ziv = false) {
    this.krajinaTrv(); // veľkosť dvorčekov závisí od chodníkov (kľúč krajiny); keď sa nič nezmenilo, nič sa nepočíta
    const d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2, v = [];
    // položené veci dieťaťa (z dát Dedinky, s farbami a zrkadlom)
    const R = dedinkaKresby.RAMCEK, polozene = Object.entries((d && d.miesta) || {}).map(([kl, [typ, zrk, volby]]) => {
      const vec = DED_VEC[typ], kres = dedKresba(typ), m = vec && kres && dedMiesto(kl, vec.sirka);
      return m && m.rad <= rady ? { kl, typ, zrk, volby, vec, kres, m } : null;
    }).filter(Boolean);
    // prekážky pre zvieratká (veci, dom, hry, lampy, smerovník) a námestie: [vľavo, vpravo, päta]
    const prek = this.prekazky().map(o => [o.l, o.p, o.y]); prek.push([DS_X - 92, DS_X + 92, DS_STROM[1]]);
    polozene.forEach(p => {
      const { kl, typ, zrk, volby, vec, kres, m } = p;
      let telo = dedinkaVec(kres, { x: m.x, y: m.y, s: m.s, zrkadlo: !!zrk, miesto: kl, tien: vec.sk === 'zviera' && typ !== 'budka', ...dedVolby(kres, volby) }) + dsVstup(typ, m.x, m.y, m.s, !!zrk, ...this.vstupK(m.x, m.y)), zem = ''; // tieň v tráve kreslí tieneDomov()
      const zv = this.zviera(typ, kres, m, !!zrk, kl, prek);
      if (zv) { telo = zv[0] + telo + zv[1]; } if (DS_SVIETI.has(typ)) zem += dsSvetlo(m.x, m.y + 2, 74 * m.s * (vec.sirka === 2 ? 1.35 : 1));
      if (ziv && !DedStav.zap) telo = `<g class="ds-ziv" data-ziv="${kl}">${telo}</g>`;
      v.push({ y: m.y, html: zem + DedStav.obal(kl, telo, m, typ, !!zrk) }); // 27-dedinka-stavanie.js: pri stavaní sa dá ťuknúť
    });
    v.push(...DedStav.miesta()); // pri stavaní krúžky voľných miest a zamknutý rad
    // zamknutá zem: prvý zamknutý rad má po stranách tabuľku so stromčekom (zem pribudne, keď strom vyrastie)
    if (rady < 5 && !DedStav.zap) { const r = rady + 1, [y, s, g] = DS_RADY[r];
      [-1, 1].forEach(z => v.push({ y, html: this.tuk('zem', 'Ďalšia zem: pribudne, keď strom múdrosti vyrastie', this.tabulka(DS_X + z * (g + 2.1 * DS_RADY[r][3]), y, s), ' ds-zem') })); }
    // hlavný dom
    { const [dx, y, s] = DS_DOM; v.push({ y, html: this.tuk('dom', 'Môj domček. Vojsť dnu', dedinkaVec('domov', { x: DS_X + dx, y, s, tien: false }) + dsVstup('dom', DS_X + dx, y, s, false, ...this.vstupK(DS_X + dx, y)), ' ds-dom') }); }
    // lampy pri námestí
    [-1, 1].forEach(z => v.push({ y: 420, html: dsSvetlo(DS_X + z * 100, 418, 52) + dedinkaVec('lampa', { x: DS_X + z * 100, y: 418, s: .58, zrkadlo: z > 0, tien: false }) }));
    // miesta hier
    this.miestaHier().forEach(m => {
      const r = S.get(rekordKluc(m.h.id), null);
      const popis = m.stav === 'stavba' ? `${m.h.n}: stavia sa, odomkne sa pri ${m.h.cena} hviezdach` : m.stav === 'spi' ? `${m.h.n} spí, kým strom vädne` : `${m.h.n}${r != null ? ', rekord ' + rekordText(m.h.id, r) : ''}. Hrať`;
      const dvx = dedinkaKresby.dvereX && dedinkaKresby.dvereX(m.h.id), telo = m.stav === 'stavba' ? dedinkaVec('lesenie', { x: m.x, y: m.y, s: m.s, tien: false }) + this.cenovka(this.cenaKde(m, Math.max(.78, m.s)), m.y + 2, m.h.cena, Math.max(.78, m.s)) /* vedľa stavby, nie cez ňu */ : dedinkaVec(m.h.id, { x: m.x, y: m.y, s: m.s, tien: false }) + (dvx != null ? this.brana(m.h.id, m.x + dvx * m.s, m.y, m.s) : '');
      v.push({ y: m.y, html: this.tuk('hra:' + m.h.id, popis, telo, ' ds-hra ds-' + m.stav) });
      if (m.stav !== 'stavba' && dvx == null) v.push({ y: m.y + .1, html: this.tuk('hra:' + m.h.id, popis, this.brana(m.h.id, m.x, m.y, m.s), ' ds-hra ds-brana') });
    });
    if (typeof DedCesta !== 'undefined') DedCesta.scena().forEach(x => v.push(x)); // smerovník Cesta mesiaca a čakajúca truhlička (27-dedinka-cesta.js)
    v.push({ y: DS_STROM[1], html: this.namestie() });
    const p = v.sort((a, b) => a.y - b.y).map(x => DedStav.zap ? `<g class="ds-kus">${x.html}</g>` : x.html); if (ziv) this._pole = p; // kusy pre DedStav.prekresli
    return p.join('');
  },
  // v58: jemný život zvieratiek. Vráti [začiatok, koniec obalu, nesie tieň] alebo null. Zvieratko sa pomaly prejde po svojom okolí a späť, medzi tým postojí
  // (sliepka a kačka zobkajú, mačka a psík si ľahnú, ovečka, kravička a ježko sa na konci otočia). Ďaleko ide len po najbližšiu prekážku v rovnakej hĺbke
  // (veci, dom, hry, námestie) a nikdy nie za okraj mapy; keď nemá miesto, len stojí a žije na mieste. V noci spia, pri stavaní a obmedzení pohybu stoja (CSS).
  zviera(typ, kres, m, zrk, kl, prek) {
    const DRUH = { ovca: ['chod', 1], krava: ['chod', -1], jez: ['chod', 1], sliepka: ['zob', 1], kacka: ['zob', 1], zajac: ['hop', 1], macka: ['leh', 1], pes: ['leh', 1] }[typ];
    if (!DRUH) return null;
    const r = (dedinkaKresby.RAMCEK || {})[kres] || [-18, -30, 36, 32], l0 = zrk ? m.x - (r[0] + r[2]) * m.s : m.x + r[0] * m.s, p0 = zrk ? m.x - r[0] * m.s : m.x + (r[0] + r[2]) * m.s;
    let vl = l0 - 14, vp = DS_W - 14 - p0; // okraj mapy
    prek.forEach(([a, b, y]) => { if (Math.abs(y - m.y) > 30 * m.s || (a <= l0 + .5 && b >= p0 - .5 && Math.abs(y - m.y) < 1)) return; // samo seba preskočí
      if (b <= m.x) vl = Math.min(vl, l0 - b); else if (a >= m.x) vp = Math.min(vp, a - p0); else { vl = vp = 0; } });
    const a = Math.floor(Math.max(0, Math.min(vl, vp, 18 * m.s) - 5)), h = [...kl].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) >>> 0, sm = DRUH[1] * (zrk ? -1 : 1);
    const t = 26 + h % 14, dl = -((h >>> 5) % 100) / 100 * t, kam = a >= 4 ? sm * a : 0;
    return [`<g class="ds-zv" style="--x1:${kam}px;--x2:${-kam}px;--t:${t}s;--d:${dl.toFixed(1)}s"><g class="ds-zv-p ds-zv-${DRUH[0]}">`, '</g></g>', !!kam];
  },
  // 5.17: vstup hry, ktorá nemá v kresbe dvere. Každá má svoj (nástupište, schody, dlažba…), leží na zemi pred hrou a chodník začína spod neho.
  // Súradnice: 0 0 = päta hry, y dolu je bližšie k dieťaťu. Pôdorys nemá atrament, len tónovo tmavší okraj.
  brana(id, x, y, s) {
    const K = 'var(--dv-kamen)', KL = 'var(--ds-kamen-l)', KD = 'var(--dv-kamen-d)', P = (d, f, a = '') => `<path d="${d}" fill="${f}" stroke="none"${a}/>`, C = (d, f, w, a = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"${a}/>`, el = (a, b, p, q) => `M${a - p} ${b}a${p} ${q} 0 1 1 ${2 * p} 0a${p} ${q} 0 1 1 ${-2 * p} 0z`;
    // plochý kameň: tmavší okraj dole a svetlý vrch
    const kamene = (z, f, o) => P(z.map(([a, b, p, q]) => el(a, b + q * .35, p + .5, q + .3)).join(''), o) + P(z.map(k => el(...k)).join(''), f);
    // piesočný plácok pod kameňmi v tónoch chodníka, ktorý z neho vychádza
    const plac = w => P(`M${-w} 1Q${-w - 3} 9-12 13.500H12Q${w + 3} 9 ${w} 1z`, 'var(--ds-cesta-o)', ' opacity=".75"') + P(`M${1.500 - w} 1Q${-w - 1} 8.200-11 13.500H11Q${w + 1} 8.200 ${w - 1.500} 1z`, 'var(--dv-cesta)');
    // doska: farebná plocha s tmavšou hranou dole
    const D = (d, f, o) => P(d, o, ' transform="translate(0 1.800)"') + P(d, f);
    const V = {
      // hry s dverami: dlažba pri dverách pripomína hru (plochá, bez obrysu, aby bola skromnejšia než dvorčeky domčekov)
      pexeso: () => D('M-15.500 1H-1L-2 12H-18.500z', 'var(--violet)', 'var(--violet-d)') + D('M1.500 1H15.500L18.500 12H1.500z', 'var(--dv-biela)', KD) + C('M-12.500 4L-5.500 9.500M-5-.5', 'var(--violet-l)', 1.800) + C('M-5 4L-13.500 9.500', 'var(--violet-l)', 1.800) + P('M9.200 2.500l1.600 2.700h4l-2.900 1.900 1.500 3.100-4.200-1.700-4.200 1.700 1.300-3.100-3-1.900h4z', 'var(--sun)'),
      iny: () => D(el(-8.500, 3.500, 6.800, 2.900) + el(8.500, 3.500, 6.800, 2.900) + el(-9.500, 11, 7.600, 3.300), 'var(--sun)', 'var(--sun-d)') + D('M3.500 8H15.500L17.500 14H3z', 'var(--coral)', 'var(--coral-d)'),
      pocitaj: () => D('M-10.500 0H10.500L11.500 3.800H-11.500z', 'var(--dv-krem)', KD) + D('M-13 5.600H13L14 9.400H-14z', 'var(--dv-krem)', KD) + D('M-15.500 11.200H15.500L16.700 15.200H-16.700z', 'var(--dv-krem)', KD) + C('M0 1.900h.1M-4.500 7.500h.1M4.500 7.500h.1M-8.500 13.200h.1M0 13.200h.1M8.500 13.200h.1', 'var(--coral)', 3.200),
      hadaj: () => D(el(0, 6.500, 17, 6.800), 'var(--sun)', 'var(--sun-d)') + C('M-4 4.500q.3-2.600 4-2.600t4 2.300q0 1.800-4 2.800v1M0 10.800h.1', 'var(--ink)', 2.200),
      poradie: () => D(el(0, 2, 8, 2.700), 'var(--violet)', 'var(--violet-d)') + D(el(0, 7, 11.500, 3.200), 'var(--teal)', 'var(--teal-d)') + D(el(0, 13, 15, 3.900), 'var(--coral)', 'var(--coral-d)'),
      cesticka: () => D('M-14 0H14L18 13.500H-18z', 'var(--dv-biela)', KD) + C('M-12 11Q-3 12-2 7.500T9 3', 'var(--coral)', 2.600, ' stroke-dasharray="3 3.800"') + P(el(-12, 10.800, 2.600, 1.700), 'var(--dv-lis)') + P('M8 .8l6 1.700-4.500 3.500z', 'var(--coral)'),
      opakuj: () => { const R = a => `${(Math.cos(a) * 18).toFixed(1)} ${(Math.sin(a) * 13.500).toFixed(1)}`; return P('M-18 1.800A18 13.500 0 0 0 18 1.800V0H-18z', KD, ' transform="translate(0 1.500)"') + ['var(--sky)', 'var(--teal)', 'var(--coral)', 'var(--sun)'].map((f, i) => P(`M0 0L${R(i * .7854)}A18 13.500 0 0 1 ${R((i + 1) * .7854)}z`, f)).join(''); },
      hodiny: () => D(el(0, 7, 17.500, 7.200), 'var(--sun)', 'var(--sun-d)') + P(el(0, 7, 14.800, 5.800), 'var(--dv-biela)') + C('M0 2.200v1.200M0 10.700v1.200M-13.500 7h2.500M11 7h2.500', 'var(--ink)', 1.500) + C('M0 7L-5.500 4.500', 'var(--violet)', 2) + C('M0 7L8 8.500', 'var(--coral)', 2),
      skladacka: () => D('M-16 0H-.5V4.200q4.500-2 4.500 1.800T-.5 8V13H-18.500z', 'var(--sun)', 'var(--sun-d)') + D('M1.500 0H16L18.500 13H1.500V9.800q5 1 5-3.700T1.500 2.400z', 'var(--sky)', 'var(--sky-d)'),
      ypsilon: () => D('M-16 0H16L19.500 14H-19.500z', 'var(--dv-drevo)', 'var(--dv-drevo-d)') + P('M-13.800 2H13.800L16.500 12H-16.500z', 'var(--leaf-d)') + C('M-7 6.500v3.500M-7 3.800h.1', '#fff', 2) + C('M3.500 4.500l3.200 3M10 4.500l-5.500 6', 'var(--sun)', 2),
      slovo: () => [['var(--sky)', 'var(--sky-d)'], ['var(--sun)', 'var(--sun-d)'], ['var(--dv-biela)', KD], ['var(--coral)', 'var(--coral-d)']].map(([f, o], i) => { const a = -18 + i * 9.200, b = -21 + i * 10.700; return D(`M${a.toFixed(1)} 1h8.400L${(b + 9.800).toFixed(1)} 12h-9.800z`, f, o); }).join('') + C('M-14.800 4.500l-.8 4M-5.500 4.500l-.3 4M4.500 4.500l.2 4M13.500 4.500l.8 4', 'var(--ink)', 1.700),
      // maštaľ Zvieromixu: krémové dosky so stopami labky, kačky a žabky
      zvieromix: () => { const lab = (a, b, f) => P(el(a, b + 1.100, 2.300, 1.500) + el(a - 2.700, b - .8, .9, .8) + el(a - .9, b - 1.800, .9, .8) + el(a + .9, b - 1.800, .9, .8) + el(a + 2.700, b - .8, .9, .8), f); return D('M-11.500 0H11.500L13 5.600H-13z', 'var(--dv-krem)', KD) + D('M-13.600 7.400H13.600L15.400 14H-15.400z', 'var(--dv-krem)', KD) + lab(-5.500, 2.800, 'var(--violet)') + lab(7.500, 10.600, 'var(--teal-d)') + C('M4.500 4.800L5.200 1M5.200 1L2.200 2.700M5.200 1L8 2.700M-7.500 13L-6.500 8.800M-6.500 8.800L-10 10.800M-6.500 8.800L-3.200 10.800', 'var(--coral)', 1.500); },
      // vláčik: nástupište so žltou čiarou a schodíkom
      slabiky: () => P('M-38 -.500H40L41 4H-39z', KD) + P('M-41 9.500H43V13q0 1.500-1.500 1.500H-39.500Q-41 14.500-41 13z', KD) + P('M-13 13.500H15V16.500q0 1.500-1.500 1.500H-11.500Q-13 18-13 16.500z', KD) + P('M-13 13.500l1-1.500H14l1 1.500v1.600H-13z', KL) + P('M-37 3H39L43 9.500V10.500H-41V9.500z', K) + C('M-37.500 4.800H39.500', 'var(--sun)', 1.8) + C('M-24 6.500l-1.600 4M-9 6.500l-.6 4M7 6.500v4M22 6.500l1 4M34 6.500l2 4', KD, 1) + C('M-38 8.800H-26M-6 8.800H4M25 8.800H33', KL, 1.2),
      // divadielko: drevené schody na javisko s červeným behúňom
      tien: () => [[-12, 13, -13], [-8, 14.5, -9], [-3.500, 16, -4.500], [1.200, 17.500, .4]].map(([b, w]) => P(`M${-w} ${b}H${w}V${b + 5}H${-w}z`, 'var(--dv-drevo-d)') + P(`M${-w + 1} ${b - 2}H${w - 1}L${w} ${b + .600}H${-w}z`, 'var(--dv-drevo)') + P(`M${-w * .48} ${b - 2}H${w * .48}L${w * .5} ${b + .600}H${-w * .5}z`, 'var(--coral)') + P(`M${-w * .5} ${b + .600}H${w * .5}V${b + 5}H${-w * .5}z`, 'var(--coral-d)')).join(''),
      // trhový stánok: dvojfarebné dlaždičky
      kosiky: () => { let a = ''; const X = (i, y) => (i - 3.500) * (8.6 + y * .16); for (let j = 0; j < 3; j++) for (let i = j % 2; i < 7; i += 2) { const y0 = 1.500 + j * 3.4, y1 = y0 + 3.4, n = v => v.toFixed(1); a += `M${n(X(i, y0))} ${n(y0)}H${n(X(i + 1, y0))}L${n(X(i + 1, y1))} ${n(y1)}H${n(X(i, y1))}z`; } return P('M-31 0H31L36.500 11.700q.3 1.800-1.500 1.800H-35q-1.800 0-1.500-1.800z', 'var(--dv-drevo)') + P('M-30.300 1.500H30.300L35 11.700H-35z', 'var(--dv-kamen-p)') + P(a, 'var(--teal)', ' opacity=".5"'); },
      // Čo je iné?: štyri nášľapné kamene, jeden je iný
      ine: () => plac(33) + kamene([[-25.500, 5, 7.500, 3.200], [-9, 6.500, 7.500, 3.200], [8.500, 6.500, 7.500, 3.200]], KL, KD) + kamene([[25.500, 5, 7.500, 3.200]], 'var(--sun)', 'var(--sun-d)'),
      // krtko: rozhrabaná hlina a malý krtinec
      krtko: () => P('M-25 1C-31 5-22 10-13 9.500-6 13 7 12.500 12 10 23 11 31 6 25 1z', 'var(--dv-zem2)') + P('M-21 1C-24 4.500-17 7.500-9 7 0 10 8 9 13 7.500 20 8 24 4 21 1z', 'var(--dv-drevo-d)') + P('M20 11q1-6 6.500-6.500Q33 5 34 11q-7 2-14 0z', 'var(--dv-zem2)') + P('M22.500 9.500q1-3.500 4-4 3 .5 3.500 2.500-3 2-7.500 1.500z', 'var(--dv-drevo)') + C('M-14 4h2M-5 6.500h2.500M6 4h2M13 5.500h2M-26 9.500h.1M-21 11.500h.1M10 14h.1M16 12.500h.1', 'var(--dv-drevo)', 2.4),
      // sova: plátky z ceruziek (drevo, farba, tuha)
      sova: () => { const z = [[-17, 6, 'var(--coral)'], [0, 8, 'var(--sun)'], [17, 6, 'var(--teal)']], h = (a, b, k) => `M${a - 8 * k} ${b}l${3.600 * k} ${-3.400 * k}h${8.800 * k}l${3.600 * k} ${3.400 * k}l${-3.600 * k} ${3.400 * k}h${-8.800 * k}z`; return plac(27) + P(z.map(([a, b]) => h(a, b + 1.500, 1)).join(''), 'var(--dv-drevo-d)') + z.map(([a, b, f]) => P(h(a, b, 1), f)).join('') + P(z.map(([a, b]) => h(a, b, .7)).join(''), 'var(--dv-kamen-p)') + P(z.map(([a, b]) => el(a, b, 1.900, 1)).join(''), 'var(--dv-zem2)'); },
      // hviezdičky: okrúhla dlažba s mozaikou hviezdy
      hviezdy: () => plac(26) + P('M-20 1.500Q-21 11 0 11.500 21 11 20 1.500z', KD) + P('M-20 1.500Q-20 10 0 10.300 20 10 20 1.500z', K) + P('M0 2L2.600 4.700H9.600L4.200 6.300 6.200 9 0 7.400-6.200 9-4.200 6.300-9.600 4.700H-2.600z', 'var(--sun)') + C('M-19 4.500h4M-15 8.700l3-1.200M19 4.500h-4M15 8.700l-3-1.200M-7.500 10.200l.5-1M7.500 10.200l-.5-1', KD, 1),
      // fontána: okruhliaky vo vlnke okolo vody
      bubliny: () => { const z = Array.from({ length: 11 }, (_, i) => { const a = (i + .2) / 10.400 * Math.PI; return [+(Math.cos(a) * 30).toFixed(1), +(1.500 + Math.sin(a) * 8).toFixed(1), 4.300, 2.200]; }); return P('M-32 0Q-32 12 0 12.500 32 12 32 0z', 'var(--ds-voda)', ' opacity=".45"') + kamene(z.filter((_, i) => i % 2), 'var(--ds-voda-l)', 'var(--ds-voda-d)') + kamene(z.filter((_, i) => !(i % 2)), KL, KD); },
      // pozorovateľňa: drevené dosky položené v tráve
      skryte: () => [[1.500, 13], [5.200, 14.200], [9.200, 15.400]].map(([b, w], i) => { const u = [-.6, .8, -.4][i]; return P(`M${u - w} ${b}H${u + w}V${b + 3.600}H${u - w}z`, 'var(--dv-drevo-d)') + P(`M${u - w} ${b}H${u + w}V${b + 2.500}H${u - w}z`, 'var(--dv-drevo)'); }).join('') + C('M-9 2.800h7M3 6.600h8M-10 10.500h6', 'var(--dv-drevo-d)', .8, ' opacity=".6"') + C('M-11.500 2.700h.1M11.500 2.700h.1M-11.500 6.500h.1M13 6.500h.1M-14 10.500h.1M13 10.500h.1', 'var(--dv-kamen-d)', 1.4),
    };
    const VK = { sova: 1.250, krtko: 1.200, skryte: 1.400, hviezdy: 1.300, ine: 1.100, tien: 1.100 }[id] || 1; // čo na telefóne zanikalo, je väčšie
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * VK).toFixed(2)})">${(V[id] || V.ine)()}</g>`;
  },
  // zamknutá zem: skopaný záhonik s výhonkom a tabuľka zo dvoch dosiek, na ktorej je namaľovaný stromček
  tabulka(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2 / s).toFixed(2)}">${dsTienFarba(dsTienTvar(3, 1, 1, 27))}<path d="M-28 1Q-24-6-11-6 2-10 14-6 27-6 30 1 16 7 0 6-18 7-28 1z" fill="var(--dv-zem2)" stroke="none"/><path d="M-20 0q5-3 10-2M6 3q6-2 12-1M-6 3.500h5M20-2.500h4" fill="none" stroke="var(--dv-drevo)" stroke-width="2"/>
      <path d="M-9 0l.8-32h5L-2.500 0z" fill="var(--dv-drevo-d)"/><path d="M-27-54.500L15.500-57l1.500 13.500-43 2z" fill="var(--dv-drevo)"/><path d="M-26-41.500l42.500-1.500 1 12.500L-25-28.500z" fill="var(--dv-drevo)"/><path d="M-23-45h11M4-47h9M-22-32h9M3-33.500h10" fill="none" stroke="var(--dv-drevo-d)" stroke-width="1.500"/>
      <path d="M-6.500-32.500h3.500l-.4-7h-2.700z" fill="var(--dv-krem)" stroke="none"/><path d="M-5-52.500c4 0 6.500 2.500 6 5.500 2.500 1.500 2 6.500-2 6.500h-8c-4 0-4.500-5-2-6.500C-11.500-50-9-52.500-5-52.500z" fill="var(--dv-lis)" stroke="var(--dv-krem)" stroke-width="1.500"/>
      <path d="M19-3Q18-9 20-14" fill="none" stroke="var(--dv-lis-d)" stroke-width="2.200"/><path d="M20-13Q12-13 11-20q8-.5 9 7zM20-13q0-8 8-9 1 8-8 9z" fill="var(--dv-lis)" stroke-width="1.500"/><path d="${dsTrs(-26, 4, .9)}${dsTrs(28, 4, .8)}${dsTrs(-1, 7, .6)}" fill="var(--ds-trava)" stroke="none"/></g>`;
  },
  // 5.14: krajina s chodníkmi (hľadanie ciest po mriežke, asi štvrtina práce pri vstupe) sa mení len pri zmene vecí, hier alebo radov; inak sa použije hotový text
  krajinaKluc() {
    let kl = null;
    try { const D = typeof Dedinka !== 'undefined' ? Dedinka : null, d = D && D.ziskaj(); kl = JSON.stringify([d && d.miesta, D ? D.rady() : 2, this.miestaHier().map(m => [m.h.id, m.stav, m.x, m.y, m.s]), D && D.cakajuTruhly ? D.cakajuTruhly().length > 0 : 0]); } catch (e) { kl = null; }
    return kl;
  },
  krajinaTrv() {
    const kl = this.krajinaKluc(); if (kl && this._krKl === kl && this._krHtml) return this._krHtml;
    const h = this.krajina(this.chodniky()); this._krKl = kl; this._krHtml = h; return h;
  },
  // 5.17: krajina sa vopred pripraví, keď sa dieťa na Domove chvíľu ničoho nedotklo (v dvoch krokoch); prvý vstup do dedinky je potom kratší asi o štvrtinu
  zohrej() {
    const volno = () => st.faza === 'appka' && st.view === 'domov' && !st.flow && !st.hra && !document.hidden && !DzSova.leti && Date.now() - this._dotyk > 1800, ric = f => typeof requestIdleCallback === 'function' ? requestIdleCallback(f, { timeout: 3000 }) : setTimeout(f, 200);
    const kl = volno() && Dedinka.d ? this.krajinaKluc() : null; if (!kl || kl === this._krKl) return;
    ric(() => { if (!volno() || this.krajinaKluc() !== kl) return; const ch = this.chodniky(); ric(() => { if (!volno() || this.krajinaKluc() !== kl) return; this._krHtml = this.krajina(ch); this._krKl = kl; }); });
  },
  _dotyk: 0,
  // 5.16: pri vstupe sa tráva, kvietky a záhony (asi štvrtina kresby) dokreslia až v ďalšom snímku, aby dedinka naskočila skôr
  bezOzdob(h) { this._ozd = null; if (!Render.nova || typeof requestAnimationFrame !== 'function') return h.replace(/<!--\/?o-->/g, ''); const o = []; const s = h.replace(/<!--o-->([\s\S]*?)<!--\/o-->/g, (c, x) => { o.push(x); return ''; }); this._ozd = o; return s; },
  ozdoby() {
    const o = this._ozd; this._ozd = null; if (!o) return; const kr = document.getElementById('ds-kraj');
    requestAnimationFrame(() => setTimeout(() => { if (!kr || !kr.isConnected) return; ['.ds-tex', '.ds-kyt'].forEach((c, i) => { const g = kr.querySelector(c); if (g && !g.firstElementChild) g.innerHTML = o[i] || ''; }); }, 30));
  },
  html() {
    return `<section class="ds${DedStav.zap ? ' dst-zap' : ''}" aria-label="Moja dedinka">${this.nebo()}
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 ${DS_Y0} ${DS_W} ${DS_H - DS_Y0}" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Dedinka"><g stroke-linejoin="round" stroke-linecap="round">
        <g id="ds-kraj">${this.bezOzdob(this.krajinaTrv())}</g><g id="ds-veci" stroke="var(--ink)" stroke-width="2.2">${this.veci(true)}</g></g></svg>${DedStav.zap ? '' : '<div class="ds-zivot" id="ds-zivot" aria-hidden="true"></div>'}</div>
      ${DedStav.zap ? DedStav.hore('Stavanie') + DedStav.suflik() : `<h1 class="ds-vh">Moja dedinka</h1><div class="ds-hore ds-panel">${this.roh()}<div class="ds-prava">${DedCesta.vstup()}${DedStav.tlacidlo()}</div></div>`}
    </section>`;
  },
  // 5.4: dedinka cez celú obrazovku. Na očiach ostanú len hviezdy, menu, Cesta mesiaca a Stavať; horná lišta appky (avatar, zvuk, týždeň)
  // a Všetky hry sú schované v menu (nič nezmizlo). Položky menu volajú tie isté tlačidlá ako predtým (data-go, data-deti, #snd, data-tyz-strom).
  menu: false,
  roh(izba) {
    const hv = typeof hviezdyNaMinanie === 'function' ? hviezdyNaMinanie() : st.body;
    return `<div class="ds-roh">${izba ? '' : `<button class="btn kruh ds-menu-tl" data-ded-menu aria-label="Menu" aria-haspopup="menu" aria-expanded="${this.menu}">${ikn('menu')}</button>`}
      <span class="ds-hv-st" role="status" aria-label="Hviezdy: ${hv}">${ikn('hviezda')}<b>${hv}</b>${izba ? '' : '<span class="dz-miesto dz-m-ded" data-miesto="dedinka" data-vyraz="radost"></span>'}</span>${this.menu && !izba ? this.menuHtml() : ''}</div>`;
  },
  menuHtml() {
    const tyz = document.getElementById && document.getElementById('tyz-strom'), zv = typeof Zvuk === 'undefined' || Zvuk.on !== false;
    const pol = [['hry', 'Všetky hry', 'data-go="hry"'], ['zvuk', zv ? 'Zvuky: zapnuté' : 'Zvuky: vypnuté', 'data-ded-zvuk aria-pressed="' + zv + '"'],
      ['kalendar', 'Môj strom', 'data-ded-tyzden'], ['priatelia', 'Zmeniť dieťa', 'data-deti']].filter(Boolean);
    return `<div class="ds-menu" role="menu" aria-label="Menu dedinky">${pol.map(([i, n, a]) => `<button class="ds-mp${i === 'zvuk' && !zv ? ' vyp' : ''}" role="menuitem" ${a}><span class="ds-mi">${ikn(i)}</span>${n}</button>`).join('')}</div>`;
  },
  menuPrepni(on) {
    this.menu = on; const r = document.querySelector('.ds-roh'); if (!r) return;
    const izba = st.view === 'izba', n = document.createElement('div'); n.innerHTML = this.roh(izba); r.replaceWith(n.firstElementChild);
    if (on) { const p = document.querySelector('.ds-menu .ds-mp'); if (p && p.focus) p.focus({ preventScroll: true }); }
  },
  // po vykreslení: výška scény podľa obrazovky, posun do strán (na strom alebo späť na miesto), hviezdy po hre
  rozmer() {
    const sc = document.getElementById('ds-scena'); if (!sc || !sc.getBoundingClientRect) return null;
    const svg = sc.querySelector('svg'), nav = document.getElementById('nav'), top = sc.getBoundingClientRect().top + (scrollY || 0); // od vrchu stránky (aj keby bola posunutá)
    // pri stavaní (27-dedinka-stavanie.js) končí scéna nad šuflíkom (pod ňou pokračuje zem); šuflík na boku (na šírku) nechá scénu na celú výšku.
    // Spodná lišta sa ráta vždy, keď je vidieť (na šírku je scéna nízka a predtým zaliezla pod lištu); výška z innerHeight, nie z 100vh (lišta prehliadača).
    let suf = document.getElementById('dst-suflik'); const sr = suf && suf.getBoundingClientRect(); if (sr && sr.top < innerHeight * .35) suf = null; // bočný panel
    const nr = nav && !nav.hidden && nav.offsetHeight ? nav.getBoundingClientRect() : null;
    // 5.15: šuflík dole je taký vysoký, ako jeho obsah; scéna sa počíta podľa jeho stropu (max-height), aby sa pri výbere veci nepribližovala ani neodďaľovala
    const strop = suf ? parseFloat(getComputedStyle(suf).maxHeight) : NaN, dole = suf ? (strop > 0 ? innerHeight - strop : sr.top) + 18 : nr && nr.top > top + 40 ? nr.top : innerHeight, h = Math.max(150, Math.round(dole - top) + 2);
    const pod = Math.max(0, Math.round(innerHeight - dole)); // pod šuflíkom aj pod plávajúcou lištou (5.4) pokračuje zem, scéna ide až po spodok
    // mierka: podľa výšky, najviac 0,95 (na telefóne vidieť viac dedinky, hore pokračuje obloha); široký displej vyplní šírku. Izba má vlastný rozmer 800 × 480.
    const izba = st.view === 'izba', W = izba ? 800 : DS_W, vh = izba ? 480 : DS_H - DS_Y0, sx = sc.scrollLeft, sw = sc.scrollWidth;
    // v58: dedinka sa prispôsobí obrazovke: krajina (od obzoru y 205 po spodok 640 = 435 jednotiek) zaberie asi tri štvrtiny výšky, nad ňou je pevná obloha.
    // Telefón má strop (na šírku sa zmestí hlavný dom aj strom), tablet a počítač najviac 1,7 (veci ostanú rozumne veľké, zvyšok sa posúva prstom).
    let k = izba ? Math.min(h / vh, sc.clientWidth < 600 ? sc.clientWidth / 372 : innerHeight > innerWidth * 1.2 ? 1.25 : .95) : Math.min(h * .74 / 435, sc.clientWidth < 600 ? sc.clientWidth / 372 : innerHeight > innerWidth * 1.2 ? 2 : 1.7); // v59: tablet na výšku väčšia dedinka, menej prázdnej oblohy
    if (k * W < sc.clientWidth) k = sc.clientWidth / W; if (izba && suf) k = Math.min(h / vh, sc.clientWidth / 560); // pri zariaďovaní izby skoro celá izba naraz (miesta sú v strede)
    const rk = [h, pod, k, top, innerHeight, sc.clientWidth, sw, izba, !!suf].join(); if (sc._rk === rk && sc === this._sc && svg.style.width) return sc; // 5.17: po vstupe sa meria trikrát; keď sa nič nezmenilo, kresba sa znova nerozkladá
    sc.style.height = Math.min(h + pod, Math.round(innerHeight - top)) + 'px'; sc.style.paddingBottom = '0px'; svg.style.width = Math.round(k * W) + 'px';
    if (izba) { const hs = Math.min(h, Math.round(innerHeight)), vy = Math.min(1400, hs / k), ex = Math.max(0, vy - 480), dol = suf ? 0 : vy < 480 ? -Math.min(480 - vy, pod / k + 20) : ex * .42; /* nízka obrazovka: radšej celé okno ako podlaha pod lištou */ svg.style.height = hs + pod + 'px'; svg.setAttribute('viewBox', `0 ${(480 - vy + dol).toFixed(1)} 800 ${(vy + pod / k).toFixed(1)}`); } // 5.16: na vysokej obrazovke stena pokračuje nahor, nie prázdna plocha
    else { svg.style.height = Math.min(h, Math.round(k * vh)) + pod + 'px'; svg.setAttribute('viewBox', `0 ${DS_Y0} ${DS_W} ${(vh + pod / k).toFixed(1)}`); } // 5.16: zem aj cesta pokračujú pod šuflíkom a lištou, nie sú odseknuté
    const nebo = !izba && sc.parentNode && sc.parentNode.querySelector('.ds-nebo'); // pevná obloha siaha po obzor (kúsok pod kopce, aby nikde nebola škára)
    if (nebo) { const ns = nebo.firstElementChild, vy = Math.max(60, Math.round(h - 435 * k + 34)); nebo.style.top = sc.offsetTop + 'px'; nebo.style.height = vy + 'px';
      if (ns) { ns.style.width = Math.round(1000 * k) + 'px'; ns.style.height = Math.round(300 * k) + 'px'; ns.style.marginLeft = -Math.round(500 * k) + 'px'; } sc.style.background = `linear-gradient(transparent ${Math.max(0, h - 6)}px, var(--dv-zem) 0)`; }
    if (sw && sc.scrollWidth !== sw && sc === this._sc) sc.scrollLeft = (sx + (this._cw || sc.clientWidth) / 2) * sc.scrollWidth / sw - sc.clientWidth / 2; // pri zmene veľkosti (otočenie, stavanie) ostane v strede ten istý kus dedinky
    this._cw = sc.clientWidth; this._sc = sc; sc._rk = [h, pod, k, top, innerHeight, sc.clientWidth, sc.scrollWidth, izba, !!suf].join(); if (typeof DedZivot !== 'undefined') DedZivot.rozmer(); // živé vrstvy sedia na scéne v každej mierke
    return sc;
  },
  po() {
    DedStav.po();
    try {
      const kr = document.getElementById('ds-kraj'), ve = document.getElementById('ds-veci'); if (kr && ve) { kr._h = this._krHtml; ve._p = this._pole; this.ozdoby(); } // z čoho je nakreslená scéna (DedStav.prekresli)
      const sc = this.rozmer(); if (!sc) return;
      requestAnimationFrame(() => this.rozmer()); setTimeout(() => this.rozmer(), 400); // lišta dole sa ešte môže usádzať
      const n = this.navrat; this.navrat = null;
      const el = n && sc.querySelector(`[data-ded="hra:${n.id}"]`);
      if (el && el.getBoundingClientRect) { const r = el.getBoundingClientRect(), s = sc.getBoundingClientRect(); sc.scrollLeft += r.left + r.width / 2 - s.left - sc.clientWidth / 2; }
      else sc.scrollLeft = st.view === 'izba' ? (sc.scrollWidth - sc.clientWidth) / 2 : this.x != null ? this.x * sc.scrollWidth - sc.clientWidth / 2 : (sc.scrollWidth - sc.clientWidth) / 2 - sc.scrollWidth * 110 / DS_W; // prvý pohľad: hlavný dom a strom
      if (!sc._ds) { sc._ds = 1; sc.addEventListener('scroll', () => { if (st.view === 'dedinka' && sc.scrollWidth) this.x = (sc.scrollLeft + sc.clientWidth / 2) / sc.scrollWidth; }, { passive: true }); }
      if (typeof DedZivot !== 'undefined') DedZivot.po();
      if (el && n.zisk > 0) setTimeout(() => this.zisk(el, n.zisk), tiche ? 50 : 700);
    } catch (e) { /* test bez prehliadača */ }
  },
  // hviezdy za hru: jemne vyjdú nad miestom hry a zmiznú (žiadne okno)
  zisk(el, n) {
    const sc = document.getElementById('ds-scena'); if (!sc || !el.isConnected) return;
    const r = el.getBoundingClientRect(), s = sc.getBoundingClientRect(), z = document.createElement('div');
    z.className = 'ds-zisk cis'; z.setAttribute('role', 'status'); z.innerHTML = `+${n}${ikn('hviezda')}`;
    z.style.left = (r.left - s.left + sc.scrollLeft + r.width / 2) + 'px'; z.style.top = (r.top - s.top + Math.max(10, r.height * .25)) + 'px';
    sc.appendChild(z); Zvuk.play('coin'); setTimeout(() => z.remove(), 2600);
  },
  hraj(id, el) {
    const h = HRY.find(x => x.id === id); if (!h) return;
    if (bodyHry() < h.cena) { Hra.start(id); this.tras(el); return; } // Hra.start povie, koľko chýba (alebo že hra spí)
    // 5.19: hra s vlastnou reakciou (DED_REAKCIE) sa najprv pohne, potom sa zatiahnu obláčiky
    if (this._ide) return; const ide = () => { this._ide = 0; if (st.view !== 'dedinka' || st.hra || (DedStav && DedStav.zap)) return; Zvuk.play('whoosh'); Prechod.spusti(h.n, () => Hra.start(id)); };
    if (typeof DED_REAKCIE !== 'undefined' && DED_REAKCIE[id] && DedZivot.moze() && DedZivot.tuk(el, id)) this._ide = setTimeout(ide, 420); else ide();
  },
  zHry() {
    const h = st.hra; this.navrat = h ? { id: h.id, zisk: h.hotovo && h.hotovo.zisk || 0 } : null;
    Zvuk.play('whoosh'); Prechod.spusti('', () => { Hra.zrus(); Render.nova = true; render(); });
  },
  tras(el) { if (el && el.classList) { el.classList.remove('trasie'); void el.getBoundingClientRect(); el.classList.add('trasie'); } },
  klik(el) {
    if (DedStav.klik(el)) return; // stavanie (27-dedinka-stavanie.js)
    const d = el.dataset.ded;
    if (typeof DedCesta !== 'undefined' && DedCesta.klik(d)) return;
    if (d === 'strom') { Zvuk.play('pop'); Strom.ukaz(); return; }
    if (d === 'dom') { Zvuk.play('whoosh'); Prechod.spusti('', () => { st.view = 'izba'; Render.nova = true; render(); scrollTo(0, 0); }); return; }
    if (d === 'zem') { Zvuk.play('tap'); this.tras(el); toast('Keď strom múdrosti vyrastie, dedinka dostane ďalší kus zeme.'); return; }
    if (d.startsWith('hra:')) this.hraj(d.slice(4), el);
  },
};

/* Drevený smerovník Moja dedinka v krajine Domova (časť obrázka, ťuk otvorí dedinku) */
Domov.smerovnik = () => `<button class="dom-smer" data-go="dedinka" aria-label="Moja dedinka"><svg viewBox="0 0 120 70" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="36" cy="68" rx="16" ry="3" fill="var(--ink)" opacity=".18" stroke="none"/><path d="M26 68V30h7v38z" fill="var(--dv-drevo-d)"/>
  <path d="M4 10h96l14 13-14 13H4a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" fill="var(--dv-drevo)"/><path d="M8 15h88" stroke="var(--dv-biela)" stroke-width="2" opacity=".45"/>
  <text x="52" y="28.5" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="14.5" fill="var(--dv-biela)" stroke="none">Moja dedinka</text>
  <path d="M23 68l-2-6M28 68v-7M37 68l3-6" stroke="var(--dv-lis-d)" stroke-width="2"/></g></svg></button>`;

/* Izba v hlavnom dome (podkrovie). 5.17: stena už nie je prázdna plocha: tapeta s lístkami, drevené obloženie, závesy, okrúhle okno, vešiak, strop s trámami
   a lampou (vidno ich na vysokých obrazovkách, kde stena pokračuje nahor) a svetlo z okna na podlahe. Je to len pozadie: miesta s1 až s8 sú voľné a nič z toho sa nekupuje.
   Obrys (--ink) majú len okno, dvere a veci dieťaťa; stena, strop a podlaha sú tónové. Dvere vedú späť do dedinky. */
const DedIzba = {
  tapeta() { // jedna path: vetvičky s dvoma lístkami, každý druhý rad posunutý
    let d = ''; for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const x = i * 64 + (j % 2 ? 32 : 0) - 12, y = 214 - j * 46; d += `M${x} ${y}q1-6 0-13M${x} ${y - 4}q-7 0-8-7q7 0 8 7zM${x} ${y - 7}q7-1 8-8q-7 1-8 8z`; }
    return `<path d="${d}" fill="var(--iz-vzor)" stroke="var(--iz-vzor)" stroke-width="1.6"/>`;
  },
  html() {
    const zaves = z => `<g transform="translate(400 0) scale(${z} 1)"><path d="M-122 56H-66Q-70 104-100 146Q-108 172-106 214H-122Q-128 130-122 56z" fill="var(--coral)"/><path d="M-110 60Q-108 110-112 208M-96 60Q-94 100-107 146M-82 60Q-82 92-97 128" fill="none" stroke="var(--coral-d)" stroke-width="2" opacity=".6"/><path d="M-123 150Q-112 143-99 145L-100 152Q-112 151-122 158z" fill="var(--sun)" stroke-width="1.8"/></g>`;
    const okno = `<g transform="translate(300 70)"><rect x="-8" y="-8" width="216" height="154" rx="18" fill="var(--dv-drevo)" stroke-width="3"/><rect x="0" y="0" width="200" height="140" rx="12" fill="var(--dv-nebo)" stroke-width="2"/>
      <circle class="dv-den" cx="138" cy="40" r="15" fill="var(--sun)" stroke-width="2"/><path class="dv-noc" d="M144 24a16 16 0 1 0 8 28a13 13 0 0 1-8-28z" fill="#FFF3C4" stroke="#E9C46A" stroke-width="2"/>
      <g stroke="none"><path d="M1 100Q50 78 100 96T199 88V128a11 11 0 0 1-11 11H12a11 11 0 0 1-11-11z" fill="var(--dv-kopec2)"/><path d="M1 116Q60 100 110 114T199 108V128a11 11 0 0 1-11 11H12a11 11 0 0 1-11-11z" fill="var(--dv-kopec3)"/><path d="M118 139Q112 124 126 113L132 113Q124 126 136 139z" fill="var(--dv-cesta)"/></g>
      ${dedinkaVec('gulaty', { x: 62, y: 114, s: .5 })}${dedinkaVec('chalupka', { x: 144, y: 118, s: .4 })}
      <path d="M100 1v138M1 66h198" stroke-width="8"/><path d="M100 0v140M0 66h200" stroke="var(--dv-drevo)" stroke-width="4.5"/><path d="M12 30L34 9M12 46L48 11" stroke="#fff" stroke-width="3" opacity=".5"/>
      <rect x="-18" y="142" width="236" height="14" rx="6" fill="var(--dv-drevo)"/><path d="M-11 146h222" stroke="var(--dv-kamen-p)" stroke-width="2" opacity=".55"/></g>
      ${zaves(1)}${zaves(-1)}<path d="M268 54H532" stroke-width="8"/><path d="M268 54H532" stroke="var(--dv-drevo-d)" stroke-width="4"/><circle cx="266" cy="54" r="7" fill="var(--sun)"/><circle cx="534" cy="54" r="7" fill="var(--sun)"/>`;
    const okruhle = `<g transform="translate(92 142)"><circle r="42" fill="var(--dv-drevo)" stroke-width="2.6"/><circle r="33" fill="var(--dv-nebo)" stroke-width="2"/><path d="M-32 9Q-12-2 8 9T32 6A33 33 0 0 1-32 9z" fill="var(--dv-kopec1)" stroke="none"/><path d="M0-33V33M-33 0H33" stroke-width="7"/><path d="M0-34V34M-34 0H34" stroke="var(--dv-drevo)" stroke-width="3.8"/></g>`;
    const vesiak = `<g transform="translate(738 150)"><rect x="-44" y="-7" width="88" height="14" rx="6" fill="var(--dv-drevo)" stroke="var(--iz-hrana)" stroke-width="2"/><g stroke="var(--iz-hrana)" stroke-width="1.8"><path d="M20 4C9 8 12 40 9 74L20 71 31 75C29 40 32 9 20 4z" fill="var(--teal)"/><path d="M10.5 56l20 1M10 64l20.5 1" stroke="var(--teal-l)" stroke-width="3.6"/><path d="M9 74v7M15 72.500v8M20 71v8M26 73v8M31 75v7" stroke="var(--teal)" stroke-width="2.6"/>
      <path d="M-40 17Q-22 24-4 17Q-6 12-12 11C-13-2-31-2-32 11Q-39 12-40 17z" fill="var(--sun)"/><path d="M-32 11Q-22 15-12 11V7Q-22 11-32 7z" fill="var(--coral)"/></g><circle cx="-22" cy="0" r="3.4" fill="var(--dv-drevo-d)" stroke="none"/><circle cx="20" cy="0" r="3.4" fill="var(--dv-drevo-d)" stroke="none"/></g>`;
    // strop: dosky, trámy a lampa; na šírku je mimo obrazovky
    const strop = `<path d="M-10-1500H810V-122H-10z" fill="var(--iz-strop)"/><path d="M-10-160H810M-10-206H810M-10-262H810M-10-330H810M-10-412H810M-10-510H810" fill="none" stroke="var(--iz-tram)" stroke-width="2.4" opacity=".6"/><path d="M92-120L60-1500H112L128-120zM382-120L374-1500H426L418-120zM672-120L688-1500H740L708-120z" fill="var(--iz-tram)"/><path d="M-10-134H810V-112H-10z" fill="var(--iz-tram)"/><path d="M-10-129H810" fill="none" stroke="var(--iz-podl)" stroke-width="2.4" opacity=".6"/>
      <path d="M400-112V-64" fill="none" stroke="var(--iz-hrana)" stroke-width="3"/><radialGradient id="iz-lampa"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient><ellipse class="dv-noc" cx="400" cy="-24" rx="190" ry="104" fill="url(#iz-lampa)"/><path d="M366-32C368-56 384-66 400-66S432-56 434-32Q400-22 366-32z" fill="var(--teal)" stroke="var(--iz-hrana)" stroke-width="2.2"/><path d="M377-38C380-50 388-57 396-59" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/><path d="M390-27.500a10 9 0 0 0 20 0z" fill="var(--dv-j-sun)" stroke="var(--iz-hrana)" stroke-width="2"/>`;
    const X = (i, y) => 400 + (i - 5) * 88 * (1 + (y - 330) * .0052), dosky = [0, 2, 4, 6, 8].map(i => `M${X(i, 330).toFixed(0)} 330H${X(i + 1, 330).toFixed(0)}L${X(i + 1, 1300).toFixed(0)} 1300H${X(i, 1300).toFixed(0)}z`).join(''),
      skary = Array.from({ length: 11 }, (_, i) => `M${X(i, 330).toFixed(0)} 330L${X(i, 1300).toFixed(0)} 1300`).join('') + [[1, 372], [2, 434], [3, 356], [4, 402], [5, 462], [6, 366], [7, 424], [8, 388], [0, 446], [3, 520], [6, 560], [4, 640], [5, 780]].map(([i, y]) => `M${X(i, y).toFixed(0)} ${y}H${X(i + 1, y).toFixed(0)}`).join('');
    const dvere = `<g transform="translate(640 330)"><path d="M-46 0V-168a46 46 0 0 1 92 0V0z" fill="var(--dv-drevo)"/><path d="M-37 0V-166a37 37 0 0 1 74 0V0z" fill="var(--violet)"/><path d="M-27-10V-74H-4V-10zM4-10V-74H27V-10z" fill="var(--violet-d)" stroke-width="1.8"/><path d="M-26-96V-164a26 26 0 0 1 52 0V-96z" fill="var(--dv-nebo)" stroke-width="2"/><path d="M-25-112Q-6-124 8-114T25-116V-97H-25z" fill="var(--dv-kopec3)" stroke="none"/><path d="M0-190V-96M-26-140H26" stroke="var(--violet-d)" stroke-width="4"/><circle cx="29" cy="-84" r="4.5" fill="var(--sun)" stroke-width="1.8"/></g>
      <g stroke="none"><path d="M588 336H692L704 356Q640 362 576 356z" fill="var(--teal-d)"/><path d="M592 338H688L697 352Q640 357 583 352z" fill="var(--teal)"/><path d="M610 341H670M604 347H676" fill="none" stroke="var(--teal-l)" stroke-width="2.2" stroke-dasharray="8 6"/></g>`;
    return `<section class="ds ds-izba${DedStav.zap ? ' dst-zap' : ''}" aria-label="Môj domček">
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 0 800 480" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Izba s oknom do dedinky"><g stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <g stroke="none"><path d="M-10-1500H810V350H-10z" fill="var(--iz-stena)"/>${this.tapeta()}${strop}
        <path d="M-10 236H810V332H-10z" fill="var(--iz-oblo)"/><path d="${Array.from({ length: 21 }, (_, i) => `M${i * 40 + 6} 248V318`).join('')}" fill="none" stroke="var(--iz-oblo-t)" stroke-width="2.2"/><path d="M-10 230H810V242H-10z" fill="var(--iz-lista)"/><path d="M-10 243.500H810" fill="none" stroke="var(--iz-oblo-t)" stroke-width="3"/>
        <path d="M-10 330H810V1300H-10z" fill="var(--iz-podl)"/><path d="${dosky}" fill="var(--iz-podl2)"/><path d="${skary}" fill="none" stroke="var(--iz-ciara)" stroke-width="1.8" opacity=".55"/><path d="M-10 332H810V340H-10z" fill="var(--iz-ciara)" opacity=".35"/><path d="M-10 316H810V332H-10z" fill="var(--iz-lista)"/>
        <path d="M322 342H396L386 474H254zM404 342H478L546 474H414z" fill="var(--iz-svetlo)" opacity=".3"/></g>
        ${okruhle}${okno}${vesiak}${DedStav.zap ? dvere : `<g class="ds-tuk ds-dvere" data-izba-spat role="button" tabindex="0" aria-label="Späť do dedinky">${dvere}</g>`}
        ${DedStav.izbaVeci()}
      </g></svg></div>
      ${DedStav.zap ? DedStav.hore('Môj domček') + DedStav.suflik() : `<h1 class="ds-vh">Môj domček</h1><div class="ds-hore"><button class="btn kruh dve" data-izba-spat aria-label="Späť do dedinky">${ikn('spat')}</button>${DedScena.roh(true)}</div>
      ${Object.keys((Dedinka.ziskaj() || {}).izba || {}).length ? '' : '<p class="ds-izba-tx">Toto je tvoja izba. Zariaď si ju!</p>'}${DedStav.tlacidlo()}`}
    </section>`;
  },
};

/* Presun s obláčikmi: obláčiky sa zľava a sprava zatiahnu, pod nimi sa vymení obrazovka a roztiahnu sa. Hýbu sa len transform a opacity.
   Pri obmedzení pohybu len rýchle prelínanie. */
const Prechod = {
  bezi: false,
  el() {
    const ob = (k, x, y, w, d) => `<i class="ob" style="--x:${x}%;--y:${y}%;--w:${w}vmax;--d:${d}s">${dedinkaKresby.svg(k, { popis: '' })}</i>`;
    const e = document.createElement('div'); e.className = 'ob-prechod'; e.setAttribute('aria-hidden', 'true');
    e.innerHTML = `<div class="ob-zavoj"></div>
      <div class="ob-str ob-l">${ob('oblak2', 18, 2, 46, 0)}${ob('oblak1', 40, 24, 54, .04)}${ob('oblak2', 8, 46, 50, .02)}${ob('oblak1', 36, 70, 56, .06)}${ob('oblak3', 14, 92, 44, .03)}</div>
      <div class="ob-str ob-p">${ob('oblak1', 62, 10, 52, .03)}${ob('oblak2', 82, 32, 48, 0)}${ob('oblak1', 60, 56, 56, .05)}${ob('oblak2', 84, 78, 46, .02)}${ob('oblak3', 64, 98, 42, .06)}</div>
      <b class="ob-n"></b>`;
    return e;
  },
  spusti(nazov, akcia) {
    if (this.bezi) return; this.bezi = true;
    let e; try { e = this.el(); const n = e.querySelector('.ob-n'); if (nazov) n.textContent = nazov; else n.remove(); /* 5.16: dedinka a izba bez nápisu */ if (tiche) e.classList.add('tiche'); document.body.appendChild(e); }
    catch (x) { this.bezi = false; akcia(); return; } // test bez prehliadača
    const [tz, tr] = tiche ? [160, 200] : [620, 700];
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('zatiahni')));
    setTimeout(() => {
      try { akcia(); } finally {
        setTimeout(() => { e.classList.add('roztiahni'); e.classList.remove('zatiahni'); setTimeout(() => { e.remove(); this.bezi = false; }, tr); }, tiche ? 260 : nazov ? 560 : 160); // názov ostane chvíľu na očiach
      }
    }, tz);
  },
};

document.addEventListener('click', e => {
  const c = e.target && e.target.closest ? e.target : null;
  if (c && c.closest('[data-ded-menu]')) { e.stopImmediatePropagation(); Zvuk.play('tap'); DedScena.menuPrepni(!DedScena.menu); return; }
  if (c && c.closest('[data-ded-zvuk]')) { e.stopImmediatePropagation(); Zvuk.toggle(); Hlas.stop(); paintHead(); DedScena.menuPrepni(true); return; }
  if (c && c.closest('[data-ded-tyzden]')) { e.stopImmediatePropagation(); DedScena.menuPrepni(false); Strom.ukaz(); return; } // 5.7: stromček v hlavičke je preč, okno stromu sa otvorí priamo
  if (DedScena.menu && !(c && c.closest('.ds-menu'))) { DedScena.menuPrepni(false); if (!(c && c.closest('button, [data-ded]'))) { e.stopImmediatePropagation(); return; } } // ťuk vedľa menu ho len zavrie
  else if (DedScena.menu) setTimeout(() => DedScena.menuPrepni(false)); // položka menu: urobí svoje (data-go, data-deti) a menu sa zavrie
  const t = c && c.closest('[data-ded], [data-izba-spat]'); if (!t || Prechod.bezi) return;
  if (t.hasAttribute('data-izba-spat')) { Zvuk.play('whoosh'); Prechod.spusti('', () => { st.view = 'dedinka'; Render.nova = true; render(); }); return; }
  e.stopImmediatePropagation(); DedScena.klik(t);
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && DedScena.menu) { DedScena.menuPrepni(false); const b = document.querySelector('[data-ded-menu]'); if (b) b.focus(); return; } if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches && e.target.matches('[data-ded]')) { e.preventDefault(); e.stopImmediatePropagation(); DedScena.klik(e.target); } }, true);
try { ['pointerdown', 'keydown', 'scroll'].forEach(t => document.addEventListener(t, () => { DedScena._dotyk = Date.now(); }, { passive: true, capture: true })); DedScena._dotyk = Date.now(); setInterval(() => { try { DedScena.zohrej(); } catch (e) { /* nabudúce */ } }, 2600); } catch (e) { /* test bez prehliadača */ }
try { window.addEventListener('resize', () => { if (st.view === 'dedinka' || st.view === 'izba') DedScena.rozmer(); }); } catch (e) { /* test bez prehliadača */ }

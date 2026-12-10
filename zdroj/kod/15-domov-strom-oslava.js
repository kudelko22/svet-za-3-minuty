/* Veľká oslava pri prvej téme alebo kvíze dňa (séria sa predĺži): vyrastie strom múdrosti, za každý deň série pribudne plod a priletí sovička */
const slovoPlody = n => n === 1 ? 'plod' : n >= 2 && n <= 4 ? 'plody' : 'plodov';
/* Strom múdrosti (verzia 2.8): rastie s dňami učenia v 6 stupňoch, plody na ňom sú dni série */
const STROM_STUPNE = [
  { od: 0, n: 'Semienko', m: 1, plody: 0 },
  { od: 1, n: 'Stromček', m: .66, plody: 3 },
  { od: 3, n: 'Mladý strom', m: .82, plody: 6 },
  { od: 7, n: 'Veľký strom', m: 1, plody: 12 },
  { od: 14, n: 'Kvitnúci strom', m: 1.04, plody: 14, kvety: true },
  { od: 30, n: 'Zlatý strom múdrosti', m: 1.08, plody: 16, kvety: true, zlaty: true },
];
const stromStupen = (pocet = st.dni.length) => STROM_STUPNE.reduce((a, x, i) => pocet >= x.od ? i : a, 0);
/* Vädnutie stromu (jemné): prvý vynechaný deň sa nič nedeje; po dvoch vynechaných dňoch strom pomaly vädne, hviezdičky na odomykanie hier ubúdajú
   (najviac o 40 %) a najdrahšie hry sa dočasne zamknú. Nič sa nestráca natrvalo: po prvej téme sa všetko hneď vráti. Rodič to môže vypnúť. */
// ak je profil rodiča, prepínač je v cloude (platí na všetkých zariadeniach); kým tam nie je, berie sa lokálny
const hnitieZapnute = (id = st.dietaId) => {
  const p = window.Cloud && window.Cloud.rodic && window.Cloud.rodic.profil, h = p && p.nastavenia && p.nastavenia.hnitie;
  if (h && id in h) return h[id] !== false;
  return S.get('hnitie-' + (id || 'x'), true) !== false;
};
const dniOdPoslednej = () => { if (!st.dni.length) return 0; const [y, m, d] = [...st.dni].sort().pop().split('-').map(Number), n = new Date(); return Math.max(0, Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(y, m - 1, d)) / 864e5)); };
const hnitieDni = () => hnitieZapnute() ? Math.max(0, dniOdPoslednej() - 2) : 0;
const hnStupen = () => { const n = hnitieDni(); return n >= 6 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0; };
const bodyUbudlo = () => { const n = hnitieDni(); return n ? Math.min(Math.floor(st.body * .4), n * Math.max(3, Math.ceil(st.body * .02))) : 0; };
const bodyHry = () => st.body - bodyUbudlo();
let hnPredDnes = 0; // v akom stave strom bol tesne pred dnešnou prvou témou (pre oslavu „Strom ožil“)
const HN_TEXT = [null,
  { n: 'Strom je trochu smädný', p: 'Listy žltnú. Preber tému a strom sa hneď zazelená!' },
  { n: 'Strom vädne', p: 'Pár hviezdičiek sa uspalo a najdrahšie hry spia. Jedna téma ich zobudí.' },
  { n: 'Strom je hnedý a unavený', p: 'Nič sa nestratilo! Jedna téma a strom ožije, hviezdičky sa vrátia a hry sa odomknú.' }];
const KORUNA = [[160, 112, 50, '#4CD07D'], [112, 128, 34, '#3DBB6A'], [208, 126, 36, '#3DBB6A'], [130, 84, 34, '#5FDB8A'], [190, 82, 34, '#5FDB8A'], [160, 62, 30, '#6BE39A']];
const KORUNA_VIAC = [[98, 106, 28, '#3DBB6A'], [222, 104, 28, '#3DBB6A'], [160, 36, 24, '#7BE8A6']];
const PLODY = [[150, 92], [186, 104], [124, 118], [168, 128], [204, 130], [140, 68], [194, 74], [112, 96], [158, 106], [218, 104], [132, 142], [182, 148], [100, 112], [222, 116], [160, 42], [146, 144]];
const KVETY = [[132, 64], [184, 58], [108, 120], [214, 118], [160, 86], [198, 136], [122, 146], [160, 30], [94, 98], [228, 96]];
const plod = (i, hn = 0) => `<circle r="10" fill="${hn >= 2 ? ['#8B5A2B', '#7A5530', '#6E4A28'][i % 3] : ['#FF5A5F', '#FFD23F', '#FF9F1C', '#FF6FA8', '#B36BFF'][i % 5]}" stroke-width="3"/><path d="M0 -10 C1 -14 4 -16 7 -16 C6 -12 3 -10 0 -10Z" fill="#2FBF71" stroke-width="2"/><path d="M-5.5 -2 A6 6 0 0 1 -2 -6" fill="none" stroke="#fff" stroke-width="2.4"/>`;
/* 5.9: strom z konárov a listov (vlastník, 9. 12.). Nie kruhy na sebe: z kmeňa vyrastú konáre, z nich tenšie konáriky a na nich veľké listy.
   Kostra je pre každý stupeň rovnaká (pevné semienko), listy pribúdajú s dňami učenia a sadajú si rovnomerne na konáre, plody (dni série) visia pod konármi.
   Súradnice: stred kmeňa x 120, zem y 228. Triedy os-* nesú pohyb: kmeň sa vytiahne, konár sa natiahne (os-kon), púčik (os-puk), list sa rozvinie (os-lf). */
// tóny korún sú premenné z 24-domov-strom.css, aby mal strom v Mesačnom režime nočné farby
const ST_TON = { z: ['var(--st-z0)', 'var(--st-z1)', 'var(--st-z2)'], 1: ['var(--st-10)', 'var(--st-11)', 'var(--st-12)'], 2: ['var(--st-20)', 'var(--st-21)', 'var(--st-22)'], 3: ['var(--st-30)', 'var(--st-31)', 'var(--st-32)'], zl: ['#FFE48C', 'var(--sun)', 'var(--sun-d)'] };
const ST_VELK = [1, .96, .93, 1, 1.05, 1.1];
const ST_VYSKA = [.3, .52, .7, .9, .95, 1]; // ako vysoko strom siaha (na plynulé vyrastenie z predošlého stupňa)
// listy podľa dní učenia: [na začiatku stupňa, pribudne za deň, najviac]
const ST_LISTY = [[0, 0, 0], [3, 2, 6], [9, 2, 16], [20, 1.6, 32], [34, .8, 46], [48, .5, 60]];
const stromListov = (i, pocet = st.dni.length) => i ? Math.min(ST_LISTY[i][2], Math.round(ST_LISTY[i][0] + Math.max(0, pocet - STROM_STUPNE[i].od) * ST_LISTY[i][1])) : 0;
// kostra stupňa: konáre [kde začína, uhol, dĺžka, hrúbka], potom sa každý rozvetví na dva tenšie (pevné semienko = strom vyzerá vždy rovnako)
const ST_KOSTRA_DEF = {
  1: { hl: 0, kon: [[120, 178, -146, 24, 4.2], [120, 168, -36, 26, 4.2], [120, 160, -94, 20, 4]], max: 0 },
  2: { hl: 1, kon: [[120, 146, -142, 40, 7.5], [120, 142, -92, 36, 7], [120, 146, -40, 40, 7.5]], max: 1 },
  3: { hl: 2, kon: [[118, 150, -144, 40, 9], [119, 146, -116, 46, 9.5], [120, 144, -89, 42, 9], [121, 146, -63, 46, 9.5], [122, 150, -36, 40, 9]], max: 2 },
};
const stRnd = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const stBod = (b, t) => { const u = 1 - t; return [u * u * b.x + 2 * u * t * b.cx + t * t * b.x1, u * u * b.y + 2 * u * t * b.cy + t * t * b.y1, Math.atan2(2 * u * (b.cy - b.y) + 2 * t * (b.y1 - b.cy), 2 * u * (b.cx - b.x) + 2 * t * (b.x1 - b.cx)) * 180 / Math.PI]; };
const ST_KOSTRA = {};
function stKostra(st0) {
  if (ST_KOSTRA[st0]) return ST_KOSTRA[st0];
  const D = ST_KOSTRA_DEF[Math.min(st0, 3)], r = stRnd(4242 + st0 * 977), kon = [], siroky = st0 === 5 ? 1.03 : 1;
  const pridaj = (x, y, a, len, w, h, z) => {
    const ar = a * Math.PI / 180, x1 = x + Math.cos(ar) * len * siroky, y1 = y + Math.sin(ar) * len, ohyb = (r() - .5) * .4 * len;
    const b = { x, y, x1, y1, cx: (x + x1) / 2 - Math.sin(ar) * ohyb, cy: (y + y1) / 2 + Math.cos(ar) * ohyb, w, h, z: z + r() * .08 };
    kon.push(b);
    if (h < D.max) for (const s of [-1, 1]) {
      let a2 = a + s * (20 + r() * 12) + (r() - .5) * 8; a2 += (-90 - a2) * .14; a2 = Math.max(-188, Math.min(8, a2));
      const t0 = h === 0 ? .78 + r() * .12 : 1, [px, py] = stBod(b, t0);
      pridaj(px, py, a2, len * (.66 + r() * .1), w * .62, h + 1, b.z + t0 * .32);
    }
  };
  D.kon.forEach(([x, y, a, len, w], k) => pridaj(x, y, a + (r() - .5) * 6, len * (.94 + r() * .12), w, 0, k * .05));
  // miesta na listy: na konárikoch najvyššej úrovne (tip a tri miesta pozdĺž), na hrubších konároch jedno-dve
  const miesta = kon.map((b, bi) => {
    const m = [], na = b.h === D.max ? [1, .78, .55, .34] : b.h === D.max - 1 ? [.8, .55, .3] : [];
    na.forEach((t, k) => { const [x, y, a] = stBod(b, t), tip = t === 1, s = k % 2 ? -1 : 1;
      m.push({ x, y, a: tip ? a + (r() - .5) * 24 : a + s * (42 + r() * 22), s: (tip ? 1.12 : .86) + r() * .26, z: b.z + t * .32 + r() * .1, b: bi }); });
    return m;
  });
  // poradie listov: vždy na konár, ktorý má zatiaľ najmenej (rovnomerne, nie v kruhu ani v špirále), pri rovnosti rozhodne semienko
  const listy = [], ma = miesta.map(() => 0), los = miesta.map(() => r()), spolu = miesta.reduce((a, m) => a + m.length, 0);
  for (let n = 0; n < spolu; n++) {
    let kde = -1, naj = 9;
    miesta.forEach((m, bi) => { if (ma[bi] < m.length) { const v = ma[bi] / m.length + los[bi] * .2 + (kon[bi].h < D.max ? .35 : 0); if (v < naj) { naj = v; kde = bi; } } });
    listy.push(miesta[kde][ma[kde]++]); los[kde] = r();
  }
  // plody visia pod konárikmi, striedavo vľavo a vpravo
  const pl = [];
  for (const [h, t] of [[D.max, .5], [D.max - 1, .55], [D.max, .85]]) kon.filter(b => b.h === h).forEach(b => { const [x, y] = stBod(b, t); if (!pl.some(p => Math.hypot(p.x - x, p.y - y) < 17)) pl.push({ x, y, l: x < 120, q: r() + (h === D.max && t === .5 ? 0 : 1) }); });
  const L = pl.filter(p => p.l).sort((a, b) => a.q - b.q), P = pl.filter(p => !p.l).sort((a, b) => a.q - b.q), plody = [];
  while (L.length || P.length) { if (P.length) plody.push(P.shift()); if (L.length) plody.push(L.shift()); }
  return (ST_KOSTRA[st0] = { kon, listy, plody, max: D.max, tipy: kon.filter(b => b.h === D.max) });
}
const stHviezda = (x, y, r, f) => `<path d="M${x} ${y - r}C${x} ${y - r * .3} ${x + r * .3} ${y} ${x + r} ${y}C${x + r * .3} ${y} ${x} ${y + r * .3} ${x} ${y + r}C${x} ${y + r * .3} ${x - r * .3} ${y} ${x - r} ${y}C${x - r * .3} ${y} ${x} ${y - r * .3} ${x} ${y - r}Z" fill="${f}" stroke-width="2.5"/>`;
// jeden list: stopka, svetlejšia horná polovica, obrys, stredná žilka a bočné žilky; novy = najprv púčik, potom sa list rozvinie
const stList = (T, f, novy) => `${novy ? `<circle class="os-ziara" cx="16" r="20" fill="#FFF4B8" stroke="none"/><circle class="os-puk" cx="6" cy="0" r="4" fill="${T[0]}" stroke-width="2"/>` : ''}<g class="os-lf${novy ? ' novy' : ''}"><path d="M0 0h6" fill="none" stroke-width="2.4"/>
  <path d="M5 0C9 -9 21 -11 29 0C21 10 9 9 5 0Z" fill="${T[f]}" stroke="none"/><path d="M5 0C9 -9 21 -11 29 0Z" fill="${T[0]}" stroke="none" opacity="${f ? .75 : .5}"/>
  <path d="M5 0C9 -9 21 -11 29 0C21 10 9 9 5 0Z" fill="none" stroke-width="2.3"/><path d="M8 .2Q17 -.6 26 0M13 -.2l3.4 -4M19 -.3l3 -3.4M13 .2l3.4 3.8M19 .3l3 3.3" fill="none" stroke="${T[2]}" stroke-width="1.4" opacity=".8"/></g>`;
// o: stupen, plody, kos, novy (index plodu, 'kos' alebo -1), listy (počet), novyList, z (veľkosť pred vyrastením), hn (vädnutie 0–3), sova, zem ('kopec' | 'tien' | false), t (časy)
function stromSvg(o) {
  const st0 = o.stupen, hn = o.hn || 0, zl = st0 === 5 && !hn, T = hn ? ST_TON[hn] : zl ? ST_TON.zl : ST_TON.z, m = ST_VELK[st0];
  const t = { kmen: .25, koruna: .6, vetva: .24, dl: .42, plody: 1.6, novy: 2, sova: 2.4, rast: 3, ...(o.t || {}) }, d = x => ` style="--d:${x.toFixed(2)}s"`;
  const zem = o.zem === undefined ? 'kopec' : o.zem;
  let s = '';
  if (st0 === 0) {
    s = `<circle cx="120" cy="150" r="34" fill="none" stroke="var(--leaf-d)" stroke-width="3" stroke-dasharray=".1 9" opacity=".55"/>
      <path d="M84 229C90 210 150 210 156 229Z" fill="#A66A3F"/><path d="M100 222h8M129 220h10M114 225h6" fill="none" stroke="#7E4A2A" stroke-width="2.5"/>
      <g class="os-klicok"><path d="M120 214V190" fill="none" stroke-width="8"/><path d="M120 214V190" fill="none" stroke="var(--leaf-d)" stroke-width="3"/>
      <g transform="translate(120 191) rotate(-150) scale(.62)">${stList(T, 1)}</g><g transform="translate(120 189) rotate(-28) scale(.56)">${stList(T, 0)}</g></g>`;
  } else {
    let k = '';
    if (st0 === 1) k = `<path d="M120 226C117 206 123 186 120 158" fill="none" stroke-width="11"/><path d="M120 226C117 206 123 186 120 158" fill="none" stroke="#A66A3F" stroke-width="5.5"/>`;
    else if (st0 === 2) k = `<path d="M105 228C113 216 114 190 113 138H127C126 190 127 216 135 228C128 225 112 225 105 228Z" fill="#A66A3F"/><path d="M123 150c0 40 1 62 8 74" fill="none" stroke="#7E4A2A" stroke-width="3" opacity=".7"/>`;
    else k = `<path d="M92 229C105 218 108 196 106 140H134C132 196 135 218 148 229C138 224 130 224 120 228C110 224 102 224 92 229Z" fill="#A66A3F"/>
      <path d="M127 146c0 44 1 62 12 78c-7-2-11-2-16 0z" fill="#8A5530" stroke="none"/><path d="M110 168q3 7 0 15M131 200q-2 6 1 11" fill="none" stroke="#7E4A2A" stroke-width="2.5"/>
      <ellipse cx="119" cy="190" rx="8" ry="10.5" fill="#4E2C1C" stroke-width="2.5"/><path d="M114 186q5-6 10 0" fill="none" stroke="#7E4A2A" stroke-width="2"/>`;
    if (st0 >= 2) { const w = st0 === 2 ? 9 : 16, y = st0 === 2 ? 176 : 162; k += `<g fill="var(--coral)" stroke-width="2.5"><path d="M${120 + w - 4} ${y + 9}l9 15l-10-4zM${120 + w - 8} ${y + 10}l-2 16l-7-9z"/><path d="M${120 - w} ${y}C${120 - w / 2} ${y + 5} ${120 + w / 2} ${y + 5} ${120 + w} ${y}L${120 + w + 1} ${y + 9}C${120 + w / 2} ${y + 14} ${120 - w / 2} ${y + 14} ${120 - w - 1} ${y + 9}Z"/><circle cx="${120 + w - 5}" cy="${y + 9}" r="4.5"/></g>`; }
    const K = stKostra(st0), kd = b => t.koruna + b.z * t.vetva * 3 + b.h * t.vetva;
    // konáre: najprv obrysy všetkých (spoje splynú), potom kôra a svetlá hrana; každý sa natiahne od miesta, kde rastie
    const cesta = b => `d="M${b.x.toFixed(1)} ${b.y.toFixed(1)}Q${b.cx.toFixed(1)} ${b.cy.toFixed(1)} ${b.x1.toFixed(1)} ${b.y1.toFixed(1)}" pathLength="1" stroke-dasharray="1 1"`;
    const nL0 = o.listy !== undefined ? o.listy : stromListov(st0, typeof st === 'object' && st.dni && stromStupen() === st0 ? st.dni.length : STROM_STUPNE[st0].od + 6);
    const nL = Math.max(1, Math.round(Math.min(nL0, K.listy.length) * [1, 1, .8, .6][hn]));
    const LZ = K.listy.slice(0, nL), novyL = o.novyList && !hn ? nL - 1 : -1, vzadu = i => i % 3 === 2 && i !== novyL && st0 >= 2;
    const list = (l, i) => {
      const dd = i === novyL ? t.novy : t.koruna + l.z * t.vetva * 3 + (K.max + 1) * t.vetva + t.dl * .5 + (i % 5) * .03;
      return `<g transform="translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.a.toFixed(0)}) scale(${(l.s * (vzadu(i) ? 1.12 : i === novyL ? 1.25 : 1)).toFixed(2)})"${d(dd)}><g class="os-tr${i % 4 ? '' : ' tr2'}">${stList(T, vzadu(i) ? 2 : i % 4 === 1 ? 0 : 1, i === novyL)}</g></g>`;
    };
    let kr = LZ.map((l, i) => vzadu(i) ? list(l, i) : '').join('');
    kr += K.kon.map(b => `<path class="os-kon" ${cesta(b)}${d(kd(b))} fill="none" stroke-width="${(b.w + 5).toFixed(1)}"/>`).join('');
    kr += K.kon.map(b => `<path class="os-kon" ${cesta(b)}${d(kd(b))} fill="none" stroke="#A66A3F" stroke-width="${b.w.toFixed(1)}"/>`).join('');
    kr += K.kon.filter(b => b.w > 5).map(b => `<path class="os-kon" ${cesta(b)}${d(kd(b) + .05)} fill="none" stroke="#C98B58" stroke-width="${(b.w * .28).toFixed(1)}" opacity=".7" transform="translate(-${(b.w * .18).toFixed(1)} -${(b.w * .12).toFixed(1)})"/>`).join('');
    // listy: počet podľa dní učenia (každý tretí je tmavší vzadu za konármi), pri silnom vädnutí časť opadne; nový list dňa vyrazí ako púčik a rozvinie sa
    kr += LZ.map((l, i) => vzadu(i) ? '' : list(l, i)).join('');
    const kEnd = t.koruna + (K.max + 1) * t.vetva + t.dl + .3, kv = st0 === 4 ? 7 : st0 === 5 ? 4 : 0;
    if (kv && hn < 2) kr += K.tipy.filter((b, i) => i % 2 === 0).slice(0, kv).map((b, i) => { let p = ''; for (let a = 0; a < 5; a++) { const u = a * 1.2566 - 1.57; p += `<circle cx="${(4.6 * Math.cos(u)).toFixed(1)}" cy="${(4.6 * Math.sin(u)).toFixed(1)}" r="3.6"/>`; }
      const [x, y] = stBod(b, .9);
      return `<g transform="translate(${x.toFixed(1)} ${(y - 4).toFixed(1)})"><g class="os-kvet"${d(kEnd + i * .06)} fill="${zl ? '#fff' : '#FFD9E0'}" stroke-width="1.8">${p}<circle r="2.8" fill="${zl ? 'var(--coral)' : 'var(--sun)'}"/></g></g>`; }).join('');
    const FC = zl ? ['var(--coral)', 'var(--violet)', 'var(--teal)'] : hn >= 2 ? ['#B4892B', '#A38F62', '#C29A57'] : ['var(--coral)', 'var(--sun)', 'var(--violet)'];
    const jeden = (i, f = FC[i % 3]) => `<circle cy="13" r="8.5" fill="${f}" stroke-width="2.5"/><path d="M0 4.5q1-5 6.5-5.5q0 5-6.5 5.5z" fill="${hn >= 2 ? '#96B03C' : 'var(--leaf-d)'}" stroke-width="2"/><path d="M-4.6 11.8a5 5 0 0 1 3.2-3.5" fill="none" stroke="#fff" stroke-width="2"/>`;
    const stopka = `<path d="M0 0v5" fill="none" stroke-width="2.4"/>`;
    // plod visí na stopke pod konárikom; nový plod nespadne z neba: stopka sa natiahne, vyrazí púčik a plod sa nafúkne
    kr += K.plody.slice(0, o.plody || 0).map(({ x, y }, i) => i === o.novy
      ? `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="os-kruh"${d(t.novy + .3)} cy="13" r="11" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray=".1 7"/><g class="os-hoj"${d(t.novy + 1.4)}><g class="os-stopka"${d(t.novy)}>${stopka}</g><g class="os-pnovy"${d(t.novy + .3)}>${jeden(i)}</g></g></g>`
      : `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="os-hoj"${d(t.plody + i * .07 + .6)}><g class="os-plod"${d(t.plody + i * .07)}>${stopka}${jeden(i)}</g></g></g>`).join('');
    if (zl) kr += [[34, 60, 9, '#fff', .2], [206, 54, 7, '#fff', .9], [176, 22, 6, '#FFE48C', 1.4], [58, 28, 5, '#FFE48C', .5]].map(([x, y, r, f, z]) => `<g transform="translate(${x} ${y})"><g class="os-iskra" style="--d:${z}s">${stHviezda(0, 0, r, f)}</g></g>`).join('');
    s = `<g class="os-kmen"${d(t.kmen)}>${k}</g><g class="os-koruna">${kr}</g>`;
  }
  let v = '';
  if (zem === 'kopec') v += `<path class="os-zem" d="M14 226C50 206 190 206 226 226C190 240 50 240 14 226Z" fill="${hn >= 2 ? '#BFD08A' : 'var(--sc-front, #5BC56B)'}" stroke-width="3"/>`;
  else if (zem === 'tien') v += `<ellipse cx="120" cy="229" rx="${st0 ? 46 : 34}" ry="6" fill="#2A2356" opacity=".16" stroke="none"/>`;
  v += `<g transform="translate(120 228) scale(${m}) translate(-120 -228)"><g class="os-rast${o.z ? ' vyrast' : ''}"${o.z ? ` style="--z:${o.z.toFixed(3)};--d:${t.rast}s"` : ''}>${s}</g></g>`;
  // tráva pri kmeni: strom vyrastá zo zeme, nie stojí na nej
  if (zem && st0) v += `<path class="os-trava" d="M${st0 >= 3 ? 86 : 98} 229q4-10 6 0q3-12 7 0M${st0 >= 3 ? 142 : 134} 229q3-11 6 0q4-9 7 0" fill="none" stroke="var(--leaf-d)" stroke-width="2.6"/>`;
  if (hn) v += [[46, 220, 20], [196, 224, -30], [70, 229, 60], [178, 230, -10], [34, 226, -50], [206, 218, 40]].slice(0, hn * 2).map(([x, y, a]) => `<path d="M0 0q6-8 15-2q-6 9-15 2z" transform="translate(${x} ${y}) rotate(${a})" fill="${T[1]}" stroke-width="2"/>`).join('');
  if (o.kos) { const FK = ['var(--coral)', 'var(--sun)', 'var(--violet)'];
    v += `<g transform="translate(196 214)"><g class="os-kos${o.novy === 'kos' ? ' novy' : ''}"${d(o.novy === 'kos' ? t.novy : t.plody)}><path d="M-12 -7C-12 -27 12 -27 12 -7" fill="none" stroke-width="3"/>${[[-7, -9, 0], [7, -9, 1], [0, -16, 2]].slice(0, Math.min(3, o.kos)).map(([x, y, i]) => `<circle cx="${x}" cy="${y}" r="7" fill="${FK[i]}" stroke-width="2.5"/>`).join('')}<path d="M-18 -7H18L13 13H-13Z" fill="#E2A93C" stroke-width="3"/><path d="M-15 0H15M-14 6H14" fill="none" stroke="#B07A1C" stroke-width="2.2"/><g transform="translate(24 -22) rotate(8)"><rect x="-15" y="-10" width="30" height="19" rx="7" fill="#fff" stroke-width="2.5"/><text x="0" y="4.5" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="12.5" fill="#2A2356" stroke="none">+${o.kos}</text></g></g></g>`; }
  if (o.sova) v += `<g class="os-sova"${d(t.sova)}>${mudra(hn >= 2 ? 'povzbudenie' : o.sovaVyraz || 'radost').replace('<svg ', '<svg x="-46" y="150" width="74" height="88" ')}</g>`;
  return `<svg class="os-strom${hn ? ' hn' + hn : ''}" viewBox="${o.sova ? '-48 -26 286 268' : '8 -26 224 268'}" aria-hidden="true"><g stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${v}</g></svg>`;
}
// padajúce listy (pri kvitnúcom strome lupene, pri zlatom zlaté)
const stromListy = (n, stupen, jednorazove) => Array.from({ length: n }, (_, i) => `<i class="os-list${jednorazove ? ' raz' : ''}" style="--x:${Math.round(Math.random() * 92 + 2)}%;--t:${(6 + Math.random() * 5).toFixed(1)}s;--d:${(jednorazove ? Math.random() * .3 : Math.random() * 7).toFixed(1)}s;--c:${(STROM_STUPNE[stupen].zlaty ? ['#FFD23F', '#FFE27A'] : STROM_STUPNE[stupen].kvety ? ['#FFB3D1', '#FF9EC7', '#5FDB8A'] : ['#5FDB8A', '#4CD07D', '#FFB347'])[i % 3]}"></i>`).join('');
// ťuknutie na strom: zatrasie sa a spadne pár listov; na sovu: zahúka
function tukniNaStrom(el, e) {
  const sv = e.target.closest('.os-strom'); if (!sv) return false;
  if (e.target.closest('.os-sova')) { Zvuk.play('hoot'); vibruj(20); return true; }
  const k = sv.querySelector('.os-koruna, .os-klicok');
  if (k) { k.classList.remove('tras'); void k.getBoundingClientRect(); k.classList.add('tras'); }
  Zvuk.play('krid'); vibruj(15);
  const box = el.querySelector('.os-listy');
  if (box) { box.insertAdjacentHTML('beforeend', stromListy(4, stromStupen(), true)); setTimeout(() => box.querySelectorAll('.raz').forEach(x => x.remove()), 4000); }
  return true;
}
/* 5.0: scéna stromu (obloha, kopce, cestička, strom, Múdra) pre okno stromu aj veľkú oslavu; pri vädnutí zbledne obloha a slnko zakryje oblak */
// o.domov = true: pozadím je tá istá krajina ako na Domove (okno stromu), bez cieľa cesty; cestička vedie k stromu
const stromScena = (strom, o = {}) => `<div class="so-scena${o.hn ? ' hn' : ''}${o.luce ? ' luce' : ''}${o.domov ? ' so-domov' : ''}">
  ${o.domov ? Domov.krajina(temaDna(), false, true) : `  <svg class="so-pozadie" viewBox="0 0 360 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect width="360" height="300" fill="var(--so-sky)"/>
    ${o.luce ? `<g class="so-luce">${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180, b = (i * 30 + 14) * Math.PI / 180; return `<path d="M180 190L${(180 + 520 * Math.cos(a)).toFixed(0)} ${(190 + 520 * Math.sin(a)).toFixed(0)}L${(180 + 520 * Math.cos(b)).toFixed(0)} ${(190 + 520 * Math.sin(b)).toFixed(0)}Z"/>`; }).join('')}</g>` : ''}
    <circle cx="312" cy="64" r="21" fill="var(--sc-sun)"/><circle class="len-noc" cx="302" cy="57" r="18" fill="var(--so-sky)"/>${o.hn ? '' : '<circle class="len-den" cx="312" cy="64" r="32" fill="none" stroke="var(--sc-sun)" stroke-width="5" stroke-dasharray=".1 12" stroke-linecap="round"/>'}
    <g fill="var(--sc-cloud)">${o.hn ? '<ellipse cx="312" cy="78" rx="36" ry="12"/><circle cx="298" cy="68" r="14"/><circle cx="320" cy="62" r="18"/>' : ''}<ellipse cx="44" cy="120" rx="24" ry="9"/><circle cx="38" cy="113" r="11"/><circle cx="54" cy="110" r="13"/></g>
    <path d="M0 214C50 188 110 192 160 206C210 188 300 186 360 202V300H0Z" fill="var(--so-far)"/>
    <path d="M0 240C70 214 150 222 210 236C270 248 320 230 360 224V300H0Z" fill="var(--so-mid)"/>
    <path d="M-10 304C30 272 110 282 150 262" fill="none" stroke="var(--sc-path)" stroke-width="20" stroke-linecap="round"/>
    <path d="M-10 304C30 272 110 282 150 262" fill="none" stroke="var(--sc-pathdot)" stroke-width="3.5" stroke-dasharray=".1 9" stroke-linecap="round"/>
    <path d="M-6 282C60 244 300 242 366 278V306H-6Z" fill="var(--so-front)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 284q3-9 6 0M306 272q3-9 6 0M322 276q3-8 6 0M250 262q3-8 6 0" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`}
  ${o.bublina ? `<p class="odkaz so-bub">${o.bublina}</p>` : ''}
  <div class="so-strom">${strom}</div>
</div>`;
// týždeň vo veľkej oslave (rovnaké krúžky ako na Domove)
const tyzdenStromu = (dnes, padne) => {
  const pon = new Date(); pon.setDate(pon.getDate() - (pon.getDay() + 6) % 7);
  return `<div class="dom-dni so-dni">${DNI.map((d, i) => { const x = new Date(pon); x.setDate(pon.getDate() + i); const k = key(x), je = k === dnes, h = st.dni.includes(k), bud = k > dnes;
    const tr = je && padne != null ? 'tu' : h ? 'hot' : je ? 'tu' : bud ? 'bud' : 'zme';
    return `<span class="dom-den ${tr}${je ? ' dnes' : ''}"><i>${je && padne != null ? `<span class="os-padne" style="--d:${padne}s">${ikn('hviezda')}</span>` : h ? ikn('check') : je ? ikn('hviezda') : ''}</i>${je ? 'Dnes' : d}</span>`; }).join('')}</div>`;
};
const spiaceHry = () => typeof HRY_VID === 'function' ? HRY_VID().filter(h => bodyHry() < h.cena && st.body >= h.cena).length : 0;
const nadpisPismena = t => [...t].map((ch, k) => `<span style="--k:${k}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
/* 4.6: plán čísla série v oslave: od (čo je vidno na začiatku), do (uložená hodnota), pokojne (séria po prerušení začína znova od 1: bez počítania a ohňostroja) */
const planSerie = (s, pocetDni) => {
  const pokojne = s <= 1 && pocetDni > 1;
  return { od: pokojne ? s : Math.max(0, s - 1), do: s, pokojne, zmena: !pokojne };
};
/* Oslavy sa neskladajú na seba: stredná oslava (pečiatka) počká, kým sa zavrie veľká oslava alebo okno stromu */
const Oslavy = {
  rad: [], cak: 0,
  obsadene: () => !!document.querySelector('.oslava, .os-stredna, .strom-okno'),
  pridaj(fn) { this.rad.push(fn); this.dalsia(); },
  dalsia() {
    if (!this.rad.length) return;
    if (this.obsadene()) { if (!this.cak) this.cak = setInterval(() => { if (!this.obsadene()) { clearInterval(this.cak); this.cak = 0; this.dalsia(); } }, 600); return; }
    this.rad.shift()();
  },
};
const Oslava = {
  kluc: () => 'oslava-' + (st.dietaId || 'x'),
  // 4.4: len záver dnešnej témy dňa (nie iná téma, kvíz, hra ani precvičovanie), raz za deň, pred misiou
  treba: f => !!f && !f.precvic && f.typ === 'tema' && !!f.id && f.id === temaDna().id && Object.values(f.odp || {}).some(o => o.ok) && S.get(Oslava.kluc(), '') !== key(new Date()),
  // volá sa po dokonci(): dnešný deň je už zapísaný. Veľká oslava: celá obrazovka v krajine stromu (séria, téma dňa, rast stromu, ožitie)
  ukaz(dalej) {
    const dnes = key(new Date()); S.set(this.kluc(), dnes);
    const s = Math.max(1, seria()), pocet = Math.max(1, st.dni.length), i = stromStupen(pocet), iPred = stromStupen(pocet - 1), S0 = STROM_STUPNE[i];
    const naStrome = Math.min(s, S0.plody), kos = Math.max(0, s - S0.plody), novy = kos ? 'kos' : naStrome - 1, vyrastol = i > iPred, casy = [];
    const ozil = hnPredDnes; hnPredDnes = 0;
    const plan = planSerie(s, pocet), rast = plan.zmena && !tiche, W = ozil && !tiche ? 2.6 : 0; // 4.6: W = ako dlho je strom vyschnutý, kým ho ožije vietor
    const urovne = i === 1 ? 1 : i === 2 ? 2 : 3, tPlody = .6 + urovne * .24 + .42 + (S0.kvety ? 1.1 : .9), tNovy = tPlody + Math.max(0, naStrome - 1) * .07 + .35;
    const tRast = tNovy + 1.7, tSova = (vyrastol ? tRast + .9 : tNovy + 1), tHviezda = tSova + .5, tTlacidlo = tHviezda + .5;
    const zPred = vyrastol ? ST_VYSKA[iPred] / ST_VYSKA[i] : 0, cerstvy = { stupen: i, plody: naStrome, kos, novy, listy: stromListov(i, pocet), novyList: true, z: zPred, sova: true, sovaVyraz: 'oslava', zem: false, t: { plody: tPlody, novy: tNovy, sova: tSova, rast: tRast } };
    const odz = (st.flow && st.flow.noveOdznaky) || [];
    const el = document.createElement('div');
    el.className = 'oslava os-velka' + (W ? ' ozil' : ''); el.style.setProperty('--w', W + 's'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', vyrastol ? 'Strom múdrosti vyrástol' : 'Séria rastie');
    const nadpis = ozil ? 'Strom ožil!' : vyrastol ? 'Strom vyrástol!' : s === 1 ? 'Prvý list' : 'Séria rastie!';
    const strom = W ? `<div class="os-dvojstrom">${stromSvg({ stupen: i, plody: Math.min(naStrome, 4), kos: 0, novy: -1, hn: ozil, sova: true, zem: false, t: { kmen: .1, koruna: .2, krok: .03, plody: .5, sova: .8 } }).replace('class="os-strom', 'class="vyschnuty os-strom')}</div>` : stromSvg(cerstvy);
    el.innerHTML = `<div class="os-listy">${stromListy(9, i)}</div><div class="os-obsah">
      ${stromScena(strom, { luce: true })}
      <section class="karta so-karta"><span class="zal">Stupeň ${i + 1} zo ${STROM_STUPNE.length}</span>
        <h2 class="os-nadpis">${nadpisPismena(nadpis)}</h2>
        <p class="os-veta">${ozil ? 'Strom je zasa zelený, hviezdičky sú späť a hry sú odomknuté. Vitaj späť! ' : ''}${vyrastol ? `Zo stromu je teraz <b>${S0.n.toLowerCase()}</b>. Unesie už ${S0.plody} ${slovoPlody(S0.plody)}.` : s === 1 ? 'Na strome múdrosti vyrástol prvý plod.' : `Strom múdrosti má už ${s} ${slovoPlody(s)}.`} Príď zajtra a pribudne ďalší!</p>
        ${vyrastol ? `<div class="os-pred-po" style="--d:${(tRast + .3 + W).toFixed(2)}s"><span>${stromSvg({ stupen: iPred, plody: Math.min(s - 1, STROM_STUPNE[iPred].plody), zem: 'tien' })}</span>${ikn('sipka')}<span>${stromSvg({ stupen: i, plody: naStrome, zem: 'tien' })}</span></div>` : ''}
        <div class="os-seria${rast ? ' hrdina' : ''}"><span class="os-ohen">${ikn('plamen')}</span>${rast ? `<b id="os-cislo" class="os-roll"><span class="stara">${plan.od}</span><span class="nova">${plan.do}</span></b>` : `<b id="os-cislo">${plan.do}</b>`}<span>${s === 1 ? 'Prvý deň série!' : dni(s) + ' po sebe'}</span></div>
        <p class="os-dni">${plan.pokojne ? 'Nevadí, začíname odznova. Dnes si urobil prvý krok.' : `Učíš sa už <b id="os-dni">${rast ? pocet - 1 : pocet}</b> ${dni(pocet)}`}</p>
        ${s < 7 ? seriaCesta(s, { trieda: 'sr-oslava', dnesNovy: true, d: tHviezda + W }) : tyzdenStromu(dnes, tHviezda + W)}
        ${odz.length ? `<p class="os-odznak">${peciatka(odz[0], 'ma')}<span>${odz.length === 1 ? 'Nový odznak' : 'Nové odznaky'}: <b>${odz.map(o => esc(o.n)).join(', ')}</b>. Pečiatka je v tvojom pase.</span></p>` : ''}
      </section>
      <button class="btn wide os-dalej" style="--d:${tTlacidlo + W}s" data-oslava-dalej>Pokračovať${ikn('sipka', 'za')}</button></div>`;
    document.body.appendChild(el);
    const o = (t, fn) => casy.push(setTimeout(fn, (t + W) * 1000));
    if (W) {
      const dv = el.querySelector('.os-dvojstrom'), suchy = dv.querySelector('.vyschnuty'), at = (s, fn) => casy.push(setTimeout(fn, s * 1000));
      const farby = ['#8BDD90', '#62CB72', '#B9D154', '#FFB347'];
      at(.5, () => { Zvuk.play('whoosh'); suchy.classList.add('fuka'); Haptika.hraj('tuk');
        dv.insertAdjacentHTML('beforeend', [0, 1, 2].map(n => `<i class="vs" style="top:${30 + n * 22}%;--d:${n * .22}s"></i>`).join('') + Array.from({ length: 16 }, (_, n) => `<i class="vl" style="--a:${Math.round(n * 22 + Math.random() * 20)}deg;--r:${Math.round(100 + Math.random() * 80)}px;--d:${(Math.random() * .6).toFixed(2)}s;--c:${farby[n % 4]}"><b></b></i>`).join('')); });
      at(.9, () => Zvuk.play('whoosh'));
      at(1.4, () => Zvuk.play('whoosh'));
      at(W - .15, () => {
        suchy.classList.add('ustup'); dv.querySelectorAll('.vl, .vs').forEach(x => x.remove());
        dv.insertAdjacentHTML('beforeend', stromSvg(cerstvy));
        setTimeout(() => suchy.remove(), 800);
        Zvuk.play('cink'); Haptika.hraj('hotovo');
        const [x, y] = stred(dv); FX.burst(x, y - 20, 24, ['star', 'dot'], 8);
      });
    }
    Zvuk.play('whoosh');
    o(.3, () => Zvuk.play('start'));
    for (let k = 0; k < urovne; k++) o(.6 + k * .24, () => Zvuk.play('krid')); // konáre sa naťahujú, lístie šuchoce
    for (let k = 0; k < Math.min(naStrome - 1, 8); k++) o(tPlody + k * .07, () => Zvuk.play('ton' + (k % 4)));
    o(tNovy, () => Zvuk.play('rast')); // 5.9: nový list a plod vyrastú (konárik, púčik, list sa rozvinie), nič nepadá z neba
    o(tNovy + 1.25, () => {
      Zvuk.play('cink'); vibruj(30);
      const p = el.querySelector('.os-pnovy, .os-kos.novy, .os-lf.novy'); if (p) { const [x, y] = stred(p); FX.burst(x, y, 18, ['star', 'dot'], 7); }
    });
    if (vyrastol && !plan.pokojne) o(tRast, () => { Zvuk.play('win'); vibruj([40, 30, 40]); FX.ohnostroj(2); });
    if (!plan.pokojne) o(tSova + .45, () => Zvuk.play('hoot'));
    if (rast) o(tHviezda, () => Zvuk.play('seria'));
    if (rast) o(tHviezda + .35, () => {
      Haptika.hraj('hotovo');
      const c = el.querySelector('#os-cislo'), r = el.querySelector('.os-seria'), d = el.querySelector('#os-dni');
      if (c) { c.classList.add('roll'); const [x, y] = stred(c); FX.burst(x, y, 24, ['star', 'dot', 'rect'], 9); }
      const ob = el.querySelector('.so-karta'); if (ob) { ob.classList.add('tras'); setTimeout(() => ob.classList.remove('tras'), 600); }
      if (r) r.classList.add('zap');
      if (d) { d.textContent = pocet; d.classList.add('bump'); }
      const sv = el.querySelector('.so-strom .os-strom:not(.vyschnuty)'); if (sv) sv.classList.add('zari');
      const sova = el.querySelector('.so-strom .os-sova'); if (sova) sova.classList.add('skace');
    });
    if (!plan.pokojne) o(tHviezda + .6, () => { if (!rast) Zvuk.play('win'); FX.ohnostroj(vyrastol ? 1 : 2); });
    el.addEventListener('click', e => { if (tukniNaStrom(el, e)) e.stopPropagation(); });
    const b = el.querySelector('[data-oslava-dalej]');
    if (b) b.addEventListener('click', e => {
      e.stopPropagation(); casy.forEach(clearTimeout); Zvuk.play('tap');
      el.classList.add('pryc'); setTimeout(() => el.remove(), 320); dalej();
    });
  },
};
/* 5.1: okno „Môj strom“ (variant A): zdola vysunutá karta s Múdrou a stromom, týždeň v kvapkách, rast v obrázkoch, jedno tlačidlo,
   okruh a Minulé dni malým riadkom dole. Otvára ho stromček v hlavičke aj strom v krajine Domova. */
const Strom = {
  // 7 kvapiek: hot = v ten deň sa učil, tu = dnes ešte nie, zme = zmeškaný (otvorí tému dňa len na precvičenie), bud = budúci alebo pred začiatkom
  tyzden() {
    const prvy = [...st.dni].sort()[0];
    return Tyzden.dni().map(x => {
      const stav = x.hotovo ? 'hot' : x.jeDnes ? 'tu' : x.jeBudúci || !prvy || x.datum < prvy ? 'bud' : 'zme', den = x.jeDnes ? 'Dnes' : x.den;
      const popis = `${x.den} ${+x.datum.slice(8)}. ${+x.datum.slice(5, 7)}., ` + { hot: 'strom polial', tu: 'dnes ešte nie', zme: 'bez učenia', bud: x.jeBudúci ? 'ešte len príde' : 'pred začiatkom' }[stav];
      return stav === 'bud' ? `<span class="ms-den" role="img" aria-label="${popis}">${kvapka(stav, den)}</span>`
        : `<button class="ms-den" data-tyz-den="${esc(x.datum)}" aria-label="${popis}. Otvoriť tému dňa${stav === 'zme' ? ', len na precvičenie' : ''}">${kvapka(stav, den)}</button>`;
    }).join('');
  },
  // 5.7: rast bez druhej rady stromov: názov stupňa, pásik z kvapiek do ďalšieho stupňa a veta, koľko kvapiek (dní učenia) chýba
  rast(i, pocet) {
    const S0 = STROM_STUPNE[i], dalsi = STROM_STUPNE[i + 1], ch = dalsi ? dalsi.od - pocet : 0;
    const co = ['vyklíči stromček', 'vyrastie mladý strom', 'vyrastie veľký strom', 'strom zakvitne', 'strom bude zlatý'][i];
    const spolu = dalsi ? dalsi.od - S0.od : 1, ma = dalsi ? pocet - S0.od : 1, kv = Math.min(spolu, 16);
    const pas = dalsi ? Array.from({ length: kv }, (_, k) => kvapka(Math.round((k + 1) * spolu / kv) <= ma ? 'hot' : 'bud')).join('') : '';
    return `<div class="ms-tabula"><div class="ms-rast" role="img" aria-label="Strom múdrosti: ${esc(S0.n)}, stupeň ${i + 1} zo ${STROM_STUPNE.length}">
        <div class="ms-rast-hl"><span class="ms-rast-n">${esc(S0.n)}</span><span class="ms-rast-st">${STROM_STUPNE.map((x, k) => `<i class="${k < i ? 'hot' : k === i ? 'tu' : ''}"></i>`).join('')}</span></div>
        ${dalsi ? `<div class="ms-rast-pas" style="--n:${kv}">${pas}</div>` : ''}
      </div>
      <p class="ms-veta">${dalsi ? `Ešte <b>${ch} ${slovoKvapky(ch)}</b> a ${co}.` : 'Tvoj strom je celý zlatý. Krajší nie je!'}</p></div><i class="ms-kolik" aria-hidden="true"></i>`;
  },
  html() {
    const pocet = st.dni.length, i = stromStupen(pocet), s = seria(), S0 = STROM_STUPNE[i], hn = hnStupen(), hot = TyzStrom.jeHotovo();
    const naStrome = Math.min(s, S0.plody), kos = Math.max(0, s - S0.plody), Ty = TY(), vyb = Ty.okruhy().find(o => o.id === Ty.vybrany()), zaj = Ty.odZajtra(), oz = zaj && Ty.okruhy().find(o => o.id === zaj);
    const bub = !pocet ? 'Tu vyrastie tvoj strom. Prvá téma ho zasadí!' : hn ? 'Strom je smädný. Jedna téma ho poleje!' : hot ? 'Dnes je strom poliaty. Príď zajtra!' : 'Polej strom: preber tému dňa!';
    // 5.9: pri otvorení strom vyrastie: kmeň, konáre, listy, nakoniec plody
    const strom = stromSvg({ stupen: i, plody: naStrome, kos, novy: -1, listy: stromListov(i, pocet), hn, zem: false, t: { kmen: .1, koruna: .45, vetva: .22, plody: i === 1 ? 1.5 : 2.3 } });
    return `<div class="ms-hl"><button class="btn kruh dve ms-spat" data-strom-zavri aria-label="Späť">${ikn('spat')}</button><h2 class="n1">Môj strom</h2><span class="ms-stupen">${i + 1}<small>/${STROM_STUPNE.length}</small></span></div>
      <div class="ms-sc${hn ? ' hn' : ''}">${stromScena(`<span class="ms-str" role="img" aria-label="${esc(hn ? HN_TEXT[hn].n : S0.n)}, ${naStrome} ${slovoPlody(naStrome)}">${strom}</span>`, { hn })}
        <div class="os-listy">${stromListy(3, i)}</div><p class="ms-bub">${bub}</p>
        <button class="ms-sova" aria-label="Sovička Múdra">${mudra(hn ? 'povzbudenie' : hot ? 'radost' : 'ahoj')}</button></div>
      ${hn ? `<p class="ms-veta">Nič sa nestratilo. Po téme strom hneď ožije${bodyUbudlo() ? ' a hviezdičky sa zobudia' : ''}.</p>` : ''}
      ${hot ? '<p class="ms-hotovo">Dnes je poliaty. Zajtra pribudne ďalšia kvapka.</p>' : `<button class="btn wide ms-tl" data-strom-tema>${ikn('kvapka')}Polej strom: téma dňa</button>`}
      <div class="ms-luka">
        <div class="ms-miesto ms-m-seria">${seriaCesta(s, { trieda: 'sr-okno', bezCesty: true })}</div>
        <div class="ms-miesto ms-m-tyz"><h3 class="ms-h">Tento týždeň</h3><div class="ms-listky"><div class="ms-tyz">${this.tyzden()}</div></div></div>
        <div class="ms-miesto ms-m-rast"><h3 class="ms-h">Strom rastie</h3>${this.rast(i, pocet)}</div>
      <div class="ms-okr"><span class="okruh-tl-ik">${okruhIk(vyb)}</span><span class="ms-okr-t">Témy tento týždeň: <b>${vyb ? esc(vyb.nazov) : 'Zmiešaný'}</b>${oz ? `<small>Od zajtra: ${esc(oz.nazov)}</small>` : ''}</span><button class="btn dve maly" data-okruh-otvor aria-haspopup="dialog">Zmeniť</button></div>
      <button class="ms-preh" data-tyz-prehlad aria-haspopup="dialog">${ikn('kalendar')}Minulé dni</button></div>`;
  },
  obnov() { const k = document.querySelector('.strom-okno .ms-karta'); if (k) k.innerHTML = this.html(); },
  ukaz() {
    if (document.querySelector('.oslava, .os-stredna, .strom-okno')) return;
    document.querySelectorAll('.okruh-okno').forEach(o => { o.classList.add('pryc'); setTimeout(() => o.remove(), 250); });
    const el = document.createElement('div');
    el.className = 'strom-okno'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Môj strom');
    el.innerHTML = `<div class="ms-karta">${this.html()}</div>`;
    const de = document.documentElement; if (de && de.classList) de.classList.add('ms-zamok'); // stránka pod oknom sa nehýbe, roluje len karta
    document.body.appendChild(el);
    Zvuk.play('okno'); Haptika.hraj('tuk');
    // Escape zavrie najprv okno navrchu (okruh, Minulé dni), až potom strom
    const kl = e => { if (e.key === 'Escape' && !document.querySelector('.okruh-okno')) zavri(); };
    const zavri = () => { document.removeEventListener('keydown', kl); if (de && de.classList) de.classList.remove('ms-zamok'); el.classList.add('pryc'); setTimeout(() => el.remove(), 320); };
    document.addEventListener('keydown', kl);
    el.addEventListener('click', e => { e.stopPropagation(); Strom.klik(e, el, zavri); });
    const x = el.querySelector('[data-strom-zavri]'); if (x && x.focus) x.focus({ preventScroll: true });
  },
  // ťuknutia v okne stromu; 5.2 ich používa aj strom za lístkom Domova (20b-dizajn.js)
  klik(e, el, zavri) {
    {
      if (e.target === el || e.target.closest('[data-strom-zavri]')) { Zvuk.play('zavri'); zavri(); return; }
      if (e.target.closest('[data-strom-tema]')) { zavri(); startTema(temaDna().id); return; }
      const den = e.target.closest('[data-tyz-den]'); if (den) { Zvuk.play('pop'); zavri(); Tyzden.otvor(den.dataset.tyzDen); return; }
      if (e.target.closest('[data-okruh-otvor]')) { Zvuk.play('tap'); Okruh.ukaz(); return; }
      if (e.target.closest('[data-tyz-prehlad]')) { Zvuk.play('tap'); TyzPrehlad.ukaz(); return; }
      if (e.target.closest('.ms-sova')) { Zvuk.play('hoot'); vibruj(20); const sv = e.target.closest('.ms-sova').querySelector('svg.mudra'); if (sv && typeof Mudra === 'object') Mudra.tukni(sv); return; }
      const kam = e.target.closest('.sr-k'); if (kam) { kam.classList.remove('tuk'); void kam.offsetWidth; kam.classList.add('tuk'); Zvuk.play('pop'); vibruj(10); return; }
      tukniNaStrom(el, e);
    }
  },
};
// strom nad lístkom Domova vedľa Múdrej (vlastník ho chce, 3. 12.): ťuknutím sa otvorí okno stromu
const StromKrajina = {
  html() {
    if (!st.dietaId) return '';
    const pocet = st.dni.length, i = stromStupen(pocet), s = seria(), S0 = STROM_STUPNE[i], hn = hnStupen(), naStrome = Math.min(s, S0.plody), kos = Math.max(0, s - S0.plody);
    const popis = `Strom múdrosti: ${S0.n.toLowerCase()}${hn ? ', ' + HN_TEXT[hn].n.toLowerCase() : ''}, ${naStrome} ${slovoPlody(naStrome)}. Otvoriť`;
    const hot = TyzStrom.jeHotovo(); // kvapka pri strome: plná = dnes poliaty (predtým v stromčeku v hlavičke)
    // 5.9: listy pribúdajú s každým dňom učenia; keď od poslednej návštevy Domova pribudol, rozvinie sa pred očami
    const listy = stromListov(i, pocet), kl = 'strom-videl-' + st.dietaId, videl = S.get(kl, null), rastie = !hn && videl !== null && videl !== i * 100 + listy && listy > 0;
    if (videl !== i * 100 + listy) S.set(kl, i * 100 + listy);
    if (rastie) setTimeout(() => { if (document.querySelector('.kr-strom.rastie')) Zvuk.play('rast'); }, 1050);
    return `<span class="kr-strom st${i}${hn ? ' schne' : ''}${rastie ? ' rastie' : ''}" data-strom role="button" tabindex="0" aria-label="${popis}${hot ? ' Dnes je poliaty.' : ' Dnes ešte nie je poliaty.'}">${stromSvg({ stupen: i, plody: naStrome, kos, novy: -1, listy, novyList: rastie, hn, zem: 'tien' })}<i class="kr-kv">${kvapka(hot ? 'hot' : 'tu')}</i></span>`;
  },
};

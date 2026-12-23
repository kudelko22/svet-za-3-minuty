/* 5.1 Moja dedinka: scéna (obloha, kopce, rady miest, strom múdrosti na námestí, hlavný dom, miesta hier), presuny s obláčikmi
   a izba v hlavnom dome. Kresby vecí: obrazky.js (dedinkaVec), dáta: 25-dedinka-data.js (Dedinka), štýly: 61-dedinka-scena.css.
   Súradnice scény: šírka DS_W, výška DS_H, stred DS_X. Každá vec stojí pätou na (x, y) a má mierku s (vzadu menšia). */
const DS_W = 1400, DS_H = 640, DS_X = 700, DS_Y0 = 84; // DS_Y0: horný kúsok oblohy sa neukazuje (slnko a mesiac sú celé pod ním)
// 5.1 (20. 11.): scéna je širšia, aby budovy mali vzduch; DS_ROZ = rozostup do strán, dsSx prepočíta pôvodné x (scéna 1100) na nové
const DS_ROZ = 1.27, dsSx = x => DS_X + (x - 550) * DS_ROZ;
// rady miest (1 vzadu, 5 vpredu): päta y, mierka, polovica stredného pásu (cesta, námestie, hry), krok medzi stĺpcami
const DS_RADY = { 1: [262, .6, 196, 50], 2: [330, .72, 236, 54], 3: [410, .85, 340, 62], 4: [492, .97, 360, 72], 5: [585, 1.1, 380, 78] }; // stredný pás (g) patrí hrám
// miesto r{rad}c{stĺpec}: stĺpce 1–4 vľavo od stredu (1 najďalej), 5–8 vpravo; široká vec (sirka 2) stojí medzi svojím a ďalším stĺpcom
// 5.1: doplnkové miesta r{rad}d{n} (n od 1 zľava): medzi radmi, pri jazierku vľavo vzadu a v predných rohoch; len úzke veci; mimo hier, domu, stromu, cesty a smerovníka
// rad: [päta, mierka, x…] alebo viac skupín za sebou; počty musia sedieť s DED_DOPLNKY (25-dedinka-data.js)
const DS_DOPLNKY = {
  2: [[296, .66, [48, 291, 342, 393, 999, 1050, 1101, 1152, 1203, 1254, 1305]]],
  3: [[370, .78, [48, 108, 168, 288, 1041, 1161, 1281, 1341]]],
  4: [[451, .91, [48, 117, 186, 324, 1042, 1164, 1302]]],
  5: [[539, 1.04, [48, 126, 204, 282, 1041, 1119, 1197]], [626, 1.14, [48, 135, 222, 1026, 1113, 1200, 1287]]],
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
const dsCx = y => DS_X + 26 * (y - 200) / 460 * Math.sin((660 - y) / 70);
const dsCw = y => 8 + 64 * Math.pow(Math.max(0, (y - 205) / 455), 1.1);
const dsMier = y => Math.max(.4, .6 + (y - 262) * .00155); // mierka krajiny v danej hĺbke
// mäkký tieň a kúsok trávy pod vecou (svetlo zľava zhora ako slnko, tieň trochu doprava); w = polovica šírky pri mierke 1
// 5.16 noc: teplé svetlo na tráve pod lampou a pred domčekom (okná svietia, preto má svietiť aj zem); len v noci, bez pohybu a bez filtrov
const DS_SVIETI = new Set(['lampa', 'lucerny', 'lampas', 'lampiony', 'majak']);
const dsSvetlo = (x, y, r) => `<ellipse class="dv-noc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * .3).toFixed(1)}" fill="url(#ds-svetlo)" stroke="none"/>`;
function dsZem(x, y, s, w) {
  const rx = w * s, t = (a, z) => `<path transform="translate(${(x + a * rx).toFixed(1)} ${(y + 1).toFixed(1)}) scale(${(s * z).toFixed(2)})" d="M-4 0q-1-5-4-7M0 0q0-6 1-10M4 0q1-4 4-6" fill="none" stroke="var(--dv-lis-d)" stroke-width="2"/>`;
  return `<g class="ds-pod"><ellipse cx="${(x + rx * .12).toFixed(1)}" cy="${(y + 1.5).toFixed(1)}" rx="${(rx * 1.08).toFixed(1)}" ry="${(rx * .2 + 2).toFixed(1)}" fill="var(--ds-tien)" opacity=".2" stroke="none"/>
    <ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rx * .8).toFixed(1)}" ry="${(rx * .13 + 1.5).toFixed(1)}" fill="var(--dv-lis-d)" opacity=".18" stroke="none"/>${t(-.95, 1)}${t(.9, .8)}${w > 34 ? t(-.4, .7) : ''}</g>`;
}
const DS_ZEM_SK = { domcek: 38, strom: 26, kvety: 20, plot: 26, zviera: 22, ozdoba: 24 };
// pevné miesta hier (posun od stredu, päta, mierka); hra dostane miesto podľa poradia ceny vo svojom vekovom zozname
// 5.1 (20. 11.): rozložené tak, aby sa budovy hier, hlavný dom, strom, truhlička a smerovník neprekrývali a nestáli na miestach dieťaťa (overené obdĺžnikmi)
const DS_HRY_MIESTA = [[-150, 436, .84], [-95, 526, .95], [190, 440, .86], [110, 540, .95], [-205, 350, .74], [205, 350, .74], // prvé (najlacnejšie) hry vpredu pri strome
  [-300, 464, .9], [250, 515, .93], [-300, 372, .77], [300, 410, .83], [-150, 292, .62], [150, 292, .62], [250, 600, 1.02],
  [-128, 238, .5], [128, 238, .5], [-250, 240, .52], [0, 214, .46]]; // 5.1: miesta pre nové hry (09b-hry-51.js)
const DS_DOM = [-230, 606, .98]; // hlavný dom vpredu vľavo od cesty, blízko stromu (na telefóne sú pri prvom pohľade oba)
const DS_STROM = [0, 404, .64]; // strom múdrosti na námestí v strede (mierka kresby stromSvg)
// polia na druhom kopci [x0, x1, y0, y1, farba, druh, bodky] a kvety lúky pri ceste [x pred dsSx, päta, mierka, kresba] (chodníky sa im vyhnú)
const DS_POLIA = [[40, 150, 270, 292, 1, 'b', 'var(--sun)'], [168, 300, 262, 281, 2, 'b', 'var(--violet)'], [318, 440, 273, 297, 4, 'r'], [456, 548, 263, 280, 3, 'r'],
  [856, 976, 266, 289, 5, 'b', 'var(--coral)'], [994, 1118, 275, 299, 1, 'b', 'var(--sun)'], [1134, 1258, 263, 282, 2, 'b', 'var(--violet)'], [1274, 1392, 271, 295, 3, 'r']];
const DS_LUKA = [[485, 470, .55, 'kvety'], [626, 532, .6, 'tulipany'], [672, 574, .7, 'ker'], [430, 560, .55, 'kvety']];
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
  hry() { return [...HRY_VID()].sort((a, b) => a.cena - b.cena); },
  // hry v dedinke: odomknuté (aj spiace pri vädnúcom strome) a najbližšia zamknutá ako stavenisko; ostatné ešte nie sú postavené
  miestaHier() {
    const vs = this.hry(), mam = bodyHry(); let dalsia = false;
    return vs.map((h, i) => {
      const [dx, y, s] = DS_HRY_MIESTA[i] || DS_HRY_MIESTA[DS_HRY_MIESTA.length - 1], ok = mam >= h.cena, spi = !ok && st.body >= h.cena;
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
  cenovka(x, y, cena) {
    return `<g class="ds-cena" transform="translate(${x} ${y})"><path d="M-1.5 0v-14" stroke-width="2.2"/><rect x="-24" y="-31" width="48" height="19" rx="6" fill="var(--dv-drevo)" stroke-width="2.2"/>
      <path d="M-14 -27.5l1.4 2.9 3.2.4-2.4 2.2.6 3.1-2.8-1.6-2.8 1.6.6-3.1-2.4-2.2 3.2-.4z" fill="var(--sun)" stroke-width="1.2"/>
      <text x="7" y="-17" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="12" fill="var(--dv-biela)" stroke="none">${cena}</text></g>`;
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
    const dvere = [], kamene = [];
    { const [dx, y, s] = DS_DOM; dvere.push({ x: DS_X + dx + dedDx('domov') * s, y, s }); }
    this.miestaHier().forEach(m => { if (m.stav !== 'stavba') dvere.push({ x: m.x + dedDx(m.h.id) * m.s, y: m.y, s: m.s, hra: 1 }); }); // v59: každá hra má pred vchodom plácok (krajina), hra bez dverí aj bránku (veci)
    const d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2;
    Object.entries((d && d.miesta) || {}).forEach(([kl, [typ, zrk]]) => {
      const vec = DED_VEC[typ], m = vec && dedMiesto(kl, vec.sirka); if (!m || m.rad > rady) return;
      if (vec.sk === 'domcek') dvere.push({ x: m.x + dedDx(dedKresba(typ) || typ, !!zrk) * m.s, y: m.y, s: m.s });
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
    const jx = Math.round(dsSx(140)); elipsa(jx, 318, 90, 30, Infinity);
    // veci po veľkých štvorcoch 64 × 32, aby sa pre bod skúšali len blízke (rýchlosť)
    const KX = 24, blok = [], doBloku = (zoz, okr) => { const B = Array.from({ length: KX * 24 }, () => []); zoz.forEach(r => { for (let y = Math.max(0, (r[2] - okr) >> 5); y <= Math.min(23, (r[3] + okr) >> 5); y++) for (let x = Math.max(0, (r[0] - okr) >> 6); x <= Math.min(KX - 1, (r[1] + okr) >> 6); x++) B[y * KX + x].push(r); }); return B; };
    blok.push(doBloku(pody, 17), doBloku(tela, 1));
    const vBloku = (B, x, y, m) => { const z = B[(y >> 5) * KX + (x >> 6)]; if (z) for (const r of z) if (x > r[0] - m && x < r[1] + m && y > r[2] - m && y < r[3] + m) return true; return false; };
    const zakaz = (x, y, m = 0) => ((x - jx) / (80 + m)) ** 2 + ((y - 318) / (25 + m)) ** 2 < 1 || vBloku(blok[0], x, y, m), za = p => vBloku(blok[1], p[0], p[1], 0);
    for (let j = 0; j < RW; j++) { cena[j * C] = cena[j * C + C - 1] = Infinity; if (Y0 + j * GY < 226) for (let i = 0; i < C; i++) if (Math.abs(i * GX - dsCx(226)) > 26) cena[j * C + i] = Infinity; /* za obzorom len pri konci cesty (hra na jej konci) */ }
    // ciele: hlavná cesta, predná polovica námestia; za korunou stromu cesta nie je cieľ (chodník by tam nebolo vidieť)
    for (let j = 0; j < RW; j++) { const y = Y0 + j * GY; if (y < 222) continue; const cx = dsCx(y), hw = dsCw(y) / 2 - 1.5;
      for (let i = bi(cx - hw); i <= bi(cx + hw); i++) { const k = j * C + i; ciel[k] = y > DS_STROM[1] - 6 || y < DS_STROM[1] - 178 ? 1 : 0; cena[k] = 1; } }
    plocha(DS_X - 118, DS_X + 118, DS_STROM[1] - 172, DS_STROM[1] - 8, 6);
    for (let j = bj(DS_STROM[1]); j <= bj(DS_STROM[1] + 21); j++) for (let i = bi(DS_X - 82); i <= bi(DS_X + 82); i++) { const x = i * GX, y = Y0 + j * GY; if (((x - DS_X) / 80) ** 2 + ((y - DS_STROM[1]) / 20) ** 2 < 1) ciel[j * C + i] = 1; }
    // hľadanie (Dijkstra s binárnou haldou), skončí pri prvom cieli
    const dist = new Float64Array(N), odkial = new Int32Array(N), H = [], HD = [];
    const vloz = (k, v) => { let i = H.length; H.push(k); HD.push(v); while (i) { const r = (i - 1) >> 1; if (HD[r] <= v) break; H[i] = H[r]; HD[i] = HD[r]; i = r; } H[i] = k; HD[i] = v; };
    const vyber = () => { const k = H[0], v = HD[0], lk = H.pop(), lv = HD.pop(); if (H.length) { let i = 0; for (;;) { let a = 2 * i + 1; if (a >= H.length) break; if (a + 1 < H.length && HD[a + 1] < HD[a]) a++; if (HD[a] >= lv) break; H[i] = H[a]; HD[i] = HD[a]; i = a; } H[i] = lk; HD[i] = lv; } return [k, v]; };
    const SUS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [-2, 1], [2, -1], [-2, -1]].map(([a, b]) => [a, b, Math.hypot(a * GX, b * GY * 1.5)]);
    const hladaj = (x, y) => {
      const z = bj(y) * C + bi(x); if (ciel[z]) return [z];
      dist.fill(Infinity); dist[z] = 0; odkial[z] = -1; H.length = HD.length = 0; vloz(z, 0);
      while (H.length) { const [k, v] = vyber(); if (v > dist[k]) continue; if (ciel[k]) { const out = []; for (let q = k; q >= 0; q = odkial[q]) out.push(q); return out.reverse(); }
        const i = k % C, j = (k - i) / C;
        for (const [a, b, l] of SUS) { const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= C || jj >= RW) continue; const kk = jj * C + ii, c = cena[kk]; if (c === Infinity) continue;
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
        const k = b[m], o = Array.from({ length: 11 }, (_, i) => { const t = i / 10, u = 1 - t, y = b[0][1] + h * s; return [u * u * z[0] + 2 * u * t * b[0][0] + t * t * k[0], u * u * z[1] + 2 * u * t * y + t * t * k[1]]; });
        if (o.some((p, i) => i > 3 && zakaz(p[0], p[1]))) continue; const c = o.concat(b.slice(m + 1)), q = ostrost([[z[0], z[1] - 4]].concat(c.slice(0, 24))); if (q < nu - .08) { nu = q; naj = c; } if (nu < .6) return naj; }
      return naj; };
    const hlavna = new Uint8Array(ciel); // hlavná cesta a námestie (bez chodníkov)
    const oznac = b => { for (let i = 0; i < b.length - 1; i++) { const [p, q] = [b[i], b[i + 1]], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3);
      for (let t = 0; t <= n; t++) { const x = p[0] + (q[0] - p[0]) * t / n, y = p[1] + (q[1] - p[1]) * t / n, ci = bi(x), cj = bj(y);
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = ci + di, jj = cj + dj; if (ii > 0 && jj >= 0 && ii < C - 1 && jj < RW) { const k = jj * C + ii; ciel[k] = 1; if (cena[k] !== Infinity) cena[k] = 1; } } } } };
    // poradie: najprv dvere najbližšie k ceste, kamienky nakoniec
    const kCeste = v => Math.abs(v.x - dsCx(v.y)) / Math.max(.4, v.s);
    const uzly = dvere.sort((a, b) => kCeste(a) - kCeste(b)).concat(kamene.sort((a, b) => kCeste(a) - kCeste(b))), out = [];
    uzly.forEach(v => {
      // 5.16: začiatok = prvé voľné políčko pod dverami (v zadnom rade padalo na zakázané políčko vlastnej päty a chodník ostal hranatý)
      let sy = v.kamen ? v.y : Math.min(DS_H + 6, v.y + Math.max(11, 13 * v.s)); for (let i = 0; i < 5 && !v.kamen && cena[bj(sy) * C + bi(v.x)] === Infinity && sy < DS_H; i++) sy += GY;
      const cesta = hladaj(v.x, sy); if (!cesta) return;
      let b = cesta.map(k => { const i = k % C; return [i * GX, Y0 + (k - i) / C * GY]; }); b[0] = [v.x, sy];
      const kon = cesta[cesta.length - 1]; if (!hlavna[kon]) { const z = pritiahni(b[b.length - 1], out); if (z) { if (b.length > 1) b.pop(); b.push(...z); } }
      if (!v.kamen && cesta.length < 4 && hlavna[kon]) { const y = v.y + 26; out.push({ b: [[v.x, v.y - 1], [v.x, v.y + 8], [(v.x + dsCx(y)) / 2, v.y + 17], [dsCx(y), y]], dvere: true }); return; } // dvere rovno pri hlavnej ceste (hra na jej konci): len krátky rovný kúsok
      // najprv s odstupom od vecí, potom doladiť: okolo rohu ostane oblúk, nie hrana. Keď je kdesi ostrý zlom, skúsia sa ďalšie odstupy a vyberie sa najhladší výsledok
      const sur = b; let nu = 9;
      const MOZ = [[7, 30, 6], [4, 12, 8], [12, 40, 10], [2, 60, 14], [0, 20, 0], [16, 20, 24], [7, 60, 40], [3, 6, 3], [9, 16, 16], [0, 4, 2], [5, 4, 20], [0, 120, 60]];
      for (let u = 0; u < MOZ.length * 2 && nu >= 1; u++) { const [m, n, k] = MOZ[u % MOZ.length]; makke = u < MOZ.length;
        let c = hlad(rovnaj(hlad(vlna(hlad(rovnaj(sur, 6), n, m)), 6, m / 2), 6), k); if (!v.kamen) c = [[v.x, v.y - 1]].concat(vychod([v.x, v.y + 3 * v.s], c, v.s));
        for (const d of [0, 3, 6]) { if (d) c = hlad(c.slice(), 3); const q = ostrost(c); if (q < nu - .02) { nu = q; b = c; } if (nu < 1) break; } }
      if (b.length > 1 || v.kamen) out.push({ b, dvere: !v.kamen }); oznac(b);
    });
    // maska pre kvety lúky: bunky chodníkov a ich okolie
    out.plac = dvere.filter(v => v.hra);
    out.maska = (x, y) => { const i = bi(x), j = bj(y); return y >= Y0 && ciel[j * C + i] === 1 && Math.abs(x - dsCx(y)) > dsCw(y) / 2 + 10; };
    this._chodniky = out;
    return out;
  },
  // 5.2 farby: polia na druhom kopci (za prvým radom domčekov): repka, levanduľa, maky, obilie, zelenina; mierne lichobežníky (bližší okraj širší),
  // riadky rastlín ako bodky alebo brázdy, svetlý horný okraj. Nie pri strome a ceste v strede, nie na jazierku.
  polia() {
    const f1 = v => v.toFixed(1), P = DS_POLIA;
    // okraje nie sú rovné: horný sa dvíha s kopcom, dolný sa jemne prehýba; pod niektorými poliami rad kríkov (medza), aby nevyzerali ako koberce
    const hore = (x0, x1, y0, t) => y0 - 3.5 * Math.sin(Math.PI * t), dole = (x0, x1, y1, t) => y1 + 2 * Math.sin(Math.PI * t);
    return `<g class="ds-polia" stroke-linecap="round" stroke-linejoin="round">${P.map(([x0, x1, y0, y1, c, typ, bod], k) => {
      const L = t => x0 - 4 * t, R = t => x1 + 4 * t, w = x1 - x0, xm = (x0 + x1) / 2;
      const d = `M${x0 + 6} ${y0 - .6}Q${f1(xm)} ${y0 - 7.5} ${x1 - 6} ${y0 - .6}Q${x1 + 1} ${y0} ${x1 + 2} ${y0 + 4}L${x1 + 4.5} ${y1 - 4}Q${x1 + 5} ${y1 + .4} ${x1} ${y1 + .4}Q${f1(xm)} ${y1 + 4.4} ${x0} ${y1 + .4}Q${x0 - 5} ${y1 + .4} ${x0 - 4.5} ${y1 - 4}L${x0 - 2} ${y0 + 4}Q${x0 - 1} ${y0} ${x0 + 6} ${y0 - .6}z`;
      let r = '';
      if (typ === 'b') { // riadky rastlín smerujú k divákovi (perspektíva), kvety ako bodky, každý riadok posunutý
        const n = Math.round(w / 10); for (let i = 1; i < n; i++) { const t = i / n, a = x0 + w * t, b = x0 - 3.5 + (w + 7) * t, ya = hore(x0, x1, y0, t) + 3.5, yb = dole(x0, x1, y1, t) - 2.5;
          r += `<path d="M${f1(a)} ${f1(ya)}L${f1(b)} ${f1(yb)}" fill="none" stroke="var(--ds-pole-d)" stroke-width="3.4" opacity=".09"/><path d="M${f1(a)} ${f1(ya)}L${f1(b)} ${f1(yb)}" fill="none" stroke="${bod}" stroke-width="${i % 2 ? 2.6 : 2.2}" stroke-dasharray=".1 ${i % 3 ? 3.4 : 4.2}" stroke-dashoffset="${f1((i * 1.7) % 3.4)}"/>`; } }
      else { let p = ''; for (let j = 1; j < 5; j++) { const v = j / 5, y = y0 + (y1 - y0) * v; p += `M${f1(L(v) + 1)} ${f1(y - 3.5 * (1 - v) * .4)}Q${f1(xm)} ${f1(y - 6 * (1 - v) + 2 * v)} ${f1(R(v) - 1)} ${f1(y - 3.5 * (1 - v) * .4)}`; }
        r = `<path d="${p}" fill="none" stroke="var(--ds-pole-d)" stroke-width="1.3" opacity=".22"/>`; }
      const medza = k % 2 ? '' : Array.from({ length: Math.floor(w / 13) }, (_, i) => { const t = (i + .5) / Math.floor(w / 13), x = x0 - 3 + (w + 6) * t, y = dole(x0, x1, y1, t) + 1.5, rr = 4.2 + ((i * 7 + k) % 3) * .7;
        return `<circle cx="${f1(x)}" cy="${f1(y - rr * .6)}" r="${f1(rr)}" fill="var(${i % 3 ? '--ds-les' : '--dv-lis'})" stroke="var(--ds-les-d)" stroke-width="1.4"/>`; }).join('');
      return `<path d="${d}" fill="var(--ds-pole${c})" stroke="var(--dv-lis-d)" stroke-width="1.6" stroke-opacity=".5"/>${r}
        <path d="M${x0 + 8} ${y0 + 1.2}Q${f1(xm)} ${y0 - 5} ${x1 - 8} ${y0 + 1.2}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45"/>${medza}`; }).join('')}</g>`;
  },
  krajina(chodniky = []) {
    const W = DS_W, H = DS_H, X = DS_X, f1 = v => v.toFixed(1);
    let seme = 7; const rnd = () => (seme = (seme * 9301 + 49297) % 233280) / 233280; // pevná „náhoda“: krajina je vždy rovnaká
    // kopec: mäkké nepravidelné vlny (pevné „náhodné“ výšky podľa fz), každý rad iný; vráti obrys
    const kopecD = (y, amp, fz) => {
      const n = 7, kr = W / (n - 1); let d = `M-30 ${y}`, px = -30, py = y;
      for (let i = 0; i <= n; i++) {
        const x = i * kr + ((i * 37 + fz * 13) % 41) - 20, h = y - amp * (.3 + (((Math.sin(i * 12.9 + fz * 7.3) * 43758.5) % 1) + 1) % 1 * .7), c = (px + x) / 2;
        d += ` C${c.toFixed(0)} ${py.toFixed(0)} ${c.toFixed(0)} ${h.toFixed(0)} ${x.toFixed(0)} ${h.toFixed(0)}`; px = x; py = h;
      }
      return d + ` V${H + 420} H-30Z`; // 5.16: zem siaha aj pod šuflík a lištu (viewBox predlžuje rozmer())
    };
    // vrstva kopca: jemný tieň nad hrebeňom (kopec vzadu je pri ňom tmavší), plocha, svetlý lem pod hrebeňom
    const kopec = (y, amp, f, fz, obrys = '') => { const d = kopecD(y, amp, fz);
      return `<path d="${d}" transform="translate(0 -6)" fill="var(--ds-tien)" opacity=".08"/><path d="${d}" fill="${f}"${obrys}/><path d="${d}" transform="translate(0 6)" fill="none" stroke="var(--dv-lis-l)" stroke-width="3" opacity=".3"/>`; };
    // les na obzore: rad malých korún za druhým kopcom a pár stromov z kresieb
    const koruny = Array.from({ length: 66 }, (_, i) => { const x = i * 21.5 + (i * 17) % 11, y = 238 + (i * 13) % 9, r = 11 + (i * 7) % 7;
      return Math.abs(x - X) < 22 ? '' : i % 3 ? `<circle cx="${x}" cy="${y - r}" r="${r}" fill="var(--ds-les)" stroke="var(--ds-les-d)" stroke-width="1.6"/>` : `<path d="M${x} ${y - r * 2.6}l${r * .9} ${r * 2.2}h${-r * 1.8}z" fill="var(--ds-les)" stroke="var(--ds-les-d)" stroke-width="1.6"/>`; }).join('');
    const les = [[70, 214, .42, 'smrek'], [104, 220, .36, 'smrek'], [300, 206, .34, 'gulaty'], [790, 208, .36, 'gulaty'], [990, 212, .42, 'smrek'], [1030, 218, .34, 'smrek'], [640, 200, .3, 'breza']]
      .map(([x, y, s, k]) => dedinkaVec(k, { x: dsSx(x), y, s })).join('');
    // cesta: jeden súvislý pás od spodku cez námestie (strom stojí na nej) až za kopec; okraje, vyšliapaný stred, kamienky po krajoch
    const ys = []; for (let y = 222; y <= H + 420; y += y < H + 30 ? 6 : 30) ys.push(y); // 5.16: cesta pokračuje aj pod šuflíkom a lištou
    const okraj = (z, k, od = 0) => ys.filter(y => y >= od).map(y => `${f1(dsCx(y) + z * dsCw(y) * k)} ${y}`);
    const pas = (k, od) => `M${okraj(-1, k, od).join('L')}L${okraj(1, k, od).reverse().join('L')}Z`; // na kopci vzadu cesta plynulo zmizne v tráve (prechody ds-cv, ds-co)
    const ciara = (z, k) => `M${okraj(z, k, 252).join('L')}`;
    const kam = []; for (let y = 254; y < H + 10; y += 15 + rnd() * 16) { const s = dsMier(y), z = kam.length % 2 ? 1 : -1, x = dsCx(y) + z * (dsCw(y) * .5 + 3 * s);
      kam.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(4.5 * s + rnd() * 2 * s)}" ry="${f1(2.8 * s)}" fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="${f1(1.4 + s * .4)}"/>`); }
    const vnut = []; for (let y = 300; y < H; y += 34 + rnd() * 30) { const s = dsMier(y); vnut.push(`<ellipse cx="${f1(dsCx(y) + (rnd() - .5) * dsCw(y) * .6)}" cy="${f1(y)}" rx="${f1(2.6 * s)}" ry="${f1(1.6 * s)}" fill="var(--ds-cesta-d)" stroke="none"/>`); }
    // chodníčky (od dverí, medzi kamienkami): najprv ich obrys, potom hlavná cesta, potom ich výplň cez okraj cesty, takže sa napoja bez švu a bez tvrdého konca
    // v59: chodník je pás, ktorý sa smerom dopredu rozširuje (perspektíva), s okrúhlymi koncami; najprv obrysy všetkých, potom hlavná cesta, potom ich výplň,
    // takže sa medzi sebou aj s cestou spoja bez švu. Svetlý stred a pár kamienkov po krajoch ako pri ceste.
    // 5.15: chodník sa kreslí ťahmi so zaoblenými koncami a spojmi (nie obrysom pásu, ktorý sa v zákrutách preložil a robil hroty a zárezy). Šírka sa mení s hĺbkou
    // po stupňoch 1,5: chodník sa rozdelí na kúsky s rovnakou šírkou, ktoré sa prekrývajú v jednom bode, takže spoj nie je vidieť.
    const chW = (y, k = 1) => (12 * dsMier(y) + 3) * k;
    const kusy = (b, k) => { const o = [], q = y => Math.round(chW(y, k) / 1.5) * 1.5; let c = [b[0]], w = q(b[0][1]);
      for (let i = 1; i < b.length; i++) { const w2 = q(b[i][1]); if (w2 !== w && c.length > 1) { c.push(b[i]); o.push({ b: c, w }); c = [b[i]]; w = w2; } else { if (w2 !== w) w = w2; c.push(b[i]); } }
      if (c.length > 1) o.push({ b: c, w }); return o; };
    const stred = b => `M${b.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L')}`;
    const tah = (b, k, w0, st) => kusy(b, k).map(({ b: c, w }) => `<path d="${stred(c)}" fill="none" stroke-width="${f1(w * w0 + (st || 0))}"/>`).join('');
    const kra = c => c.filter(({ b }) => b.length > 1);
    const chObrys = `<g stroke="var(--ink)">${kra(chodniky).map(({ b, dvere }) => tah(b, dvere ? 1 : .8, 1, 4.6)).join('')}</g>`;
    const chVypln = chodniky.map(({ b, dvere }) => { if (b.length < 2) return ''; const k = dvere ? 1 : .8; let kam = '', dl = 0, z = 1;
      for (let i = 1; i < b.length - 1; i++) { dl += Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1]); if (dl < 34) continue; dl = 0; z = -z; const p = b[i], q = b[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1, w = chW(p[1], k) / 2 + 1, s = dsMier(p[1]);
        kam += `<ellipse cx="${f1(p[0] - dy / n * w * z)}" cy="${f1(p[1] + dx / n * w * z)}" rx="${f1(3.4 * s)}" ry="${f1(2 * s)}" fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="1.2"/>`; }
      return `<g stroke="var(--dv-cesta)">${tah(b, k, 1)}</g><g stroke="var(--ds-cesta-l)" opacity=".5">${tah(b, k, .3)}</g>${kam}`; }).join('');
    const P = (chodniky.plac || []).map(v => ({ x: v.x, y: v.y + 5 * v.s, rx: 15 * v.s + 3, ry: 4.6 * v.s + 2, s: v.s }));
    const plObrys = P.map(p => `<ellipse cx="${f1(p.x)}" cy="${f1(p.y)}" rx="${f1(p.rx + 2.3)}" ry="${f1(p.ry + 2.3)}" fill="var(--ink)"/>`).join('');
    const plVypln = P.map(p => `<ellipse cx="${f1(p.x)}" cy="${f1(p.y)}" rx="${f1(p.rx)}" ry="${f1(p.ry)}" fill="var(--dv-cesta)"/>`).join('');
    const cesta = `<defs>${[['ds-cv', '--dv-cesta'], ['ds-co', '--ink']].map(([i, c]) => `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="0" y1="224" x2="0" y2="254"><stop offset="0" stop-color="var(${c})" stop-opacity="0"/><stop offset="1" stop-color="var(${c})"/></linearGradient>`).join('')}</defs>${chObrys}${plObrys}<path d="${pas(.5)}" fill="url(#ds-cv)" stroke="url(#ds-co)" stroke-width="2.6"/>${chVypln}${plVypln}
      <path d="${ciara(-1, .4)}" fill="none" stroke="var(--ds-cesta-d)" stroke-width="2.2" opacity=".55"/><path d="${ciara(1, .4)}" fill="none" stroke="var(--ds-cesta-d)" stroke-width="2.2" opacity=".55"/>
      <path d="${pas(.16, 252)}" fill="var(--ds-cesta-l)" opacity=".6"/>${vnut.join('')}${kam.join('')}`;
    // jazierko vľavo vzadu: breh, voda s odleskom, lekná, trstina a kamene
    const jx = Math.round(dsSx(140)), jy = 318;
    const jazero = `<g class="ds-jazero" data-ziv-x="jazero"><ellipse cx="${jx + 4}" cy="${jy + 3}" rx="80" ry="25" fill="var(--dv-lis-d)" opacity=".45"/>
      <ellipse cx="${jx}" cy="${jy}" rx="70" ry="19" fill="var(--ds-voda)" stroke="var(--ink)" stroke-width="2.4"/><ellipse cx="${jx - 6}" cy="${jy - 4}" rx="52" ry="10" fill="var(--ds-voda-l)"/>
      <path d="M${jx - 40} ${jy - 3}q12-4 24 0M${jx + 14} ${jy + 6}q9-3 18 0" fill="none" stroke="#fff" stroke-width="2.2" opacity=".7"/>
      <ellipse class="dv-noc" cx="${jx + 22}" cy="${jy - 2}" rx="12" ry="3" fill="var(--sun-l)" opacity=".55"/>
      <g fill="var(--leaf)" stroke="var(--ink)" stroke-width="1.6"><path d="M${jx + 30} ${jy + 4}a9 3.4 0 1 0 1-.1l-6 .6z"/><path d="M${jx - 22} ${jy + 8}a7 2.8 0 1 0 1-.1l-5 .5z"/></g><circle cx="${jx + 31}" cy="${jy + 2}" r="2.4" fill="var(--dv-ruzova)" stroke="var(--ink)" stroke-width="1.2"/>
      <g stroke="var(--ink)" stroke-width="1.8">${[[-66, 2, 26], [-60, 6, 32], [-54, 4, 22], [62, 3, 24], [68, -2, 30]].map(([dx, dy, h]) => `<path d="M${jx + dx} ${jy + dy}q${dx < 0 ? -2 : 2} ${-h / 2} 0 ${-h}" fill="none" stroke="var(--dv-lis-d)" stroke-width="2.2"/><rect x="${jx + dx - 2.4}" y="${jy + dy - h - 2}" width="4.8" height="10" rx="2.4" fill="var(--dv-drevo-d)"/>`).join('')}</g>
      <g fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="1.8"><ellipse cx="${jx - 30}" cy="${jy + 19}" rx="8" ry="4.5"/><ellipse cx="${jx - 18}" cy="${jy + 21}" rx="5" ry="3"/><ellipse cx="${jx + 44}" cy="${jy + 15}" rx="7" ry="4"/></g>${typeof DedZivot !== 'undefined' ? DedZivot.jazero(jx, jy) : ''}</g>`;
    // plot na kopci vpravo vzadu
    let pp = '', r1 = [], r2 = [];
    for (let x = 1110; x <= DS_W + 10; x += 24) { const y = 236 + (x - 1110) * .04 + Math.sin(x / 40) * 2;
      pp += `<path d="M${x - 2.2} ${f1(y)}v-17l2.2-3 2.2 3v17z" fill="var(--dv-drevo)"/>`; r1.push(`${x} ${f1(y - 13)}`); r2.push(`${x} ${f1(y - 6)}`); }
    const latka = r => `<path d="M${r.join('L')}" fill="none" stroke-width="5.4"/><path d="M${r.join('L')}" fill="none" stroke="var(--dv-drevo)" stroke-width="2.6"/>`;
    const plot = `<g class="ds-plot" stroke="var(--ink)" stroke-width="1.6">${latka(r1)}${latka(r2)}${pp}</g>`;
    // textúra lúky: svetlé a tmavé škvrny, trsy trávy, drobné kvietky, kamienky (nie na ceste, jazierku a námestí)
    const mch = chodniky.maska || (() => false), volne = (x, y, m = 10) => Math.abs(x - dsCx(y)) > dsCw(y) / 2 + m && !mch(x, y) && !mch(x - m * .7, y) && !mch(x + m * .7, y) && !mch(x, y + m * .4) && ((x - jx) / 86) ** 2 + ((y - jy) / 30) ** 2 > 1 && ((x - X) / 96) ** 2 + ((y - DS_STROM[1]) / 28) ** 2 > 1;
    let tex = '';
    for (let i = 0; i < 18; i++) { const y = 250 + rnd() * 390, x = rnd() * W, s = dsMier(y); tex += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1((30 + rnd() * 50) * s)}" ry="${f1((5 + rnd() * 5) * s)}" fill="var(${i % 3 ? '--dv-lis-l' : '--dv-lis-d'})" opacity="${i % 3 ? .16 : .1}"/>`; }
    for (let i = 0; i < 130; i++) { const y = 236 + rnd() * 410, x = rnd() * W, s = dsMier(y); if (!volne(x, y)) continue;
      tex += `<path transform="translate(${f1(x)} ${f1(y)}) scale(${(s * (.7 + rnd() * .5)).toFixed(2)})" d="M-5 0q-1-6-4-9M0 0q0-8 1-12M5 0q1-6 5-8" fill="none" stroke="var(--dv-lis-d)" stroke-width="2.2"/>`; }
    const FK = ['#fff', 'var(--dv-ruzova)', 'var(--sun)', 'var(--coral)', 'var(--violet)', 'var(--sky)'];
    for (let i = 0; i < 64; i++) { const y = 250 + rnd() * 390, x = rnd() * W, s = dsMier(y); if (!volne(x, y, 14)) continue;
      tex += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M0 0v-7" fill="none" stroke="var(--dv-lis-d)" stroke-width="1.6"/><circle cy="-8" r="3.4" fill="${FK[i % 6]}" stroke="var(--ink)" stroke-width="1.3"/><circle cy="-8" r="1.2" fill="var(--sun)" stroke="none"/></g>`; }
    for (let i = 0; i < 16; i++) { const y = 260 + rnd() * 380, x = rnd() * W, s = dsMier(y); if (!volne(x, y, 16)) continue;
      tex += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})" stroke="var(--ink)" stroke-width="1.6"><ellipse cx="0" cy="-2.5" rx="7" ry="4.2" fill="var(--dv-kamen)"/><path d="M-4 -4q2-2 5-2" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/>${i % 2 ? '<ellipse cx="8" cy="-1" rx="3.6" ry="2.4" fill="var(--dv-kamen)"/>' : ''}</g>`; }
    // lúka pri ceste: pár kvetov a krík (nie sú dieťaťa, len krajina)
    // 5.4 farby: záhony pestrých kvetov po lúke (nie na ceste, jazierku a námestí), každý záhon v inej farbe
    let kyt = ''; for (let i = 0, n = 0; i < 60 && n < 16; i++) { const y = 300 + rnd() * 330, x = 30 + rnd() * (W - 60); if (!volne(x, y, 26)) continue; kyt += this.kytica(x, y, dsMier(y) * 1.05, n++); }
    const luka = DS_LUKA.map(([x0, y, s, k]) => { const x = dsSx(x0); return dsZem(x, y, s, 18) + dedinkaVec(k, { x, y, s }); }).join('');
    return `
      <!-- v58: obloha, ďaleké hory, slnko, mesiac, hviezdy, balóny a mraky sú v pevnej vrstve za krajinou (nebo()), pri posúvaní sa hýbe len krajina -->
      ${kopec(214, 34, 'var(--dv-kopec1)', 3)}
      ${koruny}<g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${les}</g>
      ${kopec(262, 30, 'var(--dv-kopec2)', 7)}${this.polia()}${plot}
      ${kopec(338, 24, 'var(--dv-kopec3)', 11, ' stroke="var(--dv-lis-d)" stroke-width="2.2" stroke-opacity=".55"')}
      ${kopec(458, 20, 'var(--dv-kopec4)', 5, ' stroke="var(--dv-lis-d)" stroke-width="2.4" stroke-opacity=".7"')}
      ${kopec(552, 16, 'var(--dv-zem)', 2, ' stroke="var(--dv-lis-d)" stroke-width="2.2" stroke-opacity=".5"')}
      <g class="ds-tex" stroke-linecap="round"><!--o-->${tex}<!--/o--></g>${jazero}
      <g class="ds-cesta" stroke-linejoin="round" stroke-linecap="round">${cesta}</g>
      <g class="ds-kyt" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"><!--o-->${kyt}<!--/o--></g>
      <g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${luka}</g>${this.motyle()}`;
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
    const sx = 466, sy = 190; // slnko a mesiac
    return `<div class="ds-nebo" aria-hidden="true"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><g stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="ds-nebo-g" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="262"><stop offset="0" stop-color="var(--ds-nebo-h)"/><stop offset=".55" stop-color="var(--ds-nebo-h)" stop-opacity="0"/><stop offset="1" stop-color="var(--ds-nebo-t)" stop-opacity=".85"/></linearGradient><radialGradient id="ds-mesiac-g"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset=".4" stop-color="#FFE9A8" stop-opacity=".2"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient><clipPath id="ds-hc"><path d="${hd} V320 H-500Z"/></clipPath><linearGradient id="ds-obzor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--dv-oblak)" stop-opacity="0"/><stop offset="1" stop-color="var(--dv-oblak)" stop-opacity=".55"/></linearGradient></defs>
      <rect x="-1500" y="-1500" width="4000" height="1810" fill="var(--dv-nebo)"/><rect x="-1500" y="-1500" width="4000" height="1810" fill="url(#ds-nebo-g)"/><rect x="-1500" y="170" width="4000" height="140" fill="url(#ds-obzor)"/><g class="dv-noc"><g fill="#EDE8FF" stroke="none">${hv2}</g>${hv}</g>
      <g class="dv-den ds-slm"><circle cx="${sx}" cy="${sy}" r="19" fill="var(--sun)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="${sx}" cy="${sy}" r="27" fill="none" stroke="var(--sun)" stroke-width="5" stroke-dasharray=".1 10.5" stroke-linecap="round" opacity=".8"/></g>
      <g class="dv-noc ds-slm"><circle cx="${sx}" cy="${sy}" r="74" fill="url(#ds-mesiac-g)"/><path transform="translate(${sx} ${sy}) scale(.9)" d="M11 -24a26 26 0 1 0 14 44a21 21 0 0 1-14-44z" fill="#FFF3C4" stroke="#E9C46A" stroke-width="2.2"/><circle cx="${sx - 9}" cy="${sy + 6}" r="2.6" fill="#E9C46A" opacity=".6"/><circle cx="${sx - 4}" cy="${sy - 8}" r="1.8" fill="#E9C46A" opacity=".6"/></g>
      <path d="${dd} V320 H-900Z" fill="var(--ds-hora-d)"/><path d="${hd} V320 H-500Z" fill="var(--ds-hora)"/><g clip-path="url(#ds-hc)">${svah}</g>${sneh}
      <g class="ds-mrak" style="--t:46s">${dedinkaVec('oblak1', { x: 150, y: 196, s: .7 })}</g><g class="ds-mrak ds-mrak2" style="--t:58s">${dedinkaVec('oblak3', { x: 790, y: 150, s: .62 })}</g><g class="ds-mrak" style="--t:64s">${dedinkaVec('oblak2', { x: 600, y: 246, s: .42 })}</g>
      ${typeof DedZivot !== 'undefined' ? DedZivot.vtaky() : ''}${this.balon(392, 182, .64, 0)}${this.balon(548, 184, .56, 1)}</g></svg></div>`;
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
  // záhon: päť kvetov so stonkami a listami, v jednom farebnom ladení; svetlo zľava (odlesk na lupeňoch)
  kytica(x, y, k, n) {
    const L = [['var(--coral)', 'var(--dv-j-sun)'], ['var(--violet)', 'var(--sun)'], ['var(--sky)', 'var(--dv-j-sun)'], ['var(--dv-ruzova)', 'var(--sun)'], ['var(--sun)', 'var(--coral)'], ['#fff', 'var(--sun)'], ['var(--dv-j-coral, #FF9E8A)', 'var(--violet)']][n % 7];
    const K = [[-11, -9, .9], [-4, -15, 1.05], [4, -10, .95], [10, -16, 1], [14, -7, .85]].map(([dx, dy, z], j) => {
      return `<path d="M${dx * .6} 0Q${dx * .8} ${dy * .5} ${dx} ${dy}" fill="none" stroke="var(--dv-lis-d)" stroke-width="1.7"/>
        <g transform="translate(${dx} ${dy}) scale(${z})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-3.6" rx="2.6" ry="3.6" transform="rotate(${a})" fill="${L[0]}" stroke-width="1.1"/>`).join('')}
        <circle r="2.1" fill="${L[1]}" stroke-width="1"/><circle cx="-.7" cy="-.7" r=".7" fill="#fff" stroke="none" opacity=".8"/></g>`; }).join('');
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)})"><ellipse cx="2" cy="1" rx="19" ry="4" fill="var(--ds-tien)" opacity=".13" stroke="none"/>
      <path d="M-14 0q-3-6 1-9q3 4-1 9zM15 0q4-6 0-9q-3 4 0 9zM-2 0q-5-5-2-10q4 3 2 10z" fill="var(--leaf)" stroke="var(--dv-lis-d)" stroke-width="1.2"/>${K}</g>`;
  },
  // cez deň motýle nad lúkou (krídla mávajú), v noci svetlušky (blikajú); pri obmedzení pohybu stoja
  motyle() {
    const M = [[dsSx(470), 452, 'var(--coral)', 'var(--sun)'], [dsSx(700), 520, 'var(--violet)', 'var(--sky-l)'], [dsSx(300), 560, 'var(--sun)', 'var(--coral)'], [dsSx(860), 430, 'var(--sky)', 'var(--dv-j-sun)']];
    const mot = M.map(([x, y, a, b], i) => `<g transform="translate(${x.toFixed(0)} ${y})"><g class="ds-motyl" style="--d:${(i * 1.7).toFixed(1)}s;--t:${(9 + i * 2.3).toFixed(1)}s">
      <g class="ds-kr"><path d="M0 0C-4 -9 -13 -11 -12 -4C-11 0 -5 1 0 0ZM0 0C-3 5 -10 8 -9 3C-8 0 -4 0 0 0Z" fill="${a}"/><path d="M0 0C4 -9 13 -11 12 -4C11 0 5 1 0 0ZM0 0C3 5 10 8 9 3C8 0 4 0 0 0Z" fill="${a}"/>
      <circle cx="-7" cy="-5" r="1.8" fill="${b}" stroke="none"/><circle cx="7" cy="-5" r="1.8" fill="${b}" stroke="none"/></g><path d="M0 -4v7" stroke-width="2.4"/><path d="M0 -4l-2-4M0 -4l2-4" stroke-width="1" fill="none"/></g></g>`).join('');
    const sv = [[dsSx(120), 470], [dsSx(240), 520], [dsSx(380), 440], [dsSx(520), 590], [dsSx(610), 480], [dsSx(760), 560], [dsSx(880), 470], [dsSx(980), 530], [dsSx(1040), 600], [dsSx(80), 600], [dsSx(330), 610], [dsSx(800), 410]]
      .map(([x, y], i) => `<g class="ds-svet" style="--d:${((i * 0.73) % 3).toFixed(2)}s"><circle cx="${x.toFixed(0)}" cy="${y}" r="13" fill="url(#ds-svetluska)"/><circle cx="${x.toFixed(0)}" cy="${y}" r="2" fill="#FBFFD9"/></g>`).join('');
    return `<g class="dv-den" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${mot}</g><g class="dv-noc" stroke="none"><defs><radialGradient id="ds-svetlo"><stop offset="0" stop-color="#FFD98A" stop-opacity=".62"/><stop offset=".5" stop-color="#FFC95E" stop-opacity=".24"/><stop offset="1" stop-color="#FFC95E" stop-opacity="0"/></radialGradient><radialGradient id="ds-svetluska"><stop offset="0" stop-color="#F3FFA8" stop-opacity=".7"/><stop offset=".4" stop-color="#E6FF8C" stop-opacity=".22"/><stop offset="1" stop-color="#E6FF8C" stop-opacity="0"/></radialGradient></defs>${sv}</g>`;
  },
  // vlajočky medzi lampami námestia (oblúk nad kamenným kruhom); v noci medzi nimi svietia žiarovky
  // v58: šnúra je priviazaná na stĺpoch lámp tesne pod tienidlom (lampa x ± 100, päta 418, mierka .58, tienidlo od -44), s uzlíkom; nevisí vo vzduchu
  girlanda() {
    const x0 = DS_X - 100, x1 = DS_X + 100, y0 = 391, cy = 405, F = ['var(--coral)', 'var(--sun)', 'var(--teal)', 'var(--violet)', 'var(--sky)', 'var(--dv-ruzova)'];
    const bod = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * DS_X + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0];
    let vl = '', zi = ''; const n = 13;
    for (let i = 1; i < n; i++) { const [x, y] = bod(i / n), [xa] = bod((i - .4) / n), [xb] = bod((i + .4) / n);
      vl += `<path d="M${xa.toFixed(1)} ${(y - .5).toFixed(1)}L${xb.toFixed(1)} ${(y - .5).toFixed(1)}L${x.toFixed(1)} ${(y + 14).toFixed(1)}Z" fill="${F[i % 6]}"/><path d="M${(xa + 2).toFixed(1)} ${(y + 1).toFixed(1)}L${x.toFixed(1)} ${(y + 9).toFixed(1)}" stroke="#fff" stroke-width="1.2" opacity=".55" fill="none"/>`;
      const [xz, yz] = bod((i + .5) / n); if (i < n - 1) zi += `<circle cx="${xz.toFixed(1)}" cy="${(yz + 1).toFixed(1)}" r="7" fill="var(--sun)" opacity=".35" stroke="none"/><circle cx="${xz.toFixed(1)}" cy="${(yz + 1).toFixed(1)}" r="2.8" fill="var(--dv-j-sun)" stroke-width="1"/>`; }
    return `<g class="ds-girlanda" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"><path d="M${x0} ${y0}Q${DS_X} ${cy} ${x1} ${y0}" fill="none" stroke-width="1.6"/>${vl}${[x0, x1].map(x => `<path d="M${x - 2.2} ${y0 - 1.4}h4.4v2.8h-4.4z" fill="var(--dv-drevo-d)" stroke-width="1.1"/>`).join('')}<g class="dv-noc">${zi}</g></g>`;
  },
  // námestie: kamenný kruh s trávnikom, strom múdrosti z údajov stromu, dve lampy po stranách
  namestie() {
    const [dx, y, k] = DS_STROM, x = DS_X + dx, t = this.stromInfo();
    const strom = stromSvg({ stupen: t.i, plody: t.naStrome, kos: t.kos, novy: -1, hn: t.hn, zem: false })
      .replace('<svg class="os-strom', `<svg x="${(x - 112 * k).toFixed(1)}" y="${(y + 2 - 254 * k).toFixed(1)}" width="${(224 * k).toFixed(1)}" height="${(268 * k).toFixed(1)}" class="os-strom`);
    // dlažba: kamene po obvode kruhu (predné väčšie), mäkký tieň pod námestím
    const dl = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, cx = x + Math.cos(a) * 74, cy = y + Math.sin(a) * 17.5, p = Math.sin(a) > 0 ? 1 : .7;
      return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(7 * p).toFixed(1)}" ry="${(3.2 * p).toFixed(1)}" fill="var(--ds-kamen-l)" stroke="var(--ink)" stroke-width="1.3" stroke-opacity=".55"/>`; }).join('');
    const kruh = `<ellipse cx="${x + 6}" cy="${y + 5}" rx="90" ry="24" fill="var(--ds-tien)" opacity=".14" stroke="none"/><ellipse cx="${x}" cy="${y}" rx="82" ry="21" fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="2.4"/>${dl}<ellipse cx="${x}" cy="${y - 2}" rx="66" ry="14" fill="var(--dv-lis)" stroke="var(--ink)" stroke-width="2"/>
      <path d="M${x - 52} ${y + 2}q4-5 9-6M${x + 38} ${y - 7}q5-3 10-2" stroke="var(--dv-lis-l)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="${x + 10}" cy="${y - 1}" rx="34" ry="7" fill="var(--ink)" opacity=".14"/>`;
    return `<g class="ds-namestie">${kruh}${this.tuk('strom', t.popis, `<g class="ds-strom${t.hn ? ' schne' : ''}" data-strom>${strom}</g>`)}</g>`;
  },
  // všetky veci zoradené zozadu dopredu (päta vyššie = ďalej), aby sa prekrývali ako v krajine
  // ziv (v59, len scéna dedinky, nie úvod): veci dieťaťa reagujú na ťuk (26b-dedinka-zivot.js)
  veci(ziv = false) {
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
      let telo = dedinkaVec(kres, { x: m.x, y: m.y, s: m.s, zrkadlo: !!zrk, miesto: kl, ...dedVolby(kres, volby) }), zem = dsZem(m.x, m.y, m.s, (DS_ZEM_SK[vec.sk] || 24) * (vec.sirka === 2 ? 1.35 : 1));
      const zv = this.zviera(typ, kres, m, !!zrk, kl, prek);
      if (zv) { telo = zv[0] + telo + zv[1]; if (zv[2]) zem = ''; } if (DS_SVIETI.has(typ) || vec.sk === 'domcek') zem += dsSvetlo(m.x, m.y + 2, (vec.sk === 'domcek' ? 62 : 74) * m.s * (vec.sirka === 2 ? 1.35 : 1)); // zvieratko, ktoré sa prechádza, nesie svoj tieň so sebou
      if (ziv && !DedStav.zap) telo = `<g class="ds-ziv" data-ziv="${kl}">${telo}</g>`;
      v.push({ y: m.y, html: zem + DedStav.obal(kl, telo, m, typ, !!zrk) }); // 27-dedinka-stavanie.js: pri stavaní sa dá ťuknúť
    });
    v.push(...DedStav.miesta()); // pri stavaní krúžky voľných miest a zamknutý rad
    // zamknutá zem: prvý zamknutý rad má po stranách tabuľku so stromčekom (zem pribudne, keď strom vyrastie)
    if (rady < 5 && !DedStav.zap) { const r = rady + 1, [y, s, g] = DS_RADY[r];
      [-1, 1].forEach(z => v.push({ y, html: this.tuk('zem', 'Ďalšia zem: pribudne, keď strom múdrosti vyrastie', this.tabulka(DS_X + z * (g + 2.1 * DS_RADY[r][3]), y, s), ' ds-zem') })); }
    // hlavný dom
    { const [dx, y, s] = DS_DOM; v.push({ y, html: dsZem(DS_X + dx, y, s, 76) + dsSvetlo(DS_X + dx + 6 * s, y + 3, 92 * s) + this.tuk('dom', 'Môj domček. Vojsť dnu', dedinkaVec('domov', { x: DS_X + dx, y, s }), ' ds-dom') }); }
    v.push({ y: DS_STROM[1] + .5, html: this.girlanda() }); // vlajočky medzi lampami nad námestím
    // lampy pri námestí
    [-1, 1].forEach(z => v.push({ y: 420, html: dsZem(DS_X + z * 100, 418, .58, 14) + dsSvetlo(DS_X + z * 100, 418, 52) + dedinkaVec('lampa', { x: DS_X + z * 100, y: 418, s: .58, zrkadlo: z > 0 }) }));
    // miesta hier
    this.miestaHier().forEach(m => {
      const r = S.get(rekordKluc(m.h.id), null);
      const popis = m.stav === 'stavba' ? `${m.h.n}: stavia sa, odomkne sa pri ${m.h.cena} hviezdach` : m.stav === 'spi' ? `${m.h.n} spí, kým strom vädne` : `${m.h.n}${r != null ? ', rekord ' + rekordText(m.h.id, r) : ''}. Hrať`;
      const telo = m.stav === 'stavba' ? dedinkaVec('lesenie', { x: m.x, y: m.y, s: m.s }) + this.cenovka(m.x + 30 * m.s, m.y + 2, m.h.cena) : dedinkaVec(m.h.id, { x: m.x, y: m.y, s: m.s });
      v.push({ y: m.y, html: dsZem(m.x, m.y, m.s, 58) + (m.stav === 'stavba' ? '' : dsSvetlo(m.x, m.y + 3, 66 * m.s)) + this.tuk('hra:' + m.h.id, popis, telo, ' ds-hra ds-' + m.stav) });
      if (m.stav !== 'stavba' && !(dedinkaKresby.dvereX && dedinkaKresby.dvereX(m.h.id) != null)) v.push({ y: m.y + 6 * m.s, html: this.tuk('hra:' + m.h.id, popis, this.brana(m.x, m.y + 7 * m.s, m.s), ' ds-hra ds-brana') });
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
  // v59: rohožka pred vchodom hry, ktorá nemá v kresbe dvere (stánok, vláčik, krtko, fontána…): nízka, nič nezakryje, chodník končí pri nej
  brana(x, y, s) {
    const o = 'M-16 -1.6Q-16 -6.2 -11 -6.2H11Q16 -6.2 16 -1.6Q16 3 11 3H-11Q-16 3 -16 -1.6Z', w = v => (v / s).toFixed(2);
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})" stroke-width="${w(2)}"><ellipse cx="1.5" cy="2.6" rx="17" ry="3" fill="var(--ds-tien)" opacity=".18" stroke="none"/>
      <path d="${o}" fill="var(--coral)"/><path d="M-12.4 -1.6Q-12.4 -3.9 -9.8 -3.9H9.8Q12.4 -3.9 12.4 -1.6Q12.4 .8 9.8 .8H-9.8Q-12.4 .8 -12.4 -1.6Z" fill="none" stroke="#fff" stroke-width="${w(1.1)}" stroke-dasharray="${w(2)} ${w(2.4)}" opacity=".85"/>
      <path d="M0 -5.6l1.5 2.6 3.2.4-2.4 1.6.7 2.8-3-1.5-3 1.5.7-2.8-2.4-1.6 3.2-.4z" fill="var(--sun)" stroke-width="${w(1.1)}"/></g>`;
  },
  tabulka(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2.2 / s).toFixed(2)}"><ellipse cx="4" cy="1" rx="20" ry="4" fill="var(--ink)" opacity=".14" stroke="none"/><path d="M-2 0v-30h4v30z" fill="var(--dv-drevo-d)"/>
      <rect x="-22" y="-52" width="44" height="26" rx="6" fill="var(--dv-drevo)"/><path d="M0 -31v-9M0 -38c-5 0-7-3-7-7 4 0 7 2 7 7zM0 -40c4 0 7-2 7-6-4 0-7 2-7 6z" fill="var(--leaf)"/>
      <path d="M-17 -31h34" stroke-dasharray="1 4" opacity=".5"/></g>`;
  },
  // 5.14: krajina s chodníkmi (hľadanie ciest po mriežke, asi štvrtina práce pri vstupe) sa mení len pri zmene vecí, hier alebo radov; inak sa použije hotový text
  krajinaTrv() {
    let kl = null;
    try { const D = typeof Dedinka !== 'undefined' ? Dedinka : null, d = D && D.ziskaj(); kl = JSON.stringify([d && d.miesta, D ? D.rady() : 2, this.miestaHier().map(m => [m.h.id, m.stav, m.x, m.y, m.s]), D && D.cakajuTruhly ? D.cakajuTruhly().length > 0 : 0]); } catch (e) { kl = null; }
    if (kl && this._krKl === kl && this._krHtml) return this._krHtml;
    const h = this.krajina(this.chodniky()); this._krKl = kl; this._krHtml = h; return h;
  },
  // 5.16: pri vstupe sa tráva, kvietky a záhony (asi štvrtina kresby) dokreslia až v ďalšom snímku, aby dedinka naskočila skôr
  bezOzdob(h) { this._ozd = null; if (!Render.nova || typeof requestAnimationFrame !== 'function') return h.replace(/<!--\/?o-->/g, ''); const o = []; const s = h.replace(/<!--o-->([\s\S]*?)<!--\/o-->/g, (c, x) => { o.push(x); return ''; }); this._ozd = o; return s; },
  ozdoby() {
    const o = this._ozd; this._ozd = null; if (!o) return; const kr = document.getElementById('ds-kraj');
    requestAnimationFrame(() => setTimeout(() => { if (!kr || !kr.isConnected) return; ['.ds-tex', '.ds-kyt'].forEach((c, i) => { const g = kr.querySelector(c); if (g && !g.firstElementChild) g.innerHTML = o[i] || ''; }); }, 30));
  },
  html() {
    return `<section class="ds${DedStav.zap ? ' dst-zap' : ''}" aria-label="Moja dedinka">${this.nebo()}
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 ${DS_Y0} ${DS_W} ${DS_H - DS_Y0}" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Dedinka"><g stroke-linejoin="round" stroke-linecap="round">
        <g id="ds-kraj">${this.bezOzdob(this.krajinaTrv())}</g><g id="ds-veci" stroke="var(--ink)" stroke-width="2.2">${this.veci(true)}</g></g></svg></div>
      ${DedStav.zap ? DedStav.hore('Stavanie') + DedStav.suflik() : `<h1 class="ds-vh">Moja dedinka</h1><div class="ds-hore ds-panel">${this.roh()}<div class="ds-prava">${DedCesta.vstup()}${DedStav.tlacidlo()}</div></div>`}
    </section>`;
  },
  // 5.4: dedinka cez celú obrazovku. Na očiach ostanú len hviezdy, menu, Cesta mesiaca a Stavať; horná lišta appky (avatar, zvuk, týždeň)
  // a Všetky hry sú schované v menu (nič nezmizlo). Položky menu volajú tie isté tlačidlá ako predtým (data-go, data-deti, #snd, data-tyz-strom).
  menu: false,
  roh(izba) {
    const hv = typeof hviezdyNaMinanie === 'function' ? hviezdyNaMinanie() : st.body;
    return `<div class="ds-roh">${izba ? '' : `<button class="btn kruh ds-menu-tl" data-ded-menu aria-label="Menu" aria-haspopup="menu" aria-expanded="${this.menu}">${ikn('menu')}</button>`}
      <span class="ds-hv-st" role="status" aria-label="Máš ${esc(hviezdText(hv))}">${ikn('hviezda')}<b>${hv}</b>${izba ? '' : '<span class="dz-miesto dz-m-ded" data-miesto="dedinka" data-vyraz="radost"></span>'}</span>${this.menu && !izba ? this.menuHtml() : ''}</div>`;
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
    sc.style.height = Math.min(h + pod, Math.round(innerHeight - top)) + 'px'; sc.style.paddingBottom = '0px'; svg.style.width = Math.round(k * W) + 'px';
    if (izba) { const hs = Math.min(h, Math.round(innerHeight)), vy = Math.min(1400, hs / k), ex = Math.max(0, vy - 480), dol = suf ? 0 : vy < 480 ? -Math.min(480 - vy, pod / k + 20) : ex * .42; /* nízka obrazovka: radšej celé okno ako podlaha pod lištou */ svg.style.height = hs + pod + 'px'; svg.setAttribute('viewBox', `0 ${(480 - vy + dol).toFixed(1)} 800 ${(vy + pod / k).toFixed(1)}`); } // 5.16: na vysokej obrazovke stena pokračuje nahor, nie prázdna plocha
    else { svg.style.height = Math.min(h, Math.round(k * vh)) + pod + 'px'; svg.setAttribute('viewBox', `0 ${DS_Y0} ${DS_W} ${(vh + pod / k).toFixed(1)}`); } // 5.16: zem aj cesta pokračujú pod šuflíkom a lištou, nie sú odseknuté
    const nebo = !izba && sc.parentNode && sc.parentNode.querySelector('.ds-nebo'); // pevná obloha siaha po obzor (kúsok pod kopce, aby nikde nebola škára)
    if (nebo) { const ns = nebo.firstElementChild, vy = Math.max(60, Math.round(h - 435 * k + 34)); nebo.style.top = sc.offsetTop + 'px'; nebo.style.height = vy + 'px';
      if (ns) { ns.style.width = Math.round(1000 * k) + 'px'; ns.style.height = Math.round(300 * k) + 'px'; ns.style.marginLeft = -Math.round(500 * k) + 'px'; } sc.style.background = `linear-gradient(transparent ${Math.max(0, h - 6)}px, var(--dv-zem) 0)`; }
    if (sw && sc.scrollWidth !== sw && sc === this._sc) sc.scrollLeft = (sx + (this._cw || sc.clientWidth) / 2) * sc.scrollWidth / sw - sc.clientWidth / 2; // pri zmene veľkosti (otočenie, stavanie) ostane v strede ten istý kus dedinky
    this._cw = sc.clientWidth; this._sc = sc;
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
    Zvuk.play('whoosh'); Prechod.spusti(h.n, () => Hra.start(id));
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

/* Izba v hlavnom dome: zatiaľ prázdna (nábytok príde so stavaním). Okno do dedinky ukazuje deň aj noc. */
const DedIzba = {
  html() {
    const okno = `<g transform="translate(300 70)"><rect x="0" y="0" width="200" height="140" rx="14" fill="var(--dv-nebo)" stroke-width="3"/>
      <circle class="dv-den" cx="150" cy="44" r="16" fill="var(--sun)"/><path class="dv-noc" d="M156 28a16 16 0 1 0 8 28a13 13 0 0 1-8-28z" fill="#FFF3C4" stroke="#E9C46A" stroke-width="2"/>
      <path d="M0 100Q50 80 100 98T200 92V126a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="var(--dv-kopec3)"/>
      ${dedinkaVec('gulaty', { x: 52, y: 112, s: .5 })}${dedinkaVec('chalupka', { x: 132, y: 116, s: .4 })}
      <path d="M100 0v140M0 70h200" stroke-width="5" stroke="var(--dv-drevo)"/><rect x="0" y="0" width="200" height="140" rx="14" fill="none" stroke-width="3"/>
      <rect x="-14" y="138" width="228" height="14" rx="5" fill="var(--dv-drevo)"/></g>`;
    const parkety = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100 - 30} 330L${i * 120 - 160 + (i * 20 - 130) * 5} 1100" stroke-width="1.6" opacity=".35"/>`).join('');
    return `<section class="ds ds-izba${DedStav.zap ? ' dst-zap' : ''}" aria-label="Môj domček">
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 0 800 480" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Izba s oknom do dedinky"><g stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <rect x="-10" y="-1500" width="820" height="1850" fill="var(--sun-l)"/><path d="M-10 40h820" stroke-width="2" opacity=".3"/>
        ${Array.from({ length: 16 * 7 }, (_, n) => { const i = n % 16, j = Math.floor(n / 16); return `<circle cx="${i * 56 + 20}" cy="${(i % 2 ? 150 : 250) - j * 200}" r="3" fill="var(--coral-l)" stroke="none"/>`; }).join('')}
        <path d="M-10 330H810V1300H-10Z" fill="var(--dv-drevo)"/>${parkety}<path d="M-10 330H810" stroke-width="3"/>
        <rect x="-10" y="318" width="820" height="14" fill="var(--card)"/>
        ${okno}
        <g transform="translate(640 330)"><path d="M-40 0V-170a40 40 0 0 1 80 0V0z" fill="var(--violet-d)"/><path d="M-30 -10V-164a30 30 0 0 1 60 0V-10z" fill="var(--violet)" opacity=".5"/><circle cx="24" cy="-80" r="4" fill="var(--sun)"/></g>
        ${DedStav.izbaVeci()}
      </g></svg></div>
      ${DedStav.zap ? DedStav.hore('Môj domček') + DedStav.suflik() : `<h1 class="ds-vh">Môj domček</h1><div class="ds-hore"><button class="btn kruh dve" data-izba-spat aria-label="Späť do dedinky">${ikn('spat')}</button>${DedScena.roh(true)}</div>
      ${Object.keys((Dedinka.ziskaj() || {}).izba || {}).length ? '' : '<p class="ds-izba-tx">Izba je zatiaľ prázdna. Ťukni na Stavať a postav si posteľ, poličku aj akvárium.</p>'}${DedStav.tlacidlo()}`}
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
try { window.addEventListener('resize', () => { if (st.view === 'dedinka' || st.view === 'izba') DedScena.rozmer(); }); } catch (e) { /* test bez prehliadača */ }

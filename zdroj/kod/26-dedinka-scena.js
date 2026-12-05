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
  4: [[451, .91, [48, 117, 186, 324, 1026, 1164, 1302]]],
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
  // chodníčky: [d, šírka]. Od dverí hlavného domu, hier a domčekov dieťaťa sieť k hlavnej ceste; kamienky (Ploty a cesty) sa spoja so susednými kamienkami
  // a s cestou, osamotené dostanú krátky zaoblený kúsok chodníka pod sebou. Kreslí ich krajina() pod všetky veci.
  chodniky() {
    const out = [], f1 = v => v.toFixed(1), K = typeof dedinkaKresby !== 'undefined' ? dedinkaKresby : null;
    // stred dverí z kresby (pri zrkadlení na druhej strane); budova bez dverí: stred jej prednej strany
    const dedDx = (k, zrk) => { const c = this._dvere || (this._dvere = {}); if (!(k in c)) c[k] = (K && K.dvereX ? K.dvereX(k) : null) || 0; return zrk ? -c[k] : c[k]; };
    // dvere: hlavný dom, budovy hier (aj spiace) a domčeky dieťaťa; bod pred dverami (x, y) a mierka
    const dvere = [];
    { const [dx, y, s] = DS_DOM; dvere.push({ x: DS_X + dx + dedDx('domov') * s, y, s }); }
    this.miestaHier().forEach(m => { if (m.stav !== 'stavba') dvere.push({ x: m.x + dedDx(m.h.id) * m.s, y: m.y, s: m.s }); });
    const d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2, kamene = [];
    Object.entries((d && d.miesta) || {}).forEach(([kl, [typ, zrk]]) => {
      const vec = DED_VEC[typ], m = vec && dedMiesto(kl, vec.sirka); if (!m || m.rad > rady) return;
      if (vec.sk === 'domcek' && typ !== 'stan') dvere.push({ x: m.x + dedDx(dedKresba(typ) || typ, !!zrk) * m.s, y: m.y, s: m.s });
      if (typ === 'kamen_cesta') kamene.push(m);
    });
    // sieť chodníčkov (ako pri Primovom strome): vždy sa pripojí dvere najbližšie k sieti, buď k hlavnej ceste, alebo k bodu pred už pripojenými dverami.
    // Chodníček ide od dverí najprv kúsok dopredu a potom oblúkom k cieľu, takže sa napája plynulo a nikde nekončí tvrdým koncom.
    const pred = v => ({ x: v.x, y: Math.min(DS_H + 8, v.y + 15 * v.s) }), siet = [], zvysok = dvere.slice();
    const kCeste = v => { const p = pred(v); return { d: Math.abs(p.x - dsCx(p.y)) - dsCw(p.y) / 2, t: { x: dsCx(p.y), y: p.y } }; };
    while (zvysok.length) {
      let naj = null;
      zvysok.forEach((v, i) => { const p = pred(v), c = kCeste(v); let m = { i, d: c.d, t: c.t };
        siet.forEach(u => { const q = pred(u), dd = Math.hypot(q.x - p.x, (q.y - p.y) * 1.8) * (q.y < p.y - 8 ? 1.6 : 1); if (dd < m.d) m = { i, d: dd, t: q, s: u.s }; }); // v58: radšej dopredu alebo nabok než za budovu (inak chodník robí slučku)
        if (!naj || m.d < naj.d) naj = m; });
      const v = zvysok.splice(naj.i, 1)[0], p = pred(v), t = naj.t, w = 7 * v.s + 3;
      // od dverí najprv rovno dopredu (pred budovu, aby chodník nevychádzal spod steny); spojka potom ide od zadného bodu oblúkom k prednému
      // a k nemu prichádza zboku vo výške jeho chodníka, takže nikdy nevedie popri stene prednej budovy
      out.push([`M${f1(v.x)} ${f1(v.y - 2)}L${f1(p.x)} ${f1(p.y)}`, w]);
      const [Z, P, sP] = p.y >= t.y ? [t, p, v.s] : [p, t, naj.s || v.s], zn = Math.sign(Z.x - P.x) || 1;
      out.push([`M${f1(Z.x)} ${f1(Z.y)}C${f1(Z.x)} ${f1(Z.y + (P.y - Z.y) * .7)} ${f1(P.x + zn * 60 * sP)} ${f1(P.y)} ${f1(P.x)} ${f1(P.y)}`, w]);
      siet.push(v);
    }
    // kamienky spojí strom najkratších spojení (bez trojuholníkov); skupina blízko cesty sa napojí na cestu z najbližšieho kamienka
    const dl = (a, b) => Math.hypot(b.x - a.x, (b.y - a.y) * 1.6), hr = [], sk = kamene.map((_, i) => i), koren = i => sk[i] === i ? i : (sk[i] = koren(sk[i]));
    kamene.forEach((a, i) => kamene.forEach((b, j) => { if (j > i && dl(a, b) < 150 * Math.max(a.s, b.s)) hr.push([dl(a, b), i, j]); }));
    hr.sort((p, q) => p[0] - q[0]).forEach(([, i, j]) => { if (koren(i) === koren(j)) return; sk[koren(i)] = koren(j); const a = kamene[i], b = kamene[j];
      a.sp = b.sp = 1; out.push([`M${f1(a.x)} ${f1(a.y - 3 * a.s)}Q${f1((a.x + b.x) / 2)} ${f1(Math.max(a.y, b.y) - 2)} ${f1(b.x)} ${f1(b.y - 3 * b.s)}`, 11 * (a.s + b.s) / 2 + 2]); });
    const skupiny = {}; kamene.forEach((a, i) => { const k = koren(i), r = Math.abs(a.x - dsCx(a.y)) / a.s; if (!skupiny[k] || r < skupiny[k].r) skupiny[k] = { a, r }; });
    // v58: každá skupina kamienkov sa napojí z najbližšieho kamienka na hlavnú cestu alebo na chodník pred dverami (čo je bližšie); žiadne osamotené kúsky
    Object.values(skupiny).forEach(({ a }) => { const w = 11 * a.s + 2, cx = dsCx(a.y); let t = { x: cx + Math.sign(a.x - cx) * dsCw(a.y) * .3, y: a.y }, dd = Math.abs(a.x - cx) - dsCw(a.y) / 2;
      siet.forEach(u => { const q = pred(u), e = Math.hypot(q.x - a.x, (q.y - a.y) * 1.8); if (e < dd) { dd = e; t = q; } });
      out.push([`M${f1(a.x)} ${f1(a.y - 3 * a.s)}Q${f1((a.x + t.x) / 2)} ${f1(Math.max(a.y, t.y) + 4 * a.s)} ${f1(t.x)} ${f1(t.y)}`, w]); });
    return out;
  },
  // 5.2 farby: polia na druhom kopci (za prvým radom domčekov): repka, levanduľa, maky, obilie, zelenina; mierne lichobežníky (bližší okraj širší),
  // riadky rastlín ako bodky alebo brázdy, svetlý horný okraj. Nie pri strome a ceste v strede, nie na jazierku.
  polia() {
    const f1 = v => v.toFixed(1), P = [[40, 150, 270, 292, 1, 'b', 'var(--sun)'], [168, 300, 262, 281, 2, 'b', 'var(--violet)'], [318, 440, 273, 297, 4, 'r'], [456, 548, 263, 280, 3, 'r'],
      [856, 976, 266, 289, 5, 'b', 'var(--coral)'], [994, 1118, 275, 299, 1, 'b', 'var(--sun)'], [1134, 1258, 263, 282, 2, 'b', 'var(--violet)'], [1274, 1392, 271, 295, 3, 'r']];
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
      return d + ` V${H + 10} H-30Z`;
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
    const ys = []; for (let y = 222; y <= H + 30; y += 6) ys.push(y);
    const okraj = (z, k) => ys.map(y => `${f1(dsCx(y) + z * dsCw(y) * k)} ${y}`);
    const pas = k => `M${okraj(-1, k).join('L')}L${okraj(1, k).reverse().join('L')}Z`;
    const ciara = (z, k) => `M${okraj(z, k).join('L')}`;
    const kam = []; for (let y = 236; y < H + 10; y += 15 + rnd() * 16) { const s = dsMier(y), z = kam.length % 2 ? 1 : -1, x = dsCx(y) + z * (dsCw(y) * .5 + 3 * s);
      kam.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(4.5 * s + rnd() * 2 * s)}" ry="${f1(2.8 * s)}" fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="${f1(1.4 + s * .4)}"/>`); }
    const vnut = []; for (let y = 300; y < H; y += 34 + rnd() * 30) { const s = dsMier(y); vnut.push(`<ellipse cx="${f1(dsCx(y) + (rnd() - .5) * dsCw(y) * .6)}" cy="${f1(y)}" rx="${f1(2.6 * s)}" ry="${f1(1.6 * s)}" fill="var(--ds-cesta-d)" stroke="none"/>`); }
    // chodníčky (od dverí, medzi kamienkami): najprv ich obrys, potom hlavná cesta, potom ich výplň cez okraj cesty, takže sa napoja bez švu a bez tvrdého konca
    const chObrys = chodniky.filter(c => !c[2]).map(([d, w]) => `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="${f1(w + 4.6)}"/>`).join('');
    const chVypln = chodniky.map(([d, w, mak]) => `<path d="${d}" fill="none" stroke="var(--dv-cesta)" stroke-width="${f1(w)}"${mak ? ' opacity=".8"' : ''}/><path d="${d}" fill="none" stroke="var(--ds-cesta-l)" stroke-width="${f1(w * .3)}" opacity=".55"/>`).join('');
    const cesta = `${chObrys}<path d="${pas(.5)}" fill="var(--dv-cesta)" stroke="var(--ink)" stroke-width="2.6"/>${chVypln}
      <path d="${ciara(-1, .4)}" fill="none" stroke="var(--ds-cesta-d)" stroke-width="2.2" opacity=".55"/><path d="${ciara(1, .4)}" fill="none" stroke="var(--ds-cesta-d)" stroke-width="2.2" opacity=".55"/>
      <path d="${pas(.16)}" fill="var(--ds-cesta-l)" opacity=".6"/>${vnut.join('')}${kam.join('')}`;
    // jazierko vľavo vzadu: breh, voda s odleskom, lekná, trstina a kamene
    const jx = Math.round(dsSx(140)), jy = 318;
    const jazero = `<g class="ds-jazero"><ellipse cx="${jx + 4}" cy="${jy + 3}" rx="80" ry="25" fill="var(--dv-lis-d)" opacity=".45"/>
      <ellipse cx="${jx}" cy="${jy}" rx="70" ry="19" fill="var(--ds-voda)" stroke="var(--ink)" stroke-width="2.4"/><ellipse cx="${jx - 6}" cy="${jy - 4}" rx="52" ry="10" fill="var(--ds-voda-l)"/>
      <path d="M${jx - 40} ${jy - 3}q12-4 24 0M${jx + 14} ${jy + 6}q9-3 18 0" fill="none" stroke="#fff" stroke-width="2.2" opacity=".7"/>
      <ellipse class="dv-noc" cx="${jx + 22}" cy="${jy - 2}" rx="12" ry="3" fill="var(--sun-l)" opacity=".55"/>
      <g fill="var(--leaf)" stroke="var(--ink)" stroke-width="1.6"><path d="M${jx + 30} ${jy + 4}a9 3.4 0 1 0 1-.1l-6 .6z"/><path d="M${jx - 22} ${jy + 8}a7 2.8 0 1 0 1-.1l-5 .5z"/></g><circle cx="${jx + 31}" cy="${jy + 2}" r="2.4" fill="var(--dv-ruzova)" stroke="var(--ink)" stroke-width="1.2"/>
      <g stroke="var(--ink)" stroke-width="1.8">${[[-66, 2, 26], [-60, 6, 32], [-54, 4, 22], [62, 3, 24], [68, -2, 30]].map(([dx, dy, h]) => `<path d="M${jx + dx} ${jy + dy}q${dx < 0 ? -2 : 2} ${-h / 2} 0 ${-h}" fill="none" stroke="var(--dv-lis-d)" stroke-width="2.2"/><rect x="${jx + dx - 2.4}" y="${jy + dy - h - 2}" width="4.8" height="10" rx="2.4" fill="var(--dv-drevo-d)"/>`).join('')}</g>
      <g fill="var(--dv-kamen)" stroke="var(--ink)" stroke-width="1.8"><ellipse cx="${jx - 30}" cy="${jy + 19}" rx="8" ry="4.5"/><ellipse cx="${jx - 18}" cy="${jy + 21}" rx="5" ry="3"/><ellipse cx="${jx + 44}" cy="${jy + 15}" rx="7" ry="4"/></g></g>`;
    // plot na kopci vpravo vzadu
    let pp = '', r1 = [], r2 = [];
    for (let x = 1110; x <= DS_W + 10; x += 24) { const y = 236 + (x - 1110) * .04 + Math.sin(x / 40) * 2;
      pp += `<path d="M${x - 2.2} ${f1(y)}v-17l2.2-3 2.2 3v17z" fill="var(--dv-drevo)"/>`; r1.push(`${x} ${f1(y - 13)}`); r2.push(`${x} ${f1(y - 6)}`); }
    const latka = r => `<path d="M${r.join('L')}" fill="none" stroke-width="5.4"/><path d="M${r.join('L')}" fill="none" stroke="var(--dv-drevo)" stroke-width="2.6"/>`;
    const plot = `<g class="ds-plot" stroke="var(--ink)" stroke-width="1.6">${latka(r1)}${latka(r2)}${pp}</g>`;
    // textúra lúky: svetlé a tmavé škvrny, trsy trávy, drobné kvietky, kamienky (nie na ceste, jazierku a námestí)
    const volne = (x, y, m = 10) => Math.abs(x - dsCx(y)) > dsCw(y) / 2 + m && ((x - jx) / 86) ** 2 + ((y - jy) / 30) ** 2 > 1 && ((x - X) / 96) ** 2 + ((y - DS_STROM[1]) / 28) ** 2 > 1;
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
    const luka = [[485, 470, .55, 'kvety'], [626, 532, .6, 'tulipany'], [672, 574, .7, 'ker'], [430, 560, .55, 'kvety']].map(([x0, y, s, k]) => { const x = dsSx(x0); return dsZem(x, y, s, 18) + dedinkaVec(k, { x, y, s }); }).join('');
    return `
      <!-- v58: obloha, ďaleké hory, slnko, mesiac, hviezdy, balóny a mraky sú v pevnej vrstve za krajinou (nebo()), pri posúvaní sa hýbe len krajina -->
      ${kopec(214, 34, 'var(--dv-kopec1)', 3)}
      ${koruny}<g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${les}</g>
      ${kopec(262, 30, 'var(--dv-kopec2)', 7)}${this.polia()}${plot}
      ${kopec(338, 24, 'var(--dv-kopec3)', 11, ' stroke="var(--dv-lis-d)" stroke-width="2.2" stroke-opacity=".55"')}
      ${kopec(458, 20, 'var(--dv-kopec4)', 5, ' stroke="var(--dv-lis-d)" stroke-width="2.4" stroke-opacity=".7"')}
      ${kopec(552, 16, 'var(--dv-zem)', 2, ' stroke="var(--ink)" stroke-width="2.4"')}
      <g class="ds-tex" stroke-linecap="round">${tex}</g>${jazero}
      <g class="ds-cesta" stroke-linejoin="round" stroke-linecap="round">${cesta}</g>
      <g class="ds-kyt" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round">${kyt}</g>
      <g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${luka}</g>${this.motyle()}`;
  },
  // v58: obloha je pevná vrstva za krajinou (nie v posúvanej scéne): ďaleké hory, slnko, mesiac, hviezdy, balóny a mraky ostanú na mieste, keď dieťa posúva dedinku
  // (hory sú ďaleko, preto je prirodzené, že stoja). Súradnice: x oblohy = x scény − 200 (stred 500), y oblohy = y scény + 60 (spodok 300 = tesne pod prvým kopcom).
  // rozmer() kreslí oblohu v tej istej mierke ako krajinu, so stredom v strede obrazovky a spodkom pod kopcami; čo je mimo, odreže vrstva.
  // Telefón vidí x asi 315–685, tablet 265–735, počítač celé; vo výške je vidieť aspoň y 120–300. Slnko je v doline medzi horami, pod tlačidlom Stavať.
  nebo() {
    const f1 = v => v.toFixed(1), hory = [[-500, 266], [-380, 214], [-300, 246], [-200, 266], [-130, 220], [-30, 266], [80, 220], [180, 246], [280, 200], [407, 242], [508, 224], [622, 250], [775, 210], [902, 244], [1017, 218], [1144, 248], [1258, 206], [1398, 256], [1500, 226], [1620, 262]];
    let hd = `M${hory[0][0]} ${hory[0][1]}`; for (let i = 1; i < hory.length; i++) { const [x, y] = hory[i], [x0, y0] = hory[i - 1]; hd += ` Q${(x0 + x) / 2} ${Math.min(y0, y) - 6} ${x} ${y}`; }
    const sneh = hory.filter(([, y]) => y < 230).map(([x, y]) => `<path d="M${x - 14} ${y + 12}q7-10 14-13q7 3 14 13q-4-3-7 1q-4-4-7 0q-4-4-7 0q-3-4-7-1z" fill="var(--dv-sneh)" opacity=".75"/>`).join('');
    const hv = [[-180, 150], [-60, 190], [60, 170], [140, 120], [230, 200], [300, 150], [350, 106], [420, 176], [470, 130], [540, 160], [640, 120], [700, 182], [760, 140], [830, 196], [900, 150], [960, 110], [1080, 170], [1180, 140], [380, 216], [610, 206], [250, 240], [800, 226], [690, 100], [560, 84]]
      .map(([x, y], i) => `<circle class="ds-hv" cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.3}" fill="var(--dv-svetlo)" style="--d:${(i % 5) * 1.3}s"/>`).join('');
    const sx = 466, sy = 198; // slnko a mesiac
    return `<div class="ds-nebo" aria-hidden="true"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><g stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="ds-obzor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--dv-oblak)" stop-opacity="0"/><stop offset="1" stop-color="var(--dv-oblak)" stop-opacity=".55"/></linearGradient></defs>
      <rect x="-1500" y="-1500" width="4000" height="1810" fill="var(--dv-nebo)"/><rect x="-1500" y="170" width="4000" height="140" fill="url(#ds-obzor)"/><g class="dv-noc">${hv}</g>
      <g class="dv-den"><circle cx="${sx}" cy="${sy}" r="19" fill="var(--sun)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="${sx}" cy="${sy}" r="27" fill="none" stroke="var(--sun)" stroke-width="5" stroke-dasharray=".1 10.5" stroke-linecap="round" opacity=".8"/></g>
      <g class="dv-noc"><path transform="translate(${sx} ${sy}) scale(.72)" d="M11 -24a26 26 0 1 0 14 44a21 21 0 0 1-14-44z" fill="var(--sun-l)" stroke="var(--ink)" stroke-width="2.5"/></g>
      <path d="${hd} V320 H-500Z" fill="var(--ds-hora)"/>${sneh}
      <g class="ds-mrak" style="--t:46s">${dedinkaVec('oblak1', { x: 150, y: 196, s: .7 })}</g><g class="ds-mrak ds-mrak2" style="--t:58s">${dedinkaVec('oblak3', { x: 790, y: 150, s: .62 })}</g><g class="ds-mrak" style="--t:64s">${dedinkaVec('oblak2', { x: 600, y: 246, s: .42 })}</g>
      ${this.balon(352, 168, .78, 0)}${this.balon(668, 186, .56, 1)}</g></svg></div>`;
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
    const L = [['var(--coral)', 'var(--sun-l)'], ['var(--violet)', 'var(--sun)'], ['var(--sky)', 'var(--sun-l)'], ['var(--dv-ruzova)', 'var(--sun)'], ['var(--sun)', 'var(--coral)'], ['#fff', 'var(--sun)'], ['var(--coral-l, #FF9E8A)', 'var(--violet)']][n % 7];
    const K = [[-11, -9, .9], [-4, -15, 1.05], [4, -10, .95], [10, -16, 1], [14, -7, .85]].map(([dx, dy, z], j) => {
      return `<path d="M${dx * .6} 0Q${dx * .8} ${dy * .5} ${dx} ${dy}" fill="none" stroke="var(--dv-lis-d)" stroke-width="1.7"/>
        <g transform="translate(${dx} ${dy}) scale(${z})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-3.6" rx="2.6" ry="3.6" transform="rotate(${a})" fill="${L[0]}" stroke-width="1.1"/>`).join('')}
        <circle r="2.1" fill="${L[1]}" stroke-width="1"/><circle cx="-.7" cy="-.7" r=".7" fill="#fff" stroke="none" opacity=".8"/></g>`; }).join('');
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)})"><ellipse cx="2" cy="1" rx="19" ry="4" fill="var(--ds-tien)" opacity=".13" stroke="none"/>
      <path d="M-14 0q-3-6 1-9q3 4-1 9zM15 0q4-6 0-9q-3 4 0 9zM-2 0q-5-5-2-10q4 3 2 10z" fill="var(--leaf)" stroke="var(--dv-lis-d)" stroke-width="1.2"/>${K}</g>`;
  },
  // cez deň motýle nad lúkou (krídla mávajú), v noci svetlušky (blikajú); pri obmedzení pohybu stoja
  motyle() {
    const M = [[dsSx(470), 452, 'var(--coral)', 'var(--sun)'], [dsSx(700), 520, 'var(--violet)', 'var(--sky-l)'], [dsSx(300), 560, 'var(--sun)', 'var(--coral)'], [dsSx(860), 430, 'var(--sky)', 'var(--sun-l)']];
    const mot = M.map(([x, y, a, b], i) => `<g transform="translate(${x.toFixed(0)} ${y})"><g class="ds-motyl" style="--d:${(i * 1.7).toFixed(1)}s;--t:${(9 + i * 2.3).toFixed(1)}s">
      <g class="ds-kr"><path d="M0 0C-4 -9 -13 -11 -12 -4C-11 0 -5 1 0 0ZM0 0C-3 5 -10 8 -9 3C-8 0 -4 0 0 0Z" fill="${a}"/><path d="M0 0C4 -9 13 -11 12 -4C11 0 5 1 0 0ZM0 0C3 5 10 8 9 3C8 0 4 0 0 0Z" fill="${a}"/>
      <circle cx="-7" cy="-5" r="1.8" fill="${b}" stroke="none"/><circle cx="7" cy="-5" r="1.8" fill="${b}" stroke="none"/></g><path d="M0 -4v7" stroke-width="2.4"/><path d="M0 -4l-2-4M0 -4l2-4" stroke-width="1" fill="none"/></g></g>`).join('');
    const sv = [[dsSx(120), 470], [dsSx(240), 520], [dsSx(380), 440], [dsSx(520), 590], [dsSx(610), 480], [dsSx(760), 560], [dsSx(880), 470], [dsSx(980), 530], [dsSx(1040), 600], [dsSx(80), 600], [dsSx(330), 610], [dsSx(800), 410]]
      .map(([x, y], i) => `<g class="ds-svet" style="--d:${((i * 0.73) % 3).toFixed(2)}s"><circle cx="${x.toFixed(0)}" cy="${y}" r="7" fill="var(--sun)" opacity=".28"/><circle cx="${x.toFixed(0)}" cy="${y}" r="2.4" fill="var(--sun-l)"/></g>`).join('');
    return `<g class="dv-den" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${mot}</g><g class="dv-noc" stroke="none">${sv}</g>`;
  },
  // vlajočky medzi lampami námestia (oblúk nad kamenným kruhom); v noci medzi nimi svietia žiarovky
  // v58: šnúra je priviazaná na stĺpoch lámp tesne pod tienidlom (lampa x ± 100, päta 418, mierka .58, tienidlo od -44), s uzlíkom; nevisí vo vzduchu
  girlanda() {
    const x0 = DS_X - 100, x1 = DS_X + 100, y0 = 391, cy = 405, F = ['var(--coral)', 'var(--sun)', 'var(--teal)', 'var(--violet)', 'var(--sky)', 'var(--dv-ruzova)'];
    const bod = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * DS_X + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0];
    let vl = '', zi = ''; const n = 13;
    for (let i = 1; i < n; i++) { const [x, y] = bod(i / n), [xa] = bod((i - .4) / n), [xb] = bod((i + .4) / n);
      vl += `<path d="M${xa.toFixed(1)} ${(y - .5).toFixed(1)}L${xb.toFixed(1)} ${(y - .5).toFixed(1)}L${x.toFixed(1)} ${(y + 14).toFixed(1)}Z" fill="${F[i % 6]}"/><path d="M${(xa + 2).toFixed(1)} ${(y + 1).toFixed(1)}L${x.toFixed(1)} ${(y + 9).toFixed(1)}" stroke="#fff" stroke-width="1.2" opacity=".55" fill="none"/>`;
      const [xz, yz] = bod((i + .5) / n); if (i < n - 1) zi += `<circle cx="${xz.toFixed(1)}" cy="${(yz + 1).toFixed(1)}" r="7" fill="var(--sun)" opacity=".35" stroke="none"/><circle cx="${xz.toFixed(1)}" cy="${(yz + 1).toFixed(1)}" r="2.8" fill="var(--sun-l)" stroke-width="1"/>`; }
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
  veci() {
    const d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null, rady = typeof Dedinka !== 'undefined' ? Dedinka.rady() : 2, v = [];
    // položené veci dieťaťa (z dát Dedinky, s farbami a zrkadlom)
    const R = dedinkaKresby.RAMCEK, polozene = Object.entries((d && d.miesta) || {}).map(([kl, [typ, zrk, volby]]) => {
      const vec = DED_VEC[typ], kres = dedKresba(typ), m = vec && kres && dedMiesto(kl, vec.sirka);
      return m && m.rad <= rady ? { kl, typ, zrk, volby, vec, kres, m } : null;
    }).filter(Boolean);
    // v58: prekážky pre zvieratká (veci, dom, hry, námestie, lampy): obdĺžnik [vľavo, vpravo, päta]
    const prek = polozene.map(({ kres, m, zrk }) => { const r = R[kres] || [-20, 0, 40]; return [zrk ? m.x - (r[0] + r[2]) * m.s : m.x + r[0] * m.s, zrk ? m.x - r[0] * m.s : m.x + (r[0] + r[2]) * m.s, m.y, kres]; });
    { const [dx, y, s] = DS_DOM; prek.push([DS_X + dx - 54 * s, DS_X + dx + 45 * s, y]); }
    this.miestaHier().forEach(m => { const r = R[m.h.id] || [-40, 0, 80]; prek.push([m.x + r[0] * m.s, m.x + (r[0] + r[2]) * m.s, m.y]); });
    prek.push([DS_X - 92, DS_X + 92, DS_STROM[1]], [DS_X - 108, DS_X - 92, 418], [DS_X + 92, DS_X + 108, 418]);
    polozene.forEach(p => {
      const { kl, typ, zrk, volby, vec, kres, m } = p;
      let telo = dedinkaVec(kres, { x: m.x, y: m.y, s: m.s, zrkadlo: !!zrk, miesto: kl, ...dedVolby(kres, volby) }), zem = dsZem(m.x, m.y, m.s, (DS_ZEM_SK[vec.sk] || 24) * (vec.sirka === 2 ? 1.35 : 1));
      const zv = this.zviera(typ, kres, m, !!zrk, kl, prek);
      if (zv) { telo = zv[0] + telo + zv[1]; if (zv[2]) zem = ''; } // zvieratko, ktoré sa prechádza, nesie svoj tieň so sebou
      v.push({ y: m.y, html: zem + DedStav.obal(kl, telo, m, typ, !!zrk) }); // 27-dedinka-stavanie.js: pri stavaní sa dá ťuknúť
    });
    v.push(...DedStav.miesta()); // pri stavaní krúžky voľných miest a zamknutý rad
    // zamknutá zem: prvý zamknutý rad má po stranách tabuľku so stromčekom (zem pribudne, keď strom vyrastie)
    if (rady < 5 && !DedStav.zap) { const r = rady + 1, [y, s, g] = DS_RADY[r];
      [-1, 1].forEach(z => v.push({ y, html: this.tuk('zem', 'Ďalšia zem: pribudne, keď strom múdrosti vyrastie', this.tabulka(DS_X + z * (g + 2.1 * DS_RADY[r][3]), y, s), ' ds-zem') })); }
    // hlavný dom
    { const [dx, y, s] = DS_DOM; v.push({ y, html: dsZem(DS_X + dx, y, s, 76) + this.tuk('dom', 'Môj domček. Vojsť dnu', dedinkaVec('domov', { x: DS_X + dx, y, s }), ' ds-dom') }); }
    v.push({ y: DS_STROM[1] + .5, html: this.girlanda() }); // vlajočky medzi lampami nad námestím
    // lampy pri námestí
    [-1, 1].forEach(z => v.push({ y: 420, html: dsZem(DS_X + z * 100, 418, .58, 14) + dedinkaVec('lampa', { x: DS_X + z * 100, y: 418, s: .58, zrkadlo: z > 0 }) }));
    // miesta hier
    this.miestaHier().forEach(m => {
      const r = S.get(rekordKluc(m.h.id), null);
      const popis = m.stav === 'stavba' ? `${m.h.n}: stavia sa, odomkne sa pri ${m.h.cena} hviezdach` : m.stav === 'spi' ? `${m.h.n} spí, kým strom vädne` : `${m.h.n}${r != null ? ', rekord ' + rekordText(m.h.id, r) : ''}. Hrať`;
      const telo = m.stav === 'stavba' ? dedinkaVec('lesenie', { x: m.x, y: m.y, s: m.s }) + this.cenovka(m.x + 30 * m.s, m.y + 2, m.h.cena) : dedinkaVec(m.h.id, { x: m.x, y: m.y, s: m.s });
      v.push({ y: m.y, html: dsZem(m.x, m.y, m.s, 58) + this.tuk('hra:' + m.h.id, popis, telo, ' ds-hra ds-' + m.stav) });
    });
    if (typeof DedCesta !== 'undefined') DedCesta.scena().forEach(x => v.push(x)); // smerovník Cesta mesiaca a čakajúca truhlička (27-dedinka-cesta.js)
    v.push({ y: DS_STROM[1], html: this.namestie() });
    return v.sort((a, b) => a.y - b.y).map(x => x.html).join('');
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
  tabulka(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2.2 / s).toFixed(2)}"><ellipse cx="4" cy="1" rx="20" ry="4" fill="var(--ink)" opacity=".14" stroke="none"/><path d="M-2 0v-30h4v30z" fill="var(--dv-drevo-d)"/>
      <rect x="-22" y="-52" width="44" height="26" rx="6" fill="var(--dv-drevo)"/><path d="M0 -31v-9M0 -38c-5 0-7-3-7-7 4 0 7 2 7 7zM0 -40c4 0 7-2 7-6-4 0-7 2-7 6z" fill="var(--leaf)"/>
      <path d="M-17 -31h34" stroke-dasharray="1 4" opacity=".5"/></g>`;
  },
  html() {
    return `<section class="ds${DedStav.zap ? ' dst-zap' : ''}" aria-label="Moja dedinka">${this.nebo()}
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 ${DS_Y0} ${DS_W} ${DS_H - DS_Y0}" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Dedinka"><g stroke-linejoin="round" stroke-linecap="round">
        ${this.krajina(this.chodniky())}<g stroke="var(--ink)" stroke-width="2.2">${this.veci()}</g></g></svg></div>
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
    const dole = suf ? sr.top + 18 : nr && nr.top > top + 40 ? nr.top : innerHeight, h = Math.max(150, Math.round(dole - top) + 2);
    const pod = Math.max(0, Math.round(innerHeight - dole)); // pod šuflíkom aj pod plávajúcou lištou (5.4) pokračuje zem, scéna ide až po spodok
    // mierka: podľa výšky, najviac 0,95 (na telefóne vidieť viac dedinky, hore pokračuje obloha); široký displej vyplní šírku. Izba má vlastný rozmer 800 × 480.
    const izba = st.view === 'izba', W = izba ? 800 : DS_W, vh = izba ? 480 : DS_H - DS_Y0, sx = sc.scrollLeft, sw = sc.scrollWidth;
    // v58: dedinka sa prispôsobí obrazovke: krajina (od obzoru y 205 po spodok 640 = 435 jednotiek) zaberie asi tri štvrtiny výšky, nad ňou je pevná obloha.
    // Telefón má strop (na šírku sa zmestí hlavný dom aj strom), tablet a počítač najviac 1,7 (veci ostanú rozumne veľké, zvyšok sa posúva prstom).
    let k = izba ? Math.min(h / vh, sc.clientWidth < 600 ? sc.clientWidth / 372 : .95) : Math.min(h * .74 / 435, sc.clientWidth < 600 ? sc.clientWidth / 372 : 1.7);
    if (k * W < sc.clientWidth) k = sc.clientWidth / W; if (izba && suf) k = Math.min(h / vh, sc.clientWidth / 560); // pri zariaďovaní izby skoro celá izba naraz (miesta sú v strede)
    sc.style.height = Math.min(h + pod, Math.round(innerHeight - top)) + 'px'; sc.style.paddingBottom = pod + 'px'; svg.style.width = Math.round(k * W) + 'px'; svg.style.height = Math.min(h, Math.round(k * vh)) + 'px';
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
    Zvuk.play('whoosh'); Prechod.spusti('Moja dedinka', () => { Hra.zrus(); Render.nova = true; render(); });
  },
  tras(el) { if (el && el.classList) { el.classList.remove('trasie'); void el.getBoundingClientRect(); el.classList.add('trasie'); } },
  klik(el) {
    if (DedStav.klik(el)) return; // stavanie (27-dedinka-stavanie.js)
    const d = el.dataset.ded;
    if (typeof DedCesta !== 'undefined' && DedCesta.klik(d)) return;
    if (d === 'strom') { Zvuk.play('pop'); Strom.ukaz(); return; }
    if (d === 'dom') { Zvuk.play('whoosh'); Prechod.spusti('Môj domček', () => { st.view = 'izba'; Render.nova = true; render(); scrollTo(0, 0); }); return; }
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
      <circle class="dv-den" cx="150" cy="44" r="16" fill="var(--sun)"/><path class="dv-noc" d="M156 28a16 16 0 1 0 8 28a13 13 0 0 1-8-28z" fill="var(--sun-l)"/>
      <path d="M0 100Q50 80 100 98T200 92V126a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="var(--dv-kopec3)"/>
      ${dedinkaVec('gulaty', { x: 52, y: 112, s: .5 })}${dedinkaVec('chalupka', { x: 132, y: 116, s: .4 })}
      <path d="M100 0v140M0 70h200" stroke-width="5" stroke="var(--dv-drevo)"/><rect x="0" y="0" width="200" height="140" rx="14" fill="none" stroke-width="3"/>
      <rect x="-14" y="138" width="228" height="14" rx="5" fill="var(--dv-drevo)"/></g>`;
    const parkety = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100 - 30} 330L${i * 120 - 160} 480" stroke-width="1.6" opacity=".35"/>`).join('');
    return `<section class="ds ds-izba${DedStav.zap ? ' dst-zap' : ''}" aria-label="Môj domček">
      <div class="ds-scena" id="ds-scena"><svg class="ds-svg" viewBox="0 0 800 480" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Izba s oknom do dedinky"><g stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <rect x="-10" y="-10" width="820" height="350" fill="var(--sun-l)"/><path d="M-10 40h820" stroke-width="2" opacity=".3"/>
        ${Array.from({ length: 16 }, (_, i) => `<circle cx="${i * 56 + 20}" cy="${i % 2 ? 150 : 250}" r="3" fill="var(--coral-l)" stroke="none"/>`).join('')}
        <path d="M-10 330H810V490H-10Z" fill="var(--dv-drevo)"/>${parkety}<path d="M-10 330H810" stroke-width="3"/>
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
    let e; try { e = this.el(); e.querySelector('.ob-n').textContent = nazov || ''; if (tiche) e.classList.add('tiche'); document.body.appendChild(e); }
    catch (x) { this.bezi = false; akcia(); return; } // test bez prehliadača
    const [tz, tr] = tiche ? [160, 200] : [620, 700];
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('zatiahni')));
    setTimeout(() => {
      try { akcia(); } finally {
        setTimeout(() => { e.classList.add('roztiahni'); e.classList.remove('zatiahni'); setTimeout(() => { e.remove(); this.bezi = false; }, tr); }, tiche ? 260 : 560); // názov ostane chvíľu na očiach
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
  if (t.hasAttribute('data-izba-spat')) { Zvuk.play('whoosh'); Prechod.spusti('Moja dedinka', () => { st.view = 'dedinka'; Render.nova = true; render(); }); return; }
  e.stopImmediatePropagation(); DedScena.klik(t);
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && DedScena.menu) { DedScena.menuPrepni(false); const b = document.querySelector('[data-ded-menu]'); if (b) b.focus(); return; } if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches && e.target.matches('[data-ded]')) { e.preventDefault(); e.stopImmediatePropagation(); DedScena.klik(e.target); } }, true);
try { window.addEventListener('resize', () => { if (st.view === 'dedinka' || st.view === 'izba') DedScena.rozmer(); }); } catch (e) { /* test bez prehliadača */ }

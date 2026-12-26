/* Zvuky 5.18: dielňa na zvuky. Jeden rukopis pre celú appku: drevo, papier, kalimba, struna, píšťalka, voda a hlina, všetko v C dur (päťtónová
   stupnica C D E G A), aby zvuky ladili cez seba aj s hudbou Dedinky.
   Zvuk sa raz „nakreslí“ do poľa vzoriek (čistý výpočet, pár milisekúnd) a potom sa už len prehráva, preto je časté ťukanie lacné.
   Recept: ZvukDielna.pridaj('krtko-ok', dĺžka v s, úroveň, { nastavenia }, (p, k) => { p.drevo(0, 520); … });
   k je číslo obmeny (alebo stupňa). Zoznam zvukov a kde znejú: zdroj/zvuky.md. Prehrávanie je v 02-zaklad-zvuk-hlas-efekty.js, sady hier v 02b-zvuky-hier.js. */
const ZvukDielna = (() => {
  const SR = 32000, PI2 = Math.PI * 2, R = Object.create(null);
  const N = { G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760, C7: 2093 };
  // Hlasitosť podľa úlohy zvuku (efektívna hodnota nad 500 Hz, teda to, čo zahrá aj malý reproduktor telefónu).
  const UROVEN = { sum: .028, tuk: .052, bezny: .09, sprava: .122, oslava: .132 };

  class Platno {
    constructor(dl, semeno) { this.n = Math.ceil(dl * SR); this.d = new Float32Array(this.n); this.s = semeno % 2147483646 + 1; }
    r() { return (this.s = this.s * 16807 % 2147483647) / 2147483647; }
    // okolo hodnoty x, najviac o podiel k
    o(x, k = .04) { return x * (1 + (this.r() * 2 - 1) * k); }
    // znejúce teleso: zoznam vlastných tónov [násobok, sila, dĺžka]; tau je čas útlmu základného tónu
    mody(t, f, v, tau, M, nabeh = .0012) {
      const a0 = Math.floor(t * SR), na = Math.max(1, nabeh * SR);
      for (const [k, s, kt] of M) {
        const w = PI2 * f * k / SR; if (w > 2.4) continue;
        const r = Math.exp(-1 / (tau * kt * SR)), c = 2 * r * Math.cos(w), r2 = r * r, n = Math.min(this.n - a0, Math.ceil(tau * kt * 8 * SR));
        let y1 = -Math.sin(w) / r * v * s, y2 = -Math.sin(2 * w) / r2 * v * s; // začína v nule, bez lupnutia
        for (let i = 0; i < n; i++) { const y = c * y1 - r2 * y2; y2 = y1; y1 = y; this.d[a0 + i] += i < na ? y * i / na : y; }
      }
    }
    // šum cez pásmový filter, ktorý sa posúva z f1 na f2. tvar: 'uder' (hneď a preč) alebo 'vlna' (nabehne a zhasne)
    sum(t, d, v, f1, f2 = f1, q = 1, tvar = 'uder') {
      const a0 = Math.floor(t * SR), n = Math.min(this.n - a0, Math.floor(d * SR)); let lo = 0, ba = 0;
      for (let i = 0; i < n; i++) {
        const x = i / (d * SR), f = f1 * Math.pow(f2 / f1, x), g = 2 * Math.sin(Math.min(.24, f / SR) * Math.PI), hi = this.r() * 2 - 1 - lo - ba / q;
        ba += g * hi; lo += g * ba;
        const e = tvar === 'vlna' ? Math.sin(Math.PI * Math.pow(x, .7)) ** 2 : Math.min(1, i / 24) * Math.exp(-5.5 * x) * (1 - x);
        this.d[a0 + i] += ba * e * v;
      }
    }
    // zrniečka: praskanie papiera, šuchot lístia, sypanie hliny
    zrnka(t, d, v, f1, f2, pocet, tau = .0016) {
      for (let i = 0; i < pocet; i++) { const x = (i + this.r()) / pocet; this.mody(t + x * d, f1 + (f2 - f1) * this.r(), v * (.3 + .7 * this.r()) * Math.sin(Math.PI * (.12 + .82 * x)), tau * (.6 + this.r()), [[1, 1, 1], [1.73, .5, .7]], .0004); }
    }
    // spievaný alebo pískaný tón: fn(podiel, sekundy) vráti výšku, harm sú sily alikvót
    ton(t, d, fn, v, harm = [1, .25, .08], nabeh = .02, doznenie = .06) {
      const a0 = Math.floor(t * SR), n = Math.min(this.n - a0, Math.floor(d * SR)), na = nabeh * SR, nd = doznenie * SR; let f = 0;
      for (let i = 0; i < n; i++) {
        f += PI2 * (typeof fn === 'function' ? fn(i / n, i / SR) : fn) / SR; let y = 0;
        for (let h = 0; h < harm.length; h++) y += harm[h] * Math.sin(f * (h + 1));
        this.d[a0 + i] += y * v * Math.min(1, i / na) * Math.min(1, (n - i) / nd);
      }
    }
    // --- nástroje ---
    // kalimba: jazýček s teplým základom, tlmeným kovovým nádychom a drevenou skrinkou
    kal(t, f, v = 1, tau = .24) {
      this.mody(t, f, v * .72, tau, [[1, 1, 1], [2, .13, .5], [5.42, .07, .1]]); this.mody(t, f * 1.0022, v * .3, tau * 1.3, [[1, 1, 1]]);
      this.mody(t, 268, v * .22, .022, [[1, 1, 1], [2.31, .5, .6]]); this.sum(t, .01, v * .3, 2300, 1500, 1.4);
    }
    // marimba: drevená doštička ladená do stupnice, mäkká palička
    mar(t, f, v = 1, tau = .1) { this.mody(t, f, v * .9, tau, [[1, 1, 1], [3.93, .2, .22], [9.4, .04, .08]], .0018); this.sum(t, .014, v * .35, 1500, 900, 1.1); }
    // drievko: krátke suché ťuknutie bez jasnej výšky
    drevo(t, f, v = 1, tau = .012) { this.mody(t, f, v * .7, tau, [[1, 1, 1], [1.52, .55, .75], [2.36, .32, .5], [3.71, .13, .3]], .0007); this.sum(t, .006, v * .35, 2600, 2000, 1.3); }
    // mäkký úder: brucho zvuku je nízko, ale „koža“ okolo 600 Hz ho nesie aj z telefónu
    buch(t, v = 1, f = 120, koza = 620) { this.ton(t, .16, x => f * (1 + 1.3 * Math.exp(-x * 9)), v * .3, [1, .35, .15], .002, .13); this.mody(t, koza, v * .62, .016, [[1, 1, 1], [1.62, .5, .7]]); this.sum(t, .03, v * .4, 900, 420, .8); }
    // struna brnknutá prstom (pizzicato)
    str(t, f, v = 1, tau = .16, jas = .5) {
      const m1 = .5 + jas * .5, a0 = Math.floor(t * SR), P = SR / f - (1 - m1) / m1, L = Math.floor(P), z = P - L, b = new Float32Array(L + 1), n = Math.min(this.n - a0, Math.floor(tau * 7 * SR)), g = Math.exp(-P / (tau * SR)); let m = 0, pr = 0; // dĺžka slučky je opravená o oneskorenie filtra, inak by struna znela nízko
      for (let i = 0; i < b.length; i++) { m += (this.r() * 2 - 1 - m) * (.25 + .6 * jas); b[i] = m; } let s = 0; for (const x of b) s += x; s /= b.length; for (let i = 0; i < b.length; i++) b[i] -= s;
      for (let i = 0, j = 0; i < n; i++) { const a = b[j], c = b[(j + 1) % b.length], y = a * z + c * (1 - z); pr = y * m1 + pr * (1 - m1); b[j] = pr * g; j = (j + 1) % b.length; this.d[a0 + i] += y * v * 1.7 * Math.min(1, i / 20); }
    }
    // drevená píšťalka s dychom
    pis(t, f, d, v = 1, f2 = f, vib = .006) { this.ton(t, d, (x, s) => f * Math.pow(f2 / f, x) * (1 + vib * Math.sin(s * 34) * Math.min(1, x * 3)), v * .6, [1, .16, .1, .03], .022, Math.min(.09, d * .5)); this.sum(t, d, v * .1, f * 2, f2 * 2, 2.5, 'vlna'); }
    // bublina alebo kvapka: tón, ktorý sa pri doznievaní dvíha
    kvapka(t, f, v = 1, tau = .035, dvih = 1.2) { this.ton(t, tau * 5, x => f * (1 + dvih * x * x + dvih * .35 * x), v * .8, [1, .12], .0025, tau * 4.8); }
    // sklo a zvonček, mäkko, bez ostrých výšok
    sklo(t, f, v = 1, tau = .16) { this.mody(t, f, v * .7, tau, [[1, 1, 1], [2.76, .16, .4], [5.4, .03, .2]], .002); }
    papier(t, d, v = 1, f1 = 1500, f2 = 3800) { this.sum(t, d, v * .8, f1, f2, .9, 'vlna'); this.zrnka(t, d, v * .35, f1 * 1.2, f2 * 1.3, Math.ceil(d * 90)); }
    listie(t, d, v = 1) { this.sum(t, d, v * .35, 2400, 3900, .8, 'vlna'); this.zrnka(t, d, v * .5, 1900, 5200, Math.ceil(d * 120), .0022); }
    hlina(t, d, v = 1) { this.sum(t, d, v * .8, 620, 340, .7); this.zrnka(t, d * 1.6, v * .5, 480, 1700, Math.ceil(d * 110), .003); }
    // melódia: [čas, tón, sila]
    hraj(nastroj, noty, v = 1, tau) { for (const [t, f, s = 1] of noty) this[nastroj](t, f, v * s, tau); }
  }

  // nastavenia: v = koľko obmien, stup = obmeny sú stupne stúpajúce po sebe, lad = o koľko sa smie zakaždým pohnúť výška,
  // drobny = pri tlačenici sa vynechá, oslava = dve cez seba nie, zaklad = zvuk, ktorý ho zastúpi na iPhone v režime súborov
  function pridaj(meno, dl, uroven, nast, kresba) { R[meno] = Object.assign({ v: 1, lad: 0, bufy: [], posl: -1 }, nast, { meno, dl, uroven, kresba }); }

  // nakreslí jednu obmenu a vyrovná ju: hlasitosť podľa toho, čo zahrá telefón, špička najviac .8
  function kresli(meno, k = 0) {
    const z = R[meno]; let sem = 7 + k * 911; for (const c of meno) sem = (sem * 31 + c.charCodeAt(0)) % 2147483000;
    const p = new Platno(z.dl, sem); z.kresba(p, k);
    const d = p.d, n = d.length, okno = SR * .1 | 0, krok = okno >> 1, a = Math.exp(-PI2 * 500 / SR);
    let x1 = 0, y1 = 0, naj = 1e-9, spic = 1e-9, s = 0, s1 = 0;
    for (let i = 0; i < n; i++) {
      const y = a * (y1 + d[i] - x1); x1 = d[i]; y1 = y; s += y * y; const ab = Math.abs(d[i]); if (ab > spic) spic = ab;
      if ((i + 1) % krok === 0) { naj = Math.max(naj, s + s1); s1 = s; s = 0; }
    }
    naj = Math.max(naj, s + s1);
    const g = Math.min(UROVEN[z.uroven] / Math.sqrt(naj / okno), .8 / spic), kon = Math.min(n * .22, SR * .22) | 0;
    for (let i = 0; i < n; i++) d[i] *= g * (i >= n - kon ? (n - i) / kon : 1);
    return d;
  }
  return { SR, N, R, UROVEN, pridaj, kresli };
})();

/* Základné zvuky appky: rovnaká úloha a miesto ako v 5.17, nový charakter */
(() => {
  const { N, pridaj: P } = ZvukDielna, { C5, D5, E5, G5, A5, C6, D6, E6, G6, A6, C7 } = N;
  // Ťuk: bruško prsta na drevenej škatuľke. Štyri obmeny, skoro bez výšky, aby neunavoval.
  P('tap', .1, 'tuk', { v: 4, lad: .05, drobny: 1 }, (p, k) => { p.drevo(0, [640, 700, 610, 740][k], 1, .013); p.mody(0, 330, .5, .014, [[1, 1, 1]]); });
  P('tick', .07, 'sum', { v: 3, lad: .04, drobny: 1 }, (p, k) => p.drevo(0, [1320, 1480, 1240][k], 1, .006));
  // Plod: šťavnaté puk a krátke brnknutie
  P('pop', .32, 'bezny', { v: 3, lad: .03, drobny: 1 }, (p, k) => { p.kvapka(0, [430, 470, 400][k], 1, .026, 1.5); p.str(.045, [G5, A5, E5][k], .32, .05, .3); });
  // Odraz: brnknuté pravítko na hrane stola, ktoré sa rozkmitá nahor
  P('boing', .5, 'bezny', { v: 2, lad: .03 }, (p, k) => { p.drevo(0, 520, .5); p.ton(0, .42, (x, s) => (k ? 235 : 215) * (1 + .75 * x) * (1 + .11 * Math.exp(-x * 3) * Math.sin(s * 118)), .8, [1, .7, .5, .3, .16], .003, .38); });
  // Strana: list knihy sa prehne a dosadne
  P('whoosh', .4, 'bezny', { v: 3, lad: .05, drobny: 1 }, (p, k) => { p.papier(0, .25 + k * .02, 1, 900, 3000); p.sum(.24 + k * .02, .05, .6, 1100, 600, .8); p.drevo(.245 + k * .02, 480, .2); });
  P('listok', .36, 'bezny', { v: 2, lad: .04 }, p => { p.papier(0, .2, 1, 1600, 4200); p.zrnka(.03, .16, 1, 2200, 5200, 26, .0012); p.sum(.2, .06, .7, 2600, 1100, .9); });
  // Začiatok: odtrhnutý lístok a dve noty, ktoré sa pýtajú „tak čo, ideme?“
  P('start', 1.05, 'sprava', {}, p => { p.papier(0, .17, .5, 1600, 4000); p.zrnka(.02, .14, .4, 2200, 5000, 20, .0012); p.mar(.19, G5, .5, .09); p.kal(.19, G5, .55, .16); p.kal(.31, C6, .9, .22); p.str(.31, C5, .3, .14, .3); });
  // Správne: kalimba G a C, pod ňou drevená doštička. Hovorí „tak je!“
  P('ok', 1.05, 'sprava', { v: 3 }, (p, k) => { p.mar(0, G5, .55, .08); p.kal(0, G5, .7, .15); p.kal(.1, C6, 1, .22); p.mar(.1, C5, .45, .11); p.kal(.19, [E6, G6, E6][k], [.28, .24, 0][k], .16); });
  // Body: korálik spadne do drevenej misky, každý ďalší o stupeň vyššie
  P('coin', .55, 'bezny', { v: 6, stup: 1, drobny: 1 }, (p, k) => { const f = [G5, A5, C6, D6, E6, G6][k]; p.drevo(0, 900 + k * 70, .5, .008); p.kal(.008, f, .9, .12); p.drevo(.075, 1050 + k * 70, .16, .006); });
  // Skús znova: drevená skrinka povie „uh-oh“. Žiadny bzučiak.
  P('bad', .55, 'bezny', { v: 2 }, (p, k) => { p.mar(0, E5, .7, .06); p.ton(.0, .1, x => 640 - 40 * x, .16, [1, .2], .012, .06); p.mar(.15, k ? D5 : C5, .8, .08); p.ton(.15, .2, x => (k ? 575 : 512) * (1 - .1 * x), .22, [1, .2], .015, .14); p.drevo(.27, 420, .12); });
  // Hviezda: sklenená guľôčka, po sebe idúce stúpajú
  P('star', .75, 'bezny', { v: 6, stup: 1, drobny: 1 }, (p, k) => { const f = [C6, D6, E6, G6, A6, C7][k]; p.kal(0, f, .75, .16); p.sklo(.05, f, .4, .16); p.sklo(.11, f * 1.5 > 3000 ? f : f * 1.5, .22, .14); p.kal(0, f / 2, .3, .12); });
  // Fanfára (za ňou húkne Múdra, to pridáva 02-…): marimba beží hore schodmi, kalimba ju dobehne, dolu to drží struna
  P('win', 1.5, 'oslava', { oslava: 1, zaklad: 'win' }, p => {
    p.hraj('mar', [[0, C5], [.1, E5], [.2, G5], [.3, C6], [.4, E6, .8]], .7, .1); p.hraj('str', [[0, C5 / 2], [.2, G5 / 2], [.4, C5]], .5, .22);
    p.hraj('kal', [[.4, C6, .8], [.4, E5, .5], [.4, G5, .5], [.52, G6, .4]], .8, .3); p.zrnka(.4, .3, .12, 3000, 5000, 12);
  });
  // Srdiečko: tu-dum a dva teplé tóny
  P('heart', .8, 'bezny', { v: 2 }, (p, k) => { p.buch(0, .35, 150, 560); p.buch(.13, .25, 135, 520); p.kal(.05, [E5, G5][k], .7, .2); p.kal(.18, [G5, C6][k], .8, .24); });
  P('bum', .4, 'bezny', { v: 2, lad: .04 }, (p, k) => { p.buch(0, 1, k ? 118 : 128, 560); p.drevo(.05, 470, .35); p.drevo(.11, 540, .2); p.drevo(.16, 600, .1); });
  // Opakuj po mne: štyri tóny ďaleko od seba a každý z iného materiálu (doštička, struna, píšťalka, sklo)
  P('ton0', .75, 'sprava', {}, p => { p.mar(0, C5, 1, .17); p.drevo(0, 520, .3); });
  P('ton1', .75, 'sprava', {}, p => { p.str(0, E5, .9, .16, .75); p.kal(0, E5, .35, .16); });
  P('ton2', .6, 'sprava', {}, p => p.pis(0, G5, .4, 1));
  P('ton3', .85, 'sprava', {}, p => { p.sklo(0, C6, 1, .19); p.sklo(0, C6 * 2, .22, .12); p.kal(0, C6, .3, .16); });
  // Odomknutie: kľúčik potiahne hraciu skrinku a tá zahrá tri tóny
  P('cink', 1.15, 'sprava', {}, p => { [0, .035, .07].forEach(t => p.drevo(t, 1500, .22, .004)); p.hraj('sklo', [[.12, E6], [.2, G6], [.29, C7, .8]], .7, .2); p.hraj('kal', [[.12, E5], [.2, G5], [.29, C6]], .55, .22); });
  // Séria: vietor v lístí a štyri kroky nahor
  P('seria', 1.6, 'oslava', { oslava: 1 }, p => { p.listie(0, .42, .8); p.hraj('mar', [[.12, C5], [.25, E5], [.38, G5]], .8, .1); p.hraj('kal', [[.12, C5, .6], [.25, E5, .7], [.38, G5, .8], [.52, C6, 1]], .8, .28); p.str(.52, C5, .5, .24); p.sklo(.6, E6, .25, .2); });
  // Strom rastie: drevo sa natiahne, vyrazí púčik, list sa rozvinie
  P('rast', 1.6, 'sprava', {}, p => { p.ton(0, .36, (x, s) => 190 + 210 * x * x + 9 * Math.sin(s * 95), .22, [1, .8, .7, .45, .3], .06, .06); [.05, .13, .2, .26].forEach((t, i) => p.drevo(t, 460 + i * 90, .25)); p.kvapka(.38, 430, .8, .026, 1.5); p.listie(.46, .34, .55); p.kal(.52, E5, .7, .24); p.kal(.7, A5, .85, .3); p.sklo(.8, E6, .16, .2); });
  // Pečiatka: drevená rukoväť, guma na papieri, stôl
  P('dopad1', .32, 'sprava', { v: 2, lad: .03 }, p => { p.buch(0, 1, 125, 540); p.sum(0, .05, .5, 1900, 800, .8); p.drevo(.012, 760, .3); p.papier(.07, .1, .1, 1800, 2600); });
  P('dopad2', .8, 'sprava', {}, p => { p.buch(0, 1, 112, 500); p.sum(0, .06, .5, 1700, 700, .8); p.drevo(.012, 690, .35); p.mar(.05, C5, .55, .13); p.kal(.05, G5, .3, .18); });
  // Zámok: visiaci zámok na drevených dvierkach, cvak-cvak
  P('zamok', .22, 'tuk', { v: 2, lad: .02 }, p => { for (const [t, v] of [[0, 1], [.075, .75]]) { p.mody(t, 1650, .5 * v, .008, [[1, 1, 1], [1.83, .5, .6], [2.9, .2, .4]]); p.drevo(t + .004, 560, .7 * v); } });
  P('okno', .5, 'tuk', { drobny: 1 }, p => { p.drevo(0, 520, .7); p.drevo(.045, 690, .4); p.kal(.05, G5, .35, .1); p.kal(.12, C6, .3, .1); });
  P('zavri', .4, 'tuk', { drobny: 1 }, p => { p.kal(0, G5, .3, .08); p.drevo(.05, 600, .5); p.drevo(.1, 450, .8); });
  P('karta', .14, 'tuk', { v: 3, lad: .04, drobny: 1 }, (p, k) => { p.sum(0, .045, 1, 1700 + k * 200, 3600, .9, 'vlna'); p.drevo(.036, 820 + k * 60, .5, .007); });
  P('iskra', .6, 'tuk', { v: 3, drobny: 1 }, (p, k) => { p.sklo(0, [E6, G6, A6][k], .8, .13); p.sklo(.06, [G6, A6, C7][k], .4, .12); });
  P('oslava-mala', .85, 'sprava', {}, p => { p.hraj('mar', [[0, C5], [.08, E5], [.16, G5]], .6, .08); p.hraj('kal', [[0, C6, .6], [.08, E6, .6], [.16, G6, .7]], .7, .16); });
  P('oslava-stredna', 1.35, 'oslava', { oslava: 1 }, p => { p.buch(0, .9, 118, 520); p.sum(0, .05, .4, 1800, 800, .8); p.hraj('mar', [[.18, E5], [.28, G5], [.38, C6]], .7, .1); p.hraj('kal', [[.18, E5], [.28, G5], [.38, C6, 1.1]], .7, .28); p.str(.38, C5, .4, .22); });
  P('oslava-velka', 1.7, 'oslava', { oslava: 1 }, p => {
    p.hraj('mar', [[0, G5], [.09, C6], [.18, E6], [.3, C6], [.39, E6], [.48, G6, .8]], .65, .1); p.hraj('str', [[0, C5 / 2], [.3, G5 / 2], [.48, C5]], .5, .24);
    p.hraj('kal', [[.48, C6], [.48, E5, .6], [.6, G5, .6], [.7, E6, .5]], .8, .32); p.zrnka(.5, .4, .12, 3000, 5000, 16);
  });
})();

/* Cesta mesiaca 5.25: úlohy a príbeh pre všetky deti, Pro cesta pre Svetom X. Kroky, zastávky a staršie mesiace sú v 25-dedinka-data.js (d.cesta), obrazovka
   v 27-dedinka-cesta.js, krajiny 12 mesiacov v 27b-dedinka-cesta-noc.js, štýly 79c-x-cesta.css.
   Ukladanie: XCesta = počítadlá dneška (d) a týždňa (t), zaplatené úlohy (o), prečítané kapitoly (pribeh); XVeci.pro = vyzdvihnuté Pro zastávky (maska 15 bitov).
   Úloha sa zaplatí len raz: jej kľúč (deň-úloha) je v XCesta.o aj pri krokoch v d.cesta.ud, dvojitú platbu z dvoch zariadení vráti Zluc.dedinka (25). */

// ---------- druhy úloh ----------
// n: text podľa cieľa, c: cieľ [mladší, starší], ik: ikona, kam: kam vedie ťuknutie, od: koľko hviezd treba, aby mala odomknuté hry
// h: postup zo stavu, ktorý sa aj tak ukladá do účtu (témy, dni, misie, angličtina); bez h sa počíta z udalostí
const cestaKrat = (n, a, b, c) => n + ' ' + (n === 1 ? a : n < 5 ? b : c);
const CESTA_OBL = { priroda: 'Príroda a vesmír', ludia: 'Ľudia a život', svet: 'Svet a dejiny', veda: 'Veda a technika' };
const cestaObl = id => ({ id, ik: SK_IKN[id], n: () => `Prečítaj tému: ${CESTA_OBL[id]}`, c: [1, 1], kam: 'temy', h: o => o.temy.filter(t => (skupinaKat(t.k) || {}).id === id).length });
const CESTA_DENNE = [
  [ // čítanie
    { id: 'tema', ik: 'domov', n: () => 'Zvládni tému dňa', c: [1, 1], kam: 'domov', h: o => +(st.kedy[Tyzden.temaDna(o.dnes)] === o.dnes) },
    cestaObl('priroda'), { id: 'temy2', ik: 'temy', n: () => 'Prečítaj 2 rôzne témy', c: [2, 2], kam: 'temy', h: o => o.temy.length },
    cestaObl('ludia'), cestaObl('svet'), { id: 'spravne', ik: 'terc', n: c => 'Zbieraj: ' + cestaKrat(c, 'správna odpoveď', 'správne odpovede', 'správnych odpovedí'), c: [3, 5], kam: 'temy' }, cestaObl('veda'),
  ],
  [ // hry a kvízy
    { id: 'hra', ik: 'hry', n: () => 'Zahraj si hru', c: [1, 1], kam: 'hry', od: 200 }, { id: 'sova', ik: 'hry', n: () => 'Zalietaj si s Múdrou', c: [1, 1], kam: 'hry', od: 300 },
    { id: 'kviz', ik: 'blesk', n: () => 'Zahraj si kvíz', c: [1, 1], kam: 'objavuj' }, { id: 'hry2', ik: 'hry', n: () => 'Zahraj 2 rôzne hry', c: [2, 2], kam: 'hry', od: 300 },
    { id: 'zvieromix', ik: 'hry', n: () => 'Zahraj si Zvieromix', c: [1, 1], kam: 'hry', od: 360 },
  ],
  [ // Dedinka, angličtina, misie, strom, objavovanie
    { id: 'dedinka', ik: 'dedinka', n: () => 'Postav alebo presuň vec v Dedinke', c: [1, 1], kam: 'dedinka' }, { id: 'ang', ik: 'bublina', n: () => 'Zahraj si kvíz z angličtiny', c: [1, 1], kam: 'anglictina', h: o => o.ang.length },
    { id: 'misia', ik: 'kompas', n: () => 'Splň dnešnú misiu', c: [1, 1], kam: 'misia', h: o => o.misie.length }, { id: 'pas', ik: 'odznak', n: () => 'Pozri si Pas objaviteľa', c: [1, 1], kam: 'odznaky' },
    { id: 'strom', ik: 'strom', n: () => 'Polej strom múdrosti', c: [1, 1], kam: 'domov', h: o => o.dni.length }, { id: 'izba', ik: 'domov', n: () => 'Navštív izbičku v Dedinke', c: [1, 1], kam: 'dedinka' },
  ],
];
const CESTA_TYZDENNE = [
  [
    { id: 'dna3', ik: 'domov', n: () => 'Zvládni tému dňa v 3 dňoch', c: [3, 3], kam: 'domov', kroky: 15, kluce: 'td' }, { id: 'temy5', ik: 'temy', n: c => `Prečítaj ${cestaKrat(c, 'tému', 'rôzne témy', 'rôznych tém')}`, c: [4, 6], kam: 'temy', kroky: 15, h: o => o.temy.length },
    { id: 'oblasti', ik: 'mapa', n: () => 'Prečítaj témy z 3 oblastí', c: [3, 3], kam: 'temy', kroky: 15, h: o => new Set(o.temy.map(t => (skupinaKat(t.k) || {}).id).filter(Boolean)).size }, { id: 'spravne20', ik: 'terc', n: c => 'Zbieraj: ' + cestaKrat(c, 'správna odpoveď', 'správne odpovede', 'správnych odpovedí'), c: [15, 25], kam: 'temy', kroky: 15 },
  ],
  [
    { id: 'hry3', ik: 'hry', n: () => 'Zahraj 3 rôzne hry', c: [3, 3], kam: 'hry', kroky: 10, od: 360, h: o => o.hry.length }, { id: 'kvizy2', ik: 'blesk', n: () => 'Zahraj 2 kvízy', c: [2, 2], kam: 'objavuj', kroky: 10 },
    { id: 'hraj3', ik: 'hry', n: () => 'Hraj sa v 3 dňoch', c: [3, 3], kam: 'hry', kroky: 10, od: 200, kluce: 'hd' }, { id: 'bezchyby', ik: 'pohar', n: () => 'Prejdi kvíz témy bez chyby', c: [1, 1], kam: 'temy', kroky: 10 },
  ],
  [
    { id: 'stavaj3', ik: 'dedinka', n: () => 'Postav alebo presuň 3 veci v Dedinke', c: [3, 3], kam: 'dedinka', kroky: 10 }, { id: 'misie2', ik: 'kompas', n: () => 'Splň 2 misie', c: [2, 2], kam: 'misia', kroky: 15, h: o => o.misie.length },
    { id: 'dni4', ik: 'strom', n: () => 'Polej strom v 4 dňoch', c: [4, 4], kam: 'domov', kroky: 15, h: o => o.dni.length }, { id: 'ang2', ik: 'bublina', n: () => 'Zahraj 2 kvízy z angličtiny', c: [2, 2], kam: 'anglictina', kroky: 10, h: o => o.ang.length },
  ],
];
const CESTA_KROKY_DEN = 3; // za dennú úlohu; týždenná má svoje (spolu asi ako stará trojica, aby cesta nešla rýchlejšie bez učenia)

const CestaUlohy = {
  // poradie druhov v jednom rade: pre každé dieťa iné, ale na každom jeho zariadení rovnaké; druh sa vráti až po celom kole (5 až 7 dní, 4 týždne)
  poradie(n, slovo) {
    let h = 2166136261; for (const z of String(st.dietaId || 'x') + '|' + slovo) h = Math.imul(h ^ z.charCodeAt(0), 16777619) >>> 0;
    const r = () => { h = (h + 0x6D2B79F5) >>> 0; let t = Math.imul(h ^ (h >>> 15), h | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
  },
  cisloDna: dt => Math.round(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 864e5), // kalendárny deň, letný čas ho neposunie
  obdobie(typ, dt) { return typ === 't' ? Dedinka.tyzden(dt) : key(dt); },
  // počítadlá obdobia; staré sa rátajú ako prázdne
  pocty(typ, dt) { const c = XCesta.daj(), o = this.obdobie(typ, dt); return typ === 't' ? (c.tyz === o ? c.t : {}) : c.den === o ? c.d : {}; },
  zapis(typ, dt, f) { const o = this.obdobie(typ, dt); XCesta.zmen(c => { const [k, p] = typ === 't' ? ['tyz', 't'] : ['den', 'd']; if (c[k] !== o) { c[k] = o; c[p] = {}; } f(c[p]); }); },
  // vybrané úlohy obdobia: z každého radu jedna. Kto ešte nemá odomknuté hry, dostane namiesto hry kvíz; voľba ostane na celé obdobie (značka 'z'), aj keď sa hry medzitým odomknú
  vyber(typ, dt = new Date()) {
    const rady = typ === 't' ? CESTA_TYZDENNE : CESTA_DENNE, i = typ === 't' ? Math.floor((this.cisloDna(dt) + 3) / 7) : this.cisloDna(dt), pc = this.pocty(typ, dt);
    return rady.map((r, k) => {
      const u = r[this.poradie(r.length, typ + k)[i % r.length]]; if (!u.od || (!pc.z && st.body >= u.od)) return u;
      this.oznac(typ, dt); const bez = r.filter(x => !x.od); return bez[i % bez.length];
    });
  },
  oznac(typ, dt) { const k = st.dietaId + typ + this.obdobie(typ, dt); if (!st.dietaId || this._z === k || this.pocty(typ, dt).z) return; if (this._zz && this._zz.has(k)) return; (this._zz = this._zz || new Set()).add(k); this.zapis(typ, dt, p => { p.z = 1; }); },
  ciel: u => u.c[st.vek === 'starsi' ? 1 : 0],
  // čo dieťa v období urobilo podľa stavu v účte
  udaje(typ, dt) {
    const od = this.obdobie(typ, dt), dnes = key(dt), v = d => typeof d === 'string' && d >= od && d <= dnes, ul = Dedinka.d && Dedinka.id === st.dietaId && Dedinka.d.cesta.ul;
    return { dnes, temy: Object.keys(st.kedy || {}).filter(id => v(st.kedy[id])).map(byId).filter(t => t && t.k !== 'anglictina'), dni: (st.dni || []).filter(v), ang: Object.keys(Ang.data().dni).filter(v),
      misie: Object.values(Misie.data().hotove).filter(x => x && v(x.kedy)).map(x => x.kedy), hry: ul && ul.t === od ? ul.hry : [] };
  },
  kluc(typ, u, dt) { return this.obdobie(typ, dt) + '-' + u.id; },
  zaplatene(kluc) { const d = Dedinka.d && Dedinka.id === st.dietaId ? Dedinka.d : null; return !!(d && d.cesta.ud && d.cesta.ud[kluc]) || XCesta.daj().o.includes(kluc); },
  // { ...úloha, n, ciel, kroky, postup, hotovo }
  zoznam(typ, dt = new Date()) {
    if (!st.dietaId) return []; const vyb = this.vyber(typ, dt), o = this.udaje(typ, dt), pc = this.pocty(typ, dt);
    return vyb.map(u => {
      const ciel = this.ciel(u), k = this.kluc(typ, u, dt), hotovo = this.zaplatene(k), z = u.kluce || (u.id === 'hry2' || u.id === 'hry3' ? 'h-' : ''), ev = z ? Object.keys(pc).filter(x => x.startsWith(z)).length : pc[u.id] || 0;
      return { id: u.id, ik: u.ik, kam: u.kam, n: u.n(ciel), ciel, kroky: u.kroky || CESTA_KROKY_DEN, kluc: k, hotovo, postup: hotovo ? ciel : Math.min(ciel, Math.max(ev, u.h ? u.h(o) : 0)) };
    });
  },
  denne(dt) { return this.zoznam('d', dt); },
  tyzdenne(dt) { return this.zoznam('t', dt); },
  // zaplatí všetko, čo je hotové a ešte nezaplatené; vráti nové
  prepocitaj(dt = new Date()) {
    const nove = []; if (!st.dietaId || Precvic.teraz()) return nove; const d = Dedinka.ziskaj(); if (!d) return nove; // Dedinka sa ešte nenačítala: počítadlá počkajú
    Dedinka.obnov(true);
    for (const u of [...this.denne(dt), ...(Dedinka.staryTyzden() ? [] : this.tyzdenne(dt))]) {
      if (u.hotovo || u.postup < u.ciel) continue;
      d.cesta.ud = { ...(d.cesta.ud || {}), [u.kluc]: d.cesta.mes + '_' + u.kroky }; d.cesta.kroky = Math.min(1e5, d.cesta.kroky + u.kroky);
      XCesta.zmen(c => { c.o.push(u.kluc); }); nove.push(u);
    }
    if (nove.length) { Dedinka.uloz(); this.hlasky.push(...nove); }
    return nove;
  },
  // hláška počká, kým dieťa dočíta, dohrá alebo doje; viac úloh naraz = jedna hláška
  hlasky: [],
  ohlas() {
    if (!this.hlasky.length || st.faza !== 'appka' || st.flow || st.hra || st.auto || st.ang || st.misia) return; if (typeof Spat === 'object' && typeof document.querySelectorAll === 'function') try { if (Spat.okno()) return; } catch (e) { return; }
    const v = this.hlasky, k = v.reduce((a, u) => a + u.kroky, 0); this.hlasky = [];
    try { Zvuk.play('oslava-mala'); toast(v.length === 1 ? `Úloha splnená: ${v[0].n}. +${krokyText(k)}` : `Splnené úlohy: ${v.length}. +${krokyText(k)} na ceste`); } catch (e) { /* test bez prehliadača */ }
  },
  // ---------- udalosti ----------
  pridaj(id, n = 1, dt = new Date()) { // pripočíta k vybranej úlohe s týmto druhom; čo dnes ani tento týždeň vybrané nie je, sa neukladá
    if (!st.dietaId || !(n > 0)) return; for (const typ of ['d', 't']) { const u = this.vyber(typ, dt).find(x => x.id === id); if (u && !this.zaplatene(this.kluc(typ, u, dt))) this.zapis(typ, dt, p => { p[id] = Math.min(this.ciel(u), (p[id] || 0) + n); }); }
  },
  pridajKluc(id, k, dt = new Date()) { // rôzne hry a rôzne dni: každý kľúč sa ráta raz, aj z dvoch zariadení
    for (const typ of ['d', 't']) { const u = this.vyber(typ, dt).find(x => x.id === id); if (!u) continue; const z = u.kluce || 'h-', p = this.pocty(typ, dt); if (!p[z + k] && Object.keys(p).filter(x => x.startsWith(z)).length < this.ciel(u)) this.zapis(typ, dt, q => { q[z + k] = 1; }); }
  },
  poHre(id, dt = new Date()) { // z hry: počítadlo hneď, zaplatenie až po započítaní hviezd za hru
    const kto = st.dietaId; this.hraPocty(id, dt); setTimeout(() => { if (kto && st.dietaId === kto) try { this.prepocitaj(dt); } catch (e) { SvetomX.chyba('cesta', e); } }, 0);
  },
  hra(id, dt = new Date()) { this.hraPocty(id, dt); this.prepocitaj(dt); },
  hraPocty(id, dt) {
    if (!st.dietaId) return; this.pridaj('hra', 1, dt); if (id === 'sova' || id === 'zvieromix') this.pridaj(id, 1, dt);
    this.pridajKluc('hry2', id, dt); this.pridajKluc('hry3', id, dt); this.pridajKluc('hraj3', (dt.getDay() + 6) % 7, dt);
  },
  tema(f, dt = new Date()) { // dokončená téma alebo kvíz (precvičovanie sem nepríde)
    const o = Object.values(f.odp || {}), dobre = o.filter(x => x.ok).length;
    this.pridaj('spravne', dobre, dt); this.pridaj('spravne20', dobre, dt);
    if (f.typ === 'kviz') { this.pridaj('kviz', 1, dt); this.pridaj('kvizy2', 1, dt); }
    else if (o.length && dobre === o.length) this.pridaj('bezchyby', 1, dt);
    this.dna(dt); this.prepocitaj(dt);
  },
  dna(dt = new Date()) { if (st.kedy[Tyzden.temaDna(key(dt))] === key(dt)) this.pridajKluc('dna3', (dt.getDay() + 6) % 7, dt); }, // aj z Režimu do auta
  stavanie(dt = new Date()) { this.pridaj('dedinka', 1, dt); this.pridaj('stavaj3', 1, dt); this.prepocitaj(dt); },
  obrazovka(view, dt = new Date()) { if (st.faza !== 'appka' || !st.dietaId) return; if (view === 'odznaky') this.pridaj('pas', 1, dt); if (view === 'izba') this.pridaj('izba', 1, dt); this.dna(dt); const nove = this.prepocitaj(dt); CestaPro.minuly(dt); this.ohlas(); if (nove.length && view === 'cesta') setTimeout(() => this.obnovCestu(), 0); },
  // samotné kreslenie postup nemení; ak sa úloha zaplatila, kým je cesta otvorená (polnoc, iné zariadenie), raz sa prekreslí
  obnovCestu() { if (st.view !== 'cesta') return; if (document.querySelector('.x-cesta-pride')) { setTimeout(() => this.obnovCestu(), 400); return; } render(); },
};
XCesta.zapnute = true;

// ---------- príbeh mesiaca: 5 kapitol, otvoria sa na zastávkach 0, 7, 14, 22 a 30 ----------
const CESTA_KAPITOLY = [0, 7, 14, 22, 30];
const CESTA_PRIBEHY = {
  1: ['Líška a ľadová hviezda', [
    'V Ľadovom kráľovstve zhasla najväčšia hviezda na veži. Líška Iskra našla v snehu jej prvý úlomok.',
    'Múdra a Iskra sadli na sane. Vietor im šepkal: hľadajte tam, kde spieva ľad.',
    'V jaskyni z ľadu zvonili cencúle. Ukrývali druhý úlomok a boli rady, že ho niekto prišiel nájsť.',
    'Cestu im zatarasil závej. Iskra hrabala, Múdra svietila a tučniaci ťahali povraz.',
    'Hviezda je znova celá! Rozsvietila sa nad palácom a na oblohe zatancovala polárna žiara.']],
  2: ['Myška a stratená melódia', [
    'Karneval sa má začať, ale kolotoč mlčí. Myška Ema stratila kľúčik na natiahnutie hudby.',
    'Kľúčik nebol pod stanom ani v bubne. Zato sa v bubne našla ponožka medvedíka.',
    'Balóny ich vyniesli nad mesto. Zhora bolo vidno, že sa niečo leskne pri fontáne.',
    'Straka si kľúčik požičala, lebo sa jej páčil. Myška jej zaň dala zlatú masku.',
    'Cvak, cvak! Kolotoč sa roztočil, zasvietili lampióny a straka tancovala prvá.']],
  3: ['Zajko, ktorý budil jar', [
    'Zajko Brko dostal veľkú úlohu: zobudiť jar. Mal však len malý zvonček.',
    'Najprv zazvonil snežienkam. Tie len zívli a poprosili ešte o trochu slnka.',
    'Pri potoku zobudil ľad. Praskol, zasmial sa a rozbehol sa dolu kopcom.',
    'Vtáčiky nemali z čoho stavať hniezdo. Brko im priniesol kúsok svojej mäkkej srsti.',
    'Zvonček zazvonil naposledy a celá lúka rozkvitla. Jar sa zobudila a poďakovala.']],
  4: ['Žabka a nočná dúha', [
    'Žabka Kvapka počula, že dúha svieti aj v noci. Nikto jej neveril, iba Múdra.',
    'Vydali sa za dažďom pod veľkým listom. Kvapky hrali na hríboch ako na bubnoch.',
    'V mláke uvideli kúsok fialovej. Kvapka doň skočila a farba sa rozbehla.',
    'Mrak bol smutný, že ho nikto nemá rád. Kvapka mu poďakovala za každú mláku.',
    'Mrak sa usmial a pustil k dažďu mesiac. Nad údolím sa klenula nočná dúha.']],
  5: ['Včielka a zlatý peľ', [
    'Včielka Medulka letela prvý raz sama. Mala nájsť strom, ktorý kvitne len jednu noc.',
    'Pýtala sa čerešne aj jablone. Obe jej dali peľ, no jednu noc nekvitla ani jedna.',
    'Zafúkal vietor a Medulka spadla do trávy. Lienka jej vysušila krídelká.',
    'Uprostred sadu stál starý strom bez kvetov. Medulka si k nemu sadla, aby nebol sám.',
    'O polnoci strom rozkvitol zlatom. Čakal na niekoho, kto pri ňom ostane.']],
  6: ['Svetluška, čo nesvietila', [
    'Svetluška Lúčik mala lampášik, ale nesvietil. V lese bola najtmavšia zo všetkých.',
    'Múdra jej ukázala hríby, ktoré svietia potichu. Nikam sa neponáhľali.',
    'V papradí našli strateného ježka. Lúčik ho viedla za labku, krok za krokom.',
    'Ježko sa bál tmy. Lúčik mu rozprávala o hviezdach a zabudla na svoj lampášik.',
    'Zrazu bolo vidno celú cestu. Lampášik svietil, lebo Lúčik niekomu pomáhala.']],
  7: ['Korytnačka a morská hviezda', [
    'Na pláž spadla hviezda z oblohy. Našla ju korytnačka Plavka a chcela ju vrátiť.',
    'Krab poradil najvyššiu dunu. Bola vysoká, ale hviezdy boli stále ďaleko.',
    'Postavili loďku z mušlí. Delfíny ju tlačili tam, kde sa more dotýka neba.',
    'Prišla hmla. Maják zažmurkal a ukázal im bezpečnú cestu.',
    'Mesiac spustil striebornú niť a hviezda po nej vyšla hore. Každú noc na Plavku žmurkne.']],
  8: ['Škrečok nad oblakmi', [
    'Škrečok Zrnko si ušil balón zo šatiek. Chcel vidieť, kde sa rodí vietor.',
    'Vzlietol nad slnečnice. Všetky sa otočili a zamávali mu.',
    'Balón začal klesať. Zrnko vyložil zásoby orieškov a rozdal ich vtáčikom.',
    'Vtáčiky chytili povrázky do zobákov a vyniesli ho nad najvyšší oblak.',
    'Tam spal malý vetrík. Zrnko mu spieval, a preto dnes vietor fúka celkom jemne.']],
  9: ['Ježko a kniha bez konca', [
    'V Knižkovom lese rastú na stromoch príbehy. Ježko Pichliač našiel knihu bez konca.',
    'Pýtal sa starého duba. Ten zašumel: koniec si musí niekto vymyslieť.',
    'Veverička chcela koniec s orieškami, jazvec s dlhým spánkom. Hádali sa až do večera.',
    'Múdra navrhla, aby každý napísal jednu vetu. Zrazu mal príbeh krídla.',
    'Kniha sa zavrela a hneď zasa otvorila. Na prvej strane stálo: a kto bude ďalší?']],
  10: ['Netopierik a veľká tekvica', [
    'Netopierik Ušiačik sa bál zaspať. V Tekvicovom kráľovstve totiž niečo dunelo.',
    'Išiel za zvukom s lampášom. Bum, bum, ozývalo sa z najväčšej tekvice.',
    'Strašiak mu požičal klobúk pre odvahu. Bol veľký, ale hrial.',
    'V tekvici bývali tri myšky a učili sa bubnovať. Aj ony sa báli, že niekoho rušia.',
    'Spolu zahrali uspávanku. Odvtedy v kráľovstve duní potichu a všetci dobre spia.']],
  11: ['Vydra a lampáš v hmle', [
    'Na jazero sadla hustá hmla. Vydra Vlnka zapálila lampáš, aby lode našli domov.',
    'Prvá priplávala kačička. Stratila rodinu, no podľa svetla ju našla.',
    'Olej v lampáši dochádzal. Vlnka poprosila svetlušky, ktoré ešte nespali.',
    'Hmla sa priznala, že hľadá kamarátov. Preto si sadla tak blízko.',
    'Vlnka ju pozvala na mostík. Teraz príde hmla vždy len na chvíľu a potichu.']],
  12: ['Sobík a prvá vločka', [
    'Sobík Rolnička čakal na prvý sneh. Na oblohe však bola len jedna vločka a hanbila sa.',
    'Múdra vyletela za ňou. Vločka sa bála, že sa na zemi roztopí.',
    'Sobík jej pripravil mäkkú posteľ zo smrekových vetvičiek.',
    'Vločka zavolala sestry, aby nešla sama. Bolo ich viac než hviezd.',
    'Ráno bola celá dedinka biela. Prvá vločka svietila navrchu najvyššieho stromu.']],
};
const CestaPribeh = {
  mes: m => +String(m).slice(5, 7), nazov(m) { return CESTA_PRIBEHY[this.mes(m)][0]; }, text(m, i) { return CESTA_PRIBEHY[this.mes(m)][1][i]; },
  otvorene(s) { const z = Math.floor(s.kroky / DED_KROKOV); return CESTA_KAPITOLY.filter(x => x <= z).length; },
  precitane: m => XCesta.daj().pribeh[m] || 0,
  nove(s) { const p = this.precitane(s.mes), n = this.otvorene(s); for (let i = 0; i < n; i++) if (!(p & (1 << i))) return i; return -1; },
  precitaj(m, i) { XCesta.zmen(c => { c.pribeh[m] = (c.pribeh[m] || 0) | (1 << i); }); },
};

// ---------- Pro cesta: 15 zastávok pri každej druhej hlavnej ----------
// s: zoznam odmien. ['ded', id, názov] vec do Dedinky (24x, pro: true), ['kostym', id, názov], ['skin', slot, hodnota, názov], ['pierko', 1 až 4] kúsok kostýmu, ['dar', id] obyčajná rastlina.
// Id a opisy pre ostatné časti: pro-odmeny.md. Hviezdy ani truhličky tu nie sú. Nových id je na mesiac 6, lebo XVeci.mam má miesto na 200 vecí.
const CESTA_PRO_N = 15, CESTA_PRO = {
  '2027-01': { kostym: 'Ľadový kostým', s: [['dar', 'smrek'], ['pierko', 1], ['ded', 'sane', 'Sane s lampášom'], ['dar', 'breza'], ['pierko', 2], ['skin', 'hlava', 'ladova-koruna', 'Ľadová koruna'], ['dar', 'smrek'], ['ded', 'ladova-sova', 'Ľadová sova'], ['pierko', 3], ['dar', 'zivyplot'], ['skin', 'pozadie', 'polarna-ziara', 'Polárna žiara'], ['pierko', 4], ['dar', 'gulaty'], ['ded', 'ladovy-palac', 'Ľadový palác'], ['kostym']] },
  '2027-02': { kostym: 'Karnevalový kostým', s: [['dar', 'vetrnik'], ['pierko', 1], ['ded', 'balonovy-obluk', 'Balónový oblúk'], ['dar', 'tulipany'], ['pierko', 2], ['skin', 'ruka', 'balonik', 'Balónik'], ['dar', 'palma'], ['ded', 'strom-masiek', 'Strom masiek'], ['pierko', 3], ['dar', 'kvety'], ['skin', 'hlava', 'skraboska', 'Škraboška'], ['pierko', 4], ['dar', 'ceresna'], ['ded', 'sapito', 'Šapitó'], ['kostym']] },
  '2027-03': { kostym: 'Kvetinový kostým', s: [['dar', 'tulipany'], ['pierko', 1], ['ded', 'strom-s-hniezdom', 'Strom s hniezdom'], ['dar', 'kvety'], ['pierko', 2], ['skin', 'ruka', 'dazdnik', 'Dáždnik'], ['dar', 'breza'], ['ded', 'vodny-mlyncek', 'Potôčik s mlynčekom'], ['pierko', 3], ['dar', 'zahradka'], ['skin', 'hlava', 'snezienky', 'Veniec zo snežienok'], ['pierko', 4], ['dar', 'ceresna'], ['ded', 'kvetinovy-voz', 'Kvetinový voz'], ['kostym']] },
};
const CestaPro = {
  ma: m => !!CESTA_PRO[m], // mesiac bez zoznamu odmien Pro chodník neukáže
  odmena(m, i) { // i = 1 až 15: { typ, n, vec (id v mam), … }
    const c = CESTA_PRO[m], o = c && c.s[i - 1]; if (!o) return null; const [typ, a, b, n] = o;
    return typ === 'ded' ? { typ, id: a, vec: DedX.vec(a), n: b, kde: 'Je v tvojom batohu.' } : typ === 'skin' ? { typ, slot: a, id: b, vec: `o-${a}-${b}`, n, kde: 'Je v tvojom šatníku.' } : typ === 'kostym' ? { typ, id: 'k-' + m, vec: 'k-' + m, n: c.kostym, kde: 'Kostým je pri tvojej sove.' }
      : typ === 'pierko' ? { typ, k: a, n: `Pierko ${a} zo 4`, kde: a < 4 ? 'Zo štyroch pierok bude kostým.' : 'Máš všetky pierka. Kostým čaká na konci.' } : { typ, id: a, n: DED_VEC[a].n, kde: 'Je v tvojom batohu.' };
  },
  stav(s) { // s = Dedinka.cestaStav(): zastávka i patrí k hlavnej zastávke 2i
    if (!s || !this.ma(s.mes)) return null; const v = XVeci.daj().pro[s.mes] || 0, dost = Math.min(CESTA_PRO_N, Math.floor(Math.min(DED_ZASTAVOK, Math.floor(s.kroky / DED_KROKOV)) / 2)), x = SvetomX.ma();
    const zastavky = Array.from({ length: CESTA_PRO_N }, (_, k) => ({ i: k + 1, odmena: this.odmena(s.mes, k + 1), dost: k < dost, vzate: !!(v & (1 << k)) }));
    return { x, zastavky, dostupne: x ? zastavky.filter(z => z.dost && !z.vzate).length : 0 };
  },
  // zapíše odmenu a až potom zastávku; vec, ktorú Dedinka ešte nepozná, sa zapíše do mam a do batohu príde s kresbou
  daj(m, i) {
    if (!SvetomX.ma()) return { ok: false, chyba: 'svetom-x' }; const o = this.odmena(m, i), bit = 1 << (i - 1); if (!o) return { ok: false, chyba: 'nezname' };
    if ((XVeci.daj().pro[m] || 0) & bit) return { ok: false, chyba: 'uz-vzate' };
    if (o.vec && !(o.typ === 'ded' && DedX.je(o.id) ? DedX.ziskaj(o.id) : XVeci.vezmi(o.vec))) return { ok: false, chyba: 'plno' };
    if (o.typ === 'dar') { const d = Dedinka.ziskaj(); if (!d) return { ok: false, chyba: 'nezname' }; d.batoh[o.id] = Math.min(99, (d.batoh[o.id] || 0) + 1); d.dary[o.id] = Math.min(99, (d.dary[o.id] || 0) + 1); Dedinka.uloz(); }
    XVeci.zmen(v => { v.pro[m] = (v.pro[m] || 0) | bit; }); return { ok: true, odmena: o };
  },
  vezmi(i, m) { const s = Dedinka.cestaStav(m), p = this.stav(s), z = p && p.zastavky[i - 1]; if (!z || !z.dost) return { ok: false, chyba: 'este-nie' }; return this.daj(s.mes, i); },
  // nový mesiac: Pro odmeny, ktoré dieťa minulý mesiac prešlo a nevyzdvihlo, dostane samo (hlavné čakajú v d.cesta.min)
  minuly(dt = new Date()) {
    if (!SvetomX.ma() || !st.dietaId || !Dedinka.d || Dedinka.id !== st.dietaId) return 0; const kl = 'x-cesta-pro-' + st.dietaId, z = S.get(kl, null), c = Dedinka.d.cesta; let n = 0;
    if (z && z.m < c.mes && this.ma(z.m)) { const dost = Math.min(CESTA_PRO_N, Math.floor(Math.max(z.k, ((c.min || {})[z.m] || {}).s || 0) / DED_KROKOV / 2)); for (let i = 1; i <= dost; i++) if (this.daj(z.m, i).ok) n++; if (n) try { toast('Odmeny z minulej Pro cesty máš v batohu.'); } catch (e) { /* test */ } }
    if (c.mes && (!z || z.m !== c.mes || z.k < c.kroky)) S.set(kl, { m: c.mes, k: c.kroky }); return n;
  },
};

SvetomX.cast('cesta', {
  prehlad: { por: 6, n: 'Pro cesta', p: 'Druhý chodník na Ceste mesiaca, 15 zastávok a kostým.', kresba: 'cesta' },
  Ulohy: CestaUlohy, Pribeh: CestaPribeh, Pro: CestaPro, DENNE: CESTA_DENNE, TYZDENNE: CESTA_TYZDENNE, PRIBEHY: CESTA_PRIBEHY, PRO: CESTA_PRO, // aj pre skúšky
  Obr: () => DedCesta, Noc: () => DedCestaNoc, Zluc: () => Zluc,
  na: { tema(f) { CestaUlohy.tema(f); }, obrazovka(view) { CestaUlohy.obrazovka(view); } },
  klik(akcia, b, d) { DedCesta.akcia(akcia, b, d); }, // data-x="cesta:akcia"
});

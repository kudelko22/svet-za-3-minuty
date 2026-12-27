/* Svetom X v Dedinke (5.25): údaje prémiových vecí a ich ukladanie. Vzhľad a obchod: 42-x-dedinka.js, kresby: dedinkaKresby (kľúč = id veci).
   Prémiové veci NEJDÚ do hra/dedinka (staršia appka by ich odtiaľ zmazala), ale do hra/x: vlastníctvo v mam ako 'd-<id>', položené v ded.miesta a ded.izba.
   V Dedinka.d sú pritom spolu s ostatnými, takže scéna, stavanie aj batoh s nimi pracujú bez zmeny. Batoh sa neukladá: je v ňom to, čo dieťa má a nepoložilo.
   Prémiová vec je len jedna z každého druhu a nedá sa predať. Zoznam je zvlášť, aby sa nedostala do truhličiek ani na bežnú Cestu mesiaca. */
const DED_VECI_X = [ // { id: [a-z0-9-] najviac 22 znakov, n: názov, sk: skupina ako v DED_VECI, cena: hviezdy, sirka: 1 alebo 2, pro: true = len z Pro cesty }
  { id: 'x-huby', n: 'Svetielkujúce huby', sk: 'kvety', cena: 90 },
  { id: 'x-hodiny', n: 'Slnečné hodiny', sk: 'ozdoba', cena: 110 },
  { id: 'x-kupalisko', n: 'Vtáčie kúpalisko', sk: 'ozdoba', cena: 120 },
  { id: 'x-lampa', n: 'Mesačná lampa', sk: 'ozdoba', cena: 130 },
  { id: 'x-lavicka', n: 'Labutia lavička', sk: 'ozdoba', cena: 150 },
  { id: 'x-lev', n: 'Kamenný lev', sk: 'ozdoba', cena: 180 },
  { id: 'x-strom-priani', n: 'Strom želaní', sk: 'strom', cena: 220 },
  { id: 'x-most', n: 'Most s lampiónmi', sk: 'plot', cena: 280, sirka: 2 },
  { id: 'x-cajnik', n: 'Domček čajník', sk: 'domcek', cena: 450 },
  { id: 'x-hniezdo', n: 'Dračie hniezdo', sk: 'ozdoba', cena: 480 },
  { id: 'x-mlyn', n: 'Veterný mlyn', sk: 'domcek', cena: 500 },
  { id: 'x-strom-dom', n: 'Domček na strome', sk: 'domcek', cena: 600 },
  { id: 'x-vodopad', n: 'Vodopád', sk: 'ozdoba', cena: 620, sirka: 2 },
  { id: 'x-kolotoc', n: 'Kolotoč', sk: 'ozdoba', cena: 680 },
  { id: 'x-hvezdaren', n: 'Hvezdáreň na kopci', sk: 'domcek', cena: 720 },
  { id: 'x-vzducholod', n: 'Vzducholoď', sk: 'ozdoba', cena: 780, sirka: 2 },
  { id: 'x-zahrada', n: 'Zimná záhrada', sk: 'domcek', cena: 850, sirka: 2 },
  { id: 'x-hrad', n: 'Kráľovský hrad', sk: 'domcek', cena: 1300, sirka: 2 },
  // do izby
  { id: 'x-okno', n: 'Okno do vesmíru', sk: 'nabytok', cena: 200 },
  { id: 'x-vlacik', n: 'Vláčik na dráhe', sk: 'nabytok', cena: 240 },
  { id: 'x-domcek', n: 'Domček pre bábiky', sk: 'nabytok', cena: 260 },
  { id: 'x-klavir', n: 'Klavír', sk: 'nabytok', cena: 340 },
  { id: 'x-postel', n: 'Posteľ s nebesami', sk: 'nabytok', cena: 360 },
  // len z Pro cesty (január až marec 2027), id podľa pro-odmeny
  { id: 'ladovy-palac', n: 'Ľadový palác', sk: 'domcek', sirka: 2, pro: true },
  { id: 'ladova-sova', n: 'Ľadová sova', sk: 'ozdoba', pro: true },
  { id: 'sane', n: 'Sane s lampášom', sk: 'ozdoba', pro: true },
  { id: 'sapito', n: 'Šapitó', sk: 'domcek', sirka: 2, pro: true },
  { id: 'balonovy-obluk', n: 'Balónový oblúk', sk: 'ozdoba', pro: true },
  { id: 'strom-masiek', n: 'Strom masiek', sk: 'strom', pro: true },
  { id: 'kvetinovy-voz', n: 'Kvetinový voz', sk: 'ozdoba', sirka: 2, pro: true },
  { id: 'vodny-mlyncek', n: 'Potôčik s mlynčekom', sk: 'ozdoba', sirka: 2, pro: true },
  { id: 'strom-s-hniezdom', n: 'Strom s hniezdom', sk: 'strom', pro: true },
].map(v => ({ cena: 0, sirka: 1, pro: false, ...v, x: true, viac: false, nekupne: !!v.pro, kresba: null }));
const DedX = {
  vec: id => 'd-' + id,
  je: id => !!(DED_VEC[id] && DED_VEC[id].x),
  ma(id, dieta) { return XVeci.ma(this.vec(id), dieta); },
  // doplní do dedinky d prémiové veci dieťaťa: položené na svoje miesta, ostatné (aj tie, ktorým miesto niekto obsadil) do batohu
  spoj(dieta, d) {
    if (!d) return d; this.oddel(d); const v = XVeci.daj(dieta), ja = { ziskaj: () => d, obsadene: Dedinka.obsadene }, moje = DED_VECI_X.filter(x => v.mam.includes(this.vec(x.id))), hotove = {};
    for (const [kam, zdroj] of [['miesta', v.ded.miesta], ['izba', v.ded.izba]]) for (const [k, h] of Object.entries(zdroj)) {
      const [id, zrk, farby] = h.split('_'), x = moje.find(y => y.id === id); if (!x || hotove[id]) continue;
      if (kam === 'izba' ? x.sk === 'nabytok' && DED_SLOT.test(k) && !d.izba[k] : Dedinka.mozeNa.call(ja, id, k)) { d[kam][k] = [id, +zrk, farby]; hotove[id] = 1; }
    }
    for (const x of moje) if (!hotove[x.id]) d.batoh[x.id] = 1;
    return d;
  },
  oddel(d) { for (const c of ['miesta', 'izba']) for (const k of Object.keys(d[c])) if (this.je(d[c][k][0])) delete d[c][k]; for (const c of ['batoh', 'dary']) for (const id of Object.keys(d[c])) if (this.je(id)) delete d[c][id]; return d; },
  // časť dokumentu dedinky bez prémiových vecí (to, čo ide do hra/dedinka)
  bez(m, pole) { if (!DED_VECI_X.length || !m) return m; return Object.fromEntries(Object.entries(m).filter(([k, v]) => !this.je(pole === 'miesta' || pole === 'izba' ? v[0] : k))); },
  uloz(dieta, d) {
    if (!DED_VECI_X.length || !d) return;
    const daj = c => Object.fromEntries(Object.entries(d[c]).filter(([, v]) => this.je(v[0])).map(([k, v]) => [k, v[0] + '_' + (v[1] ? 1 : 0) + '_' + (v[2] || '')]));
    // vec, ktorú táto verzia appky ešte nepozná (pribudla v novšej), ostáva na svojom mieste
    const cudzie = m => Object.fromEntries(Object.entries(m).filter(([, h]) => !this.je(h.split('_')[0])));
    XVeci.zmen(v => { v.ded = { miesta: { ...cudzie(v.ded.miesta), ...daj('miesta') }, izba: { ...cudzie(v.ded.izba), ...daj('izba') } }; }, dieta);
  },
  // dieťa vec získalo (kúpa za hviezdy alebo Pro cesta): do batohu
  ziskaj(id) { if (!this.je(id) || !XVeci.vezmi(this.vec(id))) return false; const d = Dedinka.ziskaj(); if (d && !Dedinka.vlastni(id)) { d.batoh[id] = 1; Dedinka.uloz(); } return true; },
};

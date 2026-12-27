// Svetom X (5.25): skúšky pravidiel vrátane zneužitia. Volá ich pravidla-test.js, kódy sú vymyslené a vznikajú až pri skúške.
const crypto = require('crypto');
const { doc, setDoc, getDoc, getDocs, collection, writeBatch, deleteDoc, updateDoc, serverTimestamp, Timestamp } = require('firebase/firestore');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
module.exports = async ({ env, t, prof }) => {
  const db = (u, o) => env.authenticatedContext(u, o).firestore(), nik = env.unauthenticatedContext().firestore(), cas = serverTimestamp;
  const vl = db('uvlastnik', { email: 'kudela.alexo@gmail.com', email_verified: true, firebase: { sign_in_provider: 'google.com' } });
  const f1 = db('ux1'), f2 = db('ux2'), f3 = db('ux3'), D1 = 'xdieta01', D2 = 'xdieta02', D3 = 'xdieta03';
  const bez = f => env.withSecurityRulesDisabled(c => f(c.firestore()));
  await bez(async f => { for (const [u, d] of [['ux1', D1], ['ux2', D2], ['ux3', D3]]) await setDoc(doc(f, 'rodiny', u, 'deti', d), { meno: 'X', body: 100 }); });
  const novy = () => { const kod = crypto.randomBytes(15).toString('hex').toUpperCase(), dokaz = sha(kod); return { dokaz, id: sha(dokaz) }; };
  const vloz = (f, k, dni = 0, z = {}) => setDoc(doc(f, 'xkody', k.id), { dni, kon: 'AB12', pouzity: false, vytvoreny: cas(), ...z });
  // zapnutie: x = zmeny v dokumente rodiny, p = zmeny v kóde, bezKodu/bezX = len polovica dávky
  const zapni = (f, u, k, { dni = 0, x = {}, p = {}, bezKodu, bezX } = {}) => { const b = writeBatch(f);
    if (!bezX) b.set(doc(f, 'svetomx', u), { kod: k.id, od: cas(), dni, vypnute: false, zmenene: cas(), ...x });
    if (!bezKodu) b.update(doc(f, 'xkody', k.id), { pouzity: true, kedy: cas(), dokaz: k.dokaz, ...p }); return b.commit(); };
  const T = (n, s, ok) => t('X: ' + n, s, ok);

  // ---- kódy ----
  const a = novy(), b = novy(), c = novy(), rok = novy(), rok2 = novy(), e = novy(), g = novy();
  await T('vlastník vytvorí kód bez konca', vloz(vl, a), true);
  await T('vlastník vytvorí kód na rok', vloz(vl, rok, 365), true);
  for (const k of [b, c, e, g]) await vloz(vl, k); await vloz(vl, rok2, 365);
  await T('rodič si kód nevytvorí', vloz(f1, novy()), false);
  await T('falošný vlastník (heslo namiesto Google) kód nevytvorí', vloz(db('uf', { email: 'kudela.alexo@gmail.com', email_verified: true, firebase: { sign_in_provider: 'password' } }), novy()), false);
  await T('falošný vlastník bez overeného e-mailu kód nevytvorí', vloz(db('uf', { email: 'kudela.alexo@gmail.com', email_verified: false, firebase: { sign_in_provider: 'google.com' } }), novy()), false);
  await T('kód s vlastným poznámkovým textom neprejde', vloz(vl, novy(), 0, { pozn: 'pre niekoho' }), false);
  await T('kód nad 10 rokov neprejde', vloz(vl, novy(), 4000), false);
  await T('kód, ktorého id nie je odtlačok, neprejde', setDoc(doc(vl, 'xkody', 'SVETOMX'), { dni: 0, kon: 'AB12', pouzity: false, vytvoreny: cas() }), false);
  await T('rodič kódy nevypíše', getDocs(collection(f1, 'xkody')), false);
  await T('neprihlásený kód neprečíta', getDoc(doc(nik, 'xkody', a.id)), false);
  await T('vlastník kódy vypíše', getDocs(collection(vl, 'xkody')), true);

  // ---- zapnutie ----
  await T('priamy zápis X bez kódu neprejde', setDoc(doc(f1, 'svetomx', 'ux1'), { kod: a.id, od: cas(), dni: 0, vypnute: false, zmenene: cas() }), false);
  await T('X s vymysleným kódom neprejde', setDoc(doc(f1, 'svetomx', 'ux1'), { kod: sha('nic'), od: cas(), dni: 0, vypnute: false, zmenene: cas() }), false);
  await T('označiť kód za použitý bez zapnutia neprejde', zapni(f1, 'ux1', a, { bezX: true }), false);
  await T('kto pozná len odtlačok z databázy, kód nepoužije', zapni(f1, 'ux1', a, { p: { dokaz: a.id } }), false);
  await T('dlhšia platnosť, než má kód, neprejde', zapni(f1, 'ux1', rok, { dni: 0 }), false);
  await T('začiatok v budúcnosti neprejde', zapni(f1, 'ux1', rok, { dni: 365, x: { od: Timestamp.fromMillis(Date.now() + 9e10) } }), false);
  await T('X s poľom navyše neprejde', zapni(f1, 'ux1', a, { x: { darca: 'x' } }), false);
  await T('zapnúť X cudzej rodine neprejde', zapni(f2, 'ux1', a), false);
  await T('zmena platnosti kódu pri použití neprejde', zapni(f1, 'ux1', rok, { dni: 0, p: { dni: 0 } }), false);
  await bez(f => setDoc(doc(f, 'blokovani', 'ux3'), { email: '', kedy: cas() }));
  await T('zablokovaný účet kód nepoužije', zapni(f3, 'ux3', a), false);
  await bez(f => deleteDoc(doc(f, 'blokovani', 'ux3')));
  await T('rodič zapne X platným kódom', zapni(f1, 'ux1', a), true);
  await T('použitý kód druhá rodina nepoužije', zapni(f2, 'ux2', a), false);
  await T('použitý kód nepoužije ani druhou polovicou dávky', zapni(f2, 'ux2', a, { bezKodu: true }), false);
  await T('ten istý kód nepoužije znova ani tá istá rodina', zapni(f1, 'ux1', a), false);
  await T('rodič použitý kód neoživí', updateDoc(doc(f1, 'xkody', a.id), { pouzity: false }), false);
  await T('rodič použitý kód nezmaže', deleteDoc(doc(f1, 'xkody', a.id)), false);
  await T('vlastník použitý kód nezmaže', deleteDoc(doc(vl, 'xkody', a.id)), false);
  await T('vlastník zruší nepoužitý kód', deleteDoc(doc(vl, 'xkody', g.id)), true);
  await T('zrušený kód sa nedá použiť', zapni(f2, 'ux2', g), false);
  await T('X bez konca ďalší kód neminie', zapni(f1, 'ux1', b), false);
  { const w = writeBatch(f2); w.set(doc(f2, 'svetomx', 'ux2'), { kod: b.id, od: cas(), dni: 0, vypnute: false, zmenene: cas() }); w.update(doc(f2, 'xkody', b.id), { pouzity: true, kedy: cas(), dokaz: b.dokaz }); w.update(doc(f2, 'xkody', c.id), { pouzity: true, kedy: cas(), dokaz: c.dokaz });
    await T('dva kódy naraz neprejdú', w.commit(), false); }
  await T('druhá rodina zapne X na rok', zapni(f2, 'ux2', rok, { dni: 365 }), true);
  await T('rodič si platnosť nepredĺži', updateDoc(doc(f2, 'svetomx', 'ux2'), { dni: 0 }), false);
  await T('rodič neposunie začiatok', updateDoc(doc(f2, 'svetomx', 'ux2'), { od: cas() }), false);
  const od2 = (await getDoc(doc(f2, 'svetomx', 'ux2'))).data().od;
  await T('predĺženie s posunutým začiatkom neprejde', zapni(f2, 'ux2', rok2, { dni: 730 }), false);
  await T('predĺženie o viac, než má kód, neprejde', zapni(f2, 'ux2', rok2, { dni: 900, x: { od: od2 } }), false);
  await T('ďalší ročný kód pridá rok', zapni(f2, 'ux2', rok2, { dni: 730, x: { od: od2 } }), true);

  // ---- čítanie a správa ----
  await T('rodina číta svoje X', getDoc(doc(f1, 'svetomx', 'ux1')), true);
  await T('rodina bez X zistí, že ho nemá', getDoc(doc(f3, 'svetomx', 'ux3')), true);
  await T('cudzie X sa nečíta', getDoc(doc(f3, 'svetomx', 'ux1')), false);
  await T('rodič X rodín nevypíše', getDocs(collection(f1, 'svetomx')), false);
  await T('vlastník X rodín vypíše', getDocs(collection(vl, 'svetomx')), true);
  await T('vlastník platnosť nemení', updateDoc(doc(vl, 'svetomx', 'ux1'), { dni: 5 }), false);

  // ---- bonusové témy ----
  const obs = (f, d = 'b1') => getDoc(doc(f, 'xobsah', d));
  await T('vlastník nahrá témy', setDoc(doc(vl, 'xobsah', 'b1'), { text: '[]', upravene: cas() }), true);
  await T('vlastník nahrá zoznam', setDoc(doc(vl, 'xobsah', 'zoznam'), { baliky: { b1: 'abc' }, tem: 1, upravene: cas() }), true);
  await T('rodič témy nenahrá', setDoc(doc(f1, 'xobsah', 'b2'), { text: '[]', upravene: cas() }), false);
  await T('rodina s X témy prečíta', obs(f1), true);
  await T('rodina s ročným X prečíta zoznam', obs(f2, 'zoznam'), true);
  await T('rodina bez X témy neprečíta', obs(f3), false);
  await T('rodina bez X neprečíta ani zoznam', obs(f3, 'zoznam'), false);
  await T('neprihlásený témy neprečíta', obs(nik), false);
  await T('rodina s X celú kolekciu nevypíše', getDocs(collection(f1, 'xobsah')), false);

  // ---- veci dieťaťa ----
  const hx = (z = {}) => ({ v: 1, sova: { perie: 'snezna' }, meno: 'zlate', skin: { oblek: 'x-pilot' }, mam: ['k-2026-12', 'hrad'], ded: { miesta: { 'r3c3': 'hrad_0_' }, batoh: { hrad: 1 }, izba: {} }, pro: { '2026-12': 7 }, majak: { kolo: 1, kde: 'ostrov-2', s: { 'o1-h1': 1 } }, upravene: cas(), ...z });
  const ux = (f, u, d, z, dok = 'x') => setDoc(doc(f, 'rodiny', u, 'deti', d, 'hra', dok), z);
  await T('dieťa s X si uloží veci', ux(f1, 'ux1', D1, hx()), true);
  await T('dieťa bez X si veci neuloží', ux(f3, 'ux3', D3, hx()), false);
  await T('cudzie veci sa nezapíšu', ux(f2, 'ux1', D1, hx()), false);
  await T('cudzie veci sa nečítajú', getDoc(doc(f2, 'rodiny', 'ux1', 'deti', D1, 'hra', 'x')), false);
  const n = k => Object.fromEntries(Array.from({ length: k }, (_, i) => ['k' + i, 1])), zz = k => Array.from({ length: k }, (_, i) => 'v' + i);
  for (const [co, z] of Object.entries({ 'neznáme pole': { text: 'x' }, 'neznáma časť sovy': { sova: { chvost: 'a' } }, 'voľný text v perí': { sova: { perie: 'Ahoj svet' } }, 'HTML v perí': { sova: { perie: '<img>' } }, 'dlhá hodnota': { sova: { perie: 'a'.repeat(121) } },
    'farba mena s medzerou': { meno: 'zla te' }, 'dlhá farba mena': { meno: 'a'.repeat(15) }, 'voľný text v skine': { skin: { oblek: 'Môj text' } }, 'neznámy skin': { skin: { topanky: 'a' } }, 'priveľa vecí': { mam: zz(201) }, 'voľný text vo veciach': { mam: ['Pošli mi správu'] },
    'text v Dedinke': { ded: { miesta: { a: 'Ahoj, ako' }, batoh: {}, izba: {} } }, 'text v kľúči Dedinky': { ded: { miesta: { 'Ahoj ty': 'hrad_0_' }, batoh: {}, izba: {} } }, 'priveľa v batohu': { ded: { miesta: {}, batoh: n(61), izba: {} } }, 'priveľa miest': { ded: { miesta: n(121), batoh: {}, izba: {} } },
    'text v Pro ceste': { pro: { '2026-12': 'abc' } }, 'priveľa mesiacov': { pro: n(37) }, 'záporné kolo': { majak: { kolo: -1, kde: '', s: {} } }, 'text v majáku': { majak: { kolo: 0, kde: '', s: { a: 'text' } } }, 'priveľa v majáku': { majak: { kolo: 0, kde: '', s: n(201) } }, 'iná verzia': { v: 2 }, 'čas z telefónu': { upravene: 5 } }))
    await T('veci: ' + co + ' neprejde', ux(f1, 'ux1', D1, hx(z)), false);
  const plne = hx({ mam: Array.from({ length: 200 }, (_, i) => 'vec-s-dlhsim-menom-' + i), ded: { miesta: Object.fromEntries(Array.from({ length: 120 }, (_, i) => ['r' + i + 'c10', 'domcek-na-strome_1_-3_2'])), batoh: n(60), izba: Object.fromEntries(Array.from({ length: 40 }, (_, i) => ['m' + i, 'luster_0_'])) },
    pro: Object.fromEntries(Array.from({ length: 36 }, (_, i) => ['20' + (26 + Math.floor(i / 12)) + '-' + String(i % 12 + 1).padStart(2, '0'), 32767])), majak: { kolo: 9, kde: 'ostrov-6', s: Object.fromEntries(Array.from({ length: 200 }, (_, i) => ['o1-hadanka' + i, 3])) } });
  await T('veci: plný dokument prejde', ux(f1, 'ux1', D1, plne), true);
  await T('veci: späť na bežné', ux(f1, 'ux1', D1, hx()), true);
  await T('Dedinka staršej appky ide ďalej', ux(f1, 'ux1', D1, { v: 1, start: 0, dar: 100, minute: 0, zem: 2, miesta: {}, batoh: {}, dary: {}, izba: {}, cesta: { mes: '2026-12', kroky: 0, vzate: [] }, truhly: { cakaju: [] }, hryDen: '', hryHv: 0, upravene: cas() }, 'dedinka'), true);

  // ---- cesta mesiaca (pre všetkých) ----
  const ce = (z = {}) => ({ v: 1, den: '2026-12-27', d: { precitaj: 2 }, tyz: '2026-12-21', t: { hry: 3 }, o: ['d-precitaj'], pribeh: { '2026-12': 3 }, upravene: cas(), ...z });
  await T('cesta: uloží ju aj dieťa bez X', ux(f3, 'ux3', D3, ce(), 'cesta'), true);
  await T('cesta: cudzí ju nezapíše', ux(f2, 'ux3', D3, ce(), 'cesta'), false);
  for (const [co, z] of Object.entries({ 'voľný text v odmenách': { o: ['Ahoj ty'] }, 'text namiesto počtu': { d: { a: 'veta' } }, 'zlý dátum': { den: 'dnes' }, 'priveľa úloh': { t: n(13) }, 'neznáme pole': { x: 1 } })) await T('cesta: ' + co + ' neprejde', ux(f3, 'ux3', D3, ce(z), 'cesta'), false);

  // ---- farba mena a oblečenie u priateľov ----
  const pr = (u, x) => ({ ...prof(u, ''), ...(x ? { x } : {}) }), pp = (f, d, z) => setDoc(doc(f, 'profily', d), z);
  await T('priatelia: profil bez X ide ako doteraz', pp(f3, D3, pr('ux3')), true);
  await T('priatelia: bez X sa zlaté meno nezapíše', pp(f3, D3, pr('ux3', { meno: 'zlate' })), false);
  await T('priatelia: s X sa zlaté meno zapíše', pp(f1, D1, pr('ux1', { meno: 'zlate', oblek: 'x-pilot' })), true);
  await T('priatelia: voľný text vo vzhľade neprejde', pp(f1, D1, pr('ux1', { meno: 'Ahoj <b>' })), false);
  await T('priatelia: neznáme pole vo vzhľade neprejde', pp(f1, D1, pr('ux1', { vek: 'x' })), false);

  // ---- vypnutie a skončenie ----
  await T('rodič cudzej rodine X nevypne', updateDoc(doc(f2, 'svetomx', 'ux1'), { vypnute: true, zmenene: cas() }), false);
  await T('vlastník X vypne', updateDoc(doc(vl, 'svetomx', 'ux1'), { vypnute: true, zmenene: cas() }), true);
  await T('po vypnutí sa témy nečítajú', obs(f1), false);
  await T('rodič si vypnuté X nezapne', updateDoc(doc(f1, 'svetomx', 'ux1'), { vypnute: false, zmenene: cas() }), false);
  await T('po vypnutí sa dá meniť získaný vzhľad', ux(f1, 'ux1', D1, hx({ sova: { perie: '' }, meno: '' })), true);
  await T('po vypnutí nové veci nepribudnú', ux(f1, 'ux1', D1, hx({ mam: ['k-2026-12', 'hrad', 'kolotoc'] })), false);
  await T('po vypnutí Pro cesta nejde ďalej', ux(f1, 'ux1', D1, hx({ pro: { '2026-12': 15 } })), false);
  await T('po vypnutí priateľom ostane zlaté meno', pp(f1, D1, { ...pr('ux1', { meno: 'zlate', oblek: 'x-pilot' }), body: 11 }), true);
  await T('vlastník X znova zapne', updateDoc(doc(vl, 'svetomx', 'ux1'), { vypnute: false, zmenene: cas() }), true);
  await T('po zapnutí sa témy zasa čítajú', obs(f1), true);
  const skonci = dni => bez(f => setDoc(doc(f, 'svetomx', 'ux2'), { kod: rok2.id, od: Timestamp.fromMillis(Date.now() - (365 + dni) * 864e5), dni: 365, vypnute: false, zmenene: cas() }));
  await skonci(5);
  await T('po skončení sa témy nečítajú', obs(f2), false);
  await T('do 30 dní po konci sa uložia veci získané bez internetu', ux(f2, 'ux2', D2, hx()), true);
  await skonci(40);
  await T('neskôr už nové veci nepribudnú', ux(f2, 'ux2', D2, hx({ mam: ['k-2026-12', 'hrad', 'nove'] })), false);
  await T('skončené X sa samo neobnoví', updateDoc(doc(f2, 'svetomx', 'ux2'), { od: cas(), zmenene: cas() }), false);
  await T('skončené X zapne nový kód odznova', zapni(f2, 'ux2', c), true);

  // ---- vymazanie účtu ----
  await T('cudzie X sa nezmaže', deleteDoc(doc(f3, 'svetomx', 'ux1')), false);
  await T('vymazanie účtu zmaže X rodiny', deleteDoc(doc(f1, 'svetomx', 'ux1')), true);
  await T('po vymazaní sa starý kód znova nepoužije', zapni(f1, 'ux1', a), false);
  await T('po vymazaní kód neprezradí rodinu', (async () => { const d = (await getDoc(doc(vl, 'xkody', a.id))).data(); if (JSON.stringify(d).includes('ux1')) throw new Error('v kóde je rodina'); })(), true);
  await T('vlastník uprace X po zmazanom účte', deleteDoc(doc(vl, 'svetomx', 'ux2')), true);
};

// Pravidlá prístupu pre priateľov (verzia 2.0) na emulátore Firestore (port 8180, projekt demo-svet-za-3-minuty).
// Spustenie: zdroj\spusti.cmd test:rules (sám spustí emulátor).
// Pozor: na začiatku vymaže dáta v emulátore (nie ostré dáta).
const fs = require('fs'), path = require('path');
const { initializeTestEnvironment, assertSucceeds, assertFails } = require('@firebase/rules-unit-testing');
const { doc, setDoc, getDoc, getDocs, collection, writeBatch, addDoc, deleteDoc, updateDoc, deleteField, serverTimestamp, query, orderBy, limit } = require('firebase/firestore');

(async () => {
  const env = await initializeTestEnvironment({ projectId: 'demo-svet-za-3-minuty', firestore: { rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'), host: '127.0.0.1', port: +(process.env.FIRESTORE_EMULATOR_HOST || ':8180').split(':').pop() } });
  await env.clearFirestore();
  const A = 'aaaa11', B = 'bbbb22', C = 'cccc33';
  await env.withSecurityRulesDisabled(async c => { for (const [u, id] of [['ua', A], ['ub', B], ['uc', C]]) await setDoc(doc(c.firestore(), 'rodiny', u, 'deti', id), { meno: 'X' }); });
  const fa = env.authenticatedContext('ua').firestore(), fb = env.authenticatedContext('ub').firestore(), fc = env.authenticatedContext('uc').firestore();
  const nik = env.unauthenticatedContext().firestore();
  const prof = (u, kod, zap = true) => ({ meno: 'Ema', avatar: { vlasy: 'kratke' }, body: 10, seria: 2, temy: 3, odznaky: 1, posledne: ['prva'], tyzKey: '2026-10-26', tyzStart: 5, kod, rodina: u, zapnute: zap, upravene: serverTimestamp() });
  const zapni = (f, u, id, kod) => { const b = writeBatch(f); b.set(doc(f, 'profily', id), prof(u, kod)); b.set(doc(f, 'kody', kod), { pid: id, rodina: u }); return b.commit(); };
  const ziadost = (f, u, od, komu) => setDoc(doc(f, 'profily', komu, 'ziadosti', od), { meno: 'Tomáš', avatar: {}, rodina: u, kedy: serverTimestamp() });
  const kedy = serverTimestamp(), rid = [A, B].sort().join('_'), rozh = f => collection(f, 'rozhovory', rid, 'spravy');
  const ok = [], zle = [];
  const t = async (nazov, sl, prejde) => { try { await (prejde ? assertSucceeds(sl) : assertFails(sl)); ok.push(nazov); } catch (e) { zle.push(nazov + ': ' + String(e.message).slice(0, 140)); } };

  await t('A zapne priateľov (profil + kód)', zapni(fa, 'ua', A, 'SOVA-AAAA'), true);
  await t('C nezapne priateľov za cudzie dieťa', zapni(fc, 'uc', B, 'DUHA-CCCC'), false);
  await t('C nezmení profil A', setDoc(doc(fc, 'profily', A), prof('uc', 'SOVA-AAAA')), false);
  await t('neprihlásený nečíta profil', getDoc(doc(nik, 'profily', A)), false);
  await t('C prečíta kód podľa presného kódu', getDoc(doc(fc, 'kody', 'SOVA-AAAA')), true);
  await t('C nevypíše všetky kódy', getDocs(collection(fc, 'kody')), false);
  await t('C nevypíše všetky profily', getDocs(collection(fc, 'profily')), false);
  await t('B zapne priateľov', zapni(fb, 'ub', B, 'DUHA-BBBB'), true);
  await t('C zapne priateľov', zapni(fc, 'uc', C, 'VLAK-CCCC'), true);
  await t('bezpečnosť: kód bez profilu s tým kódom neprejde (zaberanie kódov)', setDoc(doc(fc, 'kody', 'KOLO-ZZZZ'), { pid: C, rodina: 'uc' }), false);
  { const b = writeBatch(fc); b.set(doc(fc, 'profily', C), prof('uc', 'MRAK-CCCC')); b.set(doc(fc, 'kody', 'KVET-ZZZZ'), { pid: C, rodina: 'uc' });
    await t('bezpečnosť: kód iný ako v profile neprejde', b.commit(), false); }
  await t('bezpečnosť: kód s pid, ktoré nie je text, neprejde', setDoc(doc(fc, 'kody', 'LIST-ZZZZ'), { pid: 5, rodina: 'uc' }), false);
  await t('B pošle žiadosť A', ziadost(fb, 'ub', B, A), true);
  await t('B nepošle žiadosť druhýkrát', ziadost(fb, 'ub', B, A), false);
  await t('C nepošle žiadosť za B', ziadost(fc, 'uc', B, A), false);
  await t('A číta svoje žiadosti', getDocs(collection(fa, 'profily', A, 'ziadosti')), true);
  await t('C nečíta žiadosti A', getDocs(collection(fc, 'profily', A, 'ziadosti')), false);
  await t('C sa nepridá A za priateľa', setDoc(doc(fc, 'profily', A, 'priatelia', C), { kedy }), false);
  await t('B sa nepridá A za priateľa sám', setDoc(doc(fb, 'profily', B, 'priatelia', A), { kedy }), false);
  await t('B sa nezapíše do priateľov A sám', setDoc(doc(fb, 'profily', A, 'priatelia', B), { kedy }), false);
  { const b = writeBatch(fa); b.set(doc(fa, 'profily', A, 'priatelia', B), { kedy }); b.set(doc(fa, 'profily', B, 'priatelia', A), { kedy }); b.delete(doc(fa, 'profily', A, 'ziadosti', B));
    await t('A prijme žiadosť B (oboma smermi)', b.commit(), true); }
  await t('C nečíta priateľov A', getDocs(collection(fc, 'profily', A, 'priatelia')), false);
  await t('B pošle nálepku', addDoc(rozh(fb), { od: B, n: 'sova', kedy }), true);
  await t('A pošle hotovú vetu', addDoc(rozh(fa), { od: A, k: 'ahoj', kedy }), true);
  await t('neznáma veta neprejde', addDoc(rozh(fa), { od: A, k: 'nadavka', kedy }), false);
  await t('vlastný text neprejde', addDoc(rozh(fa), { od: A, k: 'ahoj', text: 'hocičo', kedy }), false);
  await t('nálepka aj veta naraz neprejde', addDoc(rozh(fa), { od: A, k: 'ahoj', n: 'sova', kedy }), false);
  await t('A nepíše za B', addDoc(rozh(fa), { od: B, n: 'sova', kedy }), false);
  await t('bezpečnosť: správa s vlastným id s HTML neprejde', setDoc(doc(fa, 'rozhovory', rid, 'spravy', '"><img src=x onerror=alert(1)>'), { od: A, n: 'sova', kedy }), false);
  await t('bezpečnosť: správa s krátkym vlastným id neprejde', setDoc(doc(fa, 'rozhovory', rid, 'spravy', 'abc'), { od: A, n: 'sova', kedy }), false);
  await t('bezpečnosť: správa s id ako z addDoc prejde', setDoc(doc(fa, 'rozhovory', rid, 'spravy', 'Ab3dEf6hIj9lMn2pQr5t'), { od: A, n: 'sova', kedy }), true);
  await t('A číta rozhovor', getDocs(query(rozh(fa), orderBy('kedy', 'desc'), limit(40))), true);
  await t('B pošle tému s hviezdami', addDoc(rozh(fb), { od: B, t: 'farma', h: 3, kedy }), true);
  await t('téma so zlým id neprejde', addDoc(rozh(fb), { od: B, t: 'Zlé ID!', h: 3, kedy }), false);
  await t('téma so 7 hviezdami neprejde', addDoc(rozh(fb), { od: B, t: 'farma', h: 7, kedy }), false);
  { const m = await addDoc(rozh(fb), { od: B, n: 'srdce', kedy });
    await t('A dá srdiečko na správu B', updateDoc(doc(fa, 'rozhovory', rid, 'spravy', m.id), { r: 'srdce' }), true);
    await t('B nedá srdiečko na vlastnú správu', updateDoc(doc(fb, 'rozhovory', rid, 'spravy', m.id), { r: 'srdce' }), false);
    await t('A nezmení obsah správy B', updateDoc(doc(fa, 'rozhovory', rid, 'spravy', m.id), { n: 'sova' }), false);
    await t('C nedá srdiečko', updateDoc(doc(fc, 'rozhovory', rid, 'spravy', m.id), { r: 'srdce' }), false);
    await t('A zruší srdiečko', updateDoc(doc(fa, 'rozhovory', rid, 'spravy', m.id), { r: deleteField() }), true); }
  await t('A zapíše Videné', setDoc(doc(fa, 'rozhovory', rid, 'citane', A), { kedy }), true);
  await t('A nezapíše Videné za B', setDoc(doc(fa, 'rozhovory', rid, 'citane', B), { kedy }), false);
  await t('B číta Videné od A', getDoc(doc(fb, 'rozhovory', rid, 'citane', A)), true);
  await t('C nečíta Videné', getDoc(doc(fc, 'rozhovory', rid, 'citane', A)), false);
  await t('C nečíta rozhovor A a B', getDocs(rozh(fc)), false);
  await t('C nepíše do rozhovoru A a B', addDoc(rozh(fc), { od: C, n: 'sova', kedy }), false);
  await t('C nepíše A, keď nie sú priatelia', addDoc(collection(fc, 'rozhovory', [A, C].sort().join('_'), 'spravy'), { od: C, n: 'sova', kedy }), false);
  // postavička z cudzieho dokumentu sa vykresľuje do SVG: žiadne znaky mimo písmen, číslic a #
  const zlyAv = { vlasy: 'kratke', koza: '"/><img src=x onerror=alert(1)>' };
  await t('profil so škodlivou farbou postavičky neprejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), avatar: zlyAv }), false);
  await t('profil s textom namiesto farby neprejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), avatar: { koza: 'red' } }), false);
  await t('profil s číslom v postavičke neprejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), avatar: { vlasy: 5 } }), false);
  await t('profil s dlhou hodnotou postavičky neprejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), avatar: { vlasy: 'a'.repeat(40) } }), false);
  await t('profil s platnou postavičkou prejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), avatar: { vlasy: 'kratke', farbaVlasov: '#2B2240', koza: '#FFE0C7', pozadie: '#D6E6FF' } }), true);
  await t('žiadosť so škodlivou postavičkou neprejde', setDoc(doc(fb, 'profily', A, 'ziadosti', B), { meno: 'Tomáš', avatar: zlyAv, rodina: 'ub', kedy: serverTimestamp() }), false);
  await t('A zmení svoj profil', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), body: 50 }), true);
  await t('profil s e-mailom neprejde', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), email: 'x@y.sk' }), false);
  await t('vlastný text neprejde, kým ho rodič nezapol', addDoc(rozh(fa), { od: A, x: 'Ahoj kamarát', kedy }), false);
  // 5.17 písanie: zmení ho len zápis s pisanieKedy (panel rodiča), nie celý profil zo zariadenia so starším stavom (appka do 5.16)
  const pisanie = (f, id, v) => updateDoc(doc(f, 'profily', id), { pisanie: v, pisanieKedy: serverTimestamp(), upravene: serverTimestamp() });
  await t('písanie: starší celý profil ho nezapne', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), pisanie: true }), false);
  await t('písanie: samotné pole bez času ho nezapne', updateDoc(doc(fa, 'profily', A), { pisanie: true, upravene: serverTimestamp() }), false);
  await t('písanie: vymyslený čas ho nezapne', updateDoc(doc(fa, 'profily', A), { pisanie: true, pisanieKedy: new Date(), upravene: serverTimestamp() }), false);
  await t('písanie: čas, ktorý nie je čas, neprejde', updateDoc(doc(fa, 'profily', A), { pisanieKedy: 'teraz', upravene: serverTimestamp() }), false);
  await t('písanie: cudzí rodič ho nezapne', pisanie(fc, A, true), false);
  await t('A zapne vlastný text', pisanie(fa, A, true), true);
  await t('vlastný text neprejde, keď ho zapol len jeden', addDoc(rozh(fa), { od: A, x: 'Ahoj kamarát', kedy }), false);
  await t('profil s pisanie nie bool neprejde', setDoc(doc(fb, 'profily', B), { ...prof('ub', 'DUHA-BBBB'), pisanie: 'ano', pisanieKedy: serverTimestamp() }), false);
  await t('B zapne vlastný text', pisanie(fb, B, true), true);
  await t('vlastný text prejde, keď je zapnutý obom', addDoc(rozh(fa), { od: A, x: 'Ahoj kamarát, ako sa máš?', kedy }), true);
  await t('prázdny text neprejde', addDoc(rozh(fa), { od: A, x: '', kedy }), false);
  await t('text nad 200 znakov neprejde', addDoc(rozh(fa), { od: A, x: 'a'.repeat(201), kedy }), false);
  await t('text s vetou naraz neprejde', addDoc(rozh(fa), { od: A, x: 'hm', k: 'ahoj', kedy }), false);
  await t('text nie je reťazec neprejde', addDoc(rozh(fa), { od: A, x: 5, kedy }), false);
  await t('písanie: pokrok ho nemení (nová appka)', updateDoc(doc(fa, 'profily', A), { body: 60, upravene: serverTimestamp() }), true);
  await t('písanie: celý profil s rovnakým stavom prejde (appka do 5.16)', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), body: 70, pisanie: true }), true);
  await t('písanie: starší celý profil ho nevypne', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), pisanie: false }), false);
  await t('písanie: profil bez poľa ho nevypne', setDoc(doc(fa, 'profily', A), prof('ua', 'SOVA-AAAA')), false);
  await t('A vypne vlastný text', pisanie(fa, A, false), true);
  await t('písanie: po vypnutí ho starší profil nevráti, ani keď je pokrok rovnaký', setDoc(doc(fa, 'profily', A), { ...prof('ua', 'SOVA-AAAA'), body: 70, pisanie: true }), false);
  await t('vlastný text neprejde po vypnutí', addDoc(rozh(fa), { od: A, x: 'Ahoj', kedy }), false);
  await t('hotová veta prejde aj bez písania', addDoc(rozh(fa), { od: A, k: 'ahoj', kedy }), true);
  await t('nálepka prejde aj bez písania', addDoc(rozh(fa), { od: A, n: 'sova', kedy }), true);
  await t('vlastný text neprejde ani od toho, kto ho má zapnutý', addDoc(rozh(fb), { od: B, x: 'Ahoj', kedy }), false);
  await t('písanie: vypnutie priateľov ho nechá, ako je', updateDoc(doc(fb, 'profily', B), { zapnute: false, kod: '', upravene: serverTimestamp() }), true);
  await t('vypnutému sa vlastný text nepíše', addDoc(rozh(fa), { od: A, x: 'Ahoj', kedy }), false);
  await t('B vypne priateľov', setDoc(doc(fb, 'profily', B), prof('ub', '', false)), true);
  await t('písanie: s novým profilom sa samo nezapne', setDoc(doc(fb, 'profily', B), { ...prof('ub', '', false), pisanie: true }), false);
  await t('vypnutému sa nepíše', addDoc(rozh(fa), { od: A, n: 'sova', kedy }), false);
  { const b = writeBatch(fa); b.delete(doc(fa, 'profily', A, 'priatelia', B)); b.delete(doc(fa, 'profily', B, 'priatelia', A)); await t('A odstráni priateľa B', b.commit(), true); }
  await t('stará rodina sa nezmenila (deti nečíta cudzí)', getDocs(collection(fc, 'rodiny', 'ua', 'deti')), false);
  { const av = { vlasy: 'kucery', farbaVlasov: '#B5713C', koza: '#FFE0C7', oci: 'mrk', usta: 'jazyk', okuliare: 'ziadne', tricko: '#FFD23F', vzor: 'pruhy', doplnok: 'ziadny', zvieratko: 'ziadne', kuzlo: 'ziadne', pozadie: '#FFE1E8' };
    const dt = { meno: 'Ema', vek: 'mladsi', avatar: av, body: 0, done: [], fav: [], dni: [], odznaky: [], kedy: {}, chyby: [], vybrate: [], poradie: Date.now(), verzia: 5, upravene: serverTimestamp() };
    await t('rodič uloží dieťa tak, ako ho posiela appka (poradie = Date.now)', setDoc(doc(fa, 'rodiny', 'ua', 'deti', 'dabc123xyz'), dt), true);
    const od = n => Array.from({ length: n }, (_, i) => 'o' + i);
    await t('dieťa so 150 odznakmi a 150 vybratými prejde (B10)', setDoc(doc(fa, 'rodiny', 'ua', 'deti', 'dabc123xyz'), { ...dt, odznaky: od(150), vybrate: od(150) }), true);
    await t('dieťa s 201 odznakmi neprejde', setDoc(doc(fa, 'rodiny', 'ua', 'deti', 'dabc123xyz'), { ...dt, odznaky: od(201) }), false); }

  // ---- profil rodiča (3.5) ----
  const rp = (o = {}) => ({ meno: 'Mama', ikona: 'r2', pin: { sol: 'c29sc29sc29sc29s', hash: 'aGFzaGhhc2hoYXNoaGFzaGhhc2g=', iter: 100000 }, nastavenia: { hnitie: { aaaa11: false } }, verzia: 1, upravene: serverTimestamp(), ...o });
  const rd = (f, u, id = 'profil') => doc(f, 'rodiny', u, 'rodic', id);
  await t('rodič A vytvorí svoj profil', setDoc(rd(fa, 'ua'), rp()), true);
  await t('rodič A prečíta svoj profil', getDoc(rd(fa, 'ua')), true);
  await t('rodič A zmení profil', setDoc(rd(fa, 'ua'), rp({ meno: 'Otec', nastavenia: {} })), true);
  await t('cudzí C nečíta profil rodiča A', getDoc(rd(fc, 'ua')), false);
  await t('cudzí C nezapíše profil rodiča A', setDoc(rd(fc, 'ua'), rp()), false);
  await t('cudzí C nezmaže profil rodiča A', deleteDoc(rd(fc, 'ua')), false);
  await t('neprihlásený nečíta profil rodiča', getDoc(rd(nik, 'ua')), false);
  await t('neprihlásený nezapíše profil rodiča', setDoc(rd(nik, 'ua'), rp()), false);
  await t('iný dokument než profil neprejde', setDoc(rd(fa, 'ua', 'iny'), rp()), false);
  await t('profil rodiča s e-mailom neprejde', setDoc(rd(fb, 'ub'), rp({ email: 'x@y.sk' })), false);
  await t('zlá ikona neprejde', setDoc(rd(fb, 'ub'), rp({ ikona: 'r9' })), false);
  await t('prázdne meno neprejde', setDoc(rd(fb, 'ub'), rp({ meno: '' })), false);
  await t('meno nad 20 znakov neprejde', setDoc(rd(fb, 'ub'), rp({ meno: 'a'.repeat(21) })), false);
  await t('čistý PIN namiesto hashu neprejde', setDoc(rd(fb, 'ub'), rp({ pin: { sol: 'c29sc29sc29sc29s', hash: '1234', iter: 100000 } })), false);
  await t('PIN s cudzím poľom neprejde', setDoc(rd(fb, 'ub'), rp({ pin: { sol: 'c29sc29sc29sc29s', hash: 'aGFzaGhhc2hoYXNoaGFzaGhhc2g=', iter: 100000, pin: '1234' } })), false);
  await t('viac než 8 prepínačov neprejde', setDoc(rd(fb, 'ub'), rp({ nastavenia: { hnitie: Object.fromEntries(Array.from({ length: 9 }, (_, i) => ['d' + i, true])) } })), false);
  await t('nastavenia s cudzím poľom neprejdú', setDoc(rd(fb, 'ub'), rp({ nastavenia: { iny: 1 } })), false);
  await t('profil bez času servera neprejde', setDoc(rd(fb, 'ub'), rp({ upravene: new Date() })), false);
  await t('rodič A zmaže svoj profil', deleteDoc(rd(fa, 'ua')), true);

  // ---- Štatistiky pre vlastníka (4.5) ----
  const st = (o = {}) => ({ od: '2026-11-01', posledne: '2026-11-07', verzia: 60, nazov: '4.5', mladsi: 1, starsi: 0, email: '', temy: 3, done: ['farma'], fav: [], hry: ['pexeso'], ang: 2, priatelia: 0, dni: ['2026-11-07'], upravene: serverTimestamp(), ...o });
  const vl = env.authenticatedContext('uvlastnik', { email: 'kudela.alexo@gmail.com', email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();
  const vlHeslo = env.authenticatedContext('ufalosny', { email: 'kudela.alexo@gmail.com', email_verified: true, firebase: { sign_in_provider: 'password' } }).firestore();
  const vlNeoverený = env.authenticatedContext('ufalosny2', { email: 'kudela.alexo@gmail.com', email_verified: false, firebase: { sign_in_provider: 'google.com' } }).firestore();
  const inyGoogle = env.authenticatedContext('uiny', { email: 'iny@gmail.com', email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();
  const sd = (f, u) => doc(f, 'statistiky', u);
  await t('bezpečnosť: štatistiky bez súhlasu rodiča neprejdú', setDoc(sd(fa, 'ua'), st()), false);
  await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'rodiny', 'ua', 'rodic', 'suhlas'), { verzia: 1, stat: false }); });
  await t('bezpečnosť: štatistiky so súhlasom „nie“ neprejdú', setDoc(sd(fa, 'ua'), st()), false);
  await env.withSecurityRulesDisabled(async c => { for (const u of ['ua', 'ub', 'ue']) await setDoc(doc(c.firestore(), 'rodiny', u, 'rodic', 'suhlas'), { verzia: 1, stat: true }); });
  await t('rodina A zapíše svoje štatistiky', setDoc(sd(fa, 'ua'), st()), true);
  await t('rodina B zapíše svoje štatistiky', setDoc(sd(fb, 'ub'), st({ mladsi: 0, starsi: 2 })), true);
  await t('rodina A zmení svoje štatistiky', setDoc(sd(fa, 'ua'), st({ temy: 4 })), true);
  await t('rodina B nezapíše štatistiky A', setDoc(sd(fb, 'ua'), st()), false);
  await t('neprihlásený nezapíše štatistiky', setDoc(sd(nik, 'ux'), st()), false);
  await t('štatistiky so zlým e-mailom neprejdú', setDoc(sd(fa, 'ua'), st({ email: 'nie e-mail' })), false);
  { const fe = env.authenticatedContext('ue', { email: 'rodic@example.com' }).firestore();
    await t('bezpečnosť: štatistiky s vlastným e-mailom prejdú', setDoc(sd(fe, 'ue'), st({ email: 'rodic@example.com' })), true);
    await t('bezpečnosť: štatistiky s cudzím e-mailom neprejdú', setDoc(sd(fe, 'ue'), st({ email: 'kudela.alexo@gmail.com' })), false);
    await t('bezpečnosť: štatistiky s e-mailom bez e-mailu v účte neprejdú', setDoc(sd(fa, 'ua'), st({ email: 'rodic@example.com' })), false); }
  await t('vlastník zablokuje účet', setDoc(doc(vl, 'blokovani', 'ub'), { email: 'x@y.sk', kedy: serverTimestamp() }), true);
  await t('vlastník číta zoznam blokovaných', getDocs(collection(vl, 'blokovani')), true);
  await t('cudzí nezablokuje účet', setDoc(doc(inyGoogle, 'blokovani', 'ua'), { email: 'x@y.sk', kedy: serverTimestamp() }), false);
  await t('rodina nečíta zoznam blokovaných', getDocs(collection(fb, 'blokovani')), false);
  await t('zablokovaná rodina nezapíše štatistiky', setDoc(sd(fb, 'ub'), st()), false);
  await t('zablokovaná rodina nezapíše dieťa', setDoc(doc(fb, 'rodiny', 'ub', 'deti', B), { meno: 'X' }), false);
  await t('zablokovaná rodina nevytvorí kód', setDoc(doc(fb, 'kody', 'QQQQ-BBBB'), { pid: B, rodina: 'ub' }), false);
  await t('zablokovaná rodina nepošle správu', addDoc(rozh(fb), { od: B, n: 'sova', kedy }), false);
  await t('zablokovaná rodina stále číta svoje dáta', getDocs(collection(fb, 'rodiny', 'ub', 'deti')), true);
  await t('vlastník odblokuje účet', deleteDoc(doc(vl, 'blokovani', 'ub')), true);
  await t('odblokovaná rodina zapíše štatistiky', setDoc(sd(fb, 'ub'), st()), true);
  await t('štatistiky s menom neprejdú', setDoc(sd(fa, 'ua'), st({ meno: 'Ema' })), false);
  await t('štatistiky s cudzím poľom (telefón) neprejdú', setDoc(sd(fa, 'ua'), st({ telefon: '0900' })), false);
  await t('štatistiky so zlým dňom neprejdú', setDoc(sd(fa, 'ua'), st({ od: 'včera' })), false);
  await t('štatistiky bez času servera neprejdú', setDoc(sd(fa, 'ua'), st({ upravene: new Date() })), false);
  await t('rodina A nečíta svoje štatistiky', getDoc(sd(fa, 'ua')), false);
  await t('rodina B nevypíše štatistiky', getDocs(collection(fb, 'statistiky')), false);
  await t('neprihlásený nevypíše štatistiky', getDocs(collection(nik, 'statistiky')), false);
  await t('iný Google účet nevypíše štatistiky', getDocs(collection(inyGoogle, 'statistiky')), false);
  await t('účet s heslom a e-mailom vlastníka nevypíše štatistiky', getDocs(collection(vlHeslo, 'statistiky')), false);
  await t('neoverený e-mail vlastníka nevypíše štatistiky', getDocs(collection(vlNeoverený, 'statistiky')), false);
  await t('vlastník vypíše štatistiky', getDocs(collection(vl, 'statistiky')), true);
  await t('vlastník nezapíše cudzie štatistiky', setDoc(sd(vl, 'ua'), st()), false);
  await t('vlastník nečíta deti rodiny A', getDocs(collection(vl, 'rodiny', 'ua', 'deti')), false);
  await t('vlastník nečíta profil rodiča A', getDoc(rd(vl, 'ua')), false);
  await t('vlastník nečíta profily detí', getDocs(collection(vl, 'profily')), false);
  await t('vlastník nečíta správy', getDocs(rozh(vl)), false);
  await t('rodina A zmaže svoje štatistiky', deleteDoc(sd(fa, 'ua')), true);
  await t('rodina B nezmaže cudzie štatistiky', deleteDoc(sd(fb, 'ub2')), false);

  // ---- Moja dedinka (5.1): rodiny/{uid}/deti/{id}/hra/dedinka ----
  { const DID = 'ddedinka01', dd = (f, u = 'ua', id = DID) => doc(f, 'rodiny', u, 'deti', id, 'hra', 'dedinka');
    const dok = (z = {}) => ({ v: 1, start: 0, dar: 100, minute: 0, zem: 2, miesta: { r2c2: ['chalupka', 0, ''] }, batoh: { lampa: 1 }, dary: { chalupka: 1 }, izba: {}, cesta: { mes: '2026-11', kroky: 5, vzate: [] },
      truhly: { temy: 0, cakaju: ['vitaj'], otv: 0, stupen: 0 }, hryDen: '', hryHv: 0, upravene: serverTimestamp(), ...z });
    const mapa = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['r' + (i % 5 + 1) + 'c' + (i % 8 + 1) + 'x' + i, ['sud', 0, '']]));
    await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'rodiny', 'ua', 'deti', DID), { meno: 'Ema', body: 50 }); });
    await t('dedinka: vlastník uloží štartovú dedinku', setDoc(dd(fa), dok()), true);
    await t('dedinka: vlastník ju prečíta', getDoc(dd(fa)), true);
    await t('dedinka: cudzí ju nečíta', getDoc(dd(fc)), false);
    await t('dedinka: cudzí nezapíše do cudzieho dieťaťa', setDoc(dd(fc, 'ua'), dok()), false);
    await t('dedinka: cudzí nezapíše do svojho dieťaťa, čo neexistuje', setDoc(dd(fc, 'uc'), dok()), false);
    await t('dedinka: minuté presne body + dar (150) prejde', setDoc(dd(fa), dok({ minute: 150 })), true);
    await t('dedinka: minuté viac ako body + dar (151) neprejde', setDoc(dd(fa), dok({ minute: 151 })), false);
    await t('bezpečnosť: dedinka: štart sa pri zmene nedá posunúť', setDoc(dd(fa), dok({ start: 40 })), false);
    await t('bezpečnosť: dedinka: štart sa nedá znížiť do mínusu', setDoc(dd(fa), dok({ start: -500 })), false);
    await deleteDoc(dd(fa));
    await t('bezpečnosť: dedinka: nová so štartom 30 a minuté 120 prejde', setDoc(dd(fa), dok({ start: 30, minute: 120 })), true);
    await t('bezpečnosť: dedinka: minuté nad body - štart + dar (121) neprejde', setDoc(dd(fa), dok({ start: 30, minute: 121 })), false);
    await deleteDoc(dd(fa)); await setDoc(dd(fa), dok());
    await t('dedinka: neznámy kľúč neprejde', setDoc(dd(fa), dok({ hocico: 1 })), false);
    await t('dedinka: iný názov dokumentu neprejde', setDoc(doc(fa, 'rodiny', 'ua', 'deti', DID, 'hra', 'iny'), dok()), false);
    await t('dedinka: 120 miest prejde', setDoc(dd(fa), dok({ miesta: mapa(120) })), true);
    await t('dedinka: 121 miest neprejde', setDoc(dd(fa), dok({ miesta: mapa(121) })), false);
    await t('dedinka: záporné minuté neprejde', setDoc(dd(fa), dok({ minute: -1 })), false);
    await t('dedinka: zem 6 neprejde', setDoc(dd(fa), dok({ zem: 6 })), false);
    await t('dedinka: zem 1 neprejde', setDoc(dd(fa), dok({ zem: 1 })), false);
    await t('dedinka: dar nad limit neprejde', setDoc(dd(fa), dok({ dar: 100001 })), false);
    await t('dedinka: desatinné číslo neprejde', setDoc(dd(fa), dok({ minute: 1.5 })), false);
    await t('dedinka: 31 zastávok neprejde', setDoc(dd(fa), dok({ cesta: { mes: '2026-11', kroky: 5, vzate: Array.from({ length: 31 }, (_, i) => i + 1) } })), false);
    await t('dedinka: bez času servera neprejde', setDoc(dd(fa), { ...dok(), upravene: 5 }), false);
    await t('dedinka: zablokovaný účet nezapíše', setDoc(dd(fb, 'ub', B), dok()), false);
    await t('dedinka: pravidlá dieťaťa ostali (cudzí kľúč v dieťati neprejde)', setDoc(doc(fa, 'rodiny', 'ua', 'deti', 'dabc123xyz'), { meno: 'Ema', hra: {} }), false);
    await t('dedinka: vlastník ju zmaže', deleteDoc(dd(fa)), true); }

  // ---- Súhlas rodiča a zmazanie účtu ----
  { const su = (f, u = 'ua') => doc(f, 'rodiny', u, 'rodic', 'suhlas'), s = (z = {}) => ({ verzia: 1, upravene: serverTimestamp(), ...z });
    await t('súhlas: rodič zapíše svoj', setDoc(su(fa), s()), true);
    await t('súhlas: rodič ho prečíta', getDoc(su(fa)), true);
    await t('súhlas: cudzí ho nečíta', getDoc(su(fc)), false);
    await t('súhlas: cudzí ho nezapíše', setDoc(su(fc), s()), false);
    await t('súhlas: neznámy kľúč neprejde', setDoc(su(fa), s({ hocico: 1 })), false);
    await t('súhlas: bez času servera neprejde', setDoc(su(fa), s({ upravene: 5 })), false);
    await t('súhlas: verzia 0 neprejde', setDoc(su(fa), s({ verzia: 0 })), false);
    await t('súhlas: so súhrnom áno aj nie prejde', setDoc(su(fa), s({ stat: true })), true);
    await t('súhlas: súhrn musí byť áno alebo nie', setDoc(su(fa), s({ stat: 'ano' })), false);
    await t('súhlas: iný dokument v rodic neprejde', setDoc(doc(fa, 'rodiny', 'ua', 'rodic', 'iny'), s()), false);
    const E = 'zmazee01', F = 'zmazff01', r2 = [E, F].sort().join('_');
    await env.withSecurityRulesDisabled(async c => { const f = c.firestore();
      for (const [u, id, kod] of [['ue', E, 'SOVA-EEEE'], ['uf', F, 'SOVA-FFFF']]) { await setDoc(doc(f, 'rodiny', u, 'deti', id), { meno: 'X', body: 5 }); await setDoc(doc(f, 'profily', id), { rodina: u, zapnute: true, kod }); await setDoc(doc(f, 'kody', kod), { pid: id, rodina: u }); }
      await setDoc(doc(f, 'profily', E, 'priatelia', F), { kedy: 1 }); await setDoc(doc(f, 'profily', F, 'priatelia', E), { kedy: 1 }); await setDoc(doc(f, 'profily', E, 'ziadosti', 'iny00001'), { rodina: 'ux' });
      await setDoc(doc(f, 'rozhovory', r2, 'spravy', 's1'), { od: E, n: 'sova' }); await setDoc(doc(f, 'rozhovory', r2, 'spravy', 's2'), { od: F, n: 'sova' });
      for (const p of [E, F]) await setDoc(doc(f, 'rozhovory', r2, 'citane', p), { kedy: 1 });
      await setDoc(doc(f, 'rodiny', 'ue', 'deti', E, 'hra', 'dedinka'), { v: 1 }); await setDoc(doc(f, 'rodiny', 'ue', 'rodic', 'profil'), { meno: 'M' }); await setDoc(doc(f, 'statistiky', 'ue'), { od: 'x' }); await setDoc(doc(f, 'pokrok', 'ue'), { meno: 'x' });
      await setDoc(doc(f, 'blokovani', 'uf'), { email: 'f@x.sk' }); });
    const fe = env.authenticatedContext('ue').firestore(), ff = env.authenticatedContext('uf').firestore(), sp = (f, id) => doc(f, 'rozhovory', r2, 'spravy', id);
    await t('zmazanie: cudzí nezmaže správu', deleteDoc(sp(fc, 's1')), false);
    await t('zmazanie: cudzí nezmaže Videné', deleteDoc(doc(fc, 'rozhovory', r2, 'citane', E)), false);
    await t('zmazanie: neprihlásený nezmaže správu', deleteDoc(sp(nik, 's1')), false);
    // presne to poradie, v akom maže appka (kod/33-cloud-pravne.js)
    await t('zmazanie: rodič vypíše správy', getDocs(collection(fe, 'rozhovory', r2, 'spravy')), true);
    for (const id of ['s1', 's2']) await t('zmazanie: rodič zmaže správu ' + id, deleteDoc(sp(fe, id)), true);
    for (const p of [E, F]) await t('zmazanie: rodič zmaže Videné ' + p, deleteDoc(doc(fe, 'rozhovory', r2, 'citane', p)), true);
    { const b = writeBatch(fe); b.delete(doc(fe, 'profily', E, 'priatelia', F)); b.delete(doc(fe, 'profily', F, 'priatelia', E)); await t('zmazanie: priateľstvo na oboch stranách', b.commit(), true); }
    await t('zmazanie: žiadosti pod profilom', deleteDoc(doc(fe, 'profily', E, 'ziadosti', 'iny00001')), true);
    { const b = writeBatch(fe); b.delete(doc(fe, 'profily', E)); b.delete(doc(fe, 'kody', 'SOVA-EEEE')); await t('zmazanie: profil a kód', b.commit(), true); }
    await t('zmazanie: dedinka', deleteDoc(doc(fe, 'rodiny', 'ue', 'deti', E, 'hra', 'dedinka')), true);
    await t('zmazanie: dieťa', deleteDoc(doc(fe, 'rodiny', 'ue', 'deti', E)), true);
    for (const c of [['rodiny', 'ue', 'rodic', 'profil'], ['rodiny', 'ue', 'rodic', 'suhlas'], ['pokrok', 'ue'], ['statistiky', 'ue']]) await t('zmazanie: ' + c.join('/'), deleteDoc(doc(fe, ...c)), true);
    // zablokovaný účet sa tiež smie zmazať
    await t('zmazanie: zablokovaný účet zmaže svoj profil priateľov', deleteDoc(doc(ff, 'profily', F)), true);
    await t('zmazanie: zablokovaný účet zmaže svoje dieťa', deleteDoc(doc(ff, 'rodiny', 'uf', 'deti', F)), true); }

  // ---- 5.17: žiadosti, zoznamy a značky zápisov ----
  { const G = 'gggg44', H = 'hhhh55', r = [G, H].sort().join('_'), fg = env.authenticatedContext('ug').firestore(), fh = env.authenticatedContext('uh').firestore();
    const zapis = (f, k, d) => env.withSecurityRulesDisabled(c => d ? setDoc(doc(c.firestore(), ...k), d) : deleteDoc(doc(c.firestore(), ...k)));
    for (const [u, id] of [['ug', G], ['uh', H]]) await zapis(0, ['rodiny', u, 'deti', id], { meno: 'X', body: 5 });
    await t('5.17: G zapne priateľov', zapni(fg, 'ug', G, 'SOVA-GGGG'), true);
    await t('5.17: H zapne priateľov', zapni(fh, 'uh', H, 'SOVA-HHHH'), true);
    const prijmi = (f, ja, on, zmaz) => { const b = writeBatch(f); b.set(doc(f, 'profily', ja, 'priatelia', on), { kedy }); b.set(doc(f, 'profily', on, 'priatelia', ja), { kedy }); if (zmaz) b.delete(doc(f, 'profily', ja, 'ziadosti', on)); return b.commit(); };
    await t('5.17: H pošle žiadosť G', ziadost(fh, 'uh', H, G), true);
    await t('5.17: H si svoju žiadosť prečíta', getDoc(doc(fh, 'profily', G, 'ziadosti', H)), true);
    await t('5.17: prijatie bez uzavretia žiadosti neprejde', prijmi(fg, G, H, false), false);
    await zapis(0, ['blokovani', 'ug'], { email: '' });
    await t('5.17: zablokovaný účet neprijme žiadosť', prijmi(fg, G, H, true), false);
    await zapis(0, ['blokovani', 'ug']);
    await t('5.17: prijatie s uzavretím žiadosti prejde', prijmi(fg, G, H, true), true);
    await t('5.17: vybavená žiadosť sa už nedá prečítať', getDoc(doc(fh, 'profily', G, 'ziadosti', H)), false);
    const m = await addDoc(collection(fh, 'rozhovory', r, 'spravy'), { od: H, n: 'sova', kedy });
    await zapis(0, ['blokovani', 'ug'], { email: '' });
    await t('5.17: zablokovaný účet nedá srdiečko', updateDoc(doc(fg, 'rozhovory', r, 'spravy', m.id), { r: 'srdce' }), false);
    await t('5.17: zablokovaný účet nezapíše Videné', setDoc(doc(fg, 'rozhovory', r, 'citane', G), { kedy }), false);
    await zapis(0, ['blokovani', 'ug']);
    await t('5.17: po odblokovaní srdiečko prejde', updateDoc(doc(fg, 'rozhovory', r, 'spravy', m.id), { r: 'srdce' }), true);
    { const b = writeBatch(fh); b.delete(doc(fh, 'profily', G, 'priatelia', H)); b.delete(doc(fh, 'profily', H, 'priatelia', G)); await t('5.17: H odoberie G', b.commit(), true); }
    await t('5.17: po odobratí treba novú žiadosť', prijmi(fg, G, H, true), false);
    const p5 = Array.from({ length: 5 }, (_, i) => 'velmi-dlhy-odznak-cislo-000' + i);
    await t('5.17: profil s piatimi odznakmi prejde', setDoc(doc(fg, 'profily', G), { ...prof('ug', 'SOVA-GGGG'), posledne: p5 }), true);
    await t('5.17: profil bez odznakov prejde', setDoc(doc(fg, 'profily', G), { ...prof('ug', 'SOVA-GGGG'), posledne: [] }), true);
    await t('5.17: profil s dlhým textom v odznakoch neprejde', setDoc(doc(fg, 'profily', G), { ...prof('ug', 'SOVA-GGGG'), posledne: ['a'.repeat(201)] }), false);
    await t('5.17: profil s mapou v odznakoch neprejde', setDoc(doc(fg, 'profily', G), { ...prof('ug', 'SOVA-GGGG'), posledne: [{ a: 1 }] }), false);
    { // 5.17: misie, angličtina a hry v samostatnom dokumente hra/postup
      const kde = (f, u = 'ug', id = G, dok = 'postup') => doc(f, 'rodiny', u, 'deti', id, 'hra', dok);
      const p = (z = {}) => ({ v: 1, mis: { hot: { zv01: '2026-12-25' }, den: '2026-12-25', dnes: 'zv01' }, mu: 2, ang: { dni: { '2026-12-25': 0 }, den: '2026-12-25' }, skup: { farby: { n: 1, ch: 0 } }, hry: { pexeso: 9 }, ur: { tangram: 2 }, poc: 5, hv: { 'm2026-12-25': 'a.1:10' }, zn: 'a.1', upravene: serverTimestamp(), ...z });
      const mapa = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['k' + i, 1]));
      await t('postup: rodič ho založí', setDoc(kde(fg), p()), true);
      await t('postup: rodič ho prečíta', getDoc(kde(fg)), true);
      await t('postup: rodič doplní odmeny', updateDoc(kde(fg), { hv: { 'm2026-12-25': 'a.1:10 b.1:12' }, upravene: serverTimestamp() }), true);
      await t('postup: cudzí ho nečíta', getDoc(kde(fh)), false);
      await t('postup: cudzí ho nezapíše', setDoc(kde(fh), p()), false);
      await t('postup: cudzí ho nezmaže', deleteDoc(kde(fh)), false);
      await t('postup: neprihlásený ho nečíta', getDoc(kde(nik)), false);
      await t('postup: dieťa, ktoré nie je, neprejde', setDoc(kde(fg, 'ug', 'nikto00001'), p()), false);
      for (const [n, z] of Object.entries({ 'pole navyše': { navyse: 1 }, 'iná verzia': { v: 2 }, 'náročnosť 4': { mu: 4 }, 'záporný počet': { poc: -1 }, 'počet ako text': { poc: '5' }, 'rekordy ako zoznam': { hry: [1] }, 'priveľa hier': { hry: mapa(81) }, 'priveľa misií': { mis: { hot: mapa(501), den: '', dnes: '' } },
        'misie s poľom navyše': { mis: { hot: {}, den: '', dnes: '', x: 1 } }, 'priveľa dní': { ang: { dni: mapa(1001), den: '' } }, 'priveľa odmien': { hv: mapa(201) }, 'dlhé značky': { zn: 'x'.repeat(401) }, 'čas z telefónu': { upravene: 5 } })) await t('postup: ' + n + ' neprejde', setDoc(kde(fg), p(z)), false);
      await t('postup: plný dokument prejde', setDoc(kde(fg), p({ mis: { hot: mapa(500), den: '', dnes: '' }, ang: { dni: mapa(1000), den: '' }, hv: mapa(200), hry: mapa(80), ur: mapa(80), skup: mapa(60) })), true);
      await t('postup: jeho obsah pod iným menom neprejde', setDoc(kde(fg, 'ug', G, 'iny'), p()), false);
      await t('postup: rodič ho zmaže', deleteDoc(kde(fg)), true);
    }
    const od = (f, u = 'ug', id = G) => doc(f, 'rodiny', u, 'deti', id, 'hra', 'ziadosti'), o = (z = {}) => ({ komu: { [H]: 'Ema' }, upravene: serverTimestamp(), ...z });
    await t('5.17: odoslané žiadosti: rodič zapíše svoje', setDoc(od(fg), o(), { merge: true }), true);
    await t('5.17: odoslané žiadosti: rodič jednu uberie', setDoc(od(fg), { komu: { [H]: deleteField() }, upravene: serverTimestamp() }, { merge: true }), true);
    await t('5.17: odoslané žiadosti: cudzí ich nečíta', getDoc(od(fh)), false);
    await t('5.17: odoslané žiadosti: cudzí ich nezapíše', setDoc(od(fh), o()), false);
    await t('5.17: odoslané žiadosti: neznámy kľúč neprejde', setDoc(od(fg), o({ hocico: 1 })), false);
    await t('5.17: odoslané žiadosti: nad 60 neprejde', setDoc(od(fg), o({ komu: Object.fromEntries(Array.from({ length: 61 }, (_, i) => ['d' + i, 'x'])) })), false);
    await t('5.17: odoslané žiadosti: pod neexistujúcim dieťaťom neprejdú', setDoc(od(fg, 'ug', 'nieje001'), o()), false);
    await t('5.17: odoslané žiadosti: rodič ich zmaže', deleteDoc(od(fg)), true);
    // najväčší profil a dedinka, aké appka vie poslať, aj so značkami zápisov (kedy._ a cesta.z)
    const zn = Array.from({ length: 20 }, (_, i) => 'abcdef.zz' + i).join(' '), ids = (n, d = 28) => Array.from({ length: n }, (_, i) => ('tema-' + i + '-').padEnd(d, 'x'));
    const dt = { meno: 'Ema', vek: 'starsi', avatar: { vlasy: 'kratke', koza: '#FFE0C7' }, body: 1000000, done: ids(500), fav: ids(500), dni: Array.from({ length: 400 }, () => '2026-12-24'), odznaky: ids(200), vybrate: ids(200),
      kedy: { ...Object.fromEntries(ids(499).map(x => [x, '2026-12-24'])), _: zn }, chyby: ids(60), poradie: Date.now(), verzia: 5, upravene: serverTimestamp() };
    await t('5.17: najväčší profil dieťaťa so značkami prejde', setDoc(doc(fg, 'rodiny', 'ug', 'deti', G), dt), true);
    await t('5.17: dedinka so značkami prejde', setDoc(doc(fg, 'rodiny', 'ug', 'deti', G, 'hra', 'dedinka'), { v: 1, start: 0, dar: 100, minute: 0, zem: 2, miesta: {}, batoh: {}, dary: {}, izba: {}, cesta: { mes: '2026-12', kroky: 5, vzate: [], z: zn }, truhly: { cakaju: [] }, hryDen: '', hryHv: 0, upravene: serverTimestamp() }), true); }

  await require('./pravidla-x.js')({ env, t, prof });

  await env.clearFirestore(); await env.cleanup();
  console.log('Pravidlá: prešlo', ok.length, 'z', ok.length + zle.length);
  if (zle.length) { console.log('ZLYHALO:\n- ' + zle.join('\n- ')); process.exit(1); }
  process.exit(0);
})().catch(e => { console.error('CHYBA', e); process.exit(1); });

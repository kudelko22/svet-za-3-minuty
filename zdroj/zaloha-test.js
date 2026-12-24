// Skúšky zálohy a obnovy bez emulátora a bez internetu: šifrovanie, cesty, mazanie starých, heslo, výpadky. Spustenie: npm run test:zaloha
// Skúška celej cesty na emulátore: zdroj/zaloha-emulator-test.js
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), crypto = require('crypto'), { spawnSync, execFileSync } = require('child_process'), { PassThrough } = require('stream');
const assert = require('assert');
const J = require('./zaloha-jadro.js'), { zaloha, NEUPLNA } = require('./zaloha.js'), { presun, davky, obnova } = require('./obnova.js');

const TMP = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), 'zaloha čšž ')), HESLO = 'vymyslené heslo 123';
let n = 0; const zle = [];
const skus = async (nazov, f) => { n++; try { await f(); } catch (e) { zle.push(nazov); console.error('CHYBA: ' + nazov + '\n  ' + (e.stack || e).split('\n').slice(0, 4).join('\n  ')); } };
const padne = (f, vzor) => assert.throws(f, e => e instanceof J.Zlyhanie && vzor.test(e.message) || assert.fail('iná chyba: ' + e.message));
const spadne = (p, vzor) => assert.rejects(p, e => (vzor.test(J.vysvetli(e)) || assert.fail('iná chyba: ' + e.message)));
const priecinok = m => { const p = path.join(TMP, m); fs.mkdirSync(p, { recursive: true }); return p; };
const DEMO = 'demo-skuska', dok = (c, fields = {}, p = DEMO) => ({ name: `projects/${p}/databases/(default)/documents/${c}`, fields, createTime: '2026-01-01T00:00:00Z', updateTime: '2026-01-01T00:00:00Z' });

function vyrob(p, projekt, cas, dokumentov = 1, heslo = HESLO) {
  const { opis, obsah } = J.zloz({ projekt, casCitania: cas.toISOString(), dokumenty: Array.from({ length: dokumentov }, (_, i) => dok('pokrok/' + i, {}, projekt)), ucty: null, sposob: 'naraz' });
  const meno = J.nazov(projekt, cas); J.ulozOverene({ priecinok: p, meno, obsah, heslo, opis, udaje: { projekt, vytvorene: cas.toISOString(), dokumentov } }); return meno;
}

// napodobenina servera s N dokumentmi; `chyba` mení odpoveď
async function server(dokumenty, chyba) {
  const videne = [];
  const s = http.createServer((q, o) => {
    let t = ''; q.on('data', d => t += d); q.on('end', () => {
      const telo = t && q.headers['content-type'] === 'application/json' ? JSON.parse(t) : t; videne.push(q.method + ' ' + q.url);
      const odp = (x, k = 200) => { o.writeHead(k, { 'content-type': 'application/json' }); o.end(typeof x === 'string' ? x : JSON.stringify(x)); };
      const c = chyba && chyba(q.url, telo, videne.length); if (c === 'spadni') return q.socket.destroy(); if (c) return odp(c.telo, c.kod || 200);
      if (q.url.endsWith(':batchGet')) return odp([{ missing: 'x', readTime: '2026-01-02T00:00:00Z' }]);
      if (q.url.endsWith(':runAggregationQuery')) return odp([{ result: { aggregateFields: { n: { integerValue: String(dokumenty.length) } } } }]);
      if (q.url.endsWith(':listCollectionIds')) return odp({ collectionIds: [...new Set(dokumenty.map(d => J.cesta(d.name)[0]))] });
      const sq = telo.structuredQuery, od = sq.startAt ? dokumenty.findIndex(d => d.name === sq.startAt.values[0].referenceValue) + 1 : 0;
      odp([...dokumenty.slice(od, od + sq.limit).map(document => ({ document })), { done: true }]);
    });
  });
  await new Promise(r => s.listen(0, '127.0.0.1', r));
  return { adresa: '127.0.0.1:' + s.address().port, videne, koniec: () => { s.closeAllConnections(); s.close(); } };
}
const io = (navyse = {}) => { const text = []; return { text, hlas: t => text.push(t), heslo: async () => HESLO, otazka: async () => assert.fail('nečakaná otázka'), siet: { odstup: 1, pokusov: 3 }, nastavenie: path.join(TMP, 'nastavenie.json'), strana: 3, ...navyse }; };
const DOKUMENTY = Array.from({ length: 8 }, (_, i) => dok('pokrok/d' + i, { n: { integerValue: String(i) } }));

(async () => {
  /* šifrovanie */
  const obsah = Buffer.from('Ľubomíra Žofia 🦉 tajný obsah'.repeat(50)), subor = J.zasifruj(obsah, HESLO, { projekt: DEMO });
  await skus('zašifruje a otvorí', () => { const r = J.desifruj(subor, HESLO); assert(r.obsah.equals(obsah)); assert.equal(r.hlavicka.projekt, DEMO); });
  await skus('v súbore nie je čitateľný obsah ani heslo', () => { for (const t of ['Žofia', HESLO, 'tajný']) assert(!subor.includes(Buffer.from(t))); });
  await skus('soľ a nonce sú vždy iné', () => { const a = J.rozober(subor).hlavicka, b = J.rozober(J.zasifruj(obsah, HESLO, {})).hlavicka; assert.notEqual(a.sol, b.sol); assert.notEqual(a.nonce, b.nonce); });
  await skus('zlé heslo', () => padne(() => J.desifruj(subor, HESLO + 'x'), /Heslo nesedí/));
  await skus('heslo s mäkčeňom napísané dvoma spôsobmi', () => assert(J.desifruj(J.zasifruj(obsah, 'čučoriedka 12', {}), 'čučoriedka 12'.normalize('NFD')).obsah.equals(obsah)));
  await skus('zmenený bajt kdekoľvek, skrátený a predĺžený súbor', () => {
    for (const i of [9, 20, 60, subor.length - 100, subor.length - 40, subor.length - 1]) { const z = Buffer.from(subor); z[i] ^= 1; padne(() => J.rozober(z), /poškodený/); }
    for (const z of [subor.subarray(0, 5), subor.subarray(0, 40), subor.subarray(0, -1), Buffer.concat([subor, Buffer.from('x')]), Buffer.alloc(0)]) padne(() => J.rozober(z), /poškodený|nie je záloha/);
  });
  await skus('zmenená hlavička s prepočítaným odtlačkom neprejde', () => {
    const z = Buffer.from(subor.toString('latin1').replace('demo-skuska', 'demo-inaksi'), 'latin1').subarray(0, -32), s = Buffer.concat([z, crypto.createHash('sha256').update(z).digest()]);
    J.rozober(s); assert.throws(() => J.desifruj(s, HESLO), J.Zlyhanie);
  });

  /* obsah */
  await skus('typy hodnôt prežijú zloženie', () => {
    const fields = JSON.parse('{"i":{"integerValue":"9223372036854775807"},"i1":{"integerValue":"1"},"d1":{"doubleValue":1.0},"mz":{"doubleValue":-0.0},"nan":{"doubleValue":"NaN"},"inf":{"doubleValue":"-Infinity"},"t":{"timestampValue":"2026-01-01T00:00:00.123456Z"},"m":{"mapValue":{"fields":{"__proto__":{"nullValue":null},"x":{"arrayValue":{"values":[{"doubleValue":-0.0}]}}}}},"em":{"mapValue":{}},"ea":{"arrayValue":{}}}');
    const d = J.zachovajCisla(dok('a/b', fields)), { opis, obsah } = J.zloz({ projekt: DEMO, casCitania: 'x', dokumenty: [d], ucty: [{ localId: 'u' }], sposob: 'naraz' }), r = J.rozloz(obsah);
    assert.equal(J.kanon(r.dokumenty[0].fields), J.kanon(fields)); assert.equal(r.dokumenty[0].fields.mz.doubleValue, '-0'); assert.equal(r.dokumenty[0].fields.m.mapValue.fields.x.arrayValue.values[0].doubleValue, '-0');
    assert(Object.keys(r.dokumenty[0].fields.m.mapValue.fields).includes('__proto__')); assert.notEqual(J.kanon(r.dokumenty[0].fields.i1), J.kanon(r.dokumenty[0].fields.d1)); assert.equal(opis.uctov, 1);
    const z = Buffer.from(obsah); z[z.length - 5] ^= 1; assert.throws(() => J.rozloz(z), J.Zlyhanie);
  });
  await skus('porovnanie podľa významu nezamení typy', () => {
    const k = v => J.kanonPoli({ v }), rovne = [[{ geoPointValue: {} }, { geoPointValue: { latitude: 0, longitude: 0 } }], [{ mapValue: {} }, { mapValue: { fields: {} } }], [{ arrayValue: {} }, { arrayValue: { values: [] } }], [{ timestampValue: '2026-01-01T00:00:00Z' }, { timestampValue: '2026-01-01T00:00:00.000Z' }], [{ timestampValue: '2026-01-01T00:00:00.5Z' }, { timestampValue: '2026-01-01T00:00:00.500Z' }]];
    for (const [a, b] of rovne) assert.equal(k(a), k(b));
    for (const [a, b] of [[{ integerValue: '1' }, { doubleValue: 1 }], [{ integerValue: '1' }, { stringValue: '1' }], [{ mapValue: {} }, { arrayValue: {} }], [{ nullValue: null }, { stringValue: '' }], [{ timestampValue: '2026-01-01T00:00:00.1Z' }, { timestampValue: '2026-01-01T00:00:00.01Z' }], [{ timestampValue: '2026-01-01T00:00:10Z' }, { timestampValue: '2026-01-01T00:00:01Z' }], [{ doubleValue: '-0' }, { doubleValue: 0 }]]) assert.notEqual(k(a), k(b));
  });
  await skus('druhy dokumentov', () => assert.deepEqual(J.podlaDruhov([dok('rodiny/u/deti/1'), dok('rodiny/u/deti/2'), dok('rodiny/u/deti/2/hra/dedinka'), dok('kody/x')]), { kody: 1, 'rodiny/*/deti': 2, 'rodiny/*/deti/*/hra': 1 }));
  await skus('účty: odtlačok hesla sa nikdy neprevezme', () => { const u = J.cistyUcet({ localId: 'a', email: 'a@example.com', passwordHash: 'X', salt: 'Y', rawPassword: 'Z', disabled: true, providerUserInfo: [{ providerId: 'password', rawId: 'a', heslo: 'Q' }] }); assert.deepEqual(u, { localId: 'a', email: 'a@example.com', disabled: true, providerUserInfo: [{ providerId: 'password', rawId: 'a' }] }); });
  await skus('presun do iného projektu mení len mená a odkazy', () => {
    const p = 'projects/svet-za-3-minuty/databases/(default)/documents/kody/a', q = 'projects/demo-x/databases/(default)/documents/kody/a', cudzi = 'projects/svet-za-3-minuty-2/databases/(default)/documents/a/b';
    const d = presun(dok('a/b', { r: { referenceValue: p }, t: { stringValue: p }, c: { referenceValue: cudzi }, l: { arrayValue: { values: [{ mapValue: { fields: { r: { referenceValue: p } } } }] } } }, 'svet-za-3-minuty'), 'svet-za-3-minuty', 'demo-x');
    assert.equal(d.name, 'projects/demo-x/databases/(default)/documents/a/b'); assert.equal(d.fields.r.referenceValue, q); assert.equal(d.fields.t.stringValue, p); assert.equal(d.fields.c.referenceValue, cudzi); assert.equal(d.fields.l.arrayValue.values[0].mapValue.fields.r.referenceValue, q);
  });
  await skus('dávky podľa počtu aj veľkosti', () => { assert.deepEqual(davky(Array(700).fill({ a: 1 })).map(d => d.length), [300, 300, 100]); assert.deepEqual(davky(Array(5).fill({ a: 'x'.repeat(1.5e6) })).map(d => d.length), [2, 2, 1]); });

  /* cesty */
  const repo = priecinok('repo'); fs.mkdirSync(path.join(repo, '.git')); fs.mkdirSync(path.join(repo, 'dnu'));
  const strom = priecinok('pracovny strom'); fs.writeFileSync(path.join(strom, '.git'), 'gitdir: x');
  const appka = priecinok('kopia appky'); fs.writeFileSync(path.join(appka, 'firebase.json'), '{}');
  const von = priecinok('von'); fs.symlinkSync(path.join(repo, 'dnu'), path.join(von, 'odkaz'), 'junction'); fs.symlinkSync(von, path.join(repo, 'odkaz von'), 'junction');
  await skus('repozitár, pracovný strom a kópia appky sa odmietnu', () => { for (const c of [repo, path.join(repo, 'dnu'), path.join(repo, 'nový', 'hlboko'), strom, path.join(appka, 'x'), __dirname, path.join(__dirname, '..'), path.join(repo, '.git', 'x')]) padne(() => J.skontrolujMiesto(c, 'Záloha'), /repozitári/); });
  await skus('odkaz do repozitára aj z repozitára', () => { for (const c of [path.join(von, 'odkaz'), path.join(von, 'odkaz', 'nový'), path.join(repo, 'odkaz von'), path.join(repo, 'odkaz von', 'x')]) padne(() => J.skontrolujMiesto(c, 'Záloha'), /repozitári/); });
  await skus('odkaz, ktorý nikam nevedie', () => { const c = path.join(von, 'mrtvy'); fs.symlinkSync(path.join(TMP, 'nejestvuje'), c, 'junction'); padne(() => J.skontrolujMiesto(path.join(c, 'x'), 'Záloha'), /odkaz/); fs.rmdirSync(c); });
  await skus('relatívna cesta a iná veľkosť písmen', () => { padne(() => J.skontrolujMiesto(path.relative(process.cwd(), __dirname) || '.', 'Záloha'), /repozitári/); padne(() => J.skontrolujMiesto(repo.toUpperCase(), 'Záloha'), /repozitári/); padne(() => J.skontrolujMiesto(von + '/../repo/dnu', 'Záloha'), /repozitári/); });
  await skus('priečinok s medzerou a diakritikou mimo repozitára prejde', () => J.skontrolujMiesto(path.join(TMP, 'Moje zálohy', 'žľab'), 'Záloha'));

  /* kľúč: vymyslený pár vyrobený len pre túto skúšku, k ničomu nepatrí */
  const par = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, publicKeyEncoding: { type: 'spki', format: 'pem' }, privateKeyEncoding: { type: 'pkcs8', format: 'pem' } });
  const kl = (navyse, p = von, m = 'k.json') => { const c = path.join(p, m); fs.writeFileSync(c, JSON.stringify({ type: 'service_account', project_id: J.OSTRY_PROJEKT, private_key_id: 'skuska', private_key: par.privateKey, client_email: `zaloha@${J.OSTRY_PROJEKT}.iam.gserviceaccount.com`, token_uri: 'https://zly.example.com/token', ...navyse })); return c; };
  await skus('dobrý kľúč prejde', () => assert.equal(J.nacitajKluc(kl({})).id, 'skuska'));
  await skus('kľúč v repozitári, v OneDrive, iný projekt, kľúč s právom meniť, nie kľúč', () => {
    padne(() => J.nacitajKluc(kl({}, repo)), /repozitári/); padne(() => J.nacitajKluc(path.join(von, 'odkaz', 'k.json')), /repozitári/);
    padne(() => J.nacitajKluc(kl({}, priecinok('OneDrive - Doma'))), /OneDrive/);
    padne(() => J.nacitajKluc(kl({ project_id: 'iny' })), /inému|iného/); padne(() => J.nacitajKluc(kl({ client_email: `firebase-adminsdk-ab@${J.OSTRY_PROJEKT}.iam.gserviceaccount.com` })), /meniť/); padne(() => J.nacitajKluc(kl({ client_email: `${J.OSTRY_PROJEKT}@appspot.gserviceaccount.com` })), /meniť/);
    padne(() => J.nacitajKluc(kl({ type: 'authorized_user' })), /nie je kľúč/); padne(() => J.nacitajKluc(path.join(von, 'niet.json')), /nenašiel/);
    fs.writeFileSync(path.join(von, 'text.json'), 'tajomstvo'); assert.throws(() => J.nacitajKluc(path.join(von, 'text.json')), e => !/tajomstvo/.test(e.message));
  });

  /* mazanie starých */
  await skus('nechá 8 úplných, cudzích súborov sa nedotkne', () => {
    const p = priecinok('plný'), den = i => new Date(2026, 0, i, 12), mena = Array.from({ length: 11 }, (_, i) => vyrob(p, DEMO, den(i + 1)));
    const ostra = vyrob(p, 'demo-ina', den(1)), kopia = 'kópia ' + mena[0], premenovana = J.nazov(DEMO, new Date(2020, 0, 1)), falosna = J.nazov(DEMO, new Date(2019, 0, 1)), poskodena = J.nazov(DEMO, new Date(2018, 0, 1));
    fs.copyFileSync(path.join(p, mena[0]), path.join(p, kopia)); fs.copyFileSync(path.join(p, mena[0]), path.join(p, premenovana)); fs.writeFileSync(path.join(p, falosna), 'moje poznámky'); fs.writeFileSync(path.join(p, poskodena), fs.readFileSync(path.join(p, mena[1])).subarray(0, 300)); fs.mkdirSync(path.join(p, J.nazov(DEMO, new Date(2017, 0, 1))));
    const r = J.zmazStare(p, DEMO, mena[10]); assert.deepEqual(r.zmazane.sort(), mena.slice(0, 3)); assert.equal(r.ostalo, 8);
    const su = fs.readdirSync(p); for (const m of [...mena.slice(3), ostra, kopia, premenovana, falosna, poskodena]) assert(su.includes(m), m); assert.equal(su.length, 8 + 6);
  });
  await skus('novú zálohu nezmaže, ani keď sú ostatné z budúcnosti', () => { const p = priecinok('budúcnosť'); for (let i = 1; i < 10; i++) vyrob(p, DEMO, new Date(2030, 0, i)); const nova = vyrob(p, DEMO, new Date(2026, 0, 1)); J.zmazStare(p, DEMO, nova); assert(fs.existsSync(path.join(p, nova))); assert.equal(fs.readdirSync(p).length, 8); });

  /* heslo z klávesnice */
  const klavesnica = async kusy => { const vstup = new PassThrough(), vystup = new PassThrough(); vstup.isTTY = true; vstup.setRawMode = () => {}; let von = ''; vystup.on('data', d => von += d); const p = J.citajTajne('Heslo: ', { vstup, vystup }); p.catch(() => {}); for (const k of kusy) { vstup.write(k); await new Promise(setImmediate); } return [await p, von]; };
  await skus('heslo: mazanie, šípky, rozdelené písmeno, nič sa nevypíše', async () => { const c = Buffer.from('č'); const [h, v] = await klavesnica(['abx', '\x7f', '\x1b[D', c.subarray(0, 1), c.subarray(1), '🦉', '\r']); assert.equal(h, 'abč🦉'); assert.equal(v, 'Heslo: \n'); });
  await skus('heslo: vložené naraz aj s Enterom', async () => assert.equal((await klavesnica(['vložené heslo\r\n']))[0], 'vložené heslo'));
  await skus('heslo: Ctrl+C a vstup, ktorý nie je klávesnica', async () => { await spadne(klavesnica(['ab\x03']), /Prerušené/); await spadne(J.citajTajne('', { vstup: new PassThrough(), vystup: new PassThrough() }), /z klávesnice/); });

  /* celý beh proti napodobenine servera */
  const beh = async (p, chyba, navyse, dokumenty = DOKUMENTY, argy = []) => { const s = await server(dokumenty, chyba), i = io(navyse); try { return { ...await zaloha(['--emulator', s.adresa, '--projekt', DEMO, '--do', p, ...argy], i), text: i.text.join('\n'), videne: s.videne }; } finally { s.koniec(); } };
  const cisty = path.join(TMP, 'Nové zálohy č. 1');
  await skus('dobrý beh: stránky, počet čítaní, hlásenie, kontrola súboru', async () => {
    const r = await beh(cisty); assert.match(r.text, /ZÁLOHA JE ÚPLNÁ/); assert.equal(r.opis.dokumentov, 8); assert.equal(r.citani, 1 + 1 + 8 + 1 + 1); assert.deepEqual(fs.readdirSync(cisty), [path.basename(r.cesta)]);
    assert(!r.text.includes(HESLO)); const i = io(); await obnova([r.cesta, '--len-kontrola'], i); assert.match(i.text.join('\n'), /KONTROLA V PORIADKU/);
  });
  const stara = fs.readdirSync(cisty);
  const nepodari = (nazov, vzor, chyba, navyse, dokumenty, argy) => skus('neúplné: ' + nazov, async () => { await spadne(beh(cisty, chyba, navyse, dokumenty, argy), vzor); assert.deepEqual(fs.readdirSync(cisty), stara); });
  const druha = (u, t) => u.endsWith(':runQuery') && t.structuredQuery.startAt;
  await nepodari('spojenie padá od druhej strany', /vypadlo/, (u, t) => druha(u, t) && 'spadni');
  await nepodari('useknutá odpoveď', /vypadlo/, (u, t) => druha(u, t) && { telo: '[{"document":{"name":"x"' });
  await nepodari('chyba ukrytá v odpovedi 200', /500/, (u, t) => druha(u, t) && { telo: [{ error: { code: 500, message: 'x' } }] });
  await nepodari('minutá kvóta', /kvóta/, (u, t) => druha(u, t) && { kod: 429, telo: { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'x' } } });
  await nepodari('odmietnutý prístup', /odmietol/, () => ({ kod: 403, telo: { error: { code: 403, status: 'PERMISSION_DENIED', message: 'x' } } }));
  await nepodari('server skončí priskoro', /hlási 8/, (u, t) => druha(u, t) && { telo: [{ done: true }] });
  await nepodari('chýba kolekcia', /kolekcia/, u => u.endsWith(':listCollectionIds') && { telo: { collectionIds: ['pokrok', 'kody'] } });
  await nepodari('prázdna databáza', /ani jeden dokument/, null, {}, []);
  await nepodari('priveľa čítaní', /45000/, null, {}, DOKUMENTY, ['--najviac-citani', '5']);
  await nepodari('plný disk', /miesta/, null, { zapis: (c, b, o) => { fs.writeFileSync(c, b.subarray(0, 100), o); throw Object.assign(new Error('x'), { code: 'ENOSPC' }); } });
  await nepodari('disk zapísal niečo iné', /poškodený/, null, { zapis: (c, b, o) => { const z = Buffer.from(b); z[z.length >> 1] ^= 1; fs.writeFileSync(c, z, o); } });
  await nepodari('krátke heslo', /krátke/, null, { heslo: async () => 'krátke' });
  let kolko = 0; await nepodari('heslá sa nezhodujú', /nezhodujú/, null, { heslo: async () => HESLO + kolko++ });
  await nepodari('iné heslo ako minule bez súhlasu', /iné ako minule/, null, { heslo: async () => 'celkom iné heslo', otazka: async () => 'nie' });
  await skus('krátky výpadok sa prekoná', async () => { let raz = 0; const r = await beh(path.join(TMP, 'výpadok'), (u, t) => druha(u, t) && !raz++ && 'spadni'); assert.equal(r.opis.dokumentov, 8); });
  await skus('výrazne menej dokumentov: nová sa uloží, staré ostanú', async () => { const p = priecinok('úbytok'); for (let i = 1; i < 10; i++) vyrob(p, DEMO, new Date(2026, 0, i), 100); const r = await beh(p); assert.match(r.text, /POZOR: v niektorej staršej zálohe je 100/); assert.match(r.text, /viac než 60 dní/); assert.equal(fs.readdirSync(p).length, 10);
    await new Promise(x => setTimeout(x, 1100)); assert.match((await beh(p)).text, /POZOR/); assert.equal(fs.readdirSync(p).length, 11); });
  await skus('záloha nejde do repozitára a nečíta sa nič', async () => { const s = await server(DOKUMENTY); await spadne(zaloha(['--emulator', s.adresa, '--projekt', DEMO, '--do', path.join(repo, 'dnu')], io()), /repozitári/); assert.equal(s.videne.length, 0); s.koniec(); });

  /* ostrý režim s úplne nahradenou sieťou: kam ide a čo žiada */
  await skus('ostrý režim: len čítacie požiadavky na pevné adresy, len čítacie rozsahy', async () => {
    const povodny = global.fetch, isli = [], ostre = DOKUMENTY.map(d => ({ ...d, name: d.name.replace(DEMO, J.OSTRY_PROJEKT) }));
    global.fetch = async (url, o) => {
      isli.push([o.method, url.replace(/\?.*/, ''), o.headers.authorization]); assert.equal(o.redirect, 'error'); const t = o.body && o.body[0] === '{' ? JSON.parse(o.body) : o.body;
      const x = url.startsWith('https://oauth2') ? (() => { const [a, b, c] = new URLSearchParams(t).get('assertion').split('.'); assert(crypto.verify('RSA-SHA256', Buffer.from(a + '.' + b), par.publicKey, Buffer.from(c, 'base64url'))); const p = JSON.parse(Buffer.from(b, 'base64url')); assert.equal(p.aud, 'https://oauth2.googleapis.com/token'); assert.equal(p.scope, 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/identitytoolkit'); return { access_token: 'T' }; })()
        : url.includes('accounts:batchGet') ? { users: [{ localId: 'u1', email: 'a@example.com', passwordHash: 'H' }] } : url.endsWith('documents:batchGet') ? [{ readTime: 'x' }] : url.endsWith(':runAggregationQuery') ? [{ result: { aggregateFields: { n: { integerValue: '8' } } } }] : url.endsWith(':listCollectionIds') ? { collectionIds: ['pokrok'] }
        : t.structuredQuery.startAt ? [{ done: true }] : ostre.map(document => ({ document }));
      return new Response(JSON.stringify(x));
    };
    try {
      const p = path.join(TMP, 'ostré'), i = io({ otazka: async () => '"' + kl({}) + '"', nastavenie: path.join(TMP, 'n', 'nastavenie.json') }), r = await zaloha(['--do', p], i);
      assert.deepEqual([...new Set(isli.map(x => x[0] + ' ' + x[1]))].sort(), ['GET https://identitytoolkit.googleapis.com/v1/projects/svet-za-3-minuty/accounts:batchGet', ...['batchGet', 'listCollectionIds', 'runAggregationQuery', 'runQuery'].map(m => 'POST https://firestore.googleapis.com/v1/projects/svet-za-3-minuty/databases/(default)/documents:' + m), 'POST https://oauth2.googleapis.com/token']);
      assert.equal(r.opis.uctov, 1); assert(!J.desifruj(fs.readFileSync(r.cesta), HESLO).obsah.includes('passwordHash')); const n = fs.readFileSync(path.join(TMP, 'n', 'nastavenie.json'), 'utf8'); assert(!n.includes('PRIVATE') && !n.includes(HESLO)); assert(!i.text.join('').includes('PRIVATE'));
      const f = global.fetch, q = path.join(TMP, 'ostré bez účtov'); global.fetch = (u, o) => u.includes('accounts:batchGet') ? Promise.resolve(new Response('{}')) : f(u, o);
      await spadne(zaloha(['--do', q], i), /ani jeden účet/); assert(!fs.existsSync(q)); assert.equal((await zaloha(['--do', q, '--bez-uctov'], io({ otazka: i.otazka, nastavenie: path.join(TMP, 'n2', 'nastavenie.json') })).catch(e => e)).opis?.uctov, null);
    } finally { global.fetch = povodny; }
  });

  /* prepínače a hranice emulátora */
  await skus('heslo sa v príkaze odmietne, neznámy prepínač tiež', async () => { await spadne(zaloha(['--heslo', 'x'], io()), /nepíše/); await spadne(zaloha(['--ine'], io()), /Neznámy/); await spadne(zaloha(['--projekt', DEMO], io()), /patria/); });
  await skus('obnova len do emulátora na tomto počítači a do demo- projektu', async () => { for (const a of [['--emulator', 'firestore.googleapis.com:443'], ['--emulator', '127.0.0.1.zly.sk:80'], ['--emulator', '10.0.0.1:8180'], ['--emulator', '127.0.0.1:8180@zly.sk:1'], ['--emulator-ucty', 'x:1'], ['--projekt', J.OSTRY_PROJEKT], ['--projekt', 'demo-x/../../y']]) await spadne(obnova(a, io()), /emulátor/i); });
  await skus('v obnove nie je adresa ani prihlásenie k ostrému serveru', () => { const t = fs.readFileSync(path.join(__dirname, 'obnova.js'), 'utf8'); assert(!/googleapis\.com(?!')|https:|nacitajKluc|token\(/.test(t)); });
  await skus('spustenie bez klávesnice: nenulový kód a jasná veta', () => {
    const r = spawnSync(process.execPath, [path.join(__dirname, 'zaloha.js'), '--emulator', '127.0.0.1:1', '--do', path.join(TMP, 'x')], { encoding: 'utf8', input: '' }); assert.equal(r.status, 1); assert(r.stderr.includes(NEUPLNA)); assert.match(r.stderr, /klávesnice/);
  });
  if (process.platform === 'win32') await skus('zaloha.cmd a obnova.cmd vrátia chybový kód, aj s diakritikou v ceste', () => {
    for (const [c, v] of [['zaloha', 'NIE JE'], ['obnova', 'NEPODARILA']]) { const r = spawnSync('cmd.exe', ['/d', '/c', path.join(__dirname, c + '.cmd'), '--projekt', 'zly projekt č'], { encoding: 'utf8', input: '', cwd: TMP }); assert.equal(r.status, 1, r.stderr); assert(r.stderr.includes(v)); }
  });
  await skus('git ignoruje zálohy a kľúče', () => { for (const m of [J.nazov(J.OSTRY_PROJEKT), 'zdroj/' + J.nazov(DEMO), 'NEDOKONCENE_x.svz_1.tmp', 'svet-za-3-minuty-0a1b2c3d4e5f.json', 'zdroj/svet-za-3-minuty-firebase-adminsdk-x.json']) execFileSync('git', ['check-ignore', '-q', m], { cwd: path.join(__dirname, '..') }); });

  fs.rmSync(TMP, { recursive: true, force: true });
  if (zle.length) { console.error(`\nZáloha: ${zle.length} z ${n} skúšok neprešlo.`); process.exitCode = 1; } else console.log(`Záloha: všetkých ${n} skúšok prešlo.`);
})();

// Dôkaz na emulátore: vymyslené dáta → záloha → vyčistiť → obnova → porovnanie do posledného poľa a typu.
// Spustenie pri bežiacom emulátore: node zdroj/zaloha-emulator-test.js 127.0.0.1:8180 127.0.0.1:9199
// Používa vlastné projekty demo-zaloha-a a demo-zaloha-b, iné údaje v emulátore nechá tak.
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert');
const J = require('./zaloha-jadro.js'), { zaloha } = require('./zaloha.js'), { obnova, davky, presun } = require('./obnova.js');
const [fsA = '127.0.0.1:8180', auA = '127.0.0.1:9199'] = process.argv.slice(2), F = J.adresaEmulatora(fsA), U = J.adresaEmulatora(auA) + '/identitytoolkit.googleapis.com';
const A = 'demo-zaloha-a', B = 'demo-zaloha-b', H = { authorization: 'Bearer owner' }, HESLO = 'vymyslené heslo 🦉 čšž';
const koren = p => `projects/${p}/databases/(default)/documents`;
const vycisti = async p => { for (const u of [`${F}/emulator/v1/projects/${p}/databases/(default)/documents`, `${J.adresaEmulatora(auA)}/emulator/v1/projects/${p}/accounts`]) assert((await fetch(u, { method: 'DELETE', headers: H })).ok); };
const text = []; const io = { hlas: t => { text.push(t); }, heslo: async () => HESLO, otazka: async () => 'nie', nastavenie: path.join(os.tmpdir(), 'nejestvuje.json'), strana: 100 };

(async () => {
  const tmp = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), 'Skúška zálohy ľščťž ')), d = [];
  const s = x => ({ stringValue: x }), i = x => ({ integerValue: String(x) }), pridaj = (c, fields) => d.push({ name: koren(A) + '/' + c, ...(fields && { fields }) });
  // každý typ, okraje čísel, vnorené mapy a polia, odkazy, prázdne veci
  pridaj('typy/vsetky', {
    text: s('Ľubomíra Kôstková, žltý kôň 🦉👨‍👩‍👧\n"úvodzovky" \\ \u0000 koniec'), prazdny: s(''), i1: i(1), d1: { doubleValue: 1 }, i64: i('9223372036854775807'), mi64: i('-9223372036854775808'), nad53: i('9007199254740993'), d: { doubleValue: 0.1 }, male: { doubleValue: 5e-324 }, velke: { doubleValue: 1.7976931348623157e308 },
    nan: { doubleValue: 'NaN' }, inf: { doubleValue: 'Infinity' }, minf: { doubleValue: '-Infinity' }, ano: { booleanValue: true }, nie: { booleanValue: false }, nic: { nullValue: null }, cas: { timestampValue: '2026-03-29T01:59:59.123456Z' }, davno: { timestampValue: '0001-01-01T00:00:00Z' }, celyCas: { timestampValue: '2026-01-01T00:00:00Z' },
    bajty: { bytesValue: Buffer.from([0, 1, 254, 255, 10]).toString('base64') }, prazdneBajty: { bytesValue: '' }, miesto: { geoPointValue: { latitude: 48.1486, longitude: 17.1077 } }, nula: { geoPointValue: { latitude: 0, longitude: 0 } }, odkaz: { referenceValue: koren(A) + '/pokrok/r1' }, akoOdkaz: s(koren(A) + '/pokrok/r1'),
    mapa: { mapValue: { fields: { 'kľúč s medzerou.a`bodkou': { mapValue: { fields: { hlboko: { arrayValue: { values: [i(1), { doubleValue: 1 }, { nullValue: null }, { mapValue: {} }, { mapValue: { fields: { r: { referenceValue: koren(A) + '/kody/ABC' } } } }] } } } } }, z: i(1), a: i(2) } } }, prazdnaMapa: { mapValue: {} }, prazdnePole: { arrayValue: {} },
    vektor: { mapValue: { fields: { __type__: s('__vector__'), value: { arrayValue: { values: [{ doubleValue: 1 }, { doubleValue: 2.5 }] } } } } },
  });
  pridaj('typy/bez poľa'); pridaj('typy/Žofia 🦊 100% a?b#c', { x: s('mäkčeň v mene dokumentu') });
  // rodiny/{uid} ani rozhovory/{id} samy nejestvujú, presne ako v appke
  for (let r = 0; r < 80; r++) {
    for (let k = 0; k < 2; k++) { pridaj(`rodiny/r${r}/deti/d${k}`, { meno: s(['Žofka', 'Ďuro', 'Ľubo 🚀'][r % 3]), vek: i(4 + k), hviezdy: { mapValue: { fields: { spolu: i(r * 3) } } } }); pridaj(`rodiny/r${r}/deti/d${k}/hra/dedinka`, { veci: { arrayValue: { values: [i(r), { doubleValue: r / 7 }] } } }); }
    pridaj(`rodiny/r${r}/rodic/profil`, { od: { timestampValue: '2026-02-03T04:05:06.789Z' } }); pridaj(`pokrok/r${r}`, { dni: i(r) });
  }
  for (let r = 0; r < 25; r++) { pridaj(`profily/p${r}`, { meno: s('Dieťa ' + r) }); pridaj(`profily/p${r}/priatelia/p${r + 1}`, { od: i(r) }); pridaj(`rozhovory/p${r}_p${r + 1}/spravy/s1`, { t: s('ahoj 👋') }); pridaj(`rozhovory/p${r}_p${r + 1}/citane/p${r}`, { n: i(1) }); pridaj(`kody/K${r}`, { p: s('p' + r) }); }
  pridaj('a/chyba/b/chyba/c/chyba/d/hlboko', { x: i(1) }); pridaj('velky/dokument', { t: s('ž'.repeat(450000)) });
  const ucty = Array.from({ length: 1100 }, (_, k) => ({ localId: 'r' + k, email: `rodic${k}@example.com`, emailVerified: k % 2 === 0, displayName: k % 3 ? 'Rodič Číslo ' + k : undefined, disabled: k === 7, createdAt: String(1700000000000 + k), lastLoginAt: String(1710000000000 + k), ...(k === 5 && { customAttributes: '{"spravca":true}' }), ...(k % 5 === 0 ? { passwordHash: 'dGFqbmU=', salt: 'c29s' } : {}), providerUserInfo: k % 4 ? [] : [{ providerId: 'google.com', rawId: 'g' + k, email: `rodic${k}@example.com` }] }));

  await vycisti(A); await vycisti(B);
  const nahraj = async () => { for (const w of davky(d)) await J.ziadost(`${F}/v1/${koren(A)}:commit`, { telo: { writes: w.map(update => ({ update })) }, hlavicky: H }); for (let k = 0; k < ucty.length; k += 500) assert(!(await J.ziadost(`${U}/v1/projects/${A}/accounts:batchCreate`, { telo: { users: ucty.slice(k, k + 500) }, hlavicky: H })).error.length); };
  await nahraj();

  // 1. záloha a nezávislé prečítanie inou cestou (kolekciu po kolekcii), porovnané s tým, čo sa zapísalo
  const argy = ['--emulator', fsA, '--emulator-ucty', auA], z = await zaloha([...argy, '--projekt', A, '--do', path.join(tmp, 'Moje zálohy č. 1')], io);
  const zo = J.rozloz(J.desifruj(fs.readFileSync(z.cesta), HESLO).obsah), mapa = x => new Map(x.map(y => [y.name, J.kanonPoli(y.fields)]));
  const zhoda = (a, b, co) => { assert.equal(a.size, b.size, co); for (const [k, v] of a) assert.equal(b.get(k), v, co + ': ' + k); };
  const inak = async p => { const cit = { pocet: 0 }; return J.poKolekciach({ volaj: (c, telo) => J.ziadost(`${F}/v1/${koren(p)}${c}`, { telo, hlavicky: H }), cit, strana: 37, strop: () => {} }); };
  const povodne = await inak(A);
  assert.equal(povodne.length, d.length); zhoda(mapa(d), mapa(povodne), 'zapísané a prečítané'); zhoda(mapa(povodne), mapa(zo.dokumenty), 'prečítané po kolekciách a záloha');
  assert.equal(zo.ucty.length, 1100); assert(!/passwordHash|salt|dGFqbmU/.test(JSON.stringify(zo.ucty)));
  console.log(`Záloha: ${d.length} dokumentov, ${zo.ucty.length} účtov, približne ${z.citani} čítaní. Prečítané druhým spôsobom, zhodné.`);

  // 2. do plného emulátora sa neobnovuje; po vyčistení áno a výsledok je zhodný
  await assert.rejects(obnova([z.cesta, ...argy, '--projekt', A], io), /už sú nejaké údaje/);
  await vycisti(A); assert.equal((await inak(A)).length, 0);
  await obnova([z.cesta, ...argy, '--projekt', A], io); const po = await inak(A); zhoda(mapa(povodne), mapa(po), 'po obnove'); assert.equal(po.length, d.length);
  const r = po.find(x => x.name.endsWith('/typy/vsetky')).fields; assert.equal(r.odkaz.referenceValue, koren(A) + '/pokrok/r1'); assert(po.find(x => x.name.endsWith('/typy/bez poľa')) && !po.some(x => J.cesta(x.name).join('/') === 'rodiny/r1'));
  assert.equal(J.kanon(await J.precitajUcty({ zaklad: U, projekt: A, hlavicky: H }).then(x => x.map(u => ({ ...u, providerUserInfo: u.providerUserInfo.filter(p => p.providerId !== 'password') })))), J.kanon(zo.ucty.map(u => ({ ...u, providerUserInfo: u.providerUserInfo.filter(p => p.providerId !== 'password') }))));
  console.log('Obnova do vyčisteného emulátora: zhodné do posledného poľa a typu, aj účty.');

  // 3. obnova do iného projektu (ako pri skutočnej zálohe): mení sa len projekt v menách a odkazoch
  await obnova([z.cesta, ...argy, '--projekt', B], io); const b = await inak(B), doB = mapa(povodne.map(x => presun(x, A, B))); zhoda(doB, mapa(b), 'iný projekt');
  const v = b.find(x => x.name.endsWith('/typy/vsetky')).fields; assert.equal(v.odkaz.referenceValue, koren(B) + '/pokrok/r1'); assert.equal(v.akoOdkaz.stringValue, koren(A) + '/pokrok/r1');
  console.log('Obnova do iného projektu: zhodné, odkazy presmerované, obyčajný text nezmenený.');

  await assert.rejects(obnova([z.cesta, ...argy, '--projekt', B], { ...io, heslo: async () => 'zle heslo zle' }), /Heslo nesedí/);
  const kaz = path.join(tmp, 'pokazená.svz'), kb = fs.readFileSync(z.cesta); kb[kb.length >> 1] ^= 1; fs.writeFileSync(kaz, kb); await assert.rejects(obnova([kaz, ...argy, '--projekt', B], io), /poškodený/);

  // záporná nula: záloha ju drží, emulátor nie, skúška obnovy preto nesmie hlásiť chybu
  await vycisti(B); const nula = J.zloz({ projekt: A, casCitania: new Date().toISOString(), sposob: 'naraz', ucty: null, dokumenty: [{ name: koren(A) + '/a/nula', fields: { m: { mapValue: { fields: { z: { doubleValue: '-0' } } } }, z: { doubleValue: 0 } } }] }), cas = new Date(), meno = J.nazov(A, new Date(2020, 0, 1));
  const sn = J.ulozOverene({ priecinok: tmp, meno, obsah: nula.obsah, heslo: HESLO, opis: nula.opis, udaje: { projekt: A, vytvorene: cas.toISOString(), dokumentov: 1 } });
  await obnova([sn.cesta, ...argy, '--projekt', B], io); assert(text.some(t => /1-krát je v zálohe číslo -0/.test(t))); await vycisti(B); await obnova([z.cesta, ...argy, '--projekt', B], io);
  console.log('Záporná nula: obnova prejde s poznámkou.');

  // 4. zmeny počas čítania: záloha drží jeden okamih
  let pise = true, zmien = 0; const pis = (async () => { while (pise) { const k = zmien++; await J.ziadost(`${F}/v1/${koren(A)}:commit`, { telo: { writes: [{ update: { name: koren(A) + '/a0/n' + k, fields: { k: i(k) } } }, { update: { name: koren(A) + '/zz/n' + k, fields: { k: i(k) } } }] }, hlavicky: H }); } })();
  const p = await J.precitajFirestore({ zaklad: F, projekt: A, hlavicky: H, strana: 50 }); pise = false; await pis;
  const vidno = k => p.dokumenty.filter(x => J.cesta(x.name)[0] === k).length; assert.equal(vidno('a0'), vidno('zz')); assert(zmien > vidno('a0'));
  console.log(`Zápisy počas čítania: ${zmien} dvojíc, v zálohe ${vidno('a0')} celých, žiadna polovičná.`);

  // 5. náhradný spôsob, keď server súčet neprijme
  const f0 = global.fetch; global.fetch = (u, o) => u.endsWith(':runAggregationQuery') ? Promise.resolve(new Response('{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"x"}}', { status: 400 })) : f0(u, o);
  const nahr = await J.precitajFirestore({ zaklad: F, projekt: B, hlavicky: H, strana: 100 }); global.fetch = f0; assert.equal(nahr.sposob, 'po kolekciách'); zhoda(doB, mapa(nahr.dokumenty), 'náhradný spôsob');
  console.log(`Náhradný spôsob: zhodné, približne ${nahr.citani} čítaní.`);

  await vycisti(A); await vycisti(B); fs.rmSync(tmp, { recursive: true, force: true });
  if (process.argv.includes('--hlasenia')) console.log('\n' + text.join('\n'));
  console.log('HOTOVO, všetko sedí.');
})().catch(e => { console.error('CHYBA:', String(e.stack || e).slice(0, 1500)); process.exitCode = 1; });

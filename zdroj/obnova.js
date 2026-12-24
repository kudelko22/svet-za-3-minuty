// Skúška obnovy: otvorí šifrovanú zálohu a nahrá ju do emulátora na tomto počítači. Do ostrého projektu zapisovať nevie, chýba tu na to kód aj prihlásenie.
// Spustenie: zdroj\obnova.cmd [súbor]   alebo pretiahnuť súbor zálohy na obnova.cmd   Návod: zdroj/zaloha-navod.md
const fs = require('fs'), path = require('path');
const J = require('./zaloha-jadro.js'), Z = require('./zaloha.js');
const { Zlyhanie } = J;

const PREPINACE = { 'emulator': 1, 'emulator-ucty': 1, 'projekt': 1, 'len-kontrola': 0 };

// Projekt sa vymení len v menách dokumentov a v odkazoch (referenceValue), nikdy v obyčajnom texte.
function presun(dokument, z, na) {
  const od = `projects/${z}/databases/`, meno = s => s.startsWith(od) ? `projects/${na}/databases/` + s.slice(od.length) : s;
  const d = JSON.parse(JSON.stringify({ name: dokument.name, fields: dokument.fields || {} }));
  d.name = meno(d.name);
  for (const v of Object.values(d.fields)) J.naHodnotu(v, h => { if (typeof h.referenceValue === 'string') h.referenceValue = meno(h.referenceValue); });
  return d;
}

const DAVKA = 300, DAVKA_BAJTOV = 4e6;
function davky(dokumenty) {
  const von = []; let d = [], n = 0;
  for (const x of dokumenty) { const b = Buffer.byteLength(JSON.stringify(x)); if (d.length && (d.length >= DAVKA || n + b > DAVKA_BAJTOV)) { von.push(d); d = []; n = 0; } d.push(x); n += b; }
  if (d.length) von.push(d);
  return von;
}

async function obnova(argy, io = {}) {
  const hlas = io.hlas || (t => console.log(t)), heslo = io.heslo || J.citajTajne, siet = io.siet || {};
  const o = J.prepinace(argy, PREPINACE);
  if (o._.length > 1) throw new Zlyhanie('Zadaj len jeden súbor. Cestu s medzerou daj do úvodzoviek.');
  const projekt = J.demoProjekt(o.projekt || 'demo-' + J.OSTRY_PROJEKT), zaklad = J.adresaEmulatora(o.emulator || '127.0.0.1:8180'), ucty = J.adresaEmulatora(o['emulator-ucty'] || '127.0.0.1:9199') + '/identitytoolkit.googleapis.com';
  const hlavicky = { authorization: 'Bearer owner' };   // heslo emulátora, ostrý server ho odmietne

  let subor = J.bezUvodzoviek(o._[0]);
  if (!subor) {
    const kde = Z.nastavenie(io.nastavenie || Z.SUBOR_NASTAVENI).priecinok || Z.PREDVOLENY, [naj] = J.zoznamZaloh(kde, J.OSTRY_PROJEKT);
    if (!naj) throw new Zlyhanie('V priečinku ' + kde + ' nie je žiadna záloha. Pretiahni súbor zálohy na obnova.cmd.');
    subor = naj.cesta;
  }
  hlas('Záloha: ' + path.resolve(subor));
  let data; try { data = fs.readFileSync(subor); } catch (e) { throw new Zlyhanie('Súbor sa nedá otvoriť: ' + subor); }
  J.rozober(data);   // poškodený súbor povie hneď, bez hesla
  const h = await heslo('Heslo zálohy (nezobrazuje sa): ');
  const { hlavicka, obsah } = J.desifruj(data, h), z = J.rozloz(obsah);
  if (hlavicka.projekt !== z.opis.projekt) throw new Zlyhanie('Obsah zálohy nesedí s jej opisom. Skús inú zálohu.');
  hlas(`\nHeslo sedí a súbor je celý. Stav databázy z ${new Date(z.opis.casCitania).toLocaleString('sk-SK')}.\nDokumentov: ${z.opis.dokumentov}\n${J.vypisDruhy(z.opis.druhy)}\n` + (z.ucty ? `Účtov rodičov: ${z.ucty.length} (bez hesiel)` : 'Účty rodičov v zálohe nie sú.'));
  if (o['len-kontrola']) { hlas('\nKONTROLA V PORIADKU. Nič som nikam nenahral.'); return z; }

  // cieľ musí bežať a byť prázdny
  const url = `${zaklad}/v1/projects/${projekt}/databases/(default)/documents`, urlUctov = `${ucty}/v1/projects/${projekt}/accounts`;
  let plny;
  try {
    plny = (await J.ziadost(url + ':runQuery', { telo: { structuredQuery: { from: [{ allDescendants: true }], limit: 1 } }, hlavicky, ...siet, pokusov: 1 })).some(x => x.document);
    if (z.ucty) plny = plny || !!((await J.ziadost(urlUctov + ':batchGet?maxResults=1', { hlavicky, ...siet, pokusov: 1 })).users || []).length;
  } catch (e) { throw e instanceof Zlyhanie ? new Zlyhanie('Emulátor nebeží. V druhom okne spusti: zdroj\\spusti.cmd emulator') : e; }
  if (plny) throw new Zlyhanie('V emulátore už sú nejaké údaje. Zastav ho a spusti znova (začne prázdny), potom obnovu zopakuj.');

  const dokumenty = z.dokumenty.map(d => presun(d, z.opis.projekt, projekt));
  for (const d of davky(dokumenty)) await J.ziadost(url + ':commit', { telo: { writes: d.map(update => ({ update })) }, hlavicky, ...siet });
  for (let i = 0; z.ucty && i < z.ucty.length; i += 500) {
    const r = await J.ziadost(urlUctov + ':batchCreate', { telo: { users: z.ucty.slice(i, i + 500) }, hlavicky, ...siet });
    if (r.error && r.error.length) throw new Zlyhanie(`Niektoré účty sa nenahrali (${r.error.length}): ${String(r.error[0].message).slice(0, 200)}`);
  }

  // všetko prečítať späť a porovnať do posledného poľa a typu; jediná výnimka: emulátor si zápornú nulu uloží ako 0
  let nuly = 0; const bezMinusNuly = f => { for (const v of Object.values(f)) J.naHodnotu(v, h => { if (h.doubleValue === '-0') { h.doubleValue = 0; nuly++; } }); return f; };
  const spat = new Map((await J.precitajFirestore({ zaklad, projekt, hlavicky, najviac: Infinity, siet })).dokumenty.map(d => [d.name, J.kanonPoli(bezMinusNuly(d.fields || {}))]));
  const ine = dokumenty.filter(d => spat.get(d.name) !== J.kanonPoli(bezMinusNuly(d.fields)));
  if (ine.length || spat.size !== dokumenty.length) throw new Zlyhanie(`Po obnove sa ${ine.length || 'počet'} dokumentov nezhoduje so zálohou.`);
  if (z.ucty) {
    const maju = new Map((await J.precitajUcty({ zaklad: ucty, projekt, hlavicky, siet })).map(u => [u.localId, u]));
    const bez = u => ({ ...u, providerUserInfo: undefined }), posk = u => u.providerUserInfo.filter(p => p.providerId !== 'password').map(p => p.providerId + ':' + p.rawId).sort();
    const zle = z.ucty.filter(u => { const m = maju.get(u.localId); return !m || Object.entries(bez(u)).some(([k, v]) => v !== undefined && J.kanon(m[k]) !== J.kanon(v)) || J.kanon(posk(u)) !== J.kanon(posk(m)); });
    if (zle.length || maju.size !== z.ucty.length) throw new Zlyhanie(`Po obnove sa ${zle.length || 'počet'} účtov nezhoduje so zálohou.`);
  }
  if (nuly) hlas(`\nPoznámka: ${nuly}-krát je v zálohe číslo -0, emulátor ho ukladá ako 0. Nie je to chyba.`);
  hlas(`\nOBNOVA SEDÍ. V emulátore (${zaklad}, projekt ${projekt}) je všetko zo zálohy, každé pole som porovnal.\nKeď emulátor zastavíš, tieto údaje z neho zmiznú.`);
  return z;
}

if (require.main === module) {
  process.on('SIGINT', () => { console.error('\nPrerušené. OBNOVA NIE JE DOKONČENÁ.'); process.exit(130); });
  obnova(process.argv.slice(2)).catch(e => { console.error('\nOBNOVA SA NEPODARILA.\n' + J.vysvetli(e)); process.exitCode = 1; }).finally(() => console.log('\nOkno zavrieš stlačením ľubovoľného klávesu.'));
}
module.exports = { obnova, presun, davky };

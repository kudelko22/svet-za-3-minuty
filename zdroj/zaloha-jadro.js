// Spoločné časti zálohy a obnovy cloudových dát: šifrovaný súbor, kontrola ciest, mazanie starých záloh, heslo z klávesnice, čítanie Firestore.
// Bez závislostí navyše, iba to, čo je v Node. Návod pre vlastníka: zdroj/zaloha-navod.md
const fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib'), os = require('os');
const { StringDecoder } = require('string_decoder');

const OSTRY_PROJEKT = 'svet-za-3-minuty';
const NAJMENEJ_HESLO = 12, NECHAT = 8, STARE_DNI = 60;

// chyba s vetou, ktorej rozumie aj laik; ostatné chyby sú chyby programu
class Zlyhanie extends Error {}

/* ---------- šifrovaný súbor ----------
   8 bajtov značka | 4 bajty dĺžka hlavičky | hlavička (JSON, čitateľná) | zašifrovaný gzip | 16 bajtov značka GCM | 32 bajtov SHA-256 všetkého pred tým.
   Hlavička je chránená (AAD): nedá sa zmeniť bez toho, aby dešifrovanie zlyhalo. Posledný odtlačok nie je ochrana proti útočníkovi,
   len odlíši poškodený súbor od zlého hesla a dovolí overiť staré zálohy bez hesla. */
const ZNACKA = Buffer.from('SVETOMZ1'), GCM = 16, SHA = 32, NAJ_HLAVICKA = 4096;
const SCRYPT = { N: 131072, r: 8, p: 1 };

const kluc = (heslo, sol, { N, r, p }) => crypto.scryptSync(Buffer.from(heslo.normalize('NFC'), 'utf8'), sol, 32, { N, r, p, maxmem: 128 * N * r * p + 64 * 1024 * 1024 });

function zasifruj(obsah, heslo, udaje) {
  const sol = crypto.randomBytes(16), nonce = crypto.randomBytes(12);
  const telo = zlib.gzipSync(obsah);
  const hlavicka = Buffer.from(JSON.stringify({ ...udaje, format: 1, sifra: 'aes-256-gcm', kdf: 'scrypt', ...SCRYPT, sol: sol.toString('base64'), nonce: nonce.toString('base64'), dlzka: telo.length }));
  if (hlavicka.length > NAJ_HLAVICKA) throw new Error('Hlavička je priveľká');
  const dlzka = Buffer.alloc(4); dlzka.writeUInt32BE(hlavicka.length);
  const zaciatok = Buffer.concat([ZNACKA, dlzka, hlavicka]);
  const c = crypto.createCipheriv('aes-256-gcm', kluc(heslo, sol, SCRYPT), nonce, { authTagLength: GCM });
  c.setAAD(zaciatok);
  const vsetko = Buffer.concat([zaciatok, c.update(telo), c.final(), c.getAuthTag()]);
  return Buffer.concat([vsetko, crypto.createHash('sha256').update(vsetko).digest()]);
}

// Skontroluje celistvosť bez hesla a vráti hlavičku; pri čomkoľvek podozrivom vyhodí Zlyhanie.
function rozober(subor) {
  const zle = () => new Zlyhanie('Súbor je poškodený alebo neúplný. Skús inú zálohu.');
  if (subor.length < ZNACKA.length || !subor.subarray(0, ZNACKA.length).equals(ZNACKA)) throw new Zlyhanie('Toto nie je záloha appky Svetom (alebo je z novšej verzie skriptu).');
  if (subor.length < 12 + GCM + SHA) throw zle();
  const dlzka = subor.readUInt32BE(8);
  if (dlzka > NAJ_HLAVICKA || subor.length < 12 + dlzka + GCM + SHA) throw zle();
  const koniec = subor.length - SHA;
  if (!crypto.createHash('sha256').update(subor.subarray(0, koniec)).digest().equals(subor.subarray(koniec))) throw zle();
  let h; try { h = JSON.parse(subor.subarray(12, 12 + dlzka).toString('utf8')); } catch (e) { throw zle(); }
  if (!h || h.format !== 1 || h.sifra !== 'aes-256-gcm' || h.kdf !== 'scrypt') throw new Zlyhanie('Táto záloha má formát, ktorý skript nepozná.');
  // medze: podvrhnutý súbor nesmie zobrať všetku pamäť
  if (![32768, 65536, 131072, 262144, 524288].includes(h.N) || h.r !== 8 || h.p !== 1) throw zle();
  if (h.dlzka !== koniec - GCM - 12 - dlzka) throw zle();
  return { hlavicka: h, zaciatok: subor.subarray(0, 12 + dlzka), sifrovane: subor.subarray(12 + dlzka, koniec - GCM), znacka: subor.subarray(koniec - GCM, koniec) };
}

function desifruj(subor, heslo) {
  const { hlavicka: h, zaciatok, sifrovane, znacka } = rozober(subor);
  const sol = Buffer.from(String(h.sol), 'base64'), nonce = Buffer.from(String(h.nonce), 'base64');
  if (sol.length !== 16 || nonce.length !== 12) throw new Zlyhanie('Súbor je poškodený alebo neúplný. Skús inú zálohu.');
  let telo;
  try {
    const d = crypto.createDecipheriv('aes-256-gcm', kluc(heslo, sol, h), nonce, { authTagLength: GCM });
    d.setAAD(zaciatok); d.setAuthTag(znacka);
    telo = Buffer.concat([d.update(sifrovane), d.final()]);
  } catch (e) { throw new Zlyhanie('Heslo nesedí. Skontroluj Caps Lock a slovenskú alebo anglickú klávesnicu (y a z). Súbor sám nie je poškodený.'); }
  return { hlavicka: h, obsah: zlib.gunzipSync(telo) };
}

/* ---------- obsah zálohy ----------
   Prvý riadok opis, potom na každom riadku jeden dokument {"d":…} alebo účet {"u":…}. Hodnoty ostávajú presne v tvare REST (integerValue je text, double číslo…). */
const odtlacok = b => crypto.createHash('sha256').update(b).digest('hex');

function zloz({ projekt, casCitania, dokumenty, ucty, sposob }) {
  const riadky = Buffer.concat([...dokumenty.map(d => Buffer.from(JSON.stringify({ d }) + '\n')), ...(ucty || []).map(u => Buffer.from(JSON.stringify({ u }) + '\n'))]);
  const opis = { projekt, casCitania, sposob, dokumentov: dokumenty.length, uctov: ucty ? ucty.length : null, druhy: podlaDruhov(dokumenty), odtlacok: odtlacok(riadky) };
  return { opis, obsah: Buffer.concat([Buffer.from(JSON.stringify(opis) + '\n'), riadky]) };
}

function rozloz(obsah) {
  const zle = new Zlyhanie('Obsah zálohy nesedí s jej opisom. Skús inú zálohu.');
  const k = obsah.indexOf(10); if (k < 0) throw zle;
  const opis = JSON.parse(obsah.subarray(0, k).toString('utf8')), riadky = obsah.subarray(k + 1);
  if (odtlacok(riadky) !== opis.odtlacok) throw zle;
  const dokumenty = [], ucty = [];
  for (let i = 0; i < riadky.length;) {
    const j = riadky.indexOf(10, i); if (j < 0) throw zle;
    const o = JSON.parse(riadky.subarray(i, j).toString('utf8')); i = j + 1;
    if (o.d) dokumenty.push(o.d); else if (o.u) ucty.push(o.u); else throw zle;
  }
  if (dokumenty.length !== opis.dokumentov || ucty.length !== (opis.uctov || 0)) throw zle;
  return { opis, dokumenty, ucty: opis.uctov === null ? null : ucty };
}

/* ---------- druhy dokumentov ---------- */
const NAZVY = {
  'rodiny/*/deti': 'profily detí', 'rodiny/*/deti/*/hra': 'dedinka a hra detí', 'rodiny/*/rodic': 'nastavenia rodiča', 'pokrok': 'pokrok',
  'profily': 'verejné profily pre priateľov', 'profily/*/ziadosti': 'žiadosti o priateľstvo', 'profily/*/priatelia': 'priatelia', 'kody': 'kódy priateľov',
  'rozhovory/*/spravy': 'správy', 'rozhovory/*/citane': 'prečítané správy', 'blokovani': 'zablokované účty', 'statistiky': 'súhrny o používaní',
  'svetomx': 'rodiny so Svetom X', 'xkody': 'kódy na Svetom X (odtlačky)', 'xobsah': 'bonusové témy',
};
const cesta = meno => meno.split('/').slice(5);   // projects/P/databases/D/documents/…
const druh = meno => cesta(meno).slice(0, -1).map((c, i) => i % 2 ? '*' : c).join('/');
function podlaDruhov(dokumenty) {
  const n = {};
  for (const d of dokumenty) { const k = druh(d.name); n[k] = (n[k] || 0) + 1; }
  return Object.fromEntries(Object.entries(n).sort((a, b) => a[0] < b[0] ? -1 : 1));
}
const vypisDruhy = druhy => Object.entries(druhy).map(([k, n]) => `  ${String(n).padStart(6)}  ${NAZVY[k] || 'iné: ' + k}`).join('\n');

/* ---------- cesty ---------- */
const bezUvodzoviek = c => String(c || '').trim().replace(/^"(.*)"$/, '$1').trim();
const jestvuje = c => { try { fs.lstatSync(c); return true; } catch (e) { return false; } };

// Skutočná cesta aj vtedy, keď koniec cesty ešte nejestvuje (nový priečinok).
function skutocna(cesta) {
  let a = path.resolve(cesta); const zvysok = [];
  for (;;) {
    try { return path.join(fs.realpathSync.native(a), ...zvysok); } catch (e) {
      // odkaz, ktorý nikam nevedie, sa nedá posúdiť
      if (jestvuje(a)) throw new Zlyhanie('Cesta vedie cez odkaz, ktorý sa nedá overiť: ' + a);
      const hore = path.dirname(a); if (hore === a) throw new Zlyhanie('Táto cesta na počítači nie je: ' + cesta);
      zvysok.unshift(path.basename(a)); a = hore;
    }
  }
}

// Vráti priečinok repozitára alebo appky, v ktorom cesta leží, inak null. Pozerá cestu, ako je napísaná, aj skutočnú (odkazy, junction).
function vRepozitari(cesta) {
  const je = p => jestvuje(path.join(p, '.git')) || jestvuje(path.join(p, 'firebase.json'))
    || (jestvuje(path.join(p, 'HEAD')) && jestvuje(path.join(p, 'objects')) && jestvuje(path.join(p, 'refs')));
  for (const zaciatok of new Set([path.resolve(cesta), skutocna(cesta)])) {
    for (let p = zaciatok; ; p = path.dirname(p)) {
      if (path.basename(p).toLowerCase() === '.git' || je(p)) return p;
      if (path.dirname(p) === p) break;
    }
  }
  return null;
}
const vCloude = cesta => [path.resolve(cesta), skutocna(cesta)].some(c => c.split(/[\\/]/).some(x => /^(onedrive( - .*)?|dropbox|google ?drive|môj disk|my drive|icloud ?drive)$/i.test(x)));

function skontrolujMiesto(cesta, co) {
  const r = vRepozitari(cesta);
  if (r) throw new Zlyhanie(`${co} nesmie byť v priečinku appky ani v žiadnom git repozitári (${r}). Odtiaľ by sa mohli dostať na internet.\nZvoľ iné miesto, napríklad ${path.join(os.homedir(), 'Svetom-zalohy')}`);
}

// Načíta kľúč len na čítanie. Obsah kľúča sa nikdy nevypisuje, ani v chybách.
function nacitajKluc(cesta, projekt = OSTRY_PROJEKT) {
  if (!cesta) throw new Zlyhanie('Chýba cesta ku kľúču.');
  skontrolujMiesto(cesta, 'Kľúč');
  if (vCloude(cesta)) throw new Zlyhanie('Kľúč je v priečinku, ktorý sa kopíruje na internet (OneDrive a podobne). Presuň ho inam, napríklad do ' + path.join(os.homedir(), 'Svetom-kluc'));
  let s; try { s = fs.statSync(cesta); } catch (e) { throw new Zlyhanie('Súbor s kľúčom som nenašiel: ' + cesta); }
  if (!s.isFile() || s.size > 100000) throw new Zlyhanie('Toto nie je súbor s kľúčom: ' + cesta);
  let k; try { k = JSON.parse(fs.readFileSync(cesta, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { throw new Zlyhanie('Súbor s kľúčom sa nedá prečítať: ' + cesta); }
  if (!k || k.type !== 'service_account' || typeof k.private_key !== 'string' || typeof k.client_email !== 'string') throw new Zlyhanie('Toto nie je kľúč servisného účtu: ' + cesta);
  if (k.project_id !== projekt || !k.client_email.endsWith(`@${projekt}.iam.gserviceaccount.com`)) {
    if (/appspot|developer\.gserviceaccount/.test(k.client_email)) throw new Zlyhanie('Tento kľúč vie dáta aj meniť. Použi kľúč účtu, ktorý má len čítanie (návod, časť 1).');
    throw new Zlyhanie('Tento kľúč patrí k inému projektu.');
  }
  if (/^firebase-adminsdk/.test(k.client_email)) throw new Zlyhanie('Tento kľúč vie dáta aj meniť a mazať. Použi kľúč účtu, ktorý má len čítanie (návod, časť 1), a tento v konzole zmaž.');
  return { email: k.client_email, id: k.private_key_id, sukromny: k.private_key };
}

/* ---------- súbory záloh ---------- */
const VZOR = /^svetom-zaloha_([a-z0-9-]+)_(\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2})\.svz$/;
function nazov(projekt, cas = new Date()) {
  const d = n => String(n).padStart(2, '0');
  return `svetom-zaloha_${projekt}_${cas.getFullYear()}-${d(cas.getMonth() + 1)}-${d(cas.getDate())}_${d(cas.getHours())}-${d(cas.getMinutes())}-${d(cas.getSeconds())}.svz`;
}

// Úplné zálohy projektu v priečinku, najnovšia prvá. Počíta sa len obyčajný súbor s presným názvom, ktorý sedí s hlavičkou aj odtlačkom.
function zoznamZaloh(priecinok, projekt) {
  let mena; try { mena = fs.readdirSync(priecinok); } catch (e) { return []; }
  const von = [];
  for (const meno of mena) {
    const m = VZOR.exec(meno); if (!m || m[1] !== projekt) continue;
    const c = path.join(priecinok, meno);
    try {
      if (!fs.lstatSync(c).isFile()) continue;
      const { hlavicka } = rozober(fs.readFileSync(c)), cas = Date.parse(hlavicka.vytvorene);
      if (hlavicka.nazov === meno && hlavicka.projekt === projekt && cas) von.push({ meno, cesta: c, cas, dokumentov: hlavicka.dokumentov });
    } catch (e) {}   // súbor, ktorý sa nedá overiť, nie je úplná záloha a nikdy sa nemaže
  }
  return von.sort((a, b) => b.cas - a.cas || (a.meno < b.meno ? 1 : -1));
}

// Nechá novú zálohu a najnovšie k nej do počtu, ostatné úplné zálohy toho istého projektu zmaže. Iných súborov sa nedotkne.
function zmazStare(priecinok, projekt, nova, nechat = NECHAT) {
  const vsetky = zoznamZaloh(priecinok, projekt);
  if (!vsetky.some(z => z.meno === nova)) throw new Error('nová záloha v priečinku chýba');
  const ostatne = vsetky.filter(z => z.meno !== nova), zmazane = [];
  for (const z of ostatne.slice(nechat - 1)) { fs.unlinkSync(z.cesta); zmazane.push(z.meno); }
  return { zmazane, ostalo: vsetky.length - zmazane.length };
}

// Zapíše do dočasného mena, prečíta z disku späť, dešifruje, porovná a až potom dá súboru konečné meno.
function ulozOverene({ priecinok, meno, obsah, heslo, udaje, opis, zapis = fs.writeFileSync }) {
  skontrolujMiesto(priecinok, 'Záloha');
  fs.mkdirSync(priecinok, { recursive: true });
  skontrolujMiesto(priecinok, 'Záloha');
  const ciel = path.join(priecinok, meno), docasny = path.join(priecinok, `NEDOKONCENE_${meno}_${process.pid}.tmp`);
  if (jestvuje(ciel)) throw new Zlyhanie('Záloha s týmto názvom už je v priečinku. Skús to o chvíľu znova.');
  try {
    const subor = zasifruj(obsah, heslo, { ...udaje, nazov: meno });
    zapis(docasny, subor, { flag: 'wx', mode: 0o600 });
    const f = fs.openSync(docasny, 'r+'); try { fs.fsyncSync(f); } finally { fs.closeSync(f); }
    const spat = desifruj(fs.readFileSync(docasny), heslo), r = rozloz(spat.obsah);
    if (!spat.obsah.equals(obsah) || spat.hlavicka.nazov !== meno || r.opis.odtlacok !== opis.odtlacok || r.dokumenty.length !== opis.dokumentov || (r.ucty ? r.ucty.length : null) !== opis.uctov) throw new Zlyhanie('Uložený súbor sa po prečítaní nezhoduje s údajmi.');
    fs.renameSync(docasny, ciel);
    return { cesta: ciel, velkost: subor.length };
  } catch (e) {
    try { fs.unlinkSync(docasny); } catch (x) {}
    if (e.code === 'ENOSPC') throw new Zlyhanie('Na disku nie je dosť miesta.');
    if (e.code === 'EACCES' || e.code === 'EPERM') throw new Zlyhanie('Do priečinka sa nedá zapisovať: ' + priecinok);
    throw e;
  }
}

/* ---------- klávesnica ---------- */
// Heslo sa pri písaní nezobrazuje a neberie sa odinakiaľ než z klávesnice.
function citajTajne(vyzva, { vstup = process.stdin, vystup = process.stdout } = {}) {
  if (!vstup.isTTY || !vstup.setRawMode) return Promise.reject(new Zlyhanie('Heslo sa zadáva len z klávesnice. Spusti súbor dvojklikom alebo v okne príkazového riadka.'));
  return new Promise((ano, nie) => {
    const dek = new StringDecoder('utf8'); let znaky = [];
    const koniec = (f, v) => { vstup.off('data', citaj); vstup.setRawMode(false); vstup.pause(); vystup.write('\n'); f(v); };
    const citaj = b => {
      const t = dek.write(b);
      if (/^\x1b./s.test(t)) return;   // šípky, Home, F1…
      for (const z of t) {
        if (z === '\r' || z === '\n') return koniec(ano, znaky.join('').normalize('NFC'));
        if (z === '\x03') return koniec(nie, new Zlyhanie('Prerušené.'));
        if (z === '\b' || z === '\x7f') znaky.pop(); else if (z >= ' ') znaky.push(z);
      }
    };
    vystup.write(vyzva); vstup.setRawMode(true); vstup.on('data', citaj); vstup.resume();
  });
}
function citajOtazku(vyzva) {
  if (!process.stdin.isTTY) return Promise.reject(new Zlyhanie('Spusti súbor dvojklikom alebo v okne príkazového riadka.'));
  return new Promise((ano, nie) => {
    const r = require('readline').createInterface({ input: process.stdin, output: process.stdout }); let mam = false;
    r.on('close', () => { if (!mam) nie(new Zlyhanie('Prerušené.')); });
    r.question(vyzva, o => { mam = true; r.close(); ano(o.trim()); });
  });
}
const dlzkaHesla = h => [...h.normalize('NFC')].length;

/* ---------- prepínače príkazu ---------- */
function prepinace(argy, zname) {
  const o = { _: [] };
  for (let i = 0; i < argy.length; i++) {
    const a = argy[i];
    if (!a.startsWith('--')) { o._.push(a); continue; }
    const k = a.slice(2);
    if (!(k in zname)) throw new Zlyhanie(/heslo|password/i.test(k) ? 'Heslo sa do príkazu nepíše, skript si ho vypýta.' : 'Neznámy prepínač: --' + k.split('=')[0]);
    if (!zname[k]) o[k] = true;
    else { if (argy[i + 1] === undefined || argy[i + 1].startsWith('--')) throw new Zlyhanie('Za --' + k + ' chýba hodnota.'); o[k] = argy[++i]; }
  }
  return o;
}
// Emulátor smie byť len na tomto počítači a len s projektom demo-…
function adresaEmulatora(a) {
  const m = /^(127\.0\.0\.1|localhost):(\d{1,5})$/.exec(a || '');
  if (!m || +m[2] < 1 || +m[2] > 65535) throw new Zlyhanie('Adresa emulátora musí byť 127.0.0.1:port alebo localhost:port.');
  return 'http://127.0.0.1:' + +m[2];
}
function demoProjekt(p) {
  if (!/^demo-[a-z0-9-]{1,40}$/.test(p || '')) throw new Zlyhanie('S emulátorom sa dá použiť len projekt, ktorý sa začína na demo-.');
  return p;
}

/* ---------- sieť ---------- */
class ChybaServera extends Error { constructor(kod, stav, sprava) { super(sprava); this.kod = kod; this.stav = stav; } }
const pockaj = ms => new Promise(r => setTimeout(r, ms));

// Vráti JSON. Výpadok, neúplnú odpoveď a chyby 5xx skúsi znova, chybu ukrytú v poli s kódom 200 pozná tiež.
async function ziadost(url, { telo, hlavicky = {}, metoda, pokusov = 4, odstup = 1000, limit = 120000, priOpakovani = () => {} } = {}) {
  let posledna;
  for (let i = 0; i < pokusov; i++) {
    if (i) { priOpakovani(); await pockaj(odstup * 2 ** (i - 1)); }
    let o, data;
    try {
      o = await fetch(url, { method: metoda || (telo === undefined ? 'GET' : 'POST'), headers: { ...(telo === undefined || typeof telo === 'string' ? {} : { 'content-type': 'application/json' }), ...hlavicky }, body: telo === undefined || typeof telo === 'string' ? telo : JSON.stringify(telo), redirect: 'error', signal: AbortSignal.timeout(limit) });
      data = JSON.parse(await o.text());
    } catch (e) { posledna = o && !o.ok ? new ChybaServera(o.status, '', 'HTTP ' + o.status) : new Zlyhanie('Spojenie so serverom vypadlo.'); if (o && o.status < 500 && !o.ok) throw posledna; continue; }
    const chyba = Array.isArray(data) ? (data.find(x => x && x.error) || {}).error : data && data.error && !Array.isArray(data.error) ? data.error : null;
    if (o.ok && !chyba) return data;
    const c = chyba && typeof chyba === 'object' ? chyba : { message: [data.error, data.error_description].filter(Boolean).join(': ') };
    const kod = c.code || o.status;
    posledna = new ChybaServera(kod, c.status || '', String(c.message || '').slice(0, 300));
    if (kod < 500 || kod === 501) throw posledna;
  }
  throw posledna;
}

/* ---------- čítanie Firestore (len čítanie) ----------
   Rýchly spôsob: jeden dotaz na všetky dokumenty pod koreňom (allDescendants bez mena kolekcie), zoradený podľa cesty. Nájde aj podkolekcie pod
   dokumentmi, ktoré samy nejestvujú, a každý dokument stojí jedno čítanie. Tak isto prechádza databázu firebase-tools pri firestore:delete.
   Všetky strany čítajú stav z toho istého okamihu (readTime). Počet sa overí súčtom na serveri a zoznamom hlavných kolekcií.
   Náhradný spôsob: kolekciu po kolekcii (list so showMissing a listCollectionIds); stojí asi dvojnásobok. */
async function precitajFirestore({ zaklad, projekt, hlavicky, najviac = 25000, strana = 300, hlas = () => {}, siet = {} }) {
  const koren = `projects/${projekt}/databases/(default)/documents`, url = `${zaklad}/v1/${koren}`;
  const cit = { pocet: 0 };
  const volaj = (sufix, telo, odhad = 1) => ziadost(url + sufix, { telo, hlavicky, ...siet, priOpakovani: () => { cit.pocet += odhad; } });
  const strop = () => { if (cit.pocet > najviac) throw new Zlyhanie(`Záloha by minula viac než ${najviac} čítaní, preto som ju zastavil.`); };

  const cas = (await volaj(':batchGet', { documents: [koren + '/zaloha/cas'] }))[0].readTime; cit.pocet++;
  if (!cas) throw new Zlyhanie('Server nevrátil čas čítania.');
  let spolu = null;
  try {
    const r = await volaj(':runAggregationQuery', { structuredAggregationQuery: { structuredQuery: { from: [{ allDescendants: true }] }, aggregations: [{ alias: 'n', count: {} }] }, readTime: cas });
    const v = r.map(x => x.result && x.result.aggregateFields && x.result.aggregateFields.n).find(Boolean);
    if (!v || !/^\d+$/.test(v.integerValue)) throw new Zlyhanie('Server nevrátil počet dokumentov.');
    spolu = Number(v.integerValue); cit.pocet += Math.max(1, Math.ceil(spolu / 1000));
  } catch (e) {
    if (!(e instanceof ChybaServera) || ![400, 501].includes(e.kod)) throw e;
    hlas('Rýchly spôsob server neprijal, čítam kolekciu po kolekcii (stojí to viac čítaní).');
  }
  if (spolu !== null) {
    hlas(`Dokumentov v databáze: ${spolu}. Čítam…`);
    if (spolu + cit.pocet > najviac) throw new Zlyhanie(`Databáza má ${spolu} dokumentov a záloha smie minúť najviac ${najviac} čítaní z dennej kvóty 50 000.\nTú istú kvótu používa appka, deťom by dnes mohla prestať fungovať. Ak to chceš aj tak, pridaj --najviac-citani 45000 a spusti to ráno pred 9:00.`);
    const dokumenty = [];
    for (let posledny = null; ;) {
      const structuredQuery = { from: [{ allDescendants: true }], orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: strana };
      if (posledny) structuredQuery.startAt = { values: [{ referenceValue: posledny }], before: false };
      const nove = (await volaj(':runQuery', { structuredQuery, readTime: cas }, strana)).filter(x => x.document).map(x => x.document);
      cit.pocet += Math.max(1, nove.length); strop();
      if (!nove.length) break;   // končí až prázdna strana, kratšia nestačí
      dokumenty.push(...nove);
      const meno = nove[nove.length - 1].name; if (meno === posledny) throw new Zlyhanie('Server vrátil tú istú stranu dvakrát.');
      posledny = meno;
    }
    const hlavne = await zoznamKolekcii(volaj, '', cit, cas), mam = new Set(dokumenty.map(d => cesta(d.name)[0]));
    if (dokumenty.length !== spolu || new Set(dokumenty.map(d => d.name)).size !== spolu) throw new Zlyhanie(`Server hlási ${spolu} dokumentov, prečítal som ${dokumenty.length}.`);
    if (hlavne.some(k => !mam.has(k))) throw new Zlyhanie('Niektorá kolekcia v prečítaných údajoch chýba.');
    return { dokumenty: dokumenty.map(zachovajCisla), citani: cit.pocet, casCitania: cas, sposob: 'naraz' };
  }
  return { dokumenty: (await poKolekciach({ volaj, cit, strana, strop })).map(zachovajCisla), citani: cit.pocet, casCitania: cas, sposob: 'po kolekciách' };
}

async function zoznamKolekcii(volaj, kde, cit, readTime) {
  const von = [];
  for (let pageToken = ''; ;) {
    const r = await volaj(kde + ':listCollectionIds', { pageSize: 300, ...(pageToken && { pageToken }), ...(readTime && { readTime }) }); cit.pocet++;
    von.push(...(r.collectionIds || [])); pageToken = r.nextPageToken; if (!pageToken) return von;
  }
}
async function poKolekciach({ volaj, cit, strana, strop }) {
  const von = [], rad = [''];
  while (rad.length) {
    const kde = rad.pop();
    for (const k of await zoznamKolekcii(volaj, kde, cit)) {
      for (let token = ''; ;) {
        const r = await volaj(`${kde}/${encodeURIComponent(k)}?showMissing=true&pageSize=${strana}${token && '&pageToken=' + encodeURIComponent(token)}`, undefined, strana);
        const d = r.documents || []; cit.pocet += Math.max(1, d.length); strop();
        for (const x of d) { if (x.createTime) von.push(x); rad.push('/' + cesta(x.name).map(encodeURIComponent).join('/')); }
        token = r.nextPageToken; if (!token) break;
      }
    }
  }
  return von;
}

// JSON.stringify by z -0 urobil 0, preto sa zapíše ako text (REST ho prijíma tiež)
function zachovajCisla(d) { for (const v of Object.values(d.fields || {})) naHodnotu(v, h => { if (Object.is(h.doubleValue, -0)) h.doubleValue = '-0'; }); return d; }
function naHodnotu(v, f) {
  f(v);
  if (v.mapValue) for (const x of Object.values(v.mapValue.fields || {})) naHodnotu(x, f);
  if (v.arrayValue) for (const x of v.arrayValue.values || []) naHodnotu(x, f);
}
// Rovnaký zápis bez ohľadu na poradie polí v mape; poradie v poli (array) sa zachová.
const kanon = x => Array.isArray(x) ? '[' + x.map(kanon).join(',') + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + kanon(x[k])).join(',') + '}' : Object.is(x, -0) ? '"-0"' : JSON.stringify(x);
// Porovnanie polí podľa významu: servery píšu to isté rôzne (vynechaná nula v súradniciach, prázdna mapa s "fields" aj bez neho, nuly na konci zlomku sekundy).
function kanonPoli(fields) {
  const f = JSON.parse(JSON.stringify(fields || {}));
  for (const v of Object.values(f)) naHodnotu(v, h => {
    if (h.geoPointValue) h.geoPointValue = { latitude: h.geoPointValue.latitude || 0, longitude: h.geoPointValue.longitude || 0 };
    if (h.mapValue && !h.mapValue.fields) h.mapValue.fields = {};
    if (h.arrayValue && !h.arrayValue.values) h.arrayValue.values = [];
    if (h.timestampValue) h.timestampValue = h.timestampValue.replace(/(\.\d*?)0+Z$/, '$1Z').replace('.Z', 'Z');
  });
  return kanon(f);
}

/* ---------- účty (Auth), bez hesiel ---------- */
// Berú sa len vymenované polia: odtlačky hesiel sa do zálohy nedostanú, ani keby ich server poslal.
const POLIA_UCTU = ['localId', 'email', 'emailVerified', 'displayName', 'photoUrl', 'phoneNumber', 'disabled', 'createdAt', 'lastLoginAt', 'customAttributes'];
const POLIA_POSKYTOVATELA = ['providerId', 'rawId', 'federatedId', 'email', 'displayName', 'photoUrl', 'phoneNumber'];
const vyber = (o, polia) => Object.fromEntries(polia.filter(p => o[p] !== undefined).map(p => [p, o[p]]));
const cistyUcet = u => ({ ...vyber(u, POLIA_UCTU), providerUserInfo: (u.providerUserInfo || []).map(p => vyber(p, POLIA_POSKYTOVATELA)) });
async function precitajUcty({ zaklad, projekt, hlavicky, siet = {} }) {
  const von = [];
  for (let token = ''; ;) {
    const r = await ziadost(`${zaklad}/v1/projects/${projekt}/accounts:batchGet?maxResults=1000${token && '&nextPageToken=' + encodeURIComponent(token)}`, { hlavicky, ...siet });
    const u = r.users || []; von.push(...u.map(cistyUcet));
    if (!r.nextPageToken || !u.length) break;
    if (r.nextPageToken === token) throw new Zlyhanie('Server vrátil tú istú stranu účtov dvakrát.');
    token = r.nextPageToken;
  }
  if (new Set(von.map(u => u.localId)).size !== von.length) throw new Zlyhanie('Zoznam účtov sa počas čítania zmenil. Skús to znova.');
  return von.sort((a, b) => a.localId < b.localId ? -1 : 1);
}

const vysvetli = e => {
  if (e instanceof Zlyhanie) return e.message;
  if (e instanceof ChybaServera) {
    if (e.kod === 429 || e.stav === 'RESOURCE_EXHAUSTED') return 'Denná kvóta čítaní je minutá. Obnoví sa o 9:00 ráno, potom to skús znova.';
    if (e.kod === 401 || e.kod === 403) return 'Server prístup odmietol. Skontroluj, či má účet zálohy obe roly na čítanie (návod, časť 1). Odpoveď: ' + e.message;
    if (/invalid_grant/.test(e.message)) return 'Kľúč neplatí. Je v konzole zmazaný alebo vypnutý, alebo má počítač zle nastavený čas. Ak je kľúč celkom nový, počkaj pár minút. Odpoveď: ' + e.message;
    return `Server odpovedal chybou ${e.kod}: ${e.message}`;
  }
  return 'Nečakaná chyba programu: ' + (e && e.message);
};

module.exports = { OSTRY_PROJEKT, NAJMENEJ_HESLO, NECHAT, STARE_DNI, Zlyhanie, ChybaServera, zasifruj, desifruj, rozober, zloz, rozloz, podlaDruhov, vypisDruhy, cesta, bezUvodzoviek,
  skutocna, vRepozitari, vCloude, skontrolujMiesto, nacitajKluc, nazov, zoznamZaloh, zmazStare, ulozOverene, citajTajne, citajOtazku, dlzkaHesla, prepinace, adresaEmulatora, demoProjekt,
  ziadost, precitajFirestore, poKolekciach, zachovajCisla, naHodnotu, kanon, kanonPoli, precitajUcty, cistyUcet, vysvetli };

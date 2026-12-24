// Ručná záloha cloudových dát (Firestore a zoznam účtov bez hesiel) do jedného šifrovaného súboru. Z databázy len číta.
// Spustenie: zdroj\zaloha.cmd   Návod: zdroj/zaloha-navod.md
// Skúška na emulátore: zdroj\zaloha.cmd --emulator 127.0.0.1:8180 --emulator-ucty 127.0.0.1:9199
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const J = require('./zaloha-jadro.js');
const { Zlyhanie } = J;

const PREPINACE = { 'kluc': 1, 'do': 1, 'najviac-citani': 1, 'bez-uctov': 0, 'emulator': 1, 'emulator-ucty': 1, 'projekt': 1 };
const SUBOR_NASTAVENI = path.join(process.env.LOCALAPPDATA || os.homedir(), 'Svetom-zaloha', 'nastavenie.json');   // len cesty, nikdy heslo ani kľúč
const PREDVOLENY = path.join(os.homedir(), 'Svetom-zalohy');

const nastavenie = subor => { try { return JSON.parse(fs.readFileSync(subor, 'utf8')) || {}; } catch (e) { return {}; } };

// Krátkodobý token z kľúča. Adresa je pevná, čo píše súbor s kľúčom, sa neberie. Práva určujú roly účtu (len čítanie).
async function token(k, sUctami, siet) {
  const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), teraz = Math.floor(Date.now() / 1000), aud = 'https://oauth2.googleapis.com/token';
  const scope = 'https://www.googleapis.com/auth/datastore' + (sUctami ? ' https://www.googleapis.com/auth/identitytoolkit' : '');
  const text = b({ alg: 'RS256', typ: 'JWT', kid: k.id }) + '.' + b({ iss: k.email, scope, aud, iat: teraz, exp: teraz + 3600 });
  let podpis; try { podpis = crypto.sign('RSA-SHA256', Buffer.from(text), k.sukromny).toString('base64url'); } catch (e) { throw new Zlyhanie('Súbor s kľúčom je poškodený.'); }
  const r = await J.ziadost(aud, { ...siet, telo: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: text + '.' + podpis }).toString(), hlavicky: { 'content-type': 'application/x-www-form-urlencoded' } });
  if (!r.access_token) throw new Zlyhanie('Prihlásenie sa nepodarilo.');
  return r.access_token;
}

async function noveHeslo(citaj, hlas) {
  hlas('\nZadaj heslo zálohy, aspoň ' + J.NAJMENEJ_HESLO + ' znakov. Pri písaní nič nevidno, to je v poriadku.\nHeslo sa nikam neukladá. Keď ho zabudneš, zálohu nikto neotvorí.');
  const h = await citaj('Heslo: ');
  if (J.dlzkaHesla(h) < J.NAJMENEJ_HESLO) throw new Zlyhanie(`Heslo je krátke, treba aspoň ${J.NAJMENEJ_HESLO} znakov.`);
  if (await citaj('Heslo ešte raz: ') !== h) throw new Zlyhanie('Heslá sa nezhodujú.');
  return h;
}

// io sa v skúškach nahrádza: hlas(text), heslo(výzva), otazka(výzva)
async function zaloha(argy, io = {}) {
  const hlas = io.hlas || (t => console.log(t)), heslo = io.heslo || J.citajTajne, otazka = io.otazka || J.citajOtazku, siet = io.siet || {}, suborNastaveni = io.nastavenie || SUBOR_NASTAVENI;
  const o = J.prepinace(argy, PREPINACE);
  if (o._.length) throw new Zlyhanie('Nerozumiem: ' + o._.join(' ') + '. Cestu s medzerou daj do úvodzoviek.');
  const najviac = o['najviac-citani'] === undefined ? 25000 : Number(o['najviac-citani']);
  if (!Number.isInteger(najviac) || najviac < 1 || najviac > 50000) throw new Zlyhanie('--najviac-citani musí byť číslo od 1 do 50000.');
  const skuska = o.emulator !== undefined;
  if (!skuska && (o.projekt !== undefined || o['emulator-ucty'] !== undefined)) throw new Zlyhanie('--projekt a --emulator-ucty patria len k --emulator.');

  const ulozene = nastavenie(suborNastaveni), projekt = skuska ? J.demoProjekt(o.projekt || 'demo-' + J.OSTRY_PROJEKT) : J.OSTRY_PROJEKT;
  const priecinok = path.resolve(J.bezUvodzoviek(o.do) || ulozene.priecinok || PREDVOLENY);
  J.skontrolujMiesto(priecinok, 'Záloha');
  const sUctami = !o['bez-uctov'] && (!skuska || o['emulator-ucty'] !== undefined);

  let zaklad, zakladUctov, hlavicky, k = null;
  if (skuska) {
    zaklad = J.adresaEmulatora(o.emulator); if (sUctami) zakladUctov = J.adresaEmulatora(o['emulator-ucty']) + '/identitytoolkit.googleapis.com';
    hlavicky = { authorization: 'Bearer owner' };
    hlas('SKÚŠKA na emulátore, nie ostré údaje.');
  } else {
    zaklad = 'https://firestore.googleapis.com'; zakladUctov = 'https://identitytoolkit.googleapis.com';
    let cestaKluca = J.bezUvodzoviek(o.kluc) || ulozene.kluc;
    if (!cestaKluca || (!o.kluc && !fs.existsSync(cestaKluca))) cestaKluca = J.bezUvodzoviek(await otazka('Kde je súbor s kľúčom? Pretiahni ho myšou do tohto okna a stlač Enter:\n'));
    cestaKluca = path.resolve(cestaKluca); k = J.nacitajKluc(cestaKluca);
    fs.mkdirSync(path.dirname(suborNastaveni), { recursive: true });
    fs.writeFileSync(suborNastaveni, JSON.stringify({ kluc: cestaKluca, priecinok }, null, 1));
  }

  const h = await noveHeslo(heslo, hlas), doteraz = J.zoznamZaloh(priecinok, projekt), [minula] = doteraz;
  if (minula) {
    let ine = false; try { J.desifruj(fs.readFileSync(minula.cesta), h); } catch (e) { ine = true; }
    if (ine && (await otazka('Pozor: predošlá záloha má iné heslo. Pokračovať s týmto novým? Napíš ano: ')).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() !== 'ano') throw new Zlyhanie('Zastavené, lebo heslo je iné ako minule.');
  }

  hlas('');
  if (k) hlavicky = { authorization: 'Bearer ' + await token(k, sUctami, siet) };
  const f = await J.precitajFirestore({ zaklad, projekt, hlavicky, najviac, hlas, siet, ...(io.strana && { strana: io.strana }) });
  if (!f.dokumenty.length) throw new Zlyhanie('V databáze nie je ani jeden dokument. Prázdnu zálohu neukladám a staré nechávam tak.');
  const ucty = sUctami ? await J.precitajUcty({ zaklad: zakladUctov, projekt, hlavicky, siet }) : null;
  if (!skuska && ucty && !ucty.length) throw new Zlyhanie('Databáza má údaje, ale server neposlal ani jeden účet rodiča. To nesedí. Skontroluj roly účtu zálohy (návod, časť 1).');

  const { opis, obsah } = J.zloz({ projekt, casCitania: f.casCitania, dokumenty: f.dokumenty, ucty, sposob: f.sposob });
  const teraz = new Date(), meno = J.nazov(projekt, teraz);
  const u = J.ulozOverene({ priecinok, meno, obsah, heslo: h, opis, udaje: { projekt, vytvorene: teraz.toISOString(), dokumentov: opis.dokumentov }, ...(io.zapis && { zapis: io.zapis }) });

  hlas('\nZÁLOHA JE ÚPLNÁ. Súbor som znova otvoril heslom a porovnal, sedí.\n');
  hlas(`Dokumentov: ${opis.dokumentov}\n${J.vypisDruhy(opis.druhy)}`);
  hlas(ucty ? `Účtov rodičov: ${ucty.length} (e-maily a čísla účtov, bez hesiel)` : 'Účty rodičov v zálohe NIE SÚ.');
  hlas(`Uložené: ${u.cesta} (${Math.max(1, Math.round(u.velkost / 1024))} kB)`);
  hlas(`Čítania: približne ${f.citani} z 50 000 na deň`);

  // staré sa mažú až teraz; keby sa to nepodarilo, nová záloha platí
  let zmazane = [];
  // porovnáva sa s najväčšou zálohou v priečinku, aby druhé spustenie po strate údajov nezačalo mazať dobré zálohy
  const najviacBolo = Math.max(0, ...doteraz.map(z => z.dokumentov));
  if (opis.dokumentov < najviacBolo / 2) hlas(`\nPOZOR: v niektorej staršej zálohe je ${najviacBolo} dokumentov, teraz ich je len ${opis.dokumentov}. Staré zálohy preto nemažem.\nZisti, či sa údaje nestratili. Ak je úbytok v poriadku, staré veľké zálohy zmaž ručne.`);
  else try {
    const r = J.zmazStare(priecinok, projekt, meno); zmazane = r.zmazane;
    hlas(`Záloh v priečinku: ${r.ostalo}` + (zmazane.length ? `, starých zmazaných: ${zmazane.length}` : ''));
  } catch (e) { hlas('Nová záloha je v poriadku, len staré sa nepodarilo zmazať: ' + e.message); }
  try { upozorni(priecinok, projekt, teraz, hlas); } catch (e) {}   // nová záloha už platí, upozornenie ju nesmie zhodiť
  return { cesta: u.cesta, opis, citani: f.citani, zmazane };
}

function upozorni(priecinok, projekt, teraz, hlas) {
  const hranica = teraz - J.STARE_DNI * 864e5, stare = J.zoznamZaloh(priecinok, projekt).filter(z => z.cas < hranica);
  if (stare.length) hlas(`\nTieto zálohy majú viac než ${J.STARE_DNI} dní a môžu v nich byť aj zmazané účty. Zmaž ich ručne:\n` + stare.map(z => '  ' + z.meno).join('\n'));
  const nedokoncene = fs.readdirSync(priecinok).filter(m => /^NEDOKONCENE_svetom-zaloha_.*\.tmp$/.test(m));
  if (nedokoncene.length) hlas('\nV priečinku ostal nedokončený súbor, nie je to záloha, môžeš ho zmazať:\n' + nedokoncene.map(m => '  ' + m).join('\n'));
}

const NEUPLNA = 'ZÁLOHA NIE JE ÚPLNÁ. Nič som neuložil a staré zálohy ostali.';
if (require.main === module) {
  process.on('SIGINT', () => { console.error('\nPrerušené. ' + NEUPLNA); process.exit(130); });
  zaloha(process.argv.slice(2)).catch(e => { console.error('\n' + NEUPLNA + '\n' + J.vysvetli(e)); process.exitCode = 1; }).finally(() => console.log('\nOkno zavrieš stlačením ľubovoľného klávesu.'));
}
module.exports = { zaloha, nastavenie, SUBOR_NASTAVENI, PREDVOLENY, NEUPLNA };

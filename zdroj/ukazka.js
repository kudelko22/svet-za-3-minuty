// Ukážka s vlastným emulátorom: node zdroj/ukazka.js <port 5201 až 5299> [--bez-udajov]     (alebo zdroj\spusti.cmd ukazka -- 5250)
// Prihlásenie beží na porte +4000, databáza na +3000 (5250 → 9250 a 8250), takže viac sessions naraz si neprekáža.
// index.html sa číta z disku pri každom načítaní: po zmene stačí node zdroj/zostav.js a obnoviť stránku. Nič nejde na web ani do ostrej databázy.
const http = require('http'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process'), crypto = require('crypto');
const R = path.join(__dirname, '..'), P = +process.argv[2], PROJ = 'demo-svet-za-3-minuty'; if (!(P > 5200 && P < 5300)) { console.log('Zadajte port 5201 až 5299.'); process.exit(1); }
const AU = P + 4000, FI = P + 3000, H = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' }, DB = `http://127.0.0.1:${FI}/v1/projects/${PROJ}/databases/(default)/documents/`;
const enk = v => v === null ? { nullValue: null } : v instanceof Date ? { timestampValue: v.toISOString() } : typeof v === 'number' ? { integerValue: String(v) } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enk) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([a, b]) => [a, enk(b)])) } };
const pis = async (p, o) => { const r = await fetch(DB + p, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: enk({ upravene: new Date(), ...o }).mapValue.fields }) }); if (!r.ok) throw new Error(p + ' ' + await r.text()); };
const sha = t => crypto.createHash('sha256').update(t).digest('hex');
const ucet = async (email, password) => (await (await fetch(`http://127.0.0.1:${AU}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) })).json()).localId;
async function pin(cislo) { const sol = crypto.randomBytes(16), iter = 1000; return { sol: sol.toString('base64'), hash: crypto.pbkdf2Sync(cislo, sol, iter, 32, 'sha256').toString('base64'), iter }; }
// vymyslené bonusové témy na skúšanie (skutočné do repozitára nepatria)
const TEMY = [['x-ukazka-dracik', 'Skúšobná téma o drakovi', 'zvieratka', '#5BC56B'], ['x-ukazka-hviezda', 'Skúšobná téma o hviezde', 'veda', '#FFC533']].map(([id, t, k, f]) => ({ id, k, t, m: 'Toto je vymyslená téma na skúšanie. Skutočné bonusové témy sú len v databáze.', s: 'Aj tento odsek je vymyslený. Ukazuje, ako vyzerá časť Do hĺbky pri bonusovej téme.', p: 'Nakreslite si vlastný obrázok k téme.', o: ['Čo by si o tom chcel vedieť?'], r: [],
  z: ['Je táto téma skúšobná?', 'Kde sú skutočné témy?', 'Čo si máte nakresliť?'].map((q, i) => ({ q, a: [['⭐', ['Áno, je', 'V databáze', 'Vlastný obrázok'][i]], ['🌙', 'Nie'], ['🍎', 'Neviem']], w: 'Presne tak.' })), kr: `<path d="M0 0H320V180H0Z" fill="#221A5E" stroke="none"/><path d="M0 140C80 118 200 124 320 140V180H0Z" fill="#33297F"/><circle cx="160" cy="88" r="42" fill="${f}"/><circle cx="146" cy="80" r="6" fill="#2A2356"/><circle cx="174" cy="80" r="6" fill="#2A2356"/><path d="M144 102C154 112 166 112 176 102" fill="none"/>` }));
async function udaje() {
  const AV = { vlasy: 'kratke', farbaVlasov: '#3A2A1E', koza: '#FFD9B8', oci: 'bodky', usta: 'usmev', okuliare: 'ziadne', tricko: '#4C7DFF', vzor: 'ziadny', doplnok: 'ziadny', zvieratko: 'ziadne', kuzlo: 'ziadne', pozadie: '#D6E6FF' }, dnes = new Date();
  for (const [email, x] of [['ukazka@example.sk', false], ['ukazka-x@example.sk', true]]) {
    const u = await ucet(email, 'Ukazka123'); if (!u) throw new Error('účet ' + email);
    await pis(`rodiny/${u}/rodic/suhlas`, { verzia: 1, stat: false }); await pis(`rodiny/${u}/rodic/profil`, { meno: 'Rodič', ikona: 'r1', pin: await pin('1234'), nastavenia: {}, verzia: 1 });
    for (const [i, id, meno, vek, body] of [[0, x ? 'ukazkaxemka1' : 'ukazkaemka01', 'Emka', 'mladsi', 900], [1, x ? 'ukazkaxtomi1' : 'ukazkatomi01', 'Tomi', 'starsi', 2400]]) await pis(`rodiny/${u}/deti/${id}`, { meno, vek, avatar: AV, body, done: [], fav: [], dni: [], odznaky: [], kedy: {}, chyby: [], vybrate: [], poradie: 1700000000000 + i, verzia: 5 });
    if (x) await pis(`svetomx/${u}`, { kod: sha(sha('UKAZKA')), od: dnes, dni: 0, vypnute: false, zmenene: dnes });
  }
  const kody = []; for (const dni of [365, 0]) { const k = [...crypto.randomBytes(24)].map(b => '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[b & 31]).join(''); kody.push(k.match(/.{4}/g).join('-') + (dni ? '  (rok)' : '  (bez konca)')); await pis('xkody/' + sha(sha(k)), { dni, kon: k.slice(-4), pouzity: false, vytvoreny: dnes }); }
  await pis('xobsah/b1', { text: JSON.stringify(TEMY) }); await pis('xobsah/zoznam', { baliky: { b1: 1 }, tem: TEMY.length });
  console.log('Účty: ukazka@example.sk (bez X), ukazka-x@example.sk (s X), heslo Ukazka123, PIN 1234; vlastník v /admin.html: vlastnik@example.sk (Google v emulátore)\nKódy na skúšanie (platia len tu): ' + kody.join('   '));
}
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const porty = s => s.replace(/127\.0\.0\.1:9199/g, '127.0.0.1:' + AU).replace(/127\.0\.0\.1:8180/g, '127.0.0.1:' + FI).replace(/(['"]127\.0\.0\.1['"],\s*)8180/g, (m, a) => a + FI);
// zmena portov zmení skripty, preto treba prepočítať ich odtlačky v CSP
const strana = s => { s = porty(s.replace(/\r\n?/g, '\n')); const o = [...s.matchAll(/<script(?: type="module")?>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`); return s.replace(/(script-src 'self')(?: 'sha256-[^']+')+/, (m, a) => a + ' ' + o.join(' ')); };
const server = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(R, u);
  if (u === '/__koniec') { r.end('koniec'); return koniec(); } // čisté ukončenie: http://127.0.0.1:<port>/__koniec
  if (u === '/sw.js' || !f.startsWith(R) || /[\\/](\.|zdroj[\\/]|node_modules)/.test(f.slice(R.length)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); if (/\.html$/.test(f)) return r.end(strana(fs.readFileSync(f, 'utf8'))); fs.createReadStream(f).pipe(r);
});
// pravidlá sú tie isté ako ostré, len vlastník je tu vymyslený (vlastnik@example.sk), aby sa pri skúšaní nepoužívala skutočná adresa. Po zmene pravidiel ukážku spusti znova.
const doc = path.join(R, 'node_modules', '.ukazka'), konf = path.join(doc, P + '.json'), prav = path.join(doc, P + '.rules'); fs.mkdirSync(doc, { recursive: true });
fs.writeFileSync(prav, fs.readFileSync(path.join(R, 'firestore.rules'), 'utf8').replace(/(auth\.token\.email == )'[^']*'/g, "$1'vlastnik@example.sk'"));
fs.writeFileSync(konf, JSON.stringify({ firestore: { rules: P + '.rules' }, emulators: { auth: { port: AU, host: '127.0.0.1' }, firestore: { port: FI, host: '127.0.0.1', websocketPort: P + 3500 }, hub: { port: P - 1000, host: '127.0.0.1' }, logging: { port: P - 900, host: '127.0.0.1' }, ui: { enabled: false }, singleProjectMode: true } }));
// keď ukážku niekto ukončil natvrdo, ostane po nej databáza (java). Ukončí sa len tá, ktorá bežala s týmto istým súborom pravidiel.
const uprac = () => { try { execFileSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process -Filter "Name='java.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.Contains('${prav}') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`], { stdio: 'ignore' }); } catch (e) { /* nič po nej neostalo */ } };
uprac();
const em = spawn(process.execPath, [path.join(R, 'node_modules/firebase-tools/lib/bin/firebase.js'), 'emulators:start', '--only', 'auth,firestore', '--project', PROJ, '--config', konf], { cwd: R, stdio: ['ignore', 'pipe', 'inherit'] });
let bezi = false; em.stdout.on('data', async d => { if (bezi || !/All emulators ready/.test(d)) return; bezi = true; try { if (!process.argv.includes('--bez-udajov')) await udaje(); server.listen(P, '127.0.0.1', () => console.log('UKAZKA http://127.0.0.1:' + P)); } catch (e) { console.log('CHYBA', e); koniec(); } });
function koniec() { try { execFileSync('taskkill', ['/PID', String(em.pid), '/T', '/F'], { stdio: 'ignore' }); } catch (e) { em.kill(); } }
em.on('exit', c => { uprac(); for (const f of [konf, prav]) fs.rmSync(f, { force: true }); console.log('Emulátor skončil', c); process.exit(c || 0); }); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, koniec);

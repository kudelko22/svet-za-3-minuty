// Testy logiky appky bez prehliadača (falošná stránka v Node). Spustenie: node zdroj/test.js
// Skontroluje témy, obrázky, prihlasovacie obrazovky, postavičku, odmeny, odznaky, hry, režim do auta a prehľad pre rodiča.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const R = path.join(__dirname, '..'), html = require('./zloz.js').zloz(); // kostra appka.html so vloženými štýlmi a kódom
const skript = html.match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1];
const modul = html.match(/^<script type="module">\n([\s\S]*?)^<\/script>$/m)[1];
const docasny = path.join(os.tmpdir(), 'svet3-modul.mjs');
fs.writeFileSync(docasny, modul); execFileSync(process.execPath, ['--check', docasny], { stdio: 'inherit' }); // modul s Firebase sa len skontroluje
const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n') + '\n' + skript;
{ // mesačný režim: každá farebná premenná z hlavného :root a každá pastelová --p-XXXXXX má hodnotu aj v mesačnom režime
  const css = html.slice(0, html.indexOf('</style>'));
  const svetly = css.match(/^:root \{([\s\S]*?)^\}/m)[1], tmavy = css.match(/^:root\[data-rezim="mesacny"\] \{([\s\S]*?)^\}/m)[1];
  const def = b => new Map([...b.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/gi)].map(m => [m[1], m[2].trim()]));
  const dS = def(svetly), dT = def(tmavy), pevne = new Set(['--sun', '--grass', '--grass-d', '--blue', '--coral', '--orange', '--pink', '--spring', '--f-display', '--f-body', '--sh', '--fon', '--b1', '--b2', '--b3', '--b4']);
  for (const [k, v] of dS) if (!pevne.has(k) && /#|rgb|gradient/.test(v) && !dT.has(k)) throw new Error('mesačný režim: chýba premenná ' + k);
  for (const k of ['--fon', '--b1', '--b2', '--b3', '--b4', '--ink', '--text', '--paper', '--line', '--muted']) if (!dT.has(k)) throw new Error('mesačný režim: chýba ' + k);
  for (const m of css.matchAll(/var\((--p-[0-9A-F]{6})/g)) if (!dT.has(m[1])) throw new Error('mesačný režim: chýba pastel ' + m[1]);
  const hex = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const kon = (a, b) => { const x = hex(a), y = hex(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  // 5.0: text je --text, --ink je obrys. Kontrast sa kontroluje v noci aj cez deň, aj pre hlavné tlačidlo a farebný text.
  const PARY = [['--text', '--paper'], ['--muted', '--paper'], ['--text', '--fon'], ['--muted', '--fon'], ['--text', '--t-yel'], ['--text', '--t-grn'], ['--text', '--t-blu'], ['--text', '--soft'], ['--text', '--off'],
    ['--text', '--card'], ['--muted', '--card'], ['--text', '--bg'], ['--muted', '--bg'], ['--text', '--sand'], ['--cta-t', '--sun'], ['--link', '--card'], ['--ok-t', '--card'], ['--zle-t', '--card'], ['--sun-t', '--card'],
    ['--text', '--sun-l'], ['--text', '--coral-l'], ['--text', '--teal-l'], ['--text', '--sky-l'], ['--text', '--leaf-l'], ['--text', '--violet-l']];
  for (const [rezim, d] of [['mesačný', new Map([...dS, ...dT])], ['svetlý', dS]]) for (const [t1, p] of PARY)
    if (kon(d.get(t1), d.get(p)) < 4.5) throw new Error(rezim + ' režim: slabý kontrast ' + t1 + ' na ' + p + ' ' + kon(d.get(t1), d.get(p)).toFixed(2));
  if (/fonts.googleapis|fonts.gstatic/.test(html)) throw new Error('písma musia byť pribalené, nie z Google Fonts');
  for (const f of ['grandstander-latin', 'grandstander-latin-ext', 'atkinson-next-latin', 'atkinson-next-latin-ext']) {
    if (!fs.existsSync(path.join(R, 'pisma', f + '.woff2'))) throw new Error('chýba písmo ' + f);
    if (!fs.readFileSync(path.join(R, 'sw.js'), 'utf8').includes('pisma/' + f + '.woff2')) throw new Error('písmo nie je v zozname pre offline: ' + f);
  }
}
{ // kontrola polí úvodu (funkcia je v module, vytiahneme ju z textu)
  const CHYBY = { 'auth/invalid-email': 'E-mail nie je napísaný správne.', 'auth/weak-password': 'Heslo musí mať aspoň 6 znakov.' };
  const pokazenePolia = new Function('CHYBY', modul.match(/function pokazenePolia[\s\S]*?\n\}/)[0] + '\nreturn pokazenePolia;')(CHYBY);
  const eq = (a, b, n) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('uvod: kontrola polí ' + n + ' ' + JSON.stringify(a)); };
  eq(pokazenePolia('prihlas', 'a@b.sk', 'x'), {}, 'prihlas ok');
  eq(Object.keys(pokazenePolia('prihlas', '', '')), ['email', 'heslo'], 'prazdne');
  eq(Object.keys(pokazenePolia('prihlas', 'nie-email', 'x')), ['email'], 'zly email');
  eq(Object.keys(pokazenePolia('registruj', 'a@b.sk', '12345', '12345')), ['heslo'], 'kratke heslo');
  eq(Object.keys(pokazenePolia('registruj', 'a@b.sk', '123456', '1234567')), ['heslo2'], 'rozne hesla');
  eq(Object.keys(pokazenePolia('registruj', 'a@b.sk', '123456', '')), ['heslo2'], 'chyba opakovanie');
  eq(pokazenePolia('registruj', 'a@b.sk', '123456', '123456'), {}, 'registruj ok');
}
const ctx2d = new Proxy({}, { get: (o, k) => k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : () => {}, set: () => true });
const el = () => ({ hidden: false, innerHTML: '', textContent: '', value: '', dataset: { n: '2' }, children: [], style: { setProperty() {} },
  classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, removeAttribute() {}, addEventListener() {}, appendChild() {}, remove() {}, scrollIntoView() {}, insertAdjacentHTML() {}, replaceWith() {},
  querySelector: () => el(), querySelectorAll: () => [], getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }), getContext: () => ctx2d, isConnected: false, offsetWidth: 0 });
const els = {};
global.document = { getElementById: id => (els[id] ||= el()), addEventListener() {}, querySelectorAll: () => [], querySelector: () => el(), createElement: el, body: el() };
global.window = { scrollTo() {} }; global.location = { hostname: 'kudelko22.github.io' };
global.matchMedia = (q) => ({ matches: /reduced-motion/.test(String(q)) }); // bez pohybu: prechody bez časovača
global.addEventListener = () => {};
global.innerWidth = 390; global.innerHeight = 844;
global.requestAnimationFrame = () => {}; global.scrollTo = () => {};
global.localStorage = { d: {}, getItem(k) { return k in this.d ? this.d[k] : null; }, setItem(k, v) { this.d[k] = String(v); }, removeItem(k) { delete this.d[k]; } };
global.PRAVIDLA = fs.readFileSync(path.join(R, 'firestore.rules'), 'utf8'); // zoznam viet a nálepiek musí sedieť s pravidlami
global.Audio = class { play() { setTimeout(() => this.onended && this.onended(), 0); return Promise.resolve(); } pause() {} };
global.ULOZ_VETY = v => fs.writeFileSync(path.join(__dirname, 'vety.json'), JSON.stringify(v, null, 0)); // pre zdroj/hlas.js
global.EMO_SUBORY = new Set(fs.existsSync(path.join(R, 'e')) ? fs.readdirSync(path.join(R, 'e')) : []); // obrázky emoji pre test verzie 23
new Function(src + `
// kvízy majú po dohraní prestávku; testy ju pred každým kvízom zrušia
const odomkni = () => Object.keys(localStorage.d).filter(k => k.includes("kviz-zamok")).forEach(k => localStorage.removeItem(k));
/* BRANY */
for (const fz of ["nacitava", "bezNetu"]) { st.faza = fz; render(); }
/* ÚVOD: voľba a dve cesty */
{
  st.faza = "prihlasenie";
  const uv = k => { st.uvodKrok = k; render(); return brany.prihlasenie(); };
  const v = uv("volba"), m = uv("mam"), n = uv("novy");
  if (!v.includes('data-uvod="mam"') || !v.includes('data-uvod="novy"') || v.includes("<input")) throw new Error("uvod: volba ma mat len dve cesty");
  if (!m.includes('data-forma="prihlas"') || m.includes('id="heslo2"') || !m.includes('data-ucet="zabudol"') || !m.includes('data-ucet="google"') || !m.includes('data-uvod="volba"')) throw new Error("uvod: cesta Mam ucet");
  if (!n.includes('data-forma="registruj"') || !n.includes('id="heslo2"') || n.includes('data-ucet="zabudol"') || !n.includes('data-ucet="google"') || !n.includes('data-uvod="volba"')) throw new Error("uvod: cesta Som tu novy");
  window.Cloud = { chyby: { email: "Zle <b>", heslo: "Slabe" }, chyba: "Vseobecna" };
  const c = uv("novy");
  if (!c.includes('id="email-chyba"') || !c.includes('id="heslo-chyba"') || c.includes("Zle <b>") || !c.includes("Vseobecna")) throw new Error("uvod: chyby pri poliach");
  st.uvodKrok = "volba"; window.Cloud = undefined;
}
window.Cloud = { deti: [{ id: "d1", meno: "Emka", vek: "mladsi", avatar: nahodnyAvatar(), body: 10 }, { id: "d2", meno: "Tomi <b>", vek: "starsi", avatar: nahodnyAvatar(), body: 0 }], pouzivatel: { email: "a@b.sk" }, chyba: "", stavUlozenia: "", naplanuj() {}, ulozHned() {}, ulozDieta(u) { this.ulozene = u; }, zmazDieta() {} };
st.faza = "vyber"; render();
st.upravuje = noveUpravovanie(true); st.faza = "tvorba"; render();
for (const [k] of AV_KAT) { tvorbaKlik(document.createElement("button"), { avkat: k }); tvorbaKlik(document.createElement("button"), { avvol: AV[k][1] }); }
tvorbaKlik(document.createElement("button"), { nahodne: "" }); tvorbaKlik(document.createElement("button"), { uvek: "starsi" });
st.upravuje.meno = "Ema"; tvorbaKlik(document.createElement("button"), { ulozitDieta: "" });
if (!window.Cloud.ulozene || window.Cloud.ulozene.vek !== "starsi") throw new Error("tvorba neulozila");
for (const a of [nahodnyAvatar(), nahodnyAvatar(), nahodnyAvatar()]) postavicka(a, true);
st.faza = "appka"; st.dietaId = "d1"; st.avatar = nahodnyAvatar(); st.meno = "Emka";
for (const v of ['domov','objavuj','temy','hry','dedinka','izba','odznaky','ja','misia','anglictina']) { st.view = v; render(); }
/* MISIA DNA */
{
  const kl = (d) => Misie.klik(document.createElement("button"), d);
  for (const typ of MISIA_PORADIE) for (const u of [1,2,3]) if (!MISIE.some(m => m.t === typ && m.u === u)) throw new Error("misie: chyba " + typ + u);
  if (new Set(MISIE.map(m => m.id)).size !== MISIE.length) throw new Error("misie: id");
  for (const m of MISIE) {
    if (!MISIA_TYPY[m.t] || ![1,2,3].includes(m.u) || !m.fakt || !m.rodic) throw new Error("misie: pole " + m.id);
    if (m.t === 'detektiv' && !(m.ind.length >= 3 && m.o[m.s] && m.vys)) throw new Error("misie: detektiv " + m.id);
    if (m.t === 'coak' && !(m.o[m.s] && m.vys)) throw new Error("misie: coak " + m.id);
    if (m.t === 'pravdy' && !(m.v.length === 3 && m.v.filter(x => !x.ok).length === 1)) throw new Error("misie: pravdy " + m.id);
    if (m.t === 'keby' && !(m.o.length >= 3 && m.o.every(o => o.r))) throw new Error("misie: keby " + m.id);
    if (m.t === 'vyzva' && !(m.ulohy.length && m.vysl.length)) throw new Error("misie: vyzva " + m.id);
  }
  localStorage.d = Object.fromEntries(Object.entries(localStorage.d).filter(([k]) => !k.includes("misie")));
  st.view = "misia"; st.misia = null; st.body = 0; render();
  const pred = st.body;
  kl({ miStart: "" }); render();
  const m = st.misia.m;
  if (m.t === 'detektiv') { kl({ miInd: "" }); kl({ miVol: String((m.s + 1) % m.o.length) }); if (st.misia.chyby !== 1) throw new Error("misie: zle"); }
  if (m.t === 'keby') kl({ miVol: "0" });
  if (m.t === 'coak') kl({ miVol: String((m.s + 1) % m.o.length) });
  if (m.t === 'pravdy') kl({ miVol: String(m.v.findIndex(x => x.ok)) });
  render();
  if (m.t === 'vyzva' || m.t === 'keby') kl({ miHotovo: "" }); else kl({ miVol: String(m.t === 'pravdy' ? m.v.findIndex(x => !x.ok) : m.s) });
  if (!st.misia.koniec) throw new Error("misie: koniec");
  if (st.body <= pred || !Misie.splnenaDnes() || !st.odznaky.includes("misia1")) throw new Error("misie: body/odznak " + st.body);
  render();
  const po = st.body; kl({ miStart: "" }); kl({ miHotovo: "" }); kl({ miVol: "0" });
  if (st.body !== po) throw new Error("misie: body dvakrat");
  for (const mm of MISIE) { st.misia = Misie.nova(mm, true); if (mm.t === 'keby') kl({ miVol: "1" }); render(); st.misia.koniec = { zisk: 0, noveOdznaky: [], noveOdmeny: [], noveHry: [] }; render(); }
  kl({ miSpat: "" }); kl({ miU: "3" }); render(); if (Misie.uroven() !== 3) throw new Error("misie: uroven");
  go("domov"); go("misia"); go("domov");
}
/* TYZDEN: okruh tyzdna a historia dni */
{
  const ok = Tyzden.okruhy(); if (ok[0].id !== 'zmiesany' || ok.length !== SKUPINY.length + 1) throw new Error('tyzden: okruhy');
  localStorage.d = Object.fromEntries(Object.entries(localStorage.d).filter(([k]) => !k.includes('tyzden')));
  if (Tyzden.vybrany() !== 'zmiesany') throw new Error('tyzden: predvolene');
  const v = TV(), dnes = key(new Date()), dni0 = Tyzden.dni();
  if (dni0.length !== 7 || dni0.filter(x => x.jeDnes).length !== 1 || dni0[0].den !== 'Po' || dni0[6].den !== 'Ne') throw new Error('tyzden: dni');
  for (const x of dni0) { if (x.jeBudúci !== (x.datum > dnes)) throw new Error('tyzden: buduci'); if (x.temaId !== v[Tyzden._cislo(x.datum) % v.length].id) throw new Error('tyzden: zmiesany vzorec ' + x.datum); }
  if (temaDna().id !== Tyzden.temaDna(dnes)) throw new Error('tyzden: temaDna');
  Tyzden.nastav('veda');
  if (Tyzden.vybrany() !== 'veda') throw new Error('tyzden: nastav');
  const g = SKUPINY.find(x => x.id === 'veda'), dni1 = Tyzden.dni();
  for (const x of dni1) { const t = byId(x.temaId); if (x.datum >= dnes ? !g.kat.includes(t.k) : x.temaId !== dni0.find(y => y.datum === x.datum).temaId) throw new Error('tyzden: okruh/minulost ' + x.datum); }
  if (Tyzden.dni()[0].temaId !== dni1[0].temaId) throw new Error('tyzden: stabilita');
  { // zmena okruhu v novom týždni nesmie prepísať minulý týždeň
    const kl = Tyzden._kluc(), d8 = key(new Date(Date.now() - 8 * 864e5)), pom = Tyzden._pondelok(d8);
    S.set(kl, [{ od: pom, id: 'veda' }]);
    const pred = Tyzden.okruhNa(pom);
    Tyzden.nastav('zmiesany');
    if (Tyzden.okruhNa(pom) !== pred || pred !== 'veda') throw new Error('tyzden: minuly tyzden sa prepisal');
    S.set(kl, [{ od: '2000-01-03', id: 'veda' }]); Tyzden.nastav('veda');
    if (S.get(kl, []).some(x => x.od === '2000-01-03')) throw new Error('tyzden: stare zmeny sa nemazu');
    S.set(kl, []);
  }
  if (Tyzden.nastav('nic') !== false) throw new Error('tyzden: neplatny');
  Tyzden.nastav('zmiesany'); if (Tyzden.vybrany() !== 'zmiesany') throw new Error('tyzden: spat');
  const buduci = dni0.find(x => x.jeBudúci); if (buduci && Tyzden.otvor(buduci.datum)) throw new Error('tyzden: buduci otvoreny');
  if (!Tyzden.otvor(dnes) || !st.flow || st.flow.id !== temaDna().id) throw new Error('tyzden: otvor'); st.flow = null;
  /* prehľad týždňa (4.1 C) */
  const m1 = Tyzden.dni(undefined, -1), m0 = Tyzden.dni();
  if (m1.length !== 7 || m1[0].den !== 'Po' || m1[6].den !== 'Ne' || m1.some(x => x.jeBudúci || x.jeDnes)) throw new Error('prehlad: minuly tyzden');
  if (Tyzden._cislo(m0[0].datum) - Tyzden._cislo(m1[0].datum) !== 7) throw new Error('prehlad: posun o 7 dni');
  if (Tyzden.dni(undefined, 5)[0].datum !== m0[0].datum || Tyzden.dni(undefined, 'x')[0].datum !== m0[0].datum) throw new Error('prehlad: kladny posun');
  TyzPrehlad.posun = 0;
  const h0 = TyzPrehlad.html();
  if (h0.split('data-tp-den=').length - 1 !== m0.filter(x => !x.jeBudúci).length) throw new Error('prehlad: pocet tlacidiel dni');
  if (!h0.includes('Tento týždeň') || !h0.includes('Séria po sebe') || !h0.includes('data-tp-okruh')) throw new Error('prehlad: obsah');
  if (!/data-tp-krok="1" disabled/.test(h0)) throw new Error('prehlad: dopredu v tomto tyzdni');
  if (/emoji|pre väčšie/i.test(h0)) throw new Error('prehlad: zakazany text');
  const stav = TyzPrehlad.stav, ref = { hotovo: true, jeBudúci: false, jeDnes: true };
  if (stav(ref) !== 'hotovo' || stav({ ...ref, hotovo: false }) !== 'dnes' || stav({ hotovo: false, jeBudúci: false, jeDnes: false, datum: '2026-01-02' }, '2026-01-01') !== 'zmeskane' || stav({ hotovo: false, jeBudúci: false, jeDnes: false, datum: '2026-01-02' }, '2026-01-03') !== 'pred' || stav({ hotovo: false, jeBudúci: false, jeDnes: false, datum: '2026-01-02' }, null) !== 'pred' || stav({ hotovo: false, jeBudúci: true }) !== 'buduci') throw new Error('prehlad: stav');
  const z = TyzPrehlad.zhrn(m0, TyzPrehlad.najstarsi()); if (z.z > m0.filter(x => !x.jeBudúci).length || z.z < 1 || z.hotovo > z.z) throw new Error('prehlad: sucet');
  // história: bez záznamov nie je predošlý týždeň, so záznamom o minulom týždni áno
  const kedy0 = st.kedy; st.kedy = {};
  if (TyzPrehlad.maPredosly()) throw new Error('prehlad: historia bez zaznamu');
  st.kedy = { [m1[3].temaId]: m1[3].datum }; if (!TyzPrehlad.maPredosly()) throw new Error('prehlad: historia so zaznamom');
  TyzPrehlad.posun = -1; const h1 = TyzPrehlad.html(); if (!h1.includes('Minulý týždeň') || h1.includes('data-tp-okruh') || !/data-tp-krok="1" >|data-tp-krok="1"  *aria/.test(h1.replace(/s+/g, ' '))) throw new Error('prehlad: minuly html');
  if (TyzPrehlad.maPredosly()) throw new Error('prehlad: starsie nez zaznam');
  TyzPrehlad.posun = 0; st.kedy = kedy0;
}
/* TYZDEN 5.1: deň je hotový podľa dní učenia (st.dni), nie podľa témy dňa; zmena okruhu po dnešnom učení platí od zajtra */
{
  const dnes = key(new Date()), dp = [...st.dni], doneP = [...st.done], kl = Tyzden._kluc(), okP = S.get(kl, []);
  const t7 = Tyzden.dni(), prvy = t7.find(x => !x.jeDnes && !x.jeBudúci), bud = t7.find(x => x.jeBudúci);
  st.done = T.map(t => t.id); st.dni = [];
  if (Tyzden.dni().some(x => x.hotovo)) throw new Error('tyzden 5.1: hotovo podla st.done');
  st.dni = [dnes, ...(prvy ? [prvy.datum] : []), ...(bud ? [bud.datum] : [])];
  const t8 = Tyzden.dni(); if (!t8.find(x => x.jeDnes).hotovo || (prvy && !t8.find(x => x.datum === prvy.datum).hotovo) || t8.some(x => x.jeBudúci && x.hotovo)) throw new Error('tyzden 5.1: hotovo podla st.dni');
  S.set(kl, []); const zaj = Tyzden._zajtra(), novyTyz = Tyzden._pondelok(zaj) !== Tyzden._pondelok(dnes), td0 = Tyzden.temaDna(dnes);
  const r = Tyzden.nastav('veda');
  if (novyTyz ? r !== true : (r !== 'zajtra' || Tyzden.vybrany() !== 'zmiesany' || Tyzden.temaDna(dnes) !== td0 || Tyzden.okruhNa(zaj) !== 'veda' || Tyzden.odZajtra() !== 'veda')) throw new Error('tyzden 5.1: okruh po uceni od zajtra ' + r);
  st.dni = []; if (Tyzden.nastav('svet') !== true || Tyzden.vybrany() !== 'svet' || Tyzden.odZajtra()) throw new Error('tyzden 5.1: okruh pred ucenim hned (a zrusi zajtrajsi)');
  S.set(kl, okP); st.dni = dp; st.done = doneP;
}
/* PRECVICOVANIE (4.3): zmeskany den sa da zahrat, ale nic neudeli */
{
  const dnes = key(new Date()), iso = Tyzden.dni(undefined, -1)[3].datum, tid = Tyzden.temaDna(iso);
  const doneP = [...st.done], dniP = [...st.dni], kedyP = { ...st.kedy }, bodyP = st.body, hnP = hnStupen(), serP = seria(), odzP = [...st.odznaky];
  st.done = st.done.filter(x => x !== tid); S.set('done', st.done);
  if (!Tyzden.otvor(iso) || !st.flow || !st.flow.precvic || st.flow.id !== tid) throw new Error('precvic: otvor zmeskaneho dna');
  const f = st.flow; render();
  if (!main.innerHTML.includes('Len na precvičenie')) throw new Error('precvic: stitok pred zaciatkom');
  f.kroky.filter(k => k.t === 'q').forEach((k, i) => { f.i = f.kroky.indexOf(k); odpovedz(f, 0); });
  if (Oslava.treba(f)) throw new Error('precvic: oslava');
  dokonci(f); f.i = f.kroky.length - 1; render();
  if (f.zisk !== 0 || !main.innerHTML.includes('Len na precvičenie') || !main.innerHTML.includes('Dobre si si to zopakoval') || main.innerHTML.includes('stars3') || main.innerHTML.includes('odmena-karta')) throw new Error('precvic: zaver');
  if (st.body !== bodyP || st.done.includes(tid) || JSON.stringify(st.dni) !== JSON.stringify(dniP) || JSON.stringify(st.kedy) !== JSON.stringify(kedyP) || st.odznaky.length !== odzP.length) throw new Error('precvic: zmenil stav tema');
  if (hnStupen() !== hnP || seria() !== serP) throw new Error('precvic: strom/seria');
  if (Tyzden.dni(undefined, -1)[3].hotovo) throw new Error('precvic: den nie je zmeskany');
  pripisBody(50); if (st.body !== bodyP) throw new Error('precvic: pripisBody pri precvicovani');
  // auto (do auta) z precvicovacej temy
  st.auto = null; st.flow = { ...f, i: 0, precvic: true }; Auto.start(tid); const a = st.auto; Auto.zrus();
  if (!a || !a.precvic) throw new Error('precvic: auto nededi priznak');
  const va = dokonciAuto(byId(tid)); st.auto = null;
  if (va.zisk || st.body !== bodyP || st.done.includes(tid) || st.dni.length !== dniP.length) throw new Error('precvic: auto zmenil stav');
  st.flow = null;
  // anglictina zo zmeskaneho dna
  const angP = JSON.stringify(Ang.data()); st.ang = Ang.nova(true, 0, '', Tyzden._cislo(iso), true);
  if (!st.ang.precvic) throw new Error('precvic: ang priznak');
  st.view = 'anglictina'; render(); if (!main.innerHTML.includes('Len na precvičenie')) throw new Error('precvic: ang stitok');
  Ang.dokonci(); if (st.body !== bodyP || JSON.stringify(Ang.data()) !== angP || !st.ang.koniec) throw new Error('precvic: ang zmenila stav');
  render(); if (!main.innerHTML.includes('Dobre si si to zopakoval')) throw new Error('precvic: ang zaver');
  st.ang = null; st.view = 'domov';
  // prehlad: tlacidlo precvicovania len pre minuly den bez anglictiny
  TyzPrehlad.posun = -1; const hp = TyzPrehlad.html(); if (!hp.includes('data-tp-ang')) { /* bez zaznamu historie sa dni berú ako Pred zaciatkom */ } TyzPrehlad.posun = 0;
  if (TyzPrehlad.html().includes('data-tp-ang="' + dnes + '"')) throw new Error('precvic: dnes nema byt precvicovanie');
  // dnesny den sa spravuje ako doteraz
  st.done = st.done.filter(x => x !== temaDna().id);
  if (!Tyzden.otvor(dnes) || st.flow.precvic) throw new Error('precvic: dnes je bezny'); st.flow = null;
  // vrat stav
  st.done = doneP; S.set('done', st.done); st.dni = dniP; st.kedy = kedyP; st.body = bodyP;
}
/* ANGLICTINA: samostatny bonus */
{
  if (SKUPINY.some(g => g.kat.includes("anglictina")) || TV().some(x => x.k === "anglictina")) throw new Error("ang: v beznych temach");
  if (!ANGT().length) throw new Error("ang: lekcie");
  const slova = new Set(ANG_SLOVA.map(w => w.en));
  if (slova.size !== ANG_SLOVA.length) throw new Error("ang: duplicitne slovo");
  if (ANG_SLOVA.length < 100 || ANG_VETY.length < 40) throw new Error("ang: malo obsahu");
  for (const w of ANG_SLOVA) if (!ANG_SKUPINY[w.g] || !w.en || !w.sk || !w.cit || ![1,2].includes(w.u)) throw new Error("ang: slovo " + w.en);
  for (const v of ANG_VETY) if (!v.en || !v.sk || !ANG_SKUPINY[v.g] || ![1,2].includes(v.u)) throw new Error("ang: veta " + v.en);
  // rozsirenie 4.6: objem, unikatnost, vety patria k slovu v tej istej skupine, rozlozenie nahodnych otazok
  if (ANG_SLOVA.length < 590 || ANG_VETY.length < 205) throw new Error("ang: rozsirenie " + ANG_SLOVA.length + "/" + ANG_VETY.length);
  { const sk = new Map(); for (const w of ANG_SLOVA) { if (sk.has(w.sk)) throw new Error("ang: rovnaky preklad " + w.sk + " " + w.en + "/" + sk.get(w.sk)); sk.set(w.sk, w.en); } }
  { const ve = new Set(); for (const v of ANG_VETY) { if (ve.has(v.en)) throw new Error("ang: duplicitna veta " + v.en);
      ve.add(v.en); if (!ANG_SLOVA.some(w => w.en === v.v && w.g === v.g)) throw new Error("ang: veta bez slova v skupine " + v.en);
      if (!new RegExp("(^|[^A-Za-z])" + v.v + "([^A-Za-z]|$)", "i").test(v.en)) throw new Error("ang: slovo nie je vo vete " + v.en); } }
  for (const g of Object.keys(ANG_SKUPINY)) { const w = ANG_SLOVA.filter(x => x.g === g);
    if (w.length < 14 || w.filter(x => x.u === 1).length < 4 || ANG_VETY.filter(x => x.g === g).length < 5) throw new Error("ang: skupina malá " + g); }
  // 5.1: tvar dat anglictiny (prazdne preklady, nepovolene znaky, americke tvary, duplicity)
  { const pis = /^[A-Za-zÀ-ɏ' ]+$/, cit = /^[A-Za-zÀ-ɏ ]+$/, skz = /^[A-Za-zÀ-ɏ0-9 ,.!?'-]+$/, eng = /^[A-Za-z0-9 ,.!?']+$/, ame = /(^|[^A-Za-z])(color|colors|favorite|neighbor|gray|airplane|mom|soccer|theater|vacation|cookie|candy|pajamas|apartment|movie|garbage|sidewalk)([^A-Za-z]|$)/i;
    const hl = (t, x) => { if (typeof t !== "string" || t !== t.trim() || /  /.test(t)) throw new Error("ang: medzery " + x); };
    for (const w of ANG_SLOVA) { for (const k of ["en", "sk", "cit"]) hl(w[k], w.en); if (!pis.test(w.en) || !cit.test(w.cit) || !skz.test(w.sk)) throw new Error("ang: znaky slova " + w.en);
      if (ame.test(w.en)) throw new Error("ang: americky tvar " + w.en); }
    const vs = new Set(); for (const v of ANG_VETY) { hl(v.en, v.en); hl(v.sk, v.en);
      if (!eng.test(v.en) || !skz.test(v.sk)) throw new Error("ang: znaky vety " + v.en);
      if (!/^[A-Z]/.test(v.en) || !/[.!?]$/.test(v.en) || !/[.!?]$/.test(v.sk)) throw new Error("ang: koniec/zaciatok vety " + v.en);
      if (ame.test(v.en)) throw new Error("ang: americky tvar vo vete " + v.en);
      if (vs.has(v.sk)) throw new Error("ang: rovnaky preklad vety " + v.sk); vs.add(v.sk); } }
  { const sirka = ANG_SLOVA.filter(w => w.u === 1).length; if (sirka < 280 || ANG_SLOVA.filter(w => w.u === 2).length < 280) throw new Error("ang: obtiaznost nerovnomerna"); }
  { const novych = ["ovocie","doprava","povolania","hudba","divoke","vesmir","veci","opacne","otazky","predlozky"]; for (const g of novych) if (!ANG_SKUPINY[g]) throw new Error("ang: skupina " + g);
    for (const vek of ["mladsi", "starsi"]) { st.vek = vek; const videne = new Set(), poz = [0, 0, 0];
      for (let d = 30000; d < 30400; d++) for (const q of Ang.otazky(d, 0)) { poz[q.s]++; for (const x of ANG_SLOVA) if (q.slovo === x.en || q.slovo === x.sk || q.o.includes(x.en)) videne.add(x.g); }
      if (novych.some(g => !videne.has(g))) throw new Error("ang: denny kvizik nevybera z novych skupin " + vek);
      const spolu = poz[0] + poz[1] + poz[2]; if (poz.some(n => n < spolu * .25)) throw new Error("ang: pozicie spravnych odpovedi " + poz); }
    st.vek = "mladsi"; }
  { const nove = T.filter(t => t.id.startsWith("en-")); if (nove.length < 10) throw new Error("ang: lekcie 4.6");
    if (new Set(nove.map(t => t.id)).size !== nove.length || nove.some(t => !ANGT().concat(T.filter(x => x.k === "anglictina")).includes(t))) throw new Error("ang: lekcie id");
    if (!nove.some(t => t.vek === "mladsi") || !nove.some(t => t.vek === "starsi") || !nove.some(t => !t.vek)) throw new Error("ang: lekcie vek");
    for (const t of nove) { const kresba = ART[t.id] && ART[t.id](); if (!kresba || kresba.length < 900 || (kresba.match(/<(path|circle|rect|ellipse)/g) || []).length < 12) throw new Error("ang: prazdny obrazok " + t.id);
      if (!svg(t).includes("<svg")) throw new Error("ang: svg " + t.id);
      const poz = [0, 0, 0, 0]; t.z.forEach(q => { if (!q.w) throw new Error("ang: lekcia bez vysvetlenia " + t.id); }); } }
  for (const vek of ["mladsi", "starsi"]) {
    st.vek = vek;
    for (let d = 20000; d < 20060; d++) for (const ex of [0, 1]) {
      const qs = Ang.otazky(d, ex);
      if (qs.length !== 6) throw new Error("ang: pocet otazok");
      for (const q of qs) { if (q.s < 0 || q.o.length !== 3 || new Set(q.o).size !== 3 || !q.vys) throw new Error("ang: otazka " + JSON.stringify(q)); }
    }
  }
  st.vek = "mladsi";
  const A = (d) => Ang.klik(document.createElement("button"), d);
  localStorage.d = Object.fromEntries(Object.entries(localStorage.d).filter(([k]) => !k.includes("ang-")));
  st.view = "anglictina"; st.ang = null; const pred = st.body; render();
  A({ angStart: "" }); render();
  A({ angVol: String((st.ang.qs[0].s + 1) % 3) }); if (st.ang.chyby !== 1) throw new Error("ang: zle");
  for (let i = 0; i < 6; i++) { A({ angVol: String(st.ang.qs[st.ang.i].s) }); render(); A({ angDalej: "" }); render(); }
  if (!st.ang.koniec || st.body <= pred || !Ang.splnenaDnes() || !st.odznaky.includes("ang1")) throw new Error("ang: koniec/body/odznak");
  const po = st.body; A({ angStart: "" }); for (let i = 0; i < 6; i++) { A({ angVol: String(st.ang.qs[st.ang.i].s) }); A({ angDalej: "" }); }
  if (st.body !== po) throw new Error("ang: body dvakrat");
  for (const vek of ["mladsi", "starsi"]) { st.vek = vek; for (const g of Object.keys(ANG_SKUPINY)) for (const ex of [0, 1, 2]) {
    const qs = Ang.otazky(20100, ex, g); if (qs.length !== 6) throw new Error("ang skupina: pocet " + g);
    for (const q of qs) if (q.s < 0 || q.o.length !== 3 || new Set(q.o).size !== 3) throw new Error("ang skupina: otazka " + g);
  } }
  st.vek = "mladsi";
  { const pred2 = st.body; st.view = "anglictina"; A({ angSkup: "zvierata" }); if (!st.ang || st.ang.skup !== "zvierata" || !st.ang.nahliad) throw new Error("ang skupina: start");
    for (let i = 0; i < 6; i++) { A({ angVol: String(st.ang.qs[st.ang.i].s) }); A({ angDalej: "" }); }
    if (st.body !== pred2 || !Ang.data().skup.zvierata) throw new Error("ang skupina: koniec"); st.ang = null; render(); }
  A({ angSpat: "" }); render(); go("domov"); go("anglictina"); go("domov");
}
const chyby = [];
for (const t of T) {
  if (!ART[t.id]) chyby.push('obrazok ' + t.id);
  if (!KAT[t.k]) chyby.push('kategoria ' + t.id);
  for (const r of t.r) if (!byId(r)) chyby.push('suvisi ' + t.id + ' -> ' + r);
  for (const q of t.z) if (q.a.length !== (q.v === 's' || (t.vek || KAT[t.k].vek) === 'starsi' ? q.a.length : 3) || q.a.length < 3 || q.a.length > 4) chyby.push('odpovede ' + t.id); // ťažké otázky môžu mať 4 odpovede
  if (t.z.filter(q => q.v !== 's').length < 3) chyby.push('malo otazok pre mladsich ' + t.id);
}
if (new Set(T.map(t => t.id)).size !== T.length) chyby.push('duplicitne id');
// Obsah 4.6: každá téma má vyplnené polia a vlastný vyfarbený obrázok (nie prázdny, nie len obrysy)
for (const t of T) {
  for (const f of ['t', 'm', 's', 'p']) if (f === 't' || f === 'm' || (T.indexOf(t) >= 151 && t.k !== 'anglictina')) if (typeof t[f] !== 'string' || t[f].length < (f === 't' ? 6 : 20)) chyby.push('prazdne pole ' + f + ' ' + t.id);
  if (!Array.isArray(t.o) || t.o.length !== 3 || t.o.some(x => !x || x.length < 8)) chyby.push('rozhovor ' + t.id);
  if (!/^[a-z0-9-]+$/.test(t.id)) chyby.push('zle id ' + t.id);
  if (/pre väčšie deti/i.test(t.m + t.s)) chyby.push('pre vacsie deti ' + t.id);
  for (const q of t.z) if (!q.q || !q.w || new Set(q.a.map(a => a[1])).size !== q.a.length) chyby.push('otazka ' + t.id);
  const sv = svg(t), vyfarbene = (sv.match(/fill="#[0-9A-Fa-f]{3,6}"/g) || []).length;
  if (vyfarbene < 6 || /undefined|NaN|object Object/.test(sv) || sv.length < 900) chyby.push('prazdny obrazok ' + t.id);
}
if (T.length < 211) chyby.push('malo tem ' + T.length);
for (const vek of ['mladsi','starsi']) {
  st.vek = vek;
  for (const t of T) {
    startTema(t.id);
    while (true) {
      const k = st.flow.kroky[st.flow.i];
      textKroku(st.flow);
      if (k.t === 'q') { st.flow.odp[st.flow.i] = { v: 1, ok: false, p: 'x' }; renderFlow(false); }
      if (k.t === 'koniec') break;
      if (st.flow.kroky[st.flow.i + 1].t === 'koniec') dokonci(st.flow);
      st.flow.i++; renderFlow();
    }
  }
  startKviz(); st.flow.i = st.flow.kroky.length - 1; renderFlow();
}
/* ODMENY_TEST */
if (najdlhsiaSeria(["2026-10-20", "2026-10-21", "2026-10-22", "2026-10-24", "2026-10-25"]) !== 3) chyby.push("seria");
Object.assign(st, { dietaId: "d1", vek: "mladsi", body: 20, done: [], fav: [], dni: [], odznaky: [], avatar: nahodnyAvatar(0), flow: null, faza: "appka" });
startTema(temaDna().id); { const fl = st.flow; /* téma dňa: plné body, iná téma najviac 10 */ fl.kroky.forEach((k, i) => { if (k.t === "q") fl.odp[i] = { v: 0, ok: true, p: "x" }; }); fl.i = fl.kroky.length - 2; dokonci(fl); fl.i++; renderFlow();
  const ids = fl.noveOdznaky.map(o => o.id); if (!ids.includes("prva") || !ids.includes("bezchyby")) chyby.push("odznaky po teme: " + ids);
  if (!fl.noveOdmeny.some(o => o.kluc === "zvieratko:macka")) chyby.push("odmena macka: " + st.body); }
startKviz(); { const fl = st.flow; fl.kroky.forEach((k, i) => { if (k.t === "q") fl.odp[i] = { v: 0, ok: true, p: "x" }; }); fl.i = fl.kroky.length - 2; dokonci(fl); fl.i++; renderFlow();
  if (!st.odznaky.includes("blesk")) chyby.push("blesk"); }
st.fav = ["dazd", "srdce", "hory"]; if (!noveOdznaky().some(o => o.id === "zberatel")) chyby.push("zberatel");
st.done = T.filter(t => t.k === "veda").map(t => t.id); if (!noveOdznaky().some(o => o.id === "kat-veda")) chyby.push("kat-veda");
st.view = "ja"; render(); st.view = "domov"; render();
st.upravuje = { id: "d1", meno: "Emka", vek: "mladsi", avatar: { ...AV_ZAKLAD, ...nahodnyAvatar(0), doplnok: "ziadny" }, body: 60, kat: "doplnok", novy: false };
st.faza = "tvorba"; render(); tvorbaKlik(document.createElement("button"), { avvol: "korunka" });
if (st.upravuje.avatar.doplnok !== "ziadny") chyby.push("zamok korunky nefunguje");
st.upravuje.kat = "zvieratko"; tvorbaKlik(document.createElement("button"), { avvol: "macka" });
if (st.upravuje.avatar.zvieratko !== "macka") chyby.push("macka pri 60 bodoch sa neda");
for (let i = 0; i < 50; i++) { const a = nahodnyAvatar(0); for (const [k, v] of Object.entries(a)) if (cenaDielu(k, v) > 0) chyby.push("nahodny zamknuty " + k + v); }
st.faza = "appka";
/* AV_VSETKY */
for (const [k, v] of Object.entries(AV)) for (const x of v) postavicka({ ...nahodnyAvatar(0), [k]: x }, true);
for (const o of ODMENY) { if (!NAZVY_ODMIEN[o.kluc]) chyby.push("nazov " + o.kluc); if (!(AV[o.k] || []).includes(o.v)) chyby.push("diel " + o.kluc); }
if (Math.max(...ODMENY.map(o => o.cena)) !== 5000) chyby.push("max 5000");
/* HRY_TEST */
Object.assign(st, { dietaId: "d1", vek: "mladsi", body: 10, done: [], fav: [], dni: [], odznaky: [], avatar: nahodnyAvatar(0), flow: null, auto: null, faza: "appka", view: "hry" });
render(); Hra.start("pexeso"); if (st.hra) chyby.push("zamknuta hra sa spustila");
st.body = 1000;
for (const id of ["pexeso", "hadaj", "hviezdy", "opakuj", "bubliny", "skladacka"]) { Hra.start(id); if (!st.hra || st.hra.id !== id) chyby.push("hra " + id); render(); }
Hra.start("pexeso"); { const h = st.hra; if (h.karty.length !== 12 || new Set(h.karty).size !== 6) chyby.push("pexeso karty"); }
Hra.start("skladacka"); { const h = st.hra;
  for (let i = 0; i < h.p.length; i++) if (h.p[i] !== i) { const j = h.p.indexOf(i); Hra.diel(i); Hra.diel(j); }
  if (!h.hotovo || h.hotovo.hodnota !== h.tahy) chyby.push("skladacka sa neposkladala");
  if (S.get(rekordKluc("skladacka"), null) !== h.tahy) chyby.push("rekord skladacky"); }
if (!st.odznaky.includes("skladacka") || !st.odznaky.includes("hra1")) chyby.push("odznaky za hru " + st.odznaky);
if (new Set(ODZNAKY.map(o => o.id)).size !== ODZNAKY.length || ODZNAKY.length > 100) chyby.push("odznaky id");
/* HRY_PRE_MALE */ { const v = st.vek; st.vek = "mladsi"; if (HRY_VID().some(x => x.id === "bubliny") || !HRY_VID().some(x => x.id === "pocitaj")) chyby.push("hry malych"); st.vek = "starsi"; if (!HRY_VID().some(x => x.id === "bubliny") || HRY_VID().some(x => x.id === "pocitaj")) chyby.push("hry starsich"); st.vek = "mladsi";
  st.body = 1000; Hra.start("pocitaj"); const h = st.hra; if (!h || h.kola.length !== 5 || h.moznosti.length !== 3 || !h.moznosti.includes(h.kola[0])) chyby.push("pocitaj start");
  const zla = h.moznosti.find(x => x !== h.kola[0]); Hra.pocitaj(zla); if (!h.chyba || h.spravne !== 0) chyby.push("pocitaj chyba"); Hra.pocitaj(h.kola[0]); if (h.spravne !== 0 || h.odp !== h.kola[0]) chyby.push("pocitaj po chybe"); render(); Hra.zrus(); st.vek = v; }
/* NOVE_HRY_41 */ for (const vek of ["mladsi", "starsi"]) { st.vek = vek; st.body = 2000;
  const ids = HRY_VID().map(x => x.id).filter(x => KV_HRY[x]);
  if (vek === "mladsi" ? ids.join() !== "iny,tien,poradie,ine" : ids.join() !== "poradie,ine,slovo") chyby.push("nove hry podla veku " + vek + " " + ids);
  for (const id of ids) { Hra.start(id); const h = st.hra; if (!h || !h.kv || h.kola.length !== KV_KOL) { chyby.push("kv start " + id); continue; } render();
    for (const k of h.kola) { if (!k.sprav.length || !k.moz.length || new Set(k.moz.map(m => m.z)).size < (id === "slovo" ? 1 : k.moz.length)) chyby.push("kv kolo " + id);
      if (!k.sprav.every(z => k.moz.some(m => m.z === z))) chyby.push("kv sprav " + id);
      if (id === "poradie") { const c = k.moz.map(m => +m.z), up = k.sprav[0] < k.sprav[1]; if (k.sprav.some((x, i) => i && (up ? x < k.sprav[i - 1] : x > k.sprav[i - 1]))) chyby.push("poradie usporiadanie"); }
      if (id === "slovo" && (k.sprav.join("") === k.moz.map(m => m.z).join("") )) chyby.push("slovo premiesane"); }
    const k0 = h.kola[0], zle = k0.sloty ? k0.moz.findIndex(m => m.z !== k0.sprav[0]) : k0.moz.findIndex(m => m.z !== k0.sprav[0]);
    if (zle >= 0) { Hra.kv(zle); if (!h.chyba) chyby.push("kv chyba " + id); }
    for (const z of k0.sprav) Hra.kv(k0.moz.findIndex((m, j) => m.z === z && !h.vzate.includes(j)));
    if (!h.odp || h.spravne !== 0) chyby.push("kv po chybe " + id);
    for (let i = 1; i < h.kola.length; i++) { clearTimeout(h.dalsia); h.i = i; h.odp = false; h.krok = 0; h.vzate = []; h.zle = []; h.chyba = false; const k = h.kola[i];
      for (const z of k.sprav) Hra.kv(k.moz.findIndex((m, j) => m.z === z && !h.vzate.includes(j))); }
    clearTimeout(h.dalsia);
    if (h.spravne !== KV_KOL - 1) chyby.push("kv spravne " + id + " " + h.spravne);
    Hra.zrus(); } }
/* SKRYTE_TUK: ťuk na každú vec označí práve tú vec (kruh a plocha patria jej indexu, nie poradiu po zoradení), stromy a kríky ťuk prepúšťajú */
for (const mal of [true, false]) for (let u = 1; u <= (mal ? 4 : 5); u++) for (let r = 0; r < 3; r++) {
  const kola = HRY51.skryte.kola(u, mal), k = kola[r], kl = k.veci.filter(v => !v.strom && !v.krik), meno = 'skryte ' + (mal ? 'm' : 's') + u;
  if (new Set(k.veci.map(v => v.i)).size !== k.veci.length) chyby.push(meno + ' index nie je jedinecny');
  k.ciele.forEach(i => { const v = k.veci.find(x => x.i === i); if (!v || v.k !== k.c) chyby.push(meno + ' cielom nie je ' + k.c); });
  for (const v of kl) {
    const h = { vzate: [v.i], zle: [], kola, i: r }, s = HRY51.skryte.html(h), g = s.match(new RegExp('<g class="skr-vec" data-h51="sk" data-i="' + v.i + '"', 'g')) || [], p = s.match(new RegExp('<rect data-h51="sk" data-i="' + v.i + '"', 'g')) || [];
    if (g.length !== 1 || p.length !== 1) chyby.push(meno + ' vec ' + v.i + ' kresba/plocha ' + g.length + '/' + p.length);
    const kr = s.match(/<ellipse class="skr-kruh" cx="[0-9.]+" cy="[0-9.]+"/g) || [], pad = new RegExp('<rect data-h51="sk" data-i="' + v.i + '" x="([0-9.-]+)" y="([0-9.-]+)" width="([0-9.]+)" height="([0-9.]+)"').exec(s);
    if (kr.length !== 1) { chyby.push(meno + ' kruhov ' + kr.length); continue; }
    const [, cx, cy] = /cx="([0-9.]+)" cy="([0-9.]+)"/.exec(kr[0]);
    if (!pad || Math.abs(+cx - (+pad[1] + +pad[3] / 2)) > 1 || Math.abs(+cy - (+pad[2] + +pad[4] / 2)) > 1) chyby.push(meno + ' kruh nie je na veci ' + v.i);
  }
  for (const v of k.veci.filter(x => x.strom || x.krik)) if (new RegExp('data-i="' + v.i + '"').test(HRY51.skryte.html({ vzate: [], zle: [], kola, i: r }))) chyby.push(meno + ' strom/krik sa da tuknut');
}
{ st.vek = 'starsi'; st.body = 3000; S.set(h51Kluc('skryte'), 5); Hra.start('skryte'); Hra51.zacni(3); const h = st.hra, k = h.kola[0];
  for (const i of k.ciele) { const pred = h.vzate.length; Hra51.klik(null, { h51: 'sk', i: String(i) }); if (!h.vzate.includes(i) && h.i === 0) chyby.push('skryte tuk neoznacil ciel ' + i); if (h.i === 0 && h.vzate.length !== pred + 1) chyby.push('skryte tuk oznacil viac'); }
  clearTimeout(h.dalsia); Hra.zrus(); }
/* NOVE_HRY_51: každá nová hra na každej úrovni od výberu po výsledok; prvé kolo s chybou, ostatné správne, potom sa odomkne ďalšia úroveň */
{ const ries = (h, chyba) => { const k = h.kola[h.i], K = d => Hra51.klik(null, d);
    if (h.id === 'kosiky') { if (chyba) K({ h51: 'kos', k: String((k.k + 1) % k.kosy.length) }); K({ h51: 'kos', k: String(k.k) }); }
    else if (h.id === 'skryte') { if (chyba) { const z = k.veci.find(v => !v.strom && !v.krik && !k.ciele.includes(v.i)); K({ h51: 'sk', i: String(z.i) }); } k.ciele.forEach(i => K({ h51: 'sk', i: String(i) })); }
    else if (h.id === 'slabiky') { if (chyba) { const z = k.moz.findIndex(m => m !== k.sl[0]); K({ h51: 'sl', j: String(z) }); } k.sl.forEach(s => K({ h51: 'sl', j: String(k.moz.findIndex((m, j) => m === s && !h.vzate.includes(j))) })); }
    else if (h.id === 'ypsilon') { if (chyba) K({ h51: 'yp', p: k.moz.find(m => m !== k.p) }); K({ h51: 'yp', p: k.p }); }
    else if (h.id === 'hodiny') { if (chyba) K({ h51: 'hod', t: k.moz.find(m => m !== k.sprav) }); K({ h51: 'hod', t: k.sprav }); }
    else if (h.id === 'cesticka') { const cesta = k.hv ? [...cesCesta(k.m, k.s, k.hv), ...cesCesta(k.m, k.hv, k.g)] : cesCesta(k.m, k.s, k.g); if (cesta.length !== k.opt) chyby.push('cesticka opt');
      const chod = () => { K({ h51: 'chod' }); let n = 0; while (h.ide && n++ < 40) { clearTimeout(h.dalsia); h.cesKrok(); } clearTimeout(h.dalsia); };
      if (k.plan) { if (chyba) { for (let i = 0; i <= k.n; i++) K({ h51: 'sip', s: 'h' }); for (let i = 0; i <= k.n; i++) K({ h51: 'sip', s: 'l' }); chod(); if (!h.chyba || h.odp) chyby.push('cesticka zly plan'); h.poz = k.s.slice(); h.hv = !k.hv; while (h.plan.length) K({ h51: 'zmaz' }); }
        cesta.forEach(s => K({ h51: 'sip', s })); chod(); }
      else { if (chyba) { const s = Object.keys(CES_SMER).find(s => !cesKrok(k, h.poz, s)); if (s) K({ h51: 'sip', s }); else h.chyba = true; } cesta.forEach(s => K({ h51: 'sip', s })); } } };
  for (const vek of ['mladsi', 'starsi']) { st.vek = vek; st.body = 3000; const mal = vek === 'mladsi', ids = HRY_VID().map(x => x.id).filter(x => HRY51[x]);
    if (ids.join() !== (mal ? 'kosiky,skryte,slabiky,cesticka,hodiny' : 'kosiky,skryte,ypsilon,cesticka,hodiny')) chyby.push('51 hry podla veku ' + ids);
    for (const id of ids) { if (!OBR_HRY[id] || !dedinkaVec(id, {}) || !dedinkaKresby.RAMCEK[id]) chyby.push('51 bez kresby ' + id);
      const vs = Hra51.urovne(id, mal); if (vs.length < 3 || vs.length > 6) chyby.push('51 pocet urovni ' + id); S.set(h51Kluc(id), 1);
      for (let u = 1; u <= vs.length; u++) {
        Hra.start(id); const h = st.hra; if (!h || !h.n51 || h.faza !== 'vyber' || h.uroven !== u) { chyby.push('51 start ' + id + ' ' + u); break; } render();
        if ((main.innerHTML.match(/data-h51="ur"/g) || []).length !== vs.length || (main.innerHTML.match(/h51-ur zamk/g) || []).length !== vs.length - u) chyby.push('51 vyber ' + id + ' ' + u);
        Hra51.zacni(u + 1); if (h.faza !== 'vyber') chyby.push('51 zamknuta uroven ' + id);
        Hra51.zacni(u); if (h.faza !== 'hra' || !h.kola.length) { chyby.push('51 uroven ' + id + ' ' + u); break; } render();
        const n = h.kola.length;
        for (let i = 0; i < n; i++) { if (h.i !== i || h.odp) { chyby.push('51 kolo ' + id + ' ' + u + ' ' + i); break; } ries(h, i === 0); if (!h.odp) { chyby.push('51 nevyriesene ' + id + ' ' + u + ' ' + i); break; } if (i === 0 && h.spravne) chyby.push('51 chyba sa ratala ' + id); render(); clearTimeout(h.dalsia); Hra51.dalej(h); }
        if (!h.hotovo || h.hotovo.hodnota !== n - 1) { chyby.push('51 vysledok ' + id + ' ' + u + ' ' + (h.hotovo && h.hotovo.hodnota)); break; }
        const vy = vysledokHry(h); if (u < vs.length ? !vy.includes('Odomkla sa úroveň ' + (u + 1)) : !vy.includes('Úroveň ' + u)) chyby.push('51 vysledok text ' + id + ' ' + u);
        if (Hra51.odomknute(id, mal) !== Math.min(vs.length, u + 1)) chyby.push('51 odomknutie ' + id + ' ' + u);
        if (!(rekordText(id, n - 1) || '').includes('hneď správne')) chyby.push('51 rekord ' + id);
        Hra.zrus(); }
      if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(OBR_HRY[id] + Hra51.vyberHtml(Hra51.novy(id, mal)))) chyby.push('51 emoji ' + id); } }
  st.vek = 'mladsi'; }
/* KRTKO_42 */ for (const vek of ["mladsi", "starsi"]) { st.vek = vek; st.body = 2000; Hra.start("krtko"); const h = st.hra;
  if (!h || h.id !== "krtko" || h.beh || HRY.find(x => x.id === "krtko").cena !== 500) { chyby.push("krtko start " + vek); continue; } render();
  if ((main.innerHTML.match(/data-krt=/g) || []).length !== 9 || !main.innerHTML.includes("data-hv-start") || !main.innerHTML.includes("krt-z")) chyby.push("krtko pole " + vek);
  Hra.krtkoStart(); if (!h.beh) chyby.push("krtko beh");
  h.hore[3] = { zlaty: false, to: null }; h.hore[5] = { zlaty: true, to: null }; const b = document.createElement("button");
  Hra.krt(3, b); if (h.skore !== 1 || h.hore[3]) chyby.push("krtko tuk " + h.skore);
  Hra.krt(5, b); if (h.skore !== 4 || h.hore[5]) chyby.push("krtko zlaty " + h.skore);
  Hra.krt(3, b); if (h.skore !== 4) chyby.push("krtko prazdna diera");
  if (rekordText("krtko", 1) !== "1 krtko" || rekordText("krtko", 3) !== "3 krtky" || rekordText("krtko", 7) !== "7 krtkov") chyby.push("krtko rekordText");
  if (!OBR_HRY.krtko || OBR_HRY.rad || KV_HRY.rad || HRY.some(x => x.id === "rad")) chyby.push("krtko obrazok alebo stara hra rad");
  Hra.zrus(); }
st.vek = "mladsi";
{ /* KONIEC_TEMY_42: obrazovka po teme je kratka, misia a jedno tlacidlo */
  Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, view: "domov" }); startTema(temaDna().id); const fl = st.flow;
  fl.kroky.forEach((k, i) => { if (k.t === "q") fl.odp[i] = { v: 0, ok: true, p: "x" }; }); fl.i = fl.kroky.length - 2; dokonci(fl); fl.i++; renderFlow();
  const w = main.innerHTML, nb = (w.match(/<button/g) || []).length;
  if (!w.includes("win-krat") || !w.includes("data-mi-start") || !w.includes("data-zavriet") || w.includes("data-nahodna") !== Misie.splnenaDnes() || nb > 9) chyby.push("koniec temy " + nb);
  st.flow = null; st.view = "domov"; render(); }
Hra.start("hadaj"); { const h = st.hra; if (h.moznosti.length !== 3 || !h.moznosti.includes(h.kola[0]) || h.kola.length !== 8) chyby.push("hadaj moznosti"); Hra.hadaj(h.kola[0]); if (h.spravne !== 1) chyby.push("hadaj spravne"); }
for (const mal of [true, false]) for (let i = 0; i < 400; i++) { const [t, v] = priklad(mal), x = eval(t.replace("−", "-").replace("×", "*")); if (x !== v || v < 0 || (mal && v > 10)) chyby.push("priklad " + t + " = " + v); }
Hra.start("bubliny"); Hra.bublinyStart(); { const h = st.hra; if (!h.beh || !h.moznosti.includes(h.vysl) || new Set(h.moznosti).size !== h.moznosti.length) chyby.push("bubliny"); }
st.kedy = { ruky: key(new Date()) }; st.chyby = []; zapisChybu({ tid: "ruky", q: byId("ruky").z[1] }, false);
if (st.chyby[0] !== "ruky:1" || !prehladRodica().includes("Kedy si umývame ruky")) chyby.push("prehlad rodica");
zapisChybu({ tid: "ruky", q: byId("ruky").z[1] }, true); if (st.chyby.length) chyby.push("chyba sa nezmazala");
Hra.start("opakuj"); { const h = st.hra; h.seq = [2]; h.faza = "hra"; h.krok = 0; Hra.pad(2); if (h.faza !== "cakaj") chyby.push("opakuj dobre"); h.seq = [1, 3]; h.faza = "hra"; h.krok = 0; Hra.pad(0); if (h.faza !== "koniec") chyby.push("opakuj zle"); }
Hra.start("hviezdy"); Hra.zrus(); if (st.hra) chyby.push("hra zrus");
/* INE_45 */ { const vekPred = st.vek, bodyPred = st.body;
  const kluc = x => [...x.t].sort().join() + "|" + x.j, videne = new Set();
  if (INE_SADY.length < 40) chyby.push("ine: malo sad " + INE_SADY.length);
  for (const v of ["m", "s"]) if (INE_SADY.filter(x => x.v === v).length < 20) chyby.push("ine: malo sad pre " + v);
  for (const x of INE_SADY) { const vsetky = [...x.t, x.j];
    if (x.t.length !== 3 || new Set(vsetky).size !== 4) chyby.push("ine: sada nema 4 rozne " + kluc(x));
    if (x.t.includes(x.j) || !x.x || !["m", "s"].includes(x.v)) chyby.push("ine: sada " + kluc(x));
    for (const n of vsetky) { const sv = INE_OBR[n] && INE_OBR[n](); if (!sv || !/fill=.#/.test(sv) || /undefined|NaN/.test(sv)) chyby.push("ine: obrazok " + n); }
    if (videne.has(kluc(x))) chyby.push("ine: duplicitna sada " + kluc(x)); videne.add(kluc(x)); }
  for (const vek of ["mladsi", "starsi"]) { st.vek = vek; st.body = 2000; localStorage.d = {};
    const mal = vek === "mladsi", pouzite = new Set(); let bezOpakovania = true;
    for (let hra = 0; hra < 3; hra++) { Hra.start("ine"); const h = st.hra; if (!h || !h.kv || h.id !== "ine" || h.kola.length !== KV_KOL) { chyby.push("ine start " + vek); break; } render();
      const html = main.innerHTML; if ((html.match(/data-kv=/g) || []).length < 4) chyby.push("ine: 4 volby " + vek);
      for (const k of h.kola) { if (k.moz.length !== 4 || new Set(k.moz.map(m => m.z)).size !== 4 || k.sprav.length !== 1 || !k.x) chyby.push("ine kolo " + vek);
        const sada = INE_SADY.find(x => x.j === k.sprav[0] && x.x === k.x && x.v === (mal ? "m" : "s")); if (!sada) { chyby.push("ine: sada pre vek " + vek); continue; }
        if (hra === 0) { if (pouzite.has(sada)) bezOpakovania = false; pouzite.add(sada); } }
      const k0 = h.kola[0], dobre = k0.moz.findIndex(m => m.z === k0.sprav[0]), zle = (dobre + 1) % 4;
      Hra.kv(zle); if (!h.chyba || h.spravne !== 0 || h.odp) chyby.push("ine zla odpoved " + vek);
      Hra.kv(dobre); if (!h.odp || h.spravne !== 0) chyby.push("ine po chybe " + vek); render(); if (!main.innerHTML.includes(k0.x.slice(0, 12))) chyby.push("ine: vysvetlenie");
      Hra.zrus(); }
    if (!bezOpakovania) chyby.push("ine opakovanie v hre " + vek); }
  Hra.start("ine"); { const h = st.hra, k = h.kola[0]; Hra.kv(k.moz.findIndex(m => m.z === k.sprav[0])); if (h.spravne !== 1) chyby.push("ine spravne"); Hra.zrus(); }
  if (HRY.find(x => x.id === "ine").len) chyby.push("ine: ma byt pre oba vekove skupiny");
  st.vek = vekPred; st.body = bodyPred;
}
if (noveHry(100, 420).map(x => x.id).join() !== "pexeso,pocitaj,iny,hadaj,tien,sova,hviezdy,kosiky,skryte,slabiky,zvieromix") chyby.push("nove hry " + noveHry(100, 420).map(x => x.id));
if (!odmenyHtml({ noveHry: noveHry(140, 160) }).includes("Pexeso")) chyby.push("odmena hra");
st.view = "ja"; render(); st.view = "domov"; render();
/* TAZKE_TEST */
for (const t of T.filter(t => !(t.vek || KAT[t.k].vek))) if (t.z.filter(q => q.v === 's').length < 2) chyby.push("tazke otazky " + t.id);
st.vek = "starsi"; odomkni(); startKviz("tazky"); if (!st.flow.tazky || st.flow.kroky.filter(k => k.t === "q").some(k => k.q.v !== "s") || st.flow.kroky.length !== 9) chyby.push("tazky kviz");
st.flow = null; st.vek = "mladsi"; odomkni(); startKviz(); if (st.flow.kroky.some(k => k.q && k.q.v === "s")) chyby.push("rychly kviz mladsi"); st.flow = null;
/* TAZSIE_TEST */
for (const t of T.filter(t => (t.vek || KAT[t.k].vek) !== "mladsi")) t.z.forEach((x, i) => { if (x.h && (x.h.length !== 3 || x.h.includes(x.a[0][1]) || new Set(x.h).size !== 3)) chyby.push("tazsie " + t.id + " " + i); if (!x.h && x.a.length < 4) chyby.push("chyba tazsia odpoved " + t.id + " " + i); });
st.vek = "starsi"; startTema("ruky"); if (st.flow.kroky.filter(k => k.t === "q").some(k => k.q.a.length !== 4)) chyby.push("starsi maju 4 odpovede"); renderFlow();
st.flow.i = st.flow.kroky.findIndex(k => k.t === "q"); renderFlow(); st.chyby = []; zapisChybu(st.flow.kroky[st.flow.i], false); if (st.chyby[0] !== "ruky:0") chyby.push("chyba starsi " + st.chyby);
st.flow = null; st.chyby = []; st.vek = "mladsi"; startTema("ruky"); if (st.flow.kroky.filter(k => k.t === "q").some(k => k.q.a.length !== 3)) chyby.push("mladsi maju 3 odpovede"); st.flow = null;
/* VEK_TEST */
st.vek = "mladsi"; if (TV().some(t => (t.vek || KAT[t.k].vek) === "starsi") || kats().some(k => k.vek === "starsi")) chyby.push("mladsi vidi temy starsich");
st.vek = "starsi"; if (TV().some(t => (t.vek || KAT[t.k].vek) === "mladsi")) chyby.push("starsi vidi temy mladsich");
odomkni(); startKviz("vyzva"); if (!st.flow.vyzva || st.flow.kroky.length !== 11 || st.flow.kroky.some(k => k.q && k.q.a.length !== 4)) chyby.push("vyzva"); zapisChybu(st.flow.kroky[0], false); st.flow = null;
for (const x of VYZVA) if (!byId(x.tid)) chyby.push("vyzva tema " + x.tid);
for (const v of ["mladsi", "starsi"]) { st.vek = v; for (const w of ["domov", "temy", "hry", "odznaky", "ja"]) { st.view = w; render(); } }
/* DENNY_LIMIT_TEST */
st.vek = "starsi"; st.dietaId = "limit"; for (const i of [0, 1]) { odomkni(); startKviz("vyzva"); const fl = st.flow; fl.kroky.forEach((k, j) => { if (k.t === "q") fl.odp[j] = { v: 0, ok: true, p: "x" }; }); fl.i = fl.kroky.length - 2; dokonci(fl);
  if (i === 0 && fl.zisk !== 200) chyby.push("vyzva body " + fl.zisk); if (i === 1 && (fl.zisk !== 0 || !fl.dnesUz)) chyby.push("vyzva druhykrat " + fl.zisk); fl.i++; renderFlow(); st.flow = null; }
st.dietaId = "d1";
/* VYBER_TEST */
Object.assign(st, { dietaId: "d1", vek: "mladsi", body: 10, odznaky: ["prva"], vybrate: [] }); vyberOdznak("prva", document.createElement("button"));
if (st.body !== 12 || !st.vybrate.includes("prva")) chyby.push("vyber odznaku " + st.body); vyberOdznak("prva", document.createElement("button")); if (st.body !== 12) chyby.push("vyber dvakrat");
st.view = "odznaky"; render(); st.view = "ja"; render();
st.done = ["ruky"]; st.kedy = {}; for (const ocak of [4, 0]) { startTema("ruky"); const fl = st.flow; fl.kroky.forEach((k, j) => { if (k.t === "q") fl.odp[j] = { v: 0, ok: true, p: "x" }; }); fl.i = fl.kroky.length - 2; dokonci(fl); if (fl.zisk !== ocak) chyby.push("opakovanie body " + fl.zisk + " cakal " + ocak); fl.i++; renderFlow(); st.flow = null; }
/* V22_TEST */
for (const o of ODZNAKY) { const v = ikOdznaku(o); if (!v || !v.startsWith('<svg')) chyby.push("ikona odznaku " + o.id); }
for (const k of Object.keys(KAT)) if (!IK_KAT[k]) chyby.push("ikona kategorie " + k);
const zalohaV22 = { body: st.body, odznaky: [...st.odznaky], vek: st.vek }; st.vek = "mladsi"; st.dietaId = "d1"; st.body = 9999; Hra.start("sova"); render();
{ const h = st.hra; if (!h || h.id !== "sova" || h.zivoty !== 3) chyby.push("sova start");
  Object.assign(h, sovaSvet(360, 480, true), { beh: true }); let konec = false;
  for (let i = 0; i < 2000 && !konec; i++) { const u = sovaKrok(h, 1 / 60); if (u.includes("koniec")) konec = true; }
  if (!konec || h.zivoty !== 0) chyby.push("sova bez mavania nepadla " + h.zivoty);
  Object.assign(h, sovaSvet(360, 480, true), { beh: true, zivoty: 3, skore: 0 });
  for (let i = 0; i < 600; i++) { if (h.y > 240) h.vy = h.skok; sovaKrok(h, 1 / 60); }
  if (!h.prekazky.length) chyby.push("sova bez ceruziek"); Hra.sovaKresli(h); Hra.koniec(false, 31);
  if (!st.odznaky.includes("sova30") || !st.odznaky.includes("sova10")) chyby.push("odznaky sova"); Hra.zrus(); }
/* BONUSY_510: veci v hrách */
{ st.vek = 'mladsi'; st.dietaId = 'd1'; st.body = 9999; Hra.start('sova'); const h = st.hra;
  if (!main.innerHTML.includes('bonus-legenda')) chyby.push('bonus: legenda pred startom');
  Object.assign(h, sovaSvet(360, 480, true), { beh: true, zivoty: 3, skore: 0 });
  const daj = id => { h.bonusy.push({ id, x: h.x + 1, y: h.y }); return sovaKrok(h, 1 / 60); };
  if (!daj('stit').includes('bonus:stit') || !(h.ef.stit > 11)) chyby.push('bonus: stit sa nezobral');
  h.y = h.H; const u = sovaKrok(h, 1 / 60); if (!u.includes('stit') || h.zivoty !== 3 || h.ef.stit) chyby.push('bonus: stit nezachytil naraz ' + u);
  h.y = 200; h.neznic = 0; daj('srdce'); h.y = 200; daj('srdce'); if (h.zivoty !== 4) chyby.push('bonus: zivot navyse najviac o jeden ' + h.zivoty);
  for (let i = 0; i < 300; i++) { h.posledny = ''; if (sovaVyberBonus(h) === 'srdce') chyby.push('bonus: srdce pri plnych zivotoch'); }
  h.y = 200; daj('hviezda'); if (h.skore !== 5) chyby.push('bonus: velka hviezda');
  h.y = 200; daj('slimak'); if (!h.ef.slimak) chyby.push('bonus: slimak');
  h.y = 200; daj('raketa'); if (!h.ef.raketa || h.ef.slimak) chyby.push('bonus: raketa');
  h.prekazky = [{ x: h.x - 20, stred: 120, f: 0, f2: 1 }]; h.dalsia = 1e9; h.y = 400; h.neznic = 0; const pred = h.zivoty; for (let i = 0; i < 20; i++) sovaKrok(h, 1 / 60); if (h.zivoty !== pred) chyby.push('bonus: raketa nema narazit');
  Hra.sovaKresli(h); for (let i = 0; i < 300; i++) sovaKrok(h, 1 / 60); if (h.ef.raketa) chyby.push('bonus: raketa neskoncila');
  Object.assign(h, sovaSvet(360, 480, true), { beh: true, zivoty: 9 }); let prisli = 0; for (let i = 0; i < 3000; i++) { h.y = 200; h.neznic = 1; sovaKrok(h, 1 / 60); prisli = Math.max(prisli, h.bonusy.length); } if (!prisli) chyby.push('bonus: v lete neprichadzaju');
  Hra.zrus();
  for (const id of ['hviezdy', 'krtko', 'bubliny']) { Hra.start(id); render(); const g = st.hra; if (!main.innerHTML.includes('bonus-vrstva')) chyby.push('bonus: vrstva ' + id);
    Bonus.novy(g); g.beh = true; const C = BONUS_HRY[id];
    for (const v of C.veci) { const z = g.zostava; Bonus.zober({ dataset: { bonus: v }, classList: { contains: () => false, add() {} }, style: {}, remove() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 1, height: 1 }) });
      if (v === 'cas' ? g.zostava !== z + C.cas : g.ef[v] !== C.trva[v]) chyby.push('bonus: ' + id + ' ' + v); }
    if (Bonus.body(g, 3) !== 6 || Bonus.body(g, -2) !== -2) chyby.push('bonus: dvakrat ' + id);
    for (let i = 0; i < 20; i++) Bonus.tik(g); if (Bonus.ma(g, 'dvakrat')) chyby.push('bonus: neskoncil ' + id);
    Hra.zrus(); }
  Hra.start('opakuj'); { const g = st.hra; g.sanca = true; g.seq = [1, 2]; g.faza = 'hra'; g.krok = 0; Hra.pad(0); if (g.faza !== 'cakaj' || g.sanca) chyby.push('bonus: druha sanca'); clearTimeout(g.dalsia); g.faza = 'hra'; Hra.pad(0); if (g.faza !== 'koniec') chyby.push('bonus: po sanci koniec'); Hra.zrus(); }
  Hra.start('pexeso'); { const g = st.hra; render(); if (!main.innerHTML.includes('pex-lupa')) chyby.push('bonus: lupa riadok'); g.lupa = 'mam'; Hra.lupa(); if (g.lupa !== 'bola' || !g.zamok || g.tahy) chyby.push('bonus: lupa'); Hra.zrus(); }
  for (const k of Object.keys(BONUS)) if (!BONUS_KRESBY[k] || /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(bonusSvg(k))) chyby.push('bonus: kresba ' + k);
}
/* STROM_44: animacia stromu len ako zaver dnesnej temy dna, raz za den, nikdy pri kvize, inej teme ani precvicovani */
{ const f = { typ: "tema", id: temaDna().id, odp: { 3: { ok: true } } }, dniPred = st.dni; st.dni = []; S.set(Oslava.kluc(), "");
  if (!Oslava.treba(f)) chyby.push("oslava tema dna");
  if (Oslava.treba({ typ: "kviz", odp: { 0: { ok: true } } })) chyby.push("oslava pri kvize");
  if (Oslava.treba({ typ: "tema", id: "__ina__", odp: { 3: { ok: true } } })) chyby.push("oslava pri inej teme");
  if (Oslava.treba({ ...f, precvic: true })) chyby.push("oslava pri precvicovani");
  if (Oslava.treba({ ...f, odp: { 3: { ok: false } } })) chyby.push("oslava bez spravnej odpovede");
  st.dni = [key(new Date())]; if (!Oslava.treba(f)) chyby.push("oslava po kvize uz dnes: tema dna ju ma dostat");
  Oslava.ukaz(() => {});
  if (Oslava.treba(f)) chyby.push("oslava druhykrat"); S.set(Oslava.kluc(), ""); st.dni = dniPred; }
/* SERIA_46: plán čísla série (stará a nová hodnota), raz za deň, precvičovanie bez oslavy */
{ const a = planSerie(5, 9); if (a.od !== 4 || a.do !== 5 || a.pokojne || !a.zmena) chyby.push("plan serie 4 na 5");
  const b = planSerie(1, 9); if (!b.pokojne || b.od !== 1 || b.do !== 1 || b.zmena) chyby.push("plan serie po prerusení: pokojne");
  const c = planSerie(1, 1); if (c.pokojne || c.od !== 0 || c.do !== 1) chyby.push("plan serie prvy den");
  const f = { typ: "tema", id: temaDna().id, odp: { 3: { ok: true } } }, dniPred = st.dni; st.dni = []; S.set(Oslava.kluc(), "");
  if (Oslava.treba({ ...f, precvic: true })) chyby.push("seria: oslava pri precvicovani");
  Oslava.ukaz(() => {}); if (Oslava.treba(f)) chyby.push("seria: oslava druhykrat v den");
  S.set(Oslava.kluc(), ""); st.dni = dniPred; }
Object.assign(st, { body: zalohaV22.body, odznaky: zalohaV22.odznaky, vek: zalohaV22.vek });
/* OBSAH_B_TEST (4.6): misie a kvizove sady */
{ const nove = MISIE.slice(126);
  if (nove.length < 100) chyby.push("nove misie " + nove.length);
  for (const typ of MISIA_PORADIE) for (const u of [1, 2, 3]) if (nove.filter(m => m.t === typ && m.u === u).length < 6) chyby.push("nove misie malo " + typ + u);
  for (const m of MISIE) { if (!m.n || !m.fakt || !m.rodic || /väčšie deti|väčších detí/.test(JSON.stringify(m))) chyby.push("misia text " + m.id);
    if (m.t === 'detektiv' || m.t === 'coak') { if (!Number.isInteger(m.s) || m.s < 0 || m.s >= m.o.length || new Set(m.o).size !== m.o.length) chyby.push("misia odpoved " + m.id); }
    if (m.t === 'pravdy') for (const x of m.v) if (!x.t || !x.e) chyby.push("misia pravdy pole " + m.id); }
  for (const typ of ['detektiv', 'coak']) for (const u of [1, 2, 3]) { const zoz = nove.filter(m => m.t === typ && m.u === u), poz = [...Array(3).keys()].map(i => zoz.filter(m => m.s === i).length); if (Math.min(...poz) < Math.floor(zoz.length / 3) - 1) chyby.push("rozdelenie " + typ + u + " " + poz); }
  for (const u of [1, 2, 3]) { const zoz = nove.filter(m => m.t === 'pravdy' && m.u === u), poz = [0, 1, 2].map(i => zoz.filter(m => !m.v[i].ok).length); if (Math.min(...poz) < Math.floor(zoz.length / 3) - 1) chyby.push("rozdelenie pravdy " + u + " " + poz); }
  if (KVIZ_SADY.length < 20 || KVIZ_SADY.flatMap(s => s.z).length < 150) chyby.push("malo kvizov");
  if (new Set(KVIZ_SADY.map(s => s.id)).size !== KVIZ_SADY.length) chyby.push("kviz id");
  for (const s of KVIZ_SADY) { if (!byId(s.tid) || ![1, 2, 3].includes(s.u)) chyby.push("kviz sada " + s.id);
    for (const q of s.z) { const a = q.a.map(x => x[1]); if (!q.q || !q.w || a.length !== (s.u === 1 ? 3 : 4) || new Set(a).size !== a.length || a.some(x => !x)) chyby.push("kviz otazka " + s.id + " " + q.q); } }
  for (const [vek, druh, n] of [["mladsi", "", 5], ["starsi", "", 5], ["starsi", "tazky", 8], ["starsi", "vyzva", 10]]) { st.vek = vek; let videl = false;
    for (let i = 0; i < 40 && !videl; i++) { odomkni(); startKviz(druh); videl = st.flow.kroky.some(k => k.q && KVIZ_SADY.some(s => s.z.includes(k.q))); st.flow = null; }
    if (!videl) chyby.push("kviz nevidi nove otazky " + vek + druh); }
  st.vek = "mladsi"; }
/* V23_TEST */
{ const RE = new RegExp(EMO_ODP.source, 'gu'), chybaSubor = new Set();
  for (const q of [...T.flatMap(t => t.z), ...VYZVA, ...KVIZ_SADY.flatMap(s => s.z)]) for (const a of q.a) for (const e of String(a[0]).match(RE) || []) if (!EMO_SUBORY.has(emoSubor(e).slice(2))) chybaSubor.add(e);
  for (const t of T) { const o = svg(t); for (const e of o.replace(/aria-label="[^"]*"/, '').match(RE) || []) chybaSubor.add(t.id + ' text ' + e);
    for (const m of o.matchAll(/href="(e\\/[^"]+)"/g)) if (!EMO_SUBORY.has(m[1].slice(2))) chybaSubor.add(t.id + ' ' + m[1]); }
  if (chybaSubor.size) chyby.push("emoji bez obrazka: " + [...chybaSubor].slice(0, 8).join(" "));
  if (emo("🦁") !== '<img class="emo" src="e/1f981.svg" alt="🦁" draggable="false">') chyby.push("emo " + emo("🦁"));
  if (!emo("1️⃣").includes("e/31-20e3.svg") || emo("a<b") !== "a&lt;b") chyby.push("emo klavesa"); }
/* V482_TEST: pri odpovediach nikdy prázdny obrázok (4.8.2: v 126 otázkach nových tém chýbali emoji, často práve pri správnej odpovedi) */
{ const st0 = st.vek; st.vek = 'mladsi'; const zle = [];
  for (const q of [...T.flatMap(t => t.z), ...VYZVA, ...KVIZ_SADY.flatMap(s => s.z)]) {
    const prazdne = q.a.filter(a => !String(a[0]).trim()).length;
    if (!!prazdne !== pismenaOdpovedi(q)) zle.push(q.q.slice(0, 30));
    if (!prazdne && !q.a.every(a => emo(a[0]).includes('<img'))) zle.push('bez img ' + q.q.slice(0, 30));
  }
  st.vek = 'starsi'; if (!pismenaOdpovedi(naVek(T[0].z[0]))) zle.push('starsi bez pismen'); const bezH = T.flatMap(t => t.z).find(q => !q.h && q.a.every(a => String(a[0]).trim())); if (bezH && pismenaOdpovedi(naVek(bezH))) zle.push('starsi bez h ma pismena');
  st.vek = st0;
  if (zle.length) chyby.push('odpovede s prazdnym obrazkom bez pismen: ' + zle.slice(0, 5).join(' | ')); }
/* V24_TEST */
{ const stare = T.filter(t => String(ART[t.id]).includes("ez(")); if (stare.length) chyby.push("temy len z emoji: " + stare.map(t => t.id).join(" "));
  Novinky.ukaz(NOVINKY); localStorage.removeItem("svet3:videl-verziu"); Novinky.bolo = false; st.faza = "appka"; st.flow = null; st.hra = null; Novinky.skontroluj();
  if (!Novinky.caka && S.get("videl-verziu", 0) !== VERZIA_APPKY) chyby.push("novinky verzia"); Novinky.caka = false; }
/* UVOD51_TEST: úvod do dedinky 5.1 (29-uvod-dedinka.js): len vo verzii 5.1, raz na zariadenie, preskočenie, bez Web Animations nespadne */
{ const U = Uvod51, pl = U.plati, po = U.pohyb, ce = document.createElement;
  if (!U.plati("5.1") || !U.plati("5.1.2") || U.plati("5.0.1") || U.plati("5.10") || U.plati("5.2")) chyby.push("uvod51 plati");
  U.plati = () => true; localStorage.removeItem("svet3:videl-uvod51");
  if (!U.caka(VERZIA_APPKY - 1)) chyby.push("uvod51 ma cakat");
  if (U.caka(VERZIA_APPKY)) chyby.push("uvod51 novy pouzivatel");
  U.zapis(); if (U.caka(VERZIA_APPKY - 1)) chyby.push("uvod51 druhy raz");
  localStorage.removeItem("svet3:videl-uvod51");
  // bez Web Animations (a pri obmedzení pohybu): rovno koniec
  if (!U.spusti([]) || !U.koniec || !U.el) chyby.push("uvod51 bez animacii");
  if (U.z.length !== UD_NOVINKY.length) chyby.push("uvod51 predvolene novinky");
  U.zrus(); if (U.el || U.koniec) chyby.push("uvod51 zrus");
  // s Web Animations: časová os, Preskočiť dokončí všetko
  const an = [], fe = () => { const e = ce(); e.animate = () => { const a = { f: 0, finish() { this.f = 1; }, cancel() {}, finished: new Promise(() => {}) }; an.push(a); return a; };
    e.querySelector = () => fe(); e.querySelectorAll = () => [fe(), fe()]; return e; };
  document.createElement = fe; U.pohyb = () => true;
  try { if (!U.spusti([{ obr: () => "", n: "A", p: "B" }])) chyby.push("uvod51 spusti"); } finally { document.createElement = ce; U.pohyb = po; }
  if (an.length < 30 || U.koniec) chyby.push("uvod51 casova os " + an.length);
  if (U.z.length !== 1) chyby.push("uvod51 novinky z NOVINKY");
  U.naKoniec(false); if (!U.koniec || an.some(a => !a.f)) chyby.push("uvod51 preskocit");
  U.zrus(); U.plati = pl;
  if (localStorage.getItem("svet3:videl-uvod51")) chyby.push("uvod51 spustenie nema zapisovat"); }
/* V25_TEST */
{ const vety = new Set(), pridaj = c => (Array.isArray(c) ? c : [c]).forEach(x => { const n = normVeta(x); if (n) vety.add(n); });
  const zaloha = { vek: st.vek, flow: st.flow };
  for (const vek of ["mladsi", "starsi"]) { st.vek = vek;
    for (const t of T) { startTema(t.id); const f = st.flow; f.kroky.forEach((k, i) => { f.i = i; pridaj(textKroku(f)); }); st.flow = null;
      autoPlan(t).kroky.forEach(k => { if (k.typ === "veta") pridaj(k.text); }); }
    for (const druh of ["", "tazky", "vyzva"]) { if (druh && vek !== "starsi") continue; odomkni(); startKviz(druh); const f = st.flow; f.kroky.forEach((k, i) => { f.i = i; pridaj(textKroku(f)); }); st.flow = null; } }
  // otázky a odpovede v inom poradí: každá možnosť zvlášť
  for (const q of [...T.flatMap(t => t.z), ...VYZVA, ...KVIZ_SADY.flatMap(s => s.z)]) { q.a.forEach(a => pridaj(a[1])); (q.h || []).forEach(pridaj); vetyZ(q.q).forEach(pridaj); }
  ["alebo", "Výborne! Téma je prebratá.", "O chvíľu pokračujeme ďalšou témou.", "Ahoj!", "Takto ti budem čítať témy o svete.", ...[...Array(10).keys()].map(i => "Otázka " + (i + 1) + ".")].forEach(pridaj);
  Object.assign(st, zaloha); ULOZ_VETY([...vety].sort());
  if (spojVety(["Čo dáva krava?", "Mlieko", "Vajíčka", "alebo", "Vlnu"]) !== "Čo dáva krava? Mlieko, Vajíčka alebo Vlnu?") chyby.push("spojVety " + spojVety(["Čo dáva krava?", "Mlieko", "Vajíčka", "alebo", "Vlnu"]));
  Nahravky.zoznam = new Set(["Ahoj!", "Takto ti budem čítať témy o svete."].map(klucVety)); Hlas.citaj(["Ahoj!", "Takto ti budem čítať témy o svete."]);
  if (!Nahravky.hra || !Hlas.hovori) chyby.push("hlas nahravky"); Hlas.stop(); if (Nahravky.hra) chyby.push("hlas stop"); Nahravky.zoznam = null; }
/* V25B_TEST */
{ const RE = new RegExp(EMO_RE.source, "u"), zle = T.filter(t => String(ART[t.id]).includes("P.") && RE.test(ART[t.id]())); if (zle.length) chyby.push("nove obrazky s emoji: " + zle.map(t => t.id).join(" ")); }
/* V26_TEST */
{ for (const id of Object.keys(KAT)) { const n = SKUPINY.filter(g => g.kat.includes(id)).length; if (n !== 1 && id !== "anglictina") chyby.push("kategoria " + id + " v oblastiach " + n + "x"); }
  for (const id of SKUPINY.flatMap(g => g.kat)) if (!KAT[id]) chyby.push("oblast ma neznamu kategoriu " + id);
  for (const vek of ["mladsi", "starsi"]) { st.vek = vek; for (const sk of ["", ...SKUPINY.map(g => g.id)]) { st.skupina = sk; st.kat = ""; st.q = ""; fillTemy(); } }
  st.kat = "fav"; fillTemy(); st.kat = ""; st.q = "srdce"; fillTemy(); st.q = ""; st.skupina = ""; st.view = "domov"; render(); }
/* V27_TEST */
{ for (const k of [...Object.keys(VETY), ...Object.keys(NALEPKY)]) if (!PRAVIDLA.includes("'" + k + "'")) chyby.push("v pravidlach chyba " + k);
  for (const k of Object.keys(NALEPKY)) if (!String(NALEPKY[k]()).startsWith("<svg")) chyby.push("nalepka " + k);
  const zal = { dietaId: st.dietaId, view: st.view, priatel: st.priatel }; st.dietaId = "d1";
  window.Cloud = { soc: { pid: "d1", nacitane: true, zapnute: false, profil: null, ziadosti: [], priatelia: {}, profily: {}, spravy: {} } };
  st.view = "priatelia"; render();
  const So = window.Cloud.soc, tk = tyzKluc();
  Object.assign(So, { zapnute: true, profil: { kod: "SOVA-K7M2", body: 10, tyzKey: tk, tyzStart: 5 }, ziadosti: [{ id: "f2", meno: "Tomáš", avatar: {} }], priatelia: { f1: true },
    profily: { f1: { meno: "Ema", avatar: {}, seria: 3, body: 120, tyzKey: tk, tyzStart: 100, temy: 5, odznaky: 4, posledne: ["prva"] } },
    spravy: { f1: [{ id: "m1", od: "f1", n: "sova", kedy: Date.now() + 5, r: "srdce" }, { id: "m3", od: "f1", t: "ruky", h: 2, kedy: Date.now() + 6 }, { id: "m2", od: "d1", k: "ahoj", kedy: Date.now() + 7 }] }, citane: { f1: Date.now() + 9 } });
  if (!chatHtml("f1").includes("Skúsiť tiež") || !chatHtml("f1").includes("msg-r") || !chatHtml("f1").includes("Videné")) chyby.push("chat 2.2");
  { const z = So.spravy.f1, zm = So.profily.f1.meno; So.spravy.f1 = [...z, { id: '"><img src=x onerror=alert(1)>', od: "f1", x: "<b>ahoj</b>", kedy: Date.now() + 8 }]; So.profily.f1.meno = "<img src=x>";
    const h = chatHtml("f1") + rebricekHtml(); if (/<img src=x|<b>ahoj|"><img/.test(h)) chyby.push("xss: chat alebo rebricek pusti HTML od priatela");
    So.spravy.f1 = z; So.profily.f1.meno = zm; }
  st.socTemy = true; st.done = ["ruky"]; st.priatel = "f1"; st.view = "priatel"; render(); st.socTemy = false; socNovaSprava("f1");
  localStorage.removeItem("svet3:soc-videl-d1-f1"); render(); if (socNove() !== 3) chyby.push("soc nove " + socNove());
  if (!rebricekHtml().includes("Ema") || tyzBody(So.profily.f1) !== 20 || tyzBody({ body: 50, tyzKey: "2000-01-03", tyzStart: 1 }) !== 0) chyby.push("rebricek");
  st.priatel = "f1"; st.view = "priatel"; render(); socZmena(); if (!chatHtml("f1").includes("msg moja") || !chatHtml("f1").includes("Ahoj!")) chyby.push("chat");
  for (const tab of ["spravy", "rebricek", "pridat"]) { st.socTab = tab; st.view = "priatelia"; render(); } st.view = "priatelProfil"; render();
  if (!nahladSpravy("f1").includes("Ty: Ahoj!") && !nahladSpravy("f1").includes("nálepka")) chyby.push("nahlad spravy " + nahladSpravy("f1"));
  if (!prehladPriatelov().includes("SOVA-K7M2")) chyby.push("prehlad priatelov");
  { const pH = prehladPriatelov(), rodicPred = window.Cloud.rodic;
    if (pH.includes("data-soc-vypni") || pH.includes("data-rp-socvypni") || !pH.includes("data-rodic-novy")) chyby.push("priatelia: bez rodica sa da vypnut");
    window.Cloud.rodic = { profil: { pin: 1 } };
    if (!prehladPriatelov().includes("data-rp-socvypni")) chyby.push("priatelia: rodic nema vypnutie");
    So.zapnute = false; st.view = "priatelia"; render();
    const vH = views.priatelia();
    if (vH.includes("data-soc-zapni") || vH.includes("data-rp-soczapni") || vH.includes("data-rodic-novy") || !vH.includes("zapína rodič")) chyby.push("priatelia: dieta s rodicom vidi zapnutie");
    if (!prehladPriatelov().includes("data-rp-soczapni")) chyby.push("priatelia: rodic nema zapnutie");
    window.Cloud.rodic = rodicPred || { profil: null };
    const bH = views.priatelia();
    if (bH.includes("data-soc-zapni") || !bH.includes("data-rodic-novy")) chyby.push("priatelia: bez rodica chyba ponuka ucta rodica");
    So.zapnute = true; }
  st.view = "ja"; render();
  Object.assign(st, zal); window.Cloud = undefined; }
/* V30_TEST */
{ Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, view: "ja" }); render();
  if (!main.innerHTML.includes("data-sprievodca")) chyby.push("sprievodca v profile");
  Sprievodca.start(); if (!Sprievodca.el || Sprievodca.i !== 0) chyby.push("sprievodca nezacal");
  for (let i = 0; i < 40 && Sprievodca.el; i++) {
    const k = SPR_KROKY[Sprievodca.i];
    if (k.v && st.view !== k.v) chyby.push("sprievodca krok " + Sprievodca.i + " na " + st.view);
    if (k.id === "koniec" && (SPR_KROKY.filter(x => x.cil).length > 12 || !SPR_KROKY.some(x => x.rob && x.hotovo))) chyby.push("sprievodca 5.7: najviac 12 krokov a skutocne vyskusanie");
    if (k.tap) Sprievodca.tukni(); else Sprievodca.dalej();
  }
  if (Sprievodca.el) chyby.push("sprievodca neskoncil");
  for (const k of SPR_KROKY.filter(k => k.v && k.v !== "priatelia" && k.cil[0] === ".")) { st.view = k.v; if (!views[k.v]().includes(k.cil.slice(1))) chyby.push("sprievodca ciel " + k.cil); }
  if (!NOVINKY.some(n => n.v === VERZIA_APPKY)) chyby.push("novinky " + VERZIA_APPKY);
  st.view = "domov"; render(); }
/* V31_TEST */
{ for (const zar of Object.keys(PLOCHA)) { if (!PLOCHA[zar].length) chyby.push("plocha " + zar);
    for (const k of PLOCHA[zar]) if (!String(k.obr()).startsWith("<svg") || !k.n || !k.p) chyby.push("plocha krok " + zar); Plocha.navod(zar); }
  if (Plocha.zariadenie() !== "pocitac") chyby.push("plocha zariadenie " + Plocha.zariadenie());
  Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, view: "ja" }); render();
  if (main.innerHTML.includes("plocha-karta")) chyby.push("plocha karta na pocitaci bez instalacie");
  Plocha.udalost = { prompt() {}, userChoice: Promise.resolve({ outcome: "dismissed" }) }; render();
  if (!main.innerHTML.includes("data-plocha") || !main.innerHTML.includes("plocha-karta")) chyby.push("plocha karta");
  Plocha.navod(); if (Plocha.udalost) chyby.push("plocha instalacia");
  st.view = "ja"; render(); if (!main.innerHTML.includes("data-plocha")) chyby.push("plocha v profile");
  st.faza = "prihlasenie"; render(); st.faza = "appka"; st.view = "domov"; render(); Uvod.skontroluj(); Uvod.skry();
  if (!NOVINKY.some(n => n.v === VERZIA_APPKY)) chyby.push("novinky " + VERZIA_APPKY); }
/* REZIM */
  { const L = Rezim.MOZNE; if (L.join() !== "svetly,mesacny,auto") chyby.push("rezim moznosti");
    localStorage.removeItem("svet3:rezim"); if (Rezim.vyber() !== "svetly") chyby.push("rezim predvolene svetly");
    if (Rezim.zvol("mesacny") !== "mesacny" || Rezim.vyber() !== "mesacny" || !Rezim.tmavy()) chyby.push("rezim mesacny sa neulozil");
    if (localStorage.getItem("svet3:rezim") !== '"mesacny"') chyby.push("rezim ulozenie");
    Rezim.zvol("auto"); if (Rezim.vyber() !== "auto" || Rezim.tmavy()) chyby.push("rezim auto bez tmavého systému");
    localStorage.setItem("svet3:rezim", '"cierny"'); if (Rezim.vyber() !== "svetly" || Rezim.tmavy()) chyby.push("neplatny rezim ma byt svetly");
    localStorage.setItem("svet3:rezim", "{zle"); if (Rezim.vyber() !== "svetly") chyby.push("pokazeny rezim ma byt svetly");
    if (Rezim.zvol("hocico") !== "svetly") chyby.push("zvol neplatnej hodnoty");
    st.view = "ja"; render(); if (!main.innerHTML.includes("data-rezim")) chyby.push("karta rezimu v profile");
    Rezim.zvol("svetly"); }
/* V31B_TEST */
{ Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, vek: "starsi" });
  odomkni();
  startTema("hory"); const f = st.flow; f.kroky.forEach((k, i) => { if (k.t === "q") f.odp[i] = { v: 1, ok: false, p: "x" }; });
  if (!vsetkoZle(f) || Oslava.treba(f)) chyby.push("tema vsetko zle");
  f.zle = true; f.i = f.kroky.length - 1; renderFlow(); if (!main.innerHTML.includes("data-znova")) chyby.push("tlacidlo skus znova");
  startKviz("vyzva"); const v = st.flow; if (!v || v.zivoty !== 3) chyby.push("vyzva zivoty");
  for (let i = 0; i < 3; i++) { v.i = i; odpovedz(v, 1); renderFlow(false); }
  if (!v.prehra || v.zivoty !== 0 || !main.innerHTML.includes("zivoty")) chyby.push("vyzva tri zle");
  v.i = v.kroky.length - 1; renderFlow(); if (!main.innerHTML.includes("Došli životy")) chyby.push("vyzva prehra");
  st.flow = null; kvizZamkni("vyzva"); startKviz("vyzva"); if (st.flow) chyby.push("vyzva zamok");
  st.view = "objavuj"; render(); if (!main.innerHTML.includes("Znova o")) chyby.push("vyzva cas na objavuj");
  odomkni();
  const dniPred = JSON.stringify(st.dni); startKviz(""); dokonci(st.flow); if (JSON.stringify(st.dni) !== dniPred) chyby.push("kviz bez spravnej pridal den");
  st.flow = null; st.body = 500; Hra.start("sova"); if (!st.hra) chyby.push("sova start"); Hra.sovaKresli(st.hra); Hra.zrus(); render(); }
/* V32_TEST */
{ Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, vek: "starsi" }); odomkni();
  startKviz(""); const rk = st.flow; if (!rk || rk.zivoty !== 2) chyby.push("rychly 2 zivoty");
  for (let i = 0; i < 2; i++) { rk.i = i; odpovedz(rk, 1); } if (!rk.prehra) chyby.push("rychly prehra po 2");
  rk.i = rk.kroky.length - 1; renderFlow(); if (!main.innerHTML.includes("5 min")) chyby.push("rychly prehra text");
  st.flow = null; startKviz("tazky"); const tz = st.flow; if (!tz || tz.zivoty !== 3) chyby.push("tazky 3 zivoty");
  tz.kroky.forEach((k, i) => { if (k.t === "q") tz.odp[i] = { v: 0, ok: true, p: "x" }; }); dokonci(tz);
  if (kvizMinuty("tazky") !== 15) chyby.push("tazky prestavka " + kvizMinuty("tazky"));
  tz.i = tz.kroky.length - 1; renderFlow(); if (!main.innerHTML.includes("Ďalší ťažký kvíz môžeš hrať o 15 min")) chyby.push("tazky koniec text");
  st.flow = null; startKviz("tazky"); if (st.flow) chyby.push("tazky zamok");
  kvizZamkni("vyzva"); kvizZamkni("rychly"); if (kvizMinuty("vyzva") !== 30 || kvizMinuty("rychly") !== 5) chyby.push("prestavky 30 a 5");
  st.view = "objavuj"; render(); if ((main.innerHTML.match(/Znova o/g) || []).length !== 3) chyby.push("objavuj tri prestavky");
  odomkni(); const ina = TV().find(x => x.id !== temaDna().id && !st.done.includes(x.id)); startTema(ina.id); const fi = st.flow;
  fi.kroky.forEach((k, i) => { if (k.t === "q") fi.odp[i] = { v: 0, ok: true, p: "x" }; }); dokonci(fi); if (fi.zisk !== 10) chyby.push("ina tema body " + fi.zisk);
  const dna = temaDna(); st.done = st.done.filter(x => x !== dna.id); startTema(dna.id); const fd = st.flow;
  fd.kroky.forEach((k, i) => { if (k.t === "q") fd.odp[i] = { v: 0, ok: true, p: "x" }; }); dokonci(fd); if (fd.zisk <= 10) chyby.push("tema dna body " + fd.zisk);
  st.flow = null; render(); }
/* V33_TEST */
{ const zaklad = { vlasy: "kratke", farbaVlasov: "#2B2240", koza: "#FFE0C7", oci: "bodky", usta: "usmev", okuliare: "ziadne", tricko: "#FF5A5F", vzor: "ziadny", doplnok: "ziadny", zvieratko: "ziadne", kuzlo: "ziadne", pozadie: "#D6E6FF" };
  for (const k of ["vlasy", "oci", "usta", "okuliare", "vzor", "doplnok", "zvieratko", "kuzlo"]) { if (new Set(AV[k].map(v => postavicka({ ...zaklad, [k]: v }))).size !== AV[k].length) chyby.push("kreslenie " + k); }
  for (const kl of ["doplnok:oslava", "doplnok:kuchar", "doplnok:roh", "okuliare:karneval", "vzor:sova", "vzor:planeta", "zvieratko:panda", "kuzlo:srdcia"]) if (!ODOMKNI[kl] || !NAZVY_ODMIEN[kl]) chyby.push("nova vec " + kl);
  Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, body: 500 }); Hra.start("sova"); const hs = st.hra; Hra.sovaStart();
  hs.prekazky.push({ x: 120, stred: 220, f: 0, f2: 3, presla: false }); hs.hviezdy.push({ x: 150, y: 200 });
  for (let i = 0; i < 120; i++) { sovaKrok(hs, .016); Hra.sovaKresli(hs); } if (!(hs.posun > 0)) chyby.push("sova sa nehybe");
  Hra.zrus(); render(); }
/* V34_TEST */
{ Object.assign(st, { faza: "tvorba", upravuje: noveUpravovanie(true), flow: null, hra: null, auto: null }); render();
  Sprievodca.start(SPR_UCET, { brana: true }); if (!Sprievodca.el || Sprievodca.kroky !== SPR_UCET) chyby.push("sprievodca ucet nezacal");
  for (let i = 0; i < 30 && Sprievodca.el; i++) Sprievodca.dalej(); if (Sprievodca.el) chyby.push("sprievodca ucet neskoncil");
  Object.assign(st, { faza: "appka", dietaId: "d1", view: "domov" }); render();
  Sprievodca.start(SPR_RODIC); if (Sprievodca.kroky !== SPR_RODIC) chyby.push("sprievodca rodic nezacal");
  for (let i = 0; i < 60 && Sprievodca.el; i++) { const k = SPR_RODIC[Sprievodca.i];
    if (k.v && st.view !== k.v) chyby.push("sprievodca rodic krok " + Sprievodca.i + " na " + st.view);
    if (k.id === "koniec" && st.view !== "ja") chyby.push("sprievodca rodic konci mimo profilu");
    Sprievodca.ciel(); if (k.tap) Sprievodca.tukni(); else Sprievodca.dalej(); }
  if (Sprievodca.el) chyby.push("sprievodca rodic neskoncil");
  for (const k of SPR_RODIC.filter(k => k.v && k.v !== "priatelia" && typeof k.cil === "string" && k.cil[0] === "." && !k.ak)) { st.view = k.v; if (!views[k.v]().includes(k.cil.slice(1))) chyby.push("sprievodca rodic ciel " + k.cil); }
  for (const k of SPR_UCET.filter(k => typeof k.cil === "string")) { const x = k.cil.replace(".tvorba ", "").replace("#", "").replace(".", "").replace("[", "").replace("]", ""); if (!brany.tvorba().includes(x)) chyby.push("sprievodca ucet ciel " + k.cil); }
  Sprievodca.start(SPR_NOVE); if (Sprievodca.kroky !== SPR_NOVE) chyby.push("sprievodca nove nezacal");
  for (let i = 0; i < 20 && Sprievodca.el; i++) { const k = SPR_NOVE[Sprievodca.i]; if (k.v && st.view !== k.v) chyby.push("sprievodca nove krok " + Sprievodca.i + " na " + st.view); Sprievodca.dalej(); }
  if (Sprievodca.el) chyby.push("sprievodca nove neskoncil");
  for (const k of SPR_NOVE.filter(k => k.v && k.cil[0] === ".")) { st.view = k.v; if (!views[k.v]().includes(k.cil.slice(1))) chyby.push("sprievodca nove ciel " + k.cil); }
  Sprievodca.start(); if (Sprievodca.kroky !== SPR_KROKY) chyby.push("sprievodca pre dieta"); Sprievodca.zavri(true);
  st.view = "domov"; render(); }
/* V35_TEST */
{ const ocak = [[0, 0], [1, 1], [2, 1], [3, 2], [6, 2], [7, 3], [13, 3], [14, 4], [29, 4], [30, 5], [60, 5]];
  for (const [n, i] of ocak) if (stromStupen(n) !== i) chyby.push("stupen stromu " + n + " -> " + stromStupen(n));
  for (let i = 0; i < STROM_STUPNE.length; i++) { const sv = stromSvg({ stupen: i, plody: STROM_STUPNE[i].plody, kos: 2, novy: 'kos', z: .8, sova: true }); if (!sv.startsWith("<svg") || (i && !sv.includes("os-koruna"))) chyby.push("strom svg " + i); }
  if (PLODY.length < Math.max(...STROM_STUPNE.map(x => x.plody))) chyby.push("malo miest na plody");
  Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, view: "domov" }); render();
  if (main.innerHTML.includes("tyzden-karta")) chyby.push("karta Tento tyzden ma byt schovana");
  /* 5.1: stromček v hlavičke (kvapka podľa dnešného učenia) a okno Môj strom (týždeň v kvapkách, rast, okruh, Minulé dni) */
  { const dp = st.dni, dnes = key(new Date()), vc = new Date(); vc.setDate(vc.getDate() - 1);
    st.dni = [key(vc)]; if (TyzStrom.jeHotovo()) chyby.push("strom: nema byt poliaty");
    const ok0 = Strom.html(); if (!ok0.includes("data-strom-tema") || ok0.includes("ms-hotovo") || !ok0.includes("Polej strom")) chyby.push("okno stromu: nepoliaty");
    st.dni = [key(vc), dnes]; if (!TyzStrom.jeHotovo()) chyby.push("strom: ma byt poliaty (aj inou temou)");
    const ok = Strom.html(); if (!ok.includes("ms-hotovo") || ok.includes("data-strom-tema") || !ok.includes("data-okruh-otvor") || !ok.includes("data-tyz-prehlad") || !ok.includes("data-strom-zavri")) chyby.push("okno stromu: poliaty");
    if ((ok.split('class="ms-tyz"')[1].split('</div>')[0].match(/class="kv /g) || []).length !== 7 || (ok.match(/class="ms-rast-st"/g) || []).length !== 1 || !ok.includes('class="sr ') || (ok.match(/<svg class="os-strom/g) || []).length !== 1) chyby.push("okno stromu: 7 kvapiek, rast bez druhej rady stromov, seria");
    if (ok.includes("so-cesta") ||/[\u{1F300}-\u{1FAFF}]/u.test(ok)) chyby.push("okno stromu: cisla stupnov alebo emoji");
    // kvapky: dnes a vcera poliate, buduce dni nie su tlacidla, dni pred prvym dnom ucenia tiez nie
    const tl = (ok.match(/data-tyz-den="[0-9-]+"/g) || []).map(x => x.slice(14, 24));
    if (tl.some(d => d > dnes) || !tl.includes(dnes) || tl.some(d => d < key(vc))) chyby.push("okno stromu: tlacidla dni " + tl);
    st.dni = []; const nv = Strom.html(); if (!nv.includes("Prvá téma ho zasadí") || (nv.match(/data-tyz-den=/g) || []).length !== 1) chyby.push("okno stromu: novy profil");
    st.dni = dp; TyzStrom.maluj(); }
  const dniPred = st.dni; for (const n of [0, 1, 5, 20, 40]) { st.dni = Array.from({ length: n }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - i); return key(x); }); Strom.ukaz(); Oslava.ukaz(() => {}); }
  /* 5.0: okno stromu, strom v krajine Domova, pečiatky, Pas objaviteľa, stredná oslava (falošný DOM: zachytíme vytvorené prvky) */
  { const zaz = [], ce = document.createElement, qs = document.querySelector; document.createElement = () => { const e = ce(); zaz.push(e); return e; }; document.querySelector = () => null;
    st.dni = Array.from({ length: 5 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - i); return key(x); }); Strom.ukaz();
    const o = zaz.find(e => /strom-okno/.test(e.className || ''));
    if (!o || !o.innerHTML.includes('Ešte <b>2 kvapky</b> a vyrastie veľký strom') || !o.innerHTML.includes('ms-rast') || !o.innerHTML.includes('data-okruh-otvor') || !o.innerHTML.includes('ms-tyz')) chyby.push('okno stromu 5.1');
    const z = st.odznaky, v = st.vybrate; st.odznaky = ['prva', 'temy3']; st.vybrate = ['prva'];
    oslavaOdznaku([ODZNAKY[0], ODZNAKY[1]]); const sr = zaz.find(e => e.className === 'os-stredna'); if (!sr || !sr.innerHTML.includes('osr-pec') || !sr.innerHTML.includes('Prvý krok')) chyby.push('stredna oslava');
    document.createElement = ce; document.querySelector = qs;
    const h = zbierkaOdznakov(); if (!h.includes('pas-str') || !h.includes('data-vyber="temy3"') || !h.includes('pas-pol nie') || !pasKarta().includes('data-go="odznaky"') || !kartaOdznakov().includes('odznaky-karta')) chyby.push('pas objavitela');
    st.odznaky = z; st.vybrate = v; }
  st.view = 'domov'; render(); if (!main.innerHTML.includes('class="kr-strom') || main.innerHTML.includes('dz-strom-sc')) chyby.push('5.7: strom nad listkom Domova, bez stromu za listkom');
  // 5.7: séria dní po sebe: správne tvary a kamienok na každý deň (do 7), zajtrajší kamienok len pod 7
  for (const [n, t2] of [[1, '<b>1</b> deň po sebe'], [2, '<b>2</b> dni po sebe'], [4, '<b>4</b> dni po sebe'], [5, '<b>5</b> dní po sebe'], [6, '<b>6</b> dní po sebe'], [12, '<b>12</b> dní po sebe']]) {
    const h2 = seriaCesta(n); if (!h2.includes(t2) || (h2.match(/<li class="sr-k/g) || []).length !== Math.min(n, 7) + (n < 7 ? 1 : 0) || /undefined|NaN/.test(h2) || h2.includes('🔥')) chyby.push('seria ' + n); }
  if (!Object.keys(AKTUALIZACIE).length || Object.values(AKTUALIZACIE).flatMap(a => a.veci).some(x => !AKT_KRESBY[x.k] || !AKT_KRESBY[x.k]().includes('<svg') || /undefined|NaN/.test(AKT_KRESBY[x.k]()))) chyby.push('aktualizacia: kresby');
  if (!seriaCesta(0).includes('Séria sa začína') || !srVeta(6).includes('chýba už len 1 deň') || !srVeta(2).includes('chýba 5 dní') || !srVeta(4).includes('chýbajú 3 dni')) chyby.push('seria: vety');
  for (const o of ODZNAKY) for (const s2 of ['nie', 'ma', 'cerstva']) { const p = peciatka(o, s2); if (!p.startsWith('<svg') || /undefined|NaN/.test(p)) chyby.push('peciatka ' + o.id + ' ' + s2); }
  st.dni = dniPred; render(); }
/* AUTO_TEST */
Object.assign(st, { dietaId: "d1", vek: "starsi", body: 0, done: [], fav: [], dni: [], odznaky: [], avatar: nahodnyAvatar(0), flow: null, faza: "appka", view: "domov" });
{ const plan = autoPlan(byId("hory")); const qn = byId("hory").z.length;
  if (plan.segs.filter(x => x.e === "otaznik").length !== qn) chyby.push("auto kviz segmenty");
  if (!plan.segs.some(x => x.label === "Do hĺbky")) chyby.push("auto starsie");
  if (plan.kroky.filter(k => k.typ === "pauza").length !== qn + byId("hory").o.length) chyby.push("auto pauzy"); }
Auto.start("hory");
if (st.auto.stav !== "rucne") chyby.push("auto bez hlasu ma byt rucne");
for (let i = 0; i < 40 && st.auto && st.auto.stav !== "koniec"; i++) Auto.ovladaj("dalej");
if (!st.done.includes("hory")) chyby.push("auto neoznacilo temu");
if (st.body !== (temaDna().id === "hory" ? byId("hory").z.length * 10 + 10 : 10)) chyby.push("auto body " + st.body);
Auto.ovladaj("stop"); if (st.auto) chyby.push("auto stop");
// RODIČ (3.5): detský pohľad sa mení podľa toho, či existuje profil rodiča
{ window.Cloud = window.Cloud || {}; const C = window.Cloud, staraD = C.deti, staraR = C.rodic, staraU = st.upravuje, staraV = st.view;
  C.deti = C.deti || []; C.rodic = { nacitane: true, profil: null, prepotvrdene: 0 }; st.view = "ja";
  let h = views.ja();
  if (!h.includes("Vytvoriť účet rodiča") || !h.includes("data-rodic-novy")) chyby.push("rodic: bez rodica chyba karta Vytvoriť účet rodiča");
  if (!h.includes(prehladRodica().slice(0, 60))) chyby.push("rodic: bez rodica chyba prehlad");
  C.rodic.profil = { meno: "Mama", ikona: "r1", pin: "x", nastavenia: {} };
  h = views.ja();
  if (h.includes("Vytvoriť účet rodiča")) chyby.push("rodic: s rodicom stale ponuka vytvorenia");
  if (!h.includes("data-deti") || !h.includes('data-ucet="odhlas"')) chyby.push("rodic: v karte Rodina chyba Zmenit dieta alebo Odhlasit sa (chrani ho PIN)");
  if (h.includes("Pre rodiča</h2>")) chyby.push("rodic: prehlad ostal v detskom pohlade");
  Rodic.zamkni(); st.upravuje = { id: "x", meno: "A", vek: "mladsi", avatar: nahodnyAvatar(0), body: 0, kat: "vlasy", novy: false, potvrd: false };
  if (brany.tvorba().includes("data-zmazat")) chyby.push("rodic: zamknuty rodic, ale je Odstranit profil");
  Rodic.odomkni(); if (!brany.tvorba().includes("data-zmazat")) chyby.push("rodic: odomknuty rodic nevidi Odstranit profil");
  Rodic.zamkni(); C.rodic.profil = null;
  if (!brany.tvorba().includes("data-zmazat")) chyby.push("rodic: bez rodica chyba Odstranit profil");
  if (!SPR_RODIC.some(k => k.id === "rodicucet" && k.ak() === true)) chyby.push("rodic: sprievodca nema ponuku uctu rodica");
  if (typeof RodicVyzva.ukaz !== "function") chyby.push("rodic: chyba okno vyzvy"); { const f = st.flow; st.flow = {}; if (RodicVyzva.volno()) chyby.push("rodic: vyzva by sa ukazala pocas hry"); st.flow = f; }
  C.deti = staraD; C.rodic = staraR; st.upravuje = staraU; st.view = staraV; }
/* UCET RODICA 5.1: povinny, PIN pri prepnuti dietata, prenos stareho pokroku */
{ const ch = x => chyby.push("rodic51: " + x), zal = { C: window.Cloud, id: st.dietaId, faza: st.faza, toast: window.toast };
  // starý lokálny pokrok (z čias bez účtu) prejde do prvého dieťaťa celý, aj odznaky a ich vyzdvihnutie; len raz
  const S0 = { ...STARY }; Object.assign(STARY, { body: 120, done: ["t1", "t2"], fav: ["t1"], dni: ["2026-01-02", "2026-01-03"], odznaky: ["prva"], kedy: { t1: "2026-01-02" }, chyby: ["t2"], vybrate: ["prva"] });
  S.set("stary-hotovo", false); st.dietaId = null;
  { const p = pokrokDieta(zakladPokroku({ prve: true }, "nove1", undefined));
    if (p.body !== 120 || p.done.join() !== "t1,t2" || p.fav.join() !== "t1" || p.dni.length !== 2 || p.odznaky.join() !== "prva" || p.kedy.t1 !== "2026-01-02" || p.chyby.join() !== "t2" || p.vybrate.join() !== "prva") ch("starý pokrok sa preniesol neúplne " + JSON.stringify(p));
    p.done.push("x"); if (STARY.done.length !== 2) ch("prenos nekopíruje polia"); }
  if (pokrokDieta(zakladPokroku({ prve: false }, "nove2", undefined)).body !== 0) ch("starý pokrok dostalo aj ďalšie dieťa");
  S.set("stary-hotovo", true); if (pokrokDieta(zakladPokroku({ prve: true }, "nove3", undefined)).body !== 0) ch("starý pokrok sa preniesol druhýkrát");
  Object.assign(STARY, S0);
  { const stare = { body: 7, done: ["a"], odznaky: ["o"] }; if (pokrokDieta(zakladPokroku({}, "d9", stare)).odznaky.join() !== "o") ch("úprava dieťaťa stratila odznaky"); }
  // výber dieťaťa
  const vybrate = []; let toasty = 0; window.toast = () => toasty++;
  window.Cloud = { deti: [{ id: "d1", meno: "A", vek: "mladsi", avatar: nahodnyAvatar(), body: 0 }, { id: "d2", meno: "B", vek: "starsi", avatar: nahodnyAvatar(), body: 0 }], pouzivatel: { email: "a@b.sk" }, rodic: { nacitane: false, profil: null }, vyber(id) { vybrate.push(id); } };
  Rodic.zamkni(); Rodic.volny = false; Rodic.cakaDieta = null; st.dietaId = "d1";
  if (Rodic.kontrolaVyberu("d2")) ch("bez internetu (profil nenačítaný) sa výber blokuje");
  window.Cloud.rodic.nacitane = true;
  if (!Rodic.kontrolaVyberu("d2") || st.faza !== "rodicTvorba" || Rodic.cakaDieta !== "d2") ch("bez účtu rodiča výber nejde na tvorbu účtu");
  window.Cloud.rodic.profil = { pin: 1 }; Rodic.chod("vyber");
  if (Rodic.kontrolaVyberu("d1")) ch("to isté dieťa pýta PIN");
  if (!Rodic.kontrolaVyberu("d2") || st.faza !== "rodicPin" || typeof Rodic.po !== "function") ch("prepnutie na súrodenca nepýta PIN");
  Rodic.po(); if (vybrate.join() !== "d2") ch("po PIN-e sa dieťa nevybralo");
  Rodic.chod("vyber"); st.dietaId = null; if (Rodic.kontrolaVyberu("d2")) ch("prvý výber po prihlásení pýta PIN");
  st.dietaId = "d1"; Rodic.volny = true; if (Rodic.kontrolaVyberu("d2") || Rodic.volny) ch("výber z odomknutého panelu pýta PIN alebo ostal voľný");
  if (!Rodic.kontrolaVyberu("d2")) ch("voľné vybratie platí viackrát"); Rodic.chod("vyber");
  Rodic.odomkni(); if (Rodic.kontrolaVyberu("d2")) ch("odomknutý rodič musí znova zadať PIN"); Rodic.zamkni();
  window.Cloud.deti = window.Cloud.deti.slice(0, 1); if (Rodic.kontrolaVyberu("d1")) ch("jedno dieťa pýta PIN");
  // okno výzvy: bez Neskôr
  if (!RodicVyzva.ukaz.toString().includes("Zavolaj rodiča") || /neskor|Neskôr/.test(RodicVyzva.ukaz.toString())) ch("okno účtu rodiča sa dá odložiť");
  window.toast = zal.toast; window.Cloud = zal.C; Rodic.cakaDieta = null; Rodic.volny = false; Rodic.zamkni(); Object.assign(st, { dietaId: zal.id, faza: zal.faza }); }
/* BEZPECNOST 3.8 */
{ const zly = postavicka({ vlasy: "kratke", farbaVlasov: '"/><img src=x onerror=alert(1)>', koza: 'red', tricko: '#12', pozadie: '"><b>' }, true);
  if (/onerror|<img|<b>/.test(zly)) chyby.push("xss: postavicka pusti nebezpecnu farbu");
  if (!postavicka({ vlasy: "kratke", farbaVlasov: "#F2C14E" }).includes("#F2C14E")) chyby.push("xss: platna farba sa stratila");
  for (const t of ["si kokot", "s.p.r.o.s.t.e debiil", "kuuurva", "j3b"]) if (socKontrola(t) !== "slova") chyby.push("filter nezachytil: " + t);
  for (const t of ["zavolaj 0911 222 333", "mail@a.sk", "www.x.sk"]) if (socKontrola(t) !== "udaje") chyby.push("filter nezachytil udaj: " + t);
  for (const t of ["Ahoj, ako sa mas?", "hovädzie mäso", "ahoj naživo", "To je sranda"]) if (socKontrola(t)) chyby.push("filter blokuje bezny text: " + t); }
/* DOMOV 4.0: Téma dňa, týždeň, okruh, Objavuj */
{ Object.assign(st, { faza: "appka", dietaId: "d1", flow: null, hra: null, auto: null, vek: "starsi", view: "domov" }); render();
  const h = main.innerHTML;
  if (h.includes("Misia dňa") || !h.includes("Téma dňa")) throw new Error("domov: nazov Tema dna");
  // 5.0: týždeň je na Domove znova ako cestička zo siedmich dní s okruhom; krajina, lístok a Múdra; ciele, na ktoré ukazuje sprievodca
  if (h.includes("data-tyz-den=") || h.includes("strom-pas") || h.includes("dom-tyz") || !h.includes("data-strom") || !h.includes('data-go="objavuj"')) throw new Error("domov 5.7: tyzden v okne stromu, strom len v hlavicke, objavuj");
  if (!h.includes('class="dom-krajina') || !h.includes("dom-listok hero") || !h.includes("ang-karta") || !h.includes("objavuj-karta") || !h.includes("data-sova") || !h.includes('data-go="anglictina"')) throw new Error("domov 5.0: krajina, listok, nalepky, mudra, odkazy");
  if (h.includes("dz-bydlo") || !h.includes("dom-mud dz-miesto") || !h.includes("dom-hlavne") || h.includes("dz-strom-sc") || !h.includes("data-tema-kviz=") || h.includes("data-auto-start=")) throw new Error("domov 5.2: 5.11 bez domceka, hlavne tlacidlo, miesto Mudrej, strom za listkom, kviz, auto je v Ja");
  { const v0 = st.view; st.view = "ja"; render(); const j = main.innerHTML; if (!j.includes("data-auto-start=") || !j.includes('data-go="odznaky"')) throw new Error("ja 5.2: rezim do auta a odznaky"); st.view = v0; render(); }
  ['sopka', 'hora', 'hrad', 'hvezdaren', 'dom'].forEach(c => { if (!Domov.cielSvg(c).includes('<')) throw new Error("krajina: ciel " + c); });
  TyzStrom.maluj();
  if (h.includes("data-kviz") || h.includes("data-skupina")) throw new Error("domov: kvizy a oblasti maju byt v Objavuj");
  st.view = "objavuj"; render(); const o = main.innerHTML;
  if (!o.includes("data-kviz") || !o.includes("data-nahodna") || (o.match(/data-skupina=/g) || []).length !== SKUPINY.length) throw new Error("objavuj: chyba kvizy alebo oblasti");
  st.view = "domov"; render(); Okruh.ukaz(); if (!document.querySelector(".okruh-okno") || !document.querySelector("[data-okruh-id]")) throw new Error("okruh okno");
  { const dn = st.dni; st.dni = st.dni.filter(x => x !== key(new Date())); Tyzden.nastav("priroda"); if (TY().vybrany() !== "priroda") throw new Error("okruh nastav"); Tyzden.nastav("zmiesany"); st.dni = dn; } st.view = "domov"; render(); }
/* DEDINKA 5.1: mešec, kúpa, predaj, miesta, migrácia, hviezdy za hry, cesta a truhličky */
{ const stare = { Cloud: window.Cloud, id: st.dietaId, body: st.body, dni: st.dni, flow: st.flow, auto: st.auto, ang: st.ang, misia: st.misia, hra: st.hra };
  window.Cloud = undefined; Object.assign(st, { dietaId: "dtest1", body: 0, dni: [], flow: null, auto: null, ang: null, misia: null }); Dedinka.id = null; Dedinka.d = null;
  const ch = t => chyby.push("dedinka: " + t);
  if (DED_VECI.length !== 77) ch("77 veci, je " + DED_VECI.length);
  if (new Set(DED_VECI.map(v => v.id)).size !== 77) ch("id veci nie su jedinecne");
  if (DED_VECI.filter(v => !v.nekupne && v.id !== "schranka").reduce((a, v) => a + v.cena, 0) !== 8242) ch("katalog nema 8242 hviezd");
  let d = Dedinka.ziskaj();
  if (!d || d.dar !== 100 || d.start !== 0 || d.zem !== 2 || !d.miesta.r2c2 || d.miesta.r2c2[0] !== "chalupka" || d.miesta.r2c3[0] !== "schranka" || d.truhly.cakaju.join() !== "vitaj") ch("startova dedinka " + JSON.stringify(d));
  if (!localStorage.d["svet3:dedinka-dtest1"]) ch("lokalna kopia sa neulozila");
  if (Dedinka.mesec() !== 100) ch("mesec noveho uctu");
  st.dietaId = "dtest2"; st.body = 1234; const pred = JSON.stringify([st.done, st.dni, st.body]); d = Dedinka.ziskaj();
  if (d.dar !== 223 || d.start !== 1234 || Dedinka.mesec() !== 223) ch("stary ucet dar " + d.dar);
  st.body = 99999; st.dietaId = "dtest3"; d = Dedinka.ziskaj(); if (d.dar !== 300) ch("dar stareho uctu ma strop 300");
  st.dietaId = "dtest2"; st.body = 1234; Dedinka.id = null; Dedinka.d = null;
  if (JSON.stringify([st.done, st.dni, st.body]) !== pred) ch("migracia zmenila stare data");
  const k1 = Dedinka.kup("jablon"); if (!k1.ok || Dedinka.mesec() !== 223 - 45 || Dedinka.batoh().jablon !== 1) ch("kupa jablone");
  if (!Dedinka.kup("jablon").ok) ch("strom sa da kupit viackrat");
  if (!Dedinka.kup("sliepka").ok || Dedinka.kup("sliepka").chyba !== "uz-mam") ch("zvieratko len raz");
  if (Dedinka.kup("zamocek").chyba !== "malo-hviezd") ch("zamocek je drahy");
  if (Dedinka.kup("iglu").chyba !== "nekupne" || Dedinka.kup("hento").chyba !== "nezname") ch("nekupne a nezname");
  const pm = Dedinka.mesec();
  if (Dedinka.predaj("sliepka").vrat !== 30 || Dedinka.mesec() !== pm + 30) ch("predaj vrati polovicu");
  if (Dedinka.predaj("chalupka").chyba !== "darovane") ch("darovanu chalupku nejde predat");
  if (!Dedinka.odober("r2c2").ok || Dedinka.predaj("chalupka").chyba !== "darovane") ch("uschovat darovanu vec");
  if (!Dedinka.poloz("chalupka", "r2c2").ok) ch("spat na miesto");
  if (Dedinka.poloz("jablon", "r3c1").ok) ch("rad 3 je zamknuty");
  if (Dedinka.poloz("jablon", "r2c2").ok) ch("obsadene miesto");
  if (!Dedinka.poloz("jablon", "r1c1", { zrk: 1, farby: "ab" }).ok || Dedinka.d.miesta.r1c1.join() !== "jablon,1,ab") ch("polozenie");
  Dedinka.d.dar += 2000;
  Dedinka.kup("stodola"); if (Dedinka.poloz("stodola", "r1c4").ok) ch("5.16: siroka vec na ceste alebo namesti"); if (!Dedinka.poloz("stodola", "r1c3").ok || Dedinka.poloz("jablon", "r1c4").ok || !Dedinka.obsadene("r1c4") || Dedinka.obsadene("r1c4").kluc !== "r1c3") ch("siroka vec zaberá dva stlpce");
  if (Dedinka.presun("r1c3", "r1c4").ok) ch("5.16: presun sirokej veci na cestu");
  { const z = Dedinka.cisti({ zem: 5, miesta: { r3c4: ["stodola", 0, ""], r3c1: ["sud", 0, ""] }, batoh: { stodola: 1 } }); if (z.miesta.r3c4 || !z.miesta.r3c1 || z.batoh.stodola !== 2) ch("5.16: siroka vec z namestia sa vrati do batohu " + JSON.stringify([z.miesta, z.batoh])); }
  Dedinka.kup("mostik"); if (Dedinka.poloz("mostik", "r2c8").ok) ch("siroka vec nesmie vycnievat z mriezky");
  if (!Dedinka.presun("r1c1", "r1c7").ok || Dedinka.d.miesta.r1c1 || !Dedinka.d.miesta.r1c7) ch("presun");
  if (Dedinka.presun("r1c7", "r1c4").ok) ch("presun na obsadene"); if (!Dedinka.otoc("r1c7") || Dedinka.d.miesta.r1c7[1] !== 0) ch("otocenie");
  if (!Dedinka.kup("postel").ok || Dedinka.poloz("postel", "r1c8").ok) ch("nabytok patri len do izby");
  if (!Dedinka.polozIzba("postel", "s3").ok || Dedinka.d.izba.s3[0] !== "postel") ch("izba"); if (Dedinka.predaj("postel", "s3").vrat !== 35) ch("predaj z izby");
  { const dar0 = Dedinka.d.dar, min0 = Dedinka.d.minute; st.body = 1234 + 1000; Dedinka.d.minute = 0; Dedinka.d.dar = 0; if (Dedinka.mesec() !== 1000) ch("mesec = body - start + dar - minute"); Dedinka.d.minute = 5000; if (Dedinka.mesec() !== 0) ch("mesec nie je zaporny"); Dedinka.d.minute = min0; Dedinka.d.dar = dar0; st.body = 1234; }
  { const z = Dedinka.cisti({ start: -5, dar: 1e9, minute: "x", zem: 99, miesta: { r9c9: ["sud", 0, ""], r1c1: ["sud", 1, "AB!?zz"], r1c2: ["nie-je", 0, ""] }, batoh: { sud: 1e9, nieje: 3 }, truhly: { cakaju: ["drevo", "zle"], temy: -4 }, cesta: { vzate: [0, 5, 31, "7"] } });
    if (z.start !== 0 || z.dar !== 100000 || z.minute !== 0 || z.zem !== 5 || Object.keys(z.miesta).join() !== "r1c1" || z.miesta.r1c1[2] !== "zz" || z.batoh.sud !== 99 || z.batoh.nieje || z.truhly.cakaju.join() !== "drevo" || z.truhly.temy !== 0 || z.cesta.vzate.join() !== "5,7") ch("cistenie dokumentu " + JSON.stringify(z));
    if (Dedinka.cisti(null).v !== 1 || Dedinka.cisti("zle").zem !== 2) ch("cistenie prazdneho"); }
  st.dni = []; Dedinka.obnov(); if (Dedinka.rady() !== 2) ch("zem na zaciatku");
  st.dni = Array.from({ length: 7 }, (_, i) => "2026-01-0" + (i + 1)); Dedinka.obnov(); if (Dedinka.rady() !== 4 || Dedinka.d.truhly.cakaju.filter(x => x === "zlato").length !== 1) ch("zem a zlata truhlicka pri stupni 3 " + Dedinka.rady() + Dedinka.d.truhly.cakaju);
  st.dni = []; Dedinka.obnov(); if (Dedinka.rady() !== 4) ch("zem neubuda (vadnutie)"); if (!Dedinka.poloz("jablon", "r3c1").ok) ch("rad 3 po odomknuti");
  const hv = Dedinka.hviezdyZaHru.bind(Dedinka); if (hv("sova", 0) !== 0 || hv("sova", 1) < 1 || hv("sova", 99) !== 5 || hv("hadaj", 8, { z: 8 }) !== 5 || hv("hadaj", 1, { z: 8 }) !== 2 || hv("pexeso", 6, { mene: true, zaklad: 6 }) !== 5 || hv("pexeso", 30, { mene: true, zaklad: 6 }) < 1) ch("hviezdy za vysledok " + [hv("hadaj", 1, { z: 8 }), hv("pexeso", 6, { mene: true, zaklad: 6 })]);
  // opravy Dedinky (26. 11.): gramatika hviezd, truhlička bez zdvojeného kódu, hviezdy za hru pred načítaním dedinky, mierka scény nie je za komentárom
  if (hviezdyNaMinanie() !== Dedinka.mesec() || hviezdyNaMinanie() === st.body) ch("hlavicka ukazuje hviezdy na minanie " + [hviezdyNaMinanie(), Dedinka.mesec(), st.body]);
  { const v0 = st.view, f0 = st.faza, pz = document.getElementById("pozdrav"); st.faza = "appka"; st.view = "domov"; paintHead(); const naD = pz.hidden; st.view = "ja"; paintHead(); const inde = pz.hidden; st.view = v0; st.faza = f0; paintHead(); if (naD || !inde) ch("meno v hlavicke len na Domove " + [naD, inde]); }
  if (hviezdText(1) !== "1 hviezda" || hviezdText(3) !== "3 hviezdy" || hviezdText(5) !== "5 hviezd" || !/chýbajú 2 hviezdy/.test(chybaHviezd(2)) || !/chýba 1 hviezda/.test(chybaHviezd(1))) ch("hviezdy v texte");
  if (!/iskry/.test(String(DedCesta.otvor)) || !/data-tr-vec/.test(String(DedCesta.otvor))) ch("truhlicka: plati novsi vizual aj s vyberom");
  if (!String(DedScena.rozmer).split(String.fromCharCode(10)).some(l => l.trim().startsWith("if (k * W < sc.clientWidth)"))) ch("mierka sirokeho displeja je za komentarom");
  { const d0 = Dedinka.d, i0 = Dedinka.id, b0 = st.body, c0 = window.Cloud; window.Cloud = { pouzivatel: { uid: "x" }, naplanuj() {}, naplanujDedinku() {} }; Dedinka.d = null; Dedinka.id = st.dietaId; localStorage.removeItem("svet3:hryHv-bez"); localStorage.removeItem("svet3:" + Dedinka.kluc(st.dietaId));
    const z = Dedinka.hraKoniec("sova", 99); if (z !== 5 || st.body !== b0 + 5) ch("hra bez nacitanej dedinky da hviezdy " + z);
    for (let k = 0; k < 6; k++) Dedinka.hraKoniec("sova", 99); if (st.body !== b0 + 20) ch("denny strop bez dedinky " + (st.body - b0));
    window.Cloud = c0; Dedinka.d = d0; Dedinka.id = i0; st.body = b0; if (d0) Dedinka.uloz(true); }
  { const b0 = st.body, k0 = Dedinka.d.cesta.kroky; let spolu = 0; for (let i = 0; i < 10; i++) spolu += Dedinka.hraKoniec("sova", 99); if (spolu !== 20 || st.body !== b0 + 20) ch("strop 20 hviezd za den " + spolu); if (Dedinka.hraKoniec("sova", 99) !== 0) ch("po strope nic");
    if (Dedinka.d.cesta.kroky !== k0 + 20) ch("kazda hviezda je krok cesty");
    Dedinka.d.hryDen = "2000-01-01"; st.flow = { precvic: true }; if (Dedinka.hraKoniec("sova", 99) !== 0 || st.body !== b0 + 20) ch("Precvic nedava hviezdy"); st.flow = null;
    if (Dedinka.hraKoniec("sova", 99) < 1) ch("novy den, novy strop"); }
  { const c = Dedinka.cestaStav(); if (!c || c.zastavky.length !== 30 || c.zastavky[29].odmena.t !== "zlato" || c.zastavky[4].odmena.t !== "striebro" || c.zastavky[0].odmena.typ !== "vec") ch("cesta ma 30 zastavok");
    Dedinka.d.cesta.kroky = 85; const c2 = Dedinka.cestaStav(); if (c2.dostupne !== 2 || c2.dalsia !== 35) ch("zastavka po 40 krokoch " + JSON.stringify([c2.dostupne, c2.dalsia]));
    const r = Dedinka.cestaVezmi(1); if (!r.ok || Dedinka.cestaVezmi(1).chyba !== "uz-vzate" || Dedinka.cestaVezmi(3).chyba !== "este-nie") ch("vyzdvihnutie zastavky"); }
  { const n = Dedinka.truhlaNabidka("striebro"); if (n.length !== 3 || new Set(n).size !== 3 || JSON.stringify(n) !== JSON.stringify(Dedinka.truhlaNabidka("striebro"))) ch("ponuka 3 veci bez nahody " + n);
    if (Dedinka.truhlaNabidka("vitaj").join() !== "gulaty,kvety,lavicka") ch("uvitacia ponuka");
    if (Dedinka.truhlaOtvor("vitaj", "sud").chyba !== "nie-z-ponuky") ch("vyber mimo ponuky"); if (!Dedinka.truhlaOtvor("vitaj", "gulaty").ok || Dedinka.truhlaOtvor("vitaj", "gulaty").chyba !== "nemam") ch("uvitacia truhlicka raz");
    const dar0 = Dedinka.d.dar; Dedinka.d.truhly.cakaju.push("drevo"); const n2 = Dedinka.truhlaNabidka("drevo"); if (!Dedinka.truhlaOtvor("drevo", n2[0]).ok || Dedinka.d.dar !== dar0 + 10) ch("drevena truhlicka da 10 hviezd");
    for (let i = 0; i < 40; i++) { const t = Dedinka.truhlaNabidka("zlato"); if (t.length !== 3) { ch("ponuka pri vycerpani " + i); break; } Dedinka.d.truhly.cakaju.push("zlato"); Dedinka.truhlaOtvor("zlato", t[0]); } }
  { Dedinka.d.truhly = { temy: 0, cakaju: [], otv: 0, stupen: 9 }; for (let i = 0; i < 3; i++) { Dedinka.d.truhly.den = "x"; Dedinka.temaDna(); } if (Dedinka.d.truhly.cakaju.join() !== "drevo") ch("drevena za 3 temy dna " + Dedinka.d.truhly.cakaju); Dedinka.temaDna(); if (Dedinka.d.truhly.temy !== 3) ch("tema dna len raz za den");
    Dedinka.d.cesta.ul = null; Dedinka.ulohaPostup("temy3", 3); if (!Dedinka.ulohy().find(u => u.id === "temy3").hotovo) ch("uloha tyzdna"); }
  { Dedinka.d.cesta.mes = "2020-01"; Dedinka.d.cesta.kroky = 120; Dedinka.d.cesta.vzate = [1]; Dedinka.obnov(); if (Dedinka.d.cesta.mes !== Dedinka.mesiac() || Dedinka.d.cesta.kroky !== 0 || !Dedinka.cestaStav("2020-01") || Dedinka.cestaStav("2020-01").dostupne !== 2) ch("minuly mesiac");
    if (!Dedinka.cestaVezmi(2, "2020-01").ok) ch("vyzdvihnutie po mesiaci"); }
  { Dedinka.prevezmi("dtest2", { start: 7, dar: 11, minute: 3, hocico: 1 }); if (Dedinka.d.start !== 7 || Dedinka.d.hocico !== undefined || Object.keys(Dedinka.telo()).some(k => !DED_UPRAVENE_POLE.includes(k)) || "upravene" in Dedinka.telo()) ch("prevzatie z cloudu"); }
  Object.keys(localStorage.d).filter(k => k.includes("dedinka-")).forEach(k => localStorage.removeItem(k));
  window.Cloud = stare.Cloud; Object.assign(st, { dietaId: stare.id, body: stare.body, dni: stare.dni, flow: stare.flow, auto: stare.auto, ang: stare.ang, misia: stare.misia, hra: stare.hra }); Dedinka.id = null; Dedinka.d = null; }
/* DEDINKA 5.1: hudba (modul existuje, noty sedia a bez Web Audio nespadne) */
{ const ch = t => chyby.push("dedinka hudba: " + t);
  if (typeof DedHudba === "undefined") ch("modul chyba");
  else {
    try { DedHudba.obnov(); if (DedHudba.ide() !== false) ch("v teste bez prehliadaca nema hrat"); } catch (e) { ch("spadlo bez Web Audio: " + e.message); }
    if (DedHudba.TAKT < 16 || DedHudba.TAKT > 32) ch("pocet taktov " + DedHudba.TAKT);
    for (const [ak, m] of DedHudba.TAKTY) { const z = m.split(" "); let s = 0; for (let k = 0; k < z.length; k += 2) { s += Number(z[k + 1]); if (z[k] !== "-" && !("ABCDEFG".includes(z[k][0]) && "0123456789".includes(z[k][1]))) ch("zla nota " + z[k]); } if (s !== 8) ch("takt nema 8 osmin: " + m); if (!["C", "F", "Am", "G"].includes(ak)) ch("akord " + ak); }
  }
}
/* ZVIEROMIX: pravidlá, mená, riešiteľnosť všetkých úrovní, celá hra v oboch spôsoboch */
{ const ch = t => chyby.push("zvieromix: " + t), b0 = st.body, v0 = st.view, vek0 = st.vek, hra0 = st.hra, dieta0 = st.dietaId, cloud0 = window.Cloud; window.Cloud = null;
  const los = z => () => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }, vsetky = zmMixy([ZM_ZV, ZM_ZV, ZM_ZV]);
  if (ZM_ZV.length < 6 || vsetky.length < 200 || ZM_PREKAZKY.length < 6) ch("malo zvierat alebo prekazok");
  ZM_PREKAZKY.forEach(p => { const v = ZM_VIE[p][1]; if (!ZM_PREK[p] || !v.length || v.length > 5 || v.some(a => !ZM_ZV.includes(a) || !ZM_PRECO[p + ":" + a]) || typeof Zm[p] !== "function") ch("prekazka " + p); });
  if (Object.keys(ZM_PRECO).length !== ZM_PREKAZKY.reduce((n, p) => n + ZM_VIE[p][1].length, 0)) ch("zaujimavosti navyse");
  [0, 1, 2].forEach(c => ZM_ZV.forEach(a => { if (!ZM_PREKAZKY.some(p => ZM_VIE[p][0] === c && ZM_VIE[p][1].includes(a))) ch("cast bez vyuzitia " + c + a); }));
  const mena = vsetky.map(zmMeno), bez = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (new Set(mena).size !== 512 || zmMeno(["zaba", "slon", "slon"]) !== "Žaboslon" || zmMeno(["jezko", "kacka", "kacka"]) !== "Ježkačka" || mena.some(m => m[0] !== m[0].toUpperCase() || /undefined|  /.test(m))) ch("mena");
  const skarede = mena.filter(m => /kokot|kakat|kakan|kakac|hovn|srac|srat|riti|rit\b|pica|pica|kurv|jeb|pind|cecok|prd|debil|idiot|blb|sprost|sexi|sex|zadok|buzer|smrd|hnus/.test(bez(m))); if (skarede.length) ch("skarede mena " + skarede.slice(0, 5));
  vsetky.forEach((m, i) => { const s = zmZviera(m, "n"); if (/NaN|undefined/.test(s) || zmMiestaNoh(m[1], m[2]).length !== ZM_NOHY[m[2]].n) ch("rozbita kresba " + m); if (zmZKodu(zmKod(m)).join() !== m.join()) ch("kod " + m); });
  ZM_PREKAZKY.forEach(p => { if (/NaN|undefined/.test(zmPrekObr(p) + JSON.stringify(zmVeciS(p)))) ch("kresba prekazky " + p); });
  for (const mal of [true, false]) { const vs = ZM_UROVNE[mal ? "m" : "s"], suhrn = {}; let spolu = 0;
    vs.forEach((U, i) => { for (let z = 1; z <= 300; z++) { const L = zmLevel(mal, i + 1, los(z * 7919 + i)); if (L.length !== ZM_KOL) ch("pocet drah");
      if (mal && new Set(L.map(d => d.prek[0])).size < Math.min(4, ZM_KOL)) ch("opakovane prekazky " + (i + 1));
      L.forEach(d => { const rie = zmRiesenia(d), poc = d.pon.map(p => p.length); spolu++;
        if (!rie.length) ch("draha bez riesenia " + mal + (i + 1) + JSON.stringify(d));
        if (new Set(d.prek).size !== d.prek.length || d.pon.some(p => new Set(p).size !== p.length)) ch("opakovanie v drahe");
        if (mal ? d.prek.length !== 1 || Math.max(...poc) !== U.m || poc[ZM_VIE[d.prek[0]][0]] !== U.m : d.prek.length !== U.p || d.prek.length < 3 || d.prek.length > 5 || poc.some(n => n !== U.m) || rie.length > U.r) ch("tvar drahy " + mal + (i + 1) + JSON.stringify(d) + rie.length);
        if (rie.length === zmMixy(d.pon).length) ch("draha bez moznosti prehrat"); if (!mal && z <= 80) vsetky.forEach(m => { if (zmChyba(d.prek, m) < 0) suhrn[zmKod(m)] = (suhrn[zmKod(m)] || 0) + 1; }); }); } });
    const naj = Math.max(0, ...Object.values(suhrn)); if (naj > spolu * .05) ch("jeden mix riesi privela drah " + naj + "/" + spolu); }
  // celá hra: zlý mix nič neukončí, dobrý dá hviezdy, posledné kolo odomkne ďalšiu úroveň; druhý spôsob má vlastné úrovne
  const klik = d => Zm.klik({ dataset: d }, d); st.dietaId = "zmtest"; st.body = 900;
  for (const [vek, mal] of [["mladsi", true], ["starsi", false]]) { st.vek = vek; Hra.start("zvieromix"); let h = st.hra;
    if (!h || h.id !== "zvieromix" || h.mal !== mal || h.faza !== "vyber" || h.uroven !== 1) { ch("start " + vek); continue; }
    render(); if (!main.innerHTML.includes('data-zm="ur"') || !main.innerHTML.includes('data-zm="sposob"') || !main.innerHTML.includes('data-zm="album"')) ch("uvod " + vek);
    klik({ zm: "ur", u: "2" }); if (h.faza !== "vyber") ch("zamknuta uroven sa spustila"); klik({ zm: "ur", u: "1" }); if (h.faza !== "sklad" || h.kola.length !== 15) ch("uroven 1 " + vek);
    for (let k = 0; k < ZM_KOL; k++) { const d = h.drahy[h.i], dobry = zmRiesenia(d)[0], zly = zmMixy(d.pon).find(m => zmChyba(d.prek, m) >= 0);
      klik({ zm: "cast", c: "0", a: "nic" }); const zloz = m => m.forEach((a, c) => { if (d.pon[c].length > 1) klik({ zm: "cast", c: String(c), a }); });
      if (k === 0) { zloz(zly); klik({ zm: "posli" }); if (h.faza !== "bezi" || h.vysl.ok) ch("zly mix " + vek); klik({ zm: "cast", c: "2", a: d.pon[2][0] }); if (h.mix.join() !== zly.join()) ch("zmena pocas behu"); Zm.stop(); Zm.poBehu(h); if (h.faza !== "sklad" || h.pokus !== 2 || !h.zle.some(z => z.length) || h.skore) ch("po padnuti " + vek); render(); if (!main.innerHTML.includes("nevyšlo")) ch("blato na casti"); }
      zloz(dobry); klik({ zm: "posli" }); if (!h.vysl.ok) ch("dobry mix nepresiel"); if (k === 1) render(); else { Zm.stop(); Zm.poBehu(h); } if (h.faza === "bezi") Zm.poBehu(h);
      if (h.faza !== "hotovo" || h.hv !== (k ? 3 : 2) || !h.preco) ch("vysledok kola " + k + " " + vek + " " + h.faza + h.hv); render(); if (!main.innerHTML.includes(zmMeno(dobry)) || !main.innerHTML.includes('data-zm="dalej"')) ch("koniec kola"); klik({ zm: "dalej" }); }
    if (!h.hotovo || h.skore !== 14 || h.noveUr !== 2 || Zm.odomknute(mal) !== 2 || S.get(rekordKluc("zvieromix"), 0) !== 14) ch("koniec urovne " + vek + " " + h.skore + " " + h.noveUr + " " + S.get(rekordKluc("zvieromix"), 0));
    if (mal && Zm.odomknute(false) !== 1) ch("urovne sa miesaju"); klik({ zm: "dalsi" }); if (h.uroven !== 2 || h.faza !== "sklad" || h.hotovo) ch("dalsia uroven"); Zm.stop(); }
  const a = Zm.album(); if (!a.length || new Set(a).size !== a.length || a.some(k => !/^[0-7]{3}$/.test(k)) || Zm.objav(zmZKodu(a[0]))) ch("album");
  klik({ zm: "spat" }); klik({ zm: "album" }); if (st.hra.faza !== "album" || !main.innerHTML.includes('data-zm="kus"') || !main.innerHTML.includes('data-zm="spat"')) ch("obrazovka albumu"); klik({ zm: "spat" }); if (st.hra.faza !== "vyber") ch("spat z albumu");
  if (!Postup.hry().includes("zvieromix") || !Postup.hry().includes("zvieromix-v") || !DedScena.hry().some(x => x.id === "zvieromix") || !HRY_VID().some(x => x.id === "zvieromix")) ch("zapojenie"); if (rekordText("zvieromix", 14) !== "14 hviezd") ch("rekord text");
  Zm.stop(); window.Cloud = cloud0; st.hra = hra0; st.vek = vek0; st.dietaId = dieta0; st.body = b0; st.view = v0; render(); }
/* DEDINKA 5.1: obrazovka (scéna, miesta vecí a hier, voľby, izba, smerovník) */
{ const ch = t => chyby.push("dedinka obrazovka: " + t), b0 = st.body, v0 = st.view;
  st.body = 0; st.view = "dedinka"; render(); let h = main.innerHTML;
  if (!h.includes('data-ded="strom"') || !h.includes('data-ded="dom"') || !DedScena.menuHtml().includes('data-go="hry"') || !h.includes('data-ded-menu') || h.includes('class="ds-n"') || (h.match(/data-ded="hra:/g) || []).length !== 1 || !h.includes('ds-stavba')) ch("nova dedinka: strom, dom, menu so Vsetkymi hrami, bez nadpisu, jedno stavenisko");
  st.body = 700; render(); h = main.innerHTML; const n = DedScena.miestaHier();
  if (n.filter(m => m.stav === "stavba").length !== 1 || n.length !== DedScena.hry().filter(x => x.cena <= 700).length + 1) ch("odomknute hry a jedno stavenisko");
  if (new Set(DS_HRY_MIESTA.map(m => m.slice(0, 2).join())).size !== DS_HRY_MIESTA.length || DS_HRY_MIESTA.length < Math.max(HRY.filter(x => !DS_MIESTO_HRY[x.id] && x.len !== "starsi").length, HRY.filter(x => !DS_MIESTO_HRY[x.id] && x.len !== "mladsi").length)) ch("kazda hra ma svoje miesto");
  HRY.forEach(x => { if (!dedinkaVec(x.id, {})) ch("hra bez budovy " + x.id); });
  Dedinka.kluceMiest().forEach(k => { const m = dedMiesto(k); if (!m || m.x < 20 || m.x > DS_W - 20) ch("miesto mimo sceny " + k); });
  { const vk = st.vek, by = st.body; st.body = 20000; ['mladsi', 'starsi'].forEach(v => { st.vek = v; const m = DedScena.miestaHier(), z = m.find(q => q.h.id === 'zvieromix'), ost = m.filter(q => q !== z); if (!z || z.x !== DS_X + DS_MIESTO_HRY.zvieromix[0] || z.y !== DS_MIESTO_HRY.zvieromix[1]) ch('mastal Zvieromixu ma pevne miesto'); ost.forEach((q, i) => { if (q.x !== DS_X + DS_HRY_MIESTA[i][0] || q.y !== DS_HRY_MIESTA[i][1]) ch('Zvieromix posunul hru ' + q.h.id); }); if (dedinkaKresby.dvereX('zvieromix') !== 0) ch('dvere mastale'); }); st.vek = vk; st.body = by; }
  if ([1, 2, 4, 5, 21, 0].map(n => chybaEste(n)).join() !== 'Chýba ešte 1 hviezda,Chýbajú ešte 2 hviezdy,Chýbajú ešte 4 hviezdy,Chýba ešte 5 hviezd,Chýba ešte 21 hviezd,Chýba ešte 0 hviezd') ch('sklonovanie hviezd');
  if (dedMiesto("r9c1") || dedMiesto("x")) ch("zle miesto");
  // 5.17 dvorčeky: v tesnom mieste má chalúpka vždy obidva stĺpiky aj krídla bránky a nič sa nekreslí s chybou; veci na mieste nemajú vlastný sivý tieň, ten je v tráve pod chodníkmi
  [[0, 0, 1], [3, 0, 2], [1, 3, 3]].forEach(m => [true, false].forEach(z => { const h = dsVstup("chalupka", 100, 100, 1, z, 1, 2, m); if (h.split('fill="var(--teal)"').length !== 3 || /NaN|undefined/.test(h)) ch("5.17: tesna chalupka bez branky " + m); }));
  Object.keys(DS_DVOR).forEach(t => [[1, [0, 2, 1]], [-1, [1, 0, 1]], [2, [1, 2, 0]], [2, [2, 1, 1]]].forEach(([b, m]) => { const h = dsVstup(t === "domov" ? "dom" : t, 100, 100, 1, false, 1, b, m); if (!h || /NaN|undefined/.test(h)) ch("5.17: tesny dvorcek " + t); }));
  // 5.17: uložené dedinky ostávajú platné. Dáta nesú len kľúče miest; každý kľúč zo starších verzií musí mať polohu v scéne a načítanie nesmie stratiť ani zdvojiť žiadnu vec
  { const kl = Dedinka.kluceMiest(), uzke = DED_VECI.filter(v => v.sk !== "nabytok" && v.sirka === 1).map(v => v.id), siroke = DED_VECI.filter(v => v.sirka === 2).map(v => v.id), pocet = d => { const o = { ...d.batoh }; Object.values(d.miesta).forEach(v => { o[v[0]] = (o[v[0]] || 0) + 1; }); return JSON.stringify(Object.entries(o).filter(x => x[1]).sort()); };
    if (kl.length !== 80) ch("5.17: pocet miest sa zmenil " + kl.length);
    const A = { ...Dedinka.zalozNovy(), zem: 5, miesta: {}, batoh: { ker: 3 } }, B = { ...A, miesta: {}, batoh: {} };
    kl.forEach((k, i) => { A.miesta[k] = [uzke[i % uzke.length], i % 2, "1"]; }); for (let r = 1; r <= 5; r++) [1, 3, 4, 5, 7].filter(c => c !== (r % 2 ? 3 : 4) && c !== (r % 2 ? 5 : 3)).forEach((c, i) => { B.miesta["r" + r + "c" + c] = [siroke[(r + i) % siroke.length], 0, ""]; });
    [A, B].forEach((x, n) => { const s = JSON.parse(JSON.stringify(x)), c = Dedinka.cisti(s), c2 = Dedinka.cisti(JSON.parse(JSON.stringify(c)));
      if (pocet(c) !== pocet(x)) ch("5.17: nacitanie zmenilo pocet veci " + n); if (JSON.stringify(c) !== JSON.stringify(c2)) ch("5.17: druhe nacitanie meni dedinku " + n);
      Object.entries(c.miesta).forEach(([k, v]) => { const m = dedMiesto(k, DED_VEC[v[0]].sirka); if (!m || !(m.x > 20 && m.x < DS_W - 20 && m.y > 200 && m.y < DS_H)) ch("5.17: vec bez miesta " + k); }); if (!n && Object.keys(c.miesta).length !== 80) ch("5.17: stratene miesto"); }); }
  [1, 2, 3, 4, 5].forEach(r => { if ((DS_DOPLNKY[r] || []).reduce((n, g) => n + g[2].length, 0) !== DED_DOPLNKY[r]) ch("doplnkove miesta rad " + r); });
  for (let r = 1; r <= 5; r++) for (let c = 1; c <= 8; c++) if (!dedKlucOk("r" + r + "c" + c)) ch("stary kluc miesta " + r + c);
  if (dedKlucOk("r2d12") || dedKlucOk("r1d1") || !dedKlucOk("r5d14") || dedMiesto("r2d12")) ch("kluc doplnkoveho miesta");
  { const p = Dedinka.cisti({ miesta: { r2d1: ["jablon", 0, ""], r2d2: ["stodola", 0, ""], r2c3: ["ker", 0, ""] } }).miesta; if (!p.r2d1 || p.r2d2 || !p.r2c3) ch("cistenie doplnkovych miest"); }
  DED_VECI.forEach(v => { const k = dedKresba(v.id); if (!k || !dedinkaVec(k, {})) ch("vec bez kresby " + v.id); });
  const o = dedVolby("chalupka", "21"); if (o.farby.stena !== DEDINKA_VOLBY.chalupka["farby.stena"][1] || o.farby.strecha !== DEDINKA_VOLBY.chalupka["farby.strecha"][0] || Object.keys(dedVolby("chalupka", "000")).length || Object.keys(dedVolby("sud", "zz")).length) ch("volby z retazca");
  // 5.19: domčeky žijú aj bez ťuknutia: každá hra, môj domček a každý kúpený domček má pohyb a jeho časť v kresbe naozaj je
  { const typy = [...HRY.map(x => x.id), "domov", ...DED_VECI.filter(v => v.sk === "domcek").map(v => v.id)];
    typy.forEach(x => { const r = DED_POKOJ[x]; if (!r || !(r.c || r.e)) { ch("5.19: domcek nezije " + x); return; } const k = dedinkaVec(x, {}); if (r.e && typeof DedZivot.efekty[r.e[0]] !== "function") ch("5.19: neznamy efekt " + x);
      (r.c || []).forEach(([c, p]) => { const P = DED_ZIVE[p] || DED_POHYBY[p]; if (!P) { ch("5.19: neznamy pohyb " + p); return; } if (!new RegExp('class="' + (c === "vrtula" ? "" : "dv-") + c + '"').test(k)) ch("5.19: kresba nema cast " + x + " " + c); const z = P.k[P.k.length - 1]; if (P.k[0].length > 1 && P.k[0].slice(1, 4).some(v => v) || z[0] !== 1 || z.slice(1, 4).some(v => Math.abs(v) > .01 && Math.abs(v) !== 360)) ch("5.19: pohyb sa nevracia " + p); }); }); }
  // hlavné hry: obe raz, hore, a „všetky odomknuté“ až keď je odomknutá aj posledná
  { const by = st.body, vk = st.vek, pos = st.hraPosledna; ["mladsi", "starsi"].forEach(v => [0, 200, 310, 20000].forEach(b => { st.vek = v; st.body = b; st.hraPosledna = b ? "sova" : null; const x = hryZoznam(), ids = [...x.matchAll(/data-hra="([a-z]+)"/g)].map(m => m[1]);
      if (ids.length !== HRY_VID().length || new Set(ids).size !== ids.length) ch("5.19: hra v zozname chyba alebo je dvakrat " + v + b); if (HLAVNE_HRY.some(q => !x.includes("hra-karta hl-" + q)) || ids[0] !== "sova" || ids[1] !== "zvieromix") ch("5.19: hlavne hry " + v + b);
      if (/majster ihriska/.test(x) !== (b === 20000) || /NaN|undefined/.test(x)) ch("5.19: zoznam hier " + v + b); })); st.body = by; st.vek = vk; st.hraPosledna = pos; }
  // 5.17 život: dym len z komína nakresleného v kresbe, každý domček má vlastnú reakciu, malá vec pred domom sa dá trafiť
  { const vsetky = DED_VECI.filter(v => v.sk !== "nabytok"), domy = vsetky.filter(v => v.sk === "domcek"), R = DED_REAKCIE, podpis = r => JSON.stringify([r.t || "", (r.c || []).map(c => c[0]), (r.e || []).map(e => e.slice(0, 1).concat(e[0] === "okna" ? e[1] || 0 : []))]);
    vsetky.forEach(v => { const r = R[v.id]; if (!r || !(r.t || r.c || r.e)) { ch("5.17: vec bez reakcie " + v.id); return; } if (r.t && !DED_POHYBY[r.t]) ch("5.17: neznamy pohyb " + r.t); (r.e || []).forEach(e => { if (typeof DedZivot.efekty[e[0]] !== "function") ch("5.17: neznamy efekt " + e[0]); });
      const k = dedinkaVec(dedKresba(v.id), {}); (r.c || []).forEach(([c, p]) => { if (!DED_POHYBY[p] || !new RegExp('class="' + (c === "vrtula" ? "" : "dv-") + c + '"').test(k)) ch("5.17: kresba nema cast " + v.id + " " + c); });
      if ((r.e || []).some(e => e[0] === "dym") !== k.includes('class="dv-usti"')) ch("5.17: dym a komin nesedia " + v.id); });
    if (new Set(domy.map(v => podpis(R[v.id]))).size !== domy.length) ch("5.17: dva domceky maju rovnaku reakciu");
    if (vsetky.filter(v => v.sk === "ozdoba" || v.sk === "plot").filter(v => { const r = R[v.id]; return !r.e && !r.c && r.t === "kyv"; }).length) ch("5.17: ozdoba sa len kyvne");
    const usti = k => { const s = typeof k === "string" ? k : "", a = /<(?:rect|path) class="dv-usti"[^>]*?(?: x="([-\\d.]+)" y="([-\\d.]+)" width="([-\\d.]+)"| d="M([-\\d.]+) ([-\\d.]+)h([-\\d.]+))/.exec(s); return a && (a[1] != null ? [+a[1] + +a[3] / 2, +a[2]] : [+a[4] + +a[6] / 2, +a[5]]); }, kresby = Object.values(DEDINKA_ZOZNAM).flat();
    kresby.forEach(k => { const s = dedinkaVec(k, {}), u = usti(s), d = /class="dv-dym0" cx="([-\\d.]+)" cy="([-\\d.]+)"/.exec(s); if (d && (!u || Math.abs(u[0] - d[1]) > .6 || u[1] - d[2] < 0 || u[1] - d[2] > 4)) ch("5.17: dym nie je nad kominom " + k + " " + u); if (u && !/komin|^(chalupka|domov|hrib|slabiky)$/.test(k)) ch("5.17: komin navyse " + k); });
    [["chalupka", 15, -69], ["hrib", 12, -61], ["domov", 24.5, -103]].forEach(([k, x, y]) => { const u = usti(dedinkaVec(k, {})); if (!u || Math.abs(u[0] - x) > .1 || Math.abs(u[1] - y) > .1) ch("5.17: ustie komina " + k + " " + u); });
    ["chalupka", "domov"].forEach(k => { if (/dv-usti|dv-dym/.test(dedinkaVec(k, { komin: "ziadny" }))) ch("5.17: bez komina a dymi " + k); });
    const cast = []; const F = { usti: () => null, castica: (b, x, y) => cast.push([x, y]) }; DedZivot.efekty.dym.call(F, {}, null, {}); if (cast.length) ch("5.17: dym bez komina"); F.usti = () => ({ x: 7, y: 9, s: 1 }); DedZivot.efekty.dym.call(F, {}, null, {}); if (cast.length !== 3 || cast.some(c => c[0] !== 7 || c[1] !== 9)) ch("5.17: dym nejde z ustia");
    if (DedZivot.LIMIT > 6) ch("5.17: privela zivych vrstiev"); if (/<animate|ds-motyl|ds-vt-k|ds-ryba/.test(DedScena.html())) ch("5.17: pohyb vo velkej kresbe");
    const m0 = Dedinka.d.miesta, z0 = Dedinka.d.zem, plot = dedMiesto("r5d8"), dom = Dedinka.kluceMiest().filter(k => k[2] === "c").map(k => [k, dedMiesto(k)]).filter(([, m]) => m.y < plot.y && m.rad === plot.rad).sort((a, b) => Math.abs(a[1].x - plot.x) - Math.abs(b[1].x - plot.x))[0];
    Dedinka.d.miesta = { r5d8: ["plot", 0, ""] }; Dedinka.d.zem = 5; const rd = Dedinka.rady; Dedinka.rady = () => 5; if (dom) Dedinka.d.miesta[dom[0]] = ["chalupka", 0, ""];
    if (dom && DedZivot.trafil(plot.x, plot.y - 12, dom[0]) !== "r5d8") ch("5.17: plot pred domom sa neda tuknut"); if (dom && DedZivot.trafil(dom[1].x, dom[1].y - 60, dom[0]) !== dom[0]) ch("5.17: tuk na dom trafil nieco ine");
    Dedinka.d.miesta = { r5d8: ["plot", 0, ""] }; if (DedZivot.trafil(plot.x, plot.y - 38 * plot.s, null) !== "r5d8" || DedZivot.trafil(plot.x, plot.y - 200, null) !== null) ch("5.17: tuk vedla veci"); Dedinka.d.miesta = m0; Dedinka.d.zem = z0; Dedinka.rady = rd; }
  st.view = "izba"; render(); if (!main.innerHTML.includes("data-izba-spat")) ch("izba bez cesty spat");
  st.view = "domov"; render(); if (!main.innerHTML.includes('class="dom-smer" data-go="dedinka"')) ch("smerovnik na Domove");
  st.body = b0; st.view = v0; render(); }
/* DEDINKA 5.1: stavanie (kúpa a položenie, posun, otočenie, voľby, uschovanie, predaj, Späť, limity, izba) */
{ const ch = t => chyby.push("dedinka stavanie: " + t), stare = { id: st.dietaId, body: st.body, dni: st.dni, view: st.view, Cloud: window.Cloud };
  window.Cloud = undefined; Object.assign(st, { dietaId: "dstav1", body: 0, dni: [], view: "dedinka" }); Dedinka.id = null; Dedinka.d = null;
  const D = DedStav, el = { dataset: {} }, tuk = ded => D.klik({ dataset: { ded } }), akc = (dst, o = {}) => D.akcia({ dataset: { dst, ...o } });
  let d = Dedinka.ziskaj(); D.zacni();
  if (!D.zap || !main.innerHTML.includes("dst-suflik") || !main.innerHTML.includes('data-ded="miesto:r1c1"') || !main.innerHTML.includes('data-ded="zam:r3c1"') || !main.innerHTML.includes('data-ded="vec:r2c2"')) ch("rezim stavania: krúžky, zamknutý rad, ťuk na vec");
  if (D.klik({ dataset: { ded: "hra:pexeso" } }) !== true || st.hra) ch("pri stavani sa hra nespusti");
  // kúpa a položenie, Späť do 10 s vráti hviezdy
  akc("karta", { k: "obchod" }); akc("sk", { k: "strom" }); akc("vec", { id: "jablon", z: "obchod" });
  if (!D.vyber || D.vyber.id !== "jablon") ch("vyber z obchodu");
  if (!main.innerHTML.includes("dst-ok")) ch("svietiace miesta pre vybranú vec");
  tuk("miesto:r1c1"); if (!d.miesta.r1c1 || d.miesta.r1c1[0] !== "jablon" || Dedinka.mesec() !== 55 || D.oznac !== "r1c1") ch("kupa a polozenie " + Dedinka.mesec());
  akc("spat"); if (d.miesta.r1c1 || Dedinka.mesec() !== 100 || Dedinka.vlastni("jablon")) ch("Spat vrati nakup aj hviezdy");
  akc("vec", { id: "jablon", z: "obchod" }); tuk("miesto:r1c1"); D.spat[D.spat.length - 1].cas -= 11000; akc("spat");
  if (d.miesta.r1c1 || Dedinka.batoh().jablon !== 1 || Dedinka.mesec() !== 55) ch("po 10 s ide vec do batohu, hviezdy ostanu minute");
  // položenie z batohu, posun, otočenie, voľby
  akc("karta", { k: "batoh" }); akc("vec", { id: "jablon", z: "batoh" }); tuk("miesto:r1c2"); if (!d.miesta.r1c2 || Dedinka.batoh().jablon) ch("polozenie z batohu");
  D.oznac = "r1c2"; tuk("vec:r1c2"); tuk("miesto:r2c2"); if (!d.miesta.r1c2 || D.posun !== true) ch("posun na obsadene sa nesmie");
  tuk("miesto:r2c6"); if (d.miesta.r1c2 || !d.miesta.r2c6 || D.oznac !== "r2c6") ch("posun");
  akc("otoc"); if (d.miesta.r2c6[1] !== 1) ch("otocenie");
  akc("volba", { i: 0, h: 3 }); akc("volba", { i: 1, h: 2 }); if (d.miesta.r2c6[2] !== "32") ch("volby " + d.miesta.r2c6[2]);
  akc("spat"); if (d.miesta.r2c6[2] !== "") ch("viac zmien farby = jeden krok Spat");
  akc("spat"); if (d.miesta.r2c6[1] !== 0) ch("Spat otocenia"); akc("spat"); if (!d.miesta.r1c2 || d.miesta.r2c6) ch("Spat posunu");
  // 5.3: ťuk na vec ju zdvihne (presun bez tlačidla), druhý ťuk ju pustí; ťuk hneď po posúvaní scény sa nepočíta; kam sa nedá, nesvieti
  D.reset(); D._skrol = Date.now(); tuk("vec:r1c2"); if (D.oznac) ch("tuk hned po posuvani sceny"); D._skrol = 0;
  tuk("vec:r1c2"); if (D.oznac !== "r1c2" || !D.posun || !main.innerHTML.includes("dst-ok")) ch("tuk na vec ju zdvihne"); tuk("vec:r1c2"); if (D.oznac || D.posun) ch("druhy tuk ju pusti");
  akc("vec", { id: "kvety", z: "obchod" }); if (main.innerHTML.includes("dst-nie") || !main.innerHTML.includes("dst-vyb") || !main.innerHTML.includes("ostane ti")) ch("pasik s cenou, bez sivych miest"); D.reset();
  // 5.4: ťuk na voľné miesto ukáže, čo sa sem zmestí; ťuk na vec ju tu hneď postaví
  tuk("miesto:r1c3"); if (D.miesto !== "r1c3" || !main.innerHTML.includes("Čo tu postavíme")) ch("tuk na volne miesto ukaze vyber");
  akc("vec", { id: "kvety", z: "obchod" }); if (!d.miesta.r1c3 || d.miesta.r1c3[0] !== "kvety" || D.miesto || D.oznac !== "r1c3") ch("vec z vyberu hned stoji na mieste"); akc("spat"); if (d.miesta.r1c3) ch("Spat po vybere miesta"); D.reset();
  // uschovanie a predaj (raz sa opýta), darček sa nepredá
  D.oznac = "r1c2"; akc("uschovaj"); if (d.miesta.r1c2 || Dedinka.batoh().jablon !== 1) ch("uschovat"); akc("spat"); if (!d.miesta.r1c2) ch("Spat uschovania");
  D.oznac = "r1c2"; akc("predaj"); if (!d.miesta.r1c2 || D.istota !== "r1c2") ch("predaj sa najprv opyta");
  akc("predaj"); if (!d.miesta.r1c2) ch("dvojite tuknutie nesmie potvrdit predaj z miesta"); D.istotaO -= 400;
  akc("predaj"); if (d.miesta.r1c2 || Dedinka.mesec() !== 77) ch("predaj vrati polovicu " + Dedinka.mesec());
  akc("spat"); if (!d.miesta.r1c2 || Dedinka.mesec() !== 55) ch("Spat predaja");
  D.oznac = "r2c2"; akc("predaj"); D.istotaO -= 400; akc("predaj"); if (!d.miesta.r2c2) ch("darovanu chalupku nejde predat");
  { const b0 = JSON.stringify(d.batoh), m0 = d.minute, d0 = d.dar; d.batoh.huby = 1; D.reset(); D.vyber = { id: "huby", z: "batoh" }; akc("predajB"); akc("predajB"); if (d.batoh.huby !== 1 || D.istota !== "b:huby") ch("dvojite tuknutie nesmie potvrdit predaj z batohu"); D.istotaO -= 400; akc("predajB"); if (d.batoh.huby) ch("predaj z batohu po potvrdeni"); d.batoh = JSON.parse(b0); d.minute = m0; d.dar = d0; D.spat.pop(); D.reset(); }
  // limity: zamknutá vec podľa stupňa stromu, málo hviezd, široká vec nie cez cestu, zamknutý rad
  D.reset(); akc("vec", { id: "stodola", z: "obchod" }); if (D.vyber) ch("stodola je zamknuta pri semienku");
  st.dni = Array.from({ length: 8 }, (_, i) => "2026-01-" + String(i + 1).padStart(2, "0")); d.dar += 1000;
  akc("vec", { id: "stodola", z: "obchod" }); if (!D.vyber) ch("stodola sa odomkne s velkym stromom");
  if (D.mozeNa("stodola", "r1c4") || !D.mozeNa("stodola", "r1c5") || D.mozeNa("stodola", "r1c8")) ch("siroka vec: nie cez cestu, nie za okraj");
  tuk("miesto:r1c4"); if (d.miesta.r1c4) ch("siroka vec na c4");
  d.dar -= Dedinka.mesec() - 3; D.reset(); akc("vec", { id: "kvety", z: "obchod" }); if (D.vyber) ch("malo hviezd");
  d.dar += 500; Dedinka.obnov(); D.reset(); if (Dedinka.rady() < 4) ch("zem po raste stromu"); akc("vec", { id: "kvety", z: "obchod" }); tuk("miesto:r5c1"); if (d.miesta.r5c1) ch("zamknuty rad");
  D.reset(); akc("vec", { id: "postel", z: "obchod" }); if (D.vyber) ch("nabytok nie von");
  // izba: nábytok na pevné miesta, obraz len na stenu, posun a voľby ako vonku
  D.reset(); st.view = "izba"; render(); D.po(); if (!main.innerHTML.includes('data-ded="miesto:s1"') || !main.innerHTML.includes("dst-suflik")) ch("izba pri stavani");
  akc("vec", { id: "postel", z: "obchod" }); tuk("miesto:s7"); if (d.izba.s7) ch("postel na stenu");
  tuk("miesto:s1"); if (!d.izba.s1 || d.izba.s1[0] !== "postel") ch("postel do izby");
  akc("volba", { i: 0, h: 2 }); akc("otoc"); if ((d.izba.s1 || []).join() !== "postel,1,2") ch("volby v izbe");
  tuk("vec:s1"); tuk("miesto:s5"); if (d.izba.s1 || !d.izba.s5) ch("posun v izbe");
  akc("vec", { id: "obraz", z: "obchod" }); tuk("miesto:s2"); tuk("miesto:s8"); if (d.izba.s2 || !d.izba.s8) ch("obraz len na stenu");
  if (!/dv-postel/.test(DedIzba.html())) ch("nabytok sa kresli v izbe");
  akc("hotovo"); if (D.zap || main.innerHTML.includes("dst-suflik") || !DedIzba.html().includes("dv-postel")) ch("Hotovo");
  { const z = Dedinka.cisti({ izba: { s1: "stol", s2: ["kreslo", 1, "3"], s3: ["sud", 0, ""] } }).izba; if (z.s1.join() !== "stol,0," || z.s2.join() !== "kreslo,1,3" || z.s3) ch("cistenie izby"); }
  Object.assign(st, { dietaId: stare.id, body: stare.body, dni: stare.dni, view: stare.view }); window.Cloud = stare.Cloud; Dedinka.id = null; Dedinka.d = null; D.reset(); D.zap = false; D.spat = []; render(); }
/* DEDINKA 5.17: vety pri stavaní sedia pre každú vec a každé číslo; miesta, schované veci, nič nebeží stále */
{ const ch = t => chyby.push("5.17 stavanie: " + t), stare = { id: st.dietaId, body: st.body, dni: st.dni, view: st.view, Cloud: window.Cloud }, D = DedStav, tEl = document.getElementById("toast"), akc = (dst, o = {}) => D.akcia({ dataset: { dst, ...o } });
  window.Cloud = undefined; Object.assign(st, { dietaId: "dstav517", body: 0, dni: Array.from({ length: 31 }, (_, i) => "2026-01-" + String(i % 31 + 1).padStart(2, "0")), view: "dedinka" }); Dedinka.id = null; Dedinka.d = null; const d = Dedinka.ziskaj(); d.dar = 90000; d.zem = 5; D.zacni();
  // za menom veci nesmie ísť sloveso, prídavné meno ani zámeno (Huby je, Kvietky vybraná…); počty hviezd sa skloňujú
  const zhoda = (v, x) => new RegExp(v.n.replace(/[()]/g, "\\\\$&") + "[,:]?\\\\s+(je|sú|bol\\\\S*|ho|ju|ich|sa|už|vybran\\\\S*|ostan\\\\S*|patr\\\\S*|stoj\\\\S*)(?![\\\\p{L}])", "u").test(x);
  if (!zhoda(DED_VEC.huby, "Huby je v batohu.")) ch("skúška viet nechytí starú chybu");
  for (const v of DED_VECI) { const iz = v.sk === "nabytok", kl = iz ? (DST_NA_STENU.has(v.id) ? "s7" : "s1") : "r2c1"; st.view = iz ? "izba" : "dedinka"; d.miesta = {}; d.izba = {}; d.batoh = { [v.id]: 1 }; D.reset(); D.kde = ""; const vety = [], zober = () => { const h = main.innerHTML; vety.push(h.replace(/<svg[\\s\\S]*?<\\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/\\s+/g, " "), ...[...h.matchAll(/aria-label="([^"]*)"/g)].map(m => m[1])); };
    render(); akc("sk", { k: "batoh" }); akc("vec", { id: v.id, z: "batoh" }); zober(); if (!main.innerHTML.includes('class="ds-tuk dst-m dst-ok')) ch("vec nemá kam ísť: " + v.id); D.naMiesto(kl, { dataset: {} }); if (!Dedinka.vec(kl)) ch("vec sa nepoloží: " + v.id); zober(); D.naVec(kl, null); zober(); D.naVec(kl, null); D.oznac = kl; akc("uschovaj"); if (tEl.textContent !== "Do batohu: " + v.n + ".") ch("hláška pri uschovaní: " + tEl.textContent); vety.push(tEl.textContent); zober();
    const zla = vety.find(x => zhoda(v, x)); if (zla) ch("zhoda pri veci " + v.n + ": " + zla.slice(Math.max(0, zla.indexOf(v.n) - 10), zla.indexOf(v.n) + 60)); }
  for (const [n, a, b] of [[0, "ostane ti 0 hviezd", "Ešte ti chýba 0 hviezd"], [1, "ostane ti 1 hviezda", "Ešte ti chýba 1 hviezda"], [2, "ostanú ti 2 hviezdy", "Ešte ti chýbajú 2 hviezdy"], [4, "ostanú ti 4 hviezdy", "Ešte ti chýbajú 4 hviezdy"], [5, "ostane ti 5 hviezd", "Ešte ti chýba 5 hviezd"], [22, "ostane ti 22 hviezd", "Ešte ti chýba 22 hviezd"]]) if (ostaneText(n) !== a || !chybaHviezd(n).startsWith(b + ".")) ch("počet hviezd " + n);
  // miesta: nič v ruke = kôpky bez kvietkov, vec v ruke = záhony; zamknutý rad nič neukazuje, len dve tabuľky; každé miesto má práve jeden .dst-el
  st.view = "dedinka"; d.miesta = {}; d.batoh = {}; d.zem = 3; st.dni = []; D.reset(); D.kde = ""; render(); let h = main.innerHTML; const kusy = c => h.match(new RegExp('<g class="ds-tuk dst-m ' + c + '[^]*?</g>', "g")) || [];
  if (h.includes("dst-kv") || kusy("dst-volne").length !== 43 || kusy("dst-volne").some(x => x.split('class="dst-el"').length !== 2)) ch("pokojné miesta " + kusy("dst-volne").length);
  if (!kusy("dst-zam").length || kusy("dst-zam").some(x => /<(path|ellipse)|role=/.test(x)) || (h.match(/ds-zem" data-ded="zam:r4c/g) || []).length !== 2) ch("zamknutá zem má byť pokojná");
  D.vyber = { id: "huby", z: "obchod" }; render(); h = main.innerHTML; if (h.includes("dst-volne") || kusy("dst-ok").length !== 43 || kusy("dst-ok").some(x => x.split('class="dst-el"').length !== 2 || !x.includes("dst-stred") || !x.includes("dst-kv"))) ch("záhony pre vec v ruke");
  // schované za domom: kukátko bez veci v ruke, priesvitný dom s vecou v ruke; dom, ktorý nič nezakrýva, ostane plný
  d.zem = 5; d.miesta = { r5c3: ["chalupka", 0, ""], r5d3: ["vlajocky", 0, ""], r5c7: ["hrib", 0, ""] }; D.reset(); render(); h = main.innerHTML; if ((h.match(/dst-kuk"/g) || []).length !== 1 || !/dst-kuk" data-ded="vec:r5d3"/.test(h) || h.includes("dst-prie")) ch("kukátko pre schovanú vec");
  D.naVec("r5d3", null); h = main.innerHTML; if (h.includes("dst-kuk") || !/dst-vec dst-prie" data-ded="vec:r5c3"/.test(h) || /dst-prie" data-ded="vec:r5c7"/.test(h)) ch("dom pred vecou v ruke má byť priesvitný");
  { const m0 = JSON.stringify(d.miesta); D.plan(); D.kukatko([{ kl: "r5d3", l: 0, p: 9, y: 9, h: -9 }, { l: 0, p: 9 }]); if (JSON.stringify(d.miesta) !== m0) ch("kreslenie zmenilo dáta"); }
  Object.assign(st, { dietaId: stare.id, body: stare.body, dni: stare.dni, view: stare.view }); window.Cloud = stare.Cloud; Dedinka.id = null; Dedinka.d = null; D.reset(); D.zap = false; D.spat = []; render(); }
/* DEDINKA 5.1: Cesta mesiaca (obrazovka, zimné odmeny, úlohy týždňa dávajú kroky, truhličky na výber) */
{ const stare = { Cloud: window.Cloud, id: st.dietaId, body: st.body, view: st.view, dni: st.dni }, ch = t => chyby.push("cesta: " + t);
  window.Cloud = undefined; Object.assign(st, { dietaId: "dtest9", body: 0, dni: [] }); Dedinka.id = null; Dedinka.d = null; const d = Dedinka.ziskaj();
  // zimna cesta: 30 zastavok, kazda ma kresbu, vlastne odmeny sa neopakuju (okrem viackrat kupovatelnych), truhlicky na 5., 10., ... a zlata na konci
  { const z = DED_CESTY["2026-12"]; if (z.n !== "Zimná cesta") ch("nazov zimnej cesty");
    const vsetky = Array.from({ length: 30 }, (_, k) => Dedinka.cestaOdmena("2026-12", k + 1)), ids = vsetky.filter(o => o.typ === "vec").map(o => o.id);
    if (vsetky.filter(o => o.typ === "truhla").map(o => o.t).join() !== "striebro,striebro,striebro,striebro,striebro,zlato" || ids.length !== 24) ch("truhlicky na zastavkach");
    const dupl = ids.filter((id, i) => ids.indexOf(id) !== i && !DED_VEC[id].viac); if (dupl.length) ch("zimna cesta opakuje " + dupl);
    if (!ids.includes("snehuliak") || !ids.includes("iglu")) ch("snehuliak a iglu");
    ids.forEach(id => { if (!DedCesta.vecSvg(id)) ch("odmena bez kresby " + id); });
    ["drevo", "striebro", "zlato", "vitaj"].forEach(t => { if (!DedCesta.truhlaSvg(t).includes("tr-veko") || !DedCesta.truhlaSvg(t, true).includes("otv")) ch("kresba truhlicky " + t); });
    Object.keys(DED_CESTY).forEach(m => { if (!DED_CESTY[m].n) ch("mesiac bez nazvu " + m); }); }
  // obrazovka cesty: 30 zastavok, postup, tlacidlo na vyzdvihnutie, ulohy tyzdna
  d.cesta.mes = Dedinka.mesiac(); d.cesta.kroky = 85; d.cesta.vzate = []; d.cesta.ul = null; st.view = "cesta"; render(); let h = main.innerHTML;
  if ((h.match(/data-cesta-stop=/g) || []).length !== 30 || (h.match(/ct-stop dost/g) || []).length !== 2 || !h.includes("data-cesta-vezmi") || !h.includes("Ešte 35 krokov")) ch("obrazovka cesty");
  { const T = {}; for (const m of h.matchAll(/top:([0-9.]+)%;--m:[0-9.]+">[^<]*<button class="ct-med" data-cesta-stop="([0-9]+)"/g)) T[m[2]] = +m[1]; const top = i => T[i];
    if (!h.includes("ct-noc") || !h.includes("ct-scena-svg") || !h.includes("ct-mesiac") || (h.match(/data-cesta-spat/g) || []).length < 2 || !(top(1) > top(15) && top(15) > top(30))) ch("nocna cesta zdola nahor k mesiacu " + [top(1), top(15), top(30)]); }
  if (!h.includes("Úlohy týždňa") || (h.match(/<li class="ct-ul/g) || []).length !== 3 || h.includes("odpočít")) ch("ulohy tyzdna na obrazovke");
  // vyzdvihnutie cez dedinku, nic sa neminie ani nepadne po mesiaci
  { const r = Dedinka.cestaVezmi(1); if (!r.ok || !Dedinka.batoh()[r.odmena.id] && !r.hviezdy) ch("odmena zastavky 1 do batohu"); }
  // ulohy: kazda splnena da kroky na ceste, raz
  { const k0 = d.cesta.kroky; Dedinka.ulohaPostup("temy3", 3); if (d.cesta.kroky !== k0 + 15 || Dedinka.ulohaPostup("temy3", 1) !== false || d.cesta.kroky !== k0 + 15) ch("uloha temy3 dava 15 krokov raz");
    Dedinka.ulohaPostup("hry2", 1); if (d.cesta.kroky !== k0 + 15) ch("hry2 po jednej hre este nie"); Dedinka.ulohaPostup("hry2", 1); Dedinka.ulohaPostup("strom4", 4);
    if (d.cesta.kroky !== k0 + 40 || Dedinka.ulohy().filter(u => u.hotovo).length !== 3) ch("vsetky ulohy = 40 krokov"); }
  { const n = Dedinka.ulohy(); if (n.length < 3 || n.length > 5 || n.some(u => !u.n || u.kroky < 1)) ch("3 az 5 uloh"); }
  // truhlicka: vyber 1 z 3 bez nahody, vec ide do batohu, hviezdy do daru; v dedinke stoji a ide otvorit
  { d.truhly.cakaju = ["striebro"]; st.view = "dedinka"; render(); h = main.innerHTML;
    if (!h.includes('data-ded="truhla"') || !h.includes('data-ded="cesta"') || !h.includes("ds-truhla")) ch("truhlicka a smerovnik v dedinke");
    const n = Dedinka.truhlaNabidka("striebro"); n.forEach(id => { if (!DedCesta.vecSvg(id)) ch("ponuka bez kresby " + id); });
    const b0 = Dedinka.batoh()[n[1]] || 0, dar0 = d.dar, r = Dedinka.truhlaOtvor("striebro", n[1]);
    if (!r.ok || (Dedinka.batoh()[n[1]] || 0) !== b0 + 1 || d.dar !== dar0 + 20 || Dedinka.cakajuTruhly().length) ch("vyber z truhlicky");
    render(); if (main.innerHTML.includes('data-ded="truhla"')) ch("prazdna truhlicka nestoji v dedinke"); }
  // prechod medzi mesiacmi: nevyzdvihnute zastavky ostanu a dajú sa vziat, nic sa nestrati
  { d.cesta.kroky = 130; d.cesta.vzate = [1]; d.cesta.mes = "2026-12"; const dost0 = Dedinka.cestaStav("2026-12").dostupne; Dedinka.obnov(); const aktualny = Dedinka.mesiac();
    if (aktualny !== "2026-12") { const stary = Dedinka.cestaStav("2026-12"); if (!stary || stary.dostupne !== dost0 || d.cesta.kroky !== 0) ch("stary mesiac po prechode");
      st.view = "cesta"; DedCesta.mes = "2026-12"; render(); if (!main.innerHTML.includes("Zimná cesta") || !main.innerHTML.includes("Späť na tento mesiac")) ch("obrazovka starej cesty");
      const r = Dedinka.cestaVezmi(2, "2026-12"); if (!r.ok) ch("vziat po mesiaci"); DedCesta.mes = null; } }
  Dedinka.id = null; Dedinka.d = null; window.Cloud = stare.Cloud; Object.assign(st, { dietaId: stare.id, body: stare.body, view: stare.view, dni: stare.dni }); render(); }
render();
/* JEDNA MUDRA: sova v nadpise brany a na logu je miesto lietajucej Mudrej, nakreslena je len nahrada (.dz-nahr) */
{ const h = vstupNadpis('', 'Kto sa dnes uci?', '', 'radost'), poc = (x, r) => (x.match(r) || []).length;
  if (!h.includes('data-miesto="nadpis"') || !h.includes('data-vyraz="radost"')) chyby.push('jedna Mudra: nadpis brany nema miesto pre Mudru');
  if (poc(h, /class="owl mudra"/g) !== poc(h, /class="dz-nahr"/g)) chyby.push('jedna Mudra: nadpis brany kresli vlastnu sovu mimo nahrady');
  if (typeof DzSova.inaSova !== 'function' || typeof DzSova.zmizni !== 'function') chyby.push('jedna Mudra: chyba poistka inaSova/zmizni'); }
/* PRAVNE: suhlas rodica, panel, zmazanie uctu, rodicovska brana */
{ const ch = x => chyby.push("pravne: " + x), zal = { C: window.Cloud, faza: st.faza, krok: st.uvodKrok, toast: window.toast };
  const volane = [];
  window.Cloud = { chyby: {}, deti: [], pouzivatel: { email: "a<b>@b.sk", providerData: [] }, rodic: { nacitane: true, profil: null }, akcia: (a) => volane.push(a), suhlasPotvrd: () => volane.push("suhlas") };
  st.faza = "prihlasenie"; st.suhlas = false; st.uvodKrok = "novy";
  let h = brany.prihlasenie();
  if (!h.includes('id="suhlas"') || h.includes('id="suhlas" checked') || !h.includes('data-pr-text="sukromie"') || !h.includes('data-pr-text="podmienky"')) ch("vytvorenie uctu nema nezaskrtnuty suhlas a odkazy");
  st.suhlas = true; if (!brany.prihlasenie().includes('id="suhlas" checked')) ch("zaskrtnutie sa nezachova"); st.suhlas = false;
  window.Cloud.chyby = { suhlas: PR_SUHLAS_CHYBA }; if (!brany.prihlasenie().includes('id="suhlas-chyba"')) ch("chyba suhlasu sa neukaze");
  st.uvodKrok = "mam"; if (brany.prihlasenie().includes('id="suhlas"')) ch("prihlasenie existujuceho uctu pyta suhlas vo formulari");
  st.faza = "suhlas"; h = brany.suhlas(); if (!h.includes("data-pr-suhlasim") || !h.includes("data-pr-odhlas") || !h.includes("data-pr-zmazat")) ch("obrazovka suhlasu nema vsetky tlacidla");
  Pravne.klik(document.createElement("button"), { prSuhlasim: "" }); if (volane.length) ch("bez zaskrtnutia sa suhlas potvrdil");
  st.suhlas = true; Pravne.klik(document.createElement("button"), { prSuhlasim: "" }); if (volane.join() !== "suhlas") ch("suhlas sa nepotvrdil");
  Pravne.klik(document.createElement("button"), { prZmazat: "" });
  if (st.faza !== "rodicZmazat" || Pravne.zmaz.odkial !== "suhlas") ch("zo suhlasu sa neda zmazat ucet");
  h = brany.rodicZmazat(); if (!h.includes('id="pr-heslo"') || !h.includes("data-pr-zmaz-ano") || h.includes("a<b>@")) ch("obrazovka zmazania (heslo, tlacidlo, osetreny e-mail)");
  window.Cloud.pouzivatel.providerData = [{ providerId: "google.com" }]; if (brany.rodicZmazat().includes('id="pr-heslo"')) ch("Google ucet pyta heslo");
  window.Cloud.statPovolene = () => false; if (!Pravne.panel().includes('aria-pressed="false" aria-label="Súhrn o používaní"')) ch("suhrn nie je predvolene vypnuty");
  Rodic.zamkni(); Pravne.klik(document.createElement("button"), { prStat: "" }); if (st.faza !== "rodicPin") ch("zamknuty panel zmeni suhrn bez PIN-u"); st.faza = "rodicNastavenia";
  h = Pravne.panel(); if (!h.includes("data-pr-zmazat") || !h.includes("data-pr-export") || !h.includes('data-pr-text="sukromie"')) ch("panel rodica nema zmazanie, stiahnutie a texty");
  if (Pravne.klik(document.createElement("button"), { rpPanel: "" }) || Pravne.klik(document.createElement("button"), { start: "x" })) ch("klik berie cudzie tlacidla");
  let isla = 0; window.toast = () => {};
  Rodic.zamkni(); Pravne.brana(() => isla++); if (isla) ch("brana bez uctu rodica pustila akciu");
  Rodic.odomkni(); Pravne.brana(() => isla++); if (isla !== 1) ch("odomknuteho rodica brana nepustila"); Rodic.zamkni();
  if (!RodicPanel.views.rodicNastavenia.toString().includes("Pravne.panel()") || typeof RodicBrana.skus !== "function") ch("panel alebo overenie PIN-u nie je zapojene");
  window.Cloud = zal.C; window.toast = zal.toast; st.suhlas = false; Pravne.zmaz = null; Pravne.chyba = ""; st.uvodKrok = zal.krok; st.faza = zal.faza; }
if (chyby.length) { console.log('CHYBY', chyby); process.exit(1); }
console.log('OK', T.length, 'tem,', Object.keys(KAT).length, 'kategorii, body', st.body, 'hotove', st.done.length);
`)();
// úvodné obrázky pre iPhone a iPad: index.html na ne odkazuje a každý musí existovať
{ const idx = fs.readFileSync(path.join(R, 'index.html'), 'utf8'), linky = [...idx.matchAll(/rel="apple-touch-startup-image"[^>]*href="([^"]+)"/g)].map(m => m[1]);
  const zle = linky.length < 20 ? ['malo uvodnych obrazkov: ' + linky.length] : linky.filter(h => !fs.existsSync(path.join(R, h)));
  if (!idx.includes('id="uvod"')) zle.push('chyba uvodna obrazovka');
  if (zle.length) { console.log('CHYBY uvod', zle); process.exit(1); } }
// 4.1 D: limit dĺžky mena a ochrana pred pretekaním
{ const src = html, zle = [];
  const m = src.match(/id="meno-dietata"[^>]*maxlength="(\d+)"/);
  if (!m || +m[1] < 10 || +m[1] > 20) zle.push('meno dietata: maxlength 10 az 20');
  if (!/\.dieta b[^}]*line-clamp/.test(src)) zle.push('chyba orezanie mena v vybere dietata');
  if (!/\.prof-meno[^}]*min-width: 0/.test(src) || !/\.h1, \.h2[^}]*overflow-wrap: (anywhere|break-word)/.test(src)) zle.push('chyba zalamovanie nadpisov');
  if (zle.length) { console.log('CHYBY meno', zle); process.exit(1); } }

// vibrácie: Haptika je bezpečná bez navigator.vibrate, rešpektuje prepínač a "menej pohybu"
{ const zle = [], src2 = html;
  if (!/const Haptika = \{/.test(src2) || !/data-vibracie/.test(src2)) zle.push('chyba Haptika alebo prepinac');
  if (!/navigator\.vibrate/.test(src2) || !/prefers-reduced-motion: reduce\)'\)\.matches/.test(src2) && !/prefers-reduced-motion/.test(src2.slice(src2.indexOf('const Haptika'), src2.indexOf('const Haptika') + 900))) zle.push('Haptika nerespektuje reduced-motion');
  const blok = src2.slice(src2.indexOf('const Haptika'), src2.indexOf('const vibraciePrepinac'));
  const H = new Function('S', 'matchMedia', 'navigator', blok + '; return Haptika;');
  const volane = [], mk = (v, m) => H({ get: () => v }, () => ({ matches: m }), global.navigator && 0 ? 0 : { vibrate: p => (volane.push(p), true) });
  if (H({ get: () => true }, () => ({ matches: false }), {}).hraj('tuk') !== false) zle.push('bez vibrate ma vratit false');
  if (!mk(true, false).hraj('spravne') || volane.length !== 1) zle.push('zapnute nevibruje');
  if (mk(false, false).hraj('tuk') || volane.length !== 1) zle.push('vypnute vibruje');
  if (mk(true, true).hraj('tuk') || volane.length !== 1) zle.push('reduced-motion vibruje');
  if (zle.length) { console.log('CHYBY vibracie', zle); process.exit(1); } }
// 4.8.2: výber okruhu sa musí dať otvoriť aj z okna stromu (ochrana pred dvojitým otvorením brala okno stromu za výber okruhu)
{ const o = html.slice(html.indexOf('const Okruh = {'), html.indexOf('const TyzPrehlad'));
  if (!o.includes("if (document.querySelector('.okruh-vyber')) return;") || !o.includes("className = 'okruh-okno okruh-vyber'")) { console.log('CHYBA okruh: ochrana pred dvojitým otvorením musí hľadať len .okruh-vyber'); process.exit(1); } }
// Moja dedinka (5.1): každá kresba z katalógu sa vykreslí ako platné SVG (deň aj noc), farby idú len z premenných, v noci majú premenné hodnotu
{ const D = new Function(fs.readFileSync(path.join(R, 'obrazky.js'), 'utf8') + '\nreturn { dedinkaKresby, dedinkaVec, EMO_RE };')(), zle = [];
  const css = html.slice(0, html.indexOf('</style>')), RE = new RegExp(D.EMO_RE.source, 'u');
  const def = b => new Set([...b.matchAll(/(--[a-z0-9-]+):\s*[^;]+;/gi)].map(m => m[1]));
  const den = def(css.match(/^:root \{[\s\S]*?^\}/gm).join('\n')), noc = def(css.match(/^:root\[data-rezim="mesacny"\][^{]*\{[\s\S]*?^\}/gm).join('\n'));
  const kluce = D.dedinkaKresby.kluce(), pouzite = new Set();
  if (kluce.length < 58 + 9) zle.push('malo kresieb ' + kluce.length);
  if (new Set(kluce).size !== kluce.length) zle.push('kluc dvakrat');
  for (const k of kluce) {
    const s = D.dedinkaVec(k, { x: 10, y: 20, s: .8, zrkadlo: k.length % 2 === 0, farby: { stena: 'sun-l', strecha: 'violet' }, farba: 'coral' }), v = D.dedinkaKresby.svg(k, {});
    if (!s || !/<(path|circle|rect|ellipse)/.test(s)) zle.push('prazdna kresba ' + k);
    if (/NaN|undefined|null|\[object/.test(s + v)) zle.push('zla hodnota v kresbe ' + k);
    if (RE.test(s)) zle.push('emoji v kresbe ' + k);
    if (/#[0-9a-f]{3,8}\b/i.test(s)) zle.push('pevna farba v kresbe ' + k);
    const zas = []; for (const m of (s + v).matchAll(/<(\/?)(g|svg)\b[^>]*?(\/?)>/g)) { if (m[3]) continue; if (m[1]) { if (zas.pop() !== m[2]) zle.push('nezhodne znacky ' + k); } else zas.push(m[2]); }
    if (zas.length) zle.push('neuzavrete znacky ' + k);
    for (const m of s.matchAll(/var\((--[a-z0-9-]+)\)/g)) pouzite.add(m[1]);
    if (!/^<svg class="dv-svg" viewBox="-?\d+ -?\d+ \d+ \d+"/.test(v) || !D.dedinkaKresby.RAMCEK[k]) zle.push('svg bez ramceka ' + k);
  }
  for (const v of pouzite) { if (!den.has(v)) zle.push('premenna ' + v + ' nema dennu hodnotu'); if (v.startsWith('--dv-') && !noc.has(v)) zle.push('premenna ' + v + ' nema nocnu hodnotu'); }
  if (D.dedinkaVec('neexistuje') !== '') zle.push('neznamy kluc');
  if (!D.dedinkaVec('chalupka', { zrkadlo: true }).includes('scale(-1 1)')) zle.push('zrkadlo');
  if (!D.dedinkaVec('chalupka', { farby: { stena: 'coral-l' } }).includes('var(--dv-st-coral)')) zle.push('farba steny'); // 5.2: bledé steny sa kreslia sýtejšou omietkou Dedinky
  { const a = D.dedinkaVec('chalupka', { miesto: 'r2c2' }), b = D.dedinkaVec('chalupka', { miesto: 'r2c3' }), c = D.dedinkaVec('chalupka', { miesto: 'r2c3', farby: { stena: 'sun-l', strecha: 'coral', dvere: 'violet-d' } }); if (a === b) zle.push('domceky na susednych miestach maju rovnake farby'); if (!c.includes('var(--dv-st-sun)') || c.includes('var(--dv-st-teal)')) zle.push('farby dietata maju prednost pred odtienom miesta'); }
  if (D.dedinkaVec('chalupka', { farby: { stena: 'red"><script>' } }).includes('script')) zle.push('nebezpecna farba');
  // voľby prispôsobenia: každá hodnota sa vykreslí platne a hodnoty jednej voľby dávajú aspoň dve rôzne kresby
  const VOLBY = D.dedinkaKresby.VOLBY, volba = D.dedinkaKresby.volba;
  for (const [k, dims] of Object.entries(VOLBY)) {
    if (!kluce.includes(k)) zle.push('volby pre neznamy kluc ' + k);
    for (const [dim, hodnoty] of Object.entries(dims)) {
      const r = new Set(); if (hodnoty.length < 2) zle.push('malo hodnot ' + k + ' ' + dim);
      for (const v of hodnoty) { const s = D.dedinkaVec(k, volba(k, dim, v)); if (!s || /NaN|undefined|null|\[object/.test(s)) zle.push('zla volba ' + k + ' ' + dim + '=' + v); if (/#[0-9a-f]{3,8}\b/i.test(s)) zle.push('pevna farba ' + k + ' ' + dim + '=' + v); r.add(s); }
      if (r.size < 2) zle.push('volba nic nemeni ' + k + ' ' + dim);
    }
  }
  if (zle.length) { console.log('CHYBY dedinka-kresby', zle); process.exit(1); } }
// súkromie: verejné stránky existujú, sú v offline pamäti a nasadia sa; zdieľanie ide cez rodičovskú bránu; zmazanie účtu maže všetky miesta
{ const zle = [], cit = f => fs.readFileSync(path.join(R, f), 'utf8'), sw = cit('sw.js'), hosting = JSON.parse(cit('firebase.json')).hosting.ignore.join(' ');
  for (const f of ['sukromie.html', 'podmienky.html', 'cookies.html', 'licencie.html']) { const s = cit(f); if (!/<main>[^]+<\/main>/.test(s)) zle.push(f + ' bez main'); if (!sw.includes("'" + f + "'")) zle.push(f + ' nie je v sw.js'); if (hosting.includes(f)) zle.push(f + ' sa nenasadí');
    if (s.includes('[DOPLŇ')) console.log('POZOR:', f, 'má nedoplnené údaje [DOPLŇ …], pred nasadením ich treba doplniť'); }
  for (const slovo of ['18/2018', '16 rokov', 'Firebase', 'Zmazať účet', 'Stiahnuť moje údaje', 'odtlačok použitého kódu']) if (!cit('sukromie.html').includes(slovo)) zle.push('v zásadách chýba ' + slovo);
  for (const slovo of ['452/2021', '§ 109', 'localStorage']) if (!cit('cookies.html').includes(slovo)) zle.push('v cookies chýba ' + slovo);
  for (const slovo of ['OpenMoji', 'CC BY-SA 4.0', 'Grandstander', 'Atkinson', 'Open Font License', 'Apache']) if (!cit('licencie.html').includes(slovo)) zle.push('v licenciách chýba ' + slovo);
  if (!html.includes('if (!statPovolene() || !Cloud.deti.length) return;')) zle.push('súhrn o používaní sa posiela bez súhlasu');
  { const m = html.match(/dnes = key\(new Date\(\)\), D = \/(.+?)\/;/); // od 4.5 chýbali spätné lomky, súhrn sa nikdy neodoslal
    if (!m || !new RegExp(m[1]).test('2026-11-27')) zle.push('súhrn o používaní: vzor dátumu nesedí'); }
  if (!html.includes('Pravne.brana(() => { if (navigator.share)')) zle.push('zdieľanie kódu nejde cez rodičovskú bránu');
  for (const m of ["'hra', 'dedinka'", "['rodiny', uid, 'rodic', 'suhlas']", "['statistiky', uid]", "['pokrok', uid]", 'await deleteUser(u)', 'await zmazPriatelov(d.id)']) if (!html.includes(m)) zle.push('zmazanie účtu: chýba ' + m);
  if (zle.length) { console.log('CHYBY sukromie', zle); process.exit(1); } }
// staršie telefóny: lookbehind (?<= (?<! v regulárnom výraze Safari pred iOS 16.4 nepozná, celý skript appky by na ňom spadol
{ const zle = [...html.matchAll(/\(\?<[=!]/g)].map(m => html.slice(m.index - 40, m.index + 20)); if (zle.length) { console.log('CHYBY starsie telefony: lookbehind', zle); process.exit(1); } }
// 10. 12. 2026, pravidlo vlastníka: samy od seba sa hýbu len Múdra a vybrané veci v Dedinke. Každá nekonečná animácia mimo súborov Múdry,
// Dedinky a stromu musí byť vypnutá v styly/80-pokoj-bez-pohybu.css, alebo byť ukazovateľ zo zoznamu nižšie (načítavanie, sprievodca, hra).
{ const P = path.join(__dirname, 'styly'), poradie = [...fs.readFileSync(path.join(__dirname, 'appka.html'), 'utf8').matchAll(/@vloz styly\/([\w.-]+)\*\//g)].map(m => m[1]);
  const pravidla = f => [...fs.readFileSync(path.join(P, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => ({ sel: m[1].trim().split(',').map(s => s.trim().replace(/\s+/g, ' ')), telo: m[2] }));
  const POVOLENE_SUBORY = /^(59-mudra|60-pokoj|60-dedinka|61-dedinka|61b-dedinka|62-dedinka|62b-dedinka|62c-dedinka|70-dizajn|24-domov-strom|72-strom|72b-strom|80-pokoj)/;
  const VYNIMKY = /(\.owl|\.ow-|\.mz-|mudra|dz-sova|brana-owl|\.spr-|\.koliesko|\.uvod-|\.akt-|\.pr-tien|\.pr-kostra|\.citaj\.on|\.hs-cas\.malo|\.bublina|\.vl-dym|\.pl-ruka)/;
  if (!poradie.includes('80-pokoj-bez-pohybu.css') || poradie[poradie.length - 1] !== '80-pokoj-bez-pohybu.css') { console.log('CHYBY pohyb: 80-pokoj-bez-pohybu.css musí byť posledný štýl'); process.exit(1); }
  const vypnute = new Set(pravidla('80-pokoj-bez-pohybu.css').filter(r => /animation:\s*none/.test(r.telo)).flatMap(r => r.sel));
  const zle = [];
  for (const f of poradie) if (!POVOLENE_SUBORY.test(f)) for (const r of pravidla(f))
    if (/animation[^:;]*:[^;]*\binfinite\b/.test(r.telo) || /animation-iteration-count:\s*infinite/.test(r.telo))
      for (const s of r.sel) if (!VYNIMKY.test(s) && !vypnute.has(s) && ![...vypnute].some(v => v.startsWith(s + ':not('))) zle.push(f + ': ' + s);
  if (zle.length) { console.log('CHYBY pohyb: nekonečná animácia mimo Múdry a Dedinky (vypnúť v 80-pokoj-bez-pohybu.css)', zle); process.exit(1); }
  // 5.17: vo veľkej kresbe Dedinky nesmie nič bežať stále (každý snímok by poskladal celú dedinku, sekala aj Múdra). Trieda s nekonečnou animáciou
  // v štýloch scény musí mať v 80-pokoj-bez-pohybu.css vypnutie s predponou .ds; život je v 26b-dedinka-zivot.js vo vlastných vrstvách.
  const posl = s => (s.match(/\.[\w-]+(?=[^.]*$)/) || [s])[0], vyp = new Set([...vypnute].map(posl)), stale = [];
  for (const f of ['60-dedinka-kresby.css', '61-dedinka-scena.css', '61b-dedinka-zivot.css', '62-dedinka-stavanie.css']) for (const r of pravidla(f)) if (/animation[^:;]*:[^;]*\binfinite\b/.test(r.telo)) for (const s of r.sel) if (!vyp.has(posl(s))) stale.push(f + ': ' + s);
  if (stale.length) { console.log('CHYBY pohyb: stála animácia vo veľkej kresbe Dedinky', stale); process.exit(1); }
  // na .ds pri vstupe nesmie platiť všeobecné vysunutie (.anim > * { rise }), výška scény by sa zmerala o pár bodov zle
  if (!pravidla('61-dedinka-scena.css').some(r => r.sel.includes('.anim > .ds:not(.ds-izba)') && /animation:\s*none/.test(r.telo))) { console.log('CHYBY pohyb: scéna Dedinky sa pri vstupe posúva'); process.exit(1); } }
// 5.17: miesta v dedinke majú vlastný vzhľad, veta pre dieťa ich nesmie volať podľa starej farby
{ const kod = html.slice(html.indexOf('var DedStav'), html.indexOf("document.addEventListener('pointerdown', e => { DedStav._xy")).replace(/\/\/ [^\n]*/g, ''); if (!kod || /(žlté|biele) miest/i.test(kod)) { console.log('CHYBY stavanie: veta s farbou miesta'); process.exit(1); } }
// 5.13: v pokoji nesmie vnútri kresby Múdrej bežať nekonečná animácia (prekresľovala stránku 60-krát za sekundu, appka sekala)
{ const css = fs.readFileSync(path.join(__dirname, 'styly', '59-mudra.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const zle = [...css.matchAll(/(\.mz-(?:zije|spi)[^{}]*)\{([^{}]*\binfinite\b[^{}]*)\}/g)].map(m => m[1].trim());
  if (zle.length) { console.log('CHYBY pohyb: stála animácia vnútri Múdrej', zle); process.exit(1); } }
// 5.16: Cesta mesiaca je jedna veľká kresba; stály pohyb v nej ju prekresľoval celú (189 pohybov, 134 % jadra). Hýbať sa smú len prvky mimo kresby (.ct-dych, .ct-iskra)
{ const css = fs.readFileSync(path.join(__dirname, 'styly', '62c-dedinka-cesta-noc.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const zle = [...css.matchAll(/([^{}]+)\{([^{}]*\binfinite\b[^{}]*)\}/g)].map(m => m[1].trim()).filter(x => !/^(\.ct-dych|\.ct-iskra|\.ds-cv-hv)/.test(x));
  if (zle.length || !/\.ct-scena-svg \.dv-dym circle[^{]*\{ animation: none/.test(css)) { console.log('CHYBY pohyb: stála animácia v kresbe Cesty mesiaca', zle); process.exit(1); } }
// 5.17 A3: zlučovanie postupu z dvoch zariadení (Zluc v kod/03): nič sa nestratí, nech sa zmeny stretnú akokoľvek
new Function(src + `
{ const zle = [], ch = t => { if (zle.length < 12) zle.push(t); }, J = JSON.stringify;
  // pokrok dieťaťa
  const z = { meno: 'Ema', vek: 'mladsi', avatar: { vlasy: 'a', oci: 'b' }, body: 100, done: ['t1'], fav: ['t1'], dni: ['2026-12-20'], odznaky: ['o1'], kedy: { t1: '2026-12-20' }, chyby: ['t1:0'], vybrate: [] };
  const k = o => ({ ...Zluc.kopia(z), ...o });
  if (Zluc.rozdiel(z, z) !== null || Zluc.rozdiel(z, k({ avatar: { oci: 'b', vlasy: 'a' } })) !== null) ch('bez zmeny nema byt rozdiel');
  const a = k({ body: 130, done: ['t1', 't2'], dni: ['2026-12-20', '2026-12-22'], kedy: { t1: '2026-12-20', t2: '2026-12-22' }, fav: [] }), b = k({ body: 107, done: ['t1', 't3'], dni: ['2026-12-20', '2026-12-21'], fav: ['t1', 't3'], chyby: [], meno: 'Emka' });
  const ra = Zluc.rozdiel(z, a), rb = Zluc.rozdiel(z, b), x = Zluc.pouzi(Zluc.pouzi(z, ra), rb), y = Zluc.pouzi(Zluc.pouzi(z, rb), ra);
  for (const v of [x, y]) if (v.body !== 137 || J([...v.done].sort()) !== J(['t1', 't2', 't3']) || v.dni.length !== 3 || v.kedy.t2 !== '2026-12-22' || J(v.fav) !== J(['t3']) || v.meno !== 'Emka' || v.chyby.length) ch('dve zariadenia ' + J(v));
  if (ra.nastav.meno !== undefined) ch('nezmenene meno sa posiela');
  { let zn = ''; for (let i = 0; i < 25; i++) zn = Zluc.znacka(zn, 'k.' + i); if (zn.split(' ').length !== 20 || !Zluc.presiel(zn, { i: 'k.24' }) || Zluc.presiel(zn, { i: 'k.2' }) || Zluc.presiel(undefined, { i: 'k.1' }) || Zluc.presiel(zn, null)) ch('znacka zapisu');
    if (Zluc.rozdiel(k({ kedy: { _: 'a b' } }), k({ kedy: { _: 'c' } })) !== null || '_' in Zluc.odtlac(k({ kedy: { _: 'a', t: '2026-01-01' } })).kedy) ch('znacka nie je tema');
    if ('z' in Dedinka.cisti({ ...Dedinka.cisti({}), cesta: { mes: '2026-12', kroky: 5, vzate: [], z: 'a b' } }).cesta) ch('znacka v dedinke'); }
  { const s = k({ body: 60, done: ['t9'], dni: [] }), c1 = Zluc.pouzi(s, Zluc.chyba(a, s)); if (c1.body !== 130 || !['t1', 't2', 't9'].every(q => c1.done.includes(q)) || Zluc.chyba(a, c1) !== null) ch('doplnenie prepisaneho pokroku ' + J(c1)); if (Zluc.chyba(z, a) !== null) ch('novsi pokrok nie je prepisany'); }
  const plne = Array.from({ length: 400 }, (_, i) => key(new Date(2025, 0, 1 + i))), rd = Zluc.rozdiel(k({ dni: plne }), k({ dni: [...plne, '2027-01-01'] }));
  { const v = Zluc.pouzi(k({ dni: plne }), rd); if (v.dni.length !== 400 || v.dni[399] !== '2027-01-01' || v.dni[0] !== plne[1]) ch('400 dni'); }
  // dedinka: nahodne ukony na dvoch zariadeniach od spolocneho zakladu
  let sm = 7; const ri = n => (sm = (sm * 1103515245 + 12345) % 2147483648) % n, D0 = Dedinka.d, I0 = Dedinka.id, st0 = { ...st }, C0 = window.Cloud; window.Cloud = undefined;
  Object.assign(st, { dietaId: 'zluc01', body: 5000, dni: [] });
  const kup = DED_VECI.filter(v => !v.nekupne && v.cena > 0), miesta = Dedinka.kluceMiest().filter(x => /^r[12]c/.test(x)), mam = (d, id) => { Dedinka.id = 'zluc01'; Dedinka.d = d; return Dedinka.vlastni(id); };
  const ukony = (d, n) => { Dedinka.id = 'zluc01'; Dedinka.d = d; for (let i = 0; i < n; i++) { const u = ri(9), b = Object.keys(d.batoh), m = Object.keys(d.miesta), iz = Object.keys(d.izba);
    if (u < 2) Dedinka.kup(kup[ri(kup.length)].id); else if (u < 4 && b.length) { const id = b[ri(b.length)]; if (DED_VEC[id].sk === 'nabytok') Dedinka.polozIzba(id, 's' + (1 + ri(8))); else Dedinka.poloz(id, miesta[ri(miesta.length)]); }
    else if (u === 4 && m.length) Dedinka.odober(m[ri(m.length)]); else if (u === 5 && m.length) Dedinka.presun(m[ri(m.length)], miesta[ri(miesta.length)]); else if (u === 6 && m.length) Dedinka.otoc(m[ri(m.length)]);
    else if (u === 7) Dedinka.krok(1 + ri(60)); else if (u === 8 && d.truhly.cakaju.length) { const t = d.truhly.cakaju[0]; Dedinka.truhlaOtvor(t, Dedinka.truhlaNabidka(t)[0]); }
    if (i % 5 === 4 && iz.length) Dedinka.odoberIzba(iz[ri(iz.length)]); if (i % 7 === 6 && b.length) Dedinka.predaj(b[0]); } return Dedinka.cisti(Zluc.kopia(d)); };
  for (let i = 0; i < 400; i++) {
    const Z = ukony(Object.assign(Dedinka.zalozNovy(0), { zem: 2, dar: 5000, truhly: { temy: 0, cakaju: ["drevo", "zlato", "drevo"], otv: 0, stupen: 0 } }), 20), L = ukony(Zluc.kopia(Z), ri(20)), R = ukony(Zluc.kopia(Z), ri(20)), V = Zluc.dedinka(Z, L, R), W = Zluc.dedinka(Z, R, L);
    let vrat = 0;
    for (const v of DED_VECI) { const n = Math.max(0, mam(L, v.id) + mam(R, v.id) - mam(Z, v.id)), m = mam(V, v.id), dvaRaz = !v.viac && mam(L, v.id) > mam(Z, v.id) && mam(R, v.id) > mam(Z, v.id);
      if (m !== (dvaRaz ? 1 : n)) ch('pocet kusov ' + v.id + ' ' + [mam(Z, v.id), mam(L, v.id), mam(R, v.id), m]); if (m !== mam(W, v.id)) ch('zalezi na poradi ' + v.id); if (dvaRaz) vrat += v.cena; }
    if (V.minute > Math.max(0, L.minute + R.minute - Z.minute) || V.minute < L.minute + R.minute - Z.minute - vrat || V.minute !== W.minute) ch('minute ' + [Z.minute, L.minute, R.minute, V.minute]);
    if (V.dar !== L.dar + R.dar - Z.dar || V.start !== Z.start) ch('dar');
    if (V.cesta.kroky < Math.max(L.cesta.kroky, R.cesta.kroky)) ch('kroky'); if (V.truhly.otv !== L.truhly.otv + R.truhly.otv - Z.truhly.otv) ch('truhly');
    const plneM = {}; for (const m of Object.keys(V.miesta)) { const q = DED_KLUC.exec(m), s = DED_VEC[V.miesta[m][0]].sirka === 2 ? [m, 'r' + q[1] + 'c' + (+q[2] + 1)] : [m]; for (const c of s) { if (plneM[c]) ch('dve veci na mieste ' + c); plneM[c] = 1; } }
    if (Object.values(V.batoh).some(n => !(n > 0)) || J(Dedinka.cisti(V)) !== J(V)) ch('neplatna dedinka');
    { const M = Zluc.dedinka(Zluc.spolocne(L, R), L, R); for (const v of DED_VECI) if (mam(M, v.id) !== Math.max(mam(L, v.id), mam(R, v.id))) ch('prepisana dedinka: kusy ' + v.id + ' ' + [mam(L, v.id), mam(R, v.id), mam(M, v.id)]);
      if (M.minute !== Math.max(L.minute, R.minute) || M.dar !== Math.max(L.dar, R.dar) || M.truhly.otv !== Math.max(L.truhly.otv, R.truhly.otv) || M.cesta.kroky !== Math.max(L.cesta.kroky, R.cesta.kroky)) ch('prepisana dedinka: sucty');
      if (Zluc.prepisana(L, V) || Zluc.prepisana(Z, L) || (R.cesta.kroky < L.cesta.kroky && !Zluc.prepisana(L, R))) ch('prepisana'); }
    const poradie = d => { const f = q => q && typeof q === 'object' && !Array.isArray(q) ? Object.fromEntries(Object.keys(q).sort().map(n => [n, f(q[n])])) : q; return J(f(d)); };
    if (poradie(Zluc.dedinka(Z, L, Z)) !== poradie(L)) ch('zmena len u mna sa ma zachovat cela ' + poradie(Zluc.dedinka(Z, L, Z)) + poradie(L)); if (poradie(Zluc.dedinka(Z, Z, R)) !== poradie(R)) ch('zmena len v cloude sa ma zachovat cela');
  }
  { const Z = Dedinka.zalozNovy(0); Z.cesta.mes = '2026-11'; Z.cesta.kroky = 100; Z.truhly.temy = 1; Z.truhly.cakaju = []; const L = Zluc.kopia(Z), R = Zluc.kopia(Z);
    L.cesta.kroky = 130; L.cesta.vzate = [1]; L.truhly.temy = 2; R.cesta = { mes: '2026-12', kroky: 10, vzate: [], min: { '2026-11': { s: 100, v: [] } } }; R.truhly.temy = 2; const V = Zluc.dedinka(Z, L, R);
    if (V.cesta.mes !== '2026-12' || V.cesta.kroky !== 10 || V.cesta.min['2026-11'].s !== 130 || J(V.cesta.min['2026-11'].v) !== '[1]') ch('mesiace cesty ' + J(V.cesta));
    if (V.truhly.temy !== 3 || J(V.truhly.cakaju) !== '["drevo"]') ch('trojka tem spocitana z dvoch zariadeni ' + J(V.truhly)); }
  // ta ista tema dna na dvoch zariadeniach v ten isty den: jedna tema, jedna truhlicka, jeden krok ulohy
  { const Z = Dedinka.zalozNovy(0); Z.truhly.temy = 2; Z.truhly.cakaju = []; Z.truhly.den = '2026-12-24'; Z.cesta.ul = { t: '2026-12-21', p: { temy3: 1 }, h: [], hry: [] }; const L = Zluc.kopia(Z), R = Zluc.kopia(Z);
    for (const d of [L, R]) { d.truhly.temy = 3; d.truhly.den = '2026-12-25'; d.truhly.cakaju = ['drevo']; d.cesta.ul.p.temy3 = 2; } let V = Zluc.dedinka(Z, L, R);
    if (V.truhly.temy !== 3 || J(V.truhly.cakaju) !== '["drevo"]' || V.cesta.ul.p.temy3 !== 2 || V.cesta.ul.h.length) ch('tema dna v ten isty den dvakrat ' + J(V.truhly) + J(V.cesta.ul));
    L.truhly.cakaju = []; L.truhly.otv++; V = Zluc.dedinka(Z, L, R); if (V.truhly.cakaju.length || V.truhly.otv !== L.truhly.otv) ch('uz otvorena truhlicka sa vratila ' + J(V.truhly));
    R.truhly.den = '2026-12-26'; R.truhly.cakaju = ['drevo']; L.truhly.den = '2026-12-25'; if (Zluc.dedinka(Z, L, R).truhly.temy !== 4) ch('tema dna v dvoch roznych dnoch'); }
  // Rezim do auta: tema dna do truhlicky len vypocuta cela, raz za den; hlaska o ulohe pocka na koniec jazdy
  { const zal = { d: Dedinka.d, id: Dedinka.id, dieta: st.dietaId, st: ['done', 'dni', 'kedy', 'body', 'odznaky'].map(k => [k, Zluc.kopia(st[k])]) }, uloz = Dedinka.uloz, T0 = temaDna(), hl = DedCesta.ulohaHotova, videne = []; Dedinka.uloz = () => {}; DedCesta.ulohaHotova = x => videne.push(x.id);
    const D = Dedinka.zalozNovy(0); D.truhly.temy = 2; D.truhly.cakaju = []; delete D.truhly.den; Dedinka.d = D; Dedinka.id = st.dietaId; const zisk = Dedinka.ziskaj(); st.done = st.done.filter(x => x !== T0.id); delete st.kedy[T0.id]; st.dni = st.dni.filter(x => x !== key(new Date()));
    if (!zisk) ch('auto: skuska nema dedinku'); else { zisk.truhly.temy = 2; zisk.truhly.cakaju = []; delete zisk.truhly.den; const s = Dedinka.ulohaStav(zisk); s.p.temy3 = 2; s.h = s.h.filter(x => x !== 'temy3');
      dokonciAuto(T0, false); if (zisk.truhly.temy !== 2) ch('auto: preskocena tema sa zaratala');
      dokonciAuto(T.find(x => x.id !== T0.id), true); if (zisk.truhly.temy !== 2) ch('auto: ina tema sa zaratala');
      dokonciAuto(T0, true); if (zisk.truhly.temy !== 3 || J(zisk.truhly.cakaju) !== '["drevo"]') ch('auto: vypocuta tema dna sa nezaratala ' + J(zisk.truhly));
      if (videne.length || poJazde.length !== 1) ch('auto: hlaska pocas jazdy ' + videne); dokonciAuto(T0, true); Dedinka.temaDna(); if (zisk.truhly.temy !== 3 || zisk.truhly.cakaju.length !== 1) ch('auto: tema dna dvakrat');
      st.auto = null; Auto.stop(false); if (poJazde.length) ch('auto: hlaska ostala visiet'); }
    Dedinka.uloz = uloz; DedCesta.ulohaHotova = hl; Dedinka.d = zal.d; Dedinka.id = zal.id; for (const [k, v] of zal.st) st[k] = v; }
  // pamat zariadenia je plna alebo vypnuta: hodnota plati aspon do zatvorenia
  { const p = localStorage.setItem; localStorage.setItem = () => { throw new Error('QuotaExceededError'); }; S.set('skuska517', { a: 1 }); if ((S.get('skuska517', null) || {}).a !== 1) ch('plna pamat'); localStorage.setItem = p; S.set('skuska517', { a: 2 }); if (S.get('skuska517', null).a !== 2 || Object.keys(S.mem).length) ch('pamat po uvolneni'); localStorage.removeItem('svet3:skuska517'); }
  Object.assign(st, st0); Dedinka.d = D0; Dedinka.id = I0; window.Cloud = C0;
  if (zle.length) { console.log('CHYBY zlucovanie', zle); process.exit(1); } }`)();
// 5.17 A1
// tlačidlo Späť a Escape: každé okno appky (role dialog) pozná Spat.OKNA a jeho zatváracie tlačidlo v kóde naozaj je
{ const zle = [], K = path.join(__dirname, 'kod'), kod = Object.fromEntries(fs.readdirSync(K).map(f => [f, fs.readFileSync(path.join(K, f), 'utf8')])), vsetko = Object.values(kod).join('\n');
  const m = kod['22-zaklad-udalosti.js'].match(/^const Spat = \{[\s\S]*?^\};/m), prvky = [];
  const st = { faza: 'appka', view: 'domov', dietaId: 'd1' }, Sprievodca = { el: null, zavri() { this.el = null; kroky.push('spr'); } }, DedScena = { menu: false, menuPrepni(v) { this.menu = v; kroky.push('menu'); } }, kroky = [], Prechod = { bezi: false };
  const go = v => { st.view = v; kroky.push('go ' + v); };
  // falošné prvky: sel = výbery, ktorým vyhovujú; okno má zIndex a vnútri tlačidlo
  const prvok = (sel, o = {}) => ({ sel, z: 0, trieda: '', dataset: {}, disabled: false, getClientRects: () => [1], classList: { contains: x => x === o.trieda }, matches(v) { return v.split(',').some(x => sel.includes(x.trim())); }, querySelectorAll: v => (o.deti || []).filter(d => d.matches(v)), click() { kroky.push(sel[0]); if (o.po) o.po(); }, ...o });
  const document = { querySelectorAll: v => prvky.filter(p => p.matches(v)) }, getComputedStyle = el => ({ zIndex: el.z, visibility: 'visible' });
  if (!m) zle.push('chýba Spat'); else {
    const Spat = new Function('document', 'getComputedStyle', 'st', 'Sprievodca', 'DedScena', 'go', 'Prechod', m[0].replace('const Spat =', 'return'))(document, getComputedStyle, st, Sprievodca, DedScena, go, Prechod);
    for (const f in kod) for (const x of kod[f].matchAll(/el\.className = '([^']+)'[^;]*;\s*el\.setAttribute\('role', 'dialog'\)/g)) if (!x[1].split(' ').some(t => t === 'spr' || Spat.OKNA.some(o => o[0] === '.' + t))) zle.push('okno ' + x[1] + ' v ' + f + ' nemá Späť');
    for (const [o, tl] of Spat.OKNA) for (const a of tl.matchAll(/\[(data-[\w-]+)/g)) if (!vsetko.replace(m[0], '').includes(a[1])) zle.push(o + ': tlačidlo ' + a[1] + ' neexistuje');
    const cakaj = (n, vysl, co) => { kroky.length = 0; const r = Spat.krok(); if (r !== vysl || kroky.join() !== co) zle.push('Späť, ' + n + ': ' + r + ' ' + kroky.join()); };
    cakaj('Domov', false, '');
    prvky.push(prvok(['.okruh-vyber'], { z: 90, deti: [prvok(['[data-okruh-zavri]'])] }), prvok(['.strom-okno'], { z: 80, deti: [prvok(['[data-strom-zavri]'])] }));
    cakaj('okruh nad stromom', true, '[data-okruh-zavri]'); prvky[0].classList = { contains: x => x === 'pryc' }; cakaj('zatvárajúce sa okno sa preskočí', true, '[data-strom-zavri]');
    Sprievodca.el = {}; cakaj('sprievodca nad stromom', true, 'spr'); prvky.length = 0;
    prvky.push(prvok(['.rodic-okno'], { z: 54 })); cakaj('povinný účet rodiča', true, ''); prvky.length = 0;
    st.view = 'ja'; Prechod.bezi = true; cakaj('počas obláčikov', true, ''); Prechod.bezi = false; cakaj('Ja', true, 'go domov'); st.faza = 'rodic'; prvky.push(prvok(['[data-rp-vyber]'])); cakaj('panel rodiča', true, '[data-rp-vyber]'); prvky.length = 0;
    st.faza = 'vyber'; prvky.push(prvok(['[data-dieta]'], { dataset: { dieta: 'd2' } }), prvok(['[data-dieta]', 'x'], { dataset: { dieta: 'd1' }, click() { kroky.push('d1'); } })); cakaj('výber detí', true, 'd1');
    st.dietaId = null; cakaj('výber detí po prihlásení', false, ''); prvky.length = 0; st.faza = 'prihlasenie'; cakaj('úvod prihlásenia', false, ''); }
  // rýchle druhé ťuknutie na tom istom mieste po zmene obrazovky sa zahodí, na tej istej obrazovke a inde nie
  const md = kod['22-zaklad-udalosti.js'].match(/^const Dvojtuk = \{[\s\S]*?^\};/m);
  if (!md) zle.push('chýba Dvojtuk'); else { const s2 = { faza: 'appka', view: 'domov', flow: {} }, D = new Function('st', 'Spat', md[0].replace('const Dvojtuk =', 'return'))(s2, { okno: () => null });
    const d = (n, v, x, y, cas) => { if (D.druhe(x, y, cas) !== v) zle.push('dvojité ťuknutie: ' + n); };
    d('prvé', false, 20, 30, 1000); d('tá istá obrazovka', false, 20, 30, 1080); s2.flow = null; d('po zmene obrazovky', true, 21, 30, 1160); d('po zmene inde', false, 200, 600, 1200); s2.view = 'ja'; d('neskôr', false, 200, 600, 1600); }
  if (!/f\.dalejO/.test(vsetko)) zle.push('Ďalej v téme nemá poistku proti dvojitému ťuknutiu');
  // sprievodca: vec v zbalenom riadku karty Ja musí mať otv, inak svieti na prázdne miesto
  for (const x of vsetko.matchAll(/\{ v: 'ja',[^\n]*(?:plocha-karta|\[data-deti\])[^\n]*/g)) if (!x[0].includes("otv: 'rodina'")) zle.push('sprievodca neotvorí riadok: ' + x[0].slice(0, 80));
  const ico = fs.existsSync(path.join(R, 'favicon.ico')) && fs.readFileSync(path.join(R, 'favicon.ico')); if (!ico || ico.readUInt16LE(2) !== 1 || ico.readUInt16LE(4) < 1) zle.push('favicon.ico chýba alebo nie je ikona');
  if (zle.length) { console.log('CHYBY 5.17 A1', zle); process.exit(1); } }
// 5.17 A4
new Function(src + `
(() => { const zle = [];
  if (!skrytaSprava({ x: NEVH_SLITE[0] }, false) || skrytaSprava({ x: NEVH_SLITE[0] }, true) || skrytaSprava({ x: 'Ahoj, ako sa máš?' }, false) || skrytaSprava({ k: 'ahoj' }, false)) zle.push('filter prijatej správy');
  if (spravaObsah({ x: '<b>a</b>' }, false).includes('<b>a')) zle.push('text správy sa vkladá ako HTML');
  const C0 = window.Cloud, s0 = { ...st }; window.Cloud = { rodic: { profil: { meno: 'R' } }, deti: [], pouzivatel: { email: 'a@b.sk' } };
  Rodic.chod = () => {}; Rodic.odomkni(); Rodic.do = Date.now() + 5000; const d = Rodic.do; RodicPanel.views.rodic(); if (Rodic.do !== d) zle.push('prekreslenie panela predĺžilo čas do zamknutia');
  Rodic.do = Date.now() - 1; if (RodicPanel.views.rodic() !== '' || Rodic.odomknute) zle.push('panel sa po čase nezamkol');
  Rodic.zamkni(); window.Cloud = C0; Object.assign(st, s0);
  if (zle.length) { console.log('CHYBY 5.17 A4', zle); process.exit(1); } })()`)();
// 5.17 A5: okná sa zatvárajú animáciou (prechod by nástupná animácia s `both` prebila), pri obmedzenom pohybe nič nečaká na vypnutú animáciu
{ const zle = [], P = path.join(__dirname, 'styly'), css = Object.fromEntries(fs.readdirSync(P).filter(f => f.endsWith('.css')).map(f => [f, fs.readFileSync(path.join(P, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')])), vsetko = Object.values(css).join('\n');
  if (!/\.toast \{[^}]*pointer-events: none/.test(css['01-zaklad.css'])) zle.push('bublina so správou chytá ťuknutia');
  for (const o of ['strom-okno', 'okruh-okno']) if (!new RegExp('\\.' + o + '\\.pryc \\{[^}]*animation: zavojOut').test(vsetko)) zle.push('okno sa nezatvára animáciou: ' + o);
  if (!/@keyframes zavojOut/.test(vsetko)) zle.push('chýba zavojOut');
  const red = vsetko.match(/:is\(([^)]*)\)\.pryc \{ opacity: 0; \}/); for (const o of ['.oslava', '.os-stredna', '.novinky', '.strom-okno', '.okruh-okno', '.spr', '.akt']) if (!red || !red[1].split(',').map(x => x.trim()).includes(o)) zle.push('pri obmedzenom pohybe ostane zatvorené okno visieť: ' + o);
  if (!/prefers-reduced-motion: reduce\) \{ \.pr-neskoro \{ animation: prNeskoro[^}]*!important/.test(css['60-pokoj.css'])) zle.push('dôvod dlhého načítavania sa pri obmedzenom pohybe neukáže');
  if (/max-height: 460px\) \{\s*\.dm-nalepky, \.dm-vety \{ display: none/.test(css['54-priatelia.css'])) zle.push('rozhovor na šírku telefónu nemá čím odpovedať');
  if (!/max-height: 520px\) and \(orientation: landscape\) \{\s*\.hra \.luka/.test(css['74-hry-rozlozenie.css'])) zle.push('krtkovia sa na šírku telefónu nezmestia');
  if (!/\.hadaj-obr:has\(~ \.hadaj-moz > :nth-child\(4\)\)/.test(css['13-hry-dalsie.css'])) zle.push('Hádaj tému: štvrtá odpoveď je na tablete naležato pod okrajom');
  if (!/h\.id === 'sova' && !h\.beh && !h\.hotovo\) Hra\.sovaKresli/.test(fs.readFileSync(path.join(__dirname, 'kod', '09-hry.js'), 'utf8'))) zle.push('Lietajúca sova sa pred štartom po otočení neprekreslí');
  { const k05 = fs.readFileSync(path.join(__dirname, 'kod', '05-oslavy-odznaky-odmeny.js'), 'utf8'); if (!/!h\.animate \|\| document\.hidden/.test(k05) || !/k - \+\+prislo/.test(k05)) zle.push('hviezdičky zo skrytej karty dopadnú po návrate naraz'); }
  if (zle.length) { console.log('CHYBY 5.17 A5', zle); process.exit(1); } }
// 5.17 A2: hry, kvízy, angličtina, hlas a Režim do auta
{ let cas = 0, por = 0; const rad = new Map(), nast = (fn, ms, op) => { rad.set(++por, { fn, na: cas + (ms || 0), op }); return por; }, zrus = i => rad.delete(i);
  const tik = ms => { const do_ = cas + ms; for (;;) { const [i, x] = [...rad].filter(([, y]) => y.na <= do_).sort((a, b) => a[1].na - b[1].na)[0] || []; if (!x) break; cas = Math.max(cas, x.na); if (x.op) x.na = cas + x.op; else rad.delete(i); x.fn(); } cas = do_; };
  const TTS = { druh: 'ok', speaking: false, pending: false, reci: 0, getVoices: () => [], cancel() { this.speaking = false; }, addEventListener() {},
    speak(u) { this.reci++; if (this.druh === 'chyba') nast(() => u.onerror && u.onerror({ error: 'synthesis-failed' }), 5); if (this.druh === 'ok') nast(() => { if (u.onstart) u.onstart(); nast(() => u.onend && u.onend(), 50); }, 5); } };
  const okno = global.window; global.window = { ...okno, Cloud: null, speechSynthesis: TTS };
  try { new Function('setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'speechSynthesis', 'SpeechSynthesisUtterance', 'tik', src + `
{ const zle = [], ok = (v, t) => { if (!v) zle.push(t); };
  // tá istá slovná hra nesmie byť hotová hneď na začiatku (opakované písmená)
  st.vek = 'starsi'; for (let i = 0; i < 400; i++) for (const k of KV_HRY.slovo(false)) ok(k.moz.map(m => m.z).join() !== k.sprav.join(), 'slovo je poskladané hneď: ' + k.sprav.join(''));
  // I alebo Y?: slovo, ktoré platí s oboma písmenami, sa nedá pýtať; pravopis známych chýb
  { const holé = w => w.replace(/[{}]/g, ''), ine = { i: 'y', y: 'i', í: 'ý', ý: 'í' }, vs = YPS_SL.flatMap(z => [...z.y, ...z.i]), V = new Set([...vs.map(holé), 'být', 'biť', 'byť', 'byt', 'bit', 'vyť', 'viť', 'výr', 'vír', 'my', 'mi', 'lyže', 'liže', 'ryť', 'riť']);
    for (const w of vs) ok(!V.has(w.replace(/\\{(.)\\}/, (x, p) => ine[p])), 'dvojznačné slovo ' + w);
    for (const w of ['citrón', 'cibuľa', 'nábytok', 'pýcha']) ok(vs.map(holé).includes(w), 'chýba ' + w); for (const z of YPS_SL) ok(z.y.length >= 4 && z.i.length >= 4, 'málo slov I/Y'); }
  // Kto sa skryl?: „Nájdi všetky:“ sa pojí s tvarom psíky, nie psíkov
  for (const k in SKR_MENA) ok(!/ov$/.test(SKR_MENA[k][1]), 'skryté: zlý tvar ' + SKR_MENA[k][1]);
  // Cestička: po pokazenom pláne a rýchlom Choď sa Múdra uprostred cesty nevráti na štart
  { st.hra = Hra51.novy('cesticka', false); const h = st.hra; Object.assign(h, { faza: 'hra', i: 0, uroven: 2 }); const m = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    h.kola = [{ n: 4, m, s: [0, 0], g: [3, 0], hv: null, plan: true, min: false, opt: 3 }]; h.plan = ['p']; h.poz = [0, 0]; h.hv = true;
    HRY51.cesticka.klik(h, { h51: 'chod' }); tik(300 + 380 + 10); ok(!h.ide && h.chyba, 'cestička: plán sa mal pokaziť'); h.plan = ['p', 'p', 'p']; HRY51.cesticka.klik(h, { h51: 'chod' }); tik(300 + 380 + 60); ok(h.poz[0] === 2, 'cestička: Múdra skočila na štart uprostred cesty ' + h.poz); tik(800); ok(h.odp && h.poz[0] === 3, 'cestička: nedošla'); Hra.zrus(); tik(3000); ok(!st.hra, 'cestička: časovač po odchode'); }
  // angličtina: v možnostiach nie sú dva preklady, ktoré by mohli byť obidva správne; medzera má preklad
  for (const vek of ['mladsi', 'starsi']) { st.vek = vek; for (let d = 0; d < 700; d++) for (const o of Ang.otazky(20000 + d)) { const naj = x => ANG_SLOVA.find(w => w.en === x || w.sk === x), s = naj(o.o[o.s]);
    if (o.t === 'Čo znamená veta') continue; o.o.forEach((x, i) => { const w = naj(x); if (i !== o.s && s && w) ok(!Ang.podobne(w, s), 'angličtina: dve možné odpovede ' + o.slovo + ' ' + o.o.join('/')); });
    if (o.slovo.includes('_____')) ok(/^Doplň chýbajúce slovo: ./.test(o.t), 'angličtina: medzera bez prekladu'); } }
  // prestávka kvízu nikdy nie je dlhšia ako má (posunuté hodiny) a po čase skončí
  for (const d of Object.keys(KVIZY)) { kvizZamkni(d); ok(kvizMinuty(d) === KVIZY[d].min, 'prestávka ' + d); S.set(kvizKluc(d), Date.now() + 3 * 864e5); ok(kvizMinuty(d) === 0, 'prestávka po posunutí hodín ' + d); S.set(kvizKluc(d), Date.now() - 1000); ok(kvizMinuty(d) === 0, 'prestávka neskončila ' + d); S.del ? S.del(kvizKluc(d)) : S.set(kvizKluc(d), 0); }
  for (let i = 0; i < 60; i++) for (const d of ['', 'tazky', 'vyzva']) { startKviz(d); const q = st.flow.kroky.filter(k => k.t === 'q').map(k => k.q.q); ok(new Set(q).size === q.length && q.length === (d === 'vyzva' ? 10 : d ? 8 : 5), 'kvíz má otázku dvakrát ' + d); } st.flow = null;
  // radová číslovka vetu nekončí
  ok(vetyZ('Bolo to 17. novembra 1989. V 19. storočí nie. Koniec v roku 1868. Svietil.').length === 4, 'vety: radová číslovka'); ok(vetyZ('Ahoj! Ako? Tak.').length === 3, 'vety');
  // hlas: po dočítaní, chybe aj tichu tlačidlo zhasne; koniec staršieho čítania nezhasne novšie
  { const bol = document.querySelectorAll; let sel = ''; document.querySelectorAll = s => { sel = s; return []; };
    Nahravky.zoznam = null; Hlas.citaj('Skúška hlasu.'); ok(Hlas.hovori, 'hlas nezačal'); tik(200); ok(!Hlas.hovori && sel.includes('.citaj.on'), 'hlas: tlačidlo po dočítaní svieti');
    speechSynthesis.druh = 'ticho'; Hlas.citaj('Skúška hlasu.'); tik(200); ok(Hlas.hovori, 'hlas: skončil priskoro'); tik(30000); ok(!Hlas.hovori, 'hlas: bez udalostí neskončí');
    speechSynthesis.druh = 'chyba'; Hlas.citaj('Skúška hlasu.'); tik(200); ok(!Hlas.hovori, 'hlas: chyba'); speechSynthesis.druh = 'ok'; document.querySelectorAll = bol; }
  // Režim do auta: s hlasom prejde celý, bez hlasu sa sám nepreskáče po hviezdy a v pozadí nespustí ďalšiu tému
  const T0 = TV().find(t => !st.done.includes(t.id)).id; S.set('auto-pokracovat', true);
  for (const druh of ['chyba', 'ticho']) { speechSynthesis.druh = druh; Auto.start(T0); tik(600000); ok(st.auto && st.auto.stav === 'rucne' && st.auto.tid === T0 && !st.done.includes(T0), 'auto: ' + druh + ' preskákal tému'); Auto.stop(false); }
  speechSynthesis.druh = 'ok'; Auto.start(T0); const a = st.auto; for (let i = 0; i < 400 && a.stav !== 'koniec'; i++) tik(1000); ok(a.stav === 'koniec' && st.done.includes(T0), 'auto: neprešiel do konca');
  document.hidden = true; tik(60000); ok(st.auto === a, 'auto: ďalšia téma sa spustila v pozadí'); document.hidden = false; tik(20000); ok(st.auto && st.auto !== a, 'auto: po návrate nepokračuje'); Auto.ovladaj('pauza'); { const k = st.auto.k; tik(60000); ok(st.auto.k === k, 'auto: pauza nestojí'); } Auto.stop(false); const r = speechSynthesis.reci; tik(60000); ok(!st.auto && speechSynthesis.reci === r, 'auto: hovorí aj po zastavení');
  if (zle.length) { console.log('CHYBY 5.17 A2', [...new Set(zle)].slice(0, 20)); process.exit(1); } }`)(nast, zrus, (fn, ms) => nast(fn, ms, ms), zrus, TTS, class { constructor(t) { this.text = t; } }, tik); } finally { global.window = okno; } }
// 5.17 postup v účte: misie, angličtina a rekordy hier z viacerých zariadení (Postup v kod/17b, Zluc v kod/03)
new Function(src + `
{ const zle = [], ok = (c, t) => { if (!c && zle.length < 15) zle.push(t); }, J = Zluc.kan, D = '2026-12-25', P = o => Postup.cisti({ ...Postup.prazdny(), ...o });
  // všetko, čo appka pozná, prejde čistením a limitmi z pravidiel
  const vsetko = P({ mis: { hot: Object.fromEntries(MISIE.map(m => [m.id, D])), den: D, dnes: MISIE[0].id }, skup: Object.fromEntries(Object.keys(ANG_SKUPINY).map(g => [g, { n: 3, ch: 0 }])), hry: Object.fromEntries(Postup.hry().map(h => [h, 7])) });
  ok(Object.keys(vsetko.mis.hot).length === MISIE.length && Object.keys(vsetko.skup).length === Object.keys(ANG_SKUPINY).length && Object.keys(vsetko.hry).length === Postup.hry().length && HRY.length >= Object.keys(HRY51).length, 'niečo sa pri čistení stratilo');
  ok(J(Postup.cisti(vsetko)) === J(vsetko) && J(Postup.cisti(null)) === J(Postup.prazdny()) && J(Postup.cisti({ mis: 5, ang: [], hry: { a: 'x', '../': 3 }, poc: -4, mu: 9 })) === J(P({ mu: 3 })), 'poškodený stav');
  // dve zariadenia: poradie nerozhoduje, opakovanie nič nepridá
  const z = P({ mis: { hot: { a1: '2026-12-20' }, den: '2026-12-20', dnes: 'a1' }, mu: 1, ang: { dni: { '2026-12-20': 2 }, den: '2026-12-20' }, skup: { farby: { n: 2, ch: 1 } }, hry: { pexeso: 12, sova: 5 }, ur: { tangram: 2 }, poc: 10 });
  const a = P({ ...z, mis: { hot: { a1: '2026-12-20', b1: D }, den: D, dnes: 'b1' }, ang: { dni: { '2026-12-20': 2, [D]: 1 }, den: D }, skup: { farby: { n: 3, ch: 0 } }, hry: { pexeso: 9, sova: 5, krtko: 4 }, ur: { tangram: 3 }, poc: 13 });
  const b = P({ ...z, mis: { hot: { a1: '2026-12-20', c1: D }, den: D, dnes: 'c1' }, mu: 3, ang: { dni: { '2026-12-20': 2, [D]: 0 }, den: D }, skup: { farby: { n: 4, ch: 2 }, telo: { n: 1, ch: 0 } }, hry: { pexeso: 10, sova: 8 }, poc: 12 });
  const x = Zluc.postup(z, b, Zluc.postup(z, a, z)), y = Zluc.postup(z, a, Zluc.postup(z, b, z));
  for (const v of [x, y]) ok(Object.keys(v.mis.hot).length === 3 && v.mu === 3 && v.ang.dni[D] === 0 && v.skup.farby.n === 5 && v.skup.telo.n === 1 && v.hry.pexeso === 9 && v.hry.sova === 8 && v.hry.krtko === 4 && v.ur.tangram === 3 && v.poc === 15, 'dve zariadenia ' + J(v));
  ok(J(Zluc.postup(a, a, x)) === J(x), 'opakovanie niečo zmenilo');
  // to isté proti stavu zariadenia: prevzatie pridá, nič neuberie, druhé dieťa sa nedotkne; staré tvary (bez skup, misia bez dňa) sa nestratia
  const d0 = localStorage.d; localStorage.d = {}; S.mem = {}; S.set('misie-d1', { hotove: { [MISIE[0].id]: { t: MISIE[0].t }, [MISIE[1].id]: { kedy: D, t: MISIE[1].t } }, bodyDen: '2026-12-24' }); S.set('ang-d1', { dni: { '2026-12-24': { ch: 1 } }, bodyDen: '2026-12-24', bezChyby: 4 }); S.set('hra-pexeso-d1', 14); S.set('hry-pocet-d1', 3); S.set('hra-pexeso-d2', 6);
  const s1 = Postup.stav('d1'); ok(Object.keys(s1.mis.hot).length === 2 && s1.mis.hot[MISIE[0].id] === '2026-12-24' && s1.hry.pexeso === 14 && s1.poc === 3 && J(s1.skup) === '{}', 'staré tvary ' + J(s1));
  ok(Postup.prevezmi('d1', P({ mis: { hot: { [MISIE[2].id]: D }, den: D, dnes: MISIE[2].id }, ang: { dni: { [D]: 0 }, den: D }, hry: { pexeso: 20, sova: 6 }, ur: { tangram: 4 }, poc: 2 })) === true, 'prevzatie nič nezmenilo');
  { const m = S.get('misie-d1'), g = S.get('ang-d1'); ok(Object.keys(m.hotove).length === 3 && m.hotove[MISIE[2].id].t === MISIE[2].t && m.bodyDen === D && g.bezChyby === 4 && g.dni[D].ch === 0 && g.bodyDen === D && S.get('hra-pexeso-d1') === 14 && S.get('hra-sova-d1') === 6 && S.get('hra51-ur-tangram-d1') === 4 && S.get('hry-pocet-d1') === 3 && S.get('hra-pexeso-d2') === 6 && S.get('hra-sova-d2', null) === null, 'prevzatie z účtu'); }
  ok(Postup.prevezmi('d1', Postup.stav('d1')) === false, 'prevzatie toho istého'); localStorage.d = d0;
  // odmena za ten istý deň: platí najvyššia a len raz, nech sa zápisy stretnú v akomkoľvek poradí a koľkokrát chcú
  for (const [p, q] of [[10, 14], [14, 10], [12, 12]]) { const k = 'm' + D, A = { [k]: 'x.1:' + p }, B = { [k]: 'y.1:' + q }, h1 = Zluc.odmeny({}, A), h2 = Zluc.odmeny(h1, B);
    ok(p - Zluc.navyse(A, h1) + q - Zluc.navyse(B, h2) === Math.max(p, q) && J(Zluc.odmeny(h2, B)) === J(h2) && Zluc.navyse(B, Zluc.odmeny(h2, B)) === Zluc.navyse(B, h2) && Zluc.navyse(A, h2) === 0, 'odmena ' + p + '/' + q); }
  ok(Zluc.navyse({ ['m' + D]: 'x.1:10', ['a' + D]: 'x.2:8' }, Zluc.odmeny({ ['m2026-12-24']: 'y.1:10' }, { ['m' + D]: 'x.1:10', ['a' + D]: 'x.2:8' })) === 0, 'iný deň alebo druh sa neuberá');
  ok(J(Zluc.odmenyBez({ m1: 'x.1:5 x.2:6', a1: 'x.3:8' }, { m1: 'x.1:5' })) === J({ m1: 'x.2:6', a1: 'x.3:8' }), 'zvyšok odmien');
  if (zle.length) { console.log('CHYBY 5.17 postup v účte', zle); process.exit(1); } }`)();
// 5.17 písanie: prepínač voľného písania (10, rodic-panel.js), rozhovor (13, 19), zápis do cloudu (31)
new Function(src + `
{ const zle = [], ok = (c, t) => { if (!c) zle.push(t); }, bol = { C: window.Cloud, st: { ...st }, chod: Rodic.chod, toast, q: document.querySelector };
  const vola = [], tst = [], So = { pid: 'd1', nacitane: true, overene: true, zapnute: true, profil: { kod: 'SOVA-K7M2', zapnute: true }, ziadosti: [], priatelia: { f1: true, f2: true }, spravy: {}, citane: {},
    profily: { f1: { meno: '<b>Ema</b>', avatar: {}, zapnute: true }, f2: { meno: 'Boris', avatar: {}, zapnute: true } }, pisanie: (id, v) => { vola.push([id, v]); return { then: () => {} }; } };
  window.Cloud = { soc: So, rodic: { profil: { pin: 1 } }, deti: [], dieta: () => null }; Object.assign(st, { dietaId: 'd1', meno: 'Anka', faza: 'rodicDieta', rodicDieta: 'd1', priatel: 'f1' });
  toast = t => tst.push(t); Rodic.chod = f => vola.push(f);
  const P = () => prehladPriatelov({ id: 'd1', meno: 'Anka' }), prep = () => (P().match(/<button[^>]*data-rp-socpisanie="d1"[^>]*>/) || [''])[0], zapni = (a, b) => { So.profil.pisanie = a; So.profily.f1.pisanie = b; };
  ok(prep().includes('aria-pressed="false"') && P().includes('Vypnuté. Dieťa posiela len'), 'bez poľa v profile má byť vypnuté');
  zapni(true, false); ok(prep().includes('aria-pressed="true"') && P().includes('zatiaľ nemá nikto') && !socMozePisat('f1') && dmText('f1') === '', 'zapnuté len jednému');
  zapni(false, true); ok(!socMozePisat('f1') && dmText('f1') === '', 'zapnuté len priateľovi');
  zapni(true, true); ok(P().includes('Má ho aj: &lt;b&gt;Ema') && socMozePisat('f1') && !socMozePisat('f2') && dmText('f1').includes('data-soc-text-form'), 'zapnuté obom');
  So.overene = false; ok(prep().includes('aria-pressed="true"') && P().includes('Naposledy bolo zapnuté'), 'bez spojenia'); So.overene = true;
  // zamknutý panel nič nezmení, odomknutý zavolá zmenu práve pre toto dieťa a len raz
  Rodic.zamkni(); RodicPanel.klik(null, { rpSocpisanie: 'd1' }); ok(JSON.stringify(vola) === '["rodicPin"]', 'zamknutý panel ' + JSON.stringify(vola)); vola.length = 0;
  Rodic.odomkni(); RodicPanel.klik(null, { rpSocpisanie: 'd2' }); ok(!vola.length, 'iné dieťa'); st.faza = 'x'; RodicPanel.klik(null, { rpSocpisanie: 'd1' }); So.pisanieCaka = 'd1'; RodicPanel.klik(null, { rpSocpisanie: 'd1' });
  ok(JSON.stringify(vola) === '[["d1",false]]', 'odomknutý panel ' + JSON.stringify(vola)); ok(prep().includes('aria-pressed="true"') && P().includes('Zatiaľ je zapnuté'), 'počas ukladania má svietiť, čo platí'); So.pisanieCaka = null;
  // priatelia vypnutí: písanie sa nemení a rodič o ňom vie; bez účtu rodiča prepínač nie je
  So.zapnute = false; ok(P().includes('Voľné písanie ostalo zapnuté') && !prep(), 'priatelia vypnutí'); So.zapnute = true; window.Cloud.rodic.profil = null; ok(!prep() && P().includes('len rodič s účtom rodiča'), 'bez účtu rodiča');
  // odmietnutý text: vysvetlenie v rozhovore len u toho priateľa, po zapnutí zmizne; starší text ostáva čitateľný
  st.socVyp = null; ok(socTextNeodisiel('f1', false) === 'Správa sa neposlala.' && !st.socVyp, 'iný dôvod'); zapni(true, false); ok(socTextNeodisiel('f1', true).includes('Vlastné slová') && dmText('f1').includes('dm-vyp') && dmText('f2') === '', 'vysvetlenie');
  So.spravy.f1 = [{ id: 'a', od: 'f1', x: 'starší text', kedy: 1 }]; ok(chatHtml('f1').includes('starší text'), 'starší text zmizol'); zapni(true, true); ok(!dmText('f1').includes('dm-vyp'), 'vysvetlenie po zapnutí');
  window.Cloud = bol.C; Object.assign(st, bol.st); Rodic.chod = bol.chod; toast = bol.toast; Rodic.zamkni();
  if (zle.length) { console.log('CHYBY 5.17 písanie', zle); process.exit(1); } }`)();
if (/data-soc-pisanie|socPisanie/.test(src)) { console.log('CHYBY 5.17 písanie: stará obsluha bez PIN-u'); process.exit(1); }
// čo naozaj ide do cloudu: pokrok, zapnutie ani vypnutie priateľov písanie nenesú, mení ho len transakcia s pisanieKedy
(async () => {
  const zap = [], zle = [], ok = (c, t) => { if (!c) zle.push(t); }, mem = {}, chyba = { teraz: null, server: {} };
  const Cloud = { pouzivatel: { uid: 'u' } }, st = { dietaId: 'd1', meno: 'Anka', avatar: { oci: 'a' }, body: 9, done: [], odznaky: [] }, batch = () => ({ set: (r, d, o) => zap.push(['set', r, d, o]), update: (r, d) => zap.push(['update', r, d]), delete: r => zap.push(['delete', r]), commit: async () => {} });
  let cislo = 0; const sn = d => ({ exists: () => !!d, data: () => d });
  const f = { S: { get: (k, z) => k in mem ? mem[k] : z, set: (k, v) => { mem[k] = v; } }, db: {}, Cloud, st, navigator: { onLine: true }, tyzKluc: () => '2026-12-21', seria: () => 1, byId: () => 1, xProfil: () => ({}), zoradene: o => JSON.stringify(o), socZmena: () => {}, toast: () => {}, zmazNeskor: () => {},
    socTextNeodisiel: (x, vyp) => vyp ? 'VYPNUTE' : 'INE', doc: (...a) => typeof a[0] === 'string' ? { id: a[0] + ++cislo } : Object.assign(new String(a.filter(x => typeof x === 'string').join('/')), { id: String(a[a.length - 1]) }), collection: () => 'sprava', serverTimestamp: () => 'CAS', deleteField: () => 'NIC',
    getDoc: async () => sn(null), getDocFromServer: async r => sn(chyba.server[r]), setDoc: async (r, d) => { zap.push(['setDoc', r, d]); if (chyba.teraz) throw chyba.teraz; }, updateDoc: async (r, d) => { zap.push(['updateDoc', r, d]); }, deleteDoc: async () => {}, writeBatch: batch, waitForPendingWrites: async () => {},
    runTransaction: async (db, fn) => { if (chyba.teraz) throw chyba.teraz; await fn({ get: async () => sn({}), update: (r, d) => { zap.push(['tx', r, d]); f.Soc.profil.pisanie = d.pisanie; } }); }, onSnapshot: () => () => {}, query: () => {}, orderBy: () => {}, limit: () => {}, addDoc: null };
  const Soc = f.Soc = new Function(...Object.keys(f), fs.readFileSync(path.join(__dirname, 'kod', '31-cloud-priatelia.js'), 'utf8') + '\nreturn Object.assign(Soc, { uloz: socUlozProfil });')(...Object.values(f));
  Object.assign(Soc, { pid: 'd1', zapnute: true, profil: { kod: 'SOVA-K7M2', body: 1, zapnute: true, pisanie: true, tyzKey: '2026-12-21', tyzStart: 0 }, priatelia: { f1: true } });
  Soc.uloz(); await Soc.vypni(); await Soc.zapni(); const pr = zap.filter(x => x[2] && 'meno' in x[2]);
  ok(pr.length === 3 && pr.every(x => !('pisanie' in x[2]) && !('pisanieKedy' in x[2])) && pr[0][0] === 'updateDoc' && !('zapnute' in pr[0][2]) && !('kod' in pr[0][2]) && pr[1][0] === 'update' && pr[2][3].mergeFields.length === Object.keys(pr[2][2]).length, 'pokrok alebo priatelia menia písanie ' + JSON.stringify(pr));
  zap.length = 0; await Soc.pisanie('d1', false); ok(JSON.stringify(zap[0][2]) === '{"pisanie":false,"pisanieKedy":"CAS","upravene":"CAS"}' && !Soc.pisanieCaka, 'zmena písania');
  zap.length = 0; f.navigator.onLine = false; ok(await Soc.pisanie('d1', true).then(() => false, e => e.code === 'unavailable') && !zap.length, 'bez internetu sa nesmie nič zapísať ani čakať'); f.navigator.onLine = true;
  chyba.teraz = { code: 'unavailable' }; ok(await Soc.pisanie('d1', true).then(() => false, () => true) && !Soc.pisanieCaka && Soc.profil.pisanie === false, 'neúspešná zmena');
  // odmietnutý vlastný text: dôvod povie server, nálepka má pôvodnú chybu, nič neostane čakať
  chyba.teraz = { code: 'permission-denied' }; const posli = m => Soc.posli('f1', m).then(() => 'prešlo', e => e);
  chyba.server = { 'profily/d1': { zapnute: true, pisanie: true }, 'profily/f1': { zapnute: true, pisanie: false } }; ok(await posli({ x: 'a' }) === 'VYPNUTE' && !mem['soc-texty-d1'].length, 'odmietnutý text');
  chyba.server['profily/f1'].pisanie = true; ok(await posli({ x: 'a' }) === 'INE', 'odmietnutý text z iného dôvodu'); ok((await posli({ n: 'sova' })).code === 'permission-denied', 'odmietnutá nálepka'); chyba.teraz = null; ok(await posli({ x: 'b' }) === 'prešlo' && !mem['soc-texty-d1'].length, 'text po odmietnutí');
  if (zle.length) { console.log('CHYBY 5.17 písanie v cloude', zle); process.exit(1); }
})().catch(e => { console.log('CHYBY 5.17 písanie v cloude', e); process.exit(1); });
/* 5.18 zvuky: každé volané meno existuje, každá hra má vlastnú sadu, zvuky sú počuteľné a neorezané, neznáme meno ani vypnutý zvuk nič nespraví */
{
  const zle = [], K = path.join(__dirname, 'kod'), kody = fs.readdirSync(K).filter(f => f.endsWith('.js')), T = f => fs.readFileSync(path.join(K, f), 'utf8'), volane = new Set(), roly = new Set();
  for (const f of kody) {
    const s = T(f);
    for (const m of s.matchAll(/(?:Zvuk\.(play|hraj|hra)|this\.zvuk)\(/g)) {
      let i = m.index + m[0].length, z = 1; const od = i; while (z && i < s.length) { if (s[i] === '(') z++; else if (s[i] === ')') z--; i++; }
      for (const x of s.slice(od, i - 1).replace(/[!=]==?\s*'[^']*'/g, '').matchAll(/'([\w-]+)'/g)) (m[1] === 'hra' ? roly : volane).add(x[1]);
    }
    if (/^(23|29)-/.test(f)) for (const m of s.matchAll(/\[\d+, '([a-z][\w-]*)'\]/g)) volane.add(m[1]);
    if (f.startsWith('26b-')) for (const m of s.matchAll(/\bz: '([\w-]+)'/g)) volane.add(m[1]);
    if (f.startsWith('06-')) for (const m of s.matchAll(/typ: 'zvuk', z: '([\w-]+)'/g)) volane.add(m[1]);
  }
  volane.delete('ton'); for (let i = 0; i < 4; i++) volane.add('ton' + i);
  ['cvak', 'ozije', 'krok', 'skok', 'plav', 'kotul', 'strek', 'blato', 'prekazka', 'ciel', 'album'].forEach(x => volane.add('zm-' + x));
  const uzly = { zdroj: 0 }, par = () => { const ch = v => { if (!isFinite(v)) throw new Error('neplatná hodnota'); }; return { value: 0, setValueAtTime: ch, exponentialRampToValueAtTime: v => { if (!(v > 0)) throw new Error('nulový nábeh'); }, setTargetAtTime: ch }; };
  const uzol = () => new Proxy({}, { get: (o, k) => k in o ? o[k] : ['gain', 'frequency', 'Q', 'playbackRate', 'detune', 'threshold', 'knee', 'ratio', 'attack', 'release'].includes(k) ? (o[k] = par()) : () => {} });
  class AC { constructor() { this.state = 'running'; this.currentTime = 0; this.sampleRate = 48000; this.destination = uzol(); } createBuffer(k, n) { const d = new Float32Array(n); return { getChannelData: () => d, duration: n }; } createBufferSource() { uzly.zdroj++; return uzol(); }
    createOscillator() { return uzol(); } createGain() { return uzol(); } createBiquadFilter() { return uzol(); } createConvolver() { return uzol(); } createDynamicsCompressor() { return uzol(); } }
  const pamat = {}, S = { get: (k, z) => k in pamat ? pamat[k] : z, set: (k, v) => { pamat[k] = v; } }, st = {}, okno = { AudioContext: AC };
  const hry = [...(T('09-hry.js').match(/const HRY = \[([\s\S]*?)\n\];/)[1] + T('09b-hry-51.js').match(/HRY\.push\(([\s\S]*?)\n\);/)[1] + kody.filter(f => /^09[c-z]/.test(f)).map(T).join('\n').replace(/^(?![\s\S]*HRY\.push)[\s\S]*$/, '')).matchAll(/\{ id: '(\w+)', n: '/g)].map(m => m[1]);
  let cas = 1e6;
  const [Z, D, SADY] = new Function('S', 'st', 'window', 'performance', 'document', 'setTimeout', T('02a-zvuky-nastroje.js') + T('02b-zvuky-hier.js') + T('02-zaklad-zvuk-hlas-efekty.js').split('/* Haptika')[0] + '\nreturn [Zvuk, ZvukDielna, ZVUK_SADY];')(S, st, okno, { now: () => cas += 5000 }, { hidden: false, addEventListener() {} }, () => {});
  for (const n of volane) if (!Z.ma(n)) zle.push('volané meno neexistuje: ' + n);
  if (volane.size < 60) zle.push('našlo sa málo volaných mien: ' + volane.size);
  if (new Set(hry).size < 20) zle.push('hier je ' + hry.length);
  const kto = (id, u) => { const s = SADY[id]; return typeof s === 'object' ? s[u] : s + '-' + u; }, pouzite = new Set(volane);
  for (const id of new Set(hry)) {
    if (!SADY[id]) { zle.push('hra bez sady zvukov (ZVUK_SADY v 02b-zvuky-hier.js): ' + id); continue; }
    for (const u of ['ok', 'zle', 'vyhra']) if (!D.R[kto(id, u)]) zle.push('hre ' + id + ' chýba zvuk ' + u);
    const pred = kto(id, 'ok').split('-')[0] + '-', sada = Object.keys(D.R).filter(n => n.startsWith(pred));
    if (id !== 'zvieromix' && sada.filter(n => n !== kto(id, 'ok') && n !== kto(id, 'zle') && n !== kto(id, 'vyhra')).length < 1) zle.push('hra ' + id + ' nemá vlastný ťuk ani typický zvuk');
    for (const u of roly) pouzite.add(kto(id, u));
  }
  for (const n of Object.keys(D.R)) {
    const z = D.R[n]; if (n.includes('-') && !n.startsWith('oslava-') && !pouzite.has(n)) zle.push('zvuk hry nikto nevolá: ' + n);
    if (z.zaklad && (!Z.ma(z.zaklad) || (z.zaklad.includes('-') && !z.zaklad.startsWith('oslava-')))) zle.push('zlý náhradný zvuk: ' + n);
    for (let k = 0; k < z.v; k++) {
      const d = D.kresli(n, k); let spic = 0, s = 0, h = 0, x1 = 0, y1 = 0; for (const x of d) { spic = Math.max(spic, Math.abs(x)); y1 = .9065 * (y1 + x - x1); x1 = x; s += x * x; h += y1 * y1; }
      if (!isFinite(s) || spic > .81 || spic < .03 || d.length > 57600 || h / s < .2 || Math.abs(d[d.length - 1]) > .002 || Math.abs(d[0]) > .05) zle.push('zvuk ' + n + '/' + k + ': špička ' + spic.toFixed(2) + ', nad 500 Hz ' + (h / s).toFixed(2) + ', dĺžka ' + d.length);
    }
  }
  for (const n of Z.mena()) { const pred = uzly.zdroj; Z.play(n); if (uzly.zdroj === pred) zle.push('nezahralo: ' + n); }
  for (const id of Object.keys(SADY)) { st.hra = { id }; for (const u of ['tuk', 'ok', 'zle', 'kolo', 'vyhra']) Z.hra(u, 99); } st.hra = null; Z.hra('ok');
  if (Z.nezname().length || !Z.diag().endsWith('chyba: žiadna')) zle.push('prehrávanie: ' + Z.nezname() + ' ' + Z.diag());
  for (const n of ['toto-nie-je', 'constructor', '', undefined, null, 5]) Z.play(n); if (Z.nezname().length < 3) zle.push('neznáme meno sa nezapísalo');
  Z.toggle(); const ticho = uzly.zdroj; for (const n of Z.mena()) Z.play(n); st.hra = { id: 'krtko' }; Z.hra('ok'); if (uzly.zdroj !== ticho) zle.push('vypnutý zvuk hrá');
  if (zle.length) { console.log('CHYBY 5.18 zvuky', zle); process.exit(1); }
  console.log('ZVUKY OK: ' + volane.size + ' volaných mien, ' + new Set(hry).size + ' hier, ' + Object.keys(D.R).length + ' receptov');
}
require('./test-x.js')(); // Svetom X
// appka má stály časovač (zámok rodiča každých 15 s), test by inak nikdy neskončil: po 20 s (dobehnú odložené časovače hier) koniec
setTimeout(() => { console.log('TESTY HOTOVE'); process.exit(0); }, 20000).unref();

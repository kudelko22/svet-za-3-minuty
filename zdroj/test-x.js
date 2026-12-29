// Skúšky Svetom X (5.25). Volá ich zdroj/test.js (falošná stránka je už pripravená), samostatne sa nespúšťajú.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), R = path.join(__dirname, '..');
module.exports = () => {
  const zle = [], ok = (n, c, x) => { pocet++; if (!c) zle.push(n + (x === undefined ? '' : ' ' + JSON.stringify(x))); }; let pocet = 0;
  const cit = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n'), html = require('./zloz.js').zloz(), skript = html.match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1];
  const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(cit).join('\n') + '\n' + skript;
  const A = new Function(src + '\nreturn { dokonci, odhadZisku, dokonciAuto, xTemaZisk, S, st, T, KAT, byId, views, brany, SvetomX, XVzhlad, Rezim, S, XVeci, XCesta, XObsah, xKontrola, XRodic, XKresby, xMenoHtml, xMenoP, xAv, xAvP, xProfil, postavicka, Dedinka, DedX, DED_VECI, DED_VECI_X, DED_VEC, X_SKINY, row, svg, hryZoznam, Rodic, odznakyTest: typeof ODZNAKY };')();
  const { S, st, SvetomX: X, XVeci: V, XCesta: C, XObsah: O } = A, den = 864e5, teraz = Date.now(), stav = o => ({ od: teraz - den, dni: 365, vypnute: false, kod: 'a', ...o });

  // --- platnosť, štart, odhlásenie, iný účet ---
  S.set('x-teraz', { do: 0 }); X.uid = null; ok('štart: platí značka v zariadení', X.ma()); S.set('x-teraz', { do: teraz - 5 }); ok('štart: skončená značka', !X.ma());
  X.ucet('u1'); ok('účet bez X', !X.ma() && !X.mala() && !S.get('x-teraz', null)); X.prijmi('u2', stav()); ok('správa o cudzom účte sa ignoruje', !X.ma());
  X.prijmi('u1', stav()); ok('platné X', X.ma() && S.get('x-teraz', null).do === teraz - den + 365 * den); X.prijmi('u1', stav({ dni: 0 })); ok('bez konca', X.ma() && S.get('x-teraz', null).do === 0 && X.platnost() === 'Platí bez konca.');
  X.prijmi('u1', stav({ vypnute: true })); ok('vypnuté vlastníkom', !X.ma() && X.mala() && !S.get('x-teraz', null)); X.prijmi('u1', stav({ od: teraz - 400 * den })); ok('po konci', !X.ma() && X.mala() && /^Skončil/.test(X.platnost()));
  X.prijmi('u1', stav()); X.ucet(null); ok('odhlásenie vypne X', !X.ma()); X.ucet('u1'); ok('bez internetu platí posledná hodnota', X.ma()); X.ucet('u9'); ok('iný účet X nemá', !X.ma()); X.ucet('u1');
  S.set('x-stav-u8', { od: 'x' }); X.ucet('u8'); ok('pokazený stav nezhodí', X.ma() === false); X.ucet('u1');

  // --- kód ---
  const adminOkno = {}; new Function('window', 'crypto', cit('admin-x.js'))(adminOkno, require('crypto').webcrypto); const AX = adminOkno.AdminX, k1 = AX.novyKod();
  ok('kód vlastníka prejde kontrolou v appke', X.kodOk(k1) && X.kodCisty(AX.pekne(k1).toLowerCase()) === k1 && X.kodPekne(k1) === AX.pekne(k1), k1.length); ok('kódy sa neopakujú', new Set(Array.from({ length: 500 }, AX.novyKod)).size === 500);
  ok('podobné znaky', X.kodCisty('o-i l u') === '011V'); ok('krátky kód neprejde', !X.kodOk('ABCD') && !X.kodOk(''));
  const blok = f => cit(f).match(/\/\*@kontrola začiatok[^\n]*\n([\s\S]*?)\/\*@kontrola koniec\*\//)[1]; ok('kontrola tém je v appke aj v admin-x.js rovnaká', blok('zdroj/kod/03w-x-obsah.js') === blok('admin-x.js'));
  // v repozitári nesmie byť skutočný kód (šesť štvoríc znakov)
  const subory = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: R, encoding: 'utf8' }).split('\n').filter(f => /\.(js|html|css|md|json|rules|txt|cmd)$/.test(f) && fs.existsSync(path.join(R, f)));
  for (const f of subory) for (const m of cit(f).matchAll(/\b[0-9A-HJKMNP-TV-Z]{4}(?:-[0-9A-HJKMNP-TV-Z]{4}){5}\b/g)) if (!/^(.)\1+$/.test(m[0].replace(/-/g, ''))) zle.push('kód na Svetom X v súbore ' + f);

  // --- bonusové témy ---
  const tema = o => ({ id: 'x-skusobna', k: 'veda', t: 'Skúšobná téma', m: 'Text.', s: 'Viac textu.', p: 'Príklad.', o: ['Prečo?'], r: [], z: [1, 2, 3].map(i => ({ q: 'Otázka ' + i + '?', a: [['⭐', 'Áno'], ['🌙', 'Nie']], w: 'Lebo.' })), kr: '<circle cx="50" cy="50" r="20" fill="#fff"/>', ...o }), kat = Object.keys(A.KAT), kon = t => A.xKontrola.tema(t, kat);
  ok('dobrá téma prejde', kon(tema()) === '', kon(tema()));
  for (const [n, o] of Object.entries({ 'id bez x-': { id: 'peniaze' }, kategória: { k: 'nic' }, 'HTML v texte': { m: '<b>a</b>' }, 'dve otázky': { z: tema().z.slice(1) }, 'HTML v odpovedi': { z: tema().z.map(q => ({ ...q, a: [['<i>', 'a'], ['b', 'b']] })) }, 'bez kresby': { kr: '' } })) ok('zlá téma: ' + n, kon(tema(o)) !== '');
  for (const z of ['<script>alert(1)</script>', '<circle onload="x()" r="1"/>', '<image href="http://a"/>', '<use href="http://a#b"/>', '<path style="fill:url(http://a)"/>', '<foreignObject></foreignObject>', '<a href="#"><g></g></a>', 'text', '<g fill="url(https://a)"></g>', '<path d="1" a=\'"\'/>', '<g><animate href="#a"/></g>', '<style>*{}</style>']) ok('kresba neprejde: ' + z, !A.xKontrola.kresba(z));
  O.prijmi('b1', JSON.stringify([tema(), { id: 'zla' }])); O.prijmi('b2', 'toto nie je json'); X.prijmi('u1', stav()); st.vek = 'mladsi'; st.done = [];
  ok('stiahnutá téma: dáta', O.temy().length === 1 && O.smie('x-skusobna'), [O.temy().length, X.ma()]);
  ok('stiahnutá téma je dostupná', O.temy().length === 1 && A.byId('x-skusobna').x && O.smie('x-skusobna') && A.svg(A.byId('x-skusobna')).includes('<circle') && A.row(A.byId('x-skusobna')).includes('data-start="x-skusobna"'));
  // hviezdy: počas kvízu, na konci aj v Režime do auta rovnako: bonusová téma ich nedáva (X_TEMA_HVIEZDY = false); žiadny odznak ani truhlička navyše
  { const bt = A.byId('x-skusobna'), den = { ...st }; const priprav = () => { Object.assign(st, { dietaId: 'd1', done: [], kedy: {}, body: 0, odznaky: [], dni: [], chyby: [] }); };
    if (window.Cloud) for (const m of ['naplanuj', 'naplanujDedinku']) window.Cloud[m] = window.Cloud[m] || (() => {});
    const kolo = () => { const f = { typ: 'tema', id: bt.id, kroky: bt.z.map(q => ({ t: 'q', q })), odp: { 0: { ok: true }, 1: { ok: true }, 2: { ok: true } } }; const odhad = A.odhadZisku(f, 3); A.dokonci(f); return [odhad, f.zisk, f]; };
    priprav(); st.fav = [bt.id]; let [o, z, f] = kolo(); ok('bonusová téma: odhad = pripísané = 0', o === 0 && z === 0 && st.body === 0 && st.done.includes(bt.id), [o, z, st.body]); ok('bonusová téma bez odznaku Bez chyby', !st.odznaky.includes('bezchyby') && !st.odznaky.includes('prva') && !st.odznaky.includes('fav1'), st.odznaky);
    [o, z] = kolo(); ok('druhýkrát v ten deň bez hviezd', o === 0 && z === 0 && st.body === 0, [o, z]); priprav(); ok('v Režime do auta rovnako', A.dokonciAuto(bt).zisk === 0 && st.body === 0, st.body); ok('dlhá téma bez hviezd', A.xTemaZisk(12, false) === 0); Object.assign(st, den); st.done = []; }
  ok('bonusová téma nie je medzi bežnými', !A.T.some(t => /^x-/.test(t.id))); X.prijmi('u1', stav({ vypnute: true })); ok('po skončení zamknutá', !O.smie('x-skusobna')); st.done = ['x-skusobna']; ok('prebratá ostáva otvorená', O.smie('x-skusobna')); st.done = []; ok('prototyp nie je téma', O.najdi('constructor') === undefined);
  const b = AX.balikuj([tema(), tema({ id: 'x-druha' })], kat); ok('balík', b.baliky && b.baliky.length === 1 && JSON.parse(b.baliky[0]).length === 2); ok('dvakrát to isté id', !!AX.balikuj([tema(), tema()], kat).chyba);
  const velke = Array.from({ length: 30 }, (_, i) => tema({ id: 'x-t' + i, kr: '<path d="' + 'M1 1'.repeat(12000) + '"/>' })), bv = AX.balikuj(velke, kat); ok('veľké témy sa rozdelia a zmestia', bv.baliky && bv.baliky.length > 1 && bv.baliky.every(x => Buffer.byteLength(x) < 950000) && bv.baliky.flatMap(x => JSON.parse(x)).length === 30, bv.chyba);

  // --- veci dieťaťa: získanie, zamknutie, zlúčenie ---
  st.dietaId = 'd1'; X.prijmi('u1', stav()); ok('s X získa vec', V.oblec('sova', 'klobuk', 'cylinder', 's-klobuk-cylinder') && V.daj().sova.klobuk === 'cylinder' && V.ma('s-klobuk-cylinder'));
  X.prijmi('u1', stav({ vypnute: true })); ok('bez X novú nezíska, starú má', !V.oblec('sova', 'satka', 'nova', 's-satka-nova') && V.daj().sova.satka === '' && V.oblec('sova', 'klobuk', 'cylinder', 's-klobuk-cylinder') && V.mozem('s-klobuk-cylinder') && !V.mozem('s-satka-nova'));
  st.dietaId = 'd2'; ok('druhé dieťa má svoje veci', !V.ma('s-klobuk-cylinder')); st.dietaId = 'd1'; ok('voľný text neprejde', !V.vezmi('Ahoj svet') && V.cisti({ meno: 'Zlá farba', mam: ['A B', 'ok'], sova: { perie: '<b>' } }).mam.join() === 'ok' && V.cisti({ sova: { perie: '<b>' } }).sova.perie === '');
  const p = V.prazdne(), a1 = V.cisti({ mam: ['a', 'b'], sova: { perie: 'zlta' }, pro: { '2027-01': 5 }, majak: { kolo: 0, kde: 'o1', s: { a: 1, c: 3 } } }), a2 = V.cisti({ mam: ['b', 'c'], meno: 'zlate', pro: { '2027-01': 10 }, majak: { kolo: 0, kde: '', s: { a: 2 } } }), j = JSON.stringify;
  const z1 = V.cisti(V.zluc(p, a1, a2)); ok('dve zariadenia sa spoja', z1.mam.join() === 'a,b,c' && z1.sova.perie === 'zlta' && z1.meno === 'zlate' && z1.pro['2027-01'] === 15 && z1.majak.s.a === 2 && z1.majak.s.c === 3 && z1.majak.kde === 'o1', z1);
  ok('zlúčenie je opakovateľné', j(V.cisti(V.zluc(a2, z1, z1))) === j(z1) && j(V.cisti(V.zluc(p, a1, z1))) === j(z1)); ok('bez X ide len vzhľad', V.bezNovych(z1, a2).mam.join() === 'b,c' && V.bezNovych(z1, a2).sova.perie === 'zlta' && V.bezNovych(z1, a2).pro['2027-01'] === 10);
  const c1 = C.cisti({ den: '2027-01-02', d: { tema: 2 }, tyz: '2026-12-28', t: { hry: 1 }, o: ['2027-01-02-tema'], pribeh: { '2027-01': 1 } }), c2 = C.cisti({ den: '2027-01-01', d: { tema: 9 }, tyz: '2026-12-28', t: { hry: 3 }, pribeh: { '2027-01': 2 } }), c3 = C.cisti(C.zluc(C.prazdne(), c1, c2)); ok('cesta: novší deň, väčší týždeň', c3.d.tema === 2 && c3.t.hry === 3 && c3.pribeh['2027-01'] === 3 && c3.o.length === 1, c3);

  // --- prémiové veci v Dedinke ---
  const D = A.Dedinka, hrad = { id: 'hrad', n: 'Hrad', sk: 'domcek', cena: 0, sirka: 1, x: true, viac: false, nekupne: false, kresba: null }; A.DED_VECI_X.push(hrad); A.DED_VEC.hrad = hrad;
  X.prijmi('u1', stav()); D.id = 'd1'; D.d = D.zalozNovy(); const volne = D.kluceMiest().find(k => D.mozeNa('hrad', k));
  ok('kúpa prémiovej veci', D.kup('hrad').ok && A.DedX.ma('hrad') && D.vlastni('hrad') === 1); ok('druhá sa kúpiť nedá', !D.kup('hrad').ok); ok('nepredá sa ani nevráti', !D.predaj('hrad').ok && !D.vratKupu('hrad').ok && D.vlastni('hrad') === 1);
  ok('položenie', !!volne && D.poloz('hrad', volne).ok && V.daj('d1').ded.miesta[volne] === 'hrad_0_', [volne, V.daj('d1').ded]); const telo = D.telo(); ok('do hra/dedinka nejde', !j(telo).includes('hrad')); ok('stará appka ju nemá čím zmazať', D.prevezmi('d1', j(telo) && telo) || D.d.miesta[volne][0] === 'hrad', D.d.miesta);
  const cudzie = { ...telo, miesta: { ...telo.miesta, [volne]: ['chalupka', 0, ''] } }; D.prevezmi('d1', cudzie); ok('obsadené miesto: vec je v batohu', D.d.batoh.hrad === 1 && D.d.miesta[volne][0] === 'chalupka', D.d.miesta);
  V.zmen(v => { v.mam.push('d-neznama'); v.ded.miesta.r5c9 = 'neznama_0_'; }, 'd1'); D.uloz(); ok('vec z novšej verzie ostane', V.daj('d1').ded.miesta.r5c9 === 'neznama_0_', V.daj('d1').ded);
  X.prijmi('u1', stav({ vypnute: true })); ok('po skončení X vec ostáva', D.vlastni('hrad') === 1); A.DED_VEC.kolotoc = { ...hrad, id: 'kolotoc' }; A.DED_VECI_X.push(A.DED_VEC.kolotoc); ok('a novú nekúpi', D.kup('kolotoc').chyba === 'svetom-x', D.kup('kolotoc')); A.DED_VECI_X.length = 0; delete A.DED_VEC.hrad; delete A.DED_VEC.kolotoc;
  ok('id prémiových vecí', A.DED_VECI_X.every(v => /^[a-z0-9-]{1,22}$/.test(v.id)) && new Set([...A.DED_VECI, ...A.DED_VECI_X].map(v => v.id)).size === A.DED_VECI.length + A.DED_VECI_X.length);

  // --- meno, postavička, priatelia ---
  ok('farba mena', A.xMenoHtml('<b>', 'zlate') === '<span class="x-meno x-m-zlate">&lt;b&gt;</span>' && A.xMenoHtml('Ema', '') === 'Ema' && A.xMenoHtml('Ema', '" onx="') === 'Ema' && A.xMenoHtml('Ema', 'cff8800').includes('--xm:#ff8800'));
  A.X_SKINY.hlava.skuska = () => '<path d="M1 1"/>'; ok('oblečenie na postavičke', A.postavicka({ x: { hlava: 'skuska' } }).includes('<path d="M1 1"/>') && !A.postavicka({ x: { hlava: 'neznama' } }).includes('undefined') && !A.postavicka({ x: { hlava: 'constructor' } }).includes('native')); delete A.X_SKINY.hlava.skuska;
  X.prijmi('u1', stav()); V.oblec('meno', '', 'zlate', 'm-zlate'); ok('priatelia vidia len vzhľad', j(A.xProfil(null)) === '{"x":{"meno":"zlate"}}', A.xProfil(null)); X.ucet('u9'); ok('bez X sa profil nemení', j(A.xProfil({ x: { meno: 'zlate' } })) === '{}'); X.ucet('u1');

  // --- časti, háčiky, obrazovky ---
  for (const id of ['majak', 'cesta', 'dedinka', 'sova', 'meno', 'temy', 'bonusy', 'ukazky', 'prechod']) ok('časť ' + id, !!X.casti[id]);
  const chybne = console.error; console.error = () => {}; X.cast('pokazena', { html: { hry() { throw new Error('x'); } }, na: { tema() { throw new Error('x'); } }, klik() { throw new Error('x'); }, obrazovka() { throw new Error('x'); } });
  let spadlo = 0; try { X.html('hry'); X.udalost('tema', {}); X.klik({}, { x: 'pokazena:a' }); A.views['x-pokazena'](); st.meno = 'Ema'; st.avatar = st.avatar || {}; A.hryZoznam(); } catch (e) { spadlo = e.message; } console.error = chybne; ok('chyba jednej časti nezhodí obrazovku', !spadlo, spadlo); delete X.casti.pokazena; delete A.views['x-pokazena'];
  for (const [n, s] of [['bez X', null], ['s X', stav()], ['bez konca', stav({ dni: 0 })], ['skončené', stav({ od: teraz - 400 * den })], ['vypnuté', stav({ vypnute: true })]]) { X.prijmi('u1', s); const h = A.XRodic.html() + A.XRodic.riadok(); ok('stránka rodiča ' + n, !/undefined|NaN|\[object/.test(h) && h.includes('Čo je vo vnútri') && /€|cena\b|kúpi/i.test(h.replace(/<svg[\s\S]*?<\/svg>/g, '')) === false && h.includes('id="x-kod"') === (n !== 'bez konca'), h.length); }
  for (const c of Object.values(X.casti)) if (c.prehlad) ok('kresba ostrova ' + c.prehlad.kresba, !!(c.prehlad.svg || typeof A.XKresby[c.prehlad.kresba] === 'function'));
  // každá časť má svoj súbor kódu aj štýlov, bezpohybový súbor ostáva posledný, pevné mená polí sedia s pravidlami
  const kostra = cit('zdroj/appka.html'), pravidla = cit('firestore.rules'); ok('posledný štýl je 80-pokoj-bez-pohybu.css', /80-pokoj-bez-pohybu\.css\*\/\n<\/style>/.test(kostra));
  ok('polia sedia s pravidlami', pravidla.includes(`['${V.SOVA.join("', '")}']`) && pravidla.includes(`['${V.SKIN.join("', '")}']`)); ok('úvod X je v appke a štartuje z hlavy', html.includes('class="uvod-x"') && cit('zdroj/zostav.js').includes("dataset.svetomx='1'"));
  // skúšky jednotlivých častí: zdroj/test-x-<cast>.js, module.exports = (A, ok) => { ok('názov', podmienka, detail); }
  for (const f of fs.readdirSync(__dirname).filter(f => /^test-x-[a-z]+\.js$/.test(f)).sort()) { X.ucet('u1'); X.prijmi('u1', stav()); st.dietaId = 'd1'; require('./' + f)(A, ok); }
  if (zle.length) { console.log('CHYBY Svetom X', zle); process.exit(1); } console.log('SVETOM X OK: ' + pocet + ' skúšok');
};

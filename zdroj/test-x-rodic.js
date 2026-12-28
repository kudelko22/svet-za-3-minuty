// Panel rodiča s X (48b-x-panel.js, 79l-x-panel.css): kreslí sa len rodine s X, zachová všetky ovládače a ukazuje len skutočné údaje. Volá ich test-x.js.
const fs = require('fs'), path = require('path');
module.exports = (A, ok) => {
  const cit = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), css = cit('styly/79l-x-panel.css').replace(/\/\*[\s\S]*?\*\//g, ''), kod = cit('kod/48b-x-panel.js'), panel = cit('../rodic-panel.js'), kostra = cit('appka.html');
  const bez = css.replace(/url\([^)]*\)/g, 'url()').replace(/@font-face \{[^}]*\}/g, ''), casti = v => { const o = []; let h = 0, z = ''; for (const c of v) { if (c === '(') h++; if (c === ')') h--; if (c === ',' && !h) { o.push(z.trim()); z = ''; } else z += c; } return o.concat(z.trim()); };
  const vyb = [...bez.matchAll(/([^{};]+)\{/g)].map(m => m[1].trim()).filter(v => v && !v.startsWith('@')).flatMap(casti), zle = vyb.filter(v => !/^\.x-ocel(?![\w-])/.test(v));
  ok('panel X: štýly platia len s triedou x-ocel', vyb.length > 60 && !zle.length, zle.slice(0, 3));
  ok('panel X: nič sa samo nehýbe', !/@keyframes|infinite|backdrop-filter|filter:/.test(bez) && !/<animate|setInterval|requestAnimationFrame/.test(kod));
  ok('panel X: farby len zo spoločných premenných', !(bez.match(/#[0-9A-Fa-f]{3,8}\b/g) || []).filter(f => !/^#(000|fff)$/i.test(f)).length, bez.match(/#[0-9A-Fa-f]{3,8}\b/g));
  ok('panel X: súbory sú pred oceľou a pred pokojom', kostra.indexOf('79l-x-panel.css') > 0 && kostra.indexOf('79l-x-panel.css') < kostra.indexOf('79z-x-ocel.css'));
  ok('panel X: bez ceny a nákupu', !/€|\bcen[auy]\b|kúpi|nákup|predplat/i.test(kod.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')));

  const { SvetomX, XRodic, st } = A, P = XRodic.P, teraz = Date.now(), den = 864e5, w = global.window, predC = w.Cloud, predR = st.rp;
  const kk = n => { const d = new Date(teraz - n * den); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const tm = A.T.filter(t => t.k !== 'anglictina' && !t.vek && !A.KAT[t.k].vek).slice(0, 3), av = { ...(A.st.avatar || {}), pozadie: '#D6E6FF' };
  const d = { id: 'd1', meno: 'Žofka <b>', vek: 'mladsi', avatar: av, body: 120, done: tm.map(t => t.id), kedy: { [tm[0].id]: kk(0), [tm[1].id]: kk(0), [tm[2].id]: kk(40) }, dni: [kk(0)], odznaky: ['a'], chyby: [tm[0].id + ':0'] };
  const d2 = { id: 'd-ina', meno: 'Leo', vek: 'starsi', avatar: av, body: 0, done: [], kedy: {}, dni: [], odznaky: [], chyby: [] };
  try {
    SvetomX.prijmi('u1', { od: teraz - 40 * den, dni: 365, vypnute: false }); ok('panel X: s X sa kreslí kabína', XRodic.novy());
    w.Cloud = { deti: [d, d2], pouzivatel: { uid: 'u1', email: 'a@b.sk' }, rodic: { profil: { meno: 'Jana' }, nacitane: true }, dieta: id => [d, d2].find(x => x.id === id) }; st.rp = {};
    const u = P.uvod(), x = P.strankaX('<form id="x-form"></form>', false), de = P.dieta(d);
    const cisto = h => !/undefined|NaN|\[object|null/.test(h);
    ok('panel X: úvod, dieťa a stránka X bez chybných hodnôt', [u, x, de].every(cisto));
    ok('panel X: úvod má všetky cesty', ['data-rp-x=""', 'data-rp-zamknut', 'data-rp-nastavenia', 'data-rp-vyber', 'data-rp-odhlas', 'data-rp-dieta="d1"', 'data-rp-dieta="d-ina"'].every(s => u.includes(s)));
    ok('panel X: podstránky majú Späť a Zamknúť', [x, de].every(h => h.includes('data-rp-panel') && h.includes('data-rp-zamknut')));
    ok('panel X: meno dieťaťa je ošetrené', !u.includes('Žofka <b>') && !de.includes('Žofka <b>') && !x.includes('Žofka <b>'));
    ok('panel X: týždeň počíta skutočné témy', P.temyDna(d, kk(0)) === 2 && u.includes('2&nbsp;témy'), P.temyDna(d, kk(0)));
    const s = P.spolu(d); ok('panel X: prebraté témy sedia', s.hot === 3 && s.n > 100 && P.spolu(d2).hot === 0, s);
    ok('panel X: nenačítané dieťa sa neukazuje ako prázdne', P.pouzitie({ ...d2, id: 'neznáme' }) === null && x.includes('keď sa načítajú'));
    P.nacitane.d1 = true; const po = P.pouzitie(d); ok('panel X: každá časť X má svoj stav', po && P.casti().length >= 7 && P.casti().every(c => c.id in po), P.casti().map(c => c.id)); delete P.nacitane.d1;
    ok('panel X: miesta na ukážky a premenu', x.includes('data-miesto="ukazky"') && /data-miesto="prechod"/.test(kod) && x.includes('Čo je vo vnútri'));
    const n = P.nastavenia({ dieta: () => '<i>D</i>', hnitie: () => '<i>H</i>', pridaj: '<i>P</i>', poznHnitie: '1', poznPriatelia: '2', ucet: '<i>U</i>', zariadenie: '<i>Z</i>', zmaz: '<i>X</i>', verzia: '<i>V</i>' });
    ok('panel X: nastavenia majú všetky diely a právnu časť', ['D', 'H', 'P', 'U', 'Z', 'X', 'V'].every(c => n.includes(`<i>${c}</i>`)) && n.includes('data-pr-export') && n.includes('data-pr-zmazat') && n.includes('data-pr-stat'));
    for (const c of [0, 1, 2, 4]) { w.Cloud.deti = [d, d2, { ...d, id: 'd3' }, { ...d2, id: 'd4' }].slice(0, c); ok(`panel X: úvod s ${c} deťmi`, cisto(P.uvod()) && (P.uvod().match(/class="rx-pris"/g) || []).length === c); }
    for (const [m, sx] of [['bez X', null], ['skončené', { od: teraz - 400 * den, dni: 365, vypnute: false }], ['vypnuté', { od: teraz, dni: 365, vypnute: true }]]) { SvetomX.prijmi('u1', sx); ok('panel X: ' + m + ' ostáva pôvodný panel', !XRodic.novy() && XRodic.html().includes('xr-mapa') && !/rx-/.test(XRodic.html() + XRodic.riadok())); }
  } finally { w.Cloud = predC; st.rp = predR; }
  ok('panel X: jedna podmienka pre celý panel', (panel.match(/XRodic\.novy\(\)/g) || []).length >= 4 && !/SvetomX\.ma/.test(panel));
};

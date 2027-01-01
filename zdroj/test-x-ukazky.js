// Skúšky ukážok Svetom X (46-x-ukazky.js a priečinok ukazky/). Volá ich test-x.js. Obraz, krížik po 5 s a dotyk sa skúšajú v prehliadači.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
module.exports = (_, ok) => {
  const cit = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n'), html = require('./zloz.js').zloz(), skript = html.match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1], kod = cit('zdroj/kod/46-x-ukazky.js'), film = ['prehravac.js', 'filmy.js', 'filmy-2.js'].map(f => cit('ukazky/' + f)), css = cit('ukazky/ukazky.css') + cit('zdroj/styly/79h-x-ukazky.css');
  const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(cit).join('\n') + '\n' + skript + '\n' + film.join('\n');
  const A = new Function(src + '\nreturn { VERZIA_APPKY, S, st, key, SvetomX, XUkazky, XFILMY, XFilm, ZvukDielna, Spat, Novinky, RodicVyzva, Sprievodca, Prechod, Hlas };')(), { S, st, key, SvetomX: X, XUkazky: U, XFILMY: F } = A;
  // --- šesť filmov, texty pre dieťa ---
  ok('ukážky: šesť filmov v rovnakom poradí ako v zozname', U.ZOZNAM.length === 6 && U.ZOZNAM.every(([id]) => F[id] && typeof F[id].scena === 'function') && Object.keys(F).length === 6, Object.keys(F));
  const zle = [];
  for (const [id, n] of U.ZOZNAM) {
    const f = F[id], t = f.titulky, viditelne = [n, ...t.map(x => x[1])];
    if (t.some((x, i) => i && x[0] - t[i - 1][0] < 1300) || t[t.length - 1][0] > 13000 || t[t.length - 1][1] !== n) zle.push(id + ': časy textov');
    if (f.pozy.length !== 0 && (f.pozy[0][0] !== 0 || f.pozy.some(p => p[1] > 15000))) zle.push(id + ': pokojná verzia');
    for (const v of viditelne) if (/kúp|cen[aue]|eur|€|kód|popros|požiad|rodič|mam[ae]|oc[kn]|zľav|zadarmo|predpl|staršie|väčšie deti/i.test(v) || /\p{Extended_Pictographic}/u.test(v) || v.length > 40) zle.push(id + ': ' + v);
    for (const [, z] of f.zvuky) if (!A.ZvukDielna.R[z]) zle.push(id + ': zvuk ' + z);
  }
  ok('ukážky: krátke texty bez výzvy, ceny a emoji, zvuky existujú', !zle.length, zle);
  ok('ukážky: 15 sekúnd, krížik po piatich', A.XFilm.T === 15000 && A.XFilm.KRIZIK === 5000);
  ok('ukážky: žiadny odkaz ani tlačidlo okrem krížika', (film[0].match(/createElement\('button'\)/g) || []).length === 1 && !/href|Rodic\.|\bgo\(/.test(film.join('\n')));
  ok('ukážky: bez nekonečných pohybov, rozmazania a konfiet', !/infinite|Infinity|filter:|konfet/i.test(css + film.join('\n')) && !/@keyframes|animation|transition/.test(css));
  ok('ukážky: súbory existujú a mimo appky ich nič nenačíta', U.SUBORY.every(f => fs.existsSync(path.join(R, f))) && !cit('zdroj/appka.html').includes('ukazky/'));
  { const zv = JSON.parse(cit('firebase.json')).hosting, ig = [].concat(zv)[0].ignore; ok('ukážky: priečinok sa nasadí na web', !ig.some(x => x.startsWith('ukazky')), ig); }
  // --- kedy smie ---
  const teraz = Date.now(), dnes = key(new Date(teraz)), vcera = key(new Date(teraz - 864e5)); X.ma = () => false; U.pokoj = () => true; st.dietaId = 'd1'; st.faza = 'appka'; st.view = 'domov'; U.start = teraz - 120000; U.inde = true; const nast = v => S.set(U.kluc(), v);
  nast(null); ok('ukážky: neznáme dieťa nič', !U.smie(teraz)); nast({ od: dnes }); ok('ukážky: prvý deň nič', !U.smie(teraz)); nast({ od: vcera }); ok('ukážky: ďalší deň po návrate áno', U.smie(teraz));
  const po = (kolko, min) => nast({ od: vcera, den: dnes, kolko, cas: teraz - min * 60000, n: kolko }); po(1, 2); ok('ukážky: do troch minút druhý nie', !U.smie(teraz)); po(1, 3); ok('ukážky: po troch minútach druhý áno', U.smie(teraz)); po(5, 4); ok('ukážky: šiesty áno', U.smie(teraz)); po(6, 600);
  ok('ukážky: siedmy v ten istý deň nie', !U.smie(teraz)); ok('ukážky: na druhý deň zase', U.smie(teraz + 864e5)); nast({ od: vcera });
  U.inde = false; ok('ukážky: bez návratu z inej obrazovky nie', !U.smie(teraz)); U.inde = true; U.start = teraz - 20000; ok('ukážky: hneď po štarte nie', !U.smie(teraz)); U.start = teraz - 120000;
  S.set('x-ukazky-vyp', true); ok('ukážky: vypnuté rodičom', !U.smie(teraz)); S.set('x-ukazky-vyp', false); X.ma = () => true; ok('ukážky: s X nikdy', !U.smie(teraz)); ok('ukážky: panel s X nemá vypínač', !U.html().includes('ukazky:deti')); X.ma = () => false;
  U.pokoj = () => false; ok('ukážky: keď appka niečo robí, nie', !U.smie(teraz)); U.pokoj = () => true;
  // po aktualizácii: jeden hneď, raz na verziu, bez ohľadu na prvý deň, návrat a čas od štartu
  { const V = S.get('x-ukazka-verzia', null), W = S.get('videl-verziu', 0), b = A.Novinky.bolo, ver = A.VERZIA_APPKY; ok('ukážky: verzia filmu je zapísaná hneď pri štarte', V !== null);
    S.set('x-ukazka-verzia', null); S.set('videl-verziu', 0); U.zacni(); ok('ukážky: nové zariadenie film po aktualizácii nedostane', S.get('x-ukazka-verzia', null) === ver);
    S.set('x-ukazka-verzia', null); S.set('videl-verziu', ver - 1); U.zacni(); S.set('videl-verziu', ver); U.zacni(); nast({ od: dnes }); U.inde = false; U.start = teraz; A.Novinky.bolo = false; ok('ukážky: po aktualizácii najprv okno Čo je nové', !U.smie(teraz)); A.Novinky.bolo = true; ok('ukážky: po aktualizácii hneď jeden', U.smie(teraz));
    X.ma = () => true; ok('ukážky: po aktualizácii s X nie', !U.smie(teraz)); X.ma = () => false; S.set('x-ukazky-vyp', true); ok('ukážky: po aktualizácii vypnuté rodičom nie', !U.smie(teraz)); S.set('x-ukazky-vyp', false);
    S.set('x-ukazka-verzia', ver); ok('ukážky: po aktualizácii len raz', !U.smie(teraz)); U.inde = true; U.start = teraz - 120000; A.Novinky.bolo = b; S.set('videl-verziu', W); S.set('x-ukazka-verzia', ver); }
  const rad = d => { st.dietaId = d; return [0, 1, 2, 3, 4, 5, 6].map(n => { nast({ od: vcera, n }); return U.naRade(); }); }; for (const d of ['d1', 'ukazkaemka01', 'q9']) { const r = rad(d); ok('ukážky: dokola všetkých šesť, ' + d, new Set(r.slice(0, 6)).size === 6 && r[6] === r[0], r); }
  const h = U.html(); ok('ukážky: rodič má šesť okien a vypínač', h.includes('Najviac šesť krátkych filmov denne') && U.NA_DEN === 6 && (h.match(/data-x="ukazky:hraj"/g) || []).length === 6 && h.includes('data-x="ukazky:deti"') && !/\p{Extended_Pictographic}/u.test(h));
};

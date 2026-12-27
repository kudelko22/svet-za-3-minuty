// Skúšky prémiových vecí Dedinky (5.25). Volá ich test-x.js. Ten si zoznam DED_VECI_X predtým vyprázdni, preto sa tu appka skladá nanovo.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
module.exports = (A, ok) => {
  const cit = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n'), html = require('./zloz.js').zloz(), skript = html.match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1];
  const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(cit).join('\n') + '\n' + skript;
  const B = new Function(src + '\nreturn { S, st, SvetomX, XVeci, XDed, Dedinka, DedX, DED_VECI, DED_VECI_X, DED_VEC, DED_REAKCIE, DED_POKOJ, DED_POHYBY, DED_ZIVE, DedZivot, DedStav, DS_SVIETI, DST_NA_STENU, dstStupen, dedinkaKresby, DEDINKA_VOLBY, dedMiesto, Zvuk };')();
  const { DED_VECI_X: V, dedinkaKresby: K, DEDINKA_VOLBY: VO, SvetomX: X, Dedinka: D, DedStav: T, st, S } = B;
  ok('dedinka: 32 vecí, 9 z Pro cesty', V.length === 32 && V.filter(v => v.pro).length === 9, V.length);
  ok('dedinka: id platné, bez zhody s inou vecou aj kresbou hry', V.every(v => /^[a-z0-9-]{1,22}$/.test(v.id)) && new Set([...B.DED_VECI, ...V].map(v => v.id)).size === B.DED_VECI.length + V.length);
  ok('dedinka: v obchode má každá cenu, z Pro cesty sa nekupuje', V.every(v => v.pro ? v.nekupne && !v.cena : v.cena >= 50 && v.cena <= 1500));
  ok('dedinka: hrad je lacnejší než najdrahšia bežná vec', Math.max(...V.map(v => v.cena)) <= Math.max(...B.DED_VECI.map(v => v.cena)));
  const pro = { '2027-01': ['ladovy-palac', 'ladova-sova', 'sane'], '2027-02': ['sapito', 'balonovy-obluk', 'strom-masiek'], '2027-03': ['kvetinovy-voz', 'vodny-mlyncek', 'strom-s-hniezdom'] };
  ok('dedinka: všetky veci z Pro cesty sú pripravené', Object.values(pro).flat().every(id => B.DED_VEC[id] && B.DED_VEC[id].pro));
  for (const v of V) {
    const id = v.id, zakl = K.telo ? K.telo(id) : K.svg(id, {}), r = K.RAMCEK[id], vol = VO[id] || {};
    ok('kresba ' + id, zakl.length > 700 && !/undefined|NaN|#[0-9a-f]{3,6}\b/i.test(zakl), zakl.length); ok('rámček ' + id, r && r.every(Number.isInteger) && r[2] <= (v.sirka === 2 ? 120 : 120) && r[3] <= 140, r);
    ok('značky sedia ' + id, (zakl.match(/<g[ >]/g) || []).length === (zakl.match(/<\/g>/g) || []).length);
    ok('voľby farieb ' + id, Object.keys(vol).length > 0 && Object.values(vol).every(h => h.length >= 2), vol); // rozdielny výsledok každej voľby stráži test.js pri všetkých kresbách
    if (v.sk !== 'nabytok') { ok('reakcia ' + id, !!B.DED_REAKCIE[id] && !!B.DED_REAKCIE[id].z); } else ok('reakcia v izbe ' + id, !!B.XDed.izba[id]);
    for (const [tab, poh] of [[B.DED_REAKCIE, B.DED_POHYBY], [B.DED_POKOJ, { ...B.DED_POHYBY, ...B.DED_ZIVE }]]) { const q = tab[id] || {}; if (q.t) ok('pohyb ' + id, !!poh[q.t]);
      (q.c || []).forEach(([c, p]) => ok(`časť ${c} ${id}`, zakl.includes('class="' + (c === 'vrtula' ? '' : 'dv-') + c) && !!poh[p]));
      (Array.isArray((q.e || [])[0]) ? q.e : q.e ? [q.e] : []).forEach(([n]) => { ok(`efekt ${n} ${id}`, !!B.DedZivot.efekty[n]); if (n === 'okna') ok('okná v kresbe ' + id, zakl.includes('fill="var(--dv-okno)"')); if (n === 'dym') ok('dym len z komína ' + id, zakl.includes('dv-usti')); }); }
    if (B.XDed.izba[id]) B.XDed.izba[id].p.forEach(([c]) => ok(`časť izby ${c} ${id}`, !c || zakl.includes('dv-zi-' + c)));
    if (v.sk === 'domcek') ok('dvere ' + id, Number.isFinite(K.dvereX(id)));
  }
  // okná sa po ťuku rozsvietia celou plochou: veľké sklo (skleník, rozeta) sa do toho nesmie počítať, inak žltá zaleje celú stavbu
  for (const v of V) if (/"okna"/.test(JSON.stringify([B.DED_REAKCIE[v.id], B.DED_POKOJ[v.id]])) || (B.DED_POKOJ[v.id] || {}).okna) for (const [, w] of (K.telo ? K.telo(v.id) : K.svg(v.id, {})).matchAll(/<path d="M(-?[\d.]+ -?[\d.]+[^"]*)"[^>]*fill="var\(--dv-okno\)"/g)) ok('okno nie je pol stavby ' + v.id, (w.match(/M/g) || []).length === 0 && w.length < 60, w);
  // izba: kresba má polohu v atribúte transform, preto sa smie hýbať len jej časť alebo obal
  ok('izba: celá vec sa hýbe cez obal, nie cez .dv', !/'\.dv'/.test(String(B.XDed.tukIzba)));
  ok('dedinka: v noci svietia lampa, most a huby', ['x-lampa', 'x-most', 'x-huby'].every(k => B.DS_SVIETI.has(k))); ok('dedinka: okno do vesmíru patrí na stenu', B.DST_NA_STENU.has('x-okno'));

  // --- obchod: s X sa kupuje, bez X je vec pokojne zamknutá, po skončení X ostáva dieťaťu ---
  const teraz = Date.now(), stav = o => ({ od: teraz - 864e5, dni: 365, vypnute: false, kod: 'a', ...o }), stareDieta = st.dietaId, telo = st.body;
  X.ucet('ux'); st.dietaId = 'dx'; st.body = 9000; D.d = null; D.klient && (D.d = null); const d = D.ziskaj();
  if (d) {
    d.dar = 99999; T.zap = true; st.view = 'dedinka'; T.sk = 'x'; let s = T.suflik();
    ok('bez X: karty sú zamknuté, bez ceny aj tlačidla na nákup', /x-dedinka-k zam/.test(s) && !/dst-cena/.test(s.slice(s.indexOf('dst-pas'))) && !/ kúpiť|€|popros/i.test(s.replace(/<[^>]*>/g, ' ')));
    ok('bez X sa nedá kúpiť', D.kup('x-hrad').chyba === 'svetom-x' && !D.vlastni('x-hrad')); ok('skupina má zlatý znak', /x-dedinka-chip/.test(s) && /x-dedinka-tab/.test(s)); ok('veci z Pro cesty v obchode nie sú', !/data-id="sapito"/.test(s));
    X.prijmi('ux', stav()); s = T.suflik(); ok('s X má karta cenu alebo stupeň stromu', T.odomknute(B.DED_VEC['x-huby']) ? /dst-cena/.test(s) : /dst-zamok/.test(s));
    const m0 = D.mesec(), k1 = D.kup('x-hrad'), kl = D.kluceMiest().filter(k => T.mozeNa('x-hrad', k)); ok('kúpa hradu', k1.ok && D.mesec() === m0 - 1300, k1); ok('hrad sa položí', kl.length > 1 && D.poloz('x-hrad', kl[0]).ok, kl.length); ok('druhý hrad nie', D.kup('x-hrad').chyba === 'uz-mam');
    T.oznac = kl[0]; const p = T.panelVeci(kl[0], D.vec(kl[0])); ok('panel: otočiť, uschovať a farby, bez predaja', /otoc/.test(p) && /uschovaj/.test(p) && /data-h="2"/.test(p) && !/predaj/.test(p)); T.oznac = null;
    ok('do domčeka na strome sa nábytok nemieša', T.mozeNa('x-postel', kl[1]) === false && T.mozeNa('x-okno', 's7') && !T.mozeNa('x-okno', 's1') && T.mozeNa('x-klavir', 's1') && !T.mozeNa('x-klavir', 's7'));
    ok('široká vec nejde na kraj pri ceste', D.kluceMiest().filter(k => /c4$/.test(k)).every(k => !T.mozeNa('x-zahrada', k)));
    X.prijmi('ux', stav({ vypnute: true })); ok('po skončení X hrad ostáva', D.vlastni('x-hrad') === 1); const kam = D.kluceMiest().find(k => k !== kl[0] && T.mozeNa('x-hrad', k)); ok('a dá sa presunúť, prefarbiť aj uschovať', D.presun(kl[0], kam).ok && (D.farby(kam, '21'), D.vec(kam)[2] === '21') && D.odober(kam).ok && D.batoh()['x-hrad'] === 1);
    // stará verzia appky postavila bežnú vec tam, kde stál široký hrad: bežná ostane, hrad sa vráti do batohu
    D.poloz('x-hrad', kam); D.uloz(); const kopia = m => { const c = JSON.parse(JSON.stringify(d)); B.DedX.oddel(c); if (m) c.miesta[m] = ['jablon', 0, '']; return B.DedX.spoj('dx', c); }, sused = kam.replace(/\d+$/, n => +n + 1);
    ok('uložený hrad sa načíta na svoje miesto', kopia().miesta[kam] && kopia().miesta[kam][0] === 'x-hrad' && !kopia().batoh['x-hrad']);
    for (const m of [kam, sused]) { const c = kopia(m); ok('obsadené miesto ' + m + ': hrad ide do batohu, nestratí sa', c.miesta[m][0] === 'jablon' && !Object.values(c.miesta).some(v => v[0] === 'x-hrad') && c.batoh['x-hrad'] === 1); }
    ok('nová sa nekúpi', D.kup('x-mlyn').chyba === 'svetom-x'); T.zap = false;
  } else ok('dedinka skúšobného dieťaťa', false);
  st.dietaId = stareDieta; st.body = telo; X.ucet(null);
};

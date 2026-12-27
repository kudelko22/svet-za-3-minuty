// Svetom X, bonusové témy: obrazovka, hľadanie, Uložené, Režim do auta, koniec X. Volá ich test-x.js; témy sú tu vymyslené, skutočné texty do repozitára nesmú.
const fs = require('fs'), path = require('path'), cit = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
module.exports = (A0, ok) => {
  const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(cit).join('\n') + '\n' + require('./zloz.js').zloz().match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1];
  const A = new Function(src + '\nreturn { S, st, views, byId, TV, SvetomX, XObsah, XT, dalsiaTema: t => dalsiaTemaAuto(t), autoPlan, startTema, Auto };')(), { S, st, SvetomX: X, XObsah: O, XT } = A, den = 864e5;
  const tema = (id, k, t, m = 'Vymyslený text.') => ({ id, k, t, m, s: 'Viac textu.', p: 'Skúška.', o: ['Prečo?'], r: [], z: [1, 2, 3].map(i => ({ q: 'Otázka ' + i + '?', a: [['⭐', 'Áno'], ['🌙', 'Nie']], w: 'Lebo.' })), kr: '<circle cx="50" cy="50" r="20" fill="#fff"/>' });
  const stare = { ...st }, zap = () => X.prijmi('ut', { od: Date.now() - den, dni: 365, vypnute: false, kod: 'a' }), vyp = () => X.prijmi('ut', { od: Date.now() - den, dni: 365, vypnute: true, kod: 'a' });
  Object.assign(st, { dietaId: 'xt1', faza: 'appka', view: 'temy', done: [], fav: [], q: '', kat: '', vek: 'mladsi' }); X.ucet('ut');
  const vstup = () => X.casti.temy.html.temy(), obr = () => A.views['x-temy']();
  X.prijmi('ut', null); ok('témy: bez X jeden pokojný riadok', (vstup().match(/<button/g) || []).length === 1 && /data-x-zamok="Bonusové témy"/.test(vstup()) && !/kúp|cena|€|zaplat/i.test(vstup()), vstup());
  ok('témy: bez X je zamknutá aj obrazovka', /data-x-zamok/.test(obr()) && !/data-start="x-/.test(obr())); zap(); ok('témy: X bez stiahnutých tém nič nesľubuje', vstup() === '' && /sťahujú/.test(obr()));
  O.prijmi('b1', JSON.stringify([tema('x-skus-a', 'veda', 'Skúška alfa', 'Slovo žltohnedý mamut.'), tema('x-skus-b', 'priroda', 'Skúška beta'), tema('x-skus-c', 'historia', 'Skúška gama')]));
  ok('témy: vstup otvára obrazovku a ukazuje počet', /data-x-otvor="temy"/.test(vstup()) && /3 témy/.test(vstup()) && (vstup().match(/data-obr="x-/g) || []).length === 3);
  { const f = { id: 'x-skus-a', ina: true }, g = { id: A.TV()[0].id, ina: true }; X.udalost('tema', f); X.udalost('tema', g); ok('témy: veta „najviac 10 hviezd“ je len pri bežnej téme', f.ina === false && g.ina === true); }
  const o = obr(); ok('témy: na obrazovke sú všetky, v oblastiach, s čítaním a Režimom do auta', ['a', 'b', 'c'].every(x => o.includes(`data-start="x-skus-${x}"`)) && (o.match(/skup-h/g) || []).length === 3 && /data-auto-start="x-skus-/.test(o) && /data-x-spat/.test(o));
  XT.sk = 'veda'; ok('témy: výber oblasti', /data-start="x-skus-a"/.test(obr().split('xt-chips')[1]) && !/data-start="x-skus-c"/.test(obr().split('xt-chips')[1])); XT.sk = 'nezmysel'; obr(); ok('témy: neznáma oblasť = všetky', XT.sk === '');
  st.q = 'ZLTOHNEDY'; ok('témy: hľadanie bez diakritiky aj v texte', XT.najdene().map(t => t.id).join() === 'x-skus-a'); st.q = '  '; ok('témy: prázdne hľadanie nič nepridá', XT.najdene().length === 0);
  st.q = ''; st.kat = 'fav'; st.fav = ['x-skus-b', 'x-uz-nie-je']; ok('témy: Uložené ukážu bonusovú, neznáma nevadí', XT.najdene().map(t => t.id).join() === 'x-skus-b'); st.kat = '';
  st.done = ['x-skus-a']; ok('témy: počet prebratých', XT.pocet().text === 'Prebraté 1 z 3'); ok('témy: Režim do auta pokračuje ďalšou bonusovou', A.dalsiaTema('x-skus-b').id === 'x-skus-c' && A.dalsiaTema('x-skus-c').id === 'x-skus-b');
  ok('témy: po bežnej téme ide bežná', !A.dalsiaTema(A.TV()[0].id).x); st.done = ['x-skus-a', 'x-skus-b', 'x-skus-c']; ok('témy: po poslednej bonusovej ide bežná', !A.dalsiaTema('x-skus-c').x && XT.dnes().length === 1);
  ok('témy: celá sa dá prečítať nahlas', A.autoPlan(A.byId('x-skus-a')).segs.length > 5);
  st.done = ['x-skus-a']; vyp(); const po = vstup(); ok('témy: po skončení X ostanú len prebraté', /data-start="x-skus-a"/.test(po) && !/x-skus-b/.test(po) && /data-x-zamok="Ďalšie bonusové témy"/.test(po) && !/data-start="x-skus-b"/.test(obr()));
  st.fav = ['x-skus-a', 'x-skus-b']; st.kat = 'fav'; ok('témy: po skončení X sú v Uložených len dostupné', XT.najdene().map(t => t.id).join() === 'x-skus-a'); st.kat = ''; O.zabudni(); ok('témy: zabudnuté témy nič nezhodia', XT.otv().length === 0 && XT.najdene().length === 0 && typeof obr() === 'string');
  X.ucet(null); Object.assign(st, stare);
  // zdrojáky nesmú obsahovať nahrané témy: v kóde časti nie je žiadne iné id x-… než skúšobné
  ok('témy: v kóde nie sú texty tém', !/\bkr:\s*'</.test(cit('zdroj/kod/44-x-temy.js')) && cit('zdroj/kod/44-x-temy.js').length < 12000);
};

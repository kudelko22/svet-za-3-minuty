/* Svetom X, časť Dedinka (prémiové veci). Patrí jej tento súbor, 24x-dedinka-data.js (zoznam DED_VECI_X), 79d-x-dedinka.css a kresby v dedinkaKresby (obrazky.js).
   Kúpa, stavanie, batoh aj ukladanie fungujú samy, keď je vec v DED_VECI_X a má kresbu s tým istým kľúčom.
   Tento súbor sa načíta skôr než Dedinka (24 až 27), preto sú tu len tabuľky; do Dedinky ich vloží XDed.pripoj() na konci 27-dedinka-stavanie.js. */
SvetomX.cast('dedinka', {
  prehlad: { por: 5, n: 'Prémiová Dedinka', p: 'Hrad, kolotoč, vodopád a ďalšie veci do Dedinky.', kresba: 'dedinka' },
  html: { obchod() { return XDed.tabula(); } }, // prvá v páse vecí skupiny Svetom X
  klik() { /* táto časť nemá vlastné tlačidlá */ },
});

const XDed = {
  // nočná tabuľka so znakom na začiatku prémiových vecí: hovorí, čo to je, nič neponúka
  tabula() { return `<div class="x-dedinka-tab">${xNebo(320, 120, 180, 22)}<span>${SvetomX.logo('x-dedinka-logo')}<small>Vzácne veci do Dedinky</small></span></div>`; },
  znak() { return SvetomX.znak('x-dedinka-roh'); }, // zlatý znak v rohu karty

  // pohyby častí po ťuknutí (tvar ako DED_POHYBY: d = trvanie, o = bod otáčania, k = [čas, x, y, otočenie, šírka, výška])
  pohyby: {
    'x-kon': { d: 1500, k: [[0], [.17, 0, -6], [.34, 0, 2], [.52, 0, -5], [.7, 0, 1.5], [.86, 0, -2], [1]] },
    'x-prud': { d: 1300, o: [.5, 0], k: [[0], [.2, 0, 0, 0, 1.12, 1.03], [.45, 0, 0, 0, .95, 1], [.7, 0, 0, 0, 1.06, 1.02], [1]] },
    'x-lod': { d: 2600, o: [1, .35], k: [[0], [.18, 0, 0, 3.2], [.42, 0, 0, -2.6], [.66, 0, 0, 1.6], [.85, 0, 0, -.6], [1]] },
    'x-visi': { d: 1700, o: [.5, 0], k: [[0], [.16, 0, 0, 10], [.38, 0, 0, -8], [.6, 0, 0, 5], [.8, 0, 0, -2.5], [1]] },
    'x-vlaj': { d: 1600, o: [.5, 0], k: [[0], [.2, 0, 0, 0, 1.07, 1.05], [.45, 0, 0, 2.5, .97, .98], [.7, 0, 0, -1.6, 1.03, 1.02], [1]] },
    'x-tubus': { d: 2400, o: [.2, 1], k: [[0], [.3, 0, 0, -13], [.55, 0, 0, -13], [.85, 0, 0, 1.5], [1]] },
    'x-para': { d: 1500, k: [[0], [.25, 0, -3, 0, 1.1, 1.18], [.55, 0, -5, 0, .92, 1.1, .5], [.8, 0, -1, 0, 1, 1, 1], [1]] },
    'x-drak': { d: 1000, k: [[0], [.16, 0, 0, 0, 1.06, .92], [.4, 0, -7, 0, .97, 1.05], [.62, 0, 0, 0, 1.05, .95], [.8, 0, -1.5], [1]] },
    'x-vtak': { d: 1000, k: [[0], [.16, 0, .5, 0, 1.08, .88], [.42, 0, -9, -8, .96, 1.06], [.68, 0, .5, 0, 1.06, .92], [1]] },
    'x-planety': { d: 1900, o: [.5, 1], k: [[0], [.25, 0, 0, 14], [.55, 0, 0, -11], [.8, 0, 0, 5], [1]] },
  },
  // pokojné pohyby: to isté, ale pomalé a malé
  zive: {
    'x-kon-t': { d: 3600, r: 420, k: [[0], [.28, 0, -3.4], [.56, 0, 1], [.8, 0, -1.6], [1]] },
    'x-prud-t': { d: 3000, r: 300, o: [.5, 0], k: [[0], [.3, 0, 0, 0, 1.05, 1.01], [.65, 0, 0, 0, .98, 1], [1]] },
    'x-lod-t': { d: 5200, o: [1, .35], k: [[0], [.25, 0, 0, 1.3], [.6, 0, 0, -1.1], [.85, 0, 0, .4], [1]] },
    'x-visi-t': { d: 3600, r: 260, o: [.5, 0], k: [[0], [.2, 0, 0, 4], [.45, 0, 0, -3.4], [.7, 0, 0, 2], [.88, 0, 0, -.8], [1]] },
    'x-tubus-t': { d: 4600, o: [.2, 1], k: [[0], [.35, 0, 0, -5], [.65, 0, 0, -5], [1]] },
    'x-para-t': { d: 3600, k: [[0], [.3, 0, -2, 0, 1.06, 1.1, .8], [.65, 0, -3, 0, .95, 1.06, .55], [1]] },
    'x-chvost-t': { d: 3400, o: [0, .1], k: [[0], [.25, 0, 0, -5], [.55, 0, 0, 4], [.8, 0, 0, -1.5], [1]] },
    'x-vtak-t': { d: 1800, r: 500, k: [[0], [.18, 0, 0, 0, 1.05, .93], [.42, 0, -3, 0, .98, 1.04], [.68, 0, 0, 0, 1.03, .96], [1]] },
  },
  reakcie: {
    'x-hrad': { c: [['vlajka', 'vlajka']], e: [['okna', 160], ['iskry', 0, -118]], z: 'oslava-mala' }, 'x-strom-dom': { c: [['zi-vedro', 'x-visi'], ['zi-rebrik', 'x-vlaj']], e: [['okna', 200], ['jablko', 27, -86]], z: 'krid' },
    'x-hvezdaren': { c: [['zi-tubus', 'x-tubus'], ['zi-planety', 'x-planety']], e: [['okna', 220], ['iskry', 24, -92]], z: 'star' }, 'x-mlyn': { c: [['vrtula', 'toc']], e: [['okna', 200]], z: 'whoosh' },
    'x-zahrada': { e: [['svetlo', -34, -20, 13], ['svetlo', 0, -46, 15], ['svetlo', 34, -20, 13], ['motyl', -30, -44], ['motyl', 26, -48, 2]], z: 'iskra' }, 'x-cajnik': { t: 'dom', c: [['zi-para', 'x-para']], e: [['okna']], z: 'boing' }, 'x-kolotoc': { c: [['zi-kon', 'x-kon'], ['vlajka', 'vlajka']], e: [['iskry', 0, -84]], z: 'cink' },
    'x-vodopad': { c: [['zi-prud', 'x-prud'], ['zi-prud2', 'x-prud']], e: [['kvapky', 2, -10, 1], ['ryba', -14, -2, .7]], z: 'pop' }, 'x-vzducholod': { c: [['zi-lod', 'x-lod']], z: 'whoosh' }, 'x-hniezdo': { c: [['zi-drak', 'x-drak']], e: [['iskry', 0, -66]], z: 'boing' },
    'x-most': { c: [['zi-lampiony', 'x-vlaj']], e: [['svetlo', -27, -26, 13], ['svetlo', -9, -32, 13], ['svetlo', 9, -32, 13], ['svetlo', 27, -26, 13]], z: 'okno' }, 'x-strom-priani': { c: [['zi-priania', 'x-vlaj']], e: [['iskry', 0, -34], ['listy', 0, -46, 'var(--dv-ruzova)']], z: 'star' },
    'x-huby': { t: 'skok', e: [['svetlo', 10, -24, 20], ['svetlo', -10, -16, 16]], z: 'boing' }, 'x-lampa': { c: [['zi-mesiac', 'x-visi']], e: [['svetlo', 13, -39, 24]], z: 'okno' }, 'x-lavicka': { t: 'dom', e: [['srdce']], z: 'tap' }, 'x-lev': { t: 'dom', e: [['iskry', -2, -60]], z: 'star' },
    'x-hodiny': { t: 'dom', e: [['iskry', 0, -40]], z: 'tick' }, 'x-kupalisko': { c: [['zi-vtak', 'x-vtak'], ['zi-vtak2', 'x-vtak']], e: [['kvapky', 0, -28]], z: 'pop' },
    'ladovy-palac': { e: [['okna', 160], ['sneh', 0, -104], ['sneh', -34, -72]], z: 'cink' }, 'ladova-sova': { t: 'dom', e: [['iskry', 0, -50], ['sneh', 0, -34]], z: 'iskra' }, 'sane': { c: [['zi-lampas', 'x-visi']], e: [['svetlo', 24, -33, 20], ['sneh', -8, -18]], z: 'cink' },
    'sapito': { t: 'sum', c: [['vlajka', 'vlajka']], e: [['iskry', 0, -96]], z: 'oslava-mala' }, 'balonovy-obluk': { t: 'kvet', c: [['zi-stuhy', 'x-visi']], z: 'pop' }, 'strom-masiek': { t: 'strom', c: [['zi-masky', 'x-vlaj']], e: [['iskry', 0, -60]], z: 'krid' },
    'kvetinovy-voz': { t: 'vozik', e: [['motyl', -14, -40], ['vcely', 18, -40]], z: 'tap' }, 'vodny-mlyncek': { c: [['zi-koleso', 'toc']], e: [['kvapky', 0, -8, 1]], z: 'whoosh' }, 'strom-s-hniezdom': { c: [['zi-vtacik', 'x-vtak']], e: [['listy', 0, -50, 'var(--dv-ruzova)'], ['srdce']], z: 'krid' },
  },
  // čo sa samo jemne pohne (naraz tri, v noci dve veci; strieda to DedZivot.pokoj)
  pokoj: {
    'x-hrad': { c: [['vlajka', 'vlnka']], okna: 1 }, 'x-strom-dom': { c: [['zi-vedro', 'x-visi-t']], okna: 1 }, 'x-hvezdaren': { c: [['zi-tubus', 'x-tubus-t']] }, 'x-mlyn': { c: [['vrtula', 'pomaly']] }, 'x-zahrada': { e: ['svetlo', 0, -46, 15] }, 'x-cajnik': { c: [['zi-para', 'x-para-t']], okna: 1 },
    'x-kolotoc': { c: [['zi-kon', 'x-kon-t']] }, 'x-vodopad': { c: [['zi-prud', 'x-prud-t'], ['zi-prud2', 'x-prud-t', 300]] }, 'x-vzducholod': { c: [['zi-lod', 'x-lod-t']] }, 'x-hniezdo': { c: [['zi-chvost', 'x-chvost-t']] }, 'x-most': { c: [['zi-lampiony', 'x-visi-t']] },
    'x-strom-priani': { c: [['zi-priania', 'x-visi-t']] }, 'x-lampa': { c: [['zi-mesiac', 'x-visi-t']] }, 'x-kupalisko': { c: [['zi-vtak', 'x-vtak-t'], ['zi-vtak2', 'x-vtak-t', 700]] },
    'ladovy-palac': { e: ['okna', 260] }, 'sane': { c: [['zi-lampas', 'x-visi-t']] }, 'sapito': { c: [['vlajka', 'vlnka']] }, 'balonovy-obluk': { c: [['zi-stuhy', 'x-visi-t']] }, 'strom-masiek': { c: [['zi-masky', 'x-visi-t']] }, 'vodny-mlyncek': { c: [['zi-koleso', 'pomaly']] }, 'strom-s-hniezdom': { c: [['zi-vtacik', 'x-vtak-t']] },
  },
  svieti: ['x-lampa', 'x-most', 'x-huby'], stena: ['x-okno'],
  pripoj() { Object.assign(DED_POHYBY, this.pohyby); Object.assign(DED_ZIVE, this.zive); Object.assign(DED_REAKCIE, this.reakcie); Object.assign(DED_POKOJ, this.pokoj); this.svieti.forEach(k => DS_SVIETI.add(k)); this.stena.forEach(k => DST_NA_STENU.add(k)); },

  // ---------- izba: ťuk na prémiový nábytok ----------
  // Celá vec sa hýbe cez obal: kresba (.dv) má svoju polohu v atribúte transform a animácia by ju prepísala.
  // [trieda časti alebo '' = celá vec, trvanie, bod otáčania, kroky]; kroky sú hodnoty transform v jednotkách kresby
  izba: {
    'x-postel': { z: 'boing', p: [['', 700, '50% 100%', ['none', 'scale(1.05, .93)', 'scale(.97, 1.05)', 'scale(1.02, .98)', 'none']]] },
    'x-klavir': { z: 'cink', p: [['nota', 900, '50% 100%', ['none', 'translateY(-4px) rotate(-6deg)', 'rotate(5deg)', 'translateY(-2px) rotate(-2deg)', 'none']]] },
    'x-vlacik': { z: 'whoosh', p: [['vlak', 1900, '50% 100%', ['none', 'translateX(5px)', 'translateX(-5px)', 'translateX(3px)', 'none']]] },
    'x-domcek': { z: 'zavri', p: [['dvierka', 1500, '0% 50%', ['none', 'scaleX(.25)', 'scaleX(.25)', 'none']]] },
    'x-okno': { z: 'star', p: [['raketa', 1500, '50% 50%', ['none', 'translate(2px, -2.5px)', 'translate(-3px, 3px)', 'none']], ['planeta', 1500, '50% 50%', ['none', 'rotate(-9deg)', 'rotate(6deg)', 'none']]] },
  },
  tukIzba(kl, el) {
    const v = Dedinka.vec(kl), r = v && this.izba[v[0]]; if (!r) return false; Zvuk.play(r.z);
    if (!tiche) r.p.forEach(([c, d, o, k]) => (c ? [...el.querySelectorAll('.dv-zi-' + c)] : [el]).forEach(n => { if (!n.animate || (n.getAnimations && n.getAnimations().length)) return; n.style.transformBox = 'fill-box'; n.style.transformOrigin = o; n.animate(k.map(t => ({ transform: t })), { duration: d, easing: 'ease-in-out' }); }));
    return true;
  },
};

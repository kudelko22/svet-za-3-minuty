/* Zvuky hier 5.18: každá hra má vlastný materiál a vlastnú malú sadu. Mená sú <sada>-<úloha>; úlohy tuk, ok, zle, kolo (nové kolo, nepovinné) a vyhra volá aj spoločný kód
   hier cez Zvuk.hra(úloha). Nesprávna odpoveď je vždy jemná a trochu vtipná. Nová hra: pridať recepty a riadok do ZVUK_SADY. */
const ZVUK_SADY = {
  pexeso: 'pexeso', pocitaj: 'pocitaj', iny: 'iny', hadaj: 'hadaj', tien: 'tien', sova: 'let', hviezdy: 'hviezdy', poradie: 'poradie', krtko: 'krtko', ine: 'ine',
  opakuj: 'opakuj', bubliny: 'bubliny', slovo: 'slovo', skladacka: 'skladacka', kosiky: 'kosiky', skryte: 'skryte', slabiky: 'slabiky', ypsilon: 'ypsilon', cesticka: 'cesticka', hodiny: 'hodiny',
  zvieromix: { tuk: 'zm-cvak', ok: 'zm-prekazka', zle: 'zm-blato', vyhra: 'zm-ciel' }, // 5.18 Zvieromix volá mená zm-* priamo, toto je pre spoločný kód
};
(() => {
  const { N, pridaj: P } = ZvukDielna, { G4, A4, C5, D5, E5, G5, A5, C6, D6, E6, G6, A6, C7 } = N;
  const ok = (n, dl, o, f) => P(n + '-ok', dl, 'sprava', { v: 2, zaklad: 'ok', ...o }, f), zle = (n, dl, o, f) => P(n + '-zle', dl, 'bezny', { v: 2, lad: .02, zaklad: 'bad', ...o }, f);
  const vyhra = (n, dl, f) => P(n + '-vyhra', dl, 'oslava', { oslava: 1, zaklad: 'win' }, f), tuk = (n, dl, o, f) => P(n + '-tuk', dl, 'tuk', { v: 3, lad: .04, drobny: 1, zaklad: 'tap', ...o }, f);

  // Pexeso: hrubé kartičky na stole
  tuk('pexeso', .2, { v: 4 }, (p, k) => { p.sum(0, .075, 1, 1300 + k * 120, 3000, .9, 'vlna'); p.sum(.07, .03, .9, 1200, 700, .9); p.drevo(.07, 560 + k * 35, .6); });
  ok('pexeso', .95, {}, (p, k) => { p.drevo(0, 620, .5); p.drevo(.05, 700, .5); p.hraj('str', [[.07, E5], [.07, G5, .8], [.2, k ? G5 : A5], [.2, C6, .9]], .7, .13); p.kal(.2, C6, .5, .2); });
  zle('pexeso', .5, {}, (p, k) => { p.sum(0, .08, .7, 2600, 1300, .9, 'vlna'); p.str(.02, k ? D5 : E5, .7, .07, .3); p.sum(.13, .09, .7, 2300, 1100, .9, 'vlna'); p.str(.16, C5, .7, .09, .3); });
  P('pexeso-lupa', .9, 'bezny', { zaklad: 'star' }, p => { p.hraj('sklo', [[0, C6], [.07, D6], [.14, E6], [.21, G6], [.3, A6, .7]], .55, .15); p.sum(0, .4, .12, 1500, 4200, 2, 'vlna'); });
  vyhra('pexeso', 1.5, p => { for (let i = 0; i < 9; i++) { p.sum(i * .042, .04, .5, 1700 + i * 130, 3400, 1, 'vlna'); p.drevo(i * .042 + .03, 560 + i * 45, .28); } p.hraj('str', [[.4, C5], [.5, E5], [.6, G5], [.7, C6, 1.1], [.7, E5, .6]], .8, .2); p.hraj('kal', [[.7, C6], [.82, E6, .5]], .6, .28); });

  // Koľko ich je?: počítadlo s drevenými guľôčkami
  P('pocitaj-kolo', .3, 'tuk', { v: 3, drobny: 1, zaklad: 'tap' }, (p, k) => { p.sum(0, .13, .25, 900, 1500, 2, 'vlna'); p.drevo(.12, 900, .8); p.drevo(.155, 1010 + k * 40, .5); });
  ok('pocitaj', .95, {}, (p, k) => { p.drevo(0, 880, .7); p.drevo(.06, 980, .6); p.mar(.06, G5, .7, .08); p.drevo(.16, 1100, .5); p.mar(.16, C6, 1, .13); p.kal(.16, k ? E5 : G5, .4, .2); });
  zle('pocitaj', .5, {}, (p, k) => { p.drevo(0, 900, .6); for (let i = 0; i < 4; i++) p.drevo(.09 + i * .055 + i * i * .006, 820 - i * 75, .5 - i * .08); p.mar(.09, k ? D5 : E5, .5, .06); p.mar(.24, C5, .5, .07); });
  vyhra('pocitaj', 1.45, p => { [G5, A5, C6, D6, E6].forEach((f, i) => { p.drevo(i * .1, 850 + i * 80, .5); p.mar(i * .1, f, .75, .09); }); p.mar(.58, C6, .9, .16); p.mar(.58, E5, .6, .16); p.kal(.58, G5, .6, .3); p.drevo(.58, 700, .5); p.kal(.7, G6, .3, .2); });

  // Ktorý je iný?: tri rovnaké kocky a jedna iná
  P('iny-kolo', .5, 'tuk', { v: 2, drobny: 1, zaklad: 'tap' }, (p, k) => { [0, .09, .18].forEach(t => p.drevo(t, 640, .7)); p.drevo(.3, k ? 1020 : 960, .8, .015); });
  ok('iny', .9, {}, (p, k) => { p.drevo(0, 640, .7); p.kvapka(.05, 520, .55, .03, 1.3); p.mar(.13, k ? E5 : G5, .7, .08); p.mar(.23, C6, 1, .12); p.str(.23, E6 / 2, .4, .13); });
  zle('iny', .5, {}, (p, k) => { p.drevo(0, 640, .7); p.ton(.05, .3, (x, s) => (k ? 430 : 460) * (1 - .18 * x) * (1 + .07 * Math.sin(s * 62)), .3, [1, .5, .25], .02, .2); p.drevo(.3, 480, .35); });
  vyhra('iny', 1.4, p => { [0, .1, .2].forEach(t => p.mar(t, G5, .7, .07)); p.mar(.32, C6, 1, .13); [.46, .54, .62].forEach((t, i) => p.mar(t, [A5, C6, D6][i], .7, .08)); p.mar(.74, E6, .8, .16); p.kal(.74, C6, .7, .3); p.kal(.74, G5, .5, .3); p.drevo(.74, 640, .4); });

  // Hádaj tému: záhada v obrázku, píšťalka sa pýta a odpovedá
  P('hadaj-kolo', .5, 'tuk', { v: 2, drobny: 1, zaklad: 'whoosh' }, (p, k) => { p.papier(0, .16, .5, 1000, 2600); p.pis(.13, k ? D5 : C5, .11, .5); p.pis(.24, k ? A5 : G5, .15, .5, (k ? A5 : G5) * 1.05); });
  ok('hadaj', .85, {}, (p, k) => { p.pis(0, G5, .09, .8); p.pis(.1, C6, .24, .9, C6); p.mar(0, G5, .4, .07); p.mar(.1, C5, .6, .12); p.kal(.1, k ? G5 : E5, .45, .2); });
  zle('hadaj', .55, {}, (p, k) => { p.pis(0, k ? 610 : 640, .14, .6, k ? 660 : 690); p.pis(.2, 590, .24, .6, 505, .012); });
  vyhra('hadaj', 1.45, p => { p.hraj('mar', [[0, C5], [.2, E5], [.4, G5], [.62, C5]], .5, .13); p.pis(0, G5, .1, .7); p.pis(.12, A5, .08, .6); p.pis(.2, C6, .16, .8); p.pis(.4, E6, .1, .55); p.pis(.52, D6, .08, .5); p.pis(.62, C6, .4, .8); p.kal(.62, E5, .5, .3); p.kal(.62, G5, .5, .3); });

  // Nájdi tieň: ticho, zamat a jemné sklo
  P('tien-kolo', .5, 'tuk', { v: 2, drobny: 1, zaklad: 'whoosh' }, (p, k) => { p.sum(0, .36, .7, 500, 1000, 1.6, 'vlna'); p.sklo(.2, k ? E5 : D5, .3, .1); });
  ok('tien', 1, {}, (p, k) => { p.sum(0, .16, .55, 700, 1700, 1.4, 'vlna'); p.sklo(.12, k ? G5 : A5, .7, .16); p.sklo(.22, C6, .9, .2); p.str(.12, C5, .45, .16, .2); p.drevo(.12, 520, .3); });
  zle('tien', .5, {}, (p, k) => { p.sum(0, .3, .8, 1300, 480, 1.3, 'vlna'); p.sklo(.05, E5, .5, .07); p.sklo(.19, k ? D5 : C5, .5, .1); });
  vyhra('tien', 1.6, p => { p.sum(0, .5, .35, 500, 2200, 1.3, 'vlna'); p.hraj('sklo', [[.1, G5], [.24, C6], [.38, E6], [.52, D6], [.68, G6, .7]], .7, .24); p.hraj('str', [[.1, C5], [.38, G4], [.68, C5]], .55, .26, .3); p.kal(.68, C6, .5, .3); });

  // Lietajúca sova: perie, vietor a ceruzky. Mávnutie je tiché, znie stále.
  P('let-tuk', .2, 'sum', { v: 3, lad: .06, drobny: 1, zaklad: 'krid' }, (p, k) => { p.sum(0, .13, 1, 560 + k * 50, 1350, .9, 'vlna'); p.sum(.03, .08, .35, 1800, 2600, 1, 'vlna'); });
  P('let-bod', .22, 'tuk', { v: 3, lad: .02, drobny: 1, zaklad: 'pop' }, (p, k) => { p.drevo(0, 1150 + k * 60, .6, .008); p.mar(.01, [G5, A5, C6][k], .5, .045); });
  P('let-ok', .6, 'bezny', { v: 6, stup: 1, drobny: 1, zaklad: 'coin' }, (p, k) => { const f = [G5, A5, C6, D6, E6, G6][k]; p.kal(0, f, .8, .12); p.pis(.02, f, .1, .3, f * 1.03); p.sum(0, .12, .2, 1200, 2600, 1, 'vlna'); });
  P('let-stit', .45, 'bezny', { zaklad: 'whoosh' }, p => { p.mar(0, G4, .7, .07); p.sum(0, .22, .6, 1700, 700, 1, 'vlna'); p.kal(.04, G5, .4, .1); });
  P('let-bonus', .8, 'sprava', { zaklad: 'star' }, p => { p.sum(0, .35, .4, 700, 3000, 1.2, 'vlna'); [G5, C6, E6].forEach((f, i) => { p.pis(i * .085, f, .09, .5); p.kal(i * .085, f, .6, .16); }); });
  zle('let', .5, { zaklad: 'bad' }, (p, k) => { p.drevo(0, 760, 1, .016); p.buch(0, .5, 150, 600); p.ton(.05, .3, (x, s) => (k ? 560 : 600) * (1 - .3 * x) * (1 + .06 * Math.sin(s * 75)), .2, [1, .3], .02, .2); p.zrnka(.08, .25, .25, 1800, 3600, 12, .002); });
  P('let-koniec', .75, 'bezny', { zaklad: 'bum' }, p => { [0, .11, .21, .3].forEach((t, i) => p.sum(t, .1, .7 - i * .1, 1200 - i * 160, 620 - i * 60, 1, 'vlna')); p.buch(.42, .9, 130, 540); p.listie(.44, .2, .35); });
  vyhra('let', 1.5, p => { p.sum(0, .55, .4, 600, 2600, 1.1, 'vlna'); p.pis(0, C5, .11, .6); p.pis(.12, G5, .11, .7); p.pis(.24, C6, .11, .7); p.pis(.36, E6, .3, .7, E6); p.hraj('kal', [[.12, C5], [.24, E5], [.36, G5], [.36, C6], [.7, G6, .4]], .7, .3); });

  // Chytaj hviezdičky: sklenené hviezdy do košíka, búrka len zabručí a spadne pár kvapiek
  P('hviezdy-ok', .5, 'bezny', { v: 6, stup: 1, zaklad: 'coin' }, (p, k) => { const f = [C6, D6, E6, G6, A6, C7][k]; p.sklo(0, f, .8, .1); p.kal(0, f / 2, .5, .09); p.drevo(.06, 700, .3); });
  P('hviezdy-velka', .9, 'sprava', { zaklad: 'star' }, p => { p.hraj('sklo', [[0, C6], [.05, E6], [.1, G6], [.16, C7, .8]], .6, .18); p.kal(.1, C6, .6, .22); p.kal(0, G5, .5, .18); p.drevo(.18, 600, .3); });
  zle('hviezdy', .6, {}, (p, k) => { p.sum(0, .4, 1, 520, 260, .8); p.sum(.07, .3, .6, 760, 330, .9); [.2, .29, .36].forEach((t, i) => p.kvapka(t, 900 + (k ? i : 2 - i) * 170, .3, .014, .7)); });
  P('hviezdy-stit', .4, 'bezny', { zaklad: 'whoosh' }, p => { p.mar(0, G4, .7, .07); p.sum(0, .2, .5, 1600, 600, 1, 'vlna'); p.sklo(.05, E6, .35, .1); });
  vyhra('hviezdy', 1.6, p => { [C6, E6, G6, D6, G6, C7].forEach((f, i) => p.sklo(i * .085, f, .5, .18)); p.hraj('kal', [[0, C5], [.17, G5], [.34, D5], [.55, C6], [.55, E5, .7]], .7, .3); p.sklo(.55, E6, .5, .24); for (let i = 0; i < 5; i++) p.drevo(.62 + i * .05, 640 + i * 60, .18); });

  // Zoraď čísla: drevený xylofón, čísla sú schody
  tuk('poradie', .4, { v: 6, stup: 1, lad: 0, drobny: 0, zaklad: 'pop' }, (p, k) => { p.mar(0, [C5, D5, E5, G5, A5, C6][k], 1, .085); p.drevo(0, 760, .3); });
  ok('poradie', 1, {}, (p, k) => { [G5, A5, C6].forEach((f, i) => p.mar(i * .065, f, .7, .07)); p.mar(.2, k ? E6 : C6, .9, .14); p.mar(.2, G5, .5, .14); p.kal(.2, C6, .4, .22); });
  zle('poradie', .5, {}, (p, k) => { p.mar(0, E5, .7, .05); p.mody(.01, E5 * 1.06, .5, .05, [[1, 1, 1], [2.7, .3, .4]]); p.drevo(.12, 520, .5); p.drevo(.19, 600, .35); p.drevo(.245, k ? 560 : 660, .22); });
  vyhra('poradie', 1.5, p => { [C5, D5, E5, G5, A5, C6, D6, E6].forEach((f, i) => p.mar(i * .06, f, .6 + i * .03, .08)); p.mar(.56, G5, .7, .16); p.mar(.56, C6, .8, .16); p.mar(.72, G6, .6, .16); p.kal(.72, C6, .6, .3); p.kal(.72, E5, .5, .3); });

  // Ťukaj krtkov: hlina, tráva, drevené kladivko a malé píp krtka
  P('krtko-vykuk', .2, 'sum', { v: 4, lad: .06, drobny: 1, zaklad: 'tick' }, (p, k) => { p.hlina(0, .07 + k * .008, .8); p.zrnka(.03, .1, .5, 1500, 3000, 8, .002); });
  P('krtko-ok', .42, 'bezny', { v: 4, lad: .03, zaklad: 'coin' }, (p, k) => { p.drevo(0, [600, 640, 570, 680][k], 1, .02); p.buch(0, .45, 145, 560); p.ton(.055, .11, x => [760, 840, 700, 900][k] * (1 + .45 * Math.sin(Math.PI * x)), .32, [1, .35, .12], .012, .06); p.hlina(.08, .06, .3); });
  P('krtko-zlaty', .85, 'sprava', { zaklad: 'star' }, p => { p.drevo(0, 640, .8, .02); p.buch(0, .35, 145, 560); p.ton(.05, .1, x => 900 * (1 + .4 * x), .25, [1, .3], .012, .05); p.hraj('kal', [[.12, G5], [.2, C6], [.28, E6]], .75, .18); p.sklo(.28, C7, .2, .14); });
  zle('krtko', .3, { drobny: 1, zaklad: 'tap', v: 3 }, (p, k) => { p.hlina(0, .1, 1); p.buch(0, .4, 120, 480 + k * 40); p.drevo(.02, 420, .2); });
  vyhra('krtko', 1.5, p => { [[0, 600], [.1, 600], [.2, 760], [.4, 600], [.5, 600], [.6, 760]].forEach(([t, f]) => p.drevo(t, f, .55, .018)); p.hraj('str', [[0, C5], [.1, E5], [.2, G5], [.4, D5], [.5, G5], [.6, C6]], .75, .13); [820, 960, 1100].forEach((f, i) => p.ton(.74 + i * .07, .07, x => f * (1 + .25 * x), .2, [1, .3], .01, .04)); p.kal(.74, C6, .6, .3); p.kal(.74, G5, .5, .3); });

  // Čo je iné?: zásuvka s kartičkami, správna dostane pečiatku
  P('ine-kolo', .4, 'tuk', { v: 2, drobny: 1, zaklad: 'karta' }, (p, k) => { [0, .06, .12, .18].forEach((t, i) => { p.sum(t, .05, .7, 1500 + i * 180, 2900, 1, 'vlna'); p.drevo(t + .035, 620 + i * (k ? 30 : 45), .35); }); });
  ok('ine', .95, {}, (p, k) => { p.buch(0, .8, 128, 560); p.sum(0, .045, .4, 1800, 800, .9); p.kal(.11, k ? A5 : G5, .7, .15); p.kal(.21, C6, .9, .22); p.str(.21, C5, .4, .15); });
  zle('ine', .5, {}, (p, k) => { p.sum(0, .16, .5, 700, 1300, 1.6, 'vlna'); p.drevo(.14, 460, .9, .018); p.drevo(.2, 520, .4); p.str(.14, k ? D5 : E5, .55, .07, .3); p.str(.27, C5, .5, .08, .3); });
  vyhra('ine', 1.5, p => { [0, .16, .32].forEach((t, i) => { p.buch(t, .55, 125 + i * 12, 540 + i * 50); p.kal(t, [C5, E5, G5][i], .7, .18); }); p.buch(.5, .8, 130, 600); p.hraj('kal', [[.5, C6], [.5, G5, .7], [.62, E6, .6], [.74, G6, .4]], .8, .3); p.str(.5, C5, .5, .24); });

  // Opakuj po mne: celé kolo zahrá tie isté štyri materiály; pauza na začiatku nechá dozvučať posledný tón dieťaťa
  ok('opakuj', 1, { v: 1 }, p => { p.mar(.24, C5, .5, .09); p.str(.3, E5, .5, .1, .6); p.sklo(.42, C6, .7, .17); p.kal(.36, G5, .6, .15); });
  zle('opakuj', .7, { v: 1, lad: 0 }, p => { p.str(.14, E5, .8, .07, .5); p.pis(.24, 610, .28, .55, 470, .02); p.mar(.48, C5, .6, .08); });
  P('opakuj-sanca', 1, 'bezny', { zaklad: 'heart' }, p => { p.buch(.22, .3, 150, 560); p.buch(.34, .22, 135, 520); p.kal(.24, G5, .7, .18); p.kal(.38, E5, .6, .18); p.sklo(.52, C6, .6, .2); });
  vyhra('opakuj', 1.6, p => { p.mar(0, C5, .8, .14); p.str(.14, E5, .75, .15, .7); p.pis(.28, G5, .15, .7); p.sklo(.44, C6, .9, .24); p.mar(.62, C5, .6, .14); p.str(.62, E5, .5, .18, .6); p.pis(.62, G5, .3, .4); p.sklo(.62, C6, .7, .26); p.kal(.78, E6, .4, .24); });

  // Bubliny s počtami: voda a mydlové bubliny
  P('bubliny-kolo', .4, 'tuk', { v: 3, drobny: 1, zaklad: 'pop' }, (p, k) => { [0, .07, .13, .18].forEach((t, i) => p.kvapka(t, [420, 560, 480, 660][(i + k) % 4], .5, .022, .9)); });
  P('bubliny-ok', .55, 'bezny', { v: 6, stup: 1, zaklad: 'coin' }, (p, k) => { p.sum(0, .012, .6, 2600, 1800, .8); p.kvapka(.004, 520 + k * 40, 1, .02, 1.8); p.kal(.09, [G5, A5, C6, D6, E6, G6][k], .7, .12); p.kvapka(.16, 900, .16, .014, .8); });
  zle('bubliny', .55, {}, (p, k) => { p.ton(0, .34, (x, s) => (k ? 420 : 460) * (1 - .25 * x) * (1 + .14 * Math.sin(s * 48)), .45, [1, .45, .2], .015, .2); p.kvapka(.3, 420, .5, .03, .5); p.kvapka(.39, 340, .4, .03, .5); });
  P('bubliny-stit', .4, 'bezny', { zaklad: 'whoosh' }, p => { p.kvapka(0, 600, .7, .04, .4); p.mar(0, G4, .5, .06); p.sklo(.05, E6, .3, .1); });
  vyhra('bubliny', 1.5, p => { [0, .1, .2, .3, .4].forEach((t, i) => { p.kvapka(t, 420 + i * 90, .7, .024, 1.5); p.kal(t + .02, [C5, E5, G5, A5, C6][i], .6, .16); }); p.hraj('kal', [[.56, C6], [.56, E5, .7], [.56, G5, .7], [.68, G6, .4]], .8, .3); [.7, .78, .84, .9].forEach((t, i) => p.kvapka(t, 700 + i * 160, .22, .016, 1.1)); });

  // Poskladaj slovo: drevené kocky s písmenami
  tuk('slovo', .35, { v: 6, stup: 1, lad: 0, drobny: 0, zaklad: 'pop' }, (p, k) => { p.drevo(0, 560 + k * 45, 1, .016); p.drevo(.045, 640 + k * 45, .4); p.str(.005, [C5, D5, E5, G5, A5, C6][k], .4, .07, .4); });
  ok('slovo', 1, {}, (p, k) => { for (let i = 0; i < 5; i++) p.drevo(i * .035, 560 + i * 70, .5); p.str(.19, G5, .7, .12); p.str(.28, C6, .9, .16); p.mar(.28, C5, .6, .13); p.kal(.28, k ? G5 : E5, .4, .2); });
  zle('slovo', .5, {}, (p, k) => { p.drevo(0, 620, .8, .016); [.1, .19, .25, .285].forEach((t, i) => p.drevo(t, 540 - i * 25, .65 - i * .12, .016)); p.str(.1, k ? E5 : D5, .45, .07, .3); p.str(.25, C5, .4, .08, .3); });
  vyhra('slovo', 1.5, p => { [C5, G5, E5, A5, G5, C6].forEach((f, i) => { p.str(i * .1, f, .75, .13, .55); p.drevo(i * .1, 560 + i * 50, .35); }); p.str(.64, C6, .9, .24, .5); p.str(.64, E5, .6, .24, .4); p.kal(.64, G5, .6, .3); p.kal(.76, E6, .35, .2); });

  // Skladačka: dielik sa zdvihne, posunie a s cvaknutím zapadne
  tuk('skladacka', .16, {}, (p, k) => { p.sum(0, .03, .4, 1900, 2900, 1, 'vlna'); p.drevo(.012, 820 + k * 60, .8, .009); });
  P('skladacka-poloz', .16, 'tuk', { v: 2, lad: .04, drobny: 1, zaklad: 'tap' }, (p, k) => { p.drevo(0, 520 + k * 40, .9, .012); p.sum(0, .03, .4, 1400, 700, .9); });
  zle('skladacka', .4, { v: 3, zaklad: 'whoosh' }, (p, k) => { p.sum(0, .2, .6, 900 + k * 80, 1900, 1.2, 'vlna'); p.zrnka(.02, .16, .25, 900, 2200, 12, .002); p.drevo(.19, 520, .5); p.drevo(.235, 470, .3); });
  ok('skladacka', .85, { v: 3 }, (p, k) => { p.sum(0, .09, .35, 1000, 2000, 1.2, 'vlna'); p.drevo(.08, 940, 1, .008); p.drevo(.1, 520, .9, .016); p.mar(.11, [G5, A5, E5][k], .6, .09); p.kal(.19, C6, .7, .2); });
  vyhra('skladacka', 1.55, p => { [0, .09, .17, .24, .3].forEach((t, i) => { p.drevo(t, 900 + i * 60, .6, .008); p.drevo(t + .015, 520 + i * 30, .5, .014); p.mar(t, [C5, E5, G5, A5, C6][i], .55, .09); }); p.hraj('kal', [[.46, G5], [.58, C6], [.58, E5, .7], [.7, E6, .5]], .85, .32); p.str(.58, C5, .5, .24); });

  // Do košíkov: prútený košík, ovocie a hračky
  // hneď prvý tón, vec letí pol sekundy a potom žuchne do košíka
  ok('kosiky', 1.15, { v: 3 }, (p, k) => { p.kal(0, [E5, G5, D5][k], .7, .12); p.sum(.05, .42, .16, 700, 1500, 1.2, 'vlna'); p.buch(.5, .6, 150, 600); p.zrnka(.5, .14, .5, 900, 2300, 14, .0025); p.kal(.53, G5, .6, .13); p.kal(.61, C6, .9, .16); });
  zle('kosiky', .55, {}, (p, k) => { p.zrnka(0, .1, .6, 800, 1900, 10, .003); p.kvapka(.1, 330, .6, .04, .8); p.buch(.26, .4, 140, 540); p.buch(.38, .22, 150, 580); p.str(.1, k ? E5 : D5, .4, .07, .3); p.str(.26, C5, .4, .08, .3); });
  P('kosiky-kolo', .22, 'tuk', { v: 2, lad: .04, drobny: 1, zaklad: 'tap' }, p => { p.zrnka(0, .11, .8, 900, 2200, 13, .0025); p.drevo(.03, 560, .4); });
  vyhra('kosiky', 1.5, p => { [0, .14, .28, .42].forEach((t, i) => { p.buch(t, .5, 150 + i * 14, 580 + i * 40); p.zrnka(t, .07, .4, 900, 2300, 6, .0025); p.str(t, [C5, E5, D5, G5][i], .75, .15, .5); }); p.hraj('kal', [[.6, C6], [.6, E5, .7], [.6, G5, .7], [.74, E6, .45]], .85, .3); p.str(.6, C5, .5, .24); });

  // Kto sa skryl?: krík zašuchoce a niekto vykukne
  tuk('skryte', .5, { v: 3, lad: .02, drobny: 0, zaklad: 'pop' }, (p, k) => { p.listie(0, .14, .7); p.pis(.12, [G5, A5, E5][k], .07, .6, [A5, C6, G5][k]); p.pis(.21, [C6, D6, A5][k], .09, .5); });
  ok('skryte', 1, {}, (p, k) => { p.listie(0, .15, .6); p.pis(.1, G5, .07, .6, A5); p.pis(.18, k ? D6 : C6, .1, .6); p.kal(.3, G5, .6, .15); p.kal(.38, C6, .9, .2); p.str(.38, C5, .4, .15); });
  zle('skryte', .5, {}, (p, k) => { p.listie(0, .26, .9); p.str(.12, k ? D5 : E5, .55, .07, .25); p.str(.26, C5, .5, .08, .25); });
  vyhra('skryte', 1.55, p => { p.listie(0, .2, .4); [[.1, G5], [.18, C6], [.3, G5], [.38, D6], [.5, E6]].forEach(([t, f]) => p.pis(t, f, .08, .55)); p.hraj('kal', [[.1, C5], [.3, D5], [.5, G5], [.64, C6], [.64, E5, .7]], .75, .3); p.listie(.62, .25, .3); p.pis(.72, G6, .06, .25); p.pis(.8, G6, .08, .25); });

  // Slabikový vláčik: vagónik sa pripojí, správne slovo odpíska a odíde
  tuk('slabiky', .35, { v: 4, stup: 1, lad: 0, drobny: 0, zaklad: 'pop' }, (p, k) => { p.drevo(0, 520 + k * 50, .9, .018); p.mody(.04, 1250 + k * 60, .22, .02, [[1, 1, 1], [1.6, .5, .7]]); p.drevo(.05, 700, .5); p.str(.01, [C5, E5, G5, A5][k], .5, .08, .4); });
  ok('slabiky', 1.45, { v: 1 }, p => { p.drevo(0, 620, .6, .018); for (const t of [.12, .36]) { const d = t > .2 ? .3 : .16; p.pis(t, G5, d, .5); p.pis(t, C6, d, .45); } [.72, .86, .98, 1.09, 1.19].forEach((t, i) => { p.sum(t, .08, .55 - i * .08, 1300, 700, .8); p.drevo(t, 480 + i * 20, .3 - i * .04); }); });
  zle('slabiky', .5, {}, (p, k) => { p.drevo(0, 480, .8, .02); p.drevo(.07, 540, .5, .02); p.sum(.1, .26, .5, 2100, 1200, 1.4, 'vlna'); p.str(.12, k ? E5 : D5, .4, .07, .3); p.str(.26, C5, .4, .08, .3); });
  vyhra('slabiky', 1.7, p => { for (let i = 0; i < 8; i++) { p.sum(i * .09, .06, i % 2 ? .3 : .5, 1300, 750, .9); p.drevo(i * .09, i % 2 ? 640 : 500, .35); } p.hraj('mar', [[0, C5], [.18, E5], [.36, G5], [.54, E5], [.72, C6]], .75, .11); p.pis(.74, G5, .13, .45); p.pis(.74, C6, .13, .45); p.pis(.92, G5, .38, .5); p.pis(.92, C6, .38, .5); p.kal(.92, E5, .5, .3); });

  // I alebo Y?: krieda a tabuľa
  P('ypsilon-kolo', .3, 'tuk', { v: 3, lad: .04, drobny: 1, zaklad: 'tap' }, (p, k) => { p.drevo(0, 820, .6, .008); p.sum(.01, .08, .6, 1900 + k * 150, 2700, 2, 'vlna'); p.drevo(.12, 860, .4, .008); p.sum(.13, .06, .45, 2700, 2000, 2, 'vlna'); });
  // hneď prvý tón, písmeno doletí a krieda ho dopíše
  ok('ypsilon', 1.2, {}, (p, k) => { p.kal(0, G5, .7, .13); p.sum(.05, .42, .1, 1000, 2000, 1.2, 'vlna'); p.drevo(.5, 780, .7, .01); p.sum(.52, .11, .4, 1900, 2700, 2, 'vlna'); p.kal(.52, C6, .9, .2); p.mar(.52, k ? E5 : C5, .5, .13); });
  zle('ypsilon', .6, {}, (p, k) => { p.drevo(0, 760, .5, .008); p.sum(.06, .15, .7, 1500, 900, 1, 'vlna'); p.sum(.22, .16, .6, 900, 1400, 1, 'vlna'); p.mar(.08, k ? D5 : E5, .5, .06); p.mar(.24, C5, .5, .08); });
  vyhra('ypsilon', 1.5, p => { [0, .09, .22, .31].forEach((t, i) => { p.drevo(t, 800 + (i % 2) * 90, .4, .008); p.sum(t, .07, .3, 1900, 2700, 2, 'vlna'); }); p.hraj('mar', [[0, E5], [.09, G5], [.22, A5], [.31, G5], [.46, C6], [.6, E6, .8]], .75, .1); p.hraj('kal', [[.6, C6], [.6, G5, .7], [.6, C5, .7], [.74, G6, .35]], .8, .3); });

  // Cestička: šípka na kamienku, krôčiky v tráve, klopanie na dvere domčeka
  tuk('cesticka', .18, {}, (p, k) => { p.drevo(0, 900 + k * 70, .9, .011); p.mar(0, G5, .25, .03); });
  P('cesticka-krok', .2, 'tuk', { v: 4, lad: .04, drobny: 1, zaklad: 'pop' }, (p, k) => { p.listie(0, .07, .6); p.buch(.01, .5, 150, k % 2 ? 640 : 560); p.mar(.012, k % 2 ? A5 : G5, .4, .035); });
  P('cesticka-zmaz', .22, 'tuk', { v: 2, lad: .03, drobny: 1, zaklad: 'whoosh' }, p => { p.sum(0, .12, .6, 2000, 1000, 1.2, 'vlna'); p.drevo(.11, 620, .6); });
  P('cesticka-chod', .6, 'bezny', { zaklad: 'start' }, p => { p.drevo(0, 640, .6); p.pis(.04, C5, .09, .6); p.pis(.15, G5, .16, .7); p.str(.15, C5, .4, .13); });
  P('cesticka-hviezda', .65, 'bezny', { zaklad: 'coin' }, p => { p.sklo(0, E6, .7, .14); p.sklo(.07, A6, .5, .14); p.kal(0, A5, .6, .15); });
  zle('cesticka', .5, {}, (p, k) => { p.buch(0, .8, 135, 520); p.listie(.03, .2, .7); p.ton(.1, .22, (x, s) => (k ? 590 : 620) * (1 - .2 * x) * (1 + .05 * Math.sin(s * 70)), .25, [1, .3], .02, .14); });
  ok('cesticka', 1.05, {}, (p, k) => { p.drevo(0, 540, .9, .02); p.drevo(.1, 540, .7, .02); p.drevo(.17, 580, .8, .02); p.kal(.27, k ? E5 : G5, .7, .16); p.kal(.36, C6, .95, .22); p.str(.36, C5, .4, .16); });
  vyhra('cesticka', 1.5, p => { [0, .12, .24, .36].forEach((t, i) => { p.buch(t, .3, 150, i % 2 ? 640 : 560); p.listie(t, .05, .25); }); p.hraj('str', [[0, G5], [.12, E5], [.24, G5], [.36, C6], [.52, E5], [.62, G5]], .75, .13); p.pis(.52, E6, .08, .4); p.pis(.62, D6, .08, .4); p.pis(.72, C6, .34, .55); p.kal(.72, C6, .7, .3); p.kal(.72, E5, .6, .3); });

  // Koľko je hodín?: drevené hodiny, kolieska a jemný gong
  P('hodiny-kolo', 1.05, 'tuk', { zaklad: 'tick' }, p => { for (let i = 0; i < 9; i++) p.drevo(i * .1 + i * i * .0022, i % 2 ? 980 : 780, .7 - i * .02, .009); });
  ok('hodiny', 1.25, {}, (p, k) => { p.drevo(0, 860, .5, .009); p.mody(.05, G5, .7, .2, [[1, 1, 1], [2.01, .35, .7], [2.98, .2, .5], [4.1, .06, .3]], .002); p.mody(.25, C6, .8, .26, [[1, 1, 1], [2.01, .3, .7], [2.98, .15, .5]], .002); p.kal(.25, k ? E5 : C5, .5, .26); });
  zle('hodiny', .55, {}, (p, k) => { p.drevo(0, 860, .6, .009); p.ton(.04, .36, (x, s) => (k ? 500 : 540) * (1 - .12 * x) * (1 + .1 * Math.exp(-2.5 * x) * Math.sin(s * 105)), .32, [1, .6, .35, .2], .004, .3); p.drevo(.36, 640, .3); });
  vyhra('hodiny', 1.7, p => { const g = (t, f, v) => p.mody(t, f, v, .24, [[1, 1, 1], [2.01, .32, .7], [2.98, .17, .5], [4.1, .05, .3]], .002); g(0, E5, .7); g(.17, C5, .7); g(.34, D5, .7); g(.51, G4, .8); g(.76, C6, .7); g(.76, E5, .6); g(.76, C5, .5); for (let i = 0; i < 8; i++) p.drevo(i * .17, i % 2 ? 980 : 780, .22, .008); p.kal(.93, G6, .3, .22); });

  // Zvieromix (hra 5.18): súčiastka, zviera, prekážky. Mená volá jej kód priamo.
  P('zm-cvak', .3, 'bezny', { v: 4, lad: .03, zaklad: 'tap' }, (p, k) => { p.drevo(0, 1000 + k * 60, .6, .007); p.drevo(.022, 540 + k * 25, 1, .017); p.kvapka(.03, 470, .35, .018, 1.2); p.str(.03, [C5, E5, G5, A5][k], .3, .05, .3); });
  P('zm-ozije', 1.25, 'sprava', { zaklad: 'win' }, p => { p.drevo(0, 540, .4); [0, .07, .13, .18].forEach((t, i) => p.kvapka(t, 360 + i * 90, .4, .024, 1.2)); p.ton(.27, .2, x => 480 + 520 * x, .3, [1, .5, .25, .1], .02, .05); p.ton(.52, .14, x => 900 + 180 * Math.sin(Math.PI * x), .28, [1, .4, .2], .015, .07); p.hraj('kal', [[.27, G5], [.37, C6], [.52, E6, .8]], .7, .24); p.str(.52, C5, .4, .2); });
  P('zm-krok', .16, 'tuk', { v: 4, lad: .06, drobny: 1, zaklad: 'tick' }, (p, k) => { p.buch(0, .7, 150 + k * 8, 520 + k * 45); p.zrnka(.005, .05, .3, 900, 2200, 5, .002); });
  P('zm-skok', .4, 'bezny', { v: 3, lad: .03, drobny: 1, zaklad: 'boing' }, (p, k) => { p.str(0, [C5, D5, E5][k], .4, .08, .5); p.ton(0, .24, (x, s) => (300 + k * 25) * (1 + 1.1 * x) * (1 + .05 * Math.sin(s * 110)), .6, [1, .6, .3, .12], .004, .16); });
  P('zm-plav', .45, 'tuk', { v: 3, lad: .05, drobny: 1, zaklad: 'krid' }, (p, k) => { p.sum(0, .3, .8, 520, 1300 + k * 120, 1.3, 'vlna'); p.kvapka(.14, 520 + k * 70, .35, .03, .9); p.kvapka(.23, 700 + k * 60, .25, .022, 1); });
  P('zm-kotul', .55, 'bezny', { v: 2, lad: .03, drobny: 1, zaklad: 'whoosh' }, (p, k) => { for (let i = 0; i < 7; i++) { p.buch(i * .062, .5 - i * .04, 135, 520 + 90 * Math.sin(i * 1.6 + k)); p.drevo(i * .062 + .02, 480 + (i % 2) * 90, .25); } p.sum(0, .45, .3, 600, 1100, 1.2, 'vlna'); });
  P('zm-strek', .5, 'bezny', { v: 3, lad: .05, drobny: 1, zaklad: 'pop' }, (p, k) => { p.sum(0, .28, .8, 1500, 3000, .8, 'vlna'); p.sum(0, .06, .5, 900, 1800, .8); for (let i = 0; i < 6; i++) p.kvapka(.08 + i * .05, 700 + p.r() * 700, .3 - i * .03, .014, 1); p.kvapka(0, 420 + k * 40, .4, .03, 1.4); });
  // blato: pľas, dlhé mľask a na konci bublinka
  P('zm-blato', .75, 'bezny', { v: 2, lad: .03, zaklad: 'bad' }, (p, k) => { p.sum(0, .14, 1, 1000, 380, .7); p.buch(0, .7, 120, 480); p.ton(.12, .26, (x, s) => (k ? 330 : 300) * (1 - .35 * x + .5 * x * x) * (1 + .12 * Math.sin(s * 60)), .5, [1, .8, .6, .35, .2], .03, .1); p.sum(.14, .22, .5, 500, 1100, 1.6, 'vlna'); p.kvapka(.42, 340, .5, .03, 1.4); p.kvapka(.53, 460, .35, .024, 1.4); });
  P('zm-prekazka', .8, 'sprava', { v: 3, zaklad: 'ok' }, (p, k) => { p.drevo(0, 600, .5); p.str(0, [E5, G5, D5][k], .7, .1); p.str(.09, [G5, A5, G5][k], .75, .12); p.kal(.18, [C6, D6, C6][k], .85, .18); p.sum(0, .2, .12, 1200, 2800, 1.2, 'vlna'); });
  P('zm-ciel', 1.7, 'oslava', { oslava: 1, zaklad: 'win' }, p => { [[0, 560], [.12, 560], [.18, 640], [.3, 560], [.42, 700], [.6, 560]].forEach(([t, f]) => { p.drevo(t, f, .5, .018); p.buch(t, .25, 140, 540); }); p.hraj('str', [[0, C5], [.12, G5], [.18, E5], [.3, A5], [.42, G5]], .8, .13); p.hraj('mar', [[.6, C6], [.6, E5], [.72, E6, .7]], .7, .15); p.kal(.6, G5, .7, .32); p.kal(.72, C6, .6, .32); p.ton(.86, .16, x => 760 + 320 * Math.sin(Math.PI * x), .2, [1, .4, .2], .015, .08); });
  P('zm-album', 1.2, 'sprava', { zaklad: 'cink' }, p => { p.papier(0, .2, .55, 1000, 3000); p.buch(.22, .6, 130, 560); p.hraj('kal', [[.32, E5], [.41, G5], [.5, C6]], .75, .24); p.sklo(.5, E6, .35, .2); p.sklo(.6, G6, .22, .18); });
})();

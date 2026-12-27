/* v59 Živá dedinka, 5.17 prepracovaná. Všetko, čo sa v dedinke hýbe, je mimo veľkej kresby: malé vrstvy v <div id="ds-zivot"> nad scénou (posúvajú sa s ňou)
   a kŕdlik v oblohe. Hýbe sa len transform a opacity cez Web Animations, takže pohyb kreslí grafická karta. Dôvod: každá zmena vnútri veľkej kresby
   (aj nadskočenie sliepky) prinútila prehliadač znova poskladať celú dedinku, na pomalom telefóne asi 20 ms na snímok.
   - okolie(): stále drobnosti v zábere (dym z komína, motýľ, v noci svetlušky), spolu najviac LIMIT vrstiev
   - host(): každých pár sekúnd jedna drobnosť navyše (vtáky, list, mlyn, zvieratko, vlajka, ryba)
   - pokoj(): domčeky žijú aj bez ťuknutia; striedavo sa v každom pohne jeho časť (DED_POKOJ), naraz len dva alebo tri v zábere
   - reaguj(): odpoveď na ťuk; každý domček a ozdoba má svoju (DED_REAKCIE). Vec sa na chvíľu nahradí kópiou vo vrstve, veci pred ňou tiež.
   Pri stavaní, skrytej stránke a obmedzení pohybu nič nebeží (ťuk vtedy len zaznie a rozsvieti). Štýly: 61b-dedinka-zivot.css. */

// pohyby: [čas 0–1, x, y, otočenie, šírka, výška, priehľadnosť, skosenie]; x a y sú v jednotkách kresby. d = trvanie, o = bod otáčania v rámčeku (0–1)
const DED_POHYBY = {
  dom: { d: 640, k: [[0], [.18, 0, 0, 0, 1.05, .93], [.42, 0, -2, 0, .97, 1.05], [.66, 0, 0, 0, 1.02, .98], [1]] },
  skok: { d: 700, k: [[0], [.18, 0, 0, 0, 1.08, .9], [.45, 0, -12, 0, .95, 1.06], [.72, 0, 0, 0, 1.07, .93], [1]] },
  strom: { d: 900, k: [[0], [.15, 0, 0, -3.5], [.35, 0, 0, 3.2], [.55, 0, 0, -2], [.75, 0, 0, 1], [1]] },
  kvet: { d: 800, k: [[0], [.2, 0, 0, -7, 1.04], [.45, 0, 0, 6], [.7, 0, 0, -2.5], [1]] },
  kyv: { d: 620, k: [[0], [.25, 0, 0, -4], [.55, 0, 0, 3.2], [.8, 0, 0, -1.2], [1]] },
  sum: { d: 1100, k: [[0], [.1, 0, 0, 0, 1.03, .97, 1, 4], [.22, 0, 0, 0, .98, 1.03, 1, -5], [.36, 0, 0, 0, 1.03, .98, 1, 4], [.52, 0, 0, 0, .98, 1.02, 1, -3], [.72, 0, 0, 0, 1.01, 1, 1, 1.5], [1]] },
  vlajka: { d: 1500, o: [0, .5], k: [[0], [.12, 0, 0, -8, .72], [.28, 0, 0, 6, 1.12], [.44, 0, 0, -7, .76], [.6, 0, 0, 5, 1.08], [.78, 0, 0, -3, .9], [1]] },
  vlnka: { d: 2600, o: [0, .5], k: [[0], [.2, 0, 0, -4, .86], [.42, 0, 0, 3, 1.05], [.64, 0, 0, -3, .9], [.82, 0, 0, 1.5, 1.02], [1]] },
  toc: { d: 2800, o: 0, e: 'cubic-bezier(.2, .6, .25, 1)', k: [[0], [1, 0, 0, 1080]] },
  pomaly: { d: 6400, o: 0, e: 'ease-in-out', k: [[0], [1, 0, 0, 360]] },
  zvon: { d: 2100, o: [.5, 0], k: [[0], [.1, 0, 0, 24], [.27, 0, 0, -21], [.44, 0, 0, 15], [.6, 0, 0, -10], [.76, 0, 0, 5], [.9, 0, 0, -2], [1]] },
  klobuk: { d: 1000, k: [[0], [.16, 0, 2, 0, 1.07, .86], [.38, 0, -8, -4, .96, 1.08], [.58, 0, 1, 1, 1.05, .93], [.76, 0, -2.4, 1.5], [1]] },
  hojda: { d: 2600, o: [.5, 0], k: [[0], [.14, 0, 0, 20], [.36, 0, 0, -17], [.56, 0, 0, 11], [.76, 0, 0, -6], [.9, 0, 0, 2], [1]] },
  // Zvieromix: chvost a chobot sa rozkývajú, žaba v okienku nadskočí
  chvost: { d: 700, o: [1, .8], k: [[0], [.22, 0, 0, 12], [.5, 0, 0, -10], [.76, 0, 0, 5], [1]] },
  chobot: { d: 700, o: [0, .8], k: [[0], [.22, 0, 0, -13], [.5, 0, 0, 9], [.76, 0, 0, -4], [1]] },
  vozik: { d: 1300, k: [[0], [.12, -2, 0, -2], [.42, 11, 0, 1.5], [.55, 11, 0, 0], [.86, -1, 0, -1], [1]] },
};

// t = pohyb celej veci, c = pohyb častí [trieda v kresbe, pohyb], e = efekty [názov, údaje…] (body v súradniciach kresby, päta je 0, 0), z = zvuk
const DED_REAKCIE = {
  // domčeky: každý inak; dym má len ten, čo má v kresbe komín (značka dv-usti)
  stan: { t: 'sum', c: [['vlajka', 'vlajka']], e: [['prach', 0, 0]], z: 'krid' },
  chalupka: { t: 'dom', e: [['okna'], ['dym']], z: 'okno' },
  hrib: { c: [['klobuk', 'klobuk']], e: [['dym'], ['okna']], z: 'boing' },
  stodola: { e: [['vrata'], ['slama', 0, -8]], z: 'zavri' },
  vezicka: { c: [['vlajka', 'vlajka']], e: [['okna', 260]], z: 'okno' },
  mlyn: { c: [['vrtula', 'toc']], z: 'whoosh' },
  zamocek: { c: [['vlajka', 'vlajka']], e: [['okna', 180]], z: 'oslava-mala' },
  iglu: { t: 'dom', c: [['vlajka', 'vlajka']], e: [['sneh', 0, -28]], z: 'pop' },
  sklenik: { e: [['lesk'], ['motyl', 0, -44]], z: 'iskra' },
  zvonica: { c: [['zvon', 'zvon']], z: 'cink' },
  // hry (zatiaľ len Zvieromix): spustí ich DedScena.hraj tesne pred obláčikmi
  zvieromix: { c: [['zm-chvost', 'chvost'], ['zm-chobot', 'chobot'], ['zm-zaba', { d: 520, k: [[0], [.3, 0, 2], [.6, 0, -1], [1]] }]], e: [['iskry', 0, -66]], z: 'pop' },
  // stromy
  ker: { t: 'strom', e: [['listy', 0, -16]], z: 'krid' }, gulaty: { t: 'strom', e: [['listy', 0, -44]], z: 'krid' }, smrek: { t: 'strom', e: [['listy', 0, -36, 'var(--leaf-d)']], z: 'krid' },
  breza: { t: 'strom', e: [['listy', 0, -48, 'var(--dv-breza)']], z: 'krid' }, jablon: { t: 'strom', e: [['jablko', 10, -30], ['listy', -8, -44]], z: 'krid' }, jesen: { t: 'strom', e: [['listy', 0, -44, 'var(--sun-d)']], z: 'krid' },
  ceresna: { t: 'strom', e: [['listy', 0, -44, 'var(--dv-ruzova)']], z: 'krid' }, palma: { t: 'strom', e: [['listy', 6, -60]], z: 'krid' },
  // kvety a ploty
  kvety: { t: 'kvet', e: [['motyl', 0, -20]], z: 'pop' }, tulipany: { t: 'kvet', e: [['motyl', 0, -24, 1]], z: 'pop' }, slnecnica: { t: 'kvet', e: [['vcely', 0, -44]], z: 'pop' }, zahradka: { t: 'kvet', e: [['motyl', 0, -26, 2]], z: 'pop' },
  huby: { t: 'skok', e: [['iskry', 0, -20]], z: 'boing' }, plot: { t: 'kyv', e: [['vtacik', 6, -24]], z: 'tap' }, zivyplot: { t: 'strom', e: [['listy', 0, -16, 'var(--leaf-d)']], z: 'krid' }, mostik: { t: 'dom', z: 'tap' }, kamen_cesta: { t: 'dom', z: 'tick' },
  // zvieratká
  sliepka: { t: 'skok', e: [['srdce']], z: 'pop' }, kacka: { t: 'skok', e: [['srdce']], z: 'pop' }, zajac: { t: 'skok', e: [['srdce']], z: 'boing' }, jez: { t: 'skok', e: [['srdce']], z: 'pop' }, macka: { t: 'skok', e: [['srdce']], z: 'pop' },
  ovca: { t: 'skok', e: [['srdce']], z: 'pop' }, pes: { t: 'skok', e: [['srdce']], z: 'pop' }, krava: { t: 'skok', e: [['srdce']], z: 'pop' }, budka: { t: 'dom', e: [['srdce']], z: 'pop' },
  // ozdoby
  schranka: { t: 'kyv', e: [['list', 0, -40]], z: 'karta' }, sud: { t: 'kyv', e: [['kvapky', 0, -23]], z: 'pop' }, kamene: { t: 'dom', e: [['lienka', 0, -18]], z: 'tick' }, seno: { t: 'dom', e: [['slama', 0, -26]], z: 'krid' },
  vlajocky: { t: 'sum', z: 'krid' }, lampa: { e: [['svetlo', 0, -46, 26]], z: 'okno' }, lampas: { t: 'kyv', e: [['svetlo', 11, -28, 22]], z: 'okno' }, lucerny: { t: 'sum', e: [['svetlo', -11, -21, 13], ['svetlo', 11, -21, 13]], z: 'okno' },
  lavicka: { t: 'dom', e: [['vtacik', 0, -30]], z: 'tap' }, strasiak: { t: 'kyv', e: [['vtacik', 16, -34]], z: 'krid' }, hojdacka: { c: [['sedadlo', 'hojda']], z: 'whoosh' }, studna: { t: 'dom', e: [['kvapky', 0, -20]], z: 'pop' },
  jazierko: { e: [['ryba', 0, -5, .8]], z: 'pop' }, rybnik: { e: [['ryba', 4, -6, .9]], z: 'pop' }, fontana: { e: [['kvapky', 0, -38, 1]], z: 'pop' }, socha: { t: 'dom', e: [['iskry', 0, -34]], z: 'star' }, snehuliak: { t: 'kyv', e: [['sneh', 0, -34]], z: 'pop' },
  polienka: { t: 'dom', e: [['lienka', 2, -28]], z: 'tap' }, vetrnik: { c: [['vrtula', 'toc']], z: 'whoosh' }, vtacibudka: { t: 'kyv', e: [['vtacik', 0, -40]], z: 'pop' }, piesok: { t: 'dom', e: [['prach', 0, -10]], z: 'krid' },
  vozik: { t: 'vozik', z: 'tap' }, ul: { t: 'kyv', e: [['vcely', 0, -30]], z: 'krid' }, obluk: { t: 'kvet', e: [['listy', 0, -48, 'var(--pink, var(--dv-ruzova))']], z: 'krid' },
};

// ---------- domčeky žijú aj bez ťuknutia (27. 12. 2026) ----------
// pokojné pohyby častí: r = o koľko ms neskôr začne ďalšia rovnaká časť, l = počas pohybu sa časť rozsvieti; ostatné ako DED_POHYBY
const dedLet = f => ({ d: 4200, r: 0, e: 'linear', o: f ? [f > 0 ? 1 : 0, .8] : [.5, .5], k: Array.from({ length: 43 }, (_, i) => { const u = i / 42, s = Math.sin(Math.PI * u); return [u, 1.6 * Math.sin(2 * Math.PI * u), -5 * s * s, f ? f * 26 * Math.min(1, 3 * s) * Math.sin(16 * Math.PI * u) : 0]; }) });
const DED_ZIVE = {
  otoc: { d: 3200, o: [.5, .5], k: [[0], [.17, 0, -1.6, 0, .05, 1.02], [.34, 0, -2, 0, 1, 1.02], [.6, 0, -2, 0, 1, 1.02], [.77, 0, -1.6, 0, .05, 1.02], [1]] },
  hop: { d: 950, r: 340, k: [[0], [.18, 0, 0, 0, 1.07, .91], [.45, 0, -4.2, 0, .97, 1.05], [.72, 0, 0, 0, 1.05, .94], [1]] },
  pulz: { d: 1100, r: 420, o: [.5, .5], k: [[0], [.35, 0, 0, 0, 1.16, 1.16], [.62, 0, 0, 0, 1.12, 1.12], [1]] },
  farba: { d: 900, r: 620, l: 1, o: [.5, .5], k: [[0], [.3, 0, 0, 0, 1.1, 1.1], [.7, 0, 0, 0, 1.1, 1.1], [1]] },
  kolisa: { d: 3200, r: 360, o: [.5, .5], k: [[0], [.2, 0, -.8, -9, 1.04, 1.04], [.45, 0, -.8, 8, 1.04, 1.04], [.68, 0, 0, -5], [.86, 0, 0, 2], [1]] },
  visi: { d: 3600, r: 260, o: [.5, 0], k: [[0], [.16, 0, 0, 13], [.38, 0, 0, -11], [.58, 0, 0, 7], [.78, 0, 0, -4], [.92, 0, 0, 1.2], [1]] },
  vznos: { d: 4200, r: 460, o: [.5, .5], k: [[0], [.25, 1.2, -2.8, 2], [.5, 0, -5, 0, 1.02, 1.02], [.75, -1.2, -2.4, -2], [1]] },
  lietaj: dedLet(0), 'mavaj-l': dedLet(1), 'mavaj-p': dedLet(-1),
  cupni: { d: 3600, k: [[0], [.1, 0, -.6, 0, .97, 1.05], [.2, 0, 0, 0, 1.06, .56], [.5, 0, 0, 0, 1.06, .56], [.6, 0, 0, 0, .95, 1.07], [.7], [1]] },
  kvietok: { d: 3000, o: [.3, 1], k: [[0], [.25, 0, 0, 10], [.55, 0, 0, -8], [.8, 0, 0, 3], [1]] },
  kuk: { d: 3800, o: [.5, .5], k: [[0], [.1, -2, 0], [.36, -2, 0], [.46, 1.3, .2], [.72, 1.3, .2], [.78, 1.3, .2, 0, 1, .12], [.84, 0, 0], [1]] },
  lupa: { d: 3800, o: [.4, .4], k: [[0], [.25, 1.5, -2.2, -7], [.6, -1.5, -1, 6], [1]] },
  minuty: { d: 6400, o: 0, e: 'cubic-bezier(.45, 0, .3, 1)', k: [[0], [1, 0, 0, 360]] }, hodiny: { d: 6400, o: 0, e: 'cubic-bezier(.45, 0, .3, 1)', k: [[0], [.82, 0, 0, 30], [1]] },
  'sip-p': { d: 2600, o: [0, .5], k: [[0], [.22, 0, 0, -6], [.5, 0, 0, 5], [.76, 0, 0, -2], [1]] }, 'sip-l': { d: 2600, o: [1, .5], k: [[0], [.26, 0, 0, 6], [.54, 0, 0, -5], [.8, 0, 0, 2], [1]] },
  zvonik: { d: 3000, o: [.5, 0], k: [[0], [.14, 0, 0, 17], [.36, 0, 0, -14], [.56, 0, 0, 9], [.75, 0, 0, -5], [.9, 0, 0, 2], [1]] },
  dych: { d: 3600, k: [[0], [.3, 0, -1.2, -1.2, 1.02, 1.05], [.6, 0, 0, 1, 1.02, .97], [1]] },
  chvost: { d: 3400, o: [1, .8], k: [[0], [.25, 0, 0, 8], [.55, 0, 0, -6], [.8, 0, 0, 3], [1]] }, chobot: { d: 3400, r: 0, o: [0, .8], k: [[0], [.3, 0, 0, -8], [.6, 0, 0, 6], [.84, 0, 0, -2], [1]] }, zaba: { d: 3000, k: [[0], [.12, 0, 2.6], [.34, 0, 2.6], [.44, 0, -1], [.54], [1]] },
};
// čo v ktorom domčeku žije: c = časti [trieda, pohyb], e = efekt, noc = 1: v noci sa namiesto toho rozsvietia okná; okna = 1: v noci okrem pohybu aj okná
const DED_POKOJ = {
  pexeso: { c: [['zi-karta', 'otoc']] }, pocitaj: { c: [['zi-jablko', 'hop']] }, iny: { c: [['zi-okno', 'kolisa']] }, hadaj: { c: [['zi-minca', 'otoc']] }, tien: { c: [['zi-hv', 'kolisa'], ['zi-tien', 'kolisa', 420]] },
  sova: { c: [['zi-kridlo-l', 'mavaj-l'], ['zi-kridlo-p', 'mavaj-p'], ['zi-sova', 'lietaj']] }, hviezdy: { c: [['zi-hv', 'visi']] }, poradie: { c: [['zi-cislo', 'hop']] }, krtko: { c: [['zi-krtko', 'cupni'], ['zi-kvet', 'kvietok']] },
  ine: { c: [['zi-karta', 'pulz']] }, opakuj: { c: [['zi-farba', 'farba']] }, bubliny: { c: [['zi-bublina', 'vznos']] }, slovo: { c: [['zi-pismeno', 'hop']] }, skladacka: { c: [['zi-dielik', 'vznos']] }, kosiky: { c: [['zi-ovocie', 'hop']] },
  skryte: { c: [['zi-oko', 'kuk'], ['zi-lupa', 'lupa']] }, slabiky: { c: [['zi-slabika', 'hop']] }, ypsilon: { c: [['zi-zvon', 'zvonik'], ['zi-pismeno', 'pulz']] }, cesticka: { c: [['zi-sipka-p', 'sip-p'], ['zi-sipka-l', 'sip-l']] }, hodiny: { c: [['zi-hodiny', 'hodiny'], ['zi-minuty', 'minuty']] },
  zvieromix: { c: [['zm-chvost', 'chvost'], ['zm-chobot', 'chobot'], ['zm-zaba', 'zaba']] }, domov: { c: [['vlajka', 'vlnka']], okna: 1 },
  stan: { c: [['vlajka', 'vlnka']] }, chalupka: { e: ['okna', 260] }, hrib: { c: [['klobuk', 'dych']] }, stodola: { e: ['vrata'], noc: 1 }, vezicka: { c: [['vlajka', 'vlnka']] }, mlyn: { c: [['vrtula', 'pomaly']] }, zamocek: { c: [['vlajka', 'vlnka']] }, iglu: { c: [['vlajka', 'vlnka']] }, sklenik: { e: ['lesk'], noc: 1 }, zvonica: { c: [['zvon', 'zvonik']] },
};

// malé kresby častíc (stred 0, 0)
const DED_CASTICE = {
  dym: '<path d="M-5.4 3.2a3.5 3.5 0 0 1 .2-7a4.6 4.6 0 0 1 8.6-1a4 4 0 0 1 2 8z" fill="var(--dv-dym)" stroke-width="1.3"/>',
  srdce: '<path d="M0 6c-5-3.4-7-6-7-8.4a3.5 3.5 0 0 1 7-1.4a3.5 3.5 0 0 1 7 1.4c0 2.4-2 5-7 8.4z" fill="var(--coral)" stroke-width="1.3"/>',
  kvapka: '<path d="M0 -4.4c2.6 3.2 3.4 4.6 3.4 6a3.4 3.4 0 0 1-6.800 0c0-1.400.8-2.800 3.400-6z" fill="var(--ds-voda-l)" stroke-width="1.2"/>',
  vlocka: '<g fill="none"><path d="M0 -4V4M-3.500 -2L3.500 2M-3.500 2L3.500 -2" stroke-width="3.400" opacity=".55"/><path d="M0 -4V4M-3.500 -2L3.500 2M-3.500 2L3.500 -2" stroke="#fff" stroke-width="1.700"/></g>',
  slama: '<g fill="none"><path d="M-5 1.500Q0 -2 5 .5" stroke-width="3.200"/><path d="M-5 1.500Q0 -2 5 .5" stroke="var(--sun)" stroke-width="1.600"/></g>',
  iskra: '<path d="M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6z" fill="var(--sun)" stroke-width="1.200"/>',
  list: '<path d="M-9 -6h18v12h-18z" fill="var(--dv-krem)" stroke-width="1.500"/><path d="M-9 -6L0 1.600 9 -6" fill="none" stroke-width="1.300"/><circle cy="1.200" r="2" fill="var(--coral)" stroke-width="1"/>',
  lienka: '<path d="M-5 2a5 4.600 0 0 1 10 0z" fill="var(--coral)" stroke-width="1.300"/><path d="M0 -2.400V2" stroke-width="1"/><path d="M-2.400 -.4h.1M2.400 0h.1" stroke-width="1.700"/><path d="M5 2a2.200 2.200 0 0 0 0-3.600" fill="var(--ink)" stroke-width="1.200"/>',
  jablko: '<circle r="3.800" fill="var(--coral)" stroke-width="1.300"/><path d="M0 -3.800l1-2.400" stroke-width="1.200"/><circle cx="-1.300" cy="-1.300" r="1" fill="#fff" stroke="none"/>',
  prach: '<circle r="4" fill="var(--ds-cesta-l)" stroke-width="1"/>',
  vcela: '<path d="M-.6 -1.600q-3.400-4.400-.6-5 2.400.4 1.800 4.600 1.600-3.600 3.600-2.600.8 2-3 3.600z" fill="var(--sky-l)" stroke-width=".9"/><ellipse rx="3.400" ry="2.500" fill="var(--sun)" stroke-width="1.100"/><path d="M-.6 -2.200v4.400M1.300 -1.900v3.800" stroke-width="1.100"/>',
  ryba: '<path d="M-7 0q7-6 14 0q-7 6-14 0zM-7 0l-5-3.600v7.200z" fill="var(--coral)" stroke-width="1.400"/><path d="M-1 -2.600q2 2.600 0 5.200" fill="none" stroke-width=".9" opacity=".5"/><circle cx="3.600" cy="-.8" r="1" fill="var(--ink)" stroke="none"/>',
  kruh: '<ellipse rx="14" ry="4.200" fill="none" stroke="#fff" stroke-width="1.800"/>',
};
const DED_MOTYLE = [['var(--coral)', 'var(--sun)'], ['var(--violet)', 'var(--sky-l)'], ['var(--sky)', 'var(--dv-j-sun)']];
const dedMotyl = ([a, b]) => `<path d="M0 0C-4 -9 -13 -11 -12 -4C-11 0 -5 1 0 0ZM0 0C-3 5 -10 8 -9 3C-8 0 -4 0 0 0ZM0 0C4 -9 13 -11 12 -4C11 0 5 1 0 0ZM0 0C3 5 10 8 9 3C8 0 4 0 0 0Z" fill="${a}" stroke-width="1.5"/><path d="M-7 -5h.1M7 -5h.1" stroke="${b}" stroke-width="3.6"/>`;
const dedVtacik = f => [`<path d="M-7 1l-6-2.400 1 4.400z" fill="${f}" stroke-width="1.200"/><path d="M-8 1C-7 -5 1 -8 5 -5c3 .2 4.600 2.400 4 5C7.600 5 -5 7 -8 1z" fill="${f}" stroke-width="1.400"/><path d="M9 -3l4 1.400-4 1.600z" fill="var(--sun)" stroke-width="1"/><circle cx="5.400" cy="-2.400" r="1" fill="var(--ink)" stroke="none"/>`,
  `<path d="M-1 0Q-3 -8 -9 -9Q-8 -1 2 1z" fill="var(--dv-krem)" stroke-width="1.300"/>`];

const DedZivot = {
  LIMIT: 6, m: null, behy: [], stale: [], _posl: '', _noc: null,
  ticho() { try { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } },
  noc() { return document.documentElement.dataset.rezim === 'mesacny'; },
  moze() { return st.view === 'dedinka' && !(typeof DedStav !== 'undefined' && DedStav.zap) && !document.hidden && !this.ticho() && !!document.getElementById('ds-zivot'); },

  // ---------- poloha: jednotky scény -> body vrstvy ----------
  mapa() {
    if (this.m && this.m.sc.isConnected) return this.m;
    const sc = document.getElementById('ds-scena'), v = document.getElementById('ds-zivot'), ve = document.getElementById('ds-veci'), svg = sc && sc.querySelector('.ds-svg'); if (!sc || !v || !ve) return this.m = null;
    const z = sc.currentCSSZoom || 1, r = sc.getBoundingClientRect(), s = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, k = s.width / z / vb.width; if (!k) return null;
    const x0 = (s.left - r.left) / z + sc.scrollLeft, y0 = (s.bottom - r.top) / z - k * (vb.y + vb.height);
    v.style.width = Math.round(x0 + s.width / z) + 'px';
    return this.m = { k, x0, y0, sc, v, ve };
  },
  zaber() { const m = this.mapa(); return m ? [(m.sc.scrollLeft - m.x0) / m.k, (m.sc.scrollLeft + m.sc.clientWidth - m.x0) / m.k] : [0, 0]; },
  matica(n) { return this.m.ve.getScreenCTM().inverse().multiply(n.getScreenCTM()); }, // súradnice kresby prvku -> scéna
  ramec(n) { const b = n.getBBox(), M = this.matica(n), X = [b.x, b.x + b.width].map(x => M.a * x + M.e), Y = [b.y, b.y + b.height].map(y => M.d * y + M.f); return { x: Math.min(...X), y: Math.min(...Y), w: Math.abs(X[1] - X[0]), h: Math.abs(Y[1] - Y[0]) }; },
  // ústie komína: stred horného okraja značky dv-usti v kresbe; bez komína null, a teda žiadny dym
  usti(el) { const n = el && el.querySelector('.dv-usti'); if (!n) return null; const r = this.ramec(n), M = this.matica(n); return { x: r.x + r.w / 2, y: r.y, s: Math.abs(M.a) }; },
  // kresba vo vnútri veci: [bod kresby -> scéna, mierka]
  kotva(el) { const g = el.querySelector('.dv > g:nth-of-type(2)'); if (!g) return null; const M = this.matica(g); return { b: (x, y) => [M.a * x + M.e, M.d * y + M.f], s: Math.abs(M.a), z: Math.sign(M.a) }; },

  // ---------- vrstvy ----------
  svg(b, h) { return `<svg viewBox="${b.x.toFixed(3)} ${b.y.toFixed(3)} ${b.w.toFixed(3)} ${b.h.toFixed(3)}" preserveAspectRatio="none"><g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${h || ''}</g></svg>`; },
  // prázdna vrstva na celých bodoch obrazovky; b = presný výrez scény, ktorý zakrýva (kópia tak sedí s originálom na bod)
  plocha(b, h, rod) {
    const m = this.m, L = Math.floor(m.x0 + m.k * b.x), T = Math.floor(m.y0 + m.k * b.y), W = Math.max(1, Math.ceil(m.x0 + m.k * (b.x + b.w)) - L), H = Math.max(1, Math.ceil(m.y0 + m.k * (b.y + b.h)) - T), e = document.createElement('div');
    e.className = 'ds-z'; e.style.cssText = `left:${L - (rod ? rod._L : 0)}px;top:${T - (rod ? rod._T : 0)}px;width:${W}px;height:${H}px`; e._L = L; e._T = T;
    e._b = { x: (L - m.x0) / m.k, y: (T - m.y0) / m.k, w: W / m.k, h: H / m.k }; if (h !== null) e.innerHTML = this.svg(e._b, h); return e;
  },
  snimky(k, q) { return k.map(([t, x = 0, y = 0, r = 0, sx = 1, sy = 1, o = 1, sk = 0]) => ({ offset: t, transform: `translate(${(x * q).toFixed(2)}px, ${(y * q).toFixed(2)}px) rotate(${r}deg) skewX(${sk}deg) scale(${sx}, ${sy})`, opacity: o })); },
  hyb(e, k, q, o) { return typeof e.animate === 'function' ? e.animate(this.snimky(k, q), Object.assign({ duration: 800, fill: 'both' }, o)) : null; },
  // častica: kresba okolo bodu scény (x, y) v mierke s, r = polomer výrezu v jednotkách kresby
  castica(beh, x, y, s, r, h, k, o) {
    const e = this.plocha({ x: x - r * s, y: y - r * s, w: 2 * r * s, h: 2 * r * s }, `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})" stroke-width="1.4">${h}</g>`);
    this.m.v.appendChild(e); beh.vrstvy.push(e); this.hyb(e, k, s * this.m.k, o); beh.ms = Math.max(beh.ms, (o.duration || 800) + (o.delay || 0)); return e;
  },
  // kópia časti kresby aj s obalmi (posun, mierka, hrúbka čiary)
  kopia(n, po) { let c = n.cloneNode(true), p = n.parentNode; while (p && p !== po) { const s = p.cloneNode(false); s.appendChild(c); c = s; p = p.parentNode; } return this.cista(c); },
  cista(c) { [c, ...c.querySelectorAll('*')].forEach(x => { ['data-ziv', 'data-ziv-x', 'data-ded', 'data-strom', 'tabindex', 'role', 'aria-label', 'id'].forEach(a => { if (a !== 'id' || x.tagName === 'g') x.removeAttribute(a); }); if (x.style && x.style.opacity) x.style.opacity = ''; }); return c; },
  // veci, ktoré v scéne stoja pred prvkom a zasahujú do výrezu b: dostanú sa aj nad jeho kópiu, aby nepreskočil dopredu
  predtym(el, b) {
    let n = el; const m = this.m; while (n && n.parentNode !== m.ve) n = n.parentNode; const z = m.sc.currentCSSZoom || 1, r0 = m.sc.getBoundingClientRect(), v = [];
    const l = r0.left + (m.x0 + m.k * b.x - m.sc.scrollLeft) * z, t = r0.top + (m.y0 + m.k * b.y) * z, p = l + m.k * b.w * z, d = t + m.k * b.h * z;
    while (n && (n = n.nextElementSibling)) { const r = n.getBoundingClientRect(); if (r.width && r.left < p - 1 && r.right > l + 1 && r.top < d - 1 && r.bottom > t + 1) v.push(n); }
    return v;
  },
  // skryje originál (stále sa dá ťuknúť) a jeho kópiu hýbe vo vrstve
  nahrad(beh, el, telo, casti) {
    const m = this.m, q = (this.kotva(el) || { s: 1 }).s * m.k, nahore = []; let rod = null, zona = null;
    const pridajZonu = b => { zona = zona ? { x: Math.min(zona.x, b.x), y: Math.min(zona.y, b.y), w: Math.max(zona.x + zona.w, b.x + b.w) - Math.min(zona.x, b.x), h: Math.max(zona.y + zona.h, b.y + b.h) - Math.min(zona.y, b.y) } : b; };
    const uzly = casti.flatMap(([c, p]) => [...el.querySelectorAll('.' + (c === 'vrtula' ? '' : 'dv-') + c)].map(n => [n, typeof p === 'string' ? DED_POHYBY[p] : p]));
    if (telo) { const b = this.ramec(el), P = DED_POHYBY[telo]; rod = this.plocha(b, null); const c = el.cloneNode(true); // telo bez častí, ktoré sa hýbu zvlášť
      uzly.forEach(([n]) => { let i = [], x = n; while (x !== el) { i.unshift([...x.parentNode.children].indexOf(x)); x = x.parentNode; } n._cesta = i; }); uzly.map(([n]) => n._cesta.reduce((x, i) => x.children[i], c)).forEach(x => { x.style.visibility = 'hidden'; });
      rod.innerHTML = this.svg(rod._b, ''); rod.querySelector('g').appendChild(this.cista(c)); m.v.appendChild(rod); beh.vrstvy.push(rod); rod.style.transformOrigin = '50% 100%';
      this.hyb(rod, P.k, q, { duration: P.d, easing: 'ease-out' }); beh.ms = Math.max(beh.ms, P.d); beh.skryte.push(el); el.style.opacity = 0; pridajZonu({ x: b.x - 6, y: b.y - 16, w: b.w + 12, h: b.h + 18 }); }
    uzly.forEach(([n, P], i) => { const b = this.ramec(n), e = this.plocha(b, '', rod), M = this.matica(n); e.querySelector('g').appendChild(this.kopia(n, el.parentNode)); (rod || m.v).appendChild(e); beh.vrstvy.push(e);
      const [ox, oy] = P.o === 0 ? [(M.e - e._b.x) / e._b.w, (M.f - e._b.y) / e._b.h] : P.o ? [((b.x + b.w * (M.a < 0 ? 1 - P.o[0] : P.o[0])) - e._b.x) / e._b.w, ((b.y + b.h * P.o[1]) - e._b.y) / e._b.h] : [.5, 1];
      e.style.transformOrigin = `${(ox * 100).toFixed(2)}% ${(oy * 100).toFixed(2)}%`; this.hyb(e, P.k, q, { duration: P.d, delay: i * 90, easing: P.e || 'ease-in-out' }); beh.ms = Math.max(beh.ms, P.d + i * 90);
      if (!rod) { beh.skryte.push(n); n.style.opacity = 0; const R = P.o === 0 ? Math.max(b.w, b.h) * .12 : 6; pridajZonu({ x: b.x - R, y: b.y - R, w: b.w + 2 * R, h: b.h + 2 * R }); } });
    if (zona) { beh.zona = zona; this.zakry(beh, el, zona, nahore); }
  },
  // ---------- domčeky žijú ----------
  // skutočný okraj prvku na obrazovke (aj s otočením) v jednotkách scény
  okraj(n, v = 0) { const m = this.m, z = m.sc.currentCSSZoom || 1, r0 = m.sc.getBoundingClientRect(), r = n.getBoundingClientRect(), k = z * m.k; return { x: ((r.left - r0.left) / z + m.sc.scrollLeft - m.x0) / m.k - v, y: ((r.top - r0.top) / z - m.y0) / m.k - v, w: r.width / k + 2 * v, h: r.height / k + 2 * v }; },
  cez(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; },
  spolu(Z) { const x = Math.min(...Z.map(b => b.x)), y = Math.min(...Z.map(b => b.y)); return { x, y, w: Math.max(...Z.map(b => b.x + b.w)) - x, h: Math.max(...Z.map(b => b.y + b.h)) - y }; },
  obsadene(b) { return this.behy.some(x => x.zona && this.cez(x.zona, b)); },
  // ako nahrad(), ale drží poradie vnútri kresby: čo je v domčeku nakreslené neskôr a pohyblivú časť prekrýva (labky krtka, os hodín, košík), dostane sa nad ňu
  zivi(beh, el, casti) {
    const m = this.m, K = this.kotva(el); if (!K) return; const q = K.s * m.k, koren = el.querySelector('.dv > g:nth-of-type(2)'), uz = new Map(), Z = [], kroky = []; let kus = null;
    casti.forEach(([c, p, od = 0]) => [...koren.querySelectorAll('.' + (c === 'vrtula' ? '' : 'dv-') + c)].forEach((n, i) => { const P = DED_ZIVE[p] || DED_POHYBY[p]; uz.set(n, [P, od + i * (P.r || 0)]); }));
    // za kresbou domčeka ide ešte tráva v päte, chodník a schody
    const za = n => { const v = []; while (n = n.nextElementSibling) v.push(n); return v; };
    const plocho = c => !uz.has(c) && [...uz.keys()].some(n => c.contains(n)) ? [...c.children].flatMap(plocho) : [c]; // časť v ďalšom obale (vrtuľa mlyna a jej os)
    [...koren.children, ...za(koren), ...za(koren.parentNode).filter(x => x !== el && el.contains(x))].flatMap(plocho).forEach(c => { const moje = [...uz.keys()].filter(n => c === n || c.contains(n));
      if (moje.length) { kus = null; moje.forEach(n => { const [P, od] = uz.get(n), o = this.okraj(n), a = Math.max(...P.k.map(x => Math.hypot(x[1] || 0, x[2] || 0))) * K.s, u = P.o === 0 ? 1 : Math.max(...P.k.map(x => Math.abs(x[3] || 0) / 57 + Math.max(0, (x[4] || 1) - 1, (x[5] || 1) - 1))); Z.push(this.okraj(n, 3 * K.s + a + Math.max(o.w, o.h) * Math.min(1, u))); kroky.push([n, P, od]); }); }
      else if (Z.length) { const o = this.okraj(c, 1.6 * K.s); if (Z.some(z => this.cez(z, o))) { Z.push(o); if (!kus) kroky.push([kus = []]); kus.push(c); } } });
    kroky.forEach(([n, P, od]) => {
      if (Array.isArray(n)) { const e = this.plocha(this.spolu(n.map(x => this.okraj(x, 1.6 * K.s))), ''), g = e.querySelector('g'); n.forEach(x => g.appendChild(this.kopia(x, el.parentNode))); m.v.appendChild(e); beh.vrstvy.push(e); beh.skryte.push(...n); return; }
      const b = this.ramec(n), M = this.matica(n), e = this.plocha(b, ''), t = { duration: P.d, delay: od, easing: P.e || 'ease-in-out' }; e.querySelector('g').appendChild(this.kopia(n, el.parentNode)); m.v.appendChild(e); beh.vrstvy.push(e); beh.skryte.push(n);
      const [ox, oy] = P.o === 0 ? [(M.e - e._b.x) / e._b.w, (M.f - e._b.y) / e._b.h] : [(b.x + b.w * (M.a < 0 ? 1 - (P.o || [.5])[0] : (P.o || [.5])[0]) - e._b.x) / e._b.w, (b.y + b.h * (P.o ? P.o[1] : 1) - e._b.y) / e._b.h];
      e.style.transformOrigin = `${(ox * 100).toFixed(2)}% ${(oy * 100).toFixed(2)}%`; this.hyb(e, P.k, q, t);
      if (P.l) { const w = document.createElement('div'), s = this.kopia(n, el.parentNode); w.className = 'ds-z-kr'; w.innerHTML = this.svg(e._b, ''); s.querySelectorAll('path').forEach(x => { x.setAttribute('fill', '#FFFCE8'); x.setAttribute('stroke', 'none'); }); w.querySelector('g').appendChild(s); e.appendChild(w); this.hyb(w, [[0, 0, 0, 0, .9, .9, 0], [.3, 0, 0, 0, .9, .9, .62], [.65, 0, 0, 0, .9, .9, .62], [1, 0, 0, 0, .9, .9, 0]], 1, t); }
      beh.ms = Math.max(beh.ms, P.d + od); });
    beh.skryte.forEach(n => { n.style.opacity = 0; }); if (Z.length) { beh.zona = this.spolu(Z); this.zakry(beh, el, beh.zona); }
  },
  domy() { const m = this.m; return m.domy = m.domy || [...m.ve.querySelectorAll('.ds-hra.ds-ok, [data-ded="dom"], [data-ziv]')].map(el => { const d = el.querySelector('.dv'), typ = d && [...d.classList].map(x => x.slice(3)).find(x => DED_POKOJ[x]); return typ ? { el, typ, b: this.okraj(d) } : null; }).filter(Boolean); },
  // na rade je ten v zábere, ktorý sa nehýbal najdlhšie; naraz najviac tretina videných, spolu tri
  pokoj() {
    if (!this.moze() || this._stoji || document.body.classList.contains('dz-tah') || (typeof DzSova !== 'undefined' && DzSova.leti) || (typeof Prechod !== 'undefined' && Prechod.bezi) || this.behy.some(b => b.druh === 'tuk') || !this.mapa()) return;
    const [l, p] = this.zaber(), noc = this.noc(), V = this.domy().filter(d => d.b.x + d.b.w * .5 > l + 6 && d.b.x + d.b.w * .5 < p - 6), bezi = this.behy.filter(b => b.druh === 'pokoj').length; this._kedy = this._kedy || {};
    if (bezi >= Math.min(noc ? 2 : 3, Math.max(1, Math.ceil(V.length / 3)))) return;
    const kl = d => d.typ + '|' + Math.round(d.b.x), d = V.filter(x => !this.obsadene({ x: x.b.x - 6, y: x.b.y - 6, w: x.b.w + 12, h: x.b.h + 12 }) && !this.behy.some(b => b.el === x.el)).sort((a, b) => (this._kedy[kl(a)] || 0) - (this._kedy[kl(b)] || 0) || Math.random() - .5)[0]; if (!d) return;
    this.ozi(d, noc); this._kedy[kl(d)] = Date.now();
  },
  ozi(d, noc) {
    const R = DED_POKOJ[d.typ], b = this.novyBeh(d.el, 'pokoj'), K = this.kotva(d.el);
    try { if (R.c && !(noc && R.noc)) this.zivi(b, d.el, R.c); const e = noc && (R.noc || R.okna) ? ['okna', 260] : R.e; if (e && K) this.efekty[e[0]].call(this, b, K, d.el, ...e.slice(1)); } catch (x) { this.koniec(b); console.error('DedZivot:', x); return null; }
    if (!b.vrstvy.length) { this.koniec(b); return null; }
    b.zona = b.zona || d.b; this.spustiBeh(b); return b;
  },
  zakry(beh, el, zona) { const pred = this.predtym(el, zona); if (!pred.length) return; const e = this.plocha(zona, ''), g = e.querySelector('g'); e.classList.add('ds-z-pred'); pred.forEach(n => g.appendChild(this.cista(n.cloneNode(true)))); this.m.v.appendChild(e); beh.vrstvy.push(e); },
  novyBeh(el, druh) { const b = { el, druh, vrstvy: [], skryte: [], ms: 0 }; this.behy.push(b); return b; },
  spustiBeh(b) { b.t = setTimeout(() => this.koniec(b), b.ms + 30); },
  koniec(b) { clearTimeout(b.t); this.behy = this.behy.filter(x => x !== b); b.vrstvy.forEach(e => e.remove()); b.skryte.forEach(n => { n.style.opacity = ''; if (!n.getAttribute('style')) n.removeAttribute('style'); }); },

  // ---------- efekty po ťuku: (beh, kotva, prvok, údaje…) ----------
  efekty: {
    dym(b, K, el) { const u = this.usti(el); if (!u) return; [0, 1, 2].forEach(i => this.castica(b, u.x, u.y, u.s, 9, DED_CASTICE.dym, DED_DYM, { duration: 1900, delay: i * 260, easing: 'ease-out' })); },
    // okná priamo z kresby (výplň --dv-okno) sa rozsvietia; rad = postupne po ms
    okna(b, K, el, rad = 0) {
      const w = [...el.querySelectorAll('[fill="var(--dv-okno)"]')].map(n => [n, this.ramec(n)]).filter(x => x[1].w > 2); if (!w.length) return; const sk = rad ? [0, 1, 2].map(i => w.filter((x, j) => j % 3 === i)).filter(x => x.length) : [w];
      sk.forEach((s, i) => { const x = Math.min(...s.map(a => a[1].x)) - 12, y = Math.min(...s.map(a => a[1].y)) - 12, z = { x, y, w: Math.max(...s.map(a => a[1].x + a[1].w)) + 12 - x, h: Math.max(...s.map(a => a[1].y + a[1].h)) + 12 - y };
        const e = this.plocha(z, s.map(([, r]) => { const cx = (r.x + r.w / 2).toFixed(1), cy = (r.y + r.h / 2).toFixed(1); return `<g stroke="none"><circle cx="${cx}" cy="${cy}" r="${(Math.max(r.w, r.h) * 1.15).toFixed(1)}" fill="#FFD766" opacity=".34"/><rect x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}" rx="1.500" fill="#FFE27A" opacity=".82"/></g>`; }).join(''));
        this.m.v.appendChild(e); b.vrstvy.push(e); this.hyb(e, [[0, 0, 0, 0, 1, 1, 0], [.12], [.75], [1, 0, 0, 0, 1, 1, 0]], 1, { duration: 1900, delay: i * rad }); b.ms = Math.max(b.ms, 1900 + i * rad); });
    },
    svetlo(b, K, el, x, y, r) { const [X, Y] = K.b(x, y), h = `<g stroke="none"><circle r="${r}" fill="#FFD766" opacity=".25"/><circle r="${r * .62}" fill="#FFE27A" opacity=".4"/><circle r="${r * .3}" fill="#FFF3B8" opacity=".85"/></g>`;
      this.castica(b, X, Y, K.s, r + 1, h, [[0, 0, 0, 0, .5, .5, 0], [.14, 0, 0, 0, 1.12, 1.12], [.3], [.8], [1, 0, 0, 0, .9, .9, 0]], { duration: 2000 }); },
    // vráta stodoly: za nimi tma a seno, krídla sa otvoria od stredu
    vrata(b, K, el) {
      const n = el.querySelector('.dv-vrata'); if (!n) return; const r = this.ramec(n), M = this.matica(n), v = this.plocha(r, `<g transform="matrix(${M.a} 0 0 ${M.d} ${M.e} ${M.f})" stroke-width="1.6"><path d="M-13 0V-24h26V0z" fill="#4A2E22"/><path d="M-12 -.8v-7q4-5 9-3 3-4 8-1 5-1 7 3v8z" fill="var(--sun)" stroke-width="1.2"/><path d="M-8 -5l3 1.500M0 -8l2.500 2M5 -4l3-1" stroke="var(--sun-d)" stroke-width="1.100" fill="none"/></g>`);
      this.m.v.appendChild(v); b.vrstvy.push(v); n.style.opacity = 0; b.skryte.push(n); b.ms = 2000;
      [0, 1].forEach(i => { const e = this.plocha({ x: r.x + i * r.w / 2, y: r.y, w: r.w / 2, h: r.h }, ''); e.querySelector('g').appendChild(this.kopia(n, el.parentNode)); e.classList.add('ds-z-orez'); e.style.transformOrigin = i ? '100% 50%' : '0 50%'; this.m.v.appendChild(e); b.vrstvy.push(e);
        this.hyb(e, [[0], [.2, 0, 0, 0, .24], [.72, 0, 0, 0, .24], [.92, 0, 0, 0, 1], [1]], 1, { duration: 1980, easing: 'ease-in-out' }); });
      this.zakry(b, el, r);
    },
    // odlesk prejde po skle skleníka (orezaný jeho obrysom)
    lesk(b, K, el) { const [x0, y0] = K.b(-26 * K.z, -45), z = { x: x0, y: y0, w: 52 * K.s, h: 45 * K.s }, e = this.plocha(z, null), p = document.createElement('div'); e.classList.add('ds-z-sklo'); p.className = 'ds-z-pas'; e.appendChild(p); this.m.v.appendChild(e); b.vrstvy.push(e);
      const W = z.w * this.m.k; this.hyb(p, [[0, -W * .5, 0, 0, 1, 1, 1, -18], [1, W * 1.2, 0, 0, 1, 1, 1, -18]], 1, { duration: 1100, easing: 'ease-in-out' }); b.ms = Math.max(b.ms, 1100); },
    sneh(b, K, el, x, y) { [[-22, 20], [-9, 26], [6, 24], [20, 18]].forEach(([dx, dy], i) => { const [X, Y] = K.b(x + dx * .4, y); this.castica(b, X, Y, K.s, 6, DED_CASTICE.vlocka, [[0, 0, 4, 0, .3, .3, 0], [.2, dx * .5, -9, 60], [1, dx * 1.3, dy, 220, 1, 1, 0]], { duration: 1500, delay: i * 70, easing: 'ease-out' }); }); },
    prach(b, K, el, x, y) { [-26, -13, 13, 26].forEach((dx, i) => { const [X, Y] = K.b(x + dx, y); this.castica(b, X, Y - 1, K.s, 6, DED_CASTICE.prach, [[0, 0, 0, 0, .3, .3, 0], [.25, dx * .15, -3, 0, .8, .8, .85], [1, dx * .4, -9, 0, 1.3, 1.3, 0]], { duration: 900, delay: (i % 2) * 90, easing: 'ease-out' }); }); },
    slama(b, K, el, x, y) { [[-18, 60], [-7, -40], [8, 80], [19, -70]].forEach(([dx, r], i) => { const [X, Y] = K.b(x + dx * .3, y); this.castica(b, X, Y, K.s, 7, DED_CASTICE.slama, [[0, 0, 0, 0, .5, .5, 0], [.15, dx * .4, -8, r * .4], [.45, dx * .9, -14, r], [1, dx * 1.5, 14, r * 2.4, 1, 1, 0]], { duration: 1300, delay: 160 + i * 60 }); }); },
    listy(b, K, el, x, y, f = 'var(--dv-lis)') { [[-13, -8], [1, 0], [13, -4]].forEach(([dx, dy], i) => { const [X, Y] = K.b(x + dx, y + dy); this.castica(b, X, Y, K.s, 7, `<path d="M0 -5.500q6 1.600 4.600 7.500q-6-.2-4.600-7.500z" fill="${f}" stroke-width="1.200"/>`, [[0, 0, 0, 0, .7, .7, 0], [.12], [.4, dx * .5 - 5, 13, 80], [.7, dx * .5 + 5, 26, 150], [1, dx * .6, 40, 240, 1, 1, 0]], { duration: 1900, delay: i * 170 }); }); },
    jablko(b, K, el, x, y) { const [X, Y] = K.b(x, y); this.castica(b, X, Y, K.s, 7, DED_CASTICE.jablko, [[0], [.42, 0, -y - 4, 60], [.58, 4, -y - 12, 120], [.74, 8, -y - 4, 180], [.85, 11, -y - 4, 220], [1, 13, -y - 4, 240, 1, 1, 0]], { duration: 1700, delay: 200 }); },
    motyl(b, K, el, x, y, i = 0) { const [X, Y] = K.b(x, y); this.letun(b, X, Y, K.s * .9, dedMotyl(DED_MOTYLE[i]), [[0, 0, 4, 0, .3, .3, 0], [.12, -3, -6, -8], [.4, 14, -22, 10], [.65, 6, -38, -8], [1, 36, -66, 8, 1, 1, 0]], { duration: 2600, easing: 'ease-in-out' }, 'mot'); },
    vtacik(b, K, el, x, y) { const [X, Y] = K.b(x, y), V = dedVtacik(['var(--sky)', 'var(--coral-l)', 'var(--teal)'][b.n = (this._vt = ((this._vt || 0) + 1) % 3)]); this.letun(b, X, Y, K.s, V[0], [[0, -4, 5, 0, .4, .4, 0], [.1, 0, 0], [.2, 0, -5], [.3], [.42], [.62, 22, -20, -14], [1, 82, -70, -16, .85, .85, 0]], { duration: 2300 }, 'vt', V[1]); },
    vcely(b, K, el, x, y) { [[1, 0], [-1, 5], [1, -8]].forEach(([z, dy], i) => { const [X, Y] = K.b(x, y + dy); this.castica(b, X, Y, K.s, 9, DED_CASTICE.vcela, [[0, 0, 0, 0, .4, .4, 0], [.12, 8 * z, -6], [.32, 19 * z, 2, 8], [.52, 4 * z, -12, -6], [.74, -18 * z, -2, 6], [.9, -5 * z, 3], [1, 0, 0, 0, .4, .4, 0]], { duration: 2400, delay: i * 150, easing: 'linear' }); }); },
    iskry(b, K, el, x, y) { [[-17, -8], [0, -20], [17, -8]].forEach(([dx, dy], i) => { const [X, Y] = K.b(x, y); this.castica(b, X, Y, K.s, 7, DED_CASTICE.iskra, [[0, 0, 0, 0, .2, .2, 0], [.3, dx * .8, dy * .8, 30], [.7, dx, dy, 60], [1, dx * 1.1, dy * 1.2, 90, .3, .3, 0]], { duration: 1200, delay: i * 90, easing: 'ease-out' }); }); },
    srdce(b, K, el) { const r = this.ramec(el); this.castica(b, r.x + r.w / 2, r.y - 2, K.s * 1.1, 9, DED_CASTICE.srdce, [[0, 0, 4, 0, .2, .2, 0], [.25, 0, -6, 0, 1.12, 1.12], [.6, 2, -16], [1, 0, -30, 0, .9, .9, 0]], { duration: 1500, easing: 'ease-out' }); },
    list(b, K, el, x, y) { const [X, Y] = K.b(x, y); this.castica(b, X, Y, K.s, 12, DED_CASTICE.list, [[0, 0, 12, 0, .3, .3, 0], [.22, 0, -4, -8, 1.08, 1.08], [.4, 0, -2, 5], [.75, 0, -6, -4], [1, 0, -20, 0, .8, .8, 0]], { duration: 1700, easing: 'ease-out' }); },
    lienka(b, K, el, x, y) { const [X, Y] = K.b(x, y); this.castica(b, X, Y, K.s, 8, DED_CASTICE.lienka, [[0, -8, 3, -14, .3, .3, 0], [.15, -8, 0, -14], [.55, 5, -1, 6], [.7, 5, -1, 6], [1, 26, -30, -20, .9, .9, 0]], { duration: 2000 }); },
    kvapky(b, K, el, x, y, viac) { (viac ? [[-20, -8], [-11, -15], [0, -19], [11, -15], [20, -8]] : [[-14, -11], [0, -17], [14, -11]]).forEach(([dx, dy], i) => { const [X, Y] = K.b(x, y); this.castica(b, X, Y, K.s, 6, DED_CASTICE.kvapka, [[0, 0, 0, dx * 1.5, .4, .4, 0], [.12, dx * .3, dy * .6, dx * 1.5], [.42, dx * .8, dy, 0], [1, dx * 1.3, 24, -dx, 1, 1, 0]], { duration: 1150, delay: i * 60, easing: 'ease-in-out' }); }); },
    ryba(b, K, el, x, y, s = 1) { const [X, Y] = K.b(x, y); this.skokRyby(b, X, Y, K.s * s); },
  },
  // motýľ alebo vták: poloha sa hýbe na obale, krídla mávajú vnútri
  letun(b, x, y, s, telo, k, o, druh, kridlo) {
    const e = this.castica(b, x, y, s, 15, druh === 'mot' ? '' : telo, k, o), q = s * this.m.k, w = document.createElement('div'); w.className = 'ds-z-kr'; w.innerHTML = this.svg(e._b, `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})" stroke-width="1.4">${druh === 'mot' ? telo : kridlo}</g>`);
    e.appendChild(w); if (druh === 'mot') { const t = document.createElement('div'); t.className = 'ds-z-kr'; t.innerHTML = this.svg(e._b, `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})"><path d="M0 -4v7" stroke-width="2.4"/><path d="M0 -4l-2-4M0 -4l2-4" stroke-width="1" fill="none"/></g>`); e.appendChild(t); }
    this.hyb(w, druh === 'mot' ? [[0], [1, 0, 0, 0, .34]] : [[0], [1, 0, 0, 0, 1, -.7]], q, { duration: druh === 'mot' ? 170 : 130, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }); return e;
  },
  skokRyby(b, x, y, s) {
    [0, 1].forEach(i => this.castica(b, x + (i ? 13 : -13) * s, y + 2 * s, s, 16, DED_CASTICE.kruh, [[0, 0, 0, 0, .3, .3, 0], [.15, 0, 0, 0, .6, .6, .95], [1, 0, 0, 0, 1.3, 1.3, 0]], { duration: 1000, delay: 80 + i * 820, easing: 'ease-out' }));
    this.castica(b, x, y, s, 14, DED_CASTICE.ryba, [[0, -13, 4, -58, .8, .8, 0], [.1, -11, -2, -50], [.5, 0, -17, 0], [.9, 11, -1, 52], [1, 13, 4, 58, .8, .8, 0]], { duration: 1050, delay: 60, easing: 'linear' });
  },

  // ---------- ťuk ----------
  tuk(el, hra) { // hra = kľúč hry, keď ju spúšťa budova
    if (typeof DedStav !== 'undefined' && DedStav.zap) return false;
    const x = hra || el.dataset.zivX, kl = el.dataset.ziv, d = Dedinka.ziskaj(), typ = x || (kl && d && d.miesta[kl] && d.miesta[kl][0]), R = DED_REAKCIE[typ]; if (!typ || (!R && !x)) return false;
    try { Zvuk.play(R ? R.z : 'pop'); if (DED_VEC[typ] && DED_VEC[typ].sk === 'domcek') setTimeout(() => Zvuk.play('tap'), 170); } catch (e) { /* bez zvuku */ }
    if (!this.mapa()) return true;
    { const o = this.okraj(el); this.behy.filter(b => b.el === el || b.druh === 'pokoj' && this.cez(b.zona, o)).forEach(b => this.koniec(b)); } const uz = this.behy.filter(b => b.druh === 'tuk'); if (uz.length > 2) this.koniec(uz[0]); // rýchle ťukanie: naraz najviac tri reakcie
    const b = this.novyBeh(el, 'tuk');
    try {
      if (x === 'jazero') { if (!this.ticho()) this.skokRyby(b, DS_JAZERO[0] + 4, DS_JAZERO[1], 1); }
      else { const K = this.kotva(el); if (this.ticho()) { if (K) (R.e || []).filter(e => e[0] === 'okna' || e[0] === 'svetlo').forEach(([n, ...a]) => this.efekty[n].call(this, b, K, el, ...a)); }
        else { if (R.t || R.c) this.nahrad(b, el, R.t, R.c || []); if (K) (R.e || []).forEach(([n, ...a]) => this.efekty[n].call(this, b, K, el, ...a)); } }
    } catch (e) { this.koniec(b); console.error('DedZivot:', e); return true; }
    this.spustiBeh(b); return true;
  },
  // čo dieťa myslelo: malá vec stojaca pred domčekom má prednosť pred domom, ktorý presvitá cez jej medzery (plot, vlajočky, lavička);
  // ťuk do prázdna platí pre najbližšiu vec do 12 jednotiek. X, Y = scéna; priamo = kľúč miesta trafenej kresby alebo null.
  trafil(X, Y, priamo) {
    const d = Dedinka.ziskaj(), M = (d && d.miesta) || {}, R = dedinkaKresby.RAMCEK, py = priamo && M[priamo] ? dedMiesto(priamo, DED_VEC[M[priamo][0]].sirka).y : -1; let naj = null, nd = 13;
    for (const kl of Object.keys(M)) { const [typ, zrk] = M[kl], v = DED_VEC[typ], r = R[dedKresba(typ)], m = v && r && dedMiesto(kl, v.sirka); if (!m || m.rad > Dedinka.rady()) continue;
      const x0 = zrk ? m.x - (r[0] + r[2]) * m.s : m.x + r[0] * m.s, y0 = m.y + r[1] * m.s, dx = Math.max(x0 - X, 0, X - x0 - r[2] * m.s), dy = Math.max(y0 - Y, 0, Y - y0 - r[3] * m.s), dl = Math.hypot(dx, dy);
      if (priamo ? kl !== priamo && dl === 0 && m.y > py && !['domcek', 'strom'].includes(v.sk) && ['domcek', 'strom'].includes(DED_VEC[M[priamo][0]].sk) : dl < nd) { const o = priamo ? 12 - m.y / 100 : dl - m.y / 1e4 + (v.sk === 'domcek' ? .5 : 0); /* v medzere vlajočiek nad strechou vyhrá ozdoba */ if (o < nd) { nd = o; naj = kl; } } }
    return naj || priamo;
  },
  klik(e) {
    const c = e.target && e.target.closest ? e.target : null; if (!c || st.view !== 'dedinka' || (typeof Prechod !== 'undefined' && Prechod.bezi) || (typeof DedStav !== 'undefined' && DedStav.zap) || !c.closest('#ds-scena') || c.closest('[data-ded]')) return;
    let el = c.closest('[data-ziv], [data-ziv-x]'); const m = this.mapa();
    if (m && (e.clientX || e.clientY)) { const z = m.sc.currentCSSZoom || 1, r = m.sc.getBoundingClientRect(), kl = this.trafil(((e.clientX - r.left) / z + m.sc.scrollLeft - m.x0) / m.k, ((e.clientY - r.top) / z - m.y0) / m.k, el && el.dataset.ziv || null); if (kl && !(el && el.dataset.ziv === kl) && !(el && el.dataset.zivX && !kl)) el = m.ve.querySelector(`[data-ziv="${kl}"]`) || el; }
    if (el && this.tuk(el)) e.stopImmediatePropagation();
  },

  // ---------- okolie: stále drobnosti v zábere ----------
  zrus(aj) { this.stale.forEach(b => this.koniec(b)); this.stale = []; if (aj) [...this.behy].forEach(b => this.koniec(b)); },
  okolie() {
    clearTimeout(this._ot); this.stoj(false); if (!this.moze() || !this.mapa()) { this.zrus(true); return; }
    const [l, p] = this.zaber(), str = (l + p) / 2, noc = this.noc(), chcem = new Map(); let volne = this.LIMIT;
    const kom = (this.m.kominy = this.m.kominy || [...this.m.ve.querySelectorAll('.dv-usti')].map(n => [n, this.usti(n.closest('.dv'))])).filter(([, u]) => u.x > l + 8 && u.x < p - 8).sort((a, b) => Math.abs(a[1].x - str) - Math.abs(b[1].x - str)).slice(0, 2);
    kom.forEach(([n, u], i) => { const kolko = kom.length > 1 ? 2 : 3; volne -= kolko; chcem.set(`dym|${u.x.toFixed(0)}|${u.y.toFixed(0)}|${kolko}`, b => { for (let j = 0; j < kolko; j++) this.castica(b, u.x, u.y, u.s, 9, DED_CASTICE.dym, DED_DYM, { duration: 5600, delay: -5600 * j / kolko - i * 900, iterations: Infinity, easing: 'linear' }); }); });
    if (noc) DED_SVETLUSKY.filter(([x]) => x > l + 20 && x < p - 20).sort((a, b) => Math.abs(a[0] - str) - Math.abs(b[0] - str)).slice(0, Math.min(3, volne)).forEach(([x, y], i) => chcem.set(`sv|${x}`, b => this.castica(b, x, y, 1, 14, '<g stroke="none"><circle r="13" fill="url(#ds-svetluska)"/><circle r="2.2" fill="#FBFFD9"/></g>', [[0, 0, 0, 0, 1, 1, .15], [.2, 9, -8, 0, 1, 1, 1], [.45, 20, 2, 0, 1, 1, .25], [.7, 4, 10, 0, 1, 1, 1], [1, 0, 0, 0, 1, 1, .15]], { duration: 7600 + i * 1300, delay: -i * 2100, iterations: Infinity, easing: 'ease-in-out' })));
    else if (volne > 1) { const [x, y, f] = [...DED_LUKY].sort((a, b) => Math.abs(a[0] - str) - Math.abs(b[0] - str))[0]; if (x > l && x < p) chcem.set(`mot|${x}`, b => this.letun(b, x, y, .92, dedMotyl(DED_MOTYLE[f]), [[0], [.08, 0, -1], [.2, 22, -20, 10], [.32, 48, -8, -6], [.4, 60, 4], [.52, 60, 5], [.66, 34, -26, -10], [.8, -8, -30, 6], [.92, -14, -6, -4], [1]], { duration: 15000, iterations: Infinity, easing: 'ease-in-out' }, 'mot')); }
    this.stale = this.stale.filter(b => { if (chcem.has(b.kl) && b.vrstvy.every(e => e.isConnected)) { chcem.delete(b.kl); return true; } this.koniec(b); return false; });
    chcem.forEach((f, kl) => { const b = { kl, vrstvy: [], skryte: [], ms: 0 }; f(b); this.stale.push(b); });
    this._noc = noc; if (!this._hod) this._hod = setInterval(() => { this._tk = (this._tk || 0) + 1; if (this._tk % 3 === 0) this.host(); if (this._hod) this.pokoj(); }, 1130);
  },
  // hosť: raz za chvíľu jedna drobnosť navyše; naraz len jedna a nikdy počas letu Múdrej, posúvania alebo reakcie na ťuk
  hostia: {
    vlajka() { const n = this.vyber('.dv-vlajka'); if (!n) return false; this.nahrad(this._hb = this.novyBeh(n.closest('[data-ziv]') || n.closest('.dv'), 'host'), n.closest('.dv'), null, [['vlajka', 'vlnka']]); return true; },
    vrtula() { const n = this.vyber('.vrtula'); if (!n) return false; this.nahrad(this._hb = this.novyBeh(n.closest('[data-ziv]') || n.closest('.dv'), 'host'), n.closest('.dv'), null, [['vrtula', 'pomaly']]); return true; },
    zviera() { const n = !this.noc() && this.vyber('.ds-zv'); if (!n) return false; const el = n.closest('[data-ziv]'); if (!el) return false; this.nahrad(this._hb = this.novyBeh(el, 'host'), el, 'skok', []); return true; },
    list() { const n = !this.noc() && this.vyber('.dv-gulaty, .dv-jesen, .dv-breza, .dv-jablon, .dv-ceresna'); if (!n) return false; const r = this.ramec(n), f = n.classList.contains('dv-jesen') ? 'var(--sun-d)' : n.classList.contains('dv-ceresna') ? 'var(--dv-ruzova)' : 'var(--dv-lis)', b = this._hb = this.novyBeh(n.closest('[data-ziv]') || n, 'host');
      this.castica(b, r.x + r.w * .62, r.y + r.h * .4, .9, 7, `<path d="M0 -5.500q6 1.600 4.600 7.500q-6-.2-4.600-7.500z" fill="${f}" stroke-width="1.200"/>`, [[0, 0, 0, 0, .6, .6, 0], [.1], [.35, 14, 12, 70], [.6, 2, 26, 20], [.85, 18, 42, 100], [1, 20, 46, 110, 1, 1, 0]], { duration: 4200, easing: 'ease-in-out' }); return true; },
    voda() { const [l, p] = this.zaber(), [x, y] = DS_JAZERO; if (x < l - 30 || x > p + 30) return false; const b = this._hb = this.novyBeh(null, 'host'); if (this.noc() || Math.random() < .5) this.castica(b, x - 10, y - 3, 1, 26, '<g fill="none" stroke="#fff" stroke-width="2"><path d="M-20 0q8-3 16 0M2 5q7-2.600 14 0M4 -5q6-2 12 0"/></g>', [[0, -14, 0, 0, .8, 1, 0], [.3, -4, 0, 0, 1, 1, .9], [.7, 10, 0, 0, 1, 1, .9], [1, 20, 0, 0, .8, 1, 0]], { duration: 3200, easing: 'ease-in-out' }); else this.skokRyby(b, x + 6, y, .85); return true; },
    vtaky() { const n = document.querySelector('.ds-nebo'); if (!n || this.noc()) return false; const w = n.clientWidth, h = n.clientHeight, k = this.m.k, b = this._hb = this.novyBeh(null, 'host'), e = document.createElement('div'), vt = (x, y, z) => `<path transform="translate(${x} ${y}) scale(${z})" d="M-9 0q4.500-6 9 0q4.500-6 9 0" fill="none" stroke="var(--ink)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`;
      const V = 66 * k; e.className = 'ds-z ds-vt'; e.style.cssText = `left:0;top:${Math.round(h - 130 * k)}px;width:${Math.round(V)}px;height:${Math.round(40 * k)}px`; e.innerHTML = `<div><svg viewBox="0 0 66 40">${vt(14, 16, 1)}${vt(40, 22, .85)}${vt(25, 30, .7)}</svg></div>`;
      n.appendChild(e); b.vrstvy.push(e); const T = Math.min(20000, 4600 + w * 10); b.ms = T; this.hyb(e, [[0, -V, 14 * k], [.3, w * .28, 0], [.6, w * .6, 8 * k], [1, w + 10, -16 * k]], 1, { duration: T, easing: 'linear' });
      e.firstChild.style.transformOrigin = '50% 55%'; this.hyb(e.firstChild, [[0], [.3, 0, 0, 0, 1, .55], [.6], [1]], 1, { duration: 900, iterations: Infinity, easing: 'ease-in-out' }); return true; },
    // páperie púpavy preletí ponad lúku
    paperie() { const [l, p] = this.zaber(), x = l + (p - l) * (.1 + Math.random() * .3), y = 430 + Math.random() * 130, b = this._hb = this.novyBeh(null, 'host'), w = Math.min(320, (p - l) * .75);
      this.castica(b, x, y, 1, 11, '<path d="M0 9L0 -1" stroke-width="1.500"/><path d="M0 -1L-6 -6M0 -1L-2.500 -8M0 -1L2.500 -8M0 -1L6 -6" stroke="#fff" stroke-width="1.700" fill="none"/><path d="M-6 -6h.1M-2.500 -8h.1M2.500 -8h.1M6 -6h.1" stroke="#fff" stroke-width="3.400"/><path d="M0 8v2.500" stroke="var(--dv-drevo-d)" stroke-width="2.200"/>', [[0, 0, 0, 10, 1, 1, 0], [.1, w * .08, -8, 14], [.35, w * .36, -34, 24], [.6, w * .6, -18, 8], [.85, w * .88, -44, 22], [1, w, -52, 26, 1, 1, 0]], { duration: 7000, easing: 'linear' }); return true; },
  },
  // náhodný prvok daného druhu, ktorý je celý v zábere a nemá práve reakciu
  vyber(sel) { const [l, p] = this.zaber(), v = [...this.m.ve.querySelectorAll(sel)].filter(n => { const r = this.ramec(n); return r.w && r.x > l && r.x + r.w < p && !this.obsadene(r); }); return v.length ? v[Math.floor(Math.random() * v.length)] : null; },
  host() {
    try {
      if (st.view !== 'dedinka') { clearInterval(this._hod); this._hod = 0; this.zrus(true); return; }
      if (!this.moze()) { if (this.stale.length || this.behy.length) this.zrus(true); return; }
      if (this._noc !== this.noc()) { this.okolie(); return; }
      if (this.behy.some(b => b.druh !== 'pokoj') || document.body.classList.contains('dz-tah') || (typeof DzSova !== 'undefined' && DzSova.leti) || !this.mapa()) return;
      if (this.stale.some(b => b.vrstvy.some(e => !e.isConnected))) this.okolie();
      const n = Object.keys(this.hostia).filter(x => x !== this._posl).sort(() => Math.random() - .5);
      for (const x of n) if (this.hostia[x].call(this)) { this._posl = x; if (this._hb) this.spustiBeh(this._hb); this._hb = null; return; }
    } catch (e) { console.error('DedZivot:', e); }
  },

  // ---------- pripojenie na scénu (26-dedinka-scena.js) ----------
  rozmer() { const s = this.m, k = s && s.k; this.m = null; if (st.view !== 'dedinka' || !this.stale.length) return; const n = this.mapa(); if (!n || Math.abs(n.k - k) > .0005 || Math.abs(n.y0 - s.y0) > .5 || Math.abs(n.x0 - s.x0) > .5) { this.zrus(true); this.neskor(200); } },
  // pri posúvaní scény dym, motýľ a svetlušky na chvíľu zastanú (na pomalom tablete to ušetrí asi polovicu práce posúvania), potom pokračujú
  stoj(on) { if (!!this._stoji === on) return; this._stoji = on; this.stale.forEach(b => b.vrstvy.forEach(e => e.getAnimations({ subtree: true }).forEach(a => { if (on) a.pause(); else if (a.playState === 'paused') a.play(); }))); },
  neskor(ms) { clearTimeout(this._ot); this._ot = setTimeout(() => this.okolie(), ms); },
  po() {
    this.m = null; this.behy.forEach(b => clearTimeout(b.t)); [...this.behy].forEach(b => this.koniec(b)); this.zrus();
    const sc = document.getElementById('ds-scena'); if (!sc || st.view !== 'dedinka') return;
    if (!sc._ziv) { sc._ziv = 1; sc.addEventListener('scroll', () => { this.stoj(true); this.neskor(260); }, { passive: true }); }
    this.neskor(1300); // až keď sa dedinka dokreslí a Múdra pristane
  },
};
// dym: z ústia vyjde malý, stúpa, rastie a unáša sa doprava
const DED_DYM = [[0, 0, 1, 0, .2, .2, 0], [.1, .4, -4, 0, .55, .55, .95], [.4, 3, -14, 6, 1, 1, .92], [.7, 8, -24, 10, 1.35, 1.35, .6], [1, 14, -34, 14, 1.65, 1.65, 0]];
const DED_LUKY = [[dsSx(470), 470, 0], [dsSx(700), 540, 1], [dsSx(330), 560, 2], [dsSx(860), 470, 0], [dsSx(560), 610, 1], [dsSx(980), 560, 2], [dsSx(180), 480, 1], [dsSx(1060), 420, 0]];
const DED_SVETLUSKY = [[120, 470], [240, 540], [380, 450], [455, 560], [520, 600], [610, 490], [680, 580], [760, 545], [880, 480], [980, 540], [1040, 610], [330, 610]].map(([x, y]) => [Math.round(dsSx(x)), y]);
document.addEventListener('click', e => DedZivot.klik(e), true);
// dvojitý ťuk na strom alebo menu: prvý ich otvorí, druhý by padol na pozadie okna a hneď ho zavrel, preto sa druhý ťuk do 400 ms na tom istom mieste (do 30 bodov) neráta;
// rýchly ťuk inam, napríklad na položku práve otvoreného menu, platí
let dedOtvorene = [0, 0, 0];
try { window.addEventListener('click', e => {
  if (st.view !== 'dedinka' || !e.detail) return; const c = e.target && e.target.closest ? e.target : null, t = Date.now(); // detail 0 = klávesnica, čítačka alebo kód
  if (t - dedOtvorene[0] < 400 && Math.hypot(e.clientX - dedOtvorene[1], e.clientY - dedOtvorene[2]) < 30) { e.stopImmediatePropagation(); e.preventDefault(); return; }
  if (c && (c.closest('[data-ded="strom"], [data-ded-tyzden]') || c.closest('[data-ded-menu]') && !DedScena.menu) && !Prechod.bezi) dedOtvorene = [t, e.clientX, e.clientY];
}, true); } catch (e) { /* test bez prehliadača */ }
try { document.addEventListener('visibilitychange', () => { if (st.view === 'dedinka') document.hidden ? DedZivot.zrus(true) : DedZivot.neskor(300); }); } catch (e) { /* test bez prehliadača */ }

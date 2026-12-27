/* Zvieromix 2/2: hra. Dieťa zloží zviera z hlavy, tela a nôh a pošle ho na prekážkovú dráhu.
   Dva spôsoby: „Jedna prekážka“ (mal) a „Celá dráha“ (3 až 5 prekážok, jedno zviera). Úvodný sa vyberie podľa veku, prepnúť sa dá vždy.
   Pravidlá sú čisté dáta (ZM_VIE), dráhy skladá zmDraha() tak, že riešenie je vždy medzi ponúknutými časťami (stráži zdroj/test.js).
   Výsledok pokusu sa vypočíta hneď (Zm.posli), animácia ho len prehrá; všetko ide cez časovače s kontrolou st.hra === h, takže prekreslenie
   ani odchod z hry nič nepokazí. Hýbe sa len transform a opacity malých prvkov (nohy, telo, hlava, kamera), nič nebeží samo donekonečna.
   Rekord (hra-zvieromix-) a úrovne (hra51-ur-zvieromix-, hra51-ur-zvieromix-v-) idú do účtu cez Postup, album len v zariadení (zm-album-). */
HRY.push({ id: 'zvieromix', n: 'Zvieromix', p: 'Zlož bláznivé zviera a pošli ho na prekážkovú dráhu.', cena: 360, c: 'var(--leaf-l)' });

/* ---------- čo ktorá časť vie: prekážka → [časť (0 hlava, 1 telo, 2 nohy), zvieratá, ktoré ju zvládnu] ---------- */
const ZM_VIE = {
  rieka: [2, ['kacka', 'zaba', 'koryt'], 'rieka'], jama: [2, ['zaba', 'klokan', 'macka'], 'jama'], plot: [2, ['macka', 'jezko'], 'kopa dreva'], medved: [2, ['macka', 'slon'], 'spiaci medveď'], bahno: [2, ['zirafa', 'slon'], 'bahno'],
  ohen: [0, ['slon'], 'oheň'], zvon: [0, ['zirafa', 'slon'], 'vysoký zvonec'], komare: [0, ['zaba', 'kacka'], 'komáre'], tma: [0, ['macka', 'jezko', 'klokan'], 'tmavá jaskyňa'], trava: [0, ['klokan', 'koryt', 'slon', 'kacka'], 'vysoká tráva'],
  sisky: [1, ['koryt', 'jezko', 'slon'], 'padajúce šišky'], vietor: [1, ['slon', 'zirafa'], 'silný vietor'], mraz: [1, ['klokan', 'macka', 'kacka', 'zaba'], 'mráz'], kopec: [1, ['jezko', 'koryt', 'zaba'], 'strmý kopec'],
};
const ZM_PREKAZKY = Object.keys(ZM_VIE);
const zmZvladne = (p, mix) => ZM_VIE[p][1].includes(mix[ZM_VIE[p][0]]);
const zmChybne = (p, mix) => mix.every(Boolean) && !zmZvladne(p, mix);
const zmChyba = (prek, mix) => prek.findIndex(p => !zmZvladne(p, mix)); // prvá prekážka, kde mix skončí (-1 = prejde)
// krátke pravdivé zaujímavosti: prečo to práve táto časť dokáže
const ZM_PRECO = {
  'rieka:kacka': 'Kačka má medzi prstami blany. Vo vode sú ako veslá.', 'rieka:zaba': 'Žaba sa vo vode odráža silnými zadnými nohami.', 'rieka:koryt': 'Vodné korytnačky majú medzi prstami blany, preto dobre plávajú.',
  'jama:zaba': 'Niektoré žaby skočia aj desaťkrát ďalej, než sú samy dlhé.', 'jama:klokan': 'Veľký klokan skočí jedným skokom aj osem metrov.', 'jama:macka': 'Mačka má silné zadné nohy a pred skokom sa prikrčí.',
  'plot:macka': 'Mačka lezie hore vďaka ostrým pazúrikom.', 'plot:jezko': 'Ježko je prekvapivo dobrý lezec. Vylezie aj na plot.',
  'medved:macka': 'Mačka má na labkách mäkké vankúšiky, preto chodí potichu.', 'medved:slon': 'Slon má v chodidle mäkký vankúš, preto kráča takmer nečujne.',
  'bahno:zirafa': 'Nohy žirafy merajú skoro dva metre.', 'bahno:slon': 'Slonovi sa chodidlo pri kroku roztiahne, preto sa nezabára hlboko.',
  'ohen:slon': 'Slon naberie do chobota niekoľko litrov vody naraz.', 'zvon:zirafa': 'Žirafa je najvyššie zviera na svete. Má aj päť metrov.', 'zvon:slon': 'Slon dočiahne chobotom vysoko do koruny stromu.',
  'komare:zaba': 'Žaba vystrelí lepkavý jazyk rýchlejšie, než žmurkneš.', 'komare:kacka': 'Kačky jedia rastliny, ale aj hmyz.',
  'tma:macka': 'Mačke stačí oveľa menej svetla ako nám, aby videla.', 'tma:jezko': 'Ježko loví v noci. Cestu hľadá nosom a ušami.', 'tma:klokan': 'Veľa klokanov je najčulejších za šera a v noci.',
  'trava:klokan': 'Klokan sa pasie na tráve podobne ako krava.', 'trava:koryt': 'Suchozemské korytnačky jedia hlavne trávu a listy.', 'trava:slon': 'Slon zje za deň viac než sto kíl rastlín.', 'trava:kacka': 'Kačka si rada pochutná aj na tráve.',
  'sisky:koryt': 'Pancier korytnačky je z kosti a rastie spolu s ňou.', 'sisky:slon': 'Slonia koža je miestami hrubá aj dva centimetre.', 'sisky:jezko': 'Ježko má na chrbte niekoľko tisíc pichliačov.',
  'vietor:slon': 'Veľký slon váži asi toľko ako štyri autá.', 'vietor:zirafa': 'Žirafa nie je len vysoká. Dospelý samec váži aj viac ako tonu.',
  'mraz:klokan': 'Klokanie mláďa je v maminom vaku v teple.', 'mraz:zaba': 'Niektoré žaby v zime zamrznú a na jar zase ožijú.', 'mraz:macka': 'Mačku zohrieva hustá srsť.', 'mraz:kacka': 'Kačka má pod perím jemné páperie, ktoré hreje.',
  'kopec:jezko': 'Keď sa ježko zľakne, zvinie sa do pichľavej gule.', 'kopec:koryt': 'Korytnačka z panciera nikdy nevylezie, je s ním zrastená.', 'kopec:zaba': 'Žaba má vlhkú a klzkú kožu, cez ktorú aj dýcha.',
};

/* ---------- mená: „Žaboslon“, „Kačonohý žaboslon“ (hlava + telo, nohy ako prívlastok, len keď sú iné ako telo) ---------- */
const ZM_MENO = { // [začiatok, koniec, mužský rod]
  slon: ['slono', 'slon', true], zaba: ['žabo', 'žaba', false], kacka: ['kačo', 'kačka', false], jezko: ['ježo', 'ježko', true],
  zirafa: ['žirafo', 'žirafa', false], koryt: ['korytnačo', 'korytnačka', false], klokan: ['klokano', 'klokan', true], macka: ['mačo', 'mačka', false],
};
function zmMeno([h, t, n]) {
  const [, kon, muz] = ZM_MENO[t], zaklad = h === t ? kon : h === 'jezko' && t === 'kacka' ? 'ježkačka' : ZM_MENO[h][0] + kon, s = n === t ? zaklad : ZM_MENO[n][0] + (muz ? 'nohý ' : 'nohá ') + zaklad;
  return s[0].toUpperCase() + s.slice(1);
}

/* ---------- úrovne ----------
   mal: s = ktoré časti sa vyberajú (číslo, 'jedna', 'dve', 'vsetky'), m = koľko možností.
   dráha: p = počet prekážok, m = možnosti pri každej časti, r = najviac toľko mixov ju prejde. */
const ZM_UROVNE = {
  m: [{ s: 2, m: 3 }, { s: 0, m: 3 }, { s: 1, m: 3 }, { s: 'jedna', m: 3 }, { s: 'dve', m: 3 }, { s: 'vsetky', m: 3 }, { s: 'dve', m: 4 }, { s: 'vsetky', m: 4 }],
  s: [{ p: 3, m: 3, r: 4 }, { p: 3, m: 4, r: 3 }, { p: 4, m: 4, r: 4 }, { p: 4, m: 5, r: 3 }, { p: 5, m: 5, r: 4 }, { p: 5, m: 5, r: 2 }, { p: 5, m: 6, r: 2 }, { p: 5, m: 6, r: 1 }],
};
const ZM_KOL = 5;
// o koľko siaha kresba prekážky doľava od svojho stredu (kde by do nej štartujúce zviera strkalo hlavu)
const ZM_LAVY = { medved: 108, kopec: 104, tma: 152, mraz: 136, komare: 96, trava: 90, sisky: 92, zvon: 60, ohen: 50, vietor: 40 };
const zmMiesaj = (a, los) => { const v = [...a]; for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; };
// zvieratá, ktoré jednou časťou zvládnu všetky dané prekážky
const zmSpolu = prek => prek.reduce((v, p) => v.filter(a => ZM_VIE[p][1].includes(a)), ZM_ZV);
const zmMixy = pon => pon[0].flatMap(h => pon[1].flatMap(t => pon[2].map(n => [h, t, n])));
const zmRiesenia = d => zmMixy(d.pon).filter(m => zmChyba(d.prek, m) < 0);
/* dráha: { prek: [prekážky], pon: [hlavy, telá, nohy] }; časť s jedinou možnosťou je daná */
function zmDraha(mal, u, okrem = [], los = Math.random) {
  const U = ZM_UROVNE[mal ? 'm' : 's'][u - 1], nah = a => a[Math.floor(los() * a.length)];
  if (mal) {
    const kde = typeof U.s === 'number' ? U.s : Math.floor(los() * 3), vsetky = ZM_PREKAZKY.filter(p => ZM_VIE[p][0] === kde), nove = vsetky.filter(p => !okrem.includes(p)), p = nah(nove.length ? nove : vsetky);
    const otv = U.s === 'vsetky' ? [0, 1, 2] : U.s === 'dve' ? [kde, (kde + 1 + Math.floor(los() * 2)) % 3] : [kde], vie = zmMiesaj(ZM_VIE[p][1], los), nevie = zmMiesaj(ZM_ZV.filter(a => !vie.includes(a)), los);
    const pon = [0, 1, 2].map(i => i === kde ? zmMiesaj([vie[0], ...nevie.slice(0, U.m - 1)], los) : zmMiesaj(ZM_ZV, los).slice(0, otv.includes(i) ? U.m : 1));
    return { prek: [p], pon };
  }
  const pocet = zmMiesaj(U.p === 3 ? [1, 1, 1] : U.p === 4 ? [2, 1, 1] : [2, 2, 1], los);
  let zost = U.r; const prek = [], pon = [];
  for (let i = 0; i < 3; i++) {
    const v = ZM_PREKAZKY.filter(p => ZM_VIE[p][0] === i), sady = (pocet[i] === 1 ? v.map(p => [p]) : v.flatMap((a, x) => v.slice(x + 1).map(b => [a, b]))).filter(s => { const n = zmSpolu(s).length; return n && ZM_ZV.length - n >= U.m - 1; }); // musí mať riešenie aj dosť zlých možností
    // najprv sa vyberie, kto to má zvládnuť, až potom prekážky, aby jedno zviera neriešilo väčšinu dráh
    const kto = s => i + zmSpolu(s).join(), moz = [...new Set(sady.map(kto))], nove = moz.filter(k => !okrem.includes(k)), k = nah(nove.length ? nove : moz), s = nah(sady.filter(x => kto(x) === k)), vie = zmMiesaj(zmSpolu(s), los);
    const kolko = Math.min(vie.length, zost > 1 && los() < .5 ? 2 : 1); zost = Math.floor(zost / kolko);
    // návnady: zvládnu len časť prekážok (najprv tie), potom ostatné; ďalšie úplné riešenie sa medzi možnosti nesmie dostať
    const nav = zmMiesaj(ZM_ZV.filter(a => !zmSpolu(s).includes(a)), los).sort((a, b) => s.filter(p => ZM_VIE[p][1].includes(b)).length - s.filter(p => ZM_VIE[p][1].includes(a)).length);
    prek.push(...s); pon.push(zmMiesaj([...vie.slice(0, kolko), ...nav.slice(0, U.m - kolko)], los)); okrem.push(k);
  }
  return { prek: zmMiesaj(prek, los), pon };
}
const zmLevel = (mal, u, los = Math.random) => { const bolo = []; return Array.from({ length: ZM_KOL }, () => { const d = zmDraha(mal, u, bolo, los); if (mal) bolo.push(d.prek[0]); return d; }); };
const zmHviezdy = pokus => pokus <= 1 ? 3 : pokus === 2 ? 2 : 1;

/* ---------- pohyb: každé nohy, telo aj hlava pridajú svoje, preto sa každý mix hýbe inak ---------- */
const ZM_KROK = { // uhol = rozkmit nôh (z neho je dĺžka kroku), zdvih = ako vysoko dvíha nohy, rot = kolísanie, rych = jednotiek za sekundu, per = čas kroku na mieste, hop a vys = dĺžka a výška skoku, z = zvuk kroku
  slon: { per: 620, uhol: 24, zdvih: .2, rot: 2.4, rych: 165, dupe: true, z: 'zm-krok' }, zaba: { per: 540, uhol: 46, hop: 108, vys: 48, rot: 8, rych: 215, z: 'zm-skok' }, kacka: { per: 420, uhol: 26, zdvih: .2, rot: 8, rych: 165, z: 'zm-krok' },
  jezko: { per: 260, uhol: 34, zdvih: .2, rot: 1, rych: 230, z: 'zm-krok' }, zirafa: { per: 640, uhol: 22, rot: 3, rych: 205, z: 'zm-krok' }, koryt: { per: 520, uhol: 28, zdvih: .2, rot: 2.5, rych: 145, z: 'zm-krok' },
  klokan: { per: 640, uhol: 32, hop: 145, vys: 66, rot: 10, rych: 235, z: 'zm-skok' }, macka: { per: 440, uhol: 26, zdvih: .13, rot: 1, rych: 205, z: 'zm-krok' },
};
const ZM_NOS = { slon: 121, zirafa: 88, kacka: 88, zaba: 94, jezko: 100, koryt: 80, klokan: 90, macka: 74 }; // kam siaha hlava dopredu
const ZM_KNISE = { slon: [.7, .05], zaba: [1.2, .09], kacka: [1.5, .04], jezko: [1.1, .03], zirafa: [1.2, .02], koryt: [.5, .01], klokan: [1.3, .06], macka: [.9, .06] }; // [koľko sa kníše, ako veľmi pruží]
const ZM_KYV = { // pohyb hlavy počas kroku
  slon: ['rotate(-4deg)', 'rotate(5deg)'], zaba: ['translateY(3px)', 'translateY(-5px)'], kacka: ['rotate(-6deg)', 'rotate(7deg) translateX(3px)'], jezko: ['rotate(-3deg)', 'rotate(4deg) translateX(2px)'],
  zirafa: ['rotate(-6deg)', 'rotate(7deg)'], koryt: ['translate(-6px, 2px)', 'translate(2px, -1px)'], klokan: ['rotate(-5deg)', 'rotate(5deg)'], macka: ['translateY(1px)', 'translateY(-2px)'],
};
const zmPohyb = () => typeof document !== 'undefined' && !!document.body && typeof document.body.animate === 'function' && h51Pohyb();
const zmEl = id => typeof document !== 'undefined' ? document.getElementById(id) : null;
const zmAlbumKluc = () => 'zm-album-' + (st.dietaId || 'x');
const zmKod = m => m.map(a => ZM_ZV.indexOf(a)).join('');
const zmZKodu = k => [...String(k)].map(c => ZM_ZV[+c]);
const zmUrKluc = mal => h51Kluc(mal ? 'zvieromix' : 'zvieromix-v');

const Zm = {
  beh: 0, u: 1, nad: 300, zd: 0, sir: 430, x: 0, y: 0, k: 0, s: 1, // s = 1 pozerá doprava, -1 doľava; beh = číslo prebiehajúcej animácie, u = mierka, sir = viditeľná šírka v jednotkách, x, y = kde zviera stojí, k = kamera, nad = koľko bodov je nad zemou
  /* ---------- stav hry ---------- */
  odomknute(mal) { return Math.max(1, Math.min(ZM_UROVNE[mal ? 'm' : 's'].length, +S.get(zmUrKluc(mal), 1) || 1)); },
  album() { const a = S.get(zmAlbumKluc(), []); return Array.isArray(a) ? a.filter(k => /^[0-7]{3}$/.test(k)) : []; },
  objav(mix) { const a = this.album(), k = zmKod(mix); if (a.includes(k)) return false; S.set(zmAlbumKluc(), [...a, k]); return true; },
  novy(malVek) { const v = S.get('zm-sposob-' + (st.dietaId || 'x'), null), mal = v === 'm' ? true : v === 's' ? false : malVek; // zvolený spôsob ostáva v zariadení
    const a = this.album(), h = { id: 'zvieromix', zm: true, mal, faza: 'vyber', i: 0, drahy: [], pokus: 1, skore: 0, mix: [null, null, null], zle: [[], [], []], kam: -1, ukaz: a.length ? zmZKodu(a[a.length - 1]) : ['zaba', 'slon', 'kacka'] };
    h.uroven = this.odomknute(mal); return h; },
  spusti(u) {
    const h = st.hra; if (!h || !h.zm || u < 1 || u > this.odomknute(h.mal)) return;
    XB.zacalo(); this.stop(); Object.assign(h, { uroven: u, i: 0, skore: 0, drahy: zmLevel(h.mal, u) }); h.kola = { length: ZM_KOL * 3 }; // hviezdy Dedinky sa počítajú z podielu hviezd
    Zvuk.play('start'); this.kolo(h);
  },
  kolo(h) {
    const d = h.drahy[h.i]; Object.assign(h, { faza: 'sklad', zije: false, pokus: 1, zle: [[], [], []], kam: -1, preco: null, mix: d.pon.map(p => p.length === 1 ? p[0] : null) });
    obnovStavHry(); this.obnov(); if (!h.mal) this.obhliadka(); else if (h.i && zmPohyb()) { this.k += 120; this.kamera(0, 320, 'cubic-bezier(.2, .7, .3, 1)'); } // nové kolo príde zboku
  },
  vyber(cast, a) {
    const h = st.hra; if (!h || h.faza !== 'sklad' || !h.drahy[h.i].pon[cast].includes(a)) return;
    this.stop(); const nove = h.mix[cast] !== a; h.mix[cast] = a; this.zviera(h.mix); this.chybaS(h); this.kamera(0); this.polica(h);
    this.prilet(cast, a, h.mix.every(Boolean), nove);
  },
  posli() {
    const h = st.hra; if (!h || h.faza !== 'sklad' || !h.mix.every(Boolean)) return;
    const d = h.drahy[h.i], kde = zmChyba(d.prek, h.mix);
    h.faza = 'bezi'; h.vysl = { ok: kde < 0, kde, nove: this.objav(h.mix) }; Hlas.stop();
    this.stop(); this.lista(h); this.polica(h); this.prehraj(h);
  },
  // po animácii (alebo hneď, keď ju niečo preruší): výsledok pokusu
  poBehu(h) { const f = this.vyhodnot(h); if (f === 'hotovo') { mudraHra('oslava', 1400); obnovStavHry(); this.plynulo(() => this.obnov()); } else if (f) { mudraHra('povzbudenie'); this.naZaciatok(h); } },
  // panel s hviezdami zmení výšku javiska: scéna sa na nové miesto posunie, neposkočí
  plynulo(f) { const m = zmEl('zm-mierka'), y = () => m && m.getBoundingClientRect ? m.getBoundingClientRect().top : 0, a = y(), u = this.u, e = 'ease-in-out'; f(); const d = a - y(); if (Math.abs(d) > 2 || u !== this.u) this.anim(m, [{ transform: `translateY(${d.toFixed(1)}px) scale(${u})` }, { transform: `scale(${this.u})` }], 320, { e }); },
  vyhodnot(h) {
    if (st.hra !== h || h.faza !== 'bezi') return '';
    const d = h.drahy[h.i];
    if (h.vysl.ok) {
      const p = d.prek[Math.floor(Math.random() * d.prek.length)]; h.hv = zmHviezdy(h.pokus); h.skore += h.hv; h.faza = 'hotovo'; h.kam = -1; h.preco = zmPrecoText(p + ':' + h.mix[ZM_VIE[p][0]], h.mix[ZM_VIE[p][0]]);
      Haptika.hraj('spravne'); return h.faza;
    }
    const cast = ZM_VIE[d.prek[h.vysl.kde]][0]; if (!h.zle[cast].includes(h.mix[cast])) h.zle[cast].push(h.mix[cast]);
    h.pokus++; h.kam = h.vysl.kde; h.faza = 'sklad'; return h.faza;
  },
  dalej() {
    const h = st.hra; if (!h || h.faza !== 'hotovo' || h.hotovo) return; Hlas.stop();
    if (h.i + 1 < h.drahy.length) { h.i++; Zvuk.play('whoosh'); this.kolo(h); return; }
    const vs = ZM_UROVNE[h.mal ? 'm' : 's'], mam = this.odomknute(h.mal); h.noveUr = null;
    if (h.uroven === mam && mam < vs.length) { Postup.zmen(st.dietaId, () => S.set(zmUrKluc(h.mal), mam + 1)); h.noveUr = mam + 1; }
    Hra.koniec(false, h.skore);
  },
  dalsiLevel() { const h = st.hra, u = h && h.noveUr; if (!u || !h.hotovo) return; zrusVysledok(); h.hotovo = null; h.noveUr = null; this.spusti(u); },
  klik(b, d) {
    const h = st.hra; if (!h || !h.zm) return;
    if (d.zm === 'dalsi') { this.dalsiLevel(); return; }
    if (h.hotovo) return;
    if (d.zm === 'ur') this.spusti(+d.u);
    else if (d.zm === 'sposob') { if (h.faza !== 'vyber' || h.mal === (d.m === 'm')) return; h.mal = d.m === 'm'; S.set('zm-sposob-' + (st.dietaId || 'x'), d.m); h.uroven = this.odomknute(h.mal); Zvuk.play('tap'); this.spodok(h); }
    else if (d.zm === 'cast') this.vyber(+d.c, d.a);
    else if (d.zm === 'posli') this.posli();
    else if (d.zm === 'dalej') this.dalej();
    else if (d.zm === 'mapa') { if (h.faza === 'sklad') this.nakukni(+d.i); }
    else if (d.zm === 'zviera') this.postekli(h);
    else if (d.zm === 'citaj') Hlas.citaj(zmMeno(h.mix) + '. ' + h.preco, b);
    else if (d.zm === 'album') { this.stop(); h.faza = 'album'; h.strana = h.strana || h.ukaz[0]; Zvuk.play('tap'); render(); }
    else if (d.zm === 'spat') { this.stop(); h.faza = 'vyber'; Zvuk.play('whoosh'); render(); }
    else if (d.zm === 'strana') { h.strana = d.a; Zvuk.play('tap'); this.spodok(h); }
    else if (d.zm === 'kus') { h.ukaz = zmZKodu(d.k); this.stop(); this.zviera(h.ukaz); this.meno(zmMeno(h.ukaz)); this.ozi(true); }
  },
  stav(h) { return h.faza === 'vyber' || h.faza === 'album' ? ['hviezda', S.get(rekordKluc('zvieromix'), 0) || 0] : ['hviezda', h.skore]; },
  vysl(h) { return h.noveUr ? `<p class="vysl-t h51-nova">${ikn('kluc')}Odomkla sa úroveň ${h.noveUr}</p>` : ''; },

  /* ---------- obrazovka ---------- */
  html(h) {
    const uvod = h.faza === 'vyber' || h.faza === 'album';
    return `<div class="zm zm-f-${h.faza}" id="zm">${zmDefs()}<div class="zm-trat" id="zm-trat">${this.tratHtml(h)}</div><div class="zm-javisko" id="zm-jav">
      <svg class="zm-obloha" viewBox="0 0 400 200" preserveAspectRatio="xMinYMin meet" aria-hidden="true">${zmOblohaS()}</svg>
      <div class="zm-mierka" id="zm-mierka"><div class="zm-kopce" id="zm-kopce"><svg class="zm-s" aria-hidden="true">${zmKopceS()}</svg></div>
        <div class="zm-svet" id="zm-svet">${uvod ? this.uvodSvet() : this.svetHtml(h)}</div></div>
      <div class="zm-lista" id="zm-lista">${this.listaHtml(h)}</div>
      </div>
      <div class="zm-dole" id="zm-dole">${this.spodokHtml(h)}</div><p class="zm-meno" id="zm-meno" aria-live="polite"></p></div>`;
  },
  uvodSvet: () => `<div class="zm-seg"><svg class="zm-s" aria-hidden="true">${zmStartS()}${zmZem(58, 900)}${zmTrs(150, 0, 1.2)}${zmKvet(190, 0, '#FFC533')}${zmKam(120, 60, 8)}</svg></div><div class="zm-tn" id="zm-tn"></div><button class="zm-zv" id="zm-zv" data-zm="zviera" aria-label="Zvieratko"></button>`,
  // kde stojí i-ta prekážka; prvá je tak ďaleko, aby na ňu nesiahala hlava žiadneho zvieraťa, ktoré sa dá v kole zložiť
  stred(i) { return this.start() + i * 330; },
  start() {
    const h = st.hra, d = h && h.drahy && h.drahy[h.i]; if (!d) return 235; const k = h.i + '|' + d.prek[0] + '|' + d.pon.join('|'); if (this.sk === k) return this.sv;
    const dosah = zmMixy(d.pon).reduce((m, x) => { const r = zmRam(x); return Math.max(m, r[0] + r[2]); }, 0); this.sk = k; return (this.sv = Math.round(Math.max(235, Math.min(345, dosah + (ZM_LAVY[d.prek[0]] || 60) + 8))));
  },
  svetHtml(h) {
    const d = h.drahy[h.i], seg = (x, s) => `<div class="zm-seg" style="left:${x}px"><svg class="zm-s" aria-hidden="true">${s}</svg></div>`, vpredu = /^(komar|trava|siska|fuk|zzz)/;
    const veci = pred => d.prek.map((p, i) => zmVeciS(p).filter(v => vpredu.test(v[0]) === pred).map(([m, x, y, s]) => `<div class="zm-vec zm-v-${m.replace(/\d/, '')}" id="zmv-${i}-${m}" style="left:${this.stred(i) + x}px;top:${y}px"><svg class="zm-s" aria-hidden="true">${s}</svg></div>`).join('')).join('');
    return `${seg(0, zmStartS() + zmZem(58, this.stred(0) - 158))}${seg(this.stred(d.prek.length - 1) + 180, zmCielS())}${d.prek.map((p, i) => (i ? seg(this.stred(i) - 165, zmZem(-6, 6)) : '') + seg(this.stred(i), zmPrekS(p))).join('')}${veci(false)}
      <div class="zm-tn" id="zm-tn"></div><button class="zm-zv" id="zm-zv" data-zm="zviera" aria-label="Zvieratko"></button>${d.prek.map((p, i) => ZM_PREK[p].pred ? seg(this.stred(i), zmPredS(p)) : '').join('')}${veci(true)}<div class="zm-cast" id="zm-castice"></div>`;
  },
  // celá dráha: pás s prekážkami nad javiskom (ťuknutie ju ukáže); je mimo javiska, preto ho zviera nikdy neprekryje
  tratHtml(h) {
    if (h.mal || h.faza === 'vyber' || h.faza === 'album' || !h.drahy.length) return ''; const d = h.drahy[h.i];
    return `<span class="zm-mapa" style="--n:${d.prek.length}">${d.prek.map((p, i) => `<button data-zm="mapa" data-i="${i}" class="${h.kam === i ? 'blato' : ''}${h.faza === 'hotovo' ? ' hot' : ''}" aria-label="${ZM_VIE[p][2]}${h.kam === i ? ', tu to nevyšlo' : ''}">${zmPrekObr(p)}${h.kam === i ? this.flakS : ''}</button>`).join('')}</span>`;
  },
  // v rohu javiska: album alebo bodky kôl
  listaHtml(h) {
    if (h.faza === 'vyber') return `<button class="zm-album-tl" data-zm="album" aria-label="Album zvierat, ${this.album().length} z 512"><svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="var(--dk)" stroke-width="3" stroke-linejoin="round"><path d="M8 8h30a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8z" fill="var(--coral)"/><path d="M8 8v36M14 8v36" fill="none"/><path d="M28 34C20 28 18 24 20 20c2-4 7-3 8 1c1-4 6-5 8-1c2 4 0 8-8 14z" fill="#FFFDF8"/></g></svg><b class="cis">${this.album().length}</b></button>`;
    if (h.faza === 'album' || !h.drahy.length) return '';
    return `<span class="zm-kola" aria-label="Kolo ${h.i + 1} z ${h.drahy.length}">${h.drahy.map((_, i) => `<i class="${i < h.i || (i === h.i && h.faza === 'hotovo') ? 'hot' : i === h.i ? 'teraz' : ''}"></i>`).join('')}</span>`;
  },
  flakS: '<svg class="zm-flak-m" viewBox="-20 -20 40 40" aria-hidden="true"><path d="M-14-2C-18-12-6-16-2-11C2-19 14-14 11-6C19-4 16 8 8 7C8 15-4 17-6 9C-14 13-19 3-14-2Z" fill="#8A6044" stroke="var(--dk)" stroke-width="2.600"/><path d="M-6-4q4-4 8-2" fill="none" stroke="#C49A74" stroke-width="2.600" stroke-linecap="round"/><path d="M-6-7L6 5M6-7L-6 5" fill="none" stroke="#FFFDF8" stroke-width="4.600" stroke-linecap="round"/></svg>',
  spodokHtml(h) {
    if (h.faza === 'vyber') { const mam = this.odomknute(h.mal);
      return `<div class="zm-uvod"><div class="zm-sposob" role="group" aria-label="Ako chceš hrať">${[['m', 'Jedna prekážka', ['medved']], ['s', 'Celá dráha', ['ohen', 'rieka', 'zvon']]].map(([k, t, p]) => `<button data-zm="sposob" data-m="${k}" aria-pressed="${(k === 'm') === h.mal}"><span class="zm-sp-o">${p.map(zmPrekObr).join('')}</span><b>${t}</b></button>`).join('')}</div>
        <div class="zm-urovne">${ZM_UROVNE[h.mal ? 'm' : 's'].map((_, i) => { const n = i + 1, zam = n > mam; return `<button class="zm-ur${zam ? ' zamk' : ''}${n === mam ? ' teraz' : ''}" data-zm="ur" data-u="${n}"${zam ? ' disabled' : ''} aria-label="Úroveň ${n}${zam ? ', zamknutá' : ''}">${zam ? ikn('zamok') : `<b>${n}</b>`}</button>`; }).join('')}</div></div>`; }
    if (h.faza === 'album') { const a = this.album(), str = h.strana, moje = a.filter(k => ZM_ZV[+k[0]] === str), zv = i => a.filter(k => +k[0] === i).length;
      return `<div class="zm-strany" role="group" aria-label="Hlava">${ZM_ZV.map((z, i) => `<button data-zm="strana" data-a="${z}" aria-pressed="${z === str}" aria-label="${esc(ZM_MENO[z][1])}, ${zv(i)} z 64">${zmCastObr(0, z)}<small class="cis">${zv(i)}</small></button>`).join('')}</div>
        <div class="zm-luka">${moje.map(k => `<button data-zm="kus" data-k="${k}">${zmObr(zmZKodu(k), 'n')}<span>${esc(zmMeno(zmZKodu(k)))}</span></button>`).join('')}${Array.from({ length: Math.min(64 - moje.length, moje.length ? 3 : 6) }, () => `<span class="zm-tien" aria-hidden="true">?</span>`).join('')}</div>`; }
    if (h.faza === 'hotovo') return `<div class="zm-koniec"><div class="zm-kto"><h2 class="n1">${esc(zmMeno(h.mix))}</h2><button class="citaj zm-citaj" data-zm="citaj" aria-label="Prečítať nahlas">${ikn('zvuk')}</button></div>${h.vysl.nove ? `<span class="pec zm-novy">Nové v albume</span>` : ''}
      <span class="zm-hv" aria-label="${h.hv} ${slovoHviezdy(h.hv)}">${[1, 2, 3].map(i => `<i class="${i <= h.hv ? 'ma' : ''}" style="--i:${i}">${STAR(i <= h.hv ? 'var(--sun)' : 'var(--zm-prazd)')}</i>`).join('')}</span>
      <p class="zm-preco">${esc(h.preco)}</p>
      <button class="btn zm-dalej" data-zm="dalej" aria-label="Ďalej">${ikn('hraj')}Ďalej</button></div>`;
    return this.policaHtml(h);
  },
  // drevená polica s časťami; časť, s ktorou to nevyšlo, má na sebe blato
  policaHtml(h) {
    const d = h.drahy[h.i], bezi = h.faza === 'bezi';
    return `<div class="zm-police zm-p${d.pon.filter(p => p.length > 1).length}${d.pon.some(p => p.length > 4) ? ' zm-vela' : ''}" style="--m:${Math.max(...d.pon.map(p => p.length))}">${d.pon.map((p, c) => p.length < 2 ? '' : `<div class="zm-polica zm-c${c}${p.length > 4 ? ' zm-vela' : ''}${h.zle[c].includes(h.mix[c]) ? ' oprav' : ''}" style="--n:${p.length}" role="group" aria-label="${['Hlava', 'Telo', 'Nohy'][c]}">${p.map(a => `<button class="zm-vyb${h.mix[c] === a ? ' je' : ''}${h.zle[c].includes(a) ? ' zle' : ''}" data-zm="cast" data-c="${c}" data-a="${a}" aria-pressed="${h.mix[c] === a}" aria-label="${['Hlava', 'Telo', 'Nohy'][c]}: ${esc(ZM_MENO[a][1])}${zmPodText(a)}${h.zle[c].includes(a) ? ', nevyšlo' : ''}"${bezi ? ' disabled' : ''}>${zmCastObr(c, a)}${zmZnacka(a)}${h.zle[c].includes(a) ? this.flakS : ''}</button>`).join('')}</div>`).join('')}</div>
      <button class="zm-start" data-zm="posli" aria-label="Poslať na dráhu"${bezi || !h.mix.every(Boolean) ? ' disabled' : ''}>${ikn('hraj')}</button>`;
  },
  polica(h) { const el = zmEl('zm-dole'); if (!el || !el.querySelectorAll) return; // len stavy, bez prekreslenia obrázkov
    const bezi = h.faza === 'bezi'; el.querySelectorAll('.zm-vyb').forEach(b => { const je = h.mix[+b.dataset.c] === b.dataset.a; b.classList.toggle('je', je); b.setAttribute('aria-pressed', je); b.classList.toggle('zle', h.zle[+b.dataset.c].includes(b.dataset.a)); b.disabled = bezi; });
    [0, 1, 2].forEach(c => { const p = el.querySelector('.zm-c' + c); if (p) p.classList.toggle('oprav', !bezi && h.zle[c].includes(h.mix[c])); }); // polica, na ktorej treba niečo vymeniť
    const s = el.querySelector('.zm-start'); if (s) s.disabled = bezi || !h.mix.every(Boolean); el.classList.toggle('bezi', bezi); },
  spodok(h) { const el = zmEl('zm-dole'); if (el) { el.innerHTML = this.spodokHtml(h); el.classList.remove('bezi'); this.tesne(); } this.rozmer(); },
  // časti na polici sa orežú presne na kresbu, aby boli čo najväčšie; spodok krku ostáva odrezaný ako v kresbe
  rezy: {},
  tesne() {
    const el = zmEl('zm-dole'); if (!el || !el.querySelectorAll) return;
    el.querySelectorAll('.zm-vyb > .zm-obr, .zm-strany .zm-obr').forEach(o => { try {
      const b = o.parentNode.dataset, k = (b.c || 0) + b.a; let r = this.rezy[k];
      if (!r) { const [, y, , v] = o.getAttribute('viewBox').split(/[ ,]+/).map(Number), q = o.getBBox(); if (!q.width) return; const dole = Math.min(y + v, q.y + q.height + 3); r = this.rezy[k] = [q.x - 4, q.y - 4, q.width + 8, dole - q.y + 4].map(x => +x.toFixed(1)).join(' '); }
      o.setAttribute('viewBox', r);
    } catch (e) { /* ostane pôvodný výrez */ } });
  },
  lista(h) { const el = zmEl('zm-lista'); if (el) el.innerHTML = this.listaHtml(h); const t = zmEl('zm-trat'); if (t) t.innerHTML = this.tratHtml(h); },
  meno(t) { const el = zmEl('zm-meno'); if (el) { el.textContent = t; el.classList.toggle('je', !!t); } },
  // po páde: svet ostáva, vrátia sa len pohnuté veci, zviera a kamera (celé prekreslenie by na slabšom telefóne zaseklo)
  naZaciatok(h) {
    const el = zmEl('zm-svet'); if (!el || !el.querySelectorAll || !el.querySelector('.zm-vec, .zm-seg')) { this.obnov(); return; }
    const x = this.x, y = this.y, vlavo = this.s < 0, sadze = !!el.querySelector('.sadze'), veci = [...el.querySelectorAll('.zm-vec')].map(v => [v, v.style.transform]); // odkiaľ sa vracia
    this.stop(); zmEl('zm').className = 'zm zm-f-sklad'; el.querySelectorAll('.zm-vec').forEach(v => { v.style.transform = v.style.opacity = v.style.zIndex = ''; }); veci.forEach(([v, t]) => { if (t && t !== 'none') this.anim(v, [{ transform: t }, { transform: 'none' }], 380); });
    el.querySelectorAll('.zm-kaluz').forEach(v => { this.anim(v, [{ opacity: 1 }, { opacity: 0 }], 260, { drz: true }); setTimeout(() => v.remove(), 280); });
    this.x = this.y = 0; this.zviera(h.mix); this.chybaS(h); const ms = Math.min(1000, 440 + Math.abs(x) * .32); this.kamera(0, ms, 'cubic-bezier(.45, .1, .55, .95)'); this.domov(x, y, ms, vlavo, sadze); this.lista(h); this.polica(h);
    document.querySelectorAll('#zm-dole .zm-vyb').forEach(b => { const c = +b.dataset.c, a = b.dataset.a; if (h.zle[c].includes(a) && !b.querySelector('.zm-flak-m')) { b.insertAdjacentHTML('beforeend', this.flakS); b.setAttribute('aria-label', b.getAttribute('aria-label') + ', nevyšlo'); } });
  },
  // aj na zvierati vidno, ktorá časť nesedela; zmizne, keď sa tá časť vymení. Je v .zm-zb, aby sa cestou domov otáčala a pružila so zvieraťom
  chybaS(h) {
    const el = this.$('.zm-zb')[0], p = h.drahy[h.i].prek[h.kam]; if (!el || !p || !el.insertAdjacentHTML || !zmChybne(p, h.mix)) return;
    const c = ZM_VIE[p][0], [m, t] = h.mix, [x, y] = c === 0 ? zmBodHlavy(m, t, { zirafa: [-14, -128], kacka: [-16, -82] }[m] || [-10, -52]) : c === 1 ? [-34, 0] : [4, -this.cy - 22];
    el.insertAdjacentHTML('beforeend', `<span class="zm-chyba" style="left:${x.toFixed(0)}px;top:${(this.cy + y).toFixed(0)}px">${this.flakS}</span>`);
  },
  // všetko je už na štarte (dá sa hneď ťukať), návrat sa len prehrá: striasa blato a doskáče domov spolu s kamerou
  domov(x, y, ms, vlavo, sadze) {
    if ((Math.abs(x) < 4 && !vlavo) || !zmPohyb()) return; const n = Math.max(1, Math.min(4, Math.round(Math.abs(x) / 250))), e = 'cubic-bezier(.45, .1, .55, .95)', T = [], zb = [], o = x > 0 ? -1 : 1, z = vlavo ? -1 : 1;
    for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const w = j / 8, t = (i + w) / n; T.push([x * (1 - t), y * (1 - t) - 62 * 4 * w * (1 - w), t]); } T.push([0, 0, 1]); this.trasa(T, ms, e);
    for (let i = 0; i < n; i++) zb.push({ transform: 'scale(1.09, .86)', offset: i / n }, { transform: 'scale(.95, 1.08)', offset: (i + .2) / n }, { transform: 'scale(1, 1)', offset: (i + .7) / n }); this.hr('.zm-zb', [...zb, { transform: 'scale(1.1, .85)', offset: .97 }, { transform: 'scale(1, 1)', offset: 1 }], ms, { e });
    this.hr('.zm-zi', [...(z === o ? [{ transform: `scaleX(${o})` }] : [{ transform: `scaleX(${z})` }, { transform: `scaleX(${z * .5})`, offset: .12 / n }, { transform: `scaleX(${o * .5})`, offset: .12 / n }, { transform: `scaleX(${o})`, offset: .22 / n }]), { transform: `scaleX(${o})`, offset: 1 - .5 / n }, { transform: `scaleX(${o < 0 ? -.5 : 1})`, offset: 1 - .4 / n }, { transform: `scaleX(${o < 0 ? .5 : 1})`, offset: 1 - .4 / n }, { transform: 'scaleX(1)', offset: 1 - .3 / n }, { transform: 'scaleX(1)' }], ms, { e }); for (let i = 0; i < n; i++) this.neskor(ms * i / n, () => this.nohyVon(ms / n)); this.cast(x, this.cy, 'blato', 8, { sila: 80, pad: 80, okolo: 90, ms: 520 }); if (sadze) this.cast(x, this.cy, 'dym', 8, { sila: 60, pad: -30, okolo: 120 });
  },
  // nové kolo alebo návrat po pokuse: prekreslí celú hru (svet je iný), inak sa mení len to, čo treba
  obnov() {
    const h = st.hra, el = zmEl('zm'); if (!h || !h.zm || !el) return;
    if (h.faza === 'hotovo') { const u = this.u; el.className = 'zm zm-f-hotovo'; this.lista(h); this.spodok(h); this.zaber(320); // záber sa na bránu odtiahne plynule
      this.anim(zmEl('zm-mierka'), [{ transform: `scale(${u.toFixed(4)})` }, { transform: `scale(${this.u.toFixed(4)})` }], 320); if (Mudra) mudraHra('oslava', 1400); return; }
    this.stop(); el.outerHTML = this.html(h); this.po();
  },
  // po vložení do stránky; keď prekreslenie prerušilo beh, pokus sa hneď vyhodnotí
  po() {
    const h = st.hra; if (!h || !h.zm || !zmEl('zm-svet')) return;
    this.stop(); if (h.faza === 'bezi') { this.vyhodnot(h); obnovStavHry(); zmEl('zm').outerHTML = this.html(h); }
    const uvod = h.faza === 'vyber' || h.faza === 'album', m = uvod ? h.ukaz : h.mix; this.x = this.y = this.k = 0; this.tesne(); this.rozmer(); this.zviera(m);
    if (h.faza === 'hotovo') { this.miesto(this.ciel(h), 0); this.tvar('r'); }
    this.zaber(); this.meno(m.every(Boolean) && h.faza !== 'hotovo' && h.faza !== 'vyber' ? zmMeno(m) : '');
    if (h.faza === 'sklad') this.chybaS(h);
    if (this.pozor && this.pozor.disconnect) this.pozor.disconnect();
    if (typeof ResizeObserver === 'function') { this.pozor = new ResizeObserver(() => { this.rozmer(); if (st.hra && st.hra.faza !== 'bezi') this.zaber(); }); this.pozor.observe(zmEl('zm-jav')); }
  },
  rozmer() {
    const j = zmEl('zm-jav'), m = zmEl('zm-mierka'); if (!j || !m || !j.clientWidth) return;
    const w = j.clientWidth, v = j.clientHeight, h = st.hra, kolo = h.faza !== 'vyber' && h.faza !== 'album', ciel = h.faza === 'hotovo', r = ciel && zmRam(h.mix);
    // na šírku sa zmestí zviera aj kus prvej prekážky, v cieli brána aj zviera (tam hore ostane miesto na bodky kôl)
    const pod = h.faza === 'album' || kolo && innerWidth > innerHeight * 1.1 ? 52 : 40, vv = v - (ciel ? 24 : 0); // pod zemou je tabuľka s menom
    this.u = Math.min(vv / this.vyska(), (vv - pod) / (this.vyska() - 70), w / (ciel ? 288 + r[0] + r[2] : kolo ? Math.max(410, this.start() + 170) : 400)); this.sir = w / this.u;
    const kop = zmEl('zm-kopce'); if (kop && kop.style.setProperty) kop.style.setProperty('--kop', Math.max(1, Math.min(2.1, v / this.u / 330)).toFixed(2)); // vysoké javisko má vyššie kopce
    m.style.transform = this.mier(); this.nad = Math.round(v - Math.max(pod, Math.min(v * .19, 58 * this.u))); m.style.top = this.nad + 'px';
  },
  // koľko jednotiek na výšku treba, aby sa zmestilo aj najvyššie zviera, ktoré sa dá v kole zložiť
  vyska() {
    const h = st.hra, d = h.drahy[h.i], uvod = h.faza === 'vyber' || h.faza === 'album' || !d, k = uvod ? h.ukaz.join() : h.i + '|' + d.pon.join('|'); if (this.vk === k) return this.vv;
    const z = (uvod ? [h.ukaz] : zmMixy(d.pon)).reduce((m, x) => Math.max(m, -zmRam(x)[1]), 0); this.vk = k; return (this.vv = Math.max(338, Math.round(z * 1.04 + 78 + (!uvod && z > 180 ? d.prek.includes('plot') ? 100 : d.prek.includes('kopec') ? 84 : 0 : 0))));
  },
  ciel(h) { return this.stred(h.drahy[h.i].prek.length - 1) + 471; }, // až za bránou, aby mu nešla cez hlavu
  // v cieli vidno bránu aj celé zviera
  kamCiel(h) { const c = this.ciel(h), r = zmRam(h.mix), a = c - 275, b = c + r[0] + r[2] + 12, na = this.sir > b - a ? a - (this.sir - b + a) / 2 : b - this.sir; return na + c - this.kamX(c); },
  zaber(ms = 0) { const h = st.hra; this.kamera(h.faza === 'hotovo' ? this.kamCiel(h) : this.x, ms, 'ease-in-out'); },

  /* ---------- zviera ako malé samostatné prvky ---------- */
  zviera(mix) {
    const el = zmEl('zm-zv'); if (!el) return; this.s = 1; this.kles = 0; // kles = o koľko nižšie leží zvinuté telo (tieň to nesmie brať ako pád pod zem)
    const [h, t, n] = mix, T = ZM_TELO[t] || ZM_SAM, by = t ? T.bok[2] : 24, y = -(by + (n ? ZM_NOHY[n].h : 42)); this.cy = y;
    const kus = ([tr, x, yy, s]) => `<span class="zm-c ${tr}" style="left:${x}px;top:${y + yy}px"><svg class="zm-s" aria-hidden="true">${s}</svg></span>`;
    // náhľad chýbajúcej časti: plná svetlá výplň, aby cez seba nepresvitali čiary
    const nic = d => `<path d="${d}" fill="var(--zm-nahlad)"/><path d="${d}" ${ZC} stroke="var(--dk)" stroke-width="3.500" stroke-dasharray="9 9" opacity=".7"/>`, otaz = (x, yy) => hTx(x, yy, 34, '?', 'fill="var(--dk)" opacity=".6"');
    const bl = (tr, d) => `<g class="zm-fl" fill="#8A6044" stroke="#6E4A34" stroke-width="2.500" transform="${tr}">${d}</g>`, v = zmVrstvy(mix);
    v.forEach(q => { if (q[0] === 'zm-telo') q[3] += bl('', '<path d="M-30-14c6-8 18-6 19 3c7 5 0 14-8 11c-8 4-16-6-11-14zM8 6c5-6 15-4 15 3c5 5-1 11-8 9c-7 2-12-6-7-12z"/>'); if (q[0] === 'zm-hlava') { const K = zmKrk(h, t), [fx, fy] = { zirafa: [-4, -82], kacka: [-6, -36] }[h] || [0, 0]; q[3] += bl(`translate(${K.o.join(' ')}) scale(${K.s}) translate(${fx} ${fy})`, '<path d="M14-44c4-6 12-5 13 1c5 4 0 10-6 8c-6 2-11-4-7-9z"/>'); } });
    if (!t) v.splice(n ? v.findIndex(q => /krk|obrys/.test(q[0])) < 0 ? v.length : v.findIndex(q => /krk|obrys/.test(q[0])) : 0, 0, ['zm-telo', 0, 0, nic('M-60 2C-60-26-34-40 0-40S60-26 60 2S34 38 0 38S-60 28-60 2Z') + otaz(-6, 12)]);
    if (!n) v.unshift(['zm-noha', 0, by, nic('M-44-14V34q0 8 8 8h16q6 0 6-7V-14ZM10-14V34q0 8 8 8h16q6 0 6-7V-14Z')]);
    if (!h) v.push(['zm-hlava', ...T.krk, nic('M2-34C2-60 22-72 44-72S84-58 84-36S66-2 44-2S2-8 2-34Z') + otaz(43, -24)]);
    el.innerHTML = `<span class="zm-zi"><span class="zm-zb zm-tv-n">${v.map(kus).join('')}</span></span>`; this.tien(mix);
    el.disabled = !mix.some(Boolean); this.miesto(this.x, this.y);
  },
  /* tieň leží na zemi ako samostatný prvok pred zvieraťom: šírku má podľa nôh a tela, ide presne tou istou trasou, vo výskoku sa zmenší a zoslabne */
  tien(mix) {
    const el = zmEl('zm-tn'); if (!el) return; const r = zmTienS(mix); if (!r) { el.innerHTML = ''; return; }
    const s = r[1] - r[0], v = Math.max(11, Math.min(17, s * .1)); el.innerHTML = `<span><span><i style="left:${r[0].toFixed(0)}px;top:${(-v * .42).toFixed(1)}px;width:${s.toFixed(0)}px;height:${v.toFixed(1)}px"></i></span></span>`;
  },
  // zem pod bodom x: [výška, viditeľnosť tieňa]; nad vodou, jamou, blatom a na kope dreva tieň nie je, na kopci ide po svahu
  zem(x) {
    const h = st.hra, d = h && h.drahy && h.faza !== 'vyber' && h.faza !== 'album' && h.drahy[h.i]; if (!d) return [0, 1];
    for (let i = 0; i < d.prek.length; i++) { const q = x - this.stred(i), p = d.prek[i], a = Math.abs(q), pol = { rieka: 78, jama: 66, bahno: 98, plot: 60 }[p]; if (a > 165) continue;
      if (pol) return [0, Math.max(0, Math.min(1, (a - pol) / 34))];
      if (p === 'kopec') { const T = [[-165, 0], [-142, -8], [-122, -34], [-96, -72], [-72, -88], [-34, -92], [-8, -87], [18, -62], [40, -30], [64, -7], [92, 0], [165, 0]], k = T.findIndex(b => b[0] >= q); if (k > 0) { const [A, B] = [T[k - 1], T[k]]; return [A[1] + (B[1] - A[1]) * (q - A[0]) / (B[0] - A[0]), 1, Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI]; } } }
    return [0, 1];
  },
  tienKf(x, yy) { const y = yy - (this.kles || 0), [g, v, uh = 0] = this.zem(x), n = Math.max(0, g - y), pod = Math.max(0, y - g - 4); return { transform: `translate(${x.toFixed(1)}px, ${g.toFixed(1)}px) rotate(${uh.toFixed(0)}deg) scale(${(1 - Math.min(.55, n / 280)).toFixed(3)})`, opacity: +(v * (1 - Math.min(.85, n / 200)) * Math.max(0, 1 - pod / 22)).toFixed(3) }; },
  // výskok na mieste (nadvihnutie vnútri zvieraťa): tieň dostane tie isté kľúčové snímky, u = 0 telo, 1 celé zviera
  tienSkok(u, kf, ms, o = {}) {
    const el = zmEl('zm-tn'), e = el && el.querySelector && el.querySelector(u ? 'span' : 'span > span'); if (!e) return;
    const k = kf.map(q => { const t = String(q.transform || ''), m = (t.match(/translate[XY]?\(/g) || []).length === 1 && /^translate(X|Y)?\((-?[\d.]+)px(?:, (-?[\d.]+)px)?/.exec(t), x = m && m[1] !== 'Y' ? +m[2] : 0, y = m ? m[1] === 'Y' ? +m[2] : +(m[3] || 0) : 0, sc = /scale\(([\d.]+)/.exec(t), n = Math.max(0, -y), v = { transform: `translateX(${x}px) scale(${((1 - Math.min(.5, n / 220)) * (sc ? +sc[1] : 1)).toFixed(3)})`, opacity: +(1 - Math.min(.75, n / 130)).toFixed(3) }; if (q.offset != null) v.offset = q.offset; if (q.easing) v.easing = q.easing; return v; });
    this.anim(e, k, ms, o);
  },
  /* celá trasa zvieraťa aj tieňa naraz: body [x, y, čas 0–1], rovnaký čas aj priebeh, preto tieň nepredbieha ani nezaostáva */
  trasa(body, ms, e = 'linear') {
    const n = body.length - 1, b = body.map(([x, y, t], i) => [x, y, t ?? i / n]), kf = b.map(([x, y, t]) => ({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`, offset: t })), tk = [];
    b.forEach(([x, y, t], i) => { if (!i) { tk.push({ ...this.tienKf(x, y), offset: 0 }); return; } const [a, c, z] = b[i - 1], m = Math.max(1, Math.min(14, Math.ceil(Math.abs(x - a) / 16))); for (let j = 1; j <= m; j++) { const q = j / m; tk.push({ ...this.tienKf(a + (x - a) * q, c + (y - c) * q), offset: Math.min(1, z + (t - z) * q) }); } });
    const [x, y] = b[n]; this.miesto(x, y); this.anim(zmEl('zm-zv'), kf, ms, { e }); this.anim(zmEl('zm-tn'), tk, ms, { e }); if (n > 1 || this.zd) this.zdvih(b, ms, { e });
  },
  /* pri vysokom skoku ide kamera kúsok hore so zvieraťom, aby mu javisko neodrezalo hlavu: body [_, výška, čas, priebeh], zd = o koľko je práve zdvihnutá.
     Na zemi je zdvih vždy 0, keď zviera ostane vo výške, kamera s ním počká. */
  zdvih(b, ms, o = {}, namieste) {
    const h = st.hra, m = h && (h.faza === 'vyber' || h.faza === 'album' ? h.ukaz : h.mix); if (!m || !m[0] || !zmPohyb()) return;
    const hl = zmBodHlavy(m[0], m[1], ZM_VRCH[m[0]]), H = this.salto ? Math.max(Math.hypot(...hl), Math.hypot(...zmBodHlavy(m[0], m[1], [ZM_NOS[m[0]], 0]))) + 10 - this.cy : 16 - this.cy - hl[1], strop = (this.nad - 8) / this.u, n = b.length - 1, hl3 = t => { const q = Math.min(1, t / .2); return q * q * (3 - 2 * q); };
    const s = b.map(q => { const v = (H - q[1] - strop) / 12; return v > 30 ? v * 12 : 12 * Math.log1p(Math.exp(v)); }), z0 = this.zd, z1 = namieste ? z0 : b[n][1] < -40 && s[n] > 5 ? s[n] : 0, v = s.map((q, i) => { const a = hl3(b[i][2]), c = hl3(1 - b[i][2]); return i ? i < n ? q * a * c + z0 * (1 - a) + z1 * (1 - c) : z1 : z0; });
    if (Math.max(...v) < 5) return; this.zd = z1; this.zdvihDo = Date.now() + ms * (o.n || 1); const el = zmEl('zm-mierka'); if (el) el.style.transform = this.mier();
    this.anim(el, v.map((q, i) => ({ transform: this.mier(q), offset: b[i][2], ...(b[i][3] ? { easing: b[i][3] } : {}) })), ms, o);
  },
  mier(z = this.zd) { return `scale(${this.u.toFixed(4)}) translateY(${z.toFixed(1)}px)`; },
  $(v) { const el = zmEl('zm-zv'); return el && el.querySelectorAll ? [...el.querySelectorAll(v)] : []; },
  tvar(t) { this.$('.zm-zb').forEach(e => { e.className = `zm-zb zm-tv-${t}${e.classList.contains('blatove') ? ' blatove' : ''}${e.classList.contains('sadze') ? ' sadze' : ''}`; }); },
  miesto(x, y) { this.x = x; this.y = y; const el = zmEl('zm-zv'), t = zmEl('zm-tn'); if (el) el.style.transform = `translate(${x}px, ${y}px)`; if (t) Object.assign(t.style, this.tienKf(x, y)); },
  kamX(x) { return x - 112 - Math.max(0, (this.sir - 400) * .36); },
  kamera(x, ms = 0, e = 'linear') {
    const s = zmEl('zm-svet'), k = zmEl('zm-kopce'), z = this.k, na = this.kamX(x); this.k = na; if (!s || !k) return;
    s.style.transform = `translateX(${-na}px)`; k.style.transform = `translateX(${-na * .3}px)`;
    if (ms) { this.anim(s, [{ transform: `translateX(${-z}px)` }, { transform: `translateX(${-na}px)` }], ms, { e }); this.anim(k, [{ transform: `translateX(${-z * .3}px)` }, { transform: `translateX(${-na * .3}px)` }], ms, { e }); }
  },
  /* ---------- animácie a čas ----------
     Každý druh pohybu má vlastný prvok, lebo posledná animácia na prvku vyhráva: #zm-zv trasa po svete, .zm-zi naklonenie, otočenie a salto (cele),
     .zm-zb krok, skok a stlačenie, .zm-telo > svg dych, .zm-hlava + .zm-krk gestá hlavy, ich svg kývanie pri chôdzi, .zm-noha > svg nohy. */
  anim(el, kf, ms, o = {}) {
    if (!el || !el.animate) return;
    if (o.drz) { const p = kf[kf.length - 1]; for (const k of Object.keys(p)) if (k !== 'offset' && k !== 'easing') el.style[k] = p[k]; }
    if (zmPohyb()) el.animate(kf, { duration: ms, easing: o.e || 'ease-in-out', iterations: o.n || 1, delay: o.d || 0, fill: o.fill || 'backwards', direction: o.smer || 'normal' });
  },
  hr(v, kf, ms, o) { this.$(v).forEach(e => this.anim(e, kf, ms, o)); if (v === '.zm-zb') { this.tienSkok(0, kf, ms, o); if (Date.now() >= (this.zdvihDo || 0)) this.zdvih(kf.map((q, i) => { const y = /^translateY\((-?[\d.]+)px/.exec(q.transform); return [0, this.y + (y ? +y[1] : 0), q.offset ?? i / (kf.length - 1), q.easing]; }), ms, o, true); } },
  hlava(kf, ms, o) { this.hr('.zm-hlava, .zm-krk', kf, ms, o); },
  kyv(kf, ms, o) { this.hr('.zm-hlava > svg, .zm-krk > svg', kf, ms, o); },
  // celé zviera; s = -1 znamená, že je otočené doľava a otočenie musí ostať v každej snímke
  cele(kf, ms, o) { this.hr('.zm-zi', this.s < 0 ? kf.map(q => ({ ...q, transform: 'scaleX(-1) ' + (q.transform === 'none' ? '' : q.transform) })) : kf, ms, o); this.tienSkok(1, kf, ms, o); },
  // telo pruží a hlava sa vezie s ním, aby sa krk neodlepil: [šírka, výška, čas]
  dych(kf, ms, o) { const m = st.hra.faza === 'vyber' || st.hra.faza === 'album' ? st.hra.ukaz : st.hra.mix, [x, y] = (ZM_TELO[m[1]] || ZM_SAM).krk, k = f => kf.map(q => ({ transform: f(q), ...(q[2] != null ? { offset: q[2] } : {}) })); this.hr('.zm-telo > svg', k(([a, b]) => `scale(${a}, ${b})`), ms, o); this.hlava(k(([a, b]) => `translate(${(x * (a - 1)).toFixed(1)}px, ${(y * (b - 1)).toFixed(1)}px)`), ms, o); },
  // bod hlavy vo svete, aj keď je hlava pootočená okolo kĺbu krku
  bodHlavy(m, p, uhol = 0) { const [x, y] = zmBodHlavy(m[0], m[1], p), [kx, ky] = (ZM_TELO[m[1]] || ZM_SAM).krk, a = uhol * Math.PI / 180, dx = x - kx, dy = y - ky; return [this.x + kx + dx * Math.cos(a) - dy * Math.sin(a), this.y + this.cy + ky + dx * Math.sin(a) + dy * Math.cos(a)]; },
  dosah: m => zmBodHlavy(m[0], m[1], [ZM_NOS[m[0]], 0])[0], // o koľko je nos pred stredom zvieraťa
  toc: (deg, cy, e = '') => ({ transform: `translateY(${cy}px) rotate(${deg}deg) ${e} translateY(${-cy}px)` }), // otočenie okolo stredu tela
  // o koľko by hlava, nos, chrbát či nohy zašli pod zem, keď je zviera pootočené: salto sa o to nadvihne
  podZem(mix, deg) { const cy = this.cy, a = deg * Math.PI / 180, b = [zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]]), zmBodHlavy(mix[0], mix[1], [ZM_NOS[mix[0]], 0]), [-86, 4], [60, -44], [-52, -cy], [52, -cy]]; return Math.max(0, ...b.map(([x, y]) => cy + x * Math.sin(a) + y * Math.cos(a))); },
  // čakanie platné len pre tento beh; po prerušení sa už nikdy neozve
  cas(ms) { const b = this.beh, h = st.hra; return new Promise(r => { h.dalsia = setTimeout(() => { if (this.beh === b && st.hra === h) r(); }, zmPohyb() ? ms : Math.min(ms, 260)); }); },
  // niečo popri tom (zvuk, prach), tiež len v tomto behu
  neskor(ms, f) { const b = this.beh, h = st.hra; setTimeout(() => { if (this.beh === b && st.hra === h) f(); }, zmPohyb() ? ms : Math.min(ms, 120)); },
  stop() { this.beh++; this.salto = false; this.zdvihDo = 0; if (this.zd) { this.zd = 0; const m = zmEl('zm-mierka'); if (m) m.style.transform = this.mier(); } if (st.hra) clearTimeout(st.hra.dalsia); try { const z = zmEl('zm-jav'); if (z && z.getAnimations) z.getAnimations({ subtree: true }).forEach(a => { if (!(typeof CSSAnimation === 'function' && a instanceof CSSAnimation)) a.cancel(); }); const c = zmEl('zm-castice'); if (c) c.innerHTML = ''; } catch (e) { /* test bez stránky */ } },

  /* ---------- chôdza ----------
     Celá cesta je jedna animácia: nohy, telo, tieň aj kamera majú rovnaký čas aj priebeh. Dĺžka kroku sa počíta z dĺžky nohy (4 · h · sin uhla),
     preto noha, ktorá stojí na zemi, stojí na mieste. Začína aj končí v pokojnom postoji, takže sa nič netrhne. */
  krok(mix, dist, ms, o = {}) {
    const N = ZM_KROK[mix[2]], h = ZM_NOHY[mix[2]].h, [kn, pruz] = ZM_KNISE[mix[1]], n = Math.max(1, Math.round(dist / (4 * h * Math.sin(N.uhol * Math.PI / 180)))), u = Math.asin(Math.min(.66, dist / (4 * h * n))) * 180 / Math.PI;
    const sila = Math.min(1, u / N.uhol), zd = (N.zdvih || .16) * h * sila + 1, dole = h * (1 - Math.cos(u * Math.PI / 180)), dve = ZM_NOHY[mix[2]].n === 2, r = Math.min(dve ? 9 : 2.4, N.rot * kn) * sila, p = pruz * sila, e = o.e, leg = [[], []], zb = [], hl = [{ transform: 'none', offset: 0 }], [ha, hb] = ZM_KYV[mix[0]];
    const L = (y, uh, t) => ({ transform: `translateY(${(-y).toFixed(1)}px) rotate(${uh.toFixed(1)}deg)`, offset: t / n }), Z = (y, uh, q, t) => ({ transform: `translateY(${y.toFixed(1)}px) rotate(${uh.toFixed(1)}deg) scale(${(1 + q).toFixed(3)}, ${(1 - q).toFixed(3)})`, offset: t / n });
    for (let i = 0; i < n; i++) {
      leg[0].push(L(0, 0, i), L(0, u, i + .25), L(zd, 0, i + .5), L(0, -u, i + .75));
      leg[1].push(L(i ? zd : 0, 0, i)); if (!i) leg[1].push(L(zd * .8, -u * .55, .13)); leg[1].push(L(0, -u, i + .25), L(0, u, i + .75)); if (i === n - 1) leg[1].push(L(zd * .8, u * .45, n - .13));
      zb.push(Z(0, 0, i ? -p : 0, i), Z(dole, -r, p, i + .25), Z(0, 0, -p, i + .5), Z(dole, r, p, i + .75)); hl.push({ transform: hb, offset: (i + .36) / n }, { transform: ha, offset: (i + .86) / n });
    }
    leg.forEach(l => l.push(L(0, 0, n))); zb.push(Z(0, 0, 0, n)); hl.push({ transform: 'none', offset: 1 });
    this.$('.zm-noha > svg').forEach((x, i) => this.anim(x, leg[dve ? i % 2 : [0, 1, 1, 0][i % 4]], ms, { e })); this.hr('.zm-zb', zb, ms, { e }); this.kyv(hl, ms, { e });
    const cyk = ms / n, kr = Math.ceil(210 / (cyk / 2)); if (!o.ticho) for (let i = 0; i < 2 * n; i += kr) this.neskor((i / 2 + .25) * cyk, () => { Zvuk.play(N.z); if (N.dupe) this.cast(this.x0(), this.y, 'prach', 2, { sila: 26, pad: 4, okolo: 90, ms: 380 }); }); // drobné nožičky: znie len každý druhý či tretí krok
  },
  // kde zviera práve je počas pohybu (this.x je už cieľ)
  x0() { const el = zmEl('zm-zv'); try { return new DOMMatrix(getComputedStyle(el).transform).m41; } catch (e) { return this.x; } },
  /* skákanie žaby a klokana: dopredu letí len vo vzduchu, na zemi stojí a pruží. Oblúk je v trase, preto s ním ide aj tieň. */
  hopy(mix, x, y, o = {}) {
    const N = ZM_KROK[mix[2]], z = { x: this.x, y: this.y }, d = Math.abs(x - z.x), n = Math.max(1, Math.round(d / N.hop)), q = Math.min(1.15, d / (n * N.hop)), ms = o.ms || n * N.per * (.6 + .4 * q) / (o.rych || 1), v = N.vys * (.3 + .7 * q) * (o.nizko ? .4 : 1), kr = N.rot * (.4 + .6 * q), u = N.uhol * (.4 + .6 * q), kl = mix[2] === 'klokan';
    const zem = X => o.po ? this.zem(X)[0] : y == null ? z.y : z.y + (y - z.y) * (d ? (X - z.x) / (x - z.x) : 1), T = [], zb = [], zadne = [], predne = [], hl = [], A = .2, B = .82;
    for (let i = 0; i < n; i++) {
      const a = z.x + (x - z.x) * i / n, b = z.x + (x - z.x) * (i + 1) / n, t = f => (i + f) / n, k = (l, tr, f) => l.push({ transform: tr, offset: t(f) });
      T.push([a, zem(a), t(0)]); for (let j = 0; j <= 7; j++) { const w = j / 7; T.push([a + (b - a) * w, zem(a) + (zem(b) - zem(a)) * w - v * 4 * w * (1 - w), t(A + (B - A) * w)]); }
      k(zb, i ? 'rotate(0deg) scale(1.07, .9)' : 'rotate(0deg) scale(1, 1)', 0); k(zb, 'rotate(0deg) scale(1.1, .84)', .13); k(zb, `rotate(${-kr}deg) scale(.95, 1.09)`, .3); k(zb, `rotate(${kr * .2}deg) scale(1, 1)`, .55); k(zb, `rotate(${kr * .6}deg) scale(.98, 1.04)`, .8); k(zb, 'rotate(0deg) scale(1.12, .82)', .9);
      for (const [l, m] of [[zadne, 1], [predne, kl ? 1 : .6]]) { k(l, 'rotate(0deg)', 0); k(l, 'rotate(0deg)', .16); k(l, `rotate(${u * m}deg)`, .32); k(l, `rotate(${u * m * .4}deg)`, .5); k(l, `rotate(${-u * .45}deg)`, .74); k(l, 'rotate(0deg)', .84); }
      k(hl, 'translateY(0px) rotate(0deg)', 0); k(hl, 'translateY(4px) rotate(5deg)', .16); k(hl, 'translateY(0px) rotate(-7deg)', .42); k(hl, 'translateY(-3px) rotate(4deg)', .8); k(hl, 'translateY(6px) rotate(8deg)', .94);
      if (!o.ticho) this.neskor(t(.16) * ms, () => Zvuk.play(N.z));
    }
    T.push([x, zem(x), 1]); zb.push({ transform: 'rotate(0deg) scale(1, 1)', offset: 1 }); [zadne, predne].forEach(l => l.push({ transform: 'rotate(0deg)', offset: 1 })); hl.push({ transform: 'translateY(0px) rotate(0deg)', offset: 1 });
    this.hr('.zm-nz > svg, .zm-noha.zm-np:first-child > svg', zadne, ms, { e: 'linear' }); this.hr(kl ? '.zm-np > svg' : '.zm-np:not(:first-child) > svg', predne, ms, { e: 'linear' }); this.hr('.zm-zb', zb, ms, { e: 'linear' }); this.kyv(hl, ms, { e: 'linear' }); this.trasa(T, ms); return ms;
  },
  // prejde na miesto x: o.y výška na konci, o.po ide po svahu, o.ms čas, o.rych rýchlejšie, o.stoj kamera stojí, o.kam kam ide kamera, o.nizko nízke skoky pod stropom
  async chod(x, o = {}) {
    const mix = st.hra.mix, N = ZM_KROK[mix[2]], z = { x: this.x, y: this.y }, d = Math.abs(x - z.x), y = o.y ?? z.y; if (d < 4 && y === z.y) { this.miesto(x, y); return; }
    let ms, e = 'linear';
    if (N.hop) ms = this.hopy(mix, x, y, o);
    else { ms = o.ms || Math.max(230, d / (N.rych * (o.rych || 1)) * 1080); e = o.e || 'cubic-bezier(.32, .2, .68, .84)'; this.krok(mix, d, ms, { ...o, e }); const m = o.po ? 16 : 1; this.trasa(Array.from({ length: m + 1 }, (_, i) => { const X = z.x + (x - z.x) * i / m; return [X, o.po ? this.zem(X)[0] : z.y + (y - z.y) * i / m]; }), ms, e); }
    if (o.po) this.cele(Array.from({ length: 13 }, (_, i) => ({ transform: `rotate(${i % 12 ? ((this.zem(z.x + (x - z.x) * i / 12)[2] || 0) * .5).toFixed(1) : 0}deg)` })), ms, { e });
    if (!o.stoj) this.kamera(o.kam ?? this.kamBeh(x, z.x), ms, e); await this.cas(ms);
  },
  // doľava je pred zvieraťom málo miesta, preto kamera uhne kúsok dopredu
  kamBeh: (x, z) => Math.max(-190, x < z - 20 ? x - 58 : x),
  // let oblúkom
  async obluk(x, y, vys, ms, o = {}) {
    const z = { x: this.x, y: this.y }, kf = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [z.x + (x - z.x) * t, z.y + (y - z.y) * t - vys * 4 * t * (1 - t)]; });
    this.trasa(kf, ms); if (!o.stoj) this.kamera(this.kamBeh(x, z.x), ms, x < z.x - 20 ? 'cubic-bezier(.2, .55, .5, 1)' : 'linear'); await this.cas(ms);
  },
  prikrc(ms = 140) { this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'scale(1.1, .82)' }], ms, { e: 'ease-out' }); this.kyv([{ transform: 'none' }, { transform: 'translateY(5px) rotate(6deg)' }], ms, { e: 'ease-out' }); },
  // hlava sa z prikrčenia plynulo zdvihne
  vztyk(ms) { this.kyv([{ transform: 'translateY(5px) rotate(6deg)' }, { transform: 'translateY(-2px) rotate(-6deg)', offset: .3 }, { transform: 'none' }], ms); },
  dopad(s = 1) { this.hr('.zm-zb', [{ transform: 'scale(1, 1)' }, { transform: `scale(${1 + .13 * s}, ${1 - .2 * s})`, offset: .17 }, { transform: `scale(${1 - .03 * s}, ${1 + .05 * s})`, offset: .55 }, { transform: 'none' }], 300, { e: 'ease-out' }); this.kyv([{ transform: 'none' }, { transform: `translateY(${7 * s}px) rotate(${7 * s}deg)`, offset: .35 }, { transform: 'none' }], 340, { e: 'ease-out' }); },
  // poriadny skok: prikrčí sa, odrazí, letí a zapruží
  async skok(x, y, vys, ms, o = {}) {
    this.prikrc(); await this.cas(135); if (!o.ticho) Zvuk.play('zm-skok'); this.nohyVon(ms); this.vztyk(ms); const cy = this.cy, r = o.naklon ?? 9;
    this.hr('.zm-zb', [{ transform: 'scale(1.1, .82)' }, { transform: 'scale(.93, 1.11)', offset: .16 }, { transform: 'scale(1, 1)', offset: .5 }, { transform: 'scale(.97, 1.05)', offset: .92 }, { transform: 'scale(1, 1)' }], ms, { e: 'linear' });
    this.cele([this.toc(0, cy), { ...this.toc(-r, cy), offset: .25 }, { ...this.toc(r * .8, cy), offset: .8 }, this.toc(0, cy)], ms); await this.obluk(x, y, vys, ms, o);
    if (o.mokro) return; this.dopad(o.sila); if (o.prach !== 0) this.cast(this.x, this.y, 'prach', 6, { sila: 48, pad: 6, okolo: 74, ms: 480 }); await this.cas(150);
  },
  nohyVon(ms) { this.hr('.zm-nz > svg', [{ transform: 'rotate(0)' }, { transform: 'rotate(44deg)', offset: .3 }, { transform: 'rotate(-14deg)', offset: .85 }, { transform: 'rotate(0)' }], ms); this.hr('.zm-np > svg', [{ transform: 'rotate(0)' }, { transform: 'rotate(-34deg)', offset: .3 }, { transform: 'rotate(-18deg)', offset: .85 }, { transform: 'rotate(0)' }], ms); },
  // nohy šermujú vo vzduchu, na klzkom mieste alebo vo vode
  mavaj(ms, per = 220, uhol = 28) { const n = Math.max(1, Math.round(ms / per)); this.$('.zm-noha > svg').forEach(x => { const c = x.parentNode.classList, s = (c.contains('zm-nz') ? 1 : -1) * (c.contains('zm-nd') ? -1 : 1) * uhol; this.anim(x, [{ transform: 'rotate(0deg)' }, { transform: `rotate(${s}deg)`, offset: .25 }, { transform: `rotate(${-s}deg)`, offset: .75 }, { transform: 'rotate(0deg)' }], ms / n, { n, e: 'linear' }); }); },
  // na mieste ukáže, ako chodí
  naMieste(mix) {
    const N = ZM_KROK[mix[2]], h = ZM_NOHY[mix[2]].h, [, p] = ZM_KNISE[mix[1]], n = 2, ms = Math.max(360, N.per * .85), pat = N.hop ? 0 : (N.zdvih || .16) * h * 1.7;
    if (N.hop) { const v = N.vys * .8, f = [{ transform: 'translateY(0px) scale(1, 1)' }, { transform: 'translateY(0px) scale(1.1, .84)', offset: .16, easing: 'ease-out' }, { transform: `translateY(${-v}px) scale(.97, 1.05)`, offset: .52, easing: 'ease-in' }, { transform: 'translateY(0px) scale(1, 1)', offset: .82 }, { transform: 'translateY(0px) scale(1.1, .86)', offset: .9 }, { transform: 'translateY(0px) scale(1, 1)' }]; this.hr('.zm-zb', f, ms, { n, e: 'linear' }); this.hr('.zm-noha > svg', [{ transform: 'rotate(0)', offset: .18 }, { transform: `rotate(${N.uhol * .8}deg)`, offset: .36 }, { transform: `rotate(${-N.uhol * .3}deg)`, offset: .7 }, { transform: 'rotate(0)', offset: .84 }].flatMap((q, i, a) => i === 0 ? [{ transform: 'rotate(0)' }, q] : i === 3 ? [q, { transform: 'rotate(0)' }] : [q]), ms, { n, e: 'linear' }); }
    else { const dve = ZM_NOHY[mix[2]].n === 2, hor = `translateY(${-pat}px) rotate(-12deg)`, A = [{ transform: 'none' }, { transform: hor, offset: .25 }, { transform: 'none', offset: .5 }, { transform: 'none' }], B = [{ transform: 'none' }, { transform: 'none', offset: .5 }, { transform: hor, offset: .75 }, { transform: 'none' }], r = Math.min(dve ? 8 : 2, N.rot); this.$('.zm-noha > svg').forEach((x, i) => this.anim(x, (dve ? i % 2 : [0, 1, 1, 0][i % 4]) ? B : A, ms, { n, e: 'linear' })); this.hr('.zm-zb', [{ transform: 'rotate(0deg) scale(1, 1)' }, { transform: `rotate(${r}deg) scale(${1 - p}, ${1 + p})`, offset: .25 }, { transform: `rotate(0deg) scale(${1 + p}, ${1 - p})`, offset: .5 }, { transform: `rotate(${-r}deg) scale(${1 - p}, ${1 + p})`, offset: .75 }, { transform: 'rotate(0deg) scale(1, 1)' }], ms, { n }); }
    for (let i = 0; i < n; i++) this.neskor(ms * (i + (N.hop ? .16 : .5)), () => Zvuk.play(N.z)); return ms * n;
  },
  vec(i, m) { return zmEl(`zmv-${i}-${m}`); },
  ukaz(el, je) { if (el) el.style.opacity = je ? '1' : '0'; },
  // malé čiastočky: [x, y] kde vzniknú, druh, počet, rozptyl
  cast(x, y, druh, n = 8, o = {}) {
    const c = zmEl('zm-castice'); if (!c || !zmPohyb() || !c.appendChild) return;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'), a = o.uhol != null ? o.uhol + (Math.random() - .5) * (o.sirka || 1) : -Math.PI * (.12 + .76 * (n > 1 ? i / (n - 1) : .5)), s = (o.sila || 60) * (.6 + Math.random() * .7), ms = (o.ms || 620) * (.8 + Math.random() * .5), pad = o.pad ?? 50;
      e.className = 'zm-k zm-k-' + druh; e.style.left = x + (Math.random() - .5) * (o.okolo || 20) + 'px'; e.style.top = y - Math.random() * Math.min(34, (o.okolo || 20) * .4) + 'px'; c.appendChild(e);
      const dx = Math.cos(a) * s, dy = Math.sin(a) * s, z = .7 + Math.random() * .7;
      this.anim(e, [{ transform: `translate(0, 0) scale(${z * .5})`, opacity: 1 }, { transform: `translate(${dx * .7}px, ${dy}px) scale(${z}) rotate(${Math.random() * 120 - 60}deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px, ${dy + pad}px) scale(${z * .7}) rotate(${Math.random() * 240 - 120}deg)`, opacity: 0 }], ms, { e: 'ease-out', d: o.d ? i * o.d : 0, drz: true, fill: 'none' }); // kým nepríde na rad, nevidno ju
      setTimeout(() => e.remove(), ms + (o.d || 0) * n + 60);
    }
  },
  tras(sila = 5) { this.anim(zmEl('zm-mierka'), [0, -1, 1, -.6, .4, 0].map(q => ({ transform: this.mier(this.zd + q * sila) })), 340, { e: 'linear' }); },

  /* ---------- skladanie: časť vyletí z police, doskočí na miesto, zviera zapruží a hneď ukáže, čo vie ---------- */
  // odkiaľ časť letí: od svojho tlačidla (javisko ju oreže, takže sa vynorí na jeho okraji)
  odkial(cast, a) {
    try { const b = document.querySelector(`#zm-dole [data-zm="cast"][data-c="${cast}"][data-a="${a}"]`).getBoundingClientRect(), j = zmEl('zm-jav').getBoundingClientRect(), u = this.u || 1, zem = zmEl('zm-mierka').offsetTop;
      return [(Math.min(b.left + b.width / 2 - j.left, j.width + 70 * u) / u) - (this.x - this.k), (Math.min(b.top + b.height / 2 - j.top, j.height + 60 * u) - zem) / u + 60]; } catch (e) { return [60, 150]; }
  },
  async prilet(cast, a, cele, nove) {
    const h = st.hra; this.meno(cele ? zmMeno(h.mix) : ''); vibruj(20);
    if (nove) {
      const v = ['.zm-hlava, .zm-krk', '.zm-telo', '.zm-noha'][cast], [dx, dy] = this.odkial(cast, a), hore = [-120, -96, -34][cast];
      this.hr(v, [{ transform: `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(.9)`, easing: 'cubic-bezier(.2, .6, .5, 1)' }, { transform: `translate(${(dx * .22).toFixed(0)}px, ${hore}px) scale(1.04)`, offset: .6, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { transform: 'translate(0px, 0px) scale(1)' }], 330, { e: 'linear' });
      if (cast === 2) this.hr('.zm-telo, .zm-hlava, .zm-krk', [{ transform: 'none' }, { transform: 'translateY(-24px)', offset: .6 }, { transform: 'none' }], 330); // telo nadskočí, aby sa pod neho nohy zmestili
      await this.cas(310); Zvuk.play('zm-cvak'); this.dopad([.55, 1, .6][cast]); await this.cas(230);
    } else Zvuk.play('zm-cvak');
    if (cele && (nove && !h.zije)) { h.zije = true; Zvuk.play('zm-ozije'); this.tvar('r'); this.hr('.zm-zb', [{ transform: 'translateY(0px) scale(1, 1)' }, { transform: 'translateY(0px) scale(1.09, .86)', offset: .22, easing: 'ease-out' }, { transform: 'translateY(-26px) scale(.95, 1.08)', offset: .52, easing: 'ease-in' }, { transform: 'translateY(0px) scale(1.07, .9)', offset: .8 }, { transform: 'translateY(0px) scale(1, 1)' }], 520, { e: 'linear' }); await this.cas(560); } // raz za kolo; kúsok počká, aby cez oživenie neznel hneď kotúľ či krok
    await this.predved(cast, a); this.tvar('n');
  },
  // čo časť vie (pri skladaní, po ťuknutí na zviera aj na dráhe)
  async predved(cast, a) {
    const cy = this.cy, m = st.hra.mix, uv = st.hra.faza === 'vyber' || st.hra.faza === 'album'; this.tvar('r');
    if (cast === 0) {
      const zv = uv ? st.hra.ukaz : m, [X, Y] = this.bodHlavy(zv, ZM_HLAVA[a].pysk, a === 'slon' ? -32 : 0);
      if (a === 'slon') { this.hlava([{ transform: 'none' }, { transform: 'rotate(-34deg)', offset: .3 }, { transform: 'rotate(-30deg)', offset: .75 }, { transform: 'none' }], 1000); await this.cas(300); Zvuk.play('zm-strek'); this.cast(X, Y, 'voda', 12, { uhol: -.9, sirka: .8, sila: 80, pad: 120, d: 30, ms: 700 }); await this.cas(700); }
      else if (a === 'zaba') { await this.jazyk(X, Y, 90, -14); }
      else if (a === 'kacka') { this.hlava([{ transform: 'none' }, { transform: 'rotate(20deg) translate(3px, 2px)', offset: .25 }, { transform: 'none', offset: .5 }, { transform: 'rotate(20deg) translate(3px, 2px)', offset: .75 }, { transform: 'none' }], 620); await this.cas(640); }
      else if (a === 'jezko') { this.hlava([0, 7, -5, 7, -5, 0].map((r, i) => ({ transform: `rotate(${r}deg) translateX(${i % 2 * 5}px)` })), 760); await this.cas(780); }
      else if (a === 'zirafa') { this.hlava([{ transform: 'none' }, { transform: 'scale(.94, 1.34)', offset: .35 }, { transform: 'scale(.95, 1.3) rotate(4deg)', offset: .7 }, { transform: 'none' }], 1000); await this.cas(1020); }
      else if (a === 'koryt') { this.hlava([{ transform: 'none' }, { transform: 'translate(-16px, 8px) scale(.8)', offset: .3 }, { transform: 'translate(-16px, 8px) scale(.8)', offset: .5 }, { transform: 'translate(6px, -3px)', offset: .8 }, { transform: 'none' }], 900); await this.cas(920); }
      else if (a === 'klokan') { this.hlava([{ transform: 'none' }, { transform: 'rotate(16deg) translateY(4px)', offset: .25 }, { transform: 'rotate(-10deg)', offset: .55 }, { transform: 'rotate(12deg)', offset: .8 }, { transform: 'none' }], 760); await this.cas(780); }
      else { this.tvar('z'); this.hlava([{ transform: 'none' }, { transform: 'rotate(-13deg)', offset: .3 }, { transform: 'rotate(-13deg)', offset: .7 }, { transform: 'none' }], 800); await this.cas(820); }
    } else if (cast === 1) {
      if (a === 'slon') { this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-34px)', offset: .35 }, { transform: 'scale(1.12, .84)', offset: .62 }, { transform: 'none' }], 640, { e: 'ease-in' }); await this.cas(400); Zvuk.play('zm-krok'); this.tras(7); this.cast(this.x, this.y, 'prach', 8, { sila: 70, pad: 6, okolo: 120 }); await this.cas(300); }
      else if (a === 'zaba') { this.dych([1, 1.16, .9, 1.1, .96, 1].map(s => [s, 2 - s]), 720); await this.cas(740); }
      else if (a === 'kacka') { this.cast(this.x - 20, this.y + cy, 'pierko', 5, { sila: 60, pad: 40, ms: 1000 }); this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-38px) rotate(-6deg)', offset: .4 }, { transform: 'translateY(-26px) rotate(5deg)', offset: .65 }, { transform: 'none' }], 820); await this.cas(840); }
      else if (a === 'jezko') { Zvuk.play('zm-kotul'); this.zvin(true, 160); this.sadni(790, .2); this.hr('.zm-zb', [this.toc(0, cy), this.toc(360, cy)], 620, { e: 'ease-in-out' }); await this.cas(620); this.zvin(false, 160); await this.cas(170); }
      else if (a === 'zirafa') { this.hr('.zm-zb', [0, -7, 7, -5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 900); await this.cas(920); }
      else if (a === 'koryt') { this.zvin(true, 200); this.sadni(780, .26); this.tvar('n'); await this.cas(560); this.tvar('r'); this.zvin(false, 200); await this.cas(260); }
      else if (a === 'klokan') { this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-26px)', offset: .22 }, { transform: 'scale(1.05, .95)', offset: .45 }, { transform: 'translateY(-26px)', offset: .68 }, { transform: 'none' }], 760); await this.cas(780); }
      else { this.dych([[1, 1], [1.2, .86, .4], [1.2, .86, .6], [1, 1]], 900); await this.cas(920); }
    } else { const mm = [m[0] || 'macka', m[1] || 'macka', a]; if (uv) mm.splice(0, 3, ...st.hra.ukaz); await this.cas(this.naMieste(mm)); }
  },
  // hlava (h) a nohy (n) sa schovajú do tela alebo vystrčia
  zvin(ano, ms, co = 'hn') { const kf = (s, x, y) => { const v = `translate(${x}px, ${y}px) scale(${s})`, k = [{ transform: 'none', opacity: 1 }, { transform: v, opacity: 1, offset: .8 }, { transform: v, opacity: 0 }]; return ano ? k : [{ transform: v, opacity: 0 }, { transform: v, opacity: 1, offset: .15 }, { transform: 'none', opacity: 1 }]; };
    if (co.includes('h')) this.hlava(kf(.25, -18, 8), ms, { drz: true }); if (co.includes('n')) this.hr('.zm-noha', kf(.25, 0, -10), ms, { drz: true }); },
  // o koľko klesne telo, keď nohy zmiznú
  noh() { const m = st.hra.faza === 'vyber' || st.hra.faza === 'album' ? st.hra.ukaz : st.hra.mix; return (ZM_NOHY[m[2]] ? ZM_NOHY[m[2]].h : 42) - 14; },
  sadni(dl, kraj) { const k = `translateY(${this.noh()}px)`; this.cele([{ transform: 'none' }, { transform: k, offset: kraj }, { transform: k, offset: 1 - kraj }, { transform: 'none' }], dl); },
  async jazyk(X, Y, dl, uhol) {
    const c = zmEl('zm-castice'); if (c && c.appendChild) { const e = document.createElement('i'); e.className = 'zm-jazyk'; e.style.left = X - 34 + 'px'; e.style.top = Y + 'px'; e.style.width = dl + 34 + 'px'; c.appendChild(e);
      this.anim(e, [{ transform: `rotate(${uhol}deg) scaleX(.05)` }, { transform: `rotate(${uhol}deg) scaleX(1)`, offset: .45 }, { transform: `rotate(${uhol}deg) scaleX(.05)` }], 230); setTimeout(() => e.remove(), zmPohyb() ? 220 : 120); }
    Zvuk.play('pop'); await this.cas(235);
  },
  async ozi(cele) { const m = st.hra.ukaz; Zvuk.play('zm-ozije'); this.hr('.zm-zb', [{ transform: 'scale(.7)' }, { transform: 'scale(1.08)', offset: .6 }, { transform: 'none' }], 320); await this.cas(330); if (cele) for (const c of [2, 1, 0]) await this.predved(c, m[c]); this.tvar('n'); },
  // ťuknutie na zviera: v úvode sa premení na iné, pri skladaní niečo predvedie
  postekli(h) {
    if (h.faza === 'bezi') return; this.stop();
    if (h.faza === 'vyber') { const n = a => { let x; do x = ZM_ZV[nahodne(8)]; while (x === a); return x; }; h.ukaz = h.ukaz.map(n); this.zviera(h.ukaz); Zvuk.play('zm-cvak'); this.meno(zmMeno(h.ukaz)); const c = nahodne(3); this.ozi(false).then(() => this.predved(c, h.ukaz[c])).then(() => this.tvar('n')); return; }
    const m = h.faza === 'album' ? h.ukaz : h.mix, moz = [0, 1, 2].filter(c => m[c]); if (!moz.length) return; this.zviera(m); if (h.faza === 'sklad') this.chybaS(h); const c = moz[nahodne(moz.length)]; this.predved(c, m[c]).then(() => this.tvar(h.faza === 'hotovo' ? 'r' : 'n'));
  },
  // mapa: kamera ukáže prekážku a vráti sa
  async nakukni(i) { this.stop(); this.zviera(st.hra.mix); this.chybaS(st.hra); this.kamera(Math.max(0, this.stred(i) - 130), 520, 'ease-in-out'); Zvuk.play('whoosh'); await this.cas(1500); this.kamera(0, 520, 'ease-in-out'); },
  async obhliadka() { if (!zmPohyb()) return; const h = st.hra, k = this.stred(h.drahy[h.i].prek.length - 1) - 60; this.stop(); this.kamera(k); await this.cas(320); this.kamera(0, 380 + k * .75, 'ease-in-out'); },

  /* ---------- beh po dráhe ---------- */
  async prehraj(h) {
    const d = h.drahy[h.i]; this.x = this.y = 0; this.zviera(h.mix); this.kamera(0); this.tvar('r'); this.meno(zmMeno(h.mix)); // nové zviera: predvádzanie mohlo ostať uprostred (zvinutý ježko)
    if (!zmEl('zm-svet')) return; // test bez stránky: výsledok zavolá poBehu
    this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'scale(1.07, .88)', offset: .5 }, { transform: 'none' }], 200); await this.cas(190); // nadýchne sa a ide
    for (let i = 0; i < d.prek.length; i++) {
      const p = d.prek[i], c = this.stred(i), ok = zmZvladne(p, h.mix), a = h.mix[ZM_VIE[p][0]];
      await this[p](ok, c, i, a, h.mix);
      if (!ok) { await this.poPade(h); return; }
      this.tvar('r'); Zvuk.play('zm-prekazka'); this.cast(this.x, this.y + this.cy - 60, 'hviezda', 5, { sila: 46, pad: -10 });
      const m = document.querySelector(`.zm-mapa [data-i="${i}"]`); if (m) m.classList.add('hot');
    }
    await this.chod(this.ciel(h), { rych: 1.3, kam: this.kamCiel(h) }); Zvuk.play('zm-ciel'); this.cast(this.x, this.y + this.cy - 40, 'hviezda', 10, { sila: 100, pad: 30, ms: 900 });
    const S = 'scale(1.1, .84)', v = (y, r, o, easing) => ({ transform: `translateY(${-y}px) rotate(${r}deg) scale(.97, 1.05)`, offset: o, easing }), s = (o, easing) => ({ transform: `translateY(0px) rotate(0deg) ${S}`, offset: o, easing }), O = 'ease-out', I = 'ease-in'; // dva výskoky od radosti
    this.hr('.zm-zb', [{ transform: 'none' }, s(.12, O), v(54, -7, .3, I), s(.5, O), v(40, 7, .68, I), s(.86, O), { transform: 'none' }], 940, { e: 'linear' }); this.kyv([0, 0, -9, 8, -7, 7, 0].map(r => ({ transform: `rotate(${r}deg)` })), 940); this.neskor(110, () => this.nohyVon(360)); this.neskor(470, () => this.nohyVon(340));
    if (h.vysl.nove) setTimeout(() => { if (st.hra === h && h.faza === 'hotovo') Zvuk.play('zm-album'); }, 1250); // spolu s nálepkou „Nové v albume“, keď cieľová melódia doznieva
    await this.cas(950); this.poBehu(h);
  },
  // po páde sa len otrasie a hneď sa dá hrať ďalej
  async poPade(h) { this.tvar('x'); this.hlava([0, -10, 10, -8, 6, 0].map(r => ({ transform: `rotate(${r}deg)` })), 480); this.cast(this.x + 30 * this.s, this.y + this.cy - 70, 'omam', 3, { sila: 30, pad: -8, ms: 700 }); await this.cas(520); this.tvar('n'); await this.cas(110); this.poBehu(h); },
  // žuchnutie do blata: vyletí z toho postoja, v akom práve je, a každé telo dopadne po svojom
  async zuch(x, mix, vys = 90, otoc = -1) {
    const t = mix[1], cy = this.cy, zi = this.$('.zm-zi')[0], pre = this.s < 0 ? 'scaleX(-1) ' : '', teraz = zi && zi.style.transform || 'none'; this.tvar('s'); if (this.s < 0) otoc = 1; // otočený doľava letí hlavou napred
    this.salto = true; const let_ = (uhly, ms, e = 'linear') => { const kf = uhly.map(([r, o, c = cy, hore = 0]) => ({ transform: `${pre}translateY(${(-hore).toFixed(1)}px) ${this.toc(r, c).transform}`, offset: o })); this.hr('.zm-zi', teraz === 'none' ? kf : [{ transform: teraz, offset: 0 }, ...kf.slice(1)], ms, { e }); if (zi) zi.style.transform = pre.trim(); };
    this.hr('.zm-zb', [{ transform: 'scale(1.12, .8)' }, { transform: 'scale(.94, 1.09)', offset: .2 }, { transform: 'none', offset: .6 }, { transform: 'none' }], 640, { e: 'linear' });
    if (t === 'kacka') { this.cast(this.x, this.y + cy, 'pierko', 8, { sila: 80, pad: 60, ms: 1200 }); this.mavaj(900, 180, 24); let_([[0, 0], [-24, .25], [20, .5], [-14, .75], [0, 1]], 900); await this.obluk(x, 0, vys + 40, 900); }
    else if (t === 'koryt') { this.zvin(true, 260, 'h'); this.mavaj(600, 150); let_([[0, 0], [90, .5, (cy * 1.5 - 23) / 2], [180, 1, (cy - 46) / 2]], 620); if (zi) zi.style.transform = pre + this.toc(180, (cy - 46) / 2).transform; await this.obluk(x, 0, vys, 620); }
    else { const o = t === 'jezko' ? 720 : 360; this.mavaj(620, 160); const v = vys + (t === 'macka' ? 20 : 0), y0 = this.y; // nadvihnutie je v otáčaní, dráha letu ostáva obyčajný oblúk
      let_(Array.from({ length: 19 }, (_, i) => { const w = i / 18, q = t === 'macka' ? 1 - (1 - w) ** 1.7 : w, lift = v * 4 * w * (1 - w) - y0 * (1 - w); return [o * q * otoc, w, cy, i % 18 ? Math.max(0, this.podZem(mix, o * q * otoc) - Math.max(0, lift)) * (y0 > 20 ? Math.max(0, Math.min(1, lift / 60)) : 1) : 0]; }), 640); await this.obluk(x, 0, v, 640); }
    this.salto = false; Zvuk.play('zm-blato'); vibruj([40, 30, 40]); this.flak(x); this.$('.zm-zb').forEach(e => e.classList.add('blatove'));
    this.cast(x, -4, 'blato', 14, { sila: 105, pad: 60, okolo: 90, ms: 700 });
    if (t === 'slon') { this.tras(12); this.hr('.zm-zb', [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.25, .62)', offset: .1 }, { transform: 'scale(.94, 1.08)', offset: .5 }, { transform: 'none' }], 520, { e: 'ease-out' }); await this.cas(500); }
    else if (t === 'zaba') { this.hr('.zm-zb', [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.5, .3)', offset: .07 }, { transform: 'scale(1.46, .34)', offset: .45 }, { transform: 'scale(.86, 1.2)', offset: .72 }, { transform: 'none' }], 760); await this.cas(400); Zvuk.play('pop'); await this.cas(350); }
    else if (t === 'jezko') { // kotúľa sa v blate ako guľa, vystrčí nohy a prevalí sa späť
      const kl = this.kles = this.noh(), k = `${pre}translateY(0px) `; this.neskor(120, () => Zvuk.play('zm-kotul')); this.zvin(true, 100); this.trasa([[x, 0], [x, kl]], 100); this.hr('.zm-zi', this.gula(0, -540), 620, { e: 'ease-out', drz: true }); await this.cas(100); await this.obluk(x - 40 * this.s, kl, 12, 520, { stoj: true });
      this.zvin(false, 160, 'n'); this.mavaj(420, 170, 22); await this.cas(420); this.hr('.zm-zi', this.gula(-540, -720), 260, { drz: true }); this.trasa([[this.x, kl], [this.x, 0]], 260, 'ease-in-out'); await this.cas(260); this.kles = 0; this.miesto(this.x, 0); if (zi) zi.style.transform = k.includes('X') ? pre.trim() : ''; this.zvin(false, 160, 'h'); await this.cas(170); }
    else if (t === 'zirafa') { this.dopad(1.2); this.cele([0, 8, -7, 5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 700); this.hlava([0, -16, 14, -8, 0].map(r => ({ transform: `rotate(${r}deg)` })), 700); await this.cas(700); }
    else if (t === 'koryt') { const o = (cy - 46) / 2; this.hr('.zm-zb', [0, 22, -17, 10, 0].map(r => this.toc(r, cy)), 720); this.mavaj(720, 180, 24); await this.cas(720); this.cele([this.toc(180, o), this.toc(360, cy)], 300, { drz: true }); await this.cas(300); if (zi) zi.style.transform = pre.trim(); this.dopad(.7); this.zvin(false, 170, 'h'); await this.cas(190); }
    else if (t === 'klokan') { for (const v of [40, 18]) { this.hr('.zm-zb', [{ transform: 'translateY(0px) scale(1.12, .84)', easing: 'ease-out' }, { transform: `translateY(${-v}px) scale(1, 1)`, offset: .5, easing: 'ease-in' }, { transform: 'translateY(0px) scale(1.08, .9)' }], 290, { e: 'linear' }); await this.cas(290); this.cast(x, -4, 'blato', 5, { sila: 50, okolo: 70, ms: 420 }); } this.dopad(.5); await this.cas(150); }
    else if (t === 'macka') { this.dopad(.8); this.tvar('r'); await this.cas(300); this.tvar('s'); this.cele([{ transform: 'none' }, { transform: 'translate(20px, 8px) rotate(-26deg)', offset: .4 }, { transform: 'translate(20px, 8px) rotate(-26deg)', offset: .65 }, { transform: 'none' }], 560); this.mavaj(460, 180, 20); Zvuk.play('zm-blato'); this.cast(x, -4, 'blato', 8, { sila: 70, okolo: 80 }); await this.cas(560); } // dopadne na nohy a potom sa aj tak pošmykne
    else { this.hr('.zm-zb', [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.24, .66)', offset: .1 }, { transform: 'scale(.95, 1.07)', offset: .5 }, { transform: 'none' }], 480, { e: 'ease-out' }); await this.cas(470); }
  },
  // zvinuté telo je širšie ako vyššie: pri kotúľaní sa nadvihuje tak, aby nezarezalo do zeme
  gula(od, po, m = 24) { const cy = this.cy, a = st.hra.mix[1] === 'koryt' ? 74 : 56, b = 42, pre = this.s < 0 ? 'scaleX(-1) ' : ''; return Array.from({ length: m + 1 }, (_, i) => { const r = od + (po - od) * i / m, q = r * Math.PI / 180, z = Math.hypot(a * Math.sin(q), b * Math.cos(q)) - b; return { transform: `${pre}translateY(${(cy - z).toFixed(1)}px) rotate(${r.toFixed(1)}deg) translateY(${-cy}px)` }; }); },
  flak(x) { const c = zmEl('zm-castice'); if (!c || !c.insertAdjacentHTML) return; const z = zmEl('zm-zv'); const s = document.createElement('div'); s.className = 'zm-kaluz'; s.style.left = x + 'px'; s.innerHTML = `<svg class="zm-s" aria-hidden="true">${zmKaluzS()}</svg>`; const tn = zmEl('zm-tn') || z; if (tn && tn.parentNode && tn.parentNode.insertBefore) tn.parentNode.insertBefore(s, tn); this.anim(s, [{ transform: 'scale(.2)' }, { transform: 'scale(1.12)', offset: .6 }, { transform: 'none' }], 260, { e: 'ease-out' }); },
  // otočí sa poskokom: strana sa zmení naraz vo vzduchu, zviera sa nikdy nesploští na čiarku
  otoc(vlavo) { const a = this.s < 0 ? -1 : 1, b = vlavo ? -1 : 1; this.s = b; const y = n => `translateY(${n}px) scaleX(`; this.hr('.zm-zi', [{ transform: `${y(0)}${a})` }, { transform: `${y(-15)}${a})`, offset: .25 }, { transform: `${y(-20)}${a * .5})`, offset: .5 }, { transform: `${y(-20)}${b * .5})`, offset: .5 }, { transform: `${y(-15)}${b})`, offset: .75 }, { transform: `${y(0)}${b})` }], 200, { drz: true, e: 'linear' }); this.$('.zm-zi').forEach(e => { e.style.transform = b < 0 ? 'scaleX(-1)' : ''; }); },
  // zľakne sa, otočí a uteká doľava, na konci sa potkne do blata
  async utek(x, mix, vys = 60) { this.otoc(true); await this.cas(190); this.cast(this.x + 40, 0, 'prach', 6, { sila: 60, pad: 0, ms: 460 }); if (this.x - x > 80) await this.chod(x + 58, { rych: 2, e: 'cubic-bezier(.4, .1, .8, .9)' }); await this.zuch(Math.min(x, this.x - 50), mix, vys); },
  // nos hore, zadok dolu: aj široké zviera sa tak zmestí do vody či jamy a nezareže do brehu
  async potop(y, ms, z = 1) { const cy = this.cy, t = [this.toc(0, cy), { ...this.toc(-66, cy, `scale(${(1 + z) / 2})`), offset: .45 }, this.toc(-74, cy, `scale(${z})`)]; this.cele(t, ms, { e: 'ease-in', drz: true }); const Y = this.y, X = this.x; this.trasa([[X, Y], [X, Y + (y - Y) * .16, .45], [X, y]], ms, 'ease-in'); await this.cas(ms); },

  /* ---------- prekážky: (zvládne, stred, poradie, zviera danej časti, mix) ----------
     Každá má nábeh, vyvrcholenie a reakciu. Kde záleží na tom, kam siaha hlava, počíta sa miesto cez dosah(mix). */
  async rieka(ok, c, i, a, mix) {
    await this.chod(c - 146);
    if (ok) {
      const pl = ZM_NOHY[a].h - 8; await this.skok(c - 46, pl, 44, 440, { mokro: true }); Zvuk.play('zm-plav'); this.cast(c - 46, 8, 'voda', 12, { sila: 90, okolo: 80 }); // čľupne po brucho
      const ms = { kacka: 1000, zaba: 1000, koryt: 1350 }[a], z = this.x, k = c + 44; this.hr('.zm-zb', [[0, 0], [9, 3], [-2, -3], [5, 2], [-2, -2], [2, 1], [0, 0]].map(([y, r]) => ({ transform: `translateY(${y}px) rotate(${r}deg)` })), ms); this.kyv([0, -5, 3, -4, 3, 0].map(r => ({ transform: `rotate(${r}deg)` })), ms);
      if (a === 'zaba') { // tri odrazy: kopne nohami a kĺže sa
        this.hr('.zm-nz > svg', [{ transform: 'rotate(0)' }, { transform: 'rotate(-20deg)', offset: .15 }, { transform: 'rotate(62deg)', offset: .42 }, { transform: 'rotate(0)' }], ms / 3, { n: 3 }); this.trasa(Array.from({ length: 10 }, (_, j) => { const t = j / 9, q = Math.floor(j / 3), f = [0, .55, .85][j % 3]; return [z + (k - z) * Math.min(1, (q + f) / 3), pl, t]; }), ms); [0, 1, 2].forEach(j => this.neskor(ms / 3 * (j + .3), () => this.cast(this.x0() - 56, 10, 'voda', 4, { sila: 40, uhol: -2.4, sirka: .9 }))); }
      else { this.mavaj(ms, a === 'kacka' ? 260 : 440, 34); this.trasa([[z, pl], [k, pl]], ms, 'cubic-bezier(.3, .3, .6, .9)'); [.3, .65].forEach(t => this.neskor(ms * t, () => this.cast(this.x0() - 60, 12, 'voda', 3, { sila: 34, uhol: -2.4, sirka: .8 }))); }
      this.kamera(k, ms); this.neskor(ms * .5, () => Zvuk.play('zm-plav')); await this.cas(ms); this.cast(k, 10, 'voda', 8, { sila: 70 }); await this.skok(c + 156, 0, 56, 440, { ticho: false, prach: 0 });
      this.cast(this.x, this.cy, 'voda', 8, { sila: 80, okolo: 90, ms: 460 }); this.cele([0, 7, -7, 5, -4, 0].map(r => ({ transform: `rotate(${r}deg)` })), 340); await this.cas(300); return; // otrasie sa
    }
    await this.skok(c + 8, 34, 58, 460, { mokro: true }); this.tvar('s'); Zvuk.play('zm-plav'); this.cast(c, 10, 'voda', 18, { sila: 130, okolo: 90, ms: 800 });
    this.mavaj(800, 200, 34); this.hr('.zm-zb', [0, 5, -4, 6, 0].map(y => ({ transform: `translateY(${y}px)` })), 460); await this.cas(440); // máva nohami, ale nedrží ho to
    this.cast(c - 6, 0, 'bublina', 5, { sila: 26, pad: -30, d: 130, okolo: 60 }); await this.potop(290, 760); this.cast(c, 6, 'bublina', 5, { sila: 24, pad: -30, d: 80, okolo: 50 }); await this.cas(420);
    const r = this.vec(i, 'ryba'); this.anim(r, [{ transform: 'none' }, { transform: 'translate(10px, -130px) rotate(-50deg)', offset: .4 }, { transform: 'translate(46px, -120px) rotate(40deg)', offset: .6 }, { transform: 'translate(60px, 0) rotate(110deg)' }], 900); this.cast(c, 6, 'voda', 16, { sila: 130, okolo: 60 }); Zvuk.play('zm-plav');
    this.miesto(c - 16, 170); await this.zuch(c - 172, mix, 190); // voda ho vypľuje
  },
  async jama(ok, c, i, a, mix) {
    await this.chod(ok ? c - 142 : c - 128, ok ? {} : { rych: 1.25 });
    if (ok) { await this.skok(c + 146, 0, a === 'klokan' ? 130 : a === 'zaba' ? 112 : 90, 780, { naklon: 15, sila: 1.2 }); return; }
    // skočí príliš krátko, beží vo vzduchu, pozrie dolu a až potom padá
    await this.skok(c - 6, 0, 24, 380, { mokro: true, naklon: 5 }); this.mavaj(560, 130, 34); this.hr('.zm-zb', [0, -5, 0, -5, 0].map(y => ({ transform: `translateY(${y}px)` })), 560); await this.cas(540); this.tvar('s');
    this.hlava([{ transform: 'none' }, { transform: 'rotate(20deg)', offset: .35 }, { transform: 'rotate(20deg)', offset: .65 }, { transform: 'rotate(-8deg)' }], 520, { drz: true }); await this.cas(540);
    this.hlava([{ transform: 'rotate(-8deg) scale(1, 1.3)' }, { transform: 'rotate(0deg) scale(1, 1)' }], 420, { drz: true }); await this.potop(310, 460, .72); await this.cas(130); Zvuk.play('zm-krok'); this.tras(9); this.cast(c, 30, 'prach', 9, { sila: 80, pad: -20, okolo: 70, ms: 700 }); await this.cas(420);
    Zvuk.play('zm-skok'); this.miesto(c - 10, 160); await this.zuch(c - 168, mix, 230);
  },
  async medved(ok, c, i, a, mix) {
    const M = this.vec(i, 'medved'), Z = this.vec(i, 'zobudeny'), z = this.vec(i, 'zzz'), nadych = n => this.anim(M, [{ transform: 'none' }, { transform: 'scale(1.015, 1.05)', offset: .45 }, { transform: 'none' }], 900, { n });
    if (ok) {
      await this.chod(Math.max(this.x, c - 176)); nadych(2); this.anim(z, [{ transform: 'scale(.6)', opacity: .2 }, { transform: 'translate(-8px, -12px)', opacity: 1, offset: .6 }, { transform: 'translate(-12px, -26px)', opacity: 0 }], 950, { n: 2 }); this.tvar('z');
      this.hlava([{ transform: 'none' }, { transform: 'translateY(6px) rotate(7deg)', offset: .1 }, { transform: 'translateY(6px) rotate(7deg)', offset: .9 }, { transform: 'none' }], 1850); await this.chod(c + 150, { ms: 1850, ticho: true, e: 'linear' }); return; // po špičkách, bez zvuku kroku
    }
    await this.chod(Math.max(this.x, c - 104 - this.dosah(mix))); nadych(1); // zastane pred ňufákom, aby bolo medveďa vidno, a nahlas dupne
    for (const v of [16, 26]) { this.hr('.zm-zb', [{ transform: 'translateY(0px) scale(1.06, .9)', easing: 'ease-out' }, { transform: `translateY(${-v}px) scale(.98, 1.04)`, offset: .5, easing: 'ease-in' }, { transform: 'translateY(0px) scale(1.1, .86)', offset: .86 }, { transform: 'translateY(0px) scale(1, 1)' }], 300, { e: 'linear' }); await this.cas(250); Zvuk.play('zm-krok'); this.tras(v / 4); this.cast(this.x, 0, 'prach', 5, { sila: 60, pad: 4, okolo: 100, ms: 420 }); this.anim(M, [{ transform: 'none' }, { transform: `translateY(${-v / 4}px) scale(1.02)`, offset: .4 }, { transform: 'none' }], 220); await this.cas(110); }
    this.ukaz(z, false); this.ukaz(M, false); this.ukaz(Z, true); Zvuk.play('bad'); vibruj(60); this.tvar('s');
    this.anim(Z, [{ transform: 'scale(1.04, .84)' }, { transform: 'scale(1.05, 1.14)', offset: .22 }, { transform: 'scale(1.04, 1.08) rotate(-2deg)', offset: .5 }, { transform: 'scale(1.05, 1.1) rotate(2deg)', offset: .75 }, { transform: 'none' }], 900); this.tras(8);
    this.hr('.zm-zb', [{ transform: 'translateY(0px)', easing: 'ease-out' }, { transform: 'translateY(-60px) scale(.94, 1.1)', offset: .5, easing: 'ease-in' }, { transform: 'translateY(0px)' }], 420, { e: 'linear' }); this.mavaj(420, 120, 34); await this.cas(430); await this.utek(c - 292, mix);
    this.ukaz(Z, false); this.ukaz(M, true); this.ukaz(z, true); this.anim(M, [{ transform: 'scale(.98, 1.14)' }, { transform: 'scale(1.02, .96)', offset: .6 }, { transform: 'none' }], 420); // zase si ľahne
  },
  async bahno(ok, c, i, a, mix) {
    if (ok) { await this.chod(c - 132); this.tvar('n'); for (const [x, y] of [[c - 62, 14], [c + 4, 16], [c + 70, 12]]) { Zvuk.play('zm-blato'); this.cast(x - 20, 4, 'blato', 4, { sila: 46, okolo: 60 }); await this.chod(x, { ms: 470, y, ticho: true }); } this.tvar('r'); await this.chod(c + 142, { y: 0, ms: 380 }); return; }
    // krátke nohy sa zaboria: krok je čoraz ťažší, zviera klesne po brucho a blato ho s mľasknutím vypľuje
    const dno = 4 - this.cy; await this.chod(c - 92, { y: 4 }); Zvuk.play('zm-blato'); await this.chod(c - 34, { y: Math.min(16, dno), ms: 720, ticho: true }); this.tvar('s'); this.cast(c - 34, 4, 'blato', 5, { sila: 40, okolo: 70 });
    this.zvin(true, 620, 'n'); this.hr('.zm-zb', [0, -7, 7, -6, 5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 820); this.trasa([[this.x, this.y], [this.x, dno]], 820, 'ease-in-out'); this.cast(c - 30, 4, 'bublina', 5, { sila: 20, pad: -16, d: 140, okolo: 100 }); await this.cas(840);
    this.hlava([0, -14, 13, -10, 0].map(r => ({ transform: `rotate(${r}deg)` })), 460); await this.cas(400); this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'scale(1.1, .84)', offset: .4 }, { transform: 'scale(.84, 1.3)' }], 380, { e: 'ease-in' }); await this.cas(380); Zvuk.play('pop'); this.cast(c - 34, 0, 'blato', 14, { sila: 130, okolo: 90 }); this.zvin(false, 160, 'n'); await this.zuch(c - 184, mix, 140);
  },
  async plot(ok, c, i, a, mix) {
    if (ok) {
      await this.chod(c - 124); this.cele([{ transform: 'none' }, { transform: 'rotate(-15deg)', offset: .16 }, { transform: 'rotate(-15deg)', offset: .8 }, { transform: 'none' }], 1010); // šplhá po polenách ako po schodoch
      for (const [x, y, v] of [[c - 74, -34, 24], [c - 36, -74, 22], [c, -112, 20]]) { this.prikrc(90); await this.cas(85); Zvuk.play('zm-krok'); this.nohyVon(230); this.vztyk(230); this.hr('.zm-zb', [{ transform: 'scale(1.1, .82)' }, { transform: 'scale(.94, 1.1)', offset: .3 }, { transform: 'none' }], 230); await this.obluk(x, y, v, 230); this.dopad(.5); }
      await this.cas(150); this.tvar('r'); this.kyv([0, -10, 8, 0].map(r => ({ transform: `rotate(${r}deg)` })), 300); await this.cas(240); await this.skok(c + 142, 0, 40, 460, { naklon: 12, sila: 1.2 }); return;
    }
    // vyskočí na prvé poleno, nohy sa mu šmýkajú, zíde dolu a horné poleno mu spadne na hlavu
    const x = c - 44 - this.dosah(mix) * .5; await this.chod(x - 26); this.prikrc(110); await this.cas(105); Zvuk.play('zm-skok'); this.nohyVon(260); this.vztyk(260); this.hr('.zm-zb', [{ transform: 'scale(1.1, .82)' }, { transform: 'scale(.95, 1.09)', offset: .35 }, { transform: 'none' }], 260); this.cele([{ transform: 'none' }, { transform: 'rotate(-14deg)' }], 260, { drz: true }); await this.obluk(x, -34, 26, 260); this.tvar('s'); this.mavaj(760, 120, 32);
    const p = this.vec(i, 'poleno'); this.anim(p, [0, 6, -7, 9, -6, 0].map(r => ({ transform: `translateX(${r * .6}px) rotate(${r}deg)` })), 700); [0, 260, 520].forEach(t => this.neskor(t, () => { Zvuk.play('zm-krok'); this.cast(this.x + 40, -12, 'prach', 3, { sila: 34, pad: 6, okolo: 40, ms: 360 }); }));
    this.cele([{ transform: 'rotate(-14deg)' }, { transform: 'none' }], 760, { drz: true, e: 'ease-in' }); this.trasa([[x, -34], [x - 6, -28, .5], [x - 34, 0]], 760, 'ease-in'); this.kamera(x - 34, 760); await this.cas(780);
    const [hx, hy] = zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]]), dx = this.x + hx - c - 2, dy = this.cy + hy + 72; this.anim(p, [{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${dx * .55}px, ${Math.min(dy, 0) - 46}px) rotate(-150deg)`, offset: .3, easing: 'ease-in' }, { transform: `translate(${dx}px, ${dy}px) rotate(-300deg)`, offset: .56, easing: 'ease-out' }, { transform: `translate(${dx + 30}px, ${dy - 34}px) rotate(-220deg)`, offset: .7, easing: 'ease-in' }, { transform: 'translate(-92px, 70px) rotate(40deg)' }], 860, { drz: true, e: 'linear' });
    this.hlava([{ transform: 'none' }, { transform: 'rotate(-12deg)', offset: .5 }, { transform: 'none' }], 480); await this.cas(480); Zvuk.play('zm-cvak'); this.tvar('x'); this.dopad(1.5); await this.cas(420); await this.zuch(c - 226, mix, 60);
  },
  async ohen(ok, c, i, a, mix) {
    const F = this.vec(i, 'ohen'), pla = (n, ms = 260) => this.anim(F, [{ transform: 'scale(1)' }, { transform: 'scale(.92, 1.1) skewX(3deg)', offset: .5 }, { transform: 'scale(1)' }], ms, { n }); pla(8);
    await this.chod(ok ? c - 196 : Math.max(this.x, c - 34 - this.dosah(mix)));
    if (ok) {
      this.hlava([{ transform: 'none' }, { transform: 'rotate(10deg)', offset: .14 }, { transform: 'rotate(-26deg)', offset: .28 }, { transform: 'rotate(-20deg)', offset: .55 }, { transform: 'rotate(-26deg)', offset: .84 }, { transform: 'none' }], 1500); this.dych([[1, 1], [1.08, 1.05, .2], [.96, .98, .7], [1, 1]], 1500); await this.cas(400); Zvuk.play('zm-strek'); pla(3); const [X, Y] = this.bodHlavy(mix, ZM_HLAVA.slon.pysk, -24), c2 = zmEl('zm-castice');
      if (zmPohyb() && c2) for (let k = 0; k < 20; k++) { const e = document.createElement('i'), dx = c - X + (Math.random() - .5) * 60, dy = -30 - Y; e.className = 'zm-k zm-k-voda'; e.style.left = X + 'px'; e.style.top = Y + 'px'; c2.appendChild(e); this.anim(e, [0, .25, .5, .75, 1].map(t => ({ transform: `translate(${dx * t}px, ${dy * t - 110 * t * (1 - t)}px) scale(${.7 + t * .5})`, opacity: t === 1 ? 0 : 1 })), 480, { d: k * 40, e: 'linear', drz: true, fill: 'none' }); setTimeout(() => e.remove(), 520 + k * 40); }
      await this.cas(480); this.anim(F, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.8, .55)', opacity: 1, offset: .3 }, { transform: 'scale(.86, .7)', opacity: 1, offset: .45 }, { transform: 'scale(.5, .3)', opacity: 1, offset: .75 }, { transform: 'scale(.2, 0)', opacity: 0 }], 760, { drz: true }); this.cast(c, -20, 'dym', 6, { sila: 70, pad: -50, d: 80, ms: 900 }); await this.cas(720); await this.chod(c - 96); await this.skok(c + 104, 0, 46, 520); return;
    }
    // zvedavo pričuchne, oheň vybehne a zviera sčernie, len oči žmurkajú
    this.hlava([{ transform: 'none' }, { transform: 'rotate(9deg) translateX(5px)', offset: .6 }, { transform: 'rotate(-12deg)' }], 460, { drz: true }); await this.cas(300); this.anim(F, [{ transform: 'scale(1)' }, { transform: 'scale(.9, .7)', offset: .2 }, { transform: 'scale(1.5, 1.8) skewX(16deg)', offset: .5 }, { transform: 'scale(1)' }], 560); Zvuk.play('whoosh'); this.tvar('s'); await this.cas(250); this.$('.zm-zb').forEach(e => e.classList.add('sadze')); this.cast(this.x + 20, this.cy, 'dym', 9, { sila: 76, pad: -40, ms: 900, okolo: 80 }); pla(6); this.dopad(.8); await this.cas(560);
    this.tvar('z'); await this.cas(170); this.tvar('s'); await this.cas(240); this.hlava([{ transform: 'rotate(-12deg)' }, { transform: 'rotate(12deg)', offset: .45 }, { transform: 'none' }], 300, { drz: true }); this.cast(this.x + this.dosah(mix), this.cy - 40, 'dym', 2, { sila: 34, pad: -26, ms: 640 }); await this.cas(260); await this.utek(c - 260, mix, 70); this.cast(this.x, -30, 'dym', 5, { sila: 60, pad: -40 }); // v blate to zasyčí
  },
  async zvon(ok, c, i, a, mix) {
    const B = this.vec(i, 'zvonec'), G = this.vec(i, 'brana'), kyv = (n = 1) => this.anim(B, [0, 26, -22, 16, -10, 5, 0].map(r => ({ transform: `rotate(${r * n}deg)` })), 900, { e: 'ease-out' }), T = ZM_TELO[mix[1]], vrch = this.cy + T.krk[1], [hx, hy] = zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]]), [sx, sy] = this.bodHlavy(mix, ZM_HLAVA.slon.pysk, -62).map((q, j) => q - [this.x, this.y][j]);
    const pod = c - 14 - (a === 'zirafa' ? T.krk[0] + 22 : sx); await this.chod(ok ? pod : c - 118); // chobot siaha presne na srdce zvonca
    if (ok) {
      if (a === 'zirafa') { const sk = Math.max(.6, Math.min(2.1, (vrch + 134) / -152 + 1)), kf = `scale(${(1 / Math.max(1, sk) ** .3).toFixed(2)}, ${sk.toFixed(2)})`; this.hlava([{ transform: 'none' }, { transform: 'translateY(6px) scale(1.04, .9)', offset: .14 }, { transform: kf, offset: .36 }, { transform: kf + ' rotate(5deg)', offset: .5 }, { transform: kf, offset: .62 }, { transform: 'none' }], 1000); }
      else { const dv = Math.min(0, -126 - sy); if (dv < -4) { const v = { transform: `translateY(${dv}px) scale(.96, 1.06)` }; this.hr('.zm-zb', [{ transform: 'translateY(0px) scale(1, 1)' }, { transform: 'translateY(0px) scale(1.1, .84)', offset: .15, easing: 'cubic-bezier(.1, .6, .4, 1)' }, { ...v, offset: .42, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { transform: 'translateY(0px) scale(1, 1)', offset: .66 }, { transform: 'translateY(0px) scale(1.1, .84)', offset: .74 }, { transform: 'translateY(0px) scale(1, 1)', offset: .9 }, { transform: 'translateY(0px) scale(1, 1)' }], 1000, { e: 'linear' }); this.neskor(150, () => this.nohyVon(500)); } this.hlava([{ transform: 'none' }, { transform: 'rotate(8deg)', offset: .14 }, { transform: 'rotate(-62deg)', offset: .38 }, { transform: 'rotate(-54deg)', offset: .5 }, { transform: 'none' }], 1000); }
      await this.cas(400); Zvuk.play('zamok'); kyv(); this.cast(c - 14, -150, 'hviezda', 5, { sila: 40, pad: 0 }); await this.cas(200); this.anim(G, [{ transform: 'none' }, { transform: 'translateY(6px)', offset: .15 }, { transform: 'translateY(-156px)', offset: .82 }, { transform: 'translateY(-150px)' }], 560, { drz: true }); this.ukaz(G, true); await this.cas(480); await this.chod(c + 160); return;
    }
    // dvakrát nedočiahne, tretí raz sa zvonec len rozkýve a spadne mu na hlavu
    for (const v of [34, 50]) { this.hlava([{ transform: 'none' }, { transform: 'rotate(-18deg)', offset: .45 }, { transform: 'none' }], 460); this.neskor(70, () => { Zvuk.play('zm-skok'); this.nohyVon(330); }); this.hr('.zm-zb', [{ transform: 'translateY(0px) scale(1, 1)' }, { transform: 'translateY(0px) scale(1.1, .84)', offset: .18, easing: 'ease-out' }, { transform: `translateY(${-v}px) scale(.94, 1.1)`, offset: .52, easing: 'ease-in' }, { transform: 'translateY(0px) scale(1.12, .84)', offset: .84 }, { transform: 'translateY(0px) scale(1, 1)' }], 470, { e: 'linear' }); await this.cas(480); }
    await this.chod(c - 14 - hx, { ms: 260 }); this.tvar('s'); this.hlava([{ transform: 'none' }, { transform: 'rotate(-14deg)', offset: .6 }, { transform: 'none' }], 520); kyv(.7); await this.cas(420); if (B) B.style.zIndex = 2; const dopad = 196 + Math.max(this.cy + hy - 34, -190); this.anim(B, [{ transform: 'none' }, { transform: `translateY(${dopad}px)` }], 230, { e: 'ease-in', drz: true }); await this.cas(225); // zvonec spadne na hlavu
    Zvuk.play('zamok'); vibruj(60); this.tvar('x'); this.dopad(1.6); this.anim(B, [{ transform: `translateY(${dopad}px)`, easing: 'ease-out' }, { transform: `translate(-24px, ${dopad - 46}px) rotate(40deg)`, offset: .35, easing: 'ease-in' }, { transform: 'translate(-40px, 172px) rotate(100deg)', offset: .85 }, { transform: 'translate(-44px, 172px) rotate(94deg)' }], 620, { drz: true, e: 'linear' }); await this.cas(330); this.cele([0, 8, -8, 9, 0].map(r => ({ transform: `rotate(${r}deg)` })), 520); await this.cas(500); await this.zuch(c - 214, mix, 60);
  },
  async komare(ok, c, i, a, mix) {
    const K = Array.from({ length: 7 }, (_, j) => this.vec(i, 'komar' + j)), M = zmVeciS('komare'), roj = (n = 3, s = 1) => K.forEach((e, j) => this.anim(e, [{ transform: 'none' }, { transform: `translate(${12 * s}px, ${(j % 2 ? 10 : -10) * s}px)`, offset: .25 }, { transform: `translate(${-4 * s}px, ${(j % 2 ? -8 : 12) * s}px)`, offset: .5 }, { transform: `translate(${-14 * s}px, ${(j % 3 ? 6 : -6) * s}px)`, offset: .75 }, { transform: 'none' }], 620 + j * 40, { n })); roj(4);
    const [px, py] = zmBodHlavy(mix[0], mix[1], ZM_HLAVA[mix[0]].pysk); await this.chod(ok ? c - 215 : c - 130);
    if (ok) {
      this.tvar('n'); const por = [0, 4, 2, 1, 5, 6, 3];
      for (const j of por) { const X = this.x + px, Y = this.y + this.cy + py, tx = c + M[j][1], ty = M[j][2]; if (tx - X > 150) await this.chod(tx - px - 90, { ticho: true });
        const X2 = this.x + px, dx = tx - X2, dy = ty - Y;
        if (a === 'zaba') { const t = this.jazyk(X2, Y, Math.hypot(dx + 34, dy) - 34, Math.atan2(dy, dx + 34) * 180 / Math.PI); this.anim(K[j], [{ transform: 'none', opacity: 1 }, { transform: 'none', opacity: 1, offset: .45 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.4)`, opacity: 1, offset: .96 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.4)`, opacity: 0 }], 230, { drz: true, e: 'linear' }); await t; }
        else { const hx = Math.max(6, Math.min(16, dx)), hy = Math.max(-14, Math.min(10, dy)); this.hlava([{ transform: 'none' }, { transform: `translate(${hx * .4}px, ${hy * .4}px) rotate(${dy > 0 ? 9 : -7}deg)`, offset: .5 }, { transform: 'none' }], 230); this.anim(K[j], [{ transform: 'none', opacity: 1 }, { transform: `translate(${hx - dx}px, ${hy - dy}px) scale(.8)`, opacity: 1, offset: .48 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.3)`, opacity: 0 }], 230, { drz: true, e: 'linear' }); this.neskor(110, () => Zvuk.play('pop')); await this.cas(235); } }
      this.tvar('r'); this.dych([[1, 1], [1.12, 1.08, .4], [.98, .97, .75], [1, 1]], 460); await this.cas(300); await this.chod(c + 146); return;
    }
    await this.chod(c - 34, { ms: 500 }); this.tvar('s'); const ty = this.cy - 40; // roj mu lieta okolo hlavy, zviera sa oháňa a poskakuje
    K.forEach((e, j) => { const bx = this.x + 20 - c - M[j][1], by = ty - M[j][2], b = j * .9; this.anim(e, [{ transform: 'none', offset: 0 }, ...Array.from({ length: 8 }, (_, q) => ({ transform: `translate(${(bx + Math.cos(b + q * .8) * 88).toFixed(0)}px, ${(by + Math.sin(b + q * .8) * 58).toFixed(0)}px)`, offset: .14 + q * .1 })), { transform: 'none', offset: 1 }], 1650, { e: 'linear' }); });
    this.mavaj(1300, 170, 24); this.hr('.zm-zb', [0, -20, 0, -24, 0, -16, 0].map((y, j) => ({ transform: `translateY(${y}px) rotate(${[0, 10, 0, -11, 0, 8, 0][j]}deg)`, easing: j % 2 ? 'ease-in' : 'ease-out' })), 1300, { e: 'linear' }); this.hlava([0, -14, 13, -15, 12, -10, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1300); await this.cas(1330);
    this.neskor(330, () => K.forEach((e, j) => this.anim(e, [{ transform: 'none' }, { transform: `translate(${-170 - j * 12}px, ${j % 2 ? 8 : -8}px)`, offset: .5 }, { transform: 'none' }], 1300))); await this.utek(c - 240, mix, 70);
  },
  async tma(ok, c, i, a, mix) {
    const dos = this.dosah(mix), okoX = zmBodHlavy(mix[0], mix[1], [30, 0])[0], oci = (x1, x2, ms, typ) => { const s = zmEl('zm-castice'); if (!s || !s.appendChild) return null; const e = document.createElement('i'); e.className = 'zm-oci zm-oci-' + typ; e.style.left = '0'; e.style.top = Math.max(-124, this.cy + zmBodHlavy(mix[0], mix[1], [30, { zirafa: -108, kacka: -60, zaba: -53 }[mix[0]] || -26])[1] - 10) + 'px'; e.innerHTML = '<b></b><b></b>'; s.appendChild(e); this.anim(e, [{ transform: `translateX(${x1}px)` }, { transform: `translateX(${x2}px)` }], ms, { e: 'linear', drz: true }); return e; };
    const N = this.vec(i, 'netopier'); await this.chod(Math.max(this.x, c - 120 - dos)); this.tvar(ok ? 'n' : 's'); this.hlava([{ transform: 'none' }, { transform: 'rotate(9deg) translateX(3px)', offset: .5 }, { transform: 'none' }], 360); await this.cas(340); // nakukne dnu
    if (ok) { const z = this.x, ciel = c + 190, ms = 1650, t = x => Math.max(0, (x - okoX - z) / (ciel - z) * ms), t1 = t(c - 62), t2 = t(c + 62), p = this.chod(ciel, { ms, e: 'linear', nizko: true }); this.neskor(t1, () => { const e = oci(c - 62, c + 62, t2 - t1, 'svit'); this.neskor(t2 - t1, () => { if (e) e.remove(); }); }); await p; return; } // oči svietia presne tam, kde je hlava
    await this.chod(c + 78 - dos, { ms: 760, nizko: true }); const ex = Math.min(c + 40, this.x + okoX), e = oci(ex, ex, 10, 'strach'); await this.cas(320); // naráža do stien
    for (const s of [1, -1, 1]) { const pos = s * 16; this.hr('.zm-zb', [{ transform: 'none' }, { transform: `translateX(${pos}px) rotate(${s * 5}deg)`, offset: .5 }, { transform: 'none' }], 260); if (e) this.anim(e, [{ transform: `translateX(${ex}px)` }, { transform: `translateX(${ex + pos}px)`, offset: .5 }, { transform: `translateX(${ex}px)` }], 260); await this.cas(130); Zvuk.play('zm-krok'); this.tras(7); this.cast(c + s * 62, -90, 'hviezda', 3, { sila: 44, pad: 10 }); await this.cas(150); }
    if (e) e.remove(); this.ukaz(N, true); this.anim(N, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-60px, -34px) scale(1.1, .8)', opacity: 1, offset: .25 }, { transform: 'translate(-130px, -14px) scale(1.2, 1.2)', opacity: 1, offset: .5 }, { transform: 'translate(-230px, -80px) scale(1.35, .9)', opacity: 1, offset: .78 }, { transform: 'translate(-330px, -130px) scale(1.5)', opacity: 0 }], 1100, { drz: true }); await this.zuch(c - 244, mix, 60);
  },
  async trava(ok, c, i, a, mix) {
    const G = this.vec(i, 'trava'); await this.chod(ok ? Math.max(this.x, c - 74 - this.dosah(mix)) : c - 140);
    if (ok) { let s = 1; for (const n of [.68, .36, 0]) { this.hlava([{ transform: 'none' }, { transform: 'translate(2px, 0px) rotate(-6deg)', offset: .15 }, { transform: 'translate(8px, 7px) rotate(22deg)', offset: .45 }, { transform: 'translate(8px, 4px) rotate(3deg)', offset: .7 }, { transform: 'none' }], 360); this.anim(G, [{ transform: `scaleY(${s})` }, { transform: `scaleY(${s}) skewX(-7deg)`, offset: .4 }, { transform: `scaleY(${n}) skewX(5deg)`, offset: .75 }, { transform: `scaleY(${n})` }], 330, { d: 100, drz: true }); await this.cas(170); Zvuk.play('pop'); this.cast(c - 70, -60 * s, 'list', 6, { sila: 60, okolo: 40 }); s = n; await this.cas(200); } this.ukaz(G, false); this.tvar('r'); this.dych([[1, 1], [1.13, 1.07, .4], [.98, .97, .75], [1, 1]], 420); await this.cas(300); await this.chod(c + 140); return; }
    this.neskor(120, () => { Zvuk.play('whoosh'); this.cast(c - 70, -60, 'list', 7, { sila: 60 }); this.anim(G, [{ transform: 'none' }, { transform: 'skewX(7deg)', offset: .4 }, { transform: 'none' }], 700); }); await this.chod(c - 8, { ms: 860 }); this.tvar('s');
    for (const s of [1, -1, 1]) { this.anim(G, [0, 4 * s, -3 * s, 0].map(r => ({ transform: `rotate(${r}deg) scale(${1 + Math.abs(r) * .015})` })), 280); this.hr('.zm-zb', [{ transform: 'none' }, { transform: `translateX(${18 * s}px) rotate(${4 * s}deg)`, offset: .5 }, { transform: 'none' }], 280); this.hlava([{ transform: 'none' }, { transform: `rotate(${-14 * s}deg)`, offset: .5 }, { transform: 'none' }], 280); this.cast(c + 30 * s, -100, 'list', 4, { sila: 80, okolo: 90 }); Zvuk.play('whoosh'); await this.cas(290); }
    // tráva sa napne ako prak a vystrelí ho von
    this.anim(G, [{ transform: 'none' }, { transform: 'skewX(-18deg)', offset: .5 }, { transform: 'skewX(15deg)', offset: .68 }, { transform: 'skewX(-5deg)', offset: .86 }, { transform: 'none' }], 700); this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateX(30px) scale(.94, 1.03)' }], 340, { e: 'ease-out' }); await this.cas(345); Zvuk.play('zm-skok'); this.cast(c - 60, -80, 'list', 14, { sila: 130, okolo: 80, ms: 900 }); await this.zuch(c - 214, mix, 130);
  },
  async sisky(ok, c, i, a, mix) {
    const X = [-56, -12, 32], V = this.vec(i, 'vever'), hore = this.cy + (mix[1] === 'jezko' ? -56 : -50), hod = () => this.anim(V, [{ transform: 'none' }, { transform: 'translateY(-9px) rotate(-8deg)', offset: .4 }, { transform: 'none' }], 260); await this.chod(c - 128);
    // veverička šišku zhodí, šiška sa odrazí od zvieraťa a dopadne na zem
    const pad = async (j, y, von) => { const e = this.vec(i, 'siska' + j), dy = y + 192; hod(); this.anim(e, [{ transform: 'none', easing: 'ease-in' }, { transform: `translateY(${dy}px) rotate(90deg)`, offset: .4, easing: 'ease-out' }, { transform: `translate(${von * .5}px, ${dy - 44}px) rotate(240deg)`, offset: .62, easing: 'ease-in' }, { transform: `translate(${von}px, 180px) rotate(440deg)`, offset: .92, easing: 'ease-out' }, { transform: `translate(${von * 1.1}px, 180px) rotate(450deg)` }], 860, { drz: true, e: 'linear' }); await this.cas(335); };
    if (ok) { for (let j = 0; j < 3; j++) { await this.chod(c + X[j] - (j ? 0 : 6), { ms: 340, ticho: true }); await pad(j, hore, j % 2 ? 90 : -90); Zvuk.play('zm-cvak'); this.dych([[1.07, .9], [.98, 1.03, .6], [1, 1]], 220); } this.tvar('r'); this.anim(V, [0, -8, 0, -8, 0].map(y => ({ transform: `translateY(${y}px)` })), 460); await this.cas(160); await this.chod(c + 146); return; }
    const vh = Math.max(-176, this.cy + zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]])[1] + 6), hx = zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]])[0], pod = j => c + X[j] - hx; // šiška padá presne na hlavu
    await this.chod(pod(0), { ms: 360 }); await pad(0, vh, -80); Zvuk.play('zm-cvak'); this.tvar('s'); this.dopad(.7); await this.cas(280);
    await this.chod(pod(1), { ms: 280 }); await pad(1, vh, 80); Zvuk.play('zm-cvak'); this.tvar('x'); this.dopad(1.1); await this.cas(300); this.anim(V, [0, -14, 0, -14, 0].map(y => ({ transform: `translateY(${y}px)` })), 420); await this.chod(pod(2), { ms: 280 }); await this.cas(100); await pad(2, vh, 60);
    Zvuk.play('zm-krok'); this.tras(9); this.hr('.zm-zb', [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.5, .24)', offset: .07 }, { transform: 'scale(1.46, .28)', offset: .55 }, { transform: 'scale(.82, 1.24)', offset: .8 }, { transform: 'none' }], 760, { e: 'ease-out' }); await this.cas(440); Zvuk.play('pop'); await this.cas(330); await this.zuch(c - 210, mix, 80); // splošti ho a vystrelí naspäť
  },
  async vietor(ok, c, i, a, mix) {
    const O = this.vec(i, 'mrak'), F = [0, 1, 2, 3].map(j => this.vec(i, 'fuk' + j)), fuk = n => { Zvuk.play('whoosh'); this.anim(O, [{ transform: 'none' }, { transform: 'scale(1.1, 1.04) translateX(6px)', offset: .3 }, { transform: 'scale(.94, 1.03) translateX(-10px)', offset: .6 }, { transform: 'none' }], 900, { n }); F.forEach((e, j) => this.anim(e, [{ transform: 'translateX(40px)', opacity: 0 }, { transform: 'translateX(-60px)', opacity: 1, offset: .4 }, { transform: 'translateX(-250px)', opacity: 0 }], 900, { n, d: j * 110 })); };
    await this.chod(Math.max(this.x, c - 176)); fuk(ok ? 2 : 3); this.cast(c + 20, -70, 'list', 7, { uhol: Math.PI, sirka: .5, sila: 230, pad: 20, ms: 1000, d: 150, okolo: 90 });
    if (ok) { this.cele([{ transform: 'none' }, { transform: 'rotate(10deg)', offset: .15 }, { transform: 'rotate(7deg)', offset: .4 }, { transform: 'rotate(10deg)', offset: .65 }, { transform: 'rotate(7deg)', offset: .85 }, { transform: 'none' }], 1900); this.hlava([{ transform: 'none' }, { transform: 'rotate(6deg)', offset: .2 }, { transform: 'rotate(6deg)', offset: .8 }, { transform: 'none' }], 1900); await this.chod(c + 150, { ms: 1900, e: 'linear' }); return; } // zaprie sa a ide
    await this.chod(c - 120, { ms: 480 }); this.tvar('s'); this.cele([{ transform: 'none' }, { transform: 'rotate(10deg)', offset: .3 }, { transform: 'rotate(-12deg)' }], 820, { drz: true }); this.mavaj(820, 120, 32); this.hlava([{ transform: 'none' }, { transform: 'rotate(-20deg)' }], 820, { drz: true }); // nohy bežia dopredu, vietor ho tlačí dozadu
    this.trasa([[this.x, 0], [this.x + 8, 0, .3], [c - 176, 0]], 820, 'ease-in'); this.kamera(c - 176, 820); await this.cas(820); fuk(1); Zvuk.play('zm-skok');
    const cy = this.cy; this.cele([{ transform: 'rotate(-12deg)' }, { ...this.toc(-200, cy), offset: .3 }, { ...this.toc(-450, cy), offset: .68 }, this.toc(-720, cy)], 1000, { e: 'linear' }); this.$('.zm-zi').forEach(e => { e.style.transform = ''; }); this.mavaj(1000, 170); this.hlava([{ transform: 'rotate(-20deg)' }, { transform: 'none' }], 300, { drz: true });
    const x = this.x; this.salto = true; this.trasa([[x, 0], [x - 14, -74, .2], [x - 4, -118, .45], [x - 24, -128, .7], [x - 40, -110, 1]], 1000); this.kamera(x - 70, 1000); await this.cas(1000); await this.zuch(c - 276, mix, 24);
  },
  async mraz(ok, c, i, a, mix) {
    const sneh = () => this.cast(c, -170, 'sneh', 14, { uhol: Math.PI / 2, sirka: 1.4, sila: 90, pad: 80, okolo: 200, d: 90, ms: 1200 }); sneh(); await this.chod(c - 140);
    if (ok) { this.dych([[1, 1], [1.05, 1.04, .5], [1, 1]], 700); this.cast(this.x + this.dosah(mix), this.cy - 20, 'dym', 3, { sila: 30, pad: -14, ms: 800, d: 260 }); await this.chod(c + 148, { nizko: true, ms: Math.max(1350, 288 / ZM_KROK[mix[2]].rych * 1000) }); return; } // spokojne si vydychuje paru
    await this.chod(c - 14, { ms: 760, nizko: true }); this.tvar('s'); this.hr('.zm-zb', Array.from({ length: 14 }, (_, k) => ({ transform: `translateX(${k && k < 13 ? (k % 2 ? 1 : -1) * (2 + k * .35) : 0}px)` })), 640, { e: 'linear' }); this.cast(this.x + this.dosah(mix), this.cy - 20, 'dym', 2, { sila: 26, pad: -10, ms: 600 }); await this.cas(650); // drkoce sa čoraz viac
    const el = this.$('.zm-zi')[0], vyska = -(this.cy - 122); let L; if (el && el.appendChild) { L = document.createElement('span'); L.className = 'zm-lad'; L.innerHTML = `<svg class="zm-s" aria-hidden="true">${zmLadS(vyska)}</svg>`; el.appendChild(L); this.anim(L, [{ transform: 'scale(.86)', opacity: 0 }, { transform: 'scale(1.05)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], 240); }
    Zvuk.play('zm-cvak'); await this.cas(480); this.cele([{ transform: 'none' }, { transform: 'rotate(-6deg)', offset: .3 }, { transform: 'rotate(2deg)', offset: .7 }, { transform: 'none' }], 420); const x = c - 214, z = this.x; await this.cas(180); this.trasa([[z, 0], [x, 0]], 820, 'cubic-bezier(.5, 0, .9, .7)'); this.kamera(this.kamBeh(x, z), 820, 'cubic-bezier(.4, 0, .8, .9)'); Zvuk.play('whoosh'); this.neskor(260, () => this.cast(this.x0() + 60, 0, 'sneh', 6, { sila: 50, pad: 4, okolo: 60, ms: 420 })); await this.cas(820);
    if (L) L.remove(); this.tras(8); this.cast(x + 20, -60, 'lad', 14, { sila: 120, okolo: 100, ms: 800 }); await this.zuch(x - 40, mix, 60);
  },
  async kopec(ok, c, i, a, mix) {
    await this.chod(c - 36, { po: true, rych: .95 }); this.hlava([{ transform: 'none' }, { transform: 'rotate(14deg)', offset: .5 }, { transform: 'none' }], 300); await this.cas(230); // hore pozrie dolu
    const cy = this.cy, B = [[-36, -92], [-6, -84], [18, -62], [44, -30], [70, -8], [100, 0], [148, 0]], E = 'cubic-bezier(.45, .05, .55, 1)', dole = async (ms, o = {}) => { const v = [0, ...(o.hup || [0, 0, 0, 0, 0, 0])]; this.trasa(B.map(([x, y], j) => [c + x, y + (o.klesni || 0) - v[j]]), ms, E); this.kamera(c + 148, ms, E); await this.cas(ms); };
    if (ok) {
      if (a === 'zaba') { this.prikrc(); await this.cas(130); Zvuk.play('whoosh'); this.nohyVon(900); this.hr('.zm-zb', [{ transform: 'scale(1.1, .82)' }, { transform: 'scale(1.06, .9)', offset: .8 }, { transform: 'none' }], 900); this.cele([this.toc(0, cy), { ...this.toc(28, cy), offset: .25 }, { ...this.toc(32, cy), offset: .5 }, { ...this.toc(4, cy), offset: .75 }, this.toc(0, cy)], 900, { e: E }); [250, 430, 600].forEach(t => this.neskor(t, () => this.cast(this.x0() - 40, this.zem(this.x0())[0], 'prach', 2, { sila: 34, pad: 0, ms: 380 }))); await dole(900); this.dopad(.8); await this.cas(150); return; }
      const kl = this.noh(), z = this.x; this.kles = kl; this.zvin(true, 180); this.trasa([[z, -92], [z, kl - 92]], 180, 'ease-in'); await this.cas(190); Zvuk.play('zm-kotul'); this.hr('.zm-zi', this.gula(0, a === 'jezko' ? 720 : 360), 1050, { e: E }); [300, 480, 660].forEach(t => this.neskor(t, () => this.cast(this.x0() - 40, this.zem(this.x0())[0], 'prach', 2, { sila: 34, pad: 0, ms: 380 }))); await dole(1050, { klesni: kl });
      this.zvin(false, 200); this.trasa([[c + 148, kl], [c + 148, 0]], 200, 'ease-out'); this.cast(this.x, 0, 'prach', 5, { sila: 60, pad: 0 }); await this.cas(200); this.kles = 0; this.miesto(this.x, 0); this.dopad(.6); await this.cas(150); return;
    }
    // hore sa mu podlomia nohy a dolu letí hlava-nehlava, trikrát sa odrazí
    this.tvar('s'); this.mavaj(560, 140, 28); this.cele([0, 11, -12, 15, 0].map(r => ({ transform: `rotate(${r}deg)` })), 560); await this.cas(560); Zvuk.play('whoosh');
    const hup = [44, 34, 58, 40, 46, 0], vyska = w => { const v = [0, ...hup], j = Math.min(5, Math.floor(w * 6)); return v[j] + (v[j + 1] - v[j]) * (w * 6 - j); };
    this.cele(Array.from({ length: 25 }, (_, i) => { const w = i / 24, g = 720 * w; return { transform: `translateY(${(-Math.max(0, i % 24 ? this.podZem(mix, g) - vyska(w) : 0)).toFixed(1)}px) ${this.toc(g, cy).transform}` }; }), 960, { e: E }); this.mavaj(960, 190, 34); [200, 420, 640].forEach(t => this.neskor(t, () => { Zvuk.play('zm-krok'); this.cast(this.x0(), this.zem(this.x0())[0], 'prach', 4, { sila: 50, pad: 0, okolo: 60, ms: 460 }); })); await dole(960, { hup }); await this.zuch(c + 190, mix, 56, 1);
  },
};

/* dlaždica v zozname hier (120 × 80): žirafia hlava, slonie telo, kačacie nohy */
// dlaždica kreslí to isté zviera ako hra (žirafoslon na kačacích nohách), orezy má vlastné, lebo v zozname hier defs hry nie sú
KRESBY_HIER.zvieromix = () => { const z = zmZviera(['zirafa', 'slon', 'kacka']).replaceAll('zmc-', 'zmd-').replaceAll('stroke-width="8"', 'stroke-width="16"').replaceAll('stroke-width="4"', 'stroke-width="8"'), id = [...new Set([...z.matchAll(/#zmd-([\w-]+)/g)].map(m => m[1]))];
  return `<defs>${id.map(i => `<clipPath id="zmd-${i}"><path d="${zmClip[i]}"/></clipPath>`).join('')}</defs><path d="M8 74H112" stroke="var(--dk)" stroke-width="3"/><g transform="translate(50 73) scale(.3)">${z}</g>
  <path d="M106 34l-9 9M106 43v-9h-9" fill="none" stroke="var(--coral)" stroke-width="3.500"/><path d="M15 20l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="var(--sun)" stroke-width="2.400"/>`; };
Object.defineProperty(OBR_HRY, 'zvieromix', { enumerable: true, configurable: true, get() { const v = `<svg class="hra-kresba" viewBox="0 0 120 80" aria-hidden="true"><g ${HI} stroke-width="3">${KRESBY_HIER.zvieromix()}</g></svg>`; Object.defineProperty(OBR_HRY, 'zvieromix', { value: v, enumerable: true }); return v; } });

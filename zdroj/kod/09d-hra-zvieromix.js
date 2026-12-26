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
const ZM_LAVY = { medved: 108, kopec: 104, tma: 152, mraz: 100, komare: 88, trava: 90, sisky: 80, zvon: 60, ohen: 50, vietor: 40 };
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
const ZM_KROK = { // per = čas kroku, uhol = rozkmit nôh, vys = výskok, rot = kolísanie celého zvieraťa, rych = jednotiek za sekundu, z = zvuk kroku
  slon: { per: 620, uhol: 17, vys: 5, rot: 2, rych: 165, z: 'zm-krok' }, zaba: { per: 560, uhol: 46, vys: 46, rot: 7, rych: 215, hop: true, z: 'zm-skok' }, kacka: { per: 400, uhol: 26, vys: 4, rot: 8, rych: 160, z: 'zm-krok' },
  jezko: { per: 210, uhol: 36, vys: 3, rot: 1, rych: 215, z: 'zm-krok' }, zirafa: { per: 760, uhol: 20, vys: 7, rot: 3, rych: 205, z: 'zm-krok' }, koryt: { per: 520, uhol: 28, vys: 2, rot: 2.5, rych: 140, z: 'zm-krok' },
  klokan: { per: 640, uhol: 30, vys: 66, rot: 9, rych: 235, hop: true, z: 'zm-skok' }, macka: { per: 480, uhol: 24, vys: 4, rot: 1, rych: 200, z: 'zm-krok' },
};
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
  beh: 0, u: 1, sir: 430, x: 0, y: 0, k: 0, // beh = číslo prebiehajúcej animácie, u = mierka, sir = viditeľná šírka v jednotkách, x, y = kde zviera stojí, k = kamera
  /* ---------- stav hry ---------- */
  odomknute(mal) { return Math.max(1, Math.min(ZM_UROVNE[mal ? 'm' : 's'].length, +S.get(zmUrKluc(mal), 1) || 1)); },
  album() { const a = S.get(zmAlbumKluc(), []); return Array.isArray(a) ? a.filter(k => /^[0-7]{3}$/.test(k)) : []; },
  objav(mix) { const a = this.album(), k = zmKod(mix); if (a.includes(k)) return false; S.set(zmAlbumKluc(), [...a, k]); return true; },
  novy(malVek) { const v = S.get('zm-sposob-' + (st.dietaId || 'x'), null), mal = v === 'm' ? true : v === 's' ? false : malVek; // zvolený spôsob ostáva v zariadení
    const a = this.album(), h = { id: 'zvieromix', zm: true, mal, faza: 'vyber', i: 0, drahy: [], pokus: 1, skore: 0, mix: [null, null, null], zle: [[], [], []], kam: -1, ukaz: a.length ? zmZKodu(a[a.length - 1]) : ['zaba', 'slon', 'kacka'] };
    h.uroven = this.odomknute(mal); return h; },
  spusti(u) {
    const h = st.hra; if (!h || !h.zm || u < 1 || u > this.odomknute(h.mal)) return;
    this.stop(); Object.assign(h, { uroven: u, i: 0, skore: 0, drahy: zmLevel(h.mal, u) }); h.kola = { length: ZM_KOL * 3 }; // hviezdy Dedinky sa počítajú z podielu hviezd
    Zvuk.play('start'); this.kolo(h);
  },
  kolo(h) {
    const d = h.drahy[h.i]; Object.assign(h, { faza: 'sklad', zije: false, pokus: 1, zle: [[], [], []], kam: -1, preco: null, mix: d.pon.map(p => p.length === 1 ? p[0] : null) });
    obnovStavHry(); this.obnov(); if (!h.mal) this.obhliadka();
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
  poBehu(h) { const f = this.vyhodnot(h); if (f === 'hotovo') { mudraHra('oslava', 1400); obnovStavHry(); this.obnov(); } else if (f) { mudraHra('povzbudenie'); this.naZaciatok(h); } },
  vyhodnot(h) {
    if (st.hra !== h || h.faza !== 'bezi') return '';
    const d = h.drahy[h.i];
    if (h.vysl.ok) {
      const p = d.prek[Math.floor(Math.random() * d.prek.length)]; h.hv = zmHviezdy(h.pokus); h.skore += h.hv; h.faza = 'hotovo'; h.kam = -1; h.preco = ZM_PRECO[p + ':' + h.mix[ZM_VIE[p][0]]];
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
      <svg class="zm-obloha" viewBox="0 0 400 200" preserveAspectRatio="xMinYMin meet" aria-hidden="true"><g class="zm-slnko" transform="translate(-292 48)"><circle cx="352" cy="44" r="25" fill="#FFC533" stroke="var(--dk)" stroke-width="3.500"/><path d="M340 34a16 16 0 0 1 10-7" ${ZC} stroke="#FFE9A8" stroke-width="4.500"/></g>
        <g class="zm-mesiac" transform="translate(-292 48)"><circle cx="352" cy="44" r="25" fill="#FFF0C9" stroke="var(--dk)" stroke-width="3.500"/><circle cx="343" cy="36" r="4.500" fill="#E8D3A0"/><circle cx="358" cy="52" r="6" fill="#E8D3A0"/><circle cx="361" cy="34" r="3" fill="#E8D3A0"/><g fill="#FFF0C9" transform="translate(300 -40)"><circle cx="60" cy="30" r="2"/><circle cx="118" cy="64" r="1.600"/><circle cx="176" cy="22" r="2.200"/><circle cx="236" cy="54" r="1.600"/><circle cx="292" cy="24" r="1.800"/><circle cx="20" cy="82" r="1.600"/></g></g>
        <g fill="var(--zm-oblak)" transform="translate(98 44)"><path d="M58 74a13 13 0 0 1 4-25a18 18 0 0 1 34-4a15 15 0 0 1 14 29z"/><path d="M216 96a10 10 0 0 1 3-19a14 14 0 0 1 26-3a12 12 0 0 1 11 22z"/></g></svg>
      <div class="zm-mierka" id="zm-mierka"><div class="zm-kopce" id="zm-kopce"><svg class="zm-s" aria-hidden="true"><path d="M-900 60V-60C-820-130-720-130-640-62C-560-150-420-150-330-54C-240-130-120-128-40-48C60-150 220-140 300-50C380-122 500-120 580-52C680-150 830-140 910-50C1000-126 1120-120 1200-52C1300-146 1440-140 1530-50C1620-120 1740-116 1820-60V60Z" fill="var(--zm-kopec1)"/><path d="M-900 60V-20C-780-80-640-78-520-18C-400-84-220-84-100-16C40-86 220-80 340-18C470-82 640-82 760-16C900-84 1080-80 1200-18C1340-82 1500-78 1620-18C1700-50 1760-52 1820-40V60Z" fill="var(--zm-kopec2)"/></svg></div>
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
    return `<div class="zm-police zm-p${d.pon.filter(p => p.length > 1).length}${d.pon.some(p => p.length > 4) ? ' zm-vela' : ''}" style="--m:${Math.max(...d.pon.map(p => p.length))}">${d.pon.map((p, c) => p.length < 2 ? '' : `<div class="zm-polica zm-c${c}${p.length > 4 ? ' zm-vela' : ''}${h.zle[c].includes(h.mix[c]) ? ' oprav' : ''}" style="--n:${p.length}" role="group" aria-label="${['Hlava', 'Telo', 'Nohy'][c]}">${p.map(a => `<button class="zm-vyb${h.mix[c] === a ? ' je' : ''}${h.zle[c].includes(a) ? ' zle' : ''}" data-zm="cast" data-c="${c}" data-a="${a}" aria-pressed="${h.mix[c] === a}" aria-label="${['Hlava', 'Telo', 'Nohy'][c]}: ${esc(ZM_MENO[a][1])}${h.zle[c].includes(a) ? ', nevyšlo' : ''}"${bezi ? ' disabled' : ''}>${zmCastObr(c, a)}${h.zle[c].includes(a) ? this.flakS : ''}</button>`).join('')}</div>`).join('')}</div>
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
    this.stop(); zmEl('zm').className = 'zm zm-f-sklad'; el.querySelectorAll('.zm-vec').forEach(v => { v.style.transform = v.style.opacity = ''; }); el.querySelectorAll('.zm-kaluz').forEach(v => v.remove());
    this.x = this.y = 0; this.zviera(h.mix); this.chybaS(h); this.kamera(0, 500, 'ease-in-out'); this.lista(h); this.polica(h);
    document.querySelectorAll('#zm-dole .zm-vyb').forEach(b => { const c = +b.dataset.c, a = b.dataset.a; if (h.zle[c].includes(a) && !b.querySelector('.zm-flak-m')) { b.insertAdjacentHTML('beforeend', this.flakS); b.setAttribute('aria-label', b.getAttribute('aria-label') + ', nevyšlo'); } });
  },
  // aj na zvierati vidno, ktorá časť nesedela; zmizne, keď sa tá časť vymení
  chybaS(h) {
    const el = zmEl('zm-zv'), p = h.drahy[h.i].prek[h.kam]; if (!el || !p || !el.insertAdjacentHTML || !zmChybne(p, h.mix)) return;
    const c = ZM_VIE[p][0], [m, t] = h.mix, [x, y] = c === 0 ? zmBodHlavy(m, t, { zirafa: [-14, -128], kacka: [-16, -82] }[m] || [-10, -52]) : c === 1 ? [-34, 0] : [4, -this.cy - 22];
    el.insertAdjacentHTML('beforeend', `<span class="zm-chyba" style="left:${x.toFixed(0)}px;top:${(this.cy + y).toFixed(0)}px">${this.flakS}</span>`);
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
    m.style.transform = `scale(${this.u.toFixed(4)})`; m.style.top = Math.round(v - Math.max(pod,  Math.min(v * .19, 58 * this.u))) + 'px';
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
    const el = zmEl('zm-zv'); if (!el) return; this.kles = 0; // kles = o koľko nižšie leží zvinuté telo (tieň to nesmie brať ako pád pod zem)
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
    const [x, y] = b[n]; this.miesto(x, y); this.anim(zmEl('zm-zv'), kf, ms, { e }); this.anim(zmEl('zm-tn'), tk, ms, { e });
  },
  $(v) { const el = zmEl('zm-zv'); return el && el.querySelectorAll ? [...el.querySelectorAll(v)] : []; },
  tvar(t) { this.$('.zm-zb').forEach(e => { e.className = `zm-zb zm-tv-${t}${e.classList.contains('blatove') ? ' blatove' : ''}${e.classList.contains('sadze') ? ' sadze' : ''}`; }); },
  miesto(x, y) { this.x = x; this.y = y; const el = zmEl('zm-zv'), t = zmEl('zm-tn'); if (el) el.style.transform = `translate(${x}px, ${y}px)`; if (t) Object.assign(t.style, this.tienKf(x, y)); },
  kamX(x) { return x - 112 - Math.max(0, (this.sir - 400) * .36); },
  kamera(x, ms = 0, e = 'linear') {
    const s = zmEl('zm-svet'), k = zmEl('zm-kopce'), z = this.k, na = this.kamX(x); this.k = na; if (!s || !k) return;
    s.style.transform = `translateX(${-na}px)`; k.style.transform = `translateX(${-na * .3}px)`;
    if (ms) { this.anim(s, [{ transform: `translateX(${-z}px)` }, { transform: `translateX(${-na}px)` }], ms, { e }); this.anim(k, [{ transform: `translateX(${-z * .3}px)` }, { transform: `translateX(${-na * .3}px)` }], ms, { e }); }
  },
  /* ---------- animácie a čas ---------- */
  anim(el, kf, ms, o = {}) {
    if (!el || !el.animate) return;
    if (o.drz) { const p = kf[kf.length - 1]; for (const k of Object.keys(p)) if (k !== 'offset' && k !== 'easing') el.style[k] = p[k]; }
    if (zmPohyb()) el.animate(kf, { duration: ms, easing: o.e || 'ease-in-out', iterations: o.n || 1, delay: o.d || 0, fill: 'backwards', direction: o.smer || 'normal' });
  },
  hr(v, kf, ms, o) { this.$(v).forEach(e => this.anim(e, kf, ms, o)); if (v === '.zm-zb') this.tienSkok(0, kf, ms, o); },
  hlava(kf, ms, o) { this.hr('.zm-hlava, .zm-krk', kf, ms, o); },
  cele(kf, ms, o) { this.hr('.zm-zi', kf, ms, o); this.tienSkok(1, kf, ms, o); },
  // telo pruží a hlava sa vezie s ním, aby sa krk neodlepil: [šírka, výška, čas]
  dych(kf, ms, o) { const m = st.hra.faza === 'vyber' || st.hra.faza === 'album' ? st.hra.ukaz : st.hra.mix, [x, y] = (ZM_TELO[m[1]] || ZM_SAM).krk, k = f => kf.map(q => ({ transform: f(q), ...(q[2] != null ? { offset: q[2] } : {}) })); this.hr('.zm-telo > svg', k(([a, b]) => `scale(${a}, ${b})`), ms, o); this.hlava(k(([a, b]) => `translate(${(x * (a - 1)).toFixed(1)}px, ${(y * (b - 1)).toFixed(1)}px)`), ms, o); },
  // bod hlavy vo svete, aj keď je hlava pootočená okolo kĺbu krku
  bodHlavy(m, p, uhol = 0) { const [x, y] = zmBodHlavy(m[0], m[1], p), [kx, ky] = (ZM_TELO[m[1]] || ZM_SAM).krk, a = uhol * Math.PI / 180, dx = x - kx, dy = y - ky; return [this.x + kx + dx * Math.cos(a) - dy * Math.sin(a), this.y + this.cy + ky + dx * Math.sin(a) + dy * Math.cos(a)]; },
  toc: (deg, cy, e = '') => ({ transform: `translateY(${cy}px) rotate(${deg}deg) ${e} translateY(${-cy}px)` }), // otočenie okolo stredu tela
  // čakanie platné len pre tento beh; po prerušení sa už nikdy neozve
  cas(ms) { const b = this.beh, h = st.hra; return new Promise(r => { h.dalsia = setTimeout(() => { if (this.beh === b && st.hra === h) r(); }, zmPohyb() ? ms : Math.min(ms, 260)); }); },
  stop() { this.beh++; if (st.hra) clearTimeout(st.hra.dalsia); try { const z = zmEl('zm-jav'); if (z && z.getAnimations) z.getAnimations({ subtree: true }).forEach(a => { if (!(typeof CSSAnimation === 'function' && a instanceof CSSAnimation)) a.cancel(); }); const c = zmEl('zm-castice'); if (c) c.innerHTML = ''; } catch (e) { /* test bez stránky */ } },
  krok(mix, ms, o = {}) {
    const N = ZM_KROK[mix[2]], [kn, pruz] = ZM_KNISE[mix[1]], per = N.per * (o.per || 1), n = Math.max(1, Math.round(ms / per)), d = ms / n, u = N.uhol * (o.uhol || 1), r = N.rot * kn;
    if (N.hop) {
      this.hr('.zm-nz > svg, .zm-noha.zm-np:first-child > svg', [{ transform: 'rotate(0)' }, { transform: `rotate(${u}deg)`, offset: .3 }, { transform: `rotate(${-u * .4}deg)`, offset: .75 }, { transform: 'rotate(0)' }], d, { n });
      this.hr('.zm-np > svg', [{ transform: 'rotate(0)' }, { transform: `rotate(${mix[2] === 'klokan' ? u : u * .7}deg)`, offset: .3 }, { transform: `rotate(${-u * .4}deg)`, offset: .75 }, { transform: 'rotate(0)' }], d, { n });
      this.hr('.zm-zb', [{ transform: `scale(${1 + pruz}, ${1 - pruz})` }, { transform: `translateY(${-N.vys}px) rotate(${-r}deg) scale(${1 - pruz}, ${1 + pruz})`, offset: .42 }, { transform: `translateY(${-N.vys * .3}px) rotate(${r * .7}deg)`, offset: .8 }, { transform: `scale(${1 + pruz}, ${1 - pruz})` }], d, { n });
    } else {
      const nohy = this.$('.zm-noha > svg'), faza = nohy.length === 2 ? [1, -1] : [1, -1, -1, 1];
      nohy.forEach((e, i) => { const s = faza[i % 4]; this.anim(e, [{ transform: `rotate(${u * s}deg)` }, { transform: `rotate(${-u * s}deg)`, offset: .5 }, { transform: `rotate(${u * s}deg)` }], d, { n }); });
      this.hr('.zm-zb', [{ transform: `rotate(${-r}deg)` }, { transform: `translateY(${-N.vys}px) scale(${1 - pruz}, ${1 + pruz})`, offset: .25 }, { transform: `rotate(${r}deg)`, offset: .5 }, { transform: `translateY(${-N.vys}px) scale(${1 - pruz}, ${1 + pruz})`, offset: .75 }, { transform: `rotate(${-r}deg)` }], d, { n });
    }
    const [a, b] = ZM_KYV[mix[0]]; this.hr('.zm-hlava > svg, .zm-krk > svg', [{ transform: a }, { transform: b, offset: .5 }, { transform: a }], d, { n });
    if (!o.ticho) { const bh = this.beh, h = st.hra, kr = Math.ceil(230 / d); for (let i = 0; i < Math.min(n, 8 * kr); i += kr) setTimeout(() => { if (this.beh === bh && st.hra === h) Zvuk.play(N.z); }, i * d + 30); } // drobné nožičky: znie len každý druhý či tretí krok
  },
  async chod(x, o = {}) {
    const h = st.hra, N = ZM_KROK[h.mix[2]], y = o.y ?? this.y, ms = o.ms || Math.max(260, Math.abs(x - this.x) / (N.rych * (o.rych || 1)) * 1000), z = { x: this.x, y: this.y };
    this.krok(h.mix, ms, o); this.trasa([[z.x, z.y], [x, y]], ms, o.e || 'linear');
    if (!o.stoj) this.kamera(o.kam ?? Math.max(-95, x), ms, o.e || 'linear'); await this.cas(ms);
  },
  // skok alebo let oblúkom
  async obluk(x, y, vys, ms, o = {}) {
    const z = { x: this.x, y: this.y }, kf = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [z.x + (x - z.x) * t, z.y + (y - z.y) * t - vys * 4 * t * (1 - t)]; });
    this.trasa(kf, ms); if (!o.stoj) this.kamera(Math.max(-95, x), ms, 'ease-in-out'); await this.cas(ms);
  },
  nohyVon(ms) { this.hr('.zm-nz > svg', [{ transform: 'rotate(0)' }, { transform: 'rotate(48deg)', offset: .35 }, { transform: 'rotate(-14deg)', offset: .85 }, { transform: 'rotate(0)' }], ms); this.hr('.zm-np > svg', [{ transform: 'rotate(0)' }, { transform: 'rotate(-38deg)', offset: .35 }, { transform: 'rotate(-20deg)', offset: .85 }, { transform: 'rotate(0)' }], ms); },
  vec(i, m) { return zmEl(`zmv-${i}-${m}`); },
  ukaz(el, je) { if (el) el.style.opacity = je ? '1' : '0'; },
  // malé čiastočky: [x, y] kde vzniknú, druh, počet, rozptyl
  cast(x, y, druh, n = 8, o = {}) {
    const c = zmEl('zm-castice'); if (!c || !zmPohyb() || !c.appendChild) return;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'), a = o.uhol != null ? o.uhol + (Math.random() - .5) * (o.sirka || 1) : -Math.PI * (.12 + .76 * (n > 1 ? i / (n - 1) : .5)), s = (o.sila || 60) * (.6 + Math.random() * .7), ms = (o.ms || 620) * (.8 + Math.random() * .5), pad = o.pad ?? 50;
      e.className = 'zm-k zm-k-' + druh; e.style.left = x + (Math.random() - .5) * (o.okolo || 20) + 'px'; e.style.top = y + 'px'; c.appendChild(e);
      const dx = Math.cos(a) * s, dy = Math.sin(a) * s, z = .7 + Math.random() * .7;
      this.anim(e, [{ transform: `translate(0, 0) scale(${z * .5})`, opacity: 1 }, { transform: `translate(${dx * .7}px, ${dy}px) scale(${z}) rotate(${Math.random() * 120 - 60}deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px, ${dy + pad}px) scale(${z * .7}) rotate(${Math.random() * 240 - 120}deg)`, opacity: 0 }], ms, { e: 'ease-out', d: o.d ? i * o.d : 0, drz: true });
      setTimeout(() => e.remove(), ms + (o.d || 0) * n + 60);
    }
  },
  tras(sila = 5) { this.anim(zmEl('zm-mierka'), [0, -1, 1, -.6, .4, 0].map(q => ({ transform: `scale(${this.u}) translateY(${q * sila}px)` })), 340, { e: 'linear' }); },

  /* ---------- skladanie: časť priletí, zapadne a hneď ukáže, čo vie ---------- */
  async prilet(cast, a, cele, nove) {
    const v = ['.zm-hlava, .zm-krk', '.zm-telo', '.zm-noha'][cast], odk = ['translateY(-150px) rotate(-14deg)', 'translateY(-190px)', 'translateY(-60px) scale(.6)'][cast];
    const h = st.hra; this.meno(cele ? zmMeno(h.mix) : ''); Zvuk.play('zm-cvak'); vibruj(20);
    if (nove) { this.hr(v, [{ transform: odk, opacity: 0 }, { transform: 'translateY(6px)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], 330, { e: 'ease-in' });
      this.hr('.zm-zb', [{ transform: 'none', offset: .68 }, { transform: 'scale(1.09, .9)', offset: .8 }, { transform: 'scale(.97, 1.04)', offset: .92 }, { transform: 'none' }], 520); await this.cas(400); }
    if (cele && (nove && !h.zije)) { h.zije = true; Zvuk.play('zm-ozije'); await this.cas(620); } // raz za kolo; kúsok počká, aby cez oživenie neznel hneď kotúľ či krok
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
    } else { const N = ZM_KROK[a], mm = [m[0] || 'macka', m[1] || 'macka', a]; if (uv) mm.splice(0, 3, ...st.hra.ukaz); this.krok(mm, Math.max(800, N.per * 2)); await this.cas(Math.max(800, N.per * 2)); }
  },
  // hlava (h) a nohy (n) sa schovajú do tela alebo vystrčia
  zvin(ano, ms, co = 'hn') { const kf = (s, x, y) => { const v = `translate(${x}px, ${y}px) scale(${s})`, k = [{ transform: 'none', opacity: 1 }, { transform: v, opacity: 1, offset: .8 }, { transform: v, opacity: 0 }]; return ano ? k : [{ transform: v, opacity: 0 }, { transform: v, opacity: 1, offset: .15 }, { transform: 'none', opacity: 1 }]; };
    if (co.includes('h')) this.hlava(kf(.25, -18, 8), ms, { drz: true }); if (co.includes('n')) this.hr('.zm-noha', kf(.25, 0, -10), ms, { drz: true }); },
  // o koľko klesne telo, keď nohy zmiznú
  noh() { const m = st.hra.faza === 'vyber' || st.hra.faza === 'album' ? st.hra.ukaz : st.hra.mix; return (ZM_NOHY[m[2]] ? ZM_NOHY[m[2]].h : 42) - 14; },
  sadni(dl, kraj) { const k = `translateY(${this.noh()}px)`; this.cele([{ transform: 'none' }, { transform: k, offset: kraj }, { transform: k, offset: 1 - kraj }, { transform: 'none' }], dl); },
  async jazyk(X, Y, dl, uhol) {
    const c = zmEl('zm-castice'); if (c && c.appendChild) { const e = document.createElement('i'); e.className = 'zm-jazyk'; e.style.left = X - 34 + 'px'; e.style.top = Y + 'px'; e.style.width = dl + 34 + 'px'; c.appendChild(e);
      this.anim(e, [{ transform: `rotate(${uhol}deg) scaleX(.05)` }, { transform: `rotate(${uhol}deg) scaleX(1)`, offset: .45 }, { transform: `rotate(${uhol}deg) scaleX(.05)` }], 260); setTimeout(() => e.remove(), zmPohyb() ? 250 : 120); }
    Zvuk.play('pop'); await this.cas(280);
  },
  async ozi(cele) { const m = st.hra.ukaz; Zvuk.play('zm-ozije'); this.hr('.zm-zb', [{ transform: 'scale(.7)' }, { transform: 'scale(1.08)', offset: .6 }, { transform: 'none' }], 320); await this.cas(330); if (cele) for (const c of [2, 1, 0]) await this.predved(c, m[c]); this.tvar('n'); },
  // ťuknutie na zviera: v úvode sa premení na iné, pri skladaní niečo predvedie
  postekli(h) {
    if (h.faza === 'bezi') return; this.stop();
    if (h.faza === 'vyber') { const n = a => { let x; do x = ZM_ZV[nahodne(8)]; while (x === a); return x; }; h.ukaz = h.ukaz.map(n); this.zviera(h.ukaz); Zvuk.play('zm-cvak'); this.meno(zmMeno(h.ukaz)); const c = nahodne(3); this.ozi(false).then(() => this.predved(c, h.ukaz[c])).then(() => this.tvar('n')); return; }
    const m = h.faza === 'album' ? h.ukaz : h.mix, moz = [0, 1, 2].filter(c => m[c]); if (!moz.length) return; this.zviera(m); const c = moz[nahodne(moz.length)]; this.predved(c, m[c]).then(() => this.tvar(h.faza === 'hotovo' ? 'r' : 'n'));
  },
  // mapa: kamera ukáže prekážku a vráti sa
  async nakukni(i) { this.stop(); this.zviera(st.hra.mix); this.chybaS(st.hra); this.kamera(Math.max(0, this.stred(i) - 130), 520, 'ease-in-out'); Zvuk.play('whoosh'); await this.cas(1500); this.kamera(0, 520, 'ease-in-out'); },
  async obhliadka() { if (!zmPohyb()) return; const h = st.hra, k = this.stred(h.drahy[h.i].prek.length - 1) - 60; this.stop(); this.kamera(k); await this.cas(420); this.kamera(0, 420 + k * .9, 'ease-in-out'); },

  /* ---------- beh po dráhe ---------- */
  async prehraj(h) {
    const d = h.drahy[h.i]; this.x = this.y = 0; this.zviera(h.mix); this.kamera(0); this.tvar('r'); this.meno(zmMeno(h.mix)); // nové zviera: predvádzanie mohlo ostať uprostred (zvinutý ježko)
    if (!zmEl('zm-svet')) return; // test bez stránky: výsledok zavolá poBehu
    await this.cas(120);
    for (let i = 0; i < d.prek.length; i++) {
      const p = d.prek[i], c = this.stred(i), ok = zmZvladne(p, h.mix), a = h.mix[ZM_VIE[p][0]];
      await this[p](ok, c, i, a, h.mix);
      if (!ok) { await this.poPade(h); return; }
      this.tvar('r'); Zvuk.play('zm-prekazka'); this.cast(this.x, this.y + this.cy - 60, 'hviezda', 5, { sila: 46, pad: -10 });
      const m = document.querySelector(`.zm-mapa [data-i="${i}"]`); if (m) m.classList.add('hot');
    }
    await this.chod(this.ciel(h), { kam: this.kamCiel(h) }); Zvuk.play('zm-ciel'); this.cast(this.x, this.y + this.cy - 40, 'hviezda', 10, { sila: 100, pad: 30, ms: 900 });
    this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-48px) rotate(-6deg)', offset: .22 }, { transform: 'scale(1.06, .94)', offset: .45 }, { transform: 'translateY(-48px) rotate(6deg)', offset: .68 }, { transform: 'scale(1.06, .94)', offset: .88 }, { transform: 'none' }], 1000); this.nohyVon(480);
    if (h.vysl.nove) setTimeout(() => { if (st.hra === h && h.faza === 'hotovo') Zvuk.play('zm-album'); }, 1250); // spolu s nálepkou „Nové v albume“, keď cieľová melódia doznieva
    await this.cas(1050); this.poBehu(h);
  },
  async poPade(h) { this.tvar('x'); this.hlava([0, -9, 9, -7, 7, 0].map(r => ({ transform: `rotate(${r}deg)` })), 700); this.cast(this.x + 30, this.y + this.cy - 70, 'omam', 3, { sila: 30, pad: -8, ms: 900 }); await this.cas(850); this.tvar('n'); await this.cas(250); this.poBehu(h); },
  // žuchnutie do blata: každé telo dopadne po svojom
  async zuch(x, mix, vys = 90, otoc = -1) {
    const t = mix[1], cy = this.cy; this.tvar('s');
    if (t === 'kacka') { this.cast(this.x, this.y + cy, 'pierko', 8, { sila: 80, pad: 60, ms: 1300 }); this.cele([this.toc(0, cy), this.toc(-24, cy), this.toc(20, cy), this.toc(-16, cy), this.toc(0, cy)], 1150); await this.obluk(x, 0, vys + 40, 1150); }
    else if (t === 'koryt') { this.zvin(true, 260, 'h'); this.cele([this.toc(0, cy), this.toc(180, (cy - 46) / 2)], 640, { drz: true, e: 'ease-in' }); await this.obluk(x, 0, vys, 640); }
    else if (t === 'macka') { this.cele([this.toc(0, cy), this.toc(360 * otoc, cy)], 620, { e: 'ease-out' }); await this.obluk(x, 0, vys + 20, 700); }
    else { this.cele([this.toc(0, cy), this.toc((t === 'jezko' ? 720 : 360) * otoc, cy)], 660, { e: 'linear' }); await this.obluk(x, 0, vys, 660); }
    Zvuk.play('zm-blato'); vibruj([40, 30, 40]); this.flak(x); this.$('.zm-zb').forEach(e => e.classList.add('blatove'));
    this.cast(x, -4, 'blato', 14, { sila: 105, pad: 60, okolo: 90, ms: 760 });
    if (t === 'slon') { this.tras(14); this.hr('.zm-zb', [{ transform: 'scale(1.25, .62)' }, { transform: 'scale(.95, 1.06)', offset: .5 }, { transform: 'none' }], 620); await this.cas(640); }
    else if (t === 'zaba') { this.hr('.zm-zb', [{ transform: 'scale(1.5, .3)' }, { transform: 'scale(1.5, .3)', offset: .55 }, { transform: 'scale(.86, 1.2)', offset: .75 }, { transform: 'none' }], 1000); await this.cas(620); Zvuk.play('pop'); await this.cas(400); }
    else if (t === 'jezko') { const bh = this.beh, h = st.hra; setTimeout(() => { if (this.beh === bh && st.hra === h) Zvuk.play('zm-kotul'); }, 300); const kl = this.kles = this.noh(); this.zvin(true, 110); this.trasa([[x, 0], [x, kl]], 110); this.hr('.zm-zb', [this.toc(0, cy), this.toc(-540, cy)], 900, { e: 'ease-out', drz: true }); await this.cas(110); await this.obluk(x - 46, kl, 16, 790, { stoj: true }); this.zvin(false, 220, 'n'); this.hr('.zm-noha > svg', [0, 22, -22, 16, 0].map(r => ({ transform: `rotate(${r}deg)` })), 460); await this.cas(480); this.hr('.zm-zb', [this.toc(-540, cy), this.toc(-720, cy)], 380, { drz: true }); this.trasa([[x - 46, kl], [x - 46, 0]], 380, 'ease-in-out'); await this.cas(380); this.kles = 0; this.miesto(this.x, 0); this.zvin(false, 200, 'h'); await this.cas(210); this.$('.zm-zb').forEach(e => { e.style.transform = ''; }); }
    else if (t === 'zirafa') { this.cele([0, 9, -8, 7, -5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1000); this.hlava([0, -14, 14, -9, 6, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1000); await this.cas(1000); }
    else if (t === 'koryt') { const o = (cy - 46) / 2; this.hr('.zm-zb', [0, 24, -20, 15, -10, 5, 0].map(r => this.toc(r, cy)), 1200, { e: 'ease-in-out' }); this.hr('.zm-noha > svg', [0, 24, -24, 24, -24, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1200); await this.cas(1200); this.cele([this.toc(180, o), this.toc(360, cy)], 360, { drz: true }); await this.cas(370); this.cele([{ transform: 'none' }], 1, { drz: true }); this.zvin(false, 200, 'h'); await this.cas(200); }
    else if (t === 'klokan') { for (const v of [44, 22, 9]) { this.hr('.zm-zb', [{ transform: 'scale(1.08, .9)' }, { transform: `translateY(${-v}px)`, offset: .5 }, { transform: 'scale(1.08, .9)' }], 330); await this.cas(330); this.cast(x, -4, 'blato', 5, { sila: 50, okolo: 70, ms: 500 }); } }
    else if (t === 'macka') { this.tvar('r'); await this.cas(520); this.tvar('s'); this.cele([{ transform: 'none' }, { transform: 'translate(20px, 8px) rotate(-30deg)', offset: .4 }, { transform: 'translate(20px, 8px) rotate(-30deg)', offset: .7 }, { transform: 'none' }], 760); Zvuk.play('zm-blato'); this.cast(x, -4, 'blato', 8, { sila: 70, okolo: 80 }); await this.cas(760); }
    else { this.cele([{ transform: 'scale(1.2, .7)' }, { transform: 'scale(.96, 1.05)', offset: .5 }, { transform: 'none' }], 560); await this.cas(700); }
  },
  flak(x) { const c = zmEl('zm-castice'); if (!c || !c.insertAdjacentHTML) return; const z = zmEl('zm-zv'); const s = document.createElement('div'); s.className = 'zm-kaluz'; s.style.left = x + 'px'; s.innerHTML = '<svg class="zm-s" aria-hidden="true"><path d="M-104 4C-110-8-84-12-70-9C-52-18-24-15-8-13C18-19 44-16 58-10C82-14 112-6 104 5C110 15 84 21 64 18C40 26 12 23-4 21C-32 27-60 22-74 18C-96 20-110 12-104 4Z" fill="#8A6044" stroke="var(--dk)" stroke-width="4" stroke-linejoin="round"/><path d="M-66 1q18-7 36-4M10-3q20-4 38 1" fill="none" stroke="#B48A66" stroke-width="5" stroke-linecap="round"/></svg>'; const tn = zmEl('zm-tn') || z; if (tn && tn.parentNode && tn.parentNode.insertBefore) tn.parentNode.insertBefore(s, tn); this.anim(s, [{ transform: 'scale(.2)' }, { transform: 'scale(1.12)', offset: .6 }, { transform: 'none' }], 260, { e: 'ease-out' }); },
  otoc(vlavo) { this.cele([{ transform: vlavo ? 'none' : 'scaleX(-1)' }, { transform: vlavo ? 'scaleX(-1)' : 'none' }], 160, { drz: true }); },

  /* ---------- prekážky: (zvládne, stred, poradie, zviera danej časti, mix) ---------- */
  async rieka(ok, c, i, a, mix) {
    await this.chod(c - 146); this.nohyVon(460); Zvuk.play('zm-skok');
    if (ok) {
      await this.obluk(c - 50, 26, 40, 460); Zvuk.play('zm-plav'); this.cast(c - 50, 10, 'voda', 12, { sila: 90, okolo: 70 });
      const ms = { kacka: 1300, zaba: 1050, koryt: 1700 }[a]; this.cele([0, 1, 0, 1, 0, 1, 0].map((q, j) => ({ transform: `translateY(${q * 7}px) rotate(${(j % 4 - 1.5) * 2}deg)` })), ms);
      this.krok(mix, ms, { ticho: true, per: a === 'zaba' ? 1 : .8, uhol: 1.2 }); const z = this.x; this.trasa([[z, 26], [c + 52, 26]], ms, a === 'zaba' ? 'cubic-bezier(.3, .1, .3, 1)' : 'linear'); this.kamera(c + 52, ms); await this.cas(ms * .5); Zvuk.play('zm-plav'); this.cast(this.x - 60, 12, 'voda', 5, { sila: 40 }); await this.cas(ms * .5);
      this.nohyVon(460); this.cast(c + 52, 10, 'voda', 8, { sila: 70 }); await this.obluk(c + 158, 0, 54, 460); return;
    }
    await this.obluk(c, 44, 60, 480); this.tvar('s'); Zvuk.play('zm-plav'); this.cast(c, 10, 'voda', 18, { sila: 130, okolo: 90, ms: 800 });
    this.cele([0, -9, 9, -7, 0].map(r => ({ transform: `rotate(${r}deg)` })), 800); this.hr('.zm-noha > svg', [0, 30, -30, 30, -30, 0].map(r => ({ transform: `rotate(${r}deg)` })), 800);
    const z = this.y; this.trasa([[c, z], [c, z + 26, .5], [c, 250]], 1000, 'ease-in'); await this.cas(1000);
    this.cast(c, 6, 'bublina', 6, { sila: 24, pad: -30, d: 90, okolo: 50 }); await this.cas(620);
    const r = this.vec(i, 'ryba'); this.anim(r, [{ transform: 'none' }, { transform: 'translate(10px, -130px) rotate(-50deg)', offset: .4 }, { transform: 'translate(46px, -120px) rotate(40deg)', offset: .6 }, { transform: 'translate(60px, 0) rotate(110deg)' }], 900); this.cast(c, 6, 'voda', 14, { sila: 120, okolo: 60 }); Zvuk.play('zm-plav');
    this.miesto(c - 20, 60); await this.zuch(c - 172, mix, 190);
  },
  async jama(ok, c, i, a, mix) {
    await this.chod(ok ? c - 142 : c - 130);
    if (ok) { this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'scale(1.14, .74)' }], 220, { e: 'ease-out' }); await this.cas(220); Zvuk.play('zm-skok'); this.nohyVon(820); this.cele([this.toc(0, this.cy), this.toc(-14, this.cy), this.toc(12, this.cy), this.toc(0, this.cy)], 820); await this.obluk(c + 146, 0, a === 'klokan' ? 130 : a === 'zaba' ? 110 : 88, 820); this.cast(this.x, 0, 'prach', 7, { sila: 54, pad: 6, okolo: 70 }); this.hr('.zm-zb', [{ transform: 'scale(1.12, .82)' }, { transform: 'none' }], 240); await this.cas(200); return; }
    this.krok(mix, 900, { per: .5, ticho: true }); await this.chod(c, { ms: 520, per: .5 }); this.krok(mix, 640, { per: .4, uhol: 1.2, ticho: true }); await this.cas(640); // nohy bežia vo vzduchu
    this.tvar('s'); this.hlava([{ transform: 'none' }, { transform: 'rotate(18deg)', offset: .4 }, { transform: 'rotate(18deg)', offset: .7 }, { transform: 'rotate(-6deg)' }], 640); await this.cas(660);
    this.trasa([[c, 0], [c, 300]], 420, 'cubic-bezier(.6, 0, 1, .7)'); this.hlava([{ transform: 'scale(1, 1.25)' }, { transform: 'none' }], 420); await this.cas(560); Zvuk.play('zm-krok'); this.tras(9); this.cast(c, 30, 'prach', 9, { sila: 80, pad: -20, okolo: 70, ms: 900 }); await this.cas(620);
    Zvuk.play('zm-skok'); await this.zuch(c - 168, mix, 260);
  },
  async medved(ok, c, i, a, mix) {
    const M = this.vec(i, 'medved'), Z = this.vec(i, 'zobudeny'), z = this.vec(i, 'zzz'); await this.chod(c - 150);
    const zz = () => this.anim(z, [{ transform: 'scale(.6)', opacity: .2 }, { transform: 'translate(-8px, -12px)', opacity: 1, offset: .6 }, { transform: 'translate(-12px, -26px)', opacity: 0 }], 1000, { n: 3 });
    if (ok) { zz(); this.tvar('z'); this.hlava([{ transform: 'none' }, { transform: 'translateY(5px) rotate(5deg)', offset: .1 }, { transform: 'translateY(5px) rotate(5deg)', offset: .9 }, { transform: 'none' }], 2300); await this.chod(c + 150, { ms: 2300, per: 1.7, uhol: .8, ticho: true }); return; }
    this.krok(mix, 100); await this.chod(c - 66, { per: .8 }); this.tras(6); this.tvar('s'); this.ukaz(z, false); this.ukaz(M, false); this.ukaz(Z, true); Zvuk.play('bad'); vibruj(60);
    this.anim(Z, [{ transform: 'scale(1)' }, { transform: 'scale(1.12)', offset: .3 }, { transform: 'scale(1.06) rotate(-2deg)', offset: .5 }, { transform: 'scale(1.12) rotate(2deg)', offset: .75 }, { transform: 'none' }], 900); this.tras(8);
    this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-70px) scale(.94, 1.1)', offset: .4 }, { transform: 'none' }], 520); await this.cas(560); this.otoc(true); await this.cas(120);
    this.cast(this.x + 40, 0, 'prach', 9, { sila: 70, pad: 0 }); await this.chod(c - 236, { rych: 2, per: .5 }); this.cele([{ transform: 'none' }], 1, { drz: true }); await this.zuch(c - 292, mix, 60);
    this.ukaz(Z, false); this.ukaz(M, true); this.ukaz(z, true);
  },
  async bahno(ok, c, i, a, mix) {
    await this.chod(c - 138);
    if (ok) { Zvuk.play('zm-blato'); this.miesto(this.x, 0); this.cele([0, 1, 0, 1, 0, 1, 0].map(q => ({ transform: `translateY(${q * 9}px)` })), 1800); const s = [c - 60, c + 10, c + 80]; for (const x of s) { this.cast(x, 4, 'blato', 4, { sila: 46, okolo: 60 }); await this.chod(x, { ms: 600, uhol: 1.4, y: 14 }); Zvuk.play('zm-krok'); } await this.chod(c + 142, { y: 0, ms: 420 }); return; }
    await this.chod(c - 84, { y: 4 }); await this.chod(c - 10, { y: 24, ms: 900, per: 1.4 }); Zvuk.play('zm-blato'); this.tvar('s');
    this.cele([0, -8, 8, -8, 8, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1300); const z = this.y; this.trasa([[this.x, z], [this.x, 92]], 1300, 'ease-in-out'); this.cast(c - 10, 4, 'bublina', 5, { sila: 20, pad: -16, d: 160, okolo: 90 }); await this.cas(1400);
    this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'scale(.86, 1.3)' }], 460, { e: 'ease-in' }); await this.cas(460); Zvuk.play('pop'); this.cast(c - 10, 0, 'blato', 14, { sila: 130, okolo: 90 }); await this.zuch(c - 176, mix, 150);
  },
  async plot(ok, c, i, a, mix) {
    await this.chod(c - 122);
    if (ok) {
      this.cele([{ transform: 'none' }, { transform: 'rotate(-48deg)' }], 200, { drz: true }); await this.chod(c - 46, { y: -78, ms: 760, per: .7, uhol: 1.3 }); this.cele([{ transform: 'rotate(-48deg)' }, { transform: 'none' }], 240, { drz: true }); await this.chod(c, { y: -112, ms: 420 });
      this.tvar('r'); this.hr('.zm-zb', [{ transform: 'none' }, { transform: 'translateY(-16px)', offset: .5 }, { transform: 'none' }], 300); await this.cas(320); Zvuk.play('zm-skok'); this.nohyVon(480); await this.obluk(c + 142, 0, 44, 480); this.cast(this.x, 0, 'prach', 6, { sila: 46, pad: 6, okolo: 60 }); return;
    }
    this.cele([{ transform: 'none' }, { transform: 'rotate(-40deg)' }], 200, { drz: true }); await this.chod(c - 86, { y: -44, ms: 800, per: .8 }); this.tvar('s'); this.krok(mix, 900, { per: .35, uhol: 1.3, ticho: true }); await this.chod(c - 104, { y: -4, ms: 1000, per: .35, ticho: true });
    const p = this.vec(i, 'poleno'); this.anim(p, [{ transform: 'none' }, { transform: 'translate(-30px, -34px) rotate(-120deg)', offset: .3 }, { transform: `translate(-90px, ${-20 + 90 + this.cy - 30}px) rotate(-300deg)`, offset: .7 }, { transform: 'translate(-150px, 70px) rotate(-520deg)' }], 800, { drz: true, e: 'linear' }); await this.cas(560); Zvuk.play('zm-krok'); this.tvar('x'); this.hr('.zm-zb', [{ transform: 'scale(1.16, .76)' }, { transform: 'none' }], 300); await this.cas(460); this.cele([{ transform: 'none' }], 1, { drz: true }); await this.zuch(c - 214, mix, 60);
  },
  async ohen(ok, c, i, a, mix) {
    const F = this.vec(i, 'ohen'), pla = (n, ms = 260) => this.anim(F, [{ transform: 'scale(1)' }, { transform: 'scale(.92, 1.1)', offset: .5 }, { transform: 'scale(1)' }], ms, { n }); pla(8);
    await this.chod(ok ? c - 196 : c - 118);
    if (ok) {
      this.hlava([{ transform: 'none' }, { transform: 'rotate(-26deg)', offset: .16 }, { transform: 'rotate(-22deg)', offset: .84 }, { transform: 'none' }], 1500); await this.cas(260); Zvuk.play('zm-strek'); const [X, Y] = this.bodHlavy(mix, ZM_HLAVA.slon.pysk, -24), c2 = zmEl('zm-castice');
      if (zmPohyb() && c2) for (let k = 0; k < 20; k++) { const e = document.createElement('i'), dx = c - X + (Math.random() - .5) * 60, dy = -30 - Y; e.className = 'zm-k zm-k-voda'; e.style.left = X + 'px'; e.style.top = Y + 'px'; c2.appendChild(e); this.anim(e, [0, .25, .5, .75, 1].map(t => ({ transform: `translate(${dx * t}px, ${dy * t - 110 * t * (1 - t)}px) scale(${.7 + t * .5})`, opacity: t === 1 ? 0 : 1 })), 520, { d: k * 45, e: 'linear', drz: true }); setTimeout(() => e.remove(), 560 + k * 45); }
      await this.cas(520); this.anim(F, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.7, .5)', opacity: 1, offset: .6 }, { transform: 'scale(.2, 0)', opacity: 0 }], 800, { drz: true }); this.cast(c, -20, 'dym', 6, { sila: 70, pad: -50, d: 80, ms: 1000 }); await this.cas(900); this.nohyVon(520); await this.chod(c - 90); Zvuk.play('zm-skok'); await this.obluk(c + 100, 0, 46, 560); return;
    }
    this.anim(F, [{ transform: 'scale(1)' }, { transform: 'scale(1.4, 1.7)', offset: .35 }, { transform: 'scale(1)' }], 620); Zvuk.play('whoosh'); this.tvar('s'); await this.cas(260); this.$('.zm-zb').forEach(e => e.classList.add('sadze')); this.cast(this.x + 20, this.cy, 'dym', 9, { sila: 76, pad: -40, ms: 1000, okolo: 80 }); pla(6); await this.cas(760); // celé zviera sčernie, len oči žmurkajú
    this.tvar('z'); await this.cas(200); this.tvar('s'); await this.cas(340); this.otoc(true); await this.chod(c - 190, { rych: 2, per: .5 }); this.cele([{ transform: 'none' }], 1, { drz: true }); await this.zuch(c - 250, mix, 70); this.cast(this.x, -30, 'dym', 6, { sila: 60, pad: -40 }); this.$('.zm-zb').forEach(e => e.classList.remove('sadze'));
  },
  async zvon(ok, c, i, a, mix) {
    const B = this.vec(i, 'zvonec'), G = this.vec(i, 'brana'), kyv = () => this.anim(B, [0, 26, -22, 16, -10, 5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 1000), T = ZM_TELO[mix[1]], vrch = this.cy + T.krk[1], [hx, hy] = zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]]), [sx, sy] = this.bodHlavy(mix, ZM_HLAVA.slon.pysk, -62).map((q, j) => q - [this.x, this.y][j]);
    const pod = c - 14 - (a === 'zirafa' ? T.krk[0] + 22 : sx); await this.chod(ok ? pod : c - 118); // chobot siaha presne na srdce zvonca
    if (ok) {
      if (a === 'zirafa') { const sk = Math.max(.6, Math.min(2.1, (vrch + 134) / -152 + 1)), kf = `scale(${(1 / Math.max(1, sk) ** .3).toFixed(2)}, ${sk.toFixed(2)})`; this.hlava([{ transform: 'none' }, { transform: kf, offset: .35 }, { transform: kf + ' rotate(3deg)', offset: .6 }, { transform: 'none' }], 1300); }
      else { const dv = Math.min(0, -126 - sy); this.cele([{ transform: 'none' }, { transform: `translateY(${dv}px)`, offset: .3 }, { transform: `translateY(${dv}px)`, offset: .65 }, { transform: 'none' }], 1300); this.hlava([{ transform: 'none' }, { transform: 'rotate(-62deg)', offset: .35 }, { transform: 'rotate(-52deg)', offset: .5 }, { transform: 'rotate(-62deg)', offset: .62 }, { transform: 'none' }], 1300); }
      await this.cas(480); Zvuk.play('zamok'); kyv(); this.cast(c - 14, -150, 'hviezda', 5, { sila: 40, pad: 0 }); await this.cas(420); this.anim(G, [{ transform: 'none' }, { transform: 'translateY(-150px)' }], 520, { drz: true }); this.ukaz(G, true); await this.cas(560); await this.chod(c + 160); return;
    }
    this.hlava([{ transform: 'none' }, { transform: 'rotate(-16deg)' }], 200, { drz: true });
    for (const v of [40, 58]) { this.nohyVon(460); this.hr('.zm-zb', [{ transform: 'scale(1.08, .88)' }, { transform: `translateY(${-v}px) scale(.94, 1.1)`, offset: .5 }, { transform: 'scale(1.08, .88)' }], 480); Zvuk.play('zm-skok'); await this.cas(500); }
    await this.chod(c - 14 - hx, { ms: 260 }); this.hlava([{ transform: 'none' }], 1, { drz: true }); this.tvar('s'); kyv(); await this.cas(300); const dopad = 196 + Math.max(this.cy + hy - 34, -190); this.anim(B, [{ transform: 'none' }, { transform: `translateY(${dopad}px)` }], 260, { e: 'ease-in', drz: true }); await this.cas(250); // zvonec spadne na hlavu
    Zvuk.play('zamok'); vibruj(60); this.tvar('x'); this.hr('.zm-zb', [{ transform: 'scale(1.18, .7)' }, { transform: 'none' }], 340, { e: 'ease-out' }); this.anim(B, [{ transform: `translateY(${dopad}px)` }, { transform: `translate(30px, ${dopad - 40}px) rotate(70deg)`, offset: .4 }, { transform: 'translate(90px, 130px) rotate(200deg)' }], 620, { drz: true, e: 'ease-in' }); await this.cas(640); this.cele([0, 7, -7, 9, -9, 0].map(r => ({ transform: `rotate(${r}deg)` })), 700); await this.cas(700); await this.zuch(c - 210, mix, 60);
  },
  async komare(ok, c, i, a, mix) {
    const K = Array.from({ length: 7 }, (_, j) => this.vec(i, 'komar' + j)), M = zmVeciS('komare'), roj = (n = 3, s = 1) => K.forEach((e, j) => this.anim(e, [{ transform: 'none' }, { transform: `translate(${12 * s}px, ${(j % 2 ? 10 : -10) * s}px)`, offset: .25 }, { transform: `translate(${-4 * s}px, ${(j % 2 ? -8 : 12) * s}px)`, offset: .5 }, { transform: `translate(${-14 * s}px, ${(j % 3 ? 6 : -6) * s}px)`, offset: .75 }, { transform: 'none' }], 620 + j * 40, { n })); roj(4);
    const [px, py] = zmBodHlavy(mix[0], mix[1], ZM_HLAVA[mix[0]].pysk); await this.chod(ok ? c - 215 : c - 130);
    if (ok) {
      this.tvar('n'); const por = [0, 4, 2, 1, 5, 6, 3];
      for (const j of por) { const X = this.x + px, Y = this.y + this.cy + py, tx = c + M[j][1], ty = M[j][2]; if (tx - X > 150) await this.chod(tx - px - 90, { ticho: true });
        const X2 = this.x + px, dx = tx - X2, dy = ty - Y;
        if (a === 'zaba') { const t = this.jazyk(X2, Y, Math.hypot(dx + 34, dy) - 34, Math.atan2(dy, dx + 34) * 180 / Math.PI); this.anim(K[j], [{ transform: 'none', opacity: 1 }, { transform: 'none', opacity: 1, offset: .45 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.4)`, opacity: 1, offset: .96 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.4)`, opacity: 0 }], 270, { drz: true, e: 'linear' }); await t; }
        else { const hx = Math.max(6, Math.min(16, dx)), hy = Math.max(-14, Math.min(10, dy)); this.hlava([{ transform: 'none' }, { transform: `translate(${hx * .4}px, ${hy * .4}px) rotate(${dy > 0 ? 9 : -7}deg)`, offset: .5 }, { transform: 'none' }], 260); this.anim(K[j], [{ transform: 'none', opacity: 1 }, { transform: `translate(${hx - dx}px, ${hy - dy}px) scale(.8)`, opacity: 1, offset: .48 }, { transform: `translate(${-dx}px, ${-dy}px) scale(.3)`, opacity: 0 }], 260, { drz: true, e: 'linear' }); const hh = st.hra; setTimeout(() => { if (st.hra === hh) Zvuk.play('pop'); }, 120); await this.cas(270); } }
      this.tvar('r'); this.dych([[1, 1], [1.1, 1.06, .5], [1, 1]], 460); await this.cas(300); await this.chod(c + 146); return;
    }
    await this.chod(c - 34, { ms: 500 }); this.tvar('s'); const ty = this.cy - 40;
    K.forEach((e, j) => { const bx = this.x + 20 - c - M[j][1], by = ty - M[j][2], b = j * .9; this.anim(e, Array.from({ length: 9 }, (_, q) => ({ transform: `translate(${(bx + Math.cos(b + q * .8) * 88).toFixed(0)}px, ${(by + Math.sin(b + q * .8) * 58).toFixed(0)}px)` })), 1700, { e: 'linear' }); });
    this.krok(mix, 1600, { per: .5, uhol: 1.3 }); this.cele([0, 14, -14, 12, -16, 14, -10, 0].map((r, j) => ({ transform: `translateY(${j % 2 ? -22 : 0}px) rotate(${r}deg)` })), 1650); await this.cas(1700); this.otoc(true);
    K.forEach((e, j) => this.anim(e, [{ transform: 'none' }, { transform: `translate(${-190 - j * 12}px, 0px)`, offset: .6 }, { transform: 'none' }], 1300)); await this.chod(c - 190, { rych: 2, per: .5 }); this.cele([{ transform: 'none' }], 1, { drz: true }); await this.zuch(c - 236, mix, 70);
  },
  async tma(ok, c, i, a, mix) {
    const oci = async (x1, x2, ms, typ) => { const s = zmEl('zm-castice'); if (!s || !s.appendChild) return; const e = document.createElement('i'); e.className = 'zm-oci zm-oci-' + typ; e.style.left = '0'; e.style.top = Math.max(-124, this.cy + zmBodHlavy(mix[0], mix[1], [30, { zirafa: -108, kacka: -60, zaba: -53 }[mix[0]] || -26])[1] - 10) + 'px'; e.innerHTML = '<b></b><b></b>'; s.appendChild(e); this.anim(e, [{ transform: `translateX(${x1}px)` }, { transform: `translateX(${x2}px)` }], ms, { e: 'linear', drz: true }); return e; };
    const N = this.vec(i, 'netopier'); await this.chod(c - 176); this.tvar(ok ? 'n' : 's'); this.hlava([{ transform: 'none' }, { transform: 'rotate(9deg) translateX(3px)', offset: .5 }, { transform: 'none' }], 420); await this.cas(420);
    if (ok) { const p = this.chod(c + 190, { ms: 2000 }); await this.cas(520); const e = await oci(c - 60, c + 64, 920, 'svit'); await this.cas(940); if (e) e.remove(); await this.cas(540); await p; return; }
    await this.chod(c - 10, { ms: 900 }); const e = await oci(c + 20, c + 20, 10, 'strach'); await this.cas(420); for (const s of [1, -1, 1]) { Zvuk.play('zm-krok'); this.tras(8); if (e) this.anim(e, [{ transform: `translateX(${c + 20}px)` }, { transform: `translateX(${c + 20 + s * 34}px)`, offset: .5 }, { transform: `translateX(${c + 20}px)` }], 240); this.cast(c + 20 + s * 40, -90, 'hviezda', 4, { sila: 44, pad: 10 }); await this.cas(330); }
    if (e) e.remove(); this.ukaz(N, true); this.anim(N, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-120px, -30px) scale(1.2)', opacity: 1, offset: .5 }, { transform: 'translate(-330px, -130px) scale(1.5)', opacity: 0 }], 1100, { drz: true }); await this.zuch(c - 240, mix, 60);
  },
  async trava(ok, c, i, a, mix) {
    const G = this.vec(i, 'trava'); await this.chod(ok ? c - 188 : c - 140);
    if (ok) { let s = 1; for (const n of [.72, .44, .18, 0]) { this.hlava([{ transform: 'none' }, { transform: 'translate(5px, 6px) rotate(20deg)', offset: .4 }, { transform: 'translate(8px, 4px) rotate(4deg)', offset: .6 }, { transform: 'none' }], 380); Zvuk.play('pop'); this.anim(G, [{ transform: `scaleY(${s})` }, { transform: `scaleY(${n}) rotate(${n * 2}deg)` }], 260, { d: 120, drz: true }); this.cast(c - 70, -60 * s, 'list', 6, { sila: 60, okolo: 40 }); s = n; await this.cas(400); } this.ukaz(G, false); this.tvar('r'); await this.chod(c + 140); return; }
    this.cast(c - 70, -60, 'list', 7, { sila: 60 }); await this.chod(c - 8, { ms: 1000, per: .8 }); this.tvar('s');
    for (let k = 0; k < 3; k++) { this.anim(G, [0, 3, -3, 2, 0].map(r => ({ transform: `rotate(${r}deg) scale(${1 + Math.abs(r) * .02})` })), 330); this.cast(c, -100, 'list', 5, { sila: 80, okolo: 100 }); Zvuk.play('whoosh'); await this.cas(360); }
    this.anim(G, [{ transform: 'none' }, { transform: 'skewX(-16deg)', offset: .5 }, { transform: 'skewX(12deg)', offset: .7 }, { transform: 'none' }], 700); this.cele([{ transform: 'none' }, { transform: 'translateX(34px)', offset: .8 }, { transform: 'none' }], 380); await this.cas(360); Zvuk.play('zm-skok'); this.cast(c - 60, -80, 'list', 14, { sila: 130, okolo: 80, ms: 1000 }); await this.zuch(c - 214, mix, 130);
  },
  async sisky(ok, c, i, a, mix) {
    const X = [-56, -12, 32], V = this.vec(i, 'vever'), hore = this.cy + (mix[1] === 'jezko' ? -56 : -50); await this.chod(c - 128); this.anim(V, [0, -8, 0, -8, 0].map(y => ({ transform: `translateY(${y}px)` })), 700);
    const pad = async (j, y, von) => { const e = this.vec(i, 'siska' + j), dy = y + 192; this.anim(e, [{ transform: 'none' }, { transform: `translateY(${dy}px) rotate(90deg)`, offset: .42, easing: 'ease-out' }, { transform: `translate(${von * .5}px, ${dy - 40}px) rotate(240deg)`, offset: .66, easing: 'ease-in' }, { transform: `translate(${von}px, 138px) rotate(420deg)` }], 820, { drz: true, e: 'ease-in' }); await this.cas(330); };
    if (ok) { for (let j = 0; j < 3; j++) { await this.chod(c + X[j] - (j ? 0 : 6), { ms: 420, ticho: true }); await pad(j, hore, j % 2 ? 90 : -90); Zvuk.play('zm-cvak'); this.dych([[1.05, .93], [1, 1]], 180); } this.tvar('r'); await this.cas(200); await this.chod(c + 146); return; }
    const vh = Math.max(-176, this.cy + zmBodHlavy(mix[0], mix[1], ZM_VRCH[mix[0]])[1] + 6); await this.chod(c - 90, { ms: 420 }); await pad(0, vh, -80); Zvuk.play('zm-cvak'); this.tvar('s'); this.hr('.zm-zb', [{ transform: 'scale(1.08, .86)' }, { transform: 'none' }], 260); await this.cas(420);
    await this.chod(c - 44, { ms: 380 }); await pad(1, vh, 80); Zvuk.play('zm-cvak'); this.tvar('x'); this.hr('.zm-zb', [{ transform: 'scale(1.12, .8)' }, { transform: 'none' }], 280); await this.cas(420); this.anim(V, [{ transform: 'none' }, { transform: 'translateY(-20px)', offset: .5 }, { transform: 'none' }], 400); await this.cas(200); await pad(2, vh, 60);
    Zvuk.play('zm-krok'); this.tras(9); this.hr('.zm-zb', [{ transform: 'scale(1.5, .24)' }, { transform: 'scale(1.5, .24)', offset: .6 }, { transform: 'scale(.8, 1.25)', offset: .8 }, { transform: 'none' }], 1100, { e: 'ease-out' }); await this.cas(700); Zvuk.play('pop'); await this.cas(420); await this.zuch(c - 210, mix, 80);
  },
  async vietor(ok, c, i, a, mix) {
    const O = this.vec(i, 'mrak'), F = [0, 1, 2, 3].map(j => this.vec(i, 'fuk' + j)), fuk = n => { Zvuk.play('whoosh'); this.anim(O, [{ transform: 'none' }, { transform: 'scale(1.08) translateX(4px)', offset: .3 }, { transform: 'scale(.95, 1.04) translateX(-8px)', offset: .6 }, { transform: 'none' }], 900, { n }); F.forEach((e, j) => this.anim(e, [{ transform: 'translateX(40px)', opacity: 0 }, { transform: 'translateX(-60px)', opacity: 1, offset: .4 }, { transform: 'translateX(-250px)', opacity: 0 }], 900, { n, d: j * 110 })); };
    await this.chod(c - 170); fuk(3); this.cast(c - 40, -60, 'list', 7, { uhol: Math.PI, sirka: .5, sila: 230, pad: 20, ms: 1200, d: 120, okolo: 90 });
    if (ok) { this.cele([{ transform: 'none' }, { transform: 'rotate(9deg)', offset: .15 }, { transform: 'rotate(7deg)', offset: .85 }, { transform: 'none' }], 2300); await this.chod(c + 150, { ms: 2300, per: 1.3 }); return; }
    await this.chod(c - 120, { ms: 700, per: .7 }); this.tvar('s'); this.cele([{ transform: 'none' }, { transform: 'rotate(-14deg)' }], 300, { drz: true }); this.krok(mix, 800, { per: .4, uhol: 1.3, ticho: true }); await this.chod(c - 170, { ms: 760, per: .4, ticho: true }); this.cele([{ transform: 'none' }], 1, { drz: true }); fuk(1);
    const cy = this.cy; this.cele([this.toc(0, cy), this.toc(-900, cy)], 1500, { e: 'linear' }); await this.obluk(c - 210, -110, 60, 760); await this.obluk(c - 190, -90, 40, 740); await this.zuch(c - 268, mix, 40);
  },
  async mraz(ok, c, i, a, mix) {
    const sneh = () => this.cast(c, -170, 'sneh', 14, { uhol: Math.PI / 2, sirka: 1.4, sila: 90, pad: 80, okolo: 200, d: 90, ms: 1300 }); sneh(); await this.chod(c - 140);
    if (ok) { this.cele([{ transform: 'none' }, { transform: 'rotate(2deg)' }, { transform: 'none' }], 1900); this.cast(this.x + 90, this.cy - 20, 'dym', 3, { sila: 30, pad: -14, ms: 900, d: 300 }); await this.chod(c + 148, { ms: Math.max(1500, 288 / ZM_KROK[mix[2]].rych * 1000) }); return; }
    await this.chod(c - 14, { ms: 800, per: 1.2 }); this.tvar('s'); this.cele(Array.from({ length: 15 }, (_, k) => ({ transform: `translateX(${k % 2 ? 4 : -4}px)` })), 900, { e: 'linear' }); await this.cas(920); // drkoce sa
    const el = this.$('.zm-zi')[0], vyska = -(this.cy - 122); let L; if (el && el.appendChild) { L = document.createElement('span'); L.className = 'zm-lad'; L.innerHTML = `<svg class="zm-s" aria-hidden="true"><path d="M-104 0V${-vyska + 14}L-88 ${-vyska}H150L164 ${-vyska + 16}V0Z" fill="#BFE6FA" opacity=".72"/><path d="M-104 0V${-vyska + 14}L-88 ${-vyska}H150L164 ${-vyska + 16}V0Z" fill="none" ${ZK}/><path d="M-86-30V${-vyska + 30}M-70 ${-vyska + 60}L-34 ${-vyska + 18}M110-26L146-66" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`; el.appendChild(L); this.anim(L, [{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], 240); }
    Zvuk.play('zm-cvak'); await this.cas(620); this.cele([{ transform: 'none' }, { transform: 'rotate(-5deg)', offset: .3 }, { transform: 'none' }], 500); const x = c - 214, z = this.x; this.trasa([[z, 0], [x, 0]], 1000, 'cubic-bezier(.4, 0, .9, .6)'); this.kamera(Math.max(-95, x), 1000); Zvuk.play('whoosh'); await this.cas(1000);
    if (L) L.remove(); this.tras(8); this.cast(x + 20, -60, 'lad', 14, { sila: 120, okolo: 100, ms: 800 }); await this.zuch(x - 40, mix, 60);
  },
  async kopec(ok, c, i, a, mix) {
    await this.chod(c - 156); this.cele([{ transform: 'none' }, { transform: 'rotate(-26deg)', offset: .2 }, { transform: 'rotate(-26deg)', offset: .75 }, { transform: 'none' }], 900); await this.chod(c - 104, { y: -62, ms: 500 }); await this.chod(c - 34, { y: -92, ms: 420 }); await this.cas(200);
    const cy = this.cy, dole = async (kf, ms, o = {}) => { const b = [[-34, -92], [-6, -84], [18, -62], [44, -30], [70, -8], [100, 0], [148, 0]]; this.trasa(b.map(([x, y], j) => [c + x, y + (o.klesni || 0)]), ms, 'cubic-bezier(.4, 0, .5, 1)'); this.kamera(c + 148, ms, 'ease-in-out'); this.cele(kf, ms, { e: 'cubic-bezier(.4, 0, .5, 1)' }); await this.cas(ms); }, kl = this.noh();
    if (ok) {
      if (a === 'zaba') { Zvuk.play('whoosh'); this.nohyVon(1000); await dole([this.toc(0, cy), this.toc(30, cy), this.toc(34, cy), this.toc(6, cy), this.toc(0, cy)], 1050, { klesni: 0 }); this.cast(this.x, 0, 'prach', 6, { sila: 50, pad: 0 }); return; }
      this.kles = kl; this.zvin(true, 200); this.trasa([[c - 34, -92], [c - 34, kl - 92]], 200); await this.cas(200); Zvuk.play('zm-kotul'); await dole(a === 'jezko' ? [this.toc(0, cy), this.toc(1080, cy)] : [this.toc(0, cy), this.toc(200, cy), this.toc(560, cy), this.toc(720, cy)], 1250, { klesni: kl }); this.zvin(false, 260); this.trasa([[c + 148, kl], [c + 148, 0]], 260, 'ease-out'); this.cast(this.x, 0, 'prach', 7, { sila: 60, pad: 0 }); await this.cas(280); this.kles = 0; this.miesto(this.x, 0); return;
    }
    this.tvar('s'); this.krok(mix, 700, { per: .5, ticho: true }); this.cele([0, 10, -12, 14, 0].map(r => ({ transform: `rotate(${r}deg)` })), 700); await this.cas(700); Zvuk.play('whoosh'); this.cast(c, -60, 'prach', 9, { sila: 60, d: 90, okolo: 90, pad: 0, ms: 900 });
    await dole([this.toc(0, cy), this.toc(200, cy), this.toc(420, cy, 'translateY(-30px)'), this.toc(700, cy), this.toc(1080, cy)], 1050); await this.zuch(c + 176, mix, 50, 1);
  },
};

/* dlaždica v zozname hier (120 × 80): žirafia hlava, slonie telo, kačacie nohy */
// dlaždica kreslí to isté zviera ako hra (žirafoslon na kačacích nohách), orezy má vlastné, lebo v zozname hier defs hry nie sú
KRESBY_HIER.zvieromix = () => { const z = zmZviera(['zirafa', 'slon', 'kacka']).replaceAll('zmc-', 'zmd-').replaceAll('stroke-width="8"', 'stroke-width="16"').replaceAll('stroke-width="4"', 'stroke-width="8"'), id = [...new Set([...z.matchAll(/#zmd-([\w-]+)/g)].map(m => m[1]))];
  return `<defs>${id.map(i => `<clipPath id="zmd-${i}"><path d="${zmClip[i]}"/></clipPath>`).join('')}</defs><path d="M8 74H112" stroke="var(--dk)" stroke-width="3"/><g transform="translate(50 73) scale(.3)">${z}</g>
  <path d="M106 34l-9 9M106 43v-9h-9" fill="none" stroke="var(--coral)" stroke-width="3.500"/><path d="M15 20l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="var(--sun)" stroke-width="2.400"/>`; };
Object.defineProperty(OBR_HRY, 'zvieromix', { enumerable: true, configurable: true, get() { const v = `<svg class="hra-kresba" viewBox="0 0 120 80" aria-hidden="true"><g ${HI} stroke-width="3">${KRESBY_HIER.zvieromix()}</g></svg>`; Object.defineProperty(OBR_HRY, 'zvieromix', { value: v, enumerable: true }); return v; } });

/* 5.1 Moja dedinka: Cesta mesiaca, úlohy týždňa a truhličky (vzhľad a ovládanie; pravidlá a dáta sú v 25-dedinka-data.js, objekt `Dedinka`).
   Vstup z dedinky: drevený smerovník pri ceste (nie odznak) a truhlička, ktorá v dedinke stojí, kým čaká. Štýly: 62-dedinka-cesta.css.
   Oslavy podľa troch veľkostí z 5.0: malá (úloha splnená = tichý štítok), stredná (zastávka cesty, truhlička), veľká (zlatá zastávka na konci cesty). */
const CT_MESIACE = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
const krokyText = n => n + (n === 1 ? ' krok' : n >= 2 && n <= 4 ? ' kroky' : ' krokov');

// otvorená knižka pri ceste (kapitola príbehu)
const CT_KNIHA = '<svg viewBox="0 0 48 40" aria-hidden="true" stroke="#120F33" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M3 9Q13 2 24 8 35 2 45 9V35Q34 29 24 35 14 29 3 35z" fill="var(--kn-o, #D8604C)"/><path d="M6 6Q15 1 24 7 33 1 42 6V30Q33 25 24 31 15 25 6 30z" fill="var(--kn-p, #FFF9E8)"/><path d="M24 7V31" fill="none" stroke-width="1.8"/><path d="M10 12q5 -2 10 0M10 17q5 -2 10 0M28 12q5 -2 10 0M28 17q5 -2 10 0" fill="none" stroke-width="1.5" opacity=".45"/></svg>';
// zástupné kresby vecí, ktoré ešte nemá Dedinka: [mesiac, kresba, výrez]
const CT_ZASTUP = { sane: [12, 'b', '-52 -62 104 76'], 'ladova-sova': [1, 'a', '-46 -84 92 92'], 'ladovy-palac': [1, 'stavba', '-74 -166 148 176'], 'balonovy-obluk': [2, 'b', '-44 -88 92 96'], 'strom-masiek': [2, 'strom', '-46 -106 96 114'], sapito: [2, 'stavba', '-74 -136 148 144'],
  'strom-s-hniezdom': [3, 'strom', '-46 -96 92 104'], 'vodny-mlyncek': [3, 'stavba', '-46 -112 122 122'], 'kvetinovy-voz': [5, 'b', '-44 -60 88 68'] };
// kresby pierok a oblečenia na Pro ceste (na postavičke ich kreslí 43-x-sova.js)
const ctRam = (t, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true" stroke="#120F33" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${t}</svg>`;
const CT_PRO = {
  pierko: k => { const [a, b, c] = [['#7CC8FF', '#CFEBFF', '#3E7FC4'], ['#B79CFF', '#E6DAFF', '#7A5CD0'], ['#FF9CC4', '#FFDCEA', '#D05C90'], ['#FFD25A', '#FFF1BE', '#C98A1E']][(k - 1) % 4]; return ctRam(`<path d="M14 54Q8 26 26 13 40 4 54 8 57 24 46 38 34 50 18 48z" fill="${a}"/><path d="M20 44Q18 26 32 16 42 9 51 11 40 18 32 28 25 37 20 44z" fill="${b}" stroke="none"/><path d="M8 60Q20 34 47 14" fill="none"/><path d="M22 41l-7 -4M28 33l-7 -5M35 25l-6 -6M26 37l12 3M33 29l12 1M40 21l10 -1" fill="none" stroke="${c}" stroke-width="2"/><path d="M46 36l-8 0M22 47l4 -6" fill="none" stroke-width="1.8"/>`); },
  'ladova-koruna': () => ctRam('<path d="M8 46L5 20l13 11L25 10l7 17 7 -17 7 21 13 -11 -3 26z" fill="#9FDCFF"/><path d="M25 10l3 34h-8L18 31zM46 31l-3 13h-8l4 -34z" fill="#E4F6FF" stroke="none"/><path d="M8 46h48v9H8z" fill="#5CA8E0"/><path d="M32 28l5 7 -5 8 -5 -8z" fill="#fff" stroke-width="1.800"/><circle cx="5" cy="18" r="3.500" fill="#fff"/><circle cx="25" cy="9" r="3.500" fill="#fff"/><circle cx="39" cy="9" r="3.500" fill="#fff"/><circle cx="59" cy="18" r="3.500" fill="#fff"/><path d="M14 50.500h12" fill="none" stroke="#fff" stroke-width="2"/>'),
  'polarna-ziara': () => ctRam('<rect x="5" y="7" width="54" height="50" rx="12" fill="#152460"/><path d="M8 34Q16 12 26 26T44 20 56 14V26Q48 32 40 34T24 40 8 46z" fill="#5CF0C8" stroke="none" opacity=".85"/><path d="M8 26Q18 8 28 18T56 12V18Q44 24 34 26T18 30 8 36z" fill="#B48CFF" stroke="none" opacity=".8"/><path d="M6 50L18 38l8 8 10 -12 22 17q-2 6 -10 6H16Q8 57 6 50z" fill="#E8F6FF"/><circle cx="16" cy="15" r="1.500" fill="#fff" stroke="none"/><circle cx="46" cy="38" r="1.300" fill="#fff" stroke="none"/><circle cx="34" cy="12" r="1.300" fill="#fff" stroke="none"/>'),
  skraboska: () => ctRam('<path d="M48 24q14 -8 11 -21 -13 3 -16 17z" fill="#35C8B8"/><path d="M40 20Q42 6 32 3 27 14 34 22z" fill="#FF7AB0"/><path d="M5 25q14 -8 27 -1 13 -7 27 1 -1 23 -17 23 -7 0 -10 -9 -3 9 -10 9Q6 48 5 25z" fill="#FFC94A"/><path d="M12 32q8 -5 14 2 -6 7 -14 -2zM52 32q-8 -5 -14 2 6 7 14 -2z" fill="#4A2470"/><path d="M32 25v7" fill="none" stroke-width="2"/><circle cx="32" cy="24" r="3.500" fill="#FF6B8A" stroke-width="1.800"/><path d="M9 27q9 -4 16 -1" fill="none" stroke="#FFF6D2" stroke-width="2.200"/>'),
  balonik: () => ctRam('<path d="M31 41q-6 8 0 13t-2 9" fill="none"/><path d="M31 40C12 34 10 5 31 4S50 34 31 40z" fill="#FF6B8A"/><path d="M27 40h8l-4 -5z" fill="#D8486A"/><path d="M19 20q1 -9 8 -11" fill="none" stroke="#fff" stroke-width="3.200"/>'),
  snezienky: () => ctRam('<ellipse cx="32" cy="38" rx="25" ry="14" fill="none" stroke-width="8"/><ellipse cx="32" cy="38" rx="25" ry="14" fill="none" stroke="#5FAE5C" stroke-width="4"/>' + [[10, 30], [21, 23], [34, 21], [47, 25], [55, 34]].map(([x, y]) => `<path d="M${x} ${y - 5}q-8 3 -6 13l3 -3 3 5 3 -5 3 3q2 -10 -6 -13z" fill="#fff" stroke-width="2"/>`).join('') + '<path d="M14 48q-8 2 -9 8 9 1 9 -8zM50 48q8 2 9 8 -9 1 -9 -8z" fill="#7CC96A" stroke-width="2"/>'),
  dazdnik: () => ctRam('<path d="M32 8V52q0 7 6 7t6 -6" fill="none" stroke-width="5"/><path d="M32 8V52q0 7 6 7t6 -6" fill="none" stroke="#FFE0B0" stroke-width="2"/><path d="M4 34C6 14 20 7 32 7S58 14 60 34q-5 -5 -9.500 0 -4.500 -5 -9 0 -4.500 -5 -9.500 0 -4.500 -5 -9 0 -4.500 -5 -9.500 0Q9 29 4 34z" fill="#7CC8F0"/><path d="M23 34C23 18 28 9 32 7c4 2 9 11 9 27q-4.500 -5 -9 0 -4.500 -5 -9 0z" fill="#FFF1D6" stroke-width="2"/><path d="M11 25q4 -9 12 -13" fill="none" stroke="#fff" stroke-width="2.600"/>'),
  darcek: () => ctRam('<path d="M9 28h46v29H9z" fill="#5C8CE0"/><path d="M5 18h54v11H5z" fill="#7CA8F0"/><path d="M27 18h10v39H27z" fill="#FFD25A"/><path d="M32 18Q14 16 18 7q7 -4 14 11 7 -15 14 -11 4 9 -14 11z" fill="#FFD25A"/>'),
};

const DedCesta = {
  mes: null, // mesiac, ktorého cesta je práve na obrazovke (null = tento mesiac)
  // ---------- kresby ----------
  // kresba truhličky (truhla, truhlaSvg) a jej otváranie (otvor) sú v 27b-dedinka-truhla.js
  truhlaMeno: t => (DED_TRUHLY[t] || DED_TRUHLY.drevo).n,
  // kresba veci v rámčeku (medailón, karta výberu)
  vecSvg(id) { const k = dedKresba(id); return k ? dedinkaKresby.svg(k, { popis: '' }) : ''; },
  // ---------- scéna dedinky: smerovník a čakajúca truhlička ----------
  scena() {
    const v = [], d = typeof Dedinka !== 'undefined' ? Dedinka.ziskaj() : null; if (!d) return v;
    const s = Dedinka.cestaStav(), cak = Dedinka.cakajuTruhly(), t = cak.includes('zlato') ? 'zlato' : cak.includes('striebro') ? 'striebro' : cak.includes('drevo') ? 'drevo' : cak[0];
    const cakaOdmena = s ? s.dostupne : 0, X = DS_X;
    const smer = `<g transform="translate(${X + 70} 628) scale(.9)" stroke-width="2.4"><path d="M-4 1l1-51h7l1 51z" fill="var(--dv-drevo-d)"/>${dsPata()}<path d="M-30 -62h70l12 11-12 11h-70a3 3 0 0 1-3-3v-16a3 3 0 0 1 3-3z" fill="var(--dv-drevo)"/>
      <path d="M-28 -58.500h64" stroke="var(--dv-biela)" stroke-width="1.8" opacity=".4"/><path d="M-28 -43h16M18 -43h19M-29 -50.500h5M40 -52h6" fill="none" stroke="var(--dv-drevo-d)" stroke-width="1.6"/>
      <text x="2" y="-46" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="13" fill="var(--dv-biela)" stroke="none">Cesta</text>
      <path d="M10 -33l3.200 6.500 7.100 1-5.200 5 1.300 7.100-6.400-3.400-6.400 3.400 1.300-7.100-5.200-5 7.100-1z" fill="var(--sun)" stroke-width="1.8" transform="translate(-4 -2)"/>
      ${cakaOdmena > 0 ? `<g transform="translate(46 -70)"><circle r="10" fill="var(--coral)" stroke-width="2.2"/><text y="4.2" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="12" fill="#fff" stroke="none">${cakaOdmena}</text></g>` : ''}</g>`;
    v.push({ y: 628, html: DedScena.tuk('cesta', `Cesta mesiaca${s ? ': ' + s.n : ''}${cakaOdmena ? ', čaká odmena' : ''}. Otvoriť`, smer) });
    if (t) v.push({ y: 618, html: DedScena.tuk('truhla', `${this.truhlaMeno(t)} čaká. Otvoriť`, `<g transform="translate(${X - 84} 618) scale(.78)"><g class="tr-v-dedinke">${this.truhla(t)}</g><path d="${dsTrs(-40, 4, 1.1)}${dsTrs(41, 4, 1)}${dsTrs(-24, 7, .7)}${dsTrs(20, 7.5, .6)}" fill="var(--ds-trava)" stroke="none"/></g>`, ' ds-truhla') });
    return v;
  },
  // zreteľný vstup na Cestu v hornej časti dedinky (vľavo pod nadpisom, oproti Stavať); počet = čakajúce odmeny
  vstup() {
    const c = typeof Dedinka !== 'undefined' && Dedinka.cestaStav(), n = ((c && c.dostupne) || 0) + Dedinka.cakajuTruhly().length;
    return `<button class="btn ds-cesta-vstup" data-cesta-vstup aria-label="Cesta mesiaca${n ? ', čaká ' + n + (n === 1 ? ' odmena' : n < 5 ? ' odmeny' : ' odmien') : ''}"><svg class="ds-cv-ik" viewBox="0 0 32 32" aria-hidden="true"><circle cx="17" cy="14" r="13" fill="#FFE9A0" opacity=".3"/><path d="M20 4.5a10 10 0 1 0 7.5 15.2a8.2 8.2 0 0 1-7.5-15.2z" fill="#FFF0BE" stroke="#120F33" stroke-width="2.2" stroke-linejoin="round"/><circle cx="14" cy="17" r="1.6" fill="#EDCB78"/><circle cx="17.5" cy="22" r="1.1" fill="#EDCB78"/><path d="M11 10.5a7 7 0 0 1 3.5-4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/><path class="ds-cv-hv" d="M27 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#FFF6D2"/><path class="ds-cv-hv b" d="M5 23l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7z" fill="#FFF6D2"/></svg>Cesta mesiaca${n ? `<b class="ds-cv-n">${n}</b>` : ''}</button>`;
  },
  klik(d) {
    if (d === 'cesta') { Zvuk.play('whoosh'); DedCestaNoc.farby(+Dedinka.mesiac().slice(5, 7)); DedCestaNoc.prechod(() => { this.mes = null; this.prisiel = true; st.view = 'cesta'; Render.nova = true; render(); }); return true; } // posun nahor do noci
    if (d === 'truhla') { const c = Dedinka.cakajuTruhly(); if (c.length) { Zvuk.play('pop'); this.otvor(c.includes('zlato') ? 'zlato' : c.includes('striebro') ? 'striebro' : c.includes('drevo') ? 'drevo' : c[0]); } return true; }
    return false;
  },
  // ---------- obrazovka Cesta mesiaca ----------
  nazovMesiaca(m) { return CT_MESIACE[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4); },
  odmenaInfo(o) { // { n: názov, ikona: html, truhla }
    if (o.typ === 'truhla') return { n: this.truhlaMeno(o.t), ikona: this.truhlaSvg(o.t), truhla: o.t };
    return { n: DED_VEC[o.id].n, ikona: this.vecSvg(o.id) };
  },
  // nočná scéna (kresba v 27b-dedinka-cesta-noc.js): navrchu nadpis a postup, pod ním mesiac, cesta zdola od dedinky nahor, pod dedinkou úlohy týždňa.
  // Od januára 2027 ide vedľa hlavnej cesty Pro chodník (CestaPro v 41-x-cesta.js). Dnešné úlohy sú stále na očiach hore vpravo, pri ceste sú kapitoly príbehu.
  html() {
    try { CestaUlohy.prepocitaj(); } catch (e) { SvetomX.chyba('cesta', e); }
    const d = Dedinka.ziskaj(), s = d && Dedinka.cestaStav(this.mes || undefined);
    const spat = pip => `<div class="ct-lista"><button class="btn ct-spat" data-cesta-spat aria-label="Späť do dedinky">${ikn('spat')}<span>Dedinka</span></button>${pip}</div>`;
    if (!s) return `<section class="ct ct-noc" aria-label="Cesta mesiaca">${spat('')}<p class="ct-prazdno">Cesta sa pripravuje.</p></section>`;
    DedCestaNoc.farby(+s.mes.slice(5, 7));
    const dosl = Math.min(DED_ZASTAVOK, Math.floor(s.kroky / DED_KROKOV)), tento = s.mes === d.cesta.mes, proc = s.dalsia ? (DED_KROKOV - s.dalsia) / DED_KROKOV : 1;
    const ul = tento ? Dedinka.ulohy() : [], dnes = tento ? CestaUlohy.denne() : [], cak = Dedinka.cakajuTruhly(), staremesiace = tento ? Object.keys(d.cesta.min || {}).sort() : [], pro = CestaPro.stav(s);
    const sc = DedCestaNoc.rozlozenie(DED_ZASTAVOK, +s.mes.slice(5, 7), !!pro), N = DED_ZASTAVOK, cil = dosl >= N && !s.dalsia; sc.cil = cil; sc.x = !!(pro && pro.x); const plne = k => k < dosl ? 1 : k === dosl && k < N ? proc : dosl >= N && !s.dalsia ? 1 : 0;
    const kde = (x, y) => `left:${(x / 4).toFixed(2)}%;top:${(y / sc.H * 100).toFixed(3)}%`;
    const stopy = s.zastavky.map(z => {
      const o = this.odmenaInfo(z.odmena), stav = z.vzate ? 'vzate' : z.dost ? 'dost' : (z.i === dosl + 1 ? 'nasl' : 'caka'), [x, y] = sc.body[z.i];
      const popis = `Zastávka ${z.i}: ${o.n}. ${z.vzate ? 'Vyzdvihnuté' : z.dost ? 'Vyzdvihnúť' : 'Ešte ' + (z.i === dosl + 1 ? krokyText(s.dalsia) : 'nie')}`;
      return `<div class="ct-stop ${stav}${o.truhla ? ' ct-tr' : ''}${x > 200 ? ' vpravo' : ''}" style="${kde(x, y)};--m:${(1 - (z.i - 1) * .006).toFixed(3)}">
        <button class="ct-med" data-cesta-stop="${z.i}" aria-label="${esc(popis)}"><span class="ct-ik">${o.ikona}</span>${z.vzate ? `<span class="ct-ok">${ikn('check')}</span>` : ''}</button>
        <span class="ct-n">${z.i}</span>${stav === 'dost' || stav === 'nasl' ? `<span class="ct-nazov">${esc(o.n)}</span>` : ''}${stav === 'nasl' ? `<span class="ct-tu">Ešte ${krokyText(s.dalsia)}</span>` : ''}</div>`; // názvy len tam, kde dieťa práve je; ostatné povie ťuknutie
    }).join('');
    const proStopy = pro ? pro.zastavky.map(z => {
      const o = this.proInfo(z.odmena), stav = z.vzate ? 'vzate' : !pro.x ? 'zamk' : z.dost ? 'dost' : 'caka', [x, y] = sc.proBody[z.i * 2], blizko = pro.x && (stav === 'dost' || (stav === 'caka' && z.i * 2 <= dosl + 2));
      return `<div class="x-cesta-stop ${stav}${z.odmena.typ === 'kostym' ? ' velka' : ''}" style="${kde(x, y)};--m:${(1 - z.i * .01).toFixed(2)}"><button class="x-cesta-med" data-x="cesta:pro" data-i="${z.i}" aria-label="${esc(`Pro cesta ${z.i}: ${o.n}. ${z.vzate ? 'Vyzdvihnuté' : !pro.x ? 'Patrí do Svetom X' : z.dost ? 'Vyzdvihnúť' : 'Zastávka ' + z.i * 2})}`)}"><span class="ct-ik">${o.ikona}</span>${z.vzate ? `<span class="ct-ok">${ikn('check')}</span>` : !pro.x ? `<span class="x-cesta-zam">${ikn('zamok')}</span>` : ''}</button>${blizko ? `<span class="ct-nazov">${esc(o.n)}</span>` : ''}</div>`;
    }).join('') + `<button class="x-cesta-znacka" style="${kde(306, sc.body[1][1] + 52)}" ${pro.x ? 'data-x="cesta:znacka"' : 'data-x-zamok="Pro cesta"'}>${SvetomX.znak()}<span>Pro cesta</span></button>` : '';
    // kapitoly príbehu: knižky pri ceste
    const otv = CestaPribeh.otvorene(s), pre = CestaPribeh.precitane(s.mes), kx = i => sc.proBody ? (sc.body[i][0] + sc.proBody[i][0]) / 2 + 2 : sc.body[i][0] + (sc.body[i][0] > 200 ? -98 : 98);
    const knihy = [[sc.proBody ? 106 : 292, sc.body[1][1] + 104], ...[7, 15, 23].map(i => [kx(i), sc.body[i][1]]), [66, 432]].map(([x, y], i) => { const o = i < otv, nova = o && !(pre & (1 << i));
      return `<button class="x-cesta-kn${o ? '' : ' zamk'}${nova ? ' nova' : ''}" data-x="cesta:kniha" data-i="${i}" style="${kde(x, y)}" aria-label="Príbeh, kapitola ${i + 1}${o ? (nova ? ', nová' : '') : ', otvorí sa na zastávke ' + CESTA_KAPITOLY[i]}">${CT_KNIHA}<b>${i + 1}</b></button>`; }).join('');
    // Múdra sedí pri zastávke, kde dieťa práve je
    const [mx, my] = dosl ? sc.body[dosl] : [sc.body[0][0] + 8, sc.body[0][1] + 60], mudraTu = `<span class="dz-miesto x-cesta-mudra" data-miesto="cesta" data-vyraz="${cil ? 'radost' : 'ahoj'}" style="${kde(dosl ? mx - 62 : mx - 78, my)}"></span>`;
    const body = u => `<span class="ct-ul-p" aria-label="${u.postup} z ${u.ciel}">${u.ciel > 8 ? `<i class="dlhy"><em style="width:${Math.round(u.postup / u.ciel * 100)}%"></em></i>` : Array.from({ length: u.ciel }, (_, i) => `<i class="${i < u.postup ? 'z' : ''}"></i>`).join('')}</span>`;
    const uloha = u => `<button class="x-cesta-ul${u.hotovo ? ' hotovo' : ''}" data-x="cesta:kam" data-kam="${u.kam || { temy3: 'temy', hry2: 'hry' }[u.id] || 'domov'}"><span class="x-cesta-zet" aria-hidden="true">${ikn(u.hotovo ? 'check' : u.ik || 'hviezda')}</span><span class="ct-ul-n">${esc(u.n)}</span>${u.ciel > 1 ? body(u) : ''}<span class="cena ct-ul-k">+${u.kroky}</span></button>`;
    const hot = dnes.filter(u => u.hotovo).length, pip = dnes.length ? `<button class="x-cesta-pip${this.dnesOtv ? ' otv' : ''}" data-x="cesta:dnes" aria-expanded="${!!this.dnesOtv}" aria-controls="x-cesta-dnes" aria-label="Úlohy na dnes: ${hot} z ${dnes.length}"><span>Dnes</span>${dnes.map(u => `<i class="${u.hotovo ? 'z' : ''}">${ikn(u.hotovo ? 'check' : u.ik)}</i>`).join('')}</button>
      <section class="x-cesta-dnes${this.dnesOtv ? ' otv' : ''}" id="x-cesta-dnes" aria-label="Úlohy na dnes"><h2 class="ct-h2">Úlohy na dnes</h2>${dnes.map(uloha).join('')}${ul.length ? `<button class="x-cesta-tyz" data-x="cesta:tyzden">Úlohy týždňa<b>${ul.filter(u => u.hotovo).length}/${ul.length}</b>${ikn('dole')}</button>` : ''}</section>` : '';
    return `<section class="ct ct-noc dv-nocny${tento ? '' : ' ct-stary'}${cil ? ' ct-cil' : ''}${pro ? ' x-cesta-dve' : ''}${this.prisiel && !tiche ? ' x-cesta-pride' : ''}" aria-label="Cesta mesiaca">${spat(pip)}<button class="btn ct-viest" data-cesta-viest aria-label="Prejsť po ceste k mesiacu"><svg class="ct-viest-ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>K mesiacu</span></button>
      <header class="ct-hlava"><h1 class="ct-nadpis">${esc(s.n)}</h1><p class="ct-mes">${this.nazovMesiaca(s.mes)}</p>
        <div class="ct-pas"><span class="ct-pas-v" style="width:${Math.round(proc * 100)}%"></span></div>
        <p class="ct-tx">${s.dalsia ? `Zastávka ${dosl} z ${DED_ZASTAVOK}. Ešte ${krokyText(s.dalsia)} do ďalšej.` : 'Si pri mesiaci! Cesta je prejdená.'}</p>
        ${s.dostupne > 0 ? `<button class="btn wide ct-vezmi" data-cesta-vezmi>${s.dostupne === 1 ? 'Vyzdvihnúť odmenu' : 'Vyzdvihnúť odmenu (' + s.dostupne + ')'}${ikn('sipka', 'za')}</button>` : ''}
        ${pro && pro.dostupne > 0 ? `<button class="btn wide dve" data-x="cesta:provsetko">${pro.dostupne === 1 ? 'Odmena z Pro cesty' : 'Odmeny z Pro cesty (' + pro.dostupne + ')'}</button>` : ''}
        ${cak.length && tento ? `<button class="btn wide dve ct-truhla" data-cesta-truhla><span class="ct-truhla-ik">${this.truhlaSvg(cak.includes('zlato') ? 'zlato' : cak.includes('striebro') ? 'striebro' : cak[0])}</span>Otvoriť truhličku${cak.length > 1 ? ' (' + cak.length + ')' : ''}</button>` : ''}
        ${staremesiace.map(m => { const t = Dedinka.cestaStav(m); return t && t.dostupne > 0 ? `<button class="btn wide dve" data-cesta-mes="${m}">Z minulého mesiaca ti čakajú odmeny: ${esc(t.n)} (${t.dostupne})</button>` : ''; }).join('')}
        ${!tento ? `<button class="btn wide dve" data-cesta-mes="">Späť na tento mesiac</button>` : ''}
      </header>
      ${SvetomX.html('cesta', s)}
      <div class="ct-scena"><div class="ct-cesta" style="aspect-ratio:${DedCestaNoc.W} / ${sc.H}">${DedCestaNoc.svetla(sc)}${DedCestaNoc.svg(sc, plne)}${stopy}${proStopy}${knihy}${mudraTu}</div></div>
      <footer class="ct-dole">
        ${SvetomX.html('cestaUlohy', s)}
        ${ul.length ? `<section class="ct-ulohy" aria-label="Úlohy týždňa"><h2 class="ct-h2">Úlohy týždňa</h2><ul>${ul.map(u => `<li class="ct-ul${u.hotovo ? ' hotovo' : ''}">${uloha(u)}</li>`).join('')}</ul><p class="ct-pozn">Každá hviezda je jeden krok. Nič nepadá, odmeny počkajú.</p></section>` : ''}
        <button class="btn wide dve ct-spat-dole" data-cesta-spat>${ikn('spat')}Späť do dedinky</button>
      </footer>
    </section>`;
  },
  dnesOtv: false,
  // ---------- Pro cesta ----------
  // kresba Pro odmeny: vec z Dedinky má svoju, kým ju Dedinka nepozná, zastúpi ju kresba mesiaca
  proInfo(o) {
    if (o.typ === 'ded' || o.typ === 'dar') { const v = this.vecSvg(o.id), z = CT_ZASTUP[o.id]; return { n: o.n, ikona: v || (z ? DedCestaNoc.kus(...z) : CT_PRO.darcek()) }; }
    if (o.typ === 'kostym') { let m = ''; try { m = mudra('radost', { kostym: o.id, tien: false }); } catch (e) { m = mudra('radost'); } return { n: o.n, ikona: `<span class="x-cesta-kostym">${m}</span>` }; }
    return { n: o.n, ikona: o.typ === 'pierko' ? CT_PRO.pierko(o.k) : CT_PRO[o.id] ? CT_PRO[o.id]() : CT_PRO.darcek() };
  },
  proVezmi(i) { const r = CestaPro.vezmi(i, this.mes || undefined); if (!r.ok) { if (r.chyba === 'plno') toast('Skrinka Svetom X je plná.'); return r; } render(); this.oslava({ i, o: r.odmena, pro: true, zlata: r.odmena.typ === 'kostym' }); return r; },
  akcia(akcia, b, d) {
    const s = Dedinka.ziskaj() && Dedinka.cestaStav(this.mes || undefined); if (!s) return; const p = CestaPro.stav(s), i = +d.i;
    if (akcia === 'dnes') { this.dnesOtv = !this.dnesOtv; Zvuk.play('tap'); b.classList.toggle('otv', this.dnesOtv); b.setAttribute('aria-expanded', this.dnesOtv); document.getElementById('x-cesta-dnes').classList.toggle('otv', this.dnesOtv); }
    else if (akcia === 'kam') { this.dnesOtv = false; Zvuk.play('whoosh'); go(d.kam); }
    else if (akcia === 'tyzden') { const e = document.querySelector('.ct-ulohy'); this.zavriDnes(); if (e) e.scrollIntoView({ block: 'center', behavior: tiche ? 'auto' : 'smooth' }); }
    else if (akcia === 'kniha') { if (i < CestaPribeh.otvorene(s)) this.kniha(s, i); else { Zvuk.play('tap'); toast(`Kapitola ${i + 1} sa otvorí na zastávke ${CESTA_KAPITOLY[i]}.`); } }
    else if (akcia === 'provsetko') { const z = p && p.x && p.zastavky.find(x => x.dost && !x.vzate); if (z) this.proVezmi(z.i); }
    else if (akcia === 'znacka') { Zvuk.play('tap'); toast('Pro cesta: odmena pri každej druhej zastávke.'); }
    else if (akcia === 'pro' && p) {
      const z = p.zastavky[i - 1]; if (!z) return; const n = z.odmena.n;
      if (z.vzate) { Zvuk.play('tap'); toast(`${n}: už vyzdvihnuté.`); } else if (!p.x) SvetomX.patri('Pro cesta'); else if (z.dost) this.proVezmi(i); else { Zvuk.play('tap'); toast(`${n}: príde na zastávke ${i * 2}.`); }
    }
  },
  zavriDnes() { this.dnesOtv = false; try { document.querySelectorAll('.x-cesta-pip.otv, .x-cesta-dnes.otv').forEach(e => { e.classList.remove('otv'); if (e.tagName === 'BUTTON') e.setAttribute('aria-expanded', 'false'); }); } catch (e) { /* test */ } },
  // ---------- knižka príbehu ----------
  // obrázok kapitoly: krajina mesiaca, kamarát, Múdra a veci; každá kapitola má inú zostavu
  knihaObr(m, i) {
    const F = DedCestaNoc.tema(m), r = DedCestaNoc.rnd(m * 17 + i * 5 + 3), k = (co, x, y, s, z) => `<g transform="translate(${x} ${y}) scale(${z ? -s : s} ${s})">${F[co]()}</g>`;
    let hv = ''; for (let j = 0; j < 34; j++) hv += `<circle cx="${(r() * 320).toFixed(0)}" cy="${(r() * 120).toFixed(0)}" r="${(.6 + r() * 1.3).toFixed(1)}" fill="#FFF8DE" opacity="${(.4 + r() * .5).toFixed(2)}"/>`;
    const Z = [
      k('strom', 40, 158, .8) + k('strom', 288, 152, .7, 1) + k('stavba', 226, 150, .62) + k('kam', 118, 184, 1.25),
      k('strom', 292, 156, .95) + k('a', 226, 166, .95) + k('kam', 158, 190, 1.05, 1) + k('lampa', 44, 58, .9),
      k('a', 56, 168, 1.05) + k('b', 262, 176, 1.1) + k('kam', 160, 186, 1.2) + k('lampa', 116, 50, .7) + k('lampa', 214, 62, .8),
      k('strom', 34, 156, .95) + k('strom', 88, 150, .7, 1) + k('b', 214, 182, 1.25) + k('kam', m === 7 ? 270 : 282, 188, m === 7 ? .95 : 1.05, 1),
      k('stavba', 160, 160, .98) + k('strom', 30, 164, .8) + k('strom', 296, 164, .8, 1) + k('kam', 252, 192, 1) + k('lampa', 58, 56, .8) + k('lampa', 268, 52, .8),
    ][i];
    return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ctk-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${F.nebo[0]}"/><stop offset="1" stop-color="${F.nebo[2]}"/></linearGradient></defs><rect width="320" height="200" fill="url(#ctk-n)"/>${hv}
      <circle cx="${[262, 128, 286, 150, 160][i]}" cy="${[38, 36, 30, 40, 40][i]}" r="${i === 4 ? 34 : 19}" fill="#FFF2C6"/>${i === 4 ? '<circle cx="160" cy="40" r="60" fill="#FFF2C6" opacity=".18"/>' : ''}
      <g stroke="${CTO}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"><path d="M-10 132Q60 104 140 126T330 116V210H-10z" fill="${F.kopce[1]}"/><path d="M-10 158Q80 136 170 152T330 146V210H-10z" fill="${F.kopce[3]}"/>${Z}</g></svg>`;
  },
  kniha(s, i) {
    if (document.querySelector('.x-okno')) return; const el = document.createElement('div'), kde = document.activeElement, m = +s.mes.slice(5, 7), otv = CestaPribeh.otvorene(s), kluc = kde && kde.dataset && kde.dataset.i; let zmena = false;
    el.className = 'okruh-okno x-okno x-cesta-okno'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', CestaPribeh.nazov(s.mes));
    const kresli = () => {
      if (!(CestaPribeh.precitane(s.mes) & (1 << i))) { CestaPribeh.precitaj(s.mes, i); zmena = true; }
      el.innerHTML = `<div class="x-cesta-kniha"><div class="x-cesta-obr">${this.knihaObr(m, i)}<span class="x-cesta-obr-m m${i}">${mudra(['zvedava', 'ahoj', 'premysla', 'povzbudenie', 'radost'][i], { tien: false })}</span></div>
        <div class="x-cesta-str"><p class="x-cesta-kap">Kapitola ${i + 1} z 5</p><h2>${esc(CestaPribeh.nazov(s.mes))}</h2><p class="x-cesta-text" aria-live="polite">${esc(CestaPribeh.text(s.mes, i))}</p>
        <div class="x-cesta-list"><button class="btn kruh dve" data-k="-1" aria-label="Predošlá kapitola"${i ? '' : ' disabled'}>${ikn('spat')}</button><button class="btn" data-x-zavri>Zavrieť</button><button class="btn kruh dve" data-k="1" aria-label="Ďalšia kapitola"${i + 1 < otv ? '' : ' disabled'}>${ikn('sipka')}</button></div></div></div>`;
    };
    const zavri = () => { if (el.classList.contains('pryc')) return; document.removeEventListener('keydown', kl, true); el.classList.add('pryc'); setTimeout(() => el.remove(), 250); if (zmena && st.view === 'cesta') render(); const z = kluc !== undefined && document.querySelector(`.x-cesta-kn[data-i="${kluc}"]`); if (z) z.focus({ preventScroll: true }); };
    const kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); zavri(); } };
    el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { e.stopPropagation(); if (b.disabled) return; i += +b.dataset.k; Zvuk.play('whoosh'); kresli(); el.querySelector('[data-x-zavri]').focus({ preventScroll: true }); } else if (e.target === el || e.target.closest('[data-x-zavri]')) { e.stopPropagation(); Zvuk.play('tap'); zavri(); } });
    kresli(); document.addEventListener('keydown', kl, true); document.body.appendChild(el); Zvuk.play('pop'); el.querySelector('[data-x-zavri]').focus({ preventScroll: true });
  },
  prisiel: false, // po príchode na Cestu sa pohľad zdola (od dedinky) posunie na aktuálnu zastávku; pri ďalšom prekreslení ostane, kde je
  po() {
    try { document.body.classList.add('ct-noc-on'); } catch (x) { /* test */ }
    this.viestStav(); setTimeout(() => this.viestStav(), 500); if (!this.prisiel) return; this.prisiel = false;
    try {
      const e = document.querySelector('.ct-stop.dost, .ct-stop.nasl') || document.querySelector('.ct-stop:last-of-type'); if (!e || !e.getBoundingClientRect) return;
      const ciel = () => Math.max(0, e.getBoundingClientRect().top + window.pageYOffset - innerHeight * .5);
      if (tiche) { window.scrollTo(0, ciel()); return; }
      const sc = document.querySelector('.ct-scena'); window.scrollTo(0, Math.max(ciel(), sc ? sc.getBoundingClientRect().bottom + window.pageYOffset - innerHeight : 0)); // začne dole pri dedinke
      setTimeout(() => { try { window.scrollTo({ top: ciel(), behavior: 'smooth' }); } catch (x) { /* nič */ } }, 650);
      this.dosadni();
    } catch (x) { /* test bez prehliadača */ }
  },
  // Múdra priletí a hviezdy sa rozžiaria, až keď posun dobehne: naraz by príchod na telefóne sekal (merané pri 4× spomalení)
  dosadni() {
    const e = document.querySelector('.x-cesta-pride'); if (!e) return; let y = -1, stoji = 0, n = 0;
    const pozri = () => {
      if (!e.isConnected) return; stoji = Math.abs(pageYOffset - y) < 1 ? stoji + 1 : 0; y = pageYOffset;
      if (stoji < 2 && ++n < 30) { setTimeout(pozri, 100); return; }
      e.classList.remove('x-cesta-pride'); DzSova.naplanuj();
    };
    setTimeout(pozri, 850);
  },
  // tlačidlo „K mesiacu“: pomaly prevedie po ceste hore k mesiacu; keď je mesiac na očiach, vráti ťa na tvoju zastávku
  viestStav() {
    try {
      const b = document.querySelector('[data-cesta-viest]'), m = document.querySelector('.ct-mesiac'); if (!b || !m) return;
      const r = m.getBoundingClientRect(), hore = r.top > -8 && r.top + r.height / 2 < innerHeight * .88;
      const dl = document.querySelector('.ct-dole'); b.classList.toggle('skry', !!dl && dl.getBoundingClientRect().top < b.getBoundingClientRect().top); // pri úlohách dole by zakrývalo text
      const nove = hore ? 'dole' : 'hore'; if (b.dataset.stav === nove) return; b.dataset.stav = nove; // text sa prepíše len pri zmene, nie pri každom posune
      b.classList.toggle('dole', hore); b.querySelector('span').textContent = hore ? 'Moja zastávka' : 'K mesiacu'; b.setAttribute('aria-label', hore ? 'Vrátiť sa na moju zastávku' : 'Prejsť po ceste k mesiacu');
    } catch (x) { /* test */ }
  },
  viest() {
    try {
      const m = document.querySelector('.ct-mesiac'); if (!m) return; Zvuk.play('whoosh');
      const hore = document.querySelector('[data-cesta-viest]').classList.contains('dole');
      const e = document.querySelector('.ct-stop.dost, .ct-stop.nasl') || document.querySelector('.ct-stop:last-of-type');
      const hl = document.querySelector('.ct-hlava'), cielHore = () => { const r = m.getBoundingClientRect(); return Math.max(0, r.top + r.height / 2 + pageYOffset - innerHeight * .4, hl ? hl.getBoundingClientRect().bottom + pageYOffset + 6 : 0); }; // karta s postupom je už mimo, Späť ju neprekrýva
      const cielDole = () => e ? Math.max(0, e.getBoundingClientRect().top + pageYOffset - innerHeight * .5) : 0;
      const cil = hore ? cielDole() : cielHore(), od = pageYOffset, d = cil - od;
      if (tiche || Math.abs(d) < 8) { scrollTo(0, cil); this.viestStav(); return; }
      // pomalá jazda: mesiac sa približuje, kým sa dieťa nedotkne obrazovky
      const trv = Math.min(5200, Math.max(2200, Math.abs(d) * 1.25)), t0 = performance.now(); let koniec = false;
      const stoj = () => { koniec = true; ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(u => removeEventListener(u, stoj, true)); };
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(u => addEventListener(u, stoj, { capture: true, passive: true }));
      const krok = t => { if (koniec) return; const k = Math.min(1, (t - t0) / trv), q = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo(0, od + d * q); if (k < 1) requestAnimationFrame(krok); else stoj(); };
      requestAnimationFrame(krok);
    } catch (x) { /* test */ }
  },
  spat() { Zvuk.play('whoosh'); Prechod.spusti('', () => { st.view = 'dedinka'; Render.nova = true; render(); scrollTo(0, 0); }); },
  // ---------- zastávka: vyzdvihnutie a oslava ----------
  vezmi(i) {
    const m = this.mes || undefined, r = Dedinka.cestaVezmi(i, m); if (!r.ok) return r;
    const o = r.odmena, zlata = o.typ === 'truhla' && o.t === 'zlato';
    render(); this.oslava({ i, o, r, zlata }); return r;
  },
  stop(i) {
    const s = Dedinka.cestaStav(this.mes || undefined), z = s && s.zastavky[i - 1]; if (!z) return;
    if (z.dost && !z.vzate) { this.vezmi(i); return; }
    Zvuk.play('tap'); const o = this.odmenaInfo(z.odmena);
    toast(z.vzate ? `${o.n}: už vyzdvihnuté.` : i === Math.floor(s.kroky / DED_KROKOV) + 1 ? `${o.n}: ešte ${krokyText(s.dalsia)}.` : `${o.n}: príde, keď sa dostaneš na zastávku ${i}.`);
  },
  vezmiVsetko() { const s = Dedinka.cestaStav(this.mes || undefined), z = s && s.zastavky.find(x => x.dost && !x.vzate); if (z) this.vezmi(z.i); },
  // stredná oslava (zlatá zastávka = veľká: viac lúčov a veľký zvuk); nič sa nehromadí, ďalšia počká v rade Oslavy
  // pro = odmena z Pro cesty: vlastná kresba, štítok a veta
  oslava({ i, o, r = {}, zlata, pro }) {
    Oslavy.pridaj(() => {
      const el = document.createElement('div'), inf = pro ? this.proInfo(o) : this.odmenaInfo(o), truhla = o.typ === 'truhla', duplikat = !!r.hviezdy;
      el.className = 'os-stredna ct-oslava' + (zlata ? ' ct-velka' : '') + (pro ? ' x-cesta-os' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Odmena zo zastávky ' + i + ': ' + inf.n);
      const luce = Array.from({ length: zlata ? 18 : 14 }, (_, k) => { const n = zlata ? 18 : 14, a = k * 360 / n * Math.PI / 180, b = (k * 360 / n + 12) * Math.PI / 180; return `<path d="M180 190L${(180 + 600 * Math.cos(a)).toFixed(0)} ${(190 + 600 * Math.sin(a)).toFixed(0)}L${(180 + 600 * Math.cos(b)).toFixed(0)} ${(190 + 600 * Math.sin(b)).toFixed(0)}z"/>`; }).join('');
      el.innerHTML = `<svg class="osr-luce" viewBox="0 0 360 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g>${luce}</g></svg>
        <div class="osr-obsah"><div class="ct-os-vec" aria-hidden="true">${inf.ikona}</div>
        <section class="karta osr-karta"><span class="pec osr-stitok">${pro ? 'Pro cesta ' : 'Zastávka '}${i}</span><h2 class="n0">${esc(inf.n)}!</h2>
          <p class="tx">${truhla ? (zlata ? 'Koniec cesty! Čaká ťa zlatá truhlička.' : 'Čaká ťa truhlička. Vyberieš si z troch vecí.') : duplikat ? 'Túto vec už máš, preto dostávaš 10 hviezd.' : pro ? o.kde : 'Je v tvojom batohu.'}</p>
          ${duplikat ? `<span class="cena osr-cena">${ikn('hviezda')}+${r.hviezdy}</span>` : ''}
          ${truhla ? `<button class="btn wide" data-ct-os="otvor">Otvoriť${ikn('sipka', 'za')}</button><button class="btn wide dve" data-ct-os="zavri">Neskôr</button>` : `<button class="btn wide" data-ct-os="zavri">Zavrieť</button>`}</section></div>`;
      document.body.appendChild(el);
      Zvuk.play(zlata ? 'oslava-velka' : 'oslava-stredna'); vibruj(30); setTimeout(() => el.classList.add('dopadla'), 60);
      const kl = e => { if (e.key === 'Escape') zavri(); };
      let zavrete = false;
      const zavri = (potom) => { if (zavrete) return; zavrete = true; document.removeEventListener('keydown', kl); el.classList.add('pryc'); setTimeout(() => { el.remove(); if (potom) potom(); else Oslavy.dalsia(); }, 300); };
      document.addEventListener('keydown', kl);
      el.addEventListener('click', e => {
        e.stopPropagation(); const b = e.target.closest('[data-ct-os]'); if (!b) return; Zvuk.play('tap');
        zavri(b.dataset.ctOs === 'otvor' ? () => { Oslavy.dalsia(); this.otvor(o.t); } : null);
      });
      const b = el.querySelector('[data-ct-os]'); if (b && b.focus) b.focus({ preventScroll: true });
    });
  },
  // malá oslava: úloha týždňa splnená, kroky pribudli (tichý štítok, žiadne okno)
  ulohaHotova(u) {
    try { Zvuk.play('oslava-mala'); toast(`Úloha splnená: ${u.n}. +${krokyText(u.kroky)} na ceste.`); } catch (e) { /* test bez prehliadača */ }
  },
};

document.addEventListener('click', e => {
  const t = e.target && e.target.closest && e.target.closest('[data-cesta-spat], [data-cesta-stop], [data-cesta-vezmi], [data-cesta-truhla], [data-cesta-mes], [data-cesta-vstup], [data-cesta-viest]'); if (!t || Prechod.bezi) return;
  e.stopImmediatePropagation();
  if (t.hasAttribute('data-cesta-vstup')) DedCesta.klik('cesta');
  else if (t.hasAttribute('data-cesta-viest')) DedCesta.viest();
  else if (t.hasAttribute('data-cesta-spat')) DedCesta.spat();
  else if (t.hasAttribute('data-cesta-stop')) DedCesta.stop(+t.dataset.cestaStop);
  else if (t.hasAttribute('data-cesta-vezmi')) DedCesta.vezmiVsetko();
  else if (t.hasAttribute('data-cesta-truhla')) { const c = Dedinka.cakajuTruhly(); if (c.length) DedCesta.otvor(c.includes('zlato') ? 'zlato' : c.includes('striebro') ? 'striebro' : c.includes('drevo') ? 'drevo' : c[0]); }
  else if (t.hasAttribute('data-cesta-mes')) { DedCesta.mes = t.dataset.cestaMes || null; DedCesta.prisiel = true; Render.nova = true; render(); }
}, true);

let viestCaka = false; // stav tlačidla „K mesiacu“ sa pri skrolovaní mení najviac raz za snímok
addEventListener('scroll', () => { if (viestCaka || typeof st === 'undefined' || st.view !== 'cesta') return; viestCaka = true; requestAnimationFrame(() => { viestCaka = false; DedCesta.viestStav(); }); }, { passive: true });

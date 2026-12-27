/* 5.1 Moja dedinka: Cesta mesiaca, úlohy týždňa a truhličky (vzhľad a ovládanie; pravidlá a dáta sú v 25-dedinka-data.js, objekt `Dedinka`).
   Vstup z dedinky: drevený smerovník pri ceste (nie odznak) a truhlička, ktorá v dedinke stojí, kým čaká. Štýly: 62-dedinka-cesta.css.
   Oslavy podľa troch veľkostí z 5.0: malá (úloha splnená = tichý štítok), stredná (zastávka cesty, truhlička), veľká (zlatá zastávka na konci cesty). */
const CT_MESIACE = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
const krokyText = n => n + (n === 1 ? ' krok' : n >= 2 && n <= 4 ? ' kroky' : ' krokov');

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
    if (d === 'cesta') { Zvuk.play('whoosh'); DedCestaNoc.prechod(() => { this.mes = null; this.prisiel = true; st.view = 'cesta'; Render.nova = true; render(); }); return true; } // posun nahor do noci
    if (d === 'truhla') { const c = Dedinka.cakajuTruhly(); if (c.length) { Zvuk.play('pop'); this.otvor(c.includes('zlato') ? 'zlato' : c.includes('striebro') ? 'striebro' : c.includes('drevo') ? 'drevo' : c[0]); } return true; }
    return false;
  },
  // ---------- obrazovka Cesta mesiaca ----------
  nazovMesiaca(m) { return CT_MESIACE[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4); },
  odmenaInfo(o) { // { n: názov, ikona: html, truhla }
    if (o.typ === 'truhla') return { n: this.truhlaMeno(o.t), ikona: this.truhlaSvg(o.t), truhla: o.t };
    return { n: DED_VEC[o.id].n, ikona: this.vecSvg(o.id) };
  },
  // nočná scéna (kresba v 27b-dedinka-cesta-noc.js): navrchu nadpis a postup, pod ním mesiac, cesta zdola od dedinky nahor, pod dedinkou úlohy týždňa
  html() {
    const d = Dedinka.ziskaj(), s = d && Dedinka.cestaStav(this.mes || undefined);
    const spat = `<div class="ct-lista"><button class="btn ct-spat" data-cesta-spat aria-label="Späť do dedinky">${ikn('spat')}<span>Dedinka</span></button></div>`;
    if (!s) return `<section class="ct ct-noc" aria-label="Cesta mesiaca">${spat}<p class="ct-prazdno">Cesta sa pripravuje.</p></section>`;
    const dosl = Math.min(DED_ZASTAVOK, Math.floor(s.kroky / DED_KROKOV)), tento = s.mes === d.cesta.mes, proc = s.dalsia ? (DED_KROKOV - s.dalsia) / DED_KROKOV : 1;
    const ul = tento ? Dedinka.ulohy() : [], cak = Dedinka.cakajuTruhly(), staremesiace = tento ? Object.keys(d.cesta.min || {}).sort() : [];
    const sc = DedCestaNoc.rozlozenie(DED_ZASTAVOK), N = DED_ZASTAVOK, cil = dosl >= N && !s.dalsia; sc.cil = cil; const plne = k => k < dosl ? 1 : k === dosl && k < N ? proc : dosl >= N && !s.dalsia ? 1 : 0;
    const stopy = s.zastavky.map(z => {
      const o = this.odmenaInfo(z.odmena), stav = z.vzate ? 'vzate' : z.dost ? 'dost' : (z.i === dosl + 1 ? 'nasl' : 'caka'), [x, y] = sc.body[z.i];
      const popis = `Zastávka ${z.i}: ${o.n}. ${z.vzate ? 'Vyzdvihnuté' : z.dost ? 'Vyzdvihnúť' : 'Ešte ' + (z.i === dosl + 1 ? krokyText(s.dalsia) : 'nie')}`;
      return `<div class="ct-stop ${stav}${o.truhla ? ' ct-tr' : ''}${x > 200 ? ' vpravo' : ''}" style="left:${(x / 4).toFixed(2)}%;top:${(y / sc.H * 100).toFixed(3)}%;--m:${(1 - (z.i - 1) * .006).toFixed(3)}">
        <button class="ct-med" data-cesta-stop="${z.i}" aria-label="${esc(popis)}"><span class="ct-ik">${o.ikona}</span>${z.vzate ? `<span class="ct-ok">${ikn('check')}</span>` : ''}</button>
        <span class="ct-n">${z.i}</span><span class="ct-nazov">${esc(o.n)}</span>${stav === 'nasl' ? `<span class="ct-tu">Ešte ${krokyText(s.dalsia)}</span>` : ''}</div>`;
    }).join('');
    const uloha = u => `<li class="ct-ul${u.hotovo ? ' hotovo' : ''}"><span class="ct-ul-pip" aria-hidden="true">${u.hotovo ? ikn('check') : ''}</span><span class="ct-ul-n">${esc(u.n)}</span>
      <span class="ct-ul-p" aria-label="${u.postup} z ${u.ciel}">${Array.from({ length: u.ciel }, (_, i) => `<i class="${i < u.postup ? 'z' : ''}"></i>`).join('')}</span><span class="cena ct-ul-k">+${u.kroky}</span></li>`;
    return `<section class="ct ct-noc dv-nocny${tento ? '' : ' ct-stary'}${cil ? ' ct-cil' : ''}" aria-label="Cesta mesiaca">${spat}<button class="btn ct-viest" data-cesta-viest aria-label="Prejsť po ceste k mesiacu"><svg class="ct-viest-ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>K mesiacu</span></button>
      <header class="ct-hlava"><h1 class="ct-nadpis">${esc(s.n)}</h1><p class="ct-mes">${this.nazovMesiaca(s.mes)}</p>
        <div class="ct-pas"><span class="ct-pas-v" style="width:${Math.round(proc * 100)}%"></span></div>
        <p class="ct-tx">${s.dalsia ? `Zastávka ${dosl} z ${DED_ZASTAVOK}. Ešte ${krokyText(s.dalsia)} do ďalšej.` : 'Si pri mesiaci! Cesta je prejdená.'}</p>
        ${s.dostupne > 0 ? `<button class="btn wide ct-vezmi" data-cesta-vezmi>${s.dostupne === 1 ? 'Vyzdvihnúť odmenu' : 'Vyzdvihnúť odmenu (' + s.dostupne + ')'}${ikn('sipka', 'za')}</button>` : ''}
        ${cak.length && tento ? `<button class="btn wide dve ct-truhla" data-cesta-truhla><span class="ct-truhla-ik">${this.truhlaSvg(cak.includes('zlato') ? 'zlato' : cak.includes('striebro') ? 'striebro' : cak[0])}</span>Otvoriť truhličku${cak.length > 1 ? ' (' + cak.length + ')' : ''}</button>` : ''}
        ${staremesiace.map(m => { const t = Dedinka.cestaStav(m); return t && t.dostupne > 0 ? `<button class="btn wide dve" data-cesta-mes="${m}">Z minulého mesiaca ti čakajú odmeny: ${esc(t.n)} (${t.dostupne})</button>` : ''; }).join('')}
        ${!tento ? `<button class="btn wide dve" data-cesta-mes="">Späť na tento mesiac</button>` : ''}
      </header>
      ${SvetomX.html('cesta', s)}
      <div class="ct-scena"><div class="ct-cesta" style="aspect-ratio:${DedCestaNoc.W} / ${sc.H}">${DedCestaNoc.svetla(sc)}${DedCestaNoc.svg(sc, plne)}${stopy}</div></div>
      <footer class="ct-dole">
        ${SvetomX.html('cestaUlohy', s)}
        ${ul.length ? `<section class="ct-ulohy" aria-label="Úlohy týždňa"><h2 class="ct-h2">Úlohy týždňa</h2><ul>${ul.map(uloha).join('')}</ul></section>` : ''}
        <p class="ct-pozn">Každá získaná hviezda a každá splnená úloha je jeden krok. Nič nepadá, odmeny počkajú.</p>
        <button class="btn wide dve ct-spat-dole" data-cesta-spat>${ikn('spat')}Späť do dedinky</button>
      </footer>
    </section>`;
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
    } catch (x) { /* test bez prehliadača */ }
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
  oslava({ i, o, r, zlata }) {
    Oslavy.pridaj(() => {
      const el = document.createElement('div'), inf = this.odmenaInfo(o), truhla = o.typ === 'truhla', duplikat = !!r.hviezdy;
      el.className = 'os-stredna ct-oslava' + (zlata ? ' ct-velka' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Odmena zo zastávky ' + i + ': ' + inf.n);
      const luce = Array.from({ length: zlata ? 18 : 14 }, (_, k) => { const n = zlata ? 18 : 14, a = k * 360 / n * Math.PI / 180, b = (k * 360 / n + 12) * Math.PI / 180; return `<path d="M180 190L${(180 + 600 * Math.cos(a)).toFixed(0)} ${(190 + 600 * Math.sin(a)).toFixed(0)}L${(180 + 600 * Math.cos(b)).toFixed(0)} ${(190 + 600 * Math.sin(b)).toFixed(0)}z"/>`; }).join('');
      el.innerHTML = `<svg class="osr-luce" viewBox="0 0 360 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g>${luce}</g></svg>
        <div class="osr-obsah"><div class="ct-os-vec" aria-hidden="true">${inf.ikona}</div>
        <section class="karta osr-karta"><span class="pec osr-stitok">Zastávka ${i}</span><h2 class="n0">${esc(inf.n)}!</h2>
          <p class="tx">${truhla ? (zlata ? 'Koniec cesty! Čaká ťa zlatá truhlička.' : 'Čaká ťa truhlička. Vyberieš si z troch vecí.') : duplikat ? 'Túto vec už máš, preto dostávaš 10 hviezd.' : 'Je v tvojom batohu.'}</p>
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

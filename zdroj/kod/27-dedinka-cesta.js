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
    const smer = `<g transform="translate(${X + 70} 628) scale(.9)" stroke-width="2.4"><ellipse cx="6" cy="1" rx="30" ry="5" fill="var(--ink)" opacity=".16" stroke="none"/>
      <path d="M-3 0v-50h7v50z" fill="var(--dv-drevo-d)"/><path d="M-30 -62h70l12 11-12 11h-70a3 3 0 0 1-3-3v-16a3 3 0 0 1 3-3z" fill="var(--dv-drevo)"/>
      <path d="M-26 -57h60" stroke="var(--dv-biela)" stroke-width="2" opacity=".45"/>
      <text x="2" y="-46" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="13" fill="var(--dv-biela)" stroke="none">Cesta</text>
      <path d="M10 -33l3.200 6.500 7.100 1-5.200 5 1.300 7.100-6.400-3.400-6.400 3.400 1.300-7.100-5.200-5 7.100-1z" fill="var(--sun)" stroke-width="1.8" transform="translate(-4 -2)"/>
      ${cakaOdmena > 0 ? `<g transform="translate(46 -70)"><circle r="10" fill="var(--coral)" stroke-width="2.2"/><text y="4.2" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="12" fill="#fff" stroke="none">${cakaOdmena}</text></g>` : ''}</g>`;
    v.push({ y: 628, html: DedScena.tuk('cesta', `Cesta mesiaca${s ? ': ' + s.n : ''}${cakaOdmena ? ', čaká odmena' : ''}. Otvoriť`, smer) });
    if (t) v.push({ y: 618, html: DedScena.tuk('truhla', `${this.truhlaMeno(t)} čaká. Otvoriť`, `<g transform="translate(${X - 84} 618) scale(.78)"><g class="tr-v-dedinke">${this.truhla(t)}</g></g>`, ' ds-truhla') });
    return v;
  },
  // zreteľný vstup na Cestu v hornej časti dedinky (vľavo pod nadpisom, oproti Stavať); počet = čakajúce odmeny
  vstup() {
    const c = typeof Dedinka !== 'undefined' && Dedinka.cestaStav(), n = ((c && c.dostupne) || 0) + Dedinka.cakajuTruhly().length;
    return `<button class="btn ds-cesta-vstup" data-cesta-vstup aria-label="Cesta mesiaca${n ? ', čaká ' + n + (n === 1 ? ' odmena' : n < 5 ? ' odmeny' : ' odmien') : ''}"><svg class="ds-cv-ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 22c4-5-3-8 1-12 3-3 7-1 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="4" r="2.2" fill="var(--sun)" stroke="currentColor" stroke-width="1.6"/></svg>Cesta mesiaca${n ? `<b class="ds-cv-n">${n}</b>` : ''}</button>`;
  },
  klik(d) {
    if (d === 'cesta') { Zvuk.play('whoosh'); Prechod.spusti('Cesta mesiaca', () => { this.mes = null; st.view = 'cesta'; Render.nova = true; render(); scrollTo(0, 0); }); return true; }
    if (d === 'truhla') { const c = Dedinka.cakajuTruhly(); if (c.length) { Zvuk.play('pop'); this.otvor(c.includes('zlato') ? 'zlato' : c.includes('striebro') ? 'striebro' : c.includes('drevo') ? 'drevo' : c[0]); } return true; }
    return false;
  },
  // ---------- obrazovka Cesta mesiaca ----------
  nazovMesiaca(m) { return CT_MESIACE[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4); },
  odmenaInfo(o) { // { n: názov, ikona: html, truhla }
    if (o.typ === 'truhla') return { n: this.truhlaMeno(o.t), ikona: this.truhlaSvg(o.t), truhla: o.t };
    return { n: DED_VEC[o.id].n, ikona: this.vecSvg(o.id) };
  },
  html() {
    const d = Dedinka.ziskaj(), s = d && Dedinka.cestaStav(this.mes || undefined);
    const hore = `<button class="btn kruh dve ct-x" data-cesta-spat aria-label="Späť do dedinky">${ikn('zavriet')}</button>`;
    if (!s) return `<section class="ct" aria-label="Cesta mesiaca">${hore}<p class="ct-prazdno">Cesta sa pripravuje.</p></section>`;
    const dosl = Math.min(DED_ZASTAVOK, Math.floor(s.kroky / DED_KROKOV)), tento = s.mes === d.cesta.mes, proc = s.dalsia ? (DED_KROKOV - s.dalsia) / DED_KROKOV : 1;
    const ul = tento ? Dedinka.ulohy() : [], cak = Dedinka.cakajuTruhly(), staremesiace = tento ? Object.keys(d.cesta.min || {}).sort() : [];
    // stopy: medailóny na vlnovke zhora nadol; vyplnená časť cesty siaha po aktuálnu zastávku
    const R = 106, H = DED_ZASTAVOK * R + 56, px = i => 50 + [0, 22, 0, -22][i % 4], py = i => 52 + i * R;
    const body = Array.from({ length: DED_ZASTAVOK + 1 }, (_, i) => [i === 0 ? 50 : px(i - 1), i === 0 ? 14 : py(i - 1)]);
    const cesta = body.map((p, i) => { if (!i) return `M${p[0]} ${p[1]}`; const q = body[i - 1], m = (q[1] + p[1]) / 2; return `C${q[0]} ${m} ${p[0]} ${m} ${p[0]} ${p[1]}`; }).join('');
    const stopy = s.zastavky.map(z => {
      const o = this.odmenaInfo(z.odmena), stav = z.vzate ? 'vzate' : z.dost ? 'dost' : (z.i === dosl + 1 ? 'nasl' : 'caka');
      const popis = `Zastávka ${z.i}: ${o.n}. ${z.vzate ? 'Vyzdvihnuté' : z.dost ? 'Vyzdvihnúť' : 'Ešte ' + (z.i === dosl + 1 ? krokyText(s.dalsia) : 'nie')}`;
      return `<div class="ct-stop ${stav}${o.truhla ? ' ct-tr' : ''}" style="left:${px(z.i - 1)}%;top:${py(z.i - 1)}px">
        <button class="ct-med" data-cesta-stop="${z.i}" aria-label="${esc(popis)}"><span class="ct-ik">${o.ikona}</span>${z.vzate ? `<span class="ct-ok">${ikn('check')}</span>` : ''}</button>
        <span class="ct-n">${z.i}</span><span class="ct-nazov">${esc(o.n)}</span></div>`;
    }).join('');
    const uloha = u => `<li class="ct-ul${u.hotovo ? ' hotovo' : ''}"><span class="ct-ul-pip" aria-hidden="true">${u.hotovo ? ikn('check') : ''}</span><span class="ct-ul-n">${esc(u.n)}</span>
      <span class="ct-ul-p" aria-label="${u.postup} z ${u.ciel}">${Array.from({ length: u.ciel }, (_, i) => `<i class="${i < u.postup ? 'z' : ''}"></i>`).join('')}</span><span class="cena ct-ul-k">+${u.kroky}</span></li>`;
    return `<section class="ct${tento ? "" : " ct-stary"}" aria-label="Cesta mesiaca">
      <header class="ct-hlava">${hore}<h1 class="ct-nadpis">${esc(s.n)}</h1><p class="ct-mes">${this.nazovMesiaca(s.mes)}</p>
        <div class="ct-pas"><span class="ct-pas-v" style="width:${Math.round(proc * 100)}%"></span></div>
        <p class="ct-tx">${s.dalsia ? `Zastávka ${dosl} z ${DED_ZASTAVOK}. Ešte ${krokyText(s.dalsia)} do ďalšej.` : 'Cesta je prejdená.'}</p>
        <p class="ct-pozn">Každá získaná hviezda a každá splnená úloha je jeden krok. Nič nepadá, odmeny počkajú.</p>
        ${s.dostupne > 0 ? `<button class="btn wide ct-vezmi" data-cesta-vezmi>${s.dostupne === 1 ? 'Vyzdvihnúť odmenu' : 'Vyzdvihnúť odmenu (' + s.dostupne + ')'}${ikn('sipka', 'za')}</button>` : ''}
        ${cak.length && tento ? `<button class="btn wide dve ct-truhla" data-cesta-truhla><span class="ct-truhla-ik">${this.truhlaSvg(cak.includes('zlato') ? 'zlato' : cak.includes('striebro') ? 'striebro' : cak[0])}</span>Otvoriť truhličku${cak.length > 1 ? ' (' + cak.length + ')' : ''}</button>` : ''}
      </header>
      ${ul.length ? `<section class="ct-ulohy" aria-label="Úlohy týždňa"><h2 class="ct-h2">Úlohy týždňa</h2><ul>${ul.map(uloha).join('')}</ul></section>` : ''}
      ${staremesiace.length ? `<div class="ct-stare">${staremesiace.map(m => { const t = Dedinka.cestaStav(m); return t && t.dostupne > 0 ? `<button class="btn dve" data-cesta-mes="${m}">Z minulého mesiaca ti čakajú odmeny: ${esc(t.n)} (${t.dostupne})</button>` : ''; }).join('')}</div>` : ''}
      ${!tento ? `<div class="ct-stare"><button class="btn dve" data-cesta-mes="">Späť na tento mesiac</button></div>` : ''}
      <div class="ct-cesta" style="height:${H}px"><svg class="ct-vlnka" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
        <path d="${cesta}" class="ct-obrys"/><path d="${cesta}" pathLength="100" class="ct-zakl"/><path d="${cesta}" pathLength="100" class="ct-hotova" style="stroke-dasharray:${(Math.min(1, (dosl + proc) / DED_ZASTAVOK) * 100).toFixed(2)} 100"/></svg>${stopy}</div>
    </section>`;
  },
  po() {
    try {
      const e = document.querySelector('.ct-stop.dost, .ct-stop.nasl'); // posun na najbližšiu odmenu alebo zastávku
      if (e && e.getBoundingClientRect) setTimeout(() => { try { window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.pageYOffset - 300)); } catch (x) { /* test */ } }, 30);
    } catch (x) { /* test bez prehliadača */ }
  },
  spat() { Zvuk.play('whoosh'); Prechod.spusti('Moja dedinka', () => { st.view = 'dedinka'; Render.nova = true; render(); }); },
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
  const t = e.target && e.target.closest && e.target.closest('[data-cesta-spat], [data-cesta-stop], [data-cesta-vezmi], [data-cesta-truhla], [data-cesta-mes], [data-cesta-vstup]'); if (!t || Prechod.bezi) return;
  e.stopImmediatePropagation();
  if (t.hasAttribute('data-cesta-vstup')) DedCesta.klik('cesta');
  else if (t.hasAttribute('data-cesta-spat')) DedCesta.spat();
  else if (t.hasAttribute('data-cesta-stop')) DedCesta.stop(+t.dataset.cestaStop);
  else if (t.hasAttribute('data-cesta-vezmi')) DedCesta.vezmiVsetko();
  else if (t.hasAttribute('data-cesta-truhla')) { const c = Dedinka.cakajuTruhly(); if (c.length) DedCesta.otvor(c.includes('zlato') ? 'zlato' : c.includes('striebro') ? 'striebro' : c.includes('drevo') ? 'drevo' : c[0]); }
  else if (t.hasAttribute('data-cesta-mes')) { DedCesta.mes = t.dataset.cestaMes || null; Render.nova = true; render(); scrollTo(0, 0); }
}, true);

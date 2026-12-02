// 5.2 dizajn od dizajnérov: kresby dlaždíc Domova, bidielko Múdrej, strom múdrosti za lístkom Domova a let Múdrej pri posúvaní.
// Kresby majú tmavý obrys var(--dz-ink) (v Mesačnom režime svetlý), farby cez premenné --dz-* zo 70-dizajn.css (deň aj noc).

const DzKresby = {
  // Angličtina: tri bubliny rozhovoru, v prvej „Hi!“, druhá píše (bodky), tretia so srdiečkom
  ang: () => `<svg class="dz-kr" viewBox="0 0 64 52" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <g transform="rotate(-8 22 16)"><path d="M6 6h30a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H18l-7 6v-6H6a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#52B6FF"/>
        <path d="M7 9.5h12" stroke="#BFE7FF" stroke-width="2.4" opacity=".9"/>
        <text x="21" y="22" text-anchor="middle" font-family="Svetom Ruka, sans-serif" font-weight="700" font-size="12" fill="#fff" stroke="none">Hi!</text></g>
      <g transform="rotate(7 48 30)"><path d="M40 22h17a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-2v5l-6-5h-9a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#5BC56B"/>
        <circle cx="43.5" cy="30" r="1.7" fill="#fff" stroke="none"/><circle cx="48.5" cy="30" r="1.7" fill="#fff" stroke="none"/><circle cx="53.5" cy="30" r="1.7" fill="#fff" stroke="none"/></g>
      <g transform="rotate(-12 20 42)"><path d="M13 36h13a3.5 3.5 0 0 1 3.5 3.5v5a3.5 3.5 0 0 1-3.5 3.5h-8l-5 3v-3a3.5 3.5 0 0 1-3.5-3.5v-5A3.5 3.5 0 0 1 13 36z" fill="#FF6A4D"/>
        <path d="M19.5 45.5c-3-2-4.2-3.4-4.2-4.8a1.9 1.9 0 0 1 3.4-1.1h1.6a1.9 1.9 0 0 1 3.4 1.1c0 1.4-1.2 2.8-4.2 4.8z" fill="#fff" stroke="none"/></g></g></svg>`,
  // Objavuj: veľká lupa, otáznik, malá lupa a iskričky
  objavuj: () => `<svg class="dz-kr" viewBox="0 0 64 52" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M36.5 31.5l9 9" stroke-width="6.5"/><path d="M36.5 31.5l9 9" stroke="#9A5B2E" stroke-width="3.6"/>
      <circle cx="28" cy="22" r="13" fill="#7A5AF8"/><circle cx="28" cy="22" r="9.5" fill="#BFE7FF"/>
      <path d="M22.5 18.5a7 7 0 0 1 5-4" stroke="#fff" stroke-width="2.6" fill="none"/>
      <path d="M52 8.5a4.5 4.5 0 1 1 6 4.2c-1.2.5-1.6 1.2-1.6 2.6" fill="none" stroke="#E79C00" stroke-width="3"/><circle cx="56.4" cy="20" r="1.8" fill="#E79C00" stroke="none"/>
      <circle cx="10" cy="40" r="5" fill="#FFF6E3"/><path d="M13.6 43.6l4 4" stroke-width="3"/>
      <path d="M52 34l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z" fill="#FFC533" stroke-width="1.4"/>
      <circle cx="8" cy="12" r="2" fill="#FF6A4D" stroke-width="1.4"/></g></svg>`,
  // domček Múdrej: konár vyrastá z pravého okraja obrazovky (lístie stromu mimo obrazovky), na ňom malá búdka so šindľovou
  // strechou a okrúhlym vchodom (v noci svieti), pod konárom visí lampáš. Múdra sedí na konári pred búdkou.
  domcek: () => `<svg class="dz-dom-svg" viewBox="0 0 200 92" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <circle class="dz-noc" cx="52" cy="76" r="14" fill="url(#dz-dom-ziara)" stroke="none"/>
      <path d="M52 58v7" fill="none" stroke-width="1.4"/>
      <path d="M48.5 66h7l1 2.3v7l-1 2h-7l-1-2v-7z" fill="var(--dz-lampas)"/><path d="M48 66h8M48 77.3h8" stroke-width="2.2"/>
      <path d="M50.5 69v5.5M53.5 69v5.5" fill="none" stroke-width="1" opacity=".5"/>
      <path d="M204 47C160 49 100 51 40 46c-6-.5-9 2-8.6 4.8.3 2.6 3.2 4.4 8.6 4.6 60 3 120 7 164 10z" fill="var(--dz-drevo)"/>
      <path d="M200 52c-40-.5-92-1.6-150-4.6" fill="none" stroke="var(--dz-drevo-l)" stroke-width="2"/>
      <path d="M196 61c-30-1.4-60-2.6-88-3.6M120 54.5c-10 .4-20 .2-28-.4M82 56c-8 .6-14 .4-20-.2" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.5" opacity=".85"/>
      <ellipse cx="128" cy="57.5" rx="2.6" ry="1.6" fill="var(--dz-drevo-d)" stroke-width="1.2"/>
      <path d="M78 50c-4-8-4-15 1-21" fill="none" stroke-width="4.6"/><path d="M78 50c-4-8-4-15 1-21" fill="none" stroke="var(--dz-drevo)" stroke-width="2.4"/>
      <path d="M79 29c3-7 10-9 16-7-2 7-9 10-16 7zM77 37c-7-3-13-1-15 4 6 3 12 1 15-4z" fill="var(--dz-list)" stroke-width="1.6"/>
      <path d="M80 28l12-5M76 38l-12 3" fill="none" stroke="var(--dz-list-d)" stroke-width="1.2"/>
      <path d="M58 56c-2 6 0 11 5 14 1-6-1-11-5-14z" fill="var(--dz-list-l)" stroke-width="1.6"/>
      <path d="M144 50l-2 5M174 51l2 5" fill="none" stroke="var(--dz-drevo-d)" stroke-width="3"/>
      <path d="M143 50V25h32v25z" fill="var(--dz-dom)"/>
      <path d="M143 33.5h32M143 42h32" fill="none" stroke="var(--dz-dom-d)" stroke-width="1.4" opacity=".8"/>
      <path d="M143 25h32v4c-11 2-21 2-32 0z" fill="var(--dz-dom-d)" stroke="none" opacity=".5"/>
      <circle cx="159" cy="37" r="7" fill="var(--dz-drevo-l)"/><circle cx="159" cy="37" r="4.8" fill="var(--dz-diera)"/>
      <circle class="dz-noc" cx="159" cy="37" r="4.8" fill="url(#dz-dom-svetlo)" stroke="none"/>
      <path d="M155.8 34.6a3.8 3.8 0 0 1 2.4-1.8" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity=".55"/>
      <path d="M159 45v5" stroke-width="2.8"/><path d="M159 45v5" stroke="var(--dz-drevo-l)" stroke-width="1.2"/>
      <path d="M137 28l22-19 22 19" fill="none" stroke-width="10"/>
      <path d="M137 28l22-19 22 19" fill="none" stroke="var(--dz-strecha)" stroke-width="6.6"/>
      <path d="M141 27.5l18-15.5 18 15.5z" fill="var(--dz-strecha)" stroke="none"/>
      <path d="M144 25q3.5 3 7 0q3.5 3 7 0q3.5 3 7 0q3.5 3 7 0M150 19.5q3 2.6 6 0q3 2.6 6 0q3 2.6 6 0M155 14.5q2 2 4 0q2 2 4 0" fill="none" stroke="var(--dz-strecha-d)" stroke-width="1.3"/>
      <path d="M140 25.5l15-13" fill="none" stroke="var(--dz-strecha-l)" stroke-width="1.6" opacity=".85"/>
      <circle cx="159" cy="8" r="2.6" fill="var(--dz-strecha-d)"/>
      <path d="M186 6c6-4 14-3 18 2-4 5-12 6-18-2zM180 20c4-6 12-8 18-4-3 6-11 8-18 4zM190 30c5-4 11-4 14 0-3 4-9 5-14 0zM176 40c3-5 9-7 14-5-2 5-8 7-14 5z" fill="var(--dz-list)" stroke-width="1.6"/>
      <path d="M187 6.5c5-1 10-.5 15 1.5M181 19.5c5-2 10-3 15-3.5M191 30c4-1 8-1 12 0" fill="none" stroke="var(--dz-list-d)" stroke-width="1.1"/>
      <defs><radialGradient id="dz-dom-svetlo"><stop offset="0" stop-color="#FFE9A6"/><stop offset=".7" stop-color="#FFC533"/><stop offset="1" stop-color="#E08A1E"/></radialGradient>
        <radialGradient id="dz-dom-ziara"><stop offset="0" stop-color="#FFE29A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE29A" stop-opacity="0"/></radialGradient></defs></g></svg>`,
};

// Strom múdrosti za lístkom Domova: tlačidlo so stromčekom a kvapkou posunie obsah Domova dole a odkryje strom
const DomStrom = {
  sc() { return document.querySelector('.dz-strom-sc'); },
  otvoreny() { const c = document.body && document.body.classList; return !!(c && c.contains && c.contains('dz-strom-on')); },
  html() { return st.dietaId ? `<section class="dz-strom-sc" aria-label="Môj strom" aria-hidden="true" inert><div class="ms-karta"></div></section>` : ''; },
  prepni() { if (this.otvoreny()) this.zavri(); else this.otvor(); },
  otvor() {
    const sc = this.sc(); if (!sc) { Strom.ukaz(); return; }
    sc.querySelector('.ms-karta').innerHTML = Strom.html();
    const scena = sc.querySelector('.ms-sc'); if (scena) scena.insertAdjacentHTML('beforeend', '<span class="dz-miesto dz-m-strom" data-miesto="strom" data-vyraz="radost"></span>');
    sc.inert = false; sc.removeAttribute('aria-hidden');
    document.documentElement.style.setProperty('--dz-sh', sc.offsetHeight + 'px');
    document.body.classList.add('dz-strom-on');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Zvuk.play('okno'); Haptika.hraj('tuk');
    const x = sc.querySelector('[data-strom-zavri]'); if (x && x.focus) x.focus({ preventScroll: true });
    DzSova.naplanuj(); // Múdra preletí k stromu (miesto sa meria bez posunu obsahu)
  },
  zavri(ticho) {
    const sc = this.sc(); document.body.classList.remove('dz-strom-on');
    if (sc) { sc.inert = true; sc.setAttribute('aria-hidden', 'true'); }
    if (!ticho) Zvuk.play('zavri');
    DzSova.naplanuj();
  },
};
document.addEventListener('click', e => {
  const sc = e.target.closest && e.target.closest('.dz-strom-sc'); if (!sc) return;
  e.stopPropagation();
  Strom.klik(e, sc, () => DomStrom.zavri(true));
}, true);
// ťuknutie na odsunutý lístok (vykúka pod stromom) ho vráti späť
document.addEventListener('click', e => {
  if (!DomStrom.otvoreny() || !document.body.classList.contains('domov-v')) return;
  if (e.target.closest('.dz-strom-sc, #top, .nav')) return;
  if (e.target.closest('main')) { e.preventDefault(); e.stopPropagation(); DomStrom.zavri(); }
}, true);

// ===== Jedna Múdra pre celú appku =====
// Obrazovky majú pre ňu miesta (.dz-miesto, data-miesto, data-vyraz). Múdra je jeden prvok #dz-sova nad stránkou. Po zmene
// obrazovky alebo posune Domova pokojne preletí krátkym oblúkom (mávne, kĺže, jemne sa usadí). Kde miesto nie je (téma, kvíz, hra),
// odletí preč. Všetko sa počíta v súradniciach stránky (pri posúvaní sa Múdra hýbe s obsahom, aj počas letu) a miesta sa merajú
// bez transformácií (nástupné animácie a posun obsahu pri strome nemenia cieľ). V lete sa ukazujú vopred pripravené obrázky
// s tou istou tvárou a farbami (päť polôh krídel), nič sa neprekresľuje. Pokoj na mieste robí 24-mudra.js.
const DZ_POZY = [-40, -14, 12, 36, 58]; // uhly krídel v obrázkoch letu (k uhlu kresby)
const DzSova = {
  el: null, miesto: null, vyraz: '', dole: false, leti: null, rafId: 0, pohlad: '', snKluc: '', snPriprava: '',
  ticho() { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; },
  ok() { return typeof document === 'object' && !!document.body && typeof document.body.appendChild === 'function' && typeof Element === 'function' && !!Element.prototype.animate; },
  priprav() {
    if (this.el) return this.el;
    const b = document.createElement('button');
    b.id = 'dz-sova'; b.className = 'dz-sova prec'; b.type = 'button'; b.setAttribute('data-sova', ''); b.setAttribute('aria-label', 'Sovička Múdra');
    b.innerHTML = `<span class="dz-sv-let"><span class="dz-sv-in">${mudra('ahoj')}</span><span class="dz-sv-snimky"></span></span>`;
    document.body.appendChild(b); this.el = b; this.vyraz = 'ahoj';
    this.pripravSnimky('ahoj');
    return b;
  },
  svg() { return this.el && this.el.querySelector('svg.mudra'); },
  // poloha miesta v stránke bez transformácií predkov (nástupné animácie, posun obsahu pri strome)
  miera(x) { let l = 0, t = 0, e = x; while (e) { l += e.offsetLeft; t += e.offsetTop; e = e.offsetParent; } return { x: l, y: t, w: x.offsetWidth }; },
  // kde Múdru práve vidno (aj uprostred letu), v súradniciach stránky
  vidno() { const r = this.el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width }; },
  // ktoré miesto teraz: strom za lístkom, domček (Domov posunutý nižšie), inak prvé miesto na obrazovke
  ciel() {
    const vs = [...document.querySelectorAll('main .dz-miesto')].filter(x => x.getClientRects().length);
    if (!vs.length) return null;
    const m = id => vs.find(x => x.dataset.miesto === id);
    if (document.body.classList.contains('dz-strom-on')) return m('strom') || null;
    if (document.body.classList.contains('domov-v')) { this.stavPosunu(); return (this.dole ? m('dom') : m('domov')) || vs[0]; }
    return vs.find(x => x.dataset.prio) || vs.find(x => x.dataset.miesto !== 'strom') || null;
  },
  // volá render(): pri novej obrazovke sa Múdra pripne k oknu (stránka ide hore, ona ostane, kde bola), potom počká,
  // kým sa nová obrazovka dokreslí (dve snímky za sebou kratšie ako 22 ms, najviac 700 ms), a až potom vzlietne
  naplanuj(okamzite) {
    if (!this.ok() || typeof requestAnimationFrame !== 'function') return;
    const v = (typeof st === 'object' && st) ? st.faza + '|' + st.view + '|' + (st.flow ? 'f' : '') + (st.hra ? 'h' : '') : '';
    // Múdra z úvodnej obrazovky: prvý let appky začne tam, kde sedí na nápise Svetom
    if (!this.el || this.el.classList.contains('prec')) { const us = document.querySelector('.uvod:not(.pryc) .uvod-sova'); if (us) { const r = us.getBoundingClientRect(); if (r.width) this.zUvodu = { x: r.left + scrollX, y: r.top + scrollY, w: r.width }; } }
    if (v !== this.pohlad) { this.pohlad = v; this.pripni(); }
    cancelAnimationFrame(this.rafId);
    if (okamzite) { this.rafId = requestAnimationFrame(() => this.sync(true)); return; }
    const zac = performance.now(); let posl = 0, dobre = 0;
    const cakaj = ts => {
      if (posl) dobre = ts - posl < 22 ? dobre + 1 : 0;
      posl = ts;
      if (dobre >= 2 || ts - zac > 700) { this.sync(false); return; }
      this.rafId = requestAnimationFrame(cakaj);
    };
    this.rafId = requestAnimationFrame(cakaj);
  },
  pripni() {
    const el = this.el; if (!el || el.classList.contains('prec') || this.leti) return;
    const r = el.getBoundingClientRect();
    el.style.position = 'fixed'; el.style.left = r.left + 'px'; el.style.top = r.top + 'px';
  },
  sync(okamzite) {
    if (!this.ok()) return;
    try {
      this.priprav();
      const c = this.ciel();
      if (!c) { this.odlet(); return; }
      const v = c.dataset.vyraz || 'ahoj';
      // to isté miesto: let nech dobehne, inak sa len dorovná
      if (c === this.miesto) { if (!this.leti) { this.poloz(c); this.nastavVyraz(v); } return; }
      const prec = this.el.classList.contains('prec'), b = this.miera(c);
      const odkial = prec ? (this.zUvodu || { x: scrollX + innerWidth + 30, y: scrollY - b.w * 1.4, w: b.w }) : this.vidno();
      this.zUvodu = null;
      if (this.leti) { const l = this.leti; this.leti = null; l.cancel(); }
      this.miesto = c;
      document.body.classList.toggle('dz-sova-prec', c.dataset.miesto !== 'domov');
      if (okamzite || this.ticho()) { this.el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); return; }
      this.let(odkial, c, v);
    } catch (e) { /* bez skutočnej stránky (testy) sa nič nedeje */ }
  },
  // položí Múdru na miesto (súradnice stránky, posúva sa spolu s obsahom)
  poloz(c) {
    const r = this.miera(c), s = this.el.style;
    s.position = 'absolute'; s.left = r.x + 'px'; s.top = r.y + 'px'; s.width = r.w + 'px';
    this.el.classList.toggle('na-bydle', c.dataset.miesto === 'dom');
    document.body.classList.toggle('dz-v-dome', c.dataset.miesto === 'dom');
  },
  nastavVyraz(v) {
    const s = this.svg(); if (!s || this.vyraz === v) return;
    this.vyraz = v; try { Mudra.zmen(s, v); } catch (e) { /* stará Múdra */ }
    this.pripravSnimky(v);
  },
  // obrázky letu pre výraz v a súčasný režim (farby z premenných sa vpíšu priamo, <img> premenné nepozná).
  // Pripravujú sa vopred v pokoji a čaká sa, kým ich prehliadač rozloží (decode); kým nie sú, letí živá kresba.
  pripravSnimky(v) {
    const kluc = v + '|' + (document.documentElement.dataset.rezim || ''), box = this.el && this.el.querySelector('.dz-sv-snimky');
    if (!box || this.snKluc === kluc || this.snPriprava === kluc) return;
    this.snPriprava = kluc;
    const robit = () => {
      if (this.snPriprava !== kluc) return;
      const cs = getComputedStyle(document.documentElement);
      const z = mudra(v).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/var\((--[\w-]+),\s*([^)]+)\)/g, (m, n, f) => (cs.getPropertyValue(n) || '').trim() || f);
      const poza = a => z.replace(/<g class="ow-w([lr])">/g, (m, s) => `<g class="ow-w${s}" transform="rotate(${a})">`);
      const nove = DZ_POZY.map((a, i) => { const im = new Image(); im.className = 'dz-sn dz-sn' + i; im.alt = ''; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(poza(a)); return im; });
      Promise.all(nove.map(im => im.decode ? im.decode().catch(() => {}) : null)).then(() => {
        if (this.snPriprava !== kluc || this.leti) { if (this.snPriprava === kluc) setTimeout(robit, 400); return; }
        box.replaceChildren(...nove); this.snKluc = kluc; this.snPriprava = '';
      });
    };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(robit, { timeout: 1200 }); else setTimeout(robit, 200);
  },
  // pokojný let z bodu a na miesto c (súradnice stránky): krátky oblúk, mávanie, kĺzanie s roztiahnutými krídlami,
  // pred pristátím krídla hore, jemné usadenie. Fázy sa riadia časom animácie, nie časovačmi.
  let(a, c, v) {
    const el = this.el, b = this.miera(c), w = b.w, h = w * 222 / 184;
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
    if (dist < 3) { el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); return; }
    const dur = Math.round(Math.max(650, Math.min(1100, 520 + dist * .55))), vyska = 30 + Math.min(110, dist * .3);
    // oblúk nevyletí nad horný okraj okna (hlava by sa odrezala)
    const strop = scrollY + 8, c1 = { x: a.x + dx * .3, y: Math.max(strop, Math.min(a.y, b.y) - vyska) }, c2 = { x: b.x - dx * .3, y: Math.max(strop, Math.min(a.y, b.y) - vyska * .6) };
    const B = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
    const ease = u => -(Math.cos(Math.PI * u) - 1) / 2;
    const k = [], N = 30, smer = dx >= 0 ? 1 : -1, ox = .5 * w, oy = .9 * h; // stred otáčania a zväčšenia ako v CSS (50 % 90 %)
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = ease(u), x = B(t, a.x, c1.x, c2.x, b.x), y = B(t, a.y, c1.y, c2.y, b.y);
      const naklon = 9 * smer * Math.sin(Math.PI * u) * (u < .8 ? 1 : (1 - u) / .2);
      const velk = a.w ? (a.w + (w - a.w) * u) / w : 1, sc = (1 + .05 * Math.sin(Math.PI * u)) * velk;
      // ľavý horný roh má byť v (x, y): posun vyrovná to, že sa zmenšuje okolo stredu (ox, oy)
      const tx = x - b.x - ox * (1 - sc), ty = y - b.y - oy * (1 - sc);
      k.push({ offset: u, transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${naklon.toFixed(1)}deg) scale(${sc.toFixed(3)})` });
    }
    const v0 = this.vyraz, obrazky = this.snKluc === v0 + '|' + (document.documentElement.dataset.rezim || '');
    el.classList.remove('prec', 'na-bydle', 'dz-plachti', 'dz-pristava');
    el.classList.toggle('dz-leti-zivo', !obrazky);
    if (!obrazky) this.pripravSnimky(v0);
    document.body.classList.remove('dz-v-dome');
    el.style.position = 'absolute'; el.style.left = b.x + 'px'; el.style.top = b.y + 'px'; el.style.width = w + 'px';
    el.classList.add('dz-leti');
    const an = el.animate(k, { duration: dur, easing: 'linear' });
    this.leti = an;
    // fázy podľa času animácie: mávanie, kĺzanie, krídla hore pred pristátím
    const faza = () => {
      if (this.leti !== an) return;
      const u = (an.currentTime || 0) / dur;
      el.classList.toggle('dz-plachti', u > .45 && u <= .8);
      el.classList.toggle('dz-pristava', u > .8);
      requestAnimationFrame(faza);
    };
    requestAnimationFrame(faza);
    // triedy zmaže len vlastný let (zrušenie starého letu príde až po štarte nového)
    const koniec = () => { if (this.leti && this.leti !== an) return; el.classList.remove('dz-leti', 'dz-leti-zivo', 'dz-plachti', 'dz-pristava'); };
    an.oncancel = koniec;
    an.onfinish = () => {
      if (this.leti !== an) return;
      this.leti = null; koniec();
      this.poloz(c);
      el.querySelector('.dz-sv-in').animate([{ transform: 'scale(1.05, .95)' }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });
      // nový výraz až po usadení, jedna pokojná zmena (bez poskokov)
      if (v !== this.vyraz) setTimeout(() => { if (this.miesto === c) this.nastavVyraz(v); }, 350);
      else this.pripravSnimky(v);
    };
  },
  odlet() {
    if (!this.el || this.el.classList.contains('prec')) return;
    const el = this.el, a = this.vidno();
    this.miesto = null;
    if (this.leti) { const l = this.leti; this.leti = null; l.cancel(); }
    if (this.ticho()) { el.classList.add('prec'); return; }
    el.style.position = 'absolute'; el.style.left = a.x + 'px'; el.style.top = a.y + 'px';
    el.classList.toggle('dz-leti-zivo', this.snKluc !== this.vyraz + '|' + (document.documentElement.dataset.rezim || ''));
    el.classList.add('dz-leti');
    const tx = scrollX + innerWidth + 40 - a.x, ty = scrollY - a.w * 1.6 - a.y;
    const an = el.animate([{ transform: 'none' }, { transform: `translate(${(tx * .25).toFixed(0)}px, -40px) rotate(-8deg)`, offset: .3 }, { transform: `translate(${tx.toFixed(0)}px, ${ty.toFixed(0)}px) rotate(-12deg) scale(.75)` }], { duration: 650, easing: 'ease-in' });
    this.leti = an;
    an.oncancel = () => { if (this.leti && this.leti !== an) return; el.classList.remove('dz-leti', 'dz-leti-zivo'); };
    an.onfinish = () => { if (this.leti !== an) return; this.leti = null; el.classList.remove('dz-leti', 'dz-leti-zivo'); el.classList.add('prec'); };
  },
  // Domov: pri posune nižšie letí do domčeka, pri návrate hore späť nad lístok
  stavPosunu() {
    const max = document.documentElement.scrollHeight - innerHeight, prah = Math.min(160, max * .55);
    const dole = max > 40 && (this.dole ? scrollY > prah * .45 : scrollY > prah), zmena = dole !== this.dole;
    this.dole = dole; return zmena;
  },
  posun() {
    if (!this.el) return;
    if (document.body.classList.contains('domov-v') && !document.body.classList.contains('dz-strom-on') && this.stavPosunu()) { this.sync(); return; }
    this.dorovnaj();
  },
  // keď sa miesto pohne (zmenil sa obsah nad ním), Múdra sa k nemu krátko presunie
  dorovnaj() {
    const el = this.el; if (!el || this.leti || !this.miesto || el.classList.contains('prec')) return;
    if (!this.miesto.isConnected) return; // nová obrazovka: let spustí render cez naplanuj, nie táto kontrola
    if (el.style.position === 'fixed') return; // pripnutá pri zmene obrazovky, čaká na let
    const r = this.miera(this.miesto), x = parseFloat(el.style.left) || 0, y = parseFloat(el.style.top) || 0, ddx = x - r.x, ddy = y - r.y;
    if (Math.abs(ddx) <= 1 && Math.abs(ddy) <= 1 && Math.abs((parseFloat(el.style.width) || 0) - r.w) <= 1) return;
    this.poloz(this.miesto);
    if (Math.hypot(ddx, ddy) < 80 && !this.ticho()) el.animate([{ transform: `translate(${ddx}px, ${ddy}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  },
  reset() { this.dole = false; },
};
if (typeof addEventListener === 'function' && typeof requestAnimationFrame === 'function') {
  let posT = 0;
  // pri posune stačí kontrola zhruba 6-krát za sekundu (Múdra je v súradniciach stránky a posúva sa sama)
  addEventListener('scroll', () => { if (!posT) posT = setTimeout(() => requestAnimationFrame(() => { posT = 0; DzSova.posun(); }), 160); }, { passive: true });
  addEventListener('resize', () => { if (!DzSova.leti) DzSova.naplanuj(true); });
  setInterval(() => { if (!document.hidden) DzSova.dorovnaj(); }, 900);
}

// pri posúvaní Cesty mesiaca a Dedinky na chvíľu zastanú animácie vnútri veľkých kresieb (prehliadač ich nemusí prekresľovať, nesekajú sa)
let dzTahT = 0;
addEventListener('scroll', () => {
  const b = document.body; if (!b.classList.contains('ct-noc-on') && !b.classList.contains('ded-v')) return;
  if (!b.classList.contains('dz-tah')) b.classList.add('dz-tah');
  clearTimeout(dzTahT); dzTahT = setTimeout(() => b.classList.remove('dz-tah'), 220);
}, { passive: true, capture: true });

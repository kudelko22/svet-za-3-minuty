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
  otvoreny() { return document.body.classList.contains('dz-strom-on'); },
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
    setTimeout(() => DzSova.sync(), 380); // Múdra preletí k stromu
  },
  zavri(ticho) {
    const sc = this.sc(); document.body.classList.remove('dz-strom-on');
    if (sc) { sc.inert = true; sc.setAttribute('aria-hidden', 'true'); }
    if (!ticho) Zvuk.play('zavri');
    setTimeout(() => DzSova.sync(), 420);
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
// Obrazovky majú pre ňu miesta (.dz-miesto, data-miesto, data-vyraz). Múdra je jeden prvok #dz-sova nad stránkou: po zmene
// obrazovky alebo posune Domova vzlietne (prikrčí sa a odrazí), letí oblúkom s mávaním krídel a iskričkami, pred pristátím
// roztiahne krídla, dosadne s pružením a obláčikom prachu a zareaguje. Kde miesto nie je (téma, kvíz, hra), odletí preč.
// Pokoj na mieste (dýchanie, žmurkanie, obzeranie, spánok) robí 24-mudra.js. Pri obmedzení pohybu sa len presunie.
const DzSova = {
  el: null, miesto: null, vyraz: '', dole: false, leti: null, posl: null, rafId: 0,
  ticho() { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; },
  ok() { return typeof document === 'object' && !!document.body && typeof document.body.appendChild === 'function' && typeof Element === 'function' && !!Element.prototype.animate; },
  priprav() {
    if (this.el) return this.el;
    const b = document.createElement('button');
    b.id = 'dz-sova'; b.className = 'dz-sova prec'; b.type = 'button'; b.setAttribute('data-sova', ''); b.setAttribute('aria-label', 'Sovička Múdra');
    b.innerHTML = `<span class="dz-sv-let"><span class="dz-sv-in">${mudra('ahoj')}</span></span>`;
    document.body.appendChild(b); this.el = b; return b;
  },
  svg() { return this.el && this.el.querySelector('svg.mudra'); },
  // ktoré miesto teraz: strom za lístkom, domček (Domov posunutý nižšie), inak prvé miesto na obrazovke
  ciel() {
    const vs = [...document.querySelectorAll('main .dz-miesto')].filter(x => x.getClientRects().length);
    if (!vs.length) return null;
    const m = id => vs.find(x => x.dataset.miesto === id);
    if (document.body.classList.contains('dz-strom-on')) return m('strom') || null;
    if (document.body.classList.contains('domov-v')) { this.stavPosunu(); return (this.dole ? m('dom') : m('domov')) || vs[0]; }
    return vs.find(x => x.dataset.prio) || vs.find(x => x.dataset.miesto !== 'strom') || null;
  },
  naplanuj(okamzite) {
    if (!this.ok() || typeof requestAnimationFrame !== 'function') return;
    cancelAnimationFrame(this.rafId);
    if (okamzite) { this.rafId = requestAnimationFrame(() => this.sync(true)); return; }
    // vzlet počká, kým prehliadač dokreslí novú obrazovku (dve snímky za sebou kratšie ako 22 ms, najviac 700 ms),
    // aby let nezačal v najťažšej chvíli a nesekal sa
    const zac = performance.now(); let posl = 0, dobre = 0;
    const cakaj = ts => {
      if (posl) dobre = ts - posl < 22 ? dobre + 1 : 0;
      posl = ts;
      if (dobre >= 2 || ts - zac > 700) { this.sync(false); return; }
      this.rafId = requestAnimationFrame(cakaj);
    };
    this.rafId = requestAnimationFrame(cakaj);
  },
  rect(x) { const r = x.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; },
  sync(okamzite) {
    if (!this.ok()) return;
    try {
      this.priprav();
      const c = this.ciel();
      if (!c) { this.odlet(); return; }
      const v = c.dataset.vyraz || 'ahoj';
      if (c === this.miesto && !this.leti) { this.poloz(c); this.nastavVyraz(v); return; }
      const ciel = this.rect(c);
      if (this.leti) { this.leti.cancel(); this.leti = null; }
      const prec = this.el.classList.contains('prec');
      const odkial = prec ? { x: innerWidth + 30, y: -ciel.w * 1.4, w: ciel.w } : (this.posl || ciel);
      this.miesto = c;
      document.body.classList.toggle('dz-sova-prec', c.dataset.miesto !== 'domov');
      if (okamzite || this.ticho()) { this.el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); return; }
      this.let(odkial, c, v);
    } catch (e) { /* bez skutočnej stránky (testy) sa nič nedeje */ }
  },
  // položí Múdru na miesto (súradnice stránky, aby sa posúvala spolu s obsahom)
  poloz(c) {
    const r = this.rect(c), s = this.el.style;
    s.position = 'absolute'; s.left = (r.x + scrollX) + 'px'; s.top = (r.y + scrollY) + 'px'; s.width = r.w + 'px';
    this.posl = r; this.el.classList.toggle('na-bydle', c.dataset.miesto === 'dom');
    document.body.classList.toggle('dz-v-dome', c.dataset.miesto === 'dom');
  },
  nastavVyraz(v) {
    const s = this.svg(); if (!s || this.vyraz === v) return;
    this.vyraz = v; try { Mudra.zmen(s, v); } catch (e) { /* stará Múdra */ }
  },
  // iskričky a prach sú vo vlastnej pevnej vrstve (contain: strict), pridanie prvku neprepočítava celú stránku
  vrstva() {
    if (this.vrs && this.vrs.isConnected) return this.vrs;
    const d = document.createElement('div'); d.className = 'dz-iskry'; d.setAttribute('aria-hidden', 'true');
    document.body.appendChild(d); return (this.vrs = d);
  },
  iskry(x, y) {
    const i = document.createElement('i'), F = ['#FFC533', '#FF8FB1', '#52B6FF', '#5BC56B', '#FFB020', '#9B7BFF'];
    i.className = 'dz-iskra'; i.style.left = x + 'px'; i.style.top = y + 'px';
    i.style.setProperty('--f', F[Math.floor(Math.random() * F.length)]); i.style.setProperty('--r', Math.round(Math.random() * 180) + 'deg');
    i.style.setProperty('--dx', Math.round(Math.random() * 30 - 15) + 'px');
    this.vrstva().appendChild(i); setTimeout(() => i.remove(), 900);
  },
  prach(x, y) {
    for (let k = 0; k < 4; k++) {
      const i = document.createElement('i'); i.className = 'dz-prach';
      i.style.left = x + 'px'; i.style.top = y + 'px'; i.style.setProperty('--dx', (k < 2 ? -1 : 1) * (14 + k % 2 * 12) + 'px'); i.style.animationDelay = (k % 2) * 60 + 'ms';
      this.vrstva().appendChild(i); setTimeout(() => i.remove(), 800);
    }
  },
  // pierko, ktoré pri vzlete vypadne a kolíše sa dolu
  pero(x, y, k) {
    const i = document.createElement('i'); i.className = 'dz-pero';
    i.style.left = x + 'px'; i.style.top = y + 'px'; i.style.setProperty('--dx', (k % 2 ? 1 : -1) * (12 + k * 7) + 'px');
    i.style.setProperty('--r', (k % 2 ? 1 : -1) * (20 + k * 15) + 'deg'); i.style.animationDelay = k * 90 + 'ms';
    i.innerHTML = '<svg viewBox="0 0 14 24" aria-hidden="true"><path d="M7 1C2 6 1 13 5 22c1 1 3 1 4 0 4-9 3-16-2-21z" fill="var(--m1,#7A5AF8)" stroke="#2A2356" stroke-width="1.3" stroke-linejoin="round"/><path d="M7 3v19M7 9l-3-2M7 13l3-2M7 17l-3-2" fill="none" stroke="#2A2356" stroke-width="1" stroke-linecap="round" opacity=".6"/></svg>';
    this.vrstva().appendChild(i); setTimeout(() => i.remove(), 1900);
  },
  // let z bodu a (súradnice okna) na miesto c. Fázy: príprava (pozrie sa a prikrčí), vzlet s rýchlym mávaním,
  // plachtenie s roztiahnutými krídlami, znova mávanie, brzdenie pred pristátím (zaklonená, krídla hore), dosadnutie.
  // Telo stúpa pri každom zábere krídel, pri plachtení kĺže; náklon podľa smeru a rýchlosti letu.
  let(a, c, v) {
    const el = this.el, b = this.rect(c), w = b.w;
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
    if (dist < 3) { el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); return; }
    const vyska = Math.max(60, Math.min(210, dist * .5)), dur = Math.round(Math.min(1700, 850 + dist * .75));
    const PRIP = 260, MAV = .3, F1 = .36, F2 = .66, F3 = .84; // príprava (ms), perióda mávnutia (s), hranice fáz
    // kubická krivka s kontrolnými bodmi nad cestou: Múdra najprv vyletí hore, v strede kĺže a zhora pristane
    const c1 = { x: a.x + dx * .22, y: Math.min(a.y, b.y) - vyska }, c2 = { x: b.x - dx * .25, y: Math.min(a.y, b.y) - vyska * .55 };
    const B = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
    const ease = u => u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;
    const k = [], body = [], N = 60, smer = dx >= 0 ? 1 : -1;
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = ease(u), s = u * dur / 1000;
      let x = B(t, a.x, c1.x, c2.x, b.x), y = B(t, a.y, c1.y, c2.y, b.y);
      body.push([x, y]);
      const t2 = Math.min(1, t + .02), vx = B(t2, a.x, c1.x, c2.x, b.x) - x, vy = B(t2, a.y, c1.y, c2.y, b.y) - y;
      // telo: pri mávaní stúpa so záberom krídel, pri plachtení pomaly kĺže hore-dole
      const mava = u < F1 || (u > F2 && u < F3), utlm = Math.min(1, u * 8, (1 - u) * 6);
      y += (mava ? -3.4 * Math.sin(2 * Math.PI * s / MAV) : -1.6 * Math.sin(2 * Math.PI * s / .9)) * utlm;
      // náklon: dopredu podľa vodorovnej rýchlosti, pri stúpaní mierne hore; pri brzdení sa zakloní
      let naklon = Math.max(-16, Math.min(16, vx * .8 + (vy < 0 ? -3 : 3) * smer));
      if (u > F3) naklon = naklon * (1 - (u - F3) / (1 - F3)) - 10 * smer * Math.sin(Math.PI * (u - F3) / (1 - F3));
      const velk = a.w ? (a.w + (w - a.w) * u) / w : 1, sc = (1 + .13 * Math.sin(Math.PI * u)) * velk;
      k.push({ offset: u, transform: `translate(${(x - b.x).toFixed(1)}px, ${(y - b.y).toFixed(1)}px) rotate(${naklon.toFixed(1)}deg) scale(${sc.toFixed(3)})` });
    }
    el.classList.remove('prec', 'na-bydle', 'plachti', 'pristava', 'dosad');
    document.body.classList.remove('dz-v-dome');
    document.body.classList.toggle('dz-sova-prec', c.dataset.miesto !== 'domov');
    el.style.position = 'fixed'; el.style.left = b.x + 'px'; el.style.top = b.y + 'px'; el.style.width = w + 'px';
    el.style.transform = `translate(${(a.x - b.x).toFixed(1)}px, ${(a.y - b.y).toFixed(1)}px)`;
    const vnut = el.querySelector('.dz-sv-in');
    // príprava: pozrie sa a nakloní k cieľu, prikrčí sa, odrazí
    vnut.animate([{ transform: 'none' }, { transform: `rotate(${-7 * smer}deg) scale(1.04, .96)`, offset: .35 }, { transform: `rotate(${-5 * smer}deg) scale(1.15, .8)`, offset: .78 }, { transform: `rotate(${6 * smer}deg) scale(.9, 1.14)` }], { duration: PRIP + 80, easing: 'ease-in-out' });
    const casy = [];
    const po = (ms, f) => casy.push(setTimeout(f, ms));
    po(PRIP - 30, () => {
      el.classList.add('leti');
      try { Zvuk.play('kridla'); } catch (e) { /* bez zvuku */ }
      for (let i = 0; i < 3; i++) this.pero(a.x + w * (.3 + i * .2), a.y + w * .8, i);
    });
    po(PRIP + dur * F1, () => el.classList.add('plachti'));
    po(PRIP + dur * F2, () => { el.classList.remove('plachti'); try { Zvuk.play('kridla'); } catch (e) { /* bez zvuku */ } });
    po(PRIP + dur * F3, () => el.classList.add('pristava'));
    // iskričky padajú z miesta, kde Múdra práve je (poloha z dráhy letu, bez merania stránky)
    const lt = performance.now() + PRIP, vy = w * 1.2;
    const iskraj = () => {
      if (!el.classList.contains('leti')) return;
      const u = (performance.now() - lt) / dur;
      if (u > .05 && u < .92) {
        const f = u * N, i0 = Math.floor(f), q = f - i0, p0 = body[i0], p1 = body[Math.min(N, i0 + 1)];
        this.iskry(p0[0] + (p1[0] - p0[0]) * q + w * (.3 + Math.random() * .4), p0[1] + (p1[1] - p0[1]) * q + vy * .72);
      }
      casy.push(setTimeout(iskraj, 95));
    };
    po(PRIP + 60, iskraj);
    const an = el.animate(k, { duration: dur, easing: 'linear', delay: PRIP, fill: 'backwards' });
    this.leti = an; this.casy = casy;
    const koniec = () => { casy.forEach(clearTimeout); el.style.transform = ''; el.classList.remove('leti', 'plachti', 'pristava'); };
    an.onfinish = () => {
      koniec(); this.leti = null;
      this.poloz(c);
      this.prach(b.x + w / 2, b.y + w * 1.15);
      try { Zvuk.play('kridla'); } catch (e) { /* bez zvuku */ }
      // dosadnutie: pruženie, krátke zatrepotanie krídel a ich zloženie, potom reakcia podľa miesta
      el.classList.add('dosad'); setTimeout(() => el.classList.remove('dosad'), 380);
      vnut.animate([{ transform: `rotate(${-6 * smer}deg) scale(1.16, .78)` }, { transform: 'scale(.94, 1.08)', offset: .45 }, { transform: 'scale(1.03, .97)', offset: .75 }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
      const s = this.svg(); this.vyraz = v;
      try { if (s) Mudra.reaguj(s, v, { oneskorenie: 420 }); } catch (e) { /* bez reakcie */ }
      this.naplanuj(true);
    };
    an.oncancel = koniec;
  },
  odlet() {
    if (!this.el || this.el.classList.contains('prec')) return;
    this.miesto = null;
    if (this.leti) { this.leti.cancel(); this.leti = null; }
    if (this.ticho() || !this.posl) { this.el.classList.add('prec'); return; }
    const a = this.posl, el = this.el;
    el.style.position = 'fixed'; el.style.left = a.x + 'px'; el.style.top = a.y + 'px';
    el.classList.add('leti');
    const tx = innerWidth + 40 - a.x, ty = -a.y - a.w * 1.5;
    const an = el.animate([{ transform: 'none' }, { transform: `translate(${(tx * .25).toFixed(0)}px, -40px) rotate(-10deg) scale(1.08)`, offset: .3 }, { transform: `translate(${tx.toFixed(0)}px, ${ty.toFixed(0)}px) rotate(-16deg) scale(.7)` }], { duration: 650, easing: 'ease-in' });
    this.leti = an;
    an.onfinish = () => { this.leti = null; el.classList.remove('leti'); el.classList.add('prec'); };
    an.oncancel = () => { el.classList.remove('leti'); };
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
  // keď sa miesto pohne (obsah sa zmenil), Múdra sa potichu dorovná
  dorovnaj() {
    if (!this.el || this.leti || !this.miesto) return;
    if (!this.miesto.isConnected) { this.sync(); return; }
    const r = this.rect(this.miesto), p = this.el.getBoundingClientRect();
    this.posl = { x: p.left, y: p.top, w: p.width };
    if (Math.abs(r.x - p.left) > 2 || Math.abs(r.y - p.top) > 2 || Math.abs(r.w - p.width) > 2) this.poloz(this.miesto);
  },
  reset() { this.dole = false; },
};
if (typeof addEventListener === 'function' && typeof requestAnimationFrame === 'function') {
  let posT = 0;
  // pri posune stačí kontrola zhruba 6-krát za sekundu (Múdra je v súradniciach stránky a posúva sa sama)
  addEventListener('scroll', () => { if (!posT) posT = setTimeout(() => requestAnimationFrame(() => { posT = 0; DzSova.posun(); }), 160); }, { passive: true });
  addEventListener('resize', () => DzSova.naplanuj(true));
  setInterval(() => { if (!document.hidden) DzSova.dorovnaj(); }, 900);
}

// pri posúvaní Cesty mesiaca a Dedinky na chvíľu zastanú animácie vnútri veľkých kresieb (prehliadač ich nemusí prekresľovať, nesekajú sa)
let dzTahT = 0;
addEventListener('scroll', () => {
  const b = document.body; if (!b.classList.contains('ct-noc-on') && !b.classList.contains('ded-v')) return;
  if (!b.classList.contains('dz-tah')) b.classList.add('dz-tah');
  clearTimeout(dzTahT); dzTahT = setTimeout(() => b.classList.remove('dz-tah'), 220);
}, { passive: true, capture: true });

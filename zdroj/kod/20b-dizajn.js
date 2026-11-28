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
  // domček Múdrej: drevená búdka so šindľovou strechou na stĺpiku s verandou, okrúhly vchod (v noci v ňom svieti), lampáš,
  // tabuľka s menom, kvetináč, brečtan na stĺpiku, kopček trávy s kvietkami a tieň na zemi. Múdra sedí na verande pred búdkou.
  domcek: () => `<svg class="dz-dom-svg" viewBox="0 0 180 150" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="98" cy="141" rx="66" ry="6.5" fill="var(--dz-tien-zem)" stroke="none"/>
      <path d="M26 141c5-15 32-22 72-22s66 7 72 22z" fill="var(--dz-trava)"/>
      <path d="M36 134c10-7 30-10 58-10" fill="none" stroke="var(--dz-trava-l)" stroke-width="3.4" opacity=".9"/>
      <path d="M44 139l-2-7M52 139l1-8M150 139l2-8M157 140l-1-6M142 139l-3-6M64 139l-1-6" fill="none" stroke="var(--dz-trava-d)" stroke-width="2"/>
      <g stroke-width="1.4"><circle cx="58" cy="128" r="2.6" fill="#FF8FB1"/><circle cx="138" cy="127" r="2.6" fill="#FFC533"/><circle cx="146" cy="131" r="2.2" fill="#FFFFFF"/></g>
      <path d="M111 124V92h13v32z" fill="var(--dz-drevo)"/>
      <path d="M120.5 93v30" fill="none" stroke="var(--dz-drevo-d)" stroke-width="3" opacity=".75"/>
      <path d="M114 97v12M114.5 113v7" fill="none" stroke="var(--dz-drevo-l)" stroke-width="1.6"/>
      <path d="M113 104c4 2 6 6 5 11M122 99c-3 3-3 7 0 10" fill="none" stroke="var(--dz-list-d)" stroke-width="1.6"/>
      <path d="M112 110c-5-1-8 1-9 5 4 1 7-1 9-5zM123 101c4-2 8-1 10 2-4 2-7 1-10-2zM118 117c3 2 4 5 3 8-3-1-4-4-3-8z" fill="var(--dz-list)" stroke-width="1.5"/>
      <path d="M111 96l-12-6M124 96l11-6" fill="none" stroke="var(--dz-drevo-d)" stroke-width="3.6"/>
      <path d="M28 86h132a3 3 0 0 1 3 3v2.5a3 3 0 0 1-3 3H28a3 3 0 0 1-3-3V89a3 3 0 0 1 3-3z" fill="var(--dz-drevo)"/>
      <path d="M30 89h126" fill="none" stroke="var(--dz-drevo-l)" stroke-width="1.8"/>
      <path d="M66 86v8.5M108 86v8.5M146 86v8.5" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.4" opacity=".8"/>
      <path d="M100 86V47h54v39z" fill="var(--dz-dom)"/>
      <path d="M100 59h54M100 72h54" fill="none" stroke="var(--dz-dom-d)" stroke-width="1.6" opacity=".8"/>
      <path d="M104 52v4M140 64v5M110 77v5M146 52v4" fill="none" stroke="var(--dz-dom-d)" stroke-width="1.4" opacity=".7"/>
      <path d="M100 47h54v6c-18 3-36 3-54 0z" fill="var(--dz-dom-d)" stroke="none" opacity=".55"/>
      <circle cx="127" cy="67" r="10.5" fill="var(--dz-drevo-l)"/>
      <circle cx="127" cy="67" r="7.6" fill="var(--dz-diera)"/>
      <circle class="dz-noc" cx="127" cy="67" r="7.6" fill="url(#dz-dom-svetlo)" stroke="none"/>
      <path d="M121.5 63.5a6 6 0 0 1 4-3" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity=".5"/>
      <path d="M127 79v7" stroke-width="3.2"/><path d="M127 79v7" stroke="var(--dz-drevo-l)" stroke-width="1.4"/>
      <rect x="116" y="49.5" width="22" height="8" rx="2" fill="var(--dz-krem)" stroke-width="1.6"/>
      <text x="127" y="55.8" text-anchor="middle" font-family="Svetom Ruka, sans-serif" font-weight="700" font-size="6.2" fill="var(--dz-ink)" stroke="none">Múdra</text>
      <path d="M92 50l35-30 35 30" fill="none" stroke-width="13"/>
      <path d="M92 50l35-30 35 30" fill="none" stroke="var(--dz-strecha)" stroke-width="8.6"/>
      <path d="M96 49.5l31-26.5 31 26.5z" fill="var(--dz-strecha)" stroke="none"/>
      <path d="M100 46q4.5 4 9 0q4.5 4 9 0q4.5 4 9 0q4.5 4 9 0q4.5 4 9 0q4.5 4 9 0M107 39q4 3.6 8 0q4 3.6 8 0q4 3.6 8 0q4 3.6 8 0q4 3.6 8 0M114 32q3.6 3.2 7.2 0q3.6 3.2 7.2 0q3.6 3.2 7.2 0q3.6 3.2 7.2 0M121 25.5q3 2.8 6 0q3 2.8 6 0" fill="none" stroke="var(--dz-strecha-d)" stroke-width="1.6"/>
      <path d="M99 44l22-19" fill="none" stroke="var(--dz-strecha-l)" stroke-width="2" opacity=".85"/>
      <circle cx="127" cy="19" r="3.4" fill="var(--dz-strecha-d)"/>
      <path d="M158 51v8" fill="none" stroke="var(--dz-ink)" stroke-width="1.4"/>
      <circle class="dz-noc" cx="158" cy="66" r="13" fill="url(#dz-dom-ziara)" stroke="none"/>
      <path d="M154.5 59h7l1 2.5v7.5l-1 2h-7l-1-2v-7.5z" fill="var(--dz-lampas)"/><path d="M154 59h8M154 71h8" stroke-width="2.4"/>
      <path d="M156.5 62v6M159.5 62v6" fill="none" stroke="var(--dz-ink)" stroke-width="1" opacity=".5"/>
      <path d="M33 86l-3-12h16l-3 12z" fill="#E07A4F"/><path d="M29 74h18" stroke-width="2.6"/>
      <path d="M38 73c-1-6-5-9-9-9 0 5 4 8 9 9zM39 73c1-7 5-11 10-11 0 6-4 10-10 11z" fill="var(--dz-list)" stroke-width="1.5"/>
      <circle cx="38.5" cy="64" r="3.2" fill="#FF8FB1" stroke-width="1.5"/><circle cx="38.5" cy="64" r="1.1" fill="#FFC533" stroke="none"/>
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
    this.rafId = requestAnimationFrame(() => requestAnimationFrame(() => this.sync(okamzite)));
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
  iskry(x, y) {
    const i = document.createElement('i'), F = ['#FFC533', '#FF8FB1', '#52B6FF', '#5BC56B', '#FFFFFF', '#B9A8FF'];
    i.className = 'dz-iskra'; i.style.left = x + 'px'; i.style.top = y + 'px';
    i.style.setProperty('--f', F[Math.floor(Math.random() * F.length)]); i.style.setProperty('--r', Math.round(Math.random() * 180) + 'deg');
    i.style.setProperty('--dx', Math.round(Math.random() * 30 - 15) + 'px');
    document.body.appendChild(i); setTimeout(() => i.remove(), 900);
  },
  prach(x, y) {
    for (let k = 0; k < 4; k++) {
      const i = document.createElement('i'); i.className = 'dz-prach';
      i.style.left = x + 'px'; i.style.top = y + 'px'; i.style.setProperty('--dx', (k < 2 ? -1 : 1) * (14 + k % 2 * 12) + 'px'); i.style.animationDelay = (k % 2) * 60 + 'ms';
      document.body.appendChild(i); setTimeout(() => i.remove(), 800);
    }
  },
  // let z bodu a (súradnice okna) na miesto c: vzlet, oblúk, pristátie
  let(a, c, v) {
    const el = this.el, b = this.rect(c), w = b.w;
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
    if (dist < 3) { el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); return; }
    const vyska = Math.max(50, Math.min(200, dist * .45)), dur = Math.round(Math.min(1500, 700 + dist * .7));
    // kubická krivka: obe kontrolné body nad cestou, Múdra najprv vyletí hore a zhora pristane
    const c1 = { x: a.x + dx * .25, y: Math.min(a.y, b.y) - vyska }, c2 = { x: b.x - dx * .2, y: Math.min(a.y, b.y) - vyska * .7 };
    const B = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
    const k = [], N = 24, smer = dx >= 0 ? 1 : -1;
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; // pomalý vzlet aj pristátie
      const x = B(t, a.x, c1.x, c2.x, b.x), y = B(t, a.y, c1.y, c2.y, b.y);
      const t2 = Math.min(1, t + .03), vx = B(t2, a.x, c1.x, c2.x, b.x) - x, vy = B(t2, a.y, c1.y, c2.y, b.y) - y;
      const naklon = u > .92 ? 0 : Math.max(-18, Math.min(18, vx * .9 + (vy > 0 ? 5 : -3) * smer));
      const velk = a.w ? (a.w + (w - a.w) * u) / w : 1, sc = (1 + .14 * Math.sin(Math.PI * u)) * velk;
      k.push({ offset: u, transform: `translate(${(x - b.x).toFixed(1)}px, ${(y - b.y).toFixed(1)}px) rotate(${naklon.toFixed(1)}deg) scale(${sc.toFixed(3)})` });
    }
    el.classList.remove('prec', 'na-bydle');
    document.body.classList.remove('dz-v-dome');
    document.body.classList.toggle('dz-sova-prec', c.dataset.miesto !== 'domov');
    try { Zvuk.play('krid'); setTimeout(() => Zvuk.play('krid'), 170); } catch (e) { /* bez zvuku */ }
    el.style.position = 'fixed'; el.style.left = b.x + 'px'; el.style.top = b.y + 'px'; el.style.width = w + 'px';
    el.classList.add('leti');
    const vnut = el.querySelector('.dz-sv-in');
    // vzlet: prikrčí sa a odrazí
    vnut.animate([{ transform: 'none' }, { transform: 'scale(1.14, .8)', offset: .45 }, { transform: 'scale(.9, 1.12)' }], { duration: 220, easing: 'ease-out' });
    let iskT = 0; const lt = performance.now();
    const iskraj = () => {
      if (!el.classList.contains('leti')) return;
      const r = el.getBoundingClientRect();
      if (performance.now() - lt > 150) this.iskry(r.left + r.width * (.3 + Math.random() * .4), r.top + r.height * .7);
      iskT = setTimeout(iskraj, 75);
    };
    iskraj();
    const an = el.animate(k, { duration: dur, easing: 'linear', delay: 150, fill: 'backwards' });
    this.leti = an;
    setTimeout(() => { if (this.leti === an) el.classList.add('pristava'); }, 150 + dur * .76);
    an.onfinish = () => {
      clearTimeout(iskT); this.leti = null;
      el.classList.remove('leti', 'pristava');
      try { Zvuk.play('krid'); } catch (e) { /* bez zvuku */ }
      this.poloz(c);
      const r = el.getBoundingClientRect();
      this.prach(r.left + r.width / 2, r.bottom - r.width * .05);
      // dosadnutie s pružením, potom reakcia podľa miesta (zamáva, poskočí, zvedavo sa pozrie)
      vnut.animate([{ transform: 'scale(1.16, .78)' }, { transform: 'scale(.94, 1.08)', offset: .45 }, { transform: 'scale(1.03, .97)', offset: .75 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
      const s = this.svg(); this.vyraz = v;
      try { if (s) Mudra.reaguj(s, v, { oneskorenie: 300 }); } catch (e) { /* bez reakcie */ }
      this.naplanuj(true);
    };
    an.oncancel = () => { clearTimeout(iskT); el.classList.remove('leti', 'pristava'); };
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
  addEventListener('scroll', () => { if (!posT) posT = requestAnimationFrame(() => { posT = 0; DzSova.posun(); }); }, { passive: true });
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

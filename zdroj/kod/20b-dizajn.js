// 5.2 dizajn od dizajnérov: kresby dlaždíc Domova, bidielko Múdrej a let Múdrej pri posúvaní.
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
  domcek: () => `<svg class="dz-dom-svg" viewBox="0 0 200 92" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><g class="dz-konar">
      <path d="M204 70C160 67 104 63 46 60" fill="none" stroke="var(--dz-ink)" stroke-width="6" opacity=".08"/>
      <circle class="dz-noc" cx="52" cy="76" r="14" fill="url(#dz-dom-ziara)" stroke="none"/>
      <path d="M52 58v7" fill="none" stroke-width="1.4"/>
      <path d="M48.5 66h7l1 2.3v7l-1 2h-7l-1-2v-7z" fill="var(--dz-lampas)"/><path d="M48 66h8M48 77.3h8" stroke-width="2.2"/>
      <path d="M50.5 69v5.5M53.5 69v5.5" fill="none" stroke-width="1" opacity=".5"/>
      <path d="M204 47C160 49 100 51 40 46c-6-.5-9 2-8.6 4.8.3 2.6 3.2 4.4 8.6 4.6 60 3 120 7 164 10z" fill="var(--dz-drevo)"/>
      <path d="M200 52c-40-.5-92-1.6-150-4.6" fill="none" stroke="var(--dz-drevo-l)" stroke-width="2"/>
      <path d="M196 61c-30-1.4-60-2.6-88-3.6M120 54.5c-10 .4-20 .2-28-.4M82 56c-8 .6-14 .4-20-.2" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.5" opacity=".85"/>
      <ellipse cx="128" cy="57.5" rx="2.6" ry="1.6" fill="var(--dz-drevo-d)" stroke-width="1.2"/>
      <path d="M168 58.5q6 .9 12 .2M150 55.6q5 1.2 10 .4M140 60.2q4 .7 8 0M100 53.4q5 .9 9 .2M66 52.4q4 .8 8 .1M186 54q4 .6 8 .2" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.1" opacity=".8"/>
      <path d="M86 52.6c3-2.6 12-2.6 15 0M86 56.4c3 2.2 12 2.2 15 0" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1" opacity=".7"/>
      <ellipse cx="93.5" cy="54.5" rx="3.8" ry="2.3" fill="var(--dz-drevo-d)" stroke-width="1.2"/><ellipse cx="93.2" cy="54.1" rx="1.5" ry=".9" fill="var(--dz-drevo-l)" stroke="none"/>
      <path d="M128 55.4a1.3.8 0 0 1 1.6-.4" fill="none" stroke="var(--dz-drevo-l)" stroke-width="1" opacity=".9"/>
      <path d="M112 48.4c-6-1-12-1-17 0" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity=".35"/>
      <ellipse class="dz-dom-tien" cx="105" cy="48.6" rx="15" ry="2.4" fill="var(--dz-ink)" stroke="none" opacity=".16"/>
      <path d="M41 47.5c-5-3-6-8-3-12" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.6"/><path d="M38.5 36c-5-1-8 1-9 5 4 1.4 7.6-.4 9-5z" fill="var(--dz-list-l)" stroke-width="1.4"/>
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
      </g><defs><radialGradient id="dz-dom-svetlo"><stop offset="0" stop-color="#FFE9A6"/><stop offset=".7" stop-color="#FFC533"/><stop offset="1" stop-color="#E08A1E"/></radialGradient>
        <radialGradient id="dz-dom-ziara"><stop offset="0" stop-color="#FFE29A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE29A" stop-opacity="0"/></radialGradient></defs></g></svg>`,
};

// ===== Jedna Múdra pre celú appku =====
// Obrazovky majú pre ňu miesta (.dz-miesto, data-miesto, data-vyraz). Múdra je jeden prvok #dz-sova nad stránkou.
// Let (12/2026, prepracovaný): ako živý vták. Zo sedu sa prikrčí a odrazí s mávnutím krídel, letí po plynulom oblúku
// (mávanie, pri dlhšom lete plachtenie), pred cieľom spomalí, brzdí zdvihnutými krídlami, roztiahne ich, chytí sa miesta,
// zloží krídla a usadí sa (na bidle sa bidlo pod jej váhou prehne). Let riadi jedna slučka requestAnimationFrame:
// cieľ sa meria v každej snímke (zmena veľkosti okna, posun, prekreslenie obrazovky), Múdra sa drží v okne a nikdy
// nepoletí na zlé miesto. Kde miesto nie je (téma, kvíz, hra), odletí s mávaním za horný okraj a odtiaľ potom aj priletí;
// ak je miesto mimo okna, odletí tak isto a sadne si naň. Hýbe sa len transform a opacity; pri obmedzení pohybu sa len presadí.
// V lete sa ukazujú vopred pripravené obrázky s tou istou tvárou (päť polôh krídel), nič sa neprekresľuje.
// obrázky letu: [uhol krídla, ohyb v zápästí]. 0 až 7 je jedno mávnutie (ťah dole s letkami zaostávajúcimi hore, ťah hore
// s krídlom prihnutým k telu), 8 plachtenie, 9 brzdenie zdvihnutými krídlami, 10 krídla dopredu k miestu pred dosadnutím
const DZ_KRIDLA = [[124, 0], [104, 12], [80, 16], [48, 10], [16, 0], [40, -16], [72, -26], [104, -16], [86, 3], [128, -8], [96, -22]];
const DZ_MAV = [0, 1, 2, 3, 4, 5, 6, 7], DZ_PLACHTI = 8, DZ_BRZDI = 9, DZ_SIAHNI = 10, DZ_ROZTIAHNUTE = 84;
const DzSova = {
  el: null, miesto: null, vyraz: '', dole: false, beh: null, rafId: 0, pohlad: '', snKluc: '', snPriprava: '', snimka: -1, poz: null,
  zvukCas: 0, nudaT: 0,
  get leti() { return !!this.beh; },
  ticho() { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; },
  ok() { return typeof document === 'object' && !!document.body && typeof document.body.appendChild === 'function' && typeof Element === 'function' && !!Element.prototype.animate; },
  kluc(v = this.vyraz) { return v + '|' + (document.documentElement.dataset.rezim || ''); },
  priprav() {
    if (this.el) return this.el;
    const b = document.createElement('button');
    b.id = 'dz-sova'; b.className = 'dz-sova prec'; b.type = 'button'; b.setAttribute('data-sova', ''); b.setAttribute('aria-label', 'Sovička Múdra');
    b.innerHTML = `<span class="dz-sv-let"><span class="dz-sv-in">${mudra('ahoj')}</span><span class="dz-sv-snimky"></span></span>`;
    document.querySelectorAll('.dz-sova, #dz-sova').forEach(x => x.remove()); // poistka: nikdy nie dve lietajúce Múdre
    document.body.appendChild(b); this.el = b; this.vyraz = 'ahoj'; document.body.classList.add('dz-jedna');
    this.pripravSnimky('ahoj');
    return b;
  },
  svg() { return this.el && this.el.querySelector('svg.mudra'); },
  // poloha miesta v stránke bez transformácií predkov (nástupné animácie, posun obsahu pri strome). Odpočíta posun
  // vnútorných rolujúcich prvkov; miesto v pevnom paneli (position: fixed) sa počíta od okna (fix).
  miera(x) {
    let l = 0, t = 0, e = x, fix = false;
    while (e) {
      l += e.offsetLeft; t += e.offsetTop;
      const p = e.offsetParent;
      if (!p && e !== document.body && getComputedStyle(e).position === 'fixed') fix = true;
      e = p;
    }
    for (let p = x.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (p.scrollLeft || p.scrollTop) { l -= p.scrollLeft; t -= p.scrollTop; }
    // 5.8.4: offset* sú v jednotkách bez CSS zoomu (tablet, počítač): prepočet na skutočné pixle, inak Múdra sedí vedľa a je menšia
    const z = x.currentCSSZoom || parseFloat(getComputedStyle(document.getElementById('main') || document.body).zoom) || 1;
    l *= z; t *= z;
    if (fix) { l += scrollX; t += scrollY; }
    return { x: l, y: t, w: x.offsetWidth * z, fix };
  },
  // spodná hranica letu v okne: horný okraj spodnej lišty (cez lištu Múdra neletí), bez lišty spodok okna
  spodok() {
    const n = document.getElementById('nav'), r = n && n.getClientRects().length ? n.getBoundingClientRect() : null;
    return r && r.top > innerHeight * .5 ? r.top : innerHeight;
  },
  // kde Múdru práve vidno, v súradniciach stránky (počas letu z vlastných čísel, bez otáčania)
  vidno() {
    if (this.beh && this.beh.kde) return this.beh.kde();
    if (this.beh && this.poz) return Object.assign({}, this.poz);
    const r = this.el.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, op: 1 };
  },
  // ktoré miesto teraz: strom za lístkom, domček (Domov posunutý nižšie), inak prvé miesto na obrazovke
  ciel() {
    const vs = [...document.querySelectorAll('main .dz-miesto')].filter(x => x.getClientRects().length);
    if (!vs.length) return null;
    const m = id => vs.find(x => x.dataset.miesto === id);
    if (document.body.classList.contains('dz-strom-on')) return m('strom') || null;
    if (document.body.classList.contains('domov-v')) { this.stavPosunu(); return (this.dole ? m('dom') : m('domov')) || vs[0]; }
    return vs.find(x => x.dataset.prio) || vs.find(x => x.dataset.miesto !== 'strom') || null;
  },
  // volá render(): pri novej obrazovke sa Múdra pripne k oknu (stránka ide hore, ona ostane, kde bola; v lete sa vznáša),
  // potom počká, kým sa nová obrazovka dokreslí (dve snímky za sebou kratšie ako 22 ms, najviac 700 ms), a až potom letí
  naplanuj(okamzite) {
    if (!this.ok() || typeof requestAnimationFrame !== 'function') return;
    const v = (typeof st === 'object' && st) ? st.faza + '|' + st.view + '|' + (st.flow ? 'f' : '') + (st.hra ? 'h' : '') : '';
    // Múdra z úvodnej obrazovky: prvý let appky začne tam, kde sedí na nápise Svetom
    if (!this.el || this.el.classList.contains('prec')) { const us = document.querySelector('.uvod:not(.pryc) .uvod-sova'); if (us) { const r = us.getBoundingClientRect(); if (r.width) this.zUvodu = { x: r.left + scrollX, y: r.top + scrollY, w: r.width }; } }
    if (v !== this.pohlad) { this.pohlad = v; this.pripni(); }
    cancelAnimationFrame(this.rafId);
    if (okamzite) { this.rafId = requestAnimationFrame(() => this.sync(true)); return; }
    const zac = performance.now(); let posl = 0, posl2 = 0, dobre = 0;
    const cakaj = ts => {
      if (posl) dobre = ts - posl < 22 ? dobre + 1 : 0;
      posl = ts;
      if (dobre >= 2 || ts - zac > 700 || (posl2 && ts - zac > 90 && this.naKarte())) { this.sync(false); return; } // v Dedinke letí na grafickej karte, netreba čakať na pokoj
      posl2 = 1;
      this.rafId = requestAnimationFrame(cakaj);
    };
    this.rafId = requestAnimationFrame(cakaj);
  },
  pripni() {
    const el = this.el; if (!el || el.classList.contains('prec')) return;
    if (this.beh) { this.vznasaj(); return; }
    const r = el.getBoundingClientRect();
    el.style.position = 'fixed'; el.style.left = r.left + 'px'; el.style.top = r.top + 'px';
  },
  sync(okamzite) {
    if (!this.ok()) return;
    try {
      this.priprav();
      const c = this.ciel();
      if (!c) { if (this.inaSova()) this.zmizni(); else this.odlet(); return; }
      const v = c.dataset.vyraz || 'ahoj';
      // to isté miesto: let nech dobehne, inak sa len dorovná
      if (c === this.miesto) { if (!this.beh) { this.poloz(c); this.nastavVyraz(v); } return; }
      this.miesto = c;
      document.body.classList.toggle('dz-sova-prec', c.dataset.miesto !== 'domov');
      const prec = this.el.classList.contains('prec');
      const sadni = () => { this.zastav(); this.upokoj(); this.el.classList.remove('prec'); this.poloz(c); this.nastavVyraz(v); this.nuda(); };
      if (okamzite || this.ticho()) { sadni(); return; }
      if (!this.vOkne(this.miera(c))) {
        // miesto je mimo okna: Múdra sa v okne stratí a sadne si naň (letieť k nemu by znamenalo vyletieť z obrazovky)
        if (prec) sadni(); else this.vyprchaj(() => { if (this.miesto === c) sadni(); });
        return;
      }
      const zu = prec && this.zUvodu ? Object.assign({ op: 1 }, this.zUvodu) : null;
      this.zUvodu = null;
      this.let(prec ? zu : this.vidno(), c, v);
    } catch (e) { /* bez skutočnej stránky (testy) sa nič nedeje */ }
  },
  // poistka jednej Múdrej: nová obrazovka má vlastnú nakreslenú Múdru (napríklad v kvíze či oslave), ktorú vidno v okne
  inaSova() {
    return [...document.querySelectorAll('svg.mudra')].some(s => {
      if (s.closest('#dz-sova, .dz-nahr, .uvod')) return false;
      const r = s.getBoundingClientRect(); return r.width > 20 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(s).visibility !== 'hidden';
    });
  },
  // vtedy lietajúca Múdra neodlieta popri nej, ale hneď sa stratí (nesmú byť naraz dve)
  zmizni() {
    const el = this.el; this.miesto = null; if (!el || el.classList.contains('prec')) return;
    this.zastav(); this.upokoj(); el.classList.add('prec');
  },
  vOkne(b) {
    const h = b.w * 222 / 184, vw = document.documentElement.clientWidth || innerWidth;
    return b.y + h > scrollY + 10 && b.y < scrollY + innerHeight - 10 && b.x + b.w > scrollX && b.x < scrollX + vw;
  },
  // položí Múdru na miesto (súradnice stránky, posúva sa spolu s obsahom; miesto v pevnom paneli drží k oknu)
  poloz(c) {
    const r = this.miera(c), s = this.el.style;
    s.position = r.fix ? 'fixed' : 'absolute';
    s.left = (r.fix ? r.x - scrollX : r.x) + 'px'; s.top = (r.fix ? r.y - scrollY : r.y) + 'px'; s.width = r.w + 'px';
    this.el.classList.toggle('na-bydle', c.dataset.miesto === 'dom');
    document.body.classList.toggle('dz-v-dome', c.dataset.miesto === 'dom');
  },
  nastavVyraz(v) {
    const s = this.svg(); if (!s || this.vyraz === v) return;
    this.vyraz = v; try { Mudra.zmen(s, v); } catch (e) { /* stará Múdra */ }
    this.pripravSnimky(v);
  },
  // obrázky letu pre výraz v a súčasný režim (farby z premenných sa vpíšu priamo, <img> premenné nepozná): tá istá tvár,
  // veľké letové krídla v piatich uhloch, širší rám (krídla presahujú telo). Pripravujú sa vopred v pokoji; kým nie sú, letí živá kresba s mávaním cez CSS.
  pripravSnimky(v) {
    const kluc = this.kluc(v), box = this.el && this.el.querySelector('.dz-sv-snimky');
    if (!box || this.snKluc === kluc || this.snPriprava === kluc) return;
    this.snPriprava = kluc;
    const robit = () => {
      if (this.snPriprava !== kluc) return;
      const cs = getComputedStyle(document.documentElement);
      const farby = z => z.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/var\((--[\w-]+),\s*([^)]+)\)/g, (m, n, f) => (cs.getPropertyValue(n) || '').trim() || f);
      const nove = DZ_KRIDLA.map((a, i) => { const im = new Image(); im.className = 'dz-sn dz-sn' + i; im.alt = ''; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(farby(mudra(v, { krid: a })).replace('viewBox="8 -2 184 222"', 'viewBox="-52 -30 304 262"')); return im; });
      Promise.all(nove.map(im => im.decode ? im.decode().catch(() => {}) : null)).then(() => {
        if (this.snPriprava !== kluc || this.beh) { if (this.snPriprava === kluc) setTimeout(robit, 400); return; }
        box.replaceChildren(...nove); this.snKluc = kluc; this.snPriprava = ''; this.snimka = -1;
      });
    };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(robit, { timeout: 1200 }); else setTimeout(robit, 200);
  },
  // poloha krídel v lete: obrázok i (0 až 4), alebo -1 = živá kresba
  krid(i) {
    const el = this.el, ims = el.querySelectorAll('.dz-sn'), ok = ims.length === DZ_KRIDLA.length && this.snKluc === this.kluc();
    el.classList.toggle('dz-leti-zivo', i >= 0 && !ok);
    el.classList.toggle('dz-obr', i >= 0 && ok);
    if (!ok || i === this.snimka) return;
    if (this.snimka >= 0 && ims[this.snimka]) ims[this.snimka].classList.remove('on');
    if (i >= 0) ims[i].classList.add('on');
    this.snimka = i;
  },
  // jedna slučka pohybu naraz: nový let vždy zastaví starý (žiadne dva lety cez seba)
  spusti(krok) {
    this.zastav();
    const beh = { raf: 0 };
    const tik = ts => { if (this.beh !== beh) return; if (krok(ts) === false) { if (this.beh === beh) this.beh = null; return; } beh.raf = requestAnimationFrame(tik); };
    this.beh = beh; beh.raf = requestAnimationFrame(tik);
  },
  zastav() { const b = this.beh; this.beh = null; if (b) { cancelAnimationFrame(b.raf); clearTimeout(b.cas); (b.anim || []).forEach(a => { a.onfinish = null; a.cancel(); }); } clearTimeout(this.nudaT); },
  // späť do pokoja: bez letových tried a inline transformácií
  upokoj() {
    const el = this.el, s = el.style, l = el.querySelector('.dz-sv-let');
    if (el.getAnimations) el.getAnimations().forEach(a => a.cancel());
    this.krid(-1);
    el.classList.remove('dz-leti', 'dz-leti-zivo', 'dz-obr', 'dz-karta');
    s.transform = ''; s.transformOrigin = ''; s.opacity = ''; if (l) l.style.transform = '';
    this.poz = null;
  },
  // Múdra s ľavým horným rohom v (x, y) stránky, zväčšená k-krát a naklonená o r stupňov okolo stredu tela
  kresli(f, x, y, k, r, op) {
    const cx = f.w / 2, cy = f.h * .58, s = this.el.style;
    s.transform = `translate(${(x - f.L + cx * k).toFixed(1)}px, ${(y - f.T + cy * k).toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${k.toFixed(4)}) translate(${-cx}px, ${-cy}px)`;
    s.opacity = op >= .995 ? '' : Math.max(0, op).toFixed(3);
    this.poz = { x, y, w: f.w * k, op };
  },
  // začiatok pohybu: Múdra sa postaví do stránky na bod a (súradnice stránky) so šírkou w
  zacni(a, w) {
    const el = this.el, s = el.style, f = { L: a.x, T: a.y, w, h: w * 222 / 184 };
    if (el.getAnimations) el.getAnimations().forEach(x => x.cancel());
    el.classList.remove('prec', 'na-bydle'); el.classList.add('dz-leti');
    document.body.classList.remove('dz-v-dome');
    s.position = 'absolute'; s.left = f.L + 'px'; s.top = f.T + 'px'; s.width = w + 'px'; s.transformOrigin = '0 0';
    this.kresli(f, a.x, a.y, a.w / w, 0, a.op == null ? 1 : a.op);
    return f;
  },
  // prikrčenie pred vzletom (p od 0 do 1): stlačí sa, zdvihne krídla a odrazí sa (natiahne)
  prikrc(p) {
    const l = this.el.querySelector('.dz-sv-let'); if (!l) return;
    const e = q => q * q * (3 - 2 * q);
    let sx, sy;
    if (p < .62) { const q = e(p / .62); sx = 1 + .08 * q; sy = 1 - .13 * q; }
    else { const q = e((p - .62) / .38); sx = 1.08 - .13 * q; sy = .87 + .19 * q; }
    l.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    this.krid(p < .5 ? -1 : p < .78 ? 7 : 0);
  },
  // let z bodu a (null = prilet: Múdra priletí s mávaním spoza horného okraja okna, tam, kam predtým odletela) na miesto c
  let(a, c, v) {
    const el = this.el, b0 = this.miera(c), w = b0.w;
    const zoSedu = !!a && !this.beh && !(a.op < 1), zvonku = !a;
    if (!a) {
      const vw = document.documentElement.clientWidth || innerWidth, zLava = b0.x + w / 2 > scrollX + vw / 2;
      a = { x: Math.min(Math.max(b0.x + (zLava ? -1 : 1) * Math.min(120, vw * .28), scrollX + 4), scrollX + vw - w - 4), y: scrollY - w * 1.25, w: w * .85, op: 1 };
    }
    const dx = b0.x - a.x, dy = b0.y - a.y, dist = Math.hypot(dx, dy), op0 = a.op == null ? 1 : a.op;
    if (dist < 3 && op0 >= 1 && Math.abs(a.w - w) < 2) { this.zastav(); this.upokoj(); this.poloz(c); this.pristal(c, v, false); return; }
    const prip = zoSedu ? 230 : 0, dur = Math.round(Math.max(640, Math.min(1200, 560 + dist * .5)));
    const H = Math.max(34, Math.min(120, 30 + dist * .26)), smer = Math.abs(dx) < 14 ? 0 : Math.sign(dx), plachti = dur > 820;
    const P1 = zvonku ? { x: a.x + dx * .35, y: a.y + dy * .3 } : { x: a.x + dx * .18, y: a.y - H }, P2 = { x: b0.x - dx * .2, y: b0.y - H * .8 };
    const B = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
    const hl = (q, z, k) => { const t = Math.max(0, Math.min(1, (q - z) / (k - z))); return t * t * (3 - 2 * t); };
    let posl = b0, t0 = 0;
    const f = this.zacni(a, w), l = el.querySelector('.dz-sv-let');
    if (zoSedu) this.zvuk('sova-vzlet');
    // kde a v akej polohe je Múdra T ms po odraze, keď je cieľ na bode b
    const stav = (T, b) => {
      const u = Math.min(1, T / dur), sm = u * u * (3 - 2 * u);
      let x = B(sm, a.x, P1.x, P2.x, b0.x) + (b.x - b0.x) * sm, y = B(sm, a.y, P1.y, P2.y, b0.y) + (b.y - b0.y) * sm;
      const k = a.w / w + (b.w / w - a.w / w) * sm;
      // krídla: mávanie, pri dlhom lete plachtenie, pred cieľom brzdenie zdvihnutými krídlami, nakoniec roztiahnuté k miestu
      const mav = DZ_MAV[Math.floor(T / 36) % 8];
      let i = mav;
      if (u > .9) i = DZ_SIAHNI; else if (u > .72) i = Math.floor(T / 90) % 2 ? 7 : DZ_BRZDI; else if (plachti && u > .4 && u < .62) i = DZ_PLACHTI;
      if (u < .72 && i === mav) y -= f.h * k * .03 * Math.sin(T / 288 * Math.PI * 2); // telo sa pri mávaní jemne hojdá
      // drží sa v okne (na konci už presne na mieste)
      const vw = document.documentElement.clientWidth || innerWidth, ww = f.w * k, hh = f.h * k, m = hl(u, .82, 1);
      const cx = Math.min(Math.max(x, scrollX + 2), scrollX + vw - ww - 2), cy = Math.min(Math.max(y, zvonku ? -Infinity : scrollY + 4), scrollY + this.spodok() - hh - 4); // prilet ide zhora zvonku, dole po lištu
      x = cx + (x - cx) * m; y = cy + (y - cy) * m;
      // náklon: do smeru letu, pri brzdení dozadu
      const r = smer * (8 * Math.sin(Math.PI * Math.min(1, u / .72)) - 7 * Math.sin(Math.PI * hl(u, .72, 1)));
      return { x, y, k, r, i, u, op: op0 + (1 - op0) * hl(u, 0, .3) };
    };
    if (this.naKarte() && this.letNaKarte(f, a, b0, c, v, prip, dur, stav)) return;
    this.spusti(ts => {
      if (!t0) t0 = ts;
      const t = ts - t0;
      if (t < prip) { this.prikrc(t / prip); return; }
      const T = t - prip;
      // po odraze sa natiahnuté telo vráti do tvaru
      if (l) l.style.transform = prip && T < 150 ? `scale(${(.95 + .05 * T / 150).toFixed(3)}, ${(1.06 - .06 * T / 150).toFixed(3)})` : '';
      // cieľ v tejto snímke (miesto sa mohlo pohnúť); keď ho prekreslenie zmazalo, platí posledná poloha
      const b = c.isConnected ? this.miera(c) : posl; posl = b;
      const s = stav(T, b);
      this.krid(s.i);
      this.kresli(f, s.x, s.y, s.k, s.r, s.op);
      if (s.u >= 1) { this.zastav(); this.upokoj(); this.poloz(c); this.pristal(c, v, true); return false; }
    });
  },
  // 5.17 let do Dedinky: celá dráha aj mávanie sa vopred zapíšu ako animácie transform a opacity, ktoré prehrá grafická karta. V Dedinke totiž každá zmena
  // Múdrej na hlavnom vlákne znova poskladá celú veľkú kresbu (pri 4× pomalšom procesore 20 ms na snímok, let mal 27 snímok za sekundu).
  // Dráha, výrazy a obrázky krídel sú tie isté ako inde. Bez pripravených obrázkov (hneď po štarte) sa použije obyčajný let.
  naKarte() { return document.body.classList.contains('ded-v') && typeof Element.prototype.animate === 'function'; },
  letNaKarte(f, a, b0, c, v, prip, dur, stav) {
    const el = this.el, ims = [...el.querySelectorAll('.dz-sn')], l = el.querySelector('.dz-sv-let'), telo = el.querySelector('.dz-sv-in'); if (ims.length !== DZ_KRIDLA.length || this.snKluc !== this.kluc() || !l) return false;
    const DOZ = 150, spolu = prip + dur + DOZ, cx = f.w / 2, cy = f.h * .58, e2 = q => q * q * (3 - 2 * q), N = Math.ceil(spolu / 20), tr = [], sk = [];
    const prikrc = p => p < .62 ? [1 + .08 * e2(p / .62), 1 - .13 * e2(p / .62)] : [1.08 - .13 * e2((p - .62) / .38), .87 + .19 * e2((p - .62) / .38)];
    const rady = ims.map(() => []), zivo = []; let posl = -2; // kedy je ktorý obrázok vidno (-1 = živá kresba)
    for (let n = 0; n <= N; n++) {
      const t = Math.min(spolu, n * 20), offset = t / spolu, s = stav(Math.max(0, t - prip), b0), i = t < prip ? (t / prip < .5 ? -1 : t / prip < .78 ? 7 : 0) : s.i;
      tr.push({ offset, opacity: s.op, transform: `translate(${(s.x - f.L + cx * s.k).toFixed(2)}px, ${(s.y - f.T + cy * s.k).toFixed(2)}px) rotate(${s.r.toFixed(2)}deg) scale(${s.k.toFixed(4)}) translate(${-cx}px, ${-cy}px)` });
      const T = t - prip, z = t < prip ? prikrc(t / prip) : prip && T < 150 ? [.95 + .05 * T / 150, 1.06 - .06 * T / 150] : t > prip + dur ? [1 + .08 * Math.sin((T - dur) / DOZ * Math.PI), 1 - .1 * Math.sin((T - dur) / DOZ * Math.PI)] : [1, 1]; sk.push({ offset, transform: `scale(${z[0].toFixed(3)}, ${z[1].toFixed(3)})` });
      if (i !== posl) { rady.forEach((r, j) => { if (j === i || j === posl || !r.length) r.push({ offset, opacity: j === i ? 1 : 0, easing: 'steps(1, end)' }); }); if ((i < 0) !== (posl < 0) || !zivo.length) zivo.push({ offset, opacity: i < 0 ? 1 : 0, easing: 'steps(1, end)' }); posl = i; }
    }
    // po dosadnutí je živá kresba hneď celá, zoslabne len obrázok s roztiahnutými krídlami nad ňou (telo ani na chvíľu nespriehľadnie)
    const kon = (prip + dur) / spolu, koniec = (r, z, na) => { r.push({ offset: kon, opacity: z }, { offset: 1, opacity: na }); }; rady.forEach((r, j) => { const z = r[r.length - 1].opacity; koniec(r, z, 0); }); zivo.push({ offset: kon, opacity: 1 }, { offset: 1, opacity: 1 });
    const beh = { raf: 0, anim: [], zac: performance.now(), kde: () => { const s = stav(Math.max(0, performance.now() - beh.zac - prip), b0); return { x: s.x, y: s.y, w: f.w * s.k, op: s.op }; } }, o = { duration: spolu, fill: 'both', easing: 'linear' };
    this.zastav(); this.krid(-1); this.beh = beh; el.classList.add('dz-karta'); /* krid: po prerušenom lete by trieda dz-obr skryla živú kresbu pri dosadnutí */ el.style.transform = '';
    beh.anim = [el.animate(tr, o), l.animate(sk, o), telo.animate(zivo, o), ...ims.map((im, j) => im.animate(rady[j], o))];
    let hotovo = 0; const sadni = () => { if (hotovo++ || this.beh !== beh) return; this.zastav(); this.upokoj(); this.poloz(c); this.pristal(c, v, true); };
    beh.anim[0].onfinish = sadni; beh.cas = setTimeout(sadni, spolu + 1500); // poistka
    return true;
  },
  // dosadnutie: telo sa stlačí a narovná, krídla sa zložia, bidlo sa pod váhou prehne; nový výraz až po usadení
  pristal(c, v, anim) {
    const el = this.el;
    if (anim && !this.ticho() && this.naKarte()) this.zvuk('sova-pristan'); // dosadnutie je už v lete na karte
    else if (anim && !this.ticho()) {
      const l = el.querySelector('.dz-sv-let'), s = this.svg(), V = typeof VYRAZY === 'object' ? VYRAZY : {}, z = V[this.vyraz] || {};
      if (l) l.animate([{ transform: 'scale(1.09, .88)' }, { transform: 'scale(.97, 1.04)', offset: .45 }, { transform: 'scale(1.01, .99)', offset: .75 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
      if (s) for (const [tr, kl] of [['.ow-wl', 'wl'], ['.ow-wr', 'wr']]) {
        const wg = s.querySelector(tr), d = Math.max(-150, Math.min(150, DZ_ROZTIAHNUTE - (z[kl] || 0)));
        if (wg && Math.abs(d) > 4) wg.animate([{ transform: `rotate(${d}deg)` }, { transform: `rotate(${(-d * .08).toFixed(1)}deg)`, offset: .7 }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.3, .8, .4, 1)' });
      }
      if (c.dataset.miesto === 'dom') { const k = document.querySelector('.dz-konar'); if (k && k.animate) k.animate([{ transform: 'none' }, { transform: 'rotate(-1.4deg)', offset: .3 }, { transform: 'rotate(.5deg)', offset: .62 }, { transform: 'rotate(-.15deg)', offset: .85 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' }); }
      this.zvuk('sova-pristan');
    }
    if (v !== this.vyraz) setTimeout(() => { if (this.miesto === c && !this.beh) this.nastavVyraz(v); }, 380);
    else this.pripravSnimky(v);
    this.nuda();
  },
  // Múdra odletí s mávaním za horný okraj okna (bez miesta, alebo keď je miesto mimo okna); potom hotovo().
  // Nevybledne ani nepreblikne: stratí sa až za okrajom, kam ju už nevidno (posledný kúsok len pre istotu priehľadný).
  vyprchaj(hotovo) {
    const el = this.el;
    if (this.ticho()) { this.zastav(); this.upokoj(); el.classList.add('prec'); if (hotovo) hotovo(); return; }
    const a = this.vidno(), zoSedu = !this.beh, w = a.w, h = w * 222 / 184, prip = zoSedu ? 220 : 0, op0 = a.op == null ? 1 : a.op;
    const vw = document.documentElement.clientWidth || innerWidth, smer = a.x + w / 2 > scrollX + vw / 2 ? 1 : -1;
    // cieľ: nad horným okrajom, kúsok k bližšiemu boku; oblúk najprv hore (odraz), potom šikmo von
    const bx = Math.min(Math.max(a.x + smer * Math.min(140, vw * .3), scrollX - w * .2), scrollX + vw - w * .8), by = scrollY - h * 1.4;
    const dist = Math.hypot(bx - a.x, by - a.y), dur = Math.round(Math.max(620, Math.min(1000, 420 + dist * .6)));
    const P1 = { x: a.x + (bx - a.x) * .1, y: a.y - Math.min(70, h * .8) }, P2 = { x: bx - (bx - a.x) * .35, y: by + h * .4 };
    const B = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
    const f = this.zacni(a, w);
    if (zoSedu) this.zvuk('sova-vzlet');
    let t0 = 0;
    this.spusti(ts => {
      if (!t0) t0 = ts;
      const t = ts - t0;
      if (t < prip) { this.prikrc(t / prip); return; }
      const T = t - prip, u = Math.min(1, T / dur), e = u * u * (2.2 - 1.2 * u), k = 1 - .15 * e;
      const l = el.querySelector('.dz-sv-let'); if (l && l.style.transform) l.style.transform = '';
      this.krid(DZ_MAV[Math.floor(T / 36) % 8]);
      const x = B(e, a.x, P1.x, P2.x, bx), y = B(e, a.y, P1.y, P2.y, by) - f.h * .03 * Math.sin(T / 288 * Math.PI * 2);
      this.kresli(f, x, y, k, smer * 10 * Math.sin(Math.PI * Math.min(1, u * 1.2)), op0 * (u < .85 ? 1 : 1 - (u - .85) / .15));
      if (u >= 1) { this.zastav(); this.upokoj(); el.classList.add('prec'); if (hotovo) hotovo(); return false; }
    });
  },
  odlet() {
    if (!this.el || this.el.classList.contains('prec')) return;
    this.miesto = null;
    this.vyprchaj();
  },
  // nová obrazovka uprostred letu: Múdra sa na mieste vznáša (pripnutá k oknu), kým sa nevie, kam ďalej
  vznasaj() {
    const p = this.vidno(), el = this.el, w = p.w, op = p.op == null ? 1 : p.op, vx = p.x - scrollX, vy = p.y - scrollY;
    this.zastav();
    if (el.getAnimations) el.getAnimations().forEach(x => x.cancel());
    const s = el.style; s.position = 'fixed'; s.left = vx + 'px'; s.top = vy + 'px'; s.width = w + 'px'; s.transformOrigin = '0 0';
    let t0 = 0;
    this.spusti(ts => {
      if (!t0) t0 = ts;
      const T = ts - t0, dy = -w * .04 * Math.sin(T / 288 * Math.PI * 2);
      this.krid(DZ_MAV[Math.floor(T / 36) % 8]);
      s.transform = `translateY(${dy.toFixed(1)}px)`; s.opacity = op >= .995 ? '' : op.toFixed(3);
      this.poz = { x: vx + scrollX, y: vy + dy + scrollY, w, op };
      if (T > 2500) { this.miesto = null; this.vyprchaj(); return false; } // nikam nepoletela: stratí sa
    });
  },
  // zvuky letu: jemné, najviac raz za 3 s
  zvuk(n) {
    const t = Date.now(); if (t - this.zvukCas < 3000) return; this.zvukCas = t;
    try { Zvuk.hraj(n); } catch (e) { /* bez zvuku */ }
  },
  // keď Múdra pokojne sedí, občas si sama niečo urobí: vyčistí si perie, rozhliadne sa, pohupne sa
  nuda() {
    clearTimeout(this.nudaT);
    if (this.ticho()) return;
    this.nudaT = setTimeout(() => {
      const s = this.svg(), c = s && s.getAttribute('class') || '';
      if (!this.beh && s && !document.hidden && !this.el.classList.contains('prec') && !/mz-spi|mz-p-|mz-mimo/.test(c) && typeof Mudra === 'object' && Mudra.pohyb) {
        const moznosti = ['cisti', 'rozhliadni', 'cisti', 'pohupni'];
        Mudra.pohyb(s, moznosti[Math.floor(Math.random() * moznosti.length)]);
      }
      this.nuda();
    }, 9000 + Math.random() * 8000);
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
  // keď sa miesto pohne (zmenil sa obsah nad ním, iná šírka okna), Múdra sa k nemu krátko presunie
  dorovnaj() {
    const el = this.el; if (!el || this.beh || !this.miesto || el.classList.contains('prec')) return;
    if (!this.miesto.isConnected) return; // nová obrazovka: let spustí render cez naplanuj, nie táto kontrola
    const r = this.miera(this.miesto), fixed = el.style.position === 'fixed';
    if (fixed && !r.fix) return; // pripnutá pri zmene obrazovky, čaká na let
    const x = (parseFloat(el.style.left) || 0) + (fixed ? scrollX : 0), y = (parseFloat(el.style.top) || 0) + (fixed ? scrollY : 0), ddx = x - r.x, ddy = y - r.y;
    if (Math.abs(ddx) <= 1 && Math.abs(ddy) <= 1 && Math.abs((parseFloat(el.style.width) || 0) - r.w) <= 1) return;
    this.poloz(this.miesto);
    if (Math.hypot(ddx, ddy) < 80 && !this.ticho()) el.animate([{ transform: `translate(${ddx}px, ${ddy}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  },
  reset() { this.dole = false; },
};
if (typeof addEventListener === 'function' && typeof requestAnimationFrame === 'function') {
  let posT = 0, rozT = 0;
  // pri posune stačí kontrola zhruba 6-krát za sekundu (Múdra je v súradniciach stránky a posúva sa sama)
  addEventListener('scroll', () => { if (!posT) posT = setTimeout(() => requestAnimationFrame(() => { posT = 0; DzSova.posun(); }), 160); }, { passive: true });
  // zmena veľkosti okna: počas letu sa cieľ meria sám, po nej sa Múdra dorovná na nové miesto
  addEventListener('resize', () => { clearTimeout(rozT); rozT = setTimeout(() => { if (!DzSova.leti) DzSova.naplanuj(true); }, 120); });
  setInterval(() => { if (!document.hidden) DzSova.dorovnaj(); }, 900);
}

// pri posúvaní Cesty mesiaca a Dedinky na chvíľu zastanú animácie vnútri veľkých kresieb (prehliadač ich nemusí prekresľovať, nesekajú sa)
// 5.14: zastavujú sa len bežiace animácie (Web Animations), nie pravidlo "body.dz-tah * { animation-play-state }": to pri každom posune
// prepočítalo štýly všetkých ~4000 prvkov kresby dvakrát (vstup a koniec posunu), na pomalom mobile 150 až 280 ms.
let dzTahT = 0, dzStoji = [];
addEventListener('scroll', () => {
  const b = document.body, scena = b.classList.contains('ct-noc-on') || b.classList.contains('ded-v');
  if (!b.classList.contains('dz-tah')) {
    b.classList.add('dz-tah'); // pri posune stojí aj dýchanie Múdrej (59-mudra.css): na pomalom mobile ušetrí asi štvrtinu práce pri posúvaní tém
    if (scena) try {
      document.querySelectorAll('.ct-scena-svg, .ds-svg, .ct-scena').forEach(r => r.getAnimations({ subtree: true }).forEach(a => { if (a.playState === 'running' && a.effect && a.effect.target !== r) { a.pause(); dzStoji.push(a); } }));
    } catch (e) { /* bez Web Animations sa nič nezastaví */ }
  }
  clearTimeout(dzTahT); dzTahT = setTimeout(() => { b.classList.remove('dz-tah'); const z = dzStoji; dzStoji = []; z.forEach(a => { try { if (a.playState === 'paused') a.play(); } catch (e) { /* animácia už zanikla */ } }); }, 220);
}, { passive: true, capture: true });

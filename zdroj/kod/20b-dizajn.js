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
  // bidielko: drevený stĺpik na trávnatom kopčeku, priečka s uzlíkom a lístkami, miska so zrnkami; tieň na zemi
  bidlo: () => `<svg class="dz-bidlo-svg" viewBox="0 0 150 120" aria-hidden="true"><g stroke="var(--dz-ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="78" cy="111" rx="52" ry="6" fill="var(--dz-tien-zem)" stroke="none"/>
      <path d="M30 110c4-12 20-17 48-17s44 5 48 17z" fill="var(--dz-trava)"/>
      <path d="M38 105c8-6 22-8 40-8" fill="none" stroke="var(--dz-trava-l)" stroke-width="3" opacity=".9"/>
      <path d="M44 109l-2-7M50 108l1-8M104 108l2-8M111 109l-1-7M98 109l-3-6" fill="none" stroke="var(--dz-trava-d)" stroke-width="2"/>
      <path d="M71 100V40h12v60z" fill="var(--dz-drevo)"/>
      <path d="M79.5 41v58" fill="none" stroke="var(--dz-drevo-d)" stroke-width="3.2" opacity=".8"/>
      <path d="M74 46v20M74.5 72v14" fill="none" stroke="var(--dz-drevo-l)" stroke-width="1.8" opacity=".9"/>
      <ellipse cx="77" cy="80" rx="2" ry="3" fill="var(--dz-drevo-d)" stroke-width="1.4"/>
      <path d="M14 40c18-4 40-5 60-4s44 1 64 5" fill="none" stroke-width="13"/>
      <path d="M14 40c18-4 40-5 60-4s44 1 64 5" fill="none" stroke="var(--dz-drevo)" stroke-width="8.6"/>
      <path d="M18 37.5c16-3 34-4 52-3.4M88 34.8c16 .3 32 1.2 46 3.6" fill="none" stroke="var(--dz-drevo-l)" stroke-width="2"/>
      <circle cx="13.5" cy="40" r="5.2" fill="var(--dz-drevo-l)"/><circle cx="13.5" cy="40" r="2" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.4"/>
      <circle cx="138.5" cy="41" r="5.2" fill="var(--dz-drevo-l)"/><circle cx="138.5" cy="41" r="2" fill="none" stroke="var(--dz-drevo-d)" stroke-width="1.4"/>
      <path d="M69 34l16 8M85 34l-16 8" fill="none" stroke="var(--dz-povraz)" stroke-width="3.2"/>
      <path d="M120 38c3-8 9-12 17-12-1 8-7 13-17 12z" fill="var(--dz-list)"/><path d="M121 37c4-4 8-7 13-9" fill="none" stroke="var(--dz-list-d)" stroke-width="1.6"/>
      <path d="M118 39c-6-5-14-5-19 0 6 4 13 4 19 0z" fill="var(--dz-list-l)"/>
      <path d="M26 41c-2 7 0 13 6 17 1-7-1-13-6-17z" fill="var(--dz-list)"/>
      <path d="M92 52h20l-2 7a8 8 0 0 1-16 0z" fill="var(--dz-miska)"/><path d="M90.5 52h23" stroke-width="3"/>
      <circle cx="98" cy="50.5" r="1.5" fill="#E2A93C" stroke="none"/><circle cx="102.5" cy="49.5" r="1.5" fill="#E2A93C" stroke="none"/><circle cx="106.5" cy="50.5" r="1.5" fill="#E2A93C" stroke="none"/>
      <path d="M95 45v7M109 45v7" fill="none" stroke="var(--dz-povraz)" stroke-width="1.8"/><path d="M95 45q7-6 14 0" fill="none" stroke="var(--dz-povraz)" stroke-width="1.8"/></g></svg>`,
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
    sc.inert = false; sc.removeAttribute('aria-hidden');
    document.documentElement.style.setProperty('--dz-sh', sc.offsetHeight + 'px');
    document.body.classList.add('dz-strom-on');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Zvuk.play('okno'); Haptika.hraj('tuk');
    const x = sc.querySelector('[data-strom-zavri]'); if (x && x.focus) x.focus({ preventScroll: true });
  },
  zavri(ticho) {
    const sc = this.sc(); document.body.classList.remove('dz-strom-on');
    if (sc) { sc.inert = true; sc.setAttribute('aria-hidden', 'true'); }
    if (!ticho) Zvuk.play('zavri');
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

// Múdra letí: keď dieťa posunie Domov nižšie, preletí z miesta nad lístkom na bidielko pri dlaždiciach a pri posune hore späť
const DzLet = {
  dole: false, leti: false,
  kontrola() {
    if (!document.body.classList.contains('domov-v') || DomStrom.otvoreny()) return;
    const bid = document.querySelector('.dz-bidlo-miesto'), sova = document.querySelector('.dom-mud');
    if (!bid || !sova || this.leti) return;
    // prah podľa toho, koľko sa dá Domov posunúť (aj na vysokom telefóne, kde sa posúva len kúsok)
    const max = document.documentElement.scrollHeight - innerHeight; if (max < 40) return;
    const prah = Math.min(160, max * .55), y = scrollY;
    const chceDole = this.dole ? y > prah * .45 : y > prah;
    if (chceDole !== this.dole) this.let(chceDole, sova, bid);
  },
  let(dole, sova, bid) {
    const ciel = dole ? bid : document.querySelector('.dom-hore'); if (!ciel) return;
    const a = sova.getBoundingClientRect();
    ciel.appendChild(sova); sova.classList.toggle('na-bidle', dole);
    this.dole = dole;
    const b = sova.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    const owl = sova.querySelector('.owl'), m = owl && owl.getAttribute('data-m');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !sova.animate || (Math.abs(dx) < 2 && Math.abs(dy) < 2)) return;
    this.leti = true;
    if (owl) owl.setAttribute('data-m', 'cheer');
    const obl = Math.min(-60, Math.min(dy, 0) - 50); // oblúk letu nad priamou čiarou
    const an = sova.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(1)` },
      { transform: `translate(${dx * .5}px, ${dy * .5 + obl}px) rotate(${dx > 0 ? -12 : 12}deg) scale(.92)`, offset: .5 },
      { transform: 'translate(0, -8px) rotate(0deg) scale(1.03)', offset: .88 },
      { transform: 'none' },
    ], { duration: 900, easing: 'cubic-bezier(.45,.05,.4,1)' });
    Zvuk.play('pop');
    an.onfinish = an.oncancel = () => { this.leti = false; if (owl) owl.setAttribute('data-m', m || 'hi'); this.kontrola(); };
  },
  // po prekreslení Domova sedí Múdra vždy hore
  reset() { this.dole = false; this.leti = false; },
};
addEventListener('scroll', () => DzLet.kontrola(), { passive: true });

// pri posúvaní Cesty mesiaca a Dedinky na chvíľu zastanú animácie vnútri veľkých kresieb (prehliadač ich nemusí prekresľovať, nesekajú sa)
let dzTahT = 0;
addEventListener('scroll', () => {
  const b = document.body; if (!b.classList.contains('ct-noc-on') && !b.classList.contains('ded-v')) return;
  if (!b.classList.contains('dz-tah')) b.classList.add('dz-tah');
  clearTimeout(dzTahT); dzTahT = setTimeout(() => b.classList.remove('dz-tah'), 220);
}, { passive: true, capture: true });

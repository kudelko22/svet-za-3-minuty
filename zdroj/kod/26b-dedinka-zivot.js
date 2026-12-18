/* v59 Živá dedinka: vtáky na oblohe, ryba v jazierku a reakcie na ťuknutie (domček, zvieratko, strom, kvety, jazierko). Scéna: 26-dedinka-scena.js, štýly: 61b-dedinka-zivot.css.
   Pravidlo vlastníka (5.9.1): samy sa hýbu len Múdra a vybrané veci dedinky (zvieratká, dym, svetlá); ľudia po chodníkoch a vietor v tráve sú preč. */
const DedZivot = {
  // vtáky: dva kŕdliky pomaly preletia oblohou (cez deň), mávajú krídlami
  vtaky() {
    const vt = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="ds-vt-k" style="--d:${d}s"><path d="M-8 0q4-5 8 0q4-5 8 0" fill="none" stroke="var(--ink)" stroke-width="2"/></g></g>`;
    return `<g class="dv-den ds-vtaky" stroke-linecap="round" stroke-linejoin="round">
      <g class="ds-kdl" style="--t:58s;--d:-12s"><g transform="translate(0 150)">${vt(0, 0, 1, 0)}${vt(22, 9, .85, -.2)}${vt(-16, 12, .75, -.35)}</g></g>
      <g class="ds-kdl ds-kdl2" style="--t:74s;--d:-50s"><g transform="translate(0 122)">${vt(0, 0, .8, -.1)}${vt(17, 7, .7, -.3)}</g></g></g>`;
  },
  // jazierko: ryba, ktorá občas vyskočí (súradnice jazierka z krajiny)
  jazero(jx, jy) {
    return `<g class="ds-jz-ziv"><g transform="translate(${jx + 4} ${jy})"><g class="ds-ryba"><path d="M-6 0q6-5 12 0q-6 5-12 0zM-6 0l-4-3v6z" fill="var(--coral)" stroke="var(--ink)" stroke-width="1.3"/><circle cx="3" cy="-.8" r=".8" fill="var(--ink)"/></g>
      <ellipse class="ds-crr" rx="9" ry="2.6" fill="none" stroke="#fff" stroke-width="1.6"/></g></g>`;
  },
  // ťuknutie: reakcia podľa druhu veci; vráti true, ak ťuk spracovala
  tuk(el) {
    if (typeof DedStav !== 'undefined' && DedStav.zap) return false;
    const svg = el.ownerSVGElement, g = svg && svg.querySelector(':scope > g'); if (!g || !el.getBBox) return false;
    const x = el.dataset.zivX, kl = el.dataset.ziv, d = Dedinka.ziskaj(), typ = kl && d && d.miesta[kl] && d.miesta[kl][0], sk = typ ? DED_VEC[typ].sk : x;
    const bb = el.getBBox(), cx = bb.x + bb.width / 2, f1 = v => v.toFixed(1);
    const efekt = (html, ms = 1700) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', 'ds-ef'); e.setAttribute('aria-hidden', 'true'); e.innerHTML = html; g.appendChild(e); setTimeout(() => e.remove(), ms); };
    const pohyb = trieda => { el.classList.remove(trieda); void el.getBoundingClientRect(); el.classList.add(trieda); clearTimeout(el._zt); el._zt = setTimeout(() => el.classList.remove(trieda), 900); };
    if (x === 'jazero') {
      const r = el.querySelector('.ds-ryba'), c = el.querySelector('.ds-crr');
      [r, c].forEach(n => { if (n) { n.classList.remove('ds-skace'); void n.getBoundingClientRect(); n.classList.add('ds-skace'); setTimeout(() => n.classList.remove('ds-skace'), 1500); } });
      efekt([0, 1, 2].map(i => `<ellipse class="ds-ef-kruh" cx="${f1(cx + 4)}" cy="${f1(bb.y + bb.height * .45)}" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="1.8" style="--d:${i * .22}s"/>`).join(''));
      Zvuk.play('pop'); return true;
    }
    if (sk === 'domcek') { // klop-klop, domček sa zavrtí, z komína a striech vyjde obláčik
      pohyb('ds-r-dom'); Zvuk.play('tap'); setTimeout(() => Zvuk.play('tap'), 170);
      efekt([0, 1, 2].map(i => `<circle class="ds-ef-dym" cx="${f1(cx + (i - 1) * 7)}" cy="${f1(bb.y + 6)}" r="${5 + i}" fill="var(--dv-oblak)" stroke="var(--ink)" stroke-width="1.2" style="--d:${i * .14}s"/>`).join(''));
    } else if (sk === 'zviera') { // poskočí a nad ním vyletí srdiečko
      pohyb('ds-r-skok'); Zvuk.play(typ === 'zajac' ? 'boing' : 'pop');
      efekt(`<g transform="translate(${f1(cx)} ${f1(bb.y - 2)})"><path class="ds-ef-srdce" d="M0 3c-5-3.4-7-6-7-8.4a3.5 3.5 0 0 1 7-1.4a3.5 3.5 0 0 1 7 1.4c0 2.4-2 5-7 8.4z" fill="var(--coral)" stroke="var(--ink)" stroke-width="1.3"/></g>`);
    } else if (sk === 'strom') { // zatrasie sa a spadne pár listov
      pohyb('ds-r-strom'); Zvuk.play('krid');
      efekt([0, 1, 2].map(i => `<g transform="translate(${f1(bb.x + bb.width * (.25 + i * .25))} ${f1(bb.y + bb.height * (.3 + (i % 2) * .12))})"><path class="ds-ef-list" style="--d:${i * .18}s;--x:${(i - 1) * 9}px" d="M0 -4q4 1 3.6 5q-4 0-3.6-5z" fill="var(--dv-lis)" stroke="var(--ink)" stroke-width="1"/></g>`).join(''), 2000);
    } else if (sk === 'kvety') { // zakývu sa a vyletí motýlik
      pohyb('ds-r-kvet'); Zvuk.play('pop');
      efekt(`<g transform="translate(${f1(cx)} ${f1(bb.y + 4)})"><g class="ds-ef-mot"><g class="ds-kr"><path d="M0 0C-4 -9 -13 -11 -12 -4C-11 0 -5 1 0 0ZM0 0C4 -9 13 -11 12 -4C11 0 5 1 0 0Z" fill="var(--sun)" stroke="var(--ink)" stroke-width="1.2"/></g><path d="M0 -4v7" stroke="var(--ink)" stroke-width="2.2"/></g></g>`, 2000);
    } else { pohyb('ds-r-kyv'); Zvuk.play('tap'); }
    return true;
  },
};
document.addEventListener('click', e => {
  const c = e.target && e.target.closest ? e.target : null, el = c && c.closest('#ds-scena [data-ziv], #ds-scena [data-ziv-x]');
  if (!el || (typeof Prechod !== 'undefined' && Prechod.bezi) || st.view !== 'dedinka') return;
  if (DedZivot.tuk(el)) e.stopImmediatePropagation();
}, true);

// 5.11.8: stále pohyby zvieratiek sekali celú dedinku (80-pokoj-bez-pohybu.css). Namiesto nich občas jedno zvieratko krátko poskočí:
// prekresľuje sa len pol sekundy raz za pár sekúnd. V noci, pri stavaní, mimo obrazovky a pri obmedzení pohybu nič.
if (typeof document !== 'undefined' && typeof setInterval === 'function') setInterval(() => {
  try {
    if (st.view !== 'dedinka' || document.hidden || document.body.classList.contains('dz-tah') || document.documentElement.dataset.rezim === 'mesacny' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const z = [...document.querySelectorAll('#ds-scena .ds-zv')].map(a => a.closest('[data-ziv]') || a.querySelector('[data-ziv]')).filter(Boolean);
    const el = z[Math.floor(Math.random() * z.length)]; if (!el || el.classList.contains('ds-r-skok')) return;
    el.classList.add('ds-r-skok'); setTimeout(() => el.classList.remove('ds-r-skok'), 700);
  } catch (e) { /* bez dedinky sa nič nedeje */ }
}, 5000);

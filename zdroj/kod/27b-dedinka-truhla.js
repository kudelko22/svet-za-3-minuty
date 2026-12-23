/* 5.2 Moja dedinka: truhlička (kresba a otváranie). Pravidlá a dáta sú v 25-dedinka-data.js (Dedinka.truhlaNabidka, truhlaOtvor), tu len vzhľad.
   Zážitok: truhlička priletí a dopadne (prach) → čaká, hojdá sa a svieti → 2 ťuknutia (drevená, uvítacia) alebo 3 (strieborná, zlatá)
   s narastajúcim napätím (veko poskočí, spod neho svieti) → veko sa pružne otvorí, lúče, iskry, konfety → 3 veci vyskočia z truhličky
   jedna po druhej → výber 1 z 3 → „Super!“ → vec odletí do batohu, hviezdy do mešca. Vzácnejšia truhlička = výraznejší efekt.
   Pohyb len cez transform a opacity. Obmedzený pohyb: jedno ťuknutie a hneď výber, bez letov. „Preskočiť“ ide rovno na výber.
   Štýly: 62b-dedinka-truhla.css. Farby dreva a kovania podľa druhu sú tam (.tr-k-drevo, …), aby fungoval deň aj noc. */
const TRUHLA_TUKY = { drevo: 1, vitaj: 1, striebro: 2, zlato: 2 }; // 5.16: menej ťukov (drevená a uvítacia 1, vzácne 2)

Object.assign(DedCesta, {
  // truhlička okolo (0,0) = stred spodku. otv = otvorená (statická kresba), velka = do okna: zatvorené aj otvorené časti naraz, prepína ich CSS
  truhla(t, otv = false, velka = false) {
    const k = TRUHLA_TUKY[t] ? t : 'drevo', zl = k === 'zlato', sb = k === 'striebro', vt = k === 'vitaj';
    const nit = (x, y, r = 1.7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--tr-kov-l)" stroke-width="1.1"/>`;
    const hv = (x, y, r, fill, sw = 1.4) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}z" fill="${fill}" stroke-width="${sw}"/>`; };
    const otvCast = otv || velka, vekoZ = !otv || velka, H = velka ? -136 : -78;
    let s = `<g class="tr-k-${k}">`;
    if (!velka) s += `<ellipse cx="2" cy="1" rx="50" ry="6.5" fill="var(--ink)" opacity=".15" stroke="none"/><ellipse cx="1" cy=".5" rx="34" ry="4" fill="var(--ink)" opacity=".14" stroke="none"/>`;
    s += `<g class="tr-zar" fill="var(--sun)" stroke="none" opacity="0"><ellipse cx="0" cy="-32" rx="60" ry="46" opacity=".14"/><ellipse cx="0" cy="-32" rx="50" ry="37" opacity=".18"/><ellipse cx="0" cy="-32" rx="40" ry="29" opacity=".24"/></g>`;
    if (otvCast) {
      // lúče svetla z truhlice (za vekom, vidno ich okolo a nad ním)
      const lu = [[-36, -24, -96, -60], [-18, -7, -44, -16], [-3, 7, -6, 24], [12, 22, 34, 62], [26, 38, 74, 108]];
      s += (velka ? `<defs><linearGradient id="tr-luc-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--dv-j-sun)"/><stop offset=".55" stop-color="var(--dv-j-sun)" stop-opacity=".7"/><stop offset="1" stop-color="var(--dv-j-sun)" stop-opacity="0"/></linearGradient></defs>` : '') + `<g class="tr-luc" fill="${velka ? 'url(#tr-luc-g)' : 'var(--dv-j-sun)'}" stroke="none">${lu.map(([a, b, c, d], i) => `<path d="M${a} -40L${velka ? c : c * .55} ${H}H${velka ? d : d * .55}L${b} -40z" opacity="${i % 2 ? .45 : .7}"/>`).join('')}</g>`;
      // vnútro veka: oblúkové veko odklopené dozadu stojí za truhlicou; kovový lem dookola, dosky a pásy zvnútra, dolu ho osvetľuje poklad
      s += `<g class="tr-veko-in"><path d="M-44 -40V-61C-44 -72 -35 -79 -22 -79H22C35 -79 44 -72 44 -61V-40z" fill="var(--tr-kov)"/>
        <path d="M-39.5 -40V-60C-39.5 -68.5 -32 -74.5 -21 -74.5H21C32 -74.5 39.5 -68.5 39.5 -60V-40z" fill="var(--tr-dr-d)" stroke-width="1.6"/>
        <path d="M-39 -51.5h78M-38 -63h76" stroke="var(--ink)" stroke-width="1.2" opacity=".35" fill="none"/>
        <path d="M-29 -40.5V-72.4M-21 -40.5V-74M21 -40.5V-74M29 -40.5V-72.4" stroke="var(--ink)" stroke-width="1.3" opacity=".45" fill="none"/>
        <path d="M-29 -41v-31.4l8-1.6V-41zM21 -41v-33l8 1.6V-41z" fill="var(--tr-kov-d)" stroke="none" opacity=".75"/>
        <path d="M-39 -41v-10.5h78V-41z" fill="var(--dv-j-sun)" opacity=".55" stroke="none"/><path d="M-39 -51.5v-8h78v8z" fill="var(--dv-j-sun)" opacity=".22" stroke="none"/>
        <path d="M-41.5 -60c0-9 7-16 18-16.5" stroke="var(--tr-kov-l)" stroke-width="1.6" fill="none" opacity=".9"/>
        <path d="M-5 -78h10v7.5a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" fill="var(--tr-kov)" stroke-width="1.6"/>
        ${[-36, 36].map(x => `<circle cx="${x}" cy="-44" r="1.4" fill="var(--tr-kov-l)" stroke-width="1"/>`).join('')}</g>`;
      // otvor truhlice: zadná stena, zlatá žiara, poklad
      s += `<g class="tr-dno"><path d="M-42 -36L-38 -43H38L42 -36z" fill="var(--tr-dr-d)" stroke-width="2"/><path d="M-36.5 -37.2L-34 -41.2H34L36.5 -37.2z" fill="var(--dv-j-sun)" stroke="none"/>
        <g class="tr-poklad" stroke-width="1.1">${[[-17, -38.6], [-10, -40.2], [-3, -38.8], [9, -40], [16, -38.6], [23, -39.2]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.6" fill="var(--sun)"/>`).join('')}
        <path d="M3 -44l3 3-3 3.4-3-3.4z" fill="var(--sky)"/><path d="M-24 -41.6l2.6 2.4-2.6 2.6-2.6-2.6z" fill="var(--coral)"/></g></g>`;
    }
    if (velka) s += `<path class="tr-skulina" d="M-41 -41.5h82v6h-82z" fill="var(--dv-j-sun)" stroke="none" opacity="0"/>`;
    // telo: tri dosky s letokruhmi a hrčou, tieň dole, kovanie v rohoch, dva pásy s nitmi, nožičky
    s += `<path d="M-41 -4h10v5h-10zM31 -4h10v5h-10z" fill="var(--tr-kov-d)" stroke-width="1.8"/>
      <path d="M-42 -36H42V-6a4 4 0 0 1-4 4H-38a4 4 0 0 1-4-4z" fill="var(--tr-dr)"/>
      <path d="M-42 -13H42V-6a4 4 0 0 1-4 4H-38a4 4 0 0 1-4-4z" fill="var(--tr-dr-d)" opacity=".42" stroke="none"/>
      <path d="M-42 -25.5H42M-42 -14H42" stroke="var(--tr-dr-d)" stroke-width="1.6" fill="none"/>
      <path d="M-40 -34H40M-40 -23.5H40M-40 -12H40" stroke="var(--tr-dr-l)" stroke-width="1.5" fill="none" opacity=".75"/>
      <g fill="none" stroke="var(--tr-dr-d)" stroke-width="1.1" opacity=".7"><path d="M-17 -30.5q4-1.6 8 0t8 0M4 -29q3-1.4 6 0t5 0"/><path d="M-16 -19q5-1.6 9 0t8 0M2 -18.5q3 1.4 7 0"/><path d="M-17 -7.5q4 1.4 8 0M6 -8q4-1.6 8 0t6 0"/>
        <ellipse cx="36" cy="-19.5" rx="2.6" ry="1.6"/><path d="M33 -22q3-1.2 6 0M33 -17q3 1.2 6 0"/></g>
      <path d="M-30 -36h10v34h-10zM20 -36h10v34h-10z" fill="var(--tr-kov)"/>
      <path d="M-27.5 -33v28M22.5 -33v28" stroke="var(--tr-kov-l)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M-21.6 -34v30M28.4 -34v30" stroke="var(--tr-kov-d)" stroke-width="1.3" fill="none" opacity=".8"/>
      ${[-30.5, -19, -7.5].map(y => nit(-25, y) + nit(25, y)).join('')}
      <path d="M-42 -36h9v3.6h-5.4v5.4H-42zM42 -36h-9v3.6h5.4v5.4H42z" fill="var(--tr-kov)" stroke-width="1.8"/>
      <path d="M-42 -9.5v3.5a4 4 0 0 0 4 4h5.5v-3.6h-5.9v-3.9zM42 -9.5v3.5a4 4 0 0 1-4 4h-5.5v-3.6h5.9v-3.9z" fill="var(--tr-kov)" stroke-width="1.8"/>
      ${nit(-39.4, -33.4, 1.2)}${nit(39.4, -33.4, 1.2)}${nit(-39.4, -4.6, 1.2)}${nit(39.4, -4.6, 1.2)}`;
    // zámok: štít s kľúčovou dierkou (zlatá a strieborná majú drahokam)
    s += `<path d="M-10 -36H10V-24C10 -19 5.5 -15.6 0 -13.6C-5.5 -15.6 -10 -19 -10 -24z" fill="var(--tr-zamok)"/>
      <path d="M-7 -33H7V-24.5C7 -21 4 -18.6 0 -17.2" fill="none" stroke="var(--tr-zamok-d)" stroke-width="1.2" opacity=".8"/>
      <path d="M-7 -33v8" stroke="#fff" stroke-width="1.8" opacity=".65" fill="none"/>
      <circle cx="0" cy="-27.5" r="2.7" fill="var(--ink)" stroke="none"/><path d="M-1.3 -26.5l-1.2 6.2h5l-1.2-6.2z" fill="var(--ink)" stroke="none"/>
      ${zl || sb ? `<path d="M0 -19.4l2.4 2.4L0 -14.8l-2.4-2.4z" fill="${zl ? 'var(--coral)' : 'var(--sky)'}" stroke-width="1"/>` : ''}`;
    if (vekoZ) {
      // veko: oblúk z dvoch dosiek, kovový lem, pásy cez oblúk, odlesk, sponka zámku
      s += `<g class="tr-veko"><path d="M-44 -36V-48C-44 -60 -34 -66 -22 -66H22C34 -66 44 -60 44 -48V-36z" fill="var(--tr-dr)"/>
        <path d="M-44 -44.5H44V-40H-44z" fill="var(--tr-dr-d)" opacity=".4" stroke="none"/>
        <path d="M-43.6 -53H43.6" stroke="var(--tr-dr-d)" stroke-width="1.5" fill="none"/>
        <path d="M-37 -51q0-8 9-11.5M-36 -56.5" stroke="var(--tr-dr-l)" stroke-width="3" fill="none" opacity=".85"/>
        <path d="M-16 -61q5-1.6 10 0t9 0M6 -48.5q4-1.4 8 0t7 0M-18 -47.5q4 1.4 8 0" fill="none" stroke="var(--tr-dr-d)" stroke-width="1.1" opacity=".7"/>
        <path d="M-30 -40V-64.2Q-25 -65.8 -20 -66V-40zM20 -40V-66Q25 -65.8 30 -64.2V-40z" fill="var(--tr-kov)"/>
        <path d="M-27.5 -43v-18.5M22.5 -43v-19.5" stroke="var(--tr-kov-l)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        ${nit(-25, -45.5) + nit(25, -45.5) + nit(-25, -59) + nit(25, -59)}
        <path d="M-44 -40.5H44V-36H-44z" fill="var(--tr-kov)" stroke-width="2"/><path d="M-41 -38.6h82" stroke="var(--tr-kov-l)" stroke-width="1.3" opacity=".8" fill="none"/>
        ${vt ? `<path d="M-4.5 -66h9v26h-9z" fill="var(--coral)"/><path d="M-2 -63v20" stroke="#fff" stroke-width="1.5" opacity=".55" fill="none"/>` : ''}
        ${zl ? hv(0, -53.5, 6.5, 'var(--tr-kov-l)') + `<path d="M-28.6 -52.6l3.6-3.6 3.6 3.6-3.6 3.6zM21.4 -52.6l3.6-3.6 3.6 3.6-3.6 3.6z" fill="var(--coral)" stroke-width="1.2"/><path d="M-26 -54.6l1-1" stroke="#fff" stroke-width="1.2" fill="none"/>` : ''}
        ${sb ? hv(0, -53.5, 5.6, '#fff', 1.3) : ''}
        <path d="M-5.5 -44h11v10.5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3z" fill="var(--tr-kov)" stroke-width="1.8"/><path d="M-2.5 -41.5v6" stroke="var(--tr-kov-l)" stroke-width="1.5" fill="none"/>
        ${vt ? `<path d="M-2 -66c-6-8-17-7-15 1 4 3 11 2 15-1zM2 -66c6-8 17-7 15 1-4 3-11 2-15-1z" fill="var(--coral)"/><path d="M-3 -66l-6 8M3 -66l6 8" stroke="var(--coral)" stroke-width="3.4" fill="none"/><circle cx="0" cy="-66" r="3.4" fill="var(--coral)"/><path d="M-12 -69c2-2 5-2 7 0" stroke="#fff" stroke-width="1.3" opacity=".6" fill="none"/>` : ''}</g>`;
    }
    if (zl || sb) s += `<path class="tr-lesk" d="M-34 -58l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z" fill="#fff" stroke="none" opacity=".9"/>`;
    return s + '</g>';
  },
  truhlaSvg(t, otv = false) {
    return `<svg class="tr-svg${otv ? ' otv' : ''}" viewBox="-52 -80 104 88" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${this.truhla(t, otv)}</g></svg>`;
  },
  // ciele letu na konci: batoh (vec) a mešec (hviezdy)
  batohSvg() {
    return `<svg viewBox="-30 -36 60 66" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="26" rx="20" ry="3" fill="var(--ink)" opacity=".15" stroke="none"/>
      <path d="M-7 -22v-4a7 7 0 0 1 14 0v4" fill="none" stroke-width="3.6"/><path d="M-7 -22v-4a7 7 0 0 1 14 0v4" fill="none" stroke="var(--coral)" stroke-width="1.4"/>
      <path d="M-22 -2c-4 0-5 4-5 9v8c0 3 2 4 5 4M22 -2c4 0 5 4 5 9v8c0 3-2 4-5 4" fill="var(--coral)" style="fill:color-mix(in srgb, var(--coral) 75%, var(--ink))"/>
      <rect x="-20" y="-22" width="40" height="46" rx="11" fill="var(--coral)"/>
      <path d="M-20 13h40v1a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10z" fill="var(--ink)" opacity=".14" stroke="none"/>
      <path d="M-20 -8c0-10 8-14 20-14s20 4 20 14v4c-10 4-30 4-40 0z" style="fill:color-mix(in srgb, var(--coral) 82%, var(--ink))"/>
      <path d="M-15 -12c1-4 5-6 9-6.5" stroke="#fff" stroke-width="2" opacity=".55" fill="none"/>
      <rect x="-4.5" y="-6" width="9" height="8" rx="2" fill="var(--sun)"/><path d="M0 -4v3" stroke-width="1.6"/>
      <rect x="-13" y="6" width="26" height="14" rx="5" style="fill:color-mix(in srgb, var(--coral) 85%, #fff)"/><path d="M-10 9.5h20" stroke-dasharray="2.4 2.4" stroke-width="1.3" opacity=".7"/></g></svg>`;
  },
  mesecSvg() {
    return `<svg viewBox="-30 -36 60 66" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="26" rx="20" ry="3" fill="var(--ink)" opacity=".15" stroke="none"/>
      <path d="M-8 -14C-27 -8 -29 22 -6 25H6C29 22 27 -8 8 -14z" fill="#D9A15F"/>
      <path d="M-20 14C-16 22 -8 24 0 24.5S16 22 20 14C17 20 10 22.5 0 22.6S-17 20 -20 14z" fill="#A8693A" opacity=".5" stroke="none"/>
      <path d="M-15 -2C-19 5 -19 12 -15 17" stroke="#fff" stroke-width="2.2" opacity=".5" fill="none"/>
      <path d="M-8 -14C-13 -19 -15 -26 -10 -27.5C-6 -24 -3 -28.5 0 -29C3 -28.5 6 -24 10 -27.5C15 -26 13 -19 8 -14z" fill="#E8B676"/>
      <path d="M-11 -14.5C-4 -11.5 4 -11.5 11 -14.5" fill="none" stroke="var(--coral)" stroke-width="3.6"/><path d="M-11 -14.5C-4 -11.5 4 -11.5 11 -14.5" fill="none" stroke-width="1" opacity=".5"/>
      <path d="M9 -13.5c4 3 4 8 1 11" fill="none" stroke="var(--coral)" stroke-width="2.6"/>
      <path d="M0 -2l2.6 5.2 5.8.8-4.2 4 1 5.8L0 11.1l-5.2 2.7 1-5.8-4.2-4 5.8-.8z" fill="var(--sun)" stroke-width="1.6"/></g></svg>`;
  },
  iskraSvg: f => `<svg viewBox="-10 -10 20 20"><path d="M0-9C1-2.5 2.5-1 9 0C2.5 1 1 2.5 0 9C-1 2.5-2.5 1-9 0C-2.5-1-1-2.5 0-9z" fill="${f}" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/></svg>`,

  // ---------- otvorenie a výber 1 z 3 (bez náhody) ----------
  otvor(t) {
    if (document.querySelector('.tr-okno')) return;
    const ponuka = Dedinka.truhlaNabidka(t); if (!ponuka.length || !Dedinka.cakajuTruhly().includes(t)) return;
    Oslavy.pridaj(() => {
      const el = document.createElement('div'), zl = t === 'zlato', sb = t === 'striebro', tukov = TRUHLA_TUKY[t] || 2, hv = DED_TRUHLY[t].hviezdy;
      el.className = 'tr-okno tr-t-' + t + (tiche ? '' : ' prichod'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', this.truhlaMeno(t));
      const luce = Array.from({ length: 14 }, (_, k) => { const a = (k * 360 / 14) * Math.PI / 180, b = (k * 360 / 14 + 11) * Math.PI / 180; return `<path d="M100 100L${(100 + 140 * Math.cos(a)).toFixed(1)} ${(100 + 140 * Math.sin(a)).toFixed(1)}L${(100 + 140 * Math.cos(b)).toFixed(1)} ${(100 + 140 * Math.sin(b)).toFixed(1)}z"/>`; }).join('');
      const trbl = [[8, 14, 0], [88, 10, 1.1], [16, 46, 2.1], [92, 40, .6], [6, 78, 1.6], [90, 74, 2.6], [30, 6, 3], [70, 22, .3]].map(([x, y, d], i) => `<i class="tr-trbl" style="left:${x}%;top:${y}%;--d:${d}s;--s:${i % 3 ? .7 : 1}">${this.iskraSvg(i % 2 ? '#fff' : 'var(--dv-j-sun)')}</i>`).join('');
      el.innerHTML = `<div class="tr-pozadie" aria-hidden="true"><div class="tr-luce"><svg viewBox="0 0 200 200"><g>${luce}</g></svg></div>${trbl}</div>
        <button class="btn kruh dve tr-pozdejsie" data-tr="zavri" aria-label="Neskôr">${ikn('zavriet')}</button>
        <div class="tr-obsah"><h2 class="tr-n">${esc(this.truhlaMeno(t))}</h2><p class="tr-tx" id="tr-tx" aria-live="polite">Ťukni na truhličku.</p>
          <div class="tr-scena"><div class="tr-scena-in"><div class="tr-ziara" aria-hidden="true"></div><div class="tr-zem" aria-hidden="true"></div>
            <button class="tr-truhla" data-tr="otvor" aria-label="Otvoriť truhličku"><span class="tr-pad"><span class="tr-skok">
              <svg class="tr-svg tr-velka" viewBox="-80 -140 160 148" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${this.truhla(t, false, true)}</g></svg></span></span>
              <span class="tr-prach" aria-hidden="true">${[-1, -1, 1, 1].map((s, i) => `<i style="--dx:${s * (i % 2 ? 58 : 34)}px;--x:${s * 34}px;--s:${i % 2 ? .8 : 1.1}"></i>`).join('')}</span></button>
            <span class="tr-tuky" aria-hidden="true">${'<i></i>'.repeat(tukov)}</span></div></div>
          <div class="tr-karty" role="radiogroup" aria-label="Vyber si jednu vec">${ponuka.map((id, k) => `<button class="tr-karta" role="radio" aria-checked="false" data-tr-vec="${id}" style="--k:${k}">
            <span class="tr-karta-ik">${this.vecSvg(id)}</span><span class="tr-karta-n">${esc(DED_VEC[id].n)}</span></button>`).join('')}</div>
          <p class="tr-vysl" id="tr-vysl" aria-live="polite"></p>
          <div class="tr-akcie"><button class="btn wide" data-tr="vyber" disabled>Toto chcem${ikn('sipka', 'za')}</button></div>
          ${hv ? `<p class="tr-hv">${ikn('hviezda')}+${hviezdText(hv)} navyše</p>` : ''}
          <button class="tr-preskoc" data-tr="preskoc">Preskočiť${ikn('sipka', 'za')}</button></div>
        <div class="tr-ciele" aria-hidden="true"><span class="tr-cil tr-cil-batoh">${this.batohSvg()}<b>Batoh</b></span>${hv ? `<span class="tr-cil tr-cil-mesec">${this.mesecSvg()}<b>Mešec</b></span>` : ''}</div>`;
      document.body.appendChild(el); Zvuk.play('whoosh');
      const $ = s => el.querySelector(s), tx = $('#tr-tx');
      let stav = 'caka', tuk = 0, tukT = 0, otvOd = 0, vyber = null, zavrete = false;
      const casy = []; const po = (fn, ms) => casy.push(setTimeout(fn, ms));
      const trieda = (c, on = true) => el.classList.toggle(c, on);
      const znova = (c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }; // znovu spustí animáciu
      const zavri = () => { if (zavrete) return; zavrete = true; casy.forEach(clearTimeout); document.removeEventListener('keydown', kl); document.querySelectorAll('.tr-let').forEach(x => x.remove()); el.classList.add('pryc'); setTimeout(() => { el.remove(); Oslavy.dalsia(); if (st.view === 'cesta' || st.view === 'dedinka') render(); }, 300); };
      const kl = e => { if (e.key === 'Escape') zavri(); };
      document.addEventListener('keydown', kl);
      // dopad po prílete: prach, buchnutie
      if (!tiche) po(() => { trieda('dopad'); Zvuk.play('dopad1'); vibruj(15); }, 630);
      po(() => trieda('prichod', false), 900);

      // karty vyletia z truhlice: posun od stredu truhlice k miestu karty (CSS premenné pre animáciu)
      const odkial = () => { const tr = $('.tr-scena').getBoundingClientRect(), cx = tr.left + tr.width / 2, cy = tr.top + tr.height * .78; // miesto truhlice po zmenšení (bez transformácie)
        el.querySelectorAll('.tr-karta').forEach(k => { const r = k.getBoundingClientRect(); k.style.setProperty('--ox', (cx - r.left - r.width / 2).toFixed(0) + 'px'); k.style.setProperty('--oy', (cy - r.top - r.height / 2).toFixed(0) + 'px'); }); };
      const ukaz = (rychlo) => {
        if (stav === 'vyber' || stav === 'hotovo' || stav === 'odlet') return; stav = 'vyber';
        if (rychlo) trieda('rychlo'); trieda('otvorena'); trieda('vyber'); tx.textContent = 'Vyber si jednu vec.';
        if (!rychlo && !tiche) { odkial(); [0, 1, 2].forEach(k => po(() => { Zvuk.play('pop'); if (sb || zl) Zvuk.play('karta'); }, 320 + k * 340)); }
      };
      // iskry z truhličky: drevená pár, strieborná viac, zlatá najviac a so zlatým zábleskom
      const iskry = () => {
        const n = zl ? 24 : sb ? 16 : 10, tr = $('.tr-truhla'); if (!tr) return;
        for (let k = 0; k < n; k++) { const i = document.createElement('i'), a = (-90 + (k / n - .5) * 210 + (k % 3) * 7) * Math.PI / 180, r = 70 + (k * 37 % 80);
          i.className = 'tr-iskra'; i.innerHTML = this.iskraSvg(k % 3 === 0 ? '#fff' : zl && k % 3 === 1 ? 'var(--coral)' : 'var(--sun)');
          i.style.cssText = `--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r - 20).toFixed(0)}px;--d:${(k % 5) * 45}ms;--s:${.6 + (k % 4) * .18}`; tr.appendChild(i); }
        const [x, y] = stred($('.tr-truhla .tr-svg')); const yy = y - 10;
        FX.burst(x, yy, zl ? 46 : sb ? 32 : 22, ['star', 'dot'], zl ? 11 : 9);
        if (sb) po(() => FX.burst(x, yy, 14, ['star', 'dot'], 6), 260);
        if (zl) { trieda('zlata-osl'); po(() => Zvuk.play('oslava-stredna'), 220); po(() => FX.burst(x, yy - 40, 18, ['star'], 7), 420); }
        else po(() => Zvuk.play('cink'), 180);
      };
      const otvorTruhlu = () => {
        stav = 'otv'; otvOd = Date.now(); trieda('prichod', false); trieda('tuk', false); tx.textContent = 'Juchú!';
        if (tiche) { trieda('otvorena'); Zvuk.play('star'); ukaz(true); return; }
        trieda('otvorena'); Zvuk.play('star'); vibruj(30); po(iskry, 230); po(ukaz, 1050);
      };
      const tukni = () => {
        if (stav !== 'caka') { if (stav === 'otv' && Date.now() - otvOd > 700) ukaz(true); return; } // dvojité ťuknutie nepreskočí otváranie
        if (tiche) return otvorTruhlu();
        tuk++; trieda('prichod', false); trieda('dopad', false);
        el.querySelectorAll('.tr-tuky i').forEach((x, i) => x.classList.toggle('on', i < tuk));
        if (tuk >= tukov) { el.dataset.tuk = 'posl'; znova('tuk'); Zvuk.play('boing'); vibruj(20); po(otvorTruhlu, 330); stav = 'tuk'; return; }
        el.dataset.tuk = tuk; znova('tuk'); clearTimeout(tukT); tukT = setTimeout(() => trieda('tuk', false), 620); casy.push(tukT); Zvuk.play('tap'); if (tuk > 1) po(() => Zvuk.play('tick'), 110); vibruj(10 + tuk * 6);
        tx.textContent = tukov - tuk === 1 ? 'Ešte raz!' : 'Ešte dvakrát!';
      };
      const preskoc = () => { casy.forEach(clearTimeout); casy.length = 0; trieda('prichod', false); trieda('tuk', false); if (stav === 'caka' || stav === 'tuk') Zvuk.play('star'); stav = 'otv'; ukaz(true); };
      // koniec: vec letí do batohu, hviezdy do mešca, potom sa okno zavrie
      const let1 = (zdroj, html, ciel, ms, oneskor, trieda2) => {
        const a = zdroj.getBoundingClientRect(), b = ciel.getBoundingClientRect(), d = document.createElement('div');
        d.className = 'tr-let ' + (trieda2 || ''); d.innerHTML = html; d.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
        document.body.appendChild(d);
        const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height * .45 - (a.top + a.height / 2), mier = Math.min(1, 44 / a.width);
        const an = d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .45}px, ${dy * .45 - 90}px) scale(${(1 + mier) / 2 + .15}) rotate(-8deg)`, opacity: 1, offset: .45 },
          { transform: `translate(${dx}px, ${dy}px) scale(${mier * .7})`, opacity: .2 }], { duration: ms, delay: oneskor, easing: 'cubic-bezier(.45,0,.4,1)', fill: 'both' });
        return new Promise(r => { an.onfinish = () => { d.remove(); ciel.classList.remove('bum'); void ciel.offsetWidth; ciel.classList.add('bum'); r(); }; });
      };
      const super_ = () => {
        if (stav !== 'hotovo') return; stav = 'odlet';
        if (tiche) return zavri();
        trieda('odlet'); Zvuk.play('whoosh');
        const k = el.querySelector('.tr-karta.vybrana .tr-karta-ik'), batoh = $('.tr-cil-batoh'), mesec = $('.tr-cil-mesec'), sl = [];
        if (k && batoh) { sl.push(let1(k, k.innerHTML, batoh, 760, 0).then(() => { Zvuk.play('dopad1'); vibruj(15); })); k.style.opacity = '.25'; }
        const chip = $('.tr-hv');
        if (hv && chip && mesec) { const n = Math.min(8, 3 + Math.round(hv / 10)); for (let i = 0; i < n; i++) sl.push(let1(chip.querySelector('.ikn') || chip, ikn('hviezda'), mesec, 620, 180 + i * 85, 'hv').then(() => Zvuk.play('coin'))); }
        Promise.all(sl).then(() => { trieda('doletelo'); po(zavri, 650); });
        po(zavri, 3500); // poistka
      };
      el.addEventListener('click', e => {
        e.stopPropagation(); const k = e.target.closest('[data-tr-vec]'), b = e.target.closest('[data-tr]');
        if (stav === 'odlet') { zavri(); return; } // ťuk počas letu = hneď koniec
        if (k && stav === 'vyber') {
          vyber = k.dataset.trVec; Zvuk.play('pop');
          el.querySelectorAll('[data-tr-vec]').forEach(x => { const on = x === k; x.classList.toggle('vybrana', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
          $('[data-tr="vyber"]').disabled = false; return;
        }
        if (!b) { if (stav === 'otv' && Date.now() - otvOd > 700) ukaz(true); return; } const a = b.dataset.tr;
        if (a === 'otvor') tukni();
        else if (a === 'preskoc') preskoc();
        else if (a === 'zavri') zavri();
        else if (a === 'super') super_();
        else if (a === 'vyber' && stav === 'vyber' && vyber) {
          const r = Dedinka.truhlaOtvor(t, vyber); if (!r.ok) { toast('Nepodarilo sa. Skús znova.'); return; }
          stav = 'hotovo'; Zvuk.play('dopad1'); vibruj(20); trieda('hotovo'); tx.textContent = 'Dobrý výber!';
          if (!tiche) { const [x, y] = stred(el.querySelector('.tr-karta.vybrana')); FX.burst(x, y, 16, ['star', 'dot'], 6); po(() => Zvuk.play('cink'), 120); }
          $('#tr-vysl').textContent = `Do batohu: ${DED_VEC[vyber].n}${hv ? '. Hviezdy sú v mešci' : ''}.`; po(super_, 2600); // 5.16: odlet sám, Super! stačí ťuknúť skôr
          const v = $('[data-tr="vyber"]'); v.disabled = false; v.innerHTML = 'Super!' + ikn('check'); v.setAttribute('data-tr', 'super'); v.focus({ preventScroll: true });
          if (Dedinka.cakajuTruhly().length) { const x = $('.tr-hv'); if (x) x.insertAdjacentHTML('afterend', '<p class="tr-dalsia">Ďalšia truhlička ťa ešte čaká.</p>'); else $('#tr-vysl').insertAdjacentHTML('afterend', '<p class="tr-dalsia">Ďalšia truhlička ťa ešte čaká.</p>'); }
        }
      });
      const b = $('[data-tr="otvor"]'); if (b && b.focus) b.focus({ preventScroll: true });
    });
  },
});

/* Svetom X (5.25): stránka „Svetom X“ v paneli rodiča (fáza rodicX, za PIN-om). Zadanie kódu, platnosť a mapa toho, čo je vo vnútri.
   Zastávky mapy hlásia časti cez prehlad: { por, n, p, kresba } alebo vlastnú kresbu svg: () => '<svg …>'. Žiadna cena, žiadny nákup. Štýly: 79j-x-rodic.css. */
const XRodic = {
  text: '', chyba: '', pracuje: false, nove: false,
  riadok() {
    const s = SvetomX, t = s.ma() ? s.platnost() : s.stav ? s.platnost() + ' Získané veci deťom ostali.' : 'Nové svety pre celú rodinu';
    return `<button class="rd-riadok xr-vstup" data-rp-x="">${s.znak()}<span class="rd-t"><b>Svetom X</b><small>${esc(t)}</small></span>${ikn('sipka', 'rd-sip')}</button>`;
  },
  html() {
    const s = SvetomX, ma = s.ma(), C = window.Cloud, zast = Object.values(s.casti).map(c => c.prehlad).filter(Boolean).sort((a, b) => a.por - b.por), pr = s.casti.prechod;
    const form = `<form class="xr-form" id="x-form" novalidate><label class="vs-lbl" for="x-kod">${ma ? 'Predĺžiť ďalším kódom' : 'Máte kód?'}</label>
        <input id="x-kod" class="input xr-kod${this.chyba ? ' zle' : ''}" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="40" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" value="${esc(this.text)}" aria-describedby="x-kod-info"${this.chyba ? ' aria-invalid="true"' : ''}>
        <p class="${this.chyba ? 'chyba' : 'rd-pozn xr-pozn'}" id="x-kod-info"${this.chyba ? ' role="alert"' : ''}>${esc(this.chyba || 'Kód platí raz a pre všetky deti vášho účtu.')}</p>
        <button type="submit" class="btn wide"${this.pracuje ? ' disabled' : ''}>${this.pracuje ? '<i class="koliesko"></i>Overujem kód' : ma ? 'Predĺžiť' : 'Zapnúť Svetom X'}</button></form>`;
    const bezKonca = ma && s.stav && !s.stav.dni;
    if (this.novy()) return this.P.strankaX(bezKonca ? '' : form, this.nove);
    return `<div class="brana rd xr">${rodicHlava('data-rp-panel', 'Svetom X', true)}
      <header class="xr-hl">${XKresby.obloha()}<div class="xr-hl-t">${s.logo()}<h1 class="xr-n">${ma ? 'Vaša rodina má Svetom X' : 'Nové svety pre celú rodinu'}</h1></div></header>
      <div class="rd-telo xr-telo">
        ${this.nove ? `<div class="xr-hotovo" role="status">${ikn('check')}<p><b>Hotovo, Svetom X je zapnutý.</b> Platí pre ${C && C.deti.length === 1 ? 'vaše dieťa' : 'všetky vaše deti'} na každom zariadení.</p></div>` : ''}
        ${s.stav ? `<p class="xr-stav">${s.znak()}<span><b>${esc(s.platnost())}</b>${ma ? '' : ' Čo deti získali, im ostalo. Nové veci čakajú na ďalší kód.'}</span></p>` : ''}
        ${bezKonca ? '' : form}
        ${ma && pr && pr.hraj ? `<button class="btn dve wide" data-rp-x="premena">Pozrieť premenu na Svetom X</button>` : ''}
      </div>
      ${s.html('rodicX')}
      <section class="xr-mapa" aria-labelledby="xr-mapa-n"><h2 class="xr-n2" id="xr-mapa-n">Čo je vo vnútri</h2>
        <ol class="xr-ostrovy">${zast.map((z, i) => `<li class="xr-o${i % 2 ? ' vp' : ''}">${i < zast.length - 1 ? `<svg class="xr-plavba" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${i % 2 ? 'M78 0C80 45 24 50 22 100' : 'M22 0C20 45 76 50 78 100'}" vector-effect="non-scaling-stroke"/></svg>` : ''}<span class="xr-o-k" aria-hidden="true">${z.svg ? z.svg() : XKresby.ostrov(z.kresba)}</span><span class="xr-o-t"><b>${esc(z.n)}</b><span>${esc(z.p)}</span></span></li>`).join('')}</ol>
        <p class="xr-slub">Hviezdy, rekordy a úrovne sú rovnaké pre všetky deti. Čo je v Svetome dnes, ostáva pre všetkých.</p></section></div>`;
  },
  klik(akcia) { if (akcia === 'premena') { const p = SvetomX.casti.prechod; if (p && p.hraj) p.hraj(); } },
  async posli() {
    const C = window.Cloud; if (this.pracuje || !C || !C.xPouziKod) return;
    const p = document.getElementById('x-kod'); if (p) this.text = SvetomX.kodPekne(p.value);
    this.chyba = ''; this.nove = false; this.pracuje = true; renderTicho();
    try { await C.xPouziKod(this.text); this.text = ''; this.nove = true; const q = document.getElementById('x-kod'); if (q) q.value = ''; Zvuk.play('ok'); }
    catch (e) { this.chyba = C.xChybaText(e); Zvuk.play('bad'); }
    this.pracuje = false; if (st.faza !== 'rodicX') return; Rodic.jeOdomknute(); renderTicho();
    const q = document.getElementById(this.chyba ? 'x-kod' : 'x-form'); if (this.nove && typeof scrollTo === 'function') scrollTo({ top: 0, behavior: 'smooth' }); else if (q && q.focus) q.focus();
  },
};
if (document.addEventListener) {
  document.addEventListener('submit', e => { if (e.target && e.target.id === 'x-form') { e.preventDefault(); XRodic.posli(); } });
  // pri písaní sa kód sám delí po štyroch; kurzor ostáva na svojom mieste
  document.addEventListener('input', e => {
    const p = e.target; if (!p || p.id !== 'x-kod') return; const pred = SvetomX.kodCisty(p.value.slice(0, p.selectionStart)).length, v = SvetomX.kodPekne(p.value);
    if (v !== p.value) { p.value = v; const k = Math.min(v.length, pred + Math.floor(Math.max(0, pred - 1) / 4)); p.setSelectionRange(k, k); } XRodic.text = v; if (XRodic.chyba) { XRodic.chyba = ''; p.classList.remove('zle'); }
  });
}
/* ---------- kresby stránky: nočná obloha s Dedinkou a ostrovy (rám 160 × 130, more je pod nimi) ---------- */
const XKresby = {
  I: '#120F33',
  obloha() {
    const I = this.I, dom = (x, y, s, st, str, ok = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-15 0V-19H15V0Z" fill="${st}"/><path d="M-20 -17L0 -35L20 -17Z" fill="${str}"/><path d="M9 -28V-36H14V-23" fill="${str}"/><rect x="-9" y="-13" width="7" height="7" rx="1.5" fill="${ok ? '#FFD766' : '#3C3380'}"/><path d="M3 0V-10a3.500 3.500 0 0 1 7 0V0Z" fill="#6B4A3A"/></g>`;
    const strom = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-12" stroke-width="4"/><path d="M0 -8C-13 -8 -14 -21 -7 -25C-6 -34 7 -34 8 -25C15 -21 13 -8 0 -8Z" fill="${f}"/></g>`;
    return `<svg class="xr-obloha" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g stroke="none">${(() => { let n = 77, v = ''; const r = () => (n = (n * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 80; i++) { const x = r() * 400, y = r() * 165; if (x > 55 && x < 345 && y > 14 && y < 104) continue; v += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.7 + r() * 1.2).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .55).toFixed(2)}"/>`; } return v; })()}
      ${mStar4(34, 62, 6, '#FFE9A0')}${mStar4(372, 44, 5, '#FFE9A0')}${mStar4(262, 134, 5, '#fff')}</g>
      <g stroke="${I}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="342" cy="134" r="24" fill="#FFF0BE"/><g fill="#EDCB78" stroke="none"><circle cx="334" cy="127" r="4.500"/><circle cx="350" cy="141" r="6"/><circle cx="348" cy="122" r="2.800"/></g>
        <path d="M-10 214C50 176 92 190 140 200C200 176 262 168 410 206V260H-10Z" fill="#33297F"/>
        ${strom(18, 206, .9, '#2C6B5E')}${strom(364, 200, 1, '#2C6B5E')}${dom(64, 206, .95, '#C9B6F5', '#7A5AF8')}${dom(322, 200, .9, '#F7C9BC', '#D5432B')}${dom(284, 199, .68, '#BFE6E0', '#0B877B', 0)}
        <path d="M-10 238C70 196 150 214 206 222C270 204 330 206 410 232V260H-10Z" fill="#241C63"/>
        ${strom(112, 224, 1.150, '#1F5850')}${strom(262, 220, .95, '#1F5850')}
        <path d="M196 236C190 226 206 222 214 226M150 246C166 236 182 236 196 236" fill="none" stroke="#FFD766" stroke-width="2.4" stroke-dasharray=".1 7"/>
      </g>
      <g class="xr-stopa" fill="none" stroke="#FFD766" stroke-width="2.6" stroke-linecap="round" stroke-dasharray=".1 9"><path d="M34 176C78 128 92 150 116 142"/></g></svg><span class="xr-mudra" aria-hidden="true">${mudra('ahoj', { krid: [62, 14] })}</span>`;
  },
  ostrov(co) {
    const I = this.I, vec = this[co] ? this[co]() : '';
    return `<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="80" cy="112" rx="74" ry="15" fill="#2C6BB0" opacity=".55"/><ellipse cx="80" cy="110" rx="64" ry="12" fill="#6FB4EA" opacity=".45"/><path d="M-6 120q5-5 10 0t10 0M138 126q5-5 10 0t10 0M58 129q4-4 8 0t8 0" fill="none" stroke="#9CCBF2" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>
      <g stroke="${I}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20 108C22 95 44 90 80 90S138 95 140 108C130 117 104 119 80 119S30 117 20 108Z" fill="#F0D08A"/><path d="M27 102C32 90 52 85 82 85S130 91 134 102C120 108 102 107 90 105C74 110 40 109 27 102Z" fill="#4FAE68"/>
      <path d="M40 97l3-4 3 4M112 98l3-4 3 4M62 101l2.500-3.500 2.500 3.500" fill="none" stroke="#2C7A46" stroke-width="2"/>${vec}</g></svg>`;
  },
  majak: () => `<path d="M80 26L6 10V44Z" fill="#FFE9A0" opacity=".5" stroke="none"/><path d="M80 26L154 12V42Z" fill="#FFE9A0" opacity=".5" stroke="none"/><path d="M66 94L71 38H89L94 94Z" fill="#FFFDF8"/><path d="M70 50H90L91.500 64H68.700ZM67.600 77H92.500L94 94H66Z" fill="#FF6A4D"/><path d="M66 38H94V33H66Z" fill="#C9B6F5"/><path d="M71 33V20H89V33Z" fill="#FFD766"/><path d="M80 20V33" stroke-width="2"/><path d="M67 20C70 11 76 8 80 6C84 8 90 11 93 20Z" fill="#7A5AF8"/><path d="M80 6V1" /><path d="M75 94V85a5 5 0 0 1 10 0V94Z" fill="#6B4A3A"/><path d="M78 57h4v5h-4z" fill="#2A2356" stroke-width="1.5"/><path d="M104 96C104 88 112 86 116 90C122 88 126 94 123 98Z" fill="#9A93B8"/><path d="M36 97V84M36 84C30 82 30 74 36 71C42 74 42 82 36 84Z" fill="#8FD08F"/>`,
  temy: () => `<g transform="translate(8 10) scale(.9)"><path d="M80 72C68 65 54 65 45 67Q42 67 41 70L31 94Q30 98 34 98C50 95 66 97 76 102Q80 104 84 102C94 97 110 95 126 98Q130 98 129 94L119 70Q118 67 115 67C106 65 92 65 80 72Z" fill="#7A5AF8"/><path d="M80 71C69 65 56 65 47 67L37 93C52 90 68 92 80 98C92 92 108 90 123 93L113 67C104 65 91 65 80 71Z" fill="#FFFDF8" stroke-width="2.2"/><path d="M80 90V98" stroke-width="2"/><path d="M43 88C51 86.500 59 87 66 89.500M117 88C109 86.500 101 87 94 89.500" fill="none" stroke="#C9B48A" stroke-width="2"/><path d="M53 80V41a27 27 0 0 1 54 0V80Z" fill="#FFF6E2"/><path d="M57.500 80V41a22.500 22.500 0 0 1 45 0V80Z" fill="#3B2E8C" stroke-width="1.8"/><path d="M58.500 62C70 55 90 55 101.500 62V78H58.500Z" fill="#6A53D6" stroke="none"/><g fill="#FFE9A0" stroke="none"><circle cx="66" cy="37" r="1.5"/><circle cx="77" cy="25" r="1.3"/><circle cx="97" cy="54" r="1.4"/><circle cx="63" cy="50" r="1.1"/></g><circle cx="89" cy="37" r="7.5" fill="#FF8F7A" stroke-width="2"/><path d="M82 41.500C76 45 78 47 87 43S102 33 96 33.500" fill="none" stroke="#FFD98C" stroke-width="2.6"/><ellipse cx="80" cy="80" rx="34" ry="7" fill="#5BC56B" stroke-width="2.4"/><path d="M52 78C60 75 68 74.500 76 74.500" fill="none" stroke="#B6F0B0" stroke-width="1.8"/><path d="M67 72C62 74 62 79 62.500 81L67.500 78ZM77 72C82 74 82 79 81.500 81L76.500 78Z" fill="#FF6A4D" stroke-width="1.8"/><path d="M72 49C78 55 79.500 67 77 79H67C64.500 67 66 55 72 49Z" fill="#FFFDF8" stroke-width="2.2"/><path d="M72 49C75 52 76.800 55.500 77.500 59H66.500C67.200 55.500 69 52 72 49Z" fill="#FFC533" stroke-width="1.8"/><circle cx="72" cy="66" r="3" fill="#8FD3FF" stroke-width="1.8"/><path d="M98 81V70M98 71C92 71 89 67 90 63C95 63 98 66 98 71ZM98 71C104 71 107 67 106 63C101 63 98 66 98 71Z" fill="#8FE08F" stroke-width="1.8"/></g><path d="M36 103C32 99 32 95 34 92C37 95 38 99 38 103ZM40 104C40 99 43 96 46 95C46 99 44 102 42 104ZM124 103C128 99 128 95 126 92C123 95 122 99 122 103Z" fill="#6FCB6A" stroke-width="1.8"/>${mStar5(80, 9, 6.5, '#FFC533', 2.2)}${mStar5(114, 30, 5, '#FFD0C4', 1.8)}${mStar5(45, 34, 5, '#BFE6E0', 1.8)}`,
  sova: () => `<path d="M30 92C48 86 112 86 132 90" fill="none" stroke="#6B4A3A" stroke-width="7"/><path d="M30 92C48 86 112 86 132 90" fill="none" stroke="#B98154" stroke-width="3.400"/>${mudra('radost').replace('<svg ', '<svg x="45" y="16" width="70" height="80" ')}<path d="M62 27C70 32 90 32 98 27L95 25C94 14 93 6 91 3C84 6 76 6 69 3C67 6 66 14 65 25Z" fill="#2A2356"/><path d="M65.500 20C74 24 86 24 94.500 20L95 25C86 29 74 29 65 25Z" fill="#FFC533" stroke-width="2"/><g transform="translate(26 62)"><path d="M0 12C-8 6 -7 -6 2 -12C10 -5 9 7 0 12ZM0 18V-3" fill="#FFC533"/></g><g transform="translate(136 60) rotate(16)"><path d="M0 12C-8 6 -7 -6 2 -12C10 -5 9 7 0 12ZM0 18V-3" fill="#14B8A6"/></g>`,
  meno: () => `<path d="M54 98V48M108 98V48" stroke="${XKresby.I}" stroke-width="8"/><path d="M54 98V48M108 98V48" stroke="#B98154" stroke-width="3.600"/><path d="M28 32C50 27 112 27 134 32L131 68C108 72 52 72 30 68Z" fill="#D9A066"/><path d="M36 40C56 36 108 36 126 40M34 61C56 65 106 65 127 61" fill="none" stroke="#B98154" stroke-width="2"/><g stroke-width="2.200" font-family="Grandstander, sans-serif" font-weight="900" font-size="29" text-anchor="middle" paint-order="stroke"><text x="54" y="61" fill="#FF8A73">E</text><text x="74" y="61" fill="#FFC533">M</text><text x="93" y="61" fill="#7FE08C">M</text><text x="111" y="61" fill="#8FD0FF">A</text></g><path d="M67 27L63 11L73 18L81 6L89 18L99 11L95 27C86 24 76 24 67 27Z" fill="#FFC533"/><circle cx="81" cy="20" r="2.600" fill="#FF6A4D" stroke-width="1.600"/>`,
  dedinka: () => `<path d="M46 95V52H60V95ZM100 95V52H114V95Z" fill="#C9B6F5"/><path d="M58 95V62H102V95Z" fill="#E6DEFF"/><path d="M58 62V54H66V59H74V54H86V59H94V54H102V62Z" fill="#E6DEFF"/><path d="M42 53L53 28L64 53ZM96 53L107 28L118 53Z" fill="#7A5AF8"/><path d="M68 54V36H92V54" fill="#C9B6F5"/><path d="M64 37L80 12L96 37Z" fill="#FF6A4D"/><path d="M80 12V2L91 5.500L80 9" fill="#FFC533"/><path d="M73 95V80a7 7 0 0 1 14 0V95Z" fill="#6B4A3A"/><path d="M50 62h6v8h-6zM104 62h6v8h-6zM77 42h6v7h-6z" fill="#FFD766" stroke-width="2"/><path d="M64 69h5v6h-5zM91 69h5v6h-5z" fill="#FFD766" stroke-width="1.800"/><path d="M30 97V84M30 85C22 83 23 72 30 68C37 72 38 83 30 85ZM129 98V87M129 88C122 86 123 76 129 73C135 76 136 86 129 88Z" fill="#8FD08F"/>`,
  cesta: () => `<circle cx="88" cy="28" r="23" fill="#FFF0BE"/><g fill="#EDCB78" stroke="none"><circle cx="80" cy="21" r="4.500"/><circle cx="96" cy="33" r="5.500"/><circle cx="95" cy="16" r="2.600"/></g><path d="M50 98C62 86 112 90 106 77C100 66 60 74 62 63C64 54 86 58 88 51" fill="none" stroke-width="12"/><path d="M50 98C62 86 112 90 106 77C100 66 60 74 62 63C64 54 86 58 88 51" fill="none" stroke="#FFC533" stroke-width="7"/><path d="M50 98C62 86 112 90 106 77C100 66 60 74 62 63C64 54 86 58 88 51" fill="none" stroke="#FFFDF8" stroke-width="2" stroke-dasharray=".1 7"/><g><circle cx="106" cy="79" r="7.500" fill="#7A5AF8"/><circle cx="62" cy="64" r="7" fill="#14B8A6"/>${mStar5(106, 79, 4.500, '#FFFDF8', 0)}${mStar5(62, 64, 4.200, '#FFFDF8', 0)}</g><path d="M30 94V74H46V94ZM27 75L38 64L49 75Z" fill="#FF8A73"/><path d="M35 80h6v6h-6z" fill="#FFD766" stroke-width="2"/>`,
  hry: () => `<path d="M52 98V34M108 98V34M44 36H116" fill="none" stroke-width="8"/><path d="M52 98V34M108 98V34M44 36H116" fill="none" stroke="#B98154" stroke-width="3.600"/><path d="M64 36C60 40 60 46 58 52C52 66 52 78 50 88C60 94 72 92 78 88C78 74 74 58 72 50C72 44 72 40 70 36Z" fill="#5B45C9"/><path d="M61 58C62 68 60 78 60 88M69 58C70 68 71 78 71 88" fill="none" stroke="#A48BFF" stroke-width="2.200"/>${mStar4(65, 72, 5, '#FFE9A0')}<path d="M96 36V42" /><path d="M82 52C82 42 92 40 98 42C108 40 114 48 112 56C118 60 116 68 110 69L102 74C92 78 84 72 84 64Z" fill="#5BC56B"/><path d="M89 43L87 34L95 41M101 42L104 33L108 44" fill="#FFD766"/><circle cx="94" cy="55" r="3.400" fill="#2A2356" stroke="none"/><circle cx="95" cy="54" r="1.200" fill="#fff" stroke="none"/><path d="M100 68C105 67 109 65 111 62M108 58h.1" fill="none"/><path d="M70 28C74 20 84 18 90 24C86 30 76 32 70 28Z" fill="#FF6A4D" transform="translate(-34 72) rotate(-8 80 25)"/>`,
};

/* Svetom X (5.25): jednotný znak a zamknutý stav. Všetky časti berú vzhľad odtiaľto (štýly 79a-x-znak.css), nekreslia si vlastný.
     SvetomX.znak(trieda)          dve skrížené pierka s hviezdou (písmeno X); veľkosť určí štýl, predvolene 1.4em
     SvetomX.logo(trieda)          nápis Svetom a za ním znak, veľkosť cez --ls ako pri logo()
     SvetomX.stitok(text)          zlatý štítok „Svetom X“
     SvetomX.zamok(nazov, vnutro)  zamknutá vec ako tlačidlo, po ťuknutí sa ukáže pokojné „Patrí do Svetom X“
     SvetomX.patri(nazov)          to isté okno (bez ceny, bez výzvy, dieťa ho zavrie tlačidlom Dobre)
     xMeno(meno, idDietata)        meno s farbou mena (hotové HTML), xAv(avatar, idDietata) postavička s oblečením X; xMenoP a xAvP pre priateľa z jeho profilu
   Znak je kreslený pevnými farbami, obrys berie --xo (deň tmavý, v noci svetlejší), na tmavej ploche ho nastav na #120F33. */
const xPierko = (u, f, t, z) => `<g transform="rotate(${u} 32 32)"><path d="M32 63C25 53 23 43 23 32C23 18 26.500 8 32 0C37.500 8 41 18 41 32C41 43 39 53 32 63Z" fill="${f}" stroke-width="4"/><path d="M32 61C38 52 39.300 43 39.300 32C39.300 19 36.500 10 32 3Z" fill="${t}" stroke="none"/><path d="M27.600 14.500C26.300 18.500 25.700 22 25.500 26" fill="none" stroke="${z}" stroke-width="2.600"/><path class="x-det" d="M32 57V8M23.600 41L29 45.500M40.400 41L35 45.500M40.600 24L36 28" fill="none" stroke-width="2.200"/></g>`;
Object.assign(SvetomX, {
  znak: (trieda = '') => `<svg class="x-znak${trieda ? ' ' + trieda : ''}" viewBox="0 0 64 64" aria-hidden="true"><g stroke="var(--xo, #2A2356)" stroke-linejoin="round" stroke-linecap="round">${xPierko(42, '#A48BFF', '#7A5AF8', '#E6DEFF')}${xPierko(-42, '#FFD766', '#F0A81E', '#FFF6D2')}${mStar5(32, 31.500, 8, '#FFFDF8', 2.4)}</g></svg>`,
  logo(trieda = '') { return `<span class="x-logo${trieda ? ' ' + trieda : ''}" role="img" aria-label="Svetom X">${logo().replace(/ role="img" aria-label="Svetom"/, ' aria-hidden="true"')}${this.znak()}</span>`; },
  stitok(text = 'Svetom X') { return `<span class="x-st">${this.znak()}${esc(text)}</span>`; },
  zamok(nazov, vnutro = '') { return `<button type="button" class="x-zam" data-x-zamok="${esc(nazov)}">${vnutro}<span class="x-zam-t"><b>${esc(nazov)}</b><small>Patrí do Svetom X</small></span>${this.znak()}</button>`; },
  patri(nazov) {
    if (typeof document === 'undefined' || document.querySelector('.x-okno')) return;
    const el = document.createElement('div'), kde = document.activeElement; el.className = 'okruh-okno x-okno';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Patrí do Svetom X');
    el.innerHTML = `<div class="x-okno-k"><div class="x-okno-sc" aria-hidden="true">${xNebo(320, 150, 5)}<span class="x-okno-m">${mudra('zvedava')}</span>${this.znak('x-okno-z')}</div>
      <div class="x-okno-t">${nazov ? `<p class="dop">${esc(nazov)}</p>` : ''}<h2 class="n1">Patrí do Svetom X</h2><button type="button" class="btn wide" data-x-zavri>Dobre</button></div></div>`;
    const zavri = () => { if (el.classList.contains('pryc')) return; document.removeEventListener('keydown', kl, true); el.classList.add('pryc'); setTimeout(() => el.remove(), 250); if (kde && kde.isConnected && kde.focus) kde.focus({ preventScroll: true }); };
    const kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); zavri(); } };
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-x-zavri]')) { e.stopPropagation(); Zvuk.play('tap'); zavri(); } });
    document.addEventListener('keydown', kl, true); document.body.appendChild(el); Zvuk.play('pop'); el.querySelector('[data-x-zavri]').focus({ preventScroll: true });
  },
});
/* nočná obloha s hviezdami (vždy tá istá): šírka, výška, zrno */
function xNebo(w, h, zrno = 1, hustota = 26) {
  let n = zrno * 7919 + 13; const r = () => (n = (n * 16807) % 2147483647) / 2147483647, v = [];
  for (let i = 0; i < hustota; i++) { const x = (r() * w).toFixed(1), y = (r() * h * .92).toFixed(1), k = r(); v.push(k > .82 ? mStar4(+x, +y, 3.5 + r() * 3, '#FFE9A0') : `<circle cx="${x}" cy="${y}" r="${(.8 + k * 1.2).toFixed(1)}" fill="#fff" opacity="${(.45 + k * .5).toFixed(2)}"/>`); }
  return `<svg class="x-nebo" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${v.join('')}</svg>`;
}
/* ---------- meno a postavička ---------- */
// hodnota mena: '' obyčajné, id zo štýlu (.x-m-zlate, .x-m-duhove…) alebo vlastná farba c + šesť číslic (cff8800)
const xMenoAttr = m => !m ? '' : /^c[0-9a-f]{6}$/.test(m) ? ` class="x-meno x-m-vlastne" style="--xm:#${m.slice(1)}"` : /^[a-z0-9]{1,14}$/.test(m) ? ` class="x-meno x-m-${m}"` : '';
const xMenoHtml = (meno, m) => { const a = xMenoAttr(m); return a ? `<span${a}>${esc(meno)}</span>` : esc(meno); };
const xMeno = (meno, id = st.dietaId) => xMenoHtml(meno, id ? XVeci.daj(id).meno : '');
const xSkin = s => { const v = Object.fromEntries(Object.entries(s || {}).filter(([k, x]) => XVeci.SKIN.includes(k) && x && typeof x === 'string')); return Object.keys(v).length ? v : null; };
const xAv = (a, id = st.dietaId) => { const s = id && a ? xSkin(XVeci.daj(id).skin) : null; return s ? { ...a, x: s } : a; };
const xMenoP = p => xMenoHtml(p && p.meno || '', p && p.x && typeof p.x.meno === 'string' ? p.x.meno : '');
const xAvP = p => { const s = p && xSkin(p.x); return s ? { ...p.avatar, x: s } : p && p.avatar; };
function xMenoTrieda(el) { // meno v hlavičke Domova
  if (!el || !el.classList || !el.dataset) return; const m = st.dietaId ? XVeci.daj(st.dietaId).meno : ''; if ((el.dataset.xm || '') === m) return;
  for (const t of Array.from(el.classList)) if (/^x-m/.test(t)) el.classList.remove(t); el.style.setProperty('--xm', ''); el.dataset.xm = m;
  const vl = /^c[0-9a-f]{6}$/.test(m); if (m) el.classList.add('x-meno', vl ? 'x-m-vlastne' : 'x-m-' + m); if (vl) el.style.setProperty('--xm', '#' + m.slice(1));
}
// čo z X vidia priatelia (pole x vo verejnom profile): farba mena a oblečenie, nič iné. Bez X sa pole nezapisuje ani nemaže.
function xProfil(p) {
  const id = st.dietaId; if (!id || !SvetomX.mala()) return {};
  const v = XVeci.daj(id), x = { ...(v.meno ? { meno: v.meno } : {}), ...(xSkin(v.skin) || {}) }, malo = !!(p && p.x && Object.keys(p.x).length);
  if (Object.keys(x).length) return { x }; return malo && S.get('x-veci-z-' + id, null) ? { x: {} } : {}; // kým sa veci z cloudu nenačítali, starý vzhľad ostáva
}

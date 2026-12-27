/* Svetom X, časť Bonusy do hier: prostredia a kostýmy. Patrí jej tento súbor a 79g-x-bonusy.css.
   LEN VZHĽAD: pravidlá, rýchlosť, veľkosti, náhoda, hviezdy ani rekordy sa nemenia (stráži test-x-bonusy.js).
   Zvolený vzhľad je v zariadení (x-bonus-<hra>-<dieťa>), raz zvolený ostáva dieťaťu aj po skončení X (XVeci b-<hra>-<id>).
   Hra si vzhľad vezme pri štarte (h.vzhlad), preto sa počas hry nikdy nezmení. Tlačidlo výberu je v lište na mieste Múdrej, kým hra nezačala. */
const XB = {
  HRY: {
    sova: [['noc', 'Nočný let', 'Ponad mestečko pod mesiacom'], ['more', 'Pod morom', 'Pomedzi koraly a rybky'], ['vesmir', 'Vesmír', 'Pomedzi farebné kryštály']],
    zvieromix: [['drak', 'Drak', 'Dokáže to isté čo žirafa'], ['jednorozec', 'Jednorožec', 'Dokáže to isté čo mačka'], ['dino', 'Dinosaurus', 'Dokáže to isté čo korytnačka'], ['trojica', 'Všetci traja', 'Drak, jednorožec aj dinosaurus']],
    pexeso: [['vesmir', 'Hviezdne karty', 'Planéta na každom chrbte']],
    krtko: [['mesiac', 'Krtkovia na Mesiaci', 'V prilbách z kráterov']],
    hviezdy: [['ziara', 'Polárna žiara', 'Nad zasneženými horami']],
    opakuj: [['kapela', 'Kapela', 'Bubon, gitara, trúbka a klavír']],
    bubliny: [['more', 'Pod morom', 'Bubliny medzi rybkami']],
  },
  kluc: hra => 'x-bonus-' + hra + '-' + (st.dietaId || 'x'), vec: (hra, id) => 'b-' + hra + '-' + id,
  je: (hra, id) => (XB.HRY[hra] || []).some(x => x[0] === id),
  // platný vzhľad hry; neznámy, alebo taký, na ktorý dieťa už nemá právo = pôvodný
  vzhlad(hra) { try { const v = S.get(this.kluc(hra), ''); return v && this.je(hra, v) && XVeci.mozem(this.vec(hra, v)) ? v : ''; } catch (e) { return ''; } },
  nastav(hra, id) {
    if (id && (!this.je(hra, id) || !(XVeci.vezmi(this.vec(hra, id)) || XVeci.mozem(this.vec(hra, id))))) return false;
    S.set(this.kluc(hra), id || ''); return true;
  },
  // hra sa začala alebo zrušila (09-hry.js)
  start(h) { if (!h || !this.HRY[h.id]) return; h.vzhlad = this.vzhlad(h.id); if (h.id === 'zvieromix') zmKostym(h.vzhlad); },
  zrus(h) { if (h && h.id === 'zvieromix') zmKostym(''); },
  zacalo() { try { document.querySelectorAll('.xb-tl').forEach(b => b.remove()); } catch (e) { /* test bez DOM */ } },
  trieda: h => h && h.vzhlad ? ` xb xb-${h.id}-${h.vzhlad}` : '',
  styl: h => { const f = h && h.vzhlad && XB_POZADIE[h.id + ':' + h.vzhlad]; return f ? ` style="--xb:${f.map(x => `url(&quot;${xbUrl(x())}&quot;)`).join(',')}"` : ''; },
  // len kým sa hra nerozbehla
  da: h => !!h && !!XB.HRY[h.id] && !h.beh && !h.hotovo && !(h.id === 'pexeso' && (h.tahy || h.otocene.length)) && !(h.zm && h.faza !== 'vyber') && !(h.id === 'sova' && h.zivoty <= 0),
  tl(h) { return this.da(h) ? `<button type="button" class="xb-tl" data-x="bonusy:vyber" data-hra-id="${h.id}" aria-label="Vzhľad hry, teraz ${esc(this.meno(h.id, h.vzhlad))}">${this.nahlad(h.id, h.vzhlad || '')}${SvetomX.znak()}</button>` : ''; },
  meno(hra, id) { const x = (this.HRY[hra] || []).find(y => y[0] === id); return x ? x[1] : 'Pôvodný'; },
  nahlad: (hra, id) => hra === 'sova' ? `<span class="xb-nh"><canvas width="320" height="200" data-xb-sova="${id}"></canvas></span>` : `<span class="xb-nh">${xbNahlad(hra, id)}</span>`,
  dokresli(el) { try { (el || document).querySelectorAll('canvas[data-xb-sova]').forEach(c => xbSovaNahlad(c, c.dataset.xbSova)); } catch (e) { SvetomX.chyba('bonusy', e); } },
  dlazdica(hra, id, teraz) {
    const x = this.HRY[hra].find(y => y[0] === id) || ['', 'Pôvodný', 'Tak ako vždy'], ok = !id || XVeci.mozem(this.vec(hra, id));
    return `<button type="button" class="xb-dl${ok ? '' : ' zamk'}" ${ok ? `data-x="bonusy:nastav" data-hra-id="${hra}" data-vz="${id}" aria-pressed="${teraz === id}"` : `data-x-zamok="${esc(x[1])}"`} aria-label="${esc(x[1])}. ${esc(x[2])}${ok ? '' : '. Patrí do Svetom X'}">
      ${this.nahlad(hra, id)}<span class="xb-dt"><b>${x[1]}</b><small>${x[2]}</small></span>${ok ? `<span class="xb-ok">${ikn('check')}</span>` : SvetomX.znak('xb-zn')}</button>`;
  },
  mriezka(hra) { const t = this.vzhlad(hra); return `<div class="xb-mr">${['', ...this.HRY[hra].map(x => x[0])].map(id => this.dlazdica(hra, id, t)).join('')}</div>`; },
  okno(hra) {
    if (document.querySelector('.xb-okno')) return;
    const el = document.createElement('div'), kde = document.activeElement; el.className = 'okruh-okno x-okno xb-okno'; // x-okno: Späť v telefóne ho zavrie cez [data-x-zavri] (Spat)
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Vzhľad hry');
    el.innerHTML = `<div class="xb-k"><div class="xb-hl"><h2 class="n1">Vzhľad hry</h2><button type="button" class="btn kruh dve" data-x-zavri aria-label="Zavrieť">${ikn('zavriet')}</button></div>${this.mriezka(hra)}</div>`;
    const zavri = () => { if (el.classList.contains('pryc')) return; document.removeEventListener('keydown', kl, true); el.classList.add('pryc'); setTimeout(() => el.remove(), 250); const k = document.querySelector('.xb-tl') || kde; if (k && k.isConnected && k.focus) k.focus({ preventScroll: true }); };
    const kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); zavri(); } else if (e.key === 'Tab') { const b = [...el.querySelectorAll('button')], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); } };
    el.addEventListener('click', e => { if (e.target.closest('[data-x-zamok]')) { document.removeEventListener('keydown', kl, true); el.remove(); return; } // miesto pre pokojné okno Patrí do Svetom X
      if (e.target === el || e.target.closest('[data-x-zavri]')) { e.stopPropagation(); Zvuk.play('tap'); zavri(); } });
    this.zavri = zavri; document.addEventListener('keydown', kl, true); document.body.appendChild(el); this.dokresli(el); Zvuk.play('pop'); const p = el.querySelector('[aria-pressed="true"]') || el.querySelector('button'); p.focus({ preventScroll: true });
  },
  zavri() {},
};

/* ---------- Lietajúca sova: tri svety. Kreslia sa do tých istých bitmáp ako pôvodný (sovaSprite), v rovnakých rozmeroch a s rovnakým tvarom prekážok ---------- */
const xbNah = z => () => (z = z * 16807 % 2147483647) / 2147483647;
const xbPrechod = (c, H, ...f) => { const g = c.createLinearGradient(0, 0, 0, H); f.forEach((x, i) => g.addColorStop(i / (f.length - 1), x)); return g; };
const xbKruh = (c, x, y, r, f, s) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.lineWidth = s; c.stroke(); } };
const xbTvar = (c, B, f, s) => { c.beginPath(); B.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.lineWidth = s; c.stroke(); } };
const xbHviezdicky = (c, W, H, n, z, f = '#FFFFFF') => { const r = xbNah(z); c.fillStyle = f; for (let i = 0; i < n; i++) { c.globalAlpha = .35 + r() * .5; c.beginPath(); c.arc(r() * W, r() * H, .8 + r() * 1.1, 0, 7); c.fill(); } c.globalAlpha = 1; };
const xbElipsa = (c, x, y, a, b, u, f, s) => { c.beginPath(); c.ellipse(x, y, a, b, u, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.lineWidth = s; c.stroke(); } };
// farby prekážok v poradí CERUZKY: [plocha, svetlo, tieň]
const XB_FARBY = [['#FF7F66', '#FFB3A0', '#D9533C'], ['#5DBBFF', '#A9DCFF', '#2E86C9'], ['#6FD07E', '#B2ECB9', '#3C9A4D'], ['#FFC94A', '#FFE59A', '#DB9A1C'], ['#A48BFF', '#D2C5FF', '#6E50DB'], ['#36CDB9', '#98EDE0', '#168E80']];
const XB_SOVA = {
  noc: {
    obloha(c, W, H) {
      c.fillStyle = xbPrechod(c, H, '#1C1758', '#352C8C', '#6A55BE'); c.fillRect(0, 0, W, H);
      c.save(); c.translate(W * .4, H * .3); c.rotate(-.5); const m = c.createLinearGradient(0, -60, 0, 60); m.addColorStop(0, 'rgb(190 175 255 / 0)'); m.addColorStop(.5, 'rgb(200 185 255 / .24)'); m.addColorStop(1, 'rgb(190 175 255 / 0)'); c.fillStyle = m; c.fillRect(-W * 1.5, -60, W * 3, 120); c.restore();
      xbHviezdicky(c, W, H * .75, 90, 41);
      const x = W - 58, y = 60; for (const [r, o] of [[62, .07], [48, .1], [38, .14]]) xbKruh(c, x, y, r, `rgb(255 240 190 / ${o})`);
      c.strokeStyle = INK; xbKruh(c, x, y, 28, '#FFEDB3', 3); c.save(); c.beginPath(); c.arc(x, y, 26.5, 0, 7); c.clip(); xbKruh(c, x + 11, y + 10, 26, '#FFF6D6'); xbKruh(c, x - 9, y - 8, 7, '#F1D68C'); xbKruh(c, x + 9, y + 3, 5, '#F1D68C'); xbKruh(c, x - 3, y + 14, 4, '#F1D68C'); xbKruh(c, x + 6, y - 14, 3, '#F1D68C'); c.restore();
    },
    oblak(c) {
      const K = [[21, 34, 18], [41, 26, 22], [63, 34, 17]]; c.strokeStyle = INK; c.lineWidth = 6; K.forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.stroke(); }); K.forEach(([a, b, r]) => xbKruh(c, a, b, r, '#7D70CF'));
      c.fillStyle = '#978BE2'; c.beginPath(); c.arc(41, 23, 16, 0, 7); c.arc(22, 30, 11, 0, 7); c.fill();
    },
    // mestečko s rozsvietenými oknami; opakuje sa po P bodoch
    kopce(c, ks, h, P) {
      const z = h - 26, D = [[4, 40, 34, 0], [46, 30, 46, 1], [78, 44, 28, 0], [124, 26, 56, 2], [152, 46, 32, 0], [200, 32, 40, 1], [234, 48, 26, 0], [284, 28, 50, 2], [314, 42, 36, 0], [358, 36, 30, 1]];
      const kus = P / 402; for (let p = 0; p < ks; p += P) for (let i = 0; i < 6; i++) { const x = p + i * P / 6 + 20; c.fillStyle = '#3D3390'; c.beginPath(); c.ellipse(x, z + 2, 52, 30 + i % 3 * 8, 0, Math.PI, 0); c.fill(); }
      c.strokeStyle = INK; for (let p = 0; p < ks; p += P) for (const [x0, w0, v, t] of D) { const x = p + x0 * kus, w = w0 * kus, y = z - v + 8;
        c.fillStyle = ['#574AA8', '#4B3F9C', '#6456B4'][t]; c.fillRect(x, y, w, h - y); c.lineWidth = 2.4; c.strokeRect(x, y, w, h);
        if (t === 2) xbTvar(c, [[x - 3, y], [x + w / 2, y - 20], [x + w + 3, y]], '#8E5AB8', 2.4); else xbTvar(c, [[x - 4, y], [x + 6, y - 12], [x + w - 6, y - 12], [x + w + 4, y]], t ? '#8E4E86' : '#744B9E', 2.4);
        for (let a = 0; a < Math.floor(w / 15); a++) for (let b = 0; b < Math.floor(v / 17); b++) { c.fillStyle = (a * 3 + b * 5 + x0) % 4 ? '#FFD66B' : '#3A3185'; c.fillRect(x + 6 + a * 14, y + 7 + b * 15, 6, 8); } }
    },
    // dole kamenná veža so špicatou strechou, hore zástava so strapcom
    prekazka(c, x, sp, s, kraj, f) {
      const w = SIRKA_CERUZKY, k = sp + s * HROT, [a, b, t] = XB_FARBY[f], y0 = Math.min(kraj, k), dl = Math.abs(k - kraj); c.lineJoin = 'round'; c.strokeStyle = INK;
      if (s > 0) {
        c.fillStyle = '#CFC6F2'; c.fillRect(x, y0, w, dl); c.fillStyle = '#E9E3FF'; c.fillRect(x + 4, y0, 9, dl); c.fillStyle = '#A99DDC'; c.fillRect(x + w - 13, y0, 13, dl);
        c.strokeStyle = '#9A8DD0'; c.lineWidth = 2; for (let y = k + 24, i = 0; y < kraj; y += 17, i++) { c.beginPath(); c.moveTo(x + (i % 2 ? 6 : 30), y); c.lineTo(x + (i % 2 ? 20 : 45), y); c.stroke(); }
        c.strokeStyle = INK; for (let y = k + 30; y < kraj; y += 74) { c.beginPath(); c.moveTo(x + w / 2 - 8, y + 24); c.lineTo(x + w / 2 - 8, y + 8); c.arc(x + w / 2, y + 8, 8, Math.PI, 0); c.lineTo(x + w / 2 + 8, y + 24); c.closePath(); c.fillStyle = '#FFD66B'; c.fill(); c.lineWidth = 2.6; c.stroke(); c.lineWidth = 1.8; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + 24); c.stroke(); }
        c.lineWidth = 3; c.strokeRect(x, y0, w, dl);
      } else {
        c.fillStyle = a; c.fillRect(x, y0, w, dl); c.fillStyle = b; c.fillRect(x + 5, y0, 6, dl); c.fillStyle = t; c.fillRect(x + w - 11, y0, 6, dl);
        for (let y = k - 34; y > kraj; y -= 62) { c.fillStyle = '#FFF6D6'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 11, q = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(x + w / 2 + Math.cos(q) * r, y + Math.sin(q) * r); } c.closePath(); c.fill(); }
        c.lineWidth = 3; c.strokeRect(x, y0, w, dl);
      }
      const T = [[x, k], [x + w, k], [x + w / 2, sp]]; xbTvar(c, T, a); xbTvar(c, [[x + w * .62, k], [x + w, k], [x + w / 2, sp]], t); xbTvar(c, [[x + 6, k], [x + 15, k], [x + w / 2, sp]], b); xbTvar(c, T, null, 3);
      c.lineWidth = 2; c.beginPath(); for (const q of [.35, .65]) { const y = k - s * HROT * q; c.moveTo(x + w / 2 * q + 2, y); c.lineTo(x + w - w / 2 * q - 2, y); } if (s > 0) c.stroke();
    },
    zem(c, w, h) { c.fillStyle = '#3F7F6E'; c.fillRect(0, 2, w, h); c.fillStyle = '#4F9A80'; c.fillRect(0, 2, w, 6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 2); c.lineTo(w, 2); c.stroke(); c.fillStyle = '#2C6257'; c.beginPath(); for (let x = 0; x < w; x += 30) { c.moveTo(x, 11); c.lineTo(x + 6, 21); c.lineTo(x + 12, 11); } c.fill(); c.fillStyle = '#FFE59A'; for (let x = 0; x < w; x += 30) { c.beginPath(); c.arc(x + 21, 15, 1.8, 0, 7); c.fill(); } },
  },
  more: {
    obloha(c, W, H) {
      c.fillStyle = xbPrechod(c, H, '#A5EAF2', '#5CC4E6', '#2F93CF'); c.fillRect(0, 0, W, H);
      c.fillStyle = xbPrechod(c, H * .8, 'rgb(255 255 255 / .26)', 'rgb(255 255 255 / 0)'); for (let i = 0; i < 5; i++) { const x = W * (.08 + i * .22); xbTvar(c, [[x, 0], [x + 26, 0], [x - 40 + i * 6, H * .8], [x - 96 + i * 6, H * .8]], c.fillStyle); }
      c.strokeStyle = 'rgb(255 255 255 / .55)'; c.lineWidth = 3; for (let r = 0; r < 2; r++) { c.beginPath(); for (let x = -10; x < W + 20; x += 6) c.lineTo(x, 9 + r * 11 + Math.sin(x / 17 + r * 2) * 3); c.stroke(); }
      const r = xbNah(77); c.lineWidth = 1.8; for (let i = 0; i < 24; i++) { const x = r() * W, y = 40 + r() * (H - 90), q = 2 + r() * 4.5; c.strokeStyle = 'rgb(255 255 255 / .6)'; c.beginPath(); c.arc(x, y, q, 0, 7); c.stroke(); }
    },
    // kŕdlik troch rybiek
    oblak(c) {
      c.strokeStyle = INK; c.lineJoin = 'round'; for (const [x, y, s, f, b] of [[27, 17, 1, '#FF9A5A', '#FFD3AE'], [60, 26, .86, '#FFC94A', '#FFEBAE'], [28, 41, .8, '#FF8FB0', '#FFD0DE']]) {
        c.save(); c.translate(x, y); c.scale(s, s); xbTvar(c, [[-11, 0], [-21, -8], [-18, 0], [-21, 8]], f, 2.8); c.beginPath(); c.moveTo(-3, -8); c.quadraticCurveTo(1, -15, 6, -7); c.closePath(); c.fillStyle = f; c.fill(); c.stroke(); xbElipsa(c, 0, 0, 14, 9, 0, f, 2.8); xbElipsa(c, 1, 4, 9, 3.4, 0, b); xbKruh(c, 7.5, -2, 2.8, '#fff'); xbKruh(c, 8.3, -2, 1.6, INK); c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.arc(1, 0, 6, -.9, .9); c.stroke(); c.restore(); }
    },
    kopce(c, ks, h, P) {
      const z = h - 26; c.fillStyle = '#2B84BC'; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= ks + 8; x += 8) c.lineTo(x, z - 34 - 16 * Math.sin(x / 64)); c.lineTo(ks, h); c.closePath(); c.fill(); c.lineCap = 'round';
      const riasa = (x, v, f) => { c.strokeStyle = f; c.lineWidth = 7; c.beginPath(); c.moveTo(x, z + 6); for (let y = 0; y <= v; y += 6) c.lineTo(x + Math.sin(y / 9) * 5, z + 6 - y); c.stroke(); };
      const koral = (x, v, f) => { c.strokeStyle = f; c.lineWidth = 7; c.beginPath(); for (const [a, b, d, e] of [[0, 0, 0, -v], [0, -v * .35, -13, -v * .75], [0, -v * .5, 12, -v * .85], [-13, -v * .75, -13, -v]]) { c.moveTo(x + a, z + 6 + b); c.lineTo(x + d, z + 6 + e); } c.stroke(); };
      for (let p = 0; p < ks + P; p += P) { riasa(p + 16, 44, '#2E9D7F'); riasa(p + 32, 32, '#3FB48F'); koral(p + 78, 40, '#E0708F'); koral(p + 128, 30, '#E59A5C'); riasa(p + 176, 50, '#2E9D7F'); riasa(p + 194, 36, '#3FB48F'); c.fillStyle = '#4E7FA8'; c.beginPath(); c.ellipse(p + 238, z + 8, 30, 24, 0, Math.PI, 0); c.fill(); c.fillStyle = '#6C9BC0'; c.beginPath(); c.ellipse(p + 230, z + 2, 14, 9, 0, Math.PI, 0); c.fill(); koral(p + 296, 42, '#A77BD6'); riasa(p + 336, 34, '#3FB48F'); koral(p + 370, 28, '#E0708F'); }
    },
    // koralový stĺp: hrboľatá kresba vo vnútri, obrys ostáva rovný
    prekazka(c, x, sp, s, kraj, f) {
      const w = SIRKA_CERUZKY, k = sp + s * HROT, [a, b, t] = XB_FARBY[f], y0 = Math.min(kraj, k), dl = Math.abs(k - kraj), T = [[x, k], [x + w, k], [x + w / 2, sp]]; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = INK;
      c.fillStyle = a; c.fillRect(x, y0, w, dl); xbTvar(c, T, a); c.save(); c.beginPath(); c.rect(x, y0, w, dl); c.moveTo(x, k); c.lineTo(x + w, k); c.lineTo(x + w / 2, sp); c.closePath(); c.clip();
      c.fillStyle = t; c.fillRect(x + w - 12, y0 - HROT, 12, dl + 2 * HROT); c.fillStyle = b; c.fillRect(x + 5, y0, 6, dl);
      for (let i = 0; i * 30 < dl + 20; i++) { const y = k + s * (i * 30 + 8), q = i % 2 ? 1 : -1; xbElipsa(c, x + w / 2 + q * 8, y, 9, 7, 0, t); xbElipsa(c, x + w / 2 + q * 8, y - 1.5, 6, 4.4, 0, b); xbKruh(c, x + w / 2 - q * 14, y + 11, 3, t); xbKruh(c, x + w / 2 - q * 6, y + 15, 2, b); }
      xbKruh(c, x + w / 2 - 4, k - s * 12, 4, t); xbKruh(c, x + w / 2 - 4, k - s * 12 - 1, 2.4, b); c.restore();
      if (s > 0) { c.fillStyle = '#FFF1C9'; for (let y = k + 62; y < kraj - 10; y += 120) { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 10, q = -1.4 + i * Math.PI / 5; c.lineTo(x + 18 + Math.cos(q) * r, y + Math.sin(q) * r); } c.closePath(); c.fill(); c.lineWidth = 2; c.stroke(); } }
      c.lineWidth = 3; c.strokeRect(x, y0, w, dl); xbTvar(c, T, null, 3);
    },
    zem(c, w, h) { c.fillStyle = '#F4D893'; c.fillRect(0, 2, w, h); c.fillStyle = '#FFEBB8'; c.fillRect(0, 2, w, 6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 2); c.lineTo(w, 2); c.stroke(); for (let x = 0; x < w; x += 30) { c.strokeStyle = '#D9B060'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 2, 16); c.quadraticCurveTo(x + 7, 11, x + 12, 16); c.stroke(); xbKruh(c, x + 20, 19, 2, '#D9B060'); xbKruh(c, x + 25, 13, 1.4, '#FFFDF8'); } },
  },
  vesmir: {
    obloha(c, W, H) {
      c.fillStyle = xbPrechod(c, H, '#17114A', '#2C2478', '#4A2F8F'); c.fillRect(0, 0, W, H);
      const hm = (x, y, r, f) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f + '70'); g.addColorStop(1, f + '00'); c.fillStyle = g; c.fillRect(0, 0, W, H); }; hm(W * .22, H * .3, W * .5, '#D05BC0'); hm(W * .8, H * .62, W * .55, '#2FA9C9'); xbHviezdicky(c, W, H, 120, 93);
      c.strokeStyle = INK; const x = W - 62, y = 62; c.save(); c.translate(x, y); c.rotate(-.35); c.lineWidth = 11; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 0, 44, 13, 0, Math.PI, 0); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#FFE59A'; c.beginPath(); c.ellipse(0, 0, 44, 13, 0, Math.PI, 0); c.stroke(); c.strokeStyle = INK; xbKruh(c, 0, 0, 25, '#FF9A6B', 3); c.save(); c.beginPath(); c.arc(0, 0, 23.500, 0, 7); c.clip(); c.fillStyle = '#FFC09A'; c.fillRect(-30, -15, 60, 6); c.fillStyle = '#E0714A'; c.fillRect(-30, 9, 60, 8); c.fillStyle = 'rgb(42 35 86 / .16)'; c.beginPath(); c.arc(8, 6, 25, 0, 7); c.rect(30, -30, -60, 60); c.fill('evenodd'); c.restore();
      c.lineWidth = 11; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 0, 44, 13, 0, 0, Math.PI); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#FFE59A'; c.beginPath(); c.ellipse(0, 0, 44, 13, 0, -.06, Math.PI + .06); c.stroke(); c.restore();
      c.strokeStyle = INK; xbKruh(c, W * .34, H * .2, 11, '#6FD3E0', 2.6); xbElipsa(c, W * .34 - 2, H * .2 - 2, 5, 3, -.5, '#B5F0F4');
    },
    // malý asteroid s krátermi
    oblak(c) {
      c.strokeStyle = INK; c.lineJoin = 'round'; c.beginPath(); [[12, 30], [18, 14], [34, 8], [54, 11], [70, 22], [72, 36], [60, 47], [38, 50], [20, 45]].forEach(([x, y], i, B) => { const [u, v] = B[(i + 1) % B.length]; if (!i) c.moveTo((x + u) / 2, (y + v) / 2); else c.quadraticCurveTo(x, y, (x + u) / 2, (y + v) / 2); }); c.quadraticCurveTo(12, 30, 15, 22); c.closePath(); c.fillStyle = '#8F87B8'; c.fill(); c.lineWidth = 3; c.stroke();
      xbElipsa(c, 34, 20, 13, 6, -.2, '#ABA4D0'); xbElipsa(c, 30, 33, 7, 5, 0, '#6E669A'); xbElipsa(c, 53, 28, 5, 4, 0, '#6E669A'); xbElipsa(c, 48, 41, 4, 2.6, 0, '#6E669A');
    },
    kopce(c, ks, h, P) {
      const z = h - 26; c.fillStyle = '#5A4AA6'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-4, h + 4); for (let x = 0; x <= ks + 8; x += 8) c.lineTo(x, z - 34 - 20 * Math.sin(x / 64)); c.lineTo(ks + 8, h + 4); c.closePath(); c.fill(); c.stroke();
      for (let p = 0; p < ks; p += P) for (const [x, y, r] of [[60, 14, 15], [104, 26, 9], [176, 6, 8], [236, 2, 13], [296, 10, 18], [352, 24, 9]]) { xbElipsa(c, p + x, z - y + 10, r, r * .42, 0, '#46388C'); xbElipsa(c, p + x, z - y + 12, r * .82, r * .28, 0, '#6D5CBC'); }
    },
    // kryštál: brúsené plochy, hrot rovnaký ako pri ceruzke
    prekazka(c, x, sp, s, kraj, f) {
      const w = SIRKA_CERUZKY, k = sp + s * HROT, [a, b, t] = XB_FARBY[f], y0 = Math.min(kraj, k), dl = Math.abs(k - kraj), m = x + w * .36, n = x + w * .74; c.lineJoin = 'round'; c.strokeStyle = INK;
      c.fillStyle = b; c.fillRect(x, y0, m - x, dl); c.fillStyle = a; c.fillRect(m, y0, n - m, dl); c.fillStyle = t; c.fillRect(n, y0, x + w - n, dl);
      xbTvar(c, [[x, k], [m, k + s * 9], [x + w / 2, sp]], '#FFFFFF'); c.globalAlpha = .55; xbTvar(c, [[x, k], [m, k + s * 9], [x + w / 2, sp]], b); c.globalAlpha = 1; xbTvar(c, [[m, k + s * 9], [n, k + s * 9], [x + w / 2, sp]], b); xbTvar(c, [[n, k + s * 9], [x + w, k], [x + w / 2, sp]], a);
      c.lineWidth = 1.8; c.globalAlpha = .55; c.beginPath(); c.moveTo(x, k); c.lineTo(m, k + s * 9); c.lineTo(n, k + s * 9); c.lineTo(x + w, k); c.moveTo(m, k + s * 9); c.lineTo(m, kraj); c.moveTo(n, k + s * 9); c.lineTo(n, kraj); c.moveTo(m, k + s * 9); c.lineTo(x + w / 2, sp); c.lineTo(n, k + s * 9); c.stroke(); c.globalAlpha = 1;
      c.strokeStyle = '#FFFFFF'; c.lineCap = 'round'; c.lineWidth = 3; for (let y = 34; y < dl; y += 96) { c.beginPath(); c.moveTo(x + 9, k + s * y); c.lineTo(x + 9, k + s * (y + 26)); c.moveTo(m + 9, k + s * (y + 34)); c.lineTo(m + 15, k + s * (y + 24)); c.stroke(); }
      c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, y0, w, dl); xbTvar(c, [[x, k], [x + w / 2, sp], [x + w, k]]); c.beginPath(); c.moveTo(x, k); c.lineTo(x + w / 2, sp); c.lineTo(x + w, k); c.stroke();
    },
    zem(c, w, h) { c.fillStyle = '#9C93CF'; c.fillRect(0, 2, w, h); c.fillStyle = '#BDB6E6'; c.fillRect(0, 2, w, 6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 2); c.lineTo(w, 2); c.stroke(); for (let x = 0; x < w; x += 30) { xbElipsa(c, x + 10, 16, 7, 3.4, 0, '#7A70B4'); xbKruh(c, x + 24, 13, 1.8, '#7A70B4'); xbKruh(c, x + 22, 22, 1.4, '#7A70B4'); } },
  },
};
// obrázok sveta do výberu: tie isté kresby v malom
function xbSovaNahlad(cv, id) {
  const g = cv.getContext && cv.getContext('2d'); if (!g) return; const W = 320, H = 200, V = XB_SOVA[id], noc = !V && hNoc(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = INK;
  const kus = (x, y, w, h, f) => { const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = w; c.height = h; q.lineJoin = q.lineCap = 'round'; f(q); g.drawImage(c, x, y); };
  const P = Math.PI * 128, zem = H - 26, kh = zem - 58;
  if (V) { kus(0, 0, W, H, c => V.obloha(c, W, H)); kus(18, 34, 84, 56, c => V.oblak(c)); kus(0, kh, W, H - kh, c => V.kopce(c, W, H - kh, P)); }
  else { g.fillStyle = noc ? '#18143F' : '#D5EDFF'; g.fillRect(0, 0, W, H); xbKruh(g, W - 40, 40, 22, '#FFC533', 3); kus(18, 34, 84, 56, c => { c.strokeStyle = INK; c.lineWidth = 6; const K = [[21, 34, 18], [41, 26, 22], [63, 34, 17]]; K.forEach(k => { c.beginPath(); c.arc(...k, 0, 7); c.stroke(); }); K.forEach(k => xbKruh(c, ...k, noc ? '#352E7A' : '#FFFDF8')); }); g.fillStyle = noc ? '#22525A' : '#A8E3A6'; g.beginPath(); g.moveTo(-4, H); for (let x = -4; x < W + 8; x += 8) g.lineTo(x, zem - 30 - 18 * Math.sin(x / 64)); g.lineTo(W + 8, H); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke(); }
  const pre = V ? V.prekazka : sovaCeruzka; pre(g, 196, 62, -1, -4, 4); pre(g, 196, 142, 1, H + 4, 0);
  if (V) kus(0, zem - 2, W, 30, c => V.zem(c, W, 28)); else { g.fillStyle = '#5BC56B'; g.fillRect(0, zem, W, 30); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, zem); g.lineTo(W, zem); g.stroke(); }
  const im = SOVA_IMG.hore; if (im && im.complete && im.naturalWidth) g.drawImage(im, 96, 66, 72, 80); else if (im && !cv.caka) { cv.caka = 1; im.addEventListener('load', () => xbSovaNahlad(cv, id), { once: true }); }
}

/* ---------- prostredia ostatných hier: pozadie poľa ako jeden obrázok (nič sa nehýbe, ťuká sa cez neho) ---------- */
const xbUrl = s => 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
const xbSvg = (w, h, v, p = 'xMidYMid slice') => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="${p}">${v}</svg>`;
const xbBody = (w, h, n, z, f = '#fff', o = .8) => { const r = xbNah(z); return `<g fill="${f}">${Array.from({ length: n }, () => `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(.8 + r() * 1.3).toFixed(1)}" opacity="${(.3 + r() * o * .7).toFixed(2)}"/>`).join('')}</g>`; };
const xbZiara = () => xbSvg(400, 560, `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#120E3C"/><stop offset=".6" stop-color="#1F2A6B"/><stop offset="1" stop-color="#2B5B86"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#55E0A8" stop-opacity="0"/><stop offset=".75" stop-color="#55E0A8" stop-opacity=".42"/><stop offset="1" stop-color="#55E0A8" stop-opacity="0"/></linearGradient><linearGradient id="c" x2="0" y2="1"><stop stop-color="#B77BFF" stop-opacity="0"/><stop offset=".7" stop-color="#B77BFF" stop-opacity=".36"/><stop offset="1" stop-color="#B77BFF" stop-opacity="0"/></linearGradient></defs><path fill="url(#a)" d="M0 0h400v560H0z"/>${xbBody(400, 420, 70, 21)}
  <path fill="url(#b)" d="M-10 90C50 30 110 130 180 80S310 20 410 100V330C320 250 260 330 180 300S50 260-10 330Z"/><path fill="url(#c)" d="M-10 30C70 0 130 70 210 30S330-10 410 30V220C330 180 270 230 200 200S60 170-10 210Z"/>
  <path d="M-10 470L60 372l34 40 52-76 62 86 40-44 66 74 40-54 66 80v90H-10Z" fill="#33407E"/><path d="M60 372l34 40-14 4-14-10-12 14-20-6ZM146 336l44 61-18-6-14 16-16-14-14 18-22-1ZM248 378l34 38-20-4-12 12-20-24ZM354 398l34 41-22-6-14 10-18-18Z" fill="#DCE8FF"/><path d="M-10 512c60-46 130-34 200-14s150-26 220-2v74H-10Z" fill="#E6EEFF"/><path d="M-10 530c80-30 150-6 220 0s130-16 200 0v40H-10Z" fill="#C3D3F2"/>
  ${[[30, 512, 1], [58, 520, .75], [338, 508, 1.05], [368, 516, .8], [300, 520, .6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0h6v10h-6z" fill="#4A3A5C"/><path d="M0-62l16 26h-8l14 20h-9l13 20h-52l13-20h-9l14-20h-8Z" fill="#23586B"/><path d="M0-62l16 26h-8q-8-6-16 0h-8ZM-14-16l8-12q6 6 12 0l8 12q-14-8-28 0Z" fill="#F4F8FF"/></g>`).join('')}`, 'xMidYMax slice');
// Zem na mesačnej oblohe je v hre vlastná vrstva, na širokom ihrisku sa tak nesploští
const XB_ZEM = '<circle cx="338" cy="46" r="26" fill="#58B7F0"/><path d="M316 34q8-13 20-13q6 8-2 12t-4 12-14-11ZM340 48q12-6 22 2-2 14-13 19-9-9-9-21Z" fill="#6FD07E"/><path d="M322 34a21 21 0 0 1 9-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
const xbMesiac = zem => xbSvg(400, 520, `<path d="M0 0h400v520H0z" fill="#1B1550"/>${xbBody(400, 150, 46, 33)}${zem ? XB_ZEM : ''}<path d="M0 86Q60 58 130 76T270 70T400 84V520H0Z" fill="#ABA3D8"/><path d="M0 98Q60 70 130 88T270 82T400 96V520H0Z" fill="#C9C3EC"/>
  <g fill="#B2AADC">${[[56, 150, 26], [346, 196, 30], [200, 236, 22], [70, 330, 32], [330, 360, 24], [196, 432, 30], [40, 480, 22], [364, 486, 28]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r * .4).toFixed(0)}"/>`).join('')}</g><g fill="#DDD8F6">${[[120, 130, 10], [270, 150, 13], [140, 280, 12], [276, 290, 9], [130, 400, 10], [280, 440, 12]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r * .4).toFixed(0)}"/>`).join('')}</g>`, 'none');
const xbRyba = (x, y, s, f, b, z = 1) => `<g transform="translate(${x} ${y}) scale(${s * z} ${s})" stroke="#1E5C8F" stroke-width="2.6" stroke-linejoin="round"><path d="M-13 0l-13-10 4 10-4 10z" fill="${f}"/><path d="M-4-9q5-9 12-1z" fill="${f}"/><ellipse rx="17" ry="11" fill="${f}"/><path d="M-12 5Q2 14 14 4Q2 7-12 5z" fill="${b}" stroke="none"/><circle cx="9" cy="-3" r="3.4" fill="#fff" stroke="none"/><circle cx="10" cy="-3" r="1.900" fill="#2A2356" stroke="none"/></g>`;
const xbMore = () => xbSvg(400, 520, `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#A9ECF5"/><stop offset="1" stop-color="#3C9FD6"/></linearGradient></defs><path d="M0 0h400v520H0z" fill="url(#a)"/><linearGradient id="b" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><g fill="url(#b)"><path d="M40 0h40L0 380v-160ZM150 0h36L70 440H10ZM270 0h30L190 440h-54ZM370 0h30v30L300 440h-50Z"/></g>
  <g opacity=".62">${xbRyba(70, 120, .9, '#FF9A5A', '#FFD3AE')}${xbRyba(334, 190, 1, '#FFC94A', '#FFEBAE', -1)}${xbRyba(130, 330, .8, '#FF8FB0', '#FFD0DE')}${xbRyba(296, 372, .7, '#A48BFF', '#D8CCFF', -1)}</g><g fill="none" stroke-width="13" stroke-linecap="round"><path d="M34 510q-16-40 0-74t0-70M64 512q12-30 0-58t2-44" stroke="#2E9D7F"/><path d="M366 510q16-36 0-70t2-60M336 512q-12-24 0-50" stroke="#3FB48F"/><path d="M120 512v-52m0 30l-22-26m22 14l22-28" stroke="#EE7F9C"/><path d="M282 512v-44m0 26l20-24m-20 14l-20-20" stroke="#F0A35E"/></g><path d="M0 498q60-22 130-10t140-4 130 8v28H0Z" fill="#F4D893"/><path d="M0 508q70-14 150-4t250-2v18H0Z" fill="#E3BF74"/>`, 'xMidYMax slice');
const XB_POZADIE = { 'hviezdy:ziara': [xbZiara], 'krtko:mesiac': [() => `<svg viewBox="310 18 56 56">${XB_ZEM}</svg>`, () => xbMesiac()], 'bubliny:more': [xbMore] };
// chrbát hviezdnej karty: planéta s prstencom na nočnej oblohe
const xbRub = () => `<svg class="xb-rub" viewBox="0 0 60 60" aria-hidden="true"><g stroke="var(--dk)" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"><path d="M10 38C2 42 0 47 6 48C16 50 46 34 54 22C58 16 53 14 45 17" fill="none" stroke-width="8"/><path d="M10 38C2 42 0 47 6 48C16 50 46 34 54 22C58 16 53 14 45 17" fill="none" stroke="#FFE59A" stroke-width="3.600"/><circle cx="29" cy="31" r="17" fill="#FF9A6B"/><path d="M13.500 25Q28 31 44 21.500M12.600 33.500Q30 39 45.600 29" fill="none" stroke="#FFC9A8" stroke-width="4"/><path d="M19 44.500Q32 45 42.500 39" fill="none" stroke="#DE6E48" stroke-width="4"/><circle cx="29" cy="31" r="17" fill="none"/><path d="M11 45C24 44 42 34 50 23" fill="none" stroke-width="7.500"/><path d="M8 45.400C22 45.500 44 34 51.500 22" fill="none" stroke="#FFE59A" stroke-width="3.600"/></g>${[[10, 12, 4], [50, 48, 3.6], [40, 6, 2.6]].map(([x, y, r]) => mStar4(x, y, r, '#FFF3C4')).join('')}</svg>`;
// krtko v prilbe: prilba sa len pridá navrch, krtko aj plocha na ťuknutie ostávajú
const xbKrt = z => krtObr(z).replace(/<\/g><\/svg>$/, `<path d="M9 63C5 37 14 8 30 8S55 37 51 63" fill="#CFF1FF" opacity=".32" stroke="none"/><path d="M7 62C2 36 13 7.5 30 7.5S58 36 53 62" fill="none" stroke-width="7"/><path d="M7 62C2 36 13 7.5 30 7.5S58 36 53 62" fill="none" stroke="${z ? '#FFE38A' : '#FFFDF8'}" stroke-width="3"/><path d="M14 30q2-13 9-18" fill="none" stroke="#fff" stroke-width="3.400"/><path d="M5 63q0-7 6-7h38q6 0 6 7z" fill="${z ? '#FFC533' : '#E6E2F8'}"/></g></svg>`);
// štyri nástroje kapely; farby plôch aj tóny ostávajú
const XB_NASTROJE = [
  '<path d="M-13-13L-19-19M13-13L19-19" stroke-width="3"/><circle cx="-20" cy="-20" r="2.600" fill="#FFF3E2"/><circle cx="20" cy="-20" r="2.600" fill="#FFF3E2"/><path d="M-17-4V10C-17 19 17 19 17 10V-4Z" fill="#F2503A"/><path d="M-17 1L-9 15L0 2.500L9 15L17 1" fill="none" stroke="#FFE59A" stroke-width="2.600"/><path d="M-17 10C-17 19 17 19 17 10" fill="none" stroke-width="3.400"/><ellipse cx="0" cy="-4" rx="17" ry="6.500" fill="#FFF7E8"/><path d="M-9-5q4-3 9-3" fill="none" stroke="#fff"/>',
  '<path d="M4-2L17-17" stroke-width="7.500"/><path d="M4-2L17-17" stroke="#C98A5C" stroke-width="3.400"/><path d="M14-18l5-5 5 5-5 5z" fill="#8A4B2A"/><path d="M4-5C9-3 9 2 6 5C8 14-2 21-11 17C-21 13-21 2-12-1C-9-2-8-4-6-6C-3-9 1-8 4-5Z" fill="#FFB14A"/><path d="M-13 3C-17 6-16 11-12 13" fill="none" stroke="#FFE2AE" stroke-width="2.600"/><circle cx="-4" cy="4" r="4" fill="#7A3F1E"/><path d="M-13 9l5 5" stroke-width="3"/><path d="M-10 11L15-16" stroke="#FFF7E8" stroke-width="1.200"/>',
  '<path d="M-20-5H8C13-5 17-11 21-14V12C17 9 13 3 8 3H-20Z" fill="#FFD24D"/><path d="M8-5V3" fill="none"/><path d="M-8 3V9C-8 15 6 15 6 9V3" fill="none" stroke-width="7"/><path d="M-8 3V9C-8 15 6 15 6 9V3" fill="none" stroke="#FFD24D" stroke-width="2.800"/><path d="M-9-5v-6M-2-5v-6M5-5v-6" stroke-width="3"/><path d="M-11-12h4M-4-12h4M3-12h4" stroke="#FFF7E8" stroke-width="3.600"/><path d="M-21-7v12" stroke-width="4"/><path d="M-15-2H4" stroke="#FFF3B8" stroke-width="2"/>',
  '<path d="M-19-13H19V15H-19Z" fill="#7A5AF8"/><path d="M-19-13H19V-3H-19Z" fill="#6345DB"/><path d="M-14-8h8M4-8h10" stroke="#C9BAFF" stroke-width="2.400"/><path d="M-17-2H17V13H-17Z" fill="#FFFDF8"/><path d="M-10.200-2V13M-3.400-2V13M3.400-2V13M10.200-2V13" stroke-width="1.800"/><path d="M-10.200-2v8M-3.400-2v8M10.200-2v8" stroke-width="5" stroke-linecap="butt"/>'];
const xbNastroj = (i, h) => h && h.vzhlad === 'kapela' ? `<g stroke="${INK}" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round" transform="scale(.8)">${XB_NASTROJE[i]}</g>` : `<g stroke="${INK}">${face(0, 0, 1.1)}</g>`;
// malé obrázky do výberu (320 × 200)
function xbNahlad(hra, id) {
  const s = (v, w = 160, h = 100) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${v}</svg>`, vnor = (x, y, w, h, svg) => svg.replace(/<svg[^>]*?viewBox="([^"]+)"[^>]*>/, `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="$1">`);
  const obr = f => `<img src="${xbUrl(f())}" alt="">`;
  if (hra === 'zvieromix') return xbZviera(id);
  if (hra === 'pexeso') return s(`<rect width="160" height="100" fill="${id ? '#150F42' : 'var(--ihr)'}"/>${[8, 59, 110].map((x, i) => `<g transform="rotate(${[-4, 2, 5][i]} ${x + 21} 50)"><rect x="${x}" y="20" width="42" height="60" rx="8" fill="${id ? '#2C2478' : 'var(--violet)'}" stroke="var(--dk)" stroke-width="3"/>${vnor(x + 6, 35, 30, 30, id ? xbRub() : STAR('var(--sun)'))}</g>`).join('')}`);
  if (hra === 'opakuj') return s(`<rect width="160" height="100" fill="${id ? '#221A5E' : 'var(--ihr)'}"/>${SIMON_FARBY.map((c, i) => `<g transform="translate(${52 + i % 2 * 56} ${27 + (i >> 1) * 46})"><rect x="-25" y="-20" width="50" height="40" rx="11" fill="${c}" stroke="var(--dk)" stroke-width="3"/><g transform="scale(.72)">${xbNastroj(i, { vzhlad: id })}</g></g>`).join('')}`);
  if (hra === 'krtko') return (id ? obr(() => xbMesiac(1)) : '') + s(`${id ? '' : '<rect width="160" height="100" fill="var(--leaf-l)"/>'}${[[42, 0], [112, 1]].map(([x, z]) => `<ellipse cx="${x}" cy="82" rx="29" ry="9" fill="${id ? '#5F5698' : 'var(--h-diera)'}" stroke="var(--dk)" stroke-width="2.6"/>${vnor(x - 23, 30, 46, 50, (id ? xbKrt : krtObr)(!!z).replace(/class="[^"]*"/, ''))}<path d="M${x - 32} 90q2-12 14-10h36q12-2 14 10z" fill="${id ? '#9087C6' : 'var(--h-hlina)'}" stroke="var(--dk)" stroke-width="2.6"/>`).join('')}`);
  const hv = [[34, 34, 26, 'var(--sun)'], [92, 26, 32, 'var(--coral)'], [122, 60, 22, 'var(--sun)']].map(([x, y, r, f]) => vnor(x - r / 2, y - r / 2, r, r, STAR(f))).join('');
  if (hra === 'hviezdy') return (id ? obr(xbZiara) : '') + s(`${id ? '' : '<rect width="160" height="100" fill="#18143F"/>'}${hv}`);
  return (id ? obr(xbMore) : '') + s(`${id ? '' : '<rect width="160" height="100" fill="var(--h-nebo)"/>'}${[[36, 40, 20, 7], [88, 56, 22, 12], [130, 32, 18, 9]].map(([x, y, r, n]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#CDE8FF" stroke="var(--dk)" stroke-width="3"/><path d="M${x - r * .6} ${y - r * .4}q4-7 10-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="19" fill="#2A2356">${n}</text>`).join('')}`);
}

/* ---------- Zvieromix: kostýmy. Zviera v kostýme je stále to isté zviera (rovnaké schopnosti, kĺby, chôdza, veľkosť, kód v albume), vymenia sa len kresby jeho častí,
   meno a prvá veta vysvetlenia. Na polici má v rohu hlavičku svojho zvieraťa, aby bolo jasné, čo dokáže. ---------- */
const ZM_KOSTYMY = {
  drak: { na: 'zirafa', meno: ['drako', 'drak', true], koho: 'draka', vrch: [16, -170], ram: [-58, -182, 158, 202], ramT: [-120, -96, 206, 152],
    telo: { f: '#5CC48C', gol: ['srst', '#2F8F63', 15],
      pod: `<path d="M-50-14C-84-14-104 4-100 30C-99 38-92 40-88 35C-86 16-70 8-48 12Z" fill="#5CC48C" ${ZK}/><path d="M-108 24L-94 12L-80 26L-90 48Z" fill="#FF8A5C" ${ZK}/>${zmCiary('M-94 22l2 14', '#FFC19A', 3)}${zmCiary('M-78-4C-88 2-94 10-95 20', '#9BE3BC', 4)}<path d="M-56-24l-6-15 14 5 1-16 13 9 5-16 11 13 8-13 6 14Z" fill="#FF8A5C" ${ZK}/>`,
      v: `<path d="M-70 10C-34 26 30 26 70 4V60H-70Z" fill="#45AE76"/><path d="M-66 24C-34 32 30 32 70 12V60H-70Z" fill="#FFE3A0"/>${zmCiary('M-44 27v14M-26 30v12M-8 31v12M10 31v12M28 28v12M46 22v14', '#E0B45E', 2.8)}${zmCiary('M-52-18C-44-30-30-34-16-35', '#A6EBC5', 5)}${zmCiary('M-44-4q5 6 10 0M-34 8q5 6 10 0M-54 8q4 5 9 0M26-20q5 6 10 0M40-8q5 6 10 0M30 4q5 6 10 0M16 14q5 5 10 0M-14 16q5 5 10 0', '#2F8F63', 2.8)}`,
      na: `<path d="M-6-16C-20-40-26-62-20-86C-2-80 18-66 26-42C22-46 14-46 11-38C7-43-1-42-3-34C-6-34-9-26-6-16Z" fill="#FF9F6E" ${ZK}/><path d="M-20-80C-22-60-15-38-5-22M-16-78C-2-66 6-52 10-40" ${ZC} stroke="#D9633A" stroke-width="3"/>${zmCiary('M-9-76C4-70 14-60 19-51', '#FFD0B0', 3.4)}` },
    hlava: { f: '#5CC48C', kr: { s: '#FFE3A0', st: '#2F8F63', hr: ['#FF8A5C', 'pich'] },
      pod: `<path d="M-2-112C-20-128-34-124-42-112C-34-111-30-106-32-99C-24-101-18-98-16-92C-10-98-6-100-2-102Z" fill="#FF8A5C" ${ZK}/>${zmCiary('M-34-113q14 0 24 8M-25-102q8-1 14 2', '#D9633A', 2.6)}<path d="M4-124C-4-138-8-150-22-158C-18-164 4-160 18-128ZM26-128C24-142 28-154 18-168C26-170 44-154 38-125Z" fill="#FFF0CF" ${ZK}/>${zmCiary('M-6-148l7-6M1-138l8-5M27-156l8-4M28-144l9-3', '#D9BC83', 2.8)}`,
      v: `<path d="M-8-92C10-78 34-74 52-72V-60H-8Z" fill="#45AE76"/><path d="M48-120C40-102 42-82 52-64L96-60V-120Z" fill="#8BDCAF"/><path d="M44-80C58-77 74-77 84-88V-60H44Z" fill="#FFE3A0"/>${zmCiary('M10-124q8-3 14 0', '#A6EBC5', 4.4)}${zmCiary('M-2-104q4 5 8 0M4-94q4 5 8 0M-3-90q3 4 6 0', '#2F8F63', 2.6)}`,
      na: `<path d="M58-79l4 8 4-8z" fill="#FFFDF6" stroke="var(--dk)" stroke-width="2.400" stroke-linejoin="round"/><ellipse cx="67" cy="-99" rx="3" ry="3.600" fill="var(--dk)"/><ellipse cx="77" cy="-95" rx="2.600" ry="3.200" fill="var(--dk)"/>${zmTvar(20, -108, 42, -106, 9, 65, -84, 18, { i: '#E3A21C', vr: ['#45AE76', .16], ob: '#2F8F63' })}` },
    nohy: { f: '#5CC48C', t: '#3F9E6D',
      z: { v: `<path d="M4-16C8 6-1 20-2 32C-3 44 3 52 3 80H22V-16Z" fill="#45AE76"/>${zmCiary('M-12-4q5 6 10 0M-10 10q4 5 9 0M-9 46q4 4 8 0M-8 58q4 4 8 0', '#2F8F63', 2.8)}${zmCiary('M-13-6C-14 6-9 18-8 28', '#A6EBC5', 4)}`, na: dal => xbPazury(82, dal) },
      p: { v: `<path d="M4-16C8 6-1 20-2 32C-3 44 3 52 3 80H22V-16Z" fill="#45AE76"/>${zmCiary('M-9-2q4 6 9 0M-8 14q4 5 8 0M-7 46q3 4 7 0M-7 58q3 4 7 0', '#2F8F63', 2.8)}`, na: dal => xbPazury(82, dal) } } },
  jednorozec: { na: 'macka', meno: ['jednorožo', 'jednorožec', true], koho: 'jednorožca', vrch: [30, -102], ram: [-46, -112, 150, 136], ramT: [-124, -70, 208, 126],
    telo: { f: '#FFFBFF', gol: ['srst', '#CDB9E8', 14],
      pod: `<path d="M-50-12C-70-34-98-26-98-2C-98 14-108 20-114 20C-104 34-82 32-78 14C-76 24-84 32-88 34C-70 38-62 20-62 6C-62-2-56-2-50 0Z" fill="#FF9ECF" ${ZK}/>${zmCiary('M-60-14C-78-20-90-12-90 2C-90 14-96 22-102 24', '#FFD6EC', 4.6)}${zmCiary('M-56-6C-70-10-80-2-80 8', '#A48BFF', 4.6)}${zmCiary('M-54 0C-64 2-68 14-72 26', '#7FD6F2', 4)}`,
      v: `<path d="M-68 12C-30 22 24 12 66-10V60H-68Z" fill="#EEE4FA"/><path d="M-66 27C-30 18 24 24 66 4V60H-66Z" fill="#DCCBF2"/>${zmCiary('M-50-14C-42-26-30-30-14-31', '#FFFFFF', 6)}${zmSrst([[-36, 8], [-20, 10], [-4, 8], [12, 4], [26, 0], [-46, 18], [-28, 24], [-8, 25], [14, 22], [32, 16]], -5, 5, '#C7B2E6', 2.3)}`,
      na: `<path d="M-32-20l3.600 7.400 8.100 1-5.900 5.600 1.500 8.100-7.300-3.900-7.300 3.900 1.500-8.100-5.900-5.600 8.100-1z" fill="#FFD24D" stroke="#C98A12" stroke-width="2.200" stroke-linejoin="round"/>${zmCiary('M-12-16h.01M-8-4h.01M4-12h.01', '#FF9ECF', 5)}` },
    hlava: { f: '#FFFBFF', d: 'M-20-14C-23-42-6-60 18-59C38-58 51-46 56-30C67-25 75-14 74-2C73 13 58 20 43 17C33 24 11 25-4 14C-14 8-19 0-20-14Z', kr: { s: '#F1E7FC', hr: ['#FF9ECF', 'hriva'] }, pysk: [62, 2],
      pod: `<path d="M-8-48C-16-62-14-76-6-84C4-78 10-66 10-52ZM30-56C30-68 36-80 46-84C52-74 50-60 42-46Z" fill="#FFFBFF" ${ZK}/><path d="M-4-56q-4-10-1-17q6 7 6 17zM37-57q1-10 7-16q2 9-3 18z" fill="#FFB9D8"/><path d="M17-54L29-102L36-53Z" fill="#FFD24D" ${ZK}/>${zmCiary('M20-64q8 4 14-3M23-76q6 3 11-3M26-88q3 2 6-2', '#D9971B', 3)}${zmCiary('M23-62L28-88', '#FFF3B8', 2.6)}`,
      v: `<path d="M-24-2C-10 18 30 20 78 0V26H-24Z" fill="#EEE4FA"/><path d="M48-32C38-20 38 4 46 22L82 14V-30Z" fill="#FFD9E8"/><path d="M42 12C54 14 68 10 76 0V26H42Z" fill="#F5BED4"/>`,
      na: `<path d="M20-60C2-70-18-62-22-44C-32-38-34-20-26-8C-30-2-30 6-26 10C-18 6-14-2-15-10C-10-16-10-24-13-29C-4-34 0-40 0-46C10-42 26-44 34-52C32-58 26-61 20-60Z" fill="#FF9ECF" ${ZK}/>${zmCiary('M16-56C4-62-10-56-14-44M22-52C14-48 8-49 2-52', '#FFD6EC', 4)}${zmCiary('M-18-40C-27-32-28-20-21-10', '#A48BFF', 4.6)}${zmCiary('M-12-37C-19-29-19-22-17-15', '#7FD6F2', 3.6)}<ellipse cx="58" cy="-11" rx="2.200" ry="3" fill="#B0628A"/><ellipse cx="67" cy="-9" rx="2" ry="2.800" fill="#B0628A"/>${zmTvar(12, -22, 37, -21, 9.5, 55, 3, 18, { i: '#7A5AF8', mih: true })}` },
    nohy: { f: '#FFFBFF', t: '#D9C8EE',
      z: { d: 'M-18-3C-18-18 16-18 16-3C16 8 9 13 7 21C5 26 8 28 9 32L12 48H-10L-9 32C-10 27-15 25-15 19C-15 12-17 7-18-3Z', v: `<path d="M5-16C8 4 0 14 1 24C2 34 5 40 5 52H26V-16Z" fill="#EEE4FA"/>${zmCiary('M-12-6C-13 4-11 12-9 20', '#FFFFFF', 4)}`, na: dal => xbKopyto(dal) },
      p: { d: 'M-13-3C-13-16 14-16 14-3C14 8 9 13 8 22L11 48H-10L-8 22C-9 13-13 8-13-3Z', v: `<path d="M5-16C8 4 2 14 3 26C3 36 5 42 5 52H26V-16Z" fill="#EEE4FA"/>`, na: dal => xbKopyto(dal) } } },
  dino: { na: 'koryt', meno: ['dino', 'dinosaurus', true], koho: 'dinosaura', vrch: [40, -100], ram: [-40, -108, 144, 128], ramT: [-126, -92, 212, 148],
    telo: { f: '#5BA9EE', gol: ['pancier', '#2E78BF', 0, '#4A97DE', '#A9D6FF'],
      pod: `<path d="M-52-10C-78-8-98 14-116 22C-104 36-74 36-48 28Z" fill="#5BA9EE" ${ZK}/>${zmCiary('M-96 26l7-9M-83 26l6-12M-70 24l5-13', '#2E78BF', 3.4)}<path d="M-58-32l-10-16 17 3 0-18 15 9 6-18 13 13 11-15 9 15 13-11 5 16 13-5 0 16Z" fill="#FFC94A" ${ZK}/>${zmCiary('M-46-52l5 9M-24-61l3 11M1-64v10M22-57l-2 9', '#E39A1E', 2.8)}`,
      v: `<path d="M20-60C44-40 52-10 46 20H80V-60Z" fill="#4A97DE"/><path d="M-76 6C-40 20 30 20 78 2V44H-76Z" fill="#4A97DE"/><path d="M-76 20C-40 28 30 28 78 14V44H-76Z" fill="#FFF0CF"/>${zmCiary('M-52 25v13M-34 27v11M-16 28v10M2 28v10M20 27v11M38 24v14', '#DDBE86', 2.8)}${zmCiary('M-54-18C-46-38-26-50-2-51', '#A9D6FF', 6)}<g fill="#2E78BF"><path d="M-30-52q8 14 0 27q-9-10-9-24zM-6-56q9 16 1 31q-10-13-9-31zM17-54q9 14 3 28q-10-12-10-27z"/><circle cx="-46" cy="-4" r="4"/><circle cx="-34" cy="6" r="3"/><circle cx="44" cy="-16" r="3.600"/><circle cx="34" cy="2" r="3"/></g>` },
    hlava: { f: '#5BA9EE', kr: { s: '#FFF0CF', vr: '#2E78BF' },
      pod: `<path d="M18-4C2-2-12-8-14-18C-24-22-26-34-20-42C-26-52-20-64-10-66C-8-78 6-84 16-78C24-86 38-84 42-74L40-40Z" fill="#FF9A6B" ${ZK}/><path d="M16-14C2-14-8-24-8-40C-8-56 6-68 24-68L30-40Z" fill="#FFC49E"/>${zmCiary('M-12-21h.01M-17-42h.01M-6-62h.01M16-74h.01M36-76h.01', '#FFE9B5', 6)}`,
      v: `<path d="M0-24C24-4 56-4 80-26V8H0Z" fill="#4A97DE"/><path d="M50-40C46-24 48-8 56 8H90V-44Z" fill="#FFE0A8"/><path d="M0-14C24 2 56 2 80-16V8H0Z" fill="#FFF0CF"/>${zmCiary('M20-52C27-58 36-59 44-57', '#A9D6FF', 5.4)}<g fill="#2E78BF"><circle cx="13" cy="-32" r="3.200"/><circle cx="18" cy="-42" r="2.400"/></g>`,
      na: `<path d="M22-54C16-72 20-88 32-98C36-86 38-70 36-57ZM48-59C48-74 56-88 68-93C68-80 66-66 60-54Z" fill="#FFF6E0" ${ZK}/>${zmCiary('M26-72h8M27-82h6M52-73l9 1M57-82l6 1', '#D9BC83', 2.8)}<path d="M66-42l6-14 6 17z" fill="#FFF6E0" stroke="var(--dk)" stroke-width="3" stroke-linejoin="round"/>${zmCiary('M67-32l1 2', 'var(--dk)', 2.8)}${zmTvar(34, -36, 56, -36, 9, 50, -16, 22, { i: '#2E8F6B' })}` },
    nohy: { f: '#5BA9EE', t: '#3C86CC', p: { v: `<path d="M4-14C8 4 2 14 6 20L10 36H28V-14Z" fill="#4A97DE"/>${zmCiary('M-11-4C-12 4-9 10-9 16', '#A9D6FF', 4)}<g fill="#2E78BF"><circle cx="4" cy="2" r="2.600"/><circle cx="-2" cy="11" r="2.200"/></g>` } } },
};
// tri pazúry draka a zlaté kopýtko jednorožca
function xbPazury(h, dal) { return `<path d="M-12 ${h - 10}C-6 ${h - 14} 8 ${h - 14} 12 ${h - 10}C17 ${h - 7} 18 ${h} 13 ${h}H-13C-17 ${h}-16 ${h - 7}-12 ${h - 10}Z" fill="${dal ? '#3F9E6D' : '#5CC48C'}" ${ZK} style="stroke-width:3.400"/><path d="M-12 ${h}q0-8 4-8t4 8M-2 ${h}q0-8 4-8t4 8M7 ${h}q0-8 4-7t3 7" fill="#FFF6E0" stroke="var(--dk)" stroke-width="2.200" stroke-linejoin="round"/>`; }
function xbKopyto(dal) { return `<path d="M-9 37H10C14 41 15 48 11 48H-11C-15 48-14 41-9 37Z" fill="${dal ? '#C98F1E' : '#FFC533'}" ${ZK} style="stroke-width:3.400"/>${zmCiary('M-7 41h8', dal ? '#E0AE4A' : '#FFE9A0', 2.4)}`; }
let zmTeraz = ''; const ZM_SADY = {}, ZM_POVODNE = {};
const zmVKostyme = id => id === 'trojica' ? Object.values(ZM_KOSTYMY) : ZM_KOSTYMY[id] ? [ZM_KOSTYMY[id]] : [];
// výmena kresieb: hotové kúsky aj orezy každej sady sa pamätajú zvlášť, takže prepnutie nič nemieša
function zmKostym(id) {
  id = id || ''; if (id === zmTeraz) return;
  const vymen = (ciel, z) => { for (const k of Object.keys(ciel)) delete ciel[k]; Object.assign(ciel, z || {}); };
  ZM_SADY[zmTeraz] = { s: { ...ZM_S }, c: { ...zmClip } };
  for (const a of Object.keys(ZM_POVODNE)) { const p = ZM_POVODNE[a]; ZM_TELO[a] = p.telo; ZM_HLAVA[a] = p.hlava; ZM_NOHY[a] = p.nohy; ZM_MENO[a] = p.meno; ZM_VRCH[a] = p.vrch; delete ZM_POVODNE[a]; }
  for (const K of zmVKostyme(id)) {
    const a = K.na, p = ZM_POVODNE[a] = { telo: ZM_TELO[a], hlava: ZM_HLAVA[a], nohy: ZM_NOHY[a], meno: ZM_MENO[a], vrch: ZM_VRCH[a] }, N = K.nohy;
    ZM_TELO[a] = { ...p.telo, ...K.telo, ram: K.ramT }; ZM_HLAVA[a] = { ...p.hlava, ...K.hlava, ram: K.ram }; ZM_MENO[a] = K.meno; ZM_VRCH[a] = K.vrch;
    ZM_NOHY[a] = { ...p.nohy, f: N.f, t: N.t, p: { ...p.nohy.p, ...N.p }, ...(p.nohy.z ? { z: { ...p.nohy.z, ...N.z } } : {}) };
  }
  const d = ZM_SADY[id]; vymen(ZM_S, d && d.s); vymen(zmClip, d && d.c); zmTeraz = id;
}
const zmSKostymom = (id, f) => { const bol = zmTeraz; zmKostym(id); try { return f(); } finally { zmKostym(bol); } };
// samostatný obrázok mimo hry: vlastné orezy, aby sa nebili s orezmi v hre
const xbSam = (svg, pre) => { const id = [...new Set([...svg.matchAll(/#zmc-([\w-]+)/g)].map(m => m[1]))]; return svg.replaceAll('zmc-', pre + '-').replace('>', `><defs>${id.map(i => `<clipPath id="${pre}-${i}"><path d="${zmClip[i]}"/></clipPath>`).join('')}</defs>`); };
const xbZviera = id => zmSKostymom(id, () => { const K = ZM_KOSTYMY[id], m = K ? [K.na, K.na, K.na] : id ? ['zirafa', 'koryt', 'macka'] : ['zaba', 'slon', 'kacka']; return `<span class="xb-zv">${xbSam(zmObr(m, 'n'), 'xb' + (id || 'p'))}</span>`; });
// v kostýme: kto je pod ním (hlavička do rohu, veta a čítačka)
const zmPod = a => zmVKostyme(zmTeraz).find(K => K.na === a);
const XB_HLAVICKY = {};
const zmZnacka = a => { if (!zmPod(a)) return ''; return `<i class="xb-pod" aria-hidden="true">${XB_HLAVICKY[a] || (XB_HLAVICKY[a] = zmSKostymom('', () => xbSam(zmCastObr(0, a), 'xbh' + a)))}</i>`; };
const zmPodText = a => zmPod(a) ? `, dokáže to isté čo ${ZM_POVODNE[a].meno[1]}` : '';
const zmPrecoText = (kluc, a) => { const K = zmPod(a); return (K ? `V kostýme ${K.koho} je ${ZM_POVODNE[a].meno[1]}. ` : '') + ZM_PRECO[kluc]; };

SvetomX.cast('bonusy', {
  prehlad: { por: 7, n: 'Kostýmy v hrách', p: 'Nočný let sovy, drak a jednorožec v Zvieromixe.', kresba: 'hry' }, spat: 'hry',
  html: {
    hry() {
      if (!SvetomX.ma()) return SvetomX.zamok('Kostýmy a svety do hier');
      return `<button type="button" class="xb-pas" data-x-otvor="bonusy">${xNebo(360, 90, 4, 18)}<span class="xb-ob" aria-hidden="true">${XB.nahlad('sova', 'noc')}${XB.nahlad('zvieromix', 'drak')}</span><span class="xb-pt">${SvetomX.stitok()}<b>Kostýmy a svety do hier</b></span>${ikn('dalej', 'xb-sip')}</button>`;
    },
  },
  obrazovka() {
    const hl = `<div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť na hry">${ikn('zavriet')}</button><h1 class="n0">Kostýmy a svety</h1></div>`;
    return `<div class="xb-st">${hl}${HRY_VID().filter(h => XB.HRY[h.id]).sort((a, b) => jeHlavna(b) - jeHlavna(a)).map(h => `<section class="xb-sek"><div class="xb-sh"><h2 class="n1">${h.n}</h2>${bodyHry() >= h.cena ? `<button class="btn maly" data-hra="${h.id}">${ikn('hraj')}Hrať</button>` : `<span class="cena">${ikn('hviezda')}${h.cena}</span>`}</div>${XB.mriezka(h.id)}</section>`).join('')}</div>`;
  },
  klik(akcia, b, d) {
    if (akcia === 'vyber') { XB.okno(d.hraId); return; }
    if (akcia !== 'nastav') return;
    if (!XB.nastav(d.hraId, d.vz)) { SvetomX.patri(XB.meno(d.hraId, d.vz)); return; }
    Zvuk.play('karta'); const h = st.hra;
    if (h && h.id === d.hraId && XB.da(h)) { XB.start(h); render(); XB.zavri(); return; }
    const m = b.closest && b.closest('.xb-mr'); if (m) { m.outerHTML = XB.mriezka(d.hraId); XB.dokresli(main); const n = main.querySelector(`[data-hra-id="${d.hraId}"][data-vz="${d.vz}"]`); if (n) n.focus({ preventScroll: true }); }
  },
  na: { obrazovka(view) { if (view === 'x-bonusy' || view === 'hry') XB.dokresli(main); } },
});

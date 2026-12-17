/* 5.10: veci, ktoré sa dajú v hrách zobrať (bonusy). Vlastné kresby v rámčeku 48 × 48 s pevnými farbami
   (sovička ich kreslí na plátno, kde premenné CSS neplatia). Let sovičky: sovaKrok / sovaKresli (09-hry.js).
   Chytaj hviezdičky, Ťukaj krtkov, Bubliny: vrstva .bonus-vrstva nad ihriskom (Bonus). Štýly: 76-hry-bonusy.css. */
const BK = 'stroke="#2A2356" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const bHviezda = (x, y, R, r = R * .48) => { let d = ''; for (let i = 0; i < 10; i++) { const q = i % 2 ? r : R, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
const BONUS_KRESBY = {
  stit: `<path d="M24 4C30 8 36 9 42 9C43 26 36 38 24 45C12 38 5 26 6 9C12 9 18 8 24 4Z" fill="#52B6FF"/><path d="M24 9.5C28 12 32 13 36.800 13.4C37 26 32 34 24 39.500C16 34 11 26 11.200 13.4C16 13 20 12 24 9.5Z" fill="#14B8A6" stroke-width="1.800"/><path d="${bHviezda(24, 23, 10)}" fill="#FFC533" stroke-width="2"/><path d="M10 14q0 9 3 14" fill="none" stroke="#fff" stroke-width="2.200" opacity=".8"/>`,
  slimak: `<path d="M4 39c4-1 6-4 10-4h18c3 0 3-4 3-8s2-8 6-8s5 4 4 9c-1 8-5 13-13 13H8c-3 0-5-1-4-2z" fill="#8FDD8A"/><path d="M38 20l-3-10M43 20l3-9" fill="none"/><circle cx="34.500" cy="9" r="3" fill="#fff"/><circle cx="46" cy="10" r="2" fill="#2A2356" stroke="none"/><circle cx="34.800" cy="9.2" r="1.300" fill="#2A2356" stroke="none"/><circle cx="19" cy="24" r="15" fill="#FF9A5A"/><path d="M19 24.500a2.500 2.500 0 0 1 3-3c3 1 3 6-1 7.500c-6 2-10-3-8-8c2-6 11-7 15-2" fill="none"/><path d="M8 18q3-6 10-7" fill="none" stroke="#fff" stroke-width="2.200" opacity=".8"/><path d="M36 30q2 2 4 0" fill="none" stroke-width="1.800"/>`,
  raketa: `<path d="M14 30c-6 2-9 7-10 14c7-1 12-4 14-10z" fill="#FFC533"/><path d="M13 34c-3 1-5 4-6 7c3-1 6-3 7-6z" fill="#FF6A4D" stroke="none"/><path d="M17 22l-9 1c-2 2-3 5-3 9l10-3zM26 31l-1 9c-2 2-5 3-9 3l3-10z" fill="#7A5AF8"/><path d="M44 4C30 4 20 14 14 28l6 6C34 28 44 18 44 4Z" fill="#FFFDF8"/><path d="M44 4c-6 0-10 2-13 4l9 9c2-3 4-7 4-13z" fill="#FF6A4D"/><circle cx="28.500" cy="19.500" r="5.500" fill="#52B6FF"/><path d="M26 18a3.500 3.500 0 0 1 3-2" fill="none" stroke="#fff" stroke-width="1.800"/>`,
  srdce: `<path d="M24 43C10 34 4 26 4 17C4 10 9 6 14.500 6C19 6 22 8.5 24 12.500C26 8.5 29 6 33.500 6C39 6 44 10 44 17C44 26 38 34 24 43Z" fill="#FF6A4D"/><path d="M9.500 17q0-6 6-6.500" fill="none" stroke="#fff" stroke-width="2.600" opacity=".85"/><path d="M24 18v14M17 25h14" stroke="#2A2356" stroke-width="7.500"/><path d="M24 18v14M17 25h14" stroke="#fff" stroke-width="3.600"/>`,
  hviezda: `<path d="${bHviezda(24, 25, 21, 11)}" fill="#FFC533"/><path d="${bHviezda(24, 25, 13, 7.500)}" fill="#FFDD6E" stroke="none"/><circle cx="19.500" cy="23" r="2.100" fill="#2A2356" stroke="none"/><circle cx="28.500" cy="23" r="2.100" fill="#2A2356" stroke="none"/><path d="M20 28q4 4 8 0" fill="none" stroke-width="2"/><ellipse cx="16.500" cy="27.500" rx="2.200" ry="1.500" fill="#FF8A75" stroke="none"/><ellipse cx="31.500" cy="27.500" rx="2.200" ry="1.500" fill="#FF8A75" stroke="none"/><path d="M42 5v8M38 9h8M6 36v6M3 39h6" stroke="#2A2356" stroke-width="2"/>`,
  cas: `<path d="M6 14c-2-6 4-11 10-8zM42 14c2-6-4-11-10-8z" fill="#FFC533"/><path d="M13 40l-4 5M35 40l4 5" fill="none" stroke-width="3.400"/><circle cx="24" cy="26" r="18" fill="#FF6A4D"/><circle cx="24" cy="26" r="13" fill="#FFFDF8" stroke-width="2"/><path d="M24 17.500V26l6 4" fill="none" stroke-width="2.800"/><circle cx="24" cy="26" r="1.800" fill="#2A2356" stroke="none"/><circle cx="39" cy="38" r="8" fill="#5BC56B"/><path d="M39 34v8M35 38h8" stroke="#fff" stroke-width="2.600"/>`,
  dvakrat: `<path d="${bHviezda(31, 18, 15, 7.500)}" fill="#FF9A5A"/><path d="${bHviezda(19, 27, 17, 8.500)}" fill="#FFC533"/><circle cx="33" cy="35" r="11" fill="#7A5AF8"/><path d="M26.500 32l5 6M31.500 32l-5 6" stroke="#fff" stroke-width="2.400"/><path d="M34.500 32.500c1-2 5-2 5 .5c0 2-3 3-5 5.500h5.500" fill="none" stroke="#fff" stroke-width="2.200"/>`,
  lupa: `<path d="M30 30l13 13" stroke-width="10"/><path d="M30 30l13 13" stroke="#FF6A4D" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="#FFC533"/><circle cx="20" cy="20" r="11.500" fill="#D5EDFF" stroke-width="2"/><path d="M13 18a7.500 7.500 0 0 1 6-6" fill="none" stroke="#fff" stroke-width="2.800"/><path d="${bHviezda(22, 23, 5)}" fill="#FFC533" stroke-width="1.400"/>`,
};
// n: meno, p: čo to robí (legenda pred štartom), c: farba rámčeka
const BONUS = {
  stit: { n: 'Štít', p: 'ťa ochráni', c: '#14B8A6' },
  slimak: { n: 'Slimák', p: 'spomalí', c: '#5BC56B' },
  raketa: { n: 'Raketa', p: 'letí sama', c: '#7A5AF8' },
  srdce: { n: 'Život', p: 'navyše', c: '#FF6A4D' },
  hviezda: { n: 'Veľká hviezda', p: '+5', c: '#FFC533' },
  cas: { n: 'Hodiny', p: 'viac času', c: '#FF6A4D' },
  dvakrat: { n: 'Dvakrát', p: 'body za dva', c: '#7A5AF8' },
  lupa: { n: 'Lupa', p: 'ukáže karty', c: '#FFC533' },
};
const bonusSvg = id => `<svg class="bonus-kr" viewBox="0 0 48 48" aria-hidden="true"><g ${BK}>${BONUS_KRESBY[id]}</g></svg>`;
const BONUS_IMG = (() => {
  const o = {}; if (typeof Image === 'undefined') return o;
  for (const k of Object.keys(BONUS_KRESBY)) { o[k] = new Image(); o[k].src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(bonusSvg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')); }
  return o;
})();
// legenda pred štartom: čo sa dá zobrať ([id, popis] alebo len id)
const bonusLegenda = zoz => `<div class="bonus-legenda">${zoz.map(x => { const [id, p] = Array.isArray(x) ? x : [x, BONUS[x].p]; return `<span>${bonusSvg(id)}<span><b>${BONUS[id].n}</b><small>${p}</small></span></span>`; }).join('')}</div>`;

/* ---------- Lietajúca sova ---------- */
const SOVA_CAS = { stit: 12, slimak: 6, raketa: 3.5 };
const SOVA_VAHY = { hviezda: 3, stit: 3, slimak: 2, raketa: 2, srdce: 2 };
const sovaZivotyMax = h => (h.mal ? 3 : 2) + 1; // jeden život navyše nad začiatok
// ktorá vec príde: nikdy dvakrát po sebe tá istá, život len keď je kam
function sovaVyberBonus(h, los = Math.random) {
  const moz = Object.entries(SOVA_VAHY).filter(([k]) => k !== h.posledny && (k !== 'srdce' || h.zivoty < sovaZivotyMax(h)));
  let x = los() * moz.reduce((s, [, v]) => s + v, 0);
  for (const [k, v] of moz) { x -= v; if (x < 0) return k; }
  return moz[moz.length - 1][0];
}
function sovaZober(h, id) {
  if (id === 'stit') h.ef.stit = SOVA_CAS.stit;
  else if (id === 'slimak') { h.ef.slimak = SOVA_CAS.slimak; h.ef.raketa = 0; }
  else if (id === 'raketa') { h.ef.raketa = SOVA_CAS.raketa; h.ef.slimak = 0; }
  else if (id === 'srdce') h.zivoty = Math.min(sovaZivotyMax(h), h.zivoty + 1);
  else if (id === 'hviezda') h.skore += 5;
  const t = id === 'hviezda' ? '+5' : id === 'srdce' ? '+1 život' : BONUS[id].n + '!';
  h.hlaska = { t, ziv: 1.2 };
}

/* ---------- hry s poľom (hviezdičky, krtkovia, bubliny) ---------- */
const BONUS_HRY = {
  hviezdy: { veci: ['cas', 'stit', 'dvakrat', 'slimak'], cas: 5, trva: { stit: 8, dvakrat: 6, slimak: 7 }, popis: { cas: '+5 sekúnd', stit: 'búrka neuberá', dvakrat: 'body za dva', slimak: 'hviezdy počkajú' } },
  krtko: { veci: ['cas', 'dvakrat', 'slimak'], cas: 5, trva: { dvakrat: 6, slimak: 7 }, popis: { cas: '+5 sekúnd', dvakrat: 'body za dva', slimak: 'krtkovia počkajú' } },
  bubliny: { veci: ['cas', 'dvakrat', 'stit'], cas: 8, trva: { dvakrat: 10, stit: 12 }, popis: { cas: '+8 sekúnd', dvakrat: 'body za dva', stit: 'chyba neuberá' } },
};
const Bonus = {
  novy(h) { h.ef = {}; h.doBonusu = 4; h.posledny = ''; },
  ma(h, id) { return !!(h.ef && h.ef[id] > 0); },
  body(h, n) { return n > 0 && this.ma(h, 'dvakrat') ? n * 2 : n; },
  vrstva() { return typeof document !== 'undefined' && document.querySelector('.bonus-vrstva'); },
  // volá sa raz za sekundu hry (z časovača hry, takže v skrytej karte stojí)
  tik(h) {
    if (!h.ef) return;
    for (const k of Object.keys(h.ef)) if (h.ef[k] > 0) h.ef[k]--;
    if (--h.doBonusu <= 0 && h.zostava > 3) { h.doBonusu = 6 + Math.floor(Math.random() * 4); this.pridaj(h); }
    this.stav(h);
  },
  pridaj(h, id) {
    const v = this.vrstva(); if (!v) return;
    const veci = BONUS_HRY[h.id].veci.filter(k => k !== h.posledny);
    id = id || veci[Math.floor(Math.random() * veci.length)]; h.posledny = id;
    const stara = v.querySelector && v.querySelector('.bonus-vec'); if (stara && stara.remove) stara.remove();
    const el = document.createElement('button');
    el.className = 'bonus-vec'; el.dataset.bonus = id;
    el.setAttribute('aria-label', BONUS[id].n + ': ' + BONUS_HRY[h.id].popis[id]);
    el.style.left = (4 + Math.random() * 70) + '%'; el.style.top = (20 + Math.random() * 55) + '%';
    el.innerHTML = bonusSvg(id);
    v.appendChild(el);
    setTimeout(() => { el.classList.add('prec'); setTimeout(() => el.remove(), 300); }, 4500);
  },
  zober(b) {
    const h = st.hra, id = b.dataset.bonus;
    if (id === 'lupa') { Hra.lupa(); return; }
    if (!h || !h.beh || !BONUS_HRY[h.id] || b.classList.contains('prec')) return;
    const C = BONUS_HRY[h.id];
    if (id === 'cas') { h.zostava += C.cas; obnovStavHry(); } else h.ef[id] = C.trva[id];
    Zvuk.play('star'); vibruj(30); mudraHra('oslava', 1100);
    const [x, y] = stred(b); FX.burst(x, y, 16, ['star', 'dot'], 6);
    const v = this.vrstva();
    if (v) {
      const s = document.createElement('span'); s.className = 'bonus-hlaska'; s.textContent = id === 'cas' ? C.popis.cas : BONUS[id].n + '!';
      s.style.left = b.style.left; s.style.top = b.style.top; v.appendChild(s); setTimeout(() => s.remove(), 1100);
    }
    b.classList.add('prec'); b.remove();
    this.stav(h);
  },
  // čo práve platí a dokedy: štítok s obrázkom, menom, sekundami a ubúdajúcim pásikom
  stav(h) {
    const v = this.vrstva(); if (!v || !v.querySelector) return;
    const pas = v.querySelector('.bonus-pas'); if (!pas || !pas.querySelector) return;
    const C = BONUS_HRY[h.id];
    for (const [id, max] of Object.entries(C.trva)) {
      let el = pas.querySelector(`[data-ef="${id}"]`);
      const t = h.beh ? h.ef[id] || 0 : 0;
      if (t <= 0) { if (el && el.remove) el.remove(); continue; }
      if (!el) {
        el = document.createElement('span'); el.className = 'bonus-stav'; el.dataset.ef = id; el.style.setProperty('--c', BONUS[id].c);
        el.innerHTML = `${bonusSvg(id)}<span><b>${BONUS[id].n}</b><small>${C.popis[id]}</small></span><em></em><i></i>`;
        pas.appendChild(el);
      }
      const em = el.querySelector('em'); if (em) em.textContent = t + ' s';
      el.style.setProperty('--p', Math.min(1, t / max));
    }
  },
  koniec(h) { h.ef = {}; const v = this.vrstva(); if (v && v.querySelectorAll) v.querySelectorAll('.bonus-vec, .bonus-stav, .bonus-hlaska').forEach(x => x.remove()); },
};
// obal ihriska s vrstvou pre bonusy (vrstva prežije prekreslenie ihriska)
const bonusObal = (pole, h) => `<div class="bonus-obal">${pole}<div class="bonus-vrstva"><div class="bonus-pas" aria-live="polite"></div></div>${h.beh || h.hotovo ? '' : bonusLegenda(BONUS_HRY[h.id].veci.map(k => [k, BONUS_HRY[h.id].popis[k]]))}</div>`;
const bonusLegendaPrec = () => { try { document.querySelectorAll('.bonus-legenda').forEach(x => x.remove()); } catch (e) { /* test bez DOM */ } };

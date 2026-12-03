/* 5.7: séria dní po sebe ako chodníček z kamienkov. Každý deň série je kamienok s malým darčekom
   (klíček, kvapka, lístok, kvietok, jahôdka, motýlik, hviezdička), zajtrajší kamienok čaká s otáznikom.
   Malé série (1 až 6 dní) tak nepôsobia prázdne: dieťa vidí, čo už nazbieralo. Od 7 dní ukáže posledných 7 kamienkov.
   Farby cez premenné (--sr-*), mesačný režim ich prepíše v 72-strom-57.css. Kresby v ráme 40 × 40, spoločné svetlo zľava hore. */
const SR_INK = 'var(--dz-ink,#2A2356)';
const SR_DAR = [
  // klíček v kôpke hliny
  () => `<path d="M9 33c2-6 7-8 11-8s9 2 11 8z" fill="#B57A45"/><path d="M12 31c2-3 5-4 8-4" fill="none" stroke="#D9A06A" stroke-width="1.6" opacity=".9"/>
    <path d="M20 26c0-5 0-8 1-12" fill="none" stroke="${SR_INK}" stroke-width="1.8"/>
    <path d="M21 16c-1-5 3-9 9-9 0 6-4 9-9 9z" fill="#6CC56F"/><path d="M23 14c2-2 4-3 6-5" fill="none" stroke="#3E9A47" stroke-width="1.3"/>
    <path d="M20 19c-1-4-5-7-10-6 0 5 4 7 10 6z" fill="#8ED67E"/><path d="M18 18c-2-1-4-2-6-3" fill="none" stroke="#4FA24A" stroke-width="1.3"/>
    <circle cx="14" cy="30" r=".9" fill="#7E4F24" stroke="none"/><circle cx="25" cy="30.5" r=".9" fill="#7E4F24" stroke="none"/>`,
  // kvapka
  () => `<path d="M20 6C15 13 10 19 10 24.5a10 10 0 0 0 20 0C30 19 25 13 20 6z" fill="#52B6FF"/>
    <path d="M26.5 22c1.6 4.4-.4 8.6-4.6 9.8" fill="none" stroke="#2F86D6" stroke-width="2" opacity=".55"/>
    <path d="M15 21c.6-3 2.4-6 4-8" fill="none" stroke="#fff" stroke-width="2.4" opacity=".95"/><circle cx="15.2" cy="25" r="1.4" fill="#fff" stroke="none"/>`,
  // lístok
  () => `<path d="M8 31C7 18 16 8 33 8c1 15-8 25-25 23z" fill="#5BC56B"/><path d="M8 31C14 25 21 19 30 11" fill="none" stroke="#2F9A49" stroke-width="1.8"/>
    <path d="M15 24l-1-6M20 20l-1-7M25 16l-.5-5M16 24l6 1M21 20l6 .6" fill="none" stroke="#2F9A49" stroke-width="1.2" opacity=".8"/>
    <path d="M12 26c0-7 5-13 12-15" fill="none" stroke="#B9EBA8" stroke-width="1.8" opacity=".9"/>`,
  // kvietok
  () => `<path d="M20 24v10" fill="none" stroke="#3E9A47" stroke-width="2.2"/><path d="M20 31c3-4 7-4 9-3-2 3-5 4-9 3z" fill="#6CC56F" stroke-width="1.4"/>
    <g fill="#FF9AA8">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="20" cy="9.5" rx="4.6" ry="6.2" transform="rotate(${a} 20 16)"/>`).join('')}</g>
    <g fill="none" stroke="#FFC9D1" stroke-width="1.4" opacity=".9">${[0, 72, 144, 216, 288].map(a => `<path d="M18.6 6.6q1.4-1.2 2.8 0" transform="rotate(${a} 20 16)"/>`).join('')}</g>
    <circle cx="20" cy="16" r="4" fill="#FFC533"/><circle cx="18.8" cy="14.8" r="1.2" fill="#FFF3B0" stroke="none"/>`,
  // jahôdka
  () => `<path d="M20 34c-7-3-11-9-11-15 0-4 4-6 11-6s11 2 11 6c0 6-4 12-11 15z" fill="#FF5A5F"/>
    <path d="M27 18c1 5-1 10-5 13" fill="none" stroke="#C9363B" stroke-width="1.8" opacity=".6"/>
    <path d="M13 19c0-2 2-3 4-3" fill="none" stroke="#FFB3B5" stroke-width="2"/>
    <g fill="#FFE29A" stroke="none">${[[15, 21], [20, 20], [25, 21], [17, 26], [23, 26], [20, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx=".9" ry="1.3"/>`).join('')}</g>
    <path d="M20 13l-6-3 4 4-5 1 6 1 1 3 1-3 6-1-5-1 4-4z" fill="#5BC56B" stroke-width="1.4"/><path d="M20 13V8" fill="none" stroke="${SR_INK}" stroke-width="1.8"/>`,
  // motýlik
  () => `<path d="M19 20C13 9 5 9 5 15s6 8 14 6z" fill="#B57BFF"/><path d="M21 20c6-11 14-11 14-5s-6 8-14 6z" fill="#B57BFF"/>
    <path d="M19 22c-6 1-11 4-10 8s6 2 10-6z" fill="#FF9AA8"/><path d="M21 22c6 1 11 4 10 8s-6 2-10-6z" fill="#FF9AA8"/>
    <circle cx="11" cy="15" r="2" fill="#E5D2FF" stroke="none"/><circle cx="29" cy="15" r="2" fill="#E5D2FF" stroke="none"/>
    <rect x="18.4" y="13" width="3.2" height="16" rx="1.6" fill="${SR_INK}" stroke="none"/><path d="M19 13c-1-3-3-5-5-5M21 13c1-3 3-5 5-5" fill="none" stroke="${SR_INK}" stroke-width="1.4"/>`,
  // hviezdička
  () => `<path d="M20 5l4.4 9 9.9 1.3-7.3 6.8 1.9 9.8L20 27l-8.9 4.9 1.9-9.8-7.3-6.8 9.9-1.3z" fill="#FFC533"/>
    <path d="M26 21.5l1.3 7" fill="none" stroke="#E79C00" stroke-width="1.8" opacity=".8"/><path d="M14.6 16.6l4-.6 1.4-3" fill="none" stroke="#FFF3B0" stroke-width="2"/>`,
];
const SR_MENA = ['klíček', 'kvapka', 'lístok', 'kvietok', 'jahôdka', 'motýlik', 'hviezdička'];
// jeden kamienok: kameň s tieňom a odleskom, na ňom darček; dnes = zlatá žiara, zajtra = svetlý kamienok s otáznikom
function srKamen(k, o = {}) {
  const dar = o.zajtra ? `<path d="M16.5 15.5a3.6 3.6 0 1 1 5.6 3c-1.4.9-2.1 1.7-2.1 3.3" fill="none" stroke="var(--sr-otaz)" stroke-width="2.6"/><circle cx="20" cy="26.4" r="1.6" fill="var(--sr-otaz)" stroke="none"/>`
    : `<g class="sr-dar-g">${SR_DAR[k % SR_DAR.length]()}</g>`;
  return `<svg class="sr-kamen-svg" viewBox="0 0 40 52" aria-hidden="true"><g stroke="${SR_INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="20" cy="47.5" rx="15" ry="3" fill="var(--dz-tien-zem,rgb(84 60 20 / .2))" stroke="none"/>
    <path d="M5 42c0-4.5 6.6-7 15-7s15 2.5 15 7-6.6 5.5-15 5.5S5 46.5 5 42z" fill="${o.zajtra ? 'var(--sr-kamen-z)' : 'var(--sr-kamen)'}"/>
    <path d="M7.4 43.6c3 1.8 8 2.4 12.6 2.4s9.6-.6 12.6-2.4" fill="none" stroke="var(--sr-kamen-d)" stroke-width="1.6" opacity=".8"/>
    <path d="M10 40.4c2.6-1.6 6-2.2 9-2.2" fill="none" stroke="var(--sr-kamen-l)" stroke-width="1.8"/>
    ${o.zajtra ? '' : '<circle cx="28" cy="41" r=".9" fill="var(--sr-kamen-d)" stroke="none"/><circle cx="25" cy="44" r=".7" fill="var(--sr-kamen-d)" stroke="none"/>'}
    <g transform="translate(0 2)">${dar}</g></g></svg>`;
}
// veta pod chodníčkom: povzbudí, nikdy nie smutne
const srVeta = s => s <= 0 ? 'Prvá téma položí prvý kamienok.' : s === 1 ? 'Prvý kamienok je tu. Zajtra pribudne ďalší!'
  : s < 7 ? `Už ${s} ${s < 5 ? 'kamienky' : 'kamienkov'} po sebe. Do celého týždňa ${7 - s === 1 ? 'chýba už len 1 deň' : `${7 - s < 5 ? 'chýbajú' : 'chýba'} ${7 - s} ${dni(7 - s)}`}.`
  : 'Celý týždeň a ešte viac. Si naozajstný objaviteľ!';
// celý chodníček. o.dnesNovy: dnešný kamienok práve pribudol (v oslave doskočí), o.trieda: miesto (okno stromu, oslava)
function seriaCesta(s, o = {}) {
  s = Math.max(0, s | 0);
  const ukaz = Math.min(s, 7), od = s - ukaz, kamene = [];
  for (let j = 0; j < ukaz; j++) {
    const n = od + j + 1, dnes = j === ukaz - 1;
    kamene.push(`<li class="sr-k${dnes ? ' dnes' : ''}${dnes && o.dnesNovy ? ' novy' : ''}" style="--i:${j}${dnes && o.d != null ? `;--d:${(+o.d).toFixed(2)}s` : ''}" aria-label="${n}. deň: ${SR_MENA[(n - 1) % 7]}">${srKamen(n - 1)}<small>${n}. deň</small></li>`);
  }
  if (s < 7) kamene.push(`<li class="sr-k zajtra" style="--i:${ukaz}" aria-label="${s ? 'Zajtra' : 'Dnes'}">${srKamen(0, { zajtra: true })}<small>${s ? 'Zajtra' : 'Dnes'}</small></li>`);
  const nadpis = s ? `<b>${s}</b> ${dni(s)} po sebe` : 'Séria sa začína';
  return `<div class="sr ${o.trieda || ''}${s >= 7 ? ' plna' : ''}">
    <div class="sr-hl"><span class="sr-ohen">${ikn('plamen')}</span><span class="sr-nadpis">${nadpis}</span></div>
    <ol class="sr-cesta" style="--n:${kamene.length}">${kamene.join('')}</ol>
    <p class="sr-veta">${srVeta(s)}</p></div>`;
}

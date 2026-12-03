/* 5.7: animácia aktualizácie. Raz pri prvom otvorení novej verzie (namiesto okna Čo je nové): krajina s kopcom, Múdra priletí,
   okolo nej vyrastie veniec z listov (appka sa obnovila) a na kopci sa jedna po druhej objavia kreslené veci z noviniek
   s krátkou vetou. Žiadne karty ani konfety. Dá sa kedykoľvek preskočiť (Preskočiť, Escape), na konci tlačidlo Poďme.
   Pri ďalšej verzii stačí doplniť AKTUALIZACIE[číslo verzie]: nadpis, veci (kresba z AKT_KRESBY + veta). Verzia bez záznamu
   dostane obyčajné okno Čo je nové. Skúška bez zápisu: adresa s ?aktualizacia. Štýly v styly/73-aktualizacia.css. */
const AKTUALIZACIE = {
  75: { nadpis: 'Svetom sa obnovil', veci: [
    { k: 'atlas', t: 'Múdra ťa teraz prevedie appkou a všetko si hneď vyskúšaš.' },
    { k: 'strom', t: 'Strom múdrosti má svoje miesto a za každý deň kamienok.' },
    { k: 'stojan', t: 'Obrázky tém sú opravené a nakreslené krajšie.' },
  ] },
};
const AKT_INK = 'var(--dz-ink,#2A2356)';
const AKT_KRESBY = {
  // otvorený atlas s mapou, cestičkou a červenou pečiatkou, stužka záložky
  atlas: () => `<svg class="akt-kr" viewBox="0 0 120 96" aria-hidden="true"><g stroke="${AKT_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="60" cy="90" rx="46" ry="4.5" fill="var(--dz-tien-zem,rgb(84 60 20 / .2))" stroke="none"/>
    <path d="M8 22c16-6 34-6 52 2v62c-18-8-36-8-52-2z" fill="#FFFDF5"/><path d="M112 22c-16-6-34-6-52 2v62c18-8 36-8 52-2z" fill="#FFF8E8"/>
    <path d="M8 84c16-6 34-6 52 2 18-8 36-8 52-2v4c-16-6-34-6-52 2-18-8-36-8-52-2z" fill="#C98A4E"/>
    <path d="M14 40c8-4 14 2 22-2s12-8 20-4" fill="none" stroke="#52B6FF" stroke-width="3"/>
    <path d="M16 52c6-6 14-4 18 2 3 5-4 10-10 8s-12-4-8-10z" fill="#8ED67E" stroke-width="1.6"/><path d="M38 60c4-4 10-2 12 2s-4 8-8 6-6-4-4-8z" fill="#B9EBA8" stroke-width="1.6"/>
    <path d="M22 72c8-2 14-8 20-6s10 4 14 0" fill="none" stroke="#E2A93C" stroke-width="2" stroke-dasharray=".1 5"/>
    <path d="M70 36h32M70 44h26M70 52h30" fill="none" stroke="#BDB3A2" stroke-width="1.6"/>
    <g transform="translate(88 68) rotate(-14)"><circle r="12" fill="none" stroke="#D94A3A" stroke-width="2.4"/><circle r="8.5" fill="none" stroke="#D94A3A" stroke-width="1.2" stroke-dasharray="2 2"/>
      <path d="M-4 0l3 3 6-6" fill="none" stroke="#D94A3A" stroke-width="2.4"/></g>
    <path d="M60 24v62" fill="none" stroke-width="1.6"/><path d="M96 18v18l-4-3-4 3V19" fill="#FF6A4D" stroke-width="1.8"/>
    <path d="M12 28c12-3 26-3 40 1" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/></g></svg>`,
  // strom múdrosti (rovnaká kresba ako v appke) a tri kamienky s darčekmi pred ním
  strom: () => `<span class="akt-kr akt-strom">${typeof stromSvg === 'function' ? stromSvg({ stupen: 3, plody: 5, kos: 0, novy: -1, zem: 'tien' }) : ''}
    <svg class="akt-kamene" viewBox="0 0 120 30" aria-hidden="true"><g stroke="${AKT_INK}" stroke-width="2" stroke-linejoin="round">
    ${[[24, '#8ED67E'], [60, '#52B6FF'], [96, '#FF9AA8']].map(([x, c]) => `<ellipse cx="${x}" cy="24" rx="15" ry="5" fill="var(--sr-kamen,#D9D2C4)"/><path d="M${x - 9} 22.5c3-2 7-2.4 10-2.4" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/><circle cx="${x}" cy="13" r="6" fill="${c}"/><path d="M${x - 2.5} 11c1-1.4 2.6-2 4-1.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>`).join('')}</g></svg></span>`,
  // maliarsky stojan s obrázkom krajiny, paleta a štetec
  stojan: () => `<svg class="akt-kr" viewBox="0 0 120 110" aria-hidden="true"><g stroke="${AKT_INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="60" cy="104" rx="42" ry="4.5" fill="var(--dz-tien-zem,rgb(84 60 20 / .2))" stroke="none"/>
    <path d="M40 100l14-82M80 100L66 18M60 70v32" fill="none" stroke="#8F5A2C" stroke-width="5"/><path d="M40 100l14-82M80 100L66 18M60 70v32" fill="none" stroke="#C98A4E" stroke-width="2.6"/>
    <rect x="30" y="14" width="60" height="50" rx="3" fill="#FFFDF5"/><rect x="35" y="19" width="50" height="40" rx="2" fill="#BFE7FF" stroke-width="1.6"/>
    <circle cx="74" cy="29" r="6" fill="#FFC533" stroke-width="1.6"/><path d="M35 50c10-10 18-12 26-6 6-6 14-6 24 2v13H35z" fill="#6CC56F" stroke-width="1.6"/>
    <path d="M44 32c3-3 8-3 10 0 3 0 4 3 2 4H42c-2-1-1-4 2-4z" fill="#fff" stroke-width="1.4"/><path d="M52 52c2-4 6-4 8 0" fill="none" stroke="#3E9A47" stroke-width="1.4"/>
    <path d="M26 64h68" stroke="#8F5A2C" stroke-width="5"/><path d="M26 64h68" stroke="#E8B47A" stroke-width="2.4"/>
    <g transform="translate(90 84) rotate(-12)"><path d="M-16 0c0-9 10-14 20-12 9 2 12 10 8 16-3 4-8 2-10 6-3 5-18 2-18-10z" fill="#F3CB98"/>
      <circle cx="-8" cy="-4" r="3" fill="#FF6A4D" stroke-width="1.4"/><circle cx="0" cy="-8" r="3" fill="#52B6FF" stroke-width="1.4"/><circle cx="7" cy="-3" r="3" fill="#FFC533" stroke-width="1.4"/><circle cx="-7" cy="5" r="2.6" fill="#6CC56F" stroke-width="1.4"/></g>
    <path d="M22 96l18-22" fill="none" stroke="#9A5B2E" stroke-width="3.5"/><path d="M40 74l4-5" fill="none" stroke="#FF6A4D" stroke-width="5"/></g></svg>`,
};
const Aktualizacia = {
  el: null, casy: [],
  zaznam: v => AKTUALIZACIE[v] || null,
  skuska: () => typeof location !== 'undefined' && /[?&]aktualizacia\b/.test(location.search || ''),
  // vráti true, keď sa animácia naozaj spustila
  spusti(v = VERZIA_APPKY, o = {}) {
    const a = this.zaznam(v); if (!a || this.el || typeof document === 'undefined' || !document.body || !document.createElement) return false;
    const el = document.createElement('div');
    el.className = 'akt'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', a.nadpis + ', verzia ' + VERZIA_NAZOV);
    const listy = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg;--k:${i}"></i>`).join('');
    el.innerHTML = `<div class="akt-nebo" aria-hidden="true"><i class="akt-slnko"></i><i class="akt-mrak m1"></i><i class="akt-mrak m2"></i><i class="akt-mrak m3"></i>
        <svg class="akt-kopce" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 92C70 56 150 62 210 84s130 10 190-14V200H0z" fill="var(--sc-far)"/>
        <path d="M0 132C90 98 190 106 260 124s100 4 140-8V200H0z" fill="var(--sc-mid)"/><path d="M-4 160C80 132 300 128 404 156V204H-4z" fill="var(--sc-front)" stroke="${AKT_INK}" stroke-width="2.5"/></svg></div>
      <button class="akt-presk" data-akt="zavri">Preskočiť</button>
      <div class="akt-hore"><div class="akt-mudra"><span class="akt-veniec" aria-hidden="true">${listy}</span><span class="akt-mudra-in">${mudra('oslava')}</span></div>
        <h2 class="akt-nadpis">${esc(a.nadpis)}</h2><p class="akt-verzia">Verzia ${esc(VERZIA_NAZOV)}: pozri, čo je nové</p></div>
      <ul class="akt-veci">${a.veci.map((x, i) => `<li class="akt-vec" style="--i:${i}">${(AKT_KRESBY[x.k] || (() => ''))()}<p>${esc(x.t)}</p></li>`).join('')}</ul>
      <div class="akt-dole"><button class="btn akt-ok" data-akt="ok">Poďme na to${ikn('sipka', 'za')}</button></div>`;
    document.body.appendChild(el); this.el = el;
    if (o.tichy) el.classList.add('tichy');
    Zvuk.play('whoosh');
    const t = (ms, fn) => this.casy.push(setTimeout(fn, o.tichy ? 0 : ms));
    t(900, () => { Zvuk.play('hoot'); el.classList.add('f1'); });
    a.veci.forEach((_, i) => t(1900 + i * 900, () => { el.classList.add('f' + (i + 2)); Zvuk.play('pop'); }));
    t(1900 + a.veci.length * 900 + 300, () => { el.classList.add('hotovo'); const b = el.querySelector('.akt-ok'); if (b && b.focus) b.focus({ preventScroll: true }); });
    const kl = e => { if (e.key === 'Escape') this.zavri(); };
    this.kl = kl; document.addEventListener('keydown', kl);
    el.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('[data-akt]');
      if (b) { Zvuk.play('tap'); this.zavri(); return; }
      const v = e.target.closest('.akt-vec'); if (v) { v.classList.remove('tuk'); void v.offsetWidth; v.classList.add('tuk'); Zvuk.play('pop'); return; }
      const m = e.target.closest('.akt-mudra'); if (m && typeof Mudra === 'object') { Mudra.tukni(m); Zvuk.play('hoot'); }
    });
    return true;
  },
  zavri() {
    const el = this.el; if (!el) return;
    this.el = null; this.casy.forEach(clearTimeout); this.casy = [];
    if (this.kl) document.removeEventListener('keydown', this.kl);
    el.classList.add('pryc'); setTimeout(() => el.remove(), 450);
  },
};

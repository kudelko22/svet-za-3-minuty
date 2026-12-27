/* Svetom X, časť Stratený maják (veľká hra). V appke je len vstup a zavádzač, hra sama (priečinok majak/, vyše 200 kB) sa načíta až pri otvorení.
   Kým je Svetom X zapnutý, súbory sa potichu stiahnu do pamäte zariadenia, aby hra išla aj bez internetu.
   Obrazovka x-majak je len kotva: hra beží v okne #x-majak nad appkou, aby jej prekreslenie z cloudu nezmazalo rozohranú hádanku. */
const XMajak = {
  SUBORY: ['majak/majak.css', 'majak/logika.js', 'majak/kresby.js', 'majak/hadanky.js', 'majak/hra.js'], sl: null, str: null,
  tu: () => st.view === 'x-majak' && st.faza === 'appka' && !!document.getElementById('x-majak-kotva'),
  pridaj(f) { return new Promise((ok, zle) => { const css = /\.css$/.test(f), el = document.createElement(css ? 'link' : 'script'), u = `${f}?v=${VERZIA_APPKY}`; if (css) { el.rel = 'stylesheet'; el.href = u; } else el.src = u; el.onload = ok; el.onerror = () => { el.remove(); zle(new Error(f)); }; document.head.appendChild(el); }); },
  nacitaj() { return this.sl || (this.sl = (async () => { for (const f of this.SUBORY) if (!(this.mam || (this.mam = {}))[f]) { await this.pridaj(f); this.mam[f] = 1; } })().catch(e => { this.sl = null; throw e; })); },
  // po vykreslení kotvy; strážca zavrie hru, keď appka prejde inam (iné dieťa, brána, koniec X)
  otvor() {
    if (!this.str) { this.str = new MutationObserver(() => this.straz()); this.str.observe(document.body, { childList: true, subtree: false }); this.str.observe(main, { childList: true }); }
    setTimeout(async () => {
      if (!this.tu()) return this.straz(); if (!SvetomX.ma()) return;
      try { await this.nacitaj(); } catch (e) { const k = document.getElementById('x-majak-kotva'); if (k) k.innerHTML = `<div class="karta"><p class="tx">Hru treba raz načítať s internetom. Potom pôjde aj bez neho.</p><button class="btn" data-x="majak:znova">Skúsiť znova</button></div>`; return; }
      if (this.tu() && SvetomX.ma()) Majak.otvor(); else this.straz();
    }, 0);
  },
  straz() { if (typeof Majak !== 'undefined' && Majak.bezi && (!this.tu() || !SvetomX.ma())) Majak.zavri(); },
  vopred() { if (this.vop || !SvetomX.ma() || typeof fetch !== 'function') return; this.vop = 1; setTimeout(() => this.SUBORY.forEach(f => fetch(`${f}?v=${VERZIA_APPKY}`).catch(() => { this.vop = 0; })), 9000); },
  // malá kresba vstupu: maják na skale, oblaky a vzducholoď v pevných farbách
  kresba: () => `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="x-majak-vn" x2="0" y2="1"><stop stop-color="#3A2E8C"/><stop offset=".6" stop-color="#7A5AC8"/><stop offset="1" stop-color="#F2A58E"/></linearGradient><linearGradient id="x-majak-vl"><stop stop-color="#FFF0B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></linearGradient></defs>
    <rect width="360" height="170" fill="url(#x-majak-vn)"/>${[[26, 24], [70, 52], [118, 18], [160, 44], [330, 26], [300, 66], [22, 84], [206, 16]].map(([x, y], i) => i % 3 ? `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>` : mStar4(x, y, 5, '#FFE9A0')).join('')}
    <path d="M256 48L20 4V96Z" fill="url(#x-majak-vl)" transform="matrix(-1 0 0 1 512 0)" opacity=".5"/><path d="M256 48L30 14V104Z" fill="#FFE58A" opacity=".28"/><path d="M256 48L70 30V78Z" fill="#FFF3C4" opacity=".4"/>
    <g stroke="#1B1548" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M196 138Q204 122 224 120T290 120T322 138Q306 150 296 172H222Q212 150 196 138Z" fill="#8C7FD0"/><path d="M196 138Q204 122 224 120T290 120T322 138Q290 146 258 142T196 138Z" fill="#7CCB7A"/><path d="M238 122L245 62H267L274 122Q256 128 238 122Z" fill="#FFF6E8"/><path d="M243.500 78L242 92Q256 97 270 92L268.500 78Q256 82 243.500 78ZM240.500 106L239 119Q256 126 273 119L271.500 106Q256 111 240.500 106Z" fill="#F0705A"/><path d="M240 62H272V56H240Z" fill="#4A3FA0"/><path d="M246 56V40H266V56Z" fill="#FFE27A"/><path d="M242 40Q256 22 270 40Z" fill="#F0705A"/><path d="M256 29V22" /><path d="M251 118V110a5 5 0 0 1 10 0V118" fill="#4A3FA0"/></g>
    <g transform="translate(96 78)" stroke="#1B1548" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-46-10L-64-24V6L-46-4Z" fill="#FFC533"/><path d="M-48-8Q-30-36 8-34Q46-30 52-8Q44 16 6 18Q-32 18-48-8Z" fill="#FF8A75"/><path d="M-20-31Q-32-8-18 16M22-32Q36-8 20 17" fill="none"/><path d="M-20-31Q-6-35 8-34Q15-34 22-32Q36-8 20 17Q0 20-18 16Q-32-8-20-31Z" fill="#FFF0DC"/><path d="M-14 17L-10 30M16 17L12 30" fill="none"/><path d="M-16 30H18Q16 46 0 46T-16 30Z" fill="#B9793E"/></g>
    <g transform="translate(86 87) scale(.2)" stroke="#1B1548" stroke-width="7">${(c => c.telo + c.hlava)(mudraCasti('radost'))}</g>
    <path d="M86 109H110Q109 124 97 124T82 111Z" fill="#B9793E" stroke="#1B1548" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-6 172V148a20 20 0 0 1 34-10a22 22 0 0 1 40 2a18 18 0 0 1 32 6a16 16 0 0 1 28 6a16 16 0 0 1 26 2a22 22 0 0 1 40-2a24 24 0 0 1 44-4a20 20 0 0 1 38 0a20 20 0 0 1 36-2a22 22 0 0 1 40-4a20 20 0 0 1 20 10V172Z" fill="#FFF3EC"/><path d="M-6 172V160q16-8 34 0t42-2 40 4 44 2 50-4 50 2 50-4 62 0V172Z" fill="#E9D5F0"/></svg>`,
  html() {
    if (!SvetomX.ma()) return `<section class="x-majak-vstup zam">${SvetomX.zamok('Stratený maják', `<span class="x-majak-mini">${this.kresba()}</span>`)}</section>`;
    this.vopred(); const m = XVeci.daj().majak, n = [1, 2, 3, 4, 5, 6].filter(o => m.s[`o${o}-f`]).length, zac = Object.keys(m.s).length > 0;
    return `<section class="x-majak-vstup"><button type="button" data-x-otvor="majak" aria-label="Stratený maják, ${m.s.maj ? 'maják svieti' : `${n} zo 6 svetiel`}"><span class="x-majak-obr">${this.kresba()}</span><span class="x-majak-inf"><b>Stratený maják</b><span>${m.s.maj ? 'Maják svieti' : zac ? `${n} zo 6 svetiel` : 'Nájdi svetlo na šiestich ostrovoch'}</span></span><span class="hraj-v">${ikn('hraj')}</span></button></section>`;
  },
};
SvetomX.cast('majak', {
  prehlad: { por: 1, n: 'Stratený maják', p: 'Veľká hra: let vzducholoďou medzi šiestimi ostrovmi.', kresba: 'majak' }, // zástavka na mape v paneli rodiča
  html: { hry() { return XMajak.html(); } },
  obrazovka() {
    if (!SvetomX.ma()) return `<div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť na hry">${ikn('zavriet')}</button><h1 class="n0">Stratený maják</h1></div>${XMajak.html()}`;
    XMajak.otvor(); return `<div id="x-majak-kotva"><div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť na hry">${ikn('zavriet')}</button><h1 class="n0">Stratený maják</h1></div></div>`;
  },
  // Späť najprv v hre (hádanka, ostrov, mapa), až potom na zoznam hier
  spat() { return typeof Majak !== 'undefined' && Majak.bezi && Majak.spat() ? 'x-majak' : 'hry'; },
  klik(akcia) { if (akcia === 'znova') return render(); if (typeof Majak !== 'undefined') Majak.klik(akcia); },
  na: {
    zapnute() { XMajak.vopred(); }, vypnute() { XMajak.straz(); }, obrazovka() { XMajak.straz(); },
    veci() { if (typeof Majak !== 'undefined' && Majak.bezi) Majak.zmena(); },
  },
});

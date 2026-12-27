/* Svetom X, časť Moja sova (vzhľad sovy, farba mena, oblečenie postavičky). Patrí jej tento súbor, 79e-x-sova.css a mudra(), postavicka() v obrazky.js.
   Ukladá do XVeci: sova { perie, okuliare, klobuk, satka, bidlo, kostym }, meno, skin { oblek, hlava, ruka, pozadie }.
   Zmena: XVeci.oblec('sova', 'klobuk', 'cylinder', 's-klobuk-cylinder'); XVeci.oblec('meno', '', 'zlate', 'm-zlate'); XVeci.oblec('skin', 'hlava', 'koruna', 'o-hlava-koruna').
   Farba mena je CSS trieda .x-m-<id>. Oblečenie kreslí xSkinVrstva v ráme postavičky 120 × 130, vidia ho aj priatelia. */
const X_SKINY = { oblek: {}, hlava: {}, ruka: {}, pozadie: {} }; // { hlava: { koruna: a => '<path …/>' } }
const xSkinVrstva = (kde, id, a) => { const m = X_SKINY[kde], f = m && Object.prototype.hasOwnProperty.call(m, id) && m[id]; return f ? f(a) : ''; };
SvetomX.cast('sova', {
  prehlad: { por: 3, n: 'Moja sova', p: 'Farba peria, klobúky, okuliare a šatky pre Múdru.', kresba: 'sova' },
  html: {
    ja() { return ''; },      // pod preukazom na obrazovke Ja (vstup: data-x-otvor="sova")
    satnik(u) { return ''; }, // pod šatníkom postavičky; u = st.upravuje
  },
  obrazovka() { return `<div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť">${ikn('zavriet')}</button><h1 class="n0">Moja sova</h1></div>`; },
  spat: 'ja',
  klik(akcia, b, d) { /* data-x="sova:akcia" */ },
});
SvetomX.cast('meno', { prehlad: { por: 4, n: 'Meno a oblečenie', p: 'Zlaté, dúhové alebo vlastné farebné meno, nové oblečenie.', kresba: 'meno' } });

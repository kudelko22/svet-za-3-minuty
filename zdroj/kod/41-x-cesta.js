/* Svetom X, časť Cesta mesiaca (úlohy a príbeh pre všetkých, Pro cesta pre X). Patrí jej tento súbor, 79c-x-cesta.css a súbory 27-dedinka-cesta*.js, 62-dedinka-cesta.css, 62c-dedinka-cesta-noc.css.
   Úlohy pre všetkých ukladá do XCesta (hra/cesta), Pro zastávky do XVeci.pro { 'rrrr-mm': maska 15 bitov }. Doterajší postup detí v Dedinke (d.cesta) sa nemení.
   Keď začneš XCesta používať, nastav XCesta.zapnute = true (dovtedy sa dokument nečíta ani nezapisuje). */
SvetomX.cast('cesta', {
  prehlad: { por: 6, n: 'Pro cesta', p: 'Druhý chodník na Ceste mesiaca, 15 zastávok a kostým.', kresba: 'cesta' },
  html: {
    cesta(s) { return ''; },       // medzi hlavičkou a scénou cesty; s = Dedinka.cestaStav()
    cestaUlohy(s) { return ''; },  // nad úlohami týždňa
  },
  klik(akcia, b, d) { /* data-x="cesta:akcia" */ },
});

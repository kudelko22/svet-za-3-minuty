/* Svetom X, časť Dedinka (prémiové veci). Patrí jej tento súbor, 24x-dedinka-data.js (zoznam DED_VECI_X), 79d-x-dedinka.css a kresby v dedinkaKresby (obrazky.js).
   Kúpa, stavanie, batoh aj ukladanie fungujú samy, keď je vec v DED_VECI_X a má kresbu s tým istým kľúčom.
   Šuflík v stavaní ukáže skupinu „Svetom X“ (27-dedinka-stavanie.js), len čo DED_VECI_X nie je prázdny. */
SvetomX.cast('dedinka', {
  prehlad: { por: 5, n: 'Prémiová Dedinka', p: 'Hrad, kolotoč, vodopád a ďalšie veci do Dedinky.', kresba: 'dedinka' },
  html: { obchod() { return ''; } }, // riadok nad vecami v skupine Svetom X
  klik(akcia, b, d) { /* data-x="dedinka:akcia" */ },
});

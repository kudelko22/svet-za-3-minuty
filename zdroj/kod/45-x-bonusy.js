/* Svetom X, časť Bonusy do hier (prostredia a kostýmy, len vzhľad: žiadne hviezdy, rekordy ani ľahšia hra). Patrí jej tento súbor a 79g-x-bonusy.css.
   Zvolený vzhľad hry je vec zariadenia: S.set('x-bonus-<hra>-' + st.dietaId, id); získaný bonus XVeci.vezmi('b-<hra>-<id>'). Pri štarte hry over XVeci.mozem(). */
SvetomX.cast('bonusy', {
  prehlad: { por: 7, n: 'Kostýmy v hrách', p: 'Nočný let sovy, drak a jednorožec v Zvieromixe.', kresba: 'hry' },
  html: { hry() { return ''; } },
  klik(akcia, b, d) { /* data-x="bonusy:akcia" */ },
});

/* Svetom X, časť Ukážkové videá (šesť kreslených ukážok po 15 s). Patrí jej tento súbor a 79h-x-ukazky.css.
   Najviac jedna denne, nikdy počas čítania alebo hry, rodine s X nikdy. Deťom bez výzvy na nákup.
   na.obrazovka(view) sa zavolá po každom vykreslení obrazovky v appke; smie() už overí, že je pokoj. Videné: S.set('x-ukazka-den', key(new Date())). */
SvetomX.cast('ukazky', {
  smie() { return !SvetomX.ma() && st.faza === 'appka' && !st.flow && !st.hra && !st.auto && !st.ang && !st.misia && !document.querySelector('.oslava, .okruh-okno, .akt, .pm, .spr') && S.get('x-ukazka-den', '') !== key(new Date()); },
  na: { obrazovka(view) { /* if (view === 'domov' && this.smie()) this.hraj(…); */ } },
  html: { rodicX() { return ''; } }, // plné ukážky pre rodiča na stránke Svetom X
  klik(akcia, b, d) { /* data-x="ukazky:akcia" */ },
});

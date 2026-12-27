/* Svetom X, časť Prechod na X a načítacia animácia. Patrí jej tento súbor, 79i-x-prechod.css, zdroj/uvod-x.html a 79k-x-uvod.css.
   Prechod (asi 12 s): keď SvetomX.prechodCaka(), na najbližšej pokojnej obrazovke zavolaj hraj(); po dohratí aj preskočení SvetomX.prechodVidel().
   Kým hraj nie je hotové (null), stránka v paneli rodiča tlačidlo „Pozrieť premenu“ neukáže. */
SvetomX.cast('prechod', {
  hraj: null, // hraj() { … } celá animácia na obrazovku, dá sa preskočiť
  na: {
    zapnute() { /* rodina práve získala X (zadanie kódu alebo správa z iného zariadenia) */ },
    obrazovka(view) { /* if (this.hraj && view === 'domov' && SvetomX.prechodCaka()) this.hraj(); */ },
  },
  klik(akcia) { if (akcia === 'hraj' && this.hraj) this.hraj(); },
});

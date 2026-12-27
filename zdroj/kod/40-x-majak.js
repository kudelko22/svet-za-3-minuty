/* Svetom X, časť Stratený maják (veľká hra). Tento súbor a 79b-x-majak.css patria len tejto časti (zmluva.md).
   Hotové: vstup v zozname hier pod hlavnými hrami, prázdna obrazovka 'x-majak', miesto na postup XVeci.majak { kolo, kde, s: { kluc: 0 až 9 } }.
   Postup sa ukladá takto: XVeci.zmen(d => { d.majak.s['o1-hadanka2'] = 1; d.majak.kde = 'ostrov-1'; }); */
SvetomX.cast('majak', {
  prehlad: { por: 1, n: 'Stratený maják', p: 'Veľká hra: let vzducholoďou medzi šiestimi ostrovmi.', kresba: 'majak' }, // zástavka na mape v paneli rodiča
  html: {
    hry() { return ''; }, // vstup do hry; zamknutá: SvetomX.zamok('Stratený maják', kresba), otvorenie: data-x-otvor="majak"
  },
  obrazovka() { return `<div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť na hry">${ikn('zavriet')}</button><h1 class="n0">Stratený maják</h1></div>`; },
  spat: 'hry',
  klik(akcia, b, d) { /* tlačidlá data-x="majak:akcia" */ },
});

/* Svetom X, časť Bonusové témy. Patrí jej tento súbor, 79f-x-temy.css a 03w-x-obsah.js. Texty tém NIKDY do repozitára: vlastník ich nahrá zo súboru v admin.html.
   Téma je po stiahnutí obyčajná téma (data-start="x-…"), otvára sa, číta aj skúša rovnako ako ostatné. */
SvetomX.cast('temy', {
  prehlad: { por: 2, n: 'Bonusové témy', p: 'Nové témy s kresbami a kvízmi.', kresba: 'temy' },
  html: {
    temy() {
      const t = XObsah.temy(), otv = t.filter(x => XObsah.smie(x.id)), zam = t.length - otv.length; if (!t.length) return SvetomX.ma() ? '' : SvetomX.zamok('Bonusové témy');
      return `<section class="sec xt"><h2 class="n1 xt-n">Bonusové témy ${SvetomX.stitok()}</h2><div class="list">${otv.map(x => row(x)).join('')}</div>${zam ? SvetomX.zamok(otv.length ? 'Ďalšie bonusové témy' : 'Bonusové témy') : ''}</section>`;
    },
  },
});

/* Svetom X, časť Bonusové témy. Patrí jej tento súbor, 79f-x-temy.css a 03w-x-obsah.js. Texty tém NIKDY do repozitára: vlastník ich nahrá zo súboru v admin.html.
   Téma je po stiahnutí obyčajná téma (data-start="x-…"), otvára sa, číta aj skúša rovnako ako ostatné.
   V Témach je jeden vstup (pás nočnej oblohy s tromi obrázkami), všetky témy sú na vlastnej obrazovke x-temy. Hľadanie a Uložené v Témach ukážu aj bonusové.
   Bez X: jeden pokojný riadok, prebraté témy ostávajú. */
const XT = {
  sk: '', // vybraná oblasť na obrazovke x-temy ('' = všetky)
  otv: () => XObsah.temy().filter(t => XObsah.smie(t.id)),
  nove: () => XT.otv().filter(t => !st.done.includes(t.id)),
  // téma na dnes: neprebratá, každý deň iná; keď sú prebraté všetky, na zopakovanie
  dnes(n = 1) { const a = XT.nove(), z = a.length ? a : XT.otv(), od = z.length ? denCislo() % z.length : 0; return [...z.slice(od), ...z.slice(0, od)].slice(0, n); },
  pocet() { const t = XT.otv(), h = t.filter(x => st.done.includes(x.id)).length; return { n: t.length, h, text: h ? `Prebraté ${h} z ${t.length}` : `${t.length} ${t.length === 1 ? 'téma' : t.length < 5 ? 'témy' : 'tém'}` }; },
  obr: (t, i) => `<span class="thumb xt-o${i}" data-obr="${t.id}"></span>`,
  skupiny: () => SKUPINY.map(g => ({ g, t: XT.otv().filter(t => g.kat.includes(t.k)) })).filter(x => x.t.length),
  hlavicka: (g, n) => `<h2 class="n1 skup-h"><span class="ikb" style="background:${skFarba(g.id)}">${ikn(SK_IKN[g.id] || 'kompas')}</span>${g.nazov}<small class="cis">${n}</small></h2>`,
  zoznam: t => `<div class="dz-mriezka xt-mr">${t.map(x => row(x, true)).join('')}</div>`,
  // výsledky pod zoznamom Tém: hľadanie a Uložené
  najdene() {
    const q = bez(st.q.trim()); if (!q && st.kat !== 'fav') return [];
    return XT.otv().filter(t => q ? bez(t.t + ' ' + t.m).includes(q) : st.fav.includes(t.id));
  },
  obnov() {
    const z = document.getElementById('zoznam'); if (!z || !z.after) return;
    const t = XT.najdene(), h = t.length ? `<h2 class="n1 xt-n">Bonusové témy ${SvetomX.stitok()}</h2>${XT.zoznam(t)}` : ''; let el = document.getElementById('xt-najdene');
    if (!el && h) { el = document.createElement('section'); el.id = 'xt-najdene'; el.className = 'xt'; z.after(el); }
    if (el) { if (!h) el.remove(); else if (el._h !== h) { el.innerHTML = h; el._h = h; doplnObrazky(el); } }
    z.classList.toggle('xt-skry', !!h && !!z.querySelector('.empty')); // „takú tému nemáme“ neplatí, keď je medzi bonusovými
    const v = document.querySelector('.xt-vstup'); if (v) v.hidden = !!st.q.trim() || st.kat === 'fav';
  },
};
SvetomX.cast('temy', {
  prehlad: { por: 2, n: 'Bonusové témy', p: 'Nové témy s kresbami a kvízmi.', kresba: 'temy' },
  spat: 'temy',
  html: {
    temy() {
      const o = XT.otv(), ma = SvetomX.ma(); if (!o.length) return ma ? '' : SvetomX.zamok('Bonusové témy');
      if (!ma) return `<section class="sec xt xt-vstup"><h2 class="n1 xt-n">Bonusové témy ${SvetomX.stitok()}</h2>${XT.zoznam(o)}${SvetomX.zamok('Ďalšie bonusové témy')}</section>`;
      return `<button type="button" class="xt-vstup xt-pas" data-x-otvor="temy">${xNebo(360, 170, 11)}<span class="xt-vejar" aria-hidden="true">${XT.dnes(3).map(XT.obr).reverse().join('')}</span>
        <span class="xt-pt">${SvetomX.stitok()}<b>Bonusové témy</b><small>${XT.pocet().text}</small></span>${ikn('dalej', 'xt-sip')}</button>`;
    },
  },
  obrazovka() {
    const ma = SvetomX.ma(), sk = XT.skupiny(); if (!sk.some(x => x.g.id === XT.sk)) XT.sk = '';
    const hl = `<div class="hra-top"><button class="btn kruh dve" data-x-spat aria-label="Späť na Témy">${ikn('zavriet')}</button><h1 class="n0">Bonusové témy</h1></div>`;
    if (!sk.length) return `<div class="xt-st">${hl}${ma ? `<div class="empty">${owl('oops')}<span>Témy sa ešte sťahujú. Skúste to o chvíľu.</span></div>` : SvetomX.zamok('Bonusové témy')}</div>`;
    const [d] = XT.dnes(), p = XT.pocet(), nova = d && !st.done.includes(d.id), chip = (id, n, i) => `<button class="chip" data-x="temy:${id}" aria-pressed="${XT.sk === id}">${i}${n}</button>`;
    return `<div class="xt-st">${hl}
      ${ma && d ? `<section class="xt-hero">${xNebo(720, 300, 7, 40)}<button class="xt-hs" data-start="${d.id}" aria-label="${esc(d.t)}">${scene(d)}</button>
        <div class="xt-ht">${SvetomX.stitok(nova ? 'Téma na dnes' : 'Na zopakovanie')}<h2 class="n1">${esc(d.t)}</h2><div class="xt-hb"><button class="btn" data-start="${d.id}">${ikn('temy')}Čítať</button><button class="btn dve" data-auto-start="${d.id}">${ikn('auto')}Do auta</button></div>
          <div class="xt-post"><span class="pruh"><i style="width:${Math.round(p.h / p.n * 100)}%"></i></span><small class="cis">${p.text}</small></div></div></section>` : ''}
      <div class="chips xt-chips">${chip('', 'Všetky', ikn('kompas'))}${sk.map(x => chip(x.g.id, x.g.nazov, ikn(SK_IKN[x.g.id] || 'kompas'))).join('')}</div>
      ${sk.filter(x => !XT.sk || x.g.id === XT.sk).map(x => XT.hlavicka(x.g, x.t.length) + XT.zoznam(x.t)).join('')}
      ${ma ? '' : SvetomX.zamok('Ďalšie bonusové témy')}</div>`;
  },
  klik(akcia) { Zvuk.play('karta'); XT.sk = akcia; const y = window.scrollY; render(true); window.scrollTo(0, y); },
  na: {
    obrazovka(view) { if (view !== 'temy' && view !== 'x-temy') return; for (const el of document.querySelectorAll('.xt-vejar, .xt-mr')) if (el.querySelector('.thumb[data-obr]')) doplnObrazky(el); },
    zapnute() { XT.sk = ''; },
    tema(f) { if ((byId(f.id) || {}).x) { f.ina = false; if (!X_TEMA_HVIEZDY) f.dnesUz = false; } }, // vety o hviezdach na konci platia len pre bežné témy (a pre bonusové, len keď hviezdy dávajú)
  },
});
// Témy: po každom naplnení zoznamu (hľadanie, Uložené, oblasť) sa doplnia nájdené bonusové
{ const povodne = fillTemy; fillTemy = function () { povodne(); try { XT.obnov(); } catch (e) { SvetomX.chyba('temy', e); } }; }
// Režim do auta: po bonusovej téme pokračuje ďalšia neprebratá bonusová, potom bežné
{ const povodne = dalsiaTemaAuto; dalsiaTemaAuto = function (tid) { const t = byId(tid), n = t && t.x && SvetomX.ma() ? XT.nove().filter(x => x.id !== tid) : []; if (!n.length) return povodne(tid); const v = XT.otv(), i = v.findIndex(x => x.id === tid); return v.slice(i + 1).find(x => n.includes(x)) || n[0]; }; }

/* Svetom X (5.25): bonusové témy. Texty nie sú v appke ani v repozitári: sú v databáze (xobsah/b1…b20), číta ich len rodina s platným X
   a ostávajú v pamäti databázy v zariadení, takže fungujú aj bez internetu. Sťahuje ich 35-cloud-x.js, nahráva ich vlastník v admin.html.
     XObsah.temy()       všetky stiahnuté témy pre vek dieťaťa (rovnaký tvar ako v temy.js, navyše x: true a kr: kresba)
     XObsah.najdi(id)    téma podľa id (volá ju aj byId, takže téma, kvíz, chyby aj obľúbené fungujú bez zmeny)
     XObsah.smie(id)     smie ju dieťa otvoriť? S platným X každú, potom už len tie, ktoré prebralo.
   Bonusová téma nedáva hviezdy (X_TEMA_HVIEZDY; true = ako zopakovaná téma, najviac 4) a neráta sa do odznakov ani do počtu tém, aby X nebolo výhodou. */
const X_TEMA_HVIEZDY = false; // true = bonusové témy dávajú hviezdy ako zopakovaná téma (rozhodne vlastník)
// hviezdy za bonusovú tému: c správnych odpovedí, najviac 4, za tú istú tému raz za deň. Volá ju kvíz (dokonci, odhadZisku) aj Režim do auta.
const xTemaZisk = (c, dnesUz) => X_TEMA_HVIEZDY && !dnesUz ? Math.min(4, c + 1) : 0;
/*@kontrola začiatok: ten istý blok je v admin-x.js, zhodu stráži zdroj/test.js*/
const xKontrola = (() => {
  // kresba témy: len tvary a prechody farieb, žiadne skripty, udalosti, obrázky ani odkazy von
  const TAGY = 'g|path|circle|ellipse|rect|line|polyline|polygon|defs|linearGradient|radialGradient|stop|clipPath|use', ZNACKA = new RegExp('^</?(?:' + TAGY + ')(?:\\s+[a-zA-Z][a-zA-Z0-9-]*="[^"<>]*")*\\s*/?>$');
  const kresba = s => {
    if (typeof s !== 'string' || !s || s.length > 60000) return false;
    const zn = s.match(/<[^>]*>/g) || []; if (s.replace(/<[^>]*>/g, '').trim() || !zn.every(z => ZNACKA.test(z))) return false;
    return !/\son\w+=/i.test(s) && !/style="[^"]*(?:url|expression|@import)/i.test(s) && !/url\((?!#)/i.test(s) && !/href="(?!#)/i.test(s) && !/&#|javascript:/i.test(s);
  };
  const text = (t, max) => typeof t === 'string' && t.trim().length > 0 && t.length <= max && !/[<>]/.test(t);
  // vráti '' alebo dôvod, prečo téma nie je v poriadku
  const tema = (t, kategorie) => {
    if (!t || typeof t !== 'object') return 'nie je to téma';
    if (!/^x-[a-z0-9-]{2,26}$/.test(t.id || '')) return 'id má byť x- a malé písmená bez diakritiky';
    if (kategorie && !kategorie.includes(t.k)) return 'neznáma kategória ' + t.k;
    if (!text(t.t, 80)) return 'chýba názov (t)'; if (!text(t.m, 2000)) return 'chýba text (m)'; if (!text(t.s, 3000)) return 'chýba Do hĺbky (s)'; if (!text(t.p, 1000)) return 'chýba príklad (p)';
    if (!Array.isArray(t.o) || !t.o.length || t.o.length > 6 || !t.o.every(o => text(o, 300))) return 'zlé otázky na rozhovor (o)';
    if (!Array.isArray(t.r) || t.r.length > 6 || !t.r.every(r => /^[a-z0-9-]{2,30}$/.test(r))) return 'zlé súvisiace témy (r)';
    if (t.vek !== undefined && !['mladsi', 'starsi'].includes(t.vek)) return 'zlý vek';
    if (!Array.isArray(t.z) || t.z.length < 3 || t.z.length > 12) return 'treba 3 až 12 otázok (z)';
    for (const q of t.z) {
      if (!q || !text(q.q, 300) || !Array.isArray(q.a) || q.a.length < 2 || q.a.length > 4) return 'zlá otázka: ' + String(q && q.q).slice(0, 40);
      if (!q.a.every(a => Array.isArray(a) && a.length === 2 && typeof a[0] === 'string' && a[0].length <= 12 && !/[<>&"]/.test(a[0]) && text(a[1], 200))) return 'zlá odpoveď: ' + q.q.slice(0, 40);
      if (q.w !== undefined && !text(q.w, 400)) return 'zlé vysvetlenie: ' + q.q.slice(0, 40);
      if (q.h !== undefined && (!Array.isArray(q.h) || !q.h.length || q.h.length > 3 || !q.h.every(h => text(h, 200)))) return 'zlé ťažšie odpovede: ' + q.q.slice(0, 40);
      if (q.v !== undefined && q.v !== 's') return 'zlá značka veku otázky';
    }
    return kresba(t.kr) ? '' : 'chýba kresba (kr) alebo je v nej niečo nedovolené';
  };
  return { kresba, tema };
})();
/*@kontrola koniec*/
const XObsah = {
  baliky: {}, _id: {}, // { b1: [témy] }
  // text balíka z databázy; pokazená téma sa vynechá, ostatné fungujú
  prijmi(balik, text) {
    let z = []; try { z = JSON.parse(text); } catch (e) { z = []; }
    const kat = Object.keys(KAT); this.baliky[balik] = (Array.isArray(z) ? z : []).filter(t => !xKontrola.tema(t, kat)).map(t => ({ ...t, x: true })); this.index();
  },
  index() { this._id = {}; for (const b of Object.keys(this.baliky).sort()) for (const t of this.baliky[b]) if (!this._id[t.id]) this._id[t.id] = t; },
  zabudni() { this.baliky = {}; this._id = {}; },
  vsetky() { return Object.values(this._id); },
  temy() { return this.vsetky().filter(preVek); },
  najdi(id) { return Object.prototype.hasOwnProperty.call(this._id, id) ? this._id[id] : undefined; },
  smie(id) { return !!this.najdi(id) && (SvetomX.ma() || st.done.includes(id)); },
  obrazok(t) { const c = xKontrola.kresba(t.kr) ? t.kr : ''; return `<svg viewBox="2 2 316 176" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Obrázok: ${esc(t.t)}"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`; },
};

/* Svetom X, časť Ukážky (šesť kreslených filmov po 15 s). V appke sú len pravidlá, kedy sa ukážka smie pustiť, zavádzač a časť v paneli rodiča;
   prehrávač, kresby a zvuky (priečinok ukazky/) sa načítajú až pri prehratí, pri štarte sa nič nekreslí.
   Dieťa: najviac šesť denne (NA_DEN) s odstupom aspoň 3 minúty (ODSTUP), len po návrate na Domov z inej obrazovky, nikdy v prvý deň na zariadení ani hneď po spustení, nikdy s X.
   Výnimka (pokyn vlastníka 1. 1. 2027): po aktualizácii appky sa jeden film ukáže hneď pri prvom otvorení na Domove, raz na zariadenie a verziu, až keď sa zavrie okno Čo je nové. Ráta sa do denného počtu.
   Vidí len film, bez ceny, výzvy a odkazu. Rodič si v paneli pustí ktorúkoľvek kedykoľvek (deťom sa tým nič nezapíše) a môže ich deťom vypnúť. */
const XUkazky = {
  SUBORY: ['ukazky/ukazky.css', 'ukazky/prehravac.js', 'ukazky/filmy.js', 'ukazky/filmy-2.js'],
  ZOZNAM: [['majak', 'Stratený maják'], ['sova', 'Premena sovy'], ['dedinka', 'Dedinka rastie'], ['cesta', 'Pro cesta mesiaca'], ['temy', 'Nové témy'], ['rodina', 'Celá rodina']],
  NA_DEN: 6, ODSTUP: 3 * 60000, // koľko filmov denne na dieťa a najmenej koľko času medzi nimi
  PO_STARTE: 60000, POKOJ: 2500, POKOJ_AKT: 700, // ako dlho po spustení appky nič a koľko ticha (bez dotyku) treba na Domove; po aktualizácii stačí menej
  inde: false, start: Date.now(), dotyk: 0, cas: null, sl: null, mam: {}, chyba: '', nacitava: '',
  // ---------- pravidlá pre dieťa ----------
  vypnute: () => S.get('x-ukazky-vyp', false) === true, // vypínač rodiča platí v tomto zariadení
  kluc: () => 'x-ukazka-' + st.dietaId, // { od: prvý deň dieťaťa na zariadení, den: kedy naposledy, kolko: koľko v ten deň, cas: čas posledného, n: koľko už videlo }
  // film po aktualizácii: verzia, pri ktorej už bol. Nové zariadenie (ešte nevidelo žiadnu verziu) začína na terajšej, takže ho nedostane.
  zacni() { if (S.get('x-ukazka-verzia', null) === null) S.set('x-ukazka-verzia', S.get('videl-verziu', 0) || VERZIA_APPKY); },
  poAktualizacii: () => S.get('x-ukazka-verzia', VERZIA_APPKY) < VERZIA_APPKY && Novinky.bolo === true,
  ticho(teraz = Date.now()) { return teraz - this.dotyk >= (this.poAktualizacii() ? this.POKOJ_AKT : this.POKOJ); },
  stav() { const v = S.get(this.kluc(), null); return v && typeof v === 'object' ? v : {}; },
  dnesEste(teraz = Date.now()) { // má dieťa na dnes ešte film a ubehol odstup od posledného?
    const s = this.stav(); if (s.den !== key(new Date(teraz))) return true;
    const od = teraz - (s.cas || 0); return (s.kolko || 1) < this.NA_DEN && !(od >= 0 && od < this.ODSTUP);
  },
  pokoj() {
    return st.faza === 'appka' && st.view === 'domov' && !!st.dietaId && !st.flow && !st.hra && !st.auto && !st.ang && !st.misia && !Sprievodca.el && !Novinky.caka && !RodicVyzva.caka && !Prechod.bezi && !Hlas.hovori && !(DedStav && DedStav.zap)
      && !document.hidden && !document.getElementById('uvod') && !Spat.okno() && !document.querySelector('.x-ukazky:not(.pryc), .uvod, .spr, .novinky, .akt, .pm, .ud') && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  },
  smie(teraz = Date.now()) {
    if (SvetomX.ma() || !st.dietaId || this.vypnute()) return false; if (this.poAktualizacii()) return this.pokoj(); const s = this.stav(), dnes = key(new Date(teraz));
    return !!s.od && s.od !== dnes && this.dnesEste(teraz) && this.inde && teraz - this.start > this.PO_STARTE && this.pokoj();
  },
  // ktorá je na rade: dokola všetkých šesť, súrodenci začínajú inou
  naRade() { let z = 0; for (const c of String(st.dietaId)) z = (z * 31 + c.charCodeAt(0)) % 997; return this.ZOZNAM[(z + (this.stav().n || 0)) % this.ZOZNAM.length][0]; },
  domov() { // po každom vykreslení obrazovky
    if (st.view !== 'domov') { this.inde = true; this.zrusCakanie(); return; }
    if (SvetomX.ma() || !st.dietaId) return;
    const s = this.stav(), akt = S.get('x-ukazka-verzia', VERZIA_APPKY) < VERZIA_APPKY; if (!s.od) { S.set(this.kluc(), { ...s, od: key(new Date()) }); if (!akt) return; }
    if ((akt || this.inde && this.dnesEste()) && !this.cas && !this.vypnute()) this.cakaj(0);
  },
  zrusCakanie() { clearTimeout(this.cas); this.cas = null; },
  cakaj(n) {
    this.zrusCakanie(); if (n > 90) return;
    this.cas = setTimeout(async () => {
      this.cas = null; if (st.view !== 'domov' || st.faza !== 'appka') return;
      if (!this.smie() || !this.ticho()) return this.cakaj(n + 1);
      const id = this.naRade(); try { await this.nacitaj(id); } catch (e) { return; } // bez internetu sa nič neukáže a deň sa nezapíše
      if (!this.smie() || !this.ticho()) return this.cakaj(n + 1);
      const v = await this.pusti(id, true).catch(e => SvetomX.chyba('ukazky', e)); if (v === 'nesmie') this.cakaj(n + 1); // dieťa medzitým niečo začalo, skúsi sa to neskôr
    }, 1000);
  },
  // ---------- prehratie ----------
  nacitaj(id) {
    return this.sl || (this.sl = (async () => {
      const f = id === 'majak' ? ['majak/logika.js', 'majak/kresby.js'] : []; // skutočné kresby hry; hra ich potom už nenačíta druhý raz
      if (f.length && XMajak.sl) await XMajak.sl.catch(() => {}); // hra sa práve načítava
      for (const x of f) { const m = XMajak.mam || (XMajak.mam = {}); if (!m[x]) { await XMajak.pridaj(x); m[x] = 1; } }
      for (const x of this.SUBORY) if (!this.mam[x]) { await XMajak.pridaj(x); this.mam[x] = 1; }
    })().finally(() => { this.sl = null; }));
  },
  async pusti(id, dieta) {
    const od = Date.now(), tl = dieta ? null : document.querySelector(`[data-x="ukazky:hraj"][data-id="${id}"]`); // kreslenie na pomalom telefóne chvíľu trvá: rodič vidí zlatý okraj, dieťa nič
    const zapis = () => { this.inde = false; S.set('x-ukazka-verzia', VERZIA_APPKY); const s = this.stav(), den = key(new Date()); S.set(this.kluc(), { ...s, den, kolko: s.den === den ? (s.kolko || 1) + 1 : 1, cas: Date.now(), n: (s.n || 0) + 1 }); };
    return XFilm.hraj(id, { nazov: this.ZOZNAM.find(x => x[0] === id)[1], smie: () => !dieta || (this.smie() && this.dotyk < od), zaciatok: dieta ? zapis : () => { if (tl) tl.removeAttribute('aria-busy'); }, este: dieta ? () => !SvetomX.ma() && st.faza === 'appka' && st.view === 'domov' && !st.flow && !st.hra : () => st.faza === 'rodicX' });
  },
  async rodicPusti(id) {
    if (this.nacitava) return; Zvuk.play('tap'); this.nacitava = id; { const b = document.querySelector(`[data-x="ukazky:hraj"][data-id="${id}"]`); if (b) b.setAttribute('aria-busy', 'true'); } this.chyba = '';
    try { await this.nacitaj(id); await this.pusti(id, false); } catch (e) { SvetomX.chyba('ukazky', e); this.chyba = 'Ukážku treba prvý raz načítať s internetom.'; }
    this.nacitava = ''; if (this.chyba && st.faza === 'rodicX') renderTicho();
  },
  // ---------- panel rodiča: šesť okien vesmírnej lode ----------
  okno(id) {
    const v = id === 'rodina' ? `<svg viewBox="0 0 160 130" aria-hidden="true">${[['drak', 4, 34, '#F2C14E', 'dlhe'], ['pirat', 52, 24, '#2B2240', 'kratke'], ['astronaut', 100, 34, '#B5713C', 'jezko']].map(([o, x, y, f, vl]) => postavicka({ vlasy: vl, farbaVlasov: f, koza: '#F6C9A0', oci: 'bodky', usta: 'usmev', tricko: '#4C7DFF', x: { oblek: o, hlava: o } }).replace('<svg ', `<svg x="${x}" y="${y}" width="58" height="63" `)).join('')}</svg>` : XKresby.ostrov(id);
    return `<span class="x-ukazky-okno"><span>${v}</span></span>`;
  },
  html() {
    const vyp = this.vypnute(), ma = SvetomX.ma();
    return `<section class="x-ukazky-rodic" aria-labelledby="x-ukazky-n"><h2 class="xr-n2" id="x-ukazky-n">Šesť krátkych filmov</h2>
      <ul>${this.ZOZNAM.map(([id, n]) => `<li><button type="button" data-x="ukazky:hraj" data-id="${id}" aria-label="Pustiť film ${esc(n)}, 15 sekúnd">${this.okno(id)}<b>${esc(n)}</b></button></li>`).join('')}</ul>
      ${this.chyba ? `<p class="x-ukazky-info" role="alert">${esc(this.chyba)}</p>` : ''}
      ${ma ? '<p class="x-ukazky-info">Deťom sa s aktívnym Svetom X neukazujú.</p>' : `<div class="x-ukazky-vyp"><p><b>Ukazovať deťom</b><small>Najviac šesť krátkych filmov denne, jeden aj hneď po novej verzii appky. Nikdy pri čítaní, kvíze ani hre. Bez ceny a bez výzvy na nákup. Voľba platí v tomto zariadení.</small></p>${rdPrep(!vyp, 'data-x="ukazky:deti"', 'Ukazovať filmy deťom')}</div>`}</section>`;
  },
};
XUkazky.zacni(); // skôr, než okno Čo je nové zapíše novú verziu
SvetomX.cast('ukazky', {
  smie: () => XUkazky.smie(),
  hraj: id => XUkazky.rodicPusti(id),
  html: { rodicX() { return XUkazky.html(); } },
  klik(akcia, b, d) { if (akcia === 'hraj') XUkazky.rodicPusti(d.id); else if (akcia === 'deti') { S.set('x-ukazky-vyp', !XUkazky.vypnute()); Zvuk.play('tap'); renderTicho(); } },
  na: {
    obrazovka() { XUkazky.domov(); }, tema() { XUkazky.inde = true; },
    zapnute() { XUkazky.zrusCakanie(); if (typeof XFilm !== 'undefined') XFilm.over(); },
  },
});
if (typeof addEventListener === 'function') for (const t of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(t, () => { XUkazky.dotyk = Date.now(); }, { capture: true, passive: true });

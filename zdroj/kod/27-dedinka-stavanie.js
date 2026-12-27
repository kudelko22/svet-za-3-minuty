/* 5.1 Moja dedinka: režim stavania na pevných miestach, obchod, batoh, prispôsobenie (farby a tvary) a nábytok v izbe hlavného domu.
   Dáta a pravidlá: 25-dedinka-data.js (Dedinka), scéna a izba: 26-dedinka-scena.js (volá háčiky DedStav.*), štýly: 62-dedinka-stavanie.css.
   Tok: Stavať → šuflík (dole, na šírku na boku) s jedným radom skupín (Batoh, Domčeky…) → vybrať vec (pásik ukáže cenu a koľko ostane)
   → ťuk na žlté miesto, alebo vec potiahnuť z pásu do dedinky (prichytí sa k najbližšiemu miestu) → vec dopadne. Ťuk na položenú vec ju zdvihne
   (ťuk na žlté miesto alebo ťahanie prstom ju presunie), dá sa Otočiť, Uschovať, Predať a meniť farby a tvary (zadarmo). Späť vráti posledný krok, nákup do 10 s aj
   s hviezdami. Ťuk tesne po posunutí scény sa nepočíta (dieťa len posúvalo). Hotovo zavrie stavanie. */

// skupiny obchodu (stromy a kvety spolu); ob = vec, ktorej kresba je ikonou skupiny
const DST_SKUPINY = [
  { id: 'domcek', n: 'Domčeky', sk: ['domcek'], ob: 'chalupka' }, { id: 'strom', n: 'Stromy a kvety', kr: 'Stromy', sk: ['strom', 'kvety'], ob: 'jablon' }, { id: 'plot', n: 'Ploty a cesty', kr: 'Ploty', sk: ['plot'], ob: 'plot' },
  { id: 'zviera', n: 'Zvieratká', sk: ['zviera'], ob: 'macka' }, { id: 'ozdoba', n: 'Ozdoby', sk: ['ozdoba'], ob: 'vetrnik' }, { id: 'nabytok', n: 'Nábytok', sk: ['nabytok'], ob: 'postel' },
];
// stupeň stromu múdrosti, od ktorého sa vec dá kúpiť (drahšie veci prídu, keď strom rastie; nič sa neminie ani nestratí)
const dstStupen = v => v.cena <= 60 ? 0 : v.cena <= 150 ? 1 : v.cena <= 300 ? 2 : v.cena <= 500 ? 3 : 4;
// miesta v izbe (súradnice izby 800 × 480): [x, päta y, mierka, 'p' podlaha alebo 's' stena]; na stenu ide len obraz
const DST_IZBA = { s1: [180, 352, 1.7, 'p'], s2: [292, 352, 1.7, 'p'], s3: [404, 352, 1.7, 'p'], s4: [516, 352, 1.7, 'p'],
  s5: [245, 452, 2.1, 'p'], s6: [500, 456, 2.1, 'p'], s7: [222, 196, 2.2, 's'], s8: [557, 198, 2.2, 's'] };
const DST_NA_STENU = new Set(['obraz', 'kukucka']); // 5.17: kukučkové hodiny visia, na podlahe vyzerali zle (skôr položené ostanú, kde sú)
// mená volieb a ich hodnôt pre šuflík (farby sa ukazujú ako krúžky)
const DST_VOLBA_N = { 'farby.stena': 'Stena', 'farby.strecha': 'Strecha', 'farby.dvere': 'Dvere', okna: 'Okná', komin: 'Komín', sezona: 'Ročné obdobie', plod: 'Plody', farba: 'Farba', material: 'Materiál' };
const DST_HODNOTA_N = { stvorec: 'Štvorcové', okruhle: 'Okrúhle', oblukove: 'Oblúkové', maly: 'Malý', siroky: 'Široký', ziadny: 'Žiadny', jar: 'Jar', leto: 'Leto', jesen: 'Jeseň', zima: 'Zima',
  biely: 'Biely', drevo: 'Drevo', kamen: 'Kameň', zelezo: 'Železo', tehla: 'Tehla' };
const DST_FARBA_VAR = { drevo: '--dv-drevo', 'drevo-d': '--dv-drevo-d', ruzova: '--dv-ruzova', kamen: '--dv-kamen', biela: '--dv-biela', krem: '--dv-krem', sneh: '--dv-sneh' };
const dstFarba = h => /^(coral|sun|teal|sky|violet|leaf)(-[ld])?$/.test(h) || h === 'card' ? `var(--${h})` : DST_FARBA_VAR[h] && h !== 'kamen' && h !== 'drevo' ? `var(${DST_FARBA_VAR[h]})` : null;

Object.assign(IKN, {
  vratit: '<path d="M9 6.5 4.5 11 9 15.5" stroke-width="2.6"/><path d="M5 11h9a5 5 0 0 1 0 10h-2.5" stroke-width="2.6"/>',
  menu: '<path d="M5 7h14M5 12h14M5 17h14" stroke-width="2.6"/>',
  stavat: '<path d="M13.5 10.5 5 19a1.8 1.8 0 0 0 2.5 2.5l8.5-8.5z" fill="var(--sun-d)"/><path d="M10.5 6.2 14.6 3l6.4 6.4-3.2 4.1z" fill="var(--sky)"/>',
  batoh: '<path d="M6 10a6 6 0 0 1 12 0v8.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="var(--coral)"/><path d="M9.5 6.2V5a2.5 2.5 0 0 1 5 0v1.2"/><path d="M9 14h6v3.2H9z" fill="var(--sun)"/>',
  obchod: '<path d="M4.5 11v9h15v-9" fill="var(--card)"/><path d="M3 11 5 4h14l2 7z" fill="var(--coral)"/><path d="M9 4 8 11M15 4l1 7"/><path d="M9.5 20v-5h5v5" fill="var(--sky-l)"/>',
  posun: '<path d="M12 3.5v17M3.5 12h17M9.3 6.2 12 3.5l2.7 2.7M9.3 17.8l2.7 2.7 2.7-2.7M6.2 9.3 3.5 12l2.7 2.7M17.8 9.3l2.7 2.7-2.7 2.7" stroke-width="2.3"/>',
  otoc: '<path d="M12 3v18" stroke-dasharray="2 3"/><path d="M9.5 6.5v12h-6z" fill="var(--sky)"/><path d="M14.5 6.5v12h6z" fill="var(--card)"/>',
  uschovat: '<path d="M4.5 10h15v8.5A1.5 1.5 0 0 1 18 20H6a1.5 1.5 0 0 1-1.5-1.5z" fill="var(--teal)"/><path d="M3.5 5.5h17V10h-17z" fill="var(--teal-l)"/><path d="M10 13.5h4"/>',
  predat: '<circle cx="12" cy="12" r="8.5" fill="var(--sun)"/><path d="M12 7.3l1.4 2.9 3.1.4-2.3 2.1.6 3.1-2.8-1.6-2.8 1.6.6-3.1-2.3-2.1 3.1-.4z" fill="var(--card)" stroke-width="1.4"/>',
});

var DedStav = { // var: render() sa volá aj skôr, než sa tento súbor načíta
  zap: false, sk: 'domcek', skObchod: 'domcek', vyber: null, oznac: null, posun: false, istota: null, spat: [], novy: null, otocene: null, kde: '',
  tah: null, _skrol: 0, _tahKoniec: 0, _bublina: null, _m: null,
  izba: () => st.view === 'izba',
  miesto: null, // 5.4: ťuknuté voľné miesto, pre ktoré šuflík ukazuje, čo sa sem zmestí (ťuk na vec ju tu hneď postaví)
  reset() { this.vyber = null; this.oznac = null; this.posun = false; this.istota = null; this.miesto = null; },
  vBatohu() { const b = Dedinka.batoh(); return Object.keys(b).filter(id => this.patriSem(id)); },
  zacni() { this.zap = true; this.reset(); this.spat = []; this.sk = this.vBatohu().length ? 'batoh' : this.skObchod; Zvuk.hraj('karta'); Render.nova = true; render(); },
  hotovo() { this.zap = false; this.reset(); this.spat = []; Zvuk.hraj('ok'); Render.nova = true; render(); },
  // vec patrí do práve otvoreného miesta: nábytok do izby, ostatné von
  kam() { return this.izba() ? 'svetlé miesto' : 'záhon s kvietkami'; }, // ako sa volá miesto, kam sa dá položiť
  patriSem(id) { const v = DED_VEC[id]; return !!v && (v.sk === 'nabytok') === this.izba(); },
  odomknute(v) { return stromStupen() >= dstStupen(v); },
  // vybraná vec (z batohu, z obchodu, alebo položená vec, ktorá sa práve presúva)
  aktivId() { if (this.vyber) return this.vyber.id; const v = this.posun && this.oznac && Dedinka.vec(this.oznac); return v ? v[0] : null; },
  mozeNa(id, kl, okrem) {
    const v = DED_VEC[id], d = Dedinka.ziskaj(); if (!v || !d) return false;
    if (DED_SLOT.test(kl)) return v.sk === 'nabytok' && !!DST_IZBA[kl] && DST_NA_STENU.has(id) === (DST_IZBA[kl][3] === 's') && (!d.izba[kl] || kl === okrem);
    if (v.sirka === 2 && /c4$/.test(kl)) return false; // široká vec by preskočila cestu
    return Dedinka.mozeNa(id, kl, okrem);
  },
  // 5.16: pri ťuknutí v stavaní sa nekreslí celá dedinka (na pomalom telefóne pol sekundy), vymenia sa len kusy, ktoré sa zmenili, a šuflík
  prekresli() {
    const po = id => typeof document.getElementById === 'function' ? document.getElementById(id) : null, kr = po('ds-kraj'), ve = po('ds-veci'), suf = po('dst-suflik'), hore = suf && suf.parentNode && suf.parentNode.querySelector('.dst-hore');
    if (st.view !== 'dedinka' || !this.zap || Render.nova || !kr || !ve || !ve._p || !kr._h || !hore || ve.children.length !== ve._p.length) return render();
    const h = DedScena.krajinaTrv(); if (h !== kr._h) { kr.innerHTML = DedScena.bezOzdob(h); kr._h = h; }
    DedScena.veci(true); const nove = DedScena._pole, mam = new Map(); ve._p.forEach((x, i) => { const n = ve.children[i]; if (mam.has(x)) mam.get(x).push(n); else mam.set(x, [n]); });
    const uzly = nove.map(x => { const n = mam.get(x); return n && n.length ? n.shift() : null; }), chyba = nove.filter((x, i) => !uzly[i]), t = document.createElement('div');
    t.innerHTML = '<svg>' + chyba.join('') + '</svg>'; const cerstve = [...t.firstElementChild.children]; let c = 0; const vsetky = uzly.map(n => n || cerstve[c++]);
    mam.forEach(l => l.forEach(n => n.remove())); vsetky.forEach((n, i) => { if (ve.children[i] !== n) ve.insertBefore(n, ve.children[i] || null); }); ve._p = nove;
    t.innerHTML = this.hore('Stavanie') + this.suflik();
    [[hore, t.children[0]], [suf, t.children[1]]].forEach(([s, n]) => { s.className = n.className; s.setAttribute('aria-label', n.getAttribute('aria-label') || ''); morph(s, n, true); });
    this.po();
  },
  krok(k) { this.spat.push(k); if (this.spat.length > 40) this.spat.shift(); },

  // ---------- ťuknutia v scéne (vráti true, ak ich spracovalo stavanie) ----------
  klik(el) {
    const d = el.dataset.ded || '';
    if (!this.zap) { if (d.startsWith('vec:')) { if (!XDed.tukIzba(d.slice(4), el)) { Zvuk.hraj('pop'); DedScena.tras(el); } return true; } return false; }
    if (Date.now() - this._skrol < 220 || Date.now() - this._tahKoniec < 400) return true; // ťuk hneď po posúvaní scény alebo po ťahaní nič nepoloží
    if (d.startsWith('miesto:')) { this.naMiesto(d.slice(7), el); return true; }
    const bl = d !== 'vec:' + this.oznac && this.blizko(26); if (bl) { this.naMiesto(bl.dataset.ded.slice(7), bl); return true; }
    if (d.startsWith('vec:')) { this.naVec(d.slice(4), el); return true; }
    if (d.startsWith('zam:')) { Zvuk.hraj('zamok'); DedScena.tras(el); toast('Zem sa odomkne, keď strom vyrastie.'); return true; }
    if (d === 'dom') return false; // do izby sa dá ísť aj pri stavaní (stavanie ostane zapnuté)
    if (this.vyber || this.oznac) { Zvuk.hraj('tap'); this.reset(); this.prekresli(); }
    return true; // hry a strom sa pri stavaní nespúšťajú
  },
  // 5.16: malý prst sa netrafí presne: s vecou v ruke platí ťuk aj kúsok vedľa záhona (vráti najbližšie, najviac r bodov)
  _xy: null,
  blizko(r) {
    if (!this._xy || !this.aktivId() || !document.querySelectorAll) return null; let n = null, m = r;
    document.querySelectorAll('#ds-scena .dst-ok').forEach(g => { const e = g.querySelector('.dst-el'); if (!e) return; const q = e.getBoundingClientRect(), dx = Math.max(q.left - this._xy[0], 0, this._xy[0] - q.right), dy = Math.max(q.top - this._xy[1], 0, this._xy[1] - q.bottom), v = Math.hypot(dx, dy); if (v < m) { m = v; n = g; } });
    return n;
  },
  naMiesto(kl, el) {
    const id = this.aktivId(), izba = DED_SLOT.test(kl);
    // nič vybrané: ťuk na voľné miesto otvorí výber vecí, ktoré sa sem zmestia (najprv batoh, inak domčeky / nábytok)
    if (!id) {
      this.reset(); this.miesto = kl; const kupi = v => !v.nekupne && this.mozeNa(v.id, kl) && this.odomknute(v) && (v.viac || !Dedinka.vlastni(v.id)) && Dedinka.mesec() >= v.cena;
      if (this.sk === 'x' && SvetomX.ma() && DED_VECI_X.some(kupi)) { /* 5.25: dieťa si práve prezerá prémiové veci, ostane pri nich */ }
      else if (this.vBatohu().some(v => this.mozeNa(v, kl))) this.sk = 'batoh'; // najprv to, čo už má
      else { const sk = (izba ? [DST_SKUPINY[5]] : DST_SKUPINY.slice(0, 5)), aj = g => DED_VECI.some(v => g.sk.includes(v.sk) && kupi(v)), dnes = sk.find(g => g.id === this.sk);
        this.sk = (dnes && aj(dnes) ? dnes : sk.find(aj) || sk[0]).id; } // skupina, v ktorej si dieťa naozaj môže niečo kúpiť
      Zvuk.hraj('pop'); this.prekresli(); return;
    }
    if (!this.mozeNa(id, kl, this.posun ? this.oznac : null)) {
      Zvuk.hraj('bad'); DedScena.tras(el);
      toast(izba ? (DST_NA_STENU.has(id) ? 'Toto patrí na stenu.' : 'Na stenu patria obrazy a hodiny.') : DED_VEC[id].sirka === 2 ? 'Treba dve miesta vedľa seba.' : 'Sem sa to nezmestí.');
      return;
    }
    if (this.posun) {
      const z = this.oznac, r = izba ? Dedinka.presunIzba(z, kl) : Dedinka.presun(z, kl); if (!r.ok) return;
      this.krok({ t: 'presun', z, na: kl }); this.posun = false; this.oznac = kl; this.novy = kl; Zvuk.hraj('pop'); this.prekresli(); return;
    }
    const { z } = this.vyber;
    if (z === 'obchod') {
      const k = Dedinka.kup(id); if (!k.ok) { this.chyba(k); return; }
      const p = izba ? Dedinka.polozIzba(id, kl) : Dedinka.poloz(id, kl); if (!p.ok) { Dedinka.vratKupu(id); this.chyba(p); return; }
      this.krok({ t: 'kup', id, kl, cas: Date.now() }); Zvuk.hraj('coin'); this._bublina = { kl, n: DED_VEC[id].cena };
    } else {
      const p = izba ? Dedinka.polozIzba(id, kl) : Dedinka.poloz(id, kl); if (!p.ok) { this.chyba(p); return; }
      this.krok({ t: 'poloz', id, kl });
    }
    setTimeout(() => Zvuk.hraj('pop'), 260);
    this.vyber = null; this.oznac = kl; this.novy = kl; this.prekresli();
  },
  naVec(kl, el) {
    if (this.vyber) { Zvuk.hraj('bad'); DedScena.tras(el); toast('Tu už niečo stojí. Skús inde.'); return; }
    // ťuk na vec ju zdvihne (žlté miesta ukážu, kam sa dá presunúť); druhý ťuk na ňu ju pustí
    Zvuk.hraj('tap'); if (this.oznac === kl && this.posun) this.reset(); else { this.oznac = kl; this.posun = true; this.istota = null; } this.prekresli();
  },
  chyba(r) {
    Zvuk.hraj('bad');
    toast({ 'malo-hviezd': r.chyba_hviezd ? chybaHviezd(r.chyba_hviezd) : 'Na toto ti ešte chýbajú hviezdy. Získaš ich za tému dňa.', 'uz-mam': 'Túto vec už máš.', 'plny-batoh': 'Batoh je plný.', plno: 'Dedinka je plná.',
      darovane: 'Darček sa nepredáva, dá sa uschovať do batohu.', obsadene: 'Toto miesto je obsadené.' }[r.chyba] || 'Teraz to nejde.');
  },

  // ---------- tlačidlá šuflíka a hornej lišty ----------
  akcia(el) {
    const a = el.dataset.dst, kl = this.oznac, vec = kl && Dedinka.vec(kl);
    if (a === 'zacni') return this.zacni();
    if (a === 'hotovo') return this.hotovo();
    if (a === 'spat') return this.spatKrok();
    if (a === 'karta') { this.sk = el.dataset.k === 'batoh' ? 'batoh' : this.skObchod; this.vyber = null; Zvuk.hraj('tap'); return this.prekresli(); } // staré meno (Batoh / Obchod)
    if (a === 'sk') { this.sk = el.dataset.k; if (this.sk !== 'batoh') this.skObchod = this.sk; this.vyber = null; Zvuk.hraj('tap'); this.prekresli(); const p = document.getElementById('dst-pas'); if (p) p.scrollLeft = p.scrollTop = 0; return; }
    if (a === 'vec') return this.vyberVec(el.dataset.id, el.dataset.z, el);
    if (a === 'predajB') return this.predajZBatohu();
    if (a === 'zrus') { this.reset(); Zvuk.hraj('tap'); return this.prekresli(); }
    if (!vec) return;
    if (a === 'otoc') { Dedinka.otoc(kl); this.krok({ t: 'otoc', kl }); this.otocene = kl; Zvuk.hraj('karta'); return this.prekresli(); }
    if (a === 'uschovaj') {
      const v = [...vec], r = DED_SLOT.test(kl) ? Dedinka.odoberIzba(kl) : Dedinka.odober(kl); if (!r.ok) return;
      this.krok({ t: 'uschovaj', kl, v }); this.reset(); Zvuk.hraj('zavri'); toast(doBatohuText(v[0])); return this.prekresli();
    }
    if (a === 'predaj') {
      if (!this.potvrdene(kl)) return;
      const v = [...vec], r = Dedinka.predaj(v[0], kl); if (!r.ok) { this.istota = null; this.chyba(r); return this.prekresli(); }
      this.krok({ t: 'predaj', id: v[0], kl, v, vrat: r.vrat }); this.reset(); Zvuk.hraj('coin'); toast(`Predané, +${hviezdText(r.vrat)}.`); return this.prekresli();
    }
    if (a === 'volba') {
      const i = +el.dataset.i, n = +el.dataset.h, pred = vec[2] || '', s = pred.padEnd(i + 1, '0').split('');
      s[i] = n.toString(36); const nove = s.join('').replace(/0+$/, '');
      if (nove === pred) return;
      Dedinka.farby(kl, nove); const t = this.spat[this.spat.length - 1];
      if (!(t && t.t === 'farby' && t.kl === kl)) this.krok({ t: 'farby', kl, pred }); // viac zmien za sebou = jeden krok Späť
      Zvuk.hraj('pop'); return this.prekresli();
    }
  },
  vyberVec(id, z, el) {
    const v = DED_VEC[id]; if (!v) return;
    if (this.vyber && this.vyber.id === id && this.vyber.z === z) { this.vyber = null; Zvuk.hraj('tap'); return this.prekresli(); }
    if (z === 'obchod') {
      if (v.x && !Dedinka.vlastni(id) && !SvetomX.ma()) { SvetomX.patri(v.n); return; }
      if (!this.odomknute(v)) { Zvuk.hraj('zamok'); DedScena.tras(el); return toast(`Odomkne sa, keď vyrastie ${STROM_STUPNE[dstStupen(v)].n.toLowerCase()}.`); }
      if (!v.viac && Dedinka.vlastni(id)) { Zvuk.hraj('tap'); DedScena.tras(el); return toast(Dedinka.batoh()[id] ? 'Túto vec už máš v batohu.' : 'Túto vec už máš postavenú.'); }
      if (Dedinka.mesec() < v.cena) { Zvuk.hraj('bad'); DedScena.tras(el); return toast(chybaHviezd(v.cena - Dedinka.mesec())); }
    }
    if (!this.patriSem(id)) { Zvuk.hraj('tap'); DedScena.tras(el); return toast(this.izba() ? 'Táto vec patrí von do dedinky.' : 'Nábytok patrí do domčeka.'); }
    this.vyber = { id, z }; this.oznac = null; this.posun = false; this.istota = null;
    if (this.miesto) { const kl = this.miesto; this.miesto = null; const m = document.querySelector && document.querySelector(`[data-ded="miesto:${kl}"]`); this.naMiesto(kl, m || { dataset: {} }); return; } // vec hneď stojí na ťuknutom mieste
    Zvuk.hraj('tap'); this.prekresli();
  },
  // predaj sa raz opýta „Naozaj?“ na tom istom tlačidle. 5.17: druhý ťuk do 400 ms je ešte to isté dvojité ťuknutie, nie odpoveď (vec za 60 sa tak predala za 30)
  istotaO: 0,
  potvrdene(co) {
    if (this.istota === co) return Date.now() - this.istotaO >= 400;
    this.istota = co; this.istotaO = Date.now(); Zvuk.hraj('tap'); this.prekresli(); return false;
  },
  predajZBatohu() {
    const id = this.vyber && this.vyber.id; if (!id) return;
    if (!this.potvrdene('b:' + id)) return;
    const r = Dedinka.predaj(id); this.istota = null; if (!r.ok) { this.chyba(r); return this.prekresli(); }
    this.krok({ t: 'predaj', id, vrat: r.vrat }); if (!Dedinka.batoh()[id]) this.vyber = null; Zvuk.hraj('coin'); toast(`Predané, +${hviezdText(r.vrat)}.`); this.prekresli();
  },
  // Späť: vráti posledný krok (nákup do 10 s aj s hviezdami)
  spatKrok() {
    const k = this.spat.pop(); if (!k) return;
    const iz = DED_SLOT.test(k.kl || k.z || ''), odober = kl => iz ? Dedinka.odoberIzba(kl) : Dedinka.odober(kl);
    let tx = '';
    if (k.t === 'kup') { if (Date.now() - k.cas < 10000 && !DedX.je(k.id)) { Dedinka.vratKupu(k.id, k.kl); tx = 'Nákup je vrátený, hviezdy sú späť.'; } else { odober(k.kl); tx = 'Vec je späť v batohu.'; } }
    else if (k.t === 'poloz') odober(k.kl);
    else if (k.t === 'presun') { iz ? Dedinka.presunIzba(k.na, k.z) : Dedinka.presun(k.na, k.z); this.novy = k.z; }
    else if (k.t === 'otoc') Dedinka.otoc(k.kl);
    else if (k.t === 'farby') Dedinka.farby(k.kl, k.pred);
    else if (k.t === 'uschovaj') { iz ? Dedinka.polozIzba(k.v[0], k.kl, { zrk: k.v[1], farby: k.v[2] }) : Dedinka.poloz(k.v[0], k.kl, { zrk: k.v[1], farby: k.v[2] }); this.novy = k.kl; }
    else if (k.t === 'predaj') { Dedinka.vratPredaj(k.id, k.vrat, k.kl, k.v); if (k.kl) this.novy = k.kl; }
    this.reset(); Zvuk.hraj('whoosh'); if (tx) toast(tx); this.prekresli();
  },

  // ---------- kreslenie do scény ----------
  // položená vec: pri stavaní sa dá ťuknúť, vybraná má rámik, nová dopadne s prachom, otočená sa preklopí
  obal(kl, html, m, typ, zrk) {
    if (!this.zap) return this.izba() ? `<g class="ds-tuk dst-vec" data-ded="vec:${kl}" aria-label="${esc(DED_VEC[typ].n)}">${html}</g>` : html;
    const sel = this.oznac === kl, kres = dedKresba(typ), r = dedinkaKresby.RAMCEK[kres] || [-25, -50, 50, 52];
    const x0 = zrk ? m.x - (r[0] + r[2]) * m.s : m.x + r[0] * m.s, stena = DST_IZBA[kl] && DST_IZBA[kl][3] === 's', // 5.17: vec v ruke svieti pri zemi (na stene okolo seba), nie je v čiarkovanom rámiku
      ram = !sel ? '' : stena ? `<rect class="dst-ram" x="${(x0 - 9).toFixed(1)}" y="${(m.y + r[1] * m.s - 9).toFixed(1)}" width="${(r[2] * m.s + 18).toFixed(1)}" height="${(r[3] * m.s + 16).toFixed(1)}" rx="16"/>` : `<ellipse class="dst-ram" cx="${(x0 + r[2] * m.s / 2).toFixed(1)}" cy="${(m.y - 1).toFixed(1)}" rx="${(r[2] * m.s * .5 + 9).toFixed(1)}" ry="${(Math.min(16, r[2] * .16 + 5) * m.s).toFixed(1)}"/>`;
    const tr = (sel ? ' dst-oznac' : '') + (sel && this.posun ? ' dst-zdvih' : '') + (this.novy === kl ? ' dst-dopad' : '') + (this.otocene === kl ? ' dst-otoc' : '') + (!this.izba() && this.plan().prie.has(kl) ? ' dst-prie' : '');
    const prach = this.novy === kl ? `<g class="dst-prach">${[-1, 1].map(z => [0, 1].map(i => `<circle cx="${(m.x + z * (14 + i * 10) * m.s).toFixed(1)}" cy="${(m.y - 3 - i * 4).toFixed(1)}" r="${(5 - i) * m.s}" style="--dx:${z * (8 + i * 6)}px"/>`).join('')).join('')}</g>` : '';
    const FI = ['var(--sun)', 'var(--coral)', 'var(--sky)', 'var(--teal)', 'var(--violet)', 'var(--dv-ruzova)'], yh = m.y + r[1] * m.s * .7;
    const iskry = this.novy === kl ? `<g transform="translate(${m.x.toFixed(1)} ${yh.toFixed(1)})"><g class="dst-iskry">${FI.map((f, i) => { const a = -Math.PI * (.08 + i * .168), d = 46 * m.s + 10; return `<path d="M0 -7l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.8z" fill="${f}" stroke="var(--ink)" stroke-width="1.3" style="--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d * .8).toFixed(0)}px;--d:${(i % 3) * 60}ms"/>`; }).join('')}</g></g>` : ''; // obal s posunom: CSS animácia by inak prepísala atribút transform
    return `<g class="ds-tuk dst-vec${tr}" data-ded="vec:${kl}" role="button" tabindex="0" aria-label="${esc(DED_VEC[typ].n)}${sel ? ', v ruke' : ''}">${ram}${['domcek', 'strom'].includes(DED_VEC[typ].sk) ? '' : `<rect x="${x0.toFixed(1)}" y="${(m.y + r[1] * m.s).toFixed(1)}" width="${(r[2] * m.s).toFixed(1)}" height="${(r[3] * m.s).toFixed(1)}" fill="transparent" stroke="none"/>`}<g class="dst-pad">${html}</g>${iskry}${prach}</g>`;
  },
  // 5.17: miesto na lúke je kreslené, nie technická značka. Bez veci v ruke je to len pokojná kôpka zeme (dá sa ťuknúť), s vecou v ruke nakyprená kôpka
  // s voľným svetlým stredom („sem“) a tromi kvietkami na okraji, každá trochu iná (tri tvary podľa miesta). Zamknutý rad nemá na zemi nič, len tabuľku ako mimo stavania. Nič sa nehýbe stále. Vzadu nie je záhon menší, ako treba pre detský prst.
  // Prvok .dst-el je práve jeden a je taký veľký ako záhon: počíta sa podľa neho ťuk vedľa (blizko), ťahanie aj posun scény.
  // za = miesto zakrýva hra alebo dom: záhon sa ukáže priesvitne navrchu
  zahon(kl, x, cy, rx, ry, f, H) {
    const z = this.tvar(kl) === 1 ? -1 : 1, b = (a, c) => `${f(x + z * a * rx)} ${f(cy + c * ry)}`;
    return `<ellipse cx="${f(x)}" cy="${f(cy + ry * .1)}" rx="${f(rx * 1.16)}" ry="${f(ry * 1.32)}" class="dst-halo"/><path d="M${b(-1, .34)}C${b(-1.03, -.24)} ${b(-.76, -.74)} ${b(-.36, -.8)}C${b(-.1, -1.08)} ${b(.36, -1.02)} ${b(.56, -.74)}C${b(.86, -.62)} ${b(1.05, -.1)} ${b(1, .3)}C${b(.95, .78)} ${b(.5, .96)} ${b(.04, .98)}C${b(-.5, 1)} ${b(-.97, .86)} ${b(-1, .34)}z" class="dst-el"/><path d="M${b(-.62, .6)}Q${b(-.4, .8)} ${b(-.12, .74)}M${b(.2, .72)}Q${b(.42, .7)} ${b(.56, .5)}" ${H}/>`;
  },
  tvar: kl => (kl.charCodeAt(1) * 2 + kl.charCodeAt(3) + (kl[2] === 'd' ? 1 : 0)) % 3,
  kvietky(kl, x, cy, rx, ry, f) {
    const K = [[[-.82, .3, 1.1], [.7, .72, .9], [.84, -.4, .8]], [[.84, .34, 1.1], [-.62, .74, .9], [-.8, -.42, .8]], [[-.72, .62, 1], [.86, .3, 1.15], [-.74, -.5, .75]]][this.tvar(kl)], r = rx * .15;
    const lup = (a, c, m) => [0, 1, 2, 3, 4].map(i => { const u = (i * 72 - 90) * Math.PI / 180; return `M${f(x + a * rx + Math.cos(u) * r * m)} ${f(cy + c * ry + Math.sin(u) * r * m * .86)}h.01`; }).join('');
    const vs = K.map(q => lup(...q)).join(''), w = c => `stroke-width="${f(c)}"`;
    return `<path d="${dsTrs(x + K[0][0] * rx * 1.12, cy + K[0][1] * ry + r * 1.6, rx * .026)}${dsTrs(x + K[1][0] * rx * 1.12, cy + K[1][1] * ry + r * 1.5, rx * .022)}" class="dst-trs"/><path d="${vs}" class="dst-kv dst-kv-o" ${w(r * 1.35 + 2.6)}/><path d="${lup(...K[0])}${lup(...K[2])}" class="dst-kv" ${w(r * 1.35)}/><path d="${lup(...K[1])}" class="dst-kv dst-kv-b" ${w(r * 1.35)}/><path d="${K.map(q => `M${f(x + q[0] * rx)} ${f(cy + q[1] * ry)}h.01`).join('')}" class="dst-kv dst-kv-s" ${w(r * 1.15)}/>`;
  },
  kruzok(kl, x, y, s, stav, w = 26, hit = 46, za = false) {
    const f = v => v.toFixed(1), iz = this.izba(), box = (a, b) => `<rect x="${f(x - hit / 2)}" y="${f(y - a)}" width="${f(hit)}" height="${f(a + b)}" fill="transparent" stroke="none"/>`;
    if (stav === 'zam') return `<g class="ds-tuk dst-m dst-zam" data-ded="zam:${kl}">${box(34 * s, 12 * s)}</g>`;
    const popis = { volne: 'Voľné miesto', ok: 'Položiť sem' }[stav];
    if (this.miesto === kl) stav = 'ok tu'; // ťuknuté miesto: svieti, kým dieťa vyberá, čo tu postaví
    const ok = stav.startsWith('ok'), k = Math.max(s, .74), rx = Math.min((ok ? w * 1.1 : w * .8) * k, hit * (ok ? .47 : .43)), ry = rx * (ok && !iz ? .44 : .36), cy = y - 3 * s, C = `cx="${f(x)}" cy="${f(cy)}"`, E = `${C} rx="${f(rx)}" ry="${f(ry)}"`, H = `class="dst-hrudy" stroke-width="${f(rx * .09)}"`;
    const stred = (a, b, dy) => `<ellipse cx="${f(x)}" cy="${f(cy + dy * ry)}" rx="${f(rx * a)}" ry="${f(ry * b)}" class="dst-stred"/>`;
    const telo = !ok ? `<ellipse ${E} class="dst-el"/><path d="M${f(x - rx * .5)} ${f(cy - ry * .1)}q${f(rx * .5)} ${f(-ry * .7)} ${f(rx)} 0" ${H}/>${iz ? '' : `<path d="${dsTrs(x - rx * .92, cy + ry * .5, .55 * k)}${dsTrs(x + rx * .9, cy + ry * .3, .45 * k)}" class="dst-trs"/>`}`
      : iz ? `<ellipse ${C} rx="${f(rx * 1.2)}" ry="${f(ry * 1.4)}" class="dst-halo"/><ellipse ${E} class="dst-el"/><ellipse ${C} rx="${f(rx * .82)}" ry="${f(ry * .76)}" class="dst-ven"/>${stred(.6, .5, 0)}`
      : this.zahon(kl, x, cy, rx, ry, f, H) + stred(.56, .42, -.2) + this.kvietky(kl, x, cy, rx, ry, f);
    return `<g class="ds-tuk dst-m dst-${stav}${za ? ' za' : ''}" data-ded="miesto:${kl}" role="button" tabindex="0" aria-label="${popis}">${box(26 * s, 12 * s)}${telo}</g>`;
  },
  // ---------- čo je schované za domom (5.17) ----------
  // podiel obdĺžnika o = { l, p, v (vrch), d (spodok), y (päta) }, ktorý zakrýva vec q stojaca bližšie (rámček kresby je širší než kresba, preto o kúsok užšie)
  zakryte(o, q) {
    if (q.y <= o.y) return 0; const w = (q.p - q.l) * .1;
    return Math.max(0, Math.min(q.p - w, o.p) - Math.max(q.l + w, o.l)) * Math.max(0, Math.min(q.y, o.d) - Math.max(q.y + q.h, o.v)) / Math.max(1, (o.p - o.l) * (o.d - o.v));
  },
  // plán pre dnešný stav: prie = veci dieťaťa, ktoré spriesvitnejú, lebo zakrývajú vec v ruke alebo miesto pre ňu;
  // skryte = veci celé schované za inou (dostanú kukátko); navrch = vec v ruke stojí za hrou alebo hlavným domom (tie nespriesvitnejú, vec sa ukáže pred nimi); zaPevnym = miesta schované za hrou alebo hlavným domom (záhon sa ukáže navrchu)
  _pl: null,
  plan() {
    const d = Dedinka.ziskaj(), id = this.aktivId(), okrem = this.posun ? this.oznac : null, kluc = JSON.stringify([d.miesta, d.zem, id, okrem, this.oznac, this.miesto, bodyHry(), st.body, st.vek]);
    if (this._pl && this._pl.kluc === kluc) return this._pl;
    const P = DedScena.prekazky().filter(q => q.typ !== 'luka'), prie = new Set(), zaPevnym = new Set(), skryte = []; let navrch = false; const cele = q => ({ l: q.l, p: q.p, v: q.y + q.h, d: q.y, y: q.y }), ciele = P.filter(q => q.kl && q.kl === this.oznac).map(cele);
    Dedinka.kluceMiest().forEach(kl => {
      if (id ? !this.mozeNa(id, kl, okrem) : this.miesto !== kl) return; const m = dedMiesto(kl, id ? DED_VEC[id].sirka : 1), o = { l: m.x - 22 * m.s, p: m.x + 22 * m.s, v: m.y - 11 * m.s, d: m.y + 5 * m.s, y: m.y };
      ciele.push(o); if (P.some(q => !q.kl && this.zakryte(o, q) > .55)) zaPevnym.add(kl); });
    ciele.forEach(o => P.forEach(q => { if (q.kl && q.kl !== this.oznac && this.zakryte(o, q) > .4) prie.add(q.kl); }));
    if (this.oznac) { const o = P.filter(q => q.kl === this.oznac).map(cele)[0]; navrch = !!o && P.some(q => !q.kl && this.zakryte(o, q) > .4); }
    if (!id && !this.oznac && !this.miesto) P.forEach(q => { if (!q.kl) return; const [k, c] = P.map(x => [this.zakryte(cele(q), x), x]).sort((a, b) => b[0] - a[0])[0]; if (k > .6) skryte.push([q, c]); });
    return this._pl = { kluc, prie, zaPevnym, skryte, navrch };
  },
  // kukátko: vec celá schovaná za domom vykukne vedľa neho v bublinke; ťuk ju vezme do ruky a dom pred ňou spriesvitnie
  kukatko([q, c]) {
    const [id, zrk, volby] = Dedinka.vec(q.kl), kres = dedKresba(id), r = dedinkaKresby.RAMCEK[kres], R = 21, vpravo = q.l + q.p > c.l + c.p, x = Math.round(vpravo ? Math.min(DS_W - R - 4, c.p + 8) : Math.max(R + 4, c.l - 8)), y = Math.round(q.y - 14), z = vpravo ? -1 : 1, s = 29 / Math.max(r[2], r[3]);
    return `<g class="ds-tuk dst-vec dst-kuk" data-ded="vec:${q.kl}" role="button" tabindex="0" aria-label="${esc(DED_VEC[id].n)}, schované"><path d="M${x + z * 13} ${y - 10}L${x + z * 31} ${y + 2}L${x + z * 12} ${y + 11}z" class="dst-kuk-b"/><circle cx="${x}" cy="${y}" r="${R}" class="dst-kuk-b"/><path d="M${x + z * 12} ${y - 9}L${x + z * 27} ${y + 1.5}L${x + z * 11} ${y + 9.5}z" class="dst-kuk-v"/>`
      + dedinkaVec(kres, { x: +(x - (r[0] + r[2] / 2) * s * (zrk ? -1 : 1)).toFixed(1), y: +(y - (r[1] + r[3] / 2) * s).toFixed(1), s: +s.toFixed(3), zrkadlo: !!zrk, tien: false, ...dedVolby(kres, volby) }) + '</g>';
  },
  // vrstva miest pre scénu vonku: [{y, html}]
  miesta() {
    if (!this.zap || this.izba() || typeof Dedinka === 'undefined') return [];
    const rady = Dedinka.rady(), id = this.aktivId(), v = id && DED_VEC[id], okrem = this.posun ? this.oznac : null, out = [], { zaPevnym, skryte, navrch } = this.plan();
    Dedinka.kluceMiest().forEach(kl => {
      const r = +kl[1], [, , , k] = DS_RADY[r]; if (r > rady + 1) return;
      if (r === rady + 1) { const m = dedMiesto(kl); out.push({ y: m.y - .2, html: this.kruzok(kl, m.x, m.y, m.s, 'zam', 22, k - 6) }); return; }
      const siroka = !!v && v.sirka === 2, o = siroka ? null : Dedinka.obsadene(kl); if (o) return; // široká vec: len miesta, kde sa zmestí, záhon medzi dvoma stĺpcami
      if (id && !this.mozeNa(id, kl, okrem)) return; // kam sa nedá, nesvieti nič (menej zmätku)
      const m = dedMiesto(kl, siroka ? 2 : 1), za = zaPevnym.has(kl);
      out.push({ y: za ? 9000 : m.y - .2, html: this.kruzok(kl, m.x, m.y, m.s, id ? 'ok' : 'volne', siroka ? 40 : 30, siroka ? k * 2 - 8 : k - 2, za) });
    });
    if (rady < 5) { const r = rady + 1, [y, s, g, k] = DS_RADY[r]; // zamknutá zem je pokojná: dve tabuľky so stromčekom ako mimo stavania
      [-1, 1].forEach(z => out.push({ y, html: `<g class="ds-tuk ds-zem" data-ded="zam:r${r}c${z < 0 ? 2 : 7}" role="button" tabindex="0" aria-label="Zamknutá zem">${DedScena.tabulka(DS_X + z * (g + 2.1 * k), y, s)}</g>` })); }
    if (navrch) { const [typ, zrk, volby] = Dedinka.vec(this.oznac), kres = dedKresba(typ), m = dedMiesto(this.oznac, DED_VEC[typ].sirka); out.push({ y: 9050, html: this.obal(this.oznac, dedinkaVec(kres, { x: m.x, y: m.y, s: m.s, zrkadlo: !!zrk, tien: false, ...dedVolby(kres, volby) }), m, typ, !!zrk) }); }
    skryte.forEach(s => out.push({ y: 9100, html: this.kukatko(s) }));
    return out;
  },
  // nábytok v izbe a pri stavaní jej miesta
  izbaVeci() {
    const d = typeof Dedinka !== 'undefined' && Dedinka.ziskaj(); if (!d) return '';
    const id = this.aktivId(), okrem = this.posun ? this.oznac : null, v = [];
    Object.keys(DST_IZBA).forEach(kl => {
      const [x, y, s, typ] = DST_IZBA[kl], vec = d.izba[kl];
      if (vec) { const kres = dedKresba(vec[0]); if (kres) v.push({ y, html: this.obal(kl, dedinkaVec(kres, { x, y, s, zrkadlo: !!vec[1], ...dedVolby(kres, vec[2]) }), { x, y, s }, vec[0], !!vec[1]) }); return; }
      if (!this.zap) return;
      const stav = !id ? 'volne' : this.mozeNa(id, kl, okrem) ? 'ok' : null; if (!stav) return; // 5.17: kam sa nedá, nesvieti nič (ako vonku)
      if (typ === 's') v.push({ y: 0, html: `<g class="ds-tuk dst-m dst-${this.miesto === kl ? 'ok tu' : stav} dst-st" data-ded="miesto:${kl}" role="button" tabindex="0" aria-label="${stav === 'ok' ? 'Zavesiť sem' : 'Miesto na stene'}">${stav === 'ok' || this.miesto === kl ? `<rect x="${x - 45}" y="${y - 39}" width="90" height="72" rx="17" class="dst-halo"/>` : ''}<rect x="${x - 36}" y="${y - 30}" width="72" height="54" rx="10" class="dst-el"/><path d="M${x} ${y - 24}v7" class="dst-klinec"/>${stav === 'ok' || this.miesto === kl ? `<rect x="${x - 30}" y="${y - 24}" width="60" height="42" rx="7" class="dst-ven"/>` : ''}</g>` });
      else v.push({ y: y - .2, html: this.kruzok(kl, x, y, s, stav, 26, 116) });
    });
    return v.sort((a, b) => a.y - b.y).map(x => x.html).join('');
  },

  // ---------- šuflík a horná lišta ----------
  tlacidlo() { return this.zap ? '' : `<button class="btn dst-stavat" data-dst="zacni">${ikn('stavat')}Stavať</button>`; },
  hore(nazov) {
    const m = Dedinka.mesec(), zm = this._m != null && this._m !== m ? (m < this._m ? ' menej' : ' viac') : ''; this._m = m;
    return `<div class="ds-hore dst-hore">
      <button class="btn kruh dve" data-dst="spat" aria-label="Späť o krok"${this.spat.length ? '' : ' disabled'}>${ikn('vratit')}</button>
      <h1 class="ds-n dst-n">${nazov}</h1>
      <span class="dst-mesec${zm}" role="status" aria-label="Hviezdy: ${m}">${ikn('hviezda')}<b>${m}</b></span>
      <button class="btn maly dst-hotovo" data-dst="hotovo">${ikn('check')}Hotovo</button></div>`;
  },
  nahlad(id, trieda = '') { const k = dedKresba(id); return `<span class="dst-obr${trieda}">${k ? dedinkaKresby.svg(k, { popis: '' }) : ''}</span>`; },
  kartaVeci(v, z) {
    const vyb = this.vyber && this.vyber.id === v.id && this.vyber.z === z, b = Dedinka.batoh()[v.id] || 0;
    let dole, tr = '';
    if (z === 'batoh') dole = `<span class="dst-cena dst-pocet">${ikn('batoh')}<b>×${b}</b></span>`;
    else if (v.x && !Dedinka.vlastni(v.id) && !SvetomX.ma()) { tr = ' zam'; dole = '<span class="dst-kedy">Svetom X</span>'; }
    else if (!this.odomknute(v)) { tr = ' zam'; dole = `<span class="dst-kedy">${esc(STROM_STUPNE[dstStupen(v)].n)}</span><span class="dst-zamok">${ikn('zamok')}</span>`; }
    else if (!v.viac && Dedinka.vlastni(v.id)) { tr = ' mam'; dole = `<span class="dst-cena dst-ma">${ikn('check')}máš</span>`; }
    else { if (Dedinka.mesec() < v.cena) tr = ' malo'; dole = `<span class="dst-cena">${ikn('hviezda')}<b>${v.cena}</b></span>`; }
    return `<button class="dst-k${v.x ? ' x-dedinka-k' : ''}${tr}${vyb ? ' vyb' : ''}" data-dst="vec" data-id="${v.id}" data-z="${z}" aria-pressed="${vyb}">${this.nahlad(v.id)}<b class="dst-kn">${esc(v.n)}</b>${dole}${v.x ? XDed.znak() : ''}</button>`;
  },
  suflik() {
    const izba = this.izba(), kl = this.oznac, vec = kl && Dedinka.vec(kl);
    if (vec) return `<div class="dst-suflik" id="dst-suflik" role="region" aria-label="Upraviť vec">${this.panelVeci(kl, vec)}</div>`;
    // jeden rad skupín: Batoh (ak v ňom niečo je), potom skupiny obchodu; každá s kresbou, aby ju dieťa spoznalo aj bez čítania
    const tu = !this.vyber && this.miesto, sedi = v => !tu || this.mozeNa(v.id, tu); // pri ťuknutom mieste len veci, ktoré sa sem zmestia
    const b = Dedinka.batoh(), vBatohu = this.vBatohu().map(id => DED_VEC[id]).filter(sedi).sort((a, c) => a.cena - c.cena), pocet = vBatohu.reduce((a, v) => a + b[v.id], 0);
    const xv = DED_VECI_X.filter(v => (v.sk === 'nabytok') === !!izba), skup = [...(izba ? [DST_SKUPINY[5]] : DST_SKUPINY.slice(0, 5)), ...(xv.length ? [{ id: 'x', n: 'Svetom X', kr: 'Svetom X', sk: [] }] : [])]; // prémiové veci: 42-x-dedinka.js
    const sk = this.sk === 'batoh' && pocet ? 'batoh' : (skup.find(g => g.id === this.sk) || skup.find(g => g.id === this.skObchod) || skup[0]).id;
    const ikona = g => { if (g.id === 'x') return `<span class="dst-obr ik x-dedinka-ik">${SvetomX.znak()}</span>`; const ob = g.ob || (DED_VECI.filter(v => g.sk.includes(v.sk) && !v.nekupne).sort((a, c) => a.cena - c.cena)[0] || {}).id; return ob ? this.nahlad(ob, ' ik') : ''; };
    const chips = skup.length < 2 && !pocet ? '' : `<div class="dst-sk" role="tablist" aria-label="Skupiny">${pocet ? `<button role="tab" data-dst="sk" data-k="batoh" aria-selected="${sk === 'batoh'}" aria-label="Batoh: ${pocet}"><span class="dst-obr ik">${ikn('batoh')}</span><b>Batoh</b><i class="dst-poc">${pocet}</i></button>` : ''}`
      + skup.map(g => `<button${g.id === 'x' ? ' class="x-dedinka-chip"' : ''} role="tab" data-dst="sk" data-k="${g.id}" aria-selected="${sk === g.id}" aria-label="${g.n}">${ikona(g)}<b>${g.kr || g.n}</b></button>`).join('') + '</div>';
    const obsah = sk === 'batoh' ? vBatohu.map(v => this.kartaVeci(v, 'batoh')).join('')
      : sk === 'x' ? SvetomX.html('obchod') + xv.filter(v => (!v.nekupne || Dedinka.vlastni(v.id)) && sedi(v)).sort((a, c) => (a.cena || 1e4) - (c.cena || 1e4)).map(v => this.kartaVeci(v, 'obchod')).join('')
      : DED_VECI.filter(v => skup.find(g => g.id === sk).sk.includes(v.sk) && !v.nekupne && sedi(v)).sort((a, c) => a.cena - c.cena).map(v => this.kartaVeci(v, 'obchod')).join('');
    if (tu) return `<div class="dst-suflik s-tu" id="dst-suflik" role="region" aria-label="Čo tu postavíme"><div class="dst-tu"><span class="dst-tu-ik">${ikn('stavat')}</span><div><b>Čo tu postavíme?</b><small>Ťukni na vec a hneď tu bude stáť.</small></div>
      <button class="btn maly dst-zrus" data-dst="zrus" aria-label="Zrušiť">${ikn('zavriet')}<span>Zrušiť</span></button></div>${chips}<div class="dst-pas" id="dst-pas">${obsah || `<p class="dst-prazdny">Sem sa z tejto skupiny nič nezmestí. Skús inú.</p>`}</div></div>`;
    const rada = this.vyber ? `Ťukni na ${this.kam()}.` : sk === 'batoh' ? 'Veci z batohu sú zadarmo.' : 'Vyber si, čo postavíš.';
    return `<div class="dst-suflik${this.vyber ? ' s-vyb' : ''}" id="dst-suflik" role="region" aria-label="Stavanie">${chips}${this.vyber ? this.pasikVyberu() : ''}<p class="dst-rada">${rada}</p><div class="dst-pas" id="dst-pas">${obsah}</div></div>`;
  },
  // pásik vybranej veci: cena a koľko ostane (pred kúpou), z batohu zadarmo, veľké Zrušiť
  pasikVyberu() {
    const { id, z } = this.vyber, v = DED_VEC[id], m = Dedinka.mesec(), predaj = z === 'batoh' && Dedinka.predajne(id);
    const info = z === 'obchod' ? `<span class="dst-cena">${ikn('hviezda')}<b>${v.cena}</b></span><span>${esc(ostaneText(m - v.cena))}</span>`
      : `<span class="dst-cena dst-pocet">${ikn('batoh')}<b>zadarmo</b></span>${predaj ? `<button class="dst-odkaz" data-dst="predajB">${this.istota === 'b:' + id ? `Naozaj predať? +${Math.floor(v.cena / 2)}` : `Predať za ${Math.floor(v.cena / 2)}`}</button>` : ''}`;
    return `<div class="dst-vyb" role="status">${this.nahlad(id)}<div><b>${esc(v.n)}</b><small>${info}</small></div><button class="btn maly dst-zrus" data-dst="zrus" aria-label="Zrušiť">${ikn('zavriet')}<span>Zrušiť</span></button></div>`;
  },
  panelVeci(kl, vec) {
    const [id, , retazec] = vec, v = DED_VEC[id], kres = dedKresba(id), V = DEDINKA_VOLBY[kres] || {}, predajne = Dedinka.predajne(id) > 0, vrat = Math.floor(v.cena / 2);
    const akc = [['otoc', 'Otočiť'], ['uschovaj', 'Uschovať']].map(([a, n]) => `<button class="dst-a" data-dst="${a}">${ikn(a === 'uschovaj' ? 'uschovat' : a)}<span>${n}</span></button>`).join('')
      + (predajne ? `<button class="dst-a${this.istota === kl ? ' istota' : ''}" data-dst="predaj">${ikn('predat')}<span>${this.istota === kl ? 'Naozaj?' : 'Predať'} <i>+${vrat}</i></span></button>`
        : v.x ? '' /* prémiová vec sa nepredáva, ostáva dieťaťu navždy */ : `<button class="dst-a" data-dst="predaj" aria-disabled="true">${ikn('darcek')}<span>Darček</span></button>`);
    const volby = Object.keys(V).map((dim, i) => {
      const cur = parseInt((retazec || '')[i] || '0', 36);
      const btns = [`<button class="dst-v dst-vz" data-dst="volba" data-i="${i}" data-h="0" aria-pressed="${cur === 0}" aria-label="Pôvodná">${this.nahlad(id, ' mini')}</button>`]
        .concat(V[dim].map((h, j) => { const f = dstFarba(h), n = DST_HODNOTA_N[h] || h;
          return `<button class="dst-v${f ? '' : ' tx'}" data-dst="volba" data-i="${i}" data-h="${j + 1}" aria-pressed="${cur === j + 1}" aria-label="${esc(n)}"${f ? ` style="--f:${f}"` : ''}>${f ? '' : esc(n)}</button>`; }));
      return `<div class="dst-riadok"><span>${DST_VOLBA_N[dim] || dim}</span><div class="dst-volby">${btns.join('')}</div></div>`;
    }).join('');
    const rada = this.posun ? !(DED_SLOT.test(kl) ? Object.keys(DST_IZBA) : Dedinka.kluceMiest()).some(k => k !== kl && this.mozeNa(id, k, kl)) ? 'Inde teraz nie je dosť miesta.' : `Ťukni na ${this.kam()}.` : (this.izba() ? 'Inam? Ťukni na vec v izbe.' : 'Inam? Ťukni na vec v dedinke.'); // 5.16: vec sa presúva ťuknutím alebo ťahom, tlačidlo Presunúť netreba
    return `<div class="dst-vh">${this.nahlad(id)}<div><b>${esc(v.n)}</b><small>${rada}</small></div><button class="btn kruh dve" data-dst="zrus" aria-label="Zavrieť">${ikn('zavriet')}</button></div>
      <div class="dst-akcie">${akc}</div>${volby}`;
  },
  // po vykreslení: zapamätaný posun šuflíka, jednorazové animácie sa už neopakujú
  po() {
    if (this.kde !== st.view) { if (this.kde) { this.spat = []; this.reset(); } this.kde = st.view; }
    // keď sa vyberie vec alebo nová vec do ruky, scéna sa posunie, aby bolo vidieť ju alebo svietiace miesta
    const cil = this.oznac && this.posun && !this._p ? '*' : this.oznac && this.oznac !== this._o ? this.oznac : this.vyber && this.vyber.id !== this._v ? '*' : null;
    this._o = this.oznac; this._p = this.posun && this.oznac; this._v = this.vyber && this.vyber.id; this.novy = null; this.otocene = null;
    if (cil && this.zap) setTimeout(() => this.ukaz(cil), 40);
    else if (this.zap && !this._zap && !this.izba()) setTimeout(() => this.ukaz('volne'), 120); // po Stavať: ak nevidno žiadne voľné miesto, scéna sa k najbližšiemu posunie
    this._zap = this.zap;
    if (!this.zap) this._m = null;
    try {
      const sc = document.getElementById('ds-scena');
      this._prst = 0; // 5.16: po vykreslení posúva scénu appka (ukaz, rozmer). Ráta sa len posun prstom, myšou alebo kolieskom; predtým sa rýchly ťuk na žlté miesto hneď po výbere veci potichu zahodil
      if (sc && !sc._dst) { sc._dst = 1; const prst = () => { this._prst = Date.now(); }; ['touchmove', 'wheel'].forEach(u => sc.addEventListener(u, prst, { passive: true })); sc.addEventListener('pointermove', e => { if (e.buttons) prst(); }, { passive: true });
        sc.addEventListener('scroll', () => { if (Date.now() - this._prst < 2500) this._skrol = Date.now(); }, { passive: true });
        sc.addEventListener('click', e => { if (!this.zap || !e.target.closest || e.target.closest('[data-ded]') || Date.now() - this._skrol < 220 || Date.now() - this._tahKoniec < 400) return; const p = this._xy ? [...sc.querySelectorAll('.dst-prie')].reverse().find(n => { const q = n.getBoundingClientRect(); return this._xy[0] > q.left && this._xy[0] < q.right && this._xy[1] > q.top && this._xy[1] < q.bottom; }) : null, g = this.blizko(p ? 22 : 40);
            if (g) this.naMiesto(g.dataset.ded.slice(7), g); else if (p) this.naVec(p.dataset.ded.slice(4), p); /* 5.17: priesvitný dom ťuky nechytá, aby sa dalo ťuknúť na to za ním; vedľa záhona sa vezme on */ }); }
      this.uchop();
      const bl = this._bublina; this._bublina = null; if (bl && sc) setTimeout(() => this.bublina(bl.kl, bl.n), tiche ? 0 : 280);
    } catch (e) { /* test bez prehliadača */ }
  },
  // 5.17: priehľadný úchop nad vecou v ruke. touch-action na prvku vnútri SVG ani poslucháč dotyku tam v Chrome neplatí, ťah do strany preto po prvom kúsku
  // zobral posun mapy a vec sa nepohla. Obyčajný prvok nad kresbou to vyrieši; ťuk naň vec pustí, ťuk na záhon pod ním platí záhonu.
  uchop() {
    const sc = document.getElementById('ds-scena'); if (!sc) return; sc.querySelectorAll('.dst-uchop').forEach(n => n.remove());
    const l = this.zap && this.posun ? sc.querySelectorAll('.dst-zdvih .dst-pad') : [], g = l[l.length - 1]; if (!g) return;
    const r = g.getBoundingClientRect(), s = sc.getBoundingClientRect(), d = document.createElement('div'), w = Math.max(44, r.width), h = Math.max(44, r.height); d.className = 'dst-uchop'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = `left:${(r.left + r.width / 2 - w / 2 - s.left + sc.scrollLeft).toFixed(1)}px;top:${(r.bottom - h - s.top).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;
    d.addEventListener('click', e => { e.stopPropagation(); if (Date.now() - this._skrol < 220 || Date.now() - this._tahKoniec < 400) return; const b = this.blizko(2); if (b) this.naMiesto(b.dataset.ded.slice(7), b); else if (this.oznac) this.naVec(this.oznac, g); });
    sc.appendChild(d);
  },
  // po kúpe vyletí nad vecou „−cena“ s hviezdou (rovnaký štítok ako hviezdy za hru)
  bublina(kl, n) {
    const sc = document.getElementById('ds-scena'), el = sc && sc.querySelector(`[data-ded="vec:${kl}"]`); if (!el) return;
    const r = el.getBoundingClientRect(), s = sc.getBoundingClientRect(), z = document.createElement('div');
    z.className = 'ds-zisk dst-minus cis'; z.setAttribute('aria-hidden', 'true'); z.innerHTML = `−${n}${ikn('hviezda')}`;
    z.style.left = (r.left - s.left + sc.scrollLeft + r.width / 2) + 'px'; z.style.top = (r.top - s.top + Math.max(10, r.height * .2)) + 'px';
    sc.appendChild(z); setTimeout(() => z.remove(), 2600);
  },
  // šuflík na boku (na šírku): ťahá sa doľava, inak hore
  bokom() { const f = document.getElementById('dst-suflik'); return !!f && f.getBoundingClientRect().top < innerHeight * .35; },
  // ---------- ťahanie veci z pásu do dedinky ----------
  // Ťahanie začne, len keď prst ide jasne k dedinke (hore, pri bočnom šuflíku doľava); posúvanie pásu do strán ho nespustí.
  // Vec visí nad prstom a pri žltom mieste sa k nemu prichytí; pustenie mimo miesta nič nekúpi, vec ostane vybraná.
  tahZacni(e) {
    if (!this.zap || (e.button || 0) > 0 || !e.target || !e.target.closest) return;
    // 5.16: zdvihnutá vec sa dá prstom potiahnuť rovno v dedinke
    const zd = e.target.closest('.dst-uchop, .dst-zdvih'), v = zd && this.posun && this.oznac && Dedinka.vec(this.oznac); if (v) { this.tah = { id: v[0], x: e.clientX, y: e.clientY, pid: e.pointerId, ide: false, presun: true, cil: null }; return; }
    const k = e.target.closest('.dst-k'); if (!k) return;
    this.tah = { id: k.dataset.id, z: k.dataset.z, x: e.clientX, y: e.clientY, pid: e.pointerId, ide: false, bok: this.bokom(), cil: null, karta: k };
  },
  tahPohyb(e) {
    const t = this.tah; if (!t || e.pointerId !== t.pid) return;
    const dx = e.clientX - t.x, dy = e.clientY - t.y;
    if (!t.ide) {
      const k = t.bok ? -dx : -dy, bok = Math.abs(t.bok ? dy : dx);
      if (Math.hypot(dx, dy) < 12) return;
      if (!t.presun && (k < 8 || bok * 1.2 > k)) { this.tah = null; return; } // prst ide do strán alebo späť: posúvanie pásu, nie ťahanie
      if (!t.presun && !(this.vyber && this.vyber.id === t.id && this.vyber.z === t.z)) this.vyberVec(t.id, t.z, t.karta);
      if (this.aktivId() !== t.id) { this.tah = null; return; } // zamknutá vec alebo málo hviezd: povie to toast
      t.ide = true; const d = document.createElement('div'); d.className = 'dst-duch'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = this.nahlad(t.id);
      document.body.appendChild(d); t.el = d; document.body.classList.add('dst-taha'); Zvuk.hraj('tap');
    }
    const sc = document.getElementById('ds-scena'); if (!sc) return;
    const s = sc.getBoundingClientRect(), px = e.clientX, py = e.clientY;
    // pri okraji scény sa dedinka posúva sama
    if (py > s.top && py < s.bottom) { if (px < s.left + 44) sc.scrollLeft -= 12; else if (px > s.right - 44) sc.scrollLeft += 12; }
    let naj = null;
    sc.querySelectorAll('.dst-ok').forEach(g => { const el = g.querySelector('.dst-el'); if (!el) return; const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (cx < s.left || cx > s.right) return; const dd = Math.hypot(cx - px, (cy - (py + 10)) * 1.2); if (dd < 78 && (!naj || dd < naj.d)) naj = { d: dd, g, cx, cy }; });
    const kl = naj ? naj.g.dataset.ded.slice(7) : null;
    if (kl !== t.cil) { sc.querySelectorAll('.dst-cil').forEach(g => g.classList.remove('dst-cil')); if (naj) { naj.g.classList.add('dst-cil'); Zvuk.hraj('tap'); } t.cil = kl; }
    t.el.classList.toggle('chyt', !!naj);
    t.el.style.left = (naj ? naj.cx : px) + 'px'; t.el.style.top = (naj ? naj.cy + 4 : py - 18) + 'px';
  },
  tahKoniec(e, ok) {
    const t = this.tah; if (!t || e.pointerId !== t.pid) return; this.tah = null; if (!t.ide) return;
    this._tahKoniec = Date.now(); document.body.classList.remove('dst-taha'); if (t.el) t.el.remove();
    const sc = document.getElementById('ds-scena'), el = sc && t.cil && sc.querySelector(`[data-ded="miesto:${t.cil}"]`);
    if (ok && el) { this._tahKoniec = 0; this.naMiesto(t.cil, el); this._tahKoniec = Date.now(); } else Zvuk.hraj('tap'); // mimo miesta: vec ostane vybraná, žlté miesta svietia ďalej
  },
  ukaz(cil) {
    try {
      const sc = document.getElementById('ds-scena'); if (!sc) return;
      const s = sc.getBoundingClientRect(), vid = r => r.left >= s.left + 10 && r.right <= s.right - 10;
      const els = cil === '*' ? [...sc.querySelectorAll('.dst-ok')] : cil === 'volne' ? [...sc.querySelectorAll('.dst-volne')] : [sc.querySelector('[data-ded="vec:' + cil + '"]')].filter(Boolean);
      // 5.16: miesto celé schované za inou vecou sa neráta (na nízkom telefóne bolo na očiach len také a dieťa nemalo kam ťuknúť)
      const volne = e => { const q = (e.querySelector('.dst-el') || e).getBoundingClientRect(), t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !t || !t.closest('.dst-vec') || e.contains(t); };
      // 5.17: keď na očiach nie sú aspoň tri miesta, scéna sa posunie tam, kde ich je naraz najviac (dieťa hneď vidí, kam môže stavať)
      if (els.length > 2 && !this.posun && cil !== this.oznac) {
        const str = els.filter(e => cil !== '*' || volne(e)).map(e => { const q = (e.querySelector('.dst-el') || e).getBoundingClientRect(); return q.left + q.width / 2 - s.left + sc.scrollLeft; }), cw = sc.clientWidth, max = sc.scrollWidth - cw, kolko = l => str.filter(x => x > l + 24 && x < l + cw - 24).length;
        if (kolko(sc.scrollLeft) < 3) { const naj = str.map(x => Math.max(0, Math.min(max, x - cw / 2))).sort((a, b) => kolko(b) - kolko(a) || Math.abs(a - sc.scrollLeft) - Math.abs(b - sc.scrollLeft))[0]; if (naj !== undefined && kolko(naj) > kolko(sc.scrollLeft)) sc.scrollTo({ left: naj, behavior: tiche ? 'auto' : 'smooth' }); return; }
      }
      if (!els.length || els.some(e => vid(e.getBoundingClientRect()) && (cil !== '*' || volne(e)))) return;
      const dobre = cil === '*' ? els.filter(volne) : els, r = (dobre.length ? dobre : els).map(e => e.getBoundingClientRect()).sort((a, b) => Math.abs(a.left - s.left - s.width / 2) - Math.abs(b.left - s.left - s.width / 2))[0];
      const x = r.left + r.width / 2 - s.left, okr = Math.min(90, sc.clientWidth / 4); // pri presune len toľko, aby miesto bolo vidieť a vec v ruke neodišla
      sc.scrollTo({ left: sc.scrollLeft + (this.posun ? x - (x < sc.clientWidth / 2 ? okr : sc.clientWidth - okr) : x - sc.clientWidth / 2), behavior: tiche ? 'auto' : 'smooth' });
    } catch (e) { /* test bez prehliadača */ }
  },
};

// 5.17: po otočení obrazovky má úchop novú polohu a vec v ruke musí znova vidieť, kam sa dá položiť (na výšku ostali miesta mimo obrazovky)
try { window.addEventListener('resize', () => { clearTimeout(DedStav._ot); DedStav._ot = setTimeout(() => { if (!DedStav.zap) return; DedStav.uchop(); if (DedStav.vyber || DedStav.posun) DedStav.ukaz('*'); }, 450); }); } catch (e) { /* test bez prehliadača */ }
document.addEventListener('pointerdown', e => { DedStav._xy = [e.clientX, e.clientY]; DedStav.tahZacni(e); });
document.addEventListener('pointermove', e => DedStav.tahPohyb(e), { passive: true });
document.addEventListener('pointerup', e => DedStav.tahKoniec(e, true));
document.addEventListener('pointercancel', e => DedStav.tahKoniec(e, false));
document.addEventListener('click', e => {
  const t = e.target && e.target.closest && e.target.closest('[data-dst]'); if (!t || Prechod.bezi || t.disabled) return;
  if (Date.now() - DedStav._tahKoniec < 400 && t.dataset.dst === 'vec') return; // klik po ťahaní by vec znova odznačil
  e.stopPropagation(); DedStav.akcia(t);
});

XDed.pripoj(); // 5.25: reakcie, pokojné pohyby a svetlá prémiových vecí (42-x-dedinka.js sa načíta skôr než Dedinka)

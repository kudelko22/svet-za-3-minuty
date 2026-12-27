/* Svetom X (5.25): veci dieťaťa. Dva samostatné dokumenty, ktoré staršia appka nepozná, neprepíše ani nezmaže:
     XVeci  = rodiny/{uid}/deti/{id}/hra/x      vzhľad sovy, farba mena, skiny, získané veci, Dedinka, Pro cesta, maják
     XCesta = rodiny/{uid}/deti/{id}/hra/cesta  denné a týždenné úlohy a príbeh Cesty mesiaca (pre všetky deti)
   V zariadení: x-veci-<id> a x-cesta-<id> (stav teraz), x-veci-z-<id> a x-cesta-z-<id> (čo je v cloude). Keď sa líšia, čaká sa na odoslanie (35-cloud-x.js).
   Zlúčenie je opakovateľné: získané veci sa spoja, postup ostáva väčší, vzhľad platí ten, ktorý sa naposledy zmenil. */
const xID = /^[a-z0-9-]{1,30}$/, xRovnake = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const xCele = (n, max) => Number.isFinite(+n) && +n > 0 ? Math.min(max, Math.round(+n)) : 0;
const xMapa = (m, kl, f, max) => Object.fromEntries(Object.entries(m && typeof m === 'object' && !Array.isArray(m) ? m : {}).map(([k, v]) => [k, kl.test(k) ? f(v) : null]).filter(([, v]) => v !== null && v !== '').sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-max));
const xSloty = (m, sloty) => Object.fromEntries(sloty.map(k => [k, m && typeof m[k] === 'string' && (m[k] === '' || (xID.test(m[k]) && m[k].length <= 18)) ? m[k] : '']));
// zmena po kľúčoch: čo som od základu z zmenil ja (m), platí; ostatné je z cloudu (s)
const xKluce = (z, m, s) => { const v = {}; for (const k of new Set([...Object.keys(m), ...Object.keys(s)])) { const x = m[k] === z[k] ? s[k] : m[k]; if (x !== undefined) v[k] = x; } return v; };
const xNaj = (a, b) => { const v = { ...a }; for (const k of Object.keys(b)) v[k] = Math.max(v[k] || 0, b[k]); return v; };

function xDokument(kluc, dok, d) {
  return Object.assign({
    dok, kluc,
    daj(id = st.dietaId) { return this.cisti(id ? S.get(kluc + '-' + id, null) : null); },
    zaklad(id) { return this.cisti(S.get(kluc + '-z-' + id, null)); },
    caka(id) { return !xRovnake(this.daj(id), this.zaklad(id)); },
    // zmen(d => { d.meno = 'zlate'; }) uloží zmenu do zariadenia a pošle ju do cloudu; vráti nový stav
    zmen(f, id = st.dietaId) {
      if (!id) return this.daj(); const v = this.daj(id); f(v); const n = this.cisti(v);
      if (!xRovnake(n, this.daj(id))) { S.set(kluc + '-' + id, n); const C = typeof window !== 'undefined' && window.Cloud; if (C && C.xZmena) C.xZmena(id); }
      return n;
    },
    // z cloudu prišiel stav s: zlúči sa s tým, čo ešte čaká. Vráti true, keď sa v zariadení niečo zmenilo.
    prevezmi(id, s) {
      const m = this.daj(id), c = this.cisti(s), n = this.cisti(this.zluc(this.zaklad(id), m, c));
      S.set(kluc + '-z-' + id, c); if (xRovnake(m, n)) return false;
      S.set(kluc + '-' + id, n); return true;
    },
  }, d);
}

const XVeci = xDokument('x-veci', 'x', {
  SOVA: ['perie', 'okuliare', 'klobuk', 'satka', 'bidlo', 'kostym'], SKIN: ['oblek', 'hlava', 'ruka', 'pozadie'], MAX: 200,
  cisti(x) {
    x = x && typeof x === 'object' ? x : {}; const ded = x.ded || {}, maj = x.majak || {};
    const poloz = v => typeof v === 'string' && /^[a-z0-9-]{1,24}_[01]_[0-9a-z]{0,16}$/.test(v) ? v : null;
    return {
      v: 1, sova: xSloty(x.sova, this.SOVA), meno: typeof x.meno === 'string' && /^[a-z0-9]{0,14}$/.test(x.meno) ? x.meno : '', skin: xSloty(x.skin, this.SKIN),
      mam: [...new Set((Array.isArray(x.mam) ? x.mam : []).filter(y => typeof y === 'string' && xID.test(y) && y.length <= 24))].sort().slice(0, this.MAX),
      ded: { miesta: xMapa(ded.miesta, /^r[1-5][cd]\d{1,2}$/, poloz, 120), izba: xMapa(ded.izba, /^s[1-8]$/, poloz, 40) },
      pro: xMapa(x.pro, /^\d{4}-\d\d$/, v => xCele(v, 32767) || null, 36),
      majak: { kolo: xCele(maj.kolo, 99), kde: typeof maj.kde === 'string' && /^[a-z0-9-]{0,20}$/.test(maj.kde) ? maj.kde : '', s: xMapa(maj.s, /^[a-z0-9-]{1,14}$/, v => xCele(v, 9) || null, 200) },
    };
  },
  prazdne() { return this.cisti(null); },
  zluc(z, m, s) {
    const pro = { ...s.pro }; for (const k of Object.keys(m.pro)) pro[k] = (pro[k] || 0) | m.pro[k];
    const ded = {}; for (const c of ['miesta', 'izba']) ded[c] = xKluce(z.ded[c], m.ded[c], s.ded[c]);
    // tá istá vec položená na dvoch zariadeniach inde: ostane moja
    const kde = {}; for (const c of ['miesta', 'izba']) for (const k of Object.keys(ded[c]).sort((a, b) => (m.ded[c][b] ? 1 : 0) - (m.ded[c][a] ? 1 : 0))) { const id = ded[c][k].split('_')[0]; if (kde[id]) delete ded[c][k]; else kde[id] = 1; }
    const a = m.majak, b = s.majak, majak = a.kolo === b.kolo ? { kolo: a.kolo, kde: a.kde === z.majak.kde ? b.kde : a.kde, s: xNaj(a.s, b.s) } : a.kolo > b.kolo ? a : b;
    return { v: 1, sova: xKluce(z.sova, m.sova, s.sova), meno: m.meno === z.meno ? s.meno : m.meno, skin: xKluce(z.skin, m.skin, s.skin), mam: [...m.mam, ...s.mam], ded, pro, majak };
  },
  // čo z toho cloud prijme, keď X už neplatí: vzhľad a rozloženie áno, nové veci a postup nie (pravidlo xBezNovych)
  bezNovych(n, s) { return this.cisti({ ...n, mam: n.mam.filter(x => s.mam.includes(x)), pro: s.pro, majak: s.majak }); },
  // ---------- získané veci (id: s-… sova, o-… oblečenie, m-… farba mena, d-… Dedinka, k-rrrr-mm kostým mesiaca) ----------
  ma(vec, id) { return this.daj(id).mam.includes(vec); },
  mozem(vec, id) { return SvetomX.ma() || this.ma(vec, id); }, // smie si ju dieťa zobrať alebo použiť
  // získa vec: s platným X vždy, bez neho len tú, ktorú už má. Vráti true, keď ju dieťa má.
  vezmi(vec, id) {
    if (this.ma(vec, id)) return true; if (!SvetomX.ma() || !xID.test(vec) || this.daj(id).mam.length >= this.MAX) return false;
    return this.zmen(d => { d.mam.push(vec); }, id).mam.includes(vec);
  },
  // oblečie vec do slotu: obleč('sova', 'klobuk', 'cylinder', 's-klobuk-cylinder'); prázdna hodnota = predvolené
  oblec(co, slot, hodnota, vec, id) {
    if (hodnota && vec && !this.vezmi(vec, id)) return false;
    this.zmen(d => { if (co === 'meno') d.meno = hodnota || ''; else d[co][slot] = hodnota || ''; }, id); return true;
  },
});

const XCesta = xDokument('x-cesta', 'cesta', {
  zapnute: false, // zapne ho časť Cesta mesiaca (41-x-cesta.js); kým je vypnuté, dokument sa nečíta ani nezapisuje (menej čítaní)
  cisti(x) {
    x = x && typeof x === 'object' ? x : {}; const den = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) ? d : '', po = m => xMapa(m, /^[a-z0-9-]{1,20}$/, v => xCele(v, 999) || null, 12);
    return { v: 1, den: den(x.den), d: po(x.d), tyz: den(x.tyz), t: po(x.t), o: [...new Set((Array.isArray(x.o) ? x.o : []).filter(y => typeof y === 'string' && /^\d{4}-\d\d-\d\d-[a-z0-9-]{1,18}$/.test(y)))].sort().slice(-40), pribeh: xMapa(x.pribeh, /^\d{4}-\d\d$/, v => xCele(v, 255) || null, 36) };
  },
  prazdne() { return this.cisti(null); },
  zluc(z, m, s) {
    const obd = (k, p) => m[k] === s[k] ? { [k]: m[k], [p]: xNaj(m[p], s[p]) } : m[k] > s[k] ? { [k]: m[k], [p]: m[p] } : { [k]: s[k], [p]: s[p] };
    const pribeh = { ...s.pribeh }; for (const k of Object.keys(m.pribeh)) pribeh[k] = (pribeh[k] || 0) | m.pribeh[k];
    return { v: 1, ...obd('den', 'd'), ...obd('tyz', 't'), o: [...m.o, ...s.o], pribeh };
  },
});
const X_DOKUMENTY = [XVeci, XCesta];

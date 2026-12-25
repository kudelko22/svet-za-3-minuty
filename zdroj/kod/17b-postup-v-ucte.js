/* Postup v účte (5.17): misie, angličtina, rekordy a úrovne hier. V zariadení ostávajú v tých istých kľúčoch ako predtým (misie-, misie-uroven-, ang-,
   hra-, hra51-ur-, hry-pocet-, vždy s id dieťaťa) a appka číta len odtiaľ. Do účtu ide súhrn { mis, mu, ang, skup, hry, ur, poc }:
   dokument rodiny/{uid}/deti/{id}/hra/postup, samostatný, aby ho staršia appka pri ukladaní profilu dieťaťa nezmazala.
   Posiela a zlučuje ho 32-cloud-ukladanie.js (rad caka) podľa Zluc.postup v 03-zaklad-temy-body.js. */
const Postup = {
  MENEJ: ['pexeso', 'skladacka'], // hry, kde je lepší menší výsledok
  prazdny: () => ({ v: 1, mis: { hot: {}, den: '', dnes: '' }, mu: 0, ang: { dni: {}, den: '' }, skup: {}, hry: {}, ur: {}, poc: 0 }),
  // len platné údaje a najviac toľko, koľko dovolia pravidlá
  cisti(x) {
    x = x && typeof x === 'object' ? x : {}; const v = this.prazdny(), DEN = /^\d{4}-\d\d-\d\d$/, ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,19}$/;
    const den = d => typeof d === 'string' && DEN.test(d) ? d : '', cis = (n, max) => Number.isFinite(n) && n > 0 ? Math.min(max, Math.round(n)) : 0;
    const mapa = (m, re, f, max) => Object.fromEntries(Object.entries(m && typeof m === 'object' && !Array.isArray(m) ? m : {}).map(([k, y]) => [k, re.test(k) ? f(y) : null]).filter(([, y]) => y !== null).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-max));
    const mis = x.mis || {}, ang = x.ang || {};
    v.mis = { hot: mapa(mis.hot, ID, d => den(d) || null, 500), den: den(mis.den), dnes: typeof mis.dnes === 'string' && ID.test(mis.dnes) ? mis.dnes : '' }; v.mu = cis(x.mu, 3);
    v.ang = { dni: mapa(ang.dni, DEN, ch => cis(ch, 99), 1000), den: den(ang.den) };
    v.skup = mapa(x.skup, ID, y => y && cis(y.n, 1e6) ? { n: cis(y.n, 1e6), ch: cis(y.ch, 99) } : null, 60);
    v.hry = mapa(x.hry, ID, n => cis(n, 1e6) || null, 80); v.ur = mapa(x.ur, ID, n => cis(n, 99) || null, 80); v.poc = cis(x.poc, 1e6);
    return v;
  },
  hry: () => [...new Set(HRY.map(h => h.id)), 'zvieromix-v'], // zvieromix-v: druhý spôsob hry má vlastné úrovne (rekord je spoločný)
  // čo má dieťa v tomto zariadení
  stav(id) {
    const den = d => /^\d{4}-\d\d-\d\d$/.test(d || ''), o = k => { const d = S.get(k + '-' + id, null); return d && typeof d === 'object' ? d : {}; }, m = o('misie'), a = o('ang'), zo = (e, f) => Object.fromEntries(Object.entries(e && typeof e === 'object' ? e : {}).map(([k, y]) => [k, f(y || {})]));
    const cisla = pred => Object.fromEntries(this.hry().map(h => [h, S.get(pred + h + '-' + id, null)]).filter(([, n]) => n != null).map(([h, n]) => [h, +n]));
    return this.cisti({ mis: { hot: zo(m.hotove, y => den(y.kedy) ? y.kedy : den(m.bodyDen) ? m.bodyDen : '2026-01-01'), den: m.bodyDen, dnes: m.dnesMisia }, mu: S.get('misie-uroven-' + id, 0), ang: { dni: zo(a.dni, y => +y.ch || 0), den: a.bodyDen }, skup: a.skup,
      hry: cisla('hra-'), ur: cisla('hra51-ur-'), poc: S.get('hry-pocet-' + id, 0) });
  },
  // každá zmena týchto kľúčov ide cez toto; odmena = { k: 'm' (misia) alebo 'a' (angličtina) a deň, n: pripísané hviezdy }, aby sa hviezdy za ten istý deň nezapočítali z dvoch zariadení
  zmen(id, zapis, odmena) { zapis(); const C = typeof window !== 'undefined' && window.Cloud; if (id && C && C.postupZmena) C.postupZmena(id, odmena || null); },
  // to, čo prišlo z účtu, sa pridá k tomu, čo je v zariadení; nič sa neuberá. Vráti true, keď sa niečo zmenilo.
  prevezmi(id, v) {
    const tu = this.stav(id), n = Zluc.postup(tu, tu, this.cisti(v)); n.poc = Math.max(n.poc, tu.poc); n.mu = n.mu || tu.mu;
    for (const g of Object.keys(tu.skup)) if (n.skup[g].n < tu.skup[g].n) n.skup[g] = tu.skup[g];
    if (Zluc.kan(n) === Zluc.kan(tu)) return false;
    const inak = c => Zluc.kan(n[c]) !== Zluc.kan(tu[c]);
    if (inak('mis')) {
      const m = S.get('misie-' + id, null) || {}, h = { ...(m.hotove || {}) };
      for (const [k, kedy] of Object.entries(n.mis.hot)) { const x = MISIE.find(y => y.id === k), t = (h[k] && h[k].t) || (x && x.t); if (t) h[k] = { kedy, t }; }
      S.set('misie-' + id, { ...m, hotove: h, bodyDen: n.mis.den, ...(n.mis.dnes ? { dnesMisia: n.mis.dnes } : {}) });
    }
    if (inak('ang') || inak('skup')) {
      const a = S.get('ang-' + id, null) || {}, dni = { ...(a.dni || {}) }; for (const [k, ch] of Object.entries(n.ang.dni)) dni[k] = { ch };
      S.set('ang-' + id, { ...a, dni, bodyDen: n.ang.den, bezChyby: Math.max(a.bezChyby || 0, Object.values(dni).filter(y => !y.ch).length), skup: { ...(a.skup || {}), ...n.skup } });
    }
    if (inak('mu')) S.set('misie-uroven-' + id, n.mu);
    for (const [c, pred] of [['hry', 'hra-'], ['ur', 'hra51-ur-']]) for (const [h, y] of Object.entries(n[c])) if (tu[c][h] !== y) S.set(pred + h + '-' + id, y);
    if (inak('poc')) S.set('hry-pocet-' + id, n.poc);
    return true;
  },
};

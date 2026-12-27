// pokrok zo starších verzií (pred prihlasovaním) dostane prvé dieťa
const staryOk = () => !S.get('stary-hotovo', false); // starý lokálny pokrok dostane len prvý účet na zariadení, potom sa už nepoužije
const STARY = { meno: S.get('meno', ''), vek: S.get('vek', 'mladsi'), body: S.get('body', 0), done: S.get('done', []), fav: S.get('fav', []), dni: S.get('dni', []),
  odznaky: S.get('odznaky', []), kedy: S.get('kedy', {}), chyby: S.get('chyby', []), vybrate: S.get('vybrate', []) }; // 5.1: aj odznaky a ich vyzdvihnutie
// 5.1: z čoho dostane dieťa v účte pokrok: aktívne dieťa, už uložené dieťa, alebo (len prvé dieťa, raz na zariadení) starý lokálny pokrok
const zakladPokroku = (u, id, stare) => id === st.dietaId ? st : stare || (u.prve && staryOk() && (STARY.body || STARY.done.length || STARY.odznaky.length) ? STARY : { body: 0, done: [], fav: [], dni: [] });
const bezZnacky = k => { const { _, ...x } = k || {}; return x; }; // kedy._ nie je téma, ale značky posledných zápisov (Zluc.presiel)
const pokrokDieta = z => ({ body: Math.max(0, Math.round(z.body || 0)), done: [...(z.done || [])], fav: [...(z.fav || [])], dni: (z.dni || []).slice(-400), odznaky: [...(z.odznaky || [])],
  kedy: bezZnacky(z.kedy), chyby: [...(z.chyby || [])], vybrate: [...(z.vybrate || [])] });
/* 5.17: jedno dieťa na dvoch zariadeniach. Do cloudu nejde celý profil (posledný zápis by zmazal postup z druhého zariadenia), ale len to,
   čo sa na tomto zariadení zmenilo od spoločného základu; cloud zmeny z oboch zariadení spočíta (32-cloud-ukladanie.js).
   Tu sú len výpočty bez databázy, skúša ich test.js. */
const ZLUC_ZOZNAMY = { done: 500, fav: 500, odznaky: 200, vybrate: 200, dni: 400 }; // pole: najviac koľko (firestore.rules)
const Zluc = {
  kopia: x => JSON.parse(JSON.stringify(x)),
  odtlac: d => Zluc.kopia({ meno: d.meno || '', vek: d.vek, avatar: d.avatar || {}, ...pokrokDieta(d) }),
  // čo pribudlo medzi základom z a stavom d; null = nič
  rozdiel(z, d) {
    z = Zluc.odtlac(z); d = Zluc.odtlac(d); const r = { nastav: {}, body: d.body - z.body, pridaj: {}, uber: {}, kedy: {} };
    for (const k of ['meno', 'vek']) if (d[k] !== z[k]) r.nastav[k] = d[k];
    const av = a => JSON.stringify(Object.keys(a).sort().map(k => [k, a[k]]));
    if (av(d.avatar) !== av(z.avatar)) r.nastav.avatar = d.avatar;
    if (JSON.stringify(d.chyby) !== JSON.stringify(z.chyby)) r.nastav.chyby = d.chyby.slice(-60); // otázky na zopakovanie: platí posledný zoznam
    for (const k of Object.keys(ZLUC_ZOZNAMY)) {
      const nove = [...new Set(d[k])].filter(x => !z[k].includes(x)), prec = k === 'fav' ? z[k].filter(x => !d[k].includes(x)) : [];
      if (nove.length) r.pridaj[k] = nove; if (prec.length) r.uber[k] = prec;
    }
    for (const k of Object.keys(d.kedy)) if (d.kedy[k] !== z.kedy[k]) r.kedy[k] = d.kedy[k];
    return r.body || [r.nastav, r.pridaj, r.uber, r.kedy].some(x => Object.keys(x).length) ? r : null;
  },
  // rozdiel r pripočítaný k stavu s (null = bez zmeny); výsledok je celý platný profil, zoznamy v dĺžke, akú cloud dovolí
  pouzi(s, r) {
    const v = Zluc.odtlac(s); if (!r) return v;
    Object.assign(v, Zluc.kopia(r.nastav)); v.body = Math.max(0, v.body + r.body); Object.assign(v.kedy, r.kedy);
    for (const k of Object.keys(ZLUC_ZOZNAMY)) { const m = ZLUC_ZOZNAMY[k], p = r.pridaj[k] || [], x = [...new Set([...v[k].filter(y => !(r.uber[k] || []).includes(y)), ...p])]; v[k] = k === 'dni' ? (p.length ? x.sort() : x).slice(-m) : x.slice(0, m); }
    return v;
  },
  // každý zápis má značku a v cloude ostáva posledných 20: keď sa odpoveď cloudu stratí, podľa nej sa isto vie, či zápis p prešiel
  znacka: (zn, i) => [...String(zn || '').split(' ').filter(Boolean), i].slice(-20).join(' '),
  presiel: (zn, p) => !!(p && p.i) && String(zn || '').split(' ').includes(p.i),
  // novší pokrok o, ktorý v cloude (s) prepísala stará appka: vráti rozdiel na doplnenie, null = nič nechýba. Opakovanie nič nepridá.
  chyba(o, s) {
    const r = Zluc.rozdiel(s, { ...o, meno: s.meno, vek: s.vek, avatar: s.avatar, chyby: s.chyby, fav: s.fav, dni: (s.dni || []).length >= 400 ? s.dni : o.dni }); if (!r) return null;
    r.body = Math.max(0, r.body); r.kedy = Object.fromEntries(Object.entries(r.kedy).filter(([k]) => !(s.kedy || {})[k]));
    return r.body || Object.keys(r.pridaj).length ? r : null;
  },
  kan: x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(q => [q, v[q]])) : v),
  /* Misie, angličtina a hry (Postup v 17b): z = spoločný základ, m = moje, s = v cloude. Splnené misie a dni angličtiny sa zjednotia, rekord a úroveň hry
     sú lepšie z oboch, počty sa spočítajú, náročnosť misií platí tá, ktorá sa zmenila. Nič z toho nikdy neubúda. */
  postup(z, m, s) {
    const C = x => Postup.cisti(x), B = C(z), L = C(m), R = C(s), v = C(s), plus = (l, b, r) => (r || 0) + Math.max(0, (l || 0) - (b || 0));
    const spoj = (a, b, f) => { const o = { ...b }; for (const k of Object.keys(a)) o[k] = k in b ? f(a[k], b[k], k) : a[k]; return o; };
    v.mis = { hot: spoj(L.mis.hot, R.mis.hot, (a, b) => a > b ? a : b), ...(L.mis.den > R.mis.den || (L.mis.den === R.mis.den && !R.mis.dnes) ? { den: L.mis.den, dnes: L.mis.dnes } : { den: R.mis.den, dnes: R.mis.dnes }) };
    if (L.mu && L.mu !== B.mu) v.mu = L.mu;
    v.ang = { dni: spoj(L.ang.dni, R.ang.dni, (a, b) => Math.min(a, b)), den: L.ang.den > R.ang.den ? L.ang.den : R.ang.den };
    for (const g of Object.keys(L.skup)) { const l = L.skup[g], b = B.skup[g] || { n: 0 }; if (l.n > b.n || !R.skup[g]) v.skup[g] = { n: Math.max(1, plus(l.n, b.n, (R.skup[g] || {}).n)), ch: l.ch }; }
    v.hry = spoj(L.hry, R.hry, (a, b, k) => Postup.MENEJ.includes(k) ? Math.min(a, b) : Math.max(a, b)); v.ur = spoj(L.ur, R.ur, (a, b) => Math.max(a, b)); v.poc = plus(L.poc, B.poc, R.poc);
    return C(v);
  },
  /* Hviezdy za misiu a kvízik dňa: hv = { 'm2026-12-25': 'značka:hviezdy značka:hviezdy' } v poradí, v akom prišli. Za jeden deň platí najvyššia odmena,
     takže každý ďalší má nárok len na to, o čo mal viac. Výsledok nezávisí od toho, koľkokrát sa zápis zopakuje. */
  odmeny(hv, moje) {
    const v = { ...(hv || {}) }, zn = x => x.split(':')[0];
    for (const [k, t] of Object.entries(moje || {})) { const je = String(v[k] || '').split(' ').filter(Boolean); v[k] = [...je, ...String(t).split(' ').filter(x => x && !je.some(y => zn(y) === zn(x)))].slice(0, 12).join(' '); }
    return Object.fromEntries(Object.entries(v).sort((a, b) => a[0].slice(1) < b[0].slice(1) ? -1 : 1).slice(-200));
  },
  // koľko z mojich pripísaných hviezd už za ten deň dalo iné zariadenie
  navyse(moje, hv) {
    let n = 0;
    for (const [k, t] of Object.entries(moje || {})) { const ja = String(t).split(' '); let naj = 0; for (const x of String((hv || {})[k] || '').split(' ')) { const h = +x.split(':')[1] || 0; if (ja.includes(x)) n += Math.min(h, naj); naj = Math.max(naj, h); } }
    return n;
  },
  // odmeny, ktoré ešte nie sú v zozname ine
  odmenyBez(hv, ine) {
    const v = {}; for (const [k, t] of Object.entries(hv || {})) { const je = String((ine || {})[k] || '').split(' '), x = t.split(' ').filter(y => y && !je.includes(y)); if (x.length) v[k] = x.join(' '); }
    return v;
  },
  /* Prepísala dedinku stará appka (do 5.16 posielala celú)? Kroky v mesiaci, truhličky a darované hviezdy nikdy neubúdajú, takže menej v cloude (s)
     ako naposledy (m) znamená prepísanie. Základ na zlúčenie je potom to, čo majú obe spoločné: z každej veci ostane viac. */
  prepisana(m, s) { const L = Dedinka.cisti(m), R = Dedinka.cisti(s); return R.cesta.mes < L.cesta.mes || (R.cesta.mes === L.cesta.mes && R.cesta.kroky < L.cesta.kroky) || R.truhly.otv < L.truhly.otv || R.truhly.temy < L.truhly.temy || R.dar < L.dar; },
  spolocne(m, s) {
    const L = Dedinka.cisti(m), R = Dedinka.cisti(s), v = Dedinka.cisti(s), rovn = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    for (const k of ['dar', 'minute', 'zem']) v[k] = Math.min(L[k], R[k]); v.hryHv = L.hryDen === R.hryDen ? Math.min(L.hryHv, R.hryHv) : 0;
    for (const c of ['miesta', 'izba']) for (const k of Object.keys(v[c])) if (!rovn(L[c][k], R[c][k])) delete v[c][k];
    const vsetky = d => { const o = { ...d.batoh }; for (const x of [...Object.values(d.miesta), ...Object.values(d.izba)]) o[x[0]] = (o[x[0]] || 0) + 1; return o; }, l = vsetky(L), r = vsetky(R), p = vsetky({ ...v, batoh: {} });
    v.batoh = {}; for (const id of Object.keys(r)) { const n = Math.min(l[id] || 0, r[id]) - (p[id] || 0); if (n > 0) v.batoh[id] = n; }
    for (const id of Object.keys(v.dary)) { v.dary[id] = Math.min(v.dary[id], L.dary[id] || 0); if (!v.dary[id]) delete v.dary[id]; }
    const mes = d => ({ ...(d.cesta.min || {}), [d.cesta.mes]: { s: d.cesta.kroky, v: d.cesta.vzate } }), a = mes(L), b = mes(R); v.cesta = { mes: L.cesta.mes < R.cesta.mes ? L.cesta.mes : R.cesta.mes, kroky: 0, vzate: [], min: {} };
    for (const k of Object.keys(a)) if (b[k]) { const s0 = Math.min(a[k].s, b[k].s), vz = (a[k].v || []).filter(x => (b[k].v || []).includes(x)); if (k === v.cesta.mes) { v.cesta.kroky = s0; v.cesta.vzate = vz; } else v.cesta.min[k] = { s: s0, v: vz }; }
    if (L.cesta.ul && R.cesta.ul && L.cesta.ul.t === R.cesta.ul.t) { const x = L.cesta.ul, y = R.cesta.ul; v.cesta.ul = { t: x.t, p: Object.fromEntries(Object.keys(x.p).filter(k => y.p[k]).map(k => [k, Math.min(x.p[k], y.p[k])])), h: x.h.filter(k => y.h.includes(k)), hry: x.hry.filter(k => y.hry.includes(k)) }; }
    for (const k of ['temy', 'otv', 'stupen']) v.truhly[k] = Math.min(L.truhly[k], R.truhly[k]);
    v.truhly.cakaju = []; for (const t of Object.keys(DED_TRUHLY)) for (let i = Math.min(...[L, R].map(d => d.truhly.cakaju.filter(x => x === t).length)); i > 0; i--) v.truhly.cakaju.push(t);
    return v;
  },
  /* Dedinka: z = spoločný základ, m = moja, s = v cloude. Pravidlo: žiadna vec ani hviezda sa nestratí. Počty kusov, minuté a darované hviezdy,
     kroky a truhličky sa spočítajú; keď obe zariadenia postavili niečo na to isté miesto, moja vec ide do batohu. */
  dedinka(z, m, s) {
    const C = x => Dedinka.cisti(x), B = C(z), L = C(m), R = C(s), v = C(s), plus = (l, b, r) => Math.max(0, (r || 0) + (l || 0) - (b || 0)), obe = (a, b) => [...new Set([...a, ...b])];
    v.minute = plus(L.minute, B.minute, R.minute); v.dar = plus(L.dar, B.dar, R.dar); v.zem = Math.max(L.zem, R.zem);
    const kusy = (d, batoh) => { const o = batoh ? { ...d.batoh } : {}; for (const x of [...Object.values(d.miesta), ...Object.values(d.izba)]) o[x[0]] = (o[x[0]] || 0) + 1; return o; };
    const kb = kusy(B, true), kl = kusy(L, true), kr = kusy(R, true), mam = {};
    for (const id of obe(Object.keys(kl), Object.keys(kr))) {
      let n = plus(kl[id], kb[id], kr[id]); const dl = (L.dary[id] || 0) - (B.dary[id] || 0), dr = (R.dary[id] || 0) - (B.dary[id] || 0);
      // vec, ktorá sa dá mať len raz, kúpená na oboch zariadeniach: ostane jedna a cena druhej sa vráti
      if (!DED_VEC[id].viac && n > 1 && (kl[id] || 0) > (kb[id] || 0) && (kr[id] || 0) > (kb[id] || 0)) { n = 1; if (dl + dr < 2) v.minute = Math.max(0, v.minute - DED_VEC[id].cena); }
      mam[id] = n; const g = Math.min(n, plus(L.dary[id], B.dary[id], R.dary[id])); if (g > 0) v.dary[id] = g; else delete v.dary[id];
    }
    // miesta: najprv to, čo som ja odobral alebo zmenil a druhý nechal tak, potom moje nové, kým sú voľné a kým ich mám čím obsadiť
    const rovn = (a, b) => JSON.stringify(a) === JSON.stringify(b), bunky = (k, id) => { const x = DED_KLUC.exec(k); return x && x[2] && DED_VEC[id].sirka === 2 ? [k, 'r' + x[1] + 'c' + (+x[2] + 1)] : [k]; }, nove = [];
    for (const cast of ['miesta', 'izba']) {
      for (const k of Object.keys(B[cast])) if (!rovn(L[cast][k], B[cast][k]) && rovn(R[cast][k], B[cast][k])) { if (L[cast][k] && L[cast][k][0] === B[cast][k][0]) v[cast][k] = L[cast][k]; else delete v[cast][k]; }
      for (const k of Object.keys(L[cast])) if (!B[cast][k] || B[cast][k][0] !== L[cast][k][0]) nove.push([cast, k]);
    }
    for (const [cast, k] of nove) {
      const x = L[cast][k], plne = new Set(Object.keys(v[cast]).flatMap(q => bunky(q, v[cast][q][0])));
      if ((kusy(v)[x[0]] || 0) < (mam[x[0]] || 0) && !bunky(k, x[0]).some(q => plne.has(q))) v[cast][k] = x;
    }
    const polozene = kusy(v); v.batoh = {};
    for (const id of obe(Object.keys(mam), Object.keys(polozene))) {
      const n = mam[id] || 0;
      for (const cast of ['miesta', 'izba']) for (const k of Object.keys(v[cast])) if (v[cast][k][0] === id && polozene[id] > n) { delete v[cast][k]; polozene[id]--; } // predané na druhom zariadení
      if (n > (polozene[id] || 0)) v.batoh[id] = n - (polozene[id] || 0);
    }
    // cesta: každý mesiac zvlášť
    const mesiace = d => { const o = { ...(d.cesta.min || {}) }; if (d.cesta.mes) o[d.cesta.mes] = { s: d.cesta.kroky, v: d.cesta.vzate }; return o; };
    const mb = mesiace(B), ml = mesiace(L), mr = mesiace(R), mm = {}, posl = [L.cesta.mes, R.cesta.mes].sort()[1];
    for (const k of obe(Object.keys(ml), Object.keys(mr))) {
      const b = mb[k] || { s: 0, v: [] }, l = ml[k], r = mr[k];
      if (l && r) mm[k] = { s: plus(l.s, b.s, r.s), v: obe(r.v || [], l.v || []) }; else if (!mb[k] || (l || r).s !== b.s || k === posl) mm[k] = l || r; // chýba len na jednom: tam je už celý vyzdvihnutý
    }
    // tú istú tému dňa dokončili obe zariadenia v ten istý deň: ráta sa raz
    const raz = L.truhly.den && L.truhly.den === R.truhly.den && B.truhly.den !== L.truhly.den ? 1 : 0;
    const ul = [L, R].map(d => d.cesta.ul).filter(Boolean).sort((a, b) => a.t < b.t ? -1 : 1).pop(), h = mm[posl] || { s: 0, v: [] };
    v.cesta = { mes: posl, kroky: Math.min(1e5, h.s), vzate: h.v.slice(0, DED_ZASTAVOK) };
    const stare = Object.keys(mm).filter(k => k !== posl && Math.floor(mm[k].s / DED_KROKOV) > (mm[k].v || []).length).sort().slice(-6);
    if (stare.length) v.cesta.min = Object.fromEntries(stare.map(k => [k, mm[k]]));
    if (ul) {
      const w = d => d.cesta.ul && d.cesta.ul.t === ul.t ? d.cesta.ul : { p: {}, h: [], hry: [] }, a = w(L), b = w(B), c = w(R);
      const u = { t: ul.t, p: {}, h: obe(c.h, a.h), hry: obe(c.hry || [], a.hry || []).slice(0, 20) };
      for (const x of DED_ULOHY) { const n = Math.max(0, plus(a.p[x.id], b.p[x.id], c.p[x.id]) - (raz && x.id === 'temy3' && a.p.temy3 > (b.p.temy3 || 0) && c.p.temy3 > (b.p.temy3 || 0) ? 1 : 0)); if (n) u.p[x.id] = n; if (n >= x.ciel && !u.h.includes(x.id)) { u.h.push(x.id); v.cesta.kroky = Math.min(1e5, v.cesta.kroky + x.kroky); } }
      v.cesta.ul = u;
    }
    // truhličky: čakajúce podľa druhu; za každé 3 témy dňa drevená, aj keď trojka vznikla až spočítaním; zlatá za ten istý stupeň stromu len raz
    const pocet = (d, t) => d.truhly.cakaju.filter(x => x === t).length, tri = d => Math.floor(d.truhly.temy / 3), t = v.truhly;
    t.temy = Math.max(L.truhly.temy, R.truhly.temy, plus(L.truhly.temy, B.truhly.temy, R.truhly.temy) - raz); t.otv = plus(L.truhly.otv, B.truhly.otv, R.truhly.otv); t.stupen = Math.max(L.truhly.stupen, R.truhly.stupen);
    const den = [L.truhly.den, R.truhly.den].filter(Boolean).sort().pop(); if (den) t.den = den;
    for (const typ of Object.keys(DED_TRUHLY)) {
      let n = plus(pocet(L, typ), pocet(B, typ), pocet(R, typ));
      if (typ === 'drevo') n = Math.max(0, n + Math.max(-raz, Math.floor(t.temy / 3) - tri(R) - tri(L) + tri(B)));
      if (typ === 'zlato') for (let i = Math.max(2, B.truhly.stupen + 1); i <= Math.min(L.truhly.stupen, R.truhly.stupen); i++) n = Math.max(0, n - 1);
      for (let i = pocet(R, typ); i < n && t.cakaju.length < 50; i++) t.cakaju.push(typ);
      for (let i = pocet(R, typ); i > n; i--) t.cakaju.splice(t.cakaju.indexOf(typ), 1);
    }
    v.hryDen = [L.hryDen, R.hryDen].sort()[1]; const hv = d => d.hryDen === v.hryDen ? d.hryHv : 0; v.hryHv = Math.min(1000, plus(hv(L), hv(B), hv(R)));
    return v;
  },
};
const st = {
  meno: '', vek: 'mladsi', fav: [], done: [], dni: [], body: 0, odznaky: [], kedy: {}, chyby: [], vybrate: [], dietaId: null, avatar: null,
  faza: 'nacitava', upravuje: null, view: 'domov', kat: '', skupina: '', q: '', flow: null, priatel: null, socTab: 'spravy', socTemy: false,
};
const main = document.getElementById('main');
const byId = id => T.find(t => t.id === id) || (typeof XObsah === 'undefined' ? undefined : XObsah.najdi(id)); // aj bonusové témy Svetom X (03w-x-obsah.js)
const teaser = t => (t.m.match(/^[^]*?[.?!](?=\s|$)/) || [t.m])[0]; // prvá veta; bez lookbehind, ten starší Safari (pred iOS 16.4) nepozná a celý skript by spadol
const bez = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mix = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
// kategórie pre vek dieťaťa; tie len pre jeho vek idú prvé
/* 4 veľké oblasti tém, v každej menšie kategórie (každá kategória patrí práve do jednej oblasti) */
const SKUPINY = [
  { id: 'priroda', nazov: 'Príroda a vesmír', c: '#16BFAE', ikona: () => IK_KAT.priroda, kat: ['zvieratka', 'priroda', 'cas', 'telo', 'vesmir', 'planeta', 'biologia'] },
  { id: 'ludia', nazov: 'Ľudia a život', c: '#FF6FA8', ikona: () => IK.rodina, kat: ['domacnost', 'zivot', 'bezpecne', 'psychologia', 'ekonomika', 'kultura'] },
  { id: 'svet', nazov: 'Svet a dejiny', c: '#FF8A3D', ikona: () => IK_KAT.planeta, kat: ['historia', 'dejiny', 'geografia', 'politika'] },
  { id: 'veda', nazov: 'Veda a technika', c: '#7C6CFF', ikona: () => IK_KAT.veda, kat: ['tvary', 'veda', 'technika', 'doprava', 'vynalezy', 'digital'] },
];
const skupinaKat = id => SKUPINY.find(g => g.kat.includes(id));
// 5.0: oblasti tém ako nálepky na mape: farba a ikona z palety (nie stará farba z SKUPINY.c), pásik prebratých tém
const SK_FARBA = { priroda: 'teal', ludia: 'coral', svet: 'sun', veda: 'violet' };
const SK_IKN = { priroda: 'zem', ludia: 'priatelia', svet: 'mapa', veda: 'raketa' };
const skFarba = (id, t = '-l') => `var(--${SK_FARBA[id] || 'sky'}${t})`;
const skupinaKarta = (g, kk, i) => {
  const k = g.kat.map(id => kk.find(x => x.id === id)).filter(Boolean), n = k.reduce((a, x) => a + x.n, 0), h = k.reduce((a, x) => a + x.hotovo, 0);
  return `<button class="nalepka skupina" style="--c:${skFarba(g.id)};--cd:${skFarba(g.id, '')};--j:${i}" data-skupina="${g.id}" aria-pressed="${st.skupina === g.id}"><span class="ikb">${ikn(SK_IKN[g.id] || 'kompas')}</span><b>${g.nazov}</b>
    <span class="pruh"><i style="width:${n ? Math.max(4, Math.round(h / n * 100)) : 0}%"></i></span><small class="cis">${h} z ${n} tém</small></button>`;
};
const kats = () => { const v = TV(); return Object.keys(KAT).map(id => ({ id, ...KAT[id], n: v.filter(t => t.k === id).length, hotovo: v.filter(t => t.k === id && st.done.includes(t.id)).length })).filter(k => k.n).sort((a, b) => !!b.vek - !!a.vek); };
const pre = q => st.vek === 'starsi' || q.v !== 's';
// témy pre vek dieťaťa: kategória alebo téma s vek: 'mladsi' / 'starsi' patrí len danému veku
const preVek = t => (!t.vek || t.vek === st.vek) && (!KAT[t.k].vek || KAT[t.k].vek === st.vek);
const TV = () => T.filter(t => t.k !== 'anglictina' && preVek(t));
// anglické lekcie sú mimo bežných tém: majú vlastné miesto Angličtina (bonus)
const ANGT = () => T.filter(t => t.k === 'anglictina' && preVek(t));
// väčšie deti: namiesto ľahkých nesprávnych odpovedí ťažšie (q.h); pôvodná otázka ostáva v povodna
const naVek = q => st.vek === 'starsi' && q.h ? { ...q, a: [q.a[0], ...q.h.map(t => ['', t])], povodna: q } : q;
// 4.8.2: obrázky pri odpovediach len keď ich má každá odpoveď otázky, inak písmená A–D (aby správna odpoveď nebola prázdna)
const pismenaOdpovedi = q => q.a.some(a => !String(a[0]).trim());
const dni = n => n === 1 ? 'deň' : n > 1 && n < 5 ? 'dni' : 'dní';
/* Precvičovanie (4.3): vynechaný deň sa dá zahrať dodatočne, ale bez hviezdičiek, série, stromu a odmien.
   Jeden príznak `precvic` na aktivite (téma, auto, angličtina); všetky miesta, čo niečo udeľujú, idú cez Precvic.teraz() / pripisBody(). */
const Precvic = {
  je: x => !!(x && x.precvic),
  teraz: () => Precvic.je(st.flow) || Precvic.je(st.auto) || Precvic.je(st.ang) || Precvic.je(st.misia),
  stitok: () => '<span class="chip tmavy precvic-stitok" style="--c:#CFE8FF">Len na precvičenie</span>',
  prazdne: () => ({ zisk: 0, noveOdznaky: [], noveOdmeny: [], noveHry: [], precvic: true }),
  poznamka: () => '<p class="precvic-pozn">Len na precvičenie: nedostaneš hviezdičky, séria ani strom sa nezmenia.</p>',
};
// 5.1.1: hlavička ukazuje hviezdy na míňanie (mešec dedinky), kým sa dedinka nenačíta, všetky hviezdy; hry sa odomykajú ďalej podľa všetkých získaných
function hviezdyNaMinanie() { return typeof Dedinka !== 'undefined' && st.dietaId && Dedinka.d && Dedinka.id === st.dietaId ? Dedinka.mesec() : st.body; }
function pripisBody(n) { if (!n || Precvic.teraz()) return 0; st.body += n; S.set('body', st.body); if (typeof Dedinka !== 'undefined') Dedinka.krok(n); return n; }
const denCislo = (dt = new Date()) => { const d = dt; return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
const temaDna = () => byId(Tyzden.temaDna(key(new Date())));

function seria() {
  let n = 0; const d = new Date();
  if (!st.dni.includes(key(d))) d.setDate(d.getDate() - 1);
  while (st.dni.includes(key(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// 5.0: karta témy ako výstrižok z atlasu: obrázok ako nalepená pohľadnica, perforácia, kategória, pečiatka Nová alebo Prebraté
// neskor === true (map(row) posiela poradie): obrázok doplní až doplnObrazky, aby dlhý zoznam nezamrzol; text je vždy rovnaký, nezmenený zoznam sa tak neprekreslí
function row(t, neskor) {
  const k = KAT[t.k], g = skupinaKat(t.k) || {}, hot = st.done.includes(t.id);
  return `<button class="row${hot ? ' hot' : ''}" data-start="${t.id}" style="--c:${skFarba(g.id)};--cd:${skFarba(g.id, '-d')}"><span class="thumb"${neskor === true ? ` data-obr="${t.id}">` : `>${svg(t)}`}</span>
    <span class="row-main"><span class="row-s">${k.nazov}${st.fav.includes(t.id) ? ikn('srdce') : ''}</span><span class="row-t">${t.t}</span></span>
    ${hot ? `<span class="row-ok" aria-label="Prebraté">${ikn('check')}</span>` : '<span class="pec row-nova">Nová</span>'}</button>`;
}

// odomknutý panel rodiča sa po vypršaní zámku sám zakryje (bez ťuknutia)
setInterval(() => { if (Rodic.odomknute && Date.now() > Rodic.do && /^rodic(Dieta|Nastavenia|X)?$/.test(st.faza)) render(); }, 15000);

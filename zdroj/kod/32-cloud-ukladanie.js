// pre panel rodiča: dieťa sa stane aktívnym (kvôli verejnému profilu) a spustia sa jeho priatelia a správy; zavri ich zastaví
Cloud.rodicDietaOtvor = id => { const d = Cloud.dieta(id); if (!d) return false; if (st.dietaId !== id) { Cloud.ulozHned(); nastavAktivne(d); } socStart(id); return true; };
Cloud.rodicDietaZavri = () => socZastav();

/* Dedinka (5.1): živý odber dokumentu hra/dedinka aktívneho dieťaťa. Server povie, že dokument nie je = migrácia starého účtu (štartová dedinka a
   uvítacia truhlička); prázdna odpoveď z pamäte sa ignoruje.
   5.17: neodoslané zmeny čakajú v caka.dedinka, viď nižšie. */
/* 5.17: ukladanie z viacerých zariadení. Každá zmena pokroku aj dedinky ostáva v zariadení (kľúč pokrok-caka- a dedinka-caka-), kým ju cloud nepotvrdí:
   { z: stav, od ktorého sa začalo, d: stav teraz, p: posledný pokus o zápis (d: čo posielal, i: jeho značka), o: novší stav, ktorý v cloude prepísala stará appka }.
   Pri odoslaní sa prečíta, čo je v cloude, rozdiel medzi z a d sa k tomu pripočíta (Zluc v 03-zaklad-temy-body.js) a zapíše sa výsledok.
   Dve zariadenia si tak nič neprepíšu a zmena sa nezapočíta dvakrát ani vtedy, keď sa odpoveď cloudu stratí (pokus p). */
const caka = { pokrok: {}, dedinka: {}, postup: {} }; // pokrok: aj hv = hviezdy za misiu a kvízik dňa, o ktorých cloud ešte nevie (Zluc.odmeny)
const postupZakaz = {}; // deti, ktorých hra/postup cloud neprijal (pravidlá ešte nie sú nasadené): ostáva v zariadení, skúsi sa o 10 minút
const zakazany = id => Date.now() - (postupZakaz[id] || 0) < 600000;
const neposlane = id => !!(caka.pokrok[id] || caka.dedinka[id] || (caka.postup[id] && !zakazany(id)) || xCaka(id));
let dedZaklad = null, posiela = null, odmietnute = '', dedZapisane = 0, znovaCas = null;
const kluceZariadenia = () => { try { return Object.keys(localStorage).filter(k => k.startsWith('svet3:')).map(k => k.slice(6)); } catch (e) { return []; } };
const zabudni = ktore => { Object.keys(S.mem).filter(ktore).forEach(k => delete S.mem[k]); kluceZariadenia().filter(ktore).forEach(k => { try { localStorage.removeItem('svet3:' + k); } catch (e) {} }); };
const rovnake = (a, b) => Zluc.kan(a) === Zluc.kan(b);
const dedTelo = x => Dedinka.telo.call({ d: Dedinka.cisti(x) });
// každá otvorená karta má vlastné kľúče a drží zámok so svojím menom; čo ostalo po zavretej karte, prevezme ďalšia
const KARTA = Math.random().toString(36).slice(2, 8), zamky = navigator.locks; let poradieZapisu = 0, odlozene = false;
const novaZnacka = () => KARTA + '.' + (++poradieZapisu).toString(36);
if (zamky) zamky.request('svet3-karta-' + KARTA, () => new Promise(() => {})).catch(() => {});
function cakaUloz(co, id) { const k = co + '-caka-' + id + '-' + KARTA, c = caka[co][id]; if (c) S.set(k, c); else zabudni(x => x === k); }
function cakaPridaj(id, z, d) {
  const r = Zluc.rozdiel(z, d), c = caka.pokrok[id]; if (!r) return;
  caka.pokrok[id] = c ? { ...c, d: Zluc.pouzi(c.d, r) } : { z, d }; cakaUloz('pokrok', id);
}
function pokrokOznac() { if (!zaklad) return; const d = Zluc.odtlac(st); cakaPridaj(st.dietaId, zaklad, d); zaklad = d; }
function dedinkaOznac(id) { const d = Zluc.kopia(Dedinka.telo()); caka.dedinka[id] = caka.dedinka[id] ? { ...caka.dedinka[id], d } : { z: dedZaklad, d }; cakaUloz('dedinka', id); }
/* Misie, angličtina a hry (Postup v 17b) sú v zariadení vo svojich kľúčoch. postup-stav- je stav, ktorý už je zaradený alebo v cloude; čo je v kľúčoch navyše,
   sa zaradí. Tak sa prenesú údaje spred 5.17 (stav ešte nie je) aj to, čo zapísala stará appka v inej karte. */
function postupZarad(id) {
  const k = 'postup-stav-' + id, d = Postup.stav(id), z = S.get(k, null) || Postup.prazdny(), c = caka.postup[id]; if (rovnake(z, d)) return false;
  const n = c ? { ...c, d: Zluc.postup(z, d, c.d) } : { z, d }; caka.postup[id] = n; cakaUloz('postup', id); S.set(k, d);
  if (k in S.mem) { if (c) n.d = { ...n.d, poc: c.d.poc, skup: c.d.skup }; else n.z = { ...n.z, poc: d.poc, skup: d.skup }; cakaUloz('postup', id); } // plná pamäť: stav sa nezapísal a po otvorení by sa počty pripočítali znova, preto počkajú
  return true;
}
// samotné počítadlo hier nestojí za zápis po každej hre: ide s ďalšou zmenou, po piatich hrách alebo pri odchode z appky
let postupHned = true;
const postupZrely = c => postupHned || !!c.p || c.d.poc - c.z.poc >= 5 || !rovnake({ ...c.z, poc: 0 }, { ...c.d, poc: 0 });
Cloud.postupZmena = (id, odmena) => {
  if (!Cloud.pouzivatel) return; const c = caka.pokrok[id];
  if (odmena && c) { caka.pokrok[id] = { ...c, hv: Zluc.odmeny(c.hv, { [odmena.k]: novaZnacka() + ':' + odmena.n }) }; cakaUloz('pokrok', id); } // hviezdy a ich značka idú do cloudu jedným zápisom
  if (postupZarad(id)) { clearTimeout(casovacPostupu); casovacPostupu = setTimeout(posli, 1500); }
};
// neodoslané zmeny zo zavretých kariet (zatvorenie, pád, výpadok internetu)
async function cakaObnov(deti) {
  let otvorene = []; try { if (zamky) otvorene = (await zamky.query()).held.map(x => x.name.replace('svet3-karta-', '')); } catch (e) {}
  const ok = { pokrok: x => x && typeof x === 'object' && Array.isArray(x.done), dedinka: x => x && typeof x === 'object' && x.miesta && typeof x.miesta === 'object' && !!x.cesta, postup: x => x && typeof x === 'object' && !!x.mis };
  for (const d of deti) for (const co of ['pokrok', 'dedinka', 'postup']) for (const k of kluceZariadenia().filter(x => x.startsWith(co + '-caka-' + d.id + '-'))) {
    const karta = k.split('-').pop(); if (karta === KARTA || otvorene.includes(karta)) continue;
    const n = S.get(k, null), c = caka[co][d.id];
    if (c && n && n.p) { odlozene = true; continue; } // najprv treba zistiť, či jej pokus prešiel: príde na rad po odoslaní tejto
    zabudni(x => x === k);
    if (!n || !ok[co](n.d) || !(ok[co](n.z) || (co === 'dedinka' && n.z === null))) continue;
    if (n.p && !(ok[co](n.p.d) && n.p.i)) delete n.p; if (n.o && !ok[co](n.o)) delete n.o;
    caka[co][d.id] = !c ? n : co === 'pokrok' ? { ...c, d: Zluc.pouzi(c.d, Zluc.rozdiel(n.z, n.d)), hv: Zluc.odmeny(c.hv, n.hv) } : co === 'postup' ? { ...c, d: Zluc.postup(n.z, n.d, c.d) } : { ...c, d: dedTelo(Zluc.dedinka(n.z || n.d, n.d, c.d)) };
    cakaUloz(co, d.id);
  }
  for (const d of deti) postupZarad(d.id);
}
// profil z cloudu doplnený o to, čo sa ešte neodoslalo
function sNeodoslanym(x) {
  const c = caka.pokrok[x.id]; if (!c) return { ...x, kedy: bezZnacky(x.kedy) };
  const presiel = Zluc.presiel((x.kedy || {})._, c.p), y = c.o ? Zluc.pouzi(x, Zluc.chyba(c.o, x)) : x;
  return { ...x, ...Zluc.pouzi(y, Zluc.rozdiel(presiel ? c.p.d : c.z, c.d)) };
}
async function posliPostup(u, id) {
  const c = caka.postup[id], kde = doc(db, 'rodiny', u.uid, 'deti', id, 'hra', 'postup');
  const nove = await runTransaction(db, async t => {
    const q = await t.get(kde), x = q.exists() ? q.data() : null, z = Zluc.presiel(x && x.zn, c.p) ? c.p.d : c.z, i = novaZnacka();
    const n = x ? Zluc.postup(z, c.d, x) : Postup.cisti(c.d); if (x && rovnake(Postup.cisti(x), n)) return n;
    if (caka.postup[id]) { caka.postup[id] = { ...caka.postup[id], z, p: { d: c.d, i } }; cakaUloz('postup', id); }
    const telo = { ...n, hv: (x && x.hv) || {}, zn: Zluc.znacka(x && x.zn, i), upravene: serverTimestamp() };
    if (x) t.update(kde, telo); else t.set(kde, telo);
    return n;
  }, { maxAttempts: 1 });
  const teraz = caka.postup[id]; if (!teraz) return;
  const ostalo = !rovnake(teraz.d, c.d), vysledok = ostalo ? Zluc.postup(c.d, teraz.d, nove) : nove; // čo pribudlo počas odosielania
  if (ostalo) caka.postup[id] = { z: nove, d: vysledok }; else delete caka.postup[id]; if (!Object.keys(caka.postup).length) postupHned = false;
  cakaUloz('postup', id); postupPrevezmi(id, vysledok);
}
function postupPrevezmi(id, v) {
  postupZarad(id); // čo je v zariadení a ešte nie je zaradené, sa nesmie schovať za nový stav
  const inak = Postup.prevezmi(id, v); if (!inak) return; S.set('postup-stav-' + id, Postup.stav(id));
  if (st.dietaId !== id || st.faza !== 'appka' || st.flow || st.hra || st.auto || st.ang || st.misia) return;
  if (['domov', 'misia', 'anglictina', 'hry', 'ja'].includes(st.view)) { render(); main.classList.remove('anim'); }
}
function postupStop() { if (odberPostupu) { odberPostupu(); odberPostupu = null; } postupId = null; }
function postupStart(id) {
  if (!Cloud.pouzivatel || postupId === id) return;
  postupStop(); postupId = id; if (postupZarad(id)) posli();
  odberPostupu = onSnapshot(doc(db, 'rodiny', Cloud.pouzivatel.uid, 'deti', id, 'hra', 'postup'), s => {
    if (postupId !== id) return; const c = caka.postup[id];
    if (s.exists()) { const x = s.data(); postupPrevezmi(id, c ? Zluc.postup(Zluc.presiel(x.zn, c.p) ? c.p.d : c.z, c.d, x) : x); return; }
    const d = Postup.stav(id); if (!s.metadata.fromCache && !c && Cloud.dieta(id) && !rovnake(d, Postup.prazdny())) { caka.postup[id] = { z: Postup.prazdny(), d }; cakaUloz('postup', id); posli(); } // v cloude nie je nič, v zariadení áno
  }, () => { /* bez spojenia: v zariadení ostáva, čo tam je */ });
}
/* Pokrok. Ak sú v ňom hviezdy za misiu alebo kvízik dňa (c.hv), v tom istom zápise sa pozrie a doplní aj hra/postup: čo za ten deň už dalo iné zariadenie,
   sa nepripočíta druhýkrát (Zluc.navyse). Jeden zápis preto, aby sa nikdy nezapísala značka odmeny bez hviezd. */
async function posliPokrok(u, id) {
  const c = caka.pokrok[id], kde = doc(db, 'rodiny', u.uid, 'deti', id), kdeP = doc(kde, 'hra', 'postup'), hv = c.hv && Object.keys(c.hv).length && !zakazany(id) ? c.hv : null; let zapisane = false;
  const nove = await runTransaction(db, async t => { // jeden pokus: opakuje posli, aby sa vždy najprv zistilo, či predošlý prešiel
    const q = await t.get(kde); if (!q.exists()) return null; // dieťa medzitým niekto odstránil
    const qp = hv && await t.get(kdeP), x = qp && qp.exists() ? qp.data() : null, h = hv && Zluc.odmeny(x && x.hv, hv);
    const s = q.data(), zn = (s.kedy || {})._, z = Zluc.presiel(zn, c.p) ? c.p.d : c.z, i = novaZnacka();
    const moje = hv ? { ...c.d, body: Math.max(Math.min(z.body, c.d.body), c.d.body - Zluc.navyse(hv, h)) } : c.d;
    const o = c.o && Zluc.chyba(c.o, s), r = Zluc.rozdiel(z, moje), n = Zluc.pouzi(o ? Zluc.pouzi(s, o) : s, r), znacky = hv && !rovnake((x && x.hv) || {}, h);
    zapisane = !!(o || r); if (!zapisane && !znacky) return n; // všetko tam už je, netreba zapisovať
    if (caka.pokrok[id]) { caka.pokrok[id] = { ...caka.pokrok[id], z, p: { d: moje, i } }; cakaUloz('pokrok', id); }
    const kedy = Object.keys(n.kedy).length < 500 ? { ...n.kedy, _: Zluc.znacka(zn, i) } : n.kedy; // pravidlá: najviac 500 položiek
    if (zapisane) t.update(kde, { ...n, kedy, ...(Number.isInteger(s.poradie) ? {} : { poradie: Date.now() }), verzia: 5, upravene: serverTimestamp() });
    if (znacky && x) t.update(kdeP, { hv: h, upravene: serverTimestamp() }); else if (znacky) t.set(kdeP, { ...Postup.prazdny(), hv: h, zn: '', upravene: serverTimestamp() });
    return n;
  }, { maxAttempts: 1 }).catch(e => { if (hv && e && e.code === 'permission-denied') { postupZakaz[id] = Date.now(); return posliPokrok(u, id).then(() => false); } throw e; }); // hviezdy na misie nečakajú: idú bez porovnania
  if (nove === false) return;
  const teraz = caka.pokrok[id], zv = Zluc.odmenyBez(teraz && teraz.hv, c.hv);
  if (nove && teraz && Zluc.rozdiel(c.d, teraz.d)) caka.pokrok[id] = { z: c.d, d: teraz.d, ...(Object.keys(zv).length ? { hv: zv } : {}) }; else delete caka.pokrok[id]; // čo pribudlo počas odosielania
  cakaUloz('pokrok', id);
  if (nove && !zapisane && !caka.pokrok[id]) { const x = Cloud.dieta(id); if (x) { Object.assign(x, nove); if (st.dietaId === id && st.faza === 'appka') prevezmi(x); } } // bez zápisu nepríde ani nová snímka
}
async function posliDedinku(u, id) {
  const c = caka.dedinka[id], dieta = doc(db, 'rodiny', u.uid, 'deti', id), kde = doc(dieta, 'hra', 'dedinka');
  const nove = await runTransaction(db, async t => {
    const q = await t.get(kde), s = q.exists() ? dedTelo(q.data()) : null, zn = s && (q.data().cesta || {}).z, i = novaZnacka();
    let n = c.d, z = c.z;
    if (s && Zluc.presiel(zn, c.p)) { z = c.p.d; n = dedTelo(Zluc.dedinka(z, c.d, s)); } // predošlý pokus prešiel, len sa stratila odpoveď
    else if (s) { const y = c.o && Zluc.prepisana(c.o, s) ? Zluc.dedinka(Zluc.spolocne(c.o, s), c.o, s) : s; n = dedTelo(c.z ? Zluc.dedinka(c.z, c.d, y) : y); }
    const strop = b => Math.max(0, (b || 0) - n.start + n.dar), znam = surove.find(x => x.id === id);
    if (n.minute > strop(znam && znam.body)) { // tie isté hviezdy minuté na dvoch zariadeniach: veci ostanú, mešec neklesne pod nulu (pravidlo cloudu)
      const x = await t.get(dieta); if (!x.exists()) return null; n = { ...n, minute: Math.min(n.minute, strop(x.data().body)) };
    }
    if (s && rovnake(s, n)) return n;
    if (caka.dedinka[id]) { caka.dedinka[id] = { ...caka.dedinka[id], z, p: { d: c.d, i } }; cakaUloz('dedinka', id); }
    t.set(kde, { ...n, cesta: { ...n.cesta, z: Zluc.znacka(zn, i) }, upravene: serverTimestamp() });
    return n;
  }, { maxAttempts: 1 });
  dedZapisane = Date.now(); const teraz = caka.dedinka[id];
  if (!nove || !teraz) { delete caka.dedinka[id]; cakaUloz('dedinka', id); return; }
  const ostalo = !rovnake(teraz.d, c.d), vysledok = ostalo ? dedTelo(Zluc.dedinka(c.d, teraz.d, nove)) : nove; // čo pribudlo počas odosielania
  if (ostalo) caka.dedinka[id] = { z: nove, d: vysledok }; else delete caka.dedinka[id];
  cakaUloz('dedinka', id);
  if (dedinkaId !== id) { S.set(Dedinka.kluc(id), vysledok); return; }
  dedZaklad = nove;
  if (st.dietaId === id && Dedinka.id === id && Dedinka.d && !rovnake(dedTelo(Dedinka.d), vysledok)) { Dedinka.prevezmi(id, vysledok); dedinkaPrekresli(); }
}
// odošle všetko, čo čaká: najprv pokrok, potom dedinka (pravidlo cloudu: minuté <= hviezdy + dar), nakoniec misie, angličtina a hry. Naraz beží len jedno odosielanie.
function posli() {
  if (posiela) return posiela;
  const C = Cloud, u = C.pouzivatel, volne = (co, id) => C.dieta(id) && co + JSON.stringify(caka[co][id].d) !== odmietnute;
  const dalsie = () => { if (C.pouzivatel !== u || C.zmazRozrobene) return null; for (const co of ['pokrok', 'dedinka', 'postup']) for (const id of Object.keys(caka[co])) if (volne(co, id) && !(co === 'dedinka' && caka.pokrok[id]) && !(co === 'postup' && (zakazany(id) || !postupZrely(caka.postup[id])))) return [co, id]; return null; };
  if (!u || !dalsie()) return Promise.resolve();
  clearTimeout(znovaCas);
  const beh = (async () => {
    if (!navigator.onLine) { Cloud.stavUlozenia = 'Uložené v telefóne, do cloudu sa pošle, keď bude internet.'; obnovStav(); }
    await waitForPendingWrites(db); // nové dieťa vytvorené bez internetu musí byť v cloude skôr než jeho pokrok
    for (let x, pokus = 0; (x = dalsie()) || odlozene;) {
      if (!x) { odlozene = false; await cakaObnov(C.deti); if (odlozene && !dalsie()) break; continue; }
      const [co, id] = x, d = caka[co][id].d;
      try { await ({ postup: posliPostup, pokrok: posliPokrok, dedinka: posliDedinku })[co](u, id); pokus = 0; }
      catch (e) {
        if (e && /^(aborted|failed-precondition)$/.test(e.code) && pokus < 5) { await new Promise(r => setTimeout(r, 150 * 2 ** pokus++ * (1 + Math.random()))); continue; } // zapisovalo práve aj iné zariadenie
        if (co === 'postup' && e && /^(permission-denied|invalid-argument)$/.test(e.code)) { postupZakaz[id] = Date.now(); continue; } // pokrok a dedinka fungujú ďalej
        if (!e || e.code !== 'permission-denied') throw e;
        odmietnute = co + JSON.stringify(d); if (caka[co][id]) { delete caka[co][id].p; cakaUloz(co, id); }
        Cloud.stavUlozenia = 'Neuložené: ' + chybaText(e); obnovStav(); return;
      }
    }
    if (!Object.keys(caka.pokrok).length) { Cloud.stavUlozenia = Object.keys(caka.postup).some(zakazany) ? 'Hviezdy a témy sú v cloude ✓ Misie a rekordy sú zatiaľ len v tomto zariadení.' : 'Všetko je uložené v cloude ✓'; obnovStav(); }
  })().catch(() => { // bez siete: skúsi sa znova o chvíľu alebo hneď, keď sa ozve cloud
    if (C.pouzivatel === u) { Cloud.stavUlozenia = 'Uložené v telefóne, do cloudu sa pošle, keď bude internet.'; obnovStav(); clearTimeout(znovaCas); znovaCas = setTimeout(posli, 20000); }
  }).finally(() => { if (posiela === beh) posiela = null; });
  posiela = beh; return beh;
}
addEventListener('online', () => setTimeout(posli, 1000));
// je v cloude už všetko? (pred odhlásením)
async function vsetkoUlozene() {
  try { postupHned = true; await waitForPendingWrites(db); await posli(); await posli(); await xPosli(); return !Cloud.deti.some(x => neposlane(x.id)); } catch (e) { return false; }
}
let surove = []; // profily detí presne tak, ako sú v cloude (bez neodoslaných zmien)
/* Staršia verzia appky (do 5.16) posiela celý profil, takže zariadenie, ktoré bolo dlho bez internetu, môže v cloude prepísať novší pokrok starým.
   Témy, dni, odznaky ani hviezdy nikdy neubúdajú: ak sme ich v cloude už videli a zmizli, doplnia sa. */
function pokrokDopln(teraz) {
  const u = Cloud.pouzivatel;
  for (const d of teraz) {
    const o = surove.find(x => x.id === d.id); if (!o || !Zluc.chyba(o, d)) continue;
    setTimeout(() => { // o chvíľu, keby to bola len oneskorená odpoveď
      const x = Cloud.pouzivatel === u && surove.find(y => y.id === d.id); if (!x || !Zluc.chyba(o, x)) return;
      const n = Zluc.odtlac(x); caka.pokrok[d.id] = { ...(caka.pokrok[d.id] || { z: n, d: n }), o: Zluc.odtlac(o) }; cakaUloz('pokrok', d.id); posli();
    }, 3000);
  }
}
function dedinkaPrekresli() { if (st.faza === 'appka' && st.view === 'domov') renderTicho(); else if (st.faza === 'appka') paintHead(); }
function dedinkaStop() {
  postupStop(); xDietaZastav();
  if (odberDedinky) { odberDedinky(); odberDedinky = null; }
  clearTimeout(casovacDedinky); casovacDedinky = null; dedinkaId = null; dedZaklad = null;
}
function dedinkaStart(id) {
  if (!Cloud.pouzivatel || dedinkaId === id) return;
  dedinkaStop(); dedinkaId = id; const uid = Cloud.pouzivatel.uid;
  const c = caka.dedinka[id], tu = S.get(Dedinka.kluc(id), null);
  if (c) Dedinka.prevezmi(id, c.d); else if (tu) dedZaklad = dedTelo(tu);
  let posledna = null;
  const prislo = snap => {
    posledna = snap; if (dedinkaId !== id || st.dietaId !== id) return;
    if (snap.exists() && !snap.metadata.fromCache && !snap.metadata.hasPendingWrites && dedZaklad && Dedinka.id === id && Dedinka.d && Zluc.prepisana(dedZaklad, snap.data())) {
      if (Date.now() - dedZapisane < 5000) { setTimeout(() => { if (posledna === snap) prislo(snap); }, 5000); return; } // asi odpoveď spred nášho posledného zápisu, novšia ešte príde
      caka.dedinka[id] = { ...(caka.dedinka[id] || { z: dedZaklad, d: Zluc.kopia(dedZaklad) }), o: dedZaklad }; cakaUloz('dedinka', id);
    }
    if (caka.dedinka[id] && (snap.exists() || S.get(Dedinka.kluc(id), null))) { if (!snap.metadata.fromCache) posli(); return; } // vlastné zmeny sa najprv zlúčia
    if (snap.exists()) {
      if (snap.metadata.hasPendingWrites || (snap.metadata.fromCache && Dedinka.id === id && Dedinka.d)) return; // kópia databázy môže byť staršia ako tá v zariadení
      const nove = dedTelo(snap.data()); dedZaklad = nove;
      if (Dedinka.id !== id || !Dedinka.d || !rovnake(dedTelo(Dedinka.d), nove)) { Dedinka.prevezmi(id, nove); dedinkaPrekresli(); }
    } else if (!snap.metadata.fromCache) { Dedinka.zaloz(id); if (caka.dedinka[id]) { caka.dedinka[id].z = Zluc.kopia(caka.dedinka[id].d); cakaUloz('dedinka', id); } if (st.faza === 'appka') paintHead(); } // hlavička ukazuje mešec dedinky
  };
  odberDedinky = onSnapshot(doc(db, 'rodiny', uid, 'deti', id, 'hra', 'dedinka'), { includeMetadataChanges: true }, prislo, () => { /* bez dedinky (pravidlá ešte nenasadené alebo bez siete) appka funguje ďalej, dedinka je len v zariadení */ });
}
function ulozDedinkuHned() {
  clearTimeout(casovacDedinky); casovacDedinky = null;
  if (!Cloud.pouzivatel) return;
  if (casovac) { clearTimeout(casovac); ulozAktivne(); } // najprv pokrok (body), potom dedinka
  posli();
}
function nastavAktivne(d) {
  Object.assign(st, {
    dietaId: d.id, meno: d.meno || '', vek: d.vek === 'starsi' ? 'starsi' : 'mladsi', avatar: { ...AV_ZAKLAD, ...(d.avatar || nahodnyAvatar()) },
    body: d.body || 0, done: [...(d.done || [])], fav: [...(d.fav || [])], dni: [...(d.dni || [])], odznaky: [...(d.odznaky || [])],
    kedy: bezZnacky(d.kedy), chyby: [...(d.chyby || [])], vybrate: [...(d.vybrate || [])],
  });
  zaklad = Zluc.odtlac(st);
  dedinkaStart(d.id); postupStart(d.id); xDieta(d.id);
}
// nové dieťa: celý profil. Existujúcemu sa posielajú len zmeny (posli), aby zápis z jedného zariadenia nezmazal postup z druhého.
function zapis(id, d) {
  const z = setDoc(doc(db, 'rodiny', Cloud.pouzivatel.uid, 'deti', id), {
    meno: d.meno, vek: d.vek, avatar: d.avatar, body: d.body, done: d.done, fav: d.fav, dni: d.dni, odznaky: d.odznaky || [], kedy: d.kedy || {}, chyby: d.chyby || [], vybrate: d.vybrate || [],
    poradie: d.poradie, verzia: 5, upravene: serverTimestamp(),
  });
  sledujZapis(z);
}
function sledujZapis(z) {
  if (!navigator.onLine) { Cloud.stavUlozenia = 'Uložené v telefóne, do cloudu sa pošle, keď bude internet.'; obnovStav(); }
  z.then(() => { Cloud.stavUlozenia = 'Všetko je uložené v cloude ✓'; obnovStav(); },
    e => { Cloud.stavUlozenia = 'Neuložené: ' + chybaText(e); obnovStav(); });
}
// Súhrn o používaní pre vlastníka (admin.html): e-mail, počty a id tém, bez mien detí a obsahu; pravidlá `statistiky/{uid}`.
// Len so súhlasom rodiča (panel rodiča, Súkromie a údaje): bez neho sa nič nezbiera ani nečíta zo zariadenia (zákon 452/2021 § 109).
const statPovolene = () => !!Cloud.pouzivatel && S.get('stat-' + Cloud.pouzivatel.uid, false) === true;
let statOtlacok = '';
function zapisStat() {
  try {
    if (!statPovolene() || !Cloud.deti.length) return;
    const dnes = key(new Date()), D = /^\d{4}-\d\d-\d\d$/;
    const dni = [...new Set(Cloud.deti.flatMap(x => x.dni || []).concat(dnes))].filter(x => D.test(x)).sort();
    const hry = [...new Set([...(S.get('statHry', []) || []), ...HRY_VID().filter(h => S.get(rekordKluc(h.id), null) != null).map(h => h.id)])].slice(0, 60);
    S.set('statHry', hry);
    const ang = Math.max(S.get('statAng', 0) || 0, Object.keys(Ang.data().dni || {}).length); S.set('statAng', ang);
    const pri = Math.max(S.get('statPri', 0) || 0, Object.keys(Soc.priatelia || {}).length); S.set('statPri', pri);
    const d = {
      od: dni[0], posledne: dnes, verzia: VERZIA_APPKY, nazov: String(VERZIA_NAZOV).slice(0, 12),
      mladsi: Cloud.deti.filter(x => x.vek !== 'starsi').length, starsi: Cloud.deti.filter(x => x.vek === 'starsi').length,
      temy: Cloud.deti.reduce((a, x) => a + (x.done || []).length, 0),
      done: [...new Set(Cloud.deti.flatMap(x => x.done || []))].slice(0, 500), fav: [...new Set(Cloud.deti.flatMap(x => x.fav || []))].slice(0, 500),
      hry, ang, priatelia: pri, dni: dni.slice(-60), email: String(Cloud.pouzivatel.email || '').slice(0, 120),
    };
    const o = JSON.stringify(d); if (o === statOtlacok) return; statOtlacok = o;
    setDoc(doc(db, 'statistiky', Cloud.pouzivatel.uid), { ...d, upravene: serverTimestamp() }).catch(() => { statOtlacok = ''; });
  } catch (e) { /* štatistiky nikdy nesmú rozbiť ukladanie */ }
}
function ulozAktivne() {
  casovac = null;
  const d = Cloud.deti.find(x => x.id === st.dietaId);
  if (!d || !Cloud.pouzivatel) return;
  pokrokOznac();
  Object.assign(d, { meno: st.meno, vek: st.vek, avatar: st.avatar, body: Math.max(0, Math.round(st.body || 0)), done: st.done.slice(0, 500), fav: st.fav.slice(0, 500), dni: st.dni.slice(-400), odznaky: st.odznaky.slice(0, 200), kedy: st.kedy, chyby: st.chyby.slice(-60), vybrate: st.vybrate.slice(0, 200) });
  posli();
  socUlozProfil();
  zapisStat();
}
function obnovStav() { const el = document.getElementById('cloud-stav'); if (el) el.textContent = Cloud.stavUlozenia; }
// prekreslí úvod a zachová rozpísané polia; pole s chybou dostane kurzor (okrem počas prihlasovania)
function obnovPrihlasenie(naPole) {
  const ids = ['email', 'heslo', 'heslo2'], v = ids.map(i => (document.getElementById(i) || {}).value);
  render(); main.classList.remove('anim');
  ids.forEach((i, k) => { const el = document.getElementById(i); if (el && v[k]) el.value = v[k]; });
  const f = naPole && document.getElementById(naPole); if (f) f.focus();
}
// kontrola polí pred odoslaním: { pole: text chyby }
function pokazenePolia(co, email, heslo, heslo2) {
  const z = {};
  if (!email) z.email = 'Napíšte e-mail.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) z.email = CHYBY['auth/invalid-email'];
  if (!heslo) z.heslo = 'Napíšte heslo.';
  else if (co === 'registruj' && heslo.length < 6) z.heslo = CHYBY['auth/weak-password'];
  else if (co === 'registruj' && heslo2 !== heslo) z.heslo2 = 'Heslá sa nezhodujú.';
  if (co === 'registruj' && !z.heslo && !heslo2) z.heslo2 = 'Napíšte heslo ešte raz.';
  return z;
}
// zmena aktívneho dieťaťa z iného telefónu
function prevezmi(a) {
  if (casovac || caka.pokrok[a.id] || otlacok(a) === otlacok(st)) return; // vlastné neuložené zmeny majú prednosť
  nastavAktivne(a);
  if (st.flow || st.hra || st.auto || st.ang || st.misia) paintHead(); else { render(); main.classList.remove('anim'); }
}
// bez zapísaného súhlasu rodiča sa najprv ukáže obrazovka súhlasu
function zobrazPoNacitani() {
  const u = Cloud.pouzivatel;
  if (suhlasMam(u)) { zobrazAppku(); return; }
  suhlasTreba(u).then(treba => {
    if (Cloud.pouzivatel !== u) return;
    if (!treba) { zobrazAppku(); return; }
    st.faza = 'suhlas'; render();
  });
}
function zobrazAppku() {
  statNacitaj();
  const a = Cloud.deti.find(x => x.id === S.get('aktivne', null));
  if (a) { nastavAktivne(a); noveOdznaky(); socStart(a.id); Object.assign(st, { faza: 'appka', view: 'domov' }); }
  else if (Cloud.deti.length) st.faza = 'vyber';
  else {
    // nový účet rodiča: sprievodca už pri tvorbe profilu dieťaťa a po uložení celá prehliadka appky
    st.faza = 'tvorba'; st.upravuje = noveUpravovanie(true); Cloud.novyUcet = true;
    setTimeout(() => Sprievodca.start(SPR_UCET, { brana: true, zavriet: 'Po uložení profilu vám ukážem celú appku.' }), 900);
  }
  render();
}
// pokrok z verzie 5 (dokument pokrok/<uid>) sa prenesie ako prvé dieťa
async function prevodStareho(u) {
  const ten = () => Cloud.pouzivatel && Cloud.pouzivatel.uid === u.uid;
  try {
    // ak už toto zariadenie malo deti tohto účtu (aj zmazané), starý dokument sa znova neprenáša; nič sa nemaže
    if (!S.get('pokrok-hotovo-' + u.uid, false)) {
    const s = await getDoc(doc(db, 'pokrok', u.uid));
    if (!ten()) return;
    if (s.exists() && !Cloud.deti.length) {
      const c = s.data(), id = noveId();
      const d = { meno: (c.meno || 'Dieťa').slice(0, 20), vek: c.vek === 'starsi' ? 'starsi' : 'mladsi', avatar: nahodnyAvatar(),
        body: c.body || 0, done: c.done || [], fav: c.fav || [], dni: (c.dni || []).slice(-400), odznaky: [], poradie: Date.now() };
      Cloud.deti = [{ id, ...d }]; zapis(id, d); S.set('aktivne', id); S.set('pokrok-hotovo-' + u.uid, true);
    }
    }
  } catch (e) { /* bez starého pokroku pokračujeme ďalej */ }
  if (!ten()) return;
  zobrazPoNacitani();
}

onAuthStateChanged(auth, u => {
  Cloud.pouzivatel = u; Cloud.deti = []; surove = []; zaklad = null; Cloud.nacitane = false; Cloud.chyba = ''; socZastav(); dedinkaStop(); Dedinka.id = null; Dedinka.d = null;
  Sprievodca.zavri(true); // sprievodca nového účtu nesmie ostať visieť nad úvodom po odhlásení
  if (odber) { odber(); odber = null; }
  if (odberRodic) { odberRodic(); odberRodic = null; }
  Cloud.rodic = { nacitane: false, profil: null, prepotvrdene: 0 }; Rodic.zamkni();
  clearTimeout(casovac); casovac = null; zrusAktivity();
  if (!u) {
    Object.assign(st, { meno: '', vek: 'mladsi', fav: [], done: [], dni: [], body: 0, odznaky: [], kedy: {}, chyby: [], vybrate: [] }); // nič z predošlého účtu v pamäti
    // po návrate z Googlu sa prihlásenie ešte dokončuje: neukazujeme prihlasovaciu obrazovku, aby sa neťukalo znova
    st.uvodKrok = 'volba'; st.uvodEmail = ''; st.suhlas = false; Pravne.chyba = ''; Pravne.subor = null; Pravne.zmaz = null; Cloud.zmazRozrobene = false; Cloud.chyby = {};
    Object.assign(st, { dietaId: null, avatar: null, flow: null, faza: dokoncujeGoogle ? 'nacitava' : 'prihlasenie', sprava: dokoncujeGoogle ? 'Dokončuje sa prihlásenie cez Google…' : '' });
    render(); return;
  }
  Object.assign(st, { faza: 'nacitava', sprava: 'Prihlásené, načítavajú sa deti…' }); render();
  Cloud.chybaNacitania = '';
  setTimeout(() => { if (Cloud.pouzivatel === u && st.faza === 'nacitava' && !Cloud.nacitane) { st.faza = 'chybaNacitania'; render(); } }, 12000); // časový limit: ak sa nič nenačíta, ukážeme východ
  odberRodic = onSnapshot(doc(db, 'rodiny', u.uid, 'rodic', 'profil'), { includeMetadataChanges: true }, snap => {
    if (!snap.exists() && snap.metadata.fromCache) return; // prázdna kópia z pamäte nie je odpoveď servera: počkáme, aby sa existujúci PIN nedal prepísať
    const bolo = !!Cloud.rodic.profil;
    Cloud.rodic.profil = snap.exists() ? snap.data() : null; Cloud.rodic.nacitane = true;
    if (bolo && !Cloud.rodic.profil) { Rodic.zamkni(); if (st.faza.startsWith('rodic')) st.faza = 'vyber'; } // zmazaný na inom telefóne
    if (st.faza === 'vyber' || st.faza.startsWith('rodic')) renderTicho();
  }, e => { if (e && e.code === 'permission-denied') Cloud.rodic.nacitane = true; }); // pravidlá ešte nenasadené: berieme, že rodič nie je; pri inej chybe (bez siete) sa neponúka vytvorenie
  let obnovene = false;
  odber = onSnapshot(collection(db, 'rodiny', u.uid, 'deti'), { includeMetadataChanges: true }, snap => {
    const zCloudu = snap.docs.map(x => ({ id: x.id, ...x.data() })).sort((a, b) => (a.poradie || 0) - (b.poradie || 0));
    if (!Cloud.nacitane) {
      if (snap.empty && snap.metadata.fromCache) return; // prvé spustenie: počkáme na odpoveď z cloudu
      Cloud.nacitane = true; surove = zCloudu; Cloud.deti = zCloudu;
      cakaObnov(zCloudu).catch(() => {}).then(() => {
        if (Cloud.pouzivatel !== u) return;
        obnovene = true; Cloud.deti = surove.map(sNeodoslanym);
        if (Cloud.deti.length) { S.set('pokrok-hotovo-' + u.uid, true); zobrazPoNacitani(); posli(); } else prevodStareho(u);
      });
      return;
    }
    if (!snap.metadata.fromCache) pokrokDopln(zCloudu);
    // dieťa odstránené inde staršou appkou, ktorá o hra/postup nevie: upraceme po ňom
    if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) for (const x of surove) if (!zCloudu.some(y => y.id === x.id)) { delete caka.postup[x.id]; cakaUloz('postup', x.id); for (const dok of ['postup', ...X_DOKUMENTY.map(y => y.dok)]) deleteDoc(doc(db, 'rodiny', u.uid, 'deti', x.id, 'hra', dok)).catch(() => {}); }
    surove = zCloudu; const deti = Cloud.deti = zCloudu.map(sNeodoslanym); if (!obnovene) return;
    if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) posli().then(() => { if (Cloud.pouzivatel === u && !Cloud.deti.some(x => neposlane(x.id))) zabudni(k => k === 'neulozene-' + u.uid); });
    const a = deti.find(x => x.id === st.dietaId);
    if (st.faza === 'appka' && st.dietaId && !a && !snap.metadata.hasPendingWrites) {
      // dieťa odstránené na inom telefóne
      delete caka.pokrok[st.dietaId]; delete caka.dedinka[st.dietaId]; cakaUloz('pokrok', st.dietaId); cakaUloz('dedinka', st.dietaId); dedinkaStop();
      Object.assign(st, { dietaId: null, flow: null, faza: deti.length ? 'vyber' : 'tvorba' });
      if (!deti.length) st.upravuje = noveUpravovanie(false);
      render(); return;
    }
    if (a && st.faza === 'appka' && !snap.metadata.hasPendingWrites && !snap.metadata.fromCache) prevezmi(a);
    const podpis = JSON.stringify(deti.map(x => [x.id, x.meno, x.vek, x.body, x.poradie, x.avatar]));
    if (st.faza === 'vyber' && podpis !== Cloud.podpisVyberu) renderTicho(); // snímka bez zmeny (len metadáta) neprekresľuje
    Cloud.podpisVyberu = podpis;
  }, e => {
    Cloud.stavUlozenia = 'Cloud sa nedá načítať: ' + chybaText(e); obnovStav();
    if (!Cloud.nacitane && st.faza === 'nacitava') { Cloud.chybaNacitania = chybaText(e); st.faza = 'chybaNacitania'; render(); }
  });
});
getRedirectResult(auth).catch(e => { Cloud.chyba = chybaText(e); }).finally(() => {
  const bolo = dokoncujeGoogle;
  dokoncujeGoogle = false; S.set('presmerovanie', 0);
  if (!Cloud.pouzivatel && (bolo || Cloud.chyba)) { Object.assign(st, { faza: 'prihlasenie', sprava: '' }); render(); }
});

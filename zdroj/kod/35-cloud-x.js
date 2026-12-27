// ---- Svetom X (5.25): platnosť, zadanie kódu, bonusové témy a veci dieťaťa v cloude. Dáta v zariadení: 03x, 03y a 03w ----
const xSha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
Object.assign(CHYBY, {
  'x/tvar': 'Kód má 24 znakov. Skontrolujte, či ste ho napísali celý.',
  'x/nie-je': 'Taký kód neexistuje. Skontrolujte, či je napísaný správne.',
  'x/pouzity': 'Tento kód už bol použitý.',
  'x/bez-konca': 'Svetom X už máte bez konca, kód si nechajte.',
  'x/siet': 'Chýba internet. Kód sa dá použiť, keď bude signál.',
});
let xOdber = null, xDeti = {}, xDietaId = null, xPosiela = null, xZnova = null, xCas = null;
const xZakaz = {}; // čo cloud neprijal: skúsi sa znova o 10 minút
const xStop = () => { if (xOdber) { xOdber(); xOdber = null; } xDietaZastav(); clearTimeout(xZnova); clearTimeout(xCas); };
// ---------- platnosť ----------
function xUcet(u) {
  xStop(); XObsah.zabudni(); SvetomX.ucet(u ? u.uid : null); if (!u) return;
  xOdber = onSnapshot(doc(db, 'svetomx', u.uid), s => {
    if (Cloud.pouzivatel !== u || (!s.exists() && s.metadata.fromCache)) return; // prázdna odpoveď z pamäte nie je odpoveď servera
    const d = s.exists() ? s.data({ serverTimestamps: 'estimate' }) : null, malo = SvetomX.ma();
    SvetomX.prijmi(u.uid, d && d.od && d.od.toMillis ? { od: d.od.toMillis(), dni: d.dni, vypnute: d.vypnute, kod: d.kod } : null);
    if (SvetomX.ma() && !malo) xObsah(u, true); if (st.dietaId) xDieta(st.dietaId);
  }, () => { /* bez spojenia alebo bez nasadených pravidiel platí posledná známa hodnota */ });
  xObsah(u);
}
onAuthStateChanged(auth, u => xUcet(u));
// zadanie kódu: kód a zapnutie X idú jednou transakciou, ktorú strážia pravidlá (svetomx a xkody). Vráti true.
Cloud.xPouziKod = async text => {
  const u = Cloud.pouzivatel, kod = SvetomX.kodCisty(text); if (!u) throw { code: 'auth/user-not-found' };
  if (!SvetomX.kodOk(kod)) throw { code: 'x/tvar' }; if (!navigator.onLine) throw { code: 'x/siet' };
  const dokaz = await xSha(kod), id = await xSha(dokaz), kk = doc(db, 'xkody', id), kx = doc(db, 'svetomx', u.uid);
  await sLimitom(runTransaction(db, async t => {
    const [k, m] = [await t.get(kk), await t.get(kx)], x = m.exists() ? m.data() : null;
    if (x && x.kod === id) return; // predošlý pokus prešiel, len sa stratila odpoveď
    if (!k.exists()) throw { code: 'x/nie-je' }; if (k.data().pouzity) throw { code: 'x/pouzity' };
    const plynie = x && SvetomX.plynie({ od: x.od.toMillis(), dni: x.dni, vypnute: x.vypnute }), dni = k.data().dni;
    if (plynie && x.dni === 0) throw { code: 'x/bez-konca' };
    t.set(kx, { kod: id, od: plynie ? x.od : serverTimestamp(), dni: plynie && dni ? x.dni + dni : dni, vypnute: false, zmenene: serverTimestamp() });
    t.update(kk, { pouzity: true, kedy: serverTimestamp(), dokaz });
  }), 15000);
  const s = await sLimitom(getDocFromServer(kx), 8000).catch(() => null), d = s && s.exists() && s.data(); // hneď platí aj tu, na odber sa nečaká
  if (d && Cloud.pouzivatel === u) { const malo = SvetomX.ma(); SvetomX.prijmi(u.uid, { od: d.od.toMillis(), dni: d.dni, vypnute: d.vypnute, kod: d.kod }); if (!malo) xObsah(u, true); if (st.dietaId) xDieta(st.dietaId); }
  return true;
};
Cloud.xChybaText = e => e && e.code === 'unavailable' ? CHYBY['x/siet'] : chybaText(e);
// ---------- bonusové témy: najprv z pamäte zariadenia, zo servera najviac jedno čítanie za deň a potom len zmenené balíky ----------
async function xObsah(u, hned = false) {
  const kl = 'x-obsah-' + u.uid, ten = () => Cloud.pouzivatel === u; let mam = S.get(kl, null) || { den: '', baliky: {} };
  if (!SvetomX.mala()) return;
  const daj = (b, text) => { if (ten()) { XObsah.prijmi(b, text); } }, chyba = [];
  for (const b of Object.keys(mam.baliky)) try { daj(b, (await getDocFromCache(doc(db, 'xobsah', b))).data().text); } catch (e) { chyba.push(b); }
  if (ten() && XObsah.vsetky().length) SvetomX.prekresli();
  const dnes = key(new Date()); if (!SvetomX.ma() || !ten() || !navigator.onLine || (!hned && mam.den === dnes && !chyba.length)) return;
  try {
    const z = await getDocFromServer(doc(db, 'xobsah', 'zoznam')), nove = (z.exists() && z.data().baliky) || {}, ok = {};
    for (const b of Object.keys(nove)) {
      if (mam.baliky[b] !== nove[b] || chyba.includes(b)) { const s = await getDocFromServer(doc(db, 'xobsah', b)); if (!s.exists()) continue; daj(b, s.data().text); }
      ok[b] = nove[b];
    }
    if (!ten()) return;
    for (const b of Object.keys(XObsah.baliky)) if (!ok[b]) { delete XObsah.baliky[b]; XObsah.index(); }
    S.set(kl, { den: dnes, baliky: ok }); SvetomX.udalost('obsah'); SvetomX.prekresli();
  } catch (e) { /* bez spojenia ostáva, čo je v zariadení; skúsi sa pri ďalšom otvorení */ }
}
// ---------- veci dieťaťa (hra/x, hra/cesta) ----------
const xDok = (id, d) => doc(db, 'rodiny', Cloud.pouzivatel.uid, 'deti', id, 'hra', d.dok);
const xTreba = d => d === XVeci ? SvetomX.mala() : d.zapnute; // čo sa nepoužíva, to sa nečíta
const xZakazane = (id, d) => Date.now() - (xZakaz[d.dok + id] || 0) < 600000;
const xCaka = id => X_DOKUMENTY.some(d => xTreba(d) && d.caka(id) && !xZakazane(id, d));
function xDietaZastav() { for (const k of Object.keys(xDeti)) xDeti[k](); xDeti = {}; xDietaId = null; }
function xDieta(id) {
  if (!Cloud.pouzivatel) return; if (xDietaId !== id) { xDietaZastav(); xDietaId = id; }
  for (const d of X_DOKUMENTY) if (xTreba(d) && !xDeti[d.dok]) xDeti[d.dok] = onSnapshot(xDok(id, d), s => {
    if (xDietaId !== id || s.metadata.hasPendingWrites || (!s.exists() && s.metadata.fromCache)) return;
    if (s.exists()) { if (!s.metadata.fromCache && d.prevezmi(id, s.data())) xZmenene(id, d); }
    if (d.caka(id)) xPosli();
  }, () => {});
  if (xCaka(id)) xPosli();
}
// prišlo niečo z iného zariadenia: Dedinka si zoberie prémiové veci, obrazovka sa potichu prekreslí
function xZmenene(id, d) {
  if (d === XVeci && Dedinka.id === id && Dedinka.d) { DedX.spoj(id, Dedinka.d); S.set(Dedinka.kluc(id), Dedinka.d); }
  if (st.dietaId === id) { SvetomX.udalost('veci', d.dok); SvetomX.prekresli(); }
}
Cloud.xZmena = id => { if (!Cloud.pouzivatel) return; clearTimeout(xCas); xCas = setTimeout(xPosli, 1200); if (id === st.dietaId) socUlozProfil(); };
async function xPosliDok(id, d) {
  const kde = xDok(id, d), poslane = d.daj(id), z = d.zaklad(id); let cloud = null;
  const zapis = nove => runTransaction(db, async t => {
    const s = await t.get(kde); cloud = s.exists() ? d.cisti(s.data()) : null;
    const n = d.cisti(nove(cloud || d.prazdne())); if (cloud && xRovnake(cloud, n)) return n;
    t.set(kde, { ...n, upravene: serverTimestamp() }); return n;
  });
  let nove;
  try { nove = await zapis(s => d.zluc(z, poslane, s)); }
  catch (e) {
    if (!e || e.code !== 'permission-denied' || d !== XVeci) throw e;
    // X už neplatí: vzhľad sa uloží, veci získané až potom nie
    const m = XVeci.zluc(z, poslane, cloud || XVeci.prazdne()); if (!cloud) throw e;
    nove = await zapis(s => XVeci.bezNovych(m, s)); S.set(d.kluc + '-' + id, nove); S.set(d.kluc + '-z-' + id, nove); xZmenene(id, d); return;
  }
  // čo pribudlo počas odosielania, ostáva čakať
  const teraz = d.daj(id), v = d.cisti(d.zluc(poslane, teraz, nove)); S.set(d.kluc + '-z-' + id, nove);
  if (!xRovnake(teraz, v)) { S.set(d.kluc + '-' + id, v); xZmenene(id, d); }
}
function xPosli() {
  if (xPosiela) return xPosiela; clearTimeout(xZnova); const u = Cloud.pouzivatel; if (!u || Cloud.zmazRozrobene) return Promise.resolve();
  const beh = (async () => {
    await waitForPendingWrites(db); // dieťa musí byť v cloude skôr než jeho veci
    for (const x of Cloud.deti) for (const d of X_DOKUMENTY) for (let i = 0; i < 3 && xTreba(d) && d.caka(x.id) && !xZakazane(x.id, d); i++) {
      if (Cloud.pouzivatel !== u) return;
      try { await xPosliDok(x.id, d); } catch (e) { if (e && /^(permission-denied|invalid-argument)$/.test(e.code)) xZakaz[d.dok + x.id] = Date.now(); else throw e; }
    }
  })().catch(() => { if (Cloud.pouzivatel === u) { clearTimeout(xZnova); xZnova = setTimeout(xPosli, 20000); } }).finally(() => { if (xPosiela === beh) xPosiela = null; });
  xPosiela = beh; return beh;
}
addEventListener('online', () => setTimeout(() => { xPosli(); if (Cloud.pouzivatel) xObsah(Cloud.pouzivatel); }, 1500));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && Cloud.deti.some(x => xCaka(x.id))) xPosli(); });

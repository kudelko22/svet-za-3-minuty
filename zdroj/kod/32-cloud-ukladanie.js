// pre panel rodiča: dieťa sa stane aktívnym (kvôli verejnému profilu) a spustia sa jeho priatelia a správy; zavri ich zastaví
Cloud.rodicDietaOtvor = id => { const d = Cloud.dieta(id); if (!d) return false; if (st.dietaId !== id) { Cloud.ulozHned(); nastavAktivne(d); } socStart(id); return true; };
Cloud.rodicDietaZavri = () => socZastav();

/* Dedinka (5.1): živý odber dokumentu hra/dedinka aktívneho dieťaťa. Server povie, že dokument nie je = migrácia starého účtu (štartová dedinka a
   uvítacia truhlička); prázdna odpoveď z pamäte sa ignoruje.
   5.17: neodoslané zmeny čakajú v dedCaka (a v zariadení ako dedinka-caka-<id>) spolu so základom, od ktorého vznikli. Pri odoslaní sa prečíta
   dedinka z cloudu, zmeny sa do nej zlúčia (Zluc.dedinka) a zapíše sa výsledok, takže dve zariadenia si dedinku neprepíšu. */
const dedCaka = {}; // id dieťaťa: { z: základ, d: moja dedinka }
let dedZaklad = null, dedPosiela = null, dedOdmietnute = '', dedZapisane = 0;
const kluceZariadenia = () => { try { return Object.keys(localStorage).filter(k => k.startsWith('svet3:')).map(k => k.slice(6)); } catch (e) { return []; } };
const zabudni = ktore => kluceZariadenia().filter(ktore).forEach(k => { try { localStorage.removeItem('svet3:' + k); } catch (e) {} });
const rovnake = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const dedTelo = x => Dedinka.telo.call({ d: Dedinka.cisti(x) });
function dedinkaOznac(id) {
  dedCaka[id] = { z: dedCaka[id] ? dedCaka[id].z : dedZaklad, d: Zluc.kopia(Dedinka.telo()) };
  S.set('dedinka-caka-' + id, dedCaka[id]);
}
function dedinkaPrekresli() { if (st.faza === 'appka' && st.view === 'domov') renderTicho(); else if (st.faza === 'appka') paintHead(); }
// čo ostalo neodoslané z minula (zatvorená karta, výpadok internetu)
function dedinkaObnov(id) {
  const c = dedCaka[id] || S.get('dedinka-caka-' + id, null);
  if (c && c.d && typeof c.d === 'object' && c.d.miesta && typeof c.d.miesta === 'object' && c.d.cesta) dedCaka[id] = c;
  return dedCaka[id] || null;
}
function dedinkaPosli() {
  if (dedPosiela) return dedPosiela;
  const C = Cloud, u = C.pouzivatel, id = u && !C.zmazRozrobene && Object.keys(dedCaka).find(x => C.dieta(x) && JSON.stringify(dedCaka[x]) !== dedOdmietnute);
  if (!id) return Promise.resolve();
  const beh = (async () => {
    await waitForPendingWrites(db); // najprv pokrok (body): pravidlo minuté <= body + dar
    if (C.pouzivatel !== u || !dedCaka[id]) return false;
    const { z, d } = dedCaka[id], dieta = doc(db, 'rodiny', u.uid, 'deti', id), kde = doc(db, 'rodiny', u.uid, 'deti', id, 'hra', 'dedinka');
    let nove = null;
    try {
      nove = await runTransaction(db, async t => {
        const s = await t.get(kde), x = await t.get(dieta);
        if (!x.exists()) return null; // dieťa medzitým niekto odstránil
        const n = dedTelo(s.exists() ? (z ? Zluc.dedinka(z, d, s.data()) : s.data()) : d);
        n.minute = Math.min(n.minute, Math.max(0, (x.data().body || 0) - n.start + n.dar)); // tie isté hviezdy minuté na dvoch zariadeniach: veci ostanú, mešec neklesne pod nulu
        t.set(kde, { ...n, upravene: serverTimestamp() });
        return n;
      });
    } catch (e) { if (e && e.code === 'permission-denied') { dedOdmietnute = JSON.stringify(dedCaka[id]); return true; } return false; } // bez siete: skúsi sa znova, keď sa ozve cloud
    dedZapisane = Date.now();
    const teraz = dedCaka[id];
    if (!teraz || C.pouzivatel !== u) return false;
    if (!nove) { delete dedCaka[id]; zabudni(k => k === 'dedinka-caka-' + id); return true; }
    const ostalo = !rovnake(teraz.d, d), vysledok = ostalo ? dedTelo(Zluc.dedinka(d, teraz.d, nove)) : nove; // čo pribudlo počas odosielania
    if (dedinkaId === id) dedZaklad = nove;
    if (ostalo) { dedCaka[id] = { z: nove, d: vysledok }; S.set('dedinka-caka-' + id, dedCaka[id]); } else { delete dedCaka[id]; zabudni(k => k === 'dedinka-caka-' + id); }
    if (dedinkaId === id && st.dietaId === id && Dedinka.id === id && !rovnake(dedTelo(Dedinka.d), vysledok)) { Dedinka.prevezmi(id, vysledok); dedinkaPrekresli(); }
    else if (dedinkaId !== id) S.set(Dedinka.kluc(id), vysledok);
    return true;
  })().catch(() => false);
  dedPosiela = beh;
  return beh.then(dalej => { if (dedPosiela === beh) dedPosiela = null; return dalej ? dedinkaPosli() : undefined; });
}
// je v cloude už všetko? (pred odhlásením)
async function vsetkoUlozene() {
  try { await waitForPendingWrites(db); await dedinkaPosli(); return !Cloud.deti.some(x => dedCaka[x.id]); } catch (e) { return false; }
}
function dedinkaStop() {
  if (odberDedinky) { odberDedinky(); odberDedinky = null; }
  clearTimeout(casovacDedinky); casovacDedinky = null; dedinkaId = null; dedZaklad = null;
}
function dedinkaStart(id) {
  if (!Cloud.pouzivatel || dedinkaId === id) return;
  dedinkaStop(); dedinkaId = id; const uid = Cloud.pouzivatel.uid;
  const c = dedinkaObnov(id), tu = S.get(Dedinka.kluc(id), null);
  if (c) Dedinka.prevezmi(id, c.d); else if (tu) dedZaklad = dedTelo(tu);
  let posledna = null;
  const prislo = snap => {
    posledna = snap; if (dedinkaId !== id || st.dietaId !== id) return;
    if (snap.exists() && !snap.metadata.fromCache && !snap.metadata.hasPendingWrites && dedZaklad && Dedinka.id === id && Dedinka.d && Zluc.prepisana(dedZaklad, snap.data())) {
      if (Date.now() - dedZapisane < 5000) { setTimeout(() => { if (posledna === snap) prislo(snap); }, 5000); return; } // asi odpoveď spred nášho posledného zápisu, novšia ešte príde
      dedCaka[id] = { z: Zluc.spolocne(dedZaklad, snap.data()), d: Zluc.kopia(Dedinka.telo()) }; S.set('dedinka-caka-' + id, dedCaka[id]); dedZaklad = dedTelo(snap.data());
    }
    if (dedCaka[id] && (snap.exists() || S.get(Dedinka.kluc(id), null))) { if (!snap.metadata.fromCache) dedinkaPosli(); return; } // vlastné zmeny sa najprv zlúčia
    if (snap.exists()) {
      if (snap.metadata.hasPendingWrites || (snap.metadata.fromCache && Dedinka.id === id && Dedinka.d)) return; // kópia databázy môže byť staršia ako tá v zariadení
      const nove = dedTelo(snap.data()); dedZaklad = nove;
      if (Dedinka.id !== id || !Dedinka.d || !rovnake(dedTelo(Dedinka.d), nove)) { Dedinka.prevezmi(id, nove); dedinkaPrekresli(); }
    } else if (!snap.metadata.fromCache) { Dedinka.zaloz(id); if (dedCaka[id]) { dedCaka[id].z = Zluc.kopia(dedCaka[id].d); S.set('dedinka-caka-' + id, dedCaka[id]); } if (st.faza === 'appka') paintHead(); } // hlavička ukazuje mešec dedinky
  };
  odberDedinky = onSnapshot(doc(db, 'rodiny', uid, 'deti', id, 'hra', 'dedinka'), { includeMetadataChanges: true }, prislo, () => { /* bez dedinky (pravidlá ešte nenasadené alebo bez siete) appka funguje ďalej, dedinka je len v zariadení */ });
}
function ulozDedinkuHned() {
  clearTimeout(casovacDedinky); casovacDedinky = null;
  if (!Cloud.pouzivatel) return;
  if (casovac) { clearTimeout(casovac); ulozAktivne(); } // najprv pokrok (body), potom dedinka
  dedinkaPosli();
}
function nastavAktivne(d) {
  Object.assign(st, {
    dietaId: d.id, meno: d.meno || '', vek: d.vek === 'starsi' ? 'starsi' : 'mladsi', avatar: { ...AV_ZAKLAD, ...(d.avatar || nahodnyAvatar()) },
    body: d.body || 0, done: [...(d.done || [])], fav: [...(d.fav || [])], dni: [...(d.dni || [])], odznaky: [...(d.odznaky || [])],
    kedy: { ...(d.kedy || {}) }, chyby: [...(d.chyby || [])], vybrate: [...(d.vybrate || [])],
  });
  zaklad = Zluc.odtlac(st);
  dedinkaStart(d.id);
}
// nové dieťa: celý profil. Existujúcemu sa posielajú len zmeny (zapisRozdiel), aby zápis z jedného zariadenia nezmazal postup z druhého.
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
function zapisRozdiel(id, r) {
  const kde = doc(db, 'rodiny', Cloud.pouzivatel.uid, 'deti', id), p = ['upravene', serverTimestamp(), 'verzia', 5];
  if (r.body) p.push('body', increment(r.body));
  for (const [k, v] of Object.entries(r.nastav)) p.push(k, v);
  for (const [k, v] of Object.entries(r.pridaj)) p.push(k, arrayUnion(...v));
  for (const [k, v] of Object.entries(r.uber)) p.push(k, arrayRemove(...v));
  for (const [k, v] of Object.entries(r.kedy)) p.push(new FieldPath('kedy', k), v);
  // cloud zmenu odmietol (napríklad by zoznam prekročil povolenú dĺžku): raz sa prečíta celý profil, zmena sa doň pripočíta a zapíše sa celý
  sledujZapis(updateDoc(kde, ...p).catch(e => {
    if (!e || e.code !== 'permission-denied') throw e;
    return runTransaction(db, async t => { const s = await t.get(kde); if (!s.exists()) return; const { poradie } = s.data(), { meno, vek, avatar, ...n } = Zluc.pouzi(s.data(), r); t.set(kde, { meno, vek, avatar, ...pokrokDieta(n), poradie, verzia: 5, upravene: serverTimestamp() }); });
  }));
}
/* Staršia verzia appky (do 5.16) posiela celý profil, takže zariadenie, ktoré bolo dlho bez internetu, môže v cloude prepísať novší pokrok starým.
   Témy, dni, odznaky ani hviezdy nikdy neubúdajú: ak sú tu a z cloudu zmizli, po chvíli sa raz doplnia. */
const doplnene = new Set();
function pokrokDopln(predtym, teraz) {
  const u = Cloud.pouzivatel;
  const chyba = (stare, d) => {
    const r = Zluc.rozdiel(d, { ...stare, meno: d.meno, vek: d.vek, avatar: d.avatar, chyby: d.chyby, fav: d.fav, dni: (d.dni || []).length >= ZLUC_DNI ? d.dni : stare.dni }); if (!r) return null;
    r.body = Math.max(0, r.body); r.kedy = Object.fromEntries(Object.entries(r.kedy).filter(([k]) => !(d.kedy || {})[k]));
    return r.body || Object.keys(r.pridaj).length || Object.keys(r.nastav).length ? r : null;
  };
  for (const d of teraz) {
    const stare = predtym.find(x => x.id === d.id); if (!stare || !chyba(stare, d)) continue;
    setTimeout(() => {
      const x = Cloud.pouzivatel === u && Cloud.dieta(d.id), r = x && chyba(stare, x), kl = d.id + JSON.stringify(r);
      if (!r || doplnene.has(kl)) return; doplnene.add(kl); zapisRozdiel(d.id, r);
    }, 3000);
  }
}
const pokrokCaka = id => { const c = S.get('pokrok-caka-' + id, null), ok = x => x && typeof x === 'object' && Array.isArray(x.done); return c && ok(c.z) && ok(c.d) ? c : null; };
// zmena z posledných chvíľ pred zatvorením karty, ktorá sa nestihla uložiť ani do kópie databázy
function pokrokObnov(deti) {
  for (const d of deti) {
    const c = pokrokCaka(d.id); if (!c) continue;
    const r = Zluc.rozdiel(c.z, c.d);
    if (r && !Zluc.jeV(d, r, c.d)) { delete r.nastav.meno; delete r.nastav.vek; delete r.nastav.avatar; Object.assign(d, Zluc.pouzi(d, r)); zapisRozdiel(d.id, r); }
    else zabudni(k => k === 'pokrok-caka-' + d.id);
  }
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
  const r = zaklad && Zluc.rozdiel(zaklad, st); zaklad = Zluc.odtlac(st);
  Object.assign(d, { meno: st.meno, vek: st.vek, avatar: st.avatar, body: Math.max(0, Math.round(st.body || 0)), done: st.done.slice(0, 500), fav: st.fav.slice(0, 500), dni: st.dni.slice(-400), odznaky: st.odznaky.slice(0, 200), kedy: st.kedy, chyby: st.chyby.slice(-60), vybrate: st.vybrate.slice(0, 200) });
  if (r) zapisRozdiel(d.id, r); else sledujZapis(waitForPendingWrites(db));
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
  if (casovac || otlacok(a) === otlacok(st)) return; // vlastné neuložené zmeny majú prednosť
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
  Cloud.pouzivatel = u; Cloud.deti = []; Cloud.nacitane = false; Cloud.chyba = ''; socZastav(); dedinkaStop(); Dedinka.id = null; Dedinka.d = null;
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
  odber = onSnapshot(collection(db, 'rodiny', u.uid, 'deti'), { includeMetadataChanges: true }, snap => {
    const deti = snap.docs.map(x => ({ id: x.id, ...x.data() })).sort((a, b) => (a.poradie || 0) - (b.poradie || 0));
    if (!Cloud.nacitane) {
      if (snap.empty && snap.metadata.fromCache) return; // prvé spustenie: počkáme na odpoveď z cloudu
      Cloud.nacitane = true; Cloud.deti = deti; pokrokObnov(deti); deti.forEach(x => dedinkaObnov(x.id));
      if (deti.length) { S.set('pokrok-hotovo-' + u.uid, true); zobrazPoNacitani(); } else prevodStareho(u);
      return;
    }
    if (!snap.metadata.fromCache) pokrokDopln(Cloud.deti, deti);
    Cloud.deti = deti;
    if (!casovac && st.dietaId) { const c = pokrokCaka(st.dietaId), x = c && Cloud.dieta(st.dietaId), r = x && Zluc.rozdiel(c.z, c.d); if (x && (!r || Zluc.jeV(x, r, c.d))) zabudni(k => k === 'pokrok-caka-' + st.dietaId); } // už je v kópii databázy
    if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) dedinkaPosli().then(() => { if (Cloud.pouzivatel === u && !Cloud.deti.some(x => dedCaka[x.id])) zabudni(k => k === 'neulozene-' + u.uid); });
    const a = deti.find(x => x.id === st.dietaId);
    if (st.faza === 'appka' && st.dietaId && !a && !snap.metadata.hasPendingWrites) {
      // dieťa odstránené na inom telefóne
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

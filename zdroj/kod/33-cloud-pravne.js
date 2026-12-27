// ---- Súhlas rodiča, zmazanie údajov a ich stiahnutie (obrazovky sú v kod/10b-rodic-pravne.js) ----
// Súhlas: rodiny/<uid>/rodic/suhlas = { verzia, stat, upravene }; v zariadení si ho appka pamätá, aby sa nepýtala bez internetu.
// stat = nepovinný súhlas so súhrnom o používaní (predvolene nie), platí pre celý účet.
const suhlasMam = u => S.get('suhlas-' + u.uid, 0) >= SUHLAS_VERZIA;
function suhlasZapis() {
  const u = Cloud.pouzivatel; if (!u) return;
  S.set('suhlas-' + u.uid, SUHLAS_VERZIA);
  return setDoc(doc(db, 'rodiny', u.uid, 'rodic', 'suhlas'), { verzia: SUHLAS_VERZIA, stat: statPovolene(), upravene: serverTimestamp() }).catch(() => {});
}
// súhlas so súhrnom podľa cloudu (rodič ho mohol zmeniť na inom telefóne); bez internetu ostáva posledný známy
function statPrevezmi(u, s) { if (s.exists()) S.set('stat-' + u.uid, s.data().stat === true); }
function statNacitaj() {
  const u = Cloud.pouzivatel; if (!u) return;
  getDocFromServer(doc(db, 'rodiny', u.uid, 'rodic', 'suhlas')).then(s => { if (Cloud.pouzivatel === u) statPrevezmi(u, s); }).catch(() => {});
}
// treba sa na súhlas spýtať? Bez odpovede zo servera (bez internetu) sa appka neblokuje a spýta sa nabudúce.
async function suhlasTreba(u) {
  if (Date.now() - (S.get('suhlas-novy', 0) || 0) < 180000) { S.set('suhlas-novy', 0); suhlasZapis(); return false; } // práve zaškrtol pri vytváraní účtu
  try {
    const s = await sLimitom(getDocFromServer(doc(db, 'rodiny', u.uid, 'rodic', 'suhlas')), 6000);
    statPrevezmi(u, s);
    if (s.exists() && s.data().verzia >= SUHLAS_VERZIA) { S.set('suhlas-' + u.uid, SUHLAS_VERZIA); return false; }
    return true;
  } catch (e) { return false; }
}
const sLimitom = (slub, ms) => Promise.race([slub, new Promise((_, nie) => setTimeout(() => nie({ code: 'unavailable' }), ms))]);

// rozhovor dvoch detí: správy a „Videné“
async function zmazRozhovor(a, b) {
  const rid = rozhovor(a, b), sp = await getDocsFromServer(collection(db, 'rozhovory', rid, 'spravy'));
  await Promise.all(sp.docs.map(x => deleteDoc(x.ref)));
  await Promise.all([a, b].map(p => deleteDoc(doc(db, 'rozhovory', rid, 'citane', p))));
}
// všetko z Priateľov za jedno dieťa: rozhovory, priateľstvá na oboch stranách, prijaté aj odoslané žiadosti, kód a verejný profil.
// Prvá chyba mazanie zastaví: profil sa maže posledný, lebo bez neho by pravidlá zvyšok zmazať nedovolili.
async function zmazPriatelov(pid) {
  const [sn, od] = [await getDocFromServer(doc(db, 'profily', pid)), await getDocFromServer(cakaDoc(pid))];
  const komu = new Set([...cakaZoznam(pid).map(x => x.pid), ...Object.keys((od.exists() && od.data().komu) || {})]);
  // vybavená žiadosť už neexistuje a cloud ju zmazať nedá (permission-denied), to je v poriadku
  await Promise.all([...komu].map(x => deleteDoc(doc(db, 'profily', x, 'ziadosti', pid)).catch(e => { if (!e || e.code !== 'permission-denied') throw e; })));
  if (sn.exists()) {
    for (const x of zmazFronta().filter(x => x.d === pid && x.f)) await zmazRozhovor(pid, x.f);
    for (const x of (await getDocsFromServer(collection(db, 'profily', pid, 'priatelia'))).docs) {
      await zmazRozhovor(pid, x.id);
      const b = writeBatch(db); b.delete(doc(db, 'profily', pid, 'priatelia', x.id)); b.delete(doc(db, 'profily', x.id, 'priatelia', pid));
      await b.commit();
    }
    for (const x of (await getDocsFromServer(collection(db, 'profily', pid, 'ziadosti'))).docs) await deleteDoc(x.ref);
    await sKodom(sn.data().kod, b => b.delete(doc(db, 'profily', pid)));
  }
  await deleteDoc(cakaDoc(pid));
  zabudni(k => k === 'soc-caka-' + pid);
}
/* Čo sa má zmazať, ostáva zapísané v zariadení (zmazat-<uid>), kým to cloud nepotvrdí: { d: dieťa } všetko z jeho Priateľov, { d, f } rozhovor s odobratým priateľom.
   Bez internetu alebo po zavretí appky uprostred mazania sa pokračuje pri ďalšom otvorení. */
const zmazFronta = () => Cloud.pouzivatel ? S.get('zmazat-' + Cloud.pouzivatel.uid, []) : [];
let zmazBezi = null;
function zmazNeskor(x) { S.set('zmazat-' + Cloud.pouzivatel.uid, [...zmazFronta(), x]); zmazDokonci().catch(() => {}); }
function zmazDokonci() {
  if (!zmazBezi) zmazBezi = (async () => {
    const u = Cloud.pouzivatel, bolo = new Set(); let chyba = null;
    if (!zmazFronta().length) return;
    await waitForPendingWrites(db);
    for (let x; Cloud.pouzivatel === u && (x = zmazFronta().find(y => !bolo.has(y.d + ':' + y.f)));) {
      const ta = y => y.d === x.d && y.f === x.f; bolo.add(x.d + ':' + x.f);
      try {
        if (!x.f) await zmazPriatelov(x.d);
        else if (!(await getDocFromServer(doc(db, 'profily', x.d, 'priatelia', x.f))).exists()) await zmazRozhovor(x.d, x.f); // medzitým môžu byť znova priatelia
      } catch (e) { if (!(x.f && e && e.code === 'permission-denied')) { chyba = e; continue; } } // profil dieťaťa už nie je: rozhovor zmazal zmazPriatelov
      if (Cloud.pouzivatel === u) S.set('zmazat-' + u.uid, zmazFronta().filter(y => !ta(y)));
    }
    if (chyba) throw chyba;
  })().finally(() => { zmazBezi = null; });
  return zmazBezi;
}
const zmazSkus = () => { if (Cloud.pouzivatel && !Cloud.zmazRozrobene) zmazDokonci().catch(() => {}); };
onAuthStateChanged(auth, u => { if (u) setTimeout(zmazSkus, 4000); });
addEventListener('online', () => setTimeout(zmazSkus, 3000));

// Na zariadení môže čakať neodoslaný postup iného účtu (neulozene-<uid> = zoznam jeho detí, 30-cloud-ucet.js)
function ineUcty(uid) {
  const kl = kluceZariadenia(), uids = kl.filter(k => /^(neulozene|zmazat)-/.test(k)).map(k => k.replace(/^\w+-/, '')).filter(u => u !== uid);
  const deti = uids.flatMap(u => [].concat(S.get('neulozene-' + u, [])));
  return { caka: deti.length > 0, patri: k => uids.some(u => k.endsWith('-' + u)) || deti.some(id => k.includes('-' + id)) };
}
// kľúč, v ktorom je id iného účtu alebo cudzieho dieťaťa (do stiahnutých údajov nepatrí)
const cudziKluc = (k, uid, deti) => !k.includes(uid) && !deti.some(id => k.includes(id)) && k.split('-').some(x => /^[A-Za-z0-9]{28}$/.test(x) || (/^d[a-z0-9]{9,13}$/.test(x) && /\d/.test(x)));
// údaje v tomto zariadení: databáza Firestore a kľúče appky, okrem toho, čo čaká na odoslanie do iného účtu
async function zmazZariadenie(uid) {
  const ine = ineUcty(uid);
  if (!ine.caka) try { await sLimitom((async () => { await terminate(db); await clearIndexedDbPersistence(db); })(), 5000); } catch (e) { /* ostane najviac pamäť prehliadača */ }
  zabudni(k => !ine.patri(k)); S.set('ucet-zmazany', true);
}

Object.assign(Cloud, {
  zmazRozrobene: false,
  chybaText,
  suhlasPotvrd() { suhlasZapis(); zobrazAppku(); },
  statPovolene,
  // rodič zapne alebo vypne súhrn o používaní; po vypnutí sa to, čo už bolo odoslané, zmaže
  async statNastav(v) {
    const u = this.pouzivatel; if (!u) return;
    if (!navigator.onLine) throw { code: 'auth/network-request-failed' };
    if (!v) await sLimitom(deleteDoc(doc(db, 'statistiky', u.uid)), 8000);
    S.set('stat-' + u.uid, !!v);
    suhlasZapis();
    if (v) { statOtlacok = ''; zapisStat(); }
    else ['statHry', 'statAng', 'statPri'].forEach(k => { try { localStorage.removeItem('svet3:' + k); } catch (e) {} });
  },
  // celý účet: potvrdenie heslom (Google: okno Googlu), potom údaje, nakoniec samotný účet
  async zmazUcet(heslo) {
    if (!navigator.onLine) throw { code: 'auth/network-request-failed' };
    await this.rodicPrepotvrdHeslom(heslo);
    const u = auth.currentUser, uid = u.uid;
    // nič sa už nesmie uložiť: zastavíme odbery, časovače aj aktívne dieťa
    this.zmazRozrobene = true;
    clearTimeout(casovac); casovac = null;
    if (odber) { odber(); odber = null; }
    if (odberRodic) { odberRodic(); odberRodic = null; }
    socZastav(); dedinkaStop(); xStop(); st.dietaId = null; Dedinka.id = null; Dedinka.d = null;
    await sLimitom((async () => {
      await zmazDokonci(); // čo ostalo po skôr odstránených deťoch
      for (const d of (await getDocsFromServer(collection(db, 'rodiny', uid, 'deti'))).docs) {
        await zmazPriatelov(d.id);
        await deleteDoc(doc(db, 'rodiny', uid, 'deti', d.id, 'hra', 'dedinka'));
        for (const dok of ['postup', ...X_DOKUMENTY.map(y => y.dok)]) await deleteDoc(doc(db, 'rodiny', uid, 'deti', d.id, 'hra', dok));
        await deleteDoc(d.ref);
      }
      for (const c of [['rodiny', uid, 'rodic', 'profil'], ['rodiny', uid, 'rodic', 'suhlas'], ['pokrok', uid], ['statistiky', uid], ['svetomx', uid]]) await deleteDoc(doc(db, ...c)); // použitý kód ostane označený ako použitý, bez väzby na rodinu
    })(), 90000);
    await deleteUser(u);
    await zmazZariadenie(uid);
    location.reload();
  },
  // všetky údaje účtu ako text JSON (právo na prístup a prenosnosť); PIN sa nedáva, je to len odtlačok
  async exportUdajov() {
    const u = auth.currentUser;
    if (!u || !navigator.onLine) throw { code: 'auth/network-request-failed' };
    const uid = u.uid;
    const jeden = async (...c) => { const s = await getDoc(doc(db, ...c)); return s.exists() ? s.data() : null; };
    const zoznam = async (...c) => (await getDocs(collection(db, ...c))).docs.map(x => ({ id: x.id, ...x.data() }));
    const citaj = async () => {
      const rodic = await jeden('rodiny', uid, 'rodic', 'profil'); if (rodic) delete rodic.pin;
      const deti = [];
      for (const x of (await getDocsFromServer(collection(db, 'rodiny', uid, 'deti'))).docs) {
        const d = { id: x.id, ...x.data(), dedinka: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'dedinka'), misieAnglictinaHry: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'postup'), svetomX: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'x'), cestaMesiaca: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'cesta'), profilPrePriatelov: await jeden('profily', x.id), odoslaneZiadosti: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'ziadosti') };
        if (d.profilPrePriatelov) {
          d.ziadostiOPriatelstvo = await zoznam('profily', x.id, 'ziadosti');
          d.priatelia = [];
          for (const f of await zoznam('profily', x.id, 'priatelia')) {
            const p = await jeden('profily', f.id), rid = rozhovor(x.id, f.id);
            d.priatelia.push({ ...f, meno: p ? p.meno : '', spravy: await zoznam('rozhovory', rid, 'spravy') });
          }
        }
        deti.push(d);
      }
      const vZariadeni = {};
      kluceZariadenia().filter(k => !cudziKluc(k, uid, deti.map(d => d.id))).forEach(k => { vZariadeni[k] = S.get(k, null); });
      return {
        vytvorene: new Date().toISOString(),
        ucet: { email: u.email, id: uid, prihlasenie: u.providerData.map(x => ({ sposob: x.providerId, meno: x.displayName, email: x.email, fotka: x.photoURL })), vytvoreny: u.metadata.creationTime, naposledyPrihlaseny: u.metadata.lastSignInTime },
        rodic, suhlas: await jeden('rodiny', uid, 'rodic', 'suhlas'), svetomX: await jeden('svetomx', uid), deti, starsiPokrok: await jeden('pokrok', uid),
        // statistiky číta len prevádzkovateľ (pravidlá), preto sa tu len popíšu
        prehladPrePrevadzkovatela: statPovolene() ? 'Súhrn o používaní je zapnutý: prevádzkovateľ má e-mail, počty detí podľa veku, prebraté a obľúbené témy, hry, dni používania, počet priateľov a verziu appky. Kópiu pošle na požiadanie.' : 'Súhrn o používaní je vypnutý, nič sa neposiela.',
        vZariadeni,
      };
    };
    const data = await sLimitom(citaj(), 60000);
    return JSON.stringify(data, (k, v) => v && typeof v === 'object' && v.seconds !== undefined && v.nanoseconds !== undefined ? new Date(v.seconds * 1000).toISOString() : v, 2);
  },
});

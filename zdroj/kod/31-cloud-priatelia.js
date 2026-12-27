// ---- Priatelia (verzia 2.0): verejný profil profily/<id dieťaťa>, kód kody/<KÓD>, žiadosti a priatelia pod profilom,
// správy rozhovory/<id1_id2>/spravy. Čo kto smie, stráži firestore.rules (len nálepky a hotové vety, len medzi priateľmi).
const Soc = { pid: null, nacitane: false, zapnute: false, profil: null, overene: false, ziadosti: [], priatelia: {}, profily: {}, spravy: {}, citane: {} }; // overene: profil je zo servera, nie z pamäte zariadenia
const socOverene = new Set(); // odosielatelia žiadostí, ktorých profil sme už overili
const socCitanie = {}; // čo sme už zapísali ako prečítané
let socOdbery = [], socZozn = [], socPriatelia = {}, socZoznamy = false, socOtlacok = '';
const rozhovor = (a, b) => [a, b].sort().join('_');
// odoslané žiadosti, na ktoré sa čaká: v zariadení a v rodiny/<uid>/deti/<id>/hra/ziadosti (vidí ich aj druhé zariadenie a dajú sa zmazať spolu s dieťaťom)
const cakaDoc = pid => doc(db, 'rodiny', Cloud.pouzivatel.uid, 'deti', pid, 'hra', 'ziadosti'), cakaZoznam = pid => S.get('soc-caka-' + pid, []);
function cakaZmen(pid, komu, meno) { // meno null = už sa nečaká
  S.set('soc-caka-' + pid, [...cakaZoznam(pid).filter(x => x.pid !== komu), ...(meno === null ? [] : [{ pid: komu, meno }])]);
  setDoc(cakaDoc(pid), { komu: { [komu]: meno === null ? deleteField() : meno }, upravene: serverTimestamp() }, { merge: true }).catch(() => {});
}
async function cakaNacitaj(pid) {
  const s = await getDocFromServer(cakaDoc(pid)); if (Soc.pid !== pid) return;
  const komu = (s.exists() && s.data().komu) || {}, tu = cakaZoznam(pid);
  S.set('soc-caka-' + pid, [...tu, ...Object.keys(komu).filter(p => !tu.some(x => x.pid === p)).map(p => ({ pid: p, meno: String(komu[p]) }))]);
  tu.filter(x => !(x.pid in komu)).forEach(x => cakaZmen(pid, x.pid, x.meno));
}
// Vybavená žiadosť (prijatá aj odmietnutá) u kamaráta už nie je a cloud ju nedá prečítať: ticho zmizne zo zoznamu, dieťa nedostane správu o odmietnutí.
// Bez internetu sa nič nemení.
let cakaOverene = 0;
async function cakaOver(pid, hned) {
  if (!hned && Date.now() - cakaOverene < 15000) return;
  cakaOverene = Date.now(); const u = Cloud.pouzivatel;
  for (const x of cakaZoznam(pid)) {
    const je = await getDocFromServer(doc(db, 'profily', x.pid, 'ziadosti', pid)).then(s => s.exists(), e => !(e && e.code === 'permission-denied'));
    if (Soc.pid !== pid || Cloud.pouzivatel !== u) return;
    if (!je) { cakaZmen(pid, x.pid, null); socObnov(); }
  }
}
// Vlastné texty, ktoré cloud ešte nepotvrdil ({ id, f }, bez textu). Keď ich medzitým odmietne (rodič vypol voľné písanie), dieťa sa to dozvie aj po novom otvorení appky.
const textyCaka = pid => S.get('soc-texty-' + pid, []), textyTeraz = new Set(); // textyTeraz: poslané v tomto otvorení, výsledok príde rovno
const textZapis = (pid, id, f) => S.set('soc-texty-' + pid, [...textyCaka(pid).filter(x => x.id !== id), ...(f ? [{ id, f }] : [])].slice(-50));
const sprava = (pid, f, id) => doc(db, 'rozhovory', rozhovor(pid, f), 'spravy', id);
// prečo text neprešiel: opýta sa servera, či je voľné písanie zapnuté obom
async function textNeodisiel(pid, f) {
  const [a, b] = await Promise.all([pid, f].map(p => getDocFromServer(doc(db, 'profily', p)).then(s => s.data() || {}))).catch(() => [{}, {}]);
  return typeof socTextNeodisiel === 'function' ? socTextNeodisiel(f, !!(a.zapnute && b.zapnute && !(a.pisanie && b.pisanie))) : 'Správa sa neposlala.';
}
async function textySkontroluj(pid) {
  if (!textyCaka(pid).some(x => !textyTeraz.has(x.id))) return;
  await waitForPendingWrites(db);
  for (const x of textyCaka(pid).filter(x => !textyTeraz.has(x.id))) {
    if (Soc.pid !== pid) return;
    const je = (await getDocFromServer(sprava(pid, x.f, x.id))).exists(), pr = je || (await getDocFromServer(doc(db, 'profily', pid, 'priatelia', x.f))).exists();
    textZapis(pid, x.id);
    if (!je && pr) { const t = await textNeodisiel(pid, x.f); if (Soc.pid === pid) { toast(t); socObnov(); } }
  }
}
const socObnov = () => { if (typeof socZmena === 'function') socZmena(); };
const KOD_SLOVA = ['SOVA', 'DUHA', 'VLAK', 'RYBA', 'KOLO', 'SLON', 'MRAK', 'KVET', 'LIST', 'ZAJO'], KOD_ZNAKY = 'ABCDEFGHJKMNPRSTUVXYZ23456789';
const novyKod = () => KOD_SLOVA[Math.floor(Math.random() * KOD_SLOVA.length)] + '-' + Array.from({ length: 4 }, () => KOD_ZNAKY[Math.floor(Math.random() * KOD_ZNAKY.length)]).join('');
function socZastav() {
  [...socOdbery, ...socZozn].forEach(f => f()); Object.values(socPriatelia).forEach(f => f());
  socOdbery = []; socZozn = []; socPriatelia = {}; socZoznamy = false; socOtlacok = '';
  Object.assign(Soc, { pid: null, nacitane: false, zapnute: false, profil: null, overene: false, ziadosti: [], priatelia: {}, profily: {}, spravy: {}, citane: {} });
}
function socStart(pid) {
  if (Soc.pid === pid && socOdbery.length) return;
  socZastav();
  if (!pid || !Cloud.pouzivatel) return;
  Soc.pid = pid;
  socOdbery.push(onSnapshot(doc(db, 'profily', pid), { includeMetadataChanges: true }, sn => {
    if (Soc.pid !== pid) return;
    Soc.profil = sn.exists() ? sn.data() : null; Soc.zapnute = !!(Soc.profil && Soc.profil.zapnute); Soc.nacitane = true; Soc.overene = !sn.metadata.fromCache;
    // zoznamy až keď cloud profil naozaj má (inak ich pravidlá odmietnu)
    if (Soc.zapnute && !socZoznamy && !sn.metadata.hasPendingWrites) socZoznamyStart(pid);
    if (Soc.zapnute) socUlozProfil(); // pokrok mohol pribudnúť na inom telefóne alebo kým sa načítaval profil
    socObnov();
  }, () => { Soc.nacitane = true; socObnov(); }));
}
function socZoznamyStart(pid) {
  socZozn.forEach(f => f()); socZozn = []; socZoznamy = true;
  // pri chybe (napríklad profil sa ešte len ukladá) skúsime znova o chvíľu
  const znova = () => { if (Soc.pid !== pid || !socZoznamy) return; socZozn.forEach(f => f()); socZozn = []; socZoznamy = false; setTimeout(() => { if (Soc.pid === pid && Soc.zapnute && !socZoznamy) socZoznamyStart(pid); }, 3000); };
  socZozn.push(onSnapshot(query(collection(db, 'profily', pid, 'ziadosti'), orderBy('kedy'), limit(30)), sn => {
    Soc.ziadosti = sn.docs.map(x => ({ id: x.id, ...x.data() })); socObnov();
    // žiadosť od dieťaťa, ktorého profil už neexistuje (zmazaný účet), sa uprace
    sn.docs.filter(x => !socOverene.has(x.id)).forEach(x => { socOverene.add(x.id); getDocFromServer(doc(db, 'profily', x.id)).then(p => { if (!p.exists()) return deleteDoc(x.ref); }).catch(() => socOverene.delete(x.id)); });
  }, znova));
  socZozn.push(onSnapshot(collection(db, 'profily', pid, 'priatelia'), sn => {
    const ids = sn.docs.map(x => x.id);
    Soc.priatelia = Object.fromEntries(ids.map(f => [f, true]));
    ids.filter(f => !socPriatelia[f]).forEach(f => socSleduj(pid, f));
    Object.keys(socPriatelia).filter(f => !ids.includes(f)).forEach(f => { socPriatelia[f](); delete socPriatelia[f]; delete Soc.profily[f]; delete Soc.spravy[f]; });
    cakaZoznam(pid).filter(x => ids.includes(x.pid)).forEach(x => cakaZmen(pid, x.pid, null));
    socObnov();
  }, znova));
  cakaNacitaj(pid).catch(() => {}).then(() => { if (Soc.pid === pid) cakaOver(pid, true); });
  textySkontroluj(pid).catch(() => {});
}
function socSleduj(pid, f) {
  const a = onSnapshot(doc(db, 'profily', f), sn => { Soc.profily[f] = sn.exists() ? sn.data() : null; socObnov(); }, () => {});
  let prvy = true;
  const b = onSnapshot(query(collection(db, 'rozhovory', rozhovor(pid, f), 'spravy'), orderBy('kedy', 'desc'), limit(40)), sn => {
    const cas = m => m.kedy && m.kedy.toMillis ? m.kedy.toMillis() : Date.now();
    Soc.spravy[f] = sn.docs.map(x => { const m = x.data({ serverTimestamps: 'estimate' }); return { id: x.id, od: m.od, k: m.k, x: m.x, n: m.n, t: m.t, h: m.h, r: m.r, kedy: cas(m) }; }).reverse();
    // nová správa od priateľa, kým appka beží: upozornenie
    if (!prvy) sn.docChanges().filter(c => c.type === 'added' && c.doc.data().od === f).forEach(c => { if (typeof socNovaSprava === 'function') socNovaSprava(f); });
    prvy = false;
    socObnov();
  }, () => {});
  const c = onSnapshot(doc(db, 'rozhovory', rozhovor(pid, f), 'citane', f), sn => { const k = sn.exists() && sn.data({ serverTimestamps: 'estimate' }).kedy; Soc.citane[f] = k && k.toMillis ? k.toMillis() : 0; socObnov(); }, () => {});
  socPriatelia[f] = () => { a(); b(); c(); };
}
// verejný profil: len meno, postavička a pokrok z hry; body za týždeň = body - tyzStart (od pondelka). Voľné písanie tu nie je: mení ho len Soc.pisanie
function socData(kod, zapnute = true) {
  const p = Soc.profil, tk = tyzKluc(), body = Math.max(0, Math.round(st.body || 0));
  return {
    meno: (st.meno || 'Dieťa').slice(0, 20), avatar: { ...st.avatar }, body, seria: Math.min(5000, seria()), temy: Math.min(1000, st.done.filter(id => { const t = byId(id); return t && !t.x; }).length),
    odznaky: Math.min(500, st.odznaky.length), posledne: st.odznaky.slice(-5), tyzKey: tk,
    tyzStart: p && p.tyzKey === tk ? Math.min(p.tyzStart, body) : p ? Math.min(p.body, body) : body,
    kod, rodina: Cloud.pouzivatel.uid, zapnute, ...xProfil(p),
  };
}
function socUlozProfil() {
  if (!Soc.zapnute || !Soc.profil || Soc.pid !== st.dietaId || !Cloud.pouzivatel) return;
  const p = Soc.profil, d = socData(p.kod), o = JSON.stringify(d);
  if (o === socOtlacok) return;
  socOtlacok = o;
  const rovnake = ['meno', 'body', 'seria', 'temy', 'odznaky', 'tyzKey', 'tyzStart'].every(k => p[k] === d[k]) && JSON.stringify(p.posledne) === JSON.stringify(d.posledne) && zoradene(p.avatar) === zoradene(d.avatar) && zoradene(p.x) === zoradene(d.x || p.x);
  if (rovnake) return; // bez zmeny nič nezapisujeme
  // len pokrok: zapnutie, kód a voľné písanie mení iba rodič, zariadenie so starším stavom ich nesmie vrátiť späť
  const { kod, rodina, zapnute, ...pokrok } = d;
  updateDoc(doc(db, 'profily', Soc.pid), { ...pokrok, upravene: serverTimestamp() }).catch(() => { socOtlacok = ''; });
}
// zmena profilu spolu so zmazaním jeho kódu; keď kód už neexistuje (cloud také mazanie odmietne), urobí sa len zmena profilu
async function sKodom(kod, zmena) {
  const davka = async sKodu => { const b = writeBatch(db); zmena(b); if (sKodu) b.delete(doc(db, 'kody', kod)); await b.commit(); };
  try { await davka(!!kod); } catch (e) { if (!kod || !e || e.code !== 'permission-denied') throw e; await davka(false); }
}
function socZmaz(id) {
  if (Soc.pid === id) socZastav();
  zmazNeskor({ d: id });
}
Object.assign(Soc, {
  async zapni() {
    const pid = st.dietaId;
    if (!pid || !Cloud.pouzivatel) throw 'Najprv sa prihláste.';
    for (let pokus = 0; pokus < 6; pokus++) {
      const kod = novyKod();
      if ((await getDoc(doc(db, 'kody', kod))).exists()) continue;
      const b = writeBatch(db), d = { ...socData(kod), upravene: serverTimestamp() };
      b.set(doc(db, 'profily', pid), d, { mergeFields: Object.keys(d) }); // voľné písanie ostane, aké bolo
      b.set(doc(db, 'kody', kod), { pid, rodina: Cloud.pouzivatel.uid });
      try { await b.commit(); return true; } catch (e) { if ((e && e.code !== 'permission-denied') || pokus === 5) throw e; }
    }
    throw 'Kód sa nepodarilo vytvoriť, skúste znova.';
  },
  // Rodič zapne alebo vypne voľné písanie jedného dieťaťa (v správach ho musia mať zapnuté obe deti). Transakcia ide rovno na server:
  // bez internetu zlyhá, nečaká vo fronte a prepínač ukazuje, čo naozaj platí. Pravidlá zmenu pustia len s časom pisanieKedy.
  async pisanie(pid, v) {
    if (navigator.onLine === false) throw { code: 'unavailable' };
    const ref = doc(db, 'profily', pid), do_ = Date.now() + 10000;
    Soc.pisanieCaka = pid;
    try {
      await runTransaction(db, async t => {
        if (Date.now() > do_) throw { code: 'unavailable' }; // pri zlom spojení neskúšať donekonečna
        if (!(await t.get(ref)).exists()) throw { code: 'not-found' };
        t.update(ref, { pisanie: !!v, pisanieKedy: serverTimestamp(), upravene: serverTimestamp() });
      });
      for (let i = 0; i < 30 && Soc.pid === pid && Soc.profil && !!Soc.profil.pisanie !== !!v; i++) await new Promise(r => setTimeout(r, 100)); // kým to ukáže aj prepínač
    } finally { Soc.pisanieCaka = null; }
  },
  async vypni() {
    const p = Soc.profil;
    if (!p) return;
    const ref = doc(db, 'profily', Soc.pid), d = { ...socData('', false), upravene: serverTimestamp() };
    await sKodom(p.kod, b => b.update(ref, d));
  },
  async ziadost(text) {
    const c = String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 8) throw 'Kód má 8 znakov, napríklad SOVA-K7M2.';
    const kod = c.slice(0, 4) + '-' + c.slice(4);
    if (Soc.profil && kod === Soc.profil.kod) throw 'To je tvoj vlastný kód.';
    const k = await getDoc(doc(db, 'kody', kod));
    if (!k.exists()) throw 'Taký kód neexistuje. Skontroluj ho.';
    const ciel = k.data().pid;
    if (ciel === Soc.pid) throw 'To je tvoj vlastný kód.';
    if (Soc.priatelia[ciel]) throw 'Už ste priatelia.';
    if (Soc.ziadosti.some(z => z.id === ciel)) { await Soc.prijmi(ciel); return 'priatelia'; } // kamarát už poslal žiadosť nám
    const cp = await getDoc(doc(db, 'profily', ciel));
    try {
      await setDoc(doc(db, 'profily', ciel, 'ziadosti', Soc.pid), { meno: (st.meno || 'Dieťa').slice(0, 20), avatar: { ...st.avatar }, rodina: Cloud.pouzivatel.uid, kedy: serverTimestamp() });
    } catch (e) { if (e && e.code === 'permission-denied') throw 'Žiadosť už čaká, alebo má kamarát priateľov vypnutých.'; throw e; }
    cakaZmen(Soc.pid, ciel, cp.exists() ? cp.data().meno : kod);
    return 'ziadost';
  },
  async prijmi(f) {
    const b = writeBatch(db);
    b.set(doc(db, 'profily', Soc.pid, 'priatelia', f), { kedy: serverTimestamp() });
    b.set(doc(db, 'profily', f, 'priatelia', Soc.pid), { kedy: serverTimestamp() });
    b.delete(doc(db, 'profily', Soc.pid, 'ziadosti', f));
    const pid = Soc.pid;
    await b.commit();
    deleteDoc(doc(db, 'profily', f, 'ziadosti', pid)).catch(() => {}); // keď si žiadosť poslali navzájom, aj tá druhá je vybavená
  },
  overCaka: () => { if (Soc.pid && Soc.zapnute) cakaOver(Soc.pid); },
  odmietni: f => deleteDoc(doc(db, 'profily', Soc.pid, 'ziadosti', f)),
  async odober(f) {
    const pid = Soc.pid, b = writeBatch(db);
    b.delete(doc(db, 'profily', pid, 'priatelia', f));
    b.delete(doc(db, 'profily', f, 'priatelia', pid));
    const hotovo = b.commit();
    zmazNeskor({ d: pid, f }); // po odobratí priateľa sa zmažú aj správy; zapíše sa hneď, aby to platilo aj bez internetu
    await hotovo;
  },
  posli(f, m) {
    if (!Soc.priatelia[f]) return Promise.reject('Už nie ste priatelia.');
    const pid = Soc.pid, ref = doc(collection(db, 'rozhovory', rozhovor(pid, f), 'spravy')), z = setDoc(ref, { od: pid, ...m, kedy: serverTimestamp() });
    if (!m.x) return z;
    textyTeraz.add(ref.id); textZapis(pid, ref.id, f);
    return z.then(() => textZapis(pid, ref.id), async e => { textZapis(pid, ref.id); throw e && e.code === 'permission-denied' ? await textNeodisiel(pid, f) : e; });
  },
  // pochvala témou všetkým priateľom naraz
  pochval(t, h) { return Promise.allSettled(Object.keys(Soc.priatelia).map(f => Soc.posli(f, { t, h }))).then(v => { if (v.length && !v.some(x => x.status === 'fulfilled')) throw 'Správa sa nikomu nedostala.'; return v; }); },
  // srdiečko na správu priateľa (druhé ťuknutie ho zruší)
  reaguj(f, id) {
    const m = (Soc.spravy[f] || []).find(x => x.id === id);
    if (!m || m.od === Soc.pid) return Promise.resolve();
    m.r = m.r ? undefined : 'srdce';
    return updateDoc(doc(db, 'rozhovory', rozhovor(Soc.pid, f), 'spravy', id), { r: m.r ? 'srdce' : deleteField() });
  },
  // „Videné“: zapíšeme, len keď pribudla nová správa od priateľa
  precitaj(f) {
    const m = (Soc.spravy[f] || []).filter(x => x.od === f).slice(-1)[0];
    if (!m || (socCitanie[Soc.pid + ':' + f] || 0) >= m.kedy) return;
    socCitanie[Soc.pid + ':' + f] = m.kedy;
    setDoc(doc(db, 'rozhovory', rozhovor(Soc.pid, f), 'citane', Soc.pid), { kedy: serverTimestamp() }).catch(() => { socCitanie[Soc.pid + ':' + f] = 0; });
  },
});
Cloud.soc = Soc;

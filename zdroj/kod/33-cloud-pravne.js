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
  const rid = rozhovor(a, b), sp = await getDocs(collection(db, 'rozhovory', rid, 'spravy'));
  await Promise.all(sp.docs.map(x => deleteDoc(x.ref)));
  await Promise.all([a, b].map(p => deleteDoc(doc(db, 'rozhovory', rid, 'citane', p))));
}
// všetko z Priateľov za jedno dieťa: rozhovory, priateľstvá na oboch stranách, žiadosti, kód a verejný profil.
// prisne = pri zmazaní účtu: prvá chyba mazanie zastaví, aby po zmazanom účte nič neostalo. Inak sa zmaže, čo sa dá.
async function zmazPriatelov(pid, prisne) {
  const mozno = slub => prisne ? slub : slub.catch(() => {});
  const sn = await getDoc(doc(db, 'profily', pid));
  if (!sn.exists()) return;
  await mozno((async () => {
    // poradie: kým profil existuje, pravidlá dovolia mazať jeho priateľstvá, žiadosti aj rozhovory
    for (const x of (await getDocs(collection(db, 'profily', pid, 'priatelia'))).docs) {
      await mozno(zmazRozhovor(pid, x.id));
      const b = writeBatch(db); b.delete(doc(db, 'profily', pid, 'priatelia', x.id)); b.delete(doc(db, 'profily', x.id, 'priatelia', pid));
      await mozno(b.commit());
    }
    for (const x of (await getDocs(collection(db, 'profily', pid, 'ziadosti'))).docs) await mozno(deleteDoc(x.ref));
  })());
  // odoslané žiadosti, ktoré ešte nikto neprijal (appka si ich pamätá v zariadení)
  await Promise.allSettled(S.get('soc-caka-' + pid, []).map(x => deleteDoc(doc(db, 'profily', x.pid, 'ziadosti', pid))));
  const b = writeBatch(db); b.delete(doc(db, 'profily', pid)); if (sn.data().kod) b.delete(doc(db, 'kody', sn.data().kod));
  await b.commit();
}

// údaje v tomto zariadení: databáza Firestore a všetky kľúče appky
async function zmazZariadenie() {
  try { await sLimitom((async () => { await terminate(db); await clearIndexedDbPersistence(db); })(), 5000); } catch (e) { /* ostane najviac pamäť prehliadača */ }
  try { Object.keys(localStorage).filter(k => k.startsWith('svet3:')).forEach(k => localStorage.removeItem(k)); S.set('ucet-zmazany', true); } catch (e) { /* bez úložiska niet čo mazať */ }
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
    socZastav(); dedinkaStop(); st.dietaId = null; Dedinka.id = null; Dedinka.d = null;
    await sLimitom((async () => {
      for (const d of (await getDocsFromServer(collection(db, 'rodiny', uid, 'deti'))).docs) {
        await zmazPriatelov(d.id, true);
        await deleteDoc(doc(db, 'rodiny', uid, 'deti', d.id, 'hra', 'dedinka'));
        await deleteDoc(d.ref);
      }
      for (const c of [['rodiny', uid, 'rodic', 'profil'], ['rodiny', uid, 'rodic', 'suhlas'], ['pokrok', uid], ['statistiky', uid]]) await deleteDoc(doc(db, ...c));
    })(), 90000);
    await deleteUser(u);
    await zmazZariadenie();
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
        const d = { id: x.id, ...x.data(), dedinka: await jeden('rodiny', uid, 'deti', x.id, 'hra', 'dedinka'), profilPrePriatelov: await jeden('profily', x.id) };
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
      Object.keys(localStorage).filter(k => k.startsWith('svet3:')).forEach(k => { vZariadeni[k.slice(6)] = S.get(k.slice(6), null); });
      return {
        vytvorene: new Date().toISOString(),
        ucet: { email: u.email, id: uid, prihlasenie: u.providerData.map(x => ({ sposob: x.providerId, meno: x.displayName, email: x.email, fotka: x.photoURL })), vytvoreny: u.metadata.creationTime, naposledyPrihlaseny: u.metadata.lastSignInTime },
        rodic, suhlas: await jeden('rodiny', uid, 'rodic', 'suhlas'), deti, starsiPokrok: await jeden('pokrok', uid),
        // statistiky číta len prevádzkovateľ (pravidlá), preto sa tu len popíšu
        prehladPrePrevadzkovatela: statPovolene() ? 'Súhrn o používaní je zapnutý: prevádzkovateľ má e-mail, počty detí podľa veku, prebraté a obľúbené témy, hry, dni používania, počet priateľov a verziu appky. Kópiu pošle na požiadanie.' : 'Súhrn o používaní je vypnutý, nič sa neposiela.',
        vZariadeni,
      };
    };
    const data = await sLimitom(citaj(), 60000);
    return JSON.stringify(data, (k, v) => v && typeof v === 'object' && v.seconds !== undefined && v.nanoseconds !== undefined ? new Date(v.seconds * 1000).toISOString() : v, 2);
  },
});

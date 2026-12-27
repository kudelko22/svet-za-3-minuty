// Prehľad pre vlastníka: časť Svetom X (kódy, rodiny s X, nahranie bonusových tém). Volá ju admin.html po prihlásení vlastníka.
// Celý kód sa ukáže len raz pri vytvorení. Do databázy ide len jeho odtlačok a posledné štyri znaky, preto sa stratený kód nedá zistiť, dá sa zrušiť.
window.AdminX = (() => {
  const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', DLZKA = 24, MAX_BALIK = 700000; // text balíka v znakoch (limit dokumentu je 1 MiB)
/*@kontrola začiatok: ten istý blok je v zdroj/kod/03w-x-obsah.js, zhodu stráži zdroj/test.js*/
const xKontrola = (() => {
  // kresba témy: len tvary a prechody farieb, žiadne skripty, udalosti, obrázky ani odkazy von
  const TAGY = 'g|path|circle|ellipse|rect|line|polyline|polygon|defs|linearGradient|radialGradient|stop|clipPath|use', ZNACKA = new RegExp('^</?(?:' + TAGY + ')(?:\\s+[a-zA-Z][a-zA-Z0-9-]*="[^"<>]*")*\\s*/?>$');
  const kresba = s => {
    if (typeof s !== 'string' || !s || s.length > 60000) return false;
    const zn = s.match(/<[^>]*>/g) || []; if (s.replace(/<[^>]*>/g, '').trim() || !zn.every(z => ZNACKA.test(z))) return false;
    return !/\son\w+=/i.test(s) && !/style="[^"]*(?:url|expression|@import)/i.test(s) && !/url\((?!#)/i.test(s) && !/href="(?!#)/i.test(s) && !/&#|javascript:/i.test(s);
  };
  const text = (t, max) => typeof t === 'string' && t.trim().length > 0 && t.length <= max && !/[<>]/.test(t);
  // vráti '' alebo dôvod, prečo téma nie je v poriadku
  const tema = (t, kategorie) => {
    if (!t || typeof t !== 'object') return 'nie je to téma';
    if (!/^x-[a-z0-9-]{2,26}$/.test(t.id || '')) return 'id má byť x- a malé písmená bez diakritiky';
    if (kategorie && !kategorie.includes(t.k)) return 'neznáma kategória ' + t.k;
    if (!text(t.t, 80)) return 'chýba názov (t)'; if (!text(t.m, 2000)) return 'chýba text (m)'; if (!text(t.s, 3000)) return 'chýba Do hĺbky (s)'; if (!text(t.p, 1000)) return 'chýba príklad (p)';
    if (!Array.isArray(t.o) || !t.o.length || t.o.length > 6 || !t.o.every(o => text(o, 300))) return 'zlé otázky na rozhovor (o)';
    if (!Array.isArray(t.r) || t.r.length > 6 || !t.r.every(r => /^[a-z0-9-]{2,30}$/.test(r))) return 'zlé súvisiace témy (r)';
    if (t.vek !== undefined && !['mladsi', 'starsi'].includes(t.vek)) return 'zlý vek';
    if (!Array.isArray(t.z) || t.z.length < 3 || t.z.length > 12) return 'treba 3 až 12 otázok (z)';
    for (const q of t.z) {
      if (!q || !text(q.q, 300) || !Array.isArray(q.a) || q.a.length < 2 || q.a.length > 4) return 'zlá otázka: ' + String(q && q.q).slice(0, 40);
      if (!q.a.every(a => Array.isArray(a) && a.length === 2 && typeof a[0] === 'string' && a[0].length <= 12 && !/[<>&"]/.test(a[0]) && text(a[1], 200))) return 'zlá odpoveď: ' + q.q.slice(0, 40);
      if (q.w !== undefined && !text(q.w, 400)) return 'zlé vysvetlenie: ' + q.q.slice(0, 40);
      if (q.h !== undefined && (!Array.isArray(q.h) || !q.h.length || q.h.length > 3 || !q.h.every(h => text(h, 200)))) return 'zlé ťažšie odpovede: ' + q.q.slice(0, 40);
      if (q.v !== undefined && q.v !== 's') return 'zlá značka veku otázky';
    }
    return kresba(t.kr) ? '' : 'chýba kresba (kr) alebo je v nej niečo nedovolené';
  };
  return { kresba, tema };
})();
/*@kontrola koniec*/
  const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const novyKod = () => [...crypto.getRandomValues(new Uint8Array(DLZKA))].map(b => ABC[b & 31]).join(''); // 32 znakov = presne 5 bitov, spolu 120 bitov
  const pekne = k => k.match(/.{4}/g).join('-');
  const datum = t => t && t.toDate ? t.toDate().toLocaleDateString('sk') : '?';
  // témy → balíky do databázy; poradie podľa súboru, id sa nesmú opakovať
  function balikuj(temy, kategorie) {
    if (!Array.isArray(temy) || !temy.length) return { chyba: 'V súbore nie je zoznam tém.' };
    const zle = [], mam = new Set(); for (const t of temy) { const c = xKontrola.tema(t, kategorie); if (c) zle.push((t && (t.t || t.id) || '?') + ': ' + c); else if (mam.has(t.id)) zle.push(t.id + ': id je v súbore dvakrát'); if (t) mam.add(t.id); }
    if (zle.length) return { chyba: 'Nič sa nenahralo, treba opraviť: ' + zle.slice(0, 8).join('; ') };
    const b = [[]]; let d = 2; for (const t of temy) { const n = new TextEncoder().encode(JSON.stringify(t)).length + 1; if (d + n > MAX_BALIK && b[b.length - 1].length) { b.push([]); d = 2; } b[b.length - 1].push(t); d += n; }
    return b.length > 20 ? { chyba: 'Tém je priveľa (najviac 20 balíkov).' } : { baliky: b.map(x => JSON.stringify(x)) };
  }
  async function vykresli(kam, { F, db, el, rodiny, kategorie }) {
    const { collection, doc, getDocs, getDocFromServer, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp } = F, znova = () => vykresli(kam, { F, db, el, rodiny, kategorie });
    const chyba = e => alert('Nepodarilo sa: ' + (e.code || e.message)), k = el('div', 'karta siroka'); k.id = 'x-karta';
    let kody, stavy, zoz; try { [kody, stavy, zoz] = await Promise.all([getDocs(collection(db, 'xkody')), getDocs(collection(db, 'svetomx')), getDocFromServer(doc(db, 'xobsah', 'zoznam'))]); }
    catch (e) { k.append(el('h2', '', 'Svetom X'), el('div', 'muted', 'Zatiaľ sa nedá načítať (' + (e.code || e.message) + '). Treba nasadiť pravidlá databázy pre Svetom X.')); return hotovo(); }
    function hotovo() { const st = kam.querySelector('#x-karta'); if (st) st.replaceWith(k); else kam.prepend(k); }
    const email = Object.fromEntries(rodiny.map(r => [r.id, r.email || r.id])), kto = {}; stavy.docs.forEach(d => { kto[d.data().kod] = d.id; });
    const teraz = Date.now(), plati = x => !x.vypnute && (!x.dni || x.od.toMillis() + x.dni * 864e5 > teraz);
    const nove = kody.docs.filter(d => !d.data().pouzity), pouz = kody.docs.filter(d => d.data().pouzity).sort((a, b) => (b.data().kedy ? b.data().kedy.toMillis() : 0) - (a.data().kedy ? a.data().kedy.toMillis() : 0));
    k.append(el('h2', '', 'Svetom X'), el('p', 'muted', 'Rodín s platným X: ' + stavy.docs.filter(d => plati(d.data())).length + ' · nepoužitých kódov: ' + nove.length + ' · použitých: ' + pouz.length));
    // nový kód
    const r = el('div', 'xa-r'), vyb = el('select'); vyb.id = 'x-dni'; vyb.setAttribute('aria-label', 'Platnosť kódu'); for (const [v, t] of [['365', 'na rok'], ['0', 'bez konca']]) { const o = el('option', '', t); o.value = v; vyb.append(o); }
    const bt = el('button', '', 'Vytvoriť kód'), von = el('div', 'xa-kod'); bt.id = 'x-novy'; von.hidden = true; r.append(vyb, bt); k.append(r, von);
    bt.onclick = async () => {
      bt.disabled = true; const kod = novyKod(), dni = +vyb.value;
      try {
        await setDoc(doc(db, 'xkody', await sha(await sha(kod))), { dni, kon: kod.slice(-4), pouzity: false, vytvoreny: serverTimestamp() });
        von.textContent = ''; const c = el('code', '', pekne(kod)), kop = el('button', 'druhe', 'Kopírovať'); kop.onclick = () => navigator.clipboard.writeText(pekne(kod)).then(() => { kop.textContent = 'Skopírované'; }, () => {});
        von.append(c, kop, el('div', 'muted', 'Platí ' + (dni ? 'rok od zadania' : 'bez konca') + '. Odložte si ho hneď, celý sa už nikdy neukáže.')); von.hidden = false;
        const ul = kam.querySelector('#x-nove'); if (ul) ul.prepend(riadok('…' + kod.slice(-4), (dni ? 'na rok' : 'bez konca') + ' · vytvorený práve teraz')); // tlačidlo Zrušiť pribudne po obnovení
      } catch (e) { chyba(e); } bt.disabled = false;
    };
    const riadok = (n, d, tl, f, zle) => { const j = el('div', 'ucet'), b = tl && el('button', 'blok' + (zle ? '' : ' je'), tl); if (b) b.onclick = async () => { b.disabled = true; try { await f(); await znova(); } catch (e) { b.disabled = false; if (e) chyba(e); } }; j.append(el('div', 'm', n)); if (b) j.append(b); j.append(el('div', 'd', d)); return j; };
    const cast = (n, id, riadky, prazdne) => { const s = el('details', 'xa-c'), h = el('summary', '', n), v = el('div'); v.id = id; s.open = riadky.length < 12; if (riadky.length) v.append(...riadky); else v.append(el('div', 'muted', prazdne)); s.append(h, v); k.append(s); };
    cast('Nepoužité kódy (' + nove.length + ')', 'x-nove', nove.map(d => { const x = d.data(); return riadok('…' + x.kon, (x.dni ? 'na ' + (x.dni === 365 ? 'rok' : x.dni + ' dní') : 'bez konca') + ' · vytvorený ' + datum(x.vytvoreny), 'Zrušiť', async () => { if (!confirm('Zrušiť kód …' + x.kon + '? Už sa nebude dať použiť.')) throw null; await deleteDoc(d.ref); }, true); }), 'Žiadne.');
    cast('Rodiny so Svetom X (' + stavy.docs.length + ')', 'x-rodiny', stavy.docs.map(d => { const x = d.data(), p = plati(x), kon = kody.docs.find(y => y.id === x.kod);
      return riadok(email[d.id] || d.id, (x.vypnute ? 'VYPNUTÉ' : p ? 'platí' : 'skončilo') + ' · ' + (x.dni ? 'do ' + new Date(x.od.toMillis() + x.dni * 864e5).toLocaleDateString('sk') : 'bez konca') + ' · od ' + datum(x.od) + (kon ? ' · kód …' + kon.data().kon : ''),
        x.vypnute ? 'Zapnúť' : 'Vypnúť', async () => { if (!x.vypnute && !confirm('Vypnúť Svetom X rodine ' + (email[d.id] || d.id) + '? Získané veci deťom ostanú.')) throw null; await updateDoc(d.ref, { vypnute: !x.vypnute, zmenene: serverTimestamp() }); }, !x.vypnute); }), 'Zatiaľ žiadna.');
    cast('Použité kódy (' + pouz.length + ')', 'x-pouzite', pouz.map(d => { const x = d.data(), u = kto[d.id]; return riadok('…' + x.kon, (x.dni ? 'na ' + (x.dni === 365 ? 'rok' : x.dni + ' dní') : 'bez konca') + ' · použitý ' + datum(x.kedy) + (u ? ' · ' + (email[u] || u) : ' · neskôr predĺžený alebo zmazaný účet')); }), 'Zatiaľ žiadne.');
    // bonusové témy
    const m = zoz.exists() ? zoz.data() : null, bl = el('div', 'xa-c'), sub = el('input'); sub.type = 'file'; sub.accept = '.json,application/json'; sub.id = 'x-subor'; const vys = el('p', 'muted'); vys.id = 'x-vysledok';
    bl.append(el('b', '', 'Bonusové témy'), el('p', 'muted', m ? 'V databáze je ' + m.tem + ' tém v ' + Object.keys(m.baliky).length + ' balíkoch, nahrané ' + datum(m.upravene) + '.' : 'V databáze zatiaľ nie sú žiadne.'), el('p', 'muted', 'Vyberte súbor JSON so všetkými témami. Nahradí celý doterajší obsah, súbor nedávajte do repozitára.'), sub, vys); k.append(bl);
    sub.onchange = async () => {
      const f = sub.files[0]; if (!f) return; vys.textContent = 'Kontrolujem…'; let temy; try { temy = JSON.parse(await f.text()); } catch (e) { vys.textContent = 'Súbor nie je platný JSON: ' + e.message; return; }
      const b = balikuj(temy, kategorie); if (b.chyba) { vys.textContent = b.chyba; sub.value = ''; return; }
      if (!confirm('Nahrať ' + temy.length + ' tém (' + b.baliky.length + ' balíkov) a nahradiť doterajšie?')) { vys.textContent = ''; sub.value = ''; return; }
      try {
        const stare = m ? Object.keys(m.baliky) : [], mapa = {};
        for (let i = 0; i < b.baliky.length; i++) { const id = 'b' + (i + 1), o = (await sha(b.baliky[i])).slice(0, 12), v = parseInt(o, 16) % 2000000000 + 1; if (!m || m.baliky[id] !== v) await setDoc(doc(db, 'xobsah', id), { text: b.baliky[i], upravene: serverTimestamp() }); mapa[id] = v; }
        const w = writeBatch(db); w.set(doc(db, 'xobsah', 'zoznam'), { baliky: mapa, tem: temy.length, upravene: serverTimestamp() }); stare.filter(id => !mapa[id]).forEach(id => w.delete(doc(db, 'xobsah', id))); await w.commit();
        await znova(); document.getElementById('x-vysledok').textContent = 'Hotovo, nahraných ' + temy.length + ' tém.';
      } catch (e) { vys.textContent = 'Nepodarilo sa: ' + (e.code || e.message); }
    };
    hotovo();
  }
  return { vykresli, balikuj, novyKod, pekne, sha };
})();

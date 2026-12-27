/* ============ Svetom X (5.25): rozšírenie pre celú rodinu ============
   Rozhranie pre ostatné časti (podrobne v zmluve, príklady v súboroch 40 až 47):
     SvetomX.ma()                    má rodina práve teraz platný Svetom X? (funguje aj bez internetu a hneď pri štarte)
     SvetomX.mala()                  má alebo niekedy mala (získané veci ostávajú)
     SvetomX.cast(id, {...})         prihlási časť: html (vložky do obrazoviek), obrazovka, klik, na (udalosti)
     SvetomX.html(miesto, ...udaje)  vložky všetkých častí na jedno miesto; chyba jednej časti nikdy nezhodí obrazovku
     SvetomX.otvor(id)               otvorí obrazovku časti (view 'x-<id>')
     SvetomX.znak() stitok() zamok() jednotný znak, zlatý štítok a zamknutý stav (07x-znak.js)
     XVeci, XCesta                   veci dieťaťa a cesta mesiaca (03y-x-veci.js)
   Čo platí, určuje len databáza (svetomx/{uid}, firestore.rules); tu je posledná známa hodnota v zariadení. */
/* Vzhľad „matná oceľ“ (79z-x-ocel.css): trieda na <html>, kým X platí. '' = vypnuté, rodina s X vidí bežný vzhľad. Pred vykreslením ju dáva
   aj skript v hlave (zostav.js číta hodnotu odtiaľto), preto pri štarte nič neblikne. */
const X_VZHLAD = 'x-ocel';
const SvetomX = {
  casti: {}, uid: null, stav: null, // stav = { od: ms, dni (0 = bez konca), vypnute, kod } alebo null
  // ---------- platnosť ----------
  koniec: s => !s ? 0 : s.dni ? s.od + s.dni * 864e5 : Infinity,
  plynie(s, teraz = Date.now()) { return !!s && !s.vypnute && this.koniec(s) > teraz; },
  // kým sa účet načítava (štart appky), platí krátka značka x-teraz; po odhlásení sa maže
  ma() {
    if (this.uid) return this.plynie(this.stav);
    const z = S.get('x-teraz', null); return !!z && (z.do === 0 || z.do > Date.now());
  },
  mala() { return this.uid ? !!this.stav : this.ma(); },
  // prihlásený účet (null = odhlásenie): hneď platí posledná známa hodnota zo zariadenia
  ucet(uid) {
    this.uid = uid || null; this.stav = uid ? this.citaj(S.get('x-stav-' + uid, null)) : null; this.znacka();
  },
  citaj(x) { return x && typeof x === 'object' && Number.isFinite(x.od) && Number.isFinite(x.dni) ? { od: x.od, dni: x.dni, vypnute: !!x.vypnute, kod: String(x.kod || '') } : null; },
  znacka() {
    const m = !!this.uid && this.plynie(this.stav), k = m ? this.koniec(this.stav) : 0, z = m ? { do: k === Infinity ? 0 : k } : null;
    if (JSON.stringify(S.get('x-teraz', null)) !== JSON.stringify(z)) S.set('x-teraz', z);
    try { const h = document.documentElement; if (h.dataset) { if (m) h.dataset.svetomx = '1'; else delete h.dataset.svetomx; if (X_VZHLAD && h.classList && h.classList.contains(X_VZHLAD) !== m) { h.classList.toggle(X_VZHLAD, m); Rezim.pouzi(); } } } catch (e) { /* test bez stránky */ }
  },
  // odpoveď databázy: s = stav alebo null (server povedal, že X nie je). Prázdna odpoveď z pamäte sem nesmie prísť (35-cloud-x.js).
  prijmi(uid, s) {
    if (uid !== this.uid) return;
    const bolo = this.ma(), n = this.citaj(s), inak = JSON.stringify(n) !== JSON.stringify(this.stav);
    if (!inak) return;
    this.stav = n; S.set('x-stav-' + uid, n); this.znacka();
    const je = this.ma(); if (bolo !== je) this.udalost(je ? 'zapnute' : 'vypnute');
    this.prekresli();
  },
  prekresli() { if (typeof renderTicho !== 'function' || st.flow || st.hra || st.auto || st.ang || st.misia) return; if (st.faza === 'appka' || /^rodic/.test(st.faza)) renderTicho(); },
  // prechod na X (celá animácia) ešte toto zariadenie pre tento účet nevidelo
  prechodCaka() { return this.ma() && !!this.uid && S.get('x-prechod-' + this.uid, '') !== '1'; },
  prechodVidel() { if (this.uid) S.set('x-prechod-' + this.uid, '1'); },
  // ---------- časti ----------
  cast(id, c) {
    this.casti[id] = c;
    if (c.obrazovka && typeof views === 'object') views['x-' + id] = () => { try { return c.obrazovka(); } catch (e) { this.chyba(id, e); return '<div class="karta"><p class="tx">Toto sa teraz nedá ukázať.</p><button class="btn" data-go="domov">Domov</button></div>'; } };
    return c;
  },
  chyba(id, e) { try { console.error('Svetom X, časť ' + id + ':', e); } catch (x) { /* nič */ } },
  html(miesto, ...udaje) {
    let v = ''; for (const [id, c] of Object.entries(this.casti)) { const f = c.html && c.html[miesto]; if (f) try { v += f.apply(c, udaje) || ''; } catch (e) { this.chyba(id, e); } }
    return v;
  },
  // udalosť pre časti (zapnute, vypnute, domov, tema, hra…); vráti výsledky, ktoré časti vrátili
  udalost(nazov, ...udaje) {
    const v = []; for (const [id, c] of Object.entries(this.casti)) { const f = c.na && c.na[nazov]; if (f) try { const r = f.apply(c, udaje); if (r !== undefined) v.push(r); } catch (e) { this.chyba(id, e); } }
    return v;
  },
  jeCast(id) { return !!(this.casti[id] && this.casti[id].obrazovka); },
  otvor(id) { if (!this.jeCast(id)) return false; Zvuk.play('whoosh'); go('x-' + id); return true; },
  // kam vedie Späť z obrazovky časti
  spat(view) { const c = this.casti[String(view).slice(2)]; return (c && (typeof c.spat === 'function' ? c.spat() : c.spat)) || 'domov'; },
  // tlačidlá: data-x="cast:akcia" ide do casti[cast].klik(akcia, b, d); data-x-otvor="cast"; data-x-zamok="názov veci"
  klik(b, d) {
    if (d.xZamok !== undefined) { this.patri(d.xZamok); return true; }
    if (d.xOtvor) { this.otvor(d.xOtvor); return true; }
    if (d.xSpat !== undefined) { Zvuk.play('whoosh'); go(this.spat(st.view)); return true; }
    if (d.x === undefined) return false;
    const i = d.x.indexOf(':'), id = i < 0 ? d.x : d.x.slice(0, i), c = this.casti[id];
    if (c && c.klik) try { c.klik(i < 0 ? '' : d.x.slice(i + 1), b, d); } catch (e) { this.chyba(id, e); }
    return true;
  },
  // ---------- kód ----------
  // 24 znakov po štyroch, bez I, L, O a U; pri písaní sa zamenia za to, na čo sa podobajú
  ABC: '0123456789ABCDEFGHJKMNPQRSTVWXYZ', DLZKA: 24,
  kodCisty: t => String(t || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V'),
  kodOk(t) { return this.kodCisty(t).length === this.DLZKA; },
  kodPekne(t) { return (this.kodCisty(t).slice(0, this.DLZKA).match(/.{1,4}/g) || []).join('-'); },
  // text o platnosti pre rodiča
  platnost() {
    const s = this.stav; if (!s) return ''; const k = this.koniec(s), d = k === Infinity ? '' : new Date(k), den = d && `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
    return s.vypnute ? 'Svetom X je vypnutý.' : !d ? 'Platí bez konca.' : k > Date.now() ? `Platí do ${den}.` : `Skončil ${den}.`;
  },
};

/* Svetom X (5.25): panel rodiča pre rodinu s X, „riadiaca kabína“ z matnej ocele. Štýly: 79l-x-panel.css (len s html[data-svetomx], v oceli aj v pôvodnom vzhľade).
   Kreslí sa len vtedy, keď rodina má platné X (XRodic.novy()); inak ostáva panel z rodic-panel.js a stránka z 48-x-rodic.js.
   Klikania (data-rp-*, data-pr-*), PIN, texty zákona, priatelia a strom sú spoločné, tu je len nové rozloženie.
   Reč tvarov: doska = jeden kus ocele so švami, displej = zapustený údaj, kláves = vystúpené tlačidlo. Nič sa nehýbe samo.
   Údaje sú len tie, ktoré appka má: dni učenia (dni), deň posledného prebratia témy (kedy), prebraté témy (done), chyby, hviezdy spolu, veci X (XVeci). */
XRodic.novy = () => SvetomX.ma();
const XPanel = {
  deti: () => (window.Cloud && window.Cloud.deti) || [],
  // ---------- údaje ----------
  tyzden() { const p = new Date(); p.setDate(p.getDate() - (p.getDay() + 6) % 7); return Array.from({ length: 7 }, (_, i) => { const x = new Date(p); x.setDate(p.getDate() + i); return key(x); }); },
  dni28() { const p = new Date(); p.setDate(p.getDate() - (p.getDay() + 6) % 7 - 21); return Array.from({ length: 28 }, (_, i) => { const x = new Date(p); x.setDate(p.getDate() + i); return key(x); }); },
  temyDna: (d, k) => Object.entries(d.kedy || {}).filter(([id, x]) => x === k && byId(id)).length,
  // témy pre vek dieťaťa (nie aktívneho); bonusové z X sa do počtu nerátajú, ako všade v appke
  oblasti(d) {
    const v = d.vek === 'starsi' ? 'starsi' : 'mladsi', t = T.filter(x => x.k !== 'anglictina' && (!x.vek || x.vek === v) && (!KAT[x.k].vek || KAT[x.k].vek === v)), h = new Set(d.done || []);
    return SKUPINY.map(g => { const m = t.filter(x => g.kat.includes(x.k)); return { id: g.id, nazov: g.nazov, n: m.length, hot: m.filter(x => h.has(x.id)).length }; });
  },
  spolu(d) { return this.oblasti(d).reduce((a, o) => ({ n: a.n + o.n, hot: a.hot + o.hot }), { n: 0, hot: 0 }); },
  // čo z X dieťa používa: { cast: text }, prázdny text = ešte nič; null = veci tohto dieťaťa zatiaľ nie sú v zariadení
  pouzitie(d) {
    if (S.get('x-veci-z-' + d.id, null) === null && !this.nacitane[d.id] && !XVeci.caka(d.id)) return null;
    const v = XVeci.daj(d.id), n = (...p) => v.mam.filter(x => p.some(y => x.startsWith(y))).length, sl = (x, a, b, c) => x ? `${x} ${x === 1 ? a : x < 5 ? b : c}` : '', m = v.majak.s, sv = [1, 2, 3, 4, 5, 6].filter(o => m[`o${o}-f`]).length;
    const mes = key(new Date()).slice(0, 7), bit = x => { let y = 0; for (; x; x &= x - 1) y++; return y; }, pro = bit(v.pro[mes] || 0), proS = Object.values(v.pro).reduce((a, x) => a + bit(x), 0), tem = (d.done || []).filter(id => (byId(id) || {}).x).length;
    return { majak: m.maj ? 'maják svieti' : sv ? `${sv} zo 6 svetiel` : Object.keys(m).length ? 'začatá hra' : '', temy: sl(tem, 'téma', 'témy', 'tém'), sova: sl(n('s-', 'k-'), 'vec', 'veci', 'vecí'), meno: sl(n('m-', 'o-'), 'vec', 'veci', 'vecí'),
      dedinka: sl(n('d-'), 'vec', 'veci', 'vecí'), cesta: pro ? `tento mesiac ${pro} z 15` : sl(proS, 'zastávka', 'zastávky', 'zastávok'), bonusy: sl(n('b-'), 'kostým', 'kostýmy', 'kostýmov') };
  },
  nacitane: {}, // deti, pri ktorých odpovedal server (35b-cloud-x-rodic.js)
  casti: () => Object.entries(SvetomX.casti).filter(([, c]) => c.prehlad).map(([id, c]) => ({ id, ...c.prehlad })).sort((a, b) => a.por - b.por),
  // ---------- stavebné diely ----------
  platnost: () => SvetomX.platnost().replace(/\.$/, ''),
  znak() { // ukazovateľ Svetom X: znak vsadený do lišty, stav a platnosť, otvára stránku
    return `<button type="button" class="rx-znak" data-rp-x="" aria-label="Svetom X. ${esc(SvetomX.platnost())} Otvoriť"><span class="rx-znak-k">${SvetomX.znak()}</span><span class="rx-znak-t"><b>Svetom X</b><small>${esc(this.platnost())}</small></span></button>`;
  },
  lista(nazov) { // lišta podstránky
    return `<div class="rd-hl rx-hl"><button type="button" class="rd-tl rd-stv" data-rp-panel aria-label="Späť na prehľad">${ikn('spat')}</button><h1 class="rx-kde">${nazov}</h1><button type="button" class="rd-tl" data-rp-zamknut>${ikn('zamok')}Zamknúť</button></div>`;
  },
  // okienko lode s postavičkou; svetlý oblúk = koľko tém z ponuky pre jeho vek má dieťa prebratých
  okienko(d, s = this.spolu(d)) {
    const p = s.n ? s.hot / s.n : 0;
    return `<span class="rx-okienko"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="rx-ok-dr" cx="50" cy="50" r="44" pathLength="100"/>${s.hot ? `<circle class="rx-ok-sv" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${Math.max(1.5, p * 100).toFixed(1)} 100"/>` : ''}</svg><span class="kruh-av" style="--bg:${esc(d.avatar.pozadie)}">${postavicka(xAv(d.avatar, d.id))}</span></span>`;
  },
  // týždeň ako kontrolky: každý dielik je jedna téma, malá kontrolka = dieťa sa učilo, ale novú tému neprebralo
  graf(d) {
    const t = this.tyzden(), dnes = key(new Date()), dni = d.dni || [], n = t.map(k => this.temyDna(d, k)), CELE = ['pondelok', 'utorok', 'streda', 'štvrtok', 'piatok', 'sobota', 'nedeľa'];
    const popis = t.map((k, i) => n[i] ? `${CELE[i]} ${n[i]} ${RodicPanel.slovoTem(n[i])}` : dni.includes(k) ? `${CELE[i]} učenie` : '').filter(Boolean).join(', ');
    return `<span class="rx-graf" role="img" aria-label="Tento týždeň: ${popis || 'zatiaľ nič'}">${t.map((k, i) => `<span class="rx-den${k === dnes ? ' dnes' : k > dnes ? ' bude' : ''}"><span class="rx-stlp">${n[i] ? '<i class="sv"></i>'.repeat(Math.min(5, n[i])) + `<i class="rx-pocet">${n[i]}</i>` : `<i class="${dni.includes(k) ? 'uc' : ''}"></i>`}</span><i class="rx-dn">${DNI[i]}</i></span>`).join('')}</span>`;
  },
  udaje(d, viac) {
    const s = RodicPanel.serieDni(d.dni || []), ch = (d.chyby || []).filter(x => byId(x.split(':')[0])).length, b = d.body || 0, o = (d.odznaky || []).length;
    const u = [[b, slovoHviezdy(b)], [s, `${dni(s)} po sebe`], ...(viac ? [[o, o === 1 ? 'odznak' : o > 1 && o < 5 ? 'odznaky' : 'odznakov']] : []), [ch, 'na zopakovanie']];
    return `<span class="rx-udaje">${u.map(([n, t]) => `<span><b>${n}</b><small>${t}</small></span>`).join('')}</span>`;
  },
  stavDna: d => (d.dni || []).includes(key(new Date())) ? '<span class="rx-ano">dnes hotovo</span>' : 'dnes ešte bez témy',
  // pohľad z kabíny: nočná Zem, Mesiac a hviezdy (stojí, nehýbe sa)
  okno(obsah, trieda = '') {
    let z = 4711; const r = () => (z = (z * 16807) % 2147483647) / 2147483647, hv = []; for (let i = 0; i < 110; i++) { const x = r() * 1200, y = r() * 300, k = r(); hv.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(.6 + k * k * 1.7).toFixed(1)}" opacity="${(.3 + k * .55).toFixed(2)}"/>`); }
    return `<header class="rx-okno ${trieda}"><svg class="rx-hv" viewBox="0 0 1200 300" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><g fill="#DCE6FF">${hv.join('')}</g></svg>${this.zem}<div class="rx-okno-t">${obsah}</div></header>`;
  },
  zem: `<svg class="rx-zem" viewBox="0 0 320 240" aria-hidden="true"><defs><clipPath id="rx-zc"><circle cx="196" cy="196" r="150"/></clipPath><linearGradient id="rx-zt" x1="0" y1="0" x2="1" y2=".9"><stop offset=".3" stop-color="#070A1C" stop-opacity="0"/><stop offset=".72" stop-color="#070A1C" stop-opacity=".74"/></linearGradient><linearGradient id="rx-zo" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5E93C9"/><stop offset=".5" stop-color="#2D5A97"/><stop offset="1" stop-color="#1B356C"/></linearGradient></defs>
    <circle cx="196" cy="196" r="159" fill="#7FB2E6" opacity=".13"/><circle cx="196" cy="196" r="154" fill="#9CCBF2" opacity=".2"/>
    <g clip-path="url(#rx-zc)"><circle cx="196" cy="196" r="150" fill="url(#rx-zo)"/>
      <g fill="#5E9C78"><path d="M92 104C108 84 134 70 158 64C172 62 186 66 182 76C176 84 162 82 160 92C164 100 176 98 176 108C170 118 154 114 148 124C146 136 136 140 126 134C116 132 118 146 108 148C96 146 86 122 92 104Z"/><path d="M196 58C214 52 240 58 262 70C290 84 312 104 326 130L330 176C318 184 306 172 296 160C286 152 276 160 266 150C262 138 248 142 240 132C232 126 220 130 214 118C216 108 204 104 206 94C212 86 200 82 194 74C190 66 190 60 196 58Z"/><path d="M160 152C178 142 204 146 218 158C232 166 244 170 240 184C232 194 228 208 218 220L204 250H172C168 228 160 214 152 202C142 188 146 162 160 152Z"/></g>
      <g fill="#7FB38C"><path d="M110 98C122 86 136 78 150 74C146 84 132 88 126 98C118 106 106 110 110 98ZM226 70C246 72 268 84 284 100C270 100 258 92 246 90C236 86 222 78 226 70ZM170 160C184 154 198 158 206 166C196 172 178 172 170 160Z"/></g>
      <g fill="none" stroke="#E9F2FF" stroke-width="7" stroke-linecap="round" opacity=".62"><path d="M64 160C84 150 104 158 124 152"/><path d="M84 176C98 170 110 176 122 172" stroke-width="5"/><path d="M150 128C172 120 186 132 206 126"/><path d="M118 84C130 80 138 84 148 80" stroke-width="4"/><path d="M96 214C116 204 132 214 150 208"/></g>
      <circle cx="196" cy="196" r="150" fill="url(#rx-zt)"/><g fill="#FFD98A"><circle cx="258" cy="106" r="1.900"/><circle cx="266" cy="113" r="1.300"/><circle cx="250" cy="116" r="1.200"/><circle cx="282" cy="128" r="1.800"/><circle cx="292" cy="137" r="1.200"/><circle cx="276" cy="139" r="1.200"/><circle cx="238" cy="94" r="1.300"/><circle cx="306" cy="150" r="1.500"/><circle cx="222" cy="178" r="1.500"/><circle cx="230" cy="172" r="1.100"/><circle cx="212" cy="196" r="1.300"/><circle cx="246" cy="122" r="1"/></g></g>
    <circle cx="196" cy="196" r="150" fill="none" stroke="#C7E0FA" stroke-width="1.6" opacity=".55"/>
    <g transform="translate(34 48)"><circle r="17" fill="#D9D3C4"/><path d="M4 -16.500A17 17 0 0 1 4 16.500A21 21 0 0 0 4 -16.500Z" fill="#7F7B86"/><g fill="#B5AFA4"><circle cx="-6" cy="-5" r="3.600"/><circle cx="-2" cy="7" r="2.600"/><circle cx="-10" cy="4" r="1.700"/></g></g></svg>`,
  // ---------- úvod ----------
  uvod() {
    const C = window.Cloud, p = C.rodic.profil, deti = this.deti(), t = this.tyzden(), n = deti.reduce((a, d) => a + t.reduce((b, k) => b + this.temyDna(d, k), 0), 0);
    const veta = !deti.length ? 'Zatiaľ tu nie je žiadne dieťa. Pridajte ho v Nastaveniach.' : n ? `Tento týždeň ${deti.length > 1 ? 'spolu ' : ''}${n}&nbsp;${RodicPanel.slovoTem(n)}.` : 'Tento týždeň zatiaľ bez tém.';
    return `<div class="brana rd rx rx-uvod"><div class="rd-hl rx-hl">${this.znak()}<button type="button" class="rd-tl" data-rp-zamknut>${ikn('zamok')}Zamknúť</button></div>
      ${this.okno(`<h1 class="rx-n">Dobrý&nbsp;deň${p.meno && p.meno !== 'Rodič' ? ', ' + esc(p.meno) : ''}</h1><p>${veta}</p>`)}
      <div class="rx-doska"><div class="rx-deti n${deti.length}">${deti.map(d => { const s = this.spolu(d);
        return `<button type="button" class="rx-pris" data-rp-dieta="${esc(d.id)}"><span class="rx-pris-h">${this.okienko(d, s)}<span class="rx-pris-t"><b>${esc(d.meno)}</b><small>${vekText(d.vek)} · ${this.stavDna(d)}</small><small>${s.hot} z ${s.n} tém prebratých</small></span>${ikn('sipka', 'rd-sip')}</span>
          <span class="rx-displej">${this.graf(d)}</span>${this.udaje(d)}</button>`; }).join('')}</div>
        <div class="rx-pult"><button type="button" class="rx-klaves" data-rp-nastavenia>${ikn('nastav')}<span>Nastavenia</span></button><button type="button" class="rx-klaves" data-rp-vyber>${ikn('priatelia')}<span>Výber dieťaťa</span></button></div>
        <p class="rx-pata"><span>${esc(C.pouzivatel && C.pouzivatel.email || '')}</span><button type="button" class="rd-akc" data-rp-odhlas>Odhlásiť sa</button></p></div></div>`;
  },
  // ---------- detail dieťaťa ----------
  dieta(d) {
    const t = this.tyzden(), dnes = key(new Date()), s = this.spolu(d), dniD = d.dni || [], d28 = this.dni28(), akt = d28.filter(k => dniD.includes(k)).length, ob = this.oblasti(d), po = this.pouzitie(d);
    const tyz = Object.entries(d.kedy || {}).filter(([id, k]) => t.includes(k) && byId(id)).sort((a, b) => a[1] < b[1] ? -1 : 1);
    const chyby = (d.chyby || []).map(x => { const [id, i] = x.split(':'), q = byId(id) && byId(id).z[+i]; return q; }).filter(Boolean).slice(-6).reverse();
    const cast = (h, v, tr = '') => `<section class="rx-cast ${tr}"><h2 class="rx-h">${h}</h2>${v}</section>`;
    return `<div class="brana rd rx rx-dieta">${this.lista('Prehľad dieťaťa')}
      <div class="rx-doska"><div class="rx-osoba">${this.okienko(d, s)}<div><h2 class="rx-n">${esc(d.meno)}</h2><p>${vekText(d.vek)} · ${this.stavDna(d)}</p><p>${s.hot} z ${s.n} tém prebratých</p></div></div>${this.udaje(d, true)}
      <div class="rx-dva"><div class="rx-stlpec">
        ${cast('Tento týždeň', `<div class="rx-displej">${this.graf(d)}</div>${tyz.length ? `<ul class="rx-temy">${tyz.map(([id, k]) => `<li><span class="pr-ik">${ikKat(byId(id).k)}</span><b>${esc(byId(id).t)}</b><small>${k === dnes ? 'dnes' : DNI[t.indexOf(k)]}</small></li>`).join('')}</ul>` : '<p class="rd-pozn">Tento týždeň zatiaľ bez prebratej témy.</p>'}`)}
        ${cast('Posledné štyri týždne', `<div class="rx-displej rx-mesiac" role="img" aria-label="Dieťa sa učilo ${akt} ${dni(akt)} za posledné štyri týždne">${DNI.map(x => `<i class="rx-dn">${x}</i>`).join('')}${d28.map(k => `<i class="rx-lampa${dniD.includes(k) ? ' sv' : ''}${k === dnes ? ' dnes' : k > dnes ? ' bude' : ''}"></i>`).join('')}</div><p class="rd-pozn">${akt ? `Dieťa sa učilo ${akt} ${dni(akt)}. Svetlo svieti za každý deň s kvízom alebo témou.` : 'Svetlo sa rozsvieti za každý deň s kvízom alebo témou.'}</p>`)}
        ${cast('Prebraté témy podľa oblastí', `<ul class="rx-oblasti">${ob.map(o => `<li><span>${ikn(SK_IKN[o.id] || 'kompas')}<b>${o.nazov}</b><small>${o.hot} z ${o.n}</small></span><i class="rx-pas"><i style="width:${o.n && o.hot ? Math.max(3, Math.round(o.hot / o.n * 100)) : 0}%"></i></i></li>`).join('')}</ul>`)}
        ${cast('Na čo sa ešte pozrieť', chyby.length ? `<ul class="rx-otazky">${chyby.map(q => `<li><b>${esc(q.q)}</b><span>Správne: ${esc(q.a[0][1])}</span></li>`).join('')}</ul>` : '<p class="rd-pozn">Zatiaľ žiadne chyby v kvízoch.</p>')}
      </div><div class="rx-stlpec">
        ${cast('Svetom X', po ? `<ul class="rx-ma">${this.casti().map(c => `<li${po[c.id] ? '' : ' class="nic"'}><b>${esc(c.n)}</b><span>${po[c.id] || 'ešte nie'}</span></li>`).join('')}</ul><button type="button" class="rx-riadok" data-rp-x="">${SvetomX.znak()}<b>Čo je v Svetom X</b>${ikn('sipka', 'rd-sip')}</button>` : '<p class="rd-pozn">Ukáže sa, keď sa údaje načítajú z internetu.</p>')}
        ${prehladHnitia(d)}${prehladPriatelov(d)}
      </div></div></div></div>`;
  },
  // ---------- nastavenia (diely n z rodic-panel.js, aby texty a tlačidlá boli len raz) ----------
  nastavenia(n) {
    const deti = this.deti(), rp = st.rp || {};
    return `<div class="brana rd rx rx-nast">${this.lista('Nastavenia')}<div class="rx-doska"><div class="rx-stlpce">
      <section class="rd-blok"><h2 class="rd-h">Deti</h2>${deti.map(d => `<div class="rx-clovek">${n.dieta(d)}${rp.potvrd === d.id ? '' : `${n.hnitie(d, true)}<button type="button" class="rd-riadok" data-rp-dieta="${esc(d.id)}"><span class="rd-t">Priatelia a správy</span>${ikn('sipka', 'rd-sip')}</button>`}</div>`).join('') || '<p class="rd-pozn">Zatiaľ žiadne dieťa.</p>'}
        ${n.pridaj}<p class="rd-pozn">Najviac 4 deti. ${n.poznHnitie} ${n.poznPriatelia}</p></section>
      <section class="rd-blok"><h2 class="rd-h">Svetom X</h2><button type="button" class="rd-riadok" data-rp-x="">${SvetomX.znak('ikn')}<span class="rd-t"><b>${esc(this.platnost())}</b><small>Čo je vo vnútri, ukážky a kód</small></span>${ikn('sipka', 'rd-sip')}</button></section>
      ${n.ucet}<section class="rd-blok rx-vzhlad">${XVzhlad.karta()}<p class="rd-pozn">Platí pre toto zariadenie. To isté si dieťa prepne na obrazovke Ja.</p></section>${n.zariadenie}${Pravne.panel()}${n.zmaz}</div>${n.verzia}</div></div>`;
  },
  // ---------- stránka Svetom X ----------
  // číselník platnosti: 60 dielikov, svietia tie, ktoré ešte ostávajú
  cisel() {
    const s = SvetomX.stav, dn = s && s.dni, ost = dn ? Math.max(0, Math.ceil((SvetomX.koniec(s) - Date.now()) / 864e5)) : 0, sv = dn ? Math.max(1, Math.round(Math.min(1, ost / dn) * 60)) : 60;
    return { ost, html: `<div class="rx-cisel"><svg viewBox="0 0 200 200" aria-hidden="true"><g stroke-linecap="round" stroke-width="3.6">${Array.from({ length: 60 }, (_, i) => `<path class="${i < sv ? 'sv' : ''}" d="M100 9V17" transform="rotate(${i * 6} 100 100)"/>`).join('')}</g></svg><span class="rx-znak-k">${SvetomX.znak()}</span></div>` };
  },
  strankaX(form, nove) {
    const s = SvetomX, C = window.Cloud, deti = this.deti(), pr = s.casti.prechod, c = this.cisel(), po = deti.map(d => [d, this.pouzitie(d)]), nez = po.filter(x => !x[1]).map(x => x[0].meno), od = s.stav && new Date(s.stav.od);
    return `<div class="brana rd xr rx rx-x">${this.lista('Svetom X')}
      ${this.okno(`${c.html}<div><h2 class="rx-n">Vaša rodina má Svetom X</h2><p><b>${esc(s.platnost())}</b></p>${od && s.stav.dni ? `<p>Ostáva ${c.ost} ${dni(c.ost)}. Zapnutý od ${od.getDate()}. ${od.getMonth() + 1}. ${od.getFullYear()}.</p>` : od ? `<p>Zapnutý od ${od.getDate()}. ${od.getMonth() + 1}. ${od.getFullYear()}.</p>` : ''}</div>`, 'rx-okno-x')}
      <div class="rx-doska">
        ${nove ? `<div class="xr-hotovo" role="status">${ikn('check')}<p><b>Hotovo, Svetom X je zapnutý.</b> Platí pre ${C && deti.length === 1 ? 'vaše dieťa' : 'všetky vaše deti'} na každom zariadení.</p></div>` : ''}
        <section class="rx-cast" aria-labelledby="xr-mapa-n"><h2 class="rx-h" id="xr-mapa-n">Čo je vo vnútri</h2>
          <ul class="rx-casti">${this.casti().map(z => `<li><span class="rx-c-k" aria-hidden="true">${z.svg ? z.svg() : XKresby.ostrov(z.kresba)}</span><div class="rx-c-t"><b>${esc(z.n)}</b><p>${esc(z.p)}</p>${po.some(x => x[1]) ? `<ul class="rx-kto">${po.filter(x => x[1]).map(([d, p]) => `<li${p[z.id] ? '' : ' class="nic"'}><span class="kruh-av" style="--bg:${esc(d.avatar.pozadie)}" aria-hidden="true">${postavicka(xAv(d.avatar, d.id))}</span><span>${esc(d.meno)}: <b>${p[z.id] || 'ešte nie'}</b></span></li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul>
          ${nez.length ? `<p class="rd-pozn">${esc(nez.join(', '))}: údaje sa ukážu, keď sa načítajú z internetu.</p>` : ''}
          <p class="rd-pozn">Hviezdy, rekordy a úrovne sú rovnaké pre všetky deti. Čo je v Svetome dnes, ostáva pre všetkých.</p></section>
        <div class="rx-miesto" data-miesto="ukazky">${s.html('rodicX')}</div>
        ${pr && pr.hraj ? `<section class="rx-cast rx-premena" data-miesto="prechod"><div><h2 class="rx-h">Premena na Svetom X</h2><p class="rd-pozn">Let nad Dedinkou, ktorý sa ukázal po zapnutí. Deti si ho môžu pozrieť s vami.</p></div><button type="button" class="btn dve" data-rp-x="premena">${ikn('hraj')}Pustiť znova</button></section>` : ''}
        ${form ? `<section class="rx-cast rx-kod" aria-label="Ďalší kód">${form}</section>` : ''}
      </div></div>`;
  },
  // otázka v okne z ocele namiesto okna prehliadača; áno spustí akciu
  opytaj(nadpis, text, ano, akcia) {
    if (document.querySelector('.x-okno')) return; const el = document.createElement('div'), kde = document.activeElement; el.className = 'okruh-okno x-okno rx-otazka'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', nadpis);
    el.innerHTML = `<div class="x-okno-k"><h2>${esc(nadpis)}</h2><p>${esc(text)}</p><div><button type="button" class="btn dve" data-x-zavri>Nie</button><button type="button" class="btn zle" data-rx-ano>${esc(ano)}</button></div></div>`;
    const zavri = () => { document.removeEventListener('keydown', kl, true); el.classList.add('pryc'); setTimeout(() => el.remove(), 250); if (kde && kde.isConnected && kde.focus) kde.focus({ preventScroll: true }); };
    const kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); zavri(); } else if (e.key === 'Tab') { const b = [...el.querySelectorAll('button')]; e.preventDefault(); b[(b.indexOf(document.activeElement) + 1) % b.length].focus(); } };
    el.addEventListener('click', e => { e.stopPropagation(); if (el.classList.contains('pryc')) return; const a = e.target.closest('[data-rx-ano]'); if (!a && e.target !== el && !e.target.closest('[data-x-zavri]')) return; Zvuk.play('tap'); zavri(); if (a) { if (Rodic.jeOdomknute()) akcia(); else Rodic.chod('rodicPin'); } });
    document.addEventListener('keydown', kl, true); document.body.appendChild(el); Zvuk.play('pop'); el.querySelector('[data-x-zavri]').focus({ preventScroll: true });
  },
  // plynulé otvorenie stránky X: znak z lišty narastie do číselníka (kde to prehliadač nevie, stránka sa len otvorí)
  plynule(f) {
    let ok = false; try { ok = this.pohyb() && !!document.startViewTransition && document.visibilityState === 'visible' && !!document.querySelector('.rx-uvod .rx-znak-k'); } catch (e) { /* bez prechodu */ }
    if (!ok) return f(); document.documentElement.classList.add('rx-prechod'); // na zaťaženom zariadení prehliadač s prechodom mešká: stránka sa otvorí najneskôr o 150 ms a nikdy neprebije iný krok rodiča
    const od = st.faza; let hotove = false; const raz = () => { if (!hotove && st.faza === od) { hotove = true; f(); } hotove = true; }; setTimeout(raz, 150);
    const v = document.startViewTransition(raz), kon = () => document.documentElement.classList.remove('rx-prechod'); v.finished.then(kon, kon); v.ready.catch(() => {});
  },
  pohyb: () => !matchMedia('(prefers-reduced-motion: reduce)').matches,
};
XRodic.P = XPanel;

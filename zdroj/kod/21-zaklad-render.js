// úvodná obrazovka: zmizne najskôr 1,1 s po otvorení, keď je appka pripravená (najneskôr po 3,5 s)
const Uvod = {
  // 5.4: obsah úvodnej obrazovky z appka.html (rovnaký obraz ukáže aj načítanie po prihlásení, brany.nacitava)
  html: (() => { try { const u = typeof document === 'object' && document.getElementById && document.getElementById('uvod'); return u && u.innerHTML || ''; } catch (e) { return ''; } })(),
  scena(text) {
    if (!this.html) return '';
    const uy = Math.round((typeof innerHeight === 'number' ? innerHeight : 800) * .44);
    return `<div class="uvod v-appke" style="--uy:${uy}px" aria-busy="true">${this.html.replace(/<\/div>\s*$/, `<i class="uvod-stav" role="status">${esc(text)}</i></div>`)}</div>`;
  },
  skry() { const u = document.getElementById('uvod'); if (!u || !u.isConnected || u.classList.contains('pryc')) return; u.classList.add('pryc'); setTimeout(() => u.remove(), 600); },
  skontroluj() { if (this.bolo) return; const t = performance.now(); if (st.faza === 'nacitava' && t < 3500) return; this.bolo = true; setTimeout(() => this.skry(), Math.max(0, 1100 - t)); },
};
function dokonci(f) {
  if (f.precvic) { f.zisk = 0; Object.assign(f, Precvic.prazdne()); return; }
  const c = Object.values(f.odp).filter(o => o.ok).length, dnes = key(new Date()), bodyPred = st.body;
  const qn = f.kroky.filter(x => x.t === 'q').length;
  if (f.typ === 'tema') {
    const bonus = !!(byId(f.id) || {}).x, prvy = !st.done.includes(f.id), dnesUz = !prvy && st.kedy[f.id] === dnes;
    // zopakovaná téma: desatina bodov, za tú istú tému najviac raz za deň
    f.zisk = bonus ? xTemaZisk(c, st.kedy[f.id] === dnes) : prvy ? c * 10 + 10 : dnesUz ? 0 : c + 1;
    f.ina = f.id !== temaDna().id;
    if (f.ina) f.zisk = Math.min(10, f.zisk); // najviac bodov je za tému dňa
    Object.assign(f, { opakovanie: !prvy, dnesUz });
    if (prvy) { st.done.push(f.id); S.set('done', st.done); }
    zapisPrebrate(f.id);
  } else {
    // body za kvíz len raz za deň (každý druh zvlášť), aby sa nedali zbierať opakovaním
    const kl = 'kviz-' + (st.dietaId || 'x') + '-' + (f.vyzva ? 'vyzva' : f.tazky ? 'tazky' : 'rychly');
    f.dnesUz = S.get(kl, '') === dnes;
    f.zisk = f.dnesUz ? 0 : c * (f.vyzva ? 20 : f.tazky ? 15 : 10);
    S.set(kl, dnes);
    kvizZamkni(druhKvizu(f));
  }
  pripisBody(f.zisk);
  if (f.typ === 'tema' && !f.ina && (f.zisk > 0 || c)) Dedinka.temaDna(); // truhlička za každé 3 témy dňa, raz za deň; aj keď hviezdy za dnes už dal Režim do auta
  // deň (a strom múdrosti) len s aspoň jednou správnou odpoveďou
  if (c && !st.dni.includes(dnes)) { hnPredDnes = hnStupen(); st.dni.push(dnes); S.set('dni', st.dni.slice(-400)); Dedinka.denPribudol(); Dedinka.obnov(); }
  f.noveOdznaky = noveOdznaky(qn && c === qn ? (f.typ === 'kviz' ? (f.vyzva ? 'vyzva' : f.tazky ? 'tazky' : 'blesk') : (byId(f.id) || {}).x ? '' : 'bezchyby') : '', { uci: true });
  f.noveOdmeny = noveOdmeny(bodyPred, st.body);
  f.noveHry = noveHry(bodyPred, st.body);
  SvetomX.udalost('tema', f);
}

function fitPozdrav() {
  try {
    const el = document.getElementById('pozdrav'), gut = el && el.closest('.gut'); if (!gut || !gut.clientWidth) return;
    const hi = el.closest('.hi'), tr = gut.querySelector('.top-r'), av = hi.querySelector('.av');
    el.style.fontSize = ''; el.classList.remove('pz-zalom', 'pz-lom');
    let fs = parseFloat(getComputedStyle(el).fontSize);
    const siroke = () => el.scrollWidth > el.clientWidth + 1; // obsah, ktorý sa nezmestil, vytŕča za stĺpec
    while (siroke() && fs > 16) { fs -= 1; el.style.fontSize = fs + 'px'; }
    if (siroke()) { // dlhé meno: zalomí sa medzi slovami a ešte sa trochu zmenší
      el.classList.add('pz-zalom');
      while (siroke() && fs > 12) { fs -= 1; el.style.fontSize = fs + 'px'; }
      if (siroke()) el.classList.add('pz-lom'); // až celkom nakoniec sa slovo smie zlomiť
    }
  } catch (e) { /* písmo sa nezmení */ }
}
addEventListener('resize', () => { fitPozdrav(); vyskaHlavicky(); });
try { document.fonts && document.fonts.ready.then(() => { fitPozdrav(); vyskaHlavicky(); }); } catch (e) { /* bez písiem */ }
function paintHead() {
  const el = document.getElementById('pozdrav');
  // 4.4: pozdrav má dva riadky: „Ahoj,“ a pod ním meno. Slovo sa nikdy nelámé, dlhé meno sa zmenší, aby sa zmestilo.
  const sk = st.meno ? `${st.meno}!` : '', gk = st.meno ? 'Ahoj,' : 'Ahoj!', kl = gk + '|' + sk;
  if (el.dataset.kl !== kl) {
    el.dataset.kl = kl; el.textContent = ''; el.style.fontSize = '';
    let i = 0;
    [[gk, false], [sk, true]].forEach(([w, meno]) => {
      if (!w) return;
      const g = document.createElement('span'); g.className = 'pz-w' + (meno ? ' pz-meno' : st.meno ? ' pz-ahoj' : '');
      // písmená sú inline-block, preto každé slovo je v nedeliteľnej skupine (.pz-s): zalomiť sa dá len medzi slovami
      let j = 0;
      w.split(' ').forEach((slovo, n) => {
        if (n) g.appendChild(document.createTextNode(' '));
        const sk2 = document.createElement('span'); sk2.className = 'pz-s';
        [...slovo].forEach(ch => {
          const s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--k', i++);
          if (meno && ch === '!') s.className = 'pz-vykr'; // 5.0: na Domove je v hlavičke len meno (pozdrav hovorí Múdra), výkričník sa skryje
          j++; sk2.appendChild(s);
        });
        g.appendChild(sk2); j++;
      });
      el.appendChild(g);
    });
  }
  const b = document.getElementById('body');
  const hv = hviezdyNaMinanie(); if (b.textContent !== String(hv)) { b.textContent = hv; const s = document.getElementById('stars'); s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); }
  const naDomove = st.view === 'domov' && st.faza === 'appka' && !st.flow && !st.hra && !st.auto;
  document.body.classList.toggle('domov-v', naDomove); // 5.0: hlavička nad krajinou Domova
  el.hidden = !naDomove; // meno dieťaťa je v hlavičke len na Domove, na ostatných obrazovkách ostane avatar, hviezdy a ovládanie
  const z = document.getElementById('snd'), zk = Zvuk.on ? 'on' : 'off';
  if (z.dataset.k !== zk) { z.dataset.k = zk; z.innerHTML = Zvuk.on ? ikn('zvuk') : ikn('zvuk').replace('</g>', '<path d="M3.5 4.5l17 15" stroke-width="2.6"/></g>'); } z.setAttribute('aria-pressed', Zvuk.on); z.hidden = st.view === 'domov' && st.faza === 'appka'; // na Domove tlačidlo zvuku nezavadzia
  const av = document.getElementById('av'), k = JSON.stringify(st.avatar && xAv(st.avatar));
  if (av.dataset.k !== k) {
    av.dataset.k = k; av.innerHTML = st.avatar ? postavicka(xAv(st.avatar)) : owl('hi');
    av.classList.toggle('kruh-av', !!st.avatar); av.style.setProperty('--bg', st.avatar ? st.avatar.pozadie : 'transparent');
  }
  xMenoTrieda(el);
  document.getElementById('nav-ja').classList.toggle('novinka', nevybrate() > 0);
  TyzStrom.maluj();
  fitPozdrav(); // až po stromčeku a tlačidle zvuku: ich šírka (ukázanie, skrytie) rozhoduje, koľko miesta ostane menu
  vyskaHlavicky();
}
// 5.0: kde končí hlavička (--top-v); krajina Domova siaha od vrchu stránky pod hlavičku až k lístku témy dňa
function vyskaHlavicky() {
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(dorovnajDomov);
  mierkaOkna();
  try { const t = document.getElementById('top'); if (t && !t.hidden && t.offsetHeight) document.documentElement.style.setProperty('--top-v', Math.ceil(t.getBoundingClientRect().bottom + scrollY) + 'px'); } catch (e) { /* ostane predvolená výška */ }
}
// koniec rozbehnutej hry, auta, angličtiny či misie predošlého dieťaťa (zmena dieťaťa, odhlásenie, zmena účtu)
function zrusAktivity() { try { Hlas.stop(); Hra.zrus(); if (st.auto) Auto.stop(false); } catch (e) { /* nič sa nezastaví */ } st.auto = st.ang = st.misia = null; st.flow = null; }
function ocisluj() {
  [...main.children].forEach((el, i) => el.style.setProperty('--i', i));
  main.querySelectorAll('.step').forEach(s => [...s.children].forEach((el, j) => el.style.setProperty('--j', j)));
}

/* Tiché prekreslenie: porovná nový obsah s tým, čo je na obrazovke, a zmení len to, čo sa líši.
   Nezmenené prvky ostanú, takže sa nič nevymení, neprehrajú sa animácie a nič nebliká. */
function morph(a, b, koren) {
  if (!koren && (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName)) return false;
  if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return true; }
  if (!koren) [...a.attributes].forEach(t => { if (!b.hasAttribute(t.name)) a.removeAttribute(t.name); });
  if (!koren) [...b.attributes].forEach(t => { if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value); });
  const x = [...a.childNodes], y = [...b.childNodes];
  y.forEach((n, i) => {
    if (!x[i]) a.appendChild(n.cloneNode(true));
    else if (!morph(x[i], n)) a.replaceChild(n.cloneNode(true), x[i]);
  });
  x.slice(y.length).forEach(n => n.remove());
  return true;
}
// štítky so svetlou farbou kategórie dostanú tmavý text (kontrast)
function chipKontrast(root = document) {
  root.querySelectorAll('.chip[style*="--c"]:not(.tmavy)').forEach(el => {
    const h = (el.style.getPropertyValue('--c') || '').trim(), m = /^#([0-9a-f]{6})$/i.exec(h); if (!m) return;
    const c = [0, 2, 4].map(i => { const v = parseInt(m[1].substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    if (1.05 / (.2126 * c[0] + .7152 * c[1] + .0722 * c[2] + .05) < 3.6) el.classList.add('tmavy');
  });
}
try { if (typeof MutationObserver === 'function' && document.body && document.body.nodeType) { let pl = 0; new MutationObserver(z => { if (pl || z.every(m => m.target.closest && m.target.closest('#dz-sova, svg.mudra, #ds-scena'))) return; pl = requestAnimationFrame(() => { pl = 0; chipKontrast(); }); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] }); } } catch (e) { /* bez kontrastu štítkov */ }
const Render = { nova: false, pocet: 0 }; // pocet: počítadlo prekreslení (na meranie v konzole)
function render(tichy) {
  Uvod.skontroluj();
  DzSova.naplanuj(); // 5.2: jedna Múdra preletí na miesto novej obrazovky (alebo odletí)
  Rezim.pouzi(); Pozadie.pouzi();
  const brana = st.faza !== 'appka', auto = !brana && !!st.auto, hra = !brana && !auto && !!st.hra, flow = !brana && !auto && !hra && !!st.flow;
  const dm = !brana && !auto && !hra && !flow && st.view === 'priatel'; // rozhovor na celú obrazovku
  const ang = !brana && !auto && !hra && !flow && st.view === 'anglictina' && !!st.ang; // kvíz z angličtiny: bez hornej lišty a navigácie
  document.getElementById('top').hidden = brana || auto || hra || flow || dm || ang;
  document.getElementById('nav').hidden = brana || auto || hra || flow || dm || ang;
  document.body.classList.toggle('ang-rezim', ang);
  document.body.classList.toggle('auto-rezim', auto);
  document.body.classList.toggle('dm-rezim', dm);
  document.body.classList.toggle('hra-rezim', hra);
  document.body.classList.toggle('ded-v', !brana && !auto && !hra && !flow && (st.view === 'dedinka' || st.view === 'izba')); // 5.1: dedinka na celú obrazovku
  document.body.classList.toggle('ded-kraj', !brana && !auto && !hra && !flow && st.view === 'dedinka'); // 5.17: farba stránky pod krajinou (61-dedinka-scena.css)
  if (DedStav && st.view !== 'dedinka' && st.view !== 'izba') DedStav.zap = false; // 5.1: stavanie sa končí odchodom z dedinky
  document.body.classList.toggle('ded-stav', !brana && !auto && !hra && !flow && (st.view === 'dedinka' || st.view === 'izba') && !!DedStav && DedStav.zap); // pri stavaní bez hornej lišty a menu
  if (brana || auto || hra || flow || st.view !== 'domov') document.body.classList.remove('domov-v'); // 5.17: hneď tu, nie až v paintHead po vykreslení (zmena triedy na body prepočítava celú stránku). Od 5.0 nesmie ostať ani v téme, kvíze, hre a aute
  if (brana || auto || hra || flow) main.classList.remove('dva-stlpce', 'pas-v');
  if (brana) { renderBrana(); return; }
  if (auto) { renderAuto(); return; }
  if (hra) { renderHra(); return; }
  if (flow) { renderFlow(); return; }
  document.body.classList.remove('tinted');
  const html = views[st.view]();
  // Tá istá obrazovka (rovnaký pohľad, nič iné ju medzitým neprepísalo) sa prekreslí potichu: ostane scroll, fokus,
  // rozpísaný text a neprehrajú sa vstupné animácie. Nová obrazovka (alebo go()) sa vykreslí celá s animáciou.
  const kluc = st.view + '|' + (st.view === 'priatel' || st.view === 'priatelProfil' ? st.priatel : ''), prvy = main.firstElementChild;
  const ticho = !!prvy && typeof document.createElement === 'function' && (tichy === true || (prvy._rk === kluc && !Render.nova));
  const chat = st.view === 'priatel' && document.getElementById('chat'), chatDole = !chat || !ticho || chat.scrollHeight - chat.scrollTop - chat.clientHeight < 80;
  Render.nova = false; Render.pocet++;
  main.classList.remove('flow-dalej');
  if (ticho) {
    main.classList.remove('anim'); // bez 'anim', aby vymenené prvky neprehrali vstupnú animáciu
    const t = document.createElement('div'); t.innerHTML = html;
    ['filtre', 'zoznam'].forEach(id => { const a = document.getElementById(id), b = t.querySelector('#' + id); if (a && b && a._h) b.innerHTML = a.innerHTML; }); // zoznam tém dopĺňa fillTemy, morph ho nemá vyprázdniť
    morph(main, t, true);
  }
  else { main.classList.add('anim'); main.innerHTML = html; }
  { const pas = html.includes('<section class="pas-str"'), dva = pas || html.includes('<section class="card misia-dnes"'); main.classList.toggle('dva-stlpce', dva); main.classList.toggle('pas-v', pas); } // 5.19: dva stĺpce na širokej obrazovke (75-tablet.css)
  if (main.firstElementChild) main.firstElementChild._rk = kluc;
  ocisluj();
  // 5.17: premenná na <html> sa zapíše, len keď sa zmenila: každý zápis prepočíta štýly celej stránky (v Dedinke 4600 prvkov, pri vstupe sa to dialo dvakrát)
  const navEl = document.getElementById('nav'), navV = navEl && navEl.offsetHeight; if (navV && render.navV !== navV) { render.navV = navV; document.documentElement.style.setProperty('--nav-v', navV + 'px'); }
  if (st.view === 'domov' && !document.querySelector('.oslava')) Novinky.skontroluj();
  if (st.view === 'domov' && !document.querySelector('.oslava')) RodicVyzva.skontroluj();
  SvetomX.udalost('obrazovka', st.view); // prechod na X a ukážky (46, 47) si samy overia, či je pokoj
  if (st.view === 'priatel') { const ch = document.getElementById('chat'); if (ch && chatDole) ch.scrollTop = ch.scrollHeight; const So = socC(); if (So && So.precitaj) So.precitaj(st.priatel); }
  if (st.view === 'temy') {
    const inp = document.getElementById('hladaj');
    if (!inp._hl) { inp._hl = true; inp.addEventListener('input', () => { st.q = inp.value; fillTemy(); }); }
    if (document.activeElement !== inp) inp.value = st.q;
    fillTemy();
  }
  try { if (typeof DedHudba !== "undefined") DedHudba.obnov(); } catch (e) {} // 5.1: hudba v dedinke (28-dedinka-hudba.js)
  if (st.view === 'dedinka' || st.view === 'izba') DedScena.po();
  if (st.view === 'cesta') DedCesta.po(); else try { document.body.classList.remove('ct-noc-on'); } catch (e) { /* test */ } // nočné pozadie Cesty mesiaca
  ['domov', 'temy', 'dedinka', 'priatelia', 'ja'].forEach(v => {
    const b = document.getElementById('nav-' + v);
    if (v === st.view || (v === 'ja' && st.view === 'odznaky') || (v === 'domov' && (st.view === 'misia' || st.view === 'anglictina' || st.view === 'objavuj')) || (v === 'priatelia' && (st.view === 'priatel' || st.view === 'priatelProfil')) || (v === 'dedinka' && (st.view === 'hry' || st.view === 'izba' || st.view === 'cesta'))) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  socZnacka();
  paintHead();
}

Object.assign(views, RodicPanel.views); // pohľady panela rodiča (vykresľujú sa cez brany, fázy rodic*)
function go(v) { const de = document.documentElement; if (de && de.classList) de.classList.remove('ms-zamok'); Render.nova = true; main.classList.remove('ang-mizne'); Hlas.stop(); Hra.zrus(); st.flow = null; st.misia = null; st.ang = null; if (v === 'temy' && st.view !== 'temy' && typeof TEMY_OTV !== 'undefined') TEMY_OTV.clear(); /* 5.8.4: pri vstupe do Tém je všetko zbalené */ st.view = v; render(); window.scrollTo(0, 0); }

// 5.11.3: číslo 0,62 až 1 podľa výšky okna (v zoome tabletu vydelenej zväčšením); Domov podľa neho plynulo mení Múdru, strom a dlaždice
// 5.11.8: Domov sa prispôsobí skutočnej výške obsahu, nič nesmie ležať cez seba: pozdrav dostane toľko miesta, koľko má riadkov;
// keď sa obsah nezmestí, najprv sa zhustí (body.domov-tesno), potom sa zmenší karta (najviac na 280 px); keď ani to nestačí, stránka sa posúva.
function dorovnajDomov() {
  try {
    const b = document.body, k = document.querySelector('.dom-listok'), h = document.querySelector('.dom-hore'), r = document.querySelector('.dom-rec');
    b.classList.remove('domov-tesno', 'domov-uzsie'); if (!b.classList.contains('domov-v') || !k || !h) return;
    k.style.width = ''; h.style.minHeight = r ? Math.ceil(r.offsetTop + r.offsetHeight + 10) + 'px' : '';
    const nad = () => document.documentElement.scrollHeight - innerHeight;
    if (nad() <= 1) return;
    b.classList.add('domov-uzsie'); if (nad() <= 1) return; // pár bodov navyše: stačia menšie medzery, veľké dlaždice ostanú
    b.classList.add('domov-tesno');
    const tz = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tz')) || 1;
    for (let i = 0; i < 4 && nad() > 1; i++) { const w = k.offsetWidth, novy = Math.max(280, Math.floor(w - nad() / tz * 16 / 9 - 2)); if (novy >= w) break; k.style.width = novy + 'px'; }
  } catch (e) { /* bez skutočnej stránky (testy) sa nič nedeje */ }
}
function mierkaOkna() {
  try { const r = document.documentElement, tz = parseFloat(getComputedStyle(r).getPropertyValue('--tz')) || 1; r.style.setProperty('--mierka-domov', Math.min(1, Math.max(.62, innerHeight / tz / 800)).toFixed(3)); } catch (e) { /* ostane 1 */ }
}

try { document.fonts.ready.then(dorovnajDomov); } catch (e) { /* test bez prehliadača */ }

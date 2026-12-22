/* Ja: vedľajšie časti sú zvinuté riadky s veľkou ikonou namiesto naskladaných kariet; otvorené si pamätá JA_OTV */
const JA_OTV = new Set();
const jaSkup = (id, ik, nazov, pocet, telo) => `<details class="ja-skup" data-ja-skup="${id}"${JA_OTV.has(id) ? ' open' : ''}><summary><span class="ikb">${ikn(ik)}</span><b>${nazov}</b>${pocet !== '' ? `<small class="cis">${pocet}</small>` : ''}${ikn('dole', 'ja-sip')}</summary><div class="ja-skup-t">${telo}</div></details>`;
document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details.ja-skup')) { if (d.open) JA_OTV.add(d.dataset.jaSkup); else JA_OTV.delete(d.dataset.jaSkup); } }, true);
const views = {
  domov() {
    // 5.0: krajina s cestou k cieľu dnešnej témy, Múdra s odkazom, téma dňa ako lístok na výpravu (pomocník Domov je v 11-domov-tyzden.js)
    const t = tD(), dnes = key(new Date()), hot = st.kedy[t.id] === dnes;
    // 5.11: Domov na jednu obrazovku bez posúvania. Jedno hlavné tlačidlo: téma; po téme misia (kým nie je splnená); potom zopakovanie témy.
    const hlavne = hot && !Misie.splnenaDnes()
      ? `<button class="btn wide dom-hlavne" data-go="misia">Ideme na misiu${ikn('sipka', 'za')}</button>`
      : `<button class="btn wide dom-hlavne${hot ? ' dve' : ''}" data-start="${t.id}">${hot ? ikn('znova') + 'Zopakovať tému' : 'Prejsť si tému' + ikn('sipka', 'za')}</button>`;
    return `${Domov.krajina(t, hot)}
      <section class="dom-start" aria-label="Dnes">
        <div class="dom-hore"><p class="odkaz dom-rec">${Domov.odkaz(t, hot)}</p>
          <span class="dom-mud dz-miesto" data-miesto="domov" data-vyraz="${Domov.vyraz(hot)}" data-sova aria-hidden="true"></span>${Domov.smerovnik()}${StromKrajina.html()}</div>
        <article class="listok dom-listok hero${hot ? ' hotovy' : ''}">
          <div class="dl-hore">
            <div class="dl-rad"><span class="pec">Téma dňa</span></div>
            <div class="dl-obr">${scene(t, 'sm')}${hot ? '<span class="pec dl-hotovo">Splnené</span>' : ''}</div>
            <h2 class="n1">${t.t}</h2>
          </div>
          <div class="dl-dole dom-rad">${hlavne}<button class="btn zel dom-kviz" data-tema-kviz="${t.id}">Kvíz</button></div>
        </article>
      </section>
      ${location.hostname.endsWith('github.io') ? `
      <a class="presun" href="https://svet-za-3-minuty.web.app/">Appka má novú adresu: <b>svet-za-3-minuty.web.app</b>. Ťuknite sem a pridajte si ju na plochu.</a>` : ''}
      <div class="dom-nal dom-tri">${Ang.karta()}<button class="nalepka objavuj-karta" data-go="objavuj" style="--c:var(--sun-l)"><span class="ikb">${DzKresby.objavuj()}</span><b>Objavuj</b></button></div>
`;
  },
  objavuj() {
    const t = tD(), v = TV(), dalsie = [...Array(v.length).keys()].map(i => v[(denCislo() + 1 + i) % v.length]).filter(x => x !== t && !st.done.includes(x.id)).slice(0, 6);
    return `<div class="hra-top"><button class="btn kruh dve" data-go="domov" aria-label="Späť domov">${ikn('zavriet')}</button><h1 class="h1 hra-nazov">Objavuj</h1></div>
      <div class="obj-akty">
        <button class="nalepka obj-akt${kvizMinuty('rychly') ? ' cas' : ''}" style="--c:var(--sun-l)" data-kviz><span class="ikb">${ikn('blesk')}</span><b>Rýchly kvíz</b><small>${kvizPopis('rychly', '5 otázok a 2 životy, hviezdy raz za deň')}</small></button>
        <button class="nalepka obj-akt" style="--c:var(--sky-l)" data-nahodna><span class="ikb">${ikn('kocka')}</span><b>Iná téma</b><small>Najviac 10 hviezd</small></button>
        ${st.vek === 'starsi' ? `<button class="nalepka obj-akt${kvizMinuty('tazky') ? ' cas' : ''}" style="--c:var(--violet-l)" data-kviz="tazky"><span class="ikb">${ikn('terc')}</span><b>Ťažký kvíz</b><small>${kvizPopis('tazky', '8 ťažkých otázok a 3 životy, 15 hviezd za každú, hviezdy raz za deň')}</small></button>
        <button class="nalepka obj-akt${kvizMinuty('vyzva') ? ' cas' : ''}" style="--c:var(--coral-l)" data-kviz="vyzva"><span class="ikb">${ikn('pohar')}</span><b>Výzva</b><small>${kvizPopis('vyzva', '10 extra ťažkých otázok a 3 životy, 20 hviezd za každú, hviezdy raz za deň')}</small></button>` : ''}
      </div>
      <section class="sec"><h2 class="h2">Oblasti tém</h2>
        <div class="skupiny rad">${(kk => SKUPINY.map((g, i) => skupinaKarta(g, kk, i)).join(''))(kats())}</div>
      </section>
      ${dalsie.length ? `<section class="sec"><h2 class="h2">Objavujte ďalej</h2>
        <div class="carousel">${dalsie.map(x => `<button class="cc" data-start="${x.id}" style="--c:${skFarba((skupinaKat(x.k) || {}).id)}">${scene(x)}<b>${x.t}</b></button>`).join('')}</div></section>` : ''}`;
  },
  temy() {
    return `<div class="tm-hl"><h1 class="n0">Témy</h1><span class="dz-miesto dz-m-temy" data-miesto="temy" data-vyraz="zvedava"></span></div>
      <input id="hladaj" class="search" type="search" placeholder="Hľadať, napríklad srdce" aria-label="Hľadať tému">
      <div class="chips" id="filtre"></div>
      <div id="zoznam" class="list"></div>`;
  },
  hry: () => hryZoznam(), // 5.0: ihrisko, kreslí 09-hry.js; 5.1: Všetky hry v dedinke
  dedinka: () => DedScena.html(), // 5.1: Moja dedinka, kreslí 26-dedinka-scena.js
  izba: () => DedIzba.html(),
  cesta: () => DedCesta.html(), // 5.1: Cesta mesiaca, kreslí 27-dedinka-cesta.js
  odznaky: () => zbierkaOdznakov(),
  misia: () => Misie.render(),
  anglictina: () => Ang.render(),
  // 5.0 Ja: preukaz objaviteľa s fotkou postavičky, kruh prebratých tém, zbierka (kartaOdznakov robí sekcia odznakov), nastavenia vzhľadu,
  // sprievodca, kategórie, uložené témy a rodina
  ja() {
    const vsetky = TV().length, h = TV().filter(t => st.done.includes(t.id)).length, s = seria(), obvod = 263.9;
    const f = st.fav.map(byId).filter(Boolean), C = window.Cloud, k = kats().sort((a, b) => b.hotovo / b.n - a.hotovo / a.n);
    const katRiadok = x => `<div class="ja-kat-r" style="--pc:${x.c}"><span>${x.nazov}</span><b class="cis">${x.hotovo}/${x.n}</b><div class="pruh"><i style="width:${Math.round(x.hotovo / x.n * 100)}%"></i></div></div>`;
    const rodina = `${maRodica() ? `<div class="ja-rad"><button class="btn dve maly" data-deti>${ikn('priatelia')}Zmeniť dieťa</button><button class="btn dve maly" data-ucet="odhlas">${ikn('odhlas')}Odhlásiť sa</button></div>` : `<p class="tx">Účet rodiča: ${esc(C && C.pouzivatel ? C.pouzivatel.email || '' : '')}<br><span id="cloud-stav">${esc(C ? C.stavUlozenia : '')}</span></p>
        <div class="ja-rad"><button class="btn dve maly" data-deti>${ikn('priatelia')}Zmeniť dieťa</button><button class="btn dve maly" data-ucet="odhlas">${ikn('odhlas')}Odhlásiť sa</button></div>
        <button class="btn dve maly wide" data-rodic-novy>${ikn('kluc')}Vytvoriť účet rodiča</button>
        ${Plocha.naPloche() ? '' : `<button class="btn dve maly wide" data-plocha>${ikn('domov')}Pridať appku na plochu</button>`}`}`;
    return `<section class="ja-preukaz prof-top"><span class="dz-miesto dz-m-ja" data-miesto="ja" data-vyraz="ahoj"></span><div class="ja-preukaz-hl"><span>Preukaz objaviteľa</span>${logo()}</div>
        <button class="ja-foto kruh-av" data-upravit aria-label="Upraviť postavičku" style="--bg:${st.avatar.pozadie}">${postavicka(st.avatar)}</button>
        <div class="ja-udaje"><h1 class="n0">${esc(st.meno)}</h1><span class="st">${vekText(st.vek)}</span>
          <span class="ja-rad"><span class="st cis">${ikn('hviezda')}${st.body} z učenia</span><span class="st cis">${ikn('plamen')}${s} ${dni(s)}</span></span></div>
        <button class="btn dve maly wide ja-uprav" data-upravit>${ikn('ceruzka')}Upraviť postavičku, meno a vek</button></section>
      <section class="ja-kruh">
        <div class="ja-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="50" cy="50" r="42" fill="none" stroke="var(--sand)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="var(--leaf)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(h / vsetky * obvod).toFixed(1)} ${obvod}" transform="rotate(-90 50 50)"/></svg><b class="cis">${h}</b></div>
        <div><h2 class="n2">Prebraté témy</h2><p class="tx">${h === vsetky ? 'Všetky. Žiadna nechýba.' : `${h} z ${vsetky}`}</p></div>
      </section>
      ${kartaOdznakov()}
      <div class="ja-dlazdice"><button class="ja-dl auto-mala" data-auto-start="${tD().id}" style="--c:var(--sky-l)"><span class="ja-dl-ik">${ikn('auto')}</span><b>Do auta</b></button>
        <button class="ja-dl spr-karta" data-sprievodca style="--c:var(--sun-l)"><span class="ja-dl-ik">${ikn('kompas')}</span><b>Sprievodca</b></button></div>
      <div class="ja-vzhlad">${Rezim.karta()}${Pozadie.karta()}</div>
      ${Plocha.karta()}
      ${maRodica() ? '' : jaSkup('rodic', 'stit', 'Pre rodiča', '', prehladRodica())}
      ${jaSkup('kat', 'kompas', 'Podľa kategórií', `${k.length}`, `${k.slice(0, 4).map(katRiadok).join('')}${k.length > 4 ? `<details class="ja-viac"><summary>Všetkých ${k.length} kategórií${ikn('dole')}</summary>${k.slice(4).map(katRiadok).join('')}</details>` : ''}`)}
      ${jaSkup('ulozene', 'srdce', 'Uložené témy', f.length || '', f.length ? `<div class="list">${f.map(row).join('')}</div>` : `<div class="empty">${owl('hi')}<span>Zatiaľ nič. V téme ťukni na ${ikn('srdce')} a nájdeš ju tu.</span></div>`)}
      ${Zvuk.ios ? `<section class="card prof">
        <span class="lbl">Zvuky</span>
        <div class="tests"><button class="btn mud" data-test-zvuk="web">${ikn('zvuk')}Test 1</button><button class="btn" data-test-zvuk="subor">${ikn('zvuk')}Test 2</button></div>
        <p class="muted">Ťuknite na oba testy a vyberte ten, ktorý počujete:</p>
        <div class="seg2"><button data-sposob="web" aria-pressed="${Zvuk.sposob === 'web'}">Počujem Test 1</button><button data-sposob="subor" aria-pressed="${Zvuk.sposob === 'subor'}">Počujem Test 2</button></div>
        <p class="diag" id="diag">${esc(Zvuk.diag())}</p>
      </section>` : ''}
      ${jaSkup('rodina', 'priatelia', 'Rodina a účet', '', rodina)}
      <p class="ja-pata">${maRodica() ? '' : `Verzia appky ${VERZIA_NAZOV} · ${vsetky} tém. Pokrok každého dieťaťa sa ukladá do cloudu k účtu rodiča.<br>`}Obrázky emoji: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (licencia CC BY-SA 4.0). <button type="button" class="link" data-pr-text="licencie">O appke a licencie</button></p>`;
  },
};


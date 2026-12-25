const SPR_RUKA = `<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <path d="M20 40 V9 C20 2 30 2 30 9 V28 C31 23 39 23 39 29 C40 24 48 24 48 31 C49 27 56 28 56 34 V48 C56 61 48 69 37 69 H33 C25 69 20 65 16 58 L8 44 C5 38 12 34 16 39 L20 44Z" fill="#fff"/>
  <path d="M30 28 V37 M39 29 V37 M48 31 V38" fill="none" stroke-width="3"/></g></svg>`;
/* 5.7: sprievodca na vyskúšanie. Múdra priletí k veci, ukáže na ňu krídlom a povie pár slov. Dieťa na vec naozaj ťukne
   (strom, Dedinka, Stavať) a sprievodca ide ďalej sám, keď to urobí (hotovo). Krok s tap čaká na obrazovku, krok s hotovo
   na stav appky, krok bez nich má tlačidlo Ďalej. Pri každom kroku je Preskočiť. Kartička je papierový lístok z atlasu
   s páskou, nie žltá bublina. Spustí sa pri novom dieťati, znova v karte Ja. */
const SPR_KROKY = [
  { id: 'vitaj', nalada: 'hi', tl: [['dalej', 'Poďme na to', 1], ['zavri', 'Teraz nie']], p: 'Ja som Múdra. Ukážem ti, čo tu je. Ty budeš ťukať a ja budem rozprávať.' },
  { v: 'domov', cil: '.kr-strom', n: 'Tvoj strom', rob: 1, hotovo: () => !!document.querySelector('.strom-okno'), p: 'Toto je tvoj strom múdrosti. Ťukni naň!' },
  { cil: '.strom-okno [data-strom-zavri]', n: 'Kvapky za dni', nalada: 'happy', rob: 1, dole: 1, hotovo: () => !document.querySelector('.strom-okno'), p: 'Keď sa niečo naučíš, strom poleješ a v tráve pribudne kvapka. Šípkou sa vrátiš späť.' },
  { v: 'domov', cil: '.hero', n: 'Téma dňa', nalada: 'happy', p: 'Každý deň tu čaká nová téma. S rodičom ju prečítate za tri minúty.' },
  { tap: 'dedinka', cil: '#nav-dedinka', n: 'Dedinka', p: 'Teraz ťukni dole na Dedinku.' },
  { v: 'dedinka', cil: '.ds-hv-st', n: 'Tvoje hviezdy', nalada: 'happy', p: 'Toto je tvoja dedinka. Tu vidíš, koľko máš hviezd. Dostaneš ich za témy a kvízy.' },
  { v: 'dedinka', cil: '[data-ded="strom"]', n: 'Strom v strede', p: 'V strede dedinky rastie tvoj strom múdrosti. Ten istý ako na Domove.' },
  { v: 'dedinka', cil: () => document.querySelector('.ds-hra.ds-ok') || document.querySelector('.ds-hra'), n: 'Domčeky sú hry', nalada: 'cheer', p: 'Každý domček je hra. Keď naň ťukneš, hneď sa hrá. Hraním sa hviezdy neminú.' },
  { v: 'dedinka', ak: () => typeof HRY_VID === 'function' && HRY_VID().some(h => bodyHry() < h.cena), cil: () => document.querySelector('.ds-hra.ds-stavba'), n: 'Ešte sa stavia', p: 'Tento domček má lešenie. Hra v ňom sa otvorí, keď nazbieraš viac hviezd.' },
  { v: 'dedinka', cil: '[data-cesta-vstup]', n: 'Cesta mesiaca', nalada: 'happy', p: 'Tu je Cesta mesiaca. Každý týždeň nové úlohy a na konci truhlička s odmenou.' },
  { v: 'dedinka', cil: '[data-dst="zacni"]', n: 'Stavanie', nalada: 'cheer', rob: 1, hotovo: () => typeof DedStav !== 'undefined' && !!DedStav.zap, p: 'A ešte si tu môžeš stavať. Ťukni na Stavať!' },
  { v: 'dedinka', cil: () => { const b = [...document.querySelectorAll('[data-dst="hotovo"]')].find(x => x.getBoundingClientRect().width > 0); return b || document.getElementById('dst-suflik'); }, n: 'Vyber si', nalada: 'happy', rob: 1, volne: 1, hotovo: () => typeof DedStav !== 'undefined' && !DedStav.zap, p: 'Vyber si dole, čo postavíš. Keď skončíš, ťukni na Hotovo.' },
  { id: 'koniec', nalada: 'cheer', oslava: true, tl: [['tema', 'Ideme na tému dňa', 1], ['domov', 'Zavrieť']], p: 'Šikovné! Teraz už vieš, kde je čo. Keď ma budeš chcieť znova, nájdeš ma v karte Ja.' },
];
// Nový účet rodiča (verzia 2.7): najprv pri tvorbe profilu dieťaťa (SPR_UCET), po uložení celá appka (SPR_RODIC).
// Ďalšie deti a karta Ja už spúšťajú len sprievodcu pre dieťa (SPR_KROKY).
const SPR_UCET = [
  { id: 'vitaj', n: 'Vitajte!', nalada: 'hi', tl: [['dalej', 'Ukážte mi to', 1], ['zavri', 'Teraz nie']], p: 'Účet rodiča je vytvorený. Som Sovička Múdra a ukážem vám krok za krokom, ako appka funguje. Najprv spolu pripravíme profil dieťaťa.' },
  { id: 'ucet', n: 'Ako funguje účet', nalada: 'happy', p: 'Pod jedným účtom rodiča môžu byť profily viacerých detí. Každé dieťa má vlastnú postavičku, hviezdy a pokrok. Všetko sa ukladá do cloudu, takže sa nič nestratí ani pri výmene telefónu a prihlásiť sa dá aj na ďalšom zariadení.' },
  { cil: '#meno-dietata', n: 'Meno dieťaťa', p: 'Sem napíšte meno alebo prezývku. Appka ním dieťa oslovuje a uvidia ho aj priatelia, ak ich neskôr zapnete.' },
  { cil: '.tvorba .seg2', n: 'Vek', p: '5 – 8 rokov: jednoduchšie otázky s obrázkami. 9 – 12 rokov: ťažšie otázky, časť Do hĺbky a navyše ťažký kvíz a výzva. Vek sa dá kedykoľvek zmeniť.' },
  { cil: '[data-tvorba-dalej]', n: 'Potom postavička', nalada: 'cheer', p: 'V ďalšom kroku si dieťa vyberie postavičku: účes, oči, tričko aj doplnky. Kto sa nechce hrať, ťukne na kocku. Veci so zámkom sa odomknú za hviezdy z tém.' },
  { id: 'koniec', n: 'Teraz vy!', nalada: 'cheer', tl: [['hotovo', 'Idem vyplniť profil', 1]], p: 'Napíšte meno, vyberte vek a ťuknite na Ďalej. Postavičku si potom vyberiete spolu s dieťaťom. Hneď po nej pokračujeme prehliadkou appky.' },
];
const SPR_RODIC = [
  { id: 'vitaj', n: 'Profil je hotový!', nalada: 'cheer', tl: [['dalej', 'Ukážte mi všetko', 1], ['zavri', 'Teraz nie']], p: 'Teraz vám ukážem celú appku: čo robiť každý deň, za čo sú hviezdy, kvízy, hry, priateľov aj nastavenia pre rodiča.' },
  { v: 'domov', cil: '.hero', n: 'Téma dňa', nalada: 'happy', p: 'Každý deň jedna krátka téma na 3 minúty. Prečítate ju dieťaťu (alebo ju appka prečíta nahlas), porozprávate sa a dieťa odpovie na otázky. Za tému dňa je najviac hviezd.' },
  { v: 'domov', cil: '.ang-karta', n: 'Kvízik z angličtiny', nalada: 'happy', p: 'Denný kvízik z angličtiny má 6 otázok. Dieťa vyberá preklad slova a dostane krátke vysvetlenie. Ďalšie kvízy sú v Objavuj.' },
  { v: 'domov', cil: '.kr-strom', n: 'Séria a strom múdrosti', rob: 1, hotovo: () => !!document.querySelector('.strom-okno'), p: 'Každý deň s témou rastie séria a na strome múdrosti pribudne plod. Ťuknite na strom a pozrite sa dnu.' },
  { cil: '.strom-okno [data-strom-zavri]', n: 'Okno Môj strom', rob: 1, dole: 1, hotovo: () => !document.querySelector('.strom-okno'), p: 'Plamienok ukáže dni po sebe, kvapky dni učenia v týždni, pásik ukáže, koľko chýba do ďalšieho stupňa. Dole sa mení okruh tém. Šípkou späť.' },
  { v: 'domov', cil: '#stars', n: 'Hviezdy', nalada: 'cheer', p: 'Hviezdy sú za správne odpovede a odomykajú hry aj nové veci pre postavičku. Za inú tému ako tému dňa je najviac 10 hviezd.' },
  { v: 'ja', cil: '.auto-mala', n: 'Režim do auta', p: 'Jedno ťuknutie a appka prečíta tému aj otázky nahlas, s prestávkou na odpoveď. Hodí sa na cestu, keď šoférujete.' },
  { v: 'ja', cil: '.plocha-karta', otv: 'rodina', ak: () => !!Plocha.karta(), n: 'Appka na ploche', p: 'Pridajte si appku na plochu telefónu. Bude sa otvárať ako naozajstná aplikácia, s ikonkou a cez celú obrazovku.' },
  { v: 'domov', cil: '.objavuj-karta', n: 'Objavuj', tap: 'objavuj', p: 'Kvízy, iná téma a všetky oblasti tém sú schované tu. Ťuknite na kartu.' },
  { v: 'objavuj', cil: '.obj-akty', n: 'Kvízy', p: 'Rýchly kvíz má 5 otázok a 2 životy. Pre 9 – 12 rokov je aj ťažký kvíz a výzva s 3 životmi. Po kvíze je prestávka (5, 15 a 30 minút) a hviezdy sú raz za deň.' },
  { tap: 'temy', cil: '#nav-temy', n: 'Ťuknite na Témy', p: 'Teraz si to vyskúšajte: ťuknite dole na Témy.' },
  { v: 'temy', cil: '#filtre', n: 'Všetky témy', p: () => `${TV().length} tém v 4 oblastiach: príroda, ľudia, svet a veda. Dajú sa hľadať a srdiečkom v téme si ich uložíte medzi obľúbené.` },
  { tap: 'dedinka', cil: '#nav-dedinka', n: 'Ťuknite na Dedinku', nalada: 'happy', p: 'Tak. Teraz ťuknite na Dedinku.' },
  { v: 'dedinka', cil: '.ds-scena', n: 'Dedinka', nalada: 'cheer', p: 'Dedinka je miesto na hranie: každá budova je hra a v strede rastie strom múdrosti. Hry sa odomykajú za hviezdy z tém, dieťa vidí hry podľa svojho veku, malé deti majú ľahšie. Hraním sa hviezdy neminú. Keď sa niekoľko dní neučí, strom vädne a najdrahšie hry si oddýchnu, po prvej téme sa všetko vráti.' },
  { tap: 'priatelia', cil: '#nav-priatelia', n: 'Ťuknite na Priatelia', p: 'Ťuknite na Priatelia.', pred: () => { st.socTab = 'spravy'; } },
  { v: 'priatelia', cil: '.soc-intro, .pr-taby, main > .muted', n: 'Priatelia zapína rodič', p: 'Deti si posielajú kreslené nálepky, hotové vety aj vlastné krátke slová. Priateľa pridajú len jeho kódom a druhá strana musí súhlasiť. Zapnúť aj vypnúť to môžete len vy.' },
  { tap: 'ja', cil: '#nav-ja', n: 'Ťuknite na Ja', nalada: 'happy', p: 'Posledná časť je profil. Ťuknite na Ja.' },
  { v: 'ja', cil: '.prof-top', n: 'Profil dieťaťa', nalada: 'happy', p: 'Postavička, meno a vek. Ťuknutím na postavičku ju dieťa prezlečie.' },
  { v: 'ja', cil: '.odznaky-karta', n: 'Odznaky a odmeny', p: 'Za úspechy prichádzajú odznaky a za hviezdy nové veci pre postavičku.' },
  { v: 'ja', ak: () => !maRodica(), cil: () => (x => x && x.closest ? x.closest('section') : null)([...document.querySelectorAll('main .h2')].find(x => x.textContent.trim() === 'Pre rodiča')), n: 'Pre rodiča', p: 'Tu vidíte, čo dieťa tento týždeň prebralo a v ktorých otázkach sa pomýlilo, aby ste sa o nich mohli porozprávať.' },
  { v: 'ja', otv: 'rodina', cil: () => (x => x && x.closest ? x.closest('.card, .karta, .ja-rad') || x : x)(document.querySelector('main [data-deti]')), n: 'Rodina a ďalšie deti', p: 'Cez Zmeniť dieťa pridáte ďalšie dieťa alebo prepnete medzi deťmi, prepnúť sa dá aj ťuknutím na postavičku hore.' },
  { v: 'ja', cil: '.spr-karta', n: 'Sprievodca pre dieťa', p: 'Keď bude chcieť, Sovička ukáže appku aj dieťaťu, jeho slovami. Spustíte ho tu.' },
  { id: 'rodicucet', ak: () => !maRodica(), n: 'Účet rodiča', nalada: 'happy', tl: [['rodicucet', 'Vytvoriť účet rodiča', 1], ['dalej', 'Neskôr']], p: 'Nastavenia, prehľady a mazanie profilov nemajú byť deťom na dosah. Vytvorte si účet rodiča s vlastným PIN-om (4 číslice), zaberie to chvíľku.' },
  { id: 'koniec', n: 'Všetko pripravené!', nalada: 'cheer', oslava: true, tl: [['dieta', 'Ukázať sprievodcu dieťaťu', 1], ['tema', 'Poďme na tému dňa →']], p: 'Teraz už viete všetko. Ukážte appku aj dieťaťu, alebo rovno začnite tému dňa.' },
];
// Krátka prehliadka noviniek pre tých, čo už sprievodcu videli (ponúka ju okno Čo je nové). 5.7: nové okno stromu a séria
const SPR_NOVE = [
  { id: 'vitaj', n: 'Pozri, čo je nové', nalada: 'hi', tl: [['dalej', 'Ukáž mi to', 1], ['zavri', 'Teraz nie']], p: 'Strom múdrosti má nové okno. Poď, pozrieme sa naň spolu.' },
  SPR_KROKY[1], SPR_KROKY[2],
  { id: 'koniec', n: 'To je všetko', nalada: 'cheer', tl: [['tema', 'Ideme na tému dňa', 1], ['domov', 'Zavrieť']], p: 'Celého sprievodcu nájdeš kedykoľvek v karte Ja.' },
];
const Sprievodca = {
  el: null, i: 0, kroky: SPR_KROKY, o: {},
  ciel() { const k = this.kroky[this.i]; if (!k || !k.cil) return null; try { return typeof k.cil === 'function' ? k.cil() : document.querySelector(k.cil); } catch (e) { return null; } },
  nadpis: k => k.n || (k.id === 'vitaj' ? (st.meno ? `Ahoj, ${st.meno}!` : 'Ahoj!') : 'Hotovo!'),
  veta: k => typeof k.p === 'function' ? k.p() : k.p,
  ty() { return this.kroky === SPR_KROKY || this.kroky === SPR_NOVE; },
  // appka je voľná pre sprievodcu: dieťa v appke, nič nerobí a nie je otvorené iné okno (novinky, účet rodiča, oslava, aktualizácia)
  volno() { if (st.faza !== 'appka' || !st.dietaId || st.flow || st.hra || st.auto) return false; const ine = document.querySelector('.novinky, .oslava, .os-stredna, .akt, .strom-okno, .ob-prechod'); return !(ine && ine.isConnected); },
  // krok čaká na dieťa: tap = ťuknutie na tlačidlo (obrazovka), rob = skutočná vec v appke (hotovo povie, kedy je urobená)
  caka(k = this.kroky[this.i]) { return !!k && !!(k.tap || k.rob); },
  splnene(k = this.kroky[this.i]) { if (!k || !this.caka(k)) return false; try { return k.hotovo ? !!k.hotovo() : st.view === k.tap; } catch (e) { return false; } },
  // o.brana: kroky na obrazovke tvorby profilu; o.zavriet: čo povedať, keď ho niekto zavrie
  start(kroky = SPR_KROKY, o = {}) {
    clearTimeout(this.odlozT);
    if (kroky === SPR_UCET) this.nechce = false;
    if (kroky === SPR_RODIC && this.nechce) { this.nechce = false; return; }
    if (o.brana) { if (st.faza !== 'tvorba') return; }
    else if (!this.volno()) {
      // 5.7.1: nový účet najprv vytvára účet rodiča s PIN-om (fáza rodicTvorba) a ukáže okno Vytvor si účet rodiča; predtým sa
      // sprievodca v tej chvíli ticho vzdal a už sa neukázal. Teraz počká (najviac 30 min), kým je appka voľná, a potom začne.
      const n = (o._n || 0) + 1; if (n > 2250 || !st.dietaId) return;
      this.odlozT = setTimeout(() => this.start(kroky, { ...o, _n: n }), 800); return;
    }
    this.kroky = kroky; this.o = o;
    if (this.el) this.el.remove();
    const el = document.createElement('div');
    el.className = 'spr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Sprievodca appkou');
    el.innerHTML = `<div class="spr-diera"></div><div class="spr-ruka">${SPR_RUKA}</div><button class="spr-mudra" data-spr="sova" aria-label="Sovička Múdra"><span class="spr-mudra-in">${mudra('ahoj')}</span></button>
      <div class="spr-bublina" aria-live="polite"><i class="spr-paska" aria-hidden="true"></i><div class="spr-obsah"></div></div>`;
    el.addEventListener('click', e => this.klik(e));
    document.body.appendChild(el);
    if (document.body.classList) document.body.classList.add('spr-on');
    this.el = el; this.i = 0; this.ukaz();
    // keď dieťa chvíľu nič nerobí, Múdra zamáva krídlom na vec, ktorá svieti (alebo sa obzrie)
    clearInterval(this.zivT); this.zivT = setInterval(() => { if (this.el !== el) { clearInterval(this.zivT); return; } const m = el.querySelector('.spr-mudra'); if (m && !m.classList.contains('spr-let')) this.mudraPohyb(this.caka() ? (Math.random() < .7 ? 'mav' : 'zved') : (Math.random() < .5 ? 'pohupni' : 'rozhliadni')); }, 4200);
    const tik = () => {
      if (this.el !== el) return;
      this.poloha();
      if (this.splnene() && !this.posuva) { this.posuva = 1; setTimeout(() => { this.posuva = 0; if (this.el === el && this.splnene()) this.hotovyKrok(); }, 260); }
      requestAnimationFrame(tik);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(tik);
  },
  ukaz() {
    const k = this.kroky[this.i], el = this.el, velka = !k.cil, kroky = this.kroky.filter(x => x.cil && (!x.ak || x.ak())), poradie = kroky.indexOf(k), nadpis = this.nadpis(k);
    Hlas.stop();
    if (k.v && st.view !== k.v) go(k.v);
    this.skupina(k.otv);
    el.classList.toggle('velka', velka); el.classList.toggle('tap', this.caka(k)); el.classList.toggle('volne', !!k.volne);
    const tl = k.tl ? k.tl.map(([a, text, hlavne]) => `<button class="btn wide ${hlavne ? 'zel' : 'dve'}" data-spr="${a}">${text}${hlavne ? ikn('sipka', 'za') : ''}</button>`).join('')
      : this.caka(k) ? '' : `<button class="btn zel" data-spr="dalej">Ďalej${ikn('sipka', 'za')}</button>`;
    // pečiatka kroku ako v atlase (červený atrament, trochu nakrivo); na veľkej kartičke nie je
    const pec = velka ? '' : `<span class="spr-pec" role="img" aria-label="Krok ${poradie + 1} z ${kroky.length}" style="--r:${(poradie % 2 ? 8 : -7)}deg"><b>${poradie + 1}</b><small>z ${kroky.length}</small></span>`;
    el.querySelector('.spr-obsah').innerHTML = `${velka ? `<div class="spr-velka-sova">${owl(k.nalada || 'hi')}</div>` : ''}
      <div class="spr-hlava">${pec}<div class="spr-nadpis"><b>${esc(nadpis)}</b></div>
        <button class="btn kruh dve spr-citaj" data-spr="citaj" aria-label="Prečítať nahlas">${ikn('zvuk')}</button></div>
      <p class="spr-text">${this.veta(k).split(' ').map((w, i) => `<span style="--k:${i}">${esc(w)}</span>`).join(' ')}</p>
      ${this.caka(k) ? `<p class="spr-tip"><i class="spr-tip-ruka">${SPR_RUKA}</i>${this.ty() ? 'Ťukni na to, čo svieti' : 'Ťuknite na to, čo svieti'}</p>` : ''}
      <div class="spr-dole">${k.id === 'koniec' || k.id === 'vitaj' ? '' : `<button class="spr-presk" data-spr="zavri">Preskočiť</button>`}${tl ? `<div class="spr-tlacidla">${tl}</div>` : ''}${this.caka(k) ? `<button class="btn zel spr-zachrana" data-spr="dalej" hidden>Ďalej${ikn('sipka', 'za')}</button>` : ''}</div>`;
    this.krokOd = Date.now(); this.nevidOd = 0;
    const b = el.querySelector('.spr-bublina'); b.classList.remove('nova', 'tras'); void b.offsetWidth; b.classList.add('nova');
    const mi = el.querySelector('.spr-mudra-in'), vyraz = k.nalada === 'cheer' ? 'oslava' : k.nalada === 'happy' ? 'radost' : 'ahoj';
    if (mi) { if (typeof Mudra === 'object' && mi.querySelector('svg.mudra')) Mudra.reaguj(mi, vyraz); else mi.innerHTML = mudra(vyraz); }
    if (k.id === 'vitaj') { Zvuk.play('hoot'); setTimeout(() => FX.burst(innerWidth / 2, innerHeight * .3, 18, ['star', 'dot']), 250); }
    else if (k.oslava) { Zvuk.play('win'); setTimeout(() => FX.burst(innerWidth / 2, innerHeight * .35, 26, ['star', 'dot']), 200); }
    else Zvuk.play('pop');
    const f = el.querySelector('.spr-tlacidla .zel');
    if (f && f.focus) setTimeout(() => f.focus({ preventScroll: true }), 60);
    if (k.cil) setTimeout(() => this.posun(), 80);
  },
  // vec v zbalenom riadku karty Ja (otv): sprievodca riadok otvorí a pri ďalšom kroku ho po sebe zbalí
  skupina(id) {
    const d = x => document.querySelector(`[data-ja-skup="${x}"]`);
    if (this.otvoril && this.otvoril !== id) { const x = d(this.otvoril); JA_OTV.delete(this.otvoril); if (x) x.open = false; this.otvoril = ''; }
    if (!id || JA_OTV.has(id)) return;
    JA_OTV.add(id); this.otvoril = id; const x = d(id); if (x) x.open = true;
  },
  // posunie stránku tak, aby bolo vidno svietiacu vec aj kartičku pod ňou
  posun() {
    const c = this.ciel(), b = this.el && this.el.querySelector('.spr-bublina');
    if (c && c.closest && c.closest('#ds-scena') && c.scrollIntoView) { c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); return; }
    if (!c || !b || !c.closest || c.closest('.nav, .strom-okno, #top, #dst-suflik') || st.view === 'dedinka') return;
    const r = c.getBoundingClientRect(), cel = r.height + b.offsetHeight + 40, hore = cel < innerHeight ? (innerHeight - cel) / 2 + 12 : 12;
    scrollTo({ top: Math.max(0, scrollY + r.top - hore), behavior: 'smooth' });
  },
  // každý snímok: svetlo, kartička, ruka a Múdra idú za vecou (aj pri posúvaní, otočení telefónu a zmene obrazovky)
  poloha() {
    const el = this.el, c = this.ciel(), D = el.querySelector('.spr-diera'), B = el.querySelector('.spr-bublina'), M = el.querySelector('.spr-mudra'), W = innerWidth, H = innerHeight, bh = B.offsetHeight;
    const r = c && c.getBoundingClientRect(), vid = r && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < H;
    const mw = M.offsetWidth || 64, mh = mw * 1.2;
    el.classList.toggle('pokoj', !!this.kroky[this.i].volne && typeof DedStav !== 'undefined' && !!(DedStav.vyber || DedStav.oznac || DedStav.miesto)); // 5.16: kým dieťa stavia, kartička nezakrýva miesta
    this.zachrana(vid);
    if (!vid) {
      Object.assign(D.style, { left: W / 2 + 'px', top: H / 2 + 'px', width: '0px', height: '0px' });
      const by = Math.max(mh + 8, (H - bh) / 2); B.style.top = by + 'px';
      this.sova(W / 2 - mw / 2, by - mh + 18, false); return;
    }
    const w = Math.max(r.width + 16, 92), h = Math.max(r.height + 16, 92), x = r.left + r.width / 2 - w / 2, y = r.top + r.height / 2 - h / 2; // malá vec (semienko) sa zvýrazní dosť veľkým kruhom
    Object.assign(D.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: Math.min(h / 2, 22) + 'px' });
    const by = this.kroky[this.i].dole ? H - bh - 14 : y + h + 16 + bh < H - 8 ? y + h + 16 : y - 16 - bh > 8 ? y - 16 - bh : H - bh - 12;
    B.style.top = by + 'px';
    if (this.caka()) Object.assign(el.querySelector('.spr-ruka').style, { left: r.left + r.width / 2 - 20 + 'px', top: r.top + r.height * .35 - 2 + 'px' });
    // Múdra stojí vedľa veci a zdvihnutým krídlom na ňu ukazuje (vľavo od veci, alebo vpravo zrkadlovo); pri širokej veci sedí na jej hornom okraji
    const cy = r.top + r.height / 2 - mh * .5;
    if (r.left - mw - 4 > 2) this.sova(r.left - mw - 4, cy, false);
    else if (W - r.right - mw - 4 > 2) this.sova(r.right + 4, cy, true);
    else if (r.top - mh + 12 > 64) this.sova(Math.min(W - mw - 8, r.left + 12), r.top - mh + 12, false);
    else this.sova(8, by - mh + 16, false);
  },
  // poistka (5.7.2): ukáže Ďalej pri kroku, ktorý čaká, keď cieľ nie je vidieť 1,5 s alebo po 12 s bez ťuknutia
  zachrana(vid) {
    const b = this.el && this.el.querySelector('.spr-zachrana'); if (!b || !b.hidden) return;
    const t = Date.now(); if (vid) this.nevidOd = 0; else if (!this.nevidOd) this.nevidOd = t;
    if ((this.nevidOd && t - this.nevidOd > 1500) || t - (this.krokOd || t) > 12000) { b.hidden = false; const tip = this.el.querySelector('.spr-tip'); if (tip && !vid) tip.hidden = true; }
  },
  // posadí Múdru; pri väčšom presune letí (mávanie krídlami v CSS cez .leti)
  sova(x, y, zrkadlo) {
    const M = this.el.querySelector('.spr-mudra'), mw = M.offsetWidth || 64;
    x = Math.max(4, Math.min(innerWidth - mw - 4, x)); y = Math.max(4, Math.min(innerHeight - mw * 1.2 - 4, y));
    const px = parseFloat(M.style.left), py = parseFloat(M.style.top);
    if (!isNaN(px) && Math.hypot(px - x, py - y) > 40 && !M.classList.contains('spr-let')) { M.classList.add('spr-let'); clearTimeout(this.letT); this.letT = setTimeout(() => { M.classList.remove('spr-let'); this.mudraPohyb('hop'); }, 800); }
    if (isNaN(px) || Math.abs(px - x) > .5 || Math.abs(py - y) > .5) { M.style.left = x + 'px'; M.style.top = y + 'px'; }
    M.classList.toggle('zrk', !!zrkadlo);
  },
  // ťuknutie na tlačidlá sprievodcu (kartička, Múdra)
  klik(e) {
    const k = this.kroky[this.i], b = e.target.closest('[data-spr]');
    if (!b) return;
    e.stopPropagation();
    const a = b.dataset.spr;
    if (a === 'dalej') this.dalej();
    // „Teraz nie“ hneď na začiatku nového účtu platí aj pre veľkú prehliadku po uložení profilu (už ju nesľubuje ani neponúkne znova)
    else if (a === 'zavri') { Zvuk.play('tap'); if (this.kroky === SPR_UCET && k.id === 'vitaj') { this.nechce = true; this.o = {}; } this.zavri(); }
    else if (a === 'citaj') Hlas.citaj(this.nadpis(k) + ' ' + this.veta(k), b);
    else if (a === 'sova') {
      Zvuk.play('hoot'); vibruj(30);
      if (typeof Mudra === 'object') Mudra.tukni(b); else { const o = b.querySelector('.owl'); if (o) { o.classList.remove('jump'); void o.getBoundingClientRect(); o.classList.add('jump'); } }
      const [x, y] = stred(b); FX.burst(x, y, 12, ['star', 'dot'], 6);
    } else if (a === 'tema') { this.zavri(true); startTema(temaDna().id); }
    else if (a === 'hotovo') { Zvuk.play('tap'); this.zavri(true); }
    else if (a === 'dieta') { this.zavri(true); setTimeout(() => this.start(SPR_KROKY), 400); }
    else if (a === 'rodicucet') { this.zavri(true); Zvuk.play('whoosh'); Rodic.chod('rodicTvorba'); }
    else if (a === 'domov') { this.zavri(true); Zvuk.play('whoosh'); go('domov'); }
  },
  // ťuknutie do appky počas sprievodcu (zachytené skôr ako appka): na svietiacu vec prejde, inam nie
  pustit(e) {
    if (!this.el || !e.target || !e.target.closest) return;
    const k = this.kroky[this.i];
    if (!k || !k.cil || e.target.closest('.spr-bublina, .spr-mudra')) return;
    if (k.volne) return; // stavanie: dieťa si môže skúšať všetko
    const c = this.ciel(), v = !!c && c.contains(e.target);
    if (v && this.caka(k)) { const [x, y] = stred(c); FX.burst(x, y, 12, ['star', 'dot'], 6); vibruj(15); if (k.pred) k.pred(); return; } // ide ďalej do appky
    e.preventDefault(); e.stopPropagation();
    if (v) { this.dalej(); return; } // krok s Ďalej: ťuknutie na vec znamená Ďalej
    Zvuk.play('boing'); vibruj(20);
    const B = this.el.querySelector('.spr-bublina'); B.classList.remove('tras'); void B.offsetWidth; B.classList.add('tras');
  },
  hotovyKrok() {
    Zvuk.play('ok'); this.mudraPohyb('oslava');
    const m = this.el && this.el.querySelector('.spr-mudra'); if (m) { const [x, y] = stred(m); FX.burst(x, y, 14, ['star', 'dot'], 6); }
    this.dalej();
  },
  mudraPohyb(typ) { const s = this.el && this.el.querySelector('.spr-mudra svg.mudra'); if (s && typeof Mudra === 'object') Mudra.pohyb(s, typ); },
  // tukni(): to, čo by urobilo dieťa, bez prehliadača (testy)
  tukni() {
    const k = this.kroky[this.i];
    if (k.pred) k.pred();
    if (k.tap) go(k.tap);
    this.dalej();
  },
  dalej() {
    if (!this.el) return;
    if (this.i >= this.kroky.length - 1) { this.zavri(true); return; }
    let i = this.i + 1;
    while (i < this.kroky.length - 1 && this.kroky[i].ak && !this.kroky[i].ak()) i++; // krok, ktorý sa netýka (napr. appka už je na ploche)
    this.i = i; this.ukaz();
  },
  zavri(hotovo) {
    const el = this.el; if (!el) return;
    this.el = null; Hlas.stop(); clearInterval(this.zivT); clearTimeout(this.odlozT); this.skupina();
    el.classList.add('pryc'); // lietajúca Múdra sa ukáže, až keď sprievodcova zmizne (nikdy nie dve)
    setTimeout(() => { el.remove(); if (!this.el && document.body.classList) document.body.classList.remove('spr-on'); }, 350);
    if (!hotovo) toast(this.o.zavriet || (this.ty() ? 'Sprievodcu spustíš znova v karte Ja.' : 'Sprievodcu pre dieťa nájdete v karte Ja.'));
  },
};
if (typeof addEventListener === 'function') addEventListener('click', e => Sprievodca.pustit(e), true);
document.addEventListener('submit', e => {
  const f = e.target.closest && e.target.closest('[data-soc-text-form]'); if (!f) return;
  e.preventDefault();
  const inp = f.querySelector('input'), txt = inp.value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200), C = window.Cloud;
  if (!txt || !C || !C.soc || Date.now() - socPosledna < 350) return;
  // písanie musí mať zapnuté rodič oboch detí (pravidlá to kontrolujú aj na serveri)
  const So = socC();
  if (!socMozePisat(st.priatel)) { socPole(); toast('Vlastné slová sú teraz vypnuté.'); return; }
  const kont = socKontrola(txt);
  if (kont) {
    Zvuk.play('bad'); vibruj(30); inp.value = '';
    if (kont === 'slova') socZablokovane(So.pid, txt);
    toast(kont === 'slova' ? 'Takú správu poslať nemôžeš. Rodič si ju tu môže pozrieť. Skús iné slová.' : 'Telefónne čísla, e-maily a odkazy posielať nemôžeš.');
    return;
  }
  socPosledna = Date.now(); inp.value = ''; Zvuk.play('tap'); vibruj(15);
  const ch = document.getElementById('chat');
  if (ch) { const pr = ch.querySelector('.dm-prazdny'); if (pr) pr.remove(); ch.insertAdjacentHTML('beforeend', `<div class="msg moja posl odosiela">${spravaObsah({ x: txt })}</div>`); ch.scrollTop = ch.scrollHeight; }
  socAkcia(C.soc.posli(st.priatel, { x: txt }), null, () => socZmena());
});
// ťuknutie na Poslať nesmie zobrať fokus z poľa: ukázali by sa nálepky, tlačidlo by sa pod prstom posunulo a správa by neodišla
document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('.dm-text button')) e.preventDefault(); });
// Escape zavrie len sprievodcu, okno pod ním (strom) ostane
document.addEventListener('keydown', e => { if (e.key === 'Escape' && Sprievodca.el) { e.preventDefault(); e.stopImmediatePropagation(); Sprievodca.zavri(); } }, true);
// karta Tento týždeň sa dá otvoriť aj klávesnicou
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-strom]')) { e.preventDefault(); Strom.ukaz(); } });

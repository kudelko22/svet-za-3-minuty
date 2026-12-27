/* Brána pred appkou: prihlásenie rodiča, výber dieťaťa a tvorba postavičky */
const vekText = v => v === 'starsi' ? '9–12 rokov' : '5–8 rokov';
// krok: nové dieťa sa vytvára v dvoch krokoch (1 meno a vek, 2 postavička); úprava existujúceho je jedna stránka
function noveUpravovanie(prve) {
  const stary = prve && staryOk(), body = stary ? STARY.body || 0 : 0;
  return { id: null, meno: stary ? STARY.meno : '', vek: stary ? STARY.vek : 'mladsi', avatar: nahodnyAvatar(body), body, kat: 'vlasy', novy: true, prve, potvrd: false, krok: 1 };
}
// Účet rodiča (3.5): odomknutie PIN-om je len v pamäti, samo sa zamkne po 5 minútach nečinnosti, pri zmene dieťaťa a pri odhlásení
const Rodic = {
  odomknute: false, do: 0, MINUT: 5, po: null, volny: false, cakaDieta: null,
  // 5.1: výber dieťaťa. Účet rodiča je povinný: bez neho najprv tvorba (potom sa dieťa otvorí samo).
  // Prepnutie na súrodenca chráni PIN. Bez PIN-u: prvý výber po prihlásení (rodič práve zadal heslo, st.dietaId ešte nie je),
  // to isté dieťa znova, rodina s jedným dieťaťom (nie je na koho prepnúť), jedno vybratie hneď z odomknutého panelu rodiča.
  // Bez internetu (profil rodiča sa nenačítal) sa nič neblokuje. Vráti text pre toast, keď sa výber zastavil, inak ''.
  kontrolaVyberu(id) {
    const C = window.Cloud, r = C && C.rodic;
    if (!r || !r.nacitane) return '';
    if (!r.profil) { this.cakaDieta = id; this.chod('rodicTvorba'); return 'Najprv rodič vytvorí svoj účet s PIN-om.'; }
    const volny = this.volny; this.volny = false;
    if (volny || this.jeOdomknute() || !st.dietaId || id === st.dietaId || (C.deti || []).length < 2) return '';
    this.poOdomknuti(() => C.vyber(id)); return 'Iné dieťa vyberá rodič. Zadajte PIN.';
  },
  // akcia len pre rodiča (odhlásenie): hneď, ak je panel odomknutý, inak najprv PIN a potom akcia
  poOdomknuti(fn) { if (this.jeOdomknute()) { fn(); return; } this.po = fn; this.chod('rodicPin'); },
  odomkni() { this.odomknute = true; this.do = Date.now() + this.MINUT * 60000; },
  zamkni() { this.odomknute = false; this.do = 0; },
  // každé volanie počas odomknutia je „aktivita“ a predĺži čas
  jeOdomknute() {
    if (!this.odomknute) return false;
    if (Date.now() > this.do) { this.zamkni(); return false; }
    this.do = Date.now() + this.MINUT * 60000; return true;
  },
  // prechod na obrazovku rodiča: fázy rodicTvorba, rodicPin, rodic, rodicDieta (id dieťaťa), rodicNastavenia; aj 'vyber'
  chod(faza, id) {
    Hlas.stop();
    if (!String(faza).startsWith('rodic')) this.zamkni(); // odchod z rodičovskej zóny = zamknúť
    if (faza !== 'rodicPin') this.po = null;
    if (id !== undefined) st.rodicDieta = id;
    st.flow = null; st.faza = faza; render(); scrollTo(0, 0);
  },
  // jednorazový prenos lokálnych prepínačov vädnutia (hnitie-<dieťa>) do cloudu, ak tam ešte nie sú; lokálna kópia ostáva
  async prevezmiLokalne() {
    const C = window.Cloud, p = C && C.rodic.profil;
    if (!p) return false;
    const cloud = (p.nastavenia && p.nastavenia.hnitie) || {}, nove = {};
    for (const d of C.deti) { const v = S.get('hnitie-' + d.id, null); if (v !== null && !(d.id in cloud)) nove[d.id] = v !== false; }
    if (!Object.keys(nove).length) return false;
    await C.rodicUloz({ nastavenia: { hnitie: nove } });
    return true;
  },
};

// 5.4 (dizajn od dizajnérov): bez krajiny. Hore tlačidlo Späť, malý nápis Svetom a kroky ako bodky,
// pod tým Múdra v žiare vedľa nadpisu a jej slová v bubline. k = aktuálny krok od 0 (-1 bez krokov), n = počet krokov.
const vstupHlava = (k, n, spat) => `<div class="vs-sc dz-vs-hl">${spat ? `<button type="button" class="btn kruh dve vs-spat" ${spat} aria-label="Späť">${ikn('spat')}</button>` : '<i></i>'}
  <span class="dz-vs-znak" aria-hidden="true">Svetom</span>${n ? `<span class="dz-vs-kroky" role="img" aria-label="Krok ${k + 1} z ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? 'h' : i === k ? 'ter' : ''}"></i>`).join('')}</span>` : '<i></i>'}</div>`;
const vstupNadpis = (dop, h, p, vyraz = 'ahoj') => `<div class="vs-nadp dz-nadp"><div class="dz-nadp-hl"><span class="dz-nadp-sova" aria-hidden="true"><span class="dz-miesto dz-m-nadp" data-miesto="nadpis" data-vyraz="${vyraz}"></span><span class="dz-nahr">${mudra(vyraz, { tien: false })}</span></span>
  <div class="dz-nadp-t">${dop ? `<span class="dop">${dop}</span>` : ''}<h1 class="n0">${h}</h1></div></div>${p ? `<p class="tx dz-nadp-bub">${p}</p>` : ''}</div>`;
const sipkaTl = text => `${text}${ikn('sipka', 'ikn-po')}`;

const brany = {
  nacitava: () => Uvod.scena(st.sprava || 'Načítava sa…') || `<div class="brana vstup vs-stred"><div class="brana-owl">${owl('hi')}</div>${logo()}<p class="podtitul">${PODTITUL}</p><p class="tx vs-muted"><span class="koliesko"></span>${st.sprava || 'Načítava sa…'}</p></div>`,
  bezNetu: () => `<div class="brana vstup vs-stred"><div class="brana-owl">${owl('oops')}</div><h1 class="n0">Treba internet</h1>
      <p class="tx vs-muted">Na prvé prihlásenie potrebuje appka internet. Potom už pôjde aj bez neho.</p><button class="btn wide" data-reload>${ikn('znova')}Skúsiť znova</button></div>`,
  chybaNacitania: () => `<div class="brana vstup vs-stred"><div class="brana-owl">${owl('oops')}</div><h1 class="n0">Nepodarilo sa načítať</h1>
      <p class="tx vs-muted">${esc((window.Cloud && window.Cloud.chybaNacitania) || 'Chýba internet alebo je spojenie pomalé.')}</p>
      <button class="btn wide" data-reload>${ikn('znova')}Skúsiť znova</button><button class="btn dve wide" data-ucet="odhlas">Odhlásiť sa</button></div>`,
  prihlasenie: () => {
    // počas prihlasovania sa na tlačidle točí koliesko a tlačidlá sú zablokované (žiadne dvojité ťuknutie)
    // úvod má tri kroky: voľba (Mám účet / Som tu nový), potom vlastná obrazovka pre každú cestu
    const C = window.Cloud || {}, p = C.pracuje || '', zam = p ? ' disabled' : '', krok = st.uvodKrok || 'volba', ch = C.chyby || {};
    const napis = (co, text, cakaj = 'Chvíľku…') => p === co ? `<span class="koliesko"></span>${cakaj}` : text;
    const oko = id => `<button type="button" class="vs-oko" data-ukaz-heslo="${id}" aria-label="Ukázať heslo" aria-pressed="false">${ikn('oko')}</button>`;
    const pole = (id, typ, nazov, ph, ac, enter, kl) => `<div class="pole${ch[kl] ? ' zle' : ''}"><label class="vs-lbl" for="${id}">${nazov}</label>
      <span class="vs-vstup"><input id="${id}" class="input${ch[kl] ? ' zle' : ''}" type="${typ}" placeholder="${ph}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" enterkeyhint="${enter}" aria-invalid="${ch[kl] ? 'true' : 'false'}"${ch[kl] ? ` aria-describedby="${id}-chyba"` : ''}>${typ === 'password' ? oko(id) : ''}</span>
      ${ch[kl] ? `<p class="chyba" id="${id}-chyba" role="alert">${esc(ch[kl])}</p>` : ''}</div>`;
    const vseobecna = C.chyba ? `<p class="chyba vs-chyba" role="alert">${esc(C.chyba)}</p>` : '';
    const spat = `data-uvod="volba"${zam}`;
    const google = text => `<div class="vs-alebo"><span>alebo</span></div>
        <button type="button" class="btn dve wide google" data-ucet="google"${zam}>${napis('google', `<span class="g">G</span>${text}`, 'Otvára sa Google…')}</button>`;
    if (krok === 'mam') return `<div class="brana vstup">${vstupHlava(-1, 0, spat)}<div class="vs-telo">
      ${vstupNadpis('Prihlásenie', 'Vitajte späť', 'Prihláste sa a nájdete svoje deti aj ich hviezdy.', 'ahoj')}
      <form id="prihlas-form" class="vs-form" data-forma="prihlas" novalidate>
        ${pole('email', 'email', 'E-mail', 'rodic@example.sk', 'email', 'next', 'email')}
        ${pole('heslo', 'password', 'Heslo', '', 'current-password', 'go', 'heslo')}
        <button type="button" class="link" data-ucet="zabudol"${zam}>Zabudli ste heslo?</button>
        <button type="submit" class="btn wide"${zam}>${napis('prihlas', sipkaTl('Prihlásiť sa'), 'Prihlasujem…')}</button>
      </form>
      ${google('Prihlásiť sa cez Google')}
      ${vseobecna}</div></div>`;
    if (krok === 'novy') return `<div class="brana vstup">${vstupHlava(0, 3, spat)}<div class="vs-telo">
      ${vstupNadpis('Krok 1 z 3 · pre rodiča', 'Vytvoríme váš účet', 'Účet je pre rodiča. Deti pridáte v ďalšom kroku a každé má svoje hviezdy.', 'povzbudenie')}
      <form id="prihlas-form" class="vs-form" data-forma="registruj" novalidate>
        ${pole('email', 'email', 'E-mail', 'rodic@example.sk', 'email', 'next', 'email')}
        ${pole('heslo', 'password', 'Heslo (aspoň 6 znakov)', '', 'new-password', 'next', 'heslo')}
        ${pole('heslo2', 'password', 'Heslo ešte raz', '', 'new-password', 'go', 'heslo2')}
        ${Pravne.suhlasPole(ch.suhlas)}
        <button type="submit" class="btn wide"${zam}>${napis('registruj', sipkaTl('Vytvoriť účet'), 'Vytváram…')}</button>
      </form>
      ${google('Pokračovať cez Google')}
      ${vseobecna}</div></div>`;
    // 5.2 dizajn od dizajnérov: bez krajiny, veľký ručne písaný nápis Svetom a Múdra sedí na písmene S
    return `<div class="brana vstup vs-vitaj dz-vitaj">
      <div class="vs-telo vs-stred"><div class="dz-logo"><span class="dz-logo-sova"><span class="dz-miesto" data-miesto="logo" data-vyraz="ahoj"></span><span class="dz-nahr">${mudra('ahoj', { tien: false })}</span></span><h1 class="dz-nazov">Svetom</h1></div><p class="podtitul">${PODTITUL}</p>
      <p class="tx vs-muted">Krátke témy o svete na rozhovor s deťmi.</p>
      <button type="button" class="btn wide" data-uvod="novy">${sipkaTl('Som tu nový')}</button>
      <button type="button" class="btn dve wide" data-uvod="mam">Mám účet</button>
      <p class="vs-mala">Predtým Svet za 3 minúty</p>
      ${Plocha.tip()}</div></div>`;
  },
  vyber: () => RodicBrana.vyber(brany.vyberPovodny),
  // <!--rodic--> nahradí RodicBrana.vyber kartou pre rodiča (PIN a prehľad)
  vyberPovodny: () => {
    const C = window.Cloud, deti = C ? C.deti : [];
    return `<div class="brana vstup vs-vyber">${vstupHlava(-1, 0, '')}<div class="vs-telo">
      ${vstupNadpis('', 'Kto sa dnes učí?', 'Ťukni na svoju postavičku.', 'radost')}
      <div class="deti">${deti.map(d => `<button class="dieta" data-dieta="${d.id}"><span class="kruh-av" style="--bg:${esc(d.avatar.pozadie)}">${postavicka(xAv(d.avatar, d.id))}</span>
          <b>${xMeno(d.meno, d.id)}</b><small>${vekText(d.vek)}</small><span class="st cis">${ikn('hviezda')}${d.body || 0}</span></button>`).join('')}
        ${deti.length < 4 ? `<button class="dieta nove" data-nove-dieta><span class="dieta-plus">${ikn('plus')}</span><b>Pridať dieťa</b><small>najviac 4 deti</small></button>` : ''}</div>
      <!--rodic-->
      <div class="vs-ucet"><p class="tx vs-muted">Účet rodiča: <b>${esc(C && C.pouzivatel ? C.pouzivatel.email || '' : '')}</b></p>
      <button class="btn dve maly" data-ucet="odhlas">${ikn('odhlas')}Odhlásiť sa</button></div></div></div>`;
  },
  tvorba: () => {
    const u = st.upravuje, maDeti = window.Cloud && window.Cloud.deti.length;
    const n = u.novy ? (u.prve ? 3 : 2) : 0, z = n === 3 ? 1 : 0, krok = u.novy ? (u.krok || 1) : 0;
    const zmaz = u.novy || (maRodica() && !Rodic.jeOdomknute()) ? '' : u.potvrd
      ? `<div class="up-potvrd" role="alert"><b>Naozaj odstrániť profil ${esc(u.meno)}?</b><p class="tx">Hviezdy a prebraté témy tohto dieťaťa sa stratia.</p>
          <div class="tests"><button class="btn zle" data-zmazat-ano>Áno, odstrániť</button><button class="btn dve" data-zmazat-nie>Nie</button></div></div>`
      : '<button class="link center" data-zmazat>Odstrániť tento profil</button>';
    const odhlas = maDeti ? '' : '<button type="button" class="link center" data-ucet="odhlas">Odhlásiť sa</button>';
    const vek = (r = ' rokov') => `<div class="seg2" role="group" aria-label="Vek"><button data-uvek="mladsi" aria-pressed="${u.vek === 'mladsi'}" aria-label="5 až 8 rokov">5–8${r}</button><button data-uvek="starsi" aria-pressed="${u.vek === 'starsi'}" aria-label="9 až 12 rokov">9–12${r}</button></div>`;
    const meno = `<input id="meno-dietata" class="input" maxlength="20" placeholder="Napríklad Emka" autocomplete="off" enterkeyhint="done">`;
    if (krok === 1) return `<div class="brana vstup tvorba">${vstupHlava(z, n, maDeti ? 'data-spat' : '')}<div class="vs-telo">
      ${vstupNadpis(`Krok ${z + 1} z ${n}`, u.prve ? 'Kto sa bude učiť?' : 'Nové dieťa', 'Podľa veku vyberieme témy a hry. Ďalšie deti pridáte neskôr, najviac štyri.', 'zvedava')}
      <div class="pole"><label class="vs-lbl" for="meno-dietata">Meno dieťaťa</label>${meno}</div>
      <div class="pole"><span class="vs-lbl">Vek</span>${vek()}</div>
      <div class="vs-info">${ikn('stit')}<p>Meno uvidia len priatelia, a to iba vtedy, keď ich neskôr zapnete. E-mail nevidí nikto.</p></div>
      <button class="btn wide" data-tvorba-dalej>${sipkaTl('Ďalej: postavička')}</button>
      ${odhlas}</div></div>`;
    if (krok === 2) return `<div class="brana vstup tvorba up">${vstupHlava(z + 1, n, 'data-tvorba-spat')}<div class="vs-telo">
      ${vstupNadpis(`Krok ${z + 2} z ${n} · ${esc(u.meno)}`, 'Postavička', 'Vyberte spolu účes, oči a farby. Kto sa nechce hrať, ťukne na kocku.')}
      ${satnik()}
      <button class="btn wide" data-ulozit-dieta>${ikn('check')}Hotovo, môžeme začať</button>
      ${odhlas}</div></div>`;
    // úprava postavičky dieťaťa, ktoré už existuje: šatník
    return `<div class="brana tvorba up up-uprava">
      <div class="up-hl"><button class="btn kruh dve" data-spat aria-label="Späť">${ikn('spat')}</button><h1 class="n1">Moja postavička</h1><span class="st cis">${ikn('hviezda')}${u.body || 0}</span></div>
      ${satnik(true, `<div class="up-zakl"><div class="pole"><label class="vs-lbl" for="meno-dietata">Meno</label>${meno}</div><div class="pole"><span class="vs-lbl">Vek</span>${vek('')}</div></div>`)}
      <div class="up-spodok"><button class="btn wide" data-ulozit-dieta>${ikn('check')}Uložiť</button>${zmaz}</div>
      ${maDeti ? '' : odhlas}</div>`;
  },
};
// šatník: busta v kruhu na žltom javisku, kategórie, veci s rovnako vysokým pásikom dole (cena, Mám, Na sebe), najbližšia odmena
function satnik(uprava, vlozka = '') {
  const u = st.upravuje;
  return `<div class="up-javisko"><svg class="up-luce" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M100 100L${(100 + 160 * Math.cos((i * 30 - 6) * Math.PI / 180)).toFixed(1)} ${(100 + 160 * Math.sin((i * 30 - 6) * Math.PI / 180)).toFixed(1)}L${(100 + 160 * Math.cos((i * 30 + 6) * Math.PI / 180)).toFixed(1)} ${(100 + 160 * Math.sin((i * 30 + 6) * Math.PI / 180)).toFixed(1)}Z"/>`).join('')}</svg>
      <div class="av-nahlad kruh-av" id="av-nahlad" style="--bg:${esc(u.avatar.pozadie)}"><div id="av-velky">${postavicka(u.avatar)}</div></div>
      <button class="btn kruh dve kocka" data-nahodne aria-label="Náhodná postavička">${ikn('kocka')}</button></div>
    ${vlozka}
    <div class="up-taby" id="av-tabs">${avTaby()}</div>
    <div class="veci" id="av-moznosti">${avMoznosti()}</div>
    ${uprava ? SvetomX.html('satnik', u) : ''}
    ${uprava ? `<div id="up-najblizsia">${najblizsiaVec()}</div>` : ''}`;
}
function najblizsiaVec() {
  const u = st.upravuje, b = u.body || 0, o = ODMENY.find(x => x.cena > b);
  if (!o) return '';
  const pred = ODMENY.filter(x => x.cena <= b).pop(), od = pred ? pred.cena : 0;
  return `<div class="up-najblizsia"><p class="tx">Najbližšie odomkneš <b>${esc(NAZVY_ODMIEN[o.kluc] || 'novú vec')}</b>. ${chybaEste(o.cena - b, true)}.</p>
    <div class="pruh" aria-hidden="true"><i style="width:${Math.max(4, Math.round((b - od) / (o.cena - od) * 100))}%"></i></div></div>`;
}
function avTaby() { return AV_KAT.map(([k, n]) => `<button class="up-tab" data-avkat="${k}" aria-pressed="${st.upravuje.kat === k}">${n}</button>`).join(''); }
// zamknutý diel: dieťa ešte nemá dosť bodov (diel, ktorý už má na sebe, ostáva voľný)
const zamok = (k, v) => cenaDielu(k, v) > (st.upravuje.body || 0) && st.upravuje.avatar[k] !== v ? ' zamknute' : '';
function avMoznosti() {
  const u = st.upravuje, k = u.kat, farba = AV_FARBY.includes(k);
  const veci = AV[k].map(v => {
    const c = cenaDielu(k, v), na = u.avatar[k] === v, zam = !!zamok(k, v), meno = NAZVY_ODMIEN[k + ':' + v] || (farba ? 'farba' : v);
    const dolu = na ? 'Na sebe' : zam ? `<span class="cena">${ikn('hviezda')}${c}</span>` : c ? `${ikn('check')}Mám` : 'Zadarmo';
    // pri účese bez čiapky, inak by pod ňou všetky účesy vyzerali rovnako
    const obr = farba ? `<i class="vec-farba" style="--f:${v}"></i>`
      : `<span class="kruh-av" style="--bg:${esc(u.avatar.pozadie)}">${postavicka({ ...u.avatar, [k]: v, ...(k === 'vlasy' ? { doplnok: 'ziadny' } : {}) })}</span>`;
    return `<button class="vec${farba ? ' farba' : ''}${na ? ' na' : ''}${zam ? ' zam' : ''}" data-cena="${c}" data-avvol="${v}" aria-pressed="${na}" aria-label="${esc(meno)}${zam ? `, odomkne sa pri ${c} hviezdach` : ''}">
      ${zam ? `<span class="zmk">${ikn('zamok')}</span>` : ''}<span class="vec-obr">${obr}</span><span class="dolu">${dolu}</span></button>`;
  }).join('');
  const viac = u.novy && !(u.body > 0) ? `<div class="vec viac">${ikn('hviezda')}<span>Veci s cenou ${u.meno ? esc(u.meno) + ' ' : ''}odomkne za hviezdy z tém.</span></div>` : '';
  return veci + viac;
}
Object.assign(brany, RodicBrana.brany, RodicPanel.views); // obrazky rodiča z rodic-brana.js a rodic-panel.js
function renderBrana() {
  document.body.classList.remove('tinted');
  main.classList.add('anim');
  main.innerHTML = brany[st.faza]();
  main.dataset.faza = st.faza;
  ocisluj();
  if (st.faza === 'prihlasenie' && document.getElementById('prihlas-form')) {
    // Enter na klávesnici skočí na ďalšie pole, z posledného odošle formulár
    const form = document.getElementById('prihlas-form'), polia = ['email', 'heslo', 'heslo2'].map(i => document.getElementById(i)).filter(Boolean);
    polia.forEach((el, i) => el.addEventListener('keydown', e => { if (e.key === 'Enter' && polia[i + 1]) { e.preventDefault(); polia[i + 1].focus(); } }));
    form.addEventListener('submit', e => {
      e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      const v = id => (document.getElementById(id) || {}).value || '';
      if (window.Cloud) window.Cloud.akcia(form.dataset.forma, v('email').trim(), v('heslo'), v('heslo2')); else toast('Prihlásenie sa ešte načítava, skúste o chvíľu.');
    });
    // oko pri hesle: ukáže alebo skryje napísané heslo (len vzhľad poľa, nič sa neodosiela)
    form.querySelectorAll('[data-ukaz-heslo]').forEach(b => b.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const i = document.getElementById(b.dataset.ukazHeslo), ukaz = i.type === 'password';
      i.type = ukaz ? 'text' : 'password'; b.setAttribute('aria-pressed', ukaz); b.setAttribute('aria-label', ukaz ? 'Skryť heslo' : 'Ukázať heslo');
    }));
  }
  if (st.faza === 'tvorba') {
    const inp = document.getElementById('meno-dietata');
    if (inp) {
      inp.value = st.upravuje.meno;
      inp.addEventListener('input', () => { st.upravuje.meno = inp.value; });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
    }
    const t = document.querySelector('#av-tabs [aria-pressed="true"]');
    if (t && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  RodicBrana.po();
}
// Tiché prekreslenie brány v tej istej fáze (PIN, panel rodiča, výber detí): zmení len to, čo sa líši, bez animácie vstupu,
// takže nič nebliká, nevynuluje sa scroll ani rozpísané polia. Pri inej fáze sa vykreslí obvyklým spôsobom.
function renderTicho() {
  const top = document.getElementById('top');
  if (st.faza === 'appka' || !main.firstElementChild || main.dataset.faza !== st.faza || !top || !top.hidden || !brany[st.faza]) { render(); return; }
  const t = document.createElement('div'); t.innerHTML = brany[st.faza]();
  main.classList.remove('anim'); morph(main, t, true); ocisluj(); RodicBrana.po();
}
// po zmene dielu prekreslíme len náhľad a možnosti, stránka neskáče
function obnovTvorbu() {
  const u = st.upravuje, n = document.getElementById('av-nahlad');
  if (!n) return;
  document.getElementById('av-velky').innerHTML = postavicka(u.avatar);
  n.style.setProperty('--bg', u.avatar.pozadie);
  document.getElementById('av-moznosti').innerHTML = avMoznosti();
  document.getElementById('av-tabs').innerHTML = avTaby();
  const nb = document.getElementById('up-najblizsia'); if (nb) nb.innerHTML = najblizsiaVec();
  n.classList.remove('hopni'); void n.offsetWidth; n.classList.add('hopni');
}
function tvorbaKlik(b, d) {
  const u = st.upravuje;
  if (d.avkat) { u.kat = d.avkat; Zvuk.play('tap'); obnovTvorbu(); b = document.querySelector(`#av-tabs [data-avkat="${d.avkat}"]`); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); return true; }
  if (d.avvol) {
    const cena = cenaDielu(u.kat, d.avvol);
    if (cena > (u.body || 0) && u.avatar[u.kat] !== d.avvol) {
      Zvuk.play('tap'); toast(`Odomkne sa pri ${cena} hviezdach. ${chybaEste(cena - (u.body || 0))}.`);
      b.classList.remove('trasie'); void b.offsetWidth; b.classList.add('trasie'); return true;
    }
    u.avatar[u.kat] = d.avvol; Zvuk.play('pop'); obnovTvorbu(); return true;
  }
  if (d.nahodne !== undefined) { u.avatar = nahodnyAvatar(u.body); Zvuk.play('boing'); obnovTvorbu(); const [x, y] = stred(b); FX.burst(x, y, 16, ['star', 'dot'], 6); return true; }
  if (d.uvek) {
    if (window.Cloud && maRodica() && !u.novy && d.uvek !== u.vek && !Rodic.jeOdomknute()) { Zvuk.play('bad'); toast('Vek dieťaťa mení rodič v paneli rodiča.'); return true; }
    u.vek = d.uvek; Zvuk.play('pop'); document.querySelectorAll('[data-uvek]').forEach(x => x.setAttribute('aria-pressed', x.dataset.uvek === u.vek)); return true; }
  // nové dieťa: z mena a veku na postavičku a späť
  if (d.tvorbaDalej !== undefined) {
    u.meno = u.meno.trim();
    if (!u.meno) { Zvuk.play('bad'); toast('Napíšte meno dieťaťa.'); const i = document.getElementById('meno-dietata'); if (i) { i.classList.add('zle'); i.focus(); } return true; }
    u.krok = 2; Zvuk.play('whoosh'); render(); scrollTo(0, 0); return true;
  }
  if (d.tvorbaSpat !== undefined) { u.krok = 1; Zvuk.play('whoosh'); render(); scrollTo(0, 0); return true; }
  if (d.ulozitDieta !== undefined) {
    u.meno = u.meno.trim();
    if (!u.meno) {
      Zvuk.play('bad'); toast('Napíšte meno dieťaťa.');
      const i = document.getElementById('meno-dietata'); if (i) i.focus(); else { u.krok = 1; render(); scrollTo(0, 0); }
      return true;
    }
    if (!window.Cloud) { toast('Ešte sa pripája, skúste o chvíľu.'); return true; }
    const [x, y] = stred(document.getElementById('av-nahlad'));
    Zvuk.play('win'); FX.burst(x, y, 30); FX.rain(60);
    window.Cloud.ulozDieta(u);
    return true;
  }
  if (d.zmazat !== undefined) { if (maRodica() && !Rodic.jeOdomknute()) return true; u.potvrd = true; render(); return true; }
  if (d.zmazatNie !== undefined) { u.potvrd = false; render(); return true; }
  if (d.zmazatAno !== undefined) { if (maRodica() && !Rodic.jeOdomknute()) return true; Zvuk.play('bad'); window.Cloud.zmazDieta(u.id); return true; }
  if (d.spat !== undefined) {
    Zvuk.play('whoosh'); Rodic.zamkni(); // tvorba otvorená z panela rodiča sa zatvorením zamkne
    if (!u.novy && st.dietaId) { st.faza = 'appka'; st.view = 'ja'; } else st.faza = 'vyber';
    render(); scrollTo(0, 0); return true;
  }
  return false;
}


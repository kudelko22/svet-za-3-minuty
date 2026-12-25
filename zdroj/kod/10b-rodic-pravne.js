/* Súkromie a zákon: súhlas rodiča, texty sukromie.html, podmienky.html, cookies.html a licencie.html priamo v appke, súhrn o používaní so súhlasom, rodičovská brána pred odkazmi von,
   zmazanie účtu a stiahnutie údajov. Databázovú časť robí kod/33-cloud-pravne.js.
   Pri podstatnej zmene textov zvýšiť SUHLAS_VERZIA: appka si od rodiča vypýta súhlas znova. */
const SUHLAS_VERZIA = 1;
const PR_TEXTY = { sukromie: 'Zásady ochrany osobných údajov', podmienky: 'Podmienky používania', cookies: 'Cookies a ukladanie v zariadení', licencie: 'O appke a licencie' };
const PR_SUHLAS_CHYBA = 'Bez súhlasu rodiča sa účet nedá vytvoriť.';
const Pravne = {
  zmaz: null, // obrazovka zmazania účtu: { odkial, pracuje, chyba }
  subor: null, // stiahnutie údajov: { pracuje } alebo { text }
  chyba: '', // chyba na obrazovke súhlasu
  odkazy: () => `<div class="zk-odkazy">${Object.entries(PR_TEXTY).filter(([k]) => k !== 'licencie').map(([k, n]) => `<button type="button" class="link" data-pr-text="${k}">${n}</button>`).join('')}</div>`,
  suhlasPole(chyba) {
    return `<div class="pole zk-suhlas${chyba ? ' zle' : ''}"><label class="zk-volba"><input type="checkbox" id="suhlas"${st.suhlas ? ' checked' : ''}${chyba ? ' aria-describedby="suhlas-chyba"' : ''}>
      <span>Som rodič alebo zákonný zástupca dieťaťa. Súhlasím s podmienkami používania a so spracúvaním údajov mojich detí podľa zásad ochrany osobných údajov.</span></label>
      ${chyba ? `<p class="chyba" id="suhlas-chyba" role="alert">${esc(chyba)}</p>` : ''}${this.odkazy()}</div>`;
  },
  // dva bloky v Nastaveniach panela rodiča
  panel() {
    const f = this.subor, sip = ikn('sipka', 'rd-sip'), C = window.Cloud, stat = !!(C && C.statPovolene && C.statPovolene());
    return `<section class="rd-blok"><h2 class="rd-h">Súkromie a údaje</h2>
      ${Object.entries(PR_TEXTY).map(([k, n]) => `<button class="rd-riadok" data-pr-text="${k}">${ikn('stit')}<span class="rd-t"><b>${n}</b></span>${sip}</button>`).join('')}
      ${f && f.text ? `<button class="rd-riadok" data-pr-uloz>${ikn('obalka')}<span class="rd-t"><b>Uložiť súbor s údajmi</b><small>Údaje sú pripravené</small></span>${sip}</button>`
        : `<button class="rd-riadok" data-pr-export${f && f.pracuje ? ' disabled' : ''}>${ikn('obalka')}<span class="rd-t"><b>${f && f.pracuje ? 'Pripravujú sa údaje…' : 'Stiahnuť moje údaje'}</b><small>Účet, deti, priatelia a správy v jednom súbore</small></span>${sip}</button>`}</section>
    <section class="rd-blok"><h2 class="rd-h">Nepovinné</h2>
      <div class="rd-riadok"><span class="rd-t"><b>Súhrn o používaní</b><small>Pomôže zlepšovať appku</small></span>${rdPrep(stat, 'data-pr-stat', 'Súhrn o používaní')}</div>
      <p class="rd-pozn">Ak ho zapnete, prevádzkovateľ dostane e-mail účtu, počty detí podľa veku, prebraté témy, hrané hry a dni používania. Bez mien detí a bez správ. Po vypnutí sa zmaže.</p></section>
    <section class="rd-blok rd-nebez"><h2 class="rd-h">Zmazať účet</h2>
      <p class="rd-pozn">Natrvalo zmaže účet, všetky deti, ich pokrok, priateľov a správy.</p>
      <div class="rd-vnutri rd-vpravo"><button class="rd-akc cerv" data-pr-zmazat>Zmazať účet a všetky údaje</button></div></section>`;
  },
  // text zásad alebo podmienok v okne nad appkou: berie sa z tej istej stránky, ktorá je verejná na webe; odkazy sa v okne menia na obyčajný text
  ukaz(k) {
    if (!PR_TEXTY[k]) return;
    const el = document.createElement('div');
    el.className = 'novinky zk-okno'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', PR_TEXTY[k]);
    el.innerHTML = `<div class="nov-karta zk-karta"><div class="zk-hlava"><b>${PR_TEXTY[k]}</b><button type="button" class="btn kruh dve" data-pr-zavri aria-label="Zavrieť">${ikn('zavriet')}</button></div><div class="zk-telo" tabindex="0"><p>Načítava sa…</p></div></div>`;
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-pr-zavri]')) el.remove(); });
    document.body.appendChild(el);
    const telo = () => el.querySelector('.zk-telo');
    fetch(k + '.html').then(r => r.ok ? r.text() : Promise.reject(r.status)).then(t => {
      const m = new DOMParser().parseFromString(t, 'text/html').querySelector('main');
      m.querySelectorAll('a').forEach(a => a.replaceWith(a.textContent));
      telo().innerHTML = m.innerHTML;
    }).catch(() => { telo().innerHTML = `<p>Text sa nepodarilo načítať. Skúste to, keď bude internet. Nájdete ho aj na adrese svet-za-3-minuty.web.app/${k}.html</p>`; });
  },
  // rodičovská brána (Apple 1.3): pred odkazom von, zdieľaním a neskôr pred nákupom. Po PIN-e sa akcia spustí ťuknutím, aby ju prehliadač nezablokoval.
  brana(akcia) {
    if (Rodic.jeOdomknute()) { akcia(); return; }
    if (!maRodica()) { toast('Toto môže urobiť len rodič. Skúste to, keď bude internet.'); return; }
    const el = document.createElement('div');
    el.className = 'novinky zk-okno'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Zavolaj rodiča');
    el.innerHTML = `<div class="nov-karta zk-karta zk-brana"><div class="zk-hlava"><b>Zavolaj rodiča</b><button type="button" class="btn kruh dve" data-pr-zavri aria-label="Zavrieť">${ikn('zavriet')}</button></div>
      <div class="zk-brana-telo"><p>Toto ide mimo appky. Rodič zadá svoj PIN.</p>
      <input id="pr-pin" class="input" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="PIN rodiča">
      <p class="chyba" role="alert" hidden></p><button type="button" class="btn wide" data-pr-over>Overiť PIN</button></div></div>`;
    let povolene = false, pracuje = false;
    el.addEventListener('click', async e => {
      e.stopPropagation();
      if (e.target.closest('[data-pr-zavri]')) { el.remove(); return; }
      if (e.target.closest('[data-pr-pokracuj]')) { if (povolene) { el.remove(); akcia(); } return; }
      if (!e.target.closest('[data-pr-over]') || pracuje) return;
      const pin = (el.querySelector('#pr-pin') || {}).value || '', ch = el.querySelector('.chyba');
      const zle = t => { ch.textContent = t; ch.hidden = false; Zvuk.play('bad'); };
      if (!/^\d{4}$/.test(pin)) { zle('PIN má mať 4 číslice.'); return; }
      pracuje = true;
      let r; try { r = await RodicBrana.skus(pin); } catch (x) { r = { ok: false }; }
      pracuje = false;
      if (r.ok) { povolene = true; Zvuk.play('ok'); el.querySelector('.zk-brana-telo').innerHTML = '<p>PIN sedí.</p><button type="button" class="btn wide" data-pr-pokracuj>Pokračovať</button>'; }
      else zle(r.cakaj ? `Príliš veľa omylov. Skúste to o ${r.cakaj} s.` : 'Zlý PIN.');
    });
    document.body.appendChild(el);
  },
  uloz() {
    const text = this.subor && this.subor.text; if (!text) return;
    const nazov = 'svetom-udaje-' + key(new Date()) + '.json';
    try {
      const f = new File([text], nazov, { type: 'application/json' });
      // na iPhone sa súbor uloží cez ponuku zdieľania; inde sa rovno stiahne
      if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer: coarse)').matches) { navigator.share({ files: [f] }).catch(() => {}); return; }
    } catch (e) { /* skúsime stiahnutie */ }
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.href = u; a.download = nazov; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 30000);
  },
  klik(b, d) {
    if (!Object.keys(d).some(k => /^pr[A-Z]/.test(k))) return false;
    const C = window.Cloud;
    if (d.prText) { Zvuk.play('tap'); this.ukaz(d.prText); }
    else if (!C) return true;
    // údaje a nastavenia v paneli len pre odomknutého rodiča (panel sa po 5 minútach sám zamkne)
    else if ((d.prStat !== undefined || d.prExport !== undefined || d.prUloz !== undefined) && !Rodic.jeOdomknute()) Rodic.chod('rodicPin');
    else if (d.prStat !== undefined) {
      const v = !C.statPovolene();
      C.statNastav(v).then(() => { Zvuk.play('tap'); toast(v ? 'Súhrn o používaní je zapnutý.' : 'Súhrn o používaní je vypnutý a zmazaný.'); if (st.faza === 'rodicNastavenia') renderTicho(); }, e => { Zvuk.play('bad'); toast(C.chybaText(e)); });
    }
    else if (d.prSuhlasim !== undefined) {
      if (!st.suhlas) { this.chyba = 'Najprv zaškrtnite súhlas.'; Zvuk.play('bad'); renderTicho(); return true; }
      this.chyba = ''; Zvuk.play('ok'); C.suhlasPotvrd();
    }
    else if (d.prOdhlas !== undefined) { Zvuk.play('whoosh'); C.akcia('odhlas', '', ''); }
    else if (d.prZmazat !== undefined) { Zvuk.play('tap'); this.zmaz = { odkial: st.faza === 'suhlas' ? 'suhlas' : 'rodicNastavenia', pracuje: false, chyba: '' }; Rodic.chod('rodicZmazat'); }
    else if (d.prZmazSpat !== undefined) {
      const z = this.zmaz; if (z && z.pracuje) return true;
      Zvuk.play('whoosh'); if (C.zmazRozrobene) { location.reload(); return true; } // po nedokončenom mazaní sa appka načíta nanovo
      Rodic.chod(z ? z.odkial : 'vyber');
    }
    else if (d.prZmazAno !== undefined) {
      const z = this.zmaz; if (!z || z.pracuje) return true;
      const heslo = (document.getElementById('pr-heslo') || {}).value || '';
      z.pracuje = true; z.chyba = ''; renderTicho();
      C.zmazUcet(heslo).catch(e => { z.pracuje = false; z.chyba = C.chybaText(e); Zvuk.play('bad'); if (st.faza === 'rodicZmazat') renderTicho(); });
    }
    else if (d.prExport !== undefined) {
      if (this.subor && this.subor.pracuje) return true;
      const s = this.subor = { pracuje: true }; renderTicho();
      const hotovo = (v, t) => { if (this.subor !== s) return; this.subor = v; if (t) toast(t); if (st.faza === 'rodicNastavenia') renderTicho(); };
      C.exportUdajov().then(text => hotovo({ text }), e => hotovo(null, 'Údaje sa nepodarilo pripraviť. ' + C.chybaText(e)));
    }
    else if (d.prUloz !== undefined) { Zvuk.play('tap'); this.uloz(); }
    return true;
  },
};
// súhlas rodiča po prihlásení (účet vytvorený cez Google zo stránky „Mám účet“ alebo účet spred tejto verzie)
brany.suhlas = () => `<div class="brana vstup">${vstupHlava(-1, 0, '')}<div class="vs-telo">
  ${vstupNadpis('Pre rodiča', 'Súhlas rodiča', 'Zavolaj rodiča. Appka potrebuje jeho súhlas, aby mohla ukladať údaje detí.')}
  ${Pravne.suhlasPole(Pravne.chyba)}
  <button type="button" class="btn wide" data-pr-suhlasim>Súhlasím a pokračovať</button>
  <button type="button" class="btn dve wide" data-pr-odhlas>Odhlásiť sa</button>
  <button type="button" class="link center" data-pr-zmazat>Nesúhlasím, zmazať účet</button></div></div>`;
brany.rodicZmazat = () => {
  const C = window.Cloud, u = C && C.pouzivatel, z = Pravne.zmaz || { pracuje: false, chyba: '' };
  const google = !!(u && u.providerData && u.providerData.some(x => x.providerId === 'google.com'));
  return `<div class="brana rd">${rodicHlava('data-pr-zmaz-spat', 'Zmazať účet')}<div class="rd-telo">
    <div><h1 class="rd-n">Zmazať účet a všetky údaje</h1><p class="rd-p">Zmaže sa to natrvalo a nedá sa to vrátiť.</p></div>
    <div class="rd-blok"><ul class="zk-zoznam"><li>účet rodiča <b>${esc(u && u.email || '')}</b></li><li>všetky deti, ich hviezdy, odznaky, misie, rekordy a dedinky</li><li>priatelia, žiadosti a správy, aj u priateľov</li><li>údaje uložené v tomto zariadení</li></ul></div>
    <div class="rd-blok rd-form">${google ? '<p class="rd-p">Pred zmazaním potvrdíte cez Google, že ste to vy.</p>' : '<div class="pole"><label class="vs-lbl" for="pr-heslo">Heslo účtu</label><input id="pr-heslo" class="input" type="password" autocomplete="current-password"></div>'}
      ${z.chyba ? `<p class="chyba" role="alert">${esc(z.chyba)}</p>` : ''}
      <button type="button" class="btn zle wide" data-pr-zmaz-ano${z.pracuje ? ' disabled' : ''}>${z.pracuje ? '<span class="koliesko"></span>Mažem účet…' : 'Natrvalo zmazať účet'}</button></div></div></div>`;
};
document.addEventListener('change', e => { if (e.target && e.target.id === 'suhlas') { st.suhlas = !!e.target.checked; Pravne.chyba = ''; } });
// každý odkaz mimo appky ide cez rodičovskú bránu (vlastná adresa appky nie je „von“)
document.addEventListener('click', e => {
  const a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('download')) return;
  let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
  // vlastná adresa appky prejde; všetko ostatné (iná stránka, mailto:, tel:, iná appka) ide cez bránu
  if (/^https?:$/.test(u.protocol) && (u.hostname === location.hostname || u.hostname === 'svet-za-3-minuty.web.app')) return;
  if (/^(javascript|data|blob):$/.test(u.protocol)) { e.preventDefault(); return; }
  e.preventDefault(); e.stopPropagation();
  Pravne.brana(() => { if (/^https?:$/.test(u.protocol)) window.open(u.href, '_blank', 'noopener'); else location.href = u.href; });
}, true);
// po zmazaní účtu sa stránka načíta nanovo a toto to potvrdí
if (S.get('ucet-zmazany', false)) { S.set('ucet-zmazany', false); setTimeout(() => toast('Účet a údaje sú zmazané.'), 1800); }

/* Priatelia (verzia 2.0): deti si posielajú len nálepky a hotové vety (rovnaký zoznam je vo firestore.rules) */
const VETY = {'ahoj': 'Ahoj!', 'ako': 'Ako sa máš?', 'super': 'Mám sa super!', 'grat': 'Gratulujem!', 'sisuper': 'Si super!', 'tema': 'Dnes mám hotovú tému!', 'odznak': 'Mám nový odznak!', 'seria': 'Moja séria rastie!', 'sutaz': 'Súťažíme tento týždeň?', 'dobiehaj': 'Dobiehaj ma!', 'ucit': 'Poďme sa učiť!', 'dakujem': 'Ďakujem!', 'haha': 'Ha-ha!', 'noc': 'Dobrú noc!', 'ano': 'Áno!', 'nie': 'Nie.'};
Object.assign(IK, {
  palec: IKS(`<path d="M14 22 H8 V42 H14Z" fill="#4C7DFF"/><path d="M14 22 L22 8 C24 4 30 5 29 11 L27 20 H38 C42 20 44 24 42 28 L38 40 C37 42 35 43 33 43 H14Z" fill="#FFD2B0"/><path d="M29 27 H38 M28 34 H36" fill="none" stroke-width="2"/>`),
  smiech: IKS(`<circle cx="24" cy="24" r="20" fill="#FFD23F"/><path d="M14 20 Q17 16 20 20 M28 20 Q31 16 34 20" fill="none"/><path d="M13 27 H35 C35 36 13 36 13 27Z" fill="#fff"/><path d="M19 33 C22 30 26 30 29 33" fill="#FF8FB1" stroke-width="2"/>`),
});
const NALEPKY = { sova: () => owl('cheer'), ohen: () => IK.ohen, hviezda: () => IK.hviezda, srdce: () => IK.srdce, pohar: () => IK.pohar, raketa: () => IK_KAT.vesmir, duha: () => IK.duha, koruna: () => IK.koruna,
  konfety: () => IK.konfety, palec: () => IK.palec, smiech: () => IK.smiech, diamant: () => IK.diamant, blesk: () => IK.blesk, mozog: () => IK.mozog, jednorozec: () => IK.jednorozec, kniha: () => IK.kniha };
const socC = () => window.Cloud && window.Cloud.soc;
const tyzKluc = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return key(d); };
const tyzBody = p => p && p.tyzKey === tyzKluc() ? Math.max(0, (p.body || 0) - (p.tyzStart || 0)) : 0;
const avatarMaly = a => postavicka({ ...AV_ZAKLAD, ...(a || {}) }); // a.x = oblečenie Svetom X (xAvP v 07x-znak.js)
const videlKluc = fid => 'soc-videl-' + st.dietaId + '-' + fid;
// „videné“ = čas poslednej správy od kamaráta (čas servera), nie hodiny zariadenia, ktoré môžu ísť zle
const oznacVidene = fid => { const So = socC(), m = So ? (So.spravy[fid] || []).filter(x => x.od === fid).map(x => x.kedy || 0) : []; const v = Math.max(S.get(videlKluc(fid), 0), ...m); S.set(videlKluc(fid), v); };
const neprecitane = fid => { const So = socC(), v = S.get(videlKluc(fid), 0); return So ? (So.spravy[fid] || []).filter(m => m.od === fid && m.kedy > v).length : 0; };
function socNove() { const So = socC(); if (!So || !So.zapnute) return 0; return So.ziadosti.length + Object.keys(So.priatelia).reduce((a, f) => a + neprecitane(f), 0); }
function socZnacka() { const b = document.getElementById('nav-priatelia'); if (b) b.classList.toggle('novinka', socNove() > 0); }
// strom priateľa: nová kresba stromu múdrosti podľa jeho série (stupeň aj plody)
const stromPriatela = n => { const i = stromStupen(n); return `<span class="strom-mini">${stromSvg({ stupen: i, plody: Math.min(n, STROM_STUPNE[i].plody), kos: 0, novy: -1, zem: 'tien' })}</span>`; };
const casSpravy = t => { const d = new Date(t), dnes = key(new Date()) === key(d); return (dnes ? '' : d.getDate() + '. ' + (d.getMonth() + 1) + '. ') + d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
// vlastné slová: len keď ich má zapnuté dieťa aj jeho priateľ (kontrolujú to aj pravidlá)
const socMozePisat = f => { const So = socC(), p = So && So.profily[f]; return !!(So && So.profil && So.profil.pisanie && p && p.pisanie); };
/* Filter pre voľné písanie (slovenčina, čeština): jednoduchý zoznam zjavných nadávok, aj keď sú písané s bodkami, číslami alebo opakovanými písmenami,
   a údaje, ktoré deti nemajú posielať (telefón, e-mail, odkaz). Nie je dokonalý: hlavná poistka je, že písanie zapína rodič a posledné správy vidí v prehľade. */
const NEVH_PREDPONY = ['kokot', 'kurv', 'jeb', 'pojeb', 'chuj', 'buzer', 'buzik', 'hovn', 'hovado', 'srack', 'debil', 'idiot', 'kreten', 'blbec', 'blbc', 'zmrd', 'dopic', 'zasran', 'cigan', 'hitl', 'zdochn', 'zomri', 'sprost', 'nigg'];
const NEVH_PRESNE = ['pica', 'pici', 'picu', 'pice', 'picovina', 'picoviny', 'kys', 'negr', 'negri', 'nazi', 'nazisti', 'nazista', 'curak', 'curaci', 'mrdat', 'mrdam', 'sex', 'sexy', 'porno'];
const NEVH_SLITE = ['kokot', 'kurva', 'jebat', 'jebem', 'pojeban', 'chuj', 'buzera', 'hovno', 'srack', 'debil', 'idiot', 'zmrd', 'dopic', 'zasran', 'nigger'];
function socKontrola(txt) {
  const t = String(txt || '').toLowerCase();
  if (/@|https?:|www\.|\.(sk|cz|com|net|org)\b/.test(t) || /\d{6,}/.test(t.replace(/[\s.\-/()]/g, ''))) return 'udaje';
  const n = t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5|\$/g, 's').replace(/7/g, 't').replace(/(.)\1+/g, '$1');
  const slova = n.split(/[^a-z]+/).filter(Boolean);
  if (slova.some(w => NEVH_PRESNE.includes(w) || NEVH_PREDPONY.some(p => w.startsWith(p)))) return 'slova';
  const slite = n.replace(/[^a-z]/g, '');
  return NEVH_SLITE.some(p => slite.includes(p)) ? 'slova' : '';
}
const socZablokovane = (pid, txt) => { const k = 'soc-zablok-' + pid, v = S.get(k, []); v.push({ k: Date.now(), t: String(txt).slice(0, 200) }); S.set(k, v.slice(-10)); };
// nevhodná prijatá správa je skrytá rovnako v rozhovore, v zozname aj v bubline hore
const skrytaSprava = (x, moja) => !moja && x.x && socKontrola(x.x) === 'slova' ? 'Správa je skrytá, lebo obsahuje nevhodné slová.' : '';
const spravaObsah = (x, moja) => x.t ? (t => t ? `<span class="msg-tema"><span class="msg-tema-obr">${svg(t)}</span><small>${moja ? 'Poslal si tému' : 'Mám hotovú tému'}</small><b>${esc(t.t)}</b><span class="msg-hv">${[0, 1, 2].map(i => STAR(i < (x.h || 0) ? 'var(--sun)' : 'var(--sand)')).join('')}</span>${moja ? '' : `<button class="btn mud" data-start="${t.id}">Skúsiť tiež</button>`}</span>` : '')(byId(x.t))
  : x.n ? `<span class="msg-nal">${NALEPKY[x.n] ? NALEPKY[x.n]() : ''}</span>` : (x.x ? (skrytaSprava(x, moja) ? `<span class="msg-t msg-x"><i>${skrytaSprava(x, moja)}</i></span>` : `<span class="msg-t msg-x">${esc(x.x)}</span>`) : `<span class="msg-t">${esc(VETY[x.k] || '')}</span>`);
/* 5.0: vzhľad Priateľov (logika a údaje sú rovnaké ako v 4.9). Každý priateľ má podklad postavičky v inej farbe podľa svojho id. */
const PR_FARBY = ['sky', 'sun', 'leaf', 'violet', 'teal', 'coral'];
const prFarba = id => { let h = 0; for (const c of String(id || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'var(--' + PR_FARBY[h % PR_FARBY.length] + '-l)'; };
const prAv = (a, id, tr = '') => `<span class="pr-av${tr ? ' ' + tr : ''}" style="--c:${prFarba(id)}">${avatarMaly(a)}</span>`;
const prPl = (n, a, b, c) => n === 1 ? a : n >= 2 && n <= 4 ? b : c;
const prBody = n => n + ' ' + prPl(n, 'hviezda', 'hviezdy', 'hviezd');
const prHlava = n => `<div class="pr-hl"><h1 class="n0">Priatelia</h1><span class="dz-miesto dz-m-pr" data-miesto="priatelia-hore" data-vyraz="radost"></span>${n ? `<span class="st cis" aria-label="Počet priateľov: ${n}">${ikn('priatelia')}${n}</span>` : ''}</div>`;
function chatHtml(fid) {
  const So = socC(), m = (So && So.spravy[fid]) || [], p = So && So.profily[fid];
  if (!m.length) return `<div class="dm-prazdny">${prAv(xAvP(p), fid, 'velky')}<b>${xMenoP(p)}</b><div class="odkaz">Pošli prvú nálepku alebo vetu. Sú dole.</div><span class="dm-dole">${ikn('dole')}</span></div>`;
  return m.map((x, i) => {
    const moja = x.od === So.pid, dalsia = m[i + 1], posledna = !dalsia || dalsia.od !== x.od, cas = i === 0 || x.kedy - m[i - 1].kedy > 30 * 60000;
    return `${cas ? `<div class="dm-cas">${casSpravy(x.kedy)}</div>` : ''}<div class="msg${moja ? ' moja' : ''}${x.n || x.t ? ' msg-nalepka' : ''}${posledna ? ' posl' : ''}${x.r ? ' srdce' : ''}"${moja ? '' : ` data-soc-msg="${esc(x.id)}"`}>
      ${!moja ? `<span class="msg-av" style="--c:${prFarba(fid)}">${posledna ? avatarMaly(xAvP(p)) : ''}</span>` : ''}<span class="msg-obal">${spravaObsah(x, moja)}${x.r ? `<i class="msg-r">${IK.srdce}</i>` : ''}</span></div>`;
  }).join('') + (vid => vid ? `<div class="dm-videne">${ikn('check')}Videné</div>` : '')((ja => ja && (So.citane[fid] || 0) >= ja.kedy && m[m.length - 1] === ja)(m.filter(x => x.od === So.pid).slice(-1)[0]));
}
// pole na vlastné slová; keď sa vypli počas písania alebo správa neprešla, je na jeho mieste krátke vysvetlenie (do zatvorenia appky)
const dmText = f => socMozePisat(f) ? '<form class="dm-text" data-soc-text-form><input id="soc-text" class="search bez-lupy" maxlength="200" placeholder="Napíš správu…" autocomplete="off" aria-label="Správa"><button class="btn" type="submit">Poslať</button></form>'
  : st.socVyp === f ? `<p class="dm-vyp">${ikn('bublina')}<span>Vlastné slová sú teraz vypnuté. Pošli nálepku, tému alebo vetu.</span></p>` : '';
// otvorený rozhovor: pole sa objaví alebo zmizne hneď, ako to rodič zmení
function socPole() {
  const pata = document.querySelector('.dm-pisanie'); if (!pata) return;
  const pole = pata.querySelector('.dm-text'), moze = socMozePisat(st.priatel);
  if (pole && !moze) { st.socVyp = st.priatel; toast('Vlastné slová sú teraz vypnuté.'); }
  const html = dmText(st.priatel), bolo = pole || pata.querySelector('.dm-vyp');
  if (!!pole === moze && (pole || !!bolo === !!html)) return; // nič sa nezmenilo, rozpísaný text ostane
  if (bolo) bolo.remove();
  pata.querySelector('.dm-vety').insertAdjacentHTML('beforebegin', html);
}
// cloud vlastný text odmietol: čo povedať dieťaťu
function socTextNeodisiel(f, vypnute) {
  if (vypnute) st.socVyp = f;
  return vypnute ? 'Správa sa neposlala. Vlastné slová sú teraz vypnuté.' : 'Správa sa neposlala.';
}
// náhľad poslednej správy v zozname rozhovorov
function nahladSpravy(f) {
  const So = socC(), m = (So.spravy[f] || []).slice(-1)[0];
  if (!m) return '<small class="muted">Napíš prvú správu</small>';
  return `<small>${m.od === So.pid ? 'Ty: ' : ''}${m.t ? `${ikn('temy')} téma: ${esc((byId(m.t) || {}).t || '')}` : m.n ? `${NALEPKY[m.n] ? ii(NALEPKY[m.n]()) : ''} nálepka` : m.x ? (skrytaSprava(m, m.od === So.pid) ? 'Skrytá správa' : esc(m.x.slice(0, 40))) : esc(VETY[m.k] || '')} · ${casSpravy(m.kedy)}</small>`;
}
// rebríček: stupne víťazov pre prvých troch (koruna len pre prvé miesto), ostatní v riadkoch pod nimi
function rebricekHtml() {
  const So = socC(), ja = { pid: So.pid, meno: st.meno || 'Ty', avatar: st.avatar, b: tyzBody(So.profil && { ...So.profil, body: st.body }), s: seria(), ja: true, x: So.profil && So.profil.x };
  const z = [ja, ...Object.keys(So.priatelia).map(f => So.profily[f] && { pid: f, meno: So.profily[f].meno, avatar: So.profily[f].avatar, b: tyzBody(So.profily[f]), s: So.profily[f].seria || 0, x: So.profily[f].x }).filter(Boolean)]
    .sort((a, b) => b.b - a.b || b.s - a.s);
  const den = new Date().getDay(), konci = den === 0 ? 'končí dnes' : den === 6 ? 'končí zajtra' : 'končí v nedeľu';
  const hl = `<div class="pr-nh"><h2 class="n1">Tento týždeň</h2><span class="st">${ikn('kalendar')}${konci}</span></div>`;
  if (z.length < 2) return `${hl}<div class="pr-prazdne">${prMudra('zvedava', 'Rebríček je zatiaľ len tvoj. Pridaj si priateľov a súťažte, kto získa za týždeň viac hviezd.')}
    <button class="btn wide" data-soc-tab="pridat">${ikn('plus')}Pridať priateľa</button></div>`;
  const VYS = [118, 92, 80], FAR = ['var(--sun)', 'var(--sky-l)', 'var(--coral-l)'];
  const stup = (x, i) => `<div class="pr-stup${i === 0 ? ' prvy' : ''}${x.ja ? ' ja' : ''}" style="--h:${VYS[i]}px;--c:${FAR[i]};--i:${i}">
      ${i === 0 ? `<span class="pr-koruna">${ikn('koruna')}</span>` : ''}${prAv(xAvP(x), x.pid)}${x.ja ? '<span class="pr-ty">Ty</span>' : ''}<b>${xMenoP(x)}</b>
      <div class="pr-blok"><span class="pr-miesto">${i + 1}</span><span class="st cis">${ikn('hviezda')}${x.b}</span></div></div>`;
  const top = z.slice(0, 3), poradie = top.length === 3 ? [1, 0, 2] : [1, 0];
  const ostatni = z.slice(3), moje = z.findIndex(x => x.ja), pred = z[moje - 1];
  const chyba = pred ? Math.max(1, pred.b - ja.b + (pred.s > ja.s ? 1 : 0)) : 0;
  const povz = moje === 0 ? (ja.b > 0 ? 'Si na prvom mieste. Len tak ďalej.' : 'Nový týždeň sa začal. Kto prvý preberie tému, bude na vrchu!')
    : `Na ${moje === 1 ? 'prvé' : moje + '.'} miesto ti ${prPl(chyba, 'chýba', 'chýbajú', 'chýba')} ${prBody(chyba)}. Zvládneš to!`;
  return `${hl}<div class="pr-podium-o"><div class="pr-podium${top.length === 2 ? ' dvaja' : ''}">${poradie.map(i => stup(top[i], i)).join('')}</div>
    ${ostatni.length ? `<div class="pr-reb" role="table" aria-label="Ďalšie miesta"><div class="pr-r hlav" role="row"><span></span><span></span><span></span><span role="columnheader">séria</span><span role="columnheader">hviezdy</span></div>
      ${ostatni.map((x, i) => `<div class="pr-r${x.ja ? ' ja' : ''}" role="row"><span class="pr-por">${i + 4}</span>${prAv(xAvP(x), x.pid)}<b>${xMenoP(x)}${x.ja ? ' <span class="pr-ty">Ty</span>' : ''}</b>
        <span class="pr-cs">${ikn('plamen')}${x.s}</span><span class="pr-cs">${ikn('hviezda')}${x.b}</span></div>`).join('')}</div>` : '<div class="pr-zem"></div>'}</div>
    ${prMudra(moje === 0 ? 'radost' : 'povzbudenie', povz)}
    <p class="pr-mala">Hviezdy za tento týždeň. V pondelok sa začína odznova.</p>`;
}
const prMudra = (vyraz, text) => `<div class="pr-povz"><span class="pr-m dz-miesto" data-miesto="priatelia" data-prio="1" data-vyraz="${vyraz}"></span><div class="odkaz">${text}</div></div>`;
Object.assign(views, {
  priatelia() {
    const So = socC();
    if (!So || !So.nacitane) return `<div class="pr pr-nacitava" aria-busy="true"><div class="pr-vrch">${prHlava(0)}</div>
      <div class="pr-kostra">${'<span></span>'.repeat(3)}</div><p class="pr-mala">Načítavam priateľov…</p><p class="pr-mala pr-neskoro">Trvá to dlhšie. Možno si bez internetu, skús to neskôr.</p></div>`;
    if (!So.zapnute) return `<div class="pr"><div class="pr-vrch">${prHlava(0)}</div>
      <section class="karta soc-intro"><span class="zal" style="--c:var(--sun)">${ikn('stit')}Pre rodiča</span>${prMudra('ahoj', 'Tu si budeš s kamarátmi posielať nálepky a vety.')}
        ${maRodica() ? `<p><b>Priateľov zapína rodič.</b> Popros ho, nech zadá PIN.</p><button class="btn wide cta" data-soc-rodic>${ikn('kluc')}Zapnúť s rodičom</button>` : '<p><b>Priateľov zapína rodič.</b> Najprv si vytvorí účet rodiča.</p><button class="btn wide cta" data-rodic-novy>Vytvoriť účet rodiča</button>'}
        <details class="soc-viac"><summary>Čo má rodič vedieť${ikn('dole')}</summary><p>Priatelia si posielajú nálepky, témy a hotové vety. Vlastné slová si píšu, len keď to zapnú rodičia oboch detí. Vidia postavičku, meno, sériu, hviezdy, témy a odznaky, nikdy e-mail, vek ani fotku.</p>
        <p>Priateľa pridá dieťa len jeho kódom a druhý musí súhlasiť; deti sa nedajú vyhľadať. Rodič priateľov aj správy vidí a môže ich vypnúť.</p></details></section></div>`;
    const tab = st.socTab || 'spravy', caka = S.get('soc-caka-' + So.pid, []);
    const posl = f => ((So.spravy[f] || []).slice(-1)[0] || {}).kedy || 0;
    const priatelia = Object.keys(So.priatelia).filter(f => So.profily[f]).sort((a, b) => posl(b) - posl(a) || So.profily[a].meno.localeCompare(So.profily[b].meno));
    const taby = [['spravy', 'Správy', socNove(), 'bublina'], ['rebricek', 'Rebríček', 0, 'pohar'], ['pridat', 'Pridať', 0, 'plus']];
    let telo = '';
    if (tab === 'spravy') telo = `${So.ziadosti.map(z => `<div class="karta pr-ziadost"><span class="zal" style="--c:var(--coral)">Nová žiadosť</span>${prAv(z.avatar, z.id)}<b>${esc(z.meno)} sa chce s tebou kamarátiť</b>
        <div class="pr-tl"><button class="btn maly ok" data-soc-prijmi="${z.id}">${ikn('check')}Prijať</button><button class="btn maly dve" data-soc-odmietni="${z.id}">Nie</button></div></div>`).join('')}
      ${priatelia.length ? `<div class="pr-konv">${priatelia.map((f, i) => { const n = neprecitane(f); return `<button class="pr-k${n ? ' nova' : ''}" data-soc-otvor="${f}" style="--i:${i}">${prAv(xAvP(So.profily[f]), f)}
        <span class="odkaz"><b>${xMenoP(So.profily[f])}</b>${nahladSpravy(f)}</span>${n ? `<i class="pr-poc" aria-label="Nové správy: ${n}">${n}</i>` : ''}</button>`; }).join('')}</div>`
        : So.ziadosti.length ? '' : `<div class="pr-prazdne"><div class="pr-kruhy" aria-hidden="true"><span>?</span><span>${ikn('plus')}</span><span>?</span></div>${prMudra('zvedava', 'Zatiaľ tu nikto nie je. Pošli kamarátovi svoj kód a budete si posielať nálepky!')}
          <button class="btn wide" data-soc-tab="pridat">${ikn('plus')}Pridať priateľa</button></div>`}`;
    else if (tab === 'rebricek') telo = rebricekHtml();
    else { if (So.overCaka) So.overCaka(); telo = `<div class="listok soc-kod"><div class="pr-kod-h"><span class="dop">Môj kód priateľa</span><b class="kod">${esc(So.profil.kod)}</b><p>Povedz ho kamarátovi alebo mu ho pošli. S kódom ti pošle žiadosť.</p></div>
        <div class="perf"></div><div class="pr-kod-d"><button class="btn maly dve wide" data-soc-zdielaj>${ikn('obalka')}Poslať môj kód</button></div></div>
      <section class="karta soc-pridaj"><span class="zal" style="--c:var(--teal)">Mám kód kamaráta</span><label class="pr-mala" for="soc-kod">Napíš jeho kód a pošli mu žiadosť.</label>
        <div class="soc-riadok"><input id="soc-kod" class="search bez-lupy kod-vstup" placeholder="SOVA-K7M2" maxlength="24" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Kód priateľa"><button class="btn" data-soc-pridaj>Pridať</button></div>
        ${caka.length ? `<div class="pr-caka"><span class="pr-mala">Čaká sa, kým prijme:</span>${caka.map(x => `<span class="st">${ikn('kalendar')}${esc(x.meno)}</span>`).join('')}</div>` : ''}</section>
      <p class="pr-mala pr-bezp">${ikn('stit')}Kód dávaj len kamarátom, ktorých naozaj poznáš.</p>`; }
    return `<div class="pr pr-${tab}"><div class="pr-vrch">${prHlava(priatelia.length)}
      <div class="pr-taby">${taby.map(([id, n, poc, ik]) => `<button data-soc-tab="${id}" aria-pressed="${tab === id}">${ikn(ik)}<span>${n}</span>${poc ? `<i class="pr-poc" aria-label="Nové: ${poc}">${poc}</i>` : ''}</button>`).join('')}</div></div>${telo}</div>`;
  },
  priatel() {
    const So = socC(), f = st.priatel, p = So && So.profily[f];
    return `<div class="dm"><header class="dm-hlava"><button class="btn kruh dve dm-spat" data-go="priatelia" aria-label="Späť na správy">${ikn('spat')}</button>
      ${p ? `<button class="dm-kto" data-soc-profil="${f}">${prAv(xAvP(p), f)}<span class="dm-meno"><b>${xMenoP(p)}</b><span class="dm-staty"><span>${ikn('plamen')}${p.seria || 0}</span><span>${ikn('hviezda')}${p.body || 0}</span></span></span><span class="dm-profil">Profil${ikn('sipka')}</span></button>` : '<b class="dm-nacit">Načítava sa…</b>'}</header>
      <div class="dm-chat" id="chat">${p ? chatHtml(f) : '<div class="pr-kostra dm-kostra"><span></span><span></span><span></span></div>'}</div>
      <footer class="dm-pisanie">${st.socTemy ? `<div class="dm-temy">${st.done.slice(-12).reverse().map(byId).filter(Boolean).map(t => `<button class="dm-tema" data-soc-tema="${t.id}"><span>${svg(t)}</span><small>${esc(t.t)}</small></button>`).join('') || '<small class="pr-mala">Najprv preber nejakú tému.</small>'}</div>` : ''}
        <div class="dm-nalepky"><button class="nal dm-temy-btn${st.socTemy ? ' on' : ''}" data-soc-temy aria-label="Poslať tému" aria-pressed="${!!st.socTemy}">${ikn('temy')}</button>${Object.keys(NALEPKY).map(k => `<button class="nal" data-soc-nal="${k}" aria-label="Poslať nálepku">${NALEPKY[k]()}</button>`).join('')}</div>
        ${dmText(f)}
        <div class="dm-vety">${Object.entries(VETY).map(([k, t]) => `<button class="veta" data-soc-veta="${k}">${esc(t)}</button>`).join('')}</div></footer></div>`;
  },
  priatelProfil() {
    const So = socC(), f = st.priatel, p = So && So.profily[f];
    if (!p) return `<div class="pr pr-profil"><div class="pr-vrch"><div class="pr-hl"><button class="btn kruh dve" data-go="priatelia" aria-label="Späť">${ikn('spat')}</button></div></div><div class="pr-kostra"><span></span><span></span></div><p class="pr-mala">Načítava sa…</p></div>`;
    const odz = (p.posledne || []).map(id => ODZNAKY.find(o => o.id === id)).filter(Boolean);
    const sr = p.seria || 0, bo = p.body || 0, te = p.temy || 0, od = p.odznaky || 0;
    const stat = (ik, c, n, t) => `<div class="pr-stat" style="--c:var(--${c}-l)"><span class="ikb">${ikn(ik)}</span><b class="cis">${n}</b><small>${t}</small></div>`;
    return `<div class="pr pr-profil"><div class="pr-vrch"><div class="pr-hl"><button class="btn kruh dve" data-soc-otvor="${f}" aria-label="Späť na rozhovor">${ikn('spat')}</button></div>
        <div class="pr-ja">${prAv(xAvP(p), f, 'velky')}<h1 class="n0">${xMenoP(p)}</h1>${sr > 0 ? `<span class="st" style="--c:var(--sun)">${ikn('plamen')}séria ${sr} ${dni(sr)}</span>` : ''}</div></div>
      <div class="pr-staty">${stat('plamen', 'coral', sr, dni(sr) + ' po sebe')}${stat('hviezda', 'sun', bo, prPl(bo, 'hviezda', 'hviezdy', 'hviezd'))}${stat('temy', 'sky', te, prPl(te, 'téma', 'témy', 'tém'))}${stat('odznak', 'violet', od, prPl(od, 'odznak', 'odznaky', 'odznakov'))}</div>
      <section class="karta pr-strom"><span class="zal" style="--c:var(--teal)">${ikn('strom')}Strom múdrosti</span>${stromPriatela(sr)}<p class="pr-mala">Plod za každý deň série</p></section>
      ${odz.length ? `<section class="karta pr-odz"><span class="zal" style="--c:var(--sun)">${ikn('odznak')}Posledné odznaky</span><div class="posledne">${odz.map(o => `<span class="medaila mala" title="${esc(o.n)}">${ikOdznaku(o)}</span>`).join('')}</div></section>` : ''}
      <button class="btn wide cta" data-soc-otvor="${f}">${ikn('bublina')}Napísať správu</button>
      <button class="btn dve wide soc-odober" data-soc-odober="${f}">${ikn('kos')}Odstrániť ${esc(p.meno)} z priateľov</button></div>`;
  },
});
// zmena z cloudu (nová správa, žiadosť, pokrok priateľa): prekresliť bez straty rozpísaného kódu
function socZmena() {
  socZnacka();
  if (st.faza === 'rodicDieta') { renderTicho(); return; } // detail dieťaťa v paneli rodiča
  if (st.faza !== 'appka' || st.flow || st.hra || st.auto) return;
  if (st.view === 'priatel') {
    const ch = document.getElementById('chat'), So = socC();
    if (ch && So && So.profily[st.priatel] && document.querySelector('.dm-kto')) {
      const dole = ch.scrollHeight - ch.scrollTop - ch.clientHeight < 80;
      const t = document.createElement('div'); t.innerHTML = chatHtml(st.priatel); morph(ch, t, true); // pribudne len nová bublina, ostatné ostanú a neprehrajú animáciu
      socPole();
      if (dole) ch.scrollTop = ch.scrollHeight;
      oznacVidene(st.priatel); socZnacka(); if (So.precitaj) So.precitaj(st.priatel);
    } else { render(); main.classList.remove('anim'); }
  } else if (st.view === 'priatelia' || st.view === 'priatelProfil') {
    render(true); // tiché prekreslenie: pole s kódom, scroll aj fokus ostanú, nezmenené karty sa nehýbu
  }
}
let socPosledna = 0, socTap = {}, socOznCas = 0;
// nová správa, kým je dieťa inde v appke: bublina hore (ťuknutím otvorí rozhovor)
function socNovaSprava(f) {
  if (st.faza !== 'appka' || st.flow || st.hra || st.auto || Sprievodca.el || (st.view === 'priatel' && st.priatel === f)) return;
  const So = socC(), p = So && So.profily[f];
  if (!p) return;
  if (Date.now() - socOznCas > 1500) { Zvuk.play('heart'); vibruj([30, 40, 30]); } // viac správ naraz = jeden zvuk
  socOznCas = Date.now();
  document.querySelectorAll('.soc-ozn').forEach(x => x.remove());
  const el = document.createElement('button');
  el.className = 'soc-ozn'; el.dataset.socOtvor = f;
  el.innerHTML = `<span class="soc-av">${avatarMaly(xAvP(p))}</span><span><b>${xMenoP(p)}</b>${nahladSpravy(f)}</span>`;
  document.body.appendChild(el);
  setTimeout(() => { el.classList.add('pryc'); setTimeout(() => el.remove(), 400); }, 4500);
}
function socAkcia(sl, ok, zle) { sl.then(x => { if (ok) ok(x); }, e => { Zvuk.play('bad'); toast(typeof e === 'string' ? e : 'Nepodarilo sa. Skúste to, keď bude internet.'); if (zle) zle(e); }); }

const TEMY_OTV = new Set(); // 5.8.4: predvolene nič nie je rozbalené
document.addEventListener('toggle', e => {
  const d = e.target;
  if (!d.matches || !d.matches('details.dz-akord')) return;
  if (d.open) TEMY_OTV.add(d.dataset.akord); else TEMY_OTV.delete(d.dataset.akord);
  if (d.open && window.Zvuk) Zvuk.play('karta');
  // témy zatvorenej oblasti sa nekreslia (rýchlejšie otvorenie Tém); po otvorení sa doplnia
  if (d.open && !d.querySelector('.row')) fillTemy();
}, true);
const rowPostupne = t => row(t, true);
function fillTemy() {
  const f = document.getElementById('filtre'), z = document.getElementById('zoznam');
  const kk = kats(), q = bez(st.q.trim()), g = q || st.kat === 'fav' ? null : SKUPINY.find(x => x.id === st.skupina);
  const chip = k => `<button class="chip" data-kat="${k.id}" aria-pressed="${st.kat === k.id}">${k.ikona || ''}${k.nazov}</button>`;
  // 5.2: oblasti sú v Témach len raz (rozbaľovací zoznam nižšie); vybraná oblasť (z Objavuj) má štítok na návrat ku všetkým
  const hf = `<div class="chips">${g ? `<button class="chip" data-skupina="${g.id}" aria-pressed="false">${ikn('spat')}Všetky oblasti</button>` + [{ id: '', nazov: g.nazov, ikona: ikn(SK_IKN[g.id] || 'kompas') }, ...g.kat.map(id => kk.find(k => k.id === id)).filter(Boolean)].map(chip).join('') : ''}${chip({ id: 'fav', nazov: 'Uložené', ikona: ikn('srdce') })}</div>`;
  const post = x => { const k = x.kat.map(id => kk.find(y => y.id === id)).filter(Boolean), n = k.reduce((a, y) => a + y.n, 0), h = k.reduce((a, y) => a + y.hotovo, 0); return { n, h }; };
  if (f._h !== hf) { f.innerHTML = hf; f._h = hf; } // nezmenený zoznam sa neprekreslí (nebliká, ostane scroll)
  const poradie = SKUPINY.flatMap(x => x.kat);
  const list = TV().sort((a, b) => poradie.indexOf(a.k) - poradie.indexOf(b.k))
    .filter(t => q ? bez(t.t + ' ' + t.m).includes(q) : st.kat === 'fav' ? st.fav.includes(t.id) : st.kat ? t.k === st.kat : !g || g.kat.includes(t.k));
  // 5.2 dizajn: bez hľadania a bez vybranej oblasti sú oblasti rozbaľovacie (otvorené si pamätá TEMY_OTV)
  const akord = !q && !g && st.kat !== 'fav';
  const html = akord ? SKUPINY.map(x => (tt => tt.length ? `<details class="dz-akord" data-akord="${x.id}" style="--c:${skFarba(x.id)};--cd:${skFarba(x.id, '-d')}"${TEMY_OTV.has(x.id) ? ' open' : ''}>
      <summary class="dz-akord-h"><span class="ikb">${ikn(SK_IKN[x.id] || 'kompas')}</span><span class="dz-akord-t"><b>${x.nazov}</b>${(p => `<span class="pruh"><i style="width:${p.n ? Math.round(p.h / p.n * 100) : 0}%"></i></span><small class="cis">${p.h} z ${p.n} tém</small>`)(post(x))}</span>${ikn('dole', 'dz-sip')}</summary>
      <div class="dz-mriezka">${TEMY_OTV.has(x.id) ? tt.map(rowPostupne).join('') : ''}</div></details>` : '')(list.filter(t => x.kat.includes(t.k)))).join('')
    : q || !g ? (st.kat === 'fav' && !q ? list.map(rowPostupne).join('')
    : SKUPINY.map(x => (tt => tt.length ? `<h2 class="n1 skup-h"><span class="ikb" style="background:${skFarba(x.id)}">${ikn(SK_IKN[x.id] || 'kompas')}</span>${x.nazov}<small class="cis">${tt.length}</small></h2>${tt.map(rowPostupne).join('')}` : '')(list.filter(t => x.kat.includes(t.k)))).join(''))
    : list.map(rowPostupne).join('');
  const hz = html || `<div class="empty">${owl('oops')}<span>${st.kat === 'fav' ? 'Zatiaľ nič uložené.' : 'Takú tému zatiaľ nemáme.'}</span></div>`;
  if (z._h !== hz) { z.innerHTML = hz; z._h = hz; doplnObrazky(z); }
}
// 5.17: obrázky, ktoré vidno (a kúsok okolo), sa doplnia hneď, ostatné v najbližších snímkach od najbližších. Pri posúvaní zdržiavalo
// prvé odkrytie karty (štýl a rozloženie zložitej kresby), preto sa potom každá karta dopočíta vopred; kým sa dieťa posúva, len blízke.
let posunKedy = -1e4;
document.addEventListener('scroll', () => { posunKedy = performance.now(); }, { capture: true, passive: true });
const vPokoji = () => performance.now() - posunKedy > 150;
function doplnObrazky(z) {
  const napln = o => { const t = byId(o.dataset.obr); o.removeAttribute('data-obr'); if (t) o.innerHTML = svg(t); };
  const dopocitaj = o => { const s = o.firstElementChild; if (s) s.getBoundingClientRect(); }; // mimo obrazovky ho prehliadač inak počíta až pri odkrytí
  const odObrazovky = o => { const r = o.parentNode.getBoundingClientRect(); /* karta, nie náhľad: ten by donútil spočítať vnútro všetkých kariet */ return r.height ? Math.max(0, r.top - innerHeight, -r.bottom) : 1e6; };
  let prazdne = [...z.querySelectorAll('.thumb[data-obr]')], caka = [...prazdne];
  // spracuje zoznam od najbližších: do vzdialenosti hned vždy, ďalej najviac ms a len do vzdialenosti kam; vráti, čo ostalo
  const rob = (co, zoznam, hned, ms, kam) => {
    const od = performance.now(), v = zoznam.map(o => [odObrazovky(o), o]).sort((x, y) => x[0] - y[0]); let i = 0;
    while (i < v.length && v[i][0] <= kam && (v[i][0] <= hned || performance.now() - od < ms)) co(v[i++][1]);
    return v.slice(i).map(x => x[1]);
  };
  const dalej = () => {
    if (!z.isConnected || !caka.length || !caka[0].isConnected) return;
    if (vPokoji()) { // karta sa vyplní a hneď aj dopočíta, po častiach, aby sa otvorenie nezaseklo
      caka = rob(o => { if (o.dataset.obr) napln(o); dopocitaj(o); }, caka, -1, 8, 1e9);
      prazdne = rob(napln, prazdne.filter(o => o.dataset.obr), 40, 0, 40);
    } else if (prazdne.length) prazdne = rob(napln, prazdne, innerHeight / 3, 5, 1e9); // posúva sa: hlavne nič prázdne
    else caka = rob(dopocitaj, caka, -1, 6, innerHeight / 2);
    requestAnimationFrame(dalej);
  };
  prazdne = rob(napln, prazdne, 40, 0, 40);
  requestAnimationFrame(dalej);
}
// kresby sa poskladajú vopred po jednej, keď prehliadač nič nerobí (bez stránky, len text do pamäte), aby Témy otvorilo hneď
function poskladajVopred(i = 0) {
  if (i >= T.length) return;
  const dalej = window.requestIdleCallback ? f => requestIdleCallback(f) : f => setTimeout(f, 60);
  dalej(() => { if (vPokoji() && !document.hidden) { try { svg(T[i]); } catch (e) { /* chybná kresba sa ukáže až v zozname */ } i++; setTimeout(poskladajVopred, 0, i); } else setTimeout(poskladajVopred, 400, i); });
}
addEventListener('load', () => setTimeout(poskladajVopred, 2500));


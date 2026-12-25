/* Prehľad pre rodiča: čo dieťa prebralo tento týždeň a v ktorých otázkach chybovalo */
function zapisChybu(k, ok) {
  const t = k && byId(k.tid);
  if (!t) return;
  const i = t.z.indexOf(k.q.povodna || k.q), kl = t.id + ':' + i, bola = st.chyby.includes(kl);
  if (i < 0) return; // otázky z Výzvy nie sú v téme
  if (ok && bola) st.chyby = st.chyby.filter(x => x !== kl);
  else if (!ok && !bola) st.chyby = [...st.chyby, kl].slice(-60);
  else return;
  S.set('chyby', st.chyby);
}
function zapisPrebrate(id) { st.kedy = { ...st.kedy, [id]: key(new Date()) }; S.set('kedy', st.kedy); }
// 5.0: prehľad je v pokojných blokoch rodičovskej časti (.rd-blok), prepínače namiesto tlačidiel Zapnúť a Vypnúť
const rdPrep = (zap, attr, popis) => `<button type="button" class="rd-prep" aria-pressed="${zap}" aria-label="${popis}" ${attr}><i></i></button>`;
function prehladHnitia(d = st) {
  const id = d.id || d.dietaId, zap = hnitieZapnute(id), cloud = !!(window.Cloud && window.Cloud.rodic && window.Cloud.rodic.profil);
  // koľko dní dieťa vynechalo (po dvoch sa strom začne vädnúť), rovnako ako hnitieDni a bodyUbudlo pre aktívne dieťa
  const body = d.body || 0, posl = [...(d.dni || [])].sort().pop();
  const vyn = !posl ? 0 : (() => { const [y, m, dd] = posl.split('-').map(Number), n = new Date(); return Math.max(0, Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(y, m - 1, dd)) / 864e5)); })();
  const nn = zap ? Math.max(0, vyn - 2) : 0, hn = nn >= 6 ? 3 : nn >= 3 ? 2 : nn >= 1 ? 1 : 0, u = nn ? Math.min(Math.floor(body * .4), nn * Math.max(3, Math.ceil(body * .02))) : 0;
  return `<section class="rd-blok"><h2 class="rd-h">Strom múdrosti</h2>
    <div class="rd-riadok">${ikn('strom')}<span class="rd-t"><b>Vädnutie stromu</b><small>${!zap ? 'Teraz je to vypnuté, strom nevädne.' : hn ? `Teraz: ${HN_TEXT[hn].n.toLowerCase()}, ${u} ${u === 1 ? 'hviezdička spí' : u >= 2 && u <= 4 ? 'hviezdičky spia' : 'hviezdičiek spí'}.` : 'Teraz je strom v poriadku.'}</small></span>
      ${rdPrep(zap, cloud ? `data-rp-hnitie="${esc(id)}"` : 'data-hnitie-prepni', 'Vädnutie stromu')}</div>
    <p class="rd-pozn">Po dvoch vynechaných dňoch strom vädne: hviezdičiek na odomykanie hier ubudne (najviac o 40 %) a najdrahšie hry sa dočasne zamknú. Po prvej téme sa všetko vráti. Platí ${cloud ? 'na všetkých zariadeniach' : 'na tomto zariadení'}.</p></section>`;
}
// voľné písanie jedného dieťaťa: prepínač ukazuje, čo platí na serveri (pri zmene bez spojenia sa neprepne)
function prehladPisania(So, id, cloud) {
  const zap = !!So.profil.pisanie, mena = Object.keys(So.priatelia).map(f => So.profily[f]).filter(p => p && p.pisanie && p.zapnute !== false).map(p => esc(p.meno));
  const stav = So.pisanieCaka === id ? `Ukladá sa… Zatiaľ je ${zap ? 'zapnuté' : 'vypnuté'}.` : So.overene === false ? `Čaká sa na internet. Naposledy bolo ${zap ? 'zapnuté' : 'vypnuté'}.`
    : !zap ? 'Vypnuté. Dieťa posiela len nálepky, témy a hotové vety.' : mena.length ? `Zapnuté. Má ho aj: ${mena.join(', ')}.` : 'Zapnuté. Z priateľov ho zatiaľ nemá nikto.';
  return `<div class="rd-riadok">${ikn('ceruzka')}<span class="rd-t"><b>Voľné písanie</b><small aria-live="polite">${stav}</small></span>${cloud ? rdPrep(zap, `data-rp-socpisanie="${esc(id)}"`, 'Voľné písanie') : ''}</div>
    <p class="rd-pozn">Dieťa môže priateľovi písať vlastné slová, najviac 200 znakov. Zapnúť to musí aj rodič priateľa. Appka zastaví bežné nadávky, telefónne čísla, <span style="white-space:nowrap">e-maily</span> a odkazy, nezachytí však všetko. Po vypnutí ostanú staršie správy v rozhovore.</p>`;
}
function prehladPriatelov(d = st) {
  const So = socC(), id = d.id || d.dietaId, meno = d.meno || '', cloud = !!(window.Cloud && window.Cloud.rodic && window.Cloud.rodic.profil);
  if (!So || !So.nacitane || (id && So.pid !== id)) return '';
  const blok = obsah => `<section class="rd-blok"><h2 class="rd-h">Priatelia</h2>${obsah}</section>`;
  if (!So.zapnute) return blok(cloud
    ? `<div class="rd-riadok">${ikn('priatelia')}<span class="rd-t"><b>Priatelia vypnutí</b><small>Zapnúť ich môžete tu</small></span>${rdPrep(false, 'data-rp-soczapni', 'Priatelia')}</div>${So.profil && So.profil.pisanie ? '<p class="rd-pozn">Voľné písanie ostalo zapnuté. Keď zapnete priateľov, bude platiť znova a vypnete ho tu.</p>' : ''}`
    : `<p class="rd-pozn">Vypnutí. Priateľov zapína rodič, najprv si vytvorte účet rodiča.</p><div class="rd-vnutri"><button class="btn" data-rodic-novy>Vytvoriť účet rodiča</button></div>`);
  const mena = Object.keys(So.priatelia).map(f => So.profily[f] && So.profily[f].meno).filter(Boolean);
  const spravy = Object.keys(So.spravy).flatMap(f => (So.spravy[f] || []).map(m => ({ ...m, f }))).sort((a, b) => b.kedy - a.kedy).slice(0, 6);
  const kto = m => m.od === So.pid ? esc(meno) : esc((So.profily[m.f] || {}).meno || 'priateľ');
  const zabl = S.get('soc-zablok-' + So.pid, []);
  return blok(`<div class="rd-riadok">${ikn('priatelia')}<span class="rd-t"><b>Priatelia zapnutí</b><small>Kód dieťaťa: <span class="cis">${esc(So.profil.kod)}</span></small></span>
      ${cloud ? rdPrep(true, 'data-rp-socvypni', 'Priatelia') : ''}</div>
    <div class="rd-riadok"><span class="rd-t"><b>${mena.length ? `${mena.length} ${mena.length === 1 ? 'priateľ' : mena.length < 5 ? 'priatelia' : 'priateľov'}` : 'Zatiaľ žiadni priatelia'}</b>${mena.length ? `<small>${mena.map(esc).join(', ')}</small>` : ''}</span></div>
    ${prehladPisania(So, So.pid, cloud)}
    ${spravy.length ? `<h3 class="rd-h rd-h2">Posledné správy</h3>${spravy.map(m => `<div class="rd-riadok"><span class="pr-ik">${m.n ? (NALEPKY[m.n] ? NALEPKY[m.n]() : '') : ik('bublina')}</span><span class="rd-t"><b>${kto(m)} → ${m.od === So.pid ? esc((So.profily[m.f] || {}).meno || '') : esc(meno)}</b><small>${m.x ? esc(m.x) : m.k ? esc(VETY[m.k] || '') : m.t ? 'téma: ' + esc((byId(m.t) || {}).t || '') : 'nálepka'} · ${casSpravy(m.kedy)}</small></span></div>`).join('')}` : ''}
    ${zabl.length ? `<h3 class="rd-h rd-h2">Zablokované správy</h3><p class="rd-pozn">Appka ich neposlala. Vidno len tie z tohto zariadenia.</p>${zabl.slice().reverse().map(m => `<div class="rd-riadok"><span class="pr-ik">${ik('bublina')}</span><span class="rd-t"><small>${esc(m.t)}</small></span></div>`).join('')}` : ''}
    ${cloud ? '' : '<p class="rd-pozn">Priateľov a voľné písanie zapína a vypína len rodič s účtom rodiča.</p><div class="rd-vnutri"><button class="btn" data-rodic-novy>Vytvoriť účet rodiča</button></div>'}`);
}
const maRodica = () => !!(window.Cloud && window.Cloud.rodic && window.Cloud.rodic.profil);
// d === st: prehľad v karte Ja (bez účtu rodiča) má nadpis Pre rodiča; v paneli rodiča je nadpis v lište
function prehladRodica(d = st) {
  const pon = new Date(); pon.setDate(pon.getDate() - (pon.getDay() + 6) % 7);
  const od = key(pon), dnes = key(new Date());
  const den = k => k === dnes ? 'dnes' : DNI[(new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8)).getDay() + 6) % 7];
  const tyzden = Object.entries(d.kedy || {}).filter(([id, k]) => k >= od && byId(id)).sort((a, b) => a[1] < b[1] ? -1 : 1);
  const chyby = (d.chyby || []).map(x => { const [id, i] = x.split(':'), t = byId(id), q = t && t.z[+i]; return q && { t, q }; }).filter(Boolean).slice(-6).reverse();
  return `<section class="sec rd-prehlad">${d === st ? '<h2 class="h2">Pre rodiča</h2>' : ''}
    <section class="rd-blok"><h2 class="rd-h">Tento týždeň prebraté</h2>
      ${tyzden.length ? tyzden.map(([id, k]) => `<div class="rd-riadok"><span class="pr-ik">${ikKat(byId(id).k)}</span><span class="rd-t"><b>${esc(byId(id).t)}</b></span><span class="rd-den">${den(k)}</span></div>`).join('') : '<p class="rd-pozn">Tento týždeň zatiaľ nič.</p>'}</section>
    <section class="rd-blok"><h2 class="rd-h">Na čo sa ešte pozrieť</h2>
      ${chyby.length ? chyby.map(c => `<div class="rd-riadok">${ikn('lupa')}<span class="rd-t"><b>${esc(c.q.q)}</b><small>Správne: ${esc(c.q.a[0][1])}</small></span></div>`).join('') : '<p class="rd-pozn">Zatiaľ žiadne chyby v kvízoch.</p>'}</section>
    ${prehladHnitia(d)}
    ${prehladPriatelov(d)}
  </section>`;
}

/* Stratený maják (Svetom X) 4/4: beh hry. Mapa oblohy, let, ostrov, hádanka, maják a poklady v jednom okne nad appkou (#x-majak).
   Uloženie: XVeci.majak { kolo, kde, s } (spoločné pre všetky zariadenia), kľúče o1-h1 o1-h2 o1-h3 o1-b (mláďa) o1-f (finále) o1-v (výzva), maj (maják svieti),
   o1-h1nm o1-h1nv (nápoveda v menšej a väčšej verzii už minutá), p-1a p-1b p-1c (poklady, koľkokrát nájdené, ostávajú aj v novom kole), hot (dohraté kolá). Rozohrané hádanky s krokmi späť sú len v zariadení (x-majak-<dieťa>: h = práve otvorená, roz = ostatné; g = verzia hádaniek, zo staršej sa začne odznova).
   Bez hviezd a odmien v iných hrách. Nič sa nehýbe samo: let je hra, ostatné pohyby sú krátke odpovede na ťuknutie. */
const Majak = (() => {
  const { D, OSTROVY, hadanka, nahoda } = MajakLogika, GEN = MajakLogika.VERZIA || 1, { f1, O, rad, p, c, g, oblak, ziara, svetielko } = MK, { Z: OST, MIESTA, ostrov } = MK_OSTROVY, ZV = MK_ZIJE, { U } = MAJAK_UI;
  const HL = ['h1', 'h2', 'h3'], tiche = () => matchMedia('(prefers-reduced-motion: reduce)').matches, SVF = ['#7FE3E8', '#8FE07A', '#FFB36B', '#D8A6FF', '#BFD4FF', '#FFD766'];
  let K = null; // otvorená hra: { el, dieta, scr, znak, casy, mala }

  /* ---------- zvuky ---------- */
  if (!ZvukDielna.R['mj-tuk']) (() => {
    const { N, pridaj: P } = ZvukDielna, { G4, A4, C5, D5, E5, G5, A5, C6, D6, E6, G6, A6 } = N, ST = [C5, D5, E5, G5, A5, C6, D6];
    P('mj-tuk', .12, 'tuk', { v: 3, lad: .04, drobny: 1, zaklad: 'tap' }, (p, k) => { p.drevo(0, 720 + k * 60, .8, .011); p.sklo(0, G5, .12, .04); });
    P('mj-nie', .4, 'tuk', { v: 2, drobny: 1, zaklad: 'bad' }, (p, k) => { p.mar(0, k ? D5 : E5, .6, .05); p.mar(.11, C5, .6, .06); });
    P('mj-zrkadlo', .5, 'bezny', { v: 4, lad: .01, drobny: 1, zaklad: 'tick' }, (p, k) => { p.drevo(0, 1100, .4, .006); p.sum(0, .14, .3, 1800, 3600, 2, 'vlna'); p.sklo(.09, [E5, G5, A5, D6][k], .7, .12); });
    P('mj-sklo', 1, 'sprava', { v: 3, zaklad: 'star' }, (p, k) => p.hraj('sklo', [[0, [C6, D6, E6][k]], [.07, [E6, G6, G6][k]], [.14, A6, .5]], .7, .22));
    P('mj-kamen', .4, 'bezny', { v: 3, drobny: 1, zaklad: 'pop' }, (p, k) => { p.drevo(0, 860, .4, .008); p.sklo(.01, [G5, A5, C6][k], .7, .12); p.kal(.01, [C5, D5, E5][k], .4, .1); });
    P('mj-plav', .6, 'bezny', { v: 3, lad: .04, drobny: 1, zaklad: 'whoosh' }, (p, k) => { p.sum(0, .45, .8, 480, 1300 + k * 100, 1.2, 'vlna'); p.kvapka(.2, 520 + k * 60, .4, .03, 1); p.kvapka(.36, 660, .3, .025, 1); p.drevo(.42, 420, .5, .018); });
    P('mj-voda', .5, 'bezny', { v: 3, lad: .04, drobny: 1, zaklad: 'pop' }, (p, k) => { p.sum(0, .34, .4, 900, 1700, 1.6, 'vlna'); for (let i = 0; i < 6; i++) p.kvapka(i * .055, 420 + i * 55 + k * 30, .45, .026, .9); });
    P('mj-svetlo', .8, 'bezny', { v: 5, stup: 1, zaklad: 'star' }, (p, k) => { const f = ST[k + 1]; p.kal(0, f, .8, .2); p.sklo(.04, f * 2, .3, .2); });
    P('mj-volaj', .5, 'bezny', { v: 2, lad: .03, zaklad: 'mudra' }, (p, k) => { p.ton(0, .13, x => 700 + 260 * x, .5, [1, .4, .15], .015, .05); p.ton(.16, .22, x => (k ? 900 : 960) - 220 * x, .5, [1, .4, .15], .015, .12); });
    P('mj-ozvena', .9, 'tuk', { v: 2, lad: .03, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 3; i++) p.ton(i * .24, .16, x => (k ? 900 : 960) - 200 * x, .5 / (i * 1.4 + 1), [1, .25], .02, .1); });
    P('mj-hura', 1, 'sprava', { v: 2, zaklad: 'ok' }, (p, k) => { p.ton(0, .1, x => 900 + 500 * x, .35, [1, .4], .01, .05); p.ton(.12, .16, x => 1100 + 420 * Math.sin(x * 3), .35, [1, .4], .01, .08); p.hraj('mar', [[.1, G5], [.2, C6], [.3, k ? E6 : D6]], .7, .1); });
    P('mj-huba', .7, 'bezny', { v: 7, stup: 1, zaklad: 'pop' }, (p, k) => { p.kvapka(0, 360 + k * 40, .35, .024, 1.3); p.mar(.01, ST[k], 1, .16); p.ton(.02, .24, ST[k], .18, [1, .3, .1], .03, .16); });
    P('mj-krok', .14, 'tuk', { v: 4, lad: .05, drobny: 1, zaklad: 'tick' }, (p, k) => { p.buch(0, .5, 150, 520 + k * 40); p.listie(0, .05, .3); });
    P('mj-slnko', .7, 'bezny', { v: 2, zaklad: 'star' }, (p, k) => { p.sum(0, .4, .2, 700, 2200, 1.5, 'vlna'); p.str(0, k ? E5 : C5, .5, .2, .4); p.kal(.14, k ? A5 : G5, .6, .24); });
    P('mj-dielik', .3, 'bezny', { v: 3, lad: .03, drobny: 1, zaklad: 'pop' }, (p, k) => { p.papier(0, .07, .4, 1200, 2400); p.drevo(.05, 560 + k * 50, 1, .018); p.mar(.05, [C5, E5, G5][k], .35, .05); });
    P('mj-hviezda', .8, 'bezny', { v: 7, stup: 1, zaklad: 'star' }, (p, k) => { p.str(0, ST[k], .5, .18, .7); p.sklo(.02, ST[k] * 2, .6, .22); });
    P('mj-kruh', .4, 'bezny', { v: 3, lad: .03, drobny: 1, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 4; i++) p.drevo(i * .035, 760 + i * 40, .4, .006); p.kal(.14, [C5, E5, G5][k], .5, .12); });
    P('mj-koleso', .7, 'bezny', { v: 2, lad: .03, drobny: 1, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 9; i++) p.drevo(i * .062, i % 2 ? 900 : 700, .6 - i * .04, .008); p.mody(0, 520 + k * 40, .3, .05, [[1, 1, 1], [2.7, .4, .5]]); });
    P('mj-stroj', 2, 'sprava', { zaklad: 'ok' }, p => { for (let i = 0; i < 20; i++) p.drevo(i * .09, i % 2 ? 880 : 680, .45, .009); p.hraj('mar', [[.2, C5], [.4, E5], [.6, G5], [.8, C6], [1, E6, .8]], .7, .12); });
    P('mj-tram', .35, 'bezny', { v: 3, lad: .04, drobny: 1, zaklad: 'pop' }, (p, k) => { p.sum(0, .16, .7, 420, 640, 1.4, 'vlna'); p.zrnka(0, .14, .3, 500, 1100, 12, .003); p.drevo(.16, 400 + k * 40, 1, .022); });
    P('mj-vyriesene', 1.5, 'oslava', { oslava: 1, zaklad: 'win' }, p => { p.hraj('str', [[0, C5 / 2], [.24, G4], [.48, C5]], .5, .26); p.hraj('mar', [[0, G5], [.12, C6], [.24, E6], [.48, G6, .8]], .7, .12); p.hraj('kal', [[.48, C6], [.48, E5, .6], [.62, G5, .5]], .8, .34); p.sklo(.6, E6, .25, .3); });
    P('mj-skrys', .4, 'bezny', { v: 3, lad: .04, zaklad: 'whoosh' }, (p, k) => { p.listie(0, .18, .8); p.drevo(.1, 500 + k * 60, .4); p.kvapka(.14, 500 + k * 70, .3, .02, 1.2); });
    P('mj-poklad', 1.4, 'sprava', { zaklad: 'cink' }, p => { [0, .04, .08].forEach(t => p.drevo(t, 1300, .2, .005)); p.hraj('sklo', [[.1, C6], [.19, E6], [.28, G6], [.4, C6 * 2, .7]], .6, .24); p.hraj('kal', [[.1, C5], [.28, G5], [.4, C6]], .6, .3); });
    P('mj-vietor', .9, 'tuk', { v: 2, drobny: 1, zaklad: 'whoosh' }, (p, k) => p.sum(0, .8, .9, 500, 1500 + k * 300, 1.5, 'vlna'));
    P('mj-mrak', .4, 'bezny', { v: 2, lad: .05, drobny: 1, zaklad: 'boing' }, (p, k) => { p.sum(0, .2, .5, 900, 400, .9); p.ton(0, .3, (x, s) => (k ? 300 : 270) * (1 + .6 * x) * (1 + .06 * Math.sin(s * 90)), .5, [1, .5, .2], .006, .2); });
    P('mj-pipi', .5, 'tuk', { v: 3, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 3; i++) p.ton(i * .11, .07, x => 1700 + k * 160 + 600 * Math.sin(x * 3.1), .4, [1, .2], .008, .04); });
    P('mj-pristal', .8, 'sprava', { zaklad: 'start' }, p => { p.sum(0, .3, .4, 900, 400, 1, 'vlna'); p.drevo(.26, 420, .9, .02); p.drevo(.36, 480, .5, .016); p.hraj('mar', [[.3, G5], [.42, C6]], .6, .12); });
    P('mj-majak', 3.4, 'oslava', { oslava: 1, zaklad: 'win' }, p => { p.buch(0, .6, 110, 460); p.sum(0, 1.2, .3, 400, 2600, 1.2, 'vlna'); p.hraj('str', [[.1, C5 / 2], [.5, G4], [.9, A4], [1.3, G4], [1.7, C5]], .6, .3); p.hraj('mar', [[.1, C5], [.3, E5], [.5, G5], [.7, C6], [.9, A5], [1.1, C6], [1.3, D6], [1.5, E6], [1.7, G6]], .6, .13); p.hraj('kal', [[1.7, C6], [1.7, E5, .7], [1.9, G5, .7], [2.1, E6, .6], [2.3, G6, .5]], .8, .4); });
    // tiché zvuky ostrovov
    P('mj-o0', 1.2, 'sum', { v: 4, zaklad: 'tick' }, (p, k) => p.hraj('sklo', [[0, [G5, C6, D6, E6][k]], [.3, [D6, G6, A5, C6][k], .6]], .7, .3));
    P('mj-o1', 1.1, 'sum', { v: 4, lad: .05, zaklad: 'tick' }, (p, k) => { p.kvapka(0, 520 + k * 90, .9, .04, 1); p.kvapka(.3 + k * .07, 700 + k * 40, .6, .03, 1.1); p.sum(.1, .8, .25, 700, 1100, 1.2, 'vlna'); });
    P('mj-o2', 1.6, 'sum', { v: 3, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 4; i++) p.pis(i * .34, [E5, G5, D5][k], .2, .8 / (1 + i * 1.3)); });
    P('mj-o3', 1.3, 'sum', { v: 3, zaklad: 'tick' }, (p, k) => { p.listie(0, .7, .6); p.ton(.3, .4, (x, s) => (k ? 420 : 470) * (1 + .03 * Math.sin(s * 40)), .3, [1, .2], .06, .25); });
    P('mj-o4', 1.6, 'sum', { v: 4, zaklad: 'tick' }, (p, k) => { p.sum(0, 1.4, .3, 1200, 2400, 2, 'vlna'); p.sklo(.3, [C6, E6, G6, D6][k] * 1.0, .5, .4); });
    P('mj-o5', 1.2, 'sum', { v: 3, zaklad: 'tick' }, (p, k) => { for (let i = 0; i < 8; i++) p.drevo(i * .13, i % 2 ? 900 : 720, .6, .008); if (k) p.sum(.5, .3, .4, 1800, 3200, 1.4, 'vlna'); });
  })();
  const hraj = (n, st) => { if (!n) return; try { Zvuk.play(n, st); } catch (e) { /* bez zvuku */ } };

  /* ---------- uloženie ---------- */
  const veci = () => XVeci.daj(K.dieta).majak, ma = kl => veci().s[kl] || 0, okl = (o, h) => `o${o + 1}-${h}`;
  const zapis = f => SvetomX.ma() ? XVeci.zmen(d => f(d.majak), K.dieta) : null;
  const daj = (kl, v = 1) => zapis(m => { m.s[kl] = Math.max(m.s[kl] || 0, v); });
  const lokKluc = () => 'x-majak-' + K.dieta, lok = () => { const l = S.get(lokKluc(), null); return l && typeof l === 'object' && l.kolo === veci().kolo ? l : { kolo: veci().kolo }; }, lokDaj = o => S.set(lokKluc(), { ...lok(), ...o });
  const hotO = o => !!ma(okl(o, 'f')), pocetO = () => rad(6).filter(hotO).length, tri = o => HL.every(h => ma(okl(o, h)));
  const otvoreny = o => hotO(o) || rad(6).filter(i => !hotO(i)).slice(0, 2).includes(o);
  const poklad = (o, i) => { const kl = `p-${o + 1}${'abc'[i]}`; zapis(m => { m.s[kl] = Math.min(3, Math.max(m.s[kl] || 0, Math.min(3, m.kolo + 1))); }); };
  const mamPokl = (o, i) => ma(`p-${o + 1}${'abc'[i]}`), pokladTeraz = (o, i) => mamPokl(o, i) >= Math.min(3, veci().kolo + 1);

  /* ---------- pomocné ---------- */
  const zije = z => K && K.el.isConnected && K.znak === z && st.dietaId === K.dieta && st.view === 'x-majak' && st.faza === 'appka';
  const cas = (f, ms) => { const z = K.znak, t = setTimeout(() => { if (zije(z)) f(); }, ms); K.casy.push(t); return t; };
  const q = v => K.el.querySelector(v), pl = () => q('.x-majak-pl'), btn = (a, v, x = '', t = '') => `<button type="button" class="${t || 'x-majak-tl'}" data-x="majak:${a}" ${x}>${v}</button>`;
  const animuj = (el, kf, ms, o = {}) => el && el.animate && !tiche() ? el.animate(kf, { duration: ms, easing: 'ease-out', ...o }) : null;
  // zviera poskočí: prikrčí sa, vyletí, dopadne a dozneje; n = koľkokrát
  const skok = (el, v = 14, ms = 460, d = 0, n = 1) => animuj(el, [{ transform: 'none' }, { transform: 'scale(1.1, .84)', offset: .18, easing: 'cubic-bezier(.2, .7, .4, 1)' }, { transform: `translateY(${-v}px) scale(.94, 1.1)`, offset: .48, easing: 'cubic-bezier(.6, 0, .8, .4)' }, { transform: 'scale(1.12, .84)', offset: .74 }, { transform: 'scale(.98, 1.03)', offset: .88 }, { transform: 'none' }], ms, { delay: d, iterations: n });
  const svgPl = (vb, v, t = '', par = 'xMidYMid meet') => `<svg class="${t}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${v}</svg>`;
  // obloha: tri vrstvy oblakov, vzdialené ostrovy; tá istá pre mapu, ostrov aj maják
  const obloha = (zr = 1, hv = 0) => { const r = nahoda('ob' + zr), sil = (x, y, s) => g(x, y, s, '<path d="M-60 0Q-40-22-8-24Q30-26 60 0Q34 10 22 40Q14 26 4 62Q-8 30-20 34Q-30 8-60 0Z" fill="var(--mj-obt2)" opacity=".8"/><path d="M-60 0Q-40-22-8-24Q30-26 60 0Q0 12-60 0Z" fill="var(--mj-ob2)"/>');
    return svgPl('0 0 1000 1000', `<g class="x-majak-hv" fill="#fff">${rad(70).map(() => `<circle cx="${f1(r() * 1000)}" cy="${f1(r() * 760)}" r="${f1(1 + r() * 2)}" opacity="${f1(.35 + r() * .6)}"/>`).join('')}</g>${hv ? ziara(500, 420, 460, '#FFE9A6', .8) : ''}${sil(300, 210, .5)}${sil(705, 300, .42)}${sil(620, 640, .36)}${sil(330, 700, .34)}${rad(7).map(i => oblak(90 + i * 140 + r() * 60, 150 + r() * 620, .45 + r() * .35, .75, 2)).join('')}${rad(6).map(i => oblak(40 + i * 190, 880 + r() * 40, 1.25 + r() * .5, .9, 3)).join('')}${rad(7).map(i => oblak(10 + i * 165, 985 + r() * 24, 1.5 + r() * .5, 1)).join('')}`, 'x-majak-nebo', 'xMidYMid slice'); };
  function nadpis(t, x = '') { return `<header class="x-majak-hore">${btn('spat', ikn('spat'), 'data-x-spat aria-label="Späť"')}<h1>${t}</h1><span class="x-majak-vp">${x}</span></header>`; }

  // prechod medzi miestami, f nakreslí ďalšie: mraky = opona z oblakov (výmena sa deje za ňou), do = priblíženie k bodu b, von = oddialenie
  function prejdi(typ, f, b) {
    if (!K || K.ide) return; if (tiche()) return f(); K.ide = typ; const P = pl(); if (b) P.style.transformOrigin = `${f1(b[0])}px ${f1(b[1])}px`;
    if (typ === 'mraky') { hraj('mj-vietor'); q('.x-majak-opona').classList.add('zavreta'); cas(() => { K.vstup = 'mraky'; f(); }, 330); return; }
    animuj(P, [{ transform: 'none', opacity: 1 }, { transform: typ === 'do' ? 'scale(1.3)' : 'scale(.94)', opacity: 0 }], 170, { easing: 'ease-in', fill: 'forwards' }); cas(() => { K.vstup = typ; f(); }, 170);
  }
  function obrazovka(meno, html, po, spat) {
    const vst = K.vstup, P0 = pl(); K.vstup = K.ide = null; P0.style.transformOrigin = ''; if (P0.getAnimations) P0.getAnimations().forEach(a => a.cancel()); const tm = q('.x-majak-tma'), op = q('.x-majak-opona'); tm.style.opacity = 0; if (tm.getAnimations) tm.getAnimations().forEach(a => a.cancel()); if (op.classList.contains('zavreta')) requestAnimationFrame(() => requestAnimationFrame(() => op.classList.remove('zavreta')));
    K.casy.forEach(clearTimeout); K.casy = []; if (K.stop) { K.stop(); K.stop = null; } K.znak = {}; K.leti = 0; K.scr = meno; K.kolo = veci().kolo; K.spat = spat || null; K.B = null; Hlas.stop(); zrusRuku(); K.el.dataset.scr = meno; pl().innerHTML = html; if (po) po();
    if (vst !== 'mraky') animuj(pl(), [{ opacity: 0, transform: vst === 'do' ? 'scale(.9)' : vst === 'von' ? 'scale(1.1)' : 'scale(1.03)' }, { opacity: 1, transform: 'none' }], 300, { easing: 'cubic-bezier(.2, .8, .3, 1)' }); const h = q('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  // iskry okolo miesta (v bodoch obrazovky): kruh svetla a päť hviezdičiek
  function zablesk(x, y, r = 60, f = '#FFE27A') {
    if (tiche()) return; const el = document.createElement('div'); el.className = 'x-majak-zab'; el.style.cssText = `left:${x}px;top:${y}px`; el.innerHTML = `<i style="width:${r * 2}px;height:${r * 2}px;margin:${-r}px;background:radial-gradient(circle, ${f}, transparent 68%)"></i>${rad(5).map(() => `<svg viewBox="-12 -12 24 24">${mStar4(0, 0, 11, '#FFFDF0')}</svg>`).join('')}`; K.el.appendChild(el);
    el.firstChild.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.3)', opacity: 0 }], { duration: 620, easing: 'ease-out', fill: 'forwards' });
    [...el.children].slice(1).forEach((s, i) => { const a = i * 1.257 + .4; s.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${Math.cos(a) * r * 1.25}px, ${Math.sin(a) * r * 1.25}px) scale(0)`, opacity: 0 }], { duration: 700, easing: 'ease-out', fill: 'forwards' }); }); setTimeout(() => el.remove(), 800);
  }
  const stredEl = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  // bublina: kto hovorí (o = obyvateľ ostrova, 'm' Múdra), text a tlačidlá
  function bublina(kto, text, tl = '', x = {}) {
    const b = q('.x-majak-bub'); if (b) b.remove(); const el = document.createElement('div'); el.className = 'x-majak-bub' + (x.trieda ? ' ' + x.trieda : ''); el.setAttribute('role', 'status');
    el.innerHTML = `<span class="x-majak-kto">${kto === 'm' ? mudra(x.vyraz || 'radost') : svgPl('-50 -112 100 118', (x.mlada ? ZV.mlada : ZV.zviera)(kto, 0, 0, 1, x.e == null ? 1 : x.e))}</span><div><p>${esc(text)}</p>${tl ? `<div class="x-majak-tlac">${tl}</div>` : ''}</div>${btn('citaj', ikn('zvuk'), 'aria-label="Prečítať"', 'x-majak-tl x-majak-maly')}${x.zostan || tl ? '' : btn('zavribub', ikn('zavriet'), 'aria-label="Zavrieť"', 'x-majak-tl x-majak-maly')}`;
    el.dataset.t = text; pl().appendChild(el); animuj(el, [{ transform: 'translateY(26px) scale(.94)', opacity: 0 }, { transform: 'translateY(-4px) scale(1.01)', opacity: 1, offset: .6 }, { transform: 'none' }], 340); skok(el.querySelector('.x-majak-kto > svg'), 7, 420, 200); precitaj(text);
  }
  // menšia verzia číta sama, len keď je zapnutý zvuk a zariadenie má slovenský hlas
  function precitaj(t) { if (!K.mala || !Zvuk.on || typeof hlasSk !== 'function' || !hlasSk()) return; Hlas.stop(); Hlas.citaj(t); }
  const zavriBub = () => { const b = K && q('.x-majak-bub'); if (b) { b.remove(); if (Hlas.hovori) Hlas.stop(); } };

  /* ---------- mapa oblohy ---------- */
  const POZ = { v: [[24, 12], [76, 11], [22, 60], [78, 60], [25, 86], [75, 87]], s: [[14, 25], [32, 60], [13, 78], [68, 60], [86, 25], [87, 78]] };
  // zMiesta = ostrov, pri ktorom stojí loď; nove = ostrov, z ktorého práve letí kúsok svetla do majáka
  function mapa(zMiesta, nove) {
    const m0 = 'k' + veci().kolo, n = pocetO(), sv = ma('maj'), dalsi = rad(6).find(i => !hotO(i)), lodKde = zMiesta != null ? zMiesta : dalsi === undefined ? -1 : dalsi, vsetky = n === 6;
    const html = `${obloha(1, sv)}${nadpis('Stratený maják', btn('velkost', `<span>${K.mala ? 'Menšia' : 'Väčšia'}</span>`, `aria-label="${K.mala ? 'Menšia verzia, prepnúť na väčšiu' : 'Väčšia verzia, prepnúť na menšiu'}"`, 'x-majak-tl x-majak-siroke') + (sv ? btn('pytaj', ikn('znova'), 'aria-label="Nové kolo"') : '') + btn('poklady', svgPl('-34 -34 68 68', ZV.poklad(4, 1, 0, 0, 1)), 'aria-label="Poklady"'))}
      <div class="x-majak-mapa">${rad(6).map(o => { const h = hotO(o), ot = otvoreny(o), z = HL.filter(k => ma(okl(o, k))).length; return btn('ostrov-' + o, `${svgPl('0 0 480 520', ostrov(o, { mapa: true }))}${h ? svgPl('-40 -44 80 80', svetielko(0, 0, 1, SVF[o]), 'x-majak-odznak') : ''}<b>${OST[o].n}</b>${ot && !h && z ? `<i>${rad(3).map(i => `<u class="${i < z ? 'on' : ''}"></u>`).join('')}</i>` : ''}`, `style="--p:${o}" aria-label="${OST[o].n}${h ? ', hotový' : ot ? '' : ', ešte v hmle'}"`, `x-majak-ost${h ? ' hotovy' : ot ? ' otvoreny' : ' hmla'}`); }).join('')}
      ${btn('majak', svgPl('0 0 480 520', ZV.majak(sv ? 6 : nove != null && !tiche() ? n - 1 : n)), `aria-label="Maják, ${n} zo 6 svetiel"`, `x-majak-ost x-majak-maj${vsetky && !sv ? ' caka' : ''}`)}${lodKde >= 0 && !sv ? `<div class="x-majak-lod" data-o="${lodKde}">${svgPl('-130 -160 250 220', ZV.lod())}</div>` : ''}</div>`;
    obrazovka('mapa', html, () => { rozloz(); ambient(-1); cas(pripravLet, nove != null ? 2600 : 700); if (nove != null) cas(() => svetloDoMajaka(nove, n), 420); }); const po = nove != null ? 2300 : 500;
    lokDaj({ kde: 'mapa', h: null }); zapis(m => { m.kde = 'mapa'; });
    if (vsetky && !sv) cas(() => bublina('m', 'Máme všetky svetlá! Rozsvieť maják.', btn('majak', 'Rozsvietiť', '', 'btn') + btn('zavribub', 'Ešte nie', '', 'btn dve')), po);
    else if (!n && !lok().uvod) { lokDaj({ uvod: 1 }); cas(() => bublina('m', 'Maják zhasol a jeho svetlo sa rozletelo na šesť ostrovov. Pomôžeš mi ho nájsť?', btn('zavribub', 'Pomôžem', '', 'btn'), { vyraz: 'zvedava' }), 500); }
    else if (sv && K.svieti !== m0) { K.svieti = m0; cas(() => bublina('m', 'Svet zase svieti! V novom kole čakajú iné hádanky a mláďatá sa znova skryjú.', btn('kolo', 'Nové kolo', '', 'btn') + btn('zavribub', 'Zatiaľ nie', '', 'btn dve'), { vyraz: 'oslava' }), 500); }
  }
  // veľkosti a miesta podľa okna
  // odznak na ostrove vyskočí, svetlo z neho preletí oblúkom do majáka a ten sa rozžiari o kúsok viac
  function svetloDoMajaka(o, n) {
    const od = K.el.querySelectorAll('.x-majak-ost')[o], mj = q('.x-majak-maj'), odz = od && od.querySelector('.x-majak-odznak'); if (!mj || !odz || tiche()) return; animuj(odz, [{ transform: 'scale(0)' }, { transform: 'scale(1.5, 1.2)', offset: .4 }, { transform: 'scale(.85, 1.05)', offset: .7 }, { transform: 'none' }], 520);
    const [x, y] = stredEl(odz), [a, r] = [stredEl(mj)[0], mj.getBoundingClientRect()], b = r.top + r.height * .225, el = document.createElement('div'); el.className = 'x-majak-zab'; el.style.cssText = `left:${f1(x)}px;top:${f1(y)}px`; el.innerHTML = svgPl('-34 -40 68 68', svetielko(0, 2, .95, SVF[o]), 'x-majak-letsv'); K.el.appendChild(el); hraj('mj-svetlo'); const v = 60 + Math.abs(b - y) * .2;
    const kf = rad(13).map(i => { const t = i / 12, e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); return { transform: `translate(${f1((a - x) * e)}px, ${f1((b - y) * e - Math.sin(Math.PI * e) * v)}px) scale(${f1((1 + Math.sin(Math.PI * t) * .7) * 100) / 100})` }; }); const an = animuj(el, kf, 1000, { delay: 260, fill: 'both', easing: 'linear' });
    const kon = () => { el.remove(); if (!K || !mj.isConnected) return; mj.firstElementChild.innerHTML = ZV.majak(n); zablesk(a, b, 90, SVF[o]); hraj('mj-sklo'); animuj(mj.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.07, .92)', offset: .25 }, { transform: 'scale(.96, 1.06)', offset: .55 }, { transform: 'scale(1.015, .99)', offset: .8 }, { transform: 'none' }], 560); }; an.onfinish = kon; an.oncancel = kon;
  }
  function rozloz() {
    const m = q('.x-majak-mapa'); if (!m) return; const w = m.clientWidth, h = m.clientHeight, lez = w > h * 1.05, P = lez ? POZ.s : POZ.v, s = lez ? Math.min(w * .23, h * .45) : Math.min(w * .42, h * .225), sm = lez ? Math.min(w * .3, h * .82) : Math.min(w * .56, h * .29);
    m.querySelectorAll('.x-majak-ost').forEach((el, i) => { const maj = i === 6, [x, y] = maj ? [50, lez ? 50 : 36] : P[i], v = maj ? sm : s, X = Math.max(v / 2 + 2, Math.min(w - v / 2 - 2, w * x / 100)), Y = Math.max(v * .54, Math.min(h - v * .56, h * y / 100)); el.style.cssText = `width:${f1(v)}px;left:${f1(X)}px;top:${f1(Y)}px;`; el._s = [X, Y, v]; });
    const l = q('.x-majak-lod'); if (l) lodNa(l, +l.dataset.o);
  }
  const lodMiesto = o => { const e = K.el.querySelectorAll('.x-majak-ost')[o]._s, v = e[2] * .5; return [Math.max(v / 2 + 2, e[0] - e[2] * .3), e[1] - e[2] * .3, v]; }, lodT = (x, y, u = 0, a = 1, b = 1) => `translate(${f1(x)}px, ${f1(y)}px) translate(-50%, -50%) rotate(${f1(u)}deg) scale(${a}, ${b})`;
  function lodNa(l, o) { const [x, y, v] = lodMiesto(o); l.style.width = f1(v) + 'px'; l.style.transform = lodT(x, y); l._m = [x, y]; }
  // loď sa prikrčí, letí po oblúku naklonená v smere letu a pri ostrove dosadne; vráti, ako dlho letí. Hýbe sa len transform.
  function lodLeti(l, o) {
    const [x0, y0] = l._m, [x, y] = lodMiesto(o), d = Math.hypot(x - x0, y - y0), ms = Math.round(420 + Math.min(620, d * 1.15)), s = Math.sign(x - x0) || 1, v = d < 4 ? 14 : Math.min(90, 18 + d * .22); l.dataset.o = o; l._m = [x, y]; l.style.transform = lodT(x, y); if (tiche()) return 0;
    const kf = [{ transform: lodT(x0, y0), offset: 0 }, { transform: lodT(x0 - s * 5, y0 + 5, -s * 7, 1.05, .93), offset: .13 }]; for (let i = 1; i <= 10; i++) { const t = i / 10, e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); kf.push({ transform: lodT(x0 + (x - x0) * e, y0 + (y - y0) * e - Math.sin(e * Math.PI) * v, d < 4 ? 0 : s * 11 * Math.sin(Math.PI * t) * (t < .8 ? 1 : -.4)), offset: .13 + .72 * t }); } kf.push({ transform: lodT(x, y + 5, 0, 1.05, .93), offset: .91 }, { transform: lodT(x, y), offset: 1 });
    l.animate(kf, { duration: ms }); const el = K.el.querySelectorAll('.x-majak-ost')[o]; cas(() => animuj(el, [{ transform: 'none' }, { transform: 'translateY(6px)' }, { transform: 'translateY(-3px)' }, { transform: 'none' }], 380), ms * .84); return ms;
  }
  function naOstrov(o) {
    if (K.ide || K.leti) return; if (!otvoreny(o)) { const el = K.el.querySelectorAll('.x-majak-ost')[o]; animuj(el, [{ transform: 'none' }, { transform: 'translateX(-2%)' }, { transform: 'translateX(2%)' }, { transform: 'none' }], 260); hraj('mj-nie'); bublina('m', 'Tento ostrov je ešte v hmle. Najprv prines svetlo z bližšieho.', '', { vyraz: 'premysla' }); return; }
    const l = q('.x-majak-lod'); zavriBub(); hraj('mj-vietor'); const uz = !tri(o) && HL.some(h => ma(okl(o, h))) || hotO(o) || tri(o);
    const ms = l ? lodLeti(l, o) : 0; K.leti = 1; cas(() => { K.leti = 0; prejdi('mraky', () => uz && ma('let' + (o + 1)) && !(hotO(o) && !pokladTeraz(o, 1)) ? otvorOstrov(o, null, { pristan: 1 }) : letNa(o)); }, ms);
  }

  /* ---------- let vzducholoďou ---------- */
  const spr = new Map(); // kresba → obrázok na plátno (premenné farieb sa dosadia)
  function obrazok(kl, vb, v) {
    const k = kl + (document.documentElement.dataset.rezim || ''); if (spr.has(k)) return spr.get(k); if (typeof v === 'function') v = v(); const cs = getComputedStyle(K.el), [x, y, w, h] = vb, im = new Image(); const D2 = Math.min(2, devicePixelRatio || 1);
    const t = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w * D2}" height="${h * D2}">${v}</svg>`.replace(/var\((--[\w-]+)(?:,[^)]*)?\)/g, (m, a) => cs.getPropertyValue(a).trim() || '#2A2356'); const o = { im, x, y, w, h, ok: false }; im.onload = () => { // raz na plátno, aby sa SVG neprekresľovalo každý snímok
      const cv = document.createElement('canvas'); cv.width = w * D2; cv.height = h * D2; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); o.im = cv; o.ok = true; }; im.src = 'data:image/svg+xml,' + encodeURIComponent(t); spr.set(k, o); return o;
  }
  const VTAK = (kr) => `<g ${O} stroke-width="2.600">${p('M-16 2Q-26-2-28-8Q-18-8-12-4Z', '#FF8A75')}<ellipse rx="15" ry="11" fill="#FFB36B"/>${p('M-10 4Q0 12 12 5Q4 13-4 10Z', '#FFF3DD', 'stroke="none"')}${p(`M-6-3Q-2 ${kr} 8 ${kr * 1.15}Q8-6 5-1Z`, '#E8743B')}${p('M13-3L23 1L13 4Z', '#FFC533')}</g><circle cx="7" cy="-3" r="2.600" fill="#2A2356"/><circle cx="6.400" cy="-3.800" r=".9" fill="#fff"/>`;
  // obrázky letu: [meno, rám, kresba]; na mape sa po jednom pripravia vopred, aby sa let nezasekol na začiatku
  const LETOBR = o => ({
    lod: ['lod', [-134, -162, 256, 222], () => ZV.lod()], lod2: ['lod2', [-134, -162, 256, 222], () => ZV.lod([80, 16])], sv: ['sv', [-46, -46, 92, 92], () => svetielko(0, 4, .8)], ob: ['ob', [-92, -74, 184, 80], () => oblak(0, 0, 1)], ob2: ['ob2', [-92, -74, 184, 80], () => oblak(0, 0, 1, 1, 2)], ob3: ['ob3', [-92, -74, 184, 80], () => oblak(0, 0, 1, 1, 3)],
    sil: ['sil', [-64, -30, 128, 98], () => '<path d="M-60 0Q-40-22-8-24Q30-26 60 0Q34 10 22 40Q14 26 4 62Q-8 30-20 34Q-30 8-60 0Z" fill="var(--mj-obt2)"/><path d="M-60 0Q-40-22-8-24Q30-26 60 0Q0 12-60 0Z" fill="var(--mj-ob2)"/><path d="M-22-18L-14-28L-6-21L4-29L12-20Z" fill="var(--mj-obt2)"/>'],
    v1: ['v1', [-32, -26, 60, 44], () => VTAK(-20)], v2: ['v2', [-32, -26, 60, 44], () => VTAK(12)], ruka: ['ruka', [-30, -8, 70, 76], () => ZV.ruka().replace(/<\/?svg[^>]*>/g, '')], ost: ['ost' + o, [-6, 20, 492, 500], () => ostrov(o, { mapa: true })],
    pok: ['pok' + o, [-46, -46, 92, 92], () => `${ziara(0, 0, 45, '#FFF6C9')}<circle r="37" fill="#D9F7FB" fill-opacity=".55" stroke="#fff" stroke-width="4"/>${ZV.poklad(o, 1, 0, 0, .82)}<path d="M-26-14A28 28 0 0 1-12-27" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  });
  function pripravLet() { if (tiche()) return; const R = rad(6).filter(o => otvoreny(o) && !hotO(o)).flatMap(o => Object.values(LETOBR(o))).filter(x => !spr.has(x[0] + (document.documentElement.dataset.rezim || ''))); const d = () => { if (K.leti || K.ide) return; const x = R.shift(); if (!x) return; obrazok(...x); cas(d, 110); }; d(); }
  function letNa(o) {
    if (tiche()) return pokojnyLet(o);
    const html = `<div class="x-majak-letobl x-majak-let${o}"></div><canvas class="x-majak-cv" tabindex="0" aria-label="Let vzducholoďou"></canvas>${nadpis(OST[o].n, btn('preskoc', `<span>Preskočiť</span>`, 'aria-label="Preskočiť let"', 'x-majak-tl x-majak-siroke'))}<div class="x-majak-lista"><i></i>${svgPl('-26 -34 52 56', svetielko(0, 0, .8))}<b>0</b></div>`;
    obrazovka('let', html, () => spustLet(o), () => mapa(o));
  }
  // vypnuté pohyby: tri pokojné zastávky namiesto letu
  function pokojnyLet(o, krok = 0) {
    const mam = pokladTeraz(o, 1); obrazovka('let', `${obloha(2 + o)}${nadpis(OST[o].n)}<div class="x-majak-pokoj">${rad(4).map(i => i === 3 ? btn('krok', svgPl('0 0 480 520', ostrov(o, { mapa: true })), `aria-label="Pristáť" ${krok < 2 ? 'disabled' : ''}`, 'x-majak-pk') : btn('krok', i === krok ? svgPl('-130 -160 250 220', ZV.lod()) : svgPl('-100 -80 200 100', oblak(0, 0, 1)), `aria-label="Letieť ďalej" ${i === krok + 1 ? '' : 'disabled'}`, i === krok ? 'x-majak-pk tu' : 'x-majak-pk')).join('')}${krok === 1 && !mam ? btn('bublpokl', svgPl('-44 -44 88 88', `<circle r="40" fill="#D9F7FB" opacity=".6" stroke="#fff" stroke-width="4"/>${ZV.poklad(o, 1, 0, 0, .85)}`), 'aria-label="Poklad"', 'x-majak-pk') : ''}</div>`, null, () => mapa(o)); K.let = { o, krok };
  }
  function spustLet(o) {
    const cv = q('canvas'), x2 = cv.getContext('2d'), r = nahoda([K.dieta, veci().kolo, 'let', o].join('/')), mala = K.mala, L = { t: 0, x: 0, dl: mala ? 3600 : 5200, y: .5, vy: 0, vx: 0, sx: .24, cx: .3, cy: .5, isk: 0, vsetko: 0, vtaky: [], odraz: 0, kon: 0, drzi: false, veci: [], stopa: [], isky: [], puls: 0 }; K.L = L;
    let W, H, M, D2; const velkost = () => { D2 = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D2; cv.height = H * D2; M = Math.max(.62, Math.min(1.5, Math.min(H / 640, W / 420))); }; velkost(); K.naVelkost = velkost;
    const SP = Object.fromEntries(Object.entries(LETOBR(o)).map(([k, x]) => [k, obrazok(...x)]));
    // trať: skupiny svetielok (vlnka, oblúk, kruh), prúdy vetra, pružné oblaky, poklad mimo cesty
    let x = 620, sk = 0; const V = L.veci, druhy = r.mix([0, 1, 2, 0, 1, 2, 0, 1]);
    while (x < L.dl - 700) { const d = druhy[sk % 8], y0 = .28 + r() * .44, n = mala ? 5 : 7, id = sk++; L.vtaky.push({ id, n, ma: 0, on: false });
      if (d === 2) for (let i = 0; i < n + 1; i++) { const a = i / (n + 1) * 6.283; V.push({ d: 'sv', x: x + 110 + Math.cos(a) * 95, y: y0, dy: Math.sin(a) * 95, id }); if (!i) L.vtaky[id].n = n + 1; } else for (let i = 0; i < n; i++) V.push({ d: 'sv', x: x + i * 62, y: Math.max(.16, Math.min(.84, y0 + (d ? -Math.sin(i / (n - 1) * 3.14) * .2 : Math.sin(i * .9) * .12))), dy: 0, id }); L.vsetko += L.vtaky[id].n; x += n * 62 + 90;
      if (sk % 2) { const v0 = .22 + r() * .5; V.push({ d: 'vietor', x: x + 40, dl: 420, y: v0, k: (r() - .5) * .34 }); x += 200; } V.push({ d: 'mrak', x: x + 150, y: .2 + r() * .6, s: .85 + r() * .4, z: 0 }); if (!mala) V.push({ d: 'mrak', x: x + 330, y: .2 + r() * .6, s: .7 + r() * .3, z: 0 }); x += mala ? 300 : 330; }
    if (!pokladTeraz(o, 1)) V.push({ d: 'pok', x: L.dl * (.42 + r() * .2), y: r() < .5 ? .1 : .9 });
    const dal = rad(5).map(i => [i * 420 + r() * 160, .3 + r() * .4, .5 + r() * .5]), more = rad(12).map(i => [i * 150 + r() * 60, r(), 1 + r() * .5]), poz = rad(9).map(i => [r() * 1600, .06 + r() * .8, .5 + r() * .5, i % 2]), pr = rad(26).map(() => [r() * 900, r(), .4 + r()]), F = [['#C9FBF6', '#EFE2FF', '#FFDDEB'], ['#C9F2FB', '#E9FBFF'], ['#FFE6C2', '#FFD0A8'], ['#E3A0C9', '#FFC98B', '#B07AD6'], ['#FFFFFF', '#E4F4FF'], ['#FFE2A8', '#D8DAE8']][o];
    const kresli = (s, X, Y, m = 1, u = 0, sx = 1, sy = 1) => { if (!s.ok) return; x2.save(); x2.translate(X, Y); if (u) x2.rotate(u); x2.scale(m * sx, m * sy); x2.drawImage(s.im, s.x, s.y, s.w, s.h); x2.restore(); };
    const bod = e => { const b = cv.getBoundingClientRect(); L.cx = Math.max(.12, Math.min(.72, (e.clientX - b.left) / b.width)); L.cy = Math.max(.08, Math.min(.9, (e.clientY - b.top) / b.height)); L.pouz = true; };
    cv.onpointerdown = e => { L.drzi = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* nič */ } bod(e); }; cv.onpointermove = e => { if (L.drzi || e.pointerType === 'mouse') bod(e); }; cv.onpointerup = cv.onpointercancel = () => { L.drzi = false; };
    cv.onkeydown = e => { const k = { ArrowUp: [0, -.09], ArrowDown: [0, .09], ArrowLeft: [-.08, 0], ArrowRight: [.08, 0] }[e.key]; if (k) { e.preventDefault(); L.cx = Math.max(.12, Math.min(.72, L.cx + k[0])); L.cy = Math.max(.08, Math.min(.9, L.cy + k[1])); L.pouz = true; } };
    const hore = 62; const Yv = v => hore + (H - hore - 20) * v.y + (v.dy || 0) * M; const predne = rad(8).map(i => [i * 230 + r() * 90, 1.5 + r() * .7]); let posl = 0, raf = 0; const z = K.znak;
    const krok = t => {
      if (!zije(z)) return; raf = requestAnimationFrame(krok); if (document.hidden) { posl = t; return; } const dt = Math.min(.05, (t - (posl || t)) / 1000); posl = t; L.t += dt;
      // pohyb lode: pružina za prstom, vietor popoženie, oblak odrazí
      let vietor = 0; const X = W * L.sx, Y = hore + (H - hore - 20) * L.y; const ax = (L.cx - L.sx) * 9 - L.vx * 4.6, ay = (L.cy - L.y) * 16 - L.vy * 6; L.vx += ax * dt; L.vy += ay * dt;
      for (const v of V) if (v.d === 'vietor') { const wx = L.x + X / M; if (wx > v.x && wx < v.x + v.dl) { const f = (wx - v.x) / v.dl, yy = hore + (H - hore - 20) * (v.y + Math.sin(f * 3.14) * v.k); if (Math.abs(yy - Y) < 56 * M) { vietor = 1; L.vy += ((yy - Y) / H) * 9 * dt; if (!v.bol) { v.bol = 1; hraj('mj-vietor'); } } } }
      L.rych = (L.rych || 190) + ((L.kon ? 120 : vietor ? 400 : mala ? 175 : 205) - (L.rych || 190)) * Math.min(1, dt * 3); L.sx = Math.max(.1, Math.min(.74, L.sx + L.vx * dt)); L.y = Math.max(.04, Math.min(.94, L.y + L.vy * dt)); L.x += L.rych * dt; if (L.odraz > 0) L.odraz -= dt;
      const zost = L.dl - L.x; if (!L.kon && zost < W / M * .75) { L.kon = 1; L.drzi = false; } if (L.kon) { L.cx = .46; L.cy = .3; }
      // zrážky
      for (const v of V) { if (v.pre) continue; const vx = (v.x - L.x) * M, vy = Yv(v), dx = vx - X, dy = vy - (Y + 4 * M); if (v.d === 'sv' && Math.abs(dx) < 62 * M && Math.abs(dy) < 62 * M) { v.pre = 1; L.isk++; L.puls = 1; hraj('mj-svetlo'); L.stopa.push([vx, vy, 0]); for (let i = 0; i < 4; i++) { const a = i * 1.57 + L.isk; L.isky.push([vx, vy, Math.cos(a) * 130 * M - 60, Math.sin(a) * 130 * M, 0]); } q('.x-majak-lista b').textContent = L.isk; const s = L.vtaky[v.id]; if (++s.ma === s.n && L.vtaky.filter(a => a.on).length < 5) { s.on = true; s.x = -60; s.y = vy; hraj('mj-pipi'); } }
        if (v.d === 'pok' && Math.hypot(dx, dy) < 82 * M) { v.pre = 1; hraj('mj-poklad'); poklad(o, 1); L.stopa.push([vx, vy, 0, 1]); toast('Poklad: ' + OST[o].poklad[1]); }
        if (v.d === 'mrak' && L.odraz <= 0 && Math.abs(dx) < (70 * v.s + 44) * M && Math.abs(dy) < (24 * v.s + 46) * M) { L.odraz = .5; v.z = 1; L.vy += (dy > 0 ? -1 : 1) * .95; L.vx -= .2; hraj('mj-mrak'); } if (v.z > 0) v.z = Math.max(0, v.z - dt * 1.6); }
      q('.x-majak-lista i').style.transform = `scaleX(${f1(Math.min(1, L.x / (L.dl - 200)) * 100) / 100})`;
      // kreslenie
      x2.setTransform(D2, 0, 0, D2, 0, 0); x2.clearRect(0, 0, W, H); const pas = W + 300;
      for (const [a, b, s, n] of poz) kresli(n ? SP.ob2 : SP.ob3, ((a - L.x * .22 * s) % pas + pas) % pas - 150, hore + (H - hore) * b, s * M * .8);
      for (const [a, b, s] of dal) kresli(SP.sil, ((a - L.x * .1) % 2100 + 2100) % 2100 * M - 80, hore + (H - hore) * b, s * M * 1.1); for (const [a, b, s] of more) kresli(b < .5 ? SP.ob2 : SP.ob3, ((a - L.x * .42) % 1800 + 1800) % 1800 * M - 160 * M, H - 6 * M, s * M * 1.5);
      const oi = (L.dl + 60 - L.x) * M; if (oi < W + 300) kresli(SP.ost, Math.max(W * .5, oi) - 200 * M * .9, H * .52 - 190 * M * .9 + (L.kon ? 0 : 30), M * .9);
      x2.lineCap = 'round'; for (const v of V) if (v.d === 'vietor') { const vx = (v.x - L.x) * M; if (vx > W + 40 || vx + v.dl * M < -40) continue; for (let i = 0; i < 9; i++) { const f0 = ((i * .37 + L.t * 1.1) % 1.2) - .1, od = (i % 5 - 2) * 13 * M; x2.beginPath(); for (let j = 0; j <= 6; j++) { const f = Math.max(0, Math.min(1, f0 + j * .028)), yy = hore + (H - hore - 20) * (v.y + Math.sin(f * 3.14) * v.k) + od; x2[j ? 'lineTo' : 'moveTo'](vx + f * v.dl * M, yy); } x2.strokeStyle = `rgba(255,255,255,${.85 - Math.abs(i % 5 - 2) * .2})`; x2.lineWidth = (5 - Math.abs(i % 5 - 2)) * M; x2.stroke(); } }
      pr.forEach(([a, b, s], i) => { const px = ((a - L.x * (.5 + s * .4)) * M % (W + 40) + W + 40) % (W + 40) - 20, py = (b * H + (o === 4 || o === 3 ? L.t * 26 * s : o === 1 ? L.t * 60 * s : Math.sin(L.t + i) * 8)) % H; x2.fillStyle = F[i % F.length]; x2.globalAlpha = .75; const m = 4.5 * s * M; x2.beginPath(); if (o === 0) { x2.moveTo(px, py - m * 1.6); x2.lineTo(px + m, py); x2.lineTo(px, py + m * 1.6); x2.lineTo(px - m, py); } else if (o === 3) x2.ellipse(px, py, m * 1.5, m * .8, L.t + i, 0, 6.3); else if (o === 1) x2.ellipse(px, py, m * .5, m * 1.3, .3, 0, 6.3); else x2.arc(px, py, m * .8, 0, 6.3); x2.fill(); x2.globalAlpha = 1; });
      for (const v of V) { const vx = (v.x - L.x) * M; if (v.pre || vx < -140 * M || vx > W + 160 * M) continue; const vy = Yv(v); if (v.d === 'mrak') kresli(SP.ob, vx, vy + 26 * v.s * M, v.s * M, 0, 1 + v.z * .18 * Math.sin(v.z * 18), 1 - v.z * .2 * Math.sin(v.z * 18)); else if (v.d === 'sv') kresli(SP.sv, vx, vy, .62 * M); else if (v.d === 'pok') kresli(SP.pok, vx, vy, .95 * M); }
      L.vtaky.filter(a => a.on).forEach((a, i) => { const cx = X - (118 + i * 42) * M, cy = Y - (i % 2 ? -20 : 34) * M + Math.sin(L.t * 3 + i) * 6; a.x += (cx - a.x) * Math.min(1, dt * 3); a.y += (cy - a.y) * Math.min(1, dt * 3); kresli(Math.floor(L.t * 7 + i) % 2 ? SP.v1 : SP.v2, a.x, a.y, .85 * M); });
      kresli(vietor && Math.floor(L.t * 9) % 2 || L.odraz > 0 ? SP.lod2 : SP.lod, X, Y + 42 * M, .62 * M, Math.max(-.22, Math.min(.22, L.vy * .22 + (vietor ? -.05 : 0))), 1 + Math.max(0, L.odraz) * .24 * Math.cos(L.odraz * 22) + L.puls * .05 * Math.sin(L.puls * 9), 1 - Math.max(0, L.odraz) * .28 * Math.cos(L.odraz * 22) - L.puls * .05 * Math.sin(L.puls * 9)); L.puls = Math.max(0, L.puls - dt * 2.4);
      L.isky = L.isky.filter(s => (s[4] += dt * 2.2) < 1); x2.fillStyle = '#FFF6D2'; for (const s of L.isky) { s[0] += s[2] * dt; s[1] += s[3] * dt; s[3] += 150 * dt; const m = 9 * M * (1 - s[4]); x2.beginPath(); x2.moveTo(s[0], s[1] - m); x2.lineTo(s[0] + m * .3, s[1] - m * .3); x2.lineTo(s[0] + m, s[1]); x2.lineTo(s[0] + m * .3, s[1] + m * .3); x2.lineTo(s[0], s[1] + m); x2.lineTo(s[0] - m * .3, s[1] + m * .3); x2.lineTo(s[0] - m, s[1]); x2.lineTo(s[0] - m * .3, s[1] - m * .3); x2.fill(); }
      for (const [a, s] of predne) kresli(SP.ob, ((a - L.x * .8) % 1840 + 1840) % 1840 * M - 230 * M, H + 52 * M, s * M * 1.4);
      L.stopa = L.stopa.filter(s => (s[2] += dt * 2.4) < 1); for (const [a, b, f, vel] of L.stopa) { x2.strokeStyle = `rgba(255,246,201,${1 - f})`; x2.lineWidth = 5 * (1 - f) + 1; x2.beginPath(); x2.arc(a, b, (16 + f * (vel ? 90 : 34)) * M, 0, 6.3); x2.stroke(); }
      if (!L.pouz && L.t < 6) { const a = Math.sin(L.t * 2.4) * .16; x2.globalAlpha = Math.min(1, L.t); x2.strokeStyle = '#fff'; x2.lineWidth = 4 * M; x2.setLineDash([1, 12]); x2.beginPath(); x2.moveTo(X + 120 * M, Y - .17 * H); x2.lineTo(X + 120 * M, Y + .17 * H); x2.stroke(); x2.setLineDash([]); kresli(SP.ruka, X + 120 * M, Y + a * H, .8 * M); x2.globalAlpha = 1; }
      if (L.x > L.dl - (W * .46) / M + 40 && !L.dole) { L.dole = 1; daj('let' + (o + 1)); prejdi('mraky', () => otvorOstrov(o, null, { pristan: 1 })); }
    }; raf = requestAnimationFrame(krok); K.stop = () => { cancelAnimationFrame(raf); K.naVelkost = null; }; cv.focus({ preventScroll: true });
  }

  /* ---------- ostrov ---------- */
  const REC = [
    { u: 'Ahoj! Bez svetla sú moje zrkadlá slepé. Oprav ich, prosím.', b: 'Všetko sa leskne! Len moje mláďa sa niekam skrylo. Nájdeš ho?', f: 'Ďakujem! Teraz otvor krištáľovú vežu. V nej sa skrýva svetlo.', d: 'Svetlo je tvoje. Nech maják zase žiari!' },
    { u: 'Ahoj! Voda sa zamotala. Pomôž mi s plťou a farbami.', b: 'Voda zase tečie! Ale kde je moje mláďa? Určite sa šprihá v úkryte.', f: 'Tu si! Svetlo leží vo veľkej mušli pri vodopáde.', d: 'Svetlo je tvoje. Pošli mi z majáka zamávanie!' },
    { u: 'Haló, haló! Na mojom ostrove nikoho nevidno, len počuť.', b: 'Krásne to znie! Počuješ to chichotanie? To je moje mláďa v úkryte.', f: 'Našiel sa! Zvony v skale strážia svetlo. Skús ich zobudiť.', d: 'Svetlo je tvoje. Haló, haló, šťastnú cestu!' },
    { u: 'Ahoj. Na slnku ma bolia oči, chodím len tieňom. Poradíš mi?', b: 'Výborne! Moje mláďa sa rado hrá na schovávačku. Kde asi je?', f: 'Tu si, ty tôňa! Poď do divadla, svetlo je za oponou.', d: 'Svetlo je tvoje. Aj tiene ho potrebujú.' },
    { u: 'Ahoj! Hviezdy sa mi rozsypali po oblohe. Poskladáme ich?', b: 'Ako svietia! Len moje mláďa spí niekde v snehu. Pohľadaj ho.', f: 'Dobré ránko! Vo hvezdárni sa točí obloha a v nej je svetlo.', d: 'Svetlo je tvoje. Uvidím ho aj ďalekohľadom!' },
    { u: 'Vitaj! Všetko sa mi zaseklo. Vieš opraviť stroje?', b: 'Točí sa to! Moje mláďa sa zase hrá medzi súčiastkami. Nájdeš ho?', f: 'Tu si, uličník! Svetlo je vo vozíku pod mlynom. Pusť ho von.', d: 'Svetlo je tvoje. Stroje ti tlieskajú kolieskami!' }];
  REC[1].b = 'Voda zase tečie! Ale kde je moje mláďa? Určite čľapká v úkryte.'; REC[2].f = 'Hurá, našlo sa! Zvony v skale strážia svetlo. Skús ich zobudiť.'; REC[3].f = 'Hurá, našlo sa! Poď do divadla, svetlo je za oponou.'; REC[5].f = 'Hurá, našlo sa! Svetlo je vo vozíku pod mlynom. Pusť ho von.';
  const skryse = o => { const r = nahoda([K.dieta, veci().kolo, 'skrys', o].join('/')), v = r.mix(rad(6)); return { b: v[0], p: v[1] }; }; // kde je mláďa a kde poklad
  // x.pristan = loď práve priletela, x.hotova = práve vyriešená zastávka (h1 h2 h3 f v)
  function otvorOstrov(o, po, x = {}) {
    const h3 = tri(o), b = ma(okl(o, 'b')), f = hotO(o), sk = skryse(o), n = HL.filter(h => ma(okl(o, h))).length + (f ? 1 : 0), M = MIESTA; zapis(m => { m.kde = 'ostrov-' + (o + 1); }); lokDaj({ kde: 'o' + o, h: null });
    const znacka = (x, y, k) => { const hot = ma(okl(o, k)), za = k === 'f' && !(h3 && b); return g(x, y, 1, hot ? `<g ${O} stroke-width="2.600"><circle r="13" fill="#5BC56B"/><path d="M-6 0L-2 5L7-5" fill="none" style="stroke:#fff" stroke-width="4"/></g>` : za ? `<g ${O} stroke-width="2.600"><circle r="13" fill="#D9D2EC"/>${p('M-6-1H6V7H-6Z', '#8882B0')}${c('M-4-1V-5a4 4 0 0 1 8 0V-1', 2.4)}</g>` : `${ziara(0, 0, 34, '#FFE58A')}<g ${O} stroke-width="3"><circle r="16" fill="#FFC533"/>${p('M-5-8L8 0L-5 8Z', '#FFFDF8')}</g>`); };
    const spot = (x, y, a, t, d = 64, tr = '') => btn(a, '', `aria-label="${t}" style="left:${f1(x / 4.8)}%;top:${f1(y / 5.2)}%;--d:${f1(d / 4.8)}%"`, 'x-majak-spot ' + tr);
    const Zp = { h1: [M.h1[0], M.h1[1] - 68], h2: [M.h2[0], M.h2[1] - 74], h3: [M.h3[0], M.h3[1] - 66], f: [240, 26] };
    const html = `${obloha(2 + o, f)}${nadpis(OST[o].n, `<span class="x-majak-kusky">${rad(4).map(i => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</span>`)}<div class="x-majak-ostrov" style="--sv:${n}"><div class="x-majak-ram">
      ${svgPl('0 0 480 520', ostrov(o), 'x-majak-krajina')}<div class="x-majak-svit"></div>${svgPl('0 0 480 520', `<g class="x-majak-k" data-k="o">${ZV.zviera(o, M.o[0], M.o[1] - 8, .74, f ? 2 : 1)}</g>${b ? `<g class="x-majak-k" data-k="b">${ZV.mlada(o, M.o[0] + 46, M.o[1] - 1, .5, 2)}</g>` : ''}${HL.concat('f').map(k => `<g class="x-majak-zn" data-k="${k}">${znacka(...Zp[k], k)}</g>`).join('')}<g data-k="skr"></g>`, 'x-majak-vrch')}
      ${HL.map((k, i) => spot(M[k][0], M[k][1] - 22, 'had-' + k, `Hádanka ${i + 1}${ma(okl(o, k)) ? ', hotová' : ''}`, 88)).join('')}${spot(240, 150, 'had-f', f ? 'Finále, hotové' : h3 && b ? 'Finále ostrova' : 'Finále, zatiaľ zamknuté', 120)}${M.s.map(([x, y], i) => spot(x, y - 14, 'skrys-' + i, 'Pozrieť do úkrytu', 62)).join('')}${spot(M.o[0], M.o[1] - 44, 'obyv', ZV.MENA[o], 78)}<div class="x-majak-pristan">${svgPl('-130 -160 250 220', ZV.lod())}</div></div></div>`;
    obrazovka('ostrov', html, () => { K.o = o; ambient(o); if (h3 && !b) napoveda(o, sk.b); }, () => prejdi('von', () => mapa(o)));
    let d = 0; const zv = [q('.x-majak-vrch [data-k="o"]'), q('.x-majak-vrch [data-k="b"]')], raduj = (d = 0, n = 1) => { skok(zv[0], 26, 480, d, n); if (zv[1]) skok(zv[1], 22, 400, d + 130, n); };
    if (x.pristan) { d = 1050; animuj(q('.x-majak-pristan'), [{ transform: 'translate(-90%, -120%) rotate(9deg)' }, { transform: 'translate(-90%, -120%) rotate(9deg)', offset: .22, easing: 'cubic-bezier(.2, .6, .4, 1)' }, { transform: 'translate(4%, 7%) rotate(-5deg) scale(1.04, .95)', offset: .74 }, { transform: 'translate(0, -3%) rotate(1.5deg) scale(.99, 1.02)', offset: .88 }, { transform: 'none' }], 1450); cas(() => hraj('mj-pristal'), 700); raduj(980); }
    // opravená zastávka poskočí, dostane fajku, rozleje sa z nej svetlo a zvieratá sa tešia
    if (x.hotova && x.hotova !== 'v') { d = 900; const zn = q(`.x-majak-zn[data-k="${x.hotova}"]`), st1 = q(`.x-majak-krajina [data-k="${x.hotova}"]`), [bx, by] = stredEl(q(`[data-x="majak:had-${x.hotova}"]`)); animuj(zn, [{ transform: 'scale(0)' }, { transform: 'scale(0)', offset: .35 }, { transform: 'scale(1.5) rotate(12deg)', offset: .65 }, { transform: 'scale(.9)', offset: .84 }, { transform: 'none' }], 900); if (st1) { st1.style.transformBox = 'fill-box'; st1.style.transformOrigin = '50% 100%'; skok(st1, 16, 520, 240); } cas(() => { zablesk(bx, by, 90); hraj('mj-sklo'); }, 420); animuj(q('.x-majak-svit'), [{ opacity: 0 }, { opacity: .85, offset: .4 }, { opacity: 0 }], 1300, { delay: 200 }); raduj(420, 2); }
    { const L = ['h1', 'h2', 'h3', 'f'].filter(h => !ma(okl(o, h))); if (x.pristan && L[0] === 'h1') vopred(o, L.shift()); L.forEach((h, i) => cas(() => vopred(o, h), 1500 + d + i * 300)); } // po prílete je prvá hotová ešte pod oblakmi
    if (po) cas(po, 350 + (d ? d - 100 : 0)); else cas(() => povedz(o), 450 + d);
  }
  // hľadanie mláďaťa: po chvíli sa úkryt pohne, neskôr naň ukáže ruka (menšia verzia skôr)
  function napoveda(o, i, n = 0) {
    cas(() => { if (ma(okl(o, 'b'))) return; const el = q(`.x-majak-krajina [data-k="s${i}"]`), [x, y] = MIESTA.s[i], b = stredEl(q(`[data-x="majak:skrys-${i}"]`)); if (el) { el.style.transformOrigin = `${x}px ${y}px`; animuj(el, [{ transform: 'none' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg)' }, { transform: 'none' }], 360, { iterations: 2 }); } hraj('mj-pipi');
      if (n >= (K.mala ? 1 : 2) || tiche()) { zrusRuku(); const d = document.createElement('div'); d.innerHTML = ZV.ruka(); const r = d.firstElementChild; K.el.appendChild(r); r.style.transform = `translate(${f1(b[0])}px, ${f1(b[1])}px)`; animuj(r, [{ transform: `translate(${f1(b[0])}px, ${f1(b[1] + 22)}px)`, opacity: 0 }, { transform: `translate(${f1(b[0])}px, ${f1(b[1])}px)`, opacity: 1 }], 400); cas(zrusRuku, 3000); } napoveda(o, i, n + 1); }, K.mala ? 6000 : 15000);
  }
  function povedz(o) {
    const n = HL.filter(h => ma(okl(o, h))).length, b = ma(okl(o, 'b')), f = hotO(o); if (f) { const v = ma(okl(o, 'v')); return bublina(o, REC[o].d, (v ? '' : btn('had-v', K.mala ? 'Ešte jedna' : 'Ťažšia výzva', '', 'btn')) + btn('domov', 'Letíme ďalej', '', 'btn dve'), { e: 2 }); }
    if (n === 3 && b) return bublina(o, REC[o].f, btn('had-f', 'Ideme', '', 'btn')); if (n === 3) return bublina(o, REC[o].b, '', { e: 0 }); if (!n) return bublina(o, REC[o].u); return bublina(o, n === 1 ? 'To sa podarilo! Ešte dve.' : 'Skvelé! Ešte jedna.', '', { e: 2 });
  }
  function skrys(i) {
    const o = K.o, sk = skryse(o), el = q(`.x-majak-krajina [data-k="s${i}"]`), [x, y] = MIESTA.s[i], hl = tri(o) && !ma(okl(o, 'b')); hraj('mj-skrys'); zavriBub();
    if (el) { el.style.transformOrigin = `${x}px ${y}px`; animuj(el, [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'none' }], 420); }
    const vrch = q('[data-k="skr"]'), ukaz = (v, ms, f) => { vrch.innerHTML = `<g transform="translate(${x} ${y - 18})"><g class="x-majak-vyk">${v}</g></g>`; animuj(vrch.querySelector('.x-majak-vyk'), [{ transform: 'translateY(26px) scale(.3)', opacity: 0 }, { transform: 'translateY(14px) scale(1.2, .7)', opacity: 1, offset: .2 }, { transform: 'translateY(-34px) scale(.88, 1.16)', offset: .5 }, { transform: 'scale(1.18, .82)', offset: .72 }, { transform: 'translateY(-7px) scale(.97, 1.04)', offset: .86 }, { transform: 'none' }], 640); cas(() => { if (f) f(); }, ms); }, bod = () => stredEl(q(`[data-x="majak:skrys-${i}"]`));
    if (i === sk.b && hl) { daj(okl(o, 'b')); hraj('mj-hura'); zablesk(...bod()); skok(q('.x-majak-vrch [data-k="o"]'), 30, 480, 260, 2); return ukaz(ZV.mlada(o, 0, 6, .7, 2), 1500, () => { otvorOstrov(o, () => bublina(o, REC[o].f, btn('had-f', 'Ideme', '', 'btn'), { e: 2 })); }); }
    if (i === sk.p && !pokladTeraz(o, 0)) { poklad(o, 0); hraj('mj-poklad'); zablesk(...bod()); return ukaz(ZV.poklad(o, 0, 0, -10, 1.1), 1700, () => { vrch.innerHTML = ''; toast('Poklad: ' + OST[o].poklad[0]); }); }
    if (i === sk.b && !hl && !ma(okl(o, 'b'))) hraj('mj-pipi'); // niekto sa chichoce, ešte sa neukáže
    ukaz(rad(3).map(k => `<g transform="translate(${(k - 1) * 16} ${-6 - k % 2 * 10})">${[mStar4(0, 0, 7, '#fff'), MK.kvet(0, 6, '#FFD24D', .8), mStar4(0, 0, 6, '#FFE9A0')][(k + i) % 3]}</g>`).join(''), 700, () => { vrch.innerHTML = ''; });
  }

  /* ---------- hádanka ---------- */
  // hádanky ostrova sa vymyslia vopred, po jednej, kým sa dieťa pozerá na ostrov; otvorenie potom nezaváha ani na slabom telefóne
  const HV = new Map();
  function vopred(o, h) { const k = [K.dieta, veci().kolo, o, h, K.mala].join('/'); if (!HV.has(k)) HV.set(k, JSON.stringify(hadanka(K.dieta, veci().kolo, o, h, K.mala))); return JSON.parse(HV.get(k)); }
  function otvorHadanku(o, h, obnova) {
    if (h === 'f' && !(tri(o) && ma(okl(o, 'b'))) && !hotO(o)) { hraj('mj-nie'); return bublina(o, tri(o) ? REC[o].b : 'Tu je svetlo. Najprv mi pomôž s tromi hádankami.', '', { e: 1 }); }
    if (h === 'v' && !hotO(o)) return; const kolo = veci().kolo, znova = !!ma(okl(o, h)); if (!obnova && !znova) obnova = (lok().roz || {})[rozK(o, h, K.mala)]; if (obnova && obnova.g !== GEN) obnova = null; const zr = obnova ? obnova.zr || 0 : znova ? Date.now() % 1e6 || 1 : 0, X = zr ? hadanka(K.dieta + '*' + zr, kolo, o, h, K.mala) : vopred(o, h);
    const B = { ...X, o, h, zr, znova, mala: K.mala, tiche: tiche(), hist: obnova && Array.isArray(obnova.hist) ? obnova.hist : [], hraj, cas, v: null, casT: Date.now() }; B.zac = JSON.stringify(B.s); if (obnova && obnova.s) B.s = obnova.s; B.pom = obnova && obnova.pom || !zr && ma(okl(o, h) + 'n' + (K.mala ? 'm' : 'v')) ? 1 : 0; const u = U[B.druh];
    const text = u.txt && u.txt(B) || (B.druh === 'prudy' && B.z.lampy.length ? u.textL : u.text); B.raduj = () => reaguj('dobre'); B.reaguj = reaguj; B.povedz = t => toast(t);
    const html = `<div class="x-majak-pozadie x-majak-poz${o}">${svgPl('0 0 1000 1000', pozadie(o), '', 'xMidYMid slice')}</div>${nadpis(h === 'v' ? 'Výzva' : h === 'f' ? 'Finále' : OST[o].n, btn('citajulohu', ikn('zvuk'), 'aria-label="Prečítať úlohu"'))}
      <p class="x-majak-uloha">${text}</p><div class="x-majak-pole"><div class="x-majak-luce">${svgPl('-100 -100 200 200', LUCE)}</div><svg id="x-majak-svg" role="img" aria-label="${esc(text)}"></svg></div>
      <footer class="x-majak-dole"><div class="x-majak-divak">${divak(o, 1)}</div>${btn('krokspat', `${ikn('znova')}<span>Krok späť</span>`, 'aria-label="O krok späť"')}${btn('odznova', `${ikn('zavriet')}<span>Odznova</span>`, 'aria-label="Odznova"')}${btn('pomoc', '', '', 'x-majak-tl x-majak-pomoc')}</footer>`;
    obrazovka('hadanka', html, () => { K.B = B; B.text = text; vykresli(); pridajDotyk(); ambient(o); uloz(); animuj(q('.x-majak-divak'), [{ transform: 'translateY(70%) scale(.8)', opacity: 0 }, { transform: 'translateY(-8%) scale(1.04)', opacity: 1, offset: .7 }, { transform: 'none' }], 460, { delay: 220, fill: 'backwards' }); }, () => prejdi('von', () => otvorOstrov(o))); K.o = o;
    // ukážka ťahu: menšia vždy na začiatku, väčšia pri prvom stretnutí s druhom hádanky
    const vid = S.get('x-majak-vid-' + K.dieta, []); if (JSON.stringify(B.s) === B.zac && (B.mala || !vid.includes(B.druh))) cas(() => rukaUkaz(1), 900); if (!vid.includes(B.druh)) cas(() => precitaj(text), 400); if (!vid.includes(B.druh)) S.set('x-majak-vid-' + K.dieta, [...vid, B.druh]); necinnost();
  }
  // pozadie hádanky: zblízka z krajiny ostrova, rozmazané svetlom
  const pozadie = o => { const [a, b, t] = OST[o].P.s, [v] = OST[o].P.v; const r = nahoda('poz' + o); return `<rect width="1000" height="1000" fill="${b}"/><g fill="${t}" opacity=".5">${rad(9).map(i => `<path d="M${i * 130 - 60} 1000L${i * 130 - 20 + r.o(-20, 20)} ${r.o(520, 760)}L${i * 130 + 60} ${r.o(420, 640)}L${i * 130 + 130} 1000Z"/>`).join('')}</g><g fill="${a}" opacity=".5">${rad(8).map(i => `<path d="M${i * 150 - 80} 0L${i * 150 - 30} ${r.o(120, 260)}L${i * 150 + 30} ${r.o(60, 160)}L${i * 150 + 80} 0Z"/>`).join('')}</g>${ziara(500, 430, 520, v, .6)}<g transform="translate(-260 60) scale(3.2)" opacity=".3">${ostrov(o, { mapa: true })}</g><rect y="560" width="1000" height="440" fill="${b}" opacity=".45"/><path d="M0 1000V905Q120 868 250 900T520 890T780 902T1000 880V1000Z" fill="${OST[o].P.v[1]}" stroke="var(--mj-o)" stroke-width="5"/><path d="M0 918Q120 882 250 914T520 904T780 916T1000 894" fill="none" stroke="${v}" stroke-width="8" opacity=".8"/>`; };
  // zvieratko ostrova pozerá na hádanku: kývne pri ťahu, poteší sa z pokroku, pokrúti hlavou, keď sa ťah nedá
  const LUCE = rad(12).map(i => `<path d="M0 0L-7-98H7Z" transform="rotate(${i * 30})" fill="#FFF3C4" opacity="${i % 2 ? .5 : .85}"/>`).join(''), divak = (o, e) => svgPl('-54 -116 108 122', ZV.zviera(o, 0, 0, 1, e));
  function reaguj(co) {
    const el = q('.x-majak-divak'), B = K.B; if (!el || !B) return; const a = el.firstElementChild, tvar = e => { el.innerHTML = divak(B.o, e); return el.firstElementChild; };
    if (co === 'tah') { if (!(a.getAnimations && a.getAnimations().length)) animuj(a, [{ transform: 'none' }, { transform: 'rotate(3deg) scale(1.03, .96)' }, { transform: 'none' }], 240); return; }
    if (co === 'zle') { animuj(a, [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'none' }], 380); return; }
    clearTimeout(B.divT); skok(tvar(2), co === 'hura' ? 20 : 12, 440, 0, co === 'hura' ? 3 : 1); if (co !== 'hura') B.divT = cas(() => { if (K.B === B && !B.zamok) tvar(1); }, 1000);
  }
  function vykresli() {
    const B = K.B, svg = q('#x-majak-svg'), box = q('.x-majak-pole'); if (!B || !svg) return; const w = box.clientWidth, h = box.clientHeight, a = w / Math.max(1, h);
    if (a < 1) { B.W = 360; B.H = Math.max(430, Math.min(560, 360 / a)); } else { B.H = 340; B.W = Math.max(540, Math.min(640, 340 * a)); } B.na = B.W > B.H; B.uhol = null; B.bolo = false; B.svg = svg; svg.setAttribute('viewBox', `0 0 ${f1(B.W)} ${f1(B.H)}`); const uz = U[B.druh];
    svg.innerHTML = uz.kresli(B); const pam = {}; svg.querySelectorAll('[data-e]').forEach(el => { pam[el.dataset.e] = el; }); B.e = n => pam[n]; uz.obnov(B); tlacidla();
  }
  const rozK = (o, h, mala) => okl(o, h) + (mala ? 'm' : 'v');
  // s a hist sa dajú poslať vopred (nápoveda), aby odchod uprostred nič nestratil
  const uloz = (s, hist) => { const B = K.B, h = { g: GEN, o: B.o, h: B.h, mala: B.mala, zr: B.zr, s: s || B.s, hist: (hist || B.hist).slice(-60), pom: B.pom }; lokDaj({ h, roz: B.zr ? lok().roz : { ...lok().roz, [rozK(B.o, B.h, B.mala)]: h } }); };
  const tlacidla = () => { const B = K.B, p = q('.x-majak-pomoc'); q('[data-x="majak:krokspat"]').disabled = !B.hist.length; q('[data-x="majak:odznova"]').disabled = !B.hist.length && JSON.stringify(B.s) === B.zac; if (p.classList.contains('minuta') !== !!B.pom || !p.dataset.n) { p.dataset.n = 1; p.classList.toggle('minuta', !!B.pom); p.setAttribute('aria-label', B.pom ? 'Nápoveda je už minutá' : 'Nápoveda od Múdrej, jedna na hádanku'); p.innerHTML = `${mudra(B.pom ? 'stoji' : 'zvedava')}<span>${B.pom ? 'Minutá' : 'Nápoveda'}</span><u>${B.pom ? ikn('ok') : 1}</u>`; } };
  const bodPola = (svg, e) => { const m = svg.getScreenCTM(); return m ? [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d] : [0, 0]; };
  function pridajDotyk() {
    const svg = q('#x-majak-svg'), B = K.B, uz = U[B.druh]; let id = null, z0 = null, drz = false; const smie = () => !B.zamok && !B.radi && K.B === B;
    svg.onpointerdown = e => { if (id !== null || !smie()) return; id = e.pointerId; try { svg.setPointerCapture(id); } catch (x) { /* nič */ } z0 = bodPola(svg, e); drz = !!(uz.dole && uz.dole(B, ...z0)); zrusRuku(); necinnost(); };
    svg.onpointermove = e => { if (e.pointerId !== id || !smie()) return; if (drz && uz.pohyb) { const t = uz.pohyb(B, ...bodPola(svg, e)); if (t) urob(t); } };
    svg.onpointerup = e => { if (e.pointerId !== id) return; id = null; if (!smie()) return; const [x, y] = bodPola(svg, e); let t = null; if (drz) t = uz.hore ? uz.hore(B, x, y) : null; else if (uz.svih && Math.hypot(x - z0[0], y - z0[1]) > 26) t = uz.svih(B, x - z0[0], y - z0[1]); else t = uz.tuk(B, x, y); drz = false; if (t) urob(t); };
    svg.onpointercancel = e => { if (e.pointerId !== id) return; id = null; if (drz) { drz = false; svg.querySelectorAll('.tahany').forEach(x => x.classList.remove('tahany')); svg.querySelectorAll('.x-majak-tram, .x-majak-slnko').forEach(x => { x.style.transition = ''; }); if (B.e('prst')) B.e('prst').innerHTML = ''; uz.obnov(B); } };
  }
  function urob(t) {
    const B = K.B, Dr = D[B.druh], uz = U[B.druh]; if (B.zamok) return; const pred = B.s, n = Dr.tah(B.z, pred, t);
    if (!n) { hraj('mj-nie'); reaguj('zle'); animuj(q('#x-majak-svg'), [{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 180); uz.obnov(B); return; }
    B.hist.push(pred); B.s = n; if (B.pl && JSON.stringify(B.pl.ts[0]) === JSON.stringify(t)) { B.pl.ts.shift(); B.pl.k = JSON.stringify(n); } else B.pl = null; hraj(uz.zvuk); reaguj('tah'); const ms = uz.obnov(B, pred, t) || 0; uloz(); tlacidla(); necinnost();
    if (Dr.hotovo(B.z, n)) { B.zamok = true; clearTimeout(B.nec); zapisHotovo(B); cas(vyriesene, Math.max(260, ms)); } else if (ms) { B.zamok = true; cas(() => { B.zamok = false; }, Math.min(ms, 1100)); }
  }
  function plan() { const B = K.B, k = JSON.stringify(B.s); if (!B.pl || B.pl.k !== k || !B.pl.ts.length) B.pl = { k, ts: D[B.druh].plan(B.z, B.s) }; return B.pl.ts; }
  const krokSpat = () => { const B = K.B; if (B.zamok || B.radi || !B.hist.length) return; B.s = B.hist.pop(); B.pl = null; hraj('mj-tuk'); U[B.druh].obnov(B); uloz(); tlacidla(); };
  // Múdrej pomoc: ruka ukáže najbližší ťah
  const zrusRuku = () => { const r = K && q('.x-majak-ruka'); if (r) r.remove(); };
  const naObr = ([x, y]) => { const m = q('#x-majak-svg').getScreenCTM(), b = K.el.getBoundingClientRect(); return [x * m.a + m.e - b.left, y * m.d + m.f - b.top]; };
  // t = ukázať tento ťah; bez neho najbližší z plánu. Vráti, ako dlho ruka ide.
  const rada = () => { const Dr = D[K.B.druh]; return Dr.rada ? Dr.rada(K.B.z, K.B.s) : plan(); };
  function rukaUkaz(opak = 1, t = null) {
    const B = K.B; if (!B || B.zamok) return 0; zrusRuku(); t = t || rada()[0]; if (!t) return 0; if (t.spat) { let b = q('[data-x="majak:krokspat"]'); if (b.disabled) b = q('[data-x="majak:odznova"]'); if (!b.disabled) { animuj(b, [{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], 500, { iterations: 2 }); b.classList.add('ukaz'); setTimeout(() => b.classList.remove('ukaz'), 2600); } return 0; }
    const G = U[B.druh].gesto(B, t), b = (G.tah || G.tuky).map(naObr), d = document.createElement('div'); d.innerHTML = ZV.ruka(); const el = d.firstElementChild; K.el.appendChild(el); const T = ([x, y], s = 1) => `translate(${f1(x)}px, ${f1(y)}px) scale(${s})`; el.style.transform = T(b[0]); if (tiche()) { cas(zrusRuku, 3500); return 900; }
    const kf = [{ transform: T(b[0], 1.2), opacity: 0 }, { transform: T(b[0], 1.2), opacity: 1 }, { transform: T(b[0], .86), opacity: 1 }]; if (G.tah) kf.push({ transform: T(b[1], .86), opacity: 1 }, { transform: T(b[1], 1.15), opacity: 1 }); else { kf.push({ transform: T(b[0], 1.15), opacity: 1 }); if (b[1]) kf.push({ transform: T(b[1], 1.2), opacity: 1 }, { transform: T(b[1], .86), opacity: 1 }, { transform: T(b[1], 1.15), opacity: 1 }); } kf.push({ transform: T(b[b.length - 1], 1.15), opacity: 0 });
    const a = el.animate(kf, { duration: G.tah || b[1] ? 1900 : 1300, iterations: opak, easing: 'ease-in-out', fill: 'forwards' }); a.onfinish = () => el.remove(); return (G.tah || b[1] ? 1900 : 1300) * opak;
  }
  // jedna nápoveda na hádanku: Múdra urobí jeden až tri správne ťahy, najviac štvrtinu zvyšku a nikdy nie posledný (ten len ukáže).
  // Keď cesta ďalej nevedie, zadarmo ukáže Krok späť. Minutá nápoveda sa hneď zapíše, Odznova ju nevráti.
  function pomoc() {
    const B = K.B, Dr = D[B && B.druh], s = q('.x-majak-pomoc'); if (!B || B.zamok || B.radi) return;
    if (B.pom) { hraj('mj-nie'); animuj(s, [{ transform: 'none' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 240); toast('Nápoveda je minutá. Skús krok späť alebo Odznova.'); return; }
    hraj('mudra'); let T = rada(); if (T[0] && T[0].spat) { rukaUkaz(); toast('Odtiaľto cesta nevedie. Skús krok späť.'); return necinnost(); }
    T = T.slice(0, Math.max(1, Math.min(3, Math.floor(T.length / 4)))); const S = [B.s]; for (const t of T) { const n = Dr.tah(B.z, S[S.length - 1], t); if (!n || Dr.hotovo(B.z, n)) break; S.push(n); }
    B.pom = 1; if (!B.zr) daj(okl(B.o, B.h) + 'n' + (B.mala ? 'm' : 'v')); uloz(S[S.length - 1], [...B.hist, ...S.slice(0, -1)]); tlacidla(); Mudra.reaguj(s, 'radost'); if (S.length < 2) { rukaUkaz(2); return necinnost(); }
    B.radi = true; B.v = B.druh === 'zrkadlo' ? B.v : null; U[B.druh].obnov(B); let i = 0; const dalsi = () => { if (K.B !== B) return; if (i >= S.length - 1) { B.radi = false; return necinnost(); } const t = T[i++], ms = rukaUkaz(1, t); cas(() => { zrusRuku(); if (B.druh === 'zrkadlo' && t.c) B.v = t.c; urob(t); cas(dalsi, 760); }, Math.max(500, ms - 250)); }; dalsi();
  }
  function necinnost() { const B = K.B; if (!B) return; clearTimeout(B.nec); B.nec = cas(() => { if (K.B !== B || B.zamok) return; const s = q('.x-majak-pomoc'); if (!B.pom && !B.radi) { Mudra.reaguj(s, 'zvedava'); animuj(s, [{ transform: 'none' }, { transform: 'translateY(-8px)' }, { transform: 'none' }], 500, { iterations: 2 }); } }, B.mala ? 25000 : 60000); }
  const CHVALA = ['Hotovo!', 'Podarilo sa!', 'Výborne!', 'To je ono!'];
  // zapíše sa hneď po poslednom ťahu, oslava príde potom: odchod uprostred nič nestratí
  function zapisHotovo(B) { const { o, h } = B, roz = { ...lok().roz }; B.nove = !ma(okl(o, h)); if (B.nove) { daj(okl(o, h)); if (h === 'v') poklad(o, 2); } delete roz[rozK(o, h, B.mala)]; lokDaj({ h: null, roz }); }
  function vyriesene() {
    const B = K.B, { o, h, nove } = B; hraj('mj-vyriesene'); vibruj([30, 40, 30]); const pole = q('.x-majak-pole'), [x, y] = stredEl(pole); zablesk(x, y, Math.min(pole.clientWidth, pole.clientHeight) * .5); Mudra.reaguj(q('.x-majak-pomoc'), 'oslava'); reaguj('hura');
    // pole sa nadvihne, spoza neho vyjdú lúče a zostane mäkké svetlo
    const lu = q('.x-majak-luce'); lu.classList.add('svieti'); animuj(lu.firstElementChild, [{ transform: 'scale(.35) rotate(-14deg)', opacity: 0 }, { transform: 'scale(1.05) rotate(10deg)', opacity: 1, offset: .4 }, { transform: 'scale(1.16) rotate(26deg)', opacity: 0 }], 1500); animuj(q('#x-majak-svg'), [{ transform: 'none' }, { transform: 'translateY(4px) scale(.975)', offset: .18 }, { transform: 'translateY(-9px) scale(1.035)', offset: .5 }, { transform: 'translateY(2px) scale(.995)', offset: .78 }, { transform: 'none' }], 640);
    let extra = ''; if (h === 'v' && nove) { extra = `<div class="x-majak-cena">${svgPl('-40 -40 80 80', ziara(0, 0, 40, '#FFE58A') + ZV.poklad(o, 2, 0, 0, .95))}<p>Poklad: ${OST[o].poklad[2]}</p></div>`; }
    cas(() => { if (h === 'f' && nove) return kusok(o); const el = document.createElement('div'); el.className = 'x-majak-hot'; el.innerHTML = `<div class="x-majak-hotk"><b>${CHVALA[Date.now() % 4]}</b>${extra}<div class="x-majak-tlac">${btn('naostrov', 'Ďalej', '', 'btn')}${B.znova ? btn('este', 'Ešte raz', '', 'btn dve') : ''}</div></div>`; pl().appendChild(el); animuj(el.firstChild, [{ transform: 'translateY(60px) scale(.86)', opacity: 0 }, { transform: 'translateY(-9px) scale(1.03)', opacity: 1, offset: .55 }, { transform: 'translateY(3px) scale(.99)', offset: .8 }, { transform: 'none' }], 460); skok(el.querySelector('.x-majak-cena svg'), 16, 500, 320); el.querySelector('.btn').focus({ preventScroll: true }); }, 750);
  }
  // finále ostrova: kúsok svetla vyjde z domu a letí do lode
  // finále ostrova: zotmie sa, z opraveného domu vyrazí svetlo, vyskočí kúsok majáka, zvieratá sa tešia a priletí preň loď
  const LUCEF = f => rad(10).map(i => `<path d="M0 0L${i % 2 ? '-6-92H6' : '-10-100H10'}Z" transform="rotate(${i * 36})" fill="${i % 2 ? '#FFF6D2' : f}" opacity="${i % 2 ? .55 : .8}"/>`).join('');
  function kusok(o) {
    const poz = (d, v) => `<g class="x-majak-vn x-majak-zem" data-k="${d}">${v}</g>`;
    const h = `${obloha(2 + o, 1)}<div class="x-majak-kus"><div class="x-majak-kuso">${svgPl('0 0 480 520', ostrov(o, { mapa: true }) + poz('kz', ZV.zviera(o, 318, 338, .84, 2)) + poz('km', ZV.mlada(o, 384, 340, .56, 2)))}</div><div class="x-majak-kust"></div><div class="x-majak-kusr"></div><div class="x-majak-kusl"><div>${svgPl('-100 -100 200 200', LUCEF(SVF[o]))}</div><div>${svgPl('-60 -60 120 120', svetielko(0, 6, 1.5, SVF[o]))}</div></div><div class="x-majak-kusd">${svgPl('-130 -160 250 220', ZV.lod())}</div><div class="x-majak-kusp"><h1>Kúsok svetla je náš!</h1><p>${pocetO()} zo 6</p>${btn('domov', 'K majáku', '', 'btn')}</div></div>`;
    obrazovka('kusok', h, () => {
      const [lu, sv] = q('.x-majak-kusl').children, T = 'translate(-50%, -50%)', z = q('[data-k="kz"]'), m = q('[data-k="km"]'); if (tiche()) return hraj('mj-poklad');
      animuj(q('.x-majak-kust'), [{ opacity: 0 }, { opacity: .82, offset: .14 }, { opacity: .82, offset: .3 }, { opacity: .3, offset: .36 }, { opacity: 0 }], 3000); animuj(q('.x-majak-kuso'), [{ transform: 'none' }, { transform: 'translateY(2.5%) scale(1.03, .96)', offset: .8 }, { transform: 'translateY(-2.5%) scale(.985, 1.03)', offset: .92 }, { transform: 'none' }], 1150, { easing: 'ease-in-out' });
      animuj(q('.x-majak-kusr'), [{ transform: 'scale(.1, .02)', opacity: 0 }, { transform: 'scale(.2, .3)', opacity: .9, offset: .2 }, { transform: 'scale(1)', opacity: 1, offset: .45 }, { transform: 'scale(1.5, 1)', opacity: 0 }], 1500, { delay: 800, fill: 'backwards' }); cas(() => hraj('mj-vietor'), 500);
      animuj(q('.x-majak-kusl'), [{ transform: T + ' translateY(95%) scale(.1)', opacity: 0 }, { transform: T + ' translateY(95%) scale(.3, .2)', opacity: 1, offset: .12 }, { transform: T + ' translateY(-28%) scale(.95, 1.18)', opacity: 1, offset: .5 }, { transform: T + ' translateY(7%) scale(1.14, .9)', offset: .7 }, { transform: T + ' translateY(-3%) scale(.98, 1.03)', offset: .86 }, { transform: T }], 1500, { delay: 850, fill: 'backwards', easing: 'ease-in-out' });
      animuj(lu, [{ transform: 'scale(.2) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1.25) rotate(10deg)', opacity: 1, offset: .35 }, { transform: 'scale(1) rotate(24deg)', opacity: .75 }], 2600, { delay: 1450, fill: 'both', easing: 'cubic-bezier(.2, .8, .3, 1)' });
      cas(() => { hraj('mj-poklad'); const [x, y] = stredEl(sv); zablesk(x, y, Math.min(innerWidth, innerHeight) * .36, SVF[o]); }, 1500); cas(() => { skok(z, 46, 520, 0, 3); skok(m, 40, 440, 140, 3); hraj('mj-hura'); }, 1700);
      animuj(q('.x-majak-kusd'), [{ transform: 'translate(120%, -90%) rotate(-10deg)' }, { transform: 'translate(-3%, 6%) rotate(5deg) scale(1.04, .95)', offset: .74 }, { transform: 'translate(0, -4%) rotate(-2deg)', offset: .88 }, { transform: 'none' }], 1500, { delay: 1700, fill: 'backwards', easing: 'cubic-bezier(.2, .6, .4, 1)' });
      const [n, p, b] = q('.x-majak-kusp').children; animuj(n, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.1, .92)', opacity: 1, offset: .55 }, { transform: 'scale(.98, 1.03)', offset: .8 }, { transform: 'none' }], 520, { delay: 1900, fill: 'backwards' }); animuj(p, [{ opacity: 0 }, { opacity: 1 }], 260, { delay: 2200, fill: 'backwards' }); animuj(b, [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'translateY(-4px)', opacity: 1, offset: .7 }, { transform: 'none' }], 380, { delay: 2400, fill: 'backwards' });
    }, () => mapa(o)); K.o = o;
  }
  // kúsok svetla skočí do lode a loď s ním odletí k majáku
  function odnesSvetlo() {
    const o = K.o, l = q('.x-majak-kusl'), d = q('.x-majak-kusd'), dalej = () => prejdi('mraky', () => mapa(o, o)); if (tiche()) return mapa(o, o); const [x, y] = stredEl(l), [a, b] = stredEl(d), T = 'translate(-50%, -50%)'; K.leti = 1; hraj('mj-svetlo');
    animuj(l, [{ transform: T }, { transform: T + ' scale(1.12, .86)', offset: .2 }, { transform: T + ` translate(${f1((a - x) * .5)}px, ${f1(Math.min(0, b - y) - 60)}px) scale(.7)`, offset: .6 }, { transform: T + ` translate(${f1(a - x)}px, ${f1(b - y)}px) scale(.16)` }], 560, { easing: 'ease-in-out', fill: 'forwards' });
    cas(() => { hraj('mj-sklo'); zablesk(a, b, 60, SVF[o]); animuj(d, [{ transform: 'none' }, { transform: 'translateY(9%) scale(1.07, .9)', offset: .22 }, { transform: 'translateY(-5%) scale(.97, 1.04)', offset: .4, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { transform: 'translate(-60%, -330%) rotate(-9deg)' }], 860, { fill: 'forwards' }); }, 540); cas(dalej, 1040);
  }

  /* ---------- maják ---------- */
  function majak() {
    const n = pocetO(); if (n < 6) { hraj('mj-tuk'); return bublina('m', n ? `Máme ${n} zo 6 svetiel. Letíme pre ďalšie!` : 'Maják je tmavý. Svetlá sú na ostrovoch.', '', { vyraz: 'premysla' }); } if (ma('maj')) return panorama();
    K.vloz = 0; obrazovka('majak', `${obloha(9)}${nadpis('Rozsvieť maják')}<div class="x-majak-velky"><div class="x-majak-ram">${svgPl('0 0 480 520', ZV.majak(0), 'x-majak-mv')}</div></div><div class="x-majak-svetla">${rad(6).map(i => btn('sv-' + i, svgPl('-34 -40 68 68', svetielko(0, 2, .95, SVF[i])), `aria-label="Vložiť ${i + 1}. svetlo"`, 'x-majak-sv')).join('')}</div>`, null, () => mapa());
  }
  function vlozSvetlo(i) {
    const b = q(`[data-x="majak:sv-${i}"]`); if (!b || b.disabled) return; b.disabled = true; const [x, y] = stredEl(b), r = q('.x-majak-mv').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .225, n = ++K.vloz; hraj('mj-svetlo'); if (n === 6) { daj('maj'); zapis(m => { m.s.hot = Math.min(9, Math.max(m.s.hot || 0, m.kolo + 1)); }); }
    const mv = q('.x-majak-mv'), hot = () => { mv.innerHTML = ZV.majak(n); mv.style.transformOrigin = '50% 88%'; zablesk(cx, cy, 60 + n * 14, SVF[i]); hraj('mj-sklo'); animuj(mv, [{ transform: 'none' }, { transform: `scale(${1 + .012 * n}, ${1 - .02 * n})`, offset: .25 }, { transform: `scale(${1 - .006 * n}, ${1 + .012 * n})`, offset: .55 }, { transform: 'scale(1.004, .996)', offset: .8 }, { transform: 'none' }], 520); if (n === 6) cas(rozsviet, 620); }, dx = cx - x, dy = cy - y, s = Math.sign(dx) || 1;
    // svetlo sa prikrčí, vyletí oblúkom okolo majáka a skočí do lampy; pri poslednom celý svet na chvíľu stíchne
    const a = animuj(b.firstElementChild, [{ transform: 'none' }, { transform: 'translateY(8px) scale(1.2, .8)', offset: .14 }, { transform: `translate(${f1(dx * .3 - s * 40)}px, ${f1(dy * .45)}px) scale(.95, 1.2)`, offset: .45 }, { transform: `translate(${f1(dx + s * 16)}px, ${f1(dy - 70)}px) scale(1.05)`, offset: .78 }, { transform: `translate(${f1(dx)}px, ${f1(dy)}px) scale(.42)`, opacity: .9 }], 820, { easing: 'ease-in-out', fill: 'forwards' }); if (a) a.onfinish = () => { b.classList.add('von'); if (K && K.scr === 'majak') hot(); }; else { b.classList.add('von'); hot(); }
  }
  const lucM = '<path d="M0 0L1200-190V190Z" fill="url(#x-majak-luc)"/><path d="M0 0L-1200-190V190Z" fill="url(#x-majak-luc)"/><defs><radialGradient id="x-majak-luc" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1100"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".9"/><stop offset=".5" stop-color="#FFE58A" stop-opacity=".4"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>';
  // tma cez celú obrazovku: pod ňou sa vymení obraz, takže príprava rozsvieteného sveta nie je vidno
  function rozsviet() { if (tiche()) return panorama(true); const t = q('.x-majak-tma'); if (t.getAnimations) t.getAnimations().forEach(a => a.cancel()); t.style.opacity = 1; animuj(t, [{ opacity: 0 }, { opacity: 1 }], 520, { easing: 'ease-in' }); cas(() => { panorama(true); }, 640); }
  function panorama(prvy) {
    const poz = (d, v) => `<g class="x-majak-vn x-majak-zem" data-k="${d}">${v}</g>`;
    obrazovka('panorama', `${obloha(1, 1)}<div class="x-majak-nocs"></div><div class="x-majak-mapa x-majak-pan">${rad(6).map(o => `<div class="x-majak-ost hotovy">${svgPl('0 0 480 520', ostrov(o, { mapa: true }) + poz('kz', ZV.zviera(o, 318, 338, .9, 2)) + poz('km', ZV.mlada(o, 384, 340, .62, 2)))}</div>`).join('')}<div class="x-majak-lucs">${svgPl('-1200 -200 2400 400', lucM)}</div><div class="x-majak-ost x-majak-maj">${svgPl('0 0 480 520', ZV.majak(6))}</div></div><div class="x-majak-lod2">${svgPl('-130 -160 250 220', ZV.lod())}</div><div class="x-majak-zaver"><h1>Svet zase svieti!</h1><div class="x-majak-tlac">${btn('kolo', 'Nové kolo', '', 'btn')}${btn('poklady', 'Poklady', '', 'btn dve')}${btn('namapu', 'Na mapu', '', 'btn dve')}</div></div>`, () => {
      rozloz(); const mj = q('.x-majak-maj'), m = mj._s, l = q('.x-majak-lucs'), tma = q('.x-majak-tma'), T = 'translate(-50%, -50%) ', KON = 12, O = [...K.el.querySelectorAll('.x-majak-pan .x-majak-ost')].slice(0, 6), ly = m[1] - m[2] * .29; l.style.left = m[0] + 'px'; l.style.top = ly + 'px'; l.style.transform = T + `rotate(${KON}deg)`; tma.style.opacity = 0; if (tiche()) return hraj('mj-majak');
      // lúč sa otáča a každý ostrov ožije, keď naň dopadne: rozsvieti sa, poskočí a zvieratá sa potešia
      const cak = prvy ? 1000 : 100, otoc = prvy ? 3000 : 1900, r0 = -100, sum = 540 + KON - r0;
      if (prvy) { animuj(tma, [{ opacity: 1 }, { opacity: 1, offset: .82 }, { opacity: 0 }], cak); animuj(q('.x-majak-nocs'), [{ opacity: .86 }, { opacity: .8, offset: .62 }, { opacity: 0 }], otoc + 1500, { delay: cak, fill: 'backwards' }); cas(() => { hraj('mj-majak'); const [x, y] = stredEl(l); zablesk(x, y, Math.max(innerWidth, innerHeight) * .5, '#FFF3C4'); }, cak - 60); animuj(mj.firstElementChild, [{ transform: 'none' }, { transform: 'scale(1.05, .93)', offset: .3 }, { transform: 'scale(.96, 1.08)', offset: .55 }, { transform: 'scale(1.02, .985)', offset: .8 }, { transform: 'none' }], 900, { delay: cak - 260 }); } else hraj('mj-majak');
      const svit = l.animate([{ transform: T + `rotate(${r0}deg) scale(.1, .3)`, opacity: 0 }, { transform: T + `rotate(${r0}deg)`, opacity: 1, offset: .05 }, { transform: T + `rotate(${r0 + 360}deg)`, opacity: 1, offset: .62, easing: 'cubic-bezier(.3, .55, .4, 1)' }, { transform: T + `rotate(${r0 + sum}deg)`, opacity: 1 }], { duration: otoc * 1.62, delay: cak, fill: 'backwards' }); void svit; const na1 = otoc * 1.62 * .57 / 360; // ms na stupeň v rovnomernej časti
      l.style.willChange = 'transform'; O.forEach((e, i) => { const [x, y] = e._s, u = Math.atan2(y - ly, x - m[0]) * 57.296, kedy = cak + otoc * 1.62 * .05 + ((u - r0) % 180 + 180) % 180 * na1; e.style.willChange = 'transform, opacity';
        if (prvy) e.animate([{ opacity: .28 }, { opacity: 1 }], { duration: 320, delay: kedy, fill: 'backwards', easing: 'ease-out' }); e.animate([{ transform: 'none' }, { transform: 'translateY(3%) scale(1.05, .94)', offset: .22 }, { transform: 'translateY(-7%) scale(.98, 1.05)', offset: .5 }, { transform: 'translateY(1.5%) scale(1.02, .98)', offset: .78 }, { transform: 'none' }], { duration: 720, delay: kedy, easing: 'ease-in-out' });
        cas(() => { if (prvy) { hraj('mj-hviezda', i); hraj('mj-sklo'); } }, kedy); cas(() => { skok(e.querySelector('[data-k="kz"]'), 44, 480, 0, 2); skok(e.querySelector('[data-k="km"]'), 40, 420, 120, 2); }, kedy + 620); });
      cas(() => { [l, ...O].forEach(e => { e.style.willChange = ''; }); }, cak + otoc * 1.62 + 300); const zv = cak + otoc + (prvy ? 300 : -600), [n, b] = q('.x-majak-zaver').children;
      animuj(n, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.12, .9)', opacity: 1, offset: .55 }, { transform: 'scale(.97, 1.04)', offset: .8 }, { transform: 'none' }], 560, { delay: zv, fill: 'backwards' }); animuj(b, [{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'translateY(-4px)', opacity: 1, offset: .7 }, { transform: 'none' }], 420, { delay: zv + 260, fill: 'backwards' });
      animuj(q('.x-majak-lod2'), [{ transform: 'translate(-105vw, 26vh) rotate(8deg)' }, { transform: 'translate(-46vw, 3vh) rotate(5deg)', offset: .45 }, { transform: 'translate(2%, 7%) rotate(-5deg) scale(1.04, .95)', offset: .84 }, { transform: 'translate(0, -3%) rotate(1deg)', offset: .94 }, { transform: 'none' }], prvy ? 2600 : 1900, { delay: zv - 1100, fill: 'backwards', easing: 'ease-in-out' });
    }, () => mapa());
  }
  function noveKolo() { if (!ma('maj')) return mapa(); zapis(m => { if (m.kolo >= 99) return; m.s = Object.fromEntries(Object.entries(m.s).filter(([k]) => /^p-|^hot$/.test(k))); m.kolo++; m.kde = 'mapa'; }); S.set(lokKluc(), { kolo: veci().kolo, uvod: 1 }); hraj('start'); mapa(); }

  /* ---------- poklady ---------- */
  function poklady() {
    const zp = K.scr, n = rad(6).reduce((s, o) => s + rad(3).filter(i => mamPokl(o, i)).length, 0);
    obrazovka('poklady', `${obloha(12)}${nadpis('Poklady', `<span class="x-majak-pocet">${n} z 18</span>`)}<div class="x-majak-police">${rad(6).map(o => `<section><h2>${OST[o].n}</h2><div class="x-majak-polica">${rad(3).map(i => { const m = mamPokl(o, i); return `<figure class="x-majak-pok m${m}">${svgPl('-40 -40 80 80', `${m ? `<circle r="36" fill="${['', '#FFF1C9', '#E4E8F5', '#FFE27A'][m]}" stroke="${['', '#D9A05F', '#9A9DC4', '#E79C00'][m]}" stroke-width="4"/>` : '<circle r="36" fill="var(--mj-obt2)" stroke="var(--mj-obt)" stroke-width="3" stroke-dasharray="5 6"/>'}${ZV.poklad(o, i, 0, 0, .74)}`)}<figcaption>${m ? OST[o].poklad[i] : ['v úkryte', 'v oblakoch', 'za výzvu'][i]}</figcaption></figure>`; }).join('')}</div></section>`).join('')}</div>`, null, () => zp === 'panorama' ? panorama() : mapa());
  }

  /* ---------- tiché zvuky ostrova: len kým dieťa hrá (po minúte bez dotyku stíchnu) ---------- */
  function ambient(o) { if (o < 0) return; const z = K.znak, d = () => { if (!zije(z)) return; if (!document.hidden && Date.now() - K.dotyk < 60000 && !Hlas.hovori) hraj('mj-o' + o); cas(d, 7000 + Math.random() * 6000); }; cas(d, 2500); }

  /* ---------- ovládanie ---------- */
  function klik(a) {
    if (!K || K.ide) return; const [m, i] = a.split('-'), kde = () => { const e = q(`[data-x="majak:${a}"].x-majak-spot`); return e ? stredEl(e) : [innerWidth / 2, innerHeight * .4]; }; hraj(/^(skrys|had|ostrov|krokspat|pomoc|sv|kolo|majak)$/.test(m) ? '' : 'mj-tuk');
    switch (m) {
      case 'ostrov': return naOstrov(+i); case 'majak': zavriBub(); if (pocetO() < 6) { const e = q('.x-majak-maj'); animuj(e, [{ transform: 'none' }, { transform: 'scale(1.04, .95)' }, { transform: 'scale(.98, 1.03)' }, { transform: 'none' }], 380); return majak(); } return prejdi('do', majak, stredEl(q('.x-majak-maj') || pl())); case 'poklady': return poklady(); case 'velkost': K.mala = !K.mala; S.set('x-majak-mala-' + K.dieta, K.mala); lokDaj({ h: null }); { const b = q('[data-x="majak:velkost"]'); b.firstChild.textContent = K.mala ? 'Menšia' : 'Väčšia'; b.setAttribute('aria-label', K.mala ? 'Menšia verzia, prepnúť na väčšiu' : 'Väčšia verzia, prepnúť na menšiu'); } return bublina('m', K.mala ? 'Menšia verzia: kratšie hádanky a viac pomoci.' : 'Väčšia verzia: viac krokov a ťažšie výzvy.');
      case 'zavribub': return zavriBub(); case 'citaj': return Hlas.citaj(q('.x-majak-bub').dataset.t); case 'citajulohu': return Hlas.citaj(K.B.text); case 'preskoc': daj('let' + (K.L && K.letO + 1 || 1)); return prejdi('mraky', () => otvorOstrov(K.letO, null, { pristan: 1 })); case 'krok': if (K.let.krok < 2) return pokojnyLet(K.let.o, K.let.krok + 1); daj('let' + (K.let.o + 1)); return otvorOstrov(K.let.o);
      case 'bublpokl': poklad(K.let.o, 1); hraj('mj-poklad'); toast('Poklad: ' + OST[K.let.o].poklad[1]); return pokojnyLet(K.let.o, 1); case 'had': { const o = K.o; if (i === 'f' && !(tri(o) && ma(okl(o, 'b'))) && !hotO(o)) return otvorHadanku(o, i); hraj('mj-tuk'); return prejdi('do', () => otvorHadanku(o, i), kde()); } case 'skrys': return skrys(+i); case 'obyv': { const e = q('.x-majak-vrch [data-k="o"]'), m = q('.x-majak-vrch [data-k="b"]'), n = K.klep = (K.klep || 0) + 1; if (n % 3 === 1) skok(e, 24, 460); else if (n % 3 === 2) animuj(e, [{ transform: 'none' }, { transform: 'rotate(-9deg) translateY(-4px)' }, { transform: 'rotate(9deg) translateY(-4px)' }, { transform: 'rotate(-5deg)' }, { transform: 'none' }], 560); else skok(e, 14, 340, 0, 2); if (m) skok(m, 20, 400, 150, n % 3 ? 1 : 2); hraj('mj-pipi'); return povedz(K.o); }
      case 'domov': { if (K.leti) return; if (K.scr === 'kusok') return odnesSvetlo(); const o = K.o, l = q('.x-majak-pristan'); if (l) { hraj('mj-vietor'); animuj(l, [{ transform: 'none' }, { transform: 'translate(-2%, 6%) scale(1.05, .93)', offset: .25, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { transform: 'translate(30%, -190%) rotate(8deg)' }], 560, { fill: 'forwards' }); skok(q('.x-majak-vrch [data-k="o"]'), 18, 460); } K.leti = 1; cas(() => prejdi('mraky', () => mapa(o)), l && !tiche() ? 330 : 0); return; } case 'naostrov': { const o = K.o, x = { hotova: K.B && K.B.nove ? K.B.h : null }; return prejdi('von', () => otvorOstrov(o, null, x)); } case 'este': { const o = K.o, h = K.B.h; return prejdi('do', () => otvorHadanku(o, h)); } case 'krokspat': return krokSpat(); case 'odznova': { const B = K.B; if (B.zamok || B.radi) return; B.s = D[B.druh].start(B.z); B.hist = []; B.pl = null; B.v = B.druh === 'zrkadlo' ? 1 : null; U[B.druh].obnov(B); uloz(); return tlacidla(); } case 'pomoc': return pomoc(); case 'sv': return vlozSvetlo(+i); case 'kolo': return noveKolo(); case 'pytaj': return bublina('m', 'Začneme nové kolo? Ostrovy budú mať iné hádanky, poklady ti ostanú.', btn('kolo', 'Nové kolo', '', 'btn') + btn('zavribub', 'Zatiaľ nie', '', 'btn dve'), { vyraz: 'zvedava' }); case 'namapu': return mapa();
    }
  }
  // Späť: v hádanke na ostrov, z ostrova na mapu, z mapy von (vráti false)
  function spat() { if (K && K.ide) return true; if (!K || !K.spat) return false; K.spat(); return true; }
  function velkost() { if (!K) return; if (K.naVelkost) K.naVelkost(); if (K.scr === 'mapa' || K.scr === 'panorama') rozloz(); if (K.B) { zrusRuku(); vykresli(); } }
  function otvor() {
    if (K && K.dieta === st.dietaId && K.el.isConnected) return; if (K) zavri(); const el = document.createElement('div'); el.id = 'x-majak'; el.className = 'x-majak'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Stratený maják'); el.innerHTML = `<div class="x-majak-pl"></div><div class="x-majak-tma" aria-hidden="true"></div><div class="x-majak-opona" aria-hidden="true">${rad(2).map(i => `<svg viewBox="0 0 600 1000" preserveAspectRatio="none">${[['var(--mj-ob2)', 0], ['var(--mj-ob)', 46], ['var(--mj-ob2)', 190], ['var(--mj-ob)', 236], ['var(--mj-ob2)', 370], ['var(--mj-ob)', 416]].map(([f, d]) => `<path d="M0 0H${500 - d}${rad(8).map(j => `a${62 + j % 3 * 9} 62.5 0 0 1 ${[24, -30, 34, -12, 20, -36, 16, -16][j]} 125`).join('')}V1000H0Z" fill="${f}"/>`).join('')}</svg>`).join('')}</div>`; document.body.appendChild(el);
    K = { el, dieta: st.dietaId, casy: [], znak: {}, mala: S.get('x-majak-mala-' + st.dietaId, st.vek === 'mladsi'), dotyk: Date.now() }; el.addEventListener('pointerdown', () => { K.dotyk = Date.now(); }, { capture: true, passive: true }); document.body.classList.add('x-majak-v'); const rz = () => { clearTimeout(K && K.rz); if (K) K.rz = setTimeout(velkost, 80); }; addEventListener('resize', rz); K.poZavreti = () => removeEventListener('resize', rz);
    // pokračovanie: rozohraná hádanka zo zariadenia, inak ostrov z účtu, inak mapa
    const l = lok(), m = veci(); if (l.h && Number.isInteger(l.h.o) && MajakLogika.ZAST[l.h.h] && otvoreny(l.h.o)) { try { K.mala = !!l.h.mala; K.o = l.h.o; if (l.h.g !== GEN) toast('Hádanky sú nové, táto začína odznova.'); otvorHadanku(l.h.o, l.h.h, l.h); return; } catch (e) { console.error('Maják, pokračovanie:', e); lokDaj({ h: null }); } }
    const o = /^ostrov-([1-6])$/.exec(m.kde); if (o && l.kde !== 'mapa' && !m.s.maj) otvorOstrov(+o[1] - 1); else mapa();
  }
  function zavri() { if (!K) return; const k = K; if (k.stop) k.stop(); k.casy.forEach(clearTimeout); k.poZavreti(); k.el.remove(); K = null; document.body.classList.remove('x-majak-v'); Hlas.stop(); }
  // z účtu prišiel postup z iného zariadenia: mapa a ostrov sa prekreslia, rozohraná hádanka ostáva
  function zmena() { if (!K) return; if (K.dieta !== st.dietaId) return zavri(); if (K.kolo !== veci().kolo) { S.set(lokKluc(), { kolo: veci().kolo, uvod: 1 }); return mapa(); } // nové kolo začalo na inom zariadení
    if (K.scr === 'mapa' && !q('.x-majak-bub')) { const sig = JSON.stringify(veci().s); if (K.sig !== sig) { if (K.sig) mapa(); K.sig = sig; } } }
  const _let = letNa; letNa = o => { K.letO = o; _let(o); }; // eslint-disable-line no-func-assign
  return { otvor, zavri, klik, spat, zmena, get bezi() { return !!K; }, // stav a najbližší ťah pre skúšky
    skuska: { get K() { return K; }, otvor: otvorHadanku, dalej() { const B = K.B; if (!B || B.zamok) return null; const t = plan()[0]; if (!t) return null; if (t.spat) return { spat: 1 }; const G = U[B.druh].gesto(B, t), b = K.el.getBoundingClientRect(), m = (G.tah || G.tuky).map(naObr).map(([x, y]) => [x + b.left, y + b.top]); return G.tah ? { tah: m } : { tuky: m }; } } };
})();

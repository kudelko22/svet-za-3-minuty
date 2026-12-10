/* v59 Živá dedinka: dedinčania sa prechádzajú po chodníkoch (vyjdú z dverí, prejdú sa a vrátia sa domov), vtáky na oblohe, vietor v tráve a stromoch,
   ryba v jazierku a reakcie na ťuknutie (domček, zvieratko, strom, kvety, jazierko, dedinčan). Scéna: 26-dedinka-scena.js, štýly: 61b-dedinka-zivot.css.
   Pohyb po chodníku je SMIL (animateMotion), lebo ide po krivke chodníka a funguje v Chrome aj v Safari. Pri obmedzení pohybu (tiche) ľudia stoja. */
const DedZivot = {
  // dedinčania: kresba v bode päty, otočená doprava, výška asi 30 pri mierke 1. Nohy (ds-n1, ds-n2) kráčajú v CSS.
  kresba(druh) {
    const koza = 'var(--ds-koza)', N = '<path class="ds-n1" d="M-1.9 -10.5V-1"/><path class="ds-n2" d="M1.9 -10.5V-1"/>';
    const nohy = (h = 10.5) => `<g stroke="var(--ink)" stroke-width="2.6">${N.replace(/-10\.5/g, -h)}</g>`;
    const hlava = (vl, extra = '') => `<circle cy="-25.6" r="6" fill="${koza}" stroke-width="1.5"/>${vl}<circle cx="2.7" cy="-25.6" r=".95" fill="var(--ink)" stroke="none"/>
      <circle cx="3.6" cy="-23.3" r="1.3" fill="var(--dv-ruzova)" stroke="none" opacity=".9"/><path d="M3.1 -22.2q1.3.9 2.5-.2" fill="none" stroke-width=".9"/>${extra}`;
    if (druh === 'dievca' || druh === 'dievca2') {
      const [sat, bal] = druh === 'dievca' ? ['var(--coral)', 'var(--sky)'] : ['var(--teal)', 'var(--sun)'];
      return `<g class="ds-cl-telo">${nohy()}
        <path d="M-4 -19.6Q0 -21.2 4 -19.6L7.2 -9Q0 -7.2 -7.2 -9Z" fill="${sat}" stroke-width="1.5"/><path d="M-5.6 -10.4Q0 -9 5.6 -10.4" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray=".1 2.6" opacity=".9"/>
        <path d="M-2.4 -19.8q2.4 2.1 4.8 0" fill="none" stroke="#fff" stroke-width="1.2"/>
        <path d="M1.4 -17.6q3.2 1.6 5 -2" fill="none" stroke="${koza}" stroke-width="2.3"/><path d="M1.4 -17.6q3.2 1.6 5 -2" fill="none" stroke-width=".7" opacity=".35"/>
        ${hlava(`<path d="M-6 -25.4a6 6 0 0 1 12 -.6q-2.6-2.4-6.6-1.8q-2.4 2.6-5.4 2.4z" fill="var(--dv-drevo-d)" stroke-width="1.3"/><circle cx="-6.6" cy="-23.8" r="2.5" fill="var(--dv-drevo-d)" stroke-width="1.2"/><path d="M-5.2 -27.6l-2.2-1.6v3.2zM-5.2 -27.6l2-1.8v3.4z" fill="${sat}" stroke-width=".9"/>`)}
        <g class="ds-cl-bal"><path d="M6.4 -19.6q-2.4-7.4 1.8-14.8" fill="none" stroke-width=".9"/><ellipse cx="8.6" cy="-40.2" rx="5.2" ry="6.2" fill="${bal}" stroke-width="1.4"/>
          <path d="M7.6 -33.9h2l-1 1.6z" fill="${bal}" stroke-width=".9"/><ellipse cx="6.6" cy="-42.2" rx="1.3" ry="2.1" fill="#fff" opacity=".65" stroke="none"/></g></g>`;
    }
    if (druh === 'babka') return `<g class="ds-cl-telo">${nohy(6.5)}
        <path d="M-4.6 -17.4Q0 -19 4.6 -17.4L6.8 -5.4Q0 -4 -6.8 -5.4Z" fill="var(--violet)" stroke-width="1.5"/><path d="M-.6 -15.6h5.2l1.1 9.6q-3.6.8-7 0z" fill="#fff" stroke-width="1"/>
        <path d="M-4.4 -19.4Q0 -22 4.4 -19.4L5 -15.4Q0 -13.8 -5 -15.4Z" fill="var(--teal)" stroke-width="1.4"/>
        <g transform="translate(0 1.5)">${hlava(`<path d="M-6 -25.6a6 6 0 0 1 12 0q-3-3-6-2.4q-3-.6-6 2.4z" fill="var(--ds-vlasy-b)" stroke-width="1.3"/><circle cx="-5.8" cy="-29" r="2.8" fill="var(--ds-vlasy-b)" stroke-width="1.2"/>`,
          '<circle cx="3.2" cy="-25.7" r="1.9" fill="none" stroke-width=".9"/><path d="M1.3 -25.9h-1.4" stroke-width=".8"/>')}</g>
        <path d="M2.2 -16q2.8 1.6 3.6 4.4" fill="none" stroke="${'var(--teal)'}" stroke-width="2.4"/>
        <path d="M3 -12.4h8.4l-1.2 5.4h-6z" fill="var(--dv-drevo)" stroke-width="1.2"/><path d="M4.2 -12.4q3-5.4 6 0" fill="none" stroke-width="1.1"/><path d="M3.6 -10h7.2" stroke="var(--dv-drevo-d)" stroke-width=".8" fill="none"/>
        <circle cx="5.6" cy="-13.2" r="1.8" fill="var(--coral)" stroke-width=".9"/><circle cx="8.8" cy="-13.4" r="1.8" fill="var(--sun)" stroke-width=".9"/></g>`;
    if (druh === 'chlapec') return `<g class="ds-cl-telo">${nohy(11)}
        <path d="M-3.8 -13h7.6l.6 4.2h-3.4l-.8-1.6-.8 1.6h-3.4z" fill="var(--violet-d)" stroke-width="1.3"/>
        <path d="M-4.2 -20Q0 -21.6 4.2 -20L4.4 -12.6H-4.4Z" fill="var(--sun)" stroke-width="1.5"/><path d="M-4 -17.2h8.2M-4.2 -14.8h8.5" stroke="var(--coral)" stroke-width="1.1" fill="none"/>
        <path d="M1.6 -18q3.4 1 4.6 3.2" fill="none" stroke="${koza}" stroke-width="2.3"/>
        ${hlava('<path d="M-6 -26.2a6 6 0 0 1 12 0z" fill="var(--teal)" stroke-width="1.3"/><path d="M5.2 -26.4h4.6q.7 1.5-.7 1.7h-4z" fill="var(--teal)" stroke-width="1.1"/><path d="M-6 -25.6q1 2.2 3 1.2" fill="var(--dv-drevo-d)" stroke-width="1"/>')}
        <path d="M6.2 -14.8Q11.4 -9.8 15.6 -9.4" fill="none" stroke="var(--coral)" stroke-width="1"/>
        <g class="ds-pes"><g class="ds-pes-o"><path d="M12.4 -7q-3-1.6-2.6-4.6" fill="none" stroke-width="1.6"/></g>
          <path d="M14 -4.4v4.2M16.2 -4.4v4.2M19.6 -4.4v4.2M21.6 -4.4v4.2" stroke-width="1.8"/>
          <ellipse cx="17.6" cy="-5.6" rx="5.6" ry="3.4" fill="var(--dv-krem)" stroke-width="1.3"/><ellipse cx="16" cy="-6.8" rx="2" ry="1.4" fill="var(--dv-drevo)" stroke="none"/>
          <circle cx="23.4" cy="-9" r="3.3" fill="var(--dv-krem)" stroke-width="1.3"/><path d="M22 -11.6q-2 1-1.2 4" fill="var(--dv-drevo)" stroke-width="1"/><ellipse cx="26.6" cy="-8.4" rx="1.1" ry=".9" fill="var(--ink)" stroke="none"/>
          <circle cx="24.4" cy="-9.6" r=".7" fill="var(--ink)" stroke="none"/><path d="M20.8 -6.6h2.8" stroke="var(--coral)" stroke-width="1.2"/></g></g>`;
    // v noci: dedko s lampášom (svetlo okolo lampáša)
    return `<g class="ds-cl-telo"><circle cx="8" cy="-10" r="15" fill="var(--sun)" opacity=".22" stroke="none"/><circle cx="8" cy="-10" r="8" fill="var(--sun-l)" opacity=".3" stroke="none"/>${nohy(9)}
        <path d="M-4.6 -21Q0 -22.6 4.6 -21L5.6 -8.4Q0 -7 -5.6 -8.4Z" fill="var(--teal-d, #2A8A80)" stroke-width="1.5"/><path d="M0 -20.6V-9" stroke-width=".8" stroke-dasharray=".1 2.4" fill="none"/>
        <path d="M2 -18.6q4 2 5.4 5.2" fill="none" stroke="var(--teal-d, #2A8A80)" stroke-width="2.4"/>
        ${hlava('<path d="M-6.4 -27.4h12.8l-1.4-1.4q-.6-4.6-5-4.6q-4.4 0-5 4.6z" fill="var(--violet-d)" stroke-width="1.3"/><path d="M-6 -24.6q2 1.6 3.6.4" fill="#fff" stroke-width=".9"/>')}
        <path d="M7.8 -13.6v2.4" stroke-width="1"/><rect x="5.4" y="-11.4" width="5" height="6.4" rx="1.2" fill="var(--sun-l)" stroke-width="1.2"/><path d="M5 -11.4h5.8M5.4 -5h5" stroke-width="1.2"/></g>`;
  },
  // trasy: hlavná cesta (od námestia dopredu) a najviac tri chodníky od dverí, rozložené po dedinke; z každej trasy krivka a mierka na koncoch
  trasy(ch) {
    const cesta = []; for (let y = 446; y <= 566; y += 12) cesta.push([dsCx(y) - dsCw(y) * .2, y]);
    const dl = b => b.reduce((s, p, i) => i ? s + Math.hypot(p[0] - b[i - 1][0], p[1] - b[i - 1][1]) : 0, 0);
    const kand = (ch || []).filter(c => c.dvere && c.b.length > 3).map(c => ({ b: c.b, L: dl(c.b), x: c.b[c.b.length >> 1][0] })).filter(c => c.L >= 70 && c.L <= 700)
      .sort((a, b) => Math.abs(a.x - DS_X) - Math.abs(b.x - DS_X) - (b.L - a.L) * .4);
    const vyber = [];
    kand.forEach(c => { if (vyber.length < 3 && vyber.every(v => Math.abs(v.x - c.x) > 220)) vyber.push(c); });
    return [{ b: cesta, L: dl(cesta), cesta: 1 }, ...vyber];
  },
  ludia(ch) {
    const T = this.trasy(ch), f1 = v => v.toFixed(1), out = [];
    const DRUHY = [['chlapec', 13], ['dievca', 14], ['babka', 9], ['dievca2', 14]];
    T.forEach((tr, i) => {
      const [druh, rych] = DRUHY[i % DRUHY.length]; out.push(this.clovek(tr, druh, rych, i, 'dv-den'));
      if (tr.cesta) out.push(this.clovek(tr, 'lampas', 8, 7, 'dv-noc')); // v noci len dedko s lampášom po ceste
    });
    return out;
  },
  clovek(tr, druh, rych, i, trieda) {
    const f1 = v => v.toFixed(2), b = tr.b, a = b[0], z = b[b.length - 1], m = y => dsMier(y) * 1.02, ys = b.map(p => p[1]), hlb = Math.max(...ys) + .4;
    const d = `M${b.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}`, von = Math.sign(z[0] - a[0]) || 1;
    const telo = `<g class="ds-cl-skok">${this.kresba(druh)}</g>`, tuk = ` data-ziv-x="clovek" aria-hidden="true"`;
    if (tiche) { const p = b[b.length >> 1]; return { y: p[1], html: `<g class="ds-cl ${trieda}"${tuk} transform="translate(${f1(p[0])} ${f1(p[1])})"><g class="ds-cl-m" transform="scale(${f1(m(p[1]))})"><g transform="scale(${von} 1)">${telo}</g></g></g>` }; }
    const t = Math.round(2 * tr.L / rych / (tr.cesta ? .9 : .76)), zac = -((i * 0.29 + .17) % 1) * t;
    const an = (atr, typ, hod, kt, ext = '') => `<${typ} attributeName="${atr}" dur="${t}s" begin="${zac.toFixed(1)}s" repeatCount="indefinite" values="${hod}" keyTimes="${kt}"${ext}/>`;
    // cez deň: vyjde z dverí, prejde sa, chvíľu postojí, vráti sa a zmizne vo dverách; po ceste chodí tam a späť
    const KT = tr.cesta ? '0;.45;.5;.95;1' : '0;.06;.44;.48;.86;1', KP = tr.cesta ? '0;1;1;0;0' : '0;0;1;1;0;0';
    const s0 = m(a[1]), s1 = m(z[1]), SV = tr.cesta ? `${f1(s0)};${f1(s1)};${f1(s1)};${f1(s0)};${f1(s0)}` : `${f1(s0)};${f1(s0)};${f1(s1)};${f1(s1)};${f1(s0)};${f1(s0)}`;
    const otoc = an('transform', 'animateTransform', `${von} 1;${-von} 1;${von} 1`, tr.cesta ? '0;.475;.975' : '0;.46;.93', ' type="scale" calcMode="discrete"');
    const vid = tr.cesta ? '' : an('opacity', 'animate', '0;1;1;0;0', '0;.05;.86;.91;1');
    return { y: hlb, html: `<g class="ds-cl ${trieda}"${tuk} style="--tk:${(.5 * 13 / rych).toFixed(2)}s">
      <animateMotion dur="${t}s" begin="${zac.toFixed(1)}s" repeatCount="indefinite" path="${d}" keyPoints="${KP}" keyTimes="${KT}" calcMode="linear"/>${vid}
      <g class="ds-cl-m">${an('transform', 'animateTransform', SV, KT, ' type="scale"')}<g class="ds-cl-o">${otoc}${telo}</g></g></g>` };
  },
  // vtáky: dva kŕdliky pomaly preletia oblohou (cez deň), mávajú krídlami
  vtaky() {
    const vt = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="ds-vt-k" style="--d:${d}s"><path d="M-8 0q4-5 8 0q4-5 8 0" fill="none" stroke="var(--ink)" stroke-width="2"/></g></g>`;
    return `<g class="dv-den ds-vtaky" stroke-linecap="round" stroke-linejoin="round">
      <g class="ds-kdl" style="--t:58s;--d:-12s"><g transform="translate(0 150)">${vt(0, 0, 1, 0)}${vt(22, 9, .85, -.2)}${vt(-16, 12, .75, -.35)}</g></g>
      <g class="ds-kdl ds-kdl2" style="--t:74s;--d:-50s"><g transform="translate(0 122)">${vt(0, 0, .8, -.1)}${vt(17, 7, .7, -.3)}</g></g></g>`;
  },
  // jazierko: vlnky a ryba, ktorá občas vyskočí (súradnice jazierka z krajiny)
  jazero(jx, jy) {
    return `<g class="ds-jz-ziv"><ellipse class="ds-vlna" cx="${jx - 20}" cy="${jy + 2}" rx="10" ry="3" fill="none" stroke="#fff" stroke-width="1.6" style="--d:0s"/>
      <ellipse class="ds-vlna" cx="${jx + 26}" cy="${jy - 3}" rx="8" ry="2.4" fill="none" stroke="#fff" stroke-width="1.4" style="--d:-3.4s"/>
      <g transform="translate(${jx + 4} ${jy})"><g class="ds-ryba"><path d="M-6 0q6-5 12 0q-6 5-12 0zM-6 0l-4-3v6z" fill="var(--coral)" stroke="var(--ink)" stroke-width="1.3"/><circle cx="3" cy="-.8" r=".8" fill="var(--ink)"/></g>
      <ellipse class="ds-crr" rx="9" ry="2.6" fill="none" stroke="#fff" stroke-width="1.6"/></g></g>`;
  },
  // ťuknutie: reakcia podľa druhu veci; vráti true, ak ťuk spracovala
  tuk(el) {
    if (typeof DedStav !== 'undefined' && DedStav.zap) return false;
    const svg = el.ownerSVGElement, g = svg && svg.querySelector(':scope > g'); if (!g || !el.getBBox) return false;
    const x = el.dataset.zivX, kl = el.dataset.ziv, d = Dedinka.ziskaj(), typ = kl && d && d.miesta[kl] && d.miesta[kl][0], sk = typ ? DED_VEC[typ].sk : x;
    const bb = el.getBBox(), cx = bb.x + bb.width / 2, f1 = v => v.toFixed(1);
    const efekt = (html, ms = 1700) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', 'ds-ef'); e.setAttribute('aria-hidden', 'true'); e.innerHTML = html; g.appendChild(e); setTimeout(() => e.remove(), ms); };
    const pohyb = trieda => { el.classList.remove(trieda); void el.getBoundingClientRect(); el.classList.add(trieda); clearTimeout(el._zt); el._zt = setTimeout(() => el.classList.remove(trieda), 900); };
    if (x === 'clovek') {
      const sk2 = el.querySelector('.ds-cl-skok'), m = el.querySelector('.ds-cl-m'); if (!sk2 || !m) return true;
      sk2.classList.remove('ds-hop'); void sk2.getBoundingClientRect(); sk2.classList.add('ds-hop'); setTimeout(() => sk2.classList.remove('ds-hop'), 700);
      if (!m.querySelector('.ds-bub')) { const b = document.createElementNS('http://www.w3.org/2000/svg', 'g'); b.setAttribute('class', 'ds-bub');
        b.innerHTML = `<path d="M-15 -52h30a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6h-11l-4 5-2-5h-13a6 6 0 0 1-6-6v-6a6 6 0 0 1 6-6z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/><text y="-39.6" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="10.5" fill="var(--text)">Ahoj!</text>`;
        m.appendChild(b); setTimeout(() => b.remove(), 1900); }
      Zvuk.play('pop'); return true;
    }
    if (x === 'jazero') {
      const r = el.querySelector('.ds-ryba'), c = el.querySelector('.ds-crr');
      [r, c].forEach(n => { if (n) { n.classList.remove('ds-skace'); void n.getBoundingClientRect(); n.classList.add('ds-skace'); setTimeout(() => n.classList.remove('ds-skace'), 1500); } });
      efekt([0, 1, 2].map(i => `<ellipse class="ds-ef-kruh" cx="${f1(cx + 4)}" cy="${f1(bb.y + bb.height * .45)}" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="1.8" style="--d:${i * .22}s"/>`).join(''));
      Zvuk.play('pop'); return true;
    }
    if (sk === 'domcek') { // klop-klop, domček sa zavrtí, z komína a striech vyjde obláčik
      pohyb('ds-r-dom'); Zvuk.play('tap'); setTimeout(() => Zvuk.play('tap'), 170);
      efekt([0, 1, 2].map(i => `<circle class="ds-ef-dym" cx="${f1(cx + (i - 1) * 7)}" cy="${f1(bb.y + 6)}" r="${5 + i}" fill="var(--dv-oblak)" stroke="var(--ink)" stroke-width="1.2" style="--d:${i * .14}s"/>`).join(''));
    } else if (sk === 'zviera') { // poskočí a nad ním vyletí srdiečko
      pohyb('ds-r-skok'); Zvuk.play(typ === 'zajac' ? 'boing' : 'pop');
      efekt(`<g transform="translate(${f1(cx)} ${f1(bb.y - 2)})"><path class="ds-ef-srdce" d="M0 3c-5-3.4-7-6-7-8.4a3.5 3.5 0 0 1 7-1.4a3.5 3.5 0 0 1 7 1.4c0 2.4-2 5-7 8.4z" fill="var(--coral)" stroke="var(--ink)" stroke-width="1.3"/></g>`);
    } else if (sk === 'strom') { // zatrasie sa a spadne pár listov
      pohyb('ds-r-strom'); Zvuk.play('krid');
      efekt([0, 1, 2].map(i => `<g transform="translate(${f1(bb.x + bb.width * (.25 + i * .25))} ${f1(bb.y + bb.height * (.3 + (i % 2) * .12))})"><path class="ds-ef-list" style="--d:${i * .18}s;--x:${(i - 1) * 9}px" d="M0 -4q4 1 3.6 5q-4 0-3.6-5z" fill="var(--dv-lis)" stroke="var(--ink)" stroke-width="1"/></g>`).join(''), 2000);
    } else if (sk === 'kvety') { // zakývu sa a vyletí motýlik
      pohyb('ds-r-kvet'); Zvuk.play('pop');
      efekt(`<g transform="translate(${f1(cx)} ${f1(bb.y + 4)})"><g class="ds-ef-mot"><g class="ds-kr"><path d="M0 0C-4 -9 -13 -11 -12 -4C-11 0 -5 1 0 0ZM0 0C4 -9 13 -11 12 -4C11 0 5 1 0 0Z" fill="var(--sun)" stroke="var(--ink)" stroke-width="1.2"/></g><path d="M0 -4v7" stroke="var(--ink)" stroke-width="2.2"/></g></g>`, 2000);
    } else { pohyb('ds-r-kyv'); Zvuk.play('tap'); }
    return true;
  },
};
document.addEventListener('click', e => {
  const c = e.target && e.target.closest ? e.target : null, el = c && c.closest('#ds-scena [data-ziv], #ds-scena [data-ziv-x]');
  if (!el || (typeof Prechod !== 'undefined' && Prechod.bezi) || st.view !== 'dedinka') return;
  if (DedZivot.tuk(el)) e.stopImmediatePropagation();
}, true);

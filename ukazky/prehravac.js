/* Ukážky Svetom X, 1/3: prehrávač. Načíta ho XUkazky (zdroj/kod/46-x-ukazky.js) až pri prehratí.
   Kresby sú obrázky zo SVG (svg image: vlastné pevné farby, žiadne zdieľané id, zariadenie ich nakreslí raz) a hýbe sa len ich poloha, otočenie, mierka
   a priehľadnosť cez element.animate na jednej spoločnej osi 15 s. Preto sa dá film kedykoľvek zastaviť, posunúť (XFilm.na(ms)) a po otočení telefónu poskladať nanovo.
   Film: XFilmy.<id> = { nebo, titulky: [[ms, 'text']], zvuky: [[ms, 'xu-…']], pozy: [ms pre pokojnú verziu], scena(s) {…} }. */
const XFILMY = {};
const XFilm = (() => {
  const T = 15000, KRIZIK = 5000, NS = 'xmlns="http://www.w3.org/2000/svg"';
  // pevné farby kresieb: deň a noc Dedinky bez ohľadu na režim appky (hodnoty z 01-zaklad, 40-system a 60-dedinka-kresby)
  const DEN = '--ink:#2A2356;--bg:#FBF6EE;--sand:#F5E6C0;--violet:#7A5AF8;--violet-d:#5536CC;--violet-l:#E6DEFF;--teal:#14B8A6;--teal-d:#0B877B;--teal-l:#C9F2EB;--sun:#FFC533;--sun-d:#E79C00;--sun-l:#FFEEB5;--sky:#52B6FF;--sky-d:#1F84D6;--sky-l:#D5EDFF;--leaf:#5BC56B;--leaf-d:#2F9A49;--leaf-l:#DAF5D6;--coral:#FF6A4D;--coral-d:#D5432B;--coral-l:#FFDBD0;--card:#FFFDF8;--dk:#2A2356;--dv-drevo:#B7794A;--dv-drevo-d:#8A5433;--dv-ruzova:#FFB3C7;--dv-biela:#FFFFFF;--dv-kamen:#D9D2EE;--dv-sneh:#F4F8FF;--dv-krem:#F4EEE8;--dv-krtko:#6B5B7A;--dv-breza:#B5E27F;--dv-zem2:#7A5238;--dv-kamen-m:#B9CBE8;--dv-kamen-p:#EBD8BE;--dv-kamen-d:#A79FCB;--dv-lis:#5BC56B;--dv-lis-d:#2F9A49;--dv-lis-l:#DAF5D6;--dv-oblak:#FFFFFF;--dv-karta:#FFFDF8;--dv-j-sun:#FFEEB5;--dv-j-coral:#FFDBD0;--dv-j-teal:#C9F2EB;--dv-j-sky:#D5EDFF;--dv-j-violet:#E6DEFF;--dv-j-leaf:#DAF5D6;--dv-j-sand:#F5E6C0;--dv-dym:#FFFFFF;--dv-zaves:#FFFFFF;--dv-zaves-o:#2A2356;--dv-fk1:#FF6A4D;--dv-fk2:#FFC533;--dv-fk3:#FFB3C7;--dv-okno:#D5EDFF;--dv-svetlo:#FFEEB5;--dv-lesenie:#F5E6C0;--dv-st-sun:#FFD98C;--dv-st-coral:#FFB79C;--dv-st-sky:#A3D5FF;--dv-st-teal:#8FE3D2;--dv-st-leaf:#B9E89E;--dv-st-violet:#CBB9FF;--dv-st-krem:#FFF0D4';
  const NOC = '--ink:#0E0B2E;--bg:#1C1A44;--sand:#352E7A;--violet:#9279FF;--violet-d:#6449DB;--violet-l:#3B3291;--teal:#2BC7B5;--teal-d:#0E8B7F;--teal-l:#1D4B6B;--sun:#FFD45C;--sun-d:#D9980F;--sun-l:#4D4372;--sky:#62BDFF;--sky-d:#2A86D2;--sky-l:#263F8A;--leaf:#62CB72;--leaf-d:#2E9648;--leaf-l:#22525A;--coral:#FF7A5E;--coral-d:#CF472F;--coral-l:#5B2C5A;--card:#27215F;--dk:#2A2356;--dv-drevo:#8F5E43;--dv-drevo-d:#6E452F;--dv-ruzova:#FFB3C7;--dv-biela:#E9E4FF;--dv-kamen:#8C86B8;--dv-sneh:#E9E4FF;--dv-krem:#E6DDE6;--dv-krtko:#8A7A9C;--dv-breza:#6FBE78;--dv-zem2:#4A3446;--dv-kamen-m:#6F86B8;--dv-kamen-p:#9C8A92;--dv-kamen-d:#625C92;--dv-lis:#3FA36A;--dv-lis-d:#2A7A55;--dv-lis-l:#9AD4B0;--dv-oblak:#5B55A6;--dv-karta:#DCD4F4;--dv-j-sun:#F3DB9A;--dv-j-coral:#F4AA9C;--dv-j-teal:#93D9CB;--dv-j-sky:#A8CBF0;--dv-j-violet:#BDB0F2;--dv-j-leaf:#A6D8A6;--dv-j-sand:#CDB99C;--dv-dym:#C3BCEE;--dv-zaves:#F5AE58;--dv-zaves-o:#F5AE58;--dv-fk1:#C76073;--dv-fk2:#C09852;--dv-fk3:#A87F9E;--dv-okno:#FFDB70;--dv-svetlo:#FFD766;--dv-lesenie:#3A3570;--dv-st-sun:#8C7752;--dv-st-coral:#8C5466;--dv-st-sky:#41619E;--dv-st-teal:#2E706C;--dv-st-leaf:#4B7A50;--dv-st-violet:#5E50A6;--dv-st-krem:#5C5182';
  const SPOL = '--xo:#120F33;--mink:#120F33;--m1:#7A5AF8;--m2:#5536CC;--mj-o:#120F33;--mj-ob:#6A62AE;--mj-obt:#4A4289;--mj-obl:#938BD6;--mj-ob2:#3B3479;--mj-obt2:#2E2866;--mj-ob3:#4A3C85;--mj-obt3:#382E6E';
  const E = { l: 'linear', v: 'cubic-bezier(.2,.75,.3,1)', s: 'cubic-bezier(.45,0,.55,1)', i: 'cubic-bezier(.55,0,.85,.4)', p: 'cubic-bezier(.34,1.5,.6,1)', m: 'cubic-bezier(.3,.05,.25,1)' };
  const tiche = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let H = null; // práve bežiaca ukážka

  /* ---------- kresba na obrázok ---------- */
  const url = (def, W) => { // def = { r: [x, y, š, v], v: vnútro svg, noc, css }
    if (def.u) return def.u; const [x, y, w, h] = def.r, t = document.createElement('template'), m = Math.max(1, 2 * (W || w) / w);
    t.innerHTML = `<svg viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * m)}" height="${Math.round(h * m)}"><style>svg{${def.noc ? NOC : DEN};${SPOL}}${def.noc ? '.dv-den' : '.dv-noc'},.mz-pazury{display:none}${def.css || ''}</style>${def.v}</svg>`;
    // HTML znesie dvojitý atribút, obrázok nie: prejde sa cez stránku a zapíše sa ako čisté XML
    const s = new XMLSerializer().serializeToString(t.content.firstChild); return def.u = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' }));
  };
  const zmaz = def => { if (def.u) { URL.revokeObjectURL(def.u); def.u = null; } };

  /* ---------- scéna ---------- */
  class Scena {
    constructor(hra, el, W, H2) { this.h = hra; this.el = el; this.W = W; this.H = H2; this.u = Math.min(W / 390, H2 / (W > H2 * 1.8 ? 545 : 620)); this.sir = W / H2 > 1.15; }
    X(p) { return this.W / 2 + p * this.u; } Y(q) { return this.H / 2 + q * this.u; } // stred scény a jednotky návrhu 390 × 620
    // pohyb na spoločnej osi: [[ms, { x, y (px od miesta), s, sx, sy, r, o, rx, ry }, spomalenie]]
    pohyb(el, K, bod) {
      let st = { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0 }; const op = K.some(k => 'o' in k[1]), F = [], P = K.some(k => 'rx' in k[1] || 'ry' in k[1]) || bod;
      if (op) st.o = 1; let prv = { ...st, ...K[0][1] };
      const tr = v => `${P ? `perspective(${bod || 1200}px) ` : ''}translate(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px)${P ? ` rotateX(${v.rx || 0}deg) rotateY(${v.ry || 0}deg)` : ''} rotate(${v.r}deg) scale(${(v.s * v.sx).toFixed(4)},${(v.s * v.sy).toFixed(4)})`;
      const daj = (t, v, e) => { if (F.length) F[F.length - 1].easing = E[e] || e || E.s; F.push({ offset: Math.min(1, t / T), transform: tr(v), ...(op ? { opacity: v.o } : {}), easing: 'linear' }); };
      if (K[0][0] > 0) daj(0, prv); for (const [t, v, e] of K) { prv = { ...prv, ...v }; daj(t, prv, e); } if (K[K.length - 1][0] < T) daj(T, prv, 'l');
      return this.h.pridaj(el.animate(F, { duration: T, fill: 'both' }));
    }
    // jemné kolísanie tam a späť (konečný počet opakovaní, tiež na spoločnej osi)
    vlna(el, { x = 0, y = 0, r = 0, s = 0, o, d = 3000, f = 0 }) {
      const k = z => ({ transform: `translate(${x * z * this.u}px,${y * z * this.u}px) rotate(${r * z}deg) scale(${1 + s * z})`, ...(o === undefined ? {} : { opacity: z < 0 ? o : 1 }) });
      return this.h.pridaj(el.animate([k(-1), k(1)], { duration: d, delay: -f * d, iterations: Math.ceil(T / d) + 2, direction: 'alternate', easing: 'ease-in-out', fill: 'both' }));
    }
    toc(el, d, od = 0, smer = 1) { return this.h.pridaj(el.animate([{ transform: `rotate(${od}deg)` }, { transform: `rotate(${od + 360 * smer}deg)` }], { duration: d, iterations: Math.ceil(T / d) + 1, fill: 'both' })); }
    // o: { x, y stred alebo kotva v px, w šírka v px, ax, ay kotva 0–1, k pohyb, vlna, toc, do: rodič, plna: celá plocha }
    daj(def, o = {}) {
      const el = document.createElement('div'), [, , w, h] = def ? def.r : [0, 0, 1, 1], W = o.w || w * this.u, Hh = o.h || W * h / w, ax = o.ax === undefined ? .5 : o.ax, ay = o.ay === undefined ? .5 : o.ay;
      el.className = 'x-ukazky-v'; el.style.cssText = `left:${(o.x - ax * W).toFixed(1)}px;top:${(o.y - ay * Hh).toFixed(1)}px;width:${W.toFixed(1)}px;height:${Hh.toFixed(1)}px;transform-origin:${(o.ox === undefined ? ax : o.ox) * 100}% ${(o.oy === undefined ? ay : o.oy) * 100}%${o.css ? ';' + o.css : ''}`;
      if (def) { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = url(def, W); this.h.defy.add(def); this.h.obr.push(im); im.style.transformOrigin = `${(o.vx === undefined ? ax : o.vx) * 100}% ${(o.vy === undefined ? ay : o.vy) * 100}%`; el.appendChild(im); if (o.vlna) this.vlna(im, o.vlna); if (o.toc) this.toc(im, o.toc, 0, o.smer || 1); }
      (o.do || this.el).appendChild(el); if (o.k) this.pohyb(el, o.k, o.p); return el;
    }
    // skupina (kamera): vlastná vrstva cez celú scénu, do nej idú kresby cez do:
    skupina(o = {}) { const el = document.createElement('div'); el.className = 'x-ukazky-svet'; el.style.transformOrigin = o.bod ? `${o.bod[0]}px ${o.bod[1]}px` : '50% 50%'; if (o.css) el.style.cssText += o.css; (o.do || this.el).appendChild(el); if (o.k) this.pohyb(el, o.k, o.p); return el; }
    plocha(css, o = {}) { const el = document.createElement('div'); el.className = 'x-ukazky-plocha'; el.style.cssText = `background:${css};${o.css || ''}`; (o.do || this.el).appendChild(el); if (o.k) this.pohyb(el, o.k); return el; }
    hviezdy(n, zrno, o = {}) { // jedna vrstva hviezd na celú scénu (o.h násobok výšky)
      const W = this.W, Hh = this.H * (o.h || 1), r = nah(zrno), m = Math.max(.8, Math.min(1.5, this.u)); let v = '';
      for (let i = 0; i < n; i++) { const x = r() * W, y = r() * Hh * (o.po || 1), k = r(); v += k > .86 ? mStar4(+x.toFixed(1), +y.toFixed(1), (3 + r() * 3.5) * m, '#FFE9A0') : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((.7 + k * 1.1) * m).toFixed(1)}" fill="${k > .5 ? '#fff' : '#CFC8FF'}" opacity="${(.35 + k * .6).toFixed(2)}"/>`; }
      return this.daj({ r: [0, 0, Math.round(W), Math.round(Hh)], v }, { ax: 0, ay: 0, x: 0, y: o.y || 0, w: W, h: Hh, ...o, h2: 0 });
    }
    // mraky pri spodnom okraji cez celú šírku; na šírku ich je viac, nie sú väčšie
    popredie(defy, o = {}) { const W = this.W, u = this.u, kus = 250 * u, n = Math.max(2, Math.ceil(W / kus)); for (let i = 0; i <= n; i++) { const w = (300 + (i * 67) % 90) * u, x = W * i / n, d = (i % 2 ? 1 : -1) * 34 * u; this.daj(defy[i % defy.length], { x, y: this.H + ((i * 37) % 30 + 14) * u, w, ay: 1, k: o.k ? o.k(d, w) : [[0, { x: d }], [15000, { x: -d }, 'l']] }); } }
    // sova letiaca: štvorica obrázkov s krídlami, prepína sa priehľadnosťou
    letsova(vyraz, vzhlad, o) {
      const el = this.daj(null, { ...o, w: o.w, h: o.w * 262 / 304 }), t = o.tempo || 640; const uhly = [[118, 4], [84, 16], [42, 6], [70, -26]];
      uhly.forEach((a, i) => { const im = new Image(), d = sova(vyraz, vzhlad, { krid: a }); im.alt = ''; im.src = url(d, o.w); im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; this.h.defy.add(d); this.h.obr.push(im); el.appendChild(im);
        const n = uhly.length, K = Array.from({ length: n + 1 }, (_, j) => ({ offset: j / n, opacity: j % n === i ? 1 : 0, easing: 'steps(1,end)' })); this.h.pridaj(im.animate(K, { duration: t, iterations: Math.ceil(T / t) + 1, fill: 'both' })); });
      return el;
    }
    // spoločný koniec: dve pierka sa skrížia do znaku X a pod nimi je názov
    znak(t = 12500) {
      const S = this, u = this.u, cy = this.sir && this.H < 420 ? this.Y(-60) : this.Y(-50), w = 230 * u;
      this.plocha('radial-gradient(circle at 50% 44%, #2F2580F2, #15113FF5 52%, #0A0C16FA)', { k: [[t - 500, { o: 0 }], [t + 250, { o: 1 }]] });
      this.hviezdy(46, 91, { k: [[t - 300, { o: 0 }], [t + 500, { o: .9 }]] });
      this.daj(ziara('#FFE2A0', .55), { x: S.X(0), y: cy, w: 420 * u, k: [[t + 500, { o: 0, s: .4 }], [t + 1000, { o: 1, s: 1 }, 'v']] });
      const pero = z => ({ r: [-4, -4, 72, 72], v: `<g stroke="#120F33" stroke-linejoin="round" stroke-linecap="round">${z < 0 ? xPierko(42, '#A48BFF', '#7A5AF8', '#E6DEFF') : xPierko(-42, '#FFD766', '#F0A81E', '#FFF6D2')}</g>` });
      for (const z of [-1, 1]) this.daj(pero(z), { x: S.X(0), y: cy, w, k: [[t, { x: z * (S.W / 2 + w * .5), y: -S.H * .3, r: z * 150, o: 1 }], [t + 850, { x: 0, y: 0, r: 0 }, 'm']] });
      this.daj({ r: [-14, -14, 28, 28], v: `<g stroke="#120F33" stroke-linejoin="round">${mStar5(0, 0, 11, '#FFFDF8', 3)}</g>` }, { x: S.X(0), y: cy, w: w * .36, k: [[t + 700, { s: 0, r: -90 }], [t + 1150, { s: 1, r: 0 }, 'p']] });
      const l = document.createElement('div'); l.className = 'x-ukazky-logo'; l.style.cssText = `top:${cy + 128 * u}px;--ls:${Math.max(34, 50 * u)}px`; l.innerHTML = logo(); this.el.appendChild(l);
      this.pohyb(l, [[t + 750, { o: 0, y: 16 * u }], [t + 1250, { o: 1, y: 0 }, 'v']]);
    }
  }
  const nah = z => { let n = z * 7919 + 13; return () => (n = (n * 16807) % 2147483647) / 2147483647; };
  let uid = 0;
  const ziara = (f = '#FFE58A', o = 1) => { const i = 'z' + (++uid); return { r: [-50, -50, 100, 100], v: `<defs><radialGradient id="${i}"><stop offset="0" stop-color="${f}" stop-opacity="${.9 * o}"/><stop offset=".4" stop-color="${f}" stop-opacity="${.36 * o}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient></defs><circle r="50" fill="url(#${i})"/>` }; };
  // Múdra v danom vzhľade (nezávisle od toho, čo má dieťa oblečené); rám aj s krídlami 304 × 262, nohy v 90 % výšky
  const sova = (vyraz = 'radost', vzhlad = {}, o = {}) => { const p = XSova.skuska; XSova.skuska = vzhlad; try { const s = mudra(vyraz, o); return { r: [-52, -30, 304, 262], v: s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''), css: '.mz-zavrete{opacity:0}' }; } finally { XSova.skuska = p; } };
  // vec z Dedinky; cast = len pohyblivá časť (trieda), bez = kresba bez nej
  const vec = (id, noc, o = {}) => { const r = dedinkaKresby.RAMCEK[id] || [-60, -100, 120, 110], [x, y, w, h] = r; return { r: [x - 8, y - 8, w + 16, h + 18], noc, css: `${o.cast ? `*{visibility:hidden}.${o.cast},.${o.cast} *{visibility:visible}` : ''}${o.bez ? `.${o.bez}{display:none}` : ''}`, v: `<g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${dedinkaVec(id, { x: 0, y: 0, s: 1, tien: !o.cast, ...(o.farby || {}) })}</g>` }; };

  /* ---------- priebeh ---------- */
  function postav(h) {
    const W = h.scena.clientWidth, Hh = h.scena.clientHeight; h.A = []; h.obr = []; h.svet.replaceChildren(); h.defy.forEach(zmaz); h.defy.clear(); h.W = W; h.Hh = Hh;
    const F = h.film; h.svet.style.background = F.nebo; F.scena(new Scena(h, h.svet, W, Hh));
    h.texty.forEach((p, i) => { const [t] = F.titulky[i], k = i < F.titulky.length - 1 ? F.titulky[i + 1][0] : T, f = x => Math.min(1, Math.max(0, x / T));
      h.pridaj(p.animate([{ offset: 0, opacity: 0, transform: 'translateY(8px)' }, { offset: f(t), opacity: 0, transform: 'translateY(8px)', easing: E.v }, { offset: f(t + 420), opacity: 1, transform: 'none' }, ...(k === T ? [] : [{ offset: f(k - 260), opacity: 1, transform: 'none' }, { offset: f(k - 1), opacity: 0, transform: 'none' }]), { offset: 1, opacity: k === T ? 1 : 0, transform: 'none' }], { duration: T, fill: 'both' })); });
    h.A.forEach(a => a.pause());
    return Promise.all(h.obr.map(im => im.decode ? im.decode().catch(e => { if (!im.naturalWidth) console.warn('Ukážka: kresba sa nenačítala'); }) : null));
  }
  const cas = h => h.bezi ? Math.min(T, h.t + performance.now() - h.od) : h.t;
  const nastav = (h, t) => { h.t = t; h.A.forEach(a => { a.currentTime = t; }); };
  function plan(h) { // zvuky, krížik a koniec
    h.casy.forEach(clearTimeout); h.casy = []; const t = cas(h), po = (x, f) => { if (x >= t) h.casy.push(setTimeout(f, x - t)); };
    if (!h.tl.isConnected) { if (t >= KRIZIK) krizik(h); else po(KRIZIK, () => krizik(h)); }
    const kol = {}; for (const [x, z] of h.film.zvuky || []) { const k = kol[z] = (kol[z] === undefined ? -1 : kol[z]) + 1, r = ZvukDielna.R[z]; po(x, () => Zvuk.play(z, r && r.stup ? k % r.v : undefined)); }
    if (h.tiche) for (const x of h.film.pozy) po(x[0], () => poza(h, x[1])); po(T, () => zavri(h, true));
    h.casy.push(setInterval(() => { if (!h.este()) zavri(h); }, 400));
  }
  function krizik(h) { if (h.tl.isConnected || h.koniec) return; h.el.appendChild(h.tl); if (!h.tiche) h.tl.animate([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], { duration: 220, easing: E.p }); h.tl.focus({ preventScroll: true }); }
  // pokojná verzia (vypnuté pohyby v zariadení): niekoľko nehybných obrazov, ktoré sa pomaly prelínajú
  function poza(h, t) {
    const n = () => { h.A.forEach(a => { if (!h.textA.includes(a)) a.currentTime = t; }); };
    if (h.prva) { h.prva = false; n(); return; }
    h.svet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).finished.then(() => { n(); h.svet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, fill: 'forwards' }); }).catch(() => {});
  }
  function bez(h) { if (h.koniec || h.bezi || document.hidden) return; h.bezi = true; h.od = performance.now(); (h.tiche ? h.textA : h.A).forEach(a => { a.currentTime = h.t; a.play(); }); plan(h); }
  function stoj(h) { if (!h.bezi) return; const t = cas(h); h.bezi = false; h.t = t; h.casy.forEach(clearTimeout); h.casy = []; h.A.forEach(a => a.pause()); Zvuk.utis('xu-'); }
  function zavri(h, dohrate) {
    if (!h || h.koniec) return; h.koniec = true; h.casy.forEach(clearTimeout); h.odhlas(); h.el.classList.add('pryc'); if (H === h) H = null;
    if (!dohrate) { Zvuk.utis('xu-', 160); Zvuk.play('zavri'); }
    const hotovo = () => { h.A.forEach(a => a.cancel()); h.el.remove(); h.defy.forEach(zmaz); if (h.kde && h.kde.isConnected && h.kde.focus) h.kde.focus({ preventScroll: true }); h.vysledok(dohrate ? 'dohrate' : 'zavrete'); };
    h.el.style.pointerEvents = dohrate ? 'auto' : 'none'; const a = h.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dohrate ? 650 : 180, fill: 'forwards' }); a.onfinish = hotovo; setTimeout(() => { if (h.el.isConnected) hotovo(); }, 1200);
  }
  async function hraj(id, o) {
    if (H) return 'uz-bezi'; const film = XFILMY[id]; if (!film) throw new Error('neznáma ukážka ' + id);
    if (!Spat.OKNA.some(x => x[0] === '.x-ukazky')) Spat.OKNA.push(['.x-ukazky', '[data-xu-zavri]']); // tlačidlo Späť: do piatej sekundy len ostane v appke
    const el = document.createElement('div'); el.className = 'x-ukazky'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Ukážka: ' + o.nazov); el.tabIndex = -1; el.dataset.film = id;
    el.innerHTML = `<div class="x-ukazky-scena"><div class="x-ukazky-svet" aria-hidden="true"></div><i class="x-ukazky-ram"></i></div><div class="x-ukazky-pult">${film.titulky.map(t => `<p>${esc(t[1])}</p>`).join('')}</div>`;
    const tl = document.createElement('button'); tl.type = 'button'; tl.className = 'x-ukazky-zavri'; tl.dataset.xuZavri = ''; tl.setAttribute('aria-label', 'Zavrieť ukážku'); tl.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 13l22 22M35 13L13 35"/></svg>';
    const h = H = { id, film, el, tl, scena: el.firstChild, svet: el.querySelector('.x-ukazky-svet'), texty: [...el.querySelectorAll('.x-ukazky-pult p')], A: [], textA: [], obr: [], defy: new Set(), casy: [], t: 0, bezi: false, tiche: tiche(), prva: true, este: o.este || (() => true), kde: document.activeElement, pridaj(a) { this.A.push(a); return a; } };
    const slub = new Promise(r => { h.vysledok = r; });
    const kl = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (tl.isConnected) zavri(h); } else if (e.key === 'Tab') { e.preventDefault(); (tl.isConnected ? tl : el).focus(); } else if (!tl.isConnected || document.activeElement !== tl) e.stopPropagation(); };
    const vid = () => { if (document.hidden) stoj(h); else bez(h); }, stop = e => e.preventDefault();
    let ot; const vel = () => { clearTimeout(ot); ot = setTimeout(async () => { if (h.koniec || (h.scena.clientWidth === h.W && h.scena.clientHeight === h.Hh)) return; stoj(h); const t = h.t; await skladaj(); if (h.koniec) return; nastav(h, t); if (h.tiche) { h.prva = true; const p = h.film.pozy.filter(x => x[0] <= t).pop(); if (p) poza(h, p[1]); } bez(h); }, 160); };
    h.odhlas = () => { document.removeEventListener('keydown', kl, true); document.removeEventListener('visibilitychange', vid); removeEventListener('resize', vel); };
    const skladaj = async () => { await postav(h); h.textA = h.A.slice(-h.texty.length); };
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-xu-zavri]')) zavri(h); }); el.addEventListener('touchmove', stop, { passive: false }); el.addEventListener('wheel', stop, { passive: false });
    el.style.visibility = 'hidden'; el.classList.add('pryc'); document.body.appendChild(el); // .pryc: kým sa pripravuje, nie je to otvorené okno (Spat.okno, XUkazky.pokoj)
    try { await skladaj(); } catch (e) { H = null; el.remove(); throw e; }
    // príprava pod priehľadnou vrstvou: telefón si nakreslí hlavné obrazy a zvuky filmu, aby sa potom nič netrhalo
    // príprava sa dá kedykoľvek zrušiť: dieťa niečo začalo alebo rodič odišiel zo stránky
    const dost = () => h.koniec || !h.este() || !!(o.smie && !o.smie()), zrus = () => { h.koniec = true; if (H === h) H = null; h.A.forEach(a => a.cancel()); el.remove(); h.defy.forEach(zmaz); return 'nesmie'; };
    if (dost()) return zrus();
    el.style.opacity = '.01'; el.style.pointerEvents = 'none'; el.setAttribute('aria-hidden', 'true'); el.style.visibility = ''; const snimok = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
    const zv = Zvuk.on ? [...new Set(film.zvuky.map(z => z[1]))] : []; for (const z of zv) { ZVUK_SADY[z] = z.slice(0, -2); Zvuk.sada(z); }
    for (const p of film.pozy) for (const t of [p[1] - 700, p[1]]) { if (dost()) return zrus(); nastav(h, t); await snimok(); await snimok(); } nastav(h, 0); await snimok();
    for (let i = 0; i < 80 && zv.some(z => !ZvukDielna.R[z].bufy[0] || ZvukDielna.R[z].bufy.length < ZvukDielna.R[z].v); i++) { if (dost()) return zrus(); await new Promise(r => setTimeout(r, 50)); }
    let pr = performance.now(); for (let i = 0, d = 0; i < 40 && d < 3; i++) { await snimok(); const n = performance.now(); d = n - pr < 45 ? d + 1 : 0; pr = n; }
    if (dost()) return zrus();
    document.addEventListener('keydown', kl, true); document.addEventListener('visibilitychange', vid); addEventListener('resize', vel);
    el.style.opacity = ''; el.style.pointerEvents = ''; el.removeAttribute('aria-hidden'); el.classList.remove('pryc'); nastav(h, 0); el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); el.focus({ preventScroll: true }); if (o.zaciatok) o.zaciatok();
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); bez(h);
    return slub;
  }
  return { hraj, T, KRIZIK, sova, vec, ziara, nah, Scena,
    get bezi() { return H && H.id; }, zavri: () => zavri(H), over() { if (H && !H.este()) zavri(H); },
    // skúšky a snímky: zastaví film v čase t
    na(t) { if (!H) return false; stoj(H); nastav(H, t); return true; }, cas: () => H && H.od ? cas(H) : -1, pocty: () => H && { vrstvy: H.svet.querySelectorAll('.x-ukazky-v').length, pohyby: H.A.length, obr: H.obr.length, zle: H.obr.filter(i => !i.naturalWidth).length } };
})();

/* ---------- zvuky: tiché, mäkké, v tej istej stupnici ako appka; hrajú, len keď je zvuk v appke zapnutý ---------- */
(() => {
  if (ZvukDielna.R['xu-zaciatok-z']) return; const { N } = ZvukDielna, P = (n, ...a) => ZvukDielna.pridaj(n + '-z', ...a), { G4, A4, C5, D5, E5, G5, A5, C6, D6, E6, G6 } = N;
  const dych = (p, t, d, f, v = .16) => { p.ton(t, d, f, v, [1, .3, .12, .05], d * .35, d * .5); p.ton(t, d, f * 1.004, v * .6, [1, .2], d * .4, d * .5); };
  P('xu-zaciatok', 2.4, 'tuk', { zaklad: 'whoosh' }, p => { dych(p, 0, 2.3, C5 / 2, .22); dych(p, .2, 2.1, G4, .14); p.hraj('sklo', [[.5, G5], [.8, C6, .7]], .35, .3); });
  P('xu-ticho', 2.2, 'tuk', { zaklad: 'whoosh' }, p => { dych(p, 0, 2.1, A4 / 2, .22); dych(p, .1, 2, E5 / 2, .14); p.kal(.1, A4, .5, .5); p.kal(.55, E5 / 2, .4, .5); });
  P('xu-vietor', 1.8, 'tuk', { v: 2, zaklad: 'whoosh' }, (p, k) => { p.sum(0, 1.7, .5, 380 + k * 80, 1000, 1.1, 'vlna'); });
  P('xu-iskra', .9, 'tuk', { v: 6, stup: 1, drobny: 1, zaklad: 'star' }, (p, k) => { const f = [C5, D5, E5, G5, A5, C6][k]; p.kal(0, f, .7, .3); p.sklo(.03, f * 2, .35, .25); });
  P('xu-svetlo', 2.6, 'bezny', { zaklad: 'star' }, p => { dych(p, 0, 2.4, C5, .13); dych(p, .05, 2.3, E5, .09); dych(p, .1, 2.2, G4, .12); p.hraj('kal', [[0, C5], [.16, E5], [.32, G5], [.5, C6, 1.1]], .7, .4); p.hraj('sklo', [[.5, E6], [.7, G6, .5]], .3, .4); });
  P('xu-obruc', .9, 'tuk', { v: 2, zaklad: 'whoosh' }, (p, k) => { p.sum(0, .7, .4, k ? 1500 : 700, k ? 700 : 1700, 1.6, 'vlna'); p.sklo(.3, k ? E5 : G5, .4, .2); p.sklo(.42, k ? A5 : C6, .4, .24); });
  P('xu-rast', .6, 'tuk', { v: 5, stup: 1, drobny: 1, zaklad: 'pop' }, (p, k) => { p.drevo(0, 520 + k * 50, .7, .016); p.mar(.03, [C5, E5, G5, A5, C6][k], .8, .12); p.listie(.02, .16, .2); });
  P('xu-melodia', 3, 'tuk', { v: 3, stup: 1, zaklad: 'star' }, (p, k) => { const M = [[C5, E5, G5, E5, A5, G5], [A4, C5, E5, D5, G5, E5], [G4, D5, G5, A5, C6, G5]][k]; M.forEach((f, i) => { p.kal(i * .38, f, .6, .4); if (i % 2 === 0) p.str(i * .38, f / 2, .4, .4, .3); }); dych(p, 0, 2.8, M[0] / 2, .12); });
  P('xu-strana', .7, 'tuk', { zaklad: 'whoosh' }, p => { p.papier(0, .45, .7, 900, 2600); p.sum(0, .5, .25, 600, 1500, 1.2, 'vlna'); p.drevo(.44, 420, .4, .02); });
  P('xu-okno', .7, 'tuk', { v: 6, stup: 1, drobny: 1, zaklad: 'okno' }, (p, k) => { p.drevo(0, 700, .4, .008); p.kal(.04, [G4, A4, C5, D5, E5, G5][k], .8, .28); });
  P('xu-motor', 2.6, 'tuk', { zaklad: 'whoosh' }, p => { p.sum(0, 2.5, .6, 160, 620, 1, 'vlna'); dych(p, 0, 2.4, C5 / 4, .3); dych(p, .5, 1.9, G4 / 2, .16); });
  P('xu-znak', 2.6, 'bezny', { zaklad: 'star' }, p => { p.sum(0, .8, .25, 700, 2200, 1.4, 'vlna'); p.hraj('kal', [[.7, G4], [.85, C5], [1, E5], [1.15, G5, 1.1]], .7, .45); dych(p, .7, 1.8, C5 / 2, .16); dych(p, .8, 1.7, E5 / 2, .1); p.sklo(1.2, C6, .5, .4); });
})();

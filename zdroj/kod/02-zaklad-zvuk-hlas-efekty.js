/* Zvuky appky. 5.18: samotné zvuky (recepty) sú v 02a-zvuky-nastroje.js (spoločné) a 02b-zvuky-hier.js (sady hier), tu je ich prehrávanie,
   hlas Múdrej a odomykanie zvuku na iPhone. Rozhranie: Zvuk.play('ok') alebo Zvuk.hraj('peciatka'); v hrách Zvuk.hra('ok') zahrá zvuk práve
   otvorenej hry. Zoznam mien a kde znejú je v zdroj/zvuky.md. */
const Zvuk = (() => {
  let ctx = null, out = null, on = S.get('zvuk', true);
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let sposob = S.get('zvuk-sposob', 'web'); // na iPhone: 'web' (Web Audio) alebo 'subor' (krátke súbory)
  const D = { chyba: '', slucka: 'nespustená', posledny: '', nezname: {} };

  // Reťaz: zvuk -> (dozvuk malej drevenej izby) -> jemný kompresor -> reproduktor
  function dozvukIR(c) {
    const len = Math.floor(c.sampleRate * 1.1), b = c.createBuffer(2, len, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = b.getChannelData(k); let p = 0;
      for (let i = 0; i < len; i++) { p = p * .55 + (Math.random() * 2 - 1) * .45; d[i] = p * Math.exp(-i / (c.sampleRate * .22)); }
    }
    return b;
  }
  function retaz(c) {
    const comp = c.createDynamicsCompressor(), vstup = c.createGain(), dry = c.createGain(), wet = c.createGain(), conv = c.createConvolver();
    comp.threshold.value = -8; comp.knee.value = 4; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .2;
    vstup.gain.value = 1; dry.gain.value = .82; wet.gain.value = .2;
    setTimeout(() => { try { conv.buffer = dozvukIR(c); } catch (e) { /* bez dozvuku */ } }, 1500); // 5.17: výpočet dozvuku (asi 25 ms, na pomalom telefóne 100) nezdrží prvý ťuk; dovtedy hrá zvuk bez dozvuku
    vstup.connect(dry); dry.connect(comp); vstup.connect(conv); conv.connect(wet); wet.connect(comp); comp.connect(c.destination);
    return vstup;
  }
  let vstup = null, posun = 0; // posun: súbor pre iPhone sa kreslí až po rozbehu kompresora, ten na úplnom začiatku zvuk stíši
  function ac() {
    if (!on) return null;
    try {
      if (!ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) { D.chyba = 'Web Audio v prehliadači chýba'; return null; }
        ctx = new C();
        vstup = retaz(ctx);
        // iPhone: prázdny zvuk v tom istom ťuknutí odomkne zvukový kontext
        const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0);
      }
      if (ctx.state !== 'running') {
        // prerušený zvuk skúsime prebudiť; keď sa to do chvíle nepodarí, pri ďalšom ťuknutí vytvoríme nový
        const c = ctx;
        try { const p = c.resume(); if (p) p.catch(e => { D.chyba = 'resume: ' + e.name; }); } catch (e) { D.chyba = 'resume: ' + e.name; }
        setTimeout(() => { if (c === ctx && c.state !== 'running') { try { c.close(); } catch (e) {} ctx = null; } }, 800);
      }
      return ctx;
    } catch (e) { D.chyba = 'Web Audio: ' + e.name; ctx = null; return null; }
  }

  // --- nástroje ---
  function osc(c, typ, f, t0, gain, dl, utlm = .004, f2) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = typ; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dl);
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + utlm); g.gain.exponentialRampToValueAtTime(.0001, t0 + dl);
    o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dl + .05);
  }
  // drevená palička: krátky tón s malým poklesom a drevené klepnutie
  function drevo(c, f, t, v = .14, dl = .07) {
    const t0 = c.currentTime + posun + t;
    osc(c, 'sine', f, t0, v, dl, .002, f * .9);
    osc(c, 'sine', f * 3.95, t0, v * .22, dl * .35, .001);
    sum(c, t, .014, v * .5, 2600, 2200, 3);
  }
  function sum(c, t, d, v, f1, f2, q = 1.2) {
    // šum sa vyrobí raz pre každú dĺžku (mávnutie krídel v hre ho pri každom ťuknutí nevyrába znova)
    const pamat = c.sumy || (c.sumy = {});
    let buf = pamat[d];
    if (!buf) { const len = Math.max(1, Math.floor(c.sampleRate * d)), ch = (buf = pamat[d] = c.createBuffer(1, len, c.sampleRate)).getChannelData(0); for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t0 = c.currentTime + posun + t;
    s.buffer = buf; fl.type = 'bandpass'; fl.Q.value = q;
    fl.frequency.setValueAtTime(f1, t0); fl.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + Math.min(.01, d * .3)); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t0); s.stop(t0 + d);
  }
  // 5.18: hotový zvuk z receptu. Prvé zahranie ho nakreslí (pár ms), potom sa už len prehráva; zásobník prežije aj nový zvukový kontext.
  const R = ZvukDielna.R, ma = n => typeof n === 'string' && (Object.prototype.hasOwnProperty.call(zvuky, n) || !!R[n]);
  function bufer(c, n, k) {
    const z = R[n];
    if (!z.bufy[k]) { const d = ZvukDielna.kresli(n, k), b = c.createBuffer(1, d.length, ZvukDielna.SR); b.getChannelData(0).set(d); z.bufy[k] = b; }
    return z.bufy[k];
  }
  function znova(c, n) {
    const z = R[n], s = c.createBufferSource(), g = c.createGain();
    // stúpajúce zvuky idú po stupňoch; ostatné si vyberú inú obmenu ako naposledy
    let k = z.stup ? Math.min(z.v - 1, dalsiStup(c, n)) : z.v > 1 ? Math.floor(Math.random() * (z.v - (z.posl < 0 ? 0 : 1))) : 0;
    if (!z.stup && z.posl >= 0 && z.v > 1 && k >= z.posl) k++;
    z.posl = k; s.buffer = bufer(c, n, k);
    s.playbackRate.value = 1 + (Math.random() * 2 - 1) * (z.lad || .002); g.gain.value = .92 + Math.random() * .14;
    s.connect(g); g.connect(out); s.start(c.currentTime + posun);
  }
  // zvuky, ktoré prídu na rad, sa nakreslia dopredu po jednom vo voľných chvíľach, aby prvé ťuknutie nič nezdržalo
  let rad = [], kresli1 = false;
  function vopred(mena) {
    if (!on) return;
    for (const n of mena) if (R[n]) for (let k = 0; k < R[n].v; k++) if (!R[n].bufy[k]) rad.push([n, k]);
    if (rad.length && !kresli1) { kresli1 = true; dalsi1(); }
  }
  const pokoj = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 40);
  let pomocny = null;
  function dalsi1() {
    pokoj(() => {
      const x = rad.shift();
      try {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (x && OC) bufer(pomocny || (pomocny = new OC(1, 1, 44100)), x[0], x[1]);
      } catch (e) { D.chyba = 'príprava: ' + e.name; rad = []; }
      if (rad.length) dalsi1(); else kresli1 = false;
    });
  }

  // stúpajúce tóny: hviezdy a body idúce po sebe znejú stále o kúsok vyššie (po chvíli ticha sa začína odznova)
  let stupen = null; // stupeň, ktorý si vypýtala hra (tretie číslo v poradí, druhá slabika…)
  const stupne = {};
  const dalsiStup = (c, n) => { if (stupen != null) return stupen; const t = performance.now() / 1000, x = stupne[n] || (stupne[n] = { k: 0, t: -9 }); x.k = t - x.t < 1.2 ? x.k + 1 : 0; x.t = t; return x.k; };

  // Húknutie Múdrej: mäkké „hú-húú“ ako malá sovička. Tón je vyšší a má alikvoty (dutý hlas cez trojuholník a dych),
  // aby ho bolo počuť aj z malého reproduktora telefónu (starý hlboký tón G4 telefón skoro nezahral). Výška sa zakaždým nepatrne mení.
  function sovaTon(c, f, t, dl, v) {
    const t0 = c.currentTime + posun + t, o = c.createOscillator(), o2 = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(), vib = c.createOscillator(), vg = c.createGain();
    o.type = 'triangle'; o2.type = 'sine';
    o.frequency.setValueAtTime(f * 1.06, t0); o.frequency.exponentialRampToValueAtTime(f, t0 + .06); o.frequency.exponentialRampToValueAtTime(f * .94, t0 + dl);
    o2.frequency.setValueAtTime(f * 2.12, t0); o2.frequency.exponentialRampToValueAtTime(f * 2, t0 + .06); o2.frequency.exponentialRampToValueAtTime(f * 1.88, t0 + dl);
    vib.frequency.value = 5.5; vg.gain.value = f * .012; vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    lp.type = 'lowpass'; lp.frequency.value = f * 5; lp.Q.value = .7;
    const g2 = c.createGain(); g2.gain.value = .35;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .07); g.gain.setValueAtTime(v, t0 + dl * .55); g.gain.exponentialRampToValueAtTime(.0001, t0 + dl);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(out);
    for (const x of [o, o2, vib]) { x.start(t0); x.stop(t0 + dl + .05); }
    sum(c, t, Math.min(.18, dl), v * .22, f * 2.2, f * 1.6, 1.4); // dych na začiatku
  }
  const hu = (c, t, v = .7) => { const f = 560 * (.97 + Math.random() * .06); sovaTon(c, f, t, .2, .3 * v); sovaTon(c, f * .89, t + .3, .46, .34 * v); };
  // Zvuky, ktoré sa neskladajú z receptu: hlas a krídla Múdrej (schválené, nemenia sa) a fanfáry, za ktorými Múdra húkne
  const zvuky = {
    hoot: c => hu(c, 0),
    mudra: c => hu(c, 0),
    krid: c => sum(c, 0, .09, .09, 700, 1500, .9),
    // Múdra vzlietne: dve tiché mávnutia perím; pristane: jedno mäkké mávnutie a ťuk pazúrikov o drevo
    'sova-vzlet': c => { sum(c, 0, .11, .07, 600, 1500, .8); sum(c, .15, .1, .05, 700, 1600, .8); },
    'sova-pristan': c => { sum(c, 0, .1, .05, 1400, 700, .8); drevo(c, 1500, .1, .035, .03); },
    win: c => { znova(c, 'win'); hu(c, .62, .55); },
    'oslava-velka': c => { znova(c, 'oslava-velka'); hu(c, .8, .55); },
  };
  // slovenské mená pre nové volania
  const MENA = { tuk: 'tap', plod: 'pop', odraz: 'boing', spravne: 'ok', skus: 'bad', body: 'coin', hviezda: 'star', fanfara: 'win', dokoncenie: 'win', hukanie: 'hoot', tik: 'tick', srdce: 'heart', uder: 'bum', kridla: 'krid', odomknutie: 'cink', strom: 'seria', zaciatok: 'start', strana: 'whoosh', peciatka: 'dopad1' };
  const meno = n => ma(n) ? n : Object.prototype.hasOwnProperty.call(MENA, n) ? MENA[n] : '';
  const zahraj = (c, n) => zvuky[n] ? zvuky[n](c) : znova(c, n);
  // dĺžky (s doznievaním) pre súbory na iPhone a pre počítanie, koľko zvukov práve znie; zvuky z receptu majú svoju dĺžku v recepte
  const DLZKA = { hoot: .8, mudra: .8, krid: .12, 'sova-vzlet': .3, 'sova-pristan': .2, win: 1.5, 'oslava-velka': 1.7 };
  const dlzka = n => DLZKA[n] || R[n].dl;
  // na iPhone sa do súborov vopred pripravia len spoločné zvuky; zvuk hry tam v režime súborov zastúpi jeho základ (R[n].zaklad)
  const SUBORY = [...new Set([...Object.keys(DLZKA), ...Object.keys(R).filter(n => !n.includes('-') || n.startsWith('oslava-'))])];
  // zvuky, ktoré sa smú vynechať, keď ich znie naraz priveľa (ťuknutia, tikanie, body)
  const drobny = n => n === 'krid' || n === 'sova-vzlet' || n === 'sova-pristan' || !!(R[n] && R[n].drobny);
  const oslavny = n => !!(R[n] && R[n].oslava);
  // vyrovnanie hlasitosti: recepty sú vyrovnané už pri kreslení (ZvukDielna.UROVEN), tu sú len zvuky Múdrej
  const HL = { krid: 6, 'sova-vzlet': 4, 'sova-pristan': 4, hoot: 1, mudra: 1 };
  let znie = [], naposledy = {}, rychlo = 0;
  // stíšenie zvukov, ktoré práve doznievajú (odchod z hry, vypnutý zvuk). zac: začiatok mena, bez neho všetky
  let zive = [];
  function utis(zac = '', ms = 90) {
    const t = performance.now();
    for (const z of zive) if (z.n.startsWith(zac) && z.do > t) try { const g = z.g.gain, cas = z.c.currentTime; g.cancelScheduledValues(cas); g.setValueAtTime(g.value, cas); g.linearRampToValueAtTime(0, cas + ms / 1000); setTimeout(() => { try { z.g.disconnect(); } catch (e) { /* už odpojený */ } }, ms + 60); } catch (e) { /* zavretý kontext */ }
    for (const z of znie) if (z.n.startsWith(zac) && z.a) try { z.a.pause(); } catch (e) { /* nič */ }
    zive = zive.filter(z => z.do > t && !z.n.startsWith(zac)); znie = znie.filter(z => !z.n.startsWith(zac));
  }

  // --- iPhone ---
  function wav(d, sr) {
    const n = d.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVE'); s(12, 'fmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, d[i])); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7FFF, true); }
    return b;
  }
  const dataUrl = ab => { const u = new Uint8Array(ab); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return 'data:audio/wav;base64,' + btoa(s); };

  // Tichá slučka v bežnom prehrávači prepne iPhone do režimu médií: Web Audio potom hrá
  // aj v tichom režime a telefón ho medzi zvukmi neuspí.
  let slucka = null;
  function zapniSlucku() {
    try {
      if (!slucka) {
        slucka = document.createElement('audio');
        slucka.setAttribute('x-webkit-airplay', 'deny');
        slucka.loop = true; slucka.preload = 'auto';
        slucka.src = dataUrl(wav(new Float32Array(22050), 22050));
      }
      if (slucka.paused) {
        const p = slucka.play();
        if (p) p.then(() => { D.slucka = 'hrá'; }, e => { D.slucka = 'zlyhala'; D.chyba = 'slučka: ' + e.name; });
      }
    } catch (e) { D.chyba = 'slučka: ' + e.name; }
  }

  // Zvuk vyrobený vopred ako súbor WAV (záloha na iPhone a ukážky na vypočutie)
  const urly = {}, banka = {};
  const vykresli = oc => new Promise((res, rej) => { oc.oncomplete = e => res(e.renderedBuffer); const p = oc.startRendering(); if (p && p.then) p.then(res, rej); });
  async function subor(n) {
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OC) throw new Error('OfflineAudioContext chýba');
    const oc = new OC(1, Math.ceil(44100 * (dlzka(n) + .25 + .2)), 44100), g = oc.createGain();
    g.gain.value = .8 * (HL[n] || 1); g.connect(retaz(oc));
    const zivy = out; out = g;
    try { posun = .2; zahraj(oc, n); } finally { out = zivy; posun = 0; }
    const buf = await vykresli(oc);
    return wav(buf.getChannelData(0).subarray(8820), buf.sampleRate);
  }
  async function priprav() {
    for (const n of SUBORY) {
      try { urly[n] = dataUrl(await subor(n)); } catch (e) { D.chyba = 'súbor ' + n + ': ' + e.name; }
    }
  }
  function prehravace() {
    for (const n of Object.keys(urly)) if (!banka[n]) banka[n] = [0, 1].map(() => { const a = new Audio(); a.preload = 'auto'; a.src = urly[n]; a.load(); return a; });
  }
  function hrajSubor(n, v) {
    if (!banka[n]) return false;
    const zoz = banka[n], a = zoz.find(x => x.paused || x.ended) || zoz[0];
    try { a.currentTime = 0; a.volume = Math.min(1, v); } catch (e) {}
    const p = a.play(); if (p) p.catch(e => { D.chyba = 'súbor: ' + e.name; });
    if (znie.length) znie[znie.length - 1].a = a;
    return true;
  }

  // Pri každom ťuknutí zvuk zobudíme: iPhone ho po prerušení (zamknutie, iná appka, čítanie nahlas) uspí.
  function prebud() {
    if (!on) return;
    if (ios) { zapniSlucku(); prehravace(); }
    ac();
  }
  ['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, prebud, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    try { if (slucka) slucka.pause(); } catch (e) {}
    D.slucka = 'pozastavená';
    if (ctx) { try { ctx.close(); } catch (e) {} ctx = null; }
  });
  // zvuky sa pripravia až chvíľu po štarte, aby nezdržali otvorenie appky
  // 5.18: úplne prvý zvukový kontext stojí prehliadač niekedy aj pol sekundy (čaká na zvukové zariadenie). Nech sa to stane v pokojnej chvíli,
  // nie pri prvom ťuknutí; ďalšie kontexty sú potom hotové za pár milisekúnd. Na iPhone nie, tam sa zvuk odomyká len ťuknutím.
  function zahrej() { if (!ctx && !document.hidden) try { const C = window.AudioContext || window.webkitAudioContext, c = C && new C(); if (c) { const p = c.close(); if (p) p.catch(() => {}); } } catch (e) { /* nič */ } }
  setTimeout(() => { if (!ios) pokoj(zahrej); if (ios) priprav(); else vopred(['tap', 'pop', 'whoosh', 'start', 'okno', 'zavri', 'karta', 'ok', 'coin', 'bad']); }, 1500);

  // hlasitosť: v Mesačnom režime tichšie, počas hlasu témy ešte tichšie (hlas sa neprerušuje)
  function hlasitost() {
    let v = 1;
    try { if (typeof Rezim !== 'undefined' && Rezim.tmavy()) v *= .6; } catch (e) {}
    try { if (typeof Hlas !== 'undefined' && Hlas.hovori) v *= .4; } catch (e) {}
    return v;
  }
  function hrajWeb(n, v) {
    const c = ac();
    if (!c) return false;
    const g = c.createGain(); g.gain.value = .8 * v * (HL[n] || 1); g.connect(vstup);
    const zivy = out; out = g;
    try { zahraj(c, n); const t = performance.now(); zive = zive.filter(z => z.do > t); zive.push({ n, g, c, do: t + dlzka(n) * 1000 + 300 }); D.posledny = 'Web Audio (' + c.state + ')'; return true; } catch (e) { D.chyba = 'hranie: ' + e.name; return false; } finally { out = zivy; }
  }

  function hraj(m, krok) {
    const n = meno(m);
    if (!n) { D.nezname[m] = 1; return; } // neznáme meno nič nezhodí, vidí ho len test
    if (!on || (typeof document !== 'undefined' && document.hidden)) return;
    const t = performance.now();
    // ten istý zvuk dvakrát v tej istej chvíli neznie (napr. ťuk a dvojklik)
    if (t - (naposledy[n] || -1e9) < (n === 'tap' || n === 'tick' ? 45 : 70)) return;
    znie = znie.filter(k => k.do > t);
    // naraz znejú najviac štyri zvuky; drobné sa radšej vynechajú
    if (znie.length >= 4 && drobny(n)) return;
    // dve veľké oslavy cez seba nie
    if (oslavny(n) && znie.some(k => oslavny(k.n) && k.do - t > 600)) return;
    const predtym = naposledy[n] || -1e9; naposledy[n] = t; znie.push({ n, do: t + dlzka(n) * 1000 });
    // to isté drobné ťuknutie rýchlo po sebe je o kúsok tichšie, aby nešlo na nervy
    rychlo = drobny(n) && !(R[n] && R[n].stup) && t - predtym < 320 ? Math.min(5, rychlo + 1) : 0;
    const v = hlasitost() * (1 - rychlo * .08);
    if (ios && sposob === 'subor' && (hrajSubor(n, v) || (R[n] && R[n].zaklad && hrajSubor(R[n].zaklad, v)))) { D.posledny = 'súbor'; return; }
    stupen = krok >= 0 ? krok : null;
    try { hrajWeb(n, v); } finally { stupen = null; }
  }

  return {
    ios,
    get sposob() { return sposob; },
    set sposob(s) { sposob = s; S.set('zvuk-sposob', s); },
    hraj, play: hraj, utis,
    // zvuk práve otvorenej hry: hra('ok') v Pexese je 'pexeso-ok'. Hra bez vlastného zvuku dostane spoločný. krok: stupeň pri stúpajúcich zvukoch.
    hra(uloha, krok) {
      const s = ZVUK_SADY[(typeof st !== 'undefined' && st.hra || {}).id], n = s && typeof s === 'object' ? s[uloha] : s + '-' + uloha;
      if (ma(n)) hraj(n, krok); else if (uloha !== 'kolo') hraj({ tuk: 'tap', ok: 'ok', zle: 'bad', vyhra: 'win' }[uloha] || uloha);
    },
    // pri otvorení hry sa jej zvuky nachystajú dopredu
    sada(id) { const s = ZVUK_SADY[id]; if (s) { const z = typeof s === 'string' ? s : 'zm'; vopred(Object.keys(R).filter(n => n.startsWith(z + '-') || (z === 'opakuj' && /^ton\d$/.test(n))).concat('tick')); } },
    mena: () => [...new Set([...Object.keys(zvuky), ...Object.keys(R)])],
    ma: n => !!meno(n), nezname: () => Object.keys(D.nezname),
    subor,
    test(s) {
      if (!on) this.toggle();
      prebud();
      if (s === 'subor') { if (hrajSubor('ok', 1)) { D.posledny = 'súbor'; setTimeout(() => hrajSubor('coin', 1), 260); } else D.chyba = 'súbory ešte nie sú pripravené'; }
      else { hrajWeb('ok', 1); setTimeout(() => hrajWeb('coin', 1), 260); }
    },
    get on() { return on; },
    stav() { return ctx ? ctx.state : 'zatiaľ nespustený'; },
    diag() {
      return [
        'iPhone: ' + (ios ? 'áno' : 'nie'),
        'appka na ploche: ' + (navigator.standalone || matchMedia('(display-mode: standalone)').matches ? 'áno' : 'nie'),
        'Web Audio: ' + (ctx ? ctx.state : '–'),
        'pripravené zvuky: ' + Object.keys(R).filter(n => R[n].bufy[0]).length + '/' + Object.keys(R).length,
        ios ? 'tichá slučka: ' + D.slucka : '',
        ios ? 'súbory: ' + Object.keys(urly).length + '/' + SUBORY.length : '',
        'naposledy: ' + (D.posledny || '–'),
        'chyba: ' + (D.chyba || 'žiadna'),
      ].filter(Boolean).join(' · ');
    },
    toggle() {
      on = !on; S.set('zvuk', on);
      if (on) { prebud(); this.play('pop'); }
      else {
        utis('', 0); // po zapnutí sa nesmie dohrať starý zvuk
        Object.values(banka).flat().forEach(a => { try { a.pause(); } catch (e) {} });
        try { if (slucka) slucka.pause(); } catch (e) {}
        try { if (ctx) ctx.suspend(); } catch (e) {}
      }
      return on;
    },
  };
})();
/* Haptika: jemné vibrácie (Android; iPhone ich nepodporuje, vtedy sa nič nedeje). Vypína sa v profile (v zariadení) a pri „menej pohybu“. */
const Haptika = {
  vzory: { tuk: 12, spravne: [15, 40, 25], nespravne: 40, hotovo: [30, 50, 30, 50, 40], hviezdicka: [12, 30, 24] },
  zapnute: () => S.get('vibracie', true) !== false,
  mozno: () => { try { return !!navigator.vibrate && !matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } },
  hraj(p) { try { if (!Haptika.zapnute() || !Haptika.mozno()) return false; return navigator.vibrate(typeof p === 'string' ? Haptika.vzory[p] : p); } catch (e) { return false; } },
};
// staré volania s číslami ostávajú, ale každé bzučanie sa skráti na jemných najviac 60 ms
const vibruj = p => Haptika.hraj(Array.isArray(p) ? p.map((x, i) => i % 2 ? x : Math.min(x, 60)) : Math.min(p, 60));
const vibraciePrepinac = () => `<button class="hlas" data-vibracie aria-pressed="${Haptika.zapnute()}"><b>Vibrácie</b><small>${Haptika.zapnute() ? 'zapnuté' : 'vypnuté'}</small></button>`;

/* Čítanie nahlas (hlas telefónu) */
/* Krásny hlas: vety nahraté vopred hlasom Microsoft Viktória (a/<kľúč>.mp3, zoznam a/zoznam.json, skript zdroj/hlas.js).
   Čo nahraté nie je (napríklad meno dieťaťa) alebo keď nie je signál, prečíta hlas telefónu. */
const normVeta = t => String(t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const klucVety = t => { let h = 0x811c9dc5; for (const c of normVeta(t)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
// vety a kúsky viet spojené pre hlas telefónu (možnosti v kvíze dostanú čiarky a otáznik)
const spojVety = c => c.map((x, i) => i < c.length - 1 ? (/[.!?:,…]$/.test(x) || x === 'alebo' || c[i + 1] === 'alebo' ? x : x + ',') : (/[.!?…]$/.test(x) ? x : x + (c.includes('alebo') ? '?' : '.'))).join(' ');
const moznostiNahlas = m => m.flatMap((o, i) => i === m.length - 1 && i > 0 ? ['alebo', o] : [o]);
const Nahravky = {
  zoznam: null, el: null, gen: 0, hra: false,
  nacitaj() {
    try {
      fetch('a/zoznam.json').then(x => x.ok ? x.json() : null).then(z => {
        if (!Array.isArray(z)) return;
        this.zoznam = new Set(z);
        const el = document.getElementById('hlasy'); if (el) el.innerHTML = hlasyHtml();
      }).catch(() => {});
    } catch (e) {}
  },
  zapnute: () => !S.get('hlas-telefon', false),
  moze(casti) { return this.zapnute() && !!this.zoznam && casti.length > 0 && casti.every(c => this.zoznam.has(klucVety(c))); },
  hraj(casti, hotovo, chyba) {
    const a = this.el || (this.el = new Audio()), g = ++this.gen;
    let i = 0;
    const zle = () => { if (g !== this.gen) return; this.gen++; this.hra = false; chyba(); };
    const dalsi = () => {
      if (g !== this.gen) return;
      if (i >= casti.length) { this.hra = false; hotovo(); return; }
      a.src = 'a/' + klucVety(casti[i++]) + '.mp3';
      const p = a.play(); if (p && p.catch) p.catch(zle);
    };
    a.onended = () => { if (g === this.gen) setTimeout(dalsi, 150); };
    a.onerror = zle;
    this.hra = true; dalsi();
  },
  stop() { const hral = this.hra; this.gen++; this.hra = false; if (this.el) { try { this.el.pause(); } catch (e) {} } return hral; },
};
Nahravky.nacitaj();
const Hlas = {
  hovori: false, gen: 0, poistka: null,
  citaj(text, btn) {
    if (this.hovori) { this.stop(); return; }
    const casti = (Array.isArray(text) ? text : vetyZ(normVeta(text))).filter(Boolean);
    if (Nahravky.moze(casti)) {
      this.hovori = true; if (btn) btn.classList.add('on');
      Nahravky.hraj(casti, () => this.hotovo(), () => { this.hovori = false; this.telefonom(spojVety(casti), btn); });
      return;
    }
    this.telefonom(spojVety(casti), btn);
  },
  telefonom(text, btn) {
    try {
      const s = window.speechSynthesis;
      if (!s) { toast('Tento telefón nevie čítať nahlas.'); return; }
      const u = new SpeechSynthesisUtterance(text), v = hlasSk(), g = ++this.gen, moj = () => g === this.gen; // koniec staršieho čítania nesmie zhasnúť novšie
      const nejde = () => { if (!moj()) return; this.hotovo(); toast('Čítanie nahlas sa nepodarilo spustiť.'); };
      let zacal = false;
      u.lang = 'sk-SK'; u.rate = .95; if (v) u.voice = v;
      if (!v && s.getVoices().length) toast('Slovenský hlas v telefóne chýba, číta sa iným hlasom.');
      u.onstart = () => { zacal = true; };
      u.onend = () => { if (moj()) this.hotovo(); };
      u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) { if (moj()) this.hotovo(); } else nejde(); };
      // niektoré telefóny koniec ani chybu neohlásia: tlačidlo by ostalo svietiť a zvuky stíšené
      clearTimeout(this.poistka);
      this.poistka = setTimeout(() => { if (!moj()) return; if (zacal || s.speaking) this.hotovo(); else nejde(); }, 3000 + text.length * 160);
      this.hovori = true; if (btn) btn.classList.add('on');
      // Safari na iPhone niekedy nič neprečíta, keď sa cancel() zavolá tesne pred speak()
      if (s.speaking || s.pending) s.cancel();
      s.speak(u);
    } catch (e) { toast('Čítanie nahlas sa nepodarilo spustiť.'); }
  },
  hotovo() { this.hovori = false; clearTimeout(this.poistka); document.querySelectorAll('.citaj.on, .spr-citaj.on').forEach(b => b.classList.remove('on')); },
  stop() { this.gen++; Nahravky.stop(); try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} this.hotovo(); },
};

/* Efekty: jemné hviezdičky (iskričky) a srdiečka na plátne cez celú obrazovku. Konfety v appke nie sú (vlastník ich nechce, 12/2026):
   staré volania burst, rain a ohnostroj ostali, ale kreslia len pár trblietavých hviezdičiek, ktoré sa rozsvietia a zhasnú. */
const FX = (() => {
  const cv = document.getElementById('fx'), g = cv.getContext('2d');
  const COL = ['#FFC533', '#FFD768', '#FFE9A6', '#FFFFFF'];
  let P = [], beh = false, dpr = 1, posl = 0;
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
  size(); addEventListener('resize', size);
  // štvorcípa iskrička (ako hviezdičky pri Múdrej) a srdiečko
  function iskra(r) { const k = r * .28; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(k, -k, r, 0); g.quadraticCurveTo(k, k, 0, r); g.quadraticCurveTo(-k, k, -r, 0); g.quadraticCurveTo(-k, -k, 0, -r); g.closePath(); }
  function srdce(r) { g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.4, -r * .1, -r * .7, -r * 1.2, 0, -r * .45); g.bezierCurveTo(r * .7, -r * 1.2, r * 1.4, -r * .1, 0, r * .9); g.closePath(); }
  // život a pohyb sa rátajú v čase (1 = 1/60 s), nie v snímkach: pomalý telefón ani skryté okno efekt nepredĺžia
  function tick(ted) {
    const k = posl ? Math.min(4, Math.max(0, (ted - posl) / (1000 / 60))) : 1; posl = ted;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter(p => p.t < p.life);
    const tr = Math.pow(.94, k);
    for (const p of P) {
      p.t += k; if (p.t < 0) continue;
      p.vy += p.g * k; p.vx *= tr; p.vy *= tr; p.x += p.vx * k; p.y += p.vy * k;
      const u = p.t / p.life, sv = Math.sin(Math.PI * Math.min(1, u * 1.15)); // rozsvieti sa a zhasne
      g.save(); g.globalAlpha = Math.max(0, Math.min(1, sv * 1.4)); g.translate(p.x, p.y); g.rotate(p.rot + u * p.vr);
      g.fillStyle = p.c; g.strokeStyle = '#2A2356'; g.lineWidth = 2; g.lineJoin = 'round';
      if (p.k === 'heart') { srdce(p.s); g.fill(); g.stroke(); }
      else { iskra(p.s * (.35 + .65 * sv)); g.fill(); g.stroke(); }
      g.restore();
    }
    if (P.length) requestAnimationFrame(tick); else { beh = false; posl = 0; g.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function add(p) {
    if (tiche || P.length > 60) return;
    P.push(Object.assign({ t: 0, rot: (Math.random() - .5) * .5, vr: (Math.random() - .5) * .8, g: 0, life: 46 + Math.random() * 22, c: COL[Math.floor(Math.random() * COL.length)], s: 7 + Math.random() * 6, k: 'iskra' }, p));
    if (!beh) { beh = true; posl = 0; requestAnimationFrame(tick); }
  }
  // skryté okno: rozpracované efekty sa nedokončia neskôr nad inou obrazovkou
  document.addEventListener('visibilitychange', () => { if (document.hidden) { P = []; posl = 0; } });
  // pár iskričiek okolo bodu: rozletia sa len kúsok, jemne stúpajú a postupne (nie naraz) sa rozsvietia a zhasnú
  function iskricky(x, y, n, r = 34) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n - .5) * Math.PI * 1.7 + (Math.random() - .5) * .5, d = r * (.5 + Math.random() * .6);
      add({ x: x + Math.cos(a) * d * .35, y: y + Math.sin(a) * d * .35, vx: Math.cos(a) * d * .055, vy: Math.sin(a) * d * .055 - .3, g: -.004, t: -i * 4, s: 6 + Math.random() * 6 });
    }
  }
  return {
    iskricky,
    burst(x, y, n = 28, kinds, sila = 9) { iskricky(x, y, Math.max(3, Math.min(7, Math.round(n / 4))), 22 + sila * 3); },
    rain(n = 120) { const m = Math.max(4, Math.min(9, Math.round(n / 12))); for (let i = 0; i < m; i++) add({ x: innerWidth * (.1 + Math.random() * .8), y: innerHeight * (.08 + Math.random() * .4), vx: 0, vy: -.15, t: -i * 7 - Math.random() * 6, life: 60 + Math.random() * 20, s: 8 + Math.random() * 7 }); },
    hearts(x, y) { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2, v = 2.5 + Math.random() * 2.5; add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, k: 'heart', c: i % 2 ? '#FF5A5F' : '#FF6FA8', g: .04, life: 60, s: 8 + Math.random() * 4, t: -i * 2 }); } },
    ohnostroj(n = 5) { n = Math.min(n, 3); for (let i = 0; i < n; i++) setTimeout(() => { iskricky(innerWidth * (.2 + Math.random() * .6), innerHeight * (.15 + Math.random() * .3), 5, 40); Zvuk.play('iskra'); }, i * 520); },
  };
})();
const stred = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function letiText(x, y, text) { if (tiche) return; const s = document.createElement('span'); s.className = 'float-pts'; s.textContent = text; s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.appendChild(s); setTimeout(() => s.remove(), 1200); }
function zablesk(farba) { if (tiche) return; const d = document.createElement('div'); d.className = 'flash'; d.style.background = farba; document.body.appendChild(d); setTimeout(() => d.remove(), 600); }
let toastT;
function toast(text) { const t = document.getElementById('toast'); t.textContent = text; t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2800); }


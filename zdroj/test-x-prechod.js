// Svetom X: načítanie, premena a zvuky X (47-x-prechod.js, uvod-x.html, 79i, 79k). Spúšťa ho test-x.js.
const fs = require('fs'), path = require('path'), cit = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
module.exports = (A, ok) => {
  const src = ['temy.js', 'obrazky.js', 'misie.js', 'kvizy.js', 'tyzden.js', 'anglictina.js', 'rodic-brana.js', 'rodic-panel.js'].map(f => cit('../' + f)).join('\n') + '\n' + require('./zloz.js').zloz().match(/^<script>\n([\s\S]*?)^<\/script>$/m)[1].replace(/\r\n/g, '\n');
  const B = new Function(src + '\nreturn { st, SvetomX, XPrechod, XHudba, XZvuk, Zvuk, ZvukDielna, xpM, XSova, DZ_KRIDLA, dedinkaKresby, SVEDOK: XPrechod.sova({ perie: "hviezdne", klobuk: "koruna" }, "ahoj", {}) };')(), { XPrechod: P, XHudba: H, XZvuk: Z, SvetomX: X, ZvukDielna: D, st } = B, cast = X.casti.prechod;
  // premena
  ok('premena: časť sa dá spustiť znova z panela rodiča', typeof cast.hraj === 'function' && typeof cast.na.zapnute === 'function' && typeof cast.na.obrazovka === 'function');
  ok('premena: trvá 11 až 14 sekúnd', P.KON >= 11000 && P.KON <= 14000); ok('premena: každý domček v Dedinke má kresbu', P.DED.every(([m]) => B.dedinkaKresby.RAMCEK[m]), P.DED.filter(([m]) => !B.dedinkaKresby.RAMCEK[m]));
  ok('premena: skutočná Múdra v novom oblečení a skúška vzhľadu sa po kreslení vráti', /<path/.test(B.SVEDOK) && B.XSova.skuska === undefined);
  P.W = 390; P.H = 844; P.naS = false; P.drahy(); P.body(); const dr = [P.b2, P.b4, P.b5]; ok('premena: dráhy letu majú rastúci čas', dr.every(b => b.every((x, i) => !i || x[0] > b[i - 1][0]))); ok('premena: Múdra letí plynule, bez skoku', dr.every(b => { for (let t = b[0][0]; t < b.at(-1)[0]; t += 16) { const p = P.cesta(b, t), q = P.cesta(b, t + 16); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 80) return false; } return true; }));
  ok('premena: X sa z hviezd zloží pred preletom', P.xb.every(c => c.every(b => b.t + 520 < 7250))); ok('premena: všetky mená detí', (globalThis.window = globalThis.window || {}, true) && Array.isArray(P.mena()));
  const kod = cit('kod/47-x-prechod.js'), css = cit('styly/79i-x-prechod.css'), uvod = cit('uvod-x.html'), cssU = cit('styly/79k-x-uvod.css');
  ok('premena: dá sa preskočiť, aj klávesom Escape', /data-xp-pr/.test(kod) && /Escape/.test(kod)); ok('premena: pokojná verzia pri obmedzení pohybu', /prefers-reduced-motion/.test(kod) && /prefers-reduced-motion/.test(css)); ok('premena: nič sa nehýbe donekonečna', !/infinite/.test(css + cssU) && !/iterations:\s*Infinity/.test(kod));
  ok('premena: mená sa vkladajú bezpečne', /esc\(m\)/.test(kod)); ok('premena: v kóde nie je žiadny kód X', !/[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){5}/.test(kod + uvod)); ok('načítanie X: bez skriptu a cudzích adries', !/<script|https?:\/\/(?!www\.w3\.org)/.test(uvod));
  // hudba
  const N = H.rozpis(), NAS = ['sklo', 'kov', 'kal', 'spev', 'hlb', 'uder', 'vzduch', 'pad']; ok('hudba: noty idú po sebe a nástroje existujú', N.length > 100 && N.every((n, i) => NAS.includes(n[1]) && n[3] > 0 && n[4] > 0 && (!i || n[0] >= N[i - 1][0]))); ok('hudba: zmestí sa do premeny', N.at(-1)[0] <= P.KON / 1000);
  // zvuky X
  const ALIAS = [...cit('kod/02-zaklad-zvuk-hlas-efekty.js').match(/const MENA = \{([^}]*)\}/)[1].matchAll(/(\w+):/g)].map(m => m[1]);
  const X_ = Object.keys(D.R).filter(n => /^x-/.test(n)); ok('zvuky X: každý má bežného zástupcu', X_.length >= 9 && X_.every(n => D.R[n].zaklad && D.R[D.R[n].zaklad] && !/^x-/.test(D.R[n].zaklad)), X_); ok('zvuky X: každá náhrada existuje', Object.values(Z.M).every(n => D.R[n]) && Object.keys(Z.M).every(n => (D.R[n] || ALIAS.includes(n)) && !/^x-/.test(n)), Object.keys(Z.M).filter(n => !D.R[n] && !ALIAS.includes(n)));
  for (const n of X_) for (let k = 0; k < D.R[n].v; k++) { const d = D.kresli(n, k); let m = 0, zle = 0; for (const v of d) { if (!Number.isFinite(v)) zle = 1; m = Math.max(m, Math.abs(v)); } ok(`zvuk ${n} ${k}: znie a nepraská`, !zle && m > .05 && m <= .81 && Math.abs(d.at(-1)) < .02, m); }
  const den = 864e5; st.dietaId = 'xp1'; X.ucet('up'); X.prijmi('up', null); st.hra = null; ok('zvuky X: bez X ostávajú bežné', Object.keys(Z.M).every(n => Z.meno(n) === n));
  X.prijmi('up', { od: Date.now() - den, dni: 365, vypnute: false, kod: 'a' }); ok('zvuky X: s X znejú nové', Z.meno('tap') === 'x-tap' && Z.meno('whoosh') === 'x-whoosh'); ok('zvuky X: Múdra, výhra a hry sa nemenia', ['win', 'oslava-velka', 'ok', 'zle', 'sova', 'hu'].every(n => Z.meno(n) === n) && Object.keys(Z.M).every(n => !/sov|mudr|hu/.test(n)));
  st.hra = { id: 'sova' }; ok('zvuky X: v hre znejú bežné zvuky hry', Object.keys(Z.M).every(n => Z.meno(n) === n)); st.hra = null; X.prijmi('up', null);
};

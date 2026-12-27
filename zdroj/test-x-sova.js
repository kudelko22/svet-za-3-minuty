// Skúšky časti Moja sova, mená a oblečenie (43-x-sova.js, 79e-x-sova.css, mudra() a postavicka() v obrazky.js). Volá ich zdroj/test-x.js s platným Svetom X a dieťaťom d1.
const fs = require('fs'), path = require('path');
module.exports = (A, ok) => {
  const { S, st, SvetomX: X, XVeci: V, postavicka, X_SKINY } = A, c = X.casti.sova, { XSova, XMeno, XSkin, XS_SKUPINY: SK, XS_NAZVY: NA, XS_OBLEKY: OB, XS_PRO: PRO, mudra } = c, j = JSON.stringify;
  const av = { vlasy: 'afro', farbaVlasov: '#6B4226', koza: '#F6C9A0', oci: 'bodky', usta: 'usmev', okuliare: 'okruhle', tricko: '#4C7DFF', vzor: 'ziadny', doplnok: 'ziadny', zvieratko: 'macka', kuzlo: 'ziadne', pozadie: '#D6E6FF' };
  const zlyText = s => /undefined|NaN|\[object|<text|<script|<image|<use|href=|\son\w+=|url\((?!#)/.test(s), id = x => /^[a-z0-9-]{1,18}$/.test(x);
  const cisto = () => { S.set('x-veci-d1', null); XSova.pamat = null; XSova.skuska = undefined; }; const stareMeno = st.meno, stary = st.avatar; st.meno = 'Ema'; st.avatar = av; cisto();

  // --- katalóg: koľko toho je, mená kľúčov sa zmestia do databázy ---
  const n = k => Object.keys(SK[k].m).length; ok('dosť vecí pre sovu', n('perie') >= 8 && n('okuliare') >= 6 && n('klobuk') >= 10 && n('satka') >= 6 && n('bidlo') >= 6 && n('kostym') >= 3, Object.keys(SK).map(k => k + n(k)));
  ok('dosť oblečení', Object.keys(OB).length >= 8 && Object.keys(X_SKINY.pozadie).length >= 6); ok('dosť farieb mena', Object.keys(c.XS_MENA).length >= 5);
  const vsetky = [...Object.keys(SK).flatMap(k => Object.keys(SK[k].m).map(i => [i, c.xsVec(k, i)])), ...Object.keys(NA).flatMap(k => Object.keys(NA[k]).map(i => [i, `o-${k}-${i}`]))];
  ok('id sú krátke a jedinečné', vsetky.every(([i, v]) => id(i) && /^[a-z0-9-]{1,24}$/.test(v)) && new Set(vsetky.map(x => x[1])).size === vsetky.length, vsetky.filter(([i, v]) => !id(i) || v.length > 24)); ok('všetko sa zmestí medzi získané veci', vsetky.length + 10 < V.MAX * .7, vsetky.length);
  ok('id mien', Object.keys(c.XS_MENA).every(i => /^[a-z0-9]{1,14}$/.test(i))); ok('každá vec v šatni má kresbu a naopak', Object.keys(NA).every(k => j(Object.keys(NA[k]).sort()) === j(Object.keys(X_SKINY[k]).sort())), Object.keys(NA).map(k => Object.keys(X_SKINY[k]).filter(i => !NA[k][i])));
  ok('celé oblečenie má oblek, hlavu aj ruku', Object.keys(OB).every(i => ['oblek', 'hlava', 'ruka'].every(k => X_SKINY[k][i])));
  const odmeny = ['k-2027-01', 'k-2027-02', 'k-2027-03', 'o-hlava-ladova-koruna', 'o-pozadie-polarna-ziara', 'o-hlava-skraboska', 'o-ruka-balonik', 'o-hlava-snezienky', 'o-ruka-dazdnik']; ok('odmeny z Cesty mesiaca existujú a sú v PRO', odmeny.every(o => PRO.has(o) && vsetky.some(x => x[1] === o)) && PRO.size === odmeny.length);

  // --- kresby sovy: každá vec v každom výraze, pri lete aj v kostýme ---
  const vyrazy = ['ahoj', 'stoji', 'radost', 'oslava', 'premysla', 'spi', 'zvedava', 'povzbudenie'], zle = [];
  for (const k of ['perie', 'klobuk', 'okuliare', 'satka', 'kostym']) for (const i of Object.keys(SK[k].m)) {
    XSova.skuska = { [k]: i }; for (const v of vyrazy) { const s = mudra(v, { extra: 1 }); if (zlyText(s) || !s.includes('data-vz="')) zle.push(k + i + v); if ((s.match(/<g\b/g) || []).length !== (s.match(/<\/g>/g) || []).length) zle.push('neuzavreté g ' + i + v); }
    for (const u of [[86, 3], [20, 0], [140, 30]]) if (zlyText(mudra('radost', { krid: u }))) zle.push('let ' + i);
  }
  ok('kresby sovy sú celé a bez cudzieho textu', !zle.length, zle.slice(0, 5)); XSova.skuska = { klobuk: 'constructor', perie: '__proto__', satka: 'nova-vec' }; ok('neznáme veci sova nemá', !mudra('ahoj').includes('data-vz'));
  XSova.skuska = null; const obyc = mudra('ahoj'); XSova.skuska = { klobuk: 'cylinder' }; ok('kostým na obrázku odmeny nezávisí od oblečenia', mudra('radost', { kostym: 'k-2027-01' }).includes('data-vz') && !mudra('radost', { kostym: 'k-2027-01' }).includes('cylinder')); XSova.skuska = undefined;
  { const cislo = s => s.replace(/\bmo\d+/g, 'mo'), teraz = mudra('ahoj'); ok('bez vecí je Múdra ako doteraz', cislo(teraz) === cislo(obyc) && !obyc.includes('data-vz'), [obyc.length, teraz.length, V.daj().sova, st.dietaId]); } ok('bidlá sa vedia vložiť do domčeka', Object.keys(SK.bidlo.m).every(i => c.xsBidloKresba(i).includes('<path') && !zlyText(c.xsBidloKresba(i))) && c.xsBidloKresba('').length > 100);

  // --- postavička: každá vec na každom účese ---
  const zp = []; for (const vl of ['kratke', 'jezko', 'kucery', 'mikado', 'dlhe', 'copiky', 'chvost', 'ziadne', 'irokez', 'drdol', 'ofina', 'dvadrdoly', 'vlny', 'afro']) for (const k of Object.keys(NA)) for (const i of Object.keys(NA[k])) { const s = postavicka({ ...av, vlasy: vl, x: { [k]: i } }); if (zlyText(s) || (s.match(/<g\b/g) || []).length !== (s.match(/<\/g>/g) || []).length) zp.push(vl + k + i); }
  ok('postavičky sú celé', !zp.length, zp.slice(0, 5)); ok('farba od priateľa sa do kresby nedostane neoverená', !postavicka({ ...av, koza: '"/><script>', x: { ruka: 'kral', oblek: 'kral' } }).includes('<script'));

  // --- obliekanie: s X, z Cesty mesiaca, po skončení ---
  XSova.sk = 'klobuk'; XSova.daj('koruna'); ok('klobúk sa oblečie a ostane', V.daj().sova.klobuk === 'koruna' && V.ma('s-klobuk-koruna')); XSova.daj('koruna'); ok('druhé ťuknutie ho zloží', V.daj().sova.klobuk === '' && V.ma('s-klobuk-koruna'));
  XSova.sk = 'kostym'; XSova.daj('k-2027-01'); ok('kostým treba získať na Ceste', V.daj().sova.kostym === '' && !V.ma('k-2027-01')); V.vezmi('k-2027-01'); XSova.daj('k-2027-01'); ok('získaný kostým sa oblečie', V.daj().sova.kostym === 'k-2027-01');
  XSova.pamat = null; XSova.sk = 'satka'; XSova.daj('motylik'); ok('nová šatka kostým zloží', V.daj().sova.kostym === '' && V.daj().sova.satka === 'motylik'); XSova.kocka(null); ok('kocka nedá nezískaný kostým', !V.ma('k-2027-02') && V.daj().sova.kostym === '');
  XSkin.sk = 'sada'; XSkin.daj('drak'); ok('celé oblečenie naraz', j(V.daj().skin) === j({ oblek: 'drak', hlava: 'drak', ruka: 'drak', pozadie: '' })); XSkin.daj('drak'); ok('a naraz dole', !V.daj().skin.oblek && !V.daj().skin.hlava);
  XSkin.sk = 'ruka'; XSkin.daj('balonik'); ok('balónik treba získať na Ceste', V.daj().skin.ruka === ''); XMeno.daj('morske'); ok('farba mena', V.daj().meno === 'morske'); XMeno.daj('cff8800'); ok('vlastná farba', V.daj().meno === 'cff8800' && V.ma('m-vlastna')); XMeno.daj('zle"id'); ok('zlá farba neprejde', V.daj().meno === 'cff8800');
  ok('odtieň tam a späť', [0, 45, 120, 200, 300, 359].every(h => /^c[0-9a-f]{6}$/.test(XMeno.farba(h)) && Math.abs(XMeno.odtien(XMeno.farba(h)) - h) <= 1), [0, 120, 200].map(h => XMeno.odtien(XMeno.farba(h))));

  const obr = () => [XSova.obrazovka(), XMeno.obrazovka(), XSkin.obrazovka(), c.html.ja(), c.html.satnik({ id: 'd1', avatar: av })], cele = h => h.every(x => x && !/undefined|NaN|\[object/.test(x));
  for (const k of Object.keys(SK)) { XSova.sk = k; ok('polica ' + k, cele([XSova.polica()])); } for (const k of ['sada', ...Object.keys(NA)]) { XSkin.sk = k; ok('šatňa ' + k, cele([XSkin.polica()])); } XSova.sk = 'klobuk'; XSkin.sk = 'sada'; ok('obrazovky s X', cele(obr()));
  ok('bez emoji, ceny a výzvy', obr().every(h => !/[\u{1F000}-\u{1FAFF}\u2B50]|€|kúp|cena|predplat/iu.test(h))); ok('šatník len pre vlastné dieťa', c.html.satnik({ id: 'd2', avatar: av }) === '' && c.html.satnik({ novy: true, avatar: av }) === '');
  const stav = X.stav; X.prijmi('u1', { ...stav, vypnute: true }); ok('po skončení X sa získané dá zložiť aj obliecť', (XSova.daj('koruna'), V.daj().sova.klobuk === 'koruna') && (XSova.daj('koruna'), V.daj().sova.klobuk === '')); { const v = SK.klobuk.m, nove = Object.keys(v).find(i => !V.ma('s-klobuk-' + i)); XSova.daj(nove); ok('nové sa bez X nedá', V.daj().sova.klobuk === '' && XSova.polica().includes(`data-x-zamok="${v[nove].n}"`), nove); }
  cisto(); ok('obrazovky bez X sú celé a zamknuté', cele(obr()) && obr().slice(0, 3).every(h => h.includes('data-x-zamok=')) && !XSova.obrazovka().includes('data-x="sova:kocka"')); st.meno = '<img src=x>'; ok('meno sa nikdy nevloží ako HTML', obr().every(h => !h.includes('<img src=x'))); X.prijmi('u1', stav); XMeno.daj('zlate'); ok('ani farebné', obr().every(h => !h.includes('<img src=x')));

  // --- farby mena: kontrast aspoň 4,5 na všetkých podkladoch, kde sa meno ukazuje; vlastná farba v celom kruhu odtieňov ---
  const css = fs.readFileSync(path.join(__dirname, 'styly/79e-x-sova.css'), 'utf8').replace(/\r\n/g, '\n'), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, jas = l => .2126 * l[0] + .7152 * l[1] + .0722 * l[2], kon = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  const dni = ['#FFFDF8', '#FBF6EE', '#FFEEB5', '#F5E6C0', '#E6DEFF', '#D5EDFF'].map(h => jas(hex(h).map(lin))), noci = ['#27215F', '#18143F', '#352E7A', '#4D4372'].map(h => jas(hex(h).map(lin))), naj = (l, p) => Math.min(...p.map(b => kon(l, b)));
  const mix = (a, b, t) => a.map((x, i) => x * (1 - t) + b[i] * t), prechod = (f, p) => { let m = 99; for (let i = 0; i < f.length - 1; i++) for (let t = 0; t <= 1; t += .1) m = Math.min(m, naj(jas(mix(hex(f[i]), hex(f[i + 1]), t).map(lin)), p)); return +m.toFixed(2); };
  const dvojica = (sel, noc) => { const m = css.match(new RegExp((noc ? '\\.x-sova-noc\\.x-sova-noc\\) ' : '(?:^|\\} )') + '\\.' + sel + ' \\{ --xa: (#[0-9A-F]{6}); --xb: (#[0-9A-F]{6}); \\}', 'm')); return m && [m[1], m[2]]; };
  for (const i of ['x-meno', ...Object.keys(c.XS_MENA).filter(i => !['zlate', 'duhove'].includes(i)).map(i => 'x-m-' + i)]) { const d = dvojica(i, false), z = dvojica(i, true); ok('kontrast vo dne ' + i, d && prechod(d, dni) >= 4.5, d && prechod(d, dni)); ok('kontrast v noci ' + i, z && prechod(z, noci) >= 4.5, z && prechod(z, noci)); }
  const duha = [...css.matchAll(/\.x-m-duhove \{ --xg: linear-gradient\(([^;]*)\); \}/g)].map(m => m[1].match(/#[0-9A-F]{6}/g)); ok('dúhové vo dne', duha.length === 2 && prechod(duha[0], dni) >= 4.5, duha[0] && prechod(duha[0], dni)); ok('dúhové v noci', duha.length === 2 && prechod(duha[1], noci) >= 4.5, duha[1] && prechod(duha[1], noci));
  // oklch ako v prehliadači: z farby odtieň, svetlosť a sýtosť obmedzená rovnako ako v štýle
  const doLch = h => { const [r, g, b] = hex(h).map(lin), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b), a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, d = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(a, d), Math.atan2(d, a)]; };
  const zLch = ([L, C, h]) => { const a = C * Math.cos(h), b = C * Math.sin(h), l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.min(1, Math.max(0, v))); };
  const od = css.match(/min\(l, (\.\d+)\) min\(c, (\.\d+)\) h/), on = css.match(/max\(l, (\.\d+)\) min\(c, (\.\d+)\) h/), zd = css.match(/--xm\) (\d+)%, #1B1540/), zn = css.match(/--xm\) (\d+)%, #fff/); let nd = 99, nn = 99, fd = 99, fn = 99;
  for (const f of [...Array.from({ length: 72 }, (_, i) => XMeno.farba(i * 5)), ...c.XS_PASTELKY.map(f => 'c' + f.slice(1)), 'cffffff', 'c000000', 'cffff00', 'c0000ff', 'c808080']) { const h = '#' + f.slice(1), [L, C, H] = doLch(h); nd = Math.min(nd, naj(jas(zLch([Math.min(L, +od[1]), Math.min(C, +od[2]), H])), dni)); nn = Math.min(nn, naj(jas(zLch([Math.max(L, +on[1]), Math.min(C, +on[2]), H])), noci)); fd = Math.min(fd, naj(jas(mix(hex('#1B1540'), hex(h), zd[1] / 100).map(lin)), dni)); fn = Math.min(fn, naj(jas(mix([1, 1, 1], hex(h), zn[1] / 100).map(lin)), noci)); }
  ok('vlastná farba čitateľná vo dne aj v noci', nd >= 4.5 && nn >= 4.5, [nd, nn].map(x => x.toFixed(2))); ok('aj v staršom prehliadači', fd >= 4.5 && fn >= 4.5, [fd, fn].map(x => x.toFixed(2)));

  // --- štýly: nič sa nehýbe samo, všetko má svoju predponu ---
  ok('bez stáleho pohybu', !/infinite/.test(css)); ok('triedy majú predponu', [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.(x-[a-z0-9-]+|xs-[a-z]+)/g)].every(m => /^(x-sova|xs-|x-m-|x-meno|x-znak)/.test(m[1])));
  cisto(); st.meno = stareMeno; st.avatar = stary;
};

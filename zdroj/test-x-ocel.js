// Vzhľad „matná oceľ“ pre rodiny s X (79z-x-ocel.css): nesmie sa dotknúť appky bez X a musí byť čitateľný. Spúšťa ho test.js.
const fs = require('fs'), path = require('path');
module.exports = (A, ok) => {
  const css = fs.readFileSync(path.join(__dirname, 'styly/79z-x-ocel.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), kostra = fs.readFileSync(path.join(__dirname, 'appka.html'), 'utf8');
  const x = fs.readFileSync(path.join(__dirname, 'kod/03x-svetom-x.js'), 'utf8'), hlava = fs.readFileSync(path.join(__dirname, 'zostav.js'), 'utf8');
  // výbery oddelené čiarkou mimo zátvoriek; každý musí začínať triedou .x-ocel
  const bez = css.replace(/url\("[^"]*"\)/g, 'url()'), vybery = [...bez.matchAll(/([^{};]+)\{/g)].map(m => m[1].trim()).filter(v => v && !v.startsWith('@'));
  const casti = v => { const o = []; let h = 0, z = ''; for (const c of v) { if (c === '(') h++; if (c === ')') h--; if (c === ',' && !h) { o.push(z.trim()); z = ''; } else z += c; } return o.concat(z.trim()); };
  const zle = vybery.flatMap(casti).filter(v => !/^\.x-ocel(?![\w-])/.test(v));
  ok('oceľ: každé pravidlo platí len s triedou x-ocel', vybery.length > 40 && !zle.length, zle.slice(0, 3));
  ok('oceľ: bez animácií, rozmazania a filtrov', !/animation|@keyframes|backdrop-filter|filter:|transition/.test(bez));
  ok('oceľ: tesne pred 80-pokoj-bez-pohybu', /79z-x-ocel\.css\*\/\n\/\*@vloz styly\/80-pokoj-bez-pohybu\.css/.test(kostra));
  ok('oceľ: jeden vypínač a trieda už v hlave stránky', /^const X_VZHLAD = 'x-ocel';/m.test(x) && /classList\.add\('\$\{xVzhlad\}'\)/.test(hlava));
  // filmy, načítanie a okienka v paneli majú vlastné farby kovu: predošlá svetlejšia sivá oceľ sa tam nesmie vrátiť
  const stara = /#(454C5B|343A48|535B6C|858EA1|B4BDCE|262B37|181C26|323846|596275|8993A8|6A7385|4A5262|59617B|525A6E|8A93A8|C6CDDC)\b/, vlastne = ['ukazky/ukazky.css', 'ukazky/filmy.js', 'ukazky/filmy-2.js', 'ukazky/prehravac.js', 'zdroj/uvod-x.html', 'zdroj/kod/47-x-prechod.js', ...fs.readdirSync(path.join(__dirname, 'styly')).filter(f => /^79/.test(f)).map(f => 'zdroj/styly/' + f)];
  ok('oceľ: nikde neostala predošlá svetlejšia', !vlastne.some(f => stara.test(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))), vlastne.filter(f => stara.test(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))));
  // krúžok okolo dieťaťa v paneli nesmie zmazať výplň kresby v ňom (tvár ostala prázdna)
  const panelCss = fs.readFileSync(path.join(__dirname, 'styly/79l-x-panel.css'), 'utf8');
  ok('oceľ: výplň krúžku v paneli neplatí na postavičku', panelCss.includes('.rx-okienko > svg circle {') && !panelCss.includes('.rx-okienko circle {'));
  // kontrast textu na každej ploche, vo dne aj v noci (hodnoty z prvých dvoch blokov)
  const blok = z => { const i = css.indexOf(z), b = css.slice(i, css.indexOf('}', i)); return Object.fromEntries([...b.matchAll(/--([\w-]+): (#[0-9A-F]{6})/g)].map(m => [m[1], m[2]])); };
  const L = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, k = (a, b) => { const [m, n] = [L(a), L(b)].sort((p, q) => q - p); return (m + .05) / (n + .05); };
  for (const [n, z] of [['deň', '.x-ocel {'], ['noc', '.x-ocel[data-rezim="mesacny"] {']]) {
    const f = blok(z), plochy = ['xk-vesmir', 'xk-vesmir-h', 'card', 'sand', 'sun-l', 'violet-l', 'coral-l', 'teal-l', 'sky-l', 'leaf-l', 'jav', 'ihr'], slabe = [];
    for (const p of plochy) for (const t of ['text', 'muted']) if (!f[p] || k(f[t], f[p]) < 4.5) slabe.push(`${t}/${p} ${f[p] ? k(f[t], f[p]).toFixed(2) : 'chýba'}`);
    for (const t of ['link', 'ok-t', 'zle-t', 'sun-t']) for (const p of ['xk-vesmir', 'card']) if (k(f[t], f[p]) < 4.5) slabe.push(`${t}/${p}`);
    if (k(f['cta-t'], f.cta) < 4.5) slabe.push('tlačidlo'); if (k(f['jav-ine-t'], f['jav-ine']) < 4.5) slabe.push('odpoveď');
    ok('oceľ: kontrast aspoň 4,5 (' + n + ')', !slabe.length, slabe);
  }
};

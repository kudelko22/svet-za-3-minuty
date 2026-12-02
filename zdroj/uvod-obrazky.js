// Úvodné obrázky pre iPhone a iPad (ikony/start/*.png) a ikony appky (ikony/*.png). Úvodné obrázky sú vo vzhľade 5.4.
// Úvodné obrázky sú rovnaké ako úvodná obrazovka v appke (.uvod v zdroj/styly/23-zaklad-uvod.css). Zoznam rozmerov je STARTY v zostav.js.
// Spustenie: node zdroj/uvod-obrazky.js, potom otvoriť http://127.0.0.1:5077 v Chrome alebo Edge a počkať na „Hotovo“.
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const R = path.join(__dirname, '..'), ciel = path.join(R, 'ikony');
const STARTY = JSON.parse(fs.readFileSync(path.join(__dirname, 'zostav.js'), 'utf8').match(/const STARTY = (\[[\s\S]*?\]\]);/)[1]);
const c = {}; vm.createContext(c);
vm.runInContext(['temy.js', 'obrazky.js', 'zdroj/kod/07b-zaklad-ikony-50.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n')
  + '\nthis.SOVA = mudra("ahoj"); this.SOVA2 = mudra("ahoj"); this.HV = STAR(); this.GLOBUS = logoGlobus(); this.IKONA = ikonaAppky(); this.MASKA = ikonaAppky(.1);', c);
const xml = s => s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
// dráha s drobnosťami z úvodnej obrazovky (zdroj/appka.html), premenné nahradí ich náhradnou farbou
const OBEH = xml(fs.readFileSync(path.join(__dirname, 'appka.html'), 'utf8').match(/<svg class="uvod-obeh"[\s\S]*?<\/svg>/)[0]).replace(/var\(--[\w-]+,\s*([^)]+)\)/g, '$1');
const stranka = `<!doctype html><meta charset="utf-8"><title>Obrázky Svetom</title>
<style>@font-face { font-family: Grandstander; font-weight: 500 900; src: url(/pisma/grandstander-latin.woff2) format("woff2"); }
@font-face { font-family: Grandstander; font-weight: 500 900; src: url(/pisma/grandstander-latin-ext.woff2) format("woff2"); unicode-range: U+0100-02BA; }
@font-face { font-family: Mali; font-weight: 700; src: url(/pisma/mali-700-latin.woff2) format("woff2"); }
@font-face { font-family: Mali; font-weight: 700; src: url(/pisma/mali-700-latin-ext.woff2) format("woff2"); unicode-range: U+0100-02BA; }</style>
<p id="stav" style="font:20px sans-serif">Kreslím…</p><script>
const STARTY = ${JSON.stringify(STARTY)}, OBEH = ${JSON.stringify(OBEH)}, SOVA2 = ${JSON.stringify(xml(c.SOVA2))}, SOVA = ${JSON.stringify(xml(c.SOVA).replace('viewBox="8 -2 184 222"', 'viewBox="-12 -2 224 222"'))}, HV = ${JSON.stringify(xml(c.HV))}, IKONA = ${JSON.stringify(xml(c.IKONA))}, MASKA = ${JSON.stringify(xml(c.MASKA))},
  GLOBUS = ${JSON.stringify(xml(c.GLOBUS).replace('viewBox="0 0 48 48"', 'viewBox="-2 -30 108 80"'))};
const obr = (s, w, h) => new Promise(r => { const i = new Image(); i.onload = () => r(i); if (w) { s = s.replace('<svg ', '<svg width="' + w + '" height="' + h + '" '); } i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); });
const uloz = async (cv, meno) => { const blob = await new Promise(r => cv.toBlob(r, 'image/png')); await fetch('/uloz/' + meno, { method: 'POST', body: blob }); };
async function generuj() {
  await document.fonts.load("900 44px Grandstander", "Svetom"); await document.fonts.load('700 17px Grandstander', 'Každý deň');
  const hotove = [];
  // ikony appky
  for (const [meno, px, svg] of [['ikona-192', 192, IKONA], ['ikona-512', 512, IKONA], ['ikona-maskable-512', 512, MASKA], ['apple-touch-icon', 180, IKONA]]) {
    const cv = document.createElement('canvas'); cv.width = cv.height = px;
    cv.getContext('2d').drawImage(await obr(svg, px, px), 0, 0, px, px); await uloz(cv, meno); hotove.push(meno);
  }
  await document.fonts.load('700 64px Mali', 'Svetom'); await document.fonts.load('700 18px Mali', 'Každý deň');
  for (const [w, h, d] of STARTY) {
    // rovnaké miery ako .uvod (5.4): stred 44 % výšky, žiara a dráha so stredom 40 px nad ním, nápis 18 px nad stredom,
    // Múdra (100 px) sedí na písmene S, podtitul 60 px pod stredom, štyri hviezdičky okolo
    const cv = document.createElement('canvas'); cv.width = w * d; cv.height = h * d;
    const g = cv.getContext('2d'), p = v => v * d, cx = p(w / 2), cy = p(h * .44);
    g.fillStyle = '#FBF6EE'; g.fillRect(0, 0, cv.width, cv.height);
    const zr = g.createRadialGradient(cx, cy - p(40), 0, cx, cy - p(40), p(130));
    zr.addColorStop(0, '#FFEEB5'); zr.addColorStop(.58, '#FFEEB5'); zr.addColorStop(.76, 'rgba(255,238,181,.45)'); zr.addColorStop(1, 'rgba(255,238,181,0)');
    g.fillStyle = zr; g.fillRect(cx - p(130), cy - p(170), p(260), p(260));
    g.drawImage(await obr(OBEH, p(320), p(320)), cx - p(160), cy - p(200), p(320), p(320));
    const hv = await obr(HV, p(24), p(24));
    for (const [x, y] of [[-118, -158], [126, -142], [-156, 96], [154, 112]]) g.drawImage(hv, cx + p(x - 12), cy + p(y - 12), p(24), p(24));
    g.font = '700 ' + p(64) + 'px Mali'; g.fillStyle = '#2A2356'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const m0 = g.measureText('Svetom'), x0 = cx - m0.width / 2, zaklad = cy - p(18) + (p(68) - (m0.fontBoundingBoxAscent + m0.fontBoundingBoxDescent)) / 2 + m0.fontBoundingBoxAscent;
    g.fillText('Svetom', x0, zaklad);
    g.drawImage(await obr(SOVA, p(121.7), p(120.65)), x0 - p(12 + 10.87), cy - p(18) - p(112), p(121.7), p(120.65)); // širší rám: zdvihnuté krídlo sa neoreže
    g.font = '700 ' + p(18) + 'px Mali'; g.fillStyle = '#655E8C'; g.textAlign = 'center';
    const m1 = g.measureText('Každý deň objav niečo nové');
    g.fillText('Každý deň objav niečo nové', cx, cy + p(60) + (p(24) - (m1.fontBoundingBoxAscent + m1.fontBoundingBoxDescent)) / 2 + m1.fontBoundingBoxAscent);
    const meno = 'start/' + w * d + 'x' + h * d; await uloz(cv, meno); hotove.push(meno);
    document.getElementById('stav').textContent = 'Hotové: ' + hotove.length;
  }
  document.getElementById('stav').textContent = 'Hotovo: ' + hotove.length + ' obrázkov';
  return hotove.length;
}
window.vysledok = generuj().catch(e => { document.getElementById('stav').textContent = 'Chyba: ' + e.message; return 'chyba ' + e.message; });
</script>`;
http.createServer((q, s) => {
  if (q.method === 'POST' && /^\/uloz\/(start\/\d+x\d+|[a-z0-9-]+)$/.test(q.url)) {
    const casti = [];
    q.on('data', x => casti.push(x));
    q.on('end', () => { const f = path.join(ciel, q.url.slice(6) + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.concat(casti)); s.end('ok'); });
    return;
  }
  if (/^\/pisma\/[a-z0-9-]+\.woff2$/.test(q.url)) { s.setHeader('Content-Type', 'font/woff2'); return s.end(fs.readFileSync(path.join(R, q.url))); }
  s.setHeader('Content-Type', 'text/html; charset=utf-8'); s.end(stranka);
}).listen(5077, '127.0.0.1', () => console.log('Otvorte http://127.0.0.1:5077 a počkajte na Hotovo (Ctrl+C ukončí).'));

// Prehľad obrázkov tém: veľká karta (16:9), malá (2:1, orez hore a dole) a náhľad v zozname (4:3, orez po bokoch) na listy JPG.
// Použitie: node zdroj/nahlad-tem.js <výstupný priečinok> [--ids a,b,c] [--od 0 --do 58] [--na 12] [--velke 1] [--port 5111]
//   --od/--do = poradie v temy.js (bez hornej hranice), --velke 1 = len veľká karta 760 px (kontrola zblízka)
//   --orez 1 = celý obrázok so stmavenými pásmi, ktoré odreže náhľad 4:3 v zozname (na --na 36)
//   --zoznam 1 = len vypíše poradie, id, kategóriu a názov
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const R = path.join(__dirname, '..'), CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const src = ['temy.js', 'obrazky.js', 'anglictina.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n');
const { T, svg } = new Function(src + '\nreturn { T, svg };')();
const ids = arg('ids'), vsetky = T.map((t, i) => ({ t, i }));
if (arg('zoznam')) { vsetky.forEach(({ t, i }) => console.log([i, t.id, t.k, t.t.replace(/­/g, '')].join('\t'))); process.exit(0); }
const vyber = ids ? ids.split(',').map(id => vsetky.find(x => x.t.id === id) || (console.error('nie je téma ' + id), process.exit(1))) : vsetky.slice(+arg('od', 0), +arg('do', T.length));
const na = +arg('na', 12), velke = !!arg('velke'), orez = !!arg('orez'), port = +arg('port', 5111), von = path.resolve(process.argv[2] || '.');
const EXT = 'U+0100-02BA,U+1E00-1E9F,U+20A0-20C0,U+2C60-2C7F'; // písmo ide priamo v stránke, z file:// sa nemusí načítať
const pismo = [['grandstander-latin-ext', EXT], ['grandstander-latin', 'U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2190-2193']].map(([f, r]) => `@font-face{font-family:Grandstander;font-weight:100 900;unicode-range:${r};src:url("data:font/woff2;base64,${fs.readFileSync(path.join(R, 'pisma', f + '.woff2')).toString('base64')}")}`).join('');
const karta = ({ t, i }) => { let s; try { s = svg(t); } catch (e) { s = `<b style="color:red">CHYBA ${e.message}</b>`; }
  return `<figure><figcaption>${i} · ${t.id} · ${t.t}</figcaption><div class="r"><div class="v">${s}</div>${velke || orez ? '' : `<div><div class="n">${s}</div><div class="m">${s}</div></div>`}</div></figure>`; };
const strana = z => `<!DOCTYPE html><meta charset="utf-8"><base href="file:///${R.replace(/\\/g, '/')}/"><style>${pismo}
*{animation:none!important;box-sizing:border-box}body{margin:0;padding:10px;background:#FFF6E3;font:700 13px system-ui;color:#2A2356;display:grid;grid-template-columns:repeat(${orez ? 6 : velke ? 2 : 3},max-content);gap:10px}
figure{margin:0}.r{display:flex;gap:8px;align-items:flex-end}.v svg{display:block;width:${orez ? 286 : velke ? 760 : 400}px;aspect-ratio:16/9;border-radius:12px;outline:2px solid #2A2356}${orez ? 'figcaption{width:286px;overflow:hidden;white-space:nowrap}.v{position:relative;overflow:hidden}.v:before,.v:after{content:"";position:absolute;top:0;bottom:0;width:12.7%;background:#2A2356B0}.v:after{right:0}.v:before{left:0}' : ''}.n svg{display:block;width:112px;aspect-ratio:4/3;border-radius:8px;outline:2px solid #2A2356;margin-bottom:10px}.m svg{display:block;width:170px;aspect-ratio:2/1;border-radius:10px;outline:2px solid #2A2356}</style>${z.map(karta).join('')}`;
const cakaj = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(von, { recursive: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nahlad-'));
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  try {
    const url = `http://127.0.0.1:${port}/json/`; let ok; for (let i = 0; i < 100 && !ok; i++) { try { ok = await (await fetch(url + 'version')).json(); } catch (e) { await cakaj(100); } }
    if (!ok) throw new Error('prehliadač sa nespustil');
    const W = velke ? 1550 : 1794, listy = []; for (let k = 0; k < vyber.length; k += na) listy.push([k, vyber.slice(k, k + na)]);
    // štyri karty prehliadača naraz, každá berie ďalší list
    await Promise.all([1, 2, 3, 4].slice(0, listy.length).map(async () => {
      const s = new WebSocket((await (await fetch(url + 'new?about:blank', { method: 'PUT' })).json()).webSocketDebuggerUrl), ck = {}; let n = 0; await new Promise(r => s.onopen = r);
      s.onmessage = e => { const m = JSON.parse(e.data); if (ck[m.id]) { ck[m.id](m.result || {}); delete ck[m.id]; } };
      const cmd = (method, params = {}) => new Promise(r => { ck[++n] = r; s.send(JSON.stringify({ id: n, method, params })); });
      const js = async expression => { const o = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (o.exceptionDetails) throw new Error('stránka: ' + JSON.stringify(o.exceptionDetails).slice(0, 400)); return (o.result || {}).value; };
      for (let x; (x = listy.shift());) {
        const [k, cast] = x, f = path.join(dir, `s${k}.html`); fs.writeFileSync(f, strana(cast));
        await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: 900, deviceScaleFactor: 1, mobile: false });
        await cmd('Page.navigate', { url: 'file:///' + f.replace(/\\/g, '/') });
        for (let i = 0; i < 100 && await js(`location.pathname.endsWith('/s${k}.html') && document.readyState === 'complete' && document.querySelectorAll('figure').length`) !== cast.length; i++) await cakaj(50);
        const v = await js(`document.fonts.load('700 20px Grandstander', 'ač').then(() => document.fonts.ready).then(() => document.body.scrollHeight)`);
        if (!(v > 0)) throw new Error('neznáma výška listu ' + k + ': ' + v);
        const o = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 86, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: v, scale: 1 } });
        const meno = path.join(von, ids ? `vyber-${1 + k / na}.jpg` : `list-${String(cast[0].i).padStart(3, '0')}-${String(cast[cast.length - 1].i).padStart(3, '0')}.jpg`);
        fs.writeFileSync(meno, Buffer.from(o.data, 'base64')); console.log(path.basename(meno), W + ' × ' + v);
      }
      s.close();
    }));
  } finally { ch.kill(); await cakaj(400); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
})().catch(e => { console.error(e); process.exit(1); });

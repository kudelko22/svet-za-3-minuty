// Prehľad obrázkov tém: vykreslí ich vo veľkej karte (16:9) aj v malej (2:1, orez hore a dole) na listy JPG.
// Použitie: node zdroj/nahlad-tem.js <výstupný priečinok> [--ids a,b,c] [--od 0 --do 58] [--na 12] [--velke 1] [--port 5111]
//   --od/--do = poradie v temy.js (bez hornej hranice), --velke 1 = len veľká karta 760 px (kontrola zblízka)
//   --zoznam 1 = len vypíše poradie, id, kategóriu a názov
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const R = path.join(__dirname, '..'), CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const src = ['temy.js', 'obrazky.js', 'anglictina.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n');
const { T, svg } = new Function(src + '\nreturn { T, svg };')();
const ids = arg('ids'), vsetky = T.map((t, i) => ({ t, i }));
if (arg('zoznam')) { vsetky.forEach(({ t, i }) => console.log([i, t.id, t.k, t.t.replace(/­/g, '')].join('\t'))); process.exit(0); }
const vyber = ids ? ids.split(',').map(id => vsetky.find(x => x.t.id === id) || (console.error('nie je téma ' + id), process.exit(1))) : vsetky.slice(+arg('od', 0), +arg('do', T.length));
const na = +arg('na', 12), velke = !!arg('velke'), port = +arg('port', 5111), von = path.resolve(process.argv[2] || '.');
const pismo = fs.readdirSync(path.join(R, 'pisma')).filter(f => /grandstander/i.test(f)).map(f => `@font-face{font-family:Grandstander;font-weight:100 900;src:url("pisma/${f}")}`).join('');
const karta = ({ t, i }) => { let s; try { s = svg(t); } catch (e) { s = `<b style="color:red">CHYBA ${e.message}</b>`; }
  return `<figure><figcaption>${i} · ${t.id} · ${t.t}</figcaption><div class="r"><div class="v">${s}</div>${velke ? '' : `<div class="m">${s}</div>`}</div></figure>`; };
const strana = z => `<!DOCTYPE html><meta charset="utf-8"><base href="file:///${R.replace(/\\/g, '/')}/"><style>${pismo}
*{animation:none!important;box-sizing:border-box}body{margin:0;padding:10px;background:#FFF6E3;font:700 13px system-ui;color:#2A2356;display:grid;grid-template-columns:repeat(${velke ? 2 : 3},max-content);gap:10px}
figure{margin:0}.r{display:flex;gap:8px;align-items:flex-end}.v svg{display:block;width:${velke ? 760 : 400}px;aspect-ratio:16/9;border-radius:12px;outline:2px solid #2A2356}.m svg{display:block;width:170px;aspect-ratio:2/1;border-radius:10px;outline:2px solid #2A2356}</style>${z.map(karta).join('')}`;
const cakaj = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(von, { recursive: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nahlad-'));
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  try {
    let ws; for (let i = 0; i < 80 && !ws; i++) { try { ws = ((await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === 'page') || {}).webSocketDebuggerUrl; } catch (e) {} if (!ws) await cakaj(250); }
    if (!ws) throw new Error('prehliadač sa nespustil');
    const s = new WebSocket(ws), ck = {}; let n = 0; await new Promise(r => s.onopen = r);
    s.onmessage = e => { const m = JSON.parse(e.data); if (ck[m.id]) { ck[m.id](m.result || {}); delete ck[m.id]; } };
    const cmd = (method, params = {}) => new Promise(r => { ck[++n] = r; s.send(JSON.stringify({ id: n, method, params })); });
    const W = velke ? 1550 : 1794;
    for (let k = 0; k < vyber.length; k += na) {
      const cast = vyber.slice(k, k + na), f = path.join(dir, 's.html'); fs.writeFileSync(f, strana(cast));
      await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: 900, deviceScaleFactor: 1, mobile: false });
      await cmd('Page.navigate', { url: 'file:///' + f.replace(/\\/g, '/') + '?' + k }); await cakaj(500);
      const v = await cmd('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => document.body.scrollHeight)', awaitPromise: true, returnByValue: true });
      await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: v.result.value, deviceScaleFactor: 1, mobile: false }); await cakaj(200);
      const o = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
      const meno = path.join(von, ids ? `vyber-${1 + k / na}.jpg` : `list-${String(cast[0].i).padStart(3, '0')}-${String(cast[cast.length - 1].i).padStart(3, '0')}.jpg`);
      fs.writeFileSync(meno, Buffer.from(o.data, 'base64')); console.log(meno);
    }
    s.close();
  } finally { ch.kill(); await cakaj(400); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
})().catch(e => { console.error(e); process.exit(1); });

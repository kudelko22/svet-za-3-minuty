// Zloží zdroj appky do jedného textu: zdroj/appka.html je kostra a riadky
//   /*@vloz styly/nazov.css*/   (v <style>)      //@vloz kod/nazov.js   (v <script>)
// sa nahradia obsahom súboru zo zdroj/. Poradie riadkov je poradie v appke (v CSS na ňom záleží).
// <!--@mudra vyraz--> v kostre (úvodná obrazovka pred JS) sa nahradí aktuálnou kresbou Múdrej z obrazky.js (mudra()),
// aby úvod nikdy neukazoval starú Múdru.
// Používa ho zostav.js aj test.js. Spustenie samostatne: node zdroj/zloz.js > cela-appka.html
const fs = require('fs'), path = require('path'), vm = require('vm');
function kresbaMudrej(v) {
  const c = {}; vm.createContext(c);
  vm.runInContext(['temy.js', 'obrazky.js'].map(f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')).join('\n') + '\nthis.S = mudra(' + JSON.stringify(v) + ');', c);
  return c.S;
}
function kresbaZnaku() { // znak Svetom X (kod/07x-znak.js) do úvodnej obrazovky
  const c = {}; vm.createContext(c); const S = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
  vm.runInContext(S('../temy.js') + '\n' + S('../obrazky.js') + '\nconst SvetomX = {}, st = {}, XVeci = {};\n' + S('kod/07x-znak.js') + '\nthis.S = SvetomX.znak();', c);
  return c.S;
}
function zloz() {
  const kostra = fs.readFileSync(path.join(__dirname, 'appka.html'), 'utf8');
  return kostra.replace(/^(?:\/\*@vloz ([\w\/.-]+)\*\/|\/\/@vloz ([\w\/.-]+))\n/gm, (m, a, b) => {
    const s = fs.readFileSync(path.join(__dirname, a || b), 'utf8');
    return s.endsWith('\n') ? s : s + '\n';
  }).replace(/<!--@vloz ([\w\/.-]+)-->/g, (m, a) => fs.readFileSync(path.join(__dirname, a), 'utf8').trim()) // časť kostry z vlastného súboru (uvod-x.html)
    .replace(/<!--@x-znak-->/g, () => kresbaZnaku())
    .replace(/<!--@mudra (\w+)-->/g, (m, v) => kresbaMudrej(v));
}
module.exports = { zloz };
if (require.main === module) process.stdout.write(zloz());

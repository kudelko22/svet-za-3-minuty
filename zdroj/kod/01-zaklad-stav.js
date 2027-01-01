const VERZIA_APPKY = 107; const VERZIA_NAZOV = '5.25.1'; // číslo pre telefón a novinky; názov ukazuje profil // zvýšiť pri každom nahratí, aby bolo v profile vidno, či telefón má novú verziu
const DNI = ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'];
const DUHA = ['#FF5A5F', '#FF8A3D', '#2FBF71', '#4C7DFF', '#B36BFF', '#16BFAE', '#FF6FA8'];
const PASTEL = ['#FFE1E1', '#FFE7C7', '#FFF3B0', '#D9F8E6', '#D6E6FF', '#EBDDFF', '#FFD9EA'];
const EMBG = ['#FFF0B3', '#D6E6FF', '#FFD9EA'];
// emoji v odpovediach ako kreslené obrázky OpenMoji (e/<kód>.svg); bez signálu sa ukáže obyčajné emoji
const EMO_ODP = /(\p{RI}\p{RI}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*)/u;
const emoSubor = e => 'e/' + [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-') + '.svg';
// obrázok emoji, ktorý sa nenačíta, nahradí jeho znak (bez onerror v HTML, ten by CSP zablokovala)
addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.classList.contains('emo')) t.replaceWith(t.alt); }, true);
const emo = text => String(text).split(EMO_ODP).map((g, i) => i % 2 ? `<img class="emo" src="${emoSubor(g)}" alt="${g}" draggable="false">` : esc(g)).join('');
const TBG = ['#D6E6FF', '#D9F8E6', '#FFE3C7'];
const POCHVALA = ['Presne tak!', 'To je ono!', 'Sedí!', 'Trafené!', 'Tak je to!', 'Dobre!'];
const tiche = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pokrok dieťaťa ukladá Cloud (modul Firebase dole) do jeho profilu; misie, angličtina a rekordy hier idú do účtu cez Postup (17b)
const SYNC = ['meno', 'vek', 'body', 'done', 'fav', 'dni', 'odznaky', 'kedy', 'chyby', 'vybrate'];
/* 5.0: pozadie appky je vždy papier atlasu (bez výberu a bez pohybu). Staré uložené voľby (pozadie-*, pozadie-styl-*, pozadie-farba-*)
   sa ticho ignorujú, kľúče ostávajú nedotknuté. */
const Pozadie = {
  pouzi() {
    const d = typeof document !== 'undefined' && document.documentElement;
    if (!d || !d.style || !d.style.removeProperty) return;
    d.dataset.fonStyl = 'papier'; ['--fon', '--b1', '--b2', '--b3', '--b4'].forEach(k => d.style.removeProperty(k));
  },
  karta: () => '',
};
const S = {
  mem: {}, // čo sa do pamäte zariadenia nezmestilo (plná alebo vypnutá), platí aspoň do zatvorenia; inak by sa napríklad odmena za dnešnú misiu dala zobrať znova
  get(k, d) { if (k in S.mem) return JSON.parse(S.mem[k]); try { const v = localStorage.getItem('svet3:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) {
    if (SYNC.includes(k)) { if (window.Cloud && !window.Cloud.ticho) window.Cloud.naplanuj(); return; }
    const t = JSON.stringify(v);
    try { localStorage.setItem('svet3:' + k, t); delete S.mem[k]; } catch (e) { if (t) S.mem[k] = t; }
  },
};
/* Mesačný režim: voľba je v zariadení (nie v profile dieťaťa); 'svetly' | 'mesacny' | 'auto' (podľa systému). Neplatná hodnota = svetlý. */
const Rezim = {
  MOZNE: ['svetly', 'mesacny', 'auto'],
  vyber() { const v = S.get('rezim', 'svetly'); return Rezim.MOZNE.includes(v) ? v : 'svetly'; },
  tmavy(v = Rezim.vyber()) { return v === 'mesacny' || (v === 'auto' && !!(typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches)); },
  pouzi() {
    const noc = Rezim.tmavy(), d = typeof document !== 'undefined' && document.documentElement;
    if (!d || !d.dataset) return noc;
    if (noc) d.dataset.rezim = 'mesacny'; else delete d.dataset.rezim;
    try {
      const m = document.querySelector('meta[name="theme-color"]'); if (m && m.setAttribute) m.setAttribute('content', d.classList && d.classList.contains('x-ocel') ? (noc ? '#232760' : '#454BA2') : noc ? '#1C1A44' : '#FBF6EE');
      const b = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]'); if (b && b.setAttribute) b.setAttribute('content', noc || (d.classList && d.classList.contains('x-ocel')) ? 'black-translucent' : 'default');
    } catch (e) {}
    return noc;
  },
  zvol(v) { if (!Rezim.MOZNE.includes(v)) v = 'svetly'; S.set('rezim', v); Rezim.pouzi(); Pozadie.pouzi(); return v; },
  // 5.0: v nastaveniach je len prepínač zapnúť a vypnúť; stará voľba 'auto' ďalej funguje, kým ju niekto neprepne
  karta() {
    const on = Rezim.tmavy();
    return `<section class="card rez-karta"><span class="rez-ik ikb" style="--c:var(--violet-l)">${ikn(on ? 'mesiac' : 'slnko')}</span>
      <div class="rez-t"><h2 class="n2">Mesačný režim</h2></div>
      <button class="rez-sw" role="switch" aria-checked="${on}" aria-label="Mesačný režim" data-rezim="${on ? 'svetly' : 'mesacny'}"><i></i></button></section>`;
  },
};
// deň a noc (aj vzhľad Svetom X) sa jemne prelínajú: farba starého pozadia sa rozplynie (prepne sa hneď, mení sa len priehľadnosť jednej plochy)
const prelinFarbu = () => { if (tiche || !document.body) return; const z = document.createElement('div'); z.className = 'rez-prelin'; z.setAttribute('aria-hidden', 'true'); z.style.background = getComputedStyle(document.body).backgroundColor; document.body.appendChild(z); setTimeout(() => z.remove(), 600); };
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (Rezim.vyber() === 'auto') { Rezim.pouzi(); Pozadie.pouzi(); } }); } catch (e) {}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));


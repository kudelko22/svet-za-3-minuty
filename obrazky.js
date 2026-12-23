// Kreslené obrázky Svet za 3 minúty: všetko z jednoduchých tvarov s tmavým obrysom (rám 320 × 180).
// Pohyb robia triedy (blink, hop, drift, rain, …), štýly sú v hlavnej stránke.
const INK = '#2A2356', N = 'stroke="none"';
const TXT = 'font-family="Grandstander, &quot;Baloo 2&quot;, Nunito, sans-serif" font-weight="800" text-anchor="middle" stroke="none"';
const bg = c => `<rect width="320" height="180" fill="${c}" ${N} stroke-opacity=".3"/>`;
const dot = (x, y, r = 2.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" ${N}/>`;
const lica = (x, y, d) => `<circle cx="${x - d}" cy="${y}" r="3.5" fill="#FF8FB1" opacity=".8" ${N}/><circle cx="${x + d}" cy="${y}" r="3.5" fill="#FF8FB1" opacity=".8" ${N}/>`;
function face(x, y, s = 1, m = 'smile') {
  const usta = m === 'angry'
    ? '<path d="M-6 10 q6 -6 12 0" fill="none" stroke-width="2.5"/><path d="M-12 -9 l8 4 M12 -9 l-8 4" stroke-width="3"/>'
    : m === 'sleep' ? '<circle cx="0" cy="7" r="2.5" fill="none" stroke-width="2"/>'
    : '<path d="M-6 6 q6 6 12 0" fill="none" stroke-width="2.5"/>';
  const oci = m === 'sleep'
    ? '<path d="M-10 0 q3 3 6 0 M4 0 q3 3 6 0" fill="none" stroke-width="2.5"/>'
    : `<g class="blink">${dot(-7, 0, 2.6)}${dot(7, 0, 2.6)}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${oci}${usta}${lica(0, 6, 13)}</g>`;
}
const sun = (x, y, r = 18) => { const k = Math.max(.7, Math.min(1, (y - 14) / (r + 16))), yy = Math.max(y, 14 + k * (r + 16)); return `<g transform="translate(${x} ${yy}) scale(${k})" stroke-width="${(3 / k).toFixed(2)}"><g class="spin">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 ${-r - 5} V${-r - 13}" stroke="#FFB300" stroke-width="5" transform="rotate(${a})"/>`).join('')}</g><circle r="${r}" fill="#FFD23F"/>${face(0, 0, r / 18)}</g>`; };
function cloud(x, y, s = 1, d = 0, f = '#fff') {
  y = Math.max(y, 13 + 19 * s); // 5.14: oblak sa neorezáva hore ani v karte 2:1
  y = Math.max(y, 13 + 19 * s); // 5.14: oblak sa neorezáva hore ani v karte 2:1
  const c = [[0, 8, 13], [16, -2, 17], [34, 6, 13]].map(([a, b, r]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${r * s}"/>`).join('')
    + `<rect x="${x}" y="${y + 6 * s}" width="${34 * s}" height="${15 * s}" rx="${7 * s}"/>`;
  return `<g class="drift" style="animation-delay:${d}s"><g fill="${f}">${c}</g><g fill="${f}" ${N}>${c}</g></g>`;
}
const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-2" width="6" height="10" fill="#9A6234"/><path d="M0 -40 L13 -20 H6 L17 -2 H-17 L-6 -20 H-13Z" fill="#2FB36A"/></g>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-14" width="8" height="16" fill="#9A6234"/><circle cx="0" cy="-28" r="17" fill="#4CD07D"/><circle cx="-6" cy="-33" r="5" fill="#9BEFB4" ${N}/></g>`;
// voda pred predmetom: zakryje spodok trupu lode či ostrova, aby boli ponorené, nie položené na hladine
const pena = (x1, x2, y, c = '#3DA5FF') => { const n = Math.max(2, Math.round((x2 - x1) / 18)), w = (x2 - x1) / n; let d = `M${x1} ${y}`; for (let i = 0; i < n; i++) d += ` q${(w / 2).toFixed(1)} -4 ${w.toFixed(1)} 0`; return `<path d="${d} V${y + 20} H${x1}Z" fill="${c}" stroke="none"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/>`; };
// palma: kmeň z pníkov, listy oblúkom dohora a kokosy; x, y je päta kmeňa
function palma(x, y, s = 1) {
  const listy = [[-46, 18], [-42, -10], [-8, -28], [34, -18], [48, 16]].map(([dx, dy]) => { const l = Math.hypot(dx, dy); let px = -dy / l * 11, py = dx / l * 11; if (py > 0) { px = -px; py = -py; }
    const mx = dx / 2, my = dy / 2; return `<path d="M0 0 Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${dx} ${dy} Q${(mx - px * .25).toFixed(1)} ${(my - py * .25).toFixed(1)} 0 0Z" fill="#2FB36A"/><path d="M0 0 Q${(mx + px * .45).toFixed(1)} ${(my + py * .45).toFixed(1)} ${dx * .85} ${dy * .85}" fill="none" stroke="#1E8F50" stroke-width="1.8"/>`; }).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0 C-5 -30 2 -56 12 -78 L20 -75 C12 -54 8 -28 7 0Z" fill="#B07A45"/>${[-14, -28, -42, -56, -68].map((v, i) => `<path d="M${(-5 + i * 2.8).toFixed(1)} ${v} q7 3 13 -1" fill="none" stroke-width="2"/>`).join('')}<g transform="translate(16 -77)"><g class="breathe">${listy}</g><circle cx="-5" cy="5" r="5" fill="#8B5A2B"/><circle cx="5" cy="6" r="5" fill="#8B5A2B"/></g></g>`;
}
const spool = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-24" width="20" height="5" rx="2" fill="#C98A4B"/><rect x="-7" y="-19" width="14" height="14" fill="${c}"/><rect x="-10" y="-5" width="20" height="5" rx="2" fill="#C98A4B"/></g>`;
/* ===== 5.17: spoločné pomôcky ilustrácií (ťahák pre kresliace session je v poznámkach SPOLOCNE.md) =====
   KRE.id = téma, ktorá sa práve kreslí (nastavuje ju svg), aby si prostredia vedeli vybrať podobu; KRE.P, KRE.K, … = prostredia a veci pre staršie témy */
const KRE = { id: '' };
const hashTxt = s => { let h = 7; for (const z of String(s)) h = (h * 31 + z.charCodeAt(0)) >>> 0; return h; };
// odtieň farby: k < 0 tmavší (do atramentu), k > 0 svetlejší (do bielej), rozsah -1 až 1
const odtien = (c, k) => { if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) return c; const h = c.length === 4 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1), m = k < 0 ? [42, 35, 86] : [255, 255, 255], a = Math.abs(k);
  return '#' + [0, 2, 4].map((i, j) => Math.round(parseInt(h.substr(i, 2), 16) * (1 - a) + m[j] * a).toString(16).padStart(2, '0')).join('').toUpperCase(); };
const f1c = n => +n.toFixed(1);
// obláčikovitý obrys (koruna stromu, krík, oblak, dym, vlna): n oblúčikov po elipse
const chumac = (x, y, rx, ry, n = 8, faza = 0, k = .56) => { let d = '', p; for (let i = 0; i <= n; i++) { const a = faza + i / n * Math.PI * 2, r = 1 + (i % n % 2 ? .05 : -.04), q = [x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r]; d += i ? `A${f1c(Math.hypot(q[0] - p[0], q[1] - p[1]) * k)} ${f1c(Math.hypot(q[0] - p[0], q[1] - p[1]) * k)} 0 0 1 ${f1c(q[0])} ${f1c(q[1])}` : `M${f1c(q[0])} ${f1c(q[1])}`; p = q; } return d + 'Z'; };
const tienZem = (x, y, rx = 20, ry = rx * .16, op = .16) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f1c(ry)}" fill="${INK}" opacity="${op}" ${N}/>`;

/* postavička. x, y = päta, hlava má stred 50 nad pätou. Voľby:
   ruka / ruka2 = pravá / ľavá ruka (v obraze): uhol (0 hore, 90 do strany, 180 dole) alebo bod [x, y] v súradniciach scény, kde má byť dlaň;  arm = starý zápis pravej ruky
   uces: kratke, dlhe, vrkoce, kucery, drdol, culik, mikado, jezko, afro, plesina;  hair, skin = farby
   oblek: tricko, pasiky, golier, vrecko, bodky, traky, mikina, pyzamo, plast, zastera, uniforma, sako, saty, koza, brnenie, toga;  sukna, kratasy, nohavice (farba), rukav: 0 bez, 1 krátky, 2 dlhý
   nalada: usmev, radost, smutok, hnev, strach, udiv, spi;  pohlad: -1 vľavo, 1 vpravo;  ciapka: policajt, hasic, stavbar, kuchar, prilba, zima, koruna, slama, kozmonaut, rytier, viking
   okuliare, fuzy, brada;  dospely;  postoj: sed, turek, bezi, skace;  nohy: [[x, y], [x, y]] chodidlá v súradniciach scény;  naklon (stupne);  tien: false;  s, flip, d, extra */
const UCES_ZAD = {
  dlhe: h => `<path d="M-13 -3 C-14.5 -17 14.5 -17 13 -3 C13 4 15 9 14 15 Q9 18.5 5 15 H-5 Q-9 18.5 -14 15 C-15 9 -13 4 -13 -3Z" fill="${odtien(h, -.18)}"/>`,
  mikado: h => `<path d="M-13.5 -2 C-15 -17.5 15 -17.5 13.5 -2 L14.5 8 Q10 11.5 6 9.5 H-6 Q-10 11.5 -14.5 8Z" fill="${odtien(h, -.18)}"/>`,
  vrkoce: (h, g) => `<path d="${[-1, 1].map(m => `M${11 * m} 1 C${17 * m} 0 ${19 * m} 5 ${16.5 * m} 7.5 C${20 * m} 10 ${18 * m} 14 ${15.5 * m} 14.5 C${16.5 * m} 19 ${11.5 * m} 19 ${12 * m} 14.5 C${9 * m} 13 ${9.5 * m} 9 ${11.5 * m} 7.5 C${9 * m} 5 ${9 * m} 3 ${11 * m} 1Z`).join('')}" fill="${h}"/><path d="M-16.5 14.4 H-11.5 M16.5 14.4 H11.5" stroke="${g}" stroke-width="3.2"/>`,
  drdol: (h, g) => `<circle cx="0" cy="-16.5" r="5.6" fill="${h}"/><path d="M-4.2 -12.6 Q0 -10.8 4.2 -12.6" fill="none" stroke="${g}" stroke-width="3"/>`,
  culik: (h, g) => `<path d="M9 -11 C19 -17 24 -6 19.5 3 C18.5 8 14 10 13.4 6 C15.6 1 13.6 -3 8 -5Z" fill="${h}"/><path d="M11 -10.5 L12.6 -5" stroke="${g}" stroke-width="3.4"/>`,
  afro: h => `<path d="${chumac(0, -5, 17, 14, 11, .2)}" fill="${odtien(h, -.1)}"/>`
};
const UCES_PRED = {
  kratke: 'M-12 1 C-14 -9 -9.5 -15.5 1 -15.5 C10 -15.5 13.8 -9 12 1 C11.4 -3 10 -5.4 8.4 -6.6 C4 -3.6 -3 -4 -6.4 -8 C-7 -5 -10.4 -4 -12 1Z',
  delene: 'M-12.2 2 C-14 -9 -8.5 -14.8 0 -14.8 C8.5 -14.8 14 -9 12.2 2 C11 -3 6.6 -6 1.4 -9.4 C-2.6 -5 -10 -3.6 -12.2 2Z',
  ofina: 'M-12.2 2 C-14.2 -9 -8.6 -15 0 -15 C8.6 -15 14.2 -9 12.2 2 C11.6 -1.6 10.4 -3.8 9 -5 L6 -3.8 L3.4 -5.2 L0 -3.8 L-3.4 -5.2 L-6 -3.8 L-9 -5 C-10.4 -3.8 -11.6 -1.6 -12.2 2Z',
  kucery: 'M-12.4 2 a4.6 4.6 0 0 1 -1 -7 a5 5 0 0 1 3 -7.5 a5.5 5.5 0 0 1 8 -3.5 a5.5 5.5 0 0 1 8 1.5 a5 5 0 0 1 5 6 a4.8 4.8 0 0 1 1.6 8.5 C11.4 -2.6 9 -4.6 6 -4.4 a4 4 0 0 1 -6 -1.2 a4 4 0 0 1 -6 1.2 C-9.4 -4.6 -11.4 -2 -12.4 2Z',
  jezko: 'M-12 1 L-14.6 -5 L-11.4 -6.6 L-13 -12.4 L-7 -11.4 L-5 -17.4 L-.4 -12.8 L4.8 -17.6 L6.6 -11.8 L12.4 -13 L11.4 -6.6 L14.6 -4.6 L12 1 C11 -3.4 8 -6 4 -5.6 L1 -3.8 L-2 -6 C-6 -6.6 -10 -3.6 -12 1Z',
  afro: 'M-12.2 1 C-13.6 -8 -9 -13.6 0 -13.6 C9 -13.6 13.6 -8 12.2 1 a4 4 0 0 0 -4 -5 a4 4 0 0 0 -5.4 -1.6 a4 4 0 0 0 -5.6 0 a4 4 0 0 0 -5.2 1.6 a4 4 0 0 0 -4 5Z',
  plesina: 'M-11.8 3 C-15.6 2 -15.6 -4 -12.4 -6.4 C-10.6 -5.4 -10.8 -1 -11.8 3Z M11.8 3 C15.6 2 15.6 -4 12.4 -6.4 C10.6 -5.4 10.8 -1 11.8 3Z'
};
const UCES_TVAR = { kratke: 'kratke', dlhe: 'delene', vrkoce: 'ofina', kucery: 'kucery', drdol: 'delene', culik: 'kratke', mikado: 'ofina', jezko: 'jezko', afro: 'afro', plesina: 'plesina' };
const CIAPKY = {
  policajt: () => '<path d="M-13 -5.4 Q-17.6 -13 -9 -16 Q0 -19 9 -16 Q17.6 -13 13 -5.4Z" fill="#33478F"/><path d="M-12.6 -5 Q0 -9 12.6 -5 Q13 -2.6 11 -1.6 Q0 -5 -11 -1.6 Q-13 -2.6 -12.6 -5Z" fill="#1F2A5C"/><circle cx="0" cy="-11.4" r="2.6" fill="#FFD23F" stroke-width="1.4"/>',
  hasic: (c = '#E5484D') => `<path d="M-13 -4 C-13.6 -19 13.6 -19 13 -4Z" fill="${c}"/><path d="M-17.5 -2.6 Q0 -8.4 17.5 -2.6 Q0 -.6 -17.5 -2.6Z" fill="${odtien(c, -.18)}"/><path d="M-2.4 -16.4 Q0 -18.4 2.4 -16.4 L2 -10 H-2Z" fill="#FFD23F" stroke-width="1.5"/><path d="M-9 -8 Q-8.4 -12.6 -5 -14" fill="none" stroke="#fff" stroke-width="1.8" opacity=".6"/>`,
  stavbar: (c = '#FFC629') => `<path d="M-13 -4 C-13.6 -18.6 13.6 -18.6 13 -4Z" fill="${c}"/><path d="M-3 -15.6 V-5 M3 -15.6 V-5" stroke="${odtien(c, -.3)}" stroke-width="1.6"/><path d="M-15.6 -2.8 Q0 -7.4 15.6 -2.8 L15 -.9 Q0 -4.4 -15 -.9Z" fill="${odtien(c, -.12)}"/><path d="M-9.4 -8 Q-8.6 -12.4 -5.6 -13.6" fill="none" stroke="#fff" stroke-width="1.8" opacity=".75"/>`,
  prilba: (c = '#E5484D') => `<path d="M-13.4 -2.6 C-15 -19.6 13 -20.6 14.6 -5 Q8 -4.4 5 -3.4 Q-5 -5.6 -13.4 -2.6Z" fill="${c}"/><path d="M-7.4 -8 Q-6 -13 -2 -14.6 M.6 -8 Q1.4 -12.6 4.4 -14.2 M8 -7.6 Q8.6 -10 9.6 -11" fill="none" stroke="${odtien(c, -.5)}" stroke-width="2.4"/><path d="M-11.6 -2 Q-9.4 6 -4.6 11 M11.8 -3 Q9.6 6 4.6 11" fill="none" stroke-width="1.5"/>`,
  kuchar: () => '<path d="M-10.6 -6 L-11 -13 C-19 -15 -16 -25.6 -8.4 -23.4 C-6 -29.6 6 -29.6 8.4 -23.4 C16 -25.6 19 -15 11 -13 L10.6 -6 Q0 -9.4 -10.6 -6Z" fill="#fff"/><path d="M-11 -13 Q0 -16.4 11 -13 M-4 -22 V-18 M4 -22 V-18" fill="none" stroke="#C6CBDD" stroke-width="1.6"/><path d="M11 -13 C19 -15 16.4 -24 10 -23.8 Q12 -18 7 -14 L7 -7.4 L10.6 -6Z" fill="#2A2356" opacity=".1" stroke="none"/>',
  zima: (c = '#E5484D') => `<circle cx="0" cy="-18.6" r="4" fill="#fff"/><path d="M-12.6 -5 C-13.4 -18.4 13.4 -18.4 12.6 -5Z" fill="${c}"/><path d="M-13.6 -8 Q0 -12 13.6 -8 L13.2 -2.6 Q0 -6.6 -13.2 -2.6Z" fill="${odtien(c, .45)}"/><path d="M-8 -9.4 V-4.2 M-3 -10.2 V-5 M3 -10.2 V-5 M8 -9.4 V-4.2" stroke="${odtien(c, .05)}" stroke-width="1.5"/>`,
  koruna: () => '<path d="M-10.6 -7 L-12.6 -18 L-6 -13.4 L0 -20.4 L6 -13.4 L12.6 -18 L10.6 -7 Q0 -10.4 -10.6 -7Z" fill="#FFD23F"/><circle cx="0" cy="-12" r="1.8" fill="#E5484D" stroke-width="1.2"/><path d="M-9 -9.6 L-10 -14" stroke="#fff" stroke-width="1.6" opacity=".7"/>',
  slama: () => '<path d="M-9.4 -7 C-9.4 -18.6 9.4 -18.6 9.4 -7Z" fill="#F3CF7A"/><path d="M-19 -5 Q0 -13 19 -5 Q0 .4 -19 -5Z" fill="#EBC066"/><path d="M-9.4 -8 Q0 -11.6 9.4 -8" fill="none" stroke="#C0563F" stroke-width="3"/>',
  kozmonaut: () => '<circle cx="0" cy="-1" r="18" fill="#BFE7FF" opacity=".38"/><circle cx="0" cy="-1" r="18" fill="none"/><path d="M-12.6 -7 Q-9.4 -13 -3 -14.6" fill="none" stroke="#fff" stroke-width="2.8"/>',
  rytier: () => '<path d="M-1 -15 C-6 -25 8 -30 15 -21 C11 -23 6 -20 3 -14Z" fill="#E5484D"/><path d="M-13.4 6 C-15 -20 15 -20 13.4 6 L9.6 9 V-3.4 Q0 -6.6 -9.6 -3.4 V9Z" fill="#B9C3D6"/><path d="M0 -14.6 V-5.6" stroke-width="1.6"/><path d="M-13 -5 Q0 -10 13 -5" fill="none" stroke="#8793AC" stroke-width="1.8"/><path d="M-10.4 -8 Q-9 -12 -5.6 -13.4" fill="none" stroke="#fff" stroke-width="1.8" opacity=".8"/>',
  viking: () => '<path d="M-13 -3.6 C-13.4 -20 13.4 -20 13 -3.6 Q0 -8 -13 -3.6Z" fill="#A9B4C8"/><path d="M-13.4 -5.6 Q0 -10.4 13.4 -5.6 L13 -2.4 Q0 -7 -13 -2.4Z M-1.8 -7 H1.8 L1.4 3 H-1.4Z M-1.6 -16 H1.6 V-8 H-1.6Z" fill="#D9A441" stroke-width="1.6"/>'
};
// podoba podľa farby trička: susedné deti nie sú rovnaké a zrkadlový obraz je vždy ten istý
const KID_PODOBY = {
  '#4C7DFF': { uces: 'kratke', hair: '#6B4226', oblek: 'pasiky', nohavice: '#3B4577' },
  '#FF6FA8': { uces: 'vrkoce', hair: '#A85A2A', oblek: 'golier', sukna: '#7C6CFF' },
  '#FF9F1C': { uces: 'kucery', hair: '#7A3B1D', skin: '#F6C6A0', oblek: 'traky', nohavice: '#3F6FB5' },
  '#2FBF71': { uces: 'jezko', hair: '#E3A63B', oblek: 'vrecko', kratasy: 1, nohavice: '#8A6844' },
  '#FFD23F': { uces: 'culik', hair: '#4A2E22', skin: '#F2BE96', oblek: 'traky', nohavice: '#D9627A' },
  '#B36BFF': { uces: 'mikado', hair: '#33253F', oblek: 'mikina', nohavice: '#4A4E86' },
  '#FF5A5F': { uces: 'dlhe', hair: '#E9B44A', oblek: 'pasiky', nohavice: '#44508F' }
};
const KID_INE = [{ uces: 'kratke', hair: '#5A3A26', oblek: 'golier' }, { uces: 'kucery', hair: '#3B2A22', oblek: 'vrecko', skin: '#EDBB92' }, { uces: 'drdol', hair: '#8C4A2B', oblek: 'pasiky' }, { uces: 'jezko', hair: '#33262E', oblek: 'mikina' }];
const LUD_PODOBY = { '#4C7DFF': { uces: 'kratke', oblek: 'golier' }, '#FF6FA8': { uces: 'dlhe', oblek: 'saty' }, '#B36BFF': { uces: 'drdol', oblek: 'saty', okuliare: 1 }, '#2FBF71': { uces: 'plesina', fuzy: 1, oblek: 'sako' } };
function kid(x, y, c, o = {}) {
  const dosp = !!o.dospely, vz = { ...(KID_PODOBY[c] || KID_INE[hashTxt(c) % 4]), ...(dosp ? LUD_PODOBY[c] || { oblek: 'golier' } : {}), ...(dosp ? { sukna: 0, kratasy: 0, nohavice: '#4A4E78' } : {}), ...o };
  const S = o.s || 1, m = o.flip ? -1 : 1, skin = vz.skin || '#FFD2B0', skinT = odtien(skin, -.2), hair = vz.hair || '#6B4226', ob = vz.oblek || 'tricko', kov = '#B9C3D6';
  const noh = ob === 'brnenie' ? odtien(kov, -.12) : vz.nohavice || '#44508F', dop = vz.sukna && vz.sukna !== 1 ? vz.sukna : odtien(c, -.35), holeNohy = vz.sukna || ob === 'saty' || ob === 'koza' || ob === 'toga';
  const rukav = vz.rukav ?? (ob === 'koza' || ob === 'toga' ? 0 : ['mikina', 'pyzamo', 'plast', 'sako', 'uniforma', 'brnenie'].includes(ob) || ob === 'saty' && dosp ? 2 : 1);
  const dy = { sed: 6, turek: 12.5, bicykel: -9 }[o.postoj] || 0, zena = dosp && ['dlhe', 'drdol', 'culik', 'mikado', 'vrkoce'].includes(vz.uces), W = dosp ? zena ? 9 : 10.6 : 8.6, RY = dosp ? -38 : -33.5, B = (dosp ? -20 : -17) + dy, tr = ob === 'plast' ? '#FFFFFF' : ob === 'brnenie' ? kov : ob === 'sako' ? noh : c;
  const lok = p => [(p[0] - x) / S, (p[1] - y) / S], bod = (sx, uh) => { const a = uh * Math.PI / 180, L = dosp ? 25 : 23; return [sx + Math.sin(a) * L * Math.sign(sx), RY + dy - Math.cos(a) * L]; };
  // ruky: starý zápis arm (uhol pravej ruky) sa vedie vedľa hlavy, nikdy cez tvár
  let R = o.ruka, R2 = o.ruka2;
  if (R === undefined && o.arm !== undefined) { const a = o.arm; if (a < -60) R2 = R2 ?? -a; else R = Math.max(28, Math.abs(a)); }
  if (m < 0) [R, R2] = Array.isArray(R) || Array.isArray(R2) ? [Array.isArray(R2) ? R2 : Array.isArray(R) ? undefined : R2, Array.isArray(R) ? R : R] : [R2, R];
  if (o.postoj === 'bezi') { R = R ?? 118; R2 = R2 ?? 140; } if (o.postoj === 'skace') { R = R ?? 40; R2 = R2 ?? 40; }
  const konc = (a, b, L, ohyb) => { let dx = b[0] - a[0], ddy = b[1] - a[1], d = Math.hypot(dx, ddy) || .1; if (d > L * 1.28) { const k = L * 1.28 / d; b = [a[0] + dx * k, a[1] + ddy * k]; dx *= k; ddy *= k; d = L * 1.28; } const h = Math.sqrt(Math.max(0, L * L - d * d)) * .62 * ohyb; return [a, [(a[0] + b[0]) / 2 - ddy / d * h, (a[1] + b[1]) / 2 + dx / d * h], b]; };
  const kr = q => `M${q[0].map(f1c).join(' ')} Q${q[1].map(f1c).join(' ')} ${q[2].map(f1c).join(' ')}`;
  const kus = (q, t) => { const l = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], a = l(q[0], q[1]), b = l(q[1], q[2]); return [q[0], a, l(a, b)]; };
  const ruka = (st, v) => { const a = [st * (W - .6), RY + dy + 1], b = v === undefined ? [st * (W + 4.4), RY + dy + (dosp ? 23.5 : 20)] : Array.isArray(v) ? lok(v) : bod(a[0], v), von = (b[0] - a[0]) * st; return konc(a, b, dosp ? 25 : 21, von > 0 && b[1] - a[1] < von * 1.4 || b[1] < a[1] - 8 ? st : -st); };
  const ruky = z => { if (!z.length) return ''; const cele = z.map(kr).join(' '), dl = z.map(q => `M${f1c(q[2][0] - 3)} ${f1c(q[2][1])}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z`).join(''), pas = (t, c1, w) => `<path d="${z.map(q => kr(kus(q, t))).join('')}" fill="none" stroke="${INK}" stroke-width="${w + 4.6}"/><path d="${z.map(q => kr(kus(q, t))).join('')}" fill="none" stroke="${c1}" stroke-width="${w}"/>`;
    return rukav === 2 ? `<path d="${dl}" fill="${skin}"/>${pas(.86, tr, 5)}` : `<path d="${cele}" fill="none" stroke-width="8.8"/><path d="${dl}" fill="${skin}"/><path d="${cele}" fill="none" stroke="${skin}" stroke-width="4.2"/>${rukav ? pas(.42, tr, 5.6) : ''}`; };
  const vs = [ruka(-1, R2), ruka(1, R)], vpred = q => Math.abs(q[2][0]) < W + .5 && q[2][1] > -62 + dy;
  // nohy a topánky
  const ch = o.nohy ? o.nohy.map(lok) : o.postoj === 'bezi' ? [[-13, -8], [11, -1]] : o.postoj === 'skace' ? [[-8, -4], [9, -7]] : o.postoj === 'sed' ? [[-6.4, 0], [6.4, 0]] : o.postoj === 'bicykel' ? [[-2, -11], [8, -4]] : [[-5, 0], [5, 0]];
  const nq = ch.map((p, i) => konc([i ? 4.6 : -4.6, B], [p[0], p[1] - 3.4], o.postoj === 'sed' ? 17 : o.postoj === 'bicykel' ? 19 : 14.4, o.postoj === 'bezi' || o.postoj === 'bicykel' || o.nohy ? -1 : i ? -1 : 1)), np = t => nq.map(q => kr(kus(q, t))).join('');
  const bot = ch.map((p, i) => { const k = o.postoj === 'bezi' || o.postoj === 'bicykel' || o.nohy ? 1 : i ? 1 : -1; return `M${f1c(p[0] - 4 * k)} ${f1c(p[1])}c${-1.2 * k} -5.4 ${2 * k} -6 ${4 * k} -5.6c${4 * k} .2 ${6.4 * k} 1.6 ${6.4 * k} 5.6Z`; }).join('');
  const topanky = ob === 'koza' ? '#8A5B36' : ob === 'brnenie' ? '#8793AC' : vz.topanky || (dosp ? '#5B4636' : odtien(c, -.1));
  const nohy = o.postoj === 'turek' ? `<path d="M-6 -6 Q-17 -5 -14 -2.6 Q-6 1 5 -1.6 M6 -6 Q17 -5 14 -2.6 Q6 1 -5 -1.6" fill="none" stroke-width="10.4"/><path d="M6 -6 Q17 -5 14 -2.6 Q6 1 -5 -1.6 M-6 -6 Q-17 -5 -14 -2.6 Q-6 1 5 -1.6" fill="none" stroke="${holeNohy ? skin : noh}" stroke-width="5.8"/><path d="M4 -4.6 q6 -1 7.4 2 q-.6 3.4 -7 2.6Z M-4 -4.6 q-6 -1 -7.4 2 q.6 3.4 7 2.6Z" fill="${topanky}"/>`
    : `<path d="${np(1)}" fill="none" stroke-width="10"/><path d="${np(1)}" fill="none" stroke="${holeNohy || vz.kratasy ? skin : noh}" stroke-width="5.4"/>${vz.kratasy && !holeNohy ? `<path d="${np(.52)}" fill="none" stroke-width="12" stroke-linecap="butt"/><path d="${np(.46)}" fill="none" stroke="${noh}" stroke-width="7.4" stroke-linecap="butt"/>` : ''}<path d="${bot}" fill="${topanky}"/>`;
  // trup a oblečenie
  const V = RY + dy, H = B + 1.6, tl = (w, h, r = 0) => `M-4 ${V - 3.4} Q${-W} ${V - 3.6} ${-W - 1.2} ${V + 1} L${-w} ${h} Q0 ${h + 2.6 + r} ${w} ${h} L${W + 1.2} ${V + 1} Q${W} ${V - 3.6} 4 ${V - 3.4} Q0 ${V - .6} -4 ${V - 3.4}Z`;
  const tien = (w, h) => `<path d="M${W * .72} ${V - 3} Q${W} ${V - 3} ${W + 1.2} ${V + 1} L${w} ${h} Q${w * .6} ${h + 1.6} ${w * .3} ${h + 2} Q${W * .95} ${(V + h) / 2} ${W * .72} ${V - 3}Z" fill="${INK}" opacity=".13" ${N}/>`;
  const strih = { saty: [dosp ? 12.6 : 13, dosp ? -9 + dy : -9.5 + dy], koza: [11, -9 + dy], plast: [11.8, -9 + dy], toga: [11.6, -5 + dy] }[ob] || [dosp ? W - .4 : 9.2, vz.sukna ? B - 1 : H];
  const trup = `${vz.sukna && ob !== 'saty' ? `<path d="M-9.6 ${B - 3} L-13 ${B + 8} Q0 ${B + 11} 13 ${B + 8} L9.6 ${B - 3}Z" fill="${dop}"/><path d="M-4.6 ${B + 2} L-6.4 ${B + 8} M0 ${B + 2} V${B + 8.6} M4.6 ${B + 2} L6.4 ${B + 8}" stroke="${odtien(dop, -.25)}" stroke-width="1.4"/>` : ''}<path d="${tl(...strih)}" fill="${tr}"/>${{
    pasiky: () => `<path d="M-10 ${V + 5} Q0 ${V + 7.4} 10 ${V + 5} M-10 ${V + 10.4} Q0 ${V + 12.8} 10 ${V + 10.4}" fill="none" stroke="${odtien(c, .72)}" stroke-width="2.4" stroke-linecap="butt"/>`,
    golier: () => `<path d="M-5.4 ${V - 3.8} L0 ${V + .6} L-4.6 ${V + 3.4} L-7.2 ${V - 2.6}Z M5.4 ${V - 3.8} L0 ${V + .6} L4.6 ${V + 3.4} L7.2 ${V - 2.6}Z" fill="${odtien(c, .75)}" stroke-width="1.6"/><path d="M0 ${V + 4.4} v.1 M0 ${V + 8.4} v.1" stroke-width="2"/>`,
    vrecko: () => `<path d="M-6.6 ${V + 5} h5.4 v3.4 q-2.7 2.4 -5.4 0Z" fill="${odtien(c, .3)}" stroke-width="1.5"/>`,
    bodky: () => `<path d="M-6 ${V + 3} h.1 M1 ${V + 6} h.1 M6.6 ${V + 2.4} h.1 M-5 ${V + 10} h.1 M5.4 ${V + 11} h.1" stroke="#fff" stroke-width="3"/>`,
    traky: () => `<path d="M-6 ${V + 5} H6 L8.4 ${H + .6} Q0 ${H + 3} -8.4 ${H + .6}Z M-6 ${V + 6} L-7.4 ${V - 3} M6 ${V + 6} L7.4 ${V - 3}" fill="${noh}" stroke-width="1.8"/><path d="M-6.6 ${V + 4} L-7.2 ${V - 2.4} M6.6 ${V + 4} L7.2 ${V - 2.4}" stroke="${noh}" stroke-width="2.6"/><path d="M-5 ${V + 6.6} h.1 M5 ${V + 6.6} h.1" stroke="#FFD23F" stroke-width="2.4"/><path d="M-3 ${V + 9.4} H3 v3 q-3 2 -6 0Z" fill="${odtien(noh, .2)}" stroke-width="1.3"/>`,
    mikina: () => `<path d="M-7.6 ${V - 3} Q0 ${V + 5.4} 7.6 ${V - 3} Q0 ${V + 1} -7.6 ${V - 3}Z" fill="${odtien(c, -.2)}" stroke-width="1.6"/><path d="M-2.4 ${V + 1.6} v4 M2.4 ${V + 1.6} v4" stroke="#fff" stroke-width="1.4"/><path d="M-5.6 ${V + 14.6} L-4 ${V + 9.4} H4 L5.6 ${V + 14.6}" fill="${odtien(c, .14)}" stroke-width="1.5"/>`,
    pyzamo: () => `<path d="M-6 ${V + 3} h.1 M-7 ${V + 10} h.1 M5 ${V + 6} h.1 M6 ${V + 13} h.1 M-3 ${V + 14} h.1" stroke="${odtien(c, .75)}" stroke-width="3"/><path d="M0 ${V} V${H + 1}" stroke-width="1.4"/><path d="M-5.4 ${V - 3.8} L0 ${V} L-4 ${V + 3} L-7 ${V - 2.6}Z M5.4 ${V - 3.8} L0 ${V} L4 ${V + 3} L7 ${V - 2.6}Z" fill="${odtien(c, .5)}" stroke-width="1.5"/>`,
    plast: () => `<path d="M-4 ${V - 3.4} L0 ${V + 8} L4 ${V - 3.4} Q0 ${V - 1} -4 ${V - 3.4}Z" fill="${c === '#fff' || c === '#FFFFFF' ? '#8FD3FF' : c}" stroke-width="1.6"/><path d="M0 ${V + 8} V${strih[1] + 2} M3.4 ${V + 14} h5" stroke="#9AA3C2" stroke-width="1.6"/>`,
    zastera: () => `<path d="M-5.4 ${V + 1} H5.4 L6 ${V + 8} H9.4 L9 ${B + 9} Q0 ${B + 11.4} -9 ${B + 9} L-9.4 ${V + 8} H-6Z" fill="#fff" stroke-width="1.8"/><path d="M-5 ${V + 14.4} H5" stroke="#C6CBDD" stroke-width="1.6"/>`,
    uniforma: () => `<path d="M-10.6 ${H - 3} Q0 ${H - .4} 10.6 ${H - 3}" fill="none" stroke-width="3.4"/><path d="M-2 ${H - 3.4} h4 v3 h-4Z" fill="#FFD23F" stroke-width="1.2"/><path d="M0 ${V + 2} v.1 M0 ${V + 6.4} v.1 M0 ${V + 10.6} v.1" stroke="#FFD23F" stroke-width="2.4"/><path d="M3.8 ${V + 2.6} l1.8 -1 l1.8 1 v2 l-1.8 1.4 l-1.8 -1.4Z" fill="#FFD23F" stroke-width="1.1"/>`,
    sako: () => `<path d="M-4 ${V - 3.4} L0 ${V + 9} L4 ${V - 3.4} Q0 ${V - 1} -4 ${V - 3.4}Z" fill="#fff" stroke-width="1.5"/><path d="M-1.4 ${V - .6} H1.4 L1.8 ${V + 5} L0 ${V + 8} L-1.8 ${V + 5}Z" fill="${c}" stroke-width="1.2"/><path d="M0 ${V + 9} V${H + 1.6}" stroke-width="1.4"/>`,
    saty: () => `<path d="M-10 ${V + 13} Q0 ${V + 16} 10 ${V + 13}" fill="none" stroke="${odtien(c, .6)}" stroke-width="2.6"/><path d="M-5 ${V - 3.6} Q0 ${V + 2.6} 5 ${V - 3.6}" fill="none" stroke="${odtien(c, .75)}" stroke-width="2.4"/>`,
    koza: () => `<path d="M-6 ${V + 6} q2 -2 3.4 0 q-1.6 2.4 -3.4 0Z M3 ${V + 12} q2 -2 4 0 q-2 2.4 -4 0Z M-7 ${V + 17} q2 -2 3.6 0 q-1.6 2.4 -3.6 0Z M4 ${V + 3.6} q1.6 -1.6 3 0 q-1.4 2 -3 0Z" fill="${odtien(c, -.4)}" ${N}/><path d="M-12 ${strih[1]} l3 3 l2.4 -2.4 l3 3.6 l3 -3 l3.4 3 l3 -3.4 l3.4 2 l2.8 -2.8" fill="none" stroke="${odtien(c, -.4)}" stroke-width="1.8"/><path d="M-10.4 ${V + 11} Q0 ${V + 14} 10.4 ${V + 11}" fill="none" stroke="#5B3A22" stroke-width="2.4"/>`,
    brnenie: () => `<path d="M0 ${V - 1} V${V + 9} M-10 ${V + 9.6} Q0 ${V + 12.6} 10 ${V + 9.6}" fill="none" stroke="#7D89A3" stroke-width="1.8"/><path d="M-7.6 ${V + 7} Q-8.4 ${V + 1} -5 ${V}" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/><path d="M-3 ${V + 3} L0 ${V + 1} L3 ${V + 3} V${V + 6} Q2 ${V + 8} 0 ${V + 9} Q-2 ${V + 8} -3 ${V + 6}Z" fill="${c}" stroke-width="1.2"/>`,
    toga: () => `<path d="M6 ${V - 3.6} C2 ${V + 6} -6 ${V + 11} -11 ${V + 12} L-11.6 ${V + 17} C-2 ${V + 15} 8 ${V + 8} 10 ${V - 2.4}Z" fill="${odtien(c, -.12)}" stroke-width="1.6"/>`
  }[ob]?.() || (ob === 'tricko' ? `<path d="M-4.6 ${V - 3.6} Q0 ${V + 1.4} 4.6 ${V - 3.6}" fill="none" stroke="${odtien(c, -.3)}" stroke-width="1.8"/>` : '')}${tien(...strih)}`;
  // tvár
  const nal = vz.nalada || 'usmev', px = (vz.pohlad || 0) * 2.2, obrv = odtien(hair, -.15);
  const oc = nal === 'spi' ? '<path d="M-6.4 1.4 q2.2 1.8 4.4 0 M2 1.4 q2.2 1.8 4.4 0" fill="none" stroke-width="1.6"/>'
    : nal === 'radost' ? '<path d="M-6.6 2 q2.3 -3 4.6 0 M2 2 q2.3 -3 4.6 0" fill="none" stroke-width="1.8"/>'
    : `<g class="blink"><path d="M-4.3 .8 v.8 M4.3 .8 v.8" stroke-width="${nal === 'strach' || nal === 'udiv' ? 4.2 : 3.4}"/><path d="M-4.8 .4 h.1 M3.8 .4 h.1" stroke="#fff" stroke-width="1.2"/></g>`;
  const ob2 = { hnev: 'M-7 -3.6 l4.4 1.8 M7 -3.6 l-4.4 1.8', smutok: 'M-7 -2 l4 -1.8 M7 -2 l-4 -1.8', strach: 'M-7 -3 l4 -1.6 M7 -3 l-4 -1.6', udiv: 'M-6.6 -4 q2 -1.8 4 -.4 M6.6 -4 q-2 -1.8 -4 -.4' }[nal] || 'M-6.2 -2.8 q1.8 -1.2 3.6 -.4 M6.2 -2.8 q-1.8 -1.2 -3.6 -.4';
  const usta = { usmev: '<path d="M-3 6 q3 2.8 6 0" fill="none" stroke-width="1.7"/>', radost: '<path d="M-3.8 5.4 H3.8 Q3 10 0 10 Q-3 10 -3.8 5.4Z" fill="#C8404F" stroke-width="1.5"/>', smutok: '<path d="M-2.8 8 q2.8 -2.6 5.6 0" fill="none" stroke-width="1.7"/>', hnev: '<path d="M-2.8 7.4 q2.8 -1.8 5.6 0" fill="none" stroke-width="1.8"/>', strach: '<path d="M-2.6 7.4 q1.3 -1.6 2.6 0 q1.3 1.4 2.6 0" fill="none" stroke-width="1.6"/>', udiv: '<ellipse cx="0" cy="7.4" rx="1.8" ry="2.2" fill="#C8404F" stroke-width="1.4"/>', spi: '<path d="M-1.8 6.8 q1.8 1.2 3.6 0" fill="none" stroke-width="1.5"/>' }[nal];
  const uc = vz.uces, zad = UCES_ZAD[uc] ? `<g${m < 0 ? ' transform="scale(-1 1)"' : ''}>${UCES_ZAD[uc](hair, vz.gumicka || odtien(c, -.05))}</g>` : '', cap = vz.ciapka, capF = Array.isArray(cap) ? CIAPKY[cap[0]](cap[1]) : cap ? CIAPKY[cap]() : '';
  const hs = dosp ? .82 : .94, hlT = `translate(0 ${f1c((dosp ? -52.6 : -50) + dy)})${hs === 1 ? '' : ` scale(${hs})`}`;
  const hlava = `<g transform="${hlT}"><path d="M-11.4 -1 a2.7 2.9 0 1 0 0 5 M11.4 -1 a2.7 2.9 0 1 1 0 5" fill="${skin}" stroke-width="2"/><path d="M-11.8 -1 C-12 -9 -7 -12.6 0 -12.6 C7 -12.6 12 -9 11.8 -1 C11.8 7.4 6.4 12 0 12 C-6.4 12 -11.8 7.4 -11.8 -1Z" fill="${skin}"/><path d="M11 -5 C11.6 5 6.6 11 -1 11 C5 8.6 8.4 3 8 -5Z" fill="${skinT}" opacity=".42" ${N}/><path d="M${f1c(-7.6 + px * .5)} 5 h.8 M${f1c(6.8 + px * .5)} 5 h.8" stroke="#FF7F9E" stroke-width="3.8" opacity=".5"/><g${px ? ` transform="translate(${px} 0)"` : ''}>${oc}<path d="${ob2}" fill="none" stroke="${obrv}" stroke-width="1.5"/><path d="M-.4 3.2 q1.4 .7 .2 1.5" fill="none" stroke="${odtien(skin, -.42)}" stroke-width="1.2"/>${usta}${vz.fuzy ? `<path d="M0 4.8 C-2 3.6 -6 4.4 -6.6 7 C-4 6.6 -2 7 0 6 C2 7 4 6.6 6.6 7 C6 4.4 2 3.6 0 4.8Z" fill="${hair}" stroke-width="1.3"/>` : ''}${vz.okuliare ? '<path d="M-7.6 1.4 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0Z M.8 1.4 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0Z M-7.6 1 L-11 0 M7.6 1 L11 0" fill="none" stroke-width="1.4"/>' : ''}</g>${vz.brada ? `<path d="M-11.6 1 C-10 6 -6 4.6 -4 5.4 Q0 3.4 4 5.4 C6 4.6 10 6 11.6 1 C13 13 6 18 0 18 C-6 18 -13 13 -11.6 1Z M-2.6 8 Q0 10.4 2.6 8Z" fill="${hair}" fill-rule="evenodd" stroke-width="1.8"/>` : ''}
    <g${m < 0 ? ' transform="scale(-1 1)"' : ''}><path d="${UCES_PRED[UCES_TVAR[uc]] || UCES_PRED.kratke}" fill="${hair}"/>${uc === 'plesina' ? '' : `<path d="${m < 0 ? 'M7.6 -10.6 Q4 -13.2 0 -12.8' : 'M-7.6 -10.6 Q-4 -13.2 0 -12.8'}" fill="none" stroke="${odtien(hair, .45)}" stroke-width="2" opacity=".75"/>`}${capF}</g></g>`;
  const krk = `<path d="M-3.4 ${V - 7} V${V - 2.6} Q0 ${V} 3.4 ${V - 2.6} V${V - 7}" fill="${skinT}" stroke-width="2"/>`;
  return `<g transform="translate(${x} ${y})${S === 1 ? '' : ` scale(${S})`}${o.naklon ? ` rotate(${o.naklon})` : ''}" stroke-width="2.3">${o.tien === false ? '' : tienZem(2, .6, o.postoj === 'turek' ? 19 : 14, 3)}<g class="hop" style="animation-delay:${o.d || 0}s">${zad ? `<g transform="${hlT}">${zad}</g>` : ''}${o.postoj === 'turek' ? '' : nohy}${ruky(vs.filter(q => !vpred(q)))}${krk}${o.postoj === 'turek' ? trup + nohy : trup}${hlava}${ruky(vs.filter(vpred))}${o.extra ? `<g${m < 0 ? ' transform="scale(-1 1)"' : ''} stroke-width="3">${o.extra}</g>` : ''}</g></g>`.replace(/(\.\d\d)\d+/g, '$1');
}
const drop = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="rain" style="animation-delay:${d}s"><path d="M0 -8 C5 0 6 4 0 8 C-6 4 -5 0 0 -8Z" fill="#3D8BFF"/></g></g>`;
const plus = (x, y, c, d = 0) => `<g transform="translate(${x} ${y})"><g class="twinkle" style="animation-delay:${d}s"><path d="M0 -7 V7 M-7 0 H7" stroke="${c}" stroke-width="4"/></g></g>`;
const hviezdicka = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="twinkle" style="animation-delay:${d}s"><path d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z" fill="${c}" stroke-width="2"/></g></g>`;
const srdiecko = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="heartup" style="animation-delay:${d}s"><path d="M0 7 C-11 -1 -9 -10 -3.5 -10 C-1.5 -10 0 -8.5 0 -7 C0 -8.5 1.5 -10 3.5 -10 C9 -10 11 -1 0 7Z" fill="${c}" stroke-width="2"/></g></g>`;
const list = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="leaf" style="animation-delay:${d}s"><path d="M0 -9 C7 -4 7 4 0 9 C-7 4 -7 -4 0 -9Z" fill="${c}" stroke-width="2"/><path d="M0 -7 V7" stroke-width="1.5"/></g></g>`;
const kos = (x, c) => `<g transform="translate(${x} 150)"><rect x="-26" y="-58" width="52" height="58" rx="6" fill="${c}"/><rect x="-30" y="-68" width="60" height="12" rx="5" fill="${c}"/><rect x="-9" y="-75" width="18" height="8" rx="3" fill="${c}"/><path d="M-14 -40 V-12 M0 -40 V-12 M14 -40 V-12" stroke="#fff" stroke-width="3" opacity=".4"/></g>`;
const padá = (x, y, d, tvar) => `<g transform="translate(${x} ${y})"><g class="fall2" style="animation-delay:${d}s">${tvar}</g></g>`;
function jezko(x, y) {
  let sp = '';
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.02 + i * .12), b = (r, u) => `${(Math.cos(u) * r).toFixed(1)} ${(Math.sin(u) * r).toFixed(1)}`;
    sp += `M${b(26, a - .12)} L${b(40, a)} L${b(26, a + .12)}Z`;
  }
  return `<g transform="translate(${x} ${y})"><g class="hop"><path d="${sp}" fill="#6B4226"/><path d="M-32 0 A32 30 0 0 1 32 0Z" fill="#8B5A2B"/><ellipse cx="30" cy="-6" rx="14" ry="10" fill="#F4C58C"/>${dot(44, -7, 3)}<g class="blink">${dot(31, -10, 2)}</g><circle cx="-6" cy="-24" r="6" fill="#FF5A5F"/></g></g>`;
}

// fáza Mesiaca: k > 0 rožok, k < 0 viac ako polovica, k = 0 polovica; smer 1 = svieti sprava
const faza = (x, y, r, k, smer) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#3A3F7A" stroke-width="2"/><path d="M0 ${-r} A${r} ${r} 0 0 ${smer} 0 ${r} A${Math.abs(k)} ${r} 0 0 ${k < 0 ? smer : 1 - smer} 0 ${-r}Z" fill="#FFF3B0" stroke-width="2"/></g>`;
const kvet = (x, h, c) => `<g transform="translate(${x} 150)"><path d="M0 0 V${-h}" stroke="${INK}" stroke-width="7"/><path d="M0 0 V${-h}" stroke="#2FB36A" stroke-width="3.5"/><g transform="translate(0 ${-h})"><g class="breathe">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-9" r="7" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFD23F"/></g></g></g>`;
const vcela = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="bzz" style="animation-delay:${d}s"><ellipse class="kridla" cx="-3" cy="-9" rx="5" ry="8" fill="#fff" opacity=".9" stroke-width="2"/><ellipse class="kridla" cx="5" cy="-9" rx="5" ry="8" fill="#fff" opacity=".9" stroke-width="2"/><ellipse rx="12" ry="9" fill="#FFD23F" stroke-width="2.5"/><path d="M-3 -8 V8 M4 -8 V8" stroke-width="3.5"/><g class="blink">${dot(9, -2, 1.6)}</g></g></g>`;
const bacil = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="utek" style="animation-delay:${d}s">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -12 V-19" transform="rotate(${a})" stroke-width="2.5"/>`).join('')}<circle r="13" fill="${c}"/>${face(0, -1, .6, 'angry')}</g></g>`;

/* 5.14: pomocné kresby pre nové obrázky */
const vtakLet = (x, y, k = 1, d = 0, c = '#5BB5FF', t = '#2F7BE0') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="fly" style="animation-delay:${d}s"><path d="M-12 -1 L-26 3 L-14 6Z" fill="${t}"/><path d="M-7 1 Q-14 -20 -28 -17 Q-22 -4 -13 5Z" fill="${t}"/><ellipse rx="15" ry="8.5" fill="${c}"/><path d="M-3 -1 Q-4 -22 11 -24 Q11 -10 8 3Z" fill="${t}"/><circle cx="13" cy="-4" r="7" fill="${c}"/><path d="M19 -5.5 L27 -3 L19 -0.5Z" fill="#FFB020" stroke-width="2"/>${dot(15, -5.5, 1.7)}</g></g>`;
const vtakSedi = (x, y, k = 1, c = '#5BB5FF', t = '#2F7BE0') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-20 2 L-36 -6 L-33 9Z" fill="${t}"/><path d="M-5 17 V25 M7 17 V25 M-10 25 H-1 M2 25 H11" stroke="#E08A00" stroke-width="2.6"/><ellipse rx="23" ry="17" fill="${c}"/><ellipse cx="4" cy="6" rx="15" ry="9.5" fill="#EAF6FF" stroke="none"/><path d="M-12 -2 Q-2 -15 13 -4 Q5 9 -12 -2Z" fill="${t}"/><circle cx="15" cy="-12" r="11.5" fill="${c}"/><path d="M25 -14.5 L35 -10 L25 -6Z" fill="#FFB020" stroke-width="2.4"/>${dot(18, -14, 2.3)}<ellipse cx="13" cy="-6" rx="3.6" ry="2.2" fill="#FF8FB1" opacity=".75" stroke="none"/></g>`;
const stanica = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-74" y="-3" width="148" height="6" rx="2" fill="#C9CED8"/>${[-62, -40, 40, 62].map(px => `<rect x="${px - 8}" y="-30" width="16" height="60" rx="2" fill="#2F5BD8"/><path d="M${px - 8} -10 H${px + 8} M${px - 8} 10 H${px + 8} M${px} -30 V30" stroke="#8FB4FF" stroke-width="1.6"/>`).join('')}<rect x="-26" y="-11" width="52" height="22" rx="9" fill="#F4F6FA"/><rect x="-9" y="-20" width="18" height="40" rx="7" fill="#E3E7F0"/><circle cx="-14" cy="0" r="3.4" fill="#8FD3FF" stroke-width="2"/><circle cx="14" cy="0" r="3.4" fill="#8FD3FF" stroke-width="2"/></g>`;
const ART = {
  manufaktura: () => `${bg('#FFE3BD')}
    <path d="M0 34 H320 M0 68 H320 M0 102 H320 M40 0 V34 M120 0 V34 M200 0 V34 M280 0 V34 M80 34 V68 M160 34 V68 M240 34 V68 M40 68 V102 M120 68 V102 M200 68 V102 M280 68 V102" stroke="#F5C78F" stroke-width="2.5"/>
    <rect x="18" y="14" width="66" height="54" rx="8" fill="#BFE7FF"/>${cloud(28, 30, .6)}<path d="M51 14 V68 M18 41 H84"/>
    <rect x="222" y="46" width="86" height="8" rx="3" fill="#B5713C"/>${spool(240, 46, '#FF7EB6')}${spool(265, 46, '#4C7DFF')}${spool(290, 46, '#FFD23F')}
    <rect y="146" width="320" height="34" fill="#E8A86A" ${N} stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/>
    <rect x="110" y="122" width="12" height="28" fill="#9A5B2C"/><rect x="272" y="122" width="12" height="28" fill="#9A5B2C"/>
    <rect x="96" y="108" width="202" height="14" rx="5" fill="#C27C45"/>
    <path d="M128 92 Q140 66 160 66" fill="none" stroke="#FF7EB6" stroke-width="2.5" stroke-dasharray="4 4" class="dash"/>
    ${spool(124, 108, '#FF7EB6', 1.3)}
    <g transform="translate(150 108)"><g class="bob"><path d="M0 0 V-46 q0 -6 6 -6 H30 q6 0 6 6 V-20 q32 2 40 14 V0 Z" fill="#E0623A"/><path d="M8 -42 h20 M8 -34 h20 M8 -26 h20" stroke-width="2.5"/><rect x="-3" y="-6" width="82" height="9" rx="4.5" fill="#6B3A22"/></g></g>
    <g transform="translate(262 100) rotate(-25)"><g class="snip"><path d="M-2 -2 L24 -14 M-2 -4 L24 6" stroke-width="4"/><circle cx="-8" cy="2" r="6" fill="#4C7DFF"/><circle cx="-8" cy="-10" r="6" fill="#4C7DFF"/></g></g>
    ${kid(50, 152, '#4C7DFF', { arm: -25 })}`,

  hrady: () => `${bg('#CDEBFF')}${sun(40, 36, 16)}${cloud(110, 16, .7)}${cloud(262, 30, .6, -2)}
    <path d="M30 180 Q110 96 200 106 Q270 112 320 150 V180Z" fill="#6FD68F" stroke-opacity=".3"/>
    <path d="M120 180 Q150 150 186 122" fill="none" stroke="#E8C58C" stroke-width="10"/>
    <g transform="translate(0 10)"><rect x="128" y="44" width="30" height="72" fill="#B3ACC8"/><path d="M123 46 L143 14 L163 46Z" fill="#FF5A5F"/>
    <rect x="232" y="50" width="30" height="66" fill="#B3ACC8"/><path d="M227 52 L247 22 L267 52Z" fill="#4C7DFF"/>
    <rect x="156" y="62" width="78" height="54" fill="#C9C3D9"/>
    <path d="M156 62 V52 H168 V62 H180 V52 H192 V62 H204 V52 H216 V62 H228 V52 H234 V62" fill="#C9C3D9"/>
    <path d="M182 116 V96 q13 -16 26 0 V116Z" fill="#6B4226"/><path d="M188 92 V116 M195 88 V116 M202 92 V116" stroke-width="2"/>
    <path d="M137 70 q6 -8 12 0 V82 H137Z M241 74 q6 -8 12 0 V86 H241Z" fill="#2B2240"/>
    <path d="M143 14 V2 M247 22 V10" /><g transform="translate(143 2)"><g class="flag"><path d="M0 0 L18 4 L0 9Z" fill="#FFD23F"/></g></g><g transform="translate(247 10)"><g class="flag" style="animation-delay:-.5s"><path d="M0 0 L18 4 L0 9Z" fill="#FF6FA8"/></g></g></g>
    ${kid(74, 168, '#8E9AAF', { arm: 25, hair: '#C9D1E3', d: -.4, extra: '<path d="M23 -57 L37 -98" stroke="#2B2240" stroke-width="9"/><path d="M23 -57 L37 -98" stroke="#E8EDF7" stroke-width="4"/><path d="M15 -66 L31 -60" stroke-width="4"/>' })}
    <g transform="translate(58 150)"><path d="M-13 -16 H13 V0 Q13 13 0 19 Q-13 13 -13 0Z" fill="#4C7DFF"/><path d="M0 -12 V14 M-8 -4 H8" stroke="#FFD23F" stroke-width="3"/></g>`,

  demokracia: () => `${bg('#CDEBFF')}${sun(286, 32, 15)}${cloud(140, 18, .9)}${cloud(30, 26, .7, -2)}
    <path d="M0 140 Q90 118 180 138 T320 132 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g transform="translate(16 62)"><path d="M0 28 L52 2 L104 28Z" fill="#fff"/><rect x="2" y="28" width="100" height="9" fill="#fff"/>
      <rect x="10" y="37" width="12" height="46" fill="#fff"/><rect x="34" y="37" width="12" height="46" fill="#fff"/><rect x="58" y="37" width="12" height="46" fill="#fff"/><rect x="82" y="37" width="12" height="46" fill="#fff"/>
      <rect x="0" y="83" width="104" height="9" fill="#fff"/><circle cx="52" cy="19" r="5" fill="#FFD23F"/></g>
    <g transform="translate(168 152)">
      <g class="ballot"><rect x="-11" y="-92" width="22" height="28" rx="2" fill="#fff"/><path d="M-5 -79 l4 4 l7 -9" fill="none" stroke="#1E9A57" stroke-width="3"/></g>
      <rect x="-34" y="-50" width="68" height="50" rx="6" fill="#4C7DFF"/><rect x="-38" y="-60" width="76" height="13" rx="5" fill="#2F62E0"/>
      <rect x="-17" y="-56" width="34" height="5" rx="2.5" fill="${INK}" ${N}/><circle cx="0" cy="-25" r="11" fill="#FFD23F"/><path d="M-5 -25 l4 4 l7 -8" fill="none" stroke-width="3"/></g>
    <g transform="translate(-8 0)">${kid(234, 156, '#FF5A5F', { arm: 12 })}${kid(266, 158, '#B36BFF', { arm: -8, hair: '#F2B33D', d: -.5 })}${kid(296, 160, '#FF9F1C', { arm: 8, skin: '#C98B62', hair: INK, d: -1 })}</g>`,

  prezident: () => `${bg('#D8E8FF')}${cloud(24, 16, .7)}${cloud(250, 12, .6, -3)}
    <path d="M0 150 Q160 138 320 150 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g transform="translate(108 70)"><rect x="-84" y="22" width="168" height="62" fill="#fff"/><rect x="-90" y="12" width="180" height="12" rx="3" fill="#B8C2D6"/>
      <path d="M-30 14 L0 -12 L30 14Z" fill="#fff"/>
      ${[-70, -50, 40, 60].map(x => `<rect x="${x}" y="34" width="12" height="16" rx="5" fill="#BFE7FF"/><rect x="${x}" y="58" width="12" height="16" rx="5" fill="#BFE7FF"/>`).join('')}
      <rect x="-22" y="26" width="7" height="58" fill="#E8EDF7"/><rect x="-6" y="26" width="7" height="58" fill="#E8EDF7"/><rect x="10" y="26" width="7" height="58" fill="#E8EDF7"/></g>
    <path d="M108 58 V16"/><g transform="translate(108 16)"><g class="flag"><rect x="0" y="0" width="42" height="8" fill="#fff"/><rect x="0" y="8" width="42" height="8" fill="#2F62E0"/><rect x="0" y="16" width="42" height="8" fill="#FF3B3B"/><path d="M8 3 h12 v9 q0 8 -6 10 q-6 -2 -6 -10z" fill="#FF3B3B" stroke-width="2"/><path d="M14 5 V19 M10.5 9 H17.5 M11.5 13 H16.5" stroke="#fff" stroke-width="1.8"/></g></g>
    ${tree(214, 150, .8)}
    <g transform="translate(266 110) rotate(6)"><rect x="-32" y="-42" width="64" height="82" rx="4" fill="#fff"/><path d="M-22 -28 H22 M-22 -18 H22 M-22 -8 H14" stroke-width="2.5"/>
      <path d="M-20 18 q6 -12 10 0 t10 0 t12 -6" fill="none" stroke="#2F62E0" stroke-width="3" pathLength="100" class="sign"/><circle cx="20" cy="30" r="7" fill="#FF5A5F"/>
      <g class="pen"><path d="M14 0 L34 -26 L40 -21 L20 5 L12 8Z" fill="#FFD23F"/></g></g>`,

  inflacia: () => `${bg('#D6F7E4')}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 40} -3 h40 v29 a20 11 0 0 1 -40 0Z" fill="${i % 2 ? '#fff' : '#FF5A5F'}"/>`).join('')}
    <rect y="142" width="320" height="38" fill="#C98A4B" ${N} stroke-opacity=".3"/><path d="M0 142 H320" stroke-opacity=".3"/>
    <g transform="translate(40 142)"><ellipse cx="0" cy="-7" rx="17" ry="6" fill="#FFD23F"/><ellipse cx="0" cy="-15" rx="17" ry="6" fill="#FFD23F"/><ellipse cx="0" cy="-23" rx="17" ry="6" fill="#FFE27A"/><text x="0" y="-19" ${TXT} fill="${INK}" font-size="9">€</text></g>
    <path d="M112 120 V142 M98 143 H126" stroke-width="6"/><g transform="translate(112 140)"><g><circle cx="-13" cy="-60" r="15" fill="#FFF3C4"/><circle cx="13" cy="-60" r="15" fill="#9C6B4E"/><circle cx="0" cy="-78" r="17" fill="#FF9EC7"/><circle cx="2" cy="-97" r="5" fill="#FF3B5C"/>
      <path d="M-20 -52 L0 -2 L20 -52Z" fill="#F4B860"/><path d="M-12 -44 L6 -20 M0 -52 L11 -38 M12 -44 L-6 -20 M0 -52 L-11 -38" stroke-width="2"/>${face(0, -79, .75)}</g></g><rect x="99" y="115" width="26" height="6" rx="3" fill="#C9CED8" stroke-width="2.5"/>
    <g transform="translate(170 54) rotate(-8)"><path d="M0 0 H50 L62 15 L50 30 H0Z" fill="#fff"/><circle cx="50" cy="15" r="3" fill="${INK}" ${N}/><text x="24" y="21" ${TXT} fill="${INK}" font-size="16">1 €</text><path d="M2 26 L44 4" stroke="#FF5A5F" stroke-width="4"/></g>
    <g transform="translate(192 94) rotate(5)"><g class="pulse"><path d="M0 0 H64 L78 19 L64 38 H0Z" fill="#FFD23F"/><circle cx="64" cy="19" r="3.5" fill="${INK}" ${N}/><text x="31" y="27" ${TXT} fill="${INK}" font-size="21">2 €</text></g></g>
    <g class="grow"><path d="M290 132 V82 H278 L298 56 L318 82 H306 V132Z" fill="#2FBF71"/></g>`,

  dane: () => `${bg('#CDEBFF')}${cloud(118, 16, .8)}${cloud(250, 22, .7, -2)}
    <path d="M0 132 Q100 112 200 130 T320 124 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g transform="translate(14 76)"><rect x="0" y="22" width="78" height="56" fill="#FFD9A0"/><path d="M-6 24 L39 -6 L84 24Z" fill="#FF5A5F"/><rect x="31" y="50" width="16" height="28" fill="#9A6234"/><rect x="8" y="34" width="16" height="14" fill="#BFE7FF"/><rect x="54" y="34" width="16" height="14" fill="#BFE7FF"/><g transform="translate(39 10)"><g class="ring"><circle r="6" fill="#FFD23F"/></g></g></g>
    <g transform="translate(228 70)"><rect x="0" y="10" width="80" height="74" fill="#fff"/><rect x="-4" y="2" width="88" height="12" rx="4" fill="#4C7DFF"/><g class="pulse"><path d="M34 24 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10z" fill="#FF5A5F"/></g><rect x="10" y="64" width="16" height="20" fill="#BFE7FF"/><rect x="54" y="64" width="16" height="20" fill="#BFE7FF"/></g>
    <g transform="translate(162 128)">
      <g class="coin"><circle cx="1" cy="-62" r="11" fill="#FFD23F"/><text x="1" y="-57" ${TXT} fill="${INK}" font-size="13">€</text></g>
      <rect x="-28" y="18" width="12" height="16" rx="5" fill="#FF8FB8"/><rect x="16" y="18" width="12" height="16" rx="5" fill="#FF8FB8"/>
      <path d="M44 -4 q14 -4 8 -14 q-6 -6 -6 4" fill="none"/>
      <ellipse rx="48" ry="34" fill="#FF9EC7"/><path d="M-34 -22 L-34 -46 L-18 -32Z" fill="#FF8FB8"/>
      <ellipse cx="-48" cy="4" rx="10" ry="12" fill="#FF8FB8"/><ellipse cx="-51" cy="0" rx="2" ry="3" fill="${INK}" ${N}/><ellipse cx="-45" cy="8" rx="2" ry="3" fill="${INK}" ${N}/>
      <g class="blink">${dot(-26, -10, 3.5)}</g><circle cx="-28" cy="6" r="5" fill="#FF6FA8" opacity=".7" ${N}/><path d="M-16 6 q5 5 10 0" fill="none" stroke-width="2.5"/>
      <rect x="-12" y="-36" width="26" height="6" rx="3" fill="${INK}" ${N}/></g>`,

  odpad: () => `${bg('#DDF5E8')}${plus(22, 26, '#2FBF71')}${plus(296, 30, '#4C7DFF', .7)}
    <rect y="150" width="320" height="30" fill="#A8E6A0" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <g transform="translate(160 22) scale(.85)"><g class="spin"><circle r="15" fill="#fff" stroke-width="2.5"/><path d="M-8 -3 A9 9 0 0 1 6 -7 M8 3 A9 9 0 0 1 -6 7" fill="none" stroke="#2FBF71" stroke-width="3.5" stroke-linecap="round"/><path d="M4 -12 l5 4 l-7 3z M-4 12 l-5 -4 l7 -3z" fill="#2FBF71" stroke-width="1.5"/></g></g>
    ${padá(52, 40, 0, '<rect x="-6" y="-14" width="12" height="24" rx="4" fill="#8FD3FF"/><rect x="-3.5" y="-20" width="7" height="6" fill="#2F62E0"/>')}
    ${padá(124, 40, .8, '<rect x="-10" y="-13" width="20" height="26" rx="2" fill="#fff"/><path d="M-6 -7 H6 M-6 -2 H6 M-6 3 H6 M-6 8 H2" stroke-width="2"/>')}
    ${padá(196, 40, 1.6, '<path d="M-8 -12 h16 v4 q4 2 4 6 v14 q0 4 -4 4 h-16 q-4 0 -4 -4 v-14 q0 -4 4 -6z" fill="#A8F0C6"/>')}
    ${padá(268, 40, 2.4, '<path d="M-8 -12 h16 q-6 6 -2 12 q-4 6 2 12 h-16 q6 -6 2 -12 q4 -6 -2 -12z" fill="#FFF3C4"/><ellipse cx="0" cy="-13" rx="9" ry="3" fill="#FF5A5F"/><ellipse cx="0" cy="13" rx="9" ry="3" fill="#FF5A5F"/>')}
    ${kos(52, '#FFD23F')}${kos(124, '#4C7DFF')}${kos(196, '#2FBF71')}${kos(268, '#A0663A')}`,

  internet: () => `${bg('#E2E0FF')}${plus(30, 30, '#9B8CFF')}${plus(292, 24, '#9B8CFF', .5)}${plus(246, 158, '#FF9EC7', 1)}${plus(60, 156, '#FF9EC7', 1.4)}${plus(204, 18, '#FFC94A', .8)}
    <path d="M66 96 Q96 54 126 70" fill="none" stroke-dasharray="6 7" class="dash"/><path d="M194 70 Q226 54 250 92" fill="none" stroke-dasharray="6 7" class="dash"/>
    <g transform="translate(160 94)"><g class="bob"><circle r="54" fill="#4FC3F7"/>
      <path d="M-40 -24 q14 -14 30 -6 q10 8 -2 16 q-10 4 -6 14 q-12 6 -22 -6 q-8 -10 0 -18z" fill="#4CD07D"/>
      <path d="M10 -40 q20 -6 30 10 q6 14 -10 14 q-10 0 -12 10 q-14 2 -14 -10 q0 -16 6 -24z" fill="#4CD07D"/>
      <path d="M-14 30 q16 -6 26 4 q4 12 -10 14 q-14 0 -16 -18z" fill="#4CD07D"/>
      <ellipse rx="54" ry="18" fill="none" stroke-width="2" opacity=".3"/>${face(2, 10, 1.25)}</g></g>
    <g transform="translate(26 66)"><rect width="42" height="72" rx="9" fill="${INK}"/><rect x="5" y="9" width="32" height="50" rx="4" fill="#B36BFF" ${N}/><g class="pulse"><path d="M16 26 L28 34 L16 42Z" fill="#fff" ${N}/></g><circle cx="21" cy="65" r="3" fill="#fff" ${N}/></g>
    <g transform="translate(238 82)"><rect x="6" y="0" width="62" height="42" rx="5" fill="${INK}"/><rect x="11" y="5" width="52" height="32" rx="2" fill="#FFD23F" ${N}/>${face(37, 19, .8)}<path d="M0 42 H74 L68 52 H6Z" fill="#C9C3E8"/></g>
    <g transform="translate(66 96)"><g class="pk1"><rect x="-7" y="-7" width="14" height="14" rx="3" fill="#FF9F1C"/></g></g>
    <g transform="translate(194 70)"><g class="pk2"><rect x="-7" y="-7" width="14" height="14" rx="3" fill="#FF6FA8"/></g></g>`,

  lietadlo: () => `${bg('#BFE7FF')}${cloud(16, 142, .8)}${cloud(226, 132, .8, -2)}${cloud(250, 20, .6, -4)}
    <g class="speed"><path d="M14 70 h40 M4 84 h50 M18 98 h34" stroke="#fff" stroke-width="5"/></g>
    <g transform="translate(160 82)"><g class="fly">
      <path d="M-6 -14 L-22 -38 H-8 L18 -14Z" fill="#3B66D6"/>
      <path d="M-70 0 Q-70 -16 -50 -16 H50 Q80 -16 86 0 Q80 14 50 14 H-50 Q-70 14 -70 0Z" fill="#fff"/>
      <path d="M-62 -14 L-74 -42 H-56 L-40 -14Z" fill="#FF5A5F"/>
      <path d="M-64 5 H80" stroke="#FFD23F" stroke-width="4"/>
      ${[-36, -22, -8, 6, 20, 34].map(x => `<circle cx="${x}" cy="-4" r="4.5" fill="#8FD3FF" stroke-width="2"/>`).join('')}
      <path d="M62 -11 Q74 -11 80 -3 H62Z" fill="#8FD3FF" stroke-width="2"/>
      <path d="M-10 4 L-34 40 H-14 L22 4Z" fill="#4C7DFF"/>${lica(72, 4, 0)}</g></g>
    <g class="lift"><path d="M146 148 V128 M138 136 L146 126 L154 136" fill="none" stroke="#2FBF71" stroke-width="4"/><path d="M176 152 V132 M168 140 L176 130 L184 140" fill="none" stroke="#2FBF71" stroke-width="4"/></g>
    <path d="M270 70 q5 -5 10 0 q5 -5 10 0" fill="none" stroke-width="2.5"/>`,

  obloha: () => `${bg('#8FD3FF')}${cloud(150, 14, .6)}
    <path d="M0 180 V150 Q80 128 160 146 T320 140 V180Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g stroke-width="6" class="beam">${['#FF5A5F', '#FF9F1C', '#FFD23F', '#2FBF71', '#4C7DFF', '#9B6BFF'].map((c, i) => `<path d="M76 62 L204 ${44 + i * 11}" stroke="${c}"/>`).join('')}</g>
    ${[[214, 30], [244, 58], [226, 96], [270, 26], [196, 120]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="twinkle" style="animation-delay:${i * .25}s"><path d="M-8 0 l4 -4 l4 4 l4 -4 l4 4" fill="none" stroke="#2F62E0" stroke-width="3"/></g></g>`).join('')}
    ${sun(56, 54, 24)}
    ${kid(268, 160, '#FF6FA8', { arm: -30 })}<g transform="translate(296 90)"><g class="bob"><circle r="14" fill="#fff"/><text y="7" ${TXT} fill="${INK}" font-size="19">?</text></g></g>`,

  gravitacia: () => `${bg('#CDEBFF')}
    <g transform="translate(282 36)"><circle r="20" fill="#FFF3B0"/><circle cx="-8" cy="-8" r="4" fill="#F4DC7A" ${N}/><circle cx="9" cy="9" r="3" fill="#F4DC7A" ${N}/>${face(0, 2, .8)}</g>
    <path d="M0 150 Q160 132 320 150 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <rect x="58" y="70" width="22" height="84" rx="6" fill="#9A6234"/>
    ${(() => { const c = [[40, 62, 34], [88, 54, 36], [66, 30, 30], [104, 84, 24], [30, 94, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join(''); return `<g fill="#4CD07D">${c}</g><g fill="#4CD07D" ${N}>${c}</g>`; })()}
    ${[[48, 50], [94, 40], [80, 78], [30, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FF5A5F"/>`).join('')}
    <g transform="translate(124 84)"><g class="fall"><circle r="8" fill="#FF5A5F"/><path d="M0 -8 q3 -6 8 -6" fill="none" stroke-width="2.5"/></g></g>
    ${kid(160, 158, '#FF9F1C', { arm: -15 })}
    <path d="M214 50 V122" fill="none" stroke-dasharray="6 6" class="dash"/><path d="M206 114 L214 126 L222 114" fill="none"/>
    <g transform="translate(266 142)"><g class="bounce"><circle r="12" fill="#FF6FA8"/><path d="M-12 0 q12 6 24 0" fill="none" stroke-width="2"/></g></g>`,

  dazd: () => `${bg('#BFE7FF')}${sun(50, 40, 20)}
    <path d="M0 136 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V180 H0Z" fill="#3D8BFF" stroke-opacity=".3"/>
    <g class="waves"><path d="M16 158 q10 -6 20 0 M120 164 q10 -6 20 0 M200 156 q10 -6 20 0" fill="none" stroke="#BFE7FF" stroke-width="3"/></g>
    <path d="M224 152 Q236 128 262 120 Q290 114 306 132 Q312 142 314 152Z" fill="#F3D9A0"/><path d="M236 138 Q250 118 272 116 Q294 114 304 128 Q290 125 274 127 Q252 130 236 138Z" fill="#6FD68F" stroke-width="2.5"/>${tree(272, 124, .8)}${pena(212, 318, 146, '#3D8BFF')}
    <g class="rise"><path d="M70 126 q-7 -8 0 -16 q7 -8 0 -16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 6"/><path d="M100 122 q-7 -8 0 -16 q7 -8 0 -16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 6"/></g>
    ${drop(160, 100, 0)}${drop(184, 104, .45)}${drop(208, 100, .9)}${drop(172, 98, 1.1)}${drop(198, 96, .25)}${drop(222, 102, .7)}
    ${cloud(130, 40, 2)}${face(164, 60, 1.3)}`,

  jesen: () => `${bg('#FFE7C7')}${sun(280, 34, 16)}${cloud(170, 18, .6)}
    <path d="M0 150 Q160 136 320 150 V180 H0Z" fill="#E0A96D" stroke-opacity=".3"/>
    ${[[30, 160, '#FF5A5F'], [48, 164, '#FFD23F'], [64, 158, '#FF9F1C'], [150, 166, '#FF5A5F'], [168, 162, '#FFC233']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${c}" stroke-width="2"/>`).join('')}
    <rect x="98" y="86" width="20" height="68" rx="5" fill="#9A6234"/>
    ${(() => { const c = [[80, 70, 26, '#FF9F1C'], [124, 60, 30, '#FF5A5F'], [144, 88, 22, '#FFD23F'], [98, 42, 22, '#FFC233'], [70, 96, 18, '#FF8A3D']]; return c.map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('') + c.map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${N}/>`).join(''); })()}
    ${list(150, 66, '#FF5A5F', 0)}${list(178, 56, '#FFD23F', 1.3)}${list(60, 80, '#FF9F1C', 2.1)}${list(200, 72, '#FF8A3D', 2.9)}${list(120, 100, '#FFC233', .7)}
    ${jezko(236, 152)}`,

  srdce: () => `${bg('#FFE1E8')}${plus(36, 40, '#FF9EC7')}${plus(286, 36, '#FF9EC7', .6)}${plus(254, 64, '#FFC94A', 1.1)}
    <path d="M0 128 H70 l10 -26 l12 52 l10 -40 l8 14 H320" fill="none" stroke="#FF5A5F" stroke-width="4" pathLength="100" class="ecg"/>
    <g transform="translate(160 92)"><g class="beat"><path d="M0 52 C-58 16 -66 -22 -40 -38 C-20 -50 -4 -38 0 -24 C4 -38 20 -50 40 -38 C66 -22 58 16 0 52Z" fill="#FF4D6D"/>
      <ellipse cx="-34" cy="-22" rx="9" ry="5" fill="#fff" opacity=".65" ${N} transform="rotate(-35 -34 -22)"/>${face(0, -2, 1.5)}</g></g>
    <g class="speed"><path d="M238 116 h-16 M242 128 h-20 M238 140 h-14" stroke-width="3"/></g>
    ${kid(272, 164, '#4C7DFF', { arm: 40 })}${kid(48, 164, '#2FBF71', { arm: -20, hair: '#F2B33D', d: -.6 })}`,

  spanok: () => `${bg('#2E2A6B')}
    ${[[30, 30], [80, 18], [140, 40], [200, 22], [170, 70], [40, 80], [300, 100]].map(([x, y], i) => hviezdicka(x, y, .8, '#FFE27A', i * .3)).join('')}
    <g transform="translate(262 48)"><g class="bob"><circle r="26" fill="#FFE27A"/>${face(0, 0, 1, 'sleep')}<path d="M-20 -14 Q0 -46 28 -26 L18 -14 Q2 -26 -14 -10Z" fill="#4C7DFF"/><circle cx="30" cy="-28" r="6" fill="#fff"/></g></g>
    <rect y="150" width="320" height="30" fill="#5B4FA8" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <rect x="66" y="90" width="16" height="64" rx="6" fill="#FF8FB8"/><rect x="246" y="112" width="12" height="42" rx="5" fill="#FF8FB8"/>
    <rect x="78" y="118" width="172" height="26" rx="8" fill="#fff"/>
    <rect x="86" y="102" width="44" height="20" rx="10" fill="#fff"/>
    <g transform="translate(110 102)"><circle r="14" fill="#FFD2B0"/><path d="M-14 -2 C-14 -18 14 -18 14 -2 C8 -8 -2 -9 -14 -2Z" fill="#6B4226"/>${face(0, 2, .6, 'sleep')}</g>
    <path d="M120 116 H248 V142 H120 Q108 130 120 116Z" fill="#4C7DFF"/>
    ${[[150, 126], [178, 134], [206, 124], [232, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#FFD23F" ${N}/>`).join('')}
    ${[0, 1, 2].map(i => `<g transform="translate(${136 + i * 16} ${84 - i * 12})"><g class="zzz" style="animation-delay:${i * .7}s"><text ${TXT} fill="#fff" font-size="${16 + i * 4}">Z</text></g></g>`).join('')}`,

  hranice: () => `${bg('#8FD3FF')}
    <g class="waves"><path d="M14 168 q6 -5 12 0 M284 168 q6 -5 12 0 M26 18 q6 -5 12 0" fill="none" stroke="#fff" stroke-width="2.5"/></g>
    <path d="M18 40 Q40 14 90 20 Q140 18 162 28 Q150 60 170 90 Q150 120 166 158 Q110 168 60 160 Q20 150 24 110 Q10 76 18 40Z" fill="#FFD23F"/>
    <path d="M162 28 Q210 16 254 26 Q290 34 290 80 Q300 130 262 158 Q220 168 166 158 Q150 120 170 90 Q150 60 162 28Z" fill="#FF9EC7"/>
    <path d="M162 28 Q150 60 170 90 Q150 120 166 158" fill="none" stroke="${INK}" stroke-width="11"/><path d="M162 28 Q150 60 170 90 Q150 120 166 158" fill="none" stroke="#3D8BFF" stroke-width="6" stroke-dasharray="10 6" class="dash"/>
    <g transform="translate(70 62)"><path d="M-26 16 L-8 -14 L10 16Z" fill="#8EA6C8"/><path d="M-14 -4 L-8 -14 L-2 -4 L-5 -1 L-8 -5 L-11 -1Z" fill="#fff"/><path d="M0 16 L16 -8 L32 16Z" fill="#8EA6C8"/></g>
    ${pine(232, 72, .6)}${pine(250, 80, .55)}${pine(216, 86, .5)}
    <g transform="translate(92 126)"><rect x="-18" y="-14" width="36" height="24" fill="#FFF4E0"/><path d="M-23 -12 L0 -32 L23 -12Z" fill="#FF5A5F"/><rect x="-6" y="-4" width="12" height="14" fill="#9A6234"/></g>
    <g transform="translate(182 134)"><rect x="-3" y="-30" width="7" height="34" fill="#fff"/><g transform="translate(0 -26)"><g class="gate"><rect x="0" y="-5" width="54" height="10" rx="5" fill="#fff"/><rect x="10" y="-4" width="9" height="8" fill="#FF5A5F" ${N}/><rect x="28" y="-4" width="9" height="8" fill="#FF5A5F" ${N}/></g></g></g>
    <g transform="translate(288 148)"><circle r="16" fill="#fff"/><g class="needle"><path d="M0 -12 L5 0 L0 12 L-5 0Z" fill="#FF5A5F"/></g><text x="0" y="-19" ${TXT} fill="${INK}" font-size="11">S</text></g>`,

  hory: () => `${bg('#C6E9FF')}${sun(278, 34, 16)}${cloud(24, 24, .8)}${cloud(196, 14, .6, -3)}
    <path d="M0 120 L40 76 L70 100 L104 62 L140 104 L170 84 L210 112 L250 70 L290 100 L320 82 V180 H0Z" fill="#A9BDDE" stroke-opacity=".3"/>
    <path d="M96 71 L104 62 L112 72 L108 76 L104 72 L100 76Z" fill="#fff"/><path d="M242 79 L250 70 L258 80 L254 83 L250 79 L246 83Z" fill="#fff"/>
    <path d="M84 150 L158 38 L232 150Z" fill="#7189BD"/><path d="M139 66 L158 38 L177 66 L169 72 L161 64 L153 74 L147 68Z" fill="#fff"/>
    <path d="M158 38 V16"/><g transform="translate(158 16)"><g class="flag"><path d="M0 0 L24 5 L0 11Z" fill="#FF5A5F"/></g></g>
    ${face(158, 104, 1.1)}
    <g class="birds"><path d="M58 52 q6 -6 12 0 q6 -6 12 0" fill="none" stroke-width="2.5"/><path d="M214 48 q5 -5 10 0 q5 -5 10 0" fill="none" stroke-width="2.5"/></g>
    <path d="M0 150 Q60 124 130 146 Q200 128 250 144 Q290 132 320 140 V180 H0Z" fill="#4CD07D" stroke-opacity=".3"/><path d="M0 168 Q80 154 160 168 T320 166 V180 H0Z" fill="#2FB36A" stroke-opacity=".3"/>
    ${pine(34, 154, .9)}${pine(58, 160, .7)}${pine(272, 152, .85)}${pine(298, 158, .7)}${kid(214, 170, '#FF9F1C', { arm: 20, s: .75 })}`,

  obdobia: () => `${bg('#25307A')}
    ${[[24, 24], [70, 160], [300, 22], [290, 150], [120, 16], [210, 166]].map(([x, y], i) => hviezdicka(x, y, .7, '#FFE27A', i * .35)).join('')}
    <ellipse cx="160" cy="92" rx="118" ry="58" fill="none" stroke="#fff" stroke-dasharray="4 7" opacity=".6"/>
    ${sun(160, 92, 24)}
    <g transform="translate(160 28)" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M0 -11V11M-9.5 -5.5L9.5 5.5M-9.5 5.5L9.5 -5.5"/></g>
    <g transform="translate(160 157)"><g stroke="#FFD23F" stroke-width="2.5" stroke-linecap="round"><path d="M0 -13V-9M0 9V13M-13 0H-9M9 0H13M-9 -9L-6.5 -6.5M9 -9L6.5 -6.5M-9 9L-6.5 6.5M9 9L6.5 6.5"/></g><circle r="6.5" fill="#FFD23F" stroke-width="2"/></g>
    <g transform="translate(24 100)" stroke-width="1.5"><circle cx="0" cy="-7" r="5" fill="#FF8FB8" transform="rotate(0)"/><circle cx="0" cy="-7" r="5" fill="#FF8FB8" transform="rotate(72)"/><circle cx="0" cy="-7" r="5" fill="#FF8FB8" transform="rotate(144)"/><circle cx="0" cy="-7" r="5" fill="#FF8FB8" transform="rotate(216)"/><circle cx="0" cy="-7" r="5" fill="#FF8FB8" transform="rotate(288)"/><circle r="4" fill="#FFD23F"/></g>
    <g transform="translate(296 100) rotate(35)"><path d="M0 -12 C10 -6 10 8 0 12 C-10 8 -10 -6 0 -12z" fill="#F08A24" stroke-width="2"/><path d="M0 -8 V14" fill="none" stroke-width="2"/></g>
    <g><animateMotion dur="10s" repeatCount="indefinite" path="M278 92 A118 58 0 1 1 42 92 A118 58 0 1 1 278 92"/>
      <g transform="rotate(23)"><path d="M0 -24 V24" stroke="#fff" stroke-width="2.5"/><circle r="14" fill="#4FC3F7"/><path d="M-7 -8 q8 -5 11 3 q-6 5 -11 -3z M2 4 q8 -2 8 6 q-6 3 -8 -6z" fill="#4CD07D" stroke-width="2"/></g></g>`,

  hnev: () => `${bg('#EEDDFF')}${plus(160, 150, '#FF9EC7')}${plus(30, 30, '#B9A6FF', .5)}${plus(296, 152, '#B9A6FF', 1)}
    <g transform="translate(46 30)"><g class="steam">${cloud(0, 0, .55)}</g></g><g transform="translate(96 22)"><g class="steam" style="animation-delay:-1.1s">${cloud(0, 0, .45)}</g></g>
    <g transform="translate(82 102)"><g class="shakeX"><circle r="44" fill="#FF8A65"/>${face(0, 4, 1.6, 'angry')}</g></g>
    <path d="M140 96 Q162 72 186 96" fill="none" stroke-width="4"/><path d="M178 86 L187 98 L173 99" fill="none" stroke-width="4"/>
    <text x="162" y="66" ${TXT} fill="${INK}" font-size="16">1 · 2 · 3</text>
    <g transform="translate(240 102)"><g class="breathe"><circle r="44" fill="#7FE0A8"/><path d="M-20 -2 q7 -8 14 0 M6 -2 q7 -8 14 0" fill="none" stroke-width="3.5"/><path d="M-11 14 q11 11 22 0" fill="none" stroke-width="3.5"/>${lica(0, 10, 24)}</g></g>
    <path d="M288 66 q12 -4 10 -14 q-2 -8 -10 -4" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M296 82 q10 0 12 -8" fill="none" stroke="#fff" stroke-width="3.5"/>`,

  kamarat: () => `${bg('#FFE6F2')}
    ${['#FF5A5F', '#FF9F1C', '#FFD23F', '#2FBF71', '#4C7DFF', '#9B6BFF'].map((c, i) => `<path d="M${46 + i * 10} 158 A${114 - i * 10} ${104 - i * 10} 0 0 1 ${274 - i * 10} 158" fill="none" stroke="${c}" stroke-width="10" ${N}/>`).join('')}
    <path d="M41 158 A119 109 0 0 1 279 158 M101 158 A59 49 0 0 1 219 158" fill="none"/>
    ${cloud(14, 132, .9)}${cloud(244, 132, .9, -2)}
    <rect y="156" width="320" height="24" fill="#A8E6A0" ${N} stroke-opacity=".3"/><path d="M0 156 H320" stroke-opacity=".3"/>
    ${srdiecko(174, 96, 1.3, '#FF5A5F', 0)}${srdiecko(160, 100, .9, '#FF6FA8', 1)}${srdiecko(188, 104, 1, '#FF9EC7', 2)}
    ${kid(140, 160, '#4C7DFF', { ruka: [174, 128] })}${kid(208, 160, '#FF6FA8', { ruka2: [174, 128], hair: '#F2B33D' })}`,

  pismo: () => `${bg('#FFF0CF')}${plus(296, 24, '#FF9F1C')}${plus(24, 160, '#B36BFF', .7)}
    <g transform="translate(74 92) rotate(-6)"><rect x="-38" y="-48" width="76" height="94" rx="10" fill="#D9A06B"/>
      ${[-32, -16, 0, 16, 30].map(y => [-24, -8, 8, 22].map(x => `<path d="M${x} ${y} l9 3 l-9 3z" fill="${INK}" ${N}/>`).join('')).join('')}</g>
    <g transform="translate(155 96)"><rect x="-34" y="-50" width="68" height="100" fill="#FFF8E0"/><rect x="-40" y="-58" width="80" height="12" rx="6" fill="#E8B04A"/><rect x="-40" y="46" width="80" height="12" rx="6" fill="#E8B04A"/>
      <path d="M-20 -28 q10 -10 20 0 q-10 10 -20 0z" fill="#fff"/>${dot(-10, -28, 3)}
      <path d="M6 -32 q8 -4 12 2 l6 -2 l-4 6 q-4 6 -14 4z" fill="#4C7DFF"/>
      <circle cx="-12" cy="2" r="7" fill="#FFD23F"/><path d="M4 -2 l5 6 l5 -6 l5 6" fill="none" stroke="#2BA9EE" stroke-width="3"/>
      <path d="M-20 24 l5 -5 l5 5 l5 -5 l5 5 M6 18 h14 v14 h-14z" fill="none" stroke-width="2.5"/></g>
    <g transform="translate(236 108)"><path d="M-40 -34 Q-20 -42 0 -34 V36 Q-20 28 -40 36Z" fill="#fff"/><path d="M40 -34 Q20 -42 0 -34 V36 Q20 28 40 36Z" fill="#fff"/>
      <text x="-20" y="8" ${TXT} fill="#FF5A5F" font-size="24">A</text><text x="20" y="8" ${TXT} fill="#4C7DFF" font-size="24">B</text></g>
    ${[['C', 230, 40, '#2FBF71', 0], ['Á', 290, 56, '#B36BFF', .6], ['Ž', 212, 29, '#FF9F1C', 1.2]].map(([p, x, y, c, d]) => `<g transform="translate(${x} ${y})"><g class="bob" style="animation-delay:${d}s"><text ${TXT} fill="${c}" font-size="20">${p}</text></g></g>`).join('')}
    <g transform="translate(240 158) rotate(-4) scale(.92)"><g class="write"><rect x="-40" y="-6" width="70" height="12" fill="#FFD23F"/><path d="M30 -6 L44 0 L30 6Z" fill="#F4C58C"/><rect x="-48" y="-6" width="10" height="12" rx="3" fill="#FF8FB8"/></g></g>`,

  olympiada: () => `${bg('#CDEBFF')}${cloud(262, 20, .7)}
    <g transform="translate(56 4) scale(.65)"><g class="bob">${[[110, 34, '#2F7BF5'], [146, 34, INK], [182, 34, '#FF5A5F'], [128, 52, '#FFC233'], [164, 52, '#2FBF71']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${c}" stroke-width="7"/>`).join('')}</g></g>
    <rect y="150" width="320" height="30" fill="#6FD68F" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <rect x="100" y="112" width="40" height="40" fill="#C9D3E6"/><rect x="140" y="98" width="40" height="54" fill="#FFD23F"/><rect x="180" y="122" width="40" height="30" fill="#F4B27A"/>
    <text x="120" y="140" ${TXT} fill="${INK}" font-size="18">2</text><text x="160" y="132" ${TXT} fill="${INK}" font-size="20">1</text><text x="200" y="144" ${TXT} fill="${INK}" font-size="16">3</text>
    ${kid(120, 112, '#4C7DFF', { arm: -10, s: .72, d: -.3 })}${kid(160, 98, '#FF5A5F', { arm: 20, s: .8, hair: '#F2B33D', extra: '<circle cx="0" cy="-22" r="7" fill="#FFD23F"/>' })}${kid(200, 122, '#2FBF71', { arm: 10, s: .68, skin: '#C98B62', hair: INK, d: -.8 })}
    <g transform="translate(46 150)"><path d="M-8 -50 H8 L4 0 H-4Z" fill="#C9C3E8"/><g transform="translate(0 -52)"><g class="flame"><path d="M0 -30 C14 -14 12 0 0 0 C-12 0 -14 -14 0 -30Z" fill="#FF9F1C"/><path d="M0 -16 C6 -8 5 0 0 0 C-5 0 -6 -8 0 -16Z" fill="#FFD23F"/></g></g></g>
    <g transform="translate(272 150)"><g class="pulse"><path d="M-16 -50 H16 Q16 -24 0 -20 Q-16 -24 -16 -50Z" fill="#FFD23F"/><path d="M-16 -44 q-10 0 -10 8 q0 8 12 10 M16 -44 q10 0 10 8 q0 8 -12 10" fill="none"/><rect x="-4" y="-20" width="8" height="10" fill="#FFD23F"/><rect x="-12" y="-10" width="24" height="10" rx="2" fill="#9A6234"/></g></g>`,

  pravek: () => `${bg('#FFD9A8')}${sun(282, 42, 17)}${cloud(150, 14, .6)}
    <path d="M0 150 Q160 128 320 150 V180 H0Z" fill="#D9B27A" stroke-opacity=".3"/>
    <path d="M-4 180 V64 Q16 26 70 30 Q122 28 138 82 L142 180Z" fill="#A3939F"/>
    <path d="M22 180 V112 Q28 78 62 78 Q98 80 106 114 V180Z" fill="#4A3D52"/>
    <path d="M74 56 q10 -10 22 0 v8 M78 58 v7 M92 60 v6 M74 56 q-6 3 -5 9 M96 56 l6 -4" fill="none" stroke="#D2452B" stroke-width="2.5"/>
    <g transform="translate(138 166)"><path d="M-18 6 L18 -2 M-18 -2 L18 6" stroke="${INK}" stroke-width="11"/><path d="M-18 6 L18 -2 M-18 -2 L18 6" stroke="#8B5A2B" stroke-width="6"/>
      <g transform="translate(0 -2)"><g class="flame"><path d="M0 -36 C17 -17 15 0 0 0 C-15 0 -17 -17 0 -36Z" fill="#FF7A1F"/><path d="M0 -19 C7 -9 6 0 0 0 C-6 0 -7 -9 0 -19Z" fill="#FFD23F"/></g></g></g>
    ${kid(178, 170, '#C98A4B', { arm: -35, hair: '#3A2A1A' })}
    <g transform="translate(266 128)"><g class="bob">
      <rect x="-30" y="16" width="14" height="28" rx="5" fill="#7A4B30"/><rect x="-4" y="18" width="14" height="26" rx="5" fill="#7A4B30"/><rect x="20" y="16" width="14" height="28" rx="5" fill="#7A4B30"/>
      <ellipse rx="40" ry="30" fill="#8B5A3C"/><path d="M-24 -20 q6 -10 12 -2 q6 -10 12 -2 q6 -10 12 -2" fill="none" stroke-width="2.5"/>
      <circle cx="-36" cy="-10" r="22" fill="#8B5A3C"/>
      <path d="M-54 0 q-8 18 2 30 q6 4 8 -2 q-8 -10 2 -24" fill="#8B5A3C"/>
      <path d="M-46 8 q-14 12 -2 22" fill="none" stroke="${INK}" stroke-width="9"/><path d="M-46 8 q-14 12 -2 22" fill="none" stroke="#FFF8E0" stroke-width="4.5"/>
      <ellipse cx="-24" cy="-8" rx="9" ry="13" fill="#7A4B30"/><g class="blink">${dot(-44, -16, 2.6)}</g></g></g>`,

  zakony: () => `${bg('#CDEBFF')}${cloud(110, 16, .7)}${cloud(230, 24, .6, -2)}
    <rect y="132" width="320" height="48" fill="#8E8AA0" ${N} stroke-opacity=".3"/><path d="M0 132 H320 M0 178 H320" stroke-opacity=".3"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${118 + i * 16}" y="137" width="10" height="38" fill="#fff" ${N}/>`).join('')}
    <rect x="44" y="70" width="8" height="64" fill="#6B6B7B"/><rect x="30" y="20" width="36" height="58" rx="8" fill="${INK}"/>
    ${[['#FF5A5F', 34, 0], ['#FFD23F', 49, -2], ['#2FBF71', 64, -4]].map(([c, y, d]) => `<circle cx="48" cy="${y}" r="7" fill="${c}" class="svetlo" style="animation-delay:${d}s" ${N}/>`).join('')}
    ${kid(166, 168, '#FF6FA8', { arm: 20 })}
    <ellipse cx="262" cy="158" rx="18" ry="5" fill="${INK}" opacity=".15" stroke="none"/><path d="M262 120 V156 M248 157 H276" stroke-width="6"/><g transform="translate(262 90)"><g><path d="M-40 -30 Q-20 -38 0 -30 V36 Q-20 28 -40 36Z" fill="#fff"/><path d="M40 -30 Q20 -38 0 -30 V36 Q20 28 40 36Z" fill="#fff"/>
      <text x="-20" y="14" ${TXT} fill="#4C7DFF" font-size="34">§</text><path d="M8 -14 H32 M8 -4 H32 M8 6 H28 M8 16 H30" stroke-width="2.5"/></g></g>`,

  setrenie: () => `${bg('#E9E0FF')}${plus(26, 26, '#B36BFF')}${plus(298, 124, '#FF9EC7', .6)}
    <rect y="152" width="320" height="28" fill="#C9A6FF" ${N} stroke-opacity=".3"/><path d="M0 152 H320" stroke-opacity=".3"/>
    <g transform="translate(118 40)"><g class="coin"><circle r="11" fill="#FFD23F"/><text y="4" ${TXT} fill="${INK}" font-size="12">€</text></g></g>
    <g transform="translate(118 152)"><rect x="-40" y="-82" width="80" height="82" rx="16" fill="#D6F0FF"/>
      ${[[-20, -12], [0, -12], [20, -12], [-10, -25], [10, -25], [0, -38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#FFD23F" stroke-width="2"/>`).join('')}
      <path d="M-28 -70 q4 -6 10 -6" fill="none" stroke="#fff" stroke-width="4"/>
      <rect x="-34" y="-94" width="68" height="14" rx="5" fill="#FF8A3D"/><rect x="-12" y="-90" width="24" height="5" rx="2.5" fill="${INK}" ${N}/></g>
    ${kid(204, 170, '#2FBF71', { arm: -20 })}
    <circle cx="222" cy="100" r="4" fill="#fff"/><circle cx="232" cy="88" r="6" fill="#fff"/>
    <g transform="translate(270 54)"><g class="bob"><ellipse rx="44" ry="30" fill="#fff"/><circle cx="-16" cy="8" r="10" fill="none" stroke-width="2.5"/><circle cx="16" cy="8" r="10" fill="none" stroke-width="2.5"/><path d="M-16 8 L-4 -8 L16 8 M-4 -8 H10 L16 8 M-8 -12 h8" fill="none" stroke="#FF5A5F" stroke-width="3"/></g></g>`,

  ruky: () => `${bg('#D9F4FF')}
    <path d="M0 40 H320 M0 80 H320 M60 0 V130 M120 0 V130 M180 0 V130 M240 0 V130" stroke="#BCE6F7" stroke-width="2"/>
    <rect y="130" width="320" height="50" fill="#fff" ${N} stroke-opacity=".3"/><path d="M0 130 H320" stroke-opacity=".3"/>
    <path d="M30 130 Q30 166 90 166 Q150 166 150 130Z" fill="#E8F4FA"/>
    <path d="M86 130 V96 Q86 80 102 80 H120 V92 H104 Q100 92 100 98 V130Z" fill="#C9D1E3"/>
    <path d="M113 94 V128" stroke="#3D8BFF" stroke-width="5" stroke-dasharray="6 5" class="dash"/>
    ${[[170, 92, 9, 0], [206, 74, 12, .6], [232, 98, 7, 1.2], [150, 70, 6, 1.8], [128, 58, 10, .9]].map(([x, y, r, d]) => `<g transform="translate(${x} ${y})"><g class="rise" style="animation-delay:${d}s"><circle r="${r}" fill="#fff" opacity=".9" stroke-width="2"/><circle cx="${-r * .35}" cy="${-r * .35}" r="${r * .25}" fill="#BFE7FF" ${N}/></g></g>`).join('')}
    <g transform="translate(196 115)"><g><rect x="-30" y="-18" width="60" height="34" rx="14" fill="#FF9EC7"/>${face(0, -2, .9)}</g></g>
    ${bacil(266, 58, '#8BD450', 0)}${bacil(296, 104, '#B36BFF', -.5)}${bacil(284, 146, '#FFB020', -1)}`,

  elektrina: () => `${bg('#CDEBFF')}
    <path d="M0 150 Q160 136 320 150 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g transform="translate(36 36)"><g class="steam">${cloud(0, 0, .8)}</g></g><g transform="translate(58 22)"><g class="steam" style="animation-delay:-1.1s">${cloud(0, 0, .6)}</g></g>
    <path d="M22 150 Q34 112 30 72 H86 Q82 112 94 150Z" fill="#E0E4EE"/><path d="M30 84 H86" stroke="#FF8A3D" stroke-width="5"/>
    <path d="M90 78 Q118 96 138 82 M182 82 Q214 100 238 96" fill="none" stroke-width="2.5"/>
    <g transform="translate(160 150)"><path d="M-16 0 L-4 -86 H4 L16 0 M-12 -30 H12 M-9 -54 H9 M-14 -12 L10 -40 M14 -12 L-10 -40" fill="none" stroke-width="3"/><path d="M-26 -68 H26 M-20 -80 H20" stroke-width="3.5"/></g>
    <g transform="translate(206 70)"><g class="twinkle"><path d="M0 -10 L-5 0 H2 L-3 10" fill="none" stroke="#FFB300" stroke-width="3"/></g></g>
    <g transform="translate(264 150)"><rect x="-30" y="-46" width="60" height="46" fill="#FFD9A0"/><path d="M-36 -44 L0 -72 L36 -44Z" fill="#4C7DFF"/><g class="pulse"><rect x="-20" y="-34" width="16" height="14" fill="#FFE27A"/></g><rect x="6" y="-28" width="14" height="28" fill="#9A6234"/></g>
    <g transform="translate(264 40)"><g class="spin">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -24 V-32" stroke="#FFB300" stroke-width="4" transform="rotate(${a})"/>`).join('')}</g><g class="pulse"><rect x="-7" y="14" width="14" height="10" rx="2" fill="#B8C2D6"/><circle r="18" fill="#FFE27A"/>${face(0, -2, .8)}</g></g>`,

  mesiac: () => `${bg('#22285E')}
    ${[[110, 22], [150, 52], [290, 120], [24, 96], [250, 18], [130, 96]].map(([x, y], i) => hviezdicka(x, y, .7, '#FFE27A', i * .3)).join('')}
    ${sun(34, 38, 15)}<path d="M54 44 L156 64" stroke="#FFE27A" stroke-width="3" stroke-dasharray="6 6" class="dash"/>
    <g transform="translate(206 70)"><g class="bob"><circle r="44" fill="#FFF3B0"/><circle cx="-18" cy="-18" r="8" fill="#F4DC7A" stroke-width="2"/><circle cx="22" cy="18" r="6" fill="#F4DC7A" stroke-width="2"/><circle cx="24" cy="-20" r="4" fill="#F4DC7A" stroke-width="2"/>${face(0, 4, 1.3)}</g></g>
    <g transform="translate(52 146)"><circle r="20" fill="#4FC3F7"/><path d="M-12 -8 q8 -6 14 2 q-6 6 -14 -2z M2 6 q10 -2 10 8 q-8 4 -10 -8z" fill="#4CD07D" stroke-width="2"/></g>
    <g transform="translate(112 118) rotate(40)"><g class="fly"><path d="M0 -24 C10 -14 10 6 8 14 H-8 C-10 6 -10 -14 0 -24Z" fill="#fff"/><circle cy="-6" r="4" fill="#4FC3F7" stroke-width="2"/><path d="M-8 6 L-16 18 H-8Z M8 6 L16 18 H8Z" fill="#FF5A5F"/><g transform="translate(0 15)"><g class="flame"><path d="M-5 0 Q0 16 5 0Z" fill="#FF9F1C"/></g></g></g></g>
    ${faza(160, 156, 9, 5, 1)}${faza(192, 156, 9, 0, 1)}${faza(224, 156, 9, -5, 1)}<g transform="translate(256 156)"><circle r="9" fill="#FFF3B0" stroke-width="2"/></g>${faza(288, 156, 9, 0, 0)}`,

  vcely: () => `${bg('#DDF5D0')}${sun(284, 32, 15)}${cloud(150, 14, .6)}
    <path d="M0 150 Q160 138 320 150 V180 H0Z" fill="#6FD68F" stroke-opacity=".3"/>
    <g transform="translate(66 150)"><path d="M-44 0 Q-46 -70 0 -76 Q46 -70 44 0Z" fill="#F4B860"/><path d="M-43 -18 H43 M-39 -36 H39 M-31 -54 H31" fill="none" stroke-width="2.5"/><path d="M-12 0 V-12 Q0 -22 12 -12 V0Z" fill="#6B4226"/></g>
    <g transform="translate(132 158)"><path d="M-16 0 Q-22 -20 -12 -28 H12 Q22 -20 16 0Z" fill="#FFB020"/><rect x="-14" y="-34" width="28" height="8" rx="3" fill="#C98A4B"/><text y="-9" ${TXT} fill="${INK}" font-size="9">MED</text></g>
    ${kvet(194, 46, '#FF6FA8')}${kvet(238, 62, '#B36BFF')}${kvet(282, 40, '#FF5A5F')}
    <path d="M100 112 Q150 50 200 62 T276 86" fill="none" stroke-dasharray="4 6" opacity=".45" stroke-width="2"/>
    ${vcela(112, 104, 0)}${vcela(158, 58, -1)}${vcela(214, 74, -2)}${vcela(262, 96, -.5)}`,

  zuby: () => `${bg('#D6F3FF')}${plus(30, 30, '#4FC3F7')}${plus(290, 40, '#FF9EC7', .5)}${hviezdicka(98, 40, .9, '#FFE27A', 0)}${hviezdicka(214, 26, .7, '#FFE27A', .6)}
    <rect y="160" width="320" height="20" fill="#BFE7FF" ${N} stroke-opacity=".3"/><path d="M0 160 H320" stroke-opacity=".3"/>
    <g transform="translate(150 96)"><g class="bob"><path d="M-40 -40 Q-40 -60 -18 -58 Q0 -54 0 -50 Q0 -54 18 -58 Q40 -60 40 -40 Q42 -10 30 20 Q26 46 16 48 Q8 48 6 30 Q4 18 0 18 Q-4 18 -6 30 Q-8 48 -16 48 Q-26 46 -30 20 Q-42 -10 -40 -40Z" fill="#fff"/>
      <path d="M-28 -40 q4 -10 14 -10" fill="none" stroke="#BFE7FF" stroke-width="4"/>${face(0, -14, 1.2)}</g></g>
    ${[[214, 70, 6, 0], [230, 54, 8, .7], [206, 46, 5, 1.3]].map(([x, y, r, d]) => `<g transform="translate(${x} ${y})"><g class="rise" style="animation-delay:${d}s"><circle r="${r}" fill="#fff" stroke-width="2"/></g></g>`).join('')}
    <g transform="translate(244 112) rotate(-30)"><g class="brush"><rect x="-10" y="-6" width="80" height="12" rx="6" fill="#4C7DFF"/><rect x="-34" y="-8" width="26" height="14" rx="4" fill="#fff"/>
      <path d="M-31 -8 V-18 M-25 -8 V-18 M-19 -8 V-18 M-13 -8 V-18" stroke="#4FC3F7" stroke-width="3"/><circle cx="-22" cy="-24" r="7" fill="#fff" stroke-width="2"/></g></g>
    <g transform="translate(56 150) rotate(-10)"><path d="M-30 -10 H22 L30 -4 V4 L22 10 H-30Z" fill="#fff"/><rect x="30" y="-6" width="10" height="12" fill="#FF5A5F"/><path d="M-26 -1 H14" stroke="#2FBF71" stroke-width="4"/></g>`,

  strach: () => `${bg('#3B2F6E')}
    <rect y="150" width="320" height="30" fill="#5B4FA8" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <rect x="20" y="20" width="56" height="50" rx="6" fill="#22285E"/><circle cx="48" cy="44" r="10" fill="#FFF3B0"/><path d="M48 20 V70 M20 45 H76"/>
    <g transform="translate(252 84)"><path d="M-48 66 Q-52 -8 -22 -38 Q-16 -58 -6 -42 Q0 -62 10 -42 Q22 -58 28 -38 Q56 -8 48 66Z" fill="#251C4A" ${N}/>
      <g class="blink"><circle cx="-34" cy="-18" r="5" fill="#FFE27A" ${N}/><circle cx="34" cy="-18" r="5" fill="#FFE27A" ${N}/></g></g>
    <polygon points="122,118 228,40 248,134" fill="#FFF3B0" opacity=".5" class="beam" ${N}/>
    <g transform="translate(252 48)"><path d="M0 0 q0 -8 6 -8 q6 0 6 6" fill="none" stroke-width="2.5"/><path d="M-26 16 L0 2 L26 16" fill="none"/><path d="M-22 16 H22 L28 92 H-28Z" fill="#FF8A3D"/><path d="M0 16 V92" stroke-width="2.5"/>${dot(-6, 40, 2.5)}${dot(-6, 58, 2.5)}${dot(-6, 76, 2.5)}</g>
    ${kid(80, 170, '#4C7DFF', { arm: 62, extra: '<rect x="30" y="-52" width="18" height="11" rx="3" fill="#FFD23F" transform="rotate(-28 37 -46)"/>' })}`,

  rozpravky: () => `${bg('#FFE6F2')}
    ${[[30, 30, '#FFD23F'], [292, 26, '#B36BFF'], [176, 20, '#FF6FA8'], [20, 110, '#4FC3F7'], [300, 112, '#2FBF71']].map(([x, y, c], i) => hviezdicka(x, y, .9, c, i * .35)).join('')}
    <g transform="translate(110 96)"><g class="bob"><rect x="-26" y="-20" width="52" height="40" fill="#FFB3D1"/><rect x="-38" y="-36" width="16" height="56" fill="#FF9EC7"/><rect x="22" y="-36" width="16" height="56" fill="#FF9EC7"/>
      <path d="M-41 -34 L-30 -56 L-19 -34Z M19 -34 L30 -56 L41 -34Z" fill="#B36BFF"/><path d="M-8 20 V6 q8 -10 16 0 V20Z" fill="#B36BFF"/><path d="M-30 -56 V-66"/><g transform="translate(-30 -66)"><g class="flag"><path d="M0 0 L14 3 L0 7Z" fill="#FFD23F"/></g></g></g></g>
    <g transform="translate(232 86)"><g class="fly">
      <path d="M24 4 Q48 8 54 -12" fill="none" stroke="${INK}" stroke-width="11"/><path d="M24 4 Q48 8 54 -12" fill="none" stroke="#4CD07D" stroke-width="6"/>
      <g class="krid2"><path d="M-4 -14 L12 -46 L26 -18Z" fill="#9BE3B4"/></g>
      <ellipse rx="30" ry="20" fill="#4CD07D"/><path d="M-10 -18 l5 -8 l5 8 M4 -19 l5 -8 l5 8" fill="#2FB36A"/>
      <rect x="-20" y="14" width="9" height="12" rx="4" fill="#4CD07D"/><rect x="8" y="14" width="9" height="12" rx="4" fill="#4CD07D"/>
      <circle cx="-30" cy="-14" r="16" fill="#4CD07D"/><path d="M-38 -28 l-2 -9 l7 5 M-26 -29 l2 -9 l4 8" fill="#FFD23F"/>
      <g class="blink">${dot(-34, -16, 2.6)}</g><path d="M-44 -6 q6 5 12 0" fill="none" stroke-width="2.5"/><circle cx="-24" cy="-8" r="3.5" fill="#FF8FB1" opacity=".8" ${N}/></g></g>
    <g transform="translate(160 153)"><path d="M-124 -30 Q-62 -44 0 -30 V14 Q-62 0 -124 14Z" fill="#fff"/><path d="M124 -30 Q62 -44 0 -30 V14 Q62 0 124 14Z" fill="#fff"/>
      <text x="-62" y="-6" ${TXT} fill="${INK}" font-size="14">Kde bolo,</text><text x="62" y="-6" ${TXT} fill="${INK}" font-size="14">tam bolo…</text></g>`,

  pyramidy: () => `${bg('#CDEBFF')}${sun(46, 36, 15)}${cloud(222, 18, .6, -1)}
    <rect y="128" width="320" height="52" fill="#F5CF7A" ${N} stroke-opacity=".3"/><path d="M0 128 H320" stroke-opacity=".3"/>
    <path d="M118 128 L188 38 L258 128Z" fill="#EDB54F"/><path d="M188 38 L220 128 H258Z" fill="#C98F2E"/>
    <path d="M139 101 H236 M156 79 H219 M172 59 H203" fill="none" stroke-width="2"/>
    <path d="M236 128 L270 88 L304 128Z" fill="#EDB54F"/><path d="M270 88 L285 128 H304Z" fill="#C98F2E"/>
    <g transform="translate(96 158)"><g class="utek"><rect x="-22" y="-24" width="42" height="24" rx="3" fill="#E2B86A"/><path d="M-22 -12 H20 M-1 -24 V-12" fill="none" stroke-width="2"/><path d="M-28 3 H24" stroke-width="5"/></g></g>
    ${kid(46, 166, '#FF6FA8', { arm: 70, hair: '#2B2240' })}`,

  eu: () => `${bg('#D8E8FF')}${cloud(24, 20, .7)}${cloud(262, 14, .55, -2)}
    <rect y="142" width="320" height="38" fill="#8EE08E" ${N} stroke-opacity=".3"/><path d="M0 142 H320" stroke-opacity=".3"/>
    <path d="M96 142 V22" stroke-width="5"/><circle cx="96" cy="20" r="5" fill="#FFD23F"/>
    <g transform="translate(98 26)"><g class="flag"><rect width="112" height="74" rx="4" fill="#2E5BD8"/>
    ${[...Array(12).keys()].map(i => `<path d="${HV5}" transform="translate(${(56 + Math.cos(i * Math.PI / 6) * 25).toFixed(1)} ${(37 + Math.sin(i * Math.PI / 6) * 25).toFixed(1)}) scale(.42)" fill="#FFD23F" ${N}/>`).join('')}</g></g>
    ${kid(236, 166, '#FF9F1C', { arm: -20 })}${kid(276, 166, '#B36BFF', { flip: true, hair: '#2B2240', d: .4, arm: -20 })}`,

  banka: () => `${bg('#E6F7EC')}${cloud(120, 12, .5, -1)}
    <rect y="148" width="320" height="32" fill="#BFE5CB" ${N} stroke-opacity=".3"/><path d="M0 148 H320" stroke-opacity=".3"/>
    <path d="M76 64 L170 24 L264 64Z" fill="#F3EFFF"/><text x="170" y="58" font-size="15" ${TXT} fill="${INK}">BANKA</text>
    <rect x="80" y="64" width="180" height="10" fill="#DCD3F5"/>
    ${[100, 140, 200, 240].map(x => `<rect x="${x - 8}" y="74" width="16" height="62" fill="#fff"/>`).join('')}
    <rect x="156" y="96" width="28" height="40" rx="4" fill="#9A6234"/><rect x="72" y="136" width="196" height="12" fill="#DCD3F5"/>
    <ellipse cx="292" cy="158" rx="20" ry="5" fill="${INK}" opacity=".15" stroke="none"/><g transform="translate(292 156)"><ellipse cy="-6" rx="17" ry="5.5" fill="#F0A800"/><ellipse cy="-13" rx="17" ry="5.5" fill="#FFD23F"/><ellipse cy="-20" rx="17" ry="5.5" fill="#FFE27A"/><text y="-17" font-size="8" ${TXT} fill="${INK}">€</text></g>
    ${kid(36, 170, '#4C7DFF', { arm: -30 })}`,

  semafor: () => `${bg('#D9F4FF')}${cloud(110, 16, .6)}${cloud(230, 10, .5, -2)}
    <rect y="118" width="320" height="62" fill="#8A8FA8" ${N} stroke-opacity=".3"/><path d="M0 118 H320" stroke-opacity=".3"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${118 + i * 22}" y="126" width="13" height="48" fill="#fff" ${N}/>`).join('')}
    <path d="M60 118 V30" stroke-width="6"/><rect x="42" y="16" width="36" height="90" rx="10" fill="#3A3F5C"/>
    <circle cx="60" cy="34" r="10" fill="#FF5A5F" class="svetlo"/><circle cx="60" cy="61" r="10" fill="#FFB020" class="svetlo" style="animation-delay:-2s"/><circle cx="60" cy="88" r="10" fill="#2FBF71" class="svetlo" style="animation-delay:-4s"/>
    ${kid(262, 152, '#FF6FA8', { arm: 30 })}${kid(292, 152, '#FFD23F', { flip: true, s: .8, d: .3 })}`,

  mobil: () => `${bg('#E9E3FF')}${cloud(150, 14, .55)}
    <rect y="150" width="320" height="30" fill="#9BE3A8" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <path d="M250 150 L266 52 L282 150 M256 112 H276 M260 84 H272 M252 138 L278 98 M280 138 L254 98" fill="none" stroke-width="4"/>
    <rect x="258" y="38" width="16" height="14" rx="3" fill="#C9D1E3"/>
    ${[0, .5, 1].map((d, i) => `<path d="M${238 - i * 12} ${34 - i * 8} q-${8 + i * 5} 15 0 ${30 + i * 16}" fill="none" stroke="#7C6CFF" stroke-width="4" class="beam" style="animation-delay:${d}s"/>`).join('')}
    ${[0, .5, 1].map((d, i) => `<path d="M${148 + i * 12} ${76 - i * 8} q${8 + i * 5} 15 0 ${30 + i * 16}" fill="none" stroke="#7C6CFF" stroke-width="4" class="beam" style="animation-delay:${d}s"/>`).join('')}
    <g transform="translate(104 100)"><g class="bob"><rect x="-30" y="-52" width="60" height="104" rx="12" fill="${INK}"/><rect x="-24" y="-42" width="48" height="80" rx="6" fill="#8FD3FF" ${N}/><rect x="-15" y="-30" width="30" height="24" rx="7" fill="#FF8FB1" stroke-width="2.5"/><path d="M-15 6 H15 M-15 17 H8 M-15 28 H15" stroke="#fff" stroke-width="5"/><circle cx="0" cy="45" r="4" fill="#fff" ${N}/></g></g>`,

  duha: () => `${bg('#D9F1FF')}${sun(272, 38, 15)}
    ${['#FF5A5F', '#FF9F1C', '#FFD23F', '#4CD07D', '#3D8BFF', '#5B4BC4', '#B36BFF'].map((c, i) => `<path d="M${30 + i * 7} 146 A${130 - i * 7} ${116 - i * 7} 0 0 1 ${290 - i * 7} 146" fill="none" stroke="${c}" stroke-width="7.6"/>`).join('')}
    <path d="M26.2 146 A133.8 119.8 0 0 1 293.8 146 M75.8 146 A84.2 70.2 0 0 1 244.2 146" fill="none"/>
    <rect y="146" width="320" height="34" fill="#8EE08E" ${N} stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/>${cloud(14, 30, .8)}${[14, 26, 38].map((x, i) => drop(x, 76, i * .45)).join('')}
    ${kid(160, 172, '#FF9F1C', { arm: -20 })}`,

  vtaky: () => `${bg('#FFE9C7')}${sun(266, 66, 18)}
    <rect y="142" width="320" height="38" fill="#E8C27A" ${N} stroke-opacity=".3"/><path d="M0 142 H320" stroke-opacity=".3"/>
    ${tree(40, 142, 1)}
    <path d="M122 142 V100" stroke-width="5"/><path d="M98 84 H176 L190 96 L176 108 H98Z" fill="#fff"/><text x="140" y="101" font-size="13" ${TXT} fill="${INK}">AFRIKA</text>
    ${[[62, 74, 1, .8], [106, 52, .5, .95], [154, 38, 0, 1.1], [196, 58, .3, .95], [226, 100, .8, .8]].map(([x, y, d, k]) => vtakLet(x, y, k, d)).join('')}`,

  kosti: () => `${bg('#E3F4FF')}
    <rect x="20" y="20" width="124" height="140" rx="10" fill="#26305E"/>
    ${(() => { /* röntgen ruky: tieň dlane a prstov, kosti predlaktia, zápästie, záprstie a články prstov s kĺbmi; palec vychádza zo zápästia */
      const PRSTY = [[63, 124, -52, [17, 13, 10]], [69, 114, -19, [24, 15, 10, 8]], [78, 111, -6, [26, 17, 11, 8]], [88, 111, 6, [25, 16, 11, 8]], [97, 115, 19, [21, 13, 9, 7]]];
      const ciary = (w, c, o, kn) => PRSTY.map(([x, y, a, ls]) => { const r = a * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r); let s = '', px = x, py = y;
        ls.forEach((l, i) => { const x2 = px + dx * l, y2 = py + dy * l; s += `<path d="M${px.toFixed(1)} ${py.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="${w - (i ? 1 : 0)}" stroke-linecap="round" opacity="${o}"/>` + (kn ? `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${(w - i) / 2 + .8}" fill="${c}"/>` : ''); px = x2 + dx * (kn ? 3.6 : 0); py = y2 + dy * (kn ? 3.6 : 0); }); return s; }).join('');
      return `<g stroke="none"><path d="M60 160 V140 C52 132 52 118 62 112 L90 108 C104 112 108 124 102 140 V160Z" fill="#4A5A9E" opacity=".75"/>${ciary(17, '#4A5A9E', .75, false)}
        <rect x="68" y="132" width="9" height="28" rx="4" fill="#fff"/><rect x="83" y="132" width="9" height="28" rx="4" fill="#E8EEFF"/>${[[70, 126], [78, 124], [86, 125], [94, 127], [74, 131], [82, 130], [90, 131]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#fff"/>`).join('')}
        ${ciary(7, '#fff', 1, true)}</g>`; })()}
    <g transform="translate(220 64)"><g class="bob"><rect x="-46" y="-12" width="92" height="24" rx="10" fill="#fff"/>${[[-46, -12], [-46, 12], [46, -12], [46, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff"/>`).join('')}<rect x="-46" y="-11" width="92" height="22" fill="#fff" ${N}/>${face(0, -2, .8)}</g></g>
    <g transform="translate(276 154)"><rect x="-18" y="-40" width="36" height="40" rx="4" fill="#fff"/><path d="M-18 -40 L-10 -54 H10 L18 -40Z" fill="#8FD3FF"/><text y="-15" font-size="9" ${TXT} fill="${INK}">MLIEKO</text></g>`,

  more: () => `${bg('#CDEBFF')}${sun(52, 40, 16)}${cloud(206, 16, .6, -1)}
    <rect y="98" width="320" height="82" fill="#3DA5FF" ${N} stroke-opacity=".3"/><path d="M0 100 Q20 92 40 100 T80 100 T120 100 T160 100 T200 100 T240 100 T280 100 T320 100" fill="none" stroke-opacity=".3"/>
    <path d="M0 140 Q48 132 86 148 Q102 158 106 180 H0Z" fill="#F5CF7A"/><path d="M90 152 q8 5 12 14 M98 148 q8 5 13 14" fill="none" stroke="#fff" stroke-width="2.5"/>
    <g transform="translate(206 116)"><g class="bob"><path d="M-34 0 H34 L24 18 H-24Z" fill="#FF5A5F"/><path d="M0 0 V-52" stroke-width="3"/><path d="M3 -50 L30 -8 H3Z" fill="#fff"/></g></g>${pena(164, 248, 128)}
    ${[[136, 142, 0, '#FFD23F'], [266, 152, .7, '#FF9F1C']].map(([x, y, d, c]) => `<g transform="translate(${x} ${y})"><g class="swap" style="animation-delay:${d}s"><path d="M-14 0 Q0 -12 14 0 Q0 12 -14 0Z M14 0 L24 -8 V8Z" fill="${c}"/>${dot(-7, -1, 1.8)}</g></g>`).join('')}
    <g transform="translate(40 148)"><rect x="-11" y="-28" width="22" height="28" rx="6" fill="#fff"/><path d="M-11 -25 Q0 -38 11 -25Z" fill="#C9D1E3"/><text y="-9" font-size="8" ${TXT} fill="${INK}">SOĽ</text></g>`,

  smutok: () => `${bg('#E6E9F5')}
    <rect y="146" width="320" height="34" fill="#A8D8B0" ${N} stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/>
    ${cloud(72, 20, .9)}${[80, 96, 112].map((x, i) => drop(x, 62, i * .5)).join('')}
    <g transform="translate(96 116)"><circle r="28" fill="#8FD3FF"/>${dot(-9, -4, 2.6)}${dot(9, -4, 2.6)}<path d="M-8 13 q8 -7 16 0" fill="none" stroke-width="2.5"/><g class="rain" style="animation-delay:.3s"><path d="M-13 2 c3 4 3 6 0 8 c-3 -2 -3 -4 0 -8Z" fill="#3D8BFF" stroke-width="1.5"/></g></g>
    <g transform="translate(196 116)"><g class="bob"><path d="M-20 16 C-34 34 -58 32 -73 16" fill="none" stroke-width="13"/><path d="M-20 16 C-34 34 -58 32 -73 16" fill="none" stroke="#FFD23F" stroke-width="7"/><circle cx="-73" cy="15" r="6" fill="#FFD23F" stroke-width="2.5"/><circle r="28" fill="#FFD23F"/>${face(0, -2, .9)}</g></g>
    ${srdiecko(150, 64, 1.4, '#FF5A5F', 0)}${sun(284, 34, 14)}`,

  hudba: () => `${bg('#FFF0D9')}
    <rect y="150" width="320" height="30" fill="#F2C48D" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <g transform="translate(234 150)"><path d="M-40 -48 V-6 Q0 8 40 -6 V-48" fill="#FF5A5F"/><ellipse cx="0" cy="-48" rx="40" ry="11" fill="#FFF6E6"/><path d="M-40 -34 L-20 -10 L0 -34 L20 -10 L40 -34" fill="none" stroke="#FFD23F" stroke-width="3"/>
      <g class="lift"><path d="M-32 -86 L-8 -54" stroke-width="5"/><circle cx="-34" cy="-89" r="5" fill="#fff"/></g><g class="lift" style="animation-delay:.6s"><path d="M32 -86 L8 -54" stroke-width="5"/><circle cx="34" cy="-89" r="5" fill="#fff"/></g></g>
    ${kid(84, 170, '#7C6CFF', { arm: -10 })}
    ${[[122, 74, 0, '#FF6FA8'], [150, 50, .8, '#3D8BFF'], [176, 80, 1.6, '#2FBF71']].map(([x, y, d, c]) => `<g transform="translate(${x} ${y})"><g class="rise" style="animation-delay:${d}s"><path d="M1.5 -1 V-24 L15.5 -28 V-5" fill="none" stroke-width="3.5"/><ellipse cx="-4" cy="0" rx="6" ry="4.5" fill="${c}"/><ellipse cx="10" cy="-4" rx="6" ry="4.5" fill="${c}"/></g></g>`).join('')}`,
  pozdravy: () => `${bg('#E3F4FF')}${cloud(140, 12, .55)}
    <rect y="150" width="320" height="30" fill="#9BE3A8" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    ${kid(96, 170, '#4C7DFF', { arm: -30 })}${kid(224, 170, '#FF6FA8', { flip: true, arm: -30, hair: '#E0623A', d: .4 })}
    <path d="M30 32 H122 Q130 32 130 40 V64 Q130 72 122 72 H94 L86 84 L82 72 H30 Q22 72 22 64 V40 Q22 32 30 32Z" fill="#fff"/><text x="76" y="60" font-size="20" ${TXT} fill="${INK}">Hello!</text>
    <path d="M198 32 H290 Q298 32 298 40 V64 Q298 72 290 72 H242 L238 84 L230 72 H198 Q190 72 190 64 V40 Q190 32 198 32Z" fill="#fff"/><text x="244" y="60" font-size="20" ${TXT} fill="${INK}">Ahoj!</text>`,

  farby: () => `${bg('#FFF6E6')}
    ${[['#FF5A5F', 'red'], ['#3D8BFF', 'blue'], ['#FFD23F', 'yellow'], ['#2FBF71', 'green'], ['#B36BFF', 'purple'], ['#FF9F1C', 'orange']].map(([c, w], i) => `<g transform="translate(${30 + i * 52} 84)"><g class="bob" style="animation-delay:${i * .2}s"><path d="M0 -26 C16 -26 22 -14 20 -2 C18 12 6 18 0 18 C-8 18 -20 12 -20 -2 C-22 -16 -14 -26 0 -26Z" fill="${c}"/><circle cx="-7" cy="-10" r="4" fill="#fff" opacity=".6" ${N}/></g><text y="46" font-size="14" ${TXT} fill="${INK}">${w}</text></g>`).join('')}`,

  zvierata: () => `${bg('#E6F7EC')}${sun(284, 28, 13)}
    <rect y="134" width="320" height="46" fill="#9BE3A8" ${N} stroke-opacity=".3"/><path d="M0 134 H320" stroke-opacity=".3"/>
    <g transform="translate(66 92)"><g class="bob"><ellipse cx="-24" cy="-4" rx="10" ry="20" fill="#8B5A3C" transform="rotate(20 -24 -4)"/><ellipse cx="24" cy="-4" rx="10" ry="20" fill="#8B5A3C" transform="rotate(-20 24 -4)"/><circle r="28" fill="#D9A06B"/>${face(0, -2, 1.2)}</g><text y="68" font-size="18" ${TXT} fill="${INK}">dog</text></g>
    <g transform="translate(166 92)"><g class="bob" style="animation-delay:.5s"><path d="M-26 -8 L-24 -40 L-6 -24Z M26 -8 L24 -40 L6 -24Z" fill="#FF9F1C"/><circle r="28" fill="#FF9F1C"/>${face(0, -2, 1.2)}<path d="M-16 8 H-36 M-16 12 L-34 18 M16 8 H36 M16 12 L34 18" fill="none" stroke-width="2"/></g><text y="68" font-size="18" ${TXT} fill="${INK}">cat</text></g>
    <g transform="translate(258 100)"><g class="bob" style="animation-delay:.9s">${vtakSedi(0, 0, .95)}</g><text y="60" font-size="18" ${TXT} fill="${INK}">bird</text></g>`,

  cisla: () => `${bg('#EBDDFF')}
    ${[['1', 'one', '#FF5A5F'], ['2', 'two', '#FFB020'], ['3', 'three', '#2FBF71'], ['4', 'four', '#3D8BFF']].map(([n, w, c], i) => `<g transform="translate(${46 + i * 76} 80)"><g class="bob" style="animation-delay:${i * .3}s"><circle r="30" fill="${c}"/><text y="14" font-size="40" ${TXT} fill="#fff">${n}</text></g><text y="62" font-size="18" ${TXT} fill="${INK}">${w}</text></g>`).join('')}
    ${[60, 140, 220, 290].map((x, i) => hviezdicka(x, 160, .7, '#FFD23F', i * .4)).join('')}`,
};
// päťcípa hviezda pre obrázky (vlajka EÚ)
const HV5 = 'M0 -10 L2.9 -4 9.5 -3.1 4.7 1.5 5.9 8.1 0 5 -5.9 8.1 -4.7 1.5 -9.5 -3.1 -2.9 -4Z';
// jednoduchší obrázok z veľkých emoji (novšie témy): obloha, zem (alebo hviezdy, keď zem chýba) a 2–3 hýbajúce sa postavičky
const ez = (obloha, zem, ...em) => `${bg(obloha)}${zem
  ? `${sun(286, 30, 13)}${cloud(24, 18, .6)}${cloud(150, 10, .5, -2)}<rect y="138" width="320" height="42" fill="${zem}" ${N} stroke-opacity=".3"/><path d="M0 138 H320" stroke-opacity=".3"/>`
  : [[30, 30], [90, 152], [150, 22], [250, 36], [292, 150], [62, 96]].map(([x, y], i) => hviezdicka(x, y, .6, '#FFE27A', i * .3)).join('')}
  ${em.map((e, i) => `<g transform="translate(${160 + (i - (em.length - 1) / 2) * (em.length > 2 ? 92 : 110)} ${zem ? 104 : 92})"><g class="${i % 2 ? 'swap' : 'bob'}" style="animation-delay:${i * .4}s"><text font-size="${em.length > 2 ? 62 : 74}" text-anchor="middle" dominant-baseline="central" stroke="none">${e}</text></g></g>`).join('')}`;

// Emoji v obrázkoch tém sa kreslia obrázkami OpenMoji (e/<kód>.svg), aby vyzerali na každom telefóne rovnako
const EMO_RE = /\p{RI}\p{RI}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
const emoKod = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-');
const emoObr = s => s.replace(/<text([^>]*)>([^<]*)<\/text>/g, (m, at, obsah) => {
  const e = obsah.trim();
  if (!e || e.replace(EMO_RE, '') !== '' || e.match(EMO_RE).length !== 1) return m;
  const a = n => (at.match(new RegExp(`(?:^|\\s)${n}="([^"]*)"`)) || [])[1];
  const f = +a('font-size') || 30, x = +a('x') || 0, y = +a('y') || 0, v = f * 1.3;
  const cy = a('dominant-baseline') === 'central' ? y : y - f * .36, cls = a('class'), st = a('style');
  return `<image href="e/${emoKod(e)}.svg" x="${x - v / 2}" y="${cy - v / 2}" width="${v}" height="${v}"${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''}/>`;
});
const kresba = t => { KRE.id = t.id; try { return ART[t.id](); } finally { KRE.id = ''; } };
const svg = t => `<svg viewBox="2 2 316 176" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Obrázok: ${t.t}"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${emoObr(kresba(t))}</g></svg>`;
const scene = (t, cls = '') => `<div class="scene ${cls}">${svg(t)}</div>`;

/* Maskot: sovička Múdra (hi = máva, happy = teší sa, cheer = oslavuje, oops = ľutuje) */
/* Múdra 5.0, variant B „Objaviteľka“, od 16. 11. s milšou tvárou „Mláďa“ (bez bieleho kruhu v očiach, bucľatá, kučierka namiesto ostrého pierka),
   jantárový odraz a hviezdička v očiach, maska v tvare M, koralová šatka.
   mudra(vyraz, { extra, tien, m }) kreslí výraz: ahoj, stoji, radost, zvedava, povzbudenie, oslava, premysla.
   extra: doplnky okolo (iskry, lupa, srdce, hviezdičky, bubliny) presahujú rám, preto len tam, kde je okolo miesto.
   owl(m) ostáva pre starý kód: hi = ahoj, cheer = oslava, happy = radost, oops = povzbudenie. */
let mudraUid = 0;
const mStar4 = (x, y, r, fill = '#fff', extra = 'stroke="none"') => `<path d="M${x} ${y - r}C${x} ${y - r * .3} ${x + r * .3} ${y} ${x + r} ${y}C${x + r * .3} ${y} ${x} ${y + r * .3} ${x} ${y + r}C${x} ${y + r * .3} ${x - r * .3} ${y} ${x - r} ${y}C${x - r * .3} ${y} ${x} ${y - r * .3} ${x} ${y - r}Z" fill="${fill}" ${extra}/>`;
const mStar5 = (x, y, R, fill, sw = 3) => { let d = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? R * .46 : R, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${fill}" stroke-width="${sw}"/>`; };
/* ---------- Múdra „Mláďa“ (5.0.1, milšia tvár): bucľatá, veľké tmavé lesklé oči nižšie na tvári, kučierka, žiadna biela okolo zrenice ---------- */
const VYRAZY = {
  ahoj: { oci: 'otv', look: [1, 1], zobak: 'usmev', wl: 8, wr: 122 },
  stoji: { oci: 'otv', look: [1, 1], zobak: 'usmev', wl: 8, wr: 8 },
  radost: { oci: 'smiech', zobak: 'otv', wl: 52, wr: 52, extra: 'iskry' },
  zvedava: { oci: 'otv', look: [5, -3], zobak: 'maly', wl: 6, wr: 88, tilt: -5, extra: 'lupa' },
  povzbudenie: { oci: 'zmurk', look: [1, 1], zobak: 'usmev', wl: 8, wr: 126, extra: 'srdce' },
  oslava: { oci: 'hviezdy', zobak: 'otv', wl: 128, wr: 128, skok: 14, extra: 'trblietky' },
  premysla: { oci: 'otv', look: [-6, -5], zobak: 'maly', wl: -112, wlF: 1, wr: 6, tilt: 4, extra: 'bubliny' },
};
function mudraCasti(e, prepis) {
  const v = Object.assign({ look: [1, 1], tilt: 0, skok: 0 }, VYRAZY[e] || VYRAZY.ahoj, prepis);
  const V = 'var(--m1,#7A5AF8)', VD = 'var(--m2,#5536CC)', VL = '#A893FF', CR = '#FFF3D6', OR = '#FFA928', CO = '#FF6A4D', OKO = '#2A2356';
  /* sovie krídlo v pokoji (zložené pri tele): letky s oblými koncami, nad nimi rad krovok v tóne tela so svetlými bodkami,
     svetlá hrana zhora (rovnaké svetlo ako hlava) a tenké tmavé čiary medzi letkami. Rameno je v bode 0 0, krídlo visí dole. */
  const kridlo = `<path d="M6 -6C-12 -2-24 20-22 40Q-22 49-15 52Q-11 58-5 54Q0 58 4 51C12 34 14 14 6 -6Z" fill="${VD}"/>`
    + `<path d="M-15 52Q-16 40-14 30M-5 54Q-7 42-5 30M4 51Q4 40 4 29" fill="none" stroke-width="2" opacity=".45"/>`
    + `<path d="M6 -4C-8 -1-18 10-19 24Q-14 29-8 25Q-3 30 2 25Q7 28 10 21C12 11 11 3 6 -4Z" fill="${V}" stroke-width="3.2"/>`
    + `<path d="M3 -2C-8 1-15 10-17 19" fill="none" stroke="${VL}" stroke-width="3" opacity=".85"/>`
    + `<g fill="${CR}" stroke="none" opacity=".75"><circle cx="-9" cy="14" r="1.8"/><circle cx="-1" cy="10" r="1.6"/><circle cx="3" cy="17" r="1.5"/></g>`;
  /* letové krídlo (obrázky letu): rameno s krovkami a ruka s piatimi letkami, ktorá sa v zápästí ohýba o uhol o
     (pri ťahu dole letky zaostávajú hore, pri ťahu hore sa krídlo prihne k telu). Ruka je pod krovkami. */
  const letka = (o = 0) => `<g transform="rotate(${o} -6 30)"><path d="M-25 22C-31 40-31 56-26 66Q-22 75-15 68Q-12 78-5 70Q-1 78 4 68Q9 74 11 62Q15 60 13 50C14 40 12 32 10 24Z" fill="${VD}"/>`
      + `<path d="M-21 64Q-24 48-21 34M-10 68Q-11 52-9 34M0 68Q1 52 0 34" fill="none" stroke="${VL}" stroke-width="2.2" opacity=".55"/>`
      + `<path d="M-18 70Q-20 52-17 36M-7 72Q-7 54-5 36M3 69Q5 54 4 36" fill="none" stroke-width="1.6" opacity=".3"/></g>`
    + `<path d="M8 -8C-10 -6-24 10-27 32Q-21 40-15 35Q-9 42-3 36Q3 42 8 36Q14 38 13 30C16 18 15 4 8 -8Z" fill="${VD}"/>`
    + `<path d="M-15 35Q-14 26-10 18M-3 36Q-2 27 1 18" fill="none" stroke-width="2" opacity=".4"/>`
    + `<path d="M8 -6C-6 -4-18 8-21 21Q-15 26-9 21Q-4 27 1 21Q6 25 10 18C12 9 11 1 8 -6Z" fill="${V}" stroke-width="3.2"/>`
    + `<path d="M5 -4C-6 -2-14 6-18 15" fill="none" stroke="${VL}" stroke-width="3" opacity=".85"/>`
    + `<g fill="${CR}" stroke="none" opacity=".75"><circle cx="-10" cy="12" r="1.8"/><circle cx="-2" cy="8" r="1.6"/><circle cx="3" cy="14" r="1.5"/><circle cx="-7" cy="27" r="1.4"/></g>`;
  /* zdvihnuté krídlo (uhol nad 90) vychádza spoza hlavy, aby nezakrylo tvár */
  const wL = v.let ? `<g transform="translate(60 142) rotate(${v.wl}) scale(1.36)"><g class="ow-wl">${letka(v.ohyb)}</g></g>` : v.wl > 90 ? `<g transform="translate(46 140) rotate(${v.wl}) scale(1.12)"><g class="ow-wl">${kridlo}</g></g>` : `<g transform="translate(56 150) rotate(${v.wl})"><g class="ow-wl">${kridlo}</g></g>`;
  const wR = v.let ? `<g transform="translate(140 142) scale(-1 1) rotate(${v.wr}) scale(1.36)"><g class="ow-wr">${letka(v.ohyb)}</g></g>` : v.wr > 90 ? `<g transform="translate(154 140) scale(-1 1) rotate(${v.wr}) scale(1.12)"><g class="ow-wr">${kridlo}</g></g>` : `<g transform="translate(144 150) scale(-1 1) rotate(${v.wr})"><g class="ow-wr">${kridlo}</g></g>`;
  /* oko: tmavý ovál bez bieleho kruhu, hviezdičkový odlesk a jantárový odraz dole; pohľad posúva celé oko (.ow-blink).
     .mz-zavrete je zavreté oko (oblúčik) pre spánok, inak skryté. */
  const oko = (cx, s) => {
    const cy = 94, typ = v.oci === 'zmurk' ? (s > 0 ? 'smiech' : 'otv') : v.oci;
    if (typ === 'smiech') return `<g class="mz-oko mz-smiech"><path d="M${cx - 13} ${cy + 6}Q${cx} ${cy - 17} ${cx + 13} ${cy + 6}" fill="none" stroke-width="6"/></g>`;
    if (typ === 'hviezdy') return `<g class="mz-oko mz-hviezdy">${mStar5(cx, cy + 1, 14, '#FFC533', 3.5)}</g>`;
    const px = cx + v.look[0] * .6, py = cy + v.look[1] * .5, id = 'mo' + (++mudraUid);
    return `<g class="mz-oko mz-otv"><g class="ow-blink"><clipPath id="${id}"><ellipse cx="${px}" cy="${py}" rx="14" ry="16.5"/></clipPath><ellipse cx="${px}" cy="${py}" rx="14" ry="16.5" fill="${OKO}" stroke="none"/>`
      + `<ellipse clip-path="url(#${id})" cx="${px}" cy="${py + 10.2}" rx="7" ry="3.6" fill="#FFC533" stroke="none" opacity=".95"/>${mStar4(px + 4.5, py - 6, 6.7)}<circle cx="${px - 5.6}" cy="${py + 3.3}" r="2.2" fill="#fff" stroke="none"/></g></g>`
      + `<path class="mz-zavrete" d="M${cx - 13} ${cy - 2}Q${cx} ${cy + 12} ${cx + 13} ${cy - 2}" fill="none" stroke-width="5.5" opacity="0"/>`;
  };
  const zobak = `<g transform="translate(100 108) scale(1.12) translate(-100 -106)">${v.zobak === 'otv'
    ? `<path d="M92 104Q100 126 108 104Z" fill="#D5432B"/><path d="M89 100Q100 93 111 100Q107 107 100 108Q93 107 89 100Z" fill="${OR}"/>`
    : v.zobak === 'maly' ? `<path d="M93 102Q100 97 107 102Q106 109 100 111Q94 109 93 102Z" fill="${OR}"/>`
    : `<path d="M91 101Q100 95 109 101Q107 110 100 113Q93 110 91 101Z" fill="${OR}"/>`}</g>`;
  const hlava = `<g class="mz-hlava"><g transform="rotate(${v.tilt} 100 134)">
    <path d="M48 52C38 44 34 32 38 24Q42 20 48 24C56 30 62 36 68 44Z" fill="${VD}"/>
    <path class="mz-pierko" d="M124 38C130 22 146 12 162 14C174 16 180 26 176 34Q173 38 169 34C165 28 158 26 152 29C145 32 140 38 136 44Z" fill="${VD}"/>
    <path d="M100 28C152 28 182 58 182 96C182 130 150 146 100 146C50 146 18 130 18 96C18 58 48 28 100 28Z" fill="${V}"/>
    <path d="M42 72C48 56 62 46 80 41" fill="none" stroke="${VL}" stroke-width="6"/>
    <path d="M100 76C110 58 152 54 158 80C165 106 146 128 122 126C112 125 105 120 100 113C95 120 88 125 78 126C54 128 35 106 42 80C48 54 90 58 100 76Z" fill="${CR}"/>
    <ellipse cx="57" cy="112" rx="12" ry="8" fill="#FF8FA3" stroke="none" opacity=".75"/><ellipse cx="143" cy="112" rx="12" ry="8" fill="#FF8FA3" stroke="none" opacity=".75"/>
    ${oko(76, 1)}${oko(124, -1)}<g class="mz-zob">${zobak}</g></g></g>`;
  const telo = `<path d="M100 120C146 120 160 152 158 178C156 202 132 208 100 208C68 208 44 202 42 178C40 152 54 120 100 120Z" fill="${V}"/>
    <path d="M100 150C124 150 134 166 132 182C130 197 117 202 100 202C83 202 70 197 68 182C66 166 76 150 100 150Z" fill="${CR}"/>
    <path d="M90 178q5 5 10 0q5 5 10 0" fill="none" stroke-width="3"/>
    <ellipse cx="80" cy="207" rx="15" ry="8" fill="${OR}"/><ellipse cx="120" cy="207" rx="15" ry="8" fill="${OR}"/>
    <g class="mz-pazury" display="none"><path d="M67 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M69.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/><path d="M76 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M78.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/><path d="M85 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M87.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/><path d="M107 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M109.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/><path d="M116 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M118.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/><path d="M125 207c-1 6 1 11 4 13c3-2 5-7 4-13z" fill="${OR}" stroke-width="3.5"/><path d="M127.5 218.5q1.5 3 3 0" fill="none" stroke-width="3"/></g>
    <g transform="translate(0 4)"><path d="M54 134C80 152 120 152 146 134L147 149C122 166 78 166 53 149Z" fill="${CO}"/><path class="mz-satka" d="M126 156l13 20l-15-5zM122 157l-3 21l-9-12z" fill="${CO}"/><circle cx="125" cy="155" r="6.5" fill="${CO}"/></g>`;
  const X = {
    iskry: mStar4(2, 44, 11, '#FFC533', 'stroke-width="3.5"') + mStar4(200, 26, 9, '#FFC533', 'stroke-width="3.5"') + mStar4(214, 122, 7, '#fff', 'stroke-width="3"') + mStar4(-16, 118, 6, '#fff', 'stroke-width="3"'),
    lupa: `<path d="M207 112L204 144" stroke-width="11"/><path d="M207 113L204 143" stroke="#FFA928" stroke-width="5"/><circle cx="208" cy="92" r="20" fill="#D5EDFF" fill-opacity=".9" stroke-width="5.5"/><path d="M198 88c2-5 6-8 11-9" fill="none" stroke="#fff" stroke-width="4"/>`,
    srdce: `<path transform="translate(180 20) scale(1.550)" d="M12 20.500C7 17 3.5 13.8 3.5 9.800A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 8.5 1.800c0 4-3.5 7.2-8.5 10.700z" fill="#FF6A4D" stroke-width="2.6"/>`,
    trblietky: mStar4(-6, 30, 12, '#FFC533', 'stroke-width="3.5"') + mStar4(206, 18, 10, '#FFC533', 'stroke-width="3.5"') + mStar4(100, -18, 8, '#FFE9A6', 'stroke-width="3"') + mStar4(222, 112, 7, '#fff', 'stroke-width="3"') + mStar4(-20, 124, 6, '#fff', 'stroke-width="3"') + `<circle cx="34" cy="2" r="3.5" fill="#FFC533" stroke-width="2.5"/><circle cx="176" cy="-6" r="3" fill="#fff" stroke-width="2.5"/>`,
    bubliny: `<circle cx="164" cy="20" r="5" fill="#fff" stroke-width="3"/><circle cx="180" cy="4" r="8" fill="#fff" stroke-width="3.5"/><circle cx="206" cy="-8" r="13" fill="#fff" stroke-width="4"/>`,
  };
  return { v, wL, wR, hlava, telo, extra: X[v.extra] || '', lupa: v.extra === 'lupa' };
}
function mudra(e = 'ahoj', o = {}) {
  if (!VYRAZY[e]) e = 'ahoj';
  // o.krid: obe krídla v jednom uhle, alebo [uhol, ohyb v zápästí] (obrázky letu, 20b-dizajn.js), bez doplnkov
  const kr = o.krid == null ? null : [].concat(o.krid), c = mudraCasti(e, kr && { wl: kr[0], wr: kr[0], ohyb: kr[1] || 0, wlF: 0, wrF: 0, let: 1 }), v = c.v, ex = o.extra && c.extra ? `<g class="mz-extra">${c.extra}</g>` : '';
  /* vrstvy mz-* (celá, hlava, oko, zobák, pierko, šatka, doplnky) a data-x, data-t hýbe styly/59-mudra.css a kod/24-mudra.js */
  return `<svg class="owl mudra" data-m="${o.m || MUDRA_STARE[e] || e}" data-v="${e}"${o.extra ? ' data-x="1"' : ''}${o.tien ? ' data-t="1"' : ''} viewBox="8 -2 184 222" aria-hidden="true">${o.tien ? `<ellipse cx="100" cy="214" rx="${52 - v.skok}" ry="6" fill="#2A2356" opacity=".14"/>` : ''}<g stroke="var(--mink,#2A2356)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 ${-v.skok})"><g class="mz-cele">${c.telo}${v.let ? c.wL + c.wR : ''}${v.let ? '' : v.wlF ? '' : c.wL}${v.let || v.wrF ? '' : c.wR}${c.lupa ? ex : ''}${c.hlava}${v.wlF ? c.wL : ''}${v.wrF ? c.wR : ''}${c.lupa ? '' : ex}</g></g></svg>`;
}
const MUDRA_NOVE = { hi: 'ahoj', cheer: 'oslava', happy: 'radost', oops: 'povzbudenie' }, MUDRA_STARE = { ahoj: 'hi', oslava: 'cheer', radost: 'happy', povzbudenie: 'oops' };
function owl(m = 'hi') { return mudra(MUDRA_NOVE[m] || m, { m }); }
/* Ikona appky 5.0: Múdra nad zemeguľou so žltými lúčmi (rám 120). okraj: voľné miesto dookola pre maskovateľnú ikonu (Android ju oreže). */
const mLuce = (cx, cy, R, n, f1, f2, od = 0, po = 360) => { let t = ''; const k = (po - od) / n; for (let i = 0; i < n; i++) { const a = (od + i * k) * Math.PI / 180, b = (od + (i + 1) * k) * Math.PI / 180; t += `<path d="M${cx} ${cy}L${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}L${(cx + R * Math.cos(b)).toFixed(1)} ${(cy + R * Math.sin(b)).toFixed(1)}Z" fill="${i % 2 ? f1 : f2}" stroke="none"/>`; } return t; };
function ikonaAppky(okraj = 0) {
  const c = mudraCasti('stoji'), m = 1 - 2 * okraj;
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FFC533"/>${mLuce(60, 72, 130, 16, '#FFC533', '#FFD768')}<g transform="translate(${60 * (1 - m)} ${60 * (1 - m)}) scale(${m})"><circle cx="60" cy="158" r="74" fill="#52B6FF" stroke="#2A2356" stroke-width="3.5"/><path d="M14 104c8-6 20-6 26 0 4 5-2 10-8 12s-10 8-18 6z" fill="#5BC56B"/><path d="M78 100c8-4 20-2 28 4v16H82c-6-6-8-14-4-20z" fill="#5BC56B"/><g stroke="#2A2356" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(11 13) scale(.49)">${c.hlava}</g></g></svg>`;
}
const STAR = (f = '#FFC533') => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${f}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* Postavička dieťaťa: skladá sa z dielov, ktoré si dieťa vyberie (rám 120 × 130) */
const AV = {
  vlasy: ['kratke', 'jezko', 'kucery', 'mikado', 'dlhe', 'copiky', 'chvost', 'ziadne', 'irokez', 'drdol', 'ofina', 'dvadrdoly', 'vlny', 'afro'],
  farbaVlasov: ['#2B2240', '#6B4226', '#B5713C', '#F2C14E', '#E0623A', '#FF6FA8', '#4C7DFF', '#B36BFF', '#2FBF71', '#C9CCD8', '#16BFAE'],
  koza: ['#FFE0C7', '#F6C9A0', '#E0A87A', '#B97A50', '#8A5634'],
  oci: ['bodky', 'velke', 'vesele', 'mrk'],
  usta: ['usmev', 'smiech', 'jazyk'],
  okuliare: ['ziadne', 'okruhle', 'hranate', 'srdiecka', 'slnecne', 'hviezdy', 'potapac', 'kocicie', 'monokel', 'lyziarske', 'robot', 'karneval'],
  tricko: ['#FF5A5F', '#FF9F1C', '#FFD23F', '#2FBF71', '#16BFAE', '#4C7DFF', '#7C6CFF', '#FF6FA8', '#FFFFFF', '#2B2240', '#8FD3FF', '#C9A0FF'],
  vzor: ['ziadny', 'pruhy', 'hviezda', 'srdce', 'blesk', 'duha', 'motylik', 'jahoda', 'kravata', 'futbal', 'sal', 'nahrdelnik', 'medaila', 'raketa', 'sova', 'planeta'],
  doplnok: ['ziadny', 'siltovka', 'ciapka', 'masla', 'kvietok', 'sluchadla', 'pirat', 'korunka', 'cylinder', 'carodej', 'zajacie', 'macacie', 'kovboj', 'veniec', 'tiara', 'viking', 'svatozar', 'cisarska', 'oslava', 'kuchar', 'roh'],
  zvieratko: ['ziadne', 'macka', 'psik', 'sovicka', 'dino', 'jednorozec', 'zajko', 'tucniak', 'liska', 'drak', 'fenix', 'panda'],
  kuzlo: ['ziadne', 'iskry', 'motyl', 'aura', 'anjel', 'drakie', 'duha', 'srdcia'],
  pozadie: ['#D6E6FF', '#FFE1E8', '#D9F8E6', '#FFF0B3', '#EBDDFF', '#FFE3C7', '#C8F1F6'],
};
const AV_KAT = [['vlasy', 'Účes'], ['farbaVlasov', 'Farba vlasov'], ['koza', 'Pleť'], ['oci', 'Oči'], ['usta', 'Úsmev'],
  ['okuliare', 'Okuliare'], ['tricko', 'Tričko'], ['vzor', 'Na tričko'], ['doplnok', 'Doplnok'], ['zvieratko', 'Zvieratko'], ['kuzlo', 'Kúzlo'], ['pozadie', 'Pozadie']];
const AV_FARBY = ['farbaVlasov', 'koza', 'tricko', 'pozadie'];
const AV_ZAKLAD = { zvieratko: 'ziadne', kuzlo: 'ziadne' }; // diely, ktoré staršie postavičky ešte nemali

// Odmeny: koľko bodov treba, aby sa diel odomkol (ostatné sú zadarmo)
const ODOMKNI = {
  'zvieratko:macka': 60, 'farbaVlasov:#FF6FA8': 90, 'farbaVlasov:#4C7DFF': 90, 'okuliare:srdiecka': 120, 'zvieratko:psik': 150,
  'vzor:blesk': 180, 'doplnok:sluchadla': 230, 'farbaVlasov:#B36BFF': 270, 'farbaVlasov:#2FBF71': 270, 'okuliare:slnecne': 300,
  'zvieratko:sovicka': 360, 'vzor:duha': 420, 'doplnok:pirat': 480, 'okuliare:hviezdy': 540, 'doplnok:korunka': 630,
  'zvieratko:dino': 750, 'okuliare:potapac': 840, 'doplnok:cylinder': 960, 'doplnok:carodej': 1140, 'zvieratko:jednorozec': 1350,
  'farbaVlasov:#C9CCD8': 680, 'farbaVlasov:#16BFAE': 720, 'tricko:#2B2240': 110, 'tricko:#8FD3FF': 140, 'tricko:#C9A0FF': 170,
  'vlasy:irokez': 200, 'vlasy:drdol': 240, 'vlasy:ofina': 320, 'vlasy:dvadrdoly': 380, 'vlasy:vlny': 460, 'vlasy:afro': 580,
  'vzor:motylik': 130, 'vzor:jahoda': 200, 'vzor:kravata': 250, 'vzor:futbal': 290, 'vzor:sal': 340, 'vzor:nahrdelnik': 440, 'vzor:medaila': 520, 'vzor:raketa': 600,
  'okuliare:kocicie': 260, 'okuliare:monokel': 400, 'okuliare:lyziarske': 650, 'okuliare:robot': 900,
  'doplnok:zajacie': 160, 'doplnok:macacie': 210, 'doplnok:kovboj': 350, 'doplnok:veniec': 410, 'doplnok:tiara': 700, 'doplnok:viking': 800,
  'zvieratko:zajko': 310, 'zvieratko:tucniak': 490, 'zvieratko:liska': 870,
  // mýtické veci
  'kuzlo:iskry': 1600, 'kuzlo:motyl': 2000, 'doplnok:svatozar': 2400, 'zvieratko:drak': 2800, 'kuzlo:aura': 3200,
  'kuzlo:anjel': 3600, 'zvieratko:fenix': 4000, 'kuzlo:drakie': 4500, 'doplnok:cisarska': 5000, 'kuzlo:duha': 5000,
  // verzia 2.6
  'doplnok:oslava': 190, 'doplnok:kuchar': 270, 'vzor:sova': 330, 'okuliare:karneval': 470, 'vzor:planeta': 560, 'doplnok:roh': 760, 'zvieratko:panda': 1050, 'kuzlo:srdcia': 2200,
};
// názvy odmien vo vete „Odomkneš …“
const NAZVY_ODMIEN = {
  'zvieratko:macka': 'mačičku', 'farbaVlasov:#FF6FA8': 'ružové vlasy', 'farbaVlasov:#4C7DFF': 'modré vlasy', 'okuliare:srdiecka': 'srdiečkové okuliare',
  'zvieratko:psik': 'psíka', 'vzor:blesk': 'blesk na tričko', 'doplnok:sluchadla': 'slúchadlá', 'farbaVlasov:#B36BFF': 'fialové vlasy',
  'farbaVlasov:#2FBF71': 'zelené vlasy', 'okuliare:slnecne': 'slnečné okuliare', 'zvieratko:sovicka': 'sovičku', 'vzor:duha': 'dúhu na tričko',
  'doplnok:pirat': 'pirátsku šatku', 'okuliare:hviezdy': 'hviezdne okuliare', 'doplnok:korunka': 'korunku', 'zvieratko:dino': 'dinosauríka',
  'okuliare:potapac': 'potápačské okuliare', 'doplnok:cylinder': 'cylinder', 'doplnok:carodej': 'čarodejnícky klobúk', 'zvieratko:jednorozec': 'jednorožca',
  'farbaVlasov:#C9CCD8': 'strieborné vlasy', 'farbaVlasov:#16BFAE': 'tyrkysové vlasy', 'tricko:#2B2240': 'čierne tričko', 'tricko:#8FD3FF': 'blankytné tričko',
  'tricko:#C9A0FF': 'levanduľové tričko', 'vlasy:irokez': 'číro', 'vlasy:drdol': 'drdol', 'vlasy:ofina': 'účes s ofinou', 'vlasy:dvadrdoly': 'dva drdoly',
  'vlasy:vlny': 'vlnité vlasy', 'vlasy:afro': 'afro účes', 'vzor:motylik': 'motýlik', 'vzor:jahoda': 'jahodu na tričko', 'vzor:kravata': 'kravatu',
  'vzor:futbal': 'loptu na tričko', 'vzor:sal': 'šál', 'vzor:nahrdelnik': 'náhrdelník', 'vzor:medaila': 'medailu', 'vzor:raketa': 'raketu na tričko',
  'okuliare:kocicie': 'mačacie okuliare', 'okuliare:monokel': 'monokel', 'okuliare:lyziarske': 'lyžiarske okuliare', 'okuliare:robot': 'robotí priezor',
  'doplnok:zajacie': 'zajačie uši', 'doplnok:macacie': 'mačacie uši', 'doplnok:kovboj': 'kovbojský klobúk', 'doplnok:veniec': 'kvetinový veniec',
  'doplnok:tiara': 'tiaru', 'doplnok:viking': 'vikingskú prilbu', 'zvieratko:zajko': 'zajka', 'zvieratko:tucniak': 'tučniaka', 'zvieratko:liska': 'líšku',
  'kuzlo:iskry': 'čarovné iskry', 'kuzlo:motyl': 'motýlie krídla', 'doplnok:svatozar': 'svätožiaru', 'zvieratko:drak': 'dráčika', 'kuzlo:aura': 'zlatú žiaru',
  'kuzlo:anjel': 'anjelské krídla', 'zvieratko:fenix': 'fénixa', 'kuzlo:drakie': 'dračie krídla', 'doplnok:cisarska': 'cisársku korunu', 'kuzlo:duha': 'dúhovú žiaru',
  'doplnok:oslava': 'čiapku na oslavu', 'doplnok:kuchar': 'kuchársku čiapku', 'vzor:sova': 'sovičku na tričko', 'okuliare:karneval': 'karnevalovú masku',
  'vzor:planeta': 'planétu na tričko', 'doplnok:roh': 'jednorožcový roh', 'zvieratko:panda': 'pandu', 'kuzlo:srdcia': 'lietajúce srdiečka',
};
const cenaDielu = (k, v) => ODOMKNI[k + ':' + v] || 0;
const odomknute = (k, v, body) => cenaDielu(k, v) <= (body || 0);
const ODMENY = Object.entries(ODOMKNI).sort((a, b) => a[1] - b[1]).map(([kluc, cena]) => { const [k, v] = kluc.split(':'); return { kluc, k, v, cena }; });

// náhodná postavička: len z odomknutých dielov; okuliare, doplnok a zvieratko len niekedy
const nahodnyAvatar = (body = 0) => Object.fromEntries(Object.entries(AV).map(([k, v]) => {
  const moze = v.filter(x => odomknute(k, x, body));
  if (['okuliare', 'doplnok', 'zvieratko', 'kuzlo'].includes(k) && Math.random() < .55) return [k, v[0]];
  return [k, moze[Math.floor(Math.random() * moze.length)]];
}));

// farba z cudzieho dokumentu (priateľ, žiadosť) sa nikdy nevloží do SVG bez kontroly: len #RRGGBB, inak bezpečná náhrada
const farbaOk = (f, nahrada) => (typeof f === 'string' && /^#[0-9A-Fa-f]{6}$/.test(f) ? f : nahrada);
function postavicka(a, kruh = false) {
  a = a || {};
  const fv = farbaOk(a.farbaVlasov, '#6B4226'), k = farbaOk(a.koza, '#F6C9A0'), tr = farbaOk(a.tricko, '#4C7DFF'), poz = farbaOk(a.pozadie, '#D6E6FF');
  const kucery = (() => { const c = [0, 1, 2, 3, 4, 5, 6].map(i => { const u = Math.PI * (1.08 + i * .14); return `<circle cx="${(60 + Math.cos(u) * 30).toFixed(1)}" cy="${(58 + Math.sin(u) * 30).toFixed(1)}" r="12"/>`; }).join(''); return `<g fill="${fv}">${c}</g><g fill="${fv}" stroke="none">${c}</g>`; })();
  const vzadu = {
    dlhe: `<path d="M27 66 Q22 26 60 25 Q98 26 93 66 L96 110 Q85 106 84 94 L83 70 L37 70 L36 94 Q35 106 24 110Z" fill="${fv}"/>`,
    mikado: `<path d="M27 70 Q22 26 60 25 Q98 26 93 70 Q94 86 85 88 L35 88 Q26 86 27 70Z" fill="${fv}"/>`,
    copiky: `<ellipse cx="23" cy="72" rx="11" ry="15" fill="${fv}"/><ellipse cx="97" cy="72" rx="11" ry="15" fill="${fv}"/><rect x="27" y="62" width="7" height="9" rx="3" fill="#FF6FA8"/><rect x="86" y="62" width="7" height="9" rx="3" fill="#FF6FA8"/>`,
    chvost: `<path d="M84 40 Q114 40 108 90 Q103 72 88 62Z" fill="${fv}"/><circle cx="88" cy="42" r="5" fill="#FF6FA8"/>`,
    kucery: `<g>${kucery}</g>`,
    drdol: `<circle cx="60" cy="24" r="13" fill="${fv}"/>`,
    dvadrdoly: `<circle cx="33" cy="34" r="12" fill="${fv}"/><circle cx="87" cy="34" r="12" fill="${fv}"/>`,
    vlny: `<path d="M27 66 Q22 26 60 25 Q98 26 93 66 Q100 76 94 86 Q100 96 92 108 Q84 100 84 90 L83 70 L37 70 L36 90 Q36 100 28 108 Q20 96 26 86 Q20 76 27 66Z" fill="${fv}"/>`,
    afro: `<circle cx="60" cy="54" r="42" fill="${fv}"/>`,
    ofina: `<path d="M27 70 Q22 26 60 25 Q98 26 93 70 L94 90 Q86 92 84 86 L36 86 Q34 92 26 90Z" fill="${fv}"/>`,
  }[a.vlasy] || '';
  const vpredu = {
    kratke: `<path d="M30 62 Q26 29 60 29 Q94 29 90 62 Q86 46 72 44 Q60 50 48 44 Q34 46 30 62Z" fill="${fv}"/>`,
    jezko: `<path d="M30 60 L29 41 L40 46 L41 29 L52 39 L60 24 L68 39 L79 29 L80 46 L91 41 L90 60 Q84 46 60 46 Q36 46 30 60Z" fill="${fv}"/>`,
    kucery: `<path d="M31 58 Q34 40 60 38 Q86 40 89 58 Q78 48 60 50 Q42 48 31 58Z" fill="${fv}"/>`,
    mikado: `<path d="M29 60 Q28 28 60 28 Q92 28 91 60 Q76 50 60 52 Q44 50 29 60Z" fill="${fv}"/>`,
    dlhe: `<path d="M30 62 Q29 29 60 29 Q91 29 90 62 Q82 42 64 41 Q56 54 30 62Z" fill="${fv}"/>`,
    copiky: `<path d="M30 60 Q27 29 60 29 Q93 29 90 60 Q76 48 60 50 Q44 48 30 60Z" fill="${fv}"/><path d="M60 30 V44" stroke-width="2.5"/>`,
    chvost: `<path d="M30 62 Q27 29 60 29 Q93 29 90 58 Q72 50 56 42 Q48 54 30 62Z" fill="${fv}"/>`,
    ziadne: `<path d="M57 34 q3 -9 10 -4" fill="none" stroke-width="3"/>`,
    irokez: `<path d="M50 41 L51 20 L57 30 L60 11 L63 30 L69 20 L70 41 Q60 36 50 41Z" fill="${fv}"/>`,
    drdol: `<path d="M30 60 Q27 29 60 29 Q93 29 90 60 Q78 44 60 44 Q42 44 30 60Z" fill="${fv}"/><rect x="52" y="32" width="16" height="6" rx="3" fill="#FF6FA8"/>`,
    dvadrdoly: `<path d="M30 60 Q27 29 60 29 Q93 29 90 60 Q78 44 60 44 Q42 44 30 60Z" fill="${fv}"/><path d="M60 30 V44" stroke-width="2.5"/>`,
    vlny: `<path d="M30 62 Q29 29 60 29 Q91 29 90 62 Q82 42 64 41 Q56 54 30 62Z" fill="${fv}"/>`,
    afro: `<path d="M31 56 Q34 38 60 36 Q86 38 89 56 Q76 46 60 48 Q44 46 31 56Z" fill="${fv}"/>`,
    ofina: `<path d="M29 62 Q27 28 60 28 Q93 28 91 62 L89 50 Q60 55 31 50Z" fill="${fv}"/>`,
  }[a.vlasy] || '';
  const oci = {
    bodky: `<g class="blink"><circle cx="49" cy="64" r="3.4" fill="${INK}" stroke="none"/><circle cx="71" cy="64" r="3.4" fill="${INK}" stroke="none"/></g>`,
    velke: `<circle cx="49" cy="63" r="7" fill="#fff" stroke-width="2.5"/><circle cx="71" cy="63" r="7" fill="#fff" stroke-width="2.5"/><g class="blink"><circle cx="50" cy="64" r="4" fill="${INK}" stroke="none"/><circle cx="72" cy="64" r="4" fill="${INK}" stroke="none"/></g><circle cx="51.5" cy="62" r="1.5" fill="#fff" stroke="none"/><circle cx="73.5" cy="62" r="1.5" fill="#fff" stroke="none"/>`,
    vesele: `<path d="M44 66 q5 -7 10 0 M66 66 q5 -7 10 0" fill="none" stroke-width="3"/>`,
    mrk: `<g class="blink"><circle cx="49" cy="64" r="3.4" fill="${INK}" stroke="none"/></g><path d="M66 65 q5 -5 10 0" fill="none" stroke-width="3"/>`,
  }[a.oci] || '';
  const usta = {
    usmev: `<path d="M52 77 q8 8 16 0" fill="none" stroke-width="3"/>`,
    smiech: `<path d="M50 75 H70 Q69 88 60 88 Q51 88 50 75Z" fill="#C2453A" stroke-width="2.5"/><path d="M54 84 q6 -5 12 0 q-6 4 -12 0Z" fill="#FF8FB1" stroke="none"/>`,
    jazyk: `<path d="M52 76 q8 8 16 0" fill="none" stroke-width="3"/><path d="M60 80 q1 7 6 6 q3 -2 1 -8" fill="#FF8FB1" stroke-width="2"/>`,
  }[a.usta] || '';
  const sklo = 'rgb(255 255 255 / .35)';
  const okuliare = {
    okruhle: `<circle cx="49" cy="64" r="9" fill="${sklo}"/><circle cx="71" cy="64" r="9" fill="${sklo}"/><path d="M58 64 H62 M40 62 L32 60 M80 62 L88 60" fill="none"/>`,
    hranate: `<rect x="39" y="56" width="19" height="15" rx="4" fill="${sklo}"/><rect x="62" y="56" width="19" height="15" rx="4" fill="${sklo}"/><path d="M58 63 H62 M39 61 L32 59 M81 61 L88 59" fill="none"/>`,
    slnecne: `<path d="M38 57 H58 Q58 72 48 72 Q38 72 38 57Z M62 57 H82 Q82 72 72 72 Q62 72 62 57Z" fill="${INK}"/><path d="M42 61 l5 -2 M66 61 l5 -2" stroke="#fff" stroke-width="2"/><path d="M58 59 H62 M38 58 L32 57 M82 58 L88 57" fill="none"/>`,
    srdiecka: `<path d="M49 73 C38 66 38 56 44 56 C47 56 49 58 49 60 C49 58 51 56 54 56 C60 56 60 66 49 73Z M71 73 C60 66 60 56 66 56 C69 56 71 58 71 60 C71 58 73 56 76 56 C82 56 82 66 71 73Z" fill="#FF6FA8"/><path d="M57 62 H63 M40 60 L32 59 M80 60 L88 59" fill="none"/>`,
    hviezdy: `<path d="M49 54 L52 61 L59 62 L54 67 L55 74 L49 70 L43 74 L44 67 L39 62 L46 61Z M71 54 L74 61 L81 62 L76 67 L77 74 L71 70 L65 74 L66 67 L61 62 L68 61Z" fill="#FFD23F"/><path d="M59 63 H61 M39 62 L32 60 M81 62 L88 60" fill="none"/>`,
    potapac: `<path d="M88 54 V30 q0 -7 7 -7" fill="none" stroke-width="8"/><path d="M88 54 V30 q0 -7 7 -7" fill="none" stroke="#FF9F1C" stroke-width="4"/><path d="M30 63 H90" stroke-width="5"/><rect x="36" y="53" width="48" height="21" rx="10" fill="rgb(143 211 255 / .6)"/><path d="M60 53 V74" stroke-width="2.5"/><path d="M41 58 l6 -2" stroke="#fff" stroke-width="2"/>`,
    kocicie: `<path d="M38 58 Q48 54 58 58 Q57 71 48 71 Q39 71 38 58Z M62 58 Q72 54 82 58 Q81 71 72 71 Q63 71 62 58Z" fill="${sklo}"/><path d="M38 58 L33 52 M82 58 L87 52" stroke="#FF6FA8" stroke-width="4"/><path d="M58 61 H62 M38 60 L32 59 M82 60 L88 59" fill="none"/>`,
    monokel: `<circle cx="71" cy="64" r="9" fill="${sklo}" stroke="#FFC233" stroke-width="3"/><path d="M79 70 Q88 84 82 100" fill="none" stroke="#FFC233" stroke-width="2"/>`,
    lyziarske: `<path d="M28 63 H92" stroke-width="7"/><path d="M28 63 H92" stroke="#FF5A5F" stroke-width="3"/><rect x="36" y="54" width="48" height="20" rx="10" fill="#FFB020"/><path d="M42 60 l9 -2.5" stroke="#fff" stroke-width="2.5"/>`,
    karneval: `<path fill-rule="evenodd" d="M33 60 Q46 50 60 58 Q74 50 87 60 Q90 75 75 75 Q66 75 60 68 Q54 75 45 75 Q30 75 33 60Z M42 64 a7 4.5 0 1 0 14 0 a7 4.5 0 1 0 -14 0Z M64 64 a7 4.5 0 1 0 14 0 a7 4.5 0 1 0 -14 0Z" fill="#B36BFF"/><path d="M86 59 Q99 45 94 33 Q90 45 83 53" fill="#FF6FA8" stroke-width="2.5"/><circle cx="37" cy="62" r="1.8" fill="#FFD23F" stroke="none"/><circle cx="60" cy="62" r="1.8" fill="#FFD23F" stroke="none"/><circle cx="83" cy="64" r="1.8" fill="#FFD23F" stroke="none"/>`,
    robot: `<rect x="31" y="55" width="58" height="17" rx="8" fill="${INK}"/><rect x="37" y="60" width="46" height="6" rx="3" fill="#FF5A5F" stroke="none" class="beam"/>`,
  }[a.okuliare] || '';
  const vzor = {
    pruhy: `<path d="M20 112 H100 M17 122 H103" stroke="rgb(255 255 255 / .75)" stroke-width="5"/>`,
    hviezda: `<path d="M60 104 L63.5 111 L71 112 L65.5 117 L67 125 L60 121 L53 125 L54.5 117 L49 112 L56.5 111Z" fill="#FFD23F" stroke-width="2.5"/>`,
    srdce: `<path d="M60 126 C47 118 48 106 55 106 C58 106 60 109 60 111 C60 109 62 106 65 106 C72 106 73 118 60 126Z" fill="#FF5A5F" stroke-width="2.5"/>`,
    blesk: `<path d="M63 103 L52 117 H60 L56 128 L69 112 H61Z" fill="#FFD23F" stroke-width="2.5"/>`,
    duha: ['#FF5A5F', '#FFD23F', '#2FBF71', '#4C7DFF'].map((c, i) => `<path d="M${42 + i * 4} 128 A${18 - i * 4} ${18 - i * 4} 0 0 1 ${78 - i * 4} 128" fill="none" stroke="${c}" stroke-width="4"/>`).join(''),
    motylik: `<path d="M60 102 L48 95 V109Z M60 102 L72 95 V109Z" fill="#FF5A5F" stroke-width="2.5"/><circle cx="60" cy="102" r="3.5" fill="#FF5A5F" stroke-width="2.5"/>`,
    jahoda: `<path d="M60 127 Q49 119 51 110 Q60 106 69 110 Q71 119 60 127Z" fill="#FF5A5F" stroke-width="2.5"/><path d="M54 109 l6 -5 6 5 -6 2z" fill="#2FBF71" stroke-width="2"/><path d="M56 115 h.1 M64 115 h.1 M60 120 h.1" stroke="#FFF3B0" stroke-width="2.5"/>`,
    kravata: `<path d="M56 99 H64 L62 105 L66 123 L60 130 L54 123 L58 105Z" fill="#4C7DFF" stroke-width="2.5"/>`,
    futbal: `<circle cx="60" cy="116" r="9" fill="#fff" stroke-width="2.5"/><path d="M60 111.5 l4 3 -1.5 4.5 h-5 l-1.5 -4.5Z" fill="${INK}" stroke="none"/>`,
    sal: `<path d="M43 94 Q60 106 77 94 L81 102 Q60 116 39 102Z" fill="#FF9F1C" stroke-width="2.5"/><path d="M68 105 L71 126 L80 124 L77 103Z" fill="#FF9F1C" stroke-width="2.5"/><path d="M46 99 l4 5 M55 102 l2 5 M65 102 l-2 5" stroke="#fff" stroke-width="2"/>`,
    nahrdelnik: [...Array(9).keys()].map(i => { const u = Math.PI * (.12 + i * .095); return `<circle cx="${(60 + Math.cos(u) * 17).toFixed(1)}" cy="${(97 + Math.sin(u) * 11).toFixed(1)}" r="2.8" fill="#fff" stroke-width="1.5"/>`; }).join(''),
    medaila: `<path d="M53 96 L58 110 M67 96 L62 110" stroke="#4C7DFF" stroke-width="4"/><circle cx="60" cy="116" r="7.5" fill="#FFD23F" stroke-width="2.5"/><path d="M60 112 l1.2 2.6 2.8.3 -2.1 1.9.6 2.8 -2.5 -1.4 -2.5 1.4.6 -2.8 -2.1 -1.9 2.8 -.3z" fill="#FF9F1C" stroke="none"/>`,
    sova: `<path d="M52 111 L50 104 L56 108Z M68 111 L70 104 L64 108Z" fill="#7650E6" stroke-width="2"/><ellipse cx="60" cy="119" rx="10" ry="11" fill="#9B6BFF" stroke-width="2.5"/><circle cx="56" cy="116" r="3.6" fill="#fff" stroke-width="1.5"/><circle cx="64" cy="116" r="3.6" fill="#fff" stroke-width="1.5"/><circle cx="56.5" cy="116.5" r="1.6" fill="${INK}" stroke="none"/><circle cx="64.5" cy="116.5" r="1.6" fill="${INK}" stroke="none"/><path d="M58.5 120 h3 l-1.5 2.5Z" fill="#FF9F1C" stroke="none"/>`,
    planeta: `<circle cx="60" cy="116" r="8" fill="#FF9F1C" stroke-width="2.5"/><path d="M55 113 q4 -2 8 0" fill="none" stroke="#FFD23F" stroke-width="2"/><ellipse cx="60" cy="117" rx="16" ry="4.5" fill="none" stroke-width="4.5" transform="rotate(-14 60 117)"/><ellipse cx="60" cy="117" rx="16" ry="4.5" fill="none" stroke="#FFD23F" stroke-width="2" transform="rotate(-14 60 117)"/><path d="M44 106 l1 2.5 2.5 1 -2.5 1 -1 2.5 -1 -2.5 -2.5 -1 2.5 -1z M77 124 l1 2.5 2.5 1 -2.5 1 -1 2.5 -1 -2.5 -2.5 -1 2.5 -1z" fill="#fff" stroke-width="1.2"/>`,
    raketa: `<path d="M60 104 Q67 110 66 122 H54 Q53 110 60 104Z" fill="#fff" stroke-width="2.5"/><circle cx="60" cy="113" r="2.5" fill="#8FD3FF" stroke-width="1.5"/><path d="M54 117 l-4 6 h5 M66 117 l4 6 h-5" fill="#FF5A5F" stroke-width="2"/><path d="M57 123 L60 129 L63 123" fill="#FFB020" stroke-width="2"/>`,
  }[a.vzor] || '';
  const doplnok = {
    siltovka: `<path d="M29 54 Q29 25 60 25 Q91 25 91 54Z" fill="${tr === '#FFFFFF' ? '#4C7DFF' : tr}"/><path d="M60 52 H101 Q104 58 95 59 H60Z" fill="${tr === '#FFFFFF' ? '#4C7DFF' : tr}"/><circle cx="60" cy="27" r="3" fill="#fff"/>`,
    ciapka: `<path d="M28 56 Q27 21 60 21 Q93 21 92 56Z" fill="#FF6FA8"/><rect x="25" y="49" width="70" height="11" rx="5.5" fill="#fff"/><circle cx="60" cy="18" r="8" fill="#fff"/>`,
    korunka: `<path d="M38 38 L41 15 L51 27 L60 11 L69 27 L79 15 L82 38Z" fill="#FFD23F"/><circle cx="60" cy="29" r="3.5" fill="#FF5A5F" stroke-width="2"/><circle cx="47" cy="32" r="2.5" fill="#4C7DFF" stroke-width="2"/><circle cx="73" cy="32" r="2.5" fill="#2FBF71" stroke-width="2"/>`,
    masla: `<path d="M74 30 L62 20 L62 40Z M74 30 L86 20 L86 40Z" fill="#FF5A5F"/><circle cx="74" cy="30" r="4.5" fill="#FF8FB1"/>`,
    sluchadla: `<path d="M27 64 Q25 22 60 22 Q95 22 93 64" fill="none" stroke-width="6"/><path d="M27 64 Q25 22 60 22 Q95 22 93 64" fill="none" stroke="#4C7DFF" stroke-width="2.5"/><rect x="20" y="56" width="13" height="20" rx="6" fill="#4C7DFF"/><rect x="87" y="56" width="13" height="20" rx="6" fill="#4C7DFF"/>`,
    kvietok: `<g transform="translate(36 38)">${[0, 72, 144, 216, 288].map(u => `<circle cx="0" cy="-7" r="5.5" fill="#FF9EC7" transform="rotate(${u})"/>`).join('')}<circle r="4.5" fill="#FFD23F"/></g>`,
    pirat: `<path d="M89 46 L106 38 L102 52Z M89 50 L104 60 L94 62Z" fill="#FF5A5F"/><path d="M29 56 Q29 26 60 26 Q91 26 91 56 Q60 44 29 56Z" fill="#FF5A5F"/>${[[44, 40], [58, 34], [72, 38], [52, 46], [78, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="none"/>`).join('')}`,
    cylinder: `<rect x="40" y="6" width="40" height="32" rx="3" fill="${INK}"/><rect x="40" y="26" width="40" height="7" fill="#FF5A5F" stroke="none"/><rect x="28" y="34" width="64" height="9" rx="4.5" fill="${INK}"/>`,
    carodej: `<path d="M33 40 Q50 30 60 1 Q70 30 87 40Z" fill="#7C6CFF"/><ellipse cx="60" cy="40" rx="33" ry="7" fill="#7C6CFF"/><path d="M60 14 l2 4 l4 .5 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -.5z" fill="#FFD23F" stroke-width="1.5"/><circle cx="68" cy="30" r="2.5" fill="#FFD23F" stroke="none"/><circle cx="51" cy="27" r="2" fill="#FFD23F" stroke="none"/>`,
    zajacie: `<path d="M46 36 Q38 4 48 4 Q56 6 53 34Z M74 36 Q82 4 72 4 Q64 6 67 34Z" fill="#fff"/><path d="M47.5 30 Q43 11 48 10 Q51 13 50.5 30Z M72.5 30 Q77 11 72 10 Q69 13 69.5 30Z" fill="#FF9EC7" stroke="none"/>`,
    macacie: `<path d="M35 46 L37 17 L55 34Z M85 46 L83 17 L65 34Z" fill="${fv}"/><path d="M40 38 L41 25 L49 33Z M80 38 L79 25 L71 33Z" fill="#FF9EC7" stroke="none"/>`,
    kovboj: `<path d="M36 48 Q33 21 48 21 Q55 25 60 21 Q65 25 72 21 Q87 21 84 48 Q60 54 36 48Z" fill="#C98A4B"/><path d="M37 42 Q60 48 83 42" stroke="#FF5A5F" stroke-width="4" fill="none"/><path d="M16 45 Q60 60 104 45 Q102 54 60 58 Q18 54 16 45Z" fill="#B5713C"/>`,
    veniec: [[36, 44, '#FF9EC7'], [46, 35, '#FFD23F'], [60, 31, '#8FD3FF'], [74, 35, '#FF9EC7'], [84, 44, '#FFD23F']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(u => `<circle cx="0" cy="-4.5" r="3.6" fill="${c}" stroke-width="1.8" transform="rotate(${u})"/>`).join('')}<circle r="2.8" fill="#FF9F1C" stroke-width="1.5"/></g>`).join(''),
    tiara: `<path d="M38 41 Q60 31 82 41 L79 31 L71 36 L66 22 L60 33 L54 22 L49 36 L41 31Z" fill="#E6E9F5"/><circle cx="60" cy="27" r="3.4" fill="#8FD3FF" stroke-width="2"/><circle cx="49" cy="33" r="2" fill="#FF9EC7" stroke-width="1.5"/><circle cx="71" cy="33" r="2" fill="#FF9EC7" stroke-width="1.5"/>`,
    viking: `<path d="M32 40 Q14 36 16 12 Q24 28 37 30Z M88 40 Q106 36 104 12 Q96 28 83 30Z" fill="#FFF3D6"/><path d="M30 52 Q30 24 60 24 Q90 24 90 52Z" fill="#B8BCCB"/><path d="M30 50 H90" stroke-width="7"/><path d="M30 50 H90" stroke="#C98A4B" stroke-width="3"/><path d="M60 25 V48" stroke-width="2.5"/>`,
    oslava: `<g transform="rotate(-12 62 30)"><path d="M46 40 L62 0 L78 40Z" fill="#4C7DFF"/>${[[56, 30, '#FFD23F'], [66, 21, '#fff'], [68, 33, '#FF6FA8'], [61, 14, '#2FBF71']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}" stroke="none"/>`).join('')}<path d="M45 40 Q49 45 53 40 Q57 45 61 40 Q65 45 69 40 Q73 45 77 40" fill="#FF6FA8" stroke-width="2.5"/><circle cx="62" cy="1" r="6" fill="#FFD23F"/></g>`,
    kuchar: `<path d="M37 46 V33 Q25 32 27 20 Q30 9 42 13 Q46 1 60 2 Q74 1 78 13 Q90 9 93 20 Q95 32 83 33 V46Z" fill="#fff"/><path d="M37 39 H83" stroke-width="2.5"/><path d="M50 14 Q52 24 49 31 M70 14 Q68 24 71 31" fill="none" stroke-width="2"/>`,
    roh: `<path d="M29 50 Q60 22 91 50" fill="none" stroke-width="7"/><path d="M29 50 Q60 22 91 50" fill="none" stroke="#FF9EC7" stroke-width="3.5"/><path d="M53 36 L60 3 L67 36Z" fill="#FFD23F"/><path d="M55 28 L65 25 M57 19 L63 17 M58.5 11 L61.5 10" stroke-width="2"/><circle cx="41" cy="38" r="4" fill="#B36BFF" stroke-width="2"/><circle cx="79" cy="38" r="4" fill="#8FD3FF" stroke-width="2"/>`,
    svatozar: `<g class="bob"><ellipse cx="60" cy="17" rx="25" ry="7" fill="none" stroke-width="9"/><ellipse cx="60" cy="17" rx="25" ry="7" fill="none" stroke="#FFD23F" stroke-width="5"/><ellipse cx="60" cy="17" rx="25" ry="7" fill="none" stroke="#FFF3B0" stroke-width="1.5"/></g>`,
    cisarska: `<path d="M31 43 L28 11 L43 26 L51 5 L60 21 L69 5 L77 26 L92 11 L89 43Z" fill="#FFC233"/><rect x="31" y="36" width="58" height="10" rx="3" fill="#FF5A5F"/><circle cx="60" cy="30" r="4" fill="#4C7DFF" stroke-width="2"/><circle cx="44" cy="33" r="3" fill="#2FBF71" stroke-width="2"/><circle cx="76" cy="33" r="3" fill="#B36BFF" stroke-width="2"/>${[[28, 9], [51, 3], [69, 3], [92, 9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke-width="2"/>`).join('')}<g transform="translate(101 22)"><g class="twinkle"><path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="#FFD23F" stroke-width="1.5"/></g></g>`,
  }[a.doplnok] || '';
  const oko = (x, y) => `<circle cx="${x}" cy="${y}" r="2" fill="${INK}" stroke="none"/>`;
  const zvieratko = {
    macka: `<path d="M-12 -4 L-11 -19 L-2 -11Z M12 -4 L11 -19 L2 -11Z" fill="#FF9F1C" stroke-width="2.5"/><circle r="12" fill="#FF9F1C" stroke-width="2.5"/>${oko(-4.5, -2)}${oko(4.5, -2)}<path d="M-1.5 2 h3 l-1.5 2Z" fill="#FF6FA8" stroke="none"/><path d="M-4 6 q4 3 8 0 M-14 2 h-6 M14 2 h6 M-14 5 l-5 2 M14 5 l5 2" fill="none" stroke-width="1.5"/>`,
    psik: `<ellipse cx="-11" cy="-2" rx="5" ry="10" fill="#8B5A3C" stroke-width="2.5" transform="rotate(20 -11 -2)"/><ellipse cx="11" cy="-2" rx="5" ry="10" fill="#8B5A3C" stroke-width="2.5" transform="rotate(-20 11 -2)"/><circle r="12" fill="#D9A06B" stroke-width="2.5"/><ellipse cx="0" cy="5" rx="6" ry="4.5" fill="#F4D3A8" stroke-width="2"/>${oko(-4.5, -3)}${oko(4.5, -3)}<circle cx="0" cy="3" r="2.2" fill="${INK}" stroke="none"/>`,
    sovicka: `<path d="M-9 -9 L-11 -18 L-3 -12Z M9 -9 L11 -18 L3 -12Z" fill="#7650E6" stroke-width="2"/><circle r="12" fill="#9B6BFF" stroke-width="2.5"/><circle cx="-4.5" cy="-2" r="4.5" fill="#fff" stroke-width="2"/><circle cx="4.5" cy="-2" r="4.5" fill="#fff" stroke-width="2"/>${oko(-4, -2)}${oko(5, -2)}<path d="M-2 3 H2 L0 6Z" fill="#FFA62B" stroke-width="1.5"/>`,
    dino: `<path d="M-8 -11 l3 -7 l3 6 l3 -7 l3 6 l3 -6 l2 8" fill="#16BFAE" stroke-width="2"/><ellipse rx="14" ry="11" fill="#2FBF71" stroke-width="2.5"/>${oko(-5, -3)}${oko(5, -3)}<path d="M-6 4 q6 5 12 0" fill="none" stroke-width="2"/><circle cx="-2" cy="1" r="1" fill="${INK}" stroke="none"/><circle cx="2" cy="1" r="1" fill="${INK}" stroke="none"/>`,
    jednorozec: `<circle cx="-11" cy="-6" r="5" fill="#FF9EC7" stroke-width="2"/><circle cx="-12" cy="2" r="5" fill="#B36BFF" stroke-width="2"/><circle cx="-10" cy="9" r="4.5" fill="#8FD3FF" stroke-width="2"/><path d="M-2 -10 L2 -26 L6 -10Z" fill="#FFD23F" stroke-width="2"/><circle r="12" fill="#fff" stroke-width="2.5"/><path d="M-6 -1 q3 3 6 0 M3 -1 q3 3 6 0" fill="none" stroke-width="2"/><circle cx="7" cy="5" r="2.5" fill="#FF8FB1" stroke="none"/>`,
    zajko: `<path d="M-6 -8 Q-11 -27 -4 -27 Q0 -25 -1 -9Z M6 -8 Q11 -27 4 -27 Q0 -25 1 -9Z" fill="#fff" stroke-width="2"/><circle r="12" fill="#fff" stroke-width="2.5"/>${oko(-4.5, -2)}${oko(4.5, -2)}<path d="M-1.5 2 h3 l-1.5 2Z" fill="#FF6FA8" stroke="none"/><circle cx="-7" cy="4" r="2.2" fill="#FF9EC7" stroke="none"/><circle cx="7" cy="4" r="2.2" fill="#FF9EC7" stroke="none"/>`,
    tucniak: `<ellipse rx="12" ry="13" fill="${INK}" stroke-width="2.5"/><ellipse cy="3" rx="8" ry="9" fill="#fff" stroke="none"/><circle cx="-4" cy="-4" r="3" fill="#fff" stroke="none"/><circle cx="4" cy="-4" r="3" fill="#fff" stroke="none"/>${oko(-4, -4)}${oko(4, -4)}<path d="M-3 0 h6 l-3 4Z" fill="#FF9F1C" stroke-width="1.5"/>`,
    liska: `<path d="M-12 -2 L-11 -19 L-3 -11Z M12 -2 L11 -19 L3 -11Z" fill="#FF7A1A" stroke-width="2.5"/><path d="M-13 -4 Q-13 -13 0 -13 Q13 -13 13 -4 Q10 8 0 12 Q-10 8 -13 -4Z" fill="#FF7A1A" stroke-width="2.5"/><path d="M-9 2 Q-4 4 0 11 Q4 4 9 2 Q5 9 0 11.5 Q-5 9 -9 2Z" fill="#fff" stroke="none"/>${oko(-4.5, -3)}${oko(4.5, -3)}<circle cy="9" r="1.8" fill="${INK}" stroke="none"/>`,
    drak: `<path d="M-10 -4 L-23 -17 L-19 -3 L-25 -5 L-14 4Z M10 -4 L23 -17 L19 -3 L25 -5 L14 4Z" fill="#7C6CFF" stroke-width="2"/><ellipse rx="13" ry="11" fill="#B36BFF" stroke-width="2.5"/><path d="M-7 -10 l2 -6 2 5 M3 -10 l2 -6 2 5" fill="#FFD23F" stroke-width="1.5"/>${oko(-5, -3)}${oko(5, -3)}<path d="M-4 4 q4 3 8 0" fill="none" stroke-width="2"/><path d="M13 2 q9 -4 12 2 q-5 0 -3 5 q-5 -3 -9 -3Z" fill="#FF9F1C" stroke-width="1.5"/>`,
    panda: `<circle cx="-9" cy="-10" r="5" fill="${INK}" stroke-width="2"/><circle cx="9" cy="-10" r="5" fill="${INK}" stroke-width="2"/><circle r="12" fill="#fff" stroke-width="2.5"/><ellipse cx="-4.5" cy="-1.5" rx="3.4" ry="4.4" fill="${INK}" stroke="none" transform="rotate(25 -4.5 -1.5)"/><ellipse cx="4.5" cy="-1.5" rx="3.4" ry="4.4" fill="${INK}" stroke="none" transform="rotate(-25 4.5 -1.5)"/><circle cx="-4" cy="-2" r="1.3" fill="#fff" stroke="none"/><circle cx="4" cy="-2" r="1.3" fill="#fff" stroke="none"/><path d="M-1.8 3 h3.6 l-1.8 2Z" fill="${INK}" stroke="none"/><path d="M-3 6.5 q3 2.5 6 0" fill="none" stroke-width="1.8"/>`,
    fenix: `<path d="M-8 5 Q-21 16 -27 7 Q-19 8 -16 1Z M8 5 Q21 16 27 7 Q19 8 16 1Z" fill="#FF9F1C" stroke-width="2"/><path d="M-6 -10 Q-9 -23 0 -27 Q-2 -19 2 -15 Q4 -23 11 -23 Q6 -17 6 -10Z" fill="#FFD23F" stroke-width="2"/><circle r="12" fill="#FF5A5F" stroke-width="2.5"/>${oko(-4.5, -2)}${oko(4.5, -2)}<path d="M-2 2 h4 l-2 4Z" fill="#FFD23F" stroke-width="1.5"/>`,
  }[a.zvieratko];
  const krid = p => `<path d="${p}"/><path d="${p}" transform="matrix(-1 0 0 1 120 0)"/>`;
  const kuzloZ = {
    motyl: `<g fill="#FF9EC7">${krid('M44 100 Q8 66 5 94 Q3 116 40 110Z')}</g><g fill="#B36BFF">${krid('M42 106 Q16 98 14 112 Q22 124 43 112Z')}</g><g fill="#fff" stroke="none">${krid('M20 86 a5 5 0 1 0 .1 0Z')}</g>`,
    aura: `<circle cx="60" cy="64" r="58" fill="#FFE27A" opacity=".6" stroke="none"/><circle cx="60" cy="64" r="47" fill="#FFF3B0" opacity=".7" stroke="none"/>${[...Array(12).keys()].map(i => `<path d="M${(60 + Math.cos(i * Math.PI / 6) * 44).toFixed(1)} ${(64 + Math.sin(i * Math.PI / 6) * 44).toFixed(1)} L${(60 + Math.cos(i * Math.PI / 6) * 58).toFixed(1)} ${(64 + Math.sin(i * Math.PI / 6) * 58).toFixed(1)}" stroke="#FFC233" stroke-width="4" opacity=".7"/>`).join('')}`,
    anjel: `<g fill="#fff">${krid('M44 104 Q10 98 3 64 Q15 74 21 72 Q11 62 13 49 Q25 65 33 63 Q29 55 33 45 Q41 70 52 92Z')}</g>`,
    drakie: `<g fill="#7C6CFF">${krid('M45 100 L7 50 L17 69 L3 71 L19 83 L7 92 L41 107Z')}</g><g fill="none" stroke-width="2">${krid('M41 102 L17 69 M39 104 L19 83')}</g>`,
    srdcia: `<circle cx="60" cy="64" r="56" fill="#FFD1E3" opacity=".55" stroke="none"/>`,
    duha: ['#FF5A5F', '#FF9F1C', '#FFD23F', '#2FBF71', '#4C7DFF', '#B36BFF'].map((c, i) => `<path d="M${4 + i * 5} 76 A${56 - i * 5} ${56 - i * 5} 0 0 1 ${116 - i * 5} 76" fill="none" stroke="${c}" stroke-width="5.5"/>`).join(''),
  }[a.kuzlo] || '';
  const iskra = (x, y, d, c = '#FFD23F') => `<g transform="translate(${x} ${y})"><g class="twinkle" style="animation-delay:${d}s"><path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="${c}" stroke-width="1.5"/></g></g>`;
  const kuzloP = {
    iskry: [[16, 30, 0], [104, 24, .6], [12, 90, 1.2], [106, 78, .3], [60, 8, .9, '#FF9EC7']].map(p => iskra(...p)).join(''),
    duha: iskra(14, 40, 0) + iskra(106, 40, .7, '#FF9EC7'),
    aura: iskra(20, 26, .2) + iskra(100, 26, .9),
    srdcia: [[16, 34, 0, '#FF5A5F'], [104, 26, .5, '#FF9EC7'], [14, 92, 1, '#FF9EC7'], [106, 84, .3, '#FF5A5F'], [60, 6, .8, '#FF6FA8']].map(([x, y, d, c]) => `<g transform="translate(${x} ${y})"><g class="twinkle" style="animation-delay:${d}s"><path d="M0 6 C-8 1 -8 -6 -3.5 -6 C-1.5 -6 0 -4.5 0 -3 C0 -4.5 1.5 -6 3.5 -6 C8 -6 8 1 0 6Z" fill="${c}" stroke-width="1.5"/></g></g>`).join(''),
  }[a.kuzlo] || '';
  return `<svg class="postavicka" viewBox="0 0 120 130" aria-hidden="true"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    ${kruh ? `<circle cx="60" cy="64" r="58" fill="${poz}" stroke="none"/>` : ''}
    ${kuzloZ}${vzadu}
    <path d="M14 131 Q16 100 42 96 L78 96 Q104 100 106 131Z" fill="${tr}"/>${vzor}
    <path d="M50 86 V100 Q60 106 70 100 V86Z" fill="${k}"/><path d="M47 97 Q60 108 73 97" fill="none" stroke-width="3"/>
    <circle cx="31" cy="66" r="7" fill="${k}"/><circle cx="89" cy="66" r="7" fill="${k}"/>
    <circle cx="60" cy="62" r="30" fill="${k}"/>
    <circle cx="42" cy="74" r="4.5" fill="#FF8FB1" opacity=".75" stroke="none"/><circle cx="78" cy="74" r="4.5" fill="#FF8FB1" opacity=".75" stroke="none"/>
    ${oci}${usta}${vpredu}${okuliare}${doplnok}
    ${zvieratko ? `<g transform="translate(97 106) scale(1.3)"><g class="bob">${zvieratko}</g></g>` : ''}${kuzloP}</g></svg>`;
}

// Obrázky novších tém: nakreslené prostredie (PROSTR) a vlastné kresby zvierat, jedla, áut a predmetov (K), bez emoji
Object.assign(ART, (() => {
  const bub = (x, y, t, c = '#fff') => { const w = t.length * 8.4 + 22; return `<g transform="translate(${x} ${y})"><g class="bob"><path d="M${-w / 2} -15 H${w / 2} A6 6 0 0 1 ${w / 2 + 6} -9 V9 A6 6 0 0 1 ${w / 2} 15 H8 L0 24 L-6 15 H${-w / 2} A6 6 0 0 1 ${-w / 2 - 6} 9 V-9 A6 6 0 0 1 ${-w / 2} -15Z" fill="${c}" stroke-width="2.5"/><text y="6" font-size="16" ${TXT} fill="${INK}">${t}</text></g></g>`; };
  const tabula = (x, y, t, c = '#FFE27A') => { const w = t.length * 8.6 + 18; return `<rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="5" fill="${c}" stroke-width="2.5"/><text x="${x}" y="${y + 6}" font-size="16" ${TXT} fill="${INK}">${t}</text>`; };
  const kvietky = `${[[44, 158, '#FF8FB1'], [126, 170, '#FFD23F'], [206, 156, '#fff'], [266, 168, '#B36BFF']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}" stroke-width="1.5"/>`).join('')}<path d="M84 162 l3 -7 l3 7 M170 156 l3 -7 l3 7 M234 174 l3 -7 l3 7" fill="none" stroke="#3E9B4F" stroke-width="2"/>`;
  const plot = x => `<g transform="translate(${x} 0)"><rect x="0" y="114" width="78" height="6" rx="2" fill="#F3D2A2"/><rect x="0" y="127" width="78" height="6" rx="2" fill="#F3D2A2"/>${[4, 32, 60].map(a => `<path d="M${a} 140 V110 L${a + 7} 102 L${a + 14} 110 V140Z" fill="#F3D2A2"/>`).join('')}</g>`;
  const okno = (x, y) => `<rect x="${x}" y="${y}" width="78" height="62" rx="6" fill="#BFE7FF"/><circle cx="${x + 60}" cy="${y + 16}" r="7" fill="#FFD23F" stroke-width="2"/><path d="M${x + 39} ${y} V${y + 62} M${x} ${y + 31} H${x + 78}" stroke-width="4"/>
    <path d="M${x - 8} ${y - 4} C${x + 6} ${y + 18} ${x} ${y + 48} ${x - 10} ${y + 70}Z M${x + 86} ${y - 4} C${x + 72} ${y + 18} ${x + 78} ${y + 48} ${x + 88} ${y + 70}Z" fill="#FF8FB1"/><rect x="${x - 14}" y="${y - 8}" width="106" height="6" rx="3" fill="#B5651D"/>`;
  const domcek = (x, y, s = 1, c = '#FFB3C7') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="22" y="-86" width="12" height="22" fill="#C9CED8"/><rect x="-40" y="-52" width="80" height="52" fill="#FFF4E0"/><path d="M-50 -48 L0 -90 L50 -48Z" fill="${c}"/>
    <rect x="-11" y="-30" width="22" height="30" rx="3" fill="#B5651D"/><circle cx="6" cy="-14" r="2" fill="${INK}"/><rect x="-33" y="-42" width="16" height="14" fill="#BFE7FF" stroke-width="2.5"/><rect x="17" y="-42" width="16" height="14" fill="#BFE7FF" stroke-width="2.5"/></g>`;
  const koleso = (x, y, r, c, d = 0) => `<g transform="translate(${x} ${y})"><g class="spin" style="animation-delay:${d}s">${[0, 45, 90, 135].map(a => `<rect x="${-r - 6}" y="-5" width="${2 * r + 12}" height="10" rx="2" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r}" fill="${c}"/><circle r="${r * .35}" fill="#fff"/></g></g>`;
  const lopatky = (x, y, r, c = '#fff') => `<g transform="translate(${x} ${y})"><g class="spin"><circle r="${r}" fill="none" stroke="none"/>${[0, 120, 240].map(a => `<path d="M0 0 C6 ${-r * .3} 5 ${-r * .8} 0 ${-r} C-5 ${-r * .8} -6 ${-r * .3} 0 0Z" fill="${c}" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="${c}"/></g>`;
  const dym = (x, y) => `<g class="steam"><circle cx="${x}" cy="${y}" r="9" fill="#C9CED8"/><circle cx="${x + 10}" cy="${y - 14}" r="12" fill="#D9DCE6"/></g>`;
  const tovaren = x => `<g transform="translate(${x} 140)"><rect x="16" y="-92" width="14" height="92" fill="#9A6234"/>${dym(23, -104)}<path d="M-52 0 V-42 L-30 -58 V-42 L-8 -58 V-42 L14 -58 V0Z" fill="#E09A6B"/>${[-44, -22, 0].map(a => `<rect x="${a}" y="-30" width="12" height="10" fill="#FFE27A" stroke-width="2"/>`).join('')}</g>`;
  /* koľaj z boku: násyp zo štrku, podvaly a kovová koľajnica (nevyzerá ako plot) */
  const kolaj = y => `<path d="M-4 ${y + 14} L6 ${y + 2} H314 L324 ${y + 14}Z" fill="#B9A48A"/>${[...Array(14).keys()].map(i => `<rect x="${i * 24 - 2}" y="${y + 1}" width="14" height="6" rx="1.5" fill="#8B5A2B" stroke-width="2"/>`).join('')}${[...Array(30).keys()].map(i => `<circle cx="${(i * 37) % 316 + 4}" cy="${y + 10 + (i % 3)}" r="1.3" fill="#8E7A62" ${N}/>`).join('')}<rect x="-4" y="${y - 3}" width="328" height="4" fill="#C9CED8" stroke-width="2" stroke-opacity=".3"/>`;
  const kalendar = (x, y) => `<rect x="${x}" y="${y}" width="66" height="56" rx="5" fill="#fff"/><path d="M${x} ${y + 5} A5 5 0 0 1 ${x + 5} ${y} H${x + 61} A5 5 0 0 1 ${x + 66} ${y + 5} V${y + 16} H${x}Z" fill="#FF5A5F"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${x + 10 + (i % 4) * 15}" cy="${y + 27 + Math.floor(i / 4) * 15}" r="4" fill="${i === 5 ? '#FFD23F' : '#E4E0EE'}" stroke-width="${i === 5 ? 2 : 1}"/>`).join('')}`;
  const ludko = (x, y, c, o = {}) => kid(x, y, c, { s: 1.25, dospely: true, ...o });
  KRE.ludko = ludko;
  const PROSTR = {
    luka: (o = {}) => `${bg(o.obloha || '#CDEBFF')}${o.bezSlnka ? '' : sun(282, 30, 14)}${o.bezOblakov ? '' : cloud(18, 18, .7)}${o.bezMraku || o.bezOblakov ? '' : cloud(146, 8, .55, -3)}
      <path d="M0 134 C50 104 112 108 162 126 C212 104 272 100 320 124 V180 H0Z" fill="${o.kopce || '#B5E8A0'}" stroke-opacity=".3"/>${o.plot ? plot(6) : pine(22, 142, .85)}${o.plot2 ? plot(236) : tree(298, 142, .85)}
      <rect y="140" width="320" height="40" fill="${o.trava || '#8EE07A'}" stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>${o.bezKvetov ? '' : kvietky}`,
    izba: (o = {}) => `${bg(o.stena || '#FFF1DC')}<g fill="${o.vzor || '#FFE1BA'}" stroke="none">${[20, 80, 140, 200, 260, 320].map(x => `<circle cx="${x}" cy="16" r="4"/><circle cx="${x - 30}" cy="46" r="4"/><circle cx="${x}" cy="76" r="4"/><circle cx="${x - 30}" cy="106" r="4"/>`).join('')}</g>
      ${o.okno === false ? '' : okno(216, 24)}${o.obraz === false ? '' : `<rect x="34" y="28" width="50" height="38" rx="3" fill="#fff"/><path d="M38 62 L52 46 L62 56 L68 50 L80 62Z" fill="#8EE07A" stroke-width="2"/><circle cx="72" cy="39" r="5" fill="#FFD23F" stroke-width="2"/>`}
      <rect y="130" width="320" height="10" fill="#fff" stroke-opacity=".3"/><rect y="140" width="320" height="40" fill="${o.podlaha || '#E8B67A'}" stroke-opacity=".3"/><path d="M0 130 H320 M0 140 H320 M0 160 H320" stroke-width="2" stroke-opacity=".3"/><path d="M60 140 V160 M150 140 V160 M240 140 V160 M105 160 V180 M195 160 V180 M285 160 V180" stroke-width="2"/>`,
    kuchyna: (o = {}) => `${bg('#E9F7FF')}<path d="${[...Array(17).keys()].map(i => `M${i * 20} 62 V118`).join(' ')} M0 62 H320 M0 82 H320 M0 102 H320" fill="none" stroke="#C8DDEE" stroke-width="1.5"/>
      ${o.bezPolice ? '' : `<rect x="24" y="40" width="112" height="7" rx="2" fill="#B5651D"/><rect x="34" y="20" width="18" height="20" rx="5" fill="#FFD23F"/><rect x="60" y="24" width="16" height="16" rx="4" fill="#FF8FB1"/><rect x="84" y="18" width="18" height="22" rx="5" fill="#8FD3FF"/><rect x="110" y="26" width="16" height="14" rx="4" fill="#9BE36A"/>`}
      ${okno(218, 10)}<rect y="118" width="320" height="12" rx="2" fill="#F4F7FB" stroke-opacity=".3"/><rect y="130" width="320" height="50" fill="#7FC8A9" stroke-opacity=".3"/><path d="M0 118 H320 M0 130 H320 M80 130 V180 M160 130 V180 M240 130 V180" stroke-opacity=".3"/>${[66, 94, 226, 254].map(x => `<rect x="${x}" y="146" width="4" height="14" rx="2" fill="${INK}" stroke="none"/>`).join('')}`,
    mesto: (o = {}) => `${bg(o.obloha || '#CDEBFF')}${o.bezMraku ? '' : cloud(120, 10, .55)}${o.bezSlnka ? '' : sun(292, 24, 12)}
      ${[[6, 58, 58, '#FFB3C7'], [68, 36, 50, '#B9D7FF'], [122, 66, 62, '#FFE08A'], [188, 42, 52, '#C6F0C8'], [244, 62, 72, '#D9C8FF']].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${124 - y}" fill="${c}"/>${[...Array(Math.floor((112 - y) / 18)).keys()].map(i => `<rect x="${x + 8}" y="${y + 10 + i * 18}" width="12" height="10" fill="#fff" stroke-width="2"/><rect x="${x + w - 20}" y="${y + 10 + i * 18}" width="12" height="10" fill="#fff" stroke-width="2"/>`).join('')}`).join('')}
      <rect y="124" width="320" height="14" fill="#E4E2EC" stroke-opacity=".3"/><rect y="138" width="320" height="42" fill="#8C8FA8" stroke-opacity=".3"/><path d="M0 124 H320 M0 138 H320" stroke-opacity=".3"/><path d="M8 162 H38 M78 162 H108 M148 162 H178 M218 162 H248 M288 162 H318" stroke="#fff" stroke-width="4"/>`,
    vesmir: (o = {}) => `${bg(o.farba || '#141A40')}<circle cx="60" cy="40" r="70" fill="#4A3BA8" opacity=".35" stroke="none"/><circle cx="270" cy="150" r="80" fill="#1E6AA8" opacity=".3" stroke="none"/>
      ${[[24, 24], [88, 156], [150, 16], [214, 40], [300, 96], [40, 112], [190, 166], [272, 18], [118, 84]].map(([x, y], i) => hviezdicka(x, y, .45 + (i % 3) * .2, '#FFE27A', i * .3)).join('')}
      ${o.planeta === false ? '' : `<circle cx="292" cy="160" r="28" fill="#FF9F6B"/><path d="M266 150 C284 160 306 160 318 150" fill="none" stroke="#FFD9A8" stroke-width="3"/>`}`,
    more: (o = {}) => `${bg('#CDEBFF')}${sun(52, 28, 14)}${o.mraky ?? cloud(176, 10, .6) + cloud(262, 30, .5, -2)}<path d="M0 98 H320 V180 H0Z" fill="#3DA5FF" stroke-opacity=".3"/>
      <path d="M0 98 Q20 90 40 98 T80 98 T120 98 T160 98 T200 98 T240 98 T280 98 T320 98" fill="#7CC8FF" stroke-opacity=".3"/><path d="M18 132 q10 -6 20 0 M118 154 q10 -6 20 0 M232 128 q10 -6 20 0 M272 162 q10 -6 20 0" fill="none" stroke="#fff" stroke-width="2.5"/>`,
    voda: () => `${bg('#4FB3F0')}<path d="M40 0 H76 L140 180 H110Z M180 0 H206 L262 180 H236Z" fill="#fff" opacity=".14" stroke="none"/><path d="M0 152 C60 140 120 158 180 148 C240 138 290 152 320 146 V180 H0Z" fill="#F3D9A0" stroke-opacity=".3"/>
      ${[24, 58, 270, 302].map((x, i) => `<g class="leaf" style="animation-delay:${i * .4}s"><path d="M${x} 156 C${x - 10} 134 ${x + 10} 118 ${x} 94" fill="none" stroke-width="7"/><path d="M${x} 156 C${x - 10} 134 ${x + 10} 118 ${x} 94" fill="none" stroke="#2FBF71" stroke-width="3.5"/></g>`).join('')}
      ${[[96, 40, 5], [104, 70, 3.5], [226, 26, 6], [212, 60, 4]].map(([x, y, r], i) => `<g class="bob" style="animation-delay:${i * .5}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7" stroke-width="1.5"/></g>`).join('')}`,
    les: () => `${bg('#DDF3E0')}${sun(282, 26, 12)}${[[18, 132, 1.1], [56, 126, .9], [92, 134, 1.2], [226, 130, 1], [262, 126, 1.3], [302, 134, .9]].map(([x, y, s]) => pine(x, y, s)).join('')}
      <rect y="138" width="320" height="42" fill="#6FCF7F" stroke-opacity=".3"/><path d="M0 138 H320" stroke-opacity=".3"/><path d="M150 162 v-9 h7 v9Z" fill="#fff" stroke-width="2"/><path d="M144 155 a10 8 0 0 1 20 0Z" fill="#FF5A5F" stroke-width="2"/>${list(60, 160, '#F2A541', 0)}${list(280, 166, '#E0533F', .8)}`,
    prales: () => `${bg('#BDEFC6')}${[[30, 0, 20, 70, 36, 120], [292, 0, 306, 60, 286, 110]].map(([a, b, c, d, e, f]) => `<path d="M${a} ${b} C${c} ${d} ${e} ${d + 20} ${e} ${f}" fill="none" stroke-width="7"/><path d="M${a} ${b} C${c} ${d} ${e} ${d + 20} ${e} ${f}" fill="none" stroke="#3E9B4F" stroke-width="3.5"/>`).join('')}
      ${[[0, 150, -30, '#2FB36A'], [40, 160, -60, '#4CD07D'], [320, 150, 210, '#2FB36A'], [284, 162, 240, '#4CD07D'], [150, 0, 70, '#3E9B4F'], [200, 0, 110, '#2FB36A']].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C20 -26 58 -26 80 0 C58 20 20 20 0 0Z" fill="${c}"/><path d="M4 0 H76" stroke-width="2"/></g>`).join('')}
      <rect y="150" width="320" height="30" fill="#4CAF6A" stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>`,
    trieda: (t = '') => `${bg('#FFF4DE')}<rect x="56" y="14" width="208" height="92" rx="6" fill="#B5651D"/><rect x="64" y="22" width="192" height="76" rx="3" fill="#2F6B4F"/>${t ? `<text x="160" y="72" font-size="34" ${TXT} fill="#fff" opacity=".9">${t}</text>` : ''}
      <rect x="120" y="106" width="80" height="6" rx="2" fill="#B5651D"/><rect x="206" y="102" width="16" height="5" rx="2" fill="#fff" stroke-width="1.5"/><rect y="140" width="320" height="40" fill="#E8B67A" stroke-opacity=".3"/><path d="M0 140 H320 M0 160 H320" stroke-width="2" stroke-opacity=".3"/>`,
    lab: (o = {}) => `${bg('#EAF6FF')}<rect x="20" y="44" width="130" height="7" rx="2" fill="#B5651D"/>${[[34, '#8FD3FF'], [64, '#FF8FB1'], [96, '#9BE36A'], [126, '#FFD23F']].map(([x, c]) => `<path d="M${x - 5} 18 V28 L${x - 12} 44 H${x + 12} L${x + 5} 28 V18Z" fill="#fff" stroke-width="2.5"/><path d="M${x - 9} 38 L${x - 12} 44 H${x + 12} L${x + 9} 38Z" fill="${c}" stroke-width="2"/>`).join('')}
      ${o.bezOkna ? '' : okno(220, 14)}<rect y="118" width="320" height="10" fill="#C9CED8" stroke-opacity=".3"/><rect y="128" width="320" height="52" fill="#E4E8F0" stroke-opacity=".3"/><path d="M0 118 H320 M0 128 H320 M100 128 V180 M220 128 V180" stroke-opacity=".3"/>`,
    hrad: () => `${bg('#CDEBFF')}${cloud(118, 12, .6)}${sun(36, 26, 12)}<path d="M10 140 V74 h16 v-10 h14 v10 h16 v-10 h14 v10 h16 v-10 h14 v10 h16 V140Z" fill="#D9D3E8"/><path d="M60 140 V114 A12 12 0 0 1 84 114 V140Z" fill="#8C6A4A"/>
      <rect x="226" y="44" width="56" height="96" fill="#D9D3E8"/><path d="M220 48 L254 20 L288 48Z" fill="#FF6B6B"/><path d="M254 22 V11" stroke-width="3"/><path d="M254 11 l15 5 l-15 5Z" fill="#FFD23F" stroke-width="2"/><path d="M248 80 V68 A6 6 0 0 1 260 68 V80Z" fill="#4A3B6B"/>
      <path d="M30 96 h14 M100 110 h14 M238 104 h14 M262 124 h12" stroke="#B8B0CC" stroke-width="2.5"/><rect y="140" width="320" height="40" fill="#8EE07A" stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>`,
    obchod: () => `${bg('#FFF6E6')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 40} 0 H${i * 40 + 40} V18 A20 9 0 0 1 ${i * 40} 18Z" fill="${i % 2 ? '#fff' : '#FF6B6B'}"/>`).join('')}
      ${[52, 92].map(y => `<rect x="14" y="${y}" width="292" height="6" rx="2" fill="#B5651D"/>${[24, 52, 80, 108, 196, 224, 252, 280].map((x, i) => `<rect x="${x}" y="${y - 20 + (i % 2) * 4}" width="20" height="${20 - (i % 2) * 4}" rx="3" fill="${['#FFD23F', '#8FD3FF', '#FF8FB1', '#9BE36A'][(i + y) % 4]}" stroke-width="2"/>`).join('')}`).join('')}
      <rect y="140" width="320" height="40" fill="#D9C8B4" stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>`,
    cesta: () => `${bg('#CDEBFF')}${sun(284, 26, 13)}${cloud(30, 14, .6)}<path d="M0 124 C70 100 140 106 200 118 C250 104 290 104 320 116 V180 H0Z" fill="#B5E8A0" stroke-opacity=".3"/>${tree(40, 132, .8)}${pine(260, 130, .8)}
      <rect y="132" width="320" height="8" fill="#8EE07A" stroke-opacity=".3"/><rect y="140" width="320" height="30" fill="#8C8FA8" stroke-opacity=".3"/><rect y="170" width="320" height="10" fill="#8EE07A" stroke-opacity=".3"/><path d="M0 140 H320 M0 170 H320" stroke-opacity=".3"/><path d="M8 155 H34 M74 155 H100 M140 155 H166 M206 155 H232 M272 155 H298" stroke="#fff" stroke-width="4"/>`,
    digi: () => `${bg('#1D2557')}<path d="${[...Array(9).keys()].map(i => `M${i * 40} 0 V180`).join(' ')} M0 45 H320 M0 90 H320 M0 135 H320" stroke="#2E3A87" stroke-width="2" fill="none"/>
      ${[[30, 30, '#8FD3FF'], [292, 40, '#FF9EC7'], [40, 150, '#9BE36A'], [286, 150, '#FFD23F']].map(([x, y, c], i) => `<g class="twinkle" style="animation-delay:${i * .4}s"><path d="M${x - 8} ${y - 8} L${x - 16} ${y} L${x - 8} ${y + 8} M${x + 8} ${y - 8} L${x + 16} ${y} L${x + 8} ${y + 8}" fill="none" stroke="${c}" stroke-width="3"/></g>`).join('')}`,
    papier: () => `${bg('#F5E6C4')}<rect x="10" y="10" width="300" height="160" rx="10" fill="none" stroke="#C9A46A" stroke-width="3" stroke-dasharray="8 6"/>`,
    telo: (c = '#FFE9F2') => `${bg(c)}${plus(30, 30, '#FF9EC7')}${plus(290, 36, '#FF9EC7', .6)}${plus(272, 156, '#B36BFF', 1)}`,
    mars: () => `${bg('#F2B38A')}<circle cx="270" cy="34" r="10" fill="#FFF3B0" stroke-width="2"/><path d="M0 122 C60 100 120 116 170 104 C230 92 280 110 320 102 V180 H0Z" fill="#D9663A" stroke-opacity=".3"/><rect y="140" width="320" height="40" fill="#C1440E" stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>
      <ellipse cx="60" cy="160" rx="18" ry="5" fill="#9A3209" stroke-width="2"/><ellipse cx="250" cy="166" rx="24" ry="6" fill="#9A3209" stroke-width="2"/><path d="M150 140 l8 -8 l10 8Z" fill="#9A3209"/>`,
    savana: () => `${bg('#FFE9C7')}${sun(60, 34, 20)}<path d="M0 128 C80 112 200 118 320 110 V180 H0Z" fill="#F3D08A" stroke-opacity=".3"/><path d="M270 140 C272 120 266 104 270 88" fill="none" stroke-width="5"/><path d="M234 92 C250 72 300 72 312 92Z" fill="#7FB04A"/><rect y="140" width="320" height="40" fill="#E8C27A" stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>`,
  };
  const P = PROSTR; KRE.P = P;
  const helma = c => `<path d="M-16 -54 A16 15 0 0 1 16 -54 H18 V-50 H-18Z" fill="${c}"/>`;
  // ---- vlastné kresby (bez emoji): O = stojí na zemi (počiatok dole v strede, s tieňom), L = voľne (počiatok v strede)
  const at = (x, y, s, v) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${v}</g>`;
  const an = (a, d, v) => a ? `<g class="${a}" style="animation-delay:${d}s">${v}</g>` : v;
  const tien = (x, y, w) => `<ellipse cx="${x}" cy="${y + 2}" rx="${w}" ry="5" fill="${INK}" opacity=".15" stroke="none"/>`;
  const O = (w, v) => (x, y, s = 1, a = 'bob', d = 0) => tien(x, y, w * s) + at(x, y, s, an(a, d, v));
  const L = v => (x, y, s = 1, a = 'bob', d = 0) => at(x, y, s, an(a, d, v));
  const oci = (x1, x2, y, r = 2) => `<g class="blink">${dot(x1, y, r)}${dot(x2, y, r)}</g>`;
  const kolesa = (...xs) => xs.map(x => `<circle cx="${x}" cy="-8" r="8" fill="${INK}"/><circle cx="${x}" cy="-8" r="3" fill="#fff" stroke="none"/>`).join('');
  const chlpy = [[-18, -30, 12], [-4, -36, 13], [10, -32, 12], [-14, -20, 11], [2, -20, 12], [14, -22, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const hydina = (c, kohut) => O(22, `<path d="M-6 0 V-12 M6 0 V-12 M-10 0 H-2 M2 0 H10" stroke="#FF9F1C" stroke-width="3"/>
    ${kohut ? '<path d="M-16 -32 C-34 -36 -38 -52 -28 -54 C-28 -44 -22 -38 -14 -36Z" fill="#FF9F1C"/><path d="M-18 -28 C-36 -40 -32 -60 -20 -58 C-24 -48 -20 -40 -14 -36Z" fill="#2FBF71"/>' : `<path d="M-20 -28 C-32 -38 -30 -50 -22 -46 C-26 -40 -22 -34 -16 -32Z" fill="${c}"/>`}
    <ellipse cx="0" cy="-24" rx="22" ry="15" fill="${c}"/><path d="M-10 -26 C-4 -16 8 -18 10 -26" fill="none" stroke-width="2.5"/><path d="M8 -53 q1 -8 5 -3 q3 -8 6 -1 q5 -4 4 4Z" fill="#FF5A5F" stroke-width="2"/>
    <circle cx="14" cy="-42" r="11" fill="${c}"/><path d="M24 -45 L32 -42 L24 -39Z" fill="#FFB300" stroke-width="2"/><path d="M22 -36 q3 6 -2 7" fill="#FF5A5F" stroke-width="2"/><g class="blink">${dot(17, -45, 2)}</g>`);
  const voz = (c, telo, kolesaX = [-24, 24]) => O(42, `${telo}${kolesa(...kolesaX)}`);
  const boxAuto = (c, extra = '') => `<path d="M-42 -10 V-50 H16 V-10Z" fill="${c}"/><path d="M16 -10 V-38 H30 L40 -26 V-10Z" fill="${c}"/><path d="M20 -34 H29 L35 -26 H20Z" fill="#BFE7FF" stroke-width="2"/>${extra}<path d="M38 -16 h4" stroke="#FFD23F" stroke-width="4"/>`;
  const K = {
    krava: O(36, `<path d="M-32 -38 C-42 -36 -42 -24 -38 -18" fill="none"/>${[-26, -12, 6, 18].map(x => `<rect x="${x}" y="-20" width="8" height="20" rx="3" fill="#fff"/>`).join('')}
      <rect x="-34" y="-48" width="62" height="32" rx="15" fill="#fff"/><path d="M-20 -48 C-18 -38 -8 -38 -6 -48Z M2 -32 C6 -24 16 -26 14 -34 C10 -38 4 -36 2 -32Z" fill="${INK}"/>
      <path d="M22 -66 L18 -74 M44 -66 L48 -74"/><ellipse cx="15" cy="-60" rx="6" ry="4" fill="#FFB3C7"/><ellipse cx="51" cy="-60" rx="6" ry="4" fill="#FFB3C7"/>
      <rect x="18" y="-68" width="30" height="30" rx="12" fill="#fff"/><ellipse cx="33" cy="-44" rx="13" ry="8" fill="#FFB3C7"/>${dot(29, -44, 1.6)}${dot(37, -44, 1.6)}${oci(27, 39, -57, 2.2)}`),
    sliepka: hydina('#fff'), kohut: hydina('#FFE3BD', true),
    ovca: O(28, `${[-16, -4, 8].map(x => `<rect x="${x}" y="-14" width="6" height="14" rx="2" fill="${INK}"/>`).join('')}<g fill="#fff">${chlpy}</g><g fill="#fff" stroke="none">${chlpy}</g>
      <ellipse cx="17" cy="-40" rx="5" ry="3" fill="#5B4A6B"/><ellipse cx="26" cy="-32" rx="10" ry="12" fill="#5B4A6B"/><circle cx="22" cy="-34" r="2.2" fill="#fff" stroke="none"/><circle cx="30" cy="-34" r="2.2" fill="#fff" stroke="none"/>`),
    kuriatko: O(16, `<circle cx="0" cy="-24" r="13" fill="#FFE27A"/><path d="M-4 -37 q4 -6 6 0" fill="none" stroke-width="2"/><path d="M8 -24 L15 -22 L8 -19Z" fill="#FF9F1C" stroke-width="2"/><g class="blink">${dot(4, -27, 1.8)}</g>
      <path d="M-16 -12 L-10 -18 L-4 -12 L2 -18 L8 -12 L14 -18 L16 -12 C16 -2 8 0 0 0 C-8 0 -16 -2 -16 -12Z" fill="#fff"/>`),
    pes: O(18, `<path d="M12 -8 C26 -10 28 -22 22 -28" fill="none" stroke-width="4"/><path d="M-15 0 C-17 -18 -10 -30 0 -30 C10 -30 17 -18 15 0Z" fill="#C98A4B"/><path d="M-6 0 V-12 M5 0 V-12" stroke-width="2.5"/>
      <circle cx="0" cy="-42" r="14" fill="#C98A4B"/><path d="M-11 -53 C-24 -49 -22 -34 -15 -33Z M11 -53 C24 -49 22 -34 15 -33Z" fill="#8B5A2B"/><ellipse cx="0" cy="-36" rx="7.5" ry="5.5" fill="#F3D9B1"/>${dot(0, -39, 2.6)}${oci(-5, 5, -46)}<path d="M-3 -33 q3 3 6 0" fill="none" stroke-width="2"/>`),
    macka: O(17, `<path d="M12 -4 C28 -4 30 -20 22 -26" fill="none" stroke-width="7"/><path d="M12 -4 C28 -4 30 -20 22 -26" fill="none" stroke="#FFB060" stroke-width="3"/><path d="M-12 -46 L-11 -58 L-3 -51Z M12 -46 L11 -58 L3 -51Z" fill="#FFB060"/>
      <path d="M-14 0 C-16 -18 -10 -28 0 -28 C10 -28 16 -18 14 0Z" fill="#FFB060"/><circle cx="0" cy="-40" r="13" fill="#FFB060"/>${oci(-5, 5, -42)}<path d="M-2 -37 H2 L0 -35Z" fill="#FF8FB1" stroke-width="1.5"/>
      <path d="M-6 -36 H-16 M-6 -34 L-15 -31 M6 -36 H16 M6 -34 L15 -31" stroke-width="1.5"/><path d="M-6 -12 C-2 -8 2 -8 6 -12" fill="none" stroke="#E08A3A" stroke-width="2.5"/>`),
    vevericka: O(16, `<path d="M6 -6 C30 -6 34 -32 24 -46 C16 -56 2 -50 8 -42 C16 -36 20 -22 6 -18Z" fill="#D9823B"/><ellipse cx="-4" cy="-14" rx="11" ry="14" fill="#E89A4B"/><path d="M-12 -42 L-11 -49 L-6 -43Z" fill="#E89A4B"/>
      <circle cx="-8" cy="-34" r="9" fill="#E89A4B"/><ellipse cx="-4" cy="-12" rx="6" ry="8" fill="#F8D9B0" stroke="none"/><g class="blink">${dot(-11, -36, 1.8)}</g>${dot(-17, -32, 1.5)}<circle cx="-14" cy="-20" r="4.5" fill="#9A6234" stroke-width="2"/>`),
    jelen: O(32, `${[-26, -16, 10, 20].map(x => `<rect x="${x}" y="-22" width="5" height="22" fill="#B5733C"/>`).join('')}<rect x="-30" y="-46" width="58" height="26" rx="13" fill="#C98A4B"/>
      ${[[-18, -38], [-6, -40], [6, -36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#F3D9B1" stroke="none"/>`).join('')}<path d="M26 -72 L22 -86 M23 -80 L16 -84 M33 -73 L37 -88 M36 -82 L43 -86" stroke="#8B5A2B" stroke-width="3"/>
      <path d="M14 -42 L22 -64 L32 -60 L28 -38Z" fill="#C98A4B"/><ellipse cx="33" cy="-66" rx="12" ry="8" fill="#C98A4B"/>${dot(44, -66, 2.4)}<g class="blink">${dot(32, -69, 1.8)}</g>`),
    kacka: O(20, `<path d="M-4 0 V-6 M6 0 V-6" stroke="#FF9F1C" stroke-width="3"/><path d="M-20 -18 L-30 -24 L-24 -12Z" fill="#FFD23F"/><ellipse cx="-4" cy="-16" rx="19" ry="12" fill="#FFD23F"/>
      <circle cx="12" cy="-32" r="10" fill="#FFD23F"/><path d="M20 -33 C29 -35 31 -28 21 -27Z" fill="#FF9F1C" stroke-width="2"/><g class="blink">${dot(14, -35, 1.8)}</g><path d="M-12 -18 C-6 -10 4 -12 6 -18" fill="none" stroke-width="2.5"/>`),
    slon: O(36, `<path d="M-32 -46 C-40 -44 -40 -34 -38 -30" fill="none"/>${[-26, -12, 2, 14].map(x => `<rect x="${x}" y="-24" width="11" height="24" rx="3" fill="#A9B3C9"/>`).join('')}<rect x="-34" y="-64" width="62" height="44" rx="20" fill="#A9B3C9"/>
      <circle cx="28" cy="-58" r="18" fill="#A9B3C9"/><path d="M42 -52 C52 -40 48 -26 56 -18" fill="none" stroke-width="11"/><path d="M42 -52 C52 -40 48 -26 56 -18" fill="none" stroke="#A9B3C9" stroke-width="5"/>
      <path d="M16 -72 C0 -74 -2 -46 16 -42Z" fill="#C5CCDD"/><g class="blink">${dot(34, -64, 2.4)}</g><path d="M38 -46 q6 5 11 1" fill="#fff" stroke-width="2"/>`),
    mys: O(14, `<path d="M-14 -5 C-26 -5 -26 -16 -34 -13" fill="none" stroke="#FF9EC7" stroke-width="2.5"/><path d="M-16 0 C-16 -18 4 -24 14 -10 C18 -4 16 0 10 0Z" fill="#C9CED8"/><circle cx="2" cy="-19" r="7" fill="#FFB3C7"/><g class="blink">${dot(9, -12, 1.8)}</g>${dot(17, -7, 1.8)}`),
    /* nosorožec: štyri nohy s nechtami, záhyby kože, hlava dole vpredu, veľký roh na nose a menší za ním, ucho hore za očami */
    nosorozec: O(40, `${[[-20, '#7E8798'], [14, '#7E8798'], [-29, '#9AA3B5'], [23, '#9AA3B5']].map(([x, c]) => `<path d="M${x - 6} -22 V-2 Q${x - 6} 0 ${x - 4} 0 H${x + 4} Q${x + 6} 0 ${x + 6} -2 V-22Z" fill="${c}"/><path d="M${x - 4} 0 q1.3 -3 2.6 0 M${x - 1.3} 0 q1.3 -3 2.6 0 M${x + 1.4} 0 q1.3 -3 2.6 0" fill="#F3EAD8" stroke-width="1.4"/>`).join('')}
      <path d="M-37 -34 C-44 -30 -45 -22 -43 -17" fill="none" stroke-width="2.5"/><path d="M-43 -19 q-4 3 -1 8 q2 -3 4 -1 q1 -5 -3 -7Z" fill="#5E6678" stroke-width="2"/>
      <path d="M-38 -30 C-40 -46 -26 -55 -6 -55 C12 -55 26 -49 30 -41 C34 -33 32 -22 24 -18 C6 -14 -24 -14 -34 -18 C-38 -22 -38 -26 -38 -30Z" fill="#9AA3B5"/><path d="M-30 -22 C-16 -18 10 -18 22 -21 C12 -24 -18 -24 -30 -22Z" fill="#B7BFCE" ${N}/>
      <path d="M-14 -52 C-19 -40 -19 -28 -15 -19 M-24 -48 C-26 -42 -26 -36 -24 -32 M10 -51 C7 -44 7 -38 9 -34" fill="none" stroke="#6E7789" stroke-width="2"/><path d="M-30 -44 Q-18 -54 -2 -53" fill="none" stroke="#C3CAD8" stroke-width="3"/>
      <path d="M29 -48 L26 -60 L35 -51Z" fill="#9AA3B5" stroke-width="2.5"/><path d="M29.5 -51 L28 -56 L32 -52Z" fill="#FFB3C7" ${N}/>
      <path d="M22 -45 C30 -50 42 -48 50 -40 C56 -34 61 -28 61 -24 C61 -18 53 -16 45 -18 L31 -22 C24 -26 20 -34 22 -45Z" fill="#9AA3B5"/><path d="M27 -26 Q36 -22 44 -24" fill="none" stroke="#6E7789" stroke-width="1.8"/>
      <path d="M50 -35 C52 -45 55 -53 59 -60 C59 -50 61 -40 58 -31Z" fill="#F3EAD8"/><path d="M53 -40 Q55 -47 57 -52" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M40 -44 C41 -48 43 -52 46 -54 C46 -50 47 -46 46 -42Z" fill="#F3EAD8" stroke-width="2.5"/>
      <g class="blink">${dot(37, -36, 2.3)}</g><path d="M33.5 -40 q3.5 -2.5 7 -.5" fill="none" stroke-width="1.6"/><circle cx="56.5" cy="-25" r="1.2" fill="${INK}" ${N}/><path d="M52 -20 q4 2 7.5 -.5" fill="none" stroke-width="1.8"/><ellipse cx="44" cy="-29" rx="3.2" ry="1.9" fill="#FF8FB1" opacity=".75" ${N}/>`),
    panda: O(18, `<circle cx="-12" cy="-50" r="6" fill="${INK}"/><circle cx="12" cy="-50" r="6" fill="${INK}"/><path d="M-16 0 C-18 -20 -10 -30 0 -30 C10 -30 18 -20 16 0Z" fill="#fff"/><path d="M-16 -20 C-24 -16 -22 -6 -14 -8Z M16 -20 C24 -16 22 -6 14 -8Z" fill="${INK}"/>
      <ellipse cx="-8" cy="-2" rx="7" ry="5" fill="${INK}"/><ellipse cx="8" cy="-2" rx="7" ry="5" fill="${INK}"/><circle cx="0" cy="-41" r="14" fill="#fff"/><ellipse cx="-6" cy="-42" rx="4" ry="5" fill="${INK}" transform="rotate(20 -6 -42)"/><ellipse cx="6" cy="-42" rx="4" ry="5" fill="${INK}" transform="rotate(-20 6 -42)"/>
      <circle cx="-6" cy="-43" r="1.4" fill="#fff" stroke="none"/><circle cx="6" cy="-43" r="1.4" fill="#fff" stroke="none"/>${dot(0, -36, 2)}<path d="M-3 -32 q3 2 6 0" fill="none" stroke-width="1.5"/>`),
    zaba: O(18, `<ellipse cx="-12" cy="-4" rx="9" ry="5" fill="#4CD07D"/><ellipse cx="12" cy="-4" rx="9" ry="5" fill="#4CD07D"/><ellipse cx="0" cy="-14" rx="18" ry="13" fill="#4CD07D"/><circle cx="-8" cy="-27" r="7" fill="#4CD07D"/><circle cx="8" cy="-27" r="7" fill="#4CD07D"/>
      <circle cx="-8" cy="-28" r="3.5" fill="#fff" stroke-width="1.5"/><circle cx="8" cy="-28" r="3.5" fill="#fff" stroke-width="1.5"/>${oci(-8, 8, -28, 1.7)}<path d="M-8 -14 q8 6 16 0" fill="none" stroke-width="2.5"/>`),
    skrecok: O(16, `<circle cx="-10" cy="-26" r="5" fill="#F2A541"/><circle cx="10" cy="-26" r="5" fill="#F2A541"/><ellipse cx="0" cy="-14" rx="18" ry="14" fill="#F2A541"/><ellipse cx="0" cy="-10" rx="11" ry="9" fill="#FFF0D9" stroke="none"/>${oci(-6, 6, -18, 1.8)}${dot(0, -14, 1.6)}`),
    papagaj: L(`<path d="M-4 18 L-8 40 L2 38Z M2 18 L4 40 L10 36Z" fill="#4C7DFF"/><ellipse cx="0" cy="4" rx="12" ry="17" fill="#FF5A5F"/><path d="M-10 0 C-16 10 -10 20 -2 20 C-6 12 -6 6 -10 0Z" fill="#FFD23F" stroke-width="2"/>
      <circle cx="2" cy="-14" r="10" fill="#FF5A5F"/><path d="M8 -16 C18 -16 16 -6 10 -6 C12 -10 10 -12 8 -12Z" fill="#FFE3BD" stroke-width="2"/><circle cx="2" cy="-16" r="3.5" fill="#fff" stroke-width="1.5"/>${dot(3, -16, 1.6)}`),
    opica: L(`<path d="M-6 0 C-10 14 -12 24 -10 34 M6 0 C10 14 12 24 10 34" fill="none" stroke-width="7"/><path d="M-6 0 C-10 14 -12 24 -10 34 M6 0 C10 14 12 24 10 34" fill="none" stroke="#A0703F" stroke-width="3.5"/>
      <path d="M8 62 C22 66 26 52 18 48" fill="none" stroke-width="3"/><ellipse cx="0" cy="52" rx="12" ry="14" fill="#A0703F"/><circle cx="-13" cy="24" r="5" fill="#F3D9B1"/><circle cx="13" cy="24" r="5" fill="#F3D9B1"/><circle cx="0" cy="26" r="13" fill="#A0703F"/>
      <ellipse cx="0" cy="30" rx="9" ry="7" fill="#F3D9B1"/>${oci(-4, 4, 24, 1.8)}<path d="M-3 32 q3 3 6 0" fill="none" stroke-width="1.8"/><circle cx="-6" cy="0" r="3.5" fill="#F3D9B1" stroke-width="2"/><circle cx="6" cy="0" r="3.5" fill="#F3D9B1" stroke-width="2"/>`),
    orol: L(`<path d="M0 0 C-14 -8 -30 -10 -46 -4 C-34 0 -22 4 -8 6Z M0 0 C14 -8 30 -10 46 -4 C34 0 22 4 8 6Z" fill="#8B5A2B"/><ellipse cx="0" cy="4" rx="8" ry="12" fill="#A0703F"/><path d="M-6 14 L0 22 L6 14Z" fill="#8B5A2B"/>
      <circle cx="0" cy="-8" r="7" fill="#fff"/><path d="M3 -8 L10 -6 L4 -3Z" fill="#FFB300" stroke-width="1.5"/>${dot(1, -10, 1.5)}`),
    holubica: L(`<path d="M-4 0 C-14 -14 -30 -16 -36 -10 C-26 -6 -16 0 -10 4Z" fill="#fff"/><path d="M-22 14 L-20 4 C-10 -6 10 -6 18 -2 C22 -8 30 -8 30 -2 L36 0 L30 2 C28 10 10 14 -6 10Z" fill="#fff"/>${dot(26, -3, 1.6)}
      <path d="M36 0 C42 2 46 6 48 10" fill="none" stroke="#3E9B4F" stroke-width="2"/><ellipse cx="44" cy="4" rx="3.5" ry="1.8" fill="#7FCB6A" stroke-width="1"/><ellipse cx="47" cy="9" rx="3.5" ry="1.8" fill="#7FCB6A" stroke-width="1"/>`),
    ryba: (c = '#FF9F1C') => L(`<path d="M-16 0 L-28 -10 V10Z" fill="${c}"/><path d="M-18 0 C-10 -14 12 -14 18 0 C12 14 -10 14 -18 0Z" fill="${c}"/><path d="M-2 -10 C2 -4 2 4 -2 10" fill="none" stroke="#fff" stroke-width="3"/><g class="blink">${dot(9, -3, 2)}</g>`),
    korytnacka: L(`<ellipse cx="-16" cy="8" rx="9" ry="4" fill="#7FCB6A" transform="rotate(30 -16 8)"/><ellipse cx="16" cy="9" rx="9" ry="4" fill="#7FCB6A" transform="rotate(-30 16 9)"/><circle cx="30" cy="-2" r="9" fill="#7FCB6A"/><g class="blink">${dot(33, -4, 1.8)}</g>
      <path d="M-26 4 C-24 -22 22 -24 24 4Z" fill="#3E9B4F"/><path d="M-14 3 L-9 -10 H6 L12 3 M-9 -10 L-14 -16 M6 -10 L11 -16" fill="none" stroke-width="2"/><path d="M-28 4 H26" stroke-width="3"/>`),
    velryba: L(`<path d="M42 -6 L62 -22 L58 2Z" fill="#4C7DFF"/><path d="M-50 0 C-50 -24 -20 -34 10 -30 C34 -26 50 -12 46 4 C42 18 -40 20 -50 0Z" fill="#4C7DFF"/><path d="M-46 6 C-20 16 20 16 40 8 C30 16 -36 18 -46 6Z" fill="#BFE7FF" stroke-width="2"/>
      <g class="blink">${dot(-30, -8, 2.6)}</g><path d="M-44 0 q8 5 16 0" fill="none" stroke-width="2.5"/><g class="steam"><path d="M-18 -32 C-20 -42 -28 -46 -32 -48 M-18 -32 C-16 -42 -8 -46 -4 -48" fill="none" stroke="#8FD3FF" stroke-width="3"/></g>`),
    // jedlo
    jablko: O(14, `<path d="M0 -26 C-2 -32 0 -36 3 -38" fill="none" stroke-width="2.5"/><path d="M2 -32 C8 -38 16 -34 14 -30 C10 -28 4 -30 2 -32Z" fill="#4CD07D" stroke-width="2"/><path d="M0 -26 C-6 -32 -18 -30 -18 -16 C-18 -4 -8 2 0 -2 C8 2 18 -4 18 -16 C18 -30 6 -32 0 -26Z" fill="#FF5A5F"/>${face(0, -14, .6)}`),
    hruska: O(13, `<path d="M0 -36 V-42" stroke-width="2.5"/><path d="M0 -36 C-6 -36 -6 -26 -10 -20 C-16 -12 -12 0 0 0 C12 0 16 -12 10 -20 C6 -26 6 -36 0 -36Z" fill="#C9E05A"/>${face(0, -12, .55)}`),
    mrkva: O(9, `<path d="M-2 -40 C-8 -50 -4 -54 0 -46 C2 -54 8 -52 4 -42" fill="#4CD07D" stroke-width="2"/><path d="M-9 -40 H9 L2 0 H-2Z" fill="#FF9F1C"/><path d="M-6 -30 H-1 M2 -20 H5 M-4 -12 H0" stroke-width="2"/>`),
    // 5.14: bochník bez tváre: kôrka, tieň, zárezy a odlesk
    chlieb: O(32, `<path d="M-31 0 C-36 -14 -31 -28 -15 -32 C-5 -34 6 -34 16 -32 C31 -28 36 -14 31 0 Q0 6 -31 0Z" fill="#D9963B"/><path d="M-28 -3 Q0 3 28 -3 C30 -7 30 -11 28 -14 Q0 -8 -28 -14 C-30 -11 -30 -7 -28 -3Z" fill="#B8742A" stroke="none" opacity=".55"/>${[-21, -4, 13].map(dx => `<path d="M${dx} -27 Q${dx + 5} -21 ${dx + 2} -12 Q${dx + 11} -18 ${dx + 9} -28Z" fill="#F7D493" stroke-width="2"/>`).join('')}<path d="M-27 -20 q3 -6 9 -9" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55"/>`),
    mlieko: O(11, `<rect x="-7" y="-48" width="14" height="7" rx="2" fill="#4C7DFF"/><path d="M-10 0 V-26 L-6 -34 V-42 H6 V-34 L10 -26 V0Z" fill="#fff"/><rect x="-10" y="-24" width="20" height="12" fill="#8FD3FF" stroke-width="2"/>`),
    jahoda: O(12, `<path d="M0 0 C-12 -6 -14 -22 -6 -26 C-2 -28 2 -28 6 -26 C14 -22 12 -6 0 0Z" fill="#FF5A5F"/><path d="M-8 -26 L-4 -32 L0 -27 L4 -32 L8 -26Z" fill="#4CD07D" stroke-width="2"/>${[[-5, -18], [3, -20], [-1, -10], [6, -12], [-7, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#FFE27A" stroke="none"/>`).join('')}`),
    /* pizza: kúsok leží na tanieriku (spodok na y = 0), nič nepretína stôl */
    pizza: O(26, `<ellipse cx="0" cy="-3" rx="27" ry="5" fill="#fff"/><path d="M-20 -4 Q0 -9 20 -4 L3 -42Z" fill="#FFD23F"/><path d="M-22 -2 Q0 -11 22 -2 L21 -7 Q0 -15 -21 -7Z" fill="#D9963B"/><path d="M-8 -17 q-2 4 1 6" fill="none" stroke="#F3B53B" stroke-width="2"/>
      <circle cx="-5" cy="-15" r="3.6" fill="#E0533F" stroke-width="2"/><circle cx="8" cy="-17" r="3.2" fill="#E0533F" stroke-width="2"/><circle cx="2" cy="-29" r="2.6" fill="#E0533F" stroke-width="1.6"/><path d="M14 -10 q2 4 1 7" fill="none" stroke="#FFD23F" stroke-width="3"/>`),
    tanier: L(`<ellipse rx="26" ry="9" fill="#fff"/><ellipse rx="16" ry="5" fill="none" stroke-width="2"/><path d="M-34 -10 V8 M-38 -10 V-4 Q-34 0 -30 -4 V-10 M34 -10 C40 -6 40 0 34 2 V8" fill="none" stroke-width="2.5"/>`),
    torta: O(24, `<rect x="-24" y="-24" width="48" height="24" rx="4" fill="#FFB3C7"/><rect x="-18" y="-40" width="36" height="16" rx="4" fill="#fff"/><path d="M-24 -16 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0" fill="none" stroke="#fff" stroke-width="3"/>
      ${[-8, 0, 8].map(x => `<rect x="${x - 1.5}" y="-50" width="3" height="10" fill="#8FD3FF" stroke-width="1.5"/><g class="flame"><path d="M${x} -58 C${x + 3} -54 ${x + 2} -51 ${x} -51 C${x - 2} -51 ${x - 3} -54 ${x} -58Z" fill="#FFB300" stroke-width="1.5"/></g>`).join('')}`),
    misa: O(18, `<ellipse cx="0" cy="-14" rx="18" ry="4" fill="#C98A4B"/><path d="M-18 -14 H18 C18 -4 10 0 0 0 C-10 0 -18 -4 -18 -14Z" fill="#FF8FB1"/><path d="M-6 -6 H6" stroke="#fff" stroke-width="2"/>`),
    lizanka: L(`<path d="M0 0 V24" stroke-width="3"/><circle r="10" fill="#FF6FA8"/><path d="M0 -6 A6 6 0 1 1 -6 0" fill="none" stroke="#fff" stroke-width="2.5"/>`),
    // doma
    gauc: O(46, `<path d="M-38 -6 V0 M38 -6 V0" stroke-width="4"/><rect x="-40" y="-50" width="80" height="26" rx="9" fill="#6B93FF"/><rect x="-34" y="-30" width="68" height="22" rx="5" fill="#4C7DFF"/><path d="M0 -30 V-8" stroke-width="2"/>
      <rect x="-48" y="-38" width="16" height="32" rx="7" fill="#4C7DFF"/><rect x="32" y="-38" width="16" height="32" rx="7" fill="#4C7DFF"/><rect x="-26" y="-46" width="18" height="14" rx="5" fill="#FFD23F" stroke-width="2"/>`),
    kvetinac: O(14, `<path d="M0 -20 C-6 -32 -16 -38 -22 -38 C-20 -28 -10 -22 0 -20Z" fill="#4CD07D"/><path d="M0 -22 C6 -36 14 -44 22 -44 C20 -32 10 -24 0 -22Z" fill="#2FBF71"/><path d="M0 -20 C-2 -34 0 -44 2 -52 C6 -42 6 -30 0 -20Z" fill="#7FDB8F"/><path d="M-12 -20 H12 L9 0 H-9Z" fill="#E07B4A"/>`),
    metla: O(14, `<path d="M0 -76 V-22" stroke-width="7"/><path d="M0 -76 V-22" stroke="#C98A4B" stroke-width="3.5"/><path d="M-6 -24 H6 L15 0 H-15Z" fill="#FFD23F"/><path d="M-5 -12 L-8 0 M0 -12 V0 M5 -12 L8 0" stroke-width="1.5"/>`),
    medvedik: O(18, `<circle cx="-11" cy="-46" r="6" fill="#B5733C"/><circle cx="11" cy="-46" r="6" fill="#B5733C"/><ellipse cx="0" cy="-14" rx="15" ry="14" fill="#B5733C"/><ellipse cx="0" cy="-12" rx="8" ry="7" fill="#F3D9B1" stroke="none"/>
      <circle cx="-14" cy="-4" r="6" fill="#B5733C"/><circle cx="14" cy="-4" r="6" fill="#B5733C"/><circle cx="0" cy="-37" r="13" fill="#B5733C"/><ellipse cx="0" cy="-33" rx="6" ry="4.5" fill="#F3D9B1"/>${dot(0, -35, 2)}${oci(-5, 5, -40, 1.8)}`),
    batoh: O(18, `<path d="M-10 -40 C-10 -50 10 -50 10 -40" fill="none" stroke-width="4"/><rect x="-18" y="-42" width="36" height="42" rx="10" fill="#FF5A5F"/><rect x="-12" y="-20" width="24" height="16" rx="5" fill="#FF8A8F"/><path d="M-5 -12 H5" stroke-width="2.4"/><path d="M-12 -34 q12 8 24 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".5"/>`),
    balon: L(`<path d="M0 22 C-4 30 4 34 0 46" fill="none" stroke-width="2"/><ellipse cx="0" cy="0" rx="17" ry="20" fill="#FF5A5F"/><path d="M-3 20 H3 L0 24Z" fill="#FF5A5F" stroke-width="2"/><path d="M-9 -8 C-8 -13 -5 -15 -2 -16" fill="none" stroke="#fff" stroke-width="2.5"/>`),
    budik: O(18, `<circle cx="-12" cy="-40" r="6" fill="#FF5A5F"/><circle cx="12" cy="-40" r="6" fill="#FF5A5F"/><path d="M-10 -6 L-14 0 M10 -6 L14 0"/><circle cx="0" cy="-24" r="18" fill="#4AA3DF"/><circle cx="0" cy="-24" r="13" fill="#fff"/><path d="M0 -24 V-33 M0 -24 L6 -21" stroke-width="2.5"/>${dot(0, -24, 2)}`),
    dazdnik: L(`<path d="M0 -2 V30 C0 36 -8 36 -8 30" fill="none" stroke-width="3"/><path d="M-34 0 C-34 -24 34 -24 34 0 C28 -6 18 -6 12 0 C6 -6 -6 -6 -12 0 C-18 -6 -28 -6 -34 0Z" fill="#B36BFF"/><path d="M0 -20 V-24" stroke-width="3"/><path d="M-12 0 C-10 -12 -4 -18 0 -20 C4 -18 10 -12 12 0" fill="none" stroke-width="2"/>`),
    snehuliak: O(22, `<path d="M-16 -24 L-30 -34 M16 -24 L30 -32" stroke="#9A6234" stroke-width="3"/><circle cx="0" cy="-16" r="18" fill="#fff"/><circle cx="0" cy="-44" r="13" fill="#fff"/><rect x="-14" y="-57" width="28" height="5" rx="2" fill="${INK}"/><rect x="-9" y="-71" width="18" height="15" rx="2" fill="${INK}"/>
      <path d="M0 -42 L13 -40 L0 -38Z" fill="#FF9F1C" stroke-width="1.5"/>${oci(-5, 5, -47, 1.8)}<path d="M-12 -34 C-6 -30 6 -30 12 -34 L11 -28 C4 -26 -4 -26 -11 -28Z" fill="#FF5A5F" stroke-width="2"/>${dot(0, -20, 2)}${dot(0, -11, 2)}`),
    sarkan: L(`<path d="M0 28 C-6 38 6 44 0 54" fill="none" stroke-width="2"/><path d="M-5 38 L5 42 M-5 48 L5 46" stroke="#FF5A5F" stroke-width="4"/><path d="M0 -24 L18 0 L0 28 L-18 0Z" fill="#FFD23F"/><path d="M0 -24 V28 M-18 0 H18" stroke-width="2"/>${face(0, -4, .5)}`),
    tricko: L(`<path d="M-10 -20 L-26 -12 L-20 0 L-14 -4 V20 H14 V-4 L20 0 L26 -12 L10 -20 C6 -14 -6 -14 -10 -20Z" fill="#4C7DFF"/><path d="M-4 0 L0 6 L4 0" fill="none" stroke="#fff" stroke-width="2.5"/>`),
    bunda: L(`<path d="M-10 -22 L-26 -12 L-24 22 H-14 V-2 V24 H14 V-2 V22 H24 L26 -12 L10 -22 C6 -16 -6 -16 -10 -22Z" fill="#FF9F1C"/><path d="M0 -16 V24" stroke-width="2.5"/><circle cx="-5" cy="2" r="1.8" fill="${INK}"/><circle cx="-5" cy="12" r="1.8" fill="${INK}"/>`),
    tenisky: O(18, `<path d="M-18 0 V-10 C-18 -16 -10 -16 -6 -12 L10 -6 C16 -4 18 0 18 0Z" fill="#FF5A5F"/><path d="M-18 0 H18" stroke-width="4"/><path d="M-8 -12 L-4 -8 M-4 -14 L0 -10" stroke-width="2"/>`),
    trojuholnik: O(18, `<path d="M-20 0 L0 -36 L20 0Z" fill="#FFD23F"/>${face(0, -12, .6)}`),
    stvorec: O(17, `<rect x="-17" y="-34" width="34" height="34" rx="4" fill="#4C7DFF"/>${face(0, -17, .6)}`),
    kruh: O(17, `<circle cx="0" cy="-18" r="18" fill="#FF5A5F"/>${face(0, -18, .6)}`),
    paleta: L(`<path d="M-26 0 C-26 -18 -6 -24 10 -20 C26 -16 30 0 20 6 C12 10 14 0 6 2 C0 4 4 14 -6 16 C-18 18 -26 10 -26 0Z" fill="#F3D2A2"/>${[[-14, -6, '#FF5A5F'], [-2, -14, '#FFD23F'], [12, -10, '#4C7DFF'], [-14, 6, '#2FBF71']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke-width="1.5"/>`).join('')}`),
    stetec: L(`<g transform="rotate(30)"><rect x="-3" y="-30" width="6" height="32" rx="2" fill="#B5651D"/><rect x="-4" y="0" width="8" height="7" fill="#C9CED8"/><path d="M-4 7 C-4 15 0 19 0 22 C0 19 4 15 4 7Z" fill="#FF5A5F"/></g>`),
    /* dlaň ukazuje tri prsty (ukazovák, prostredník, prstenník), malíček a palec sú zohnuté, rukáv dole */
    dlan: L(`${[[-13, -32], [-4, -37], [5, -33]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8.5" height="${-y}" rx="4.25" fill="#FFD2B0"/><ellipse cx="${x + 4.25}" cy="${y + 4.5}" rx="2.4" ry="2.8" fill="#FFF0E4" ${N}/>`).join('')}
      <path d="M-15 24 C-17 12 -16 2 -14 -6 H14 C17 0 17 12 14 24Z" fill="#FFD2B0"/><path d="M13 -6 C19 -6 20 2 14 4" fill="#F5BE97" stroke-width="2.5"/><path d="M-16 4 C-8 0 2 1 8 6 C9 10 6 13 2 12 C-4 11 -10 12 -15 14Z" fill="#FFD2B0" stroke-width="2.5"/><ellipse cx="4" cy="8" rx="2.6" ry="2" fill="#FFF0E4" ${N}/>
      <path d="M-8.5 -6 V-1 M0 -6 V-1 M9 -6 V-1" stroke="#E0A27A" stroke-width="1.5"/><rect x="-18" y="22" width="36" height="22" rx="4" fill="#4C7DFF"/><path d="M-18 28 H18" stroke="#8FB0FF" stroke-width="2"/>`),
    // doprava
    auto: (c = '#FF5A5F') => O(40, `<path d="M-38 -10 V-24 C-38 -28 -34 -30 -30 -30 L-20 -30 L-12 -44 H14 L24 -30 H32 C36 -30 38 -26 38 -22 V-10Z" fill="${c}"/><path d="M-9 -40 H0 V-30 H-15Z M4 -40 H12 L19 -30 H4Z" fill="#BFE7FF" stroke-width="2"/><path d="M34 -22 h4" stroke="#FFD23F" stroke-width="4"/>${kolesa(-22, 22)}`),
    policia: O(40, `<rect x="-6" y="-52" width="12" height="7" rx="2" fill="#4C7DFF"/><path d="M-38 -10 V-24 C-38 -28 -34 -30 -30 -30 L-20 -30 L-12 -44 H14 L24 -30 H32 C36 -30 38 -26 38 -22 V-10Z" fill="#fff"/><path d="M-38 -20 H38" stroke="#4C7DFF" stroke-width="5"/><path d="M-9 -40 H0 V-30 H-15Z M4 -40 H12 L19 -30 H4Z" fill="#BFE7FF" stroke-width="2"/>${kolesa(-22, 22)}`),
    sanitka: O(44, `${boxAuto('#fff', '<path d="M-14 -40 V-20 M-24 -30 H-4" stroke="#FF5A5F" stroke-width="6"/><path d="M-42 -16 H16" stroke="#FF5A5F" stroke-width="4"/><rect x="-6" y="-56" width="12" height="6" rx="2" fill="#4C7DFF"/>')}${kolesa(-26, 24)}`),
    hasici: O(44, `${boxAuto('#FF5A5F', '<path d="M-40 -56 H12 M-40 -62 H12" stroke-width="3"/><path d="M-32 -62 V-56 M-20 -62 V-56 M-8 -62 V-56 M4 -62 V-56" stroke-width="2"/><path d="M-36 -28 H10" stroke="#fff" stroke-width="5"/>')}${kolesa(-26, 24)}`),
    autobus: O(48, `<rect x="-48" y="-50" width="96" height="40" rx="8" fill="#FFD23F"/>${[-40, -22, -4, 14].map(x => `<rect x="${x}" y="-44" width="14" height="14" rx="2" fill="#BFE7FF" stroke-width="2"/>`).join('')}<rect x="32" y="-44" width="10" height="28" rx="2" fill="#BFE7FF" stroke-width="2"/><path d="M-48 -22 H32" stroke="#FF9F1C" stroke-width="4"/>${kolesa(-30, 28)}`),
    nakladne: O(46, `<rect x="-46" y="-56" width="60" height="46" rx="3" fill="#8FD3FF"/><path d="M14 -10 V-40 H30 L42 -26 V-10Z" fill="#FF9F1C"/><path d="M18 -36 H29 L36 -26 H18Z" fill="#BFE7FF" stroke-width="2"/>${kolesa(-32, -12, 26)}`),
    traktor: O(38, `<rect x="20" y="-46" width="5" height="14" fill="${INK}"/><rect x="-2" y="-34" width="38" height="18" rx="4" fill="#2FBF71"/><rect x="-32" y="-62" width="32" height="46" rx="4" fill="#2FBF71"/><rect x="-26" y="-56" width="20" height="18" rx="2" fill="#BFE7FF" stroke-width="2"/>
      <circle cx="-18" cy="-16" r="16" fill="${INK}"/><circle cx="-18" cy="-16" r="7" fill="#FFD23F"/><circle cx="26" cy="-10" r="10" fill="${INK}"/><circle cx="26" cy="-10" r="4" fill="#FFD23F"/>`),
    zeriav: O(30, `<path d="M-8 0 V-130 H8 V0 M-8 -20 L8 -40 L-8 -60 L8 -80 L-8 -100 L8 -120" fill="none" stroke="#F0A800" stroke-width="4"/><path d="M-50 -130 H70" stroke="#F0A800" stroke-width="6"/><rect x="-54" y="-136" width="18" height="16" fill="#8C8FA8"/>
      <path d="M56 -130 V-70" stroke-width="2"/><path d="M52 -70 C52 -62 60 -62 60 -70" fill="none" stroke-width="3"/><rect x="40" y="-64" width="32" height="22" fill="#C98A4B"/><path d="M40 -53 H72" stroke-width="2"/>`),
    lokomotiva: O(40, `<rect x="-32" y="-60" width="11" height="18" fill="${INK}"/>${dym(-26, -72)}<rect x="-40" y="-44" width="46" height="30" rx="6" fill="#FF5A5F"/><rect x="2" y="-64" width="36" height="6" rx="2" fill="${INK}"/><rect x="6" y="-58" width="30" height="44" rx="3" fill="#2E9BD6"/>
      <rect x="13" y="-52" width="16" height="12" rx="2" fill="#fff" stroke-width="2"/>${face(-20, -30, .6)}<path d="M-40 -18 L-50 -3 H-38 V-18Z" fill="#FFD23F" stroke-width="2"/><path d="M-44 -12 H-39 M-47 -7 H-39" stroke-width="1.5"/><circle cx="-28" cy="-9" r="9" fill="${INK}"/><circle cx="-6" cy="-9" r="9" fill="${INK}"/><circle cx="22" cy="-9" r="9" fill="${INK}"/>`),
    vagon: (c = '#FFB3C7') => O(36, `<path d="M-42 -16 H-34" stroke-width="3"/><rect x="-34" y="-50" width="68" height="38" rx="5" fill="${c}"/><rect x="-38" y="-54" width="76" height="6" rx="3" fill="${INK}"/>${[-26, -6, 14].map(x => `<rect x="${x}" y="-44" width="13" height="13" rx="2" fill="#fff" stroke-width="2"/>`).join('')}${kolesa(-20, 20)}`),
    bicykel: O(34, `<circle cx="-22" cy="-15" r="15" fill="none" stroke-width="4"/><circle cx="22" cy="-15" r="15" fill="none" stroke-width="4"/><path d="M-22 -15 L-6 -38 H16 L22 -15 M-6 -38 L2 -15 L-22 -15 M2 -15 L16 -38" fill="none" stroke="#2FBF71" stroke-width="3.5"/>
      <path d="M-10 -44 H0" stroke-width="4"/><path d="M14 -46 L18 -38 M10 -48 H20" stroke-width="3"/>`),
    lietadlo: L(`<path d="M-26 -2 L-34 -16 H-26 L-16 -2Z" fill="#FF5A5F"/><path d="M-6 -2 L-18 -20 H-8 L10 -2Z" fill="#8FD3FF"/><path d="M-30 0 C-30 -6 20 -8 32 -2 C36 0 36 5 32 5 H-24 C-28 5 -30 3 -30 0Z" fill="#fff"/>
      ${[-12, -4, 4, 12].map(x => `<circle cx="${x}" cy="-1" r="1.8" fill="#4C7DFF" stroke="none"/>`).join('')}<path d="M-6 4 L-16 18 H-6 L8 4Z" fill="#8FD3FF"/>`),
    plachetnica: O(34, `<path d="M0 -14 V-82" stroke-width="3"/><path d="M2 -80 C24 -62 28 -38 30 -20 H2Z" fill="#fff"/><path d="M-2 -72 C-20 -56 -24 -38 -26 -20 H-2Z" fill="#FFE3BD"/><path d="M0 -82 l13 4 l-13 4" fill="#FF5A5F" stroke-width="2"/><path d="M-36 -16 H36 L26 0 H-26Z" fill="#B5651D"/>`),
    parnik: O(48, `<rect x="-8" y="-72" width="14" height="24" fill="#FFD23F"/><rect x="-8" y="-76" width="14" height="6" fill="${INK}"/>${dym(0, -86)}<rect x="-26" y="-48" width="48" height="14" fill="#fff"/><rect x="-38" y="-34" width="74" height="16" fill="#fff"/>
      ${[-28, -14, 0, 14, 28].map(x => `<circle cx="${x}" cy="-26" r="3.5" fill="#BFE7FF" stroke-width="1.5"/>`).join('')}<path d="M-50 -18 H50 L40 0 H-40Z" fill="#E0533F"/>`),
    kotva: L(`<circle cx="0" cy="-22" r="5" fill="none" stroke-width="3.5"/><path d="M0 -17 V22 M-10 -8 H10 M-18 8 C-16 20 -6 24 0 24 C6 24 16 20 18 8" fill="none" stroke-width="7"/><path d="M0 -17 V22 M-10 -8 H10 M-18 8 C-16 20 -6 24 0 24 C6 24 16 20 18 8" fill="none" stroke="#C9CED8" stroke-width="3"/>`),
    raketa: L(`<g class="flame"><path d="M-9 30 L0 54 L9 30Z" fill="#FFD23F"/></g><path d="M-14 12 L-26 34 L-12 30Z M14 12 L26 34 L12 30Z" fill="#FF5A5F"/><path d="M0 -46 C16 -32 20 -6 14 30 H-14 C-20 -6 -16 -32 0 -46Z" fill="#fff"/>
      <path d="M0 -46 C6 -40 10 -34 12 -28 H-12 C-10 -34 -6 -40 0 -46Z" fill="#FF5A5F"/><circle cx="0" cy="-6" r="8" fill="#8FD3FF"/><path d="M-3 -9 A4 4 0 0 1 2 -11" fill="none" stroke="#fff" stroke-width="2"/>`),
    vrtulnik: L(`<g class="spinY"><path d="M-44 -30 H44" stroke-width="4"/></g><path d="M0 -30 V-20"/><path d="M20 -6 H54 L60 -16 H64 L62 4 L54 0 H20" fill="#FF5A5F"/><path d="M-26 -20 C-34 -20 -36 -2 -30 8 H20 C26 8 28 -2 26 -10 C22 -20 10 -20 -26 -20Z" fill="#FF5A5F"/>
      <path d="M-24 -14 C-30 -12 -30 -2 -26 2 H-8 V-14Z" fill="#BFE7FF" stroke-width="2"/><path d="M-20 8 V16 M10 8 V16 M-30 16 H24" stroke-width="3"/>`),
    padak: L(`<path d="M-40 -10 L-6 30 M40 -10 L6 30 M-14 -10 L-4 30 M14 -10 L4 30" stroke-width="1.5"/><path d="M-40 -10 C-40 -50 40 -50 40 -10 C32 -16 22 -16 14 -10 C6 -16 -6 -16 -14 -10 C-22 -16 -32 -16 -40 -10Z" fill="#FF6FA8"/><path d="M-13 -40 C-16 -26 -15 -16 -14 -10 M13 -40 C16 -26 15 -16 14 -10" fill="none" stroke="#fff" stroke-width="3"/>`),
    satelit: L(`<rect x="-48" y="-9" width="32" height="18" fill="#3D4FB8"/><rect x="16" y="-9" width="32" height="18" fill="#3D4FB8"/><path d="M-38 -9 V9 M-27 -9 V9 M27 -9 V9 M38 -9 V9" stroke="#8FD3FF" stroke-width="2"/><path d="M-16 0 H16"/>
      <rect x="-11" y="-14" width="22" height="28" rx="4" fill="#FFD23F"/><path d="M0 -14 V-22"/><circle cx="0" cy="-24" r="3.5" fill="#FF5A5F" stroke-width="2"/>${face(0, 0, .45)}`),
    // veda a technika
    ziarovka: L(`<circle r="40" fill="#FFF3B0" opacity=".5" stroke="none"/><path d="M0 -26 C-14 -26 -22 -16 -22 -4 C-22 6 -16 10 -12 16 V22 H12 V16 C16 10 22 6 22 -4 C22 -16 14 -26 0 -26Z" fill="#FFE27A"/><rect x="-12" y="22" width="24" height="10" rx="3" fill="#B8BCCB"/>${face(0, -2, .7)}`),
    sviecka: O(10, `<rect x="-8" y="-34" width="16" height="34" rx="3" fill="#fff"/><path d="M0 -34 V-38" stroke-width="2"/><g class="flame"><path d="M0 -54 C6 -46 5 -40 0 -39 C-5 -40 -6 -46 0 -54Z" fill="#FFB300" stroke-width="2"/></g><path d="M-8 -26 C-4 -22 -4 -18 -8 -14" fill="none" stroke="#E4E0EE" stroke-width="2"/>`),
    /* mikroskop: podstava, rameno spája podstavu so stolíkom aj s tubusom, okulár hore, objektív mieri na sklíčko, koliesko na zaostrenie */
    mikroskop: O(24, `<path d="M-22 0 V-5 Q-22 -10 -17 -10 H17 Q22 -10 22 -5 V0Z" fill="#7C6CFF"/><path d="M-16 -7 H14" stroke="#A99CFF" stroke-width="2"/><rect x="6" y="-17" width="11" height="8" rx="1.5" fill="#5B4FD6"/>
      <path d="M11 -12 C25 -24 25 -46 9 -59" fill="none" stroke-width="11"/><path d="M11 -12 C25 -24 25 -46 9 -59" fill="none" stroke="#7C6CFF" stroke-width="6"/><path d="M15 -20 C21 -30 21 -42 14 -50" fill="none" stroke="#A99CFF" stroke-width="2"/>
      <rect x="-20" y="-32" width="40" height="5" rx="2" fill="#C9CED8"/><rect x="-9" y="-35.5" width="16" height="3.5" rx="1" fill="#BFE7FF" stroke-width="1.6"/><circle cx="-1" cy="-22" r="3" fill="#FFE27A" stroke-width="2"/><path d="M-1 -27 V-25" stroke-width="2"/>
      <rect x="1" y="-64" width="13" height="11" rx="2" fill="#5B4FD6"/><g transform="rotate(-18 0 -50)"><rect x="-6" y="-70" width="12" height="28" rx="2" fill="#fff"/><path d="M-3 -66 V-47" stroke="#E3E7F0" stroke-width="2.5"/><rect x="-3.5" y="-42" width="7" height="6" rx="1" fill="#9AA3B5" stroke-width="2"/><rect x="-8" y="-77" width="16" height="8" rx="2" fill="#7C6CFF"/></g>
      <circle cx="21" cy="-35" r="5" fill="#C9CED8"/><circle cx="21" cy="-35" r="1.6" fill="${INK}" ${N}/>`),
    petri: O(18, `<ellipse cx="0" cy="-6" rx="18" ry="7" fill="#E8F7FF"/><ellipse cx="0" cy="-8" rx="14" ry="4.5" fill="#BFF2C9" stroke-width="2"/>${[[-6, -8], [3, -9], [8, -7]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#2FBF71" stroke="none"/>`).join('')}`),
    magnet: O(18, `<path d="M-18 -4 V-28 A18 18 0 0 1 18 -28 V-4 H6 V-28 A6 6 0 0 0 -6 -28 V-4Z" fill="#FF5A5F"/><rect x="-18" y="-10" width="12" height="10" fill="#C9CED8"/><rect x="6" y="-10" width="12" height="10" fill="#C9CED8"/>${face(0, -36, .45)}`),
    spinka: L(`<path d="M-4 -10 V8 A4 4 0 0 0 4 8 V-12 A6 6 0 0 0 -8 -12 V10 A8 8 0 0 0 8 10 V-4" fill="none" stroke-width="5.5"/><path d="M-4 -10 V8 A4 4 0 0 0 4 8 V-12 A6 6 0 0 0 -8 -12 V10 A8 8 0 0 0 8 10 V-4" fill="none" stroke="#C9CED8" stroke-width="2.5"/>`),
    kompas: O(16, `<circle cx="0" cy="-16" r="16" fill="#fff"/><circle cx="0" cy="-16" r="11" fill="none" stroke-width="1.5"/><g class="needle"><path d="M0 -27 L4 -16 L0 -5 L-4 -16Z" fill="#FF5A5F" stroke-width="1.5"/></g>`),
    oko: L(`<path d="M-30 0 C-14 -20 14 -20 30 0 C14 20 -14 20 -30 0Z" fill="#fff"/><circle r="12" fill="#4C7DFF"/><circle r="6" fill="${INK}"/><circle cx="-3" cy="-3" r="2.5" fill="#fff" stroke="none"/><path d="M-20 -12 L-24 -18 M-8 -16 L-9 -23 M6 -16 L7 -23 M18 -12 L22 -18" stroke-width="2.5"/>`),
    lupa: L(`<path d="M10 10 L28 28" stroke-width="9"/><path d="M10 10 L28 28" stroke="#B5651D" stroke-width="4.5"/><circle r="16" fill="#CFEFFF"/><path d="M-9 -4 A9 9 0 0 1 -3 -10" fill="none" stroke="#fff" stroke-width="2.5"/>`),
    mozog: L(`<g transform="translate(-24 -24)"><path d="M24 9 C20 5 13 6 12 12 C7 13 4 18 7 22 C4 26 6 32 10 33 C11 38 16 41 20 38 C22 41 26 41 28 38 C32 41 37 38 38 33 C42 32 44 26 41 22 C44 18 41 13 36 12 C35 6 28 5 24 9Z" fill="#FF9EC7" stroke-width="2"/>
      <path d="M24 9 V38 M12 12 C15 14 16 17 15 20 M7 22 C10 23 13 23 15 25 M10 33 C12 30 15 29 18 30 M36 12 C33 14 32 17 33 20 M41 22 C38 23 35 23 33 25 M38 33 C36 30 33 29 30 30" fill="none" stroke-width="1.6"/></g>${face(0, 2, .32)}`),
    stit: (c = '#FF5A5F', vnutro = '<path d="M0 -14 V16 M-12 0 H12" stroke="#fff" stroke-width="5"/>') => L(`<path d="M0 -26 L22 -18 V0 C22 14 12 22 0 28 C-12 22 -22 14 -22 0 V-18Z" fill="${c}"/>${vnutro}`),
    striekacka: L(`<path d="M-32 -6 V6 M-28 0 H-20" stroke-width="3.5"/><rect x="-20" y="-6" width="30" height="12" rx="2" fill="#E8F7FF"/><rect x="-16" y="-3" width="16" height="6" fill="#8FD3FF" stroke="none"/><path d="M10 0 H24" stroke-width="2"/>`),
    teplomer: O(12, `<rect x="-7" y="-82" width="14" height="68" rx="7" fill="#fff"/><rect x="-3" y="-62" width="6" height="48" fill="#FF5A5F" stroke="none"/><circle cx="0" cy="-12" r="12" fill="#FF5A5F"/><path d="M7 -72 h5 M7 -62 h5 M7 -52 h5 M7 -42 h5" stroke-width="2"/>`),
    zem: (r = 20, n = 0) => L(`<g transform="scale(${r / 19}) translate(-24 -24)" stroke-width="${(3 * 19 / r).toFixed(2)}"><circle cx="24" cy="24" r="19" fill="#4FC3F7"/><g transform="rotate(${n} 24 24)"><path d="M12 13 C17 10 22 14 20 19 C18 23 22 26 19 30 C15 31 10 26 9 21 C8 17 9 15 12 13Z M28 8 C33 8 38 12 39 17 C35 19 31 17 28 20 C26 16 25 11 28 8Z M30 27 C34 26 40 27 39 31 C37 36 33 39 30 37 C29 34 28 30 30 27Z" fill="#4CD07D"/></g></g>`),
    saturn: L(`<ellipse rx="40" ry="12" transform="rotate(-18)" fill="none" stroke-width="8"/><ellipse rx="40" ry="12" transform="rotate(-18)" fill="none" stroke="#B36BFF" stroke-width="4"/><circle r="22" fill="#FFB86B"/><path d="M-18 -6 C-6 -2 8 -2 20 -8" fill="none" stroke="#FF8A3D" stroke-width="3"/>
      <path d="M-40 0 A40 12 0 0 0 40 0" transform="rotate(-18)" fill="none" stroke-width="8"/><path d="M-40 0 A40 12 0 0 0 40 0" transform="rotate(-18)" fill="none" stroke="#B36BFF" stroke-width="4"/>${face(0, 4, .55)}`),
    laptop: O(42, `<rect x="-32" y="-60" width="64" height="44" rx="4" fill="#3D4FB8"/><rect x="-26" y="-54" width="52" height="32" rx="2" fill="#8FD3FF"/><path d="M-18 -46 H8 M-18 -38 H18 M-18 -30 H2" stroke="#fff" stroke-width="4"/><path d="M-42 -16 H42 L36 0 H-36Z" fill="#C9CED8"/>`),
    myska: O(12, `<path d="M0 -24 C0 -34 10 -36 16 -34" fill="none" stroke-width="2"/><path d="M0 -24 C10 -24 12 -12 12 -8 C12 0 -12 0 -12 -8 C-12 -12 -10 -24 0 -24Z" fill="#fff"/><path d="M0 -24 V-14 M-12 -14 H12" stroke-width="2"/>`),
    disketa: L(`<path d="M-18 -18 H12 L18 -12 V18 H-18Z" fill="#4C7DFF"/><rect x="-10" y="-18" width="18" height="12" fill="#C9CED8" stroke-width="2"/><rect x="-12" y="2" width="24" height="16" fill="#fff" stroke-width="2"/>`),
    mobil: L(`<rect x="-20" y="-36" width="40" height="72" rx="8" fill="#2B2240"/><rect x="-15" y="-28" width="30" height="54" rx="3" fill="#8FD3FF"/><rect x="-9" y="-21" width="18" height="14" rx="4" fill="#FF8FB1" stroke-width="2"/><path d="M-9 2 H9 M-9 10 H5 M-9 18 H9" stroke="#fff" stroke-width="3.5"/><circle cx="0" cy="31" r="2" fill="#fff" stroke="none"/>`),
    zamok: L(`<path d="M-10 -6 V-14 A10 10 0 0 1 10 -14 V-6" fill="none" stroke-width="8"/><path d="M-10 -6 V-14 A10 10 0 0 1 10 -14 V-6" fill="none" stroke="#C9CED8" stroke-width="3.5"/><rect x="-16" y="-8" width="32" height="26" rx="6" fill="#FFC233"/>${dot(0, 2, 3)}<path d="M0 4 V10"/>`),
    robot: O(24, `<path d="M0 -62 V-70"/><circle cx="0" cy="-72" r="3.5" fill="#FF5A5F" stroke-width="2"/><path d="M-16 -26 L-26 -16 M16 -26 L26 -36" stroke-width="7"/><path d="M-16 -26 L-26 -16 M16 -26 L26 -36" stroke="#C9CED8" stroke-width="3"/><rect x="-14" y="-8" width="9" height="8" fill="#C9CED8"/><rect x="5" y="-8" width="9" height="8" fill="#C9CED8"/>
      <rect x="-16" y="-34" width="32" height="26" rx="6" fill="#4B5BD6"/><circle cx="0" cy="-21" r="5" fill="#FFD23F" stroke-width="2"/><rect x="-18" y="-62" width="36" height="28" rx="8" fill="#C9CED8"/><rect x="-12" y="-56" width="24" height="16" rx="4" fill="#3D4FB8" stroke-width="2"/>
      <g class="blink"><circle cx="-5" cy="-49" r="2.8" fill="#8FD3FF" stroke="none"/><circle cx="5" cy="-49" r="2.8" fill="#8FD3FF" stroke="none"/></g><path d="M-3 -44 q3 2 6 0" fill="none" stroke="#8FD3FF" stroke-width="1.5"/>`),
    roboRuka: O(24, `<rect x="-22" y="-10" width="44" height="10" rx="3" fill="#FF9F1C"/><path d="M-8 -10 L-4 -42 L24 -58" fill="none" stroke-width="12"/><path d="M-8 -10 L-4 -42 L24 -58" fill="none" stroke="#FFD23F" stroke-width="6"/><circle cx="-4" cy="-42" r="6" fill="#C9CED8"/><path d="M24 -58 L36 -64 M24 -58 L36 -50" stroke-width="5"/>`),
    chrobak: L(`<path d="M-6 -6 L-10 -13 M0 -8 L0 -15 M6 -6 L10 -13" stroke-width="2"/><ellipse rx="11" ry="8" fill="#9BE36A"/><path d="M-4 -7 V7" stroke-width="1.5"/><circle cx="11" cy="-2" r="5.5" fill="#9BE36A"/>${dot(13, -3, 1.4)}`),
    puzzle: L(`<path d="M-16 -16 H-4 C-6 -24 6 -24 4 -16 H16 V-4 C24 -6 24 6 16 4 V16 H-16Z" fill="#4CD07D"/><path d="M-11 -10 q4 -3 9 -3" fill="none" stroke="#fff" stroke-width="2.6" opacity=".6"/>`),
    ceruzka: L(`<g transform="rotate(40)"><path d="M-6 20 L0 32 L6 20Z" fill="#FFE3BD"/><path d="M-2 28 L0 32 L2 28Z" fill="${INK}" stroke-width="1"/><rect x="-6" y="-24" width="12" height="44" fill="#FFD23F"/><rect x="-6" y="-32" width="12" height="9" rx="3" fill="#FF9EC7"/></g>`),
    klapka: O(26, `<rect x="-26" y="-34" width="52" height="34" rx="3" fill="#2B2240"/><path d="M-20 -24 H20 M-20 -16 H8" stroke="#fff" stroke-width="2"/><g transform="rotate(-14 -26 -34)"><rect x="-26" y="-44" width="52" height="10" fill="#fff"/><path d="M-18 -44 L-12 -34 M-4 -44 L2 -34 M10 -44 L16 -34" stroke-width="5"/></g>`),
    radio: O(24, `<path d="M8 -30 L20 -50" stroke-width="2.5"/><rect x="-24" y="-32" width="48" height="32" rx="6" fill="#FF9F1C"/><circle cx="-10" cy="-16" r="9" fill="#fff"/><path d="M-16 -20 H-4 M-16 -16 H-4 M-16 -12 H-4" stroke-width="1.5"/><rect x="4" y="-25" width="14" height="6" rx="2" fill="#FFF4E0" stroke-width="2"/><circle cx="8" cy="-10" r="3" fill="${INK}"/><circle cx="16" cy="-10" r="3" fill="${INK}"/>`),
    zvitok: L(`<rect x="-24" y="-16" width="48" height="32" fill="#F5E6C4"/><rect x="-28" y="-20" width="8" height="40" rx="4" fill="#E8C27A"/><rect x="20" y="-20" width="8" height="40" rx="4" fill="#E8C27A"/><path d="M-14 -8 H14 M-14 0 H10 M-14 8 H12" stroke="#C9A46A" stroke-width="2"/>`),
    kniha: L(`<path d="M-32 20 C-22 18 -10 18 0 24 C10 18 22 18 32 20 V26 C22 24 10 24 0 30 C-10 24 -22 24 -32 26Z" fill="#4C7DFF"/><path d="M0 -20 C-10 -26 -22 -26 -32 -22 V20 C-22 16 -10 16 0 22Z" fill="#fff"/><path d="M0 -20 C10 -26 22 -26 32 -22 V20 C22 16 10 16 0 22Z" fill="#fff"/><path d="M-26 -12 H-6 M-26 -4 H-6 M-26 4 H-8 M6 -12 H26 M6 -4 H26 M6 4 H22" stroke="#A7A1C2" stroke-width="2"/>`),
    pero: L(`<path d="M-20 24 L14 -18 C22 -30 30 -32 30 -32 C30 -32 28 -22 18 -14Z" fill="#fff"/><path d="M-20 24 L6 -6 M10 -12 L16 -10 M6 -6 L12 -4" stroke-width="2"/><path d="M-20 24 L-24 30" stroke-width="3"/>`),
    mec: L(`<path d="M0 -36 L5 -28 V10 H-5 V-28Z" fill="#E4E8F0"/><rect x="-14" y="10" width="28" height="6" rx="2" fill="#FFD23F"/><rect x="-3" y="16" width="6" height="14" fill="#B5651D"/><circle cx="0" cy="33" r="4" fill="#FFD23F" stroke-width="2"/>`),
    sekera: L(`<rect x="-3" y="-30" width="6" height="60" rx="2" fill="#B5651D"/><path d="M3 -28 C20 -30 26 -16 22 -4 C16 -10 8 -12 3 -12Z" fill="#C9CED8"/>`),
    kostol: O(28, `<rect x="-24" y="-48" width="48" height="48" fill="#FFF4E0"/><path d="M-30 -46 L0 -72 L30 -46Z" fill="#B5651D"/><rect x="-8" y="-94" width="16" height="30" fill="#FFF4E0"/><path d="M-11 -92 L0 -108 L11 -92Z" fill="#B5651D"/><path d="M0 -108 V-118 M-4 -114 H4" stroke-width="2.5"/>
      <path d="M-7 0 V-16 A7 7 0 0 1 7 -16 V0Z" fill="#B5651D"/><circle cx="0" cy="-34" r="5" fill="#FFD23F" stroke-width="2"/><circle cx="0" cy="-82" r="3.5" fill="#BFE7FF" stroke-width="1.5"/>`),
    urna: O(24, `<path d="M-8 -36 V-52 H8 V-36" fill="#fff"/><path d="M-4 -46 L-1 -43 L5 -49" fill="none" stroke="#2FBF71" stroke-width="2"/><rect x="-22" y="-38" width="44" height="38" rx="4" fill="#4C7DFF"/><rect x="-12" y="-40" width="24" height="5" rx="2" fill="${INK}"/><path d="M-14 -26 H14 M-14 -18 H8 M-14 -10 H12" stroke="#fff" stroke-width="2.6" opacity=".7"/>`),
    mince: O(16, `<rect x="-18" y="-8" width="22" height="8" rx="4" fill="#F0A800"/><rect x="-16" y="-16" width="22" height="8" rx="4" fill="#FFD23F"/><circle cx="10" cy="-14" r="12" fill="#FFD23F"/><path d="M14 -18 C12 -22 6 -22 6 -14 C6 -6 12 -6 14 -10 M3 -16 H10 M3 -12 H10" fill="none" stroke-width="2"/>`),
    vozik: O(26, `<path d="M-30 -48 H-22 L-14 -16 H22 L28 -40 H-20" fill="#fff" stroke-width="3"/><path d="M-17 -30 H25 M-6 -40 L-4 -16 M6 -40 L5 -16 M16 -40 L14 -16" stroke-width="2"/><path d="M-14 -16 L-12 -8 H18" fill="none"/><circle cx="-10" cy="-5" r="5" fill="${INK}"/><circle cx="16" cy="-5" r="5" fill="${INK}"/>`),
    taska: O(16, `<path d="M-8 -30 C-8 -40 8 -40 8 -30" fill="none" stroke-width="3"/><path d="M-16 -30 H16 L14 0 H-14Z" fill="#FFD23F"/><path d="M-6 -22 H6 M-6 -15 H3" stroke-width="2.4"/>`),
    bateria: L(`<rect x="-4" y="-22" width="8" height="5" rx="1" fill="#fff"/><rect x="-11" y="-18" width="22" height="36" rx="4" fill="#fff"/><rect x="-7" y="-2" width="14" height="16" rx="1" fill="#2FBF71" stroke="none"/><path d="M2 -14 L-3 -6 H3 L-2 2" fill="none" stroke="#FFD23F" stroke-width="2.5"/>`),
    zub: L(`<path d="M-16 -14 C-16 -26 -4 -26 0 -22 C4 -26 16 -26 16 -14 C16 -2 12 4 10 16 C9 22 4 22 3 14 L0 6 L-3 14 C-4 22 -9 22 -10 16 C-12 4 -16 -2 -16 -14Z" fill="#fff"/>${face(0, -10, .5)}`),
    blesk: L(`<path d="M5 -18 L-9 3 H0 L-5 18 L11 -4 H2 L7 -18Z" fill="#FFD23F"/>`),
    ohen: O(14, `<g class="flame"><path d="M0 0 C-15 0 -19 -14 -11 -27 C-9 -19 -5 -19 -5 -23 C-5 -33 2 -42 8 -46 C6 -36 17 -29 15 -12 C15 -4 9 0 0 0Z" fill="#FF6A2B"/><path d="M0 0 C-6 0 -8 -8 -4 -15 C-2 -11 2 -13 2 -17 C6 -13 8 -6 6 -2 C4 0 2 0 0 0Z" fill="#FFD23F"/></g>`),
    noznice: L(`<g transform="rotate(-30)" class="snip"><path d="M-2 -2 L26 -12 M-2 -4 L26 6" stroke-width="4"/><circle cx="-8" cy="4" r="6" fill="#4C7DFF"/><circle cx="-8" cy="-9" r="6" fill="#4C7DFF"/></g>`),
    lieky: O(12, `<rect x="-11" y="-38" width="22" height="9" rx="2" fill="#fff"/><rect x="-12" y="-30" width="24" height="30" rx="4" fill="#FF9F1C"/><rect x="-8" y="-22" width="16" height="12" fill="#fff" stroke-width="2"/><path d="M0 -20 V-12 M-4 -16 H4" stroke="#FF5A5F" stroke-width="2.5"/>`),
    lad: L(`<rect x="-14" y="-14" width="28" height="28" rx="6" fill="#CFEFFF"/><path d="M-8 -8 L-2 -10 M-8 -3 L-6 -4" stroke="#fff" stroke-width="3"/>`),
    vlocka: L(`<path d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7 M-4 -11 L0 -7 L4 -11 M-4 11 L0 7 L4 11" fill="none" stroke="#fff" stroke-width="2.5"/>`),
    slnecnik: O(40, `<path d="M-2 0 L6 -78" stroke-width="3"/><path d="M-36 -62 C-30 -94 46 -98 50 -66Z" fill="#FF5A5F"/><path d="M-12 -66 C-8 -86 4 -92 6 -92 M26 -66 C26 -86 10 -92 6 -92" fill="none" stroke="#fff" stroke-width="6"/><path d="M-36 -62 H50" stroke-width="2"/>`),
    zvoncek: L(`<path d="M-9 6 C-9 -9 9 -9 9 6Z" fill="#FFD23F"/><path d="M-11 6 H11"/><circle cx="0" cy="9" r="2.5" fill="${INK}"/>`),
    lopta: L(`<circle r="14" fill="#fff"/><path d="M0 -5 L5 -1 L3 5 H-3 L-5 -1Z" fill="${INK}" stroke-width="1"/><path d="M0 -5 V-14 M5 -1 L13 -4 M3 5 L8 12 M-3 5 L-8 12 M-5 -1 L-13 -4" stroke-width="1.5"/>`),
  };
  Object.assign(KRE, { K, bub, tabula, okno, domcek, tien });
  const stodola = x => `<g transform="translate(${x} 140)"><rect x="-34" y="-52" width="68" height="52" fill="#E0533F"/><path d="M-42 -48 L0 -80 L42 -48Z" fill="#B5352A"/><rect x="-14" y="-30" width="28" height="30" fill="#fff"/><path d="M-14 -30 L14 0 M14 -30 L-14 0" stroke-width="2.5"/><circle cx="0" cy="-58" r="6" fill="#fff" stroke-width="2"/></g>`;
  const stol = (x1, x2, y, c = '#B5651D', dno = 140) => `<path d="M${x1 + 14} ${y + 8} V${dno} M${x2 - 14} ${y + 8} V${dno}" stroke-width="6"/><rect x="${x1}" y="${y}" width="${x2 - x1}" height="9" rx="3" fill="${c}"/>`;
  const vtaci = (x, y) => `<g class="birds"><path d="M${x} ${y} q6 -6 12 0 q6 -6 12 0" fill="none" stroke-width="2.5"/><path d="M${x + 34} ${y - 10} q5 -5 10 0 q5 -5 10 0" fill="none" stroke-width="2.5"/></g>`;
  const vietor = (x, y) => `<g class="drift"><path d="M${x} ${y} H${x + 50} C${x + 62} ${y} ${x + 62} ${y - 16} ${x + 50} ${y - 16} C${x + 43} ${y - 16} ${x + 41} ${y - 9} ${x + 46} ${y - 7} M${x - 10} ${y + 14} H${x + 66} C${x + 80} ${y + 14} ${x + 80} ${y + 32} ${x + 66} ${y + 32} C${x + 58} ${y + 32} ${x + 56} ${y + 24} ${x + 62} ${y + 22}" fill="none" stroke="#8FD3FF" stroke-width="4"/></g>`;
  const mesiacik = (x, y, r = 22) => `<path d="M${x} ${y - r} A${r} ${r} 0 0 0 ${x} ${y + r} A${r * .55} ${r} 0 0 1 ${x} ${y - r}Z" fill="#FFE27A"/>`;
  const ramNO = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#B5651D"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="${f}" stroke-width="2"/>`;
  return {
    peniaze: () => `${bg('#E0F7D8')}${plus(24, 24, '#86C232')}${plus(170, 20, '#FFC94A', .6)}
    <rect y="150" width="320" height="30" fill="#A8E6A0" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>
    <g transform="translate(52 128)"><g class="hop"><path d="M-26 -6 q-12 -10 -6 -22 q6 8 10 10" fill="#fff"/><ellipse rx="26" ry="20" fill="#fff"/><path d="M-8 18 V26 M8 18 V26" stroke="#FFA62B" stroke-width="3"/>
      <circle cx="20" cy="-18" r="12" fill="#fff"/><path d="M14 -29 q3 -8 7 -1 q4 -8 7 2" fill="#FF5A5F"/><path d="M31 -18 l8 3 l-8 3z" fill="#FFA62B"/><g class="blink">${dot(22, -20, 2)}</g><path d="M-8 -2 q8 8 16 0" fill="none" stroke-width="2.5"/></g></g>
    <ellipse cx="96" cy="140" rx="8" ry="10" fill="#FFF8E0"/>
    <g class="swap"><path d="M110 98 H146 M138 90 L146 98 L138 106" fill="none" stroke-width="3.5"/><path d="M146 118 H110 M118 110 L110 118 L118 126" fill="none" stroke-width="3.5"/></g>
    ${K.chlieb(186, 150, .9, '')}
    <g transform="translate(256 116) rotate(-8) scale(.8)"><g><rect x="-38" y="-20" width="76" height="40" rx="5" fill="#9BE3B4"/><circle r="12" fill="#fff"/><text y="5" ${TXT} fill="${INK}" font-size="14">€</text><rect x="-32" y="-14" width="11" height="11" rx="2" fill="#FFD23F"/><rect x="22" y="6" width="10" height="8" rx="2" fill="#C9A6FF"/></g></g>
    <g transform="translate(262 146)"><ellipse cx="0" cy="-6" rx="18" ry="6" fill="#FFD23F"/><ellipse cx="0" cy="-14" rx="18" ry="6" fill="#FFD23F"/><ellipse cx="0" cy="-22" rx="18" ry="6" fill="#FFE27A"/><g transform="translate(30 -10)"><g class="spinY"><circle r="10" fill="#FFD23F"/><text y="4" ${TXT} fill="${INK}" font-size="11">€</text></g></g></g>`,
    farma: () => `${P.luka({ plot: 1 })}${stodola(276)}${K.krava(84, 142, .95)}${K.sliepka(152, 142, .9, 'hop')}${K.ovca(208, 142, 1, 'bob', .6)}`,
    // —— Verzia 3.0: obrázky nových tém ——
    bezelektriny: () => `${P.izba({ okno: false, stena: '#3A2F5B', vzor: '#46396B', obraz: false })}<circle cx="160" cy="92" r="64" fill="#FFE27A" opacity=".18" stroke="none"/>${stol(100, 220, 118, '#B5651D', 140)}${K.sviecka(160, 118, 1.5, 'pulse')}${K.kniha(134, 95, .8, '')}`,
    volby: () => `${P.trieda()}${K.urna(160, 142, 1.5, '')}${bub(218, 54, 'Môj hlas!', '#FFE7C2')}${tien(58, 166, 26)}${K.zvitok(58, 150, .9, '')}`,
    rozpocet: () => `${P.izba({ obraz: false })}${stol(70, 250, 108, '#B5651D', 140)}${K.mince(98, 108, 1, '')}${K.mince(136, 108, .9, '')}${K.taska(172, 108, 1.1, '')}${K.tanier(220, 104, .6, '')}${bub(118, 46, 'Plán na týždeň', '#D9F8E6')}`,
    rada: () => `${P.obchod()}${kid(70, 152, '#FF6FA8', {})}${kid(130, 152, '#4C7DFF', {})}${kid(190, 152, '#2FBF71', {})}${bub(196, 66, 'Som na rade!', '#FFF3B0')}`,
    navigacia: () => `${P.cesta()}${K.satelit(70, 38, 1.1, 'bob')}<path d="M84 52 L168 104" stroke-dasharray="6 6" stroke-width="3" fill="none"/>${K.auto()(182, 144, 1.1, 'bob')}${K.mobil(264, 96, 1, 'bob')}`,
    ladvoda: () => `${P.lab()}${K.lad(100, 100, 1.3, 'bob')}${K.vlocka(152, 76, 1.3, 'spin')}${K.teplomer(196, 120, 1.2, '')}`,
    snih: () => `${P.luka({ obloha: '#E4F0FF', kopce: '#fff', trava: '#F4F8FF', bezKvetov: true, bezSlnka: true })}${K.vlocka(60, 40, 1, 'spin')}${K.vlocka(198, 30, .8, 'spin')}${K.vlocka(250, 46, 1.1, 'spin')}${K.snehuliak(112, 144, 1.2, 'bob')}${K.vlocka(214, 100, .7, 'spin')}`,
    hlad: () => `${P.kuchyna()}${K.jablko(70, 134, 1.1, 'bob')}${K.pizza(130, 134, 1, 'bob', .3)}${K.tanier(214, 130, 1, '')}${bub(212, 60, 'Škvr… škvr!', '#FFE1E8')}`,
    radost: () => `${P.luka()}${K.balon(70, 96, 1.2, 'bob')}${K.balon(250, 80, 1.1, 'bob', .5)}${K.torta(160, 142, 1.2, '')}${bub(160, 44, 'Hurá!', '#FFF3B0')}`,
    divadlo: () => `${bg('#6B1B3A')}<path d="M0 0 H110 C90 60 100 120 70 180 H0Z M320 0 H210 C230 60 220 120 250 180 H320Z" fill="#C93A52" stroke-opacity=".3"/><path d="M110 0 H210" stroke-width="4"/><rect y="146" width="320" height="34" fill="#B5651D" stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/><path d="M110 0 L70 146 H250 L210 0Z" fill="#FFF3B0" opacity=".14" stroke="none"/><g transform="translate(126 100) rotate(-12)"><g class="bob"><path d="M-30 -34 C-10 -42 10 -42 30 -34 C32 2 20 30 0 34 C-20 30 -32 2 -30 -34Z" fill="#FFD23F"/><path d="M-19 -14 q7 -8 14 0 M5 -14 q7 -8 14 0" fill="none" stroke-width="3"/><path d="M-18 4 H18 C14 24 -14 24 -18 4Z" fill="#fff"/></g></g><g transform="translate(196 110) rotate(14)"><g class="bob" style="animation-delay:.6s"><path d="M-30 -34 C-10 -42 10 -42 30 -34 C32 2 20 30 0 34 C-20 30 -32 2 -30 -34Z" fill="#8FD3FF"/><path d="M-19 -18 q7 6 14 2 M5 -16 q7 4 14 -2" fill="none" stroke-width="3"/><path d="M-16 16 C-10 0 10 0 16 16" fill="none" stroke-width="3.5"/><path d="M-12 -7 C-9 -2 -9 1 -12 1 C-15 1 -15 -2 -12 -7Z" fill="#3D8BFF" stroke-width="1.5"/></g></g>${bub(160, 28, 'Ťuk ťuk!', '#FFF3B0')}`,
    dnitydna: () => `${P.trieda()}<text x="160" y="54" font-size="26" ${TXT} fill="#fff">Monday</text><text x="160" y="88" font-size="26" ${TXT} fill="#FFD23F">Friday</text>${K.budik(30, 160, 1, 'bob')}`,
    zvierazima: () => `${P.luka({ obloha: '#E4F0FF', kopce: '#fff', trava: '#F4F8FF', bezKvetov: true, bezSlnka: true })}${K.medvedik(80, 146, 1.2, 'breathe')}${K.vevericka(170, 144, 1, 'hop')}${K.vlocka(130, 40, 1, 'spin')}${K.vlocka(240, 60, .8, 'spin')}${jezko(246, 148)}`,
    vzory: () => `${P.izba({ obraz: false })}${[[60, K.kruh], [105, K.stvorec], [150, K.kruh], [195, K.stvorec], [240, K.kruh]].map(([x, f], i) => f(x, 142, .9, 'bob', i * .2)).join('')}${bub(150, 72, 'Čo príde?', '#FFF3B0')}`,
    vecera: () => `${P.kuchyna()}${stol(40, 280, 112, '#B5651D', 140)}${K.tanier(92, 108, .9, '')}${K.pizza(160, 112, .85, 'bob')}${K.tanier(226, 108, .9, '')}${K.mlieko(271, 112, .9, '')}`,
    dennyporiadok: () => `${P.izba({ obraz: false })}${K.budik(56, 142, 1.1, 'bob')}<circle cx="130" cy="72" r="3" fill="#B5651D" stroke-width="2"/><path d="M130 74 V80 M130 80 L108 98 H152Z" fill="none" stroke-width="2.5"/>${K.tricko(130, 120, 1.2, '')}${tien(198, 146, 15)}${K.zub(198, 124, 1.1, '')}${K.medvedik(258, 142, 1, 'breathe')}`,
    poziar: () => `${P.mesto()}${K.hasici(110, 144, 1.1, 'bob')}${K.ohen(244, 100, 1.4, 'pulse')}${bub(200, 46, '150', '#FFE1E1')}`,
    raketa: () => `${P.vesmir({ planeta: false })}${K.raketa(160, 92, 1.6, 'bob')}<path d="M147 134 L160 156 L173 134Z" fill="#FF9F1C"/>`,
    koleso: () => `${P.luka({ bezKvetov: true })}<rect y="142" width="320" height="30" fill="#8C8FA8" stroke-opacity=".3"/><path d="M8 157 H34 M74 157 H100 M140 157 H166 M206 157 H232 M272 157 H298" stroke="#fff" stroke-width="4"/>${K.auto()(96, 144, 1.1, 'bob')}${K.bicykel(224, 144, 1.1, 'bob', .3)}`,
    /* vzácna voda: Zem je najmä voda, z kohútika kvapká kvapka do pohára */
    vzacnavoda: () => `${bg('#DFF3FF')}<path d="${[...Array(9).keys()].map(i => `M${i * 40} 0 V140`).join(' ')} M0 40 H320 M0 80 H320 M0 120 H320" fill="none" stroke="#CBE6F7" stroke-width="1.5"/><rect y="140" width="320" height="40" fill="#C9E4F8" ${N} stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/>
      ${K.zem(30)(86, 98, 1, 'bob')}${bub(96, 36, 'Šetrím vodu!', '#fff')}
      <rect x="282" y="26" width="12" height="34" rx="3" fill="#9AA3B5"/><rect x="232" y="36" width="52" height="13" fill="#C9CED8"/><path d="M234 36 Q212 36 212 56 V66 H226 V56 Q226 49 234 49Z" fill="#C9CED8"/><path d="M220 58 V64 M238 40 H278" stroke="#fff" stroke-width="2" ${''}/>
      <rect x="252" y="22" width="6" height="14" fill="#9AA3B5"/><rect x="242" y="16" width="26" height="7" rx="3.5" fill="#FF5A5F"/>
      <g transform="translate(219 92)"><g class="bob"><path d="M0 -16 C6 -7 11 -1 11 5 A11 11 0 0 1 -11 5 C-11 -1 -6 -7 0 -16Z" fill="#3D8BFF"/>${face(0, 4, .42)}</g></g>
      <ellipse cx="220" cy="141" rx="22" ry="3.5" fill="${INK}" opacity=".12" ${N}/><path d="M203 140 L199 108 H241 L237 140Z" fill="#F4FBFF"/><path d="M202 126 H238 L237 140 H203Z" fill="#8FD3FF" stroke-width="2"/><path d="M205 112 L207 122" stroke="#fff" stroke-width="3"/>`,
    nezna: () => `${P.mesto({ obloha: '#FFE1E8' })}${[[54, 158], [106, 166], [160, 160], [214, 166], [266, 158]].map(([x, y], i) => K.sviecka(x, y, 1, 'pulse', i * .2)).join('')}${bub(160, 40, 'Sloboda!', '#FFF3B0')}`,
    bunky: () => `${P.lab()}${K.mikroskop(186, 119, .95, '')}${K.petri(78, 119, 1.4, 'bob')}`,
    letisko: () => `${P.cesta()}${K.lietadlo(160, 70, 1.5, 'bob')}${K.taska(116, 142, .9, '')}`,
    heslo: () => `${P.digi()}${K.zamok(110, 112, 1.6, 'pulse')}${K.mobil(212, 110, 1.1, 'bob')}${bub(160, 34, 'Heslo: ••••••', '#BFE7FF')}`,
    mladata: () => `${P.luka()}<path d="M66 140 C66 124 120 124 120 140Z" fill="#C98A4B"/><path d="M72 132 l6 -6 M86 128 l4 -7 M102 130 l5 -6" stroke-width="2"/>${K.kuriatko(93, 132, 1, 'hop')}${K.pes(168, 142)}${K.macka(236, 142, 1, 'bob', .5)}`,
    les: () => `${P.les()}${jezko(96, 140)}${K.vevericka(170, 142, 1, 'hop')}${K.jelen(234, 142)}`,
    zvuky: () => `${P.luka({ plot: 1 })}${K.kohut(84, 142, .9, 'hop')}${K.krava(160, 142, .75)}${K.kacka(252, 142, 1, 'bob', .6)}${bub(84, 52, 'Kikirikí!')}${bub(172, 50, 'Bú!')}${bub(262, 80, 'Kvák!')}`,
    tvary: () => `${P.izba({ obraz: false })}${K.trojuholnik(70, 142)}${K.stvorec(130, 142, 1, 'bob', .3)}${K.kruh(190, 142, 1, 'bob', .6)}${kid(262, 152, '#4C7DFF', { flip: true, arm: -30 })}`,
    miesanie: () => `${P.izba({ okno: false })}<g transform="translate(124 140)"><path d="M-30 0 L-8 -98 M30 0 L8 -98" stroke-width="5"/><rect x="-42" y="-94" width="84" height="62" rx="3" fill="#fff"/>
      <path d="M-30 -46 C-20 -72 0 -72 10 -52 C20 -38 26 -62 32 -68" fill="none" stroke="#FF5A5F" stroke-width="5"/><circle cx="-14" cy="-78" r="8" fill="#4C7DFF" stroke-width="2"/><circle cx="20" cy="-48" r="7" fill="#FFD23F" stroke-width="2"/></g>
      ${stol(196, 254, 124, '#B5651D', 148)}${K.paleta(224, 104, 1.1, '')}${K.stetec(242, 90, .9, '')}${kid(284, 152, '#B36BFF', { s: .8, flip: true })}`,
    protiklady: () => `${P.luka()}${K.slon(110, 142, 1.1)}<g transform="translate(232 142)"><g class="hop"><path d="M16 -6 C32 -4 30 -20 40 -18" fill="none" stroke="#FF9EC7" stroke-width="4"/><path d="M-26 -4 C-20 -24 -4 -30 8 -28 C20 -24 22 -10 18 0 H-12 C-20 0 -27 -1 -26 -4Z" fill="#B9C0D0"/><circle cx="2" cy="-30" r="11" fill="#B9C0D0"/><circle cx="2" cy="-30" r="6" fill="#FFB3C7" stroke-width="1.5"/><g class="blink"><circle cx="-14" cy="-14" r="2.4" fill="#2A2356" stroke="none"/></g><circle cx="-26" cy="-4" r="3" fill="#FF8FB1" stroke-width="2"/><path d="M-22 -7 L-36 -12 M-22 -3 L-36 0" stroke-width="1.5"/></g></g>${tabula(110, 24, 'veľký')}${tabula(232, 84, 'malý', '#8FD3FF')}`,
    pocitanie: () => `${P.trieda('1 + 2 = 3')}${K.jahoda(98, 142, 1.2, 'hop')}${K.jahoda(138, 142, 1.2, 'hop', .3)}${K.jahoda(178, 142, 1.2, 'hop', .6)}${(() => { /* ruka zdola z obrázka ukazuje 3 prsty: ukazovák, prostredník, prstenník; malíček a palec sklopené */
      const SK = '#FFD2B0', tah = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`, P3 = [[-11, -58], [-2, -63], [7, -59]];
      return `<g transform="translate(292 122) scale(1.15)"><g class="swap"><path d="M-15 2 L-19 60 H19 L15 2Z" fill="#4C7DFF"/><path d="M-17 20 H17" stroke="#8FB0FF" stroke-width="3"/>
        ${P3.map(([x, t]) => tah(`M${x} -22 V${t}`, 11, INK)).join('')}${tah('M14 -26 V-36', 10, INK)}${P3.map(([x, t]) => tah(`M${x} -22 V${t}`, 5.5, SK)).join('')}${tah('M14 -26 V-36', 4.5, SK)}
        ${P3.map(([x, t]) => `<ellipse cx="${x}" cy="${t + 3}" rx="1.8" ry="2.2" fill="#FFF0E4" stroke="none"/>`).join('')}
        <rect x="-17" y="-32" width="36" height="35" rx="9" fill="${SK}"/><rect x="-14" y="-36" width="24" height="10" fill="${SK}" stroke="none"/>
        <path d="M-16 -14 C-8 -21 4 -19 9 -14 C11 -10 7 -7 3 -8 C-3 -9 -10 -8 -16 -6Z" fill="${SK}" stroke-width="2.5"/><path d="M-6 -1 q6 2 12 0" fill="none" stroke="#E0A27A" stroke-width="1.8"/></g></g>`; })()}`,
    rodina: () => `${P.izba()}${ludko(78, 150, '#4C7DFF', { hair: '#3B2A1A' })}${ludko(132, 150, '#FF6FA8', { hair: '#B5651D', d: .3 })}${kid(184, 150, '#FFD23F', { s: .85, d: .6, hair: '#8C4A2B' })}${ludko(246, 150, '#B36BFF', { hair: '#E4E0EE', d: .9 })}
      ${srdiecko(158, 40, 1.3, '#FF5A5F', 0)}${srdiecko(192, 30, .9, '#FF8FB1', .7)}`,
    izby: () => `${P.izba()}${K.gauc(104, 142, 1, '')}${K.kvetinac(184, 142, 1.1, '')}${K.medvedik(104, 106, .55, '')}${kid(256, 152, '#2FBF71', { arm: -40, flip: true })}`,
    pomahanie: () => `${P.izba()}${K.kvetinac(46, 142, 1, '')}${kid(118, 152, '#FF9F1C', { arm: -20 })}${K.metla(152, 142, 1, 'swap')}${K.medvedik(236, 142, 1.1)}`,
    zdrave: () => `${P.kuchyna()}${K.jablko(70, 120, 1.1)}<g transform="translate(134 111) rotate(-90)"><path d="M0 -20 C-6 -34 -2 -40 0 -30 C4 -40 12 -34 4 -20" fill="#4CD07D" stroke-width="2" transform="translate(0 -2)"/><path d="M-9 -22 H9 L2 22 Q0 25 -2 22Z" fill="#FF9F1C"/><path d="M-6 -12 H-1 M2 -2 H5 M-4 8 H0" stroke-width="2"/></g>${K.mlieko(188, 120, 1.1, '')}${kid(250, 168, '#2FBF71', { arm: -30, flip: true })}`,
    tyzden: () => `${P.izba({ obraz: false })}${kalendar(34, 24)}${K.batoh(186, 142, 1.2, '')}${K.balon(108, 98, 1.2)}`,
    dennoc: () => `<rect width="160" height="180" fill="#BFE7FF" stroke="none"/><rect x="160" width="160" height="180" fill="#1D2557" stroke="none"/>${sun(64, 46, 18)}<circle cx="252" cy="44" r="20" fill="#FFF3B0"/><circle cx="244" cy="34" r="3.5" fill="#F4DC7A" ${N}/><circle cx="263" cy="53" r="2.5" fill="#F4DC7A" ${N}/>${face(252, 46, .6, 'sleep')}${[[200, 30], [290, 70], [220, 90], [300, 24]].map(([x, y], i) => hviezdicka(x, y, .5, '#FFE27A', i * .4)).join('')}
      <path d="M0 132 C60 112 110 118 160 128 V180 H0Z" fill="#8EE07A"/><path d="M160 128 C210 116 270 112 320 126 V180 H160Z" fill="#2E5A4A"/>${domcek(160, 150, .9)}`,
    pocasie: () => `${P.luka({ obloha: '#D6E6F5', bezSlnka: true })}${[58, 86, 114, 150, 180].map((x, i) => drop(x, 30 + (i % 2) * 20, i * .25)).join('')}${kid(110, 152, '#FFD23F', { ruka: [128, 108] })}${K.dazdnik(128, 74, 1.1, '')}${K.snehuliak(226, 142)}${K.sarkan(282, 46, .9, 'swap')}`,
    hodiny: () => `${P.izba({ okno: false, obraz: false })}<g transform="translate(160 66)"><circle r="44" fill="#fff" stroke-width="4"/>${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path d="M0 -38 V-32" transform="rotate(${a})" stroke-width="${a % 90 ? 2 : 3.5}"/>`).join('')}
      <path d="M0 0 L16 8" stroke-width="4"/><g class="spin"><circle r="30" fill="none" stroke="none"/><path d="M0 0 V-30" stroke="#FF5A5F" stroke-width="3"/></g><circle r="4" fill="${INK}"/></g>${K.budik(62, 142, 1.1, 'swap')}${kid(258, 152, '#B36BFF', { arm: -20, flip: true })}`,
    zachranari: () => `${P.mesto()}${K.hasici(72, 162, .8, '')}${K.sanitka(166, 162, .75, '')}${K.policia(256, 162, .8, '')}`,
    stratil: () => `${P.mesto({ bezMraku: true })}${kid(116, 136, '#FF9F1C', { s: .85 })}${ludko(204, 138, '#3D55B0', { ruka2: 110, oblek: 'uniforma', ciapka: 'policajt', nohavice: '#27336E' })}${bub(150, 28, 'Pomôžem ti!')}`,
    cudzi: () => `${P.luka()}${kid(100, 152, '#FF6FA8', { arm: -10 })}${ludko(220, 154, '#8C8FA8', { ruka2: [190, 116], hair: '#2B2240', uces: 'kratke', ciapka: 'slama', oblek: 'sako' })}${K.lizanka(188, 94, 1.1, '')}${bub(118, 40, 'Nie, ďakujem!')}`,
    pozor: () => `${P.kuchyna()}<rect x="145" y="20" width="56" height="54" rx="8" fill="#fff"/><circle cx="173" cy="25" r="2.5" fill="#2A2356"/><path d="M173 31 L195 68 H151Z" fill="#FFD23F"/><path d="M173 43 V56" stroke-width="4"/><circle cx="173" cy="62" r="2.6" fill="${INK}"/>${K.ohen(72, 120, 1.1, '')}${K.noznice(142, 104, 1.1, '')}${K.lieky(202, 120, 1.2, '')}`,
    jedlo: () => `${P.kuchyna()}${K.jablko(84, 120, 1.2)}${K.chlieb(160, 120, 1.1, '')}${K.mlieko(236, 120, 1.2, 'bob', .5)}`,
    oblecenie: () => `${P.izba({ okno: false })}<path d="M170 30 H300 M178 30 V140 M292 30 V140" stroke-width="4"/>${[206, 262].map(x => `<path d="M${x} 30 V40 M${x - 14} 50 L${x} 40 L${x + 14} 50" fill="none" stroke-width="2.5"/>`).join('')}
      ${K.tricko(206, 74, 1.2, 'swap')}${K.bunda(262, 78, 1.2, 'swap', .5)}${K.tenisky(236, 142)}${kid(96, 152, '#4C7DFF', { arm: -30 })}`,
    vdome: () => `${P.luka()}${domcek(150, 140, 1.15)}${kid(236, 154, '#FF6FA8', { arm: -40, flip: true })}${K.macka(72, 142, .8, 'hop')}`,
    planety: () => `${P.vesmir({ planeta: false })}<ellipse cx="40" cy="96" rx="240" ry="64" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 8" opacity=".5"/>${sun(40, 96, 30)}${K.zem(16)(196, 152)}${K.saturn(266, 58, .9, 'bob', .5)}<circle cx="122" cy="40" r="10" fill="#E0533F"/>`,
    hviezdy: () => `${P.vesmir({ planeta: false })}<path d="M70 40 L118 30 L160 46 L196 70 L250 66 L262 104 L206 112 Z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" opacity=".6"/>
      ${[[70, 40], [118, 30], [160, 46], [196, 70], [250, 66], [262, 104], [206, 112]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.9)"><g class="twinkle" style="animation-delay:${i * .3}s"><path d="${HV5}" fill="#FFE27A" stroke-width="2"/></g></g>`).join('')}
      <path d="M-4 164 C60 144 170 142 240 154 C280 160 304 168 324 176 V184 H-4Z" fill="#2E3A87" stroke-opacity=".3"/><path d="M8 166 C70 150 160 148 230 158" fill="none" stroke="#4B5BB0" stroke-width="3" opacity=".7"/>${[[120, 166, 10, 3], [196, 170, 8, 2.5], [28, 174, 7, 2]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#222C6E" stroke-width="2"/>`).join('')}${kid(62, 166, '#FFD23F', { s: .8, arm: 30 })}`,
    ciernadiera: () => `${P.vesmir({ planeta: false })}<g transform="translate(160 92)"><g class="breathe"><ellipse rx="104" ry="26" fill="#FF9F1C"/><ellipse rx="80" ry="17" fill="#FFD23F"/></g><circle r="34" fill="#05060F" stroke="#FF9F1C" stroke-width="5"/></g>
      ${kid(272, 74, '#F4F6FB', { s: .6, ruka: 60, ruka2: 105, tien: false, ciapka: 'kozmonaut', oblek: 'uniforma', nohavice: '#E3E8F3', postoj: 'skace', uces: 'kratke' })}`,
    iss: () => `${P.vesmir({ planeta: false })}<circle cx="160" cy="268" r="130" fill="#4FC3F7"/><path d="M70 170 C90 150 130 156 140 176 Z M190 150 C220 144 250 156 256 176 H200Z" fill="#4CD07D" stroke-width="2.5"/>${stanica(204, 66, .95)}
      ${kid(92, 100, '#F4F6FB', { s: .7, ruka: 55, ruka2: 110, tien: false, ciapka: 'kozmonaut', oblek: 'uniforma', nohavice: '#E3E8F3', postoj: 'skace', uces: 'culik' })}`,
    tlac: () => `${P.izba({ okno: false, obraz: false })}
      <g transform="translate(40 140)"><rect x="-26" y="-20" width="52" height="20" rx="2" fill="#A0663A"/>${[-17, -6, 5, 16].map((x, i) => `<rect x="${x - 5}" y="-28" width="10" height="10" rx="1.5" fill="#C9CED8" stroke-width="2"/><text x="${x}" y="-19.5" font-size="8" ${TXT} fill="${INK}">${'ABCD'[i]}</text>`).join('')}</g>
      <g transform="translate(144 140)"><rect x="-52" y="-120" width="14" height="120" fill="#A0663A"/><rect x="38" y="-120" width="14" height="120" fill="#A0663A"/><rect x="-60" y="-128" width="120" height="16" rx="3" fill="#8B5A2B"/><rect x="-44" y="-92" width="88" height="12" fill="#8B5A2B"/>
        <rect x="-6" y="-112" width="12" height="54" fill="#C9CED8"/><path d="M-6 -106 L6 -102 M-6 -98 L6 -94 M-6 -90 L6 -86 M-6 -76 L6 -72 M-6 -68 L6 -64" stroke-width="1.5"/>
        <path d="M0 -100 L50 -108" stroke="${INK}" stroke-width="9"/><path d="M0 -100 L50 -108" stroke="#C98A4B" stroke-width="4"/><circle cx="52" cy="-108" r="6" fill="#C98A4B"/>
        <rect x="-32" y="-58" width="64" height="10" rx="2" fill="#7D8AA0"/><path d="M-28 -38 L-24 -46 H24 L28 -38Z" fill="#fff" stroke-width="2.5"/><rect x="-44" y="-38" width="88" height="10" fill="#8B5A2B"/><rect x="-40" y="-28" width="8" height="28" fill="#A0663A"/><rect x="32" y="-28" width="8" height="28" fill="#A0663A"/></g>
      <g transform="translate(252 140)">${[0, 1, 2, 3].map(i => `<rect x="${-30 + (i % 2) * 3}" y="${-8 - i * 7}" width="60" height="7" rx="1" fill="#fff" stroke-width="2.5"/>`).join('')}</g>${K.kniha(254, 92, .85, '')}`,
    ziarovka: () => `${P.izba({ stena: '#3B3F7A', vzor: '#4A4F8F', podlaha: '#8C6A4A', okno: false, obraz: false })}<path d="M190 0 V36" stroke-width="3"/>${K.ziarovka(190, 64, 1.1, 'pulse')}${K.sviecka(84, 142, 1.2, '')}`,
    penicilin: () => `${P.lab()}${K.mikroskop(172, 120, 1, '')}${K.petri(92, 120, 1.1, '')}${bacil(122, 84, '#9BE36A', 0)}`,
    slovaci: () => `${P.luka()}${K.padak(104, 50, .9)}${kid(104, 118, '#FF9F1C', { s: .65, ruka: 24, ruka2: 24, tien: false, postoj: 'skace' })}${K.vrtulnik(186, 46, .9, 'swap')}${K.radio(226, 156, .9, '')}`,
    klima: () => `${P.luka({ obloha: '#FFE0B0', trava: '#C9D97A', kopce: '#E2D99A' })}${tovaren(84)}${K.teplomer(196, 142, 1, '')}${K.zem(22)(244, 104)}${face(244, 106, .55, 'angry')}`,
    prales: () => `${P.prales()}<path d="M31 64 H130" stroke="#8B5A2B" stroke-width="6"/>${K.papagaj(84, 44, 1)}${K.opica(234, 8, 1)}${K.zaba(156, 150, 1, 'hop')}`,
    oceany: () => `${P.voda()}${K.korytnacka(98, 86, 1.1)}${K.velryba(214, 64, .9, 'swap')}${K.ryba('#FF9F1C')(156, 130, .9, 'bob', .5)}${K.ryba('#B36BFF')(276, 120, .7, 'bob', .9)}`,
    obnovitelna: () => `${P.luka()}<g transform="translate(82 140)"><path d="M-3 0 L-1.5 -86 H1.5 L3 0Z" fill="#fff"/></g>${lopatky(82, 54, 34)}<g transform="translate(206 140)"><path d="M0 0 V-22" stroke-width="3"/><path d="M-38 -20 L-26 -52 H26 L38 -20Z" fill="#3D4FB8"/><path d="M-13 -52 L-19 -20 M13 -52 L19 -20 M-32 -36 H32" stroke="#8FD3FF" stroke-width="2"/></g>`,
    rim: () => `${P.luka({ obloha: '#FFE9C7', trava: '#E8D7A0', kopce: '#F0DDB0' })}<g transform="translate(160 140)"><rect x="-70" y="-10" width="140" height="10" fill="#FFF4E0"/><path d="M-76 -76 L0 -104 L76 -76Z" fill="#FFF4E0"/><rect x="-70" y="-78" width="140" height="10" fill="#FFF4E0"/>
      ${[-56, -28, 0, 28, 56].map(x => `<rect x="${x - 6}" y="-68" width="12" height="58" fill="#fff"/>`).join('')}</g>${tien(60, 150, 22)}${K.stit('#E0533F', '<circle r="7" fill="#FFD23F" stroke-width="2"/>')(60, 120, 1.1, '')}<g transform="translate(262 114) rotate(180)">${K.mec(0, 0, 1.1, '')}</g><ellipse cx="262" cy="153" rx="12" ry="4" fill="#C9B27A" stroke-width="2"/>`,
    morava: () => `${P.hrad()}${K.kostol(152, 142, .85, '')}${tien(206, 160, 20)}${K.zvitok(206, 150, .7, '')}`,
    objavitelia: () => `${P.more({ mraky: cloud(150, 12, .55) })}<path d="M218 106 C234 88 286 86 306 106Z" fill="#F3D9A0"/>${palma(256, 94, .62)}${pena(208, 316, 103)}
      ${K.plachetnica(112, 136, 1, 'bob')}${pena(64, 160, 130)}${vtaci(170, 40)}`,
    priemysel: () => `${P.luka({ obloha: '#E2E4EE', trava: '#B5C99A', kopce: '#C9D3B0', bezKvetov: true })}${tovaren(70)}${kolaj(152)}${K.lokomotiva(214, 152, .9, '')}`,
    mozog: () => `${P.telo()}${kid(60, 164, '#4C7DFF', { arm: -25 })}${K.mozog(178, 84, 2.6, 'breathe')}${K.blesk(72, 58, 1.2, 'twinkle')}${K.blesk(250, 104, 1.2, 'twinkle', .6)}`,
    dna: () => `${P.lab()}<rect x="151" y="110" width="30" height="9" rx="3" fill="#4C7DFF"/><path d="M166 114 V106" stroke-width="5"/><g transform="translate(166 70)"><g class="spinY"><path d="M-14 -46 C-14 -26 14 -26 14 -4 C14 18 -14 18 -14 40 M14 -46 C14 -26 -14 -26 -14 -4 C-14 18 14 18 14 40" fill="none" stroke-width="8"/><path d="M-14 -46 C-14 -26 14 -26 14 -4 C14 18 -14 18 -14 40" fill="none" stroke="#9B4DCA" stroke-width="4"/><path d="M14 -46 C14 -26 -14 -26 -14 -4 C-14 18 14 18 14 40" fill="none" stroke="#FF6FA8" stroke-width="4"/></g></g>
      ${ludko(200, 170, '#4C7DFF', { s: .95, hair: '#A8522B', uces: 'kucery' })}${ludko(240, 170, '#FF6FA8', { s: .95, hair: '#3B2A1A', d: .4 })}${kid(272, 170, '#FFD23F', { s: .75, hair: '#A8522B', uces: 'kucery', d: .8 })}`,
    imunita: () => `${P.telo('#EFFAF4')}${K.stit('#2FBF71', face(0, 0, .8))(108, 86, 1.6, 'pulse')}${bacil(222, 64, '#9BE36A', 0)}${bacil(270, 112, '#FF9EC7', .6)}${K.striekacka(190, 142, 1, '')}`,
    obchod: () => `${P.obchod()}${K.vozik(92, 142, 1.1, '')}${kid(184, 156, '#FF6FA8', { arm: -30 })}${K.taska(254, 142, 1.2, 'swap')}`,
    cesta: () => `${P.cesta()}<path d="M98 168 V84" stroke-width="5"/>${tabula(98, 90, 'AIRPORT →', '#8FD3FF')}${tabula(98, 122, '← STATION', '#FFE27A')}${kid(190, 168, '#4C7DFF', { arm: -40 })}<path d="M222 140 V131 H234 V140" fill="none" stroke-width="2.5"/><rect x="214" y="140" width="28" height="25" rx="4" fill="#FF8A3D"/><path d="M214 150 H242" stroke-width="2"/><path d="M219 144 V161" stroke="#FFB27A" stroke-width="2"/><circle cx="219" cy="167" r="2.6" fill="${INK}"/><circle cx="237" cy="167" r="2.6" fill="${INK}"/>${K.lietadlo(196, 38, 1, 'drift')}`,
    restauracia: () => `${P.izba({ stena: '#FFE9D6' })}${stol(74, 224, 98, '#FF8FB1')}${K.pizza(122, 98, .75, '')}${K.tanier(180, 94, .75, '')}
      ${ludko(272, 154, '#E5484D', { flip: true, arm: 60, skin: '#E8B38A', oblek: 'zastera' })}`,
    osebe: () => `${P.luka()}${kid(118, 152, '#FF6FA8', { arm: 32 })}${bub(126, 36, 'Hello! I am Ema.')}${K.lopta(214, 128, 1, 'hop')}`,
    vikingovia: () => `${P.more()}<g transform="translate(150 118)"><g class="bob"><path d="M-6 -12 V-86" stroke-width="4"/><path d="M-40 -82 H32 V-30 H-40Z" fill="#fff"/><path d="M-40 -70 H32 M-40 -56 H32 M-40 -42 H32" stroke="#FF5A5F" stroke-width="7"/>
      <path d="M-86 -14 C-62 16 62 16 86 -14Z" fill="#B5651D"/><path d="M86 -14 C98 -30 92 -44 80 -42 C76 -36 82 -32 86 -34" fill="none" stroke-width="5"/>${[-54, -27, 0, 27, 54].map((x, i) => `<circle cx="${x}" cy="-4" r="9" fill="${['#FFD23F', '#4C7DFF', '#FF5A5F'][i % 3]}" stroke-width="2.5"/>`).join('')}</g></g>${pena(54, 248, 122)}${vtaci(14, 84)}`,
    starosta: () => `${P.mesto()}${K.urna(96, 136, 1.1, '')}${ludko(206, 138, '#E5484D', { flip: true, arm: 40, oblek: 'sako', fuzy: 1, hair: '#8C8FA8', extra: '<path d="M-7 -39 Q-2 -28 9.6 -20" fill="none" stroke-width="6"/><path d="M-7 -39 Q-2 -28 9.6 -20" fill="none" stroke="#FFD23F" stroke-width="2.6"/>' })}${bub(208, 34, 'Dobrý deň!')}`,
    predaj: () => `${P.luka({ plot: 1, bezSlnka: true })}${sun(292, 26, 12)}<g transform="translate(176 140)"><path d="M-80 -62 V0 M80 -62 V0" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${-84 + i * 21} -88 H${-63 + i * 21} V-66 A10.5 6 0 0 1 ${-84 + i * 21} -66Z" fill="${i % 2 ? '#fff' : '#2FBF71'}"/>`).join('')}<rect x="-80" y="-34" width="160" height="34" fill="#E8B67A"/></g>
      ${kid(196, 132, '#FF6FA8', { s: 1, tien: false })}${K.jablko(124, 106, .8)}${K.hruska(154, 106, .8, 'bob', .3)}${K.mince(232, 106, .8, '')}`,
    chlieb: () => `${P.luka({ obloha: '#FFF0C8', trava: '#E8C27A', kopce: '#F3D99A', bezKvetov: true })}<g transform="translate(74 140)"><path d="M-16 0 L-8 -66 H8 L16 0Z" fill="#FFF4E0"/><path d="M-12 -66 L0 -80 L12 -66Z" fill="#E0533F"/></g>${lopatky(74, 74, 40, '#F3D2A2')}
      ${[130, 146, 162, 178, 282, 298, 314].map((x, i) => `<g class="leaf" style="animation-delay:${i * .2}s"><path d="M${x} 176 V146" stroke="#C99A2E" stroke-width="2.5"/><ellipse cx="${x}" cy="142" rx="4" ry="9" fill="#F0C24A" stroke-width="2"/></g>`).join('')}<rect x="186" y="159" width="116" height="11" rx="5.5" fill="#B5651D"/>${K.chlieb(226, 160, 1.15, '')}<g transform="translate(284 159)"><path d="M-12 0 V-20 C-19 -22 -19 -37 -6 -39 C-3 -43 3 -43 6 -39 C19 -37 19 -22 12 -20 V0Z" fill="#D9963B"/><path d="M-8 -3 V-21 C-13 -23 -13 -34 -5 -35.5 C-2 -38 2 -38 5 -35.5 C13 -34 13 -23 8 -21 V-3Z" fill="#FFE9C2" stroke-width="2"/></g>`,
    chladnicka: () => `${P.kuchyna({ bezPolice: true })}<rect x="30" y="22" width="76" height="158" rx="8" fill="#F4F7FB"/><path d="M30 76 H106 M44 44 V62 M44 92 V118" stroke-width="3"/><rect x="58" y="110" width="40" height="50" rx="4" fill="#CFEFFF" stroke-width="2"/>${K.vlocka(78, 135, 1.3, 'twinkle')}
      ${K.lad(170, 104, 1)}${K.lad(204, 104, .8, 'bob', .4)}${K.mlieko(250, 120, 1.1, '')}`,
    magnet: () => `${P.lab()}${K.magnet(112, 120, 1.3, 'swap')}${K.spinka(168, 108, 1, 'hop')}${K.spinka(196, 108, 1, 'hop', .4)}${K.kompas(258, 120, 1.1, '')}`,
    semienko: () => `${P.luka({ bezKvetov: true, bezSlnka: true })}${sun(290, 26, 11)}${[76, 160, 244].map(x => `<path d="M${x - 20} 116 H${x + 20} L${x + 14} 144 H${x - 14}Z" fill="#E07B4A"/><rect x="${x - 23}" y="110" width="46" height="8" rx="3" fill="#C9653A"/>`).join('')}
      <ellipse cx="76" cy="108" rx="5" ry="3.5" fill="#9A6234" stroke-width="2"/><path d="M160 110 V92" stroke-width="3"/><path d="M160 98 C150 96 146 88 148 84 C156 84 160 90 160 98 M160 94 C168 90 174 92 176 86 C168 82 162 86 160 94" fill="#4CD07D" stroke-width="2"/>
      <path d="M244 110 V60" stroke-width="5"/><path d="M244 110 V60" stroke="#2FB36A" stroke-width="2.5"/><path d="M244 92 C232 90 228 82 230 78 C238 78 244 84 244 92" fill="#4CD07D" stroke-width="2"/>
      <g transform="translate(244 50)"><g class="breathe">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<ellipse cx="0" cy="-14" rx="5" ry="10" fill="#FFD23F" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="10" fill="#9A6234"/>${face(0, 0, .45)}</g></g>${drop(118, 40, 0)}${drop(132, 66, .6)}`,
    dychanie: () => `${P.luka()}${kid(132, 152, '#FF5A5F', { arm: 40 })}<g class="steam"><circle cx="156" cy="96" r="5" fill="#fff" stroke-width="2"/><circle cx="170" cy="88" r="7" fill="#fff" stroke-width="2"/></g>${tree(230, 142, 1.3)}${vietor(30, 60)}`,
    omyly: () => `${P.trieda('2 + 2 = 4')}${kid(34, 162, '#FF9F1C', { arm: -20 })}${bub(150, 134, 'Skúsim znova!')}<g transform="translate(170 101) rotate(50)">${K.ceruzka(0, 0, .85, '')}</g>${K.puzzle(266, 158, .9)}`,
    animacia: () => `${P.izba({ okno: false, obraz: false })}<rect x="20" y="18" width="280" height="64" fill="#2B2240"/>${[0, 1, 2, 3].map(i => `<rect x="${32 + i * 68}" y="28" width="56" height="44" rx="3" fill="#fff" stroke-width="2"/><circle cx="${60 + i * 68}" cy="${[60, 40, 36, 58][i]}" r="8" fill="#FF5A5F" stroke-width="2"/>`).join('')}
      ${[...Array(14).keys()].map(i => `<rect x="${26 + i * 20}" y="21" width="8" height="4" rx="1" fill="#fff" stroke="none"/><rect x="${26 + i * 20}" y="75" width="8" height="4" rx="1" fill="#fff" stroke="none"/>`).join('')}${K.klapka(104, 142, 1.2, '')}${K.ceruzka(216, 122, .95, 'swap')}`,
    family: () => `${P.izba()}${ludko(70, 150, '#4C7DFF', { hair: '#3B2A1A' })}${ludko(124, 150, '#FF6FA8', { hair: '#B5651D', d: .3 })}${kid(178, 150, '#FFD23F', { s: .85, d: .6 })}${ludko(244, 150, '#B36BFF', { hair: '#E4E0EE', d: .9 })}
      ${tabula(58, 155, 'dad')}${tabula(120, 155, 'mum', '#FFB3C7')}${tabula(178, 155, 'me', '#9BE36A')}${tabula(246, 155, 'granny', '#D9C8FF')}`,
    starostlivost: () => `${P.izba()}${kid(64, 152, '#2FBF71', { arm: -30 })}${K.pes(132, 142, 1.1)}${K.misa(190, 142)}${K.skrecok(250, 142, 1.1, 'hop')}`,
    smer: () => `${P.luka({ bezMraku: true })}<path d="M160 142 V42" stroke-width="5"/>${tabula(202, 64, 'RIGHT →', '#9BE36A')}${tabula(123, 92, '← LEFT', '#FFE27A')}${tabula(160, 30, '↑ UP', '#8FD3FF')}${kid(240, 152, '#FF6FA8', { arm: 40, flip: true })}`,
    povolania: () => `${P.mesto({ bezSlnka: true, bezMraku: true })}${ludko(72, 140, '#8FD3FF', { s: 1.1, oblek: 'plast', uces: 'drdol', hair: '#8C4A2B', okuliare: 1 })}${ludko(160, 140, '#E5484D', { s: 1.1, d: .3, oblek: 'zastera', ciapka: 'kuchar', fuzy: 1, uces: 'kratke', hair: '#3B2A22' })}${ludko(248, 140, '#FF9F1C', { s: 1.1, d: .6, ciapka: 'stavbar', oblek: 'traky', nohavice: '#3F6FB5', uces: 'kratke' })}
      ${tabula(72, 25, 'lekárka', '#fff')}${tabula(160, 25, 'kuchár', '#fff')}${tabula(248, 25, 'stavbár', '#FFE27A')}`,
    mesiace: () => `${P.izba({ obraz: false })}${kalendar(30, 24)}${stol(104, 204, 100, '#FF8FB1')}${K.torta(154, 100, 1)}${pine(252, 142, 2)}${[[244, 104, '#FF5A5F'], [262, 90, '#4C7DFF'], [248, 78, '#FFD23F'], [258, 116, '#FFD23F']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke-width="1.5"/>`).join('')}<g transform="translate(252 58) scale(.8)"><g class="twinkle"><path d="${HV5}" fill="#FFD23F" stroke-width="2"/></g></g>`,
    'pri-vode': () => `${P.more()}<path d="M0 150 C60 136 140 140 200 150 C250 158 290 150 320 146 V180 H0Z" fill="#F3D9A0" stroke-opacity=".3"/><g transform="translate(66 164)"><path d="M0 0 V-74" stroke-width="7"/><path d="M0 0 V-74" stroke="#C98A4B" stroke-width="3"/><path d="M-44 -66 C-40 -108 40 -108 44 -66 Q33 -74 22 -66 Q11 -74 0 -66 Q-11 -74 -22 -66 Q-33 -74 -44 -66Z" fill="#FF5A5F"/><path d="M0 -97 C-14 -92 -22 -78 -22 -66 Q-11 -74 0 -66Z M0 -97 C14 -92 22 -78 22 -66 Q33 -74 44 -66 C42 -84 24 -96 0 -97Z" fill="#fff"/><path d="M0 -97 V-104" stroke-width="3"/></g>${kid(176, 170, '#5BB5FF', { ruka: 62, uces: 'culik', oblek: 'tricko', kratasy: 1, nohavice: '#E5484D', extra: '<path d="M-8 -36.6 L-10.6 -15 Q-6 -13 -2 -13.6 V-33Z M8 -36.6 L10.6 -15 Q6 -13 2 -13.6 V-33Z" fill="#FF7A1F" stroke-width="2.2"/><path d="M-9.6 -22 H-2 M2 -22 H9.6" stroke="#FFE27A" stroke-width="2.4"/>' })}
      <g transform="translate(262 112)"><g class="bob"><circle cx="0" cy="-8" r="12" fill="#FFD2B0"/>${face(0, -8, .5)}<path d="M-12 -18 C-12 -26 12 -26 12 -18Z" fill="#6B4226"/><circle r="15" fill="none" stroke-width="9"/><circle r="15" fill="none" stroke="#FF5A5F" stroke-width="5" stroke-dasharray="11.8 11.8"/></g></g>`,
    cestujeme: () => `${P.cesta()}${K.auto('#FF5A5F')(96, 166, .8, '')}${K.autobus(212, 166, .7, '')}${K.lietadlo(176, 44, 1, 'drift')}`,
    vlak: () => `${P.luka({ bezKvetov: true })}<path d="M198 154 V72" stroke-width="5"/>${tabula(198, 62, 'STANICA', '#fff')}${kolaj(152)}${K.lokomotiva(84, 152, .9, '')}${K.vagon('#FFB3C7')(162, 152, .9, '')}${K.vagon('#9BE36A')(232, 152, .9, '')}`,
    pracovne: () => `${P.luka({ trava: '#C9A27A', bezKvetov: true, bezSlnka: true })}${sun(96, 30, 14)}${K.zeriav(216, 142, .9, '')}${K.traktor(80, 142, .9)}${K.nakladne(170, 142, .8, 'bob', .4)}`,
    bicykel: () => `${P.cesta()}${kid(138, 160, '#2FBF71', { ciapka: 'prilba', tien: false, pohlad: 1, postoj: 'bicykel', ruka: [158, 116], ruka2: [150, 117] })}${K.bicykel(140, 160, 1, '')}`,
    lode: () => `${P.more()}${K.plachetnica(82, 132, .8, 'bob')}${pena(44, 120, 128)}${K.parnik(208, 134, .85, 'bob', .5)}${pena(160, 256, 129)}<g transform="translate(284 146)"><g class="bob"><path d="M-10 0 L-6 -26 H6 L10 0Z" fill="#FF5A5F"/><path d="M-8 -14 H8 L8.9 -7 H-8.9Z" fill="#fff" stroke-width="2"/><path d="M0 -26 V-32" stroke-width="2.5"/><circle cx="0" cy="-35" r="4" fill="#FFD23F" stroke-width="2"/><ellipse rx="14" ry="4" fill="#E0533F"/></g></g>${pena(264, 306, 148)}`,
    mars: () => `${P.mars()}${K.raketa(84, 76, 1.2)}${K.robot(222, 142, 1.1, 'hop')}`,
    automobil: () => `${P.mesto()}${K.auto('#2FBF71')(120, 164, 1.1, '')}<rect x="226" y="96" width="32" height="66" rx="5" fill="#2FBF71"/><rect x="232" y="104" width="20" height="14" rx="2" fill="#BFFFD9" stroke-width="2"/><path d="M226 140 C200 146 180 150 160 148" fill="none" stroke-width="3"/>${K.bateria(242, 76, 1, 'pulse')}`,
    ohrozene: () => `${P.savana()}${K.nosorozec(100, 142, 1.1)}${K.panda(212, 142, 1.1, 'bob', .5)}${K.orol(240, 44, 1, 'drift')}`,
    ceskoslovensko: () => `${P.hrad()}<g transform="translate(130 44)"><path d="M0 0 V96" stroke-width="3"/><g class="leaf"><path d="M0 0 H62 V21 H0Z" fill="#fff"/><path d="M0 21 H62 V42 H0Z" fill="#E0533F"/><path d="M0 0 L28 21 L0 42Z" fill="#2E5BD6"/></g></g>${K.holubica(98, 38, .8, 'drift')}${tien(182, 152, 24)}${K.zvitok(182, 138, .8, '')}`,
    pocitac: () => `${P.digi()}${stol(66, 254, 134, '#B5651D', 180)}${K.laptop(150, 134, 1.3, '')}${K.myska(226, 134, 1, '')}${K.disketa(56, 82, 1, 'bob')}`,
    umela: () => `${P.digi()}${K.robot(92, 158, 1.4)}${bub(184, 40, 'Ahoj! Pomôžem?', '#BFE7FF')}${K.mozog(228, 112, 1.6, 'breathe')}`,
    programovanie: () => `${P.digi()}<rect x="70" y="22" width="180" height="112" rx="8" fill="#0E1330" stroke-width="3"/>${[[84, 40, 60, '#FF9EC7'], [96, 58, 90, '#8FD3FF'], [96, 76, 70, '#9BE36A'], [84, 94, 50, '#FFD23F'], [96, 112, 80, '#8FD3FF']].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${c}" stroke="none"/>`).join('')}
      ${K.chrobak(226, 114, 1.1, 'hop')}${K.puzzle(288, 120, 1)}<rect x="110" y="146" width="100" height="22" rx="4" fill="#C9CED8"/><path d="M118 154 H202 M118 161 H202" stroke-width="1.5"/>`,
    bezpecnenet: () => `${P.digi()}${K.mobil(112, 96, 1.1, '')}${K.zamok(212, 82, 1.4, 'pulse')}<g transform="translate(-40 2)"><path d="M262 120 L282 128 V140 C282 152 274 158 262 162 C250 158 242 152 242 140 V128Z" fill="#2FBF71"/><path d="M254 140 L260 146 L271 134" fill="none" stroke="#fff" stroke-width="3"/></g>`,
    roboty: () => `${P.lab({ bezOkna: true })}${koleso(54, 98, 18, '#FFD23F')}${koleso(92, 106, 12, '#8FD3FF', .3)}${K.robot(150, 120, 1.1, 'hop')}${K.roboRuka(244, 120, 1.1, 'swap')}`,
    // ===== Nové témy 4.6 =====
    muzeum: () => `${P.izba({ okno: false, obraz: false })}${ramNO(28, 22, 62, 48, '#BFE7FF')}<path d="M34 64 L52 44 L62 56 L70 48 L84 64Z" fill="#8EE07A" stroke-width="2"/>${ramNO(226, 26, 54, 42, '#FFE9A8')}<circle cx="253" cy="47" r="9" fill="#FF8FB1" stroke-width="2"/>
      <rect x="108" y="112" width="104" height="28" rx="4" fill="#B5651D"/><rect x="114" y="66" width="92" height="46" rx="4" fill="#E8F6FF" opacity=".85" stroke-width="2.5"/>${K.mince(140, 108, 1.3, '')}${K.zvitok(184, 106, .8, '')}${kid(262, 152, '#FF6FA8', { flip: true, arm: -35 })}${kid(60, 152, '#4C7DFF', { s: .8 })}`,
    mesta: () => `${P.mesto()}${K.kostol(86, 142, 1.2, '')}${domcek(206, 142, .9, '#FF8FB1')}${domcek(268, 142, .7, '#FFD23F')}`,
    rodokmen: () => `${P.luka({ bezKvetov: true, bezMraku: true })}<path d="M150 150 C152 120 148 100 144 84 L176 84 C172 100 168 120 170 150Z" fill="#9A6234"/><circle cx="160" cy="58" r="52" fill="#4CD07D"/><circle cx="132" cy="38" r="12" fill="#9BEFB4" ${N}/>
      ${[[160, 24, '#FF8FB1'], [124, 52, '#8FD3FF'], [196, 52, '#FFD23F'], [100, 80, '#FF8FB1'], [160, 66, '#B36BFF'], [220, 80, '#8FD3FF']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><circle r="14" fill="${c}"/>${face(0, 0, .75)}</g>`).join('')}${kid(70, 154, '#FF6FA8', { s: .8 })}${kid(250, 154, '#4C7DFF', { s: .8, flip: true })}`,
    symboly: () => `${P.luka()}<rect x="116" y="26" width="6" height="120" rx="3" fill="#C9CED8"/><circle cx="119" cy="24" r="5" fill="#FFD23F"/><g class="drift"><rect x="122" y="30" width="86" height="16" fill="#fff"/><rect x="122" y="46" width="86" height="16" fill="#3D7BE8"/><rect x="122" y="62" width="86" height="16" fill="#E0533F"/><path d="M130 38 H152 V54 Q152 68 141 73 Q130 68 130 54Z" fill="#E0533F" stroke-width="2"/><path d="M141 43 V62 M134 49 H148 M135 55 H147" fill="none" stroke="#fff" stroke-width="3"/><path d="M131 66 Q136 58 141 63 Q146 58 151 66 Q146 71 141 73 Q136 71 131 66Z" fill="#3D7BE8" stroke-width="1.5"/></g>
      ${tien(253, 150, 12)}<rect x="250" y="120" width="6" height="32" rx="2" fill="#B5651D"/><path d="M232 76 H274 V104 Q274 126 253 136 Q232 126 232 104Z" fill="#E0533F"/><path d="M253 84 V114 M242 94 H264 M245 105 H261" fill="none" stroke="#fff" stroke-width="5"/><path d="M234.5 114 Q243 104 253 111 Q263 104 271.5 114 Q268 124 253 133 Q238 124 234.5 114Z" fill="#3D7BE8" stroke-width="2"/>${kid(60, 152, '#FFD23F', { arm: -40 })}`,
    prava: () => `${P.luka()}${kid(104, 154, '#4C7DFF', { arm: -30 })}${kid(160, 154, '#FFD23F', { skin: '#C68642', hair: '#2B2240', s: .95 })}${kid(216, 154, '#FF6FA8', { skin: '#8D5524', hair: '#2B2240', flip: true, arm: -30 })}${srdiecko(160, 54, 2.6, '#FF5A5F', 0)}${srdiecko(100, 70, 1.4, '#FF8FB1', .4)}${srdiecko(224, 70, 1.4, '#FF8FB1', .8)}`,
    referendum: () => `${P.luka({ bezKvetov: true })}<rect x="108" y="82" width="104" height="66" rx="6" fill="#B5651D"/><rect x="122" y="92" width="76" height="9" rx="4" fill="${INK}"/><rect x="132" y="48" width="56" height="62" rx="4" fill="#fff" transform="rotate(-6 160 80)"/><path d="M142 66 H178 M142 78 H178 M142 90 H166" stroke-width="3" transform="rotate(-6 160 80)"/>
      ${tien(62, 150, 10)}${tien(258, 150, 10)}<rect x="59" y="100" width="6" height="52" rx="2" fill="#B5651D"/><rect x="255" y="100" width="6" height="52" rx="2" fill="#B5651D"/><g transform="translate(62 100)"><rect x="-26" y="-34" width="52" height="46" rx="6" fill="#6FD68F"/><path d="M-12 -10 L-3 -1 L13 -22" fill="none" stroke-width="6"/></g><g transform="translate(258 100)"><rect x="-26" y="-34" width="52" height="46" rx="6" fill="#FF8F8F"/><path d="M-12 -22 L12 2 M12 -22 L-12 2" fill="none" stroke-width="6"/></g>`,
    cena: () => `${P.obchod()}${tabula(84, 106, '1 €')}${K.jablko(84, 164, 1.1)}${tabula(292, 128, '9 €', '#FFB3C7')}${K.torta(240, 166, .95)}${K.mince(160, 164, 1.2, '')}`,
    reklama: () => `${P.mesto()}<rect x="76" y="26" width="168" height="84" rx="6" fill="#FFE27A"/><path d="M110 110 V146 M210 110 V146" stroke-width="6"/>${K.lizanka(160, 98, 1.5, 'swap')}${hviezdicka(100, 50, 1.2, '#FF5A5F', 0)}${hviezdicka(222, 48, 1.2, '#4C7DFF', .5)}${hviezdicka(196, 40, .8, '#fff', 1)}${kid(280, 154, '#FF6FA8', { flip: true, s: .85 })}`,
    urok: () => `${bg('#DDF7E5')}<rect y="146" width="320" height="34" fill="#9BE0AE" ${N} stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/>${[[70, 1], [160, 2], [250, 4]].map(([x, n]) => Array.from({ length: n }, (_, i) => `<g transform="translate(${x} ${140 - i * 15})"><ellipse rx="26" ry="8" fill="#F5B700"/><path d="M-26 0 V4 A26 8 0 0 0 26 4 V0" fill="#D99A00"/></g>`).join('')).join('')}
      <path d="M44 100 L120 70 L196 50 L280 20" fill="none" stroke="#2FBF71" stroke-width="5" stroke-dasharray="8 6" class="dash"/><path d="M262 18 L284 18 L280 40" fill="none" stroke="#2FBF71" stroke-width="5"/>${tabula(160, 26, '2 %')}`,
    posta: () => `${P.luka()}<rect x="62" y="104" width="10" height="44" fill="#6B3A22"/><g transform="translate(40 70)"><rect width="56" height="38" rx="14" fill="#4C7DFF"/><rect x="8" y="12" width="32" height="6" rx="3" fill="${INK}"/><rect x="40" y="-4" width="5" height="22" fill="#E0533F"/></g>
      ${tien(244, 150, 36)}<g transform="translate(244 150)"><g transform="rotate(-8)"><rect x="-26" y="-58" width="40" height="28" rx="3" fill="#fff"/><path d="M-26 -55 L-6 -42 L14 -55" fill="none" stroke-width="2.5"/><rect x="2" y="-54" width="8" height="9" rx="1.5" fill="#FF8FB1" stroke-width="1.5"/></g><g transform="rotate(10)"><rect x="-2" y="-52" width="36" height="24" rx="3" fill="#FFF3B0"/><path d="M-2 -49 L16 -38 L34 -49" fill="none" stroke-width="2.5"/></g><path d="M-34 -30 H34 L30 0 H-30Z" fill="#B5651D"/><path d="M-34 -30 H34 V-20 Q0 -8 -34 -20Z" fill="#8A4B1F"/><rect x="-5" y="-17" width="10" height="8" rx="2" fill="#FFD23F" stroke-width="2"/></g>${ludko(150, 154, '#3D55B0', { arm: 32, oblek: 'golier', ciapka: 'policajt', nohavice: '#27336E' })}`,
    kniznica: () => `${P.izba({ okno: false, obraz: false })}<rect x="30" y="26" width="164" height="112" rx="4" fill="#B5651D"/>${[0, 1, 2].map(r => `<rect x="38" y="${34 + r * 34}" width="148" height="28" fill="#8A4B1F" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${42 + i * 17.5}" y="${38 + r * 34 + (i % 3) * 2}" width="14" height="${24 - (i % 3) * 2}" fill="${['#FF5A5F', '#4C7DFF', '#FFD23F', '#2FBF71', '#B36BFF', '#FF9F1C', '#16BFAE', '#FF6FA8'][(i + r * 3) % 8]}" stroke-width="2"/>`).join('')}`).join('')}
      ${kid(252, 164, '#2FBF71', { s: 1.35, ruka: [272, 132], ruka2: [232, 132], okuliare: 1 })}${K.kniha(252, 134, .7, '')}`,
    sviatky: () => `${P.izba()}${kalendar(128, 34)}${hviezdicka(106, 100, 1.4, '#FFD23F', 0)}${K.balon(60, 128, 1.2, 'bob')}${K.balon(268, 128, 1.1, 'bob', .6)}${K.torta(176, 142, 1)}${hviezdicka(104, 28, 1, '#FF5A5F', .4)}`,
    wifi: () => `${P.izba({ okno: false, obraz: false })}<g transform="translate(100 120)"><rect x="-34" y="-10" width="68" height="22" rx="6" fill="#4C7DFF"/><path d="M-20 -10 V-34 M20 -10 V-34" stroke-width="5"/>${dot(-18, 1)}${dot(-6, 1)}${dot(6, 1)}</g>
      ${[16, 30, 46].map((r, i) => `<g class="twinkle" style="animation-delay:${i * .3}s"><path d="M${100 - r} ${72 - r * .3} A${r + 10} ${r + 10} 0 0 1 ${100 + r} ${72 - r * .3}" fill="none" stroke="#2FBF71" stroke-width="5"/></g>`).join('')}${K.mobil(230, 118, 1.3, 'bob')}${kid(280, 154, '#FF6FA8', { flip: true, s: .75 })}`,
    fotoaparat: () => `${P.luka({ bezSlnka: true })}<g transform="translate(160 104)"><g class="bob"><rect x="-70" y="-38" width="140" height="82" rx="14" fill="#E0533F"/><rect x="-70" y="-38" width="140" height="22" rx="10" fill="#B83A2B"/><rect x="-54" y="-50" width="28" height="14" rx="4" fill="#B83A2B"/><circle cx="0" cy="4" r="32" fill="#2B2240"/><circle cx="0" cy="4" r="24" fill="#8FD3FF"/><circle cx="-8" cy="-4" r="7" fill="#fff" ${N}/><circle cx="46" cy="-28" r="6" fill="#FFE27A"/></g></g>
      <path d="M-4 8 Q160 26 324 8" fill="none" stroke-width="2.5"/><g transform="translate(266 44) rotate(6)"><rect x="-26" y="-22" width="52" height="46" fill="#fff"/><rect x="-21" y="-17" width="42" height="30" fill="#CDEBFF" stroke-width="2"/><path d="M-21 13 L-6 -2 L4 8 L10 2 L21 13Z" fill="#6FD68F" stroke-width="2"/><rect x="-4" y="-29" width="8" height="14" rx="2" fill="#C98A4B" stroke-width="2"/></g>`,
    tlaciaren3d: () => `${P.lab()}<g transform="translate(150 122) scale(.62)"><rect x="-80" y="-4" width="160" height="10" rx="4" fill="#4C7DFF"/><rect x="-80" y="-104" width="10" height="104" fill="#4C7DFF"/><rect x="70" y="-104" width="10" height="104" fill="#4C7DFF"/><rect x="-80" y="-112" width="160" height="12" rx="4" fill="#4C7DFF"/>
      <g class="bob"><rect x="-22" y="-100" width="44" height="26" rx="5" fill="#FFD23F"/><path d="M-6 -74 H6 L0 -60Z" fill="#E0533F"/></g>
      <rect x="-24" y="-18" width="48" height="14" fill="#FF8FB1"/><rect x="-20" y="-32" width="40" height="14" fill="#FF8FB1"/><rect x="-14" y="-46" width="28" height="14" fill="#FF8FB1"/><rect x="-8" y="-58" width="16" height="12" fill="#FF8FB1"/></g>`,
    atom: () => `${bg('#E4DCFF')}<g transform="translate(160 90)">${[0, 60, 120].map((a, i) => `<ellipse rx="70" ry="24" fill="none" stroke-width="3" transform="rotate(${a})"/>`).join('')}<g class="spin">${[0, 60, 120].map(a => `<circle cx="70" cy="0" r="8" fill="#4C7DFF" transform="rotate(${a}) rotate(${a * 3})"/>`).join('')}</g>
      <circle cx="-7" cy="-5" r="12" fill="#FF5A5F"/><circle cx="8" cy="-3" r="12" fill="#8FD3FF"/><circle cx="0" cy="10" r="12" fill="#FF8F8F"/><circle cx="-3" cy="-11" r="5" fill="#fff" opacity=".6" ${N}/></g>`,
    skupenstva: () => `${bg('#E8F4FF')}${K.lad(60, 118, 1.5, 'bob')}<g transform="translate(160 108)"><ellipse cx="0" cy="38" rx="26" ry="4" fill="${INK}" opacity=".12" ${N}/><path d="M0 -42 C14 -20 28 -6 28 8 A28 28 0 0 1 -28 8 C-28 -6 -14 -20 0 -42Z" fill="#3D8BFF"/><circle cx="-10" cy="4" r="6" fill="#fff" opacity=".6" ${N}/></g>${cloud(238, 80, 1.4)}<path d="M104 90 H132 M118 82 L132 90 L118 98" fill="none" stroke-width="4"/><path d="M200 90 H228 M214 82 L228 90 L214 98" fill="none" stroke-width="4"/><rect y="146" width="320" height="34" fill="#C9E4F8" ${N} stroke-opacity=".3"/><path d="M0 146 H320" stroke-opacity=".3"/>`,
    svetlo: () => `${bg('#2B2447')}${K.ziarovka(56, 112, 1.5, 'pulse')}<path d="M92 82 L170 100 L92 122Z" fill="#FFF3B0" opacity=".85" ${N}/><path d="M170 66 L210 66 L190 128Z" fill="#E8F6FF" stroke-width="3"/>
      ${['#FF5A5F', '#FF9F1C', '#FFD23F', '#2FBF71', '#3D8BFF', '#B36BFF'].map((c, i) => `<path d="M194 106 L${300} ${60 + i * 14}" stroke="${c}" stroke-width="6" ${''}/>`).join('')}${hviezdicka(40, 30, 1, '#FFE27A', 0)}${hviezdicka(120, 28, .8, '#fff', .6)}`,
    burka: () => `${P.luka({ obloha: '#8C93BA', bezSlnka: true, bezOblakov: true, kopce: '#8CC9A0', trava: '#6DBF7E' })}${cloud(22, 36, 1.5, 0, '#C9CCDD')}${cloud(144, 34, 1.7, -2, '#B8BCD2')}${K.blesk(160, 108, 1.5, 'pulse')}${[60, 100, 210, 234].map((x, i) => drop(x, 90 + (i % 2) * 20, i * .3)).join('')}${kid(266, 154, '#FF9F1C', { flip: true, s: .85 })}`,
    sopka: () => `${bg('#FFD9B5')}${sun(46, 40, 14)}<path d="M40 150 L128 56 H192 L282 150Z" fill="#8B5A2B"/><path d="M128 56 L140 70 L152 54 L168 70 L182 56 L192 56Z" fill="#E0533F"/><path d="M140 62 C134 80 120 94 112 110 C106 124 108 136 102 150 H120 C124 136 126 124 132 112 C140 96 150 80 154 64Z" fill="#FF7A1A" stroke-width="2.5"/><path d="M172 64 C180 82 194 96 202 112 C208 126 212 138 220 150 H238 C230 134 224 120 216 106 C206 90 194 76 186 62Z" fill="#FF9F1C" stroke-width="2.5"/><path d="M124 112 q6 -10 10 -20 M206 108 q-6 -10 -10 -20" fill="none" stroke="#FFD23F" stroke-width="2.5"/>
      <g class="steam"><circle cx="160" cy="36" r="12" fill="#6A6F94"/><circle cx="176" cy="20" r="14" fill="#8C93BA"/></g>${hviezdicka(120, 40, .8, '#FF5A5F', 0)}${hviezdicka(206, 36, .8, '#FF9F1C', .5)}<rect y="150" width="320" height="30" fill="#C9A06A" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/>`,
    fotosynteza: () => `${P.luka({ bezSlnka: true, bezKvetov: true })}${sun(72, 60, 16)}${kvet(190, 96, '#FF8FB1')}<g transform="translate(190 120)" fill="#2FBF71"><path d="M0 0 C-12 -26 -40 -30 -56 -18 C-42 6 -16 10 0 0Z"/><path d="M0 8 C12 -18 40 -22 56 -10 C42 14 16 18 0 8Z"/><path d="M-4 -1 L-42 -16 M4 7 L42 -8" fill="none" stroke="#1E8F50" stroke-width="2.5"/></g><path d="M96 72 L138 100" stroke="#FFB300" stroke-width="5" stroke-dasharray="6 5" class="dash"/><path d="M190 150 C180 158 168 160 158 168 M190 150 C198 162 208 164 214 172 M190 150 V170" fill="none" stroke="#9A6234" stroke-width="3.5"/>${drop(148, 158, 0)}${drop(232, 162, .5)}<g fill="#EAF6FF">${[[252, 78, 7], [272, 62, 10], [258, 40, 6]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" stroke-width="2"/>`).join('')}</g>`,
    potenie: () => `${P.luka({ bezKvetov: true })}${kid(160, 156, '#FF9F1C', { s: 1.5, arm: -20 })}${[[145, 72], [176, 72], [136, 92], [185, 94]].map(([x, y], i) => drop(x, y, i * .4)).join('')}`,
    skytavka: () => `${P.izba()}${kid(120, 156, '#4C7DFF', { s: 1.45 })}${bub(60, 96, 'hik!', '#FFF3B0')}${bub(186, 112, 'hik!', '#FFE27A')}`,
    odtlacky: () => `${P.papier()}<rect x="72" y="26" width="96" height="128" rx="8" fill="#fff"/><rect x="84" y="134" width="72" height="14" rx="5" fill="#3A4FD0"/><g transform="translate(120 88)"><ellipse rx="46" ry="56" fill="#FFE2C8" stroke="none"/><g fill="none" stroke="#3A4FD0" stroke-width="3.2"><path d="M-2 12 C-10 4 -8 -12 2 -12 C11 -12 12 0 10 14"/><path d="M-10 22 C-20 8 -18 -22 2 -22 C20 -22 22 -4 19 18"/><path d="M-14 36 C-30 14 -28 -32 2 -32 C28 -32 32 -8 29 10 C28 20 27 26 25 32"/><path d="M-27 33 C-42 6 -36 -42 2 -42 C34 -42 40 -16 39 4"/><path d="M38 14 C37 26 34 35 30 40"/><path d="M-36 -20 C-26 -46 -8 -52 6 -51 C24 -50 36 -40 41 -26"/><path d="M-1 24 C2 30 8 34 14 34 M-6 36 C0 44 8 48 18 46"/></g></g>${K.lupa(214, 90, 1.3, 'bob')}<g transform="translate(272 154)"><rect x="-34" y="-16" width="68" height="28" rx="8" fill="#3A4FD0"/><rect x="-28" y="-12" width="56" height="10" rx="4" fill="#7B8CFF" stroke="none"/></g><g transform="translate(272 108) rotate(-6)"><path d="M-13 40 V-4 C-13 -22 13 -22 13 -4 V40Z" fill="#FFD2B0"/><path d="M-7 -4 q7 -7 14 0 M-8 3 q8 -8 16 0" fill="none" stroke="#C99A6E" stroke-width="2"/></g>`,
    pust: () => `${bg('#FFEBB0')}${sun(266, 38, 18)}<path d="M0 126 C60 92 120 110 170 120 C230 104 280 110 320 128 V180 H0Z" fill="#F7C95A" stroke-opacity=".3"/><path d="M0 150 C80 128 180 142 320 138 V180 H0Z" fill="#F2B83F" stroke-opacity=".3"/>
      ${(() => { /* ťava (dvojhrbá): štyri nohy s kolenami a kopytami, dlhý krk v tvare U, hlava s uchom, deka medzi hrbmi */
        const noha = (x, c) => `<path d="M${x - 4} -34 L${x - 4.5} -19 Q${x - 6.5} -16 ${x - 4} -12 L${x - 3.5} -4 H${x + 3.5} L${x + 4} -12 Q${x + 6} -16 ${x + 4.5} -19 L${x + 4} -34Z" fill="${c}" stroke-width="2.5"/><path d="M${x - 5.5} 0 Q${x - 5.5} -4.5 ${x - 3.5} -4.5 H${x + 3.5} Q${x + 5.5} -4.5 ${x + 5.5} 0Z" fill="#7A4A26" stroke-width="2.5"/>`;
        return `<g transform="translate(104 142)"><ellipse cx="2" cy="1" rx="46" ry="5" fill="${INK}" opacity=".15" ${N}/>
        ${noha(-24, '#A86E3A')}${noha(18, '#A86E3A')}${noha(-33, '#C98A4B')}${noha(27, '#C98A4B')}
        <path d="M-39 -40 C-47 -34 -48 -24 -46 -15" fill="none" stroke-width="2.5"/><path d="M-46 -17 q-4 4 -1 9 q3 -3 4 0 q2 -5 -3 -9Z" fill="#7A4A26" stroke-width="2"/>
        <path d="M20 -48 C32 -48 38 -44 43 -50 C47 -58 47 -70 51 -78 L63 -73 C59 -64 59 -52 54 -42 C48 -32 38 -29 28 -30Z" fill="#C98A4B"/><path d="M46 -48 C50 -42 50 -36 46 -34" fill="none" stroke="#A86E3A" stroke-width="2"/>
        <path d="M-40 -36 C-46 -42 -42 -52 -34 -54 C-31 -70 -16 -75 -12 -58 C-6 -77 12 -75 14 -56 C21 -54 27 -50 31 -44 C35 -38 34 -32 28 -28 C10 -24 -20 -24 -34 -28 C-38 -30 -40 -32 -40 -36Z" fill="#C98A4B"/>
        <path d="M-30 -30 C-14 -27 10 -27 24 -31 C14 -35 -16 -35 -30 -30Z" fill="#E2AE72" ${N}/><path d="M-29 -60 Q-22 -70 -16 -64 M1 -66 Q7 -71 12 -63" fill="none" stroke="#E9BE86" stroke-width="3" ${''}/>
        <path d="M-18 -55 Q-11 -60 -4 -57 L-2 -38 Q-10 -35 -19 -38Z" fill="#E0533F" stroke-width="2.5"/><path d="M-18.5 -49 Q-11 -52 -3 -50 M-18.8 -43 Q-11 -46 -2.6 -44" fill="none" stroke="#FFD23F" stroke-width="2.5"/>${[-17, -11, -5].map(x => `<circle cx="${x}" cy="-35" r="1.8" fill="#FFD23F" stroke-width="1.2"/>`).join('')}
        <path d="M54 -82 L52 -90 L59 -85Z" fill="#A86E3A" stroke-width="2.5"/><path d="M50 -78 C52 -86 62 -87 68 -81 C74 -79 80 -77 80 -71 C80 -66 75 -64 69 -65 C63 -65 55 -67 51 -72Z" fill="#C98A4B"/>
        <path d="M70 -79 Q75 -78 78 -74" fill="none" stroke="#A86E3A" stroke-width="2"/><g class="blink">${dot(62, -77, 2.3)}</g><path d="M58.5 -80.5 q3 -2 6.5 -.5" fill="none" stroke-width="1.6"/><circle cx="77" cy="-71" r="1.1" fill="${INK}" ${N}/><path d="M71 -67 q4 2 8 -1" fill="none" stroke-width="1.8"/><ellipse cx="66" cy="-70" rx="3" ry="1.8" fill="#FF8FB1" opacity=".8" ${N}/></g>`; })()}
      <g transform="translate(250 142)"><ellipse cx="0" cy="1" rx="26" ry="4" fill="${INK}" opacity=".15" ${N}/><path d="M-6 -12 H-14 Q-22 -12 -22 -20 V-34 Q-22 -38 -18 -38 Q-14 -38 -14 -34 V-22 H-6Z" fill="#4CD07D"/><path d="M6 -18 H14 Q22 -18 22 -26 V-42 Q22 -46 18 -46 Q14 -46 14 -42 V-28 H6Z" fill="#4CD07D"/>
        <rect x="-8" y="-54" width="16" height="54" rx="8" fill="#4CD07D"/><path d="M-2 -48 V-4 M3 -46 V-6" stroke="#2FA65A" stroke-width="1.6"/><path d="M-8 -38 l-3 -1 M-8 -24 l-3 1 M8 -32 l3 -1 M8 -14 l3 1 M-18 -30 l-3 0 M18 -38 l3 0" stroke-width="1.4"/><path d="M-4 -50 Q-6 -36 -5 -8" fill="none" stroke="#9BEFB4" stroke-width="2"/><circle cx="0" cy="-57" r="4.5" fill="#FF6FA8" stroke-width="2"/></g>`,
    rieky: () => `${bg('#CDEBFF')}${cloud(200, 14, .8)}<path d="M-10 110 L40 40 L70 78 L96 30 L140 100 L170 110Z" fill="#9FA6C4"/><path d="M96 30 L84 48 L96 44 L108 52Z" fill="#fff" stroke-width="2"/><path d="M0 110 H320 V180 H0Z" fill="#8EE07A" stroke-opacity=".3"/><path d="M96 46 C104 70 140 80 120 108 C100 130 190 134 168 160 L150 180 H112 C130 162 146 150 134 140 C100 126 130 110 118 96 C104 80 92 66 96 46Z" fill="#3D8BFF" stroke-width="2.5"/><rect y="164" width="320" height="16" fill="#3D8BFF" ${N} stroke-opacity=".3"/>${tree(46, 150, .8)}${tree(220, 146, .8)}${pine(290, 150, .8)}`,
    ostrovy: () => `${P.more({ mraky: cloud(214, 16, .6) + cloud(270, 42, .45, -2) })}<g transform="translate(160 146)"><ellipse cx="0" cy="2" rx="98" ry="12" fill="#8FDDFB" stroke="none"/><path d="M-82 4 C-68 -18 -34 -28 0 -28 C36 -28 68 -18 84 4Z" fill="#F7D98B"/><path d="M-52 -10 q6 -3 12 0 M30 -16 q6 -3 12 0 M-12 -20 q5 -3 10 0" fill="none" stroke="#E2B95E" stroke-width="2.5"/>${palma(-40, -22, 1)}<path d="M38 -8 q3 -12 13 -10 q10 -4 13 8Z" fill="#A9B2C3" stroke-width="2.5"/><path d="M46 -14 q3 -2 6 -1" fill="none" stroke="#fff" stroke-width="2"/></g>${pena(52, 270, 148)}<path d="M40 156 q8 -4 16 0 M262 158 q8 -4 16 0" fill="none" stroke="#fff" stroke-width="2.5"/>${vtaci(196, 62)}`,
    ucenie: () => `${P.trieda()}${kid(130, 156, '#4C7DFF', { s: 1.3, arm: -20 })}${K.kniha(234, 126, 1.3, 'bob')}${K.ziarovka(130, 40, .72, 'pulse')}${hviezdicka(216, 46, 1, '#FFD23F', 0)}`,
    trpezlivost: () => `${P.izba()}${K.kvetinac(220, 142, 1.5, '')}${K.budik(140, 152, 1.4, '')}${kid(64, 154, '#2FBF71', { s: .9 })}`,
    fantazia: () => `${P.luka({ obloha: '#E5D4FF', bezSlnka: true })}${sun(294, 26, 11)}${K.raketa(238, 100, 1.1, 'bob')}${K.sarkan(80, 66, 1.2, 'drift')}${kid(160, 154, '#B36BFF', { arm: -45, s: 1.15 })}${hviezdicka(130, 40, 1, '#FFD23F', 0)}${hviezdicka(200, 36, .8, '#FF8FB1', .6)}`,
    vianoce: () => `${P.izba({ okno: false, obraz: false })}<g transform="translate(160 146)"><rect x="-8" y="-24" width="16" height="28" fill="#9A6234"/><path d="M0 -118 L40 -64 H20 L52 -20 H-52 L-20 -64 H-40Z" fill="#2FB36A"/><path d="M0 -130 L5 -118 L18 -118 L8 -110 L12 -98 L0 -106 L-12 -98 L-8 -110 L-18 -118 L-5 -118Z" fill="#FFD23F" stroke-width="2"/>${[[-14, -60, '#FF5A5F'], [16, -40, '#4C7DFF'], [-24, -30, '#FFD23F'], [6, -84, '#FF8FB1']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke-width="2"/>`).join('')}</g>
      <rect x="70" y="118" width="34" height="28" fill="#FF5A5F"/><path d="M87 118 V146 M70 130 H104" stroke="#FFD23F" stroke-width="5"/><rect x="214" y="124" width="28" height="22" fill="#4C7DFF"/><path d="M228 124 V146 M214 134 H242" stroke="#FFD23F" stroke-width="5"/>${kid(272, 154, '#FF6FA8', { flip: true, s: .8 })}`,
    velkanoc: () => `${P.luka()}${[[90, '#FF8FB1', '#FFD23F'], [160, '#8FD3FF', '#FF5A5F'], [230, '#FFD23F', '#4C7DFF']].map(([x, a, b], i) => `<g transform="translate(${x} 140)"><g class="${i === 1 ? 'bob' : ''}"><ellipse cx="0" cy="-32" rx="26" ry="34" fill="${a}"/><path d="M-26 -34 L-17 -44 L-9 -34 L0 -44 L9 -34 L17 -44 L26 -34" fill="none" stroke="${b}" stroke-width="5"/><circle cx="0" cy="-18" r="5" fill="${b}" stroke-width="2"/></g></g>`).join('')}${K.kuriatko(280, 150, .9, 'hop')}<path d="M20 150 C26 110 22 90 30 70" fill="none" stroke="#9A6234" stroke-width="4"/>${[78, 92, 106].map(y => `<ellipse cx="28" cy="${y - 4 + 0}" rx="5" ry="7" fill="#D9D2C3" stroke-width="2"/>`).join('')}`,
    film: () => `${bg('#2B2447')}<rect x="76" y="20" width="168" height="94" rx="6" fill="#fff"/><path d="M82 108 L130 66 L158 92 L184 74 L238 108Z" fill="#6FD68F" stroke-width="2"/><circle cx="212" cy="46" r="12" fill="#FFD23F" stroke-width="2"/>${K.klapka(56, 150, 1.1, 'bob')}<g transform="translate(220 138)"><rect width="84" height="30" fill="#4A3F7A"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${6 + i * 13}" y="4" width="7" height="6" fill="#fff" stroke-width="1.5"/><rect x="${6 + i * 13}" y="20" width="7" height="6" fill="#fff" stroke-width="1.5"/>`).join('')}</g>`,
    zvspanok: () => `${P.luka({ obloha: '#2E3A87', bezSlnka: true, kopce: '#3E8A6A', trava: '#357A5A' })}${mesiacik(266, 36, 20)}${hviezdicka(60, 30, 1, '#FFE27A', 0)}${hviezdicka(192, 30, .8, '#fff', .5)}${K.pes(100, 156, 1.3, '')}${K.macka(214, 156, 1.3, '')}${[[93.5, 96.2, '#C98A4B'], [106.5, 96.2, '#C98A4B'], [207.5, 101.4, '#FFB060'], [220.5, 101.4, '#FFB060']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" ${N}/><path d="M${x - 3.2} ${y - .5} q3.2 3.2 6.4 0" fill="none" stroke-width="2"/>`).join('')}${bub(120, 62, 'Zzz', '#E5D4FF')}${bub(230, 76, 'Zzz', '#E5D4FF')}`,
    zvjedlo: () => `${P.luka()}${K.krava(90, 152, 1.2, 'bob')}${K.vevericka(204, 152, 1.2, 'hop')}${K.jablko(262, 150, .9, '')}${kid(28, 156, '#FF9F1C', { s: .6 })}`,
    zvdomov: () => `${P.les()}<g transform="translate(160 164)"><rect x="-14" y="-96" width="28" height="96" fill="#9A6234"/><circle cx="0" cy="-100" r="46" fill="#4CD07D"/><circle cx="-18" cy="-118" r="10" fill="#7FE0A0" ${N}/><ellipse cx="0" cy="-70" rx="30" ry="12" fill="#C98A4B"/><path d="M-30 -72 Q0 -50 30 -72" fill="#C98A4B"/></g>${K.kuriatko(148, 98, .55, 'hop')}${K.kuriatko(174, 98, .55, 'hop', .4)}${K.vevericka(260, 152, 1, '')}`,
    trojuholniky: () => `${bg('#FFF1DC')}<rect y="150" width="320" height="30" fill="#F2D2A2" ${N}/><path d="M0 150 H320" stroke-opacity=".3"/>${domcek(64, 146, 1.1, '#FF8FB1')}${tien(160, 148, 46)}<g transform="translate(160 128)"><path d="M-48 20 L0 -70 L48 20Z" fill="#FFD23F"/><circle cx="-8" cy="-6" r="8" fill="#E0533F" stroke-width="2"/><circle cx="12" cy="10" r="8" fill="#E0533F" stroke-width="2"/><circle cx="-2" cy="-34" r="6" fill="#E0533F" stroke-width="2"/></g>${K.trojuholnik(254, 150, 1.4, '')}`,
    zrkadlo: () => `${P.izba({ okno: false, obraz: false })}<rect x="168" y="12" width="136" height="148" rx="12" fill="#B5651D"/><rect x="176" y="20" width="120" height="132" rx="7" fill="#E3F4FF" stroke-width="2.5"/><path d="M186 40 L206 26 M190 60 L218 40" stroke="#fff" stroke-width="4"/>${kid(92, 152, '#FF6FA8', { arm: 55, s: 1.2 })}<g opacity=".75">${kid(236, 152, '#FF6FA8', { arm: 55, s: 1.2, flip: true })}</g>`,
    teplefarby: () => `<rect width="160" height="180" fill="#FFD9A0" ${N}/><rect x="160" width="160" height="180" fill="#BFE7FF" ${N}/><path d="M160 0 V180" stroke-width="3"/>${sun(80, 62, 22)}${K.ohen(40, 146, 1.2, '')}${K.vlocka(244, 70, 1.5, '')}${K.snehuliak(270, 152, 1)}${K.paleta(112, 144, 1.1, '')}`,
    upratovanie: () => `${P.izba({ okno: false })}${kos(70, '#4C7DFF')}${K.medvedik(160, 142, 1.3, 'bob')}${K.metla(250, 140, 1.3, 'swap')}${K.puzzle(116, 150, .8, '')}`,
    narodeniny: () => `${P.izba()}${K.torta(160, 140, 1.6, '')}${K.balon(56, 128, 1.2, 'bob')}${K.balon(268, 128, 1.1, 'bob', .6)}${hviezdicka(100, 60, 1, '#FFD23F', 0)}${hviezdicka(206, 30, 1, '#FF5A5F', .5)}`,
    pecenie: () => `${P.kuchyna()}${K.misa(92, 122, 1.3, 'bob')}${K.torta(200, 124, 1.2, '')}${K.mlieko(272, 124, 1, '')}`,
    vietor: () => `${P.luka({ obloha: '#BFE7FF' })}${vietor(20, 40)}${vietor(190, 76)}${K.sarkan(96, 72, 1.1, 'drift')}<g transform="translate(250 146)"><path d="M-14 0 L-8 -70 H8 L14 0Z" fill="#F3D2A2"/>${lopatky(0, -76, 38, '#fff')}</g>`,
    vcera: () => `${P.izba({ okno: false, obraz: false })}${kalendar(30, 50)}${kalendar(126, 30)}${kalendar(222, 50)}<circle cx="159" cy="62" r="0" fill="none"/>${sun(159, 110, 6)}<path d="M104 80 H116 M110 72 L118 80 L110 88" fill="none" stroke-width="3.5"/><path d="M200 80 H212 M206 72 L214 80 L206 88" fill="none" stroke-width="3.5"/>${mesiacik(63, 120, 9)}${K.budik(255, 142, .65, '')}`,
    mraky: () => `${P.luka({ bezOblakov: true })}${cloud(24, 40, 1.5)}${cloud(138, 46, 1.9, -2)}${cloud(214, 74, 1, -4)}${drop(190, 92, 0)}${drop(210, 104, .3)}${drop(176, 108, .6)}${kid(80, 154, '#FF9F1C', { ruka: 48 })}`,
    prechod: () => `${P.mesto()}${[104, 126, 148, 170, 192].map(x => `<rect x="${x}" y="141" width="14" height="36" rx="2" fill="#fff" stroke-width="2"/>`).join('')}${K.auto('#FF5A5F')(264, 172, .95, '')}${kid(150, 166, '#FF9F1C', { arm: -60, s: .9 })}`,
    cislo112: () => `${bg('#FFF1DC')}<g transform="translate(160 56) scale(.75)"><rect x="-44" y="-52" width="88" height="104" rx="14" fill="#4C4F6B"/><rect x="-36" y="-40" width="72" height="78" rx="6" fill="#CDEBFF"/><text y="12" font-size="34" ${TXT} fill="#E0533F">112</text></g>${K.sanitka(64, 164, .9, '')}${K.hasici(160, 166, .9, '')}${K.policia(260, 164, .9, '')}`,
    helma: () => `${P.luka({ bezKvetov: true, plot2: false })}<rect y="142" width="320" height="30" fill="#8C8FA8" stroke-opacity=".3"/><path d="M8 157 H34 M74 157 H100 M140 157 H166 M206 157 H232 M272 157 H298" stroke="#fff" stroke-width="4"/>${kid(120, 150, '#4C7DFF', { s: 1.3, ciapka: 'prilba' })}${K.bicykel(222, 150, 1.2, '')}`,
    zatmenie: () => `${P.vesmir({ planeta: false })}<g transform="translate(160 90)"><g class="spin">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path d="M0 -52 V-76" stroke="#FFB300" stroke-width="6" transform="rotate(${a})"/>`).join('')}</g><circle r="48" fill="#FFD23F"/><circle cx="18" cy="-4" r="46" fill="#2B2447"/><circle cx="8" cy="-14" r="6" fill="#3A3A66" ${N}/></g>`,
    saturn: () => `${P.vesmir({ planeta: false })}${K.saturn(160, 100, 2.2, 'bob')}${hviezdicka(40, 40, 1, '#FFE27A', 0)}${hviezdicka(270, 50, .8, '#fff', .5)}`,
    telefon: () => `${bg('#E8F4FF')}<g transform="translate(138 158) scale(1.3)"><path d="M-70 0 L-56 -44 Q-54 -50 -46 -50 H46 Q54 -50 56 -44 L70 0Z" fill="#D94B45"/><path d="M-56 -6 Q0 2 56 -6" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/><circle cx="0" cy="-24" r="21" fill="#fff"/><circle cx="0" cy="-24" r="6" fill="#D94B45"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${(Math.cos(i * .63 - .3) * 14).toFixed(1)}" cy="${(-24 + Math.sin(i * .63 - .3) * 14).toFixed(1)}" r="2.7" fill="#D94B45" stroke="none"/>`).join('')}<rect x="-20" y="-60" width="10" height="11" fill="#8C2B28"/><rect x="10" y="-60" width="10" height="11" fill="#8C2B28"/><path d="M-62 -70 Q-62 -80 -52 -80 H-30 Q-22 -80 -22 -72 V-66 Q-22 -62 -28 -62 H-44 Q-52 -62 -52 -58 H-62Z M62 -70 Q62 -80 52 -80 H30 Q22 -80 22 -72 V-66 Q22 -62 28 -62 H44 Q52 -62 52 -58 H62Z" fill="#B53A36"/><path d="M-22 -72 H22" stroke-width="11"/><path d="M-22 -72 H22" stroke="#B53A36" stroke-width="5"/></g>${K.mobil(268, 124, 1.1, '')}`,
    okuliare: () => `${bg('#FFF1DC')}<g transform="translate(160 78)"><circle cx="-48" cy="0" r="38" fill="#CDEBFF"/><circle cx="48" cy="0" r="38" fill="#CDEBFF"/><circle cx="-48" cy="0" r="38" fill="none" stroke-width="7"/><circle cx="48" cy="0" r="38" fill="none" stroke-width="7"/><path d="M-10 -4 Q0 -14 10 -4" fill="none" stroke-width="6"/><path d="M-86 -4 L-110 -16 M86 -4 L110 -16" stroke-width="6"/><path d="M-62 -16 L-48 -26 M34 -16 L48 -26" stroke="#fff" stroke-width="5" ${''}/></g>${K.kniha(160, 138, .9, '')}`,
    ladovce: () => `${P.more()}<path d="M96 98 L80 128 L104 156 L168 162 L206 138 L196 98Z" fill="#A9E0FF" opacity=".85"/><path d="M96 98 L120 58 L136 74 L160 38 L196 98Z" fill="#fff"/><path d="M60 98 C80 92 90 104 110 98 C130 92 150 104 170 98 C190 92 200 104 230 98" fill="none" stroke-width="3"/>${drop(124, 82, 0)}${drop(176, 78, .5)}${drop(150, 92, 1)}<path d="M236 106 L246 94 L258 106Z" fill="#fff"/>`,
    utesy: () => `${bg('#7FD0F5')}<rect y="130" width="320" height="50" fill="#F2D2A2" ${N} stroke-opacity=".3"/><path d="M0 130 H320" stroke-opacity=".3"/>${[[40, '#FF6FA8', 70], [88, '#FF9F1C', 90], [220, '#B36BFF', 80], [270, '#FF6FA8', 64]].map(([x, c, h]) => `<g transform="translate(${x} 140)"><path d="M0 0 V${-h} M0 ${-h * .5} L-14 ${-h * .75} M0 ${-h * .6} L14 ${-h * .85}" stroke="${c}" stroke-width="10" fill="none"/><path d="M0 0 V${-h} M0 ${-h * .5} L-14 ${-h * .75} M0 ${-h * .6} L14 ${-h * .85}" stroke="${INK}" stroke-width="2" fill="none" opacity=".4"/></g>`).join('')}${K.ryba('#FF9F1C')(150, 80, 1.2, 'bob')}${K.ryba('#4C7DFF')(190, 112, .9, 'bob', .6)}${[[120, 50], [210, 60], [250, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + i}" fill="#fff" opacity=".7" stroke-width="2"/>`).join('')}`,
    recyklacia: () => `${P.luka({ bezKvetov: true, bezMraku: true })}${kos(70, '#4C7DFF')}${kos(160, '#FFD23F')}${kos(250, '#2FBF71')}<g transform="translate(160 36) scale(.85)"><g class="spin"><path d="M-22 0 A22 22 0 0 1 12 -19" fill="none" stroke="#2FBF71" stroke-width="7"/><path d="M22 0 A22 22 0 0 1 -12 19" fill="none" stroke="#2FBF71" stroke-width="7"/><path d="M6 -28 L18 -18 L4 -10Z M-6 28 L-18 18 L-4 10Z" fill="#2FBF71"/></g></g>`,
    cinskymur: () => `${bg('#CDEBFF')}${sun(40, 30, 14)}<path d="M-10 118 L50 56 L90 100 L140 44 L200 108 L250 70 L330 130 V180 H-10Z" fill="#9FC9A2" stroke-opacity=".3"/>
      ${(() => { const W = [[-10, 150], [40, 120], [90, 92], [130, 100], [170, 70], [215, 80], [260, 50], [330, 58]], top = W.map(p => p.join(' ')).join(' L'), bot = W.slice().reverse().map(([x, y]) => x + ' ' + (y + 16)).join(' L'); let zub = ''; for (let i = 0; i < W.length - 1; i++) { const [x1, y1] = W[i], [x2, y2] = W[i + 1], d = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(d / 13), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; for (let k = 0; k < n; k++) { const t = (k + .5) / n; zub += `<rect x="${(x1 + (x2 - x1) * t - 4).toFixed(1)}" y="${(y1 + (y2 - y1) * t - 6).toFixed(1)}" width="8" height="7" fill="#C9B8A0" stroke-width="2" transform="rotate(${a.toFixed(1)} ${(x1 + (x2 - x1) * t).toFixed(1)} ${(y1 + (y2 - y1) * t).toFixed(1)})"/>`; } } const veza = ([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-30" width="26" height="46" fill="#C9B8A0"/><path d="M-13 -30 V-38 H-7 V-30 M-3 -30 V-38 H3 V-30 M7 -30 V-38 H13 V-30" fill="#C9B8A0"/><rect x="-5" y="-20" width="10" height="13" rx="2" fill="#5B4B7A" stroke-width="2"/></g>`; return `<path d="M-10 150 L40 120 L90 92 L130 100 L170 70 L215 80 L260 50 L330 58 V180 H-10Z" fill="#6FD68F" stroke-opacity=".3"/>${zub}<path d="M${top} L${bot}Z" fill="#C9B8A0"/><path d="M${W.map(([x, y]) => x + ' ' + (y + 8)).join(' L')}" fill="none" stroke-width="1.5"/>${veza(W[2])}${veza(W[4])}${veza(W[6])}`; })()}`,
    mayovia: () => `${P.prales()}<g transform="translate(160 150)">${[0, 1, 2, 3].map(i => `<rect x="${-70 + i * 14}" y="${-24 - i * 24}" width="${140 - i * 28}" height="24" fill="${['#C9B994', '#BCAA82', '#AF9C70', '#A28E5E'][i]}"/>`).join('')}<rect x="-26" y="-118" width="52" height="24" fill="#8F7B4E"/><rect x="-8" y="-114" width="16" height="20" fill="${INK}"/><path d="M-6 0 V-94 H6 V0" fill="#C9B994" stroke-width="2"/></g>`,
    samuraji: () => `${bg('#FFE3EC')}<path d="M70 150 L140 70 H180 L250 150Z" fill="#8FA0D8"/><path d="M140 70 L152 82 L160 72 L170 82 L180 70Z" fill="#fff"/>${[[40, 50], [260, 40], [100, 30], [220, 70]].map(([x, y], i) => list(x, y, '#FF9FBF', i * .3)).join('')}<rect y="150" width="320" height="30" fill="#8EE07A" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/><g fill="#3A3055"><rect x="103" y="140" width="13" height="24" rx="5"/><rect x="124" y="140" width="13" height="24" rx="5"/></g>${kid(120, 151, '#E0533F', { s: 1.4, extra: '<rect x="-23" y="-38" width="11" height="14" rx="3" fill="#2B2240"/><rect x="12" y="-38" width="11" height="14" rx="3" fill="#2B2240"/><path d="M-15 -30 H15 M-15 -22 H15 M-15 -14 H15" stroke="#FFD23F" stroke-width="2.5"/><path d="M-16 -56 C-16 -74 16 -74 16 -56Z" fill="#3A3055"/><rect x="-20" y="-58" width="40" height="6" rx="3" fill="#7A2230"/><path d="M-8 -68 Q-18 -90 -6 -98 Q-8 -84 -2 -70Z M8 -68 Q18 -90 6 -98 Q8 -84 2 -70Z" fill="#FFD23F" stroke-width="2"/>' })}<g transform="translate(232 52) rotate(180)"><path d="M-4 -100 L4 -104 V-28 H-4Z" fill="#E4E8F0"/><rect x="-11" y="-28" width="22" height="6" rx="3" fill="#FFD23F"/><rect x="-4" y="-22" width="8" height="26" rx="2" fill="#7A2230"/></g><ellipse cx="232" cy="154" rx="12" ry="4" fill="#6FCF5F" stroke-width="2"/>`,
    opelenie: () => `${P.luka({ bezKvetov: true })}${kvet(80, 70, '#FF8FB1')}${kvet(160, 90, '#B36BFF')}${kvet(240, 66, '#FFD23F')}${vcela(130, 66, 0)}${vcela(200, 50, .5)}<g fill="#FFD23F" ${N}>${[[150, 52], [166, 44], [172, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>`,
    retazec: () => `${P.luka({ bezKvetov: true })}${kvet(50, 70, '#FFD23F')}${K.vevericka(150, 152, 1.2, 'hop')}${K.orol(244, 72, 1.2, 'bob')}<path d="M86 116 H112 M100 108 L112 116 L100 124" fill="none" stroke-width="4"/><path d="M186 114 L208 96 M196 94 L208 96 L206 108" fill="none" stroke-width="4"/>`,
    huby: () => `${P.les()}${[[90, 1, '#E0533F'], [170, 1.5, '#B5651D'], [250, 1.1, '#E0533F']].map(([x, s, c]) => `<g transform="translate(${x} 150) scale(${s})"><g class="breathe"><rect x="-9" y="-30" width="18" height="30" rx="6" fill="#FFF1DC"/><path d="M-30 -28 A30 28 0 0 1 30 -28Z" fill="${c}"/>${c === '#E0533F' ? '<circle cx="-14" cy="-40" r="4" fill="#fff" stroke-width="2"/><circle cx="8" cy="-44" r="5" fill="#fff" stroke-width="2"/><circle cx="18" cy="-34" r="3" fill="#fff" stroke-width="2"/>' : ''}${face(0, -16, .55)}</g></g>`).join('')}`,
    metro: () => `${bg('#CDEBFF')}<rect y="52" width="320" height="128" fill="#B07A47" ${N} stroke-opacity=".3"/><path d="M0 52 H320" stroke-opacity=".3"/><rect y="0" width="320" height="52" fill="#CDEBFF" ${N} stroke-opacity=".3"/>${domcek(70, 52, .5, '#FF8FB1')}${domcek(250, 52, .5, '#FFD23F')}<rect x="0" y="92" width="320" height="56" rx="28" fill="#4A3F7A" stroke-opacity=".3"/>
      <g transform="translate(60 144)"><g class="bob"><rect x="0" y="-44" width="200" height="40" rx="14" fill="#4C7DFF"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${14 + i * 36}" y="-36" width="26" height="20" rx="4" fill="#FFF3B0" stroke-width="2"/>`).join('')}<circle cx="190" cy="-14" r="4" fill="#FFD23F" ${N}/></g></g><path d="M0 148 H320" stroke-width="3" stroke-opacity=".3"/>`,
    elektricka: () => `${P.mesto()}<path d="M0 30 H320" stroke-width="2.5" stroke-opacity=".3"/><g transform="translate(70 144)"><g class="bob"><path d="M84 -70 L62 -92 L84 -113 M66 -114 H104" stroke-width="3.5" fill="none"/><rect x="0" y="-70" width="180" height="62" rx="12" fill="#E0533F"/><rect x="0" y="-34" width="180" height="10" fill="#FFD23F" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${10 + i * 33}" y="-62" width="24" height="24" rx="4" fill="#CDEBFF" stroke-width="2"/>`).join('')}<circle cx="34" cy="-4" r="9" fill="${INK}"/><circle cx="146" cy="-4" r="9" fill="${INK}"/></g></g><path d="M0 152 H320 M0 160 H320" stroke-width="3" stroke-opacity=".3"/><path d="M20 152 V160 M70 152 V160 M120 152 V160 M170 152 V160 M220 152 V160 M270 152 V160" stroke-width="3"/>`,
    mosty: () => `${bg('#CDEBFF')}${sun(160, 34, 13)}<rect y="140" width="320" height="40" fill="#3D8BFF" ${N} stroke-opacity=".3"/><path d="M0 140 H320" stroke-opacity=".3"/><path d="M0 118 H320" stroke-width="3" stroke-opacity=".3"/><rect y="118" width="320" height="12" fill="#B3ACC8" stroke-opacity=".3"/><rect x="70" y="40" width="14" height="108" fill="#E0533F"/><rect x="236" y="40" width="14" height="108" fill="#E0533F"/><path d="M0 100 Q77 38 77 40 Q160 120 243 40 Q243 38 320 100" fill="none" stroke-width="4" stroke-opacity=".3"/>${[96, 116, 136, 156, 176, 196, 216].map(x => { const t = (x - 77) / 166; return `<path d="M${x} ${(40 + 160 * t - 160 * t * t).toFixed(1)} V118" stroke-width="2"/>`; }).join('')}`,
    email: () => `${bg('#E4DCFF')}<g transform="translate(160 84)"><g class="bob"><rect x="-80" y="-52" width="160" height="104" rx="8" fill="#fff"/><path d="M-80 -48 L0 14 L80 -48" fill="none"/><circle cx="50" cy="26" r="22" fill="#FFD23F" stroke-width="3"/><text x="50" y="35" font-size="26" ${TXT} fill="${INK}">@</text></g></g>${K.laptop(64, 160, .9, '')}${K.mobil(262, 140, .8, '')}`,
    cloud: () => `${bg('#CDEBFF')}
      <g transform="translate(160 58)"><g class="drift"><g fill="#fff">${[[-50, 8, 26], [-18, -8, 34], [22, -4, 30], [52, 8, 24]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}<rect x="-52" y="8" width="104" height="26" rx="13"/></g><g fill="#fff" ${N}>${[[-50, 8, 26], [-18, -8, 34], [22, -4, 30], [52, 8, 24]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}<rect x="-52" y="8" width="104" height="26" rx="13"/></g>${face(0, 8, 1.3)}</g></g>
      <rect x="22" y="34" width="38" height="30" rx="4" fill="#fff"/><path d="M26 60 L38 46 L46 54 L52 48 L58 60Z" fill="#6FD68F" stroke-width="2"/><circle cx="50" cy="42" r="4" fill="#FFD23F" stroke-width="2"/>
      <rect x="262" y="26" width="30" height="38" rx="4" fill="#fff"/><path d="M269 36 H285 M269 44 H285 M269 52 H279" stroke-width="2.5"/>
      <path d="M92 96 V110 M86 104 L92 110 L98 104" fill="none" stroke="#3D8BFF" stroke-width="5"/><path d="M110 110 V96 M104 102 L110 96 L116 102" fill="none" stroke="#2FBF71" stroke-width="5"/><path d="M248 94 V106 M242 100 L248 106 L254 100" fill="none" stroke="#3D8BFF" stroke-width="5"/><path d="M270 106 V94 M264 100 L270 94 L276 100" fill="none" stroke="#2FBF71" stroke-width="5"/>
      ${K.laptop(70, 164, .9, '')}${K.mobil(262, 140, .75, '')}`,
    vyhladavac: () => `${bg('#E8F4FF')}<rect x="34" y="20" width="232" height="132" rx="10" fill="#fff"/><rect x="34" y="20" width="232" height="22" rx="10" fill="#8FD3FF"/>${dot(48, 31, 3.5)}${dot(60, 31, 3.5)}<rect x="52" y="54" width="150" height="20" rx="10" fill="#F4F0FF" stroke-width="2.5"/>${[0, 1, 2].map(i => `<rect x="52" y="${88 + i * 20}" width="${150 - i * 22}" height="8" rx="4" fill="#C9CED8" stroke-width="2"/>`).join('')}${K.lupa(232, 108, 1.6, 'bob')}`,
    // ===== 5.14: nové kresby =====
    zrak: () => `${P.telo('#E8F7FF')}<rect y="150" width="320" height="30" fill="#CDEBB0" ${N} stroke-opacity=".3"/><path d="M0 150 H320" stroke-opacity=".3"/><path d="M236 92 L172 82 M236 116 L172 100" fill="none" stroke="#4C7DFF" stroke-width="3" stroke-dasharray="6 6"/>${tree(262, 150, 1.35)}${K.oko(112, 90, 2.1, '')}`,
    travenie: () => `${P.telo()}${K.jablko(44, 104, 1.2)}<path d="M72 98 H90 M83 92 L90 98 L83 104" fill="none" stroke-width="3.5"/>${K.zub(118, 98, 1.15, 'hop')}<path d="M142 78 C152 66 164 62 178 64 M170 57 L179 64 L170 71" fill="none" stroke-width="3.5"/>
      <g transform="translate(220 0)"><rect x="-44" y="62" width="88" height="100" rx="30" fill="#BFE3FF"/><path d="M-34 84 q0 -12 8 -16" fill="none" stroke="#fff" stroke-width="3.5" opacity=".6"/>
        <path d="M0 66 V100" stroke-width="10"/><path d="M0 66 V100" stroke="#FF9EB8" stroke-width="5.4"/>
        <path d="M-8 98 C-31 98 -31 126 -8 130 C15 134 27 122 21 107 C18 100 8 97 -8 98Z" fill="#FF8FB1"/><path d="M-14 106 q4 -4 9 -3" fill="none" stroke="#fff" stroke-width="2.4" opacity=".7"/>
        <path d="M-2 132 C-28 136 -26 146 -2 146 C24 146 24 154 -2 156" fill="none" stroke-width="13"/><path d="M-2 132 C-28 136 -26 146 -2 146 C24 146 24 154 -2 156" fill="none" stroke="#FFC66E" stroke-width="7.4"/>
        <circle cx="0" cy="40" r="25" fill="#FFD2B0"/><path d="M-25 36 C-25 12 25 12 25 36 C14 26 -8 26 -25 36Z" fill="#6B4226"/><g class="blink">${dot(-8, 40, 2.2)}${dot(8, 40, 2.2)}</g><path d="M-8 49 Q0 59 8 49Z" fill="#fff" stroke-width="2.4"/><ellipse cx="-15" cy="46" rx="4" ry="2.6" fill="#FF8FB1" opacity=".8" stroke="none"/><ellipse cx="15" cy="46" rx="4" ry="2.6" fill="#FF8FB1" opacity=".8" stroke="none"/></g>`,
    mapa: () => `${P.papier()}<path d="M40 128 C30 92 66 54 120 58 C148 30 210 38 232 70 C270 78 292 118 264 146 C222 164 120 166 72 152 C52 146 44 138 40 128Z" fill="#A9E07A"/><path d="M52 124 C46 98 74 70 112 70" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
      <ellipse cx="214" cy="104" rx="21" ry="11" fill="#8FD3FF"/><path d="M204 102 q5 -3 9 0 M214 108 q5 -3 9 0" fill="none" stroke="#fff" stroke-width="2"/><path d="M196 124 C190 138 176 142 160 158" fill="none" stroke="#8FD3FF" stroke-width="5"/>
      <path d="M78 98 L96 68 L114 98Z" fill="#9AA3C7"/><path d="M89 79 L96 68 L103 79 L98 76 L94 80Z" fill="#fff" stroke-width="2"/><path d="M104 100 L118 80 L132 100Z" fill="#B3BBDB"/>${pine(144, 112, .62)}${pine(158, 120, .52)}${pine(130, 126, .5)}
      <path d="M68 140 C100 122 126 140 160 128 S212 134 236 118" fill="none" stroke="#B5651D" stroke-width="3.5" stroke-dasharray="3 7"/><path d="M236 108 l12 12 m0 -12 l-12 12" stroke="#E0533F" stroke-width="5"/>${K.kompas(276, 62, 1.15, '')}`,
    papirvyn: () => `${P.papier()}<rect y="170" width="130" height="10" fill="#8FD3FF" ${N}/>${pena(0, 130, 150, '#8FD3FF')}${[40, 66, 92].map((x, i) => `<g transform="translate(${x} 152)"><path d="M0 0 V${-72 + i * 8}" stroke-width="7"/><path d="M0 0 V${-72 + i * 8}" stroke="#4CAF50" stroke-width="3.4"/><g transform="translate(0 ${-72 + i * 8})">${[-56, -38, -19, 0, 19, 38, 56].map(a => `<path d="M0 0 L0 -20" stroke-width="6" transform="rotate(${a})"/>`).join('')}${[-56, -38, -19, 0, 19, 38, 56].map(a => `<path d="M0 0 L0 -20" stroke="#6FD68F" stroke-width="2.6" transform="rotate(${a})"/>`).join('')}</g></g>`).join('')}
      <path d="M122 104 H142 M134 97 L142 104 L134 111" fill="none" stroke-width="3.5"/>${K.zvitok(188, 128, 1.6, 'bob')}${K.pero(268, 128, 1.1, 'swap')}`,
    komety: () => `${P.vesmir({ planeta: false })}${sun(46, 44, 14)}<g transform="translate(176 104) rotate(-152)"><path d="M0 0 L-210 -30 L-210 30Z" fill="#8FD3FF" opacity=".75" stroke-width="2"/><path d="M0 0 L-170 -12 L-170 14Z" fill="#fff" opacity=".7" ${N}/></g><g transform="translate(176 104)"><circle r="22" fill="#E8F6FF"/>${face(0, 0, .9)}</g>`,
    kontinenty: () => `${P.vesmir({ planeta: false })}<circle cx="160" cy="92" r="72" fill="#4FC3F7"/><g transform="translate(160 90) scale(.6) translate(-160 -97)"><path d="M44 62 C56 44 90 40 108 50 C112 62 100 66 96 76 C86 80 84 90 76 92 C68 86 70 78 58 74 C50 74 40 70 44 62Z" fill="#FFB020"/><path d="M84 98 C96 94 110 102 108 114 C102 122 100 138 92 148 C86 140 88 128 80 114 C78 106 78 100 84 98Z" fill="#4CD07D"/><path d="M146 46 C158 38 176 42 172 52 C164 56 166 64 154 64 C144 62 140 52 146 46Z" fill="#B36BFF"/><path d="M148 74 C164 68 186 74 184 90 C194 94 186 106 178 108 C176 124 166 138 158 128 C158 114 146 108 142 100 C134 90 138 78 148 74Z" fill="#FFD23F"/><path d="M178 44 C200 30 252 36 272 56 C278 70 258 70 254 84 C242 80 236 96 226 92 C224 80 212 82 206 74 C192 76 180 68 184 58 C176 56 172 50 178 44Z" fill="#FF8FB1"/><path d="M232 114 C244 104 264 108 266 120 C266 132 252 134 244 130 C234 132 226 124 232 114Z" fill="#FF6B6B"/><path d="M104 156 C130 146 186 146 214 156 C190 162 134 164 104 156Z" fill="#fff"/></g><path d="M112 52 Q126 40 148 36" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/>`,
    // ===== koniec nových tém 4.6 =====
  };
})());

/* Hra „Čo je iné?“ (4.5): malé vyfarbené kresby 48 × 48 a sady po štyri (tri patria k sebe, jedna je iná) */
const ineSvg = t => `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${t}</g></svg>`;
const ineOko = (x, y, r = 1.7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>` + (r >= 1.5 ? `<circle cx="${(x + r * .35).toFixed(2)}" cy="${(y - r * .4).toFixed(2)}" r="${(r * .38).toFixed(2)}" fill="#fff" stroke="none"/>` : ''); // 5.1: odlesk v oku
const ineNohy = (f, xs = [12, 17, 29, 34]) => xs.map(x => `<rect x="${x}" y="31" width="4.5" height="12" rx="2" fill="${f}"/>`).join('');
// štvornožec zboku, otočený doprava: farba tela, hlava, chvost, doplnky
const ineZver = (f, hlava, chvost = '', extra = '', nohy = f) => ineNohy(nohy) + chvost + `<ellipse cx="23" cy="28" rx="15" ry="9.5" fill="${f}"/>` + hlava + extra;
const ineHlava = (f, uši = '', rx = 7.5, ry = 7, pysk = '#F2D2B0') => uši + `<ellipse cx="38" cy="19" rx="${rx}" ry="${ry}" fill="${f}"/><ellipse cx="43.5" cy="22" rx="4" ry="3" fill="${pysk}"/>${ineOko(39, 17)}`;
const ineRyba = (f, plutva, extra = '') => `<path d="M8.5 24 L2 14.5 Q5.5 24 2 33.5Z" fill="${plutva}"/><path d="M17 15.5 Q23.5 4.5 32 15Z" fill="${plutva}"/><path d="M21 33 q3.5 6.5 8 0Z" fill="${plutva}"/><path d="M7 24 Q14 12 27 12 Q40 12 45.5 24 Q40 36 27 36 Q14 36 7 24Z" fill="${f}"/><path d="M13 28.5 Q27 36.5 41 28" fill="none" stroke="#fff" stroke-width="2.6" opacity=".45"/><path d="M33.5 16.5 q-3 7.5 0 15" fill="none" stroke-width="1.8"/>${extra}${ineOko(38.6, 20.6, 2.1)}${i5Lic(38.4, 25.4)}<path d="M44.4 26 q-1.6 1 -3.2 0" fill="none" stroke-width="1.3"/>`;
const ineVtak = (f, brucho, zobak = '#FFB13B', extra = '') => `${i5Tien(12, 23)}<path d="M11 31 L2.5 26 L4.5 36Z" fill="${f}"/><ellipse cx="22" cy="31" rx="13" ry="10" fill="${f}"/><ellipse cx="25" cy="34.5" rx="8" ry="5.4" fill="${brucho}" stroke="none"/><path d="M12 28.5 q7.5 -6.5 15.5 1 q-6.5 6.5 -15.5 -1Z" fill="${f}"/><path d="M14 29 q6 -3.5 12 .6 q-6 3 -12 -.6Z" fill="${INK}" opacity=".12" stroke="none"/><circle cx="33" cy="19" r="8.6" fill="${f}"/><path d="M40.6 17.6 L47.4 20.4 L40.6 23Z" fill="${zobak}" stroke-width="2"/>${ineOko(35, 17.4, 2)}${i5Lic(32.6, 22.2)}${extra}<path d="M19 41 v3.6 M27 41 v3.6 M16.6 44.6 h4.8 M24.6 44.6 h4.8" stroke="#E08A00" stroke-width="2"/>`;
const inePlanet = (f, extra = '') => `<circle cx="24" cy="24" r="16" fill="${f}"/>${extra}`;
const ineStrom = (kmen, koruna, f) => `<rect x="21" y="30" width="6" height="14" fill="${kmen}"/>${koruna.replace(/FARBA/g, f)}`;
const ineAuto = f => `<path d="M4 32 V25 q0 -3 3 -3 H12 L17 14 H32 L38 22 H42 q3 0 3 3 V32Z" fill="${f}"/><path d="M19 17 H30 L34 22 H15Z" fill="#CFEFFF"/><circle cx="14" cy="34" r="5.5" fill="#444"/><circle cx="35" cy="34" r="5.5" fill="#444"/><circle cx="14" cy="34" r="2" fill="#ddd" stroke="none"/><circle cx="35" cy="34" r="2" fill="#ddd" stroke="none"/>`;
const ineKvet = (lupene, stred, n = 5, rx = 5.5, ry = 8) => `<path d="M24 24 V44" stroke="#4CAF50" stroke-width="3.5"/><path d="M24 38 q-9 0 -10 -8 q9 0 10 8Z" fill="#4CAF50"/>${Array.from({ length: n }, (_, i) => `<ellipse cx="24" cy="${24 - ry - 3}" rx="${rx}" ry="${ry}" fill="${lupene}" transform="rotate(${i * 360 / n} 24 22)"/>`).join('')}<circle cx="24" cy="22" r="5" fill="${stred}"/>`;
// 5.1: krajšie zvieratká v hrách (tieň, oči s odleskom, líčka, labky, väčšia hlava)
const i5Tien = (rx = 15, cx = 24) => `<ellipse cx="${cx}" cy="45.4" rx="${rx}" ry="2.1" fill="${INK}" opacity=".13" stroke="none"/>`;
const i5Lic = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.3" ry="1.4" fill="#FF7F97" opacity=".5" stroke="none"/>`;
const i5Chvost = (d, f, w = 4.4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.6}"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const i5Noha = (x, f, k) => `<path d="M${x} 33 v9 q0 2.3 2.4 2.3 h.8 q2.4 0 2.4 -2.3 V33" fill="${f}"/>` + (k ? `<path d="M${x} 41.4 h5.6 v.6 q0 2.3 -2.4 2.3 h-.8 q-2.4 0 -2.4 -2.3Z" fill="${k}" stroke-width="2"/>` : '');
// štvornožec zboku otočený doprava, hlava je veľká (35, 18); o: f farba, uši (za hlavou), chvost, vzor (na tele), hv (na hlave pod očami), navrch, nohy, kopyto, pysk, nos
const i5Zver = o => {
  const f = o.f, n = o.nohy || f;
  return i5Tien(16, 22) + (o.chvost || '') + [9.5, 25.5].map(x => i5Noha(x, n, o.kopyto)).join('') + (o.telo || `<ellipse cx="21" cy="29" rx="13.5" ry="9" fill="${f}"/>`)
    + `<ellipse cx="20" cy="32.4" rx="8.5" ry="3.6" fill="#fff" opacity=".3" stroke="none"/>` + (o.vzor || '') + [15.5, 31.5].map(x => i5Noha(x, n, o.kopyto)).join('') + (o.usi || '')
    + (o.hlava || `<circle cx="35" cy="18" r="9.5" fill="${f}"/>`) + (o.hv || '')
    + (o.pysk === '' ? '' : `<ellipse cx="41" cy="21.6" rx="4.8" ry="3.6" fill="${o.pysk || '#F7E3C6'}"/>`)
    + (o.nos !== undefined ? o.nos : `<ellipse cx="44.6" cy="20" rx="1.9" ry="1.4" fill="${INK}" stroke="none"/><path d="M41 24.6 q1.6 1.3 3.2 0" fill="none" stroke-width="1.3"/>`)
    + ineOko(36.4, 16.2, 2) + i5Lic(34.5, 22.4) + (o.navrch || '');
};
const INE_OBR = {
  // zvieratá
  'pes': () => i5Zver({ f: '#D9A066', vzor: '<ellipse cx="15" cy="25" rx="4.6" ry="3.2" fill="#B97F45" stroke="none"/>', chvost: i5Chvost('M8.5 27 q-5 -2 -4 -9', '#D9A066'),
    navrch: '<path d="M28.6 10.5 q-5 2 -3.6 11 q3.8 .5 5.8 -3.8Z" fill="#8B5A2B"/>' }),
  'kôň': () => i5Zver({ f: '#B0703C', kopyto: '#4A2C17', pysk: '#D9A57A', chvost: i5Chvost('M8.5 25 q-6 2 -5 14', '#4A2C17', 4.6),
    usi: '<path d="M29 11 L28.5 3.5 L34 8.5Z M36.5 8.5 L40.5 3 L42 10Z" fill="#B0703C"/>', hv: '<path d="M27 11 q2 -5 7 -3 q-4 1 -4 5 q-2 5 -1 11 l-3 1 q-2 -8 1 -14Z" fill="#4A2C17"/>' }),
  'mačka': () => i5Zver({ f: '#F4A24C', pysk: '#FFE3C2', chvost: i5Chvost('M8 28 q-7 -3 -3 -13 q2 -2 4 0', '#F4A24C', 3.8),
    vzor: '<path d="M14 21.5 q2 3 0 6 M20 20.5 q2 3 0 6 M26 21 q2 3 0 6" fill="none" stroke="#C97A22" stroke-width="2"/>',
    usi: '<path d="M27.5 14 L29 4.5 L35 9.5Z M36.5 9 L42 4 L43.5 13Z" fill="#F4A24C"/><path d="M29.6 11 L30.2 7.2 L32.8 9.4Z M38.6 9.3 L41.4 6.9 L41.9 11Z" fill="#FFB6C9" stroke="none"/>',
    nos: '<path d="M43.2 19.6 h2.8 l-1.4 1.6Z" fill="#FF8FB1" stroke-width="1"/><path d="M44.6 21.2 q-1.4 1.8 -2.8 .6 M44.6 21.2 q1 1.6 2.4 .8" fill="none" stroke-width="1.2"/><path d="M47 22.4 h1 M46.6 24 l1.4 .8" stroke-width="1" fill="none"/>' }),
  'krava': () => i5Zver({ f: '#fff', kopyto: '#3A3A4A', pysk: '#FFB6C9', chvost: i5Chvost('M8 26 q-4 3 -3 11', '#fff', 2.6) + '<circle cx="5" cy="37.5" r="2.2" fill="#3A3A4A"/>',
    vzor: '<path d="M12 24 q4 -4 8 0 q0 5 -5 5 q-4 -1 -3 -5Z" fill="#3A3A4A" stroke="none"/><ellipse cx="26" cy="32" rx="3.6" ry="2.6" fill="#3A3A4A" stroke="none"/>',
    usi: '<path d="M30 10.5 q-3 -4 0 -7 M40 9.5 q3 -3 1 -6.5" fill="none" stroke="#E8D3A8" stroke-width="3"/><ellipse cx="26.8" cy="15" rx="4" ry="2.2" fill="#fff" transform="rotate(-25 26.8 15)"/>',
    hv: '<path d="M30 12 q3 -4 7 -2 q-1 4 -5 4.5 q-2 0 -2 -2.5Z" fill="#3A3A4A" stroke="none"/>',
    nos: '<circle cx="40" cy="21.4" r=".9" fill="#C7577A" stroke="none"/><circle cx="43" cy="21.4" r=".9" fill="#C7577A" stroke="none"/>' }),
  'prasa': () => i5Zver({ f: '#FFB6C9', pysk: '', chvost: i5Chvost('M8 26 q-4 1 -3.4 -3 q.8 -3 3 -.4 q1 3 -3 4', '#FF8FB1', 2.4),
    usi: '<path d="M28.5 12.5 L28.6 4.5 L35 9.6Z M37.6 9 L42.4 4 L43 11.5Z" fill="#FF8FB1"/>',
    nos: '<ellipse cx="42.4" cy="21" rx="4.4" ry="3.7" fill="#FF8FB1"/><ellipse cx="41.1" cy="21" rx=".85" ry="1.2" fill="#B5406A" stroke="none"/><ellipse cx="43.7" cy="21" rx=".85" ry="1.2" fill="#B5406A" stroke="none"/>' }),
  'ovca': () => i5Zver({ f: '#5A5A66', nohy: '#5A5A66', pysk: '#7A7A88', nos: '<path d="M43.4 21 q1.2 1.5 2.4 0" fill="none" stroke="#fff" stroke-width="1.2"/>',
    telo: '<g fill="#fff">' + [[10, 27, 6], [15.5, 21.5, 6.5], [23.5, 20.5, 6.8], [30, 25, 6], [26, 33, 6.4], [16, 33, 6.4], [21, 27, 7]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>').join('') + '</g>',
    usi: '<ellipse cx="27" cy="18.5" rx="4.2" ry="2.1" fill="#5A5A66" transform="rotate(25 27 18.5)"/>',
    hv: '<circle cx="36.4" cy="16.2" r="3.4" fill="#fff" stroke="none"/><g fill="#fff"><circle cx="31.5" cy="10.5" r="3.6"/><circle cx="36" cy="9" r="3.8"/><circle cx="40.2" cy="11" r="3"/></g>' }),
  'zajac': () => i5Tien(13) + '<ellipse cx="18" cy="11" rx="4.2" ry="10" fill="#D8C8B6" transform="rotate(-12 18 11)"/><ellipse cx="30" cy="11" rx="4.2" ry="10" fill="#D8C8B6" transform="rotate(12 30 11)"/><ellipse cx="18" cy="11.5" rx="1.8" ry="7" fill="#FFB6C9" stroke="none" transform="rotate(-12 18 11.5)"/><ellipse cx="30" cy="11.5" rx="1.8" ry="7" fill="#FFB6C9" stroke="none" transform="rotate(12 30 11.5)"/>'
    + '<path d="M12.5 44 q-2 -14 11.5 -16 q13.5 2 11.5 16Z" fill="#D8C8B6"/><ellipse cx="24" cy="38.5" rx="6" ry="5" fill="#FFF3E6" stroke="none"/><ellipse cx="16.5" cy="44" rx="5" ry="2.5" fill="#D8C8B6"/><ellipse cx="31.5" cy="44" rx="5" ry="2.5" fill="#D8C8B6"/>'
    + '<circle cx="24" cy="24.5" r="9.5" fill="#D8C8B6"/><ellipse cx="24" cy="28" rx="4.6" ry="3.2" fill="#FFF3E6" stroke="none"/>' + ineOko(20.4, 22.6, 2) + ineOko(27.6, 22.6, 2) + i5Lic(18.2, 27) + i5Lic(29.8, 27)
    + '<path d="M22.6 26.3 h2.8 l-1.4 1.6Z" fill="#FF8FB1" stroke-width="1"/><path d="M24 27.9 q-1.5 1.8 -3 .6 M24 27.9 q1.5 1.8 3 .6" fill="none" stroke-width="1.2"/>',
  'slon': () => i5Zver({ f: '#A7B3C8', kopyto: '#C9D1DF', pysk: '', chvost: i5Chvost('M8 28 q-3 3 -2 7', '#A7B3C8', 2.2),
    usi: '<path d="M30 9 q-9 1 -7.5 12 q3.5 6 10 2.5Z" fill="#8E9BB3"/><path d="M28.6 12 q-4 1 -3 7 q2 3 5 1.6Z" fill="#F2B8C6" stroke="none"/>',
    nos: '<path d="M41.5 20 q5 3 4.2 13 q-.2 2.3 -2.6 2 q-1.8 -.3 -1.6 -2.2 q.6 -7 -3 -9Z" fill="#A7B3C8"/><path d="M42.4 25.5 h2.6 M42.2 28.8 h2.6" stroke-width="1" fill="none"/><path d="M38.5 25.5 q.5 3 3.4 3.4" fill="none" stroke="#FFFDF5" stroke-width="2.2"/>' }),
  'lev': () => i5Zver({ f: '#F4C064', pysk: '#FFE6B8', chvost: i5Chvost('M8 28 q-5 1 -5.5 8', '#F4C064', 3) + '<circle cx="2.8" cy="37" r="2.6" fill="#C9772E"/>',
    usi: Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return '<circle cx="' + (35 + 10.5 * Math.cos(a)).toFixed(1) + '" cy="' + (18 + 10.5 * Math.sin(a)).toFixed(1) + '" r="4.6" fill="#C9772E"/>'; }).join('') + '<circle cx="35" cy="18" r="11" fill="#C9772E" stroke="none"/><circle cx="29.5" cy="10.5" r="2.6" fill="#F4C064"/><circle cx="40.5" cy="10" r="2.6" fill="#F4C064"/>' }),
  'tiger': () => i5Zver({ f: '#F59A3A', pysk: '#FFF1DE', chvost: i5Chvost('M8 27 q-6 -2 -5 -10', '#F59A3A', 3.6),
    vzor: '<path d="M12.5 22 l2 5 M18.5 20.5 l1.5 6 M24.5 20.5 l-1 6 M30 22 l-2 5" fill="none" stroke="#3A2A20" stroke-width="2.2"/>',
    usi: '<circle cx="29" cy="11" r="3.2" fill="#F59A3A"/><circle cx="41" cy="10.4" r="3.2" fill="#F59A3A"/><circle cx="29" cy="11" r="1.4" fill="#FFF1DE" stroke="none"/><circle cx="41" cy="10.4" r="1.4" fill="#FFF1DE" stroke="none"/>',
    hv: '<path d="M33 9 l1 3.4 M37.4 8.8 l-.6 3.4 M27 17 l3 .6 M27.4 20.6 l3 -.4" stroke="#3A2A20" stroke-width="1.8" fill="none"/>' }),
  'vlk': () => i5Zver({ f: '#8E95A8', pysk: '#DCE0EA', chvost: '<path d="M10 25 q-9 -1 -8 -12 q5 1 7 5 q2 3 4 5Z" fill="#8E95A8"/>',
    vzor: '<path d="M11 23 q10 -5 20 0 q-10 2.5 -20 0Z" fill="#6E7588" stroke="none"/>',
    usi: '<path d="M28 13 L29.5 3.5 L35.5 9.5Z M37.5 9 L43 3.6 L43.5 12.5Z" fill="#8E95A8"/><path d="M30 10.5 L30.6 6.8 L33.4 9.3Z" fill="#C9CEDB" stroke="none"/>',
    hv: '<path d="M37 26 q-4 2 -9 -1 q3 -2 5 -1Z" fill="#DCE0EA" stroke="none"/>' }),
  'žirafa': () => i5Tien(14, 22) + [12, 25].map(x => i5Noha(x, '#F2C14E', '#8B5A2B')).join('') + '<ellipse cx="20" cy="29" rx="11.5" ry="8" fill="#F2C14E"/>' + [17, 30].map(x => i5Noha(x, '#F2C14E', '#8B5A2B')).join('')
    + '<path d="M9 26 q-4 2 -3 8" fill="none" stroke-width="2"/><path d="M25 26 L31 9.5 L37.5 11.5 L31.5 29Z" fill="#F2C14E"/>'
    + '<g fill="#C98B3A" stroke="none"><circle cx="15" cy="26" r="2.4"/><circle cx="21" cy="31" r="2.2"/><circle cx="24" cy="25" r="1.9"/><circle cx="30" cy="20" r="1.8"/><circle cx="32.5" cy="14" r="1.6"/><circle cx="29" cy="25.5" r="1.6"/></g>'
    + '<path d="M33.5 6 v-3.2 M38 5.6 v-3.2" stroke-width="2"/><circle cx="33.5" cy="2.6" r="1.6" fill="#8B5A2B" stroke-width="1.4"/><circle cx="38" cy="2.2" r="1.6" fill="#8B5A2B" stroke-width="1.4"/>'
    + '<ellipse cx="38" cy="9.5" rx="7.4" ry="5.4" fill="#F2C14E" transform="rotate(18 38 9.5)"/><ellipse cx="43" cy="12.6" rx="3.4" ry="2.6" fill="#F7DFA0"/>' + ineOko(38.5, 8, 1.8) + i5Lic(37.4, 12.4) + '<path d="M31 6.5 q-3 -1 -3.5 2 q2 1 3.6 0Z" fill="#F2C14E" stroke-width="1.6"/>',
  'netopier': () => `<path d="M24 16 Q12 8 3 14 Q8 18 9 26 Q13 22 16 28 Q20 24 24 30 Q28 24 32 28 Q35 22 39 26 Q40 18 45 14 Q36 8 24 16Z" fill="#6A4C93"/><ellipse cx="24" cy="24" rx="6" ry="9" fill="#8A6BB5"/><path d="M19 17 L18 9 L23 14Z M29 17 L30 9 L25 14Z" fill="#8A6BB5"/>${ineOko(21.5, 21)}${ineOko(26.5, 21)}<path d="M22 26 l1 2 l1 -2 l1 2 l1 -2" fill="#fff" stroke-width="1.2"/>`,
  'delfín': () => '<path d="M20 15 l3 -8 l5.5 8Z" fill="#4E9AD6"/><path d="M6 27 l-5 -6 v12Z" fill="#4E9AD6"/><path d="M4 28 q6 -14 22 -14 q12 0 18 8 q-4 2.2 -9 1.2 q-6 10 -20 8 q-6 -1 -9 4 q-1 -4 -2 -7.2Z" fill="#5BA8E0"/>'
    + '<path d="M13 29.5 q11 4 22 -5" fill="none" stroke="#DDF1FC" stroke-width="3.2"/><path d="M21 32 q-1 5 4 6 q1 -3 -.4 -6Z" fill="#4E9AD6"/>' + ineOko(34.6, 17.6, 1.9) + i5Lic(34, 21.6) + '<path d="M38.5 22.8 q2.4 .8 4.2 -.6" fill="none" stroke-width="1.3"/>',
  // vtáky a ryby
  'orol': () => `<path d="M10 30 L1 40 L9 40 L12 42Z" fill="#5A3A1E"/><ellipse cx="22" cy="30" rx="13" ry="12" fill="#6B4423"/><path d="M12 26 Q22 20 31 30 Q22 42 10 36Z" fill="#8B5E3C"/><circle cx="33" cy="15" r="9" fill="#fff"/><path d="M40 11 Q47 11 45 20 L43 17 L39 18Z" fill="#FFC933"/><path d="M29 10 L37 13" stroke-width="2.6" fill="none"/><circle cx="34" cy="14.6" r="2" fill="#2B2240" stroke="none"/><path d="M17 41 l-2 5 M17 41 l3 5 M27 42 l-2 4 M27 42 l3 4" stroke="#E0A800" stroke-width="2.6" fill="none"/>`,
  'sova': () => i5Tien(12) + '<path d="M12 14 L10 4.5 L19 11Z M36 14 L38 4.5 L29 11Z" fill="#A9835C"/><ellipse cx="24" cy="28" rx="13.5" ry="15.5" fill="#A9835C"/>'
    + '<path d="M11 26 q-3 10 5 15 q1 -9 -5 -15Z M37 26 q3 10 -5 15 q-1 -9 5 -15Z" fill="#8C6A44"/><ellipse cx="24" cy="33" rx="8" ry="9" fill="#F0DDBE" stroke="none"/>'
    + '<path d="M20 29 l1.4 1.6 l1.4 -1.6 M25.2 29 l1.4 1.6 l1.4 -1.6 M22.6 34 l1.4 1.6 l1.4 -1.6" fill="none" stroke="#C9A77E" stroke-width="1.3"/>'
    + '<circle cx="18" cy="19" r="6.4" fill="#fff"/><circle cx="30" cy="19" r="6.4" fill="#fff"/>' + ineOko(18.4, 19.4, 3) + ineOko(29.6, 19.4, 3) + '<path d="M22 23 L24 27.5 L26 23Z" fill="#FFB13B" stroke-width="1.8"/>' + i5Lic(13.5, 25.5) + i5Lic(34.5, 25.5)
    + '<path d="M18.5 43.5 h4 M25.5 43.5 h4" stroke="#E08A00" stroke-width="2.6"/>',
  'vrabec': () => ineVtak('#A67B52', '#E9D9C0', '#E8A53B', '<path d="M30 11 q4 -3 8 0" fill="none" stroke="#5A3A1E" stroke-width="3"/>'),
  'holub': () => ineVtak('#9AA3B5', '#C5CBDA', '#E8A53B', '<path d="M30 21 q5 3 10 -1" fill="none" stroke="#7FD0A3" stroke-width="3"/>'),
  'kapor': () => ineRyba('#E8A234', '#C7771A', '<path d="M18 17 q3 7 0 14 M24 15 q3 9 0 18" fill="none" stroke="#C7771A" stroke-width="1.6"/>'),
  'pstruh': () => ineRyba('#7FB3D5', '#4C86B0', '<circle cx="20" cy="22" r="1.8" fill="#C0392B" stroke="none"/><circle cx="26" cy="19" r="1.8" fill="#C0392B" stroke="none"/><circle cx="26" cy="27" r="1.8" fill="#C0392B" stroke="none"/><circle cx="31" cy="23" r="1.8" fill="#C0392B" stroke="none"/>'),
  'žralok': () => `<path d="M3 12 L14 22 L4 34Z" fill="#8FA1B3"/><path d="M6 26 Q8 14 26 14 Q42 14 46 28 Q34 34 6 26Z" fill="#8FA1B3"/><path d="M12 28 Q30 36 44 29 Q30 33 12 28Z" fill="#EEF3F8" stroke="none"/><path d="M22 14 L27 3 L32 15Z" fill="#74869A"/>${ineOko(37, 21)}<path d="M40 26 l1 3 l1.5 -2.5 l1.5 2" fill="#fff" stroke-width="1.2"/>`,
  'ryba': () => ineRyba('#4FB6E8', '#2C86B8'),
  // plazy, hmyz, ostatné živočíchy
  'žaba': () => i5Tien(15) + '<ellipse cx="9" cy="42.4" rx="6.4" ry="3" fill="#43A047"/><ellipse cx="39" cy="42.4" rx="6.4" ry="3" fill="#43A047"/><ellipse cx="24" cy="31" rx="15" ry="11" fill="#5BBE5E"/>'
    + '<ellipse cx="24" cy="35" rx="9" ry="6" fill="#D8F2B8" stroke="none"/><circle cx="14" cy="18" r="6.6" fill="#5BBE5E"/><circle cx="34" cy="18" r="6.6" fill="#5BBE5E"/><circle cx="14" cy="17.4" r="3.8" fill="#fff"/><circle cx="34" cy="17.4" r="3.8" fill="#fff"/>'
    + ineOko(14.4, 17.6, 2.1) + ineOko(33.6, 17.6, 2.1) + '<path d="M16 27 q8 6 16 0" fill="none" stroke-width="2"/>' + i5Lic(12.5, 27.5) + i5Lic(35.5, 27.5)
    + '<path d="M15 39 q-2 3 -5 3.4 M33 39 q2 3 5 3.4" fill="none" stroke-width="1.8"/>',
  'jašterica': () => `<path d="M10 28 Q4 30 3 40" fill="none" stroke-width="7"/><path d="M10 28 Q4 30 3 40" fill="none" stroke="#8BC34A" stroke-width="3.5"/><path d="M14 33 l-4 8 M32 33 l4 8 M16 24 l-4 -8 M32 24 l4 -8" fill="none" stroke-width="6.5"/><path d="M14 33 l-4 8 M32 33 l4 8 M16 24 l-4 -8 M32 24 l4 -8" fill="none" stroke="#8BC34A" stroke-width="3"/><ellipse cx="23" cy="28" rx="14" ry="7.5" fill="#8BC34A"/><ellipse cx="39" cy="26" rx="7" ry="5" fill="#8BC34A"/>${ineOko(41, 24.5, 1.4)}<path d="M18 24 v8 M24 23 v10 M30 24 v8" stroke="#558B2F" stroke-width="2" fill="none"/>`,
  'had': () => i5Tien(15, 26) + i5Chvost('M41 41 H17 q-8 0 -8 -6 q0 -6 8 -6 h13 q8 0 8 -6 q0 -5 -7 -5.5', '#6CC04A', 6.6)
    + '<g fill="#3E8E2E" stroke="none"><circle cx="22" cy="41" r="1.3"/><circle cx="32" cy="41" r="1.3"/><circle cx="12" cy="34" r="1.3"/><circle cx="22" cy="29" r="1.3"/><circle cx="33" cy="28" r="1.3"/></g>'
    + '<path d="M17 18.6 h-5 l-2 -1.6 M12 18.6 l-2 1.6" stroke="#E5484D" stroke-width="1.5" fill="none"/><ellipse cx="23" cy="17" rx="7.6" ry="5.8" fill="#6CC04A"/>' + ineOko(21.4, 15.2, 1.7) + ineOko(25.8, 15.2, 1.7) + i5Lic(19, 19.4) + i5Lic(27.6, 19.4)
    + '<path d="M21 20.2 q2 1.2 4 0" fill="none" stroke-width="1.2"/>',
  'korytnačka': () => `<ellipse cx="22" cy="27" rx="17" ry="13" fill="#8D6E3F"/><path d="M8 27 Q22 8 36 27Z" fill="#6FAE4B"/><path d="M15 25 l3 -7 M22 25 v-9 M29 25 l-3 -7" stroke-width="2" fill="none"/><circle cx="41" cy="22" r="5.5" fill="#9ACD6B"/>${ineOko(43, 21, 1.4)}<ellipse cx="12" cy="40" rx="4" ry="3" fill="#9ACD6B"/><ellipse cx="30" cy="40" rx="4" ry="3" fill="#9ACD6B"/>`,
  'včela': () => `<ellipse cx="14" cy="14" rx="8" ry="5" fill="#CFEFFF" transform="rotate(-25 14 14)"/><ellipse cx="26" cy="12" rx="8" ry="5" fill="#CFEFFF" transform="rotate(20 26 12)"/><ellipse cx="22" cy="28" rx="15" ry="10" fill="#FFD23F"/><path d="M16 19 q-3 9 0 18 M24 18 q-3 10 0 20" fill="none" stroke-width="4"/><circle cx="38" cy="26" r="6" fill="#FFD23F"/>${ineOko(40, 24)}`,
  'motýľ': () => `<path d="M24 24 Q8 4 4 16 Q2 26 24 26Z" fill="#FF8FB1"/><path d="M24 24 Q40 4 44 16 Q46 26 24 26Z" fill="#FF8FB1"/><path d="M24 26 Q10 28 12 40 Q18 46 24 30Z" fill="#B36BFF"/><path d="M24 26 Q38 28 36 40 Q30 46 24 30Z" fill="#B36BFF"/><circle cx="12" cy="16" r="3" fill="#fff" stroke="none"/><circle cx="36" cy="16" r="3" fill="#fff" stroke="none"/><rect x="22" y="14" width="4" height="22" rx="2" fill="#4A2C17"/>`,
  'mucha': () => `<ellipse cx="14" cy="16" rx="9" ry="5" fill="#E3F3FF" transform="rotate(-30 14 16)"/><ellipse cx="34" cy="16" rx="9" ry="5" fill="#E3F3FF" transform="rotate(30 34 16)"/><ellipse cx="24" cy="30" rx="8" ry="12" fill="#3F4B5A"/><circle cx="24" cy="16" r="6.5" fill="#3F4B5A"/><circle cx="21" cy="15" r="2.6" fill="#E53935" stroke="none"/><circle cx="27" cy="15" r="2.6" fill="#E53935" stroke="none"/><path d="M16 26 l-7 3 M32 26 l7 3 M16 34 l-7 6 M32 34 l7 6" fill="none"/>`,
  'pavúk': () => `<path d="M17 22 L5 12 M17 26 L3 26 M17 30 L4 40 M19 34 L10 46 M31 22 L43 12 M31 26 L45 26 M31 30 L44 40 M29 34 L38 46" fill="none" stroke-width="3"/><ellipse cx="24" cy="31" rx="9" ry="10" fill="#6B4C8A"/><circle cx="24" cy="19" r="6.5" fill="#6B4C8A"/><circle cx="21.5" cy="18" r="1.8" fill="#fff" stroke="none"/><circle cx="26.5" cy="18" r="1.8" fill="#fff" stroke="none"/><path d="M21 30 l3 -4 l3 4 l-3 4Z" fill="#FF8FB1" stroke="none"/>`,
  'tučniak': () => `<ellipse cx="24" cy="28" rx="13" ry="17" fill="#34405A"/><ellipse cx="24" cy="31" rx="8.5" ry="13" fill="#fff" stroke="none"/><circle cx="24" cy="12" r="8" fill="#34405A"/><circle cx="21" cy="11" r="2" fill="#fff" stroke="none"/><circle cx="27" cy="11" r="2" fill="#fff" stroke="none"/>${ineOko(21, 11, 1)}${ineOko(27, 11, 1)}<path d="M20 15 L28 15 L24 20Z" fill="#FF9F1C"/><path d="M11 24 L5 36 L12 34Z M37 24 L43 36 L36 34Z" fill="#34405A"/><path d="M16 45 h6 M26 45 h6" stroke="#FF9F1C" stroke-width="3"/>`,
  'tuleň': () => i5Tien(18) + '<path d="M6 41 l-4.5 -4.5 M6 41 l-3.5 4.5" stroke-width="3.4"/><path d="M5 41 q2 -14 18 -16 q12 -2 15.5 -10 q6.5 2 5.5 9.5 q-2 10 -16 15.2 q-12 4 -23 1.3Z" fill="#9AA5B8"/>'
    + '<path d="M14 40 q12 1 22 -9" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/><path d="M22 38 q-3 5.5 3.6 6.4 q3 -3.4 .6 -6.6Z" fill="#7F8AA0"/>' + ineOko(39.6, 17.4, 2) + i5Lic(38, 22)
    + '<ellipse cx="45" cy="20.6" rx="1.6" ry="1.1" fill="' + INK + '" stroke="none"/><path d="M43 23 q1.4 1 2.8 0 M46 22 h2 M45.6 23.6 l2 .8" fill="none" stroke-width="1.1"/>',
  'ťava': () => i5Zver({ f: '#D9A86A', kopyto: '#9A6E3A', pysk: '', nos: '', chvost: i5Chvost('M8 27 q-3 3 -2 8', '#D9A86A', 2.2),
    usi: '<path d="M10.5 25 q3 -12 8 -2 q3.5 -12 8.5 0" fill="#D9A86A"/><path d="M29 28 q4 -10 4 -17 h6.2 q0 9 -5 18Z" fill="#D9A86A"/>',
    hlava: '<ellipse cx="38.5" cy="11.4" rx="6.6" ry="4.8" fill="#D9A86A"/><ellipse cx="43" cy="13" rx="3" ry="2.4" fill="#E9C99A"/>',
    hv: '', navrch: '' }).replace(/<circle cx="36\.4" cy="16\.2"[^>]*\/><circle[^>]*\/>/, ineOko(38.6, 9.8, 1.8)).replace(/<ellipse cx="34\.5" cy="22\.4"[^>]*\/>/, i5Lic(37.6, 13.6)),
  'škorpión': () => `<path d="M26 43 Q47 45 45 25 Q44 14 35 11" fill="none" stroke-width="8"/><path d="M26 43 Q47 45 45 25 Q44 14 35 11" fill="none" stroke="#C06A2A" stroke-width="4"/><path d="M31 6 L39 9 L33 16Z" fill="#E53935"/><path d="M14 40 L6 44 M14 34 L5 36 M14 28 L6 28 M34 38 L40 42" fill="none" stroke-width="3"/><path d="M21 27 Q11 25 11 16" fill="none" stroke-width="8"/><path d="M21 27 Q11 25 11 16" fill="none" stroke="#C06A2A" stroke-width="4"/><path d="M11 3 Q4 8 8 16 L12 14 L16 16 Q18 8 11 3Z" fill="#E08A3C"/><ellipse cx="25" cy="34" rx="10" ry="11" fill="#C06A2A"/><circle cx="25" cy="24" r="6" fill="#C06A2A"/>${ineOko(22.5, 23, 1.4)}${ineOko(27.5, 23, 1.4)}<path d="M19 33 h12 M20 38 h10 M22 42 h6" stroke="#8D4A17" stroke-width="1.6" fill="none"/>`,
  // jedlo
  'jablko': () => `<path d="M24 14 Q10 8 7 24 Q6 42 20 44 Q24 45 28 44 Q42 42 41 24 Q38 8 24 14Z" fill="#E53935"/><path d="M24 14 q0 -6 4 -9" fill="none" stroke="#6B4423" stroke-width="3"/><path d="M26 9 q8 -5 13 0 q-7 6 -13 0Z" fill="#4CAF50"/><path d="M13 24 q1 -6 5 -7" fill="none" stroke="#fff" opacity=".7"/>`,
  'hruška': () => `<path d="M24 12 Q16 12 16 24 Q8 30 10 38 Q14 46 24 45 Q34 46 38 38 Q40 30 32 24 Q32 12 24 12Z" fill="#B5D44A"/><path d="M24 12 q0 -5 3 -8" fill="none" stroke="#6B4423" stroke-width="3"/><path d="M26 8 q7 -5 12 0 q-6 5 -12 0Z" fill="#4CAF50"/>`,
  'banán': () => `<path d="M9 10Q5 31 20 41Q32 47 43 38Q45 35 41 34.5Q30 38.5 22.5 31Q15 23 15.5 10Z" fill="#FFD93B"/><path d="M12.5 16Q12 29 21 36.5Q28 41 36 40" fill="none" stroke="#E9A90F" stroke-width="2.2"/><path d="M17 13Q17 24 24 30" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M9 10L9.5 4.5H15L15.5 10Z" fill="#8D6E3F"/><path d="M41 34.5l3.5 .5-.8 3.2" fill="#5B4127" stroke-width="1.6"/>`,
  'pomaranč': () => `<circle cx="24" cy="27" r="16" fill="#FF9F1C"/><path d="M24 11 q0 -4 3 -6" fill="none" stroke="#6B4423" stroke-width="3"/><path d="M25 9 q7 -4 12 1 q-7 5 -12 -1Z" fill="#4CAF50"/><path d="M15 22 q2 -5 6 -6" fill="none" stroke="#fff" opacity=".7"/>`,
  'jahoda': () => `<path d="M24 44 Q6 30 8 20 Q10 12 24 14 Q38 12 40 20 Q42 30 24 44Z" fill="#E53935"/><path d="M14 12 L24 6 L34 12 L24 16Z" fill="#4CAF50"/><circle cx="18" cy="24" r="1.4" fill="#FFE27A" stroke="none"/><circle cx="28" cy="22" r="1.4" fill="#FFE27A" stroke="none"/><circle cx="23" cy="31" r="1.4" fill="#FFE27A" stroke="none"/><circle cx="31" cy="29" r="1.4" fill="#FFE27A" stroke="none"/><circle cx="16" cy="31" r="1.4" fill="#FFE27A" stroke="none"/>`,
  'hrozno': () => `<path d="M24 12 q0 -5 4 -7" fill="none" stroke="#6B4423" stroke-width="3"/><path d="M25 9 q7 -5 12 0 q-6 5 -12 0Z" fill="#4CAF50"/>${[[16, 20], [24, 20], [32, 20], [20, 28], [28, 28], [16, 36], [24, 36], [32, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#8E44AD"/>`).join('')}`,
  'slivka': () => `<ellipse cx="24" cy="28" rx="15" ry="16" fill="#6C3F8F"/><path d="M24 12 q0 -6 4 -8" fill="none" stroke="#6B4423" stroke-width="3"/><path d="M26 8 q7 -5 12 0 q-6 5 -12 0Z" fill="#4CAF50"/><path d="M14 24 q2 -6 7 -7" fill="none" stroke="#fff" opacity=".6"/>`,
  'mrkva': () => `<path d="M16 12 Q24 6 32 12 Q36 28 26 46 Q24 48 22 46 Q12 28 16 12Z" fill="#FF8A1F"/><path d="M19 20 h5 M24 28 h5 M21 35 h4" stroke-width="2"/><path d="M20 12 Q16 2 20 1 Q24 4 24 11 M24 11 Q24 0 28 0 Q31 3 28 12 M28 12 Q34 3 38 5 Q37 9 32 13" fill="#4CAF50"/>`,
  'paprika': () => `<path d="M24 12 Q8 10 8 28 Q8 44 18 44 Q24 40 30 44 Q40 44 40 28 Q40 10 24 12Z" fill="#E53935"/><path d="M24 12 q0 -5 4 -8" fill="none" stroke="#4CAF50" stroke-width="4"/><path d="M14 24 q1 -6 6 -8" fill="none" stroke="#fff" opacity=".6"/>`,
  'uhorka': () => `<path d="M7 34Q5 22 16 14Q28 6 40 9Q46 11 43.5 16.5Q34 17 25 24Q17 31 14 37.5Q9 40 7 34Z" fill="#3E9B45"/><path d="M12.5 27Q20 18 35 12.5" fill="none" stroke="#8FD08F" stroke-width="2.2" opacity=".9"/><g fill="#2A6E30" stroke="none"><circle cx="19" cy="25" r="1.2"/><circle cx="26" cy="18" r="1.2"/><circle cx="33" cy="15" r="1.2"/><circle cx="14" cy="32" r="1.2"/><circle cx="22" cy="21" r="1"/><circle cx="38" cy="13" r="1"/></g><path d="M42 11l4-4" stroke="#6B8E23" stroke-width="3"/><circle cx="8.5" cy="35.5" r="2.2" fill="#FFD23F" stroke-width="1.6"/>`,
  'chlieb': () => `<path d="M6 22 Q4 8 24 8 Q44 8 42 22 L40 42 Q24 46 8 42Z" fill="#D9A15B"/><path d="M14 18 l4 6 M24 15 l4 7 M33 18 l3 6" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>`,
  'mlieko': () => `<path d="M14 14 L18 4 H30 L34 14 V44 H14Z" fill="#fff"/><path d="M14 14 H34 V22 H14Z" fill="#6FA3D8"/><path d="M20 30 q4 -6 8 0 q-4 8 -8 0Z" fill="#6FA3D8" stroke="none"/>`,
  'syr': () => `<path d="M4 34 L30 12 L44 22 V38 H4Z" fill="#FFD23F"/><path d="M4 34 L30 12 L44 22 V26 H4Z" fill="#FFE27A"/><circle cx="16" cy="32" r="3" fill="#E0A800" stroke="none"/><circle cx="30" cy="32" r="4" fill="#E0A800" stroke="none"/><circle cx="36" cy="22" r="2" fill="#E0A800" stroke="none"/>`,
  'maslo': () => `<path d="M6 22 L14 12 H42 L34 22Z" fill="#FFF0A3"/><rect x="6" y="22" width="28" height="16" fill="#FFE166"/><path d="M34 22 L42 12 V28 L34 38Z" fill="#F2C94C"/>`,
  // doprava
  'auto': () => ineAuto('#E53935'),
  'autobus': () => `<rect x="4" y="10" width="40" height="28" rx="6" fill="#FFC933"/><rect x="8" y="15" width="8" height="8" rx="2" fill="#CFEFFF"/><rect x="20" y="15" width="8" height="8" rx="2" fill="#CFEFFF"/><rect x="32" y="15" width="8" height="12" rx="2" fill="#CFEFFF"/><circle cx="13" cy="38" r="5" fill="#444"/><circle cx="35" cy="38" r="5" fill="#444"/>`,
  'bicykel': () => `<circle cx="11" cy="32" r="9" fill="#fff" fill-opacity=".6"/><circle cx="37" cy="32" r="9" fill="#fff" fill-opacity=".6"/><path d="M11 32 L20 16 L31 32Z M20 16 H14 M31 32 L34 12 H40 M34 12 L37 32" fill="none" stroke="#E53935" stroke-width="3"/><path d="M17 14 h7" stroke-width="3.5"/>`,
  'vlak': () => `<rect x="5" y="9" width="38" height="28" rx="7" fill="#4C7DFF"/><rect x="9" y="14" width="13" height="10" rx="2" fill="#CFEFFF"/><rect x="26" y="14" width="13" height="10" rx="2" fill="#CFEFFF"/><circle cx="16" cy="30" r="2" fill="#FFE27A" stroke="none"/><circle cx="32" cy="30" r="2" fill="#FFE27A" stroke="none"/><path d="M6 41 h36" stroke-width="3.5"/><circle cx="13" cy="41" r="3" fill="#444"/><circle cx="35" cy="41" r="3" fill="#444"/>`,
  'električka': () => `<path d="M24 2 V9 M10 9 H38" fill="none" stroke-width="2.5"/><rect x="5" y="12" width="38" height="26" rx="6" fill="#FF6B6B"/><rect x="9" y="17" width="9" height="9" rx="2" fill="#CFEFFF"/><rect x="20" y="17" width="9" height="9" rx="2" fill="#CFEFFF"/><rect x="31" y="17" width="9" height="9" rx="2" fill="#CFEFFF"/><circle cx="13" cy="41" r="3" fill="#444"/><circle cx="35" cy="41" r="3" fill="#444"/>`,
  'metro': () => `<rect x="5" y="9" width="38" height="28" rx="12" fill="#9FA8C7"/><rect x="9" y="14" width="30" height="11" rx="5" fill="#CFEFFF"/><circle cx="14" cy="31" r="2.2" fill="#FFE27A" stroke="none"/><circle cx="34" cy="31" r="2.2" fill="#FFE27A" stroke="none"/><path d="M6 41 h36" stroke-width="3.5"/>`,
  'lietadlo': () => `<path d="M3 24 Q3 18 10 18 H34 Q46 18 46 24 Q46 30 34 30 H10 Q3 30 3 24Z" fill="#fff"/><path d="M20 20 L12 4 H19 L32 20Z M20 28 L12 44 H19 L32 28Z" fill="#6FA3D8"/><path d="M3 22 L1 12 L9 20Z" fill="#6FA3D8"/><circle cx="38" cy="23" r="2" fill="#6FA3D8"/><circle cx="31" cy="23" r="1.8" fill="#6FA3D8"/>`,
  'vrtuľník': () => `<path d="M10 8 H38 M24 8 V13" fill="none" stroke-width="3"/><ellipse cx="22" cy="26" rx="14" ry="11" fill="#E53935"/><path d="M34 22 L46 20 V26 L34 28Z" fill="#E53935"/><path d="M44 14 V28" stroke-width="3"/><path d="M12 24 Q14 17 22 17 V28 H11Z" fill="#CFEFFF"/><path d="M8 40 H34 M14 36 V40 M28 36 V40" fill="none" stroke-width="3"/>`,
  'raketa': () => `<path d="M24 2 Q38 12 36 34 H12 Q10 12 24 2Z" fill="#fff"/><circle cx="24" cy="18" r="5" fill="#6FA3D8"/><path d="M12 24 L4 38 L12 36Z M36 24 L44 38 L36 36Z" fill="#E53935"/><path d="M16 34 H32 L28 46 H20Z" fill="#FFB13B"/>`,
  'loď': () => `<path d="M4 30 H44 L38 42 H10Z" fill="#E53935"/><rect x="12" y="20" width="24" height="10" rx="2" fill="#fff"/><rect x="26" y="8" width="8" height="12" fill="#4C7DFF"/><circle cx="17" cy="25" r="2" fill="#6FA3D8"/><circle cx="23" cy="25" r="2" fill="#6FA3D8"/>`,
  'ponorka': () => `<ellipse cx="24" cy="28" rx="21" ry="11" fill="#FFC933"/><rect x="20" y="12" width="10" height="9" rx="3" fill="#FFC933"/><path d="M25 12 V6 H31" fill="none" stroke-width="3"/><circle cx="14" cy="28" r="3.5" fill="#CFEFFF"/><circle cx="24" cy="28" r="3.5" fill="#CFEFFF"/><circle cx="34" cy="28" r="3.5" fill="#CFEFFF"/>`,
  'čln': () => `<path d="M24 4 V30" stroke-width="3"/><path d="M26 6 L42 26 H26Z" fill="#fff"/><path d="M22 10 L8 26 H22Z" fill="#FFB6C9"/><path d="M4 30 H44 Q40 42 32 42 H16 Q8 42 4 30Z" fill="#8B5A2B"/>`,
  // oblečenie a veci
  'ponožka': () => `<path d="M14 4 H30 V26 L42 34 Q46 42 38 44 Q30 44 22 36 L14 30Z" fill="#B36BFF"/><rect x="14" y="4" width="16" height="7" fill="#FFD23F"/><path d="M14 18 H30 M14 24 H30" stroke="#fff" stroke-width="2.5" fill="none"/>`,
  'čiapka': () => `<path d="M7 32 Q7 8 24 8 Q41 8 41 32Z" fill="#E53935"/><rect x="5" y="30" width="38" height="9" rx="4" fill="#fff"/><circle cx="24" cy="6" r="4.5" fill="#fff"/>`,
  'tričko': () => `<path d="M16 6 Q24 12 32 6 L44 14 L38 24 L34 21 V42 H14 V21 L10 24 L4 14Z" fill="#4C7DFF"/><path d="M16 6 Q24 12 32 6" fill="none" stroke="#fff" stroke-width="2.5"/>`,
  'čižma': () => `<path d="M14 4 H30 V28 Q44 28 44 38 V42 H10 V4Z" fill="#FFC933"/><rect x="10" y="38" width="34" height="5" fill="#E08A00"/>`,
  'topánka': () => `<path d="M8 8 H24 V24 Q44 24 44 36 V40 H6 V8Z" fill="#8B5A2B"/><path d="M12 14 h8 M12 19 h8" stroke="#fff" stroke-width="2.5"/><rect x="6" y="36" width="38" height="5" fill="#4A2C17"/>`,
  'sandál': () => `<path d="M24 3 Q35 3 35 15 Q35 24 32 30 Q35 44 24 45 Q13 44 16 30 Q13 24 13 15 Q13 3 24 3Z" fill="#4FC3F7"/><path d="M24 17 L14 28 M24 17 L34 28" fill="none" stroke-width="8"/><path d="M24 17 L14 28 M24 17 L34 28" fill="none" stroke="#FF6B6B" stroke-width="4"/><circle cx="24" cy="17" r="3.2" fill="#FFD23F"/>`,
  'lopta': () => `${[["#E53935",24,6,39.59,15],["#FFD23F",39.59,15,39.59,33],["#4C7DFF",39.59,33,24,42],["#E53935",24,42,8.41,33],["#FFD23F",8.41,33,8.41,15],["#4C7DFF",8.41,15,24,6]].map(([f,a,b,c,d]) => `<path d="M24 24 L${a} ${b} A18 18 0 0 1 ${c} ${d}Z" fill="${f}" stroke-width="1.5"/>`).join("")}<circle cx="24" cy="24" r="18" fill="none"/><circle cx="24" cy="24" r="4" fill="#fff"/>`,
  'medvedík': () => `<circle cx="12" cy="12" r="6" fill="#B07A47"/><circle cx="36" cy="12" r="6" fill="#B07A47"/><ellipse cx="24" cy="35" rx="12" ry="10" fill="#B07A47"/><circle cx="24" cy="21" r="12" fill="#B07A47"/><ellipse cx="24" cy="25" rx="5.5" ry="4" fill="#F0D2A8"/>${ineOko(19, 19)}${ineOko(29, 19)}<ellipse cx="24" cy="23" rx="2" ry="1.4" fill="#2B2240" stroke="none"/>`,
  'kocky': () => `<rect x="4" y="24" width="18" height="18" rx="2" fill="#E53935"/><rect x="26" y="24" width="18" height="18" rx="2" fill="#4C7DFF"/><rect x="15" y="5" width="18" height="18" rx="2" fill="#FFD23F" transform="rotate(8 24 14)"/><circle cx="13" cy="33" r="2.4" fill="#fff" stroke="none"/><circle cx="35" cy="33" r="2.4" fill="#fff" stroke="none"/><circle cx="24" cy="14" r="2.4" fill="#fff" stroke="none"/>`,
  'lyžica': () => `<ellipse cx="14" cy="14" rx="9" ry="11" fill="#CBD2DC" transform="rotate(-35 14 14)"/><path d="M20 20 L42 42" stroke-width="6" fill="none"/><path d="M20 20 L42 42" stroke="#CBD2DC" stroke-width="2.4" fill="none"/>`,
  'vidlička': () => `<path d="M8 4 V16 Q8 23 15 23 Q22 23 22 16 V4 M15 4 V20" fill="#CBD2DC"/><path d="M15 23 L38 44" stroke-width="6" fill="none"/><path d="M15 23 L38 44" stroke="#CBD2DC" stroke-width="2.4" fill="none"/>`,
  'nôž': () => '<g transform="rotate(-40 24 24)"><path d="M22 4 q6 3 6 14 v6 h-6Z" fill="#E3E8F0"/><path d="M24.5 7 q2 3 2 9" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="20.5" y="24" width="9" height="3" rx="1.2" fill="#9AA3B5"/><rect x="21.5" y="27" width="7" height="16" rx="3" fill="#8B5A2B"/><circle cx="25" cy="31.5" r="1" fill="#F2D2B0" stroke="none"/><circle cx="25" cy="37.5" r="1" fill="#F2D2B0" stroke="none"/></g>',
  // nebo a príroda
  'slnko': () => `<g stroke="#FF9F1C" stroke-width="3.5">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M24 3 V9" transform="rotate(${a} 24 24)"/>`).join('')}</g><circle cx="24" cy="24" r="12" fill="#FFD23F"/>${ineOko(20, 22, 1.5)}${ineOko(28, 22, 1.5)}<path d="M20 28 q4 3 8 0" fill="none" stroke-width="2"/>`,
  'mesiac': () => `<path d="M30 4 Q10 6 10 26 Q10 44 30 44 Q16 36 20 22 Q22 12 30 4Z" fill="#FFE27A"/><circle cx="19" cy="28" r="2" fill="#E8C95A" stroke="none"/><circle cx="17" cy="19" r="1.4" fill="#E8C95A" stroke="none"/>`,
  'hviezda': () => `<path d="M24 3 L29.5 17 L44 18 L33 28 L36.5 43 L24 35 L11.5 43 L15 28 L4 18 L18.5 17Z" fill="#FFD23F"/>`,
  'mrak': () => `<path d="M12 36 a9 9 0 0 1 -1 -17.9 A12 12 0 0 1 34 14 a9 9 0 0 1 3 22Z" fill="#C9D6E8"/>`,
  'dážď': () => `<path d="M12 28 a9 9 0 0 1 -1 -17.9 A12 12 0 0 1 34 6 a9 9 0 0 1 3 22Z" fill="#9FB0C2"/><path d="M14 33 l-3 8 M24 33 l-3 8 M34 33 l-3 8" stroke="#4C9BE8" stroke-width="3.5" fill="none"/>`,
  'sneh': () => `<path d="M12 22a9 9 0 0 1 -1 -17.9A12 12 0 0 1 34 0a9 9 0 0 1 3 22Z" fill="#DCE6F4"/><path d="M15 9a7 7 0 0 1 8-4" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M12 27.5V38.5M7.2 30.3L16.8 35.8M7.2 35.8L16.8 30.3" stroke-width="4.4"/><path d="M12 27.5V38.5M7.2 30.3L16.8 35.8M7.2 35.8L16.8 30.3" stroke="#fff" stroke-width="2"/><path d="M27 33V45M21.8 36.0L32.2 42.0M21.8 42.0L32.2 36.0" stroke-width="4.4"/><path d="M27 33V45M21.8 36.0L32.2 42.0M21.8 42.0L32.2 36.0" stroke="#fff" stroke-width="2"/><path d="M39 25.5V34.5M35.1 27.8L42.9 32.3M35.1 32.3L42.9 27.8" stroke-width="4.4"/><path d="M39 25.5V34.5M35.1 27.8L42.9 32.3M35.1 32.3L42.9 27.8" stroke="#fff" stroke-width="2"/>`,
  'krúpy': () => `<path d="M12 22a9 9 0 0 1 -1 -17.9A12 12 0 0 1 34 0a9 9 0 0 1 3 22Z" fill="#7D8AA0"/><path d="M14 12l-3 5h4l-2 4" fill="none" stroke="#FFD23F" stroke-width="2"/>${[[13, 33, 3.8], [26, 37, 4.4], [38, 31, 3.6], [19, 44, 3.2], [33, 44, 3.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D6ECFF"/><circle cx="${(x - r * .35).toFixed(1)}" cy="${(y - r * .35).toFixed(1)}" r="${(r * .3).toFixed(1)}" fill="#fff" stroke="none"/>`).join("")}`,
  'dáždnik': () => `<path d="M4 24 Q4 6 24 6 Q44 6 44 24 Q38 20 34 24 Q30 20 24 24 Q18 20 14 24 Q10 20 4 24Z" fill="#E53935"/><path d="M24 24 V40 Q24 45 19 44" fill="none" stroke-width="3"/>`,
  'kvet': () => ineKvet('#FF8FB1', '#FFD23F'),
  'ruža': () => `<path d="M24 24 V44" stroke="#4CAF50" stroke-width="3.5"/><path d="M24 40 q9 0 10 -8 q-9 0 -10 8Z" fill="#4CAF50"/><circle cx="24" cy="16" r="12" fill="#E53935"/><path d="M18 14 q6 -8 12 0 q-2 8 -8 8 q-6 -2 -4 -8Z" fill="#B71C1C" stroke-width="2"/>`,
  'tulipán': () => `<path d="M24 22 V44" stroke="#4CAF50" stroke-width="3.5"/><path d="M24 40 q-10 -2 -11 -14 q9 2 11 14Z" fill="#4CAF50"/><path d="M12 8 Q12 26 24 26 Q36 26 36 8 L30 14 L24 6 L18 14Z" fill="#FF6B9A"/>`,
  'slnečnica': () => ineKvet('#FFD23F', '#8B5A2B', 10, 3.6, 7),
  'margaréta': () => ineKvet('#fff', '#FFD23F', 9, 3.4, 7),
  'hríb': () => `<path d="M17 24 Q15 44 18 45 H30 Q33 44 31 24Z" fill="#F4E4C8"/><path d="M3 26 Q3 4 24 4 Q45 4 45 26 Q24 30 3 26Z" fill="#C0392B"/><circle cx="14" cy="16" r="3.2" fill="#fff" stroke="none"/><circle cx="26" cy="11" r="3" fill="#fff" stroke="none"/><circle cx="34" cy="19" r="3.2" fill="#fff" stroke="none"/>`,
  'strom': () => ineStrom('#8B5A2B', '<circle cx="24" cy="18" r="14" fill="FARBA"/><circle cx="14" cy="24" r="8" fill="FARBA"/><circle cx="34" cy="24" r="8" fill="FARBA"/>', '#4CAF50'),
  'dub': () => ineStrom('#6B4423', '<circle cx="24" cy="15" r="11" fill="FARBA"/><circle cx="13" cy="22" r="9" fill="FARBA"/><circle cx="35" cy="22" r="9" fill="FARBA"/><circle cx="24" cy="27" r="8" fill="FARBA"/>', '#6FAE3F'),
  'smrek': () => ineStrom('#6B4423', '<path d="M24 2 L36 18 H29 L40 32 H8 L19 18 H12Z" fill="FARBA"/>', '#2E7D4F'),
  'jedľa': () => `<rect x="21" y="34" width="6" height="10" fill="#6B4423"/><path d="M24 2 L30 11 H27 L33 20 H29 L36 30 H31 L39 38 H9 L17 30 H12 L19 20 H15 L21 11 H18Z" fill="#3F8F8B"/><path d="M24 2 L28 8 H20Z" fill="#fff"/><path d="M20 20 H28 L30 22 H18Z" fill="#fff" stroke="none"/>`,
  'borovica': () => `<path d="M24 44 V18 M24 28 L14 20 M24 24 L34 16" fill="none" stroke="#8B5A2B" stroke-width="4"/><circle cx="24" cy="12" r="8" fill="#3D8B57"/><ellipse cx="11" cy="17" rx="7" ry="4.5" fill="#3D8B57"/><ellipse cx="37" cy="12" rx="7" ry="4.5" fill="#3D8B57"/>`,
  'kaktus': () => `<path d="M17 28 H10 V16 M31 24 H38 V13" fill="none" stroke-width="9" stroke-linecap="round"/><path d="M17 28 H10 V16 M31 24 H38 V13" fill="none" stroke="#5CB85C" stroke-width="5" stroke-linecap="round"/><rect x="17" y="5" width="14" height="40" rx="7" fill="#5CB85C"/><path d="M24 12 v8 M24 28 v8" stroke="#fff" stroke-width="1.8" opacity=".7"/>`,
  'dom': () => `<path d="M4 22 L24 4 L44 22Z" fill="#E53935"/><rect x="8" y="22" width="32" height="22" fill="#FFE3BD"/><rect x="20" y="30" width="9" height="14" rx="1" fill="#8B5A2B"/><rect x="11" y="26" width="7" height="7" fill="#CFEFFF"/><rect x="32" y="26" width="5" height="7" fill="#CFEFFF"/>`,
  'škola': () => `<path d="M3 20 L24 6 L45 20Z" fill="#4C7DFF"/><rect x="6" y="20" width="36" height="24" fill="#FFD9A0"/><rect x="20" y="30" width="9" height="14" fill="#8B5A2B"/><rect x="10" y="25" width="6" height="7" fill="#CFEFFF"/><rect x="33" y="25" width="6" height="7" fill="#CFEFFF"/>`,
  'kostol': () => `<path d="M8 20 L24 8 L40 20 V44 H8Z" fill="#F1E0C8"/><path d="M24 8 V1 M21 4 H27" stroke-width="2.5"/><path d="M17 44 V32 Q24 24 31 32 V44Z" fill="#8B5A2B"/><circle cx="24" cy="19" r="3" fill="#6FA3D8"/>`,
  'stolička': () => `<rect x="11" y="3" width="26" height="21" rx="4" fill="#D9A15B"/><path d="M18 8V20M24 8V20M30 8V20" stroke="#B5733A" stroke-width="2.8"/><rect x="10" y="30" width="4.6" height="15" rx="1.6" fill="#B5733A"/><rect x="33.4" y="30" width="4.6" height="15" rx="1.6" fill="#B5733A"/><path d="M7 24.5Q24 21.5 41 24.5V30.5Q24 33.5 7 30.5Z" fill="#E2AE6B"/><path d="M11 26.2Q24 24 37 26.2" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>`,
  'stôl': () => `<rect x="38.5" y="14" width="4.4" height="22" rx="1.5" fill="#9A5F2C"/><path d="M3 19L11 11H45L37 19Z" fill="#E2AE6B"/><path d="M15 15H39" stroke="#fff" stroke-width="1.6" opacity=".55"/><path d="M3 19H37V24H3Z" fill="#B5733A"/><path d="M37 19L45 11V16L37 24Z" fill="#9A5F2C"/><rect x="5" y="24" width="4.6" height="20" rx="1.6" fill="#B5733A"/><rect x="31" y="24" width="4.6" height="20" rx="1.6" fill="#B5733A"/>`,
  'posteľ': () => `<rect x="3" y="12" width="5" height="32" rx="2" fill="#B5733A"/><rect x="40" y="22" width="5" height="22" rx="2" fill="#B5733A"/><rect x="6" y="26" width="36" height="10" rx="3" fill="#6FA3D8"/><rect x="8" y="19" width="14" height="8" rx="4" fill="#fff"/>`,
  // planéty
  'Zem': () => inePlanet('#4C9BE8', '<path d="M14 14 Q22 10 24 18 Q18 24 12 22Z M26 28 Q34 24 38 30 Q34 40 28 38Z" fill="#4CAF50" stroke="none"/>'),
  'Mars': () => inePlanet('#D9532E', '<circle cx="18" cy="20" r="3" fill="#B03A1A" stroke="none"/><circle cx="30" cy="30" r="4" fill="#B03A1A" stroke="none"/><circle cx="31" cy="17" r="2" fill="#B03A1A" stroke="none"/>'),
  'Jupiter': () => inePlanet('#E8B27C', '<path d="M9 18 Q24 14 39 18 M8 26 Q24 22 40 26 M10 33 Q24 30 38 33" fill="none" stroke="#B5703A" stroke-width="3.5"/><ellipse cx="31" cy="26" rx="4" ry="2.6" fill="#C0392B" stroke="none"/>'),
  'Venuša': () => inePlanet('#F2C14E', '<path d="M12 20 Q20 14 30 20 M14 30 Q24 24 36 32" fill="none" stroke="#D99A1C" stroke-width="3"/>'),
  'Saturn': () => `<ellipse cx="24" cy="26" rx="22" ry="7" fill="none" stroke="#C99A3E" stroke-width="5" transform="rotate(-18 24 26)"/><circle cx="24" cy="24" r="13" fill="#E8C871"/><path d="M5 31 Q24 38 43 21" fill="none" stroke="#C99A3E" stroke-width="5" stroke-linecap="butt"/>`,
  'Mesiac': () => `<circle cx="24" cy="24" r="16" fill="#E6E2D6"/><circle cx="18" cy="19" r="3.4" fill="#C9C4B3" stroke="none"/><circle cx="30" cy="28" r="4.4" fill="#C9C4B3" stroke="none"/><circle cx="19" cy="31" r="2.2" fill="#C9C4B3" stroke="none"/>`,
  // náradie a nástroje
  'kladivo': () => `<rect x="21" y="14" width="7" height="32" rx="2" fill="#B5733A"/><rect x="6" y="5" width="34" height="13" rx="3" fill="#8F97A5"/><rect x="34" y="5" width="6" height="13" fill="#6B7380"/>`,
  'píla': () => `<path d="M3 14 H36 V30 H3Z" fill="#CBD2DC"/><path d="M3 30 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5" fill="#CBD2DC"/><rect x="36" y="10" width="10" height="24" rx="4" fill="#E53935"/>`,
  'skrutkovač': () => `<rect x="17" y="3" width="14" height="22" rx="6" fill="#FF9F1C"/><path d="M20 9 h8 M20 14 h8 M20 19 h8" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><rect x="21.5" y="25" width="5" height="15" fill="#CBD2DC"/><path d="M20 40 H28 L26 46 H22Z" fill="#CBD2DC"/>`,
  'nožnice': () => `<path d="M17 28 L36 5 L40 9 L23 31 M31 28 L10 5 L5 8 L25 31" fill="#CBD2DC"/><circle cx="11" cy="36" r="6.5" fill="#E53935"/><circle cx="29" cy="36" r="6.5" fill="#E53935"/><circle cx="11" cy="36" r="2.6" fill="#fff" stroke="none"/><circle cx="29" cy="36" r="2.6" fill="#fff" stroke="none"/>`,
  'pero': () => `<path d="M8 40 L12 30 L36 6 L42 12 L18 36Z" fill="#4C7DFF"/><path d="M8 40 L12 30 L18 36Z" fill="#FFE3BD"/><path d="M36 6 L42 12" stroke="#E53935" stroke-width="4"/>`,
  'ceruzka': () => `<path d="M8 40 L12 30 L36 6 L42 12 L18 36Z" fill="#FFD23F"/><path d="M8 40 L12 30 L18 36Z" fill="#FFE3BD"/><path d="M9 40 L10.5 34.5 L13.5 37.5Z" fill="#2B2240" stroke="none"/><path d="M36 6 L42 12" stroke="#FF8FB1" stroke-width="4"/>`,
  'fixka': () => `<path d="M10 38 L14 28 L36 6 L42 12 L20 34Z" fill="#2FBF71"/><path d="M8 40 L10 36 L12 38Z" fill="#2B2240" stroke="none"/><path d="M14 28 L20 34" stroke="#fff" stroke-width="3"/>`,
  // hudobné nástroje
  'husle': () => `<rect x="22" y="5" width="4" height="14" fill="#4A2C17"/><circle cx="24" cy="4.5" r="3" fill="#4A2C17"/><path d="M13 25 Q13 16 24 16 Q35 16 35 25 Q30 28 35 33 Q38 45 24 45 Q10 45 13 33 Q18 28 13 25Z" fill="#C0702A"/><path d="M19 27 q-2 6 0 9 M29 27 q2 6 0 9" stroke="#4A2C17" stroke-width="1.8" fill="none"/><rect x="20" y="34" width="8" height="2.4" fill="#4A2C17" stroke="none"/><path d="M24 17 V32" stroke="#FFE3BD" stroke-width="1.2"/><path d="M44 6 L35 46" stroke-width="4"/><path d="M44 6 L35 46" stroke="#E8C28A" stroke-width="1.6"/>`,
  'gitara': () => `<rect x="22" y="12" width="4.4" height="16" fill="#4A2C17"/><rect x="19.5" y="2" width="9.4" height="11" rx="2" fill="#6B4423"/><circle cx="24" cy="29" r="9" fill="#D98A3D"/><circle cx="24" cy="38" r="10" fill="#D98A3D"/><ellipse cx="24" cy="33" rx="8" ry="6" fill="#D98A3D" stroke="none"/><circle cx="24" cy="33.5" r="3.4" fill="#4A2C17"/><rect x="19.5" y="41" width="9" height="2.4" fill="#4A2C17" stroke="none"/><path d="M23 14 V41 M25.5 14 V41" stroke="#fff" stroke-width=".9" opacity=".8"/>`,
  'klavír': () => `<rect x="3" y="10" width="42" height="28" rx="4" fill="#fff"/><path d="M12 10 V38 M21 10 V38 M30 10 V38 M39 10 V38" stroke-width="1.8" fill="none"/><rect x="9" y="10" width="6" height="17" rx="1.5" fill="#2B2240"/><rect x="18" y="10" width="6" height="17" rx="1.5" fill="#2B2240"/><rect x="33" y="10" width="6" height="17" rx="1.5" fill="#2B2240"/>`,
  'flauta': () => `<g transform="rotate(38 24 24)"><path d="M21 1.5h6v5l-1 2.5v29l2.5 7h-9l2.5-7V9l-1-2.5z" fill="#E9C27A"/><path d="M22.6 11v26" stroke="#fff" stroke-width="1.4" opacity=".55"/><rect x="21.6" y="10" width="4.8" height="2.6" rx="1" fill="#2B2240" stroke="none"/><path d="M21 6.5h6M22 38.5h4" stroke-width="1.8"/>${[17, 22, 27, 32].map(y => `<circle cx="24" cy="${y}" r="1.6" fill="#2B2240" stroke="none"/>`).join("")}</g>`,
  'trúbka': () => `<path d="M3 22 H26 L40 12 V38 L26 28 H3Z" fill="#FFC933"/><rect x="38" y="10" width="6" height="30" rx="2" fill="#E0A800"/><path d="M12 22 V14 M18 22 V12 M24 22 V14" stroke-width="3" fill="none"/>`,
  // 5.8: nové kresby pre hry (Vláčik, Do košíkov, Poskladaj slovo, tiene)
  'paradajka': () => `<ellipse cx="24" cy="28" rx="18" ry="16" fill="#E53935"/><path d="M15 17q-4 11 0 21M33 17q4 11 0 21" fill="none" stroke="#B71C1C" stroke-width="1.6" opacity=".55"/><path d="M11 25a13 13 0 0 1 7-9" fill="none" stroke="#fff" stroke-width="2.4" opacity=".75"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="24" cy="7.5" rx="2.6" ry="5" fill="#3E9B45" stroke-width="1.6" transform="rotate(${a} 24 12.5)"/>`).join('')}<path d="M24 12V5" stroke="#2E7D32" stroke-width="2.6"/>`,
  'lienka': () => `<path d="M11 22l-6-2M10 30H4M12 37l-5 3.5M37 22l6-2M38 30h6M36 37l5 3.5" stroke-width="2.4"/><path d="M21.5 9q-3-5-6.5-5M26.5 9q3-5 6.5-5" fill="none" stroke-width="2"/><circle cx="15" cy="4" r="1.7" fill="#2B2240" stroke="none"/><circle cx="33" cy="4" r="1.7" fill="#2B2240" stroke="none"/><circle cx="24" cy="29" r="15" fill="#E53935"/><circle cx="24" cy="13.5" r="7" fill="#2B2240"/><circle cx="21" cy="12" r="1.7" fill="#fff" stroke="none"/><circle cx="27" cy="12" r="1.7" fill="#fff" stroke="none"/><path d="M24 20V44" stroke-width="2.2"/><g fill="#2B2240" stroke="none"><circle cx="17" cy="25" r="3"/><circle cx="31" cy="25" r="3"/><circle cx="15" cy="33.5" r="2.6"/><circle cx="33" cy="33.5" r="2.6"/><circle cx="19.5" cy="40" r="2.2"/><circle cx="28.5" cy="40" r="2.2"/></g><path d="M12.5 24a12 12 0 0 1 5-6" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  'kolobežka': () => `<path d="M37 37L31 8" stroke-width="6"/><path d="M37 37L31 8" stroke="#29B6F6" stroke-width="2.6"/><path d="M3.5 36a7 7 0 0 1 10-6.5" fill="none" stroke-width="2.4"/><rect x="8" y="31" width="28" height="5.5" rx="2.7" fill="#29B6F6"/><path d="M12 33h18" stroke="#fff" stroke-width="1.4" opacity=".6"/>${[10, 38].map(x => `<circle cx="${x}" cy="40" r="6" fill="#4A4566"/><circle cx="${x}" cy="40" r="2" fill="#E0E0E0" stroke-width="1.4"/>`).join('')}<path d="M25 8H37" stroke-width="5"/><path d="M25.5 8h3M33.5 8h3" stroke="#FF7043" stroke-width="2.4"/>`,
};
// sady: v = 'm' (menšie deti, jasné rozdiely) alebo 's' (jemnejšie kategórie); t = tri, ktoré patria k sebe; j = iný; x = vysvetlenie po odpovedi
const INE_SADY = [
  { v: 'm', t: ['pes', 'kôň', 'mačka'], j: 'jablko', x: 'Jablko nie je zviera. Je to ovocie.' },
  { v: 'm', t: ['krava', 'prasa', 'ovca'], j: 'auto', x: 'Auto nie je zviera. Ostatné žijú na farme.' },
  { v: 'm', t: ['jablko', 'hruška', 'banán'], j: 'ponožka', x: 'Ponožka sa nejí. Ostatné sú ovocie.' },
  { v: 'm', t: ['auto', 'bicykel', 'vlak'], j: 'lopta', x: 'Lopta nie je dopravný prostriedok.' },
  { v: 'm', t: ['čiapka', 'tričko', 'ponožka'], j: 'zajac', x: 'Zajac je zviera. Ostatné sa obliekajú.' },
  { v: 'm', t: ['lietadlo', 'loď', 'autobus'], j: 'kvet', x: 'Kvet nie je dopravný prostriedok.' },
  { v: 'm', t: ['pomaranč', 'jahoda', 'hrozno'], j: 'čižma', x: 'Čižma sa nejí. Ostatné sú ovocie.' },
  { v: 'm', t: ['slon', 'lev', 'žirafa'], j: 'stolička', x: 'Stolička nie je zviera.' },
  { v: 'm', t: ['stolička', 'posteľ', 'stôl'], j: 'ryba', x: 'Ryba je zviera. Ostatné je nábytok.' },
  { v: 'm', t: ['lopta', 'medvedík', 'kocky'], j: 'lyžica', x: 'Lyžica nie je hračka. S ňou sa jedáva.' },
  { v: 'm', t: ['lyžica', 'vidlička', 'nôž'], j: 'slnko', x: 'Slnko nie je príbor.' },
  { v: 'm', t: ['slnko', 'mesiac', 'hviezda'], j: 'auto', x: 'Auto nie je na oblohe.' },
  { v: 'm', t: ['ruža', 'tulipán', 'slnečnica'], j: 'ryba', x: 'Ryba nie je kvet. Žije vo vode.' },
  { v: 'm', t: ['čižma', 'topánka', 'sandál'], j: 'banán', x: 'Banán sa nenosí na nohách. Zje sa.' },
  { v: 'm', t: ['dom', 'škola', 'kostol'], j: 'lopta', x: 'Lopta nie je budova.' },
  { v: 'm', t: ['holub', 'motýľ', 'včela'], j: 'pes', x: 'Pes nelieta. Ostatné majú krídla.' },
  { v: 'm', t: ['mrak', 'dážď', 'dáždnik'], j: 'ponožka', x: 'Ponožka s počasím nesúvisí.' },
  { v: 'm', t: ['strom', 'ruža', 'slnečnica'], j: 'vlak', x: 'Vlak nerastie. Ostatné sú rastliny.' },
  { v: 'm', t: ['pes', 'mačka', 'zajac'], j: 'chlieb', x: 'Chlieb nie je zviera. Zje sa.' },
  { v: 'm', t: ['mlieko', 'syr', 'chlieb'], j: 'medvedík', x: 'Medvedík je hračka. Ostatné sa jedia alebo pijú.' },
  { v: 'm', t: ['kôň', 'krava', 'ovca'], j: 'tričko', x: 'Tričko nie je zviera. Obliekame si ho.' },
  { v: 'm', t: ['vlak', 'autobus', 'auto'], j: 'ryba', x: 'Ryba nejazdí. Ostatné sú dopravné prostriedky.' },
  { v: 's', t: ['pes', 'kôň', 'mačka'], j: 'orol', x: 'Orol je vták. Ostatné sú cicavce.' },
  { v: 's', t: ['vrabec', 'sova', 'holub'], j: 'netopier', x: 'Netopier lieta, ale je to cicavec. Vtáky majú perie.' },
  { v: 's', t: ['kapor', 'žralok', 'pstruh'], j: 'delfín', x: 'Delfín je cicavec, nie ryba. Dýcha vzduch a kojí mláďatá.' },
  { v: 's', t: ['jablko', 'hruška', 'slivka'], j: 'mrkva', x: 'Mrkva je zelenina. Ostatné je ovocie.' },
  { v: 's', t: ['mrkva', 'paprika', 'uhorka'], j: 'jahoda', x: 'Jahoda je ovocie. Ostatné je zelenina.' },
  { v: 's', t: ['Zem', 'Mars', 'Jupiter'], j: 'slnko', x: 'Slnko je hviezda. Ostatné sú planéty.' },
  { v: 's', t: ['Mars', 'Venuša', 'Saturn'], j: 'Mesiac', x: 'Mesiac obieha okolo Zeme. Nie je to planéta.' },
  { v: 's', t: ['Zem', 'Venuša', 'Jupiter'], j: 'hviezda', x: 'Hviezda svieti sama. Planéty len odrážajú svetlo.' },
  { v: 's', t: ['kladivo', 'píla', 'skrutkovač'], j: 'husle', x: 'Husle sú hudobný nástroj. Ostatné je náradie.' },
  { v: 's', t: ['gitara', 'klavír', 'flauta'], j: 'kladivo', x: 'Kladivo je náradie. Ostatné sú hudobné nástroje.' },
  { v: 's', t: ['strom', 'tulipán', 'margaréta'], j: 'včela', x: 'Včela je živočích. Ostatné sú rastliny.' },
  { v: 's', t: ['ruža', 'tulipán', 'margaréta'], j: 'hríb', x: 'Hríb nie je rastlina, ale huba.' },
  { v: 's', t: ['včela', 'mucha', 'motýľ'], j: 'pavúk', x: 'Pavúk nie je hmyz. Má osem nôh, hmyz má šesť.' },
  { v: 's', t: ['lev', 'vlk', 'tiger'], j: 'krava', x: 'Krava sa pasie na tráve. Ostatné lovia mäso.' },
  { v: 's', t: ['krava', 'ovca', 'kôň'], j: 'vlk', x: 'Vlk je mäsožravec. Ostatné sa pasú na tráve.' },
  { v: 's', t: ['jašterica', 'had', 'korytnačka'], j: 'žaba', x: 'Žaba je obojživelník. Ostatné sú plazy.' },
  { v: 's', t: ['lietadlo', 'vrtuľník', 'raketa'], j: 'auto', x: 'Auto nelieta. Ostatné lietajú.' },
  { v: 's', t: ['loď', 'ponorka', 'čln'], j: 'vlak', x: 'Vlak nejazdí po vode.' },
  { v: 's', t: ['dážď', 'sneh', 'krúpy'], j: 'slnko', x: 'Slnko nie je zrážka. Zrážky padajú z oblakov.' },
  { v: 's', t: ['borovica', 'smrek', 'jedľa'], j: 'dub', x: 'Dub je listnatý strom. Ostatné sú ihličnaté.' },
  { v: 's', t: ['ťava', 'kaktus', 'škorpión'], j: 'tučniak', x: 'Tučniak žije v chlade. Ostatné žijú v púšti.' },
  { v: 's', t: ['pero', 'ceruzka', 'fixka'], j: 'nožnice', x: 'Nožnice nekreslia, strihajú.' },
  { v: 's', t: ['vlak', 'električka', 'metro'], j: 'autobus', x: 'Autobus nejazdí po koľajniciach.' },
  { v: 's', t: ['mlieko', 'syr', 'maslo'], j: 'chlieb', x: 'Chlieb sa nerobí z mlieka. Ostatné áno.' },
  { v: 's', t: ['mačka', 'tiger', 'lev'], j: 'vlk', x: 'Vlk patrí k psovitým šelmám. Ostatné sú mačkovité.' },
  { v: 's', t: ['tučniak', 'sova', 'orol'], j: 'netopier', x: 'Netopier je cicavec. Ostatné sú vtáky.' },
  { v: 's', t: ['pes', 'kôň', 'mačka'], j: 'žaba', x: 'Žaba nie je cicavec. Cicavce kojia mláďatá mliekom.' },
];

/* ---------- Moja dedinka (5.1): kresby vecí ----------
   Každá vec je kreslená okolo bodu (0, 0) = stred spodku, šírka asi 50, tvary s farbami z paletových premenných, takže Mesačný režim
   ich prefarbí sám (nové premenné --dv-* sú v 60-dedinka-kresby.css, deň aj noc). Okná a lampy v noci svietia cez triedu .dv-noc.
   Obrys robí nadradená skupina (stroke var(--ink)), kresby samy farbu obrysu nenastavujú.
   dedinkaVec(kluc, o)  -> <g> na vloženie do scény: o = { x, y, s (mierka), zrkadlo, farby: {stena, strecha, dvere}, farba } (farby = mená palety, napr. 'coral')
   dedinkaSvg(kluc, o)  -> samostatné <svg> (obchod, batoh) so šírkou podľa veci
   Kľúč je 'chalupka' alebo s názvom skupiny 'dom.chalupka'; pri rovnakom názve vyhráva záhradná vec, nábytok je 'nab.lampa'. */
const dedinkaKresby = (() => {
const D = { ink: 'var(--ink)', paper: 'var(--bg)', card: 'var(--dv-karta)', sand: 'var(--sand)', drevoL: 'var(--dv-j-sand)', violet: 'var(--violet)', violetD: 'var(--violet-d)', violetL: 'var(--dv-j-violet)',
  sun: 'var(--sun)', sunD: 'var(--sun-d)', sunL: 'var(--dv-j-sun)', coral: 'var(--coral)', coralD: 'var(--coral-d)', coralL: 'var(--dv-j-coral)', teal: 'var(--teal)', tealD: 'var(--teal-d)', tealL: 'var(--dv-j-teal)',
  sky: 'var(--sky)', skyL: 'var(--dv-j-sky)', leaf: 'var(--leaf)', leafD: 'var(--leaf-d)', leafL: 'var(--dv-j-leaf)', wood: 'var(--dv-drevo)', woodD: 'var(--dv-drevo-d)', pink: 'var(--dv-ruzova)', white: 'var(--dv-biela)', stone: 'var(--dv-kamen)' };
const T = { ink: 'var(--ink)', leaf: 'var(--dv-lis)', leafD: 'var(--dv-lis-d)', leafL: 'var(--dv-lis-l)', stone: 'var(--dv-kamen)', okno: 'var(--dv-okno)', svetlo: 'var(--dv-svetlo)' };
const PALETA = { ink: 1, bg: 1, card: 1, sand: 1, violet: 1, 'violet-d': 1, 'violet-l': 1, sun: 1, 'sun-d': 1, 'sun-l': 1, coral: 1, 'coral-d': 1, 'coral-l': 1, teal: 1, 'teal-d': 1, 'teal-l': 1, sky: 1, 'sky-d': 1, 'sky-l': 1, leaf: 1, 'leaf-d': 1, 'leaf-l': 1 };
const ALIAS = { drevo: '--dv-drevo', 'drevo-d': '--dv-drevo-d', ruzova: '--dv-ruzova', kamen: '--dv-kamen', biela: '--dv-biela', sneh: '--dv-sneh', krem: '--dv-krem' };
/* 5.16: svetlé odtiene (…-l) a papier sa v mesačnom režime menia na tmavé, v kresbách by z tváre či karty ostala tma. Kresby majú preto
   vlastné --dv-j-* a --dv-karta (60-dedinka-kresby.css): vo dne tie isté, v noci len stlmené. */
const fc = n => n === 'card' ? D.card : n && PALETA[n] && /-l$/.test(n) ? `var(--dv-j-${n.slice(0, -2)})` : (n && PALETA[n]) ? `var(--${n})` : (n && ALIAS[n]) ? `var(${ALIAS[n]})` : undefined;
const odt = c => { const m = /^var\(--dv-j-([a-z]+)\)$/.exec(c || ''); return m ? [0, m[1], '-l'] : /^var\(--([a-z]+)(-[dl])?\)$/.exec(c || ''); };
/* tmavšia a svetlejšia verzia farby z palety (pre zvolenú farbu: tieň uší, ramená kresla, vzor koberca) */
const tm = (c, inak) => { const m = odt(c); return m ? (m[2] === '-d' ? c : m[2] === '-l' ? `var(--${m[1]})` : `var(--${m[1]}-d)`) : inak || c; };
const sv = (c, inak) => { const m = odt(c); return m ? (m[2] === '-l' ? c : `var(--dv-j-${m[1]})`) : inak || c; };
const DOM = {
};

/* ---------- stromy a kríky ---------- */
const listJ = (x, y, a, f) => `<path d="M0 3V.6l-3 .6.8-1.6-2-2 2 .1-.2-2 1.6 1L0 -5.4l.8 2.1 1.6-1-.2 2 2-.1-2 2 .8 1.6L0 .6z" fill="${f}" stroke-width=".9" transform="translate(${x} ${y}) rotate(${a})"/>`;
const STROM = {
  mudrost: (st = 4) => `<ellipse cy="-2" rx="44" ry="10.5" fill="${T.stone}"/><ellipse cy="-3" rx="37" ry="8" fill="${T.leaf}"/><path d="M-22 -3q3-3 7-3M8 -2q4-4 9-3" fill="none" stroke="${D.white}" stroke-width="1.5" opacity=".8"/><path d="M-6 0c2-10 2-24 0-34h12c-2 10-2 24 0 34z" fill="${D.woodD}"/><path d="M-30 -42c-8-18 8-34 22-30 6-10 26-8 30 4 12 4 12 22 2 26 0 10-14 16-24 10-8 6-26 4-30-10z" fill="${T.leaf}"/><path d="M-6 -30h12l-3 6h-6z" fill="${D.coral}"/>${[[-14, -50, D.coral], [10, -60, D.sun], [18, -42, D.violet], [-4, -66, D.coral], [-20, -36, D.sun]].slice(0, st + 1).map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')}`,
};

/* ---------- drobnosti ---------- */
const MALE = {
  kamen_cesta: (c, o = {}) => { const m = o.material || 'kamen';
    if (m === 'drevo') return [-17, 0, 17].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 ? -5 : -3.6}" rx="8" ry="4.4" fill="${D.woodD}"/><ellipse cx="${x}" cy="${i % 2 ? -6.4 : -5}" rx="8" ry="4" fill="${c || D.wood}" stroke-width="1.2"/><path d="M${x - 5} ${i % 2 ? -6.4 : -5}a5 2.4 0 1 1 5 2.4M${x - 2} ${i % 2 ? -6.4 : -5}a2 1 0 1 1 2 1" fill="none" stroke-width=".9" opacity=".45"/>`).join('');
    if (m === 'tehla') return `<path d="M-24 0l3-8h42l3 8z" fill="${D.sand}" stroke-width="1.6"/><path d="M-21.6 -1l1-2.8h9.4l-.6 2.8zM-10 -1l.4-2.8h9L-.6 -1zM1.4 -1L1 -3.8h9.4l.6 2.8zM12.6 -1l-.8-2.8h9l1 2.8zM-20 -4.8l.8-2.4h5.6l-.6 2.4zM-12.4 -4.8l.4-2.4h8.2v2.4zM-2 -4.8v-2.4h8.2l.4 2.4zM8.2 -4.8l-.4-2.4h8l.6 2.4z" fill="${c || D.coral}" stroke-width=".9"/>` + lesk('M-19 -3h5M-7.6 -3h5M3 -3h5M14 -3h4', .5, .9);
    const K = [[-18, -4.6, 7.4, 4.2, T.stone], [-1, -6, 8.6, 4.8, 'var(--dv-kamen-p)'], [16.4, -4.4, 7.4, 4, 'var(--dv-kamen-m)'], [-9, -1.6, 3.4, 2, 'var(--dv-kamen-m)'], [8, -1.4, 3.6, 2, T.stone]];
    return K.map(([x, y, a, b, f]) => `<path d="M${f1(x - a)} ${y}q${f1(a * .1)} ${f1(-b)} ${f1(a * .8)} ${f1(-b * .95)}q${f1(a * .9)} ${f1(-b * .2)} ${f1(a * 1.2)} ${f1(b * .8)}q0 ${f1(b * 1.2)} ${f1(-a * .9)} ${f1(b * 1.15)}q${f1(-a)} ${f1(b * .1)} ${f1(-a * 1.1)} ${f1(-b)}z" fill="${c || f}" stroke-width="${a > 5 ? 1.6 : 1.2}"/>`).join('') + tienP(K.slice(0, 3).map(([x, y, a, b]) => `M${f1(x - a * .5)} ${f1(y + b * .95)}q${f1(a)} ${f1(-b * .1)} ${f1(a * 1.4)} ${f1(-b * 1.1)}q0 ${f1(b * 1.2)}${f1(-a * .8)} ${f1(b * 1.15)}z`).join('')) + lesk('M-22 -6.4q1.6-1.8 4.6-1.8M-6 -8.2q1.6-1.8 5-1.8M12 -6q1.6-1.6 4.4-1.6', .85, 1.3); },
};

/* ---------- zvieratká ---------- */
const ZVER = {
  rybka: () => `<path d="M-10 -10c6-8 16-8 20 0-4 8-14 8-20 0zM-10 -10l-6-5v10z" fill="${D.coral}"/>`,
};

/* ---------- miesta hier ---------- */
const hviezda = (x, y, r, f = D.sun, sw = 1.4) => { let d = ''; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .46 : r, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}z" fill="${f}" stroke-width="${sw}"/>`; };
/* obláčiky na prechod medzi miestami: stred spodku v (0, 0), plochý spodok, farba --dv-oblak (v noci tmavšia) */
const OBL = {
  oblak1: () => `<path d="M-48 0c-12 0-16-16-6-20 0-12 14-16 22-8 4-10 22-12 28-2 10-6 22 2 20 12 10 2 12 18-2 18z" fill="var(--dv-oblak)"/><path d="M-40 -8c4-3 8-3 11 0M10 -10c3-3 7-3 10 0" fill="none" stroke-width="1.6" opacity=".35"/>`,
  oblak2: () => `<path d="M-30 0c-12 0-14-14-6-19-4-10 6-20 16-16 4-12 24-12 28 0 12-2 18 12 10 20 6 6 2 15-8 15z" fill="var(--dv-oblak)"/><path d="M-22 -14c3-4 8-5 12-3M6 -24c4-3 8-2 11 1" fill="none" stroke-width="1.6" opacity=".35"/>`,
  oblak3: () => `<path d="M-20 0c-10 0-12-12-4-15 0-9 10-13 16-7 6-6 18-2 18 8 8 1 9 14-1 14z" fill="var(--dv-oblak)"/><path d="M-12 -9c2-3 6-3 8-1" fill="none" stroke-width="1.6" opacity=".35"/>`,
};
const HRA = {
  ihrisko: () => `<rect x="-30" y="-8" width="30" height="8" rx="3" fill="${D.sand}"/><path d="M4 0V-34M18 0V-34" stroke-width="2.6"/><path d="M4 -24h14" stroke-width="2"/><path d="M4 -30h14v-8l-7-6-7 6z" fill="${D.coral}"/><path d="M18 -26c10 4 14 14 16 26" fill="none" stroke="${D.sun}" stroke-width="6"/><path d="M18 -26c10 4 14 14 16 26" fill="none" stroke-width="1.2"/><path d="M-22 -8l4-6 4 6" fill="${D.sky}"/>`,
  kaviaren: () => `<rect x="-26" y="-36" width="52" height="36" rx="2" fill="${D.card}"/><path d="M-30 -36h60l-4 10h-52z" fill="${D.coral}"/><path d="M-20 -36l-2 10M-8 -36v10M4 -36l1 10M16 -36l2 10" stroke="var(--dv-biela)" stroke-width="4"/><path d="M-30 -36h60l-4 10h-52z" fill="none"/>${okno(-20, -20, 16, 12)}${dvere(11, D.teal, 16)}<rect x="-10" y="-50" width="20" height="13" rx="3" fill="${D.sunL}"/><path d="M-5 -46h7v5a3.5 3.5 0 0 1-7 0zM2 -45h2a1.5 1.5 0 0 1 0 3h-2" fill="${D.card}" stroke-width="1.3"/>`,
  majak: () => `<path d="M-13 0l5-56h16l5 56z" fill="var(--dv-biela)"/><path d="M-11.3 -18h22.6l-1.1-12h-20.4zM-9.4 -42h18.8l-.8-8H-8.6z" fill="${D.coral}"/><rect x="-9" y="-68" width="18" height="12" rx="2" fill="${T.svetlo}"/><path d="M-12 -68h24l-12-9z" fill="${D.violetD}"/>${dvere(0, D.violetD, 12)}` + `<path d="M9 -62l26-8v14z" fill="${D.sunL}" class="dv-noc" opacity=".5" stroke="none"/>`,
  hvezdaren: () => `<rect x="-22" y="-28" width="44" height="28" rx="2" fill="${D.card}"/><path d="M-24 -28a24 24 0 0 1 48 0z" fill="${D.violetL}"/><path d="M-4 -50h8v22h-8z" fill="${D.violetD}"/><path d="M2 -46l16-14 4 4-16 12z" fill="${D.ink}"/>${dvere(0, D.violetD, 15)}`,
  kniznica: () => `<rect x="-26" y="-40" width="52" height="40" rx="2" fill="${D.tealL}"/><path d="M-32 -38L0 -60 32 -38z" fill="${D.teal}"/>${okno(-20, -30, 12, 14)}${okno(8, -30, 12, 14)}${dvere(0, D.violetD)}<rect x="-9" y="-56" width="18" height="12" rx="2" fill="${D.card}"/><path d="M0 -54v8M0 -54c-3-1-6-1-7 0v8c1-1 4-1 7 0 3-1 6-1 7 0v-8c-1-1-4-1-7 0" fill="${D.sunL}" stroke-width="1.3"/>`,
  dielna: () => `<rect x="-26" y="-34" width="52" height="34" rx="2" fill="${D.sunL}"/><path d="M-30 -32L-30 -46H30L30 -32z" fill="${D.wood}"/>${okno(-20, -26, 14, 11)}<rect x="2" y="-24" width="18" height="24" fill="${D.woodD}"/><g transform="translate(0 -40)"><circle r="7" fill="${D.stone}"/><circle r="2.5" fill="${D.card}"/></g>`,
  altanok: () => `<path d="M-24 -34L0 -50 24 -34z" fill="${D.violet}"/><path d="M-20 0v-34M20 0v-34M-6 0v-34M6 0v-34" stroke-width="2.4"/><rect x="-24" y="-12" width="48" height="4" fill="${D.card}"/><path d="M-4 -44v-10l8-2v8" fill="none" stroke-width="1.8"/><circle cx="-6" cy="-44" r="2.4" fill="${D.ink}"/><circle cx="2" cy="-46" r="2.4" fill="${D.ink}"/>`,
  lesenie: () => `<rect x="-26" y="-44" width="52" height="44" fill="var(--dv-lesenie)" stroke-dasharray="5 4"/><path d="M-22 0v-48M22 0v-48M-26 -16h52M-26 -32h52M-22 -16L22 -32" stroke="${D.wood}" stroke-width="3"/><path d="M-22 0v-48M22 0v-48" stroke-width="1"/>`,
};

/* ---------- nábytok (vnútri domčeka) ---------- */
const NAB = {
};
/* ---------- 5.1 viz: spoločné ťahy. Svetlo zľava: tieň vpravo (SH), svetlá hrana vľavo (lesk), textúry slabou čiarou (cary). ---------- */
D.skyD = 'var(--sky-d)';
const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
const SH = 'fill="var(--ink)" opacity=".13" stroke="none"';
const tienP = d => `<path d="${d}" ${SH}/>`;
const lesk = (d, o = .7, w = 1.6) => `<path d="${d}" fill="none" stroke="var(--dv-biela)" stroke-width="${w}" opacity="${o}"/>`;
const cary = (d, o = .25, w = 1.1) => d ? `<path d="${d}" fill="none" stroke-width="${w}" opacity="${o}"/>` : '';
const txt = (x, y, s, t, f = D.ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Grandstander, sans-serif" font-weight="800" font-size="${s}" fill="${f}" stroke="none">${t}</text>`;
const pruhy = (x, y, w, h, k = 6, zvisle) => { let d = ''; if (!zvisle) for (let t = y + k; t < y + h - 1; t += k) d += `M${f1(x + 1)} ${f1(t)}h${f1(w - 2)}`; else for (let t = x + k; t < x + w - 1; t += k) d += `M${f1(t)} ${f1(y + 1)}v${f1(h - 2)}`; return d; };
const tehly = (x, y, w, h, kh = 5, kw = 9) => { let d = '', r = 0; for (let t = y + kh; t < y + h - .5; t += kh) d += `M${f1(x + .5)} ${f1(t)}h${f1(w - 1)}`; for (let t = y; t < y + h - 1; t += kh, r++) for (let s = x + (r % 2 ? kw / 2 : kw); s < x + w - 2; s += kw) d += `M${f1(s)} ${f1(t + .6)}v${f1(Math.min(kh, y + h - t) - 1.2)}`; return d; };
const omietka = (x, y, w, h) => `M${f1(x + w * .16)} ${f1(y + h * .3)}h3M${f1(x + w * .52)} ${f1(y + h * .6)}h4M${f1(x + w * .28)} ${f1(y + h * .82)}h2.5M${f1(x + w * .8)} ${f1(y + h * .22)}h2`;
/* stena so svetlou hranou vľavo a tieňom vpravo; tex: omietka, drevo (vodorovné dosky), doska (zvislé), kamen (tehly) */
/* 5.2 farby: steny nie sú bledé pastely z palety (vyzerali skoro biele), ale sýtejšie omietky Dedinky (--dv-st-*, deň aj noc v 60-dedinka-kresby.css) */
const stF = c => { const m = /^var\(--dv-j-(sun|sky|coral|teal|leaf|violet)\)$/.exec(c || ''); return m ? `var(--dv-st-${m[1]})` : c === D.card ? 'var(--dv-st-krem)' : c; };
const stena = (x, y, w, h, f, tex = 'omietka', rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f = stF(f)}"/>` + cary(tex === 'drevo' ? pruhy(x, y, w, h, 5.5) : tex === 'doska' ? pruhy(x, y, w, h, 6, 1) : tex === 'kamen' ? tehly(x, y, w, h) : omietka(x, y, w, h), tex === 'omietka' ? .32 : .22)
  + tienP(`M${f1(x + .8)} ${f1(y + .8)}h${f1(w - 1.6)}v${f1(h - 1.4)}h${f1(-w * .26)}V${f1(y + 5.4)}H${f1(x + .8)}z`) + lesk(`M${x + 2.6} ${y + h - 3}V${y + 7}`, .55);
const podmur = (x, w, h = 5) => `<rect x="${x}" y="${-h}" width="${w}" height="${h}" rx="1.5" fill="${T.stone}"/>` + cary(tehly(x, -h, w, h, h, 8), .3, 1) + `<rect x="${f1(x + w * .7)}" y="${-h + 1}" width="${f1(w * .3 - 1)}" height="${h - 1}" ${SH}/>`;
/* trojuholníková strecha so škridlou, tieňom vpravo, svetlou hranou vľavo a tmavšou podstrešnou doskou */
const strecha = (xl, xr, yb, xt, yt, f, skridla = true) => { let r = '', sv2 = '', rad = 0;
  if (skridla) for (let yy = yb - 5; yy > yt + 4.5; yy -= 5.5, rad++) { const t = (yy - yt) / (yb - yt), a = xt - (xt - xl) * t + 2.4, b = xt + (xr - xt) * t - 2.4, n = Math.max(1, Math.round((b - a) / 5)), s = (b - a) / n; r += `M${f1(a)} ${f1(yy)}` + `q${f1(s / 2)} 3 ${f1(s)} 0`.repeat(n);
    if (n > 2) for (let i = 1 + rad % 2; i < n * .72; i += 3) sv2 += `M${f1(a + i * s)} ${f1(yy)}q${f1(s / 2)} 3 ${f1(s)} 0v-3.6h${f1(-s)}z`; }
  return `<path d="M${xl} ${yb}L${xt} ${yt}L${xr} ${yb}z" fill="${f}"/>` + (sv2 ? `<path d="${sv2}" fill="var(--dv-biela)" opacity=".24" stroke="none"/>` : '') + cary(r, .34) + tienP(`M${xt} ${yt + 1.5}L${xr - 1.5} ${yb - .5}H${f1(xt + (xr - xt) * .3)}z`) + lesk(`M${xl + 4} ${yb - 2.6}L${xt - 1.4} ${yt + 4}`, .6) + `<rect x="${xl - 1}" y="${yb - 1.6}" width="${xr - xl + 2}" height="3.8" rx="1.6" fill="${tm(f, D.coralD)}" stroke-width="1.7"/>` + lesk(`M${xl + 1} ${f1(yb - .4)}h${f1((xr - xl) * .5)}`, .4, .9); };
/* okno so záclonkou, odleskom, parapetou; kv = truhlík s kvetmi; tvar podľa voľby okien */
let OKNO_TVAR = 'stvorec';
const okno = (x, y, w = 11, h = 11, kv) => { const T2 = OKNO_TVAR, cx = x + w / 2, cy = y + h / 2, hz = T2 === 'oblukove' ? y + w / 2 : y + .8;
  const sklo = T2 === 'okruhle' ? `<circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) / 2 + .5}" fill="${T.okno}"/>` : T2 === 'oblukove' ? `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${T.okno}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${T.okno}"/>`;
  const zav = T2 === 'okruhle' ? '' : `<path d="M${x + .8} ${f1(hz)}h${f1(w * .32)}c${f1(-w * .05)} ${f1(h * .3)} ${f1(-w * .18)} ${f1(h * .46)} ${f1(-w * .32)} ${f1(h * .52)}z" fill="var(--dv-biela)" stroke-width="1"/><path d="M${x + w - .8} ${f1(hz)}h${f1(-w * .32)}c${f1(w * .05)} ${f1(h * .3)} ${f1(w * .18)} ${f1(h * .46)} ${f1(w * .32)} ${f1(h * .52)}z" fill="var(--dv-biela)" stroke-width="1"/>`;
  const kriz = T2 === 'oblukove' ? `<path d="M${cx} ${y}v${h}" stroke-width="1.5"/>` : `<path d="M${cx} ${y}v${h}M${x} ${cy}h${w}" stroke-width="1.5"/>`;
  const truh = kv ? `<rect x="${x - .5}" y="${f1(y + h - 3.2)}" width="${w + 1}" height="3.6" rx="1" fill="${D.wood}" stroke-width="1.1"/>` + [[x + 2, D.coral], [cx, D.pink], [x + w - 2, D.sun]].map(([a, f]) => `<circle cx="${f1(a)}" cy="${f1(y + h - 4.2)}" r="1.7" fill="${f}" stroke-width=".9"/>`).join('') : '';
  return sklo + zav + lesk(`M${f1(x + w * .6)} ${f1(y + h * .78)}l${f1(w * .22)} ${f1(-h * .24)}`, .9, 1.2) + kriz + `<rect x="${x - 1.5}" y="${f1(y + h - .3)}" width="${w + 3}" height="2.6" rx="1" fill="${D.woodD}" stroke-width="1.1"/>` + truh
    + `<rect class="dv-noc" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="6" fill="${T.svetlo}" opacity=".2" stroke="none"/>`; };
/* 5.2 farby: okenice po bokoch okna (dosky so štrbinami), farba ladí s dverami */
const okenice = (x, y, w, h, c) => [x - 4.4, x + w + .9].map(a => `<rect x="${f1(a)}" y="${f1(y - .5)}" width="3.5" height="${f1(h + 1)}" rx=".8" fill="${c}" stroke-width="1.1"/>` + cary(`M${f1(a + .7)} ${f1(y + h * .25)}h2.1M${f1(a + .7)} ${f1(y + h * .5)}h2.1M${f1(a + .7)} ${f1(y + h * .75)}h2.1`, .4, .9)).join("");
const dvere = (x = 0, c = D.violetD, h = 18) => `<rect x="${x - 8}" y="-1.8" width="16" height="2.8" rx="1.2" fill="${T.stone}" stroke-width="1.1"/><path d="M${x - 6} 0V${-h + 6}a6 6 0 0 1 12 0V0z" fill="${c}" stroke-width="1.8"/>` + cary(`M${x - 2} -1.5V${-h + 2.5}M${x + 2} -1.5V${-h + 2.5}`, .3, 1) + tienP(`M${x + 2.5} 0V${-h + .6}a6 6 0 0 1 3.5 5.4V0z`)
  + (h > 12 ? `<circle cx="${x}" cy="${f1(-h + 5.6)}" r="2.1" fill="${T.svetlo}" stroke-width=".9"/>` : '') + lesk(`M${x - 4.3} -3V${f1(-h + 6)}`, .4, 1) + `<circle cx="${x + 3.4}" cy="${f1(-h * .38)}" r="1.2" fill="${D.sun}" stroke-width=".8"/>`;
const komin = (x, y, w, h, c = D.coralD) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>` + cary(`M${x} ${y + 6}h${w}M${x} ${y + 12}h${w}M${f1(x + w / 2)} ${y + 1}v5M${f1(x + w * .3)} ${y + 6}v6M${f1(x + w * .72)} ${y + 12}v5`, .35, 1) + `<rect x="${f1(x + w * .62)}" y="${y + 1}" width="${f1(w * .38)}" height="${h - 1}" ${SH}/><rect x="${x - 1.5}" y="${y - 3}" width="${w + 3}" height="4" rx="1.5" fill="${D.coral}"/>`;
/* dym: tri obláčiky vychádzajú z komína (x, y), stúpajú, zväčšujú sa, unášajú doprava a miznú (60-dedinka-kresby.css); bez pohybu stoja nad sebou */
const dym = (x, y) => `<g class="dv-dym">${[0, 1, 2].map(i => `<circle class="dv-dym${i}" cx="${x}" cy="${y}" r="3.4" fill="${D.white}" stroke-width="1.2" opacity=".9"/>`).join('')}</g>`;
const kvet5 = (x, y, r, f, st = D.sun) => { let d = ''; for (let i = 0; i <= 5; i++) { const a = (i * 72 - 126) * Math.PI / 180, px = f1(x + r * .62 * Math.cos(a)), py = f1(y + r * .62 * Math.sin(a)); d += i ? `A${f1(r * .5)} ${f1(r * .5)} 0 1 1 ${px} ${py}` : `M${px} ${py}`; } return `<path d="${d}z" fill="${f}" stroke-width="${f1(Math.min(1.3, .55 + r * .14))}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * .36)}" fill="${st}" stroke-width=".8"/>`; };
const kvietky = xs => xs.map(([x, f]) => `<path d="M${x} 0v-7" stroke="${T.leafD}" stroke-width="1.6"/><path d="M${x} -3q-3-1-4-4q3 0 4 3z" fill="${T.leaf}" stroke-width="1"/>${kvet5(x, -9, 3.2, f)}`).join('');
const oko = (x, y, r = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${D.ink}" stroke="none"/><circle cx="${f1(x + r * .35)}" cy="${f1(y - r * .4)}" r="${f1(r * .42)}" fill="var(--dv-biela)" stroke="none"/>`;
const licko = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="1.2" fill="${D.pink}" stroke="none" opacity=".85"/>`;
const jablko = (x, y, r = 3.4, f = D.coral) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="1.2"/><path d="M${x} ${f1(y - r)}l.8 -2" stroke-width="1"/><circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .35)}" r="${f1(r * .28)}" fill="var(--dv-biela)" stroke="none" opacity=".85"/>`;

/* ---------- domčeky ---------- */
Object.assign(DOM, {
  chalupka: (c = {}) => { const k = c.komin || 'maly', st = c.stena || D.sunL, sr = c.strecha || D.coral, tr = 'M-22.5 -34V-5M22.5 -34V-5M-22 -17.4l6 0M22 -17.4l-6 0M-22 -9l7.5-7M22 -9l-7.5-7';
    return (k === 'ziadny' ? '' : k === 'siroky' ? komin(8, -66, 14, 26) : komin(11, -66, 8, 26)) + stena(-24, -38, 48, 38, st) + `<path d="${tr}" stroke-width="3.8"/><path d="${tr}" stroke="${D.wood}" stroke-width="2"/>` + podmur(-25, 50) + strecha(-31, 31, -35, 0, -64, sr)
      + `<circle class="dv-noc" cy="-47" r="9" fill="${T.svetlo}" opacity=".22" stroke="none"/><circle cy="-47" r="5.4" fill="var(--dv-biela)" stroke-width="1.4"/><circle cy="-47" r="3.5" fill="${T.okno}" stroke-width="1.1"/><path d="M0 -50.4v7M-3.5 -47h7" stroke-width=".9"/>` + okno(-20.5, -30, 12, 11, 1) + okno(8.5, -30, 12, 11, 1)
      + dvere(0, c.dvere, 20) + `<path d="M-9.4 -20.4Q0 -29 9.4 -20.4l-1.4 2.6Q0 -24-8 -17.8z" fill="${tm(sr, D.coralD)}" stroke-width="1.4"/>` + kvietky([[-19, D.coral], [-13.5, D.sun], [13.5, D.pink], [19, D.coral]]) + (k === 'ziadny' ? '' : dym(15, -72)); },
  vezicka: (c = {}) => { const st = c.stena || D.skyL, sr = c.strecha || D.violet;
    return `<path d="M0 -94v-9" stroke-width="1.8"/><path d="M0 -103.4q4-1.6 6 0t5 0l-2 3 2 3q-3 1.4-5 0t-6 0z" fill="${D.coral}" stroke-width="1.2"/>` + stena(-14, -56, 28, 56, st, 'kamen') + `<path d="M-14 -12h6v-4.4h-6zM-14 -30h5v-4.4h-5zM14 -21h-6v-4.4h6zM14 -8h-5v-4.4h5z" fill="${T.stone}" stroke-width="1"/>`
      + `<path d="M-14 -44.6L-17.6 -50V-61h35.2v11L14 -44.6z" fill="${stF(st)}" stroke-width="1.8"/>` + tienP('M8 -60.4h8.8V-50L13.4 -45.2H8zM-16.8 -60.4h33v4h-33z') + cary('M-16 -50h32', .4) + podmur(-15.5, 31, 5) + strecha(-22, 22, -59, 0, -94, sr) + `<circle cy="-94.5" r="2.5" fill="${D.sun}" stroke-width="1.2"/>`
      + `<circle class="dv-noc" cy="-52" r="8" fill="${T.svetlo}" opacity=".25" stroke="none"/><path d="M-11.6 -48.4v-3.4a2.4 2.4 0 0 1 4.8 0v3.4zM-2.4 -48.4v-3.4a2.4 2.4 0 0 1 4.8 0v3.4zM6.8 -48.4v-3.4a2.4 2.4 0 0 1 4.8 0v3.4z" fill="${T.okno}" stroke-width="1.3"/><path d="M0 -72.6a3.6 3.6 0 0 1 3.6 3.6v3.6h-7.2v-3.6a3.6 3.6 0 0 1 3.6-3.6z" fill="${T.okno}" stroke-width="1.4"/>`
      + okno(-5.5, -36, 11, 11, 1) + dvere(0, c.dvere || D.coralD, 17)
      + `<path d="M-13 -1c-5-6 1-11-2-17s2-9-1-15 1-6 0-9" fill="none" stroke="${T.leafD}" stroke-width="1.5"/><path d="M-15.6 -6q-4.4-1-4-5 4.4.4 4 5zM-13.6 -12q4 0 4.6-4-4.6-.2-4.6 4zM-15 -18q-4.6-.4-4.6-4.4 4.6 0 4.6 4.4zM-13.6 -23q4-.4 4.2-4.2-4.4 0-4.2 4.2zM-15.4 -31q-4 0-4.2-4 4.4-.2 4.2 4zM-14 -38q3.6-.6 3.6-4-3.8.2-3.6 4z" fill="${T.leaf}" stroke-width="1"/>` + kvet5(-17.6, -14.4, 2, D.pink) + kvet5(-12, -29.6, 2, D.pink) + kvietky([[12, D.sun]]); },
  hrib: (c = {}) => { const sr = c.strecha || D.coral;
    return `<path d="M-18 0c1.6-9 2.4-17 2-27h32c-.4 10 .4 18 2 27z" fill="${stF(c.stena || D.card)}"/>` + tienP('M9 -26h6.4c-.4 9 .4 17 2 25.4H11.6C10 -9 9 -17 9 -26zM-15.6 -26h31v5.4q-15.5 4-31 0z') + lesk('M-14.6 -4c.8-5 1.4-10 1.4-15', .6) + cary('M-13 -9h2.4M13 -4h2.4M4 -4.6h2.4', .35)
      + okno(4.4, -18, 7.6, 7.6, 1) + dvere(-4, c.dvere || D.teal, 16) + `<path d="M-13.4 -1.5v-8" stroke="${D.woodD}" stroke-width="1.6"/><rect x="-15.4" y="-14" width="4" height="4.6" rx="1" fill="${T.svetlo}" stroke-width="1.1"/>`
      + `<path d="M-29 -25.5q29 10 58 0q-29 -7-58 0z" fill="${D.sand}" stroke-width="1.6"/>` + cary('M-20 -23.4l3 2M-11 -22.6l1.6 2.4M0 -22.4v2.6M11 -22.6l-1.6 2.4M20 -23.4l-3 2', .4, 1)
      + `<path d="M9 -52v-7h6v10z" fill="${D.wood}" stroke-width="1.6"/><path d="M7.6 -61h8.8v3H7.6z" fill="${D.woodD}" stroke-width="1.3"/>` + `<path d="M-31 -27C-31 -46 -17 -58 0 -58S31 -46 31 -27c0 2.4-1.6 3-4 2.4-17-4.6-37-4.6-54 0-2.4.6-4 0-4-2.4z" fill="${sr}"/>` + tienP('M13 -56C24 -51 30.2 -41 30.2 -27c0 2-1.4 2.4-3.4 1.8-4-1-8-1.8-12-2.2C21 -36 20 -48 13 -56z')
      + [[-14, -41, 5, 4.6], [5, -50, 4.4, 3.4], [17, -37, 4, 4.6], [1, -35.4, 3, 2.6], [-24.4, -31.4, 2.6, 3.2], [-9, -53, 2.4, 1.6]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="var(--dv-biela)" stroke-width="1.2"/>`).join('') + tienP('M-13 -36.6q4 0 3.6-5 1.8 4.6-3.6 5zM18 -33q3 0 2.6-4.6 1.6 4.4-2.6 4.6z') + lesk('M-26 -37c2.4-8 8-13.4 14-16', .6, 2)
      + `<path d="M19 0v-5" stroke="var(--dv-krem)" stroke-width="2.4"/><path d="M14.6 -4.6a4.6 4.6 0 0 1 9.2 0z" fill="${D.sun}" stroke-width="1.2"/>`; },
  stodola: (c = {}) => { const st = c.stena || D.coral, sr = c.strecha || D.coralD, dv = c.dvere || D.card, H = x => { const a = Math.abs(x); return f1(a > 18 ? -27 - (27 - a) * 15 / 9 : -42 - (18 - a) * 7 / 18); };
    const S = 'M-31.5 -22.5L-20 -43 0 -51.5 20 -43 31.5 -22.5';
    return `<path d="M-27 0V-27L-18 -42 0 -49 18 -42 27 -27V0z" fill="${st}"/>` + cary([-22, -17, -11, -5, 5, 11, 17, 22].map(x => `M${x} -1V${+H(x) + 2}`).join(''), .26) + tienP('M27 -27V-.6H19V-24L13 -36 0 -42.4-13 -36-20.4 -23-26.2 -20V-27L-18 -42 0 -49 18 -42z')
      + `<path d="M-27 -3.6h54V0h-54z" fill="${T.stone}" stroke-width="1.3"/>`
      + `<path d="M-7 -28v-7a7 6 0 0 1 14 0v7z" fill="${D.woodD}" stroke-width="1.6"/><path d="M-6.2 -28.6c.6-4 2.6-4.4 3.6-4 1-2 4-2 5 0 1.6-.4 3.4.6 3.8 4z" fill="${D.sun}" stroke-width="1"/><path d="M-8.6 -29h17.2v2.6H-8.6z" fill="${dv}" stroke-width="1.2"/>`
      + `<path d="M-13 0V-24h26V0z" fill="${dv}" stroke-width="1.8"/><path d="M-10.8 -2V-10.8h8.6V-2zM2.2 -2V-10.8h8.6V-2zM-10.8 -13.2V-21.8h8.6v8.6zM2.2 -13.2V-21.8h8.6v8.6z" fill="${st}" stroke-width="1"/><path d="M-10.8 -2l8.6-8.8M10.8 -2l-8.6-8.8M-10.8 -21.8l8.6 8.6M10.8 -21.8l-8.6 8.6" stroke-width="3"/><path d="M-10.8 -2l8.6-8.8M10.8 -2l-8.6-8.8M-10.8 -21.8l8.6 8.6M10.8 -21.8l-8.6 8.6" stroke="${dv}" stroke-width="1.5"/><path d="M0 -24V0M-1.6 -11.4v-2.2M1.6 -11.4v-2.2" stroke-width="1.4"/>` + tienP('M7 -23.2h5.2V-.6H7z')
      + [-23.6, 16.6].map(x => `<rect x="${x}" y="-20" width="7" height="8" rx="1" fill="${T.okno}" stroke-width="1.5"/><path d="M${x + 3.5} -20v8M${x} -16h7" stroke-width="1"/><path d="M${x - 1} -12.4h9v2h-9z" fill="${dv}" stroke-width="1"/>`).join('')
      + `<path d="${S}" fill="none" stroke-width="7.4"/><path d="${S}" fill="none" stroke="${sr}" stroke-width="4.2"/>` + lesk('M-30.6 -23.4L-19.6 -43.2-1 -51.2', .5, 1.2)
      + `<path d="M0 -26.4q3 0 3 3h-6q0-3 3-3z" fill="${D.sunD}" stroke-width="1"/><circle class="dv-noc" cy="-21" r="9" fill="${T.svetlo}" opacity=".25" stroke="none"/>`
      + `<path d="M18 0v-8.6q6-2 12 0V0z" fill="${D.sun}" stroke-width="1.5"/>` + `<path d="M18.6 -5.8h10.8M18.6 -2.8h10.8" stroke="${D.coralD}" stroke-width="1.1"/>` + cary('M21 -7.4l1.4 1M25 -8l1.4 1.4M22 -1.4l1.6-.8M26.4 -4.4l1.4.6', .5, .9) + `<path d="M-30 0v-6.6h1.6l.6-2h3.4l.6 2h1.6V0z" fill="${T.stone}" stroke-width="1.2"/>` + lesk('M-28.4 -1.6v-3.6', .8, 1); },
  mlyn: (c = {}) => { const st = c.stena || D.card, sr = c.strecha || D.teal;
    return `<path d="M-16 0l5-54h22l5 54z" fill="${stF(st)}"/><path d="M-15 -9h6v-4.6h-5.6zM7 -4h7l-.4-4.6H7zM-12 -36h6v-4.6h-5.6zM5 -44h6l-.4-4.6H5zM-13 -26.4" fill="${T.stone}" stroke-width="1"/>` + cary('M-6 -17h4M4 -14h4M-3 -45h4M5 -33h3.6M-9 -3.6h3', .35) + tienP('M4.6 -53.4H10.4l4.8 52.8H7.6zM-10.6 -53.4h21l.4 4.6q-11 3.6-21.8 0z') + lesk('M-13 -3l4.2-46', .6)
      + `<path d="M-14 -52C-14 -66 -7 -72 0 -74 7 -72 14 -66 14 -52z" fill="${sr}"/>` + cary('M-13 -57q3 2.6 6.5 0t6.5 0 6.5 0 6.5 0M-11 -63q2.8 2.4 5.5 0t5.5 0 5.5 0 5.5 0M-7 -69q1.8 2 3.5 0t3.5 0 3.5 0', .4) + tienP('M3 -73C9 -70 13.2 -64 13.2 -53H6C8 -61 7 -68 3 -73z') + `<rect x="-15.6" y="-54" width="31.2" height="3.8" rx="1.6" fill="${tm(sr, D.tealD)}" stroke-width="1.6"/><circle cy="-75.5" r="2.2" fill="${D.sun}" stroke-width="1.2"/>`
      + okno(-4.5, -40, 9, 9, 1) + `<path d="M-15 -22h30M-15 -26.4h30M-13.6 -22v-4.4M-7 -22v-4.4M0 -22v-4.4M7 -22v-4.4M13.6 -22v-4.4" stroke-width="3"/><path d="M-15 -26.4h30M-13.6 -22v-4.4M-7 -22v-4.4M0 -22v-4.4M7 -22v-4.4M13.6 -22v-4.4" stroke="${D.wood}" stroke-width="1.3"/><path d="M-16.6 -22.6h33.2v2.8h-33.2z" fill="${D.wood}" stroke-width="1.3"/>` + dvere(0, D.woodD, 16)
      + `<path d="M11 0c-1.6-3-1.4-6 .6-7.4l-1-2q3 1 6 0l-1 2C17.6 -6 18 -3 16.6 0z" fill="var(--dv-krem)" stroke-width="1.3"/><path d="M10.6 -7.4h5.4" stroke="${D.coral}" stroke-width="1.2"/>`
      + `<g transform="translate(0 -56)"><g class="vrtula">${[0, 90, 180, 270].map((a, i) => `<g transform="rotate(${a + 20})"><path d="M0 -4V-40" stroke-width="3.4"/><path d="M0 -4V-39.6" stroke="${D.wood}" stroke-width="1.4"/><path d="M1.4 -38.5q5-1.5 9.6 0v29.5q-5-1.5-9.6 0z" fill="var(--dv-biela)" stroke-width="1.5"/><path d="M1.9 -38.3q4.6-1.3 8.7 0v7q-4.6-1.3-8.7 0zM1.9 -24q4.6-1.3 8.7 0v7q-4.6-1.3-8.7 0z" fill="${i % 2 ? D.sun : D.coral}" stroke="none"/>${cary('M1.6 -31h9M1.6 -24h9M1.6 -17h9M6 -39v29.6', .45, .9)}</g>`).join('')}</g><circle r="4.4" fill="${D.sun}" stroke-width="1.7"/><circle r="1.6" fill="${D.woodD}" stroke="none"/></g>`; },
  iglu: () => `<path d="M20 -18V-38" stroke-width="1.6"/><path d="M20 -38q4-2.6 7 0t6-.6v7.4q-3 1.6-6 .6t-7 0z" fill="${D.coral}" stroke-width="1.3"/><path d="M-30 0C-30 -19 -17 -30.5 0 -30.5S30 -19 30 0z" fill="var(--dv-sneh)"/>`
    + `<path d="M-28.8 -7.2h9.6V-.6h-10.2zM-16 -13.8h9v-6.8h-12.2l-2.2 0q-2.6 3-4 6.8zM-6 -27h9v6.4h-11zM15.6 -20.6h5.6q3.6 3.6 5.2 6.8h-10.8zM18.6 -7.2h10.2q.6 3 .6 6.6H18.6zM8 -27h4.6q4 2 6.4 5.4H8z" fill="${D.skyL}" stroke="none" opacity=".85"/>`
    + cary('M-28.8 -7h57.6M-25.6 -13.8h51.2M-19.6 -20.6h39.2M-11.6 -27h23.2M-19.2 -7V0M-16 -13.8v6.8M18.6 -7V0M15.6 -13.8v6.8M-7 -20.6v6.8M7 -20.6v6.8M-21.4 -20.4M-14 -27l-.6 6.4M3 -27v6.4M13.6 -26.4l1 5.8M-24.6 -13.8v6.8M24.6 -13.8v6.8', .4, 1.1) + tienP('M11 -28.2C22 -24 29.2 -14 29.3 -.6H19C20 -12 17 -22 11 -28.2z') + lesk('M-25 -10c2-7.6 7-13 13.6-15.6', .95, 2.2)
    + `<path d="M-14 0v-7a14 13 0 0 1 28 0v7z" fill="var(--dv-sneh)"/>` + `<path d="M-13 -9l4.6 1.4M-9.6 -15.6l3.2 3.6M0 -19.2v4.6M9.6 -15.6l-3.2 3.6M13 -9l-4.6 1.4" stroke-width="1.1" opacity=".45"/><path d="M-8.6 0v-5.6a8.6 8.6 0 0 1 17.2 0V0z" fill="${D.skyD}" stroke-width="1.8"/><path d="M-6 0c0-5 2.4-8 6-8s6 3 6 8z" fill="${D.sunL}" opacity=".55" stroke="none"/><path d="M-6.4 0q6.4-4 12.8 0z" fill="${D.coral}" stroke-width="1.1"/><circle class="dv-noc" cy="-5" r="10" fill="${T.svetlo}" opacity=".4" stroke="none"/>` + tienP('M7 -18.6Q14 -15 13.2 -.6H10Q11 -12 7 -18.6z')
    + `<path d="M-33 1q0-5 5-5 3-3.6 7-.6 4.6 0 5 5.6zM14.4 1q.6-4 4.6-4 3-2.6 6 0 5-.6 5.6 4z" fill="var(--dv-sneh)" stroke-width="1.6"/>` + lesk('M-29.6 -1.4q1-1.4 2.6-1.4M18 -.8q1-1 2.4-1', .9, 1.2),
  stan: (c = {}) => { const st = c.stena || D.sun, dv = c.dvere || D.coral, sl = sv(st, D.sunL);
    return `<path d="M-19 -17L-35 0M19 -17L35 0" stroke-width="1.1"/><path d="M-37 1.4l2-6M37 1.4l-2-6" stroke-width="3.8"/><path d="M-37 1.4l2-6M37 1.4l-2-6" stroke="${D.wood}" stroke-width="1.8"/><path d="M0 -42v-10" stroke-width="1.8"/><path d="M0 -52.4q4-1.6 6.5 0t5.5 0l-2 3 2 3q-3 1.6-5.5 0t-6.5 0z" fill="${dv}" stroke-width="1.2"/>`
      + `<path d="M-30 0Q-12 -16 0 -43 12 -16 30 0z" fill="${st}"/><path d="M-22.5 0Q-9 -17 0 -43-4 -18-15 0zM22.5 0Q9 -17 0 -43 4 -18 15 0z" fill="${sl}" stroke="none"/>` + cary('M-22.5 0Q-9 -17 0 -43-4 -18-15 0M22.5 0Q9 -17 0 -43 4 -18 15 0', .3, 1) + tienP('M0 -43Q12 -16 29 -.6H15Q4 -18 0 -43z')
      + `<path d="M-9.5 0Q-2 -14 0 -31 2 -14 9.5 0z" fill="${D.violetD}" stroke-width="1.5"/><path class="dv-den" d="M-6 0q6-5 12 0z" fill="${D.sky}" stroke-width="1"/><circle class="dv-noc" cy="-7" r="9" fill="${T.svetlo}" opacity=".5" stroke="none"/><path d="M0 -34Q-3 -14-13.5 0H-7q1-5-.6-8.6Q-1.6 -18 0 -34zM0 -34Q3 -14 13.5 0H7q-1-5 .6-8.6Q1.6 -18 0 -34z" fill="${dv}" stroke-width="1.6"/><path d="M-9 -8.6q2 1.4 3-.8M9 -8.6q-2 1.4-3-.8" stroke="${D.sun}" stroke-width="2"/>`
      + `<path d="M-30 0Q-26.5 -3 -23.6 -6.2L-19 -1.8-16.8 0zM30 0Q26.5 -3 23.6 -6.2L19 -1.8 16.8 0z" fill="${dv}" stroke-width="1.3"/><path d="M-14 -13.6l3.6-1.6 1.8 3.6-3.8 1.8z" fill="${D.teal}" stroke-width="1"/>` + cary('M-13 -11.6l1.4-.6', .8, .8) + lesk('M-24 -6Q-10 -19-3 -35', .6); },
  zamocek: (c = {}) => { const st = c.stena || D.card, ts = c.stena || D.violetL, sr = c.strecha || D.violet, sr2 = sr === D.coral ? D.violet : D.coral, zub = (x, w, n, y, f) => { const s = w / (2 * n - 1); let d = `M${x} ${y}v-6`; for (let i = 0; i < n; i++) d += `h${f1(s)}` + (i < n - 1 ? `v3h${f1(s)}v-3` : ''); return `<path d="${d}v6z" fill="${stF(f)}" stroke-width="1.7"/>`; };
    return stena(-11, -68, 22, 40, st, 'kamen') + strecha(-15, 15, -66, 0, -86, sr2) + `<path d="M0 -86v-6" stroke-width="1.6"/><path d="M0 -93q4-1.4 6 0t4 0v5q-2 1.4-4 0t-6 0z" fill="${D.sun}" stroke-width="1.1"/><path d="M-3.6 -50v-6a3.6 3.6 0 0 1 7.2 0v6z" fill="${T.okno}" stroke-width="1.4"/><path d="M-5 -50.4h10v2h-10z" fill="${T.stone}" stroke-width="1"/>`
      + stena(-24, -38, 48, 38, st, 'kamen') + zub(-23, 46, 6, -38, st) + `<path d="M-23 -38.4h46v2.6h-46z" fill="${T.stone}" stroke-width="1.2"/>`
      + [-31, 31].map(x => stena(x - 9, -56, 18, 56, ts, 'kamen') + `<path d="M${x - 9} -49L${x - 11.5} -53v-7h23v7L${x + 9} -49z" fill="${stF(ts)}" stroke-width="1.7"/>` + tienP(`M${x + 4} -59.4h6.8v6.2L${x + 8.4} -49.6H${x + 4}z`) + strecha(x - 13.5, x + 13.5, -59, x, -84, sr) + `<path d="M${x} -84v-7" stroke-width="1.6"/><path d="M${x} -92l8 2.7-8 2.7z" fill="${D.coral}" stroke-width="1.1"/>` + okno(x - 4, -44, 8, 9.5, 1) + `<path d="M${x - 1.6} -22v-5a1.6 1.6 0 0 1 3.2 0v5z" fill="${T.okno}" stroke-width="1.2"/>` + podmur(x - 10, 20, 4)).join('')
      + `<path d="M-12 -2V-15a12 12 0 0 1 24 0V-2z" fill="${T.stone}" stroke-width="1.6"/>` + cary('M-12 -9h3M9 -9h3M-10.4 -20.6l2.6 1.6M10.4 -20.6l-2.6 1.6M-4.6 -26l1 2.8M4.6 -26l-1 2.8', .5) + `<path d="M-9 0v-15a9 9 0 0 1 18 0V0z" fill="${c.dvere || D.woodD}" stroke-width="1.7"/>` + cary('M-4.5 0v-22.5M0 0v-24M4.5 0v-22.5', .5, 1.1) + `<path d="M-8.6 -6h5M-8.6 -14h5M8.6 -6h-5M8.6 -14h-5" stroke-width="2"/><path d="M-1.8 -9h.1M1.8 -9h.1" stroke="${D.sun}" stroke-width="2.4"/>` + tienP('M4 -23a9 9 0 0 1 4.2 8V-.6H4z')
      + `<rect x="-12" y="-1.8" width="24" height="2.8" rx="1" fill="${T.stone}" stroke-width="1.1"/><path d="M-20.4 -35v13l3.4-2.6 3.4 2.6v-13z" fill="${D.coral}" stroke-width="1.2"/><path d="M13.6 -35v13l3.4-2.6 3.4 2.6v-13z" fill="${D.teal}" stroke-width="1.2"/>` + hviezda(-17, -30.4, 2.4, D.sun, .8) + hviezda(17, -30.4, 2.4, D.sun, .8) + kvietky([[-17, D.pink], [17, D.sun]]); },
  domov: (c = {}) => { const k = c.komin || 'maly', st = c.stena || D.sunL, sr = c.strecha || D.coral;
    return (k === 'ziadny' ? '' : komin(19, -100, 11, 32)) + stena(-46, -66, 24, 66, st) + podmur(-46, 24, 6) + strecha(-51, -17, -64, -34, -98, D.violet) + `<circle cx="-34" cy="-98" r="2.5" fill="${D.sun}" stroke-width="1.2"/>` + okno(-43.8, -55, 7, 10) + okno(-43.8, -33, 7, 10)
      + stena(-34, -56, 68, 56, st) + podmur(-34, 68, 6) + strecha(-42, 42, -52, 0, -90, sr)
      + `<circle class="dv-noc" cy="-66" r="11" fill="${T.svetlo}" opacity=".22" stroke="none"/><circle cy="-66" r="6.5" fill="${T.okno}" stroke-width="2"/><path d="M0 -72.5v13M-6.5 -66h13" stroke-width="1.4"/>` + lesk('M-3.6 -68.4a4 4 0 0 1 2.8-2.4', .9, 1.3)
      + okenice(-28, -42, 12, 12, c.dvere || D.teal) + okenice(16, -42, 12, 12, c.dvere || D.teal) + okno(-28, -42, 12, 12, 1) + okno(16, -42, 12, 12, 1)
      + `<rect x="-13" y="-24" width="3" height="22" fill="${D.wood}" stroke-width="1.2"/><rect x="10" y="-24" width="3" height="22" fill="${D.wood}" stroke-width="1.2"/><path d="M-16 -23h32l-4-8h-24z" fill="${tm(sr, D.coralD)}"/>` + cary('M-13 -27h26', .3) + dvere(0, c.dvere, 21)
      + `<path d="M0 -90v-14" stroke-width="2.2"/><path d="M0 -104h16l-4 5 4 5H0z" fill="${D.sun}" stroke-width="1.4"/>` + `<rect x="18" y="-17" width="9" height="6" rx="1" fill="${D.card}" stroke-width="1.1"/><path d="M20 -14h5" stroke-width="1" opacity=".6"/>`
      + kvietky([[-25, D.coral], [-20, D.sun], [21, D.pink], [26, D.coral]]) + (k === 'ziadny' ? '' : dym(24.5, -106)); },
  zvonica: (c = {}) => { const st = c.stena || D.card, sr = c.strecha || D.coral;
    return `<path d="M-17 0l1.6-5h30.8l1.6 5z" fill="${T.stone}" stroke-width="1.6"/>` + `<path d="M-14 -4L-12.6 -46h25.2L14 -4z" fill="${stF(st)}"/>` + `<path d="M-14 -5h5v-4h-4.8zM-13.6 -15h5v-4h-4.9zM-13.3 -25h5v-4h-4.9zM-13 -35h5v-4h-4.9zM14 -5h-5v-4h4.8zM13.6 -15h-5v-4h4.9zM13.3 -25h-5v-4h4.9zM13 -35h-5v-4h4.9z" fill="${T.stone}" stroke-width="1"/>` + cary('M-6 -41h4M3 -37h4M-6 -20h3M5 -13h3M-8 -11h3', .3) + tienP('M5.6 -45.4h6.4L13.4 -5H6z')
      + `<rect x="-12" y="-69" width="24" height="22" fill="${D.violetD}" stroke-width="1.6"/><rect class="dv-noc" x="-11" y="-68" width="22" height="20" fill="${T.svetlo}" opacity=".35" stroke="none"/><path d="M-12 -65h24" stroke="${D.woodD}" stroke-width="2.6"/><path d="M-7.6 -51.6c2-1.4 2.2-3.6 2.4-6 .2-3.8 2.2-6 5.2-6s5 2.2 5.2 6c.2 2.4.4 4.6 2.4 6z" fill="${D.sun}" stroke-width="1.6"/><path d="M-7.6 -51.6h15.2v2h-15.2z" fill="${D.sunD}" stroke-width="1.1"/><circle cy="-48.4" r="1.7" fill="${D.sunD}" stroke-width="1"/>` + lesk('M-3 -53.6c.6-3 0-6 2-7.6', .95, 1.5) + tienP('M2 -63c2 1 2.6 3 2.8 5.4.1 2 .6 4 2 5.6H2.6c1-4 .8-8-.6-11z')
      + `<path d="M-14 -70h4.4v23H-14zM9.6 -70H14v23H9.6z" fill="${stF(st)}" stroke-width="1.6"/><path d="M-9.6 -53v4.6M-9.6 -51.8" stroke-width="1"/>`
      + `<path d="M-16.4 -48.4h32.8v3.8h-32.8z" fill="${T.stone}" stroke-width="1.5"/>` + strecha(-18, 18, -68, 0, -93, sr) + hviezda(0, -97, 4.6, D.sun, 1.1)
      + `<circle class="dv-noc" cy="-33" r="9" fill="${T.svetlo}" opacity=".2" stroke="none"/><circle cy="-33" r="5.8" fill="${T.stone}" stroke-width="1.4"/><circle cy="-33" r="3.9" fill="${T.okno}" stroke-width="1.1"/><path d="M0 -37v8M-4 -33h8" stroke-width=".9"/>` + dvere(0, c.dvere || D.woodD, 18)
      + `<path d="M12 -4c3-5-1-9 1-14s-2-7 0-11" fill="none" stroke="${T.leafD}" stroke-width="1.3"/><path d="M12.6 -8q-4 .4-4.4-3.2 4-.2 4.4 3.2zM12.8 -12q3.6-.6 3.8-4-3.8.2-3.8 4zM12.4 -18q-3.8.2-4-3.4 3.6 0 4 3.4zM12.6 -23q3.4-1 3.2-4.2-3.4.6-3.2 4.2z" fill="${T.leaf}" stroke-width=".9"/>` + kvietky([[-12, D.coral]]); },
  sklenik: (c = {}) => { const r = c.strecha || D.teal, tyc = 'M-26 0V-27L0 -45 26 -27V0', list = (x, h, s) => `M${x} -6q${-3 * s} -${f1(h * .5)} ${-1 * s} -${h}q${4 * s} ${f1(h * .4)} ${1 * s} ${h}z`, trs2 = x => list(x - 3.4, 9, 1) + list(x, 14, 1) + list(x + 3.4, 10, -1);
    return `<path d="M-26 0V-27L0 -45 26 -27V0z" fill="${T.okno}"/><path d="M-26 -27L0 -45 26 -27z" fill="var(--dv-biela)" opacity=".4" stroke="none"/><path d="${trs2(-20.5)}${trs2(12.6)}" fill="${T.leafD}" stroke-width="1.1"/><path d="${trs2(-13)}${trs2(20.4)}" fill="${T.leaf}" stroke-width="1.1"/>`
      + jablko(-21.6, -13, 2.2) + jablko(-17, -18.4, 2) + jablko(-12, -14.4, 2.2) + kvet5(13, -19, 3.2, D.pink) + kvet5(20.6, -20, 3.2, D.sun, D.coral) + kvet5(17, -12, 2.4, D.coral)
      + tienP('M9 -38.4L25 -27.2V-6H18V-32z') + podmur(-26, 52, 6) + `<path d="M-26 -27h52M-13 -36V-27M13 -36V-27M-16.8 -27V-6M16.8 -27V-6" fill="none" stroke="${r}" stroke-width="1.7"/><path d="${tyc}" fill="none" stroke-width="5"/><path d="${tyc}" fill="none" stroke="${r}" stroke-width="2.4"/><path d="M-26 -27h52" fill="none" stroke="${r}" stroke-width="2"/>`
      + `<path d="M-8.4 0V-22.4L0 -26.4 8.4 -22.4V0z" fill="${tm(r, D.tealD)}" stroke-width="1.7"/><path d="M-6 -1.6V-20h5.2v18.4zM.8 -1.6V-20H6v18.4z" fill="${T.okno}" stroke-width="1.1"/><path d="M-6 -8h5.2M.8 -8H6" stroke="${tm(r, D.tealD)}" stroke-width="1.6"/><path d="M-1.9 -11.6v2M1.9 -11.6v2" stroke-width="1.1"/>` + lesk('M-23 -20l4-4.6M-12 -31l5-5.6M3 -36l4-4.6M9.6 -22.6l3-3.4M-5 -12l3-4M2 -13l3-4', .95, 1.4)
      + `<path d="M0 -45v-3.6" stroke-width="1.6"/><path d="M-3 -46.8L0 -51 3 -46.8 0 -44z" fill="${D.sun}" stroke-width="1.2"/>`; },
});

/* ---------- stromy a kríky: hrboľatá koruna, tieň dole vpravo, svetlo hore vľavo, kôra ---------- */
const blob = (cx, cy, rx, ry, n = 9, ph = -1.2) => { const P = i => { const a = ph + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }; let [px, py] = P(0), d = `M${f1(px)} ${f1(py)}`; for (let i = 1; i <= n; i++) { const [x, y] = P(i), r = f1(Math.hypot(x - px, y - py) * .62); d += `A${r} ${r} 0 0 1 ${f1(x)} ${f1(y)}`; px = x; py = y; } return d + 'z'; };
/* 5.16: koruna z vlastného obrysu. pts = body po obvode v smere hodín, medzi nimi sú oblúčiky; tieň a svetlo sú výseky toho istého obrysu, preto nikdy nepretečú von */
const oblucky = (P, k = .58, sw = 1) => P.map(([x, y], i) => { if (!i) return `${f1(x)} ${f1(y)}`; if (y === 0 && P[i - 1][1] === 0) return `L${f1(x)} 0`; const r = f1(Math.hypot(x - P[i - 1][0], y - P[i - 1][1]) * k); return `A${r} ${r} 0 0 ${sw} ${f1(x)} ${f1(y)}`; }).join('');
const korunaP = (pts, f, o = {}) => { const n = pts.length, cx = o.cx ?? 0, cy = o.cy ?? pts.reduce((a, p) => a + p[1], 0) / n, kus = (a, b, m0, m1) => { const q = []; for (let i = a; i <= b; i++) { const [x, y] = pts[(i + n) % n], m = m1 == null ? m0 : m0 + (m1 - m0) * Math.sin(Math.PI * (i - a) / (b - a)) ** .6; q.push([cx + (x - cx) * m, cy + (y - cy) * m]); } return q; };
  const [ta, tb] = o.tien || [Math.round(n * .3), Math.round(n * .72)], [sa, sb] = o.svetlo || [-Math.round(n * .3), Math.round(n * .12)];
  return `<path d="M${oblucky([...pts, pts[0]])}z" fill="${f}"/>` + tienP(`M${oblucky(kus(ta, tb, 1))}L${oblucky(kus(ta, tb, 1, .58).reverse(), .6, 0)}z`)
    + `<path d="M${oblucky(kus(sa, sb, .84))}L${oblucky(kus(sa, sb, .84, .4).reverse(), .6, 0)}z" fill="var(--dv-biela)" opacity="${o.sila || .3}" stroke="none"/>` + (o.listy ? `<path d="${o.listy.map(([x, y]) => `M${x} ${y}q1.7 2.2 3.4 0`).join('')}" fill="none" stroke="${o.farbaListov || T.leafD}" stroke-width="1.3" opacity=".75"/>` : ''); };
const koruna = (cx, cy, rx, ry, f, n = 9) => korunaP(Array.from({ length: n }, (_, i) => { const a = -1.75 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }), f, { cx, cy });
const kmen = (h = 22, c = D.woodD) => `<path d="M-8.5 .4q4.6-1.4 4.6-6.4L-3.2 ${-h}h6.4L3.9 -6q0 5 4.6 6.4Q4 1.4 2.4 -.6 0 1.6-2.6 -.4-5 1.4-8.5 .4z" fill="${c}"/>` + tienP(`M1 -.4L.8 ${-h}h2.4L3.9 -6q0 5 4 6.2Q4 1 2.4 -.6z`) + cary(`M-1.6 -4q.8-3-.2-6M1.6 -9q-.6-3 .2-5M-1 ${-h + 3}v3.4`, .45) + lesk(`M-2.4 -6L-2 ${-h + 2}`, .35, 1.2);
Object.assign(STROM, {
  gulaty: (c = T.leaf) => kmen(28) + `<path d="M-1 -25l-7-7M1 -27l6-6" stroke="${D.woodD}" stroke-width="2.2"/>` + korunaP([[-10, -58], [1, -61], [12, -57], [20, -48], [20, -37], [12, -29], [1, -28], [-11, -28], [-20, -36], [-20, -48]], c, { listy: [[-14, -40], [-5, -36], [6, -40], [-2, -47], [9, -50], [-11, -51], [12, -34], [1, -55]] }),
  jablon: (c = T.leaf, o = {}) => { const p = fc(o.plod) || D.coral; return kmen(26) + `<path d="M-1 -22l-8-7M1 -24l8-7" stroke="${D.woodD}" stroke-width="2.4"/>` + korunaP([[-13, -55], [-3, -58], [5, -56], [14, -57], [20, -48], [20, -36], [11, -27], [0, -29], [-12, -27], [-20, -36], [-20, -47]], c, { listy: [[-7, -48], [3, -51], [-15, -33], [2, -35], [13, -43], [-9, -39]] })
    + (o.sezona === 'zima' || o.sezona === 'jar' ? '' : [[-12, -42, 3.6], [-3, -53, 3.2], [9, -47, 3.6], [-3, -33, 3.6], [12, -34, 3.3], [15, -2.6, 3]].map(([x, y, r], i) => jablko(x, y, r, i === 4 ? D.sun : p)).join('')); },
  ceresna: (c = D.pink, o = {}) => `<path d="M-8 .4q4.6-1.6 4.4-7-.2-9-1.6-14L-12 -30l2-1.6 8.4 7L-.6 -34h2.6l.6 9 8-8 2 1.8-8.4 11q-1 6-.8 13 .2 5 4.6 7.6Q4 1.4 2.4 -.6 0 1.6-2.6 -.4-5 1.4-8 .4z" fill="${D.woodD}"/>` + tienP('M2 -1q1-12 2-20l7.6-9.6 1 .4-8.4 11q-1 6-.8 13 .2 5 4 7.4Q4 1 2 -1z') + cary('M-1.4 -5q.8-4-.2-9M1.4 -12v-6', .45)
    + korunaP([[-8, -60], [3, -62], [12, -57], [21, -51], [21, -41], [13, -34], [4, -38], [-5, -33], [-14, -35], [-21, -42], [-20, -52]], c, { sila: .45, farbaListov: D.coral, listy: [[-14, -45], [-4, -42], [7, -44], [1, -55], [12, -51], [-8, -53]] })
    + (o.sezona === 'leto' ? [[-10, -46], [7, -44], [2, -54], [15, -48]].map(([x, y]) => `<path d="M${x} ${y - 4}q-2 2-2.4 4M${x} ${y - 4}q2 2 2.4 4" fill="none" stroke="${T.leafD}" stroke-width="1.1"/><circle cx="${x - 2.6}" cy="${y + 1.4}" r="2.2" fill="${D.coralD}" stroke-width="1.1"/><circle cx="${x + 2.6}" cy="${y + 1.4}" r="2.2" fill="${D.coralD}" stroke-width="1.1"/>`).join('') : o.sezona && o.sezona !== 'jar' ? '' : [[-11, -48], [6, -40], [9, -53], [-14, -39], [-1, -48], [16, -45]].map(([x, y], i) => kvet5(x, y, i % 2 ? 2.8 : 3.4, i % 3 ? 'var(--dv-biela)' : D.coralL, D.sun)).join('')) + `<path d="M-20 -14q2.6-2 4 .4-2 2-4-.4zM18 -19q2.6-2 4 .4-2 2-4-.4zM12 -1.6q2.6-2 4 .4-2 2-4-.4z" fill="${c}" stroke-width=".8"/>`,
  smrek: (c, o = {}) => { const f = c || T.leafD, vr = [[-7, 19, -31], [-20, 16, -43], [-33, 12.4, -54], [-45, 8.4, -64]], n = 5;
    const tier = ([yb, w, yt], i) => { const s = 2 * w / n; let d = `M${-w} ${yb}Q${f1(-w * .42)} ${f1(yb - 7)} 0 ${yt}Q${f1(w * .42)} ${f1(yb - 7)} ${w} ${yb}`; for (let j = 0; j < n; j++) d += `q${f1(-s * .3)} ${j === n >> 1 ? 3.4 : 2.6} ${f1(-s / 2)} -.4q${f1(-s * .2)} -2.6 ${f1(-s / 2)} .4`; return `<path d="${d}z" fill="${f}"/>` + tienP(`M1 ${yt + 1}Q${f1(w * .42)} ${f1(yb - 7)} ${w - 1} ${yb - .4}q${f1(-s * .3)} 2 ${f1(-s / 2)} -.4q${f1(-s * .2)} -2 ${f1(-s / 2)} .4Q${f1(w * .3)} ${f1(yb - 9)} 1 ${yt + 1}z` + (i < 3 ? `M${f1(-w * .5)} ${yb - 9}Q0 ${yb - 4.6} ${f1(w * .5)} ${yb - 9}L0 ${yt + 2}z` : '')); };
    return kmen(12) + vr.map(tier).join('') + lesk(vr.map(([yb, w]) => `M${f1(-w + 3.6)} ${yb - 1.8}Q${f1(-w * .5)} ${yb - 4.6} ${f1(-w * .34)} ${yb - 8}`).join(''), .5, 1.3) + `<path d="${vr.map(([yb, w], i) => `M${f1(-w * .3)} ${yb - 3}l-1.6 2.4M${f1(w * .12)} ${yb - 4}v2.8M${f1(w * .46)} ${yb - 4}l1.4 2.4`).join('')}" fill="none" stroke="${T.leafL}" stroke-width="1.1" opacity=".55"/>`
      + (o.sezona === 'zima' ? `<path d="${vr.map(([yb, w, yt]) => `M${f1(-w * .5)} ${yb - 6}Q${f1(-w * .2)} ${yb - 9} 0 ${yt}Q${f1(w * .2)} ${yb - 9} ${f1(w * .5)} ${yb - 6}q${f1(-w * .12)} 2.6 ${f1(-w * .25)} .2q${f1(-w * .12)} 3 ${f1(-w * .25)} .6q${f1(-w * .12)} 2.6 ${f1(-w * .25)} -.2q${f1(-w * .12)} 2.6 ${f1(-w * .25)} -.6z`).join('')}" fill="var(--dv-sneh)" stroke-width="1.2"/>`
        : `<path d="M-9 -7.5v4M7 -20.5v4M-5 -33v3.6" stroke-width="4.2"/><path d="M-9 -7.5v4M7 -20.5v4M-5 -33v3.6" stroke="${D.wood}" stroke-width="2.4"/>`); },
  breza: (c = 'var(--dv-breza)') => `<path d="M-4.4 .4Q-3.4 -14 -2.8 -40H2.8Q3.4 -14 4.4 .4q-4.4 1.4-8.8 0z" fill="var(--dv-biela)"/><path d="M0 -24l-8 -9M1 -27l7 -9" stroke-width="2"/>` + tienP('M.9 -34H2.8Q3.4 -14 4.4 0H1.6z') + `<path d="M-3.6 -4.6h3M1 -9.4h2.6M-3.3 -14h2.4M.6 -18.6h2.4M-3 -23.4h2.8M1 -3h1" stroke-width="1.9"/>`
    + korunaP([[-5, -64], [3, -65], [10, -59], [14, -51], [14, -42], [15, -33], [8, -27], [3, -33], [-3, -28], [-9, -33], [-15, -29], [-15, -39], [-13, -48], [-12, -57]], c, { tien: [3, 8], svetlo: [-4, 0], sila: .42, listy: [[-9, -46], [-1, -50], [6, -46], [-5, -39], [4, -38], [-1, -58], [8, -54], [-11, -36], [9, -34]] }),
  jesen: (c = D.sunD) => { const jes = c === D.sunD; // iné obdobie: bez oranžových škvŕn a bez popadaného lístia
    return kmen(26) + `<path d="M-1 -22l-7-8M1 -24l7-8" stroke="${D.woodD}" stroke-width="2.3"/>` + korunaP([[-8, -60], [0, -62], [8, -59], [15, -52], [20, -43], [17, -33], [8, -28], [-1, -27], [-11, -29], [-19, -36], [-19, -46], [-15, -54]], c, { farbaListov: D.coralD, listy: [[-9, -51], [6, -53], [-14, -38], [10, -36]] })
      + (!jes ? '' : `<path d="M${oblucky([[-13, -44], [-9, -48], [-3, -46], [-4, -40], [-10, -39], [-13, -44]])}zM${oblucky([[3, -36], [7, -40], [13, -38], [12, -32], [5, -31], [3, -36]])}z" fill="${D.coral}" stroke="none" opacity=".72"/><path d="M${oblucky([[1, -53], [6, -55], [9, -50], [4, -47], [1, -53]])}zM${oblucky([[-10, -33], [-5, -35], [-2, -31], [-7, -29], [-10, -33]])}z" fill="${D.sunL}" stroke="none" opacity=".8"/>`
      + listJ(-19, -13, 24, D.coral) + listJ(20, -20, -30, D.sun) + listJ(14, -1, 70, D.coral) + listJ(-12, 0, -60, D.sunD)); },
  palma: () => { const L = [[-86, 0], [-52, 1], [-52, 0], [-18, 1], [-18, 0], [18, 1], [18, 0]].map(([a, z]) => { const u = a * Math.PI / 180, B = (x, y) => { const X = x * Math.cos(u) - y * Math.sin(u), Y = x * Math.sin(u) + y * Math.cos(u); return `${f1(9 + (z ? -X : X))} ${f1(-45 + Y)}`; };
      return [`M${B(0, 0)}Q${B(9, -11)} ${B(20, -10)}Q${B(27, -8)} ${B(31, 3)}Q${B(27, .6)} ${B(24.5, 1.4)}Q${B(23, -1.6)} ${B(19, -.4)}Q${B(17, -3)} ${B(13, -1.2)}Q${B(10, -3)} ${B(0, 0)}z`, `M${B(3, -2)}Q${B(12, -8)} ${B(20, -6.4)}Q${B(25, -5)} ${B(29, .6)}`]; });
    return `<path d="M-6 .4C-3 -12 1 -28 5 -45H12.4C10 -30 8.6 -14 10 .4Q2 2 -6 .4z" fill="${D.wood}"/>` + tienP('M4 .8C4.4 -14 7 -30 9.6 -45h2.8C10 -30 8.6 -14 10 .4q-3 .7-6 .4z') + cary([6, 12, 18, 24, 30, 36].map(y => { const p = y / 45, a = -4.6 + 9.6 * p; return `M${f1(a)} ${-y}q${f1((13.4 - 5.6 * p) / 2)} 3 ${f1(13 - 5.8 * p)} -.6`; }).join(''), .5, 1.2) + lesk('M-2.6 -3C-.6 -14 2 -27 5.4 -38', .45, 1.2)
      + `<path d="${L.filter((_, i) => i % 2).map(l => l[0]).join('')}" fill="${T.leafD}"/><path d="${L.filter((_, i) => i % 2 === 0).map(l => l[0]).join('')}" fill="${T.leaf}"/><path d="${L.map(l => l[1]).join('')}" fill="none" stroke="${T.leafL}" stroke-width="1.2" opacity=".6"/>`
      + `<circle cx="4.6" cy="-42" r="3.4" fill="${D.woodD}" stroke-width="1.4"/><circle cx="13" cy="-41.6" r="3.4" fill="${D.woodD}" stroke-width="1.4"/><circle cx="8.8" cy="-38.6" r="3.5" fill="${D.wood}" stroke-width="1.4"/>` + lesk('M2.8 -43a2 2 0 0 1 1.6-1.2M7 -39.8a2 2 0 0 1 1.6-1.2', .8, 1); },
  ker: (c = T.leaf) => korunaP([[-9, -19], [0, -22], [9, -19], [16, -14], [20, -6], [18, 0], [-18, 0], [-21, -7], [-16, -14]], c, { cy: -8, tien: [2, 5], svetlo: [6, 10], listy: [[-15, -6], [-6, -9], [3, -13], [10, -8], [-2, -3], [-9, -15], [13, -2]] })
    + [[-12, -9, D.coral], [-1, -15, D.coral], [7, -5, D.coral], [13, -11, D.sun], [-5, -4, D.sun]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="${f}" stroke-width="1"/>`).join('') + lesk('M-12.8 -9.6h.1M-1.8 -15.6h.1M6.2 -5.6h.1M12.2 -11.6h.1', .9, 1),
});

/* ---------- drobnosti v záhrade ---------- */
/* 5.16: voda (jazierko, jazierko s mólom): kamienkový okraj troch farieb, plytčina, hĺbka, vlnky; trstina */
const jazero = (rx, ry, K) => { const y = -6; return `<ellipse cy="${y}" rx="${rx + 1.5}" ry="${ry + 1}" fill="${D.sand}"/><ellipse cy="${y}" rx="${rx - 1.6}" ry="${f1(ry - 1.2)}" fill="${D.sky}" stroke-width="1.3"/><path d="M${-rx + 2.6} ${y + .6}Q${f1(-rx * .5)} ${f1(y - ry * .5)} 0 ${f1(y - ry * .42)}T${rx - 2.6} ${y + .6}Q${f1(rx * .7)} ${f1(y + ry * .8)} 0 ${f1(y + ry * .84)}T${-rx + 2.6} ${y + .6}z" fill="${D.skyD}" opacity=".32" stroke="none"/>`
  + lesk(`M${f1(-rx * .5)} ${f1(y - ry * .56)}q3-1.2 6 0t6 0M${f1(rx * .1)} ${f1(y + ry * .5)}q3-1.2 6 0t6 0M${f1(-rx * .75)} ${y + 1.6}q2-1 4 0`, .9, 1.2) + [T.stone, 'var(--dv-kamen-m)', 'var(--dv-kamen-p)'].map((f, i) => `<path d="${K.filter(k => k[4] === i).map(([x, a, b, c]) => `M${f1(x - b)} ${f1(a + c * .5)}q-.4-${f1(c * 1.5)} ${f1(b)}-${f1(c * 1.5)}t${f1(b)} ${f1(c * 1.5)}q-${f1(b)} ${f1(c * .8)}-${f1(2 * b)} 0z`).join('')}" fill="${f}" stroke-width="1.2"/>`).join('') + lesk(K.map(([x, a, b, c]) => `M${f1(x - b * .4)} ${f1(a - c * .4)}h.1`).join(''), .8, 1.1); };
const trstina = x => `<path d="M${x} -5V-24M${x + 4} -4V-19M${x - 3} -4q-1-7-4-11M${x + 6} -3q1-6 4-9" fill="none" stroke="${T.leafD}" stroke-width="1.7"/><path d="M${x - 1.7} -18.600v-5.400q1.7-3 3.4 0v5.400q-1.7 1.4-3.4 0zM${x + 2.5} -14.600v-4.600q1.5-2.6 3 0v4.600q-1.5 1.2-3 0z" fill="${D.wood}" stroke-width="1.1"/>`;
const kolik = (x, h, f = D.wood) => `<path d="M${x - 1.6} 0V${-h}h3.2V0z" fill="${f}"/>`;
Object.assign(MALE, {
  kvety: (c = D.coral) => { const F = [[-11, 13, 4.6], [0, 19.4, 5.4], [11, 14, 4.8], [-5, 8, 3.2], [6, 7, 3]];
    return `<path d="${F.map(([x, h]) => `M${f1(x * .55)} 0Q${f1(x * .7)} ${f1(-h * .5)} ${x} ${-h}`).join('')}" fill="none" stroke="${T.leafD}" stroke-width="1.9"/><path d="M-6 0c-6-1-9-5-9-9 5 0 9 4 9 9zM6 0c6-1 9-4 9-8-5 0-9 3-9 8zM-1 0c-4-2-5-6-3.4-10 3 2.4 4.4 6 3.4 10zM2 0c0-4 2-7 5-8.6 1 4-1 7.4-5 8.6z" fill="${T.leaf}" stroke-width="1"/>`
      + F.map(([x, h, r], i) => kvet5(x, -h, r, i > 2 ? sv(c, 'var(--dv-biela)') : c, c === D.sun ? D.coral : D.sun)).join('') + lesk(F.slice(0, 3).map(([x, h, r]) => `M${f1(x - r * .55)} ${f1(-h - r * .5)}h.1`).join(''), .85, 1.3); },
  tulipany: (c) => { const cs = c ? [c, sv(c, c), c] : [D.pink, D.coral, D.sun], F = [[-10, 15.6, 0], [1, 19.4, 1], [11.5, 14, 2]];
    return `<path d="${F.map(([x, h]) => `M${f1(x * .6)} 0Q${f1(x * .75)} ${f1(-h * .5)} ${x} ${-h}`).join('')}" fill="none" stroke="${T.leafD}" stroke-width="2.1"/><path d="M-6 0c-7-3-8-9-6.6-14 4.6 3 7 8 6.6 14zM1 0c-5-3-5.4-10-3.4-15 3.4 4 4.6 9 3.4 15zM7 0c-1-6 2-11 6.4-13.4C15 -8 13 -2 7 0z" fill="${T.leaf}" stroke-width="1.1"/>` + cary('M-7 -2q-3-4-4-8M0 -3q-1.6-4-1.6-8M8.4 -2q2-4 3.4-8', .4, .9)
      + F.map(([x, h, i]) => `<path d="M${x - 5} ${-h - 7.4}q2.6.6 3.4 2.6Q${x - .8} ${-h - 8} ${x} ${-h - 9.4}q.8 1.4 1.6 4.6.8-2 3.4-2.6 1.4 8.8-5 9.6-6.4-.8-5-9.6z" fill="${cs[i]}" stroke-width="1.4"/>` + tienP(`M${x + 1.6} ${-h - 4.8}q.8-2 3-2.4 1.2 8-4.2 8.8 2.2-2.4 1.2-6.4z`) + cary(`M${x - 1.6} ${-h - 4.8}q-.6 2.6.4 4.6`, .4, .9)).join('') + lesk(F.map(([x, h]) => `M${x - 3.3} ${-h - 4.4}q-.2 2 .8 3.6`).join(''), .85, 1.2); },
  slnecnica: (c = D.sun) => { const lup = (r, n, ph) => { let d = ''; for (let i = 0; i < n; i++) { const a = ph + i * 2 * Math.PI / n, b = Math.PI / n * 1.15, p = (R, u) => `${f1(R * Math.cos(u))} ${f1(-40 + R * Math.sin(u))}`; d += `M${p(4.6, a - b)}Q${p(r * .85, a - b)} ${p(r, a)}Q${p(r * .85, a + b)} ${p(4.6, a + b)}z`; } return d; };
    return `<path d="M0 0c1.4-12-1.2-24 0-34" fill="none" stroke="${T.leafD}" stroke-width="3"/><path d="M.4 -9c3-7.6 9.6-9 14.4-5.6-3 6.6-9.4 8.4-14.4 5.6zM0 -18c-4-7-10-7.6-13.6-4 3 5.6 9 7 13.6 4z" fill="${T.leaf}" stroke-width="1.2"/>` + cary('M2 -9.4q5-3.4 10-4.4M-2 -18.4q-4-3-9-3.4', .45, 1)
      + `<path d="${lup(14.6, 12, 0)}" fill="${tm(c, D.sunD)}" stroke-width="1.1"/><path d="${lup(12.4, 12, .26)}" fill="${c}" stroke-width="1"/><circle cy="-40" r="6.2" fill="${D.woodD}" stroke-width="1.6"/><circle cy="-40" r="3.4" fill="${D.wood}" stroke="none" opacity=".8"/><path d="M-3.6 -42h.1M-1.2 -44h.1M1.6 -43.4h.1M3.6 -41.4h.1M-4 -39h.1M-2 -36.4h.1M1 -36h.1M3.4 -38h.1M-.8 -41.2h.1M1.4 -39.4h.1M-1 -38.6h.1" stroke="${D.sunL}" stroke-width="1.3"/>`; },
  huby: (c = D.coral) => { const h = (x, y, r, v) => `<path d="M${f1(x - r * .3)} ${y}q.6 ${f1(v * .5)}-${f1(r * .14)} ${v}h${f1(r * .9)}q-${f1(r * .3)} -${f1(v * .5)}-${f1(r * .16)} -${v}z" fill="var(--dv-krem)" stroke-width="1.4"/>`
      + `<path d="M${f1(x - r)} ${y}q${f1(r)} ${f1(r * .5)} ${f1(2 * r)} 0q${f1(-r)} ${f1(-r * .34)} ${f1(-2 * r)} 0z" fill="${D.sand}" stroke-width="1.1"/><path d="M${f1(x - r)} ${y}C${f1(x - r)} ${f1(y - r * 1.25)} ${f1(x + r)} ${f1(y - r * 1.25)} ${f1(x + r)} ${y}q${f1(-r)} ${f1(-r * .34)} ${f1(-2 * r)} 0z" fill="${c}" stroke-width="1.6"/>` + tienP(`M${f1(x + r * .3)} ${f1(y - r * .9)}Q${f1(x + r)} ${f1(y - r * .7)} ${f1(x + r - .6)} ${f1(y - .4)}q${f1(-r * .28)} ${f1(-r * .13)} ${f1(-r * .5)} ${f1(-r * .13)}q${f1(r * .1)} ${f1(-r * .4)} ${f1(-r * .14)} ${f1(-r * .4)}z`)
      + `<path d="M${f1(x - r * .42)} ${f1(y - r * .5)}h.1M${f1(x + r * .12)} ${f1(y - r * .72)}h.1M${f1(x + r * .52)} ${f1(y - r * .36)}h.1" stroke="var(--dv-biela)" stroke-width="${f1(r * .3)}"/>`;
    return h(9, -8.4, 7, 8.4) + h(-7, -12.6, 11.6, 12.6) + h(16.6, -4.2, 3.8, 4.2) + `<path d="M-19 .4c0-3 1.6-5.4 4-6.6.6 3 0 5.2-1 6.6zM1 .4c-.4-3 .6-5.6 2.6-7.4 1.4 3 .8 5.8-.6 7.4z" fill="${T.leaf}" stroke-width="1"/>` + lesk('M-15 -16.4q1.4-3 4.4-4.2M4.6 -11.4q1-1.8 2.6-2.4', .8, 1.3); },
  plot: (c, o = {}) => { const m = o.material || 'biely';
    if (m === 'kamen') return `<path d="M-25 0v-13q0-3 3-3h44q3 0 3 3v13z" fill="${T.stone}"/><path d="M-20 -11h7v5h-7zM-3 -5h9v5h-9zM12 -11h8v5h-8z" fill="var(--dv-kamen-p)" stroke="none"/><path d="M-10 -11h8v5h-8zM10 -5h9v5h-9z" fill="var(--dv-kamen-m)" stroke="none"/>` + cary('M-25 -11h50M-25 -5.4h50M-17 -16v5M-6 -16v5M5 -16v5M16 -16v5M-21 -11v5.6M-12 -11v5.6M-1 -11v5.6M10 -11v5.6M20 -11v5.6M-16 -5.4V0M-4 -5.4V0M7 -5.4V0M17 -5.4V0', .45, 1.1) + tienP('M16 -15.4h5.6q2.6 0 2.6 2.6V-.6H16z')
      + `<rect x="-26.4" y="-19.4" width="52.8" height="4.6" rx="2" fill="${T.stone}" stroke-width="1.5"/>` + lesk('M-23.6 -18h26', .8, 1.2) + `<path d="M-22 -15q1 7 4 8.4 1-3 0-5 3 2 5-.4-.6-2.4-3-3zM9 -15q-1 5 2 7 1.6-2 1-4 2.6 1 4-1-.6-1.6-2-2z" fill="${T.leaf}" stroke-width="1"/>` + kvet5(-19, -8.4, 1.9, D.pink);
    if (m === 'zelezo') return `<path d="M-25 -7h50M-25 -17h50" stroke-width="2.6"/><path d="M-25 -7h50M-25 -17h50" stroke="${c || D.violet}" stroke-width="1.1"/>` + [-22, -11, 0, 11, 22].map((x, i) => `<path d="M${x - 1.4} 0v-${i % 2 ? 19 : 21}h2.8V0z" fill="${c || D.violetD}" stroke-width="1.2"/><path d="M${x} ${i % 2 ? -25 : -27}l2.8 4.4-2.8 2.6-2.8-2.6z" fill="${D.sun}" stroke-width="1"/>`).join('') + `<path d="M-16.5 -12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-5.5 -12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5.5 -12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16.5 -12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" fill="none" stroke-width="1.2"/>`;
    const dr = m === 'drevo', f = c || (dr ? D.wood : D.card), L = [-20, -10, 0, 10, 20];
    return `<path d="M-25 -17.4h50v3.8h-50zM-25 -8.6h50v3.8h-50z" fill="${dr ? D.woodD : 'var(--dv-krem)'}" stroke-width="1.3"/>` + `<path d="${L.map((x, i) => { const h = 19.6 + [0, 1, 2, 1, 0][i]; return `M${x - 3.4} 0V${-h}Q${x - 2.6} ${-h - 3.4} ${x} ${-h - 4.6}Q${x + 2.6} ${-h - 3.4} ${x + 3.4} ${-h}V0z`; }).join('')}" fill="${f}" stroke-width="1.5"/>`
      + tienP(L.map((x, i) => `M${x + 1} ${-22.4 - [0, 1, 2, 1, 0][i]}q1.6 1 2 3.4V-.5h-2z`).join('')) + lesk(L.map(x => `M${x - 1.8} -3v-14.4`).join(''), dr ? .4 : .9, 1) + `<path d="${L.map(x => `M${x} -15.5h.1M${x} -6.7h.1`).join('')}" stroke-width="1.6"/>` + (dr ? cary(L.map(x => `M${x - .6} -9v-4M${x + 1} -3v-2`).join(''), .4, .9) : '')
      + `<path d="M-13 .4c0-5 1.6-9 5-11.4M12 .4c.6-3 2.4-5.4 4.6-6.4" fill="none" stroke="${T.leafD}" stroke-width="1.4"/><path d="M-12 -5q-3.4-.4-3.8-3.4 3.2 0 3.8 3.4zM-10.4 -8q3 .4 4.4-2-2.8-1.4-4.4 2zM13.4 -3.4q3 .8 4.6-1.4-2.6-1.6-4.6 1.4z" fill="${T.leaf}" stroke-width=".9"/>` + kvet5(-7.6, -12, 2.6, D.coral) + kvet5(17, -7, 2.3, D.sun, D.coral); },
  zivyplot: (c = T.leafD) => korunaP([[-18, -17], [-10, -19.4], [-1, -18.6], [8, -19.4], [17, -17], [23, -11], [23, -4], [22, 0], [-22, 0], [-23.4, -5], [-23, -11]], c, { cy: -8, tien: [4, 7], svetlo: [-2, 3], sila: .22, farbaListov: T.leafL, listy: [[-18, -5], [-11, -12], [-3, -4], [3, -14], [10, -10], [16, -4], [-8, -7], [18, -12], [6, -3]] })
    + [[-14, -8, 2.9, D.pink], [-5, -13.4, 2.6, 'var(--dv-biela)'], [2, -7.4, 3, D.sun], [12, -14, 2.7, D.coral], [13.4, -6.4, 2.7, D.pink], [-19.6, -13, 2.3, D.sun]].map(([x, y, r, f]) => kvet5(x, y, r, f, f === D.sun ? D.coral : D.sun)).join(''),
  lampa: () => `<circle class="dv-noc" cy="-45" r="22" fill="${D.sunL}" opacity=".12" stroke="none"/><path d="M-7 .6q0-3.4 3.4-3.6l1-3.4h5.2l1 3.4Q7 -2.8 7 .6z" fill="${D.violet}"/><path d="M-2 -6.400L-1.5 -36h3L2 -6.400z" fill="${D.violet}"/><path d="M-3 -12h6v2.600h-6zM-2.6 -31h5.200v2.400h-5.200z" fill="${D.sun}" stroke-width="1"/>` + tienP('M.4 -36h1L2 -6.400H.6z') + lesk('M-.9 -13.400V-28', .7, 1)
    + `<path d="M2 -33c6 1 9.4-1.6 8.6-5-.6-2.6-4-2-3.6.4M-2 -33c-6 1-9.4-1.6-8.6-5 .6-2.6 4-2 3.6.4" fill="none" stroke-width="1.6"/><path d="M-4.6 -36h9.200v2.200h-9.200z" fill="${D.violetD}" stroke-width="1.2"/>`
    + `<path d="M-5 -36L-7.4 -49H7.400L5 -36z" fill="${T.svetlo}"/><path d="M0 -38.400c-3-1.6-3.2-4.4 0-7.6 3.2 3.2 3 6 0 7.600z" fill="${D.sun}" stroke-width="1"/><path d="M-2 -36.400L-3 -48.600M2 -36.400L3 -48.6" stroke-width=".9" opacity=".6"/>` + tienP('M3.4 -48.400h3.200L4.4 -36.600H2.600z') + lesk('M-5.2 -46.600l1.2 6.8', .95, 1.2)
    + `<path d="M-9.4 -49q4-1.6 5.4-6h8q1.4 4.4 5.4 6z" fill="${D.violet}"/><path d="M-2.4 -55q0-3 2.4-3t2.4 3z" fill="${D.violetD}" stroke-width="1.2"/><circle cy="-59.6" r="1.8" fill="${D.sun}" stroke-width="1"/>` + lesk('M-6 -50.400q2.6-1.2 3.4-3.2', .6, 1),
  lavicka: (c = D.wood) => { const nh = 'M-17.6 0l1.6-12-2.4-18M17.6 0l-1.6-12 2.4-18M-16 -12h-4.400q-2-.4-2-2.400v-3M16 -12h4.400q2-.4 2-2.400v-3';
    return `<path d="${nh}" fill="none" stroke-width="5"/><path d="${nh}" fill="none" stroke="${D.violet}" stroke-width="2.4"/>` + `<path d="M-22 -30.600Q0 -33.4 22 -30.600v4.400Q0 -29-22 -26.200zM-21.6 -24Q0 -26.6 21.6 -24v4.400Q0 -22.2-21.6 -19.600z" fill="${c}"/><path d="M-22.6 -13.600L-20 -17h40l2.6 3.400z" fill="${c}"/><path d="M-22.6 -13.600h45.200v3.600h-45.200z" fill="${tm(c, D.woodD)}"/>`
      + cary('M-13 -29.400q4-.8 8-.6M4 -28.800q5 0 9 .4M-9 -22.800q5-.6 9-.4M8 -22.400h7M-14 -15.200h11M4 -15.200h9', .4) + tienP('M12 -31.400q6 .2 9.6.8v4q-5-.6-9.6-.8zM12 -24.800q6 .2 9.2.8v3.600q-5-.6-9.2-.8zM11 -16.800h9l2 3.200v3H11z') + lesk('M-20 -29.200Q-10 -30.6 2 -30.700M-19.6 -22.800Q-8 -24 2 -24.100M-19 -15.800H2', .65, 1)
      + `<path d="M8.4 -17l-1-6.400q3.6-2 7 0l-1 6.400z" fill="${D.coral}" stroke-width="1.2"/><path d="M8 -20q3-1.4 6 0" fill="none" stroke="${D.sun}" stroke-width="1.6"/><path d="M-17.6 -29h.1M17.6 -29h.1M-17.6 -22.400h.1M17.6 -22.400h.1" stroke="${D.sun}" stroke-width="1.8"/>`; },
  studna: (c = D.coral) => { const K = [[-15.5, -14, 8, 'm'], [-1, -14, 7, 'p'], [-9, -9.4, 8, 'p'], [6, -9.4, 7, 'm'], [-15.5, -4.8, 7, 'p'], [0, -4.8, 8, 'm']];
    return `<path d="M-11.5 -14V-38M11.5 -14V-38" stroke-width="5"/><path d="M-11.5 -14V-38M11.5 -14V-38" stroke="${D.wood}" stroke-width="2.6"/><path d="M-16 0q-1-8 0-15h32q1 7 0 15-16 2.4-32 0z" fill="${T.stone}"/><path d="${K.map(([x, y, w]) => `M${x} ${y}h${w}v4.600h${-w}z`).join('')}" fill="var(--dv-kamen-p)" stroke="none"/>` + cary('M-16 -9.600q16 2 32 0M-16 -4.800q16 2 32 0M-7 -14v5M4 -14v5M-11 -9v5M-1 -8.600v5M10 -9v5M-6 -4v4.600M5 -4v5', .5) + tienP('M7 -13.600h8.600q.8 7 0 13.2-4 .8-8.6 1z')
      + `<path d="M-14 -24h28" stroke-width="4"/><path d="M-14 -24h28" stroke="${D.wood}" stroke-width="1.8"/><path d="M-3 -26.400h6v4.800h-6z" fill="${D.sand}" stroke-width="1.2"/><path d="M14 -24h3.600v5M16 -18.600h3.4" fill="none" stroke-width="1.8"/>`
      + `<ellipse cy="-15" rx="17.5" ry="4.2" fill="${T.stone}"/><ellipse cy="-15.2" rx="13" ry="2.6" fill="${D.sky}" stroke-width="1.3"/>` + lesk('M-9 -15.600h6M3 -14.800h4', .95, 1.1) + cary('M-15 -13.600l2-1M-8 -11.600l1-1.500M0 -11v-1.600M8 -11.600l-1-1.500M15 -13.600l-2-1', .45, 1)
      + `<path d="M0 -21.600v4" stroke-width="1.1"/><path d="M-4 -17.600h8l-1.2 6h-5.600z" fill="${D.wood}" stroke-width="1.4"/><path d="M-3.7 -15.400h7.4" stroke="${D.sun}" stroke-width="1.3"/><path d="M-4 -17.600q4-4.4 8 0" fill="none" stroke-width="1"/>`
      + strecha(-20, 20, -36, 0, -50, c) + `<circle cy="-50.5" r="2" fill="${D.sun}" stroke-width="1.1"/><path d="M-15 -1c-3-3-1-5-2.6-8s1-4 0-6" fill="none" stroke="${T.leafD}" stroke-width="1.3"/><path d="M-16.6 -4q-3.6-.4-3.6-3.6 3.6 0 3.6 3.600zM-16.6 -8q3.2 0 3.6-3-3.4-.2-3.6 3z" fill="${T.leaf}" stroke-width=".9"/>` + kvietky([[14.5, D.pink]]); },
  hojdacka: (c = D.coral) => { const nh = 'M-23 0l7-38M-10 -1l-4-37M23 0l-7-38M10 -1l4-37';
    return `<path d="${nh}" stroke-width="5"/><path d="${nh}" stroke="${D.wood}" stroke-width="2.7"/><path d="M-20 -14h9M20 -14h-9" stroke-width="4"/><path d="M-20 -14h9M20 -14h-9" stroke="${D.woodD}" stroke-width="1.9"/><path d="M-20 -41.600h40q1.6 0 1.6 2.200t-1.6 2.200h-40q-1.6 0-1.6-2.200t1.6-2.200z" fill="${D.wood}"/>` + cary('M-14 -39.600h8M2 -39.200h9', .4) + lesk('M-19 -40.400h22', .55, 1.1)
      + `<path d="M-6.5 -37.500l-.5 23M7.5 -37.500l-.5 23" stroke-width="2.6"/><path d="M-6.5 -37.500l-.5 23M7.5 -37.500l-.5 23" stroke="${D.sun}" stroke-width="1.1"/><path d="M-10.5 -14.600h21l-1.6 3.800h-17.800z" fill="${c}" stroke-width="1.6"/><path d="M-9.6 -17h19.200l1 2.400h-21.200z" fill="${sv(c, D.coralL)}" stroke-width="1.4"/>` + lesk('M-7.6 -15.800h8', .8, 1)
      + `<path d="M-16.6 -37c4 3-.6 6 2 9s-3 5-1.6 9" fill="none" stroke="${T.leafD}" stroke-width="1.3"/><path d="M-14.6 -34q3.6 0 4-3-3.6-.4-4 3zM-15 -28q-3.6-.4-3.8-3.6 3.6.2 3.8 3.600zM-15.6 -23q3.6-.2 3.8-3.2-3.6 0-3.8 3.200z" fill="${T.leaf}" stroke-width=".9"/>` + kvet5(-15, -30.6, 2.3, D.pink) + kvet5(-16.4, -19.6, 2.1, 'var(--dv-biela)') + kvietky([[-20, D.sun], [20, D.pink]]); },
  vlajocky: () => { const y = x => -34 + 34 * ((x + 24) / 48) * (1 - (x + 24) / 48);
    return `<path d="M-25.5 .4V-37M25.5 .4V-37" stroke-width="5"/><path d="M-25.5 .4V-37M25.5 .4V-37" stroke="var(--dv-biela)" stroke-width="2.7"/><path d="M-25.5 -4l0 .1M-25.5 -12v.1M-25.5 -20v.1M-25.5 -28v.1M25.5 -4v.1M25.5 -12v.1M25.5 -20v.1M25.5 -28v.1" stroke="${D.coral}" stroke-width="2.7" stroke-linecap="butt"/><path d="M-26.8 -2l2.6-2.600v4zM-26.8 -10l2.6-3v3zM-26.8 -18l2.6-3v3zM-26.8 -26l2.6-3v3zM-26.8 -34l2.6-3v3zM24.2 -2l2.6-2.600v4zM24.2 -10l2.6-3v3zM24.2 -18l2.6-3v3zM24.2 -26l2.6-3v3zM24.2 -34l2.6-3v3z" fill="${D.coral}" stroke="${D.coral}" stroke-width="1"/>`
      + `<circle cx="-25.5" cy="-38.5" r="2.7" fill="${D.sun}" stroke-width="1.3"/><circle cx="25.5" cy="-38.5" r="2.7" fill="${D.sun}" stroke-width="1.3"/><path d="M-24 -34q24 17 48 0" fill="none" stroke-width="1.4"/>`
      + [[-19, D.coral], [-11.4, D.sun], [-3.8, D.teal], [3.8, D.violet], [11.4, D.sky], [19, D.pink]].map(([x, f], i) => { const a = f1(y(x - 3.5)), b = f1(y(x + 3.5)); return `<path d="M${x - 3.5} ${a}L${x + 3.5} ${b}L${f1(x + (a - b) * .6)} ${f1((a + b) / 2 + 10.5)}z" fill="${f}" stroke-width="1.3"/>` + (i % 2 ? `<path d="M${x} ${f1((a + b) / 2 + 3.4)}h.1" stroke="var(--dv-biela)" stroke-width="2.2"/>` : `<path d="M${f1(x - 2)} ${f1((a + b) / 2 + 3.4)}h4" stroke="var(--dv-biela)" stroke-width="1.4"/>`); }).join(''); },
  strasiak: (c = D.sky) => `<path d="M0 0V-20" stroke-width="5"/><path d="M0 0V-20" stroke="${D.wood}" stroke-width="2.7"/><path d="M-17 -31.500l-6-3.400M-17 -31.500l-7-.2M-17 -31.500l-5.6 3.400M17 -31.500l6-3.400M17 -31.500l7-.2M17 -31.500l5.6 3.400M-6 -15l-2 5M-2 -15l-.6 5M3 -15l.6 5M7 -15l2 5" stroke="${D.sunD}" stroke-width="1.7"/>`
    + `<path d="M-8 -35h16l10 1.400v5.200L9.5 -27.4 10 -14l-3.3-1.600L3.4 -13.8 0 -15.600l-3.4 1.8-3.3-1.800L-10 -14l.5-13.400L-18 -28.400v-5.200z" fill="${c}"/><path d="M-9.4 -25h18.800v3.400H-9.600z" fill="${sv(c, D.skyL)}" stroke="none" opacity=".7"/>` + tienP('M4 -34.600h4l9.4 1.300v4.500l-8.5 1 .5 13-2.7-1.200L4.4 -14z') + cary('M0 -34v18M-13 -33.400v4M13 -33.400v4', .35) + `<path d="M3.4 -24l5-.6.6 5-5 .6z" fill="${D.sun}" stroke-width="1"/><path d="M-8 -21.600l4.4.6-.6 4.2-4.4-.6z" fill="${D.coral}" stroke-width="1"/>` + cary('M4.6 -22.600l3-.4M-7 -19.400l2.6.4', .5, .8) + `<path d="M-1.7 -29.600h.1M-1.7 -25.400h.1" stroke-width="2"/><path d="M-7 -35q7 5 14 0l1 2.600q-8 5-16 0z" fill="${D.coral}" stroke-width="1.3"/>`
    + `<path d="M-7 -44l-3 5.600M-6 -40l-3 4M7 -44l3 5.600M6 -40l3 4" stroke="${D.sunD}" stroke-width="1.6"/><circle cy="-41" r="7.2" fill="${D.sunL}"/>` + oci(-2.7, -42, 1.4) + oci(2.7, -42, 1.4) + `<path d="M-.9 -40.200h1.800L0 -38.800z" fill="${D.coral}" stroke-width=".8"/><path d="M-3 -37.700q3 2.2 6 0" fill="none" stroke-width="1.1"/>` + licko(-4.8, -39) + licko(4.8, -39)
    + `<path d="M-12 -46q5-2.4 6.4-3L-4 -56.500q4-1.6 7.6.5l2 7q2 .6 6.4 3-12 4-24 0z" fill="${D.wood}"/><path d="M-5.6 -49.400q5.6 2 11 0l-.6-2.600q-5 1.8-9.8 0z" fill="${D.coral}" stroke-width="1"/>` + tienP('M2 -56q1 0 1.6.4l2 7q2 .6 5 2.4-4 1.4-7.6 1.400z') + kvet5(4, -50.6, 2, D.sun, D.coral)
    + `<path d="M12 -34c-.6-4 2-6.6 5.4-6l3-1.4-1.4 2.600c.6 3.2-1 5.2-4 5.200z" fill="${D.violet}" stroke-width="1.1"/><path d="M12.6 -34.600l-3 1.6 3.6.6z" fill="${D.violetD}" stroke-width=".9"/><circle cx="17" cy="-37.6" r=".9" fill="var(--dv-biela)" stroke="none"/>`,
  fontana: () => `<path d="M-24 -9q24 9 48 0l-3 8q-21 5-42 0z" fill="${T.stone}"/><path d="M-19 -5.400l8 1.6-.4 4.4-7-1.200zM-3 -2.600h8v3.800h-8zM13 -4l7-1.8-2 5.2-6 1z" fill="var(--dv-kamen-p)" stroke="none"/>` + cary('M-11 -4.600l-.6 5M-3 -3.600v4.800M5 -3.600v4.800M13 -4.800l-.6 5M-22.4 -4.400q22.4 7 44.8 0', .45) + tienP('M12 -5q7-1.4 11-3.600L20.6 -1.400q-4 1.2-9.6 1.800z')
    + `<ellipse cy="-9.5" rx="24" ry="5.8" fill="${T.stone}"/><ellipse cy="-9.9" rx="19.5" ry="3.9" fill="${D.sky}" stroke-width="1.4"/><path d="M-19 -10.400q19 6 38 0-3 4.4-19 4.500T-19 -10.400z" fill="${D.skyD}" opacity=".35" stroke="none"/>`
    + `<path d="M-4.6 -9.600q2-3 1.6-7.600L-2.6 -25h5.200l-.4 7.800q-.4 4.6 2.4 7.6-4.6 1.6-9.2 0z" fill="${T.stone}" stroke-width="1.7"/><path d="M-3.6 -17h7.200v2.400h-7.200z" fill="${D.sun}" stroke-width="1"/><path d="M-12 -27q12 4 24 0-1.6 6.4-12 6.600T-12 -27z" fill="${T.stone}" stroke-width="1.7"/><ellipse cy="-27" rx="12" ry="2.7" fill="${D.sky}" stroke-width="1.4"/>` + tienP('M5 -23.800q5-.6 6.6-2.4-1.6 5-8 5.600z')
    + `<path d="M-1.4 -27q-.6-7 1.4-9.6 2 2.6 1.4 9.600z" fill="${T.stone}" stroke-width="1.3"/><path d="M-1 -36C-8 -43-16 -36-15.5 -11.500M1 -36C8 -43 16 -36 15.5 -11.5" fill="none" stroke-width="4.8"/><path d="M-1 -36C-8 -43-16 -36-15.5 -11.500M1 -36C8 -43 16 -36 15.5 -11.5" fill="none" stroke="${D.sky}" stroke-width="2.7"/><path d="M-2 -36.600C-8 -41-14.4 -35-15 -20M2 -36.600C8 -41 14.4 -35 15 -20M-7 -26v9M7 -26v9" fill="none" stroke="${D.skyL}" stroke-width="1.2"/>`
    + `<path d="M0 -44.600q3.6 4.4 0 7-3.6-2.6 0-7z" fill="${D.skyL}" stroke-width="1.2"/>` + `<path d="M-19 -11.400q3.5-2.6 7 0M12 -11.400q3.5-2.6 7 0" fill="none" stroke="var(--dv-biela)" stroke-width="1.7"/><circle cx="-19.4" cy="-20" r="1.4" fill="${D.skyL}" stroke-width=".9"/><circle cx="20" cy="-23" r="1.6" fill="${D.skyL}" stroke-width=".9"/>` + lesk('M-6 -8.600h5M4 -9.600h4', .95, 1.2),
  schranka: (c = D.coral) => `<path d="M0 0V-22" stroke-width="5.2"/><path d="M0 0V-22" stroke="${D.wood}" stroke-width="2.8"/><path d="M-6 -20.500L0 -13.5 6 -20.500z" fill="${D.wood}" stroke-width="1.4"/><path d="M-13 -20.500h26v2.600h-26z" fill="${D.woodD}" stroke-width="1.4"/>`
    + `<path d="M-4 -20.500V-29.500a6.5 6.5 0 0 1 6.5-6.500H6a6.5 6.5 0 0 1 6.5 6.500v9z" fill="${tm(c, D.coralD)}"/><path d="M-12 -20.500V-29.500a6.5 6.5 0 0 1 13 0v9z" fill="${c}"/><path d="M-5.5 -36H6" stroke-width="2"/>` + lesk('M-9.6 -23.400v-6a4 4 0 0 1 2.6-3.800M4 -33.600h3', .75, 1.3)
    + `<path d="M-10 -28.400l9-3.6 2 5.6-9 3.600z" fill="${D.card}" stroke-width="1.2"/><path d="M-10 -28.400l5.6 1.2 3.4-4.8" fill="none" stroke-width="1"/><path d="M-4.6 -27.200h.1" stroke="${c === D.coral ? D.violet : D.coral}" stroke-width="2.6"/>`
    + `<path d="M8.5 -28V-42" stroke-width="3"/><path d="M8.5 -28V-42" stroke="${D.wood}" stroke-width="1.1"/><path d="M8.5 -43q3.6-1.6 5.5 0t4.5 0v6q-2.6 1.4-4.5 0t-5.5 0z" fill="${D.sun}" stroke-width="1.3"/>` + kvietky([[-8, D.pink], [8, D.sun]]) + `<path d="M0 -4q-4.6.2-5.2-3.6 4.6-.2 5.2 3.600z" fill="${T.leaf}" stroke-width="1"/>`,
  kamene: () => `<path d="M-6 0C-9 -8 -7 -17 -1 -20q5-2 9 2c5 5 6 12 4 18z" fill="${T.stone}"/><path d="M-1 -20q5-2 9 2L5.6 -11-2 -12.600z" fill="var(--dv-biela)" opacity=".5" stroke="none"/>` + tienP('M8 -18c5 5 6 12 4 17.400H5.600L5.6 -11z') + cary('M-2 -12.600L5.6 -11 8 -18M5.6 -11l.4 6M-2 -12.600l-3 4', .4, 1.1)
    + `<path d="M-21 0c-1.6-5 0-11 5-12.6 5-1.2 9 1 10.6 5 1 2.6 1 5 .4 7.600z" fill="var(--dv-kamen-m)"/><path d="M-19.6 -7q1-4.6 5-5.4 4.4-.6 7 2.400l-6 3z" fill="var(--dv-biela)" opacity=".45" stroke="none"/>` + tienP('M-7.6 -10c3 2.6 3.6 6 2.8 9.600h-7.600l-1.2-6.600z') + cary('M-19.6 -7l6 0 6-3M-13.6 -7l1.2 5', .4, 1.1)
    + `<path d="M8 0c-1-4 .6-8.4 5-9 5-.4 8.4 3.4 7.6 9z" fill="var(--dv-kamen-p)"/>` + tienP('M16 -8.400q4.6 2 4 7.800h-5z') + `<path d="M-6 0q.4-3 3.4-3t3 3z" fill="var(--dv-kamen-p)" stroke-width="1.3"/>` + lesk('M-2.4 -16q1-1.6 3-2M10.4 -5q.6-1.8 2.4-2.2', .9, 1.3)
    + `<path d="M-4.4 -17.600C-3 -21.6 3 -23 7 -19.600q-1 2-2.6 1-1 2.6-3 .8-1.4 2.8-3 .6-1.2 1.4-2.8-.4z" fill="${T.leaf}" stroke-width="1.1"/><path d="M-19 -11.400q3-3 7-2-1 2.6-3 1.6-1.6 2-4 .4z" fill="${T.leaf}" stroke-width="1"/>` + kvet5(17, -10.6, 2.2, D.pink) + kvet5(-10.4, -14.4, 1.9, D.sun, D.coral),
  jazierko: () => jazero(31, 9.5, [[-30, -3, 4.2, 2.8, 0], [-26, -11, 4, 2.6, 1], [-13, -14.8, 4.2, 2.4, 2], [16, -14.6, 4, 2.4, 0], [28, -10, 4, 2.7, 1], [31, -3.4, 4, 2.8, 2], [21, 2.2, 4.6, 2.8, 0], [5, 4, 4.4, 2.6, 1], [-9, 3.9, 4.6, 2.6, 2], [-22, 1.6, 4.2, 2.7, 1]])
    + `<path d="M-19 -6.600a6 3 0 1 0 6-2l-3.4 2zM6 -1.600a5 2.5 0 1 0 5-1.600l-3 1.600zM-3 -10.400a3.6 1.7 0 1 0 3.6-1.100l-2 1.100z" fill="${T.leaf}" stroke-width="1.1"/>` + kvet5(-15, -9, 2.9, D.pink) + kvet5(10, -4.4, 2.2, 'var(--dv-biela)')
    + `<path d="M12 -8c1.6-2.6 5-2.6 6.6-.6l2.6-1.6-.4 4-2.4-1c-1.6 1.8-5 1.6-6.4-.8z" fill="${D.coral}" stroke-width="1.1"/><path d="M13.7 -8.200h.1" stroke-width="1.3"/>` + trstina(25),
  mostik: (c, o = {}) => { const kam = o.material === 'kamen', f = c || (kam ? T.stone : D.wood), t = kam ? 'var(--dv-kamen-d)' : tm(f, D.woodD), Y = (x, h) => f1(-h * (1 - (x / 32) ** 2)), B = [-24, -12, 0, 12, 24];
    if (kam) return `<path d="M-32 0v-4Q0 -30 32 -4V0H17Q15 -11 0 -11T-17 0z" fill="${f}"/><path d="M-17 0Q-15 -11 0 -11T17 0" fill="none" stroke="var(--dv-kamen-p)" stroke-width="2.6"/>` + cary('M-30 -4.6Q0 -29 30 -4.6M-17 0Q-15 -11 0 -11T17 0M-24 -8.4l1 8M-16 -12l-.6 5M-8 -14.4l1 5M0 -15.4v4M8 -14.4l-1 5M16 -12l.6 5M24 -8.4l-1 8M-30 -2h13M17 -2h13', .45, 1.1) + tienP('M8 -14.4Q20 -11 31.4 -3.6V-.6H18Q17 -8 6 -10.6z')
      + `<path d="M-33 -5Q0 -33 33 -5l-2.4 3.4Q0 -27 -30.6 -1.6z" fill="var(--dv-kamen-m)" stroke-width="1.5"/><path d="M-35 0v-11h6V0zM29 0v-11h6V0z" fill="${f}" stroke-width="1.6"/><path d="M-32 -11q4.4-2.4 0-5-4.4 2.6 0 5zM32 -11q4.4-2.4 0-5-4.4 2.6 0 5z" fill="${D.sun}" stroke-width="1.2"/>` + lesk('M-27 -8Q0 -27 18 -14', .75, 1.2) + `<path d="M-26 -8q1 5 4 6 1-3 0-5z" fill="${T.leaf}" stroke-width=".9"/>`;
    return `<path d="M-26 -6.6Q0 -27.4 26 -6.6" transform="translate(0 -9)" fill="none" stroke-width="5"/><path d="M-26 -6.6Q0 -27.4 26 -6.6" transform="translate(0 -9)" fill="none" stroke="${t}" stroke-width="2.4"/><path d="M-32 0Q0 -27 32 0H24Q0 -17 -24 0z" fill="${t}"/><path d="${[-27, -21, -15, -9, -3, 3, 9, 15, 21].map(x => `M${x} ${f1(+Y(x, 13.5) - 2.4)}L${x + 6} ${f1(+Y(x + 6, 13.5) - 2.4)}l.4 4.2L${x + .2} ${f1(+Y(x, 13.5) + 1.8)}z`).join('')}" fill="${f}" stroke-width="1.1"/>`
      + tienP('M8 -14.8Q20 -12 30 -1.6l-6 1Q16 -7 6 -9.6z') + lesk('M-25 -6.6Q-14 -14 -2 -15.2', .6, 1.2) + `<path d="${B.map(x => `M${x - 1.6} ${f1(+Y(x, 13.5) + 1)}V${f1(+Y(x, 13.5) - 13.4)}h3.2V${f1(+Y(x, 13.5) + 1)}z`).join('')}" fill="${f}" stroke-width="1.3"/><path d="M-29 -8Q0 -34 29 -8" fill="none" stroke-width="5.6"/><path d="M-29 -8Q0 -34 29 -8" fill="none" stroke="${f}" stroke-width="3"/>` + lesk('M-26 -11Q0 -32.4 18 -16.6', .5, 1)
      + [-24, 24].map(x => `<circle cx="${x}" cy="-13.6" r="2.6" fill="${D.sun}" stroke-width="1.2"/>`).join(''); },
  socha: () => `<path d="M-14 0v-4.600h28V0z" fill="${T.stone}"/><path d="M-10 -4.600L-8.4 -16H8.400L10 -4.600z" fill="var(--dv-kamen-m)"/><path d="M-11.5 -16h23v-4h-23z" fill="${T.stone}"/>` + tienP('M4 -15.600h4L9.4 -5H4.600zM5 -4h8.400v3.600H5z') + `<path d="M-5 -13.600h10v6h-10z" fill="${D.sun}" stroke-width="1.2"/><path d="M-3 -11.600h6M-3 -9.600h4" stroke-width="1"/>` + lesk('M-8 -6.400l1-7.600M-9.6 -18h10M-12 -2.400h9', .7, 1.2)
    + hviezda(0, -33, 14, D.sun, 1.9) + `<path d="M0 -47L3.8 -38.2 13.3 -37.3 6.1 -31 0 -33zM0 -33l6.1 2 2.1 9.300L0 -26.600z" fill="${D.sunD}" stroke="none" opacity=".55"/><path d="M0 -47V-33L-13.3 -37.300M0 -33L-8.2 -21.700M0 -33L8.2 -21.700M0 -33L13.3 -37.3" fill="none" stroke-width="1" opacity=".3"/>` + lesk('M-8.6 -36.400l4.6-.6L-1.7 -41.6', .95, 1.6)
    + `<path d="M16 -44l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM-16.6 -27l.8 2.6 2.6.8-2.6.8-.8 2.6-.8-2.6-2.6-.8 2.6-.8z" fill="${D.sunL}" stroke-width="1"/>` + kvietky([[-15, D.pink], [15, D.coral]]),
  snehuliak: () => `<path d="M-9 -20l-8.4-6.600M-15 -24.800l-3.6.6M-16 -25.600l.4-4M9 -20l8.4-6.600M15 -24.800l3.6.6M16 -25.600l-.4-4" fill="none" stroke-width="3.6"/><path d="M-9 -20l-8.4-6.600M-15 -24.800l-3.6.6M-16 -25.600l.4-4M9 -20l8.4-6.600M15 -24.800l3.6.6M16 -25.600l-.4-4" fill="none" stroke="${D.wood}" stroke-width="1.7"/>`
    + `<path d="M-11 0C-15.6 -6-13.4 -20 0 -21.5 13.4 -20 15.6 -6 11 0q-11 2.4-22 0z" fill="var(--dv-sneh)"/><circle cy="-29" r="9" fill="var(--dv-sneh)"/>` + `<path d="M5 -20C13 -17 14.6 -6 10.6 -.4q-4 .8-7.6 1C9 -5 9.6 -13 5 -20zM4 -37q5 3 4.6 8.600T3 -20.600Q7.6 -28 4 -37z" fill="${D.sky}" opacity=".28" stroke="none"/>` + lesk('M-10 -7q0-5 3.4-8.400M-6.6 -31q.6-2.6 2.6-4', .95, 1.5)
    + `<path d="M0 -12.500h.1M0 -8h.1M0 -3.500h.1" stroke-width="2.7"/>` + oci(-3.2, -31, 1.5) + oci(3.2, -31, 1.5) + lic(-6, -27.4, 1.8) + lic(6, -27.4, 1.8) + `<path d="M-3 -25.400q3 2.2 6 0" fill="none" stroke-width="1.2"/><path d="M-.8 -29.600q6 .2 9.6 2.4-5.6 1-9.6 0z" fill="${D.sunD}" stroke-width="1.1"/>`
    + `<path d="M4 -21l3.4 10.600q2.4.4 4-.8L8.4 -21.600z" fill="${D.coral}" stroke-width="1.3"/><path d="M-9.5 -23.600q9.5 4.6 19 0l.8 3.800q-10.3 5-20.6 0z" fill="${D.coral}" stroke-width="1.5"/><path d="M-5.6 -21.400l.4 3.400M0 -20.600v3.600M5.6 -21.400l-.4 3.400M6.4 -14.600l3.6-.8" stroke="${D.sun}" stroke-width="1.5"/>`
    + `<path d="M-6.5 -38l-.5-9q7-2 14 0l-.5 9z" fill="${D.violet}" stroke-width="1.7"/><path d="M-10.5 -38q10.5-2.4 21 0 1 2.4-.6 2.8-10 2-19.8 0-1.6-.6-.6-2.800z" fill="${D.violet}" stroke-width="1.5"/><path d="M-6.6 -41.600q6.6-1.6 13.2 0l-.1 2.800q-6.5-1.4-13 0z" fill="${D.sun}" stroke-width="1"/>` + tienP('M2.6 -47.400q2.6 0 3.9.4l-.5 8.400H2.600z') + `<path d="M4 -42q4-3.6 5-1.4-1 2.6-5 1.400z" fill="${T.leaf}" stroke-width=".9"/>`,
  sud: () => `<path d="M-9.5 0C-13 -7 -13 -16 -9.5 -23h19C13 -16 13 -7 9.5 0q-9.5 2.6-19 0z" fill="${D.wood}"/>` + cary('M-5.6 .6C-7.6 -7 -7.6 -15 -5.6 -22M-1.6 1V-22M2.6 1c.6-8 .6-16 0-23M6.4 .6c1.8-7.6 1.8-15 0-22M-8 -11l1 2M3.6 -9v3', .42) + tienP('M4.6 -22h5C13 -16 13 -7 9.5 0q-2 .7-4.6 1C7 -7 7 -15 4.6 -22z')
    + `<path d="M-11.9 -7.400q11.9 3 23.8 0l-.8 4q-11.1 2.8-22.2 0zM-11.4 -19.400q11.4 3 22.8 0l.7 4q-12.1 3-24.2 0z" fill="var(--dv-kamen-m)" stroke-width="1.3"/><path d="M-8 -4.200h.1M0 -3.300h.1M8 -4.200h.1M-8 -16.300h.1M0 -15.400h.1M8 -16.300h.1" stroke-width="1.4"/><ellipse cy="-23" rx="9.6" ry="3" fill="${D.woodD}"/><ellipse cy="-22.6" rx="7.2" ry="1.9" fill="${D.sky}" stroke-width="1"/>` + lesk('M-9.6 -9.400q-.6-2 0-4M-4 -23h4', .7, 1.2)
    + `<path d="M6 -23q1-6 7-6.4-.4 5.6-7 6.400z" fill="${T.leaf}" stroke-width="1"/>`,
  seno: () => `<path d="M14 0l7.4-31" stroke-width="3.6"/><path d="M14 0l7.4-31" stroke="${D.wood}" stroke-width="1.7"/><path d="M18.2 -36.600q-.6 4 2.4 5.400t5-3.800M21.9 -37.400l-.9 6" fill="none" stroke-width="1.6"/>` + `<path d="M-20 0q-1.6-3 .6-5-1-3 1.6-5-.4-3.6 2.8-5 .2-3.6 4-4.4 1-3 4.6-3 2.4-3 6-1.4 3.6 0 4.6 3 3.6.6 4 4.2 3.2 1.4 2.8 5 2.8 1.8 1.8 5 2.2 2.6 1 6.600z" fill="${D.sun}"/>`
    + tienP('M9 -19c3 2 3.6 5 3 7 2.4 2 2 7 1.4 11.4h5.4q.8-3.4-1.2-5.6 1-3.2-1.8-5 .4-3.6-2.8-5-.4-2.6-4-2.8z') + `<path d="M-15 -3l3-4.600M-11 -11l4-3M-7 -2l1-6M-5 -17l4-2.600M-1 -8l2-5M4 -3l2.6-5M5 -14l1.6-4M11 -4l1-5M-13.6 -7.600l-3-.6M1.6 -21l2.6 1M9.6 -11l3.4.4" fill="none" stroke="${D.sunD}" stroke-width="1.5"/><path d="M-9 -7.600l1.6-3M-2 -13l3-2.600M-12 -15l2.6-1.600M7 -9l1-3" fill="none" stroke="${D.sunL}" stroke-width="1.4"/>`
    + lesk('M-16 -9q1-6 6-9.6', .6, 1.6) + `<path d="M-19 0l-4-3M19.6 0l4-2M-14 0l-1-3.6" stroke="${D.sunD}" stroke-width="1.5"/>` + kvet5(-3, -4.6, 2.2, D.coral) + `<path d="M-3 -2.400q1 1.6 0 2.4" fill="none" stroke="${T.leafD}" stroke-width="1.1"/>`,
  lucerny: () => { const y = x => -34 + 30 * ((x + 24) / 48) * (1 - (x + 24) / 48);
    return `<path d="M-25.5 .4V-36M25.5 .4V-36" stroke-width="5.2"/><path d="M-25.5 .4V-36M25.5 .4V-36" stroke="${D.wood}" stroke-width="2.9"/><path d="M-28 -7h5M23 -7h5M-28 -28h5M23 -28h5" stroke="${D.sun}" stroke-width="1.7"/><path d="M-28.6 -36h6.200l-3.1-4zM22.4 -36h6.200l-3.1-4z" fill="${D.violet}" stroke-width="1.3"/><path d="M-24 -34q24 15 48 0" fill="none" stroke-width="1.4"/>`
      + [[-13.5, D.coral, D.sun], [0, D.sun, D.coral], [13.5, D.teal, D.sun]].map(([x, f, g]) => { const t = f1(y(x)); return `<circle class="dv-noc" cx="${x}" cy="${f1(t + 9)}" r="11" fill="${D.sunL}" opacity=".15" stroke="none"/><path d="M${x} ${t}v2.600M${x} ${f1(t + 16)}v4.6" stroke-width="1.1"/><path d="M${x - 1.6} ${f1(t + 18.5)}h3.200v3.200h-3.200z" fill="${g}" stroke-width=".9"/><ellipse cx="${x}" cy="${f1(t + 9.2)}" rx="6" ry="6.4" fill="${f}" stroke-width="1.6"/><path d="M${x - 5.6} ${f1(t + 7.6)}q5.6 2 11.2 0v3.200q-5.6 2-11.2 0z" fill="${g}" stroke="none" opacity=".9"/>` + cary(`M${x} ${f1(t + 3)}v12.600M${f1(x - 3)} ${f1(t + 3.8)}q-1.8 5.4 0 10.800M${f1(x + 3)} ${f1(t + 3.8)}q1.8 5.4 0 10.8`, .4, .9)
        + `<path d="M${x - 2.6} ${f1(t + 1.8)}h5.200v2h-5.200zM${x - 2.6} ${f1(t + 14.6)}h5.200v2h-5.200z" fill="${D.violetD}" stroke-width=".9"/>` + lesk(`M${f1(x - 4)} ${f1(t + 7)}q.2-1.6 1.2-2.6`, .95, 1.2); }).join(''); },
  // nové veci 5.1 viz
  ul: (c = D.sun) => { const s = sv(c, D.sunL), v = (x, y) => `<path d="M${x - .6} ${y - 1.6}q-3.4-4.4-.6-5 2.4.4 1.8 4.6 1.6-3.6 3.6-2.6.8 2-3 3.600z" fill="${D.skyL}" stroke-width=".9"/><ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.5" fill="${D.sun}" stroke-width="1.1"/><path d="M${x - .6} ${y - 2.2}v4.400M${x + 1.3} ${y - 1.9}v3.800M${x - 2.3} ${y - .4}h.1" stroke-width="1.1"/>`;
    return `<path d="M-11 0l1.4-8M11 0l-1.4-8" stroke-width="4.4"/><path d="M-11 0l1.4-8M11 0l-1.4-8" stroke="${D.wood}" stroke-width="2.2"/><path d="M-15.5 -10h31v3.200h-31z" fill="${D.wood}" stroke-width="1.5"/>`
      + `<path d="M-13 -10c-2-3-2-6 0-8h26c2 2 2 5 0 8z" fill="${c}"/><path d="M-12.5 -18c-2-3-1.6-6 .8-7.600h23.400c2.4 1.6 2.8 4.6.8 7.600z" fill="${s}"/><path d="M-11 -25.600c-1.6-3-.8-5.6 1.6-6.800H9.400c2.4 1.2 3.2 3.8 1.6 6.800z" fill="${c}"/><path d="M-8.4 -32.400c-.6-4 3-7 8.4-7s9 3 8.4 7z" fill="${s}"/>`
      + tienP('M4 -39q5 1.6 4.2 6.4 3.8 1.4 2.6 6.4 3.2 2.6 1.6 7.6 2.6 3 .4 8.200H6.600q2-14-2.6-28.600z') + lesk('M-11.6 -12q-.8-2 .2-4M-11 -20q-.8-2 .4-3.800M-9.6 -27.400q-.6-2 .6-3.400M-6 -34.400q.4-2 2.6-3', .9, 1.3)
      + `<path d="M-4 -10.400v-1.600a4 4 0 0 1 8 0v1.600z" fill="${D.woodD}" stroke-width="1.4"/><path d="M-15.6 -10.600h31.2" stroke="${D.woodD}" stroke-width="1.2"/><path d="M7 -25.400q1.6 3.6.2 6-1.6 1.6-2.2-.4.2-2.6-1-5.600z" fill="${D.sunD}" stroke-width="1"/>` + v(18.5, -28) + v(-19.5, -21) + v(12, -44)
      + `<path d="M15 -42q6 4 4.4 9.600M-19 -26q1.6-6 7.6-8" fill="none" stroke-width="1.1" stroke-dasharray=".1 2.8" opacity=".7"/>` + kvietky([[-18, D.violetL], [18, D.coral]]); },
  zahradka: () => { const zel = (x, h) => `M${x} -9q-5-1-5.6-${h}q3 .6 5 3.6 0-4 1.2-${f1(h * .8)}q2 2 1.4 ${f1(h * .8)} 2-2.6 4.6-3-.8 5-6.6 5.8z`;
    return `<path d="M18.6 -8V-34M12 -8L17 -31M25 -8L20 -31" stroke="${D.woodD}" stroke-width="1.7" fill="none"/><path d="M14 -10c-3-6 0-9 0-13s3-7 5-7 4 3 4 7 3 7 0 13z" fill="${T.leaf}" stroke-width="1.4"/>` + cary('M16 -14q1.6 1.4 3 0M19 -21q1.6 1.4 3 0', .4, 1) + jablko(15.6, -18.4, 2.5) + jablko(21.6, -15.6, 2.7) + jablko(19, -24.6, 2.3) + jablko(16.6, -11.8, 2.2, D.sun)
      + `<path d="M-25 -9q2-3.4 7-3 4-2 9-.6 5-1.8 10-.2 5-1.8 10 0 5-1.6 9 .6 4-.4 5 3.2z" fill="var(--dv-zem2)" stroke-width="1.3"/><path d="M-18 -8.6c-5-1-7-5-5.4-8.4 1.6-3.4 5.4-4.4 8.6-3.2 4 .8 5.6 4.6 4.2 8-1 2.6-4 4.2-7.4 3.6z" fill="${T.leaf}" stroke-width="1.5"/><path d="M-20.6 -10c-1.6-3 0-6.6 3.4-7 3.4 0 5 3.6 3.6 6.6-2 1.8-5 1.8-7 .4z" fill="var(--dv-breza)" stroke-width="1"/>` + cary('M-16.6 -9.4q-.6-3 .6-6M-17 -12l-2-1.4M-16.8 -11l2.4-1.6M-23 -11q0-4 3-6M-10 -11q0-3-2-5.4', .5, 1)
      + `<path d="${zel(-4.4, 8)}${zel(3.8, 9)}" fill="${T.leafD}" stroke-width="1"/><path d="M-7 -8.6c.2-2.6 1-4 2.8-4s2.6 1.4 2.8 4zM1.2 -8.6c.2-2.6 1-4 2.8-4s2.6 1.4 2.8 4z" fill="${D.coral}" stroke-width="1.1"/>`
      + `<rect x="-26" y="-9" width="52" height="9" rx="1.6" fill="${D.wood}"/>` + cary('M-25 -4.5h50M-12 -9v4.5M5 -9v4.5M-3 -4.5V0M14 -4.5V0', .4) + tienP('M12 -8.4h13V-.6H12z') + lesk('M-23.6 -7.4h26', .6, 1.2) + `<path d="M-23 -6.8h.1M-23 -2.2h.1M23 -6.8h.1M23 -2.2h.1" stroke-width="1.5"/>`; },
  lampas: (c = D.coral) => `<path d="M-9 0V-45M-9 -44H12M-9 -34L1 -44" fill="none" stroke-width="5.4"/><path d="M-9 0V-45M-9 -44H12M-9 -34L1 -44" fill="none" stroke="${D.wood}" stroke-width="2.9"/>` + cary('M-9.6 -8v-5M-8.4 -20v-6M-4 -44h6', .5, .9) + lesk('M-10 -4V-40', .4, .9) + `<path d="M-11.6 -47.500h5.200l-.8 2.500h-3.600z" fill="${D.sun}" stroke-width="1.2"/>`
    + `<path d="M-17 .4c-.6-4 2-6 5-5.4 1-2.6 6-2.6 6.6.4 3.2-.4 4.6 2 4 5z" fill="${T.stone}" stroke-width="1.5"/><path d="M-9 .4q0-3 2.6-3.2 3-.2 3.6 3.200z" fill="var(--dv-kamen-p)" stroke-width="1.2"/>` + lesk('M-14.6 -2.600q.8-1.2 2-1.2', .9, 1.1)
    + `<circle class="dv-noc" cx="8" cy="-31" r="16" fill="${D.sunL}" opacity=".15" stroke="none"/><path d="M8 -43.500v3" stroke-width="1.5"/><path d="M5.4 -39.600a2.6 2.6 0 0 1 5.2 0" fill="none" stroke-width="1.3"/><path d="M2 -24.500L.6 -34.500h14.800L14 -24.500z" fill="${T.svetlo}" stroke-width="1.6"/><path d="M8 -26.400c-3-1.4-3-4.4 0-7.4 3 3 3 6 0 7.400z" fill="${c === D.sun ? D.coral : D.sun}" stroke-width="1"/><path d="M4.6 -25L4 -34M11.4 -25L12 -34" stroke-width=".9" opacity=".55"/>`
    + tienP('M11.6 -34h3.200L13.5 -25h-2.700z') + `<path d="M-1 -34.500q3.6-.6 5-5h8q1.4 4.4 5 5z" fill="${c}" stroke-width="1.6"/><path d="M1 -24.800h14v3H1z" fill="${c}" stroke-width="1.4"/>` + lesk('M3 -27l-.6-5M3 -36.200q2-.8 2.6-2', .95, 1.1) + kvietky([[2, D.pink]]),
  obluk: (c = D.pink) => { const O = 'M-24 0V-30a24 24 0 0 1 48 0V0M-17 0V-30a17 17 0 0 1 34 0V0', M = 'M-24 -5l7-6M-24 -15l7-6M-24 -25l7-6M24 -5l-7-6M24 -15l-7-6M24 -25l-7-6M-22 -40l7.4 2.400M-13 -50l4 6M0 -54v7M13 -50l-4 6M22 -40l-7.4 2.4', L = [[-24, -9, 40], [-17, -15, -30], [-25, -21, 20], [-18, -29, 60], [-23, -36, 30], [-16, -46, 80], [-7, -52, 120], [6, -53, 60], [15, -47, 100], [22, -38, 150], [18, -28, 120], [25, -20, 150], [17, -12, 200], [24, -4, 130]];
    return `<path d="${O}${M}" fill="none" stroke-width="4.2"/><path d="${M}" fill="none" stroke="var(--dv-krem)" stroke-width="1.7"/><path d="${O}" fill="none" stroke="var(--dv-biela)" stroke-width="2.2"/>`
      + [0, 1].map(j => `<path d="${L.filter((_, i) => i % 2 === j).map(([x, y, a]) => { const u = a * Math.PI / 180, X = f1(6.5 * Math.cos(u)), Y = f1(6.5 * Math.sin(u)), q = f1(3.6 * Math.sin(u)), w = f1(3.6 * Math.cos(u)); return `M${f1(x - X / 2)} ${f1(y - Y / 2)}q${f1(X / 2 - q)} ${f1(Y / 2 + w)} ${X} ${Y}q${f1(-X / 2 + q)} ${f1(-Y / 2 - w)} ${-X} ${-Y}z`; }).join('')}" fill="${j ? T.leafD : T.leaf}" stroke-width="1.1"/>`).join('')
      + [[-21, -4, 3.4], [-23, -16, 2.8], [-19.5, -24, 3.6], [-21, -41, 3.8], [-10, -50, 3.2], [0, -53, 4.4], [10.5, -50, 3.2], [20.5, -42, 3.8], [20, -23, 3.6], [23, -14, 2.8], [20.5, -5, 3.4]].map(([x, y, r], i) => kvet5(x, y, r, i % 3 === 1 ? 'var(--dv-biela)' : i % 3 ? sv(c, D.violetL) : c, c === D.sun ? D.coral : D.sun)).join(''); },
  piesok: (c = D.coral) => `<path d="M-27 -7L-20 -17H20L27 -7z" fill="${D.sand}"/><path d="M-24 -7.500q3-4 8-3.4 4-4 9-1.6 6-2 9 1.6 6-3.4 11-.4 5-1 9 3.800z" fill="${D.sunL}" stroke="none"/><path d="M-20 -17H20" stroke-width="4.4"/><path d="M-20 -17H20" stroke="${D.wood}" stroke-width="2.2"/>`
    + `<path d="M-18 -8.500v-10h2.600v2.200h2.400v-2.200h2.600v-5.600h2.400v2h2.200v-2h2.400v5.600h2.600v2.200H1.600v-2.200h2.600v10z" fill="${D.sun}" stroke-width="1.5"/><path d="M-9.4 -8.500v-3a2.5 2.5 0 0 1 5 0v3z" fill="${D.woodD}" stroke-width="1.1"/>` + tienP('M-.4 -18h1.600v2.200h1.200v-2.200h1.400v9H-.4z') + cary('M-15 -13h3M-2 -14h2.600M-8 -18h3', .5, 1) + `<path d="M-7 -24v-7" stroke-width="1.1"/><path d="M-7 -31l6 2-6 2z" fill="${c}" stroke-width="1.1"/>`
    + `<path d="M22 -8l3.6-14" stroke-width="3.2"/><path d="M22 -8l3.6-14" stroke="${D.wood}" stroke-width="1.5"/><path d="M23.6 -21.600l3.6 1c1.6-3 2-5.6 1.4-8-2.4.8-4.2 3.4-5 7z" fill="${D.sky}" stroke-width="1.3"/>`
    + `<path d="M9.4 -7.400l-1.6-9.600h11l-1.6 9.600z" fill="${c}" stroke-width="1.5"/><path d="M7.2 -17.800h12.200v2.400H7.200z" fill="${sv(c, D.coralL)}" stroke-width="1.2"/><path d="M8.4 -17.800q5-6.4 9.8 0" fill="none" stroke-width="1.2"/>` + hviezda(13.3, -11.6, 2.4, D.sun, .8) + `<path d="M-23.6 -8.600q0-3.4 3-3.400t2.6 3.400z" fill="${D.teal}" stroke-width="1.1"/>`
    + `<path d="M-28.5 -7.600h57V0h-57z" fill="${D.wood}"/>` + cary('M-14 -7v6.400M2 -7v6.400M17 -7v6.400M-26 -3.600h8M-9 -4.600h7M7 -3h6', .42) + tienP('M14 -7h13.600v6.400H14z') + lesk('M-26.6 -6h28', .6, 1.1) + `<path d="M-26 -3.800h.1M26 -3.800h.1" stroke-width="1.7"/>`,
  rybnik: () => jazero(40, 11, [[-39, -3.6, 4.4, 3, 0], [-34, -13, 4.2, 2.7, 1], [-19, -17, 4.6, 2.6, 2], [-2, -18, 4.4, 2.4, 0], [15, -17.6, 4.4, 2.4, 1], [40, -5, 4.2, 3, 2], [30, 2.6, 4.6, 2.9, 0], [12, 4.9, 4.6, 2.7, 1], [-5, 5.2, 4.8, 2.7, 2], [-24, 3.3, 4.6, 2.8, 1]])
    + `<path d="M-28 -4a6 3 0 1 0 6-2l-3.4 2zM-16 1a4.4 2.2 0 1 0 4.4-1.400l-2.6 1.400z" fill="${T.leaf}" stroke-width="1.1"/>` + kvet5(-24, -6.4, 2.7, D.pink)
    + `<path d="M11 -1v-7M21.5 1v-9M36 -3v-6" stroke-width="4.4"/><path d="M11 -1v-7M21.5 1v-9M36 -3v-6" stroke="${D.woodD}" stroke-width="2.3"/><path d="M6 -8.600L13 -15.600H43L38 -8.600z" fill="${D.wood}"/><path d="M6 -8.600h32v2.800H6zM38 -8.600l5-7v2.800l-5 7z" fill="${D.woodD}" stroke-width="1.4"/>` + cary('M11.4 -8.800l6.6-6.600M17 -8.800l6-6.600M22.5 -8.800l5.5-6.600M28 -8.800l5-6.600M33 -8.800l5-6.6', .6, 1.1) + lesk('M9.6 -9.800l5-4.800h10', .6, 1.1)
    + `<path d="M31.5 -14V-24M40.5 -14V-24" stroke-width="3.8"/><path d="M31.5 -14V-24M40.5 -14V-24" stroke="${D.wood}" stroke-width="1.9"/><path d="M31.5 -22q4.5 3 9 0" fill="none" stroke="${D.sand}" stroke-width="1.7"/><path d="M27 -12.600v-5h5v5q-2.5 1-5 0z" fill="${D.coral}" stroke-width="1.2"/><path d="M27 -17.600q2.5-4 5 0" fill="none" stroke-width="1"/>`
    + `<path d="M-14 -6.600c-2-1.4-2.4-4-1.4-6 1.6 1.6 3.4 2 5.4 1.800C-9 -11.2-8 -12-8 -13.400c-1.4-3.6.6-6.6 4-6.6 3.2 0 5 2.6 4.2 5.400C-.4 -12.6.6 -11 .2 -8.6-.4 -5.6-3 -4.4-6.6 -4.400c-3 0-5.6-.6-7.4-2.200z" fill="${D.sun}" stroke-width="1.5"/><path d="M-10.6 -9q3.4-2.4 6.6 0-1.6 3-4 2.6-2-.4-2.6-2.600z" fill="${D.sunD}" stroke-width="1"/><path d="M0 -16.400q3.6-.6 4.6 1-1.6 1.6-4.6 1z" fill="${D.coral}" stroke-width="1"/>` + oci(-3, -16.6, 1.2) + lic(-4.6, -14.2, 1.2) + lesk('M-17 -4.600q4 1.6 8 1.200M-1 -3q3-.4 5-1.6', .9, 1.2) + trstina(-33),
  vtacibudka: (c = D.teal) => `<path d="M0 0V-31" stroke-width="5.2"/><path d="M0 0V-31" stroke="${D.wood}" stroke-width="2.8"/><path d="M-10.5 -31h21v2.800h-21z" fill="${D.wood}" stroke-width="1.4"/><path d="M-8.5 -31V-43L0 -50.5 8.5 -43V-31z" fill="${c}"/>` + cary('M-8 -39.500h4M4 -39.500h4M-8 -35h3.400M4.6 -35H8', .35) + tienP('M4 -46.600L8 -43v11.600H4z')
    + `<circle cy="-39" r="3.9" fill="${D.sunL}" stroke-width="1.3"/><circle cy="-39" r="2.5" fill="${D.ink}" stroke="none"/><path d="M0 -33.600v-.8" stroke-width="1"/><path d="M-1.2 -33.400h2.400v2.200h-2.400z" fill="${D.wood}" stroke-width="1"/><path d="M-11.5 -41L0 -51.4 11.5 -41" fill="none" stroke-width="6"/><path d="M-11.5 -41L0 -51.4 11.5 -41" fill="none" stroke="${c === D.coral ? D.violet : D.coral}" stroke-width="3.3"/>` + lesk('M-11.4 -41.600L-1 -51', .6, 1)
    + `<path d="M2 -53.600c0-4.4 3-6.8 6.6-5.8 2.8.8 3.8 3.2 3 5.6-1 2.8-3.8 4-6.4 3.6-2 0-3.2-1.4-3.2-3.400z" fill="${D.sky}" stroke-width="1.3"/><path d="M2.4 -53.800l-4-1.2 3.2 3.600z" fill="${D.skyD}" stroke-width="1"/><path d="M4 -53.800q2.4-1.6 4 .6-1.6 2-4-.6z" fill="${D.skyD}" stroke-width=".9"/><path d="M11.8 -57.200l3 .6-2.8 1.400z" fill="${D.sun}" stroke-width=".9"/><path d="M9 -57h.1" stroke-width="1.7"/>`
    + `<path d="M1.4 -1c4-3-.6-6 1-9s-3-6-1-10" fill="none" stroke="${T.leafD}" stroke-width="1.2"/><path d="M3 -8q3.4.2 3.8-3-3.4-.2-3.8 3zM1.6 -14q-3.6-.2-3.8-3.2 3.6 0 3.8 3.200z" fill="${T.leaf}" stroke-width=".9"/>` + kvietky([[-7, D.coral], [8, D.sun]]),
  polienka: () => { const P = [[-14.2, -4.8, 1], [-4.7, -4.9, 0], [4.9, -4.8, 1], [14.3, -4.8, 0], [-9.5, -13, 0], [.1, -13.1, 1], [9.6, -13, 0], [-4.6, -21.2, 1], [4.9, -21.2, 0]], kr = (r, z) => P.filter(p => z == null || p[2] === z).map(([x, y]) => `M${f1(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join('');
    return `<path d="M-19 -2h38l-14-20H-5z" fill="${D.woodD}" stroke="none"/><path d="${kr(4.7, 1)}" fill="${D.wood}" stroke-width="1.5"/><path d="${kr(4.7, 0)}" fill="${D.woodD}" stroke-width="1.5"/><path d="${kr(3.2, 1)}" fill="${D.drevoL}" stroke="none"/><path d="${kr(3.2, 0)}" fill="${D.sunL}" stroke="none"/><path d="${kr(1.7)}${P.map(([x, y]) => `M${x} ${y}h.1M${f1(x + 1)} ${f1(y + 1)}l1.4 1.2`).join('')}" fill="none" stroke="${D.wood}" stroke-width=".9"/>` + tienP('M6 -25.6a4.7 4.7 0 0 1 2.6 7.4q-2-3-2.6-7.4zM11 -17.4a4.7 4.7 0 0 1 2.4 7.2q-2.4-3-2.4-7.2zM15.6 -9.2a4.7 4.7 0 0 1 1 8.6q-1.6-4-1-8.6z')
      + `<path d="M-11.5 -19l-6.5-12" stroke-width="3.8"/><path d="M-11.5 -19l-6.5-12" stroke="${D.wood}" stroke-width="1.9"/><path d="M-20.6 -29.600l4-3.600q4.6-.4 6.6 3l-6 3.600z" fill="${D.coral}" stroke-width="1.3"/><path d="M-13.6 -32.600q2.6.6 3.6 2.400l-2.8 1.800z" fill="${T.stone}" stroke-width=".9"/>` + `<path d="M4.9 -26q-1-3 2.6-3.6 1.6 2.6-.6 4z" fill="${T.leaf}" stroke-width="1"/>`; },
  vozik: (c = D.wood) => { const tek = (x, y, a, b, f) => `<path d="M${x - a} ${y}c0-${f1(b * 1.3)} ${f1(a * .5)}-${f1(b * 1.2)} ${f1(a * .7)}-${f1(b)} ${f1(a * .2)}-${f1(b * .3)} ${f1(a * .4)}-${f1(b * .3)} ${f1(a * .6)} 0 ${f1(a * .3)}-${f1(b * .2)} ${f1(a * .7)} 0 ${f1(a * .7)} ${b} 0 ${f1(b * 1.1)}-${f1(a * .5)} ${f1(b)}-${a} ${f1(b)}s-${a} .1-${a}-${f1(b)}z" fill="${f}" stroke-width="1.5"/>` + cary(`M${f1(x - a * .35)} ${f1(y - b * .8)}q-${f1(a * .3)} ${f1(b * .8)} 0 ${f1(b * 1.6)}M${f1(x + a * .35)} ${f1(y - b * .8)}q${f1(a * .3)} ${f1(b * .8)} 0 ${f1(b * 1.6)}`, .45, 1.1) + `<path d="M${x} ${f1(y - b)}q-.4-2.6 1.4-3.6" fill="none" stroke="${T.leafD}" stroke-width="2"/>` + lesk(`M${f1(x - a * .7)} ${f1(y - b * .2)}q0-${f1(b * .4)} ${f1(a * .25)}-${f1(b * .55)}`, .8, 1.2);
    return `<path d="M14 -19l15 6.400M12 -11l2.4 11" stroke-width="4.6"/><path d="M14 -19l15 6.400M12 -11l2.4 11" stroke="${tm(c, D.woodD)}" stroke-width="2.4"/>` + tek(-14, -26, 7, 5.6, D.sunD) + tek(5.5, -26, 7, 5.4, D.sun) + tek(-4.5, -30, 6.8, 5.6, D.coral) + `<path d="M11 -24q4-5 8-3-1.6 4.4-8 3zM-20 -25q-3.6-3.6-6-1.6 1.6 3.6 6 1.600z" fill="${T.leaf}" stroke-width="1.1"/>`
      + `<path d="M-24.5 -23h42L15 -10h-36.500z" fill="${c}"/><path d="M-25.5 -24h44v3.400h-44z" fill="${tm(c, D.woodD)}" stroke-width="1.5"/>` + cary('M-23 -15.600h39M-12 -20v4M2 -20v4M-6 -15v4.600M9 -15v4.6', .45) + tienP('M8 -20h9l-2.4 9.400H8z') + lesk('M-23.6 -22.900h24', .55, 1) + `<path d="M-20.6 -18h.1M13.6 -18h.1" stroke-width="1.6"/>`
      + `<circle cx="-8" cy="-8" r="8.2" fill="${D.woodD}"/><path d="M-8 -14v12M-14 -8h12M-12.2 -12.200l8.4 8.400M-3.8 -12.200l-8.4 8.4" stroke="${D.drevoL}" stroke-width="1.5"/><circle cx="-8" cy="-8" r="6" fill="none" stroke-width="1.1"/><circle cx="-8" cy="-8" r="2.3" fill="${D.sun}" stroke-width="1.2"/>` + lesk('M-14.2 -10.600a7 7 0 0 1 3-3.6', .5, 1); },
  vetrnik: (c = D.coral) => { const c2 = c === D.sun ? D.teal : D.sun; return `<path d="M0 0V-31" stroke-width="4.6"/><path d="M0 0V-31" stroke="var(--dv-biela)" stroke-width="2.3"/><path d="M-1.1 -4l2.2-2.200M-1.1 -10l2.2-2.200M-1.1 -16l2.2-2.2" stroke="${c}" stroke-width="1.6"/><g transform="translate(0 -32)"><g class="vrtula">${[0, 90, 180, 270].map((a, i) => `<path d="M0 0C-3 -5 -3 -10 0 -13.5 6 -14.5 10.5 -10 10 -4.5 7 -5.5 3 -4.5 0 0z" fill="${i % 2 ? c2 : c}" stroke-width="1.4" transform="rotate(${a})"/><path d="M0 0C-.6 -5 1 -10.5 0 -13.5-3 -10-3 -5 0 0z" fill="${sv(i % 2 ? c2 : c, D.sunL)}" stroke-width="1" transform="rotate(${a})"/>`).join('')}</g><circle r="2.5" fill="${D.violet}" stroke-width="1.2"/></g>` + kvietky([[-7, D.pink], [7, D.sky]]) + `<path d="M0 -8q-5 .4-6-4 5-.6 6 4zM0 -13q4.6 0 5.6-4-4.6-.4-5.6 4z" fill="${T.leaf}" stroke-width="1"/>`; },
});

/* ---------- zvieratká: rovnaké oči a líčka ako Múdra, bruško svetlejšie, tieň dole vpravo ---------- */
/* oči zvieratiek: veľká tmavá zrenica, dva odlesky (veľký hore vpravo, malý dole vľavo) */
const oci = (x, y, r = 2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 1.15)}" fill="${D.ink}" stroke="none"/><circle cx="${f1(x + r * .38)}" cy="${f1(y - r * .45)}" r="${f1(r * .45)}" fill="var(--dv-biela)" stroke="none"/><circle cx="${f1(x - r * .4)}" cy="${f1(y + r * .5)}" r="${f1(r * .2)}" fill="var(--dv-biela)" stroke="none"/>`;
/* oči na tmavej tvári (ovečka): biele bielko, zrenica, odlesk */
const ociS = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--dv-biela)" stroke="none"/><circle cx="${f1(x + r * .15)}" cy="${f1(y + r * .1)}" r="${f1(r * .62)}" fill="${D.ink}" stroke="none"/><circle cx="${f1(x + r * .4)}" cy="${f1(y - r * .25)}" r="${f1(r * .25)}" fill="var(--dv-biela)" stroke="none"/>`;
const usmev = (x, y, w = 1.6) => `<path d="M${f1(x - w)} ${y}q${f1(w / 2)} ${f1(w * .7)} ${w} 0q${f1(w / 2)} ${f1(w * .7)} ${w} 0" fill="none" stroke-width="1"/>`;
const lic = (x, y, r = 2.2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .62)}" fill="${D.pink}" stroke="none" opacity=".9"/>`;
const chvost = (d, c, w = 3.2) => `<path d="${d}" fill="none" stroke-width="${f1(w + 2.4)}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const labka = (x, y, c, rx = 3.4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f1(rx * .68)}" fill="${c}" stroke-width="1.4"/>` + cary(`M${f1(x - rx * .3)} ${f1(y + rx * .2)}v${f1(-rx * .4)}M${f1(x + rx * .3)} ${f1(y + rx * .2)}v${f1(-rx * .4)}`, .45, .9);
/* hrbolčeky ostňov (ježko): oblúky po elipse zľava cez vrch doprava */
const ostne = (cx, cy, rx, ry, a0, a1, n) => { let d = '', px, py; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a); if (!i) d = `M${f1(x)} ${f1(y)}`; else { const r = f1(Math.hypot(x - px, y - py) * .6); d += `A${r} ${r} 0 0 1 ${f1(x)} ${f1(y)}`; } px = x; py = y; } return d; };
Object.assign(ZVER, {
  // mačička: sedí spredu, veľká hlava, uši s ružovým vnútrom, pásiky na čele
  macka: (c = D.sunD) => { const s = sv(c, 'var(--dv-biela)'), t = tm(c, D.woodD);
    return chvost('M8 -4c8 1 12-4 10-10-1-3-4-3-4 0', c) + `<path d="M-10 0c-2-7 0-14 4-16h12c4 2 6 9 4 16z" fill="${c}"/><ellipse cy="-6.4" rx="5" ry="6" fill="${s}" stroke="none" opacity=".85"/>` + tienP('M5 -15c3 3 5 9 4 15H5c1-5 1-10 0-15z') + labka(-4.4, -1.4, c) + labka(4.4, -1.4, c)
      + `<path d="M-10.5 -26c-1.5-5-1-9 .2-11.6 3 .8 6 3.6 7.6 6.4z" fill="${c}"/><path d="M10.5 -26c1.5-5 1-9-.2-11.6-3 .8-6 3.6-7.6 6.4z" fill="${c}"/><path d="M-9.2 -28c-.6-2.6-.4-4.8.2-6.2 1.6.6 3 1.8 3.8 3.2zM9.2 -28c.6-2.6.4-4.8-.2-6.2-1.6.6-3 1.8-3.8 3.2z" fill="${D.pink}" stroke="none"/>`
      + `<ellipse cy="-23" rx="11.6" ry="10" fill="${c}"/>` + tienP('M6 -31a11.6 10 0 0 1 0 16c3-4 3-12 0-16z') + `<path d="M-2 -32.6v3M0 -33v3.6M2 -32.6v3" stroke="${t}" stroke-width="1.4"/>` + lesk('M-8.6 -26a9 8 0 0 1 4-4.6', .55, 1.4)
      + oci(-4.4, -23.4, 2.1) + oci(4.4, -23.4, 2.1) + `<path d="M-1.2 -20.4h2.4l-1.2 1.4z" fill="${D.pink}" stroke-width=".8"/>` + usmev(0, -18.8, 1.4) + lic(-7.6, -19.6) + lic(7.6, -19.6) + cary('M-9 -20.6l-4.6-.6M-9 -19.2l-4.4 1.2M9 -20.6l4.6-.6M9 -19.2l4.4 1.2', .55, .8); },
  // psík: sedí spredu, ovisnuté uši, svetlý ňufák, škvrna okolo oka, obojok
  pes: (c = D.wood) => { const t = tm(c, D.woodD);
    return chvost('M8 -6c6-1 8-5 7-10', c) + `<path d="M-10 0c-2-7 0-13 4-15h12c4 2 6 8 4 15z" fill="${c}"/><ellipse cy="-6" rx="5" ry="5.6" fill="${D.card}" stroke="none" opacity=".7"/>` + tienP('M5 -14c3 3 5 8 4 14H5c1-5 1-9 0-14z') + labka(-4.4, -1.4, c) + labka(4.4, -1.4, c)
      + `<ellipse cy="-22" rx="11" ry="9.6" fill="${c}"/><ellipse cx="4.6" cy="-23.6" rx="3.4" ry="3" fill="${t}" stroke="none" opacity=".45"/>` + tienP('M6 -30a11 9.6 0 0 1 0 15c3-4 3-11 0-15z') + lesk('M-8 -26a8 7 0 0 1 4-4', .55, 1.4)
      + `<path d="M-8 -29.4c-4.4 0-6.4 4.4-5.6 9.6.4 2.6 2.8 2.6 3.6.8 1.2-3 2-6.4 2-10.4z" fill="${t}"/><path d="M8 -29.4c4.4 0 6.4 4.4 5.6 9.6-.4 2.6-2.8 2.6-3.6.8-1.2-3-2-6.4-2-10.4z" fill="${t}"/>`
      + `<ellipse cy="-18.4" rx="5.6" ry="4" fill="${D.card}"/>` + oci(-4.4, -23.6, 2) + oci(4.4, -23.6, 2) + `<ellipse cy="-20.2" rx="2.1" ry="1.5" fill="${D.ink}" stroke="none"/><circle cx=".6" cy="-20.7" r=".5" fill="var(--dv-biela)" stroke="none"/>`
      + `<path d="M0 -18.8v1.4" stroke-width="1"/><path d="M-1.2 -16.8q1.2 2.4 2.4 0z" fill="${D.coral}" stroke-width=".8"/>` + usmev(0, -17.4, 1.5) + lic(-7.6, -18.6) + lic(7.6, -18.6)
      + `<path d="M-7 -13.4q7 3.2 14 0" fill="none" stroke="${D.coral}" stroke-width="2.6"/><circle cy="-11.4" r="1.8" fill="${D.sun}" stroke-width=".9"/>`; },
  // ovečka: kučeravé telo z boku, tmavá hlavička spredu s chumáčom a ušami
  ovca: () => `${[-9, -4, 4, 9].map(x => `<rect x="${x - 1.9}" y="-8" width="3.8" height="8" rx="1.6" fill="var(--dv-krtko)" stroke-width="1.4"/>`).join('')}<path d="${blob(-1, -13, 15, 10, 11)}" fill="var(--dv-biela)"/>` + tienP('M2 -5c5 0 9-2 11-6 1 4-1 7-5 8-3 1-5 0-6-2z')
    + cary('M-11 -14q1.6-1.8 3.2 0q1.6-1.8 3.2 0M-4 -19q1.6-1.8 3.2 0q1.6-1.8 3.2 0M-8 -8q1.6-1.8 3.2 0M2 -11q1.6-1.8 3.2 0', .28, 1.1) + lesk('M-12 -18q2-4 7-5', .7, 1.6)
    + `<ellipse cx="8.6" cy="-18.4" rx="3.6" ry="1.8" fill="var(--dv-krtko)" transform="rotate(-20 8.6 -18.4)"/><ellipse cx="21.4" cy="-18.4" rx="3.6" ry="1.8" fill="var(--dv-krtko)" transform="rotate(20 21.4 -18.4)"/><ellipse cx="8.4" cy="-18.4" rx="1.8" ry=".8" fill="${D.pink}" stroke="none" transform="rotate(-20 8.4 -18.4)"/><ellipse cx="21.6" cy="-18.4" rx="1.8" ry=".8" fill="${D.pink}" stroke="none" transform="rotate(20 21.6 -18.4)"/>`
    + `<ellipse cx="15" cy="-15.4" rx="6.4" ry="7" fill="var(--dv-krtko)"/><path d="${blob(15, -22, 5.4, 3.2, 7)}" fill="var(--dv-biela)" stroke-width="1.3"/>` + ociS(12.6, -15.6, 1.9) + ociS(17.4, -15.6, 1.9) + `<path d="M13.8 -11.4q1.2 1 2.4 0" fill="none" stroke="var(--dv-biela)" stroke-width="1"/>` + lic(10.6, -12.6, 1.6) + lic(19.4, -12.6, 1.6),
  // sliepka: okrúhla ako vajíčko, hrebienok, zobáčik spredu, krídelko
  sliepka: (c = 'var(--dv-biela)') => { const t = tm(c, 'var(--dv-krem)');
    return `<path d="M-2 0v-4M2.6 0v-4M-4.4 0h4.4M.4 0h4.6" stroke-width="3.6"/><path d="M-2 0v-4M2.6 0v-4M-4.4 0h4.4M.4 0h4.6" stroke="${D.sun}" stroke-width="1.8"/><g transform="translate(0 -3.4)">` + [[-8.6, -18, -70], [-9.6, -15, -45], [-10, -11.6, -20]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="2" fill="${t}" transform="rotate(${a} ${x} ${y})"/>`).join('')
      + `<path d="M-11 -9c0-10 5-19 11-19s11 9 11 19c0 6-5 9-11 9s-11-3-11-9z" fill="${c}"/>` + tienP('M5 -26c4 4 6 11 6 17 0 5-3 8-7 8 3-3 4-7 4-11 0-5-1-10-3-14z') + lesk('M-7.6 -15c0-4 2-8 4.6-10', .65, 1.4)
      + `<path d="M-3.6 -28c-.4-2.6 1.4-3.6 2.6-2.2.4-2.6 3-2.6 3.2 0 1.6-1 3 .6 2 2.4z" fill="${D.coral}" stroke-width="1"/>`
      + `<path d="M10.4 -15c-4.6-1.6-7.6 1-7 5q1.8 2 3.4 .6 1.4 1.6 3 .2 1.6.6 1.8-1.6.4-2.2-1.2-4.200z" fill="${t}" stroke-width="1.3"/>`
      + oci(-3.4, -19.6, 1.8) + oci(3.4, -19.6, 1.8) + `<path d="M-1.8 -17.6L0 -19l1.8 1.4L0 -15.4z" fill="${D.sun}" stroke-width=".9"/><path d="M-.8 -15.4c-.6 1.4 0 2.6.8 2.6s1.4-1.2.8-2.6z" fill="${D.coral}" stroke-width=".8"/>` + lic(-6.4, -16.2, 1.8) + lic(6.4, -16.2, 1.8) + '</g>'; },
  // kačička: sedí, guľatá hlavička, plochý oranžový zobák
  kacka: (c = D.sun) => { const t = tm(c, 'var(--dv-krem)');
    return `<path d="M-12 -9c-3-2-5-6-4-9 2 0 4 2 6 4z" fill="${c}"/><ellipse cx="-1" cy="-7" rx="12" ry="7.4" fill="${c}"/>` + tienP('M4 -13c4 1 7 4 7 6 0 4-4 7-9 7 3-2 4-5 4-7 0-2-1-4-2-6z')
      + `<path d="M-9 -9c2-5 9-6 12-1q-1 2.4-3 2q-1.4 2-3 1q-1.6 1.6-3 0q-2 .4-3-2z" fill="${t}" stroke-width="1.1"/>` + lesk('M-10 -5c-.6-2-.4-3.6.4-4.6', .55, 1.2)
      + `<circle cx="7" cy="-18" r="7" fill="${c}"/>` + lesk('M2.4 -20a5 5 0 0 1 3-3.6', .7, 1.3) + `<path d="M11.4 -17.6c3-1.2 6.4-.4 7 1-.6 1.8-4.2 2.2-7 1.4z" fill="${D.coral}" stroke-width="1"/><path d="M12 -16.2h5.4" stroke-width=".7" opacity=".5"/>` + oci(8.4, -19.6, 1.9) + lic(9.6, -15.2, 1.8) + `<path d="M5.6 -25c0-2 1.6-3 2.8-2.4" fill="none" stroke-width="1.2"/>`; },
  // zajko: sedí spredu, dlhé uši (jedno sklopené), veľké labky, chvostík
  zajac: (c = 'var(--dv-krem)') => `<circle cx="9.4" cy="-5" r="3.6" fill="var(--dv-biela)"/><path d="M-9 0c-2-7 0-13 4-15h10c4 2 6 8 4 15z" fill="${c}"/><ellipse cy="-6" rx="4.6" ry="5.4" fill="var(--dv-biela)" stroke="none" opacity=".75"/>` + tienP('M4 -14c3 3 5 8 4 14H4c1-5 1-10 0-14z')
    + `<ellipse cx="-5.4" cy="-1.4" rx="4.4" ry="2.4" fill="${c}" stroke-width="1.3"/><ellipse cx="5.4" cy="-1.4" rx="4.4" ry="2.4" fill="${c}" stroke-width="1.3"/>`
    + `<path d="M-6 -27c-3-6-3-14-.4-16 2.6 0 3.6 8 2.6 15z" fill="${c}"/><path d="M-4.8 -29c-1.6-4.4-1.8-9.4-.4-11 1.2.6 1.6 5.6 1 10z" fill="${D.pink}" stroke="none"/><path d="M3.4 -28c1-6 4.6-11 8-11 2 1-2 5-5.6 11z" fill="${c}"/><path d="M4.8 -29c1-3.6 3.6-7 6-7.6.4.8-2 3.6-4.6 7.6z" fill="${D.pink}" stroke="none"/>`
    + `<ellipse cy="-21" rx="9.4" ry="8.4" fill="${c}"/>` + tienP('M5 -28a9.4 8.4 0 0 1 0 14c3-4 3-10 0-14z') + lesk('M-7 -24a7 6 0 0 1 3.4-3.6', .6, 1.3)
    + oci(-3.8, -21.6, 2) + oci(3.8, -21.6, 2) + `<path d="M-1 -18.6h2l-1 1.2z" fill="${D.pink}" stroke-width=".7"/><path d="M0 -17.4v1" stroke-width=".9"/>` + usmev(0, -16.4, 1.2) + lic(-6.6, -17.6, 2) + lic(6.6, -17.6, 2) + cary('M-7.6 -18.4l-4.4-.6M-7.6 -17l-4.2 1M7.6 -18.4l4.4-.6M7.6 -17l4.2 1', .5, .8),
  // ježko: z boku, mäkké hrbolčeky ostňov, svetlý ňufáčik, jabĺčko na chrbte
  jez: () => `<path d="M-10.5 -.6q0-2 3.5-2t3.5 2q-3.5 1.6-7 0zM4 -.6q0-2 3.5-2t3.5 2q-3.5 1.6-7 0z" fill="var(--dv-krem)" stroke-width="1.2"/><path d="${ostne(-2, 0, 15.5, 16, Math.PI, Math.PI * 2, 13)}z" fill="${D.woodD}"/><path d="${ostne(-2, -1, 11, 11, Math.PI * 1.03, Math.PI * 1.9, 9)}z" fill="${D.wood}" stroke="none"/>`
    + cary('M-12 -3l-1.8-2.400M-9 -8l-1.4-2.600M-4 -11l-.4-3M2 -11.500l.8-2.600M-7.5 -3l-1.6-2.200M-3.5 -6l-.8-2.600M-1.5 -2l-1-2.4', .6, 1.2) + `<path d="M-10 -5.500l-1.4-2M-6.5 -9l-.8-2.400M-1 -9.500v-2.400M-5.5 -4l-1.2-2" stroke="${D.drevoL}" stroke-width="1.1"/>` + lesk('M-13.5 -7q2.5-5.5 7-7.2', .4, 1.3)
    + `<path d="M2.5 -5.500c0-4.5 3-7.5 7-7.5 3.6 0 5.6 2.4 7.2 5 1.2 1.7 3 2.7 5 3.200q.6 2.6-2 3.200C15 .4 9.5 .4 6 -.6 3.8 -1.3 2.5 -3 2.5 -5.500z" fill="var(--dv-krem)"/>` + tienP('M7 -.9c4-.2 8-1.2 10-3.400l3.6 1.900q-6.6 2.6-13.6 1.500z') + `<path d="M5 -12.600q-2.4-2.6.4-4 3-.2 3 3z" fill="var(--dv-krem)" stroke-width="1.2"/><circle cx="21.3" cy="-4.8" r="1.9" fill="${D.ink}" stroke="none"/><circle cx="21.8" cy="-5.4" r=".6" fill="var(--dv-biela)" stroke="none"/>` + oci(10.8, -7.8, 1.9) + lic(9, -3.6, 1.8) + `<path d="M14.5 -2.600q1.6.4 2.8-.8" fill="none" stroke-width="1"/>`
    + jablko(-4, -18.6, 3.6) + `<path d="M-4 -22.2q2.4-2 4.4-.6-2.2 1.6-4.4.6z" fill="${T.leaf}" stroke-width=".9"/><path d="M-13 -13q-3-3.5 1-5.5 3.6 1.6 2 5.500z" fill="${D.sun}" stroke-width="1"/>`,
  // kravička: telo z boku so škvrnami, hlava spredu s ružovým ňufákom, zvonček
  krava: (c = 'var(--dv-krtko)') => `<path d="M14 -16c4 1 5 5 4 10" fill="none" stroke-width="1.6"/><path d="M17 -7.4c1.6 0 2.6 1.4 2 3-1.6.4-2.8-.6-2.6-2.4z" fill="${c}" stroke-width="1"/>`
    + `<rect x="-7.8" y="-9" width="3.6" height="9" rx="1.4" fill="var(--dv-biela)"/><rect x="-2.8" y="-9" width="3.6" height="9" rx="1.4" fill="var(--dv-biela)"/><rect x="5.2" y="-9" width="3.6" height="9" rx="1.4" fill="var(--dv-biela)"/><rect x="10.2" y="-9" width="3.6" height="9" rx="1.4" fill="var(--dv-biela)"/><rect x="-8" y="-2" width="4" height="2.4" rx="1" fill="${c}" stroke-width="1"/><rect x="-3" y="-2" width="4" height="2.4" rx="1" fill="${c}" stroke-width="1"/><rect x="5" y="-2" width="4" height="2.4" rx="1" fill="${c}" stroke-width="1"/><rect x="10" y="-2" width="4" height="2.4" rx="1" fill="${c}" stroke-width="1"/>`
    + `<rect x="-9" y="-21" width="25" height="15.6" rx="7.4" fill="var(--dv-biela)"/><path d="M-1 -21c2 2 6 2 7-1 2 1 4 4 3 7-3 1-6-1-7-3-2 1-4 0-3-3z" fill="${c}" stroke="none"/><path d="M10 -9c1.6-1.6 4.4-1 5 1-1.4 1.6-3.6 1.4-5-1z" fill="${c}" stroke="none"/><rect x="-9" y="-21" width="25" height="15.6" rx="7.4" fill="none"/>`
    + tienP('M-6 -8h20a7 7 0 0 1-6 2.6H-1c-2 0-4-1-5-2.6z') + `<path d="M3 -5.6c0 2 1 3 2.4 3s2.4-1 2.4-3z" fill="${D.pink}" stroke-width="1"/>` + lesk('M-5 -19h12', .6, 1.3)
    + `<path d="M-15 -26c-2-1.4-2.4-4-1-5 1.4.6 2.4 2.4 2.6 4zM-4.6 -26c2-1.4 2.4-4 1-5-1.4.6-2.4 2.4-2.6 4z" fill="var(--dv-krem)" stroke-width="1.1"/><ellipse cx="-16.6" cy="-22.4" rx="3.6" ry="1.8" fill="${c}" transform="rotate(-20 -16.6 -22.4)"/><ellipse cx="-3" cy="-22.4" rx="3.6" ry="1.8" fill="${c}" transform="rotate(20 -3 -22.4)"/>`
    + `<ellipse cx="-9.8" cy="-20.6" rx="7" ry="7.4" fill="var(--dv-biela)"/><path d="M-13.4 -27c1.6-1.2 4-1.4 5.6-.4-.4 2-2.6 3-5.6.4z" fill="${c}" stroke="none"/>` + tienP('M-5 -26a7 7.4 0 0 1 1.6 6c-.4-2.4-1-4.4-1.6-6z')
    + `<ellipse cx="-9.8" cy="-15.4" rx="6" ry="4" fill="${D.pink}"/><ellipse cx="-12" cy="-15.6" rx=".9" ry="1.2" fill="${D.coralD}" stroke="none"/><ellipse cx="-7.6" cy="-15.6" rx=".9" ry="1.2" fill="${D.coralD}" stroke="none"/>` + oci(-12.6, -21.6, 1.8) + oci(-7, -21.6, 1.8) + lic(-15.4, -18.4, 1.6) + lic(-4.2, -18.4, 1.6)
    + `<path d="M-12.6 -11.6q2.8 1.6 5.6 0" fill="none" stroke="${D.coral}" stroke-width="1.6"/><path d="M-11.6 -11c0 2.4 3.6 2.4 3.6 0z" fill="${D.sun}" stroke-width="1"/>`,
  // psík v búdke: drevená búdka s menom, misa, psík sedí pred ňou
  budka: (c = D.coral) => `<path d="M-24 -1v-22l12-10 12 10V-1z" fill="${D.wood}"/>` + cary(pruhy(-24, -23, 24, 22, 5.5), .25) + tienP('M-6 -22l6 -1V-1h-6z') + `<path d="M-19 -1v-10a7 7 0 0 1 14 0v10z" fill="${D.drevoL}"/><path d="M-17 -1v-10a5 5 0 0 1 10 0v10z" fill="${D.woodD}" stroke-width="1.2"/><path d="M-26.5 -21.5l14.5-13 14.5 13" fill="none" stroke-width="6.6"/><path d="M-26.5 -21.5l14.5-13 14.5 13" fill="none" stroke="${c}" stroke-width="3.6"/>` + lesk('M-26 -22.6l13-11.6', .6, 1.1)
    + `<rect x="-17" y="-30" width="10" height="4.4" rx="1" fill="${D.card}" stroke-width="1.2"/><path d="M-25 -1h26" stroke-width="2.6"/>` + cary('M-15 -28h6', .5, .9) + `<path d="M-24 -1.6c1.6-2.4 6-2.4 7.4 0z" fill="${D.sky}" stroke-width="1"/><circle cx="-21.6" cy="-3" r="1" fill="var(--dv-krem)" stroke-width=".7"/>`
    + `<g transform="translate(10 0) scale(.92)">${ZVER.pes(D.wood)}</g>`,
});

/* ---------- miesta hier: každá budova nesie veľký znak svojej hry (rovnaký obrázok ako dlaždica v Všetky hry) ---------- */
const karta = (x, y, w, h, a, f, vnutro) => `<g transform="rotate(${a} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.6" fill="${f}"/>${vnutro}<rect x="${x + w * .66}" y="${y + 1}" width="${f1(w * .34 - 1)}" height="${h - 2}" ${SH}/></g>`;
const markiza = (x, w, y, h, a, b, n = 5) => { const s = w / n; let o = `<path d="M${x} ${y + h}l4 ${-h}h${w - 8}l4 ${h}z" fill="${b}"/>`; for (let i = 0; i < n; i += 2) o += `<path d="M${f1(x + i * s)} ${y + h}L${f1(x + 4 + i * (w - 8) / n)} ${y}h${f1((w - 8) / n)}L${f1(x + (i + 1) * s)} ${y + h}z" fill="${a}" stroke="none"/>`; o += `<path d="M${x} ${y + h}l4 ${-h}h${w - 8}l4 ${h}z" fill="none"/>`; for (let i = 0; i < n; i++) o += `<path d="M${f1(x + i * s)} ${y + h}a${f1(s / 2)} ${f1(s * .42)} 0 0 0 ${f1(s)} 0" fill="${i % 2 ? b : a}"/>`; return o; };
/* sovička Múdra pre budovu Lietajúcej sovy: bucľatá, svetlá maska, veľké lesklé oči, líčka, šatka, krídelká hore (letí) */
const sovicka = () => `<path d="M-11 1c-5 0-10-3-12-7 4-1.6 9 0 12 3z" fill="${D.violetD}"/><path d="M11 1c5 0 10-3 12-7-4-1.6-9 0-12 3z" fill="${D.violetD}"/><ellipse cy="-1" rx="12.6" ry="12" fill="${D.violet}"/>` + lesk('M-9 -6a10 10 0 0 1 4-5', .6, 1.4) + `<path d="M-1 -12.6c-.6-2.6 1.4-4.4 3.6-3.4" fill="none" stroke="${D.violetD}" stroke-width="2"/><path d="M0 -4c2-4 9-5 10 1 1 6-3 10-7 10-1.4 0-2.4-.8-3-1.6-.6.8-1.6 1.6-3 1.6-4 0-8-4-7-10 1-6 8-5 10-1z" fill="var(--dv-krem)"/>` + oci(-4.2, -.4, 2.6) + oci(4.2, -.4, 2.6) + `<path d="M-1.6 3.4q1.6-1.2 3.2 0-.4 2-1.6 2.6-1.2-.6-1.6-2.6z" fill="${D.sun}" stroke-width=".9"/>` + lic(-7.6, 3.4, 1.8) + lic(7.6, 3.4, 1.8) + `<path d="M-9 8.4q9 4.6 18 0" fill="none" stroke="${D.coral}" stroke-width="2.8"/><ellipse cx="-4" cy="11.6" rx="2.6" ry="1.4" fill="${D.sun}" stroke-width=".9"/><ellipse cx="4" cy="11.6" rx="2.6" ry="1.4" fill="${D.sun}" stroke-width=".9"/>`;
Object.assign(HRA, {
  // Pexeso: dve veľké karty na priečelí (fialová s krížikom a biela s hviezdou)
  pexeso: () => stena(-28, -46, 56, 46, D.violetL) + podmur(-28, 56) + strecha(-34, 34, -44, 0, -68, D.violet) + hviezda(0, -72, 4.4, D.sun, 1.1)
    + karta(-25, -45, 23, 31, -8, D.violetD, `<path d="M-20 -39l13 20M-7 -39l-13 20" stroke="var(--dv-biela)" stroke-width="3" opacity=".8"/>`) + karta(2, -45, 23, 31, 8, D.card, hviezda(13.5, -29.5, 8, D.sun, 1.4)) + dvere(0, D.violetD, 12),
  // Koľko ich je?: výklad s tromi jablkami a tabuľka s číslom 3
  pocitaj: () => stena(-28, -42, 56, 42, D.leafL, 'drevo') + podmur(-28, 56) + strecha(-34, 34, -40, 0, -64, D.leaf)
    + `<rect x="-26" y="-37" width="30" height="23" rx="2" fill="${T.okno}"/><rect x="-26" y="-16.4" width="30" height="2.8" rx="1" fill="${D.woodD}"/><rect class="dv-noc" x="-29" y="-40" width="36" height="29" rx="5" fill="${T.svetlo}" opacity=".2" stroke="none"/>` + jablko(-19.6, -21.6, 5.4) + jablko(-11, -29.6, 5.4) + jablko(-2.6, -21.6, 5.4)
    + karta(6, -41, 21, 27, 6, D.card, txt(16.5, -20, 24, '3')) + dvere(17, D.woodD, 12),
  // Ktorý je iný?: tri žlté okrúhle okná a jedno iné (štvorec)
  iny: () => stena(-29, -46, 58, 46, D.coralL) + podmur(-29, 58) + strecha(-35, 35, -44, 0, -66, D.coral)
    + [[-14, -33], [14, -33], [-14, -14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.6" fill="${D.sun}"/>` + lesk(`M${x - 4} ${y - 1}a4.4 4.4 0 0 1 3-4`, .8, 1.4) + `<path d="M${x + 2} ${y + 7}a7.6 7.6 0 0 0 5.4-6" ${SH}/>`).join('')
    + `<circle cx="14" cy="-14" r="11" fill="none" stroke="var(--dv-biela)" stroke-width="2.2" stroke-dasharray=".1 4.4"/><rect x="7.6" y="-20.4" width="12.8" height="12.8" rx="2.6" fill="${D.coral}" transform="rotate(12 14 -14)"/>` + dvere(0, D.violetD, 14) + `<circle cy="-54" r="4" fill="${T.okno}" stroke-width="1.5"/>`,
  // Hádaj tému: veľký obraz s horami a žltý otáznik
  hadaj: () => stena(-28, -44, 56, 44, D.sunL) + podmur(-28, 56) + strecha(-34, 34, -42, 0, -66, D.sky)
    + `<rect x="-26" y="-40" width="32" height="25" rx="2" fill="${D.woodD}"/><rect x="-23.4" y="-37.4" width="26.8" height="19.8" rx="1" fill="${D.skyL}"/><path d="M-22.6 -18.4l8-11 5 6.4 4-4.6 8.8 9.2z" fill="${D.leaf}" stroke-width="1.3"/>`
    + `<circle cx="13" cy="-42" r="13" fill="${D.sun}"/>` + txt(13, -34.6, 21, '?') + lesk('M5 -45a9 9 0 0 1 4.4-5.6', .8, 1.6) + dvere(18, D.coralD, 12),
  // Lietajúca sova: veža z ceruziek a letiaca sovička
  sova: () => [[-18, 34, D.coral, D.coralL], [0, 44, D.sun, D.sunL], [18, 30, D.teal, D.tealL]].map(([x, h, c, l]) => `<path d="M${x - 8} 0V${-h}h16V0z" fill="${c}"/><path d="M${x - 7} -9V${-h + 1}h3.600V-9z" fill="${l}" stroke="none" opacity=".75"/>` + cary(`M${x - 3} -10V${-h}M${x + 3} -10V${-h}`, .45, 1.1) + tienP(`M${x + 3} ${-h + 1}h4.6V-9H${x + 3}z`)
      + `<path d="M${x - 8} -5.500h16V0h-16z" fill="${D.pink}" stroke-width="1.5"/><path d="M${x - 8.5} -10.500h17v5h-17z" fill="var(--dv-kamen-m)" stroke-width="1.3"/><path d="M${x - 7} -8h14" stroke-width=".9" opacity=".5"/>`
      + `<path d="M${x - 8} ${-h}L${x} ${-h - 13} ${x + 8} ${-h}q-2.7 2.6-5 0-3 2.6-6 0-2.3 2.6-5 0z" fill="${D.drevoL}"/>` + tienP(`M${x + 1} ${-h - 10}L${x + 7} ${-h}q-2 1.2-4 0z`) + `<path d="M${x - 3} ${-h - 8.2}L${x} ${-h - 13} ${x + 3} ${-h - 8.2}q-3 1.4-6 0z" fill="${x ? c : D.coralD}" stroke-width="1.2"/>`).join('')
    + `<g transform="translate(0 -76) scale(1.35)">${sovicka()}</g>`,
  // Nájdi tieň: divadielko, na plátne žltá hviezda a jej tmavý tieň s otáznikom
  tien: () => `<path d="M-32 0V-52h64V0z" fill="${D.coral}"/><path d="M-26 -50h52v35h-52z" fill="${D.sunL}"/><path d="M-26 -22q26 6 52 0v7h-52z" fill="${D.sun}" opacity=".5" stroke="none"/>` + hviezda(-10.5, -31, 11, D.sun, 1.8) + lesk('M-17 -33.6l4-.6', .95, 1.3) + hviezda(11, -31, 11, D.ink, 1.6) + txt(11, -26.8, 12, '?', 'var(--dv-biela)')
    + `<path d="M-32 -50h12c1 12-1.5 24-6 35h-6zM32 -50H20c-1 12 1.5 24 6 35h6z" fill="${D.violet}" stroke-width="1.6"/>` + cary('M-28.5 -48v31M-24.5 -48q.5 14-2 27M28.5 -48v31M24.5 -48q-.5 14 2 27', .4, 1.2) + `<path d="M-32 -27q4 1.6 9.4 .4l-.8 3.400q-4.6 1-8.6-.4zM32 -27q-4 1.6-9.4 .4l.8 3.400q4.6 1 8.6-.4z" fill="${D.sun}" stroke-width="1.1"/>`
    + `<path d="M-34 -48V-55Q-16 -56 -11 -61.5 0 -70 11 -61.5 16 -56 34 -55V-48z" fill="${D.violetD}"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${f1(-34 + i * 9.714)} -48.600q4.857 8 9.714 0z" fill="${i % 2 ? D.sun : D.violet}" stroke-width="1.3"/>`).join('') + hviezda(0, -58, 5.4, D.sun, 1.2) + lesk('M-30 -52.600q12-.4 18-4.6', .6, 1.3) + `<path d="M-24 -51.600h.1M-15 -52.400h.1M15 -52.400h.1M24 -51.600h.1" stroke="${D.sunL}" stroke-width="2.2"/>`
    + `<path d="M-34 -15h68V0h-68z" fill="${D.wood}"/><path d="M-36 -17.500h72v4h-72z" fill="${D.woodD}" stroke-width="1.6"/>` + cary('M-22 -13v12.600M-9 -13v12.600M4 -13v12.600M17 -13v12.600M-30 -7h4M8 -5h5M22 -8h5', .4) + tienP('M20 -13h13.400v12.600H20zM29 -54.600h4.400v5H29z') + lesk('M-34 -16.400h36', .55, 1) + `<path class="dv-noc" d="M-5 -58l-14 30h38L5 -58z" fill="${D.sunL}" opacity=".1" stroke="none"/>`,
  // Chytaj hviezdy: obláčik na stĺpoch, z neho padajú hviezdy do košíka
  hviezdy: () => `<path d="M-26 0V-66h3.4V0zM22.6 0V-66H26V0z" fill="${D.wood}"/><rect x="-29" y="-69" width="58" height="4" rx="1.5" fill="${D.woodD}"/>` + lesk('M-25 -3v-60', .5, 1)
    + `<path d="M-1 -65v5M10 -65v4" stroke-width="1.2"/><path d="M-14 -46c-6 0-7-8-2-10 0-6 7-8 11-4 2-5 11-6 14-1 5-2 11 1 10 6 5 1 6 9-1 9z" fill="${D.white}"/>` + tienP('M6 -51c5 0 10 1 12 5H4z') + lesk('M-12 -52q1-3 4-4', .6, 1.2)
    + hviezda(-6, -34, 5.6, D.sun, 1.2) + hviezda(9, -27, 4.8, D.sun, 1.2) + hviezda(-1, -21, 4.2, D.sun, 1.1) + cary('M-6 -44v4M9 -44v10M-1 -44v16', .5, 1.2)
    + `<path d="M-19 -16h38l-5 16h-28z" fill="${D.coral}"/>` + cary('M-17.6 -11h35.2M-16 -5.6h32M-10 -16l2 16M0 -16v16M10 -16l-2 16', .3) + tienP('M8 -15.6h11l-5 15.6H6z') + `<rect x="-20" y="-18" width="40" height="3.6" rx="1.6" fill="${D.coralD}"/>` + hviezda(4, -19.6, 3.6, D.sun, 1),
  // Zoraď čísla: tri kocky-domčeky 1, 2, 3
  poradie: () => [[-26, 22, D.sky, '1', D.violet], [0, 36, D.sun, '2', D.teal], [26, 50, D.coral, '3', D.violet]].map(([x, h, c, n, s]) => stena(x - 12, -h, 24, h, c) + podmur(x - 12, 24, 4) + strecha(x - 15, x + 15, -h + 1, x, -h - 12, s)
    + `<path d="M${x - 8} ${-h + 4}h16v15.500h-16z" fill="${D.card}" stroke-linejoin="round" stroke-width="1.8"/>` + txt(x, -h + 16.8, 14, n)).join('') + okno(20.5, -23, 11, 11, 1) + `<path d="M-24 -42q20-26 42-26" fill="none" stroke-width="1.5" stroke-dasharray=".1 4.2"/><path d="M15.5 -71.400l4.5 3.4-4.5 3.4" fill="none" stroke-width="1.6"/>` + dvere(0, D.sunD, 12) + kvietky([[-37, D.pink], [36, D.sun]]),
  // Ťukaj krtkov: krtko z kopčeka, ďalšie kopčeky s dierou
  krtko: () => `<path d="M-28 0c.4-7 3-9 5-12 3-1 4-4 8-5 9-4 21-4 30 0 4 1 5 4 8 5 2 3 4.6 5 5 12z" fill="${D.woodD}"/><path d="M-22 -4.500q0-5 5-5 3-3 6 .5 4 1 3 4.500zM10 -3.500q.4-4 4.6-4 4-1.5 5.4 4z" fill="${D.wood}" stroke="none"/>` + cary('M-24 -8l2-1.600M-6 -5l2 .8M3 -8l2-1M23 -8l-1.6-2M-13 -2h2M4 -3h2.4', .5) + tienP('M16 -16.400c4 1 5 4 7 4.6 2 3 4 5 4.6 11.400H17q3-9-1-16z') + lesk('M-24.6 -5.600c1-4 3.6-6.6 8-8.6', .35, 1.4)
    + `<ellipse cy="-14" rx="14.5" ry="3.8" fill="${D.ink}"/><path d="M-13 -13C-14 -48 14 -48 13 -13q-13 4-26 0z" fill="var(--dv-krtko)"/><path d="M-7.5 -11.800c-1-14 16-14 15 0q-7.5 1.6-15 0z" fill="var(--dv-krem)" stroke="none" opacity=".75"/>` + tienP('M4 -38.500c7 3 9 14 8.6 25.500l-4 1c1.6-10 0-19-4.6-26.500z') + lesk('M-9 -29a10 10 0 0 1 5-7.6', .5, 1.5) + `<path d="M-1.5 -39.500q-2.5-4-4-2.500M.5 -39.700q.4-4 3-3.6" fill="none" stroke-width="1.4"/>`
    + cary('M-6 -27.600l-7.6-1.400M-6 -26.400l-7.2 1.400M6 -27.600l7.6-1.400M6 -26.400l7.2 1.4', .7, 1) + `<ellipse cy="-28" rx="5.4" ry="3.8" fill="${D.pink}" stroke-width="1.4"/>` + lesk('M-2.6 -29.400q1-.9 2.4-.9', .95, 1.2) + oci(-6, -34, 2.2) + oci(6, -34, 2.2) + `<path d="M-2.4 -23.800h4.800v3.600q-2.4 1-4.8 0zM0 -23.800v3.8" fill="var(--dv-biela)" stroke-width="1"/>` + lic(-9.2, -26, 2) + lic(9.2, -26, 2)
    + `<path d="M-18 -13.600q-.6-4.6 4.4-5 4.6-.2 5 4.4-1.6 2.8-4.8 2.6-3.8 0-4.6-2zM18 -13.600q.6-4.6-4.4-5-4.6-.2-5 4.4 1.6 2.8 4.8 2.6 3.8 0 4.6-2z" fill="${D.pink}" stroke-width="1.3"/><path d="M-15.6 -14.600l-.6 3M-13 -14.800v3.200M-10.5 -14.600l.6 2.800M15.6 -14.600l.6 3M13 -14.800v3.200M10.5 -14.600l-.6 2.8" stroke-width="1"/>`
    + `<path d="M23 -11.500q-1-6 1.6-9.5" fill="none" stroke="${T.leafD}" stroke-width="1.5"/><path d="M23.4 -15q-4 0-4.6-3.6 4-.2 4.6 3.600z" fill="${T.leaf}" stroke-width="1"/>` + kvet5(25, -22.5, 3, D.sun, D.coral),
  // Čo je iné?: stánok so štyrmi kartami, tri rovnaké a jedna iná
  ine: () => kolik(-29, 48, D.woodD) + kolik(29, 48, D.woodD) + `<path d="M-32 -46h64v34h-64z" fill="${D.wood}"/>` + cary('M-32 -29h64', .5, 1.4)
    + [[-30, -44.5, 0], [1, -44.5, 0], [-30, -28, 0], [1, -28, 1]].map(([x, y, j]) => `<path d="M${x + 1} ${y + 1}h27v13.400h-27z" fill="${j ? D.sunL : D.card}" stroke-width="1.7"/><path d="M${x + 1.9} ${y + 11}h25.200v2.500h-25.200z" fill="${j ? D.sun : D.skyL}" stroke="none"/>` + (j ? hviezda(x + 14.5, y + 7.8, 6.4, D.violet, 1.3) + lesk(`M${x + 11.4} ${y + 6.6}l2-.4`, .9, 1) : jablko(x + 14.5, y + 8.6, 4.8))).join('')
    + `<path d="M-34 -13h68V0h-68z" fill="${D.wood}"/><path d="M-36 -14.500h72v3.600h-72z" fill="${D.woodD}" stroke-width="1.5"/>` + cary('M-22 -10.500V-.6M-8 -10.500V-.6M8 -10.500V-.6M22 -10.500V-.6M-31 -5h4M12 -4h5M26 -6h4', .4) + tienP('M18 -10.600h15.400v10H18z') + lesk('M-34 -13.500h34', .55, 1) + `<path d="M-6 -9.500H6v7.600H-6z" fill="${D.card}" stroke-width="1.3"/>` + txt(0, -2.6, 7.5, '?') + markiza(-36, 72, -60, 13, D.coral, 'var(--dv-biela)', 6),
  // Opakuj farby: veža so štvorfarebným kolesom
  opakuj: () => stena(-23, -58, 46, 58, D.skyL, 'kamen') + podmur(-23, 46) + strecha(-28, 28, -56, 0, -80, D.violet)
    + `<circle cy="-34" r="21" fill="${D.woodD}"/><path d="M0 -34H-19A19 19 0 0 1 0 -53z" fill="${D.coral}"/><path d="M0 -34V-53A19 19 0 0 1 19 -34z" fill="${D.sun}"/><path d="M0 -34H19A19 19 0 0 1 0 -15z" fill="${D.sky}"/><path d="M0 -34V-15A19 19 0 0 1 -19 -34z" fill="${D.teal}"/><circle cy="-34" r="5.4" fill="${D.card}"/>`
    + lesk('M-14 -39a14 14 0 0 1 9-9', .9, 1.8) + `<circle class="dv-noc" cx="7" cy="-43" r="14" fill="${D.sunL}" opacity=".15" stroke="none"/>` + dvere(0, D.violetD, 11),
  // Počítanie bublín: fontána a bubliny s číslami
  bubliny: () => MALE.fontana() + [[-17, -48, 10, '7'], [9, -60, 9, '12'], [23, -40, 7.4, '5']].map(([x, y, r, n]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${D.skyL}" stroke-width="1.8"/>` + txt(x, f1(y + r * .38), f1(r * (n.length > 1 ? .95 : 1.15)), n) + lesk(`M${f1(x - r * .62)} ${f1(y - r * .2)}a${f1(r * .7)} ${f1(r * .7)} 0 0 1 ${f1(r * .45)} ${f1(-r * .5)}`, .9, 1.4)).join('') + `<circle cx="-4" cy="-62" r="2.4" fill="${D.skyL}" stroke-width="1.1"/>`,
  // Poskladaj slovo: polica s písmenkovými kockami S O V A
  slovo: () => stena(-30, -42, 60, 42, D.sunL, 'drevo') + podmur(-30, 60) + strecha(-36, 36, -40, 0, -62, D.wood) + `<circle cy="-49" r="4" fill="${T.okno}" stroke-width="1.5"/>`
    + `<rect x="-28" y="-22" width="56" height="3.4" rx="1.4" fill="${D.woodD}"/>` + [['S', -20, -6, D.sky], ['O', -7, 5, D.sun], ['V', 7, -4, D.card], ['A', 20, 6, D.coral]].map(([c, x, a, f]) => karta(x - 6, -35, 12, 13, a, f, txt(x, -25, 10, c))).join('') + dvere(0, D.violetD, 16),
  // Skladačka: priečelie z dielikov skladačky, jeden dielik letí
  skladacka: () => strecha(-34, 34, -52, 0, -72, D.violet) + `<rect x="-28" y="-52" width="28" height="26" fill="${D.sky}"/><rect x="-28" y="-26" width="28" height="26" fill="${D.sun}"/><rect x="0" y="-26" width="28" height="26" fill="${D.teal}"/><rect x="0" y="-52" width="28" height="26" fill="var(--dv-biela)" opacity=".5" stroke-dasharray="4 3" stroke-width="1.6"/>`
    + `<circle cx="-14" cy="-26" r="4.4" fill="${D.sky}"/><circle cx="0" cy="-13" r="4.4" fill="${D.sun}"/><circle cx="-14" cy="-26" r="4.4" fill="none"/>` + tienP('M18 -26h10V0H18z') + lesk('M-25 -3v-46', .55) + okno(-20, -46, 12, 12) + dvere(14, D.violetD, 15)
    + karta(26, -76, 20, 20, 14, D.coral, '') + `<circle cx="26" cy="-66" r="4.4" fill="${D.coral}" transform="rotate(14 36 -66)"/>` + cary('M48 -60q4 4 2 10', .5, 1.2),
  // Do košíkov: trhový stánok s pásikavou markízou a troma košíkmi
  kosiky: () => kolik(-31, 46, D.woodD) + kolik(31, 46, D.woodD) + `<rect x="-35" y="-22" width="70" height="22" rx="2" fill="${D.wood}"/>` + cary('M-34 -11h68M-16 -22v11M6 -11v11M22 -22v11', .3) + tienP('M16 -21.4h19V0H16z') + lesk('M-32 -3v-16', .5)
    + [[-21, D.coral, D.coral], [0, D.leaf, D.sun], [21, D.violet, D.violet]].map(([x, a, b]) => `<circle cx="${x - 4.4}" cy="-28" r="4.8" fill="${a}" stroke-width="1.3"/><circle cx="${x + 4}" cy="-29.4" r="4.8" fill="${b}" stroke-width="1.3"/><circle cx="${x}" cy="-31.4" r="4.2" fill="${a}" stroke-width="1.3"/>` + lesk(`M${x - 6} -30a2.4 2.4 0 0 1 1.6-2`, .8, 1)
      + `<path d="M${x - 10.5} -27h21l-3 11h-15z" fill="${D.sunD}"/>` + cary(`M${x - 9.6} -22h19.2M${x - 4} -27l1 11M${x + 4} -27l-1 11`, .4, 1) + `<path d="M${x - 9} -27q9-9 18 0" fill="none" stroke="${D.woodD}" stroke-width="1.6"/>`).join('')
    + markiza(-38, 76, -60, 15, D.teal, 'var(--dv-biela)', 5) + `<rect x="-12" y="-75" width="24" height="13" rx="3" fill="${D.card}"/>` + jablko(-4, -68.6, 3.8) + `<circle cx="5" cy="-68.6" r="3.8" fill="${D.leaf}" stroke-width="1.2"/><path d="M-12 -62v-2M12 -62v-2" stroke-width="1.4"/>`,
  // Kto sa skryl?: pozorovateľňa s lupou a krík, z ktorého kukajú oči
  skryte: () => `<path d="M-18 0l8-44h4L-14 0zM18 0l-8-44h-4L14 0z" fill="${D.wood}"/><path d="M-14 -14h28M-12 -28h24" stroke="${D.woodD}" stroke-width="3"/>`
    + stena(-17, -66, 34, 24, D.wood, 'doska') + `<rect x="-11" y="-61" width="22" height="11" rx="2" fill="${T.okno}"/>` + strecha(-23, 23, -64, 0, -82, D.leafD, false)
    + `<g transform="translate(24 -66)"><circle r="13" fill="${D.skyL}" stroke-width="3.2"/>${lesk('M-7 -4a7.4 7.4 0 0 1 5.4-5', .9, 2)}<path d="M9 9.6l9 11" stroke-width="6.4"/><path d="M9 9.6l9 11" stroke="${D.coral}" stroke-width="2.8"/></g>`
    + `<path d="M-42 0c-6-10 0-21 10-19 3-10 17-10 21-1 8-2 14 7 11 14 3 1 3 6 0 6z" fill="${T.leaf}"/>` + tienP('M-14 -12c3 3 4 8 0 12h-6z') + lesk('M-36 -11c1-4 4-6 7-7', .7, 1.6) + `<circle cx="-30" cy="-10" r="4.6" fill="var(--dv-biela)" stroke-width="1.1"/><circle cx="-19.6" cy="-10" r="4.6" fill="var(--dv-biela)" stroke-width="1.1"/>` + oci(-29.2, -9.4, 2.2) + oci(-18.8, -9.4, 2.2),
  // Slabikový vláčik: rušeň a vagóniky MA a LA na koľajniciach
  slabiky: () => { const kolo = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${D.violetD}" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="${f1(r * .42)}" fill="${D.sun}" stroke-width="1"/>`;
    return `<path d="M-46 0h94" stroke-width="2.6"/>` + cary('M-42 0v2M-30 0v2M-18 0v2M-6 0v2M6 0v2M18 0v2M30 0v2M42 0v2', .5, 1.6) + `<path d="M-16 -9h6M13 -9h6" stroke-width="3.2"/>`
      + `<path d="M-45 -1.500l4-7h8v7z" fill="${D.sun}" stroke-width="1.5"/><path d="M-42.5 -8V-20q0-6 6-6h10V-8z" fill="${D.coral}"/><path d="M-36 -25.600v17M-31 -25.600v17" stroke="${D.sun}" stroke-width="1.7"/><circle cx="-42.5" cy="-17" r="2.9" fill="${D.sunL}" stroke-width="1.3"/>` + lesk('M-39.6 -21.500q.4-2 2-2.2', .8, 1.2)
      + `<path d="M-39.5 -26V-36l-2.5-6h11l-2.5 6v10z" fill="${D.violetD}" stroke-width="1.7"/><path d="M-43 -44.500h13v3.400h-13z" fill="${D.sun}" stroke-width="1.4"/><path d="M-28 -8V-37h13V-8z" fill="${D.coral}"/><path d="M-30.5 -41q9-3.6 18 0v4.400h-18z" fill="${D.violet}" stroke-width="1.7"/><path d="M-25.6 -33h8.200v10h-8.200z" fill="${T.okno}" stroke-width="1.5"/><path d="M-25.6 -23h8.2" stroke="${D.sun}" stroke-width="2"/>` + lesk('M-23.6 -27l3-4M-28.6 -39.600q6-1.6 10-1.2', .9, 1.2) + tienP('M-17 -36h1.600V-8.600H-17zM-42 -12h13v3.400h-13z') + dym(-36.5, -47)
      + [[-12, D.sun, 'MA', D.sunD], [17, D.teal, 'LA', D.tealD]].map(([x, c, t, d]) => `<path d="M${x} -7V-29h27V-7z" fill="${c}"/><path d="M${x - 1} -32h29v3.600H${x - 1}zM${x - 1} -10h29v3.600H${x - 1}z" fill="${d}" stroke-width="1.4"/>` + tienP(`M${x + 21} -28h5.500v17.600h-5.500z`) + `<path d="M${x + 2.5} -26.600h22v14.600h-22z" fill="${D.card}" stroke-width="1.5"/>` + txt(x + 13.5, -14.4, 13, t) + lesk(`M${x + 1} -30.800h12`, .7, 1) + kolo(x + 6.5, -4, 4) + kolo(x + 20.5, -4, 4)).join('')
      + kolo(-36.5, -4.4, 4.2) + kolo(-22, -5.6, 5.4) + `<path d="M-36.5 -4.400L-22 -5.6" stroke="${D.sand}" stroke-width="1.7"/>`; },
  // I alebo Y?: škola so zvoničkou a veľkou tabuľou i / y
  ypsilon: () => stena(-30, -44, 60, 44, D.skyL) + podmur(-30, 60) + strecha(-36, 36, -42, 0, -64, D.coral) + `<rect x="-6" y="-79" width="12" height="16" fill="var(--dv-biela)"/><path d="M-9 -78L0 -89 9 -78z" fill="${D.coralD}"/><path d="M-3 -65a3 3 0 0 1 6 0v-6a3 3 0 0 0-6 0z" fill="${D.sun}" stroke-width="1.2"/>`
    + `<rect x="-28" y="-40" width="40" height="27" rx="2" fill="${D.wood}"/><rect x="-25.4" y="-37.4" width="34.8" height="21.8" rx="1" fill="${D.leafD}"/>` + txt(-17, -20, 21, 'i', 'var(--dv-biela)') + txt(0, -21, 21, 'y', D.sun) + dvere(21, D.violetD, 13),
  // Cestička: domček s mapou a smerovníkom, šípky na chodníku
  cesticka: () => stena(-28, -42, 48, 42, D.sunL) + podmur(-28, 48) + strecha(-33, 25, -40, -4, -62, D.teal) + `<rect x="-26" y="-38" width="30" height="24" rx="2" fill="var(--dv-biela)"/>`
    + `<path d="M-21 -19V-27h11v-6h9" fill="none" stroke="${D.coral}" stroke-width="2.6" stroke-dasharray="1 4"/><circle cx="-21" cy="-19" r="3" fill="${D.leaf}" stroke-width="1.1"/><path d="M-2 -36.6l4 3.6-4 3.6z" fill="${D.coral}" stroke-width="1"/>` + dvere(12, D.woodD, 13)
    + `<path d="M32 0v-62" stroke="${D.woodD}" stroke-width="3.6"/><path d="M32 -60h16l6 6-6 6H32z" fill="${D.coral}"/><path d="M32 -44H18l-6 6 6 6h14z" fill="${D.violet}"/><path d="M43 -57l3 3-3 3M21 -41l-3 3 3 3" fill="none" stroke="var(--dv-biela)" stroke-width="1.8"/>`,
  // Koľko je hodín?: hodinová veža s veľkým ciferníkom
  hodiny: () => stena(-20, -76, 40, 76, D.violetL, 'kamen') + podmur(-20, 40) + `<path d="M-20 -74h5V-5h-5zM15 -74h5V-5h-5z" fill="${D.sand}" stroke-width="1.5"/>` + cary('M-20 -60h5M-20 -46h5M-20 -32h5M-20 -18h5M15 -60h5M15 -46h5M15 -32h5M15 -18h5', .4) + strecha(-25, 25, -74, 0, -102, D.violet)
    + `<circle cy="-50" r="18.5" fill="${D.sun}"/><circle cy="-50" r="15" fill="var(--dv-biela)" stroke-width="1.7"/><path d="M-10.6 -60.600a15 15 0 0 0 0 21.200q-2-10.6 0-21.200z" fill="${D.sky}" opacity=".25" stroke="none"/>` + lesk('M-15 -59.500a17 17 0 0 1 6-6', .8, 1.4) + txt(0, -38, 7, '6') + txt(0, -56, 7, '12') + txt(10.8, -47.6, 7, '3') + txt(-10.8, -47.6, 7, '9') + `<path d="M6.5 -61.300l-.5.900M11.3 -56.500l-.9.500M11.3 -43.500l-.9-.5M6.5 -38.700l-.5-.9M-6.5 -38.700l.5-.9M-11.3 -43.500l.9-.5M-11.3 -56.500l.9.500M-6.5 -61.300l.5.9" stroke-width="1.3"/>`
    + `<path d="M0 -50l-5.6-5.6" stroke="${D.violet}" stroke-width="2.9"/><path d="M0 -50l7.6 3.8" stroke="${D.coral}" stroke-width="2.5"/><circle cy="-50" r="2" fill="${D.ink}" stroke="none"/><circle class="dv-noc" cy="-50" r="22" fill="${D.sunL}" opacity=".11" stroke="none"/><path d="M-6 -29.500h12v5.500h-12z" fill="${T.okno}" stroke-width="1.4"/><path d="M0 -29.500v5.5" stroke-width="1"/>` + dvere(0, D.coralD, 15) + kvietky([[-15, D.sun], [15, D.pink]]),
});

/* ---------- nábytok (vnútri domčeka) ---------- */
Object.assign(NAB, {
  postel: (c = D.sky) => `<rect x="-31" y="-36" width="9" height="36" rx="3" fill="${D.wood}"/><path d="M-26.5 -28.5c-2-2.4-1.6-5 0-5 .8 0 1.2.6 1.2 1.2 0-.6.4-1.2 1.2-1.2 1.6 0 2 2.6 0 5z" fill="${D.coral}" stroke-width=".8" transform="translate(-1 0)"/><rect x="25" y="-22" width="6" height="22" rx="2.4" fill="${D.wood}"/><rect x="-26" y="-14" width="56" height="12" rx="2.6" fill="${D.wood}"/>`
    + cary('M-24 -8h52', .3) + tienP('M18 -13.4h12V-2H18z') + `<rect x="-22" y="-22" width="50" height="9" rx="4" fill="${D.card}"/><path d="M-6 -23.4h33a2 2 0 0 1 2 2v7.4h-35z" fill="${c}"/>` + [[0, -19], [8, -16], [16, -19], [24, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="var(--dv-biela)" stroke="none" opacity=".8"/>`).join('')
    + `<rect x="-21" y="-29" width="14" height="8.4" rx="4" fill="var(--dv-biela)"/><path d="M-14 -27v3" stroke-width=".9" opacity=".5"/>` + lesk('M-28.6 -4v-28', .5, 1.2) + `<path d="M-2 0v-2M28 0v-2" stroke-width="2.4"/>`,
  stol: (c = D.wood) => `<path d="M-18 0V-21h3.4V0zM14.6 0V-21H18V0z" fill="${tm(c, D.woodD)}"/><rect x="-24" y="-27" width="48" height="6.4" rx="2" fill="${c}"/>` + lesk('M-21 -25.4h28', .6, 1.2) + tienP('M10 -26.4h13.4V-21H10z')
    + `<path d="M-6 -27l-1.4-7h7l-1.4 7z" fill="${D.skyL}"/><path d="M-3.6 -34v-6M-3.6 -38l-3 -2M-3.6 -37l3-2.4" stroke="${T.leafD}" stroke-width="1.2"/>` + kvet5(-3.6, -41, 2.6, D.coral) + `<rect x="7" y="-31" width="8" height="4" rx="1" fill="${D.sunL}" stroke-width="1"/><path d="M15 -30h1.6v2h-1.6" fill="none" stroke-width="1"/>`,
  stolicka: (c = D.coral) => `<path d="M-7 0V-13h2.6V0zM4.4 0V-13H7V0zM4.4 -16V-32H7v16z" fill="${tm(c, D.coralD)}"/><rect x="-1" y="-31" width="7" height="3" rx="1" fill="${c}" stroke-width="1"/><rect x="-1" y="-25" width="7" height="3" rx="1" fill="${c}" stroke-width="1"/><rect x="-9" y="-16.6" width="18" height="4" rx="1.8" fill="${c}"/>` + lesk('M-7 -15.6h10', .6, 1),
  lampa: (c = D.sunL) => `<circle class="dv-noc" cy="-48" r="20" fill="${D.sunL}" opacity=".14" stroke="none"/><ellipse cy="-1.4" rx="8" ry="2.4" fill="${D.violetD}"/><path d="M-1.2 -2V-44h2.4V-2z" fill="${D.violetD}"/><path d="M-11 -44h22l-5-14h-12z" fill="${c}"/>` + cary('M-6 -44l1.6-14M0 -44v-14M6 -44l-1.6-14', .3, 1) + tienP('M3 -58h3l5 14H5z') + lesk('M-8 -45.4l3.6-11', .7, 1.2) + `<path d="M3 -44v5" stroke-width="1"/><circle cx="3" cy="-38.4" r="1" fill="${D.sun}" stroke-width=".7"/>`,
  polica: (c = D.wood) => `<rect x="-21" y="-52" width="42" height="52" rx="2" fill="${c}"/><rect x="-18" y="-49" width="36" height="21" fill="${tm(c, D.woodD)}" opacity=".55" stroke="none"/><rect x="-18" y="-24" width="36" height="21" fill="${tm(c, D.woodD)}" opacity=".55" stroke="none"/><path d="M-21 -26h42M-21 -2h42" stroke-width="2"/>`
    + [[-16, 5, 19, D.coral], [-10.6, 5, 16, D.teal], [-5.2, 6, 20, D.sun], [1.2, 4.4, 17, D.violet]].map(([x, w, h, f]) => `<rect x="${x}" y="${-28 - h}" width="${w}" height="${h}" rx="1" fill="${f}" stroke-width="1.3"/><path d="M${x + .8} ${-28 - h + 3}h${w - 1.6}" stroke-width=".9" opacity=".5"/>`).join('') + `<path d="M7 -28l7-16 3.4 1.4-7 15z" fill="${D.leaf}" stroke-width="1.3"/>`
    + `<circle cx="-10" cy="-10" r="6.6" fill="${D.sky}"/>` + lesk('M-13.6 -12a4 4 0 0 1 2.6-3', .8, 1.2) + `<path d="M3 -3l-1-8h11l-1 8z" fill="${D.coral}" stroke-width="1.2"/><path d="M7.6 -11c-3-4-2-8 0-9 1 3 1 6 0 9 1-3 3-5 5-5 0 3-2 5-5 5" fill="${D.leaf}" stroke-width="1.1"/>` + tienP('M14 -51.4h6.4V-1H14z'),
  koberec: (c = D.coral) => `<path d="M-36 -2.4h-3M-36 0l-3 1M36 -2.4h3M36 0l3 1" stroke-width="1.2"/><ellipse cy="-2" rx="35" ry="6.4" fill="${sv(c, D.coralL)}"/><ellipse cy="-2" rx="27" ry="4.4" fill="none" stroke="${c}" stroke-width="2.2"/><ellipse cy="-2" rx="15" ry="2.4" fill="${c}" stroke="none" opacity=".6"/>` + [-20, -8, 8, 20].map(x => `<circle cx="${x}" cy="-2" r="1.2" fill="${c}" stroke="none"/>`).join(''),
  obraz: () => `<path d="M0 -17l-9 6M0 -17l9 6" stroke-width="1"/><circle cy="-17" r="1.1" fill="${D.ink}" stroke="none"/><rect x="-15" y="-12" width="30" height="23" rx="2" fill="${D.sunD}"/><rect x="-12" y="-9" width="24" height="17" rx="1" fill="${D.skyL}"/><path d="M-11 7l7-9 5 6 4-4 6 7z" fill="${D.leaf}" stroke-width="1.3"/><circle cx="6" cy="-4" r="2.5" fill="${D.coral}" stroke-width="1.1"/>` + lesk('M-13 9V-10', .5, 1),
  kvetinac: (c = D.coral) => `<path d="M0 -12c-9-7-12-18-6-23 2 6 5 11 6 23 0-10 4-19 11-21 2 8-2 15-11 21" fill="${D.leaf}"/><path d="M0 -12c-6-2-12-1-14 3 5 2 10 1 14-3z" fill="${T.leafD}" stroke-width="1.1"/>` + cary('M-5 -28q2 6 5 14M7 -30q-3 6-7 16', .3, 1) + kvet5(-6, -34, 3.2, D.pink) + `<path d="M-9 0l-2-11h22l-2 11z" fill="${c}"/><rect x="-12" y="-14" width="24" height="4" rx="1.4" fill="${tm(c, D.coralD)}"/>` + tienP('M4 -10h6l-2 10H4z') + lesk('M-7.6 -2l-1.4-7', .6, 1.2),
  akvarium: () => `<rect x="-21" y="-30" width="42" height="28" rx="4" fill="${D.skyL}"/><path d="M-20.4 -24h40.8" stroke="${D.sky}" stroke-width="2.4"/><path d="M-20 -6q5-3 10 0t10 0 10 0 10 0v3h-40z" fill="${D.sand}" stroke-width="1.1"/>`
    + `<path d="M12 -5c0-6-3-8-1-15M15 -5c0-4 2-6 1-11" fill="none" stroke="${D.leaf}" stroke-width="2"/><path d="M-8 -15c4-5 10-5 12 0-2 5-8 5-12 0zM-8 -15l-4-3v6z" fill="${D.sun}" stroke-width="1.3"/>` + oko(.6, -15.6, 1) + `<path d="M6 -22c3-3 6-3 7 0-1 3-4 3-7 0zM6 -22l-2.4-1.8v3.6z" fill="${D.coral}" stroke-width="1.1"/>`
    + `<circle cx="-14" cy="-20" r="1.4" fill="var(--dv-biela)" stroke-width=".7"/><circle cx="-12" cy="-25" r="1" fill="var(--dv-biela)" stroke-width=".6"/>` + lesk('M-17 -8v-14', .8, 1.4) + `<rect x="-23" y="-3" width="46" height="3" rx="1.2" fill="${D.woodD}"/>`,
  kreslo: (c = D.violet) => `<rect x="-15" y="-36" width="30" height="20" rx="7" fill="${c}"/><circle cx="-5" cy="-27" r="1" fill="${tm(c, D.violetD)}" stroke="none"/><circle cx="5" cy="-27" r="1" fill="${tm(c, D.violetD)}" stroke="none"/><path d="M-17 -2V-19h34V-2z" fill="${c}"/><rect x="-14" y="-21" width="28" height="7" rx="3.4" fill="${sv(c, D.violetL)}"/>`
    + `<rect x="-23" y="-24" width="9" height="20" rx="4.4" fill="${tm(c, D.violetD)}"/><rect x="14" y="-24" width="9" height="20" rx="4.4" fill="${tm(c, D.violetD)}"/>` + lesk('M-12 -33q3-2 6-2', .6, 1.4) + `<path d="M-18 0v-4M18 0v-4" stroke="${D.woodD}" stroke-width="2.6"/>`,
  globus: () => `<path d="M-8 0h16M0 0v-7" stroke-width="2.6"/><path d="M-13 -21a13 13 0 0 0 20 11" fill="none" stroke="${D.sunD}" stroke-width="2"/><circle cy="-21" r="11.4" fill="${D.sky}"/><path d="M-7 -27c4 0 6 4 2 6s0 6 4 6M3 -31c2 2 6 2 6 6-2 0-3 2-5 1" fill="${D.leaf}" stroke-width="1.2"/>` + tienP('M4 -31a11.4 11.4 0 0 1 0 20 13 13 0 0 0 0-20z') + lesk('M-8 -25a8 8 0 0 1 4-4.6', .9, 1.4),
  dalekohlad: () => `<path d="M-11 0l11-18 11 18M0 -18v18" stroke="${D.woodD}" stroke-width="2.4" fill="none"/><path d="M-17 -22l26-14 4 7-26 14z" fill="${D.violetD}"/><path d="M-6 -27.6l3.6 6.8M2 -32l3.6 6.8" stroke="${D.sun}" stroke-width="1.8"/><path d="M9 -36l7-4 4 7-7 4z" fill="${D.violet}"/><ellipse cx="-16.6" cy="-18.6" rx="1.6" ry="3.4" fill="${D.skyL}" stroke-width="1" transform="rotate(-28 -16.6 -18.6)"/>` + lesk('M-12 -24l18-10', .5, 1.2),
  // nové kusy 5.1 viz
  skrina: (c = D.wood) => `<rect x="-19" y="-56" width="38" height="54" rx="2.4" fill="${c}"/><rect x="-21" y="-59" width="42" height="4.4" rx="1.6" fill="${tm(c, D.woodD)}"/><path d="M0 -55v52" stroke-width="1.6"/>` + [-16, 3].map(x => `<rect x="${x}" y="-51" width="13" height="18" rx="1.6" fill="none" stroke-width="1.1" opacity=".5"/><rect x="${x}" y="-29" width="13" height="22" rx="1.6" fill="none" stroke-width="1.1" opacity=".5"/>`).join('')
    + `<circle cx="-3" cy="-30" r="1.4" fill="${D.sun}" stroke-width=".8"/><circle cx="3" cy="-30" r="1.4" fill="${D.sun}" stroke-width=".8"/>` + tienP('M8 -54.6h10V-2.6H8z') + lesk('M-16.6 -5v-46', .5, 1.2) + `<path d="M-16 0v-2.4M16 0v-2.4" stroke-width="2.4"/><path d="M-5 -60c0-6 10-6 10 0" fill="${D.coral}" stroke-width="1.2"/>`,
  krb: () => `<rect x="-24" y="-46" width="48" height="46" rx="2" fill="${T.stone}"/>` + cary(tehly(-24, -46, 48, 46, 6, 10), .3) + `<rect x="-27" y="-50" width="54" height="5" rx="1.6" fill="${D.wood}"/><path d="M-14 0v-18a14 12 0 0 1 28 0V0z" fill="${D.ink}"/>`
    + `<circle cy="-10" r="13" fill="${D.sun}" opacity=".22" stroke="none"/><path d="M-8 -3c-2-6 2-9 3-14 3 3 3 6 3 8 1-4 3-6 3-10 4 4 6 9 5 13z" fill="${D.coral}" stroke-width="1.1"/><path d="M-3 -3c-1-3 1-5 2-7 1 2 2 3 2 4 1-1 1-2 2-3 1 2 2 4 1 6z" fill="${D.sun}" stroke-width=".9"/>`
    + `<rect x="-11" y="-4" width="22" height="3.4" rx="1.6" fill="${D.woodD}" stroke-width="1.1"/>` + tienP('M12 -45.4h11.4V0H12z') + `<rect x="-20" y="-56" width="6" height="6" rx="1" fill="${D.sunD}" stroke-width="1.1"/><path d="M9 -50l1.6-6h5l1.6 6z" fill="${D.skyL}" stroke-width="1.1"/>`,
  macko: (c = D.wood) => `<circle cx="-8" cy="-31" r="4" fill="${c}"/><circle cx="8" cy="-31" r="4" fill="${c}"/><circle cx="-8" cy="-31" r="1.8" fill="${D.pink}" stroke="none"/><circle cx="8" cy="-31" r="1.8" fill="${D.pink}" stroke="none"/>`
    + `<ellipse cx="-9" cy="-3.4" rx="5" ry="3.6" fill="${c}"/><ellipse cx="9" cy="-3.4" rx="5" ry="3.6" fill="${c}"/><ellipse cy="-11" rx="10" ry="10" fill="${c}"/><ellipse cy="-9" rx="5.6" ry="6" fill="${sv(c, 'var(--dv-krem)')}" stroke="none" opacity=".85"/><ellipse cx="-11" cy="-13" rx="3" ry="5" fill="${c}" transform="rotate(25 -11 -13)"/><ellipse cx="11" cy="-13" rx="3" ry="5" fill="${c}" transform="rotate(-25 11 -13)"/>`
    + `<circle cy="-26" r="8.6" fill="${c}"/><ellipse cy="-23" rx="4" ry="3" fill="${sv(c, 'var(--dv-krem)')}"/><ellipse cy="-24.4" rx="1.6" ry="1.1" fill="${D.ink}" stroke="none"/>` + oko(-3.4, -28.4, 1.3) + oko(3.4, -28.4, 1.3) + licko(-5.6, -24) + licko(5.6, -24)
    + `<path d="M-5 -17.6l5 2.4 5-2.4-1.6 4-3.4-1.6-3.4 1.6z" fill="${D.coral}" stroke-width="1"/>` + tienP('M4 -18c5 2 7 6 6 11-1 3-3 5-6 5z') + lesk('M-6 -31a6 6 0 0 1 3.6-2.6', .6, 1.2),
  kukucka: (c = D.wood) => `<path d="M-2 0v-14M2 0v-14" stroke-width="1"/><circle cx="-2" cy="-4" r="2.4" fill="${D.sun}" stroke-width="1"/><path d="M2 -9l-1.6 3h3.2z" fill="${D.sun}" stroke-width=".9"/><path d="M-13 -14V-40h26v26z" fill="${c}"/><path d="M-17 -38L0 -52 17 -38z" fill="${tm(c, D.woodD)}"/>`
    + `<path d="M-15 -38q-3 3 0 6M15 -38q3 3 0 6" fill="none" stroke="${T.leafD}" stroke-width="1.6"/><circle cy="-28" r="8" fill="var(--dv-biela)" stroke-width="1.6"/><path d="M0 -28v-5.4M0 -28l4 2" stroke-width="1.6"/><circle cy="-28" r="1" fill="${D.ink}" stroke="none"/>`
    + `<rect x="-4" y="-46" width="8" height="6" rx="1" fill="${D.ink}"/><path d="M-1 -43c0-2 2-3 4-2l2-.6-1 1.4c0 2-2 3-4 3z" fill="${D.sun}" stroke-width=".8"/>` + tienP('M6 -39.4h6.6V-14H6z') + lesk('M-11 -16v-21', .5, 1.1),
  hracky: (c = D.coral) => `<circle cx="-8" cy="-22" r="7" fill="${D.sky}"/><path d="M-15 -22h14M-8 -29q-4 7 0 14" fill="none" stroke="var(--dv-biela)" stroke-width="1.6"/>` + `<rect x="2" y="-30" width="10" height="10" rx="1.6" fill="${D.sun}" transform="rotate(-10 7 -25)"/>` + txt(7, -21.8, 7.6, 'A') + `<path d="M13 -18l3-14" stroke="${D.woodD}" stroke-width="1.6"/><path d="M15.4 -32l4-2-2 4z" fill="${D.violet}" stroke-width="1"/>`
    + `<path d="M-20 0V-17h40V0z" fill="${c}"/><path d="M-21 -17h42v-4.6h-42z" fill="${tm(c, D.coralD)}"/>` + cary('M-20 -9h40', .3) + tienP('M10 -16.4h10V0H10z') + lesk('M-18 -3v-11', .55, 1.2) + `<rect x="-4" y="-12" width="8" height="5" rx="1.2" fill="${D.sun}" stroke-width="1.1"/>` + hviezda(-12, -8, 3, D.sun, .9) + hviezda(13, -8, 3, D.sun, .9),
});
const miesto = (x, y, rx = 22, aktivne) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .32}" fill="${aktivne ? D.sun : D.white}" fill-opacity="${aktivne ? .55 : .45}" stroke="${aktivne ? D.sunD : D.white}" stroke-width="2.2" stroke-dasharray="5 4"/>`;

/* ---------- rozhranie ---------- */
const SKUPINY = {
  dom: DOM, strom: STROM, mala: MALE, zver: ZVER, hra: HRA, nab: NAB, obl: OBL,
};
const ZOZNAM = {
  domov: ['domov'],
  domcek: ['stan', 'chalupka', 'hrib', 'stodola', 'vezicka', 'mlyn', 'zamocek', 'iglu', 'zvonica', 'sklenik'],
  strom: ['ker', 'gulaty', 'smrek', 'breza', 'jablon', 'jesen', 'ceresna', 'palma'],
  kvet: ['kvety', 'huby', 'tulipany', 'slnecnica', 'zahradka'],
  plot: ['kamen_cesta', 'plot', 'zivyplot', 'mostik'],
  zvieratko: ['sliepka', 'kacka', 'zajac', 'jez', 'macka', 'ovca', 'pes', 'krava', 'budka'],
  ozdoba: ['schranka', 'sud', 'kamene', 'seno', 'vlajocky', 'lampa', 'lavicka', 'lucerny', 'strasiak', 'hojdacka', 'studna', 'jazierko', 'fontana', 'socha', 'snehuliak', 'ul', 'lampas', 'obluk', 'piesok', 'rybnik', 'vtacibudka', 'polienka', 'vozik', 'vetrnik'],
  nabytok: ['kvetinac', 'stolicka', 'obraz', 'koberec', 'nab.lampa', 'stol', 'globus', 'kreslo', 'postel', 'polica', 'akvarium', 'dalekohlad', 'skrina', 'krb', 'macko', 'kukucka', 'hracky'],
  hra: ['pexeso', 'pocitaj', 'iny', 'hadaj', 'tien', 'sova', 'hviezdy', 'poradie', 'krtko', 'ine', 'opakuj', 'bubliny', 'slovo', 'skladacka', 'kosiky', 'skryte', 'slabiky', 'ypsilon', 'cesticka', 'hodiny'],
  budova: ['ihrisko', 'kaviaren', 'majak', 'hvezdaren', 'kniznica', 'dielna', 'altanok'],
  oblacik: ['oblak1', 'oblak2', 'oblak3'],
  ina: ['lesenie', 'prazdne', 'mudrost', 'rybka'],
};
function najdi(kluc) {
  const [g, n] = kluc.includes('.') ? kluc.split('.') : [null, kluc];
  for (const k of (g ? [g] : ['dom', 'strom', 'mala', 'zver', 'hra', 'nab', 'obl'])) if (SKUPINY[k] && SKUPINY[k][n]) return { skupina: k, f: SKUPINY[k][n] };
  return null;
}
const OKNA = ['stvorec', 'okruhle', 'oblukove'], KOMINY = ['maly', 'siroky', 'ziadny'], SEZONY = ['jar', 'leto', 'jesen', 'zima'];
const SEZ = { jar: 'var(--dv-lis-l)', leto: T.leaf, jesen: D.sunD, zima: 'var(--dv-sneh)' }, SEZ_CER = { jar: D.pink, leto: T.leaf, jesen: D.sunD, zima: 'var(--dv-sneh)' };
const KORUNA = { gulaty: [0, -43, 20, 17], jablon: [0, -43, 20, 17], jesen: [0, -43, 20, 17], ceresna: [0, -47, 20, 14], breza: [0, -47, 14, 19], ker: [0, -11, 16, 8] };
/* ročné obdobie stromu: farba koruny (v telo) a drobnosti pred a za stromom: jar kvietky, jeseň lístie na zemi, zima sneh a holé konáre */
function sezona(k, sez) {
  const kor = KORUNA[k]; if (!kor || !SEZONY.includes(sez)) return ['', ''];
  const [cx, cy, rx, ry] = kor; let pred = '', po = '';
  if (sez === 'jar' && k !== 'ceresna' && k !== 'ker') po = [200, 262, 325, 25, 95].map((a, i) => { const r = a * Math.PI / 180; return kvet5(+f1(cx + rx * .62 * Math.cos(r)), +f1(cy + ry * .62 * Math.sin(r)), 2.6, i % 2 ? 'var(--dv-biela)' : D.pink); }).join('');
  if (sez === 'jesen') { if (k !== 'jesen' && k !== 'ker') pred = listJ(-rx + 1, -1, 24, D.coral) + listJ(+f1(rx * .55), 0, -30, D.sun) + listJ(rx - 4, -2.5, 65, D.sunD); if (k !== 'jesen') po = `<path d="${[[-8, -6], [7, 4], [2, -12]].map(([dx, dy]) => { const x = cx + dx * rx / 20, y = cy + dy * ry / 20; return 'M' + oblucky([[-4, 1], [-1, -4], [4, -1], [2, 4], [-4, 1]].map(([p, q]) => [+f1(x + p), +f1(y + q)])) + 'z'; }).join('')}" fill="${D.coral}" stroke="none" opacity=".7"/>`; }
  if (sez === 'zima' && k !== 'ker') { pred = `<path d="M${f1(-rx * .9)} 1.500q1-4 6-3.6 3-3 ${f1(rx * .6)} -2.4 ${f1(rx * .5)} -.8 7 2 4 .6 4 4z" fill="var(--dv-sneh)" stroke-width="1.4"/>`; const d = `M0 ${cy + 18}L-8 ${cy + 7}M0 ${cy + 16}L6 ${cy + 2}M-8 ${cy + 7}l-4-3M6 ${cy + 2}l3-4`; po = `<path d="${d}" fill="none" stroke-width="3.2"/><path d="${d}" fill="none" stroke="${D.woodD}" stroke-width="1.5"/>`; }
  return [pred, po];
}
/* o = { farby: {stena, strecha, dvere}, okna, komin, farba, sezona, plod, material, aktivne }; všetky voľby sú nepovinné a neplatná hodnota sa preskočí */
/* 5.2 farby: domček v dedinke bez farieb vybraných dieťaťom dostane podľa svojho miesta (o.miesto, napr. 'r2c3') jednu z ladiacich kombinácií,
   aby dva rovnaké domčeky neboli rovnaké; prvá kombinácia je pôvodná kresba. Hodnoty sú z VOLBY, takže dieťa si ich môže vybrať aj samo. */
const ODTIENE = {
  dom: [{}, { stena: 'coral-l', strecha: 'teal', dvere: 'violet-d' }, { stena: 'sky-l', strecha: 'coral', dvere: 'sun-d' }, { stena: 'leaf-l', strecha: 'violet', dvere: 'coral-d' },
    { stena: 'violet-l', strecha: 'sun-d', dvere: 'teal-d' }, { stena: 'teal-l', strecha: 'coral', dvere: 'violet-d' }, { stena: 'sun-l', strecha: 'sky', dvere: 'coral-d' }],
  stodola: [{}, { stena: 'teal', strecha: 'teal-d' }, { stena: 'sun', strecha: 'coral-d' }, { stena: 'sky', strecha: 'violet-d' }, { stena: 'violet', strecha: 'violet-d' }, { stena: 'leaf', strecha: 'leaf-d' }],
  stan: [{}, { stena: 'teal', dvere: 'coral' }, { stena: 'coral', dvere: 'sun' }, { stena: 'sky', dvere: 'sun' }, { stena: 'violet', dvere: 'sun' }, { stena: 'leaf', dvere: 'coral' }],
};
const odtien = (holy, miesto) => {
  if (!miesto || holy === 'domov') return {};
  const zoz = ODTIENE[holy] || ODTIENE.dom, n = [...String(miesto)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 9973, 7), v = zoz[n % zoz.length], V = VOLBY[holy] || {}, o = {};
  Object.keys(v).forEach(k => { if ((V['farby.' + k] || []).includes(v[k])) o[k] = v[k]; });
  return o;
};
function telo(kluc, o = {}) {
  if (kluc === 'prazdne') return miesto(0, -4, 24, o.aktivne);
  const h = najdi(kluc); if (!h) return '';
  const holy = kluc.replace(/^\w+\./, '');
  if (kluc === 'mudrost') return h.f(Number.isInteger(o.stupen) ? Math.max(0, Math.min(4, o.stupen)) : 4);
  OKNO_TVAR = OKNA.includes(o.okna) ? o.okna : 'stvorec';
  if (h.skupina === 'dom') { const fa = { ...odtien(holy, o.miesto), ...(o.farby || {}) }; return h.f({ stena: fc(fa.stena), strecha: fc(fa.strecha), dvere: fc(fa.dvere), komin: KOMINY.includes(o.komin) ? o.komin : undefined }, o); }
  if (h.skupina === 'strom') { const sez = SEZONY.includes(o.sezona) ? o.sezona : null, col = fc(o.farba) || (sez && (holy === 'ceresna' ? SEZ_CER : SEZ)[sez]) || undefined, [pred, po] = sezona(holy, sez); return pred + h.f(col, { ...o, sezona: sez }) + po; }
  return h.f(fc(o.farba), o);
}
/* zoznam volieb každej veci (pre dáta a stavanie): názov voľby -> povolené hodnoty; farby sú mená z palety (drevo, ruzova, kamen, biela, krem sú vlastné) */
const STENA = ['sun-l', 'sky-l', 'coral-l', 'teal-l', 'leaf-l', 'violet-l'], STRECHA = ['coral', 'violet', 'teal', 'sun-d', 'sky', 'leaf-d'], DVERE = ['violet-d', 'coral-d', 'teal-d', 'sun-d', 'sky-d', 'leaf-d'];
const KOVY = ['coral', 'sun', 'teal', 'sky', 'violet', 'leaf'], SVETLE = ['card', 'sun-l', 'sky-l', 'coral-l', 'teal-l', 'leaf-l'], DREVA = ['drevo', 'drevo-d', 'coral', 'teal', 'sky', 'violet'];
const LUPENE = ['coral', 'sun', 'sky', 'violet', 'ruzova', 'biela'];
const dom3 = (s = STENA, r = STRECHA, d = DVERE) => ({ 'farby.stena': s, 'farby.strecha': r, 'farby.dvere': d });
const VOLBY = {
  stan: { 'farby.stena': KOVY, 'farby.dvere': KOVY },
  chalupka: { ...dom3(), okna: OKNA, komin: KOMINY }, vezicka: { ...dom3(), okna: OKNA }, hrib: { ...dom3(['card', 'sun-l', 'sky-l', 'coral-l', 'teal-l', 'violet-l'], ['coral', 'violet', 'teal', 'sun', 'sky', 'leaf']), okna: OKNA },
  stodola: { ...dom3(KOVY, ['coral-d', 'violet-d', 'teal-d', 'sun-d', 'sky-d', 'leaf-d'], SVETLE) }, mlyn: { 'farby.stena': SVETLE, 'farby.strecha': STRECHA },
  zamocek: { ...dom3(['card', 'violet-l', 'sky-l', 'coral-l', 'teal-l', 'sun-l'], STRECHA, ['drevo-d', 'violet-d', 'coral-d', 'teal-d', 'sky-d', 'leaf-d']) },
  domov: { ...dom3(['sun-l', 'sky-l', 'coral-l', 'teal-l', 'leaf-l', 'violet-l'], STRECHA, DVERE), okna: OKNA, komin: KOMINY }, mudrost: { stupen: [0, 1, 2, 3, 4] },
  zvonica: { 'farby.stena': SVETLE, 'farby.strecha': STRECHA }, sklenik: { 'farby.strecha': KOVY },
  kaviaren: { okna: OKNA }, kniznica: { okna: OKNA }, dielna: { okna: OKNA },
  gulaty: { sezona: SEZONY }, jablon: { sezona: SEZONY, plod: ['coral', 'sun', 'violet', 'sky'] }, ceresna: { sezona: SEZONY }, breza: { sezona: SEZONY }, jesen: { sezona: SEZONY }, ker: { sezona: SEZONY }, smrek: { sezona: ['leto', 'zima'] },
  kvety: { farba: LUPENE }, tulipany: { farba: LUPENE }, huby: { farba: ['coral', 'sun', 'violet', 'sky', 'teal', 'biela'] }, slnecnica: { farba: ['sun', 'coral', 'violet', 'sky', 'ruzova', 'biela'] },
  plot: { material: ['biely', 'drevo', 'kamen', 'zelezo'] }, zivyplot: { farba: ['leaf-d', 'teal-d', 'leaf', 'sun-d', 'coral-d', 'violet-d'] }, mostik: { material: ['drevo', 'kamen'] }, kamen_cesta: { material: ['kamen', 'drevo', 'tehla'] },
  macka: { farba: ['sun-d', 'drevo-d', 'kamen', 'biela', 'coral', 'violet'] }, pes: { farba: ['drevo', 'drevo-d', 'sun-d', 'kamen', 'biela', 'coral'] }, sliepka: { farba: ['biela', 'drevo', 'sun-d', 'coral', 'kamen', 'violet'] },
  kacka: { farba: ['sun', 'biela', 'drevo', 'coral', 'sky', 'teal'] }, zajac: { farba: ['krem', 'biela', 'drevo', 'kamen', 'sun-l', 'coral-l'] },
  lavicka: { farba: DREVA }, schranka: { farba: KOVY }, hojdacka: { farba: KOVY }, studna: { farba: KOVY }, strasiak: { farba: KOVY },
  postel: { farba: KOVY }, stolicka: { farba: KOVY }, kreslo: { farba: KOVY }, koberec: { farba: KOVY }, kvetinac: { farba: KOVY }, stol: { farba: DREVA }, 'nab.lampa': { farba: ['sun-l', 'coral-l', 'sky-l', 'teal-l', 'leaf-l', 'violet-l'] }, polica: { farba: DREVA },
  budka: { farba: KOVY }, krava: { farba: ['drevo-d', 'drevo', 'sun-d', 'violet-d', 'kamen'] }, ul: { farba: ['sun', 'coral', 'sky', 'teal', 'violet', 'leaf'] }, lampas: { farba: KOVY }, obluk: { farba: LUPENE }, piesok: { farba: KOVY }, vtacibudka: { farba: KOVY }, vozik: { farba: DREVA }, vetrnik: { farba: KOVY },
  skrina: { farba: DREVA }, macko: { farba: ['drevo', 'sun-d', 'biela', 'coral-l', 'sky', 'violet'] }, kukucka: { farba: DREVA }, hracky: { farba: KOVY },
};
/* volba('chalupka', 'farby.strecha', 'violet') -> objekt o pre dedinkaVec */
const volba = (kluc, dim, v) => { const [a, b] = dim.split('.'); return b ? { [a]: { [b]: v } } : { [a]: v }; };
/* spoločné svetlo zľava: tieň pod každou vecou padá doprava, trs trávy v päte, chodníček k dverám. Tieň a tráva sa pri zrkadlení nepreklápajú. */
const BEZ_TIEN = { oblak1: 1, oblak2: 1, oblak3: 1, koberec: 1, kamen_cesta: 1, jazierko: 1, prazdne: 1, mostik: 1, obraz: 1, rybnik: 1, lesenie: 0 };
const DVERE_X = { domov: 0, chalupka: 0, stodola: 0, iglu: 0, sklenik: 0, stan: 0, vezicka: 0, hrib: -4, kniznica: 0, kaviaren: 11, dielna: 11, zamocek: 0, hvezdaren: 0, majak: 0, zvonica: 0, pexeso: 0, iny: 0, slovo: 0, opakuj: 0, hodiny: 0, pocitaj: 17, hadaj: 18, ypsilon: 18, cesticka: 10, skladacka: 14 };
function zem(kluc, vnutri) {
  if (BEZ_TIEN[kluc]) return '';
  const w = (RAMCEK[kluc] || [0, 0, 40])[2], rx = Math.max(10, w * (vnutri ? .36 : .42)), cx = rx * .14;
  let s = `<ellipse class="dv-tien" cx="${cx.toFixed(1)}" cy="1" rx="${rx.toFixed(1)}" ry="${(rx * .2).toFixed(1)}" fill="var(--ink)" opacity=".16" stroke="none"/>`;
  return s;
}
const TRS = 'M-5 1c1-3 1-5 .5-8c1.5 1.5 2 3.5 2 5c.5-3 1.5-6 3-8c.5 3 .3 6 0 8c1-2 2.5-3.5 4-4c-.8 2.2-1.5 4-2 7z';
function trava(kluc, vnutri) {
  if (vnutri || BEZ_TIEN[kluc] || najdi(kluc)?.skupina === 'zver' || /^(iglu|snehuliak|rybka|oblakd|prazdne|mudrost)$/.test(kluc)) return '';
  const w = (RAMCEK[kluc] || [0, 0, 40])[2], x = Math.max(9, w * .4), m = Math.min(.95, .5 + w / 190);
  return [[-x, m], [x - 2, m * .85]].map(([a, k]) => `<path transform="translate(${a.toFixed(1)} 0) scale(${k.toFixed(2)})" d="${TRS}" fill="var(--dv-lis)" stroke="var(--dv-lis-d)" stroke-width="1.2"/>`).join('');
}
// chodníček od dverí: dolný okraj je otvorený (nekončí tvrdou čiarou), v dedinke naň plynule nadväzuje chodník k ceste (26-dedinka-scena.js)
// stred dverí priamo z kresby (oblúkové dvere kreslí dvere(): M x-r 0 V… a r r 0 0 1 2r 0 V0z), inak DVERE_X; null = budova bez dverí
const dvereVKresbe = (kluc, t) => { const m = /M(-?[\d.]+) 0V-?[\d.]+a([\d.]+) \2 0 0 1 [\d.]+ 0V0z/.exec(t || ''); return m ? +m[1] + +m[2] : kluc in DVERE_X ? DVERE_X[kluc] : null; };
const cestickaKDveram = (kluc, t) => { const x = dvereVKresbe(kluc, t); if (x == null) return ''; return `<path d="M${x - 6} 0L${x - 12} 10Q${x} 12 ${x + 12} 10L${x + 6} 0z" fill="var(--dv-cesta)" stroke="none"/><path d="M${x - 6} 0L${x - 12} 10M${x + 6} 0L${x + 12} 10" fill="none" stroke-width="1.6"/>`; };
/* 5.16: hrúbka obrysu podľa veľkosti veci a vzdialenosti: malé veci a veci v diaľke majú tenší obrys, aby čiara nezožrala farbu */
const HRUBKA = { lampa: 1.5, lampas: 1.5, vetrnik: 1.4, zvonica: 1.9, vezicka: 2 };
const hrubka = (kluc, s) => { const r = RAMCEK[kluc] || [0, 0, 60, 60]; return f2((HRUBKA[kluc] || Math.min(2.1, .75 + Math.sqrt(r[2] * r[3]) * .021)) / Math.sqrt(s)); };
const G = (x, y, s, telo, flip, kl, zem2, pred = '', hr = f2(2.2 / s)) => `<g class="dv dv-${kl}" transform="translate(${x} ${y})"><g transform="scale(${s})" stroke-width="${hr}">${zem2}</g><g transform="scale(${flip ? -s : s} ${s})" stroke-width="${hr}">${telo}</g>${pred ? `<g transform="scale(${s})" stroke-width="${hr}">${pred}</g>` : ''}</g>`;
function dedinkaVec(kluc, o = {}) {
  const t = telo(kluc, o); if (!t) return '';
  const vnutri = kluc.startsWith('nab.') || najdi(kluc)?.skupina === 'nab';
  return G(o.x || 0, o.y || 0, o.s || 1, cestickaKDveram(kluc, t) + t, o.zrkadlo, kluc.replace(/W+/g, '-'), kluc === 'prazdne' ? '' : zem(kluc, vnutri), trava(kluc, vnutri), hrubka(kluc, o.s || 1));
}
const kluce = () => Object.values(ZOZNAM).flat();
/* rámček každej veci (x, y, šírka, výška), zmeraný z kresby */
const RAMCEK = {
  domov: [-54, -134, 99, 137],
  stan: [-39, -54, 78, 57],
  chalupka: [-34, -98, 68, 101],
  hrib: [-33, -63, 66, 66],
  stodola: [-36, -56, 72, 59],
  vezicka: [-24, -106, 48, 109],
  mlyn: [-40, -96, 80, 99],
  zamocek: [-47, -96, 94, 99],
  iglu: [-35, -42, 70, 49],
  zvonica: [-20, -103, 40, 106],
  sklenik: [-29, -52, 58, 55],
  ker: [-25, -26, 49, 29],
  gulaty: [-26, -65, 50, 68],
  smrek: [-21, -66, 42, 69],
  breza: [-20, -70, 39, 73],
  jablon: [-26, -65, 50, 68],
  jesen: [-26, -65, 55, 68],
  ceresna: [-26, -66, 51, 69],
  palma: [-24, -78, 68, 82],
  kvety: [-18, -28, 36, 31],
  huby: [-24, -26, 48, 29],
  tulipany: [-16, -30, 34, 33],
  slnecnica: [-16, -56, 32, 59],
  zahradka: [-27, -35, 54, 38],
  kamen_cesta: [-27, -12, 58, 15],
  plot: [-28, -28, 56, 31],
  zivyplot: [-26, -23, 52, 26],
  mostik: [-36, -29, 72, 32],
  sliepka: [-17, -38, 30, 41],
  kacka: [-18, -30, 38, 33],
  zajac: [-14, -45, 29, 48],
  jez: [-20, -26, 44, 29],
  macka: [-16, -40, 38, 43],
  ovca: [-19, -28, 46, 31],
  pes: [-16, -34, 35, 37],
  krava: [-23, -33, 44, 36],
  budka: [-30, -38, 57, 41],
  schranka: [-14, -45, 34, 48],
  sud: [-13, -30, 27, 33],
  kamene: [-23, -23, 45, 26],
  seno: [-24, -39, 51, 42],
  vlajocky: [-30, -42, 60, 45],
  lampa: [-24, -68, 48, 71],
  lavicka: [-25, -33, 50, 36],
  lucerny: [-30, -41, 60, 44],
  strasiak: [-25, -59, 50, 62],
  hojdacka: [-26, -43, 53, 46],
  studna: [-22, -54, 44, 57],
  jazierko: [-35, -27, 71, 34],
  fontana: [-25, -46, 50, 49],
  socha: [-21, -48, 42, 51],
  snehuliak: [-21, -49, 42, 52],
  ul: [-25, -52, 49, 55],
  lampas: [-18, -50, 43, 53],
  obluk: [-29, -60, 58, 63],
  piesok: [-30, -32, 60, 35],
  rybnik: [-45, -29, 91, 37],
  vtacibudka: [-15, -61, 31, 64],
  polienka: [-22, -34, 43, 37],
  vozik: [-27, -41, 59, 44],
  vetrnik: [-15, -47, 30, 50],
  kvetinac: [-16, -39, 30, 42],
  stolicka: [-11, -34, 22, 37],
  obraz: [-17, -20, 34, 33],
  koberec: [-41, -10, 82, 16],
  'nab.lampa': [-22, -70, 44, 73],
  stol: [-26, -46, 52, 49],
  globus: [-15, -34, 28, 37],
  kreslo: [-25, -38, 50, 41],
  postel: [-33, -38, 66, 41],
  polica: [-23, -54, 46, 57],
  akvarium: [-25, -32, 50, 35],
  dalekohlad: [-22, -42, 44, 45],
  skrina: [-23, -66, 46, 69],
  krb: [-29, -58, 58, 63],
  macko: [-18, -37, 36, 40],
  kukucka: [-19, -54, 38, 57],
  hracky: [-23, -36, 46, 39],
  pexeso: [-37, -78, 74, 81],
  pocitaj: [-37, -66, 74, 69],
  iny: [-38, -68, 76, 71],
  hadaj: [-37, -68, 74, 71],
  tien: [-37, -67, 74, 70],
  sova: [-33, -100, 66, 103],
  hviezdy: [-31, -71, 62, 74],
  poradie: [-43, -73, 86, 76],
  krtko: [-29, -45, 59, 48],
  ine: [-38, -62, 76, 65],
  opakuj: [-31, -82, 62, 85],
  bubliny: [-29, -71, 61, 74],
  slovo: [-39, -64, 78, 67],
  skladacka: [-37, -80, 90, 83],
  kosiky: [-40, -77, 80, 80],
  skryte: [-46, -84, 92, 87],
  slabiky: [-48, -79, 98, 83],
  ypsilon: [-39, -91, 78, 94],
  cesticka: [-36, -64, 92, 67],
  hodiny: [-28, -104, 56, 107],
  ihrisko: [-32, -46, 69, 49],
  kaviaren: [-32, -52, 64, 55],
  majak: [-15, -79, 52, 82],
  hvezdaren: [-26, -62, 52, 65],
  kniznica: [-34, -62, 68, 65],
  dielna: [-32, -49, 64, 52],
  altanok: [-26, -58, 52, 61],
  oblak1: [-63, -40, 89, 42],
  oblak2: [-44, -47, 68, 49],
  oblak3: [-32, -28, 51, 30],
  lesenie: [-29, -51, 57, 53],
  prazdne: [-27, -15, 53, 21],
  mudrost: [-47, -81, 93, 92],
  rybka: [-19, -19, 31, 17],
};
function svg(kluc, o = {}) {
  const r = RAMCEK[kluc] || [-40, -100, 80, 106];
  return `<svg class="dv-svg" viewBox="${r[0] - 6} ${r[1]} ${r[2] + 12} ${r[3] + 12}" role="img" aria-label="${o.popis || kluc}" preserveAspectRatio="xMidYMax meet"><g stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${dedinkaVec(kluc, { ...o, x: 0, y: 0, s: 1 })}</g></svg>`;
}
return { DVERE_X, dvereX: kluc => { try { return dvereVKresbe(kluc, telo(kluc)); } catch (e) { return kluc in DVERE_X ? DVERE_X[kluc] : null; } }, SKUPINY, ZOZNAM, OBLAKY: ['oblak1', 'oblak2', 'oblak3'], RAMCEK, VOLBY, volba, kluce, telo, dedinkaVec, svg, miesto, G, fc };
})();
const dedinkaVec = dedinkaKresby.dedinkaVec, DEDINKA_ZOZNAM = dedinkaKresby.ZOZNAM, DEDINKA_VOLBY = dedinkaKresby.VOLBY;

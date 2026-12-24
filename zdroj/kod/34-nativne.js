// 5.5: natívne správanie na telefóne: žiadne približovanie, žiadne kontextové menu pri podržaní, tlačidlo Späť na Androide.
(function () {
  try {
    const opt = { passive: false };
    // iOS Safari ignoruje user-scalable=no: gestá pinch zastaví tu (jednoprstové ťahanie hier a dedinky sa nedotkne)
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(n => document.addEventListener(n, e => e.preventDefault(), opt));
    document.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, opt);
    // žiadne označovanie ani ťahanie obrázkov, kontextové menu len v poliach na písanie
    document.addEventListener('dragstart', e => { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
    document.addEventListener('contextmenu', e => { if (matchMedia('(pointer: coarse)').matches && !(e.target.closest && e.target.closest('input, textarea'))) e.preventDefault(); });
    document.addEventListener('selectstart', e => { const t = e.target && (e.target.nodeType === 1 ? e.target : e.target.parentElement); if (matchMedia('(pointer: coarse)').matches && !(t && t.closest && t.closest('input, textarea, .kod'))) e.preventDefault(); });
    // obrázky: draggable=false aj pre tie, čo sa vložia neskôr
    const bezTahania = root => { try { (root.querySelectorAll ? root.querySelectorAll('img:not([draggable])') : []).forEach(i => i.setAttribute('draggable', 'false')); } catch (e) { /* bez DOM */ } };
    bezTahania(document);
    if (typeof MutationObserver === 'function') new MutationObserver(z => z.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.tagName === 'IMG') n.setAttribute('draggable', 'false'); else bezTahania(n); } }))).observe(document.body, { childList: true, subtree: true });

    // Tlačidlo Späť (Android, gesto Späť): appka si drží jeden „zarážkový“ záznam v histórii. Späť zavrie, čo je otvorené
    // (oslava, okno, hra, kvíz, podobrazovka) alebo vráti na Domov. Až z Domova appka odíde.
    if (!history || !history.pushState) return;
    history.replaceState({ svetom: 0 }, '');
    history.pushState({ svetom: 1 }, '');
    let zarazka = true;
    addEventListener('popstate', () => {
      if (Spat.krok()) { history.pushState({ svetom: 1 }, ''); zarazka = true; return; } // ostať v appke (čo sa zavrie, vie Spat v 22-zaklad-udalosti.js)
      zarazka = false; history.back(); // na Domove: odísť z appky
    });
    // appka na ploche nemá kam odísť, prvé Späť z Domova ju nechá otvorenú: ďalšie ťuknutie zarážku vráti, inak by Späť z hry appku zavrelo
    addEventListener('click', e => { if (!zarazka && e.isTrusted) { zarazka = true; history.pushState({ svetom: 1 }, ''); } }, true);
  } catch (e) { /* bez natívneho správania appka funguje ďalej */ }
})();

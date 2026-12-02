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
    const zatvor = ['.oslava [data-zavri], .oslava [data-oslava-dalej]', '.okno [data-zavri], .okno [data-zavriet]', '[data-zavriet]', '[data-hra-spat]', '[data-ang-spat]', '[data-mi-spat]', '[data-izba-spat]', '[data-cesta-spat]', '[data-spat]'];
    const viditelne = el => el && el.offsetParent !== null || (el && el.getClientRects && el.getClientRects().length);
    function spat() {
      if (typeof st === 'undefined' || st.faza !== 'appka') return false; // brána, výber, prihlásenie: nechá appku odísť
      for (const s of zatvor) { const el = document.querySelector(s); if (el && viditelne(el)) { el.click(); return true; } }
      if (st.view && st.view !== 'domov') { go('domov'); return true; }
      return false;
    }
    addEventListener('popstate', () => {
      if (spat()) history.pushState({ svetom: 1 }, ''); // ostať v appke
      else history.back(); // na Domove: odísť z appky
    });
  } catch (e) { /* bez natívneho správania appka funguje ďalej */ }
})();

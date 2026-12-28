// ---- Svetom X v paneli rodiča: veci všetkých detí (hra/x), nielen práve vybratého. Číta sa len pri otvorenom paneli, najviac raz za 5 minút na dieťa.
const xRodicKedy = {};
Cloud.xDetiNacitaj = async () => {
  const u = Cloud.pouzivatel; if (!u || !navigator.onLine || !SvetomX.ma() || Cloud.zmazRozrobene) return;
  const ktore = Cloud.deti.filter(d => Date.now() - (xRodicKedy[d.id] || 0) > 300000); if (!ktore.length) return;
  ktore.forEach(d => { xRodicKedy[d.id] = Date.now(); });
  const v = await Promise.all(ktore.map(async d => {
    try { const s = await getDocFromServer(xDok(d.id, XVeci)); if (Cloud.pouzivatel !== u) return false; if (s.exists() && XVeci.prevezmi(d.id, s.data())) xZmenene(d.id, XVeci); XPanel.nacitane[d.id] = true; return true; }
    catch (e) { xRodicKedy[d.id] = Date.now() - 270000; return false; } // bez spojenia: znova najskôr o pol minúty
  }));
  if (v.some(Boolean) && /^rodic(X|Dieta)?$/.test(st.faza)) renderTicho();
};

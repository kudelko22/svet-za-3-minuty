# Odovzdanie medzi sessions

Dlhé sessions sa vyraďujú a nahrádzajú novými (pravidlo v CLAUDE.md, časť Sessions). Tu je to, čo nová session potrebuje.
Čítaj len svoju časť (`Grep "^## "`). História je v `git log` a v pamäti projektu (`svet-za-3-minuty.md`). Starý rozhovor
sa dá prehľadať: `search_session_transcripts` s `include_archived: true`.

Repozitár je verejný: sem nepatria osobné údaje, e-maily, počty účtov ani kľúče.

## AKTUÁLNY STAV APLIKÁCIE (hlavná session)

Úloha: prehľad nad celou appkou. Vlastník sa tu pýta na stav a rozhoduje, odtiaľto sa spúšťajú nové sessions.
Kód sa tu nemení: práca ide do session Vývoj alebo do session svojej témy.

Na otázku „aký je stav“ vypísať krátko a jednoducho: appka a verzia, postup, optimalizácia, otvorené veci, ktoré sessions
existujú a koľko je minutého limitu (`list_sessions`, `get_usage`). Čítať len to, čo treba, a nič nespúšťať.

Stav 20. 11. 2026 (po vydaní 5.1):

- **Na webe:** verzia **5.1** (`VERZIA_APPKY` 69), cache `svet3-v33`, `main` = `origin/main`, nasadené aj `firestore.rules`.
  Dedinka (scéna so stromom múdrosti, budovy hier, stavanie, obchod, izba, Cesta mesiaca s truhličkami, tichá pesnička),
  6 nových hier, týždeň a strom v okne Môj strom, obrázky vo všetkých odpovediach kvízu, angličtina, pokojnejšie texty a pohyb,
  povinný účet rodiča s PIN-om a PIN pri prepnutí na súrodenca, úvodné animované video 5.1 pre starých používateľov.
  Záloha `Desktop\svet-za-3-minuty-5.1.zip`. Podrobnosti v zdieľaných poznámkach `zlucenie-51.md`.
- **Overené:** testy (233 tém), pravidlá 144/144, emulátor: prechod 5.0.1 → 5.1 (hviezdy, odznaky, postavička ostali, dedinka
  vznikla, úvod 5.1 áno, premena 5.0 nie, najprv účet rodiča), PIN pri prepnutí, prenos starého lokálneho postupu.
- **Neoverené:** skutočný telefón (iPhone), pesnička naživo, Google prihlásenie, bez internetu.
- **Zapísané:** dve čísla hviezd (hlavička vs. mešec pri stavaní), angličtina bez obrázkov v odpovediach, veci dieťaťa sú po
  rozšírení scény po stranách (vlastník: nechať).

Stav 14. 11. 2026 (po vydaní 5.0):

- **Na webe:** verzia **5.0 „Svetom“** (`VERZIA_APPKY` 67), cache `svet3-v30`, `main` = `origin/main` = `a226531`.
  Nový vzhľad (papierový atlas, písma Grandstander a Atkinson), živá Múdra, Domov ako krajina so stromom, téma ako kniha,
  kvíz ako javisko, Pas objaviteľa s pečiatkami, Hry ako ihrisko, noví Priatelia, vstup a panel rodiča, nové zvuky,
  „hviezdy“ namiesto „bodov“ v rozhraní, do 200 odznakov, úvodná premena starej appky na novú pre starých používateľov.
  Opravy 4.9 sú v nej. Záloha `Desktop\svet-za-3-minuty-5.0.zip`.
- **Overené:** testy (233 tém), pravidlá 123/123, emulátor: nový účet, téma, kvíz, oslava, pečiatka, Pas, hry, auto,
  Mesačný režim, PIN a panel rodiča, priatelia medzi dvoma účtami, odhlásenie a prihlásenie, ozajstný prechod zo 4.8.2
  (premena, zachované hviezdy, odznaky, postavička). Web po nasadení: verzia 5.0, cache v30.
- **15. 11. malý update bez správy v novinkách** (verzia ostáva 67 / 5.0, cache `svet3-v31`, `main` = `c90cd38`): slnko za Múdrou je celý kruh
  (kvíz aj výsledok hry); Odhlásiť sa je aj v Ja, vo výbere dieťaťa (pri účte rodiča najprv PIN) a na hlavnej stránke panela rodiča;
  po odstránení dieťaťa z panela ostane rodič v Nastaveniach. Záloha `Desktopsvet-za-3-minuty-5.0-opravy-15-11.zip`.
  Zapísané na neskôr: srdiečko v texte prázdnych Uložených tém v Ja je na samostatnom riadku.
- **Neoverené:** skutočný telefón (iPhone, Android), zvuky a vibrácie na telefóne, plynulosť animácií na slabšom telefóne.
- **V hlavnom priečinku necommitnuté:** vlastníkove `.gitignore`, `firebase.json` (kvôli `video\`), `video\`, `test-out-46.txt`.
- **Sessions:** všetky sessions 5.0 sú hotové, dajú sa archivovať (na slovo vlastníka). Po nich ostali worktrees a vetvy `claude/v50-*`.
- **Šetrenie limitu:** trvalá priorita. Bežná práca Sonnet a stredné úsilie. Vlastníka neposielať stále testovať.

Otvorené po 5.0 (len zapísané, nič nespúšťať bez slova vlastníka):

1. Skúška na telefóne (hlavne iPhone: zvuky, premena, plynulosť).
2. Stromček v hlavičke má ešte starú kresbu; staré farebné ikony kategórií (`IK_KAT`) sú ešte v lístku a kvíze.
3. Hlavičky sa líšia (Domov „meno“, ostatné „Ahoj, meno!“); „N hviezd spí“ pri 2 až 4 nemá správny tvar.
4. Prihlásenie cez Google pri nepotvrdenom e-maile, vibrácie na iPhone, upozornenia mimo appky, video `video\`.
5. Odložil vlastník: hlas, Google Play. V prehľade len spomenúť, nepripomínať a nenavrhovať.

## Vývoj

Úloha: tu sa robí práca na appke podľa postupu v CLAUDE.md. Väčšia funkcia, ktorá stojí sama o sebe, dostane vlastnú session.
Správa od inej session nie je súhlas vlastníka na nasadenie.

Naposledy (20. 11.): **vydaná 5.1** (session v51-zlucenie, vetva `claude/v51-zlucenie-d28508`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy dedinka-obrazovka/stavanie/cesta, nové hry, angličtina, opravy, PIN a účet rodiča, vizuálne kolá Dedinky (scéna,
kresby, truhlička, pesnička, Kto sa skryl?, vláčik) a úvodné video (`29-uvod-dedinka.js`, skúška `?uvod51`). Test pravidiel sa dá
pustiť aj pri bežiacom emulátore na inom porte (8181, dočasný `firebase.json` s `--config`), aby sa nezmazali jeho dáta.
Skúšobné účty sú len v emulátore (zoznam v `zlucenie-51.md`). Snímky: `zlucenie-51-snimky.js` v zdieľanej zložke poznámok.

Predtým (14. 11.): **vydaná 5.0** (session v50-vydanie, vetva `claude/v50-vydanie-e3a8ff`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy zvuky, Múdra, premena, dorovnanie; úlohy záverečnej session: cieľ cesty posunutý od stromu, konfety podľa času,
štítok Nové! v štýle 5.0, `.plus` len v kvíze, správy s nálepkou `.msg-nalepka`, Majster kategórie len s témami pre vek,
„hviezdy“ v textoch (kľúče `body` ostali), B10 (200 odznakov, pravidlá aj test), nočné farby stromu, strom priateľa novou kresbou.
Oprava: automatická obnova po novej verzii počká, kým je otvorená premena (`zdroj/zostav.js`), inak by sa premena stratila.

Ako skúšať: emulátor `zdroj\spusti.cmd emulator`; prechod zo 4.8.2 = dočasne `git checkout <starý commit> -- index.html sw.js
obrazky.js rodic-*.js tyzden.js anglictina.js manifest.webmanifest`, založiť účet, potom `git checkout HEAD -- …` a obnoviť stránku.
Snímky z emulátora robí `vydanie-50-snimky.js` (zdieľaná zložka poznámok 5.0). Test po „OK“ visí, ukončiť ho (`timeout`).

Otvorené: telefón, starý stromček v hlavičke, ikony kategórií `IK_KAT` (zoznam v časti hlavnej session).

## Misia dňa (verzia 3.0, etapa A)

Hotové (4. 11. 2026, nenasadené, čaká na schválenie vlastníka): nová sekcia Misia dňa. Misia je súčasť témy dňa: pás v hrdinovi témy dňa na Domove a veľká karta s obrázkom témy na konci témy dňa vedú na obrazovku `misia`
(dnešná misia, náročnosť Jednoduchá/Stredná/Zapeklitá, počty podľa typov, história). Kód je v `zdroj/appka.html` (objekt `Misie`, `MISIA_TYPY`,
`kartaMisie`), dáta 30 misií v `misie.js` (popis formátu je v hlavičke súboru, nová misia = nový objekt). Päť typov: detektív, keby,
pravdy, coak, výzva (6 od každého, 2 na každú náročnosť). Misia dňa sa volí podľa dňa: typ sa strieda, v ňom prvá ešte nesplnená.
Body raz za deň (8 až 12, výzva 20 až 30; s chybami 60 %, najmenej 5), vysvetlenie, zaujímavosť, otázka pre rodiča, nápad mimo appky.
6 odznakov v skupine Misie. Žiadny tlak: bez série, vynechaný deň nič nestojí, stará misia sa dá zahrať bez bodov.
Pridané aj `misie.js` do `sw.js`, `zostav.js` a `test.js`; v teste je nový blok MISIA DNA. `VERZIA_APPKY` 36, názov 3.0, `NOVINKY` doplnené.

Nie je hotové / vedieť:
1. História splnených misií sa ukladá len v tomto zariadení (localStorage `svet3:misie-<dieťa>`), nie do cloudu, aby sa nemenili `firestore.rules`.
   Body a odznaky sa do cloudu ukladajú ako zvyčajne. Prenos histórie medzi zariadeniami by vyžadoval nové pole v pravidlách.
2. Sprievodca appkou (Sprievodca) o Misii dňa nehovorí.
3. Obrazovku nebolo možné poriadne prezrieť očami (okno prehliadača bolo skryté); logika a vykreslenie prešli testom, základné
   zobrazenie som videl. Treba vyskúšať na telefóne.
4. 30 misií vydrží cca 2 týždne na jednu náročnosť, potom sa opakujú. Ďalšie sa dopíšu do `misie.js`.

## Etapa B: Angličtina ako samostatný bonus (verzia 3.0, nenasadené)

Hotové (4. 11. 2026):
- Angličtina už nie je medzi bežnými témami a oblasťami. `TV()` ju vynecháva, `ANGT()` vracia anglické lekcie (13 pôvodných tém, rovnaké id, takže `st.done`, hviezdičky a odznaky ostávajú).
- Vlastné miesto: karta „Angličtina na každý deň“ na Domove, pohľad `anglictina` (kvízik dňa, môj postup, zoznam pôvodných anglických lekcií).
- Denný kvízik: 6 otázok, vysvetlenie pri každej. Dáta v `anglictina.js` (100+ slov so spôsobom čítania, 40+ viet, skupiny); otázky sa skladajú podľa čísla dňa, takže každý deň sú iné (mladší len ľahšie položky). Body 8 raz za deň, ďalší kvízik bez bodov.
- Uložený stav `ang-<dieťa>` (dni, body, počet bez chyby); odznaky ang1, ang7, ang20, ang50, angBezChyby. Nič sa neresetuje, migrácia netreba.
- Žiadny tlak: vynechaný deň nič nestojí. Novinka v `NOVINKY` pod verziou 36 (číslo verzie ostalo 36 do vydania 3.0).
- Súbory: `anglictina.js` (nový, pridaný do `sw.js` a `zostav.js`), `appka.html`, `test.js` (nové skúšky). `zdroj\spusti.cmd test` OK, build OK, vyskúšané na emulátore.

Nezvládnuté / na rozhodnutie: ikony odznakov pre angličtinu sú existujúce (bublina, čiapka, koruna, terč), vlastné kresby nie sú. Obsahu je zhruba na 4 týždne bez opakovania slov, viac slov sa dá pridať riadkom do `ANG_SLOVA`.

## Etapa C verzie 3.0 (worktree festive-hodgkin-735aea, vetva claude/festive-hodgkin-735aea, nenasadené)

Hotové, v samostatných commitoch:
1. Medzery medzi bublinkami v správach (.dm-chat): gap 0, medzi správami 2 px, koniec skupiny 4 px, so srdiečkom 9 px.
2. Voľné písanie v správach: rodič ho zapne v profile dieťaťa v prehľade (časť Priatelia, tlačidlo Zapnúť voľné písanie). Správa má pole `x` (1 až 200 znakov);
   v `firestore.rules` ho povolí len ak majú v profile `pisanie: true` oba profily (odosielateľ aj príjemca). Obsah sa v appke neradí, rodič vidí správy v Posledných správach.
   `zdroj/pravidla-test.js` má 10 nových skúšok (57 z 57), port emulátora si berie z FIRESTORE_EMULATOR_HOST.
3. Vädnutie stromu (jemné): po dvoch vynechaných dňoch strom vädne (3 stupne: smädný, vädne, hnedý s hubami), hviezdičky na odomykanie hier ubúdajú
   (2 % denne, najviac 40 %) a drahé hry sa zamknú postupne. Prvý vynechaný deň sa nič nedeje. Nič sa nemení v `st.body`: je to len výpočet
   (`hnStupen`, `bodyHry`), po prvej téme sa všetko hneď vráti a ukáže sa oslava „Strom ožil“. Rodič to vypne v prehľade (nastavenie je len na tomto zariadení, `hnitie-<dieťa>`).
4. 24 nových tém (po jednej ku každej kategórii) v `temy.js` a `obrazky.js`.
5. 45 nových misií v `misie.js`: spolu 75, 5 na každý typ a úroveň, bez opakovania asi 25 dní.
`NOVINKY` doplnené (v 36). `VERZIA_APPKY` som nemenil, `index.html` som necommitoval (po zlúčení treba `build`).

Vedieť: voľné písanie nemá filter slov (pravidlá nevedia kontrolovať obsah), preto je za súhlasom rodiča pre oboch. Nastavenie vädnutia sa neprenáša medzi zariadeniami.
Pri zlúčení s etapou B bude konflikt hlavne v `zdroj/appka.html` (NOVINKY, okolie stromu) a v `temy.js`/`obrazky.js` (vložené tesne pred tému `farma`).

Doplnok etapy C: hry podľa veku. Appka vek pozná (`st.vek`, nastavuje sa pri tvorbe dieťaťa), nová voľba nebola treba. `HRY` má pole `len`: Bubliny s počtami len pre staršie dieťa, nová hra Koľko ich je? (`pocitaj`, cena 200 bodov, 5 kôl po 1 až 5 obrázkov, bez časovača, chybu sa dá opraviť) len pre malé. Zoznam hier, odznak Majster hier a nové hry používajú `HRY_VID()`. Rekordy ani postup sa nemenia.

## Vývoj: zlúčenie 3.0 (4. 11. 2026)

Etapa C (vetva claude/festive-hodgkin-735aea) zlúčená do `main` s etapami A a B. Konflikty len v `appka.html` (štatistika odznakov: `Ang.sucet()` aj `HRY_VID()`; `NOVINKY` v 36 spolu) a v tomto súbore. Verzia ostala 36 / 3.0.
`test` OK, `test:rules` 57 z 57 (na vlastnom porte 8290, lebo 8180 držal iný emulátor), `build` OK. Na emulátore: Domov, Misia dňa, Angličtina, Hry (Koľko ich je?), Priatelia, Ja bez chýb v konzole (len 404 na nejaký súbor, asi favicon).
NASADENÉ 4. 11. 2026 po súhlase vlastníka (push 20c360b, deploy hosting + pravidlá). Záloha zip na ploche. Neskúšané: odosielanie voľného písania a hnitie stromu naživo.

## Vývoj: 3.0.1 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Voľné písanie je automatické pre všetkých spárovaných priateľov (pravidlá už nepýtajú `pisanie`, pole ostáva v profile, ale nič nerieši; tlačidlo zapnúť/vypnúť v prehľade rodiča zmizlo, rodič môže vypnúť priateľov). Medzery v chate: srdiečko na bublinke prekrývalo ďalšiu bublinku, margin zväčšený (4/9/18 px), `flex: none`. `test` OK, `test:rules` 56 z 56, `build` OK. Nasadené (hosting aj pravidlá), záloha zip svet-za-3-minuty-3.0.1.zip na ploche.

## Vývoj: 3.0.2 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Skutočná príčina prekrývania bubliniek: text správy `.msg-t` bol inline `span` s paddingom, takže pri viacriadkovom texte sa pozadia riadkov prekrývali. Opravené `display: block`. Overené na rozlome dlhých správ. Nasadené, záloha svet-za-3-minuty-3.0.2.zip na ploche.

## Update 3.5, úloha A: dátový model, pravidlá, Cloud API, háčiky (nenasadené, verzia ostáva 38 / 3.0.2)

Plán: `side-session-notes\...\plan-3-5.md`. Hotové a zaradené, žiadna obrazovka ani vizuál (to B a C).
**Pozor, odchýlka od plánu:** kostry sú v koreni, nie v `zdroj/`: **`rodic-brana.js`** (B) a **`rodic-panel.js`** (C), tak ako `misie.js`, lebo `zdroj/**` je v `ignore` a na web by sa nedostali. Sú v `sw.js`, `zostav.js` (číslo verzie v URL), `test.js` a v `appka.html` ako `<script src>` pred hlavným skriptom.

Pravidlá: `rodiny/{uid}/rodic/profil`, `platnyRodic()`; `nastavenia` smie mať len kľúč `hnitie` (mapa ≤ 8), `pin.hash` 16 až 128, `ikona` r1..r6. `test:rules` 75 z 75 (19 nových). Pred hostingom najprv nasadiť pravidlá (`firestore:rules`).

Rozhranie (záväzné):
- Dáta: `Cloud.rodic = { nacitane, profil: null | {meno, ikona, pin:{sol,hash,iter}, nastavenia:{hnitie:{<idDieťaťa>:bool}}, verzia}, prepotvrdene }` (onSnapshot; resetuje sa pri zmene prihlásenia). `Cloud.dieta(id)`.
- Async API (pri chybe vyhodia `{code}`, text cez `chybaText`, ale ten je v module; v UI stačí `e.code`/vlastný text, alebo `try/catch` + toast): `Cloud.rodicVytvor({meno, ikona, pin})`, `Cloud.rodicOverPin(pin) -> bool`, `Cloud.rodicZmenPin(stary, novy)`, `Cloud.rodicPrepotvrdHeslom(heslo)` (Google účet: okno Googlu, heslo netreba), `Cloud.rodicObnovPin(novy)` (len do 5 min po potvrdení), `Cloud.rodicUloz({meno?, ikona?, nastavenia?})` (hnitie sa spája s existujúcim), `Cloud.rodicZmaz()`. PIN musí byť `^\d{4}$`. Obmedzenie pokusov (5 chýb = 30 s) nie je v API, robí ho B.
- `Rodic` (classic skript): `odomkni()`, `zamkni()`, `jeOdomknute()` (5 min nečinnosti; každé volanie predĺži), `chod(faza, id?)` (nastaví `st.faza`, `st.rodicDieta`, `render()`), `prevezmiLokalne()` (jednorazovo `hnitie-<id>` z localStorage do cloudu). Samo sa zamkne pri `Cloud.vyber`, odhlásení, zmene prihlásenia.
- Háčiky: `brany` dostane `RodicBrana.brany` aj `RodicPanel.views` (rodic*: fázy sa kreslia cez `renderBrana`, preto aj do `brany`; do `views` ide `RodicPanel.views` tiež). `brany.vyber` volá `RodicBrana.vyber(povodny)` (`povodny()` = pôvodný výber, premenovaný na `brany.vyberPovodny`; kostra vracia `povodny()`). Po `renderBrana` beží `RodicBrana.po()`. Klik: `if (RodicBrana.klik(b, d) || RodicPanel.klik(b, d)) return;` (len `button`, tesne pred `Misie.klik`).
- Fázy `st.faza`: `rodicTvorba`, `rodicPin`, `rodic`, `rodicDieta`, `rodicNastavenia`. Keď profil zmizne na inom telefóne, appka zo `rodic*` prejde na `vyber`.
- `hnitieZapnute()` nezmenené (to robí C).

Overené: `test`, `test:rules`, `build` OK. Neskúšané naživo: samotné PBKDF2/Firestore volania Cloud API v prehliadači a znovuprihlásenie (nie je na to obrazovka, skúsi D/B).

## Update 3.5, úloha B: obrazovky pred panelom (nenasadené, verzia ostáva 38)

Hotové v **`rodic-brana.js`** (v koreni, nie v `zdroj/`, tak ako to nechala A); `appka.html` sa nemenilo, žiadny nový háčik netreba. Štýly sa vkladajú z JS (`/* rodic-brana */`), ikony `IK.rodic1..6` (slnko, mesiac, strom, srdce, kľúč, domček) a `IK.pinZrus` sa dopĺňajú do `IK` pri prvom vykreslení. Ikona v `Cloud.rodic.profil.ikona` je `r1..r6`.
- `rodicTvorba`: meno (nepovinné, predvolene „Rodič“), 6 ikon, PIN 2x (kreslená klávesnica), potom `Cloud.rodicVytvor` -> `Rodic.odomkni(); Rodic.chod('rodic')`.
- `rodicPin`: klávesnica, trasenie pri chybe, po 5 zlých PIN-och pauza 30 s (len v pamäti, odpočet), „Zabudol som PIN“ -> heslo účtu (Google: okno Googlu) -> nový PIN 2x -> odomknutie.
- `vyber`: karta rodiča s jeho ikonou (`data-rodic-vstup`) alebo karta „Vytvoriť účet rodiča“ s prerušovaným okrajom (`data-rodic-novy`); keď rodič existuje, tlačidlo „Odhlásiť sa“ z výberu zmizne (odhlásenie patrí do nastavení rodiča, úloha C).
- Ostatné klik handlery: `data-rodic-ikona`, `data-rodic-dalej`, `data-rodic-spat`, `data-rodic-over`, `data-pin-cislo`, `data-pin-zrus`, `data-rodic-zabudol`.
Overené na emulátore: vytvorenie rodiča, zlé PIN-y, pauza, zabudnutý PIN so zlým aj správnym heslom, nový PIN, vstup. `test` a `build` OK. Neskúšané: Google variant obnovy PIN-u (popup), telefón/úzka obrazovka okrem krátkeho pohľadu.
Poznámka pre D: ak chce `tvorba`/`ja` posielať na vytvorenie rodiča, stačí `Rodic.chod('rodicTvorba')`.

## Update 3.5, úloha C: panel rodiča (nenasadené, verzia ostáva)

Súbor `rodic-panel.js` (v koreni) + malý refaktor v `zdroj/appka.html`.
- `RodicPanel.views.rodic` (karty detí: avatar, body, témy tento týždeň, séria, chyby; klik -> detail), `.rodicDieta` (`prehladRodica(d)`), `.rodicNastavenia` (zmena PIN-u, e-mail, odhlásiť, pridať/odstrániť dieťa, vädnutie stromu pre každé dieťa, odkaz na priateľov dieťaťa, hlas, plocha, zmazať profil rodiča, verzia). Tlačidlá Zamknúť (zamkne a ide na `rodicPin`) a Späť na výber (zamkne a ide na `vyber`). Zamknuté alebo bez profilu = presmerovanie (view aj klik). Klik handlery `data-rp-*`.
- `prehladHnitia(d)`, `prehladPriatelov(d)`, `prehladRodica(d)` berú dieťa (predvolene `st`). Ak je profil rodiča, tlačidlá v nich majú `data-rp-hnitie` / `data-rp-socvypni`, inak staré `data-hnitie-prepni` / `data-soc-vypni`.
- `hnitieZapnute(id = st.dietaId)` čítá `Cloud.rodic.profil.nastavenia.hnitie[id]` (ak kľúč existuje), inak localStorage. `Rodic.prevezmiLokalne()` sa volá raz pri prvom otvorení panela.
- Dotyky mimo môjho rozsahu (malé): `Cloud.rodicDietaOtvor(id)` / `Cloud.rodicDietaZavri()` za `Cloud.soc = Soc` (`socStart`/`nastavAktivne` sú v module, z `rodic-panel.js` nedostupné; otvor nastaví dieťa ako aktívne `st`, lebo `socData`/`socUlozProfil` píšu verejný profil podľa `st`), a riadok v `socZmena()` (v detaile dieťaťa prekreslí pohľad).
- Overené: `test`, `build` OK a dočasný test (zmazaný) s kartami, detailom, nastaveniami, prepínačom vädnutia a zamknutím. **Neskúšané vizuálne**: vstavaný prehliadač odmietol adresu 127.0.0.1, emulátor 5050 už bežal v inej session. Chýba kontrola vzhľadu (štýly `rp-*` sú v `rodic-panel.js`), PBKDF2 zmeny PIN-u naživo a pridanie/odstránenie dieťaťa naživo.
- Nie je: samostatné „vypnúť priateľov“ v nastaveniach (je v prehľade dieťaťa), blok RODIČ v `test.js` (D).

## Update 3.5, úloha D: zlúčenie a vydanie (3.5 NASADENÉ 2026-11-05)

- `main` obsahuje A + B + C (zlúčené, vetvy ostali). Konflikt bol len v `ODOVZDANIE.md`.
- Detský pohľad (`ja`): keď `Cloud.rodic.profil` existuje (`maRodica()`), zmizne `prehladRodica()` a karta Rodina je len „Zmeniť dieťa“ (+ plocha); bez rodiča karta „Vytvoriť účet rodiča“ (`data-rodic-novy` -> `Rodic.chod('rodicTvorba')`). V tvorbe postavičky sa „Odstrániť tento profil“ skryje, ak rodič existuje a nie je odomknutý.
- Sprievodca `SPR_RODIC`: nový krok `rodicucet` (len keď rodič neexistuje) s tlačidlom na tvorbu účtu rodiča; krok „Pre rodiča“ sa preskočí, ak rodič existuje.
- `VERZIA_APPKY` 39 (v repozitári už bola 38, nie 36/37), `VERZIA_NAZOV` 3.5, `NOVINKY`, cache `svet3-v3` v `sw.js`, blok RODIČ v `test.js`.
- Overené: `test`, `test:rules` (75/75), `build`; emulátor: nový účet -> sprievodca -> tvorba rodiča, PIN, panel s dieťaťom, detail, nastavenia, zlý PIN, obnova PIN-u heslom, nový PIN, detský pohľad s rodičom aj bez, zmazanie rodiča. Konzola bez chýb.
- Neoverené: Google obnova PIN-u (popup v tomto prehliadači nejde), vzhľad na telefóne, existujúci reálny účet s dátami.
- Nasadenie (po súhlase): `firebase deploy --only firestore:rules`, potom hosting (`zdroj\spusti.cmd deploy`), záloha zip na plochu, overenie na webe.
- NASADENÉ: najprv `firestore:rules`, potom hosting; web ukazuje verziu 3.5 a cache `svet3-v3`; záloha `Desktop\svet-za-3-minuty-3.5.zip` (tar.exe treba volať z `C:\Windows\System32`, z Git Bash sa použije GNU tar a zlyhá na `C:`). Neoverené naživo: prihlásenie na reálnom účte, Google obnova PIN-u.

## Update 3.5.1: pozvánka na účet rodiča (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- `RodicVyzva` v `zdroj/appka.html`: pri účte bez rodiča (`Cloud.rodic.nacitane`, bez profilu) sa na Domove raz za spustenie ukáže okno „Vytvor si účet rodiča“ (po Novinkách, nikdy počas hry, kvízu, sprievodcu). „Vytvoriť účet rodiča“ -> `rodicTvorba`, „Neskôr“ -> `S` kľúč `rodic-neskor` na 3 dni.
- `VERZIA_APPKY` 40, `VERZIA_NAZOV` 3.5.1, `NOVINKY`, cache `svet3-v4`, malé testy v bloku RODIČ.
- Overené: `test`, `build`, emulátor (okno sa ukáže, obe tlačidlá fungujú, odloženie drží).

## 3.6 úloha: obsah misií a angličtiny (len `misie.js`, `anglictina.js`; bez zmeny verzie, nenasadené)

- Misie: +51 nových (d16 až d25, p16 až p26, k16 až k25, c16 až c25, v16 až v25), spolu 126; na každý typ a náročnosť 3 až 4 nové. Pridané na koniec zoznamu.
- Duplicity: `p8` premenované „Tajomstvá tela“ (a prvé tvrdenie o kostiach nahradené mrkaním), `k12` „Susedovo okno“, `k11` prepracované na „Kamarát chce odpísať“ (pôvodné bolo to isté ako `k4`).
- Angličtina: +191 slov (spolu 344), nové skupiny `pocity` (Pocity) a `sport` (Šport a hry) v `ANG_SKUPINY`, +61 viet (spolu 121). Každé slovo vo vete je v `ANG_SLOVA` v tej istej skupine (skontrolované skriptom).
- Overené: `test`, `build`. Neoverené: vzhľad nových skupín v appke na emulátore (kód sa nemenil, test prešiel).

## 3.6 – úloha Angličtina (karta a rozklikávacie kvízy)
- Domov: karta „Angličtina na každý deň“ je väčšia, farebná, hojdá sa, má tlačidlo a stav „Dnes hotovo / Dnes ešte nie“.
- Pohľad Angličtina: mriežka kariet s postupným nábehom (denný kvízik, 12 skupín slov z `ANG_SKUPINY`, pôvodné lekcie). Skupinový kvíz = `Ang.otazky(den, extra, skupina)`, vždy bez bodov, hotovosť sa ukladá do `ang-<dieťa>.skup`. Test pokrýva všetky skupiny a oba vekové stupne.
- Súbor `anglictina.js` nezmenený. Verzia nezvýšená, nenasadené. Nevyskúšané očami na emulátore (len `test` a `build`).

## Update 3.6, čistenie profilu `ja` (NENASADENÉ, verzia ostáva 3.5.1)

Zmeny len v `views.ja` v `zdroj/appka.html` (+ krok sprievodcu, README):
- Odstránená karta „Hlas na čítanie“ z profilu (hlas ostáva v paneli rodiča, funkcie `hlasyHtml`, `data-hlas` a `Hlas` ostali, používa ich panel a čítanie tém).
- Karta „Zvuky“ sa ukazuje len na iPhone/iPad (tam je potrebná voľba Test 1/Test 2); inde zmizla (bola to len technická skúška a diagnostika).
- S rodičom: karta Rodina je len „Zmeniť dieťa“, zmizlo „Pridať appku na plochu“ a riadok s verziou a cloudom (to má panel rodiča). Licencia OpenMoji ostala.
- Bez rodiča: ostáva účet, stav uloženia, Zmeniť dieťa, Odhlásiť sa, Vytvoriť účet rodiča, Pridať na plochu, verzia, prehľad „Pre rodiča“.
- Vymazaný krok sprievodcu „Čítanie nahlas“; krok o rodine bez zmienky o odhlásení a ploche.
- Otvorené: bez rodiča sa už nedá zmeniť hlas (zmena len v paneli rodiča); skúška zvuku mimo iOS zmizla; vizuálne na emulátore neskúšané (`test` a `build` OK).

## Update 3.6: zlúčenie troch vetiev (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- Zlúčené do `main`: misie a angličtina (`goofy-elbakyan`), karta Angličtiny a skupinové kvízy (`nifty-bhaskara`), čistejší profil Ja (`friendly-payne`). Konflikty len v `ODOVZDANIE.md`.
- `VERZIA_APPKY` 41, `VERZIA_NAZOV` 3.6, `NOVINKY` (viac angličtiny a misií, čistejší profil), cache `svet3-v5`. Okno pre rodiča z 3.5.1 je v tomto vydaní tiež (3.5.1 nebolo nasadené samostatne).
- Overené: `test`, `test:rules` 75/75, `build`; 126 misií, žiadne duplicitné `id` ani názvy; emulátor: karta Angličtina na Domove, obrazovka s 14 kartami, skupinový kvíz až do konca (zaškrtnutie), profil Ja bez rodiča (ostáva „Vytvoriť účet rodiča“) aj s rodičom (len „Zmeniť dieťa“, bez hlasu a prehľadu), konzola bez chýb.
- Neoverené: vzhľad na telefóne, samotné hranie jednotlivých nových misií, animácia kariet (videné len staticky), hlas na čítanie je teraz len v paneli rodiča.
- **3.6 NASADENÉ** (pravidlá, potom hosting; obsahuje aj 3.5.1). Web ukazuje 3.6, cache `svet3-v5`, záloha `Desktop\svet-za-3-minuty-3.6.zip`.

## 3.6.1 – prehľadnejší Domov (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

Zmena len v `views.domov` a CSS (`.skupiny.rad`, `.acts.kompakt`) v `zdroj/appka.html`. `VERZIA_APPKY` 42, `VERZIA_NAZOV` 3.6.1, `NOVINKY` doplnené.
- Nové poradie: 1. Misia dňa (téma + misia), 2. Angličtina, (karta „Appka na ploche“, ak sa ukazuje), 3. Kvízy ako menšie tlačidlá (2x2 pre staršie deti, popis len keď je prestávka), 4. Tento týždeň a strom, 5. Režim do auta (kratší text), 6. Ďalšia odmena, 7. Oblasti tém v jednom posúvacom riadku, 8. Objavujte ďalej.
- Zmizla len bublina so sovičkou dole na Domove (text duplikoval Režim do auta; sovička ostáva v témach a v oknách).
- Nič sa nezmazalo: oblasti a kategórie sú aj v Témach, kvízy ostali, hry a odznaky nezmenené. Kroky sprievodcu majú cieľ `.hero`, `.tyzden`, `.auto-karta`, `.acts` (stále existujú), len ich poradie na obrazovke je iné než poradie krokov.
- Overené: `test`, `build`, emulátor na šírke 390 px (poradie, výšky, bez vodorovného posunu). Neoverené: tablet, šírka 360, ťažký kvíz a výzva vizuálne (starší vek), tmavý stav „Dnes hotovo“; snímky obrazovky v paneli boli nespoľahlivé. V konzole len 404 na nejaký zdroj (emulátor), nie z tejto zmeny.
- **3.6.1 NASADENÉ** (pravidlá + hosting), záloha `Desktop\svet-za-3-minuty-3.6.1.zip`.

## Oprava: plynulé vyhodnotenie v kvíze angličtiny (NENASADENÉ, verzia nezmenená)

- Príčina: po kliknutí na odpoveď sa volal `render()`, ktorý celý `main` prekreslil a `.anim > *` znova spustil vstupnú animáciu všetkých kariet, preto to blikalo.
- Oprava v `Ang` (`zdroj/appka.html`): `Ang.uprav()` len prepne triedy `ok`/`bad` a `disabled` na tlačidlách, pokrok a vymení pätičku (`Ang.pata()`: reakcia, vysvetlenie, Ďalej). Farby sa menia cez CSS `transition` na `.ans`. `Ang.dalsia()` pred ďalšou otázkou krátko (160 ms) vyblednie `main.ang-mizne`, potom `render()`. Pri `prefers-reduced-motion` ide hneď.
- Body, hviezdičky a postup nezmenené. V `test.js` je `matchMedia` pre reduced-motion `true`, aby test (synchrónny) nečakal na časovač.
- Overené: `test`, `build`, v prehliadači: po zlej aj správnej odpovedi ostal ten istý uzol otázky (bez prekreslenia), objavila sa reakcia/vysvetlenie/Ďalej, Ďalej prešiel na 2. otázku. Neoverené: pohľad očami na živej animácii, telefón.

## Priateľov zapína a vypína len rodič (NENASADENÉ, bez zvýšenia verzie)

- `zdroj/appka.html`: v karte Priatelia už nie je tlačidlo „Zapnúť priateľov“, len vysvetlenie „Priateľov zapína rodič“ (bez rodiča s ponukou „Vytvoriť účet rodiča“). Zmazané obslužné vetvy `socZapni` a `socVypni`. `prehladPriatelov`: s rodičom tlačidlá len v paneli rodiča (nové `data-rp-soczapni` v `rodic-panel.js`), bez rodiča len text a „Vytvoriť účet rodiča“. Existujúci zapnutí priatelia ostali, nič sa nemazalo.
- Test v `zdroj/test.js` (blok „priatelia: …“). Overené `test`, `build`; emulátor neskúšaný.
- Obchádzka: `firestore.rules` nerozlíšia dieťa od rodiča (obaja sú prihlásení účtom rodiny), preto je to len v rozhraní. Dieťa technicky vie zmeniť `profily/{id}.zapnute` cez konzolu prehliadača alebo ak rodič zámok panelu nechá odomknutý. Pravidlá sa nemenili.

## 3.6.2 – zlúčené opravy (NENASADENÉ, čaká na súhlas vlastníka priamo v session)
- Zlúčené do `main`: angličtina bez prekresľovania po odpovedi (`1f32fb5`) a priateľov zapína len rodič (`b99cf49`). Konflikty len v `ODOVZDANIE.md`. `VERZIA_APPKY` 43, `3.6.2`, cache `svet3-v6`, `NOVINKY` doplnené, `index.html` zostavený.
- Overené: `test`, `build`; emulátor 1280 px: v angličtine zlá aj správna odpoveď bez výmeny prvkov na stránke; profil dieťaťa bez rodiča nemá prepínač (text „najprv si vytvorte účet rodiča“); panel rodiča: prehľad dieťaťa má Zapnúť/Vypnúť priateľov a funguje.
- Neoverené: profil dieťaťa s rodičom očami, tablet, 360 px, staršie dieťa, vizuálne „bez poskoku“ (len kontrola DOM), `test:rules` (výstup nejasný, pravidlá sa nemenili). Konzola: len chyby spojenia z emulátora.
- **3.6.2 NASADENÉ** (hosting, pravidlá, auth), push na GitHub, záloha `Desktop\svet-za-3-minuty-3.6.2.zip`. Živý web ukazuje 3.6.2, cache `svet3-v6`; v konzole jedna 404 na nejaký zdroj (rovnaká sa objavovala aj na emulátore).

## 3.6.3 – Tento týždeň úplne hore (NENASADENÉ)
- `views.domov`: karta „Tento týždeň“ so stromom je teraz prvá, nad Misiou dňa. Verzia 44 / 3.6.3, cache `svet3-v7`, `NOVINKY`. Overené: `test`, `build`, poradie v kóde; na emulátore nevidené.
- **3.6.3 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.6.3.zip`.

## 3.7 – pozadie appky v profile (NENASADENÉ)
- `POZADIA` + `Pozadie` v `zdroj/appka.html`: 6 farebných pozadí (Nebo, Ružová, Lúka, Slnko, Fialová, More), karta „Pozadie appky“ v profile Ja pod odznakmi. Mení `--fon` a `--b1..b4` (škvrny). Ukladá sa v `localStorage` kľúčom `pozadie-<id dieťaťa>`, teda len na tomto zariadení a zvlášť pre každé dieťa (do cloudu sa nesynchronizuje). Verzia 45 / 3.7, cache `svet3-v8`.
- Overené: `test`, `build`, emulátor: ťuknutie zmení premenné, škvrny a uloženie, kontrola šírky. Neoverené: farba samotného podkladu na snímke (prechod sa v skrytom paneli nedokončil), telefón/tablet, chod po výmene dieťaťa, vzhľad kariet pri jednotlivých pozadiach.
- **3.7 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.zip`.

## 3.7.1 – plynulé pozadie (NENASADENÉ)
- Výber pozadia už neprekresľuje obrazovku (mení len premenné a `aria-pressed`). Farby `--fon`, `--b1..b4` sú registrované cez `@property` a `:root` má prechod 0,7 s, takže sa zmena plynulo prelína. Verzia 46 / 3.7.1, cache `svet3-v9`.
- Overené: `test`, `build`, emulátor: karta sa pri výbere nevymení (ten istý prvok), farba sa zmení. Neoverené: samotná plynulosť okom (pane je skrytý, medzihodnota sa nezachytila), telefón.

## 3.7.2 – bez blikania v misiách a kvízoch, Čo je nové po sovičke (NASADENÉ spolu s 3.7.1)
- Nová funkcia `morph(a, b, koren)` a `render(true)`: tiché prekreslenie porovná nový HTML s obrazovkou a zmení len rozdiely (nezmenené prvky ostanú, neprehrajú sa animácie). Používa ho Misia (zlá odpoveď, Keby, indície, výber výsledku, náročnosť) a `renderFlow(false)` (vyhodnotenie odpovede v kvíze témy). Ostatné `render()` sa nemenili.
- Okno „Čo je nové“ čaká, kým úplne zmizne `#uvod` (úvodná obrazovka so sovičkou), potom +350 ms.
- Overené: `test`, `build`, emulátor: zlá odpoveď v misii zachová banner aj tlačidlá (rovnaké prvky), pribudne `bad` a reakcia; v kvíze témy sa po odpovedi zachoval horný pás aj odpovede; Čo je nové sa objavilo bez úvodnej obrazovky. Neoverené: samotné splynutie úvodnej obrazovky a okna naživo (zachytené len stavy), iné typy misií (indície, pravda/lož), telefón.
- **3.7.1 a 3.7.2 NASADENÉ naraz**, push, záloha `Desktop\svet-za-3-minuty-3.7.2.zip`.

## 3.7.3 – téma dňa 1, misia 2 (NENASADENÉ)
- `kartaMisie` v `zdroj/appka.html`: číslo 1 = Téma dňa (tlačidlo, zvýraznená žltým a prerušovaným rámom, kým nie je prebratá; po téme zelená s ✓), číslo 2 = Misia (zamknutá a šedá „po téme dňa“, nedá sa ťuknúť, kým téma nie je hotová; potom zvýraznená a klikateľná). Čísla ostávajú vždy. Verzia 48 / 3.7.3, cache `svet3-v11`.
- Dôsledok: kým dieťa neprebralo tému dňa, nedostane sa do misie z Domova. Misia je dostupná ešte z karty na konci témy.
- Overené: `test`, `build`, emulátor (stavy pred a po téme, zamknutá karta nie je tlačidlo). Neoverené: vzhľad na snímke (panel bol skrytý), telefón.

## 3.7.3 NASADENÉ (záloha `Desktop\svet-za-3-minuty-3.7.3.zip`) a 3.7.4 – angličtina: Ďalej bez rolovania (NENASADENÉ)
- 3.7.4: po správnej odpovedi v angličtine je tlačidlo Ďalej v pevnom páse (`.ang-dalej-bar`, fixed) hneď nad dolným menu; odsadenie `.ang-pad`, výška menu sa berie z `--nav-v` (nastavuje `render()`). Pás nemá animáciu `rise` (inak by sa posunul). Verzia 49 / 3.7.4, cache `svet3-v12`.
- Overené: `test`, `build`, emulátor 390x700: tlačidlo je viditeľné bez rolovania nad menu (566 až 621, menu od 631). Neoverené: tablet, veľmi nízke obrazovky, dlhé vysvetlenie.
- **3.7.4 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.4.zip`.

## 3.7.5 – hláška „Skús inú možnosť“ hore, Čo je nové spoľahlivejšie (NASADENÉ)
- Angličtina (`.ang-rea`) a misie (`.misia-rea`): hláška po zlej odpovedi je teraz nad odpoveďami, v stálom prázdnom mieste (prázdne sa skryje), takže nič neskáče a netreba rolovať. Odpovede ostávajú tie isté prvky (bez blikania).
- `Novinky.skontroluj`: verzia `videl-verziu` sa zapíše až keď sa okno naozaj ukáže (nie hneď), okno čaká na zmiznutie `#uvod` (po 4,5 s ho zavrie samo, po 6 s ukáže tak či tak), chyba pri zobrazení sa zaloguje. `RodicVyzva` počká na Novinky (`Novinky.caka`). `test.js` riadok 233 prispôsobený (kontroluje `Novinky.caka`).
- Príčinu, prečo okno u vlastníka „vôbec nevyskočilo“, som nenašiel istotou: v emulátore sa ukázalo (po 0,8 s s 10 položkami). Možné príčiny sú čakanie na úvodnú obrazovku alebo skoré zapísanie verzie. Ak sa ani teraz neukáže, treba zistiť, aký stav (účet, dieťa, rodič) appka má pri otvorení.
- Verzia 50 / 3.7.5, cache `svet3-v13`. Overené: `test`, `build`, emulátor (angličtina, misia, Čo je nové). Neoverené: telefón, PWA po aktualizácii.
- **3.7.5 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.5.zip`.

## 3.7.6 – výber štýlu pozadia (NENASADENÉ)
- Karta Pozadie v profile `ja`: hore tri štýly (Animované, Jednofarebné, Jemný vzor, kreslené SVG ikony), pod nimi farby. Animované a Jemný vzor používajú pôvodných 6 tém (Nebo…More), Jednofarebné 8 pastelov (`FARBY`: Mäta, Obloha, Broskyňa, Citrón, Levanduľa, Ružová, Mrak, Večer – najhlbšia).
- Ukladanie len v localStorage na zariadení, zvlášť pre dieťa: `svet3:pozadie-styl-<id>` a `svet3:pozadie-farba-<id>` (téma ostáva `pozadie-<id>`). `firestore.rules` sa nemenili. Predvolené Animované; pri `prefers-reduced-motion` predvolene Jemný vzor.
- CSS cez `html[data-fon-styl]`: farba = `.blobs` skryté (žiadna animácia ani škvrny), vzor = škvrny skryté a čmáranice stoja. Hry: `body.hra-rezim .blobs` ostáva ako predtým.
- Pravý tmavý režim nie je: appka je zámerne svetlá (tmavý text na kartách). „Tmavý variant“ je preto Večer, hlbšia levanduľová (#DCD9F6).
- Verzia 51 / 3.7.6, cache `svet3-v14`. Overené: `test`, `build`, emulátor 390 px (výber štýlu a farby, ukladanie, kontrast textu mimo kariet na Domov/Témy/Hry/Priatelia/Ja pri Večer ≥ 4,4). Neoverené: kvízy, misia, strom, správy pri každej farbe očami, telefón, PWA po aktualizácii.

## 3.8 – oprava A: bezpečnosť a rodič (NENASADENÉ, verziu zvýši zlúčenie)
- Postavička priateľa (XSS, bugy-ucty 1): `postavicka()` v `obrazky.js` prepustí farby len ako `#RRGGBB`. `firestore.rules` má `platnyAvatar` (kľúče, typy, dĺžka, znaky) pre deti, profily aj žiadosti. Staré dokumenty s inými hodnotami by sa už nedali uložiť; ak niektoré dieťa uložilo nejakú inú hodnotu postavičky, treba to overiť na ostrej databáze.
- Pravidlá: kontrola veľkosti `poradie`/`verzia`, formát `kod`; voľné písanie (`x`) sa pošle len keď majú `pisanie` oba profily (bugy-vzhlad 1). Mŕtvy kód `pisanie()` sa teraz používa. Test: `zdroj/pravidla-test.js` (85 prípadov, prešlo).
- Formulár písania v rozhovore je len keď majú písanie zapnuté obe deti. Filter `socKontrola` (`appka.html`): nadávky aj s bodkami/číslami/opakovaním, telefón, e-mail, odkaz. Zablokovaný text sa neodošle a uloží sa na zariadení (`soc-zablok-<id>`), rodič ho vidí v prehľade dieťaťa („Zablokované správy“). Prijatá správa s nadávkou sa skryje. Filter je jednoduchý, nie dokonalý.
- Rodič: zámok sa zruší pri každom odchode z `rodic*` fáz (`Rodic.chod`), pri Späť z tvorby, pri vymazaní dieťaťa; po 5 min sa odomknutý panel sám zakryje (interval 15 s); „Odhlásiť sa“ v Nastaveniach ide cez `data-rp-odhlas` (kontrola zámku).
- PIN: počet omylov a pauza sú v `localStorage` (`rodic-pin-<uid>`), každá ďalšia séria zdvojnásobí pauzu (30 s až 1 h); nové PIN-y majú 300 000 kôl PBKDF2 (staré si nesú svoje `iter`). Vytvorenie účtu rodiča najprv overí na serveri (`getDocFromServer`), že profil neexistuje; prázdna snímka z pamäte sa ignoruje.
- Zabudnutý PIN: Google okno s `prompt: 'login'` (musí sa prihlásiť znova), pole hesla bez automatického dopĺňania. OBMEDZENIE: ak je zariadenie prihlásené účtom rodiny a dieťa pozná heslo (alebo ho dopĺňa správca hesiel), PIN sa vyresetovať dá. Úplná ochrana by si vyžadovala samostatný účet rodiča; nerieši sa.
- Nové dieťa z výberu a zmena veku existujúceho dieťaťa vyžadujú odomknutého rodiča; v Nastaveniach rodiča je pri každom dieťati „Upraviť“ (meno, vek, postavička). Mazanie dieťaťa v tvorbe tiež kontroluje zámok.
- `firebase.json`: `AGENTS.md` v `ignore`.
- Nezmenené, len obmedzenie: pravidlá nerozlišujú rodiča a dieťa (rovnaký účet), kód priateľa je uhádnuteľný (≈23 bitov). Netýka sa tejto opravy.
- Neoverené v prehliadači: celý tok v emulátore (port 5050 používal niekto iný), Google okno `prompt: login`, telefón.

## 3.8 oprava B – údaje a účty (NENASADENÉ, bez zvýšenia verzie)
- Opravené (`bugy-ucty` č. 7, 8, 9, 12, 13, 14, 16, 17, 18; `bugy-jadro` č. 4): zmazané dieťa sa nevráti zo starého `pokrok/<uid>` (príznak `pokrok-hotovo-<uid>` v localStorage, nič sa nemaže z cloudu); starý lokálny pokrok (`STARY`) dostane len prvý účet na zariadení (`stary-hotovo`); chybová obrazovka `chybaNacitania` po 12 s alebo pri chybe čítania, s „Skúsiť znova“ a „Odhlásiť sa“; „Pochváliť sa“ cez `allSettled`; `socZmaz` najprv zmaže priateľstvá na oboch stranách; zápis profilu rodiča má limit 8 s a `S2.pracuje` sa nuluje; vädnutie sa zrkadlí do localStorage (aj pri `rodicZmaz`); „videné“ podľa dieťaťa; po odhlásení sa vynuluje `st`, `rodic-neskor` je podľa uid; `prevodStareho` kontroluje, že používateľ sa nezmenil; `visibilitychange`/`pagehide` volajú `Cloud.ulozHned()`.
- Nerobené: čistenie IndexedDB po odhlásení (`terminate`/`clearIndexedDbPersistence`) – hrozí strata neodoslaných zápisov a appka by potrebovala reload. Medzizariadeniový príznak prenosu `pokrok` (pravidlá nemeniť): príznak je len lokálny.
- Neoverené v emulátore ani offline. Overené: `test`, `build`, syntax skriptov.

## 3.8 oprava C – hry a angličtina (NENASADENÉ, verzia nezvýšená)
- Nálezy z `bugy-hry.md`: opravené č. 1, 2, 3, 5, 6, 7, 8, 9, 10. Č. 4 neopravené.
- Č. 1 Sova: `mav`/`sovaStart` nereštartujú pri `zivoty <= 0`, `Hra.koniec` nastaví `beh = false`.
- Č. 2: `ang-mizne` sa zloží vždy na začiatku časovača v `Ang.dalsia` a aj v `go()`.
- Č. 3 a 5: v `Ang.otazka/veta` sa medzera nepýta pri skupinách farby, čísla, pocity a pri časových slovách okrem week, wind, birthday. Zdroj zlých možností je `W` (podľa veku), `ANG_SLOVA` len keď `W` v skupine nemá aspoň 3. Do čísel pribudli 2 ľahké vety.
- Č. 6 `manth`. Č. 7: veta o rukách má slovo `wash`, veta o prstoch `ten`.
- Č. 8: `zostav.js` robí reload po novej verzii až keď nebeží hra, kvíz ani flow (kontrola každých 5 s). Č. 9: `sw.js` v zálohe použije aj `pamat` (inú verziu súboru).
- Č. 10: Chytaj hviezdičky a Bubliny nepočítajú čas pri skrytej karte; Sova pri zmene rozmerov plátna prepočíta ihrisko.
- Č. 4 (body za angličtinu raz za deň na viacerých zariadeniach): `ang-<id>` nie je v `SYNC`; oprava chce zmenu synchronizácie (a pravdepodobne `firestore.rules`), preto nechané.
- Overené: `test`, `build`. Neoverené: emulátor, telefón, otočenie displeja, skrytá karta.
- Cache `sw.js` ostáva `svet3-v14` (verziu zvýši zlúčenie).

## 3.8 oprava D – jadro a vzhľad (bez zvýšenia verzie, nenasadené)
- Jadro (`bugy-jadro.md`): č. 1 oslava len pri víťazstve (+ ochrana `if (!box) return`), č. 2 „téma dňa prebratá“ podľa `st.kedy[t.id] === dnes`, č. 3 história dní sa ukladá do 400 (pravidlá povoľujú 400), č. 5 odznaky počítajú len témy vlastného veku bez angličtiny, č. 6 „Zahrať si ešte raz“ hrá dnešnú misiu (`dnesMisia`) a pri náhľade nič nezapisuje do `hotove`, č. 8 `dokonciAuto` nenastavuje `hnPredDnes`, č. 9 pauza kvízu sa zamkne hneď pri prehre, č. 10 skloňovanie hviezdičiek, č. 11 plávajúci text „Správne!“ namiesto „+10“, č. 12 týždeň cez `setDate`. Nerobil som č. 4 a 7.
- Vzhľad (`bugy-vzhlad.md`): č. 3 a 4 `min-width:0` (rebríček, žiadosť), č. 5 pri písaní/nízkom okne sa schovajú nálepky a vety, č. 6 `chipKontrast()` + MutationObserver pridá `.tmavy` svetlým štítkom, č. 7 `.search.bez-lupy`, č. 8 `min-height:44px` pre vety a filtre, č. 9 od 600 px sa rady zalamujú, č. 10 kreslené ikony v `obrazky.js` (odpad, obdobia), č. 11 text „sú v ťažšej úrovni“, č. 12 kód priateľa bez `maxlength` 9, č. 14 `oznacVidene` ukladá čas poslednej správy (čas servera).
- Overené: `node zdroj/test.js`, `node zdroj/zostav.js`. Neoverené: vzhľad v prehliadači (emulátor používal niekto iný), snímky 360/390 px, reálna klávesnica. Odkazy „Skúsiť tiež“ a OpenMoji (č. 8) som nemenil. `index.html` je prebuildovaný, pri zlúčení s inými vetvami ho treba zostaviť znova.

## 3.8 – zlúčenie A, B, C, D a vydanie (NASADENÉ: pravidlá aj hosting, web ukazuje 3.8; záloha zip na ploche)
- `main` = verzia 52 / 3.8 (cache `svet3-v15`), zlúčené po poradí A, B, C, D; konflikty v `appka.html` a `ODOVZDANIE.md` vyriešené ručne (importy `getDocs`+`getDocFromServer`, príznak `pokrok-hotovo`, kontrola cache pri profile rodiča, `bez-lupy`, limit 400 dní).
- NÁJDENÁ CHYBA pri skúške na emulátore: pravidlo z vetvy A `d.poradie <= 100` zamietlo každé uloženie dieťaťa (appka posiela `poradie: Date.now()`), dieťa sa neuložilo a appka sa vrátila na tvorbu. Opravené na `<= 10000000000000`, pridaný test v `pravidla-test.js` (86 z 86). BEZ TEJTO OPRAVY NENASADZOVAŤ PRAVIDLÁ.
- Overené: `test`, `build`, `test:rules` (86/86), emulátor 390 px: nový účet, vytvorenie dieťaťa, Domov, Témy, Hry, Priatelia, Ja, vytvorenie rodiča a PIN, zámok panela po odchode.
- NEOVERENÉ: existujúci účet bez rodiča, voľné písanie s filtrom, správy a priatelia (treba dva účty), angličtina bez priesvitnosti, hra Sova, pozadia, snímky, Google okno. Text na Priateľoch stále hovorí „môžu písať aj vlastné slová“, hoci písanie zapína až rodič.
- Neopravené z auditu: `bugy-ucty` 6 a 10, `bugy-hry` 4 (podľa zadania), čistenie IndexedDB po odhlásení, rodič a dieťa sú v pravidlách ten istý účet.

## Bez blikania 1 – jadro (render, spúšťače, animácie; nenasadené, verzia nezvýšená)
- Príčina: `render()` pri každom volaní zahodilo celý `main.innerHTML` (160 uzlov na domove), znova sa spustili vstupné animácie `.anim`, zmizol fokus a rozpísaný text a scroll sa orezal. Volalo ho ~58 miest (Firestore `onSnapshot` cez `prevezmi`/`socZmena`, vek, zvuky, nastavenia).
- Oprava: `render()` si značí obrazovku (`main.firstElementChild._rk` = pohľad + priateľ). Tá istá obrazovka sa prekreslí potichu cez `morph` (bez animácií, scroll, fokus aj výber ostanú). Nová obrazovka alebo `go()` (nastaví `Render.nova`) sa vykreslí celá s animáciou. Iné renderery (`renderBrana/Auto/Hra/Flow`) prepíšu `main`, takže značka zmizne sama a nič v nich sa nemenilo.
- Témy: vyhľadávací input má jeden poslucháč (`_hl`), `fillTemy` neprepisuje nezmenený zoznam, `morph` zoznam nevyprázdňuje. Chat priateľa sa pri tichom prekreslení nescrolluje nadol, ak je dieťa hore.
- Pozadie: štýl (animované/jednofarebné/vzor) sa prepína stmavením (`opacity`), nie `display:none`. Zmena farby už mala prechod (`@property`).
- `zostav.js`: nová verzia z `sw.js` obnoví stránku až keď dieťa odíde z karty (alebo 30 s nič nerobí) a nie je v hre/kvíze/písaní/bráne; predtým obnova nastala priamo pred očami.
- Počítadlo prekreslení: `Render.pocet` v konzole. Meranie (emulátor, domov, 10x `render()`): pred 160 odstránených a 160 pridaných uzlov, po 0 a 0; Témy s fokusom a scrollom: 50 -> 0 odstránených, fokus aj výber ostali.
- Neoverené: plynulosť prechodov očami (karta prehliadača bola skrytá, prechody sa nehýbali), telefón, priatelia/chat s reálnymi dátami z Firestore, reálne obnovenie po novom `sw.js`. Brány, hry, kvízy a rodič sa nemenili.

## Bez blikania 2 – kvízy, hry, Misia, angličtina (bez zvýšenia verzie, nenasadené)
- Kvíz/téma, angličtina a Misia dňa už mali plynulé vyhodnotenie (`morph`, `Ang.uprav`, `render(true)`); príčiny blikania ostali inde:
  - Hry „Koľko ich je?“ a „Hádaj tému“: po každej odpovedi sa celý obsah kola vymenil cez `innerHTML` (obrázky znova vyskočili). Teraz `obnovKolo()` v tom istom kole zmení len farbu tlačidla (`morph`), nové kolo sa vymení s jemným vyblednutím (`.kolo-nove`).
  - `render(true)` (Misia, tichá obnova) nechával na `main` triedu `anim`, takže vymenené prvky prehrali vstupnú animáciu; teraz sa trieda pred `morph` odoberie.
  - Ďalšia otázka/krok toku: horná lišta sa už nevymieňa (pruh pokroku sa plynulo posunie), `.fnext`, `.flow-pad` sa nehýbu (trieda `flow-dalej`), mení sa len obsah pod lištou.
- Overené: `test`, `build`, v prehliadači (statický server, bez prihlásenia): odpoveď v kvíze pridá len `.fbk`, `.step` ostane, lišta ostane; hra „Koľko ich je?“ nevymení pole pri zlej ani správnej odpovedi, nové kolo ho vymení.
- Neoverené: snímky v rýchlom slede, Lietajúca sova a Bubliny s počtami (nemenil som, nové bubliny sa objavia bez animácie), telefón. Emulátor na 5050 obsluhoval niekto iný, preto skúšané na vlastnom statickom serveri.

## Bez blikania 3: brány, rodič, správy (vetva claude/gifted-hellman-02b678, nad 3.8)
- Príčina: nová správa, snímka z cloudu aj klik v paneli rodiča vymieňali celý `innerHTML` (znovu sa prehrali animácie `rise` a `pop`, vynuloval sa scroll a polia).
- Nová funkcia `renderTicho()` (appka.html pri `renderBrana`): v tej istej fáze brány urobí `morph` namiesto výmeny. Použitá v PIN kroch, v paneli rodiča (potvrdenie odstránenia, zapnutie priateľov, zmena PIN), pri snímkach `rodiny/.../deti` a `rodic/profil`. Výber detí sa neprekreslí, ak sa snímka líši len metadátami (`Cloud.podpisVyberu`).
- Rozhovor: `socZmena` robí `morph` cez `#chat`, pribudne len nová bublina. Zoznam priateľov: `render(true)`. Zmena veku v profile: `render(true)`. Zmena pozadia: `morph` na rade tlačidiel.
- `RodicBrana.po()` je idempotentné (WeakSet), lebo sa volá aj po tichom prekreslení.
- Neoverené v prehliadači (na 5050 bežal cudzí emulátor). Nerobené: náhrada písma (Google Fonts `display=swap`), úvodná obrazovka, okná Novinky a Vytvor si účet rodiča (už sa plynulo objavujú cez `osIn`).

## 3.9 – zlúčenie vetiev bez blikania (NASADENÉ: hosting, pravidlá nezmenené, web ukazuje 3.9, cache svet3-v16; záloha zip na ploche)
- Zlúčené po poradí: 1 centrálne prekresľovanie (`c04d14a`), 2 kvízy/hry/angličtina (`b0c498d`), 3 brány/rodič/správy (`08e0a2c`). Konflikt v `appka.html` pri `render()` vyriešený: platí tiché prekreslenie vetvy 1, z vetvy 2 ostalo len `classList.remove('flow-dalej')`. Vetva 3 sa zlúčila bez konfliktu v kóde (`renderTicho` pre brány, `render(true)` v `socZmena`).
- `VERZIA_APPKY` 53 / `3.9`, `NOVINKY` v:53, cache `sw.js` `svet3-v16`. Pravidlá sa nemenili (`test:rules` netreba). `index.html` zostavený cez `build`.
- Overené: `test` OK; emulátor 1024 px (nový účet, dieťa): prechody Domov/Témy/Hry/Ja a prechod do účtu rodiča bez prázdnej obrazovky; opakované `render()` na tej istej obrazovke = 0 odstránených uzlov a scroll ostal; odpoveď v kvíze téme a v angličtine bez prekreslenia (po odpovedi 0 uzlov), zmena pozadia bez blikania. Konzola: len 404 `a/zoznam.json` (emulátor) a „unknown error fetching script“, nie nové.
- NEOVERENÉ: reálne snímky očami, telefón, priatelia/chat s dvoma účtami, PIN a panel rodiča s existujúcim rodičom, voľné písanie a hry podľa veku, obnova po novom `sw.js`. Skripty `spusti.cmd test` sa v tejto session zasekli na stdin, test sa spustil priamo cez `node zdroj/test.js`.
- Nasadenie až na pokyn vlastníka „nasaď 3.9“: pravidlá nie, hosting, push, záloha zip, kontrola webu.

## 4.0 A – okruh týždňa a história dní (vetva claude/verzia-4-0-a-1ce431, nenasadené, verzia nezvýšená)
- Nový súbor `tyzden.js` (zaradený do `sw.js`, `zostav.js`, `test.js`, `appka.html` za `misie.js`). Globálny objekt `Tyzden`: `okruhy()` -> `[{id,nazov,ikona}]` (prvý `zmiesany`, potom 4 `SKUPINY`: priroda, ludia, svet, veda; `ikona` je SVG reťazec), `vybrany(dieta?)`, `nastav(id,dieta?)`, `dni(dieta?)` -> 7 x `{datum,den,jeDnes,jeBudúci(aj jeBudici),temaId,hotovo}` (Po až Ne aktuálneho týždňa), `temaDna(datumISO,dieta?)` -> id, `otvor(datumISO)` (spustí `startTema`; budúci deň nepustí, vráti false).
- Téma dňa je vzorec: Zmiešaný = `TV()[číslo dňa % počet]` (rovnako ako doteraz, nič sa nemení existujúcim účtom); okruh = to isté nad témami danej oblasti. Preto je stabilná aj pre dni bez spustenia appky. `temaDna()` v appka.html teraz volá `Tyzden`.
- Ukladanie: len localStorage `svet3:tyzden-okruhy-<id dieťaťa>` (zoznam zmien `{od,id}`), bez cloudu, `firestore.rules` nezmenené. Zmena platí od dnes do nedele; minulé dni ostávajú, ako boli; od pondelka je znova Zmiešaný. Rodič to v prehľade zatiaľ nevidí (nerobené).
- Texty „Téma dňa“ do Domova dopíše session B; stará „Misia dňa“ v appka.html ostala (nesiahal som na vzhľad).
- Overené: `node zdroj/test.js` OK (nový blok TYZDEN), `zostav.js`. Neoverené: v prehliadači, telefón, zmena veku dieťaťa v strede týždňa môže zmeniť pool (témy dní sa vtedy prepočítajú). Pozn.: proces testu sa po „OK“ ešte ~100 s neukončí (pôvodný stav?).

## Verzia 4.0, časť B: nový Domov (session v40-vzhlad)

Hotové vo vetve `claude/verzia-4-0-b-e5fffa`, nenasadené, verzia sa nezvyšovala (to urobí zlučovanie 4.0).
- „Misia dňa“ sa všade volá **Téma dňa** (karta, nálepky, Novinky, odznak, sprievodca). Typy hier ostali.
- Domov: Téma dňa (hero s misiou ako časť 2) a Angličtina v spoločnom žltom bloku, potom karta **Tento týždeň** (7 dní ako tlačidlá, minulé a dnešok otvoria tému dňa, budúce sú jemne zamknuté, tlačidlo **Okruh**, séria, strom), Ďalšia odmena, Appka na ploche, karta **Objavuj** a malé odkazy Režim do auta a Odznaky.
- Nový pohľad `objavuj` (`views.objavuj`): kvízy, Iná téma, Oblasti tém a Objavujte ďalej presne ako predtým. Spodná lišta sa tvári, že je to Domov. `test.js` kontroly „Znova o“ idú na `objavuj`.
- Okno Okruh: `Okruh.ukaz()`, voľby z `Tyzden.okruhy()`, výber cez `Tyzden.nastav(id)` a jedno tiché `render(true)`.
- Rozhranie k session A: `TY()` = `window.Tyzden` alebo záložná `TyzdenZaloha` (v `appka.html` pred `views`); Domov berie dnešnú tému z `tD()` = `TY().temaDna(dnes)`. Pri zlučovaní: ak A nezmení globálne `temaDna()`, tlačidlá „Strom, Poďme na tému dňa“ a `Auto`/`Sprievodca` stále používajú staré `temaDna()`; treba ho nechať ukazovať na `Tyzden.temaDna(dnes)` (pozor na rekurziu, ak `Tyzden` volá `temaDna()`). Ikona okruhu: reťazec názvu v `IK`/`IK_KAT`, markup `<svg…` alebo funkcia.
- Neoverené: s reálnym `tyzden.js`, tablet, tmavé pozadia 3.7.x jedno po druhom, snímka „pred“ sa nerobila.

## 4.0 zlúčenie A + B (session zlúčenie 4.0, `main` `3237176`, nenasadené)
- Zlúčené A potom B. Konflikt len v `ODOVZDANIE.md` (ponechané obe časti); `index.html` znova zostavený cez `zostav.js`.
- Integrácia: záložná vrstva `TyzdenZaloha` odstránená; `TY()` = `Tyzden` (pozor: `const Tyzden` nie je `window.Tyzden`, pôvodné `window.Tyzden || Zaloha` by vždy použilo zálohu). `tD()` = `temaDna()` (objekt témy cez `Tyzden.temaDna`). `test.js` používa `Tyzden.nastav`.
- `VERZIA_APPKY` 54 / `4.0`, jedno `NOVINKY` v:54, cache `sw.js` `svet3-v17`. Pravidlá sa nemenili.
- Overené: `node zdroj/test.js` OK. Emulátor (nový účet, dieťa 5–8, 390 a 360 px): pás Tento týždeň z reálneho `Tyzden`, zmena okruhu na Príroda zmenila dnešnú aj nedeľnú tému, minulé dni ostali, Zmiešaný vrátil pôvodné; klik na pondelok otvoril jeho tému, budúci deň je zamknutý a `otvor` ho nepustí; karta Objavuj (kvíz, 4 oblasti, Objavujte ďalej); „Misia dňa“ sa v texte nikde neukazuje, Novinka sa volá „Verzia 4.0: okruh týždňa“; hotové dni sa v páse označia. Zmena okruhu = jedno tiché prekreslenie Domova. Konzola len známe 404 `a/zoznam.json` a „unknown error fetching script“.
- NEOVERENÉ: hry podľa veku a angličtina očami, pozadia, séria rýchlych snímok pri blikaní (len počet prekreslení), účet rodiča s históriou, tablet, update z živého 3.9 cez starý service worker (v emulátore pri teste s ručne podstrčeným starým `sw.js` cache zlyhala a navigácia skončila chybou, vyzerá to ako vlastnosť panela/emulátora, ale na ostrej verzii po nasadení skontrolovať, že prvé načítanie 4.0 s inštalovaným 3.9 nespadne).

## 4.0.1 opravy (session opravná, nenasadené, čaká na „nasaď 4.0.1“)
- Karta Tento týždeň je na Domove úplne prvá (nad aj nad odkazom na novú adresu). `VERZIA_APPKY` 55 / `4.0.1`, `NOVINKY` v:55, cache `svet3-v18`.
- Kvíz z angličtiny (denný, skupiny): `render()` skrýva `#top` aj `#nav` pri `st.view==='anglictina' && st.ang`, trieda `body.ang-rezim` (tlačidlo Ďalej na spodku obrazovky). Lekcie idú cez flow, tam už boli skryté. Obrazovka po dohraní: bez pruhu pokroku, tlačidlo „Späť na angličtinu“ namiesto druhého „Hotovo“.
- Texty: „Začnite sériu“ -> „Začni sériu“, oprava vety v Novinkách v41. Zvyšky „Misia dňa“ sú len v komentároch. Plný prehľad všetkých textov sa nerobil riadok po riadku.

## 4.0.2 Upgrade sprievodcu (vetva `claude/goofy-wozniak-7c880b`, nenasadené, nepushnuté)
- Dieťa (`SPR_KROKY`): nový krok Sovička Múdra, kvízik z angličtiny (`.ang-karta`), samostatný krok Strom múdrosti (`.tyzden-strom`, hviezdičky ubúdajú), texty Objavuj a Hry (podľa veku). Rodič (`SPR_RODIC`): krok angličtiny, hry s vädnutím stromu. Účet rodiča a priatelia tam už boli.
- Nové `SPR_NOVE` (krátka „Čo je nové“ prehliadka, 5 krokov) sa ponúka tlačidlom „Ukáž mi novinky“ v okne Čo je nové (len keď je v ňom NOVINKY v:55), nové účty ju nevidia. Celý sprievodca ostáva v karte Ja, dá sa zavrieť krížikom.
- `VERZIA_APPKY` 55 / `4.0.2`, NOVINKY v:55. Ak 4.0.1 tiež zvýši verziu, pri zlúčení treba prečíslovať.
- Overené: `node zdroj/test.js` OK (nový test prejde SPR_NOVE), build OK. NEOVERENÉ: emulátor a vzhľad v prehliadači, ilustrácie sú stále sovička v rôznych náladách (nové kresby sa nerobili).

## 4.1 C – Prehľad týždňa (vetva claude/nostalgic-tesla-30ff51, nenasadené, verzia nezvýšená)
- Na karte Tento týždeň nové tlačidlo **Prehľad týždňa** (`data-tyz-prehlad`) otvorí okno `TyzPrehlad` (v `appka.html` pred `views`): prechod ‹ › po týždňoch, tri súčty (Témy dňa hotové x z y, Angličtina x z y, Séria), riadok Okruh so Zmeniť (len tento týždeň; otvorí existujúce okno Okruh a po zmene sa prehľad aj Domov tiho obnovia), zoznam 7 dní: dátum, ikona témy, názov, štítok stavu (Hotovo s hviezdičkou / Dnes / Zmeškané / Čoskoro zamknuté / Pred začiatkom) a štítok Angličtina hotová/nebola. Ťuknutie na deň zavrie okno a otvorí tému (`Tyzden.otvor`).
- `Tyzden.dni(dieta, posun)` má nový voliteľný druhý parameter (0 = tento týždeň, záporné = staršie týždne); inak sa `tyzden.js` nezmenil.
- História: predošlý týždeň je dostupný, len ak existuje záznam (najstarší dátum z `st.kedy` alebo angličtiny), najviac 12 týždňov. Dni pred prvým záznamom sú „Pred začiatkom“, nie „Zmeškané“. Okruh minulých týždňov je vždy Zmiešaný (staré zmeny sa nepamätajú). „Hotovo“ = téma je v `st.done` (rovnako ako pás na Domove), takže u veľmi starej témy, čo sa neskôr zopakuje, môže byť nepresné.
- Technické: okno používa triedy `okruh-okno`/`okruh-karta` (+ `tyz-okno`/`tyz-karta`); `Okruh.ukaz` preto kontroluje `.okruh-okno:not(.tyz-okno)`. Styly `.tyz-viac`, `.tp-*` pri `.okruh-karta`.
- Testy: nový blok „prehľad týždňa“ v `zdroj/test.js` (posun týždňov, počet tlačidiel dní, stavy, súčty, história s/bez záznamu, minulý týždeň bez Zmeniť). `node zdroj/test.js` OK.
- Overené na emulátore (nový účet): 360 px a 820 px, dni so stavmi Hotovo/Zmeškané/Dnes/Čoskoro, minulý týždeň (len keď bol záznam), zmena okruhu z okna (prehľad aj Domov ukázali Prírodu), ťuknutie na deň otvorilo tému. Údaje o histórii sa nastavili ručne cez konzolu (`st.done`, `st.kedy`).
- NEOVERENÉ: skutočná história po dňoch používania, séria v súčte po skutočnom dokončení, čítačka obrazovky, ťuknutie cez telefón, zlúčenie s ostatnými úlohami 4.1 (A, B, D) – možné konflikty v `appka.html` pri `kartaTyzden` a v `ODOVZDANIE.md`.

## 4.1 D – textové pretekanie (vetva claude/determined-herschel-276252, nenasadené, verzia nezmenená)
- Jeden CSS blok „4.1 D“ na konci `<style>` v `appka.html` (bez zmien v JS): `overflow-wrap:anywhere` pre nadpisy, `.btn`, `.chip`, odpovede kvízu, správy; `.deti` na `minmax(0,1fr)` + meno dieťaťa vo výbere orezané na 2 riadky (`line-clamp`); `.prof-meno` (profil Ja) s `min-width:0`; hlavička rozhovoru, `.dm-kto`, `.konv-t b` s tromi bodkami; `.chip` max 100 %. Už existovalo: orezanie v hlavičke Domova (`.hi b`), rebríčku, príbehoch, žiadostiach.
- Limit mena: vstup dieťaťa `maxlength=20` už bol, cloud/profil/rodič rezú na 20 (`slice(0,20)`); existujúce dlhšie mená sa len zalomia/orežú vizuálne. `test.js`: nový blok kontroluje maxlength 10–20 a prítomnosť pravidiel.
- Overené: `node zdroj/test.js` OK, `zostav.js` (index.html zostavený). NEOVERENÉ v prehliadači: navigácia vstavaného prehliadača na lokálny server bola zamietnutá, takže extrémne mená (40 znakov, bez medzier, diakritika) na 360 px a tablete nikto očami neskúšal. Nepreverené: okno rodiča, okno Týždeň, výsledky hier, dlhé anglické slová.

## 4.1 A vibrácie (vetva claude/wonderful-shtern-593446, nenasadené, verzia nezmenená)
- `Haptika` v `appka.html` (pred čítaním nahlas): vzory tuk/spravne/nespravne/hotovo/hviezdicka, `Haptika.hraj(vzor|pole)`, kontrola `navigator.vibrate`, prepínač `S.get('vibracie', true)` a `prefers-reduced-motion`. Staré `vibruj(...)` volania idú cez Haptiku (bzučanie skrátené na max. 60 ms).
- Prepínač „Vibrácie“ je v paneli rodiča (`rodic-panel.js`, karta pod hlasom), tlačidlo `data-vibracie`, uložené v zariadení.
- Doplnené správne odpovede v hrách a kvíze; test v `zdroj/test.js` (bez vibrate, vypnuté, reduced-motion).
- NEOVERENÉ: skutočný telefón (Android), vzhľad prepínača v paneli rodiča.

## 4.1 B: nové hry pre každý vek (session v41-hry, vetva `claude/loving-hypatia-cb1134`, nenasadené, verzia sa nemenila)
- Päť nových hier na spoločnom „kvízovom motore“ (`KV_HRY`, `kvHtml`, `Hra.kv`, `obnovKv` v `appka.html`; kolo = prompt, možnosti, poradie správnych ťuknutí; po ťuknutí sa mení len kolo cez `obnovKolo`/morph, bez prekreslenia obrazovky).
- Mladšie deti (bez čítania, bez časovača): **Ktorý je iný?** (180 b.), **Nájdi tieň** (350 b.). Obe vekové skupiny: **Zoraď čísla** (450, mladší 1–10, starší do 99, aj zostupne), **Čo bude ďalej?** (500, vzory farieb a tvarov, ľahké pre mladších, ťažšie pre starších). Starší: **Poskladaj slovo** (650, slová z `KV_SLOVA` podľa obrázka témy).
- Zaregistrované v `HRY` (zoznam, výber podľa veku cez `len`), `OBR_HRY`, `rekordText`, `stavHry`, `vysledokHry`, klik `data-kv`. Body = „hneď správne z 6“ ako pri Koľko ich je?. Odznak „Majster hier“ počíta nové hry automaticky.
- Test: nový blok `NOVE_HRY_41` v `test.js`, upravený riadok `nove hry`. Celý `node zdroj/test.js` trvá ~100 s.
- Doplniť pri zlučovaní: `NOVINKY`, verzia, cache `sw.js`. Neoverené na telefóne.

## 4.1 zlúčenie (session wonderful-haslett, nenasadené, nepushnuté, čaká na „nasaď 4.1“)
- Zlúčených šesť vetiev v poradí 4.0.1, 4.0.2, 4.1 C, D, A, B (merge commity). Konflikty: `VERZIA_APPKY`/NOVINKY (4.0.1 vs 4.0.2), text „Začni/Začnite sériu“ vedľa tlačidla Prehľad týždňa (zostalo tlačidlo z C a „Začni“), `test.js` (D a A pridali bloky, ostali oba), `ODOVZDANIE.md` a `index.html` (vždy znovu `build`). Hry, Haptika a pás Týždeň sa v kóde nehádajú (každé má vlastné miesto, test prešiel).
- Verzia: `VERZIA_APPKY` 56 / `4.1`, nová novinka v:56, 4.0.1 a 4.0.2 ostali ako v:55, tlačidlo „Ukáž mi novinky“ sa ukáže od v:55, cache `svet3-v19`.
- Oprava navyše: `.hi > div { min-width: 0 }`, dlhé meno v hlavičke sa orezáva trojbodkou (predtým pretekalo).
- Overené: `zdroj\spusti.cmd test` OK, emulátor (Domov s Týždňom hore, Prehľad týždňa, sprievodca, nové hry iný/tieň/poradie/rad pre 5–8 a slovo/poradie/rad pre 9–12, angličtina bez hornej lišty, meno max. 20 znakov, 360 px a tablet bez horizontálneho posuvu).
- NEOVERENÉ: vibrácie len na skutočnom telefóne, hranie hier celé dokola, panel rodiča s prepínačom vibrácií (PIN), vizuálne blikanie len cez chybové hlásenia, nie očami.
- Pozor: prehliadač v paneli držal starý cache (svet3-v17), pred skúškou zmazať service worker a `caches`.

## 4.3 Vynechané dni na precvičenie (vetva `claude/peaceful-germain-9a639d`, nenasadené, nepushnuté, čaká na „nasaď 4.3“)
- Jeden príznak `precvic` na aktivite (`st.flow`, `st.auto`, `st.ang`, `st.misia`) a objekt `Precvic` v `appka.html` (pri `denCislo`): `je`, `teraz()`, `stitok()` („Len na precvičenie“, `.chip.tmavy`), `prazdne()`, `poznamka()`. Body idú cez `pripisBody(n)`, ktoré pri precvičovaní nič nepripíše. Nastavuje ho `Tyzden.otvor(iso)` (`tyzden.js`): minulý deň, ktorého téma nie je v `st.done`. Dnešok a už hotová téma sa správajú ako doteraz (opakovanie s menej bodmi).
- Precvičovanie nemení `st.body`, `st.done`, `st.kedy`, `st.dni` (séria, strom, hnitie), odznaky ani odmeny, ani oslavu stromu, ani konfety výsledku. `dokonci(f)` a `dokonciAuto` skončia hneď s prázdnym výsledkom. Auto (do auta) dedí príznak z témy, nepokračuje automaticky ďalšou témou.
- Obrazovky: štítok a veta „Len na precvičenie: nedostaneš hviezdičky…“ v úvode témy, záver „Dobre si si to zopakoval“ (téma, auto, angličtina); Haptika pri správnej odpovedi ostáva len ‚spravne‘, nie ‚hotovo‘.
- Angličtina zo zmeškaného dňa: v Prehľade týždňa pod zmeškaným dňom bez angličtiny tlačidlo „Angličtina z D. M.: len na precvičenie“ (`data-tp-ang`, `Ang.klik({angPrec})`, otázky podľa dňa cez `Ang.nova(…, den, true)`). Nezapíše sa do `Ang.data()`.
- Misie: z minulého dňa sa neotvárajú; `Misie.dokonci` už rešpektuje aj `precvic` (spolu s `nahliad`). Hry a kvízy sa podľa dňa neotvárajú, preto sa nemenili (žiadne body za hry).
- Verzia: `VERZIA_APPKY` 57 / `4.3`, `NOVINKY` v:57, cache `svet3-v20`. Test: nový blok „PRECVICOVANIE“ v `test.js` (tému, auto, angličtinu, pripisBody, dnešok, Oslava.treba). `zdroj\spusti.cmd test` OK (trvá ~6 min), build OK.
- Pri zlúčení s 4.2 (`claude/busy-varahamihira-cd48c6`) skontrolovať: číslo verzie a `NOVINKY` (4.2 asi tiež zvyšuje, treba prečíslovať), cache `sw.js`; `startTema(id, precvic)` (nový druhý parameter) a `dokonci(f)`/`koniec` krok v `krok()` ak 4.2 mení záver témy; `Ang.nova` má nové parametre `den`, `precvic`; ak 4.2 pridáva nové miesta, kde sa pripisujú body alebo zapisuje séria/strom, musia ísť cez `pripisBody` a pri `Precvic.teraz()` sa vynechať. Nová hra Strom v lístí sa nemá odmieňať pri precvičovaní, ak by sa dala otvoriť zo dňa.
- Overené na lokálnom serveri (statický, port 5051; emulátor 5050 bol obsadený iným procesom, preto auth/firestore nepoužité a stav nastavený cez konzolu): 360 px a tablet, ťuknutie na minulý deň, celá téma, záver bez konfet a bez zmeny stavu, Prehľad s tlačidlom angličtiny, angličtina do konca bez zápisu.
- NEOVERENÉ: skutočný účet (prihlásenie, cloud), auto režim hlasom očami, telefón, tmavé pozadia, séria rýchlych snímok pri blikaní (len očami nie, bez merania `Render.pocet`).

## 4.2 (session „busy-varahamihira“, vetva `claude/busy-varahamihira-cd48c6`, nenasadené, nepushnuté, čaká na „nasaď“)
- **Hra:** „Čo bude ďalej?“ (`rad`, `KV_HRY.rad`) zmazaná, namiesto nej **Ťukaj krtkov** (id `krtko`, cena 500, obe vekové skupiny): 9 dier, 30 s, krtko +1, zlatý +3, bez trestov; starší ich majú rýchlejšie a občas dvaja naraz. Vlastné kresby `KRT_OBR`, `KRT_ZLATY`, `OBR_HRY.krtko`; vibrácie cez `Haptika` (`tuk`, `hviezdicka`). Kód `Hra.krtkoStart/krtkoVysun/krt`, CSS „ťukaj krtkov“.
- **Týždeň:** karta Tento týždeň už nie je na Domove. V hornej lište je tlačidlo-stromček `#tyz-strom` (`TyzStrom`, pred `Okruh`): tmavý a spiaci (`.spi`, „z“), kým dnešná téma nie je hotová; farebný s plodmi, iskrami a zelenou bodkovanou obrúčkou (`.hotovo`), keď je hotová. Len na Domove (v angličtine je lišta skrytá, dlhé meno je orezané, 360 px overené). Ťuknutie otvorí okno `.tyzs-okno`: karta `kartaTyzden()` vyrastie zo stromčeka (`--dx/--dy`, `tyzsIn`), obsahuje dni, Okruh, Prehľad týždňa, sériu a strom múdrosti; ťuknutie na deň okno zavrie a otvorí tému. Sprievodca (`SPR_KROKY`, `SPR_RODIC`, `SPR_NOVE`) ukazuje na `#tyz-strom`.
- **Po téme:** `.win-krat`: menšia sovička a hviezdy, jedno hlavné tlačidlo (kým misia čaká: karta misie s „Pokračovať misiou!“, inak „Ďalšia téma“) a „Späť domov“. Odmeny sú v rozbaľovacom riadku `.win-odm` (otvorený len pri jednej), misia po splnení, Pochváliť sa a súvisiace témy v riadku „Viac“. Výška obrazovky na 360 px ~1,5 obrazovky.
- `VERZIA_APPKY` 57 / `4.2`, NOVINKY v:57, cache `svet3-v20`. `test.js`: bloky `KRTKO_42`, `KONIEC_TEMY_42`, upravené testy domova, sprievodcu a nových hier.
- Overené: `node zdroj/test.js` vypíše OK (proces potom visí aj na pôvodnej 4.1, preto spúšťať s `timeout`), build OK, prehliadač (vlastný statický server na 5051 + bežiace auth/firestore emulátory): 360 px a tablet, tmavý aj farebný stromček, okno týždňa, dlhé meno, hra Ťukaj krtkov aj výsledok, obrazovka po téme.
- NEOVERENÉ: vibrácie a plynulosť animácií na skutočnom telefóne, sprievodca očami (nové ciele), hra v hĺbke (dlhé hranie), update z 4.1 cez starý service worker.

## 4.2.1 doladenie (tá istá vetva, commit po 4.2)
- Stromček v lište väčší (54 px, žiarivý keď je hotovo). Meno v hlavičke sa nikdy neorezáva (zalamuje sa aj na 3 riadky, podnadpis „Svet za 3 minúty“ skrytý). Tlačidlo zvuku je na Domove skryté (inde ostalo).
- Ťažšie hry pre 9–12: Zoraď čísla 5–6 čísel do 999, Poskladaj slovo len dlhšie slová (6+ písmen), Ťukaj krtkov oveľa rýchlejší (2–3 naraz, kratší čas, menej zlatých). Cache `svet3-v21`, názov verzie 4.2.1.

## 4.3 + 4.2.1 zlúčené (verzia 58 / 4.3, cache svet3-v22)
- Zlúčená vetva 4.2 (`claude/busy-varahamihira-cd48c6`) do 4.3. Konflikty len vo verzii, NOVINKY (4.2 ostáva v:57, 4.3 je v:58), `sw.js`, `ODOVZDANIE.md`; `index.html` znova zostavený.

## 4.4 Strom po téme dňa (verzia 59 / 4.4, cache svet3-v23; vetva `claude/hopeful-kirch-4078e9`, nenasadené, nepushnuté, čaká na „nasaď 4.4“)
- Animácia stromu je jediná: `Oslava` (veľká oslava pred záverom témy, volaná v `data-dalej` pri kroku `koniec`, výsledok a karta misie sa ukážu až po „Pokračovať“). Okno stromu (`Strom.ukaz`) a stromček v lište (`TyzStrom`) sa animujú len po ťuknutí dieťaťa, nie pri odmenách.
- Zmena: `Oslava.treba(f)` platí len pre `typ === 'tema'`, `f.id === temaDna().id`, nie precvičovanie, aspoň jedna správna odpoveď a ešte neukázané dnes (príznak `oslava-<dieťa>`). Predtým sa ukázala aj po kvíze alebo inej téme a po kvíze pred témou dňa sa už nikdy neukázala.
- Test: blok `STROM_44` v `test.js` (téma dňa áno; kvíz, iná téma, precvičovanie, samé zlé odpovede nie; po kvíze dnes ešte áno; druhýkrát nie). `zdroj\spusti.cmd test` OK, build OK.
- NEOVERENÉ: emulátor (worktree nemá `node_modules`, preto nespustený), poradie téma → strom → misia očami, 360 px a tablet, plynulosť. Okrajový prípad: ak dieťa najprv dohrá kvíz, strom o stupeň vyrastie potichu už tam a oslava po téme dňa to ukáže len ako novú sériu.

### 4.4 rozšírenie (tá istá vetva a verzia 59 / 4.4)
- Okno stromu: `Strom.ukaz()` zavrie všetky `.okruh-okno` (pás týždňa `.tyzs-okno`, Prehľad týždňa, okruh), aby sa neprekrývali.
- Pás stromu na Domove (`Pripomienka.html()`, `.strom-pas`, hneď nad „Dnes“): vždy ukáže stav stromu (Strom rastie / Strom schne) a stupeň; ťuknutím sa otvorí strom. Keď je čo povedať, v ňom je aj pripomienka s krížikom: „Tvoja séria N dní padne, ak dnes nezahráš“ (séria > 0), „Strom schne…“ (hnitie), „Strom začne schnúť, ak dnes nezahráš“ (pri 2 vynechaných dňoch a zapnutom vädnutí), inak „Dnes ešte nebola žiadna lekcia“ (len ak dieťa už niekedy hralo). Nie pri precvičovaní, nie keď je dnešok alebo téma dňa hotová. Zavretie sa pamätá na deň (`pripomienka-<dieťa>` cez `S`), tlačidlo `data-prip-zavri`.
- Ikona `stromIkona('rastie'|'schne')`; stromček v lište je väčší (58 px, 52 px na 360) a pri vädnutí žltý s padajúcim listom (`.tyz-strom.schne`).
- Test: blok `PRIPOMIENKA_44`. Overené na statickom serveri (port 5052, emulátor mal obsadené porty iná session): 360 px a tablet bez horizontálneho posuvu, okno týždňa sa pri strome zavrie, schnutie, zavretie pripomienky, hotový deň bez pripomienky.
- NEOVERENÉ: celý emulátor s účtom, poradie téma → strom → misia na živej téme, očami animácie (kývanie, padajúci list), tmavé pozadia.
- Oprava po pokyne vlastníka: stromček v lište je polkruh (pílulka, `.tyz-strom` min. 84 px, 76 px na 360) s ikonou stromu a počtom dní série `.ts-pocet` (hodnota `seria()`); stav hotovo/spí/schne ostáva farbou. Veľký pás stromu na Domove sa ukazuje len keď je pripomienka (inak `Pripomienka.html()` vráti prázdno). Overené na 360 px s dlhým menom (bez posuvu).
- Typografia (4.4): pozdrav v hlavičke je dva riadky („Ahoj,“ a pod ním meno). Príčina rozdeleného mena: písmená boli samostatné `inline-block`, medzi ktorými sa dá zalomiť; teraz je každé slovo v `.pz-s` (nedeliteľné) a `fitPozdrav()` meno zmenší (min. 12 px), pri viacerých slovách zalomí len medzi slovami. Globálne: `overflow-wrap: anywhere` → `break-word` pri nadpisoch, tlačidlách, štítkoch; `text-wrap: balance` pri nadpisoch/tlačidlách, `pretty` pri odsekoch. Test `meno` upravený (akceptuje break-word). Overené 360 px (Alex, Maximiliánovič, štyri mená v jednom). NEOVERENÉ: tablet po tejto zmene, všetky obrazovky očami (len kontrola posuvu v Domov/Hry/Priatelia/Odznaky).

## 4.5 Nová hra „Čo je iné?“ (verzia 60 / 4.5, cache svet3-v24; vetva `claude/amazing-carson-adaf15`, vychádza zo 4.4, NASADENÉ 7. 11. 2026 na svet-za-3-minuty.web.app, nepushnuté)
- Hra `ine` (`HRY`, cena 600, obe vekové skupiny, `KV_HRY.ine`): 6 kôl, 4 obrázky s menovkou, tri patria k sebe, ťukne sa na iný. Po správnej odpovedi sa pod voľbami ukáže vysvetľujúca veta (`.kv-vysv`, miesto je rezervované, nič neskáče); pauza 2,4 s (3,2 s pre starších). Zlé ťuknutie len zčervená, bod za kolo sa stratí. Haptika pri správnom kole je teraz pre všetky `KV_HRY`.
- Dáta a kresby v `obrazky.js` (na konci): `INE_OBR` (116 vyfarbených kresieb 48 × 48, kľúč = slovo na menovke), `INE_SADY` (49 sád: 22 `m` pre menších s jasnými rozdielmi, 27 `s` pre starších s jemnejšími kategóriami: cicavec/vták/ryba, ovocie/zelenina, planéta/hviezda/Mesiac, nástroj/hudobný nástroj, rastlina/živočích/huba, hmyz/pavúk, plazy/žaba, ihličnaté/listnaté…). Nová sada = riadok v `INE_SADY` (+ kresba v `INE_OBR`, ak chýba).
- Sady sa miešajú, pozície premiešané, posledné použité sady si appka pamätá (`ine-bolo-m|s` cez `S`), takže sa neopakujú, kým sú nové. Režim precvičovania sa hier netýka (hry nedávajú body ani hviezdičky).
- Test: blok `INE_45` v `test.js` (aspoň 40 sád, 4 rôzne voľby, 1 správna, bez duplicít, všetky kresby existujú a sú vyfarbené, výber podľa veku, bez opakovania v hre, zlá a správna odpoveď, vysvetlenie). Upravený test `NOVE_HRY_41` (zoznam hier podľa veku). `test` OK, build OK.
- Overené: kontaktný list všetkých kresieb (Edge headless), hra pre mladšie aj starších s chybnou aj správnou odpoveďou (snímka, okno 500 px). Niektoré kresby som po prvom pohľade prekreslil (jašterica, škorpión, ťava, sandál).
- NEOVERENÉ: emulátor a skutočný účet (worktree nemá `node_modules`, vstavaný prehliadač sa nedal otvoriť), 360 px a tablet očami v reálnom prehliadači, telefón (vibrácie, plynulosť), dostupnosť pre čítačky. Sandál a škorpión prekreslené po pokyne vlastníka.

### 4.5.1 prekreslené obrázky (verzia 61 / 4.5.1, cache svet3-v25; tá istá vetva, nenasadené, čaká na „nasaď 4.5.1“)
- Prekreslené: sandál (žabka zhora), lopta (farebná plážová), nôž, skrutkovač, jedľa (odlíšená od smreka), tuleň, orol (biela hlava, hákovitý zobák), husle, gitara, uhorka, škorpión. Ostatné skontrolované na kontaktnom liste v 80 px, všetky vyfarbené.
- NEOVERENÉ: reálne 360 px na telefóne.

## 4.6 Živšia séria a strom (verzia 61 / 4.6, cache svet3-v25; vetva `claude/pensive-booth-0a5ab8`, vychádza zo 4.5, NASADENÉ 8. 11. 2026 na svet-za-3-minuty.web.app (len hosting), nepushnuté)
- Zmena len v `Oslava.ukaz` (oslava po dnešnej téme dňa, pravidlá 4.4 nezmenené: raz za deň, nie precvičovanie): číslo série ide zo starej hodnoty na novú (4 → 5) s poskočením a iskrami, okolo pilulky žiara (`.zap`), strom zažiari (`.zari`), sovička dvakrát poskočí (`.skace`), nový riadok „Učíš sa už N dní“ sa tiež zvýši (`#os-dni`), haptika `Haptika.hraj('hviezdicka')`. Nová funkcia `planSerie(s, pocetDni)`.
- Séria prerušená a začína od 1 (`pocetDni > 1`): pokojná verzia, číslo je hneď 1, bez zvýšenia, ohňostroja a húkania, veta „Nevadí, začíname odznova“. S prefers-reduced-motion sa čísla nastavia hneď (CSS animácie sú vypnuté globálne).
- Ostatné miesta (Domov, stromček v lište, Prehľad týždňa, profil) čítajú `seria()` a nemenili sa, takže sedia s uloženou hodnotou.
- Test: blok `SERIA_46` v `test.js`. `node zdroj/test.js` OK, build OK (`spusti.cmd` v session visel, preto priamo cez node).
- Overené v prehliadači len logika (4/4 → 5/5, žiara a trieda stromu sa nastavia). NEOVERENÉ: vzhľad očami (snímka bola zlá, dialóg bol za prihlasovacou stránkou), emulátor s účtom, 360 px a tablet, telefón (vibrácie, plynulosť), pokojná verzia očami.
- 4.6 doladenie po pokyne vlastníka (Duolingo štýl, cache svet3-v26): nový zvuk `seria` (nábeh, úder, stúpajúca fanfára, trblietky), číslo série sa prevaľuje (staré odíde nahor, nové vletí zospodu s odskokom, `.os-roll`), pilulka sa na chvíľu zväčší, plameň vzplanie, zlatý záblesk `.os-blesk`, otras obsahu. Overené v prehliadači (číslo 4 → 5, snímka). NEOVERENÉ: zvuk sluchom, telefón. Zatiaľ nenasadené.
- 4.6 doladenie 2: hrdinský plameň (112 px) s veľkým číslom 4.2rem, nový originálny zvuk `seria` (nábeh, bubny, úder, trúbková fanfára G dur, zvončeky; vlastná syntéza, nie nahrávka Duolinga). Nenasadené.
- 4.6 doladenie 3: ožitie stromu (len keď bol strom pred dnešnou témou vädnúci, `ozil`): najprv vyschnutý strom (`.vyschnuty`), vietor (strom sa kýva, 3 pruhy, 24 listov v špirále do koruny), po 2,6 s sa vloží živý strom, cink a iskry; text oslavy sa posúva o `W`. S prefers-reduced-motion sa preskočí. Overené len snímkou zmrazených animácií. Nenasadené.

## 4.5 Admin pohľad pre vlastníka (vetva `claude/nervous-maxwell-53fcdb`, na základe 4.4, nenasadené, nepushnuté, čaká na „nasaď“)
- **Stránka** `admin.html` (ide na web, ale sama o sebe neukáže nič): prihlásenie cez Google, potom súhrny: rodiny, nové za 7 dní, aktívne dnes a za 7 dní, graf 14 dní, priemer tém na dieťa, vek detí, verzie appky, rozdelenie podľa počtu hotových tém, najčastejšie a najmenej dokončené témy, obľúbené témy, hry, angličtina, priatelia. Tému berie z `temy.js`. `noindex`.
- **Dáta:** appka (`zapisStat()` v `appka.html`, volá sa z `ulozAktivne` a pri uložení dieťaťa) zapisuje do `statistiky/{uid}` jeden anonymný dokument na rodinu: dátumy, počty, id hotových tém, id hier, verzia. Nikdy meno, e-mail, avatar ani obsah. Zápis len pri zmene (odtlačok), chyby sa ticho ignorujú.
- **Pravidlá:** `statistiky/{uid}`: zapisuje len majiteľ uid a len povolené polia (`platnaStat`), nikto okrem vlastníka nečíta (ani rodina sama). Vlastník = `jeVlastnik()`: Google prihlásenie + overený e-mail `kudela.alexo@gmail.com` (e-mail nie je tajomstvo, v repozitári nie je heslo ani kľúč; účet s heslom a rovnakým e-mailom neprejde). Vlastník nezíska prístup k ničomu inému (deti, rodič, profily, správy zostávajú zatvorené, otestované).
- Test pravidiel `zdroj\spusti.cmd test:rules`: 109 z 109 (nových 23). Pozor: ak beží iný emulátor na 8180, test spadne na „port taken“; ja som ho spustil s dočasnou konfiguráciou na 8190.
- Verzia 60 / `4.5`, NOVINKY v:60 (krátka veta o anonymných počtoch), cache `svet3-v24`.
- Kompromisy: bez Cloud Functions sa nedá agregovať na serveri, preto vlastník v prehliadači sčíta dokumenty (pri tisíckach rodín bude treba počítadlá). Hry, angličtina a priatelia sa zbierajú za zariadenie. Rodiny sa v prehľade objavia, až keď po aktualizácii otvoria appku. Po zmazaní všetkých detí ostane starý súhrn. Aktívne dni majú najviac 60 dní.
- Overené: pravidlá, admin na emulátore na 8190/9299 (vlastník vidí súhrny, cudzí Google účet „nemá prístup“, 375 px bez posuvu, tmavý režim). NEOVERENÉ: skutočné Google prihlásenie v admin.html (v paneli sa okno nedá otvoriť, použitý falošný token emulátora), zápis `zapisStat` z živej appky, nasadené pravidlá. Pred prvým použitím treba `deploy` (pravidlá aj appka) a dieťa musí aspoň raz uložiť pokrok.

### 4.5 doplnok: e-maily, blokovanie, zárobky, vzhľad
- Štatistický dokument má navyše `email` rodiča (appka ho zapisuje z prihlásenia; mená detí tam stále nie sú). Novinka v:60 to otvorene hovorí.
- Blokovanie: vlastník zapíše `blokovani/{uid}` (tlačidlo pri účte v `admin.html`, odblokovanie ho zmaže). Pravidlá `nieJeBlok()`/`smiePisat()`: zablokovaný účet nezapíše deti, profil rodiča, pokrok, štatistiky, profil priateľov, žiadosti, kódy ani správy; svoje dáta ešte číta a maže. Appku v telefóne to nevypne (len zákaz zápisu do databázy). Vlastný účet sa zablokovať nedá (tlačidlo je vypnuté).
- Karta „Zárobky“ je zatiaľ prázdna (0 €); dáta pribudnú, keď budú zdroj príjmov.
- Vzhľad `admin.html` v štýle appky (Baloo 2/Nunito, tmavý okraj, plastické tiene).
- Opravené pri skúške: čítanie `blokovani` najprv padalo (podmienka na zápis sa vyhodnotila aj pri čítaní), teraz je rozdelené. `test:rules` 121 z 121.

## 4.6 A – nový obsah: 69 tém (vetva `claude/strange-sinoussi-a04b43`, vychádza zo 4.5, nenasadené, nepushnuté, verzia NEZVÝŠENÁ)
- Témy 151 → 220. Pridané na koniec `T` v `temy.js` (blok `// ===== Nové témy 4.6 =====`), obrázky na konci `PROSTR`/`ART` v `obrazky.js` (blok `// ===== Nové témy 4.6 =====`, skladajú sa z existujúcich `P`, `K`, `kid` a pár vlastných kresieb).
- Po 3 témy v 23 oblastiach (angličtina nie je, rieši ju iná session): história (muzeum, mesta, rodokmen), politika (symboly, prava, referendum), ekonomika (cena, reklama, urok), život (posta, kniznica, sviatky), technika (wifi, fotoaparat, tlaciaren3d), veda (atom, skupenstva, svetlo), príroda (burka, sopka, fotosynteza), telo (potenie, skytavka, odtlacky), geografia (pust, rieky, ostrovy), psychológia (ucenie, trpezlivost, fantazia), kultúra (vianoce, velkanoc, film), zvieratká (zvspanok, zvjedlo, zvdomov), farby a tvary (trojuholniky, zrkadlo, teplefarby), doma (upratovanie, narodeniny, pecenie), čas a počasie (vietor, vcera, mraky), bezpečne (prechod, cislo112, helma), vesmír (komety, zatmenie, saturn), vynálezy (telefon, papirvyn, okuliare), planéta (ladovce, utesy, recyklacia), dejiny (cinskymur, mayovia, samuraji), biológia (opelenie, retazec, huby), doprava (metro, elektricka, mosty), digitálny svet (email, cloud, vyhladavac).
- Štruktúra podľa vekovej skupiny oblasti: bežné oblasti 3 otázky (3 odpovede + `h`) a 2 ťažké (`v: 's'`, 4 odpovede); oblasti `mladsi` 3 otázky po 3 odpovede; oblasti `starsi` 4 otázky po 4 odpovede. Emoji v odpovediach len tie, ktoré majú súbor v `e/` (ostatné chýbali, preto sú odpovede bez emoji).
- Do okruhu týždňa (`Tyzden`) sa zaraďujú samy podľa oblasti (`SKUPINY.kat`), nič sa nemenilo.
- Test: v `test.js` pri slučke tém je nový blok (vyplnené `t`, `m`, nové aj `s`, `p`, `o`; tvar `id`; bez „pre väčšie deti“; unikátne odpovede; obrázok má aspoň 6 vyfarbených výplní a nie je prázdny; aspoň 211 tém). Celý test trvá s 220 témami niekoľko minút (spúšťať na pozadí).
- Verzia sa nemenila (`VERZIA_APPKY`/`VERZIA_NAZOV`), `NOVINKY` sa nedopisovali a `index.html` sa necommitoval, aby nebol konflikt s inými obsahovými vetvami. Pri zlúčení: nastaviť verziu, doplniť riadok do `NOVINKY` (návrh: „Viac ako 60 nových tém: napríklad múzeá, sopky, električky, rodokmeň, e-mail. Pozri v Témach.“), `zdroj\spusti.cmd build`.
- NEOVERENÉ: celý emulátor s účtom a živé otvorenie nových tém v appke (obrázky som skontroloval na kontaktnom liste vo vstavanom prehliadači, fakty a text som čítal len ja, bez druhého pohľadu).

## Obsah B: nové misie a kvízy (vetva `claude/exciting-boyd-82217f`, vychádza zo 4.5, verzia sa NEMENÍ, nenasadené, nepushnuté)
- `misie.js`: +105 misií (spolu 231), po 7 v každej z 15 buniek (typ × náročnosť), id `d26…d46`, `k26…k46`, `p27…p47`, `c26…c46`, `v26…v46`. Štruktúra nezmenená; správna odpoveď (detektív, čo ak) a lož (pravdy) sú rozdelené cyklicky medzi pozície. Detektívky sú logické úlohy s jednoznačným riešením (overené ručne). Výber misie dňa sa nezmenil (typ podľa dňa mod 5, v rámci typu a úrovne sa točí zoznam), takže väčší zoznam sa prejaví sám.
- Nový súbor `kvizy.js`: `KVIZ_SADY` = 24 sád po 7 otázok (168). u=1 rýchly kvíz (3 odpovede), u=2 ťažký kvíz (4 odpovede, `v: 's'`), u=3 výzva (4 odpovede). Prvá odpoveď je správna, appka mieša sama. `tid` = existujúca téma (musí byť viditeľná pre vek dieťaťa). Zapojenie: `startKviz` v `appka.html` pridáva otázky zo sád (pomocná `navyse`), skript je v `appka.html`, `zostav.js` (číslo verzie), `sw.js` (JADRO) a `test.js`. `temy.js` sa nemenil. Pri zlučovaní: ak iná session mení `startKviz`, spojiť ručne (zmena je jedno miesto).
- NOVINKY: riadok `v: 61` (4.6) pridaný, `VERZIA_APPKY` ostáva 60: finálnu verziu nastaví zlučovacia session.
- Test: blok `OBSAH_B_TEST` (aspoň 100 nových misií, každá bunka aspoň 6, polia, jednoznačnosť odpovede, rozdelenie pozícií, 20+ sád a 150+ otázok, unikátne id, počet odpovedí, nové otázky sa naozaj objavia v rýchlom, ťažkom kvíze a výzve). Veta o hlase: nové otázky idú aj do zoznamu viet pre nahrávky (`vety.json`), nahrávky pre nové vety treba vygenerovať zvlášť.
- NEOVERENÉ: emulátor očami, vzhľad odpovedí bez emoji v rýchlom kvíze (odpovede majú prázdne emoji ako výzva), nahrávky hlasu pre nové vety.

## Obsah C: rozšírená angličtina (vetva `claude/exciting-wiles-e40804`, vychádza zo 4.5, verziu nemením, nenasadené, nepushnuté)
- `anglictina.js`: slov 343 → 778 (+435), viet 106 → 325 (+219), skupín 14 → 24 (nové: `ovocie`, `doprava`, `povolania`, `hudba`, `divoke`, `vesmir`, `veci`, `opacne`, `otazky`, `predlozky`; plus doplnené všetky pôvodné). Obtiažnosť 1/2 vyvážená, každá skupina má aspoň 4 ľahké slová a 5 viet. Skupiny sa v zozname kvízov objavia samy (ikona je zatiaľ všeobecná, `Ang.ikSkup` v appke pozná len pôvodné skupiny).
- 13 nových lekcií (`en-…`, 8 pre menších, 2 pre všetkých, 3 pre starších) sú na konci `anglictina.js` (`T.push`), aby sa nemenil `temy.js`; ich vlastné vyfarbené kresby sú tam tiež (`Object.assign(ART, …)`). Obrazok ma len lekcia, slovíčka v kvízoch sa kreslia bez obrázka (štruktúra to nemá), preto nové kľúče v `obrazky.js` nevznikli.
- Test: blok ANGLICTINA v `test.js` rozšírený (objem, unikátne slová a preklady, veta patrí k slovu v skupine, denný kvízik vyberá aj z nových skupín, pozície správnych odpovedí aspoň 25 % na každú, lekcie a neprázdne obrázky). `test` OK, `build` OK. NOVINKY: jeden riadok pri v:60 (zlučovacia session nech prečísluje).
- Overené: kresby 13 lekcií na kontaktnom liste v prehliadači. NEOVERENÉ: prihlásený účet/emulátor (node_modules chýba), kvíz ťukaním očami, nová lekcia v appke očami, výslovnosť (písaná po slovensky) treba prečítať človekom. `node zdroj/test.js` po výpise OK nekončí sám (visí, nie je to nová chyba), treba ho po OK ukončiť.

## 4.7 Zlúčenie vetiev (verzia 63 / 4.7, cache svet3-v26; vetva `claude/beautiful-montalcini-96ef1b`, zlúčené do main, NENASADENÉ)
- Zlúčené v poradí: 4.4 (hopeful-kirch), 4.5/4.5.1 (amazing-carson), 4.6 (pensive-booth), admin + súhrny (nervous-maxwell), obsah (strange-sinoussi 69 tém, exciting-boyd misie + kvízy `kvizy.js`, exciting-wiles angličtina). Vetva „Opravy z auditu 4.5“ neexistuje (len poznámky bugy-45.md), nezlúčené. Oprava prihlasovania nezlúčená.
- Konflikty: verzie/NOVINKY/sw.js/ODOVZDANIE (ponechané všetky záznamy, jedna nová novinka v:63), index.html vždy znova zostavený. Test `prazdne pole` upravený (téma angličtiny nemá `s`).
- Počty sedia: 220 tém (+13 angličtina = 233 v teste), 231 misií, 24 kvízových sád, 778 slov, 325 viet. `test` OK, pravidlá 121/121 (na vlastnom emulátore na porte 8290, lebo 5050/8180/9199 drží emulátor z hlavného priečinka, nezastavený).
- NEOVERENÉ: skúška v prehliadači (vstavaný prehliadač odmietol 127.0.0.1:5061), Domov, sprievodca, animácie, hra Čo je iné?, admin.html, 360 px/tablet, telefón. Preto NENASADENÉ.

## 4.8 Mesačný režim (verzia 62 / 4.8, cache svet3-v26; vetva `claude/quizzical-sinoussi-995b8f`, vychádza zo 4.6, NENASADENÉ, nepushnuté)
- Tmavý režim „Mesačný režim“: atribút `data-rezim="mesacny"` na `<html>`; voľba Svetlý / Mesačný / Podľa telefónu je v zariadení (`svet3:rezim`), neplatná hodnota = svetlý. Objekt `Rezim` v `appka.html` (hneď pred `esc`), karta `Rezim.karta()` v profile Ja nad Pozadím. Skript v hlavičke (`zostav.js`) nastaví režim ešte pred vykreslením; `theme-color` a farba stavového riadka sa prepínajú. Pozadie z profilu sa v noci ignoruje (`Pozadie.pouzi` zmaže inline `--fon`/`--b1..4`).
- CSS: pevné farby v CSS nahradené premennými `--line` (obrysy), `--shc` (tieň), `--dk` (stála tmavá na žltých a farebných plochách), `--t-yel/--t-grn/--t-blu`, `--off`, `--glass`, `--grad-warm` a `--p-XXXXXX` (tmavé verzie pastelových pozadí, s pôvodným hex ako záložnou hodnotou). Blok mesačného režimu je na konci `<style>`. Hviezdy (`.hviezdy`) a mesiac (`.luna`) sú v `.blobs`; selektory `.blobs > i`.
- Kreslené obrázky tém majú svetlé pozadie a ostávajú svetlé v rámčeku (obrys je svetlý).
- Test: blok `REZIM` v `test.js` (uloženie, načítanie, neplatná hodnota, karta v profile) a kontrola v hornej časti `test.js` (každá farebná premenná a každá `--p-` je aj v mesačnom režime, kontrast textu 4,5:1).
- Overené v prehliadači (375 px): prihlásenie, Domov, Témy, Hry, pexeso, Ja s prepínačom, téma s kvízom (správna ✓ a nesprávna ✗), Odznaky, Angličtina, Misia. Opravené po prvom pohľade: žltý text na žltom (nálepky, štítky Nové, karty Ja), angličtina, červené nadpisy odpovedí.
- NEOVERENÉ: emulátor s účtom (worktree nemá `node_modules`), tablet, Týždeň a Prehľad týždňa, strom múdrosti, Čo je iné?, režim do auta, okná (Čo je nové, sprievodca), plynulosť na telefóne, výsledok `spusti.cmd test` (visel, nevidel som ho; build prebehol). Možno ostali ďalšie pevné farby v JS (SVG v kartách, `style="--c:#..."`).

## 4.8 Zlúčenie a vydanie (verzia 64 / 4.8, cache svet3-v27; vetva `claude/youthful-chandrasekhar-11d227`, main)
- Zlúčené do 4.7: `quizzical-sinoussi-995b8f` (Mesačný režim; konflikty verzia, NOVINKY, sw.js, test.js, ODOVZDANIE vyriešené tak, že ostali obe zmeny, `index.html` znova zostavený), `epic-wright-144746` (oprava 23 tém, bez konfliktu).
- Z druhej alternatívy opráv (`elated-solomon-3e2962`) prevzaté len 4 kresby, ktoré boli jasne lepšie: `cinskymur`, `zrkadlo`, `ladovce`, `cloud`. Texty a kvízy z nej NEprevzaté (epic-wright má presnejšie vety; elated mal napr. „Čo je meniny?“, „pršia mraky“, „sonda pristála“ chybne). `samuraji` a `symboly` ostali z epic-wright.
- `pensive-booth` po 3d91b1d: ožitie stromu (012b908) a plameň (87c8687) boli už v main cez 4.7, nič ďalšie netreba.
- Test `node zdroj/test.js`: OK 233 tém. `test:rules` nespúšťaný (firestore.rules sa v tejto práci nemenilo oproti 4.7).
- Skúška v prehliadači (statický server na 127.0.0.1:5099 + bežiaci emulátor auth/firestore): bez chýb okrem známych (chýba `a/zoznam.json` s hlasom a registrácia service workera v paneli), 360 px bez posuvu, dlhé meno sa skráti, sprievodca, Týždeň a Prehľad týždňa, Mesačný režim (čitateľné), téma dňa a misia až do konca, 6 obrázkov tém. NEOVERENÉ: animácia série a ožitie stromu očami, Čo je iné?, denný kvízik angličtiny, tablet, telefón, iPhone.
- Nasadené na pokyn vlastníka v tejto session („už to nasaď, otestujem si to sám“).

## 4.8.1 Dokončenie nasadenia (verzia 65 / 4.8.1, cache svet3-v28; vetva `claude/strange-kilby-7d4dbb`)
- Príčina: nasadenie 4.8 neobsahovalo tri commity z `pensive-booth-0a5ab8` (3d91b1d, 87c8687, 012b908: prevaľovanie čísla série, hrdinský plameň, fanfára, ožitie vyschnutého stromu). Poznámka vyššie „už v main cez 4.7“ bola mylná. Teraz zlúčené (konflikty len ODOVZDANIE a sw.js), animácie používajú `var(--ink)` a v Mesačnom režime sú čitateľné.
- Zámerne vynechané: `elated-solomon-3e2962` 653f512 (druhá alternatíva opráv tém, 4 kresby už prevzaté v 4.8).
- Inventúra vetiev `claude/*` voči origin/main: chýbali len 3 commity z `pensive-booth-0a5ab8` (teraz zlúčené) a 653f512 z `elated-solomon` (zámerne vynechané). Počty: 233 tém (test OK), 231 misií, admin.html, Haptika, Čo je iné?, Týždeň, sprievodca sú v kóde. Opravy prihlasovania a auditu 4.5 neboli schválené, nezlúčené.
- Skúška v prehliadači (vlastný emulátor na 8190/9299, statický server s prepísanými portmi; starý emulátor z hlavného priečinka bežal od 7. 11. a Firestore nereagoval, zastaviť sa mi ho nepodarilo): téma → oslava (číslo 0 → 1 sa prevalí, hrdinský plameň) → misia; raz za deň (opakovanie neukáže oslavu); ožitie vyschnutého stromu (vyschnutý strom, vietor, 24 listov, ožije, „Strom ožil!“), aj v Mesačnom režime čitateľné. V konzole len známe chyby (a/zoznam.json 404, service worker v paneli). NEOVERENÉ: zvuk sluchom, telefón, plynulosť.

## Bezpečnosť (vetva `claude/bezpecnost-b73e20`, nad 5.1 `7e8a423`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Kontrola celej appky a opravy. Verziu, cache a NOVINKY nezvyšovala (zvýši zlúčenie spolu s ostatnými vetvami).
Overené: `test` (OK 233 tém; pozor, `node zdroj/test.js` po výpise OK sám neskončí, rovnako aj na `main`), `test:rules` 153/153
(9 nových testov „bezpečnosť: …“), `build`, emulátor: nový účet, dieťa, PIN (hash so soľou), Priatelia medzi dvoma účtami
(kód, žiadosť, prijatie, správy), kvíz (hviezdy v cloude), Dedinka, odhlásenie.

**Zmeny pravidiel (`firestore.rules`) na spojenie s inými vetvami:**
- `rozhovory/{rid}/spravy/{sid}` create: `sid.matches('^[A-Za-z0-9]{20}$')` (id ako z addDoc). Predtým sa dalo poslať priateľovi
  správu s vlastným id s HTML, ktoré appka vložila do stránky (XSS). V kóde je navyše `esc(x.id)` v `13-priatelia.js`.
- `kody/{kod}` create: `pid` je text v tvare id a `getAfter(profily/pid).data.kod == kod` aj `rodina == auth.uid`
  (kód vzniká len v dávke s profilom, ktorý ho má; nedajú sa hromadne zaberať kódy).
- `statistiky` (`platnaStat`): `email` je `''` alebo presne e-mail z prihlásenia (`request.auth.token.get('email', '')`),
  predtým mohol ktokoľvek zapísať do prehľadu vlastníka cudzí e-mail.

**Hlavičky a CSP:**
- `firebase.json` hosting `**`: nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, CSP `frame-ancestors 'self'`,
  Permissions-Policy (kamera, mikrofón, poloha… vypnuté), COOP `same-origin-allow-popups` (Google popup ide). `storage.rules` v `ignore`.
  Hosting emulátor hlavičky z firebase.json neposiela, preto ich treba po nasadení pozrieť v prehliadači (Sieť → index.html).
- Plná CSP je v `<meta>` v `index.html`: robí ju `zdroj/zostav.js` a sám vypočíta sha256 všetkých vložených skriptov
  (vložený `<script>` alebo `onerror=` sa nespustí). Preto `emo()` už nemá `onerror` v HTML, nahradilo ho jedno počúvadlo `error`
  v `01-zaklad-stav.js`. Nové externé adresy (iný CDN, písma z Googlu) treba doplniť do zoznamu v `zostav.js`.
  `admin.html` má vlastnú CSP (s 'unsafe-inline', vypisuje len cez textContent).
- `sw.js`: adresy `/__/` (prihlásenie Firebase) sa nikdy neberú z pamäte. VERZIA cache sa nemenila.

**Odhlásenie (`30-cloud-ucet.js`):** počká na uloženie (najviac 5 s), odhlási, zmaže kópiu databázy v prehliadači
(`terminate` + `clearIndexedDbPersistence`) a kľúče `svet3:aktivne`, `dedinka-*`, `soc-caka-*`, potom obnoví stránku.
Bez internetu (neuložené zmeny) nič nemaže, aby sa nestratil pokrok. Počítadlo zlých PIN-ov ostáva.

**`storage.rules`:** nové, všetko zakázané. Appka Storage nepoužíva. Nie je v `firebase.json` ani v deploy (na pláne Spark úložisko nemusí existovať);
ak v konzole Storage existuje, vlastník tieto pravidlá vloží ručne.

**Čo ostáva (nedá sa bez servera, len zapísané):** hviezdy a odznaky si zapisuje appka sama, takže rodič s konzolou si ich vie
upraviť vo svojom účte (horné hranice sú v pravidlách). PIN chráni pred dieťaťom v appke, nie pred niekým s nástrojmi vývojára
na prihlásenom zariadení. Žiadosť o priateľstvo môže poslať ktokoľvek, kto pozná alebo uhádne kód (≈7 mil. možností);
dieťa ju prijíma samo, voľný text ide len keď ho rodič zapne. Návrh pre vlastníka: prijatie nového priateľa až po PIN-e rodiča.
Odporúčania do konzoly (App Check, obmedzenie kľúča) sú v správe pre vlastníka, nič v konzole nemenené.
## Právo a App Store (vetva `claude/pravo-appstore-73ab09`, vychádza z 5.1, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- **Texty:** `sukromie.html`, `podmienky.html` (+ `pravne.css`) v koreni, sú aj verejné stránky aj text v okne v appke.
  Zástupné `[DOPLŇ …]` (prevádzkovateľ, adresa, kontaktný e-mail, dátum) musí doplniť vlastník **pred nasadením** (test na ne upozorní).
  Texty má skontrolovať právnik. Pri podstatnej zmene textov zvýšiť `SUHLAS_VERZIA`.
- **Funkcie** (`kod/10b-rodic-pravne.js`, `kod/33-cloud-pravne.js`, `styly/64-rodic-pravne.css`): zaškrtnutie súhlasu pri vytvorení účtu,
  obrazovka súhlasu raz pre staré účty a Google z „Mám účet“; panel rodiča → Nastavenia: zásady, podmienky, stiahnutie údajov (JSON),
  zmazanie účtu a všetkých údajov (heslo alebo Google); rodičovská brána `Pravne.brana(...)` pred zdieľaním kódu priateľa a každým odkazom von.
- **Nové správanie:** odstránenie dieťaťa aj odobratie priateľa zmaže správy medzi nimi (potvrdzovacie okno to hovorí).
- **App Store:** `zdroj/appstore.md` (v `zdroj/`, aby sa nenasadil a netreba meniť `firebase.json`).
- **Zmeny pravidiel (spojiť s vetvou bezpečnosti), len tri:** 1. `rodiny/{uid}/rodic/{profil}`: popri `profil` aj dokument `suhlas`
  (funkcia `platnySuhlas`: kľúče `verzia`, `upravene`); 2. `rozhovory/{rid}/spravy/{sid}`: `allow delete` rodičovi jedného z dvoch detí;
  3. `rozhovory/{rid}/citane/{pid}`: rovnaké `allow delete`. `storage.rules` ani `firebase.json` sa nemenili.
- **Pri zlúčení:** zvýšiť `VERZIA_APPKY`/`VERZIA_NAZOV` a cache v `sw.js` (v `JADRO` pribudli tri súbory), `build`, `test`, `test:rules`.
  Návrh novinky: „Pre rodiča: zásady ochrany údajov, stiahnutie údajov a zmazanie účtu sú v Nastaveniach.“
  Pravidlá nasadiť spolu s appkou (bez nich zmazanie účtu skončí chybou).
- **Overené:** `test` OK (233 tém), `test:rules` 171/171, emulátor (375 px): registrácia bez súhlasu neprejde, so súhlasom sa zapíše;
  text v okne; brána so zlým a správnym PIN-om; export bez PIN-u; zmazanie so zlým heslom neprejde, so správnym zmaže účet, všetky jeho
  dokumenty aj správy a priateľovi ostanú jeho údaje; obrazovka súhlasu pre starý účet.
- **Neoverené:** zmazanie a súhlas cez Google, uloženie súboru a zdieľanie na iPhone, bez internetu, verejné stránky po nasadení.
- **Obmedzenia a otvorené:** správy s priateľmi odobratými pred touto verziou ostali v databáze bez odkazu (na žiadosť zmazať v konzole);
  neprijaté odoslané žiadosti z iného zariadenia sa upracú až keď si ich príjemca otvorí; záznam v `blokovani` po zmazaní účtu ostáva.
  `statistiky` obsahujú e-mail rodiča (appka ich v novinke 4.5 nazvala anonymnými): na rozhodnutie. Chýba „Nahlásiť“ správu
  a prihlásenie Apple (pozri `zdroj/appstore.md`). E-mail vlastníka je vo verejnom repozitári (`firestore.rules`, `firebase.json`) už z predošlých verzií.
## Dedinka opravy (vetva `claude/dedinka-opravy-589138`, vychádza z 5.1 `7e8a423`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

Hľadanie a oprava chýb Dedinky. Dizajn sa nemenil. Overené na emulátore (nový účet, prechod zo starej verzie, dve deti,
obnovenie stránky, bez internetu, noc, telefón na výšku aj na šírku, počítač). Skutočný telefón neoverený.

- **Opravené:** mierka scény a izby (kód bol omylom za komentárom: široký displej sa nevyplnil, izba pri stavaní mala zlú
  mierku); truhlička mala kód otvárania dvakrát a platil starší (novší vizuál s iskrami bol mŕtvy), dvojité ťuknutie na Hotovo
  preskočilo ďalšiu oslavu; šuflík stavania bol na šírku a po otočení mimo obrazovky (nástup scény nechával `transform`);
  hra nedala hviezdy, kým sa dedinka nenačítala z cloudu; tvar slova hviezda v hláškach; `zdroj/test.js` po dobehnutí skončí
  (predtým visel na 15 s časovači a vyzeral ako zaseknutý: úspech = riadok `TESTY HOTOVE`).
- **Dve čísla hviezd (rozhodol vlastník: hviezdy na míňanie):** hlavička ukazuje mešec dedinky (`hviezdyNaMinanie()`),
  kým sa dedinka nenačíta, všetky hviezdy. Hry sa odomykajú ďalej podľa všetkých získaných hviezd, profil Ja ukazuje
  všetky získané (štatistika), texty „chýba N“ pri zamknutých hrách rátajú so všetkými hviezdami. Tak to má ostať (vlastník 27. 11.).
- **Meno v hlavičke len na Domove (vlastník 27. 11.):** `paintHead` dáva `#pozdrav` `hidden` mimo Domova (aj v téme, hre, aute); avatar, zvuk a hviezdy ostávajú. Test v `test.js`, overené na 375 a 1280 px a v Mesačnom režime.
- **Ostáva (riziko):** dva telefóny naraz: kto pri pomalom internete stavia skôr, než príde dedinka zo servera, prepíše
  zmeny z druhého telefónu (dokument sa zapisuje celý). Na šírku je šuflík nízky, veci sa v ňom posúvajú.
- Skúšanie: `zdroj\spusti.cmd emulator` býva obsadený inou session; poznámky a skripty sú v zdieľanej zložke tejto session
  (`dedinka-opravy.md`).

## 5.2 Zlúčenie (vetva `claude/zlucenie-52-c1b458`, verzia 70 / 5.2, cache `svet3-v34`, NENASADENÉ, nezlúčené do `main`)

Spojené tri vetvy v poradí bezpečnosť, právo, Dedinka (aj neskoršie commity `be0e9ec`: hlavička ukazuje mešec, a `5ae7b09`:
meno dieťaťa v hlavičke len na Domove, overené na emulátore: Domov ukazuje „Ahoj, meno!“, Témy, Dedinka, Priatelia a Ja nie).
Dozlúčený aj druhý commit práva `05b11e1` (cookies, licencie, súhrn o používaní len so súhlasom): `test:rules` 182/182, test a build OK;
na emulátore sa otvoria všetky štyri texty, bez súhlasu sa `statistiky` nezapíšu, po zapnutí áno, po vypnutí sa zmažú, zmazanie účtu nechá databázu prázdnu.
Na `main` ani na web nič nešlo, čaká sa na slovo vlastníka.

- **Konflikty:** import v `30-cloud-ucet.js` (spojené `waitForPendingWrites` z bezpečnosti a `getDocsFromServer` z práva), koniec
  `zdroj/test.js` (testy súkromia aj časovač konca z Dedinky), `ODOVZDANIE.md`, `index.html` sa vždy vytvoril znova buildom.
  `firestore.rules` sa spojili samy: platia oprávnenia z bezpečnosti aj súhlas a mazanie správ z práva, `test:rules` 180/180.
- **Nájdená chyba pri spájaní:** CSP z bezpečnosti povoľuje vložené skripty podľa odtlačku. Keď mal zdrojový súbor konce riadkov
  CRLF, prehliadač ich zmenil na LF, odtlačok nesedel a **appka sa vôbec nespustila** (bez chyby v testoch). `zostav.js` teraz pred
  výpočtom odtlačkov mení CRLF na LF. Vetva Dedinky prepisuje súbory na CRLF (Windows): pri ďalšom zlučovaní použiť
  `git merge -X ignore-space-at-eol` a súbory vrátiť na LF.
- **Úvod 5.1:** berie na koniec len novinky 5.1 (`v === UVOD51_OD`), inak by vety 5.2 vytlačili dedinku. Kto prichádza z 5.1,
  dostane obyčajné okno noviniek 5.2.
- **Overené:** `test` OK, `test:rules` 180/180, `build`. Emulátor (headless Chrome 375 px, bez chýb CSP): nový účet bez súhlasu
  neprejde, so súhlasom áno (zapíše sa `rodic/suhlas`); zásady a podmienky sa otvoria v okne; PIN dobrý/zlý; dve deti a prepnutie;
  Priatelia medzi účtami A a B (kód, žiadosť, prijatie); Dedinka sa načíta, hlavička ukazuje mešec; export (deti, priatelia, súhlas,
  bez PIN-u); zmazanie účtu A: v databáze ostali len údaje B, B už nemá priateľa, prehliadač A bez údajov; prechod zo 5.1 ukáže okno
  noviniek 5.2; odhlásenie zmaže údaje Firestore z prehliadača.
- **Neoverené:** odoslanie a zmazanie správy medzi priateľmi (skúšobná správa sa neodoslala, chyba bola v mojom skripte, nie v appke),
  kvíz len testami, Google prihlásenie, skutočný telefón. Po zapnutí priateľov mal účet B v `kody` dva kódy (pozrieť, či starý ostáva).
- **Pred nasadením:** doplniť `[DOPLŇ …]` v `sukromie.html` a `podmienky.html` (kontakt, prevádzkovateľ, dátum); App Check
  a obmedzenie kľúča v konzole (odporúčanie z bezpečnosti); `storage.rules` vložiť ručne, ak Storage existuje. **Pozor:** v hlavnom
  priečinku má vlastník necommitnutú zmenu `firebase.json` (kvôli `video\`), táto vetva mení v `firebase.json` hlavičky (CSP,
  nosniff, Permissions-Policy). Pri nasadení obe zmeny spojiť, nič neprepísať. Hlavičky po nasadení pozrieť v prehliadači (Sieť → index.html).
- Vstavaný prehliadač appky Claude sa na emulátor tejto session nedostane (podáva len starú kópiu zo service workera), preto headless Chrome.

### Právo, druhé kolo (27. 11., tá istá vetva, NENASADENÉ, verzia NEZVÝŠENÁ)

- Nové stránky `cookies.html` a `licencie.html` (aj v okne v appke; odkaz v profile Ja, v paneli rodiča a pri registrácii). V `sw.js` `JADRO`.
- **Zmena správania:** súhrn o používaní (`statistiky`) sa posiela **len so súhlasom rodiča** (panel → Nastavenia → Nepovinné, predvolene
  vypnutý, vypnutie ho zmaže). `admin.html` uvidí (a vie zablokovať) len rodiny, ktoré ho zapli. Novinka z 4.5 o „anonymných počtoch“ neplatí.
- **Opravená stará chyba:** vzor dátumu v `zapisStat` nemal spätné lomky, takže súhrn sa od 4.5 nikdy neodoslal (preto môže byť
  `admin.html` prázdny). Vlastník nech v konzole overí, že `statistiky` sú prázdne.
- Overené (druhé kolo): `test`, `test:rules` 173/173, emulátor: prepínač súhrnu (predvolene vypnutý, zapnutie dokument vytvorí, vypnutie
  zmaže), nové texty v okne, odkaz v profile Ja, v prehliadači žiadne cookies. Proces `test` po „OK“ ostáva visieť (stará vec).
- `firestore.rules`: k trom zmenám vyššie pribudlo v `platnySuhlas` nepovinné pole `stat` (áno alebo nie) a upravený komentár pri `statistiky`.
- `zdroj/pravne-kontrola.md`: zákony, čo spĺňame, čo chýba, záznam o spracúvaní, návrh DPIA, postup pri úniku, kde doplniť `[DOPLŇ …]`.
- Čaká na vlastníka: forma prevádzkovateľa, kontakt, či budú platby.
- **NASADENÉ 27. 11. 2026** na slovo vlastníka („Nasaď aj tak“, cez hlavnú session; vie o `[DOPLŇ …]` v právnych textoch).
  `origin/main` = `3769e4b` (rýchly posun z tejto vetvy). Nasadené z worktree tejto vetvy (`zdroj\spusti.cmd deploy`: hosting,
  `firestore.rules`, auth), takže `video\` a necommitnuté súbory z hlavného priečinka na web nešli. Web overený: 5.2, `svet3-v34`, všetky
  nové hlavičky, štyri právne stránky 200, `video/`, `zdroj/`, `ODOVZDANIE.md`, `storage.rules` 404, ostrá appka bez chýb CSP
  (ostáva len stará 404 `a/zoznam.json`). Záloha: `Plocha\svet-za-3-minuty-5.2.zip` (bez `.git` a `node_modules`).
- **`storage.rules` nenasadené:** `firebase.json` nemá časť `storage` a appka Storage nepoužíva (Spark). Keď sa Storage zapne, vložiť ich v konzole.
- **Hlavný priečinok ostal na 5.1:** lokálny `main` je checknutý v `Documents\svet-za-3-minuty` a vlastník tam má necommitnutý
  `firebase.json` (pridané `video/**` do `ignore`) a `.gitignore`. Pred `git pull` treba jeho zmenu odložiť, po ňom do nového
  `firebase.json` (s hlavičkami) znova doplniť `"video/**"` do `ignore` a nasadzovať až potom, inak by deploy z hlavného priečinka poslal `video\` na web.

## Bezpečnosť, 2. kolo (vetva `claude/bezpecnost-2` z `claude/zlucenie-52-c1b458`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Prejdené novinky 5.2 (zmazanie a export účtu, súhlas rodiča, rodičovská brána, stránky so zásadami, súhrn o používaní) a znova Dedinka.
Overené: `test` (TESTY HOTOVE), `test:rules` 188/188 (7 nových „bezpečnosť: …“), `build`, emulátor: nový účet so súhlasom,
kúpa v Dedinke sa uloží do cloudu a vráti po načítaní, zapnutie súhrnu bez chyby, žiadne chyby pravidiel ani CSP v konzole.

**Zmeny pravidiel (`firestore.rules`):**
- `statistiky/{uid}` create/update: navyše `get(rodiny/uid/rodic/suhlas).data.get('stat', false) == true`. Súhrn o používaní
  sa do databázy dostane len so súhlasom rodiča (predtým to strážila len appka; stará 5.1 by ho zapisovala aj bez súhlasu).
- Dedinka (`rodiny/{uid}/deti/{dieta}/hra/{dok}`): `minute <= body - start + dar` (predtým `body + dar`, teda bez odpočítania
  štartu; dalo sa minúť viac, než ukazuje mešec) a pri zmene sa `start` nesmie meniť (zmena štartu by nafúkla mešec).
  Kód Dedinky sa nemenil; sessions `ded-*` nech `start` po založení nemenia a mešec nech ostáva `body - start + dar - minute`.

**Kód:** `10b-rodic-pravne.js`: rodičovská brána teraz chráni aj odkazy `mailto:`, `tel:` a iné mimo webu (predtým len http/https);
`javascript:`, `data:` a `blob:` odkazy sa vôbec neotvoria (stiahnutie s `download` ide ďalej).

**Prejdené bez nálezu:** export (PIN sa nedáva, len vlastné dáta a spoločné rozhovory), zmazanie účtu (najprv potvrdenie heslom,
po ňom zmazanie kópie v zariadení), mazanie rozhovorov (môže len rodič jedného z dvoch detí), súhlas (len vlastník, len známe polia),
zásady v appke sa vkladajú z vlastných súborov bez odkazov, export ide cez Blob a `download`.

**Čo ostáva (nedá sa bez servera):** hviezdy (`body`), dar z truhličiek (`dar`) a čakajúce truhličky si zapisuje appka sama,
horné hranice sú v pravidlách. Kto má nástroje vývojára a prihlásený účet, vie si ich pridať vo vlastnom účte (iným to neuškodí,
priatelia vidia len vyšší počet). Plná ochrana by potrebovala Cloud Functions (plán Blaze).
## Dedinka: telefóny a jednoduchšie stavanie (vetva `claude/ded-mobil-stavanie-8f610a`, vychádza z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Telefóny (príčiny, nie jedna veľkosť):
- Staršie iPhony (Safari pred iOS 16.4): lookbehind `(?<=` v `teaser` (03) a `vetyZ` (06) zhodil celý skript appky. Prepísané, test stráži, aby sa nevrátil.
- Na šírku zaliezal spodok scény pod spodnú lištu (výpočet ju ignoroval pri nízkej scéne, min. výška 300). `DedScena.rozmer` teraz ráta lištu vždy, na nízkom displeji na šírku sa skryje horná lišta appky.
- Panel hore (nadpis, Cesta mesiaca, Všetky hry, Stavať) je jedna mriežka `.ds-panel` (2 rady na výšku, 1 rad na šírku), nič sa neprekrýva ani pri 320 px a 130 % písma.
- Bezpečné okraje: panel hore pri stavaní a na šírku pod hodinami/výrezom (`env(safe-area-inset-*)`), šuflík vpravo s okrajom.
- `dvh` má náhradu `vh` (staršie prehliadače), nástup Dedinky je len prelínanie (posun `rise` kazil meranie a pevný šuflík).
- Posun scény sa pamätá ako podiel (stred pohľadu), takže pri otočení, stavaní a návrate z hry ostane ten istý kus dedinky.

Stavanie (27-dedinka-stavanie.js, 62-dedinka-stavanie.css):
- Jeden rad skupín s kresbou (Batoh s počtom, Domčeky, Stromy a kvety…) namiesto kariet Batoh/Obchod + skupín.
- Pásik vybranej veci: kresba, cena, „ostane ti N hviezd“ (z batohu „zadarmo“, predaj), veľké Zrušiť.
- Ťahanie z pásu do dedinky (pointer events), prichytí sa k najbližšiemu žltému miestu; spustí sa len pohybom k dedinke, posúvanie pásu ho nespustí. Pustenie mimo miesta nič nekúpi.
- Svietia len miesta, kam sa vec zmestí (väčšie, s pulzujúcou žiarou); ťuk do 220 ms po posunutí scény sa nepočíta.
- Ťuk na postavenú vec ju hneď zdvihne (ťuk na žlté miesto ju presunie), druhý ťuk ju pustí. Tlačidlo sa volá Presunúť.
- Po kúpe vyletí „−cena“, mešec hore zablikne.
- Na šírku (telefón aj tablet, šírka od 560) je šuflík panel vpravo, scéna ostane na celú výšku.

Skúšanie: vlastný emulátor a skripty v zdieľaných poznámkach `mobil\` (porty 9399, 8380, server 5093, `statik.js` vyhodí CSP, lebo prepisuje porty v skripte). `p2.js` = 12 veľkostí (aj `FONT=130%`), `p3.js` = stavanie s ťahaním. Snímky `mobil\shots\c-*`, `f-*`, `s-*`.
Pri zlučovaní pozor: `26-dedinka-scena.js` html() teraz vkladá `DedCesta.vstup()` a `DedStav.tlacidlo()` do `.ds-panel`; staré absolútne pozície v `62-dedinka-cesta.css` prebije `.ds-panel .ds-cesta-vstup`.
## Dedinka farby (vetva `claude/ded-farby-ff67de`, vychádza z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, NENASADENÉ, nezlúčené)

Úloha: Dedinka farebnejšia a veselšia, deň aj noc. Funkcie ani dáta sa nemenili.
- **Steny** (`obrazky.js`, `stF` pri `stena()`, hríb, mlyn): bledé pastely palety (`*-l`, `card`) sa v Dedinke kreslia sýtejšou omietkou
  `--dv-st-sun/coral/sky/teal/leaf/violet/krem` (deň aj noc v `60-dedinka-kresby.css`). Platí aj pre budovy hier a pre farby, ktoré si dieťa vyberie.
  Krúžky farieb v šuflíku (`dstFarba`, `27-dedinka-stavanie.js`) ešte ukazujú pôvodné bledé `--*-l`; kto robí stavanie, môže ich prepnúť na `--dv-st-*`.
- **Každý domček iný:** `ODTIENE` a `odtien()` v `obrazky.js`: domček bez farieb od dieťaťa dostane podľa miesta (`miesto: kl`, jediný riadok
  v `26-dedinka-scena.js` `veci()`) jednu zo 6 až 7 ladiacich kombinácií stena/strecha/dvere (hodnoty z `VOLBY`, prvá = pôvodná kresba).
  Farby vybrané dieťaťom majú prednosť. Hlavný dom sa nemení. Náhľad „Pôvodná“ v šuflíku ukazuje základnú kresbu, nie odtieň miesta.
- **Okenice** na hlavnom dome (`okenice()`, farba dverí, inak tyrkysová).
- **Polia na druhom kopci** (`DedScena.polia()`): repka, levanduľa, maky, obilie, zelenina; zakrivené okraje, riadky kvetov ako bodky,
  medze z kríkov. Farby `--ds-pole*` (v noci tlmené, bodky svietia ako svetlušky). Na lúke viac kvietkov a 6 farieb.
- Test: `farba steny` čaká `--dv-st-coral`; nový test: susedné domčeky majú iné farby a voľba dieťaťa má prednosť.
- Snímky pred a po (deň, noc, telefón, počítač): zdieľaný priečinok poznámok `ded-farby\`.
- Skúšanie: vlastný emulátor (porty 9395/8395) a statický server, ktorý v `index.html` vyhodí CSP (inak hash nesedí po prepise portov).
## Cesta mesiaca v noci (vetva `claude/ded-cesta-mesiaca-0bff71`, z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

- Cesta mesiaca je nočná scéna: tmavomodrá a fialová obloha, hviezdy (trblietajú sa), súhvezdia, padajúce hviezdy, oblaky
  s odleskom mesiaca, vznášajúce sa papierové lampáše, svetlušky. Cesta ide **zdola nahor**: od námestíčka a brány v dedinke
  dole cez kopce so stromami a domčekmi (kresby z `obrazky.js`, farby `.dv-nocny`) oblohou až k veľkému žiariacemu mesiacu
  (svätožiara dýcha, krúžky, krátery). Hore je cesta užšia a zastávky menšie (perspektíva). Prejdená časť je zlatá so žiarou.
- Kresba scény: nový `zdroj/kod/27b-dedinka-cesta-noc.js` (`DedCestaNoc`), štýly nový `zdroj/styly/62c-dedinka-cesta-noc.css`.
  Obrazovku skladá `DedCesta.html` (27-dedinka-cesta.js): hore Späť (lepí sa navrch) a hlavička s postupom, scéna, dole na tráve
  Úlohy týždňa a Späť do dedinky. Nočné pozadie robí trieda `ct-noc-on` na `body` (zapína `DedCesta.po`, vypína `render`).
- Po príchode sa pohľad postaví dole k dedinke a plynulo vyjde na aktuálnu zastávku (`DedCesta.prisiel`); pri prekreslení
  (vyzdvihnutie) ostane na mieste. Prechod z dedinky `DedCestaNoc.prechod`: dedinka klesne, zhora sa spustí noc, vyjde mesiac
  s nápisom, potom sa noc rozplynie do scény. Späť ide starým prechodom s oblakmi.
- Tlačidlo Cesta mesiaca v dedinke je nočné (tmavomodré, kreslený mesiačik s trblietavými hviezdičkami); poloha ostala z 62-dedinka-cesta.css.
- Pri `prefers-reduced-motion` nič nebliká ani sa nehýbe, prechod je len krátke zatmenie a scéna skočí rovno na zastávku (overené).
- Logika postupu, truhličiek, odmien a dáta sa nemenili. Otváranie truhlice nechané na `ded-truhla`.
- Test: nová kontrola v `zdroj/test.js` (nočná scéna, mesiac, dve tlačidlá Späť, zastávka 1 nižšie ako 15 a tá nižšie ako 30).
- Snímky: priečinok poznámok sessions `ded-cesta-mesiaca\` (telefón 375, počítač 1280, prechod).
- Zlučovanie: v `27-dedinka-cesta.js` sa menili len `vstup` (ikona), `klik('cesta')`, `html`, `po`, `spat` a klik na `data-cesta-mes`;
  v `62-dedinka-cesta.css` len odstránené pravidlá starej vlnovky. `ded-farby` môže meniť `--dv-*`: scéna ich berie cez `.dv-nocny`.
## Dedinka: nové otváranie truhličky (session `ded-truhla`, vetva `claude/ded-truhla-7169ac`, NENASADENÉ, verzia nezmenená)

- Nové súbory: `zdroj/kod/27b-dedinka-truhla.js` (kresba `truhla`, `truhlaSvg`, `batohSvg`, `mesecSvg` a celé `otvor`) a
  `zdroj/styly/62b-dedinka-truhla.css` (farby podľa druhu cez `.tr-k-drevo` a ďalšie, deň aj noc, okno a všetky animácie). Zaradené
  v `zdroj/appka.html` hneď za `27-dedinka-cesta.js` a `62-dedinka-cesta.css`. Zo starých súborov som vybral len starú kresbu a starý
  `otvor` (a `TRUHLA_FARBY`), zvyšok Cesty mesiaca je nedotknutý, aby sa to dalo spojiť s `ded-cesta-mesiaca`.
- Tok: truhlička priletí a dopadne (prach, tieň), čaká a hojdá sa, svieti. Drevená a uvítacia sa otvorí na 2 ťuknutia, strieborná
  a zlatá na 3 (bodky ukazujú postup, veko poskočí a spod neho svieti). Veko sa pružne odklopí, lúče, iskry, konfety (`FX`), pri zlatej
  záblesk a dážď konfiet. Tri veci vyskočia z truhlice jedna po druhej (strieborná a zlatá s odleskom a lemom). Po výbere „Super!“:
  vec letí do batohu, hviezdy do mešca (kreslené ciele dole), potom sa okno zavrie. „Preskočiť“ a ťuk počas animácie idú rovno na
  výber. Obmedzený pohyb: jedno ťuknutie, bez letov. Pohyb len `transform` a `opacity` (lúče na pozadí sa točia ako jedna vrstva).
- Logika a dáta odmien bez zmeny (`Dedinka.truhlaNabidka`, `truhlaOtvor`). Test, build prešli. Overené snímkami po fázach (deň, noc,
  zlatá, drevená, uvítacia, široká obrazovka) a na emulátore skutočnými ťuknutiami (uvítacia truhlička, vec v batohu).
- Snímky a skript: `side-session-notes\local_269d6fc2-…\truhla\` a `truhla-snimky.js` (statický server `zaklad-50-server.js` z hlavnej
  zložky poznámok, port 5072; od 5.2 treba v CDP `Page.setBypassCSP`, inak pomocné skripty nefungujú).
- Pozor pri skúšaní: service worker drží starú verziu, po builde treba v prehliadači odregistrovať SW alebo tvrdo obnoviť.

## Zlúčenie 5.3 (vetva `claude/zlucenie-53-0549be` z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené do `main`, nepushnuté)

- Zlúčené v poradí: `bezpecnost-2` (70552e3), `ded-mobil-stavanie-8f610a` (812d7e7), `ded-farby-ff67de` (cb1e831),
  `ded-cesta-mesiaca-0bff71` (3481f8e), `ded-truhla-7169ac` (f1399fc). Konflikty: `ODOVZDANIE.md` (obe časti), `index.html`
  (znovu zostavený), `zdroj/appka.html` (zaradené oba nové súbory: `62c-dedinka-cesta-noc.css` aj `62b-dedinka-truhla.css`,
  `27b-dedinka-cesta-noc.js` aj `27b-dedinka-truhla.js`), `26-dedinka-scena.js`: vetva mobil uložila 5 súborov s CRLF
  (03, 26, 27-stavanie, 61, 62-stavanie), vrátené na LF a zmeny farieb doplnené čisto.
- Mešec: dáta Dedinky (`25-dedinka-data.js`) žiadna vetva nemenila, `start` sa po založení nemení, nové stavanie aj truhlica idú cez
  `Dedinka`. Overené v databáze emulátora: kúpa 60 → `minute: 60`, `start: 0`, mešec 40, pravidlá zápis prijali.
- 5.3: `VERZIA_APPKY` 71, `VERZIA_NAZOV` '5.3', cache `svet3-v35`, 4 novinky (farebnejšia dedinka, ľahšie stavanie, Cesta mesiaca v noci, nová truhlička).
- Testy: `test` TESTY HOTOVE, `test:rules` 188/188, `build` OK.
- Emulátor (390×844, 360×640, 844×390, 1280×800; deň aj Mesačný režim): nový účet so súhlasom, PIN rodiča, novinky 5.3, uvítacia truhlička
  (2 ťuknutia, vec v batohu), stavanie (kúpa 100 → 40, „−60“, Späť vráti hviezdy, opätovná kúpa, Hotovo, po obnovení a v databáze rovnako),
  súhrn o používaní (so súhlasom `stat: true` sa zapíše `statistiky/uid`), prechod a nočná Cesta mesiaca zdola k mesiacu, scéna sa zmestí
  nad spodnú lištu, na šírku šuflík vpravo. Prechod 5.2 → 5.3: súbory 5.2 (cache v34) podložené, potom 5.3 → nový SW, cache v35, dáta ostali,
  okno noviniek 5.3. Snímky: zdieľané poznámky `zlucenie-53\` (01–29.jpg).
- Konzola: žiadne chyby appky. Len emulátorové: 404 `a/zoznam.json` (hlas je mimo repozitára) a CSP blokuje rámik emulátora prihlásenia
  `127.0.0.1:9199` (ostrá CSP povoľuje len firebaseapp.com; zlúčením sa CSP nemenila).
- Neoverené: skutočný telefón (iPhone, Android). Ostáva z farieb: krúžky farieb v šuflíku stále ukazujú bledé `--*-l` (dizajn som nemenil).
- Nasadenie len na slovo vlastníka: zlúčiť do `main`, push, `zdroj\spusti.cmd deploy`.

### 5.3 nasadená (28. 11., na slovo vlastníka „Áno, nasaď“ cez hlavnú session)
- `main` = `e87038f` (fast-forward z `f6ecb93`), pushnuté. `zdroj\spusti.cmd deploy` z worktree: hosting (3 zmenené súbory), `firestore.rules`, auth. `storage.rules` nie.
- Web overený: verzia 5.3, cache `svet3-v35`, hlavičky (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy) sedia, `video/`, `ODOVZDANIE.md`,
  `zdroj/`, `firestore.rules`, `test-out-46.txt` vracajú 404. Appka sa načíta bez chýb CSP (jediné 404 je `a/zoznam.json`, hlas mimo repozitára, aj v 5.2),
  kód Dedinky, nočnej cesty a truhlice sa načíta a kreslí. Samotnú Dedinku na webe som neotváral (potrebuje ostrý účet), overená bola na emulátore.
- Záloha: plocha `svet-za-3-minuty-5.3.zip`. Lokálny `main` v hlavnom priečinku som nemenil (necommitnuté súbory vlastníka).

## Dizajn od dizajnérov (vetva claude/dizajn-dizajneri-afbdb4, 28. 11. 2026, NASADENÉ ako 5.4 na pokyn vlastníka)

Zdroj: Figma „alex appka“ (odkaz má vlastník). Návrh je zatiaľ len 4 obrazovky na telefón: Prihlásenie, Domov, Témy,
Priatelia (prázdna). Ostatné rámy sú snímky starej appky a obrázok sovy zo Shutterstocku (licencia, nepoužiť).
Figma bez prihlásenia: kresliace plátno ovládať cez `WheelEvent` s `ctrlKey` (priblíženie) a ťahanie rukou.

- Vetva stojí na `origin/main` 5.3. Verzia ani `NOVINKY` nie sú zvýšené (urobí zlúčenie). Pri vydaní zvýšiť `VERZIA` v `sw.js`,
  aby si telefóny stiahli nové písma.
- Písmo **Mali** (OFL, `pisma/mali-*`, rodina „Svetom Ruka“) na nadpisy aj text. Písmo z návrhu (Gochi Hand) nemá Ľ, ď, ť.
- `zdroj/styly/70-dizajn.css`: tenké teplé sivé obrysy, mäkké tiene, pastelové plochy, plávajúca spodná lišta, deň aj Mesačný režim.
- Prihlásenie: bez krajiny, veľký nápis Svetom a Múdra na písmene S (`04-ucet-brana-postavicka.js`).
- Domov: bez krajiny a smerovníka k dedinke, dve tlačidlá **Prejsť si tému** a **Spustiť kvíz** (`data-tema-kviz` ide rovno
  na otázky dnešnej témy, `22-zaklad-udalosti.js`).
- Témy: oblasti sú rozbaľovacie (`details.dz-akord`, otvorené si pamätá `TEMY_OTV` v `13-priatelia.js`), témy v mriežke.
- Ešte v starom štýle: kvíz, téma, hry, Ja, Priatelia (tam majú tvrdé atramentové tiene). Čakajú na ďalšie návrhy.
- Kolo 2 (pokyny vlastníka): Témy majú oblasti len raz (rozbaľovací zoznam s pásikom postupu), Príroda má ikonu zemegule.
  Domov bez Ďalšej odmeny, Režimu do auta a Pasu (presunuté do Ja, sprievodca ukazuje tam). Nové kresby Angličtina a Objavuj,
  nové ikony lišty (`appka.html`). `zdroj/kod/20b-dizajn.js`: strom múdrosti za lístkom (tlačidlo so stromčekom posunie obsah
  Domova dole, `DomStrom`, ťuknutia rieši `Strom.klik`), Múdra letí na bidielko pri posune (`DzLet`), pri posúvaní Dedinky
  a Cesty mesiaca stoja animácie v kresbách (`body.dz-tah`). Dedinka siaha po vrch obrazovky, Cesta mesiaca má hornú hranu
  rozmazanú a bez rozmazania pozadia (sekala sa).
- Kolo 3: **jedna Múdra pre celú appku** (`DzSova` v `20b-dizajn.js`). Obrazovky majú miesta `.dz-miesto` (data-miesto,
  data-vyraz, data-prio); po `render()` Múdra preletí (vzlet, oblúk, mávanie, iskričky, pristátie s prachom, reakcia
  z `24-mudra.js`), kde miesto nie je, odletí. Domov: nad lístkom, pri posune nižšie letí do domčeka (`DzKresby.domcek`,
  v noci svieti vchod a lampáš), pri otvorenom strome letí do scény stromu. Miesta: Témy, Dedinka (na nápise), Priatelia,
  Ja (nad preukazom). Bidielko zrušené.
- Kolo 4: domček je malá búdka na konári z pravého okraja (zaberá málo miesta). Zvuk krídel je skutočná nahrávka CC0
  (`z/kridla.wav`, prvé mávnutie z OpenGameArt „Large Wings Flap“, zdroj freesound 127197), zvuk `kridla`, zapísaná v `licencie.html`.
  Let doladený: iskričky vo vlastnej vrstve `.dz-iskry` (contain: strict) a poloha z dráhy letu (žiadne meranie počas letu),
  Múdra má vlastnú vrstvu (will-change), v lete sa v kresbe hýbu len krídla, kontrola pri posune 6-krát za sekundu,
  Témy kreslia len otvorené oblasti a riadky mimo obrazovky preskočia (content-visibility). Namerané 60 snímok/s, bez zaseknutia
  počas letu (prehliadač na počítači; skutočný telefón neoverený).
- Kolo 6 (vlastník: let nebol plynulý, zvuky zlé, efekty od veci): let zjednodušený. Pred letom sa Múdra „odfotí“ do troch
  obrázkov `<img>` (krídla -40°, 22°, 58° k pôvodnému uhlu, `DzSova.snimky`), v lete sa len prepína ich priehľadnosť a
  posúva celok (nič sa neprekresľuje). Krátky oblúk 650 až 1100 ms, kĺzanie, krídla hore pred pristátím, jemné usadenie.
  Bez iskričiek, pierok, prachu a bez zvukov (nahrávka krídel zmazaná). Náhľadový prehliadač bez fokusu nekreslí snímky,
  let treba overiť okom na emulátore alebo telefóne.
- **Vydané 5.4** (verzia 72, cache `svet3-v36`, novinky 72), `origin/main` = commit 5.4, nasadené (hosting, pravidlá bez zmeny).
  Lokálna vetva `main` v hlavnom priečinku nie je posunutá (je tam necommitnutá práca), treba `git pull`.
  Let po meraní v headless Chrome (CPU 1× aj 4×): skoky štart/pristátie 0 až 3 px, jeden štart na prechod, 16,7 ms na snímku.
  Ostáva doladiť: na Témach Múdra ~0,6 s pred letom sedí pripnutá nad poľom Hľadať (čaká na dokreslenie), pri posune do domčeka
  má na začiatku letu ~0,3 s odrezanú hlavu (štartuje z polohy nad oknom). Merací skript: scratchpad `let-meranie/meraj3.mjs`.
## Dedinka cez celú obrazovku (vetva `claude/ded-celoplosna`, z 5.3 `d863f2c`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- Horný pruh appky sa v dedinke a izbe skryje (`body.ded-v #top`), nadpis „Moja dedinka“ je len pre čítačku (`.ds-vh`). Pod hodinami na iPhone je obloha.
- Na očiach: vľavo hore menu a hviezdy (`hviezdyNaMinanie`), vpravo hore Cesta mesiaca a pod ňou veľké Stavať (na šírku v jednom rade).
  V menu (`DedScena.roh/menuHtml/menuPrepni`): Všetky hry, Zvuky (volá `Zvuk.toggle` ako #snd), Tento týždeň (ak je), Zmeniť dieťa (`data-deti`). Nič nezmizlo.
- Stavanie: ťuk na biele voľné miesto otvorí „Čo tu postavíme?“ (`DedStav.miesto`), ukáže len veci, ktoré sa sem zmestia, a skupinu, kde si dieťa môže niečo kúpiť; ťuk na vec ju tu hneď postaví (dopad, prach, farebné iskry) a otvorí farby. Ťahanie a výber z pásu ostali ako doplnok.
  Iskry sú v obale s `transform` (CSS animácia by inak prepísala atribút a pokazila meranie polohy).
- Farby (26-dedinka-scena.js): dva teplovzdušné balóny, vlajočky nad námestím (v noci žiarovky), 16 kvetinových záhonov v rôznych farbách, motýle cez deň, svetlušky v noci.
- Testy: menu namiesto tlačidla Všetky hry, ťuk na voľné miesto a postavenie z výberu. Snímky `mobil\shots\pred-*`, `po-*`, `t-*`, `m-*`, `d-*`, `g-*` (130 % písma).

### Zlúčené s 5.4 (`origin/main` `81be739`), 29. 11.
- Moje súbory mali omylom CRLF (Python na Windowse); vrátené na LF, preto bol konflikt v celom súbore.
- Múdra (`dz-m-ded`) sedí vedľa štítku s hviezdami, lebo nadpis Moja dedinka je preč.
- 70-dizajn.css posúvala scénu pod hornú lištu (`margin-top: -top-v`); keďže lišta je v dedinke skrytá, `body.ded-v .ds .ds-scena { margin-top: 0 }`.
- Plávajúca lišta 5.4: scéna ide až po spodok, pod lištou pokračuje zem (`pod` v `rozmer` aj mimo stavania). Izba má vlastné farby, Stavať a text nad lištou.
- Po Stavať sa scéna posunie k najbližšiemu voľnému miestu, ak nijaké nevidno. Nadpis Stavanie sa skryje do šírky 430 px (písmo Mali je širšie).
- **Vydané 5.5** (2. 12., na slovo vlastníka cez hlavnú session): Dedinka cez celú obrazovku (zlúčená `claude/ded-celoplosna`
  `fdc1f6e`) a nová načítacia obrazovka. Verzia 73, cache `svet3-v37`, novinky 73. `origin/main` = commit 5.5, nasadené, web
  overený (verzia, cache, bez chýb CSP; 404 len `favicon.ico`, ako predtým). Záloha `Desktop\svet-za-3-minuty-5.5.zip`.
  Načítacia obrazovka: `#uvod` v `appka.html` a `23-zaklad-uvod.css` (Múdra na nápise Svetom, žiara, bodkovaná dráha
  s drobnosťami, hviezdičky, bodky; deň aj noc), `Uvod.scena()` ju použije aj pri načítaní po prihlásení (`brany.nacitava`),
  prvý let Múdrej začína z úvodnej obrazovky (`DzSova.zUvodu`). Úvodné obrázky iPhone pregenerované (`zdroj/uvod-obrazky.js`,
  písmo Mali, spúšťa sa cez skrytý Chrome).
- Po 5.5 (vetva, nenasadené): pozadie odtieň **C** podľa vlastníka (deň `#FBF6EE`, noc `#1C1A44`) v `--bg`/`--fon`,
  `theme-color` (zostav.js aj 01-zaklad-stav.js), manifeste a úvodných obrázkoch iPhone (pregenerované). `--noc-bg` (vždy tmavé
  plochy hier a auta) ostal. Figma „alex appka“: Priatelia stále prázdni; nové rámy Vitajte späť / Vytvoríme váš účet / Kto sa dnes
  učí sú snímky dnešnej appky v starom vzhľade, čaká sa na vlastníka, či ich prerobiť v štýle 5.4.


## Múdra: let, zvuky, bez konfiet, bidlo (vetva `claude/mudra-let-2f8684`, z `claude/ded-celoplosna` `fdc1f6e`, NENASADENÉ, verzia NEZVÝŠENÁ)

Úloha od vlastníka: lepšie vzlietanie a pristávanie, Múdra nesmie uletieť, plynulé zmenšovanie, sovie zvuky, preč konfety, krajšie bidlo.

- **Let** (`20b-dizajn.js`, DzSova): jedna slučka `requestAnimationFrame` namiesto WAAPI animácie. Zo sedu prikrčenie a odraz
  (`.dz-sv-let`), oblúk, mávanie (`DZ_MAV`), pri dlhom lete plachtenie, pred cieľom brzdenie zdvihnutými krídlami, dosadnutie
  (stlačenie, krídla sa zložia, konár sa prehne `.dz-konar`). Cieľ sa meria v každej snímke (resize, posun, prekreslenie),
  Múdra sa drží v okne. Bez miesta (téma, kvíz, hra) a pri mieste mimo okna kúsok vzlietne a v okne sa stratí (`vyprchaj`),
  nikdy neletí za okraj. Nová obrazovka uprostred letu: vznáša sa (`vznasaj`). Veľkosť sa mení plynule s polohou.
- **Príčiny odletov:** prílet a odlet boli zámerne spoza okraja obrazovky; cieľ sa meral len na začiatku letu (resize alebo
  prekreslenie → pristála na starom mieste a skočila); `miera` nepočítala s rolujúcimi rodičmi a pevnými panelmi; animácia
  dorovnania (WAAPI) mohla prebiť let. Všetko opravené.
- **Obrázky letu:** `mudra(v, { krid })` kreslí veľké letové krídla s letkami za telom (`v.let`), rám obrázka je širší
  (`-52 -30 304 262`, CSS `.dz-sn`). Uhly `DZ_KRIDLA`.
- **Zvuky** (`02-...efekty.js`): na počítači hrali, na telefóne bolo húkanie (hlboký tón G4 392 Hz) cez malý reproduktor skoro
  nepočuť. Nové húkanie `hu` je skladané (vyšší tón s alikvotami a dychom, zakaždým trochu iná výška), plus tiché `sova-vzlet`
  a `sova-pristan` (najviac raz za 3 s). CSP, cesty, service worker a odomknutie zvuku boli v poriadku. `z/mudra.wav` sa už nepoužíva.
- **Konfety preč:** `FX` kreslí len pár trblietavých hviezdičiek (`FX.iskricky`; `burst`, `rain`, `ohnostroj` ostali ako mená,
  volania v hrách a v Dedinke sa nemenili). Múdra pri oslave má `trblietky` namiesto konfiet, ikona `IK.konfety` (meno ostáva
  pre uložené reakcie) je teraz hviezdičky. Pri ťuknutí na Múdru 4 iskričky nad hlavou.
- **Bidlo a Múdra:** konár pri domčeku má kôru, suky, ďalší lístok, tieň a kontaktný tieň pod Múdrou; na bidle má pazúriky
  (`.mz-pazury`, len `.na-bydle`) a jemne sa s ním pohupuje. Sama od seba občas (9 až 17 s) si čistí perie, rozhliadne sa,
  pohupne sa (`Mudra.pohyb`, `59-mudra.css`). Pri obmedzení pohybu nič z toho.
- **Overené:** testy, build, snímky v bezhlavom Chrome s ručne riadeným časom (Domov → domček a späť, Témy, odlet pri téme,
  noc, zmena šírky uprostred letu: vo všetkých pristála presne na mieste). Skript a snímky v zdieľaných poznámkach `mudra-let/`
  (skript `mudra-snimky.js` je v scratchpade session; server `zaklad-50-server.js` z poznámok hlavnej session).
- **Neoverené:** skutočný telefón (zvuk naživo, plynulosť), emulátor Firebase (porty držala iná session, skúšané na statickom
  serveri so skúšobným stavom).

# Odovzdanie medzi sessions

Dlhé sessions sa vyraďujú a nahrádzajú novými (pravidlo v CLAUDE.md, časť Sessions). Tu je to, čo nová session potrebuje.
Čítaj len svoju časť (`Grep "^## "`). História je v `git log` a v pamäti projektu (`svet-za-3-minuty.md`). Starý rozhovor
sa dá prehľadať: `search_session_transcripts` s `include_archived: true`.

Repozitár je verejný: sem nepatria osobné údaje, e-maily, počty účtov ani kľúče.

## AKTUÁLNY STAV APLIKÁCIE (hlavná session)

Úloha: prehľad nad celou appkou. Vlastník sa tu pýta na stav a rozhoduje, odtiaľto sa spúšťajú nové sessions.
Kód sa tu nemení: práca ide do session Vývoj alebo do session svojej témy.

Na otázku „aký je stav“ vypísať krátko a jednoducho: appka a verzia, postup, optimalizácia, otvorené veci, ktoré sessions
existujú a koľko je minutého limitu (`list_sessions`, `get_usage`). Čítať len to, čo treba, a nič nespúšťať.

Stav 20. 11. 2026 (po vydaní 5.1):

- **Na webe:** verzia **5.1** (`VERZIA_APPKY` 69), cache `svet3-v33`, `main` = `origin/main`, nasadené aj `firestore.rules`.
  Dedinka (scéna so stromom múdrosti, budovy hier, stavanie, obchod, izba, Cesta mesiaca s truhličkami, tichá pesnička),
  6 nových hier, týždeň a strom v okne Môj strom, obrázky vo všetkých odpovediach kvízu, angličtina, pokojnejšie texty a pohyb,
  povinný účet rodiča s PIN-om a PIN pri prepnutí na súrodenca, úvodné animované video 5.1 pre starých používateľov.
  Záloha `Desktop\svet-za-3-minuty-5.1.zip`. Podrobnosti v zdieľaných poznámkach `zlucenie-51.md`.
- **Overené:** testy (233 tém), pravidlá 144/144, emulátor: prechod 5.0.1 → 5.1 (hviezdy, odznaky, postavička ostali, dedinka
  vznikla, úvod 5.1 áno, premena 5.0 nie, najprv účet rodiča), PIN pri prepnutí, prenos starého lokálneho postupu.
- **Neoverené:** skutočný telefón (iPhone), pesnička naživo, Google prihlásenie, bez internetu.
- **Zapísané:** dve čísla hviezd (hlavička vs. mešec pri stavaní), angličtina bez obrázkov v odpovediach, veci dieťaťa sú po
  rozšírení scény po stranách (vlastník: nechať).

Stav 14. 11. 2026 (po vydaní 5.0):

- **Na webe:** verzia **5.0 „Svetom“** (`VERZIA_APPKY` 67), cache `svet3-v30`, `main` = `origin/main` = `a226531`.
  Nový vzhľad (papierový atlas, písma Grandstander a Atkinson), živá Múdra, Domov ako krajina so stromom, téma ako kniha,
  kvíz ako javisko, Pas objaviteľa s pečiatkami, Hry ako ihrisko, noví Priatelia, vstup a panel rodiča, nové zvuky,
  „hviezdy“ namiesto „bodov“ v rozhraní, do 200 odznakov, úvodná premena starej appky na novú pre starých používateľov.
  Opravy 4.9 sú v nej. Záloha `Desktop\svet-za-3-minuty-5.0.zip`.
- **Overené:** testy (233 tém), pravidlá 123/123, emulátor: nový účet, téma, kvíz, oslava, pečiatka, Pas, hry, auto,
  Mesačný režim, PIN a panel rodiča, priatelia medzi dvoma účtami, odhlásenie a prihlásenie, ozajstný prechod zo 4.8.2
  (premena, zachované hviezdy, odznaky, postavička). Web po nasadení: verzia 5.0, cache v30.
- **15. 11. malý update bez správy v novinkách** (verzia ostáva 67 / 5.0, cache `svet3-v31`, `main` = `c90cd38`): slnko za Múdrou je celý kruh
  (kvíz aj výsledok hry); Odhlásiť sa je aj v Ja, vo výbere dieťaťa (pri účte rodiča najprv PIN) a na hlavnej stránke panela rodiča;
  po odstránení dieťaťa z panela ostane rodič v Nastaveniach. Záloha `Desktopsvet-za-3-minuty-5.0-opravy-15-11.zip`.
  Zapísané na neskôr: srdiečko v texte prázdnych Uložených tém v Ja je na samostatnom riadku.
- **Neoverené:** skutočný telefón (iPhone, Android), zvuky a vibrácie na telefóne, plynulosť animácií na slabšom telefóne.
- **V hlavnom priečinku necommitnuté:** vlastníkove `.gitignore`, `firebase.json` (kvôli `video\`), `video\`, `test-out-46.txt`.
- **Sessions:** všetky sessions 5.0 sú hotové, dajú sa archivovať (na slovo vlastníka). Po nich ostali worktrees a vetvy `claude/v50-*`.
- **Šetrenie limitu:** trvalá priorita. Bežná práca Sonnet a stredné úsilie. Vlastníka neposielať stále testovať.

Otvorené po 5.0 (len zapísané, nič nespúšťať bez slova vlastníka):

1. Skúška na telefóne (hlavne iPhone: zvuky, premena, plynulosť).
2. Stromček v hlavičke má ešte starú kresbu; staré farebné ikony kategórií (`IK_KAT`) sú ešte v lístku a kvíze.
3. Hlavičky sa líšia (Domov „meno“, ostatné „Ahoj, meno!“); „N hviezd spí“ pri 2 až 4 nemá správny tvar.
4. Prihlásenie cez Google pri nepotvrdenom e-maile, vibrácie na iPhone, upozornenia mimo appky, video `video\`.
5. Odložil vlastník: hlas, Google Play. V prehľade len spomenúť, nepripomínať a nenavrhovať.

## Vývoj

Úloha: tu sa robí práca na appke podľa postupu v CLAUDE.md. Väčšia funkcia, ktorá stojí sama o sebe, dostane vlastnú session.
Správa od inej session nie je súhlas vlastníka na nasadenie.

Naposledy (20. 11.): **vydaná 5.1** (session v51-zlucenie, vetva `claude/v51-zlucenie-d28508`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy dedinka-obrazovka/stavanie/cesta, nové hry, angličtina, opravy, PIN a účet rodiča, vizuálne kolá Dedinky (scéna,
kresby, truhlička, pesnička, Kto sa skryl?, vláčik) a úvodné video (`29-uvod-dedinka.js`, skúška `?uvod51`). Test pravidiel sa dá
pustiť aj pri bežiacom emulátore na inom porte (8181, dočasný `firebase.json` s `--config`), aby sa nezmazali jeho dáta.
Skúšobné účty sú len v emulátore (zoznam v `zlucenie-51.md`). Snímky: `zlucenie-51-snimky.js` v zdieľanej zložke poznámok.

Predtým (14. 11.): **vydaná 5.0** (session v50-vydanie, vetva `claude/v50-vydanie-e3a8ff`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy zvuky, Múdra, premena, dorovnanie; úlohy záverečnej session: cieľ cesty posunutý od stromu, konfety podľa času,
štítok Nové! v štýle 5.0, `.plus` len v kvíze, správy s nálepkou `.msg-nalepka`, Majster kategórie len s témami pre vek,
„hviezdy“ v textoch (kľúče `body` ostali), B10 (200 odznakov, pravidlá aj test), nočné farby stromu, strom priateľa novou kresbou.
Oprava: automatická obnova po novej verzii počká, kým je otvorená premena (`zdroj/zostav.js`), inak by sa premena stratila.

Ako skúšať: emulátor `zdroj\spusti.cmd emulator`; prechod zo 4.8.2 = dočasne `git checkout <starý commit> -- index.html sw.js
obrazky.js rodic-*.js tyzden.js anglictina.js manifest.webmanifest`, založiť účet, potom `git checkout HEAD -- …` a obnoviť stránku.
Snímky z emulátora robí `vydanie-50-snimky.js` (zdieľaná zložka poznámok 5.0). Test po „OK“ visí, ukončiť ho (`timeout`).

Otvorené: telefón, starý stromček v hlavičke, ikony kategórií `IK_KAT` (zoznam v časti hlavnej session).

## Misia dňa (verzia 3.0, etapa A)

Hotové (4. 11. 2026, nenasadené, čaká na schválenie vlastníka): nová sekcia Misia dňa. Misia je súčasť témy dňa: pás v hrdinovi témy dňa na Domove a veľká karta s obrázkom témy na konci témy dňa vedú na obrazovku `misia`
(dnešná misia, náročnosť Jednoduchá/Stredná/Zapeklitá, počty podľa typov, história). Kód je v `zdroj/appka.html` (objekt `Misie`, `MISIA_TYPY`,
`kartaMisie`), dáta 30 misií v `misie.js` (popis formátu je v hlavičke súboru, nová misia = nový objekt). Päť typov: detektív, keby,
pravdy, coak, výzva (6 od každého, 2 na každú náročnosť). Misia dňa sa volí podľa dňa: typ sa strieda, v ňom prvá ešte nesplnená.
Body raz za deň (8 až 12, výzva 20 až 30; s chybami 60 %, najmenej 5), vysvetlenie, zaujímavosť, otázka pre rodiča, nápad mimo appky.
6 odznakov v skupine Misie. Žiadny tlak: bez série, vynechaný deň nič nestojí, stará misia sa dá zahrať bez bodov.
Pridané aj `misie.js` do `sw.js`, `zostav.js` a `test.js`; v teste je nový blok MISIA DNA. `VERZIA_APPKY` 36, názov 3.0, `NOVINKY` doplnené.

Nie je hotové / vedieť:
1. História splnených misií sa ukladá len v tomto zariadení (localStorage `svet3:misie-<dieťa>`), nie do cloudu, aby sa nemenili `firestore.rules`.
   Body a odznaky sa do cloudu ukladajú ako zvyčajne. Prenos histórie medzi zariadeniami by vyžadoval nové pole v pravidlách.
2. Sprievodca appkou (Sprievodca) o Misii dňa nehovorí.
3. Obrazovku nebolo možné poriadne prezrieť očami (okno prehliadača bolo skryté); logika a vykreslenie prešli testom, základné
   zobrazenie som videl. Treba vyskúšať na telefóne.
4. 30 misií vydrží cca 2 týždne na jednu náročnosť, potom sa opakujú. Ďalšie sa dopíšu do `misie.js`.

## Etapa B: Angličtina ako samostatný bonus (verzia 3.0, nenasadené)

Hotové (4. 11. 2026):
- Angličtina už nie je medzi bežnými témami a oblasťami. `TV()` ju vynecháva, `ANGT()` vracia anglické lekcie (13 pôvodných tém, rovnaké id, takže `st.done`, hviezdičky a odznaky ostávajú).
- Vlastné miesto: karta „Angličtina na každý deň“ na Domove, pohľad `anglictina` (kvízik dňa, môj postup, zoznam pôvodných anglických lekcií).
- Denný kvízik: 6 otázok, vysvetlenie pri každej. Dáta v `anglictina.js` (100+ slov so spôsobom čítania, 40+ viet, skupiny); otázky sa skladajú podľa čísla dňa, takže každý deň sú iné (mladší len ľahšie položky). Body 8 raz za deň, ďalší kvízik bez bodov.
- Uložený stav `ang-<dieťa>` (dni, body, počet bez chyby); odznaky ang1, ang7, ang20, ang50, angBezChyby. Nič sa neresetuje, migrácia netreba.
- Žiadny tlak: vynechaný deň nič nestojí. Novinka v `NOVINKY` pod verziou 36 (číslo verzie ostalo 36 do vydania 3.0).
- Súbory: `anglictina.js` (nový, pridaný do `sw.js` a `zostav.js`), `appka.html`, `test.js` (nové skúšky). `zdroj\spusti.cmd test` OK, build OK, vyskúšané na emulátore.

Nezvládnuté / na rozhodnutie: ikony odznakov pre angličtinu sú existujúce (bublina, čiapka, koruna, terč), vlastné kresby nie sú. Obsahu je zhruba na 4 týždne bez opakovania slov, viac slov sa dá pridať riadkom do `ANG_SLOVA`.

## Etapa C verzie 3.0 (worktree festive-hodgkin-735aea, vetva claude/festive-hodgkin-735aea, nenasadené)

Hotové, v samostatných commitoch:
1. Medzery medzi bublinkami v správach (.dm-chat): gap 0, medzi správami 2 px, koniec skupiny 4 px, so srdiečkom 9 px.
2. Voľné písanie v správach: rodič ho zapne v profile dieťaťa v prehľade (časť Priatelia, tlačidlo Zapnúť voľné písanie). Správa má pole `x` (1 až 200 znakov);
   v `firestore.rules` ho povolí len ak majú v profile `pisanie: true` oba profily (odosielateľ aj príjemca). Obsah sa v appke neradí, rodič vidí správy v Posledných správach.
   `zdroj/pravidla-test.js` má 10 nových skúšok (57 z 57), port emulátora si berie z FIRESTORE_EMULATOR_HOST.
3. Vädnutie stromu (jemné): po dvoch vynechaných dňoch strom vädne (3 stupne: smädný, vädne, hnedý s hubami), hviezdičky na odomykanie hier ubúdajú
   (2 % denne, najviac 40 %) a drahé hry sa zamknú postupne. Prvý vynechaný deň sa nič nedeje. Nič sa nemení v `st.body`: je to len výpočet
   (`hnStupen`, `bodyHry`), po prvej téme sa všetko hneď vráti a ukáže sa oslava „Strom ožil“. Rodič to vypne v prehľade (nastavenie je len na tomto zariadení, `hnitie-<dieťa>`).
4. 24 nových tém (po jednej ku každej kategórii) v `temy.js` a `obrazky.js`.
5. 45 nových misií v `misie.js`: spolu 75, 5 na každý typ a úroveň, bez opakovania asi 25 dní.
`NOVINKY` doplnené (v 36). `VERZIA_APPKY` som nemenil, `index.html` som necommitoval (po zlúčení treba `build`).

Vedieť: voľné písanie nemá filter slov (pravidlá nevedia kontrolovať obsah), preto je za súhlasom rodiča pre oboch. Nastavenie vädnutia sa neprenáša medzi zariadeniami.
Pri zlúčení s etapou B bude konflikt hlavne v `zdroj/appka.html` (NOVINKY, okolie stromu) a v `temy.js`/`obrazky.js` (vložené tesne pred tému `farma`).

Doplnok etapy C: hry podľa veku. Appka vek pozná (`st.vek`, nastavuje sa pri tvorbe dieťaťa), nová voľba nebola treba. `HRY` má pole `len`: Bubliny s počtami len pre staršie dieťa, nová hra Koľko ich je? (`pocitaj`, cena 200 bodov, 5 kôl po 1 až 5 obrázkov, bez časovača, chybu sa dá opraviť) len pre malé. Zoznam hier, odznak Majster hier a nové hry používajú `HRY_VID()`. Rekordy ani postup sa nemenia.

## Vývoj: zlúčenie 3.0 (4. 11. 2026)

Etapa C (vetva claude/festive-hodgkin-735aea) zlúčená do `main` s etapami A a B. Konflikty len v `appka.html` (štatistika odznakov: `Ang.sucet()` aj `HRY_VID()`; `NOVINKY` v 36 spolu) a v tomto súbore. Verzia ostala 36 / 3.0.
`test` OK, `test:rules` 57 z 57 (na vlastnom porte 8290, lebo 8180 držal iný emulátor), `build` OK. Na emulátore: Domov, Misia dňa, Angličtina, Hry (Koľko ich je?), Priatelia, Ja bez chýb v konzole (len 404 na nejaký súbor, asi favicon).
NASADENÉ 4. 11. 2026 po súhlase vlastníka (push 20c360b, deploy hosting + pravidlá). Záloha zip na ploche. Neskúšané: odosielanie voľného písania a hnitie stromu naživo.

## Vývoj: 3.0.1 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Voľné písanie je automatické pre všetkých spárovaných priateľov (pravidlá už nepýtajú `pisanie`, pole ostáva v profile, ale nič nerieši; tlačidlo zapnúť/vypnúť v prehľade rodiča zmizlo, rodič môže vypnúť priateľov). Medzery v chate: srdiečko na bublinke prekrývalo ďalšiu bublinku, margin zväčšený (4/9/18 px), `flex: none`. `test` OK, `test:rules` 56 z 56, `build` OK. Nasadené (hosting aj pravidlá), záloha zip svet-za-3-minuty-3.0.1.zip na ploche.

## Vývoj: 3.0.2 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Skutočná príčina prekrývania bubliniek: text správy `.msg-t` bol inline `span` s paddingom, takže pri viacriadkovom texte sa pozadia riadkov prekrývali. Opravené `display: block`. Overené na rozlome dlhých správ. Nasadené, záloha svet-za-3-minuty-3.0.2.zip na ploche.

## Update 3.5, úloha A: dátový model, pravidlá, Cloud API, háčiky (nenasadené, verzia ostáva 38 / 3.0.2)

Plán: `side-session-notes\...\plan-3-5.md`. Hotové a zaradené, žiadna obrazovka ani vizuál (to B a C).
**Pozor, odchýlka od plánu:** kostry sú v koreni, nie v `zdroj/`: **`rodic-brana.js`** (B) a **`rodic-panel.js`** (C), tak ako `misie.js`, lebo `zdroj/**` je v `ignore` a na web by sa nedostali. Sú v `sw.js`, `zostav.js` (číslo verzie v URL), `test.js` a v `appka.html` ako `<script src>` pred hlavným skriptom.

Pravidlá: `rodiny/{uid}/rodic/profil`, `platnyRodic()`; `nastavenia` smie mať len kľúč `hnitie` (mapa ≤ 8), `pin.hash` 16 až 128, `ikona` r1..r6. `test:rules` 75 z 75 (19 nových). Pred hostingom najprv nasadiť pravidlá (`firestore:rules`).

Rozhranie (záväzné):
- Dáta: `Cloud.rodic = { nacitane, profil: null | {meno, ikona, pin:{sol,hash,iter}, nastavenia:{hnitie:{<idDieťaťa>:bool}}, verzia}, prepotvrdene }` (onSnapshot; resetuje sa pri zmene prihlásenia). `Cloud.dieta(id)`.
- Async API (pri chybe vyhodia `{code}`, text cez `chybaText`, ale ten je v module; v UI stačí `e.code`/vlastný text, alebo `try/catch` + toast): `Cloud.rodicVytvor({meno, ikona, pin})`, `Cloud.rodicOverPin(pin) -> bool`, `Cloud.rodicZmenPin(stary, novy)`, `Cloud.rodicPrepotvrdHeslom(heslo)` (Google účet: okno Googlu, heslo netreba), `Cloud.rodicObnovPin(novy)` (len do 5 min po potvrdení), `Cloud.rodicUloz({meno?, ikona?, nastavenia?})` (hnitie sa spája s existujúcim), `Cloud.rodicZmaz()`. PIN musí byť `^\d{4}$`. Obmedzenie pokusov (5 chýb = 30 s) nie je v API, robí ho B.
- `Rodic` (classic skript): `odomkni()`, `zamkni()`, `jeOdomknute()` (5 min nečinnosti; každé volanie predĺži), `chod(faza, id?)` (nastaví `st.faza`, `st.rodicDieta`, `render()`), `prevezmiLokalne()` (jednorazovo `hnitie-<id>` z localStorage do cloudu). Samo sa zamkne pri `Cloud.vyber`, odhlásení, zmene prihlásenia.
- Háčiky: `brany` dostane `RodicBrana.brany` aj `RodicPanel.views` (rodic*: fázy sa kreslia cez `renderBrana`, preto aj do `brany`; do `views` ide `RodicPanel.views` tiež). `brany.vyber` volá `RodicBrana.vyber(povodny)` (`povodny()` = pôvodný výber, premenovaný na `brany.vyberPovodny`; kostra vracia `povodny()`). Po `renderBrana` beží `RodicBrana.po()`. Klik: `if (RodicBrana.klik(b, d) || RodicPanel.klik(b, d)) return;` (len `button`, tesne pred `Misie.klik`).
- Fázy `st.faza`: `rodicTvorba`, `rodicPin`, `rodic`, `rodicDieta`, `rodicNastavenia`. Keď profil zmizne na inom telefóne, appka zo `rodic*` prejde na `vyber`.
- `hnitieZapnute()` nezmenené (to robí C).

Overené: `test`, `test:rules`, `build` OK. Neskúšané naživo: samotné PBKDF2/Firestore volania Cloud API v prehliadači a znovuprihlásenie (nie je na to obrazovka, skúsi D/B).

## Update 3.5, úloha B: obrazovky pred panelom (nenasadené, verzia ostáva 38)

Hotové v **`rodic-brana.js`** (v koreni, nie v `zdroj/`, tak ako to nechala A); `appka.html` sa nemenilo, žiadny nový háčik netreba. Štýly sa vkladajú z JS (`/* rodic-brana */`), ikony `IK.rodic1..6` (slnko, mesiac, strom, srdce, kľúč, domček) a `IK.pinZrus` sa dopĺňajú do `IK` pri prvom vykreslení. Ikona v `Cloud.rodic.profil.ikona` je `r1..r6`.
- `rodicTvorba`: meno (nepovinné, predvolene „Rodič“), 6 ikon, PIN 2x (kreslená klávesnica), potom `Cloud.rodicVytvor` -> `Rodic.odomkni(); Rodic.chod('rodic')`.
- `rodicPin`: klávesnica, trasenie pri chybe, po 5 zlých PIN-och pauza 30 s (len v pamäti, odpočet), „Zabudol som PIN“ -> heslo účtu (Google: okno Googlu) -> nový PIN 2x -> odomknutie.
- `vyber`: karta rodiča s jeho ikonou (`data-rodic-vstup`) alebo karta „Vytvoriť účet rodiča“ s prerušovaným okrajom (`data-rodic-novy`); keď rodič existuje, tlačidlo „Odhlásiť sa“ z výberu zmizne (odhlásenie patrí do nastavení rodiča, úloha C).
- Ostatné klik handlery: `data-rodic-ikona`, `data-rodic-dalej`, `data-rodic-spat`, `data-rodic-over`, `data-pin-cislo`, `data-pin-zrus`, `data-rodic-zabudol`.
Overené na emulátore: vytvorenie rodiča, zlé PIN-y, pauza, zabudnutý PIN so zlým aj správnym heslom, nový PIN, vstup. `test` a `build` OK. Neskúšané: Google variant obnovy PIN-u (popup), telefón/úzka obrazovka okrem krátkeho pohľadu.
Poznámka pre D: ak chce `tvorba`/`ja` posielať na vytvorenie rodiča, stačí `Rodic.chod('rodicTvorba')`.

## Update 3.5, úloha C: panel rodiča (nenasadené, verzia ostáva)

Súbor `rodic-panel.js` (v koreni) + malý refaktor v `zdroj/appka.html`.
- `RodicPanel.views.rodic` (karty detí: avatar, body, témy tento týždeň, séria, chyby; klik -> detail), `.rodicDieta` (`prehladRodica(d)`), `.rodicNastavenia` (zmena PIN-u, e-mail, odhlásiť, pridať/odstrániť dieťa, vädnutie stromu pre každé dieťa, odkaz na priateľov dieťaťa, hlas, plocha, zmazať profil rodiča, verzia). Tlačidlá Zamknúť (zamkne a ide na `rodicPin`) a Späť na výber (zamkne a ide na `vyber`). Zamknuté alebo bez profilu = presmerovanie (view aj klik). Klik handlery `data-rp-*`.
- `prehladHnitia(d)`, `prehladPriatelov(d)`, `prehladRodica(d)` berú dieťa (predvolene `st`). Ak je profil rodiča, tlačidlá v nich majú `data-rp-hnitie` / `data-rp-socvypni`, inak staré `data-hnitie-prepni` / `data-soc-vypni`.
- `hnitieZapnute(id = st.dietaId)` čítá `Cloud.rodic.profil.nastavenia.hnitie[id]` (ak kľúč existuje), inak localStorage. `Rodic.prevezmiLokalne()` sa volá raz pri prvom otvorení panela.
- Dotyky mimo môjho rozsahu (malé): `Cloud.rodicDietaOtvor(id)` / `Cloud.rodicDietaZavri()` za `Cloud.soc = Soc` (`socStart`/`nastavAktivne` sú v module, z `rodic-panel.js` nedostupné; otvor nastaví dieťa ako aktívne `st`, lebo `socData`/`socUlozProfil` píšu verejný profil podľa `st`), a riadok v `socZmena()` (v detaile dieťaťa prekreslí pohľad).
- Overené: `test`, `build` OK a dočasný test (zmazaný) s kartami, detailom, nastaveniami, prepínačom vädnutia a zamknutím. **Neskúšané vizuálne**: vstavaný prehliadač odmietol adresu 127.0.0.1, emulátor 5050 už bežal v inej session. Chýba kontrola vzhľadu (štýly `rp-*` sú v `rodic-panel.js`), PBKDF2 zmeny PIN-u naživo a pridanie/odstránenie dieťaťa naživo.
- Nie je: samostatné „vypnúť priateľov“ v nastaveniach (je v prehľade dieťaťa), blok RODIČ v `test.js` (D).

## Update 3.5, úloha D: zlúčenie a vydanie (3.5 NASADENÉ 2026-11-05)

- `main` obsahuje A + B + C (zlúčené, vetvy ostali). Konflikt bol len v `ODOVZDANIE.md`.
- Detský pohľad (`ja`): keď `Cloud.rodic.profil` existuje (`maRodica()`), zmizne `prehladRodica()` a karta Rodina je len „Zmeniť dieťa“ (+ plocha); bez rodiča karta „Vytvoriť účet rodiča“ (`data-rodic-novy` -> `Rodic.chod('rodicTvorba')`). V tvorbe postavičky sa „Odstrániť tento profil“ skryje, ak rodič existuje a nie je odomknutý.
- Sprievodca `SPR_RODIC`: nový krok `rodicucet` (len keď rodič neexistuje) s tlačidlom na tvorbu účtu rodiča; krok „Pre rodiča“ sa preskočí, ak rodič existuje.
- `VERZIA_APPKY` 39 (v repozitári už bola 38, nie 36/37), `VERZIA_NAZOV` 3.5, `NOVINKY`, cache `svet3-v3` v `sw.js`, blok RODIČ v `test.js`.
- Overené: `test`, `test:rules` (75/75), `build`; emulátor: nový účet -> sprievodca -> tvorba rodiča, PIN, panel s dieťaťom, detail, nastavenia, zlý PIN, obnova PIN-u heslom, nový PIN, detský pohľad s rodičom aj bez, zmazanie rodiča. Konzola bez chýb.
- Neoverené: Google obnova PIN-u (popup v tomto prehliadači nejde), vzhľad na telefóne, existujúci reálny účet s dátami.
- Nasadenie (po súhlase): `firebase deploy --only firestore:rules`, potom hosting (`zdroj\spusti.cmd deploy`), záloha zip na plochu, overenie na webe.
- NASADENÉ: najprv `firestore:rules`, potom hosting; web ukazuje verziu 3.5 a cache `svet3-v3`; záloha `Desktop\svet-za-3-minuty-3.5.zip` (tar.exe treba volať z `C:\Windows\System32`, z Git Bash sa použije GNU tar a zlyhá na `C:`). Neoverené naživo: prihlásenie na reálnom účte, Google obnova PIN-u.

## Update 3.5.1: pozvánka na účet rodiča (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- `RodicVyzva` v `zdroj/appka.html`: pri účte bez rodiča (`Cloud.rodic.nacitane`, bez profilu) sa na Domove raz za spustenie ukáže okno „Vytvor si účet rodiča“ (po Novinkách, nikdy počas hry, kvízu, sprievodcu). „Vytvoriť účet rodiča“ -> `rodicTvorba`, „Neskôr“ -> `S` kľúč `rodic-neskor` na 3 dni.
- `VERZIA_APPKY` 40, `VERZIA_NAZOV` 3.5.1, `NOVINKY`, cache `svet3-v4`, malé testy v bloku RODIČ.
- Overené: `test`, `build`, emulátor (okno sa ukáže, obe tlačidlá fungujú, odloženie drží).

## 3.6 úloha: obsah misií a angličtiny (len `misie.js`, `anglictina.js`; bez zmeny verzie, nenasadené)

- Misie: +51 nových (d16 až d25, p16 až p26, k16 až k25, c16 až c25, v16 až v25), spolu 126; na každý typ a náročnosť 3 až 4 nové. Pridané na koniec zoznamu.
- Duplicity: `p8` premenované „Tajomstvá tela“ (a prvé tvrdenie o kostiach nahradené mrkaním), `k12` „Susedovo okno“, `k11` prepracované na „Kamarát chce odpísať“ (pôvodné bolo to isté ako `k4`).
- Angličtina: +191 slov (spolu 344), nové skupiny `pocity` (Pocity) a `sport` (Šport a hry) v `ANG_SKUPINY`, +61 viet (spolu 121). Každé slovo vo vete je v `ANG_SLOVA` v tej istej skupine (skontrolované skriptom).
- Overené: `test`, `build`. Neoverené: vzhľad nových skupín v appke na emulátore (kód sa nemenil, test prešiel).

## 3.6 – úloha Angličtina (karta a rozklikávacie kvízy)
- Domov: karta „Angličtina na každý deň“ je väčšia, farebná, hojdá sa, má tlačidlo a stav „Dnes hotovo / Dnes ešte nie“.
- Pohľad Angličtina: mriežka kariet s postupným nábehom (denný kvízik, 12 skupín slov z `ANG_SKUPINY`, pôvodné lekcie). Skupinový kvíz = `Ang.otazky(den, extra, skupina)`, vždy bez bodov, hotovosť sa ukladá do `ang-<dieťa>.skup`. Test pokrýva všetky skupiny a oba vekové stupne.
- Súbor `anglictina.js` nezmenený. Verzia nezvýšená, nenasadené. Nevyskúšané očami na emulátore (len `test` a `build`).

## Update 3.6, čistenie profilu `ja` (NENASADENÉ, verzia ostáva 3.5.1)

Zmeny len v `views.ja` v `zdroj/appka.html` (+ krok sprievodcu, README):
- Odstránená karta „Hlas na čítanie“ z profilu (hlas ostáva v paneli rodiča, funkcie `hlasyHtml`, `data-hlas` a `Hlas` ostali, používa ich panel a čítanie tém).
- Karta „Zvuky“ sa ukazuje len na iPhone/iPad (tam je potrebná voľba Test 1/Test 2); inde zmizla (bola to len technická skúška a diagnostika).
- S rodičom: karta Rodina je len „Zmeniť dieťa“, zmizlo „Pridať appku na plochu“ a riadok s verziou a cloudom (to má panel rodiča). Licencia OpenMoji ostala.
- Bez rodiča: ostáva účet, stav uloženia, Zmeniť dieťa, Odhlásiť sa, Vytvoriť účet rodiča, Pridať na plochu, verzia, prehľad „Pre rodiča“.
- Vymazaný krok sprievodcu „Čítanie nahlas“; krok o rodine bez zmienky o odhlásení a ploche.
- Otvorené: bez rodiča sa už nedá zmeniť hlas (zmena len v paneli rodiča); skúška zvuku mimo iOS zmizla; vizuálne na emulátore neskúšané (`test` a `build` OK).

## Update 3.6: zlúčenie troch vetiev (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- Zlúčené do `main`: misie a angličtina (`goofy-elbakyan`), karta Angličtiny a skupinové kvízy (`nifty-bhaskara`), čistejší profil Ja (`friendly-payne`). Konflikty len v `ODOVZDANIE.md`.
- `VERZIA_APPKY` 41, `VERZIA_NAZOV` 3.6, `NOVINKY` (viac angličtiny a misií, čistejší profil), cache `svet3-v5`. Okno pre rodiča z 3.5.1 je v tomto vydaní tiež (3.5.1 nebolo nasadené samostatne).
- Overené: `test`, `test:rules` 75/75, `build`; 126 misií, žiadne duplicitné `id` ani názvy; emulátor: karta Angličtina na Domove, obrazovka s 14 kartami, skupinový kvíz až do konca (zaškrtnutie), profil Ja bez rodiča (ostáva „Vytvoriť účet rodiča“) aj s rodičom (len „Zmeniť dieťa“, bez hlasu a prehľadu), konzola bez chýb.
- Neoverené: vzhľad na telefóne, samotné hranie jednotlivých nových misií, animácia kariet (videné len staticky), hlas na čítanie je teraz len v paneli rodiča.
- **3.6 NASADENÉ** (pravidlá, potom hosting; obsahuje aj 3.5.1). Web ukazuje 3.6, cache `svet3-v5`, záloha `Desktop\svet-za-3-minuty-3.6.zip`.

## 3.6.1 – prehľadnejší Domov (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

Zmena len v `views.domov` a CSS (`.skupiny.rad`, `.acts.kompakt`) v `zdroj/appka.html`. `VERZIA_APPKY` 42, `VERZIA_NAZOV` 3.6.1, `NOVINKY` doplnené.
- Nové poradie: 1. Misia dňa (téma + misia), 2. Angličtina, (karta „Appka na ploche“, ak sa ukazuje), 3. Kvízy ako menšie tlačidlá (2x2 pre staršie deti, popis len keď je prestávka), 4. Tento týždeň a strom, 5. Režim do auta (kratší text), 6. Ďalšia odmena, 7. Oblasti tém v jednom posúvacom riadku, 8. Objavujte ďalej.
- Zmizla len bublina so sovičkou dole na Domove (text duplikoval Režim do auta; sovička ostáva v témach a v oknách).
- Nič sa nezmazalo: oblasti a kategórie sú aj v Témach, kvízy ostali, hry a odznaky nezmenené. Kroky sprievodcu majú cieľ `.hero`, `.tyzden`, `.auto-karta`, `.acts` (stále existujú), len ich poradie na obrazovke je iné než poradie krokov.
- Overené: `test`, `build`, emulátor na šírke 390 px (poradie, výšky, bez vodorovného posunu). Neoverené: tablet, šírka 360, ťažký kvíz a výzva vizuálne (starší vek), tmavý stav „Dnes hotovo“; snímky obrazovky v paneli boli nespoľahlivé. V konzole len 404 na nejaký zdroj (emulátor), nie z tejto zmeny.
- **3.6.1 NASADENÉ** (pravidlá + hosting), záloha `Desktop\svet-za-3-minuty-3.6.1.zip`.

## Oprava: plynulé vyhodnotenie v kvíze angličtiny (NENASADENÉ, verzia nezmenená)

- Príčina: po kliknutí na odpoveď sa volal `render()`, ktorý celý `main` prekreslil a `.anim > *` znova spustil vstupnú animáciu všetkých kariet, preto to blikalo.
- Oprava v `Ang` (`zdroj/appka.html`): `Ang.uprav()` len prepne triedy `ok`/`bad` a `disabled` na tlačidlách, pokrok a vymení pätičku (`Ang.pata()`: reakcia, vysvetlenie, Ďalej). Farby sa menia cez CSS `transition` na `.ans`. `Ang.dalsia()` pred ďalšou otázkou krátko (160 ms) vyblednie `main.ang-mizne`, potom `render()`. Pri `prefers-reduced-motion` ide hneď.
- Body, hviezdičky a postup nezmenené. V `test.js` je `matchMedia` pre reduced-motion `true`, aby test (synchrónny) nečakal na časovač.
- Overené: `test`, `build`, v prehliadači: po zlej aj správnej odpovedi ostal ten istý uzol otázky (bez prekreslenia), objavila sa reakcia/vysvetlenie/Ďalej, Ďalej prešiel na 2. otázku. Neoverené: pohľad očami na živej animácii, telefón.

## Priateľov zapína a vypína len rodič (NENASADENÉ, bez zvýšenia verzie)

- `zdroj/appka.html`: v karte Priatelia už nie je tlačidlo „Zapnúť priateľov“, len vysvetlenie „Priateľov zapína rodič“ (bez rodiča s ponukou „Vytvoriť účet rodiča“). Zmazané obslužné vetvy `socZapni` a `socVypni`. `prehladPriatelov`: s rodičom tlačidlá len v paneli rodiča (nové `data-rp-soczapni` v `rodic-panel.js`), bez rodiča len text a „Vytvoriť účet rodiča“. Existujúci zapnutí priatelia ostali, nič sa nemazalo.
- Test v `zdroj/test.js` (blok „priatelia: …“). Overené `test`, `build`; emulátor neskúšaný.
- Obchádzka: `firestore.rules` nerozlíšia dieťa od rodiča (obaja sú prihlásení účtom rodiny), preto je to len v rozhraní. Dieťa technicky vie zmeniť `profily/{id}.zapnute` cez konzolu prehliadača alebo ak rodič zámok panelu nechá odomknutý. Pravidlá sa nemenili.

## 3.6.2 – zlúčené opravy (NENASADENÉ, čaká na súhlas vlastníka priamo v session)
- Zlúčené do `main`: angličtina bez prekresľovania po odpovedi (`1f32fb5`) a priateľov zapína len rodič (`b99cf49`). Konflikty len v `ODOVZDANIE.md`. `VERZIA_APPKY` 43, `3.6.2`, cache `svet3-v6`, `NOVINKY` doplnené, `index.html` zostavený.
- Overené: `test`, `build`; emulátor 1280 px: v angličtine zlá aj správna odpoveď bez výmeny prvkov na stránke; profil dieťaťa bez rodiča nemá prepínač (text „najprv si vytvorte účet rodiča“); panel rodiča: prehľad dieťaťa má Zapnúť/Vypnúť priateľov a funguje.
- Neoverené: profil dieťaťa s rodičom očami, tablet, 360 px, staršie dieťa, vizuálne „bez poskoku“ (len kontrola DOM), `test:rules` (výstup nejasný, pravidlá sa nemenili). Konzola: len chyby spojenia z emulátora.
- **3.6.2 NASADENÉ** (hosting, pravidlá, auth), push na GitHub, záloha `Desktop\svet-za-3-minuty-3.6.2.zip`. Živý web ukazuje 3.6.2, cache `svet3-v6`; v konzole jedna 404 na nejaký zdroj (rovnaká sa objavovala aj na emulátore).

## 3.6.3 – Tento týždeň úplne hore (NENASADENÉ)
- `views.domov`: karta „Tento týždeň“ so stromom je teraz prvá, nad Misiou dňa. Verzia 44 / 3.6.3, cache `svet3-v7`, `NOVINKY`. Overené: `test`, `build`, poradie v kóde; na emulátore nevidené.
- **3.6.3 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.6.3.zip`.

## 3.7 – pozadie appky v profile (NENASADENÉ)
- `POZADIA` + `Pozadie` v `zdroj/appka.html`: 6 farebných pozadí (Nebo, Ružová, Lúka, Slnko, Fialová, More), karta „Pozadie appky“ v profile Ja pod odznakmi. Mení `--fon` a `--b1..b4` (škvrny). Ukladá sa v `localStorage` kľúčom `pozadie-<id dieťaťa>`, teda len na tomto zariadení a zvlášť pre každé dieťa (do cloudu sa nesynchronizuje). Verzia 45 / 3.7, cache `svet3-v8`.
- Overené: `test`, `build`, emulátor: ťuknutie zmení premenné, škvrny a uloženie, kontrola šírky. Neoverené: farba samotného podkladu na snímke (prechod sa v skrytom paneli nedokončil), telefón/tablet, chod po výmene dieťaťa, vzhľad kariet pri jednotlivých pozadiach.
- **3.7 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.zip`.

## 3.7.1 – plynulé pozadie (NENASADENÉ)
- Výber pozadia už neprekresľuje obrazovku (mení len premenné a `aria-pressed`). Farby `--fon`, `--b1..b4` sú registrované cez `@property` a `:root` má prechod 0,7 s, takže sa zmena plynulo prelína. Verzia 46 / 3.7.1, cache `svet3-v9`.
- Overené: `test`, `build`, emulátor: karta sa pri výbere nevymení (ten istý prvok), farba sa zmení. Neoverené: samotná plynulosť okom (pane je skrytý, medzihodnota sa nezachytila), telefón.

## 3.7.2 – bez blikania v misiách a kvízoch, Čo je nové po sovičke (NASADENÉ spolu s 3.7.1)
- Nová funkcia `morph(a, b, koren)` a `render(true)`: tiché prekreslenie porovná nový HTML s obrazovkou a zmení len rozdiely (nezmenené prvky ostanú, neprehrajú sa animácie). Používa ho Misia (zlá odpoveď, Keby, indície, výber výsledku, náročnosť) a `renderFlow(false)` (vyhodnotenie odpovede v kvíze témy). Ostatné `render()` sa nemenili.
- Okno „Čo je nové“ čaká, kým úplne zmizne `#uvod` (úvodná obrazovka so sovičkou), potom +350 ms.
- Overené: `test`, `build`, emulátor: zlá odpoveď v misii zachová banner aj tlačidlá (rovnaké prvky), pribudne `bad` a reakcia; v kvíze témy sa po odpovedi zachoval horný pás aj odpovede; Čo je nové sa objavilo bez úvodnej obrazovky. Neoverené: samotné splynutie úvodnej obrazovky a okna naživo (zachytené len stavy), iné typy misií (indície, pravda/lož), telefón.
- **3.7.1 a 3.7.2 NASADENÉ naraz**, push, záloha `Desktop\svet-za-3-minuty-3.7.2.zip`.

## 3.7.3 – téma dňa 1, misia 2 (NENASADENÉ)
- `kartaMisie` v `zdroj/appka.html`: číslo 1 = Téma dňa (tlačidlo, zvýraznená žltým a prerušovaným rámom, kým nie je prebratá; po téme zelená s ✓), číslo 2 = Misia (zamknutá a šedá „po téme dňa“, nedá sa ťuknúť, kým téma nie je hotová; potom zvýraznená a klikateľná). Čísla ostávajú vždy. Verzia 48 / 3.7.3, cache `svet3-v11`.
- Dôsledok: kým dieťa neprebralo tému dňa, nedostane sa do misie z Domova. Misia je dostupná ešte z karty na konci témy.
- Overené: `test`, `build`, emulátor (stavy pred a po téme, zamknutá karta nie je tlačidlo). Neoverené: vzhľad na snímke (panel bol skrytý), telefón.

## 3.7.3 NASADENÉ (záloha `Desktop\svet-za-3-minuty-3.7.3.zip`) a 3.7.4 – angličtina: Ďalej bez rolovania (NENASADENÉ)
- 3.7.4: po správnej odpovedi v angličtine je tlačidlo Ďalej v pevnom páse (`.ang-dalej-bar`, fixed) hneď nad dolným menu; odsadenie `.ang-pad`, výška menu sa berie z `--nav-v` (nastavuje `render()`). Pás nemá animáciu `rise` (inak by sa posunul). Verzia 49 / 3.7.4, cache `svet3-v12`.
- Overené: `test`, `build`, emulátor 390x700: tlačidlo je viditeľné bez rolovania nad menu (566 až 621, menu od 631). Neoverené: tablet, veľmi nízke obrazovky, dlhé vysvetlenie.
- **3.7.4 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.4.zip`.

## 3.7.5 – hláška „Skús inú možnosť“ hore, Čo je nové spoľahlivejšie (NASADENÉ)
- Angličtina (`.ang-rea`) a misie (`.misia-rea`): hláška po zlej odpovedi je teraz nad odpoveďami, v stálom prázdnom mieste (prázdne sa skryje), takže nič neskáče a netreba rolovať. Odpovede ostávajú tie isté prvky (bez blikania).
- `Novinky.skontroluj`: verzia `videl-verziu` sa zapíše až keď sa okno naozaj ukáže (nie hneď), okno čaká na zmiznutie `#uvod` (po 4,5 s ho zavrie samo, po 6 s ukáže tak či tak), chyba pri zobrazení sa zaloguje. `RodicVyzva` počká na Novinky (`Novinky.caka`). `test.js` riadok 233 prispôsobený (kontroluje `Novinky.caka`).
- Príčinu, prečo okno u vlastníka „vôbec nevyskočilo“, som nenašiel istotou: v emulátore sa ukázalo (po 0,8 s s 10 položkami). Možné príčiny sú čakanie na úvodnú obrazovku alebo skoré zapísanie verzie. Ak sa ani teraz neukáže, treba zistiť, aký stav (účet, dieťa, rodič) appka má pri otvorení.
- Verzia 50 / 3.7.5, cache `svet3-v13`. Overené: `test`, `build`, emulátor (angličtina, misia, Čo je nové). Neoverené: telefón, PWA po aktualizácii.
- **3.7.5 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.5.zip`.

## 3.7.6 – výber štýlu pozadia (NENASADENÉ)
- Karta Pozadie v profile `ja`: hore tri štýly (Animované, Jednofarebné, Jemný vzor, kreslené SVG ikony), pod nimi farby. Animované a Jemný vzor používajú pôvodných 6 tém (Nebo…More), Jednofarebné 8 pastelov (`FARBY`: Mäta, Obloha, Broskyňa, Citrón, Levanduľa, Ružová, Mrak, Večer – najhlbšia).
- Ukladanie len v localStorage na zariadení, zvlášť pre dieťa: `svet3:pozadie-styl-<id>` a `svet3:pozadie-farba-<id>` (téma ostáva `pozadie-<id>`). `firestore.rules` sa nemenili. Predvolené Animované; pri `prefers-reduced-motion` predvolene Jemný vzor.
- CSS cez `html[data-fon-styl]`: farba = `.blobs` skryté (žiadna animácia ani škvrny), vzor = škvrny skryté a čmáranice stoja. Hry: `body.hra-rezim .blobs` ostáva ako predtým.
- Pravý tmavý režim nie je: appka je zámerne svetlá (tmavý text na kartách). „Tmavý variant“ je preto Večer, hlbšia levanduľová (#DCD9F6).
- Verzia 51 / 3.7.6, cache `svet3-v14`. Overené: `test`, `build`, emulátor 390 px (výber štýlu a farby, ukladanie, kontrast textu mimo kariet na Domov/Témy/Hry/Priatelia/Ja pri Večer ≥ 4,4). Neoverené: kvízy, misia, strom, správy pri každej farbe očami, telefón, PWA po aktualizácii.

## 3.8 – oprava A: bezpečnosť a rodič (NENASADENÉ, verziu zvýši zlúčenie)
- Postavička priateľa (XSS, bugy-ucty 1): `postavicka()` v `obrazky.js` prepustí farby len ako `#RRGGBB`. `firestore.rules` má `platnyAvatar` (kľúče, typy, dĺžka, znaky) pre deti, profily aj žiadosti. Staré dokumenty s inými hodnotami by sa už nedali uložiť; ak niektoré dieťa uložilo nejakú inú hodnotu postavičky, treba to overiť na ostrej databáze.
- Pravidlá: kontrola veľkosti `poradie`/`verzia`, formát `kod`; voľné písanie (`x`) sa pošle len keď majú `pisanie` oba profily (bugy-vzhlad 1). Mŕtvy kód `pisanie()` sa teraz používa. Test: `zdroj/pravidla-test.js` (85 prípadov, prešlo).
- Formulár písania v rozhovore je len keď majú písanie zapnuté obe deti. Filter `socKontrola` (`appka.html`): nadávky aj s bodkami/číslami/opakovaním, telefón, e-mail, odkaz. Zablokovaný text sa neodošle a uloží sa na zariadení (`soc-zablok-<id>`), rodič ho vidí v prehľade dieťaťa („Zablokované správy“). Prijatá správa s nadávkou sa skryje. Filter je jednoduchý, nie dokonalý.
- Rodič: zámok sa zruší pri každom odchode z `rodic*` fáz (`Rodic.chod`), pri Späť z tvorby, pri vymazaní dieťaťa; po 5 min sa odomknutý panel sám zakryje (interval 15 s); „Odhlásiť sa“ v Nastaveniach ide cez `data-rp-odhlas` (kontrola zámku).
- PIN: počet omylov a pauza sú v `localStorage` (`rodic-pin-<uid>`), každá ďalšia séria zdvojnásobí pauzu (30 s až 1 h); nové PIN-y majú 300 000 kôl PBKDF2 (staré si nesú svoje `iter`). Vytvorenie účtu rodiča najprv overí na serveri (`getDocFromServer`), že profil neexistuje; prázdna snímka z pamäte sa ignoruje.
- Zabudnutý PIN: Google okno s `prompt: 'login'` (musí sa prihlásiť znova), pole hesla bez automatického dopĺňania. OBMEDZENIE: ak je zariadenie prihlásené účtom rodiny a dieťa pozná heslo (alebo ho dopĺňa správca hesiel), PIN sa vyresetovať dá. Úplná ochrana by si vyžadovala samostatný účet rodiča; nerieši sa.
- Nové dieťa z výberu a zmena veku existujúceho dieťaťa vyžadujú odomknutého rodiča; v Nastaveniach rodiča je pri každom dieťati „Upraviť“ (meno, vek, postavička). Mazanie dieťaťa v tvorbe tiež kontroluje zámok.
- `firebase.json`: `AGENTS.md` v `ignore`.
- Nezmenené, len obmedzenie: pravidlá nerozlišujú rodiča a dieťa (rovnaký účet), kód priateľa je uhádnuteľný (≈23 bitov). Netýka sa tejto opravy.
- Neoverené v prehliadači: celý tok v emulátore (port 5050 používal niekto iný), Google okno `prompt: login`, telefón.

## 3.8 oprava B – údaje a účty (NENASADENÉ, bez zvýšenia verzie)
- Opravené (`bugy-ucty` č. 7, 8, 9, 12, 13, 14, 16, 17, 18; `bugy-jadro` č. 4): zmazané dieťa sa nevráti zo starého `pokrok/<uid>` (príznak `pokrok-hotovo-<uid>` v localStorage, nič sa nemaže z cloudu); starý lokálny pokrok (`STARY`) dostane len prvý účet na zariadení (`stary-hotovo`); chybová obrazovka `chybaNacitania` po 12 s alebo pri chybe čítania, s „Skúsiť znova“ a „Odhlásiť sa“; „Pochváliť sa“ cez `allSettled`; `socZmaz` najprv zmaže priateľstvá na oboch stranách; zápis profilu rodiča má limit 8 s a `S2.pracuje` sa nuluje; vädnutie sa zrkadlí do localStorage (aj pri `rodicZmaz`); „videné“ podľa dieťaťa; po odhlásení sa vynuluje `st`, `rodic-neskor` je podľa uid; `prevodStareho` kontroluje, že používateľ sa nezmenil; `visibilitychange`/`pagehide` volajú `Cloud.ulozHned()`.
- Nerobené: čistenie IndexedDB po odhlásení (`terminate`/`clearIndexedDbPersistence`) – hrozí strata neodoslaných zápisov a appka by potrebovala reload. Medzizariadeniový príznak prenosu `pokrok` (pravidlá nemeniť): príznak je len lokálny.
- Neoverené v emulátore ani offline. Overené: `test`, `build`, syntax skriptov.

## 3.8 oprava C – hry a angličtina (NENASADENÉ, verzia nezvýšená)
- Nálezy z `bugy-hry.md`: opravené č. 1, 2, 3, 5, 6, 7, 8, 9, 10. Č. 4 neopravené.
- Č. 1 Sova: `mav`/`sovaStart` nereštartujú pri `zivoty <= 0`, `Hra.koniec` nastaví `beh = false`.
- Č. 2: `ang-mizne` sa zloží vždy na začiatku časovača v `Ang.dalsia` a aj v `go()`.
- Č. 3 a 5: v `Ang.otazka/veta` sa medzera nepýta pri skupinách farby, čísla, pocity a pri časových slovách okrem week, wind, birthday. Zdroj zlých možností je `W` (podľa veku), `ANG_SLOVA` len keď `W` v skupine nemá aspoň 3. Do čísel pribudli 2 ľahké vety.
- Č. 6 `manth`. Č. 7: veta o rukách má slovo `wash`, veta o prstoch `ten`.
- Č. 8: `zostav.js` robí reload po novej verzii až keď nebeží hra, kvíz ani flow (kontrola každých 5 s). Č. 9: `sw.js` v zálohe použije aj `pamat` (inú verziu súboru).
- Č. 10: Chytaj hviezdičky a Bubliny nepočítajú čas pri skrytej karte; Sova pri zmene rozmerov plátna prepočíta ihrisko.
- Č. 4 (body za angličtinu raz za deň na viacerých zariadeniach): `ang-<id>` nie je v `SYNC`; oprava chce zmenu synchronizácie (a pravdepodobne `firestore.rules`), preto nechané.
- Overené: `test`, `build`. Neoverené: emulátor, telefón, otočenie displeja, skrytá karta.
- Cache `sw.js` ostáva `svet3-v14` (verziu zvýši zlúčenie).

## 3.8 oprava D – jadro a vzhľad (bez zvýšenia verzie, nenasadené)
- Jadro (`bugy-jadro.md`): č. 1 oslava len pri víťazstve (+ ochrana `if (!box) return`), č. 2 „téma dňa prebratá“ podľa `st.kedy[t.id] === dnes`, č. 3 história dní sa ukladá do 400 (pravidlá povoľujú 400), č. 5 odznaky počítajú len témy vlastného veku bez angličtiny, č. 6 „Zahrať si ešte raz“ hrá dnešnú misiu (`dnesMisia`) a pri náhľade nič nezapisuje do `hotove`, č. 8 `dokonciAuto` nenastavuje `hnPredDnes`, č. 9 pauza kvízu sa zamkne hneď pri prehre, č. 10 skloňovanie hviezdičiek, č. 11 plávajúci text „Správne!“ namiesto „+10“, č. 12 týždeň cez `setDate`. Nerobil som č. 4 a 7.
- Vzhľad (`bugy-vzhlad.md`): č. 3 a 4 `min-width:0` (rebríček, žiadosť), č. 5 pri písaní/nízkom okne sa schovajú nálepky a vety, č. 6 `chipKontrast()` + MutationObserver pridá `.tmavy` svetlým štítkom, č. 7 `.search.bez-lupy`, č. 8 `min-height:44px` pre vety a filtre, č. 9 od 600 px sa rady zalamujú, č. 10 kreslené ikony v `obrazky.js` (odpad, obdobia), č. 11 text „sú v ťažšej úrovni“, č. 12 kód priateľa bez `maxlength` 9, č. 14 `oznacVidene` ukladá čas poslednej správy (čas servera).
- Overené: `node zdroj/test.js`, `node zdroj/zostav.js`. Neoverené: vzhľad v prehliadači (emulátor používal niekto iný), snímky 360/390 px, reálna klávesnica. Odkazy „Skúsiť tiež“ a OpenMoji (č. 8) som nemenil. `index.html` je prebuildovaný, pri zlúčení s inými vetvami ho treba zostaviť znova.

## 3.8 – zlúčenie A, B, C, D a vydanie (NASADENÉ: pravidlá aj hosting, web ukazuje 3.8; záloha zip na ploche)
- `main` = verzia 52 / 3.8 (cache `svet3-v15`), zlúčené po poradí A, B, C, D; konflikty v `appka.html` a `ODOVZDANIE.md` vyriešené ručne (importy `getDocs`+`getDocFromServer`, príznak `pokrok-hotovo`, kontrola cache pri profile rodiča, `bez-lupy`, limit 400 dní).
- NÁJDENÁ CHYBA pri skúške na emulátore: pravidlo z vetvy A `d.poradie <= 100` zamietlo každé uloženie dieťaťa (appka posiela `poradie: Date.now()`), dieťa sa neuložilo a appka sa vrátila na tvorbu. Opravené na `<= 10000000000000`, pridaný test v `pravidla-test.js` (86 z 86). BEZ TEJTO OPRAVY NENASADZOVAŤ PRAVIDLÁ.
- Overené: `test`, `build`, `test:rules` (86/86), emulátor 390 px: nový účet, vytvorenie dieťaťa, Domov, Témy, Hry, Priatelia, Ja, vytvorenie rodiča a PIN, zámok panela po odchode.
- NEOVERENÉ: existujúci účet bez rodiča, voľné písanie s filtrom, správy a priatelia (treba dva účty), angličtina bez priesvitnosti, hra Sova, pozadia, snímky, Google okno. Text na Priateľoch stále hovorí „môžu písať aj vlastné slová“, hoci písanie zapína až rodič.
- Neopravené z auditu: `bugy-ucty` 6 a 10, `bugy-hry` 4 (podľa zadania), čistenie IndexedDB po odhlásení, rodič a dieťa sú v pravidlách ten istý účet.

## Bez blikania 1 – jadro (render, spúšťače, animácie; nenasadené, verzia nezvýšená)
- Príčina: `render()` pri každom volaní zahodilo celý `main.innerHTML` (160 uzlov na domove), znova sa spustili vstupné animácie `.anim`, zmizol fokus a rozpísaný text a scroll sa orezal. Volalo ho ~58 miest (Firestore `onSnapshot` cez `prevezmi`/`socZmena`, vek, zvuky, nastavenia).
- Oprava: `render()` si značí obrazovku (`main.firstElementChild._rk` = pohľad + priateľ). Tá istá obrazovka sa prekreslí potichu cez `morph` (bez animácií, scroll, fokus aj výber ostanú). Nová obrazovka alebo `go()` (nastaví `Render.nova`) sa vykreslí celá s animáciou. Iné renderery (`renderBrana/Auto/Hra/Flow`) prepíšu `main`, takže značka zmizne sama a nič v nich sa nemenilo.
- Témy: vyhľadávací input má jeden poslucháč (`_hl`), `fillTemy` neprepisuje nezmenený zoznam, `morph` zoznam nevyprázdňuje. Chat priateľa sa pri tichom prekreslení nescrolluje nadol, ak je dieťa hore.
- Pozadie: štýl (animované/jednofarebné/vzor) sa prepína stmavením (`opacity`), nie `display:none`. Zmena farby už mala prechod (`@property`).
- `zostav.js`: nová verzia z `sw.js` obnoví stránku až keď dieťa odíde z karty (alebo 30 s nič nerobí) a nie je v hre/kvíze/písaní/bráne; predtým obnova nastala priamo pred očami.
- Počítadlo prekreslení: `Render.pocet` v konzole. Meranie (emulátor, domov, 10x `render()`): pred 160 odstránených a 160 pridaných uzlov, po 0 a 0; Témy s fokusom a scrollom: 50 -> 0 odstránených, fokus aj výber ostali.
- Neoverené: plynulosť prechodov očami (karta prehliadača bola skrytá, prechody sa nehýbali), telefón, priatelia/chat s reálnymi dátami z Firestore, reálne obnovenie po novom `sw.js`. Brány, hry, kvízy a rodič sa nemenili.

## Bez blikania 2 – kvízy, hry, Misia, angličtina (bez zvýšenia verzie, nenasadené)
- Kvíz/téma, angličtina a Misia dňa už mali plynulé vyhodnotenie (`morph`, `Ang.uprav`, `render(true)`); príčiny blikania ostali inde:
  - Hry „Koľko ich je?“ a „Hádaj tému“: po každej odpovedi sa celý obsah kola vymenil cez `innerHTML` (obrázky znova vyskočili). Teraz `obnovKolo()` v tom istom kole zmení len farbu tlačidla (`morph`), nové kolo sa vymení s jemným vyblednutím (`.kolo-nove`).
  - `render(true)` (Misia, tichá obnova) nechával na `main` triedu `anim`, takže vymenené prvky prehrali vstupnú animáciu; teraz sa trieda pred `morph` odoberie.
  - Ďalšia otázka/krok toku: horná lišta sa už nevymieňa (pruh pokroku sa plynulo posunie), `.fnext`, `.flow-pad` sa nehýbu (trieda `flow-dalej`), mení sa len obsah pod lištou.
- Overené: `test`, `build`, v prehliadači (statický server, bez prihlásenia): odpoveď v kvíze pridá len `.fbk`, `.step` ostane, lišta ostane; hra „Koľko ich je?“ nevymení pole pri zlej ani správnej odpovedi, nové kolo ho vymení.
- Neoverené: snímky v rýchlom slede, Lietajúca sova a Bubliny s počtami (nemenil som, nové bubliny sa objavia bez animácie), telefón. Emulátor na 5050 obsluhoval niekto iný, preto skúšané na vlastnom statickom serveri.

## Bez blikania 3: brány, rodič, správy (vetva claude/gifted-hellman-02b678, nad 3.8)
- Príčina: nová správa, snímka z cloudu aj klik v paneli rodiča vymieňali celý `innerHTML` (znovu sa prehrali animácie `rise` a `pop`, vynuloval sa scroll a polia).
- Nová funkcia `renderTicho()` (appka.html pri `renderBrana`): v tej istej fáze brány urobí `morph` namiesto výmeny. Použitá v PIN kroch, v paneli rodiča (potvrdenie odstránenia, zapnutie priateľov, zmena PIN), pri snímkach `rodiny/.../deti` a `rodic/profil`. Výber detí sa neprekreslí, ak sa snímka líši len metadátami (`Cloud.podpisVyberu`).
- Rozhovor: `socZmena` robí `morph` cez `#chat`, pribudne len nová bublina. Zoznam priateľov: `render(true)`. Zmena veku v profile: `render(true)`. Zmena pozadia: `morph` na rade tlačidiel.
- `RodicBrana.po()` je idempotentné (WeakSet), lebo sa volá aj po tichom prekreslení.
- Neoverené v prehliadači (na 5050 bežal cudzí emulátor). Nerobené: náhrada písma (Google Fonts `display=swap`), úvodná obrazovka, okná Novinky a Vytvor si účet rodiča (už sa plynulo objavujú cez `osIn`).

## 3.9 – zlúčenie vetiev bez blikania (NASADENÉ: hosting, pravidlá nezmenené, web ukazuje 3.9, cache svet3-v16; záloha zip na ploche)
- Zlúčené po poradí: 1 centrálne prekresľovanie (`c04d14a`), 2 kvízy/hry/angličtina (`b0c498d`), 3 brány/rodič/správy (`08e0a2c`). Konflikt v `appka.html` pri `render()` vyriešený: platí tiché prekreslenie vetvy 1, z vetvy 2 ostalo len `classList.remove('flow-dalej')`. Vetva 3 sa zlúčila bez konfliktu v kóde (`renderTicho` pre brány, `render(true)` v `socZmena`).
- `VERZIA_APPKY` 53 / `3.9`, `NOVINKY` v:53, cache `sw.js` `svet3-v16`. Pravidlá sa nemenili (`test:rules` netreba). `index.html` zostavený cez `build`.
- Overené: `test` OK; emulátor 1024 px (nový účet, dieťa): prechody Domov/Témy/Hry/Ja a prechod do účtu rodiča bez prázdnej obrazovky; opakované `render()` na tej istej obrazovke = 0 odstránených uzlov a scroll ostal; odpoveď v kvíze téme a v angličtine bez prekreslenia (po odpovedi 0 uzlov), zmena pozadia bez blikania. Konzola: len 404 `a/zoznam.json` (emulátor) a „unknown error fetching script“, nie nové.
- NEOVERENÉ: reálne snímky očami, telefón, priatelia/chat s dvoma účtami, PIN a panel rodiča s existujúcim rodičom, voľné písanie a hry podľa veku, obnova po novom `sw.js`. Skripty `spusti.cmd test` sa v tejto session zasekli na stdin, test sa spustil priamo cez `node zdroj/test.js`.
- Nasadenie až na pokyn vlastníka „nasaď 3.9“: pravidlá nie, hosting, push, záloha zip, kontrola webu.

## 4.0 A – okruh týždňa a história dní (vetva claude/verzia-4-0-a-1ce431, nenasadené, verzia nezvýšená)
- Nový súbor `tyzden.js` (zaradený do `sw.js`, `zostav.js`, `test.js`, `appka.html` za `misie.js`). Globálny objekt `Tyzden`: `okruhy()` -> `[{id,nazov,ikona}]` (prvý `zmiesany`, potom 4 `SKUPINY`: priroda, ludia, svet, veda; `ikona` je SVG reťazec), `vybrany(dieta?)`, `nastav(id,dieta?)`, `dni(dieta?)` -> 7 x `{datum,den,jeDnes,jeBudúci(aj jeBudici),temaId,hotovo}` (Po až Ne aktuálneho týždňa), `temaDna(datumISO,dieta?)` -> id, `otvor(datumISO)` (spustí `startTema`; budúci deň nepustí, vráti false).
- Téma dňa je vzorec: Zmiešaný = `TV()[číslo dňa % počet]` (rovnako ako doteraz, nič sa nemení existujúcim účtom); okruh = to isté nad témami danej oblasti. Preto je stabilná aj pre dni bez spustenia appky. `temaDna()` v appka.html teraz volá `Tyzden`.
- Ukladanie: len localStorage `svet3:tyzden-okruhy-<id dieťaťa>` (zoznam zmien `{od,id}`), bez cloudu, `firestore.rules` nezmenené. Zmena platí od dnes do nedele; minulé dni ostávajú, ako boli; od pondelka je znova Zmiešaný. Rodič to v prehľade zatiaľ nevidí (nerobené).
- Texty „Téma dňa“ do Domova dopíše session B; stará „Misia dňa“ v appka.html ostala (nesiahal som na vzhľad).
- Overené: `node zdroj/test.js` OK (nový blok TYZDEN), `zostav.js`. Neoverené: v prehliadači, telefón, zmena veku dieťaťa v strede týždňa môže zmeniť pool (témy dní sa vtedy prepočítajú). Pozn.: proces testu sa po „OK“ ešte ~100 s neukončí (pôvodný stav?).

## Verzia 4.0, časť B: nový Domov (session v40-vzhlad)

Hotové vo vetve `claude/verzia-4-0-b-e5fffa`, nenasadené, verzia sa nezvyšovala (to urobí zlučovanie 4.0).
- „Misia dňa“ sa všade volá **Téma dňa** (karta, nálepky, Novinky, odznak, sprievodca). Typy hier ostali.
- Domov: Téma dňa (hero s misiou ako časť 2) a Angličtina v spoločnom žltom bloku, potom karta **Tento týždeň** (7 dní ako tlačidlá, minulé a dnešok otvoria tému dňa, budúce sú jemne zamknuté, tlačidlo **Okruh**, séria, strom), Ďalšia odmena, Appka na ploche, karta **Objavuj** a malé odkazy Režim do auta a Odznaky.
- Nový pohľad `objavuj` (`views.objavuj`): kvízy, Iná téma, Oblasti tém a Objavujte ďalej presne ako predtým. Spodná lišta sa tvári, že je to Domov. `test.js` kontroly „Znova o“ idú na `objavuj`.
- Okno Okruh: `Okruh.ukaz()`, voľby z `Tyzden.okruhy()`, výber cez `Tyzden.nastav(id)` a jedno tiché `render(true)`.
- Rozhranie k session A: `TY()` = `window.Tyzden` alebo záložná `TyzdenZaloha` (v `appka.html` pred `views`); Domov berie dnešnú tému z `tD()` = `TY().temaDna(dnes)`. Pri zlučovaní: ak A nezmení globálne `temaDna()`, tlačidlá „Strom, Poďme na tému dňa“ a `Auto`/`Sprievodca` stále používajú staré `temaDna()`; treba ho nechať ukazovať na `Tyzden.temaDna(dnes)` (pozor na rekurziu, ak `Tyzden` volá `temaDna()`). Ikona okruhu: reťazec názvu v `IK`/`IK_KAT`, markup `<svg…` alebo funkcia.
- Neoverené: s reálnym `tyzden.js`, tablet, tmavé pozadia 3.7.x jedno po druhom, snímka „pred“ sa nerobila.

## 4.0 zlúčenie A + B (session zlúčenie 4.0, `main` `3237176`, nenasadené)
- Zlúčené A potom B. Konflikt len v `ODOVZDANIE.md` (ponechané obe časti); `index.html` znova zostavený cez `zostav.js`.
- Integrácia: záložná vrstva `TyzdenZaloha` odstránená; `TY()` = `Tyzden` (pozor: `const Tyzden` nie je `window.Tyzden`, pôvodné `window.Tyzden || Zaloha` by vždy použilo zálohu). `tD()` = `temaDna()` (objekt témy cez `Tyzden.temaDna`). `test.js` používa `Tyzden.nastav`.
- `VERZIA_APPKY` 54 / `4.0`, jedno `NOVINKY` v:54, cache `sw.js` `svet3-v17`. Pravidlá sa nemenili.
- Overené: `node zdroj/test.js` OK. Emulátor (nový účet, dieťa 5–8, 390 a 360 px): pás Tento týždeň z reálneho `Tyzden`, zmena okruhu na Príroda zmenila dnešnú aj nedeľnú tému, minulé dni ostali, Zmiešaný vrátil pôvodné; klik na pondelok otvoril jeho tému, budúci deň je zamknutý a `otvor` ho nepustí; karta Objavuj (kvíz, 4 oblasti, Objavujte ďalej); „Misia dňa“ sa v texte nikde neukazuje, Novinka sa volá „Verzia 4.0: okruh týždňa“; hotové dni sa v páse označia. Zmena okruhu = jedno tiché prekreslenie Domova. Konzola len známe 404 `a/zoznam.json` a „unknown error fetching script“.
- NEOVERENÉ: hry podľa veku a angličtina očami, pozadia, séria rýchlych snímok pri blikaní (len počet prekreslení), účet rodiča s históriou, tablet, update z živého 3.9 cez starý service worker (v emulátore pri teste s ručne podstrčeným starým `sw.js` cache zlyhala a navigácia skončila chybou, vyzerá to ako vlastnosť panela/emulátora, ale na ostrej verzii po nasadení skontrolovať, že prvé načítanie 4.0 s inštalovaným 3.9 nespadne).

## 4.0.1 opravy (session opravná, nenasadené, čaká na „nasaď 4.0.1“)
- Karta Tento týždeň je na Domove úplne prvá (nad aj nad odkazom na novú adresu). `VERZIA_APPKY` 55 / `4.0.1`, `NOVINKY` v:55, cache `svet3-v18`.
- Kvíz z angličtiny (denný, skupiny): `render()` skrýva `#top` aj `#nav` pri `st.view==='anglictina' && st.ang`, trieda `body.ang-rezim` (tlačidlo Ďalej na spodku obrazovky). Lekcie idú cez flow, tam už boli skryté. Obrazovka po dohraní: bez pruhu pokroku, tlačidlo „Späť na angličtinu“ namiesto druhého „Hotovo“.
- Texty: „Začnite sériu“ -> „Začni sériu“, oprava vety v Novinkách v41. Zvyšky „Misia dňa“ sú len v komentároch. Plný prehľad všetkých textov sa nerobil riadok po riadku.

## 4.0.2 Upgrade sprievodcu (vetva `claude/goofy-wozniak-7c880b`, nenasadené, nepushnuté)
- Dieťa (`SPR_KROKY`): nový krok Sovička Múdra, kvízik z angličtiny (`.ang-karta`), samostatný krok Strom múdrosti (`.tyzden-strom`, hviezdičky ubúdajú), texty Objavuj a Hry (podľa veku). Rodič (`SPR_RODIC`): krok angličtiny, hry s vädnutím stromu. Účet rodiča a priatelia tam už boli.
- Nové `SPR_NOVE` (krátka „Čo je nové“ prehliadka, 5 krokov) sa ponúka tlačidlom „Ukáž mi novinky“ v okne Čo je nové (len keď je v ňom NOVINKY v:55), nové účty ju nevidia. Celý sprievodca ostáva v karte Ja, dá sa zavrieť krížikom.
- `VERZIA_APPKY` 55 / `4.0.2`, NOVINKY v:55. Ak 4.0.1 tiež zvýši verziu, pri zlúčení treba prečíslovať.
- Overené: `node zdroj/test.js` OK (nový test prejde SPR_NOVE), build OK. NEOVERENÉ: emulátor a vzhľad v prehliadači, ilustrácie sú stále sovička v rôznych náladách (nové kresby sa nerobili).

## 4.1 C – Prehľad týždňa (vetva claude/nostalgic-tesla-30ff51, nenasadené, verzia nezvýšená)
- Na karte Tento týždeň nové tlačidlo **Prehľad týždňa** (`data-tyz-prehlad`) otvorí okno `TyzPrehlad` (v `appka.html` pred `views`): prechod ‹ › po týždňoch, tri súčty (Témy dňa hotové x z y, Angličtina x z y, Séria), riadok Okruh so Zmeniť (len tento týždeň; otvorí existujúce okno Okruh a po zmene sa prehľad aj Domov tiho obnovia), zoznam 7 dní: dátum, ikona témy, názov, štítok stavu (Hotovo s hviezdičkou / Dnes / Zmeškané / Čoskoro zamknuté / Pred začiatkom) a štítok Angličtina hotová/nebola. Ťuknutie na deň zavrie okno a otvorí tému (`Tyzden.otvor`).
- `Tyzden.dni(dieta, posun)` má nový voliteľný druhý parameter (0 = tento týždeň, záporné = staršie týždne); inak sa `tyzden.js` nezmenil.
- História: predošlý týždeň je dostupný, len ak existuje záznam (najstarší dátum z `st.kedy` alebo angličtiny), najviac 12 týždňov. Dni pred prvým záznamom sú „Pred začiatkom“, nie „Zmeškané“. Okruh minulých týždňov je vždy Zmiešaný (staré zmeny sa nepamätajú). „Hotovo“ = téma je v `st.done` (rovnako ako pás na Domove), takže u veľmi starej témy, čo sa neskôr zopakuje, môže byť nepresné.
- Technické: okno používa triedy `okruh-okno`/`okruh-karta` (+ `tyz-okno`/`tyz-karta`); `Okruh.ukaz` preto kontroluje `.okruh-okno:not(.tyz-okno)`. Styly `.tyz-viac`, `.tp-*` pri `.okruh-karta`.
- Testy: nový blok „prehľad týždňa“ v `zdroj/test.js` (posun týždňov, počet tlačidiel dní, stavy, súčty, história s/bez záznamu, minulý týždeň bez Zmeniť). `node zdroj/test.js` OK.
- Overené na emulátore (nový účet): 360 px a 820 px, dni so stavmi Hotovo/Zmeškané/Dnes/Čoskoro, minulý týždeň (len keď bol záznam), zmena okruhu z okna (prehľad aj Domov ukázali Prírodu), ťuknutie na deň otvorilo tému. Údaje o histórii sa nastavili ručne cez konzolu (`st.done`, `st.kedy`).
- NEOVERENÉ: skutočná história po dňoch používania, séria v súčte po skutočnom dokončení, čítačka obrazovky, ťuknutie cez telefón, zlúčenie s ostatnými úlohami 4.1 (A, B, D) – možné konflikty v `appka.html` pri `kartaTyzden` a v `ODOVZDANIE.md`.

## 4.1 D – textové pretekanie (vetva claude/determined-herschel-276252, nenasadené, verzia nezmenená)
- Jeden CSS blok „4.1 D“ na konci `<style>` v `appka.html` (bez zmien v JS): `overflow-wrap:anywhere` pre nadpisy, `.btn`, `.chip`, odpovede kvízu, správy; `.deti` na `minmax(0,1fr)` + meno dieťaťa vo výbere orezané na 2 riadky (`line-clamp`); `.prof-meno` (profil Ja) s `min-width:0`; hlavička rozhovoru, `.dm-kto`, `.konv-t b` s tromi bodkami; `.chip` max 100 %. Už existovalo: orezanie v hlavičke Domova (`.hi b`), rebríčku, príbehoch, žiadostiach.
- Limit mena: vstup dieťaťa `maxlength=20` už bol, cloud/profil/rodič rezú na 20 (`slice(0,20)`); existujúce dlhšie mená sa len zalomia/orežú vizuálne. `test.js`: nový blok kontroluje maxlength 10–20 a prítomnosť pravidiel.
- Overené: `node zdroj/test.js` OK, `zostav.js` (index.html zostavený). NEOVERENÉ v prehliadači: navigácia vstavaného prehliadača na lokálny server bola zamietnutá, takže extrémne mená (40 znakov, bez medzier, diakritika) na 360 px a tablete nikto očami neskúšal. Nepreverené: okno rodiča, okno Týždeň, výsledky hier, dlhé anglické slová.

## 4.1 A vibrácie (vetva claude/wonderful-shtern-593446, nenasadené, verzia nezmenená)
- `Haptika` v `appka.html` (pred čítaním nahlas): vzory tuk/spravne/nespravne/hotovo/hviezdicka, `Haptika.hraj(vzor|pole)`, kontrola `navigator.vibrate`, prepínač `S.get('vibracie', true)` a `prefers-reduced-motion`. Staré `vibruj(...)` volania idú cez Haptiku (bzučanie skrátené na max. 60 ms).
- Prepínač „Vibrácie“ je v paneli rodiča (`rodic-panel.js`, karta pod hlasom), tlačidlo `data-vibracie`, uložené v zariadení.
- Doplnené správne odpovede v hrách a kvíze; test v `zdroj/test.js` (bez vibrate, vypnuté, reduced-motion).
- NEOVERENÉ: skutočný telefón (Android), vzhľad prepínača v paneli rodiča.

## 4.1 B: nové hry pre každý vek (session v41-hry, vetva `claude/loving-hypatia-cb1134`, nenasadené, verzia sa nemenila)
- Päť nových hier na spoločnom „kvízovom motore“ (`KV_HRY`, `kvHtml`, `Hra.kv`, `obnovKv` v `appka.html`; kolo = prompt, možnosti, poradie správnych ťuknutí; po ťuknutí sa mení len kolo cez `obnovKolo`/morph, bez prekreslenia obrazovky).
- Mladšie deti (bez čítania, bez časovača): **Ktorý je iný?** (180 b.), **Nájdi tieň** (350 b.). Obe vekové skupiny: **Zoraď čísla** (450, mladší 1–10, starší do 99, aj zostupne), **Čo bude ďalej?** (500, vzory farieb a tvarov, ľahké pre mladších, ťažšie pre starších). Starší: **Poskladaj slovo** (650, slová z `KV_SLOVA` podľa obrázka témy).
- Zaregistrované v `HRY` (zoznam, výber podľa veku cez `len`), `OBR_HRY`, `rekordText`, `stavHry`, `vysledokHry`, klik `data-kv`. Body = „hneď správne z 6“ ako pri Koľko ich je?. Odznak „Majster hier“ počíta nové hry automaticky.
- Test: nový blok `NOVE_HRY_41` v `test.js`, upravený riadok `nove hry`. Celý `node zdroj/test.js` trvá ~100 s.
- Doplniť pri zlučovaní: `NOVINKY`, verzia, cache `sw.js`. Neoverené na telefóne.

## 4.1 zlúčenie (session wonderful-haslett, nenasadené, nepushnuté, čaká na „nasaď 4.1“)
- Zlúčených šesť vetiev v poradí 4.0.1, 4.0.2, 4.1 C, D, A, B (merge commity). Konflikty: `VERZIA_APPKY`/NOVINKY (4.0.1 vs 4.0.2), text „Začni/Začnite sériu“ vedľa tlačidla Prehľad týždňa (zostalo tlačidlo z C a „Začni“), `test.js` (D a A pridali bloky, ostali oba), `ODOVZDANIE.md` a `index.html` (vždy znovu `build`). Hry, Haptika a pás Týždeň sa v kóde nehádajú (každé má vlastné miesto, test prešiel).
- Verzia: `VERZIA_APPKY` 56 / `4.1`, nová novinka v:56, 4.0.1 a 4.0.2 ostali ako v:55, tlačidlo „Ukáž mi novinky“ sa ukáže od v:55, cache `svet3-v19`.
- Oprava navyše: `.hi > div { min-width: 0 }`, dlhé meno v hlavičke sa orezáva trojbodkou (predtým pretekalo).
- Overené: `zdroj\spusti.cmd test` OK, emulátor (Domov s Týždňom hore, Prehľad týždňa, sprievodca, nové hry iný/tieň/poradie/rad pre 5–8 a slovo/poradie/rad pre 9–12, angličtina bez hornej lišty, meno max. 20 znakov, 360 px a tablet bez horizontálneho posuvu).
- NEOVERENÉ: vibrácie len na skutočnom telefóne, hranie hier celé dokola, panel rodiča s prepínačom vibrácií (PIN), vizuálne blikanie len cez chybové hlásenia, nie očami.
- Pozor: prehliadač v paneli držal starý cache (svet3-v17), pred skúškou zmazať service worker a `caches`.

## 4.3 Vynechané dni na precvičenie (vetva `claude/peaceful-germain-9a639d`, nenasadené, nepushnuté, čaká na „nasaď 4.3“)
- Jeden príznak `precvic` na aktivite (`st.flow`, `st.auto`, `st.ang`, `st.misia`) a objekt `Precvic` v `appka.html` (pri `denCislo`): `je`, `teraz()`, `stitok()` („Len na precvičenie“, `.chip.tmavy`), `prazdne()`, `poznamka()`. Body idú cez `pripisBody(n)`, ktoré pri precvičovaní nič nepripíše. Nastavuje ho `Tyzden.otvor(iso)` (`tyzden.js`): minulý deň, ktorého téma nie je v `st.done`. Dnešok a už hotová téma sa správajú ako doteraz (opakovanie s menej bodmi).
- Precvičovanie nemení `st.body`, `st.done`, `st.kedy`, `st.dni` (séria, strom, hnitie), odznaky ani odmeny, ani oslavu stromu, ani konfety výsledku. `dokonci(f)` a `dokonciAuto` skončia hneď s prázdnym výsledkom. Auto (do auta) dedí príznak z témy, nepokračuje automaticky ďalšou témou.
- Obrazovky: štítok a veta „Len na precvičenie: nedostaneš hviezdičky…“ v úvode témy, záver „Dobre si si to zopakoval“ (téma, auto, angličtina); Haptika pri správnej odpovedi ostáva len ‚spravne‘, nie ‚hotovo‘.
- Angličtina zo zmeškaného dňa: v Prehľade týždňa pod zmeškaným dňom bez angličtiny tlačidlo „Angličtina z D. M.: len na precvičenie“ (`data-tp-ang`, `Ang.klik({angPrec})`, otázky podľa dňa cez `Ang.nova(…, den, true)`). Nezapíše sa do `Ang.data()`.
- Misie: z minulého dňa sa neotvárajú; `Misie.dokonci` už rešpektuje aj `precvic` (spolu s `nahliad`). Hry a kvízy sa podľa dňa neotvárajú, preto sa nemenili (žiadne body za hry).
- Verzia: `VERZIA_APPKY` 57 / `4.3`, `NOVINKY` v:57, cache `svet3-v20`. Test: nový blok „PRECVICOVANIE“ v `test.js` (tému, auto, angličtinu, pripisBody, dnešok, Oslava.treba). `zdroj\spusti.cmd test` OK (trvá ~6 min), build OK.
- Pri zlúčení s 4.2 (`claude/busy-varahamihira-cd48c6`) skontrolovať: číslo verzie a `NOVINKY` (4.2 asi tiež zvyšuje, treba prečíslovať), cache `sw.js`; `startTema(id, precvic)` (nový druhý parameter) a `dokonci(f)`/`koniec` krok v `krok()` ak 4.2 mení záver témy; `Ang.nova` má nové parametre `den`, `precvic`; ak 4.2 pridáva nové miesta, kde sa pripisujú body alebo zapisuje séria/strom, musia ísť cez `pripisBody` a pri `Precvic.teraz()` sa vynechať. Nová hra Strom v lístí sa nemá odmieňať pri precvičovaní, ak by sa dala otvoriť zo dňa.
- Overené na lokálnom serveri (statický, port 5051; emulátor 5050 bol obsadený iným procesom, preto auth/firestore nepoužité a stav nastavený cez konzolu): 360 px a tablet, ťuknutie na minulý deň, celá téma, záver bez konfet a bez zmeny stavu, Prehľad s tlačidlom angličtiny, angličtina do konca bez zápisu.
- NEOVERENÉ: skutočný účet (prihlásenie, cloud), auto režim hlasom očami, telefón, tmavé pozadia, séria rýchlych snímok pri blikaní (len očami nie, bez merania `Render.pocet`).

## 4.2 (session „busy-varahamihira“, vetva `claude/busy-varahamihira-cd48c6`, nenasadené, nepushnuté, čaká na „nasaď“)
- **Hra:** „Čo bude ďalej?“ (`rad`, `KV_HRY.rad`) zmazaná, namiesto nej **Ťukaj krtkov** (id `krtko`, cena 500, obe vekové skupiny): 9 dier, 30 s, krtko +1, zlatý +3, bez trestov; starší ich majú rýchlejšie a občas dvaja naraz. Vlastné kresby `KRT_OBR`, `KRT_ZLATY`, `OBR_HRY.krtko`; vibrácie cez `Haptika` (`tuk`, `hviezdicka`). Kód `Hra.krtkoStart/krtkoVysun/krt`, CSS „ťukaj krtkov“.
- **Týždeň:** karta Tento týždeň už nie je na Domove. V hornej lište je tlačidlo-stromček `#tyz-strom` (`TyzStrom`, pred `Okruh`): tmavý a spiaci (`.spi`, „z“), kým dnešná téma nie je hotová; farebný s plodmi, iskrami a zelenou bodkovanou obrúčkou (`.hotovo`), keď je hotová. Len na Domove (v angličtine je lišta skrytá, dlhé meno je orezané, 360 px overené). Ťuknutie otvorí okno `.tyzs-okno`: karta `kartaTyzden()` vyrastie zo stromčeka (`--dx/--dy`, `tyzsIn`), obsahuje dni, Okruh, Prehľad týždňa, sériu a strom múdrosti; ťuknutie na deň okno zavrie a otvorí tému. Sprievodca (`SPR_KROKY`, `SPR_RODIC`, `SPR_NOVE`) ukazuje na `#tyz-strom`.
- **Po téme:** `.win-krat`: menšia sovička a hviezdy, jedno hlavné tlačidlo (kým misia čaká: karta misie s „Pokračovať misiou!“, inak „Ďalšia téma“) a „Späť domov“. Odmeny sú v rozbaľovacom riadku `.win-odm` (otvorený len pri jednej), misia po splnení, Pochváliť sa a súvisiace témy v riadku „Viac“. Výška obrazovky na 360 px ~1,5 obrazovky.
- `VERZIA_APPKY` 57 / `4.2`, NOVINKY v:57, cache `svet3-v20`. `test.js`: bloky `KRTKO_42`, `KONIEC_TEMY_42`, upravené testy domova, sprievodcu a nových hier.
- Overené: `node zdroj/test.js` vypíše OK (proces potom visí aj na pôvodnej 4.1, preto spúšťať s `timeout`), build OK, prehliadač (vlastný statický server na 5051 + bežiace auth/firestore emulátory): 360 px a tablet, tmavý aj farebný stromček, okno týždňa, dlhé meno, hra Ťukaj krtkov aj výsledok, obrazovka po téme.
- NEOVERENÉ: vibrácie a plynulosť animácií na skutočnom telefóne, sprievodca očami (nové ciele), hra v hĺbke (dlhé hranie), update z 4.1 cez starý service worker.

## 4.2.1 doladenie (tá istá vetva, commit po 4.2)
- Stromček v lište väčší (54 px, žiarivý keď je hotovo). Meno v hlavičke sa nikdy neorezáva (zalamuje sa aj na 3 riadky, podnadpis „Svet za 3 minúty“ skrytý). Tlačidlo zvuku je na Domove skryté (inde ostalo).
- Ťažšie hry pre 9–12: Zoraď čísla 5–6 čísel do 999, Poskladaj slovo len dlhšie slová (6+ písmen), Ťukaj krtkov oveľa rýchlejší (2–3 naraz, kratší čas, menej zlatých). Cache `svet3-v21`, názov verzie 4.2.1.

## 4.3 + 4.2.1 zlúčené (verzia 58 / 4.3, cache svet3-v22)
- Zlúčená vetva 4.2 (`claude/busy-varahamihira-cd48c6`) do 4.3. Konflikty len vo verzii, NOVINKY (4.2 ostáva v:57, 4.3 je v:58), `sw.js`, `ODOVZDANIE.md`; `index.html` znova zostavený.

## 4.4 Strom po téme dňa (verzia 59 / 4.4, cache svet3-v23; vetva `claude/hopeful-kirch-4078e9`, nenasadené, nepushnuté, čaká na „nasaď 4.4“)
- Animácia stromu je jediná: `Oslava` (veľká oslava pred záverom témy, volaná v `data-dalej` pri kroku `koniec`, výsledok a karta misie sa ukážu až po „Pokračovať“). Okno stromu (`Strom.ukaz`) a stromček v lište (`TyzStrom`) sa animujú len po ťuknutí dieťaťa, nie pri odmenách.
- Zmena: `Oslava.treba(f)` platí len pre `typ === 'tema'`, `f.id === temaDna().id`, nie precvičovanie, aspoň jedna správna odpoveď a ešte neukázané dnes (príznak `oslava-<dieťa>`). Predtým sa ukázala aj po kvíze alebo inej téme a po kvíze pred témou dňa sa už nikdy neukázala.
- Test: blok `STROM_44` v `test.js` (téma dňa áno; kvíz, iná téma, precvičovanie, samé zlé odpovede nie; po kvíze dnes ešte áno; druhýkrát nie). `zdroj\spusti.cmd test` OK, build OK.
- NEOVERENÉ: emulátor (worktree nemá `node_modules`, preto nespustený), poradie téma → strom → misia očami, 360 px a tablet, plynulosť. Okrajový prípad: ak dieťa najprv dohrá kvíz, strom o stupeň vyrastie potichu už tam a oslava po téme dňa to ukáže len ako novú sériu.

### 4.4 rozšírenie (tá istá vetva a verzia 59 / 4.4)
- Okno stromu: `Strom.ukaz()` zavrie všetky `.okruh-okno` (pás týždňa `.tyzs-okno`, Prehľad týždňa, okruh), aby sa neprekrývali.
- Pás stromu na Domove (`Pripomienka.html()`, `.strom-pas`, hneď nad „Dnes“): vždy ukáže stav stromu (Strom rastie / Strom schne) a stupeň; ťuknutím sa otvorí strom. Keď je čo povedať, v ňom je aj pripomienka s krížikom: „Tvoja séria N dní padne, ak dnes nezahráš“ (séria > 0), „Strom schne…“ (hnitie), „Strom začne schnúť, ak dnes nezahráš“ (pri 2 vynechaných dňoch a zapnutom vädnutí), inak „Dnes ešte nebola žiadna lekcia“ (len ak dieťa už niekedy hralo). Nie pri precvičovaní, nie keď je dnešok alebo téma dňa hotová. Zavretie sa pamätá na deň (`pripomienka-<dieťa>` cez `S`), tlačidlo `data-prip-zavri`.
- Ikona `stromIkona('rastie'|'schne')`; stromček v lište je väčší (58 px, 52 px na 360) a pri vädnutí žltý s padajúcim listom (`.tyz-strom.schne`).
- Test: blok `PRIPOMIENKA_44`. Overené na statickom serveri (port 5052, emulátor mal obsadené porty iná session): 360 px a tablet bez horizontálneho posuvu, okno týždňa sa pri strome zavrie, schnutie, zavretie pripomienky, hotový deň bez pripomienky.
- NEOVERENÉ: celý emulátor s účtom, poradie téma → strom → misia na živej téme, očami animácie (kývanie, padajúci list), tmavé pozadia.
- Oprava po pokyne vlastníka: stromček v lište je polkruh (pílulka, `.tyz-strom` min. 84 px, 76 px na 360) s ikonou stromu a počtom dní série `.ts-pocet` (hodnota `seria()`); stav hotovo/spí/schne ostáva farbou. Veľký pás stromu na Domove sa ukazuje len keď je pripomienka (inak `Pripomienka.html()` vráti prázdno). Overené na 360 px s dlhým menom (bez posuvu).
- Typografia (4.4): pozdrav v hlavičke je dva riadky („Ahoj,“ a pod ním meno). Príčina rozdeleného mena: písmená boli samostatné `inline-block`, medzi ktorými sa dá zalomiť; teraz je každé slovo v `.pz-s` (nedeliteľné) a `fitPozdrav()` meno zmenší (min. 12 px), pri viacerých slovách zalomí len medzi slovami. Globálne: `overflow-wrap: anywhere` → `break-word` pri nadpisoch, tlačidlách, štítkoch; `text-wrap: balance` pri nadpisoch/tlačidlách, `pretty` pri odsekoch. Test `meno` upravený (akceptuje break-word). Overené 360 px (Alex, Maximiliánovič, štyri mená v jednom). NEOVERENÉ: tablet po tejto zmene, všetky obrazovky očami (len kontrola posuvu v Domov/Hry/Priatelia/Odznaky).

## 4.5 Nová hra „Čo je iné?“ (verzia 60 / 4.5, cache svet3-v24; vetva `claude/amazing-carson-adaf15`, vychádza zo 4.4, NASADENÉ 7. 11. 2026 na svet-za-3-minuty.web.app, nepushnuté)
- Hra `ine` (`HRY`, cena 600, obe vekové skupiny, `KV_HRY.ine`): 6 kôl, 4 obrázky s menovkou, tri patria k sebe, ťukne sa na iný. Po správnej odpovedi sa pod voľbami ukáže vysvetľujúca veta (`.kv-vysv`, miesto je rezervované, nič neskáče); pauza 2,4 s (3,2 s pre starších). Zlé ťuknutie len zčervená, bod za kolo sa stratí. Haptika pri správnom kole je teraz pre všetky `KV_HRY`.
- Dáta a kresby v `obrazky.js` (na konci): `INE_OBR` (116 vyfarbených kresieb 48 × 48, kľúč = slovo na menovke), `INE_SADY` (49 sád: 22 `m` pre menších s jasnými rozdielmi, 27 `s` pre starších s jemnejšími kategóriami: cicavec/vták/ryba, ovocie/zelenina, planéta/hviezda/Mesiac, nástroj/hudobný nástroj, rastlina/živočích/huba, hmyz/pavúk, plazy/žaba, ihličnaté/listnaté…). Nová sada = riadok v `INE_SADY` (+ kresba v `INE_OBR`, ak chýba).
- Sady sa miešajú, pozície premiešané, posledné použité sady si appka pamätá (`ine-bolo-m|s` cez `S`), takže sa neopakujú, kým sú nové. Režim precvičovania sa hier netýka (hry nedávajú body ani hviezdičky).
- Test: blok `INE_45` v `test.js` (aspoň 40 sád, 4 rôzne voľby, 1 správna, bez duplicít, všetky kresby existujú a sú vyfarbené, výber podľa veku, bez opakovania v hre, zlá a správna odpoveď, vysvetlenie). Upravený test `NOVE_HRY_41` (zoznam hier podľa veku). `test` OK, build OK.
- Overené: kontaktný list všetkých kresieb (Edge headless), hra pre mladšie aj starších s chybnou aj správnou odpoveďou (snímka, okno 500 px). Niektoré kresby som po prvom pohľade prekreslil (jašterica, škorpión, ťava, sandál).
- NEOVERENÉ: emulátor a skutočný účet (worktree nemá `node_modules`, vstavaný prehliadač sa nedal otvoriť), 360 px a tablet očami v reálnom prehliadači, telefón (vibrácie, plynulosť), dostupnosť pre čítačky. Sandál a škorpión prekreslené po pokyne vlastníka.

### 4.5.1 prekreslené obrázky (verzia 61 / 4.5.1, cache svet3-v25; tá istá vetva, nenasadené, čaká na „nasaď 4.5.1“)
- Prekreslené: sandál (žabka zhora), lopta (farebná plážová), nôž, skrutkovač, jedľa (odlíšená od smreka), tuleň, orol (biela hlava, hákovitý zobák), husle, gitara, uhorka, škorpión. Ostatné skontrolované na kontaktnom liste v 80 px, všetky vyfarbené.
- NEOVERENÉ: reálne 360 px na telefóne.

## 4.6 Živšia séria a strom (verzia 61 / 4.6, cache svet3-v25; vetva `claude/pensive-booth-0a5ab8`, vychádza zo 4.5, NASADENÉ 8. 11. 2026 na svet-za-3-minuty.web.app (len hosting), nepushnuté)
- Zmena len v `Oslava.ukaz` (oslava po dnešnej téme dňa, pravidlá 4.4 nezmenené: raz za deň, nie precvičovanie): číslo série ide zo starej hodnoty na novú (4 → 5) s poskočením a iskrami, okolo pilulky žiara (`.zap`), strom zažiari (`.zari`), sovička dvakrát poskočí (`.skace`), nový riadok „Učíš sa už N dní“ sa tiež zvýši (`#os-dni`), haptika `Haptika.hraj('hviezdicka')`. Nová funkcia `planSerie(s, pocetDni)`.
- Séria prerušená a začína od 1 (`pocetDni > 1`): pokojná verzia, číslo je hneď 1, bez zvýšenia, ohňostroja a húkania, veta „Nevadí, začíname odznova“. S prefers-reduced-motion sa čísla nastavia hneď (CSS animácie sú vypnuté globálne).
- Ostatné miesta (Domov, stromček v lište, Prehľad týždňa, profil) čítajú `seria()` a nemenili sa, takže sedia s uloženou hodnotou.
- Test: blok `SERIA_46` v `test.js`. `node zdroj/test.js` OK, build OK (`spusti.cmd` v session visel, preto priamo cez node).
- Overené v prehliadači len logika (4/4 → 5/5, žiara a trieda stromu sa nastavia). NEOVERENÉ: vzhľad očami (snímka bola zlá, dialóg bol za prihlasovacou stránkou), emulátor s účtom, 360 px a tablet, telefón (vibrácie, plynulosť), pokojná verzia očami.
- 4.6 doladenie po pokyne vlastníka (Duolingo štýl, cache svet3-v26): nový zvuk `seria` (nábeh, úder, stúpajúca fanfára, trblietky), číslo série sa prevaľuje (staré odíde nahor, nové vletí zospodu s odskokom, `.os-roll`), pilulka sa na chvíľu zväčší, plameň vzplanie, zlatý záblesk `.os-blesk`, otras obsahu. Overené v prehliadači (číslo 4 → 5, snímka). NEOVERENÉ: zvuk sluchom, telefón. Zatiaľ nenasadené.
- 4.6 doladenie 2: hrdinský plameň (112 px) s veľkým číslom 4.2rem, nový originálny zvuk `seria` (nábeh, bubny, úder, trúbková fanfára G dur, zvončeky; vlastná syntéza, nie nahrávka Duolinga). Nenasadené.
- 4.6 doladenie 3: ožitie stromu (len keď bol strom pred dnešnou témou vädnúci, `ozil`): najprv vyschnutý strom (`.vyschnuty`), vietor (strom sa kýva, 3 pruhy, 24 listov v špirále do koruny), po 2,6 s sa vloží živý strom, cink a iskry; text oslavy sa posúva o `W`. S prefers-reduced-motion sa preskočí. Overené len snímkou zmrazených animácií. Nenasadené.

## 4.5 Admin pohľad pre vlastníka (vetva `claude/nervous-maxwell-53fcdb`, na základe 4.4, nenasadené, nepushnuté, čaká na „nasaď“)
- **Stránka** `admin.html` (ide na web, ale sama o sebe neukáže nič): prihlásenie cez Google, potom súhrny: rodiny, nové za 7 dní, aktívne dnes a za 7 dní, graf 14 dní, priemer tém na dieťa, vek detí, verzie appky, rozdelenie podľa počtu hotových tém, najčastejšie a najmenej dokončené témy, obľúbené témy, hry, angličtina, priatelia. Tému berie z `temy.js`. `noindex`.
- **Dáta:** appka (`zapisStat()` v `appka.html`, volá sa z `ulozAktivne` a pri uložení dieťaťa) zapisuje do `statistiky/{uid}` jeden anonymný dokument na rodinu: dátumy, počty, id hotových tém, id hier, verzia. Nikdy meno, e-mail, avatar ani obsah. Zápis len pri zmene (odtlačok), chyby sa ticho ignorujú.
- **Pravidlá:** `statistiky/{uid}`: zapisuje len majiteľ uid a len povolené polia (`platnaStat`), nikto okrem vlastníka nečíta (ani rodina sama). Vlastník = `jeVlastnik()`: Google prihlásenie + overený e-mail `kudela.alexo@gmail.com` (e-mail nie je tajomstvo, v repozitári nie je heslo ani kľúč; účet s heslom a rovnakým e-mailom neprejde). Vlastník nezíska prístup k ničomu inému (deti, rodič, profily, správy zostávajú zatvorené, otestované).
- Test pravidiel `zdroj\spusti.cmd test:rules`: 109 z 109 (nových 23). Pozor: ak beží iný emulátor na 8180, test spadne na „port taken“; ja som ho spustil s dočasnou konfiguráciou na 8190.
- Verzia 60 / `4.5`, NOVINKY v:60 (krátka veta o anonymných počtoch), cache `svet3-v24`.
- Kompromisy: bez Cloud Functions sa nedá agregovať na serveri, preto vlastník v prehliadači sčíta dokumenty (pri tisíckach rodín bude treba počítadlá). Hry, angličtina a priatelia sa zbierajú za zariadenie. Rodiny sa v prehľade objavia, až keď po aktualizácii otvoria appku. Po zmazaní všetkých detí ostane starý súhrn. Aktívne dni majú najviac 60 dní.
- Overené: pravidlá, admin na emulátore na 8190/9299 (vlastník vidí súhrny, cudzí Google účet „nemá prístup“, 375 px bez posuvu, tmavý režim). NEOVERENÉ: skutočné Google prihlásenie v admin.html (v paneli sa okno nedá otvoriť, použitý falošný token emulátora), zápis `zapisStat` z živej appky, nasadené pravidlá. Pred prvým použitím treba `deploy` (pravidlá aj appka) a dieťa musí aspoň raz uložiť pokrok.

### 4.5 doplnok: e-maily, blokovanie, zárobky, vzhľad
- Štatistický dokument má navyše `email` rodiča (appka ho zapisuje z prihlásenia; mená detí tam stále nie sú). Novinka v:60 to otvorene hovorí.
- Blokovanie: vlastník zapíše `blokovani/{uid}` (tlačidlo pri účte v `admin.html`, odblokovanie ho zmaže). Pravidlá `nieJeBlok()`/`smiePisat()`: zablokovaný účet nezapíše deti, profil rodiča, pokrok, štatistiky, profil priateľov, žiadosti, kódy ani správy; svoje dáta ešte číta a maže. Appku v telefóne to nevypne (len zákaz zápisu do databázy). Vlastný účet sa zablokovať nedá (tlačidlo je vypnuté).
- Karta „Zárobky“ je zatiaľ prázdna (0 €); dáta pribudnú, keď budú zdroj príjmov.
- Vzhľad `admin.html` v štýle appky (Baloo 2/Nunito, tmavý okraj, plastické tiene).
- Opravené pri skúške: čítanie `blokovani` najprv padalo (podmienka na zápis sa vyhodnotila aj pri čítaní), teraz je rozdelené. `test:rules` 121 z 121.

## 4.6 A – nový obsah: 69 tém (vetva `claude/strange-sinoussi-a04b43`, vychádza zo 4.5, nenasadené, nepushnuté, verzia NEZVÝŠENÁ)
- Témy 151 → 220. Pridané na koniec `T` v `temy.js` (blok `// ===== Nové témy 4.6 =====`), obrázky na konci `PROSTR`/`ART` v `obrazky.js` (blok `// ===== Nové témy 4.6 =====`, skladajú sa z existujúcich `P`, `K`, `kid` a pár vlastných kresieb).
- Po 3 témy v 23 oblastiach (angličtina nie je, rieši ju iná session): história (muzeum, mesta, rodokmen), politika (symboly, prava, referendum), ekonomika (cena, reklama, urok), život (posta, kniznica, sviatky), technika (wifi, fotoaparat, tlaciaren3d), veda (atom, skupenstva, svetlo), príroda (burka, sopka, fotosynteza), telo (potenie, skytavka, odtlacky), geografia (pust, rieky, ostrovy), psychológia (ucenie, trpezlivost, fantazia), kultúra (vianoce, velkanoc, film), zvieratká (zvspanok, zvjedlo, zvdomov), farby a tvary (trojuholniky, zrkadlo, teplefarby), doma (upratovanie, narodeniny, pecenie), čas a počasie (vietor, vcera, mraky), bezpečne (prechod, cislo112, helma), vesmír (komety, zatmenie, saturn), vynálezy (telefon, papirvyn, okuliare), planéta (ladovce, utesy, recyklacia), dejiny (cinskymur, mayovia, samuraji), biológia (opelenie, retazec, huby), doprava (metro, elektricka, mosty), digitálny svet (email, cloud, vyhladavac).
- Štruktúra podľa vekovej skupiny oblasti: bežné oblasti 3 otázky (3 odpovede + `h`) a 2 ťažké (`v: 's'`, 4 odpovede); oblasti `mladsi` 3 otázky po 3 odpovede; oblasti `starsi` 4 otázky po 4 odpovede. Emoji v odpovediach len tie, ktoré majú súbor v `e/` (ostatné chýbali, preto sú odpovede bez emoji).
- Do okruhu týždňa (`Tyzden`) sa zaraďujú samy podľa oblasti (`SKUPINY.kat`), nič sa nemenilo.
- Test: v `test.js` pri slučke tém je nový blok (vyplnené `t`, `m`, nové aj `s`, `p`, `o`; tvar `id`; bez „pre väčšie deti“; unikátne odpovede; obrázok má aspoň 6 vyfarbených výplní a nie je prázdny; aspoň 211 tém). Celý test trvá s 220 témami niekoľko minút (spúšťať na pozadí).
- Verzia sa nemenila (`VERZIA_APPKY`/`VERZIA_NAZOV`), `NOVINKY` sa nedopisovali a `index.html` sa necommitoval, aby nebol konflikt s inými obsahovými vetvami. Pri zlúčení: nastaviť verziu, doplniť riadok do `NOVINKY` (návrh: „Viac ako 60 nových tém: napríklad múzeá, sopky, električky, rodokmeň, e-mail. Pozri v Témach.“), `zdroj\spusti.cmd build`.
- NEOVERENÉ: celý emulátor s účtom a živé otvorenie nových tém v appke (obrázky som skontroloval na kontaktnom liste vo vstavanom prehliadači, fakty a text som čítal len ja, bez druhého pohľadu).

## Obsah B: nové misie a kvízy (vetva `claude/exciting-boyd-82217f`, vychádza zo 4.5, verzia sa NEMENÍ, nenasadené, nepushnuté)
- `misie.js`: +105 misií (spolu 231), po 7 v každej z 15 buniek (typ × náročnosť), id `d26…d46`, `k26…k46`, `p27…p47`, `c26…c46`, `v26…v46`. Štruktúra nezmenená; správna odpoveď (detektív, čo ak) a lož (pravdy) sú rozdelené cyklicky medzi pozície. Detektívky sú logické úlohy s jednoznačným riešením (overené ručne). Výber misie dňa sa nezmenil (typ podľa dňa mod 5, v rámci typu a úrovne sa točí zoznam), takže väčší zoznam sa prejaví sám.
- Nový súbor `kvizy.js`: `KVIZ_SADY` = 24 sád po 7 otázok (168). u=1 rýchly kvíz (3 odpovede), u=2 ťažký kvíz (4 odpovede, `v: 's'`), u=3 výzva (4 odpovede). Prvá odpoveď je správna, appka mieša sama. `tid` = existujúca téma (musí byť viditeľná pre vek dieťaťa). Zapojenie: `startKviz` v `appka.html` pridáva otázky zo sád (pomocná `navyse`), skript je v `appka.html`, `zostav.js` (číslo verzie), `sw.js` (JADRO) a `test.js`. `temy.js` sa nemenil. Pri zlučovaní: ak iná session mení `startKviz`, spojiť ručne (zmena je jedno miesto).
- NOVINKY: riadok `v: 61` (4.6) pridaný, `VERZIA_APPKY` ostáva 60: finálnu verziu nastaví zlučovacia session.
- Test: blok `OBSAH_B_TEST` (aspoň 100 nových misií, každá bunka aspoň 6, polia, jednoznačnosť odpovede, rozdelenie pozícií, 20+ sád a 150+ otázok, unikátne id, počet odpovedí, nové otázky sa naozaj objavia v rýchlom, ťažkom kvíze a výzve). Veta o hlase: nové otázky idú aj do zoznamu viet pre nahrávky (`vety.json`), nahrávky pre nové vety treba vygenerovať zvlášť.
- NEOVERENÉ: emulátor očami, vzhľad odpovedí bez emoji v rýchlom kvíze (odpovede majú prázdne emoji ako výzva), nahrávky hlasu pre nové vety.

## Obsah C: rozšírená angličtina (vetva `claude/exciting-wiles-e40804`, vychádza zo 4.5, verziu nemením, nenasadené, nepushnuté)
- `anglictina.js`: slov 343 → 778 (+435), viet 106 → 325 (+219), skupín 14 → 24 (nové: `ovocie`, `doprava`, `povolania`, `hudba`, `divoke`, `vesmir`, `veci`, `opacne`, `otazky`, `predlozky`; plus doplnené všetky pôvodné). Obtiažnosť 1/2 vyvážená, každá skupina má aspoň 4 ľahké slová a 5 viet. Skupiny sa v zozname kvízov objavia samy (ikona je zatiaľ všeobecná, `Ang.ikSkup` v appke pozná len pôvodné skupiny).
- 13 nových lekcií (`en-…`, 8 pre menších, 2 pre všetkých, 3 pre starších) sú na konci `anglictina.js` (`T.push`), aby sa nemenil `temy.js`; ich vlastné vyfarbené kresby sú tam tiež (`Object.assign(ART, …)`). Obrazok ma len lekcia, slovíčka v kvízoch sa kreslia bez obrázka (štruktúra to nemá), preto nové kľúče v `obrazky.js` nevznikli.
- Test: blok ANGLICTINA v `test.js` rozšírený (objem, unikátne slová a preklady, veta patrí k slovu v skupine, denný kvízik vyberá aj z nových skupín, pozície správnych odpovedí aspoň 25 % na každú, lekcie a neprázdne obrázky). `test` OK, `build` OK. NOVINKY: jeden riadok pri v:60 (zlučovacia session nech prečísluje).
- Overené: kresby 13 lekcií na kontaktnom liste v prehliadači. NEOVERENÉ: prihlásený účet/emulátor (node_modules chýba), kvíz ťukaním očami, nová lekcia v appke očami, výslovnosť (písaná po slovensky) treba prečítať človekom. `node zdroj/test.js` po výpise OK nekončí sám (visí, nie je to nová chyba), treba ho po OK ukončiť.

## 4.7 Zlúčenie vetiev (verzia 63 / 4.7, cache svet3-v26; vetva `claude/beautiful-montalcini-96ef1b`, zlúčené do main, NENASADENÉ)
- Zlúčené v poradí: 4.4 (hopeful-kirch), 4.5/4.5.1 (amazing-carson), 4.6 (pensive-booth), admin + súhrny (nervous-maxwell), obsah (strange-sinoussi 69 tém, exciting-boyd misie + kvízy `kvizy.js`, exciting-wiles angličtina). Vetva „Opravy z auditu 4.5“ neexistuje (len poznámky bugy-45.md), nezlúčené. Oprava prihlasovania nezlúčená.
- Konflikty: verzie/NOVINKY/sw.js/ODOVZDANIE (ponechané všetky záznamy, jedna nová novinka v:63), index.html vždy znova zostavený. Test `prazdne pole` upravený (téma angličtiny nemá `s`).
- Počty sedia: 220 tém (+13 angličtina = 233 v teste), 231 misií, 24 kvízových sád, 778 slov, 325 viet. `test` OK, pravidlá 121/121 (na vlastnom emulátore na porte 8290, lebo 5050/8180/9199 drží emulátor z hlavného priečinka, nezastavený).
- NEOVERENÉ: skúška v prehliadači (vstavaný prehliadač odmietol 127.0.0.1:5061), Domov, sprievodca, animácie, hra Čo je iné?, admin.html, 360 px/tablet, telefón. Preto NENASADENÉ.

## 4.8 Mesačný režim (verzia 62 / 4.8, cache svet3-v26; vetva `claude/quizzical-sinoussi-995b8f`, vychádza zo 4.6, NENASADENÉ, nepushnuté)
- Tmavý režim „Mesačný režim“: atribút `data-rezim="mesacny"` na `<html>`; voľba Svetlý / Mesačný / Podľa telefónu je v zariadení (`svet3:rezim`), neplatná hodnota = svetlý. Objekt `Rezim` v `appka.html` (hneď pred `esc`), karta `Rezim.karta()` v profile Ja nad Pozadím. Skript v hlavičke (`zostav.js`) nastaví režim ešte pred vykreslením; `theme-color` a farba stavového riadka sa prepínajú. Pozadie z profilu sa v noci ignoruje (`Pozadie.pouzi` zmaže inline `--fon`/`--b1..4`).
- CSS: pevné farby v CSS nahradené premennými `--line` (obrysy), `--shc` (tieň), `--dk` (stála tmavá na žltých a farebných plochách), `--t-yel/--t-grn/--t-blu`, `--off`, `--glass`, `--grad-warm` a `--p-XXXXXX` (tmavé verzie pastelových pozadí, s pôvodným hex ako záložnou hodnotou). Blok mesačného režimu je na konci `<style>`. Hviezdy (`.hviezdy`) a mesiac (`.luna`) sú v `.blobs`; selektory `.blobs > i`.
- Kreslené obrázky tém majú svetlé pozadie a ostávajú svetlé v rámčeku (obrys je svetlý).
- Test: blok `REZIM` v `test.js` (uloženie, načítanie, neplatná hodnota, karta v profile) a kontrola v hornej časti `test.js` (každá farebná premenná a každá `--p-` je aj v mesačnom režime, kontrast textu 4,5:1).
- Overené v prehliadači (375 px): prihlásenie, Domov, Témy, Hry, pexeso, Ja s prepínačom, téma s kvízom (správna ✓ a nesprávna ✗), Odznaky, Angličtina, Misia. Opravené po prvom pohľade: žltý text na žltom (nálepky, štítky Nové, karty Ja), angličtina, červené nadpisy odpovedí.
- NEOVERENÉ: emulátor s účtom (worktree nemá `node_modules`), tablet, Týždeň a Prehľad týždňa, strom múdrosti, Čo je iné?, režim do auta, okná (Čo je nové, sprievodca), plynulosť na telefóne, výsledok `spusti.cmd test` (visel, nevidel som ho; build prebehol). Možno ostali ďalšie pevné farby v JS (SVG v kartách, `style="--c:#..."`).

## 4.8 Zlúčenie a vydanie (verzia 64 / 4.8, cache svet3-v27; vetva `claude/youthful-chandrasekhar-11d227`, main)
- Zlúčené do 4.7: `quizzical-sinoussi-995b8f` (Mesačný režim; konflikty verzia, NOVINKY, sw.js, test.js, ODOVZDANIE vyriešené tak, že ostali obe zmeny, `index.html` znova zostavený), `epic-wright-144746` (oprava 23 tém, bez konfliktu).
- Z druhej alternatívy opráv (`elated-solomon-3e2962`) prevzaté len 4 kresby, ktoré boli jasne lepšie: `cinskymur`, `zrkadlo`, `ladovce`, `cloud`. Texty a kvízy z nej NEprevzaté (epic-wright má presnejšie vety; elated mal napr. „Čo je meniny?“, „pršia mraky“, „sonda pristála“ chybne). `samuraji` a `symboly` ostali z epic-wright.
- `pensive-booth` po 3d91b1d: ožitie stromu (012b908) a plameň (87c8687) boli už v main cez 4.7, nič ďalšie netreba.
- Test `node zdroj/test.js`: OK 233 tém. `test:rules` nespúšťaný (firestore.rules sa v tejto práci nemenilo oproti 4.7).
- Skúška v prehliadači (statický server na 127.0.0.1:5099 + bežiaci emulátor auth/firestore): bez chýb okrem známych (chýba `a/zoznam.json` s hlasom a registrácia service workera v paneli), 360 px bez posuvu, dlhé meno sa skráti, sprievodca, Týždeň a Prehľad týždňa, Mesačný režim (čitateľné), téma dňa a misia až do konca, 6 obrázkov tém. NEOVERENÉ: animácia série a ožitie stromu očami, Čo je iné?, denný kvízik angličtiny, tablet, telefón, iPhone.
- Nasadené na pokyn vlastníka v tejto session („už to nasaď, otestujem si to sám“).

## 4.8.1 Dokončenie nasadenia (verzia 65 / 4.8.1, cache svet3-v28; vetva `claude/strange-kilby-7d4dbb`)
- Príčina: nasadenie 4.8 neobsahovalo tri commity z `pensive-booth-0a5ab8` (3d91b1d, 87c8687, 012b908: prevaľovanie čísla série, hrdinský plameň, fanfára, ožitie vyschnutého stromu). Poznámka vyššie „už v main cez 4.7“ bola mylná. Teraz zlúčené (konflikty len ODOVZDANIE a sw.js), animácie používajú `var(--ink)` a v Mesačnom režime sú čitateľné.
- Zámerne vynechané: `elated-solomon-3e2962` 653f512 (druhá alternatíva opráv tém, 4 kresby už prevzaté v 4.8).
- Inventúra vetiev `claude/*` voči origin/main: chýbali len 3 commity z `pensive-booth-0a5ab8` (teraz zlúčené) a 653f512 z `elated-solomon` (zámerne vynechané). Počty: 233 tém (test OK), 231 misií, admin.html, Haptika, Čo je iné?, Týždeň, sprievodca sú v kóde. Opravy prihlasovania a auditu 4.5 neboli schválené, nezlúčené.
- Skúška v prehliadači (vlastný emulátor na 8190/9299, statický server s prepísanými portmi; starý emulátor z hlavného priečinka bežal od 7. 11. a Firestore nereagoval, zastaviť sa mi ho nepodarilo): téma → oslava (číslo 0 → 1 sa prevalí, hrdinský plameň) → misia; raz za deň (opakovanie neukáže oslavu); ožitie vyschnutého stromu (vyschnutý strom, vietor, 24 listov, ožije, „Strom ožil!“), aj v Mesačnom režime čitateľné. V konzole len známe chyby (a/zoznam.json 404, service worker v paneli). NEOVERENÉ: zvuk sluchom, telefón, plynulosť.

## Bezpečnosť (vetva `claude/bezpecnost-b73e20`, nad 5.1 `7e8a423`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Kontrola celej appky a opravy. Verziu, cache a NOVINKY nezvyšovala (zvýši zlúčenie spolu s ostatnými vetvami).
Overené: `test` (OK 233 tém; pozor, `node zdroj/test.js` po výpise OK sám neskončí, rovnako aj na `main`), `test:rules` 153/153
(9 nových testov „bezpečnosť: …“), `build`, emulátor: nový účet, dieťa, PIN (hash so soľou), Priatelia medzi dvoma účtami
(kód, žiadosť, prijatie, správy), kvíz (hviezdy v cloude), Dedinka, odhlásenie.

**Zmeny pravidiel (`firestore.rules`) na spojenie s inými vetvami:**
- `rozhovory/{rid}/spravy/{sid}` create: `sid.matches('^[A-Za-z0-9]{20}$')` (id ako z addDoc). Predtým sa dalo poslať priateľovi
  správu s vlastným id s HTML, ktoré appka vložila do stránky (XSS). V kóde je navyše `esc(x.id)` v `13-priatelia.js`.
- `kody/{kod}` create: `pid` je text v tvare id a `getAfter(profily/pid).data.kod == kod` aj `rodina == auth.uid`
  (kód vzniká len v dávke s profilom, ktorý ho má; nedajú sa hromadne zaberať kódy).
- `statistiky` (`platnaStat`): `email` je `''` alebo presne e-mail z prihlásenia (`request.auth.token.get('email', '')`),
  predtým mohol ktokoľvek zapísať do prehľadu vlastníka cudzí e-mail.

**Hlavičky a CSP:**
- `firebase.json` hosting `**`: nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, CSP `frame-ancestors 'self'`,
  Permissions-Policy (kamera, mikrofón, poloha… vypnuté), COOP `same-origin-allow-popups` (Google popup ide). `storage.rules` v `ignore`.
  Hosting emulátor hlavičky z firebase.json neposiela, preto ich treba po nasadení pozrieť v prehliadači (Sieť → index.html).
- Plná CSP je v `<meta>` v `index.html`: robí ju `zdroj/zostav.js` a sám vypočíta sha256 všetkých vložených skriptov
  (vložený `<script>` alebo `onerror=` sa nespustí). Preto `emo()` už nemá `onerror` v HTML, nahradilo ho jedno počúvadlo `error`
  v `01-zaklad-stav.js`. Nové externé adresy (iný CDN, písma z Googlu) treba doplniť do zoznamu v `zostav.js`.
  `admin.html` má vlastnú CSP (s 'unsafe-inline', vypisuje len cez textContent).
- `sw.js`: adresy `/__/` (prihlásenie Firebase) sa nikdy neberú z pamäte. VERZIA cache sa nemenila.

**Odhlásenie (`30-cloud-ucet.js`):** počká na uloženie (najviac 5 s), odhlási, zmaže kópiu databázy v prehliadači
(`terminate` + `clearIndexedDbPersistence`) a kľúče `svet3:aktivne`, `dedinka-*`, `soc-caka-*`, potom obnoví stránku.
Bez internetu (neuložené zmeny) nič nemaže, aby sa nestratil pokrok. Počítadlo zlých PIN-ov ostáva.

**`storage.rules`:** nové, všetko zakázané. Appka Storage nepoužíva. Nie je v `firebase.json` ani v deploy (na pláne Spark úložisko nemusí existovať);
ak v konzole Storage existuje, vlastník tieto pravidlá vloží ručne.

**Čo ostáva (nedá sa bez servera, len zapísané):** hviezdy a odznaky si zapisuje appka sama, takže rodič s konzolou si ich vie
upraviť vo svojom účte (horné hranice sú v pravidlách). PIN chráni pred dieťaťom v appke, nie pred niekým s nástrojmi vývojára
na prihlásenom zariadení. Žiadosť o priateľstvo môže poslať ktokoľvek, kto pozná alebo uhádne kód (≈7 mil. možností);
dieťa ju prijíma samo, voľný text ide len keď ho rodič zapne. Návrh pre vlastníka: prijatie nového priateľa až po PIN-e rodiča.
Odporúčania do konzoly (App Check, obmedzenie kľúča) sú v správe pre vlastníka, nič v konzole nemenené.
## Právo a App Store (vetva `claude/pravo-appstore-73ab09`, vychádza z 5.1, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- **Texty:** `sukromie.html`, `podmienky.html` (+ `pravne.css`) v koreni, sú aj verejné stránky aj text v okne v appke.
  Zástupné `[DOPLŇ …]` (prevádzkovateľ, adresa, kontaktný e-mail, dátum) musí doplniť vlastník **pred nasadením** (test na ne upozorní).
  Texty má skontrolovať právnik. Pri podstatnej zmene textov zvýšiť `SUHLAS_VERZIA`.
- **Funkcie** (`kod/10b-rodic-pravne.js`, `kod/33-cloud-pravne.js`, `styly/64-rodic-pravne.css`): zaškrtnutie súhlasu pri vytvorení účtu,
  obrazovka súhlasu raz pre staré účty a Google z „Mám účet“; panel rodiča → Nastavenia: zásady, podmienky, stiahnutie údajov (JSON),
  zmazanie účtu a všetkých údajov (heslo alebo Google); rodičovská brána `Pravne.brana(...)` pred zdieľaním kódu priateľa a každým odkazom von.
- **Nové správanie:** odstránenie dieťaťa aj odobratie priateľa zmaže správy medzi nimi (potvrdzovacie okno to hovorí).
- **App Store:** `zdroj/appstore.md` (v `zdroj/`, aby sa nenasadil a netreba meniť `firebase.json`).
- **Zmeny pravidiel (spojiť s vetvou bezpečnosti), len tri:** 1. `rodiny/{uid}/rodic/{profil}`: popri `profil` aj dokument `suhlas`
  (funkcia `platnySuhlas`: kľúče `verzia`, `upravene`); 2. `rozhovory/{rid}/spravy/{sid}`: `allow delete` rodičovi jedného z dvoch detí;
  3. `rozhovory/{rid}/citane/{pid}`: rovnaké `allow delete`. `storage.rules` ani `firebase.json` sa nemenili.
- **Pri zlúčení:** zvýšiť `VERZIA_APPKY`/`VERZIA_NAZOV` a cache v `sw.js` (v `JADRO` pribudli tri súbory), `build`, `test`, `test:rules`.
  Návrh novinky: „Pre rodiča: zásady ochrany údajov, stiahnutie údajov a zmazanie účtu sú v Nastaveniach.“
  Pravidlá nasadiť spolu s appkou (bez nich zmazanie účtu skončí chybou).
- **Overené:** `test` OK (233 tém), `test:rules` 171/171, emulátor (375 px): registrácia bez súhlasu neprejde, so súhlasom sa zapíše;
  text v okne; brána so zlým a správnym PIN-om; export bez PIN-u; zmazanie so zlým heslom neprejde, so správnym zmaže účet, všetky jeho
  dokumenty aj správy a priateľovi ostanú jeho údaje; obrazovka súhlasu pre starý účet.
- **Neoverené:** zmazanie a súhlas cez Google, uloženie súboru a zdieľanie na iPhone, bez internetu, verejné stránky po nasadení.
- **Obmedzenia a otvorené:** správy s priateľmi odobratými pred touto verziou ostali v databáze bez odkazu (na žiadosť zmazať v konzole);
  neprijaté odoslané žiadosti z iného zariadenia sa upracú až keď si ich príjemca otvorí; záznam v `blokovani` po zmazaní účtu ostáva.
  `statistiky` obsahujú e-mail rodiča (appka ich v novinke 4.5 nazvala anonymnými): na rozhodnutie. Chýba „Nahlásiť“ správu
  a prihlásenie Apple (pozri `zdroj/appstore.md`). E-mail vlastníka je vo verejnom repozitári (`firestore.rules`, `firebase.json`) už z predošlých verzií.
## Dedinka opravy (vetva `claude/dedinka-opravy-589138`, vychádza z 5.1 `7e8a423`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

Hľadanie a oprava chýb Dedinky. Dizajn sa nemenil. Overené na emulátore (nový účet, prechod zo starej verzie, dve deti,
obnovenie stránky, bez internetu, noc, telefón na výšku aj na šírku, počítač). Skutočný telefón neoverený.

- **Opravené:** mierka scény a izby (kód bol omylom za komentárom: široký displej sa nevyplnil, izba pri stavaní mala zlú
  mierku); truhlička mala kód otvárania dvakrát a platil starší (novší vizuál s iskrami bol mŕtvy), dvojité ťuknutie na Hotovo
  preskočilo ďalšiu oslavu; šuflík stavania bol na šírku a po otočení mimo obrazovky (nástup scény nechával `transform`);
  hra nedala hviezdy, kým sa dedinka nenačítala z cloudu; tvar slova hviezda v hláškach; `zdroj/test.js` po dobehnutí skončí
  (predtým visel na 15 s časovači a vyzeral ako zaseknutý: úspech = riadok `TESTY HOTOVE`).
- **Dve čísla hviezd (rozhodol vlastník: hviezdy na míňanie):** hlavička ukazuje mešec dedinky (`hviezdyNaMinanie()`),
  kým sa dedinka nenačíta, všetky hviezdy. Hry sa odomykajú ďalej podľa všetkých získaných hviezd, profil Ja ukazuje
  všetky získané (štatistika), texty „chýba N“ pri zamknutých hrách rátajú so všetkými hviezdami. Tak to má ostať (vlastník 27. 11.).
- **Meno v hlavičke len na Domove (vlastník 27. 11.):** `paintHead` dáva `#pozdrav` `hidden` mimo Domova (aj v téme, hre, aute); avatar, zvuk a hviezdy ostávajú. Test v `test.js`, overené na 375 a 1280 px a v Mesačnom režime.
- **Ostáva (riziko):** dva telefóny naraz: kto pri pomalom internete stavia skôr, než príde dedinka zo servera, prepíše
  zmeny z druhého telefónu (dokument sa zapisuje celý). Na šírku je šuflík nízky, veci sa v ňom posúvajú.
- Skúšanie: `zdroj\spusti.cmd emulator` býva obsadený inou session; poznámky a skripty sú v zdieľanej zložke tejto session
  (`dedinka-opravy.md`).

## 5.2 Zlúčenie (vetva `claude/zlucenie-52-c1b458`, verzia 70 / 5.2, cache `svet3-v34`, NENASADENÉ, nezlúčené do `main`)

Spojené tri vetvy v poradí bezpečnosť, právo, Dedinka (aj neskoršie commity `be0e9ec`: hlavička ukazuje mešec, a `5ae7b09`:
meno dieťaťa v hlavičke len na Domove, overené na emulátore: Domov ukazuje „Ahoj, meno!“, Témy, Dedinka, Priatelia a Ja nie).
Dozlúčený aj druhý commit práva `05b11e1` (cookies, licencie, súhrn o používaní len so súhlasom): `test:rules` 182/182, test a build OK;
na emulátore sa otvoria všetky štyri texty, bez súhlasu sa `statistiky` nezapíšu, po zapnutí áno, po vypnutí sa zmažú, zmazanie účtu nechá databázu prázdnu.
Na `main` ani na web nič nešlo, čaká sa na slovo vlastníka.

- **Konflikty:** import v `30-cloud-ucet.js` (spojené `waitForPendingWrites` z bezpečnosti a `getDocsFromServer` z práva), koniec
  `zdroj/test.js` (testy súkromia aj časovač konca z Dedinky), `ODOVZDANIE.md`, `index.html` sa vždy vytvoril znova buildom.
  `firestore.rules` sa spojili samy: platia oprávnenia z bezpečnosti aj súhlas a mazanie správ z práva, `test:rules` 180/180.
- **Nájdená chyba pri spájaní:** CSP z bezpečnosti povoľuje vložené skripty podľa odtlačku. Keď mal zdrojový súbor konce riadkov
  CRLF, prehliadač ich zmenil na LF, odtlačok nesedel a **appka sa vôbec nespustila** (bez chyby v testoch). `zostav.js` teraz pred
  výpočtom odtlačkov mení CRLF na LF. Vetva Dedinky prepisuje súbory na CRLF (Windows): pri ďalšom zlučovaní použiť
  `git merge -X ignore-space-at-eol` a súbory vrátiť na LF.
- **Úvod 5.1:** berie na koniec len novinky 5.1 (`v === UVOD51_OD`), inak by vety 5.2 vytlačili dedinku. Kto prichádza z 5.1,
  dostane obyčajné okno noviniek 5.2.
- **Overené:** `test` OK, `test:rules` 180/180, `build`. Emulátor (headless Chrome 375 px, bez chýb CSP): nový účet bez súhlasu
  neprejde, so súhlasom áno (zapíše sa `rodic/suhlas`); zásady a podmienky sa otvoria v okne; PIN dobrý/zlý; dve deti a prepnutie;
  Priatelia medzi účtami A a B (kód, žiadosť, prijatie); Dedinka sa načíta, hlavička ukazuje mešec; export (deti, priatelia, súhlas,
  bez PIN-u); zmazanie účtu A: v databáze ostali len údaje B, B už nemá priateľa, prehliadač A bez údajov; prechod zo 5.1 ukáže okno
  noviniek 5.2; odhlásenie zmaže údaje Firestore z prehliadača.
- **Neoverené:** odoslanie a zmazanie správy medzi priateľmi (skúšobná správa sa neodoslala, chyba bola v mojom skripte, nie v appke),
  kvíz len testami, Google prihlásenie, skutočný telefón. Po zapnutí priateľov mal účet B v `kody` dva kódy (pozrieť, či starý ostáva).
- **Pred nasadením:** doplniť `[DOPLŇ …]` v `sukromie.html` a `podmienky.html` (kontakt, prevádzkovateľ, dátum); App Check
  a obmedzenie kľúča v konzole (odporúčanie z bezpečnosti); `storage.rules` vložiť ručne, ak Storage existuje. **Pozor:** v hlavnom
  priečinku má vlastník necommitnutú zmenu `firebase.json` (kvôli `video\`), táto vetva mení v `firebase.json` hlavičky (CSP,
  nosniff, Permissions-Policy). Pri nasadení obe zmeny spojiť, nič neprepísať. Hlavičky po nasadení pozrieť v prehliadači (Sieť → index.html).
- Vstavaný prehliadač appky Claude sa na emulátor tejto session nedostane (podáva len starú kópiu zo service workera), preto headless Chrome.

### Právo, druhé kolo (27. 11., tá istá vetva, NENASADENÉ, verzia NEZVÝŠENÁ)

- Nové stránky `cookies.html` a `licencie.html` (aj v okne v appke; odkaz v profile Ja, v paneli rodiča a pri registrácii). V `sw.js` `JADRO`.
- **Zmena správania:** súhrn o používaní (`statistiky`) sa posiela **len so súhlasom rodiča** (panel → Nastavenia → Nepovinné, predvolene
  vypnutý, vypnutie ho zmaže). `admin.html` uvidí (a vie zablokovať) len rodiny, ktoré ho zapli. Novinka z 4.5 o „anonymných počtoch“ neplatí.
- **Opravená stará chyba:** vzor dátumu v `zapisStat` nemal spätné lomky, takže súhrn sa od 4.5 nikdy neodoslal (preto môže byť
  `admin.html` prázdny). Vlastník nech v konzole overí, že `statistiky` sú prázdne.
- Overené (druhé kolo): `test`, `test:rules` 173/173, emulátor: prepínač súhrnu (predvolene vypnutý, zapnutie dokument vytvorí, vypnutie
  zmaže), nové texty v okne, odkaz v profile Ja, v prehliadači žiadne cookies. Proces `test` po „OK“ ostáva visieť (stará vec).
- `firestore.rules`: k trom zmenám vyššie pribudlo v `platnySuhlas` nepovinné pole `stat` (áno alebo nie) a upravený komentár pri `statistiky`.
- `zdroj/pravne-kontrola.md`: zákony, čo spĺňame, čo chýba, záznam o spracúvaní, návrh DPIA, postup pri úniku, kde doplniť `[DOPLŇ …]`.
- Čaká na vlastníka: forma prevádzkovateľa, kontakt, či budú platby.
- **NASADENÉ 27. 11. 2026** na slovo vlastníka („Nasaď aj tak“, cez hlavnú session; vie o `[DOPLŇ …]` v právnych textoch).
  `origin/main` = `3769e4b` (rýchly posun z tejto vetvy). Nasadené z worktree tejto vetvy (`zdroj\spusti.cmd deploy`: hosting,
  `firestore.rules`, auth), takže `video\` a necommitnuté súbory z hlavného priečinka na web nešli. Web overený: 5.2, `svet3-v34`, všetky
  nové hlavičky, štyri právne stránky 200, `video/`, `zdroj/`, `ODOVZDANIE.md`, `storage.rules` 404, ostrá appka bez chýb CSP
  (ostáva len stará 404 `a/zoznam.json`). Záloha: `Plocha\svet-za-3-minuty-5.2.zip` (bez `.git` a `node_modules`).
- **`storage.rules` nenasadené:** `firebase.json` nemá časť `storage` a appka Storage nepoužíva (Spark). Keď sa Storage zapne, vložiť ich v konzole.
- **Hlavný priečinok ostal na 5.1:** lokálny `main` je checknutý v `Documents\svet-za-3-minuty` a vlastník tam má necommitnutý
  `firebase.json` (pridané `video/**` do `ignore`) a `.gitignore`. Pred `git pull` treba jeho zmenu odložiť, po ňom do nového
  `firebase.json` (s hlavičkami) znova doplniť `"video/**"` do `ignore` a nasadzovať až potom, inak by deploy z hlavného priečinka poslal `video\` na web.

## Bezpečnosť, 2. kolo (vetva `claude/bezpecnost-2` z `claude/zlucenie-52-c1b458`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Prejdené novinky 5.2 (zmazanie a export účtu, súhlas rodiča, rodičovská brána, stránky so zásadami, súhrn o používaní) a znova Dedinka.
Overené: `test` (TESTY HOTOVE), `test:rules` 188/188 (7 nových „bezpečnosť: …“), `build`, emulátor: nový účet so súhlasom,
kúpa v Dedinke sa uloží do cloudu a vráti po načítaní, zapnutie súhrnu bez chyby, žiadne chyby pravidiel ani CSP v konzole.

**Zmeny pravidiel (`firestore.rules`):**
- `statistiky/{uid}` create/update: navyše `get(rodiny/uid/rodic/suhlas).data.get('stat', false) == true`. Súhrn o používaní
  sa do databázy dostane len so súhlasom rodiča (predtým to strážila len appka; stará 5.1 by ho zapisovala aj bez súhlasu).
- Dedinka (`rodiny/{uid}/deti/{dieta}/hra/{dok}`): `minute <= body - start + dar` (predtým `body + dar`, teda bez odpočítania
  štartu; dalo sa minúť viac, než ukazuje mešec) a pri zmene sa `start` nesmie meniť (zmena štartu by nafúkla mešec).
  Kód Dedinky sa nemenil; sessions `ded-*` nech `start` po založení nemenia a mešec nech ostáva `body - start + dar - minute`.

**Kód:** `10b-rodic-pravne.js`: rodičovská brána teraz chráni aj odkazy `mailto:`, `tel:` a iné mimo webu (predtým len http/https);
`javascript:`, `data:` a `blob:` odkazy sa vôbec neotvoria (stiahnutie s `download` ide ďalej).

**Prejdené bez nálezu:** export (PIN sa nedáva, len vlastné dáta a spoločné rozhovory), zmazanie účtu (najprv potvrdenie heslom,
po ňom zmazanie kópie v zariadení), mazanie rozhovorov (môže len rodič jedného z dvoch detí), súhlas (len vlastník, len známe polia),
zásady v appke sa vkladajú z vlastných súborov bez odkazov, export ide cez Blob a `download`.

**Čo ostáva (nedá sa bez servera):** hviezdy (`body`), dar z truhličiek (`dar`) a čakajúce truhličky si zapisuje appka sama,
horné hranice sú v pravidlách. Kto má nástroje vývojára a prihlásený účet, vie si ich pridať vo vlastnom účte (iným to neuškodí,
priatelia vidia len vyšší počet). Plná ochrana by potrebovala Cloud Functions (plán Blaze).
## Dedinka: telefóny a jednoduchšie stavanie (vetva `claude/ded-mobil-stavanie-8f610a`, vychádza z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Telefóny (príčiny, nie jedna veľkosť):
- Staršie iPhony (Safari pred iOS 16.4): lookbehind `(?<=` v `teaser` (03) a `vetyZ` (06) zhodil celý skript appky. Prepísané, test stráži, aby sa nevrátil.
- Na šírku zaliezal spodok scény pod spodnú lištu (výpočet ju ignoroval pri nízkej scéne, min. výška 300). `DedScena.rozmer` teraz ráta lištu vždy, na nízkom displeji na šírku sa skryje horná lišta appky.
- Panel hore (nadpis, Cesta mesiaca, Všetky hry, Stavať) je jedna mriežka `.ds-panel` (2 rady na výšku, 1 rad na šírku), nič sa neprekrýva ani pri 320 px a 130 % písma.
- Bezpečné okraje: panel hore pri stavaní a na šírku pod hodinami/výrezom (`env(safe-area-inset-*)`), šuflík vpravo s okrajom.
- `dvh` má náhradu `vh` (staršie prehliadače), nástup Dedinky je len prelínanie (posun `rise` kazil meranie a pevný šuflík).
- Posun scény sa pamätá ako podiel (stred pohľadu), takže pri otočení, stavaní a návrate z hry ostane ten istý kus dedinky.

Stavanie (27-dedinka-stavanie.js, 62-dedinka-stavanie.css):
- Jeden rad skupín s kresbou (Batoh s počtom, Domčeky, Stromy a kvety…) namiesto kariet Batoh/Obchod + skupín.
- Pásik vybranej veci: kresba, cena, „ostane ti N hviezd“ (z batohu „zadarmo“, predaj), veľké Zrušiť.
- Ťahanie z pásu do dedinky (pointer events), prichytí sa k najbližšiemu žltému miestu; spustí sa len pohybom k dedinke, posúvanie pásu ho nespustí. Pustenie mimo miesta nič nekúpi.
- Svietia len miesta, kam sa vec zmestí (väčšie, s pulzujúcou žiarou); ťuk do 220 ms po posunutí scény sa nepočíta.
- Ťuk na postavenú vec ju hneď zdvihne (ťuk na žlté miesto ju presunie), druhý ťuk ju pustí. Tlačidlo sa volá Presunúť.
- Po kúpe vyletí „−cena“, mešec hore zablikne.
- Na šírku (telefón aj tablet, šírka od 560) je šuflík panel vpravo, scéna ostane na celú výšku.

Skúšanie: vlastný emulátor a skripty v zdieľaných poznámkach `mobil\` (porty 9399, 8380, server 5093, `statik.js` vyhodí CSP, lebo prepisuje porty v skripte). `p2.js` = 12 veľkostí (aj `FONT=130%`), `p3.js` = stavanie s ťahaním. Snímky `mobil\shots\c-*`, `f-*`, `s-*`.
Pri zlučovaní pozor: `26-dedinka-scena.js` html() teraz vkladá `DedCesta.vstup()` a `DedStav.tlacidlo()` do `.ds-panel`; staré absolútne pozície v `62-dedinka-cesta.css` prebije `.ds-panel .ds-cesta-vstup`.
## Dedinka farby (vetva `claude/ded-farby-ff67de`, vychádza z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, NENASADENÉ, nezlúčené)

Úloha: Dedinka farebnejšia a veselšia, deň aj noc. Funkcie ani dáta sa nemenili.
- **Steny** (`obrazky.js`, `stF` pri `stena()`, hríb, mlyn): bledé pastely palety (`*-l`, `card`) sa v Dedinke kreslia sýtejšou omietkou
  `--dv-st-sun/coral/sky/teal/leaf/violet/krem` (deň aj noc v `60-dedinka-kresby.css`). Platí aj pre budovy hier a pre farby, ktoré si dieťa vyberie.
  Krúžky farieb v šuflíku (`dstFarba`, `27-dedinka-stavanie.js`) ešte ukazujú pôvodné bledé `--*-l`; kto robí stavanie, môže ich prepnúť na `--dv-st-*`.
- **Každý domček iný:** `ODTIENE` a `odtien()` v `obrazky.js`: domček bez farieb od dieťaťa dostane podľa miesta (`miesto: kl`, jediný riadok
  v `26-dedinka-scena.js` `veci()`) jednu zo 6 až 7 ladiacich kombinácií stena/strecha/dvere (hodnoty z `VOLBY`, prvá = pôvodná kresba).
  Farby vybrané dieťaťom majú prednosť. Hlavný dom sa nemení. Náhľad „Pôvodná“ v šuflíku ukazuje základnú kresbu, nie odtieň miesta.
- **Okenice** na hlavnom dome (`okenice()`, farba dverí, inak tyrkysová).
- **Polia na druhom kopci** (`DedScena.polia()`): repka, levanduľa, maky, obilie, zelenina; zakrivené okraje, riadky kvetov ako bodky,
  medze z kríkov. Farby `--ds-pole*` (v noci tlmené, bodky svietia ako svetlušky). Na lúke viac kvietkov a 6 farieb.
- Test: `farba steny` čaká `--dv-st-coral`; nový test: susedné domčeky majú iné farby a voľba dieťaťa má prednosť.
- Snímky pred a po (deň, noc, telefón, počítač): zdieľaný priečinok poznámok `ded-farby\`.
- Skúšanie: vlastný emulátor (porty 9395/8395) a statický server, ktorý v `index.html` vyhodí CSP (inak hash nesedí po prepise portov).
## Cesta mesiaca v noci (vetva `claude/ded-cesta-mesiaca-0bff71`, z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

- Cesta mesiaca je nočná scéna: tmavomodrá a fialová obloha, hviezdy (trblietajú sa), súhvezdia, padajúce hviezdy, oblaky
  s odleskom mesiaca, vznášajúce sa papierové lampáše, svetlušky. Cesta ide **zdola nahor**: od námestíčka a brány v dedinke
  dole cez kopce so stromami a domčekmi (kresby z `obrazky.js`, farby `.dv-nocny`) oblohou až k veľkému žiariacemu mesiacu
  (svätožiara dýcha, krúžky, krátery). Hore je cesta užšia a zastávky menšie (perspektíva). Prejdená časť je zlatá so žiarou.
- Kresba scény: nový `zdroj/kod/27b-dedinka-cesta-noc.js` (`DedCestaNoc`), štýly nový `zdroj/styly/62c-dedinka-cesta-noc.css`.
  Obrazovku skladá `DedCesta.html` (27-dedinka-cesta.js): hore Späť (lepí sa navrch) a hlavička s postupom, scéna, dole na tráve
  Úlohy týždňa a Späť do dedinky. Nočné pozadie robí trieda `ct-noc-on` na `body` (zapína `DedCesta.po`, vypína `render`).
- Po príchode sa pohľad postaví dole k dedinke a plynulo vyjde na aktuálnu zastávku (`DedCesta.prisiel`); pri prekreslení
  (vyzdvihnutie) ostane na mieste. Prechod z dedinky `DedCestaNoc.prechod`: dedinka klesne, zhora sa spustí noc, vyjde mesiac
  s nápisom, potom sa noc rozplynie do scény. Späť ide starým prechodom s oblakmi.
- Tlačidlo Cesta mesiaca v dedinke je nočné (tmavomodré, kreslený mesiačik s trblietavými hviezdičkami); poloha ostala z 62-dedinka-cesta.css.
- Pri `prefers-reduced-motion` nič nebliká ani sa nehýbe, prechod je len krátke zatmenie a scéna skočí rovno na zastávku (overené).
- Logika postupu, truhličiek, odmien a dáta sa nemenili. Otváranie truhlice nechané na `ded-truhla`.
- Test: nová kontrola v `zdroj/test.js` (nočná scéna, mesiac, dve tlačidlá Späť, zastávka 1 nižšie ako 15 a tá nižšie ako 30).
- Snímky: priečinok poznámok sessions `ded-cesta-mesiaca\` (telefón 375, počítač 1280, prechod).
- Zlučovanie: v `27-dedinka-cesta.js` sa menili len `vstup` (ikona), `klik('cesta')`, `html`, `po`, `spat` a klik na `data-cesta-mes`;
  v `62-dedinka-cesta.css` len odstránené pravidlá starej vlnovky. `ded-farby` môže meniť `--dv-*`: scéna ich berie cez `.dv-nocny`.
## Dedinka: nové otváranie truhličky (session `ded-truhla`, vetva `claude/ded-truhla-7169ac`, NENASADENÉ, verzia nezmenená)

- Nové súbory: `zdroj/kod/27b-dedinka-truhla.js` (kresba `truhla`, `truhlaSvg`, `batohSvg`, `mesecSvg` a celé `otvor`) a
  `zdroj/styly/62b-dedinka-truhla.css` (farby podľa druhu cez `.tr-k-drevo` a ďalšie, deň aj noc, okno a všetky animácie). Zaradené
  v `zdroj/appka.html` hneď za `27-dedinka-cesta.js` a `62-dedinka-cesta.css`. Zo starých súborov som vybral len starú kresbu a starý
  `otvor` (a `TRUHLA_FARBY`), zvyšok Cesty mesiaca je nedotknutý, aby sa to dalo spojiť s `ded-cesta-mesiaca`.
- Tok: truhlička priletí a dopadne (prach, tieň), čaká a hojdá sa, svieti. Drevená a uvítacia sa otvorí na 2 ťuknutia, strieborná
  a zlatá na 3 (bodky ukazujú postup, veko poskočí a spod neho svieti). Veko sa pružne odklopí, lúče, iskry, konfety (`FX`), pri zlatej
  záblesk a dážď konfiet. Tri veci vyskočia z truhlice jedna po druhej (strieborná a zlatá s odleskom a lemom). Po výbere „Super!“:
  vec letí do batohu, hviezdy do mešca (kreslené ciele dole), potom sa okno zavrie. „Preskočiť“ a ťuk počas animácie idú rovno na
  výber. Obmedzený pohyb: jedno ťuknutie, bez letov. Pohyb len `transform` a `opacity` (lúče na pozadí sa točia ako jedna vrstva).
- Logika a dáta odmien bez zmeny (`Dedinka.truhlaNabidka`, `truhlaOtvor`). Test, build prešli. Overené snímkami po fázach (deň, noc,
  zlatá, drevená, uvítacia, široká obrazovka) a na emulátore skutočnými ťuknutiami (uvítacia truhlička, vec v batohu).
- Snímky a skript: `side-session-notes\local_269d6fc2-…\truhla\` a `truhla-snimky.js` (statický server `zaklad-50-server.js` z hlavnej
  zložky poznámok, port 5072; od 5.2 treba v CDP `Page.setBypassCSP`, inak pomocné skripty nefungujú).
- Pozor pri skúšaní: service worker drží starú verziu, po builde treba v prehliadači odregistrovať SW alebo tvrdo obnoviť.

## Zlúčenie 5.3 (vetva `claude/zlucenie-53-0549be` z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené do `main`, nepushnuté)

- Zlúčené v poradí: `bezpecnost-2` (70552e3), `ded-mobil-stavanie-8f610a` (812d7e7), `ded-farby-ff67de` (cb1e831),
  `ded-cesta-mesiaca-0bff71` (3481f8e), `ded-truhla-7169ac` (f1399fc). Konflikty: `ODOVZDANIE.md` (obe časti), `index.html`
  (znovu zostavený), `zdroj/appka.html` (zaradené oba nové súbory: `62c-dedinka-cesta-noc.css` aj `62b-dedinka-truhla.css`,
  `27b-dedinka-cesta-noc.js` aj `27b-dedinka-truhla.js`), `26-dedinka-scena.js`: vetva mobil uložila 5 súborov s CRLF
  (03, 26, 27-stavanie, 61, 62-stavanie), vrátené na LF a zmeny farieb doplnené čisto.
- Mešec: dáta Dedinky (`25-dedinka-data.js`) žiadna vetva nemenila, `start` sa po založení nemení, nové stavanie aj truhlica idú cez
  `Dedinka`. Overené v databáze emulátora: kúpa 60 → `minute: 60`, `start: 0`, mešec 40, pravidlá zápis prijali.
- 5.3: `VERZIA_APPKY` 71, `VERZIA_NAZOV` '5.3', cache `svet3-v35`, 4 novinky (farebnejšia dedinka, ľahšie stavanie, Cesta mesiaca v noci, nová truhlička).
- Testy: `test` TESTY HOTOVE, `test:rules` 188/188, `build` OK.
- Emulátor (390×844, 360×640, 844×390, 1280×800; deň aj Mesačný režim): nový účet so súhlasom, PIN rodiča, novinky 5.3, uvítacia truhlička
  (2 ťuknutia, vec v batohu), stavanie (kúpa 100 → 40, „−60“, Späť vráti hviezdy, opätovná kúpa, Hotovo, po obnovení a v databáze rovnako),
  súhrn o používaní (so súhlasom `stat: true` sa zapíše `statistiky/uid`), prechod a nočná Cesta mesiaca zdola k mesiacu, scéna sa zmestí
  nad spodnú lištu, na šírku šuflík vpravo. Prechod 5.2 → 5.3: súbory 5.2 (cache v34) podložené, potom 5.3 → nový SW, cache v35, dáta ostali,
  okno noviniek 5.3. Snímky: zdieľané poznámky `zlucenie-53\` (01–29.jpg).
- Konzola: žiadne chyby appky. Len emulátorové: 404 `a/zoznam.json` (hlas je mimo repozitára) a CSP blokuje rámik emulátora prihlásenia
  `127.0.0.1:9199` (ostrá CSP povoľuje len firebaseapp.com; zlúčením sa CSP nemenila).
- Neoverené: skutočný telefón (iPhone, Android). Ostáva z farieb: krúžky farieb v šuflíku stále ukazujú bledé `--*-l` (dizajn som nemenil).
- Nasadenie len na slovo vlastníka: zlúčiť do `main`, push, `zdroj\spusti.cmd deploy`.

### 5.3 nasadená (28. 11., na slovo vlastníka „Áno, nasaď“ cez hlavnú session)
- `main` = `e87038f` (fast-forward z `f6ecb93`), pushnuté. `zdroj\spusti.cmd deploy` z worktree: hosting (3 zmenené súbory), `firestore.rules`, auth. `storage.rules` nie.
- Web overený: verzia 5.3, cache `svet3-v35`, hlavičky (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy) sedia, `video/`, `ODOVZDANIE.md`,
  `zdroj/`, `firestore.rules`, `test-out-46.txt` vracajú 404. Appka sa načíta bez chýb CSP (jediné 404 je `a/zoznam.json`, hlas mimo repozitára, aj v 5.2),
  kód Dedinky, nočnej cesty a truhlice sa načíta a kreslí. Samotnú Dedinku na webe som neotváral (potrebuje ostrý účet), overená bola na emulátore.
- Záloha: plocha `svet-za-3-minuty-5.3.zip`. Lokálny `main` v hlavnom priečinku som nemenil (necommitnuté súbory vlastníka).

## Dizajn od dizajnérov (vetva claude/dizajn-dizajneri-afbdb4, 28. 11. 2026, NASADENÉ ako 5.4 na pokyn vlastníka)

Zdroj: Figma „alex appka“ (odkaz má vlastník). Návrh je zatiaľ len 4 obrazovky na telefón: Prihlásenie, Domov, Témy,
Priatelia (prázdna). Ostatné rámy sú snímky starej appky a obrázok sovy zo Shutterstocku (licencia, nepoužiť).
Figma bez prihlásenia: kresliace plátno ovládať cez `WheelEvent` s `ctrlKey` (priblíženie) a ťahanie rukou.

- Vetva stojí na `origin/main` 5.3. Verzia ani `NOVINKY` nie sú zvýšené (urobí zlúčenie). Pri vydaní zvýšiť `VERZIA` v `sw.js`,
  aby si telefóny stiahli nové písma.
- Písmo **Mali** (OFL, `pisma/mali-*`, rodina „Svetom Ruka“) na nadpisy aj text. Písmo z návrhu (Gochi Hand) nemá Ľ, ď, ť.
- `zdroj/styly/70-dizajn.css`: tenké teplé sivé obrysy, mäkké tiene, pastelové plochy, plávajúca spodná lišta, deň aj Mesačný režim.
- Prihlásenie: bez krajiny, veľký nápis Svetom a Múdra na písmene S (`04-ucet-brana-postavicka.js`).
- Domov: bez krajiny a smerovníka k dedinke, dve tlačidlá **Prejsť si tému** a **Spustiť kvíz** (`data-tema-kviz` ide rovno
  na otázky dnešnej témy, `22-zaklad-udalosti.js`).
- Témy: oblasti sú rozbaľovacie (`details.dz-akord`, otvorené si pamätá `TEMY_OTV` v `13-priatelia.js`), témy v mriežke.
- Ešte v starom štýle: kvíz, téma, hry, Ja, Priatelia (tam majú tvrdé atramentové tiene). Čakajú na ďalšie návrhy.
- Kolo 2 (pokyny vlastníka): Témy majú oblasti len raz (rozbaľovací zoznam s pásikom postupu), Príroda má ikonu zemegule.
  Domov bez Ďalšej odmeny, Režimu do auta a Pasu (presunuté do Ja, sprievodca ukazuje tam). Nové kresby Angličtina a Objavuj,
  nové ikony lišty (`appka.html`). `zdroj/kod/20b-dizajn.js`: strom múdrosti za lístkom (tlačidlo so stromčekom posunie obsah
  Domova dole, `DomStrom`, ťuknutia rieši `Strom.klik`), Múdra letí na bidielko pri posune (`DzLet`), pri posúvaní Dedinky
  a Cesty mesiaca stoja animácie v kresbách (`body.dz-tah`). Dedinka siaha po vrch obrazovky, Cesta mesiaca má hornú hranu
  rozmazanú a bez rozmazania pozadia (sekala sa).
- Kolo 3: **jedna Múdra pre celú appku** (`DzSova` v `20b-dizajn.js`). Obrazovky majú miesta `.dz-miesto` (data-miesto,
  data-vyraz, data-prio); po `render()` Múdra preletí (vzlet, oblúk, mávanie, iskričky, pristátie s prachom, reakcia
  z `24-mudra.js`), kde miesto nie je, odletí. Domov: nad lístkom, pri posune nižšie letí do domčeka (`DzKresby.domcek`,
  v noci svieti vchod a lampáš), pri otvorenom strome letí do scény stromu. Miesta: Témy, Dedinka (na nápise), Priatelia,
  Ja (nad preukazom). Bidielko zrušené.
- Kolo 4: domček je malá búdka na konári z pravého okraja (zaberá málo miesta). Zvuk krídel je skutočná nahrávka CC0
  (`z/kridla.wav`, prvé mávnutie z OpenGameArt „Large Wings Flap“, zdroj freesound 127197), zvuk `kridla`, zapísaná v `licencie.html`.
  Let doladený: iskričky vo vlastnej vrstve `.dz-iskry` (contain: strict) a poloha z dráhy letu (žiadne meranie počas letu),
  Múdra má vlastnú vrstvu (will-change), v lete sa v kresbe hýbu len krídla, kontrola pri posune 6-krát za sekundu,
  Témy kreslia len otvorené oblasti a riadky mimo obrazovky preskočia (content-visibility). Namerané 60 snímok/s, bez zaseknutia
  počas letu (prehliadač na počítači; skutočný telefón neoverený).
- Kolo 6 (vlastník: let nebol plynulý, zvuky zlé, efekty od veci): let zjednodušený. Pred letom sa Múdra „odfotí“ do troch
  obrázkov `<img>` (krídla -40°, 22°, 58° k pôvodnému uhlu, `DzSova.snimky`), v lete sa len prepína ich priehľadnosť a
  posúva celok (nič sa neprekresľuje). Krátky oblúk 650 až 1100 ms, kĺzanie, krídla hore pred pristátím, jemné usadenie.
  Bez iskričiek, pierok, prachu a bez zvukov (nahrávka krídel zmazaná). Náhľadový prehliadač bez fokusu nekreslí snímky,
  let treba overiť okom na emulátore alebo telefóne.
- **Vydané 5.4** (verzia 72, cache `svet3-v36`, novinky 72), `origin/main` = commit 5.4, nasadené (hosting, pravidlá bez zmeny).
  Lokálna vetva `main` v hlavnom priečinku nie je posunutá (je tam necommitnutá práca), treba `git pull`.
  Let po meraní v headless Chrome (CPU 1× aj 4×): skoky štart/pristátie 0 až 3 px, jeden štart na prechod, 16,7 ms na snímku.
  Ostáva doladiť: na Témach Múdra ~0,6 s pred letom sedí pripnutá nad poľom Hľadať (čaká na dokreslenie), pri posune do domčeka
  má na začiatku letu ~0,3 s odrezanú hlavu (štartuje z polohy nad oknom). Merací skript: scratchpad `let-meranie/meraj3.mjs`.
## Dedinka cez celú obrazovku (vetva `claude/ded-celoplosna`, z 5.3 `d863f2c`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- Horný pruh appky sa v dedinke a izbe skryje (`body.ded-v #top`), nadpis „Moja dedinka“ je len pre čítačku (`.ds-vh`). Pod hodinami na iPhone je obloha.
- Na očiach: vľavo hore menu a hviezdy (`hviezdyNaMinanie`), vpravo hore Cesta mesiaca a pod ňou veľké Stavať (na šírku v jednom rade).
  V menu (`DedScena.roh/menuHtml/menuPrepni`): Všetky hry, Zvuky (volá `Zvuk.toggle` ako #snd), Tento týždeň (ak je), Zmeniť dieťa (`data-deti`). Nič nezmizlo.
- Stavanie: ťuk na biele voľné miesto otvorí „Čo tu postavíme?“ (`DedStav.miesto`), ukáže len veci, ktoré sa sem zmestia, a skupinu, kde si dieťa môže niečo kúpiť; ťuk na vec ju tu hneď postaví (dopad, prach, farebné iskry) a otvorí farby. Ťahanie a výber z pásu ostali ako doplnok.
  Iskry sú v obale s `transform` (CSS animácia by inak prepísala atribút a pokazila meranie polohy).
- Farby (26-dedinka-scena.js): dva teplovzdušné balóny, vlajočky nad námestím (v noci žiarovky), 16 kvetinových záhonov v rôznych farbách, motýle cez deň, svetlušky v noci.
- Testy: menu namiesto tlačidla Všetky hry, ťuk na voľné miesto a postavenie z výberu. Snímky `mobil\shots\pred-*`, `po-*`, `t-*`, `m-*`, `d-*`, `g-*` (130 % písma).

### Zlúčené s 5.4 (`origin/main` `81be739`), 29. 11.
- Moje súbory mali omylom CRLF (Python na Windowse); vrátené na LF, preto bol konflikt v celom súbore.
- Múdra (`dz-m-ded`) sedí vedľa štítku s hviezdami, lebo nadpis Moja dedinka je preč.
- 70-dizajn.css posúvala scénu pod hornú lištu (`margin-top: -top-v`); keďže lišta je v dedinke skrytá, `body.ded-v .ds .ds-scena { margin-top: 0 }`.
- Plávajúca lišta 5.4: scéna ide až po spodok, pod lištou pokračuje zem (`pod` v `rozmer` aj mimo stavania). Izba má vlastné farby, Stavať a text nad lištou.
- Po Stavať sa scéna posunie k najbližšiemu voľnému miestu, ak nijaké nevidno. Nadpis Stavanie sa skryje do šírky 430 px (písmo Mali je širšie).

## Hry lepšie (vetva `claude/hry-lepsie-25a294`, z `fdc1f6e`, NENASADENÉ, verzia NEZVÝŠENÁ)

- Texty: preč `.uvodka` na ihrisku a všetky `.hra-pomoc` vety (sova, krtko, bubliny, opakuj, skladačka), výber úrovne ukazuje len kresbu hry. Opakuj: „Pozeraj a opakuj“.
- Ďalší level: `Hra51.dalsi` (09b), tlačidlo `.vysl-dalsi` (`data-h51="dalsi"`) je na výsledku len keď `h.noveUr`; spustí novú úroveň hneď. Dáta a odmeny nezmenené.
- Veľkosti a prechody sú v novom `zdroj/styly/71-hry-lepsie.css` (zapojený v `appka.html` za 70-dizajn): vyššie ihriská (dvh), väčšie bubliny, počty, tvary, košíky, šípky, vláčik, hodiny; kolo vchádza zospodu (opacity + translateY), s prefers-reduced-motion bez animácie.
- Overené v prehliadači na 390 px (statický server, emulátor bol obsadený inou session); testy a build prešli.

# Odovzdanie medzi sessions

Dlhé sessions sa vyraďujú a nahrádzajú novými (pravidlo v CLAUDE.md, časť Sessions). Tu je to, čo nová session potrebuje.
Čítaj len svoju časť (`Grep "^## "`). História je v `git log` a v pamäti projektu (`svet-za-3-minuty.md`). Starý rozhovor
sa dá prehľadať: `search_session_transcripts` s `include_archived: true`.

Repozitár je verejný: sem nepatria osobné údaje, e-maily, počty účtov ani kľúče.

## AKTUÁLNY STAV APLIKÁCIE (hlavná session)

Úloha: prehľad nad celou appkou. Vlastník sa tu pýta na stav a rozhoduje, odtiaľto sa spúšťajú nové sessions.
Kód sa tu nemení: práca ide do session Vývoj alebo do session svojej témy.

Na otázku „aký je stav“ vypísať krátko a jednoducho: appka a verzia, postup, optimalizácia, otvorené veci, ktoré sessions
existujú a koľko je minutého limitu (`list_sessions`, `get_usage`). Čítať len to, čo treba, a nič nespúšťať.

Stav 20. 11. 2026 (po vydaní 5.1):

- **Na webe:** verzia **5.1** (`VERZIA_APPKY` 69), cache `svet3-v33`, `main` = `origin/main`, nasadené aj `firestore.rules`.
  Dedinka (scéna so stromom múdrosti, budovy hier, stavanie, obchod, izba, Cesta mesiaca s truhličkami, tichá pesnička),
  6 nových hier, týždeň a strom v okne Môj strom, obrázky vo všetkých odpovediach kvízu, angličtina, pokojnejšie texty a pohyb,
  povinný účet rodiča s PIN-om a PIN pri prepnutí na súrodenca, úvodné animované video 5.1 pre starých používateľov.
  Záloha `Desktop\svet-za-3-minuty-5.1.zip`. Podrobnosti v zdieľaných poznámkach `zlucenie-51.md`.
- **Overené:** testy (233 tém), pravidlá 144/144, emulátor: prechod 5.0.1 → 5.1 (hviezdy, odznaky, postavička ostali, dedinka
  vznikla, úvod 5.1 áno, premena 5.0 nie, najprv účet rodiča), PIN pri prepnutí, prenos starého lokálneho postupu.
- **Neoverené:** skutočný telefón (iPhone), pesnička naživo, Google prihlásenie, bez internetu.
- **Zapísané:** dve čísla hviezd (hlavička vs. mešec pri stavaní), angličtina bez obrázkov v odpovediach, veci dieťaťa sú po
  rozšírení scény po stranách (vlastník: nechať).

Stav 14. 11. 2026 (po vydaní 5.0):

- **Na webe:** verzia **5.0 „Svetom“** (`VERZIA_APPKY` 67), cache `svet3-v30`, `main` = `origin/main` = `a226531`.
  Nový vzhľad (papierový atlas, písma Grandstander a Atkinson), živá Múdra, Domov ako krajina so stromom, téma ako kniha,
  kvíz ako javisko, Pas objaviteľa s pečiatkami, Hry ako ihrisko, noví Priatelia, vstup a panel rodiča, nové zvuky,
  „hviezdy“ namiesto „bodov“ v rozhraní, do 200 odznakov, úvodná premena starej appky na novú pre starých používateľov.
  Opravy 4.9 sú v nej. Záloha `Desktop\svet-za-3-minuty-5.0.zip`.
- **Overené:** testy (233 tém), pravidlá 123/123, emulátor: nový účet, téma, kvíz, oslava, pečiatka, Pas, hry, auto,
  Mesačný režim, PIN a panel rodiča, priatelia medzi dvoma účtami, odhlásenie a prihlásenie, ozajstný prechod zo 4.8.2
  (premena, zachované hviezdy, odznaky, postavička). Web po nasadení: verzia 5.0, cache v30.
- **15. 11. malý update bez správy v novinkách** (verzia ostáva 67 / 5.0, cache `svet3-v31`, `main` = `c90cd38`): slnko za Múdrou je celý kruh
  (kvíz aj výsledok hry); Odhlásiť sa je aj v Ja, vo výbere dieťaťa (pri účte rodiča najprv PIN) a na hlavnej stránke panela rodiča;
  po odstránení dieťaťa z panela ostane rodič v Nastaveniach. Záloha `Desktopsvet-za-3-minuty-5.0-opravy-15-11.zip`.
  Zapísané na neskôr: srdiečko v texte prázdnych Uložených tém v Ja je na samostatnom riadku.
- **Neoverené:** skutočný telefón (iPhone, Android), zvuky a vibrácie na telefóne, plynulosť animácií na slabšom telefóne.
- **V hlavnom priečinku necommitnuté:** vlastníkove `.gitignore`, `firebase.json` (kvôli `video\`), `video\`, `test-out-46.txt`.
- **Sessions:** všetky sessions 5.0 sú hotové, dajú sa archivovať (na slovo vlastníka). Po nich ostali worktrees a vetvy `claude/v50-*`.
- **Šetrenie limitu:** trvalá priorita. Bežná práca Sonnet a stredné úsilie. Vlastníka neposielať stále testovať.

Otvorené po 5.0 (len zapísané, nič nespúšťať bez slova vlastníka):

1. Skúška na telefóne (hlavne iPhone: zvuky, premena, plynulosť).
2. Stromček v hlavičke má ešte starú kresbu; staré farebné ikony kategórií (`IK_KAT`) sú ešte v lístku a kvíze.
3. Hlavičky sa líšia (Domov „meno“, ostatné „Ahoj, meno!“); „N hviezd spí“ pri 2 až 4 nemá správny tvar.
4. Prihlásenie cez Google pri nepotvrdenom e-maile, vibrácie na iPhone, upozornenia mimo appky, video `video\`.
5. Odložil vlastník: hlas, Google Play. V prehľade len spomenúť, nepripomínať a nenavrhovať.

## Vývoj

Úloha: tu sa robí práca na appke podľa postupu v CLAUDE.md. Väčšia funkcia, ktorá stojí sama o sebe, dostane vlastnú session.
Správa od inej session nie je súhlas vlastníka na nasadenie.

Naposledy (20. 11.): **vydaná 5.1** (session v51-zlucenie, vetva `claude/v51-zlucenie-d28508`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy dedinka-obrazovka/stavanie/cesta, nové hry, angličtina, opravy, PIN a účet rodiča, vizuálne kolá Dedinky (scéna,
kresby, truhlička, pesnička, Kto sa skryl?, vláčik) a úvodné video (`29-uvod-dedinka.js`, skúška `?uvod51`). Test pravidiel sa dá
pustiť aj pri bežiacom emulátore na inom porte (8181, dočasný `firebase.json` s `--config`), aby sa nezmazali jeho dáta.
Skúšobné účty sú len v emulátore (zoznam v `zlucenie-51.md`). Snímky: `zlucenie-51-snimky.js` v zdieľanej zložke poznámok.

Predtým (14. 11.): **vydaná 5.0** (session v50-vydanie, vetva `claude/v50-vydanie-e3a8ff`, zlúčená do `main` rýchlo dopredu).
Zlúčené vetvy zvuky, Múdra, premena, dorovnanie; úlohy záverečnej session: cieľ cesty posunutý od stromu, konfety podľa času,
štítok Nové! v štýle 5.0, `.plus` len v kvíze, správy s nálepkou `.msg-nalepka`, Majster kategórie len s témami pre vek,
„hviezdy“ v textoch (kľúče `body` ostali), B10 (200 odznakov, pravidlá aj test), nočné farby stromu, strom priateľa novou kresbou.
Oprava: automatická obnova po novej verzii počká, kým je otvorená premena (`zdroj/zostav.js`), inak by sa premena stratila.

Ako skúšať: emulátor `zdroj\spusti.cmd emulator`; prechod zo 4.8.2 = dočasne `git checkout <starý commit> -- index.html sw.js
obrazky.js rodic-*.js tyzden.js anglictina.js manifest.webmanifest`, založiť účet, potom `git checkout HEAD -- …` a obnoviť stránku.
Snímky z emulátora robí `vydanie-50-snimky.js` (zdieľaná zložka poznámok 5.0). Test po „OK“ visí, ukončiť ho (`timeout`).

Otvorené: telefón, starý stromček v hlavičke, ikony kategórií `IK_KAT` (zoznam v časti hlavnej session).

## Misia dňa (verzia 3.0, etapa A)

Hotové (4. 11. 2026, nenasadené, čaká na schválenie vlastníka): nová sekcia Misia dňa. Misia je súčasť témy dňa: pás v hrdinovi témy dňa na Domove a veľká karta s obrázkom témy na konci témy dňa vedú na obrazovku `misia`
(dnešná misia, náročnosť Jednoduchá/Stredná/Zapeklitá, počty podľa typov, história). Kód je v `zdroj/appka.html` (objekt `Misie`, `MISIA_TYPY`,
`kartaMisie`), dáta 30 misií v `misie.js` (popis formátu je v hlavičke súboru, nová misia = nový objekt). Päť typov: detektív, keby,
pravdy, coak, výzva (6 od každého, 2 na každú náročnosť). Misia dňa sa volí podľa dňa: typ sa strieda, v ňom prvá ešte nesplnená.
Body raz za deň (8 až 12, výzva 20 až 30; s chybami 60 %, najmenej 5), vysvetlenie, zaujímavosť, otázka pre rodiča, nápad mimo appky.
6 odznakov v skupine Misie. Žiadny tlak: bez série, vynechaný deň nič nestojí, stará misia sa dá zahrať bez bodov.
Pridané aj `misie.js` do `sw.js`, `zostav.js` a `test.js`; v teste je nový blok MISIA DNA. `VERZIA_APPKY` 36, názov 3.0, `NOVINKY` doplnené.

Nie je hotové / vedieť:
1. História splnených misií sa ukladá len v tomto zariadení (localStorage `svet3:misie-<dieťa>`), nie do cloudu, aby sa nemenili `firestore.rules`.
   Body a odznaky sa do cloudu ukladajú ako zvyčajne. Prenos histórie medzi zariadeniami by vyžadoval nové pole v pravidlách.
2. Sprievodca appkou (Sprievodca) o Misii dňa nehovorí.
3. Obrazovku nebolo možné poriadne prezrieť očami (okno prehliadača bolo skryté); logika a vykreslenie prešli testom, základné
   zobrazenie som videl. Treba vyskúšať na telefóne.
4. 30 misií vydrží cca 2 týždne na jednu náročnosť, potom sa opakujú. Ďalšie sa dopíšu do `misie.js`.

## Etapa B: Angličtina ako samostatný bonus (verzia 3.0, nenasadené)

Hotové (4. 11. 2026):
- Angličtina už nie je medzi bežnými témami a oblasťami. `TV()` ju vynecháva, `ANGT()` vracia anglické lekcie (13 pôvodných tém, rovnaké id, takže `st.done`, hviezdičky a odznaky ostávajú).
- Vlastné miesto: karta „Angličtina na každý deň“ na Domove, pohľad `anglictina` (kvízik dňa, môj postup, zoznam pôvodných anglických lekcií).
- Denný kvízik: 6 otázok, vysvetlenie pri každej. Dáta v `anglictina.js` (100+ slov so spôsobom čítania, 40+ viet, skupiny); otázky sa skladajú podľa čísla dňa, takže každý deň sú iné (mladší len ľahšie položky). Body 8 raz za deň, ďalší kvízik bez bodov.
- Uložený stav `ang-<dieťa>` (dni, body, počet bez chyby); odznaky ang1, ang7, ang20, ang50, angBezChyby. Nič sa neresetuje, migrácia netreba.
- Žiadny tlak: vynechaný deň nič nestojí. Novinka v `NOVINKY` pod verziou 36 (číslo verzie ostalo 36 do vydania 3.0).
- Súbory: `anglictina.js` (nový, pridaný do `sw.js` a `zostav.js`), `appka.html`, `test.js` (nové skúšky). `zdroj\spusti.cmd test` OK, build OK, vyskúšané na emulátore.

Nezvládnuté / na rozhodnutie: ikony odznakov pre angličtinu sú existujúce (bublina, čiapka, koruna, terč), vlastné kresby nie sú. Obsahu je zhruba na 4 týždne bez opakovania slov, viac slov sa dá pridať riadkom do `ANG_SLOVA`.

## Etapa C verzie 3.0 (worktree festive-hodgkin-735aea, vetva claude/festive-hodgkin-735aea, nenasadené)

Hotové, v samostatných commitoch:
1. Medzery medzi bublinkami v správach (.dm-chat): gap 0, medzi správami 2 px, koniec skupiny 4 px, so srdiečkom 9 px.
2. Voľné písanie v správach: rodič ho zapne v profile dieťaťa v prehľade (časť Priatelia, tlačidlo Zapnúť voľné písanie). Správa má pole `x` (1 až 200 znakov);
   v `firestore.rules` ho povolí len ak majú v profile `pisanie: true` oba profily (odosielateľ aj príjemca). Obsah sa v appke neradí, rodič vidí správy v Posledných správach.
   `zdroj/pravidla-test.js` má 10 nových skúšok (57 z 57), port emulátora si berie z FIRESTORE_EMULATOR_HOST.
3. Vädnutie stromu (jemné): po dvoch vynechaných dňoch strom vädne (3 stupne: smädný, vädne, hnedý s hubami), hviezdičky na odomykanie hier ubúdajú
   (2 % denne, najviac 40 %) a drahé hry sa zamknú postupne. Prvý vynechaný deň sa nič nedeje. Nič sa nemení v `st.body`: je to len výpočet
   (`hnStupen`, `bodyHry`), po prvej téme sa všetko hneď vráti a ukáže sa oslava „Strom ožil“. Rodič to vypne v prehľade (nastavenie je len na tomto zariadení, `hnitie-<dieťa>`).
4. 24 nových tém (po jednej ku každej kategórii) v `temy.js` a `obrazky.js`.
5. 45 nových misií v `misie.js`: spolu 75, 5 na každý typ a úroveň, bez opakovania asi 25 dní.
`NOVINKY` doplnené (v 36). `VERZIA_APPKY` som nemenil, `index.html` som necommitoval (po zlúčení treba `build`).

Vedieť: voľné písanie nemá filter slov (pravidlá nevedia kontrolovať obsah), preto je za súhlasom rodiča pre oboch. Nastavenie vädnutia sa neprenáša medzi zariadeniami.
Pri zlúčení s etapou B bude konflikt hlavne v `zdroj/appka.html` (NOVINKY, okolie stromu) a v `temy.js`/`obrazky.js` (vložené tesne pred tému `farma`).

Doplnok etapy C: hry podľa veku. Appka vek pozná (`st.vek`, nastavuje sa pri tvorbe dieťaťa), nová voľba nebola treba. `HRY` má pole `len`: Bubliny s počtami len pre staršie dieťa, nová hra Koľko ich je? (`pocitaj`, cena 200 bodov, 5 kôl po 1 až 5 obrázkov, bez časovača, chybu sa dá opraviť) len pre malé. Zoznam hier, odznak Majster hier a nové hry používajú `HRY_VID()`. Rekordy ani postup sa nemenia.

## Vývoj: zlúčenie 3.0 (4. 11. 2026)

Etapa C (vetva claude/festive-hodgkin-735aea) zlúčená do `main` s etapami A a B. Konflikty len v `appka.html` (štatistika odznakov: `Ang.sucet()` aj `HRY_VID()`; `NOVINKY` v 36 spolu) a v tomto súbore. Verzia ostala 36 / 3.0.
`test` OK, `test:rules` 57 z 57 (na vlastnom porte 8290, lebo 8180 držal iný emulátor), `build` OK. Na emulátore: Domov, Misia dňa, Angličtina, Hry (Koľko ich je?), Priatelia, Ja bez chýb v konzole (len 404 na nejaký súbor, asi favicon).
NASADENÉ 4. 11. 2026 po súhlase vlastníka (push 20c360b, deploy hosting + pravidlá). Záloha zip na ploche. Neskúšané: odosielanie voľného písania a hnitie stromu naživo.

## Vývoj: 3.0.1 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Voľné písanie je automatické pre všetkých spárovaných priateľov (pravidlá už nepýtajú `pisanie`, pole ostáva v profile, ale nič nerieši; tlačidlo zapnúť/vypnúť v prehľade rodiča zmizlo, rodič môže vypnúť priateľov). Medzery v chate: srdiečko na bublinke prekrývalo ďalšiu bublinku, margin zväčšený (4/9/18 px), `flex: none`. `test` OK, `test:rules` 56 z 56, `build` OK. Nasadené (hosting aj pravidlá), záloha zip svet-za-3-minuty-3.0.1.zip na ploche.

## Vývoj: 3.0.2 (4. 11. 2026, NASADENÉ po súhlase vlastníka)

Skutočná príčina prekrývania bubliniek: text správy `.msg-t` bol inline `span` s paddingom, takže pri viacriadkovom texte sa pozadia riadkov prekrývali. Opravené `display: block`. Overené na rozlome dlhých správ. Nasadené, záloha svet-za-3-minuty-3.0.2.zip na ploche.

## Update 3.5, úloha A: dátový model, pravidlá, Cloud API, háčiky (nenasadené, verzia ostáva 38 / 3.0.2)

Plán: `side-session-notes\...\plan-3-5.md`. Hotové a zaradené, žiadna obrazovka ani vizuál (to B a C).
**Pozor, odchýlka od plánu:** kostry sú v koreni, nie v `zdroj/`: **`rodic-brana.js`** (B) a **`rodic-panel.js`** (C), tak ako `misie.js`, lebo `zdroj/**` je v `ignore` a na web by sa nedostali. Sú v `sw.js`, `zostav.js` (číslo verzie v URL), `test.js` a v `appka.html` ako `<script src>` pred hlavným skriptom.

Pravidlá: `rodiny/{uid}/rodic/profil`, `platnyRodic()`; `nastavenia` smie mať len kľúč `hnitie` (mapa ≤ 8), `pin.hash` 16 až 128, `ikona` r1..r6. `test:rules` 75 z 75 (19 nových). Pred hostingom najprv nasadiť pravidlá (`firestore:rules`).

Rozhranie (záväzné):
- Dáta: `Cloud.rodic = { nacitane, profil: null | {meno, ikona, pin:{sol,hash,iter}, nastavenia:{hnitie:{<idDieťaťa>:bool}}, verzia}, prepotvrdene }` (onSnapshot; resetuje sa pri zmene prihlásenia). `Cloud.dieta(id)`.
- Async API (pri chybe vyhodia `{code}`, text cez `chybaText`, ale ten je v module; v UI stačí `e.code`/vlastný text, alebo `try/catch` + toast): `Cloud.rodicVytvor({meno, ikona, pin})`, `Cloud.rodicOverPin(pin) -> bool`, `Cloud.rodicZmenPin(stary, novy)`, `Cloud.rodicPrepotvrdHeslom(heslo)` (Google účet: okno Googlu, heslo netreba), `Cloud.rodicObnovPin(novy)` (len do 5 min po potvrdení), `Cloud.rodicUloz({meno?, ikona?, nastavenia?})` (hnitie sa spája s existujúcim), `Cloud.rodicZmaz()`. PIN musí byť `^\d{4}$`. Obmedzenie pokusov (5 chýb = 30 s) nie je v API, robí ho B.
- `Rodic` (classic skript): `odomkni()`, `zamkni()`, `jeOdomknute()` (5 min nečinnosti; každé volanie predĺži), `chod(faza, id?)` (nastaví `st.faza`, `st.rodicDieta`, `render()`), `prevezmiLokalne()` (jednorazovo `hnitie-<id>` z localStorage do cloudu). Samo sa zamkne pri `Cloud.vyber`, odhlásení, zmene prihlásenia.
- Háčiky: `brany` dostane `RodicBrana.brany` aj `RodicPanel.views` (rodic*: fázy sa kreslia cez `renderBrana`, preto aj do `brany`; do `views` ide `RodicPanel.views` tiež). `brany.vyber` volá `RodicBrana.vyber(povodny)` (`povodny()` = pôvodný výber, premenovaný na `brany.vyberPovodny`; kostra vracia `povodny()`). Po `renderBrana` beží `RodicBrana.po()`. Klik: `if (RodicBrana.klik(b, d) || RodicPanel.klik(b, d)) return;` (len `button`, tesne pred `Misie.klik`).
- Fázy `st.faza`: `rodicTvorba`, `rodicPin`, `rodic`, `rodicDieta`, `rodicNastavenia`. Keď profil zmizne na inom telefóne, appka zo `rodic*` prejde na `vyber`.
- `hnitieZapnute()` nezmenené (to robí C).

Overené: `test`, `test:rules`, `build` OK. Neskúšané naživo: samotné PBKDF2/Firestore volania Cloud API v prehliadači a znovuprihlásenie (nie je na to obrazovka, skúsi D/B).

## Update 3.5, úloha B: obrazovky pred panelom (nenasadené, verzia ostáva 38)

Hotové v **`rodic-brana.js`** (v koreni, nie v `zdroj/`, tak ako to nechala A); `appka.html` sa nemenilo, žiadny nový háčik netreba. Štýly sa vkladajú z JS (`/* rodic-brana */`), ikony `IK.rodic1..6` (slnko, mesiac, strom, srdce, kľúč, domček) a `IK.pinZrus` sa dopĺňajú do `IK` pri prvom vykreslení. Ikona v `Cloud.rodic.profil.ikona` je `r1..r6`.
- `rodicTvorba`: meno (nepovinné, predvolene „Rodič“), 6 ikon, PIN 2x (kreslená klávesnica), potom `Cloud.rodicVytvor` -> `Rodic.odomkni(); Rodic.chod('rodic')`.
- `rodicPin`: klávesnica, trasenie pri chybe, po 5 zlých PIN-och pauza 30 s (len v pamäti, odpočet), „Zabudol som PIN“ -> heslo účtu (Google: okno Googlu) -> nový PIN 2x -> odomknutie.
- `vyber`: karta rodiča s jeho ikonou (`data-rodic-vstup`) alebo karta „Vytvoriť účet rodiča“ s prerušovaným okrajom (`data-rodic-novy`); keď rodič existuje, tlačidlo „Odhlásiť sa“ z výberu zmizne (odhlásenie patrí do nastavení rodiča, úloha C).
- Ostatné klik handlery: `data-rodic-ikona`, `data-rodic-dalej`, `data-rodic-spat`, `data-rodic-over`, `data-pin-cislo`, `data-pin-zrus`, `data-rodic-zabudol`.
Overené na emulátore: vytvorenie rodiča, zlé PIN-y, pauza, zabudnutý PIN so zlým aj správnym heslom, nový PIN, vstup. `test` a `build` OK. Neskúšané: Google variant obnovy PIN-u (popup), telefón/úzka obrazovka okrem krátkeho pohľadu.
Poznámka pre D: ak chce `tvorba`/`ja` posielať na vytvorenie rodiča, stačí `Rodic.chod('rodicTvorba')`.

## Update 3.5, úloha C: panel rodiča (nenasadené, verzia ostáva)

Súbor `rodic-panel.js` (v koreni) + malý refaktor v `zdroj/appka.html`.
- `RodicPanel.views.rodic` (karty detí: avatar, body, témy tento týždeň, séria, chyby; klik -> detail), `.rodicDieta` (`prehladRodica(d)`), `.rodicNastavenia` (zmena PIN-u, e-mail, odhlásiť, pridať/odstrániť dieťa, vädnutie stromu pre každé dieťa, odkaz na priateľov dieťaťa, hlas, plocha, zmazať profil rodiča, verzia). Tlačidlá Zamknúť (zamkne a ide na `rodicPin`) a Späť na výber (zamkne a ide na `vyber`). Zamknuté alebo bez profilu = presmerovanie (view aj klik). Klik handlery `data-rp-*`.
- `prehladHnitia(d)`, `prehladPriatelov(d)`, `prehladRodica(d)` berú dieťa (predvolene `st`). Ak je profil rodiča, tlačidlá v nich majú `data-rp-hnitie` / `data-rp-socvypni`, inak staré `data-hnitie-prepni` / `data-soc-vypni`.
- `hnitieZapnute(id = st.dietaId)` čítá `Cloud.rodic.profil.nastavenia.hnitie[id]` (ak kľúč existuje), inak localStorage. `Rodic.prevezmiLokalne()` sa volá raz pri prvom otvorení panela.
- Dotyky mimo môjho rozsahu (malé): `Cloud.rodicDietaOtvor(id)` / `Cloud.rodicDietaZavri()` za `Cloud.soc = Soc` (`socStart`/`nastavAktivne` sú v module, z `rodic-panel.js` nedostupné; otvor nastaví dieťa ako aktívne `st`, lebo `socData`/`socUlozProfil` píšu verejný profil podľa `st`), a riadok v `socZmena()` (v detaile dieťaťa prekreslí pohľad).
- Overené: `test`, `build` OK a dočasný test (zmazaný) s kartami, detailom, nastaveniami, prepínačom vädnutia a zamknutím. **Neskúšané vizuálne**: vstavaný prehliadač odmietol adresu 127.0.0.1, emulátor 5050 už bežal v inej session. Chýba kontrola vzhľadu (štýly `rp-*` sú v `rodic-panel.js`), PBKDF2 zmeny PIN-u naživo a pridanie/odstránenie dieťaťa naživo.
- Nie je: samostatné „vypnúť priateľov“ v nastaveniach (je v prehľade dieťaťa), blok RODIČ v `test.js` (D).

## Update 3.5, úloha D: zlúčenie a vydanie (3.5 NASADENÉ 2026-11-05)

- `main` obsahuje A + B + C (zlúčené, vetvy ostali). Konflikt bol len v `ODOVZDANIE.md`.
- Detský pohľad (`ja`): keď `Cloud.rodic.profil` existuje (`maRodica()`), zmizne `prehladRodica()` a karta Rodina je len „Zmeniť dieťa“ (+ plocha); bez rodiča karta „Vytvoriť účet rodiča“ (`data-rodic-novy` -> `Rodic.chod('rodicTvorba')`). V tvorbe postavičky sa „Odstrániť tento profil“ skryje, ak rodič existuje a nie je odomknutý.
- Sprievodca `SPR_RODIC`: nový krok `rodicucet` (len keď rodič neexistuje) s tlačidlom na tvorbu účtu rodiča; krok „Pre rodiča“ sa preskočí, ak rodič existuje.
- `VERZIA_APPKY` 39 (v repozitári už bola 38, nie 36/37), `VERZIA_NAZOV` 3.5, `NOVINKY`, cache `svet3-v3` v `sw.js`, blok RODIČ v `test.js`.
- Overené: `test`, `test:rules` (75/75), `build`; emulátor: nový účet -> sprievodca -> tvorba rodiča, PIN, panel s dieťaťom, detail, nastavenia, zlý PIN, obnova PIN-u heslom, nový PIN, detský pohľad s rodičom aj bez, zmazanie rodiča. Konzola bez chýb.
- Neoverené: Google obnova PIN-u (popup v tomto prehliadači nejde), vzhľad na telefóne, existujúci reálny účet s dátami.
- Nasadenie (po súhlase): `firebase deploy --only firestore:rules`, potom hosting (`zdroj\spusti.cmd deploy`), záloha zip na plochu, overenie na webe.
- NASADENÉ: najprv `firestore:rules`, potom hosting; web ukazuje verziu 3.5 a cache `svet3-v3`; záloha `Desktop\svet-za-3-minuty-3.5.zip` (tar.exe treba volať z `C:\Windows\System32`, z Git Bash sa použije GNU tar a zlyhá na `C:`). Neoverené naživo: prihlásenie na reálnom účte, Google obnova PIN-u.

## Update 3.5.1: pozvánka na účet rodiča (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- `RodicVyzva` v `zdroj/appka.html`: pri účte bez rodiča (`Cloud.rodic.nacitane`, bez profilu) sa na Domove raz za spustenie ukáže okno „Vytvor si účet rodiča“ (po Novinkách, nikdy počas hry, kvízu, sprievodcu). „Vytvoriť účet rodiča“ -> `rodicTvorba`, „Neskôr“ -> `S` kľúč `rodic-neskor` na 3 dni.
- `VERZIA_APPKY` 40, `VERZIA_NAZOV` 3.5.1, `NOVINKY`, cache `svet3-v4`, malé testy v bloku RODIČ.
- Overené: `test`, `build`, emulátor (okno sa ukáže, obe tlačidlá fungujú, odloženie drží).

## 3.6 úloha: obsah misií a angličtiny (len `misie.js`, `anglictina.js`; bez zmeny verzie, nenasadené)

- Misie: +51 nových (d16 až d25, p16 až p26, k16 až k25, c16 až c25, v16 až v25), spolu 126; na každý typ a náročnosť 3 až 4 nové. Pridané na koniec zoznamu.
- Duplicity: `p8` premenované „Tajomstvá tela“ (a prvé tvrdenie o kostiach nahradené mrkaním), `k12` „Susedovo okno“, `k11` prepracované na „Kamarát chce odpísať“ (pôvodné bolo to isté ako `k4`).
- Angličtina: +191 slov (spolu 344), nové skupiny `pocity` (Pocity) a `sport` (Šport a hry) v `ANG_SKUPINY`, +61 viet (spolu 121). Každé slovo vo vete je v `ANG_SLOVA` v tej istej skupine (skontrolované skriptom).
- Overené: `test`, `build`. Neoverené: vzhľad nových skupín v appke na emulátore (kód sa nemenil, test prešiel).

## 3.6 – úloha Angličtina (karta a rozklikávacie kvízy)
- Domov: karta „Angličtina na každý deň“ je väčšia, farebná, hojdá sa, má tlačidlo a stav „Dnes hotovo / Dnes ešte nie“.
- Pohľad Angličtina: mriežka kariet s postupným nábehom (denný kvízik, 12 skupín slov z `ANG_SKUPINY`, pôvodné lekcie). Skupinový kvíz = `Ang.otazky(den, extra, skupina)`, vždy bez bodov, hotovosť sa ukladá do `ang-<dieťa>.skup`. Test pokrýva všetky skupiny a oba vekové stupne.
- Súbor `anglictina.js` nezmenený. Verzia nezvýšená, nenasadené. Nevyskúšané očami na emulátore (len `test` a `build`).

## Update 3.6, čistenie profilu `ja` (NENASADENÉ, verzia ostáva 3.5.1)

Zmeny len v `views.ja` v `zdroj/appka.html` (+ krok sprievodcu, README):
- Odstránená karta „Hlas na čítanie“ z profilu (hlas ostáva v paneli rodiča, funkcie `hlasyHtml`, `data-hlas` a `Hlas` ostali, používa ich panel a čítanie tém).
- Karta „Zvuky“ sa ukazuje len na iPhone/iPad (tam je potrebná voľba Test 1/Test 2); inde zmizla (bola to len technická skúška a diagnostika).
- S rodičom: karta Rodina je len „Zmeniť dieťa“, zmizlo „Pridať appku na plochu“ a riadok s verziou a cloudom (to má panel rodiča). Licencia OpenMoji ostala.
- Bez rodiča: ostáva účet, stav uloženia, Zmeniť dieťa, Odhlásiť sa, Vytvoriť účet rodiča, Pridať na plochu, verzia, prehľad „Pre rodiča“.
- Vymazaný krok sprievodcu „Čítanie nahlas“; krok o rodine bez zmienky o odhlásení a ploche.
- Otvorené: bez rodiča sa už nedá zmeniť hlas (zmena len v paneli rodiča); skúška zvuku mimo iOS zmizla; vizuálne na emulátore neskúšané (`test` a `build` OK).

## Update 3.6: zlúčenie troch vetiev (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

- Zlúčené do `main`: misie a angličtina (`goofy-elbakyan`), karta Angličtiny a skupinové kvízy (`nifty-bhaskara`), čistejší profil Ja (`friendly-payne`). Konflikty len v `ODOVZDANIE.md`.
- `VERZIA_APPKY` 41, `VERZIA_NAZOV` 3.6, `NOVINKY` (viac angličtiny a misií, čistejší profil), cache `svet3-v5`. Okno pre rodiča z 3.5.1 je v tomto vydaní tiež (3.5.1 nebolo nasadené samostatne).
- Overené: `test`, `test:rules` 75/75, `build`; 126 misií, žiadne duplicitné `id` ani názvy; emulátor: karta Angličtina na Domove, obrazovka s 14 kartami, skupinový kvíz až do konca (zaškrtnutie), profil Ja bez rodiča (ostáva „Vytvoriť účet rodiča“) aj s rodičom (len „Zmeniť dieťa“, bez hlasu a prehľadu), konzola bez chýb.
- Neoverené: vzhľad na telefóne, samotné hranie jednotlivých nových misií, animácia kariet (videné len staticky), hlas na čítanie je teraz len v paneli rodiča.
- **3.6 NASADENÉ** (pravidlá, potom hosting; obsahuje aj 3.5.1). Web ukazuje 3.6, cache `svet3-v5`, záloha `Desktop\svet-za-3-minuty-3.6.zip`.

## 3.6.1 – prehľadnejší Domov (NENASADENÉ, čaká na súhlas vlastníka priamo v session)

Zmena len v `views.domov` a CSS (`.skupiny.rad`, `.acts.kompakt`) v `zdroj/appka.html`. `VERZIA_APPKY` 42, `VERZIA_NAZOV` 3.6.1, `NOVINKY` doplnené.
- Nové poradie: 1. Misia dňa (téma + misia), 2. Angličtina, (karta „Appka na ploche“, ak sa ukazuje), 3. Kvízy ako menšie tlačidlá (2x2 pre staršie deti, popis len keď je prestávka), 4. Tento týždeň a strom, 5. Režim do auta (kratší text), 6. Ďalšia odmena, 7. Oblasti tém v jednom posúvacom riadku, 8. Objavujte ďalej.
- Zmizla len bublina so sovičkou dole na Domove (text duplikoval Režim do auta; sovička ostáva v témach a v oknách).
- Nič sa nezmazalo: oblasti a kategórie sú aj v Témach, kvízy ostali, hry a odznaky nezmenené. Kroky sprievodcu majú cieľ `.hero`, `.tyzden`, `.auto-karta`, `.acts` (stále existujú), len ich poradie na obrazovke je iné než poradie krokov.
- Overené: `test`, `build`, emulátor na šírke 390 px (poradie, výšky, bez vodorovného posunu). Neoverené: tablet, šírka 360, ťažký kvíz a výzva vizuálne (starší vek), tmavý stav „Dnes hotovo“; snímky obrazovky v paneli boli nespoľahlivé. V konzole len 404 na nejaký zdroj (emulátor), nie z tejto zmeny.
- **3.6.1 NASADENÉ** (pravidlá + hosting), záloha `Desktop\svet-za-3-minuty-3.6.1.zip`.

## Oprava: plynulé vyhodnotenie v kvíze angličtiny (NENASADENÉ, verzia nezmenená)

- Príčina: po kliknutí na odpoveď sa volal `render()`, ktorý celý `main` prekreslil a `.anim > *` znova spustil vstupnú animáciu všetkých kariet, preto to blikalo.
- Oprava v `Ang` (`zdroj/appka.html`): `Ang.uprav()` len prepne triedy `ok`/`bad` a `disabled` na tlačidlách, pokrok a vymení pätičku (`Ang.pata()`: reakcia, vysvetlenie, Ďalej). Farby sa menia cez CSS `transition` na `.ans`. `Ang.dalsia()` pred ďalšou otázkou krátko (160 ms) vyblednie `main.ang-mizne`, potom `render()`. Pri `prefers-reduced-motion` ide hneď.
- Body, hviezdičky a postup nezmenené. V `test.js` je `matchMedia` pre reduced-motion `true`, aby test (synchrónny) nečakal na časovač.
- Overené: `test`, `build`, v prehliadači: po zlej aj správnej odpovedi ostal ten istý uzol otázky (bez prekreslenia), objavila sa reakcia/vysvetlenie/Ďalej, Ďalej prešiel na 2. otázku. Neoverené: pohľad očami na živej animácii, telefón.

## Priateľov zapína a vypína len rodič (NENASADENÉ, bez zvýšenia verzie)

- `zdroj/appka.html`: v karte Priatelia už nie je tlačidlo „Zapnúť priateľov“, len vysvetlenie „Priateľov zapína rodič“ (bez rodiča s ponukou „Vytvoriť účet rodiča“). Zmazané obslužné vetvy `socZapni` a `socVypni`. `prehladPriatelov`: s rodičom tlačidlá len v paneli rodiča (nové `data-rp-soczapni` v `rodic-panel.js`), bez rodiča len text a „Vytvoriť účet rodiča“. Existujúci zapnutí priatelia ostali, nič sa nemazalo.
- Test v `zdroj/test.js` (blok „priatelia: …“). Overené `test`, `build`; emulátor neskúšaný.
- Obchádzka: `firestore.rules` nerozlíšia dieťa od rodiča (obaja sú prihlásení účtom rodiny), preto je to len v rozhraní. Dieťa technicky vie zmeniť `profily/{id}.zapnute` cez konzolu prehliadača alebo ak rodič zámok panelu nechá odomknutý. Pravidlá sa nemenili.

## 3.6.2 – zlúčené opravy (NENASADENÉ, čaká na súhlas vlastníka priamo v session)
- Zlúčené do `main`: angličtina bez prekresľovania po odpovedi (`1f32fb5`) a priateľov zapína len rodič (`b99cf49`). Konflikty len v `ODOVZDANIE.md`. `VERZIA_APPKY` 43, `3.6.2`, cache `svet3-v6`, `NOVINKY` doplnené, `index.html` zostavený.
- Overené: `test`, `build`; emulátor 1280 px: v angličtine zlá aj správna odpoveď bez výmeny prvkov na stránke; profil dieťaťa bez rodiča nemá prepínač (text „najprv si vytvorte účet rodiča“); panel rodiča: prehľad dieťaťa má Zapnúť/Vypnúť priateľov a funguje.
- Neoverené: profil dieťaťa s rodičom očami, tablet, 360 px, staršie dieťa, vizuálne „bez poskoku“ (len kontrola DOM), `test:rules` (výstup nejasný, pravidlá sa nemenili). Konzola: len chyby spojenia z emulátora.
- **3.6.2 NASADENÉ** (hosting, pravidlá, auth), push na GitHub, záloha `Desktop\svet-za-3-minuty-3.6.2.zip`. Živý web ukazuje 3.6.2, cache `svet3-v6`; v konzole jedna 404 na nejaký zdroj (rovnaká sa objavovala aj na emulátore).

## 3.6.3 – Tento týždeň úplne hore (NENASADENÉ)
- `views.domov`: karta „Tento týždeň“ so stromom je teraz prvá, nad Misiou dňa. Verzia 44 / 3.6.3, cache `svet3-v7`, `NOVINKY`. Overené: `test`, `build`, poradie v kóde; na emulátore nevidené.
- **3.6.3 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.6.3.zip`.

## 3.7 – pozadie appky v profile (NENASADENÉ)
- `POZADIA` + `Pozadie` v `zdroj/appka.html`: 6 farebných pozadí (Nebo, Ružová, Lúka, Slnko, Fialová, More), karta „Pozadie appky“ v profile Ja pod odznakmi. Mení `--fon` a `--b1..b4` (škvrny). Ukladá sa v `localStorage` kľúčom `pozadie-<id dieťaťa>`, teda len na tomto zariadení a zvlášť pre každé dieťa (do cloudu sa nesynchronizuje). Verzia 45 / 3.7, cache `svet3-v8`.
- Overené: `test`, `build`, emulátor: ťuknutie zmení premenné, škvrny a uloženie, kontrola šírky. Neoverené: farba samotného podkladu na snímke (prechod sa v skrytom paneli nedokončil), telefón/tablet, chod po výmene dieťaťa, vzhľad kariet pri jednotlivých pozadiach.
- **3.7 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.zip`.

## 3.7.1 – plynulé pozadie (NENASADENÉ)
- Výber pozadia už neprekresľuje obrazovku (mení len premenné a `aria-pressed`). Farby `--fon`, `--b1..b4` sú registrované cez `@property` a `:root` má prechod 0,7 s, takže sa zmena plynulo prelína. Verzia 46 / 3.7.1, cache `svet3-v9`.
- Overené: `test`, `build`, emulátor: karta sa pri výbere nevymení (ten istý prvok), farba sa zmení. Neoverené: samotná plynulosť okom (pane je skrytý, medzihodnota sa nezachytila), telefón.

## 3.7.2 – bez blikania v misiách a kvízoch, Čo je nové po sovičke (NASADENÉ spolu s 3.7.1)
- Nová funkcia `morph(a, b, koren)` a `render(true)`: tiché prekreslenie porovná nový HTML s obrazovkou a zmení len rozdiely (nezmenené prvky ostanú, neprehrajú sa animácie). Používa ho Misia (zlá odpoveď, Keby, indície, výber výsledku, náročnosť) a `renderFlow(false)` (vyhodnotenie odpovede v kvíze témy). Ostatné `render()` sa nemenili.
- Okno „Čo je nové“ čaká, kým úplne zmizne `#uvod` (úvodná obrazovka so sovičkou), potom +350 ms.
- Overené: `test`, `build`, emulátor: zlá odpoveď v misii zachová banner aj tlačidlá (rovnaké prvky), pribudne `bad` a reakcia; v kvíze témy sa po odpovedi zachoval horný pás aj odpovede; Čo je nové sa objavilo bez úvodnej obrazovky. Neoverené: samotné splynutie úvodnej obrazovky a okna naživo (zachytené len stavy), iné typy misií (indície, pravda/lož), telefón.
- **3.7.1 a 3.7.2 NASADENÉ naraz**, push, záloha `Desktop\svet-za-3-minuty-3.7.2.zip`.

## 3.7.3 – téma dňa 1, misia 2 (NENASADENÉ)
- `kartaMisie` v `zdroj/appka.html`: číslo 1 = Téma dňa (tlačidlo, zvýraznená žltým a prerušovaným rámom, kým nie je prebratá; po téme zelená s ✓), číslo 2 = Misia (zamknutá a šedá „po téme dňa“, nedá sa ťuknúť, kým téma nie je hotová; potom zvýraznená a klikateľná). Čísla ostávajú vždy. Verzia 48 / 3.7.3, cache `svet3-v11`.
- Dôsledok: kým dieťa neprebralo tému dňa, nedostane sa do misie z Domova. Misia je dostupná ešte z karty na konci témy.
- Overené: `test`, `build`, emulátor (stavy pred a po téme, zamknutá karta nie je tlačidlo). Neoverené: vzhľad na snímke (panel bol skrytý), telefón.

## 3.7.3 NASADENÉ (záloha `Desktop\svet-za-3-minuty-3.7.3.zip`) a 3.7.4 – angličtina: Ďalej bez rolovania (NENASADENÉ)
- 3.7.4: po správnej odpovedi v angličtine je tlačidlo Ďalej v pevnom páse (`.ang-dalej-bar`, fixed) hneď nad dolným menu; odsadenie `.ang-pad`, výška menu sa berie z `--nav-v` (nastavuje `render()`). Pás nemá animáciu `rise` (inak by sa posunul). Verzia 49 / 3.7.4, cache `svet3-v12`.
- Overené: `test`, `build`, emulátor 390x700: tlačidlo je viditeľné bez rolovania nad menu (566 až 621, menu od 631). Neoverené: tablet, veľmi nízke obrazovky, dlhé vysvetlenie.
- **3.7.4 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.4.zip`.

## 3.7.5 – hláška „Skús inú možnosť“ hore, Čo je nové spoľahlivejšie (NASADENÉ)
- Angličtina (`.ang-rea`) a misie (`.misia-rea`): hláška po zlej odpovedi je teraz nad odpoveďami, v stálom prázdnom mieste (prázdne sa skryje), takže nič neskáče a netreba rolovať. Odpovede ostávajú tie isté prvky (bez blikania).
- `Novinky.skontroluj`: verzia `videl-verziu` sa zapíše až keď sa okno naozaj ukáže (nie hneď), okno čaká na zmiznutie `#uvod` (po 4,5 s ho zavrie samo, po 6 s ukáže tak či tak), chyba pri zobrazení sa zaloguje. `RodicVyzva` počká na Novinky (`Novinky.caka`). `test.js` riadok 233 prispôsobený (kontroluje `Novinky.caka`).
- Príčinu, prečo okno u vlastníka „vôbec nevyskočilo“, som nenašiel istotou: v emulátore sa ukázalo (po 0,8 s s 10 položkami). Možné príčiny sú čakanie na úvodnú obrazovku alebo skoré zapísanie verzie. Ak sa ani teraz neukáže, treba zistiť, aký stav (účet, dieťa, rodič) appka má pri otvorení.
- Verzia 50 / 3.7.5, cache `svet3-v13`. Overené: `test`, `build`, emulátor (angličtina, misia, Čo je nové). Neoverené: telefón, PWA po aktualizácii.
- **3.7.5 NASADENÉ**, push, záloha `Desktop\svet-za-3-minuty-3.7.5.zip`.

## 3.7.6 – výber štýlu pozadia (NENASADENÉ)
- Karta Pozadie v profile `ja`: hore tri štýly (Animované, Jednofarebné, Jemný vzor, kreslené SVG ikony), pod nimi farby. Animované a Jemný vzor používajú pôvodných 6 tém (Nebo…More), Jednofarebné 8 pastelov (`FARBY`: Mäta, Obloha, Broskyňa, Citrón, Levanduľa, Ružová, Mrak, Večer – najhlbšia).
- Ukladanie len v localStorage na zariadení, zvlášť pre dieťa: `svet3:pozadie-styl-<id>` a `svet3:pozadie-farba-<id>` (téma ostáva `pozadie-<id>`). `firestore.rules` sa nemenili. Predvolené Animované; pri `prefers-reduced-motion` predvolene Jemný vzor.
- CSS cez `html[data-fon-styl]`: farba = `.blobs` skryté (žiadna animácia ani škvrny), vzor = škvrny skryté a čmáranice stoja. Hry: `body.hra-rezim .blobs` ostáva ako predtým.
- Pravý tmavý režim nie je: appka je zámerne svetlá (tmavý text na kartách). „Tmavý variant“ je preto Večer, hlbšia levanduľová (#DCD9F6).
- Verzia 51 / 3.7.6, cache `svet3-v14`. Overené: `test`, `build`, emulátor 390 px (výber štýlu a farby, ukladanie, kontrast textu mimo kariet na Domov/Témy/Hry/Priatelia/Ja pri Večer ≥ 4,4). Neoverené: kvízy, misia, strom, správy pri každej farbe očami, telefón, PWA po aktualizácii.

## 3.8 – oprava A: bezpečnosť a rodič (NENASADENÉ, verziu zvýši zlúčenie)
- Postavička priateľa (XSS, bugy-ucty 1): `postavicka()` v `obrazky.js` prepustí farby len ako `#RRGGBB`. `firestore.rules` má `platnyAvatar` (kľúče, typy, dĺžka, znaky) pre deti, profily aj žiadosti. Staré dokumenty s inými hodnotami by sa už nedali uložiť; ak niektoré dieťa uložilo nejakú inú hodnotu postavičky, treba to overiť na ostrej databáze.
- Pravidlá: kontrola veľkosti `poradie`/`verzia`, formát `kod`; voľné písanie (`x`) sa pošle len keď majú `pisanie` oba profily (bugy-vzhlad 1). Mŕtvy kód `pisanie()` sa teraz používa. Test: `zdroj/pravidla-test.js` (85 prípadov, prešlo).
- Formulár písania v rozhovore je len keď majú písanie zapnuté obe deti. Filter `socKontrola` (`appka.html`): nadávky aj s bodkami/číslami/opakovaním, telefón, e-mail, odkaz. Zablokovaný text sa neodošle a uloží sa na zariadení (`soc-zablok-<id>`), rodič ho vidí v prehľade dieťaťa („Zablokované správy“). Prijatá správa s nadávkou sa skryje. Filter je jednoduchý, nie dokonalý.
- Rodič: zámok sa zruší pri každom odchode z `rodic*` fáz (`Rodic.chod`), pri Späť z tvorby, pri vymazaní dieťaťa; po 5 min sa odomknutý panel sám zakryje (interval 15 s); „Odhlásiť sa“ v Nastaveniach ide cez `data-rp-odhlas` (kontrola zámku).
- PIN: počet omylov a pauza sú v `localStorage` (`rodic-pin-<uid>`), každá ďalšia séria zdvojnásobí pauzu (30 s až 1 h); nové PIN-y majú 300 000 kôl PBKDF2 (staré si nesú svoje `iter`). Vytvorenie účtu rodiča najprv overí na serveri (`getDocFromServer`), že profil neexistuje; prázdna snímka z pamäte sa ignoruje.
- Zabudnutý PIN: Google okno s `prompt: 'login'` (musí sa prihlásiť znova), pole hesla bez automatického dopĺňania. OBMEDZENIE: ak je zariadenie prihlásené účtom rodiny a dieťa pozná heslo (alebo ho dopĺňa správca hesiel), PIN sa vyresetovať dá. Úplná ochrana by si vyžadovala samostatný účet rodiča; nerieši sa.
- Nové dieťa z výberu a zmena veku existujúceho dieťaťa vyžadujú odomknutého rodiča; v Nastaveniach rodiča je pri každom dieťati „Upraviť“ (meno, vek, postavička). Mazanie dieťaťa v tvorbe tiež kontroluje zámok.
- `firebase.json`: `AGENTS.md` v `ignore`.
- Nezmenené, len obmedzenie: pravidlá nerozlišujú rodiča a dieťa (rovnaký účet), kód priateľa je uhádnuteľný (≈23 bitov). Netýka sa tejto opravy.
- Neoverené v prehliadači: celý tok v emulátore (port 5050 používal niekto iný), Google okno `prompt: login`, telefón.

## 3.8 oprava B – údaje a účty (NENASADENÉ, bez zvýšenia verzie)
- Opravené (`bugy-ucty` č. 7, 8, 9, 12, 13, 14, 16, 17, 18; `bugy-jadro` č. 4): zmazané dieťa sa nevráti zo starého `pokrok/<uid>` (príznak `pokrok-hotovo-<uid>` v localStorage, nič sa nemaže z cloudu); starý lokálny pokrok (`STARY`) dostane len prvý účet na zariadení (`stary-hotovo`); chybová obrazovka `chybaNacitania` po 12 s alebo pri chybe čítania, s „Skúsiť znova“ a „Odhlásiť sa“; „Pochváliť sa“ cez `allSettled`; `socZmaz` najprv zmaže priateľstvá na oboch stranách; zápis profilu rodiča má limit 8 s a `S2.pracuje` sa nuluje; vädnutie sa zrkadlí do localStorage (aj pri `rodicZmaz`); „videné“ podľa dieťaťa; po odhlásení sa vynuluje `st`, `rodic-neskor` je podľa uid; `prevodStareho` kontroluje, že používateľ sa nezmenil; `visibilitychange`/`pagehide` volajú `Cloud.ulozHned()`.
- Nerobené: čistenie IndexedDB po odhlásení (`terminate`/`clearIndexedDbPersistence`) – hrozí strata neodoslaných zápisov a appka by potrebovala reload. Medzizariadeniový príznak prenosu `pokrok` (pravidlá nemeniť): príznak je len lokálny.
- Neoverené v emulátore ani offline. Overené: `test`, `build`, syntax skriptov.

## 3.8 oprava C – hry a angličtina (NENASADENÉ, verzia nezvýšená)
- Nálezy z `bugy-hry.md`: opravené č. 1, 2, 3, 5, 6, 7, 8, 9, 10. Č. 4 neopravené.
- Č. 1 Sova: `mav`/`sovaStart` nereštartujú pri `zivoty <= 0`, `Hra.koniec` nastaví `beh = false`.
- Č. 2: `ang-mizne` sa zloží vždy na začiatku časovača v `Ang.dalsia` a aj v `go()`.
- Č. 3 a 5: v `Ang.otazka/veta` sa medzera nepýta pri skupinách farby, čísla, pocity a pri časových slovách okrem week, wind, birthday. Zdroj zlých možností je `W` (podľa veku), `ANG_SLOVA` len keď `W` v skupine nemá aspoň 3. Do čísel pribudli 2 ľahké vety.
- Č. 6 `manth`. Č. 7: veta o rukách má slovo `wash`, veta o prstoch `ten`.
- Č. 8: `zostav.js` robí reload po novej verzii až keď nebeží hra, kvíz ani flow (kontrola každých 5 s). Č. 9: `sw.js` v zálohe použije aj `pamat` (inú verziu súboru).
- Č. 10: Chytaj hviezdičky a Bubliny nepočítajú čas pri skrytej karte; Sova pri zmene rozmerov plátna prepočíta ihrisko.
- Č. 4 (body za angličtinu raz za deň na viacerých zariadeniach): `ang-<id>` nie je v `SYNC`; oprava chce zmenu synchronizácie (a pravdepodobne `firestore.rules`), preto nechané.
- Overené: `test`, `build`. Neoverené: emulátor, telefón, otočenie displeja, skrytá karta.
- Cache `sw.js` ostáva `svet3-v14` (verziu zvýši zlúčenie).

## 3.8 oprava D – jadro a vzhľad (bez zvýšenia verzie, nenasadené)
- Jadro (`bugy-jadro.md`): č. 1 oslava len pri víťazstve (+ ochrana `if (!box) return`), č. 2 „téma dňa prebratá“ podľa `st.kedy[t.id] === dnes`, č. 3 história dní sa ukladá do 400 (pravidlá povoľujú 400), č. 5 odznaky počítajú len témy vlastného veku bez angličtiny, č. 6 „Zahrať si ešte raz“ hrá dnešnú misiu (`dnesMisia`) a pri náhľade nič nezapisuje do `hotove`, č. 8 `dokonciAuto` nenastavuje `hnPredDnes`, č. 9 pauza kvízu sa zamkne hneď pri prehre, č. 10 skloňovanie hviezdičiek, č. 11 plávajúci text „Správne!“ namiesto „+10“, č. 12 týždeň cez `setDate`. Nerobil som č. 4 a 7.
- Vzhľad (`bugy-vzhlad.md`): č. 3 a 4 `min-width:0` (rebríček, žiadosť), č. 5 pri písaní/nízkom okne sa schovajú nálepky a vety, č. 6 `chipKontrast()` + MutationObserver pridá `.tmavy` svetlým štítkom, č. 7 `.search.bez-lupy`, č. 8 `min-height:44px` pre vety a filtre, č. 9 od 600 px sa rady zalamujú, č. 10 kreslené ikony v `obrazky.js` (odpad, obdobia), č. 11 text „sú v ťažšej úrovni“, č. 12 kód priateľa bez `maxlength` 9, č. 14 `oznacVidene` ukladá čas poslednej správy (čas servera).
- Overené: `node zdroj/test.js`, `node zdroj/zostav.js`. Neoverené: vzhľad v prehliadači (emulátor používal niekto iný), snímky 360/390 px, reálna klávesnica. Odkazy „Skúsiť tiež“ a OpenMoji (č. 8) som nemenil. `index.html` je prebuildovaný, pri zlúčení s inými vetvami ho treba zostaviť znova.

## 3.8 – zlúčenie A, B, C, D a vydanie (NASADENÉ: pravidlá aj hosting, web ukazuje 3.8; záloha zip na ploche)
- `main` = verzia 52 / 3.8 (cache `svet3-v15`), zlúčené po poradí A, B, C, D; konflikty v `appka.html` a `ODOVZDANIE.md` vyriešené ručne (importy `getDocs`+`getDocFromServer`, príznak `pokrok-hotovo`, kontrola cache pri profile rodiča, `bez-lupy`, limit 400 dní).
- NÁJDENÁ CHYBA pri skúške na emulátore: pravidlo z vetvy A `d.poradie <= 100` zamietlo každé uloženie dieťaťa (appka posiela `poradie: Date.now()`), dieťa sa neuložilo a appka sa vrátila na tvorbu. Opravené na `<= 10000000000000`, pridaný test v `pravidla-test.js` (86 z 86). BEZ TEJTO OPRAVY NENASADZOVAŤ PRAVIDLÁ.
- Overené: `test`, `build`, `test:rules` (86/86), emulátor 390 px: nový účet, vytvorenie dieťaťa, Domov, Témy, Hry, Priatelia, Ja, vytvorenie rodiča a PIN, zámok panela po odchode.
- NEOVERENÉ: existujúci účet bez rodiča, voľné písanie s filtrom, správy a priatelia (treba dva účty), angličtina bez priesvitnosti, hra Sova, pozadia, snímky, Google okno. Text na Priateľoch stále hovorí „môžu písať aj vlastné slová“, hoci písanie zapína až rodič.
- Neopravené z auditu: `bugy-ucty` 6 a 10, `bugy-hry` 4 (podľa zadania), čistenie IndexedDB po odhlásení, rodič a dieťa sú v pravidlách ten istý účet.

## Bez blikania 1 – jadro (render, spúšťače, animácie; nenasadené, verzia nezvýšená)
- Príčina: `render()` pri každom volaní zahodilo celý `main.innerHTML` (160 uzlov na domove), znova sa spustili vstupné animácie `.anim`, zmizol fokus a rozpísaný text a scroll sa orezal. Volalo ho ~58 miest (Firestore `onSnapshot` cez `prevezmi`/`socZmena`, vek, zvuky, nastavenia).
- Oprava: `render()` si značí obrazovku (`main.firstElementChild._rk` = pohľad + priateľ). Tá istá obrazovka sa prekreslí potichu cez `morph` (bez animácií, scroll, fokus aj výber ostanú). Nová obrazovka alebo `go()` (nastaví `Render.nova`) sa vykreslí celá s animáciou. Iné renderery (`renderBrana/Auto/Hra/Flow`) prepíšu `main`, takže značka zmizne sama a nič v nich sa nemenilo.
- Témy: vyhľadávací input má jeden poslucháč (`_hl`), `fillTemy` neprepisuje nezmenený zoznam, `morph` zoznam nevyprázdňuje. Chat priateľa sa pri tichom prekreslení nescrolluje nadol, ak je dieťa hore.
- Pozadie: štýl (animované/jednofarebné/vzor) sa prepína stmavením (`opacity`), nie `display:none`. Zmena farby už mala prechod (`@property`).
- `zostav.js`: nová verzia z `sw.js` obnoví stránku až keď dieťa odíde z karty (alebo 30 s nič nerobí) a nie je v hre/kvíze/písaní/bráne; predtým obnova nastala priamo pred očami.
- Počítadlo prekreslení: `Render.pocet` v konzole. Meranie (emulátor, domov, 10x `render()`): pred 160 odstránených a 160 pridaných uzlov, po 0 a 0; Témy s fokusom a scrollom: 50 -> 0 odstránených, fokus aj výber ostali.
- Neoverené: plynulosť prechodov očami (karta prehliadača bola skrytá, prechody sa nehýbali), telefón, priatelia/chat s reálnymi dátami z Firestore, reálne obnovenie po novom `sw.js`. Brány, hry, kvízy a rodič sa nemenili.

## Bez blikania 2 – kvízy, hry, Misia, angličtina (bez zvýšenia verzie, nenasadené)
- Kvíz/téma, angličtina a Misia dňa už mali plynulé vyhodnotenie (`morph`, `Ang.uprav`, `render(true)`); príčiny blikania ostali inde:
  - Hry „Koľko ich je?“ a „Hádaj tému“: po každej odpovedi sa celý obsah kola vymenil cez `innerHTML` (obrázky znova vyskočili). Teraz `obnovKolo()` v tom istom kole zmení len farbu tlačidla (`morph`), nové kolo sa vymení s jemným vyblednutím (`.kolo-nove`).
  - `render(true)` (Misia, tichá obnova) nechával na `main` triedu `anim`, takže vymenené prvky prehrali vstupnú animáciu; teraz sa trieda pred `morph` odoberie.
  - Ďalšia otázka/krok toku: horná lišta sa už nevymieňa (pruh pokroku sa plynulo posunie), `.fnext`, `.flow-pad` sa nehýbu (trieda `flow-dalej`), mení sa len obsah pod lištou.
- Overené: `test`, `build`, v prehliadači (statický server, bez prihlásenia): odpoveď v kvíze pridá len `.fbk`, `.step` ostane, lišta ostane; hra „Koľko ich je?“ nevymení pole pri zlej ani správnej odpovedi, nové kolo ho vymení.
- Neoverené: snímky v rýchlom slede, Lietajúca sova a Bubliny s počtami (nemenil som, nové bubliny sa objavia bez animácie), telefón. Emulátor na 5050 obsluhoval niekto iný, preto skúšané na vlastnom statickom serveri.

## Bez blikania 3: brány, rodič, správy (vetva claude/gifted-hellman-02b678, nad 3.8)
- Príčina: nová správa, snímka z cloudu aj klik v paneli rodiča vymieňali celý `innerHTML` (znovu sa prehrali animácie `rise` a `pop`, vynuloval sa scroll a polia).
- Nová funkcia `renderTicho()` (appka.html pri `renderBrana`): v tej istej fáze brány urobí `morph` namiesto výmeny. Použitá v PIN kroch, v paneli rodiča (potvrdenie odstránenia, zapnutie priateľov, zmena PIN), pri snímkach `rodiny/.../deti` a `rodic/profil`. Výber detí sa neprekreslí, ak sa snímka líši len metadátami (`Cloud.podpisVyberu`).
- Rozhovor: `socZmena` robí `morph` cez `#chat`, pribudne len nová bublina. Zoznam priateľov: `render(true)`. Zmena veku v profile: `render(true)`. Zmena pozadia: `morph` na rade tlačidiel.
- `RodicBrana.po()` je idempotentné (WeakSet), lebo sa volá aj po tichom prekreslení.
- Neoverené v prehliadači (na 5050 bežal cudzí emulátor). Nerobené: náhrada písma (Google Fonts `display=swap`), úvodná obrazovka, okná Novinky a Vytvor si účet rodiča (už sa plynulo objavujú cez `osIn`).

## 3.9 – zlúčenie vetiev bez blikania (NASADENÉ: hosting, pravidlá nezmenené, web ukazuje 3.9, cache svet3-v16; záloha zip na ploche)
- Zlúčené po poradí: 1 centrálne prekresľovanie (`c04d14a`), 2 kvízy/hry/angličtina (`b0c498d`), 3 brány/rodič/správy (`08e0a2c`). Konflikt v `appka.html` pri `render()` vyriešený: platí tiché prekreslenie vetvy 1, z vetvy 2 ostalo len `classList.remove('flow-dalej')`. Vetva 3 sa zlúčila bez konfliktu v kóde (`renderTicho` pre brány, `render(true)` v `socZmena`).
- `VERZIA_APPKY` 53 / `3.9`, `NOVINKY` v:53, cache `sw.js` `svet3-v16`. Pravidlá sa nemenili (`test:rules` netreba). `index.html` zostavený cez `build`.
- Overené: `test` OK; emulátor 1024 px (nový účet, dieťa): prechody Domov/Témy/Hry/Ja a prechod do účtu rodiča bez prázdnej obrazovky; opakované `render()` na tej istej obrazovke = 0 odstránených uzlov a scroll ostal; odpoveď v kvíze téme a v angličtine bez prekreslenia (po odpovedi 0 uzlov), zmena pozadia bez blikania. Konzola: len 404 `a/zoznam.json` (emulátor) a „unknown error fetching script“, nie nové.
- NEOVERENÉ: reálne snímky očami, telefón, priatelia/chat s dvoma účtami, PIN a panel rodiča s existujúcim rodičom, voľné písanie a hry podľa veku, obnova po novom `sw.js`. Skripty `spusti.cmd test` sa v tejto session zasekli na stdin, test sa spustil priamo cez `node zdroj/test.js`.
- Nasadenie až na pokyn vlastníka „nasaď 3.9“: pravidlá nie, hosting, push, záloha zip, kontrola webu.

## 4.0 A – okruh týždňa a história dní (vetva claude/verzia-4-0-a-1ce431, nenasadené, verzia nezvýšená)
- Nový súbor `tyzden.js` (zaradený do `sw.js`, `zostav.js`, `test.js`, `appka.html` za `misie.js`). Globálny objekt `Tyzden`: `okruhy()` -> `[{id,nazov,ikona}]` (prvý `zmiesany`, potom 4 `SKUPINY`: priroda, ludia, svet, veda; `ikona` je SVG reťazec), `vybrany(dieta?)`, `nastav(id,dieta?)`, `dni(dieta?)` -> 7 x `{datum,den,jeDnes,jeBudúci(aj jeBudici),temaId,hotovo}` (Po až Ne aktuálneho týždňa), `temaDna(datumISO,dieta?)` -> id, `otvor(datumISO)` (spustí `startTema`; budúci deň nepustí, vráti false).
- Téma dňa je vzorec: Zmiešaný = `TV()[číslo dňa % počet]` (rovnako ako doteraz, nič sa nemení existujúcim účtom); okruh = to isté nad témami danej oblasti. Preto je stabilná aj pre dni bez spustenia appky. `temaDna()` v appka.html teraz volá `Tyzden`.
- Ukladanie: len localStorage `svet3:tyzden-okruhy-<id dieťaťa>` (zoznam zmien `{od,id}`), bez cloudu, `firestore.rules` nezmenené. Zmena platí od dnes do nedele; minulé dni ostávajú, ako boli; od pondelka je znova Zmiešaný. Rodič to v prehľade zatiaľ nevidí (nerobené).
- Texty „Téma dňa“ do Domova dopíše session B; stará „Misia dňa“ v appka.html ostala (nesiahal som na vzhľad).
- Overené: `node zdroj/test.js` OK (nový blok TYZDEN), `zostav.js`. Neoverené: v prehliadači, telefón, zmena veku dieťaťa v strede týždňa môže zmeniť pool (témy dní sa vtedy prepočítajú). Pozn.: proces testu sa po „OK“ ešte ~100 s neukončí (pôvodný stav?).

## Verzia 4.0, časť B: nový Domov (session v40-vzhlad)

Hotové vo vetve `claude/verzia-4-0-b-e5fffa`, nenasadené, verzia sa nezvyšovala (to urobí zlučovanie 4.0).
- „Misia dňa“ sa všade volá **Téma dňa** (karta, nálepky, Novinky, odznak, sprievodca). Typy hier ostali.
- Domov: Téma dňa (hero s misiou ako časť 2) a Angličtina v spoločnom žltom bloku, potom karta **Tento týždeň** (7 dní ako tlačidlá, minulé a dnešok otvoria tému dňa, budúce sú jemne zamknuté, tlačidlo **Okruh**, séria, strom), Ďalšia odmena, Appka na ploche, karta **Objavuj** a malé odkazy Režim do auta a Odznaky.
- Nový pohľad `objavuj` (`views.objavuj`): kvízy, Iná téma, Oblasti tém a Objavujte ďalej presne ako predtým. Spodná lišta sa tvári, že je to Domov. `test.js` kontroly „Znova o“ idú na `objavuj`.
- Okno Okruh: `Okruh.ukaz()`, voľby z `Tyzden.okruhy()`, výber cez `Tyzden.nastav(id)` a jedno tiché `render(true)`.
- Rozhranie k session A: `TY()` = `window.Tyzden` alebo záložná `TyzdenZaloha` (v `appka.html` pred `views`); Domov berie dnešnú tému z `tD()` = `TY().temaDna(dnes)`. Pri zlučovaní: ak A nezmení globálne `temaDna()`, tlačidlá „Strom, Poďme na tému dňa“ a `Auto`/`Sprievodca` stále používajú staré `temaDna()`; treba ho nechať ukazovať na `Tyzden.temaDna(dnes)` (pozor na rekurziu, ak `Tyzden` volá `temaDna()`). Ikona okruhu: reťazec názvu v `IK`/`IK_KAT`, markup `<svg…` alebo funkcia.
- Neoverené: s reálnym `tyzden.js`, tablet, tmavé pozadia 3.7.x jedno po druhom, snímka „pred“ sa nerobila.

## 4.0 zlúčenie A + B (session zlúčenie 4.0, `main` `3237176`, nenasadené)
- Zlúčené A potom B. Konflikt len v `ODOVZDANIE.md` (ponechané obe časti); `index.html` znova zostavený cez `zostav.js`.
- Integrácia: záložná vrstva `TyzdenZaloha` odstránená; `TY()` = `Tyzden` (pozor: `const Tyzden` nie je `window.Tyzden`, pôvodné `window.Tyzden || Zaloha` by vždy použilo zálohu). `tD()` = `temaDna()` (objekt témy cez `Tyzden.temaDna`). `test.js` používa `Tyzden.nastav`.
- `VERZIA_APPKY` 54 / `4.0`, jedno `NOVINKY` v:54, cache `sw.js` `svet3-v17`. Pravidlá sa nemenili.
- Overené: `node zdroj/test.js` OK. Emulátor (nový účet, dieťa 5–8, 390 a 360 px): pás Tento týždeň z reálneho `Tyzden`, zmena okruhu na Príroda zmenila dnešnú aj nedeľnú tému, minulé dni ostali, Zmiešaný vrátil pôvodné; klik na pondelok otvoril jeho tému, budúci deň je zamknutý a `otvor` ho nepustí; karta Objavuj (kvíz, 4 oblasti, Objavujte ďalej); „Misia dňa“ sa v texte nikde neukazuje, Novinka sa volá „Verzia 4.0: okruh týždňa“; hotové dni sa v páse označia. Zmena okruhu = jedno tiché prekreslenie Domova. Konzola len známe 404 `a/zoznam.json` a „unknown error fetching script“.
- NEOVERENÉ: hry podľa veku a angličtina očami, pozadia, séria rýchlych snímok pri blikaní (len počet prekreslení), účet rodiča s históriou, tablet, update z živého 3.9 cez starý service worker (v emulátore pri teste s ručne podstrčeným starým `sw.js` cache zlyhala a navigácia skončila chybou, vyzerá to ako vlastnosť panela/emulátora, ale na ostrej verzii po nasadení skontrolovať, že prvé načítanie 4.0 s inštalovaným 3.9 nespadne).

## 4.0.1 opravy (session opravná, nenasadené, čaká na „nasaď 4.0.1“)
- Karta Tento týždeň je na Domove úplne prvá (nad aj nad odkazom na novú adresu). `VERZIA_APPKY` 55 / `4.0.1`, `NOVINKY` v:55, cache `svet3-v18`.
- Kvíz z angličtiny (denný, skupiny): `render()` skrýva `#top` aj `#nav` pri `st.view==='anglictina' && st.ang`, trieda `body.ang-rezim` (tlačidlo Ďalej na spodku obrazovky). Lekcie idú cez flow, tam už boli skryté. Obrazovka po dohraní: bez pruhu pokroku, tlačidlo „Späť na angličtinu“ namiesto druhého „Hotovo“.
- Texty: „Začnite sériu“ -> „Začni sériu“, oprava vety v Novinkách v41. Zvyšky „Misia dňa“ sú len v komentároch. Plný prehľad všetkých textov sa nerobil riadok po riadku.

## 4.0.2 Upgrade sprievodcu (vetva `claude/goofy-wozniak-7c880b`, nenasadené, nepushnuté)
- Dieťa (`SPR_KROKY`): nový krok Sovička Múdra, kvízik z angličtiny (`.ang-karta`), samostatný krok Strom múdrosti (`.tyzden-strom`, hviezdičky ubúdajú), texty Objavuj a Hry (podľa veku). Rodič (`SPR_RODIC`): krok angličtiny, hry s vädnutím stromu. Účet rodiča a priatelia tam už boli.
- Nové `SPR_NOVE` (krátka „Čo je nové“ prehliadka, 5 krokov) sa ponúka tlačidlom „Ukáž mi novinky“ v okne Čo je nové (len keď je v ňom NOVINKY v:55), nové účty ju nevidia. Celý sprievodca ostáva v karte Ja, dá sa zavrieť krížikom.
- `VERZIA_APPKY` 55 / `4.0.2`, NOVINKY v:55. Ak 4.0.1 tiež zvýši verziu, pri zlúčení treba prečíslovať.
- Overené: `node zdroj/test.js` OK (nový test prejde SPR_NOVE), build OK. NEOVERENÉ: emulátor a vzhľad v prehliadači, ilustrácie sú stále sovička v rôznych náladách (nové kresby sa nerobili).

## 4.1 C – Prehľad týždňa (vetva claude/nostalgic-tesla-30ff51, nenasadené, verzia nezvýšená)
- Na karte Tento týždeň nové tlačidlo **Prehľad týždňa** (`data-tyz-prehlad`) otvorí okno `TyzPrehlad` (v `appka.html` pred `views`): prechod ‹ › po týždňoch, tri súčty (Témy dňa hotové x z y, Angličtina x z y, Séria), riadok Okruh so Zmeniť (len tento týždeň; otvorí existujúce okno Okruh a po zmene sa prehľad aj Domov tiho obnovia), zoznam 7 dní: dátum, ikona témy, názov, štítok stavu (Hotovo s hviezdičkou / Dnes / Zmeškané / Čoskoro zamknuté / Pred začiatkom) a štítok Angličtina hotová/nebola. Ťuknutie na deň zavrie okno a otvorí tému (`Tyzden.otvor`).
- `Tyzden.dni(dieta, posun)` má nový voliteľný druhý parameter (0 = tento týždeň, záporné = staršie týždne); inak sa `tyzden.js` nezmenil.
- História: predošlý týždeň je dostupný, len ak existuje záznam (najstarší dátum z `st.kedy` alebo angličtiny), najviac 12 týždňov. Dni pred prvým záznamom sú „Pred začiatkom“, nie „Zmeškané“. Okruh minulých týždňov je vždy Zmiešaný (staré zmeny sa nepamätajú). „Hotovo“ = téma je v `st.done` (rovnako ako pás na Domove), takže u veľmi starej témy, čo sa neskôr zopakuje, môže byť nepresné.
- Technické: okno používa triedy `okruh-okno`/`okruh-karta` (+ `tyz-okno`/`tyz-karta`); `Okruh.ukaz` preto kontroluje `.okruh-okno:not(.tyz-okno)`. Styly `.tyz-viac`, `.tp-*` pri `.okruh-karta`.
- Testy: nový blok „prehľad týždňa“ v `zdroj/test.js` (posun týždňov, počet tlačidiel dní, stavy, súčty, história s/bez záznamu, minulý týždeň bez Zmeniť). `node zdroj/test.js` OK.
- Overené na emulátore (nový účet): 360 px a 820 px, dni so stavmi Hotovo/Zmeškané/Dnes/Čoskoro, minulý týždeň (len keď bol záznam), zmena okruhu z okna (prehľad aj Domov ukázali Prírodu), ťuknutie na deň otvorilo tému. Údaje o histórii sa nastavili ručne cez konzolu (`st.done`, `st.kedy`).
- NEOVERENÉ: skutočná história po dňoch používania, séria v súčte po skutočnom dokončení, čítačka obrazovky, ťuknutie cez telefón, zlúčenie s ostatnými úlohami 4.1 (A, B, D) – možné konflikty v `appka.html` pri `kartaTyzden` a v `ODOVZDANIE.md`.

## 4.1 D – textové pretekanie (vetva claude/determined-herschel-276252, nenasadené, verzia nezmenená)
- Jeden CSS blok „4.1 D“ na konci `<style>` v `appka.html` (bez zmien v JS): `overflow-wrap:anywhere` pre nadpisy, `.btn`, `.chip`, odpovede kvízu, správy; `.deti` na `minmax(0,1fr)` + meno dieťaťa vo výbere orezané na 2 riadky (`line-clamp`); `.prof-meno` (profil Ja) s `min-width:0`; hlavička rozhovoru, `.dm-kto`, `.konv-t b` s tromi bodkami; `.chip` max 100 %. Už existovalo: orezanie v hlavičke Domova (`.hi b`), rebríčku, príbehoch, žiadostiach.
- Limit mena: vstup dieťaťa `maxlength=20` už bol, cloud/profil/rodič rezú na 20 (`slice(0,20)`); existujúce dlhšie mená sa len zalomia/orežú vizuálne. `test.js`: nový blok kontroluje maxlength 10–20 a prítomnosť pravidiel.
- Overené: `node zdroj/test.js` OK, `zostav.js` (index.html zostavený). NEOVERENÉ v prehliadači: navigácia vstavaného prehliadača na lokálny server bola zamietnutá, takže extrémne mená (40 znakov, bez medzier, diakritika) na 360 px a tablete nikto očami neskúšal. Nepreverené: okno rodiča, okno Týždeň, výsledky hier, dlhé anglické slová.

## 4.1 A vibrácie (vetva claude/wonderful-shtern-593446, nenasadené, verzia nezmenená)
- `Haptika` v `appka.html` (pred čítaním nahlas): vzory tuk/spravne/nespravne/hotovo/hviezdicka, `Haptika.hraj(vzor|pole)`, kontrola `navigator.vibrate`, prepínač `S.get('vibracie', true)` a `prefers-reduced-motion`. Staré `vibruj(...)` volania idú cez Haptiku (bzučanie skrátené na max. 60 ms).
- Prepínač „Vibrácie“ je v paneli rodiča (`rodic-panel.js`, karta pod hlasom), tlačidlo `data-vibracie`, uložené v zariadení.
- Doplnené správne odpovede v hrách a kvíze; test v `zdroj/test.js` (bez vibrate, vypnuté, reduced-motion).
- NEOVERENÉ: skutočný telefón (Android), vzhľad prepínača v paneli rodiča.

## 4.1 B: nové hry pre každý vek (session v41-hry, vetva `claude/loving-hypatia-cb1134`, nenasadené, verzia sa nemenila)
- Päť nových hier na spoločnom „kvízovom motore“ (`KV_HRY`, `kvHtml`, `Hra.kv`, `obnovKv` v `appka.html`; kolo = prompt, možnosti, poradie správnych ťuknutí; po ťuknutí sa mení len kolo cez `obnovKolo`/morph, bez prekreslenia obrazovky).
- Mladšie deti (bez čítania, bez časovača): **Ktorý je iný?** (180 b.), **Nájdi tieň** (350 b.). Obe vekové skupiny: **Zoraď čísla** (450, mladší 1–10, starší do 99, aj zostupne), **Čo bude ďalej?** (500, vzory farieb a tvarov, ľahké pre mladších, ťažšie pre starších). Starší: **Poskladaj slovo** (650, slová z `KV_SLOVA` podľa obrázka témy).
- Zaregistrované v `HRY` (zoznam, výber podľa veku cez `len`), `OBR_HRY`, `rekordText`, `stavHry`, `vysledokHry`, klik `data-kv`. Body = „hneď správne z 6“ ako pri Koľko ich je?. Odznak „Majster hier“ počíta nové hry automaticky.
- Test: nový blok `NOVE_HRY_41` v `test.js`, upravený riadok `nove hry`. Celý `node zdroj/test.js` trvá ~100 s.
- Doplniť pri zlučovaní: `NOVINKY`, verzia, cache `sw.js`. Neoverené na telefóne.

## 4.1 zlúčenie (session wonderful-haslett, nenasadené, nepushnuté, čaká na „nasaď 4.1“)
- Zlúčených šesť vetiev v poradí 4.0.1, 4.0.2, 4.1 C, D, A, B (merge commity). Konflikty: `VERZIA_APPKY`/NOVINKY (4.0.1 vs 4.0.2), text „Začni/Začnite sériu“ vedľa tlačidla Prehľad týždňa (zostalo tlačidlo z C a „Začni“), `test.js` (D a A pridali bloky, ostali oba), `ODOVZDANIE.md` a `index.html` (vždy znovu `build`). Hry, Haptika a pás Týždeň sa v kóde nehádajú (každé má vlastné miesto, test prešiel).
- Verzia: `VERZIA_APPKY` 56 / `4.1`, nová novinka v:56, 4.0.1 a 4.0.2 ostali ako v:55, tlačidlo „Ukáž mi novinky“ sa ukáže od v:55, cache `svet3-v19`.
- Oprava navyše: `.hi > div { min-width: 0 }`, dlhé meno v hlavičke sa orezáva trojbodkou (predtým pretekalo).
- Overené: `zdroj\spusti.cmd test` OK, emulátor (Domov s Týždňom hore, Prehľad týždňa, sprievodca, nové hry iný/tieň/poradie/rad pre 5–8 a slovo/poradie/rad pre 9–12, angličtina bez hornej lišty, meno max. 20 znakov, 360 px a tablet bez horizontálneho posuvu).
- NEOVERENÉ: vibrácie len na skutočnom telefóne, hranie hier celé dokola, panel rodiča s prepínačom vibrácií (PIN), vizuálne blikanie len cez chybové hlásenia, nie očami.
- Pozor: prehliadač v paneli držal starý cache (svet3-v17), pred skúškou zmazať service worker a `caches`.

## 4.3 Vynechané dni na precvičenie (vetva `claude/peaceful-germain-9a639d`, nenasadené, nepushnuté, čaká na „nasaď 4.3“)
- Jeden príznak `precvic` na aktivite (`st.flow`, `st.auto`, `st.ang`, `st.misia`) a objekt `Precvic` v `appka.html` (pri `denCislo`): `je`, `teraz()`, `stitok()` („Len na precvičenie“, `.chip.tmavy`), `prazdne()`, `poznamka()`. Body idú cez `pripisBody(n)`, ktoré pri precvičovaní nič nepripíše. Nastavuje ho `Tyzden.otvor(iso)` (`tyzden.js`): minulý deň, ktorého téma nie je v `st.done`. Dnešok a už hotová téma sa správajú ako doteraz (opakovanie s menej bodmi).
- Precvičovanie nemení `st.body`, `st.done`, `st.kedy`, `st.dni` (séria, strom, hnitie), odznaky ani odmeny, ani oslavu stromu, ani konfety výsledku. `dokonci(f)` a `dokonciAuto` skončia hneď s prázdnym výsledkom. Auto (do auta) dedí príznak z témy, nepokračuje automaticky ďalšou témou.
- Obrazovky: štítok a veta „Len na precvičenie: nedostaneš hviezdičky…“ v úvode témy, záver „Dobre si si to zopakoval“ (téma, auto, angličtina); Haptika pri správnej odpovedi ostáva len ‚spravne‘, nie ‚hotovo‘.
- Angličtina zo zmeškaného dňa: v Prehľade týždňa pod zmeškaným dňom bez angličtiny tlačidlo „Angličtina z D. M.: len na precvičenie“ (`data-tp-ang`, `Ang.klik({angPrec})`, otázky podľa dňa cez `Ang.nova(…, den, true)`). Nezapíše sa do `Ang.data()`.
- Misie: z minulého dňa sa neotvárajú; `Misie.dokonci` už rešpektuje aj `precvic` (spolu s `nahliad`). Hry a kvízy sa podľa dňa neotvárajú, preto sa nemenili (žiadne body za hry).
- Verzia: `VERZIA_APPKY` 57 / `4.3`, `NOVINKY` v:57, cache `svet3-v20`. Test: nový blok „PRECVICOVANIE“ v `test.js` (tému, auto, angličtinu, pripisBody, dnešok, Oslava.treba). `zdroj\spusti.cmd test` OK (trvá ~6 min), build OK.
- Pri zlúčení s 4.2 (`claude/busy-varahamihira-cd48c6`) skontrolovať: číslo verzie a `NOVINKY` (4.2 asi tiež zvyšuje, treba prečíslovať), cache `sw.js`; `startTema(id, precvic)` (nový druhý parameter) a `dokonci(f)`/`koniec` krok v `krok()` ak 4.2 mení záver témy; `Ang.nova` má nové parametre `den`, `precvic`; ak 4.2 pridáva nové miesta, kde sa pripisujú body alebo zapisuje séria/strom, musia ísť cez `pripisBody` a pri `Precvic.teraz()` sa vynechať. Nová hra Strom v lístí sa nemá odmieňať pri precvičovaní, ak by sa dala otvoriť zo dňa.
- Overené na lokálnom serveri (statický, port 5051; emulátor 5050 bol obsadený iným procesom, preto auth/firestore nepoužité a stav nastavený cez konzolu): 360 px a tablet, ťuknutie na minulý deň, celá téma, záver bez konfet a bez zmeny stavu, Prehľad s tlačidlom angličtiny, angličtina do konca bez zápisu.
- NEOVERENÉ: skutočný účet (prihlásenie, cloud), auto režim hlasom očami, telefón, tmavé pozadia, séria rýchlych snímok pri blikaní (len očami nie, bez merania `Render.pocet`).

## 4.2 (session „busy-varahamihira“, vetva `claude/busy-varahamihira-cd48c6`, nenasadené, nepushnuté, čaká na „nasaď“)
- **Hra:** „Čo bude ďalej?“ (`rad`, `KV_HRY.rad`) zmazaná, namiesto nej **Ťukaj krtkov** (id `krtko`, cena 500, obe vekové skupiny): 9 dier, 30 s, krtko +1, zlatý +3, bez trestov; starší ich majú rýchlejšie a občas dvaja naraz. Vlastné kresby `KRT_OBR`, `KRT_ZLATY`, `OBR_HRY.krtko`; vibrácie cez `Haptika` (`tuk`, `hviezdicka`). Kód `Hra.krtkoStart/krtkoVysun/krt`, CSS „ťukaj krtkov“.
- **Týždeň:** karta Tento týždeň už nie je na Domove. V hornej lište je tlačidlo-stromček `#tyz-strom` (`TyzStrom`, pred `Okruh`): tmavý a spiaci (`.spi`, „z“), kým dnešná téma nie je hotová; farebný s plodmi, iskrami a zelenou bodkovanou obrúčkou (`.hotovo`), keď je hotová. Len na Domove (v angličtine je lišta skrytá, dlhé meno je orezané, 360 px overené). Ťuknutie otvorí okno `.tyzs-okno`: karta `kartaTyzden()` vyrastie zo stromčeka (`--dx/--dy`, `tyzsIn`), obsahuje dni, Okruh, Prehľad týždňa, sériu a strom múdrosti; ťuknutie na deň okno zavrie a otvorí tému. Sprievodca (`SPR_KROKY`, `SPR_RODIC`, `SPR_NOVE`) ukazuje na `#tyz-strom`.
- **Po téme:** `.win-krat`: menšia sovička a hviezdy, jedno hlavné tlačidlo (kým misia čaká: karta misie s „Pokračovať misiou!“, inak „Ďalšia téma“) a „Späť domov“. Odmeny sú v rozbaľovacom riadku `.win-odm` (otvorený len pri jednej), misia po splnení, Pochváliť sa a súvisiace témy v riadku „Viac“. Výška obrazovky na 360 px ~1,5 obrazovky.
- `VERZIA_APPKY` 57 / `4.2`, NOVINKY v:57, cache `svet3-v20`. `test.js`: bloky `KRTKO_42`, `KONIEC_TEMY_42`, upravené testy domova, sprievodcu a nových hier.
- Overené: `node zdroj/test.js` vypíše OK (proces potom visí aj na pôvodnej 4.1, preto spúšťať s `timeout`), build OK, prehliadač (vlastný statický server na 5051 + bežiace auth/firestore emulátory): 360 px a tablet, tmavý aj farebný stromček, okno týždňa, dlhé meno, hra Ťukaj krtkov aj výsledok, obrazovka po téme.
- NEOVERENÉ: vibrácie a plynulosť animácií na skutočnom telefóne, sprievodca očami (nové ciele), hra v hĺbke (dlhé hranie), update z 4.1 cez starý service worker.

## 4.2.1 doladenie (tá istá vetva, commit po 4.2)
- Stromček v lište väčší (54 px, žiarivý keď je hotovo). Meno v hlavičke sa nikdy neorezáva (zalamuje sa aj na 3 riadky, podnadpis „Svet za 3 minúty“ skrytý). Tlačidlo zvuku je na Domove skryté (inde ostalo).
- Ťažšie hry pre 9–12: Zoraď čísla 5–6 čísel do 999, Poskladaj slovo len dlhšie slová (6+ písmen), Ťukaj krtkov oveľa rýchlejší (2–3 naraz, kratší čas, menej zlatých). Cache `svet3-v21`, názov verzie 4.2.1.

## 4.3 + 4.2.1 zlúčené (verzia 58 / 4.3, cache svet3-v22)
- Zlúčená vetva 4.2 (`claude/busy-varahamihira-cd48c6`) do 4.3. Konflikty len vo verzii, NOVINKY (4.2 ostáva v:57, 4.3 je v:58), `sw.js`, `ODOVZDANIE.md`; `index.html` znova zostavený.

## 4.4 Strom po téme dňa (verzia 59 / 4.4, cache svet3-v23; vetva `claude/hopeful-kirch-4078e9`, nenasadené, nepushnuté, čaká na „nasaď 4.4“)
- Animácia stromu je jediná: `Oslava` (veľká oslava pred záverom témy, volaná v `data-dalej` pri kroku `koniec`, výsledok a karta misie sa ukážu až po „Pokračovať“). Okno stromu (`Strom.ukaz`) a stromček v lište (`TyzStrom`) sa animujú len po ťuknutí dieťaťa, nie pri odmenách.
- Zmena: `Oslava.treba(f)` platí len pre `typ === 'tema'`, `f.id === temaDna().id`, nie precvičovanie, aspoň jedna správna odpoveď a ešte neukázané dnes (príznak `oslava-<dieťa>`). Predtým sa ukázala aj po kvíze alebo inej téme a po kvíze pred témou dňa sa už nikdy neukázala.
- Test: blok `STROM_44` v `test.js` (téma dňa áno; kvíz, iná téma, precvičovanie, samé zlé odpovede nie; po kvíze dnes ešte áno; druhýkrát nie). `zdroj\spusti.cmd test` OK, build OK.
- NEOVERENÉ: emulátor (worktree nemá `node_modules`, preto nespustený), poradie téma → strom → misia očami, 360 px a tablet, plynulosť. Okrajový prípad: ak dieťa najprv dohrá kvíz, strom o stupeň vyrastie potichu už tam a oslava po téme dňa to ukáže len ako novú sériu.

### 4.4 rozšírenie (tá istá vetva a verzia 59 / 4.4)
- Okno stromu: `Strom.ukaz()` zavrie všetky `.okruh-okno` (pás týždňa `.tyzs-okno`, Prehľad týždňa, okruh), aby sa neprekrývali.
- Pás stromu na Domove (`Pripomienka.html()`, `.strom-pas`, hneď nad „Dnes“): vždy ukáže stav stromu (Strom rastie / Strom schne) a stupeň; ťuknutím sa otvorí strom. Keď je čo povedať, v ňom je aj pripomienka s krížikom: „Tvoja séria N dní padne, ak dnes nezahráš“ (séria > 0), „Strom schne…“ (hnitie), „Strom začne schnúť, ak dnes nezahráš“ (pri 2 vynechaných dňoch a zapnutom vädnutí), inak „Dnes ešte nebola žiadna lekcia“ (len ak dieťa už niekedy hralo). Nie pri precvičovaní, nie keď je dnešok alebo téma dňa hotová. Zavretie sa pamätá na deň (`pripomienka-<dieťa>` cez `S`), tlačidlo `data-prip-zavri`.
- Ikona `stromIkona('rastie'|'schne')`; stromček v lište je väčší (58 px, 52 px na 360) a pri vädnutí žltý s padajúcim listom (`.tyz-strom.schne`).
- Test: blok `PRIPOMIENKA_44`. Overené na statickom serveri (port 5052, emulátor mal obsadené porty iná session): 360 px a tablet bez horizontálneho posuvu, okno týždňa sa pri strome zavrie, schnutie, zavretie pripomienky, hotový deň bez pripomienky.
- NEOVERENÉ: celý emulátor s účtom, poradie téma → strom → misia na živej téme, očami animácie (kývanie, padajúci list), tmavé pozadia.
- Oprava po pokyne vlastníka: stromček v lište je polkruh (pílulka, `.tyz-strom` min. 84 px, 76 px na 360) s ikonou stromu a počtom dní série `.ts-pocet` (hodnota `seria()`); stav hotovo/spí/schne ostáva farbou. Veľký pás stromu na Domove sa ukazuje len keď je pripomienka (inak `Pripomienka.html()` vráti prázdno). Overené na 360 px s dlhým menom (bez posuvu).
- Typografia (4.4): pozdrav v hlavičke je dva riadky („Ahoj,“ a pod ním meno). Príčina rozdeleného mena: písmená boli samostatné `inline-block`, medzi ktorými sa dá zalomiť; teraz je každé slovo v `.pz-s` (nedeliteľné) a `fitPozdrav()` meno zmenší (min. 12 px), pri viacerých slovách zalomí len medzi slovami. Globálne: `overflow-wrap: anywhere` → `break-word` pri nadpisoch, tlačidlách, štítkoch; `text-wrap: balance` pri nadpisoch/tlačidlách, `pretty` pri odsekoch. Test `meno` upravený (akceptuje break-word). Overené 360 px (Alex, Maximiliánovič, štyri mená v jednom). NEOVERENÉ: tablet po tejto zmene, všetky obrazovky očami (len kontrola posuvu v Domov/Hry/Priatelia/Odznaky).

## 4.5 Nová hra „Čo je iné?“ (verzia 60 / 4.5, cache svet3-v24; vetva `claude/amazing-carson-adaf15`, vychádza zo 4.4, NASADENÉ 7. 11. 2026 na svet-za-3-minuty.web.app, nepushnuté)
- Hra `ine` (`HRY`, cena 600, obe vekové skupiny, `KV_HRY.ine`): 6 kôl, 4 obrázky s menovkou, tri patria k sebe, ťukne sa na iný. Po správnej odpovedi sa pod voľbami ukáže vysvetľujúca veta (`.kv-vysv`, miesto je rezervované, nič neskáče); pauza 2,4 s (3,2 s pre starších). Zlé ťuknutie len zčervená, bod za kolo sa stratí. Haptika pri správnom kole je teraz pre všetky `KV_HRY`.
- Dáta a kresby v `obrazky.js` (na konci): `INE_OBR` (116 vyfarbených kresieb 48 × 48, kľúč = slovo na menovke), `INE_SADY` (49 sád: 22 `m` pre menších s jasnými rozdielmi, 27 `s` pre starších s jemnejšími kategóriami: cicavec/vták/ryba, ovocie/zelenina, planéta/hviezda/Mesiac, nástroj/hudobný nástroj, rastlina/živočích/huba, hmyz/pavúk, plazy/žaba, ihličnaté/listnaté…). Nová sada = riadok v `INE_SADY` (+ kresba v `INE_OBR`, ak chýba).
- Sady sa miešajú, pozície premiešané, posledné použité sady si appka pamätá (`ine-bolo-m|s` cez `S`), takže sa neopakujú, kým sú nové. Režim precvičovania sa hier netýka (hry nedávajú body ani hviezdičky).
- Test: blok `INE_45` v `test.js` (aspoň 40 sád, 4 rôzne voľby, 1 správna, bez duplicít, všetky kresby existujú a sú vyfarbené, výber podľa veku, bez opakovania v hre, zlá a správna odpoveď, vysvetlenie). Upravený test `NOVE_HRY_41` (zoznam hier podľa veku). `test` OK, build OK.
- Overené: kontaktný list všetkých kresieb (Edge headless), hra pre mladšie aj starších s chybnou aj správnou odpoveďou (snímka, okno 500 px). Niektoré kresby som po prvom pohľade prekreslil (jašterica, škorpión, ťava, sandál).
- NEOVERENÉ: emulátor a skutočný účet (worktree nemá `node_modules`, vstavaný prehliadač sa nedal otvoriť), 360 px a tablet očami v reálnom prehliadači, telefón (vibrácie, plynulosť), dostupnosť pre čítačky. Sandál a škorpión prekreslené po pokyne vlastníka.

### 4.5.1 prekreslené obrázky (verzia 61 / 4.5.1, cache svet3-v25; tá istá vetva, nenasadené, čaká na „nasaď 4.5.1“)
- Prekreslené: sandál (žabka zhora), lopta (farebná plážová), nôž, skrutkovač, jedľa (odlíšená od smreka), tuleň, orol (biela hlava, hákovitý zobák), husle, gitara, uhorka, škorpión. Ostatné skontrolované na kontaktnom liste v 80 px, všetky vyfarbené.
- NEOVERENÉ: reálne 360 px na telefóne.

## 4.6 Živšia séria a strom (verzia 61 / 4.6, cache svet3-v25; vetva `claude/pensive-booth-0a5ab8`, vychádza zo 4.5, NASADENÉ 8. 11. 2026 na svet-za-3-minuty.web.app (len hosting), nepushnuté)
- Zmena len v `Oslava.ukaz` (oslava po dnešnej téme dňa, pravidlá 4.4 nezmenené: raz za deň, nie precvičovanie): číslo série ide zo starej hodnoty na novú (4 → 5) s poskočením a iskrami, okolo pilulky žiara (`.zap`), strom zažiari (`.zari`), sovička dvakrát poskočí (`.skace`), nový riadok „Učíš sa už N dní“ sa tiež zvýši (`#os-dni`), haptika `Haptika.hraj('hviezdicka')`. Nová funkcia `planSerie(s, pocetDni)`.
- Séria prerušená a začína od 1 (`pocetDni > 1`): pokojná verzia, číslo je hneď 1, bez zvýšenia, ohňostroja a húkania, veta „Nevadí, začíname odznova“. S prefers-reduced-motion sa čísla nastavia hneď (CSS animácie sú vypnuté globálne).
- Ostatné miesta (Domov, stromček v lište, Prehľad týždňa, profil) čítajú `seria()` a nemenili sa, takže sedia s uloženou hodnotou.
- Test: blok `SERIA_46` v `test.js`. `node zdroj/test.js` OK, build OK (`spusti.cmd` v session visel, preto priamo cez node).
- Overené v prehliadači len logika (4/4 → 5/5, žiara a trieda stromu sa nastavia). NEOVERENÉ: vzhľad očami (snímka bola zlá, dialóg bol za prihlasovacou stránkou), emulátor s účtom, 360 px a tablet, telefón (vibrácie, plynulosť), pokojná verzia očami.
- 4.6 doladenie po pokyne vlastníka (Duolingo štýl, cache svet3-v26): nový zvuk `seria` (nábeh, úder, stúpajúca fanfára, trblietky), číslo série sa prevaľuje (staré odíde nahor, nové vletí zospodu s odskokom, `.os-roll`), pilulka sa na chvíľu zväčší, plameň vzplanie, zlatý záblesk `.os-blesk`, otras obsahu. Overené v prehliadači (číslo 4 → 5, snímka). NEOVERENÉ: zvuk sluchom, telefón. Zatiaľ nenasadené.
- 4.6 doladenie 2: hrdinský plameň (112 px) s veľkým číslom 4.2rem, nový originálny zvuk `seria` (nábeh, bubny, úder, trúbková fanfára G dur, zvončeky; vlastná syntéza, nie nahrávka Duolinga). Nenasadené.
- 4.6 doladenie 3: ožitie stromu (len keď bol strom pred dnešnou témou vädnúci, `ozil`): najprv vyschnutý strom (`.vyschnuty`), vietor (strom sa kýva, 3 pruhy, 24 listov v špirále do koruny), po 2,6 s sa vloží živý strom, cink a iskry; text oslavy sa posúva o `W`. S prefers-reduced-motion sa preskočí. Overené len snímkou zmrazených animácií. Nenasadené.

## 4.5 Admin pohľad pre vlastníka (vetva `claude/nervous-maxwell-53fcdb`, na základe 4.4, nenasadené, nepushnuté, čaká na „nasaď“)
- **Stránka** `admin.html` (ide na web, ale sama o sebe neukáže nič): prihlásenie cez Google, potom súhrny: rodiny, nové za 7 dní, aktívne dnes a za 7 dní, graf 14 dní, priemer tém na dieťa, vek detí, verzie appky, rozdelenie podľa počtu hotových tém, najčastejšie a najmenej dokončené témy, obľúbené témy, hry, angličtina, priatelia. Tému berie z `temy.js`. `noindex`.
- **Dáta:** appka (`zapisStat()` v `appka.html`, volá sa z `ulozAktivne` a pri uložení dieťaťa) zapisuje do `statistiky/{uid}` jeden anonymný dokument na rodinu: dátumy, počty, id hotových tém, id hier, verzia. Nikdy meno, e-mail, avatar ani obsah. Zápis len pri zmene (odtlačok), chyby sa ticho ignorujú.
- **Pravidlá:** `statistiky/{uid}`: zapisuje len majiteľ uid a len povolené polia (`platnaStat`), nikto okrem vlastníka nečíta (ani rodina sama). Vlastník = `jeVlastnik()`: Google prihlásenie + overený e-mail `kudela.alexo@gmail.com` (e-mail nie je tajomstvo, v repozitári nie je heslo ani kľúč; účet s heslom a rovnakým e-mailom neprejde). Vlastník nezíska prístup k ničomu inému (deti, rodič, profily, správy zostávajú zatvorené, otestované).
- Test pravidiel `zdroj\spusti.cmd test:rules`: 109 z 109 (nových 23). Pozor: ak beží iný emulátor na 8180, test spadne na „port taken“; ja som ho spustil s dočasnou konfiguráciou na 8190.
- Verzia 60 / `4.5`, NOVINKY v:60 (krátka veta o anonymných počtoch), cache `svet3-v24`.
- Kompromisy: bez Cloud Functions sa nedá agregovať na serveri, preto vlastník v prehliadači sčíta dokumenty (pri tisíckach rodín bude treba počítadlá). Hry, angličtina a priatelia sa zbierajú za zariadenie. Rodiny sa v prehľade objavia, až keď po aktualizácii otvoria appku. Po zmazaní všetkých detí ostane starý súhrn. Aktívne dni majú najviac 60 dní.
- Overené: pravidlá, admin na emulátore na 8190/9299 (vlastník vidí súhrny, cudzí Google účet „nemá prístup“, 375 px bez posuvu, tmavý režim). NEOVERENÉ: skutočné Google prihlásenie v admin.html (v paneli sa okno nedá otvoriť, použitý falošný token emulátora), zápis `zapisStat` z živej appky, nasadené pravidlá. Pred prvým použitím treba `deploy` (pravidlá aj appka) a dieťa musí aspoň raz uložiť pokrok.

### 4.5 doplnok: e-maily, blokovanie, zárobky, vzhľad
- Štatistický dokument má navyše `email` rodiča (appka ho zapisuje z prihlásenia; mená detí tam stále nie sú). Novinka v:60 to otvorene hovorí.
- Blokovanie: vlastník zapíše `blokovani/{uid}` (tlačidlo pri účte v `admin.html`, odblokovanie ho zmaže). Pravidlá `nieJeBlok()`/`smiePisat()`: zablokovaný účet nezapíše deti, profil rodiča, pokrok, štatistiky, profil priateľov, žiadosti, kódy ani správy; svoje dáta ešte číta a maže. Appku v telefóne to nevypne (len zákaz zápisu do databázy). Vlastný účet sa zablokovať nedá (tlačidlo je vypnuté).
- Karta „Zárobky“ je zatiaľ prázdna (0 €); dáta pribudnú, keď budú zdroj príjmov.
- Vzhľad `admin.html` v štýle appky (Baloo 2/Nunito, tmavý okraj, plastické tiene).
- Opravené pri skúške: čítanie `blokovani` najprv padalo (podmienka na zápis sa vyhodnotila aj pri čítaní), teraz je rozdelené. `test:rules` 121 z 121.

## 4.6 A – nový obsah: 69 tém (vetva `claude/strange-sinoussi-a04b43`, vychádza zo 4.5, nenasadené, nepushnuté, verzia NEZVÝŠENÁ)
- Témy 151 → 220. Pridané na koniec `T` v `temy.js` (blok `// ===== Nové témy 4.6 =====`), obrázky na konci `PROSTR`/`ART` v `obrazky.js` (blok `// ===== Nové témy 4.6 =====`, skladajú sa z existujúcich `P`, `K`, `kid` a pár vlastných kresieb).
- Po 3 témy v 23 oblastiach (angličtina nie je, rieši ju iná session): história (muzeum, mesta, rodokmen), politika (symboly, prava, referendum), ekonomika (cena, reklama, urok), život (posta, kniznica, sviatky), technika (wifi, fotoaparat, tlaciaren3d), veda (atom, skupenstva, svetlo), príroda (burka, sopka, fotosynteza), telo (potenie, skytavka, odtlacky), geografia (pust, rieky, ostrovy), psychológia (ucenie, trpezlivost, fantazia), kultúra (vianoce, velkanoc, film), zvieratká (zvspanok, zvjedlo, zvdomov), farby a tvary (trojuholniky, zrkadlo, teplefarby), doma (upratovanie, narodeniny, pecenie), čas a počasie (vietor, vcera, mraky), bezpečne (prechod, cislo112, helma), vesmír (komety, zatmenie, saturn), vynálezy (telefon, papirvyn, okuliare), planéta (ladovce, utesy, recyklacia), dejiny (cinskymur, mayovia, samuraji), biológia (opelenie, retazec, huby), doprava (metro, elektricka, mosty), digitálny svet (email, cloud, vyhladavac).
- Štruktúra podľa vekovej skupiny oblasti: bežné oblasti 3 otázky (3 odpovede + `h`) a 2 ťažké (`v: 's'`, 4 odpovede); oblasti `mladsi` 3 otázky po 3 odpovede; oblasti `starsi` 4 otázky po 4 odpovede. Emoji v odpovediach len tie, ktoré majú súbor v `e/` (ostatné chýbali, preto sú odpovede bez emoji).
- Do okruhu týždňa (`Tyzden`) sa zaraďujú samy podľa oblasti (`SKUPINY.kat`), nič sa nemenilo.
- Test: v `test.js` pri slučke tém je nový blok (vyplnené `t`, `m`, nové aj `s`, `p`, `o`; tvar `id`; bez „pre väčšie deti“; unikátne odpovede; obrázok má aspoň 6 vyfarbených výplní a nie je prázdny; aspoň 211 tém). Celý test trvá s 220 témami niekoľko minút (spúšťať na pozadí).
- Verzia sa nemenila (`VERZIA_APPKY`/`VERZIA_NAZOV`), `NOVINKY` sa nedopisovali a `index.html` sa necommitoval, aby nebol konflikt s inými obsahovými vetvami. Pri zlúčení: nastaviť verziu, doplniť riadok do `NOVINKY` (návrh: „Viac ako 60 nových tém: napríklad múzeá, sopky, električky, rodokmeň, e-mail. Pozri v Témach.“), `zdroj\spusti.cmd build`.
- NEOVERENÉ: celý emulátor s účtom a živé otvorenie nových tém v appke (obrázky som skontroloval na kontaktnom liste vo vstavanom prehliadači, fakty a text som čítal len ja, bez druhého pohľadu).

## Obsah B: nové misie a kvízy (vetva `claude/exciting-boyd-82217f`, vychádza zo 4.5, verzia sa NEMENÍ, nenasadené, nepushnuté)
- `misie.js`: +105 misií (spolu 231), po 7 v každej z 15 buniek (typ × náročnosť), id `d26…d46`, `k26…k46`, `p27…p47`, `c26…c46`, `v26…v46`. Štruktúra nezmenená; správna odpoveď (detektív, čo ak) a lož (pravdy) sú rozdelené cyklicky medzi pozície. Detektívky sú logické úlohy s jednoznačným riešením (overené ručne). Výber misie dňa sa nezmenil (typ podľa dňa mod 5, v rámci typu a úrovne sa točí zoznam), takže väčší zoznam sa prejaví sám.
- Nový súbor `kvizy.js`: `KVIZ_SADY` = 24 sád po 7 otázok (168). u=1 rýchly kvíz (3 odpovede), u=2 ťažký kvíz (4 odpovede, `v: 's'`), u=3 výzva (4 odpovede). Prvá odpoveď je správna, appka mieša sama. `tid` = existujúca téma (musí byť viditeľná pre vek dieťaťa). Zapojenie: `startKviz` v `appka.html` pridáva otázky zo sád (pomocná `navyse`), skript je v `appka.html`, `zostav.js` (číslo verzie), `sw.js` (JADRO) a `test.js`. `temy.js` sa nemenil. Pri zlučovaní: ak iná session mení `startKviz`, spojiť ručne (zmena je jedno miesto).
- NOVINKY: riadok `v: 61` (4.6) pridaný, `VERZIA_APPKY` ostáva 60: finálnu verziu nastaví zlučovacia session.
- Test: blok `OBSAH_B_TEST` (aspoň 100 nových misií, každá bunka aspoň 6, polia, jednoznačnosť odpovede, rozdelenie pozícií, 20+ sád a 150+ otázok, unikátne id, počet odpovedí, nové otázky sa naozaj objavia v rýchlom, ťažkom kvíze a výzve). Veta o hlase: nové otázky idú aj do zoznamu viet pre nahrávky (`vety.json`), nahrávky pre nové vety treba vygenerovať zvlášť.
- NEOVERENÉ: emulátor očami, vzhľad odpovedí bez emoji v rýchlom kvíze (odpovede majú prázdne emoji ako výzva), nahrávky hlasu pre nové vety.

## Obsah C: rozšírená angličtina (vetva `claude/exciting-wiles-e40804`, vychádza zo 4.5, verziu nemením, nenasadené, nepushnuté)
- `anglictina.js`: slov 343 → 778 (+435), viet 106 → 325 (+219), skupín 14 → 24 (nové: `ovocie`, `doprava`, `povolania`, `hudba`, `divoke`, `vesmir`, `veci`, `opacne`, `otazky`, `predlozky`; plus doplnené všetky pôvodné). Obtiažnosť 1/2 vyvážená, každá skupina má aspoň 4 ľahké slová a 5 viet. Skupiny sa v zozname kvízov objavia samy (ikona je zatiaľ všeobecná, `Ang.ikSkup` v appke pozná len pôvodné skupiny).
- 13 nových lekcií (`en-…`, 8 pre menších, 2 pre všetkých, 3 pre starších) sú na konci `anglictina.js` (`T.push`), aby sa nemenil `temy.js`; ich vlastné vyfarbené kresby sú tam tiež (`Object.assign(ART, …)`). Obrazok ma len lekcia, slovíčka v kvízoch sa kreslia bez obrázka (štruktúra to nemá), preto nové kľúče v `obrazky.js` nevznikli.
- Test: blok ANGLICTINA v `test.js` rozšírený (objem, unikátne slová a preklady, veta patrí k slovu v skupine, denný kvízik vyberá aj z nových skupín, pozície správnych odpovedí aspoň 25 % na každú, lekcie a neprázdne obrázky). `test` OK, `build` OK. NOVINKY: jeden riadok pri v:60 (zlučovacia session nech prečísluje).
- Overené: kresby 13 lekcií na kontaktnom liste v prehliadači. NEOVERENÉ: prihlásený účet/emulátor (node_modules chýba), kvíz ťukaním očami, nová lekcia v appke očami, výslovnosť (písaná po slovensky) treba prečítať človekom. `node zdroj/test.js` po výpise OK nekončí sám (visí, nie je to nová chyba), treba ho po OK ukončiť.

## 4.7 Zlúčenie vetiev (verzia 63 / 4.7, cache svet3-v26; vetva `claude/beautiful-montalcini-96ef1b`, zlúčené do main, NENASADENÉ)
- Zlúčené v poradí: 4.4 (hopeful-kirch), 4.5/4.5.1 (amazing-carson), 4.6 (pensive-booth), admin + súhrny (nervous-maxwell), obsah (strange-sinoussi 69 tém, exciting-boyd misie + kvízy `kvizy.js`, exciting-wiles angličtina). Vetva „Opravy z auditu 4.5“ neexistuje (len poznámky bugy-45.md), nezlúčené. Oprava prihlasovania nezlúčená.
- Konflikty: verzie/NOVINKY/sw.js/ODOVZDANIE (ponechané všetky záznamy, jedna nová novinka v:63), index.html vždy znova zostavený. Test `prazdne pole` upravený (téma angličtiny nemá `s`).
- Počty sedia: 220 tém (+13 angličtina = 233 v teste), 231 misií, 24 kvízových sád, 778 slov, 325 viet. `test` OK, pravidlá 121/121 (na vlastnom emulátore na porte 8290, lebo 5050/8180/9199 drží emulátor z hlavného priečinka, nezastavený).
- NEOVERENÉ: skúška v prehliadači (vstavaný prehliadač odmietol 127.0.0.1:5061), Domov, sprievodca, animácie, hra Čo je iné?, admin.html, 360 px/tablet, telefón. Preto NENASADENÉ.

## 4.8 Mesačný režim (verzia 62 / 4.8, cache svet3-v26; vetva `claude/quizzical-sinoussi-995b8f`, vychádza zo 4.6, NENASADENÉ, nepushnuté)
- Tmavý režim „Mesačný režim“: atribút `data-rezim="mesacny"` na `<html>`; voľba Svetlý / Mesačný / Podľa telefónu je v zariadení (`svet3:rezim`), neplatná hodnota = svetlý. Objekt `Rezim` v `appka.html` (hneď pred `esc`), karta `Rezim.karta()` v profile Ja nad Pozadím. Skript v hlavičke (`zostav.js`) nastaví režim ešte pred vykreslením; `theme-color` a farba stavového riadka sa prepínajú. Pozadie z profilu sa v noci ignoruje (`Pozadie.pouzi` zmaže inline `--fon`/`--b1..4`).
- CSS: pevné farby v CSS nahradené premennými `--line` (obrysy), `--shc` (tieň), `--dk` (stála tmavá na žltých a farebných plochách), `--t-yel/--t-grn/--t-blu`, `--off`, `--glass`, `--grad-warm` a `--p-XXXXXX` (tmavé verzie pastelových pozadí, s pôvodným hex ako záložnou hodnotou). Blok mesačného režimu je na konci `<style>`. Hviezdy (`.hviezdy`) a mesiac (`.luna`) sú v `.blobs`; selektory `.blobs > i`.
- Kreslené obrázky tém majú svetlé pozadie a ostávajú svetlé v rámčeku (obrys je svetlý).
- Test: blok `REZIM` v `test.js` (uloženie, načítanie, neplatná hodnota, karta v profile) a kontrola v hornej časti `test.js` (každá farebná premenná a každá `--p-` je aj v mesačnom režime, kontrast textu 4,5:1).
- Overené v prehliadači (375 px): prihlásenie, Domov, Témy, Hry, pexeso, Ja s prepínačom, téma s kvízom (správna ✓ a nesprávna ✗), Odznaky, Angličtina, Misia. Opravené po prvom pohľade: žltý text na žltom (nálepky, štítky Nové, karty Ja), angličtina, červené nadpisy odpovedí.
- NEOVERENÉ: emulátor s účtom (worktree nemá `node_modules`), tablet, Týždeň a Prehľad týždňa, strom múdrosti, Čo je iné?, režim do auta, okná (Čo je nové, sprievodca), plynulosť na telefóne, výsledok `spusti.cmd test` (visel, nevidel som ho; build prebehol). Možno ostali ďalšie pevné farby v JS (SVG v kartách, `style="--c:#..."`).

## 4.8 Zlúčenie a vydanie (verzia 64 / 4.8, cache svet3-v27; vetva `claude/youthful-chandrasekhar-11d227`, main)
- Zlúčené do 4.7: `quizzical-sinoussi-995b8f` (Mesačný režim; konflikty verzia, NOVINKY, sw.js, test.js, ODOVZDANIE vyriešené tak, že ostali obe zmeny, `index.html` znova zostavený), `epic-wright-144746` (oprava 23 tém, bez konfliktu).
- Z druhej alternatívy opráv (`elated-solomon-3e2962`) prevzaté len 4 kresby, ktoré boli jasne lepšie: `cinskymur`, `zrkadlo`, `ladovce`, `cloud`. Texty a kvízy z nej NEprevzaté (epic-wright má presnejšie vety; elated mal napr. „Čo je meniny?“, „pršia mraky“, „sonda pristála“ chybne). `samuraji` a `symboly` ostali z epic-wright.
- `pensive-booth` po 3d91b1d: ožitie stromu (012b908) a plameň (87c8687) boli už v main cez 4.7, nič ďalšie netreba.
- Test `node zdroj/test.js`: OK 233 tém. `test:rules` nespúšťaný (firestore.rules sa v tejto práci nemenilo oproti 4.7).
- Skúška v prehliadači (statický server na 127.0.0.1:5099 + bežiaci emulátor auth/firestore): bez chýb okrem známych (chýba `a/zoznam.json` s hlasom a registrácia service workera v paneli), 360 px bez posuvu, dlhé meno sa skráti, sprievodca, Týždeň a Prehľad týždňa, Mesačný režim (čitateľné), téma dňa a misia až do konca, 6 obrázkov tém. NEOVERENÉ: animácia série a ožitie stromu očami, Čo je iné?, denný kvízik angličtiny, tablet, telefón, iPhone.
- Nasadené na pokyn vlastníka v tejto session („už to nasaď, otestujem si to sám“).

## 4.8.1 Dokončenie nasadenia (verzia 65 / 4.8.1, cache svet3-v28; vetva `claude/strange-kilby-7d4dbb`)
- Príčina: nasadenie 4.8 neobsahovalo tri commity z `pensive-booth-0a5ab8` (3d91b1d, 87c8687, 012b908: prevaľovanie čísla série, hrdinský plameň, fanfára, ožitie vyschnutého stromu). Poznámka vyššie „už v main cez 4.7“ bola mylná. Teraz zlúčené (konflikty len ODOVZDANIE a sw.js), animácie používajú `var(--ink)` a v Mesačnom režime sú čitateľné.
- Zámerne vynechané: `elated-solomon-3e2962` 653f512 (druhá alternatíva opráv tém, 4 kresby už prevzaté v 4.8).
- Inventúra vetiev `claude/*` voči origin/main: chýbali len 3 commity z `pensive-booth-0a5ab8` (teraz zlúčené) a 653f512 z `elated-solomon` (zámerne vynechané). Počty: 233 tém (test OK), 231 misií, admin.html, Haptika, Čo je iné?, Týždeň, sprievodca sú v kóde. Opravy prihlasovania a auditu 4.5 neboli schválené, nezlúčené.
- Skúška v prehliadači (vlastný emulátor na 8190/9299, statický server s prepísanými portmi; starý emulátor z hlavného priečinka bežal od 7. 11. a Firestore nereagoval, zastaviť sa mi ho nepodarilo): téma → oslava (číslo 0 → 1 sa prevalí, hrdinský plameň) → misia; raz za deň (opakovanie neukáže oslavu); ožitie vyschnutého stromu (vyschnutý strom, vietor, 24 listov, ožije, „Strom ožil!“), aj v Mesačnom režime čitateľné. V konzole len známe chyby (a/zoznam.json 404, service worker v paneli). NEOVERENÉ: zvuk sluchom, telefón, plynulosť.

## Bezpečnosť (vetva `claude/bezpecnost-b73e20`, nad 5.1 `7e8a423`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Kontrola celej appky a opravy. Verziu, cache a NOVINKY nezvyšovala (zvýši zlúčenie spolu s ostatnými vetvami).
Overené: `test` (OK 233 tém; pozor, `node zdroj/test.js` po výpise OK sám neskončí, rovnako aj na `main`), `test:rules` 153/153
(9 nových testov „bezpečnosť: …“), `build`, emulátor: nový účet, dieťa, PIN (hash so soľou), Priatelia medzi dvoma účtami
(kód, žiadosť, prijatie, správy), kvíz (hviezdy v cloude), Dedinka, odhlásenie.

**Zmeny pravidiel (`firestore.rules`) na spojenie s inými vetvami:**
- `rozhovory/{rid}/spravy/{sid}` create: `sid.matches('^[A-Za-z0-9]{20}$')` (id ako z addDoc). Predtým sa dalo poslať priateľovi
  správu s vlastným id s HTML, ktoré appka vložila do stránky (XSS). V kóde je navyše `esc(x.id)` v `13-priatelia.js`.
- `kody/{kod}` create: `pid` je text v tvare id a `getAfter(profily/pid).data.kod == kod` aj `rodina == auth.uid`
  (kód vzniká len v dávke s profilom, ktorý ho má; nedajú sa hromadne zaberať kódy).
- `statistiky` (`platnaStat`): `email` je `''` alebo presne e-mail z prihlásenia (`request.auth.token.get('email', '')`),
  predtým mohol ktokoľvek zapísať do prehľadu vlastníka cudzí e-mail.

**Hlavičky a CSP:**
- `firebase.json` hosting `**`: nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, CSP `frame-ancestors 'self'`,
  Permissions-Policy (kamera, mikrofón, poloha… vypnuté), COOP `same-origin-allow-popups` (Google popup ide). `storage.rules` v `ignore`.
  Hosting emulátor hlavičky z firebase.json neposiela, preto ich treba po nasadení pozrieť v prehliadači (Sieť → index.html).
- Plná CSP je v `<meta>` v `index.html`: robí ju `zdroj/zostav.js` a sám vypočíta sha256 všetkých vložených skriptov
  (vložený `<script>` alebo `onerror=` sa nespustí). Preto `emo()` už nemá `onerror` v HTML, nahradilo ho jedno počúvadlo `error`
  v `01-zaklad-stav.js`. Nové externé adresy (iný CDN, písma z Googlu) treba doplniť do zoznamu v `zostav.js`.
  `admin.html` má vlastnú CSP (s 'unsafe-inline', vypisuje len cez textContent).
- `sw.js`: adresy `/__/` (prihlásenie Firebase) sa nikdy neberú z pamäte. VERZIA cache sa nemenila.

**Odhlásenie (`30-cloud-ucet.js`):** počká na uloženie (najviac 5 s), odhlási, zmaže kópiu databázy v prehliadači
(`terminate` + `clearIndexedDbPersistence`) a kľúče `svet3:aktivne`, `dedinka-*`, `soc-caka-*`, potom obnoví stránku.
Bez internetu (neuložené zmeny) nič nemaže, aby sa nestratil pokrok. Počítadlo zlých PIN-ov ostáva.

**`storage.rules`:** nové, všetko zakázané. Appka Storage nepoužíva. Nie je v `firebase.json` ani v deploy (na pláne Spark úložisko nemusí existovať);
ak v konzole Storage existuje, vlastník tieto pravidlá vloží ručne.

**Čo ostáva (nedá sa bez servera, len zapísané):** hviezdy a odznaky si zapisuje appka sama, takže rodič s konzolou si ich vie
upraviť vo svojom účte (horné hranice sú v pravidlách). PIN chráni pred dieťaťom v appke, nie pred niekým s nástrojmi vývojára
na prihlásenom zariadení. Žiadosť o priateľstvo môže poslať ktokoľvek, kto pozná alebo uhádne kód (≈7 mil. možností);
dieťa ju prijíma samo, voľný text ide len keď ho rodič zapne. Návrh pre vlastníka: prijatie nového priateľa až po PIN-e rodiča.
Odporúčania do konzoly (App Check, obmedzenie kľúča) sú v správe pre vlastníka, nič v konzole nemenené.
## Právo a App Store (vetva `claude/pravo-appstore-73ab09`, vychádza z 5.1, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- **Texty:** `sukromie.html`, `podmienky.html` (+ `pravne.css`) v koreni, sú aj verejné stránky aj text v okne v appke.
  Zástupné `[DOPLŇ …]` (prevádzkovateľ, adresa, kontaktný e-mail, dátum) musí doplniť vlastník **pred nasadením** (test na ne upozorní).
  Texty má skontrolovať právnik. Pri podstatnej zmene textov zvýšiť `SUHLAS_VERZIA`.
- **Funkcie** (`kod/10b-rodic-pravne.js`, `kod/33-cloud-pravne.js`, `styly/64-rodic-pravne.css`): zaškrtnutie súhlasu pri vytvorení účtu,
  obrazovka súhlasu raz pre staré účty a Google z „Mám účet“; panel rodiča → Nastavenia: zásady, podmienky, stiahnutie údajov (JSON),
  zmazanie účtu a všetkých údajov (heslo alebo Google); rodičovská brána `Pravne.brana(...)` pred zdieľaním kódu priateľa a každým odkazom von.
- **Nové správanie:** odstránenie dieťaťa aj odobratie priateľa zmaže správy medzi nimi (potvrdzovacie okno to hovorí).
- **App Store:** `zdroj/appstore.md` (v `zdroj/`, aby sa nenasadil a netreba meniť `firebase.json`).
- **Zmeny pravidiel (spojiť s vetvou bezpečnosti), len tri:** 1. `rodiny/{uid}/rodic/{profil}`: popri `profil` aj dokument `suhlas`
  (funkcia `platnySuhlas`: kľúče `verzia`, `upravene`); 2. `rozhovory/{rid}/spravy/{sid}`: `allow delete` rodičovi jedného z dvoch detí;
  3. `rozhovory/{rid}/citane/{pid}`: rovnaké `allow delete`. `storage.rules` ani `firebase.json` sa nemenili.
- **Pri zlúčení:** zvýšiť `VERZIA_APPKY`/`VERZIA_NAZOV` a cache v `sw.js` (v `JADRO` pribudli tri súbory), `build`, `test`, `test:rules`.
  Návrh novinky: „Pre rodiča: zásady ochrany údajov, stiahnutie údajov a zmazanie účtu sú v Nastaveniach.“
  Pravidlá nasadiť spolu s appkou (bez nich zmazanie účtu skončí chybou).
- **Overené:** `test` OK (233 tém), `test:rules` 171/171, emulátor (375 px): registrácia bez súhlasu neprejde, so súhlasom sa zapíše;
  text v okne; brána so zlým a správnym PIN-om; export bez PIN-u; zmazanie so zlým heslom neprejde, so správnym zmaže účet, všetky jeho
  dokumenty aj správy a priateľovi ostanú jeho údaje; obrazovka súhlasu pre starý účet.
- **Neoverené:** zmazanie a súhlas cez Google, uloženie súboru a zdieľanie na iPhone, bez internetu, verejné stránky po nasadení.
- **Obmedzenia a otvorené:** správy s priateľmi odobratými pred touto verziou ostali v databáze bez odkazu (na žiadosť zmazať v konzole);
  neprijaté odoslané žiadosti z iného zariadenia sa upracú až keď si ich príjemca otvorí; záznam v `blokovani` po zmazaní účtu ostáva.
  `statistiky` obsahujú e-mail rodiča (appka ich v novinke 4.5 nazvala anonymnými): na rozhodnutie. Chýba „Nahlásiť“ správu
  a prihlásenie Apple (pozri `zdroj/appstore.md`). E-mail vlastníka je vo verejnom repozitári (`firestore.rules`, `firebase.json`) už z predošlých verzií.
## Dedinka opravy (vetva `claude/dedinka-opravy-589138`, vychádza z 5.1 `7e8a423`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

Hľadanie a oprava chýb Dedinky. Dizajn sa nemenil. Overené na emulátore (nový účet, prechod zo starej verzie, dve deti,
obnovenie stránky, bez internetu, noc, telefón na výšku aj na šírku, počítač). Skutočný telefón neoverený.

- **Opravené:** mierka scény a izby (kód bol omylom za komentárom: široký displej sa nevyplnil, izba pri stavaní mala zlú
  mierku); truhlička mala kód otvárania dvakrát a platil starší (novší vizuál s iskrami bol mŕtvy), dvojité ťuknutie na Hotovo
  preskočilo ďalšiu oslavu; šuflík stavania bol na šírku a po otočení mimo obrazovky (nástup scény nechával `transform`);
  hra nedala hviezdy, kým sa dedinka nenačítala z cloudu; tvar slova hviezda v hláškach; `zdroj/test.js` po dobehnutí skončí
  (predtým visel na 15 s časovači a vyzeral ako zaseknutý: úspech = riadok `TESTY HOTOVE`).
- **Dve čísla hviezd (rozhodol vlastník: hviezdy na míňanie):** hlavička ukazuje mešec dedinky (`hviezdyNaMinanie()`),
  kým sa dedinka nenačíta, všetky hviezdy. Hry sa odomykajú ďalej podľa všetkých získaných hviezd, profil Ja ukazuje
  všetky získané (štatistika), texty „chýba N“ pri zamknutých hrách rátajú so všetkými hviezdami. Tak to má ostať (vlastník 27. 11.).
- **Meno v hlavičke len na Domove (vlastník 27. 11.):** `paintHead` dáva `#pozdrav` `hidden` mimo Domova (aj v téme, hre, aute); avatar, zvuk a hviezdy ostávajú. Test v `test.js`, overené na 375 a 1280 px a v Mesačnom režime.
- **Ostáva (riziko):** dva telefóny naraz: kto pri pomalom internete stavia skôr, než príde dedinka zo servera, prepíše
  zmeny z druhého telefónu (dokument sa zapisuje celý). Na šírku je šuflík nízky, veci sa v ňom posúvajú.
- Skúšanie: `zdroj\spusti.cmd emulator` býva obsadený inou session; poznámky a skripty sú v zdieľanej zložke tejto session
  (`dedinka-opravy.md`).

## 5.2 Zlúčenie (vetva `claude/zlucenie-52-c1b458`, verzia 70 / 5.2, cache `svet3-v34`, NENASADENÉ, nezlúčené do `main`)

Spojené tri vetvy v poradí bezpečnosť, právo, Dedinka (aj neskoršie commity `be0e9ec`: hlavička ukazuje mešec, a `5ae7b09`:
meno dieťaťa v hlavičke len na Domove, overené na emulátore: Domov ukazuje „Ahoj, meno!“, Témy, Dedinka, Priatelia a Ja nie).
Dozlúčený aj druhý commit práva `05b11e1` (cookies, licencie, súhrn o používaní len so súhlasom): `test:rules` 182/182, test a build OK;
na emulátore sa otvoria všetky štyri texty, bez súhlasu sa `statistiky` nezapíšu, po zapnutí áno, po vypnutí sa zmažú, zmazanie účtu nechá databázu prázdnu.
Na `main` ani na web nič nešlo, čaká sa na slovo vlastníka.

- **Konflikty:** import v `30-cloud-ucet.js` (spojené `waitForPendingWrites` z bezpečnosti a `getDocsFromServer` z práva), koniec
  `zdroj/test.js` (testy súkromia aj časovač konca z Dedinky), `ODOVZDANIE.md`, `index.html` sa vždy vytvoril znova buildom.
  `firestore.rules` sa spojili samy: platia oprávnenia z bezpečnosti aj súhlas a mazanie správ z práva, `test:rules` 180/180.
- **Nájdená chyba pri spájaní:** CSP z bezpečnosti povoľuje vložené skripty podľa odtlačku. Keď mal zdrojový súbor konce riadkov
  CRLF, prehliadač ich zmenil na LF, odtlačok nesedel a **appka sa vôbec nespustila** (bez chyby v testoch). `zostav.js` teraz pred
  výpočtom odtlačkov mení CRLF na LF. Vetva Dedinky prepisuje súbory na CRLF (Windows): pri ďalšom zlučovaní použiť
  `git merge -X ignore-space-at-eol` a súbory vrátiť na LF.
- **Úvod 5.1:** berie na koniec len novinky 5.1 (`v === UVOD51_OD`), inak by vety 5.2 vytlačili dedinku. Kto prichádza z 5.1,
  dostane obyčajné okno noviniek 5.2.
- **Overené:** `test` OK, `test:rules` 180/180, `build`. Emulátor (headless Chrome 375 px, bez chýb CSP): nový účet bez súhlasu
  neprejde, so súhlasom áno (zapíše sa `rodic/suhlas`); zásady a podmienky sa otvoria v okne; PIN dobrý/zlý; dve deti a prepnutie;
  Priatelia medzi účtami A a B (kód, žiadosť, prijatie); Dedinka sa načíta, hlavička ukazuje mešec; export (deti, priatelia, súhlas,
  bez PIN-u); zmazanie účtu A: v databáze ostali len údaje B, B už nemá priateľa, prehliadač A bez údajov; prechod zo 5.1 ukáže okno
  noviniek 5.2; odhlásenie zmaže údaje Firestore z prehliadača.
- **Neoverené:** odoslanie a zmazanie správy medzi priateľmi (skúšobná správa sa neodoslala, chyba bola v mojom skripte, nie v appke),
  kvíz len testami, Google prihlásenie, skutočný telefón. Po zapnutí priateľov mal účet B v `kody` dva kódy (pozrieť, či starý ostáva).
- **Pred nasadením:** doplniť `[DOPLŇ …]` v `sukromie.html` a `podmienky.html` (kontakt, prevádzkovateľ, dátum); App Check
  a obmedzenie kľúča v konzole (odporúčanie z bezpečnosti); `storage.rules` vložiť ručne, ak Storage existuje. **Pozor:** v hlavnom
  priečinku má vlastník necommitnutú zmenu `firebase.json` (kvôli `video\`), táto vetva mení v `firebase.json` hlavičky (CSP,
  nosniff, Permissions-Policy). Pri nasadení obe zmeny spojiť, nič neprepísať. Hlavičky po nasadení pozrieť v prehliadači (Sieť → index.html).
- Vstavaný prehliadač appky Claude sa na emulátor tejto session nedostane (podáva len starú kópiu zo service workera), preto headless Chrome.

### Právo, druhé kolo (27. 11., tá istá vetva, NENASADENÉ, verzia NEZVÝŠENÁ)

- Nové stránky `cookies.html` a `licencie.html` (aj v okne v appke; odkaz v profile Ja, v paneli rodiča a pri registrácii). V `sw.js` `JADRO`.
- **Zmena správania:** súhrn o používaní (`statistiky`) sa posiela **len so súhlasom rodiča** (panel → Nastavenia → Nepovinné, predvolene
  vypnutý, vypnutie ho zmaže). `admin.html` uvidí (a vie zablokovať) len rodiny, ktoré ho zapli. Novinka z 4.5 o „anonymných počtoch“ neplatí.
- **Opravená stará chyba:** vzor dátumu v `zapisStat` nemal spätné lomky, takže súhrn sa od 4.5 nikdy neodoslal (preto môže byť
  `admin.html` prázdny). Vlastník nech v konzole overí, že `statistiky` sú prázdne.
- Overené (druhé kolo): `test`, `test:rules` 173/173, emulátor: prepínač súhrnu (predvolene vypnutý, zapnutie dokument vytvorí, vypnutie
  zmaže), nové texty v okne, odkaz v profile Ja, v prehliadači žiadne cookies. Proces `test` po „OK“ ostáva visieť (stará vec).
- `firestore.rules`: k trom zmenám vyššie pribudlo v `platnySuhlas` nepovinné pole `stat` (áno alebo nie) a upravený komentár pri `statistiky`.
- `zdroj/pravne-kontrola.md`: zákony, čo spĺňame, čo chýba, záznam o spracúvaní, návrh DPIA, postup pri úniku, kde doplniť `[DOPLŇ …]`.
- Čaká na vlastníka: forma prevádzkovateľa, kontakt, či budú platby.
- **NASADENÉ 27. 11. 2026** na slovo vlastníka („Nasaď aj tak“, cez hlavnú session; vie o `[DOPLŇ …]` v právnych textoch).
  `origin/main` = `3769e4b` (rýchly posun z tejto vetvy). Nasadené z worktree tejto vetvy (`zdroj\spusti.cmd deploy`: hosting,
  `firestore.rules`, auth), takže `video\` a necommitnuté súbory z hlavného priečinka na web nešli. Web overený: 5.2, `svet3-v34`, všetky
  nové hlavičky, štyri právne stránky 200, `video/`, `zdroj/`, `ODOVZDANIE.md`, `storage.rules` 404, ostrá appka bez chýb CSP
  (ostáva len stará 404 `a/zoznam.json`). Záloha: `Plocha\svet-za-3-minuty-5.2.zip` (bez `.git` a `node_modules`).
- **`storage.rules` nenasadené:** `firebase.json` nemá časť `storage` a appka Storage nepoužíva (Spark). Keď sa Storage zapne, vložiť ich v konzole.
- **Hlavný priečinok ostal na 5.1:** lokálny `main` je checknutý v `Documents\svet-za-3-minuty` a vlastník tam má necommitnutý
  `firebase.json` (pridané `video/**` do `ignore`) a `.gitignore`. Pred `git pull` treba jeho zmenu odložiť, po ňom do nového
  `firebase.json` (s hlavičkami) znova doplniť `"video/**"` do `ignore` a nasadzovať až potom, inak by deploy z hlavného priečinka poslal `video\` na web.

## Bezpečnosť, 2. kolo (vetva `claude/bezpecnost-2` z `claude/zlucenie-52-c1b458`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Prejdené novinky 5.2 (zmazanie a export účtu, súhlas rodiča, rodičovská brána, stránky so zásadami, súhrn o používaní) a znova Dedinka.
Overené: `test` (TESTY HOTOVE), `test:rules` 188/188 (7 nových „bezpečnosť: …“), `build`, emulátor: nový účet so súhlasom,
kúpa v Dedinke sa uloží do cloudu a vráti po načítaní, zapnutie súhrnu bez chyby, žiadne chyby pravidiel ani CSP v konzole.

**Zmeny pravidiel (`firestore.rules`):**
- `statistiky/{uid}` create/update: navyše `get(rodiny/uid/rodic/suhlas).data.get('stat', false) == true`. Súhrn o používaní
  sa do databázy dostane len so súhlasom rodiča (predtým to strážila len appka; stará 5.1 by ho zapisovala aj bez súhlasu).
- Dedinka (`rodiny/{uid}/deti/{dieta}/hra/{dok}`): `minute <= body - start + dar` (predtým `body + dar`, teda bez odpočítania
  štartu; dalo sa minúť viac, než ukazuje mešec) a pri zmene sa `start` nesmie meniť (zmena štartu by nafúkla mešec).
  Kód Dedinky sa nemenil; sessions `ded-*` nech `start` po založení nemenia a mešec nech ostáva `body - start + dar - minute`.

**Kód:** `10b-rodic-pravne.js`: rodičovská brána teraz chráni aj odkazy `mailto:`, `tel:` a iné mimo webu (predtým len http/https);
`javascript:`, `data:` a `blob:` odkazy sa vôbec neotvoria (stiahnutie s `download` ide ďalej).

**Prejdené bez nálezu:** export (PIN sa nedáva, len vlastné dáta a spoločné rozhovory), zmazanie účtu (najprv potvrdenie heslom,
po ňom zmazanie kópie v zariadení), mazanie rozhovorov (môže len rodič jedného z dvoch detí), súhlas (len vlastník, len známe polia),
zásady v appke sa vkladajú z vlastných súborov bez odkazov, export ide cez Blob a `download`.

**Čo ostáva (nedá sa bez servera):** hviezdy (`body`), dar z truhličiek (`dar`) a čakajúce truhličky si zapisuje appka sama,
horné hranice sú v pravidlách. Kto má nástroje vývojára a prihlásený účet, vie si ich pridať vo vlastnom účte (iným to neuškodí,
priatelia vidia len vyšší počet). Plná ochrana by potrebovala Cloud Functions (plán Blaze).
## Dedinka: telefóny a jednoduchšie stavanie (vetva `claude/ded-mobil-stavanie-8f610a`, vychádza z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

Telefóny (príčiny, nie jedna veľkosť):
- Staršie iPhony (Safari pred iOS 16.4): lookbehind `(?<=` v `teaser` (03) a `vetyZ` (06) zhodil celý skript appky. Prepísané, test stráži, aby sa nevrátil.
- Na šírku zaliezal spodok scény pod spodnú lištu (výpočet ju ignoroval pri nízkej scéne, min. výška 300). `DedScena.rozmer` teraz ráta lištu vždy, na nízkom displeji na šírku sa skryje horná lišta appky.
- Panel hore (nadpis, Cesta mesiaca, Všetky hry, Stavať) je jedna mriežka `.ds-panel` (2 rady na výšku, 1 rad na šírku), nič sa neprekrýva ani pri 320 px a 130 % písma.
- Bezpečné okraje: panel hore pri stavaní a na šírku pod hodinami/výrezom (`env(safe-area-inset-*)`), šuflík vpravo s okrajom.
- `dvh` má náhradu `vh` (staršie prehliadače), nástup Dedinky je len prelínanie (posun `rise` kazil meranie a pevný šuflík).
- Posun scény sa pamätá ako podiel (stred pohľadu), takže pri otočení, stavaní a návrate z hry ostane ten istý kus dedinky.

Stavanie (27-dedinka-stavanie.js, 62-dedinka-stavanie.css):
- Jeden rad skupín s kresbou (Batoh s počtom, Domčeky, Stromy a kvety…) namiesto kariet Batoh/Obchod + skupín.
- Pásik vybranej veci: kresba, cena, „ostane ti N hviezd“ (z batohu „zadarmo“, predaj), veľké Zrušiť.
- Ťahanie z pásu do dedinky (pointer events), prichytí sa k najbližšiemu žltému miestu; spustí sa len pohybom k dedinke, posúvanie pásu ho nespustí. Pustenie mimo miesta nič nekúpi.
- Svietia len miesta, kam sa vec zmestí (väčšie, s pulzujúcou žiarou); ťuk do 220 ms po posunutí scény sa nepočíta.
- Ťuk na postavenú vec ju hneď zdvihne (ťuk na žlté miesto ju presunie), druhý ťuk ju pustí. Tlačidlo sa volá Presunúť.
- Po kúpe vyletí „−cena“, mešec hore zablikne.
- Na šírku (telefón aj tablet, šírka od 560) je šuflík panel vpravo, scéna ostane na celú výšku.

Skúšanie: vlastný emulátor a skripty v zdieľaných poznámkach `mobil\` (porty 9399, 8380, server 5093, `statik.js` vyhodí CSP, lebo prepisuje porty v skripte). `p2.js` = 12 veľkostí (aj `FONT=130%`), `p3.js` = stavanie s ťahaním. Snímky `mobil\shots\c-*`, `f-*`, `s-*`.
Pri zlučovaní pozor: `26-dedinka-scena.js` html() teraz vkladá `DedCesta.vstup()` a `DedStav.tlacidlo()` do `.ds-panel`; staré absolútne pozície v `62-dedinka-cesta.css` prebije `.ds-panel .ds-cesta-vstup`.
## Dedinka farby (vetva `claude/ded-farby-ff67de`, vychádza z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, NENASADENÉ, nezlúčené)

Úloha: Dedinka farebnejšia a veselšia, deň aj noc. Funkcie ani dáta sa nemenili.
- **Steny** (`obrazky.js`, `stF` pri `stena()`, hríb, mlyn): bledé pastely palety (`*-l`, `card`) sa v Dedinke kreslia sýtejšou omietkou
  `--dv-st-sun/coral/sky/teal/leaf/violet/krem` (deň aj noc v `60-dedinka-kresby.css`). Platí aj pre budovy hier a pre farby, ktoré si dieťa vyberie.
  Krúžky farieb v šuflíku (`dstFarba`, `27-dedinka-stavanie.js`) ešte ukazujú pôvodné bledé `--*-l`; kto robí stavanie, môže ich prepnúť na `--dv-st-*`.
- **Každý domček iný:** `ODTIENE` a `odtien()` v `obrazky.js`: domček bez farieb od dieťaťa dostane podľa miesta (`miesto: kl`, jediný riadok
  v `26-dedinka-scena.js` `veci()`) jednu zo 6 až 7 ladiacich kombinácií stena/strecha/dvere (hodnoty z `VOLBY`, prvá = pôvodná kresba).
  Farby vybrané dieťaťom majú prednosť. Hlavný dom sa nemení. Náhľad „Pôvodná“ v šuflíku ukazuje základnú kresbu, nie odtieň miesta.
- **Okenice** na hlavnom dome (`okenice()`, farba dverí, inak tyrkysová).
- **Polia na druhom kopci** (`DedScena.polia()`): repka, levanduľa, maky, obilie, zelenina; zakrivené okraje, riadky kvetov ako bodky,
  medze z kríkov. Farby `--ds-pole*` (v noci tlmené, bodky svietia ako svetlušky). Na lúke viac kvietkov a 6 farieb.
- Test: `farba steny` čaká `--dv-st-coral`; nový test: susedné domčeky majú iné farby a voľba dieťaťa má prednosť.
- Snímky pred a po (deň, noc, telefón, počítač): zdieľaný priečinok poznámok `ded-farby\`.
- Skúšanie: vlastný emulátor (porty 9395/8395) a statický server, ktorý v `index.html` vyhodí CSP (inak hash nesedí po prepise portov).
## Cesta mesiaca v noci (vetva `claude/ded-cesta-mesiaca-0bff71`, z 5.2 `f6ecb93`, verzia NEZVÝŠENÁ, nenasadené, nezlúčené)

- Cesta mesiaca je nočná scéna: tmavomodrá a fialová obloha, hviezdy (trblietajú sa), súhvezdia, padajúce hviezdy, oblaky
  s odleskom mesiaca, vznášajúce sa papierové lampáše, svetlušky. Cesta ide **zdola nahor**: od námestíčka a brány v dedinke
  dole cez kopce so stromami a domčekmi (kresby z `obrazky.js`, farby `.dv-nocny`) oblohou až k veľkému žiariacemu mesiacu
  (svätožiara dýcha, krúžky, krátery). Hore je cesta užšia a zastávky menšie (perspektíva). Prejdená časť je zlatá so žiarou.
- Kresba scény: nový `zdroj/kod/27b-dedinka-cesta-noc.js` (`DedCestaNoc`), štýly nový `zdroj/styly/62c-dedinka-cesta-noc.css`.
  Obrazovku skladá `DedCesta.html` (27-dedinka-cesta.js): hore Späť (lepí sa navrch) a hlavička s postupom, scéna, dole na tráve
  Úlohy týždňa a Späť do dedinky. Nočné pozadie robí trieda `ct-noc-on` na `body` (zapína `DedCesta.po`, vypína `render`).
- Po príchode sa pohľad postaví dole k dedinke a plynulo vyjde na aktuálnu zastávku (`DedCesta.prisiel`); pri prekreslení
  (vyzdvihnutie) ostane na mieste. Prechod z dedinky `DedCestaNoc.prechod`: dedinka klesne, zhora sa spustí noc, vyjde mesiac
  s nápisom, potom sa noc rozplynie do scény. Späť ide starým prechodom s oblakmi.
- Tlačidlo Cesta mesiaca v dedinke je nočné (tmavomodré, kreslený mesiačik s trblietavými hviezdičkami); poloha ostala z 62-dedinka-cesta.css.
- Pri `prefers-reduced-motion` nič nebliká ani sa nehýbe, prechod je len krátke zatmenie a scéna skočí rovno na zastávku (overené).
- Logika postupu, truhličiek, odmien a dáta sa nemenili. Otváranie truhlice nechané na `ded-truhla`.
- Test: nová kontrola v `zdroj/test.js` (nočná scéna, mesiac, dve tlačidlá Späť, zastávka 1 nižšie ako 15 a tá nižšie ako 30).
- Snímky: priečinok poznámok sessions `ded-cesta-mesiaca\` (telefón 375, počítač 1280, prechod).
- Zlučovanie: v `27-dedinka-cesta.js` sa menili len `vstup` (ikona), `klik('cesta')`, `html`, `po`, `spat` a klik na `data-cesta-mes`;
  v `62-dedinka-cesta.css` len odstránené pravidlá starej vlnovky. `ded-farby` môže meniť `--dv-*`: scéna ich berie cez `.dv-nocny`.
## Dedinka: nové otváranie truhličky (session `ded-truhla`, vetva `claude/ded-truhla-7169ac`, NENASADENÉ, verzia nezmenená)

- Nové súbory: `zdroj/kod/27b-dedinka-truhla.js` (kresba `truhla`, `truhlaSvg`, `batohSvg`, `mesecSvg` a celé `otvor`) a
  `zdroj/styly/62b-dedinka-truhla.css` (farby podľa druhu cez `.tr-k-drevo` a ďalšie, deň aj noc, okno a všetky animácie). Zaradené
  v `zdroj/appka.html` hneď za `27-dedinka-cesta.js` a `62-dedinka-cesta.css`. Zo starých súborov som vybral len starú kresbu a starý
  `otvor` (a `TRUHLA_FARBY`), zvyšok Cesty mesiaca je nedotknutý, aby sa to dalo spojiť s `ded-cesta-mesiaca`.
- Tok: truhlička priletí a dopadne (prach, tieň), čaká a hojdá sa, svieti. Drevená a uvítacia sa otvorí na 2 ťuknutia, strieborná
  a zlatá na 3 (bodky ukazujú postup, veko poskočí a spod neho svieti). Veko sa pružne odklopí, lúče, iskry, konfety (`FX`), pri zlatej
  záblesk a dážď konfiet. Tri veci vyskočia z truhlice jedna po druhej (strieborná a zlatá s odleskom a lemom). Po výbere „Super!“:
  vec letí do batohu, hviezdy do mešca (kreslené ciele dole), potom sa okno zavrie. „Preskočiť“ a ťuk počas animácie idú rovno na
  výber. Obmedzený pohyb: jedno ťuknutie, bez letov. Pohyb len `transform` a `opacity` (lúče na pozadí sa točia ako jedna vrstva).
- Logika a dáta odmien bez zmeny (`Dedinka.truhlaNabidka`, `truhlaOtvor`). Test, build prešli. Overené snímkami po fázach (deň, noc,
  zlatá, drevená, uvítacia, široká obrazovka) a na emulátore skutočnými ťuknutiami (uvítacia truhlička, vec v batohu).
- Snímky a skript: `side-session-notes\local_269d6fc2-…\truhla\` a `truhla-snimky.js` (statický server `zaklad-50-server.js` z hlavnej
  zložky poznámok, port 5072; od 5.2 treba v CDP `Page.setBypassCSP`, inak pomocné skripty nefungujú).
- Pozor pri skúšaní: service worker drží starú verziu, po builde treba v prehliadači odregistrovať SW alebo tvrdo obnoviť.

## Zlúčenie 5.3 (vetva `claude/zlucenie-53-0549be` z 5.2 `f6ecb93`, NENASADENÉ, nezlúčené do `main`, nepushnuté)

- Zlúčené v poradí: `bezpecnost-2` (70552e3), `ded-mobil-stavanie-8f610a` (812d7e7), `ded-farby-ff67de` (cb1e831),
  `ded-cesta-mesiaca-0bff71` (3481f8e), `ded-truhla-7169ac` (f1399fc). Konflikty: `ODOVZDANIE.md` (obe časti), `index.html`
  (znovu zostavený), `zdroj/appka.html` (zaradené oba nové súbory: `62c-dedinka-cesta-noc.css` aj `62b-dedinka-truhla.css`,
  `27b-dedinka-cesta-noc.js` aj `27b-dedinka-truhla.js`), `26-dedinka-scena.js`: vetva mobil uložila 5 súborov s CRLF
  (03, 26, 27-stavanie, 61, 62-stavanie), vrátené na LF a zmeny farieb doplnené čisto.
- Mešec: dáta Dedinky (`25-dedinka-data.js`) žiadna vetva nemenila, `start` sa po založení nemení, nové stavanie aj truhlica idú cez
  `Dedinka`. Overené v databáze emulátora: kúpa 60 → `minute: 60`, `start: 0`, mešec 40, pravidlá zápis prijali.
- 5.3: `VERZIA_APPKY` 71, `VERZIA_NAZOV` '5.3', cache `svet3-v35`, 4 novinky (farebnejšia dedinka, ľahšie stavanie, Cesta mesiaca v noci, nová truhlička).
- Testy: `test` TESTY HOTOVE, `test:rules` 188/188, `build` OK.
- Emulátor (390×844, 360×640, 844×390, 1280×800; deň aj Mesačný režim): nový účet so súhlasom, PIN rodiča, novinky 5.3, uvítacia truhlička
  (2 ťuknutia, vec v batohu), stavanie (kúpa 100 → 40, „−60“, Späť vráti hviezdy, opätovná kúpa, Hotovo, po obnovení a v databáze rovnako),
  súhrn o používaní (so súhlasom `stat: true` sa zapíše `statistiky/uid`), prechod a nočná Cesta mesiaca zdola k mesiacu, scéna sa zmestí
  nad spodnú lištu, na šírku šuflík vpravo. Prechod 5.2 → 5.3: súbory 5.2 (cache v34) podložené, potom 5.3 → nový SW, cache v35, dáta ostali,
  okno noviniek 5.3. Snímky: zdieľané poznámky `zlucenie-53\` (01–29.jpg).
- Konzola: žiadne chyby appky. Len emulátorové: 404 `a/zoznam.json` (hlas je mimo repozitára) a CSP blokuje rámik emulátora prihlásenia
  `127.0.0.1:9199` (ostrá CSP povoľuje len firebaseapp.com; zlúčením sa CSP nemenila).
- Neoverené: skutočný telefón (iPhone, Android). Ostáva z farieb: krúžky farieb v šuflíku stále ukazujú bledé `--*-l` (dizajn som nemenil).
- Nasadenie len na slovo vlastníka: zlúčiť do `main`, push, `zdroj\spusti.cmd deploy`.

### 5.3 nasadená (28. 11., na slovo vlastníka „Áno, nasaď“ cez hlavnú session)
- `main` = `e87038f` (fast-forward z `f6ecb93`), pushnuté. `zdroj\spusti.cmd deploy` z worktree: hosting (3 zmenené súbory), `firestore.rules`, auth. `storage.rules` nie.
- Web overený: verzia 5.3, cache `svet3-v35`, hlavičky (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy) sedia, `video/`, `ODOVZDANIE.md`,
  `zdroj/`, `firestore.rules`, `test-out-46.txt` vracajú 404. Appka sa načíta bez chýb CSP (jediné 404 je `a/zoznam.json`, hlas mimo repozitára, aj v 5.2),
  kód Dedinky, nočnej cesty a truhlice sa načíta a kreslí. Samotnú Dedinku na webe som neotváral (potrebuje ostrý účet), overená bola na emulátore.
- Záloha: plocha `svet-za-3-minuty-5.3.zip`. Lokálny `main` v hlavnom priečinku som nemenil (necommitnuté súbory vlastníka).

## Dizajn od dizajnérov (vetva claude/dizajn-dizajneri-afbdb4, 28. 11. 2026, NASADENÉ ako 5.4 na pokyn vlastníka)

Zdroj: Figma „alex appka“ (odkaz má vlastník). Návrh je zatiaľ len 4 obrazovky na telefón: Prihlásenie, Domov, Témy,
Priatelia (prázdna). Ostatné rámy sú snímky starej appky a obrázok sovy zo Shutterstocku (licencia, nepoužiť).
Figma bez prihlásenia: kresliace plátno ovládať cez `WheelEvent` s `ctrlKey` (priblíženie) a ťahanie rukou.

- Vetva stojí na `origin/main` 5.3. Verzia ani `NOVINKY` nie sú zvýšené (urobí zlúčenie). Pri vydaní zvýšiť `VERZIA` v `sw.js`,
  aby si telefóny stiahli nové písma.
- Písmo **Mali** (OFL, `pisma/mali-*`, rodina „Svetom Ruka“) na nadpisy aj text. Písmo z návrhu (Gochi Hand) nemá Ľ, ď, ť.
- `zdroj/styly/70-dizajn.css`: tenké teplé sivé obrysy, mäkké tiene, pastelové plochy, plávajúca spodná lišta, deň aj Mesačný režim.
- Prihlásenie: bez krajiny, veľký nápis Svetom a Múdra na písmene S (`04-ucet-brana-postavicka.js`).
- Domov: bez krajiny a smerovníka k dedinke, dve tlačidlá **Prejsť si tému** a **Spustiť kvíz** (`data-tema-kviz` ide rovno
  na otázky dnešnej témy, `22-zaklad-udalosti.js`).
- Témy: oblasti sú rozbaľovacie (`details.dz-akord`, otvorené si pamätá `TEMY_OTV` v `13-priatelia.js`), témy v mriežke.
- Ešte v starom štýle: kvíz, téma, hry, Ja, Priatelia (tam majú tvrdé atramentové tiene). Čakajú na ďalšie návrhy.
- Kolo 2 (pokyny vlastníka): Témy majú oblasti len raz (rozbaľovací zoznam s pásikom postupu), Príroda má ikonu zemegule.
  Domov bez Ďalšej odmeny, Režimu do auta a Pasu (presunuté do Ja, sprievodca ukazuje tam). Nové kresby Angličtina a Objavuj,
  nové ikony lišty (`appka.html`). `zdroj/kod/20b-dizajn.js`: strom múdrosti za lístkom (tlačidlo so stromčekom posunie obsah
  Domova dole, `DomStrom`, ťuknutia rieši `Strom.klik`), Múdra letí na bidielko pri posune (`DzLet`), pri posúvaní Dedinky
  a Cesty mesiaca stoja animácie v kresbách (`body.dz-tah`). Dedinka siaha po vrch obrazovky, Cesta mesiaca má hornú hranu
  rozmazanú a bez rozmazania pozadia (sekala sa).
- Kolo 3: **jedna Múdra pre celú appku** (`DzSova` v `20b-dizajn.js`). Obrazovky majú miesta `.dz-miesto` (data-miesto,
  data-vyraz, data-prio); po `render()` Múdra preletí (vzlet, oblúk, mávanie, iskričky, pristátie s prachom, reakcia
  z `24-mudra.js`), kde miesto nie je, odletí. Domov: nad lístkom, pri posune nižšie letí do domčeka (`DzKresby.domcek`,
  v noci svieti vchod a lampáš), pri otvorenom strome letí do scény stromu. Miesta: Témy, Dedinka (na nápise), Priatelia,
  Ja (nad preukazom). Bidielko zrušené.
- Kolo 4: domček je malá búdka na konári z pravého okraja (zaberá málo miesta). Zvuk krídel je skutočná nahrávka CC0
  (`z/kridla.wav`, prvé mávnutie z OpenGameArt „Large Wings Flap“, zdroj freesound 127197), zvuk `kridla`, zapísaná v `licencie.html`.
  Let doladený: iskričky vo vlastnej vrstve `.dz-iskry` (contain: strict) a poloha z dráhy letu (žiadne meranie počas letu),
  Múdra má vlastnú vrstvu (will-change), v lete sa v kresbe hýbu len krídla, kontrola pri posune 6-krát za sekundu,
  Témy kreslia len otvorené oblasti a riadky mimo obrazovky preskočia (content-visibility). Namerané 60 snímok/s, bez zaseknutia
  počas letu (prehliadač na počítači; skutočný telefón neoverený).
- Kolo 6 (vlastník: let nebol plynulý, zvuky zlé, efekty od veci): let zjednodušený. Pred letom sa Múdra „odfotí“ do troch
  obrázkov `<img>` (krídla -40°, 22°, 58° k pôvodnému uhlu, `DzSova.snimky`), v lete sa len prepína ich priehľadnosť a
  posúva celok (nič sa neprekresľuje). Krátky oblúk 650 až 1100 ms, kĺzanie, krídla hore pred pristátím, jemné usadenie.
  Bez iskričiek, pierok, prachu a bez zvukov (nahrávka krídel zmazaná). Náhľadový prehliadač bez fokusu nekreslí snímky,
  let treba overiť okom na emulátore alebo telefóne.
- **Vydané 5.4** (verzia 72, cache `svet3-v36`, novinky 72), `origin/main` = commit 5.4, nasadené (hosting, pravidlá bez zmeny).
  Lokálna vetva `main` v hlavnom priečinku nie je posunutá (je tam necommitnutá práca), treba `git pull`.
  Let po meraní v headless Chrome (CPU 1× aj 4×): skoky štart/pristátie 0 až 3 px, jeden štart na prechod, 16,7 ms na snímku.
  Ostáva doladiť: na Témach Múdra ~0,6 s pred letom sedí pripnutá nad poľom Hľadať (čaká na dokreslenie), pri posune do domčeka
  má na začiatku letu ~0,3 s odrezanú hlavu (štartuje z polohy nad oknom). Merací skript: scratchpad `let-meranie/meraj3.mjs`.
## Dedinka cez celú obrazovku (vetva `claude/ded-celoplosna`, z 5.3 `d863f2c`, NENASADENÉ, nezlúčené, verzia NEZVÝŠENÁ)

- Horný pruh appky sa v dedinke a izbe skryje (`body.ded-v #top`), nadpis „Moja dedinka“ je len pre čítačku (`.ds-vh`). Pod hodinami na iPhone je obloha.
- Na očiach: vľavo hore menu a hviezdy (`hviezdyNaMinanie`), vpravo hore Cesta mesiaca a pod ňou veľké Stavať (na šírku v jednom rade).
  V menu (`DedScena.roh/menuHtml/menuPrepni`): Všetky hry, Zvuky (volá `Zvuk.toggle` ako #snd), Tento týždeň (ak je), Zmeniť dieťa (`data-deti`). Nič nezmizlo.
- Stavanie: ťuk na biele voľné miesto otvorí „Čo tu postavíme?“ (`DedStav.miesto`), ukáže len veci, ktoré sa sem zmestia, a skupinu, kde si dieťa môže niečo kúpiť; ťuk na vec ju tu hneď postaví (dopad, prach, farebné iskry) a otvorí farby. Ťahanie a výber z pásu ostali ako doplnok.
  Iskry sú v obale s `transform` (CSS animácia by inak prepísala atribút a pokazila meranie polohy).
- Farby (26-dedinka-scena.js): dva teplovzdušné balóny, vlajočky nad námestím (v noci žiarovky), 16 kvetinových záhonov v rôznych farbách, motýle cez deň, svetlušky v noci.
- Testy: menu namiesto tlačidla Všetky hry, ťuk na voľné miesto a postavenie z výberu. Snímky `mobil\shots\pred-*`, `po-*`, `t-*`, `m-*`, `d-*`, `g-*` (130 % písma).

### Zlúčené s 5.4 (`origin/main` `81be739`), 29. 11.
- Moje súbory mali omylom CRLF (Python na Windowse); vrátené na LF, preto bol konflikt v celom súbore.
- Múdra (`dz-m-ded`) sedí vedľa štítku s hviezdami, lebo nadpis Moja dedinka je preč.
- 70-dizajn.css posúvala scénu pod hornú lištu (`margin-top: -top-v`); keďže lišta je v dedinke skrytá, `body.ded-v .ds .ds-scena { margin-top: 0 }`.
- Plávajúca lišta 5.4: scéna ide až po spodok, pod lištou pokračuje zem (`pod` v `rozmer` aj mimo stavania). Izba má vlastné farby, Stavať a text nad lištou.
- Po Stavať sa scéna posunie k najbližšiemu voľnému miestu, ak nijaké nevidno. Nadpis Stavanie sa skryje do šírky 430 px (písmo Mali je širšie).

## Natívne správanie na telefóne (session appka-nativna, vetva claude/appka-nativna-68cee4, pre 5.5)
Hotové (bez zmeny verzie, bez nasadenia):
- `zdroj/zostav.js`: viewport `maximum-scale=1, user-scalable=no`. `manifest.webmanifest`: orientation `any` (Dedinka má aj rozloženie na šírku).
- Nový `zdroj/styly/71-nativne.css` (na konci zoznamu): text-size-adjust, touch-action: manipulation, overscroll-behavior: none, 100dvh, overflow-x: clip, user-select/touch-callout none (výnimka polia na písanie), polia aspoň 16 px, obrázky bez ťahania.
- Nový `zdroj/kod/34-nativne.js`: potlačenie gesturestart a dvojprstového touchmove (iOS), dragstart na img, draggable=false, contextmenu a selectstart len mimo polí, tlačidlo Späť (jeden zarážkový záznam v histórii; Späť klikne na zatváracie tlačidlo otvoreného okna/hry/kvízu, inak vráti na Domov, z Domova appka odíde; vo fáze brány/prihlásenia odíde hneď).
- Testy a build prešli. PWA hlava (apple-mobile-web-app-capable, theme-color, ikony, manifest standalone) už existovala, ikony ani úvodné obrázky sa nemenili.
Neoverené v prehliadači (emulátor sa nespustil, port/Java; statický server mi systém nepovolil): správanie v móde 360x640, 390x844 a na šírku, hry/Dedinka/kvíz po zmene. Selektory zatvárania v `34-nativne.js` (`.okno [data-zavri]`) sú odhad, treba skúsiť.
Len na skutočnom telefóne: pinch a dvojklepnutie na iOS, potiahnutie na obnovenie na Androide, Späť gesto Androidu, podržanie obrázka/textu, stavový riadok z plochy iOS, otočenie písma, 16 px polia bez priblíženia na iPhone.

## 5.6 Zlúčenie (vetva `claude/zlucenie-56-675c03` z `24706c6`, verzia 74 / 5.6, cache `svet3-v38`, NENASADENÉ, nepushnuté)

- Zlúčené v poradí: mudra-let, hry-lepsie, appka-nativna. Konflikty len v `index.html` (generovaný, prebudovaný), `ODOVZDANIE.md`, `manifest.webmanifest` (orientation `any`, farby odtieň C) a `20b-dizajn.js` (prvý let Múdrej z úvodu 5.5 sa napojil na nový `let(a, c, v)` cez `zUvodu`).
- `test`, `test:rules` (188/188) a `build` prešli. `NOVINKY` pre 74 doplnené.
- Overené (headless Chrome 390x844, emulátor hostingu na porte 5071; port 5060 Chrome blokuje): načítacia obrazovka, štart, let Múdrej Domov↔Témy (pristane presne), všetkých 20 hier (bez `.uvodka`, `.hra-pomoc` len pri Chytaj hviezdičky), „Ďalší level“ funguje (spustí úroveň 2), okno Čo je nové ukazuje 5.6, konfety v kóde ostali len v názvoch/komentároch, v konzole žiadne chyby.
- NEOVERENÉ: 360x640, na šírku, počítač, Mesačný režim, Dedinka (ťahanie/stavanie), kvíz a pole na písanie, zoom/odskakovanie, zvuk, zmena veľkosti okna počas letu, CSP v konzole pri všetkých obrazovkách, skutočný telefón.
- Poznámky: scrollWidth je na Domove o 1–2 px väčší než okno (391–392 vs 390) a v hrách Lietajúca sova/Bubliny/Slovo je dokument o 1–18 px vyšší než okno; treba skontrolovať, či sa stránka dá potiahnuť.
- Skripty overenia: scratchpad session (drv.js, boot.js, p5.js, pm.js); emulátor s `--config` na inom porte, lebo 5050/9199/8180 držala iná session.

### 5.6 dokončené overenie (headless Chrome, vlastný emulátor auth+firestore+hosting na 5071)
- Oprava: `html { overflow-x: hidden }` v `71-nativne.css` (konár bidla presahoval o 1 až 4 px a stránka sa dala o 1 px posunúť do strany; teraz scrollWidth = šírka okna).
- Overené 390×844, 360×640, 844×390 a Mesačný režim: Domov, Témy, kvíz, Dedinka (ťahanie karty cez pointer udalosti funguje; na šírku sa ťahá do strany), polia na písanie 16 px, gesturestart je zrušený, žiadny výber textu, overscroll none, viewport `user-scalable=no`; Múdra po zmene veľkosti okna (Témy aj Domov) pristane presne na mieste a v okne; všetkých 20 hier, „Ďalší level“; zvuky sa spustia bez chyby (počuteľnosť neoverená); v konzole žiadne chyby ani CSP, konfety nikde.
- Neoverené: skutočný telefón (pinch, Späť gesto Androidu, zvuk), dokument je v Dedinke o 1 px vyšší než okno.
- Pozor: port 5060 Chrome blokuje; service worker drží starý index.html v profile prehliadača.

### 5.6 opravy presahov (pred nasadením)
- Hry: `main.gut` mal pod obsahom rezervu 132 px pre spodnú lištu, ktorá v hre nie je → v `71-hry-lepsie.css` `body.hra-rezim main.gut` má len bezpečný okraj. Dedinka: `26-dedinka-scena.js` pridávalo +1 px k výške scény (odstránené); `.ds-vh` dostal `top/left: 0`; `--top-v` sa zaokrúhľuje nahor. Domov: stĺpec `main.gut` s bidlom je `minmax(0,1fr)` (bidlo presahovalo o 0,6 px), `.dom-nal` je `minmax(0,1fr) minmax(0,1fr)` (na 360 px presahovala nálepka o 15 px). `html { overflow-x: hidden }` ostáva ako poistka, ale bez neho sú už scrollWidth = šírka okna na všetkých skúšaných obrazovkách.
- Overené 390×844, 360×640, 844×390 (Domov, Témy, Dedinka, Priatelia, Ja, 6 hier): bez bočného presahu, Dedinka presne na výšku okna, hry na výšku okna (na šírku a pri vyššom obsahu sa rolujú, to je bežné).

### 5.6 NASADENÉ (2. 12. 2026)
- `cce995f` pushnuté na `origin/main` priamo z vetvy `claude/zlucenie-56-675c03` (hlavný priečinok má necommitnuté `firebase.json`, `.gitignore`, `video/`, preto sa lokálny `main` neposunul: `git merge --ff-only` odmietol; po vyriešení ho treba posunúť na `cce995f`; lokálny `main` je ešte na 7e8a423).
- `deploy` (hosting, firestore rules, auth) prešiel z čistého worktree, `video\` nešlo na web. Web: VERZIA_APPKY 74 / 5.6, cache `svet3-v38`. Záloha zip na ploche `svet-za-3-minuty-5.6.zip`.

## Múdra: sovie krídla a pekný odchod (vetva `claude/mudra-kridla` z 5.6 `a607397`, NENASADENÉ, verzia NEZVÝŠENÁ)

Vlastník po 5.6: „tie krídla nie sú také pekné a ani to zmiznutie“.

- **Krídla** (`obrazky.js`, `mudraCasti`): v pokoji zložené sovie krídlo (letky s oblými koncami, rad krovok v tóne tela so
  svetlými bodkami, svetlá hrana, tenké čiary medzi letkami), rovnaký obrys a svetlo ako hlava. V lete `letka(ohyb)`: rameno
  s krovkami pred telom a ruka so štyrmi letkami, ktorá sa v zápästí ohýba. `DZ_KRIDLA` v `20b-dizajn.js` má 11 obrázkov
  [uhol, ohyb]: 0 až 7 jedno mávnutie (ťah dole s letkami zaostávajúcimi hore, ťah hore s krídlom prihnutým k telu),
  8 plachtenie, 9 brzdenie, 10 krídla dopredu pred dosadnutím; po dosadnutí sa živé krídla zložia k telu.
- **Zmiznutie:** predtým Múdra kúsok vzlietla a v okne vybledla. Teraz (`vyprchaj`) sa prikrčí, odrazí a s mávaním odletí
  oblúkom za horný okraj; zmizne až mimo obrazovky. Prílet ide z toho istého miesta spoza horného okraja (bez blednutia).
  Vlastník vybral možnosť A (za horný okraj), je to urobené.
- **Overené:** testy, build, snímky fáz mávania cez deň aj v noci, lety Domov ↔ domček, Témy, odlet pri téme, návrat na Domov,
  zmena šírky v lete (všade presne na mieste). Snímky v zdieľaných poznámkach `mudra-let/`.
- **Neoverené:** skutočný telefón, emulátor Firebase (skúšané na statickom serveri).
- Po 5.5 (vetva, nenasadené): vlastník povedal prerobiť vstup v štýle 5.4. `vstupHlava`/`vstupNadpis` (04-ucet-brana-postavicka.js)
  už nekreslia krajinu (`kresbaVstup`, `kresbaVitaj` zmazané): hore Späť, malý nápis Svetom, kroky ako bodky (`.dz-vs-kroky`),
  Múdra v žiare vedľa nadpisu (výraz je 4. parameter `vstupNadpis`), popis v bubline, formulár v bielej karte, karty detí s mäkkým
  tieňom (CSS v 70-dizajn.css, sekcia „Vstup“). Platí pre Vitajte späť, Vytvoríme váš účet, Kto sa dnes učí, nové dieťa, Postavičku
  a Súhlas. Verzia nezvýšená (zvýši sa pri vydaní). Pozor: emulátor na 5050 môže držať iná session, vtedy stačí statický server
  na inom porte, appka sa pripojí na auth 9199 a firestore 8180.

## 5.7 pripravená (vetva `claude/vydanie-57-1ab0c9`, NENASADENÉ, čaká na slovo vlastníka)

Verzia 75 / 5.7, cache `svet3-v39`, NOVINKY v 75 (okno stromu, kamienky za dni, sprievodca na vyskúšanie, nové privítanie).
Základ: `claude/mudra-kridla` (5.6 + krídla a odlet Múdrej) + zlúčená `claude/dizajn-dizajneri-afbdb4` (vstup v štýle 5.4).

- **Stará sova pri štarte:** úvodná obrazovka v `zdroj/appka.html` mala Múdru napevno (stará kresba). Teraz je tam `<!--@mudra ahoj-->`
  a `zloz.js` vloží pri builde aktuálnu `mudra('ahoj')` z `obrazky.js`, takže úvod už nikdy nezostarne. Ikony a úvodné obrázky
  iPhone pregenerované (`node zdroj/uvod-obrazky.js`, potom otvoriť 127.0.0.1:5077) s novými krídlami. Ostatné načítania
  (nacitava, bezNetu, chybaNacitania) už kreslili cez `owl()` = nová Múdra.
- **Strom dvakrát:** na Domove bol stromček v hlavičke, strom nad lístkom (`StromKrajina`) aj strom za lístkom (`DomStrom`, posúval
  obsah dole). Vlastník (3. 12.): nechať strom nad témou dňa, horný stromček dať preč. `DomStrom` zmazaný, `#tyz-strom` ostáva
  v HTML skrytý (`TyzStrom.maluj`: zap = false; menu Dedinky ho stále volá), pri strome je malá kvapka (`.kr-kv`, plná = dnes poliaty).
  Bublina Múdrej na Domove nejde cez strom (šírka podľa stupňa stromu, na úzkom telefóne s veľkým stromom po 8 s zmizne).
- **Okno stromu** (`Strom.html` v 15-domov-strom-oslava.js, CSS `72-strom-57.css`): jedno okno všade (zdola vysunutá karta),
  hlavička so Späť ostáva hore, roluje len karta (`html.ms-zamok`, `touch-action: pan-y`, `overscroll-behavior: contain`).
  Scéna ako vo veľkej oslave (deň aj noc), séria, týždeň v kvapkách, rast ako pásik kvapiek a bodky stupňov (bez druhej rady stromov).
- **Séria** (`15b-seria.js`, `seriaCesta`): chodníček z kamienkov, na každom darček (klíček, kvapka, lístok, kvietok, jahôdka,
  motýlik, hviezdička), zajtrajší kamienok s otáznikom, tvary 1 deň / 2 až 4 dni / 5 a viac dní. Je v okne stromu aj vo veľkej
  oslave pre 1 až 6 dní (od 7 ostáva týždeň v krúžkoch).
- **Sprievodca** (19-profil-sprievodca.js, 21-profil-sprievodca.css): papierová kartička s páskou, modré svetlo (nie žltá),
  Múdra stojí vedľa veci a ukazuje krídlom (priletí s mávaním, `.spr-let`; pozor, `.leti` je obsadené hviezdami v 57-oslavy).
  Kroky `rob` + `hotovo` čakajú, kým dieťa naozaj ťukne (strom, šípka späť, Dedinka, Stavať, Zrušiť/Hotovo); ťuknutie inam
  zachytí `Sprievodca.pustit` (capture na window). Preskočiť pri každom kroku. Detský má 6 krokov, rodičovský ostal dlhší, ale
  strom a Objavuj si rodič vyskúša. SPR_NOVE (novinky pre starých) = okno stromu. Múdra žije cez `Mudra.reaguj/pohyb`.
- **Overené** (emulátor, bezhlavý Chrome, skript a snímky v zdieľaných poznámkach `v57/`): štart, Vitajte späť, Vytvoríme účet,
  Kto sa učí, Domov, okno stromu (rolovanie na koniec, hlavička ostáva), séria 0/1/2/5/6/9, oslava, Dedinka, celý sprievodca
  skutočnými ťuknutiami, novinky pre starého používateľa, let Múdrej; 360×640, 390×844, na šírku, počítač, deň aj noc. Testy, build.
- **Neoverené:** rolovanie skutočným prstom (emulácia dotyku v bezhlavom Chrome nefunguje ani na prázdnej stránke, skúšané
  kolieskom a posunom karty), skutočný iPhone. Testovací účet na emulátore je v poznámkach `v57/`.
- **Doplnok (vlastník: „nie všetko karty, svoj dizajn, trochu života“):** okno stromu je miesto pri strome: scéna bez rámu, pod ňou
  lúka (`--ms-luka`), séria ako kamienky na cestičke, týždeň ako konárik s kvapkami na nitkách (hojdajú sa), rast na drevenej
  tabuľke na kolíku, koruna stromu sa jemne hýbe vo vetre, kamienok poskočí pod prstom. Séria v oslave bez rámu. Sprievodca
  je vytrhnutý list z atlasu (roztrhnutý spodok, nakrivo) s červenou pečiatkou kroku namiesto bodiek. Commit `d5708d9`.
- Emulátor sa pri reštarte maže: účet znova vytvorí `v57/p0.js` (zdieľané poznámky). Vlastník dostal prihlásený emulátor
  so 100 000 hviezdami (všetkých 17 hier odomknutých).
- **Sprievodca doplnený (vlastník: „nie je dokončený, detailnejšie predstavenie Dedinky“):** v Dedinke 6 krokov: hviezdy, strom
  v strede, domček = hra, domček s lešením (len keď je nejaká hra zamknutá), Cesta mesiaca, potom Stavať a výber (skutočne).
  Scéna Dedinky sa k veci sama posunie (`scrollIntoView` v `posun`). Opravené: v rodičovskom sprievodcovi chýbal cieľ „Rodina
  a ďalšie deti“; v menu Dedinky po skrytí stromčeka chýbalo „Tento týždeň“, teraz je tam „Môj strom“ (otvorí okno stromu).
  Overené skriptom `v57/p12.js` a `p13.js` (celý detský sprievodca na telefóne aj počítači, spustenie z karty Ja, celý rodičovský).
## Kontrola obrázkov tém (vetva `claude/obrazky-kontrola-7ad534` z 5.6 `a607397`, 3. 12. 2026, NENASADENÉ, nezlúčené do `main`, verzia NEZMENENÁ)

- Skontrolovaných všetkých **233** obrázkov tém (zadanie hovorilo o 131, také číslo v appke nie je). Dve kolá: 1. kolo kresba a presahy,
  2. kolo (po pripomienke vlastníka) logika v skutočnej veľkosti: ostrov nesmie ležať na hladine, lode ponorené, postavy na chodníku, nič odseknuté, tváre.
- Výsledok: **167 v poriadku, 48 opravených, 18 prekreslených** (ťava, nosorožec, röntgen ruky, mikroskop, koľaj, pizza, ruka, vzácna voda, voľby, ostrov s palmou, tvár en-telo, sopka, krabica en-predlozky, en-cinnosti …).
  Zoznam po jednom: `side-session-notes/local_d90de033-…/obrazky-kontrola.md`.
- Nové pomocné kresby v `obrazky.js`: `pena(x1, x2, y, farba)` (voda pred loďou či ostrovom, aby boli ponorené) a `palma(x, y, s)`.
- Opravené aj dve chyby v kóde: `navigacia` a `koleso` vkladali namiesto auta text funkcie (`K.auto` je továreň, volá sa `K.auto()(…)`).
- Zmenené len `obrazky.js` a `anglictina.js`. Testy OK (233 tém), build OK. Všetkých 233 sa v appke vykreslí bez chyby (kontrola cez statický server, emulátor mala obsadený iná session).
- 3. kolo (commity 7ca49a7 až fdd0eb7): nová ruka v en-telo a pri počítaní, vlasy bez plešky, nový tlačiarenský lis; ~45 obrázkov bez presahov
  (nič cez oblaky, slnko, bubliny, okná a tabule, nič odrezané okrajom). Scény majú nové voľby: `P.luka({ bezMraku, bezOblakov })`, `P.mesto({ bezMraku })`, `P.more({ mraky })`, `P.lab({ bezOkna })`.
- 4. kolo (čiary a vznášanie): široké tvary pozadia (zem, podlaha, more, kopce) majú jemný obrys `stroke-opacity=".3"`, nie tmavú čiaru cez celý obrázok;
  obal `svg()` má `viewBox="2 2 316 176"`, takže obrysy na samom kraji rámu nevidno. Nič sa nevznáša: veci stoja na zemi, stole alebo stojane, alebo visia
  (tričko na vešiaku, zvonček na lane, erb a tabuľky na stĺpikoch, meče zapichnuté v zemi, boja namiesto kotvy, poštová taška namiesto lietajúcej obálky).
  Metla už nejde cez okno, orol nie cez strom. Pravidlo pre ďalšie kresby: široký tvar od kraja po kraj vždy s `stroke-opacity=".3"`.
- Na zlúčenie: vetvu treba zlúčiť do ďalšieho vydania (5.7 pripravuje `vydanie-57`), zvýšiť verziu a doplniť novinky tam.

### 5.7 NASADENÉ (3. 12. 2026)
- Na pokyn vlastníka cez hlavnú session („nahrame … vsetko nahrame“). Zlúčené `claude/obrazky-kontrola-7ad534` (až po `75dadbc`,
  opravené a prekreslené obrázky tém; `obrazky.js` zlúčený trojcestne po zjednotení koncov riadkov, bez konfliktu).
- **Animácia aktualizácie** (`18b-aktualizacia.js`, `73-aktualizacia.css`): raz pri prvej verzii so záznamom v `AKTUALIZACIE`
  (namiesto okna Čo je nové, cez `Novinky.skontroluj`). Krajina so slnkom alebo mesiacom, Múdra priletí, okolo nej vyrastie
  venček listov, na kopci vyskočia tri kreslené veci (atlas s pečiatkou, strom s kamienkami, maliarsky stojan) s vetou.
  Preskočiť, Escape, na konci Poďme na to. Pre ďalšiu verziu stačí pridať `AKTUALIZACIE[číslo]` (kresby v `AKT_KRESBY`).
  Skúška bez zápisu: `?aktualizacia`. Nový používateľ ju nedostane (ako novinky).
- test (OK), test:rules 188/188, build, deploy (hosting, rules, auth). Živý web: VERZIA_APPKY 75 / 5.7, cache `svet3-v39`.
  Push `HEAD:main` z vetvy `claude/vydanie-57-1ab0c9`. Záloha zip na ploche.
- Neoverené: skutočný telefón (rolovanie okna stromu prstom, animácia na iPhone).

## 5.7.1 pripravená (vetva `claude/vydanie-57-1ab0c9`, NENASADENÉ, čaká na slovo vlastníka)
- **Chyba:** pri úplne novom účte sa sprievodca vôbec neukázal. Po uložení profilu dieťaťa appka vyžaduje účet rodiča s PIN-om
  (okno Vytvor si účet rodiča, fáza `rodicTvorba`); `Sprievodca.start` sa v tej chvíli ticho vzdal a už to neskúsil.
  **Oprava:** `Sprievodca.volno()` a odklad: kým appka nie je voľná (iná fáza, téma, hra, okno novinky, účtu rodiča, oslava,
  aktualizácia, okno stromu), skúša znova každých 0,8 s (najviac 30 min). Prehliadka pre rodiča sa teraz objaví hneď po PIN-e.
- **Chyba:** nové dieťa (100 uvítacích hviezd) appka považovala za starého používateľa a mohlo dostať Čo je nové a animáciu.
  **Oprava:** pri vytvorení dieťaťa sa zapíše `videl-verziu` (30-cloud-ucet.js).
- Verzia 76 / 5.7.1, cache `svet3-v40`, NOVINKY v76. Animácia aktualizácie má záznam len pre 75, takže kto prejde zo 75,
  dostane obyčajné okno s jednou novinkou. Skúška `?aktualizacia` ukáže najnovší záznam.
- Overené skriptom `v57/p18.js`, `p19.js` (nový účet od nuly: sprievodca pri tvorbe, PIN, celá prehliadka pre rodiča, sprievodca
  dieťaťa z karty Ja, Preskočiť, po znovuotvorení sa neukáže znova) na 390×844 a 1280×800. Test a build prešli.
- **Okno stromu (vlastník, 5.7.1):** kamienky z okna preč (`seriaCesta(s, { bezCesty: true })`: len plamienok, počet dní a veta),
  kvapky týždňa už nevisia z konárika na nitkách: sedia na lístkoch v tráve a poliate sa jemne lesknú (`.ms-listky`, 72-strom-57.css).
  Kamienky ostali vo veľkej oslave série. Texty sprievodcu o kamienkoch upravené. Overené snímkou cez deň aj v noci.

### 5.7.1 NASADENÉ (3. 12. 2026)
- Na pokyn vlastníka cez hlavnú session („Áno, nasaď“). test, build, deploy (hosting, rules, auth). Živý web: VERZIA_APPKY 76 /
  5.7.1, cache `svet3-v40`. Push `HEAD:main` z vetvy `claude/vydanie-57-1ab0c9`. Záloha zip na ploche.

## 5.7.2 pripravená (vetva `claude/vydanie-57-1ab0c9`, NENASADENÉ, čaká na slovo vlastníka)
- Vlastník: sprievodca sa zasekne v Dedinke, „ťukni na niečo“ a nič nie je vyznačené. Krok „Vyber si“ (po Stavať) zvýrazňoval
  celý šuplík stavania, ale pokračoval až po Zrušiť/Hotovo; na telefóne tak svietilo „niečo“, ale nie to, na čo treba ťuknúť.
  Teraz svieti priamo tlačidlo Zrušiť alebo Hotovo (cieľ je funkcia, ktorá nájde viditeľné tlačidlo).
- **Poistka pre všetky kroky, čo čakajú na ťuknutie:** skryté tlačidlo Ďalej (`.spr-zachrana`) sa ukáže, keď cieľ 1,5 s nie je
  na obrazovke (nenašiel sa, je mimo, má nulovú veľkosť) alebo keď dieťa 12 s nič neurobí (`Sprievodca.zachrana` v `poloha`).
- Overené skriptom `v57/drv2.js` (skutočné kliknutia myšou na miesto cieľa, kontrola, či cieľ nie je prekrytý) na novom účte
  s 0 hviezdami: celá prehliadka pre rodiča aj sprievodca pre dieťa na 375×740 a 1280×800; poistka skúšaná odstránením cieľa.
- Verzia 77 / 5.7.2, cache `svet3-v41`, NOVINKY v77. Test a build prešli.

### 5.7.2 NASADENÉ (3. 12. 2026)
- Na pokyn vlastníka cez hlavnú session („Áno, nasaď“). test, build, deploy (hosting, rules, auth). Živý web: VERZIA_APPKY 77 /
  5.7.2, cache `svet3-v41`. Push `HEAD:main` z vetvy `claude/vydanie-57-1ab0c9`. Záloha zip na ploche.

## 5.7.3 pripravená: let Múdrej pri skrolovaní a miesto v Témach (vetva `claude/mudra-kridla`, zlúčený `origin/main` 5.7.2, 4. 12. 2026, NENASADENÉ, čaká na slovo vlastníka)

Čo bolo zle:
- V lete mala Múdra vrstvu `z-index: 70`, spodná lišta má 5. Pri skrolovaní počas letu sa držala v okne až po jeho spodok, takže preletela cez lištu a prekryla ju.
- Miesto v Témach (`.dz-m-temy`) bolo pripnuté k hornému okraju stránky (`top: -2px` voči telu), sedela priamo na hviezdičkách v hlavičke.

Oprava:
- `70-dizajn.css`: `.dz-sova.dz-leti` už nemá vlastný z-index (ostáva 4 ako pri sedení). Lieta pod lištou aj pod pripnutými hlavičkami (z-index 5).
- `20b-dizajn.js`: nové `DzSova.spodok()` (horný okraj `#nav`, bez lišty spodok okna). Let sa v okne drží len po lištu.
- `12-pohlady.js` + CSS: nadpis Témy je v `.tm-hl` (relative), Múdra stojí vpravo pri nadpise na hornom okraji hľadania (`right: 18px; bottom: -26px; width: 60px`).
- Verzia 78 / 5.7.3, cache `svet3-v42`, novinka „Múdra lieta krajšie“.

Overené bezhlavým Chrome so snímkami po fázach letu (375 × 812, 375 × 560 a 1280 × 800):
- Témy: pristane pri nadpise, hviezdičky sú voľné.
- Domov ↔ domček: pri nízkom okne letí nad lištou a pod ňu zájde len tam, kde je domček za lištou.
- Rýchle skrolovanie hore a dole počas letu.
- Odchod do témy a návrat domov.
- `test` a `build` prešli.

### 5.7.3 NASADENÉ (4. 12. 2026)
Na pokyn vlastníka („Áno, nasaď“): nasadené z `claude/mudra-kridla`, na webe overené `VERZIA_NAZOV = '5.7.3'` a cache `svet3-v42`, pushnuté do `origin/main`, záloha zip na ploche.

## 5.8 NASADENÉ (5. 12. 2026): živšia Dedinka, hry na celú obrazovku, hodiny, viac obsahu

Na pokyn vlastníka cez hlavnú session („Áno, vydaj“). Vetva `claude/v58-hry-obsah-be7435` (zlúčené `v58-hry-rozlozenie` a `v58-dedinka`),
push ako rýchly posun `8cb9388..4c6e02c` do `origin/main`, deploy (hosting, rules bez zmeny, auth) z tohto worktree. Na webe overené
`VERZIA_APPKY = 79`, `VERZIA_NAZOV = '5.8'`, cache `svet3-v43`. Záloha `Plocha\svet-za-3-minuty-5.8-20261205.zip` (bez `.git` a `node_modules`).
Lokálny `main` v hlavnom priečinku som nemenil (necommitnuté `.gitignore` a `firebase.json` vlastníka).

Čo je v 5.8 (podrobne v zložke poznámok: `v58-hry-obsah.md`, `v58-hry-rozlozenie.md`, `v58-dedinka.md`, `zlucenie-58.md`):
- Dedinka: pevná obloha za krajinou, mierka podľa obrazovky (tablet, počítač), zvieratká sa prechádzajú a v noci spia, zástavky na lampách, chodníky napojené.
- Hry na celú obrazovku: I alebo Y (let písmena), Kto sa skryl? (scéna podľa okna), Pexeso (mriežka podľa okna), Skladačka (dielik na mieste, počítadlo); štýly `74-hry-rozlozenie.css`.
- Koľko je hodín?: ručičky sa pri ďalšej otázke plynule pretočia (`hodOtoc`, `HRY51.hodiny.prechod`, háčik `prechod` v `Hra51.obnov`), svetlý ciferník aj v noci.
- Kresby: 7 prekreslených (banán, uhorka, sneh, krúpy, stôl, stolička, flauta), 3 nové (paradajka, lienka, kolobežka).
- Obsah: Do košíkov 6 + 6 úrovní (V záhrade a v lese, Doma, Vesmír), Vláčik 86 slov, Ktorý je iný? s obrázkovými kolami (35 dvojíc), Nájdi tieň 42, Poskladaj slovo 73. Test pripúšťa až 6 úrovní.
- 3 novinky (v 79).

Neoverené na skutočnom zariadení: pohyb zvieratiek, let písmena, zvuk pri pretočení hodín. Na pohľad: Pexeso na tablete na výšku ukazuje 2 × 6 kariet v stĺpci 528 px.

## Tablet a väčšie obrazovky: 5.8.1 (vetva `claude/v59-tablet`, 5. 12. 2026, NASADENÉ)

Základ `origin/main` `2c71603` (5.8 už nasadená, zlúčiť netreba). Pripravené ako **5.8.1**: `VERZIA_APPKY` 80, cache `svet3-v44`, `NOVINKY` „Väčšie na tablete“. Nasadené 5. 12. na slovo vlastníka („Áno, nasaď“), na webe overené `VERZIA_NAZOV` 5.8.1 a cache `svet3-v44`; pushnuté do `origin/main`, záloha zip na ploche.

- Nový súbor `zdroj/styly/75-tablet.css` (vložený v `appka.html` za `74-hry-rozlozenie.css`). Iné súbory sa nemenili, Dedinky a hier sa netýka.
- Od šírky 700 px a výšky 600 px sa horná lišta, obsah a menu zväčšia cez CSS `zoom` (`--tz`): na výšku 1,28 až 1,35
  (stĺpec 560 px vyplní šírku tabletu), na šírku 1,15 a na veľkom počítači 1,3. V Dedinke (`body.ded-v`) a v hrách (`body.hra-rezim`) zoom nie je.
- Na šírku (od 900 px) je obsah široký 1020 px: Domov v dvoch stĺpcoch (lístok vľavo, Múdra, stromček, domček a nálepky vpravo), Témy a Angličtina
  5 stĺpcov, Objavuj oblasti vedľa seba, Ja, Pas objaviteľa, Misia a panel rodiča v dvoch stĺpcoch, téma obrázok vľavo a text vpravo, kvíz otázka vľavo a odpovede vpravo.
- Okná (strom, týždeň, novinky, oslava, `.okno`) sa zoomujú tiež. Sprievodca a Múdra v lete sa nezoomujú (polohu počíta skript), majú len väčšie rozmery v CSS.
  Animácia aktualizácie má väčšiu Múdru, nadpis, veci a vety.
- Pozor: `dvh` v zoomovanom prvku sa násobí zoomom, preto `--vh: calc(100dvh / var(--tz))`. Na mobile (pod 700 px) sa nič nemení.
- Overené snímkami na emulátore (800 × 1280, 1280 × 800, 375 × 812, 1440 × 900): prihlásenie, tvorba, sprievodca, Domov, Témy, Objavuj, Ja, Pas, Priatelia,
  Misia, Angličtina, téma, kvíz, rodič, nastavenia, aktualizácia; Dedinka bez zmeny. Skutočný tablet a rozhovor s priateľom (`.dm`) nevidené.
- Hry (5.8.1): zoom aj v hrách okrem Pexesa, Skladačky, Kto sa skryl?, I alebo Y? (rozmer si počítajú z okna, 74-hry-rozlozenie.css) a Lietajúcej sovy
  (plátno; je len širšie a vyššie). Na šírku hry `--tz-hra` 1,12 a stĺpec 600 px. Ihriská s výškou v dvh (.nebo, .bub-pole, .luka) prepočítané cez `--vh`.
  V `09b-hry-51.js` (h51Let) sa let predmetu delí `currentCSSZoom`, aby dopadol presne aj v zoome. Menu (`#nav`) má zoom aj v Dedinke; horná časť Dedinky nie.
- Overené aj všetkých 20 hier a Dedinka na 800 × 1280 a 1280 × 800, hry a Dedinka na 375 × 812. Výber úrovne v Kto sa skryl? a I alebo Y? ostal ako v 5.8 (menší).
- **5.8.2** (nasadené 5. 12. na slovo vlastníka): vlastník hlásil, že na tablete (ikona na ploche, na výšku) sa niekde nedá posúvať. Chyba bola na Domove: `75-tablet.css` prepisoval spodnú medzeru `main` (132 px pre menu) na 24 px, nálepky Angličtina a Objavuj ostali pod menu. Odstránené. Dotykový posun (CDP `dispatchTouchEvent`, `mobile: true`) preverený na všetkých obrazovkách a oknách na 800 × 1280 a 1280 × 800, nič iné pod menu neostáva. V Témach chyba nenájdená, ak vlastník ešte niečo nájde, treba presné miesto. Verzia 81, cache `svet3-v45`.
- **5.8.3** (nasadené 7. 12. na slovo vlastníka): na iPhone 17 Pro (iOS 26, appka na ploche) bola dedinka posunutá. iOS 26 kreslí stránku aj pod hodiny (safe-area-inset-top 62 aj pri status-bar-style default), html padding zo `zostav.js` stránku odsunie a `.ds-hore` pridal okraj ešte raz. Oprava v `61-dedinka-scena.css`: `html:has(> body.ded-v) { padding-block: 0 }`. Overené v Chrome s `Emulation.setSafeAreaInsetsOverride` (402 × 874 s okrajom 62, 393 × 852 bez okraja, na šírku). Na skutočnom iPhone neoverené. Možno to isté na iOS 26 ešte inde, kde sa `env(safe-area-inset-top)` pridáva v obsahu (napr. `.vs-sc`, `.rd-hl`, `.so-bub`, `body.ang-rezim main`), zatiaľ neriešené. Verzia 82, cache `svet3-v46`.
- Na neskôr: poslednú kartu menu vlastník prekreslí.

## Strom múdrosti 5.9 (session strom, vetva claude/wonderful-carson-779528)

Stav 9. 12. 2026: hotové a commitnuté vo vetve, verzia nezvýšená, nenasadené, na zlúčenie do 5.9.

- **Kresba:** `stromSvg` v `zdroj/kod/15-domov-strom-oslava.js` už nemá korunu z kruhov. Kmeň, z neho konáre a tenšie konáriky
  (`stKostra`, pevné semienko na stupeň), na nich veľké listy so žilkami (`stList`), každý tretí tmavší vzadu za konármi.
  Listy pribúdajú s dňami učenia (`ST_LISTY`, `stromListov`) a sadajú rovnomerne na konáre, nie v špirále. Plody (séria) visia na stopkách.
- **Pohyb:** `zdroj/styly/72b-strom-59.css`. Konár sa natiahne (`os-kon`, dash s `pathLength`), list sa rozvinie (`os-lf`), nový list dňa
  vyrazí ako púčik so žiarou (`os-puk`, `os-ziara`), nový plod sa nafúkne na stopke (`os-pnovy`), listy trepocú (`os-tr`).
  V Dedinke, priateľoch a malých stromoch je rast vypnutý.
- **Zvuk:** nový `rast` v `02-zaklad-zvuk-hlas-efekty.js` (konárik, puk, šuchot, dva tóny). Hrá vo veľkej oslave a na Domove.
- **Okno Môj strom:** strom pri otvorení vyrastie celý, je väčší (scéna 256 px), stojí vpravo, bublina je nad Múdrou. Menu jemne:
  stupne na tabuľke sú lístky, v hlavičke lístok pri čísle.
- **Domov:** listov pribúda s každým dňom. Keď od poslednej návštevy pribudol list (`S` kľúč `strom-videl-<dieťa>`),
  rozvinie sa pred očami so zvukom. Koruna sa jemne kýve.
- **Overené:** testy, build, snímky na emulátore (375, 800×1280, 1280×800, 1440×900, noc). Skripty a snímky v zdieľaných
  poznámkach `strom59\`. Neoverené: skutočný telefón a zvuk naživo.
- Pri zlúčení: v `zdroj/appka.html` pribudol riadok `72b-strom-59.css` za `72-strom-57.css`.
## Živšia Dedinka a nové chodníky (vetva `claude/fervent-joliot-2fc9af` z 5.8.3 `2261e8b`, pre 5.9, NENASADENÉ, verzia NEZVÝŠENÁ)

**Chodníky (prečo sa doteraz „neopravili“):** staré chodníky boli krivky od dverí rovno k ceste alebo k susedným dverám. Nevedeli o veciach v ceste, preto
truhlička, lampa, zástavky, stánok aj smerovník stáli priamo na chodníku. Ďalej išli za korunou stromu, kvety lúky rástli na chodníku a dlhé rovné pásy
s ostrými zákrutami vyzerali ako káble. Teraz (`26-dedinka-scena.js`, `chodniky()`, `prekazky()`):
- Chodník sa hľadá po mriežke (Dijkstra): od dverí kúsok dopredu, potom k ceste, k prednej polovici námestia alebo k už hotovému chodníku (vetvia sa ako strom).
  Päty vecí sú zakázané, za vecou, na poliach a tesne pri veciach je drahšie. Jazierko, okraj mapy a cesta za korunou stromu sú zakázané alebo nie sú cieľom.
- Krivka sa zjednoduší, vyhladí a na dlhom úseku sa jemne vlní. Chodník je pás, ktorý je vpredu širší (perspektíva), má okrúhle konce, svetlý stred a kamienky po krajoch.
- Kvety a kytice lúky sa chodníkom vyhnú (maska). `DS_POLIA` a `DS_LUKA` sú spoločné konštanty. Výpočet trvá asi 20 ms.

**Život (`26b-dedinka-zivot.js`, `61b-dedinka-zivot.css`):**
- Dedinčania (chlapec so psíkom, dievčatko s balónikom, babka s košíkom, druhé dievčatko): po hlavnej ceste chodia tam a späť. Po chodníkoch vyjdú z dverí,
  prejdú sa a vrátia sa domov. Pohyb ide cez SMIL `animateMotion` a so zmenou hĺbky sa zmenšujú. V noci chodí len dedko s lampášom.
  Pri obmedzení pohybu stoja, pri stavaní nie sú.
- Vtáky na oblohe, kývanie trávy a stromov dieťaťa, vlnky a ryba v jazierku.
- Ťuknutie: domček klop-klop a obláčik, zvieratko poskočí so srdiečkom, strom sa zatrasie a spadnú listy, z kvetov vyletí motýlik, jazierko (kruhy a ryba),
  dedinčan poskočí a povie „Ahoj!“. Na veciach dieťaťa je obal `.ds-ziv[data-ziv]` (len mimo stavania, nie v úvode, `veci(true)`).
- Prispôsobenie: tablet na výšku má väčšiu dedinku (strop mierky 2 namiesto 1,7, menej prázdnej oblohy). Balóny sú bližšie k stredu, nezakrývajú tlačidlá.

Overené snímkami (bezhlavý Chrome, statický server bez cloudu): 375 × 812, 402 × 874 (deň, noc, nová), 800 × 1280, 1280 × 800, 2400 široké, stavanie.
Pohyb ľudí bol overený dvoma snímkami po sebe, ťuknutia snímkou počas reakcie. `test` a `build` prešli. Na skutočnom zariadení to nikto nevidel
(plynulosť na starom telefóne, SMIL v Safari, zvuk klop-klop). Treba ešte zvýšiť verziu a doplniť NOVINKY, napríklad: „Dedinka ožila: po chodníkoch
chodia ľudia, chodníky obchádzajú domčeky a všetko sa dá poťukať.“
## 5.9 opravy: Témy sa samy neotvárajú, let Múdrej na veľkých obrazovkách (vetva `claude/focused-jemison-ef009d`, NENASADENÉ, verzia sa nemenila)

- **Témy**: `TEMY_OTV` (13-priatelia.js) mala predvolene otvorenú prvú oblasť (Príroda a vesmír) a pamätala si otvorené aj po odchode. Teraz je prázdna a `go()` (21-zaklad-render.js) ju pri vstupe do Tém vymaže. Overené: 0 otvorených oblastí na 375, 800, 1280 a 1440.
- **Let Múdrej**: `DzSova.miera()` (20b-dizajn.js) počítala polohu a šírku z `offset*`, ktoré sú bez CSS zoomu z 5.8.1, takže na tablete a počítači sedela vedľa miesta a bola menšia. Teraz sa násobí zoomom (`currentCSSZoom`). Miesto na Domove a v Témach má rovnakú šírku `--sova-w` (80 px telefón, 108 px od 900 px na šírku, na tablete a počítači ju ešte zväčší zoom), takže počas letu sa veľkosť nemení. Múdra v Témach stojí vľavo od hviezdičiek (`right: 140px`), nie na nich. Bublina na Domove posunutá (`left` 98 a 126 px).
- Overené v Chrome na emulátore 375 × 812, 375 × 600, 800 × 1280, 1280 × 800, 1440 × 900: let Domov ↔ Témy so skrolovaním počas letu, nikdy cez lištu, pristane presne na mieste. Skutočný tablet neskúšaný.

## Vydanie 5.9 (10. 12.)
Zlúčené tri vetvy (strom múdrosti, živšia Dedinka s chodníkmi, Témy sa samy neotvárajú + let Múdry) do `main`, `VERZIA_APPKY` 83, `VERZIA_NAZOV` 5.9, cache `svet3-v47`, pridané NOVINKY 5.9. Konflikty boli len v `ODOVZDANIE.md` a `index.html` (ten je nanovo zostavený buildom). Testy, `test:rules` a build prešli; nasadené, živý web hlása 5.9. Na emulátore skúšané: Môj strom a Domov, Dedinka, Témy, Múdra na 375×812, 800×1280 a 1280×800. Neoverené: skutočný iPhone/iPad a rast stromu po viacerých dňoch.

Doplnok 10. 12. 2026 (5.9.2, na žiadosť hlavnej session; vlastník: „vráť pôvodný pekný strom, ale s lepšími animáciami“):

- Kresba je zasa z 5.8.3: koruna z kruhov s obrysom a tromi tónmi, plody na pôvodných miestach (`ST_KOR`, `ST_PLD`). Kostra z 5.9
  (`stKostra`, konáriky s veľkými listami) je preč.
- Rast: kmeň sa vytiahne, z neho sa natiahnu konáre (`ST_KON`, `os-kon`) schované pod korunou, koruna sa rozvinie od kmeňa ako celok
  (`os-korrast` v `72b-strom-59.css`, nie kruh po kruhu), potom vyrazia listy na okraji koruny (`stOkraj`, `stList`) a plody sa nafúknu.
  Listov na okraji pribúda s dňami učenia (`ST_LISTY`, najviac 3 až 12), sú rozložené striedavo vľavo, vpravo a hore, nie v špirále.
  Poradie plodov je tiež striedavé. Nový list dňa vyrazí ako púčik so žiarou, nový plod sa nafúkne, nič nepadá z neba. Zvuk `rast` ostal.
- Domov: rovnaký strom, rozvinie sa nový list, keď pribudol (`strom-videl-<dieťa>`). Okno Môj strom má jemné zmeny menu z 5.9 (lístky stupňov).
- Overené snímkami 375 × 812, 800 × 1280, 1440 × 900 (emulátor na 5050 mala obsadený iná session, snímky boli zo statického servera
  `strom59\srv.js` na porte 5077, bez prihlásenia). Testy a build prešli.
- Doplnok 10. 12. (vlastník: „nebudú sa žiadne karty ani ikonky ani strom hýbať svojvoľne, iba sova“): strom nemá pokojový pohyb.
  Preč je kývanie koruny (`osKyv`, `msVietor`, `krVietor`), trepot listov, hojdanie plodov, trblietanie iskier, padajúce listy v okne,
  lesk kvapiek, plameň a skok darčeka v sérii okna, poskakovanie kvapky pri strome na Domove. Ostal len rast po udalosti
  (otvorenie okna, oslava, nový list na Domove) a trasenie po ťuknutí. Padajúce listy v oslave padnú raz.
  Overené cez `document.getAnimations()`: po raste v okne beží len Múdra, na Domove nič. Opravená zrážka mien: moje
  kľúčové snímky rozvinutia listu boli `osList` ako padajúce listy v oslave, teraz `osListRoz`.
## Dedinka: bez ľudí, vchody a chodníky ku každým dverám (vetva `claude/fervent-joliot-2fc9af` nad 5.9.1 `df1f571`, NENASADENÉ, verzia NEZVÝŠENÁ)

Na pokyn vlastníka („odstráň tých ľudí z dedinky, nie sú pekní, a oprav chodníčky a cesty do domčekov a hier vstupy“):
- **Ľudia sú preč** (`26b-dedinka-zivot.js`, `61b-dedinka-zivot.css`). Podľa pravidla, že samy sa hýbu len Múdra a vybrané veci dedinky (zvieratká, dym, svetlá),
  je preč aj kývanie trávy a stromov dieťaťa a stále vlnky na jazierku. Ostali vtáky, ryba (kruhy na vode len pri jej skoku) a reakcie na ťuknutie.
- **Vchody:** stodola, iglu, skleník a stan majú v `obrazky.js` (`DVERE_X`) stred dverí, takže dostanú značku dverí a chodník (stan predtým chodník nemal).
  Hra bez dverí v kresbe (stánky, ceruzky so sovou, hviezdy, krtko, fontána, vyhliadka, vláčik, ihrisko) má pred vchodom nízku koralovú rohožku s hviezdou
  (`DedScena.brana`). Rohožka sa dá ťuknúť ako hra a nič nezakrýva. Bránka sa skúšala, ale zakrývala kresby. Pred vchodom každej hry je zaoblený plácok, kde chodník končí.
- **Chodníky:** úsek za budovou je skoro zakázaný (cena 40 namiesto 5), takže chodník nejde za budovou ani cez ňu. Hra na konci cesty pri obzore (Skladačka)
  už chodník má (pás pri obzore je povolený pri ceste). Overené výpočtom: plná dedinka 26 vchodov a 26 chodníkov. Po presune chalúpky a pridaní stodoly,
  iglu, stanu a skleníka 30 a 30. Nová dedinka s novou chalúpkou a hríbikom má 4 chodníky.
- Snímky: 375 × 812, 800 × 1280, 1280 × 800, 1440 × 900 (deň aj noc), presun domčekov, nová dedinka s domčekom. `test` a `build` prešli.
## Bidlo Múdrej len tam, kde do neho letí (vetva `claude/mudra-kridla`, zlúčený `origin/main` 5.9.1 `df1f571`, 10. 12. 2026, NENASADENÉ, verzia NEZVÝŠENÁ)

Vlastník: na počítači je stále bidlo, hoci sova nelieta, a vyzerá, že levituje.

Príčina: na šírku (počítač, od 900 px na šírku) sa Domov zmestí bez posúvania. Múdra preto nikdy neletí do domčeka a domček na konári visel prázdny vo vzduchu pod kopčekom so stromom.

Oprava: v `75-tablet.css`, v bloku na šírku, je `body.domov-v #main > .dz-bydlo { display: none; }`. Múdra na počítači stojí na trávnatom kopčeku. Miesto `dom` je skryté, preto `ciel()` vráti miesto `domov` aj pri malom posune a sova nikam neletí. Na telefóne a tablete na výšku sa Domov posúva a bidlo ostáva, Múdra do domčeka letí.

Overené snímkami:
- 1440 × 900 a 1280 × 800: bez bidla, aj s posunom stránky ostáva na kopčeku.
- 800 × 1280 a 375 × 812: pri posune priletí na bidlo.
- `test` a `build` prešli.
## Optimalizácia a „nič sa samo nehýbe“ (vetva `claude/musing-grothendieck-63b1b2` nad 5.9.1 `df1f571`, NENASADENÉ, verzia NEZVÝŠENÁ)

Plné meranie a zoznam: poznámka `optimalizacia.md` v zložke hlavnej session.
- **Dýchanie Múdry** (`59-mudra.css`, `mzDych`): `scale` na `<svg>` Chrome neposkladá mimo hlavného vlákna, stránka sa prepočítavala
  60× za sekundu. Teraz `transform: scale()`, vyzerá rovnako (0,0000 px rozdiel). Pomalý mobil, nečinnosť: Domov 2154 → 119 ms za 5 s,
  Priatelia 2389 → 123 ms, Témy 2184 → 971 ms, Ja 3227 → 1631 ms (zvyšok je Múdra v kontajneri letu `.dz-sv-let`, súbory bidla).
- **Dedinka** som nemenil: vetva `claude/fervent-joliot-2fc9af` odstránila ľudí (SMIL) a vietor v tráve, čo bolo 100 % výkonu.
  Po zlúčení oboch vetiev: 5000 → 662 ms za 5 s.
- **Pravidlo vlastníka 10. 12.** (samy sa hýbu len Múdra a zvieratká, dym, svetlá v Dedinke): nový posledný štýl
  `zdroj/styly/80-pokoj-bez-pohybu.css` vypína stále pohyby kariet, ikon, tlačidiel, štítkov, obrázkov tém, osláv, hlavičky,
  krajiny na Domove a v Dedinke stromu, oblakov, balónov a truhly. Ukazovatele (načítavanie, sprievodca, čítanie nahlas, čas v hre) ostali.
  Strom nechaný na session stromu. Test v `zdroj/test.js` stráži, aby sa nekonečná animácia mimo Múdry, Dedinky a stromu nevrátila.
- Pamäť bez úniku, Firestore bez zbytočných čítaní (0 požiadaviek pri prechode kariet).
- Pri zlúčení: `zdroj/appka.html` má nový riadok `80-pokoj-bez-pohybu.css` za `75-tablet.css`, musí ostať posledný (kontroluje test).
- `test` a `build` prešli, skúšané na emulátore 375×812, 800×1280, 1440×900 (Domov, Témy, Ja, Priatelia, Hry).

## Vydanie 5.9.2 (10. 12.)
Zlúčené štyri vetvy (pôvodný strom s novým rastom, Dedinka bez ľudí a vetra s chodníkmi, Múdra bez konára na počítači, optimalizácia s `80-pokoj-bez-pohybu.css` ako posledným štýlom) na 5.9.1. `VERZIA_APPKY` 85, `VERZIA_NAZOV` 5.9.2, cache `svet3-v49`. Testy, `test:rules` (188/188) a build prešli, nasadené, živý web hlási 5.9.2. Skúšané na emulátore: Domov, strom, Dedinka na 375×812 a 800×1280, Domov na 1440×900. Neoverené: veľký strom (vyšší stupeň), Dedinka na 1440×900, skutočný iPhone/iPad. Tip: emulátor drží starú verziu v service workeri, pri skúške odregistrovať SW a zmazať cache.

## 5.9.3 pripravená: vždy len jedna Múdra (vetva `claude/mudra-kridla`, zlúčený `origin/main` 5.9.2 `48669d3`, 11. 12. 2026, NENASADENÉ, čaká na slovo vlastníka)

Vlastník: pri výbere profilu sova odletí a v nadpise je druhá, sú dve.

Príčina: obrazovky brány (výber dieťaťa, prihlásenie, vytvorenie účtu, postavička, súhlas rodiča) a úvodné logo Svetom mali v nadpise vlastnú nakreslenú sovu. Lietajúca Múdra (`#dz-sova`) tam nemala miesto, preto asi sekundu odlietala za horný okraj. Medzitým už bola vidno aj nakreslená sova v nadpise.

Oprava:
- `vstupNadpis` a logo (`04-ucet-brana-postavicka.js`): v kruhu nadpisu je miesto `data-miesto="nadpis"` a na logu `data-miesto="logo"`. Múdra tam priletí, aj z úvodnej obrazovky.
- Nakreslená sova je len náhrada `.dz-nahr`. Je skrytá, keď beží lietajúca Múdra (`body.dz-jedna`).
- Poistka v `20b-dizajn.js`:
  - `priprav()` zmaže každý iný `.dz-sova` prvok.
  - Keď nová obrazovka nemá miesto, ale má vlastnú viditeľnú nakreslenú Múdru (`inaSova()`), lietajúca hneď zmizne (`zmizni()`) a neodlieta popri nej.
- Test v `zdroj/test.js` (JEDNA MUDRA): nadpis brány má miesto, nakreslená sova je len v náhrade, poistka existuje.
- Verzia 86 / 5.9.3, cache `svet3-v50`, novinka „Len jedna Múdra“.

Overené bezhlavým Chrome so skúšobným stavom (počíta viditeľné sovy na obrazovke v každej snímke): výber profilu, rýchle prepínanie profilov (výber, dieťa, výber, dieťa, výber), úvod s logom, prihlásenie, Domov → Témy, odchod do témy, návrat domov, Dedinka, kvíz. Na 375 × 812, 800 × 1280 a 1440 × 900 bola vždy najviac jedna. `test` a `build` prešli.
- Doplnok 11. 12. (5.9.3, vlastník: „ešte tam, že ten strom rastú konáre“): konáre sú vidno. Z vrchu kmeňa sa vystrú cez korunu von
  (stred zakryje koruna, nižšie časti a konce trčia von), z konca vyrazí vetvička, až potom listy na konári aj vetvičke.
  Počet konárov podľa dní učenia (`ST_KONARE`, `stromKonarov`), dĺžka podľa pokroku v stupni (`stPokrok`); `stromSvg` berie `o.dni`
  (náhrada za `o.listy`). Najnovší konár (`novyList`) vyrastie posledný s púčikom. Domov: po novom dni učenia vyrastie najnovší konár,
  vetvička a list (`.kr-strom.rastie .os-kon.novy`), kľúč `strom-videl-<dieťa>` je teraz stupeň × 1000 + dni. Potom strom stojí.
  Kresba koruny je stále z 5.8.3. Overené snímkami 375 × 812, 800 × 1280, 1440 × 900 pri 3 až 40 dňoch.

## Vydanie 5.9.3 (13. 12.)
Zlúčené vetvy `mudra-kridla` (vždy len jedna Múdra) a `wonderful-carson` (stromu rastú konáre) na 5.9.2. `VERZIA_APPKY` 86, cache `svet3-v50`, NOVINKY doplnené, `80-pokoj-bez-pohybu.css` ostal posledný štýl. Testy, `test:rules` (188/188) a build prešli; na emulátore skúšané prihlásenie, výber profilu, Domov, Môj strom (všetky stupne stoja) a Dedinka. Nasadené po priamom potvrdení vlastníka, živý web hlási 5.9.3.

## 5.10 pripravená: veci navyše v hrách (vetva `claude/laughing-goldwasser-ba91b7`, 13. 12., NENASADENÉ, čaká na slovo vlastníka)
Obsahuje aj 5.9.4 (animácia stromu, vetva `claude/gifted-curie-55fa90`) nad `origin/main` 5.9.3. Verzia 88, cache `svet3-v52`.
- Nový `zdroj/kod/09c-hry-bonusy.js` (kresby a pravidlá) a `zdroj/styly/76-hry-bonusy.css`.
- Lietajúca sova: štít (12 s, jeden náraz), slimák (6 s), raketa (3,5 s, letí sama a nič jej neublíži), život navyše (najviac o jeden nad začiatok), veľká hviezda (+5). Vec príde každú 3. až 5. medzeru; štítok s časom je na plátne.
- Chytaj hviezdičky: hodiny (+5 s), štít, dvakrát, slimák. Krtkovia: hodiny, dvakrát, slimák. Bubliny: hodiny (+8 s), dvakrát, štít.
- Pexeso: lupa po dvoch dvojiciach (raz za hru). Opakuj po mne: druhá šanca po 3., 6., 9. rade. Kvízy, skladačka a hry s úrovňami bez zmeny.
- Legenda pred štartom ukazuje, čo sa dá zobrať. Testy (blok BONUSY_510) a build prešli; na emulátore skúšané na telefóne, sova aj na šírku. Zvuk a skutočné hranie prstom neskúšané.
## Domov na jednu obrazovku, 5.11 (17. 12., vetva `claude/domov-jedna-obrazovka`, nenasadené)
Vlastník: „aktuálny dizajn je lepší, len zúž hlavnú obrazovku tak, že sa tam nebude dať scrolovať, zjednoduš to pre deti 5 až 12 rokov, bez zbytočných textov.“ Vizuál (písma, farby, kresby) sa nemenil, len rozloženie a texty Domova.
- Začaté z `origin/main` (5.9.3). **5.10 (bonusy v hrách, vetva `laughing-goldwasser-ba91b7`, APPKY 88, cache v52) tu nie je.** Táto vetva má APPKY 89 / `5.11` / cache `svet3-v53`; pri zlučovaní s 5.10 sa stretne `01-zaklad-stav.js`, `sw.js`, `18-zaklad-novinky.js` a `index.html` (po zlúčení `build`).
- `12-pohlady.js`: Domov = Múdra + bublina + strom, lístok témy dňa (štítok „Téma dňa“, kategória, obrázok, nadpis), **jedno hlavné tlačidlo** `.dom-hlavne` (Prejsť si tému; po téme Ideme na misiu, kým nie je misia splnená; potom Zopakovať tému), pod ním tri dlaždice `.dom-tri`: Kvíz (nová `.kviz-karta`), Angličtina (`.ang-karta`), Objavuj (`.objavuj-karta`). Preč: dátum, text pod nadpisom, riadok o zamknutej misii, domček „Tu bývam!“ (`.dz-bydlo`), podtexty dlaždíc. Bez posúvania sa Múdra do domčeka nikdy nepresúva (`DzSova.stavPosunu`).
- Nový štýl `zdroj/styly/76-domov-jedna.css` (pred `80-pokoj-bez-pohybu.css`): `#main` na Domove má výšku okna (`--vh`, `--top-v / --tz`), obrázok lístka sa zmenšuje a zväčšuje (min 120 px, max 62 cqw), na tablete na šírku lístok vľavo, Múdra a dlaždice vpravo. Popisky spodnej lišty teraz 14 px (boli 11 px) na všetkých obrazovkách.
- `test.js` (riadok 865): Domov už nemá `dz-bydlo`, má `dom-hlavne`.
- Overené v emulátore (`demo-svet-za-3-minuty`) pri 360×640, 390×780, 768×1024, 1024×768, 1280×800: `scrollHeight` = výška okna, nič sa neposúva, nič nie je prekryté lištou. Testy a build prešli. Nevyskúšané na skutočnom telefóne a Galaxy Tab A8; dlhý názov témy (2 riadky) na 360×640 sa vojde; nevyskúšané s plným stromom (st4/st5) a s Mesačným režimom.

## Vydanie 5.11 (17. 12.): zlúčené 5.9.4 + 5.10 + 5.11
Zlúčené: oprava otvorenia stromu (5.9.4), bonusy v hrách (5.10, vetva `laughing-goldwasser-ba91b7`) a Domov na jednu obrazovku (5.11, vetva `domov-jedna-obrazovka`). `VERZIA_APPKY` 89, `VERZIA_NAZOV` 5.11, cache `svet3-v53`. Konflikty boli vo verzii, `sw.js`, NOVINKÁCH, `appka.html` (oba štýly, `80-pokoj-bez-pohybu.css` ostal posledný) a `index.html` (nanovo zbuildovaný). `test` a `build` prešli. Na emulátore skúšané: Domov bez posúvania (375×812, 800×1280, 1440×900), Let Múdry (legenda, štart, vec sa objaví). Neoverené: ostatné hry s bonusmi, zvuk a skutočné hranie, iPhone. Nasadené po priamom potvrdení vlastníka, živý web hlási 5.11.

## 5.11.1 (gifted-curie, 17. 12.) – nasadené
Domov vyváženejší (Kvíz vedľa témy, dve dlaždice Angličtina a Objavuj, na šírku Múdra a dlaždice uprostred). Pexeso: lupa po polovici dvojíc, ukáže jednu dvojicu. Opakuj po mne: druhá šanca raz za hru po 5. rade.

## Domov doladenie, 5.11.2 (17. 12., vetva `claude/domov-dolad`, nenasadené)
Vlastník po 5.11.1: obrázky nie sú pekné, hlavná karta divne usporiadaná, obrázok mal byť menší, strom levituje. Začaté z `origin/main` (5.11.1). `VERZIA_APPKY` 91, cache `svet3-v55`, NOVINKY doplnené.
- Všetko v `zdroj/styly/76-domov-jedna.css` (blok „5.11.2“ na konci), `12-pohlady.js` sa nemenil.
- **Strom**: trávnatý kopček (`.dom-hore::before`, predtým len na tablete na šírku) je teraz pod Múdrou a stromom na všetkých veľkostiach, strom naň stojí (`bottom: 14px`) a má tieň (`.kr-strom::after`). Na nízkych telefónoch (max-height 700 px) je strom zmenšený na .64 a bublina užšia, aby ho neprekrývala.
- **Karta**: obrázok témy sa už neorezáva (bol `slice` v natiahnutom rámčeku, rezalo slnko, strom aj bicykel), je 16:9, vycentrovaný, šírka podľa výšky okna (max 80 % karty, na tablete na výšku 66 %), nadpis na stred, nezalamuje sa tlačidlo „Prejsť si tému“. Voľné miesto berie horná scéna (Múdra, kopček, strom; max 190 px), dlaždice sú pri lište.
- Kvíz-ikona, Angličtina a Objavuj sa nemenili (kresby DzKresby a ikn('terc') v dlaždiciach sú v poriadku); obrázky tém (`scene()`) sa neprekresľovali (233 tém), len sa ukazujú celé.
- Overené v emulátore (scrollHeight = výška okna, strom v stupni semienko aj plne vyrastený): 360×640, 390×780, 768×1024, 1024×768, 1280×800. Nevyskúšané: skutočný telefón/Tab A8, Mesačný režim, dlhý názov témy po tejto úprave.

## Domov 5.11.3 (17. 12., vetva `claude/domov-5-11-3` z `claude/domov-dolad`, nenasadené)
Vlastník: kopec nie je pekný, na tablete obrovské štvorce a malé ikony, Múdra veľká, prispôsobiť každému telefónu. `VERZIA_APPKY` 92, cache `svet3-v56`, NOVINKY doplnené.
- `21-zaklad-render.js`: nová `mierkaOkna()` (volá ju `vyskaHlavicky` pri vykreslení aj `resize`) nastaví `--dk` = výška okna (v zoome tabletu vydelená `--tz`) / 800, v rozsahu 0,62 až 1.
- `76-domov-jedna.css` (bloky 5.11.2 a 5.11.3 na konci): kopec je trojvrstvový vlnitý SVG (svetlý, stredný, predný s trávou a tenkou čiarou, osobitná nočná verzia pre Mesačný režim), bez elipsy a rámu. Múdra `76px * --dk`, strom `scale: --dk * .74`, horná scéna `104 až 150px * --dk`, bublina sa zužuje podľa šírky stromu. Dlaždice: výška `max(72px, 94px * --dk)`, ikona `max(34px, 48px * --dk)`, písmo 16 až 19 px, tlačidlá aspoň 56 px. Obrázok témy max 440 px (na šírku 480 px). Voľné miesto na vysokých oknách je okolo karty (`margin-block: auto`), nie v obrovských dlaždiciach. Na tablete na šírku sú karta a pravý stĺpec vycentrované.
- Preč sú pevné výšky dlaždíc 150/170 px a blok pre `max-height: 700px`.
- Overené bezhlavým Chrome v emulátore (scrollHeight = výška okna) pri 360×640, 390×780, 412×915, 768×1024, 800×1280, 1024×768, 1280×800, s malým aj vyrasteným stromom; snímky v `side-session-notes/local_d90de033-.../domov-5-11-3/`. Nevyskúšané: skutočné zariadenia, Mesačný režim (nočný kopec nevidený), dlhý názov témy.

## Domov 5.11.4 (17. 12., vetva `claude/domov-5-11-4` z `claude/domov-5-11-3`, nenasadené)
Vlastník: „stále mi tam niečo nehrá, nejaká stiesnenosť“. `VERZIA_APPKY` 93, cache `svet3-v57`, NOVINKY doplnené.
- `76-domov-jedna.css` je napísaný načisto (nahromadené prepisy z 5.11 až 5.11.3 sa bili): jednotná škála medzier `--g` (14 až 22 px podľa `--dk`) medzi blokmi, v karte výplň `--g`, medzi dlaždicami a lištou `--g`. Kopec má 4 vrstvy a výšku 64 px × `--dk`, horná scéna 130 px × `--dk` (112 až 176), Múdra a strom stoja na kopci, bublina je užšia než miesto po strom.
- `12-pohlady.js`: z karty zmizol štítok kategórie (ostal len „Téma dňa“); premenná `k` preč.
- Na nízkych telefónoch (max-height 700 px) sú dlaždice v jednom riadku (ikona vľavo, popisok vpravo) a strom je menší, aby ostal vzduch a nič sa nedotýkalo.
- Overené bezhlavým Chrome v emulátore, scrollHeight = výška okna pri 360×640, 390×780, 412×915, 768×1024, 800×1280, 1024×768, 1280×800, s malým aj vyrasteným stromom; snímky v `side-session-notes/local_d90de033-.../domov-5-11-4/`. Nevyskúšané: skutočné zariadenia, Mesačný režim, dlhý názov témy.

## Domov 5.11.5 (18. 12., vetva `claude/domov-5-11-5` z `claude/domov-5-11-4`, nenasadené)
Vlastník poslal snímku okna 808×1197 (starší vzhľad: orezaný obrázok, bez kopca); v 5.11.4 už obrázok je celý 16:9 a kopec je, preto sa riešilo len rozloženie na tablete na výšku. `VERZIA_APPKY` 94, cache `svet3-v58`.
- `76-domov-jedna.css` (bloky 5.11.5 na konci): pri šírke od 700 px na výšku je obsah (aj hlavička) vycentrovaný max 440 px (v zoome ≈ 600 px na obrazovke), obrázok témy max 64 % karty / 300 px s výškou podľa okna (`vh − 620`), horná scéna max 200 px, dlaždice min 104 px.
- Overené v emulátore (scrollHeight = výška okna, malý aj vyrasteným strom): 360×640, 390×780, 412×915, 700×1000, 768×1024, 808×1197, 800×1280, 900×1300, 1024×768, 1280×800; snímky v `side-session-notes/local_d90de033-.../domov-5-11-5/`. Nevyskúšané: skutočné zariadenia, Mesačný režim.

## Domov 5.11.6 (18. 12., vetva `claude/domov-5-11-6` z `claude/domov-5-11-5`, nenasadené)
Vlastník: „vymaž tu prírodu hore, lebo vyzerá, že tam nepatrí, je taká vyseknutá“. Kopec pod Múdrou a stromom je preč na všetkých veľkostiach (`76-domov-jedna.css` aj starý v `75-tablet.css`), pod stromom ostal len jemný tieň. Kopec už znova nepridávať bez pokynu vlastníka. Z noviniek 5.11.2 až 5.11.5 sú preč zmienky o kopci. `VERZIA_APPKY` 95, cache `svet3-v59`. Skúšané v emulátore 390×780, 808×1197, 1024×768 (bez posúvania).

## Domov 5.11.7 (18. 12., vetva `claude/domov-5-11-7`, nasadené 18. 12. na slovo vlastníka)
Vlastník vybral podobu A (obrázok témy cez celý vrch karty) a vadilo mu, že sova a strom sa bez kopca vznášajú. Teraz stoja nohami na hornej hrane karty (na tablete na šírku na hornej hrane dlaždíc), obaja majú rovnaký malý tieň. Štítok „Téma dňa“ je pod obrázkom, na nízkych telefónoch na oblohe obrázka. `VERZIA_APPKY` 96, cache `svet3-v60`. V emulátore 10 veľkostí od 360×640 po 1280×800 bez posúvania. Mesačný režim a skutočné zariadenia neskúšané.
Nasadením 5.11.7 išli na web aj zmeny 5.11.2 až 5.11.6 (predtým bola na webe 5.11.1).

## 5.11.8 sekanie a prekrytia (18. 12., vetva `claude/vykon-5-11-8` z `main` e88a2d3, nasadené 18. 12. na slovo vlastníka)
Vlastník po 5.11.7: seká to, obrázky cez seba, sova.
- **Dedinka:** vyše 60 stálych animácií vnútri veľkej kresby (staršie než 5.11.x). Na emulátore so spomaleným procesorom: 390×780 v pokoji z 55 na 180 snímok za 3 s, 800×1280 z 34 na 123. Stále pohyby hviezd, svetiel, motýľov, vtákov, ryby, dymu aj prechádzky zvieratiek stoja (`80-pokoj-bez-pohybu.css`); zvieratko občas poskočí (`26b-dedinka-zivot.js`). Nevracať stále animácie do veľkých kresieb.
- **Domov (chyba z 5.11.7):** pri nižšom okne (808×1000, 412×730, 360×560, telefón na šírku) karta prekrývala dlaždice a dlhý pozdrav sa schoval za kartu. `dorovnajDomov()` v `21-zaklad-render.js` zmeria obsah, zhustí ho (`body.domov-tesno`) a zmenší kartu; keď sa nezmestí ani tak, stránka sa posúva.
- **Sova:** v emulátore pri prechodoch medzi záložkami vždy práve jedna a dosadne presne; chybu sa nepodarilo zopakovať.
- **Ostáva:** vstup do Dedinky na tablete má jeden dlhý záber (~1 s pri 6-násobnom spomalení, pod obláčikmi); strom na tablete v emulátore ~40 snímok/s. Skutočné zariadenie neskúšané.
`VERZIA_APPKY` 97, cache `svet3-v61`. Meranie a snímky: poznámky session `local_d90de033…/vykon-5-11-8`.

### 5.11.8, iPhone s výrezom (18. 12.)
Vlastník: na iPhone 17 Pro „zabugované, poposúvané“. Každá obrazovka bola o 96 bodov vyššia než displej: `html` má odsadenie o výrez hore aj dole (01-zaklad) a `body` k tomu `min-height: 100dvh`. Domov sa preto posúval a zmenšoval. Oprava v `71-nativne.css` (výšku `body` znížiť o výrez) a v `76-domov-jedna.css`; `dorovnajDomov` pri pár chýbajúcich bodoch najprv len zmenší medzery (`body.domov-uzsie`). Skúšané v Chrome s emulovaným výrezom 402×874 (62/34), nie na skutočnom iPhone ani v Safari.

## 5.12 menej textu a ozdôb (18. 12., vetva `claude/menej-textu-5-12` z 5.11.8, nasadené 18. 12. na slovo vlastníka)
Na žiadosť vlastníka ("zbytočne textové veci, hrozná animácia, kamienky"). Oslava po téme dňa: len strom, nadpis, séria, prípadný odznak a Pokračovať; bez lístia, lúčov, ohňostroja, pred/po a chodníčka. Okno „Môj strom“ bez prebytočných viet a chodníčka. Bez bodkovaných pozadí a bez lúčov/krúžkov za Múdrou (kvíz, výsledky, odznak). Kratšie texty: Ja, Priatelia, Objavuj, odznak, misia. Pravidlá sú v `80-pokoj-bez-pohybu.css`. Po recenzii aj bez iskier na konci témy. Skontrolované na emulátore (402×874, 375×667, 800×1280); neskúšané na skutočnom zariadení ani v Mesačnom režime.

## 5.13 plynulosť a jedna Múdra (19. 12., vetva `claude/zen-bhabha-9d75ef` z 5.12, NENASADENÉ)
Vlastník: „neuveriteľne to seká, sova nefunguje, obrázky cez seba“. Merané bezhlavým Chrome, 4× spomalený procesor, 390×780, 800×1280, 808×1197.
- **Príčina sekania:** Múdra mala v pokoji stále animácie vnútri SVG (šatka, hlava, oči, pierko), stránka sa prepočítavala a prekresľovala 60× za sekundu na každej obrazovke. Teraz `24-mudra.js` púšťa jednorazové pohyby (`.mz-i-*`, `59-mudra.css`), stále sa hýbe len dýchanie na HTML obale lietajúcej. Domov v pokoji 704 → 101 ms za 3 s, tablet Môj strom 1626 → 636 ms, Témy rozbalené (skrol) 2272 → 1471 ms. Nevracať nekonečné animácie dovnútra `svg.mudra` (stráži `test.js`).
- **Vstup do Dedinky:** iskry stromu prekresľovali celú kresbu; vypnuté v `80-pokoj-bez-pohybu.css`. Kreslenie pri vstupe (390×780) 712 → 166 ms.
- **Dve sovy:** pod oknom noviniek a pri zatváraní sprievodcu sa lietajúca skryje.
- **Prekrytie:** Môj strom na telefóne orezával košík s hviezdami (`72b-strom-59.css`). Iné prekrytia sa na meraných veľkostiach nenašli.
- **Ostáva:** vstup do Dedinky má stále dlhé úlohy (až ~0,4 s pri 4× spomalení, prepočet ~4000 prvkov kresby); prechod medzi záložkami 0,05 až 0,26 s. Neskúšané na skutočnom telefóne/tablete ani v Safari.
- **Spiaca Múdra (Mesačný režim):** kývanie a „Zzz“ skončia po štyroch kolách, ostáva len dýchanie (asi 50 až 80 ms za 3 s aj pri 4× spomalenom procesore).
- **Kontrola sovy (tri veľkosti):** nikdy dve naraz, pri dotykovom skrole sediaca sova nejde cez lištu (odchýlka najviac 3 px), na všetkých záložkách sa sama ozve. Merania a skripty: priečinok poznámok session `local_269d6fc2…/vykon-5-13/` (mimo repozitára).
- **Hry (nálezy zo skúšania):** vrátený trojuholník „hrať“ (premenná `--dk` mierky Domova prepisovala farbu, teraz `--mierka-domov`; tým sa v celej appke vrátili aj ostatné tmavé farby z `--dk`, Domov vyzerá rovnako a neposúva sa), „z učenia“ pri hviezdach na preukaze a „Chýba N hviezd z učenia“, Cestička má na telefóne 390×780 šípky na obrazovke (na 360×640 sú tesne na spodnej hrane), Poskladaj slovo sa zmestí do riadku, pridanie dieťaťa po PIN, pád po poslednom kole, texty v hrách a truhle, Priatelia so žiadosťou, väčšia plocha malých tlačidiel.
- **Kresby tém:** zlúčená vetva `claude/priceless-bell-6abe4c` (60 opravených kresieb v `obrazky.js`). Na kartách tém (pomer asi 1,38 : 1) sa rezal text v `volby`, `hlad`, `cudzi`, `pismo` a `cesta` bola na hrane: posunuté dovnútra. Pri novej kresbe držať text medzi x 44 a 276. `obrazky.js?v=` netreba zvyšovať, v=99 ešte nikde nebola nasadená.
- **Angličtina:** opravené orezané kresby `en-ovocie`, `en-povolania`, `en-cas`.
- **Neurobené, na rozhodnutie:** dve meny hviezd (míňanie vs. učenie); sprievodca nového dieťaťa (strom ako malé semienko je v zvýraznení sotva vidno, kroky 7/8 z hlásenia neoverené); text okna PIN po registrácii; skladačka bez vzoru a s rovnakými prázdnymi dielikmi; pexeso 2×8; krtkove štítky cez horný rad; kvíz s červeným priebehom pri prehre; počítadlo 6 vs. 5; drobné písmo; prepínače 32 px; nejasné texty; bublina s ponukou prehliadky; 404 `a/zoznam.json`.

## 5.13 NASADENÉ (19. 12. 2026)

Nasadené na pokyn hlavnej session, main = f783b9d (hosting a pravidlá), cache `svet3-v63`, VERZIA_APPKY 99.
Záloha `Desktop\svet-za-3-minuty-5.13.zip`. Na webe overené: VERZIA_NAZOV, `index.html`, `obrazky.js`, `anglictina.js`.
Neoverené na skutočnom telefóne. `cookies.html` má na webe stále nedoplnené údaje „DOPLŇ“ (bolo tak už pred 5.13).

## 5.14 obrázky tém (22. 12. 2026, vetva `claude/v514-obrazky-20b562` z 5.13, NENASADENÉ, verzia nezmenená)

Zmenené len `obrazky.js` a `anglictina.js` (kresby `en-cas`, `en-ovocie`, `en-hudba`). Tém s obrázkom je 233 (nie 131). Pred/po obrázky a zoznam: `side-session-notes\local_269d6fc2…\v514-obrazky\`.
- **Spoločné časti (zdvihnú ~70 scén naraz):** `kid()` má teraz krk, trup, obe ruky, nohy a topánky (pôvodne len „kolík“ bez rúk a nôh; podpis, kotva, výška a hlava rovnaké, `ludko`/`arm`/`flip`/`extra` fungujú ďalej). `sun()` sa pri okraji zmenší a posunie, aby lúče neboli odrezané v karte 2:1; `cloud()` sa posunie dole, aby sa nerezal hore. `P.telo` bez čiary EKG (srdce má vlastnú), `P.papier` bez kompasu a prerušovanej cesty.
- **Prekreslené:** bochník chleba (`K.chlieb`, bez tváre, zárezy a odlesk; v `peniaze`, `jedlo`, `chlieb` aj krajec), `zrak` (oko vidí strom), `travenie` (jablko, zub, telo so žalúdkom a črevami), `mapa` (ostrov s horami, jazerom, lesom, cestou a X), `papirvyn` (papyrus pri vode, zvitok, pero), `komety` (chvost mieri preč od Slnka), `kontinenty` (guľa namiesto ovála), `zvierata` a `vtaky` (poriadny vtáčik), `zvierazima` (ježko namiesto kuriatka v snehu), `cislo112` (telefón nad autami), `iss` (stanica namiesto satelitu), `telefon` (kotúčový telefón), `odtlacky` (atrament a prst), `mozog` (dieťa), `pismo` a `en-hudba` (nič nevychádza von).
- **Tváre odstránené** z košov na odpad, batohu, urny, tašky, ľadu a puzzle (ostali na zvieratách, slnku, mesiaci, ovocí, srdci, zube a hlavnom hrdinovi témy).
- **Test** (`zdroj\test.js`) prešiel, `zostav.js` nezmenil `index.html`. NOVINKY ani verziu som nemenil. Návrh textu: „Krajšie a úplnejšie obrázky tém: postavičky majú ruky a nohy, nič sa neorezáva.“ Pri nasadení treba zvýšiť cache v `sw.js` (obrazky.js a anglictina.js sa menili).
- **Nechané tak (slabšie, ale logicky v poriadku):** samuraji, imunita, restauracia (čašník), morava, ciernadiera, en-ovocie (mrkva medzi ovocím), prales, hranice. Nebolo na ne zadanie ani čas, stoja za ďalšiu kontrolu zblízka.
## 5.14 výkon (22. 12. 2026, vetva `claude/v514-vykon-aa4794`, NENASADENÉ, verzia nezmenená)
Merané bezhlavým Chrome, procesor 4x pomalší, striedavo stará/nová verzia. Zápis a skripty: poznámky session `local_d90de033…/vykon-5-14/ZAPIS.md`.
- **Posun v Dedinke a Ceste mesiaca:** `body.dz-tah * {animation-play-state}` prepočítavalo štýly celej kresby (~4000 prvkov) dvakrát pri každom posune; nahradené Web Animations (`20b-dizajn.js`), pravidlo z `70-dizajn.css` preč. Posun v Dedinke 1480 → 780 ms, vstup do Dedinky prepočet štýlov 563 → 271 ms. Pri posune stojí aj dýchanie Múdrej (`59-mudra.css`).
- **CSS zoom na tablete je past:** každá animácia otáčania v SVG pod zoomom prepočíta rozloženie každý snímok. Cesta mesiaca na tablete 3035 → ~870 ms za 3 s (protizoom na `.ct-scena-svg`, `62c-dedinka-cesta-noc.css`); Môj strom: pokojové pohyby Múdrej v zoomovaných oblastiach len žmurk a pozeranie (`24-mudra.js`), pokoj stromu bez skokov (staré až 1546 ms, nové 73–129 ms). Nová SVG animácia v zoomovanej oblasti = použiť protizoom alebo ju nedávať.
- **Ostáva:** vstup do Dedinky jedna úloha ~580 ms (3800 prvkov kresby), prechod medzi kartami ~1 s práce za 2,5 s rozložených; posun tém je hlavne kreslenie. Na skutočnom tablete neskúšané.
## 5.14 Dedinka (vetva `claude/v514-dedinka-33f2fa` z 5.13, verzia NEZVÝŠENÁ, nenasadené)
Kontrola kresieb a animácií Dedinky (mobil 390×780, tablet 800×1280, desktop 1440×900, deň aj noc, prázdna aj plná dedinka, stavanie, Cesta mesiaca): kresby domčekov, ciest, prírody, mesiaca a truhly sú v poriadku, nenašli sa chyby ani prekrytia, ktoré by stálo za zásah bez rozhodnutia vlastníka. Stavanie overené klikaním (karta Stan + voľné miesto: 36 → 37 vecí). Animácie sa nepridávali (pokoj z `80-pokoj-bez-pohybu.css` ostáva).
- **Vstup do Dedinky:** `26-dedinka-scena.js` má `krajinaTrv()`: krajina s chodníkmi (hľadanie ciest po mriežke) sa počíta len pri zmene vecí, hier a radov, inak sa použije hotový text (kľúč z `miesta`, radov, hier, truhly). Overené: výsledok sa rovná čerstvému výpočtu; vstup ~60–90 → ~50 ms (bez spomalenia procesora). Zostávajú ~5000 prvkov kresby (prepočet štýlu a rozloženia); ďalšie zrýchlenie by znamenalo ubrať detail alebo kresliť po častiach (riziko pre návrat na hru, sprievodcu a stavanie).
- **Nálezy bez zásahu:** na tablete 800×1280 sa druhý balón dostane pod tlačidlo Stavať (posúva sa s mapou); šuflík stavania na telefóne má pod kartami prázdne miesto, keď je kariet málo.
- Snímky: `side-session-notes/local_d90de033-.../dedinka-514/` (`pred-*`, `s-*` stavanie, `c-*` Cesta mesiaca).
## 5.14 UI (v514-ui, vetva `claude/v514-ui-f89281`, 22. 12., NENASADENÉ, verzia nezmenená)
Opravy ovládania mimo Dedinky, obrázkov tém a Priateľov. Nový štýl `77-ui-514.css` (pred `80-pokoj-bez-pohybu.css`, ten ostáva posledný).
- Skladačka: vzorový obrázok s číslami a číslo na každom dieliku (prázdne dieliky sa dajú rozoznať).
- Krtko: štítky bonusov v jednom riadku v pruhu nad lúkou, nezakrývajú horný rad dier.
- Opakuj po mne: počítadlo ukazuje dokončené kolá (zhodné s výsledkom, nie 6 vs 5).
- Sprievodca: zvýraznenie má najmenej 92 px a hrubší rám (semienko stromu je vidieť).
- Okno „Vytvorte účet rodiča“: kratší text, jedno vykanie, bez „Zavolaj rodiča“ v tele.
- Kvíz: zlá odpoveď v priebehu nie je červená; srdcia pri prehre tlmené.
- Cestička 360x640: šípky vyššie nad spodným okrajom (nízke obrazovky).
- Tlačidlá `.btn.maly` a `.link` aspoň 44 px, prepínač 68x40, drobné písmo bonusov a `.ces-min` väčšie.
- Neurobené: bublina „Po uložení profilu vám ukážem celú appku“ po „Teraz nie“, pexeso 2×8, texty „Tento kvízik sa počíta bez hviezd“ a zamknutí Priatelia (Priatelia robí iná session), celková revízia Domova/Nastavení na tablete, krok 3 sprievodcu (Múdra pri „Preskočiť“) nepreskúšaný. Dve meny hviezd ostali nezmenené.
- Snímky: priečinok `v514-ui/` v poznámkach hlavnej session.
## 5.14 Priatelia a posledná karta Ja (vetva `claude/v514-priatelia-170d45`, NENASADENÉ, verzia nezmenená)
- **Priatelia:** záložky Správy/Rebríček/Pridať majú veľké ikony (bublina, pohár, plus) a odznak počtu v rohu; Múdra už neprekrýva nadpis (je vedľa neho v riadku); pole s kódom a „Pridať“ pod sebou na úzkom telefóne, veľké tlačidlá (min. 54 px); užšie riadky rebríčka do 380 px.
- **Ja (posledná karta):** z ~3000 na ~1970 px na 360 px. Zmizol duplikát „Ďalšia odmena“; „Do auta“ a „Sprievodca“ sú dve veľké dlaždice; Pre rodiča, Podľa kategórií, Uložené témy a Rodina a účet sú zvinuté riadky s veľkou ikonou (otvorené si pamätá `JA_OTV`). Dizajny dizajnérov pre poslednú kartu som v zdieľanej zložke nenašiel, rozloženie je vo štýle appky.
- Štýly: `zdroj/styly/77-priatelia-ja.css` (pred `80-pokoj-bez-pohybu.css`, zapísaný v `appka.html`). Kód: `12-pohlady.js` (`jaSkup`), `13-priatelia.js` (záložky).
- Skúšané v headless Chrome so skúšobnými dátami (nie na emulátore s cloudom) na 360×640, 412×915, 800×1280, 1280×800; testy prešli. `firestore.rules` nemenené. Snímky pred/po: `priatelia-514/` v zdieľanej zložke. Neskúšané: Mesačný režim, skutočné zariadenie, rozbalené riadky na tablete (dva stĺpce môžu preskupiť obsah).

## 5.14 zlúčenie (22. 12.)
Zlúčených päť vetiev (obrázky, výkon, dedinka, ui, priatelia) do `claude/v514-zlucenie-0fc899`; verzia 5.14 (VERZIA_APPKY 100), cache svet3-v64, NOVINKY doplnené. Test a build prešli, 233 tém, index.html zhodný so zdrojom. Nenasadené.

## 5.15 cestičky (vetva `claude/v515-cesticky-3c0127`, NENASADENÉ, verzia nezmenená)
Skúšané na plných a náhodne zostavených dedinkách (mobil 390×780, 360×640, tablet 800×1280, počítač 1440×900, deň aj noc), snímky pred/po v `side-session-notes/…/dedinka-515/cesticky/`. Spojenie domčekov a hier s cestou fungovalo už predtým (30 náhodných zostáv: každé dvere mali chodník); zle bolo toto:
- **Hroty a zárezy pri zákrutách a spojoch:** chodník sa kreslil ako obrys pásu (ľavý a pravý okraj posunutý o pol šírky), ktorý sa v ostrejšej zákrute preložil. Teraz sa kreslí ťahmi so zaoblenými koncami a spojmi (`26-dedinka-scena.js`, `krajina()`: `kusy`, `tah`), šírka sa mení po stupňoch 1,5 s prekryvom v jednom bode, počet prvkov rovnaký.
- **Chodník cez dom, stodolu, jazierko:** po vyhladení (Chaikin a vlnenie) krivka zasiahla zakázané miesto. `chodniky()` teraz krivku skontroluje proti mriežke a skúša: s vlnením, bez vlnenia, menej zjednodušenú, surovú. Test 30 zostáv: jazierko 1 → 0, ostré zalomenia (okrem začiatku pri dverách) 34 → 4, cesty cez dom/hru 13 → 10 (zvyšok je len cesta cez vlastný kamienok, a jedna stodola položená na námestí, čo je vec umiestňovania).
- **Tmavá čiara cez celú lúku** (obrys predného kopca, `kopec(552…)`) vyzerala ako druhá cesta/koľajnica; je jemná zelená.
- Nedotknuté: kresba schodíka pred dverami je súčasť kresby domčeka (obrazky.js, session kresieb). Stodola v zostave môže stáť na námestí (`r3c4`): to patrí k umiestňovaniu (`v515-stavanie`).
- Neoverené: skutočné zariadenie; pri veľmi plnej dedinke (60 vecí) sa chodníky dlho vlnia po okraji mapy.
## 5.15 stavanie (v515-stavanie, vetva `claude/v515-stavanie-3acc87`, NENASADENÉ, verzia nezmenená)
Skúšané skutočnými klikmi a ťahaním v bezhlavom Chrome (390×780, 360×640, 800×1280, 1440×900, 844×390 na šírku), plná dedinka a izba. Snímky pred/po a skripty (`snimky.js`, `tok.js`, `tah.js`): poznámky hlavnej session `dedinka-515/stavanie/`.
- **Balón pod Stavať (tablet):** druhý balón bol pri x 612 v pevnej oblohe presne pod tlačidlom; posunutý na x 548 (`26-dedinka-scena.js`). Pri stavaní sa balóny skryjú (nezavadzajú pod Hotovo).
- **Prázdne miesto v šuflíku (telefón):** šuflík mal pevnú výšku. Teraz je `max-height` 330 px/48 dvh a `min-height` 270 px/40 dvh, výška podľa obsahu. Scéna sa počíta podľa stropu (`rozmer()` číta `max-height`), takže pri výbere veci sa dedinka nepribližuje ani neodďaľuje.
- **Orezané karty (360×640):** cena na kartách bola pod okrajom (šuflík sa posúval o 28 px); nízky telefón má nižšie karty a medzery, nápoveda pod pásikom vybranej veci sa na telefóne skrýva (miesta svietia).
- **Bez nápisu „Stavanie“/„Môj domček“ hore** (len Späť, hviezdy, Hotovo).
- **Panel na šírku/počítači:** karty v mriežke (3 stĺpce namiesto dvoch úzkych), panel až 400 px; na nízkom telefóne na šírku jeden rad záložiek a viac kariet naraz.
- **Izba:** nápoveda hovorí „v izbe“, nie „v dedinke“.
- Overené klikmi: Stavať → skupina → karta → žlté miesto → Presunúť → Uschovať → Späť → Hotovo; ťahanie z karty na miesto (aj bokom na šírku). Všetko prešlo.
- **Neurobené / nálezy:** sprievodca „Vyber si“ prekrýva scénu (dá sa Preskočiť, nezasekne sa); izba na tablete na výšku má veľkú prázdnu stenu nad oknom (kresba izby je dole); záložky skupín na počítači zaberajú 3 riadky; neskúšané na skutočnom dotykovom zariadení.
## 5.15 kresby (vetva `claude/v515-kresby-0402b0`, verzia NEZMENENÁ, nenasadené)
Kritická kontrola Dedinky (390×780, 800×1280, 1440×900; deň, noc, prázdna aj plná). Domčeky, hry, voda a truhla sú konzistentné a bez chýb kresby; slabá bola obloha a diaľka: jednofarebné nebo, ploché hory s malými „dáždnikovými“ čiapkami, nevýrazný mesiac.
- `26-dedinka-scena.js` `nebo()`: farebný prechod neba (zohriaty obzor cez deň, fialový v noci; premenné `--ds-nebo-h/-t`, `--ds-hora-d/-t` v `61-dedinka-scena.css`), druhý vzdialenejší rad hôr, tieň na pravých svahoch, snehové čiapky orezané podľa štítu (už nelevitujú), mesiac svetlý polmesiac s mäkkým žiarom (radiálny prechod, bez filtrov), slnko/mesiac o niečo vyššie.
- Bez nových animácií, počet prvkov takmer rovnaký (výkon nezhoršený).
- Neurobené / nezmenené: animácia truhly (už má trasenie, odskok veka, lúče, trblietky, nezasahoval som), tmavá stúpajúca Cesta mesiaca (kresba ciest patrí session v515-cesticky), nové detaily domčekov. Snímky pred/po: `dedinka-515/kresby/` v poznámkach hlavnej session (`pred-*`, `po4-*`). Neskúšané na skutočnom zariadení ani v Mesačnom režime.

## 5.16 cestičky a umiestňovanie (vetva `claude/v516-cesty-a2d63f`, verzia NEZMENENÁ, vydané v 5.16)
Nová skúška `zdroj\spusti.cmd test:cesty` (`zdroj/skusky-cesty.js [počet] [semeno]`, 300 zostáv asi 6 s): náhodné dedinky, veci sa kladú, odoberajú a presúvajú skutočnými volaniami `Dedinka.*`. `PRIKLADY=1`, `DBG=1`, `DUMP=n` + `DUMPDIR` ukážu príklady. To isté meradlo na starom kóde (900 zostáv, semená 1–3) a na novom (1 800 zostáv, semená 1–3 a 21–23): `side-session-notes/…/dedinka-516/cesty/cisla-pred.txt`, `cisla-po.txt`, snímky v `snimky/`.
- **Hranaté zákruty:** v zadných radoch padal začiatok chodníka na zakázané políčko vlastnej päty, preto sa každá vyhladená krivka zamietla a kreslila sa cesta po mriežke. Teraz sa začína na prvom voľnom políčku a vyhladzuje sa po bodoch: bod sa pohne, len ak ani on, ani susedné úseky nezasiahnu vec či jazierko (`hlad`, `volny`, `zakaz` v `chodniky()`).
- **Schodík:** od dverí ide chodník kúsok rovno dole a mäkkým oblúkom do strany (`vychod`). **Napojenie:** chodník príde na stred druhého a kúsok ide s ním smerom k ceste (`pritiahni`), spoj je oblúk.
- **Námestie a cesta:** široká vec na stĺpci 4 (`r1c4` až `r5c4`) sa nedá položiť ani presunúť (`Dedinka.mozeNa`). Kto ju tam už má, tomu ju `cisti()` vráti do batohu. Miesto `r4d5` je o 16 jednotiek vpravo, aby nezakrývalo vchod hry.
- **Za domami:** cena úseku za vecou je 12 (bola 40) a vyhladenie nesmie chodník za vec zatiahnuť (`za`, `makke`), inak vznikali buď veľké slučky, alebo skryté chodníky.
- **Odseknutá cesta:** hlavná cesta a kopce pokračujú pod scénou až po šuflík (`.ds-svg` má `overflow: visible`), začiatok cesty na obzore je zaoblený.
- **Čísla** (starý kód 900 zostáv → nový 1 800 zostáv): chodník cez pätu domu alebo hry 90 → 0, bez spojenia 158 → 0, široká vec na ceste 190 → 0 a na námestí 87 → 0, ostré zákruty asi 18 000 → 3 (61 stupňov, hranica je 60). Čas výpočtu v Node 12 → 14 ms, plná dedinka 22 → 30 ms (len pri zmene, inak platí cache).
- Zostáva (na 100 zostáv): asi 5 väčších obchádzok (4,6; predtým 26), 3 dlhšie skryté úseky za vecou (predtým 8) a 13 dverí, pred ktorými stojí iná veľká vec (predtým 18). Vznikajú v natesno plných radoch.
- Neoverené: skutočný telefón a tablet; prihlásený účet (skúšané bez účtu na vlastnom porte, lebo 5050 používala iná session).
## 5.16 kresby vecí (vetva `claude/v516-kresby-1788bf`, verzia NEZMENENÁ, vydané v 5.16)
Dve kolá. Prvé (`522a048`) prekreslilo len palmu, brezu, huby, záhradku, mostík a polienka a jeho hodnotenie „v poriadku“ bolo príliš mierne; aj týchto šesť bolo v druhom kole prekreslených znova. Druhé kolo: každá vec vo veľkom, v malom (ikona v zásuvke), deň aj noc, voľby a ročné obdobia, potom celá Dedinka.
- **Spoločné** (`obrazky.js`, `dedinkaKresby`): hrúbka obrysu podľa veľkosti a vzdialenosti veci (`HRUBKA`, `hrubka()`; predtým všade 2,2, preto boli tenké veci čierne), `korunaP` (koruna stromu z obrysu, s tieňom a svetlom), `jazero`, `trstina`, `listJ`, lepšie steny, strechy, dvere, kvety (jedna cesta namiesto piatich kruhov).
- **Noc**: svetlé odtiene (`--sun-l`, `--card`…) sa v Mesačnom režime menia na tmavé, takže strašiak mal čiernu tvár a čísla na kartách nebolo vidno. Kresby majú vlastné `--dv-j-*` a `--dv-karta` (`60-dedinka-kresby.css`): vo dne rovnaké, v noci len stlmené. V kresbách vždy `D.sunL`, `D.card` a pod., nie `var(--sun-l)`.
- **Prekreslené**: všetky domčeky okrem hlavného (stan, chalúpka, hríbik, stodola, vežička, mlyn, zámoček, iglu, zvonica, skleník), všetky stromy aj ročné obdobia, kvety, ploty, kamienky, mostík, všetky ozdoby (aj kamene, lampa, studňa, fontána, obe jazierka), hry `tien, poradie, krtko, ine, sova, slabiky, hodiny`, zvieratká ježko, búdka a krídlo sliepky.
- **Nechané**: hlavný domček a ostatné hry (dosť detailné, zlepšili ich spoločné časti), kačka, zajko, mačka, ovečka, psík, kravička (najlepšie kresby Dedinky, dieťa ich pozná), truhla (všetky štyri druhy zatvorené aj otvorené majú dosky, kovanie, nity, zámok; opravené len svetlo z otvorenej truhly, v noci bolo tmavé), nábytok (mimo zadania). `ihrisko, altanok, dielna, hvezdaren, majak, kniznica, kaviaren` sa v Dedinke nepoužívajú.
- `26-dedinka-scena.js`: jediná zmena, farba jedného druhu kvetov v krajine (v noci bola čierna). `RAMCEK` je premeraný; je to aj prekážka pre chodníky, preto sa mení aj trasa chodníkov (pri mlyne ide teraz chodník rovno dole, predtým doprava a dole); pri zlúčení s `v516-cesty` skontrolovať.
- **Pre `v516-mesiac-noc`** (neopravované tu): `--sun-l` je v noci tmavá aj inde, napr. stredy svetlušiek a odlesk jazera v `26-dedinka-scena.js` (riadky okolo 253, 327, 347, 358), žiara v okne truhly (`62b-dedinka-truhla.css` 41, `27b-dedinka-truhla.js` 117). Náhrada je `--dv-j-sun`.
- **Výkon** (procesor 4x pomalší, 800x1280, striedavo 5.15 a nová, 12 vstupov každá): medián vstupu do Dedinky 960 a 901 ms, výkyvy v oboch radoch sú väčšie než rozdiel, čiže rovnaké. Prvkov v scéne plnej prekreslených vecí 4657 oproti 4465 (+4 %), kód kresby 511 tisíc znakov oproti 465 tisícom (+10 %). Merané na jednom rozložení vo dne. Žiadne filtre ani nové pohyby.
- **Pri zlúčení**: zmenil sa `obrazky.js`, treba zvýšiť cache v `sw.js`.
- Snímky: poznámky hlavnej session `dedinka-516/kresby/` (`pred-2kolo-*`, `po-2kolo-*`). Z farebných volieb pozretá vždy jedna iná farba, nie všetky. Neskúšané na skutočnom telefóne ani tablete.
## 5.16 Cesta mesiaca, noc a pohyb (vetva `claude/v516-mesiac-noc-2c06e4`, vydané v 5.16, verzia nezmenená)
- **Sekanie na Ceste:** v kresbe Cesty (jedno veľké SVG) bežalo 189 stálych pohybov a každý ju prekresľoval celú. Teraz sa v nej nehýbe nič; dýchajúca žiara a 13 hviezd sú samostatné prvky ZA kresbou (`DedCestaNoc.svetla()`, `.ct-dych`, `.ct-iskra`), mení sa len priehľadnosť. Do `.ct-scena-svg` nepridávať stály pohyb (stráži `test.js`).
- **Mesiac:** bez tmavého obrysu a tieňa (vyzeral ako panvica), silnejšia žiara, cesta vchádza do oblakov pod ním; prejdená cesta má väčšiu žiaru a text „Si pri mesiaci!“. Dlažba cesty prekreslená, na začiatku (0 krokov) už nie je kus cesty zlatý.
- **Tlačidlo „K mesiacu“ / „Moja zastávka“** (`DedCesta.viest()`): pomaly prevedie hore k mesiacu a späť; dotyk jazdu zastaví. Kvôli `position: fixed` má `.ct-noc` `animation-fill-mode: backwards`.
- **Štítky:** „Ešte N krokov“ je vedľa medailónu (zakrýval číslo pod ním), názvy sa neskracujú. Okno odmeny je nočná obloha namiesto prázdnej žltej, na tablete zväčšené. V Mesačnom režime už na Ceste nesvieti druhý mesiac.
- **Noc v Dedinke:** teplé svetlo na zemi pod lampami a pred domčekmi (`dsSvetlo`), viac hviezd, žiariace svetlušky, čitateľné tabuľky hier (1 2 3, MA LA; `--card` v `.ds-svg .dv`). Prepnutie dňa a noci sa prelína (`.rez-prelin`).
- **Obloha a tlačidlá:** na 360×640 mesiac a slnko už nie sú pod tlačidlami, balón nie je pod Múdrou na tablete, na telefóne sú Cesta a Stavať vždy v druhom riadku.
- **Zlúčenie:** zmeny v `26-dedinka-scena.js` sú lokálne (`dsSvetlo`, `nebo()`, `motyle()`, `dsSvetlo(...)` v `veci()`).
- Merania, snímky a skript `skus.js`: `dedinka-516/mesiac-noc/` v poznámkach hlavnej session. Cesta v pokoji pri 4× spomalení: mobil 25 → 57, tablet 25 → 33 snímok/s; spotreba procesora na mobile polovičná, na tablete 63 → 6 % jadra. Prechod do Cesty sa nezrýchlil (stavba stránky 0,4 s, zakrytá nocou).
- **Zámerne stojí:** vtáky, dym, voda, listy a motýle v Dedinke (5.11.8, každý stály pohyb v kresbe seká). Nezapínať späť.
- **Overené:** skutočné kliky na emulátore pri 390×780 (účet, Dedinka, Cesta, jazda hore a späť, truhla, odmena, prepnutie noci); ostatné veľkosti (360×640, 800×1280, 1280×800, 1440×900) skriptom a snímkami. Neoverené: skutočný telefón a tablet, meranie s grafickou kartou.
## 5.16 stavanie, sprievodca, vstup (v516-stavanie, vetva `claude/v516-stavanie-043791` z 5.15, vydané v 5.16, verzia nezmenená)
Skúšané skutočnými dotykmi (CDP `dispatchTouchEvent`) na 320×568, 360×640, 390×780, 800×1280, 844×390, 1440×900. Skripty, snímky pred/po: `dedinka-516/stavanie/` (`d.js` základ, `tok2.js` celý tok, `vstupy.js` vstupy, sprievodca a truhly, `opica2.js` náhodné ťukanie, `vykon.js` rýchlosť, `snim.js` prehľady `po516-*-prehlad.jpg`).
- **Stratené ťuknutia (hlavná chyba):** ťuk na žlté miesto do asi 220 ms po výbere veci sa potichu zahodil, lebo posun scény po vykreslení sa rátal ako posun prstom. Ráta sa už len prst, myš a koliesko (`_prst` v `27-dedinka-stavanie.js`).
- **Tolerancia:** s vecou v ruke platí aj ťuk kúsok vedľa žltého miesta (`blizko`).
- **Presun:** zdvihnutá vec sa dá ťahať prstom; tlačidlo Presunúť je preč (ťuk na vec ju zdvihne). Farby vidno hneď, aj keď je vec zdvihnutá. Keď sú žlté miesta mimo obrazovky, scéna sa k nim posunie; keď sa vec inam nezmestí, šuflík to povie.
- **Rýchlosť:** `DedStav.prekresli()` pri ťuknutí vymení len zmenené kusy scény a šuflík (kusy `.ds-kus`, porovnanie textov `ve._p`), nekreslí sa celá dedinka. Pri 4× pomalšom procesore proti 5.15 (dva behy, práca skriptu): skupina 480–577 → 116–212 ms, karta 452–469 → 130–158, položenie 538–582 → 215–253, farba 367–420 → 183–196. Pri zmene `html()` alebo `veci()` nechať `#ds-kraj` a `#ds-veci`.
- **Vstup:** tráva, kvietky a záhony sa dokreslia až po prvom snímku (`bezOzdob`, `ozdoby`, značky `<!--o-->`). Vstup 286–639 → 191–204 ms (dva behy, meranie kolíše); zvyšok práce sú domčeky a hry.
- **Scéna:** zem a cesta pokračujú pod šuflík a lištu (predtým odseknuté), `viewBox` nastavuje `rozmer()`. V noci vidno voľné miesta. Balón na tablete nie je za hviezdami. Meno stupňa na zamknutej karte má menšie písmo.
- **Izba:** na vysokej obrazovke je väčšia a v strede, stena aj podlaha pokračujú; Stavať na tablete nie je pod lištou; jediná záložka „Nábytok“ sa neukazuje.
- **Bez nápisu:** prechod do dedinky a izby nemá tabuľku s názvom a je o 0,4 s kratší; mená hier ostali.
- **Sprievodca „Vyber si“:** nestmavuje scénu, kratší text, ťuknutia idú cez kartičku; kým má dieťa vybranú vec, kartička sa schová. Svieti len Hotovo.
- **Truhla:** drevená a uvítacia 1 ťuk, strieborná a zlatá 2; dvojité ťuknutie nepreskočí otváranie; po „Toto chcem“ sa zavrie sama; bez konfiet.
- **Neoverené:** skutočný telefón a tablet, iPhone, emulátor s cloudom (porty držala iná session; vyskúšané len „dáta ešte neprišli“ náhradou). Pravidlá miest a chodníky som nemenil.
## 5.16 Priatelia a Ja (vetva `claude/v516-priatelia-ee8a75` z 5.15, vydané v 5.16, verzia nezmenená)
- **Ja:** jeden zoznam s deliacimi čiarami (`.ja-zoznam`: Uložené témy, Mesačný režim, Zvuky na iPhone, Pre rodiča bez účtu rodiča, Rodina a účet) namiesto kariet pod sebou. Kategórie sú v bloku Prebraté témy. „Pridajte si appku na plochu“ je v Rodina a účet (bez zdvojeného tlačidla). Sprievodca je fialový. Na 360 px má karta asi 1530 px namiesto 1780.
- **Stĺpce na širokom displeji:** `.ja-st` sú dva pevné stĺpce (na telefóne `display: contents`), rozbalenie riadku už nič nepresúva. Predtým `column-count` v `75-tablet.css`.
- **Priatelia:** preč je druhý zoznam kamarátov nad záložkami. Zamknutý stav je krátky, podrobnosti pre rodiča sú zvinuté, nové tlačidlo „Zapnúť s rodičom“ (`data-soc-rodic` v `22-zaklad-udalosti.js`) ide cez PIN rovno k prepínaču v prehľade dieťaťa.
- **Rebríček:** štítok „Ty“ drží na postavičke, stupne majú najviac 520 px, opravený počet chýbajúcich hviezd (o 1 viac pri rovnakej sérii) a „chýbajú“ pri 2 až 4.
- **Rozhovor:** hlásenie je hore (zakrývalo pole na písanie), v mesačnom režime zmizla lupa z poľa, na širokom displeji sú nálepky a vety vedľa seba.
- **Skúšané na emulátore s dvoma účtami:** PIN aj zlý PIN, zapnutie, zlé kódy, žiadosť, prijatie, odmietnutie, správy, filter slov a čísel, rebríček, odstránenie. Viac kamarátov len s podvrhnutými dátami v prehliadači. `firestore.rules` nemenené. Snímky `pred-*` a `po-*`: `priatelia-516/` v zdieľanej zložke.
- **Na rozhodnutie vlastníka (voľné písanie):** na novom účte je vypnuté a rodič ho nemá kde zapnúť; kto ho má zapnuté, ten ho nemá kde vypnúť, ostane aj po vypnutí a zapnutí priateľov. Prepínač zmizol v 3.0.1 (783c920), pravidlá dnes súhlas oboch rodičov opäť vyžadujú. Text v paneli rodiča ho stále sľubuje, obsluha `data-soc-pisanie` v kóde je. Nemenené.
- Ďalej: po odmietnutí žiadosti vidí odosielateľ stále „Čaká sa, kým prijme“. Tlačidlo zvuku v hornej lište má na telefóne 40 px (spoločná lišta).
- **Neskúšané:** skutočný telefón, riadok Zvuky na iPhone, poslanie témy a srdiečko na správu, rozhovor na 800×1280. Krok sprievodcu „Appka na ploche“ sa preskočí, kým je Rodina a účet zvinuté.

## 5.16 – zlúčenie piatich vetiev (vetva claude/v516-zlucenie-fd7ef6, vydané v 5.16, na webe)

Základ af8533e (5.15). Zlúčené: cesty, kresby, mesiac a noc, stavanie, priatelia. `VERZIA_APPKY` 102, cache `svet3-v66`, 3 novinky.

- **Vyriešené strety:** zem a cesta sa kreslia do `H + 420` a pod šuflík ich predlžuje len `viewBox` v `DedScena.rozmer()`
  (`overflow: visible` z vetvy ciest zrušené). Nočné svetlé plochy kresieb idú cez `--dv-karta` a `--dv-j-*`, nie cez `--card`
  a `--sun-l`, tie sú v noci tmavé. `80-pokoj-bez-pohybu.css` ostáva posledný štýl.
- **Opravené pri skúšaní:** kvety, girlanda, truhly a okno izby v noci; sneh na horách v noci; hlavná cesta na obzore plynulo
  zmizne namiesto tmavej špičky; žlté miesto na stavanie schované za inou vecou sa už neráta ako viditeľné, scéna sa posunie.
- **Overené v prehliadači skutočnými ťukmi** (390x780, 360x640, 800x1280, 1280x800, 1440; deň a noc; prázdna aj plná dedinka;
  nie každá kombinácia): kúpa, presun, uschovanie, batoh, predaj, izba, truhly, Cesta mesiaca, vstup z Domov, Témy a Ja.
  Na emulátore dva účty: dedinka po obnovení z cloudu, priatelia, správa, nálepka, rebríček. Bez chýb v konzole.
  Náhodné ťukanie: čiastočné kreslenie sa rovná úplnému (okrem doznievajúcej animácie `trasie`).
- **Plynulosť pri 4x spomalení:** ako 5.15 (telefón 50 sn/s, tablet pri posune asi 35); kúpa a položenie veci 2 až 3x rýchlejšie.
- **Cesty, 200 zostáv:** 0 cez dom, hru alebo vodu, 0 nenapojených dverí; ostávajú drobnosti (37x dvere za vecou, 7 slučiek,
  8x dlhšie skrytý úsek, 1 zalomenie pri dverách).
- **Neoverené:** skutočný telefón, tablet a iPhone. Emulátor bežal pred poslednými úpravami kresby a žltého miesta.
- **Čaká na vlastníka:** voľné písanie správ pre rodiča a dve hviezdičkové meny, zámerne nezmenené.

## 5.17 – kontrola: chyby, ukladanie, bezpečnosť (vetva claude/v517-kontrola-0d139f, vydané v 5.17, na webe)

Základ 8c9cecc (5.16). Verzia, `NOVINKY` a cache v `sw.js` nezmenené, to spraví záverečné zlúčenie.

- **Ukladanie (30 až 33, `Zluc` v 03):** zmeny čakajú v zariadení (`pokrok-caka-`, `dedinka-caka-`, `postup-caka-`) a do cloudu idú
  transakciou, ktorá spojí obe zariadenia. Stratená odpoveď nič nezdvojí. Nikde nezapisovať celý profil dieťaťa cez `setDoc`.
- **Misie, angličtina a rekordy v účte:** nový dokument `rodiny/<uid>/deti/<id>/hra/postup` (`Postup` v 17b). Každú zmenu týchto kľúčov
  robiť cez `Postup.zmen`. Hviezdy za misiu a kvízik dňa platia raz za deň aj z dvoch zariadení.
- **Voľné písanie:** prepínač v paneli rodiča pri každom dieťati, mení ho len `Soc.pisanie` s časom `pisanieKedy`. Predvolene vypnuté.
- **Téma dňa v Režime do auta** sa ráta do truhličky, len keď odznela celá, raz za deň. Známa medzera: keď jedno zariadenie
  dokončí témy offline vo viacerých dňoch a druhé v jednom z nich, ten deň sa môže zarátať dvakrát (`Zluc.dedinka` pozná len posledný deň).
- **Späť, Escape a dvojité ťuknutie:** `Spat` a `Dvojtuk` v 22. Nové okno treba pridať do `Spat`.
- **Ďalej:** kvízy a angličtina bez dvojakých odpovedí, hry, animácie zatvárania, rozhovor a hry na šírku telefónu.
- **Záloha:** `zdroj\zaloha.cmd`, návod `zdroj/zaloha-navod.md`, na ostro neskúšané.
- **Testy:** `test`, `test:cesty`, `test:zaloha`, `build`, `test:rules` 254/254. Na emulátore dve zariadenia, offline, prechod z 5.16,
  staré aj nové pravidlá. Automat preklikal 64 obrazoviek na 800x1280 a 1440x900 s napodobneným prihlásením (na 360cad2, v Dedinke
  len prvých 14 prvkov); Priatelia, panel rodiča a Ja zopakované na konečnej zostave so všetkými prvkami.
- **Nasadenie:** `firestore.rules` pred appkou alebo spolu s ňou, push až potom. Prvé vyskúšať prihlásenie cez Google (užšia CSP).
- **Pred vydaním:** `sukromie.html` (misie a rekordy v účte, voľné písanie, zálohy) schvaľuje vlastník. Doplniť aj zoznam pri
  mazaní účtu v `10b-rodic-pravne.js:135` a rozhodnúť, či nový druh údajov potrebuje nové znenie súhlasu.
- **Pri zlúčení pozor:** vetva mení `firebase.json` a vlastník má v hlavnom priečinku v tom istom súbore neuložené zmeny. Zvýšiť verziu, aby sa
  nenačítal starý `rodic-panel.js` (je v ňom obsluha prepínača).
- **Report, návrhy viet a rozhodnutia vlastníka:** zdieľané poznámky, `517-kontrola/report.md`.
- **Neoverené:** skutočný telefón, tablet, iPhone, Safari.

## 5.17 Dedinka (vetva `claude/v517-dedinka-7e094d`, vydané v 5.17, na webe, verzia NEZVÝŠENÁ, bez `NOVINKY`)

Nová krajina, cesty ku kresleným dverám, vlastné vstupy domčekov a hier (`DS_DVOR`, `dsVstup()`), dvorčeky, život vo vlastných malých
vrstvách (`26b-dedinka-zivot.js`), dym len z komína, pokojnejšie stavanie, noc a vstup bez bliknutia. Uložená dedinka má rovnaký formát,
miesta sa neposunuli. Vstupy vybral vlastník: dom B, chalúpka A, zámoček B. Skúšky: `zdroj/test.js` a `node zdroj/skusky-cesty.js 200 1`
(`DIETA=1` pre dedinky ako od dieťaťa). Neoverené: skutočný iPhone, Safari a slabý telefón.

## 5.17, skupina Obrázky (vetva `claude/v517-obrazky-e7aa44`, vydané v 5.17, na webe, verzia nezmenená)
Prekreslených všetkých 233 obrázkov tém (`obrazky.js`, 13 `en-*` v `anglictina.js`), spoločné postavy a pozadia, ikony, postavička, pečiatky a kresby v hrách. Prehľad: `node zdroj/nahlad-tem.js <priečinok>` (`--orez 1` ukáže, čo odreže zoznam 4:3); podstatné veci držať v x 46–274, najviac 150 tvarov a 14 000 znakov na obrázok. `svg()` si hotový obrázok pamätá a zoznam Tém ich dopĺňa cez `doplnObrazky` (`13-priatelia.js`): viditeľné hneď, ostatné po častiach, v pokoji sa karta aj vopred dopočíta (`getBoundingClientRect` na kresbe), pri posúvaní sa hlavne rýchlo vypĺňa, aby nič nebolo prázdne. Vzdialenosť merať na karte `.row`, nie na `.thumb` (inak prehliadač naraz spočíta vnútro všetkých kariet). Kresby skladá do pamäte v pokoji `poskladajVopred`. Keď sa nestiahne `temy.js`, `obrazky.js`, `rodic-brana.js` alebo `rodic-panel.js`, skript v `appka.html` za hlavným kódom ukáže hlášku so Skúsiť znova (štýl `.uvod-chyba` v `23-zaklad-uvod.css`). `obrazky.js` sa nedá načítať neskôr bez rozdelenia súboru: pri štarte ho potrebuje `anglictina.js` (`ART`) aj hlavný kód a Domov kreslí obrázok témy dňa. Pri vydaní: zvýšiť cache v `sw.js`, `obrazky.js` má po stlačení 368 kB (predtým 134), prvé načítanie na pomalej sieti je asi o 1,4 s dlhšie.

## 5.17 – zlúčenie troch vetiev (vetva claude/v517-zlucenie-69a815, vydané v 5.17, na webe)

**Nasadené 25. 12. 2026** (web, pravidlá), živé súbory zhodné s vetvou, štart aj offline v Chrome overené. Prihlásenie cez Google naostro funguje (potvrdil vlastník na ostrom webe 25. 12. 2026). Základ 8c9cecc (5.16). Zlúčené: kontrola, dedinka, obrázky (tri časti vyššie). `VERZIA_APPKY` 103, `VERZIA_NAZOV` 5.17, cache
`svet3-v67`, 3 novinky. Strety boli len v `ODOVZDANIE.md` a `index.html` (ten vždy z `build`). V kóde appky nebolo treba nič opravovať; do `firebase.json` pribudli vzory pre zálohy a kľúče, aby nešli na web.

- **Texty schválené vlastníkom:** `sukromie.html` (misie, angličtina a rekordy v účte, voľné písanie) a zoznam pri mazaní účtu. Veta o zálohách,
  znenie súhlasu a `[DOPLŇ …]` sú nezmenené. Dátum účinnosti v stránke nie je vyplnený.
- **Testy:** `test`, `test:cesty`, `test:zaloha` 50, `test:rules` 254/254, `build`, 6 odtlačkov CSP sedí.
- **Skúšky na emulátore, skutočné ťuky:** 64 obrazoviek odfotených v 390x844, 360x640, 800x1280, 1280x800 a 1440x900, deň aj noc (640 snímok);
  na 390x844 ťuknuté na najviac 14 druhov prvkov každej obrazovky (na tablete a počítači len Dedinka, zvyšok preklikala kontrola pred zlúčením); Späť 35 z 35; stavanie, presun a návrat 39 krokov v 6 zobrazeniach, predaj v 3; priatelia, žiadosť, správa a voľné
  písanie s dvoma účtami; nový účet; Cesta mesiaca, izba, Režim do auta. Pod ostrou CSP bez porušenia (okrem rámu emulátora).
- **Údaje:** prechod z 5.16, dve zariadenia, offline, stratená odpoveď, mazanie, odhlásenie, staré aj nové pravidlá, 5.16 vedľa novej. Medzi dvoma
  zariadeniami s 5.17 sa odmena za misiu a kvízik dňa nezdvojí. Známe medzery ostávajú: zariadenie s 5.16 môže dostať odmenu dňa druhýkrát a prepísať časť postupu,
  dvojitá odmena je možná aj v deň aktualizácie, kvíz témy dáva hviezdy v každom zariadení zvlášť.
- **Plynulosť, procesor 4x spomalený, 5.16 → 5.17:** vstup do Dedinky telefón 1358 → 1200 ms, tablet 1342 → 900 ms; let Múdrej 33 → 42 a 31 → 40 sn/s;
  stavanie na tablete 20 → 50 sn/s; posúvanie Tém 14 → 0 dlhých zaseknutí. Prvé načítanie pri 1,6 Mb/s 6,9 → 8,6 s (väčší `obrazky.js`).
- **Známe, zriedkavé (aj v 5.16):** pri prvom otvorení sa raz za čas nestiahne `temy.js` alebo `obrazky.js`, príčina neznáma, raz pri zaťaženom počítači,
  cielene sa to nezopakovalo (0 z 232). Dieťa dostane hlášku so Skúsiť znova. Keď sa appka zavrie do pár sekúnd po úplne prvom otvorení, bez internetu sa nemusí spustiť.
- **Nasadenie:** z tejto worktree alebo z `main` až po posunutí (v hlavnom priečinku je starý `main` 7e8a423, `deploy` odtiaľ by vrátil 5.1!); pravidlá pred
  appkou alebo spolu s ňou (`spusti.cmd deploy` robí oboje), hneď vyskúšať prihlásenie cez Google, push až potom.
- **Pred zlúčením do `main`:** v hlavnom priečinku sú neuložené `.gitignore` a `firebase.json` vlastníka. Git zlúčenie odmietne, kým sa neodložia:
  `video/**` už vo `firebase.json` je, z `.gitignore` treba zachovať dva riadky `video/*` a `!video/README.md`.
- **Námety, nie chyby zlúčenia (rovnako v 5.16):** na tablete naležato zaberá obrázok v misii a v Režime do auta skoro celú obrazovku.
- **Neoverené:** skutočný telefón, tablet, iPhone, Safari. Prihlásenie cez Google vlastník na ostrom webe potvrdil (25. 12. 2026).

## Zvieromix (hra pre 5.18, vetva claude/v518-zvieromix-ba1b71, nasadené v 5.18)

Nová hra: dieťa zloží zviera z hlavy, tela a nôh a pošle ho na prekážkovú dráhu. Dva spôsoby, úvodný podľa veku, prepnúť sa dá vždy:
„Jedna prekážka“ (8 úrovní) a „Celá dráha“ (8 úrovní, 3 až 5 prekážok, jedno zviera). 8 zvierat = 512 mixov, 14 prekážok, album.

- **Súbory:** `zdroj/kod/09d-hra-zvieromix-kresby.js` (kresby), `09d-hra-zvieromix.js` (pravidlá, mená, úrovne, hra), `zdroj/styly/78-hra-zvieromix.css`.
  Malé vstupy: `appka.html`, `09-hry.js` (štart, stav, rekord, výsledok, Späť v albume), `22-zaklad-udalosti.js` (`data-zm`),
  `17b-postup-v-ucte.js` (`zvieromix-v` = úrovne celej dráhy), `26-dedinka-scena.js` (`bezBudovy`), testy v `test.js`.
- **Dedinka:** v 5.18 hra nemala budovu (`bezBudovy: true`, od 5.19 má maštaľ, pozri „5.19“ na konci), v zozname hier je za 360 hviezd. Miesta ostatných budov sa neposunuli.
- **Účet:** rekord a úrovne idú do účtu ako pri iných hrách, `firestore.rules` bez zmeny. Album (`zm-album-<dieťa>`) a zvolený spôsob
  (`zm-sposob-<dieťa>`) sú len v zariadení. Na album v účte by bol potrebný nový údaj, ktorý sa spája zjednotením, nie cez maximum.
- **Riešenie je zaručené:** `zmDraha()` skladá dráhu od riešenia, test prejde 300 losovaní každej úrovne v oboch spôsoboch.
- **Zvuky:** volá `zm-cvak, zm-ozije, zm-krok, zm-skok, zm-plav, zm-kotul, zm-strek, zm-blato, zm-prekazka, zm-ciel, zm-album`; kým nie sú, je ticho.
- Zlúčené do 5.18, pozri časť „5.18: zlúčenie“ nižšie.

## Zvuky 5.18 (vetva `claude/v518-zvuky-15ad78` z 5.17 `02e3d3f`, nasadené v 5.18, pozri nižšie)

- **Čo je nové:** všetky spoločné zvuky majú nový charakter (drevo, papier, kalimba, struna, píšťalka, voda) a každá z 20 hier má vlastnú sadu
  (hlavná akcia, správne, nesprávne, výhra a typické zvuky). Zoznam, pravidlá a návod pre novú hru: `zdroj/zvuky.md`.
- **Kód:** recepty `02a-zvuky-nastroje.js` a `02b-zvuky-hier.js` (nové riadky v `zdroj/appka.html` pred `02-…`), prehrávanie `02-zaklad-zvuk-hlas-efekty.js`.
  Zvuk sa raz vypočíta a potom sa už len prehráva. V hrách sa zmenili len volania zvuku. Odomknutie na iPhone, hlas Múdrej, `sova-*`, `krid` a hudba Dedinky sú bez zmeny.
- **Zvieromix:** `zm-cvak`, `zm-ozije`, `zm-krok`, `zm-skok`, `zm-plav`, `zm-kotul`, `zm-strek`, `zm-blato`, `zm-prekazka`, `zm-ciel`, `zm-album` sú hotové.
  Spoločný kód (`Hra.koniec`) ich nájde cez `ZVUK_SADY.zvieromix`; ak má hra v `HRY` iné id, treba tam kľúč premenovať (inak test povie „hra bez sady zvukov“).
- **Overené:** testy, 250 tlačidiel posluchovej stránky, všetkých 20 hier odohraných ťuknutiami v Chrome bez chyby v konzole, žiadne orezanie ani pri zvukoch cez seba,
  plynulosť pri 4× spomalení rovnaká ako 5.17. **Neoverené:** ako to naozaj znie (posúdi vlastník), skutočný telefón a iPhone.

## 5.18: zlúčenie Zvieromixu a zvukov (NASADENÉ 26. 12. 2026, vetva `claude/v518-zlucenie-d8fcbf`)

Základ 5.17 (`02e3d3f`) + Zvieromix (`924bc59`) + zvuky (`cfed10c`). `VERZIA_APPKY` 104, `VERZIA_NAZOV` 5.18, cache `svet3-v68`, dve novinky. `firestore.rules` bez zmeny.

- **Zmazané:** `z/*.wav` a `zdroj/zvuky.js` (aj z `JADRO`). Používala ich len 5.17 a tá si s chýbajúcim súborom poradí (zahrá skladaný zvuk).
- **Zaseknutie asi pol sekundy pri prvom ťuknutí:** v samotnej hre sa už nezopakovalo (ani na ťažkých dráhach, najdlhšia snímka 83 ms pri 4× spomalení). Najpravdepodobnejšia príčina: úplne prvý `AudioContext` stojí prehliadač niekedy asi 540 ms (čaká na zvukové zariadenie; videli sme to
  v 3 z 10 spustení pri 4× spomalení). Teraz sa jeden naprázdno vytvorí a zavrie vo voľnej chvíli po štarte (`zahrej` v `02-…`, nie na iPhone), pri ťuknutí to potom trvá 5 až 7 ms.
  Cena sa tým nestratila, len sa presunula do pokoja 1,5 až 3 s po štarte (v 5.18 je tam jedna úloha asi 100 ms, na studenom zvukovom zariadení môže byť dlhšia).
  Dozvuk hudby Dedinky (`28-…`) sa počíta po kúskoch vo voľných chvíľach.
- **Zvuky Zvieromixu:** `Zvuk.utis('zm-')` ich pri odchode z hry stíši, vypnutie zvuku stíši všetko a po zapnutí sa nič nedohrá. `zm-ozije` je raz za kolo a chvíľu má pre seba,
  `zm-album` zaznie s nálepkou „Nové v albume“, kotúľ až po žuchnutí, drobné nožičky neklopkajú pri každom kroku.
- **Album v účte (zatiaľ len v zariadení):** potreboval by nové pole v `hra/postup` (napr. `alb`, najviac 512 trojčíselných kódov alebo 128 znakov hex), povolenie v `firestore.rules`
  s testom, zlučovanie zjednotením v `Zluc.postup` a `Postup.stav / cisti / prevezmi`. Pravidlá musia ísť na web pred appkou.
- **Overené:** test, test:cesty, záloha 50/50, pravidlá 254/254, skutočná CSP. Všetkých 21 hier dohratých ťuknutiami, Zvieromix obe verzie, 14 prekážok výhra aj prehra, všetkých 11 zvukov `zm-*`.
  Účet na emulátore: rekord, úrovne, dve zariadenia (rekord a úrovne aj offline), denný strop 20 hviezd, keď sú zariadenia pripojené. Odomknutie: pri 359 hviezdach zamknuté, pri 360 sa hra otvorí. Prechod 5.17 → 5.18 s údajmi aj bez internetu. 5 veľkostí vo dne aj v noci.
- **Prvé načítanie** (1,6 Mb/s, 4× spomalený procesor): 5.17 8,8 s, 5.18 9,2 s. Dedinka bez zmeny.
- **Denný strop sa dá prekročiť offline:** dieťa má 18 z 20, obe zariadenia sú bez internetu a na oboch dohrá hru: spolu 22. Každé zariadenie stráži strop samo a `Zluc.dedinka` hviezdy sčíta.
  Týka sa všetkých hier, kód je rovnaký ako v 5.17, preto sa tu nemenil. Po pripojení už ďalšie hviezdy nepribudnú.
- **Všimnuté, nemenené:** hláška pri zamknutej hre „Chýba ešte 1 hviezd“ (má byť 1 hviezda, `09-hry.js`, aj v 5.17); štítok „Najnovšia hra“ v zozname hier ukazuje najdrahšiu odomknutú hru (Skladačka), nie Zvieromix.
- **Živý web po nasadení:** 5.18, `svet3-v68`, všetkých 504 súborov rovnakých ako vo vetve, štart bez chýb v konzole (bez prihlásenia).
- **Neoverené:** skutočný telefón, tablet, iPhone, Safari a to, ako zvuky naozaj znejú (posúdi vlastník).

## 5.19: Zvieromix, spoje hláv, tiene a maštaľ v Dedinke (vetva `claude/v518-zvieromix-ba1b71`, základ `dedd3e6`, nasadené v 5.19, pozri nižšie)

`VERZIA_APPKY` 105, `VERZIA_NAZOV` 5.19, cache `svet3-v69`, dve novinky. `firestore.rules` bez zmeny, zvuky bez zmeny.

- **Spoj hlavy s telom:** hlava má krk (`ZM_KRKY`, `zmKrk()`), ktorý ide pod výplň tela; obrys je pod výplňami, preto cez spoj nejde čiara. Telo má golier zo svojho materiálu
  (srsť, perie, pichliače, okraj panciera), pod bradou je jemný tieň. Poradie vrstiev dáva `zmVrstvy()`, používa ho hra, album, mapa, polica aj obrázok v zozname. Nové zviera potrebuje `kr` v `ZM_HLAVA` a miesto krku v `ZM_TELO`.
- **Tieň:** `#zm-tn` leží na zemi mimo zvieraťa, šírka podľa tela a nôh (`zmTienS`). Zviera aj tieň hýbe jedna funkcia `Zm.trasa()`, výskok tieň zmenší a zoslabí (`tienSkok`). Pohyb zvieraťa nikdy neanimovať priamo cez `#zm-zv`, inak sa tieň oddelí.
- **Maštaľ v Dedinke:** kresba `zvieromix` v `obrazky.js`, vlastný vstup v `DedScena.brana`, reakcia v `DED_REAKCIE` (chvost, chobot, žaba), potom sa otvorí hra. `bezBudovy` je zrušené.
  Miesto má pevné v `DS_MIESTO_HRY` a jej chodník sa hľadá až po ostatných, preto sa miesta ostatných hier ani uložené veci nepohli. **Ďalšiu novú hru pridať rovnako**, inak sa budovy v uložených dedinkách posunú.
- **Skloňovanie:** `chybaEste(n)` a `slovoHviezdy(n)` v `09-hry.js` („Chýba ešte 1 hviezda“, „Chýbajú ešte 2 hviezdy“, „Chýba ešte 5 hviezd“).
- **Plynulosť na širokej obrazovke:** pravidlá `#main:has(> .pas-str) > *` a `.kniha:has(> .tabula) > :not(.tabula)` v `75-tablet.css` pri každom novom prvku (v hre pri každej čiastočke) prepočítali štýly celej stránky.
  Nahradili ich triedy `dva-stlpce` (dáva `render()`) a `s-tabulou`. Pas, Misia a Téma majú rovnaké rozmery ako v 5.18. Nové `:has(…) > *` nepridávať.
- **Overené:** test, build, pravidlá 254/254, `test:cesty` má rovnaký počet chýb ako 5.18. Všetkých 512 mixov prezretých na hárkoch, 14 prekážok po snímkach výhra aj prehra.
  Hra odohraná ťuknutiami 11-krát (obe verzie, 360×640, 390×844, 844×390, 800×1280, 1280×800, 1440×900, deň aj noc). Dedinka prázdna aj plná: ťuknutie, reakcia, hra, návrat, zamknuté pri 359.
  Uložená plná dedinka a album z 5.18 sa po prechode nezmenili. Pri 4× spomalenom procesore 53 až 56 snímok/s (5.18 na širokej obrazovke 47 až 50). Merať na zásuvke, na batériu počítač výkon obmedzí. Spiaca maštaľ, 5 a 6 častí na polici, stavanie v prázdnej aj plnej dedinke: ako v 5.18.
- **Neoverené:** skutočný telefón, tablet, iPhone a Safari. Snímky „pred a po“ a budova: `518-zvieromix/oprava/` v poznámkach hlavnej session.
- **Všimnuté, nemenené:** `admin.html` nemá v zozname mien hier Zvieromix (`HRY`, riadok 85).

## 5.19: Zvieromix, ovládanie a rozloženie (vetva `claude/v519-zm-ui-97bc69`, základ `932a3a7`, spojené v 5.19 nižšie)

- **Pás dráhy** (`#zm-trat`) je mimo javiska, zviera ani konár ho neprekryje. Meno je na tabuľke `#zm-meno`, ktorá je priamo v `#zm`.
- **Police:** použitá časť ostáva farebná v žltom výklenku; po neúspechu je výklenok aj polica červená a blato s krížikom je na časti, na zvierati aj pri prekážke. `tesne()` oreže časti podľa kresby.
- **Rozostupy:** `stred(i)` a `ciel(h)` závisia od ponúknutých hláv (`start()`, `ZM_LAVY`), nikdy ich nenahrádzať číslom. V cieli stojí zviera až za bránou (`kamCiel`).
- **Overené** na ukážke bez prihlásenia: 320, 360, 390 (780 aj 844), 667×375, 844×390, 800×1280, 1280×800, 1440, deň aj noc; 14 prekážok výhra aj prehra ťuknutiami, celé úrovne oboch verzií. Neoverené: skutočný telefón, tablet a Safari.

### 5.19: Zvieromix, animácie (vetva `claude/v519-zm-animacie-e9b9fb`, základ `932a3a7`, spojené v 5.19 nižšie)

Mení sa len `09d-hra-zvieromix.js`; štýly, kresby, zvuky, pravidlá a ukladanie sú bez zmeny.

- **Chôdza:** `krok()` drží nohu na zemi na mieste, celú cestu prejde jedna animácia. Krok každého druhu nôh je v `ZM_KROK`, dosah hlavy v `ZM_NOS`. Žaba a klokan skáču cez `hopy()`, pod stropom s `nizko`.
- **Skladačka pohybu pre prekážky:** `chod`, `skok`, `obluk`, `prikrc`, `dopad`, `vztyk`, `otoc`, `utek`, `potop`, `gula`. Nové prekážky skladať z nich; `podZem` nedovolí, aby hlava pri salte zašla pod zem.
- **Kanály:** `Zm.anim` nemieša animácie, na jednom prvku platí posledná. Dráha je na `#zm-zv` (vždy cez `trasa()`), otočenie na `.zm-zi`, stlačenie a krok na `.zm-zb`. Dva pohyby naraz teda vždy na dva rôzne prvky.
- **Po prehre** je hra hneď pripravená a návrat (`domov`) sa len prehrá, preto ho možno kedykoľvek prerušiť.
- **Overené:** test, build, 14 prekážok výhra aj prehra s dvoma sadami mixov, prerušenia, obe verzie na telefóne, tablete a širokej obrazovke, vypnuté pohyby. Pri 4× spomalenom procesore 55,7 snímok/s, predtým 55,8.
- **Neoverené:** skutočný telefón, iPhone a Safari, zvuky počúvaním. Postup spojenia s rozložením a kresbami je v `519-zm-animacie/poznamky.md` v poznámkach hlavnej session.

## 5.19: zlúčenie Zvieromixu (vetva `claude/v519-zlucenie-8646c6`, základ `bfb8493`, NASADENÉ 27. 12. 2026)
Spojené tri vetvy z `932a3a7`: rozloženie (`bfb8493`), kresby (`12965ee`) a animácie (`c6063be`). Verzia 5.19 (`VERZIA_APPKY` 105, cache `svet3-v69`), živá je 5.18 (104, `svet3-v68`). Novinky sú štyri: hlavné hry, živá Dedinka, maštaľ a krajší Zvieromix.
- **Krížik chyby** je v `.zm-zb` (nie v `#zm-zv`), aby sa pri návrate otáčal a pružil so zvieraťom. Vkladá ho `chybaS(h)`, volá sa aj z `postekli()`.
- **Kamera pri vysokom skoku** (`zdvih`, `mier`, polia `nad`, `zd`, `salto`, `zdvihDo`): na nízkom javisku (telefón naležato, notebook) by zviera hlavou vyletelo nad okraj, preto sa `#zm-mierka` hladko zdvihne s ním a vráti. Volá sa sama z `trasa()` a z krokov na `.zm-zb`. `#zm-mierka` má teda tri veci naraz: mierku, tras a zdvih; ďalšia animácia na nej musí ísť cez `mier()`.
- **`ZM_LAVY`** (ako ďaleko doľava siaha prekážka) je podľa nových kresieb: mráz 136, komáre 96, šišky 92. Po každej zmene kresby prekážky premerať, inak prvá prekážka zakryje zviera.
- **Noc:** police a tlačidlá hláv v albume majú svetlejšie pozadie (`78-hra-zvieromix.css`), aby boli tmavé obrysy čitateľné.
- **Skúšky** sú v poznámkach hlavnej session, `519-zlucenie/skripty` (celé behy `behy.js`, statické snímky `snim.js`, plynulosť `plyn.js`, účet `ucet/`). Ladiaci port Chrome dávať pevne (`PORTCDP`); pri náhodnom sa hra v niektorých súbežných behoch začala odznova, asi si dve skúšky písali do jedného prehliadača.
- **Overené:** 672 behov skutočnými ťuknutiami (14 prekážok, výhra aj prehra, 7 veľkostí; celá dráha v noci, jedna prekážka cez deň, jedna prekážka v noci bez pohybov, celá dráha cez deň bez pohybov na 390, 844×390 a 1440), 396 statických snímok, prerušenia, maštaľ v Dedinke, účet na emulátore vrátane prechodu z 5.18, ostatných 20 hier. Domov, Témy, Dedinka, Priatelia, Ja, hry a izba majú rovnaké rozloženie a štýly ako základ `932a3a7`.
- **Plynulosť** pri 4× spomalenom procesore: beh 54,0 snímok/s (základ 55,5), výmena časti 29 ms (základ 36). Otvorenie hry 118 ms (98) a prechod na skladanie 158 ms (105) sú pomalšie, lebo nové kresby majú asi dvakrát viac prvkov; ide o jednu snímku po ťuknutí. Merať so zapnutou nabíjačkou alebo cez `h.js`, pri slabej batérii Chrome kreslí len 30 snímok/s.
- **Na doladenie:** vysoké zviera (slon) pri skoku cez jamu či rieku a pri salte na 1440, 1280×800 a 844×390 asi na 0,2 s presiahne horný okraj javiska. `zdvih()` mimo salta zrejme neráta s náklonom a natiahnutím zo `skok()`. Zmerať cez `hlava.js`. Pri zrýchľovaní prechodu na skladanie začať pri `getAnimations` (najväčšia položka v `profil.js`).
- **Neoverené:** skutočný telefón, tablet, iPhone a Safari, zvuky počúvaním.

### 5.19: hlavné hry a živé domčeky (tá istá vetva, 27. 12. 2026)
- **Hlavné hry** (`09e-hlavne-hry.js`, `52b-hlavne-hry.css`): Lietajúca sova a Zvieromix majú hore na obrazovke Všetky hry spoločný kreslený obraz, zoznam je v `HLAVNE_HRY`. V dlaždiciach, „Hrané naposledy“ ani „Ďalšia hra“ už nie sú. Obraz je hore vždy, aj keď sú obe zamknuté. Obraz sa sám nehýbe.
- **Domčeky v Dedinke žijú aj bez ťuknutia** (pokyn vlastníka z 27. 12., je to výnimka z pravidla, že sa nič nehýbe samo): tabuľka `DED_POKOJ` a pohyby `DED_ZIVE` v `26b-dedinka-zivot.js`, časti majú v `obrazky.js` značku `ziva('meno', …)` (trieda `dv-zi-meno`). Naraz sa hýbu najviac 3 domčeky (v noci 2), na rade je ten, čo stál najdlhšie. Nová hra musí dostať riadok v `DED_POKOJ`, stráži to test.
- `ziva()` obaľuje časť bez posunu a otočenia (okrem osi ručičiek). `zivi()` drží poradie vo vnútri kresby: čo je nakreslené neskôr a pohyblivú časť prekrýva, dá nad ňu.
- Miesta hier v Dedinke sú bez zmeny, aby sa nepohli uložené dedinky.
- **Overené:** v čase 0 je pohyb zhodný s kľudnou kresbou (všetky hry, môj domček aj všetky kúpené domčeky), deň aj noc; hosť s vlajkou a domček sa neprekryjú (`beh.zona`); ťuk počas pohybu, stavanie, odchod a návrat, obmedzený pohyb; zoznam hier na 320, 390, 768, 844×390, 1024 a 1440, zamknuté, vädnutie. Dedinka pri 4× spomalenom procesore 52 snímok/s (predtým 51), hlavné vlákno 21 % (15 %). `test`, `test:cesty` v poriadku.
- **Neoverené:** skutočný telefón, tablet, iPhone a Safari.
- **Živý web po nasadení (27. 12. 2026, commit `422ca50`):** 5.19, `svet3-v69`, všetkých 504 súborov rovnakých ako vo vetve, štart bez chýb v konzole (bez prihlásenia). Pred nasadením prešla aj skúška so skutočnou CSP na emulátore. `main` = táto vetva, `firestore.rules` bez zmeny.

## Svetom X, 1. kolo: základ (27. 12. 2026, vetva `claude/v525-x-zaklad-764cbf`, NENASADENÉ)

Rozšírenie pre celú rodinu na jednorazový kód. Verzia a `NOVINKY` sa nemenili, urobí to spojenie. Rozhranie pre ďalšie časti a kto čo smie meniť: `zmluva.md` pri návrhu (poznámky hlavnej session, `525-svetom-x`).

- **Pravidlá:** `svetomx/{uid}` (platnosť), `xkody/{odtlačok}` (kódy), `xobsah/*` (bonusové témy), `deti/{id}/hra/x` a `hra/cesta`, pole `x` v `profily`. Kód a zapnutie X je jeden zápis. V databáze je len odtlačok kódu a posledné 4 znaky.
- **Kód:** `03x` stav a háčiky (`SvetomX`), `03y` veci dieťaťa (`XVeci`, `XCesta`), `03w` bonusové témy, `07x` znak, `24x` prémiové veci Dedinky, `35-cloud-x` cloud, `48-x-rodic` stránka v paneli rodiča, `40` až `47` miesta pre časti, štýly `79a` až `79k`, úvod `zdroj/uvod-x.html`.
- **Vlastník:** `admin.html` a `admin-x.js`: kódy na rok alebo bez konca, vypnutie X rodine, nahranie tém zo súboru JSON.
- **Skúšanie:** `node zdroj/ukazka.js 5250` spustí ukážku s vlastným emulátorom a účtami (porty podľa čísla ukážky, vlastník je tam vymyslený). Skúšky `zdroj/test-x.js` a `zdroj/pravidla-x.js`.
- **Pred nasadením:** pravidlá musia ísť spolu s appkou alebo pred ňou. Text o súkromí k novým údajom čaká na súhlas vlastníka (`sukromie-navrh.md` pri návrhu).

## Svetom X, 5.25: spojenie (28. 12. 2026, vetva `claude/v525-zlucenie-04e9cb`, základ `eb3f02a`, NENASADENÉ)

Spojené rodič `4db37e5`, filmy `7108c6a`, premena `388d5f3` a druhé kolo Strateného majáka `54f818f`, všetky bez konfliktu. Verzia 5.25 (`VERZIA_APPKY` 106, cache `svet3-v70`), živá je 5.19 (105, `svet3-v69`). Novinky sú tri a o Svetom X sa v nich deťom zámerne nepíše.
- **Oceľ A je jediná:** filmy, načítanie a rámy v premene mali ešte starú svetlejšiu, stráži to `test-x-ocel.js`. Okienka filmov majú aj bez X vlastné farby `--xu-*`, lebo `--card` tam znamená bežnú krémovú.
- **Opravené pri spojení:** obrázky odpovedí v kvíze majú s X svetlý podklad (tmavý obrys sa na oceli strácal, bez X je to v noci tak ešte stále), v paneli rodiča s X nemali deti tvár (`.rx-okienko circle` mazalo výplň aj v postavičke), hláška v izbe zakrývala uvítanie a tlačidlo Stavať, náhodne padajúca skúška sovy (skúška závisela od vylosovanej koruny).
- **Overené (emulátor):** `test` (874 skúšok Svetom X), `test:rules` 368/368, `test:zaloha` 50/50, `build`. Celá cesta od vyrobenia kódu po zmazanie účtu 36/36, prechod skutočnej 5.19 na 5.25 so starými údajmi 15/15, všetkých 30 tém, filmy, premena, maják, Pro cesta január až marec 2027. Snímky na 360, 390, 844×390, 800 a 1440, deň aj noc: bez presahu a bez chyby v konzole. Rodina bez X je na 160 dvojiciach snímok rovnaká ako v 5.19 okrem schválených miest.
- **`test:cesty`:** umiestnenie bez chyby; na nahustených zostavách je chodník zlý v 32 z 200 (5.19: 14) a dvere zakryté v 2 zo 40 (5.19: 0). Príčinou sú vysoké prémiové budovy: tá istá skúška bez nich dá presne 14 a 0.
- **Rýchlosť pri 4× spomalenom procesore:** štart 1,69 s (5.19: 1,47 s), prenos `index.html` 816 kB (635). Posúvanie je rovnaké. S X sa Témy otvoria za 130 ms (57) a Cesta mesiaca za 740 ms (610).
- **Pred nasadením:** nasadiť z tejto vetvy, nie z hlavného priečinka (je na 5.1 a má necommitnuté súbory). Pravidlá najprv, potom appka, potom bonusové témy cez `admin.html`. Text o súkromí k Svetom X vlastník schválil 28. 12. a je v `sukromie.html` (časť 3); `SUHLAS_VERZIA` ostala 1, takže appka si nový súhlas nepýta. Miesta [DOPLŇ …] ostávajú na vlastníkovi.
- **Neoverené:** skutočný telefón a tablet, iPhone a Safari, zvuky počúvaním, živé údaje.
- **Filmy pre deti bez X** (pokyn vlastníka 28. 12.): najviac 3 denne na dieťa s odstupom 5 minút (`NA_DEN`, `ODSTUP` v `46-x-ukazky.js`), predtým 1 denne. Ostatné pravidlá sú bez zmeny (prvý deň nič, len po návrate na Domov, nikdy s X). Limit aj vypínač platia len v danom zariadení.

## Svetom X, 5.25: farby ocele a prepínač vzhľadu (29. 12. 2026, vetva `claude/v525-farby-9cfc47`, základ `18e2ac0`, NENASADENÉ)

- **Oceľ:** nová paleta v prvých dvoch blokoch `79z-x-ocel.css`. Deň je živá modrofialová, noc hlboká, ale nikde čierna. Hnedasté a vínové plochy sú čisté, zlaté tlačidlo nie je zakalené. Hranu ovládačov (polia, prepínače, pásiky) drží nová premenná `--xk-okraj`, panely majú ďalej jemnú `--xk-hrana`.
- **Čitateľnosť:** prázdne dieliky v grafoch rodiča sú obrysy, zamknuté odznaky a misie vidno, ikony na žltom majú tmavú čiaru, zhasnuté ostrovy majáka sú v noci svetlejšie (`majak/majak.css`), kvíz a chat stoja na oblohe.
- **Bez hviezdičiek (želanie vlastníka 31. 12.):** obloha, načítanie, hlavička panela rodiča a pásiky bonusových tém majú čistú oblohu. Nevracať ich, stráži to `test-x-ocel.js`. Ostali len v úvodnej premene (X sa v nej skladá z hviezd) a v kreslených scénach Dedinky a hier.
- **Tlačidlá:** plná farba, tenká hrana a pevný spodok, bez brúsenia. Zlaté je hlavné, ostatné sú o stupeň svetlejšie než karta (`--xk-tl`, spodok `--xk-tl-d`). Po tejto zmene zopakované v oceli: 500 snímok bez chyby a bez hodnoty pod hranicou, prepínač 13/13, rodina bez X bez rozdielu (24 106 prvkov), štart 1,63 s (základ 1,66 s), `test` 890 skúšok.
- **Prepínač:** „Vesmírna oceľ“ a „Pôvodný vzhľad“ na obrazovke Ja a v nastaveniach rodiča, len s X. Kód `XVzhlad` v `03x-svetom-x.js`, voľba `svet3:x-vzhlad` v zariadení (ako mesačný režim, bez zmeny pravidiel). Trieda `x-ocel` = X platí a voľba nie je pôvodná; `data-svetomx` = X platí v oboch vzhľadoch.
- **Panel rodiča X** (`79l`) závisí už len od `[data-svetomx]`; farby pre pôvodný vzhľad sú v `79m-x-vzhlad.css`. Načítanie Svetom X (`79k`) je len v oceli, v pôvodnom vzhľade je bežné; cez deň má svetlejšie pozadie, aby sa prelialo do dennej oblohy.
- **Overené (emulátor):** `test` (888 skúšok Svetom X), `build`. 50 obrazoviek × 360, 390, ležiaci, 800, 1440 × deň, noc × oba vzhľady = 1000 snímok konečného kódu bez pretekania a bez chyby v konzole; v oceli žiadny viditeľný text, ikona ani okraj pod hranicou (4,5 a 3). Prepínanie, štart bez bliknutia, koniec a návrat X, odhlásenie 13/13. Premena „Pustiť znova“ dobehne v oboch vzhľadoch a voľbu nezmení, všetkých 6 zásuviek sovy je prezretých. Rodina bez X: 23 788 prvkov na telefóne aj na počítači (deň aj noc) rovnakých ako `18e2ac0`. Pri 4× spomalení posúvanie asi 20 ms na snímku ako predtým, štart 1,92 s (základ 1,90 s, rozdiel je menší ako rozptyl meraní).
- **Neoverené:** skutočný telefón a tablet, iPhone a Safari. `test:rules` sa nespúšťal, pravidlá sa nemenili.
- **Slabý kontrast pôvodného vzhľadu** z 5.19 opravila samostatná vetva, je spojená (časti nižšie).

## 5.25: čitateľnosť bežného vzhľadu (31. 12. 2026, vetva `claude/nervous-knuth-3d7772`, základ `a00dafd` = koniec `claude/v525-farby-9cfc47`, NENASADENÉ)

- **Kde:** posledný blok v `70-dizajn.css`. Každé pravidlo začína `:root…:not(.x-ocel)`, oceľ sa nemení. Nové farby pre bežný vzhľad patria tam.
- **Zásada:** na žltej, tyrkysovej a koralovej ploche je tmavý atrament `--dk` (text aj ikona, v noci aj cez deň). `.btn` má v noci ikonu vo farbe svojho textu (`--iko: var(--cta-t)`), nový druh tlačidla teda stačí určiť cez `--cta-t`.
- **Okraje:** `--dz-okraj` (polia, prepínače) a `--dz-okraj-p` (pásik postupu, stojí na pasteli). Karty majú ďalej jemnú `--dz-obr`.
- **Opravené zo zoznamu:** séria na profile priateľa, číslo v Môj strom, ikony na žltom, fajky, zamknuté odznaky, žlté pečiatky, „Téma dňa“, hlavička preukazu v noci, drobný text v noci (`--muted` o chlp svetlejšia), okraje polí a pásikov.
- **Našlo sa navyše a je opravené:** „Hrané naposledy“ bolo v noci neviditeľné (1,0), štítok „Nové!“ (2,6 v noci, 2,8 cez deň), bodky PIN-u a prepínače rodiča v noci (1,2 a 1,3, len bez X), dnešná nepoliata kvapka v noci (1,6), kvapky na drevenej tabuľke v noci, vybraná záložka v Moja postavička v noci, napovedajúci text v poliach.
- **Overené (emulátor):** `test` (888 skúšok Svetom X), `build`. Meranie na 390 a 1440, deň aj noc, s X v pôvodnom vzhľade aj bez X: nič pod hranicou okrem omylov merania. Oceľ proti `a00dafd`: 66 pohľadov, 63 577 prvkov na každej šírke, 0 rozdielov v štýloch. Bez X aj s X v pôvodnom vzhľade sa menia len farby a priehľadnosť, žiadne rozmery; okraje polí v paneli rodiča s X ostali. Chybne vyplnené pole má červený okraj aj pri písaní.
- **Omyly merania (nechať tak):** slnko a mesiac na tabuľke Moje meno, tmavý klobúk a oblečenie na svetlej polici (Moja sova). Meranie tam berie farbu stránky alebo čiaru police, nie skutočný podklad.
- **Neoverené:** skutočný telefón, iPhone a Safari, 360, tablet a ležiaci telefón po zmene (menili sa len farby), väčšina hier počas hrania a veľké oslavy.
- **Skripty** sú v spoločných poznámkach tejto skupiny, `kontrast/skripty`: `jeden.sh` (meranie na 390 a 1440), `porov.js` (štýly proti základu). Spúšťať po jednom, viac ako dva prehliadače sa zaseknú na prihlásení.

## 5.25: spojenie farieb Svetom X a čitateľnosti bežného vzhľadu (1. 1. 2027, vetva `claude/v525-farby-9cfc47`, NENASADENÉ)

- **Spojené:** `aa32355` = `6a32330` + `claude/nervous-knuth-3d7772` (`46719e2`), bez konfliktu. Toto je konečná vetva 5.25, nasadzuje sa z nej.
- **Navyše v oceli (`340e60a`):** presnejší merač z opravnej vetvy našiel tri miesta: dnešná nepoliata kvapka (1,5), štítok „Nové!“ (2,8) a predloha kódu v paneli rodiča (3,2). Opravené v `79z-x-ocel.css`.
- **Overené (emulátor):** `test` (890 skúšok Svetom X), `build`, prepínač 13/13. 53 obrazoviek × 360, 390, ležiaci, 800, 1440 × deň, noc × oceľ, pôvodný vzhľad s X, rodina bez X = 1590 snímok bez pretekania a bez chyby v konzole, pod hranicou len omyly merania.
- **Porovnanie štýlov (390 a 1440, deň aj noc):** rodina bez X je rovnaká ako v opravnej vetve (44 210 prvkov na veľkosť, 0 rozdielov); oceľ sa samotným spojením nezmenila (63 221 prvkov, 0 rozdielov). Oproti `18e2ac0` sa bez X menia len farby a priehľadnosť, žiadny rozmer, písmo ani tieň.
- **Omyly merania navyše:** ikony zastávok Pro cesty (kreslené, vidno ich) a skrytý nadpis Dedinky pre čítačky. Okraj `main` pri stavaní na počítači sa občas líši podľa chvíle merania, po zopakovaní nie.
- **Neoverené:** skutočný telefón a tablet, iPhone a Safari. `test:rules` sa nespúšťal, pravidlá sa nemenili.

## 5.25 NASADENÉ (1. 1. 2027, pokyn vlastníka „Nasaď a pushni“)

- **Web:** 5.25 (`VERZIA_APPKY` 106, cache `svet3-v70`), pravidlá, appka aj prihlásenie jedným `deploy`, 514 súborov. Predtým 5.19. `main` posunutý rýchlo dopredu z `5dc95c1`.
- **Pred nasadením:** `test` (890 skúšok Svetom X), `test:rules` 368/368, `test:zaloha` 50/50.
- **Overené na webe (len čítaním, bez prihlásenia):** 24 hlavných súborov vrátane `majak/` a `ukazky/` zhodných s vetvou, appka nabehne na prihlásenie bez chyby v konzole, zdroj a pravidlá sa z webu nedajú stiahnuť.
- **Čaká na vlastníka:** v `/admin.html` nahrať bonusové témy (dovtedy ich rodina s X nemá) a vyrobiť kódy; doplniť [DOPLŇ …] v právnych textoch; skúška na skutočnom telefóne.
- **Nie je v tejto verzii:** súhlas rodiča pri zapnutí Svetom X.
- Záloha `Desktop\svet-za-3-minuty-5.25.zip`.

## 5.25.1: filmy Svetom X častejšie (1. 1. 2027, vetva `claude/v525-farby-9cfc47`, NASADENÉ)

- **Pokyn vlastníka:** častejšie a jeden hneď po prvom zapnutí po aktualizácii. Platí to namiesto pravidla z 28. 12. (3 denne, 5 minút).
- **Teraz:** najviac 6 denne na dieťa s odstupom 3 minúty (`NA_DEN`, `ODSTUP` v `46-x-ukazky.js`). Ostatné pravidlá sú bez zmeny.
- **Po aktualizácii:** jeden film na Domove hneď po zavretí okna Čo je nové, raz na zariadenie a verziu (`svet3:x-ukazka-verzia`), ráta sa do šiestich. Platí aj pri každom ďalšom zvýšení `VERZIA_APPKY`. Nedostane ho nové zariadenie, rodina s X ani dieťa, ktorému rodič filmy vypol.
- **Verzia:** `VERZIA_APPKY` 107, cache `svet3-v71`, jedna veta v `NOVINKY`.
- **Overené (emulátor, telefón 390):** `test` (897 skúšok Svetom X), `build`, skutočná appka 11/11: okno, film po zavretí asi o 3 s, krížik, druhé otvorenie bez filmu, ďalší po 3 minútach, nové zariadenie, vypínač, Svetom X.
- **Nasadené** na pokyn vlastníka „Nasaď a pushni“, pushnuté do `main`. Záloha `Desktop\svet-za-3-minuty-5.25.1.zip`.

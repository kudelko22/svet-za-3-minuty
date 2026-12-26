# Svetom: právna kontrola

Stav k 27. 11. 2026. Pripravené bez právnika. **Žiadne texty nezaručia, že nikto nikdy nepodá sťažnosť alebo žalobu, ale riziko výrazne
znižujú. Pred vydaním ich má skontrolovať právnik.** Zákony sa menia: pred vydaním overiť aktuálne znenia na slov-lex.sk.
Overené na webe 27. 11. 2026: § 109 ods. 8 zákona 452/2021 (zhrnutie zo zakonypreludi.sk), § 2 ods. 3 zákona 351/2022, zoznam ÚOOÚ pre DPIA,
tlačidlo na odstúpenie od 19. 6. 2026 (odborné články). Ostatné je zo všeobecnej znalosti a treba ho potvrdiť.

Legenda: ✅ hotové, ⚠️ čiastočne alebo treba rozhodnutie, ❌ chýba, 👤 musí urobiť vlastník.

## 0. Najprv toto (bez toho nenasadzovať)

| 👤 Úloha | Kde |
|---|---|
| Doplniť `[DOPLŇ: dátum zverejnenia]` | `sukromie.html`, `podmienky.html`, `cookies.html` |
| Doplniť prevádzkovateľa (meno alebo názov), adresu, IČO a register | `licencie.html`, `sukromie.html`, `podmienky.html` (IČO len v `licencie.html` a pri adrese v zásadách) |
| Doplniť kontaktný e-mail (jeden, môže byť zvlášť založený pre appku) | `licencie.html`, `sukromie.html` (2×), `podmienky.html` (2×), `cookies.html` |
| Skontrolovať, že nič neostalo | `zdroj\spusti.cmd test` vypíše `POZOR: … nedoplnené údaje` |
| Dať texty právnikovi | štyri stránky a tento súbor |

Údaje budú na webe verejné (zákon to vyžaduje). Ak nemajú byť vo verejnom repozitári, doplniť ich tesne pred nasadením a tú zmenu necommitovať.

## 1. GDPR (nariadenie 2016/679) a zákon 18/2018 Z. z.

| Požiadavka | Stav | Čo je a čo chýba |
|---|---|---|
| Informovanie (čl. 12–14) | ✅ | zásady v appke aj na webe; doplniť údaje z časti 0 |
| Právny základ (čl. 6) | ✅ | zmluva (účet), súhlas (deti, priatelia, súhrn), oprávnený záujem (bezpečnosť, blokovanie) |
| Súhlas pri deťoch (čl. 8, § 15 zák. 18/2018, 16 rokov) | ⚠️ | zaškrtnutie a záznam; či stačí ako „primerané úsilie“ overiť rodiča, posúdi právnik (možnosť: potvrdenie e-mailu) |
| Oddelený nepovinný súhlas so súhrnom | ✅ | predvolene vypnutý, prepínač v paneli, vypnutie súhrn zmaže |
| Staré súhrny zozbierané bez súhlasu | 👤 | pre chybu vo vzore dátumu (od 4.5, opravená) appka súhrn podľa kódu nikdy neodoslala; v konzole overiť, že kolekcia `statistiky` je prázdna, inak ju zmazať |
| Minimalizácia (čl. 5) | ⚠️ | meno môže byť prezývka, vek len v dvoch skupinách; zvážiť vypustenie e-mailu zo súhrnu a obrázka z účtu Google |
| Doba uchovania | ⚠️ | v zásadách; chýba pravidlo pre neaktívne účty. Návrh: po 24 mesiacoch bez prihlásenia upozorniť a zmazať (ručne v konzole) |
| Práva (čl. 15–21) | ✅ | stiahnutie, úprava, zmazanie v appke; ostatné e-mailom do 1 mesiaca 👤 |
| Záznam o spracúvaní (čl. 30) | ✅ | časť 1.1 (výnimka pre malé organizácie neplatí, spracúvanie nie je príležitostné). 👤 doplniť meno a udržiavať |
| Posúdenie vplyvu, DPIA (čl. 35) | ⚠️ | údaje detí = zraniteľné osoby (kritérium WP 248), spolu s bodovaním a prehľadom aktivity odporúčané spraviť; návrh v časti 1.2 👤 schváliť, podpísať, dátum |
| Bezpečnosť (čl. 32) | ⚠️ | HTTPS, pravidlá databázy, PIN. 👤 dvojstupňové overenie na účte Google vlastníka, vo Firebase zapnúť ochranu databázy pred zmazaním (teraz vypnutá) |
| Únik údajov (čl. 33, 34) | ✅ postup | časť 1.3 |
| Sprostredkovateľ Google (čl. 28) | 👤 | Firebase Data Processing and Security Terms platia s podmienkami služby; v konzole (Project settings) skontrolovať prijatie, doplniť kontaktné údaje pre ochranu údajov a odložiť si kópiu |
| Prenos mimo EÚ (čl. 44–49) | ✅ popísané | Firestore **eur3** (Belgicko, Holandsko; overené 27. 11.), Authentication v USA, rámec EÚ–USA a štandardné doložky |
| Zodpovedná osoba (DPO) | ✅ netreba | nie je veľký rozsah ani pravidelné sledovanie ako hlavná činnosť; prehodnotiť pri raste |
| Poplatok alebo registrácia na úrade | ✅ netreba | |

### 1.1 Záznam o spracovateľských činnostiach (návrh)

Prevádzkovateľ: `[DOPLŇ]`. Sprostredkovateľ: Google (Firebase). Prenos: USA (Authentication a podpora), rámec EÚ–USA, doložky.
Opatrenia: HTTPS, pravidlá Firestore, prístup len cez účet vlastníka, PIN rodiča.

| Činnosť | Dotknuté osoby | Údaje | Účel a základ | Lehota |
|---|---|---|---|---|
| Účet rodiča | rodičia | e-mail, heslo (odtlačok), meno a obrázok z Google, ID, časy | prihlásenie; zmluva | do zmazania účtu, zálohy do 180 dní |
| Profily detí a pokrok | deti | meno/prezývka, veková skupina, postavička, pokrok, chyby, dedinka | služba; súhlas rodiča | do zmazania dieťaťa alebo účtu |
| Priatelia a správy | deti | verejný profil, kód, žiadosti, správy | kontakt medzi deťmi; súhlas rodiča | do odobratia priateľa alebo zmazania |
| Súhlasy | rodičia | verzia, voľba súhrnu, čas | preukázanie súhlasu; zákonná povinnosť | do zmazania účtu |
| Súhrn o používaní | rodičia, deti | e-mail, počty, témy, hry, dni | zlepšovanie; súhlas | do vypnutia alebo zmazania účtu |
| Blokovanie | rodičia | ID, e-mail, čas | ochrana pred zneužitím; oprávnený záujem | kým trvá dôvod, preveriť raz ročne |
| Technické záznamy | všetci | IP, prehliadač | prevádzka a bezpečnosť; oprávnený záujem | podľa Google (týždne až mesiace) |
| Žiadosti a oznámenia | odosielatelia | e-mail, obsah | vybavenie; zákonná povinnosť | 3 roky |

### 1.2 DPIA (návrh)

- **Opis:** pozri 1.1. Rozsah malý, bez polohy, fotiek, citlivých údajov, reklamy a profilovania s účinkami.
- **Potrebnosť:** každý údaj slúži funkcii appky; nepovinné veci (priatelia, voľné písanie, súhrn) sú predvolene vypnuté.

| Riziko pre dieťa | Pravdepodobnosť / závažnosť | Opatrenia | Zostatok |
|---|---|---|---|
| Cudzí človek kontaktuje dieťa cez kód | nízka / vysoká | zapína rodič, žiadosť treba prijať, deti sa nedajú hľadať | stredné: kód sa dá preposlať; zdieľanie je za PIN-om |
| Nevhodné správy, šikana, vylákanie údajov | stredná / vysoká | hotové vety, voľný text len so súhlasom oboch rodičov, filter v zariadení, rodič správy vidí | stredné: filter sa dá obísť, chýba „Nahlásiť“ |
| Profil dieťaťa prečíta iný prihlásený účet, ktorý pozná jeho ID | nízka / stredná | ID nie je verejné, profil nemá vek ani e-mail | nízke |
| Prístup cudzej osoby k účtu | nízka / vysoká | heslo, PIN s pauzou po omyloch | nízke |
| Únik z databázy alebo účtu vlastníka | nízka / vysoká | Google zabezpečenie, pravidlá | nízke po zapnutí dvojstupňového overenia |
| Dieťa „odsúhlasí“ namiesto rodiča | stredná / stredná | text pre rodiča, zaškrtnutie | stredné, posúdi právnik |

Záver (návrh): zostatkové riziko prijateľné, ak bude „Nahlásiť“ alebo vypnuté voľné písanie. Ak by ostalo vysoké, pred spracúvaním
treba konzultáciu s úradom (čl. 36). Prehodnotiť pri každej novej funkcii s údajmi.

### 1.3 Postup pri úniku alebo zneužití údajov

1. Hneď zastaviť únik (zmeniť heslá, upraviť pravidlá, vypnúť funkciu) a zapísať čas zistenia, čo sa stalo, koho a čoho sa to týka.
2. Posúdiť riziko pre ľudí. Ak nejaké je: **do 72 hodín** oznámiť Úradu na ochranu osobných údajov (formulár na dataprotection.gov.sk).
3. Ak je riziko vysoké: bez zbytočného odkladu napísať dotknutým rodičom jednoducho, čo sa stalo a čo majú urobiť.
4. Každý prípad (aj neoznámený) zapísať do evidencie s dôvodom rozhodnutia.

## 2. Cookies a ukladanie v zariadení (§ 109 ods. 8 zák. 452/2021, smernica 2002/58/ES)

✅ **Lišta so súhlasom netreba**, stačí oznam (`cookies.html`, odkaz pri vytváraní účtu a v paneli rodiča). Dôvod: bez opýtania sa
ukladá len to, čo je bezpodmienečne potrebné pre službu, o ktorú rodič požiadal (prihlásenie, nastavenia, pokrok, offline).
Appka nemá vlastné cookies, reklamu ani analytiku tretích strán. Jediné nepotrebné spracúvanie (súhrn o používaní) číta zariadenie až po
zapnutí rodičom.

⚠️ Dve veci na posúdenie právnikom:
- Prihlasovacia knižnica Google sa na telefónoch môže načítať zo serverov Google už pri otvorení appky, aj keď rodič Google nepoužije.
  Dá sa to odložiť až na ťuknutie (úprava prihlásenia, treba skúšať na skutočných telefónoch), alebo to vyrieši natívne prihlásenie v obale.
- Knižnica Firebase si vedie vlastný technický záznam o použití (heartbeat).

Ak niekedy pribudne analytika, reklama alebo cudzí vložený obsah: lišta so súhlasom pred prvým uložením, odmietnutie rovnako ľahké ako súhlas.

`admin.html` (len vlastník) načítava písma z Google Fonts; je verejne dostupný, preto ich radšej pribaliť alebo odkaz odstrániť.

## 3. Elektronický obchod a identifikácia (zák. 22/2004 Z. z.)

| Požiadavka | Stav |
|---|---|
| Ľahko dostupné meno, adresa, e-mail, register, dozorný orgán | ⚠️ stránka O appke a licencie je v appke aj na webe; 👤 doplniť údaje |

Platí najmä, keď appka zarába. Fyzická osoba, ktorá berie platby pravidelne, zvyčajne potrebuje živnosť a priznanie príjmov 👤 (účtovník).

## 4. Ochrana spotrebiteľa (zák. 108/2024 Z. z., Občiansky zákonník)

Dnes: appka je zadarmo a bez nákupov. Podmienky to hovoria. ⚠️ Pravidlá o digitálnom obsahu môžu platiť aj pri bezplatnej službe, ak sa
„platí“ osobnými údajmi nad rámec fungovania služby; preto je súhrn nepovinný a služba od neho nezávisí.

❌ **Pred premium (nič z toho teraz nerobiť):**

- Pred objednávkou jasne: čo sa kupuje, celková cena s daňou, dĺžka a obnovovanie predplatného, ako ho zrušiť, funkčnosť a kompatibilita.
- Tlačidlo, z ktorého je jasná platba („Objednať s povinnosťou platby“); potvrdenie zmluvy e-mailom.
- 14 dní na odstúpenie. Pri digitálnom obsahu zaniká len po **výslovnom súhlase** so začatím pred uplynutím lehoty a **potvrdení**, že tým právo
  zaniká (samostatné zaškrtnutie). Pri službe sa pri odstúpení platí pomerná časť, ak o skoršie začatie požiadal.
- **Funkcia „Odstúpiť od zmluvy“ priamo v online rozhraní** s potvrdením (§ 20a zák. 108/2024, od 19. 6. 2026), ak sa zmluva uzatvára v appke alebo na webe.
- Zrušenie predplatného rovnako ľahké ako objednanie; upozornenie pred obnovením.
- Zodpovednosť za vady digitálneho obsahu a služby, aktualizácie, reklamácie (reklamačný postup).
- Alternatívne riešenie sporov (zák. 391/2015): uviesť subjekt (SOI). Európska platforma ODR skončila v roku 2025, neodkazovať na ňu.
- V iOS ide nákup cez Apple (3.1.1): predajcom a vracaním peňazí sa zaoberá Apple, informačné povinnosti a rodičovská brána ostávajú.
- Pre deti nijaké priame výzvy na kúpu („kúp si“, „popros rodiča“) v obsahu (zakázaná obchodná praktika).

## 5. Akt o digitálnych službách (DSA, nariadenie 2022/2065)

Správy a profily medzi deťmi sú ukladanie obsahu od používateľov (hostingová služba). Súkromné správy nie sú „online platforma“, a
mikropodniky sú navyše z povinností platforiem aj z výročných správ vyňaté. Či sa DSA na bezplatnú nezárobkovú appku vzťahuje, posúdi právnik;
plnenie základných povinností je lacné.

| Povinnosť | Stav |
|---|---|
| Kontaktné miesto pre úrady a používateľov (čl. 11, 12) | ⚠️ v podmienkach a O appke; 👤 doplniť e-mail |
| Podmienky: obmedzenia, moderovanie, filter, zrozumiteľne pre deti (čl. 14) | ✅ podmienky, časti 5 a 7 |
| Oznamovanie protiprávneho obsahu (čl. 16) | ⚠️ e-mailom; lepšie tlačidlo „Nahlásiť“ pri správe |
| Odôvodnenie zásahu rodičovi (čl. 17) | 👤 pri blokovaní poslať e-mail s dôvodom |
| Oznámenie podozrenia z trestného činu (čl. 18) | ✅ v podmienkach, 👤 dodržať |

Dohľad na Slovensku: Rada pre mediálne služby.

## 6. Prístupnosť (EAA, smernica 2019/882, zák. 351/2022 Z. z.)

✅ **Mikropodnik pri službách vyňatý** (§ 2 ods. 3: „Tento zákon sa nevzťahuje na služby poskytované mikropodnikom.“). Mikropodnik: menej ako
10 zamestnancov a obrat alebo bilancia najviac 2 milióny eur. 👤 Overiť, že to platí pre zvolenú formu prevádzkovateľa. Odporúčané aj tak:
popisy tlačidiel, kontrast, veľkosť písma, vypnutie pohybu (časť už je).

## 7. Autorské práva, licencie, značky (zák. 185/2015 Z. z.)

| Vec | Licencia | Stav |
|---|---|---|
| OpenMoji (priečinok `e/`) | CC BY-SA 4.0: autor, licencia, úpravy, rovnaká licencia upravených | ✅ `licencie.html`, `e/LICENCIA.txt`, odkaz v profile Ja |
| Grandstander, Atkinson Hyperlegible Next | SIL OFL 1.1: text licencie spolu s písmom | ✅ `pisma/OFL-*.txt`, `licencie.html` |
| Firebase JavaScript SDK | Apache 2.0 | ✅ `licencie.html` |
| Zvuky (`02a-zvuky-nastroje.js`, `02b-zvuky-hier.js`), pesnička v dedinke | vlastné, skladá ich kód | ✅ |
| Kresby, texty, kvízy | vytvorené pre appku, z veľkej časti s pomocou AI | ⚠️ 👤 pri AI obsahu je autorská ochrana neistá; neprebrať cudzie texty, postavy ani melódie |
| Nahrávky hlasom Microsoft (`zdroj/hlas.js`) | priečinok `a/` v repozitári nie je | 👤 pred pridaním overiť podmienky Azure na šírenie nahrávok |
| Nástroje na vývoj (`node_modules`) | nešíria sa | ✅ |
| Názov „Svetom“, logo, sovička | ochranná známka | 👤 preveriť v databázach ÚPV SR a EUIPO, prípadne prihlásiť |

Pri novom písme, obrázku, zvuku alebo knižnici hneď doplniť `licencie.html`.

## 8. Ďalšie predpisy

| Predpis | Kedy sa týka | Čo robiť |
|---|---|---|
| COPPA (USA, deti do 13 rokov) a podobné mimo EÚ | ak bude appka v obchode aj mimo EÚ | 👤 pri prvom vydaní obmedziť dostupnosť na SK a ČR (prípadne EÚ); inak samostatná právna kontrola |
| Pravidlá Apple (Kids, 4.8, 1.2) | App Store | pozri `zdroj/appstore.md` |
| Akt o kybernetickej odolnosti (nariadenie 2024/2847) | softvér dodávaný v rámci obchodnej činnosti (premium): hlásenie zneužívaných zraniteľností od 11. 9. 2026, ostatné od 11. 12. 2027 | ⚠️ posúdiť pred zarábaním |
| Zodpovednosť za chybné výrobky (smernica 2024/2853, aj softvér) | prevzatie do práva do 9. 12. 2026, hlavne pri obchodnej činnosti | právnik; udržiavať aktualizácie |
| DSA čl. 28, Akt o AI | nie je online platforma, appka nepoužíva AI voči používateľovi | netreba |

## 9. Čo môže vlastník urobiť na zníženie rizika (poradie)

1. Doplniť údaje (časť 0) a dať texty právnikovi.
2. Rozhodnúť formu prevádzkovateľa; pri zarábaní zvážiť spoločnosť (s. r. o.) a poistenie zodpovednosti.
3. Pred verejným vydaním pridať „Nahlásiť“ alebo vypnúť voľné písanie.
4. Overiť, že `statistiky` sú prázdne, zapnúť dvojstupňové overenie a ochranu databázy pred zmazaním.
5. Sledovať kontaktný e-mail a odpovedať do jedného mesiaca (pri oznámeniach o obsahu čo najskôr).

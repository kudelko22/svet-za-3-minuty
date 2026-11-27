# Svetom v Apple App Store: čo treba na vydanie

Stav k 26. 11. 2026. Zatiaľ sa nevydáva, nič sa neinštaluje a žiadne účty sa nezakladajú.
Pravidlá Apple sa menia: pred vydaním ich overiť na developer.apple.com (App Review Guidelines).
Právne texty (`sukromie.html`, `podmienky.html`, `cookies.html`, `licencie.html`) má pred vydaním skontrolovať právnik. Zákony: `pravne-kontrola.md`.

## 1. Čo treba mimo kódu

| Vec | Poznámka |
|---|---|
| Mac s aktuálnym Xcode | iOS appka sa zostaví a odošle len na Macu (vlastný, požičaný alebo cloudový Mac, napr. build služba). |
| Apple Developer Program | 99 USD ročne. Fyzická osoba: v obchode bude vidno jej meno. Firma: treba D-U-N-S číslo, vidno názov firmy. |
| iPhone (ideálne aj iPad) | skúška na skutočnom zariadení, TestFlight |
| Status obchodníka (EÚ, DSA) | v App Store Connect sa vyhlasuje, či je vydavateľ „trader“; ak áno, kontakt bude verejný |
| Názov „Svetom“ | overiť, či je voľný v App Store a či nekoliduje s ochrannou známkou |
| Kontakt a prevádzkovateľ | doplniť `[DOPLŇ …]` v `sukromie.html` a `podmienky.html` |
| Adresa zásad (povinná) | `https://svet-za-3-minuty.web.app/sukromie.html` (funguje po nasadení) |
| Adresa podpory (povinná) | stránka s kontaktom; stačí krátka podpora alebo časť zásad |
| Región databázy | eur3 (EÚ), v zásadách uvedené |
| Zmluva s Google | vo Firebase konzole prijať podmienky spracúvania údajov (Data Processing and Security Terms), ak sa to žiada |

## 2. Zabalenie cez Capacitor (až keď sa rozhodne vydávať)

Postup: `@capacitor/core`, `@capacitor/cli`, `@capacitor/ios`, vlastný priečinok `www` len so súbormi appky (nie `zdroj/`),
`npx cap add ios`, potom Xcode (Bundle ID, podpis, ikony, spúšťacia obrazovka).

Úpravy kódu, bez ktorých appka v obale nepôjde alebo neprejde:

1. **`lokalne` v `kod/30-cloud-ucet.js`:** Capacitor na iOS beží z `capacitor://localhost`, takže dnešná podmienka by appku pripojila
   na emulátor. Treba rozlíšiť natívny beh.
2. **Firebase SDK pribaliť** do appky (teraz sa načíta z `www.gstatic.com`): bez internetu inak nenaštartuje a Apple nechce kód sťahovaný za behu.
3. **Prihlásenie:** okno a presmerovanie Google vo WebView nefungujú. Natívny plugin (napr. `@capacitor-firebase/authentication`),
   `initializeAuth` s `indexedDBLocalPersistence`, potvrdenie pred zmazaním účtu tiež natívne.
4. **Service worker** v obale vypnúť (súbory sú v appke). `sukromie.html` a `podmienky.html` pribaliť.
5. Natívne zdieľanie, vibrácie a otvorenie odkazu (`@capacitor/share`, `haptics`, `browser`); odkazy a zdieľanie nechať za rodičovskou bránou.
6. Overiť na zariadení: slovenský hlas na čítanie, zvuky, pesnička v dedinke, okraje obrazovky, uloženie súboru s údajmi.
7. **Privacy manifest** (`PrivacyInfo.xcprivacy`) pre appku a použité knižnice.
8. Návod „Pridať na plochu“ a oznam o novej adrese v natívnej appke skryť.

**Riziko 4.2 (minimálna funkčnosť):** zabalený web môže Apple odmietnuť, ak pôsobí ako webstránka. Pomáha: funguje bez internetu,
natívne prihlásenie, zdieľanie a vibrácie, žiadne zmienky o prehliadači.

## 3. Kategória Kids a vek

- Appka je pre 5 až 12 rokov. Kategória Kids má pásma do 5, 6 až 8 a 9 až 11 rokov; vyberá sa **jedno** (návrh: 6 až 8).
  Druhá možnosť: nedať ju do Kids, ale do Vzdelávania s vekovým hodnotením. Pravidlá o deťoch a súkromí platia aj tak.
- Vekové hodnotenie (4+, 9+, …) určí dotazník v App Store Connect. Kvôli správam medzi deťmi treba pravdivo uviesť komunikáciu používateľov.
- Do Kids patrí: žiadne odkazy von, nákupy a rušenie bez rodičovskej brány (1.3), žiadne reklamy a analytika tretích strán,
  žiadne osobné údaje ani údaje o zariadení tretím stranám. Raz prijaté pravidlá Kids platia aj pri ďalších verziách.

## 4. Privacy nutrition labels (podľa toho, čo appka naozaj zbiera)

Všetko je **spojené s používateľom** (Linked to You), **nič sa nepoužíva na sledovanie** (No Tracking).

| Kategória Apple | Čo to je u nás | Účel |
|---|---|---|
| Contact Info: Email Address | e-mail rodiča; v nepovinnom súhrne pre prevádzkovateľa | App Functionality, Analytics |
| Contact Info: Name | meno alebo prezývka dieťaťa, meno rodiča (nepovinné), meno z účtu Google | App Functionality |
| User Content: Other User Content | postavička, dedinka, správy medzi priateľmi | App Functionality |
| Identifiers: User ID | identifikátor účtu a profilu, kód priateľa | App Functionality, Analytics |
| Usage Data: Product Interaction | pokrok, témy, hry, dni používania; nepovinný súhrn pre prevádzkovateľa (predvolene vypnutý) | App Functionality, Analytics |

Nezbiera sa: poloha, kontakty, fotky, mikrofón, kamera, platby, nákupy, reklamné údaje, hlásenia o pádoch.
Obrázok z účtu Google si ukladá Firebase Authentication (appka ho neukazuje): v natívnej verzii buď nežiadať, alebo uviesť.
IP adresy a údaje o zariadení v záznamoch Google: pred vyplnením porovnať s aktuálnou stránkou Firebase o označeniach pre Apple.

## 5. Prihlásenie cez Google a Apple (4.8)

Ak iOS appka ponúka Google, musí ponúknuť aj rovnocenné prihlásenie, ktoré zbiera len meno a e-mail, dovolí e-mail skryť
a nesleduje na reklamu. Vlastný e-mail a heslo to nespĺňajú (e-mail sa nedá skryť). Dve cesty:

- **A (odporúčané na prvé vydanie): v iOS verzii Google skryť** a nechať len e-mail a heslo. Najmenej práce. Existujúce účty cez Google
  by si museli nastaviť heslo (cez „Zabudli ste heslo“; overiť na skúšobnom účte).
- **B: pridať Sign in with Apple** popri Google. Treba Developer účet, nastavenie vo Firebase a pri zmazaní účtu aj zrušenie tokenu Apple.

## 6. Ikony, snímky, texty

- Ikona 1024 × 1024 PNG bez priehľadnosti (zdroj `ikony/ikona-512.png` je malý, treba vykresliť nanovo).
- Snímky iPhone 6,9" (1320 × 2868) a ak appka podporuje iPad, aj iPad 13" (2064 × 2752). Bez rámov s cudzími značkami.
- Názov (do 30 znakov), podnázov, popis, kľúčové slová, adresa podpory a zásad, autorské práva.
- Slovenčina ako hlavný jazyk; poznámky pre recenzenta po anglicky.
- **Skúšobný účet pre recenzenta** s dieťaťom, PIN-om v poznámkach (inak neprejde rodičovskou bránou) a popisom Priateľov.
- Šifrovanie (export compliance): len bežné HTTPS, v dotazníku výnimka.

## 7. Čo appka splní a čo nie (k tejto verzii)

| Požiadavka | Stav |
|---|---|
| Zásady ochrany údajov v appke aj na verejnej adrese (5.1.1, 5.1.4) | hotové, treba doplniť kontakt, nasadiť, právnik |
| Súhlas rodiča pri vytvorení účtu | hotové (zaškrtnutie, záznam v databáze; starým účtom sa ukáže raz) |
| Zmazanie účtu priamo v appke (5.1.1 v) | hotové |
| Stiahnutie údajov | hotové (JSON); súhrn pre prevádzkovateľa sa len popíše, kópiu posiela prevádzkovateľ |
| Cookies a licencie | hotové (`cookies.html`, `licencie.html`); lišta so súhlasom netreba |
| Rodičovská brána pred odkazmi von a zdieľaním (1.3) | hotové (PIN rodiča) |
| Rodičovská brána pred nákupmi | nákupy nie sú; pri pridaní volať `Pravne.brana(...)` a použiť nákup cez Apple (3.1.1) |
| Reklamy a analytika tretích strán | nie sú |
| Obsah od používateľov (1.2): filter, nahlásenie, blokovanie, kontakt | **čiastočne:** filter slov, odobratie priateľa, kontakt v podmienkach. **Chýba tlačidlo „Nahlásiť“** a spôsob, ako prevádzkovateľ nahlásenie vybaví. Najjednoduchšie pre Kids: v iOS verzii vypnúť voľné písanie. |
| Prihlásenie popri Google (4.8) | **chýba**, pozri časť 5 |
| Natívny obal, minimálna funkčnosť (4.2) | **chýba**, pozri časť 2 |
| Privacy manifest, nutrition labels, ikony, snímky | **chýba** |
| Overenie, že súhlas dáva naozaj rodič | zaškrtnutie. Právnik nech posúdi, či stačí (GDPR čl. 8 ods. 2: primerané úsilie), napr. potvrdenie e-mailu. |

## 8. Na rozhodnutie

1. E-mail rodiča v nepovinnom súhrne (`statistiky`): bez neho by bol súhrn ľahšie obhájiteľný (minimalizácia, Kids).
2. Voľné písanie medzi deťmi v iOS verzii: ponechať s nahlasovaním, alebo vypnúť.
3. Kategória Kids, alebo Vzdelávanie.
4. Google v iOS: skryť, alebo pridať Apple.

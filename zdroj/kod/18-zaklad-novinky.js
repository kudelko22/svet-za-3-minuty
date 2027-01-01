/* Okno „Čo je nové“: raz po veľkej aktualizácii; nový používateľ ho nedostane.
   Pri prechode na 5.0 (PREMENA_V v 23-premena.js) sa namiesto okna hrá úvodná premena a na jej konci sú novinky s v >= PREMENA_V. */
const NOVINKY = [
  // 5.25.1: čitateľnosť (1. 1. 2027)
  { v: 107, obr: () => ikn('kniha'), n: 'Lepšie sa číta', p: 'Písmená a obrázky lepšie vidno vo dne aj v mesačnom režime.' },
  // 5.25: Cesta mesiaca pre všetkých (28. 12.); o Svetom X sa tu deťom nepíše, ten je za PIN-om v paneli rodiča
  { v: 106, obr: () => ikn('mesiac'), n: 'Nová Cesta mesiaca', p: 'Každý mesiac cestuješ inou krajinou. V januári ťa čaká Ľadové kráľovstvo.' },
  { v: 106, obr: () => ikn('hviezda'), n: 'Úlohy na dnes', p: 'Každý deň máš tri malé úlohy a každý týždeň tri väčšie. Ťukni na úlohu a si pri nej.' },
  { v: 106, obr: () => mudra('radost'), n: 'Príbeh mesiaca', p: 'Na ceste sa postupne otvára príbeh s obrázkami. Má päť kapitol.' },
  // 5.19: Zvieromix v Dedinke, nové kresby a pohyby (26. 12.)
  { v: 105, obr: () => ikn('hviezda'), n: 'Hlavné hry', p: 'Lietajúca sova a Zvieromix sú teraz hore na veľkom obraze. Ťukni a hraj!' },
  { v: 105, obr: () => ikn('dedinka'), n: 'Dedinka ožila', p: 'Krtko sa schováva, hodiny sa točia a z kríka niekto kuká. V každom domčeku sa niečo deje.' },
  { v: 105, obr: () => ikn('hry'), n: 'Zvieromix má maštaľ', p: 'V Dedinke pribudla bláznivá maštaľ. Ťukni na ňu a skladaj zvieratká!' },
  { v: 105, obr: () => mudra('radost'), n: 'Krajší Zvieromix', p: 'Zvieratká, prekážky aj celá krajina sú nakreslené nanovo. Každé zvieratko sa hýbe po svojom: žaba skáče, ježko sa kotúľa a slon dupoce.' },
  // 5.18: hra Zvieromix a nové zvuky (26. 12.)
  { v: 104, obr: () => ikn('hry'), n: 'Nová hra Zvieromix', p: 'Zlož zviera z hlavy, tela a nôh a pošli ho na dráhu. Čo asi dokáže Žaboslon?' },
  { v: 104, obr: () => ikn('zvuk'), n: 'Nové zvuky', p: 'Drevo, struny, voda aj blato. Každá hra teraz znie po svojom.' },
  // 5.17: Dedinka, obrázky tém, postup v účte, voľné písanie (25. 12.)
  { v: 103, obr: () => mudra('radost'), n: 'Dedinka ožila', p: 'Domčeky majú dvorčeky a vlastné dvere, z komínov sa dymí a v noci svietia okná.' },
  { v: 103, obr: () => ikn('hviezda'), n: 'Nové obrázky tém', p: 'Všetky obrázky pri témach sú nakreslené nanovo.' },
  { v: 103, obr: () => ikn('hry'), n: 'Misie a rekordy idú s tebou', p: 'Misie, angličtinu a rekordy z hier nájdeš aj na druhom telefóne či tablete. Vlastné slová priateľom zapína a vypína rodič v paneli rodiča.' },
  // 5.16: Dedinka, Cesta mesiaca, Priatelia a Ja (23. 12.)
  { v: 102, obr: () => mudra('radost'), n: 'Krajšia Dedinka', p: 'Chodníky sú oblé a vedú až k dverám. Domčeky, stromy a ozdoby sú nakreslené nanovo.' },
  { v: 102, obr: () => ikn('mesiac'), n: 'Cesta mesiaca', p: 'Ťukni na „K mesiacu“ a preletíš celú cestu až hore. V noci v Dedinke svietia lampy aj domčeky.' },
  { v: 102, obr: () => ikn('hviezda'), n: 'Ľahšie stavanie', p: 'Vec v Dedinke chytíš prstom a presunieš, kam chceš. Priatelia a karta Ja sú prehľadnejšie.' },
  // 5.15: Dedinka (22. 12.)
  { v: 101, obr: () => mudra('radost'), n: 'Krajšia Dedinka', p: 'Chodníky v Dedinke sú krajšie, stavanie je jednoduchšie a obloha, hory aj mesiac vyzerajú lepšie.' },
  // 5.14: krajšie obrázky a plynulejšie (22. 12.)
  { v: 100, obr: () => mudra('radost'), n: 'Krajšie a plynulejšie', p: 'Obrázky tém sú krajšie, Dedinka a strom sa hýbu plynulejšie, hry sú opravené a Priatelia aj karta Ja majú nový vzhľad.' },
  // 5.13: menej sekania (19. 12.)
  { v: 99, obr: () => ikn('blesk'), n: 'Plynulejšia appka', p: 'Telefón a tablet sa menej namáhajú, preto appka menej seká. Vždy vidno len jednu Múdru. Opravili sme aj chybičky v hrách a veľa obrázkov pri témach.' },
  // 5.12: menej textu a ozdôb (18. 12.)
  { v: 98, obr: () => mudra('radost'), n: 'Pokojnejšia appka', p: 'Menej textov, lúčov a bodiek. Strom sa oslavuje pokojne.' },
  // 5.11.8: menej sekania, nič cez seba (18. 12.)
  { v: 97, obr: () => mudra('radost'), n: 'Menej sekania', p: 'Dedinka sa posúva plynulejšie a na Domove už nič neleží cez seba. Zvieratká občas poskočia.' },
  // 5.11.7: obrázok témy cez celú kartu, Múdra a strom stoja na karte (18. 12.)
  { v: 96, obr: () => mudra('radost'), n: 'Nová karta témy', p: 'Obrázok témy dňa je cez celú kartu a Múdra so stromom stoja na nej.' },
  // 5.11.6: hore bez kresby krajiny (18. 12.)
  { v: 95, obr: () => mudra('ahoj'), n: 'Čistejší vrch', p: 'Hore na Domove už nie je zelený pás. Ostáva Múdra, strom a téma dňa.' },
  // 5.11.5: Domov na tablete na výšku (18. 12.)
  { v: 94, obr: () => mudra('ahoj'), n: 'Domov na tablete', p: 'Na väčšom okne je Domov užší a upratanejší: obrázok témy je menší a celý, všetko má svoje miesto.' },
  // 5.11.4: Domov s väčším vzduchom (17. 12.)
  { v: 93, obr: () => mudra('radost'), n: 'Domov s vzduchom', p: 'Na Domove je viac miesta: menej štítkov na karte a väčšie medzery medzi dlaždicami a lištou.' },
  // 5.11.3: peknejší kopec, menšia Múdra, Domov podľa veľkosti okna (17. 12.)
  { v: 92, obr: () => mudra('ahoj'), n: 'Krajší Domov', p: 'Domov sa prispôsobí každému telefónu aj tabletu, dlaždice sú väčšie na ťukanie.' },
  // 5.11.2: strom na zemi, menší obrázok témy (17. 12.)
  { v: 91, obr: () => mudra('radost'), n: 'Menší obrázok témy', p: 'Strom má pod sebou tieň. Obrázok témy dňa je menší a vidno ho celý.' },
  // 5.11.1: vyváženejší Domov (17. 12.)
  { v: 90, obr: () => mudra('radost'), n: 'Domov vyváženejší', p: 'Kvíz je teraz vedľa témy dňa a dole sú dve dlaždice, Angličtina a Objavuj. Na veľkej obrazovke stojí Múdra s dlaždicami uprostred.' },
  { v: 90, obr: () => bonusSvg('lupa'), n: 'Férovejšie hry', p: 'Lupa v Pexese ukáže len jednu dvojicu a druhú šancu v hre Opakuj po mne dostaneš raz za hru.' },
  // 5.10: veci navyše v hrách (13. 12.)
  { v: 88, obr: () => bonusSvg('raketa'), n: 'Veci v lete', p: 'Lietajúca sovička môže zobrať štít, slimáka, raketu, život navyše a veľkú hviezdu. Hore vidíš, čo práve platí a dokedy.' },
  { v: 88, obr: () => bonusSvg('lupa'), n: 'Prekvapenia v hrách', p: 'Pri hviezdičkách, krtkoch a bublinách chytaj hodiny a ďalšie veci. V Pexese získaš lupu a v hre Opakuj po mne druhú šancu.' },
  // 5.9.4: pokojnejšie otvorenie stromu (13. 12.)
  { v: 87, obr: () => mudra('radost'), n: 'Strom sa otvára krajšie', p: 'Keď otvoríš svoj strom, vyrastie celý zo zeme a potom sa na ňom objavia plody.' },
  // 5.11: Domov na jednu obrazovku (17. 12.)
  { v: 89, obr: () => mudra('ahoj'), n: 'Domov bez posúvania', p: 'Všetko dôležité je na jednej obrazovke: téma dňa, jedno veľké tlačidlo a tri dlaždice Kvíz, Angličtina a Objavuj.' },
  // 5.9.3: vždy len jedna Múdra (11. 12.)
  { v: 86, obr: () => mudra('ahoj'), n: 'Len jedna Múdra', p: 'Pri výbere profilu a pri prihlásení Múdra priletí do nadpisu. Už nikde nie sú dve sovy naraz.' },
  { v: 86, obr: () => mudra('oslava'), n: 'Stromu rastú konáre', p: 'Keď sa učíš, z kmeňa vyrastajú nové konáre, sú dlhšie a potom na nich pribudnú vetvičky a listy.' },
  // 5.9.2: pôvodný strom s krajším rastom, Dedinka s chodníkmi k domčekom, plynulejší chod (10. 12.)
  { v: 85, obr: () => mudra('radost'), n: 'Strom ako predtým', p: 'Vrátil sa tvoj pôvodný strom a rastie krajšie. Keď sa ti podarí nová téma, pekne sa rozrastie.' },
  { v: 85, obr: () => mudra('zvedava'), n: 'Chodníky k domčekom', p: 'V Dedinke vedie chodník ku každým dverám a ku vchodu do hier. Na počítači už Múdra nesedí na konári.' },
  { v: 85, obr: () => mudra('oslava'), n: 'Plynulejšie', p: 'Appka beží plynulejšie. Samy sa hýbu len Múdra a zvieratká v Dedinke.' },
  // 5.9.1: strom na Domove stojí na tráve (10. 12.)
  { v: 84, obr: () => mudra('radost'), n: 'Strom stojí na zemi', p: 'Na veľkej obrazovke strom na Domove rastie z trávnatého kopčeka a bublina Múdrej ho už neprekrýva.' },
  // 5.9: strom múdrosti, živšia Dedinka, opravy (10. 12.)
  { v: 83, obr: () => mudra('oslava'), n: 'Strom rastie', p: 'Tvoj strom múdrosti je krajší a rastie s každou témou. Hrá pri tom zvuk a nájdeš ho aj v okne Môj strom a na Domove.' },
  { v: 83, obr: () => mudra('radost'), n: 'Živšia Dedinka', p: 'Dedinka má lepšie chodníky, zvieratká sa po nich prechádzajú a všetko sa prispôsobí veľkosti obrazovky.' },
  { v: 83, obr: () => mudra('zvedava'), n: 'Menej starostí', p: 'Témy sa samy neotvárajú a Múdra letí pekne aj na veľkých obrazovkách.' },
  // 5.8.3: dedinka na iPhone s iOS 26 bez dvojitého okraja pod hodinami (7. 12.)
  { v: 82, obr: () => mudra('zvedava'), n: 'Dedinka na každom telefóne', p: 'Na novších iPhonoch je obloha dedinky až pod hodinami a tlačidlá hore sú na svojom mieste, nie posunuté.' },
  // 5.8.2: Domov na tablete sa dá posunúť až dole (5. 12.)
  { v: 81, obr: () => mudra('zvedava'), n: 'Domov celý', p: 'Na tablete sa Domov dá posunúť až dole, takže Angličtinu a Objavuj už nezakrýva menu.' },
  // 5.8.1: appka na tablete a počítači (5. 12.)
  { v: 80, obr: () => mudra('radost'), n: 'Väčšie na tablete', p: 'Na tablete a počítači je všetko väčšie: písmo, obrázky aj tlačidlá. Keď tablet otočíš na šírku, Domov, témy, kvízy aj Pas objaviteľa sa rozložia vedľa seba.' },
  // 5.8: živšia Dedinka, hry na celú obrazovku, hodiny, nový obsah v hrách (5. 12.)
  { v: 79, obr: () => mudra('radost'), n: 'Dedinka ožila', p: 'Zvieratká sa prechádzajú a v noci spia. Obloha pri posúvaní ostáva na mieste a Dedinka sa zmestí aj na tablet a počítač.' },
  { v: 79, obr: () => mudra('zvedava'), n: 'Hodiny sa pretáčajú', p: 'V hre Koľko je hodín? sa pri ďalšej otázke ručičky pekne pretočia na nový čas. Ciferník je čitateľný aj v noci.' },
  { v: 79, obr: () => mudra('oslava'), n: 'Viac v hrách', p: 'Nové úrovne v hre Do košíkov, viac slov vo vláčiku, tieňov a obrázkov. Pexeso, Skladačka, Kto sa skryl? a I alebo Y? sú na celú obrazovku.' },
  // 5.7.3: Múdra lieta pod lištou a v Témach sedí pri nadpise (4. 12.)
  { v: 78, obr: () => mudra('zvedava'), n: 'Múdra lieta krajšie', p: 'Múdra už pri lietaní nepreletí cez spodnú lištu. A v Témach sedí pri nadpise, takže hviezdičky vidno.' },
  // 5.7.2: sprievodca sa nezasekne (3. 12.)
  { v: 77, obr: () => mudra('radost'), n: 'Sprievodca sa nezasekne', p: 'Pri stavaní v Dedinke svieti tlačidlo, na ktoré treba ťuknúť. A keď sa niečo nedá nájsť, ukáže sa tlačidlo Ďalej.' },
  // 5.7.1: oprava sprievodcu pre nový účet (3. 12.)
  { v: 76, obr: () => mudra('radost'), n: 'Sprievodca opravený', p: 'Pri novom účte sa sprievodca ukáže hneď, ako rodič nastaví PIN, a dá sa prejsť celý až do konca.' },
  // 5.7: okno stromu, séria, sprievodca na vyskúšanie, nová Múdra pri štarte, vstup v štýle 5.4 (3. 12.)
  { v: 75, obr: () => ikn('strom'), n: 'Nové okno stromu', p: 'Strom múdrosti je len jeden, nad témou dňa. Ťukni naň: okno sa dá celé prerolovať a šípkou sa vrátiš späť.' },
  { v: 75, obr: () => ikn('plamen'), n: 'Kamienky za dni', p: 'Každý deň po sebe pribudne kamienok s darčekom: klíček, kvapka, lístok, kvietok a ďalšie.' },
  { v: 75, obr: () => mudra('oslava'), n: 'Sprievodca na vyskúšanie', p: 'Múdra ti ukáže krídlom, kam ťuknúť, a ty si všetko hneď vyskúšaš. Spustíš ho v karte Ja.' },
  { v: 75, obr: () => ikn('temy'), n: 'Opravené obrázky', p: 'Obrázky tém sú opravené a viaceré nakreslené nanovo, krajšie a s viac detailmi.' },
  { v: 75, obr: () => mudra('ahoj'), n: 'Nové privítanie', p: 'Pri štarte aj pri prihlásení ťa víta nová Múdra.' },
  // 5.3: krajšia dedinka, nočná Cesta mesiaca, nová truhlička, bezpečnosť (28. 11.)
  // 5.6: let Múdrej, lepšie hry, appka ako natívna (2. 12.)
  { v: 74, obr: () => mudra('radost', { krid: true }), n: 'Múdra krajšie lieta', p: 'Múdra sa odrazí, zamáva krídlami a jemne si sadne. Má nové zvuky a krajšie bidlo. Konfety sú preč, ostali len jemné hviezdičky.' },
  { v: 74, obr: () => ikn('hry'), n: 'Lepšie hry', p: 'Hry majú menej textu, sú väčšie a plynulejšie. Keď odomkneš nový level, môžeš ho hneď spustiť tlačidlom Ďalší level.' },
  { v: 74, obr: () => ikn('domov'), n: 'Ako pravá appka', p: 'Stránka sa na telefóne už nepribližuje ani neodskakuje, a na Androide ťa tlačidlo Späť vráti o krok.' },
  // 5.5: dedinka cez celú obrazovku a nová úvodná obrazovka (2. 12.)
  { v: 73, obr: () => dedinkaKresby.svg('domov', { popis: '' }), n: 'Dedinka na celú obrazovku', p: 'Dedinka je väčšia a vidno z nej viac. Stavia sa ťuknutím a Múdra ti ukáže, koľko máš hviezd.' },
  { v: 73, obr: () => mudra('ahoj'), n: 'Nové privítanie', p: 'Pri štarte ťa víta Múdra na nápise Svetom a potom priletí na Domov.' },
  // 5.4: dizajn od dizajnérov (28. 11.)
  { v: 72, obr: () => mudra('radost'), n: 'Múdra letí s tebou', p: 'Sovička Múdra je v celej appke len jedna. Preletí s tebou na každú obrazovku a na Domove má svoj domček.' },
  { v: 72, obr: () => ikn('domov'), n: 'Nový vzhľad', p: 'Nové písmo, jemnejšie farby a nová lišta dole. Domov je prehľadnejší a pod stromčekom hore sa schováva strom múdrosti.' },
  { v: 72, obr: () => ikn('temy'), n: 'Témy v oblastiach', p: 'Témy sú v štyroch oblastiach, ktoré sa dajú rozbaliť. Každá ukáže, koľko tém už poznáš.' },
  { v: 71, obr: () => dedinkaKresby.svg('chalupka', { popis: '' }), n: 'Farebnejšia dedinka', p: 'Každý domček má iné farby. Na kopci pribudli kvitnúce polia a na lúke viac kvietkov.' },
  { v: 71, obr: () => ikn('plus'), n: 'Ľahšie stavanie', p: 'Vyber vec a potiahni ju do dedinky. Hneď vidíš, koľko hviezd ti ostane. Dedinka sa zmestí na každý telefón.' },
  { v: 71, obr: () => ikn('hviezda'), n: 'Cesta mesiaca v noci', p: 'Cesta vedie zdola cez hviezdnu oblohu až k žiariacemu mesiacu.' },
  { v: 71, obr: () => DedCesta.truhlaSvg('zlato'), n: 'Nová truhlička', p: 'Truhličku otvoríš ťuknutím. Veci z nej vyskočia jedna po druhej a letia do batohu.' },
  // 5.2: súkromie, bezpečnosť, opravy dedinky (26. 11.)
  { v: 70, obr: () => ikn('zamok'), n: 'Súkromie a bezpečnosť', p: 'Pribudli zásady ochrany súkromia a podmienky. Rodič v nastaveniach stiahne všetky údaje alebo zmaže celý účet.' },
  { v: 70, obr: () => dedinkaKresby.svg('chalupka', { popis: '' }), n: 'Opravená dedinka', p: 'Dedinka sa lepšie zmestí na obrazovku, truhličky a šuflík fungujú správne a hviezdy za hru sa vždy zarátajú.' },
  // 5.1: Dedinka (20. 11.); prvé štyri ukáže aj koniec úvodu do dedinky (29-uvod-dedinka.js)
  { v: 69, obr: () => dedinkaKresby.svg('domov', { popis: '' }), n: 'Moja dedinka', p: 'Tvoja vlastná krajina. V strede rastie strom múdrosti.' },
  { v: 69, obr: () => ikn('hry'), n: 'Každá budova je hra', p: 'Ťukni na budovu a hraj. Pribudlo šesť nových hier: košíky, slabiky, hodiny a ďalšie.' },
  { v: 69, obr: () => dedinkaKresby.svg('chalupka', { popis: '' }), n: 'Stavaj a farbi', p: 'Za hviezdy si kúp domčeky, stromy a zvieratká.' },
  { v: 69, obr: () => DedCesta.truhlaSvg('drevo'), n: 'Cesta mesiaca', p: 'Každá hviezda je krok. Na ceste čakajú truhličky.' },
  { v: 69, obr: () => ikn('strom'), n: 'Môj strom', p: 'Týždeň a strom múdrosti sú v jednom okne. Ťukni na stromček hore.' },
  { v: 69, obr: () => ikn('bublina'), n: 'Obrázky a angličtina', p: 'Každá odpoveď v kvíze má obrázok. Angličtina má viac slov a viet.' },
  { v: 69, obr: () => ikn('zamok'), n: 'Pre rodiča', p: 'Účet rodiča s PIN-om je povinný. PIN chráni aj prepínanie medzi deťmi.' },
  // 5.0.1: milšia Múdra (16. 11.)
  { v: 68, obr: () => mudra('ahoj'), n: 'Milšia Múdra', p: 'Múdra má nové, lesklé oči a mäkšiu tvár. Keď večer zaspí, zavrie oči a sladko spí.' },
  // Verzia 5.0 Svetom: tieto vety ukáže koniec úvodnej premeny (v = PREMENA_V)
  { v: 67, obr: () => logoGlobus(), n: 'Appka sa volá Svetom', p: 'Každý deň objav kúsok sveta. Celá appka vyzerá ako papierový atlas a má nové písmo, ktoré sa ľahšie číta.' },
  { v: 67, obr: () => mudra('radost'), n: 'Múdra ožila', p: 'Dýcha, žmurká, obzerá sa, teší sa s tebou a večer zaspí. Skús na ňu ťuknúť.' },
  { v: 67, obr: () => ikn('kompas'), n: 'Domov je krajina', p: 'Cesta každý deň vedie inam: k sopke, do hôr, k hradu, ku hvezdárni alebo k domčeku. Strom múdrosti rastie pri ceste, ťukni naň.' },
  { v: 67, obr: () => ikn('zalozka'), n: 'Téma ako kniha, kvíz ako javisko', p: 'Po správnej odpovedi vyjde slnko a Múdra sa teší s tebou. Za odpovede zbieraš hviezdy.' },
  { v: 67, obr: () => ikn('odznak'), n: 'Pas objaviteľa', p: 'Odznaky sú pečiatky v Pase objaviteľa. Čerstvú pečiatku ťukni a vyzdvihni si 2 hviezdičky. Karta Ja je preukaz s fotkou postavičky.' },
  { v: 67, obr: () => ikn('hry'), n: 'Hry sú ihrisko', p: 'Každá hra má nový obrázok, karta Ďalšia hra ukáže, koľko chýba, a Múdra sa s tebou počas hry teší.' },
  { v: 67, obr: () => ikn('priatelia'), n: 'Priatelia', p: 'Tváre priateľov hore, správy v bublinách a rebríček so stupňami víťazov.' },
  { v: 67, obr: () => ikn('zvuk'), n: 'Nové zvuky', p: 'Jemné zvuky ako drevo a zvončeky. Šuchot strany, odtrhnutie lístka a pečiatka znejú naozaj.' },
  { v: 67, obr: () => ikn('kluc'), n: 'Pre rodiča', p: 'Účet sa zakladá na jednej ceste v troch krokoch. Panel rodiča je pokojnejší a nastavenia majú prepínače.' },
  { v: 67, obr: () => ikn('check'), n: 'Opravy', p: 'Dlhé meno sa už nepreplietá, misia si po splnení drží názov, zmena okruhu nemení minulé týždne a odznakov môže byť viac ako 100.' },
  { v: 66, obr: () => IK.mozog, n: 'Verzia 4.8.2: opravy', p: 'Okruh týždňa sa dá znova zmeniť aj z okna so stromom. V niektorých nových témach chýbal obrázok pri odpovedi, často práve pri správnej. Teraz majú všetky odpovede jednej otázky obrázok, alebo všetky písmená A, B, C.' },
  { v: 65, obr: () => stromSvg({ stupen: 2, plody: 4, kos: 0, novy: -1 }), n: 'Verzia 4.8.1: oslava série a ožitie stromu', p: 'Keď dohráš tému dňa, číslo série sa prevalí a zväčší, zažiari plameň a zaznie fanfára. Ak strom zvädol, vietor ho rozkýve, listy sa zatočia a strom múdrosti zasa ožije.' },
  { v: 64, obr: () => IK.mesiac, n: 'Verzia 4.8: Mesačný režim', p: 'V profile Ja v karte Mesačný režim prepneš appku na nočnú oblohu s mesiacom a hviezdičkami. Môžeš si vybrať Svetlý, Mesačný alebo Podľa telefónu. Večer je to príjemnejšie pre oči.' },
  { v: 63, obr: () => IK_KAT.cas, n: 'Verzia 4.7: veľa nového obsahu', p: 'Pribudlo 69 nových tém, vyše sto misií dňa, 24 kvízových sád a stovky anglických slovíčok a viet. Séria a strom sa po dohraní témy dňa pekne rozžiaria, k hre Čo je iné? pribudli krajšie obrázky a na Domove je strom v lište.' },
  { v: 62, obr: () => stromSvg({ stupen: 2, plody: 4, kos: 0, novy: -1 }), n: 'Verzia 4.6: živšia séria a strom', p: 'Keď dohráš tému dňa a séria sa predĺži, číslo sa rozžiari a poskočí, strom zažiari a sovička zaskáče. Ak séria začína znova od jednotky, oslava je pokojnejšia, bez veľkého ohňostroja.' },
  { v: 61, obr: () => OBR_HRY.ine, n: 'Verzia 4.5.1: krajšie obrázky v hre Čo je iné?', p: 'Prekreslili sme sandál (teraz je to žabka), loptu, nôž, skrutkovač, jedľu, tuleňa, orla, husle a gitaru, aby sa dali ľahko rozoznať.' },
  { v: 60, obr: () => OBR_HRY.ine, n: 'Verzia 4.5: nová hra Čo je iné?', p: 'Na obrázku sú štyri veci. Tri patria k sebe a jedna je iná, napríklad pes, kôň, mačka a jablko. Ťukni na tú, ktorá nepatrí k ostatným. Po odpovedi sa dozvieš prečo. Hra má ľahšie sady pre menších a ťažšie pre starších.' },
  { v: 59, obr: () => stromSvg({ stupen: 2, plody: 3, kos: 0, novy: -1 }), n: 'Verzia 4.4: viditeľnejší strom', p: 'Strom múdrosti vyrastie na konci dnešnej témy dňa, ešte predtým ako ťa čaká misia. Stromček hore je teraz väčší polkruh s počtom dní série (1, 2, 3 a ďalej), keď strom schne, zožltne. Raz za deň ti Domov jemne pripomenie sériu alebo lekciu (zavrieš ju krížikom). Pri ťuknutí na strom sa okno týždňa zavrie.' },
  { v: 58, obr: () => IK_KAT.cas, n: 'Verzia 4.3: vynechané dni na precvičenie', p: 'Vynechaný deň si môžeš zahrať dodatočne. Ťukni v Týždni na minulý deň a otvorí sa jeho téma, v Prehľade týždňa aj jeho angličtina. Je to len na precvičenie: bez hviezdičiek, série a stromu múdrosti. Takýto deň ostáva vynechaný, ale tému si zopakuješ.' },
  { v: 57, obr: () => OBR_HRY.krtko, n: 'Verzia 4.2: kratší Domov a nová hra', p: 'Týždeň je schovaný v stromčeku hore: ťukni naň a rozvinie sa. Tmavý stromček znamená, že dnešná téma čaká, farebný, že je hotovo. Po téme je obrazovka kratšia, ostatné je zbalené. Nová hra Ťukaj krtkov nahradila Čo bude ďalej?.' },
  { v: 56, obr: () => OBR_HRY.pocitaj, n: 'Verzia 4.1: nové hry a prehľad týždňa', p: 'Päť nových hier: Ktorý je iný?, Nájdi tieň, Zoraď čísla, Čo bude ďalej? a Poskladaj slovo. Na karte Tento týždeň je tlačidlo Prehľad týždňa s dňami, súčtami a históriou. Dlhé mená sa už nepretekajú. Rodič môže v paneli zapnúť alebo vypnúť vibrácie.' },
  { v: 55, obr: () => IK_KAT.anglictina, n: 'Verzia 4.0.1: opravy', p: 'Karta Tento týždeň je na Domove znova úplne hore. Počas angličtiny nič nezavadzia hore ani dole a po dohraní je okno prehľadnejšie. Opravené sú aj drobné chyby v textoch.' },
  { v: 55, obr: () => owl('cheer'), n: 'Nový sprievodca', p: 'Sovička ukáže aj Tému dňa, týždeň s okruhom, kvízik z angličtiny, strom múdrosti, hry a priateľov. Krátku prehliadku noviniek si môžeš pustiť hneď, celého sprievodcu nájdeš v karte Ja.' },
  { v: 54, obr: () => IK.duha, n: 'Verzia 4.0: okruh týždňa', p: 'Téma dňa je zasa Téma dňa. Vyber si okruh týždňa alebo nechaj Zmiešaný, pozri si témy predošlých dní a nájdeš všetko na prehľadnejšom Domove s kartou Objavuj.' },
  { v: 53, obr: () => IK.mozog, n: 'Bez blikania', p: 'Appka je plynulejšia: bez blikania pri odpovediach, prechodoch, správach a načítaní.' },
  { v: 52, obr: () => IK.ziarovka, n: 'Opravy a bezpečnejšia appka', p: 'Rodičovský panel sa po odchode sám zamkne, voľné písanie je len keď ho zapne rodič a nevhodné slová sa zachytia. Účty a ukladanie sú spoľahlivejšie, hry a angličtina plynulejšie. Opravené sú aj drobnosti vo vzhľade.' },
  { v: 51, obr: () => IK.duha, n: 'Jednofarebné pozadie', p: 'V profile Ja v karte Pozadie si vyber Animované, Jednofarebné s ôsmimi jemnými farbami alebo Jemný vzor bez pohybu. Jednofarebné a vzor šetria telefón.' },
  { v: 50, obr: () => IK.ziarovka, n: 'Nápoveda hore', p: 'Keď odpovieš zle, hláška Skús inú možnosť sa ukáže hneď nad odpoveďami, netreba rolovať.' },
  { v: 49, obr: () => IK_KAT.anglictina, n: 'Ďalej bez rolovania', p: 'V angličtine ostane tlačidlo Ďalej po odpovedi stále na obrazovke, netreba rolovať dolu.' },
  { v: 48, obr: () => IK.ohen, n: 'Najprv téma, potom misia', p: 'Na Domove je téma dňa číslo 1 a zvýraznená. Misia je číslo 2 a odomkne sa, keď prebereš tému.' },
  { v: 47, obr: () => IK.mozog, n: 'Bez blikania', p: 'Misie a kvízy sa po odpovedi už neprekresľujú. Okno Čo je nové sa ukáže až po úvodnej obrazovke so sovičkou.' },
  { v: 46, obr: () => IK.duha, n: 'Plynulé pozadie', p: 'Pozadie sa pri výbere mení plynulo a obrazovka už neblikne.' },
  { v: 45, obr: () => IK.duha, n: 'Vlastné pozadie', p: 'V profile Ja si môžeš vybrať farbu pozadia appky: Nebo, Ružová, Lúka, Slnko, Fialová alebo More.' },
  { v: 44, obr: () => IK.ohen, n: 'Tvoj týždeň hore', p: 'Karta Tento týždeň so stromom múdrosti je teraz na Domove úplne hore.' },
  { v: 43, obr: () => IK_KAT.anglictina, n: 'Angličtina bez blikania', p: 'Kvíz v angličtine sa po odpovedi už neprekresľuje, všetko ide plynulo.' },
  { v: 43, obr: () => IK.rodina, n: 'Priateľov zapína rodič', p: 'Priateľov zapína a vypína len rodič, v paneli za PIN-om. Dieťa tu už nič neprepína.' },
  { v: 42, obr: () => IK.kniha, n: 'Prehľadnejší Domov', p: 'Hore je téma dňa a pod ňou angličtina. Kvízy sú menšie, oblasti tém sú v jednom riadku, ktorý sa dá posúvať.' },
  { v: 41, obr: () => IK_KAT.anglictina, n: 'Viac angličtiny a misií', p: 'Pribudlo 51 misií, 191 slovíčok a 61 viet. Angličtina má výraznejšiu kartu a kvízy sa rozklikávajú po skupinách.' },
  { v: 41, obr: () => IK.rodina, n: 'Čistejší profil', p: 'Karta Ja je prehľadnejšia. Hlas a rodičovské veci tu už nie sú, nájde ich rodič v paneli za PIN-om.' },
  { v: 40, obr: () => IK.rodina, n: 'Pozvánka na účet rodiča', p: 'Ak ešte nemáte účet rodiča, appka vám ho raz ponúkne. Dá sa to odložiť na neskôr.' },
  { v: 39, obr: () => IK.rodina, n: 'Update 3.5: účet rodiča', p: 'Rodič má vlastný účet s PIN-om. Za PIN je panel s kartami detí, prehľadmi a nastaveniami. Deti majú v profile len to, čo potrebujú.' },
  { v: 38, obr: () => IK.bublina, n: 'Správy bez prekrývania', p: 'Dlhšie správy sa v bublinách správne zalomia a bubliny sa už neprekrývajú.' },
  { v: 37, obr: () => IK.bublina, n: 'Písanie priateľom pre všetkých', p: 'Keď máš priateľa, môžeš mu písať aj vlastné slová, nič sa nezapína. Bubliny v správach sa už neprekrývajú.' },
  { v: 36, obr: () => IK_KAT.anglictina, n: 'Angličtina na každý deň', p: 'Angličtina má nové miesto na Domove. Každý deň nový krátky kvízik so slovíčkami a vetami, s vysvetlením odpovedí. Pôvodné anglické lekcie nájdeš tam tiež.' },
  { v: 36, obr: () => OBR_HRY.pocitaj, n: 'Nová hra Koľko ich je?', p: 'Ľahká hra pre malých: spočítaj 1 až 5 obrázkov a ťukni na číslo. Bez časovača. Bubliny s počtami sú v ťažšej úrovni.' },
  { v: 36, obr: () => svg(byId('raketa')), siroky: true, n: '24 nových tém a ďalšie misie', p: 'Ku každej kategórii pribudla nová téma s obrázkom a kvízom. V téme dňa je 75 misií, takže sa dlho neopakujú.' },
  { v: 36, obr: () => stromSvg({ stupen: 3, plody: 0, kos: 0, novy: -1, hn: 2 }), n: 'Strom vädne, keď sa nehrá', p: 'Keď dieťa vynechá niekoľko dní, strom pomaly vädne a najdrahšie hry si oddychujú. Po prvej téme strom ožije a nič sa nestratí. Rodič to môže vypnúť v prehľade.' },
  { v: 36, obr: () => IK.bublina, n: 'Voľné písanie v správach', p: 'Rodič môže priateľom zapnúť písanie vlastných slov. Bubliny v rozhovoroch sú teraz tesnejšie pri sebe.' },
  { v: 36, obr: () => ik('lupa'), n: 'Nová misia v téme dňa', p: 'Každý deň jedna krátka misia: záhada, rozhodovanie, dve pravdy a lož, príčiny a následky alebo výzva vonku. Nájdeš ju na Domove. Za splnenie sú body a odznaky.' },
  { v: 35, obr: () => stromSvg({ stupen: 4, plody: 6, kos: 0, novy: -1 }), n: 'Strom múdrosti rastie s vami', p: 'Strom má 6 stupňov, od semienka až po zlatý strom múdrosti. Ťuknite na kartu Tento týždeň a uvidíte, ako vyzerá. Oslava je teraz ešte veľkolepejšia.' },
  { v: 34, obr: () => owl('cheer'), n: 'Sprievodca pre nových rodičov', p: 'Nový účet rodiča dostane celú prehliadku: ako funguje účet a profil dieťaťa, téma dňa, body, kvízy, hry, priatelia aj nastavenia.' },
  { v: 33, obr: () => postavicka({ vlasy: 'kucery', farbaVlasov: '#B5713C', koza: '#F6C9A0', oci: 'velke', usta: 'smiech', okuliare: 'ziadne', tricko: '#4C7DFF', vzor: 'planeta', doplnok: 'roh', zvieratko: 'panda', kuzlo: 'srdcia', pozadie: '#FFE1E8' }, true),
    n: '8 nových vecí pre postavičku', p: 'Jednorožcový roh, kuchárska čiapka, čiapka na oslavu, karnevalová maska, sovička a planéta na tričko, panda a lietajúce srdiečka.' },
  { v: 33, obr: () => OBR_HRY.sova, n: 'Lietajúca sova ešte plynulejšia', p: 'Kopce, ceruzky aj tráva sa kreslia len raz a počas hry sa zastaví pohyblivé pozadie, takže telefón má oveľa menej práce.' },
  { v: 32, obr: () => IK.srdce, n: 'Životy vo všetkých kvízoch', p: 'Rýchly kvíz má 2 srdiečka, ťažký kvíz a výzva 3. Po každom kvíze je prestávka: rýchly 5 minút, ťažký 15 minút, výzva 30 minút.' },
  { v: 32, obr: () => IK.kocka, n: 'Najviac bodov za tému dňa', p: 'Za inú tému ako tému dňa sa dá získať najviac 10 bodov.' },
  { v: 31, obr: () => owl('oops'), n: 'Všetko zle? Nevadí!', p: 'Keď v téme nevyjde ani jedna odpoveď, strom múdrosti nenarastie. Stačí skúsiť otázky ešte raz.' },
  { v: 31, obr: () => plPlocha(), n: 'Appka na ploche ako naozajstná', p: 'Kreslený návod ukáže, ako si appku pridať na plochu iPhonu, iPadu, Macu aj Androidu. Pri spustení vás privíta Sovička.' },
  { v: 30, obr: () => owl('cheer'), n: 'Sovička ťa prevedie appkou', p: 'Nový sprievodca ukáže, čo kde je, a všetko si vyskúšaš ťuknutím. Spustíš ho kedykoľvek v karte Ja.' },
  { v: 29, obr: () => IK.srdce, n: 'Pochváľ sa témou a daj srdiečko', p: 'Po téme ju pošli priateľom, oni ju skúsia tiež. Dvojité ťuknutie na správu dá srdiečko a uvidíš, či je správa Videná.' },
  { v: 28, obr: () => IK.bublina, n: 'Správy ako v chate', p: 'V Priateľoch sú hneď rozhovory. Ťukni na kamaráta a nálepky posielaš jedným ťuknutím.' },
  { v: 27, obr: () => IK.rodina, n: 'Verzia 2.0: Priatelia', p: 'Pridaj si kamaráta kódom, posielajte si nálepky a súťažte v týždennom rebríčku. Rodič ich zapne v karte Priatelia.' },
  { v: 26, obr: () => IKS(SKUPINY.map((g, i) => `<rect x="${5 + (i % 2) * 21}" y="${5 + Math.floor(i / 2) * 21}" width="17" height="17" rx="5" fill="${g.c}"/>`).join('')), n: 'Témy v 4 oblastiach', p: 'Príroda a vesmír, Ľudia a život, Svet a dejiny, Veda a technika. Vnútri sú menšie kategórie.' },
  { v: 25, obr: () => svg(byId('farma')), siroky: true, n: 'Obrázky tém nakreslené nanovo', p: '79 tém má nové kreslené obrázky: zvieratká, autá, jedlo aj predmety s očkami a pohybom.' },
  { v: 24, obr: () => IK.ohen, n: 'Veľká oslava série', p: 'Prvá téma alebo kvíz dňa: vyrastie strom múdrosti a pribudne na ňom plod.' },
  { v: 22, obr: () => OBR_HRY.sova, n: 'Nová hra Lietajúca sova', p: 'Ťukaj a sovička letí pomedzi ceruzky. Odomkne sa za 300 bodov.' },
  { v: 23, obr: () => IK.iskra, n: 'Kreslené obrázky namiesto emoji', p: 'Ikony, odznaky aj odpovede v kvízoch vyzerajú na každom telefóne rovnako.' },
];
const Novinky = {
  // verzia sa zapíše až keď sa okno naozaj ukáže, takže ho dieťa nestratí, ak appku zavrie skôr
  skontroluj() {
    if (this.bolo || this.caka || st.faza !== 'appka' || !st.dietaId || st.flow || st.hra || st.auto || Sprievodca.el) return;
    // skúška premeny: adresa s ?premena (celá) alebo ?premena=tichy (len koniec); nič sa nezapisuje
    // 5.1: skúška úvodu do dedinky ?uvod51 (celý) alebo ?uvod51=tichy (len koniec); tiež sa nič nezapisuje
    const skuskaP = typeof Premena !== 'undefined' ? Premena.skuska() : '';
    const U = typeof Uvod51 !== 'undefined' ? Uvod51 : null, skuskaU = U && !skuskaP ? U.skuska() : '', skuska = skuskaP || skuskaU;
    if (typeof Aktualizacia !== 'undefined' && Aktualizacia.skuska()) { this.bolo = true; setTimeout(() => { Uvod.skry(); Aktualizacia.spusti(Math.max(...Object.keys(AKTUALIZACIE).map(Number))); }, 800); return; } // skúška ?aktualizacia, nič sa nezapisuje
    const videl = S.get('videl-verziu', 0);
    // zápis verzie; vo verzii 5.1 aj značka, že úvod do dedinky už netreba (aj pre nového používateľa a pri obyčajnom okne)
    const zapis = () => { S.set('videl-verziu', VERZIA_APPKY); if (U) U.zapis(); };
    if (!skuska && videl >= VERZIA_APPKY) { this.bolo = true; return; }
    // nový používateľ (bez uloženej verzie a bez pokroku) novinky ani premenu nedostane: starú appku nepoznal
    const odkedy = videl || (st.done.length || st.body ? 21 : VERZIA_APPKY);
    const z = NOVINKY.filter(n => n.v > odkedy && n.v <= VERZIA_APPKY);
    // úvod 5.1: raz na zariadenie vo verzii 5.1 pre toho, kto poznal staršiu verziu; má prednosť pred premenou 5.0
    const uvod = !!skuskaU || (!skuska && !!U && U.caka(odkedy));
    const zU = uvod ? NOVINKY.filter(n => n.v === UVOD51_OD) : []; // len vety 5.1 (novšie by vytlačili dedinku)
    // premena 5.0: kto naposledy videl verziu pred 5.0 (alebo skúška); na konci len novinky 5.0. Vo verzii 5.1 sa už nehrá.
    const premena = !uvod && (!!skuska || (typeof PREMENA_V !== 'undefined' && VERZIA_APPKY >= PREMENA_V && odkedy < PREMENA_V && !(U && U.plati())));
    const z5 = premena ? NOVINKY.filter(n => n.v >= PREMENA_V) : [];
    if (!z.length && !premena && !uvod) { zapis(); this.bolo = true; return; }
    this.caka = true;
    // okno sa ukáže až keď úplne zmizne úvodná obrazovka so sovičkou (najneskôr po 6 s ju zavrie samo)
    const t0 = Date.now();
    const skus = () => {
      const u = document.getElementById('uvod');
      if (u && u.isConnected && Date.now() - t0 < 6000) { if (Date.now() - t0 > 4500) Uvod.skry(); setTimeout(skus, 120); return; }
      setTimeout(() => {
        this.caka = false;
        if (this.bolo || document.querySelector('.novinky, .pm, .ud')) return;
        if (st.flow || st.hra || st.auto || Sprievodca.el || st.faza !== 'appka') return; // medzitým začala téma, hra či sprievodca: nabudúce
        if (uvod && Uvod51.spusti(zU, { tichy: skuskaU === 'tichy' })) { this.bolo = true; if (!skuska) zapis(); return; }
        if (premena && Premena.spusti(z5, { tichy: skuska === 'tichy' })) { this.bolo = true; if (!skuska) zapis(); return; }
        // úvod či premena zlyhali alebo neboli: obyčajné okno noviniek
        // 5.7: verzia so záznamom v AKTUALIZACIE dostane animáciu aktualizácie namiesto okna (18b-aktualizacia.js)
        if (z.some(n => n.v === VERZIA_APPKY) && typeof Aktualizacia !== 'undefined' && Aktualizacia.spusti()) { this.bolo = true; if (!skuska) zapis(); return; }
        try { const zz = z.length ? z : z5.length ? z5 : zU; if (zz.length) this.ukaz(zz); this.bolo = true; if (!skuska) zapis(); } catch (e) { console.error('Čo je nové:', e); }
      }, 350);
    };
    setTimeout(skus, 300);
  },
  ukaz(z) {
    const el = document.createElement('div');
    // 5.0: rovnaké okno v štýle papierového atlasu (.nov-50 v 58-premena.css)
    el.className = 'novinky nov-50'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Čo je nové');
    el.innerHTML = `<div class="nov-karta listok"><div class="nov-hlava">${mudra('radost')}<div><small>Verzia ${VERZIA_NAZOV}</small><h2>Čo je nové?</h2></div></div>
      <div class="nov-zoznam">${z.map((n, i) => `<div class="nov-polozka" style="--i:${i}"><span class="nov-obr${n.siroky ? ' siroky' : ''}">${n.obr()}</span><div><b>${n.n}</b><small>${n.p}</small></div></div>`).join('')}</div>
      <div class="perf"></div>
      <div class="nov-dole">${z.some(n => n.v >= 55 && n.v < 67 || n.v === 75) ? '<button class="btn wide dve" data-novinky-tour>Ukáž mi novinky</button>' : ''}
      <button class="btn wide" data-novinky-ok>Dobre, ideme</button></div></div>`;
    document.body.appendChild(el);
    Zvuk.play('cink'); setTimeout(() => FX.burst(innerWidth / 2, innerHeight * .25, 24, ['star', 'dot']), 300);
    const b = el.querySelector('[data-novinky-ok]');
    if (b) b.addEventListener('click', e => { e.stopPropagation(); Zvuk.play('tap'); el.classList.add('pryc'); setTimeout(() => el.remove(), 300); });
    const t = el.querySelector('[data-novinky-tour]');
    if (t) t.addEventListener('click', e => { e.stopPropagation(); Zvuk.play('tap'); el.classList.add('pryc'); setTimeout(() => el.remove(), 300); setTimeout(() => Sprievodca.start(SPR_NOVE, { zavriet: 'Celého sprievodcu nájdeš v karte Ja.' }), 450); });
  },
};
// Okno „Vytvor si účet rodiča“ (3.5.1): pre účty bez rodiča, raz za spustenie appky, nikdy počas hry či kvízu; „Neskôr“ ho odloží na 3 dni
const RodicVyzva = {
  bolo: false, caka: false,
  volno() { return st.faza === 'appka' && st.dietaId && !st.flow && !st.hra && !st.auto && !Sprievodca.el && !Novinky.caka && !document.querySelector('.novinky, .oslava, .pm, .ud'); },
  skontroluj() {
    const C = window.Cloud;
    if (this.bolo || this.caka || !C || !C.rodic || !C.rodic.nacitane || C.rodic.profil) return; // 5.1: účet rodiča je povinný, okno sa nedá odložiť
    this.caka = true;
    const skus = n => setTimeout(() => {
      const C2 = window.Cloud;
      if (this.bolo || !C2 || !C2.rodic || C2.rodic.profil) { this.caka = false; return; }
      if (this.volno()) { this.caka = false; this.ukaz(); } else if (n < 40) skus(n + 1); else this.caka = false;
    }, 1500);
    skus(0);
  },
  ukaz() {
    this.bolo = true;
    const el = document.createElement('div');
    el.className = 'novinky rodic-okno'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Vytvor si účet rodiča');
    el.innerHTML = `<div class="nov-karta"><div class="nov-hlava">${owl('hi')}<div><small>Zavolaj rodiča</small><h2>Vytvorte účet rodiča</h2></div></div>
      <p class="muted" style="margin:6px 4px 14px">Vyberte si PIN zo 4 číslic. Za ním je prehľad detí a nastavenia. PIN chráni aj prepínanie medzi deťmi. Deťom sa nič nezmení.</p>
      <button class="btn wide cta" data-rv="ano">Vytvoriť účet rodiča</button></div>`;
    document.body.appendChild(el);
    Zvuk.play('pop');
    const zavri = () => { el.classList.add('pryc'); setTimeout(() => el.remove(), 300); };
    el.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('[data-rv]'); if (!b) return;
      Zvuk.play('tap'); zavri();
      if (b.dataset.rv === 'ano') { Rodic.cakaDieta = st.dietaId; Rodic.chod('rodicTvorba'); }
    });
  },
};

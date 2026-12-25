# Zvuky appky (od 5.18)

Jeden rukopis: drevo, papier, kalimba, struna, píšťalka, voda a hlina. Všetko v C dur (päťtónová stupnica C D E G A), aby zvuky ladili cez seba
aj s hudbou Dedinky. Skladajú sa priamo v appke (Web Audio), bez nahrávok, teda bez cudzej licencie.

## Kde čo je
- `zdroj/kod/02a-zvuky-nastroje.js`: dielňa (nástroje `mar`, `kal`, `drevo`, `str`, `pis`, `kvapka`, `sklo`, `papier`, `listie`, `hlina`, `buch`, `ton`) a spoločné zvuky.
- `zdroj/kod/02b-zvuky-hier.js`: sady hier a `ZVUK_SADY` (hra → sada).
- `zdroj/kod/02-zaklad-zvuk-hlas-efekty.js`: prehrávanie, hlas Múdrej (nemeniť), odomknutie na iPhone.

## Ako sa volajú
- `Zvuk.play('ok')` alebo `Zvuk.hraj('ok')`: zvuk podľa mena. Neznáme meno nič nespraví.
- `Zvuk.hra('ok')`: zvuk práve otvorenej hry (v Pexese `pexeso-ok`). Úlohy: `tuk`, `ok`, `zle`, `kolo` (nepovinné), `vyhra`. Druhé číslo je stupeň pri stúpajúcich zvukoch.
- `Zvuk.sada(id)`: pri otvorení hry nachystá jej zvuky dopredu.

## Pravidlá
- Hlasitosť sa nenastavuje ručne: recept má úroveň (`sum`, `tuk`, `bezny`, `sprava`, `oslava`) a dielňa ho vyrovná podľa toho, čo zahrá malý reproduktor (nad 500 Hz).
- Obmeny (`v`) a drobný posun výšky (`lad`) sú proti únave; `drobny` sa v tlačenici vynechá; `zaklad` je náhrada na iPhone v režime súborov.
- Nová hra: recepty `<sada>-ok`, `-zle`, `-vyhra` a aspoň jeden vlastný, riadok v `ZVUK_SADY`. Stráži to `zdroj/test.js` (časť 5.18 zvuky).
- Nesprávna odpoveď je jemná a vtipná, nikdy nie bzučiak. Zvuky `sova-*`, `hoot`, `mudra` a `krid` sa nemenia.

## Celá appka
Drevo, papier, kalimba.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Ťuk na tlačidlo | `tap` | `tap` |
| Malé áno, nový plod | `pop` | `pop` |
| Ďalšia strana, prechod | `whoosh` | `whoosh` |
| Začiatok témy, kvízu a hry | `start` | `start` |
| Správna odpoveď | `ok` | `ok` |
| Nesprávna odpoveď | `bad` | `bad` |
| Body | `coin` | `coin` |
| Hviezda | `star` | `star` |
| Fanfára na konci témy | `win` | `win` |
| Posledné sekundy, tikanie | `tick` | `tick` |
| Prepnutie karty | `karta` | `karta` |
| Odomknutie, prevzatá odmena | `cink` | `cink` |
| Ťuknutie na zamknuté | `zamok` | `zamok` |
| Okno sa otvorí | `okno` | `okno` |
| Okno sa zavrie | `zavri` | `zavri` |
| Hopsnutie | `boing` | `boing` |
| Srdiečko | `heart` | `heart` |
| Mäkký náraz | `bum` | `bum` |
| Pečiatka | `dopad1` | `dopad1` |
| Druhá pečiatka | `dopad2` | `dopad2` |
| Odtrhnutý lístok | `listok` | `listok` |
| Strom rastie | `rast` | `rast` |
| Séria dní | `seria` | `seria` |
| Iskrička | `iskra` | `iskra` |
| Malá oslava | `oslava-mala` | `oslava-mala` |
| Stredná oslava | `oslava-stredna` | `oslava-stredna` |
| Veľká oslava | `oslava-velka` | `oslava-velka` |
| Húknutie Múdrej | `hoot` | `hoot` |

## Pexeso
Hrubé kartičky na stole.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Otočenie karty | `pexeso-tuk` | `tap` |
| Dvojica | `pexeso-ok` | `ok` |
| Karty sa otočia späť | `pexeso-zle` | ticho |
| Lupa | `pexeso-lupa` | `star` |
| Výhra | `pexeso-vyhra` | `win` |

## Koľko ich je?
Drevené počítadlo.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nové kolo | `pocitaj-kolo` | ticho |
| Správne | `pocitaj-ok` | `ok` |
| Nesprávne | `pocitaj-zle` | `bad` |
| Výhra | `pocitaj-vyhra` | `win` |

## Ktorý je iný?
Tri rovnaké kocky a jedna iná.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nové kolo | `iny-kolo` | ticho |
| Správne | `iny-ok` | `ok` |
| Nesprávne | `iny-zle` | `bad` |
| Výhra | `iny-vyhra` | `win` |

## Hádaj tému
Zvedavá píšťalka.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nový obrázok | `hadaj-kolo` | ticho |
| Správne | `hadaj-ok` | `ok` |
| Nesprávne | `hadaj-zle` | `bad` |
| Výhra | `hadaj-vyhra` | `win` |

## Nájdi tieň
Zamat a jemné sklo.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nové kolo | `tien-kolo` | ticho |
| Správne | `tien-ok` | `ok` |
| Nesprávne | `tien-zle` | `bad` |
| Výhra | `tien-vyhra` | `win` |

## Lietajúca sova
Perie, vietor a ceruzky.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Mávnutie | `let-tuk` | `krid` |
| Prelet pomedzi ceruzky | `let-bod` | `pop` |
| Hviezda | `let-ok` | `coin` |
| Bonus | `let-bonus` | `star` |
| Štít ochránil | `let-stit` | `whoosh` |
| Náraz | `let-zle` | `bad` |
| Koniec letu | `let-koniec` | `bum` |
| Výhra | `let-vyhra` | `win` |

## Chytaj hviezdičky
Sklenené hviezdy do košíka.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Hviezda | `hviezdy-ok` | `coin` |
| Veľká hviezda | `hviezdy-velka` | `star` |
| Búrka | `hviezdy-zle` | `bad` |
| Štít | `hviezdy-stit` | `whoosh` |
| Výhra | `hviezdy-vyhra` | `win` |

## Zoraď čísla
Xylofón ako schody.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Ďalšie číslo | `poradie-tuk` | `pop` |
| Celý rad správne | `poradie-ok` | `ok` |
| Nesprávne | `poradie-zle` | `bad` |
| Výhra | `poradie-vyhra` | `win` |

## Ťukaj krtkov
Hlina, kladivko a píp krtka.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Krtko vykukne | `krtko-vykuk` | ticho |
| Zásah | `krtko-ok` | `coin` |
| Zlatý krtko | `krtko-zlaty` | `star` |
| Prázdna diera | `krtko-zle` | `tap` |
| Výhra | `krtko-vyhra` | `win` |

## Čo je iné?
Zásuvka s kartičkami.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nové kolo | `ine-kolo` | ticho |
| Správne | `ine-ok` | `ok` |
| Nesprávne | `ine-zle` | `bad` |
| Výhra | `ine-vyhra` | `win` |

## Opakuj po mne
Každá farba z iného materiálu.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Červená | `ton0` | `ton0` |
| Žltá | `ton1` | `ton1` |
| Tretia farba | `ton2` | `ton2` |
| Štvrtá farba | `ton3` | `ton3` |
| Rada sedí | `opakuj-ok` | ticho |
| Druhá šanca | `opakuj-sanca` | `heart` |
| Nesprávna farba | `opakuj-zle` | `bad` |
| Výhra | `opakuj-vyhra` | `win` |

## Bubliny s počtami
Voda a mydlové bubliny.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nový príklad | `bubliny-kolo` | ticho |
| Správna praskne | `bubliny-ok` | `pop` + `coin` |
| Nesprávna | `bubliny-zle` | `bad` |
| Štít | `bubliny-stit` | `bad` |
| Výhra | `bubliny-vyhra` | `win` |

## Poskladaj slovo
Drevené kocky s písmenami.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Písmeno | `slovo-tuk` | `pop` |
| Slovo hotové | `slovo-ok` | `ok` |
| Nesprávne písmeno | `slovo-zle` | `bad` |
| Výhra | `slovo-vyhra` | `win` |

## Skladačka
Dielik zapadne.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Zdvihnutie dielika | `skladacka-tuk` | `tap` |
| Položenie späť | `skladacka-poloz` | `pop` |
| Výmena, ešte nesedí | `skladacka-zle` | `whoosh` |
| Dielik zapadol | `skladacka-ok` | `ok` |
| Výhra | `skladacka-vyhra` | `win` |

## Do košíkov
Prútený košík.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nová vec | `kosiky-kolo` | ticho |
| Správny košík | `kosiky-ok` | `ok` |
| Nesprávny | `kosiky-zle` | `bad` |
| Výhra | `kosiky-vyhra` | `win` |

## Kto sa skryl?
Šuchot kríka a pípnutie.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Našiel som jedného | `skryte-tuk` | `pop` |
| Všetci nájdení | `skryte-ok` | `ok` |
| Tu nikto nie je | `skryte-zle` | `bad` |
| Výhra | `skryte-vyhra` | `win` |

## Slabikový vláčik
Vagóniky a píšťala.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Slabika do vagónika | `slabiky-tuk` | `pop` |
| Vláčik odchádza | `slabiky-ok` | `ok` + `whoosh` |
| Nesprávna slabika | `slabiky-zle` | `bad` |
| Výhra | `slabiky-vyhra` | `win` |

## I alebo Y?
Krieda a tabuľa.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Nové slovo | `ypsilon-kolo` | ticho |
| Správne | `ypsilon-ok` | `ok` |
| Nesprávne | `ypsilon-zle` | `bad` |
| Výhra | `ypsilon-vyhra` | `win` |

## Cestička
Krôčiky v tráve a dvere domčeka.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Šípka do plánu | `cesticka-tuk` | `tap` |
| Krok | `cesticka-krok` | `pop` |
| Zmazať krok | `cesticka-zmaz` | `whoosh` |
| Choď! | `cesticka-chod` | `start` |
| Hviezdička | `cesticka-hviezda` | `coin` |
| Doma | `cesticka-ok` | `ok` |
| Náraz | `cesticka-zle` | `bad` |
| Výhra | `cesticka-vyhra` | `win` |

## Koľko je hodín?
Kolieska a jemný gong.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Ručičky sa točia | `hodiny-kolo` | `pop` |
| Správne | `hodiny-ok` | `ok` |
| Nesprávne | `hodiny-zle` | `bad` |
| Výhra | `hodiny-vyhra` | `win` |

## Zvieromix (nová hra)
Sada pre hru z druhej session.

| Kde znie | Zvuk | V 5.17 |
|---|---|---|
| Časť zapadne | `zm-cvak` | ticho |
| Zviera ožije | `zm-ozije` | ticho |
| Krok | `zm-krok` | ticho |
| Skok | `zm-skok` | ticho |
| Plávanie | `zm-plav` | ticho |
| Kotúľanie | `zm-kotul` | ticho |
| Striekanie | `zm-strek` | ticho |
| Žuchnutie do blata | `zm-blato` | ticho |
| Zvládnutá prekážka | `zm-prekazka` | ticho |
| Cieľ | `zm-ciel` | ticho |
| Objavené zviera v albume | `zm-album` | ticho |

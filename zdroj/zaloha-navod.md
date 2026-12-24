# Týždenná záloha cloudových dát

Raz za týždeň spustíš `zdroj\zaloha.cmd`, dvakrát napíšeš heslo a na počítači pribudne jeden zašifrovaný súbor.
Skript z databázy **len číta**. Nič v nej nezmení a nič neposiela inam.

## 1. Príprava (len raz, asi 10 minút)

Vyrobíš si kľúč, ktorý vie údaje iba čítať. Dokumentácia Google pri týchto krokoch platobnú kartu nespomína, na tomto projekte to však ešte nikto neskúšal.
Keby konzola kartu pýtala, skonči, nič nevypĺňaj a povedz to v session.

1. Otvor https://console.cloud.google.com/iam-admin/serviceaccounts?project=svet-za-3-minuty a prihlás sa účtom, ktorému patrí Firebase.
   Hore musí byť vybraný projekt **svet-za-3-minuty**. Ak konzola ponúkne zapnúť „IAM API“, zapni ho.
2. Klikni **Create service account** (Vytvoriť servisný účet). Názov: `zaloha-citanie`. Potom **Create and continue**.
3. Pridaj **presne dve roly** (do hľadania napíš časť názvu):
   - **Cloud Datastore Viewer** (`roles/datastore.viewer`): čítanie databázy,
   - **Firebase Authentication Viewer** (`roles/firebaseauth.viewer`): čítanie zoznamu účtov bez hesiel.

   Žiadnu rolu so slovom Owner, Editor, Admin ani User. Potom **Continue** a **Done**.
4. Klikni na nový účet, karta **Keys**, **Add key**, **Create new key**, **JSON**, **Create**. Prehliadač stiahne súbor `svet-za-3-minuty-….json`. To je kľúč.
5. Vytvor priečinok `C:\Users\<tvoje meno>\Svetom-kluc` a súbor doň **presuň**. V Stiahnutých súboroch nesmie ostať ani kópia.
6. Pred prvým spustením počkaj aspoň minútu, nový kľúč nezačne platiť hneď.

**Kľúč je ako kľúč od domu.** Kto ho má, prečíta údaje všetkých rodín a heslo zálohy na to nepotrebuje.
Neposielaj ho mailom ani v chate, nedávaj ho do priečinka appky, na OneDrive, na GitHub ani sem do rozhovoru.
Nepoužívaj kľúč z Firebase konzoly (Service accounts, „Generate new private key“): ten vie všetko aj zmazať a skript ho odmietne.

Stratil sa kľúč alebo ho videl niekto iný? Na tej istej karte **Keys** ho hneď zmaž (**Delete**) a vyrob nový.

## 2. Prvé spustenie

1. Dvojklik na `zdroj\zaloha.cmd`.
2. Skript sa spýta, kde je kľúč. Pretiahni súbor s kľúčom myšou do okna a stlač Enter. Nabudúce si cestu pamätá.
3. Vymysli heslo zálohy, aspoň 12 znakov. Dobré sú štyri náhodné slová. Pri písaní nič nevidno.
   Zapíš si ho na papier alebo do správcu hesiel. **Nie** do súboru vedľa zálohy.
4. Počkaj na vetu **ZÁLOHA JE ÚPLNÁ**. Až vtedy je záloha dobrá.

Súbory sú v `C:\Users\<tvoje meno>\Svetom-zalohy` a volajú sa `svetom-zaloha_svet-za-3-minuty_dátum_čas.svz`. Nepremenúvaj ich.
Iný priečinok: v príkazovom riadku `zdroj\zaloha.cmd --do "D:\Moje zálohy"`. Skript si ho zapamätá.

## 3. Každý týždeň

1. Dvojklik na `zdroj\zaloha.cmd`, najlepšie ráno pred 9:00. O 9:00 sa totiž obnovuje denná kvóta čítaní a zvyšok starej by aj tak prepadol.
2. To isté heslo ako minule, dvakrát. Keď napíšeš iné, skript ťa upozorní.
3. Pozri vetu **ZÁLOHA JE ÚPLNÁ** a či počty zhruba sedia s minulým týždňom.
4. Raz za mesiac skopíruj najnovší súbor na USB kľúč. Keď sa pokazí počítač, záloha v ňom nepomôže. Staré súbory z USB maž tiež.

Skript nechá 8 posledných úplných záloh a staršie zmaže. Keď je dokumentov menej než polovica toho, čo v najväčšej odloženej zálohe, nezmaže nič a upozorní ťa. Ak je úbytok v poriadku, staré veľké zálohy zmaž ručne.

**Keď sa zjaví ZÁLOHA NIE JE ÚPLNÁ**, nič sa neuložilo a staré zálohy ostali. Pod tým je napísaný dôvod. Väčšinou stačí skúsiť to znova.

| Dôvod | Čo s tým |
|---|---|
| Spojenie so serverom vypadlo | skontroluj internet, spusti znova |
| Denná kvóta čítaní je minutá | obnoví sa o 9:00 ráno, potom to skús znova |
| Server prístup odmietol | chýba niektorá z dvoch rolí (časť 1, bod 3); po pridaní počkaj pár minút |
| Kľúč neplatí | nový kľúč: počkaj pár minút; inak je zmazaný alebo má počítač zlý čas |
| Záloha by minula priveľa čítaní | appka a záloha majú spoločných 50 000 čítaní denne; skript preto pri 25 000 zastane a povie, čo ďalej |

## 4. Skúška obnovy (po prvej zálohe a potom raz za pár mesiacov)

Príkazový riadok otvoríš tak, že v Prieskumníkovi otvoríš priečinok appky, do riadka s adresou hore napíšeš `cmd` a stlačíš Enter.

**Rýchla kontrola**, či sa súbor dá otvoriť, nič nikam nenahrá: v príkazovom riadku napíš `zdroj\obnova.cmd --len-kontrola`. Vezme najnovšiu zálohu a spýta sa heslo.

**Celá skúška:**
1. V príkazovom riadku spusti `zdroj\spusti.cmd emulator` a počkaj na „All emulators ready“.
2. Dvojklik na `zdroj\obnova.cmd` (alebo naň pretiahni konkrétny súbor `.svz`) a napíš heslo.
3. Má sa zjaviť **OBNOVA SEDÍ**. Skript všetko prečítal späť a porovnal so zálohou.
4. Emulátor hneď zastav (Ctrl+C). Boli v ňom skutočné údaje rodín, zastavením zmiznú.

Obnova zapisuje len do emulátora na tomto počítači. Do ostrej databázy zapisovať nevie, ani keby si chcel.

## 5. Zabudnuté heslo

Zálohu s ním už nikto neotvorí, ani Google, ani autor skriptu. Sprav hneď novú zálohu s novým heslom a staré súbory zmaž.
Údaje v appke sa tým nestratia, heslo zálohy s ňou nesúvisí. Skôr než to vzdáš, skús Caps Lock a slovenskú aj anglickú klávesnicu (prehodené y a z).

## 6. Kam súbory nedávať

- **Kľúč:** nikam okrem svojho priečinka na tvojom počítači.
- **Záloha:** nie do priečinka appky (išla by na web alebo na GitHub, skript to odmietne), nie do mailu a chatu. USB kľúč doma je v poriadku.
- **Heslo:** nie na ten istý USB kľúč ako záloha.

## 7. Čo v zálohe je a čo nie

**Je v nej** celá databáza so všetkými typmi údajov (deti, pokrok, dedinka, priatelia, správy, nastavenia) z jedného okamihu a zoznam účtov rodičov:
číslo účtu, e-mail, meno, prihlásenie cez Google, či je účet zablokovaný.

**Nie sú v nej:**
- **Heslá rodičov.** Na ich čítanie by kľúč potreboval právo všetko meniť. Keby sa niekedy stratili aj účty, rodičia s heslom by si dali „Zabudnuté heslo“, prihlásenie cez Google by fungovalo.
- Pravidlá databázy a nastavenia Firebase. Pravidlá sú v repozitári, nastavenia v konzole.
- Čas vytvorenia a zmeny dokumentu sa síce uloží, ale obnoviť ho nejde, nastavuje ho server.
- Údaje, ktoré sú len v telefóne dieťaťa.

Heslá sa dajú doplniť príkazom `firebase auth:export ucty.json` a parametrami z konzoly (Authentication, Users, tri bodky, „Password hash parameters“).
Súbor `ucty.json` **nie je zašifrovaný**, preto to nerob bežne, len keby sa účty sťahovali do iného projektu. Návod: https://firebase.google.com/docs/cli/auth

## 8. Keď rodič zmaže účet

Z databázy zmiznú údaje hneď, v starších zálohách ešte ostanú, kým ich nevytlačia nové (8 týždňov, ak zálohuješ každý týždeň).
- Zálohy staršie než 60 dní zmaž, aj na USB kľúči. Skript ťa na ne upozorní pri každom spustení. Keď prestaneš zálohovať, musíš ich zmazať sám.
- Keby sa niekedy obnovovala ostrá databáza, treba **znova zmazať** všetky účty zmazané od dňa zálohy.

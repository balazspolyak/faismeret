window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push(
  /* =========================================================================
     5. FELADATSOR – Dugványozás és a gyökeresedés élettana
     ========================================================================= */
  {
    id: "set-5",
    number: 5,
    badge: "5. feladatsor",
    title: "Dugványozás és a gyökeresedés élettana",
    subtitle: "Fás- és hajtásdugványozás, auxinok (IES, IVS, NES), gyökérképződés szakaszai, melegtalp és közegek",
    sources: ["3. óra", "Tételek 16–20"],
    questions: [
      {
        id: "s5q1",
        type: "order",
        prompt: "Állítsa helyes élettani sorrendbe a járulékos gyökérképződés szakaszait (fent az első lépés):",
        options: [
          ["Primordium kialakulása", "Sejtek dedifferenciálódása, osztódása", "Gyökérkezdemény kialakulása", "Megnyúlás és növekedés"],
          ["Sejtek dedifferenciálódása, osztódása", "Gyökérkezdemény kialakulása", "Primordium kialakulása", "Megnyúlás és növekedés"],
          ["Gyökérkezdemény kialakulása", "Sejtek dedifferenciálódása, osztódása", "Megnyúlás és növekedés", "Primordium kialakulása"]
        ],
        correct: [1],
        explanation: "A gyökérképződés 4 szakasza: 1. Sejtek dedifferenciálódása és osztódása, 2. Gyökérkezdemény kialakulása (auxin-érzékeny, majd auxin-inaktív szakasz), 3. Primordium kialakulása, 4. Megnyúlás és növekedés."
      },
      {
        id: "s5q2",
        type: "single",
        prompt: "Mikor hat serkentően a külsőleg (exogén módon) adott auxin a dugvány gyökérkezdemény-képződésére?",
        options: [
          "Az első 3–5 napban (auxin-érzékeny szakasz), utána viszont hátráltathatja a folyamatot",
          "Csak a 14. nap után, amikor a gyökerek már megnyúlnak",
          "Folyamatosan, növekvő koncentrációban 6 héten keresztül",
          "Az auxin egyáltalán nem befolyásolja a gyökeresedést"
        ],
        correct: [0],
        explanation: "Az első 3–5 nap az auxin-érzékeny szakasz; az 5. naptól az auxin-inaktív szakasz következik, amikor a magas auxin-szint már gátolja a gyökeresedést, ezért a csökkenő koncentráció előnyös."
      },
      {
        id: "s5q3",
        type: "single",
        prompt: "Melyik hormonpár-párosítás pontos a gyökeresedést serkentő szerek közül?",
        options: [
          "IES = mesterséges, NES = természetes hormon",
          "IES = természetes (fényérzékeny) indol-ecetsav; IVS = indol-vajsav (leggyakoribb); NES = naftil-ecetsav (fenyőfélékhez)",
          "IVS = kizárólag gibberellin-származék",
          "NES = citokinin, amely gátolja a fenyők gyökeresedését"
        ],
        correct: [1],
        explanation: "Az IES természetes, erősen fényérzékeny auxin; az IVS (indol-vajsav) és a NES (naftil-ecetsav, amelyet főleg fenyők kedvelnek) mesterséges heteroauxinok."
      },
      {
        id: "s5q4",
        type: "single",
        prompt: "Miért kell az alkoholos hormonoldatba (5–10 másodpercre) mártott hajtásdugvány alját ezt követően kb. 1 percre tiszta vízbe mártani?",
        options: [
          "Hogy a hormon teljesen lemosódjon róla",
          "Mert a hajtásdugvány levelei felszívnák az alkoholt, ami szövetroncsolást okozna (fás dugványnál ez nem gond)",
          "Hogy a dugvány lebegjen a vízen",
          "A gombaölő szer aktiválása érdekében"
        ],
        correct: [1],
        explanation: "A leveles hajtásdugvány párologtatása miatt felszívja az alkoholos oldatot, ami roncsolja a szöveteket; a rövid vizes öblítés enyhíti az alkohol károsító hatását."
      },
      {
        id: "s5q5",
        type: "single",
        prompt: "Mi a szerepe a talkumpornak a gyökeresedést serkentő hormonoknál?",
        options: [
          "Tápanyagforrásként nitrogént biztosít a dugványnak",
          "Vivőanyag, amely stabilizálja és 1–2 évig eltarthatóvá teszi a hormonkészítményt",
          "Savanyítja a dugványozási közeget",
          "Párolgásgátló réteget képez a leveleken"
        ],
        correct: [1],
        explanation: "A talkumpor vivőanyagként szolgál a gyökeresedést serkentő hormonokhoz (pl. 0,2–0,4% IVS), amellyel a szer sokkal hosszabb ideig (1–2 évig) eltartható."
      },
      {
        id: "s5q6",
        type: "single",
        prompt: "Hogyan hat a túlzott nitrogénellátottság (alacsony CH/N arány) a dugványok gyökeresedésére?",
        options: [
          "Erősen fokozza a gyökérkezdemények kialakulását",
          "Csökkenti a gyökérkezdemények kialakulását (ezért a K–P ellátás fokozása előnyös)",
          "Semmilyen hatása nincs a gyökeresedésre",
          "Csak a fenyőfélékre hat pozitívan"
        ],
        correct: [1],
        explanation: "A magas szénhidrát/nitrogén (CH/N) arány kedvez a gyökeresedésnek; a túlzott nitrogén rontja a gyökérkezdemények kialakulását. A CH/N arány a hajtás alapjától a csúcs felé csökken."
      },
      {
        id: "s5q7",
        type: "multi",
        prompt: "Mely két mikroelem játszik kiemelt élettani szerepet a dugványok gyökeresedésében a tananyag szerint?",
        hint: "Két jó válasz lehetséges",
        options: ["Cink (Zn)", "Bór (B)", "Ólom (Pb)", "Alumínium (Al)", "Nátrium (Na)"],
        correct: [0, 1],
        explanation: "A cink hiánya rontja a gyökeresedő képességet, a bór pedig a szénhidrát-anyagcserében, cukortranszportban, enzimaktiválásban és nukleinsav-képzésben játszik kulcsszerepet."
      },
      {
        id: "s5q8",
        type: "single",
        prompt: "Mikor a legjobb a nehezen gyökeresedő fás dugványok szedési időszaka?",
        options: [
          "Június közepén, teljes lombállapotban",
          "Közvetlenül a lombhullást követően (amikor a hajtáscsúcs körüli fiatal levelek még részben megvannak, a többi már lehullott), fagymentes időben",
          "Erős, -10 °C-os téli fagyban",
          "Virágzás közben, májusban"
        ],
        correct: [1],
        explanation: "A fás dugványok legjobb szedési ideje közvetlenül lombhullás után (valamint egy rövid ablak tavasszal kihajtás előtt, amikor mobilizálódnak a cukrok, de még nem hajtott ki), mindig fagymentes időben."
      },
      {
        id: "s5q9",
        type: "single",
        prompt: "Melyik állítás NEM igaz a fás dugványok melegtalp-kezelésére?",
        options: [
          "A gyökérkezdemények kialakulásához (kalluszosodásig, primordiumig) 12–21 °C körüli magasabb talphőmérsékletet biztosít",
          "Főleg a nehezen gyökeresedő fajoknál alkalmazzák",
          "Minél tovább tartjuk melegtalpon (akár hosszú, megnyúlt gyökerek megjelenéséig), annál könnyebben tárolható és ültethető",
          "Közben a rügyeket alacsonyabb hőmérsékleten nyugalomban tartják"
        ],
        correct: [2],
        explanation: "A melegtalp-kezelést csak kalluszosodásig / primordium-képződésig végezzük; ha túl sokáig marad melegtalpon, megindul a gyökeresedés, ami megnehezíti a tárolást és ültetéskor letörnek a gyökerek."
      },
      {
        id: "s5q10",
        type: "single",
        prompt: "Milyen talajhőmérsékletnél végezzük tavasszal a fás dugványok szabadföldi dugaszolását (iskolázását)?",
        options: [
          "0–2 °C",
          "10–12 °C",
          "25–28 °C",
          "5 °C alatt"
        ],
        correct: [1],
        explanation: "Tavaszi szabadföldi dugványozásnál megvárjuk, amíg a talaj 10–12 °C-ra felmelegszik (a dugványokat addig hűtőben +1–3 °C-on vagy vermelőben tároljuk)."
      },
      {
        id: "s5q11",
        type: "single",
        prompt: "Melyik napszakban célszerű szedni a hajtásdugványnak való hajtásokat?",
        options: [
          "Délután, a legnagyobb melegben",
          "Kora hajnalban, amikor a legnagyobb a sejtek turgora (víztartalma)",
          "Délben, hogy kissé hervadtak legyenek",
          "Éjszakai fagyok után"
        ],
        correct: [1],
        explanation: "A vízhiányos hajtásdugványok rosszul gyökeresednek, ezért kora hajnalban, maximális turgorral szedjük őket. (Ezzel szemben a fás dugványokat dugványozás előtt kis mértékben érdemes szikkasztani, hogy több hormonoldatot vegyenek fel.)"
      },
      {
        id: "s5q12",
        type: "single",
        prompt: "Melyik hajtásállapot az ideális a hajtásdugvány szedéséhez?",
        options: [
          "Teljesen lágyszárú, hajlításra összecsukló hajtás",
          "Pattanva törik (magas víztartalmú), az alja pedig már enyhén fásodott",
          "Kétéves, teljesen megfásodott, lombtalan vessző",
          "Csak virágrügyekkel borított termőnyárs"
        ],
        correct: [1],
        explanation: "Az ideális hajtásdugvány-alapanyag pattanva törik (sok benne a víz), az alapi része pedig már elkezdte a fásodást."
      },
      {
        id: "s5q13",
        type: "multi",
        prompt: "Mely időpont-növénycsoport párosítások helyesek a hajtásdugványok (leveles dugványok) szedésénél?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Lomblevelűek: május vége",
          "Fenyőfélék: december közepe",
          "Lomblevelűek: január közepe",
          "Örökzöldek: február eleje",
          "Fenyőfélék: augusztus eleje"
        ],
        correct: [0, 1],
        explanation: "Dugványszedés ideje: május vége (lomblevelűek) – július közepe (örökzöldek) – december közepe (fenyők)."
      },
      {
        id: "s5q14",
        type: "single",
        prompt: "Hol ejtjük általában a hajtásdugvány alsó metszlapját, és melyik nemzetség képez kivételt?",
        options: [
          "A nódusz alatt; kivétel az internódiumban gyökeresedő Clematis",
          "Mindig a két nódusz közepén; kivétel a Salix",
          "Közvetlenül a csúcsrügy felett; kivétel a Thuja",
          "A levélnyélen keresztül; kivétel a Prunus"
        ],
        correct: [0],
        explanation: "A hajtásdugvány alsó metszlapját általában közvetlenül a nódusz alatt ejtjük, kivéve az internódiumban gyökeresedő fajokat (pl. Clematis)."
      },
      {
        id: "s5q15",
        type: "single",
        prompt: "Miért NEM vált be a párolgásgátló anyagok (pl. Folicot, Vitamol) használata hajtásdugványozásnál?",
        options: [
          "Mert feloldják a műanyag fóliát",
          "Mert befülledt alattuk a levél",
          "Mert túlzottan felgyorsították a gyökeresedést",
          "Mert kiszárították a tőzegközeget"
        ],
        correct: [1],
        explanation: "A párolgásgátló bevonatok alatt befülledtek a hajtásdugványok levelei, így a gyakorlatban nem váltak be; helyettük ködpermetezést és árnyékolást alkalmazunk."
      },
      {
        id: "s5q16",
        type: "single",
        prompt: "Milyen különbség van a homok és a tőzeg közeg között a hajtásdugványok gyökérzetére gyakorolt hatásban?",
        options: [
          "A homokban sűrű bojtos, a tőzegben merev, törékeny gyökérzet fejlődik",
          "A homok olcsó, de merevebb, törékenyebb gyökérzetet ad; a tőzeg drágább, de sűrűn elágazódó, bojtos gyökérzetet eredményez",
          "Egyik sem használható perlit nélkül",
          "A tőzeg fertőző, a homok nem tart vizet"
        ],
        correct: [1],
        explanation: "A homok olcsó, de merevebb, törékenyebb gyökérzetet ad; a rostos tőzeg drágább, viszont sűrűn elágazódó, bojtos gyökérzetet eredményez (gyakran keverik őket perlittel)."
      },
      {
        id: "s5q17",
        type: "single",
        prompt: "Melyik a kakukktojás a gyakorlatban anatómiailag helyesen vagy hibásan használt elnevezések szempontjából?",
        options: [
          "Fás dugvány (helyes elnevezés fás növényeknél)",
          "Hajtásdugvány (helyes elnevezés fás növényeknél)",
          "Örökzöld dugvány (többéves, fásodott leveles szárrész)",
          "Félfás dugvány (anatómiailag hibás, mert minden hajtásdugvány különböző mértékben fásodott)"
        ],
        correct: [3],
        explanation: "A tananyag kiemeli, hogy fás növényeknél a 'zölddugvány' (lágyszárúakra való) és a 'félfás dugvány' anatómiailag hibás elnevezések."
      },
      {
        id: "s5q18",
        type: "single",
        prompt: "Milyen hatása van az anyanövények etiolálásának (fényelvonásos fóliatakarás) a dugványok gyökeresedésére?",
        options: [
          "Csökkenti az auxin-érzékenységet és megvastagítja a szklerenchima gyűrűt",
          "Növeli a szár auxin-érzékenységét és kedvezően módosítja az anatómiai szerkezetet",
          "Megakadályozza a kalluszképződést",
          "Csak a virágzást gyorsítja fel"
        ],
        correct: [1],
        explanation: "Az etiolálás kedvezően befolyásolja a szár anatómiai szerkezetét és növeli a szár auxin-érzékenységét, így nehezen gyökeresedő fajoknál is javítja az eredményt."
      },
      {
        id: "s5q19",
        type: "single",
        prompt: "Mely két fás dugványtípus látható az alábbi rajzon?",
        diagram: "szakitott_kalapacsos",
        options: [
          "Sima dugvány és gyökérdugvány",
          "Szakított (talpas) és kalapácsos fás dugvány",
          "Hajtásdugvány és levéldugvány",
          "Angolnyelves és táskás dugvány"
        ],
        correct: [1],
        explanation: "Az ábra a nehezen gyökeresedő fajoknál alkalmazott szakított (talpas) és kalapácsos fás dugványokat mutatja, amelyek alapi részén idősebb fás szövetrész is marad."
      },
      {
        id: "s5q20",
        type: "single",
        prompt: "Mit ábrázol a következő technológiai rajz?",
        diagram: "hajtasdugvany",
        options: [
          "Fás dugvány téli tárolását",
          "Hajtásdugvány előkészítését (alsó levelek eltávolítása, felső levelek kurtítása)",
          "Koronába metszést az oltványiskolában",
          "Szabadföldi szemzést"
        ],
        correct: [1],
        explanation: "Hajtásdugványozásnál az alsó 2/3-ról eltávolítjuk a leveleket, a felső 2–5 levelet meghagyjuk, a túl hosszú leveleket pedig felére kurtítjuk a befülledés és túlzott párologtatás ellen."
      }
    ]
  },

  /* =========================================================================
     6. FELADATSOR – Bujtásmódok és mikroszaporítás (in vitro)
     ========================================================================= */
  {
    id: "set-6",
    number: 6,
    badge: "6. feladatsor",
    title: "Bujtásmódok és mikroszaporítás (in vitro)",
    subtitle: "Bujtási típusok, gyökeresedést serkentő mechanikai eljárások, in vitro szaporítás lépései és korlátai",
    sources: ["3. óra", "Tételek 10, 21–22"],
    questions: [
      {
        id: "s6q1",
        type: "single",
        prompt: "Mi az alapvető technológiai különbség a bujtás és a dugványozás között?",
        options: [
          "A bujtás ivaros, a dugványozás ivartalan szaporítás",
          "Dugványozásnál előbb leválasztjuk a részt az anyanövényről és utána gyökereztetjük, bujtásnál előbb meggyökereztetjük az anyanövényen és utána választjuk le",
          "Bujtás csak üvegházban, dugványozás csak szabadföldön végezhető",
          "Bujtásnál nem képződik klón, dugványozásnál igen"
        ],
        correct: [1],
        explanation: "A döntő különbség a gyökeresedés és a leválasztás sorrendje: bujtásnál először gyökeret fejleszt a növény az anyanövénnyel kapcsolatban maradva, csak azután választjuk le."
      },
      {
        id: "s6q2",
        type: "multi",
        prompt: "Mely bujtásmódok tartoznak az AZÉVI HAJTÁSOK gyökereztetése csoportba?",
        hint: "Három jó válasz lehetséges",
        options: [
          "Feltöltéses bujtás",
          "Vesszőfektetéses (sugaras / kínai) bujtás",
          "Fejbujtás",
          "Közönséges bujtás (porbujtás, hullámos bujtás)"
        ],
        correct: [0, 1, 2],
        explanation: "Azévi hajtások gyökereztetése: feltöltéses bujtás, vesszőfektetéses bujtás és fejbujtás. Az előző évi vessző gyökereztetése a közönséges (por-, hullámos) bujtás; a légbujtás mindkettőn alkalmazható."
      },
      {
        id: "s6q3",
        type: "single",
        prompt: "Miért NEM szaporíthatók oltott növények feltöltéses bujtással?",
        options: [
          "Mert a bakhátban az alany hajt ki és sarjakat hoz, nem a nemes fajta",
          "Mert az oltott fák egyáltalán nem képesek gyökeret fejleszteni",
          "Mert a feltöltéses bujtás csak fenyőknél alkalmazható",
          "Mert az oltványok túl vékonyak"
        ],
        correct: [0],
        explanation: "Feltöltéses bujtásnál az anyanövényt tőkefejre vágják vissza a gyökérnyak közelében, így oltott növény esetén az alany sarjadna ki. Sajátgyökerű, bokorszerű anyanövényeknél (pl. klónalanyok) alkalmazzák."
      },
      {
        id: "s6q4",
        type: "single",
        prompt: "Mekkora bakhát borítja a növényt a feltöltéses bujtás harmadik évében, és mikor indul a gyökeresedés?",
        options: [
          "10–15 cm bakhát, gyökeresedés márciusban indul",
          "55–60 cm bakhát (a hajtások alsó harmada föld alatt van), gyökeresedés szeptembertől november közepéig-végéig",
          "100–120 cm bakhát, gyökeresedés januárban",
          "Nincs bakhát, csak fekete fóliával takarják"
        ],
        correct: [1],
        explanation: "Feltöltéses bujtásnál a harmadik évben 55–60 cm magas bakhát fedi a hajtások alsó harmadát, a gyökeresedés szeptembertől november közepéig-végéig zajlik, majd lombhullás után bontják le."
      },
      {
        id: "s6q5",
        type: "single",
        prompt: "Melyik bujtási módra igaz: 'Jó hozamot ad, mert minden nóduszon meg tud gyökeresedni, de nagy a hely- és kézimunka-igénye, kevésbé gépesíthető'?",
        options: [
          "Feltöltéses bujtás",
          "Vesszőfektetés (sugaras vagy kínai bujtás)",
          "Légbujtás",
          "Fejbujtás"
        ],
        correct: [1],
        explanation: "Vesszőfektetésnél (sugaras/kínai bujtás) a hajlékony vesszőket sekély barázdába fektetik vízszintesen; jó a hozam, de nagy a hely- és kézimunkaigénye."
      },
      {
        id: "s6q6",
        type: "single",
        prompt: "Elsősorban mely gyümölcsfajok szaporítására használják a fejbujtást?",
        options: [
          "Alma és körte",
          "Szedrek és gyengén sarjadzó málnafajták",
          "Dió és mandula",
          "Szilva és kajszi"
        ],
        correct: [1],
        explanation: "A fejbujtás a leívelő hajtásrendszerű szedrek és gyengén sarjadzó málnafajták jellemző szaporításmódja (a hajtáscsúcsot 10–15 cm mély árokba hajlítják és betakarják)."
      },
      {
        id: "s6q7",
        type: "single",
        prompt: "Mi a közös élettani alapja a bujtásoknál alkalmazott gyökeresedést elősegítő mechanikai beavatkozásoknak (hajlítás, csavarás, gyűrűzés, drótozás, bemetszés)?",
        options: [
          "Elvágják a vízszállító farészt, hogy a hajtás elszáradjon",
          "Akadályozzák a lefelé irányuló tápanyag- és hormonszállítást (háncsban), így azok felhalmozódva serkentik a gyökeresedést",
          "Kizárólag a gyomok elnyomását szolgálják",
          "Növelik a talaj pH-értékét"
        ],
        correct: [1],
        explanation: "A mechanikai akadályok (gyűrűzés, 1–2 mm drótozás, csavarás, bemetszés) gátolják a háncsban lefelé áramló asszimiláták és auxinok továbbjutását, így azok a kezelés felett felhalmozódva gyökeresedést indukálnak."
      },
      {
        id: "s6q8",
        type: "multi",
        prompt: "Mely állítások igazak a bujtásnál alkalmazott gyűrűzésre és bemetszésre?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Gyűrűzésnél a gyökérképződés helye alatt kb. 5 mm széles héjgyűrűt távolítanak el",
          "Bemetszésnél a sebet kaviccsal vagy műanyag lappal kitámasztják, hogy ne forrjon össze",
          "Feltöltéses bujtásnál a hajtáscsúcsok visszacsípése teljesen megállítja a gyökeresedést",
          "Vegyszeres (hormonos) kezelést minden bujtásnál kötelezően alkalmaznak, mert a legolcsóbb"
        ],
        correct: [0, 1],
        explanation: "Gyűrűzésnél 5 mm széles gyűrűt vágnak a héjból; bemetszésnél fél vastagságig bemetszik és kitámasztják. A nyári visszacsípés segíti a gyökeresedést, a vegyszeres kezelés viszont drága és ritkábban használt bujtásnál."
      },
      {
        id: "s6q9",
        type: "single",
        prompt: "Melyik állítás igaz a légbujtásra?",
        options: [
          "A leggépesíthetőbb hazai alanycsemete-szaporítási mód",
          "A száron háncsgyűrűzés után nedves közeggel és fóliával borítják; kb. 6 hét után leválasztható, főleg trópusi fajoknál (pl. Ficus, mangó, avokádó) elterjedt",
          "Kizárólag lombtalan fás vesszők talaj alatti fektetése",
          "Csak gabonafélékre alkalmazható"
        ],
        correct: [1],
        explanation: "Légbujtásnál lehántják egy helyen a háncsot, nedvességtartó közeggel és fóliával burkolják; kb. 6 hét múlva a bemetszés alatt levágható a gyökeres növény."
      },
      {
        id: "s6q10",
        type: "single",
        prompt: "Milyen talajon célszerű bujtvány-anyatelepet létesíteni, és mikor a telepítés optimális ideje?",
        options: [
          "Kötött agyagtalajon, július közepén",
          "Morzsalékos, laza szerkezetű, jó vízgazdálkodású humuszos homoktalajon, ősszel",
          "Vízállásos, szikes talajon, télen",
          "Sekély, köves talajon, nyár végén"
        ],
        correct: [1],
        explanation: "A bujtvány-anyatelep laza, morzsalékos, jó vízgazdálkodású humuszos homoktalajt igényel; telepítésének optimális ideje az ősz, majd a 2. év tavaszán visszavágják az erős gyökérnyak kialakításához."
      },
      {
        id: "s6q11",
        type: "order",
        prompt: "Állítsa helyes sorrendbe az in vitro mikroszaporítás fő lépéseit (fent a kiinduló lépés):",
        options: [
          ["Proliferáció", "Steril inokulum izolálása", "Primer kultúra", "Regeneráció", "Akklimatizáció"],
          ["Steril inokulum izolálása", "Primer kultúra létrehozása", "Proliferáció (szubkulturálás)", "Regeneráció (organo-/embriogenezis)", "Akklimatizáció és edzés"],
          ["Primer kultúra", "Regeneráció", "Proliferáció", "Steril inokulum izolálása", "Akklimatizáció"]
        ],
        correct: [1],
        explanation: "Az in vitro szaporítás sorrendje: 1. Steril inokulum izolálása/explantálás, 2. Primer kultúra, 3. Proliferáció (szubkulturálás), 4. Regeneráció (organogenezis vagy szomatikus embriogenezis), 5. Akklimatizáció, 6. Edzés és felnevelés."
      },
      {
        id: "s6q12",
        type: "single",
        prompt: "Mi történik a mikroszaporítás akklimatizációs szakaszában?",
        options: [
          "A szövetet steril lombikba helyezik",
          "A növény áttér az autotróf táplálkozásra, működni kezdenek a gázcserenyílások, kialakul a párologtatás szabályozása és az önálló immunrendszer",
          "A hajtásokat 65–75 °C-os viaszba mártják",
          "Kallusz-szuszpenziót hoznak létre laboratóriumban"
        ],
        correct: [1],
        explanation: "Az akklimatizáció kritikus szakasz: az in vitro (heterotróf, steril, 100% párás) közegből kikerülő növény ekkor tér át autotróf táplálkozásra, szabályozott párologtatásra és önálló védekezésre."
      },
      {
        id: "s6q13",
        type: "multi",
        prompt: "Melyek a mikroszaporítás fő alkalmazási lehetőségei a faiskolában?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Kevés értékes, vírusmentes anyanövény gyors felszaporítása anyatelepekhez",
          "Génbanki fajtafenntartás és nehezen szaporítható fajták szaporítása",
          "A hagyományos gyümölcsfa-oltványnevelés teljes kiváltása",
          "Szabadföldi magvetés kiváltása olcsó erdei fafajoknál"
        ],
        correct: [0, 1],
        explanation: "A mikroszaporítás kiváló kevés értékes/vírusmentes egyed gyors felszaporítására, rejuvenalizációra, új alanyok piacra vitelére és génbanki fenntartásra, de az oltványnevelést nem helyettesíti."
      },
      {
        id: "s6q14",
        type: "single",
        prompt: "Melyik állítás NEM igaz a mikroszaporítás faiskolai használatának korlátaira?",
        options: [
          "Az 'üvegesedés' elkerülésére a nyugalmi szakaszok szimulálása szükséges, ami növeli a költséget és időtartamot",
          "A gyökérzet gyakran instabil lehet a sekély elhelyezkedés miatt",
          "Teljes mértékben helyettesíti a szabadföldi szemzést és oltást minden gyümölcsfajnál",
          "A szabadföldi kiültetés optimális időszaka rövid, ezért a felszaporítást pontosan időzíteni kell"
        ],
        correct: [2],
        explanation: "A mikroszaporítás autovegetatív módon szaporított alanyok és nemesek előállítására alkalmas – az oltványnevelést (szemzés, oltás) nem helyettesítheti."
      },
      {
        id: "s6q15",
        type: "single",
        prompt: "Mely két bogyós gyümölcsfaj szaporításában terjedt el különösen a mikroszaporítás?",
        options: [
          "Szamóca és szeder",
          "Dió és mandula",
          "Vadkörte és birs",
          "Kajszi és szilva"
        ],
        correct: [0],
        explanation: "A bogyósok közül különösen a szamóca és a szeder vírusmentes anyatelepeinek gyors létrehozásában terjedt el a mikroszaporítás."
      },
      {
        id: "s6q16",
        type: "single",
        prompt: "Melyik a kakukktojás a bujtásmódok közül?",
        options: [
          "Feltöltéses bujtás",
          "Vesszőfektetés (kínai bujtás)",
          "Fejbujtás",
          "Légbujtás",
          "Táskás lapozás"
        ],
        correct: [4],
        explanation: "A táskás lapozás oltásmód (xenovegetatív), míg a többi mind bujtásmód (autovegetatív)."
      },
      {
        id: "s6q17",
        type: "single",
        prompt: "Milyen jelenség fordulhat elő a mikroszaporított alanycsemetéknél a túlzott rejuvenalizáció mellékhatásaként?",
        options: [
          "Erős sarjadzás az alanycsemetéknél",
          "Azonnali virágzás már a lombikban",
          "A növény teljes fásodása 1 hét alatt",
          "Mély karógyökérzet kialakulása"
        ],
        correct: [0],
        explanation: "A mikroszaporítás korlátai között szerepel a juvenilizálódás okozta erős sarjadzási hajlam az alanycsemetéknél, valamint a sekélyebb, instabilabb gyökérzet."
      },
      {
        id: "s6q18",
        type: "single",
        prompt: "Melyik bujtási módot ábrázolja az alábbi rajz?",
        diagram: "feltolteses_bujtas",
        options: [
          "Közönséges bujtás",
          "Feltöltéses bujtás",
          "Fejbujtás",
          "Légbujtás"
        ],
        correct: [1],
        explanation: "Az ábra a feltöltéses bujtást mutatja: a tőkefejre visszavágott anyatő hajtásait fokozatosan 55–60 cm-es bakháttal töltik fel, amiben járulékos gyökereket nevelnek."
      },
      {
        id: "s6q19",
        type: "single",
        prompt: "Melyik szaporítási eljárás látható az ábrán?",
        diagram: "vesszofektetes",
        options: [
          "Vesszőfektetés (sugaras / kínai bujtás)",
          "Feltöltéses bujtás",
          "Fás dugványozás",
          "Hajtásdugványozás"
        ],
        correct: [0],
        explanation: "A rajz a vesszőfektetést mutatja, ahol a vízszintesen barázdába fektetett vessző több nóduszán egyszerre fejlődnek gyökeres hajtások."
      },
      {
        id: "s6q20",
        type: "single",
        prompt: "Melyik különleges bujtási mód ismerhető fel az alábbi rajzon?",
        diagram: "legbujtas",
        options: [
          "Fejbujtás",
          "Közönséges bujtás",
          "Légbujtás",
          "Feltöltéses bujtás"
        ],
        correct: [2],
        explanation: "A rajz a légbujtást ábrázolja: az ágon háncsgyűrűzés után nedves közeggel és fóliával borított zónában képződnek a gyökerek."
      }
    ]
  },

  /* =========================================================================
     7. FELADATSOR – Oltásbiológia, összeforrás és oltásmódok
     ========================================================================= */
  {
    id: "set-7",
    number: 7,
    badge: "7. feladatsor",
    title: "Oltásbiológia, összeforrás és oltásmódok",
    subtitle: "Oltási alapfogalmak, összeforrás 6 szakasza, oltásmódok, oltógépek és oltási inkompatibilitás",
    sources: ["1. óra", "Tételek 23–26, 29"],
    questions: [
      {
        id: "s7q1",
        type: "single",
        prompt: "Melyik fogalom jelentése: 'Három vagy több komponensű oltvány létrehozása (gyökéralany + közbeoltott komponens + nemes fajta)'?",
        options: ["Áthidalás", "Közbeoltás", "Kézbenoltás", "Ablaktálás"],
        correct: [1],
        explanation: "A közbeoltás három vagy több komponensből álló oltvány (gyökéralany + közbeoltott alany/fajta + nemes), amely pl. lokalizált inkompatibilitás (körte–birs) áthidalására vagy törpítésre is alkalmas."
      },
      {
        id: "s7q2",
        type: "single",
        prompt: "Mi a 'dajkagyökér' szerepe a gyökérbe oltásnál?",
        options: [
          "A fa élete végéig ellátja a nemest tápanyaggal",
          "Csak kalluszkapcsolat jön létre vele; addig tartja életben a nemest, amíg az saját gyökeret nem fejleszt, majd elsorvad",
          "Kizárólag vírusok kimutatására használt indikátorgyökér",
          "A törzs héjkérgének sérülését hidalja át"
        ],
        correct: [1],
        explanation: "Gyökérbe oltásnál dajkagyökérként az alanygyökér csak átmeneti kalluszkapcsolattal tartja életben a nemest addig, amíg a nemes saját gyökeret fejleszt, majd a dajkagyökér elsorvad."
      },
      {
        id: "s7q3",
        type: "order",
        prompt: "Állítsa helyes biológiai sorrendbe az oltás összeforrásának fő szakaszait (fent az 1. lépés):",
        options: [
          ["Sebzés és összeillesztés", "Kambiumgyűrű záródása", "Sebzáró kallusz képződése", "Kalluszhidak kialakulása", "Edénynyalábok differenciálódása"],
          ["Sebzés és összeillesztés", "Sebzáró kallusz képződése", "Kalluszhidak kialakulása", "Kambiumgyűrű záródása", "Edénynyalábok differenciálódása"],
          ["Sebzáró kallusz képződése", "Sebzés és összeillesztés", "Edénynyalábok differenciálódása", "Kalluszhidak kialakulása", "Kambiumgyűrű záródása"]
        ],
        correct: [1],
        explanation: "Az összeforrás 6 szakasza: 1. Sebzés és összeillesztés, 2. Sebzáró kallusz képződése (3–5 napon belül), 3. Kalluszhidak, 4. Kambiumgyűrű záródása, 5. Edénynyalábok differenciálódása (teljes anyagcsere-kapcsolat), 6. Továbbfejlődés a fa élete végéig."
      },
      {
        id: "s7q4",
        type: "single",
        prompt: "Melyik állítás NEM igaz az oltás összeforrását és kalluszképződését befolyásoló tényezőkre?",
        options: [
          "A kalluszképződés fajfüggően 13–32 °C közötti hőmérsékleten zajlik",
          "Az auxin és a citokinin pozitívan hat, a gibberellin viszont gátló lehet",
          "A kalluszképződéshez nincs szükség oxigénre, ezért a teljesen légmentes, szoros kötözés a legjobb téli kézbenoltásnál",
          "Az oltvány összeforradása a növény élete végéig tartó folyamat"
        ],
        correct: [2],
        explanation: "A kalluszképződés intenzív sejtosztódás, amely oxigént igényel! Téli kézbenoltásnál a levegőt kizáró szoros kötözés oxigénhiányt okozhat."
      },
      {
        id: "s7q5",
        type: "single",
        prompt: "Melyik oltásmódot alkalmazzuk, ha az alany és az oltócsap átmérője AZONOS vagy közel azonos?",
        options: [
          "Párosítás (közönséges, angolnyelves vagy gépi)",
          "Héj alá oltás",
          "Táskás lapozás",
          "Hasítékoltás"
        ],
        correct: [0],
        explanation: "A párosítások (közönséges, angolnyelves, gépi lamellás/omega/csapos) azonos vagy közel azonos vastagságú alany és oltóvessző esetén használhatók, akkor is, ha az alany nem adja a héját."
      },
      {
        id: "s7q6",
        type: "single",
        prompt: "Mikor alkalmazzuk a táskás lapozást?",
        options: [
          "Ha az alany és az oltócsap pontosan ugyanolyan vastag",
          "Ha az alany kb. 1,5–2-szer (legfeljebb 3–4-szer) vastagabb az oltócsapnál, és akkor is használható, amikor az alany nem adja a héját",
          "Kizárólag nyári zöldoltáskor, amikor az alany bőven adja a héját",
          "Csak 20 éves fák vastag vázágainak átoltásához"
        ],
        correct: [1],
        explanation: "A lapozások (pl. táskás lapozás) akkor használatosak, amikor az alany 1,5–2-szer (de max. 3–4-szer) vastagabb az oltócsapnál, és nem feltétel, hogy az alany adja a héját."
      },
      {
        id: "s7q7",
        type: "single",
        prompt: "Mi a héj alá oltás alapvető előfeltétele?",
        options: [
          "Az alany mélynyugalomban legyen télen",
          "A nedvkeringés már megindult legyen és az alany adja a héját, az alany pedig vastagabb legyen az oltócsapnál",
          "Az alany vékonyabb legyen az oltócsapnál",
          "Csak asztali oltógéppel végezhető"
        ],
        correct: [1],
        explanation: "A héj alá oltásnál az oltócsapot a háncsszövet alá csúsztatjuk, ezért megindult nedvkeringésre van szükség (az alany adja a héját), és az alany vastagabb az oltócsapnál."
      },
      {
        id: "s7q8",
        type: "multi",
        prompt: "Mely oltásmódok tartoznak az ÉKOLTÁSOK csoportjába (idősebb gyümölcsfák, szőlőtőkék átoltása)?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Hasítékoltás (és javított hasítékoltás)",
          "Kecskeláb-ékezés",
          "Angolnyelves párosítás",
          "Chip-szemzés",
          "Ablaktálás"
        ],
        correct: [0, 1],
        explanation: "Az ékoltások közé tartozik a hasítékoltás, javított hasítékoltás, oldalékezés és a kecskeláb-ékezés."
      },
      {
        id: "s7q9",
        type: "single",
        prompt: "Melyik időpont-oltásmód párosítás HIBÁS az időpont alapú csoportosítás szerint?",
        options: [
          "Téli kézbenoltások: január–február",
          "Hajtószemzés: május–június",
          "Alvószemzés: július–szeptember",
          "Zöldoltások: december–január"
        ],
        correct: [3],
        explanation: "A zöldoltásokat júniusban végzik! (Tavaszi oltások: Gyümölcsoltó Boldogasszony napjától virágzásig; hajtószemzés: május–június; zöldoltás: június; alvószemzés: július–szeptember; téli kézbenoltás: január–február.)"
      },
      {
        id: "s7q10",
        type: "multi",
        prompt: "Mely kategóriák szerepelnek az oltógépek késkiképzés és -vezetés szerinti rendszerezésében?",
        hint: "Három jó válasz lehetséges",
        options: [
          "Kivágókések (egy menetben vágják ki a profilt)",
          "Szánrendszerű kések (több menetben készítik a metszlapot)",
          "Forgókések (marókések vagy marótárcsák)",
          "Lézeres fúrókések"
        ],
        correct: [0, 1, 2],
        explanation: "Az oltógépek a kés kiképzése és vezetése szerint lehetnek kivágókésesek, szánrendszerűek és forgókésesek (marókések/marótárcsák)."
      },
      {
        id: "s7q11",
        type: "single",
        prompt: "Mi a különbség a lokalizált és a transzlokált oltási inkompatibilitás között?",
        options: [
          "A lokalizált inkompatibilitás közbeoltással megszüntethető (pl. körte–birs), míg a transzlokált közbeoltással sem oldható fel",
          "A transzlokált közbeoltással megszüntethető, a lokalizált nem",
          "A lokalizált csak vírusok miatt alakul ki",
          "Nincs gyakorlati különbség közöttük"
        ],
        correct: [0],
        explanation: "Lokalizált inkompatibilitásnál csak a két szomszédos komponens közvetlen érintkezése okoz zavart, így kompatibilis közbeoltással (pl. körte–birs között) áthidalható; transzlokáltnál a gátló hatás áthelyeződik, nem oldható fel közbeoltással."
      },
      {
        id: "s7q12",
        type: "multi",
        prompt: "Melyek az oltási inkompatibilitás jellemző tünetei a faiskolában és a gyümölcsösben?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Sima törési felület az oltási helyen idősebb fáknál (edénynyaláb-differenciálódási zavar)",
          "Korai lombszíneződés, korai lombhullás és sínylődő, rövid életű fa",
          "Rendkívül erős, egyenletes összeforrás és kiugró terméshozam",
          "Kizárólag a levelek ezüstös foltossága"
        ],
        correct: [0, 1],
        explanation: "Inkompatibilitásra utal a rossz eredés, az oltási helyen lévő sima törési felület, az eltérő növekedési erély és vegetációs ritmus, a korai lombszíneződés/lombhullás és a fa pusztulása."
      },
      {
        id: "s7q13",
        type: "single",
        prompt: "Milyen tipikus tünetet okoz a vírusok indukálta oltási inkompatibilitás?",
        options: [
          "Az oltási hely befűződése és léziók a xilémben, amelyek akadályozzák a nedváramlást",
          "A nemes csap megduzzadása és dupla termésképzés",
          "A gyökérzet extrém mélyre hatolása",
          "A levelek megvastagodása télire"
        ],
        correct: [0],
        explanation: "Vírusok (illetve mikoplazmák) okozta inkompatibilitásnál jellegzetes az oltási hely befűződése és a farész (xilém) léziói, amelyek gátolják a nedvkeringést."
      },
      {
        id: "s7q14",
        type: "single",
        prompt: "Mire utal a mechanikai inkompatibilitás?",
        options: [
          "Az oltókés életlensége miatti pontatlan vágásra",
          "Arra, hogy a szöveti differenciálódási zavarok miatt az oltási komponensek mechanikai hatásra (pl. szél) szétválnak",
          "Az oltógép meghibásodására",
          "A kötözőszalag túl korai elszakadására"
        ],
        correct: [1],
        explanation: "Mechanikai inkompatibilitásnál az edénynyalábok és szövetek hibás differenciálódása miatt a kapcsolat gyenge marad, és a komponensek mechanikai terhelésre (gyakran sima felülettel) szétválnak."
      },
      {
        id: "s7q15",
        type: "single",
        prompt: "Melyik a kakukktojás az oltás kertészeti céljai között?",
        options: [
          "Meglévő ültetvény fajtájának megváltoztatása (átoltás)",
          "Sérült törzs- vagy héjkéreg-részek pótlása (áthidalás)",
          "Magoncok reproduktív érésének gyorsítása nemesítésben",
          "Genetikailag heterogén magoncpopuláció létrehozása"
        ],
        correct: [3],
        explanation: "Az oltás célja többek között a szaporítás, előnyös tulajdonságok kombinálása, különleges koronaalakok, átoltás, áthidalás, maturáció gyorsítása és vírustesztelés – de nem változtatja meg a komponensek genomját és nem hoz létre heterogén magoncpopulációt."
      },
      {
        id: "s7q16",
        type: "single",
        prompt: "Miért érdemes párosításnál a metszlapot egy rügy közelében elkészíteni?",
        options: [
          "Mert a rügy aktivitása (hormontermelése) serkenti az összeforrást",
          "Mert a rügy megakadályozza a kötözőszalag elcsúszását",
          "Mert a rügy közelében nincs kambium",
          "Csak esztétikai okokból"
        ],
        correct: [0],
        explanation: "A rügy aktivitása és hormontermelése serkenti a sejtosztódást, a kalluszképződést és az edénynyalábok differenciálódását, ezáltal gyorsítja az összeforrást."
      },
      {
        id: "s7q17",
        type: "single",
        prompt: "Melyik oltási módszer tartozik a héj alá oltások közé egyetlen rüggyel?",
        options: [
          "T-szemzés",
          "Chip-szemzés",
          "Angolnyelves párosítás",
          "Kecskeláb-ékezés"
        ],
        correct: [0],
        explanation: "A T-szemzés tulajdonképpen egyrügyes héj alá oltás (megindult nedvkeringés kell hozzá), míg a chip-szemzés egyrügyes táskás lapozás."
      },
      {
        id: "s7q18",
        type: "single",
        prompt: "Melyik oltásmódot ábrázolja az alábbi rajz?",
        diagram: "angolnyelves_parositas",
        options: [
          "Táskás lapozás",
          "Angolnyelves párosítás",
          "Héj alá oltás",
          "Chip-szemzés"
        ],
        correct: [1],
        explanation: "Az ábra az angolnyelves párosítást mutatja: azonos átmérőjű alany és nemes ferde metszlapján egy-egy nyelves bevágást ejtenek, ami stabil illesztést és nagy érintkezési felületet ad."
      },
      {
        id: "s7q19",
        type: "single",
        prompt: "Melyik oltásmód ismerhető fel ezen a sematikus ábrán?",
        diagram: "taskas_lapozas",
        options: [
          "Angolnyelves párosítás",
          "Táskás lapozás",
          "T-szemzés",
          "Közönséges bujtás"
        ],
        correct: [1],
        explanation: "A rajz a táskás lapozást mutatja: az alany 1,5–2-szer vastagabb az oltócsapnál, amelyet az alany oldalán kialakított lapos metszlapba és alsó táskába illesztenek."
      },
      {
        id: "s7q20",
        type: "single",
        prompt: "Melyik oltási eljárást ábrázolja a következő séma?",
        diagram: "hej_ala_oltas",
        options: [
          "Héj alá oltás",
          "Chip-szemzés",
          "Angolnyelves párosítás",
          "Szakított dugványozás"
        ],
        correct: [0],
        explanation: "Az ábra a héj alá oltást mutatja: a vastagabb, héját adó alany felnyitott háncsszövete alá csúsztatják az egyoldali metszlappal ellátott oltócsapot."
      }
    ]
  },

  /* =========================================================================
     8. FELADATSOR – Szemzés, nyári alvószemzés és téli kézben oltás
     ========================================================================= */
  {
    id: "set-8",
    number: 8,
    badge: "8. feladatsor",
    title: "Szemzés, nyári alvószemzés és téli kézben oltás",
    subtitle: "Alvó- és hajtószemzés, szemzési magasság, 1–2. évi munkák, téli kézben oltás, viaszolás és koronába oltás",
    sources: ["1. óra", "Tételek 27–28, 39, 43–45"],
    questions: [
      {
        id: "s8q1",
        type: "single",
        prompt: "Melyik irányba célszerű elhelyezni a nemes szemet nyári alvószemzéskor az uralkodó szélirányhoz képest?",
        options: [
          "Az uralkodó széliránnyal szembe (ahonnan a szél fúj), mert így a szél ráfeszíti a hajtást az alanyra és nem szakítja le",
          "A szélárnyékos oldalra, hogy ne feszítse a szél",
          "Mindig pontosan észak felé, széliránytól függetlenül",
          "A szélirány nem számít a szemzésnél"
        ],
        correct: [0],
        explanation: "A nemes szemet arra az oldalra tesszük, ahonnan az uralkodó szél fúj: így a kihajtó nemes hajtást a szél az alanyhoz feszíti, ahelyett hogy letörné róla."
      },
      {
        id: "s8q2",
        type: "single",
        prompt: "Mit jelent a 'palástra metszés' művelete nyári alvószemzés előtt kb. két héttel?",
        options: [
          "Az alany gyökereinek 25 cm-es alávágása",
          "A gyökérnyak feletti kb. 20 cm-es szakaszon az oldalhajtások eltávolítása a törzs síkjára",
          "A nemes korona 50 cm-es visszametszése",
          "A szemzőfólia eltávolítása 3 hét után"
        ],
        correct: [1],
        explanation: "Szemzés előtt két héttel palástra metszéssel (a törzs síkjára vágva) megtisztítják az alany alsó ~20 cm-es szakaszát az oldalhajtásoktól, hogy a szemzés akadálytalan legyen."
      },
      {
        id: "s8q3",
        type: "single",
        prompt: "Mennyi idő elteltével kell levágni az oltófóliát a nyári alvószemzés után, és mi történik, ha rajta marad?",
        options: [
          "3 nap múlva, különben kiszárad",
          "Kb. 3 hét múlva, különben berohad (vagy befűződik) a szem",
          "Csak a következő év őszén, kitermeléskor",
          "Soha nem kell levágni, magától lebomlik 1 hét alatt"
        ],
        correct: [1],
        explanation: "A lekötött oltófóliát kb. 3 hét múlva le kell vágni, különben a szem berohad; sikeres szemzésnél a 3. héttől már megindul a tápanyagáramlás."
      },
      {
        id: "s8q4",
        type: "multi",
        prompt: "Mely fajokat / alanyokat érdemes KORÁN szemezni a nyári alvószemzési szezonban?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Kajszi (esőt nem kedveli, meleg száraz 2 hét előnyös utána) és dió (melegigényes összeforrás)",
          "Korán leálló alanyok (pl. vadkörte, törpe alanyok)",
          "Szeptemberben is erősen növekvő alanyok (mirobalán, őszibarack, MM 106)",
          "A nagy hőséget nem kedvelő cseresznye"
        ],
        correct: [0, 1],
        explanation: "Korán szemezzük a melegigényes (dió), esőt nem kedvelő (kajszi) fajokat és a korán leálló alanyokat (vadkörte, törpe alanyok). Későn szemezzük a cseresznyét és a szeptemberben erősen növő alanyokat (mirobalán, őszibarack, MM 106)."
      },
      {
        id: "s8q5",
        type: "order",
        prompt: "Állítsa időrendi sorrendbe a nyári alvószemzéses oltványnevelés fő munkaműveleteit (fent az első):",
        options: [
          ["Palástra metszés", "Szemre metszés", "Szemzés és kötözés", "Vadalás és hónaljazás", "Őszi felvételezés és kitermelés"],
          ["Palástra metszés", "Szemzés és kötözés", "Szemre metszés (2. év tavasz)", "Vadalás és hónaljazás", "Őszi felvételezés és kitermelés"],
          ["Szemzés és kötözés", "Palástra metszés", "Vadalás", "Szemre metszés", "Őszi kitermelés"]
        ],
        correct: [1],
        explanation: "Sorrend: 1. év nyár végén palástra metszés → szemzés és kötözés (3 hét múlva fóliavágás); 2. év kora tavaszán szemre metszés → vadalás (kb. 3×) és hónaljazás → 2. év őszén felvételezés és kitermelés."
      },
      {
        id: "s8q6",
        type: "single",
        prompt: "Mi a különbség a 'vadalás' és a 'hónaljazás' között az oltványnevelés 2. évében?",
        options: [
          "Vadaláskor az alany rejtett rügyeiből előtörő zsenge hajtásokat távolítjuk el tőből; hónaljazáskor a nemes törzs 60–80 cm alatti oldalhajtásait szedjük le",
          "Hónaljazáskor az alany sarjait, vadaláskor a nemes csúcsát csípjük ki",
          "A két fogalom ugyanazt a műveletet jelenti",
          "A vadalás csak téli kézben oltásnál, a hónaljazás csak koronába oltásnál létezik"
        ],
        correct: [0],
        explanation: "Vadalás = az alany hajtásainak tőből kicsavarása (2–3 héten belül kb. 3×, míg a nemes átveszi az uralmat). Hónaljazás = a nemes törzs előírt törzsmagassága (60–80 cm) alatti elágazások eltávolítása."
      },
      {
        id: "s8q7",
        type: "single",
        prompt: "Mit jelent a 'János-napi leállás' az oltványiskolai tápanyag-gazdálkodásban?",
        options: [
          "Június végén leállítják az öntözést a nyár végéig",
          "A tápanyagellátás lassul, és ezt követően nitrogént már nem adunk a növénynek (hogy a hajtások beérjenek télire)",
          "Ekkor kezdődik a szabadgyökerű fák kitermelése",
          "Ekkor végzik a téli kézben oltást"
        ],
        correct: [1],
        explanation: "A János-napi leállást követően (nyár közepétől) már nem adunk nitrogén-fejtrágyát az oltványoknak, hogy ne húzódjon el a hajtásnövekedés és a vesszők megfelelően beérjenek télre."
      },
      {
        id: "s8q8",
        type: "single",
        prompt: "Mi a pontos különbség a suháng és az egyéves koronás oltvány között az őszi felvételezéskor?",
        options: [
          "A suháng két éves, a koronás oltvány egy éves",
          "A suháng csak egyetlen hajtásból áll (esetleges mellékhajtásai nem érik el a 40 cm-t), míg az egyéves koronás oltvány a kihajtás évében már szabályos másodrendű koronaelágazásokkal rendelkezik",
          "A suháng mindig magonc, a koronás oltvány mindig dugvány",
          "A suhángot ötösével, a koronás oltványt százasával kötegelik"
        ],
        correct: [1],
        explanation: "A suháng egyéves, elágazás nélküli (vagy 40 cm-t el nem érő mellékhajtású) nemes törzs; a suhángot tízesével, a koronás oltványt ötösével kötegelik (két helyen megkötve, 1 órán belül vermelőbe szállítva)."
      },
      {
        id: "s8q9",
        type: "multi",
        prompt: "Mely előnyei vannak a MAGAS szemzésnek gyümölcsfáknál (pl. alma 30 cm, csonthéjas 15–20 cm, kajszi/szilva akár 60–100 cm)?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Minél magasabb a szemzés, az alany törpítő hatása annál jobban érvényesül",
          "A koronanevelés során megtarthatók a nemes hajtás alapi részén képződő vízszintes másodrendű hajtások",
          "Nincs szükség az alany vadalására a suhángnevelés évében",
          "Elhagyható az alany törzsének feltisztítása szemzés előtt"
        ],
        correct: [0, 1],
        explanation: "Magas szemzésnél jobban érvényesül az alany törpítő (vagy kajszinál/szilvánál fagy-/talajtűrő) hatása, és a másodrendű hajtások nem vesznek el hónaljazáskor; viszont nagyobb mértékű vadalást és alanytisztítást igényel."
      },
      {
        id: "s8q10",
        type: "single",
        prompt: "Melyik évszakban és milyen hőmérsékleten tárolják az alanyt és az oltóvesszőt téli kézben oltás előtt?",
        options: [
          "Nyáron, 20 °C-on száraz raktárban",
          "Télen (december–február), külön-külön hidegben (kb. 1–5 °C-on, párásan), nyugalomban tárolva",
          "Ősszel, -10 °C-os fagyasztóban",
          "Közvetlenül a szabadföldön, fűtött sátorban"
        ],
        correct: [1],
        explanation: "A téli kézben oltás munkateremben zajlik december–február (főleg január–február) között; előtte az oltóvesszőt (~1 °C, 95–98% pára) és az alanyt (3–5 °C, párás) külön, nyugalomban tárolják."
      },
      {
        id: "s8q11",
        type: "single",
        prompt: "Hány °C-os speciális oltóparaffinba/viaszba mártják a kész téli kézben oltvány felső részét, és miért hűtik rögtön hideg vízbe?",
        options: [
          "30–40 °C-os viaszba, majd meleg fűrészporba",
          "65–75 °C-os viaszba hirtelen mozdulattal, majd azonnal hideg vízbe hűtve – megvédi a csapot a kiszáradástól, tavasszal a rügy áttöri",
          "120 °C-os viaszba 5 percre, hűtés nélkül",
          "Téli kézben oltásnál tilos a viaszolás"
        ],
        correct: [1],
        explanation: "A 65–75 °C-os oltóparaffinba történő gyors mártás és azonnali hideg vizes hűtés megóvja a csapot a kiszáradástól anélkül, hogy megfőzné a rügyeket; tavasszal a rügy áttöri és lepattogzik."
      },
      {
        id: "s8q12",
        type: "multi",
        prompt: "Mely két fajt szokták téli kézben oltás után AZONNAL hajtatni (késleltetett 5–10 °C-os tárolás helyett)?",
        hint: "Két jó válasz lehetséges",
        options: ["Szőlő", "Dió", "Alma", "Körte", "Cseresznye"],
        correct: [0, 1],
        explanation: "A legtöbb gyümölcsfajt késleltetve tárolják (5–10 °C-on nedves forgácsban/perlitben tavaszig), míg a szőlőt és a diót azonnal hajtatják (1–2 nap 28 °C → 2–3 nap 24–26 °C → ~20 °C, kb. 1 hét)."
      },
      {
        id: "s8q13",
        type: "single",
        prompt: "Miért csak a nyár második felében távolítjuk el a második oldalsó hajtást a téli kézben oltott oltványon az első évben?",
        options: [
          "Mert a második hajtásból alakul ki a korona",
          "Biztonsági tartalékként: ha a főhajtás valamiért sérülne vagy nem maradna meg, a második oldalhajtás még átveheti a helyét",
          "Mert előtte túl fás a vágáshoz",
          "Mert ez adja az alany gyökereit"
        ],
        correct: [1],
        explanation: "Az első oldalhajtást korán eltávolítják, a másodikat csak a nyár második felében, hogy főhajtás-sérülés esetén pótolni tudja a sudarat (csapeltávolítás, hajtásválogatás)."
      },
      {
        id: "s8q14",
        type: "single",
        prompt: "Melyik állítás NEM igaz a téli kézben oltás előnyeire és hátrányaira?",
        options: [
          "Csökkenti a nyári munkacsúcsot és téli elfoglaltságot biztosít",
          "Rugalmasabban alkalmazkodik a piaci fajtaigényekhez, 1 év alatt suhángot ad (kivéve dió: 2 év)",
          "Az egyéves suháng gyökérzete idősebb és erősebb, mint a nyári alvószemzésű oltványé",
          "Csak jó minőségű, vastagabb (9–12 mm) alanycsemete használható hozzá"
        ],
        correct: [2],
        explanation: "A téli kézben oltás egyik hátránya éppen az, hogy az egyéves suháng gyökérzete is csak egyéves (gyengébb), így nagyobb gondosságot igényel telepítéskor, és csak vastagabb (9–12 mm) alanycsemete alkalmas rá."
      },
      {
        id: "s8q15",
        type: "single",
        prompt: "Mely gyümölcsfajoknál terjedt el leginkább a koronába oltásos oltványnevelés, és mi a 'gallérozás'?",
        options: [
          "Almánál; a korona visszametszése 40 cm-re",
          "Cseresznyénél és meggynél; a nemes kihajtása után a törzs megtisztítása 20–25 cm-es szakaszon az oltás alatt",
          "Őszibaracknál; a gyökérnyak betakarása fóliával",
          "Szőlőnél; a tőke felcsirkézése"
        ],
        correct: [1],
        explanation: "Koronába oltást főleg cseresznye és meggy nevelésében alkalmaznak (fagytűrő vadcseresznye törzzsel, amely nem vész el szemre metszéskor); a gallérozás az oltás alatti 20–25 cm-es törzsszakasz megtisztítása."
      },
      {
        id: "s8q16",
        type: "single",
        prompt: "Milyen előnyt biztosít a chip-szemzés a hagyományos T-szemzéssel szemben?",
        options: [
          "Bármikor elvégezhető, függetlenül attól, hogy az alany adja-e a héját",
          "Egyáltalán nem kell lekötözni",
          "Egyszerre 5 rügyet helyeznek be vele",
          "Csak diónál működik"
        ],
        correct: [0],
        explanation: "A chip-szemzés (egyrügyes táskás lapozás) a héj elválásától függetlenül végezhető, így szárazabb vagy nem nedvkeringő időszakban is helyettesíti a T-szemzést."
      },
      {
        id: "s8q17",
        type: "single",
        prompt: "Melyik a kakukktojás a nyári alvószemzés 2. évének tavaszi–nyári ápolási munkái közül?",
        options: [
          "Szemre metszés",
          "Vadalás",
          "Hónaljazás",
          "Oltóparaffinos viaszolás (65–75 °C)"
        ],
        correct: [3],
        explanation: "A 65–75 °C-os oltóparaffinos viaszolás a téli kézben oltás munkaművelete, nem a nyári alvószemzés 2. évi szabadföldi ápolásáé."
      },
      {
        id: "s8q18",
        type: "single",
        prompt: "Melyik kora tavaszi munkaművelet helyes kivitelezése látható az ábrán?",
        diagram: "szemre_metszes",
        options: [
          "Szemre metszés (a szemmel ellentétes oldal felé lejtő ferde vágás, csonk nélkül)",
          "Fás dugvány alapi vágása",
          "Téli kézben oltás táskás lapozása",
          "Palástra metszés"
        ],
        correct: [0],
        explanation: "A szemre metszésnél a ferde vágás a nemes szemmel ellentétes oldal felé lejt, hogy a víz ne a rügybe folyjon; túl magas vágásnál csonkbeszáradás alakul ki."
      },
      {
        id: "s8q19",
        type: "single",
        prompt: "Melyik szemzési módot ábrázolja az alábbi rajz?",
        diagram: "chip_szemzes",
        options: [
          "T-szemzés",
          "Chip-szemzés",
          "Héj alá oltás",
          "Sípolás"
        ],
        correct: [1],
        explanation: "Az ábra a chip-szemzést mutatja: az alany fás részébe ejtett bevágásba egy fás talppal kivágott szempajzsot illesztenek."
      },
      {
        id: "s8q20",
        type: "single",
        prompt: "Melyik téli kézben oltásnál gyakran alkalmazott eljárás látható az ábrán?",
        diagram: "angolnyelves_parositas",
        options: [
          "Angolnyelves párosítás",
          "Fejbujtás",
          "Héj alá oltás",
          "T-szemzés"
        ],
        correct: [0],
        explanation: "Téli kézben oltáskor azonos vastagságú alany és oltócsap esetén az angolnyelves párosítás az egyik leggyakoribb, legstabilabb illesztési technika."
      }
    ]
  }
);

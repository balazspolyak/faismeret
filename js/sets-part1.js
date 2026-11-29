window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push(
  {
    "id": "set-0",
    "number": 0,
    "badge": "Eredeti minta",
    "title": "Mintafeladatsor – Szaporítási módok",
    "subtitle": "A Drive mappában található eredeti 20 kérdéses példafeladatsor interaktív változata",
    "sources": [
      "Szaporítási-módok-Feladatsor-Megoldókulcs-1.pdf"
    ],
    "questions": [
      {
        "id": "s0q1",
        "type": "multi",
        "prompt": "Melyik szaporítási módokat használná az alábbiakból, hogy a növény fajtaazonos maradjon?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "dugványozás",
          "magvetés",
          "bujtás"
        ],
        "correct": [
          0,
          2
        ],
        "explanation": "A dugványozás és a bujtás vegetatív (ivartalan) szaporítási módok, amelyek az anyanövénnyel azonos genomú klónt adnak. A magvetés (ivaros szaporítás) genetikailag heterogén populációt eredményez."
      },
      {
        "id": "s0q2",
        "type": "single",
        "prompt": "Miért használják a feltöltéses bujtást a faiskolákban a többi bujtási móddal szemben?",
        "options": [
          "gépesíthető",
          "nincs vele munka",
          "kellően magas a hozama"
        ],
        "correct": [
          0
        ],
        "explanation": "A feltöltéses bujtás az egyetlen faiskolában bevált bujtási módszer, amely jól gépesíthető (emellett a hozama is jó, de a megoldókulcs szerint a fő megkülönböztető ok a gépesíthetőség)."
      },
      {
        "id": "s0q3",
        "type": "order",
        "prompt": "Állítsa sorrendbe az alábbi szaporítási módokat az árfekvésük szerint (fent a legolcsóbb):",
        "options": [
          [
            "magvetés",
            "mikroszaporítás",
            "szemzés és oltás",
            "fás dugványozás",
            "hajtásdugványozás"
          ],
          [
            "magvetés",
            "fás dugványozás",
            "hajtásdugványozás",
            "szemzés és oltás",
            "mikroszaporítás"
          ],
          [
            "szemzés és oltás",
            "hajtásdugványozás",
            "fás dugványozás",
            "magvetés",
            "mikroszaporítás"
          ]
        ],
        "correct": [
          1
        ],
        "explanation": "A legolcsóbb a magvetés, ezt követi a szabadföldi fás dugványozás, majd a termesztőberendezést igénylő hajtásdugványozás, a kézimunka-igényes szemzés és oltás, végül a legköltségesebb laborigényes mikroszaporítás."
      },
      {
        "id": "s0q4",
        "type": "single",
        "prompt": "A generatív szaporításra melyik állítás nem igaz?",
        "options": [
          "két szülő genomjának kombinációját hordozzák az utódok",
          "alapja a mag",
          "a szülővel azonos a genomja",
          "az egyedfejlődés újra kezdődik"
        ],
        "correct": [
          2
        ],
        "explanation": "A generatív (ivaros) szaporítás biparentális: a szülők génjeinek kombinációját hordozza, így nem a szülővel azonos a genomja (az a vegetatív szaporítás sajátossága)."
      },
      {
        "id": "s0q5",
        "type": "single",
        "prompt": "Mikor van a szervestrágya sorközökbe való kijuttatásának ideje a feltöltéses bujtásnál?",
        "options": [
          "a bakhátak lebontása előtt",
          "év közben bármikor",
          "tavasszal, a feltöltés előtt",
          "télen"
        ],
        "correct": [
          0
        ],
        "explanation": "Feltöltéses bujtásnál a szervestrágyát a sorközökbe a bakhátak lebontása előtt juttatják ki."
      },
      {
        "id": "s0q6",
        "type": "multi",
        "prompt": "Az alábbiak közül mely szaporítási módok a legalkalmasabbak alanycsemete előállításához?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "szemzés",
          "párosítás",
          "magvetés",
          "fás dugványozás",
          "táskás lapozás"
        ],
        "correct": [
          2,
          3
        ],
        "explanation": "Alanycsemetéket magvetéssel (magoncalany) vagy autovegetatív módon, például fás dugványozással és bujtással (klónalany) állítunk elő. A szemzés, párosítás és táskás lapozás oltványkészítő (xenovegetatív) módszerek."
      },
      {
        "id": "s0q7",
        "type": "single",
        "prompt": "Mi alapján osztályozzuk a csemetéket a későbbi felhasználáshoz?",
        "options": [
          "gyökérnyak átmérő",
          "gyökerek száma",
          "a csemete hossza",
          "hajtásszám"
        ],
        "correct": [
          0
        ],
        "explanation": "A csemeték osztályozásának alapja a gyökérnyak átmérője (pl. 3–5 mm, 6–9 mm szemzéshez; 9–12 mm téli kézben oltáshoz; 12 mm felett jellemzően dió)."
      },
      {
        "id": "s0q8",
        "type": "multi",
        "prompt": "Milyen fás dugványtípust választhatunk nehezen gyökeresedő fajhoz?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "ággyűrűs dugvány",
          "fordított dugvány",
          "hajtásdugvány",
          "levéldugvány",
          "szakított dugvány"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "Nehezen gyökeresedő fajoknál az ággyűrűs és a szakított (talpas) fás dugványtípus segíti a gyökeresedést a kedvezőbb anatómiai szerkezet és tartalék tápanyag miatt."
      },
      {
        "id": "s0q9",
        "type": "multi",
        "prompt": "Milyen gyökeresedést serkentő eljárásokat alkalmazhatunk a fás dugványokhoz?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "rügyek eltávolítása",
          "hosszanti bemetszés",
          "felszíni bemetszés (a fás részekbe is vágva)",
          "lombtalanítás"
        ],
        "correct": [
          1,
          2
        ],
        "explanation": "A hosszanti és a felszíni bemetszés (a fás részekbe is vágva) oldja a fizikai gátakat (pl. szklerenchima gyűrű) és fokozza a hormonfelvételt, valamint a kallusz- és gyökérképződést."
      },
      {
        "id": "s0q10",
        "type": "single",
        "prompt": "Hány levelet szokás meghagyni hajtásdugványokon?",
        "options": [
          "egyet sem",
          "2–3 levelet",
          "6–7 levelet",
          "az összeset"
        ],
        "correct": [
          1
        ],
        "explanation": "A hajtásdugvány tetején általában 2–3 (fajtától függően max. 3–5) levelet hagyunk meg, hogy legyen fotoszintézis, de ne legyen túl nagy a párologtató felület."
      },
      {
        "id": "s0q11",
        "type": "single",
        "prompt": "Miért használunk kis mennyiségű vízadagokat a dugványiskola öntözésénél a gyökeresedésig?",
        "options": [
          "ne hűtse le a talajt",
          "tömörítse a talajt",
          "a talajművelés könnyítésére",
          "beiszapolásra"
        ],
        "correct": [
          0
        ],
        "explanation": "A gyökeresedéshez meleg, levegős közegre van szükség; a túl nagy egyszeri vízadag lehűti a talajt és rontja a levegőzöttséget."
      },
      {
        "id": "s0q12",
        "type": "single",
        "prompt": "Hogyan vágjuk a fás dugványokat?",
        "options": [
          "alapi részen ferdén a rügy alatt, fent a rügy felett bárhogy",
          "mindkét végén ferdén vágjuk meg",
          "alapi részen a rügy alatt egyenes metszlappal, fent rügy felett ferdén"
        ],
        "correct": [
          2
        ],
        "explanation": "A fás dugvány alapi részén a rügy alatt egyenes metszlapot vágunk, a felső végén pedig a rügy felett ferdén (így a polaritás is egyértelmű, és a víz lefolyik a felső rügytől)."
      },
      {
        "id": "s0q13",
        "type": "single",
        "prompt": "Hány %-os IVS tartalmú gyökeresedést serkentő szert használunk a nehezen gyökeresedő fajoknál?",
        "options": [
          "2 %",
          "0,4 %",
          "0,1 %",
          "1 %"
        ],
        "correct": [
          1
        ],
        "explanation": "Könnyen gyökeresedő fajoknál 0,2%-os, míg nehezen gyökeresedő fajoknál 0,4%-os indol-vajsav (IVS) koncentrációt alkalmazunk."
      },
      {
        "id": "s0q14",
        "type": "multi",
        "prompt": "Milyen közegeket használunk a hajtásdugványok gyökeresedésekor?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "talaj",
          "tőzeg",
          "homok",
          "trágya",
          "agyag"
        ],
        "correct": [
          1,
          2
        ],
        "explanation": "A hajtásdugványozás közege fertőzésmentes, laza, levegős anyag: leggyakrabban homok, tőzeg, perlit és ezek keverékei."
      },
      {
        "id": "s0q15",
        "type": "multi",
        "prompt": "Milyen módon óvhatjuk meg a hajtásdugványok leveleit a gyökeresedés folyamán?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "vízpermetezéssel",
          "fűtéssel",
          "öntözéssel",
          "a levelek eltávolításával",
          "fólia takarással"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "A levelek turgorának megőrzését és hűtését víz-/ködpermetezéssel, valamint fóliatakarással (magas páratartalom fenntartásával) és árnyékolással biztosítjuk."
      },
      {
        "id": "s0q16",
        "type": "single",
        "prompt": "Milyen gyakorisággal és szórásidővel permetezzük a vizet a hajtásdugványokra a gyökeresedés után?",
        "options": [
          "ritkán, rövid ideig",
          "ritkán, hosszú ideig",
          "gyakran, rövid ideig",
          "gyakran, hosszú ideig"
        ],
        "correct": [
          1
        ],
        "explanation": "Gyökeresedés előtt gyakran, rövid ideig permetezünk (párásítás, levélhűtés), a gyökeresedés után viszont ritkábban, hosszabb ideig, hogy a gyökérzóna kapjon elegendő vizet és a növény edződjön."
      },
      {
        "id": "s0q17",
        "type": "single",
        "prompt": "Melyik szaporítási módot ábrázolja a kép?",
        "diagram": "t_szemzes",
        "options": [
          "szemzés",
          "fás dugványozás",
          "hajtásdugványozás",
          "bujtás"
        ],
        "correct": [
          0
        ],
        "explanation": "Az ábra a T-szemzés lépéseit mutatja: T alakú héjbemetszés, szempajzs behelyezése, lekötözés, majd tavaszi szemre metszés és a nemes kihajtása."
      },
      {
        "id": "s0q18",
        "type": "single",
        "prompt": "Melyik a kakukktojás?",
        "options": [
          "dugványozás",
          "bujtás",
          "sarjak leválasztása",
          "oltás és szemzés",
          "tőosztás"
        ],
        "correct": [
          3
        ],
        "explanation": "A dugványozás, bujtás, sarjak leválasztása és a tőosztás mind autovegetatív módszerek (saját gyökérregenerációval), míg az oltás és szemzés xenovegetatív szaporítás."
      },
      {
        "id": "s0q19",
        "type": "single",
        "prompt": "Hogyan tároljuk a kitermelt alanycsemetéket télen?",
        "options": [
          "szabadföldön",
          "5 °C körül hűtőtárolóban",
          "fűtött fóliasátorban",
          "fagyasztóban"
        ],
        "correct": [
          1
        ],
        "explanation": "A kitermelt alanycsemetéket nyugalomban tartva, kiszáradástól védve 3–5 °C (kb. 5 °C) körüli hűtőtárolóban, pincében vagy veremben tároljuk."
      },
      {
        "id": "s0q20",
        "type": "single",
        "prompt": "Milyen szaporítási módot ábrázol a kép?",
        "diagram": "hajtasdugvany",
        "options": [
          "hajtásdugványozás",
          "fás dugványozás",
          "szemzés",
          "bujtás"
        ],
        "correct": [
          0
        ],
        "explanation": "Az ábra a hajtásdugvány készítését mutatja: az alsó levelek eltávolítását és a felső, meghagyott levelek kurtítását (felezését) a párologtatás csökkentésére."
      }
    ]
  },
  {
    "id": "set-1",
    "number": 1,
    "badge": "1. feladatsor",
    "title": "Faiskolai alapok, üzemtan és szabályozás",
    "subtitle": "Faiskolai részfolyamatok, specializáció, létesítési feltételek, területválasztás és kereskedelem",
    "sources": [
      "1. óra",
      "Tételek 1–3, 49–51"
    ],
    "questions": [
      {
        "id": "s1q1",
        "type": "single",
        "prompt": "Mi a faiskola meghatározása a tananyag szerint?",
        "options": [
          "Üvegházi dísznövények és zöldségpalánták hajtatására szolgáló üzem",
          "Szabadföldi fás növények szaporításával és nevelésével foglalkozó üzem",
          "Kizárólag erdészeti csemeték vetőmag-előállítására kijelölt telep",
          "Kész gyümölcs- és díszfaoltványok kiskereskedelmi raktározó telepe"
        ],
        "correct": [
          1
        ],
        "explanation": "A faiskola szabadföldi fás növények (gyümölcs, szőlő, díszfák, díszcserjék, erdei fák) szaporításával és nevelésével foglalkozó kertészeti üzem."
      },
      {
        "id": "s1q2",
        "type": "order",
        "prompt": "Állítsa helyes technológiai sorrendbe a faiskolai termesztés fő részfolyamatait (fent a kiinduló lépés):",
        "options": [
          [
            "Csemetenevelés",
            "Szaporítóanyag-termesztés",
            "Késztermék-előállítás",
            "Értékesítés"
          ],
          [
            "Szaporítóanyag-termesztés",
            "Csemetenevelés",
            "Késztermék-előállítás",
            "Értékesítés"
          ],
          [
            "Szaporítóanyag-termesztés",
            "Késztermék-előállítás",
            "Csemetenevelés",
            "Értékesítés"
          ]
        ],
        "correct": [
          1
        ],
        "explanation": "A négy egymásra épülő részfolyamat: 1. Szaporítóanyag-termesztés (alapanyag), 2. Csemetenevelés (félkész növényanyag), 3. Késztermék-előállítás (készáru), 4. Értékesítés."
      },
      {
        "id": "s1q3",
        "type": "multi",
        "prompt": "Mely irányzatok tartoznak a faiskolák funkcionális specializálódása közé?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Mikroszaporító labor és üzem",
          "Rhododendronok és hangafélék",
          "Karácsonyfa-termesztés",
          "Vízinövények és évelők",
          "Oltványiskola"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "A mikroszaporító üzem és az oltványiskola funkcionális specializáció, míg a rhododendronok, a karácsonyfa és a vízinövények fajcsoport szerinti tagozódást jelentenek."
      },
      {
        "id": "s1q4",
        "type": "single",
        "prompt": "Melyik állítás NEM igaz a szemzőhajtás- és oltóvessző-termő törzsültetvényekre?",
        "options": [
          "Kizárólag a vegetatív növényi szerveket hasznosítják róluk",
          "Szigorú fajtaazonossági és növény-egészségügyi kontroll alatt állnak",
          "A szaporítóanyag-termesztés részfolyamatához tartoznak",
          "A terméshozás kívánatos a vetőmagok párhuzamos gyűjtése miatt"
        ],
        "correct": [
          3
        ],
        "explanation": "A szemzőhajtás- és oltóvessző-termő törzsültetvényeken tilos a gyümölcstermés meghagyása: csak a vegetatív szerveket (hajtás, vessző) használjuk."
      },
      {
        "id": "s1q5",
        "type": "single",
        "prompt": "Mi a fő terméke a magiskolának a faiskolai részfolyamatok rendszerében?",
        "options": [
          "Magcsemete",
          "Suháng",
          "Szemzőhajtás",
          "Vetőmag"
        ],
        "correct": [
          0
        ],
        "explanation": "A magiskola a csemetenevelés termesztőterülete, terméke a magonc vagy magcsemete (félkész növényanyag)."
      },
      {
        "id": "s1q6",
        "type": "multi",
        "prompt": "Mely feltételek kötelezőek hazánkban egy árutermelő gyümölcsfaiskola létesítéséhez?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Legalább 10 hektáros összefüggő üzemi terület megléte",
          "A vezető rendelkezzen megfelelő kertészeti szakvégzettséggel",
          "Állami vagy önkormányzati tulajdoni hányad bevonása",
          "A szaporított fajtákhoz a fajtajogosult írásbeli engedélye",
          "Közvetlen szomszédság egy termő gyümölcsültetvénnyel"
        ],
        "correct": [
          1,
          3
        ],
        "explanation": "Árutermelő faiskolához hatósági engedély, kertészeti szakvégzettség, alkalmas terület, igazolt származás, Nemzeti Fajtajegyzékben szereplő fajták és a fajtajogosult engedélye kell."
      },
      {
        "id": "s1q7",
        "type": "single",
        "prompt": "Melyik szabály vonatkozik a házi faiskolákra Magyarországon?",
        "options": [
          "Teljesen mentesülnek minden nyilvántartási és bejelentési kötelezettség alól",
          "Engedély nélkül értékesíthetnek szabadgyökerű oltványt helyi piacon",
          "Saját célra termelnek, de bejelentéskötelesek a hatóság felé",
          "Kizárólag dísznövények és évelők szaporítását végezhetik"
        ],
        "correct": [
          2
        ],
        "explanation": "A házi faiskolák csak saját célra állítanak elő ültetési anyagot, és bejelentéskötelesek a hatóság felé (hely, terület, mennyiség, telepítendő ültetvény nagysága)."
      },
      {
        "id": "s1q8",
        "type": "single",
        "prompt": "Mekkora izolációs távolság szükséges vírusmentes törzsültetvény és faiskola létesítésekor?",
        "options": [
          "Almatermésűeknél 100 m, csonthéjasoknál 300 m",
          "Almatermésűeknél 500 m, csonthéjasoknál 1000 m",
          "Almatermésűeknél 250 m, csonthéjasoknál 500 m",
          "Almatermésűeknél 1000 m, csonthéjasoknál 1500 m"
        ],
        "correct": [
          1
        ],
        "explanation": "Vírusmentes törzsültetvény és faiskola létesítésekor az előírt izolációs távolság almatermésűeknél 500 m, csonthéjasoknál 1000 m."
      },
      {
        "id": "s1q9",
        "type": "multi",
        "prompt": "Mely területek KERÜLENDŐK faiskola létesítésekor?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Középkötött, mély rétegű vályogtalajok",
          "3%-nál kisebb lejtésű, nyílt táblák",
          "Mély fekvésű, fagyzugos területek",
          "Friss erdőirtás vagy kivágott gyümölcsös helye",
          "Kalászos gabona elővetemény utáni területek"
        ],
        "correct": [
          2,
          3
        ],
        "explanation": "A mély fekvésű területek a fagyveszély, az erdőirtás, szőlő és gyümölcsös helye pedig a gyökérparazita gombák és a talajuntság miatt kerülendő."
      },
      {
        "id": "s1q10",
        "type": "single",
        "prompt": "Legfeljebb mekkora lejtésű terület felel meg általában faiskola létesítésére?",
        "options": [
          "10–12% alatt",
          "8–10% alatt",
          "6–8% alatt",
          "3–5% alatt"
        ],
        "correct": [
          3
        ],
        "explanation": "A talajerózió és a tápanyag-kimosódás elkerülésére 3–5% alatti (mag- és oltványiskolánál max. 2–3%-os) lejtésű terület alkalmas."
      },
      {
        "id": "s1q11",
        "type": "single",
        "prompt": "Mikor kerülnek a csemeték az erősítőiskolába?",
        "options": [
          "Ha egy év után még túl gyengék, ezért egy plusz évet nevelik őket",
          "Minden szemzett oltványt kötelezően itt teleltetnek kitermelés előtt",
          "Kizárólag vírusfertőzött egyedek hőkezelésére szolgál az ültetés előtt",
          "Csak konténeres örökzöldek átcserepezéséhez használják a második évben"
        ],
        "correct": [
          0
        ],
        "explanation": "Ha a magonc, bujtvány vagy dugvány egy év után nem elég erős, az erősítőiskolában még egy évet nevelik (iskolázás), így lesz belőle iskolázott csemete."
      },
      {
        "id": "s1q12",
        "type": "single",
        "prompt": "Mi a fő különbség a faiskolai lerakat és a faiskolai áruda között?",
        "options": [
          "A lerakat nagybani, az áruda kizárólag csomagküldő értékesítést folytat",
          "A lerakat csak díszfákat, az áruda csak gyümölcsfákat értékesít",
          "A lerakat szezonális, az áruda állandó értékesítőhely",
          "A lerakatban csak konténeres, az árudában csak szabadgyökerű áru kapható"
        ],
        "correct": [
          2
        ],
        "explanation": "A faiskolai lerakat időszakos (ősz, kora tavasz, főleg szabadgyökerű áruval), míg a faiskolai áruda állandó, helyben elkülönített értékesítő rész."
      },
      {
        "id": "s1q13",
        "type": "single",
        "prompt": "Melyik értékesítési forma gyűjti össze több termelő növényeit egy központi telephelyen, végzi az ápolásukat, és értékesíti azokat viszonteladóknak?",
        "options": [
          "Faiskolai lerakat",
          "Kertészeti áruház",
          "Cash and carry",
          "Csomagküldő szolgálat"
        ],
        "correct": [
          2
        ],
        "explanation": "A 'Cash and carry' nagybani értékesítési forma, amely több termelő áruját egy központi telephelyen gyűjti össze, ápolja és értékesíti a termelő helyett."
      },
      {
        "id": "s1q14",
        "type": "single",
        "prompt": "Melyik a kakukktojás a késztermék-előállítás (3. részfolyamat) termesztőterületei között?",
        "options": [
          "Edényes telep",
          "Oltványiskola",
          "Nevelőtáblák",
          "Magiskola"
        ],
        "correct": [
          3
        ],
        "explanation": "Az oltványiskola, a nevelőtáblák és az edényes telep a késztermék-előállítás területei; a magiskola a csemetenevelés (2. részfolyamat) része."
      },
      {
        "id": "s1q15",
        "type": "single",
        "prompt": "Miért növelik 3–5 évente a sorfák és parkfák térállását a nevelőtáblákon?",
        "options": [
          "A törzsmagasság 150 cm alatt tartása és a metszés kiváltása miatt",
          "A törzs folyamatos napfényhez szoktatása és a napégés elkerülése miatt",
          "A gyökérzet 25 cm-nél mélyebbre hatolásának megakadályozása miatt",
          "Kizárólag a lombtrágyázás gépi kivitelezhetőségének biztosítása miatt"
        ],
        "correct": [
          1
        ],
        "explanation": "A nagyobb térállás miatt a törzset folyamatosan éri a napfény; ennek hiányában kiültetés után a törzs megégne és a háncs elhalna."
      },
      {
        "id": "s1q16",
        "type": "single",
        "prompt": "Melyik állítás igaz a magyar gyümölcs-faiskolai termelés szerkezetére?",
        "options": [
          "A termelés zöme magánfaiskolákban folyik (5% alatti állami)",
          "Az 1 hektár alatti üzemek adják a teljes termelés mintegy 70%-át",
          "A pályázati rendszer teljesen megszüntette a kereslethullámzást",
          "A termelés több mint felét állami gazdaságok állítják elő"
        ],
        "correct": [
          0
        ],
        "explanation": "A gyümölcs-faiskolai termelés túlnyomó része magánfaiskolákban folyik (állam < 5%), a termelés ~70%-át az 1 ha-nál nagyobb üzemek adják, a pályázatok pedig kereslethullámzást okozhatnak."
      },
      {
        "id": "s1q17",
        "type": "single",
        "prompt": "Mely időpont után engedélyezi a NÉBIH a lombhullató faiskolai áruk kitermelését?",
        "options": [
          "Szeptember 15. után",
          "December 1. után",
          "November 15. után",
          "Október 15. után"
        ],
        "correct": [
          3
        ],
        "explanation": "A NÉBIH előírása szerint lombhullatóknál október 15. után kezdhető meg a kitermelés (biológiailag minél közelebb a természetes lombhulláshoz)."
      },
      {
        "id": "s1q18",
        "type": "multi",
        "prompt": "Mely állítások igazak a vermelőre?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Az áru a talajszint felett részben takartan áll benne",
          "Kizárólag vetőmagok többéves tárolására használják",
          "Megvédi a szabadgyökerű áru gyökérzetét a kiszáradástól",
          "Köpenyhűtéssel tartja 0 °C alatt a gyökérzónát",
          "Kitermelés után csak 24 óra szikkasztással kerül bele az áru"
        ],
        "correct": [
          0,
          2
        ],
        "explanation": "A vermelőben a szabadgyökerű áru a talajszint felett részben takartan áll, ami védi a kiszáradástól; az oltványokat kitermelés után 1 órán belül vermelőbe kell vinni."
      },
      {
        "id": "s1q19",
        "type": "single",
        "prompt": "Melyik szaporítási munkaműveletet ábrázolja a rajz?",
        "diagram": "fasdugvany_vagas",
        "options": [
          "Hajtásdugvány leveleinek kurtítása",
          "Szemre metszés tavaszi munkaművelete",
          "Fás dugvány metszlapjainak kialakítása",
          "Angolnyelves párosítás előkészítése"
        ],
        "correct": [
          2
        ],
        "explanation": "Az ábra a 15–30 cm-es fás dugvány helyes vágását mutatja: alul rügy alatt egyenes, felül rügy felett ferde metszlappal."
      },
      {
        "id": "s1q20",
        "type": "single",
        "prompt": "Melyik faiskolai nevelési eljárást ábrázolja az alábbi séma?",
        "diagram": "knipp_fa",
        "options": [
          "Knipp-fa nevelése",
          "Légbujtás kialakítása",
          "Feltöltéses bujtás",
          "Vesszőfektetéses szaporítás"
        ],
        "correct": [
          0
        ],
        "explanation": "A rajz a törzsmegújított (Knipp-) fa nevelését mutatja: az egyéves oltvány visszavágásával szélesebb szögállású, korán termőre forduló oldalágak alakulnak ki."
      }
    ]
  },
  {
    "id": "set-2",
    "number": 2,
    "badge": "2. feladatsor",
    "title": "Ivaros szaporítás, magtermesztés és plantázsok",
    "subtitle": "Ivaros vs. ivartalan biológia, magforrások, plantázstípusok, gyümölcsszüret és magtárolás",
    "sources": [
      "2. óra",
      "Tételek 4, 11–13"
    ],
    "questions": [
      {
        "id": "s2q1",
        "type": "single",
        "prompt": "Mi a lényegi különbség a növényi szaporodás és a szaporítás között?",
        "options": [
          "A szaporodás ivartalan, a szaporítás kizárólag ivaros folyamat",
          "A szaporodás természetes folyamat, a szaporítás emberi tevékenység",
          "A szaporodás fás növényeknél, a szaporítás lágyszárúaknál értelmezhető",
          "A szaporodás klónt hoz létre, a szaporítás mindig populációt ad"
        ],
        "correct": [
          1
        ],
        "explanation": "A szaporodás természetes biológiai folyamat, míg a szaporítás termesztési célú emberi tevékenység a szaporodási és regenerációs folyamatok hasznosításával."
      },
      {
        "id": "s2q2",
        "type": "multi",
        "prompt": "Mely maggal történő szaporításmódok adnak az anyanövénnyel azonos genomú utódokat?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Ivaros úton képződött mag",
          "Apomiktikus mag",
          "Idegentermékenyüléssel képződött mag",
          "Szomatikus embriogenezissel létrehozott mesterséges mag"
        ],
        "correct": [
          1,
          3
        ],
        "explanation": "Az apomiktikus mag (megtermékenyítés nélkül, pl. nucelláris embrió) és a szomatikus embriogenezis (mesterséges mag) egyaránt az anyanövénnyel azonos genetikai állományt ad."
      },
      {
        "id": "s2q3",
        "type": "multi",
        "prompt": "Melyek az ivaros szaporítás fő kertészeti előnyei?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Egyetlen kiemelt genotípus 100%-os változtatás nélküli megőrzése",
          "Magnélküli fajták (pl. füge, egyes szőlők) biztonságos szaporítása",
          "Nagyobb populációs elaszticitás a környezeti hatásokkal szemben",
          "A juvenilis szakasz teljes átugrása a gyorsabb termőre fordulásért",
          "Több fajnál (alma, citrusfélék) a magoncok vírusmentessége"
        ],
        "correct": [
          2,
          4
        ],
        "explanation": "Az ivaros szaporítás olcsó tömegszaporítás, nagyobb a populáció elaszticitása, és több fajnál (pl. alma, citrusfélék) a szűk köldökjáraton nem jut át a vírus."
      },
      {
        "id": "s2q4",
        "type": "single",
        "prompt": "A magtermesztés genetikai alapjaira melyik állítás NEM igaz?",
        "options": [
          "Homozigóta anyanövény adott tulajdonságra homogén utódokat ad",
          "A pollenadó befolyásolja a mag minőségét és a csemete tulajdonságait",
          "Az öntermékeny fák magoncai mindig erősebbek az idegenmegporzottaknál",
          "Az öntermékenyülés beltenyésztéses leromlást eredményezhet"
        ],
        "correct": [
          2
        ],
        "explanation": "Elterjedt tévhit, hogy az öntermékeny fák magoncai jobbak/homogénebbek: gyakran beltenyésztéses leromlást mutatnak, míg az idegen megporzás erős és homogén magoncpopulációt adhat."
      },
      {
        "id": "s2q5",
        "type": "order",
        "prompt": "Állítsa növekvő szabályozhatósági sorrendbe a fás növények magforrásait (fent a legkevésbé szabályozott):",
        "options": [
          [
            "Természetes állományok",
            "Kijelölt állományok, hagyásfák",
            "Magtermő ültetvények"
          ],
          [
            "Magtermő ültetvények",
            "Kijelölt állományok, hagyásfák",
            "Természetes állományok"
          ],
          [
            "Kijelölt állományok, hagyásfák",
            "Természetes állományok",
            "Magtermő ültetvények"
          ]
        ],
        "correct": [
          0
        ],
        "explanation": "1. Természetes állományok (nem szabályozható), 2. Kijelölt állományok és hagyásfák (fenotípus és egészség ellenőrizhető), 3. Magtermő ültetvények (genetikai összetétel és egészség is szabályozható)."
      },
      {
        "id": "s2q6",
        "type": "single",
        "prompt": "Melyik magplantázst létesítik utódvizsgálati eredmények alapján meghatározott megporzási rendszerrel?",
        "options": [
          "Hagyásfa-állomány",
          "Szelektált plantázs",
          "Közönséges magoncplantázs",
          "Elit plantázs"
        ],
        "correct": [
          3
        ],
        "explanation": "Az elit plantázs utódvizsgálati eredmények alapján meghatározott összetételű és megporzási rendszerű (hibrid, öntermékenyülő vagy 50–100 klónos pánmiktikus)."
      },
      {
        "id": "s2q7",
        "type": "single",
        "prompt": "Miből telepítik a szelektált magplantázst?",
        "options": [
          "Kiváló fenotípusú anyanövények vegetatív szaporulatából",
          "Kiváló fenotípusú anyanövények magoncaiból",
          "Utódvizsgált pánmiktikus klónok F1 hibrid magvaiból",
          "Természetes parkállományból gyűjtött csemetékből"
        ],
        "correct": [
          0
        ],
        "explanation": "A közönséges magoncplantázst kiváló fenotípusú anyanövények magoncaiból, a szelektált plantázst pedig vegetatív szaporulatukból létesítik."
      },
      {
        "id": "s2q8",
        "type": "single",
        "prompt": "Miért érdemes sajátgyökerű ültetési anyagot választani magtermő ültetvény létesítésekor?",
        "options": [
          "Mert a sajátgyökerű fák soha nem igényelnek növényvédelmet",
          "Mert a virágzó alany-sarjak idegen pollent adhatnak",
          "Mert az oltott fák magvai elveszítik csírázóképességüket",
          "Mert így nem szükséges betartani az izolációs távolságot"
        ],
        "correct": [
          1
        ],
        "explanation": "Az alany sarjai virágzó állapotban idegen pollen immigrációjának veszélyét jelentik, ezért sajátgyökerű anyagot vagy jól megkülönböztethető alanyt (pl. vöröslevelű) alkalmaznak."
      },
      {
        "id": "s2q9",
        "type": "single",
        "prompt": "Mekkora izolációs távolság szükséges idegentermékenyülő fajok magtermő ültetvényénél?",
        "options": [
          "100 m",
          "250 m",
          "500 m",
          "1000 m"
        ],
        "correct": [
          3
        ],
        "explanation": "Idegentermékenyülő fajok magtermő ültetvényénél 1000 m izolációs távolság szükséges a potenciális idegen pollenadók és a vírusfertőzés kizárására."
      },
      {
        "id": "s2q10",
        "type": "multi",
        "prompt": "Mely két tápelem ellátottsága kiemelt jelentőségű a magtermő ültetvényekben?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Kálium (K)",
          "Foszfor (P)",
          "Nitrogén (N)",
          "Nátrium (Na)",
          "Klór (Cl)"
        ],
        "correct": [
          0,
          1
        ],
        "explanation": "A magtermő ültetvények tápanyag-gazdálkodásában a talajvizsgálatokra alapozott kálium- (K) és foszforellátottság (P) kiemelt jelentőségű."
      },
      {
        "id": "s2q11",
        "type": "single",
        "prompt": "Milyen metszésmódot alkalmaznak a magtermő ültetvényben a korona kialakítása után?",
        "options": [
          "Erős korona-visszametszést",
          "Évenkénti tőkefejre vágást",
          "Csak ritkító metszést",
          "Rendszeres sövénynyírást"
        ],
        "correct": [
          2
        ],
        "explanation": "A korona kialakítása után a magtermő ültetvényben csak ritkító metszést végeznek, és rendszeresen eltávolítják a tősarjakat."
      },
      {
        "id": "s2q12",
        "type": "single",
        "prompt": "Melyik állítás igaz a magtermesztési célú gyümölcsszüretre és feldolgozásra?",
        "options": [
          "Az erjedés kerülendő, kivéve a vadalma és vadkörte húsának puhítását",
          "A húsos terméseket feldolgozás előtt 10–14 napig érlelik melegben",
          "Az etilénes érésgyorsítás növeli a vetőmag csírázóképességét",
          "A dió és a mandula magburkát mindig savas maratással távolítják el"
        ],
        "correct": [
          0
        ],
        "explanation": "Etilénes érésgyorsítás nem ajánlott, a lédús terméseket 1–2 napon belül feldolgozzák, és az erjedés kerülendő (kivétel a vadalma és vadkörte gyümölcshúsának puhítása)."
      },
      {
        "id": "s2q13",
        "type": "single",
        "prompt": "Milyen érettségi állapotban gyűjtik a vadrózsa (csipkebogyó) termését magnyerés céljából?",
        "options": [
          "Kora nyáron, zöld állapotban",
          "Viaszérésben, augusztus–szeptemberben",
          "Dércsípett állapotban, decemberben",
          "Áttelelés után, kora tavasszal"
        ],
        "correct": [
          1
        ],
        "explanation": "A vadrózsa termését viaszérésben (VIII–IX.) gyűjtik; ekkor a terméshús is értékesíthető, és a mag előkészítése kedvezőbb."
      },
      {
        "id": "s2q14",
        "type": "single",
        "prompt": "Melyik a kakukktojás a rövid életű magvak (néhány nap–hónap csírázóképesség) között?",
        "options": [
          "Nyár (Populus)",
          "Fűz (Salix)",
          "Akác (Robinia)",
          "Juhar (Acer)",
          "Szil (Ulmus)"
        ],
        "correct": [
          2
        ],
        "explanation": "A tavasszal/kora nyáron érő nyár, fűz, juhar és szil magvai rövid életűek, míg a kemény maghéjú fajok (pl. pillangósok/akác) hosszú élettartamúak (akár évtizedekig)."
      },
      {
        "id": "s2q15",
        "type": "single",
        "prompt": "Milyen feltételekkel tárolják a hűtést igénylő faiskolai vetőmagok többségét hűtött tárolóban?",
        "options": [
          "-18 °C-on, 35–40% mag-nedvességtartalommal",
          "10–15 °C-on, 20–25% mag-nedvességtartalommal",
          "1–5 °C-on, 3–8% mag-nedvességtartalommal",
          "18–22 °C-on, 15–18% mag-nedvességtartalommal"
        ],
        "correct": [
          2
        ],
        "explanation": "Hűtött magtárolóban jellemzően 3–8% nedvességtartalmú magvakat tárolnak 1–5 °C-on, 20–65% relatív páratartalom mellett."
      },
      {
        "id": "s2q16",
        "type": "multi",
        "prompt": "Mely nemzetségek magvai igényelnek nyirkos, hideg (0–10 °C) tárolást?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Quercus",
          "Amorpha",
          "Tilia",
          "Robinia",
          "Corylus"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "A kiszáradásra érzékeny, rövid életű magvak – például Quercus (tölgy), Corylus (mogyoró), Acer saccharinum – nyirkos, hideg (0–10 °C) tárolást igényelnek."
      },
      {
        "id": "s2q17",
        "type": "single",
        "prompt": "Melyik kártevő rajzását kell kiemelten figyelembe venni a magvak kelése után a magiskolában?",
        "options": [
          "Cserebogár",
          "Szőlőmoly",
          "Kaliforniai pajzstetű",
          "Almamoly"
        ],
        "correct": [
          0
        ],
        "explanation": "A magvak kelése után a legveszélyesebb kártevő a cserebogár (és lárvái), ezért rajzását és talajvédelmét kiemelten figyelembe kell venni."
      },
      {
        "id": "s2q18",
        "type": "single",
        "prompt": "Milyen anyaggal keverik gyakran a légmentesen zárt tartályban tárolt vetőmagokat a nedvesedés ellen?",
        "options": [
          "Talkumporral",
          "Mészporral",
          "Tőzegmohával",
          "Szilikagéllel"
        ],
        "correct": [
          3
        ],
        "explanation": "Légmentesen lezárt tartályokban (5–8% opt. nedvességtartalom) disszikánsokkal – például kobalt-kloriddal kezelt szilikagéllel – akadályozzák meg a magvak nedvesedését."
      },
      {
        "id": "s2q19",
        "type": "single",
        "prompt": "Melyik faiskolai létesítmény sematikus metszetét ábrázolja a rajz?",
        "diagram": "retegezogodor",
        "options": [
          "Bujtvány-anyatelep bakhátolása",
          "Rétegezőgödör",
          "Emelt ágyásos magvetés",
          "Konténeres vízbegyűjtő akna"
        ],
        "correct": [
          1
        ],
        "explanation": "Az ábra a pocokhálóval kibélelt rétegezőgödröt mutatja, váltakozó rétegzőközeg- és magrétegekkel, felül közeggel lezárva."
      },
      {
        "id": "s2q20",
        "type": "single",
        "prompt": "Melyik vegetatív szaporítási eljárás látható az ábrán?",
        "diagram": "kozonseges_bujtas",
        "options": [
          "Közönséges bujtás",
          "Feltöltéses bujtás",
          "Fejbujtás",
          "Légbujtás"
        ],
        "correct": [
          0
        ],
        "explanation": "A rajz a közönséges bujtást mutatja: az anyanövény egy vesszőjét leívelik a talajba, rögzítik, majd a meggyökeresedett egyedet leválasztják."
      }
    ]
  },
  {
    "id": "set-3",
    "number": 3,
    "badge": "3. feladatsor",
    "title": "Magvizsgálat, magnyugalom és magcsemete-nevelés",
    "subtitle": "ISTA magvizsgálatok, TTC-próba, magnyugalmi típusok, rétegezés és szabadföldi magiskola",
    "sources": [
      "2. óra",
      "Tételek 14–15"
    ],
    "questions": [
      {
        "id": "s3q1",
        "type": "single",
        "prompt": "Melyik nemzetközi szervezet szabályai alapján végzik a hivatalos magvizsgálatokat?",
        "options": [
          "UPOV",
          "ISTA",
          "ENA",
          "OMMI"
        ],
        "correct": [
          1
        ],
        "explanation": "A vetőmagok vizsgálatát a Magvizsgálók Nemzetközi Egyesülete (ISTA) által kidolgozott szabványos módszerek alapján végzik."
      },
      {
        "id": "s3q2",
        "type": "single",
        "prompt": "Mekkora tisztaságot írnak elő az elsőosztályú gyümölcstermő vetőmagoknál (vadkörte kivételével)?",
        "options": [
          "75%",
          "90%",
          "85%",
          "98%"
        ],
        "correct": [
          3
        ],
        "explanation": "Elsőosztályú gyümölcstermő vetőmagoknál (kivéve a vadkörtét) a megkövetelt tisztaság 98 tömeg%."
      },
      {
        "id": "s3q3",
        "type": "single",
        "prompt": "Miért alkalmazzák a 103 °C-os (17 órás) szárítást az olajos magvak víztartalom-vizsgálatánál?",
        "options": [
          "A maghéj mechanikai szétrepedésének megelőzésére",
          "A keményítő cukorrá alakulásának lassítására",
          "Az olajtartalom elpárolgásának elkerülésére",
          "A magvak utóérésének felgyorsítására"
        ],
        "correct": [
          2
        ],
        "explanation": "A szokásos 130 °C (1–4 óra) helyett az olajos magvakat 103 °C-on 17 órán át szárítják, hogy az illékony olajok ne párologjanak el és ne hamisítsák meg a mérést."
      },
      {
        "id": "s3q4",
        "type": "single",
        "prompt": "Mit mutat ki a TTC-próba a magvizsgálat során?",
        "options": [
          "Az élő szövetek életképességét",
          "A magvak vírusmentességét",
          "A maghéj vízáteresztő képességét",
          "A magvak fajtaazonosságát"
        ],
        "correct": [
          0
        ],
        "explanation": "A TTC-teszt biokémiai életképességi vizsgálat: az élő szövetek légzési enzimjei hatására a TTC vörösre színeződik. Fémzárolt vetőmag kereskedelmi forgalomba hozatalánál elvégzendő."
      },
      {
        "id": "s3q5",
        "type": "multi",
        "prompt": "Mely módszerek tartoznak a GYORS (üzemi) életképességi vizsgálatok közé?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Röntgenográfia",
          "Kimetszett embrió vizsgálata",
          "TTC-próba",
          "Töréspróba",
          "Úsztatási próba"
        ],
        "correct": [
          3,
          4
        ],
        "explanation": "A gyors életképességi vizsgálatok a töréspróba, a felmetszés és az úsztatási próba; a TTC, a röntgenográfia és a kimetszett embrió laboratóriumi vizsgálatok."
      },
      {
        "id": "s3q6",
        "type": "single",
        "prompt": "Melyik magnyugalmi típusnál jut be a víz és a gáz a csonthéjon át, de a kemény héj nem engedi a mag kiterjedését?",
        "options": [
          "Fizikai magnyugalom",
          "Mechanikai magnyugalom",
          "Morfológiai magnyugalom",
          "Fiziológiai mélynyugalom"
        ],
        "correct": [
          1
        ],
        "explanation": "Mechanikai magnyugalomnál a vízfelvétel és gázcsere lehetséges, de a megfásodott csonthéj gátolja a duzzadó mag tágulását (rétegezéskor a mikroorganizmusok puhítják fel)."
      },
      {
        "id": "s3q7",
        "type": "single",
        "prompt": "Hogyan szüntethető meg a fizikai magnyugalom?",
        "options": [
          "Kizárólag 1–3 hónapos hideg, nyirkos hűtőtárolással",
          "Hosszú, 18–20 °C-os száraz szobahőmérsékletű tárolással",
          "Többszöri vizes átmosással és a gyümölcshús eltávolításával",
          "Szkarifikálással, koptatással, maratással vagy forrázással"
        ],
        "correct": [
          3
        ],
        "explanation": "A fizikai magnyugalom oka a víz- és gázát nem eresztő maghéj, amelyet szkarifikálással, koptatással, maratással, áztatással, forrázással vagy feltöréssel szüntetnek meg."
      },
      {
        "id": "s3q8",
        "type": "single",
        "prompt": "Melyik magnyugalmi típusra jellemző, hogy a mag leválásakor az embrió még nincs teljesen kifejlődve (pl. Fraxinus, Euonymus)?",
        "options": [
          "Mechanikai magnyugalom",
          "Másodlagos magnyugalom",
          "Morfológiai magnyugalom",
          "Inhibitorok kiváltotta nyugalom"
        ],
        "correct": [
          2
        ],
        "explanation": "Morfológiai magnyugalomnál az embrió még fejletlen a mag leválásakor; magasabb hőmérsékletű nedves periódus során fejeződik be a fejlődése, majd hideghatás követi."
      },
      {
        "id": "s3q9",
        "type": "single",
        "prompt": "Melyik állítás NEM igaz a fiziológiai mélynyugalomra?",
        "options": [
          "Hideghatás nélkül is teljes értékű, erős magoncok fejlődnek",
          "1–3 hónapos hideg, nyirkos, levegős kezeléssel oldható fel",
          "Ősszel érő, mérsékelt övi fás növényeknél gyakori",
          "Közbeni kiszáradás másodlagos magnyugalmat válthat ki"
        ],
        "correct": [
          0
        ],
        "explanation": "Fiziológiai mélynyugalomnál (embriónyugalom) hideghatás nélkül a csírázás elmarad, vagy a csíranövények törpék maradnak."
      },
      {
        "id": "s3q10",
        "type": "single",
        "prompt": "Milyen kezeléssel oldható fel az inhibitorok (fenolok, kumarin, ABS) okozta magnyugalom?",
        "options": [
          "A maghéj mechanikai koptatásával",
          "A terméshús eltávolításával és átmosással",
          "A mag 103 °C-os szárításával",
          "50%-os alkoholos auxinoldatba mártással"
        ],
        "correct": [
          1
        ],
        "explanation": "A csírázásgátló inhibitorok a terméshúsban és a maghéjban halmozódnak fel; a hús eltávolításával, többszöri átmosással és áztatással távolíthatók el."
      },
      {
        "id": "s3q11",
        "type": "multi",
        "prompt": "Mely helyszíneken végezhető a vetőmagok rétegezése a gyakorlatban?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Fűtött üvegház száraz szaporítóasztalán",
          "Téglafalú hidegágyban vagy rétegezőgödörben",
          "Szabályozott légterű hűtőtárolóban",
          "Takaratlanul, szabad talajfelszínre szórva"
        ],
        "correct": [
          1,
          2
        ],
        "explanation": "Rétegezés történhet rétegezőgödörben, téglafalú hidegágyban, veremben/pince padozatán prizmákban, illetve legegyszerűbben szabályozott légterű hűtőtárolóban."
      },
      {
        "id": "s3q12",
        "type": "single",
        "prompt": "Miért kell többször átforgatni a szabadföldi rétegezőgödörben lévő magvakat?",
        "options": [
          "A magvak nedvességtartalmának 10% alá szárítása miatt",
          "A kemény csonthéj mechanikai összetörése érdekében",
          "A belső felmelegedés és penészedés ellen",
          "A magvak méret szerinti osztályozásának előkészítésére"
        ],
        "correct": [
          2
        ],
        "explanation": "Napsütésben a gödör belső rétege átmelegedhet, amitől idő előtt kicsíráznának a magok, illetve befülledhetnek és penészedhetnek."
      },
      {
        "id": "s3q13",
        "type": "single",
        "prompt": "Mit jelent a magcsemetéknél az '1x0' jelölés?",
        "options": [
          "Egyéves, szabadföldben vetett, kezeletlen magcsemete",
          "Egyéves szemzett alanycsemete",
          "Kétéves iskolázott magonc",
          "Egyéves pikírozott magonc"
        ],
        "correct": [
          3
        ],
        "explanation": "1/0 = egyéves szabadgyökerű magcsemete; 1x0 = egyéves pikírozott magonc (előcsíráztatva, gyököcske visszacsípve az elágazódásért); 1/1 = kétéves iskolázott magonc."
      },
      {
        "id": "s3q14",
        "type": "single",
        "prompt": "Mekkora általában a vetésmélység a szabadföldi magiskolában a mag átmérőjéhez viszonyítva?",
        "options": [
          "A mag átmérőjének 3–4-szerese",
          "A mag átmérőjének 1–1,5-szerese",
          "A mag átmérőjének 6–8-szorosa",
          "A mag átmérőjének 10-szerese"
        ],
        "correct": [
          0
        ],
        "explanation": "A vetésmélység általában a mag átmérőjének 3-szorosa (3–4×): nagyon kötött talajon és tavasszal sekélyebben (2×), könnyű homoktalajon és ősszel mélyebben (4×)."
      },
      {
        "id": "s3q15",
        "type": "order",
        "prompt": "Állítsa növekvő gyökérnyak-átmérő szerinti sorrendbe az alábbi felhasználási kategóriákat (fent a legvékonyabb):",
        "options": [
          [
            "6–9 mm",
            "3–5 mm",
            "9–12 mm",
            "12 mm felett"
          ],
          [
            "12 mm felett",
            "9–12 mm",
            "6–9 mm",
            "3–5 mm"
          ],
          [
            "3–5 mm",
            "6–9 mm",
            "9–12 mm",
            "12 mm felett"
          ]
        ],
        "correct": [
          2
        ],
        "explanation": "3–5 mm: szemzéshez vagy erősítőiskolába; 6–9 mm: szemzéshez, esetleg oltáshoz; 9–12 mm: téli kézben oltáshoz; 12 mm felett: jellemzően dió (12–14 mm)."
      },
      {
        "id": "s3q16",
        "type": "multi",
        "prompt": "Mely fajokat vetik gyakran gyors vastagodásuk miatt közvetlenül az oltványtáblába?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Őszibarack",
          "Vadkörte",
          "Vadalma",
          "Dió",
          "Mandula"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "Az őszibarack és a mandula gyorsan vastagodik: tavaszi (előcsíráztatott) ültetéssel már augusztusra szemezhető méretű csemetét adnak közvetlenül az oltványtáblában."
      },
      {
        "id": "s3q17",
        "type": "single",
        "prompt": "Mikor vetik üveg alá, szaporítóládába sekélyen a fenyőfélék magjait?",
        "options": [
          "November végén, december elején",
          "Június közepén, július elején",
          "Augusztus végén, szeptember elején",
          "Február végén, március elején"
        ],
        "correct": [
          3
        ],
        "explanation": "A fenyőfélék magjait általában február végén, március elején vetik sekélyen szaporítóládába üveg alá, és a párásítás érdekében üveglappal is letakarják."
      },
      {
        "id": "s3q18",
        "type": "single",
        "prompt": "Melyik a kakukktojás a szabadföldi magiskola sorelrendezési módjai között?",
        "options": [
          "Soros vetés",
          "Ikersoros vetés",
          "Ágyásos vetés",
          "Barázdás-ágyásos vetés",
          "T-karos sövény"
        ],
        "correct": [
          4
        ],
        "explanation": "A T-karos kialakítás a fásdugvány-anyanövények nevelési formája; a többi a szabadföldi magiskola vetési elrendezése."
      },
      {
        "id": "s3q19",
        "type": "single",
        "prompt": "Melyik magkezelési módszer metszete látható az ábrán?",
        "diagram": "retegezogodor",
        "options": [
          "Hidegágyas palántanevelés",
          "Rétegezőgödör",
          "Fás dugványok vermelése",
          "Feltöltéses bujtás"
        ],
        "correct": [
          1
        ],
        "explanation": "A rajz a pocokhálóval bélelt rétegezőgödröt ábrázolja, amelyben váltakozva helyezkednek el a rétegzőközeg- és magrétegek."
      },
      {
        "id": "s3q20",
        "type": "single",
        "prompt": "Melyik tavaszi oltványiskolai metszési műveletet ábrázolja a rajz?",
        "diagram": "szemre_metszes",
        "options": [
          "Palástra metszés",
          "Hónaljazás",
          "Szemre metszés",
          "Koronába csípés"
        ],
        "correct": [
          2
        ],
        "explanation": "A szemre metszésnél a nemes szem felett az alanyt ferdén, a szemmel ellentétes oldal felé lejtve vágják le, hogy a víz ne a rügybe folyjon."
      }
    ]
  },
  {
    "id": "set-4",
    "number": 4,
    "badge": "4. feladatsor",
    "title": "Klónbiológia, juvenilitás és vírusmentes rendszer",
    "subtitle": "Topofízis, ciklofízis, kiméra, patogének, törzsültetvények, virológiai tesztek, UPOV és fajtajegyzék",
    "sources": [
      "3. óra",
      "Tételek 5–9"
    ],
    "questions": [
      {
        "id": "s4q1",
        "type": "single",
        "prompt": "Mi a klón meghatározása?",
        "options": [
          "Két tiszta vonal keresztezéséből származó F1 hibrid állomány",
          "Egyetlen egyed ivartalanul szaporított utódainak összessége",
          "Azonos termőhelyről gyűjtött magoncok egyöntetű populációja",
          "Kizárólag merisztématenyésztéssel előállított növények csoportja"
        ],
        "correct": [
          1
        ],
        "explanation": "A klón egyetlen egyed ivartalanul (vegetatívan) szaporított utódainak összessége, amely elvileg az anyanövénnyel azonos genomú."
      },
      {
        "id": "s4q2",
        "type": "single",
        "prompt": "Melyik epigenetikus jelenség okozza, hogy fenyők oldalhajtásából szedett dugvány elterülő vagy törpe habitusú marad?",
        "options": [
          "Ciklofízis",
          "Apomixis",
          "Kimérizmus",
          "Topofízis"
        ],
        "correct": [
          3
        ],
        "explanation": "A topofízis a növényen elfoglalt helyzettől függő eltérés (pl. fenyők csúcs- vs. oldalhajtása), amely fenyőknél egész életükre megmarad."
      },
      {
        "id": "s4q3",
        "type": "single",
        "prompt": "Mit jelent a ciklofízis fogalma?",
        "options": [
          "A kórokozók által kiváltott klorózisos tünetegyüttest",
          "A növényen elfoglalt helyzetből adódó térbeli eltérést",
          "Az egyedfejlődési fázisokból adódó időbeli variabilitást",
          "A kimérák külső és belső sejtrétegeinek szétválását"
        ],
        "correct": [
          2
        ],
        "explanation": "A ciklofízis időbeli, egyedfejlődési fázisokra (embrionális–juvenilis–átmeneti–adult) visszavezethető variabilitás (pl. örökzöldek retinospóra alakja)."
      },
      {
        "id": "s4q4",
        "type": "single",
        "prompt": "Miért mutatnak gyakran reverziót a kiméra fajták (pl. variegata változatok) vízhajtásai?",
        "options": [
          "Mert endogén eredetűek, így a nem mutált belső szövetekből erednek",
          "Mert a vízhajtások generatív rügyekből indulnak növekedésnek",
          "Mert a vízhajtások nem tartalmaznak működő csúcsmerisztémát",
          "Mert a vízhajtások általában szisztémikus vírussal fertőzöttek"
        ],
        "correct": [
          0
        ],
        "explanation": "A kimérák gyakran csak a külső sejtsorokban hordozzák a mutációt: csúcsmerisztémával stabilak, de a belső szövetekből eredő vízhajtások visszaütnek az eredeti tulajdonságra."
      },
      {
        "id": "s4q5",
        "type": "multi",
        "prompt": "Mely jellemzők igazak a növények juvenilis szakaszára?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Bőséges virágzás és korai termésképzés",
          "Nagyobb regenerációs és gyökérképző készség",
          "Reproduktív fázisba való átmenet hiánya",
          "Gyengébb ellenállóság a betegségekkel szemben",
          "Alacsonyabb hajlam járulékos hajtások képzésére"
        ],
        "correct": [
          1,
          2
        ],
        "explanation": "A juvenilis fázisban még nincs virág/termés, de nagyobb a regenerációs készség és a járulékos gyökérképzés hajlama, ezért törzsültetvényben erős metszéssel tartják fenn."
      },
      {
        "id": "s4q6",
        "type": "single",
        "prompt": "Hogyan gyorsítható fel a magoncok maturációja a gyümölcsnemesítésben?",
        "options": [
          "Évenkénti tőkefejre történő erős visszametszéssel",
          "Anyanövények fóliatakarásos etiolálásával",
          "Vízhajtások indukciójával és hormonkezeléssel",
          "Csúcsrügyes neveléssel és termő fára oltással"
        ],
        "correct": [
          3
        ],
        "explanation": "A maturációt (felnőttkori, termő állapot elérését) a csúcsrügyből való folyamatos növekedés, valamint a hajtáscsúcs termő fákra vagy törpe alanyokra oltása segíti elő."
      },
      {
        "id": "s4q7",
        "type": "single",
        "prompt": "Melyik kórokozócsoport NEM szisztémikus a növényben?",
        "options": [
          "Vírusok",
          "A legtöbb gomba",
          "Viroidok",
          "Mikoplazmák"
        ],
        "correct": [
          1
        ],
        "explanation": "A vírusok, viroidok és mikoplazmák szisztémikusak (terjednek a növényben), míg a gombák és baktériumok többsége nem szisztémikus."
      },
      {
        "id": "s4q8",
        "type": "order",
        "prompt": "Állítsa helyes sorrendbe a vírusmentes gyümölcs-szaporítóanyag hazai rendszerének szintjeit (fent a kiinduló szint):",
        "options": [
          [
            "Üzemi törzsültetvény (Bázis)",
            "Központi törzsültetvény (Prebázis)",
            "Certifikált faiskola"
          ],
          [
            "Certifikált faiskola",
            "Üzemi törzsültetvény (Bázis)",
            "Központi törzsültetvény (Prebázis)"
          ],
          [
            "Központi törzsültetvény (Prebázis)",
            "Üzemi törzsültetvény (Bázis)",
            "Certifikált faiskola"
          ]
        ],
        "correct": [
          2
        ],
        "explanation": "A sorrend: 1. Központi törzsültetvény (Prebázis, izolációs háló alatt) → 2. Faiskolák üzemi törzsültetvényei (Bázis) → 3. Certifikált faiskolák."
      },
      {
        "id": "s4q9",
        "type": "single",
        "prompt": "Melyik állítás igaz a hazai Központi Törzsültetvényre (Prebázis állomány)?",
        "options": [
          "Izolációs háló alatt, zsilipes beléptetéssel, talajtól elkülönítve tartják",
          "Innen vásárolnak közvetlenül a kiskerti és nagyüzemi gyümölcstermesztők",
          "Szabadföldön, hagyományos gyümölcsösként, terméshagyással működik",
          "Csak díszfák és díszcserjék klónszelekciójára hozták létre"
        ],
        "correct": [
          0
        ],
        "explanation": "A Prebázis állomány sűrű izolációs háló alatt (amely a levéltetveket is kizárja), zsilipes fertőtlenítő rendszerrel, a talajtól elkülönítve áll; a faiskolák a Bázis ültetvényből vásárolnak."
      },
      {
        "id": "s4q10",
        "type": "single",
        "prompt": "Melyik növénycsoport virológiai vizsgálatára használják a Shirofugen tesztet?",
        "options": [
          "Almatermésű alanyokhoz",
          "Bogyós gyümölcsűekhez",
          "Csonthéjas alanyokhoz",
          "Fenyőfélékhez"
        ],
        "correct": [
          2
        ],
        "explanation": "A Shirofugen tesztelés a csonthéjas alanyok érzékeny indikátornövényes biológiai vírustesztje."
      },
      {
        "id": "s4q11",
        "type": "single",
        "prompt": "Melyik virológiai módszer alapul ellenanyag-kötődésen és színreakción?",
        "options": [
          "Shirofugen teszt",
          "TTC-próba",
          "Gélelektroforézis",
          "ELISA teszt"
        ],
        "correct": [
          3
        ],
        "explanation": "Az ELISA (enzyme-linked immunosorbent assay) ellenanyag-alapú színreakcióval mutatja ki a vírusfehérjéket és azok koncentrációját."
      },
      {
        "id": "s4q12",
        "type": "single",
        "prompt": "Mit igazol a narancssárga címke a kék címkével szemben az EU certifikációs rendszerében?",
        "options": [
          "NÉBIH által vírustesztelt, garantáltan vírusmentes árut",
          "Szabályosan termelt, de nem vírustesztelt árut",
          "Kizárólag szabadalmi oltalom alatt álló új fajtát",
          "Importból származó, karantén alatt álló tételt"
        ],
        "correct": [
          1
        ],
        "explanation": "A kék címke a NÉBIH által bevizsgált vírusmentes árut, míg a narancssárga azt jelöli, hogy a termelési szabályokat betartották, de vírustesztelés nem történt."
      },
      {
        "id": "s4q13",
        "type": "single",
        "prompt": "Hány évig tart fás növényeknél az UPOV szerinti szabadalmi oltalom (®)?",
        "options": [
          "18 év (+3 év hosszabbítás)",
          "15 év (nem hosszabbítható)",
          "10 év (+2 év hosszabbítás)",
          "25 év (+5 év hosszabbítás)"
        ],
        "correct": [
          0
        ],
        "explanation": "Fás növényeknél a szabadalmi oltalom (®) tartama 18 év, amely további 3 évvel meghosszabbítható; utána a fajta szabad fajtává válik."
      },
      {
        "id": "s4q14",
        "type": "single",
        "prompt": "Mire vonatkozik a ™ (trade mark) védelem, és mennyi ideig tartható fenn?",
        "options": [
          "A növény genetikájára, legfeljebb 18 évig",
          "A szaporítási technológiára, 10 évig",
          "A kereskedelmi névre, korlátlan ideig",
          "A gyümölcs beltartalmára, 21 évig"
        ],
        "correct": [
          2
        ],
        "explanation": "A ™ a kereskedelmi névre vonatkozó áruvédjegy, amely korlátlan ideig fenntartható (míg a ® a genetikát védi max. 18+3 évig)."
      },
      {
        "id": "s4q15",
        "type": "multi",
        "prompt": "Mely három követelmény alkotja az UPOV fajtaoltalom DUS feltételrendszerét?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "Domestikáció",
          "Uniparentalitás",
          "Sterilitás",
          "Differenciabilitás",
          "Uniformitás",
          "Stabilitás"
        ],
        "correct": [
          3,
          4,
          5
        ],
        "explanation": "A DUS rövidítés a Differenciabilitás (megkülönböztethetőség), Uniformitás (egyneműség) és Stabilitás követelményeit jelenti."
      },
      {
        "id": "s4q16",
        "type": "single",
        "prompt": "Miért korlátozzák a gyümölcsfáknál a vegetatív szaporulati fokozatok számát?",
        "options": [
          "Mert a díszcserjéknél is csak egyetlen szaporulati fok engedélyezett",
          "Mert a második generációtól a fajták nem gyökeresednek meg",
          "A fajtaazonosság romlása és az ellenőrizetlen fertőzések elkerülésére",
          "A faiskolai térállás és a sorhossz szabványosítása érdekében"
        ],
        "correct": [
          2
        ],
        "explanation": "A szaporulati fokozatok növekedésével nő a fel nem ismert szomatikus mutációk és a NÉBIH által nem ellenőrzött vírusfertőzések kockázata."
      },
      {
        "id": "s4q17",
        "type": "single",
        "prompt": "Melyik a kakukktojás a fajtaazonosság faiskolai megőrzésének eszközei közül?",
        "options": [
          "Helyszínrajz készítése",
          "Fajták kevert sorba telepítése",
          "Szedési napló és származási bizonyítvány",
          "Időtálló karózás és függő címke"
        ],
        "correct": [
          1
        ],
        "explanation": "A fajtaazonosság alapfeltétele a fajták és klónok egyértelmű elkülönítése, a helyszínrajz, időtálló jelölés, szedési napló és származási bizonyítvány."
      },
      {
        "id": "s4q18",
        "type": "single",
        "prompt": "Mely fajták szerepelnek a Nemzeti Fajtajegyzék III. részében?",
        "options": [
          "Államilag elismert árufajták és választékbővítő fajták",
          "Próbatermesztésre engedélyezett, vizsgálat alatt álló fajták",
          "Szállítói jegyzékbe felvett C.A.C. minőségű fajták",
          "Meghatározott ideig forgalmazható, visszavont elismerésű fajták"
        ],
        "correct": [
          3
        ],
        "explanation": "I. rész: államilag elismert áru- és választékbővítő fajták; II. rész: egyedileg engedélyezettek (pl. próbatermesztés); III. rész: meghatározott ideig forgalmazható (visszavont elismerésű) fajták."
      },
      {
        "id": "s4q19",
        "type": "single",
        "prompt": "Melyik, szabadföldi vírustesztelésnél is alkalmazott eljárást ábrázolja a rajz?",
        "diagram": "t_szemzes",
        "options": [
          "T-szemzés",
          "Közönséges bujtás",
          "Fás dugványozás",
          "Angolnyelves párosítás"
        ],
        "correct": [
          0
        ],
        "explanation": "A T-szemzést az oltványnevelés mellett szabadföldi vírus-gyorstesztelésre is használják (pl. szilvahimlő/PPV kimutatása 'GF 31' indikátoron)."
      },
      {
        "id": "s4q20",
        "type": "single",
        "prompt": "Melyik szaporítási mód látható az alábbi ábrán?",
        "diagram": "chip_szemzes",
        "options": [
          "Héj alá oltás",
          "Angolnyelves párosítás",
          "Chip-szemzés",
          "Légbujtás"
        ],
        "correct": [
          2
        ],
        "explanation": "Az ábra a chip-szemzést (egyrügyes táskás lapozást) mutatja, amely a héj elválásától függetlenül bármikor elvégezhető."
      }
    ]
  }
);

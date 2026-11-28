window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push(
  /* =========================================================================
     0. MINTAFELADATSOR (Eredeti – Szaporítási módok)
     ========================================================================= */
  {
    id: "set-0",
    number: 0,
    badge: "Eredeti minta",
    title: "Mintafeladatsor – Szaporítási módok",
    subtitle: "A Drive mappában található eredeti 20 kérdéses példafeladatsor interaktív változata",
    sources: ["Szaporítási-módok-Feladatsor-Megoldókulcs-1.pdf"],
    questions: [
      {
        id: "s0q1",
        type: "multi",
        prompt: "Melyik szaporítási módokat használná az alábbiakból, hogy a növény fajtaazonos maradjon?",
        hint: "Két jó válasz lehetséges",
        options: ["dugványozás", "magvetés", "bujtás"],
        correct: [0, 2],
        explanation: "A dugványozás és a bujtás vegetatív (ivartalan) szaporítási módok, amelyek az anyanövénnyel azonos genomú klónt adnak. A magvetés (ivaros szaporítás) genetikailag heterogén populációt eredményez."
      },
      {
        id: "s0q2",
        type: "single",
        prompt: "Miért használják a feltöltéses bujtást a faiskolákban a többi bujtási móddal szemben?",
        options: ["gépesíthető", "nincs vele munka", "kellően magas a hozama"],
        correct: [0],
        explanation: "A feltöltéses bujtás az egyetlen faiskolában bevált bujtási módszer, amely jól gépesíthető (emellett a hozama is jó, de a megoldókulcs szerint a fő megkülönböztető ok a gépesíthetőség)."
      },
      {
        id: "s0q3",
        type: "order",
        prompt: "Állítsa sorrendbe az alábbi szaporítási módokat az árfekvésük szerint (fent a legolcsóbb):",
        options: [
          ["magvetés", "mikroszaporítás", "szemzés és oltás", "fás dugványozás", "hajtásdugványozás"],
          ["magvetés", "fás dugványozás", "hajtásdugványozás", "szemzés és oltás", "mikroszaporítás"],
          ["szemzés és oltás", "hajtásdugványozás", "fás dugványozás", "magvetés", "mikroszaporítás"]
        ],
        correct: [1],
        explanation: "A legolcsóbb a magvetés, ezt követi a szabadföldi fás dugványozás, majd a termesztőberendezést igénylő hajtásdugványozás, a kézimunka-igényes szemzés és oltás, végül a legköltségesebb laborigényes mikroszaporítás."
      },
      {
        id: "s0q4",
        type: "single",
        prompt: "A generatív szaporításra melyik állítás nem igaz?",
        options: [
          "két szülő genomjának kombinációját hordozzák az utódok",
          "alapja a mag",
          "a szülővel azonos a genomja",
          "az egyedfejlődés újra kezdődik"
        ],
        correct: [2],
        explanation: "A generatív (ivaros) szaporítás biparentális: a szülők génjeinek kombinációját hordozza, így nem a szülővel azonos a genomja (az a vegetatív szaporítás sajátossága)."
      },
      {
        id: "s0q5",
        type: "single",
        prompt: "Mikor van a szervestrágya sorközökbe való kijuttatásának ideje a feltöltéses bujtásnál?",
        options: [
          "a bakhátak lebontása előtt",
          "év közben bármikor",
          "tavasszal, a feltöltés előtt",
          "télen"
        ],
        correct: [0],
        explanation: "Feltöltéses bujtásnál a szervestrágyát a sorközökbe a bakhátak lebontása előtt juttatják ki."
      },
      {
        id: "s0q6",
        type: "multi",
        prompt: "Az alábbiak közül mely szaporítási módok a legalkalmasabbak alanycsemete előállításához?",
        hint: "Két jó válasz lehetséges",
        options: ["szemzés", "párosítás", "magvetés", "fás dugványozás", "táskás lapozás"],
        correct: [2, 3],
        explanation: "Alanycsemetéket magvetéssel (magoncalany) vagy autovegetatív módon, például fás dugványozással és bujtással (klónalany) állítunk elő. A szemzés, párosítás és táskás lapozás oltványkészítő (xenovegetatív) módszerek."
      },
      {
        id: "s0q7",
        type: "single",
        prompt: "Mi alapján osztályozzuk a csemetéket a későbbi felhasználáshoz?",
        options: ["gyökérnyak átmérő", "gyökerek száma", "a csemete hossza", "hajtásszám"],
        correct: [0],
        explanation: "A csemeték osztályozásának alapja a gyökérnyak átmérője (pl. 3–5 mm, 6–9 mm szemzéshez; 9–12 mm téli kézben oltáshoz; 12 mm felett jellemzően dió)."
      },
      {
        id: "s0q8",
        type: "multi",
        prompt: "Milyen fás dugványtípust választhatunk nehezen gyökeresedő fajhoz?",
        hint: "Két jó válasz lehetséges",
        options: ["ággyűrűs dugvány", "fordított dugvány", "hajtásdugvány", "levéldugvány", "szakított dugvány"],
        correct: [0, 4],
        explanation: "Nehezen gyökeresedő fajoknál az ággyűrűs és a szakított (talpas) fás dugványtípus segíti a gyökeresedést a kedvezőbb anatómiai szerkezet és tartalék tápanyag miatt."
      },
      {
        id: "s0q9",
        type: "multi",
        prompt: "Milyen gyökeresedést serkentő eljárásokat alkalmazhatunk a fás dugványokhoz?",
        hint: "Két jó válasz lehetséges",
        options: [
          "rügyek eltávolítása",
          "hosszanti bemetszés",
          "felszíni bemetszés (a fás részekbe is vágva)",
          "lombtalanítás"
        ],
        correct: [1, 2],
        explanation: "A hosszanti és a felszíni bemetszés (a fás részekbe is vágva) oldja a fizikai gátakat (pl. szklerenchima gyűrű) és fokozza a hormonfelvételt, valamint a kallusz- és gyökérképződést."
      },
      {
        id: "s0q10",
        type: "single",
        prompt: "Hány levelet szokás meghagyni hajtásdugványokon?",
        options: ["egyet sem", "2–3 levelet", "6–7 levelet", "az összeset"],
        correct: [1],
        explanation: "A hajtásdugvány tetején általában 2–3 (fajtától függően max. 3–5) levelet hagyunk meg, hogy legyen fotoszintézis, de ne legyen túl nagy a párologtató felület."
      },
      {
        id: "s0q11",
        type: "single",
        prompt: "Miért használunk kis mennyiségű vízadagokat a dugványiskola öntözésénél a gyökeresedésig?",
        options: [
          "ne hűtse le a talajt",
          "tömörítse a talajt",
          "a talajművelés könnyítésére",
          "beiszapolásra"
        ],
        correct: [0],
        explanation: "A gyökeresedéshez meleg, levegős közegre van szükség; a túl nagy egyszeri vízadag lehűti a talajt és rontja a levegőzöttséget."
      },
      {
        id: "s0q12",
        type: "single",
        prompt: "Hogyan vágjuk a fás dugványokat?",
        options: [
          "alapi részen ferdén a rügy alatt, fent a rügy felett bárhogy",
          "mindkét végén ferdén vágjuk meg",
          "alapi részen a rügy alatt egyenes metszlappal, fent rügy felett ferdén"
        ],
        correct: [2],
        explanation: "A fás dugvány alapi részén a rügy alatt egyenes metszlapot vágunk, a felső végén pedig a rügy felett ferdén (így a polaritás is egyértelmű, és a víz lefolyik a felső rügytől)."
      },
      {
        id: "s0q13",
        type: "single",
        prompt: "Hány %-os IVS tartalmú gyökeresedést serkentő szert használunk a nehezen gyökeresedő fajoknál?",
        options: ["2 %", "0,4 %", "0,1 %", "1 %"],
        correct: [1],
        explanation: "Könnyen gyökeresedő fajoknál 0,2%-os, míg nehezen gyökeresedő fajoknál 0,4%-os indol-vajsav (IVS) koncentrációt alkalmazunk."
      },
      {
        id: "s0q14",
        type: "multi",
        prompt: "Milyen közegeket használunk a hajtásdugványok gyökeresedésekor?",
        hint: "Két jó válasz lehetséges",
        options: ["talaj", "tőzeg", "homok", "trágya", "agyag"],
        correct: [1, 2],
        explanation: "A hajtásdugványozás közege fertőzésmentes, laza, levegős anyag: leggyakrabban homok, tőzeg, perlit és ezek keverékei."
      },
      {
        id: "s0q15",
        type: "multi",
        prompt: "Milyen módon óvhatjuk meg a hajtásdugványok leveleit a gyökeresedés folyamán?",
        hint: "Két jó válasz lehetséges",
        options: [
          "vízpermetezéssel",
          "fűtéssel",
          "öntözéssel",
          "a levelek eltávolításával",
          "fólia takarással"
        ],
        correct: [0, 4],
        explanation: "A levelek turgorának megőrzését és hűtését víz-/ködpermetezéssel, valamint fóliatakarással (magas páratartalom fenntartásával) és árnyékolással biztosítjuk."
      },
      {
        id: "s0q16",
        type: "single",
        prompt: "Milyen gyakorisággal és szórásidővel permetezzük a vizet a hajtásdugványokra a gyökeresedés után?",
        options: [
          "ritkán, rövid ideig",
          "ritkán, hosszú ideig",
          "gyakran, rövid ideig",
          "gyakran, hosszú ideig"
        ],
        correct: [1],
        explanation: "Gyökeresedés előtt gyakran, rövid ideig permetezünk (párásítás, levélhűtés), a gyökeresedés után viszont ritkábban, hosszabb ideig, hogy a gyökérzóna kapjon elegendő vizet és a növény edződjön."
      },
      {
        id: "s0q17",
        type: "single",
        prompt: "Melyik szaporítási módot ábrázolja a kép?",
        diagram: "t_szemzes",
        options: ["szemzés", "fás dugványozás", "hajtásdugványozás", "bujtás"],
        correct: [0],
        explanation: "Az ábra a T-szemzés lépéseit mutatja: T alakú héjbemetszés, szempajzs behelyezése, lekötözés, majd tavaszi szemre metszés és a nemes kihajtása."
      },
      {
        id: "s0q18",
        type: "single",
        prompt: "Melyik a kakukktojás?",
        options: [
          "dugványozás",
          "bujtás",
          "sarjak leválasztása",
          "oltás és szemzés",
          "tőosztás"
        ],
        correct: [3],
        explanation: "A dugványozás, bujtás, sarjak leválasztása és a tőosztás mind autovegetatív módszerek (saját gyökérregenerációval), míg az oltás és szemzés xenovegetatív szaporítás."
      },
      {
        id: "s0q19",
        type: "single",
        prompt: "Hogyan tároljuk a kitermelt alanycsemetéket télen?",
        options: [
          "szabadföldön",
          "5 °C körül hűtőtárolóban",
          "fűtött fóliasátorban",
          "fagyasztóban"
        ],
        correct: [1],
        explanation: "A kitermelt alanycsemetéket nyugalomban tartva, kiszáradástól védve 3–5 °C (kb. 5 °C) körüli hűtőtárolóban, pincében vagy veremben tároljuk."
      },
      {
        id: "s0q20",
        type: "single",
        prompt: "Milyen szaporítási módot ábrázol a kép?",
        diagram: "hajtasdugvany",
        options: ["hajtásdugványozás", "fás dugványozás", "szemzés", "bujtás"],
        correct: [0],
        explanation: "Az ábra a hajtásdugvány készítését mutatja: az alsó levelek eltávolítását és a felső, meghagyott levelek kurtítását (felezését) a párologtatás csökkentésére."
      }
    ]
  },

  /* =========================================================================
     1. FELADATSOR – Faiskolai alapok, üzemtan és jogi szabályozás
     ========================================================================= */
  {
    id: "set-1",
    number: 1,
    badge: "1. feladatsor",
    title: "Faiskolai alapok, üzemtan és szabályozás",
    subtitle: "Faiskolai részfolyamatok, specializáció, létesítési feltételek, területválasztás és kereskedelem",
    sources: ["1. óra", "Tételek 1–3, 49–51"],
    questions: [
      {
        id: "s1q1",
        type: "single",
        prompt: "Mi a faiskola pontos meghatározása a tananyag szerint?",
        options: [
          "Csak gyümölcsfák oltásával és értékesítésével foglalkozó kertészeti üzlet",
          "Szabadföldi fás növények szaporításával és nevelésével foglalkozó üzem",
          "Üvegházi egynyári dísznövények és zöldségpalánták előállítását végző telephely",
          "Kizárólag erdészeti csemeték vetőmag-termelésére kijelölt állami terület"
        ],
        correct: [1],
        explanation: "A faiskola szabadföldi fás növények (gyümölcs, szőlő, díszfák, díszcserjék, erdei fák, illetve gyakran évelők) szaporításával és nevelésével foglalkozó üzem."
      },
      {
        id: "s1q2",
        type: "order",
        prompt: "Állítsa helyes technológiai sorrendbe a faiskolai termesztés fő részfolyamatait (fent a kiinduló lépés):",
        options: [
          ["Csemetenevelés", "Szaporítóanyag-termesztés", "Késztermék-előállítás", "Értékesítés"],
          ["Szaporítóanyag-termesztés", "Csemetenevelés", "Késztermék-előállítás", "Értékesítés"],
          ["Szaporítóanyag-termesztés", "Késztermék-előállítás", "Csemetenevelés", "Értékesítés"]
        ],
        correct: [1],
        explanation: "A faiskolai termesztés négy egymásra épülő részfolyamata: 1. Szaporítóanyag-termesztés (alapanyag), 2. Csemetenevelés (félkész növényanyag), 3. Késztermék-előállítás (készáru), 4. Értékesítés."
      },
      {
        id: "s1q3",
        type: "multi",
        prompt: "Mely elemek tartoznak a faiskolák funkcionális specializálódási irányzatai közé?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Mikroszaporító labor és üzem",
          "Rhododendronok, hangafélék",
          "Oltványiskola",
          "Karácsonyfa",
          "Vízinövények, évelők"
        ],
        correct: [0, 2],
        explanation: "A mikroszaporító labor/üzem és az oltványiskola funkcionális specializáció, míg a rhododendronok, karácsonyfa és vízinövények fajcsoport szerinti specializálódást jelentenek."
      },
      {
        id: "s1q4",
        type: "single",
        prompt: "Melyik állítás NEM igaz a szemzőhajtás- és oltóvessző-termő törzsültetvényekre?",
        options: [
          "Csak a vegetatív növényi szerveket (hajtás, vessző) használjuk fel róluk",
          "A terméshozás kívánatos, mert a magokat is begyűjtik róluk",
          "A szaporítóanyag-termesztés részfolyamatához tartoznak",
          "Szigorú növény-egészségügyi és fajtaazonossági ellenőrzés alatt állnak"
        ],
        correct: [1],
        explanation: "A szemzőhajtás- és oltóvessző-termő törzsültetvényeken tilos a gyümölcstermés meghagyása: kizárólag vegetatív szaporítóanyagot termelnek rajtuk."
      },
      {
        id: "s1q5",
        type: "single",
        prompt: "Milyen termék készül a magiskolában a csemetenevelés során?",
        options: [
          "Vetőmag",
          "Magonc vagy magcsemete",
          "Suháng",
          "Szemzőhajtás"
        ],
        correct: [1],
        explanation: "A magiskola a csemetenevelés termesztőterülete, ahol a magcsemete-termesztés eredményeként magonc vagy magcsemete (félkész növényanyag) készül."
      },
      {
        id: "s1q6",
        type: "multi",
        prompt: "Mely feltételek szükségesek hazánkban egy árutermelő gyümölcsfaiskola létesítéséhez?",
        hint: "Két jó válasz lehetséges",
        options: [
          "A kérelmező vagy kijelölt vezető megfelelő kertészeti szakvégzettséggel rendelkezzen",
          "Legalább 50 hektáros összefüggő terület megléte",
          "A szaporított fajták szerepeljenek a Nemzeti Fajtajegyzékben (vagy egyedi engedéllyel), a fajtajogosult engedélyével",
          "Kötelező állami tulajdonú üzemforma",
          "A terület közvetlenül idős gyümölcsös mellett feküdjön"
        ],
        correct: [0, 2],
        explanation: "A létesítéshez hatósági engedély, kertészeti szakvégzettség, növény-egészségügyileg alkalmas terület, igazolt származás, valamint a Nemzeti Fajtajegyzékben szereplő fajták és a fajtajogosult engedélye szükséges."
      },
      {
        id: "s1q7",
        type: "single",
        prompt: "Mi jellemző a házi faiskolákra a magyar szabályozás alapján?",
        options: [
          "Szabadon árusíthatnak oltványokat a helyi piacon engedély nélkül",
          "Kizárólag saját célra állítanak elő ültetési anyagot, de bejelentéskötelesek a hatóság felé",
          "Semmilyen bejelentési kötelezettség nem vonatkozik rájuk",
          "Csak díszcserjéket szaporíthatnak, gyümölcsfát nem"
        ],
        correct: [1],
        explanation: "A házi faiskolák kizárólag saját célra állítanak elő ültetési anyagot, és bejelentéskötelesek (hely, terület, szaporítás mennyisége, telepíteni/pótolni kívánt ültetvény nagysága)."
      },
      {
        id: "s1q8",
        type: "single",
        prompt: "Mekkora az előírt izolációs távolság vírusmentes törzsültetvény és faiskola létesítésekor almatermésűeknél és csonthéjasoknál?",
        options: [
          "Almatermésűeknél 100 m, csonthéjasoknál 200 m",
          "Almatermésűeknél 500 m, csonthéjasoknál 1000 m",
          "Mindkettőnél egységesen 250 m",
          "Almatermésűeknél 1500 m, csonthéjasoknál 500 m"
        ],
        correct: [1],
        explanation: "Vírusmentes törzsültetvény és faiskola létesítésekor az izolációs távolság almatermésűeknél 500 m, míg csonthéjasoknál 1000 m."
      },
      {
        id: "s1q9",
        type: "multi",
        prompt: "Mely területeket kell KERÜLNI faiskola létesítésekor?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Mély fekvésű, fagyzugos területeket",
          "Középkötött, mély rétegű, jó vízgazdálkodású vályogtalajokat",
          "Erdőirtás, kiöregedett szőlő- vagy gyümölcsültetvény közvetlen helyét",
          "3%-nál kisebb lejtésű sík területeket",
          "Kalászos gabona elővetemény utáni táblákat"
        ],
        correct: [0, 2],
        explanation: "A mély fekvésű területek a fagyveszély, az erdőirtás, szőlő és gyümölcsös helye pedig a gyökérparazita gombák és a talajuntság veszélye miatt kerülendő."
      },
      {
        id: "s1q10",
        type: "single",
        prompt: "Legfeljebb mekkora lejtésű terület alkalmas faiskola létesítésére a talajerózió és kimosódás elkerülése érdekében?",
        options: ["10–15%", "3–5% alatt", "8–12%", "15–20%"],
        correct: [1],
        explanation: "A talajerózió és a tápanyag-kimosódás megelőzése érdekében 3–5%-nál kisebb lejtésű (mag- és oltványiskolánál lehetőleg max. 2–3%-os) területet választunk."
      },
      {
        id: "s1q11",
        type: "single",
        prompt: "Mikor és miért kerül a csemete az erősítőiskolába?",
        options: [
          "Ha a dugvány, bujtvány vagy magonc egy év után még nem elég erős, és még egy évig továbbnevelik",
          "Minden szemzett oltványt kötelezően ide helyeznek a kitermelés után",
          "Kizárólag vírusfertőzött növények hőkezelésére szolgál",
          "Csak téli kézben oltás előtti hűtőtárolásra használják"
        ],
        correct: [0],
        explanation: "Ha a magonc, bujtvány vagy dugvány egy év után nem elég erős/vastag, az erősítőiskolában még egy évet nevelik (iskolázás), így jön létre az iskolázott csemete (pl. 1/1 magonc)."
      },
      {
        id: "s1q12",
        type: "single",
        prompt: "Mi a különbség a faiskolai lerakat és a faiskolai áruda között?",
        options: [
          "A lerakat csak nagybani, az áruda csak online értékesítést végez",
          "A lerakat időszakos (szezonális, főleg szabadgyökerű áruval), míg az áruda állandó, elkülönített értékesítő rész",
          "A lerakatban csak díszfákat, az árudában csak gyümölcsfákat árulnak",
          "Nincs különbség, a két fogalom szinonimája egymásnak"
        ],
        correct: [1],
        explanation: "A faiskolai lerakat időszakos (ősz, kora tavasz, kitermelés után főleg szabadgyökerű áruval), míg a faiskolai áruda állandó, helyben elkülönített kiskereskedelmi egység."
      },
      {
        id: "s1q13",
        type: "single",
        prompt: "Melyik értékesítési formát írja le az alábbi meghatározás: 'Egy telephelyen begyűjtik több termelő növényeit, végzik a növényápolást, és a termelők helyett viszonteladóknak árusítják'?",
        options: [
          "Faiskolai lerakat",
          "Cash and carry nagykereskedés",
          "Csomagküldő szolgálat",
          "Barkácsáruházi kertészet"
        ],
        correct: [1],
        explanation: "A 'Cash and carry' nagybani értékesítési forma, ahol egy központi telephelyen összegyűjtik, ápolják és továbbértékesítik a különböző termelők növényeit."
      },
      {
        id: "s1q14",
        type: "single",
        prompt: "Melyik a kakukktojás a késztermék-előállítás (3. részfolyamat) termesztőterületei közül?",
        options: [
          "Oltványiskola",
          "Nevelő (iskolázó) táblák",
          "Edényes telep",
          "Magiskola"
        ],
        correct: [3],
        explanation: "Az oltványiskola, a nevelő táblák és az edényes telep a késztermék-előállítás területei. A magiskola a 2. részfolyamathoz (csemetenevelés) tartozik."
      },
      {
        id: "s1q15",
        type: "single",
        prompt: "Miért fontos a sorfák és parkfák többszöri átiskolázása során a térállás folyamatos növelése a nevelőtáblákon?",
        options: [
          "Hogy a fák ne hozzanak oldalhajtásokat",
          "Hogy a törzset folyamatosan érje a napfény, különben kiültetés után megégne és a háncs elhalna",
          "Csak a gyomlálás megkönnyítése miatt, élettani hatása nincs",
          "Hogy a fák törzsmagassága 100 cm alatt maradjon"
        ],
        correct: [1],
        explanation: "A nevelőtáblákon 3–5 évente egyre nagyobb térállásba helyezik a fákat, hogy a törzs fokozatosan szokjon a napfényhez; ennek hiányában kiültetéskor napégés és háncselhalás lépne fel."
      },
      {
        id: "s1q16",
        type: "single",
        prompt: "A magyar faiskolai termelés jellegzetességeire melyik állítás igaz?",
        options: [
          "A gyümölcs-faiskolai termelés több mint 80%-a állami üzemekben zajlik",
          "A gyümölcs-faiskolai termelés túlnyomó többsége magánfaiskolákban folyik (az állam részaránya 5% alatti)",
          "A kampányszerű támogatások teljesen megszüntették a kereslethullámzást",
          "A termelés 90%-át 1 hektár alatti faiskolák adják"
        ],
        correct: [1],
        explanation: "A gyümölcs-faiskolai termelés döntő többsége magánkézben van (állami részarány < 5%), a termelés kb. 70%-át az 1 ha-nál nagyobb faiskolák adják, a pályázatok pedig kereslethullámzást okozhatnak."
      },
      {
        id: "s1q17",
        type: "single",
        prompt: "Mikor engedélyezi a NÉBIH a lombhullató szabadgyökerű faiskolai áruk kitermelésének megkezdését?",
        options: [
          "Szeptember 1. után",
          "Október 15. után",
          "December 1. után",
          "Augusztus 20. után"
        ],
        correct: [1],
        explanation: "A NÉBIH előírása szerint lombhullatóknál október 15. után kezdhető meg a kitermelés (biológiai szempontból minél közelebb a természetes lombhulláshoz)."
      },
      {
        id: "s1q18",
        type: "multi",
        prompt: "Mely állítások igazak a szabadgyökerű faiskolai áruk vermelőben történő tárolására?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Az áru a talajszint felett részben takartan helyezkedik el",
          "Megvédi a gyökereket a kiszáradástól",
          "Kizárólag vetőmagvak hosszú távú tárolására szolgál",
          "A kitermelt oltványokat 24 óráig szabadon hagyják száradni előtte",
          "Köpenyhűtéssel szabályozzák benne a hőmérsékletet"
        ],
        correct: [0, 1],
        explanation: "A vermelő szabadgyökerű csemeték és fák tárolására szolgál, ahol az áru a talajszint felett részben takartan áll, védve a kiszáradástól. Kitermelés után 1 órán belül vermelőbe kell vinni az oltványokat."
      },
      {
        id: "s1q19",
        type: "single",
        prompt: "Melyik szaporítási munkaműveletet ábrázolja a rajz?",
        diagram: "fasdugvany_vagas",
        options: [
          "Hajtásdugvány leveleinek kurtítása",
          "Fás dugvány helyes metszlapjainak kialakítása",
          "Szemre metszés tavaszi munkaművelete",
          "Angolnyelves párosítás előkészítése"
        ],
        correct: [1],
        explanation: "Az ábra a 15–30 cm-es fás dugvány vágásmódját mutatja: alul rügy alatt egyenes, felül rügy felett ferde metszlappal."
      },
      {
        id: "s1q20",
        type: "single",
        prompt: "Melyik faiskolai nevelési eljárást ábrázolja az alábbi séma?",
        diagram: "knipp_fa",
        options: [
          "Légbujtás kialakítása",
          "Törzsmegújított (Knipp-) fa nevelése",
          "Feltöltéses bujtás bakhátolása",
          "Vesszőfektetéses szaporítás"
        ],
        correct: [1],
        explanation: "A rajz a Knipp-fa (törzsmegújított oltvány) kialakítását mutatja: az egyéves oltvány visszavágásával szélesebb szögállású, korán termőre forduló oldalágak alakulnak ki."
      }
    ]
  },

  /* =========================================================================
     2. FELADATSOR – Ivaros szaporítás, magtermesztés és magplantázsok
     ========================================================================= */
  {
    id: "set-2",
    number: 2,
    badge: "2. feladatsor",
    title: "Ivaros szaporítás, magtermesztés és plantázsok",
    subtitle: "Ivaros vs. ivartalan biológia, magforrások, plantázstípusok, gyümölcsszüret és magtárolás",
    sources: ["2. óra", "Tételek 4, 11–13"],
    questions: [
      {
        id: "s2q1",
        type: "single",
        prompt: "Mi a különbség a növényi szaporodás és a szaporítás fogalma között?",
        options: [
          "A szaporodás csak ivartalan, a szaporítás csak ivaros folyamat",
          "A szaporodás természetes biológiai folyamat, míg a szaporítás emberi tevékenység termesztési célból",
          "A szaporodás csak fás növényeknél, a szaporítás csak lágyszárúaknál létezik",
          "Nincs tartalmi különbség a két fogalom között"
        ],
        correct: [1],
        explanation: "Szaporodás során a növény természetes úton hoz létre utódokat; a szaporítás tudatos emberi tevékenység termesztési célból, a szaporodási és regenerációs folyamatok hasznosításával."
      },
      {
        id: "s2q2",
        type: "multi",
        prompt: "Mely maggal történő szaporításmódok eredményeznek az anyanövénnyel azonos genetikai állományú utódokat?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Ivaros úton létrejött mag",
          "Apomiktikus mag",
          "Szomatikus embriogenezissel létrehozott mesterséges mag",
          "Idegentermékenyüléssel képződött vetőmag"
        ],
        correct: [1, 2],
        explanation: "Nem minden mag ivaros folyamat eredménye! Az apomiktikus mag (megtermékenyítés nélkül, pl. nucelláris embrió) és a szomatikus embriogenezis (mesterséges mag) egyaránt az anyanövénnyel azonos genomot ad."
      },
      {
        id: "s2q3",
        type: "multi",
        prompt: "Melyek az ivaros (maggal történő) szaporítás fő előnyei a kertészetben?",
        hint: "Két jó válasz lehetséges",
        options: [
          "A populáció elaszticitása nagyobb, jobban alkalmazkodik a környezeti hatásokhoz",
          "Minden értékes fajta tulajdonságait 100%-ban változtatás nélkül rögzíti",
          "Több faj esetében (pl. alma, citrusfélék) a magoncok vírusmentesek",
          "Magnélküli fajták (pl. egyes szőlők, füge) egyetlen szaporítási módja",
          "Különleges szaporítóberendezéseket és magas költséget igényel"
        ],
        correct: [0, 2],
        explanation: "Az ivaros szaporítás olcsó tömegszaporítást tesz lehetővé, a populáció genetikai elaszticitása jobb, és több fajnál (alma, citrusfélék) a szűk köldökjáraton nem jut át a vírus, így a magoncok vírusmentesek."
      },
      {
        id: "s2q4",
        type: "single",
        prompt: "A magtermesztés genetikai alapjaira melyik állítás NEM igaz?",
        options: [
          "Az anyanövény genomja meghatározó: homozigóta anyanövény homogén populációt ad",
          "Az öntermékeny fák magoncai mindig erősebb növekedésűek és homogénebbek, mint az idegentermékenyülők",
          "A pollenadó befolyásolja a mag minőségét, csírázóképességét és a csemete tulajdonságait",
          "Öntermékenyülő anyanövények magoncpopulációja beltenyésztéses leromlást mutathat"
        ],
        correct: [1],
        explanation: "Elterjedt tévhit, hogy az öntermékeny fák magoncai homogénebbek: valójában beltenyésztéses leromlás miatt gyengébbek lehetnek, míg az idegen megporzás fenotípusban homogén és erős növekedésű magoncpopulációt adhat."
      },
      {
        id: "s2q5",
        type: "order",
        prompt: "Állítsa növekvő ellenőrzöttségi és genetikai szabályozhatósági sorrendbe a fás növények magforrásait (fent a legkevésbé szabályozott):",
        options: [
          ["Kijelölt állományok, hagyásfák", "Természetes állományok", "Magtermő ültetvények (plantázsok)"],
          ["Természetes állományok", "Kijelölt, ellenőrzött állományok és hagyásfák", "Magtermő ültetvények (plantázsok)"],
          ["Magtermő ültetvények", "Kijelölt állományok", "Természetes állományok"]
        ],
        correct: [1],
        explanation: "1. Természetes állományok (genetika és egészség nem szabályozható), 2. Kijelölt állományok/hagyásfák (fenotípus és egészség ellenőrizhető, megporzás nem vagy alig), 3. Magtermő ültetvények (genetikai összetétel és egészségi állapot is szabályozható)."
      },
      {
        id: "s2q6",
        type: "single",
        prompt: "Melyik magplantázs-típust létesítik utódvizsgálati eredmények alapján meghatározott összetétellel és megporzási rendszerrel?",
        options: [
          "Közönséges magoncplantázs",
          "Szelektált plantázs",
          "Elit plantázs",
          "Természetes hagyásfa-állomány"
        ],
        correct: [2],
        explanation: "Az elit plantázs utódvizsgálati eredmények alapján meghatározott összetételű és megporzási rendszerű (lehet hibrid, öntermékenyülő vagy 50–100 klónos pánmiktikus erdészeti plantázs)."
      },
      {
        id: "s2q7",
        type: "single",
        prompt: "Miből telepítik a szelektált magplantázst?",
        options: [
          "Kiváló fenotípusú anyanövények magoncaiból",
          "Kiváló fenotípusú anyanövények vegetatív szaporulatából",
          "Véletlenszerűen gyűjtött erdei csemetékből",
          "Kizárólag beltenyésztett I1 magoncokból"
        ],
        correct: [1],
        explanation: "A közönséges magoncplantázs magoncokból, a szelektált plantázs pedig kiváló fenotípusú anyanövények vegetatív szaporulatából áll."
      },
      {
        id: "s2q8",
        type: "single",
        prompt: "Miért célszerű sajátgyökerű ültetési anyagot (vagy jól megkülönböztethető alanyon lévő oltványt) használni magtermő ültetvény létesítésekor?",
        options: [
          "Mert a sajátgyökerű fák soha nem igényelnek növényvédelmet",
          "Mert az alany sarjai virágzó állapotban idegen pollen immigrációjának veszélyét jelentik",
          "Mert az oltott fák nem hoznak csírázóképes magot",
          "Mert így nincs szükség izolációs távolságra"
        ],
        correct: [1],
        explanation: "Ha az alany sarjat hajt és az virágzik, nem kívánt idegen pollent juttathat a megporzásba, ami elrontja a magpopuláció genetikai összetételét."
      },
      {
        id: "s2q9",
        type: "single",
        prompt: "Mekkora izolációs távolság szükséges idegentermékenyülő fajok magtermő ültetvényénél a környező azonos vagy rokon fajú potenciális pollenadó fáktól?",
        options: ["100 m", "250 m", "1000 m", "50 m"],
        correct: [2],
        explanation: "Idegentermékenyülőknél 1000 m izolációs távolság szükséges mind az idegen pollen, mind a vírusfertőzés elkerülése érdekében."
      },
      {
        id: "s2q10",
        type: "multi",
        prompt: "Mely két tápelem ellátottsága kiemelt jelentőségű a magtermő ültetvények tápanyag-gazdálkodásában?",
        hint: "Két jó válasz lehetséges",
        options: ["Nitrogén (N)", "Foszfor (P)", "Kálium (K)", "Nátrium (Na)", "Klór (Cl)"],
        correct: [1, 2],
        explanation: "A magtermő ültetvényekben a talajvizsgálatokon alapuló tápanyag-gazdálkodás során a kálium (K) és a foszfor (P) ellátottság kiemelt jelentőségű a termés- és magképzéshez."
      },
      {
        id: "s2q11",
        type: "single",
        prompt: "Milyen metszést alkalmaznak a magtermő ültetvényben a korona kialakítása után?",
        options: [
          "Minden évben erős ifjító visszavágást",
          "Csak ritkító metszést",
          "Folyamatos tőkefejre vágást",
          "Egyáltalán nem metszik, és a tősarjakat is meghagyják"
        ],
        correct: [1],
        explanation: "A korona kialakítása után a magtermő ültetvényben csak ritkító metszést végeznek (emellett a tősarjakat rendszeresen eltávolítják)."
      },
      {
        id: "s2q12",
        type: "single",
        prompt: "Mi jellemző a gyümölcsszüretre és a feldolgozásra magtermesztés céljából?",
        options: [
          "Az érésgyorsító etilén használata kifejezetten ajánlott",
          "A feldolgozás során az erjedés általában kerülendő (kivétel a vadalma és vadkörte gyümölcshúsának puhítása)",
          "Minden fajt zöld, éretlen állapotban egyszerre rázógéppel szednek",
          "A húsos terméseket feldolgozás előtt 2 hétig meleg helyen tárolják"
        ],
        correct: [1],
        explanation: "Etilénes érésgyorsítás nem ajánlott, a lédús terméseket 1–2 napon belül feldolgozzák, és az erjedés kerülendő (kivéve a vadalma, vadkörte húsának kíméletes puhítását)."
      },
      {
        id: "s2q13",
        type: "single",
        prompt: "Milyen érettségi állapotban gyűjtik a vadrózsa (csipkebogyó) termését magtermesztés céljából?",
        options: [
          "Túlérett, megfagyott állapotban (XII–I.)",
          "Viaszérésben (VIII–IX.)",
          "Virágzás után közvetlenül (VI.)",
          "Kora tavasszal, áttelelés után (III.)"
        ],
        correct: [1],
        explanation: "A vadrózsa termését viaszérésben (VIII–IX. hónapban) gyűjtik, amikor a terméshús is értékesíthető és a magnyugalom még kevésbé mély."
      },
      {
        id: "s2q14",
        type: "single",
        prompt: "Melyik a kakukktojás a rövid életű magvak (néhány nap–hónap csírázóképesség) példái közül?",
        options: ["Nyár (Populus)", "Fűz (Salix)", "Juhar (Acer)", "Kemény maghéjú pillangósok (akác/Robinia)", "Szil (Ulmus)"],
        correct: [3],
        explanation: "A tavasszal/kora nyáron érő nyár, fűz, juhar és szil magvai rövid életűek, míg a kemény maghéjú magvak hosszú élettartamúak (15–20, akár 75–100 év)."
      },
      {
        id: "s2q15",
        type: "single",
        prompt: "Milyen hőmérsékleten és nedvességtartalom mellett tárolják a legtöbb hűtést igénylő faiskolai vetőmagot hűtött tárolóban?",
        options: [
          "1–5 °C-on, 3–8% mag-nedvességtartalommal",
          "18–22 °C-on, 30–40% mag-nedvességtartalommal",
          "-18 °C-on, 50% mag-nedvességtartalommal",
          "10–15 °C-on, 60% mag-nedvességtartalommal"
        ],
        correct: [0],
        explanation: "Hűtött magtárolóban általában 3–8% nedvességtartalmú magvakat tárolnak 1–5 °C-on, 20–65% relatív páratartalom mellett (légmentes tartályban akár disszikánssal, pl. kobalt-kloridos szilikagéllel)."
      },
      {
        id: "s2q16",
        type: "multi",
        prompt: "Mely fajok magvai igényelnek nyirkos, hideg (0–10 °C) tárolást magas relatív páratartalom mellett?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Quercus (tölgy)",
          "Corylus (mogyoró)",
          "Amorpha fruticosa",
          "Tilia (hárs) szobahőmérsékletű száraz tárolással",
          "Szárazon tárolt fenyőmagvak 1% víztartalommal"
        ],
        correct: [0, 1],
        explanation: "A rövid életű, kiszáradásra érzékeny magvakat – például Acer saccharinum, Corylus (mogyoró), Quercus (tölgy) – nyirkos, hideg (0–10 °C) körülmények között tároljuk."
      },
      {
        id: "s2q17",
        type: "single",
        prompt: "Milyen kártevő rajzását kell kiemelten figyelembe venni a magvak kelése után a magiskolában?",
        options: [
          "Cserebogár",
          "Szőlőmoly",
          "Almamoly",
          "Levéltetű kizárólag télen"
        ],
        correct: [0],
        explanation: "A magvak kelése után a legveszélyesebb talajlakó/kártevő veszély a cserebogár (és pajorjai), ezért rajzását figyelembe kell venni; emellett a palántadőlést okozó gombák is veszélyesek."
      },
      {
        id: "s2q18",
        type: "single",
        prompt: "Miért fontos a méhek kihelyezése a magtermő ültetvénybe virágzáskor?",
        options: [
          "A levéltetvek elriasztása miatt",
          "A megfelelő és egyenletes megporzás, valamint a nagyobb maghozam biztosítására",
          "A maghéj felpuhítására",
          "A tősarjak növekedésének gátlására"
        ],
        correct: [1],
        explanation: "A virágzási időszakban kihelyezett méhek biztosítják a megbízható megporzást és magasabb magtermést (még részben öntermékeny fajoknál is növeli a termést)."
      },
      {
        id: "s2q19",
        type: "single",
        prompt: "Melyik, a magvak előkészítéséhez kapcsolódó eljárást ábrázolja a rajz?",
        diagram: "retegezogodor",
        options: [
          "Magtisztítás úsztatással",
          "Rétegezőgödör kialakítása",
          "Emelt ágyásos magvetés",
          "Fás dugványok vermelése"
        ],
        correct: [1],
        explanation: "Az ábra a szabadföldi rétegezőgödröt mutatja pocok elleni hálóval kibélelve, váltakozó rétegzőközeg (homok/fűrészpor) és magrétegekkel, felül közeggel lezárva."
      },
      {
        id: "s2q20",
        type: "single",
        prompt: "Melyik vegetatív szaporításmód látható az ábrán (amely ellentéte az ivaros magvetésnek)?",
        diagram: "kozonseges_bujtas",
        options: [
          "Közönséges bujtás",
          "Feltöltéses bujtás",
          "Fejbujtás",
          "Légbujtás"
        ],
        correct: [0],
        explanation: "A rajz a közönséges bujtást mutatja: az anyanövény egy vesszőjét leívelik a talajba, rögzítik, majd a meggyökeresedett egyedet leválasztják."
      }
    ]
  },

  /* =========================================================================
     3. FELADATSOR – Magvizsgálat, magnyugalom, rétegezés és magcsemete-nevelés
     ========================================================================= */
  {
    id: "set-3",
    number: 3,
    badge: "3. feladatsor",
    title: "Magvizsgálat, magnyugalom és magcsemete-nevelés",
    subtitle: "ISTA magvizsgálatok, TTC-próba, magnyugalmi típusok, rétegezés és szabadföldi magiskola",
    sources: ["2. óra", "Tételek 14–15"],
    questions: [
      {
        id: "s3q1",
        type: "single",
        prompt: "Melyik nemzetközi szervezet előírásai alapján végzik a vetőmagok vizsgálatát?",
        options: ["UPOV", "ISTA", "ENA", "NÉBIH"],
        correct: [1],
        explanation: "A magvizsgálatokat a Magvizsgálók Nemzetközi Egyesülete (ISTA) által megadott szabványos módszerek alapján végzik."
      },
      {
        id: "s3q2",
        type: "single",
        prompt: "Hány százalékos tisztaságot várnak el az elsőosztályú gyümölcstermő vetőmagoktól (a vadkörte kivételével)?",
        options: ["75%", "85%", "98%", "60%"],
        correct: [2],
        explanation: "Elsőosztályú gyümölcstermő vetőmagoknál (kivéve vadkörte) a tisztasági követelmény 98 tömeg%."
      },
      {
        id: "s3q3",
        type: "single",
        prompt: "Miért szárítják az olajos magvakat víztartalom-meghatározáskor alacsonyabb hőmérsékleten (103 °C, 17 óra) a szokásos 130 °C (1–4 óra) helyett?",
        options: [
          "Mert 130 °C-on a magvak kicsíráznának",
          "Az illékony olajtartalom elpárolgásának elkerülése érdekében",
          "Mert az olajos magvak nem tartalmaznak vizet",
          "Csak az energiamegtakarítás miatt"
        ],
        correct: [1],
        explanation: "Olajos magvaknál 103 °C-on 17 órás szárítást alkalmaznak, hogy az olajtartalom ne párologjon el és ne torzítsa a víztartalom-mérést."
      },
      {
        id: "s3q4",
        type: "single",
        prompt: "Mit mutat ki a TTC-próba a magvizsgálat során?",
        options: [
          "A mag vírusmentességét",
          "Az élő szövetek légzési aktivitását (életképességét) vörös elszíneződéssel",
          "A mag pontos víztartalmát tömegszázalékban",
          "A maghéj keménységét"
        ],
        correct: [1],
        explanation: "A TTC-teszt biokémiai életképességi vizsgálat: az élő szövetek légzési enzimjei hatására a TTC vörösre színeződik. Fémzárolt vetőmag kereskedelmi forgalomba hozatalánál elvégzendő."
      },
      {
        id: "s3q5",
        type: "multi",
        prompt: "Mely eljárások tartoznak a GYORS életképességi magvizsgálatok közé?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Töréspróba",
          "Úsztatási próba",
          "ELISA teszt",
          "Kimetszett embrió laboratóriumi csíráztatása",
          "Röntgenográfia"
        ],
        correct: [0, 1],
        explanation: "A gyors (üzemi) életképességi vizsgálatok közé a töréspróba, a felmetszés és az úsztatási próba tartozik; a TTC, röntgenográfia és kimetszett embrió laborvizsgálat."
      },
      {
        id: "s3q6",
        type: "single",
        prompt: "Melyik magnyugalmi típusra jellemző, hogy a megfásodott csonthéj átengedi a vizet és a gázokat, de mechanikailag akadályozza a duzzadó mag kiterjedését?",
        options: [
          "Fizikai magnyugalom",
          "Mechanikai magnyugalom",
          "Morfológiai magnyugalom",
          "Inhibitorok kiváltotta nyugalom"
        ],
        correct: [1],
        explanation: "Mechanikai magnyugalomnál a vízfelvétel és gázcsere lehetséges, de a kemény csonthéj nem engedi a mag kiterjedését (rétegezés során a talaj és mikroorganizmusok puhítják fel). Fizikai magnyugalomnál maga a maghéj vízzáró."
      },
      {
        id: "s3q7",
        type: "single",
        prompt: "Hogyan szüntethető meg a fizikai magnyugalom (víz- és gázát nem eresztő maghéj)?",
        options: [
          "Szkarifikálással, koptatással, maratással, forrázással vagy feltöréssel",
          "Kizárólag 18 °C-os száraz szobai tárolással",
          "A maghéj viaszolásával",
          "Azonnali mélyfagyasztással"
        ],
        correct: [0],
        explanation: "A fizikai magnyugalom a vízzáró maghéj elvékonyításával, szkarifikálásával, koptatásával, savas maratásával, áztatásával/forrázásával vagy feltörésével oldható fel."
      },
      {
        id: "s3q8",
        type: "single",
        prompt: "Melyik magnyugalmi típusnál fejlődik az embrió a mag vízfelvétele után még csírázás nélkül (mert a mag leválásakor még fejletlen), pl. Fraxinus vagy Euonymus esetében?",
        options: [
          "Fizikai magnyugalom",
          "Morfológiai magnyugalom",
          "Másodlagos magnyugalom",
          "Kizárólag mechanikai nyugalom"
        ],
        correct: [1],
        explanation: "Morfológiai magnyugalom esetén az embrió a mag érésekor még nem teljesen fejlett; magasabb hőmérsékletű nedves periódus, majd hideghatás szükséges (pl. Fraxinus, Euonymus)."
      },
      {
        id: "s3q9",
        type: "single",
        prompt: "Melyik állítás NEM igaz a fiziológiai mélynyugalomra (embriónyugalom)?",
        options: [
          "Mérsékelt övi, ősszel érő fás növényeknél gyakori",
          "1–3 hónapos nyirkos, levegős, hideg kezeléssel (rétegezéssel) oldható fel",
          "Hideghatás nélkül is teljesen normális, erős növekedésű csíranövények fejlődnek",
          "A rétegezés közbeni kiszáradás másodlagos magnyugalmat idézhet elő"
        ],
        correct: [2],
        explanation: "Fiziológiai mélynyugalomnál hideghatás nélkül a csírázás elmarad, vagy (pl. kimetszett embriónál) a csíranövények törpék maradnak."
      },
      {
        id: "s3q10",
        type: "single",
        prompt: "Mi történik az inhibitorok (fenolok, kumarin, ABS) kiváltotta magnyugalom feloldása érdekében?",
        options: [
          "A gyümölcshúst eltávolítják, a magot többször átmossák és áztatják",
          "A magot a gyümölcshússal együtt kiszárítják",
          "A magot 50%-os alkoholos IVS-oldatba mártják",
          "A magot 130 °C-on hőkezelik"
        ],
        correct: [0],
        explanation: "Az inhibitorok a terméshúsban és a maghéjban halmozódnak fel; eltávolításuk a hús leszedésével, többszöri alapos átmosással és áztatással történik."
      },
      {
        id: "s3q11",
        type: "multi",
        prompt: "Mely helyeken végezhető el a gyakorlatban a magvak rétegezése?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Rétegezőgödörben vagy téglafalú hidegágyban",
          "Szabályozott légterű hűtőtárolóban",
          "Fűtött üvegház napos asztalán szárazon",
          "Szabadon kiterítve a talajfelszínen takarás nélkül"
        ],
        correct: [0, 1],
        explanation: "Rétegezés végezhető rétegezőgödörben, téglafalú hidegágyban, veremben/pince padozatán prizmákban, illetve legegyszerűbben szabályozott légterű hűtőtárolóban."
      },
      {
        id: "s3q12",
        type: "single",
        prompt: "Miért kell a szabadföldi rétegezőgödörben lévő magvakat többször átforgatni?",
        options: [
          "Hogy a magok teljesen kiszáradjanak",
          "A belső réteg túlzott felmelegedése (idő előtti kicsírázás) és a penészedés megelőzése érdekében",
          "Hogy a maghéj mechanikailag összetörjön",
          "A magvak méret szerinti osztályozása céljából"
        ],
        correct: [1],
        explanation: "Napsütésben a rétegzőközeg belső része átmelegedhet, ami idő előtti csírázáshoz vagy penészedéshez vezethet, ezért többször át kell forgatni."
      },
      {
        id: "s3q13",
        type: "single",
        prompt: "Mit jelöl a magcsemete-termesztésben az '1/1' jelölés?",
        options: [
          "Egyéves szabadgyökerű magcsemete (a vetés évében kitermelve)",
          "Egyéves pikírozott magonc",
          "Kétéves iskolázott magonc (1 év magiskola + 1 év erősítőiskola)",
          "Egyéves koronás oltvány"
        ],
        correct: [2],
        explanation: "1/0 = egyéves szabadgyökerű magcsemete; 1x0 = egyéves pikírozott magonc (előcsíráztatva, gyököcske visszacsípve); 1/1 = kétéves iskolázott magonc."
      },
      {
        id: "s3q14",
        type: "single",
        prompt: "Mekkora általában az ajánlott vetésmélység a szabadföldi magiskolában?",
        options: [
          "Mindig pontosan 10 cm, magmérettől függetlenül",
          "A mag átmérőjének 3–4-szerese (kötött talajon és tavasszal sekélyebben, homokon és ősszel mélyebben)",
          "A mag átmérőjének fele",
          "A mag átmérőjének 10-szerese"
        ],
        correct: [1],
        explanation: "A vetés mélysége általában a mag átmérőjének 3-szorosa (3–4×): nagyon kötött talajon kétszeres, könnyű homoktalajon akár négyszeres is lehet."
      },
      {
        id: "s3q15",
        type: "order",
        prompt: "Állítsa növekvő gyökérnyak-átmérő szerinti sorrendbe az alanycsemeték felhasználási kategóriáit (fent a legvékonyabb):",
        options: [
          ["12 mm felett (dió)", "9–12 mm (téli kézben oltás)", "6–9 mm (szemzés, oltás)", "3–5 mm (szemzés, erősítőiskola)"],
          ["3–5 mm (szemzés, erősítőiskola)", "6–9 mm (szemzés, oltás)", "9–12 mm (téli kézben oltás)", "12 mm felett (jellemzően dió)"],
          ["6–9 mm (szemzés)", "3–5 mm (erősítőiskola)", "12 mm felett (dió)", "9–12 mm (kézben oltás)"]
        ],
        correct: [1],
        explanation: "Osztályozás gyökérnyak-átmérő szerint: 3–5 mm (szemzés / erősítőiskola), 6–9 mm (szemzés / oltás), 9–12 mm (téli kézben oltás), 12 mm felett (általában dió, 12–14 mm)."
      },
      {
        id: "s3q16",
        type: "multi",
        prompt: "Mely gyümölcsfajokra jellemző a gyors vastagodás miatt a közvetlenül oltványtáblában történő magoncnevelés?",
        hint: "Két jó válasz lehetséges",
        options: ["Őszibarack", "Mandula", "Vadkörte", "Fenyőfélék", "Vadalma"],
        correct: [0, 1],
        explanation: "Az őszibarack és a mandula nagyon gyorsan vastagodik: tavaszi (előcsíráztatott, gyököcske-visszacsípett) vetésük után már augusztusra szemezhető méretűek lesznek az oltványtáblában."
      },
      {
        id: "s3q17",
        type: "single",
        prompt: "Milyen elővetemény a legalkalmasabb a szabadföldi magiskola és oltványiskola számára?",
        options: [
          "Kalászos gabona",
          "Frissen kivágott gyümölcsös",
          "Évelő lucerna közvetlenül vetés előtt",
          "Cukorrépa friss istállótrágyázással tavasszal"
        ],
        correct: [0],
        explanation: "A kalászos gabona korán lekerül a területről, jó gyomirtó hatású, nem hagy művelést akadályozó gyökérmaradványt, és az alá kijuttatható a szerves trágya."
      },
      {
        id: "s3q18",
        type: "single",
        prompt: "Melyik a kakukktojás a szabadföldi magiskolai sorelrendezési módok között?",
        options: [
          "Soros vetés (30–40 cm sortáv)",
          "Ikersoros vetés",
          "Ágyásos vetés (soros, pásztás, szórt)",
          "T-karos sövényelrendezés"
        ],
        correct: [3],
        explanation: "A T-karos elrendezés a fás dugvány-anyanövények kialakítása, míg a soros, ikersoros, ágyásos és barázdás-ágyásos vetés a magiskola sorelrendezési módjai."
      },
      {
        id: "s3q19",
        type: "single",
        prompt: "Melyik magelőkészítési létesítmény metszete látható az ábrán?",
        diagram: "retegezogodor",
        options: [
          "Téglafalú hidegágy üvegtetővel",
          "Rétegezőgödör pocokhálóval és váltakozó rétegekkel",
          "Konténeres telep vízbegyűjtő aknával",
          "Bujtvány-anyatelep bakhátolása"
        ],
        correct: [1],
        explanation: "A rajz a pocokhálóval bélelt rétegezőgödröt ábrázolja, amelyben a mag- és közeg- (homok, fűrészpor/perlit) rétegek váltakoznak."
      },
      {
        id: "s3q20",
        type: "single",
        prompt: "Melyik oltványiskolai műveletet mutatja az ábra, amelyet a szemzett magoncokon a 2. év tavaszán végeznek?",
        diagram: "szemre_metszes",
        options: [
          "Palástra metszés",
          "Szemre metszés",
          "Hónaljazás",
          "Koronába csípés"
        ],
        correct: [1],
        explanation: "A szemre metszés során a nemes szem felett az alanyt ferdén, a szemmel ellentétes oldal felé lejtő vágással távolítják el, hogy a nemes rügy csúcsi helyzetbe kerüljön és a víz ne folyjon rá."
      }
    ]
  },

  /* =========================================================================
     4. FELADATSOR – Klónbiológia, juvenilitás és vírusmentes rendszer
     ========================================================================= */
  {
    id: "set-4",
    number: 4,
    badge: "4. feladatsor",
    title: "Klónbiológia, juvenilitás és vírusmentes rendszer",
    subtitle: "Topofízis, ciklofízis, kiméra, patogének, törzsültetvények, virológiai tesztek, UPOV és fajtajegyzék",
    sources: ["3. óra", "Tételek 5–9"],
    questions: [
      {
        id: "s4q1",
        type: "single",
        prompt: "Mi a klón pontos meghatározása?",
        options: [
          "Két faj keresztezéséből származó F1 hibrid állomány",
          "Egyetlen egyed ivartalanul szaporított utódainak összessége",
          "Azonos földrajzi területről gyűjtött magoncok populációja",
          "Kizárólag in vitro laboratóriumban előállított növények csoportja"
        ],
        correct: [1],
        explanation: "A klón egyetlen egyed ivartalanul (vegetatívan) szaporított utódainak összessége, amely elvileg az anyanövénnyel azonos genommal rendelkezik."
      },
      {
        id: "s4q2",
        type: "single",
        prompt: "Melyik epigenetikus jelenség magyarázza, hogy fenyőknél a csúcshajtásból nevelt dugvány felfelé törő, míg az oldalhajtásból szedett dugvány elterülő/törpe habitusú marad?",
        options: ["Ciklofízis", "Topofízis", "Kimérizmus", "Apomixis"],
        correct: [1],
        explanation: "A topofízis a növényen elfoglalt helyzettől függő (helybeli) eltérés a szaporítóanyagban. Fenyőféléknél egész életükre megmarad (pl. Juniperus 'Skyrocket')."
      },
      {
        id: "s4q3",
        type: "single",
        prompt: "Mi a ciklofízis?",
        options: [
          "Kórokozók által kiváltott levélsárgulás",
          "Az egyedfejlődési fázisokra (időbeli öregedésre) visszavezethető variabilitás",
          "A gyökérnyak átmérőjének ingadozása",
          "A fajták kereskedelmi névvédelme"
        ],
        correct: [1],
        explanation: "A ciklofízis időbeli változás az egyedfejlődési fázisok (embrionális–juvenilis–átmeneti–adult) mentén; pl. a pikkelylevelű örökzöldek juvenilis alakja (retinospóra) vagy a borostyán termőkori alakja vegetatívan rögzíthető."
      },
      {
        id: "s4q4",
        type: "single",
        prompt: "Miért mutatnak gyakran reverziót (visszaütést az alapfajra) a kiméra típusú fajtákról (pl. variegata változatok, Piros Vilmos) szedett vízhajtások?",
        options: [
          "Mert a vízhajtások mindig vírusfertőzöttek",
          "Mert a kiméra jelleg sokszor csak a külső sejtsorokban van jelen, az endogén eredetű vízhajtások pedig a belső, nem mutált szövetekből erednek",
          "Mert a vízhajtások generatív úton képződnek",
          "Mert a vízhajtásoknak nincs csúcsmerisztémájuk"
        ],
        correct: [1],
        explanation: "A kimérák csúcsmerisztémával relatíve stabilan szaporíthatók, míg az endogén eredetű vízhajtások a nem mutált belső szövetekből eredve reverziót mutatnak (pl. Acer platanoides 'Odessana')."
      },
      {
        id: "s4q5",
        type: "multi",
        prompt: "Mely jellemzők igazak a növények juvenilis (fiatalkori) szakaszára?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Nagyobb regenerációs készség és járulékos gyökérképzési hajlam",
          "Bőséges virág- és termésképzés jellemzi",
          "A reproduktív fázisba való átmenet képességének hiánya",
          "Gyengébb gyökeresedési hajlam, mint az idős termőfáknál",
          "Szaporítóanyag-termelésre egyáltalán nem alkalmas"
        ],
        correct: [0, 2],
        explanation: "A juvenilis fázisban nincs virág/termés, de sokkal jobb a regenerációs készség és a gyökeresedési hajlam, ezért törzsültetvényekben erős metszéssel tartják fenn (rejuvenalizáció)."
      },
      {
        id: "s4q6",
        type: "single",
        prompt: "Hogyan segíthető elő a nemesítésben a magoncok maturációja (termőre fordulásának felgyorsítása)?",
        options: [
          "Minden évben tőkefejre történő erős visszametszéssel",
          "Folyamatos növekedéssel csúcsrügyből, valamint a hajtáscsúcs termőkorú fákra vagy törpe alanyokra oltásával",
          "Etiolálással és fóliatakarással",
          "Vízhajtások indukciójával"
        ],
        correct: [1],
        explanation: "A maturációt a visszametszés kerülése, a csúcsrügyből való folyamatos növekedés, valamint termő fákra vagy törpe alanyokra történő oltás gyorsítja (pl. 2–3 éven belül kóstolható termés)."
      },
      {
        id: "s4q7",
        type: "single",
        prompt: "Melyik kórokozócsoport NEM szisztémikus (nem terjed szisztematikusan a növény egészében)?",
        options: [
          "Vírusok",
          "Viroidok",
          "Mikoplazmák",
          "A legtöbb gomba és baktérium"
        ],
        correct: [3],
        explanation: "Szisztémikusak a vírusok, viroidok, mikoplazmák (és bizonyos baktériumok/nematódák); a gombák és baktériumok többsége nem szisztémikus."
      },
      {
        id: "s4q8",
        type: "order",
        prompt: "Állítsa helyes hierarchikus sorrendbe a hazai vírusmentes gyümölcs-szaporítóanyag-termesztés rendszerének szintjeit (fent a kiinduló, legszigorúbb szint):",
        options: [
          ["Bázis (üzemi) törzsültetvény", "Központi törzsültetvény (Prebázis)", "Certifikált faiskolák"],
          ["Központi törzsültetvény (Prebázis)", "Üzemi törzsültetvény (Bázis)", "Certifikált faiskolák"],
          ["Certifikált faiskolák", "Üzemi törzsültetvény (Bázis)", "Központi törzsültetvény (Prebázis)"]
        ],
        correct: [1],
        explanation: "A lánc csúcsán a Központi Törzsültetvény (Prebázis állomány, izolációs háló és zsilipes rendszer alatt) áll, innen szaporítják az üzemi (Bázis) törzsültetvényeket, majd ezekből a certifikált faiskolák állítják elő az oltványokat."
      },
      {
        id: "s4q9",
        type: "single",
        prompt: "Melyik állítás igaz a Központi Törzsültetvényre (Prebázis állomány)?",
        options: [
          "Innen vásárolnak közvetlenül a lakossági kiskerttulajdonosok",
          "Sűrű izolációs háló alatt, zsilipes beléptetéssel, a talajtól elkülönítve, kóddal ellátva tartják fenn a növényeket",
          "Szabadföldön, izoláció nélkül, normál termő gyümölcsösként működik",
          "Csak dísznövények számára létezik"
        ],
        correct: [1],
        explanation: "A Prebázis állomány izolációs háló alatt (amely a levéltetveket sem engedi be), zsilipes fertőtlenítő beléptetéssel, talajtól elkülönítve található; a faiskolák nem innen, hanem a Bázis törzsültetvényből vásárolnak."
      },
      {
        id: "s4q10",
        type: "single",
        prompt: "Mi a Shirofugen tesztelés?",
        options: [
          "Színreakción alapuló szerológiai laboratóriumi teszt",
          "Csonthéjas alanyok biológiai vírustesztje, ahol a tesztnövényen a vírustünet elszíneződésben/reakcióban jelenik meg",
          "A vetőmagok tisztaságának mérése",
          "Almatermésűek fagyállósági vizsgálata"
        ],
        correct: [1],
        explanation: "A Shirofugen tesztelés a csonthéjasok érzékeny indikátornövényes vírustesztje, amely rendkívül érzékenyen jelzi a vírusfertőzést."
      },
      {
        id: "s4q11",
        type: "single",
        prompt: "Melyik virológiai módszer alapul ellenanyag-kötődésen és színreakción, ahol a szín erőssége a víruskoncentrációt jelzi?",
        options: [
          "ELISA teszt",
          "TTC teszt",
          "Szabadföldi főtesztelés",
          "Röntgenográfia"
        ],
        correct: [0],
        explanation: "Az ELISA (enzyme-linked immunosorbent assay) szerológiai, színváltozáson alapuló módszer, amely akár gyors/szabadföldi formában is alkalmazható."
      },
      {
        id: "s4q12",
        type: "single",
        prompt: "Mit igazol a KÉK színű címke az EU certifikációs rendszerében a narancssárga címkével szemben?",
        options: [
          "A kék címke dísznövényt, a narancssárga gyümölcsfát jelöl",
          "A kék címke NÉBIH által bevizsgált, vírusmentes (certifikált) növényt jelöl, míg a narancssárga (C.A.C.) esetén a szabályokat betartották, de nem történt tesztelés",
          "A kék címke szabad fajtát, a narancssárga védett fajtát jelöl",
          "A kék címke magoncot, a narancssárga klónalanyt jelöl"
        ],
        correct: [1],
        explanation: "A kék címke a NÉBIH által bevizsgált vírusmentes (certifikált) árut jelöli; a narancssárga címke azt mutatja, hogy a termelési szabályokat betartották, de hatósági vírustesztelés nem történt."
      },
      {
        id: "s4q13",
        type: "single",
        prompt: "Hány évig tart a szabadalmi oltalom (®) fás növényeknél az UPOV egyezmény alapján?",
        options: [
          "5 év (+1 év)",
          "10 év (nem hosszabbítható)",
          "18 év (további 3 évvel meghosszabbítható)",
          "Korlátlan ideig"
        ],
        correct: [2],
        explanation: "Az UPOV egyezmény alapján fás növényeknél a szabadalmi oltalom (®) tartama 18 év, amely további 3 évvel meghosszabbítható; ezt követően a fajta szabad fajtává válik."
      },
      {
        id: "s4q14",
        type: "single",
        prompt: "Miben különbözik a ™ (trade mark) a ® (szabadalmi oltalom) védelemtől?",
        options: [
          "A ™ a fajta genetikáját védi, a ® csak a csomagolást",
          "A ™ a kereskedelmi névre vonatkozik és korlátlan ideig fenntartható, míg a ® a fajta genetikáját védi meghatározott ideig",
          "A ™ használatához nem kell a fajtajogosult engedélye",
          "A kettő nem kombinálható ugyanazon fajtánál"
        ],
        correct: [1],
        explanation: "A ® a növény genetikáját védi (fásaknál 18+3 év), a ™ a névre vonatkozó kereskedelmi áruvédjegy, amely korlátlan ideig fenntartható. Létezik kettős védelem is (pl. Sweetheart® Sumtare)."
      },
      {
        id: "s4q15",
        type: "multi",
        prompt: "Mely feltételek tartoznak az UPOV fajtaoltalom DUS követelményrendszerébe?",
        hint: "Három jó válasz lehetséges",
        options: [
          "Differenciabilitás (megkülönböztethetőség)",
          "Uniformitás (egyneműség)",
          "Stabilitás",
          "Domestikáció",
          "Sterilitás"
        ],
        correct: [0, 1, 2],
        explanation: "A DUS rövidítés a Differenciabilitás, Uniformitás és Stabilitás követelményeit jelöli (emellett feltétel az újdonság és a szabályos fajtanév is)."
      },
      {
        id: "s4q16",
        type: "single",
        prompt: "Miért korlátozzák a gyümölcstermő növényeknél a vegetatív szaporulati fokozatok számát?",
        options: [
          "Mert a díszcserjéknél is tilos a többszöri továbbszaporítás",
          "A fajtaazonosság megőrzése, a szomatikus mutációk felhalmozódásának és a vírusfertőzés terjedésének megelőzése érdekében",
          "Mert a második szaporulati foktól a növények már nem gyökeresednek",
          "Csak a licencdíjak növelése érdekében"
        ],
        correct: [1],
        explanation: "Az anyanövény öregedésével és a szaporulati fokozatok növekedésével nő a szomatikus variációk és a NÉBIH által nem ellenőrzött fertőzések kockázata (ezért áru-almafaoltványról nem szedhető oltóvessző)."
      },
      {
        id: "s4q17",
        type: "single",
        prompt: "Melyik a kakukktojás a fajtaazonosság faiskolai megőrzésének gyakorlati eszközei közül?",
        options: [
          "Helyszínrajz készítése a területről",
          "Függő címke és földbe szúrt időtálló karó alkalmazása",
          "Szedési napló és származási bizonyítvány vezetése",
          "A fajták szándékos kevert ültetése a jobb megporzás érdekében"
        ],
        correct: [3],
        explanation: "A fajtaazonosság megőrzéséhez a fajták és klónok egyértelmű elkülönítése, helyszínrajz, időtálló jelölés, szedési napló és származási bizonyítvány szükséges."
      },
      {
        id: "s4q18",
        type: "single",
        prompt: "Melyik kategória tartozik a Nemzeti Fajtajegyzék I. részébe?",
        options: [
          "Államilag elismert fajták (árufajták és választékbővítő fajták)",
          "Visszavont állami elismerésű fajták",
          "Kizárólag C.A.C. minőségű szállítói fajták",
          "Próbatermesztésre engedélyezett, vizsgálat alatt álló fajták"
        ],
        correct: [0],
        explanation: "I. Nemzeti fajtajegyzék: államilag elismert árufajták és választékbővítő fajták. II. Egyedileg engedélyezettek (próbatermesztés stb.). III. Meghatározott ideig forgalmazhatók (visszavont elismerés)."
      },
      {
        id: "s4q19",
        type: "single",
        prompt: "Melyik, szabadföldi vírustesztelésnél (is) alkalmazott eljárást ábrázolja a séma?",
        diagram: "t_szemzes",
        options: [
          "T-szemzés",
          "Közönséges bujtás",
          "Rétegezés",
          "Fás dugványozás"
        ],
        correct: [0],
        explanation: "A T-szemzés nemcsak az oltványnevelés legfontosabb módja, hanem szabadföldi gyorstesztelésnél (pl. szilvahimlő / PPV kimutatására GF 31 indikátoron) is használják."
      },
      {
        id: "s4q20",
        type: "single",
        prompt: "Melyik szemzési mód látható az ábrán, amely a héj elválásától függetlenül bármikor elvégezhető?",
        diagram: "chip_szemzes",
        options: [
          "Chip-szemzés",
          "Héj alá oltás",
          "Angolnyelves párosítás",
          "Légbujtás"
        ],
        correct: [0],
        explanation: "A chip-szemzés (egyrügyes táskás lapozás) fás résszel együtt metszett szempajzsot illeszt, így akkor is elvégezhető, amikor az alany nem adja a héját."
      }
    ]
  }
);

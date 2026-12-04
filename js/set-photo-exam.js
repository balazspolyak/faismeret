// Fotózott vizsgafeladatsor (7 feltöltött lap – 60 kérdés, ellenőrzött és javított megoldókulcs)
window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push({
  id: "set-photo-exam",
  number: 0.5,
  badge: "Fotózott vizsgasor",
  title: "Fotózott vizsgafeladatsor – Teljes 60 kérdéses teszt",
  subtitle: "A Drive mappába feltöltött 7 fotózott vizsgalap (1–60. kérdés) feldolgozása, ellenőrzött és javított megoldókulccsal",
  sources: ["Fotózott vizsga (1–60)", "Ellenőrzött kulcs"],
  questions: [
    {
      id: "peq1",
      type: "single",
      prompt: "Melyik gyümölcsfajnál eredményesebb a téli kézbenoltás?",
      options: ["őszibarack", "meggy", "dió", "cseresznye"],
      correct: [2],
      explanation: "A dió szabadföldi szemzése a magas csersav-/juglontartalom és a 26–28 °C-os kalluszképzési hőigény miatt gyengébben ered, ezért a szabályozott melegkamrás téli kézbenoltás az eredményesebb. (A fotózott lapon nem volt bejelölt válasz.)"
    },
    {
      id: "peq2",
      type: "single",
      prompt: "Milyen szemzési módot alkalmazunk, amikor az alany adja a héját?",
      options: ["ablakos szemzés", "chip szemzés", "T-szemzés", "vesszős szemzés"],
      correct: [2],
      explanation: "A T-szemzés egyrügyes héj alá oltás, ezért elengedhetetlen feltétele, hogy az alany jó nedvkeringésű legyen és könnyen elváljon (adja) a héja."
    },
    {
      id: "peq3",
      type: "single",
      prompt: "Mikor használhatjuk a chip-szemzést?",
      options: [
        "szemzési időben bármikor",
        "ha az alany adja a héját",
        "pótszemzésre szeptemberben",
        "téli kézbenoltásnál"
      ],
      correct: [0],
      explanation: "A chip-szemzés (egyrügyes táskás lapozás) a 27. tétel és a 4. óra szerint szemzési időben bármikor végezhető, függetlenül attól, hogy az alany adja-e a héját. (A fotózott lapon nem volt bejelölt válasz.)"
    },
    {
      id: "peq4",
      type: "multi",
      prompt: "Milyen készáru típusokat kapunk két év alatt nyári alvószemzéssel?",
      hint: "Két jó válasz lehetséges",
      options: [
        "suháng",
        "kétéves koronás oltvány",
        "egyéves koronás oltvány",
        "gyümölcstermő bokor",
        "iskolázott fa"
      ],
      correct: [0, 2],
      explanation: "Nyári alvószemzésnél az alany 1. év tavaszán kerül kiültetésre, nyáron szemzik, és a 2. év őszére suháng vagy másodrendű hajtásokból nevelt egyéves koronás oltvány lesz belőle (a kétéves koronáshoz 3. év szükséges)."
    },
    {
      id: "peq5",
      type: "single",
      prompt: "Hogyan nevezzük az oltványokon képződő alanyhajtások eltávolítását?",
      options: ["hónaljazás", "vadalás", "gallérozás", "csirkézés"],
      correct: [1],
      explanation: "Az alany törzsén és gyökérnyakán előtörő vadhajtások tőből való eltávolítását vadalásnak nevezzük."
    },
    {
      id: "peq6",
      type: "single",
      prompt: "Hány évig tart a suháng előállítása téli kézbenoltás esetén?",
      options: ["2 év", "1 év", "3 év", "4 év"],
      correct: [1],
      explanation: "A téli kézbenoltás egyéves technológia: télen oltják és tárolják, tavasszal kiültetik, őszre pedig kész suhángot ad."
    },
    {
      id: "peq7",
      type: "single",
      prompt: "Mi a jelentősége a hónaljazásnak?",
      options: [
        "a törzs kialakítása a gyümölcsoltványon",
        "nincs jelentősége",
        "koronakialakítás",
        "dekoratív célja van"
      ],
      correct: [0],
      explanation: "A hónaljazás során a nemes hajtás alsó szakaszán (a szabványos 60/80 cm-es törzsmagasságig) eltávolítják az oldalhajtásokat, így alakul ki a tiszta, elágazásmentes törzs."
    },
    {
      id: "peq8",
      type: "multi",
      prompt: "Milyen munkákat kell elvégezni közvetlenül a szemzés előtt?",
      hint: "Két jó válasz lehetséges",
      options: ["vadalás", "kibontás", "feltisztítás", "hónaljazás", "csirkézés"],
      correct: [1, 2],
      explanation: "Közvetlenül a szemzés előtt a gyökérnyak szabaddá tétele (kibontás) és az alany törzsének alsó részén a feltisztítás (majd letörlés) történik. A hónaljazás a 2. évben, a nemes hajtáson végzett művelet! (A fotózott lapon hibásan a c és d volt bekarikázva.)"
    },
    {
      id: "peq9",
      type: "single",
      prompt: "Mi az első munkaművelet a nyári alvószemzéssel történő oltványnevelés 2. évében?",
      options: ["vadalás", "szemremetszés", "koronába metszés", "feltisztítás"],
      correct: [1],
      explanation: "A 4. óra és a 43. tétel alapján a 2. év kora tavasszal (február vége–március eleje) a szemremetszéssel indul, hogy a beszemzett nemes rügy csúcshelyzetbe kerüljön. (A fotózott lapon hibásan a c volt bekarikázva.)"
    },
    {
      id: "peq10",
      type: "order",
      prompt: "Melyik a helyes sorrend a szemzés munkafolyamatában?",
      options: [
        ["kibontás", "letörlés", "kötözés", "szemzés"],
        ["szemzés", "kötözés", "letörlés", "kibontás"],
        ["kibontás", "letörlés", "szemzés", "kötözés"],
        ["kötözés", "kibontás", "szemzés", "kötözés"]
      ],
      correct: [2],
      explanation: "A szemzés munkafolyamata: a gyökérnyak kibontása → a törzs ronggyal való letörlése → maga a szemzés → a szemzés alulról felfelé történő bekötözése."
    },
    {
      id: "peq11",
      type: "single",
      prompt: "Honnan szerezzük be a gyümölcsfák szemzéséhez szükséges szemzőhajtásokat?",
      options: [
        "szemzőhajtás törzsültetvény",
        "kertészeti áruház",
        "bemutatókert",
        "faiskolai lerakat"
      ],
      correct: [0],
      explanation: "A fajtaazonos, vírusmentes és hatóságilag ellenőrzött szemzőhajtások forrása a szemzőhajtás-termő törzsültetvény."
    },
    {
      id: "peq12",
      type: "single",
      prompt: "Az alábbiak közül melyik állítás hamis!",
      options: [
        "A szemzés egy rügyes oltás.",
        "A tavaszi hajtószemzés csak jövő tavasszal hajt ki.",
        "A nyári alvószemzés a következő év tavaszán hajt ki.",
        "A T-szemzés szempajzsa kevesebb fás szövetet tartalmaz, mint a chip-szemzés szempajzsa."
      ],
      correct: [1],
      explanation: "A tavaszi (vagy kora nyári) hajtószemzés még ugyanabban a tenyészidőszakban kihajt – csak a nyári alvószemzés marad nyugalomban a következő tavaszig."
    },
    {
      id: "peq13",
      type: "single",
      prompt: "Hogyan nevezzük az oltványokon képződő oldalhajtásoknak a kívánt törzsmagasságig történő eltávolítását?",
      options: ["vadalás", "hónaljazás", "koronába csípés", "gallérozás"],
      correct: [1],
      explanation: "A nemes sudáron a kívánt törzsmagasság (általában 60–80 cm) alatt megjelenő másodrendű oldalhajtások eltávolítása a hónaljazás."
    },
    {
      id: "peq14",
      type: "single",
      prompt: "Mit ábrázol az alábbi kép?",
      diagram: "t_szemzes",
      options: ["oldallapozás", "T-szemzés", "oldal ékezés", "chip szemzés"],
      correct: [1],
      explanation: "A T alakú kéregbemetszés, a vékony szempajzs becsúsztatása és a bekötözés a T-szemzés lépéseit mutatja."
    },
    {
      id: "peq15",
      type: "multi",
      prompt: "Mire kell figyelni a T-szemzés szempajzs vágásánál?",
      hint: "Két jó válasz lehetséges",
      options: [
        "ne vágjuk el a kezünket",
        "a szemzőhajtás csúccsal felfelé legyen",
        "a szemzőhajtás csúccsal lefelé legyen",
        "kevés fa résszel vágjuk"
      ],
      correct: [2, 3],
      explanation: "A 4. óra anyaga alapján T-szemzésnél a szemzőhajtást fejjel (csúccsal) lefelé tartjuk, és nagyon kevés fás résszel vágjuk le a szempajzsot. (A fotózott lapon hibásan 3 opció – a, b, d – volt bekarikázva.)"
    },
    {
      id: "peq16",
      type: "multi",
      prompt: "Mire kell az alábbiak közül figyelni a szemzés lekötözésekor, ha csak tavasszal távolítjuk el a fóliát?",
      hint: "Két jó válasz lehetséges",
      options: [
        "ne árnyékolják az alany levelei",
        "a levélnyelet letörjük",
        "a szemet ne kössük le",
        "kössük le a szemet"
      ],
      correct: [1, 2],
      explanation: "Ha a kötözőfólia tavaszig fennmarad, a rügyet (szemet) nem szabad lekötni, hogy ne fülledjen be és zavartalanul átteleljen; a visszamaradó levélnyélcsonkot pedig lekötözéskor eltávolítják, hogy ne szoruljon a fólia alá és ne okozzon rothadást (az alany árnyékolása ezzel szemben nem káros, sőt véd a napégéstől). (A fotózott lapon az a és c volt bekarikázva.)"
    },
    {
      id: "peq17",
      type: "multi",
      prompt: "Mire kell figyelni a chip-szemzés szempajzs vágásánál?",
      hint: "Két jó válasz lehetséges",
      options: [
        "szemzőhajtás csúccsal felfelé legyen",
        "nagyobb farésszel vágjuk",
        "a szemzőhajtás csúccsal lefelé legyen",
        "hogy leszedjük a levélnyelet is"
      ],
      correct: [0, 1],
      explanation: "Chip-szemzésnél (egyrügyes táskás lapozás) a szemzőhajtást csúccsal felfelé tartva, fentről lefelé haladva vágjuk ki a szempajzsot, a T-szemzésnél nagyobb fás résszel együtt. (A fotózott lapon hibásan az a és d volt bekarikázva.)"
    },
    {
      id: "peq18",
      type: "single",
      prompt: "Mit ábrázol az alábbi kép?",
      diagram: "chip_szemzes",
      options: ["oldalékezés", "héj alá oltás", "T-szemzés", "chip szemzés"],
      correct: [3],
      explanation: "Az alanyon vágott ferde alapú fészek és a fás résszel kivágott szempajzs beillesztése a chip-szemzést ábrázolja. (A fotózott lapon hibásan a b – héj alá oltás – volt bekarikázva.)"
    },
    {
      id: "peq19",
      type: "single",
      prompt: "Mi a szemremetszés utáni következő munkaművelet a nyári alvószemzéssel történő oltványnevelés 2. évében?",
      options: ["hónaljazás", "koronába csípés", "vadalás", "kibontás"],
      correct: [2],
      explanation: "A 2. évi munkaműveletek sorrendje: szemremetszés → vadalás (az alanyról előtörő vadhajtások eltávolítása) → hónaljazás → koronába csípés. (A fotózott lapon hibásan a b volt bekarikázva.)"
    },
    {
      id: "peq20",
      type: "single",
      prompt: "Mire nem kell figyelni a szemzőhajtás előkészítésénél?",
      options: [
        "a levelek számára",
        "a levelek eltávolítására",
        "a levélnyelek rövidre csípésére",
        "ha van, akkor a pálhalevelek eltávolítására"
      ],
      correct: [0],
      explanation: "A szemzőhajtás előkészítésekor minden levéllemezt eltávolítanak kb. 1 cm-es levélnyélcsonk meghagyásával, és leszedik az esetleges pálhaleveleket – a levelek számának nincs jelentősége. (A fotózott lapon hibásan a c volt bekarikázva.)"
    },
    {
      id: "peq21",
      type: "multi",
      prompt: "Melyik szaporítási módokat használná az alábbiakból, hogy megőrizze a fajtajelleget?",
      hint: "Két jó válasz lehetséges",
      options: ["dugványozás", "magvetés", "bujtás", "ivaros szaporítás"],
      correct: [0, 2],
      explanation: "A fajtajelleget (azonos genomot) a vegetatív szaporítási módok – itt a dugványozás és a bujtás – őrzik meg; a magvetés/ivaros szaporítás genetikailag hasad."
    },
    {
      id: "peq22",
      type: "multi",
      prompt: "Mely bujtásmódokat használják a faiskolák az alábbiak közül?",
      hint: "Két jó válasz lehetséges",
      options: ["feltöltéses", "lég", "sugaras", "közönséges", "por"],
      correct: [0, 2],
      explanation: "A faiskolai gyakorlatban a jó hozamú feltöltéses bujtást (fő eljárás, gépesíthető) és bizonyos esetekben a sugaras (vesszőfektetéses/kínai) bujtást használják."
    },
    {
      id: "peq23",
      type: "single",
      prompt: "Mely bujtásmód lenne még alkalmas üzemi szintű szaporításhoz a hozama miatt?",
      options: [
        "légbujtás",
        "sugaras (kínai, vesszőfektetéses)",
        "porbujtás",
        "közönséges"
      ],
      correct: [1],
      explanation: "A feltöltéses bujtás mellett a sugaras (kínai / vesszőfektetéses) bujtásnak nagy a hozama, mert a lefektetett vessző minden nóduszából új gyökeres bujtvány fejlődik (a közönséges bujtás csak 1 vesszőből 1 növényt ad). (A fotózott lapon hibásan a d volt bekarikázva.)"
    },
    {
      id: "peq24",
      type: "single",
      prompt: "Az anyanövény mely részét használjuk fel bujtásra a feltöltéses bujtás esetén?",
      options: ["azévi hajtás", "tavalyi vessző", "hajtáscsúcs", "gyökér"],
      correct: [0],
      explanation: "Feltöltéses bujtásnál a tőkefejre visszavágott anyatőből fejlődő azévi hajtásokat töltik fel fokozatosan bakháttal."
    },
    {
      id: "peq25",
      type: "single",
      prompt: "Mikor van a szervestrágya sorközökbe való kijuttatásának ideje a feltöltéses bujtásnál?",
      options: [
        "a bakhátak lebontása előtt",
        "év közben bármikor",
        "tavasszal, a feltöltés előtt",
        "télen"
      ],
      correct: [0],
      explanation: "A hivatalos mintafeladatsor megoldókulcsa alapján a feltöltéses bujtásnál a szervestrágyát a bakhátak lebontása előtt juttatják ki a sorközökbe."
    },
    {
      id: "peq26",
      type: "multi",
      prompt: "Az alábbiak közül mely szaporítási módok a legalkalmasabbak alanycsemete előállításához?",
      hint: "Két jó válasz lehetséges",
      options: ["szemzés", "párosítás", "magvetés", "fás dugványozás", "táskás lapozás"],
      correct: [2, 3],
      explanation: "Alanycsemetéket (magoncalanyt vagy klónalanyt) magvetéssel és autovegetatív eljárásokkal (pl. fás dugványozás, bujtás) állítanak elő; a szemzés, párosítás és táskás lapozás már a nemesítés (oltványkészítés) lépései."
    },
    {
      id: "peq27",
      type: "single",
      prompt: "Mely fajt dugványozhatjuk szeptember végén–október elején szabadföldbe?",
      options: ["ribiszke", "mandulabarack", "mirobalán", "sajmeggy"],
      correct: [0],
      explanation: "A ribiszke könnyen gyökeresedő, ezért fás dugványozását hagyományosan kora ősszel (szeptember vége–október eleje) szabadföldbe végzik, így már ősszel kalluszosodik és meggyökeresedik."
    },
    {
      id: "peq28",
      type: "multi",
      prompt: "Milyen fás dugványtípust választhatunk nehezen gyökeresedő fajhoz?",
      hint: "Két jó válasz lehetséges",
      options: [
        "ággyűrűs dugvány",
        "fordított dugvány",
        "hajtásdugvány",
        "levéldugvány",
        "szakított dugvány"
      ],
      correct: [0, 4],
      explanation: "Nehezen gyökeresedő fajoknál az idősebb ágrészből talpat/gyűrűt tartalmazó fás dugványtípusokat (ággyűrűs, szakított, kalapácsos dugvány) választják; a hajtásdugvány nem fás dugványtípus! (A fotózott lapon hibásan a c és e volt bekarikázva.)"
    },
    {
      id: "peq29",
      type: "multi",
      prompt: "Milyen gyökeresedést serkentő eljárásokat alkalmazhatunk a bujtásoknál?",
      hint: "Két jó válasz lehetséges",
      options: [
        "a vessző teljes átvágása",
        "az alapi rész bemetszése",
        "gyűrűzés",
        "lombtalanítás"
      ],
      correct: [1, 2],
      explanation: "Bujtásnál az alapi rész bemetszése és a gyűrűzés (háncsgyűrűzés / drótozás) megakasztja a háncsban a szénhidrátok és az auxin lefelé áramlását, ezzel serkenti a gyökérképződést."
    },
    {
      id: "peq30",
      type: "single",
      prompt: "Hány levelet szokás meghagyni hajtásdugványokon?",
      options: ["egyet sem", "2–3 levelet", "4–5 levelet", "az összeset"],
      correct: [1],
      explanation: "A hajtásdugványok felső részén rendszerint 2–3 levelet hagynak meg, hogy legyen elég asszimiláló felület, de ne legyen túlzott a párologtatás."
    },
    {
      id: "peq31",
      type: "single",
      prompt: "Miért használunk kis mennyiségű vízadagokat a dugványiskola öntözésénél a gyökeresedésig?",
      options: [
        "ne hűtse le a talajt",
        "tömörítse a talajt",
        "a talajművelés könnyítésére",
        "beiszapolásra"
      ],
      correct: [0],
      explanation: "A gyökeresedéshez meleg (20 °C körüli) és levegős közeg szükséges; a nagy adagú hideg víz lehűtené és levegőtlenné tenné a talajt."
    },
    {
      id: "peq32",
      type: "single",
      prompt: "Mitől függ a dugványok mérete?",
      options: [
        "a dolgozó kedvétől",
        "a hajtás hosszától",
        "fajtól, fajtától",
        "nem függ semmitől"
      ],
      correct: [2],
      explanation: "A dugványok mérete (hossza, vastagsága, rügyszáma) a fajtól és fajtától (ízköz-hossz, gyökeresedési hajlam) függ; egy hosszú vesszőből is több szabványos dugványt vágnak. (A fotózott lapon hibásan két válasz – b és c – volt bekarikázva.)"
    },
    {
      id: "peq33",
      type: "single",
      prompt: "Hány %-os IVS tartalmú gyökeresedést serkentő szert használunk a nehezen gyökeresedő fajoknál?",
      options: ["0,2 %", "0,4 %", "0,1 %", "1 %"],
      correct: [1],
      explanation: "Könnyen gyökeresedő fajokhoz 0,2%-os (2 ezrelékes), nehezen gyökeresedő fajokhoz 0,4%-os (4 ezrelékes) IVS (indol-vajsav) oldatot vagy port használnak."
    },
    {
      id: "peq34",
      type: "multi",
      prompt: "Milyen közegeket használunk a hajtásdugványok gyökereztetésekor?",
      hint: "Két jó válasz lehetséges",
      options: ["talaj", "tőzeg", "homok", "trágya", "agyag"],
      correct: [1, 2],
      explanation: "A hajtásdugványok gyökereztető közege steril, levegős és jó vízgazdálkodású keverék: főként tőzeg, homok (valamint perlit, kókuszrost)."
    },
    {
      id: "peq35",
      type: "multi",
      prompt: "Milyen módon óvhatjuk meg a hajtásdugványok leveleit a gyökereztetés folyamán?",
      hint: "Két jó válasz lehetséges",
      options: [
        "vízpermetezéssel",
        "fűtéssel",
        "öntözéssel",
        "szellőztetéssel",
        "fólia takarással"
      ],
      correct: [0, 4],
      explanation: "A levelek kiszáradását (turgorvesztését) finom víz-/ködpermetezéssel és párás mikroklímát adó fóliatakarással előzik meg."
    },
    {
      id: "peq36",
      type: "single",
      prompt: "Milyen gyakorisággal és szórásidővel permetezzük a vizet a hajtásdugványokra a gyökeresedés után?",
      options: [
        "ritkán, rövid ideig",
        "ritkán, hosszú ideig",
        "gyakran, rövid ideig",
        "gyakran, hosszú ideig"
      ],
      correct: [1],
      explanation: "Gyökeresedésig gyakran, rövid ideig permeteznek (a levelek hűtésére és párásítására), a gyökeresedés után viszont ritkán, hosszú ideig, hogy a gyökérzóna kapjon vizet és a növény fokozatosan edződjön."
    },
    {
      id: "peq37",
      type: "multi",
      prompt: "Milyen vetési elrendezést alkalmazunk ágyásos vetésnél?",
      hint: "Két jó válasz lehetséges",
      options: [
        "ágyásos szórva vetés",
        "ágyásos sorba vetés",
        "egysoros",
        "ikersoros"
      ],
      correct: [0, 1],
      explanation: "A 2. előadás és a 15. tétel szerint az ágyásos vetés két formája az ágyásos szórva vetés és az ágyásos sorba vetés; az egysoros és az ikersoros a szabadföldi soros vetés elrendezései. (A fotózott lapon hibásan a c és d volt bekarikázva.)"
    },
    {
      id: "peq38",
      type: "multi",
      prompt: "Milyen módon nem lombtalanítják a magcsemetéket az alábbiak közül?",
      hint: "Két jó válasz lehetséges",
      options: [
        "géppel, szíjas hengerrel",
        "füllesztéssel",
        "kézzel, egyesével",
        "lefagyasztással",
        "előmetszéssel"
      ],
      correct: [3, 4],
      explanation: "A 49. tétel szerinti valós lombtalanítási eljárások a kézi lombtalanítás, a füllesztés (csemetéknél), a verőszíjas gép, a levélszívó és a vegyszeres lombtalanítás – lefagyasztással és előmetszéssel NEM lombtalanítanak! (A fotózott lapon hibásan 3 válasz – a, c, e – volt bekarikázva.)"
    },
    {
      id: "peq39",
      type: "single",
      prompt: "Hogyan tároljuk a kitermelt alanycsemetéket télen?",
      options: [
        "szabadföldön",
        "5 °C körül hűtőtárolóban",
        "fűtött fóliasátorban",
        "fagyasztóban"
      ],
      correct: [1],
      explanation: "A 4. óra és a mintafeladatsor kulcsa szerint a kitermelt alanycsemetéket télen 5 °C körüli (párás, ~80% relatív páratartalmú) hűtőtárolóban tárolják."
    },
    {
      id: "peq40",
      type: "single",
      prompt: "Milyen szaporítási módot ábrázol a kép?",
      diagram: "hajtasdugvany",
      options: ["hajtásdugványozás", "fás dugványozás", "szemzés", "bujtás"],
      correct: [0],
      explanation: "A leveles hajtás feldarabolása, az alsó levelek eltávolítása és a felső 2–3 levéllemez visszakurtítása a hajtásdugványozás előkészítését ábrázolja."
    },
    {
      id: "peq41",
      type: "single",
      prompt: "Mikor alkalmazható a héj alá oltás?",
      options: [
        "ha az alany túl vékony",
        "bármikor",
        "ha az alany adja a héját",
        "téli kézbenoltásnál"
      ],
      correct: [2],
      explanation: "A héj alá oltás (25. tétel) csak akkor végezhető el, amikor tavasszal a nedvkeringés már megindult és az alany adja a héját (a háncs elválik a farésztől)."
    },
    {
      id: "peq42",
      type: "single",
      prompt: "Mit ábrázol az alábbi kép?",
      diagram: "athidalas",
      options: ["oldallapozás", "oldalékezés", "párosítás", "áthidalás"],
      correct: [3],
      explanation: "A nyúl/vad által körberágott fatörzs sebének áthidalása mindkét végén kihegyezett és a sérülés fölött-alatt a kéreg alá csúsztatott oltóvesszőkkel az áthidalás (áthidaló oltás). (A fotózott lapon a b és a d is be volt karikázva.)"
    },
    {
      id: "peq43",
      type: "single",
      prompt: "Téli kézbenoltás során milyen oltványtípust kapunk?",
      options: [
        "kétéves koronás oltvány",
        "egyéves koronás oltvány",
        "suháng",
        "Knipp-fa"
      ],
      correct: [2],
      explanation: "Mivel a téli kézbenoltásnál az alany gyökérzete még csak az 1. évben gyökeresedik be a szabadföldben, az egyéves technológia végére suhángot kapunk."
    },
    {
      id: "peq44",
      type: "single",
      prompt: "Legalább milyen magasságúnak kell lennie a suhángnak?",
      options: ["100 cm", "80 cm", "120 cm", "140 cm"],
      correct: [1],
      explanation: "A hazai gyümölcs-szaporítóanyag minőségi előírásai (64/2004. FVM rendelet / NÉBIH szabvány) és az 1. óra alapján a szabványos suháng magassága legalább 80 cm (gyenge növekedésű fajtakombinációknál 70 cm). (A fotózott lapon hibásan a c – 120 cm – volt bekarikázva.)"
    },
    {
      id: "peq45",
      type: "single",
      prompt: "Melyik résztől újítjuk meg a Knipp-fát?",
      options: [
        "a törzsétől",
        "kétéves csapjaitól",
        "csak a koronavesszőitől"
      ],
      correct: [0],
      explanation: "A Knipp-fa (törzsmegújított oltvány) lényege az egész törzs megújítása: a 2. év tavaszán a törzset erősen visszavágják (50–70 cm-en vagy a szemzés felett), így a törzs másodrendű, a rajta fejlődő lapos szögállású koronaágak pedig harmadrendű hajtások lesznek. (A fotózott lapon nem volt bejelölt válasz.)"
    },
    {
      id: "peq46",
      type: "single",
      prompt: "Milyen magasságban mérik a sorfák törzskörméretét?",
      options: ["30 cm", "50 cm", "100 cm", "130 cm"],
      correct: [2],
      explanation: "A faiskolai és ENA szabvány szerint a dísz- és sorfák törzskörméretét a talajfelszíntől 100 cm (1 méter) magasságban mérik (a 130 cm az erdészeti mellmagassági átmérő)."
    },
    {
      id: "peq47",
      type: "single",
      prompt: "Mi jellemző a parkfára?",
      options: [
        "nem virágozhat",
        "legalább 250 cm a törzsmagassága",
        "legalább 180 cm a törzsmagassága",
        "csak magastörzsbe oltott lehet"
      ],
      correct: [2],
      explanation: "A hazai díszfaiskolai minősítés szerint a parkfák törzsmagassága legalább 180 cm (az útsorfáké magasabb, jellemzően 220–250 cm), és természetesen virágozhatnak, illetve nem csak magastörzsbe oltottak lehetnek."
    },
    {
      id: "peq48",
      type: "multi",
      prompt: "Mely csemeték alkalmasak téli kézbenoltásra az alábbiakból?",
      hint: "Két jó válasz lehetséges",
      options: [
        "magcsemete",
        "hajtásdugvány csemete",
        "fásdugvány csemete",
        "málna sarjcsemete"
      ],
      correct: [0, 2],
      explanation: "Téli kézbenoltáshoz kellően vastag (6–12 mm gyökérnyakú), fásodott, nyugalmi állapotú alanycsemetére – magcsemetére vagy fásdugvány csemetére – van szükség; a málna sarjcsemete nem oltási alany, a hajtásdugvány csemete pedig az első évben jellemzően vékonyabb/érzékenyebb. (A fotózott lapon hibásan a b és d volt bekarikázva.)"
    },
    {
      id: "peq49",
      type: "multi",
      prompt: "Milyen oltványtípust kaphatunk nyári alvószemzés során a második év végén?",
      hint: "Két jó válasz lehetséges",
      options: [
        "magonc",
        "suháng",
        "egyéves koronás oltvány",
        "kétéves koronás oltvány",
        "hároméves koronás oltvány",
        "magastörzsű oltvány"
      ],
      correct: [1, 2],
      explanation: "Nyári alvószemzésnél a 2. év végére (az 1. év tavaszán ültetett alanyon) elágazás nélküli suháng vagy másodrendű hajtásokkal rendelkező egyéves koronás oltvány nyerhető. (A fotózott lapon csak a c volt bekarikázva, a b hiányzott.)"
    },
    {
      id: "peq50",
      type: "single",
      prompt: "Legalább hány koronavesszője kell legyen a szabványos egyéves koronás oltványnak, ha a sudarat nem számítjuk?",
      options: ["egy", "kettő", "három", "négy"],
      correct: [2],
      explanation: "A 4. óra és a hazai szabvány alapján a koronás oltványnak a központi tengely (sudár) mellett legalább 3 (vagy 4) beérett koronavesszővel kell rendelkeznie. (A fotózott lapon hibásan a b – kettő – volt bekarikázva.)"
    },
    {
      id: "peq51",
      type: "single",
      prompt: "Az alábbi állítások közül melyik NEM igaz?",
      options: [
        "A chip-szemzés egyrügyes héj alá oltás.",
        "A T-szemzés egyrügyes héj alá oltás.",
        "A téli kézbenoltást december és február között végzik.",
        "A téli kézbenoltáshoz a nemes nyugalmi állapotban lévő vesszőjét használják."
      ],
      correct: [0],
      explanation: "A 25. tétel szerint a chip-szemzés egyrügyes táskás lapozás (nem héj alá oltás!); a T-szemzés az egyrügyes héj alá oltás, és a téli kézbenoltást valóban december–február között, nyugalmi vesszővel végzik. (A fotózott lapon hibásan a c volt bekarikázva.)"
    },
    {
      id: "peq52",
      type: "multi",
      prompt: "Melyik oltásmódot használják az alábbiak közül, amikor a nemes oltóvesszője és az alany átmérője azonos?",
      hint: "Két válasz lehetséges",
      options: [
        "kecskeláb-ékezés",
        "párosítás",
        "hasítékoltás",
        "ribiszke zöldoltás"
      ],
      correct: [1, 3],
      explanation: "Azonos vastagságú alany és nemes esetén a párosítás és a (magastörzsű) ribiszke zöldoltása alkalmazható; a kecskeláb-ékezést és a fás hasítékoltást vastagabb alanynál használják. (A fotózott lapon csak a b volt bekarikázva.)"
    },
    {
      id: "peq53",
      type: "multi",
      prompt: "Az alábbiak közül mely oltásmódokat alkalmazzák üzemi szaporításra faiskolákban?",
      hint: "Két jó válasz lehetséges",
      options: [
        "kecskeláb-ékezés",
        "nyitott sípolás",
        "táskás lapozás",
        "angolnyelves párosítás"
      ],
      correct: [2, 3],
      explanation: "A 4. óra és a 25. tétel alapján a faiskolai üzemi szaporítás (kézben és szabadföldi oltás) két fő oltásmódja az angolnyelves párosítás és a táskás lapozás (míg az ékoltások – pl. kecskeláb-ékezés – főleg idősebb fák átoltásánál vagy egyes magastörzsű díszfáknál fordulnak elő). (A fotózott lapon az a és d volt bekarikázva.)"
    },
    {
      id: "peq54",
      type: "multi",
      prompt: "Az alábbi oltásmódok közül melyik lehet csak gépi oltás?",
      hint: "Két válasz lehetséges",
      options: [
        "angolnyelves párosítás",
        "csapos",
        "nyerges",
        "közönséges párosítás"
      ],
      correct: [1, 2],
      explanation: "A közönséges és az angolnyelves párosítás hagyományos kézi oltásmódok, míg a speciális profilú csapos és nyerges oltás (a lamellás és omega oltáshoz hasonlóan) gépi oltás. (A fotózott lapon hibásan csak a d volt bekarikázva.)"
    },
    {
      id: "peq55",
      type: "single",
      prompt: "Mit ábrázol az alábbi kép?",
      diagram: "kozonseges_parositas",
      options: ["oldallapozás", "héj alá oltás", "párosítás", "oldalékezés"],
      correct: [2],
      explanation: "Az azonos átmérőjű alanyon és nemes oltócsapon ejtett két egyforma, egyszerű ferde metszlap összeillesztése a közönséges párosítás."
    },
    {
      id: "peq56",
      type: "single",
      prompt: "Mit jelent útsorfáknál a 18/20 jelzés?",
      options: [
        "a növény magasságát cm-ben",
        "a földlabda méretét cm-ben",
        "a törzs körméretét cm-ben egyméteres magasságban",
        "a törzs átmérőjét mm-ben"
      ],
      correct: [2],
      explanation: "A sorfáknál alkalmazott 18/20 jelzés a talajtól 1 méter magasságban mért törzskörméret-kategóriát jelöli cm-ben (18–20 cm közötti kerület)."
    },
    {
      id: "peq57",
      type: "single",
      prompt: "Mely faj alanyai a következők: M.9, MM.106, B.9, Jork 9, Ottawa?",
      options: ["meggy", "körte", "alma", "szilva"],
      correct: [2],
      explanation: "Az M.9, MM.106, B.9 (orosz Budagovszkij), Jork 9 (német) és Ottawa 3 (kanadai) mind ismert alma klónalanyok."
    },
    {
      id: "peq58",
      type: "single",
      prompt: "Mely faj alanyai a következők: Pyrus betulifolia, BA 29, EM-C, Pyrodwarf?",
      options: ["dió", "körte", "alma", "őszibarack"],
      correct: [1],
      explanation: "A Pyrus betulifolia (nyírlevelű vadkörte), a BA 29 és EM-C (birs alanyok), valamint a Pyrodwarf mind körtealanyok! (A fotózott lapon hibásan a d – őszibarack – volt bekarikázva.)"
    },
    {
      id: "peq59",
      type: "order",
      prompt: "Tegye fentről lefelé növekvő sorrendbe növekedési erély szerint a következő alanyokat!",
      options: [
        ["vadcseresznye magonc", "Bogdány", "Magyar", "GiSelA 5"],
        ["GiSelA 5", "vadcseresznye magonc", "Bogdány", "Magyar"],
        ["vadcseresznye magonc", "GiSelA 5", "Magyar", "Bogdány"],
        ["GiSelA 5", "Magyar", "Bogdány", "vadcseresznye magonc"]
      ],
      correct: [3],
      explanation: "Az alanytáblázat szerint növekvő erélyi sorrendben: GiSelA 5 (törpe–féltörpe) < Magyar (féltörpe) < Bogdány (középerős) < vadcseresznye magonc (erős)."
    },
    {
      id: "peq60",
      type: "single",
      prompt: "Miért kell meghagyni az alany lombját a fenyők oldalékezésénél?",
      options: [
        "hogy a madarak ellen védje az oltócsapot",
        "hogy fenntartsa a vízáramlást",
        "eladható legyen az oltvány",
        "tradicionális okai vannak"
      ],
      correct: [1],
      explanation: "Örökzöld fenyők oldalékezésénél az alany oltás feletti lombját szívóágként meghagyják az összeforradásig, hogy fenntartsa a víz- és tápanyagáramlást; csak később, fokozatosan vágják vissza. (A fotózott lapon hibásan az a volt bekarikázva.)"
    }
  ]
});

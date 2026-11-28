window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push(
  /* =========================================================================
     9. FELADATSOR – Alanyismeret I.: Almatermésűek, birs és dió alanyai
     ========================================================================= */
  {
    id: "set-9",
    number: 9,
    badge: "9. feladatsor",
    title: "Alanyismeret I. – Almatermésűek, birs és dió",
    subtitle: "Alany-nemes kölcsönhatás, alma-, körte-, birs-, dió-, berkenye- és galagonya-alanyok",
    sources: ["alanytáblázat.xlsx", "Tételek 30–33, 38"],
    questions: [
      {
        id: "s9q1",
        type: "single",
        prompt: "Melyik alany-nemes kölcsönhatási alapelv igaz a többkomponensű oltványokra?",
        options: [
          "Az oltás során az alany és a nemes genomja összeolvad egy új hibrid genommá",
          "Az oltási komponensek genomja nem változik, de anyagcseréjük kölcsönhatásban módosul, így a nemes fenotípusában előnyös és hátrányos módosulások is megjelenhetnek",
          "Csak az alany hat a nemesre, a nemesnek nincs hatása az alany gyökérzetére",
          "Az alany csak a törzs magasságát befolyásolja, a gyümölcsminőséget és télállóságot nem"
        ],
        correct: [1],
        explanation: "A komponensek genomja változatlan marad, de kölcsönösen hatnak egymás anyagcseréjére: a nemes is hat az alany gyökérzetének méretére, dinamikájára és hidegtűrésére."
      },
      {
        id: "s9q2",
        type: "order",
        prompt: "Állítsa növekvő növekedési erély (vigor) szerinti sorrendbe az alábbi almaalanyokat (fent a leggyengébb növekedésű):",
        options: [
          ["M.9 (törpe)", "M.27 (igen törpe)", "M.26 (féltörpe)", "MM.106 (középerős)", "M.4 (erős)"],
          ["M.27 (igen törpe)", "M.9 (törpe)", "M.26 (féltörpe)", "MM.106 (középerős)", "M.4 (erős)"],
          ["M.4 (erős)", "MM.106 (középerős)", "M.26 (féltörpe)", "M.9 (törpe)", "M.27 (igen törpe)"]
        ],
        correct: [1],
        explanation: "Az alanytáblázat szerint: M.27 = igen törpe, M.9 = törpe (támrendszert igényel), M.26 = féltörpe, MM.106 = középerős, M.4 = erős növekedésű."
      },
      {
        id: "s9q3",
        type: "single",
        prompt: "Melyik két tulajdonság jellemzi leginkább az M.9 almaalanyt?",
        options: [
          "Erős növekedésű magoncalany, támrendszert nem igényel",
          "Törpe növekedésű klónalany, gyenge növekedésű, támrendszert igényel",
          "Középerős orosz klónalany, kiváló szárazságtűréssel",
          "Igen erős díszalma magonc"
        ],
        correct: [1],
        explanation: "Az M.9 törpe klónalany: gyenge növekedésű, intenzív ültetvények alapja, és támrendszert igényel."
      },
      {
        id: "s9q4",
        type: "multi",
        prompt: "Mely angol nemesítésű, középerős almaalanyok rendelkeznek vértetű-rezisztenciával és jó szárazságtűréssel?",
        hint: "Két jó válasz lehetséges",
        options: ["MM.106", "MM.111", "M.27", "M.9", "M.4"],
        correct: [0, 1],
        explanation: "Az MM.106 és az MM.111 angol klónalanyok középerős növekedésűek, vértetű-rezisztensek és szárazságtűrők (az MM.111 emellett tűzelhalásra sem fogékony)."
      },
      {
        id: "s9q5",
        type: "multi",
        prompt: "Mely orosz eredetű (B-sorozatú) almaalanyok fő erőssége a fokozott hidegtűrés?",
        hint: "Három jó válasz lehetséges",
        options: ["B.9 (törpe)", "B.491 (törpe)", "B.118 (középerős)", "EM-C (törpe)", "Pyrodwarf (törpe)"],
        correct: [0, 1, 2],
        explanation: "A B.9 (törpe), B.491 (törpe, könnyen szaporítható) és B.118 (középerős, könnyen szaporítható) orosz klónalanyok kiemelkedő hidegtűréssel rendelkeznek."
      },
      {
        id: "s9q6",
        type: "multi",
        prompt: "Mely MAGONC alanyokat használják az alanytáblázat szerint díszalmák alanyaként?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Malus sylvestris",
          "Malus prunifolia",
          "M.27",
          "Pyrus betulifolia",
          "BA 29"
        ],
        correct: [0, 1],
        explanation: "Díszalmáknál erős növekedésű magoncalanyként Malus sylvestris és Malus prunifolia (valamint klónként MM.106, MM.111) szerepel az alanytáblázatban."
      },
      {
        id: "s9q7",
        type: "single",
        prompt: "Melyik körtealany ismert arról, hogy törpe klónalany, minden fajtával összefér, valamint jól bírja a meszet és a szárazságot?",
        options: [
          "EM-C",
          "Pyrodwarf",
          "Pyrus betulifolia",
          "Vadkörte (Egervár I.)"
        ],
        correct: [1],
        explanation: "A Pyrodwarf törpe körte klónalany, amely minden körtefajtával jól összefér, és jó mész- és szárazságtűréssel bír."
      },
      {
        id: "s9q8",
        type: "single",
        prompt: "Melyik olasz eredetű körtealany féltörpe növekedésű, jól tűri a meszes talajt (nem klorotizál), kiváló affinitású és erősen rögzül?",
        options: ["Fox 11", "Brokmal (OH×F 333)", "EM-A", "M.26"],
        correct: [0],
        explanation: "A Fox 11 olasz féltörpe klónalany kiváló mésztűréssel (nem klorotizál), jó affinitással és erős rögzítődéssel (a Fox 16 középerős olasz klónalany)."
      },
      {
        id: "s9q9",
        type: "single",
        prompt: "Melyik USA eredetű középerős körte klónalany kiemelkedő tulajdonsága az Erwinia (tűzelhalás) rezisztencia?",
        options: [
          "Brokmal (OH × F 333)",
          "EM-C",
          "Vadkörte Egervár II.",
          "Pyrus betulifolia"
        ],
        correct: [0],
        explanation: "A Brokmal (OH × F 333) amerikai középerős körte klónalany Erwinia-rezisztens. A többi OH×F klón (Daygon/40, Daynir/69, Daytor/87, Dayre/282) szintén kiváló affinitású és ellenálló."
      },
      {
        id: "s9q10",
        type: "single",
        prompt: "Elsősorban milyen körték alanya a Pyrus betulifolia magonc, és mi a fő ökológiai erőssége?",
        options: [
          "Birs fajták alanya, fagyérzékeny",
          "Főleg Nashi körték alanya; erős növekedésű, extrém szárazság- és hőtűrő",
          "Törpe körte ültetvények alanya, pangó vízre",
          "Díszalmák alanya, vértetű-rezisztens"
        ],
        correct: [1],
        explanation: "A Pyrus betulifolia erős növekedésű magoncalany, főként Nashi körtékhez használják, extrém szárazság- és hőtűréssel."
      },
      {
        id: "s9q11",
        type: "single",
        prompt: "Hogyan viszonyul a BA 29 birsalany az EM-C birsalanyhoz képest?",
        options: [
          "Az EM-C féltörpe és mésztűrő, a BA 29 mészérzékeny",
          "Az EM-C törpe, korán termőre fordul és nagy gyümölcsöt ad, de mészérzékeny; a BA 29 féltörpe, jobban tűri a meszes talajt, a szárazságot és a hideget",
          "Mindkettő erős növekedésű magoncalany",
          "Egyik sem alkalmas körte alanyának"
        ],
        correct: [1],
        explanation: "Birs alanyok: EM-C (törpe, korai termőre fordulás, nagy gyümölcs, mészérzékeny), EM-A (törpe), BA 29 (féltörpe, jobb mész-, szárazság- és hidegtűrés)."
      },
      {
        id: "s9q12",
        type: "single",
        prompt: "Melyik dióalany jellemzője az erős növekedés és a kései termőre fordulás (CLSV hiperszenzitivitás nélkül)?",
        options: [
          "Juglans regia",
          "Juglans nigra",
          "Juglans hindsii",
          "Pterocarya fraxinifolia"
        ],
        correct: [0],
        explanation: "A Juglans regia magonc erős növekedésű és később fordul termőre, míg a J. nigra, J. hindsii és Paradox hibridek középerősek/korábban termőre fordulnak, de CLSV-re hiperszenzitívek."
      },
      {
        id: "s9q13",
        type: "multi",
        prompt: "Mely dióalanyok hiperszenzitívek a CLSV (Cherry Leafroll Virus / feketevonal-betegség) vírusra?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Juglans nigra",
          "Juglans hindsii",
          "Juglans regia",
          "Sorbus × intermedia",
          "Crataegus monogyna"
        ],
        correct: [0, 1],
        explanation: "A Juglans nigra, a Juglans hindsii és a Paradox hibridek (J. hindsii × J. regia) hiperszenzitívek CLSV-re."
      },
      {
        id: "s9q14",
        type: "single",
        prompt: "Milyen tapasztalat fűződik a Pterocarya fraxinifolia (kaukázusi szárnyasdió) dióalanyként való használatához?",
        options: [
          "Törpítő, kiválóan kompatibilis alany",
          "Inkompatibilitás lép fel vele",
          "A leggyakoribb magyar klónalany dióhoz",
          "Kiválóan ellenáll a fagyoknak és minden diófajtával összefér"
        ],
        correct: [1],
        explanation: "Mind az alanytáblázat, mind a 38. tétel kifejezetten kiemeli: a Pterocarya fraxinifolia inkompatibilis dióval!"
      },
      {
        id: "s9q15",
        type: "single",
        prompt: "Melyik alany ideális a hazai berkenye fajták számára, és jól erednek rajta a Sorbus aucuparia fajták is?",
        options: [
          "Sorbus × intermedia",
          "Crataegus monogyna",
          "Malus prunifolia",
          "Pyrus pyraster"
        ],
        correct: [0],
        explanation: "A 38. tétel szerint a Sorbus × intermedia ideális alanya a hazai berkenye fajtáknak, és a S. aucuparia fajták is jól erednek rajta (a S. aucuparia magoncok pedig szárnyalt levelű Sorbus fajták – kivéve S. domestica –, Cotoneaster és Amelanchier alanyai)."
      },
      {
        id: "s9q16",
        type: "single",
        prompt: "Melyik a kakukktojás a származás (Magonc vs. Klón) szempontjából az alábbi alanyok közül?",
        options: [
          "Vadkörte (Egervár I., Egervár II.)",
          "Pyrus betulifolia",
          "Juglans regia",
          "Malus sylvestris",
          "Pyrodwarf"
        ],
        correct: [4],
        explanation: "A Vadkörte (Egervár I–II), Pyrus betulifolia, Juglans regia és Malus sylvestris magoncalanyok, míg a Pyrodwarf klónalany."
      },
      {
        id: "s9q17",
        type: "single",
        prompt: "Melyik tulajdonság jellemzi a Vadkörte (Egervár I., Egervár II.) alanyt az alanytáblázat alapján?",
        options: [
          "Törpe növekedés, sekély gyökérzet",
          "Erős növekedésű magoncalany, szárazságtűrő, karógyökérzettel",
          "Féltörpe olasz klónalany",
          "Inkompatibilis a legtöbb nemes körtével"
        ],
        correct: [1],
        explanation: "A Vadkörte (Egervár I., Egervár II.) erős növekedésű, szárazságtűrő, mély karógyökérzetű magoncalany."
      },
      {
        id: "s9q18",
        type: "single",
        prompt: "Melyik állítás NEM igaz az alanyok morfológiai és ökológiai csoportosítására?",
        options: [
          "Az alanytulajdonságok 3 fő csoportja: morfológiai jellemzők, alkalmazkodóképesség, valamint tolerancia/rezisztencia",
          "Almatermésűeknél 6 növekedési kategóriát (igen törpe – igen erős) különböztetünk meg",
          "A virágzóképesség növekedése önmagában mindig automatikusan egyenes arányú termésnövekedést jelent",
          "Intenzív gyümölcsültetvényekben jellemzően a törpe növekedésű alanyokat keresik"
        ],
        correct: [2],
        explanation: "A 31. tétel hangsúlyozza: a virágzóképesség növekedése még nem jelent automatikusan termésnövekedést (a termékenyülés és kötődés is meghatározó)."
      },
      {
        id: "s9q19",
        type: "single",
        prompt: "Milyen oltványnevelési megoldást mutat a rajz, amelyet például almaalanyoknál (M.9, M.26) széles szögállású, korán termő fák előállítására alkalmaznak?",
        diagram: "knipp_fa",
        options: [
          "Knipp-fa (törzsmegújított elágazott oltvány)",
          "Légbujtás",
          "Közönséges bujtás",
          "Fejbujtás"
        ],
        correct: [0],
        explanation: "A Knipp-fa (törzsmegújított oltvány) különösen almaültetvényekben (karcsú orsó) elterjedt a vízszinteshez közeli szögállású elágazások és a korai termőre fordulás miatt."
      },
      {
        id: "s9q20",
        type: "single",
        prompt: "Melyik, klónalanyok (pl. M.9, MM.106, birs) tömeges faiskolai előállítására használt módszer látható az ábrán?",
        diagram: "feltolteses_bujtas",
        options: [
          "Feltöltéses bujtás",
          "Angolnyelves párosítás",
          "Héj alá oltás",
          "Rétegezőgödör"
        ],
        correct: [0],
        explanation: "Az alma- és birs klónalanyok (M.9, MM.106, EM-A stb.) tömeges szaporításának leggyakoribb, gépesíthető módja a feltöltéses bujtás."
      }
    ]
  },

  /* =========================================================================
     10. FELADATSOR – Alanyismeret II.: Csonthéjas gyümölcsfajok alanyai
     ========================================================================= */
  {
    id: "set-10",
    number: 10,
    badge: "10. feladatsor",
    title: "Alanyismeret II. – Csonthéjasok alanyai",
    subtitle: "Cseresznye, meggy, szilva, kajszi és őszibarack magonc- és klónalanyai",
    sources: ["alanytáblázat.xlsx", "Tételek 34–37"],
    questions: [
      {
        id: "s10q1",
        type: "single",
        prompt: "Melyik cseresznye klónalany féltörpe–törpe növekedésű, de vízigényes, talajigényes és hőstressz-érzékeny?",
        options: ["Cema (C500)", "P-HL-A", "Bogdány", "Korponay"],
        correct: [1],
        explanation: "A P-HL-A féltörpe–törpe cseresznye klónalany, amely vízigényes, talajigényes és hőstresszre érzékeny."
      },
      {
        id: "s10q2",
        type: "multi",
        prompt: "Mely sajmeggy (Prunus mahaleb) magoncalanyok jellemzője a kiváló szárazság- és mésztűrés cseresznyénél?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Cema (C500)",
          "Cemany (C2753)",
          "Colt",
          "GiSelA 5",
          "P-HL-A"
        ],
        correct: [0, 1],
        explanation: "A Cema (C500) és a Cemany (C2753) erős növekedésű sajmeggy magoncalanyok kiváló szárazság- és mésztűréssel (a Korponay pedig öntermékeny sajmeggy magonc)."
      },
      {
        id: "s10q3",
        type: "single",
        prompt: "Melyik cseresznye klónalany középerős, jól dugványozható, de kifejezetten NEM szereti a pangó vizes területeket?",
        options: ["SL 64", "CAB 6P", "Weiroot 13", "Myrobalan B"],
        correct: [0],
        explanation: "Az SL 64 (Sainte Lucie 64) középerős sajmeggy klónalany: jól dugványozható, de a pangó vizes, levegőtlen talajt nem tűri."
      },
      {
        id: "s10q4",
        type: "single",
        prompt: "Melyik cseresznye klónalany féltörpe növekedésű és mésztűrő az alanytáblázat szerint?",
        options: ["Magyar", "Colt", "Cemany", "Pi-Ku-1"],
        correct: [0],
        explanation: "Az alanytáblázatban a 'Magyar' féltörpe, mésztűrő cseresznye klónalany (a Bogdány és Egervár középerős, jó szárazságtűrő klónok)."
      },
      {
        id: "s10q5",
        type: "single",
        prompt: "Mit tudunk a Brokforest (MxM 14) cseresznye klónalanyról?",
        options: [
          "Igen törpe, csak öntözött, kiváló talajra való",
          "Középerős klónalany, korai termőre fordulással, gyenge talajon is jól teljesít",
          "Erős növekedésű magoncalany",
          "Kizárólag szilva alanya"
        ],
        correct: [1],
        explanation: "A Brokforest (MaxMa Delbard 14® / MxM 14) középerős sajmeggy × vadcseresznye klónalany, korán termőre fordul és gyengébb talajon is megállja a helyét."
      },
      {
        id: "s10q6",
        type: "single",
        prompt: "Milyen különbség van a német nemesítésű GiSelA 5 és GiSelA 6 alanyok között?",
        options: [
          "A GiSelA 5 erős növekedésű, a GiSelA 6 törpe",
          "A GiSelA 5 féltörpe–törpe és csak kiváló termőhelyre való; a GiSelA 6 középerős és gyengébb termőhelyen is korai termőre fordulást ad",
          "Mindkettő erős magoncalany",
          "A GiSelA 5 őszibarack-, a GiSelA 6 dióalany"
        ],
        correct: [1],
        explanation: "Az alanytáblázat alapján: GiSelA 5 = féltörpe–törpe, csak kiváló termőhelyre; GiSelA 6 = középerős, gyengébb termőhelyen is korán termőre fordul (GiSelA 7 = féltörpe–középerős)."
      },
      {
        id: "s10q7",
        type: "multi",
        prompt: "Mely meggyalanyok tűrik jól a nedvesebb vagy kötöttebb talajokat is az alanytáblázat szerint?",
        hint: "Két jó válasz lehetséges",
        options: [
          "CAB 6P (középerős klón)",
          "Weiroot 13 (erős klón)",
          "SL 64",
          "GiSelA 5",
          "Weiroot 158"
        ],
        correct: [0, 1],
        explanation: "A CAB 6P jól tűri a nedves, kötöttebb talajt, a Weiroot 13 pedig jó téltűrésű és jól alkalmazkodik a kötöttebb talajokhoz (míg a Weiroot 158 csak jó talajra való)."
      },
      {
        id: "s10q8",
        type: "single",
        prompt: "Milyen speciális alanyigénye van az IPARI feldolgozásra (rázógépes betakarításra) termesztett meggynek és cseresznyének a kézi szedésű ültetvényekkel szemben?",
        options: [
          "Igen törpe növekedés és támrendszer szükséges",
          "Közepes–erős növekedés, hosszú élettartam és kellő rögzítés a talajban a rázógép használatához",
          "Sekély gyökérzet és alacsony törzs",
          "Csak GiSelA 5 alany használható hozzá"
        ],
        correct: [1],
        explanation: "Ipari rázógépes betakarításhoz közepes–erős növekedésű, stabilan rögzülő, hosszú élettartamú, kiváló kompatibilitású alany szükséges."
      },
      {
        id: "s10q9",
        type: "single",
        prompt: "Melyik szilvaalany TÖRPE növekedésű klónalany az alanytáblázatban?",
        options: [
          "Myrobalan B",
          "Marianna GF 8-1",
          "Pixy",
          "C 162"
        ],
        correct: [2],
        explanation: "A Pixy törpe növekedésű szilva klónalany. Ezzel szemben a Myrobalan B és a Marianna GF 8-1 igen erős klónalanyok, a C 162 pedig erős magonc."
      },
      {
        id: "s10q10",
        type: "order",
        prompt: "Állítsa növekvő növekedési erély szerinti sorrendbe az alábbi szilvaalanyokat (fent a leggyengébb):",
        options: [
          ["St. Julien A (középerős)", "Pixy (törpe)", "C 162 (erős)", "Myrobalan B (igen erős)"],
          ["Pixy (törpe)", "St. Julien A (középerős)", "C 162 (erős)", "Myrobalan B (igen erős)"],
          ["Myrobalan B (igen erős)", "C 162 (erős)", "St. Julien A (középerős)", "Pixy (törpe)"]
        ],
        correct: [1],
        explanation: "Az alanytáblázat szerint: Pixy (törpe klón) → St. Julien A (középerős klón) → C 162 / C 174 / C 359 / C 679 (erős magonc) → Myrobalan B / Marianna GF 8-1 (igen erős klón)."
      },
      {
        id: "s10q11",
        type: "multi",
        prompt: "Mely alanyok szerepelnek a KAJSZI féltörpe alanyai között az alanytáblázatban?",
        hint: "Három jó válasz lehetséges",
        options: [
          "St. Julien GF 655/2",
          "Kisnánai lószemű",
          "Kökényszilva C 83",
          "Vadkajszi",
          "Mirobalán"
        ],
        correct: [0, 1, 2],
        explanation: "Kajszinál az alanytáblázatban a St. Julien GF 655/2, a Kisnánai lószemű és a Kökényszilva C 83 féltörpe növekedést ad, míg a Vadkajszi és a Mirobalán erős növekedésűek."
      },
      {
        id: "s10q12",
        type: "single",
        prompt: "Mi a fő jellemzője a Vadkajszi magoncalanynak (pl. C1300, C1301, C1650, C1652)?",
        options: [
          "Törpe növekedésű, rövid életű",
          "Erős növekedésű, szívós, hosszú életű fákat ad",
          "Kizárólag őszibarack klónalanya",
          "Pangó vízre kifejezetten ajánlott"
        ],
        correct: [1],
        explanation: "A Vadkajszi erős növekedésű magoncalany, amely szívós, hosszú életű fákat ad."
      },
      {
        id: "s10q13",
        type: "multi",
        prompt: "Mely igen erős növekedésű mandulabarack-hibrid KLÓNALANYOK szerepelnek az őszibarack alanyai között?",
        hint: "Három jó válasz lehetséges",
        options: [
          "GF 677",
          "Cadaman",
          "PE-DA (és PE-MA)",
          "St. Julien GF 655/2",
          "Elberta"
        ],
        correct: [0, 1, 2],
        explanation: "Őszibaracknál a GF 677, Cadaman, PE-DA és PE-MA igen erős mandulabarack klónalanyok; a St. Julien GF 655/2 féltörpe szilva klón, az Elberta középerős magonc."
      },
      {
        id: "s10q14",
        type: "single",
        prompt: "Melyik vöröslevelű vadőszibarack magoncalany szerepel az őszibarack alanyai között (amely a 2. előadáson is példaként szerepelt a homozigóta anyanövény homogén populációjára)?",
        options: ["Rubira", "Cadaman", "Pixy", "Colt"],
        correct: [0],
        explanation: "A Rubira (és a Titan) vöröslevelű vadőszibarack magoncalany (középerős növekedésű); vörös levélszíne miatt az alany és a nemes hajtásai is könnyen elkülöníthetők."
      },
      {
        id: "s10q15",
        type: "single",
        prompt: "Melyik alany használható FÉLTÖRPE klónalanyként őszibarackhoz, kajszihoz és szilvához egyaránt?",
        options: [
          "St. Julien GF 655/2",
          "M.9",
          "Colt",
          "Juglans nigra"
        ],
        correct: [0],
        explanation: "A St. Julien GF 655/2 szilva/kökényszilva klónalany mindhárom faj (szilva, kajszi, őszibarack) alanytáblázatában szerepel (kajszinál és őszibaracknál féltörpe növekedéssel)."
      },
      {
        id: "s10q16",
        type: "single",
        prompt: "Melyik a kakukktojás a cigánymeggy és meggy alanyok eredete (Magonc vs. Klón) szempontjából?",
        options: [
          "CAB 6P",
          "CAB 11E",
          "Weiroot 10",
          "Weiroot 154",
          "Cigánymeggy (C. 404 és C. 219)"
        ],
        correct: [4],
        explanation: "A CAB 6P, CAB 11E és a Weiroot sorozat tagjai klónalanyok, míg a Cigánymeggy C. 404 és C. 219 erős növekedésű magoncalanyok."
      },
      {
        id: "s10q17",
        type: "single",
        prompt: "Melyik állítás NEM igaz az alábbi csonthéjas alanyokra az alanytáblázat alapján?",
        options: [
          "A Korponay öntermékeny, jó szárazságtűrésű, korán termőre forduló cseresznyealany",
          "A Colt erős növekedésű, vízigényes cseresznye klónalany",
          "A Cepe és a GF 305 erős növekedésű őszibarack magoncalanyok",
          "A Weiroot 154 és a Pi-Ku-1 nagyon kései termőre fordulásukról ismertek"
        ],
        correct: [3],
        explanation: "Éppen ellenkezőleg: a Weiroot 154 nagyon korai, a Pi-Ku-1 pedig korai termőre fordulásáról és jó terméshozamáról ismert!"
      },
      {
        id: "s10q18",
        type: "single",
        prompt: "Milyen magasságban végzik gyakran a kajszi és a szilva magas szemzését az ökológiai tűrőképesség (fagy, hideg, nehéz talaj) növelésére?",
        options: [
          "2–5 cm (gyökérnyakban)",
          "60–100 cm",
          "220–250 cm",
          "10 cm alatt"
        ],
        correct: [1],
        explanation: "A 28. tétel szerint csonthéjasoknál általában 15–20 cm, kajszinál és szilvánál viszont akár 60–100 cm-es magas szemzést is alkalmaznak a fagy- és talajtűrés fokozására."
      },
      {
        id: "s10q19",
        type: "single",
        prompt: "Melyik, csonthéjas alanyoknál (pl. őszibarack, szilva, sajmeggy) nyár végén leggyakrabban alkalmazott szaporítási mód látható az ábrán?",
        diagram: "t_szemzes",
        options: [
          "T-szemzés (nyári alvószemzés)",
          "Fás dugványozás",
          "Fejbujtás",
          "Légbujtás"
        ],
        correct: [0],
        explanation: "A csonthéjas oltványok többségét nyári alvószemzéssel (T-szemzéssel) állítják elő (pl. őszibarack, mirobalán, sajmeggy alanyokon)."
      },
      {
        id: "s10q20",
        type: "single",
        prompt: "Melyik oltásmódot mutatja a rajz, amelyet például cseresznye és meggy koronába oltásánál tavasszal (megindult nedvkeringéskor) is alkalmaznak?",
        diagram: "hej_ala_oltas",
        options: [
          "Héj alá oltás",
          "Chip-szemzés",
          "Közönséges bujtás",
          "Vesszőfektetés"
        ],
        correct: [0],
        explanation: "Koronába oltáskor (cseresznye, meggy) a kívánt törzsmagasságban párosítással, lapozással, kecskeláb-ékezéssel vagy megindult nedvkeringéskor héj alá oltással végzik az oltást."
      }
    ]
  },

  /* =========================================================================
     11. FELADATSOR – Oltványiskolai agrotechnika, koronanevelés, konténer és ENA
     ========================================================================= */
  {
    id: "set-11",
    number: 11,
    badge: "11. feladatsor",
    title: "Agrotechnika, koronanevelés, konténer és kitermelés",
    subtitle: "Talajuntság, vetésforgó, tápanyag- és öntözés, koronaalakítás, konténeres nevelés, lombtalanítás, ENA szabvány",
    sources: ["1. óra", "Tételek 40–42, 46–51"],
    questions: [
      {
        id: "s11q1",
        type: "single",
        prompt: "Legalább hány éves vetésforgóra van szükség az oltványiskolákban a talajuntság elkerülése érdekében?",
        options: ["2–3 éves", "4 éves", "Minimum 8 éves (8–10 éves)", "Nincs szükség vetésforgóra"],
        correct: [2],
        explanation: "A talajuntság megelőzése érdekében az oltványiskolákban és magiskolákban legalább 8 (8–10) éves vetésforgó szükséges."
      },
      {
        id: "s11q2",
        type: "multi",
        prompt: "Mely tényezők tartoznak a talajuntság okai közé a tananyag szerint?",
        hint: "Három jó válasz lehetséges",
        options: [
          "Egyoldalú tápelem-kihasználtság és talajszerkezet-leromlás",
          "Káros anyagok kiválasztása, felhalmozódása (allelopátia)",
          "Kártevők/kórokozók (nematódák) és specifikus sugárgombák (Specific Replant Disease) felszaporodása",
          "Kalászos gabona elővetemény alkalmazása"
        ],
        correct: [0, 1, 2],
        explanation: "A talajuntság komplex jelenség: szerkezetromlás, egyoldalú tápanyag-kihasználás, allelopátia, nematódák/terricol kártevők és fajspecifikus sugárgombák okozzák; tünetei a rövidszártagúság, rozettásodás, gyenge növekedés."
      },
      {
        id: "s11q3",
        type: "single",
        prompt: "Melyik szántóföldi növény célszerű UTÓVETEMÉNYKÉNT a kétéves oltványiskolai szakasz után, és miért?",
        options: [
          "Kukorica, mert nem okoz gondot számára a talajban visszamaradó faiskolai gyomirtószer",
          "Szamóca, mert meggyógyítja a talajuntságot",
          "Újabb alma-oltványiskola közvetlenül",
          "Cukorrépa, mert nem igényel vizet"
        ],
        correct: [0],
        explanation: "Az oltványiskola ideális előveteménye a kalászos gabona, utóveteménye pedig a kukorica, mivel a visszamaradó faiskolai gyomirtó szerek nem károsítják."
      },
      {
        id: "s11q4",
        type: "order",
        prompt: "Állítsa időrendbe az oltványiskola talaj-előkészítésének lépéseit (0. év nyarától az 1. év tavaszáig):",
        options: [
          ["Mélyszántás (ősz)", "Tarlóhántás és tömörítés (nyár)", "Sekély szántás és tápanyag (ősz)", "Tárcsázás, simítózás/kombinátorozás (tavasz)"],
          ["Tarlóhántás és tömörítés (0. év nyár)", "Tápanyag-utánpótlás és sekély szántás (ősz)", "Talajfertőtlenítés, mélyszántás és tározó öntözés (ősz)", "Tárcsázás, simítózás vagy kombinátorozás (1. év tavasz)"],
          ["Tározó öntözés (nyár)", "Kombinátorozás (ősz)", "Tarlóhántás (tavasz)", "Mélyszántás (tavasz)"]
        ],
        correct: [1],
        explanation: "0. évben az elővetemény (kalászos gabona, alá legalább 40 t/ha érett szervestrágya) betakarítása után: nyári tarlóhántás/tömörítés → őszi sekély szántás + tápanyag → őszi mélyszántás (+ szükség esetén fertőtlenítés) és 80–100 mm tározó öntözés → 1. év tavaszán tárcsázás, simítózás/kombinátorozás."
      },
      {
        id: "s11q5",
        type: "single",
        prompt: "Melyik állítás igaz az oltványiskola tápanyag-gazdálkodására és optimális talaj-pH-jára?",
        options: [
          "A nitrogént az elővetemény alá, a foszfort és káliumot csak lombtrágyaként adjuk",
          "A szerves és mésztrágyát az elővetemény alá, a P-t és K-t telepítés előtt talaj-előkészítéskor, a N-t fejtrágyaként/lombtrágyaként adjuk; az optimális pH 6,5–7,5",
          "Minél nagyobb adagú nitrogéntrágyázás annál jobb, túladagolási tünet nem létezik",
          "Az optimális talaj-pH 4,0–4,8"
        ],
        correct: [1],
        explanation: "Optimális pH: 6,5–7,5 (6,6–7,5). Szerves/mésztrágya → elővetemény alá; P és K → telepítés előtti talaj-előkészítéskor; N → fej- vagy lombtrágyaként (a tápanyag-túladagolás leggyakrabban nitrogén miatt jelentkezik)."
      },
      {
        id: "s11q6",
        type: "single",
        prompt: "Mi a célja a szemzés előtti öntözésnek az oltványiskolában?",
        options: [
          "A talaj lehűtése és a növekedés leállítása",
          "A növekedés javítása és a héj felválásának (adja a héját) időszakának meghosszabbítása a rugalmasabb szemzésszervezésért",
          "A levelek lemosása lombtalanítás céljából",
          "A fagyvédelem télen"
        ],
        correct: [1],
        explanation: "A telepítés utáni öntözés (beiszapolás) az eredést javítja; a szemzés előtti öntözés nyújtja meg a héj felválásának időszakát; a tározó öntözés száraz nyár után pótolja a vízkészletet."
      },
      {
        id: "s11q7",
        type: "single",
        prompt: "Milyen különbség van a 'koronába csípés' és a 'csúcsi levelek becsípése (princírozás)' eredménye között egyéves koronás oltvány nevelésekor?",
        options: [
          "Koronába csípéskor a hajtáscsúcsot csípik ki, ami hegyesszögű oldalhajtásokat ad; a csúcsi (primer) levelek becsípésekor a csúcsrügy megmarad, csökken az auxintermelés, és közel vízszintes, kedvezőbb szögállású másodrendű hajtások képződnek",
          "A levélbecsípésnél a csúcsrügyet is eltávolítják, így nem nő tovább a sudár",
          "A koronába csípés mindig vízszintes, a princírozás hegyesszögű ágakat ad",
          "Mindkét műveletet télen, lombtalan állapotban végzik"
        ],
        correct: [0],
        explanation: "Koronába csípés (hajtáscsúcs kicsípése, jún. közepe) → hegyesszögű oldalágak; levélbecsípés/princírozás (csak a primer levelek eltávolítása, rügy marad) → közel vízszintes másodrendű hajtások, ami intenzív ültetvényben előnyösebb."
      },
      {
        id: "s11q8",
        type: "single",
        prompt: "Mekkora az optimális, ergonómiai és fényellátási szempontból kedvező korona-rádiusz kézi szedésű gyümölcsfánál?",
        options: [
          "20–30 cm (10% fénybejutás)",
          "70–80 cm (karnyújtásnyi, kb. 30% fénybejutás a korona belsejébe)",
          "200–250 cm",
          "300 cm felett"
        ],
        correct: [1],
        explanation: "A 46. tétel szerint a karnyújtásnyi, 70–80 cm-es korona-rádiusz kb. 30% fénybejutást enged a korona belsejébe, ami elegendő a termésképzéshez és kényelmes kézi szedéshez."
      },
      {
        id: "s11q9",
        type: "single",
        prompt: "Mi a különbség az edényes (konténeres) áru és a földlabdás áru között?",
        options: [
          "Az edényes árut edényben nevelik és azzal együtt értékesítik; a földlabdás árut szabadföldön nevelik, majd földlabdával termelik ki és értékesítik",
          "A földlabdás árut mindig műanyag cserépben nevelik",
          "Az edényes áru gyökérzetét kitermeléskor 25 cm-nél elvágják",
          "Nincs különbség a két áruforma között"
        ],
        correct: [0],
        explanation: "Edényes (konténeres) = edényben nevelt és azzal együtt eladott (teljes gyökérzet, ~100% eredési garancia); földlabdás = szabadföldön nevelt, földlabdával kitermelt áru."
      },
      {
        id: "s11q10",
        type: "multi",
        prompt: "Mely technológiai elemek jellemzőek az edényes (konténeres) telepre?",
        hint: "Két jó válasz lehetséges",
        options: [
          "1–2%-os lejtésű talajon geotextil/agroszövet takarás és vízbegyűjtő aknák (a kifolyt víz visszagyűjtése, tisztítása)",
          "Többnyire csepegtető öntözés, szél elleni hálók, bambusz karós támrendszer",
          "U alakú kitermelő ekével történő gyökérelvágás ősszel",
          "Kötelező 100%-os nitrogén-túladagolás"
        ],
        correct: [0, 1],
        explanation: "Konténertelepen 1–2% lejtés, geotextil/agroszövet, vízbegyűjtés és -tisztítás, csepegtető öntözés (vagy betonágyásos felszívatás), szélfogó háló, árnyékoló (örökzöldekhez) és bambusz karó jellemző."
      },
      {
        id: "s11q11",
        type: "single",
        prompt: "Mi a célja a lombtalanításnak szabadgyökerű áru kitermelése előtt, és mi a túl korai lombtalanítás kockázata?",
        options: [
          "Célja a párologtatás megszüntetése; a túl korai lombtalanítás viszont csökkenti a tartalék tápanyagok felhalmozódását",
          "Célja a fotoszintézis fokozása; túl korán végezve megnő a gyökértömeg",
          "Célja a gyökérzet megerősítése; semmilyen hátránya nincs",
          "Csak a rózsáknál van jelentősége"
        ],
        correct: [0],
        explanation: "A lombtalanítás megakadályozza a kitermelés utáni párologtatást (kiszáradást), de ha túl korán végzik, elmarad a tartalék tápanyagok visszahúzódása a fás részekbe."
      },
      {
        id: "s11q12",
        type: "multi",
        prompt: "Mely lombtalanítási módok léteznek a faiskolai gyakorlatban?",
        hint: "Két jó válasz lehetséges",
        options: [
          "Gépi lombtalanítás (pl. verőszíjas gép rózsacsemeténél, levélszívó)",
          "Vegyszeres lombtalanítás (deszikkáns, hormonhatású vagy réztartalmú szerek) és füllesztés (csak csemetéknél)",
          "65–75 °C-os viaszba mártás",
          "Köpenyhűtéses fagyasztás -20 °C-on"
        ],
        correct: [0, 1],
        explanation: "Lombtalanítás végezhető kézzel, füllesztéssel (csak csemetéknél), géppel (verőszíjas, levélszívó) vagy vegyszerrel (deszikkáns, hormonhatású, réztartalmú szerek)."
      },
      {
        id: "s11q13",
        type: "single",
        prompt: "Milyen géppel lehetséges a TETSZŐLEGES (belső) sorok kitermelése a faiskolai táblából anélkül, hogy mindig a külső sorról haladnánk befelé?",
        options: [
          "Külpontos kitermelőgéppel",
          "Hidas traktorral",
          "Ágyáskitermelővel",
          "Körfűrésszel"
        ],
        correct: [1],
        explanation: "Külpontos gépekkel mindig csak a szélső sor termelhető ki (és a következő menetig fel kell szedni az árut); tetszőleges sorok kitermelésére a hidas traktor alkalmas."
      },
      {
        id: "s11q14",
        type: "single",
        prompt: "Mi a különbség az ENA szabvány szerinti 'Piramis alakú fa' és 'Bokorfa' között?",
        options: [
          "A piramis alakú fa egyéves suháng, a bokorfa ötéves",
          "A piramis alakú fának van domináns központi tengelye (sudara), a bokorfának nincs domináns központi tengelye",
          "A bokorfa csak konténerben nevelhető",
          "A piramis alakú fa csak fenyő lehet"
        ],
        correct: [1],
        explanation: "Az ENA szabvány szerint mindkettő 2 vagy többéves, de a piramis alakú fának van domináns központi tengelye (főágak oltási hely felett 30 cm-től), míg a bokorfának nincs."
      },
      {
        id: "s11q15",
        type: "single",
        prompt: "Milyen hőmérsékleten és milyen modern áruelhelyezéssel tárolják a faiskolai csemetéket és oltványokat hűtőteremben?",
        options: [
          "10–12 °C-on, köpenyhűtéssel és alacsony prizmákban",
          "0–2 °C körül (nyugalmi állapot fenntartása), direkt hűtéssel és helytakarékos gördíthető polcrendszerrel / tartályládákkal",
          "-5 °C-on száraz levegőn",
          "15 °C-on, merev polcrendszeren"
        ],
        correct: [1],
        explanation: "Csemeték/ültetvényanyagok tartós tárolásához 0–2 °C körüli hőmérséklet és magas páratartalom kell; a direkt hűtés korszerűbb a köpenyhűtésnél, a gördíthető polcrendszer pedig javítja a térkihasználást."
      },
      {
        id: "s11q16",
        type: "single",
        prompt: "Melyik a kakukktojás az ENA szabvány szerinti ALAKFÁK felsorolásában?",
        options: [
          "Horizontális kordon",
          "Palmetta",
          "Egyes vagy dupla U",
          "Legyező",
          "Egyéves suháng"
        ],
        correct: [4],
        explanation: "Alakfák: horizontális kordon, palmetta, egyes/dupla/kétszintes U, horizontális redélyfa (sövény), legyező. Az egyéves suháng nem alakfa, hanem önálló alap-oltványkategória."
      },
      {
        id: "s11q17",
        type: "single",
        prompt: "Mekkora a hazai oltványiskolákban leginkább elterjedt sortávolság, és mekkora a koronás oltvány optimális tőtávolsága?",
        options: [
          "30 cm sortáv, 5 cm tőtáv",
          "90 cm sortáv (ikersorosnál 1,4–1,5 + 0,4–0,5 m), koronás oltvány tőtávolsága 20–35 cm",
          "300 cm sortáv, 150 cm tőtáv",
          "50 cm sortáv, 80 cm tőtáv"
        ],
        correct: [1],
        explanation: "A 40. tétel alapján a 90 cm-es sortáv terjedt el (fényigény, gépi művelés), koronás oltványnál 20–35 cm tőtávolsággal (suhángnál kisebb is lehet; ikersorosnál cseresznye/meggy jól fejlődik, szilva/kajszi kevésbé)."
      },
      {
        id: "s11q18",
        type: "single",
        prompt: "Milyen mélyen vágja el a gyökereket az U alakú kitermelő eke a szabadgyökerű oltványok kitermelésekor?",
        options: ["5 cm mélyen", "Kb. 25 cm mélyen", "70 cm mélyen", "Nem vágja el a gyökeret"],
        correct: [1],
        explanation: "Az 1. előadás alapján az U alakú eke a külső soron haladva kb. 25 cm mélyen elvágja a gyökérzetet; utána kötegelés (suháng 10-esével, koronás 5-ösével) és 1 órán belül vermelőbe szállítás következik."
      },
      {
        id: "s11q19",
        type: "single",
        prompt: "Melyik ENA szabványban is nevesített elágazott oltványtípus ('Knipboom' / törzsmegújítás) látható az ábrán?",
        diagram: "knipp_fa",
        options: [
          "Knipp-fa (elágazott, törzsmegújított oltvány)",
          "Közönséges bujtás",
          "Chip-szemzés",
          "Fás dugványozás"
        ],
        correct: [0],
        explanation: "Az ENA szabványban is szereplő elágazott oltvány (Knipboom / Knipp-fa) az egyéves oltvány talaj feletti (min. 40 cm / 50–70 cm) visszavágásával nevelt, vízszintesebb elágazású oltvány."
      },
      {
        id: "s11q20",
        type: "single",
        prompt: "Melyik bogyósgyümölcs-szaporítási eljárás látható az ábrán?",
        diagram: "fejbujtas",
        options: [
          "Fejbujtás",
          "Feltöltéses bujtás",
          "Héj alá oltás",
          "Angolnyelves párosítás"
        ],
        correct: [0],
        explanation: "A rajz a fejbujtást ábrázolja: a hajtáscsúcsot 10–15 cm-es árokba hajlítva gyökereztetik meg (elsősorban szedrek és gyengén sarjadzó málnafajták szaporításánál)."
      }
    ]
  },

  /* =========================================================================
     12. FELADATSOR – Komplex záróvizsga-szimuláció (Vegyes nagyteszt)
     ========================================================================= */
  {
    id: "set-12",
    number: 12,
    badge: "12. feladatsor",
    title: "Komplex záróvizsga-szimuláció (Vegyes)",
    subtitle: "Minden tananyagegységet átfogó, vizsgaszintű 20 kérdéses nagyteszt az összes feladattípussal",
    sources: ["1–3. óra", "Tételek 1–51", "alanytáblázat.xlsx"],
    questions: [
      {
        id: "s12q1",
        type: "single",
        prompt: "Melyik állítás IGAZ a vegetatív (ivartalan) szaporításra a generatív (ivaros) szaporítással szemben?",
        options: [
          "Meiózissal jön létre, az utódok heterogén populációt alkotnak",
          "A szülő ontogéniája (egyedfejlődése) folytatódik, az utódok klónt alkotnak",
          "A klón elaszticitása nagyobb, ezért a monokultúrás ültetvény kevésbé sebezhető",
          "Mindig kizárja a vírusok átvitelét az utódnövénybe"
        ],
        correct: [1],
        explanation: "Vegetatív szaporításkor a szülő ontogéniája folytatódik és azonos genomú klón jön létre; hátránya viszont a kisebb elaszticitás és a vírusátvitel veszélye."
      },
      {
        id: "s12q2",
        type: "multi",
        prompt: "Mely állítások igazak a vírusmentes gyümölcs-szaporítóanyag hazai rendszerére?",
        hint: "Két jó válasz lehetséges",
        options: [
          "A faiskolák a Bázis (üzemi) törzsültetvényből szerzik be a szaporítóanyagot, nem közvetlenül a Prebázis izolációs sátorból",
          "A kék certifikációs címke NÉBIH által bevizsgált, vírusmentes árut tanúsít",
          "Almatermésűeknél 100 m, csonthéjasoknál 200 m az izolációs távolság",
          "Gyümölcsfáknál az áru-oltványokról korlátlan számú szaporulati fokban szedhető tovább oltóvessző"
        ],
        correct: [0, 1],
        explanation: "Prebázis → Bázis → Certifikált faiskola a sorrend; a kék címke vírusmentességet igazol. Az izolációs távolság almatermésűeknél 500 m, csonthéjasoknál 1000 m, a szaporulati fok pedig korlátozott."
      },
      {
        id: "s12q3",
        type: "order",
        prompt: "Állítsa időrendi sorrendbe egy magonc-alanyból nyári alvószemzéssel előállított kétéves koronás oltvány életútját (fent a legkorábbi):",
        options: [
          ["Mag rétegezése és vetése (magiskola)", "Szemre metszés és suhángnevelés", "Alanycsemete telepítése és nyári alvószemzés", "Koronába metszés (2. tenyészidő)"],
          ["Mag rétegezése és vetése (magiskola)", "Alanycsemete telepítése és nyári alvószemzés", "Szemre metszés, vadalás és suhángnevelés", "Koronába metszés (következő tavasz)"],
          ["Alanycsemete telepítése és szemzés", "Mag rétegezése", "Koronába metszés", "Szemre metszés"]
        ],
        correct: [1],
        explanation: "A folyamat: 1. Mag rétegezése és magcsemete nevelése, 2. Csemete kiültetése az oltványiskolába és nyár végi alvószemzés, 3. Következő tavaszi szemre metszés, vadalás, suhángnevelés, 4. Következő tavaszi koronába metszés."
      },
      {
        id: "s12q4",
        type: "single",
        prompt: "Melyik magnyugalmi típusnál szükséges a kemény, vízzáró maghéj szkarifikálása, maratása vagy koptatása?",
        options: [
          "Fizikai magnyugalom",
          "Morfológiai magnyugalom",
          "Fiziológiai mélynyugalom",
          "Inhibitorok kiváltotta nyugalom"
        ],
        correct: [0],
        explanation: "A víz- és gázát nem eresztő maghéj a fizikai magnyugalom oka, amely szkarifikálással, koptatással, maratással, forrázással oldható fel."
      },
      {
        id: "s12q5",
        type: "single",
        prompt: "Melyik eljárás mutatja ki legbiztonságosabban fémzárolt vetőmag esetén a magvak élő szöveteinek biokémiai életképességét?",
        options: [
          "Úsztatási próba",
          "TTC-teszt",
          "ELISA-teszt",
          "Shirofugen-teszt"
        ],
        correct: [1],
        explanation: "A TTC-teszt a légzési enzimekhez kapcsolódó festési eljárás, amely vörösre színezi az élő szöveteket; fémzárolt vetőmag forgalomba hozatalánál elvégzendő."
      },
      {
        id: "s12q6",
        type: "single",
        prompt: "Melyik jelenséget nevezzük topofízisnek?",
        options: [
          "A növény öregedésével bekövetkező, időbeli fázisváltozást",
          "A növényen elfoglalt helyzettől függő eltérést a szaporítóanyag tulajdonságaiban (pl. fenyők csúcs- vs. oldalhajtása)",
          "A talajuntság miatti gyenge növekedést",
          "A lokalizált oltási inkompatibilitást"
        ],
        correct: [1],
        explanation: "Topofízis = helybeli eltérés (pl. fenyő oldalhajtása elterülő marad); ciklofízis = időbeli, egyedfejlődési fázis szerinti változás."
      },
      {
        id: "s12q7",
        type: "single",
        prompt: "Melyik hormon-koncentrációt és melyik mesterséges auxint használjuk leggyakrabban könnyen, illetve nehezen gyökeresedő dugványoknál?",
        options: [
          "0,2% IVS (könnyen) és 0,4% IVS (nehezen gyökeresedőknél); fenyőknél gyakran NES",
          "2% IES és 4% gibberellin",
          "5% citokinin minden fajnál",
          "0,01% etilén kizárólag fás dugványhoz"
        ],
        correct: [0],
        explanation: "A leggyakrabban használt heteroauxin az IVS (0,2% könnyen, 0,4% nehezen gyökeresedő fajokhoz), míg a fenyőfélék a NES-t kedvelik jobban."
      },
      {
        id: "s12q8",
        type: "single",
        prompt: "Miért NEM igaz, hogy hajtásdugványozásnál a gyökeresedés után is gyakran, rövid ideig kell permetezni?",
        options: [
          "Mert a gyökeresedés után már ritkán, de hosszú ideig permetezünk/öntözünk, hogy a gyökérzóna kapjon elegendő vizet és a növény edződjön",
          "Mert a gyökeresedés után egyáltalán nem szabad vizet adni",
          "Mert a gyökeresedés előtt kell ritkán, hosszú ideig öntözni",
          "Mert a hajtásdugványoknak nincs szükségük levelekre"
        ],
        correct: [0],
        explanation: "Gyökeresedésig gyakran, rövid ideig (párásítás, levélhűtés, talaj ne hűljön le); gyökeresedés után ritkán, hosszú ideig permetezünk/öntözünk."
      },
      {
        id: "s12q9",
        type: "multi",
        prompt: "Mely eljárások gyorsítják a belső (kambium–kallusz) összeforrást, illetve mely szakaszok követik egymást oltás után?",
        hint: "Két jó válasz lehetséges",
        options: [
          "A sebzáró kallusz 3–5 napon belül megindul a kambiális zónából",
          "A teljes anyagcsere-kapcsolat az edénynyalábok differenciálódásával alakul ki",
          "A gibberellin adagolása minden esetben erősen serkenti a kalluszképződést",
          "A téli kézben oltásnál a levegő kizárása gyorsítja az összeforrást"
        ],
        correct: [0, 1],
        explanation: "3–5 napon belül intenzív kalluszképződés indul, majd kalluszhidak, kambiumgyűrű záródás, végül edénynyaláb-differenciálódás ad teljes anyagcsere-kapcsolatot. A gibberellin gátló lehet, az oxigén pedig nélkülözhetetlen."
      },
      {
        id: "s12q10",
        type: "single",
        prompt: "Hogyan hidalható át a körte és a birs között jelentkező lokalizált oltási inkompatibilitás?",
        options: [
          "Nem hidalható át semmilyen módon",
          "Kompatibilis fajtával/alannyal történő közbeoltással",
          "Magasabb nitrogénadaggal",
          "Téli mélyfagyasztással"
        ],
        correct: [1],
        explanation: "A lokalizált inkompatibilitás (pl. bizonyos körtefajták és birs között) közbeoltással megszüntethető, ellentétben a transzlokált inkompatibilitással."
      },
      {
        id: "s12q11",
        type: "single",
        prompt: "Melyik alany–tulajdonság párosítás TELJESEN HELYES az alanytáblázat alapján?",
        options: [
          "MM.111 – törpe almaalany, tűzelhalásra nagyon fogékony",
          "Brokmal (OH × F 333) – középerős USA körte klónalany, Erwinia-rezisztens",
          "Pterocarya fraxinifolia – kiválóan kompatibilis törpe dióalany",
          "GiSelA 5 – erős növekedésű szilva magoncalany"
        ],
        correct: [1],
        explanation: "A Brokmal (OH×F 333) középerős USA körte klónalany Erwinia-rezisztenciával. (MM.111 középerős és tűzelhalásra nem fogékony; Pterocarya inkompatibilis; GiSelA 5 féltörpe–törpe meggy/cseresznye klón.)"
      },
      {
        id: "s12q12",
        type: "multi",
        prompt: "Mely alanyok adnak TÖRPE vagy FÉLTÖRPE növekedést az adott gyümölcsfajnál az alanytáblázat szerint?",
        hint: "Három jó válasz lehetséges",
        options: [
          "M.9 és M.26 (alma)",
          "Pyrodwarf és Fox 11 (körte)",
          "Pixy (szilva) és St. Julien GF 655/2 (kajszi / őszibarack)",
          "Myrobalan B (szilva) és GF 677 (őszibarack)"
        ],
        correct: [0, 1, 2],
        explanation: "M.9 (törpe), M.26 (féltörpe), Pyrodwarf (törpe), Fox 11 (féltörpe), Pixy (törpe), St. Julien GF 655/2 (féltörpe kajszinál/őszibaracknál); ezzel szemben a Myrobalan B és a GF 677 igen erős klónalanyok."
      },
      {
        id: "s12q13",
        type: "single",
        prompt: "Melyik a kakukktojás a csonthéjas alanyok közül a faj szerinti hovatartozás alapján?",
        options: [
          "Cadaman",
          "GF 677",
          "PE-DA",
          "Rubira",
          "BA 29"
        ],
        correct: [4],
        explanation: "A Cadaman, GF 677, PE-DA és Rubira őszibarack-alanyok, míg a BA 29 féltörpe birs klónalany (körte/birs alanya)."
      },
      {
        id: "s12q14",
        type: "single",
        prompt: "Melyik állítás NEM igaz a nyári alvószemzés és a téli kézben oltás összehasonlítására?",
        options: [
          "Téli kézben oltáshoz 9–12 mm-es (vastagabb) alanycsemete szükséges, nyári szemzéshez a 3–5 és 6–9 mm-es is jó",
          "Téli kézben oltásnál 1 év alatt suhángot kapunk (kivéve dió: 2 év), nyári alvószemzésnél a 2. év őszére lesz suháng vagy 1 éves koronás oltvány",
          "Nyári alvószemzésnél a szemzés évében azonnal erős, 1 méteres hajtást nevel a nemes",
          "Téli kézben oltásnál a szőlőt és a diót oltás után azonnal hajtatják"
        ],
        correct: [2],
        explanation: "Az alvószemzés lényege éppen az, hogy a nemes szem a szemzés évében NEM hajt ki (nyugalomban marad), csak a 2. év tavaszán, szemre metszés után."
      },
      {
        id: "s12q15",
        type: "single",
        prompt: "Hány darabos kötegekben és milyen gyorsan kell vermelőbe szállítani a kitermelt szabadgyökerű suhángokat és koronás oltványokat?",
        options: [
          "Suhángokat 10-esével, koronásokat 5-ösével (két helyen megkötve), 1 órán belül vermelőbe",
          "Mindkettőt 50-esével, 24 órán belül",
          "Suhángokat 5-ösével, koronásokat 20-asával, 6 órán belül",
          "Kötegelés nélkül, egy hét szikkasztás után"
        ],
        correct: [0],
        explanation: "Az 1. előadás szerint: suhángokat 10-esével, koronás oltványokat 5-ösével kötegelik két helyen (oltás felett és a koronánál), és 1 órán belül vermelőbe kell vinni kiszáradás ellen."
      },
      {
        id: "s12q16",
        type: "single",
        prompt: "Miért előnyös a fiatal levelek becsípése (princírozás) a hajtáscsúcs eltávolításával (koronába csípés) szemben?",
        options: [
          "Mert a csúcsrügy megmarad, és a csökkenő auxintermelés hatására szélesebb, közel vízszintes szögállású másodrendű hajtások képződnek",
          "Mert megakadályozza minden oldalhajtás képződését",
          "Mert csak télen végezhető",
          "Mert az alany gyökereit is megrövidíti"
        ],
        correct: [0],
        explanation: "A csúcsi primer levelek becsípésével csökken az auxintermelés, a csúcsrügy viszont megmarad, így az oldalhajtások nem hegyesszögben, hanem közel vízszintesen nőnek ki."
      },
      {
        id: "s12q17",
        type: "single",
        prompt: "Melyik állítás igaz az UPOV szerinti fajtaoltalomra és a szabad fajtákra?",
        options: [
          "Fás növényeknél a szabadalmi oltalom (®) 18 év (+3 év hosszabbítás), ezt követően szabad fajta lesz, de certifikált ültetési anyag továbbra is csak KTÜ-ből származó vírusmentes alapanyagból állítható elő",
          "A szabad fajták esetében nincs szükség vírusmentességre gyümölcsfáknál",
          "A ™ védelem 5 év után lejár és nem hosszabbítható",
          "Az UPOV feltételei között nem szerepel a stabilitás"
        ],
        correct: [0],
        explanation: "A 18+3 éves oltalom lejárta után a fajta szabadon szaporítható licencdíj nélkül, de gyümölcsfáknál a certifikált ültetési anyaghoz továbbra is kötelező a KTÜ-ből származó vírusmentes háttér."
      },
      {
        id: "s12q18",
        type: "single",
        prompt: "Melyik a kakukktojás a faiskolai mikroszaporítás (in vitro) korlátai közül?",
        options: [
          "Az oltványnevelést nem helyettesítheti",
          "Az 'üvegesedés' elkerüléséhez nyugalmi szakaszok szimulálása szükséges",
          "Sekély, instabilabb gyökérzet és erős sarjadzás az alanycsemetéknél",
          "A legolcsóbb, szabadföldi tömegszaporítási eljárás"
        ],
        correct: [3],
        explanation: "A mikroszaporítás a legdrágább, steril laboratóriumi hátteret igénylő szaporításmód (lásd a mintafeladatsor 3. ársorrend-kérdését is!)."
      },
      {
        id: "s12q19",
        type: "single",
        prompt: "Melyik oltásmódot ábrázolja az alábbi technikai séma?",
        diagram: "taskas_lapozas",
        options: [
          "Táskás lapozás",
          "Angolnyelves párosítás",
          "T-szemzés",
          "Légbujtás"
        ],
        correct: [0],
        explanation: "Az ábra a táskás lapozást mutatja, amelyet 1,5–2-szer vastagabb alany esetén alkalmaznak (pl. téli kézben oltásnál vagy elmaradt szemzések tavaszi pótlásánál)."
      },
      {
        id: "s12q20",
        type: "single",
        prompt: "Melyik bujtásmód látható az alábbi ábrán?",
        diagram: "vesszofektetes",
        options: [
          "Közönséges bujtás",
          "Vesszőfektetés (sugaras / kínai bujtás)",
          "Légbujtás",
          "Feltöltéses bujtás"
        ],
        correct: [1],
        explanation: "A rajz a vesszőfektetést mutatja: a sekély barázdába vízszintesen lefektetett vessző több nóduszából fejlődnek és gyökeresednek a hajtások."
      }
    ]
  }
);

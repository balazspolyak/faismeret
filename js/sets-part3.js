window.FAISKOLA_TEST_SETS = window.FAISKOLA_TEST_SETS || [];

window.FAISKOLA_TEST_SETS.push(
  {
    "id": "set-9",
    "number": 9,
    "badge": "9. feladatsor",
    "title": "Alanyismeret I. – Almatermésűek, birs és dió",
    "subtitle": "Alany-nemes kölcsönhatás, alma-, körte-, birs-, dió-, berkenye- és galagonya-alanyok",
    "sources": [
      "alanytáblázat.xlsx",
      "Tételek 30–33, 38"
    ],
    "questions": [
      {
        "id": "s9q1",
        "type": "single",
        "prompt": "Melyik alapelv igaz az alany-nemes kölcsönhatásra többkomponensű oltványokban?",
        "options": [
          "Az alany és a nemes genomja összeolvad egy új hibriddé",
          "Az alany csak a törzsvastagságra hat, a minőségre nem",
          "Kizárólag az alany hat a nemesre, a nemes az alanyra nem",
          "A genomok változatlanok, de az anyagcsere kölcsönösen módosul"
        ],
        "correct": [
          3
        ],
        "explanation": "Az oltási komponensek genomja nem változik, de kölcsönösen befolyásolják egymás anyagcseréjét (a nemes is hat az alany gyökérzetének méretére, dinamikájára és hidegtűrésére)."
      },
      {
        "id": "s9q2",
        "type": "order",
        "prompt": "Állítsa növekvő növekedési erély (vigor) szerinti sorrendbe az alábbi almaalanyokat (fent a leggyengébb növekedésű):",
        "options": [
          [
            "M.27",
            "M.9",
            "M.26",
            "MM.106",
            "M.4"
          ],
          [
            "M.9",
            "M.27",
            "M.26",
            "MM.106",
            "M.4"
          ],
          [
            "M.4",
            "MM.106",
            "M.26",
            "M.9",
            "M.27"
          ]
        ],
        "correct": [
          0
        ],
        "explanation": "Az alanytáblázat szerint: M.27 (igen törpe) < M.9 (törpe) < M.26 (féltörpe) < MM.106 (középerős) < M.4 (erős)."
      },
      {
        "id": "s9q3",
        "type": "single",
        "prompt": "Melyik jellemzés illik az M.9 almaalanyra?",
        "options": [
          "Erős növekedésű magoncalany, támrendszer nélkül",
          "Törpe klónalany, amely támrendszert igényel",
          "Középerős orosz klónalany, fokozott hidegtűréssel",
          "Féltörpe angol klónalany, vértetű-rezisztenciával"
        ],
        "correct": [
          1
        ],
        "explanation": "Az M.9 törpe klónalany: gyenge növekedésű, intenzív ültetvények alapja, és támrendszert igényel."
      },
      {
        "id": "s9q4",
        "type": "multi",
        "prompt": "Mely angol eredetű almaalanyok rendelkeznek vértetű-rezisztenciával és jó szárazságtűréssel?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "MM.106",
          "M.27",
          "MM.111",
          "M.9",
          "M.4"
        ],
        "correct": [
          0,
          2
        ],
        "explanation": "Az MM.106 és az MM.111 angol eredetű középerős klónalanyok vértetű-rezisztensek és szárazságtűrők (az MM.111 emellett tűzelhalásra sem fogékony)."
      },
      {
        "id": "s9q5",
        "type": "multi",
        "prompt": "Mely orosz eredetű almaalanyok fő erőssége a fokozott hidegtűrés?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "M.26",
          "B.9",
          "EM-C",
          "B.491",
          "B.118"
        ],
        "correct": [
          1,
          3,
          4
        ],
        "explanation": "A B.9 (törpe), B.491 (törpe, könnyen szaporítható) és B.118 (középerős, könnyen szaporítható) orosz klónalanyok kiemelkedő hidegtűréssel bírnak."
      },
      {
        "id": "s9q6",
        "type": "multi",
        "prompt": "Mely MAGONC alanyokat alkalmazzák az alanytáblázat szerint díszalmák alanyaként?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Malus sylvestris",
          "Malus prunifolia",
          "M.27",
          "Pyrus betulifolia",
          "BA 29"
        ],
        "correct": [
          0,
          1
        ],
        "explanation": "Díszalmáknál erős növekedésű magoncalanyként Malus sylvestris és Malus prunifolia (klónként pedig MM.106 és MM.111) szerepel az alanytáblázatban."
      },
      {
        "id": "s9q7",
        "type": "single",
        "prompt": "Melyik törpe körte klónalany fér össze minden fajtával, és bírja jól a meszet és a szárazságot?",
        "options": [
          "Pyrodwarf",
          "Pyrus betulifolia",
          "Vadkörte (Egervár I.)",
          "EM-C"
        ],
        "correct": [
          0
        ],
        "explanation": "A Pyrodwarf törpe körte klónalany minden körtefajtával összefér, és jól bírja a meszes talajt és a szárazságot."
      },
      {
        "id": "s9q8",
        "type": "single",
        "prompt": "Melyik olasz féltörpe körte klónalany jellemzője a kiváló mésztűrés (nem klorotizál), a jó affinitás és az erős rögzítődés?",
        "options": [
          "EM-A",
          "Fox 16",
          "Fox 11",
          "Brokmal"
        ],
        "correct": [
          2
        ],
        "explanation": "A Fox 11 féltörpe olasz klónalany kiváló mésztűréssel, affinitással és erős rögzítődéssel (a Fox 16 középerős olasz klón)."
      },
      {
        "id": "s9q9",
        "type": "single",
        "prompt": "Melyik USA eredetű középerős körte klónalany kiemelkedő tulajdonsága az Erwinia-rezisztencia?",
        "options": [
          "EM-C",
          "Vadkörte (Egervár II.)",
          "Pyrus betulifolia",
          "Brokmal (OH × F 333)"
        ],
        "correct": [
          3
        ],
        "explanation": "A Brokmal (OH × F 333) amerikai középerős körte klónalany Erwinia-rezisztens. A többi OH×F klón (Daygon, Daynir, Daytor, Dayre) szintén kiváló ellenállóságú."
      },
      {
        "id": "s9q10",
        "type": "single",
        "prompt": "Mely fajok alanya főleg a Pyrus betulifolia, és mi a fő ökológiai tulajdonsága?",
        "options": [
          "Birs fajták törpe alanya, kifejezetten mészérzékeny",
          "Nashi körték erős alanya, extrém szárazság- és hőtűrő",
          "Díszalmák középerős alanya, vértetű-rezisztens",
          "Európai körték féltörpe alanya, pangó vízre ajánlott"
        ],
        "correct": [
          1
        ],
        "explanation": "A Pyrus betulifolia erős növekedésű magoncalany, főleg Nashi körték alanya, extrém szárazság- és hőtűréssel."
      },
      {
        "id": "s9q11",
        "type": "single",
        "prompt": "Miben tér el a BA 29 birsalany az EM-C birsalanytól?",
        "options": [
          "A BA 29 féltörpe, jobban tűri a meszet és szárazságot",
          "A BA 29 törpe és mészérzékeny, az EM-C erős magonc",
          "Az EM-C féltörpe és szárazságtűrő, a BA 29 igen törpe",
          "Mindkettő erős magoncalany, csak eredetükben térnek el"
        ],
        "correct": [
          0
        ],
        "explanation": "Az EM-C törpe, korai termőre fordulású, de mészérzékeny; a BA 29 féltörpe klónalany, amely jobban tűri a meszes talajt, a szárazságot és a hideget."
      },
      {
        "id": "s9q12",
        "type": "single",
        "prompt": "Melyik dióalany jellemzője az erős növekedés és a kései termőre fordulás?",
        "options": [
          "Juglans nigra",
          "Juglans hindsii",
          "Juglans regia",
          "Pterocarya fraxinifolia"
        ],
        "correct": [
          2
        ],
        "explanation": "A Juglans regia magonc erős növekedésű és kései termőre fordulású, míg a J. nigra és J. hindsii középerős és korábban fordul termőre (viszont CLSV-re hiperszenzitív)."
      },
      {
        "id": "s9q13",
        "type": "multi",
        "prompt": "Mely dióalanyok hiperszenzitívek a CLSV vírusra?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Juglans regia",
          "Crataegus monogyna",
          "Juglans nigra",
          "Juglans hindsii",
          "Sorbus × intermedia"
        ],
        "correct": [
          2,
          3
        ],
        "explanation": "A Juglans nigra, a Juglans hindsii és a Paradox hibridek (J. hindsii × J. regia) hiperszenzitívek CLSV-re."
      },
      {
        "id": "s9q14",
        "type": "single",
        "prompt": "Mi a fő probléma a Pterocarya fraxinifolia dióalanyként való alkalmazásával?",
        "options": [
          "Inkompatibilitás lép fel vele",
          "Túl korai termőre fordulást okoz",
          "Csak 5 mm alatti gyökérnyakat fejleszt",
          "Kizárólag mészmentes talajon marad életben"
        ],
        "correct": [
          0
        ],
        "explanation": "Az alanytáblázat és a 38. tétel szerint a Pterocarya fraxinifolia inkompatibilis dióval."
      },
      {
        "id": "s9q15",
        "type": "single",
        "prompt": "Melyik alany ideális a hazai berkenye fajták számára?",
        "options": [
          "Crataegus monogyna",
          "Pyrus pyraster",
          "Malus prunifolia",
          "Sorbus × intermedia"
        ],
        "correct": [
          3
        ],
        "explanation": "A Sorbus × intermedia ideális alanya a hazai berkenye fajtáknak, és a S. aucuparia fajták is jól erednek rajta."
      },
      {
        "id": "s9q16",
        "type": "single",
        "prompt": "Melyik a kakukktojás a származás (Magonc vs. Klón) szempontjából?",
        "options": [
          "Pyrodwarf",
          "Pyrus betulifolia",
          "Vadkörte (Egervár I.)",
          "Juglans regia",
          "Malus sylvestris"
        ],
        "correct": [
          0
        ],
        "explanation": "A Vadkörte (Egervár I.), Pyrus betulifolia, Juglans regia és Malus sylvestris magoncalanyok, míg a Pyrodwarf klónalany."
      },
      {
        "id": "s9q17",
        "type": "single",
        "prompt": "Melyik tulajdonságpár jellemzi a Vadkörte (Egervár I., Egervár II.) alanyt?",
        "options": [
          "Törpe növekedés, sekély bojtos gyökérzet",
          "Erős magonc, szárazságtűrés és karógyökérzet",
          "Középerős klón, Erwinia-rezisztencia",
          "Féltörpe klón, kifejezett mészérzékenység"
        ],
        "correct": [
          1
        ],
        "explanation": "A Vadkörte (Egervár I., Egervár II.) erős növekedésű, szárazságtűrő, karógyökérzetű magoncalany."
      },
      {
        "id": "s9q18",
        "type": "single",
        "prompt": "Melyik állítás NEM igaz az alanyok és nemesek növekedési jellemzőire?",
        "options": [
          "Almatermésűeknél 6 növekedési fokozatot különböztetnek meg",
          "A növekedési intenzitást növekedési erélynek (vigornak) nevezzük",
          "A nagyobb virágzóképesség mindig arányos termésnövekedést ad",
          "Intenzív ültetvényekben jellemzően a törpe alanyokat keresik"
        ],
        "correct": [
          2
        ],
        "explanation": "A 31. tétel kiemeli: a virágzóképesség növekedése önmagában még nem jelent automatikus termésnövekedést."
      },
      {
        "id": "s9q19",
        "type": "single",
        "prompt": "Melyik, intenzív almaültetvényeknél népszerű oltványnevelési eljárás látható a rajzon?",
        "diagram": "knipp_fa",
        "options": [
          "Fejbujtás",
          "Légbujtás",
          "Közönséges bujtás",
          "Knipp-fa nevelése"
        ],
        "correct": [
          3
        ],
        "explanation": "A rajz a törzsmegújított (Knipp-) fa nevelését mutatja, amely szélesebb szögállású oldalágakat és korai termőre fordulást ad."
      },
      {
        "id": "s9q20",
        "type": "single",
        "prompt": "Melyik, alma- és birs-klónalanyok tömeges szaporítására használt eljárást mutatja az ábra?",
        "diagram": "feltolteses_bujtas",
        "options": [
          "Feltöltéses bujtás",
          "Angolnyelves párosítás",
          "Héj alá oltás",
          "Rétegezőgödör"
        ],
        "correct": [
          0
        ],
        "explanation": "Az alma- és birs-klónalanyok (pl. M.9, MM.106, EM-A) tömeges faiskolai előállításának leggyakoribb, gépesíthető módja a feltöltéses bujtás."
      }
    ]
  },
  {
    "id": "set-10",
    "number": 10,
    "badge": "10. feladatsor",
    "title": "Alanyismeret II. – Csonthéjasok alanyai",
    "subtitle": "Cseresznye, meggy, szilva, kajszi és őszibarack magonc- és klónalanyai",
    "sources": [
      "alanytáblázat.xlsx",
      "Tételek 34–37"
    ],
    "questions": [
      {
        "id": "s10q1",
        "type": "single",
        "prompt": "Melyik cseresznye klónalany féltörpe–törpe növekedésű, ugyanakkor vízigényes, talajigényes és hőstressz-érzékeny?",
        "options": [
          "Cema (C500)",
          "P-HL-A",
          "Bogdány",
          "Korponay"
        ],
        "correct": [
          1
        ],
        "explanation": "A P-HL-A féltörpe–törpe cseresznye klónalany vízigényes, talajigényes és hőstresszre érzékeny."
      },
      {
        "id": "s10q2",
        "type": "multi",
        "prompt": "Mely sajmeggy magoncalanyok jellemzője a kiváló szárazság- és mésztűrés cseresznyénél?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Colt",
          "GiSelA 5",
          "P-HL-A",
          "Cema (C500)",
          "Cemany (C2753)"
        ],
        "correct": [
          3,
          4
        ],
        "explanation": "A Cema (C500) és a Cemany (C2753) erős növekedésű sajmeggy magoncalanyok kiváló szárazság- és mésztűréssel."
      },
      {
        "id": "s10q3",
        "type": "single",
        "prompt": "Melyik cseresznye klónalany jól dugványozható, de kifejezetten nem tűri a pangó vizes területeket?",
        "options": [
          "Myrobalan B",
          "CAB 6P",
          "Weiroot 13",
          "SL 64"
        ],
        "correct": [
          3
        ],
        "explanation": "Az SL 64 középerős sajmeggy klónalany jól dugványozható, de pangó vizes területen kipusztul."
      },
      {
        "id": "s10q4",
        "type": "single",
        "prompt": "Melyik cseresznye klónalany féltörpe növekedésű és mésztűrő az alanytáblázat szerint?",
        "options": [
          "Magyar",
          "Colt",
          "Pi-Ku-1",
          "Cemany"
        ],
        "correct": [
          0
        ],
        "explanation": "A 'Magyar' féltörpe, mésztűrő cseresznye klónalany (a Bogdány és Egervár középerős, jó szárazságtűrő klónok)."
      },
      {
        "id": "s10q5",
        "type": "single",
        "prompt": "Melyik jellemzés igaz a Brokforest (MxM 14) cseresznyealanyra?",
        "options": [
          "Igen törpe klón, kizárólag öntözött, kiváló talajra való",
          "Erős növekedésű magonc, rendkívül kései termőre fordulással",
          "Középerős klón, korai termőre fordulással, gyenge talajon is jó",
          "Féltörpe szilvaalany, pangó vizes területekre"
        ],
        "correct": [
          2
        ],
        "explanation": "A Brokforest (MxM 14 / MaxMa Delbard 14®) középerős klónalany korai termőre fordulással, amely gyenge talajon is jól teljesít."
      },
      {
        "id": "s10q6",
        "type": "single",
        "prompt": "Miben tér el a GiSelA 6 a GiSelA 5 alanytól?",
        "options": [
          "A GiSelA 6 törpébb és kizárólag kiváló termőhelyre való",
          "A GiSelA 6 középerős, gyengébb termőhelyen is korán termőre fordul",
          "A GiSelA 6 erős magoncalany, a GiSelA 5 pedig szilva klónalany",
          "A GiSelA 6 csak ipari rázógépes dióültetvényekben használható"
        ],
        "correct": [
          1
        ],
        "explanation": "A GiSelA 5 féltörpe–törpe és csak kiváló termőhelyre való; a GiSelA 6 középerős, és gyengébb termőhelyen is korai termőre fordulást ad."
      },
      {
        "id": "s10q7",
        "type": "multi",
        "prompt": "Mely meggyalanyok tűrik jól a nedvesebb vagy kötöttebb talajokat is?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "SL 64",
          "CAB 6P",
          "GiSelA 5",
          "Weiroot 158",
          "Weiroot 13"
        ],
        "correct": [
          1,
          4
        ],
        "explanation": "A CAB 6P jól tűri a nedves, kötöttebb talajt, a Weiroot 13 pedig jó téltűrésű és alkalmazkodik a kötöttebb talajokhoz (míg a Weiroot 158 és GiSelA 5 jó talajra való)."
      },
      {
        "id": "s10q8",
        "type": "single",
        "prompt": "Milyen növekedésű és rögzülésű alany szükséges ipari (rázógépes) meggy- és cseresznyeültetvényhez?",
        "options": [
          "Igen törpe növekedésű, támrendszert igénylő klónalany",
          "Sekély gyökérzetű, rövid élettartamú, féltörpe alany",
          "Gyenge növekedésű, vízigényes, hőstressz-érzékeny klón",
          "Közepes–erős, stabilan rögzülő alany"
        ],
        "correct": [
          3
        ],
        "explanation": "Ipari rázógépes betakarításhoz közepes–erős növekedés, kellő talajbeli rögzítés, kiváló kompatibilitás és hosszú élettartam szükséges."
      },
      {
        "id": "s10q9",
        "type": "single",
        "prompt": "Melyik szilvaalany TÖRPE növekedésű klónalany az alanytáblázatban?",
        "options": [
          "Marianna GF 8-1",
          "Myrobalan B",
          "Pixy",
          "C 162"
        ],
        "correct": [
          2
        ],
        "explanation": "A Pixy törpe szilva klónalany (míg a Myrobalan B és Marianna GF 8-1 igen erős klónalanyok, a C 162 pedig erős magonc)."
      },
      {
        "id": "s10q10",
        "type": "order",
        "prompt": "Állítsa növekvő növekedési erély szerinti sorrendbe az alábbi szilvaalanyokat (fent a leggyengébb):",
        "options": [
          [
            "St. Julien A",
            "Pixy",
            "C 162",
            "Myrobalan B"
          ],
          [
            "Myrobalan B",
            "C 162",
            "St. Julien A",
            "Pixy"
          ],
          [
            "Pixy",
            "St. Julien A",
            "C 162",
            "Myrobalan B"
          ]
        ],
        "correct": [
          2
        ],
        "explanation": "Növekvő vigor sorrend: Pixy (törpe) < St. Julien A (középerős) < C 162 (erős) < Myrobalan B (igen erős)."
      },
      {
        "id": "s10q11",
        "type": "multi",
        "prompt": "Mely alanyok adnak FÉLTÖRPE növekedést kajszinál az alanytáblázat szerint?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "St. Julien GF 655/2",
          "Vadkajszi",
          "Kisnánai lószemű",
          "Mirobalán",
          "Kökényszilva C 83"
        ],
        "correct": [
          0,
          2,
          4
        ],
        "explanation": "Kajszinál a St. Julien GF 655/2, a Kisnánai lószemű és a Kökényszilva C 83 féltörpe növekedést ad; a Vadkajszi és a Mirobalán erős növekedésű."
      },
      {
        "id": "s10q12",
        "type": "single",
        "prompt": "Mi a fő jellemzője a Vadkajszi magoncalanynak?",
        "options": [
          "Erős növekedésű, szívós, hosszú életű fákat ad",
          "Törpe növekedésű, rövid élettartamú",
          "Kizárólag őszibarackhoz alkalmazott klónalany",
          "Pangó vízre kifejezetten ajánlott féltörpe alany"
        ],
        "correct": [
          0
        ],
        "explanation": "A Vadkajszi (pl. C1300, C1301, C1650, C1652) erős növekedésű magoncalany, amely szívós, hosszú életű fákat ad."
      },
      {
        "id": "s10q13",
        "type": "multi",
        "prompt": "Mely igen erős növekedésű klónalanyok szerepelnek az őszibarack alanyai között?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "GF 677",
          "Elberta",
          "Cadaman",
          "PE-DA",
          "St. Julien GF 655/2"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "explanation": "Az őszibarack igen erős mandulabarack klónalanyai: Cadaman, GF 677, PE-DA, PE-MA. Az Elberta középerős magonc, a St. Julien GF 655/2 féltörpe klón."
      },
      {
        "id": "s10q14",
        "type": "single",
        "prompt": "Melyik vöröslevelű őszibarack magoncalany szerepel az alanytáblázatban?",
        "options": [
          "Cadaman",
          "Rubira",
          "Colt",
          "Pixy"
        ],
        "correct": [
          1
        ],
        "explanation": "A Rubira (valamint a Titan) vöröslevelű vadőszibarack magoncalany, középerős növekedéssel."
      },
      {
        "id": "s10q15",
        "type": "single",
        "prompt": "Melyik klónalany használható szilvához, kajszihoz és őszibarackhoz is (utóbbi kettőnél féltörpe növekedéssel)?",
        "options": [
          "Juglans nigra",
          "Colt",
          "M.26",
          "St. Julien GF 655/2"
        ],
        "correct": [
          3
        ],
        "explanation": "A St. Julien GF 655/2 klónalany mindhárom faj alanytáblázatában szerepel, kajszinál és őszibaracknál féltörpe növekedést adva."
      },
      {
        "id": "s10q16",
        "type": "single",
        "prompt": "Melyik a kakukktojás a meggyalanyok eredete (Magonc vs. Klón) szempontjából?",
        "options": [
          "CAB 6P",
          "Weiroot 10",
          "CAB 11E",
          "Cigánymeggy",
          "Weiroot 154"
        ],
        "correct": [
          3
        ],
        "explanation": "A CAB és Weiroot alanyok klónalanyok, míg a Cigánymeggy (C. 404 és C. 219) erős növekedésű magoncalany."
      },
      {
        "id": "s10q17",
        "type": "single",
        "prompt": "Melyik állítás NEM igaz az alábbi csonthéjas alanyokra?",
        "options": [
          "A Weiroot 154 és a Pi-Ku-1 kései termőre fordulásúak",
          "A Colt erős növekedésű, vízigényes cseresznye klónalany",
          "A Cepe és a GF 305 erős őszibarack magoncalanyok",
          "A Korponay öntermékeny, szárazságtűrő cseresznyealany"
        ],
        "correct": [
          0
        ],
        "explanation": "A Weiroot 154 nagyon korai, a Pi-Ku-1 pedig korai termőre fordulásáról és jó terméshozamáról ismert."
      },
      {
        "id": "s10q18",
        "type": "single",
        "prompt": "Milyen magasságban végzik a kajszi és szilva magas szemzését az ökológiai tűrőképesség növelésére?",
        "options": [
          "5–10 cm",
          "15–20 cm",
          "60–100 cm",
          "220–250 cm"
        ],
        "correct": [
          2
        ],
        "explanation": "A 28. tétel szerint kajszinál és szilvánál 60–100 cm-es magas szemzést is alkalmaznak a fagy-, hideg- és talajtűrés fokozására."
      },
      {
        "id": "s10q19",
        "type": "single",
        "prompt": "Melyik, csonthéjas alanyokon nyár végén leggyakrabban alkalmazott eljárást ábrázolja a rajz?",
        "diagram": "t_szemzes",
        "options": [
          "Fás dugványozás",
          "T-szemzés",
          "Fejbujtás",
          "Légbujtás"
        ],
        "correct": [
          1
        ],
        "explanation": "A csonthéjas oltványok többségét nyári alvószemzéssel (T-szemzéssel) állítják elő."
      },
      {
        "id": "s10q20",
        "type": "single",
        "prompt": "Melyik, cseresznye és meggy tavaszi koronába oltásánál is alkalmazott eljárás látható az ábrán?",
        "diagram": "hej_ala_oltas",
        "options": [
          "Chip-szemzés",
          "Közönséges bujtás",
          "Vesszőfektetés",
          "Héj alá oltás"
        ],
        "correct": [
          3
        ],
        "explanation": "Koronába oltáskor megindult nedvkeringés mellett gyakran héj alá oltást (illetve párosítást, lapozást, kecskeláb-ékezést) alkalmaznak."
      }
    ]
  },
  {
    "id": "set-11",
    "number": 11,
    "badge": "11. feladatsor",
    "title": "Koronanevelés, konténeres nevelés, kitermelés és ENA",
    "subtitle": "Talajuntság, koronaalakítási eljárások, konténeres telep, lombtalanítás, gépi kitermelés és tárolás",
    "sources": [
      "1. óra",
      "Tételek 41, 46, 48–51"
    ],
    "questions": [
      {
        "id": "s11q1",
        "type": "single",
        "prompt": "Legalább hány éves vetésforgó szükséges az oltványiskolákban a talajuntság megelőzésére?",
        "options": [
          "2–3 éves",
          "4–5 éves",
          "Minimum 8 éves",
          "15–20 éves"
        ],
        "correct": [
          2
        ],
        "explanation": "A talajuntság (Specific Replant Disease és komplex okok) elkerülésére legalább 8 (8–10) éves vetésforgó szükséges."
      },
      {
        "id": "s11q2",
        "type": "multi",
        "prompt": "Mely tényezők szerepelnek a talajuntság okai között?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "Kalászos gabona elővetemény használata",
          "Egyoldalú tápelem-kihasználtság",
          "Káros anyagok felhalmozódása (allelopátia)",
          "Kukorica utóvetemény alkalmazása",
          "Nematódák és fajspecifikus sugárgombák felszaporodása"
        ],
        "correct": [
          1,
          2,
          4
        ],
        "explanation": "A talajuntságot szerkezetromlás, egyoldalú tápanyag-kihasználás, allelopátia, nematódák/terricol kártevők és fajspecifikus sugárgombák okozzák."
      },
      {
        "id": "s11q3",
        "type": "single",
        "prompt": "Melyik szántóföldi kultúra a legalkalmasabb UTÓVETEMÉNY a kétéves oltványiskola után?",
        "options": [
          "Kukorica",
          "Szamóca",
          "Cukorrépa",
          "Őszi káposztarepce"
        ],
        "correct": [
          0
        ],
        "explanation": "A kétéves oltványiskolai szakaszt kukorica követi, mert számára nem okoz gondot a talajban visszamaradó faiskolai gyomirtószer."
      },
      {
        "id": "s11q4",
        "type": "order",
        "prompt": "Állítsa időrendi sorrendbe a szabadgyökerű áru őszi kitermelésének és értékesítésének fő lépéseit (fent az első):",
        "options": [
          [
            "Kitermelés ekével",
            "Minősítés és címkézés",
            "Lombtalanítás",
            "Vermelés / hűtőtárolás"
          ],
          [
            "Minősítés, leltár és címkézés",
            "Lombtalanítás",
            "Kitermelés és kötegelés",
            "Vermelés vagy hűtőtárolás"
          ],
          [
            "Lombtalanítás",
            "Vermelés",
            "Minősítés és leltár",
            "Kitermelés és kötegelés"
          ]
        ],
        "correct": [
          1
        ],
        "explanation": "A kitermelés előkészítése: csapvágás/törzstisztogatás, minősítés, címkézés, készáru-leltár (NÉBIH útlevelek), lombtalanítás, majd kitermelés, kötegelés és 1 órán belüli vermelés/tárolás."
      },
      {
        "id": "s11q5",
        "type": "single",
        "prompt": "Milyen különbség van a koronába csípés és a csúcsi levelek becsípése (princírozás) eredménye között?",
        "options": [
          "A levélbecsípés eltávolítja a csúcsrügyet, a koronába csípés meghagyja azt",
          "A koronába csípés hegyesszögű, a levélbecsípés közel vízszintes oldalhajtást ad",
          "A koronába csípés vízszintes, a levélbecsípés meredek oldalágakat eredményez",
          "Mindkét műveletet tél végén, nyugalmi állapotban végzik metszőollóval"
        ],
        "correct": [
          1
        ],
        "explanation": "Koronába csípéskor a hajtáscsúcsot távolítják el (hegyesszögű oldalhajtások); levélbecsípéskor (princírozás) csak a primer leveleket csípik ki, a csúcsrügy megmarad, így közel vízszintes oldalágak fejlődnek."
      },
      {
        "id": "s11q6",
        "type": "single",
        "prompt": "Mekkora az ergonómiai és fényellátási szempontból optimális korona-rádiusz kézi szedésű gyümölcsfánál?",
        "options": [
          "30–40 cm",
          "220–250 cm",
          "140–160 cm",
          "70–80 cm"
        ],
        "correct": [
          3
        ],
        "explanation": "A karnyújtásnyi 70–80 cm-es korona-rádiusz kb. 30% fénybejutást enged a korona belsejébe, ami kedvez a termésképzésnek és a kézi szedésnek."
      },
      {
        "id": "s11q7",
        "type": "single",
        "prompt": "Mi a különbség az edényes (konténeres) és a földlabdás faiskolai áru között?",
        "options": [
          "Az edényes áru szabadföldön, a földlabdás cserépben nevelkedik",
          "A földlabdás áru 100%-os eredési garanciát ad, az edényes nem",
          "Az edényest cserépben, a földlabdást szabadföldből nevelik",
          "Az edényes áru gyökérzetét kitermeléskor 25 cm-nél alávágják"
        ],
        "correct": [
          2
        ],
        "explanation": "Edényes (konténeres) áru = edényben nevelt, azzal együtt értékesített termék; földlabdás áru = szabadföldön nevelt, majd földlabdával kitermelt termék."
      },
      {
        "id": "s11q8",
        "type": "single",
        "prompt": "Mi a túl korai lombtalanítás fő élettani hátránya kitermelés előtt?",
        "options": [
          "Csökkenti a tartalék tápanyagok felhalmozódását",
          "Fokozza a fagyállóságot a vesszők csúcsában",
          "Növeli a gyökérzet elágazódási sűrűségét",
          "Gyorsítja a tavaszi rügyfakadást a vermelőben"
        ],
        "correct": [
          0
        ],
        "explanation": "Bár a lombtalanítás célja a párologtatás megszüntetése, túl korán elvégezve csökkenti a tartalék tápanyagok visszahúzódását és felhalmozódását."
      },
      {
        "id": "s11q9",
        "type": "multi",
        "prompt": "Mely lombtalanítási módokat alkalmazzák a faiskolai gyakorlatban?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Verőszíjas gép (pl. rózsacsemeténél) és levélszívó",
          "Oltóparaffinos bemártás 70 °C-on",
          "Melegtalp-kezelés 18 °C-on",
          "Vegyszeres (deszikkáns, hormonhatású, réztartalmú) kezelés",
          "Köpenyhűtéses sokkfagyasztás"
        ],
        "correct": [
          0,
          3
        ],
        "explanation": "Lombtalanítási módok: kézi, füllesztés (csak csemetéknél), gépi (verőszíjas, levélszívó) és vegyszeres (deszikkáns, hormonhatású, réztartalmú szerek)."
      },
      {
        "id": "s11q10",
        "type": "single",
        "prompt": "Melyik géppel termelhető ki TETSZŐLEGES belső sor a faiskolai táblából?",
        "options": [
          "Külpontos kitermelőgéppel",
          "Hidas traktorral",
          "U alakú függesztett ekével",
          "Ágyáskitermelő ekével"
        ],
        "correct": [
          1
        ],
        "explanation": "Külpontos gépekkel csak a szélső sor szedhető ki; tetszőleges belső sorok gépi kitermelésére hidas traktor szükséges."
      },
      {
        "id": "s11q11",
        "type": "single",
        "prompt": "Mi különbözteti meg az ENA szabvány szerinti 'Piramis alakú fát' a 'Bokorfától'?",
        "options": [
          "A bokorfa konténerben, a piramis alakú fa szabadföldön készül",
          "A bokorfa egyéves suháng, a piramis alakú fa legalább ötéves",
          "A piramis alakú fa csak örökzöld, a bokorfa csak gyümölcsfa lehet",
          "A piramis fának van központi tengelye, a bokorfának nincs"
        ],
        "correct": [
          3
        ],
        "explanation": "Az ENA szabvány szerint mindkettő 2 vagy többéves, de a piramis alakú fának van domináns központi tengelye (főágak oltási hely felett 30 cm-től), míg a bokorfának nincs."
      },
      {
        "id": "s11q12",
        "type": "single",
        "prompt": "Melyik tárolási hőmérséklet tartja fenn megbízhatóan a kitermelt csemeték és ültetvényanyagok nyugalmi állapotát hűtőteremben?",
        "options": [
          "-6 – -4 °C",
          "8 – 10 °C",
          "0 – 2 °C",
          "12 – 15 °C"
        ],
        "correct": [
          2
        ],
        "explanation": "A csemeték és ültetvényanyagok tartós hűtőtárolásakor 0–2 °C körüli hőmérséklet és magas relatív páratartalom szükséges."
      },
      {
        "id": "s11q13",
        "type": "single",
        "prompt": "Melyik a legkorszerűbb, munkaerőt és térkihasználást is javító áruelhelyezési rendszer a faiskolai hűtőtárolóban?",
        "options": [
          "Alacsony prizmában való tárolás",
          "Gördíthető polcrendszer",
          "Merev polcrendszer",
          "Kazalban való szabad halmozás"
        ],
        "correct": [
          1
        ],
        "explanation": "A prizmás/kazlas tárolás nagy kézimunka-igényű és rossz térkihasználású, a merev polcrendszer csökkenti a kapacitást; a gördíthető polcrendszer javítja a kihasználhatóságot és munkaerőt takarít meg."
      },
      {
        "id": "s11q14",
        "type": "single",
        "prompt": "Melyik a kakukktojás az ENA szabvány szerinti ALAKFÁK csoportjában?",
        "options": [
          "Horizontális kordon",
          "Palmetta",
          "Legyező",
          "Dupla U",
          "Egyéves suháng"
        ],
        "correct": [
          4
        ],
        "explanation": "Az alakfák: horizontális kordon, palmetta, egyes/dupla/kétszintes U, horizontális redélyfa (sövény), legyező. Az egyéves suháng önálló alap-oltványkategória."
      },
      {
        "id": "s11q15",
        "type": "single",
        "prompt": "Milyen mélyen vágja el a gyökereket az U alakú kitermelő eke a szabadgyökerű oltványok kitermelésekor?",
        "options": [
          "25 cm",
          "10 cm",
          "45 cm",
          "60 cm"
        ],
        "correct": [
          0
        ],
        "explanation": "Az 1. előadás alapján az U alakú eke a külső soron haladva kb. 25 cm mélyen elvágja a gyökérzetet."
      },
      {
        "id": "s11q16",
        "type": "multi",
        "prompt": "Melyek a konténerrel szembeni alapvető faiskolai követelmények?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Teljesen zárt, vízelvezetés nélküli aljjal rendelkezzen",
          "Ne legyen toxikus a növényre, és alul legyenek vízelvezető lyukak",
          "Legalább 20 évig bírja ki sérülés nélkül a szabadföldi fagyokat",
          "Illeszkedjen a cserepező gépekhez és szállítóeszközökhöz"
        ],
        "correct": [
          1,
          3
        ],
        "explanation": "A konténer ne legyen toxikus, legyen értékarányos, rendelkezzen alsó vízelvezető lyukakkal, tartós legyen a tenyészidőre, és illeszkedjen a cserepező és szállító eszközökhöz."
      },
      {
        "id": "s11q17",
        "type": "single",
        "prompt": "Melyik hűtési technológiát tartja a tananyag elavultnak és drágának a faiskolai tárolóépületeknél?",
        "options": [
          "Szabályozott légterű hűtés",
          "Direkt hűtés",
          "Párásított légkeverés",
          "Köpenyhűtés"
        ],
        "correct": [
          3
        ],
        "explanation": "Az 51. tétel alapján a hűtőtárolóknál a köpenyhűtés elavult és drága, ma a direkt hűtés elterjedtebb."
      },
      {
        "id": "s11q18",
        "type": "single",
        "prompt": "Milyen fajtájú koronavesszőket vár el a szabvány koronamegújított oltvány értékesítésekor?",
        "options": [
          "Kétéves, elágazott koronavesszőket",
          "Hároméves, termőrügyes koronavesszőket",
          "Egyéves koronavesszőket",
          "Teljesen koronavessző nélküli törzset"
        ],
        "correct": [
          2
        ],
        "explanation": "A 43. tétel szerint ha az egyéves koronás oltványt tovább nevelik, visszametszéssel koronamegújítást végeznek, mert értékesítéskor a koronavesszőknek egyévesnek kell lenniük."
      },
      {
        "id": "s11q19",
        "type": "single",
        "prompt": "Melyik, az ENA szabványban is szereplő oltványnevelési eljárást ábrázolja a rajz?",
        "diagram": "knipp_fa",
        "options": [
          "Közönséges bujtás",
          "Knipp-fa",
          "Chip-szemzés",
          "Fás dugványozás"
        ],
        "correct": [
          1
        ],
        "explanation": "A rajz a törzsmegújított (Knipp-fa / Knipboom) oltvány nevelését mutatja: az egyéves oltvány visszavágásával vízszintesebb szögállású oldalágak nevelhetők."
      },
      {
        "id": "s11q20",
        "type": "single",
        "prompt": "Melyik bogyósgyümölcs-szaporítási eljárást ábrázolja a következő séma?",
        "diagram": "fejbujtas",
        "options": [
          "Fejbujtás",
          "Héj alá oltás",
          "Feltöltéses bujtás",
          "Angolnyelves párosítás"
        ],
        "correct": [
          0
        ],
        "explanation": "A rajz a fejbujtást ábrázolja, ahol a leívelő hajtás csúcsát 10–15 cm-es árokba hajlítva gyökereztetik meg."
      }
    ]
  },
  {
    "id": "set-12",
    "number": 12,
    "badge": "12. feladatsor",
    "title": "Talaj, tápanyag-gazdálkodás, térállás és öntözés",
    "subtitle": "Technológiánkénti talajigény, vetésforgó, trágyázás, sor- és tőtávolságok, valamint öntözési eljárások",
    "sources": [
      "1–3. óra",
      "Tételek 3, 12–20, 40, 44, 47–48"
    ],
    "questions": [
      {
        "id": "s12q1",
        "type": "single",
        "prompt": "Milyen talajtípus a legalkalmasabb fásdugvány-iskola és bujtvány-anyatelep létesítésére?",
        "options": [
          "Laza szerkezetű, levegős, humuszos homoktalaj",
          "Kötött, lassan melegedő réti agyagtalaj",
          "Sekély termőrétegű, köves váztalaj",
          "Magas talajvízállású, tőzeges láptalaj"
        ],
        "correct": [
          0
        ],
        "explanation": "A 16. és 19. tétel szerint mind a fásdugvány-iskola, mind a bujtvány-anyatelep morzsalékos, laza szerkezetű, levegős, könnyen felmelegedő, jó vízgazdálkodású humuszos homoktalajt igényel."
      },
      {
        "id": "s12q2",
        "type": "single",
        "prompt": "Milyen talajtípus, pH-tartomány és kitettség ideális az oltványiskola számára?",
        "options": [
          "Kötött agyag, pH 4,5–5,5, északi kitettség",
          "Tiszta futóhomok, pH 8,0–8,8, keleti kitettség",
          "Láptalaj, pH 5,0–5,8, mély völgyi fekvés",
          "Homokos vályog, pH 6,6–7,5, D–DNy fekvés"
        ],
        "correct": [
          3
        ],
        "explanation": "A 40. és 47. tétel szerint az oltványiskola ideális területe sík (max. 2–3% lejtés), D–DNy kitettségű, középkötött (homokos vályog), morzsalékos, pH 6,5–7,5 közötti talaj."
      },
      {
        "id": "s12q3",
        "type": "single",
        "prompt": "Melyik megkötés szerepel kifejezetten a szabadföldi magiskola talajával kapcsolatban?",
        "options": [
          "Vetés előtt közvetlenül 60 t/ha friss istállótrágyát kell bedolgozni",
          "Tápdús és jó humusztartalmú legyen, de NE frissen trágyázott",
          "Lehetőleg 5–8%-os északi lejtőre kell telepíteni",
          "A talaj pH-ja 5,0 alatt legyen a palántadőlés ellen"
        ],
        "correct": [
          1
        ],
        "explanation": "A 15. tétel kiemeli: a szabadföldi magiskola talaja legyen középkötött, morzsalékos, tápdús, de nem frissen trágyázott (a szerves trágya az elővetemény alá kerüljön)."
      },
      {
        "id": "s12q4",
        "type": "single",
        "prompt": "Milyen talaj-előkészítés és lejtés jellemzi a korszerű edényes (konténeres) telepet?",
        "options": [
          "5–8% lejtésű szántott talaj, takarás nélkül",
          "Teljesen vízszintes, mélyszántott agyagágyás drénezés nélkül",
          "1–2% lejtés, geotextil takarás és vízbegyűjtés",
          "10% lejtésű füvesített lejtő, sorközműveléssel"
        ],
        "correct": [
          2
        ],
        "explanation": "Az 1. óra és 48. tétel szerint konténertelepen 1–2% lejtésű egyengetett talajra geotextil/agroszövet (esetleg kavicsborítás vagy betonágyás) kerül, vízbegyűjtő aknákkal."
      },
      {
        "id": "s12q5",
        "type": "order",
        "prompt": "Állítsa helyes sorrendbe a faiskolai vetésforgó elemeit (fent a kiinduló, lent a záró kultúra):",
        "options": [
          [
            "Istállótrágyázott zöldségnövények",
            "Műtrágyázott szántóföldi kultúrák",
            "Zöldtrágyanövények",
            "Faiskolai termesztés"
          ],
          [
            "Faiskolai termesztés",
            "Zöldtrágyanövények",
            "Szántóföldi kultúrák",
            "Istállótrágyázott zöldségek"
          ],
          [
            "Zöldtrágyanövények",
            "Istállótrágyázott zöldségnövények",
            "Faiskolai termesztés",
            "Szántóföldi kultúrák"
          ]
        ],
        "correct": [
          0
        ],
        "explanation": "A 3. tétel szerinti vetésforgó: istállótrágyázott zöldségnövények → műtrágyázott szántóföldi kultúrák → szerves anyagot visszaadó zöldtrágyanövények → faiskolai termesztés."
      },
      {
        "id": "s12q6",
        "type": "single",
        "prompt": "Mikor és mennyi érett szervestrágyát célszerű kijuttatni az oltványiskola terület-előkészítése során?",
        "options": [
          "Az 1. év nyarán fejtrágyaként, 10 t/ha adagban",
          "Közvetlenül az alanyok ültetése után, 80 t/ha adagban",
          "A 2. év tavaszán a szemre metszés után, 20 t/ha adagban",
          "A 0. évben az elővetemény alá, legalább 40 t/ha adagban"
        ],
        "correct": [
          3
        ],
        "explanation": "A 40. és 47. tétel szerint a szerves trágyát (legalább 40 t/ha érett szervestrágya) és a mésztrágyát lehetőleg a 0. évben, az elővetemény (korai kalászos gabona) alá kell kijuttatni."
      },
      {
        "id": "s12q7",
        "type": "single",
        "prompt": "Hogyan ütemezzük a foszfor-, kálium- és nitrogén-műtrágyák kijuttatását az oltványiskolában?",
        "options": [
          "A nitrogént az őszi mélyszántás alá, a P-t és K-t csak nyáron lombtrágyaként",
          "A P-t és K-t telepítés előtt talaj-előkészítéskor, a N-t fej- vagy lombtrágyaként",
          "Mindhárom tápelemet kizárólag a János-napi leállás után adjuk ki",
          "A P-t, K-t és N-t egyszerre, a kitermelés előtti ősszel szórjuk ki"
        ],
        "correct": [
          1
        ],
        "explanation": "A 47. tétel szerint: P és K telepítés előtt a talaj-előkészítéskor; N fejtrágyaként vagy lombtrágyaként (János-napi leállásig; túladagolási tünetek általában N miatt lépnek fel)."
      },
      {
        "id": "s12q8",
        "type": "single",
        "prompt": "Mekkora hajtásmagasságnál kezdik meg a hajtásdugványok lombtrágyázását a szaporítóberendezésben?",
        "options": [
          "8–10 cm-es hajtásmagasságnál",
          "2–3 cm-es hajtásmagasságnál",
          "25–30 cm-es hajtásmagasságnál",
          "40–50 cm-es hajtásmagasságnál"
        ],
        "correct": [
          0
        ],
        "explanation": "A 3. óra és a 18. tétel szerint a hajtásdugványok lombtrágyázása 8–10 cm-es hajtásmagasságnál történik."
      },
      {
        "id": "s12q9",
        "type": "single",
        "prompt": "Milyen tápelem-ellátással javítható a dugvány-anyanövények gyökeresedési hajlama (magas CH/N arány)?",
        "options": [
          "Erős őszi nitrogén-fejtrágyázással",
          "Nátrium-kloridos lombtrágyázással",
          "Kálium- és foszforellátás fokozásával",
          "A tápanyag-utánpótlás teljes elhagyásával"
        ],
        "correct": [
          2
        ],
        "explanation": "A 20. tétel alapján a túlzott N csökkenti a gyökérkezdemények kialakulását; a megoldás a K–P ellátás fokozása és a sűrű ültetés (valamint Zn és B megfelelő szintje)."
      },
      {
        "id": "s12q10",
        "type": "single",
        "prompt": "Mekkora a szabadföldi magiskola soros, illetve ikersoros vetésének ajánlott sortávolsága?",
        "options": [
          "Soros: min. 30–40 cm; ikersoros: 40–60 cm + 15–20 cm",
          "Soros: 10–15 cm; ikersoros: 20 + 5 cm",
          "Soros: 90 cm; ikersoros: 140–150 cm + 40–50 cm",
          "Soros: 160 cm; ikersoros: 200 + 80 cm"
        ],
        "correct": [
          0
        ],
        "explanation": "A 15. tétel szerint a magiskolában a soros vetés min. 30–40 cm sortávú, az ikersoros pedig 40–60 cm (gépi) + 15–20 cm (kézi). Ágyásos szórva vetésnél 120 cm az ágyásszélesség."
      },
      {
        "id": "s12q11",
        "type": "single",
        "prompt": "Mekkora térállásban dugványozzák a hajtásdugványokat a szaporítóberendezésben?",
        "options": [
          "50 cm × 90 cm",
          "20–25 cm × 30–40 cm",
          "5–8 cm × 8–10 cm",
          "15 cm × 160 cm"
        ],
        "correct": [
          2
        ],
        "explanation": "A 3. óra és 18. tétel szerint a hajtásdugványozás sűrű térállása 5–8 cm × 8–10 cm."
      },
      {
        "id": "s12q12",
        "type": "single",
        "prompt": "Mekkora a hazai oltványiskolákban elterjedt sortávolság és a koronás oltvány optimális tőtávolsága?",
        "options": [
          "30–40 cm sortáv, 5–8 cm tőtáv",
          "250 cm sortáv, 100 cm tőtáv",
          "50 cm sortáv, 60–80 cm tőtáv",
          "90 cm sortáv, 20–35 cm tőtáv"
        ],
        "correct": [
          3
        ],
        "explanation": "A 40. tétel szerint hazánkban a 90 cm-es sortáv terjedt el, koronás oltványnál 20–35 cm tőtávolsággal (szélesebb gépi művelésnél az 1. óra 1,6 m sortávot és 10–15 cm tőtávot is említ)."
      },
      {
        "id": "s12q13",
        "type": "multi",
        "prompt": "Mely gyümölcsfajok fejlődnek JÓL az ikersoros (1,4–1,5 m + 0,4–0,5 m) oltványiskolai elrendezésben?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Cseresznye",
          "Meggy",
          "Szilva",
          "Kajszi",
          "Dió"
        ],
        "correct": [
          0,
          1
        ],
        "explanation": "A 40. tétel kifejezetten kiemeli: az ikersoros (1,4–1,5 + 0,4–0,5 m) elrendezésben a cseresznye és a meggy jól fejlődik, míg a szilva és a kajszi kevésbé jó."
      },
      {
        "id": "s12q14",
        "type": "single",
        "prompt": "Mekkora tőtávolságra telepítik a téli kézben oltott oltványokat suhángneveléshez, illetve kétéves koronás oltványhoz?",
        "options": [
          "Suháng: 5 cm; kétéves koronás: 10 cm",
          "Suháng: 15 cm; kétéves koronás: 20–25 cm",
          "Suháng: 40 cm; kétéves koronás: 60 cm",
          "Suháng: 35 cm; kétéves koronás: 15 cm"
        ],
        "correct": [
          1
        ],
        "explanation": "A 44. tétel alapján téli kézben oltásnál kora tavaszi kézi telepítéskor az egyéves suháng tőtávolsága 15 cm, a kétéves koronás oltványé 20–25 cm."
      },
      {
        "id": "s12q15",
        "type": "single",
        "prompt": "Melyik öntözési eljárás a legelterjedtebb a szabadföldi oltványiskolában, illetve az edényes (konténeres) telepen?",
        "options": [
          "Oltványiskola: csepegtető; konténertelep: árasztó öntözés",
          "Oltványiskola: esőztető; konténertelep: csepegtető",
          "Oltványiskola: ködképzés; konténertelep: esőztető öntözés",
          "Mindkét helyen kizárólag barázdás öntözést alkalmaznak"
        ],
        "correct": [
          1
        ],
        "explanation": "A 47. tétel szerint a faiskolában (oltványiskolában) általában esőztető öntözést alkalmaznak, míg a konténertelepen (1. óra, 48. tétel) többnyire csepegtető öntözés (vagy betonágyásos felszívatás) működik, a kifolyt víz visszagyűjtésével."
      },
      {
        "id": "s12q16",
        "type": "single",
        "prompt": "Mekkora vízmennyiséget juttatnak ki az oltványiskola 0. évi őszi tározó öntözésekor?",
        "options": [
          "10–20 mm",
          "30–40 mm",
          "80–100 mm",
          "200–250 mm"
        ],
        "correct": [
          2
        ],
        "explanation": "A 40. tétel szerint a 0. év őszi mélyszántása után 80–100 mm tározó öntözést alkalmaznak."
      },
      {
        "id": "s12q17",
        "type": "single",
        "prompt": "Mi a fő célja a 'beiszapoló öntözésnek' és a 'szemzés előtti öntözésnek' az oltványiskolában?",
        "options": [
          "Beiszapolás: gyomirtás; szemzés előtti: növekedés leállítása",
          "Mindkettő kizárólag a foszfor-műtrágya bemosására szolgál",
          "Beiszapolás: fagyvédelem; szemzés előtti: lombhullás siettetése",
          "Beiszapolás: eredés javítása; szemzés előtti: héj felválása"
        ],
        "correct": [
          3
        ],
        "explanation": "A telepítés utáni beiszapolás a gyökerek körüli föld tömörítésével javítja az eredést; a szemzés előtti öntözés meghosszabbítja a héj felválásának időszakát."
      },
      {
        "id": "s12q18",
        "type": "multi",
        "prompt": "Mely állítások igazak a hajtásdugványozás párásítására és öntözésére?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Gyökeresedés előtt ritkán, hosszú ideig célszerű permetezni",
          "Gyökeresedésig nagy vízadaggal hűtik le a gyökérzónát",
          "Gyökeresedésig 80–90% körüli páratartalmat biztosítanak ködpermetezéssel",
          "Gyökeresedés után ritkán, hosszú ideig permeteznek/öntöznek"
        ],
        "correct": [
          2,
          3
        ],
        "explanation": "Hajtásdugványoknál gyökeresedésig 80–90% páratartalom (gyakori, rövid ködpermetezés a levélhűtéshez, a közeg lehűtése nélkül), gyökeresedés után pedig ritkán, hosszú ideig."
      },
      {
        "id": "s12q19",
        "type": "single",
        "prompt": "Milyen talajhőmérsékletnél telepítik tavasszal az alanycsemetéket az oltványiskolába (1. óra), illetve dugaszolják a fás dugványokat (3. óra)?",
        "options": [
          "Oltványiskola: 12–14 °C; fás dugvány: 10–12 °C",
          "Oltványiskola: 2–4 °C; fás dugvány: 0–2 °C",
          "Oltványiskola: 22–25 °C; fás dugvány: 20–22 °C",
          "Oltványiskola: 5–6 °C; fás dugvány: 18–20 °C"
        ],
        "correct": [
          0
        ],
        "explanation": "Az 1. óra szerint az alanycsemetéket áprilisban, tartósan 12–14 °C-os talajhőmérsékletnél telepítik (a 43. tétel levegőhőmérsékletre min. 2 °C-ot ír); fás dugványt 10–12 °C-os talajba dugványoznak."
      },
      {
        "id": "s12q20",
        "type": "single",
        "prompt": "Melyik szaporításmódnál juttatják ki a szervestrágyát a sorközökbe a bakhátak lebontása előtt?",
        "diagram": "feltolteses_bujtas",
        "options": [
          "Hajtásdugványozás",
          "Közönséges bujtás",
          "Feltöltéses bujtás",
          "Téli kézben oltás"
        ],
        "correct": [
          2
        ],
        "explanation": "Feltöltéses bujtásnál (amelyet az ábra is mutat) a szervestrágyát a sorközökbe a bakhátak lebontása előtt juttatják ki."
      }
    ]
  },
  {
    "id": "set-13",
    "number": 13,
    "badge": "13. feladatsor",
    "title": "Komplex záróvizsga-szimuláció (Vegyes)",
    "subtitle": "Minden tananyagegységet átfogó, vizsgaszintű 20 kérdéses nagyteszt az összes feladattípussal",
    "sources": [
      "1–3. óra",
      "Tételek 1–51",
      "alanytáblázat.xlsx"
    ],
    "questions": [
      {
        "id": "s13q1",
        "type": "single",
        "prompt": "Melyik állítás IGAZ a vegetatív szaporításra a generatív szaporítással szemben?",
        "options": [
          "A szülő ontogéniája folytatódik, az utódok klónt alkotnak",
          "Meiózissal jön létre, az utódok populációt alkotnak",
          "A klón elaszticitása nagyobb a környezeti stresszel szemben",
          "Mindig kizárja a vírusok átvitelét az utódnövénybe"
        ],
        "correct": [
          0
        ],
        "explanation": "Vegetatív szaporításnál a szülő ontogéniája folytatódik és azonos genomú klón jön létre; hátránya viszont a kisebb elaszticitás és a vírusátvitel veszélye."
      },
      {
        "id": "s13q2",
        "type": "multi",
        "prompt": "Mely állítások igazak a vírusmentes gyümölcs-szaporítóanyag hazai rendszerére?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Almatermésűeknél 100 m, csonthéjasoknál 200 m az izoláció",
          "A faiskolák a Bázis törzsültetvényből vásárolják a szaporítóanyagot",
          "A kék címke NÉBIH által bevizsgált, vírusmentes árut tanúsít",
          "Áru-oltványokról korlátlan számú szaporulati fok szedhető tovább"
        ],
        "correct": [
          1,
          2
        ],
        "explanation": "A faiskolák a Bázis ültetvényből vásárolnak (nem a Prebázisból), és a kék címke igazolja a bevizsgált vírusmentességet. Izoláció: 500 m / 1000 m; a szaporulati fok korlátozott."
      },
      {
        "id": "s13q3",
        "type": "order",
        "prompt": "Állítsa időrendi sorrendbe egy magonc-alanyból nyári alvószemzéssel nevelt kétéves koronás oltvány útját (fent a legkorábbi):",
        "options": [
          [
            "Mag rétegezése és magiskola",
            "Szemre metszés és suhángnevelés",
            "Alanytelepítés és alvószemzés",
            "Koronába metszés"
          ],
          [
            "Mag rétegezése és magiskola",
            "Alanytelepítés és alvószemzés",
            "Szemre metszés és suhángnevelés",
            "Koronába metszés"
          ],
          [
            "Alanytelepítés és alvószemzés",
            "Mag rétegezése és magiskola",
            "Koronába metszés",
            "Szemre metszés"
          ]
        ],
        "correct": [
          1
        ],
        "explanation": "Sorrend: 1. Rétegezés és magiskola → 2. Alanycsemete telepítése és nyári alvószemzés → 3. Következő tavaszi szemre metszés, vadalás, suhángnevelés → 4. Következő tavaszi koronába metszés."
      },
      {
        "id": "s13q4",
        "type": "single",
        "prompt": "Melyik magnyugalmi típusnál szükséges a kemény, vízzáró maghéj szkarifikálása vagy maratása?",
        "options": [
          "Morfológiai magnyugalom",
          "Fizikai magnyugalom",
          "Fiziológiai mélynyugalom",
          "Inhibitoros nyugalom"
        ],
        "correct": [
          1
        ],
        "explanation": "A vízzáró maghéj okozta fizikai magnyugalom szkarifikálással, koptatással, maratással, forrázással oldható fel."
      },
      {
        "id": "s13q5",
        "type": "single",
        "prompt": "Melyik eljárás kötelező fémzárolt vetőmag kereskedelmi forgalomba hozatalánál az életképesség vizsgálatára?",
        "options": [
          "Úsztatási próba",
          "Shirofugen-teszt",
          "ELISA-teszt",
          "TTC-teszt"
        ],
        "correct": [
          3
        ],
        "explanation": "A TTC-teszt biokémiai életképességi vizsgálat (élő szövetek vörös elszíneződése), amely fémzárolt vetőmag forgalomba hozatalánál elvégzendő."
      },
      {
        "id": "s13q6",
        "type": "single",
        "prompt": "Melyik jelenséget nevezzük topofízisnek?",
        "options": [
          "Az egyedfejlődés során fellépő időbeli fázisváltozást",
          "A talajuntság miatti gyenge hajtásnövekedést",
          "A növényen elfoglalt helytől függő eltérést",
          "A lokalizált oltási inkompatibilitás megjelenését"
        ],
        "correct": [
          2
        ],
        "explanation": "Topofízis = helybeli eltérés (pl. fenyők csúcs- vs. oldalhajtása); ciklofízis = időbeli, kor szerinti változás."
      },
      {
        "id": "s13q7",
        "type": "single",
        "prompt": "Melyik IVS-koncentrációt használják könnyen, illetve nehezen gyökeresedő fajoknál?",
        "options": [
          "0,2% könnyen, 0,4% nehezen gyökeresedő fajoknál",
          "0,01% könnyen, 0,05% nehezen gyökeresedő fajoknál",
          "1,0% könnyen, 2,0% nehezen gyökeresedő fajoknál",
          "0,4% könnyen, 0,2% nehezen gyökeresedő fajoknál"
        ],
        "correct": [
          0
        ],
        "explanation": "Könnyen gyökeresedő fajoknál 0,2%-os, nehezen gyökeresedő fajoknál 0,4%-os IVS-t használnak (fenyőknél gyakran NES-t)."
      },
      {
        "id": "s13q8",
        "type": "single",
        "prompt": "Hogyan változik a hajtásdugványok permetezése a gyökeresedés megtörténte után?",
        "options": [
          "Gyakran, rövid ideig permeteznek a közeg lehűtése érdekében",
          "Áttérnek 100%-os páratartalmú folyamatos ködképzésre",
          "A gyökeresedés után teljesen megszüntetik a vízellátást",
          "Ritkán, hosszú ideig permeteznek a gyökérzóna öntözésére"
        ],
        "correct": [
          3
        ],
        "explanation": "Gyökeresedésig gyakran, rövid ideig (párásítás, levélhűtés); gyökeresedés után ritkán, hosszú ideig permeteznek/öntöznek."
      },
      {
        "id": "s13q9",
        "type": "multi",
        "prompt": "Mely állítások igazak az oltás összeforrásának folyamatára?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "A sebzáró kallusz 3–5 napon belül megindul",
          "A teljes anyagcsere-kapcsolat az edénynyalábok differenciálódásával áll be",
          "A gibberellin mindig erősen serkenti a kalluszképződést",
          "A téli kézben oltásnál a levegő kizárása gyorsítja az összeforrást"
        ],
        "correct": [
          0,
          1
        ],
        "explanation": "3–5 napon belül kalluszképződés indul, a teljes kapcsolat pedig az edénynyalábok differenciálódásával alakul ki. A gibberellin gátló lehet, az oxigén pedig szükséges."
      },
      {
        "id": "s13q10",
        "type": "single",
        "prompt": "Hogyan hidalható át a körte és a birs közötti lokalizált oltási inkompatibilitás?",
        "options": [
          "Nem hidalható át semmilyen eljárással",
          "Kompatibilis fajtával történő közbeoltással",
          "Magasabb tavaszi nitrogénadaggal",
          "65–75 °C-os viaszba mártással"
        ],
        "correct": [
          1
        ],
        "explanation": "A lokalizált inkompatibilitás (pl. körte–birs) kompatibilis közbeoltással megszüntethető, ellentétben a transzlokált inkompatibilitással."
      },
      {
        "id": "s13q11",
        "type": "single",
        "prompt": "Melyik alany–tulajdonság párosítás HELYES az alanytáblázat alapján?",
        "options": [
          "MM.111 – törpe almaalany, tűzelhalásra fogékony",
          "Pterocarya fraxinifolia – kiválóan kompatibilis dióalany",
          "Brokmal (OH × F 333) – Erwinia-rezisztens körte klónalany",
          "GiSelA 5 – erős növekedésű szilva magoncalany"
        ],
        "correct": [
          2
        ],
        "explanation": "A Brokmal (OH×F 333) középerős, Erwinia-rezisztens USA körte klónalany. (MM.111 középerős és nem fogékony; Pterocarya inkompatibilis; GiSelA 5 féltörpe–törpe meggy/cseresznye.)"
      },
      {
        "id": "s13q12",
        "type": "multi",
        "prompt": "Mely alanyok adnak TÖRPE vagy FÉLTÖRPE növekedést az alanytáblázat szerint?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "Myrobalan B és GF 677",
          "Vadkajszi és Juglans regia",
          "M.9 és M.26",
          "Pyrodwarf és Fox 11",
          "Pixy és BA 29"
        ],
        "correct": [
          2,
          3,
          4
        ],
        "explanation": "M.9 (törpe), M.26 (féltörpe), Pyrodwarf (törpe), Fox 11 (féltörpe), Pixy (törpe), BA 29 (féltörpe). A Myrobalan B és GF 677 igen erős, a Vadkajszi és J. regia erős."
      },
      {
        "id": "s13q13",
        "type": "single",
        "prompt": "Melyik a kakukktojás az őszibarack alanyai között?",
        "options": [
          "BA 29",
          "Cadaman",
          "GF 677",
          "PE-DA",
          "Rubira"
        ],
        "correct": [
          0
        ],
        "explanation": "A Cadaman, GF 677, PE-DA és Rubira őszibarack-alanyok, míg a BA 29 féltörpe birs klónalany."
      },
      {
        "id": "s13q14",
        "type": "single",
        "prompt": "Melyik állítás NEM igaz a nyári alvószemzés és a téli kézben oltás összehasonlítására?",
        "options": [
          "Téli kézben oltáshoz 9–12 mm-es, vastagabb alanycsemete kell",
          "Téli kézben oltással 1 év alatt suhángot kapunk (dió kivételével)",
          "Téli kézben oltás után a szőlőt és a diót azonnal hajtatják",
          "Alvószemzésnél a szem még a szemzés őszén 1 méteres hajtást hoz"
        ],
        "correct": [
          3
        ],
        "explanation": "Az alvószemzés lényege, hogy a nemes szem a szemzés évében nem hajt ki, csak a 2. év tavaszán, szemre metszés után."
      },
      {
        "id": "s13q15",
        "type": "single",
        "prompt": "Hány darabos kötegekben és mennyi időn belül kell vermelőbe vinni a kitermelt oltványokat?",
        "options": [
          "Suháng 50-esével, koronás 25-ösével, 6 órán belül",
          "Suháng 10-esével, koronás 5-ösével, 1 órán belül",
          "Suháng 5-ösével, koronás 10-esével, 12 órán belül",
          "Mindkettőt 20-asával, 24 órán belül"
        ],
        "correct": [
          1
        ],
        "explanation": "A suhángokat 10-esével, a koronás oltványokat 5-ösével kötegelik két helyen megkötve, és 1 órán belül vermelőbe kell vinni kiszáradás ellen."
      },
      {
        "id": "s13q16",
        "type": "single",
        "prompt": "Milyen talaj- és pH-igénye van az oltványiskolának, és milyen elővetemény a legalkalmasabb előtte?",
        "options": [
          "Homokos vályog, pH 6,5–7,5, elővetemény: kalászos gabona",
          "Kötött agyag, pH 5,0–5,8, elővetemény: évelő lucerna",
          "Láptalaj, pH 4,5–5,2, elővetemény: friss gyümölcsös",
          "Futóhomok, pH 8,2–8,6, elővetemény: szőlő"
        ],
        "correct": [
          0
        ],
        "explanation": "Az oltványiskola középkötött (homokos vályog), pH 6,5–7,5 talajt igényel; ideális előveteménye a kalászos gabona (utóveteménye pedig a kukorica)."
      },
      {
        "id": "s13q17",
        "type": "single",
        "prompt": "Melyik állítás igaz az UPOV szerinti fajtaoltalom lejárta utáni szabad fajtákra?",
        "options": [
          "Szabad fajtákból kizárólag narancssárga címkés C.A.C. áru állítható elő",
          "Gyümölcsfáknál a szabad fajták esetében megszűnik a vírusmentességi követelmény",
          "Certifikált anyag továbbra is csak KTÜ-ből készülhet",
          "A szabad fajták kereskedelmi nevét nem lehet ™ védjeggyel levédeni"
        ],
        "correct": [
          2
        ],
        "explanation": "A 18+3 éves szabadalmi oltalom lejárta után a fajta szabadon szaporítható licencdíj nélkül, de certifikált gyümölcs-ültetési anyag csak KTÜ-ből származó vírusmentes egyedről készülhet."
      },
      {
        "id": "s13q18",
        "type": "single",
        "prompt": "Melyik a kakukktojás a mikroszaporítás faiskolai korlátai közül?",
        "options": [
          "Az oltványnevelést nem helyettesítheti",
          "Üvegesedés ellen nyugalmi fázis szimulálása kell",
          "Sekély, instabilabb gyökérzet alakulhat ki",
          "A legolcsóbb szabadföldi tömegszaporítási eljárás"
        ],
        "correct": [
          3
        ],
        "explanation": "A mikroszaporítás éppen a legdrágább, steril laboratóriumi hátteret igénylő szaporításmód."
      },
      {
        "id": "s13q19",
        "type": "single",
        "prompt": "Melyik oltásmódot ábrázolja a technikai séma?",
        "diagram": "taskas_lapozas",
        "options": [
          "Angolnyelves párosítás",
          "Táskás lapozás",
          "T-szemzés",
          "Légbujtás"
        ],
        "correct": [
          1
        ],
        "explanation": "Az ábra a táskás lapozást mutatja, amelyet 1,5–2-szer vastagabb alany esetén alkalmaznak."
      },
      {
        "id": "s13q20",
        "type": "single",
        "prompt": "Melyik bujtásmód látható az alábbi ábrán?",
        "diagram": "vesszofektetes",
        "options": [
          "Vesszőfektetés",
          "Légbujtás",
          "Feltöltéses bujtás",
          "Közönséges bujtás"
        ],
        "correct": [
          0
        ],
        "explanation": "A rajz a vesszőfektetéses (sugaras/kínai) bujtást mutatja, ahol a vízszintesen lefektetett vessző minden nóduszán hajtás és gyökér képződik."
      }
    ]
  },
  {
    "id": "set-14",
    "number": 14,
    "badge": "14. feladatsor",
    "title": "Oltványnevelés, díszfa-oltás és alanyok (4. óra)",
    "subtitle": "Chip- vs. T-szemzés, koronakialakítási mélység, párosítás, magastörzsű díszfa-oltás, 2×/3× iskolázás és alanycsoportok",
    "sources": [
      "FAISKOLA - 4. ÓRA"
    ],
    "questions": [
      {
        "id": "s14q1",
        "type": "single",
        "prompt": "Milyen hőmérsékleten és páratartalmon tárolják télen az alanycsemetéket a 4. óra anyaga szerint?",
        "options": [
          "10 °C-on, kb. 50% páratartalmon, teljesen szárazon tartva",
          "5 °C-on, kb. 80% páratartalmon, a gyökérzetet néha megöntözve",
          "0 °C alatt, kb. 95% páratartalmon, műanyag zsákban fagyasztva",
          "12 °C-on, kb. 60% páratartalmon, tápoldatos permetezéssel"
        ],
        "correct": [
          1
        ],
        "explanation": "Az alanyok téli tárolása 5 °C-os hűtőkamrában, ~80% páratartalmon történik, miközben a szabadon lévő gyökérzetet néhány naponta megöntözik."
      },
      {
        "id": "s14q2",
        "type": "single",
        "prompt": "Miért szorul ki napjainkban a T-szemzés, és melyik szemzési mód veszi át a helyét?",
        "options": [
          "A T-szemzés túl lassú, helyét az angolnyelves párosítás vette át",
          "A T-szemzés nem kötözhető fóliával; helyét a zöldoltás vette át",
          "A T-szemzés csak fenyőknél működik; helyét a sípolás vette át",
          "A nagy melegek miatt az alany sokszor nem adja a héját; helyét a chip-szemzés vette át"
        ],
        "correct": [
          3
        ],
        "explanation": "Napjaink meleg nyarain öntözés mellett sem mindig adja az alany a héját, ezért a T-szemzés visszaszorul, helyét a chip-szemzés vette át."
      },
      {
        "id": "s14q3",
        "type": "single",
        "prompt": "Melyik műszaki részlet biztosítja a gyors és erős összeforrást chip-szemzésnél?",
        "options": [
          "A szempajzs és az alany fás részének azonos szélességű, párhuzamos élei",
          "A fás rész teljes eltávolítása a szempajzs belső oldaláról",
          "A szempajzs fejjel lefelé történő behelyezése a héj alá",
          "A kötözőfólia felülről lefelé történő szoros tekerése"
        ],
        "correct": [
          0
        ],
        "explanation": "Chip-szemzésnél a fás részek mellett fut a kambium, ezért a párhuzamos, azonos szélességű élek találkozása ad gyors összeforrást; a kötözés alulról felfelé történik (3 hét múlva vágják le)."
      },
      {
        "id": "s14q4",
        "type": "single",
        "prompt": "Mekkora egy gyakorlott szemző napi átlagos teljesítménye, és hogyan készítik elő közvetlenül a törzset?",
        "options": [
          "300–500 szemzés; a törzset oltóviasszal kenik be",
          "800–1000 szemzés; a törzset alkoholos kendővel fertőtlenítik",
          "1500–2000 szemzés; ronggyal 15–20 cm magasan letörlik a törzset",
          "3500–4000 szemzés; a törzset 40 cm-ig lehántják"
        ],
        "correct": [
          2
        ],
        "explanation": "Közvetlenül a szemzés előtt ronggyal 15–20 cm magasságban letörlik az alany törzsét; a napi átlagos teljesítmény 1500–2000 szemzés."
      },
      {
        "id": "s14q5",
        "type": "single",
        "prompt": "Mi a pontos kritériuma az egyéves koronás oltványnak a suhánggal szemben a 4. óra alapján?",
        "options": [
          "Legalább 6 db, min. 60 cm-es koronavessző 80 cm magasság felett",
          "Legalább 2 db, min. 20 cm-es oldalhajtás a törzs bármely részén",
          "Központi tengely mellett legalább 3–4 db, min. 40 cm-es koronavessző",
          "Elágazásmentes, legalább 180 cm magas egyenes főtengely"
        ],
        "correct": [
          2
        ],
        "explanation": "Egyéves koronás oltványnál a központi tengely mellett legalább 3–4 db, egyenként legalább 40 cm-es koronavessző van; ha ezek száma < 3 vagy hosszuk < 40 cm, suháng kategóriába esik."
      },
      {
        "id": "s14q6",
        "type": "single",
        "prompt": "Miért tud a nyári alvószemzés egyéves koronás oltványt is adni, míg a téli kézben oltás jellemzően csak suhángot?",
        "options": [
          "Mert téli kézben oltáskor a nemes rügyek nem képesek elágazni",
          "Mert szemzéskor az alany 2 évet tölt a talajban és erős gyökérzetet nevel",
          "Mert szemzéskor magasabb adagú nitrogént adnak augusztus után",
          "Mert a téli kézben oltványt nem szabad öntözni az első évben"
        ],
        "correct": [
          1
        ],
        "explanation": "Nyári alvószemzésnél az alany az 1. év tavaszától a 2. év őszéig (2 tenyészévig) a talajban marad, így jóval erősebb gyökérzet táplálja a kihajtó nemest."
      },
      {
        "id": "s14q7",
        "type": "order",
        "prompt": "Állítsa növekvő beavatkozási mélység szerinti sorrendbe a koronakialakítási módokat (fent a legfinomabb):",
        "options": [
          [
            "Hajtáscsúcsba csípés",
            "Csúcsi levelek visszacsípése",
            "Koronába metszés",
            "Hajtáscsúcsba metszés",
            "Törzsmegújítás"
          ],
          [
            "Törzsmegújítás",
            "Koronába metszés",
            "Hajtáscsúcsba metszés",
            "Hajtáscsúcsba csípés",
            "Csúcsi levelek visszacsípése"
          ],
          [
            "Csúcsi levelek visszacsípése",
            "Hajtáscsúcsba csípés",
            "Hajtáscsúcsba metszés",
            "Koronába metszés",
            "Törzsmegújítás"
          ]
        ],
        "correct": [
          2
        ],
        "explanation": "A beavatkozás mélysége fentről lefelé: 1. Csúcsi levelek visszacsípése → 2. Hajtáscsúcsba csípés → 3. Hajtáscsúcsba metszés (felső 10 cm) → 4. Koronába metszés → 5. Törzsmegújítás (~15 cm-re visszavágva)."
      },
      {
        "id": "s14q8",
        "type": "single",
        "prompt": "Miért kerüli a legújabb faiskolai tendencia a hajtáscsúcs eltávolítását a koronakialakításnál?",
        "options": [
          "Mert a hajtáscsúcs is felelős az időbeni termőre fordulásért",
          "Mert a hajtáscsúcs eltávolítása teljes meddőséget okoz",
          "Mert a hajtáscsúcs nélkül a törzs nem képes megvastagodni",
          "Mert a hajtáscsúcs megóvja a fát a talajuntságtól"
        ],
        "correct": [
          0
        ],
        "explanation": "Élettani kutatások igazolták, hogy a hajtáscsúcs szerepet játszik az időbeni termőre fordulásban, ezért a legújabb irányzat kerüli a drasztikus beavatkozást."
      },
      {
        "id": "s14q9",
        "type": "single",
        "prompt": "Mekkora legyen a ferde metszlap hossza párosításnál (téli kézben oltás) a vessző átmérőjéhez képest?",
        "options": [
          "Az átmérő 1,5-szerese",
          "Az átmérő 8-szorosa",
          "Az átmérő 6-szorosa",
          "Az átmérő 3-szorosa"
        ],
        "correct": [
          3
        ],
        "explanation": "Párosításnál a ferde metszlap hossza az átmérő 3-szorosa kell legyen; ennél rövidebb vágásnál nem lesz megfelelő az illeszkedés és a forradás."
      },
      {
        "id": "s14q10",
        "type": "multi",
        "prompt": "Mely két gyümölcsfaj NEM szereti a téli kézben oltást a mézgásodás miatt?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Kajszi",
          "Alma",
          "Körte",
          "Dió",
          "Őszibarack"
        ],
        "correct": [
          0,
          4
        ],
        "explanation": "A 4. óra kiemeli: a téli kézben oltás szinte minden gyümölcstermőre alkalmazható, de a kajszi és az őszibarack nem szereti az oltást, mert erősen mézgásodnak."
      },
      {
        "id": "s14q11",
        "type": "single",
        "prompt": "Melyik hónapban végzik jellemzően a magastörzsű díszfák szabadföldi oltását, és milyen állapotúak ekkor a komponensek?",
        "options": [
          "Májusban; az alany már kihajtott/leveles, az oltóvessző hűtve nyugalomban van",
          "Januárban; mind az alany, mind az oltóvessző nyugalomban van",
          "Augusztusban; mindkét komponens aktív hajtásnövekedésben van",
          "Októberben; az alany lombtalan, az oltóvessző előhajtatott"
        ],
        "correct": [
          0
        ],
        "explanation": "A szabadföldi magastörzsű díszfa-oltás ideje általában május: az alany már kihajtott, leveles, míg a nemes oltóvesszőt hűtve, nyugalomban tartják az oltás pillanatáig."
      },
      {
        "id": "s14q12",
        "type": "single",
        "prompt": "Milyen három komponensből állhat a 4. órán említett háromkomponensű 'Kanzan' díszcseresznye-oltvány?",
        "options": [
          "Gyökér: vadkörte; törzs: birs; korona: Kanzan",
          "Gyökér: mirobalán; törzs: Brompton; korona: Kanzan",
          "Gyökér: sajmeggy; törzs: vadcseresznye; korona: Kanzan",
          "Gyökér: vadcseresznye; törzs: GiSelA 5; korona: Kanzan"
        ],
        "correct": [
          2
        ],
        "explanation": "A tágtűrő gyökeret a sajmeggy, az egyenes, jól vastagodó törzset a vadcseresznye, a díszítőértéket pedig a 'Kanzan' korona adja."
      },
      {
        "id": "s14q13",
        "type": "multi",
        "prompt": "Mely állítások igazak a magastörzsű (220–250 cm) díszfa-oltás koronanevelésére?",
        "hint": "Két jó válasz lehetséges",
        "options": [
          "Csak 1 rügyet hagynak meg rajta szigorú hajtásválogatással",
          "Mindössze 1 év alatt kereskedelmi készáru lesz belőle",
          "Kizárólag T-szemzéssel készíthető el",
          "A letetejezett törzsre 2 (vastagabbnál 3) oltócsapot tesznek",
          "Nincs hajtásválogatás, mert a dús korona a cél"
        ],
        "correct": [
          3,
          4
        ],
        "explanation": "Magastörzsű díszfáknál 220–250 cm-nél letetejezve 2–3 oltócsapot helyeznek el (táskás lapozás vagy kecskeláb-ékezés), nincs hajtásválogatás a dús korona miatt; forgalomba kerüléskor min. 4–5 éves."
      },
      {
        "id": "s14q14",
        "type": "single",
        "prompt": "Hány éves egy '3× iskolázott' díszfa, és hogyan hat minden egyes átiskolázás az árára?",
        "options": [
          "6 éves; minden átiskolázás 20%-kal növeli az árát",
          "9 éves; az árát nem befolyásolja jelentősen",
          "20 éves; csak az első átiskolázás növeli az árát",
          "15 éves; minden egyes átiskolázás megduplázza az árát"
        ],
        "correct": [
          3
        ],
        "explanation": "A 4. óra szerint az 5. évtől 5 évente földlabdával kitermelve átiskolázzák a díszfákat (2× = 10 év, 3× = 15 év), hogy kompakt gyökérstruktúra legyen a földlabdában; minden átiskolázás megduplázza az árat."
      },
      {
        "id": "s14q15",
        "type": "single",
        "prompt": "Melyik almaalany-sorozat amerikai (USA) nemesítésű, vértetűvel és tűzelhalással szemben is rezisztens?",
        "options": [
          "P sorozat",
          "Geneva sorozat",
          "MM sorozat",
          "B sorozat"
        ],
        "correct": [
          1
        ],
        "explanation": "Almaalany nemesítési sorozatok: Anglia = MM (vértetű-rezisztens), Oroszország = B (hidegtűrés), Lengyelország = P (hidegtűrés), USA = Geneva (vértetű- és tűzelhalás-rezisztens)."
      },
      {
        "id": "s14q16",
        "type": "single",
        "prompt": "Körülbelül hány százalékkal törpésít a birsalany körténél, illetve a saját magára oltás diónál?",
        "options": [
          "Birs: ~25%; dió saját magára oltva: ~10–15%",
          "Birs: ~60%; dió saját magára oltva: ~50%",
          "Birs: ~5%; dió saját magára oltva: ~40%",
          "Egyik sem csökkenti a növekedési erélyt"
        ],
        "correct": [
          0
        ],
        "explanation": "A 4. óra alapján a birsalany kb. 25%-ot törpésít; a diónál pedig ha Juglans regiát saját magára oltunk, kb. 10–15%-kal csökken a növekedési erély."
      },
      {
        "id": "s14q17",
        "type": "single",
        "prompt": "Mi történik fekete dió (Juglans nigra) alanyon lévő diófával, ha a nemes (Juglans regia) vírusfertőzött lesz?",
        "options": [
          "Az alany elpusztítja a vírust és meggyógyítja a nemest",
          "Csak a levelek színeződnek el, az oltási hely ép marad",
          "A fa kétszeres terméshozamot ad a stressz hatására",
          "Az alany programozott sejthalállal leválasztja magáról a nemest"
        ],
        "correct": [
          3
        ],
        "explanation": "Hiperszenzitivitási reakció: ha a J. regia nemes vírusos lesz, a J. nigra alany programozott sejthalállal leválasztja magáról a nemest (akár 50–60 éves korban is)."
      },
      {
        "id": "s14q18",
        "type": "multi",
        "prompt": "Mely fajok tartoznak az oltási kompatibilitás szempontjából a Prunoideae család ELSŐ (cseresznye-jellegű) csoportjába?",
        "hint": "Három jó válasz lehetséges",
        "options": [
          "Cseresznye és meggy",
          "Szilva",
          "Sajmeggy",
          "Kajszi",
          "Csepleszmeggy"
        ],
        "correct": [
          0,
          2,
          4
        ],
        "explanation": "A Prunoideae családban két nagy kompatibilitási csoport van: 1. cseresznye, meggy, sajmeggy, csepleszmeggy; 2. szilva, kajszi, őszibarack, mandula."
      },
      {
        "id": "s14q19",
        "type": "single",
        "prompt": "Milyen törzsképzőt használ és milyen magasság fölé emeli a koronát a kajszinál alkalmazott Papp-féle ernyőkorona?",
        "options": [
          "Mirobalán törzs, 80 cm fölé emelve",
          "Brompton szilva törzs, 180 cm fölé emelve",
          "Vadkajszi törzs, 120 cm fölé emelve",
          "Sajmeggy törzs, 250 cm fölé emelve"
        ],
        "correct": [
          1
        ],
        "explanation": "Kisugárzásos fagyveszélyes területeken a Papp-féle ernyőkorona 180 cm fölé emeli a kajszi koronáját, Brompton szilva törzzsel."
      },
      {
        "id": "s14q20",
        "type": "single",
        "prompt": "Melyik, ma a T-szemzés helyét átvevő szemzési eljárás látható az ábrán?",
        "diagram": "chip_szemzes",
        "options": [
          "T-szemzés",
          "Héj alá oltás",
          "Chip-szemzés",
          "Angolnyelves párosítás"
        ],
        "correct": [
          2
        ],
        "explanation": "A rajz a chip-szemzést mutatja, amely több fás résszel, párhuzamos kambium-élekkel működik, és független attól, hogy az alany adja-e a héját."
      }
    ]
  }
);

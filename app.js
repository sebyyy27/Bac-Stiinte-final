/* ################################################################
   PARTEA 1 – CONȚINUT (AICI EDITEZI TEXTELE)
   ----------------------------------------------------------------
   Fiecare operă = un bloc, cu unul sau mai multe ESEURI; fiecare eseu are cardurile lui.
   Fiecare operă = un bloc. Fiecare card are câmpurile:
     titlu     – numele părții (Introducere, Tema...)
     eticheta  – nota mică din dreapta (ex.: „2 p.”)
     rezumat   – ce scrii în acea parte
     reper     – citatul sau ideea-cheie (poți lăsa "")
     dezvolta  – ce trebuie dezvoltat în eseu
   La nivel de operă există și câmpul pdf: numele fișierului (sau o listă de fișiere) pentru butonul „Deschide PDF”.
   Ca să adaugi un card: copiază un bloc { ... }, pune virgulă între ele.
   ################################################################ */

/* ============================================================
   1. „MELANCOLIE” – TUDOR ARGHEZI
   ============================================================ */
const MELANCOLIE = {
  id: "melancolie",
  titlu: "„Melancolie” – Tudor Arghezi",
  pdf: "Melancolie_Arghezi_eseu.pdf",
  truc: "<b>Arghezi · modernism</b> Truc: lac, ore, jind.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei poezii moderniste / de Tudor Arghezi",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "debut 1927",
          rezumat: "Arghezi debutează în 1927 cu „Cuvinte potrivite” și devine un reprezentant strălucit al modernismului. În lirica erotică, drama vine din prezența iubitei, nu din absență.",
          reper: "„Cuvinte potrivite”, 1927",
          dezvolta: "debutul, volumele următoare, universul poetic"
        },
        {
          titlu: "Tema și titlul",
          eticheta: "2 p. + 3 p.",
          rezumat: "Tema: iubirea și preferința pentru păstrarea iluziei. Titlul (substantiv comun) denumește tristețe amestecată cu visare și dorință de izolare.",
          reper: "melancolie = așteptare zadarnică",
          dezvolta: "tema se vede din paradoxul final; titlul se leagă de secvența a III-a"
        },
        {
          titlu: "Trăsături moderniste",
          eticheta: "2 trăsături",
          rezumat: "1) Reinterpretarea temei erotice: suferința vine din prezența iubitei (spre deosebire de „Lacul”, la Eminescu). 2) Metafore complexe, asocieri surprinzătoare.",
          reper: "„Și-aș voi să mi se pară” · „Orele și-au împletit/ Firul lor cu firul mare”",
          dezvolta: "comparația cu „Lacul” eminescian; paralela cu „Creion”"
        },
        {
          titlu: "Lirism subiectiv",
          eticheta: "compoziție",
          rezumat: "Discurs confesiv; mărci: verbe și pronume la persoana I.",
          reper: "„am luat”, „să mi se pară”",
          dezvolta: "enumeră verbele și pronumele de persoana I"
        },
        {
          titlu: "Structură: 3 secvențe",
          eticheta: "3 catrene",
          rezumat: "I: cadrul (lacul, înserarea; metafora oglindirii). II: dorința crește în absență; orele = timp profan, „firul mare” = eternitate. III: iubita apare, dorința devine regret („jind”).",
          reper: "„Își petrece steaua acul” · „simt un jind”",
          dezvolta: "3 imagini: lacul, orele, jindul; legătura cu Eminescu"
        },
        {
          titlu: "Prozodie și concluzie",
          eticheta: "final",
          rezumat: "Rimă încrucișată, ritm trohaic, 8 silabe. Bărbatul vrea să păstreze imaginea ideală a femeii.",
          reper: "„Logodnică de-a pururi, soție niciodată” („Cântare”)",
          dezvolta: "muzicalitatea: rime masculine și feminine = oscilare; citatul din „Cântare”"
        }
      ]
    }
  ]
};

/* ============================================================
   2. „EU NU STRIVESC COROLA DE MINUNI A LUMII” – LUCIAN BLAGA
   ============================================================ */
const BLAGA_STRIVESC = {
  id: "blaga_strivesc",
  titlu: "„Eu nu strivesc corola de minuni a lumii” – Lucian Blaga",
  pdf: "Eu nu strivesc corola de minuni a lumii_eseu.pdf",
  truc: "<b>Eu nu strivesc… · modernism</b> Truc: eu – alții, lumina mea – lumina altora.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei poezii moderniste · Tema și viziunea dintr-o poezie de Lucian Blaga · Particularitățile unei poezii de Lucian Blaga",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1919",
          rezumat: "Volumul de debut „Poemele luminii” (1919), cu vers liber și metafore complexe. Blaga e și filosof („Trilogia cunoașterii”).",
          reper: "„Poemele luminii”",
          dezvolta: "volumele următoare, „Trilogia cunoașterii”"
        },
        {
          titlu: "Trăsături moderniste",
          eticheta: "6 p.",
          rezumat: "Modernism (Lovinescu, sincronizarea cu Europa). Trăsături: vers liber și ingambament; intelectualizarea poeziei (cunoaștere poetică vs. rațională); ambiguitate; metafore complexe; strofă neregulată.",
          reper: "„Eu nu strivesc corola de minuni a lumii/ și nu ucid/ cu mintea tainele”",
          dezvolta: "definește versul liber, ingambamentul, intelectualizarea, cu citat"
        },
        {
          titlu: "Tema",
          eticheta: "2 p.",
          rezumat: "Atitudinea poetică în fața tainelor universului; artă poetică, alături de „Testament” și „Joc secund”.",
          reper: "arta poetică (program literar)",
          dezvolta: "poezia ca program literar, alături de „Testament” și „Joc secund”"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Metaforă complexă într-un enunț. „Eu” în față = atitudine subiectivă. „corola de minuni” = perfecțiune, absolut, sacru; „nu strivesc” = refuzul de a anula misterul.",
          reper: "„corola de minuni a lumii”",
          dezvolta: "explică fiecare element al metaforei din titlu"
        },
        {
          titlu: "Structură: 3 secvențe",
          eticheta: "idei poetice",
          rezumat: "I: refuzul de a anula misterul; enumerația („flori” = viață, „ochi” = cunoaștere, „buze” = iubire, rostire, „morminte” = moarte). II: antiteza eu–alții, „lumina mea” (cunoaștere luciferică) vs. „lumina altora” (paradisiacă); „sporesc”–„sugrumă”; comparația cu luna. III: concluzia, cu „căci”.",
          reper: "„căci eu iubesc/ și flori, și ochi, și buze, și morminte”",
          dezvolta: "cunoașterea luciferică vs. paradisiacă; antiteza gramatical, lexical, morfologic"
        },
        {
          titlu: "Lirism subiectiv",
          eticheta: "încheiere",
          rezumat: "Mărci: persoana I („nu strivesc”, „iubesc”, „lumina mea”). „Calea mea” = destinul poetic. Câmp lexical al misterului: „taină”, „vrajă”, „mister”.",
          reper: "„calea mea”",
          dezvolta: "câmpul lexical al misterului"
        }
      ]
    }
  ]
};

/* ============================================================
   3. „LUMINA” – LUCIAN BLAGA
   ============================================================ */
const LUMINA = {
  id: "lumina",
  titlu: "„Lumina” – Lucian Blaga",
   pdf: "lumina.pdf",
  truc: "<b>Blaga · modernism</b> Truc: lumina = iubirea + lumina primordială. Structură circulară.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei poezii moderniste / de Lucian Blaga („Lumina”)",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1919",
          rezumat: "„Poemele luminii” (1919), imediat după Primul Război Mondial, aduce noutatea formulei: vers liber și metafore complexe. În viziunea lui Blaga, universul sensibil e manifestarea unei existențe sacre, mai ales în lumină.",
          reper: "„Poemele luminii”",
          dezvolta: "volumele următoare"
        },
        {
          titlu: "Trăsături moderniste",
          eticheta: "6 p.",
          rezumat: "Modernismul (Lovinescu). Vers liber și ingambament; majusculă doar la început de enunț. Ambiguitate și incertitudine: „oare”, „cine știe?”, „poate”, interogații care pun sub semnul întrebării percepțiile.",
          reper: "„Lumina ce-o simt/ năvălindu-mi în piept când te văd”",
          dezvolta: "două trăsături cu citat"
        },
        {
          titlu: "Tema",
          eticheta: "2 p.",
          rezumat: "Iubirea ca sentiment divin și proiecție cosmică. Cheie de interpretare: poemele din volum au fost inițial declarații de dragoste către viitoarea soție.",
          reper: "iubirea = sentiment divin",
          dezvolta: "relația dintre poezie și biografie"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Titlu sintetic: „lumina” e în concordanță cu „Poemele luminii”. Metafora luminii are dublă semnificație: lumina primordială și sentimentul iubirii.",
          reper: "dublă semnificație",
          dezvolta: "metafora luminii"
        },
        {
          titlu: "Secvența I (strofele 1 și 5)",
          eticheta: "idei poetice",
          rezumat: "Monolog liric adresat iubitei, construcție circulară. Prima strofă e o amplă interogație; „lumina” apare de trei ori, în poziții simetrice. Lumina = bucuria îndrăgostitului și lumina primordială, „creată în ziua dintâi”.",
          reper: "„lumina/ creată în ziua dintâi”",
          dezvolta: "ambiguitatea metaforei"
        },
        {
          titlu: "Secvența a II-a (strofele 2–3)",
          eticheta: "idei poetice",
          rezumat: "Tablou cosmogonic, de inspirație biblică și indiană. Antiteza întuneric–lumină; porunca „Să fie lumină!”; Cuvântul divin = „Nepătrunsul”. Starea anterioară e statică; lumina aduce dinamism. Enumerația din final: sentimentele care dau culoare lumii.",
          reper: "„Nimicul zăcea-n agonie”",
          dezvolta: "antiteza și enumerația"
        },
        {
          titlu: "Secvența a III-a (strofa a 4-a)",
          eticheta: "idei poetice",
          rezumat: "Interogație retorică de două versuri, legătură între monolog și tabloul cosmogonic. Ambiguă: lumina nu a pierit, dar nu mai e percepută la fel, sau umanitatea a pierdut contactul cu Demiurgul.",
          reper: "„Dar unde-a pierit orbitoarea/ lumină de-atunci – cine știe?”",
          dezvolta: "cele două interpretări"
        },
        {
          titlu: "Final și încheiere",
          eticheta: "final",
          rezumat: "Secvența finală închide simetric: dragostea e un „ultim strop” din lumina primordială. Vocativul „minunato” o așază pe iubită într-un plan sacru; erosul păstrează ecouri ale realității sacre (cf. Dante).",
          reper: "„ultimul strop/ din lumina creată în ziua dintâi”",
          dezvolta: "echivalența lumină – iubire"
        }
      ]
    }
  ]
};

/* ============================================================
   4. „PLUMB” – GEORGE BACOVIA
   ============================================================ */
const PLUMB = {
  id: "plumb",
  titlu: "„Plumb” – George Bacovia",
  pdf: "Plumb_eseu (1).pdf",
  truc: "<b>Bacovia · simbolism</b> Truc: cavou, iubire moartă, aripi de plumb.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei poezii simboliste · Elemente de structură și de compoziție · Tema și viziunea despre lume (George Bacovia)",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "simbolism",
          rezumat: "Simbolismul exprimă stări nelămurite prin simboluri și sugestie. Bacovia: singurătate sumbră, spațiu închis, lume fără transcendență. Volumul „Plumb” (1916).",
          reper: "„Plumb”, 1916",
          dezvolta: "definește simbolismul și universul bacovian"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Titlu sintetic: simbolul „plumb” = angoasă, atmosferă sufocantă, monotonie, închiderea spațiului existențial.",
          reper: "plumb = angoasă, monotonie",
          dezvolta: "simbolul din titlu; poezia deschide volumul"
        },
        {
          titlu: "Trăsături simboliste",
          eticheta: "6 p.",
          rezumat: "Încadrare + 2 trăsături: cultivarea simbolului (repetarea lui „plumb”) și sugestia/ambiguitatea (versul poate însemna moartea iubitei sau a iubirii). Alte trăsături: tema singurătății, cromatica, repetiția.",
          reper: "„Dormea întors amorul meu de plumb”",
          dezvolta: "explică sugestia: două sensuri posibile"
        },
        {
          titlu: "Tema și lirismul",
          eticheta: "2 p.",
          rezumat: "Condiția umană: singurătatea într-o lume ostilă; lumea exterioară proiectează universul interior. Lirism subiectiv: „stam”, „am început”, „amorul meu”.",
          reper: "„stam”, „să strig”",
          dezvolta: "lumea exterioară proiectează lumea interioară"
        },
        {
          titlu: "Structură: 2 secvențe",
          eticheta: "2 catrene",
          rezumat: "I: spațiu închis, cavou: „sicriele de plumb”, „funerar vestmânt”, „coroanele de plumb” (scârțâitul = lipsă de armonie). II: moartea afectivității (Eros și Thanatos); comunicarea e imposibilă; final: căderea, „aripile de plumb”.",
          reper: "„Și-i atârnau aripile de plumb.”",
          dezvolta: "verbul „a dormi” în ambele secvențe; cavoul"
        },
        {
          titlu: "Elemente de compoziție",
          eticheta: "3 p. + 3 p.",
          rezumat: "Repetiția epitetului „de plumb”; imperfectul (neîmplinire); punctele de suspensie; paralelismul sintactic al strofelor; rima îmbrățișată și rimele închise.",
          reper: "arta poetică, opusă romantismului",
          dezvolta: "fiecare figură de stil, cu efectul ei"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Angoasă și spleen într-o lume în care evadarea e imposibilă; prin sugestie și ambiguitate, Bacovia deschide drumul liricii moderne.",
          reper: "sugestie + ambiguitate",
          dezvolta: "relația cu arta poetică și opoziția față de lirica romantică"
        }
      ]
    }
  ]
};

/* ============================================================
   5. „RIGA CRYPTO ȘI LAPONA ENIGEL” – ION BARBU
   ============================================================ */
const RIGA_CRYPTO = {
  id: "riga_crypto",
  titlu: "„Riga Crypto și lapona Enigel” – Ion Barbu",
  pdf: "Riga Crypto și lapona Enigel_eseu.pdf",
  truc: "<b>Barbu · modernism</b> Truc: Crypto jos, Enigel sus, soarele-înțelept.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei poezii moderniste / de Ion Barbu",
      carduri: [
        {
          titlu: "Introducere și tema",
          eticheta: "1930",
          rezumat: "Barbu: poezia „prelungire a geometriei”, lirism pur, obiectiv. „Joc secund” (1930), etapa baladic-orientală. „Luceafăr întors”: drama cunoașterii pe fundal de poveste de iubire între ființe incompatibile.",
          reper: "„Joc secund”, 1930",
          dezvolta: "etapa baladic-orientală; critica îl numește „Luceafăr întors”"
        },
        {
          titlu: "Trăsături moderniste",
          eticheta: "2 trăsături",
          rezumat: "Poezia de cunoaștere (Crypto = dionisiac, Enigel = apolinic) și limbajul inovator: Crypto = criptogame + ascuns; Enigel (suedeză) = înger.",
          reper: "„Crai Crypto, inimă ascunsă”",
          dezvolta: "explică termenii dionisiac și apolinic"
        },
        {
          titlu: "Titlul și lirismul obiectiv",
          eticheta: "compoziție",
          rezumat: "Titlu din numele protagoniștilor, ca „Romeo și Julieta”; personaje antagonice. Lirism obiectiv: idei exprimate indirect, prin personaje simbolice.",
          reper: "senzorial vs. absolut",
          dezvolta: "relația de opoziție dintre membrii cuplului"
        },
        {
          titlu: "Structură: ramă și portrete",
          eticheta: "antiteze",
          rezumat: "Prolog (strofele 1–4): menestrelul și „nuntașul fruntaș” = povestire în ramă. Crypto: static, la umbră, telurică. Enigel: dinamică, drum nord–sud spre „Soarele-înțelept”; întâlnire în vis; refuz; Crypto, transformat de soare într-o ciupercă otrăvitoare, se însoțește cu măselarița.",
          reper: "„măsălarița-mireasă”",
          dezvolta: "portretele prin antiteză și drumul inițiatic"
        },
        {
          titlu: "Comparație și prozodie",
          eticheta: "final",
          rezumat: "„Luceafărul”: personaje din lumi diferite; se însoțesc cei de aceeași esență; la Barbu femeia e ființa superioară. Prozodie clasică, 4–8 silabe, rime interioare.",
          reper: "Cătălina–Cătălin / Crypto–măselarița",
          dezvolta: "inversarea rolurilor față de Eminescu"
        }
      ]
    }
  ]
};

/* ============================================================
   6. „MOARA CU NOROC” – IOAN SLAVICI
   ============================================================ */
const MOARA_CU_NOROC = {
  id: "moara_cu_noroc",
  titlu: "„Moara cu noroc” – Ioan Slavici",
  pdf: "Moara cu noroc_eseu.pdf",
  truc: "<b>Slavici · nuvelă</b> Truc: han, bani, stejar. Titlu ironic = destin implacabil.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile nuvelei psihologice / realiste",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "marii clasici",
          rezumat: "Epoca marilor clasici; „Nuvelă solidă, cu subiect de roman” (G. Călinescu). „Novele din popor” (1881), 17 capitole; nuvelă psihologică, cu tendințe moralizatoare.",
          reper: "1881 · 17 capitole",
          dezvolta: "epoca marilor clasici, tendința moralizatoare"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Fals orizont de așteptare, conotație ironică (final tragic). „Noroc” = soartă: metaforă a destinului implacabil, simbolizat prin forma circulară a morii.",
          reper: "ironie + destin",
          dezvolta: "ironia și destinul implacabil"
        },
        {
          titlu: "Trăsături realiste",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Verosimilitatea; structura simetrică: incipitul cu replica bătrânei, finalul cu „Așa le-a fost data!”; detaliul semnificativ (hanul la răscruce, valea = infern, stejarul ars anticipă incendiul, corbii, cele cinci cruci); obiectivitatea relatării.",
          reper: "„Omul să fie mulțumit cu sărăcia sa…”",
          dezvolta: "leagă incipitul de final prin replica bătrânei"
        },
        {
          titlu: "Tema: setea de înavuțire",
          eticheta: "2 scene",
          rezumat: "1) Gândul la bani: Ghiță „vedea banii grămadă înaintea sa”. 2) Procesul, cu mărturia mincinoasă; apoi remușcări: „Iartă-mă, Ano!”. Apariția lui Lică declanșează criza.",
          reper: "„l-am știut toată noaptea la cârciumă”",
          dezvolta: "cele două scene, cu citat și comentariu (2 / 1 p.)"
        },
        {
          titlu: "Analiză psihologică și final",
          eticheta: "compoziție",
          rezumat: "Personaj dilematic, conflict interior, sondarea conștiinței, monolog interior. Final moralizator: incendierea hanului purifică locul; Ghiță, Ana și Lică sunt sancționați.",
          reper: "„ceva mai tare decât voința mea”",
          dezvolta: "conflictul interior ca element de compoziție"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Slavici face o sondare exemplară a psihologiei personajului, cu analiză fină a trăirilor și a conflictelor interioare. Finalul moralizator arată că numai echilibrul și cumpătarea asigură liniștea familiei.",
          reper: "echilibru și cumpătare",
          dezvolta: "reia ideea centrală a nuvelei"
        }
      ]
    },

    // ---------- ESEUL 2 ----------
    {
      titlu: "Modalități de construcție a personajului dintr-o nuvelă psihologică / realistă (Ghiță)",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "marii clasici",
          rezumat: "Epoca marilor clasici; „Nuvelă solidă, cu subiect de roman” (G. Călinescu). „Novele din popor” (1881), 17 capitole; nuvelă psihologică, cu tendințe moralizatoare.",
          reper: "1881 · 17 capitole",
          dezvolta: "epoca marilor clasici, tendința moralizatoare"
        },
        {
          titlu: "Tema: setea de înavuțire",
          eticheta: "2 scene",
          rezumat: "1) Gândul la bani: Ghiță „vedea banii grămadă înaintea sa”. 2) Procesul, cu mărturia mincinoasă; apoi remușcări: „Iartă-mă, Ano!”. Apariția lui Lică declanșează criza.",
          reper: "„l-am știut toată noaptea la cârciumă”",
          dezvolta: "cele două scene, cu citat și comentariu (2 / 1 p.)"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Fals orizont de așteptare, conotație ironică (final tragic). „Noroc” = soartă: metaforă a destinului implacabil, simbolizat prin forma circulară a morii.",
          reper: "ironie + destin",
          dezvolta: "ironia și destinul implacabil"
        },
        {
          titlu: "Repere temporale și spațiale",
          eticheta: "compoziție · 3 / 2 / 1 p.",
          rezumat: "Timp cu valoare religioasă: acțiunea durează un an, între Sf. Gheorghe și Paști. Spațiu simbolic: hanul la răscruce = caracterul dilematic al eroului; valea = coborârea în infern, degradarea morală.",
          reper: "răscruce de drumuri · valea = infern",
          dezvolta: "explică simbolul fiecărui reper"
        },
        {
          titlu: "Incipitul",
          eticheta: "element de structură",
          rezumat: "Nuvela are 17 capitole. Incipit ex abrupto: replica bătrânei care îl avertizează pe Ghiță. Conflict între generații = două concepții despre fericire: liniștea colibei (bătrâna) vs. averea (Ghiță).",
          reper: "„Omul să fie mulțumit cu sărăcia sa…”",
          dezvolta: "leagă incipitul de final"
        },
        {
          titlu: "Statutul personajului",
          eticheta: "6 / 3 / 1 p.",
          rezumat: "Ghiță: cel mai complex personaj al lui Slavici, principal, bine individualizat. Social: cizmar sărac, soț și tată iubitor, apoi cârciumar. Psihologic: dominat de patima pentru bani. Moral: se degradează treptat. Imboldul inițial e pozitiv: vrea să deschidă un atelier și să-și asigure familia.",
          reper: "personaj dilematic, în degradare morală",
          dezvolta: "statutul social, psihologic, moral"
        },
        {
          titlu: "Trăsătura: patima pentru bani",
          eticheta: "2 p. + 2 scene",
          rezumat: "Caracterizare directă: bătrâna („Ghiță e om harnic și sârguitor”; „îi râde inima când își vede sporul”). Caracterizare indirectă: își ia pistoale, câini, slugă; devine irascibil. Scena 1: gândul la bani. Scena 2: procesul, mărturia mincinoasă, apoi remușcările.",
          reper: "„vedea banii grămadă înaintea sa” · „Iartă-mă, Ano!”",
          dezvolta: "două scene cu citat și comentariu (2 / 1 p.)"
        },
        {
          titlu: "Personaj tragic",
          eticheta: "compoziție",
          rezumat: "Alege între bani și liniștea familiei și, orice ar alege, nu se poate împlini. Ca eroii tragediei antice, se opune destinului și e sancționat. Își motivează slăbiciunea printr-o forță superioară; își folosește soția pentru răzbunare; moartea e ieșirea din frământări.",
          reper: "„ceva mai tare decât voința mea”",
          dezvolta: "caracterul tragic al personajului"
        },
        {
          titlu: "Finalul",
          eticheta: "element de structură",
          rezumat: "Finalul ilustrează tendința moralizatoare. Incendierea hanului = purificarea locului. Ghiță, Ana și Lică sunt sancționați prin moarte violentă. Bătrâna: „Așa le-a fost data!”, concepție fatalistă și simetrie cu incipitul.",
          reper: "„Așa le-a fost data!”",
          dezvolta: "simetria incipit–final"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Slavici face o sondare exemplară a psihologiei personajului, cu analiză fină a trăirilor și a conflictelor interioare. Finalul moralizator arată că numai echilibrul și cumpătarea asigură liniștea familiei.",
          reper: "echilibru și cumpătare",
          dezvolta: "reia ideea centrală a nuvelei"
        }
      ]
    },

    // ---------- ESEUL 3 ----------
    {
      titlu: "Relația dintre două personaje dintr-o nuvelă psihologică (Ghiță și Ana)",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "marii clasici",
          rezumat: "Epoca marilor clasici; „Nuvelă solidă, cu subiect de roman” (G. Călinescu). „Novele din popor” (1881), 17 capitole; nuvelă psihologică, cu tendințe moralizatoare.",
          reper: "1881 · 17 capitole",
          dezvolta: "epoca marilor clasici, tendința moralizatoare"
        },
        {
          titlu: "Tema: setea de înavuțire",
          eticheta: "2 scene",
          rezumat: "1) Gândul la bani: Ghiță „vedea banii grămadă înaintea sa”. 2) Procesul, cu mărturia mincinoasă; apoi remușcări: „Iartă-mă, Ano!”. Apariția lui Lică declanșează criza.",
          reper: "„l-am știut toată noaptea la cârciumă”",
          dezvolta: "cele două scene, cu citat și comentariu (2 / 1 p.)"
        },
        {
          titlu: "Titlul",
          eticheta: "3 p.",
          rezumat: "Fals orizont de așteptare, conotație ironică (final tragic). „Noroc” = soartă: metaforă a destinului implacabil, simbolizat prin forma circulară a morii.",
          reper: "ironie + destin",
          dezvolta: "ironia și destinul implacabil"
        },
        {
          titlu: "Repere temporale și spațiale",
          eticheta: "compoziție · 3 / 2 / 1 p.",
          rezumat: "Timp cu valoare religioasă: acțiunea durează un an, între Sf. Gheorghe și Paști. Spațiu simbolic: hanul la răscruce = caracterul dilematic al eroului; valea = coborârea în infern, degradarea morală.",
          reper: "răscruce de drumuri · valea = infern",
          dezvolta: "explică simbolul fiecărui reper"
        },
        {
          titlu: "Statutul fiecărui personaj",
          eticheta: "2 × 3 / 2 / 1 p.",
          rezumat: "<b>Ghiță</b>: personaj principal și dilematic, cizmar sărac, dominat de patima pentru bani. <b>Ana</b>: personaj secundar, soția cârciumarului, crescută în tradiția devotamentului față de familie; bătrâna o socotește „prea tânără, prea așezată și oarecum prea blândă la fire”.",
          reper: "Ghiță vs. Ana",
          dezvolta: "statutul social, psihologic și moral al fiecăruia"
        },
        {
          titlu: "Relația Ghiță–Ana",
          eticheta: "2 scene",
          rezumat: "Echilibru la început; Lică declanșează criza, Ghiță se înstrăinează. Scene: dialogul din cap. IX (suspiciunile Anei) și remușcările lui Ghiță. Ana: victima lui și a lui Lică; Ghiță o ucide, orbit de gelozie. Concluzie: pledoarie pentru cumpătare și echilibru în familie.",
          reper: "„prea tânără, prea așezată… prea blândă”",
          dezvolta: "relația înainte și după apariția lui Lică; două scene"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Slavici face o sondare exemplară a psihologiei personajului, cu analiză fină a trăirilor și a conflictelor interioare. Finalul moralizator arată că numai echilibrul și cumpătarea asigură liniștea familiei.",
          reper: "echilibru și cumpătare",
          dezvolta: "reia ideea centrală a nuvelei"
        }
      ]
    }
  ]
};

/* ============================================================
   7. „ION” – LIVIU REBREANU
   ============================================================ */
const ION = {
  id: "ion",
  titlu: "„Ion” – Liviu Rebreanu",
  pdf: "Ion_eseu.pdf",
  truc: "<b>Rebreanu · roman</b> Truc: verosimil, obiectiv, drum. Titlu = exponent al țărănimii.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unui roman interbelic / realist / obiectiv",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1920",
          rezumat: "Primul mare romancier modern; „Ion” (1920), Premiul Academiei, frescă socială monumentală. Roman realist obiectiv, social, rural.",
          reper: "1920 · Premiul Academiei",
          dezvolta: "frescă socială, Premiul Academiei"
        },
        {
          titlu: "Trăsături realiste",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Verosimilitatea: realitatea doar pretext pentru o lume nouă; transfigurare, nu copiere (Manolescu: „substitut al realității”). Obiectivitatea: narator omniscient, detașat, ca „regizor universal”.",
          reper: "„îi venea să cadă în genunchi și să-l îmbrățișeze”",
          dezvolta: "verosimilitate și obiectivitate, cu exemple"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "3 p. + 2 p.",
          rezumat: "Titlu: numele protagonistului, exponent al țărănimii; volumele „Glasul pământului” și „Glasul iubirii”. Tema: problematica pământului în Transilvania; scene: munca la câmp (cap. II) și sărutarea pământului (cap. IX).",
          reper: "„Glasul pământului pătrundea năvalnic în sufletul flăcăului”",
          dezvolta: "cele două scene: câmpul și sărutarea"
        },
        {
          titlu: "Structura simetrică",
          eticheta: "incipit + final",
          rezumat: "Incipit: drumul sinuos spre Pripas = destin zbuciumat; Cișmeaua Mortului anticipează sfârșitul; crucea degradată. Final: aceeași cruce, acum „poleită de o rază întârziată”, văzută de familia Herdelea.",
          reper: "„Hristos își tremură jalnic trupul”",
          dezvolta: "drumul și crucea la început și la final"
        },
        {
          titlu: "Conflicte",
          eticheta: "compoziție",
          rezumat: "Erotico-matrimonial: Ion–George. Economico-social: Ion–Vasile Baciu („sărăntoc”). Între generații: Ion–Glanetașu, Ana–Baciu, Titu–Herdelea. Politic: românii vs. autoritățile austro-ungare.",
          reper: "„sărăntoc”",
          dezvolta: "cele patru conflicte (cel puțin două)"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "„Ion” rămâne operă de referință a prozei interbelice. Ambiția realistă a scriitorului: o lume care rămâne în sufletul cititorului ca amintire vie, confundată cu viața. Rebreanu simțea mai intens lumea ficțiunii decât realitatea.",
          reper: "scrisoarea către fiica sa",
          dezvolta: "reia ambiția realistă"
        }
      ]
    },

    // ---------- ESEUL 2 ----------
    {
      titlu: "Modalități de construcție a personajului (Ion) într-un roman interbelic / realist / obiectiv",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1920",
          rezumat: "Primul mare romancier modern; „Ion” (1920), Premiul Academiei, frescă socială monumentală. Roman realist obiectiv, social, rural.",
          reper: "1920 · Premiul Academiei",
          dezvolta: "frescă socială, Premiul Academiei"
        },
        {
          titlu: "Trăsături realiste",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Verosimilitatea: realitatea doar pretext pentru o lume nouă; transfigurare, nu copiere (Manolescu: „substitut al realității”). Obiectivitatea: narator omniscient, detașat, ca „regizor universal”.",
          reper: "„îi venea să cadă în genunchi și să-l îmbrățișeze”",
          dezvolta: "verosimilitate și obiectivitate, cu exemple"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "3 p. + 2 p.",
          rezumat: "Titlu: numele protagonistului, exponent al țărănimii; volumele „Glasul pământului” și „Glasul iubirii”. Tema: problematica pământului în Transilvania; scene: munca la câmp (cap. II) și sărutarea pământului (cap. IX).",
          reper: "„Glasul pământului pătrundea năvalnic în sufletul flăcăului”",
          dezvolta: "cele două scene: câmpul și sărutarea"
        },
        {
          titlu: "Incipitul",
          eticheta: "element de compoziție",
          rezumat: "Descrierea drumului care intră în satul Pripas: drum sinuos = destinul zbuciumat al eroului. Cișmeaua Mortului anticipează sfârșitul tragic (detaliu semnificativ). Crucea degradată creează o atmosferă sumbră și sugerează absența sentimentului religios.",
          reper: "„Hristos își tremură jalnic trupul de tinichea ruginită”",
          dezvolta: "metafora drumului și detaliul semnificativ"
        },
        {
          titlu: "Statutul personajului",
          eticheta: "6 / 3 / 1 p.",
          rezumat: "Ion: personaj principal și eponim, realist. Social: exponent al țărănimii în lupta pentru pământ. Psihologic: patima pentru pământ, care îi determină faptele și conflictele. Moral: personaj negativ, care afectează viața Anei și a Floricăi.",
          reper: "exponent al țărănimii",
          dezvolta: "statutul social, psihologic, moral"
        },
        {
          titlu: "Trăsătura principală: patima pentru pământ",
          eticheta: "2 p. + 2 scene",
          rezumat: "Caracterizare directă: la început, un portret moral favorabil: „iute și harnic”, iubește pământul, care îi e „mai drag ca o mamă”. Lipsa pământului i se pare o nedreptate. Scena 1: munca la câmp (cap. II). Scena 2: sărutarea pământului (cap. IX), prin caracterizare indirectă.",
          reper: "„Glasul pământului pătrundea năvalnic în sufletul flăcăului” · „își lipi buzele cu voluptate de pământul ud”",
          dezvolta: "două scene cu citat și comentariu (2 / 1 p.)"
        },
        {
          titlu: "Conflicte (2)",
          eticheta: "element de compoziție · 3 / 2 / 1 p.",
          rezumat: "Dorința de pământ îl face pe Ion să sacrifice dragostea pentru Florica și să o aleagă pe Ana. Conflict erotico-matrimonial: Ion–George, care o curtează pe Ana. Conflict economico-social: Ion, „sărăntocul”, și țăranul bogat Vasile Baciu, care nu vrea să-și piardă forța economică și prestigiul. Ion o seduce pe Ana și forțează căsătoria.",
          reper: "„sărăntoc”",
          dezvolta: "cele două conflicte, cu cauzele lor"
        },
        {
          titlu: "Alte trăsături; sfârșitul tragic",
          eticheta: "final",
          rezumat: "Prin caracterizare indirectă: caracter impulsiv și violent, dorință de răzbunare, viclenie, orgoliu. După ce pierde averea, i se aude glasul iubirii: se apropie de Florica, măritată cu George, care îl ucide cu sapa, deci cu unealta pământului.",
          reper: "ucis cu sapa",
          dezvolta: "simbolul sapei"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Ion e expresia instinctului de stăpânire a pământului (E. Lovinescu). Personaj monumental, om teluric, strivit de pământul pe care l-a venerat ca pe o zeitate.",
          reper: "omul teluric",
          dezvolta: "reia ideea personajului teluric"
        }
      ]
    },

    // ---------- ESEUL 3 ----------
    {
      titlu: "Relația dintre două personaje (Ion și Ana) într-un roman interbelic / realist / obiectiv",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1920",
          rezumat: "Primul mare romancier modern; „Ion” (1920), Premiul Academiei, frescă socială monumentală. Roman realist obiectiv, social, rural.",
          reper: "1920 · Premiul Academiei",
          dezvolta: "frescă socială, Premiul Academiei"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "3 p. + 2 p.",
          rezumat: "Titlu: numele protagonistului, exponent al țărănimii; volumele „Glasul pământului” și „Glasul iubirii”. Tema: problematica pământului în Transilvania; scene: munca la câmp (cap. II) și sărutarea pământului (cap. IX).",
          reper: "„Glasul pământului pătrundea năvalnic în sufletul flăcăului”",
          dezvolta: "cele două scene: câmpul și sărutarea"
        },
        {
          titlu: "Incipitul",
          eticheta: "element de compoziție",
          rezumat: "Descrierea drumului care intră în satul Pripas: drum sinuos = destinul zbuciumat al eroului. Cișmeaua Mortului anticipează sfârșitul tragic (detaliu semnificativ). Crucea degradată creează o atmosferă sumbră și sugerează absența sentimentului religios.",
          reper: "„Hristos își tremură jalnic trupul de tinichea ruginită”",
          dezvolta: "metafora drumului și detaliul semnificativ"
        },
        {
          titlu: "Statutul fiecărui personaj",
          eticheta: "2 × 3 / 2 / 1 p.",
          rezumat: "<b>Ion</b>: principal și eponim, realist, exponent al țărănimii, patima pentru pământ, negativ. <b>Ana</b>: personaj secundar, naivă, lipsită de iubirea părintească, fiica înstăritului Vasile Baciu; în societatea țărănească femeia e brațe de lucru și zestre. Antiteze: brutalitate–blândețe, egoism–devotament, interes–iubire, caracter tare–slab.",
          reper: "Ion vs. Ana",
          dezvolta: "statutul fiecărui personaj, cu antitezele"
        },
        {
          titlu: "Conflicte (2)",
          eticheta: "element de compoziție · 3 / 2 / 1 p.",
          rezumat: "Dorința de pământ îl face pe Ion să sacrifice dragostea pentru Florica și să o aleagă pe Ana. Conflict erotico-matrimonial: Ion–George, care o curtează pe Ana. Conflict economico-social: Ion, „sărăntocul”, și țăranul bogat Vasile Baciu, care nu vrea să-și piardă forța economică și prestigiul. Ion o seduce pe Ana și forțează căsătoria.",
          reper: "„sărăntoc”",
          dezvolta: "cele două conflicte, cu cauzele lor"
        },
        {
          titlu: "Relația Ion–Ana",
          eticheta: "2 scene",
          rezumat: "Ion o alege pe Ana pentru zestre, în loc de Florica. Scena de la câmp: ezitarea cedează în fața pământului. Scena nunții: Ion dansează cu Florica; Ana: „Norocul meu…”. Ana, victima mentalității, se sinucide. Ion e ucis de George, cu sapa.",
          reper: "„Parcă n-aș mai fi în stare să mă scutur de calicie…”",
          dezvolta: "cele două scene și sfârșitul tragic al Anei"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "„Ion” e și un roman al iubirii tragice, al cuplului care nu se împlinește într-o lume cu mentalitate arhaică, în care femeia nu valorează prin ea însăși. Relația nu poate fi înțeleasă fără mentalitatea lumii țărănești de la începutul secolului.",
          reper: "iubire tragică, mentalitate arhaică",
          dezvolta: "reia ideea relației"
        }
      ]
    }
  ]
};

/* ============================================================
   8. „ALEXANDRU LĂPUȘNEANUL” – COSTACHE NEGRUZZI
   ============================================================ */
const LAPUSNEANUL = {
  id: "lapusneanul",
  titlu: "„Alexandru Lăpușneanul” – Costache Negruzzi",
  pdf: "Alexandru Lăpușneanul_eseu.pdf",
  truc: "<b>Negruzzi · nuvelă istorică</b> Truc: 4 capitole, 4 mottouri. Demonic–angelic.",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Particularitățile unei nuvele istorice / romantice / pașoptiste",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1840",
          rezumat: "Prima nuvelă istorică, publicată în 1840 în „Dacia literară”, la recomandarea lui Kogălniceanu („Introducție”). Sursă: cronica lui Ureche.",
          reper: "„Dacia literară”, 1840",
          dezvolta: "„Dacia literară”, Kogălniceanu"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "2 p.",
          rezumat: "Titlu: numele personajului principal; anticipează tema istorică: a doua domnie a lui Lăpușneanul, lupta pentru putere și consecințele tiraniei.",
          reper: "tema istorică",
          dezvolta: "tema istorică prin numele domnitorului"
        },
        {
          titlu: "Trăsături romantice",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Tema istorică; personajul excepțional (cruzime extremă); antiteza demonic–angelic (Lăpușneanul–Ruxanda); motivul „fortuna labilis”: tiranul e otrăvit de soție.",
          reper: "47 de boieri decapitați",
          dezvolta: "definește fiecare trăsătură romantică"
        },
        {
          titlu: "Scene ale temei",
          eticheta: "2 scene",
          rezumat: "1) Intrarea în Moldova (cap. I): îl întâmpină patru boieri, dar el e neclintit. 2) Tăierea capetelor (cap. III): ospăț-pretext, capetele sunt așezate în piramidă; „Și cu adevărat era groază a privi această scenă sângeroasă”.",
          reper: "„Dacă voi nu mă vreți, eu vă vreu”",
          dezvolta: "cele două scene (2 / 1 p.)"
        },
        {
          titlu: "Structura: 4 mottouri",
          eticheta: "compoziție",
          rezumat: "I: „Dacă voi nu mă vreți, eu vă vreu…” (ambiție). II: „Ai să dai samă, doamnă!…” (avertisment). III: „Capul lui Moțoc vrem…” (răzbunarea mulțimii). IV: „De mă voi scula, pre mulți am să popesc și eu…” (furie, otrăvire). Capitolele apropie nuvela de textul dramatic.",
          reper: "structură simetrică",
          dezvolta: "semnificația fiecărui motto"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Nuvela marchează începutul prozei istorice în literatura română. Structura riguroasă și simetrică, trăsăturile romantice, conflictul puternic și personajul bine individualizat o fac operă de referință.",
          reper: "începutul prozei istorice",
          dezvolta: "reia cele patru elemente din concluzie"
        }
      ]
    },

    // ---------- ESEUL 2 ----------
    {
      titlu: "Modalități de construcție a personajului într-o nuvelă istorică / romantică (Lăpușneanul)",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1840",
          rezumat: "Prima nuvelă istorică, publicată în 1840 în „Dacia literară”, la recomandarea lui Kogălniceanu („Introducție”). Sursă: cronica lui Ureche.",
          reper: "„Dacia literară”, 1840",
          dezvolta: "„Dacia literară”, Kogălniceanu"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "2 p.",
          rezumat: "Titlu: numele personajului principal; anticipează tema istorică: a doua domnie a lui Lăpușneanul, lupta pentru putere și consecințele tiraniei.",
          reper: "tema istorică",
          dezvolta: "tema istorică prin numele domnitorului"
        },
        {
          titlu: "Trăsături romantice",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Tema istorică; personajul excepțional (cruzime extremă); antiteza demonic–angelic (Lăpușneanul–Ruxanda); motivul „fortuna labilis”: tiranul e otrăvit de soție.",
          reper: "47 de boieri decapitați",
          dezvolta: "definește fiecare trăsătură romantică"
        },
        {
          titlu: "Structura: 4 mottouri",
          eticheta: "compoziție",
          rezumat: "I: „Dacă voi nu mă vreți, eu vă vreu…” (ambiție). II: „Ai să dai samă, doamnă!…” (avertisment). III: „Capul lui Moțoc vrem…” (răzbunarea mulțimii). IV: „De mă voi scula, pre mulți am să popesc și eu…” (furie, otrăvire). Capitolele apropie nuvela de textul dramatic.",
          reper: "structură simetrică",
          dezvolta: "semnificația fiecărui motto"
        },
        {
          titlu: "Statutul personajului",
          eticheta: "6 / 3 / 1 p.",
          rezumat: "Principal și eponim. Social: tipul domnitorului tiran, absolutist. Romantic: personaj excepțional, în situații ieșite din comun (uciderea celor 47 de boieri). Psihologic: cruzime patologică. Moral: personaj negativ, în antiteză cu soția sa.",
          reper: "domnitorul tiran",
          dezvolta: "statutul social, psihologic, moral"
        },
        {
          titlu: "Modalități de caracterizare",
          eticheta: "compoziție · 3 / 2 / 1 p.",
          rezumat: "Directă: Spancioc („sângele cel pângărit al unui tiran ca tine”). Predominant indirectă, prin fapte și replici: cruzime, ambiție, inteligență diabolică, disimulare. Ambiția: hotărârea de a prelua tronul și amenințarea monahilor.",
          reper: "„Dacă voi nu mă vreți, eu vă vreu” · „De mă voi scula, pre mulți am să popesc și eu!”",
          dezvolta: "directă vs. indirectă, cu trăsături"
        },
        {
          titlu: "Trăsătura: cruzimea",
          eticheta: "2 p. + 2 scene",
          rezumat: "Cruzime la limita patologicului. Scena 1 (cap. III): tăierea celor 47 de boieri, cu disimulare (Liturghia, cererea de iertare, ospățul), capetele în piramidă. Scena 2: Moțoc, cerut de mulțime, e dat pe mâna ei și linșat.",
          reper: "„Capul lui Moțoc vrem!”",
          dezvolta: "două scene cu citat și comentariu"
        },
        {
          titlu: "Finalul: fortuna labilis",
          eticheta: "compoziție",
          rezumat: "Cruzimea e sancționată: propriul sfârșit stă sub semnul cruzimii și al răzbunării. Ruxanda, temându-se pentru fiul lor și pentru ea, îl otrăvește; moare în chinuri.",
          reper: "„Învață a muri, tu, care știai numai a omorî.”",
          dezvolta: "motivul romantic al soartei schimbătoare"
        },
        {
          titlu: "Încheiere",
          eticheta: "final",
          rezumat: "Lăpușneanul rămâne un personaj de referință: bine individualizat, excepțional, cu acțiuni spectaculoase și replici memorabile.",
          reper: "replici memorabile",
          dezvolta: "reia trăsăturile personajului"
        }
      ]
    },

    // ---------- ESEUL 3 ----------
    {
      titlu: "Relația dintre două personaje (Alexandru Lăpușneanul și doamna Ruxanda) ale unei nuvele romantice / istorice",
      carduri: [
        {
          titlu: "Introducere",
          eticheta: "1840",
          rezumat: "Prima nuvelă istorică, publicată în 1840 în „Dacia literară”, la recomandarea lui Kogălniceanu („Introducție”). Sursă: cronica lui Ureche.",
          reper: "„Dacia literară”, 1840",
          dezvolta: "„Dacia literară”, Kogălniceanu"
        },
        {
          titlu: "Titlul și tema",
          eticheta: "2 p.",
          rezumat: "Titlu: numele personajului principal; anticipează tema istorică: a doua domnie a lui Lăpușneanul, lupta pentru putere și consecințele tiraniei.",
          reper: "tema istorică",
          dezvolta: "tema istorică prin numele domnitorului"
        },
        {
          titlu: "Trăsături romantice",
          eticheta: "2 + 2 + 2 p.",
          rezumat: "Tema istorică; personajul excepțional (cruzime extremă); antiteza demonic–angelic (Lăpușneanul–Ruxanda); motivul „fortuna labilis”: tiranul e otrăvit de soție.",
          reper: "47 de boieri decapitați",
          dezvolta: "definește fiecare trăsătură romantică"
        },
        {
          titlu: "Structura: 4 mottouri",
          eticheta: "compoziție",
          rezumat: "I: „Dacă voi nu mă vreți, eu vă vreu…” (ambiție). II: „Ai să dai samă, doamnă!…” (avertisment). III: „Capul lui Moțoc vrem…” (răzbunarea mulțimii). IV: „De mă voi scula, pre mulți am să popesc și eu…” (furie, otrăvire). Capitolele apropie nuvela de textul dramatic.",
          reper: "structură simetrică",
          dezvolta: "semnificația fiecărui motto"
        },
        {
          titlu: "Statutul fiecărui personaj",
          eticheta: "2 × 3 / 2 / 1 p.",
          rezumat: "<b>Lăpușneanul</b>: principal și eponim, domnitor tiran, romantic-excepțional, cruzime, negativ. <b>Ruxanda</b>: fiica lui Petru Rareș, soția lui; căsătoria l-a ajutat să-și legitimeze pretențiile la tron („să atragă inimile norodului”); blândețe și sensibilitate, personaj pozitiv.",
          reper: "demonic vs. angelic",
          dezvolta: "statutul fiecăruia, cu antiteza"
        },
        {
          titlu: "Relația Lăpușneanul–Ruxanda",
          eticheta: "2 scene",
          rezumat: "Antiteza demonic–angelic. Scena 1 (cap. II): ea îi cere să înceteze omorurile; el: „Muiere nesocotită!”, duce mâna la jungher, promite un „leac de frică”. Scena 2: ea leșină la vederea capetelor; el: „Femeia tot femeie”. Final: la Hotin, Ruxanda îl otrăvește.",
          reper: "„leac de frică”",
          dezvolta: "antiteza demonic–angelic, două scene și finalul"
        },
        {
          titlu: "Concluzie",
          eticheta: "final",
          rezumat: "Autorul creează un cuplu romantic prin antiteza demonic–angelic: Lăpușneanul crud, tiranic, vindicativ; Ruxanda delicată, sensibilă, evlavioasă și supusă. Contrastul evidențiază virtuți și defecte omenești care au marcat istoria.",
          reper: "cuplu romantic",
          dezvolta: "reia antiteza"
        }
      ]
    }
  ]
};

/* ============================================================
   9. SUBIECTUL II – TEXT EPIC ȘI TEXT DRAMATIC
   ============================================================ */
const SUBIECTUL_II = {
  id: "subiectul_ii",
  titlu: "Subiectul II – text epic și text dramatic",
  pdf: ["Subiectul II textul narativ.pdf", "Subiectul II textul dramatic.pdf"],
  truc: "<b>teorie · epic și dramatic</b> Subiectul II: perspectiva narativă (epic) și rolul didascaliilor (dramatic).",
  eseuri: [

    // ---------- ESEUL 1 ----------
    {
      titlu: "Textul epic (narativ): prezentarea perspectivei narative",
      carduri: [
        {
          titlu: "Epic: schema perspectivei narative",
          eticheta: "analiza",
          rezumat: "Ordinea: 1) idee centrală; 2) focalizare (opțional); 3) tipul de narator; 4) tipul de perspectivă; 5) gesturile, faptele, gândurile, trăirile personajelor; 6) mărci lexico-gramaticale, cu exemple; 7) concluzie. Minimum 50 de cuvinte.",
          reper: "idee, narator, perspectivă, fapte, mărci, concluzie",
          dezvolta: "aplică schema pe un fragment dat"
        },
        {
          titlu: "Obiectivă vs. subiectivă",
          eticheta: "tabel",
          rezumat: "<table><tr><th></th><th>Obiectivă</th><th>Subiectivă</th></tr><tr><td>Focalizare</td><td>zero</td><td>internă</td></tr><tr><td>Narator</td><td>omniscient, omniprezent, heterodiegetic</td><td>narator-personaj (implicat), homodiegetic</td></tr><tr><td>Redă</td><td>gesturi, acțiuni, gânduri, trăiri ale personajelor</td><td>propriile gânduri, emoții, impresii; punctul de vedere propriu</td></tr><tr><td>Ton</td><td>neutru, detașat, impersonal</td><td>confesiv; introspecție</td></tr><tr><td>Mărci</td><td>persoana a III-a (verbe, pronume), în vorbirea naratorului</td><td>persoana I; adjective posesive; cuvinte evaluative; exclamații; interogații retorice; interjecții</td></tr></table>",
          reper: "",
          dezvolta: "caută mărcile în vorbirea naratorului"
        }
      ]
    },

    // ---------- ESEUL 2 ----------
    {
      titlu: "Textul epic (narativ): prezentarea a două modalități de caracterizare a personajului",
      carduri: [
        {
          titlu: "Schema analizei",
          eticheta: "minimum 50 de cuvinte",
          rezumat: "1) Idee centrală. 2) Perspectiva narativă (obiectivă sau subiectivă). 3) Modalitățile de caracterizare, prezentate împreună cu trăsăturile, nu separat. 4) Concluzie.",
          reper: "directă + indirectă",
          dezvolta: "menționează trăsăturile personajului"
        },
        {
          titlu: "Cele două modalități",
          eticheta: "directă / indirectă",
          rezumat: "<b>Directă</b>: trăsăturile sunt numite de narator, de alte personaje sau prin autocaracterizare. <b>Indirectă</b>: trăsăturile reies din fapte, gesturi, atitudini, replici, numele personajului. Exemplu: în „Cântecul lebedei” portretul soției e direct („micuță, albă, gingașă, blândă”) și indirect, prin atitudinea ei reținută.",
          reper: "„Asculta cu ochii mari, mirați”",
          dezvolta: "un exemplu din fragment pentru fiecare"
        }
      ]
    },

    // ---------- ESEUL 3 ----------
    {
      titlu: "Textul dramatic: analiza fragmentului, rolul notațiilor autorului",
      carduri: [
        {
          titlu: "Dramatic: schema analizei",
          eticheta: "analiza",
          rezumat: "1) Introducere: textul dramatic, rolul general al didascaliilor. 2) Ideea centrală: dialog între personaje (cu numele), despre… 3) Rolul didascaliilor în fragment, cu exemple. 4) Încheiere.",
          reper: "introducere, idee, didascalii, încheiere",
          dezvolta: "verifică tipul de focalizare"
        },
        {
          titlu: "Ce indică didascaliile",
          eticheta: "exemple",
          rezumat: "Actul și scena; numele personajelor; cadrul temporal și spațial (decorul); trăsături fizice sau morale; vestimentația; gesturi, mimică; intonația și tonalitatea rostirii (tare, încet, șoptit); fundalul sonor; recuzita; mișcarea scenică; starea sufletească.",
          reper: "„(se înclină spre ea… în șoaptă)”",
          dezvolta: "enumeră didascaliile din fragment"
        },
        {
          titlu: "Trăsăturile genului dramatic",
          eticheta: "2 trăsături",
          rezumat: "Text conceput pentru scenă: structurat în acte și scene; dialogul ca mod de expunere (construiește subiectul, conflictul, personajele); numele personajului înaintea replicii; indicațiile scenice (didascaliile), cu litere cursive sau între paranteze, completează replicile cu gesturi și ton.",
          reper: "dialog + didascalii",
          dezvolta: "explică două trăsături ale genului dramatic"
        }
      ]
    },

    // ---------- ESEUL 4 ----------
    {
      titlu: "Textul dramatic: prezentarea a două modalități de caracterizare a personajului",
      carduri: [
        {
          titlu: "Schema",
          eticheta: "directă / indirectă",
          rezumat: "Introducere: textul dramatic. Idee centrală: dialog între personaje (cu nume) despre… <b>Directă</b>: realizată de autor (prin didascalii), de alte personaje sau prin autocaracterizare. <b>Indirectă</b>: trăsăturile reies din replici, limbaj, gesturi, fapte, atitudini. Concluzie.",
          reper: "didascalii + replici",
          dezvolta: "exemple de replici și gesturi"
        }
      ]
    }
  ]
};

/* ============================================================
   LISTA OPERELOR LA ROMÂNĂ (ordinea = ordinea subtaburilor)
   ============================================================ */
const ROMANA = [MELANCOLIE, BLAGA_STRIVESC, LUMINA, PLUMB, RIGA_CRYPTO, MOARA_CU_NOROC, ION, LAPUSNEANUL, SUBIECTUL_II];

/* ============================================================
   MATEMATICĂ – teorie + un exemplu pe card
   M(subtab, truc, fișe) · F(titlu fișă, carduri) · C(titlu, etichetă, teorie, formulă, exemplu)
   ============================================================ */
// [[sus¦jos]] = fracție;  ‾text‾ = linia de deasupra radicalului
const mf = t => t
  .replace(/‾(.*?)‾/g, '<span style="border-top:1px solid">$1</span>')
  .replace(/\[\[(.*?)¦(.*?)\]\]/g, '<span style="display:inline-block;vertical-align:middle;text-align:center;margin:2px"><span style="display:block;padding:0 3px;border-bottom:1px solid">$1</span><span style="display:block;padding:0 3px">$2</span></span>')
  .replace(/(log|[xy])_([abcAB])/g, '$1<sub>$2</sub>');
const C = (titlu, eticheta, rezumat, reper, dezvolta) => ({ titlu, eticheta, rezumat: mf(rezumat), reper, dezvolta });
const F = (titlu, ...carduri) => ({ titlu, carduri });
const M = (titlu, truc, ...eseuri) => ({ titlu, truc, eseuri });

const MATEMATICA = [
M("Funcții", "O funcție dă fiecărui x o singură valoare.",
  F("Definiție, imagine, grafic",
    C("Funcția", "definiția 1", "Se numește <b>funcție</b> o relație sau o lege de corespondență f stabilită între elementele a două mulțimi nevide A și B, notată f : A → B, care asociază fiecărui element x din mulțimea A un singur element f(x) = y din mulțimea B. A se numește <b>domeniul de definiție</b>, iar B mulțimea în care funcția ia valori (codomeniul). f(x) este imaginea lui x, iar x este preimaginea lui f(x). Dacă A ⊂ ℝ, f este funcție reală; dacă B ⊂ ℝ, f are valori reale.<br>Moduri de a defini o funcție: diagrame, tabel de valori, lege de corespondență.", "f : A → B, x → f(x)", "f(x) = 2x + 3 pe {−1, 1, 2}: valorile sunt 1, 5, 7."),
    C("Imagine, grafic, egalitate", "definițiile 2–5", "<b>Imaginea</b> funcției (domeniul valorilor):<br>Im f = f(A) = {f(x) | x ∈ A}, Im f ⊆ B<br><b>Graficul</b> funcției:<br>G<sub>f</sub> = {(x, f(x)) | x ∈ A} ⊆ ℝ²<br><b>Funcții egale</b>: f : A → B și g : C → D sunt egale dacă A = C, B = D și f(x) = g(x), ∀x ∈ A.<br><b>Imaginea unei mulțimi</b> X ⊂ A:<br>f(X) = {y ∈ B | există x ∈ X astfel încât y = f(x)}", "Im f = {y ∈ B | f(x) = y, x ∈ A}", "Pentru f(x) = 2x + 3 de mai sus, Im f = {1, 5, 7}.")),
  F("Injectivitate, surjectivitate, bijectivitate",
    C("Funcția injectivă", "definițiile 1–3", "<b>Def. 1</b>: f : A → B este injectivă dacă oricăror două elemente distincte din A le corespund imagini distincte: ∀x₁, x₂ ∈ A, x₁ ≠ x₂ ⇒ f(x₁) ≠ f(x₂).<br><b>Def. 2</b>: ∀x₁, x₂ ∈ A, f(x₁) = f(x₂) ⇒ x₁ = x₂.<br><b>Def. 3 (grafică)</b>: orice paralelă la Ox dusă prin punctele codomeniului de pe axa Oy intersectează graficul în cel mult un punct.<br>f NU este injectivă dacă ∃x₁, x₂ ∈ A, x₁ ≠ x₂, dar f(x₁) = f(x₂).", "f(x₁) = f(x₂) ⇒ x₁ = x₂", "f(x) = x² − x − 2: f(2) = f(−1) = 0, deci nu este injectivă."),
    C("Funcția surjectivă", "definiție, propoziții", "f : A → B este <b>surjectivă</b> dacă pentru orice y ∈ B există x ∈ A cu f(x) = y.<br>Nu este surjectivă dacă există y ∈ B astfel încât, pentru orice x ∈ A, f(x) ≠ y.<br>Echivalente: a) f este surjectivă; b) f(A) = B; c) pentru orice y ∈ B, ecuația f(x) = y are cel puțin o soluție în A.<br>Geometric (A, B ⊂ ℝ): orice dreaptă perpendiculară pe Oy dusă prin punctele lui B intersectează graficul în cel puțin un punct.", "f(A) = B", "Valorile 1, 2, 3, 3 pe {−1, 0, 1, 2} spre {1, 2, 3}: surjectivă."),
    C("Funcția bijectivă", "inj. + surj.", "f este bijectivă dacă este injectivă și surjectivă: ecuația f(x) = y are exact o soluție pentru orice y ∈ B.", "exact o soluție", "f : ℝ → ℝ, f(x) = x³ este bijectivă."))),

M("Funcția putere", "Exponent par: simetrie față de Oy. Impar: față de O.",
  F("Funcția putere cu exponent natural",
    C("Definiție", "n ∈ ℕ*", "f : ℝ → ℝ, f(x) = x<sup>n</sup>. Pe (0, 1): x<sup>n+1</sup> &lt; x<sup>n</sup>. Pe (1, ∞): x<sup>n+1</sup> &gt; x<sup>n</sup>.", "f(x) = xⁿ", "Pentru x = 2: 2³ &gt; 2². Pentru x = 1/2: (1/2)³ &lt; (1/2)²."),
    C("Exponent par și impar", "tabelul complet", "<table><tr><th></th><th>f(x)=x<sup>2k</sup></th><th>f(x)=x<sup>2k+1</sup></th></tr><tr><td>Intersecția cu axele</td><td>O(0,0)</td><td>O(0,0)</td></tr><tr><td>Paritate</td><td>pară: f(−x)=f(x), ∀x∈ℝ</td><td>impară: f(−x)=−f(x), ∀x∈ℝ</td></tr><tr><td>Simetria G<sub>f</sub></td><td>față de Oy</td><td>față de O</td></tr><tr><td>Convexitate</td><td>convexă pe ℝ</td><td>concavă pe (−∞,0], convexă pe [0,∞)</td></tr><tr><td>Puncte remarcabile</td><td>O(0,0), A(−1,1), B(1,1)</td><td>O(0,0), A(−1,−1), B(1,1)</td></tr><tr><td>Monotonie</td><td>strict descresc. pe (−∞,0], strict cresc. pe [0,∞); minim x=0, f(x)=0</td><td>strict cresc. pe ℝ, fără extreme</td></tr><tr><td>Semn</td><td>+ 0 +</td><td>− 0 +</td></tr><tr><td>Bijectivitate</td><td>nu</td><td>da</td></tr></table>x ∈ (0,1) ⇒ x<sup>n+1</sup> &lt; x<sup>n</sup><br>x ∈ (1,∞) ⇒ x<sup>n+1</sup> &gt; x<sup>n</sup>", "k ∈ ℕ*", "Soluțiile f(x) = g(x) sunt abscisele intersecțiilor: x⁴ = x² ⇒ x ∈ {−1, 0, 1}."))),

M("Trigonometrie", "sin = ordonata, cos = abscisa.",
  F("Triunghiul dreptunghic",
    C("Rapoarte trigonometrice", "unghi ascuțit", "Fie ABC dreptunghic, m(∢A) = π/2, AB = c, AC = b, BC = a. b, c sunt catete, a este ipotenuza.<br>sin B = [[cateta opusă ∢B¦ipotenuză]] = [[b¦a]]<br>cos B = [[cateta alăturată ∢B¦ipotenuză]] = [[c¦a]]<br>tg B = [[cateta opusă ∢B¦cateta alăturată ∢B]] = [[b¦c]]<br>ctg B = [[cateta alăturată ∢B¦cateta opusă ∢B]] = [[c¦b]]<br><b>Forma trigonometrică a teoremei lui Pitagora</b>:<br>a² = b² + c² sau 1 = ([[b¦a]])² + ([[c¦a]])²<br>sin² B + cos² B = 1<br>sin² C + cos² C = 1", "B ∈ (0; π/2)", "b = 3, c = 4, a = 5: sin B = 3/5, cos B = 4/5."),
    C("Valori uzuale", "tabel", "<table><tr><th></th><th>π/6</th><th>π/4</th><th>π/3</th></tr><tr><td>sin</td><td>1/2</td><td>√2/2</td><td>√3/2</td></tr><tr><td>cos</td><td>√3/2</td><td>√2/2</td><td>1/2</td></tr><tr><td>tg</td><td>√3/3</td><td>1</td><td>√3</td></tr><tr><td>ctg</td><td>√3</td><td>1</td><td>√3/3</td></tr></table>", "", "sin²(π/6) + cos²(π/6) = 1/4 + 3/4 = 1.")),
  F("Cercul trigonometric și formule",
    C("Sinus și cosinus", "FE42, FE43", "Cercul trigonometric are centrul în origine și raza 1; A(1, 0). Oricare ar fi t din [0, 2π], există și este unic un punct M pe cerc astfel încât măsura arcului AM, măsurat în sens trigonometric, este t. x<sub>M</sub> este abscisa, iar y<sub>M</sub> ordonata lui M.<br>t ∈ ℝ, M(t) ∈ 𝒞(0, 1), M(t) = M(x<sub>M</sub>, y<sub>M</sub>) = M(cos t, sin t)<br><b>Funcția sinus</b> (FE42) asociază fiecărui t ∈ [0, 2π] ordonata imaginii sale de pe cerc: sin t = y<sub>M</sub><br>f : ℝ → ℝ, f(x) = sin x<br><b>Funcția cosinus</b> (FE43) asociază fiecărui t ∈ [0, 2π] abscisa imaginii sale de pe cerc: cos t = x<sub>M</sub><br>f : ℝ → ℝ, f(x) = cos x", "M(cos t, sin t)", "Pentru t = π/2 punctul este M(0, 1): cos t = 0, sin t = 1."),
    C("Sume și diferențe", "teoremă", "<b>Tangenta</b>: pentru α ∈ ℝ − {(2k+1)[[π¦2]] | k ∈ ℤ}, tg α = [[sin α¦cos α]].<br>cos(a − b) = cos a cos b + sin a sin b<br>cos(a + b) = cos a cos b − sin a sin b<br>sin(a + b) = sin a cos b + cos a sin b<br>sin(a − b) = sin a cos b − cos a sin b, ∀a, b ∈ ℝ<br>tg(a + b) = [[tg a + tg b¦1 − tg a tg b]]<br>tg(a − b) = [[tg a − tg b¦1 + tg a tg b]]", "a, b, a ± b ∈ ℝ − {(2k+1)π/2 | k ∈ ℤ}", "cos(π/3 − π/6) = √3/2."))),

M("Puteri și logaritmi", "Logaritmul este exponentul.",
  F("Puteri, radicali, logaritmi",
    C("Puteri", "definiții, proprietăți", "1) a⁰ = 1 (a ≠ 0), a<sup>n</sup> = a·…·a (n factori), n ∈ ℕ<br>2) a<sup>−n</sup> = [[1¦aⁿ]] (a ≠ 0)<br>3) a<sup>m/k</sup> = <sup>k</sup>√‾a<sup>m</sup>‾, m ∈ ℤ, k ∈ ℕ*∖{1}, a &gt; 0<br>4) α ∈ ℝ∖ℚ: a &gt; 1, a<sup>x<sub>k</sub></sup> ≤ a<sup>α</sup> ≤ a<sup>y<sub>k</sub></sup>; 0 &lt; a &lt; 1, a<sup>y<sub>k</sub></sup> ≤ a<sup>α</sup> ≤ a<sup>x<sub>k</sub></sup> (x<sub>k</sub>, y<sub>k</sub> aproximări zecimale ale lui α)<br>0<sup>α</sup> = 0, α ∈ ℝ*<sub>+</sub><br>1° a<sup>x</sup>·a<sup>y</sup> = a<sup>x+y</sup><br>2° (a<sup>x</sup>)<sup>y</sup> = a<sup>xy</sup><br>3° (ab)<sup>x</sup> = a<sup>x</sup>·b<sup>x</sup><br>4° ([[a¦b]])<sup>x</sup> = [[aˣ¦bˣ]]<br>5° a<sup>x</sup> : a<sup>y</sup> = a<sup>x−y</sup>", "x, y ∈ ℝ; a, b ∈ ℝ*₊", "(3/2)ˣ = (4/9)⁴ ⇒ x = −8."),
    C("Radicali", "definiții, proprietăți", "ⁿ√c = a ⇔ aⁿ = c, n = 2k+1, k ∈ ℕ*<br>ⁿ√c = a ⇔ aⁿ = c și a ≥ 0, n = 2k, k ∈ ℕ*<br>1° ⁿ√‾ab‾ = ⁿ√a · ⁿ√b<br>2° (ⁿ√a)<sup>k</sup> = ⁿ√‾a<sup>k</sup>‾<br>3° <sup>m</sup>√‾ⁿ√a‾ = <sup>mn</sup>√a<br>4° <sup>mk</sup>√‾a<sup>nk</sup>‾ = <sup>m</sup>√‾a<sup>n</sup>‾<br>5° √‾a²‾ = |a|<br>6° ⁿ√‾[[a¦b]]‾ = [[ⁿ√a¦ⁿ√b]], a ∈ ℝ₊, b ∈ ℝ*₊<br>7° ⁿ√‾ab‾ = ⁿ√‾|a|‾ · ⁿ√‾|b|‾, ab ≥ 0<br>8° ⁿ√‾[[a¦b]]‾ = [[ⁿ√|a|¦ⁿ√|b|]], ab ≥ 0, b ≠ 0<br>9° <sup>mk</sup>√‾a<sup>k</sup>‾ = <sup>m</sup>√‾|a|‾, k par", "a, b ∈ ℝ₊ (1°–5°)", "√(x+1) = x − 5 ⇒ x = 8."),
    C("Logaritmi", "definiție, 12 proprietăți", "log<sub>a</sub>c = b ⇔ a<sup>b</sup> = c; c, a ∈ ℝ*₊, a ≠ 1, b ∈ ℝ<br>lg c = log₁₀c (zecimali); ln c = log<sub>e</sub>c (naturali), e ≈ 2,71…<br>1° log<sub>a</sub>a = 1<br>2° log<sub>a</sub>1 = 0<br>3° a<sup>log<sub>a</sub>c</sup> = c<br>4° log<sub>a</sub>(xy) = log<sub>a</sub>x + log<sub>a</sub>y<br>5° log<sub>a</sub>[[x¦y]] = log<sub>a</sub>x − log<sub>a</sub>y<br>6° log<sub>a</sub>x<sup>b</sup> = b·log<sub>a</sub>x<br>7° log<sub>a<sup>α</sup></sub>x = [[1¦α]] log<sub>a</sub>x, α ≠ 0<br>8° log<sub>a</sub>x = [[log_c x¦log_c a]]<br>9° log<sub>a</sub>c = [[1¦log_c a]] (c ≠ 1)<br>10° log<sub>a</sub>x<sup>2k</sup> = 2k·log<sub>a</sub>|x|, k ∈ ℤ*, x ≠ 0<br>11° log<sub>a</sub>(xy) = log<sub>a</sub>|x| + log<sub>a</sub>|y|, xy &gt; 0<br>12° log<sub>a</sub>[[x¦y]] = log<sub>a</sub>|x| − log<sub>a</sub>|y|, xy &gt; 0", "aᵇ = c", "log₀,₁(3x − 1) = −1 ⇒ x = 11/3."))),

M("Numere complexe", "i² = −1. La împărțire amplifici cu conjugatul.",
  F("Forma algebrică",
    C("Definiție", "z = a + bi", "a, b ∈ ℝ, i² = −1. Re z = a, Im z = b.<br>a + bi = c + di ⇔ a = c și b = d. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ.", "i² = −1", "(3 + i)(2 − i) − (−i − 3) = 10, deci numărul este real."),
    C("Conjugat și modul", "definiții", "Conjugatul: z̄ = a − bi. Modulul: |z| = √(a² + b²). Opusul: −z = −a − bi.", "z · z̄ = |z|²", "z = 1/2 + (√3/2)i: |z| = √(1/4 + 3/4) = 1."),
    C("Operații", "proprietăți 1°–9°", "1° z₁ + z₂ = z₂ + z₁<br>2° (z₁ + z₂) + z₃ = z₁ + (z₂ + z₃)<br>3° 0 = 0 + 0·i element neutru; z + 0 = 0 + z = z<br>4° −z = −a − bi opusul; z + (−z) = (−z) + z = 0<br>5° z₁·z₂ = z₂·z₁<br>6° z₁·(z₂·z₃) = (z₁·z₂)·z₃<br>7° z₁·(z₂ + z₃) = z₁·z₂ + z₁·z₃; (z + z′)z″ = zz″ + z′z″<br>8° 1 = 1 + 0·i element neutru; z·1 = 1·z = z<br>9° [[1¦z]] = z⁻¹ = [[a¦a² + b²]] − [[b¦a² + b²]] i, z ≠ 0; zz⁻¹ = z⁻¹z = 1<br>z⁻¹ = [[1¦a + bi]] = [[a − bi¦(a + bi)(a − bi)]]", "C = {a + bi | a, b ∈ ℝ, i² = −1}", "(1+i)⁻¹ = 1/2 − (1/2)i."))),

M("Progresii", "Rația = diferența a doi termeni consecutivi.",
  F("Progresii aritmetice",
    C("Definiție și termen general", "rația r", "a<sub>n+1</sub> − a<sub>n</sub> = r, pentru orice n ≥ 1.<br>a<sub>n</sub> = a₁ + (n − 1)·r.", "aₙ = a₁ + (n−1)r", "1, 7, 13, 19, …: r = 6, a₁₀ = 1 + 9·6 = 55."),
    C("Media aritmetică", "n ≥ 2", "Fiecare termen, începând cu al doilea, este media vecinilor: a<sub>n</sub> = (a<sub>n−1</sub> + a<sub>n+1</sub>)/2.", "2b = a + c", "x − 3, 4, x + 3: 8 = 2x ⇒ x = 4."))),

M("Combinatorică", "Submulțimi: nu contează ordinea.",
  F("Combinări și binomul lui Newton",
    C("Combinări", "formule", "<b>Complementare</b>: dacă 0 ≤ k ≤ n, C<sub>n</sub><sup>k</sup> = C<sub>n</sub><sup>n−k</sup>.<br><b>Identitatea lui Pascal</b>: dacă 1 ≤ k &lt; n, C<sub>n</sub><sup>k</sup> = C<sub>n−1</sub><sup>k</sup> + C<sub>n−1</sub><sup>k−1</sup>.<br>C<sub>n</sub><sup>k</sup> = [[n!¦k!(n−k)!]]", "triunghiul lui Pascal (aritmetic)", "C₄² = C₃¹ + C₃² = 3 + 3 = 6."),
    C("Binomul lui Newton", "teoremă, proprietăți", "Fie a, b ∈ ℝ, n ∈ ℕ*:<br>(a+b)<sup>n</sup> = C<sub>n</sub><sup>0</sup>a<sup>n</sup> + C<sub>n</sub><sup>1</sup>a<sup>n−1</sup>b + C<sub>n</sub><sup>2</sup>a<sup>n−2</sup>b² + … + C<sub>n</sub><sup>k</sup>a<sup>n−k</sup>b<sup>k</sup> + … + C<sub>n</sub><sup>n</sup>b<sup>n</sup><br><b>Termenul general</b>: T<sub>k+1</sub> = C<sub>n</sub><sup>k</sup>a<sup>n−k</sup>b<sup>k</sup>, k ∈ {0, 1, …, n}<br>Dezvoltarea are n+1 termeni; exponenții lui a scad de la n la 0, ai lui b cresc; suma lor este n.<br>C<sub>n</sub><sup>0</sup> + C<sub>n</sub><sup>1</sup> + … + C<sub>n</sub><sup>n</sup> = 2<sup>n</sup><br>C<sub>n</sub><sup>0</sup> − C<sub>n</sub><sup>1</sup> + C<sub>n</sub><sup>2</sup> + … + (−1)<sup>n</sup>C<sub>n</sub><sup>n</sup> = 0<br>Suma coeficienților de pe locurile pare = cea de pe locurile impare = 2<sup>n−1</sup>.<br>n = 2k: coeficientul din mijloc e cel mai mare. n = 2k+1: cei doi din mijloc sunt egali și maximi.", "coeficient binomial ≠ coeficient numeric", "În (√x + x)¹⁴: T₆ = 2002x⁹√x.")),
  F("Probabilități",
    C("Probabilitatea", "model de redactare", "p = nr. cazuri favorabile / nr. cazuri posibile. Scrie separat cele două numere, apoi raportul.", "p = favorabile / posibile", "Pătrat perfect din {1, …, 100}: 10 favorabile din 100, p = 1/10."),
    C("Mulțimi", "incluziune", "A este <b>inclusă</b> în B (A ⊂ B) dacă orice element al lui A aparține lui B. Atunci A se numește <b>submulțime</b> a lui B.", "A ⊂ B", "{1, 2} ⊂ {1, 2, 3}."))),

M("Geometrie analitică", "Paralele: pante egale. Perpendiculare: produsul −1.",
  F("Dreapta în plan",
    C("Panta", "coeficient unghiular", "Tangenta unghiului făcut de dreaptă cu sensul pozitiv al axei Ox. Dreptele verticale nu au pantă.<br>m<sub>AB</sub> = (y<sub>B</sub> − y<sub>A</sub>)/(x<sub>B</sub> − x<sub>A</sub>), x<sub>A</sub> ≠ x<sub>B</sub>.", "m = tg α", "A(−1, −1), B(3, 3): m = 4/4 = 1."),
    C("Ecuațiile dreptei", "toate formele", "a) generală: d : ax + by + c = 0, a ≠ 0 sau b ≠ 0<br>a1) oblică: y = mx + n, m ≠ 0 (m = panta, n = ordonata la intersecția cu Oy)<br>a2) orizontală: y = n (m = 0)<br>a3) verticală: x = a<br>b) prin M(x₀, y₀) cu panta m: y − y₀ = m(x − x₀)<br>c) prin A și B: y − y<sub>A</sub> = [[y_B − y_A¦x_B − x_A]] (x − x<sub>A</sub>)", "AB neperpendiculară pe Ox", "Prin (1, 2) și (0, −1): y = 3x − 1."),
    C("Paralele și perpendiculare", "condiții", "d₁ ∥ d₂ ⇔ m₁ = m₂ (drepte distincte). d₁ ⊥ d₂ ⇔ m₁ · m₂ = −1.", "m₁ · m₂ = −1", "x + y = 0 are m = −1. x + αy = 0 este perpendiculară pe ea pentru α = −1."),
    C("Distanță și mediatoare", "demonstrație", "AM = √‾(x−u)² + (y−v)²‾<br>BM = √‾(x−p)² + (y−q)²‾<br>Pentru A(u; v), B(p; q), din AM = MB:<br>2(p−u)x + 2(q−v)y + u² + v² − p² − q² = 0, adică ax + by + c = 0.<br>Locul punctelor egal depărtate de A și B este <b>mediatoarea</b> segmentului AB.", "d = {M(x; y) | ax + by + c = 0}", "A(4, 3), B(−4, 3): mediatoarea este x = 0."),
    C("Triunghi, paralelogram, simetrie", "definiții", "<b>Înălțimea</b>: dreapta care conține un vârf și este perpendiculară pe latura opusă.<br>S = [[b·h¦2]]<br><b>Paralelogram</b> ⇔ laturile opuse paralele ⇔ diagonalele au același mijloc ⇔ două laturi opuse paralele și congruente ⇔ unghiurile opuse congruente.<br><b>Simetrie</b>: A și B sunt simetrice față de M dacă M este mijlocul lui AB.", "S = b·h/2", "Simetricul lui A(−1, −5) față de B(5, 3) este (11, 11)."))),

M("Asimptote", "Verticale: la capetele domeniului. Orizontale: la ±∞.",
  F("Asimptote verticale și orizontale",
    C("Asimptota verticală", "definiția 1", "Fie f : D → ℝ și x₀ ∈ ℝ punct de acumulare al lui D. Dreapta x = x₀ este <b>asimptotă verticală la stânga</b> (respectiv la dreapta) dacă lim<sub>x↗x₀</sub> f(x) (respectiv lim<sub>x↘x₀</sub> f(x)) există și este infinită.<br>Este asimptotă verticală dacă este și la stânga, și la dreapta.<br>l<sub>s</sub>(x₀) = ±∞ ⇒ lim<sub>x↗x₀</sub> d(M, M′) = 0<br>l<sub>d</sub>(x₀) = ±∞ ⇒ lim<sub>x↘x₀</sub> d(M, M′) = 0", "x = x₀", "f(x) = 1/(x − 1): x = 1."),
    C("Asimptota orizontală", "definiția 2", "Fie f : D → ℝ, cu +∞ (respectiv −∞) punct de acumulare pentru D. Dacă există l ∈ ℝ astfel încât lim<sub>x→∞</sub> f(x) = l (respectiv lim<sub>x→−∞</sub> f(x) = l), dreapta y = l este <b>asimptotă orizontală</b> spre +∞ (respectiv −∞).<br>f(x) = a<sup>x</sup>, a &gt; 1: lim<sub>x→−∞</sub> f(x) = 0<br>f(x) = a<sup>x</sup>, a ∈ (0,1): lim<sub>x→+∞</sub> f(x) = 0", "y = l", "f(x) = (x+1)/(x−1): y = 1.")))
];

/* ============================================================
   FIZICĂ (exemplu – înlocuiești cu conținutul tău)
   ============================================================ */
const FIZICA = [
  {
    id: "fizica-exemplu",
    titlu: "test",
    truc: "test",
    eseuri: [{ titlu: "Fișă de învățare (exemplu)", carduri: [
      { titlu: "Principiul I (inerției)", eticheta: "legea 1", rezumat: "Un corp rămâne în repaus sau în mișcare rectilinie uniformă dacă nu acționează nicio forță asupra lui.", reper: "inerție", dezvolta: "dă un exemplu din viața de zi cu zi" },
      { titlu: "Principiul II", eticheta: "legea 2", rezumat: "Accelerația unui corp este direct proporțională cu forța rezultantă și invers proporțională cu masa.", reper: "F = m · a", dezvolta: "rezolvă o problemă cu F, m și a" },
      { titlu: "Principiul III", eticheta: "legea 3", rezumat: "Dacă un corp acționează cu o forță asupra altuia, și al doilea acționează asupra primului cu o forță egală și de sens opus.", reper: "F₁₂ = −F₂₁", dezvolta: "explică că forțele acționează pe corpuri diferite" }
    ] }]
  }
];

/* ################################################################
   PARTEA 2 – REGISTRU (lista materiilor și a operelor din fiecare)
   Ordinea de aici = ordinea taburilor din pagină.
   ################################################################ */
const MATERII = [
  { nume: "Română",     subiecte: ROMANA },
  { nume: "Matematică", subiecte: MATEMATICA,
    et: { tab: "Fișa", antet: "FIȘĂ DE TEORIE", rezumat: "TEORIE", reper: "DE REȚINUT", dezvolta: "Exemplu" } },
  { nume: "Fizică",     subiecte: FIZICA }
];

/* ################################################################
   PARTEA 3 – CUM FUNCȚIONEAZĂ SITE-UL (nu e nevoie să modifici)
   ################################################################ */
const COLORI = ["#4f35d6", "#2e6bff", "#12a36e", "#e08a1e", "#c2234d", "#9b3fd1"];
const stare = { materie: 0, subiect: 0, eseu: 0 };

/* ---- etichetele materiei alese (implicit cele pentru eseuri) ---- */
function etichete() {
  return MATERII[stare.materie].et || { tab: "Eseul", antet: "ESEU / TIP DE SUBIECT", rezumat: "REZUMAT", reper: "CITAT / REPER", dezvolta: "De dezvoltat" };
}

/* ---- taburile principale ---- */
function randeazaTabsPrincipale() {
  let h = "";
  MATERII.forEach(function (m, i) {
    h += '<button role="tab" aria-selected="' + (i === stare.materie) + '" onclick="alegeMaterie(' + i + ')">' + m.nume + '</button>';
  });
  document.getElementById("tabsPrincipale").innerHTML = h;
}

/* ---- subtaburile (titlurile operelor) ---- */
function randeazaSubtabs() {
  let h = "";
  MATERII[stare.materie].subiecte.forEach(function (s, j) {
    h += '<button role="tab" aria-selected="' + (j === stare.subiect) + '" onclick="alegeSubiect(' + j + ')">' + s.titlu + '</button>';
  });
  document.getElementById("subtabs").innerHTML = h;
}

/* ---- lista eseelor operei alese ---- */
function randeazaEseuTabs() {
  const s = MATERII[stare.materie].subiecte[stare.subiect];
  let h = "";
  s.eseuri.forEach(function (e, k) {
    h += '<button role="tab" aria-selected="' + (k === stare.eseu) + '" onclick="alegeEseu(' + k + ')">' + etichete().tab + ' ' + (k + 1) + ' · ' + e.titlu + '</button>';
  });
  document.getElementById("eseuTabs").innerHTML = h;
}

/* ---- conținutul unui eseu: titlul, trucul și cardurile ---- */
function randeazaSubiect() {
  const s = MATERII[stare.materie].subiecte[stare.subiect];
  const e = s.eseuri[stare.eseu];
  let info = '<div class="eseu">' + etichete().antet + '</div><p class="eseu-titlu">' + e.titlu + '</p><div>' + s.truc + '</div>';
  if (s.pdf) {
    const pdfuri = Array.isArray(s.pdf) ? s.pdf : [s.pdf];
    pdfuri.forEach(function (fisier, index) {
      const eticheta = pdfuri.length > 1 ? "Deschide PDF " + (index + 1) : "Deschide PDF";
      info += '<div style="margin-top:10px"><a class="btn" href="' + encodeURI(fisier) + '" target="_blank" rel="noopener">' + eticheta + '</a></div>';
    });
  }
  document.getElementById("info").innerHTML = info;

  let chips = "", carduri = "";
  e.carduri.forEach(function (c, k) {
    const culoare = COLORI[k % COLORI.length];
    chips += '<button class="pill" style="background:' + culoare + '" onclick="mergiLa(' + k + ')">' + c.titlu.split(":")[0].split(" ").slice(0, 2).join(" ") + '</button>';
    carduri += '<details class="card" id="card' + k + '" open style="--c:' + culoare + '">' +
      '<summary><span>' + c.titlu + '</span><span class="eticheta">' + c.eticheta + '</span></summary>' +
      '<div class="card-corp">' +
        '<div class="eticheta-camp">' + etichete().rezumat + '</div><div>' + c.rezumat + '</div>' +
        (c.reper ? '<div class="eticheta-camp">' + etichete().reper + '</div><div class="reper">' + c.reper + '</div>' : '') +
        (c.dezvolta ? '<div class="dezvolta"><b>' + etichete().dezvolta + ':</b> ' + c.dezvolta + '</div>' : '') +
      '</div></details>';
  });
  document.getElementById("chips").innerHTML = chips;
  document.getElementById("carduri").innerHTML = carduri;
}

/* ---- acțiuni apelate din butoane ---- */
function alegeMaterie(i) { stare.materie = i; stare.subiect = 0; stare.eseu = 0; randeazaTot(); }
function alegeSubiect(j) { stare.subiect = j; stare.eseu = 0; randeazaSubtabs(); randeazaEseuTabs(); randeazaSubiect(); window.scrollTo(0, 0); }
function alegeEseu(k)    { stare.eseu = k; randeazaEseuTabs(); randeazaSubiect(); }
function mergiLa(k)      { const d = document.getElementById("card" + k); d.open = true; d.scrollIntoView({ behavior: "smooth" }); }
function deschideTot(o)  { document.querySelectorAll("details.card").forEach(function (d) { d.open = o; }); }
function randeazaTot()   { randeazaTabsPrincipale(); randeazaSubtabs(); randeazaEseuTabs(); randeazaSubiect(); }

/* ---- pornire ---- */
randeazaTot();

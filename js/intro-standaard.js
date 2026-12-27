/* =========================================================================
   STANDAARDTEKSTEN VAN DE INTROPAGINA'S  —  zelf aan te passen
   -------------------------------------------------------------------------
   De intropagina volgt het principe « hele taak eerst » (4C/ID, Van Merriënboer):
   leerlingen zien EERST de eindopdracht en een voorbeeld van het eindproduct,
   DAN de route ernaartoe, en pas DAARNA een korte uitleg van de app.

   Twee manieren om de intro te veranderen:
   1. In de app (aanbevolen): log in als docent → 📋 Klaswerk → kies je klas →
      tabblad « 🏁 Intro ». Dat geldt alleen voor die klas en je hebt geen code nodig.
   2. Hier in dit bestand: dit zijn de teksten die elke klas krijgt zolang de docent
      in Klaswerk niets anders heeft ingevuld. Verander alleen de tekst tussen de
      aanhalingstekens "…". Laat komma's en haakjes staan. Daarna opslaan en pushen.

   Velden per thema:
     eindTitel   – korte titel van de eindopdracht
     eindTaak    – wat de leerling maakt, voor wie en waarom (een paar zinnen)
     eisen       – waar het eindproduct aan moet voldoen (één regel per eis)
     voorbeeld   – een voorbeeld van een eindproduct:
                     titel  – kopje boven het voorbeeld
                     tekst  – de voorbeeldtekst zelf (laat leeg "" als je geen tekst hebt)
                     link   – link naar een voorbeeld (video, PDF, afbeelding); mag leeg ""
                     uitleg – één zin die erbij staat
     route       – per hoofdstuk: wat dit hoofdstuk oplevert voor de eindopdracht
                   (gebruik het id van het hoofdstuk: "ch1", "ve2", …)
     app         – korte uitleg van de app (één regel per stap)
   ========================================================================= */
window.INTRO_STANDAARD = {

  /* ---------------------------------------------------------- LA FONTAINE */
  lafontaine: {
    eindTitel: "Schrijf je eigen fabel in het Frans",
    eindTaak: "Aan het eind van deze leerreis schrijf jij een eigen fabel in het Frans, net als Jean de La Fontaine: een kort verhaal met dieren, een probleem, een afloop en een moraal. Je kiest zelf hoe je hem presenteert: als tekst, strip, podcast, video of digitaal verhaal. Alles wat je in de hoofdstukken leert, heb je nodig voor die fabel.",
    eisen: [
      "Je fabel heeft dieren als personages, met een duidelijke eigenschap (bijv. sluw, trots, lui).",
      "Er is een probleem en een afloop.",
      "Je fabel eindigt met een moraal in het Frans (en in het Nederlands).",
      "Je gebruikt Franse woorden en zinnen uit de leerreis, zonder Google Translate.",
      "Je presenteert je fabel in een vorm naar keuze."
    ],
    voorbeeld: {
      titel: "Zo kan het eruitzien",
      tekst: "",
      link: "",
      uitleg: "Je docent laat voorbeelden van eindproducten van eerdere leerlingen zien. Kijk ook in de Vidéothèque bij « voorbeeld-eindproducten »."
    },
    route: {
      ch1: "Je leert wie Jean was en wat een fabel is.",
      ch2: "Je ontdekt voor wie Jean schreef: het hof van Lodewijk XIV — en waarom fabels kritiek verstopten.",
      ch2b: "Je ziet het harde leven van het gewone volk: daar komen de problemen in fabels vandaan.",
      ch3: "Je leert hoe een fabel is gebouwd: personages, probleem, afloop en moraal — de bouwtekening van jouw fabel.",
      ch4: "Je analyseert zelf fabels en verzamelt ideeën en Franse zinnen voor je eigen verhaal.",
      ch5: "Je schrijft je eigen fabel, stap voor stap in het Atelier.",
      ch6: "Je presenteert je fabel en kijkt terug op wat je hebt geleerd."
    },
    app: [
      "Open de Leerreis: daar staan alle hoofdstukken op een kaart. Werk ze in volgorde af.",
      "Lees fabels met woordhulp (beweeg over de onderstreepte woorden) en beantwoord de vragen.",
      "Schrijf je fabel in het Atelier; je werk wordt vanzelf bewaard.",
      "Verdien veren en kijk op de Ranglijst. Bij 📋 Klaswerk vind je de planning en lever je in."
    ]
  },

  /* --------------------------------------------------------------- PROUST */
  proust: {
    eindTitel: "Schrijf je eigen « madeleine-moment » in het Frans",
    eindTaak: "Aan het eind schrijf jij in het Frans over een eigen herinnering die wakker werd door een geur, smaak, geluid of beeld — net zoals bij Marcel Proust de madeleine in de thee zijn kindertijd terugbracht. Je tekst is ongeveer 100 woorden en laat de lezer voelen wat jij voelde.",
    eisen: [
      "Je begint bij een zintuig: een geur, smaak, geluid, beeld of iets wat je voelt.",
      "Je beschrijft de plek en de mensen uit je herinnering.",
      "Je vertelt welk gevoel de herinnering geeft.",
      "Je schrijft ± 100 woorden in het Frans, met de passé composé en het imparfait.",
      "Je gebruikt woorden uit de Banque de mots en uit de teksten van Proust.",
      "Je legt één keer een link met de wereld van Proust: Marcel, de madeleine, Combray of het Parijs van 1900 (bijv. « Comme Marcel avec sa madeleine… »)."
    ],
    voorbeeld: {
      titel: "Voorbeeld: « Ma madeleine à moi »",
      tekst: "Ma madeleine à moi : l'odeur des crêpes\n\nHier, je suis entré dans la cuisine. Ma mère faisait des crêpes. Tout à coup, j'ai senti l'odeur du beurre chaud… et je n'étais plus dans la cuisine ! J'avais huit ans, j'étais chez ma grand-mère, à la campagne. Il pleuvait. Ma grand-mère chantait une vieille chanson, et mon frère et moi, nous mangions des crêpes au sucre près de la fenêtre. Je me sentais heureux et en sécurité.\n\nJ'avais oublié ce souvenir, mais une simple odeur l'a réveillé. Comme Marcel avec sa madeleine !",
      link: "",
      uitleg: "Waarom is dit goed? Het begint bij een zintuig (de geur van boter) · « tout à coup » springt naar vroeger · plek en mensen · een gevoel · passé composé voor nu, imparfait voor de herinnering · een link met Proust (« Comme Marcel avec sa madeleine ! »). Dit is een voorbeeld: jouw herinnering is anders — kies iets wat jij écht hebt meegemaakt."
    },
    route: {
      pr1: "Je leert wie Marcel Proust was en waar zijn grote roman over gaat. · een link met Proust (« Comme Marcel avec sa madeleine ! »)",
      pr2: "Je ontdekt de plekken en mensen uit zijn herinneringen — zo leer je een plek en personen beschrijven.",
      pr2b: "Je beleeft het Parijs van de Belle Époque — salons, boulevards, nieuwe techniek — en ziet hoe Proust die wereld met humor beschrijft.",
      pr3: "Je leest het madeleine-fragment en leert hoe een zintuig een herinnering wakker maakt: het hart van je eigen tekst.",
      pr3b: "Je leest als een schrijver: je ontdekt de gereedschappen van Proust (zintuig, vergelijking, gevoel) die jij straks zelf gebruikt.",
      pr4: "Je bekijkt een voorbeeld, schrijft je eigen madeleine-moment in het Atelier en krijgt feedback van het leescomité.",
      pr5: "Je presenteert je herinnering en kijkt terug op wat je hebt geleerd."
    },
    app: [
      "Open de Leerreis: daar staan alle hoofdstukken. Werk ze in volgorde af.",
      "In de belevenissen stap je in Prousts wereld en praat je met de personages.",
      "Lees de echte fragmenten met woordhulp; schrijf je herinnering in het Atelier.",
      "Verdien veren en kijk op de Ranglijst. Bij 📋 Klaswerk vind je de planning en lever je in."
    ]
  },

  /* ---------------------------------------------------------------- VERNE */
  verne: {
    eindTitel: "Schrijf een pagina uit je eigen reisdagboek in het Frans",
    eindTaak: "Aan het eind reis jij in gedachten mee met Phileas Fogg en Passepartout rond de wereld. Je schrijft in het Frans een pagina uit je « carnet de voyage »: waar je bent, hoe je reist, wat je ziet en welk probleem jullie tegenkomen. Zo vertel je een stukje van het avontuur zelf.",
    eisen: [
      "Je dagboekpagina begint met een datum en een plaats (bijv. « Le 9 octobre 1872 — Suez »).",
      "Je vertelt waar je bent, hoe je reist en wat je ziet.",
      "Er gebeurt iets: een probleem, een vertraging of een verrassing.",
      "Je schrijft ± 100 woorden in het Frans, met de passé composé en woorden voor vervoer en landen.",
      "Je dagboek past bij het verhaal van Fogg en Passepartout."
    ],
    voorbeeld: {
      titel: "Voorbeeld: een pagina uit een « carnet de voyage »",
      tekst: "Le 9 octobre 1872 — Suez\n\nCher carnet,\nCe matin, notre bateau, le Mongolia, est arrivé à Suez. Il fait très chaud ! Monsieur Fogg reste calme, comme toujours : il ne regarde même pas la ville. Passepartout et moi, nous descendons du bateau pour acheter des chemises et des chaussettes.\nAu port, un homme bizarre nous pose beaucoup de questions sur Monsieur Fogg. Il s'appelle Fix. Pourquoi est-il si curieux ? Je n'aime pas ça.\nCe soir, nous partons pour Bombay. Le voyage est encore très long… J'espère que nous ne serons pas en retard !",
      link: "",
      uitleg: "Waarom is dit goed? Datum en plaats bovenaan · een echt detail uit 1872 (de boot, Suez) · een probleem (de vreemde man Fix) · een gevoel · een slot dat vooruitkijkt. Dit is een voorbeeld: jij kiest zelf een andere plek, een ander vervoermiddel en een ander probleem."
    },
    route: {
      ve1: "Je leert wie Jules Verne was en hoe reizen in de 19e eeuw ging.",
      ve2: "Je ontdekt hoe het avontuur begint: de weddenschap — de reden van jouw reis.",
      ve2b: "Je beleeft de wereld van 1872 — stoomschepen, het Suezkanaal, de telegraaf — en verzamelt echte details voor je dagboek.",
      ve3: "Je volgt de route en leert de woorden voor vervoer, landen en tijd die je in je dagboek gebruikt.",
      ve4: "Je ziet hoe het verhaal afloopt en hoe Verne spanning maakt — handig voor het probleem in jouw dagboek.",
      ve5: "Je bekijkt een voorbeeld, leert van Verne hoe je een scène opbouwt en schrijft je dagboekpagina in het Reisatelier. De redactie geeft je feedback.",
      ve6: "Je publiceert je reisdagboek, kijkt terug en haalt je certificaat."
    },
    app: [
      "Open de Leerreis: daar staan alle etappes. Werk ze in volgorde af.",
      "In de belevenissen stap je in het verhaal en praat je met Fogg, Passepartout en Fix.",
      "Lees de echte zinnen uit de roman met woordhulp; schrijf je dagboek in het Reisatelier.",
      "Verdien veren en kijk op de Ranglijst. Bij 📋 Klaswerk vind je de planning en lever je in."
    ]
  },

  /* ---------------------------------------------------------------- CAMUS */
  camus: {
    eindTitel: "Schrijf een dag uit je leven in de stijl van Camus",
    eindTaak: "Aan het eind schrijf jij in het Frans een korte tekst over één dag of één moment uit je eigen leven — zoals Albert Camus het in L'Étranger zou doen: in de ik-vorm, in korte zinnen en in de passé composé, met de zon, de hitte of het geluid om je heen. En met één moment waarop jij anders reageerde dan de anderen van je verwachtten.",
    eisen: [
      "Je tekst begint met een dag of moment (bijv. « Aujourd'hui, … »).",
      "Je schrijft in de ik-vorm en in de passé composé, in korte zinnen.",
      "Je beschrijft minstens één zintuig: wat je ziet, hoort of voelt.",
      "Er is een moment waarop jij anders reageert dan de groep verwacht (« Tout le monde …, mais moi, je … »).",
      "Je schrijft ± 80–100 woorden in het Frans.",
      "Je legt één keer een link met de wereld van Camus: Meursault, Alger, de zee of de zon van Algerije (bijv. « Comme Meursault, … »)."
    ],
    voorbeeld: {
      titel: "Voorbeeld: « Aujourd'hui, la fête de ma cousine »",
      tekst: "Aujourd'hui, j'ai pris le bus pour aller chez ma tante. Il faisait chaud. Dans le bus, une femme parlait au téléphone. Je n'ai rien dit.\nDans le jardin, tout le monde dansait et riait. Moi, comme Meursault sur la plage d'Alger, j'ai regardé le soleil. Ma tante m'a demandé : « Tu ne danses pas ? » J'ai dit non. Elle n'a pas compris. Ça m'était égal.\nLe soleil brûlait mes bras. Le soir, je suis rentré. J'étais fatigué, mais calme.",
      link: "",
      uitleg: "Waarom is dit goed? Begint met « Aujourd'hui » · korte zinnen · passé composé · zintuigen (warmte, de zon op je armen) · het étranger-moment (iedereen danst, hij kijkt naar de zon) · een link met Camus (« comme Meursault sur la plage d'Alger ») · weinig uitleg. Dit is een voorbeeld: jij kiest je eigen dag en je eigen moment."
    },
    route: {
      ca1: "Je leert wie Albert Camus was: een arme jongen uit Algiers die de Nobelprijs won.",
      ca2: "Je beleeft het Algiers van 1942 — zon, zee, twee werelden — en verzamelt details voor je eigen tekst.",
      ca3: "Je leest het begin van L'Étranger (naverteld) en ziet hoe Meursault anders reageert dan anderen verwachten: het hart van jouw tekst.",
      ca3b: "Je leest als een schrijver: korte zinnen, passé composé en de zon als personage — de stijl die jij straks gebruikt.",
      ca4: "Je volgt het proces en ontdekt de grote vraag: wie is hier de vreemdeling?",
      ca5: "Je bekijkt een voorbeeld, schrijft je eigen tekst in het Schrijfatelier en krijgt feedback van de leescommissie.",
      ca6: "Je publiceert je tekst, kijkt terug en haalt je certificaat."
    },
    app: [
      "Open de Leerreis: daar staan alle hoofdstukken. Werk ze in volgorde af.",
      "In de belevenissen ontdek je Algiers met Camus zelf als gids.",
      "Lees het verhaal van L'Étranger (naverteld in eenvoudig Frans) met woordhulp; schrijf je tekst in het Schrijfatelier.",
      "Verdien veren en kijk op de Ranglijst. Bij 📋 Klaswerk vind je de planning en lever je in."
    ]
  },

  /* ---------------------------------------------------------- MONTESQUIEU */
  montesquieu: {
    eindTitel: "Schrijf je eigen « lettre persane » in het Frans",
    eindTaak: "Aan het eind doe jij wat Montesquieu deed: je kijkt met de ogen van een buitenstaander naar iets heel gewoons in jouw wereld — school, de stad, sociale media — en laat zien hoe vreemd het eigenlijk is. Je schrijft een brief in het Frans van een bezoeker aan een vriend thuis.",
    eisen: [
      "Je brief heeft een aanhef aan een vriend en een afsluiting met plaats en datum.",
      "Je beschrijft iets gewoons uit jouw wereld alsof je het voor het eerst ziet.",
      "Je laat met humor of verbazing zien wat daar vreemd aan is (kritiek met een « vreemde blik »).",
      "Je schrijft ± 100 woorden in het Frans, in de tegenwoordige tijd.",
      "Je gebruikt woorden uit de Banque de mots en uit de brieven van Montesquieu."
    ],
    voorbeeld: {
      titel: "Voorbeeld: een « lettre persane » van nu",
      tekst: "Rica à son ami Ibben, à Smyrne.\n\nMon cher Ibben,\nJe suis aux Pays-Bas depuis un mois. Les gens ici sont très étranges. Partout — dans le train, dans la rue et même à table — ils regardent un petit miroir noir qu'ils tiennent dans la main. Ils ne se parlent presque pas, mais ils envoient des messages à des amis qui sont très loin. Ils ont parfois mille « amis », et pourtant ils sont seuls.\nLe matin, les jeunes vont dans une grande maison qu'on appelle « l'école ». Quand une cloche sonne, ils courent tous vers la porte, comme des oiseaux libérés.\nJe t'écrirai bientôt d'autres choses étonnantes.\n\nDe Groningue, le 12 de la lune de Saphar, 2026.",
      link: "",
      uitleg: "Waarom is dit goed? Aanhef en slot met plaats en datum · iets gewoons met vreemde ogen (de smartphone = « un petit miroir noir ») · kritiek met ironie (« mille amis, et pourtant ils sont seuls ») · een vergelijking met « comme ». Dit is een voorbeeld: jij kiest zelf wat je met « vreemde ogen » bekijkt."
    },
    route: {
      mo1: "Je leert wie Montesquieu was en waarom hij zijn kritiek in brieven van Perzen verstopte.",
      mo2: "Je leest de beroemdste brief en ziet hoe een buitenstaander de Parijzenaars bekijkt — precies wat jij straks doet.",
      mo3: "Je ontdekt hoe Rica met humor en ironie kritiek geeft: de toon van jouw brief.",
      mo3b: "Je beleeft het Parijs van de Verlichting — cafés, salons, theater, censuur — en leest de brieven die daarover gaan.",
      mo4: "Je leest over mode en de Troglodieten en verzamelt ideeën: wat is er vreemd aan onze samenleving?",
      mo5: "Je bekijkt een voorbeeld, schrijft je eigen lettre persane in het Brievenatelier en krijgt feedback in het salon van Madame de Lambert.",
      mo6: "Je publiceert je brief, kijkt terug en haalt je certificaat."
    },
    app: [
      "Open de Leerreis: daar staan alle hoofdstukken. Werk ze in volgorde af.",
      "In de belevenissen stap je in de 18e eeuw en praat je met Usbek, Rica en de Parijzenaars.",
      "Lees de echte brieven met woordhulp; schrijf je brief in het Brievenatelier.",
      "Verdien veren en kijk op de Ranglijst. Bij 📋 Klaswerk vind je de planning en lever je in."
    ]
  }
};

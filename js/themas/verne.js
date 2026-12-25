/* =========================================================
   THEMA — Jules Verne · Le Tour du monde en quatre-vingts jours
   Niveau: havo 3 (A1–B1).
   Leesteksten = ORIGINELE fragmenten uit de roman (1872, rechtenvrij), gecontroleerd tegen
   de tekst van de Cité des sciences. Weglatingen staan als […]. Elk fragment heeft ook een
   makkelijkere versie (eigen bewerking).
   ========================================================= */
window.THEMA_PAKKETTEN = window.THEMA_PAKKETTEN || {};
THEMA_PAKKETTEN.verne = {
  id: "verne",
  naam: "Jules Verne — de wereld rond in 80 dagen",
  kort: "Jules Verne",
  emoji: "🎈",
  niveau: "havo 3 (A1–B1)",
  beschrijving: "Reis met Phileas Fogg en Passepartout de wereld rond — met de échte zinnen van Jules Verne: de weddenschap, het vertrek, de olifant Kiouni en de verloren dag. Eindopdracht: je eigen reisdagboek in het Frans.",
  features: { atelier: true, banque: true, groeipad: true, immersive: true },
  auteur: { naam: "Jules Verne (1828–1905)", img: "img/personages/auteur_verne.jpg" },
  gids: { naam: "Passepartout", volledig: "Jean Passepartout", img: "img/gids-verne.svg", emoji: "🎈" },
  badges: {
    v1: { name: "Lezer van Verne", icon: "📚" },
    v2: { name: "Gokker van de Reform Club", icon: "🎩" },
    v2b: { name: "Kenner van 1872", icon: "🚂" },
    v3: { name: "Wereldreiziger", icon: "🌍" },
    v4: { name: "Tijdreiziger", icon: "⏰" },
    v5: { name: "Reisschrijver", icon: "✒️" },
    v6: { name: "Gepubliceerd reisschrijver", icon: "🏆" }
  },
  teksten: {
    titel: "Le Tour du monde en 80 jours — Jules Verne",
    seal: "JV",
    onboardingTitel: "Le Tour du monde<br /><span>en 80 jours</span>",
    ondertitel: "Een leesreis met Jules Verne — Frans · Havo 3",
    welkom: "<em>« Bonjour ! Je m'appelle <strong>Passepartout</strong>. Mon maître, Phileas Fogg, a parié vingt mille livres qu'il peut faire le tour du monde en quatre-vingts jours. Tu viens avec nous ? Dis-moi d'abord qui tu es… »</em>",
    citaat: "« Nous allons faire le tour du monde. » — Jules Verne, Le Tour du monde en quatre-vingts jours (1872)",
    menuTeksten: "📚 Reisteksten",
    menuAtelier: "✒️ Reisatelier",
    klascodeEmoji: "🎈",
    klascodeTitel: "Le Tour du monde en 80 jours",
    kaartIntro: "Reis mee met Phileas Fogg en Passepartout. Voltooi elke etappe om de volgende te ontgrendelen.",
    tekstenKop: "📚 Reisteksten uit de roman",
    tekstenIntro: "Échte zinnen van Jules Verne, met woordhulp. Te moeilijk? Elke tekst heeft een makkelijkere versie. De ✏️ oefenteksten zijn vereenvoudigde stukken uit de roman. Kies je niveau: 🟢 A1, 🟡 A2 of 🔴 B1.",
    tekstKaart: "📖 De tekst (origineel, met Franse woordhulp)",
    quizKop: "❓ Begrijp je de tekst?",
    moraalKop: "💡 Wat is de kern?",
    moraalVraag: "Wat is volgens jou het belangrijkste van deze tekst? Schrijf het eerst zelf op.",
    moraalPh: "Volgens mij gaat deze tekst vooral over…",
    moraalPrefix: "L'essentiel : ",
    moraalVergelijk: "Vergelijk: lijkt jouw samenvatting op deze kern?",
    moraalOnthul: "🔓 Toon de kern",
    moraalSlot: "🔒 Schrijf eerst zelf de kern op",
    doelOptie: "De tekst begrijpen en de kern vinden",
    leesIntro: "📚 Leesroutine: je leest elke tekst in drie fasen. Zo leer je stap voor stap leesstrategieën die je ook bij andere teksten kunt gebruiken.",
    voorkennisPh: "Wat weet je al over reizen, over deze personages of over de 19e eeuw?",
    schemaHint: "Zet de belangrijkste informatie uit de tekst in het schema. Dit helpt je straks bij je eigen reisdagboek.",
    rol: "Reisgenoot van Passepartout",
    certTekst: "met succes de leesreis « Le Tour du monde en 80 jours » heeft voltooid, alle etappes heeft afgerond en de titel verdient van:",
    certTitel: "🌍 Wereldreiziger",
    certOndertekening: "Phileas Fogg & Passepartout",
    certPlaats: "Londres, Reform-Club",
    wereldIntro: "Stap mee aan boord! Passepartout gidst je rond, jij klikt op de gloeiende plekken, praat met de reizigers en verzamelt Franse woorden voor je reisdagboek.",
    bellevenisKlaar: "De Franse woorden die je bewaarde staan in je kit voor als je zelf je reisdagboek schrijft.",
    bewaarTitel: "Bewaar voor mijn reisdagboek",
    bewaardToast: "⭐ Bewaard in jouw reiskit",
    bewaarKort: "bewaar voor je reisdagboek",
    groeiKop: "🌱 Mijn groeipad naar mijn reisdagboek",
    groeiSchrijf: "Reisdagboek schrijven",
    prepKop: "🎯 Mijn voorbereiding",
    kitKop: "⭐ Mijn reiskit",
    terugTeksten: "← Terug naar de reisteksten",
    leesVoor: "🔊 Lees de hele tekst voor",
    geenKlasgenoten: "Nog geen klasgenoten die deze tekst hebben gelezen. Bespreek je sleutelfragmenten met je buurman of buurvrouw.",
    eigenTekst: "reisdagboek",
    atelierPortfolio: "✒️ Mijn reisdagboek (uit het atelier)"
  },
  intro: {
    gids: "Jules Verne était un écrivain français (1828–1905).\nIl a écrit des romans d'aventure : les « Voyages extraordinaires ».\nDans ce livre, Phileas Fogg fait le tour du monde en quatre-vingts jours !",
    opdracht: "Échte zinnen uit de roman lezen in het Frans — met woordhulp en een makkelijkere versie.\nDe route, de weddenschap en de verrassende afloop ontdekken.\nJe eigen reisdagboek schrijven in het Frans.",
    uitleg: "Ga naar de Leerreis — daar zie je alle etappes.\nStap in de belevenissen en praat met Fogg, Passepartout en inspecteur Fix.\nLees de Reisteksten met de leesroutine en schrijf je dagboek in het Reisatelier.\nVerdien veren en bekijk de Ranglijst.",
    chips: [["un voyage", "een reis"], ["le monde", "de wereld"], ["un pari", "een weddenschap"], ["le train", "de trein"], ["le bateau", "de boot"], ["en retard", "te laat"]]
  },
  prepVragen: [
    "Wat heb ik geleerd over Fogg, Passepartout en hun reis?",
    "Welke nieuwe Franse woorden ken ik nu (vervoer, landen, tijd)?",
    "Naar welke plek op de route wil ik in mijn dagboek reizen?",
    "Met welk vervoermiddel reis ik, en wat gaat er mis?",
    "Hoe voel ik me op mijn reis?",
    "Welke zin van Jules Verne vond ik grappig of spannend, en waarom?"
  ],
  banqueBuckets: {},
  feedbackChapters: { ch2: "H2 — Le pari", ch4: "H4 — Le jour perdu", ch6: "H6 — Eindreflectie" },
  videoCategories: [
    { id: "fragmenten", label: "Verfilmingen & voorleesvideo's", desc: "Fragmenten uit « Le Tour du monde en 80 jours ».", icon: "🎬" },
    { id: "uitleg", label: "Uitlegvideo's", desc: "Uitleg over Jules Verne, de route en de datumgrens.", icon: "🎓" },
    { id: "voorbeeld", label: "Voorbeeld-eindproducten", desc: "Voorbeelden van reisdagboeken ter inspiratie.", icon: "⭐" }
  ],
  readPrior: {
    fogg: "Denk aan H1: in welke eeuw speelt het verhaal? Hoe zag een deftige Engelse heer er toen uit?",
    passepartout: "Denk aan H1 en H2: wie is de knecht van Fogg? Waarom zou hij « Passepartout » heten?",
    pari: "Denk aan H2: wat is een weddenschap (un pari)? Hoeveel is 20.000 pond in 1872?",
    depart: "Denk aan de weddenschap: Fogg moet over 80 dagen terug zijn. Wat zou zijn knecht daarvan vinden?",
    elephant: "Denk aan H3: welke landen liggen op de route? Hoe reisde je in 1872 zonder vliegtuig?",
    jour: "Denk aan aardrijkskunde: wat gebeurt er met de tijd als je naar het oosten reist? Ken je de datumgrens?"
  },
  stratVoorbeeld: {
    S: "Passepartout doet het voor bij « Le pari »: « Ik streep « Je parie vingt mille livres » aan, want daar begint het hele avontuur. « Acceptez-vous ? » is minder belangrijk. »",
    Q: "Passepartout bij « Le pari »: « Een zwakke vraag: Heet hij Fogg? (te makkelijk). Een sterke vraag: Waarom rekent Fogg de 80 dagen om in uren en minuten? — dan moet je zijn karakter snappen. »",
    M: "Passepartout bij « Le pari »: « Personages: Fogg, zijn vrienden. Eigenschap: Fogg is precies en kalm. Wil: bewijzen dat het kan. Probleem: 80 dagen is heel kort. Afloop: hij vertrekt dezelfde avond. »"
  },
  vocab: {
    transport: { label: "Vervoer", labelFr: "Les transports", icon: "🚂", words: [
      { fr: "le train", nl: "de trein", emoji: "🚂" }, { fr: "le bateau", nl: "de boot", emoji: "⛴️" }, { fr: "le paquebot", nl: "het passagiersschip", emoji: "🚢" },
      { fr: "l'éléphant", nl: "de olifant", emoji: "🐘" }, { fr: "le traîneau", nl: "de slee", emoji: "🛷" }, { fr: "la voiture", nl: "het rijtuig / de auto", emoji: "🐎" },
      { fr: "à pied", nl: "te voet", emoji: "🚶" }, { fr: "la gare", nl: "het station", emoji: "🚉" }, { fr: "le port", nl: "de haven", emoji: "⚓" }, { fr: "le ballon", nl: "de luchtballon", emoji: "🎈" } ] },
    lieux: { label: "Landen & steden", labelFr: "Pays et villes", icon: "🌍", words: [
      { fr: "Londres", nl: "Londen", emoji: "🇬🇧" }, { fr: "Paris", nl: "Parijs", emoji: "🇫🇷" }, { fr: "l'Égypte (Suez)", nl: "Egypte (Suez)", emoji: "🐪" },
      { fr: "l'Inde (Bombay)", nl: "India (Bombay)", emoji: "🐘" }, { fr: "la Chine (Hong Kong)", nl: "China (Hongkong)", emoji: "🏮" }, { fr: "le Japon (Yokohama)", nl: "Japan (Yokohama)", emoji: "🗻" },
      { fr: "les États-Unis", nl: "de Verenigde Staten", emoji: "🗽" }, { fr: "l'océan", nl: "de oceaan", emoji: "🌊" }, { fr: "la mer", nl: "de zee", emoji: "🌊" }, { fr: "la forêt", nl: "het bos", emoji: "🌴" } ] },
    temps: { label: "Tijd", labelFr: "Le temps", icon: "⏰", words: [
      { fr: "le jour", nl: "de dag", emoji: "📅" }, { fr: "l'heure", nl: "het uur", emoji: "🕐" }, { fr: "la minute", nl: "de minuut", emoji: "⏱️" },
      { fr: "en retard", nl: "te laat", emoji: "⌛" }, { fr: "à l'heure", nl: "op tijd", emoji: "✅" }, { fr: "en avance", nl: "te vroeg", emoji: "⏩" },
      { fr: "la montre", nl: "het horloge", emoji: "⌚" }, { fr: "le calendrier", nl: "de kalender", emoji: "🗓️" }, { fr: "ce soir même", nl: "vanavond nog", emoji: "🌙" }, { fr: "quatre-vingts", nl: "tachtig", emoji: "8️⃣" } ] },
    personnages: { label: "Personen", labelFr: "Les personnages", icon: "🎩", words: [
      { fr: "le gentleman", nl: "de heer", emoji: "🎩" }, { fr: "le domestique", nl: "de knecht", emoji: "🧳" }, { fr: "le détective", nl: "de detective", emoji: "🕵️" },
      { fr: "le voyageur / la voyageuse", nl: "de reiziger", emoji: "🧭" }, { fr: "le capitaine", nl: "de kapitein", emoji: "⚓" }, { fr: "le conducteur", nl: "de conducteur", emoji: "🚂" },
      { fr: "le guide", nl: "de gids", emoji: "🗺️" }, { fr: "la princesse", nl: "de prinses", emoji: "👸" } ] },
    voyage: { label: "Op reis", labelFr: "En voyage", icon: "🧳", words: [
      { fr: "le pari", nl: "de weddenschap", emoji: "🎲" }, { fr: "le sac", nl: "de tas", emoji: "👜" }, { fr: "la valise", nl: "de koffer", emoji: "🧳" },
      { fr: "le billet", nl: "het kaartje", emoji: "🎫" }, { fr: "la carte du monde", nl: "de wereldkaart", emoji: "🗺️" }, { fr: "partir", nl: "vertrekken", emoji: "🛫" },
      { fr: "arriver", nl: "aankomen", emoji: "🛬" }, { fr: "payer", nl: "betalen", emoji: "💷" }, { fr: "le danger", nl: "het gevaar", emoji: "⚠️" }, { fr: "le tour du monde", nl: "de reis rond de wereld", emoji: "🌍" } ] },
    emotions: { label: "Gevoelens & karakter", labelFr: "Les émotions", icon: "😮", words: [
      { fr: "calme", nl: "rustig", emoji: "😌" }, { fr: "impassible", nl: "onverstoorbaar", emoji: "😐" }, { fr: "inquiet / inquiète", nl: "ongerust", emoji: "😟" },
      { fr: "pressé(e)", nl: "gehaast", emoji: "🏃" }, { fr: "surpris(e)", nl: "verbaasd", emoji: "😮" }, { fr: "content(e)", nl: "blij", emoji: "😊" },
      { fr: "fatigué(e)", nl: "moe", emoji: "😴" }, { fr: "avoir peur", nl: "bang zijn", emoji: "😨" }, { fr: "courageux / courageuse", nl: "dapper", emoji: "💪" } ] }
  },
  phrases: [
    { cat: "Begin", fr: "Le … octobre 1872 — …", nl: "… oktober 1872 — … (datum en plaats)" },
    { cat: "Begin", fr: "Aujourd'hui, nous sommes à …", nl: "Vandaag zijn we in …" },
    { cat: "Begin", fr: "Ce matin, nous arrivons à …", nl: "Vanochtend komen we aan in …" },
    { cat: "Onderweg", fr: "Nous prenons le train / le bateau pour …", nl: "We nemen de trein / de boot naar …" },
    { cat: "Onderweg", fr: "Il fait très chaud / froid.", nl: "Het is erg warm / koud." },
    { cat: "Onderweg", fr: "Monsieur Fogg reste calme, comme toujours.", nl: "Meneer Fogg blijft rustig, zoals altijd." },
    { cat: "Probleem", fr: "Tout à coup, le train s'arrête !", nl: "Plotseling stopt de trein!" },
    { cat: "Probleem", fr: "Nous sommes en retard !", nl: "We zijn te laat!" },
    { cat: "Probleem", fr: "Un homme bizarre nous regarde…", nl: "Een vreemde man kijkt naar ons…" },
    { cat: "Gevoel", fr: "J'ai peur d'être en retard.", nl: "Ik ben bang dat we te laat zijn." },
    { cat: "Gevoel", fr: "Je suis content(e) et fatigué(e).", nl: "Ik ben blij en moe." },
    { cat: "Einde", fr: "Demain, nous partons pour …", nl: "Morgen vertrekken we naar …" },
    { cat: "Einde", fr: "Il nous reste … jours !", nl: "We hebben nog … dagen!" },
    { cat: "Einde", fr: "Quelle aventure !", nl: "Wat een avontuur!" }
  ],
  atelier: {
    titel: "✒️ L'Atelier du voyageur — schrijf je eigen reisdagboek",
    intro: "Stel je voor: jij reist mee met Fogg en Passepartout. Kies stap voor stap waar je bent, hoe je reist en wat er gebeurt — en schrijf dan een pagina uit je carnet de voyage in het Frans.",
    dobbelHint: "Even geen idee? Laat het lot een plek, een vervoermiddel en een probleem voor je kiezen.",
    previewKop: "📜 Jouw dagboekpagina tot nu toe",
    stappen: [
      { key: "debut", label: "Datum", titel: "Kies je begin (datum en plaats)", uitleg: "Een reisdagboek begint met een datum en een plaats, bijvoorbeeld « Le 9 octobre 1872 — Suez ».", type: "zin", cat: "Begin", placeholder: "Le … 1872 — …" },
      { key: "lieu", label: "Plek", titel: "Waar ben je?", uitleg: "Kies een plek op de route van Fogg.", type: "chips", bucket: "lieux", max: 1 },
      { key: "transport", label: "Vervoer", titel: "Hoe reis je?", uitleg: "Trein, boot… of misschien een olifant?", type: "chips", bucket: "transport", max: 1 },
      { key: "personnes", label: "Personen", titel: "Wie zijn er bij je?", uitleg: "Fogg, Passepartout, een detective…", type: "chips", bucket: "personnages", max: 2 },
      { key: "probleme", label: "Probleem", titel: "Wat gaat er mis?", uitleg: "Een goed dagboek heeft spanning!", type: "zin", cat: "Probleem" },
      { key: "emotion", label: "Gevoel", titel: "Hoe voel je je?", uitleg: "Kies één of twee gevoelens.", type: "chips", bucket: "emotions", max: 2 },
      { key: "story", label: "Schrijven", titel: "Schrijf je dagboekpagina", uitleg: "Schrijf in het Frans: datum en plaats, hoe je reist, wat er gebeurt, hoe je je voelt. Begin eventueel met je keuzes (knop hieronder).", type: "tekst", placeholder: "Le … 1872 — … Aujourd'hui, nous sommes à … Nous prenons … Tout à coup, … Je suis …" }
    ],
    preview: function (g, ga) {
      const t = [];
      if (g("debut")) t.push(g("debut"));
      if (ga("lieu").length) t.push("Aujourd'hui, nous sommes ici : " + ga("lieu")[0] + ".");
      if (ga("transport").length) t.push(ga("transport")[0] === "à pied" ? "Nous continuons à pied." : "Nous prenons " + ga("transport")[0] + ".");
      if (ga("personnes").length) t.push("Avec moi : " + ga("personnes").join(" et ") + ".");
      if (g("probleme")) t.push(g("probleme"));
      if (ga("emotion").length) t.push("Je suis " + ga("emotion").join(" et ") + ".");
      return t.join("\n");
    },
    voorbeeld: "<p><strong>Le 9 octobre 1872 — Suez</strong><br>Aujourd'hui, nous sommes en Égypte. Il fait très chaud. Nous prenons le paquebot pour Bombay. Monsieur Fogg reste calme, comme toujours, mais moi, j'ai peur d'être en retard ! Un homme bizarre nous regarde… C'est peut-être un détective ? Demain, nous partons pour l'Inde. Quelle aventure !</p>",
    checklist: ["Mijn pagina begint met een datum en een plaats", "Ik noem een vervoermiddel en wat er gebeurt", "Er zit een probleem of verrassing in", "Ik schrijf hoe ik me voel", "Ik heb mijn tekst nog één keer overgelezen"],
    minWords: 40
  },
  commissie: {
    icoon: "🗞️", tekstNaam: "Jouw dagboekpagina",
    intro: ["Welkom bij de redactie van <strong>Le Temps</strong>, de krant waarin Jules Verne zijn verhaal in 1872 in stukjes publiceerde. Je bent geen leerling die een opdracht maakt — je bent een <strong>schrijver die feedback krijgt</strong>.", "Vier lezers bekijken jouw dagboekpagina. Zo ontdek je wat al sterk is en wat je nog beter kunt maken. De pen blijft van jou!"],
    reviewers: [
      { icon: "🖋️", name: "1. Pierre-Jules Hetzel, de uitgever (Parijs, 1872)", sub: "Uitgever van alle boeken van Jules Verne", intro: "Ik kijk of je pagina klaar is om te drukken.",
        checks: [
          { t: "woorden", n: 40, ok: "Je pagina is lang genoeg om in de krant te zetten.", tip: "Schrijf minstens 40 woorden — lezers van het feuilleton willen meer!" },
          { t: "bevat", w: ["1872", "octobre", "novembre", "décembre", "le 2 ", "le 9 ", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], ok: "Je begint met een datum — zoals een echt dagboek.", tip: "Begin met een datum en een plaats, bijvoorbeeld « Le 9 octobre 1872 — Suez »." }
        ] },
      { icon: "🧳", name: "2. Passepartout, je reisgenoot", sub: "Hij was erbij — klopt jouw verhaal?", intro: "Ik wil voelen dat ik weer op reis ben!",
        checks: [
          { t: "bevat", w: ["train", "bateau", "paquebot", "éléphant", "traîneau", "à pied", "gare", "port", "voiture", "chemin de fer", "vapeur"], ok: "Je vertelt hoe je reist.", tip: "Vertel hoe je reist: le train, le paquebot, l'éléphant…" },
          { t: "bevat", w: ["peur", "content", "inquiet", "inquiète", "fatigué", "surpris", "calme", "heureux", "heureuse", "triste", "pressé", "courageux", "courageuse"], ok: "Je schrijft hoe je je voelt.", tip: "Schrijf één zin over je gevoel: « J'ai peur… », « Je suis content(e)… »" }
        ] },
      { icon: "🕵️", name: "3. Inspecteur Fix, de wantrouwige lezer", sub: "Hij leest alles heel nauwkeurig", intro: "Een goed verhaal heeft een geheim of een probleem…",
        checks: [
          { t: "bevat", w: ["tout à coup", "retard", "problème", "danger", "bizarre", "soudain", "mais", "malheureusement", "perdu"], ok: "Er zit spanning of een probleem in je pagina.", tip: "Voeg een probleem of verrassing toe: « Tout à coup… », « Nous sommes en retard ! »" },
          { t: "dialoog", ok: "Je laat iemand praten — dat maakt je pagina levendig.", tip: "Laat een personage iets zeggen tussen « … », bijvoorbeeld Fogg of Fix." }
        ] },
      { icon: "🌍", name: "4. De cultuurlezer van nu", sub: "Kijkt of jouw dagboek echt in 1872 kan spelen", intro: "Ik let op de wereld van toen.",
        checks: [
          { t: "bevat", w: ["suez", "bombay", "calcutta", "hong kong", "hong-kong", "yokohama", "san francisco", "new york", "londres", "canal", "télégra", "vapeur", "inde", "japon", "égypte", "amérique", "chine", "colonie", "journal"], ok: "Je noemt een echte plek of uitvinding uit 1872.", tip: "Noem een echte plek of uitvinding van toen: le canal de Suez, le télégraphe, le paquebot…" }
        ], vraag: "Zou een lezer in 1872 jouw pagina geloven? Staat er iets in dat toen nog niet bestond (een telefoon, een vliegtuig…)?" }
    ],
    extraTip: "Voeg één zin toe met een detail dat alleen in 1872 kon: een gaslantaarn, een telegram, een hoge hoed…"
  },
  immersive: {
    ch1: { title: "De werkkamer van Jules Verne", subtitle: "Amiens · echte foto uit ca. 1894 · Hoofdstuk 1", emoji: "📚", pano: "img/foto/flat_vernekamer.jpg", flat: true, startX: 0.3, ambient: "study",
      attribution: "Echte foto: de werkkamer van Jules Verne in Amiens, ca. 1894 — onbekende fotograaf · Public domain · Wikimedia Commons",
      guide: ["Bonjour ! Ik ben Passepartout. Dit is de échte werkkamer van de man die mij bedacht, Jules Verne — een foto van ruim 130 jaar oud, in zijn huis in Amiens. Sleep over de foto.", "Klik op de gloeiende plekken (❓) en ontdek hoe hij werkte. Maak de opdracht om verder te komen."],
      hotspots: [
        { x: 33, y: 57, ico: "📚", card: { img: "img/foto/ve_illu_04.jpg", title: "Les Voyages extraordinaires", text: "Jules Verne schreef meer dan <strong>60 avonturenromans</strong>: naar de maan, onder de zee, naar het middelpunt van de aarde… Samen heten ze de <em>Voyages extraordinaires</em>.<br><small>📷 Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons</small>", words: [["le roman", "de roman"], ["extraordinaire", "buitengewoon"]], goto: "fables" } },
        { x: 14, y: 50, ico: "✒️", card: { title: "Het bureau", text: "Aan dit bureau bij het raam begon Verne heel vroeg in de ochtend met schrijven. Hij las ook veel kranten en tijdschriften over wetenschap en reizen — zo kwam hij op ideeën.", words: [["écrire", "schrijven"], ["le journal", "de krant"]] } },
        { x: 45, y: 48, ico: "🏠", card: { title: "Het huis in Amiens", img: "img/foto/ve_amiens_huis.jpg", text: "Verne woonde vanaf 1871 in Amiens. In dit huis aan de rue Charles-Dubois woonde hij van <strong>1882</strong> tot 1900. <em>Le Tour du monde</em> (1872) schreef hij dus nog in een eerder huis in dezelfde stad.<br><small>📷 Markus3 (Marc ROUSSEL) · CC BY-SA 3.0 · Wikimedia Commons</small>", words: [["la maison", "het huis"], ["habiter", "wonen"]] } },
        { x: 70, y: 25, ico: "🗺️", card: { title: "De wereldkaart", text: "In 1869 gingen het <strong>Suezkanaal</strong> en de spoorlijn dwars door Amerika open. Daardoor kon je ineens veel sneller rond de wereld reizen. Verne bedacht: zou het in 80 dagen kunnen?", words: [["la carte du monde", "de wereldkaart"], ["le canal", "het kanaal"]] } },
        { x: 20, y: 30, ico: "🌊", card: { title: "Nantes en de zee", text: "Door dit raam keek hij uit over Amiens, maar hij kwam uit een andere stad. Verne werd in <strong>1828</strong> geboren in Nantes, een havenstad. Als kind keek hij naar de grote zeilschepen en droomde hij van verre reizen.", words: [["le port", "de haven"], ["rêver", "dromen"]] } },
        { x: 76, y: 48, ico: "👨‍🦳", type: "character", name: "Pierre-Jules Hetzel, de uitgever", img: "img/personages/ve_hetzel.jpg", emoji: "👨‍🦳", lines: [
          { text: "Bonjour ! Je suis Hetzel, l'éditeur de Monsieur Verne.", lang: "fr-FR" },
          { text: "Ik publiceer al zijn boeken, met prachtige illustraties. Jongeren in heel Europa lezen ze!", lang: "nl-NL" },
          { text: "Le Tour du monde a d'abord paru dans un journal, chapitre par chapitre.", lang: "fr-FR" },
          { text: "Lezers wachtten elke dag op het volgende stukje — sommigen dachten zelfs dat de reis écht gebeurde!", lang: "nl-NL" } ] },
        { x: 88, y: 70, ico: "❓", type: "task", quiz: { q: "In welke stad werd Jules Verne geboren?", options: ["Nantes", "Londen", "Amiens"], answer: 0, explain: "Juist! In Nantes, in 1828." } }
      ] },
    ch2: { title: "De Reform Club", subtitle: "Pall Mall, Londen · gravure uit 1867 · Hoofdstuk 2", emoji: "🎩", pano: "img/foto/flat_reformclub.jpg", flat: true, startX: 0.45, ambient: "palace",
      attribution: "Echte gravure: de Reform Club, Pall Mall (C.H. Michael, uit The Life and Works of Sir Charles Barry, 1867) — Public domain · Wikimedia Commons",
      guide: ["Dit is de Reform Club in Pall Mall, Londen — precies zoals hij eruitzag in de tijd van mijn meester. Sleep over de plaat om rond te kijken.", "Binnen, aan een speeltafel, begon alles. Klik op de plekken (❓) en praat met meneer Fogg en zijn clubvrienden."],
      hotspots: [
        { x: 40, y: 30, ico: "🏛️", card: { title: "Le Reform Club", text: "Een deftige herenclub, gebouwd in 1841 door architect Charles Barry. Fogg komt hier elke dag: hij eet, leest de krant en speelt whist — altijd op hetzelfde uur.", words: [["le club", "de club"], ["chaque jour", "elke dag"]] } },
        { x: 37, y: 56, ico: "🕰️", card: { title: "La pendule", img: "img/foto/ve_reform_club.jpg", text: "Fogg moet terug zijn « le samedi 21 décembre, à huit heures quarante-cinq du soir ». Die tijd is heel belangrijk!<br><small>📷 alexander williams · CC BY-SA 3.0 · Wikimedia Commons</small>", words: [["la pendule", "de klok"], ["huit heures quarante-cinq", "kwart voor negen"]] } },
        { x: 56, y: 62, ico: "🎩", type: "character", name: "Phileas Fogg", img: "img/personages/ve_fogg.jpg", emoji: "🎩", lines: [
          { text: "Un bon Anglais ne plaisante jamais, quand il s'agit d'une chose aussi sérieuse qu'un pari.", lang: "fr-FR" },
          { text: "Ik wed twintigduizend pond dat ik de wereld rondreis in tachtig dagen — of minder.", lang: "nl-NL" },
          { text: "Le train de Douvres part à huit heures quarante-cinq. Je le prendrai.", lang: "fr-FR" } ] },
        { x: 66, y: 62, ico: "🃏", type: "character", name: "Monsieur Stuart, een clubvriend", img: "img/personages/ve_stuart.jpg", emoji: "🃏", lines: [
          { text: "Quatre-vingts jours ? Impossible !", lang: "fr-FR" },
          { text: "Er kan van alles misgaan: stormen, ongelukken, vertraging… Fogg is gek!", lang: "nl-NL" },
          { text: "Ce soir même ? Vraiment ?", lang: "fr-FR" } ] },
        { x: 14, y: 48, ico: "🗺️", card: { title: "De berekening", text: "In de krant staat een berekening: Londen → Suez → Bombay → Calcutta → Hongkong → Yokohama → San Francisco → New York → Londen = <strong>80 dagen</strong>.", words: [["le calcul", "de berekening"], ["le journal", "de krant"]] } },
        { x: 82, y: 72, ico: "📰", card: { title: "Le Morning Chronicle", text: "De krant meldt ook een bankroof: 55.000 pond gestolen uit de Bank van Engeland! Daarom zal een detective later denken dat Fogg de dief is…", words: [["le vol", "de diefstal"], ["la banque", "de bank"]] } },
        { x: 88, y: 45, ico: "❓", type: "task", quiz: { q: "Hoeveel geld zet Fogg in op de weddenschap?", options: ["Vingt mille livres (20.000 pond)", "Quatre-vingts livres", "Deux mille livres"], answer: 0, explain: "Juist! « Je parie vingt mille livres »." } }
      ] },
    ch3: { title: "In het oerwoud van India", subtitle: "Tussen Bombay en Calcutta · Hoofdstuk 3 · 360°", emoji: "🐘", pano: "img/pano/bos360.jpg", ambient: "forest",
      attribution: "Echte 360°-foto — NRCS (publiek domein)",
      guide: ["Oei… de trein staat stil midden in het oerwoud! Sleep met je muis om rond te kijken.", "De spoorlijn is niet af. Hoe komen we nu verder? Klik op de plekken (❓)."],
      hotspots: [
        { yaw: 100, pitch: -12, ico: "🚂", card: { title: "« Les voyageurs descendent ici. »", text: "Plotseling stopt de trein. De conducteur roept: « Les voyageurs descendent ici. » De spoorlijn is nog niet klaar!", words: [["descendre", "uitstappen"], ["le chemin de fer", "de spoorweg"]] } },
        { yaw: 40, pitch: -16, ico: "🛤️", card: { title: "Het einde van de rails", text: "« Il n'était que trop vrai que les travaux du chemin de fer s'arrêtaient à ce point. » Er ligt nog vijftig mijl géén spoor.", words: [["les travaux", "de werkzaamheden"], ["s'arrêter", "ophouden"]] } },
        { yaw: -30, pitch: -12, ico: "🐘", type: "character", name: "Kiouni, de olifant", img: "img/personages/ve_kiouni.jpg", emoji: "🐘", lines: [
          { text: "Prrrrrr ! Je m'appelle Kiouni.", lang: "fr-FR" },
          { text: "Meneer Fogg betaalde maar liefst tweeduizend pond voor mij. Een prachtige prijs, vindt Passepartout!", lang: "nl-NL" },
          { text: "Je suis rapide. Montez sur mon dos !", lang: "fr-FR" } ] },
        { yaw: 10, pitch: -14, ico: "🧳", type: "character", name: "Passepartout", img: "img/personages/ve_passepartout.jpg", emoji: "🧳", lines: [
          { text: "Monsieur, je crois que j'ai trouvé un moyen de transport.", lang: "fr-FR" },
          { text: "Een olifant! Van een Indiër, honderd passen hier vandaan.", lang: "nl-NL" },
          { text: "Par mes babouches, voilà qui met à un beau prix la viande d'éléphant !", lang: "fr-FR" } ] },
        { yaw: -80, pitch: -12, ico: "👳", type: "character", name: "De Parsi-gids", img: "img/personages/ve_gids.jpg", emoji: "👳", lines: [
          { text: "Ik ken de weg door het bos. Ik breng jullie naar Allahabad, waar de trein weer rijdt.", lang: "nl-NL" },
          { text: "Suivez-moi. La forêt est grande, mais je connais le chemin.", lang: "fr-FR" } ] },
        { yaw: -120, pitch: -6, ico: "🛕", card: { img: "img/foto/ve_illu_21.jpg", title: "De tempel en Aouda", text: "Onderweg redden Fogg en Passepartout een jonge vrouw, <strong>Aouda</strong>, die in gevaar is. Ze reist verder met hen mee.<br><small>📷 Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons</small>", words: [["le temple", "de tempel"], ["sauver", "redden"]] } },
        { yaw: 160, pitch: -10, ico: "❓", type: "task", quiz: { q: "Hoeveel betaalt Fogg voor de olifant?", options: ["Deux mille livres (2000 pond)", "Vingt livres", "Rien — hij krijgt hem cadeau"], answer: 0, explain: "« A deux mille livres, l'Indien se rendit. »" } }
      ] },
    ch4: { title: "Door de Amerikaanse prairie", subtitle: "San Francisco → New York · Hoofdstuk 4 · 360°", emoji: "🚂", pano: "img/pano/pano_meadow.jpg", ambient: "village",
      attribution: "Sfeer-360°: grasvlakte — Sergej Majboroda (Poly Haven) · CC0",
      guide: ["We zijn in Amerika! De trein rijdt dwars door de prairie naar New York. Sleep met je muis om rond te kijken.", "Elke dag telt. Klik op de plekken (❓) — en let op de tijd!"],
      hotspots: [
        { yaw: 0, pitch: -10, ico: "🚂", card: { title: "De spoorlijn door Amerika", img: "img/foto/ve_illu_42.jpg", text: "Sinds 1869 rijdt er een trein van San Francisco naar het oosten. Zonder deze spoorlijn was de reis in 80 dagen onmogelijk geweest.<br><small>📷 Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons</small>", words: [["le train", "de trein"], ["traverser", "oversteken"]] } },
        { yaw: -60, pitch: -12, ico: "🦬", card: { title: "Les bisons", text: "Onderweg moet de trein uren wachten: een enorme kudde bizons steekt het spoor over!", words: [["le bison", "de bizon"], ["attendre", "wachten"]] } },
        { yaw: -120, pitch: 2, ico: "🏔️", card: { title: "De bergen", text: "De trein klimt over de Rocky Mountains. Het is koud, en er ligt sneeuw.", words: [["la montagne", "de berg"], ["la neige", "de sneeuw"]] } },
        { yaw: 90, pitch: -4, ico: "🕵️", type: "character", name: "Inspecteur Fix", img: "img/personages/ve_fix.jpg", emoji: "🕵️", lines: [
          { text: "Je suis Fix, détective de la police anglaise.", lang: "fr-FR" },
          { text: "Ik volg Fogg al sinds Suez. Ik denk dat hij de bankrover is!", lang: "nl-NL" },
          { text: "En Angleterre, je pourrai enfin l'arrêter…", lang: "fr-FR" },
          { text: "Maar… wat als ik me vergis? Hm.", lang: "nl-NL" } ] },
        { yaw: 40, pitch: -15, ico: "⌚", card: { title: "La montre de Passepartout", text: "Passepartout weigert zijn horloge te verzetten. Het loopt dus steeds meer uren « verkeerd » — volgens hem zit de rest van de wereld fout!", words: [["la montre", "het horloge"], ["retarder", "achterlopen"]] } },
        { yaw: 150, pitch: -6, ico: "❓", type: "task", quiz: { q: "Waarom volgt inspecteur Fix de reizigers?", options: ["Hij denkt dat Fogg de bankrover is", "Hij wil ook de wereld rond", "Hij is Foggs broer"], answer: 0, explain: "Juist! Fix verdenkt Fogg van de bankroof." } }
      ] },
    ch5: { title: "Aan het water: mijn reisdagboek", subtitle: "Onder dak, met uitzicht op het water · Hoofdstuk 5 · 360°", emoji: "⛴️", pano: "img/pano/pano_lake.jpg", ambient: "village",
      attribution: "Sfeer-360°: overdekt dek aan het water — Igors Jefimovs · CC BY-SA 4.0 · Wikimedia Commons",
      guide: ["Even rust aan het water, onder een houten dak. Hier wachten we op de volgende boot. Sleep met je muis om rond te kijken.", "Hier, aan dek, schrijf ik mijn reisdagboek. Klik op de plekken (❓) — en schrijf dan je eigen pagina!"],
      hotspots: [
        { yaw: -40, pitch: 12, ico: "💨", card: { title: "Le paquebot", img: "img/foto/ve_illu_13.jpg", text: "Grote stoomschepen brengen de reizigers over de oceaan. Fogg betaalt de kapiteins soms extra, zodat ze sneller varen.<br><small>📷 Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons</small>", words: [["le paquebot", "het passagiersschip"], ["la vapeur", "de stoom"]] } },
        { yaw: 100, pitch: -2, ico: "🐪", card: { title: "Suez", text: "Het nieuwe Suezkanaal (1869) verbindt de Middellandse Zee met de Rode Zee. Hier zag inspecteur Fix Fogg voor het eerst.", words: [["le canal", "het kanaal"], ["le désert", "de woestijn"]] } },
        { yaw: -110, pitch: -4, ico: "🕵️", type: "character", name: "Inspecteur Fix", img: "img/personages/ve_fix.jpg", emoji: "🕵️", lines: [
          { text: "Cet homme se nommait Fix, et c'était un de ces « détectives » anglais…", lang: "fr-FR" },
          { text: "Dat ben ik! Ik controleer alle reizigers die langs Suez komen.", lang: "nl-NL" } ] },
        { yaw: 20, pitch: -6, ico: "🧳", type: "character", name: "Passepartout", img: "img/personages/ve_passepartout.jpg", emoji: "🧳", lines: [
          { text: "J'ai été chanteur, écuyer dans un cirque, professeur de gymnastique, pompier…", lang: "fr-FR" },
          { text: "En nu reis ik de wereld rond! Schrijf jij ook in je dagboek wat je meemaakt?", lang: "nl-NL" },
          { text: "N'oublie pas : la date, le lieu, et ce que tu ressens !", lang: "fr-FR" } ] },
        { yaw: 125, pitch: -14, ico: "📓", card: { title: "Le carnet de voyage", text: "Klaar om zelf te schrijven? Ga naar het reisatelier en schrijf een pagina uit je eigen reisdagboek.", words: [["le carnet de voyage", "het reisdagboek"], ["écrire", "schrijven"]], goto: "atelier" } },
        { yaw: 165, pitch: -8, ico: "❓", type: "task", quiz: { q: "Waarmee begint een goede dagboekpagina?", options: ["Met een datum en een plaats", "Met « Il était une fois »", "Met het einde"], answer: 0, explain: "Juist! Bijvoorbeeld: « Le 9 octobre 1872 — Suez »." } }
      ] }
  },
  chapters: [
    {
      id: "ve1", num: 1, badge: "v1", emoji: "📚", title: "Qui est Jules Verne ?", subtitle: "De schrijver van de buitengewone reizen",
      goal: "Maak kennis met Jules Verne en zijn tijd: de 19e eeuw van stoomtreinen en stoomschepen.",
      steps: [
        { type: "narrative", title: "Bonjour, voyageur !",
          jean: ["Bonjour ! Ik ben <strong>Passepartout</strong>, de Franse knecht van de Engelse heer <strong>Phileas Fogg</strong>.",
                 "Wij zijn personages uit een boek van <strong>Jules Verne</strong>: <em>Le Tour du monde en quatre-vingts jours</em> (1872). Zo begint het boek — dit zijn zijn échte woorden:"],
          readText: "<p class=\"read-label\">📜 <em>Jules Verne — Le Tour du monde en quatre-vingts jours (1872), de eerste zin</em></p><blockquote class=\"read-quote\">« En l'année 1872, la maison portant le numéro 7 de Saville-row, Burlington Gardens […], était habitée par Phileas Fogg, esq., l'un des membres les plus singuliers et les plus remarqués du Reform-Club de Londres […]. »</blockquote><p class=\"read-label\">🔑 <em>en l'année</em> = in het jaar · <em>était habitée par</em> = werd bewoond door · <em>les membres</em> = de leden · <em>singulier</em> = eigenaardig</p>",
          readTextSimple: "<blockquote class=\"read-quote\">En 1872, Phileas Fogg habite à Londres.<br>Sa maison est au numéro 7 de Saville-row.<br>Il est membre du Reform-Club.<br>C'est un homme très spécial.</blockquote>",
          check: [
            { v: "In welk jaar begint het verhaal?", options: ["1872", "1828", "1905"], correct: 0 },
            { v: "Van welke club is Fogg lid?", options: ["De Reform-Club", "Een voetbalclub", "Een reisclub"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — Amiens, 1872", "intro": "Je stapt binnen in het huis van Jules Verne in Amiens. Jij bent de jongen of het meisje dat elke ochtend de kranten brengt. Vandaag gebeurt er iets bijzonders…", "start": "a", "nodes": {"a": {"place": "Amiens, 1872", "img": "img/foto/ve_amiens_huis.jpg", "cap": "Het huis van Jules Verne in Amiens met het torentje — hier woonde hij vanaf 1882; nu een museum. — Beeld: Markus3 (Marc ROUSSEL) · CC BY-SA 3.0 · Wikimedia Commons", "text": "Het is zes uur 's ochtends en nog donker. Op de bovenverdieping brandt al licht: meneer Verne schrijft elke dag vanaf vijf uur 's ochtends, vóór het ontbijt. Jij hebt een stapel kranten onder je arm.", "woorden": [["le journal", "de krant"], ["le matin", "de ochtend"]], "choices": [{"label": "🗞️ De kranten naar boven brengen", "goto": "b"}]}, "b": {"place": "De werkkamer", "img": "img/foto/ve_werkkamer.jpg", "cap": "De vliegmachine in het torentje van het Jules Verne-huis in Amiens. — Beeld: Pierre André · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Jules Verne", "img": "img/personages/auteur_verne.jpg", "emoji": "✒️"}, "fr": "Ah, merci ! Pose les journaux ici. Regarde cet article…", "nl": "Ah, dank je! Leg de kranten hier. Kijk eens naar dit artikel…", "text": "Hij wijst op een krantenbericht: met het nieuwe <strong>Suezkanaal</strong> en de nieuwe spoorlijnen in India en Amerika kun je in theorie de wereld rond in <strong>80 dagen</strong>.", "choices": [{"label": "« C'est impossible ! »", "goto": "c"}, {"label": "« Ce serait une belle aventure ! »", "goto": "c2"}]}, "c": {"place": "De werkkamer", "speaker": {"name": "Jules Verne", "img": "img/personages/auteur_verne.jpg", "emoji": "✒️"}, "fr": "Impossible ? C'est exactement ce que diront ses amis… Et c'est pour ça qu'il va parier !", "nl": "Onmogelijk? Dat zeggen zijn vrienden ook… En daarom gaat hij wedden!", "choices": [{"label": "« Qui ? »", "goto": "d"}]}, "c2": {"place": "De werkkamer", "speaker": {"name": "Jules Verne", "img": "img/personages/auteur_verne.jpg", "emoji": "✒️"}, "fr": "Oui ! Et j'ai déjà mon héros : un Anglais très calme, très précis…", "nl": "Ja! En ik heb mijn held al: een heel kalme, heel precieze Engelsman…", "choices": [{"label": "« Comment s'appelle-t-il ? »", "goto": "d"}]}, "d": {"place": "De werkkamer", "text": "Verne pakt een vel papier en schrijft in grote letters: <strong>PHILEAS FOGG</strong>. Eronder: <em>et son domestique français, Passepartout</em>.", "speaker": {"name": "Hetzel, de uitgever", "img": "img/personages/ve_hetzel.jpg"}, "fr": "Mon cher Verne, l'histoire paraîtra d'abord dans le journal « Le Temps ». Après, je publierai le livre !", "nl": "Beste Verne, het verhaal verschijnt eerst in de krant Le Temps. Daarna geef ik het boek uit!", "vraag": {"q": "Hoe lazen mensen het verhaal in 1872 voor het eerst?", "options": ["Elke dag een stukje in de krant", "Als film in de bioscoop", "Op een e-reader"], "answer": 0, "explain": "Als feuilleton in Le Temps — lezers wachtten elke dag op het vervolg.", "goto": "e"}, "img": "img/foto/ve_illu_04.jpg", "cap": "Phileas Fogg, zoals hij in het eerste boek uit 1872 werd getekend. — Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons"}, "e": {"place": "Amiens, eind 1872", "text": "Weken later staan er overal mensen met de krant in hun hand. Volgens de verhalen dachten sommige lezers zelfs dat de reis écht gebeurde, en werd er geld op Fogg gewed! Nu stap jij zelf in het verhaal…", "end": true}}},
        { type: "tour", title: "Belevenis — Rond de wereld in vijf beelden", intro: "Volg de route van Fogg en Passepartout. Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/ve_amiens_huis.jpg", name: "1. De werkkamer van Verne", fr: "le bureau de l'écrivain", text: "Jules Verne (1828–1905) schreef meer dan 60 avonturenromans: de <em>Voyages extraordinaires</em>.", fact: "Het boek verscheen eerst als feuilleton in de krant Le Temps (1872). · Beeld: Markus3 (Marc ROUSSEL) · CC BY-SA 3.0 · Wikimedia Commons" },
            { img: "img/foto/ve_reform_club.jpg", name: "2. De Reform Club, Londen", fr: "le Reform-Club", text: "Op 2 oktober 1872 gaat Fogg een weddenschap aan: 20.000 pond dat hij in 80 dagen de wereld rondreist.", fact: "De Reform Club bestaat echt, aan Pall Mall in Londen. · Beeld: alexander williams · CC BY-SA 3.0 · Wikimedia Commons" },
            { img: "img/foto/ve_illu_13.jpg", name: "3. Per stoomschip naar Suez", fr: "le paquebot", text: "Via het nieuwe Suezkanaal vaart Fogg naar India. In Suez begint inspecteur Fix hem te volgen.", fact: "Het Suezkanaal ging in 1869 open. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_18.jpg", name: "4. Op een olifant door India", fr: "à dos d'éléphant", text: "De spoorlijn is niet af! Fogg koopt de olifant Kiouni voor 2000 pond.", fact: "Onderweg redden ze Aouda, die met hen meereist. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_42.jpg", name: "5. Per trein door Amerika", fr: "le chemin de fer", text: "Van San Francisco naar New York, dwars door de prairie en over de bergen.", fact: "Ook deze spoorlijn ging in 1869 open. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" }
          ] },
        { type: "quiz", title: "Quiz — Het leven van Jules Verne", intro: "Kies het juiste antwoord. Elk goed antwoord levert een veer op!",
          questions: [
            { q: "In welke eeuw leefde Jules Verne vooral?", options: ["De 17e eeuw", "De 19e eeuw", "De 21e eeuw"], answer: 1, explain: "Hij leefde van 1828 tot 1905: de eeuw van de stoommachine." },
            { q: "Wat betekent « un voyage »?", options: ["Een reis", "Een boot", "Een boek"], answer: 0, explain: "« un voyage » = een reis. Zijn romans heten « Voyages extraordinaires »." },
            { q: "Welk boek is NIET van Jules Verne?", options: ["Vingt mille lieues sous les mers", "Le Tour du monde en 80 jours", "Les Fables"], answer: 2, explain: "Les Fables zijn van La Fontaine (17e eeuw)." },
            { q: "Waarom noemen mensen Verne soms « de vader van de sciencefiction »?", options: ["Hij bedacht machines en reizen die toen nog niet bestonden", "Hij was uitvinder van het vliegtuig", "Hij schreef alleen over de toekomst van Frankrijk"], answer: 0, explain: "Hij beschreef onderzeeërs en ruimtereizen lang voordat ze echt bestonden." }
          ],
          challenge: [{ q: "Wat betekent « un sous-marin »?", options: ["Een onderzeeër", "Een zeilboot", "Een eiland"], answer: 0, explain: "sous = onder, la mer = de zee → un sous-marin." }] },
        { type: "order", title: "Tijdlijn — Verne en zijn tijd", intro: "Zet de gebeurtenissen in de juiste volgorde, van vroeg naar laat.",
          items: [
            { year: "1828", label: "Jules Verne wordt geboren in Nantes" },
            { year: "1863", label: "Zijn eerste grote succes: « Cinq semaines en ballon »" },
            { year: "1869", label: "Het Suezkanaal en de spoorlijn door Amerika gaan open" },
            { year: "1872", label: "« Le Tour du monde en 80 jours » verschijnt als feuilleton in de krant" },
            { year: "1905", label: "Jules Verne overlijdt in Amiens" }
          ] },
        { type: "reflect", title: "Jouw blik — Reizen toen en nu", intro: "Schrijf je antwoorden op. Gebruik minstens één Frans woord uit dit hoofdstuk.",
          questions: ["Hoe lang zou een reis rond de wereld nu duren, denk je? En hoe reis je dan?", "Naar welk land zou jij het liefst reizen, en waarom?"] }
      ]
    },
    {
      id: "ve2", num: 2, badge: "v2", emoji: "🎩", title: "Le pari", subtitle: "Londen, 2 oktober 1872",
      goal: "Ontdek hoe het avontuur begint: Fogg, Passepartout en de weddenschap in de Reform Club.",
      steps: [
        { type: "narrative", title: "Au Reform-Club",
          jean: ["Mijn meester, Phileas Fogg, is een heel <em>précis</em> man: elke dag doet hij precies hetzelfde, tot op de seconde.",
                 "Maar op <strong>2 oktober 1872</strong> doet hij iets geks: in zijn club gaat hij een weddenschap aan. Lees zijn échte woorden:"],
          readText: "<p class=\"read-label\">📜 <em>Le Tour du monde en quatre-vingts jours, chapitre III</em></p><blockquote class=\"read-quote\">« Je parie vingt mille livres contre qui voudra que je ferai le tour de la terre en quatre-vingts jours ou moins, soit dix-neuf cent vingt heures ou cent quinze mille deux cents minutes. Acceptez-vous ? »</blockquote><p class=\"read-label\">🔑 <em>je parie</em> = ik wed · <em>contre qui voudra</em> = tegen wie maar wil · <em>soit</em> = dat wil zeggen</p>",
          check: [
            { v: "Hoeveel geld zet Fogg in?", options: ["20.000 pond", "80 pond", "2.000 euro"], correct: 0 },
            { v: "Waarom rekent Fogg het om in uren en minuten?", options: ["Hij is heel precies", "Hij kan niet rekenen", "Om indruk te maken op de koning"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — De avond van de weddenschap", "intro": "Londen, 2 oktober 1872. Jij bent een jonge bediende in de deftige Reform Club. Vanavond hoor je een weddenschap die de hele wereld rond zal gaan.", "start": "a", "nodes": {"a": {"place": "Londen · Pall Mall, de Reform Club", "img": "img/foto/ve_reform_club.jpg", "cap": "De saloon van de echte Reform Club in Londen. — Beeld: alexander williams · CC BY-SA 3.0 · Wikimedia Commons", "text": "Kristallen kroonluchters, marmeren zuilen, heren in zwarte jassen. Jij draagt een zilveren dienblad met thee. Aan een kaarttafel zitten zes heren te whisten.", "woorden": [["la table", "de tafel"], ["les cartes", "de kaarten"]], "choices": [{"label": "🫖 Thee brengen aan de kaarttafel", "goto": "b"}]}, "b": {"place": "De kaarttafel", "speaker": {"name": "Monsieur Stuart", "img": "img/personages/ve_stuart.jpg"}, "fr": "Le tour du monde en quatre-vingts jours ? C'est ridicule ! Il faut compter avec les tempêtes, les accidents…", "nl": "De wereld rond in tachtig dagen? Belachelijk! Je moet rekening houden met stormen, ongelukken…", "choices": [{"label": "👀 Kijk naar meneer Fogg", "goto": "c"}]}, "c": {"place": "De kaarttafel", "speaker": {"name": "Phileas Fogg", "img": "img/personages/ve_fogg.jpg"}, "fr": "Tout compris. Je parie vingt mille livres que je le fais.", "nl": "Alles inbegrepen. Ik wed twintigduizend pond dat ik het doe.", "text": "Hij zegt het zonder op te kijken van zijn kaarten. Het wordt doodstil. Jouw kopje rammelt op het schoteltje.", "vraag": {"q": "Hoeveel geld zet Fogg in?", "options": ["20.000 pond — de helft van zijn fortuin", "80 pond", "20 pond"], "answer": 0, "explain": "« vingt mille livres » — een enorm bedrag.", "goto": "d"}, "img": "img/foto/ve_illu_06.jpg", "cap": "De weddenschap in de Reform Club — originele illustratie uit 1872. — Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons"}, "d": {"place": "De kaarttafel", "speaker": {"name": "Monsieur Stuart", "img": "img/personages/ve_stuart.jpg"}, "fr": "Nous acceptons ! Mais quand partez-vous ?", "nl": "We accepteren! Maar wanneer vertrekt u?", "choices": [{"label": "Luister naar Fogg ▶", "goto": "e"}]}, "e": {"place": "De kaarttafel", "speaker": {"name": "Phileas Fogg", "img": "img/personages/ve_fogg.jpg"}, "fr": "Ce soir même. Le train de Douvres part à huit heures quarante-cinq.", "nl": "Vanavond nog. De trein naar Dover vertrekt om kwart voor negen.", "text": "Fogg kijkt op de klok. Hij moet terug zijn op <strong>zaterdag 21 december, om 20.45 uur</strong>, in deze zaal.", "woorden": [["ce soir même", "vanavond nog"], ["partir", "vertrekken"]], "choices": [{"label": "🏃 Volg Fogg naar zijn huis in Saville Row", "goto": "f"}]}, "f": {"place": "Saville Row nr. 7", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "Le tour du monde ! En quatre-vingts jours !", "nl": "De wereld rond! In tachtig dagen!", "text": "Passepartout, de nieuwe knecht, staat met open mond. Hij wilde juist een rustig baantje… Tien minuten later rennen ze met één tas naar het station. In die tas: twintigduizend pond aan bankbiljetten.", "end": true}}},
        { type: "match", title: "Woordenschat — Het begin van de reis", intro: "Koppel het Franse woord aan de Nederlandse vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "le pari", right: "de weddenschap" }, { left: "le domestique", right: "de knecht" }, { left: "le maître", right: "de meester, baas" }, { left: "partir", right: "vertrekken" }, { left: "le tour du monde", right: "de reis rond de wereld" }, { left: "ce soir même", right: "vanavond nog" }] },
        { type: "perspective", title: "Keuzepad — Wie ben jij in het verhaal?", intro: "Kies een personage. Elk personage ziet de reis anders!",
          options: [
            { id: "fogg", label: "🎩 Phileas Fogg", fr: "le gentleman", desc: "Je bent rijk, kalm en altijd op tijd. Je wilt bewijzen dat de reis kan.",
              questions: [{ q: "Waarom ga jij, Fogg, de weddenschap aan?", options: ["Om te bewijzen dat je gelijk hebt", "Omdat je arm bent", "Omdat je wilt verhuizen"], answer: 0, explain: "Fogg gelooft in berekening en precisie: hij wil laten zien dat het kan." }] },
            { id: "passepartout", label: "🧳 Passepartout", fr: "le domestique", desc: "Je bent een vrolijke Fransman en je wilde juist een rustige baan…",
              questions: [{ q: "Waarom koos Passepartout juist voor Fogg als meester?", options: ["Fogg leek de rustigste man van Engeland", "Fogg betaalde het meest", "Ze waren familie"], answer: 0, explain: "« l'homme le plus exact et le plus sédentaire du Royaume-Uni » — hij wilde rust!" }] },
            { id: "fix", label: "🕵️ Inspecteur Fix", fr: "le détective", desc: "Je bent een Engelse detective. Er is een bank beroofd…",
              questions: [{ q: "Waarom volgt inspecteur Fix de reizigers?", options: ["Hij denkt dat Fogg de bankrover is", "Hij is de broer van Fogg", "Hij wil ook wedden"], answer: 0, explain: "Fix denkt dat Fogg met gestolen geld vlucht — en zit hem de hele reis op de hielen." }] }
          ] },
        { type: "quiz", title: "Leesopdracht — Le pari", intro: "Lees het originele fragment in het Frans (met woordhulp) en beantwoord de vragen. Zoek bij elke vraag de zin die je antwoord bewijst.", readFable: "pari",
          summaryNl: "Fogg zegt dat een goede Engelsman nooit grapjes maakt over een weddenschap. Hij wedt 20.000 pond dat hij in 80 dagen of minder de wereld rondreist. Zijn vijf clubvrienden accepteren. Fogg neemt dezelfde avond nog de trein naar Dover, en moet op zaterdag 21 december om kwart voor negen 's avonds terug zijn in de club.",
          questions: [
            { q: "Wie accepteren de weddenschap?", options: ["Vijf vrienden uit de club", "De koningin", "Passepartout"], answer: 0, explain: "« MM. Stuart, Fallentin, Sullivan, Flanagan et Ralph »." },
            { q: "Welke zin laat zien dat Fogg meteen vertrekt?", options: ["« Le train de Douvres part à huit heures quarante-cinq. Je le prendrai. »", "« Nous acceptons »", "« Acceptez-vous ? »"], answer: 0, explain: "Hij neemt de trein van 20.45 uur — dezelfde avond." },
            { q: "Wanneer moet Fogg terug zijn?", options: ["Zaterdag 21 december, 20.45 uur", "Over een jaar", "Op Kerstavond"], answer: 0, explain: "« le samedi 21 décembre, à huit heures quarante-cinq du soir »." }
          ] }
      ]
    },
    {
      id: "ve2b", num: "2b", badge: "v2b", emoji: "🚂", title: "Le monde en 1872", subtitle: "Stoom, telegraaf — en een wereld die kleiner wordt",
      goal: "Beleef de wereld van 1872: ontdek welke uitvindingen een reis in 80 dagen mogelijk maakten — en hoe Europeanen toen naar de rest van de wereld keken.",
      steps: [
        { type: "narrative", title: "Le calcul du Morning Chronicle",
          jean: ["Waarom durft mijn meester te wedden? Omdat de wereld in 1872 ineens <strong>kleiner</strong> is geworden!",
                 "In 1869 gingen het <strong>Suezkanaal</strong> en de spoorlijn dwars door <strong>Amerika</strong> open. De krant de <em>Morning Chronicle</em> rekende uit hoe snel je nu rond de wereld kunt. Dit zijn Vernes échte woorden:"],
          readText: "<p class=\"read-label\">📜 <em>Le Tour du monde en quatre-vingts jours, chapitre III — de berekening in de krant</em></p><blockquote class=\"read-quote\">De Londres à Suez par le Mont-Cenis et Brindisi, railways et paquebots … 7 jours<br>De Suez à Bombay, paquebot … 13 jours<br>De Bombay à Calcutta, railway … 3 jours<br>De Calcutta à Hong-Kong (Chine), paquebot … 13 jours<br>De Hong-Kong à Yokohama (Japon), paquebot … 6 jours<br>De Yokohama à San Francisco, paquebot … 22 jours<br>De San Francisco à New York, railroad … 7 jours<br>De New York à Londres, paquebot et railway … 9 jours<br><strong>Total … 80 jours.</strong></blockquote><p class=\"read-label\">🔑 <em>le paquebot</em> = het passagiersschip · <em>le railway / railroad</em> = de spoorweg (Engels woord in een Franse tekst!) · <em>jours</em> = dagen</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Londres → Suez : train et bateau, 7 jours.<br>Suez → Bombay : bateau, 13 jours.<br>Bombay → Calcutta : train, 3 jours.<br>…<br>New York → Londres : bateau et train, 9 jours.<br><strong>Total : 80 jours.</strong></blockquote>",
          check: [
            { v: "Welke etappe duurt het langst?", options: ["Yokohama → San Francisco (22 dagen)", "Bombay → Calcutta (3 dagen)", "Londen → Suez (7 dagen)"], correct: 0 },
            { v: "Waarom staan er Engelse woorden (railway, railroad) in de Franse tekst?", options: ["Het is een Engelse krant en de techniek kwam uit Engeland en Amerika", "Verne kon geen Frans", "Het is een fout"], correct: 0 }
          ] },
        { type: "verhaal", title: "Tijdreis — Het telegraafkantoor, Londen 1872", intro: "Londen, 3 oktober 1872. Jij bent een jonge telegrambezorger (un petit télégraphiste). De hele stad praat over de gekke weddenschap van meneer Fogg.", start: "a", nodes: {
          a: { place: "Londen · Pall Mall, oktober 1872", img: "img/foto/ve_londen_1870.jpg", cap: "De Reform Club (links) en de Carlton Club aan Pall Mall, Londen, eind 19e eeuw. — Beeld: onbekend · Public domain · Wikimedia Commons", text: "Paardenkoetsen ratelen over de keien. Heren met hoge hoeden lopen naar hun club. Op het telegraafkantoor tikt een toestel: tik-tik-tak. Er komt een bericht binnen voor de Reform Club!", woorden: [["le télégramme", "het telegram"], ["la rue", "de straat"], ["le chapeau haut-de-forme", "de hoge hoed"]], choices: [{ label: "🏃 Breng het telegram meteen weg", goto: "b" }, { label: "📰 Lees eerst snel de krant", goto: "b2" }] },
          b2: { place: "Op straat, bij een krantenjongen", text: "De krantenjongen roept: « Phileas Fogg — le tour du monde en quatre-vingts jours ! » Iedereen koopt de krant. Op de beurs wedden mensen al geld op Fogg: zal hij het halen?", woorden: [["le journal", "de krant"], ["parier", "wedden"]], choices: [{ label: "🏃 Nu snel naar de club!", goto: "b" }] },
          b: { place: "De Reform Club, de hal", speaker: { name: "Monsieur Stuart", img: "img/personages/ve_stuart.jpg" }, fr: "Un télégramme ? Donnez-le-moi ! … Fogg est déjà à Paris. Incroyable !", nl: "Een telegram? Geef maar! … Fogg is al in Parijs. Ongelooflijk!", text: "Meneer Stuart geeft je een muntje. « Met de trein naar Dover, de boot naar Calais en dan weer de trein. In één nacht! »", choices: [{ label: "« Hoe weet u dat zo snel? »", goto: "c" }] },
          c: { place: "De Reform Club", speaker: { name: "De telegrafist", emoji: "📡" }, fr: "Le télégraphe va plus vite que tous les trains du monde.", nl: "De telegraaf gaat sneller dan alle treinen van de wereld.", text: "Sinds 1870 loopt er zelfs een telegraafkabel onder de zee naar India. Een bericht naar Bombay is er in een paar uur — Fogg zelf doet er weken over.", woorden: [["le télégraphe", "de telegraaf"], ["le câble", "de kabel"], ["plus vite que", "sneller dan"]],
            vraag: { q: "Waarom is de telegraaf later in het boek zo belangrijk voor inspecteur Fix?", options: ["Hij kan vanuit Suez een arrestatiebevel vragen in Londen", "Hij kan Fogg ermee bellen", "Hij stuurt er foto's mee"], answer: 0, explain: "Fix telegrafeert vanuit Suez naar de politie in Londen — het bericht reist veel sneller dan Fogg.", goto: "d" } },
          d: { place: "Buiten, op Pall Mall", text: "Je loopt terug door de drukke straat. Treinen, stoomschepen, een kanaal door de woestijn, berichten door een kabel onder de zee… In 1872 wordt de wereld kleiner. En daarom kan meneer Fogg zijn weddenschap wagen.", end: true } } },
        { type: "tour", title: "Belevenis — De machines van de reis", intro: "Welke uitvindingen maakten de reis van Fogg mogelijk? Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/ve_stoomschip.jpg", name: "1. Le bateau à vapeur", fr: "het stoomschip", text: "Stoomschepen varen niet meer op de wind maar op steenkool. Ze varen op vaste dagen, volgens een dienstregeling — daarom kan de krant uitrekenen hoe lang de reis duurt.", fact: "Fogg betaalt kapiteins soms extra om sneller te varen. · Beeld: Lai Afong (jaren 1870) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_13.jpg", name: "2. Le canal de Suez (1869)", fr: "het Suezkanaal", text: "Vroeger moest je om heel Afrika heen varen, of met kamelen door de woestijn. Sinds 1869 vaart een schip in één keer van de Middellandse Zee naar de Rode Zee.", fact: "Het kanaal werd gebouwd door een Franse onderneming, met tienduizenden Egyptische arbeiders. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_18.jpg", name: "3. Le chemin de fer en Inde", fr: "de spoorweg in India", text: "India is in 1872 een kolonie van het Britse Rijk. De Britten bouwen spoorlijnen, vooral voor hun eigen handel en leger. Fogg reist door India, maar hij kijkt bijna nergens naar.", fact: "In het boek bezoekt Fogg Bombay niet eens: hij gaat meteen naar het station. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_42.jpg", name: "4. Le chemin de fer transcontinental (1869)", fr: "de spoorlijn dwars door Amerika", text: "Van San Francisco naar New York in zeven dagen in plaats van maanden met de huifkar. De lijn werd gebouwd door duizenden arbeiders, onder wie veel Chinese en Ierse migranten.", fact: "Voor de inheemse volken van de prairie, zoals de Sioux, betekende de spoorlijn het verlies van hun land. · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" },
            { img: "img/foto/ve_illu_06.jpg", name: "5. Le télégraphe et le journal", fr: "de telegraaf en de krant", text: "Nieuws reist nu per telegraaf. Kranten melden elke etappe van Fogg, en in Londen wordt er op de beurs op hem gewed. De hele wereld kijkt mee — een beetje zoals nu op sociale media.", fact: "Ook Vernes roman verscheen eerst in stukjes in de krant Le Temps (1872). · Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons" }
          ] },
        { type: "fotospeur", title: "Fotospeurtocht — Een straat in Londen", intro: "Dit is Pall Mall, de straat van de Reform Club, eind 19e eeuw. Zoek minstens vijf dingen uit de tijd van Fogg. Klik op de 🔍.",
          img: "img/foto/ve_londen_1870.jpg", credit: "Reform Club and Carlton Club, Pall Mall (1896) — Public domain · Wikimedia Commons", needed: 5,
          spots: [
            { id: "porte", x: 13, y: 60, label: "De ingang van de Reform Club", fr: "l'entrée du club", text: "Hier stapte Fogg elke dag om half twaalf naar binnen — en op 21 december om kwart voor negen 's avonds." },
            { id: "lampe", x: 9, y: 57, label: "Een gaslantaarn", fr: "le réverbère à gaz", text: "Elektrisch licht op straat bestond nog niet. Elke avond stak een lantaarnopsteker de gaslampen aan." },
            { id: "carlton", x: 72, y: 45, label: "De Carlton Club", fr: "un autre club", text: "Pall Mall stond vol herenclubs. Vrouwen mochten er niet in — een club was een wereld voor rijke mannen." },
            { id: "fiacre", x: 92, y: 72, label: "Een koetsier met zijn rijtuig", fr: "le fiacre et le cocher", text: "De taxi van 1872: een rijtuig met een paard. Passepartout neemt er een naar het station Charing Cross." },
            { id: "charrette", x: 59, y: 78, label: "Een huifkar", fr: "la charrette", text: "Goederen gingen met paard en wagen door de stad. Auto's bestonden nog niet." },
            { id: "chapeau", x: 35, y: 82, label: "Heren met een hoge hoed", fr: "le chapeau haut-de-forme", text: "Een echte gentleman, zoals Fogg, ging nooit zonder hoge hoed de straat op." },
            { id: "robe", x: 76, y: 83, label: "Een vrouw in een lange jurk", fr: "la robe longue", text: "Vrouwen droegen lange, wijde jurken tot op de grond." }
          ] },
        { type: "perspective", title: "Keuzepad — Wie ben jij in 1872?", intro: "Niet iedereen beleefde de « kleinere wereld » op dezelfde manier. Kies een persoon en kijk door zijn of haar ogen.",
          options: [
            { id: "tel", label: "📡 Telegrafiste in Londen", fr: "la télégraphiste", desc: "Je werkt op het telegraafkantoor. Elke dag tik je berichten uit de hele wereld.",
              questions: [{ q: "Wat verandert de telegraaf voor jou?", options: ["Nieuws van ver weg is er binnen een paar uur", "Brieven worden langzamer", "Je hoeft niet meer te lezen"], answer: 0, explain: "Voor het eerst reist nieuws veel sneller dan mensen." }] },
            { id: "rail", label: "👷 Spoorwegarbeider in Amerika", fr: "l'ouvrier du chemin de fer", desc: "Je komt uit China en je hebt maandenlang rails gelegd in de bergen, in de sneeuw.",
              questions: [{ q: "Wie zie je níet in het boek van Verne, maar was wel heel belangrijk?", options: ["De arbeiders die de spoorlijnen bouwden", "De kapitein van de boot", "Fogg zelf"], answer: 0, explain: "Fogg reist in een comfortabele trein; de mensen die de lijn met zwaar en gevaarlijk werk bouwden, blijven onzichtbaar." }] },
            { id: "bombay", label: "🏙️ Inwoner van Bombay", fr: "un habitant de Bombay", desc: "Je woont in Bombay, een grote stad in India. Je land wordt bestuurd door de Britten.",
              questions: [{ q: "Fogg gaat in Bombay meteen naar het station en bekijkt niets. Wat vind jij daarvan?", options: ["Hij ziet mijn land alleen als een etappe, niet als een plek met mensen en cultuur", "Hij is erg geïnteresseerd in India", "Hij woont zelf in Bombay"], answer: 0, explain: "Veel Europese reizigers keken toen zo naar landen buiten Europa. Verne laat het met humor zien: Fogg reist om de wereld, maar ziet er bijna niets van." }] }
          ] },
        { type: "match", title: "Woordenschat — De wereld van 1872", intro: "Koppel het Franse woord aan de Nederlandse vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "le bateau à vapeur", right: "het stoomschip" }, { left: "le canal", right: "het kanaal" }, { left: "le chemin de fer", right: "de spoorweg" }, { left: "le télégraphe", right: "de telegraaf" }, { left: "le journal", right: "de krant" }, { left: "la colonie", right: "de kolonie" }] },
        { type: "quiz", title: "Leesopdracht — Le détective Fix à Suez", intro: "Lees de oefentekst (naar hoofdstuk VI van de roman) en beantwoord de vragen. Let op wat je nu weet over de wereld van 1872!", readFable: "oef_suez",
          summaryNl: "In de haven van Suez wacht detective Fix op het schip de Mongolia. Hij zoekt de dief die 55.000 pond uit de Bank van Engeland stal. Als Passepartout hem de weg vraagt en het paspoort van zijn meester laat zien, denkt Fix dat hij de dief heeft gevonden.",
          questions: [
            { q: "Waarom komt de Mongolia langs Suez?", options: ["Sinds 1869 is er het Suezkanaal naar India", "Suez ligt in Engeland", "De boot moet daar kolen laden voor Amerika"], answer: 0, explain: "Door het nieuwe kanaal is Suez de snelle weg van Europa naar India." },
            { q: "Hoe kan Fix vanuit Suez snel contact opnemen met Londen?", options: ["Met de telegraaf", "Met een brief per boot", "Met de telefoon"], answer: 0, explain: "De telefoon bestond nog niet (1876). Fix gebruikt de telegraaf." },
            { q: "Welke zin laat zien dat Fix op de buitenkant oordeelt?", options: ["« les grands voleurs ressemblent toujours à d'honnêtes gens »", "« Le consul doute »", "« la Mongolia doit arriver ce matin »"], answer: 0, explain: "Fix vindt juist dat een eerlijk uiterlijk verdacht is!" }
          ] },
        { type: "reflect", title: "Jouw blik — Een kleinere wereld", intro: "Koppel de cultuur van 1872 aan het boek en aan jezelf. Gebruik minstens één Frans woord uit dit hoofdstuk.",
          questions: ["Welke uitvinding van 1869–1872 was volgens jou het belangrijkst voor Fogg? En welke uitvinding van nu maakt de wereld voor jóu kleiner?", "Fogg reist door India, maar kijkt nauwelijks rond. Wat zegt dat over hoe Europeanen in 1872 naar andere landen keken? Hoe wil jij als reiziger kijken?", "Welk detail uit 1872 (een plek, een uitvinding, kleding, een gewoonte) wil jij gebruiken in je eigen reisdagboek?"] }
      ]
    },
    {
      id: "ve3", num: 3, badge: "v3", emoji: "🌍", title: "La route du monde", subtitle: "Treinen, boten — en een olifant",
      goal: "Volg de route rond de wereld en leer de woorden voor vervoer en landen.",
      steps: [
        { type: "narrative", title: "Autour du monde",
          jean: ["Van Londen gaan we naar het oosten: door het <strong>Suezkanaal</strong>, naar India, China, Japan, Amerika — en terug.",
                 "We gebruiken alles wat er is: le train, le paquebot… en in India zelfs <strong>un éléphant</strong>!"],
          readText: "<blockquote class=\"read-quote\">« Les voyageurs descendent ici. »<br>[…]<br>« Il n'était que trop vrai que les travaux du chemin de fer s'arrêtaient à ce point. »</blockquote><p class=\"read-label\">🔑 <em>descendre</em> = uitstappen · <em>il n'était que trop vrai</em> = het was maar al te waar · <em>les travaux</em> = de werkzaamheden · <em>s'arrêter</em> = ophouden</p>",
          check: [{ v: "Waarom moeten de reizigers uitstappen?", options: ["De spoorlijn is niet af", "Het is eindstation Calcutta", "Er is brand"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Gestrand in India", "intro": "Je reist mee in de trein van Bombay naar Calcutta. Jij bent een jonge Engelse reiziger in dezelfde coupé als Fogg en Passepartout.", "start": "a", "nodes": {"a": {"place": "De trein door India · oktober 1872", "text": "Het is benauwd warm. Buiten trekt de jungle voorbij: palmbomen, apen, een tempel in de verte. Passepartout slaapt met open mond.", "choices": [{"label": "🚂 Verder rijden", "goto": "b"}]}, "b": {"place": "Midden in de jungle", "speaker": {"name": "De conducteur", "emoji": "👨‍✈️"}, "fr": "Les voyageurs descendent ici !", "nl": "Reizigers stappen hier uit!", "text": "Met een schok staat de trein stil. Er is geen station. Er is… niets. De rails houden gewoon op.", "woorden": [["descendre", "uitstappen"], ["le voyageur", "de reiziger"]], "choices": [{"label": "« Mais pourquoi ? »", "goto": "c"}]}, "c": {"place": "Bij het einde van de rails", "speaker": {"name": "De conducteur", "emoji": "👨‍✈️"}, "fr": "La ligne n'est pas terminée. Il y a cinquante milles sans rails.", "nl": "De lijn is niet af. Er zijn vijftig mijl zonder rails.", "text": "Alle reizigers mopperen. Maar meneer Fogg blijft rustig staan, met zijn handen op zijn rug.", "choices": [{"label": "👀 Wat zegt Fogg?", "goto": "d"}]}, "d": {"place": "Bij het einde van de rails", "speaker": {"name": "Phileas Fogg", "img": "img/personages/ve_fogg.jpg"}, "fr": "J'irai à pied.", "nl": "Dan ga ik te voet.", "choices": [{"label": "🐘 Zoek mee met Passepartout", "goto": "e"}]}, "e": {"place": "Een dorpje vlakbij", "img": "img/foto/ve_illu_18.jpg", "cap": "Op de rug van Kiouni — originele illustratie uit 1872. — Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "Monsieur ! J'ai trouvé un moyen de transport : un éléphant !", "nl": "Meneer! Ik heb een vervoermiddel gevonden: een olifant!", "text": "Achter een hut staat een enorme olifant: <strong>Kiouni</strong>. De eigenaar wil hem eerst helemaal niet kwijt.", "vraag": {"q": "Hoeveel betaalt Fogg uiteindelijk voor Kiouni?", "options": ["2000 pond", "20 pond", "Niets, hij leent hem"], "answer": 0, "explain": "« A deux mille livres, l'Indien se rendit. »", "goto": "f"}}, "f": {"place": "Op de rug van Kiouni", "speaker": {"name": "De Parsi-gids", "img": "img/personages/ve_gids.jpg"}, "fr": "Tenez-vous bien ! Je connais un chemin à travers la forêt.", "nl": "Hou je goed vast! Ik ken een pad door het bos.", "text": "Je zit hoog boven de grond in een wiebelend zitje. Onderweg redden Fogg en Passepartout een jonge vrouw, <strong>Aouda</strong>, uit groot gevaar. Zij reist verder mee.", "choices": [{"label": "Verder ▶", "goto": "g"}], "img": "img/foto/ve_illu_21.jpg", "cap": "De redding van Aouda — originele illustratie uit 1872. — Beeld: Alphonse de Neuville / Léon Benett (1872) · Public domain · Wikimedia Commons"}, "g": {"place": "Allahabad", "speaker": {"name": "Aouda", "emoji": "👩🏽"}, "fr": "Merci, monsieur Fogg. Vous m'avez sauvé la vie.", "nl": "Dank u, meneer Fogg. U heeft mijn leven gered.", "text": "Fogg buigt alleen even. Hij kijkt op zijn horloge: geen tijd te verliezen. Maar je ziet dat hij heel even glimlacht.", "end": true}}},
        { type: "order", title: "Sleepopdracht — De route", intro: "Zet de steden van de reis in de goede volgorde (vanaf Londen).",
          items: [{ year: "1", label: "Londres" }, { year: "2", label: "Suez (Égypte)" }, { year: "3", label: "Bombay (Inde)" }, { year: "4", label: "Hong Kong (Chine)" }, { year: "5", label: "Yokohama (Japon)" }, { year: "6", label: "San Francisco (États-Unis)" }, { year: "7", label: "New York" }] },
        { type: "match", title: "Woordenschat — Vervoer", intro: "Koppel het vervoermiddel aan de vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "le train", right: "de trein" }, { left: "le paquebot", right: "het passagiersschip" }, { left: "l'éléphant", right: "de olifant" }, { left: "le traîneau", right: "de slee" }, { left: "à pied", right: "te voet" }, { left: "la gare", right: "het station" }] },
        { type: "sort", title: "Sorteeropdracht — Land of vervoer?", intro: "Sleep elk woord naar de juiste categorie.", categories: ["Pays (land)", "Transport (vervoer)", "Personnage"],
          items: [{ text: "l'Inde", correct: "Pays (land)" }, { text: "le Japon", correct: "Pays (land)" }, { text: "le train", correct: "Transport (vervoer)" }, { text: "l'éléphant", correct: "Transport (vervoer)" }, { text: "Aouda", correct: "Personnage" }, { text: "les États-Unis", correct: "Pays (land)" }, { text: "le paquebot", correct: "Transport (vervoer)" }, { text: "Fix", correct: "Personnage" }] },
        { type: "quiz", title: "Leesopdracht — L'éléphant Kiouni", intro: "Lees het originele fragment in het Frans en beantwoord de vragen.", readFable: "elephant",
          summaryNl: "De spoorlijn houdt op. Fogg zegt rustig dat hij dan maar te voet gaat. Passepartout vindt een vervoermiddel: een olifant van een Indiër, vlakbij. Fogg biedt steeds meer geld; de Indiër weigert, tot Fogg tweeduizend pond biedt. Passepartout roept dat dat wel een heel dure olifant is.",
          questions: [
            { q: "Wat zegt Fogg als de spoorlijn ophoudt?", options: ["« J'irai à pied »", "« Je rentre à Londres »", "« J'ai perdu »"], answer: 0, explain: "Hij blijft rustig: dan gaat hij te voet." },
            { q: "Welke zin laat zien dat de Indiër lang weigert?", options: ["« Refus. Vingt livres ? Refus encore. Quarante livres ? Refus toujours. »", "« Allons voir l'éléphant »", "« Kiouni »"], answer: 0, explain: "Refus, refus encore, refus toujours — steeds nee." },
            { q: "Hoe heet de olifant?", options: ["Kiouni", "Babar", "Aouda"], answer: 0, explain: "« Kiouni — c'était le nom de la bête »." }
          ] }
      ]
    },
    {
      id: "ve4", num: 4, badge: "v4", emoji: "⏰", title: "Le jour perdu", subtitle: "Te laat... of toch niet?",
      goal: "Begrijp de verrassende ontknoping: waarom wint Fogg toch zijn weddenschap?",
      steps: [
        { type: "narrative", title: "Trop tard ?",
          jean: ["We komen terug in Londen... vijf minuten te laat! Dachten we. Fogg is alles kwijt.",
                 "Maar de volgende dag ga ik naar de dominee voor de bruiloft van mijn meester en Aouda… en dan ontdek ik iets!"],
          readText: "<blockquote class=\"read-quote\">« Parce que demain… c'est dimanche ! »<br>« Non… aujourd'hui… samedi. »<br>« Si, si, si, si ! s'écria Passepartout. Vous vous êtes trompé d'un jour ! »</blockquote><p class=\"read-label\">🔑 <em>demain</em> = morgen · <em>s'écria</em> = riep uit · <em>vous vous êtes trompé d'un jour</em> = u heeft zich een dag vergist</p>",
          check: [{ v: "Welke dag is het écht?", options: ["Zaterdag", "Zondag", "Maandag"], correct: 0 }, { v: "Wat heeft Fogg gedaan?", options: ["Zich een dag vergist", "Zijn horloge verloren", "De weddenschap opgegeven"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Te laat?", "intro": "Londen, december 1872. Je bent weer bediende in de Reform Club — of je wacht buiten op straat tussen honderden mensen. Is Fogg op tijd?", "start": "a", "nodes": {"a": {"place": "Londen · voor de Reform Club, zaterdag 21 december", "img": "img/foto/ve_londen_1870.jpg", "cap": "De Reform Club (rechts) en de Carlton Club aan Pall Mall, Londen. — Beeld: onbekend · Public domain · Wikimedia Commons", "text": "Het is druk op straat. Iedereen heeft over de weddenschap gelezen. Honderden mensen wachten, kijken naar de klok, wedden onderling. Het is 20.40 uur…", "choices": [{"label": "⌛ Wacht… ▶", "goto": "b"}]}, "b": {"place": "De saloon van de Reform Club", "speaker": {"name": "Monsieur Stuart", "img": "img/personages/ve_stuart.jpg"}, "fr": "Huit heures quarante-quatre… Il n'est pas là. Nous avons gagné !", "nl": "Acht uur vierenveertig… Hij is er niet. We hebben gewonnen!", "choices": [{"label": "Verder ▶", "goto": "c"}]}, "c": {"place": "De saloon", "speaker": {"name": "Phileas Fogg", "img": "img/personages/ve_fogg.jpg"}, "fr": "Me voici, messieurs.", "nl": "Hier ben ik, heren.", "text": "Op de laatste seconde gaat de deur open. Fogg stapt binnen, kalm als altijd. De zaal ontploft van gejuich! Maar hoe kan dat? Een dag eerder dacht hij nog dat hij te laat was…", "choices": [{"label": "⏪ Spoel een dag terug", "goto": "d"}]}, "d": {"place": "De dag ervoor · bij dominee Wilson", "speaker": {"name": "Dominee Wilson", "emoji": "⛪"}, "fr": "Un mariage demain ? Impossible, demain c'est dimanche !", "nl": "Een bruiloft morgen? Onmogelijk, morgen is het zondag!", "text": "Passepartout wil de bruiloft van Fogg en Aouda regelen voor maandag. Maar de dominee zegt iets vreemds…", "speaker2": null, "choices": [{"label": "« Dimanche ? Mais aujourd'hui… ? »", "goto": "e"}]}, "e": {"place": "Bij dominee Wilson", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "Aujourd'hui, c'est samedi ?! Nous nous sommes trompés d'un jour !", "nl": "Is het vandaag zaterdag?! We hebben ons een dag vergist!", "vraag": {"q": "Waarom hebben ze een dag 'gewonnen'?", "options": ["Ze reisden naar het oosten, de zon tegemoet", "Fogg had een snellere trein", "Passepartout verzette de kalender"], "answer": 0, "explain": "Wie naar het oosten om de aarde reist, wint precies 24 uur.", "goto": "f"}}, "f": {"place": "De straten van Londen", "text": "Passepartout rent als nooit tevoren, zonder hoed, door de straten. Fogg springt in een rijtuig. Nog tien minuten… nog vijf…", "choices": [{"label": "Terug naar de saloon ▶", "goto": "g"}]}, "g": {"place": "De saloon van de Reform Club", "speaker": {"name": "Aouda", "emoji": "👩🏽"}, "fr": "Et maintenant, monsieur Fogg ?", "nl": "En nu, meneer Fogg?", "text": "Fogg heeft zijn weddenschap gewonnen. Maar volgens Verne heeft hij iets veel mooiers gewonnen: Aouda, die hem « le plus heureux des hommes » maakt.", "end": true}}},
        { type: "escape", title: "Escaperoom — De verloren dag",
          story: "Fogg zit verslagen thuis: hij denkt dat hij de weddenschap heeft verloren. Help Passepartout het raadsel op te lossen voordat de klok van de Reform Club slaat! <strong>Lees de reisnotitie</strong> en beantwoord de aanwijzingen. Elke goede aanwijzing geeft één letter.",
          reading: "<strong>📓 Reisnotitie van Passepartout:</strong><br><br>« We vertrokken uit Londen op 2 oktober en reisden steeds naar het <em>oosten</em>. In elk nieuw land moest je je horloge een stukje <em>vooruit</em> zetten. Rond de wereld is dat samen <em>24 uur</em>: precies één <em>dag</em>. We dachten bij aankomst dat het zaterdagavond was, maar in Londen was het pas <em>vrijdagavond</em>! »",
          clues: [
            { ico: "🧭", label: "Aanwijzing 1 — De richting", symbol: "T", question: "In welke richting reisden ze steeds?", options: ["Naar het westen", "Naar het oosten", "Naar het zuiden"], answer: 1, explain: "« en marchant vers l'est ». Letter: T." },
            { ico: "⌚", label: "Aanwijzing 2 — Het horloge", symbol: "E", question: "Wat moest je in elk nieuw land met je horloge doen?", options: ["Een stukje vooruit zetten", "Terugzetten", "Niets"], answer: 0, explain: "Vooruit — je gaat de zon tegemoet. Letter: E." },
            { ico: "🕛", label: "Aanwijzing 3 — De som", symbol: "M", question: "Hoeveel uur is dat samen, de hele wereld rond?", options: ["12 uur", "24 uur", "80 uur"], answer: 1, explain: "Samen precies 24 uur: één hele dag. Letter: M." },
            { ico: "📅", label: "Aanwijzing 4 — De dag", symbol: "P", question: "Welke dag was het écht toen ze in Londen aankwamen?", options: ["Zaterdag", "Vrijdag", "Zondag"], answer: 1, explain: "Vrijdag — ze waren 24 uur te vroeg. Letter: P." },
            { ico: "🏁", label: "Aanwijzing 5 — De afloop", symbol: "S", question: "Wat gebeurt er aan het eind?", options: ["Fogg wint de weddenschap", "Fogg verliest alles", "Fix arresteert Fogg voor altijd"], answer: 0, explain: "Hij haalt het nét op tijd. Letter: S." }
          ],
          code: "TEMPS", codeHint: "5 letters — het Franse woord voor « tijd » (le ...).", success: "De klok slaat — en Fogg stapt precies op tijd de Reform Club binnen! Je bent nu Tijdreiziger." },
        { type: "quiz", title: "Leesopdracht — Le jour gagné", intro: "Lees het originele fragment en beantwoord de vragen.", readFable: "jour",
          summaryNl: "Passepartout ontdekt dat het pas zaterdag is: Fogg heeft zich een dag vergist. Ze zijn 24 uur te vroeg aangekomen, maar er zijn nog maar tien minuten over! Fogg had zonder het te weten een dag gewonnen, omdat hij naar het oosten reisde, de zon tegemoet. Aan het eind blijkt wat hij écht won: een vrouw die hem de gelukkigste man maakt.",
          questions: [
            { q: "Hoeveel tijd is er nog over als Passepartout het ontdekt?", options: ["Tien minuten", "Een dag", "Een uur"], answer: 0, explain: "« il ne reste plus que dix minutes »." },
            { q: "Welke zin verklaart het raadsel?", options: ["« en marchant vers l'est, Phileas Fogg allait au-devant du soleil »", "« Si, si, si, si ! »", "« Parce que demain… c'est dimanche ! »"], answer: 0, explain: "Wie naar het oosten om de wereld reist, wint één dag." },
            { q: "Wat wint Fogg volgens de laatste zin het allermeest?", options: ["Een charmante vrouw die hem de gelukkigste man maakt", "20.000 pond", "Een olifant"], answer: 0, explain: "« si ce n'est une charmante femme, qui […] le rendit le plus heureux des hommes »." }
          ] },
        { type: "reflect", title: "Jouw blik — Wat heeft Fogg gewonnen?", intro: "Aan het eind trouwt Fogg met Aouda. Denk na over het einde.",
          questions: ["Fogg won 20.000 pond, maar wat heeft hij volgens jou écht gewonnen op zijn reis?", "Welke leesstrategie hielp jou het meest bij de reisteksten: sleutelfragmenten, zelf vragen bedenken of een schema? Waarom?", "Bij welke andere tekst (ook bij een ander vak) zou je die strategie weer gebruiken?"] }
      ]
    },
    {
      id: "ve5", num: 5, badge: "v5", emoji: "✒️", title: "Mon carnet de voyage", subtitle: "Schrijf je eigen reisdagboek",
      goal: "Schrijf in het reisatelier je eigen dagboekpagina in het Frans en presenteer hem.",
      steps: [
        { type: "narrative", title: "À toi d'écrire !",
          jean: ["Nu ben jij aan de beurt! Stel je voor: je reist mee met Fogg. Schrijf één pagina uit je <em>carnet de voyage</em>.",
                 "Gebruik de woorden van de reis: le train, le paquebot, la gare, en retard, à l'heure… In het reisatelier help ik je stap voor stap."] },
        {"type": "verhaal", "title": "Tijdreis — Aan boord, met je eigen dagboek", "intro": "Je staat aan dek van een stoomschip op de oceaan. Passepartout leert je hoe je een echt reisdagboek bijhoudt.", "start": "a", "nodes": {"a": {"place": "Aan dek van een paquebot · de Indische Oceaan", "img": "img/foto/ve_stoomschip.jpg", "cap": "Een stoomschip uit de jaren 1870 (foto van Lai Afong). — Beeld: Lai Afong · Public domain · Wikimedia Commons", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "Bonjour ! Tu écris dans ton carnet ? Montre-moi !", "nl": "Hallo! Schrijf jij in je schrift? Laat eens zien!", "text": "De zee is blauw, de schoorsteen rookt, meeuwen cirkelen boven het schip.", "woorden": [["le bateau", "de boot"], ["la mer", "de zee"], ["le carnet", "het schrift"]], "choices": [{"label": "📓 Laat je schrift zien", "goto": "b"}]}, "b": {"place": "Aan dek", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "D'abord, écris la date et le lieu. Par exemple : « Le 20 octobre 1872 — en mer ».", "nl": "Eerst de datum en de plaats. Bijvoorbeeld: « 20 oktober 1872 — op zee ».", "choices": [{"label": "✏️ Begrepen", "goto": "c"}]}, "c": {"place": "Aan dek", "speaker": {"name": "Inspecteur Fix", "img": "img/personages/ve_fix.jpg"}, "fr": "Hum… Qu'est-ce que vous écrivez là, jeune homme ?", "nl": "Hm… Wat schrijft u daar, jongeman?", "text": "Een man met een bolhoed komt verdacht dichtbij staan. Hij doet alsof hij de zee bekijkt.", "choices": [{"label": "« Mon journal de voyage, monsieur. »", "goto": "d"}, {"label": "« C'est un secret ! »", "goto": "d2"}]}, "d2": {"place": "Aan dek", "speaker": {"name": "Inspecteur Fix", "img": "img/personages/ve_fix.jpg"}, "fr": "Un secret ? Intéressant…", "nl": "Een geheim? Interessant…", "text": "Hij noteert iets in zijn eigen boekje. Passepartout fluistert: « Il est bizarre, ce monsieur Fix… »", "choices": [{"label": "Verder ▶", "goto": "e"}]}, "d": {"place": "Aan dek", "speaker": {"name": "Inspecteur Fix", "img": "img/personages/ve_fix.jpg"}, "fr": "Très bien. N'oubliez pas d'écrire ce qui se passe… et qui vous rencontrez.", "nl": "Heel goed. Vergeet niet op te schrijven wat er gebeurt… en wie je tegenkomt.", "choices": [{"label": "Verder ▶", "goto": "e"}]}, "e": {"place": "Aan dek", "speaker": {"name": "Passepartout", "img": "img/personages/ve_passepartout.jpg"}, "fr": "Un bon carnet de voyage : la date, le lieu, le transport, un problème… et ce que tu ressens !", "nl": "Een goed reisdagboek: datum, plaats, vervoer, een probleem… en wat je voelt!", "vraag": {"q": "Wat hoort volgens Passepartout NIET in een reisdagboek?", "options": ["De uitslag van een voetbalwedstrijd van volgend jaar", "De datum en de plaats", "Wat je voelt"], "answer": 0, "explain": "Je schrijft wat je nú meemaakt.", "goto": "f"}}, "f": {"place": "Aan dek, bij zonsondergang", "text": "De zon zakt in de zee. Passepartout geeft je zijn potlood. Nu is het jouw beurt: schrijf in het reisatelier je eigen pagina.", "end": true}}},
        { type: "narrative", title: "Voorbeeld — zo ziet een sterke pagina eruit",
          jean: ["Eerst de hele taak: zo kan een pagina uit een <em>carnet de voyage</em> eruitzien. Lees het voorbeeld en kijk waarom het goed werkt.",
                 "Jij kiest straks zelf een andere plek, een ander vervoermiddel en een ander probleem!"],
          readText: "<p class=\"read-label\">📓 <em>Voorbeeld-eindproduct (geschreven voor deze les)</em></p><blockquote class=\"read-quote\"><strong>Le 9 octobre 1872 — Suez</strong><br>Cher carnet,<br>Ce matin, notre bateau, le Mongolia, est arrivé à Suez. Il fait très chaud ! Le nouveau canal est plein de bateaux. Monsieur Fogg reste calme, comme toujours : il ne regarde même pas la ville. Passepartout et moi, nous descendons pour acheter des chemises.<br>Au port, un homme bizarre nous pose beaucoup de questions. Il s'appelle Fix. Pourquoi est-il si curieux ? J'ai un peu peur…<br>Ce soir, nous partons pour Bombay. J'espère que nous ne serons pas en retard !</blockquote><p class=\"read-label\">✅ <strong>Waarom is dit goed?</strong><br>① Datum en plaats bovenaan · ② een echt detail uit 1872 (<em>le nouveau canal</em>) · ③ vervoer (<em>notre bateau</em>) · ④ een probleem of spanning (<em>un homme bizarre</em>) · ⑤ een gevoel (<em>j'ai un peu peur</em>) · ⑥ een slot dat vooruitkijkt (<em>ce soir, nous partons…</em>) · ⑦ passé composé: <em>est arrivé</em>.</p>",
          check: [
            { v: "Welk detail laat zien dat de pagina in 1872 speelt?", options: ["Le nouveau canal de Suez", "Il fait très chaud", "Cher carnet"], correct: 0 },
            { v: "Waar zit de spanning in het voorbeeld?", options: ["Een vreemde man stelt veel vragen", "Het is warm", "Ze kopen hemden"], correct: 0 }
          ] },
        { type: "quiz", title: "Leesopdracht — Leer schrijven van Verne", intro: "Lees de oefentekst « Passepartout chez les Longs-Nez » (naar hoofdstuk XXIII–XXIV). Kijk hoe Verne een scène opbouwt: plek → probleem → oplossing → verrassing. Dat doe jij straks ook.", readFable: "oef_longsnez",
          summaryNl: "Passepartout is in Yokohama alleen en zonder geld. Hij ruilt zijn kleren en gaat bij een groep acrobaten die naar Amerika vertrekt. Tijdens de voorstelling ziet hij zijn meester in de zaal en laat hij de menselijke piramide instorten.",
          questions: [
            { q: "Waar begint Verne de scène mee?", options: ["Met de plek en het probleem: Yokohama, geen geld", "Met het einde", "Met een gedicht"], answer: 0, explain: "« À Yokohama… il n'a pas d'argent » — net als in jouw dagboek: eerst plek en probleem." },
            { q: "Hoe lost Passepartout zijn probleem op?", options: ["Hij gaat werken bij een groep acrobaten", "Hij verkoopt zijn horloge", "Hij steelt geld"], answer: 0, explain: "Een slimme oplossing — en ook nog een reis naar Amerika!" },
            { q: "Wat is de verrassing aan het eind?", options: ["Hij ziet zijn meester in de zaal en de piramide valt om", "Hij wordt beroemd in Japan", "Hij blijft in Japan wonen"], answer: 0, explain: "Een grappige verrassing maakt je tekst onvergetelijk." }
          ] },
        { type: "atelierstap", title: "Mon carnet de voyage — schrijf je pagina in het reisatelier",
          intro: "Open het reisatelier, kies plek, vervoer, personen en een probleem, en schrijf je dagboekpagina in het Frans (minimaal 40 woorden). Gebruik ook een detail uit « Le monde en 1872 ». Kom daarna hier terug en lever in.", knop: "Inleveren in mijn portfolio ✒️" },
        { type: "commission", title: "La rédaction du journal — ontdek hoe jouw pagina wordt gelezen" },
        { type: "peertip", title: "Tip voor een klasgenoot", intro: "Je hebt een reisdagboek geschreven. Geef één tip aan een klasgenoot die nog moet beginnen.", prompt: "Mijn tip voor een goed reisdagboek:", placeholder: "Bijv: Begin met waar je bent en hoe je reist, dan komt de rest vanzelf…" }
      ]
    },
    {
      id: "ve6", num: 6, badge: "v6", emoji: "🏆", title: "Publication", subtitle: "Presenteer je reisdagboek en kijk terug",
      goal: "Publiceer je reisdagboek, kijk terug op wat je over Verne en zijn tijd hebt geleerd en haal je certificaat.",
      steps: [
        { type: "narrative", title: "Le grand final",
          jean: ["Ons avontuur is voorbij. Meneer Fogg heeft zijn weddenschap gewonnen — maar hij won nog iets veel mooiers.",
                 "Verne eindigt zijn boek met een vraag aan de lezer. Lees zijn laatste woorden:"],
          readText: "<p class=\"read-label\">📜 <em>Le Tour du monde en quatre-vingts jours, de laatste zin van het boek</em></p><blockquote class=\"read-quote\">« En vérité, ne ferait-on pas, pour moins que cela, le tour du monde ? »</blockquote><p class=\"read-label\">🔑 <em>en vérité</em> = eerlijk gezegd · <em>pour moins que cela</em> = voor minder dan dat · <em>ne ferait-on pas</em> = zou je niet maken</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Fogg a trouvé le bonheur.<br>Pour ça, on peut faire le tour du monde !</blockquote>",
          check: [{ v: "Wat bedoelt Verne met « cela »?", options: ["Het geluk dat Fogg vond (Aouda)", "Het geld van de weddenschap", "De olifant"], correct: 0 }] },
        { type: "product", title: "Publicatie — Kies & upload je eindproduct",
          uitleg: "Kies in welke vorm je je reisdagboek presenteert en upload je eindproduct (of een foto/screenshot ervan).",
          opties: [{ id: "tekst", emoji: "📝", name: "Geschreven dagboekpagina" }, { id: "kaart", emoji: "🗺️", name: "Reiskaart met dagboek" }, { id: "podcast", emoji: "🎙️", name: "Ingesproken reisverslag" }, { id: "video", emoji: "🎬", name: "Video-vlog" }] },
        { type: "reflect", title: "Zelfevaluatie & reflectie", intro: "Kijk terug op je reis door de literatuur én de cultuur van 1872.",
          questions: ["Welke eis van het eindproduct lukte het best (datum en plaats, vervoer, probleem, gevoel, detail uit 1872)? Geef een voorbeeldzin uit je eigen tekst.", "Wat weet je nu over de wereld van 1872 dat je eerst niet wist? Hoe zie je dat terug in het boek?", "Beantwoord de laatste vraag van Verne zelf: waarvoor zou jíj de wereld rond reizen?"] },
        { type: "certificate", title: "Je eindcertificaat" }
      ]
    }
  ],

  texts: [
    {
      id: "fogg", img: "img/foto/ve_illu_04.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", level: "B1", emoji: "🎩", titleFr: "Phileas Fogg", titleNl: "Phileas Fogg", auteur: "Jules Verne, chapitre I",
      predict: { scenario: "Het allereerste begin van het boek. De schrijver stelt de hoofdpersoon voor: een Engelse heer in Londen, in het jaar 1872.", v: "Wat voor iemand denk je dat Phileas Fogg is?" },
      lines: [
        { fr: "En l'année 1872, la maison portant le numéro 7 de Saville-row, Burlington Gardens […], était habitée par Phileas Fogg, esq.,", w: [["en l'année", "in het jaar"], ["portant le numéro", "met het nummer"], ["était habitée par", "werd bewoond door"]] },
        { fr: "l'un des membres les plus singuliers et les plus remarqués du Reform-Club de Londres,", w: [["les membres", "de leden"], ["singulier", "eigenaardig"], ["remarqué", "opvallend"]] },
        { fr: "bien qu'il semblât prendre à tâche de ne rien faire qui pût attirer l'attention.", w: [["bien qu'il", "hoewel hij"], ["prendre à tâche", "zijn best doen"], ["attirer l'attention", "de aandacht trekken"]] },
        { fr: "[…] ce Phileas Fogg, personnage énigmatique, dont on ne savait rien, sinon que c'était un fort galant homme et l'un des plus beaux gentlemen de la haute société anglaise.", w: [["énigmatique", "raadselachtig"], ["dont on ne savait rien", "van wie men niets wist"], ["sinon que", "behalve dat"], ["la haute société", "de hogere kringen"]] },
        { fr: "On disait qu'il ressemblait à Byron […], mais un Byron à moustaches et à favoris, un Byron impassible, qui aurait vécu mille ans sans vieillir.", w: [["il ressemblait à", "hij leek op"], ["les favoris", "de bakkebaarden"], ["impassible", "onverstoorbaar"], ["sans vieillir", "zonder oud te worden"]] }
      ],
      linesSimple: [
        { fr: "En 1872, Phileas Fogg habite à Londres, au numéro 7 de Saville-row.", w: [["habiter", "wonen"]] },
        { fr: "Il est membre du Reform-Club.", w: [["le membre", "het lid"]] },
        { fr: "C'est un homme très spécial, mais il ne veut pas qu'on le remarque.", w: [["remarquer", "opmerken"]] },
        { fr: "Personne ne sait rien de lui.", w: [["personne ne … rien", "niemand … niets"]] },
        { fr: "C'est un gentleman calme, élégant et toujours pareil.", w: [["pareil", "hetzelfde"]] }
      ],
      moral: { fr: "Fogg est un mystère : un homme parfaitement régulier et calme, dont personne ne connaît le secret.", nl: "Fogg is een raadsel: een volkomen regelmatige, kalme man van wie niemand het geheim kent." },
      vocab: [["la maison", "het huis"], ["le membre", "het lid"], ["singulier", "eigenaardig"], ["énigmatique", "raadselachtig"], ["impassible", "onverstoorbaar"], ["vieillir", "oud worden"]],
      quiz: [
        { q: "Waar woont Fogg?", options: ["In Londen, Saville-row nummer 7", "In Parijs", "In Bombay"], answer: 0, explain: "« la maison portant le numéro 7 de Saville-row »." },
        { q: "Welke zin laat zien dat niemand veel van Fogg weet?", options: ["« personnage énigmatique, dont on ne savait rien »", "« En l'année 1872 »", "« un Byron à moustaches »"], answer: 0, explain: "« dont on ne savait rien » = van wie men niets wist." },
        { q: "Wat betekent « impassible »?", options: ["Onverstoorbaar, altijd kalm", "Onmogelijk", "Ongeduldig"], answer: 0, explain: "Niets brengt Fogg van zijn stuk." }
      ],
      challenge: [{ q: "Waarom zegt Verne dat Fogg « mille ans sans vieillir » zou kunnen leven?", options: ["Hij is zo regelmatig en kalm dat de tijd hem niets lijkt te doen", "Hij is onsterfelijk", "Hij is pas 10 jaar oud"], answer: 0, explain: "Een grappige overdrijving: Fogg is als een machine die nooit verandert." }]
    },
    {
      id: "passepartout", img: "img/foto/ve_illu_05.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", level: "A2", emoji: "🧳", titleFr: "Jean Passepartout", titleNl: "Jean Passepartout", auteur: "Jules Verne, chapitre I",
      predict: { scenario: "Fogg zoekt een nieuwe knecht. Er klopt een Franse jongen van een jaar of dertig aan. Hij stelt zich voor.", v: "Wat denk je dat Passepartout allemaal al gedaan heeft in zijn leven?" },
      lines: [
        { fr: "« Jean, n'en déplaise à monsieur, répondit le nouveau venu, Jean Passepartout, un surnom qui m'est resté,", w: [["n'en déplaise à monsieur", "met uw welnemen, meneer"], ["le nouveau venu", "de nieuwkomer"], ["un surnom", "een bijnaam"]] },
        { fr: "et que justifiait mon aptitude naturelle à me tirer d'affaire.", w: [["l'aptitude naturelle", "het natuurlijke talent"], ["se tirer d'affaire", "zich uit de problemen redden"]] },
        { fr: "J'ai été chanteur ambulant, écuyer dans un cirque, faisant de la voltige comme Léotard, et dansant sur la corde comme Blondin ;", w: [["chanteur ambulant", "rondtrekkende zanger"], ["écuyer dans un cirque", "circusruiter"], ["la corde", "het (koord)touw"]] },
        { fr: "puis je suis devenu professeur de gymnastique, […] et, en dernier lieu, j'étais sergent de pompiers, à Paris.", w: [["je suis devenu", "ik werd"], ["en dernier lieu", "als laatste"], ["les pompiers", "de brandweer"]] },
        { fr: "Or, me trouvant sans place et ayant appris que M. Phileas Fogg était l'homme le plus exact et le plus sédentaire du Royaume-Uni,", w: [["sans place", "zonder baan"], ["ayant appris", "omdat ik gehoord had"], ["exact", "nauwkeurig, stipt"], ["sédentaire", "honkvast"]] },
        { fr: "je me suis présenté chez monsieur avec l'espérance d'y vivre tranquille et d'oublier jusqu'à ce nom de Passepartout... »", w: [["l'espérance", "de hoop"], ["vivre tranquille", "rustig leven"], ["oublier", "vergeten"]] }
      ],
      linesSimple: [
        { fr: "« Je m'appelle Jean. Mon surnom, c'est Passepartout.", w: [["le surnom", "de bijnaam"]] },
        { fr: "Je trouve toujours une solution.", w: [["une solution", "een oplossing"]] },
        { fr: "J'ai été chanteur, acrobate dans un cirque, professeur de gym et pompier à Paris.", w: [["le pompier", "de brandweerman"]] },
        { fr: "Maintenant, je cherche un travail calme.", w: [["chercher", "zoeken"]] },
        { fr: "Monsieur Fogg est l'homme le plus calme d'Angleterre. C'est parfait pour moi ! »", w: [["parfait", "perfect"]] }
      ],
      moral: { fr: "Passepartout cherche une vie tranquille… chez l'homme qui va faire le tour du monde !", nl: "Passepartout zoekt een rustig leven… bij de man die de wereld rond gaat reizen!" },
      vocab: [["le surnom", "de bijnaam"], ["se tirer d'affaire", "zich redden"], ["le cirque", "het circus"], ["les pompiers", "de brandweer"], ["tranquille", "rustig"], ["oublier", "vergeten"]],
      quiz: [
        { q: "Waarom heet hij « Passepartout »?", options: ["Hij redt zich altijd uit de problemen", "Hij heeft een sleutel van alle deuren", "Zo heet zijn vader"], answer: 0, explain: "« mon aptitude naturelle à me tirer d'affaire »." },
        { q: "Welk beroep had hij NIET?", options: ["Kapitein", "Brandweerman", "Circusruiter"], answer: 0, explain: "Hij was zanger, circusruiter, gymleraar en brandweerman." },
        { q: "Welke zin laat zien wat Passepartout zoekt?", options: ["« avec l'espérance d'y vivre tranquille »", "« J'ai été chanteur ambulant »", "« Jean, n'en déplaise à monsieur »"], answer: 0, explain: "Hij hoopt op een rustig leven — wat een ironie!" }
      ],
      challenge: [{ q: "Wat is er grappig (ironisch) aan Passepartouts wens?", options: ["Hij wil rust, maar zijn meester gaat de wereld rond", "Hij wil reizen, maar blijft thuis", "Hij wil Fogg ontslaan"], answer: 0, explain: "Dezelfde avond nog vertrekken ze voor de reis van hun leven." }]
    },
    {
      id: "pari", img: "img/foto/ve_illu_06.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", level: "A2", emoji: "🎲", titleFr: "Le pari", titleNl: "De weddenschap", auteur: "Jules Verne, chapitre III",
      predict: { scenario: "Londen, 2 oktober 1872. In de Reform Club spelen heren kaart en praten over een artikel in de krant: is een reis rond de wereld in 80 dagen mogelijk?", v: "Wat denk je dat Fogg gaat zeggen of doen?" },
      lines: [
        { fr: "« Un bon Anglais ne plaisante jamais, quand il s'agit d'une chose aussi sérieuse qu'un pari, répondit Phileas Fogg.", w: [["plaisanter", "grappen maken"], ["quand il s'agit de", "als het gaat om"], ["sérieux", "serieus"]] },
        { fr: "Je parie vingt mille livres contre qui voudra que je ferai le tour de la terre en quatre-vingts jours ou moins,", w: [["je parie", "ik wed"], ["contre qui voudra", "tegen wie maar wil"], ["la terre", "de aarde"]] },
        { fr: "soit dix-neuf cent vingt heures ou cent quinze mille deux cents minutes. Acceptez-vous ? »", w: [["soit", "dat wil zeggen"], ["acceptez-vous", "accepteert u"]] },
        { fr: "« Nous acceptons, répondirent MM. Stuart, Fallentin, Sullivan, Flanagan et Ralph, après s'être entendus. »", w: [["répondirent", "antwoordden"], ["après s'être entendus", "na overleg"]] },
        { fr: "« Bien, dit Mr. Fogg. Le train de Douvres part à huit heures quarante-cinq. Je le prendrai. »", w: [["Douvres", "Dover"], ["je le prendrai", "ik zal hem nemen"]] },
        { fr: "« Ce soir même ? demanda Stuart. — Ce soir même, répondit Phileas Fogg. »", w: [["ce soir même", "vanavond nog"]] }
      ],
      linesSimple: [
        { fr: "Fogg dit : « Un pari, c'est sérieux. »", w: [["un pari", "een weddenschap"]] },
        { fr: "« Je parie vingt mille livres : je fais le tour du monde en quatre-vingts jours ! »", w: [["je parie", "ik wed"]] },
        { fr: "Ses cinq amis disent : « Nous acceptons. »", w: [["accepter", "accepteren"]] },
        { fr: "« Le train part à 20 h 45. Je le prends. »", w: [["partir", "vertrekken"]] },
        { fr: "« Ce soir ? » — « Oui, ce soir ! »", w: [["ce soir", "vanavond"]] }
      ],
      moral: { fr: "Fogg est sûr de lui : il parie tout et part sans perdre une minute.", nl: "Fogg is zeker van zijn zaak: hij zet alles in en vertrekt zonder een minuut te verliezen." },
      vocab: [["le pari", "de weddenschap"], ["parier", "wedden"], ["accepter", "accepteren"], ["le tour de la terre", "de reis rond de aarde"], ["ce soir même", "vanavond nog"], ["plaisanter", "grappen maken"]],
      quiz: [
        { q: "Wat zegt Fogg over een goede Engelsman?", options: ["Hij maakt nooit grapjes over een weddenschap", "Hij wint altijd", "Hij reist nooit"], answer: 0, explain: "« Un bon Anglais ne plaisante jamais […] »." },
        { q: "Hoeveel minuten zijn 80 dagen volgens Fogg?", options: ["115.200", "1.920", "80"], answer: 0, explain: "« cent quinze mille deux cents minutes » — Fogg is uiterst precies." },
        { q: "Welke zin laat zien dat Fogg geen tijd wil verliezen?", options: ["« Le train de Douvres part à huit heures quarante-cinq. Je le prendrai. »", "« Nous acceptons »", "« Un bon Anglais ne plaisante jamais »"], answer: 0, explain: "Hij neemt dezelfde avond nog de trein." }
      ],
      challenge: [{ q: "Waarom rekent Fogg de tijd om in uren én minuten?", options: ["Het laat zien hoe precies en berekenend hij is", "Hij weet niet hoeveel 80 dagen is", "Om tijd te rekken"], answer: 0, explain: "Voor Fogg telt elke minuut." }]
    },
    {
      id: "depart", img: "img/foto/ve_londen_1870.jpg", imgCredit: "Reform Club en Carlton Club, Pall Mall (1896) · Public domain", level: "A1", emoji: "🧳", titleFr: "Le départ", titleNl: "Het vertrek", auteur: "Jules Verne, chapitre IV",
      predict: { scenario: "Het is vroeg in de avond. Passepartout denkt dat zijn meester zoals altijd om middernacht thuiskomt. Maar Fogg is er al — en roept hem.", v: "Hoe denk je dat Passepartout reageert als hij het nieuws hoort?" },
      lines: [
        { fr: "« Passepartout », reprit Mr. Fogg […].", w: [["reprit", "zei opnieuw"]] },
        { fr: "« Mais il n'est pas minuit, répondit Passepartout, sa montre à la main.", w: [["minuit", "middernacht"], ["la montre", "het horloge"], ["à la main", "in de hand"]] },
        { fr: "— Je le sais, reprit Phileas Fogg, et je ne vous fais pas de reproche.", w: [["je le sais", "dat weet ik"], ["un reproche", "een verwijt"]] },
        { fr: "Nous partons dans dix minutes pour Douvres et Calais. »", w: [["nous partons", "we vertrekken"], ["dans dix minutes", "over tien minuten"]] },
        { fr: "« Monsieur se déplace ? — Oui, répondit Phileas Fogg. Nous allons faire le tour du monde. »", w: [["se déplacer", "op reis gaan"]] },
        { fr: "« Le tour du monde ! murmura-t-il. — En quatre-vingts jours, répondit Mr. Fogg. Ainsi, nous n'avons pas un instant à perdre. »", w: [["murmura-t-il", "mompelde hij"], ["ainsi", "dus"], ["un instant", "een ogenblik"], ["perdre", "verliezen"]] }
      ],
      linesSimple: [
        { fr: "Fogg appelle : « Passepartout ! »", w: [["appeler", "roepen"]] },
        { fr: "Passepartout regarde sa montre : il n'est pas minuit.", w: [["minuit", "middernacht"]] },
        { fr: "Fogg dit : « Nous partons dans dix minutes. »", w: [["partir", "vertrekken"]] },
        { fr: "« Nous faisons le tour du monde ! »", w: [["le tour du monde", "de reis rond de wereld"]] },
        { fr: "Passepartout est très surpris. « En quatre-vingts jours ! Vite ! »", w: [["surpris", "verbaasd"], ["vite", "snel"]] }
      ],
      moral: { fr: "Pour Passepartout, qui voulait une vie calme, l'aventure commence… dans dix minutes !", nl: "Voor Passepartout, die een rustig leven wilde, begint het avontuur… over tien minuten!" },
      vocab: [["minuit", "middernacht"], ["la montre", "het horloge"], ["partir", "vertrekken"], ["dans dix minutes", "over tien minuten"], ["murmurer", "mompelen"], ["perdre", "verliezen"]],
      quiz: [
        { q: "Hoe laat is het als Fogg Passepartout roept?", options: ["Nog geen middernacht", "Precies middernacht", "Ochtend"], answer: 0, explain: "« il n'est pas minuit »." },
        { q: "Wanneer vertrekken ze?", options: ["Over tien minuten", "Morgen", "Over een week"], answer: 0, explain: "« Nous partons dans dix minutes »." },
        { q: "Welke zin laat zien dat Passepartout verbijsterd is?", options: ["« Le tour du monde ! murmura-t-il. »", "« Je le sais, reprit Phileas Fogg »", "« Nous partons dans dix minutes »"], answer: 0, explain: "Hij kan het alleen nog mompelen." }
      ],
      challenge: [{ q: "Wat zegt « je ne vous fais pas de reproche » over het karakter van Fogg?", options: ["Hij blijft altijd kalm en beleefd, zelfs bij groot nieuws", "Hij is boos", "Hij is moe"], answer: 0, explain: "Fogg verheft nooit zijn stem: onverstoorbaar." }]
    },
    {
      id: "elephant", img: "img/foto/ve_illu_18.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", level: "A2", emoji: "🐘", titleFr: "L'éléphant Kiouni", titleNl: "De olifant Kiouni", auteur: "Jules Verne, chapitres X–XI",
      predict: { scenario: "Fogg en Passepartout zitten in de trein door India. Plotseling stopt de trein midden in het bos. De spoorlijn is nog niet af!", v: "Hoe denk je dat Fogg toch verder komt?" },
      lines: [
        { fr: "« Les voyageurs descendent ici. »", w: [["les voyageurs", "de reizigers"], ["descendre", "uitstappen"]] },
        { fr: "Il n'était que trop vrai que les travaux du chemin de fer s'arrêtaient à ce point.", w: [["il n'était que trop vrai", "het was maar al te waar"], ["les travaux", "de werkzaamheden"], ["le chemin de fer", "de spoorweg"]] },
        { fr: "« J'irai à pied », dit Phileas Fogg.", w: [["j'irai", "ik zal gaan"], ["à pied", "te voet"]] },
        { fr: "« Monsieur, dit-il, je crois que j'ai trouvé un moyen de transport. […] Un éléphant ! Un éléphant qui appartient à un Indien logé à cent pas d'ici. »", w: [["un moyen de transport", "een vervoermiddel"], ["appartenir à", "toebehoren aan"], ["à cent pas d'ici", "honderd passen hiervandaan"]] },
        { fr: "Kiouni — c'était le nom de la bête — […] Refus. Vingt livres ? Refus encore. Quarante livres ? Refus toujours.", w: [["la bête", "het dier"], ["le refus", "de weigering"]] },
        { fr: "A deux mille livres, l'Indien se rendit.", w: [["deux mille", "tweeduizend"], ["se rendre", "zich gewonnen geven"]] },
        { fr: "« Par mes babouches, s'écria Passepartout, voilà qui met à un beau prix la viande d'éléphant ! »", w: [["par mes babouches", "bij mijn sloffen! (uitroep)"], ["s'écria", "riep uit"], ["un beau prix", "een flinke prijs"], ["la viande", "het vlees"]] }
      ],
      linesSimple: [
        { fr: "En Inde, le train s'arrête : « Tout le monde descend ! »", w: [["s'arrêter", "stoppen"]] },
        { fr: "Il n'y a plus de rails.", w: [["les rails", "de rails"]] },
        { fr: "Fogg dit calmement : « J'irai à pied. »", w: [["à pied", "te voet"]] },
        { fr: "Passepartout trouve un éléphant. Il s'appelle Kiouni.", w: [["trouver", "vinden"]] },
        { fr: "L'Indien dit non, non, non… Fogg paie deux mille livres !", w: [["payer", "betalen"]] },
        { fr: "Passepartout crie : « C'est un éléphant très cher ! »", w: [["cher", "duur"]] }
      ],
      moral: { fr: "Pour Fogg, le temps vaut plus que l'argent : il paie ce qu'il faut pour ne pas perdre un jour.", nl: "Voor Fogg is tijd meer waard dan geld: hij betaalt wat nodig is om geen dag te verliezen." },
      vocab: [["descendre", "uitstappen"], ["le chemin de fer", "de spoorweg"], ["à pied", "te voet"], ["l'éléphant", "de olifant"], ["le refus", "de weigering"], ["le prix", "de prijs"]],
      quiz: [
        { q: "Wat zegt Fogg als de spoorlijn ophoudt?", options: ["« J'irai à pied »", "« Je rentre »", "« Quel malheur ! »"], answer: 0, explain: "Hij blijft kalm: dan gaat hij te voet." },
        { q: "Welke zin laat zien dat de Indiër lang weigert?", options: ["« Refus. Vingt livres ? Refus encore. Quarante livres ? Refus toujours. »", "« Un éléphant ! »", "« Les voyageurs descendent ici. »"], answer: 0, explain: "Drie keer nee!" },
        { q: "Voor hoeveel geeft de Indiër zich gewonnen?", options: ["2000 pond", "40 pond", "20 pond"], answer: 0, explain: "« A deux mille livres, l'Indien se rendit. »" }
      ],
      challenge: [{ q: "Wat bedoelt Passepartout met « la viande d'éléphant » tegen « un beau prix »?", options: ["Een grap: dat is wel heel duur betaald voor een olifant", "Hij wil de olifant opeten", "Olifantenvlees is goedkoop"], answer: 0, explain: "Passepartout maakt een grapje over de enorme prijs." }]
    },
    {
      id: "jour", img: "img/foto/ve_illu_34.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", level: "B1", emoji: "⏰", titleFr: "Le jour gagné", titleNl: "De gewonnen dag", auteur: "Jules Verne, chapitres XXXVI–XXXVII",
      predict: { scenario: "Fogg is terug in Londen en denkt dat hij te laat is: weddenschap verloren. De volgende dag gaat Passepartout naar de dominee om de bruiloft van Fogg en Aouda te regelen…", v: "Wat zou Passepartout bij de dominee kunnen ontdekken?" },
      lines: [
        { fr: "« Parce que demain… c'est dimanche ! — Non… aujourd'hui… samedi. »", w: [["demain", "morgen"], ["aujourd'hui", "vandaag"]] },
        { fr: "« Si, si, si, si ! s'écria Passepartout. Vous vous êtes trompé d'un jour !", w: [["s'écria", "riep uit"], ["se tromper d'un jour", "zich een dag vergissen"]] },
        { fr: "Nous sommes arrivés vingt-quatre heures en avance… mais il ne reste plus que dix minutes !… »", w: [["en avance", "te vroeg"], ["il ne reste plus que", "er zijn nog maar"]] },
        { fr: "[…] Phileas Fogg avait, « sans s'en douter », gagné un jour sur son itinéraire,", w: [["sans s'en douter", "zonder het te vermoeden"], ["gagné", "gewonnen"], ["l'itinéraire", "de route"]] },
        { fr: "[…] en marchant vers l'est, Phileas Fogg allait au-devant du soleil […].", w: [["en marchant vers l'est", "door naar het oosten te reizen"], ["aller au-devant de", "tegemoet gaan"]] },
        { fr: "Rien, dira-t-on ? Rien, soit, si ce n'est une charmante femme, qui […] le rendit le plus heureux des hommes !", w: [["dira-t-on", "zal men zeggen"], ["soit", "goed dan"], ["si ce n'est", "behalve"], ["le rendit", "maakte hem"]] },
        { fr: "En vérité, ne ferait-on pas, pour moins que cela, le Tour du Monde ?", w: [["en vérité", "werkelijk"], ["pour moins que cela", "voor minder dan dat"]] }
      ],
      linesSimple: [
        { fr: "Passepartout va voir le pasteur pour le mariage.", w: [["le mariage", "de bruiloft"]] },
        { fr: "Le pasteur dit : « Aujourd'hui, c'est samedi. »", w: [["aujourd'hui", "vandaag"]] },
        { fr: "Samedi ?! Fogg pense que c'est dimanche ! Il s'est trompé d'un jour.", w: [["se tromper", "zich vergissen"]] },
        { fr: "Il reste seulement dix minutes. Passepartout court très vite !", w: [["courir", "rennen"]] },
        { fr: "En allant vers l'est, Fogg a gagné un jour.", w: [["gagner", "winnen"]] },
        { fr: "Il gagne son pari — et surtout, il trouve le bonheur avec Aouda.", w: [["le bonheur", "het geluk"]] }
      ],
      moral: { fr: "Le plus beau gain du voyage n'est pas l'argent, mais le bonheur et l'amour.", nl: "De mooiste winst van de reis is niet het geld, maar geluk en liefde." },
      vocab: [["demain", "morgen"], ["se tromper", "zich vergissen"], ["en avance", "te vroeg"], ["gagner", "winnen"], ["vers l'est", "naar het oosten"], ["le bonheur", "het geluk"]],
      quiz: [
        { q: "Welke dag denkt Fogg dat het morgen is?", options: ["Zondag", "Zaterdag", "Vrijdag"], answer: 0, explain: "« Parce que demain… c'est dimanche ! — Non… aujourd'hui… samedi. »" },
        { q: "Welke zin verklaart waarom Fogg een dag wint?", options: ["« en marchant vers l'est, Phileas Fogg allait au-devant du soleil »", "« il ne reste plus que dix minutes »", "« Si, si, si, si ! »"], answer: 0, explain: "Wie naar het oosten om de aarde reist, gaat de zon tegemoet en wint 24 uur." },
        { q: "Wat heeft Fogg volgens de laatste zinnen echt gewonnen?", options: ["Een charmante vrouw die hem de gelukkigste man maakt", "Alleen 20.000 pond", "Een nieuw huis"], answer: 0, explain: "« si ce n'est une charmante femme, qui […] le rendit le plus heureux des hommes »." }
      ],
      challenge: [
        { q: "Wat betekent « sans s'en douter »?", options: ["Zonder het te vermoeden", "Zonder te twijfelen", "Zonder douche"], answer: 0, explain: "se douter de = vermoeden." },
        { q: "Hoe eindigt de roman — met welke vraag?", options: ["Zou je voor minder dan dat niet de wereld rondreizen?", "Wie heeft het geld gestolen?", "Waar is Passepartout?"], answer: 0, explain: "« En vérité, ne ferait-on pas, pour moins que cela, le Tour du Monde ? »" }
      ]
    }
  ]
};

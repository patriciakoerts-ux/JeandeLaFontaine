/* =========================================================
   THEMA — Montesquieu · Lettres persanes
   Niveau: havo 3–5 (A1–B1): originele brieven A2–B1, oefenteksten A1–B1.
   Leesteksten = ORIGINELE fragmenten uit de Lettres persanes (1721, rechtenvrij),
   gecontroleerd tegen Wikisource en schoolbronnen. Spelling gemoderniseerd
   (bv. « étaient » i.p.v. « étoient »); weglatingen staan als […].
   Elk fragment heeft ook een makkelijkere versie (eigen bewerking).
   ========================================================= */
window.THEMA_PAKKETTEN = window.THEMA_PAKKETTEN || {};
THEMA_PAKKETTEN.montesquieu = {
  id: "montesquieu",
  naam: "Montesquieu — Lettres persanes",
  kort: "Montesquieu",
  emoji: "✉️",
  niveau: "havo 3–5 (A1–B1)",
  beschrijving: "Twee Perzen bekijken Parijs en schrijven brieven naar huis — met de échte zinnen van Montesquieu: « Comment peut-on être Persan ? », de koning-tovenaar, de mode en de fabel van de Troglodieten. Eindopdracht: je eigen « lettre persane » over jouw wereld.",
  features: { atelier: true, banque: true, groeipad: true, immersive: true },
  auteur: { naam: "Montesquieu (1689–1755)", img: "img/personages/auteur_montesquieu.jpg" },
  gids: { naam: "Rica", volledig: "Rica, voyageur persan", img: "img/gids-montesquieu.svg", emoji: "✉️" },
  badges: {
    m1: { name: "Lezer van de Verlichting", icon: "💡" },
    m2: { name: "Reiziger uit Ispahan", icon: "🐪" },
    m3: { name: "Scherpe blik", icon: "👁️" },
    m3b: { name: "Kenner van de Verlichting", icon: "☕" },
    m4: { name: "Satiricus", icon: "🎭" },
    m5: { name: "Briefschrijver", icon: "✉️" },
    m6: { name: "Gepubliceerd briefschrijver", icon: "🏆" }
  },
  teksten: {
    titel: "Lettres persanes — Montesquieu",
    seal: "LP",
    onboardingTitel: "Comment peut-on<br /><span>être Persan ?</span>",
    ondertitel: "Montesquieu en de « Lettres persanes » — Frans · Havo 4–5 / vwo",
    welkom: "<em>« Salut ! Je suis <strong>Rica</strong>. Je viens d'Ispahan, en Perse, et je découvre Paris. Les Français sont vraiment étranges… Tu veux lire mes lettres ? Dis-moi d'abord qui tu es… »</em>",
    citaat: "« Comment peut-on être Persan ? » — Montesquieu, Lettres persanes (1721)",
    menuTeksten: "📚 Brieven",
    menuAtelier: "✒️ Brievenatelier",
    klascodeEmoji: "✉️",
    klascodeTitel: "Lettres persanes",
    kaartIntro: "Reis met Rica en Usbek van Ispahan naar Parijs. Voltooi elk hoofdstuk om het volgende te ontgrendelen.",
    tekstenKop: "📚 Brieven uit de « Lettres persanes »",
    tekstenIntro: "Échte zinnen van Montesquieu (spelling gemoderniseerd), met woordhulp. Te moeilijk? Elke brief heeft een makkelijkere versie. Begin je net? Kies dan een ✏️ oefentekst: een vereenvoudigde brief (A1/A2). Kies je niveau: 🟢 A1, 🟡 A2 of 🔴 B1.",
    tekstKaart: "📖 De brief (origineel, met Franse woordhulp)",
    quizKop: "❓ Begrijp je de brief?",
    moraalKop: "💡 Wat bekritiseert Montesquieu?",
    moraalVraag: "Wat wil Montesquieu met deze brief volgens jou over de Fransen zeggen? Schrijf het eerst zelf op.",
    moraalPh: "Volgens mij lacht Montesquieu hier om…",
    moraalPrefix: "La critique : ",
    moraalVergelijk: "Vergelijk: zag jij dezelfde kritiek?",
    moraalOnthul: "🔓 Toon de kritiek",
    moraalSlot: "🔒 Schrijf eerst zelf de kritiek op",
    doelOptie: "De brief begrijpen en de kritiek vinden",
    leesIntro: "📚 Leesroutine: je leest elke brief in drie fasen. Zo leer je stap voor stap leesstrategieën — juist handig bij de ironie van Montesquieu.",
    voorkennisPh: "Wat weet je al over Perzië, over Parijs rond 1720 of over de Verlichting?",
    schemaHint: "Zet de belangrijkste informatie uit de brief in het schema. Dit helpt je straks bij je eigen lettre persane.",
    rol: "Correspondent van Rica",
    certTekst: "met succes het traject « Lettres persanes » heeft voltooid, alle hoofdstukken heeft afgerond en de titel verdient van:",
    certTitel: "✉️ Briefschrijver van de Verlichting",
    certOndertekening: "Usbek & Rica",
    certPlaats: "Paris",
    wereldIntro: "Stap in de wereld van Rica. Hij gidst je rond, jij klikt op de gloeiende plekken, praat met Parijzenaars en Perzen en verzamelt Franse woorden voor je eigen brief.",
    bellevenisKlaar: "De Franse woorden die je bewaarde staan in je kit voor als je zelf je lettre persane schrijft.",
    bewaarTitel: "Bewaar voor mijn brief",
    bewaardToast: "⭐ Bewaard in jouw brievenkit",
    bewaarKort: "bewaar voor je brief",
    groeiKop: "🌱 Mijn groeipad naar mijn eigen lettre persane",
    groeiSchrijf: "Brief schrijven",
    prepKop: "🎯 Mijn voorbereiding",
    kitKop: "⭐ Mijn brievenkit",
    terugTeksten: "← Terug naar de brieven",
    leesVoor: "🔊 Lees de hele brief voor",
    geenKlasgenoten: "Nog geen klasgenoten die deze brief hebben gelezen. Bespreek je sleutelfragmenten met je buurman of buurvrouw.",
    eigenTekst: "lettre persane",
    atelierPortfolio: "✒️ Mijn lettre persane (uit het atelier)"
  },
  intro: {
    gids: "Montesquieu était un philosophe français (1689–1755).\nEn 1721, il a publié les « Lettres persanes ».\nDeux Persans, Usbek et Rica, visitent Paris et écrivent ce qu'ils voient.",
    opdracht: "Échte brieven van Montesquieu lezen in het Frans — met woordhulp en een makkelijkere versie.\nOntdekken hoe je met een « vreemde blik » kritiek kunt geven.\nJe eigen « lettre persane » over jouw wereld schrijven in het Frans.",
    uitleg: "Ga naar de Leerreis — daar zie je alle hoofdstukken.\nStap in de belevenissen en praat met Usbek, Rica en de Parijzenaars.\nLees de Brieven met de leesroutine en schrijf je brief in het Brievenatelier.\nVerdien veren en bekijk de Ranglijst.",
    chips: [["une lettre", "een brief"], ["un Persan", "een Pers"], ["étrange", "vreemd"], ["la mode", "de mode"], ["le roi", "de koning"], ["la critique", "de kritiek"]]
  },
  prepVragen: [
    "Wat heb ik geleerd over Montesquieu, Usbek en Rica?",
    "Welke nieuwe Franse woorden ken ik nu (stad, maatschappij, mode)?",
    "Wat is in mijn wereld (school, stad, sociale media) vreemd als je er met nieuwe ogen naar kijkt?",
    "Aan wie schrijf ik mijn brief, en vanuit welk personage?",
    "Welke kritiek wil ik verstoppen in mijn brief?",
    "Welke zin van Montesquieu vond ik slim of grappig, en waarom?"
  ],
  banqueBuckets: {},
  feedbackChapters: { ch2: "H2 — Comment peut-on être Persan ?", ch4: "H4 — Les Troglodytes", ch6: "H6 — Eindreflectie" },
  videoCategories: [
    { id: "fragmenten", label: "Voorgelezen brieven", desc: "Brieven uit de « Lettres persanes », voorgelezen.", icon: "🎬" },
    { id: "uitleg", label: "Uitlegvideo's", desc: "Uitleg over Montesquieu, de Verlichting en satire.", icon: "🎓" },
    { id: "voorbeeld", label: "Voorbeeld-eindproducten", desc: "Voorbeelden van lettres persanes ter inspiratie.", icon: "⭐" }
  ],
  readPrior: {
    persan: "Denk aan H2: hoe zou het zijn als iedereen op straat naar je staart omdat je er anders uitziet?",
    paris: "Denk aan H2 en H3: hoe ziet Ispahan eruit? Wat zou een Pers opvallen in Parijs rond 1720?",
    magicien: "Denk aan H1: wie was koning van Frankrijk? Waarom noemt Rica hem misschien een « tovenaar »?",
    mode: "Denk aan jezelf: hoe snel verandert de mode nu? Wat was vorig jaar « in » en nu niet meer?",
    troglodytes: "Denk aan H4: wat gebeurt er in een groep waar iedereen alleen aan zichzelf denkt?",
    vertueux: "Denk aan het vorige verhaal: de eerste Troglodieten gingen ten onder. Wat zou het verschil maken?"
  },
  stratVoorbeeld: {
    S: "Rica doet het voor bij « Comment peut-on être Persan ? »: « Ik streep « je trouvais de mes portraits partout » aan — daar zie je hoe overdreven de Parijzenaars zijn. « Lorsque j'arrivai » is minder belangrijk. »",
    Q: "Rica bij « Comment peut-on être Persan ? »: « Een zwakke vraag: Komt Rica uit Perzië? (te makkelijk). Een sterke vraag: Waarom zijn de Parijzenaars ineens niet meer geïnteresseerd als Rica Franse kleren draagt? — dan moet je de kritiek snappen. »",
    M: "Rica bij « Comment peut-on être Persan ? »: « Personages: Rica, de Parijzenaars. Eigenschap: de Parijzenaars zijn nieuwsgierig. Wil: de « exotische » Pers zien. Probleem: ze zien alleen zijn kleren, niet hem. Afloop: zonder kostuum is hij niemand. »"
  },
  vocab: {
    ville: { label: "De stad", labelFr: "La ville", icon: "🏙️", words: [
      { fr: "la rue", nl: "de straat", emoji: "🛣️" }, { fr: "la maison", nl: "het huis", emoji: "🏠" }, { fr: "la fenêtre", nl: "het raam", emoji: "🪟" },
      { fr: "le café", nl: "het café", emoji: "☕" }, { fr: "le spectacle", nl: "de voorstelling", emoji: "🎭" }, { fr: "la foule", nl: "de menigte", emoji: "👥" },
      { fr: "le palais", nl: "het paleis", emoji: "🏰" }, { fr: "l'embarras", nl: "de drukte, het gedrang", emoji: "🚦" }, { fr: "la mosquée", nl: "de moskee", emoji: "🕌" }, { fr: "le salon", nl: "de salon", emoji: "🛋️" } ] },
    societe: { label: "Maatschappij", labelFr: "La société", icon: "👑", words: [
      { fr: "le roi", nl: "de koning", emoji: "👑" }, { fr: "le pape", nl: "de paus", emoji: "⛪" }, { fr: "la cour", nl: "het hof", emoji: "🏰" },
      { fr: "le pouvoir", nl: "de macht", emoji: "⚖️" }, { fr: "la loi", nl: "de wet", emoji: "📜" }, { fr: "la liberté", nl: "de vrijheid", emoji: "🕊️" },
      { fr: "la justice", nl: "de rechtvaardigheid", emoji: "⚖️" }, { fr: "la vertu", nl: "de deugd", emoji: "🌟" }, { fr: "les sujets", nl: "de onderdanen", emoji: "👥" }, { fr: "la richesse", nl: "de rijkdom", emoji: "💰" } ] },
    mode: { label: "Mode & uiterlijk", labelFr: "La mode", icon: "👗", words: [
      { fr: "la mode", nl: "de mode", emoji: "👗" }, { fr: "l'habit (m)", nl: "de kleding", emoji: "🧥" }, { fr: "la coiffure", nl: "het kapsel", emoji: "💇" },
      { fr: "le chapeau", nl: "de hoed", emoji: "🎩" }, { fr: "le portrait", nl: "het portret", emoji: "🖼️" }, { fr: "à la mode", nl: "in de mode", emoji: "✨" },
      { fr: "démodé(e)", nl: "uit de mode", emoji: "🥱" }, { fr: "le miroir", nl: "de spiegel", emoji: "🪞" }, { fr: "la parure", nl: "de opschik, sieraden", emoji: "💎" } ] },
    personnes: { label: "Personen", labelFr: "Les personnes", icon: "🧑", words: [
      { fr: "le Persan / la Persane", nl: "de Pers", emoji: "🧔" }, { fr: "l'étranger / l'étrangère", nl: "de buitenlander", emoji: "🧳" }, { fr: "les Parisiens", nl: "de Parijzenaars", emoji: "🇫🇷" },
      { fr: "le voisin / la voisine", nl: "de buurman / buurvrouw", emoji: "🏠" }, { fr: "l'ami(e)", nl: "de vriend(in)", emoji: "🤝" }, { fr: "le professeur", nl: "de leraar", emoji: "🧑‍🏫" },
      { fr: "les élèves", nl: "de leerlingen", emoji: "🧑‍🎓" }, { fr: "les influenceurs", nl: "de influencers", emoji: "📱" } ] },
    jugement: { label: "Oordelen", labelFr: "Le jugement", icon: "🤔", words: [
      { fr: "étrange", nl: "vreemd", emoji: "🤨" }, { fr: "bizarre", nl: "raar", emoji: "😵‍💫" }, { fr: "ridicule", nl: "belachelijk", emoji: "🤡" },
      { fr: "curieux / curieuse", nl: "nieuwsgierig", emoji: "🧐" }, { fr: "pressé(e)", nl: "gehaast", emoji: "🏃" }, { fr: "vaniteux / vaniteuse", nl: "ijdel", emoji: "🦚" },
      { fr: "étonnant(e)", nl: "verbazingwekkend", emoji: "😮" }, { fr: "admirable", nl: "bewonderenswaardig", emoji: "👏" }, { fr: "injuste", nl: "onrechtvaardig", emoji: "😠" }, { fr: "extraordinaire", nl: "buitengewoon", emoji: "🤩" } ] },
    lettre: { label: "De brief", labelFr: "La lettre", icon: "✉️", words: [
      { fr: "Cher … / Chère …", nl: "Beste …", emoji: "✉️" }, { fr: "la lettre", nl: "de brief", emoji: "📜" }, { fr: "écrire", nl: "schrijven", emoji: "✒️" },
      { fr: "raconter", nl: "vertellen", emoji: "🗣️" }, { fr: "découvrir", nl: "ontdekken", emoji: "🔍" }, { fr: "Tu ne le croirais pas…", nl: "Je zou het niet geloven…", emoji: "😲" },
      { fr: "Ici, …", nl: "Hier …", emoji: "📍" }, { fr: "Adieu.", nl: "Vaarwel.", emoji: "👋" }, { fr: "la date", nl: "de datum", emoji: "📅" } ] }
  },
  phrases: [
    { cat: "Begin", fr: "Cher Usbek, je suis à … depuis un mois.", nl: "Beste Usbek, ik ben al een maand in …" },
    { cat: "Begin", fr: "Chère amie, je découvre un pays étrange.", nl: "Lieve vriendin, ik ontdek een vreemd land." },
    { cat: "Begin", fr: "Je t'écris de … ", nl: "Ik schrijf je vanuit …" },
    { cat: "Observatie", fr: "Ici, les gens …", nl: "Hier … de mensen …" },
    { cat: "Observatie", fr: "Tu ne le croirais pas : …", nl: "Je zou het niet geloven: …" },
    { cat: "Observatie", fr: "Ils ne marchent pas, ils courent !", nl: "Ze lopen niet, ze rennen!" },
    { cat: "Observatie", fr: "Chaque jour, ils regardent un petit écran magique.", nl: "Elke dag kijken ze naar een klein magisch scherm." },
    { cat: "Oordeel", fr: "C'est une chose bien extraordinaire !", nl: "Dat is wel heel bijzonder!" },
    { cat: "Oordeel", fr: "Je trouve cela très étrange.", nl: "Ik vind dat heel vreemd." },
    { cat: "Oordeel", fr: "Ils pensent être libres, mais…", nl: "Ze denken dat ze vrij zijn, maar…" },
    { cat: "Vergelijking", fr: "Chez nous, à Ispahan, …", nl: "Bij ons, in Ispahan, …" },
    { cat: "Vergelijking", fr: "Ce n'est pas comme chez nous.", nl: "Het is niet zoals bij ons." },
    { cat: "Einde", fr: "Comment peut-on être … ?", nl: "Hoe kun je nou … zijn?" },
    { cat: "Einde", fr: "Je t'écrirai bientôt. Adieu.", nl: "Ik schrijf je snel weer. Vaarwel." }
  ],
  atelier: {
    titel: "✒️ L'Atelier de la lettre persane — schrijf je eigen brief",
    intro: "Doe wat Montesquieu deed: kijk met de ogen van een buitenstaander naar iets heel gewoons in jouw wereld (school, de stad, sociale media) — en laat zien hoe vreemd het eigenlijk is. Kies stap voor stap en schrijf dan je brief in het Frans.",
    dobbelHint: "Even geen idee? Laat het lot een plek, mensen en een oordeel voor je kiezen.",
    previewKop: "📜 Jouw brief tot nu toe",
    stappen: [
      { key: "debut", label: "Aanhef", titel: "Kies je aanhef", uitleg: "Een lettre persane begint met een aanhef aan een vriend thuis.", type: "zin", cat: "Begin" },
      { key: "lieu", label: "Plek", titel: "Waar ben je?", uitleg: "Waar kijk jij als vreemdeling rond?", type: "chips", bucket: "ville", max: 1 },
      { key: "personnes", label: "Mensen", titel: "Wie bekijk je?", uitleg: "Over welke mensen schrijf je? (Rica: de Parijzenaars)", type: "chips", bucket: "personnes", max: 2 },
      { key: "observation", label: "Observatie", titel: "Wat zie je?", uitleg: "Beschrijf iets gewoons alsof je het nog nooit hebt gezien.", type: "zin", cat: "Observatie" },
      { key: "jugement", label: "Oordeel", titel: "Wat vind je ervan?", uitleg: "Kies één of twee woorden. Montesquieu is vaak ironisch!", type: "chips", bucket: "jugement", max: 2 },
      { key: "fin", label: "Slot", titel: "Kies je slotzin", uitleg: "Eindig met een verrassende vraag of een afscheid.", type: "zin", cat: "Einde" },
      { key: "story", label: "Schrijven", titel: "Schrijf je lettre persane", uitleg: "Schrijf in het Frans: aanhef, waar je bent, wat je ziet, wat je ervan vindt, vergelijking met « chez nous », slot. Begin eventueel met je keuzes (knop hieronder).", type: "tekst", placeholder: "Cher Usbek, je suis à … depuis un mois. Ici, les gens … Tu ne le croirais pas : … Chez nous, à Ispahan, … Adieu." }
    ],
    preview: function (g, ga) {
      const t = [];
      if (g("debut")) t.push(g("debut"));
      if (ga("lieu").length) t.push("Aujourd'hui, je suis dans " + ga("lieu")[0] + ".");
      if (ga("personnes").length) t.push("J'observe " + ga("personnes").join(" et ") + ".");
      if (g("observation")) t.push(g("observation"));
      if (ga("jugement").length) t.push("C'est " + ga("jugement").join(" et ") + " !");
      if (g("fin")) t.push(g("fin"));
      return t.join("\n");
    },
    voorbeeld: "<p><strong>Rica à Usbek, à Ispahan</strong><br>Cher Usbek, je suis dans une école hollandaise depuis un mois. Tu ne le croirais pas : chaque jour, les élèves regardent un petit écran magique dans leur main. Ils ne se parlent pas, mais ils rient devant l'écran ! Une sonnerie sonne, et tout le monde court vers une autre salle. Chez nous, à Ispahan, on prend son temps. Je trouve cela très étrange. Comment peut-on vivre si vite ? Adieu.</p>",
    checklist: ["Mijn brief heeft een aanhef en een slot", "Ik beschrijf iets gewoons alsof ik het voor het eerst zie", "Ik vergelijk het met « chez nous »", "Er zit een (ironisch) oordeel of verborgen kritiek in", "Ik heb mijn tekst nog één keer overgelezen"],
    minWords: 50
  },
  commissie: {
    icoon: "🕯️", tekstNaam: "Jouw lettre persane",
    intro: ["Welkom in het <strong>salon van Madame de Lambert</strong>, waar Montesquieu zelf vaak kwam. Vanavond wordt jouw brief voorgelezen. Je bent geen leerling die een opdracht maakt — je bent een <strong>schrijver die feedback krijgt</strong>.", "Vier lezers geven hun mening. De pen blijft van jou!"],
    reviewers: [
      { icon: "👒", name: "1. Madame de Lambert, de salonvrouw", sub: "Zij let op vorm en stijl", intro: "Een brief begint en eindigt netjes, mon ami.",
        checks: [
          { t: "woorden", n: 50, ok: "Je brief is lang genoeg om voor te lezen in het salon.", tip: "Schrijf minstens 50 woorden: geef je lezer meer om over na te denken." },
          { t: "bevat", w: ["mon cher", "ma chère", "cher ", "chère ", "mon ami", "mon amie"], ok: "Je brief heeft een aanhef aan een vriend.", tip: "Begin met een aanhef, bijvoorbeeld « Mon cher Ibben, »." }
        ] },
      { icon: "🐪", name: "2. Rica, de Perzische reiziger", sub: "Hij kijkt alles met vreemde ogen", intro: "Laat me iets gewoons zien alsof ik het nooit eerder zag!",
        checks: [
          { t: "bevat", w: ["étrange", "bizarre", "étonn", "incroyable", "curieux", "curieuse", "drôle", "ridicule", "extraordinaire", "je m'étonne"], ok: "Je laat je verbazing zien — de vreemde blik werkt.", tip: "Laat je verbazing zien: « C'est très étrange… », « Je m'étonne que… »" },
          { t: "veld", k: "observation", ok: "Je beschrijft een concrete observatie.", tip: "Beschrijf in het atelier één ding heel precies, zonder de gewone naam te gebruiken (bijv. de smartphone = « un petit miroir noir »)." }
        ] },
      { icon: "🧐", name: "3. De censor van de koning (1721)", sub: "Hij zoekt kritiek tussen de regels", intro: "Ik lees wat je níet hardop zegt…",
        checks: [
          { t: "bevat", w: ["pourtant", "mais", "ils croient", "ils pensent", "on dit", "ils disent", "comme si"], ok: "Je kritiek zit slim verpakt — dat is echte ironie.", tip: "Verpak je kritiek met ironie: « Ils ont mille amis, et pourtant ils sont seuls. »" }
        ], vraag: "Zou de censor jouw brief verbieden? Welke zin is het scherpst?" },
      { icon: "🧑‍🎓", name: "4. De lezer van nu", sub: "Een Franse scholier van jouw leeftijd", intro: "Herken ik mijn eigen wereld?",
        checks: [
          { t: "bevat", w: ["école", "téléphone", "écran", "réseaux", "internet", "smartphone", "miroir", "professeur", "train", "magasin", "vélo", "message", "vidéo", "jeu", "mode", "cantine", "voiture"], ok: "Je beschrijft iets uit de wereld van nu.", tip: "Kies iets uit jouw wereld: l'école, le téléphone, les réseaux sociaux…" },
          { t: "bevat", w: ["lune", "2026", "2025", "de groningue", "d'amsterdam", "à paris", "je t'écrirai", "adieu"], ok: "Je sluit af zoals Montesquieu: met plaats en datum of een groet.", tip: "Sluit af met plaats en (Perzische) datum, bijv. « De Groningue, le 12 de la lune de Saphar, 2026. »" }
        ] }
    ],
    extraTip: "Voeg nog één zin toe waarin je iets gewoons beschrijft zonder de gewone naam te gebruiken."
  },
  immersive: {
    ch1: { title: "Het kasteel van La Brède", subtitle: "Waar Montesquieu werd geboren · Hoofdstuk 1", emoji: "💡", pano: "img/foto/flat_labrede.jpg", flat: true, startX: 0.5, ambient: "study",
      attribution: "Echte foto: Château de La Brède (Gironde) — Hervé Devred · CC BY-SA 3.0 · Wikimedia Commons",
      guide: ["Salut ! Ik ben Rica. Dit is het échte kasteel van mijn schepper, Montesquieu: La Brède, bij Bordeaux. Sleep over de foto.", "Klik op de gloeiende plekken (❓) en ontdek wie hij was. Maak de opdracht om verder te komen."],
      hotspots: [
        { x: 25, y: 54, ico: "🏰", card: { title: "Een kasteel in het water", text: "La Brède staat midden in een brede gracht. Hier werd Charles-Louis de Secondat, de latere baron de <strong>Montesquieu</strong>, in <strong>1689</strong> geboren.", words: [["le château", "het kasteel"], ["l'eau (f)", "het water"]] } },
        { x: 62, y: 42, ico: "📚", card: { title: "De bibliotheek", img: "img/foto/mo_labrede_oud.jpg", text: "Binnen had Montesquieu een enorme bibliotheek met duizenden boeken over geschiedenis, recht en verre landen. Hij las graag reisverhalen over Perzië.<br><small>Tekening: Louis-Désiré Thiénon · Public domain · Wikimedia Commons</small>", words: [["la bibliothèque", "de bibliotheek"], ["lire", "lezen"]], goto: "fables" } },
        { x: 44, y: 42, ico: "✒️", card: { title: "Het bureau", text: "In <strong>1721</strong> verscheen zijn eerste grote boek: de <em>Lettres persanes</em>. Zonder zijn naam erop — het was te gevaarlijk!", words: [["publier", "publiceren"], ["dangereux", "gevaarlijk"]] } },
        { x: 80, y: 32, ico: "📜", card: { title: "De scheiding der machten", text: "Later schreef hij <em>De l'esprit des lois</em> (1748). Zijn idee: de macht moet verdeeld worden over wetgevers, regering en rechters. Dat idee staat nog steeds in grondwetten over de hele wereld!", words: [["le pouvoir", "de macht"], ["la loi", "de wet"]] } },
        { x: 13, y: 50, ico: "🗺️", card: { title: "De kaart van Perzië", text: "Ispahan was de prachtige hoofdstad van Perzië (het huidige Iran). Montesquieu kende het uit reisboeken van Franse reizigers.", words: [["la Perse", "Perzië"], ["la capitale", "de hoofdstad"]] } },
        { x: 92, y: 55, ico: "🍇", type: "character", name: "De wijnboer van La Brède", img: "img/personages/mo_wijnboer.jpg", emoji: "🍇", lines: [
          { text: "Bonjour ! Monsieur le baron de Montesquieu fait aussi du vin.", lang: "fr-FR" },
          { text: "Meneer de baron is niet alleen filosoof: hij verkoopt ook wijn uit Bordeaux, tot in Engeland!", lang: "nl-NL" },
          { text: "Il aime beaucoup voyager et observer les gens.", lang: "fr-FR" } ] },
        { x: 72, y: 80, ico: "❓", type: "task", quiz: { q: "Waarom verscheen de Lettres persanes zonder de naam van Montesquieu?", options: ["Kritiek op koning en kerk was gevaarlijk", "Hij was zijn naam vergeten", "Het was een boek van Rica"], answer: 0, explain: "Juist! Met censuur kon kritiek je duur komen te staan." } }
      ] },
    ch2: { title: "Ispahan, de hoofdstad van Perzië", subtitle: "Het plein Naqsh-e Jahan · Hoofdstuk 2", emoji: "🐪", pano: "img/foto/flat_isfahan.jpg", flat: true, startX: 0.5, ambient: "palace",
      attribution: "Echte panoramafoto van het Naqsh-e Jahan-plein, Isfahan — Amir Pashaei · CC BY-SA 4.0 · Wikimedia Commons",
      guide: ["Welkom in Ispahan, mijn thuis! Dit is het grote plein, ruim 500 meter lang. Sleep met je muis van links naar rechts.", "Usbek en ik vertrekken binnenkort naar Frankrijk. Klik op de plekken en praat met ons."],
      hotspots: [
        { x: 57, y: 17, ico: "🕌", card: { title: "La mosquée", img: "img/foto/mo_isfahan_moskee.jpg", text: "Achter op het plein staat de grote moskee met blauwe tegels en koepels. Rica schrijft later: « Paris est aussi grand qu'Ispahan ».<br><small>📷 Phillip Maiwald Nikopol · CC BY 3.0 · Wikimedia Commons</small>", words: [["la mosquée", "de moskee"], ["la coupole", "de koepel"]] } },
        { x: 37, y: 17, ico: "🔵", card: { title: "De koepel", img: "img/foto/mo_isfahan_plein.jpg", text: "Deze lichte koepel hoort bij een kleinere moskee, speciaal voor de familie van de sjah.<br><small>📷 Alireza Javaheri · CC BY 3.0 · Wikimedia Commons</small>", words: [["bleu", "blauw"], ["le carreau", "de tegel"]] } },
        { x: 66, y: 16, ico: "🏯", card: { title: "Het paleis van de sjah", text: "Vanaf het hoge balkon van dit paleis (Ali Qapu) keek de sjah naar feesten en polowedstrijden op het plein.", words: [["le palais", "het paleis"], ["le roi", "de koning"]] } },
        { x: 47, y: 58, ico: "🧔", type: "character", name: "Usbek", img: "img/personages/mo_usbek.jpg", emoji: "🧔", lines: [
          { text: "Je suis Usbek. Je pars pour l'Europe, pour apprendre.", lang: "fr-FR" },
          { text: "Ik ben een serieuze man. Ik wil de wijsheid van het Westen leren kennen.", lang: "nl-NL" },
          { text: "J'écrirai beaucoup de lettres à mes amis.", lang: "fr-FR" } ] },
        { x: 53, y: 58, ico: "🧑", type: "character", name: "Rica", img: "img/personages/mo_rica.jpg", emoji: "🧑", lines: [
          { text: "Moi, je suis Rica. Je suis jeune et curieux.", lang: "fr-FR" },
          { text: "Ik ga met Usbek mee. Ik ben vooral benieuwd hoe grappig de Fransen zijn!", lang: "nl-NL" },
          { text: "Je vais tout observer… et tout raconter !", lang: "fr-FR" } ] },
        { x: 12, y: 50, ico: "🐪", card: { img: "img/foto/mo_martin_page_de_garde.jpg", title: "La caravane", text: "De reis van Ispahan naar Parijs duurde meer dan een jaar: met karavanen, boten en koetsen.<br><small>📷 Charles Martin · Public domain · Wikimedia Commons</small>", words: [["la caravane", "de karavaan"], ["le voyage", "de reis"]] } },
        { x: 84, y: 45, ico: "🏘️", card: { title: "De truc van Montesquieu", text: "Montesquieu deed alsof hij échte brieven van Perzen had gevonden. Zo kon hij via « vreemde ogen » kritiek geven op Frankrijk.", words: [["le regard", "de blik"], ["étranger", "vreemd, buitenlands"]] } },
        { x: 70, y: 82, ico: "❓", type: "task", quiz: { q: "Wie van de twee is jong en vooral nieuwsgierig?", options: ["Rica", "Usbek", "Montesquieu"], answer: 0, explain: "Juist! Rica is de jonge, grappige observator." } }
      ] },
    ch3: { title: "De Place Dauphine in Parijs", subtitle: "Een plein uit 1607 · Hoofdstuk 3 · 360°", emoji: "🗼", pano: "img/pano/pano_dauphine.jpg", ambient: "village",
      attribution: "Echte 360°-foto van de Place Dauphine (17e eeuw), Parijs — Alexandre Duret-Lutz · CC BY-SA 2.0 · Wikimedia Commons",
      guide: ["We zijn in Parijs! Wat een drukte. Sleep met je muis om rond te kijken.", "Klik op de plekken (❓) en kijk met mijn ogen naar de stad."],
      hotspots: [
        { yaw: 40, pitch: 18, ico: "🏠", card: { title: "Huizen in de lucht", img: "img/foto/mo_pontneuf.jpg", text: "« les maisons y sont si hautes, qu'on jugerait qu'elles ne sont habitées que par des astrologues. » — de huizen zijn zo hoog dat er alleen sterrenkijkers lijken te wonen!<br><small>📷 Nicolas-Jean-Baptiste Raguenet · Public domain · Wikimedia Commons</small>", words: [["haut(e)", "hoog"], ["l'astrologue", "de sterrenwichelaar"]] } },
        { yaw: -10, pitch: -6, ico: "🐎", card: { title: "Un bel embarras", text: "« quand tout le monde est descendu dans la rue, il s'y fait un bel embarras. » — als iedereen op straat is, is het een enorm gedrang.", words: [["la rue", "de straat"], ["l'embarras", "het gedrang"]] } },
        { yaw: -55, pitch: -4, ico: "🏃", type: "character", name: "Een gehaaste Parijzenaar", img: "img/personages/mo_parisien.jpg", emoji: "🏃", lines: [
          { text: "Pardon, pardon ! Je suis pressé !", lang: "fr-FR" },
          { text: "Opzij! Ik heb haast! Ik moet naar het hof, naar het café, naar de schouwburg…", lang: "nl-NL" },
          { text: "À Paris, on ne marche pas, on court !", lang: "fr-FR" } ] },
        { yaw: 80, pitch: -4, ico: "🧑", type: "character", name: "Rica", img: "img/personages/mo_rica.jpg", emoji: "🧑", lines: [
          { text: "Ils courent, ils volent !", lang: "fr-FR" },
          { text: "Ik loop hier al een maand rond en ik heb nog niemand rustig zien wandelen.", lang: "nl-NL" },
          { text: "Et moi, avec mes habits persans, tout le monde me regarde…", lang: "fr-FR" } ] },
        { yaw: -120, pitch: 14, ico: "⛪", card: { title: "La place Dauphine", text: "Dit plein ligt op het eiland midden in Parijs, vlak naast de Pont-Neuf — en vlakbij de Notre-Dame. Het werd in 1607 gebouwd: Rica zou deze huizen dus écht gezien hebben!", words: [["la place", "het plein"], ["l'île", "het eiland"]]} },
        { yaw: 150, pitch: -6, ico: "❓", type: "task", quiz: { q: "Wat valt Rica het meest op aan de Parijzenaars op straat?", options: ["Ze hebben altijd haast", "Ze lopen heel langzaam", "Ze blijven thuis"], answer: 0, explain: "« ils courent, ils volent »!" } }
      ] },
    ch4: { title: "Een deftige salon", subtitle: "Spiegels, kroonluchters, roddels · Hoofdstuk 4 · 360°", emoji: "🪞", pano: "img/pano/pano_wiesbaden.jpg", ambient: "palace",
      attribution: "Sfeer-360°: 19e-eeuwse salons, Stadtschloss Wiesbaden — Martin Kraft · CC BY-SA 3.0 · Wikimedia Commons",
      guide: ["Een deftige salon in Parijs. Hier praat de elite over mode, roddels en de koning. Sleep om rond te kijken.", "Klik op de plekken (❓) en luister naar de gasten — met de kritische blik van een Pers."],
      hotspots: [
        { yaw: -15, pitch: 8, ico: "🪞", card: { title: "Le miroir", text: "Rica merkt: in Parijs gaat alles over uiterlijk. Wie niet « à la mode » is, telt niet mee.", words: [["le miroir", "de spiegel"], ["l'apparence", "het uiterlijk"]] } },
        { yaw: 55, pitch: -4, ico: "👒", type: "character", name: "Een dame van de salon", img: "img/personages/mo_dame.jpg", emoji: "👒", lines: [
          { text: "Ah ! ah ! Monsieur est Persan ? C'est une chose bien extraordinaire !", lang: "fr-FR" },
          { text: "Een échte Pers! Wat exotisch! Ik moet hem aan iedereen laten zien.", lang: "nl-NL" },
          { text: "Comment peut-on être Persan ?", lang: "fr-FR" } ] },
        { yaw: 85, pitch: -4, ico: "🎩", type: "character", name: "Een heer van stand", img: "img/personages/mo_heer.jpg", emoji: "🎩", lines: [
          { text: "Ma femme a passé six mois à la campagne… Elle est complètement démodée !", lang: "fr-FR" },
          { text: "Mijn vrouw was zes maanden op het platteland. Nu is ze helemaal uit de mode!", lang: "nl-NL" },
          { text: "La mode, ça coûte cher, monsieur…", lang: "fr-FR" } ] },
        { yaw: 22, pitch: 10, ico: "🖼️", card: { title: "Le portrait", text: "« Je trouvais de mes portraits partout » — Rica wordt zo beroemd dat er overal schilderijtjes van hem hangen. Maar zonder Perzische kleren herkent niemand hem…", words: [["le portrait", "het portret"], ["partout", "overal"]] } },
        { yaw: -90, pitch: 12, ico: "👗", card: { img: "img/foto/mo_martin_p_92_93.jpg", title: "Coiffures", text: "« Quelquefois, les coiffures montent insensiblement » — kapsels worden steeds hoger, tot een « revolutie » ze weer laat zakken. Architecten moeten zelfs de deuren aanpassen!<br><small>📷 Charles Martin · Public domain · Wikimedia Commons</small>", words: [["la coiffure", "het kapsel"], ["la porte", "de deur"]] } },
        { yaw: 125, pitch: 8, ico: "❓", type: "task", quiz: { q: "Wat zegt de dame als ze hoort dat Rica een Pers is?", options: ["« Comment peut-on être Persan ? »", "« Bienvenue en France ! »", "« Quel beau chapeau ! »"], answer: 0, explain: "Juist! De beroemdste zin uit het boek." } }
      ] },
    ch5: { title: "In de koffiezaal: schrijf je brief", subtitle: "Een grote koffiezaal · Hoofdstuk 5 · 360°", emoji: "☕", pano: "img/pano/pano_santos.jpg", ambient: "village",
      attribution: "Sfeer-360°: historische koffiebeurs (1922), Santos — Fuzheado · CC BY-SA 4.0 · Wikimedia Commons",
      guide: ["Rond 1700 werd koffie de nieuwe mode in Parijs. In de cafés werd gepraat, gelezen en gediscussieerd. Sleep om rond te kijken.", "Hier schrijf ik mijn brieven. Klik op de plekken (❓) — en schrijf dan je eigen lettre persane!"],
      hotspots: [
        { yaw: -60, pitch: -6, ico: "☕", card: { title: "Le café", img: "img/foto/mo_procope.jpg", text: "Koffie was rond 1700 nog nieuw en modieus in Parijs. Cafés werden plekken waar schrijvers en filosofen samenkwamen om te discussiëren.<br><small>📷 Jean-Marie Hullot from France · CC BY-SA 2.0 · Wikimedia Commons</small>", words: [["le café", "de koffie / het café"], ["discuter", "discussiëren"]] } },
        { yaw: 60, pitch: -6, ico: "📰", card: { title: "Nouvelles", text: "In het café lees je kranten en hoor je het laatste nieuws en de roddels van het hof.", words: [["les nouvelles", "het nieuws"], ["le journal", "de krant"]] } },
        { yaw: -20, pitch: -4, ico: "🧑‍🎓", type: "character", name: "Een jonge filosoof", img: "img/personages/mo_filosoof.jpg", emoji: "🧑‍🎓", lines: [
          { text: "Avez-vous lu les Lettres persanes ? Tout le monde en parle !", lang: "fr-FR" },
          { text: "Iedereen leest dat boek! Het is grappig, maar ook gevaarlijk: het lacht om de koning en de kerk.", lang: "nl-NL" },
          { text: "C'est l'esprit des Lumières !", lang: "fr-FR" } ] },
        { yaw: 20, pitch: -4, ico: "🧔", type: "character", name: "Usbek", img: "img/personages/mo_usbek.jpg", emoji: "🧔", lines: [
          { text: "Rica rit de tout. Moi, je réfléchis.", lang: "fr-FR" },
          { text: "Rica lacht om alles; ik denk na over wat een goede samenleving is. Zoals het verhaal van de Troglodieten…", lang: "nl-NL" },
          { text: "La justice pour autrui est une charité pour nous.", lang: "fr-FR" } ] },
        { yaw: 0, pitch: 15, ico: "✉️", card: { title: "Ta lettre persane", text: "Klaar om zelf te schrijven? Kijk als een vreemdeling naar jouw school, stad of sociale media en schrijf een brief naar « Ispahan ».", words: [["la lettre", "de brief"], ["écrire", "schrijven"]], goto: "atelier" } },
        { yaw: -120, pitch: 8, ico: "❓", type: "task", quiz: { q: "Wat is de « truc » van een lettre persane?", options: ["Iets gewoons beschrijven alsof je het voor het eerst ziet", "Zo lang mogelijk schrijven", "Alleen over Perzië schrijven"], answer: 0, explain: "Juist! De vreemde blik maakt het gewone opeens vreemd — en kritiseerbaar." } }
      ] }
  },
  chapters: [
    {
      id: "mo1", num: 1, badge: "m1", emoji: "💡", title: "Qui est Montesquieu ?", subtitle: "Een filosoof van de Verlichting",
      goal: "Maak kennis met Montesquieu, de Verlichting en het idee achter de Lettres persanes.",
      steps: [
        { type: "narrative", title: "Salut, je suis Rica",
          jean: ["Salut ! Ik ben <strong>Rica</strong>, een jonge Pers uit Ispahan. Samen met mijn vriend <strong>Usbek</strong> reis ik naar Parijs.",
                 "Wij zijn bedacht door <strong>Montesquieu</strong> (1689–1755). In 1721 publiceerde hij onze brieven: de <em>Lettres persanes</em>. Zo stelt Usbek zich in de eerste brief voor:"],
          readText: "<p class=\"read-label\">📜 <em>Montesquieu — Lettres persanes (1721), Lettre XXX (Rica à Ibben)</em></p><blockquote class=\"read-quote\">« Les habitants de Paris sont d'une curiosité qui va jusqu'à l'extravagance. »</blockquote><p class=\"read-label\">🔑 <em>les habitants</em> = de inwoners · <em>la curiosité</em> = de nieuwsgierigheid · <em>l'extravagance</em> = de overdrijving, het buitensporige</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Les Parisiens sont très, très curieux.<br>Ils sont trop curieux !</blockquote>",
          check: [
            { v: "Hoe zijn de Parijzenaars volgens Rica?", options: ["Overdreven nieuwsgierig", "Verlegen", "Lui"], correct: 0 },
            { v: "In welk jaar verschenen de Lettres persanes?", options: ["1721", "1872", "1913"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — Een geheim manuscript, 1720", "intro": "Je bent een jonge secretaris op het kasteel van La Brède, bij Bordeaux. Je baas, de baron de Montesquieu, schrijft in het geheim aan een boek. Vandaag mag jij helpen.", "start": "a", "nodes": {"a": {"place": "Château de La Brède · bij Bordeaux, 1720", "img": "img/foto/mo_labrede.jpg", "cap": "Het kasteel van La Brède, omringd door water — het huis van Montesquieu. — Beeld: Jimidelyon · CC BY-SA 3.0 · Wikimedia Commons", "text": "Het kasteel staat midden in een gracht. Over de ophaalbrug kom je binnen. In de wijngaarden plukken boeren de laatste druiven.", "speaker": {"name": "De wijnboer", "img": "img/personages/mo_wijnboer.jpg"}, "fr": "Bonjour ! Monsieur le baron est dans sa bibliothèque, comme toujours.", "nl": "Goeiedag! Meneer de baron zit in zijn bibliotheek, zoals altijd.", "woorden": [["le château", "het kasteel"], ["la bibliothèque", "de bibliotheek"], ["le vin", "de wijn"]], "choices": [{"label": "📚 Naar de bibliotheek", "goto": "b"}]}, "b": {"place": "De bibliotheek", "img": "img/foto/mo_labrede_oud.jpg", "cap": "Het kasteel van La Brède, waar Montesquieu werd geboren — tekening uit de 19e eeuw. — Beeld: Louis-Désiré Thiénon (19e eeuw) · Public domain · Wikimedia Commons", "speaker": {"name": "Monsieur de Montesquieu", "img": "img/personages/auteur_montesquieu.jpg", "emoji": "🎩"}, "fr": "Ah, te voilà. Ferme bien la porte. Personne ne doit savoir ce que j'écris.", "nl": "Ah, daar ben je. Doe de deur goed dicht. Niemand mag weten wat ik schrijf.", "choices": [{"label": "« Pourquoi est-ce un secret ? »", "goto": "c"}, {"label": "« Qu'est-ce que vous écrivez ? »", "goto": "c2"}]}, "c2": {"place": "De bibliotheek", "speaker": {"name": "Monsieur de Montesquieu", "img": "img/personages/auteur_montesquieu.jpg", "emoji": "🎩"}, "fr": "Des lettres. Des lettres écrites par deux Persans qui visitent Paris.", "nl": "Brieven. Brieven van twee Perzen die Parijs bezoeken.", "choices": [{"label": "« Pourquoi est-ce un secret ? »", "goto": "c"}]}, "c": {"place": "De bibliotheek", "speaker": {"name": "Monsieur de Montesquieu", "img": "img/personages/auteur_montesquieu.jpg", "emoji": "🎩"}, "fr": "Parce que mes Persans se moquent du roi, du pape et des Parisiens. Ce n'est pas sans danger !", "nl": "Omdat mijn Perzen de spot drijven met de koning, de paus en de Parijzenaars. Dat is niet zonder gevaar!", "text": "Hij laat je een stapel brieven zien. Bovenaan staat: <em>Usbek à son ami Rustan, à Ispahan</em>.", "woorden": [["se moquer de", "de spot drijven met"], ["le danger", "het gevaar"]], "vraag": {"q": "Waarom laat Montesquieu Perzen aan het woord?", "options": ["Een buitenstaander mag zeggen wat een Fransman niet durft", "Hij spreekt zelf Perzisch", "Perzen schreven betere brieven"], "answer": 0, "explain": "Via de 'vreemde blik' kan hij kritiek verstoppen.", "goto": "d"}}, "d": {"place": "Amsterdam · een drukkerij, 1721", "speaker": {"name": "De drukker", "img": "img/personages/mo_drukker.jpg"}, "fr": "Le livre est imprimé. Sans nom d'auteur, comme vous l'avez demandé.", "nl": "Het boek is gedrukt. Zonder naam van de schrijver, zoals u vroeg.", "text": "Het boek wordt buiten Frankrijk gedrukt (op de titelpagina staat: Cologne, bij Pierre Marteau — een verzonnen drukker!). Een paar maanden later leest heel Parijs het.", "end": true}}},
        { type: "tour", title: "Belevenis — Van Ispahan naar Parijs", intro: "Volg de reis van Usbek en Rica in vijf beelden. Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/mo_labrede.jpg", name: "1. Het kasteel van La Brède", fr: "le château de La Brède", text: "Montesquieu woonde in een kasteel bij Bordeaux, met een enorme bibliotheek.", fact: "Hij was baron en ook rechter in Bordeaux. · Beeld: Jimidelyon · CC BY-SA 3.0 · Wikimedia Commons" },
            { img: "img/foto/mo_isfahan_plein.jpg", name: "2. Ispahan", fr: "Ispahan, en Perse", text: "Usbek en Rica vertrekken uit Ispahan, de prachtige hoofdstad van Perzië (nu Iran).", fact: "De stad heet nu Isfahan. · Beeld: Alireza Javaheri · CC BY 3.0 · Wikimedia Commons" },
            { img: "img/foto/mo_pontneuf.jpg", name: "3. De straten van Parijs", fr: "les rues de Paris", text: "In Parijs vindt Rica alles vreemd: de hoge huizen, de drukte, de haast.", fact: "Parijs had toen ongeveer een half miljoen inwoners. · Beeld: Nicolas-Jean-Baptiste Raguenet · Public domain · Wikimedia Commons" },
            { img: "img/foto/mo_salon.jpg", name: "4. De salon", fr: "le salon", text: "In de salons praat de elite over mode en roddels — en iedereen wil de « exotische » Pers zien.", fact: "Salons werden vaak geleid door vrouwen. · Beeld: Anicet Charles Gabriel Lemonnier · Public domain · Wikimedia Commons" },
            { img: "img/foto/mo_procope.jpg", name: "5. Het café", fr: "le café", text: "In de nieuwe koffiehuizen wordt gediscussieerd over ideeën — de Verlichting begint!", fact: "Het Café Procope in Parijs bestaat sinds 1686. · Beeld: Jean-Marie Hullot from France · CC BY-SA 2.0 · Wikimedia Commons" }
          ] },
        { type: "quiz", title: "Quiz — Montesquieu en de Verlichting", intro: "Kies het juiste antwoord. Elk goed antwoord levert een veer op!",
          questions: [
            { q: "Wat is de Verlichting (les Lumières)?", options: ["Een beweging die de rede en kritisch denken belangrijk vond", "Een uitvinding van de gloeilamp", "Een Perzisch feest"], answer: 0, explain: "Denkers van de 18e eeuw wilden met de rede (la raison) de wereld begrijpen en verbeteren." },
            { q: "Waarom laat Montesquieu Perzen aan het woord?", options: ["Via « vreemde ogen » kan hij veilig kritiek geven op Frankrijk", "Hij was zelf Pers", "Om Perzisch te leren"], answer: 0, explain: "Een buitenstaander ziet wat Fransen zelf niet meer zien — en Montesquieu loopt minder risico." },
            { q: "Wat is « la séparation des pouvoirs »?", options: ["De scheiding der machten", "De scheiding van Perzië en Frankrijk", "Een soort echtscheiding"], answer: 0, explain: "Zijn beroemdste idee uit De l'esprit des lois (1748)." },
            { q: "Wat betekent « une lettre »?", options: ["Een brief", "Een letter", "Beide"], answer: 2, explain: "Allebei! Hier gaat het om brieven." }
          ],
          challenge: [{ q: "Welk soort boek zijn de Lettres persanes?", options: ["Een briefroman", "Een fabelboek", "Een reisgids"], answer: 0, explain: "Een « roman épistolaire »: een verhaal in brieven." }] },
        { type: "order", title: "Tijdlijn — Montesquieu en zijn tijd", intro: "Zet de gebeurtenissen in de juiste volgorde.",
          items: [
            { year: "1689", label: "Montesquieu wordt geboren bij Bordeaux" },
            { year: "1715", label: "Koning Lodewijk XIV sterft" },
            { year: "1721", label: "De Lettres persanes verschijnen (zonder naam van de schrijver)" },
            { year: "1748", label: "« De l'esprit des lois »: de scheiding der machten" },
            { year: "1755", label: "Montesquieu overlijdt in Parijs" }
          ] },
        { type: "reflect", title: "Jouw blik — Met nieuwe ogen", intro: "Schrijf je antwoorden op. Gebruik minstens één Frans woord.",
          questions: ["Ben je ooit in een land geweest waar alles anders was? Wat viel je op?", "Wat zou een bezoeker uit een ander land vreemd vinden aan Nederland?"] }
      ]
    },
    {
      id: "mo2", num: 2, badge: "m2", emoji: "🐪", title: "Comment peut-on être Persan ?", subtitle: "Rica wordt een bezienswaardigheid",
      goal: "Lees de beroemdste brief en ontdek hoe Montesquieu de oppervlakkigheid van de Parijzenaars bespot.",
      steps: [
        { type: "narrative", title: "Tout le monde me regarde",
          jean: ["Toen ik in Parijs aankwam, wilde iedereen me zien — omdat ik Perzische kleren droeg. Ik voelde me een rariteit!",
                 "Toen trok ik Franse kleren aan… en opeens zag niemand me meer staan. Lees de beroemde slotzin:"],
          readText: "<blockquote class=\"read-quote\">« Ah ! ah ! Monsieur est Persan ? c'est une chose bien extraordinaire ! Comment peut-on être Persan ? »</blockquote><p class=\"read-label\">🔑 <em>c'est une chose bien extraordinaire</em> = dat is wel heel bijzonder · <em>comment peut-on</em> = hoe kan men</p>",
          check: [{ v: "Wat vinden de Parijzenaars zo vreemd?", options: ["Dat iemand Pers kan zijn", "Rica's haar", "Dat hij Frans spreekt"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Vertrek uit Ispahan", "intro": "Ispahan, Perzië, 1711. Jij bent een jonge bediende van Usbek. Je reist met hem en Rica mee naar het verre Europa.", "start": "a", "nodes": {"a": {"place": "Ispahan · het Naqsh-e Jahan-plein", "img": "img/foto/mo_isfahan_plein.jpg", "cap": "Het Naqsh-e Jahan-plein in Isfahan, met de moskee van sjeik Lotfollah. — Beeld: Alireza Javaheri · CC BY 3.0 · Wikimedia Commons", "text": "Rond het enorme plein glanzen blauwe koepels. Kooplieden roepen, kamelen blazen, ergens speelt een fluit.", "speaker": {"name": "Usbek", "img": "img/personages/mo_usbek.jpg"}, "fr": "Regarde bien Ispahan. Nous ne la reverrons pas avant longtemps.", "nl": "Kijk goed naar Ispahan. We zien haar lang niet terug.", "woorden": [["la ville", "de stad"], ["regarder", "kijken"]], "choices": [{"label": "« Pourquoi partons-nous, maître ? »", "goto": "b"}]}, "b": {"place": "Het plein", "speaker": {"name": "Usbek", "img": "img/personages/mo_usbek.jpg"}, "fr": "Pour apprendre. Je veux connaître la sagesse de l'Occident.", "nl": "Om te leren. Ik wil de wijsheid van het Westen leren kennen.", "text": "Hij zegt het niet hardop, maar jij weet dat hij ook vijanden heeft aan het hof. Het is veiliger om een tijd weg te zijn.", "choices": [{"label": "🕌 Een laatste blik in de moskee", "goto": "c"}, {"label": "🐪 Meteen naar de karavaan", "goto": "d"}]}, "c": {"place": "De moskee van sjeik Lotfollah", "img": "img/foto/mo_isfahan_moskee.jpg", "cap": "De koepel van de moskee van sjeik Lotfollah in Isfahan. — Beeld: Phillip Maiwald Nikopol · CC BY 3.0 · Wikimedia Commons", "text": "Binnen is het stil en koel. Het licht valt door kleine raampjes op de tegels: geel, blauw, goud.", "choices": [{"label": "🐪 Naar de karavaan", "goto": "d"}]}, "d": {"place": "De karavaan", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Allons-y ! Paris m'attend ! On dit que les Français sont très drôles…", "nl": "Vooruit! Parijs wacht! Ze zeggen dat de Fransen heel grappig zijn…", "text": "Rica is jong, vrolijk en nieuwsgierig. Hij springt op zijn paard.", "vraag": {"q": "Wie van de twee is de serieuze filosoof?", "options": ["Usbek", "Rica"], "answer": 0, "explain": "Usbek denkt na, Rica lacht en observeert.", "goto": "e"}, "img": "img/foto/mo_martin_page_de_garde.jpg", "cap": "Een Pers op weg naar Europa — illustratie van Charles Martin bij de « Lettres persanes ». — Beeld: Charles Martin · Public domain · Wikimedia Commons"}, "e": {"place": "Onderweg · Smyrna, Livorno, Marseille…", "text": "De reis duurt meer dan een jaar: woestijn, zee, havensteden. In elke stad schrijven Usbek en Rica brieven naar huis. Eindelijk, in 1712, zien jullie in de verte de torens van Parijs.", "end": true}}},
        { type: "match", title: "Woordenschat — Kijken en bekeken worden", intro: "Koppel het Franse woord aan de vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "la curiosité", right: "de nieuwsgierigheid" }, { left: "regarder", right: "kijken naar" }, { left: "la fenêtre", right: "het raam" }, { left: "le portrait", right: "het portret" }, { left: "l'habit", right: "de kleding" }, { left: "partout", right: "overal" }] },
        { type: "perspective", title: "Keuzepad — Wie ben jij?", intro: "Kies een personage en kijk door zijn of haar ogen.",
          options: [
            { id: "rica", label: "🧑 Rica", fr: "le jeune Persan", desc: "Je bent jong, grappig en je ziet alles. Je lacht om de Fransen — en ook een beetje om jezelf.",
              questions: [{ q: "Waarom ziet Rica zoveel dat Fransen zelf niet zien?", options: ["Hij kijkt als buitenstaander", "Hij heeft een bril", "Hij is ouder"], answer: 0, explain: "Wie nieuw is, ziet het vreemde in het gewone." }] },
            { id: "usbek", label: "🧔 Usbek", fr: "le sage", desc: "Je bent serieus en je denkt na over wetten, vrijheid en rechtvaardigheid.",
              questions: [{ q: "Waar denkt Usbek vooral over na?", options: ["Wat een goede en rechtvaardige samenleving is", "Over mode", "Over eten"], answer: 0, explain: "Usbek is de filosoof van de twee." }] },
            { id: "parisienne", label: "👒 Une Parisienne", fr: "la dame du salon", desc: "Je woont in Parijs en vindt alles wat nieuw en exotisch is fantastisch… voor even.",
              questions: [{ q: "Waarom is de Parisienne opeens niet meer geïnteresseerd in Rica?", options: ["Hij draagt nu gewone Franse kleren", "Hij is vertrokken", "Hij is ziek"], answer: 0, explain: "Zij zag alleen het kostuum, niet de mens." }] }
          ] },
        { type: "quiz", title: "Leesopdracht — Comment peut-on être Persan ?", intro: "Lees de originele brief in het Frans (met woordhulp) en beantwoord de vragen. Zoek bij elke vraag de zin die je antwoord bewijst.", readFable: "persan",
          summaryNl: "Rica vertelt dat de Parijzenaars overdreven nieuwsgierig zijn. Toen hij aankwam, wilde iedereen hem zien: mensen gingen voor de ramen staan, in het theater keken honderd toneelkijkers naar hem en er hingen overal portretten van hem. Toen hij Franse kleren aantrok, zag niemand hem meer staan. Maar zodra iemand vertelde dat hij Pers was, riep men: « Hoe kan men nou Pers zijn? »",
          questions: [
            { q: "Wat gebeurde er als Rica naar buiten ging?", options: ["Iedereen ging voor het raam staan", "Niemand zag hem", "Hij verdwaalde"], answer: 0, explain: "« Si je sortais, tout le monde se mettait aux fenêtres »." },
            { q: "Welke zin laat zien hoe overdreven zijn roem was?", options: ["« Je trouvais de mes portraits partout »", "« Lorsque j'arrivai »", "« Monsieur est Persan ? »"], answer: 0, explain: "Overal hingen portretten van hem!" },
            { q: "Wat gebeurt er als hij Franse kleren draagt?", options: ["Hij voelt zich « dans un néant affreux » — niemand ziet hem", "Hij wordt nog beroemder", "Hij wordt gearresteerd"], answer: 0, explain: "« j'entrai tout à coup dans un néant affreux »." }
          ] },
        { type: "reflect", title: "Jouw blik — Bekeken worden", intro: "Schrijf je antwoorden op.",
          questions: ["Herken je dit vandaag nog: iemand die « interessant » is om hoe hij of zij eruitziet, niet om wie hij of zij is? Geef een voorbeeld.", "Is de vraag « Comment peut-on être Persan ? » grappig, gemeen of allebei? Leg uit."] }
      ]
    },
    {
      id: "mo3", num: 3, badge: "m3", emoji: "👁️", title: "Paris vu par un Persan", subtitle: "De stad, de koning en de paus",
      goal: "Ontdek hoe Rica met humor en ironie kritiek geeft op Parijs, de koning en de paus.",
      steps: [
        { type: "narrative", title: "Ils courent, ils volent",
          jean: ["Na een maand in Parijs schrijf ik een brief naar mijn vriend Ibben. Alles is hier zo vreemd!",
                 "Let op hoe ik dingen overdrijf — dat is een trucje om de lezer aan het denken te zetten."],
          readText: "<blockquote class=\"read-quote\">« Il n'y a pas de gens au monde qui tirent mieux partie de leur machine que les Français ; ils courent, ils volent […]. »</blockquote><p class=\"read-label\">🔑 <em>tirer partie de</em> = optimaal gebruiken · <em>leur machine</em> = hun lichaam (grappig gezegd) · <em>ils volent</em> = ze vliegen</p>",
          check: [{ v: "Hoe bewegen de Fransen volgens Rica?", options: ["Ze rennen en vliegen", "Ze lopen langzaam", "Ze rijden paard"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — De eerste dag in Parijs", "intro": "Jij loopt met Rica door Parijs, in jullie Perzische kleren. Iedereen kijkt naar jullie…", "start": "a", "nodes": {"a": {"place": "Parijs · de Pont-Neuf, 1712", "img": "img/foto/mo_pontneuf.jpg", "cap": "De Pont-Neuf in Parijs — schilderij van Nicolas-Jean-Baptiste Raguenet (18e eeuw). — Beeld: Nicolas-Jean-Baptiste Raguenet · Public domain · Wikimedia Commons", "text": "Koetsen, venters, honden, bedelaars, edelen in pruiken — iedereen rent. Niemand wandelt.", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Tu as vu ? Ils ne marchent pas, ils courent, ils volent !", "nl": "Zie je dat? Ze lopen niet, ze rennen, ze vliegen!", "woorden": [["courir", "rennen"], ["voler", "vliegen"], ["la rue", "de straat"]], "choices": [{"label": "🏃 Mee de drukte in", "goto": "b"}]}, "b": {"place": "Een smalle straat", "speaker": {"name": "Een Parijzenaar", "img": "img/personages/mo_parisien.jpg"}, "fr": "Oh ! Regardez ! Un Persan ! Un vrai Persan !", "nl": "Oh! Kijk! Een Pers! Een echte Pers!", "text": "Overal gaan ramen open. Kinderen wijzen. Een dame valt bijna uit haar koets van nieuwsgierigheid.", "choices": [{"label": "😊 Vriendelijk zwaaien", "goto": "c"}, {"label": "🙈 Snel doorlopen", "goto": "c"}]}, "c": {"place": "De schouwburg, 's avonds", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Au théâtre, cent lorgnettes me regardent ! Je suis plus intéressant que la pièce !", "nl": "In het theater kijken honderd toneelkijkers naar mij! Ik ben interessanter dan het stuk!", "woorden": [["le théâtre", "het theater"], ["la lorgnette", "de toneelkijker"]], "choices": [{"label": "👔 Rica een Frans pak laten aantrekken", "goto": "d"}]}, "d": {"place": "Een café, de volgende dag", "text": "Rica draagt nu een Franse jas en een pruik. Hij zit in een café… en niemand kijkt meer naar hem. Helemaal niemand.", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Personne ne me regarde. Je suis… rien.", "nl": "Niemand kijkt naar me. Ik ben… niets.", "choices": [{"label": "« Dis-leur que tu es Persan ! »", "goto": "e"}]}, "e": {"place": "Het café", "speaker": {"name": "Een heer van stand", "img": "img/personages/mo_heer.jpg"}, "fr": "Ah ! ah ! Monsieur est Persan ? C'est une chose bien extraordinaire ! Comment peut-on être Persan ?", "nl": "Ah! Meneer is een Pers? Wat buitengewoon! Hoe kan men nou Pers zijn?", "vraag": {"q": "Wat laat dit moment zien over de Parijzenaars?", "options": ["Ze kijken alleen naar het uiterlijk en vinden alles wat anders is raar", "Ze zijn heel gastvrij", "Ze kennen Perzië heel goed"], "answer": 0, "explain": "Precies: dat is de kritiek van Montesquieu.", "goto": "f"}}, "f": {"place": "Het logement, 's nachts", "text": "Rica pakt pen en papier. « Je vais tout écrire à Ibben », zegt hij. Zo ontstaat brief 30 — de beroemdste van het boek.", "end": true}}},
        { type: "sort", title: "Sorteeropdracht — Wat ziet Rica?", intro: "Sleep elke uitspraak naar wat Rica erover zegt.", categories: ["La ville (de stad)", "Le roi (de koning)", "Les gens (de mensen)"],
          items: [{ text: "les maisons sont si hautes", correct: "La ville (de stad)" }, { text: "il s'y fait un bel embarras", correct: "La ville (de stad)" }, { text: "un grand magicien", correct: "Le roi (de koning)" }, { text: "il les fait penser comme il veut", correct: "Le roi (de koning)" }, { text: "ils courent, ils volent", correct: "Les gens (de mensen)" }, { text: "d'une curiosité qui va jusqu'à l'extravagance", correct: "Les gens (de mensen)" }] },
        { type: "quiz", title: "Leesopdracht — Paris", intro: "Lees de originele brief en beantwoord de vragen.", readFable: "paris",
          summaryNl: "Rica is een maand in Parijs. De stad is net zo groot als Ispahan, maar de huizen zijn zo hoog dat het lijkt alsof er alleen sterrenkijkers wonen. Er wonen dus heel veel mensen, en als iedereen op straat is, is het een enorm gedrang. Niemand wandelt: de Fransen rennen en vliegen.",
          questions: [
            { q: "Hoe groot is Parijs volgens Rica?", options: ["Net zo groot als Ispahan", "Veel kleiner", "Twee keer zo groot"], answer: 0, explain: "« Paris est aussi grand qu'Ispahan »." },
            { q: "Welke zin is een grappige overdrijving over de huizen?", options: ["« on jugerait qu'elles ne sont habitées que par des astrologues »", "« Nous sommes à Paris depuis un mois »", "« il s'y fait un bel embarras »"], answer: 0, explain: "De huizen zijn zo hoog dat alleen sterrenkijkers er lijken te wonen!" },
            { q: "Wat bedoelt Rica met « une ville bâtie en l'air »?", options: ["Een stad met huizen op elkaar gestapeld", "Een stad in de wolken", "Een kapotte stad"], answer: 0, explain: "« six ou sept maisons les unes sur les autres » — hoge gebouwen met veel verdiepingen." }
          ] },
        { type: "quiz", title: "Leesopdracht — Le roi magicien", intro: "Lees de originele brief en beantwoord de vragen. Let op de ironie!", readFable: "magicien",
          summaryNl: "Volgens Rica is de koning van Frankrijk de machtigste vorst van Europa. Hij heeft geen goudmijnen zoals de koning van Spanje, maar wel meer rijkdom: die haalt hij uit de ijdelheid van zijn onderdanen. Hij is een « tovenaar » die zelfs bepaalt wat zijn onderdanen denken. En er is nog een sterkere tovenaar: de paus.",
          questions: [
            { q: "Waar haalt de koning zijn rijkdom vandaan?", options: ["Uit de ijdelheid van zijn onderdanen", "Uit goudmijnen", "Uit de handel met Perzië"], answer: 0, explain: "« il les tire de la vanité de ses sujets, plus inépuisable que les mines »." },
            { q: "Welke zin laat zien hoeveel macht de koning heeft?", options: ["« il les fait penser comme il veut »", "« Il n'a point de mines d'or »", "« Le roi de France est le plus puissant prince de l'Europe »"], answer: 0, explain: "Hij bepaalt zelfs wat mensen denken!" },
            { q: "Wie is de andere, nog sterkere « magicien »?", options: ["De paus", "De koning van Spanje", "Usbek"], answer: 0, explain: "« Ce magicien s'appelle le Pape. »" }
          ],
          challenge: [{ q: "Waarom noemt Rica de koning een « magicien »?", options: ["Ironie: zo bekritiseert hij de absolute macht van de koning", "De koning kan echt toveren", "Het is een compliment"], answer: 0, explain: "Door het als magie te beschrijven, laat Montesquieu zien hoe vreemd en onredelijk die macht eigenlijk is." }] },
        { type: "reflect", title: "Jouw blik — Ironie", intro: "Denk na en schrijf je antwoorden op.",
          questions: ["Wat is ironie? Geef een voorbeeld uit de brieven.", "Welke leesstrategie hielp jou het meest om de ironie te snappen: sleutelfragmenten, zelf vragen bedenken of een schema?"] }
      ]
    },
    {
      id: "mo3b", num: "3b", badge: "m3b", emoji: "☕", title: "Paris au temps des Lumières", subtitle: "Cafés, salons, theater — Parijs rond 1721",
      goal: "Beleef het Parijs van de Verlichting: de cafés, de salons, het theater en de Académie. Ontdek waarom Montesquieu juist dáár zijn spot op richt.",
      steps: [
        { type: "narrative", title: "Au théâtre",
          jean: ["In 1715 sterft Lodewijk XIV, de Zonnekoning. Parijs haalt opgelucht adem: na het strenge hof van Versailles komt er een tijd van <strong>cafés, salons, theater en nieuwe ideeën</strong>. Dat noemen we later <strong>de Verlichting</strong> (les Lumières).",
                 "Ik, Rica, ga natuurlijk ook naar het theater. Maar wat ik daar zie… Lees mijn échte woorden uit lettre XXVIII:"],
          readText: "<p class=\"read-label\">📜 <em>Montesquieu, Lettres persanes (1721), lettre XXVIII — Rica à ***</em></p><blockquote class=\"read-quote\">« Aux deux côtés, on voit, dans de petits réduits qu'on nomme loges, des hommes et des femmes qui jouent ensemble des scènes muettes, à peu près comme celles qui sont en usage dans notre Perse. […] Il y a en bas une troupe de gens debout, qui se moquent de ceux qui sont en haut sur le théâtre, et ces derniers rient à leur tour de ceux qui sont en bas. »</blockquote><p class=\"read-label\">🔑 <em>un réduit</em> = een hokje · <em>les loges</em> = de loges (kleine balkons) · <em>des scènes muettes</em> = stomme toneelstukjes, zonder woorden · <em>debout</em> = staand · <em>se moquent de</em> = lachen uit · <em>à leur tour</em> = op hun beurt</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Au théâtre, les gens dans les loges se font des signes.<br>En bas, les gens debout se moquent des acteurs.<br>Et les acteurs rient des gens d'en bas !</blockquote>",
          check: [
            { v: "Wat doen de mensen in de loges volgens Rica?", options: ["Zelf een stil toneelstukje spelen", "Aandachtig naar het stuk kijken", "Slapen"], correct: 0 },
            { v: "Wat is hier de ‘vreemde blik’?", options: ["Rica ziet het publiek als het échte toneelstuk", "Rica begrijpt geen Frans", "Rica wil acteur worden"], correct: 0 }
          ] },
        { type: "verhaal", title: "Tijdreis — Café Procope, 1721", intro: "Parijs, voorjaar 1721. Jij bent een jonge ober in het Café Procope, het oudste café van de stad. Iedereen praat over een geheimzinnig nieuw boek…", start: "a", nodes: {
          a: { place: "Rue des Fossés-Saint-Germain · Café Procope", img: "img/foto/mo_procope.jpg", cap: "Le Procope bestaat nog steeds (foto uit 2010). — Beeld: Jean-Marie Hullot · CC BY-SA 2.0 · Wikimedia Commons", text: "Het ruikt naar koffie en kaarsvet. Aan marmeren tafeltjes zitten schrijvers, acteurs van de Comédie-Française aan de overkant, en studenten. Jij brengt kopjes koffie — een nieuwe, dure drank uit het Oosten.", woorden: [["le café", "de koffie / het café"], ["la tasse", "het kopje"], ["le serveur", "de ober"]], choices: [{ label: "☕ Breng koffie naar de tafel bij het raam", goto: "b" }] },
          b: { place: "Aan een tafeltje bij het raam", speaker: { name: "Een Parijse heer", img: "img/personages/mo_parisien.jpg" }, fr: "Vous avez lu ce petit livre ? Les Lettres persanes ! On dit qu'il vient d'Amsterdam.", nl: "Heeft u dat boekje gelezen? De Lettres persanes! Ze zeggen dat het uit Amsterdam komt.", text: "Het boek heeft geen naam van een schrijver. Het is in het buitenland gedrukt: in Frankrijk zou de censuur het misschien verbieden.", woorden: [["le livre", "het boek"], ["on dit", "men zegt"]], choices: [{ label: "« Waarom staat er geen naam op? »", goto: "c" }, { label: "« Waar gaat het over? »", goto: "c2" }] },
          c2: { place: "Aan het tafeltje", speaker: { name: "Een Parijse heer", img: "img/personages/mo_parisien.jpg" }, fr: "Deux Persans à Paris ! Ils se moquent de nous, de la mode, du roi, du pape… C'est très drôle !", nl: "Twee Perzen in Parijs! Ze lachen ons uit: de mode, de koning, de paus… Heel grappig!", choices: [{ label: "« Waarom staat er geen naam op? »", goto: "c" }] },
          c: { place: "Aan het tafeltje", speaker: { name: "Een filosoof", img: "img/personages/mo_filosoof.jpg" }, fr: "Parce que c'est dangereux, mon garçon. Critiquer le roi et l'Église, ça peut mener en prison.", nl: "Omdat het gevaarlijk is, jongen. Kritiek op de koning en de Kerk kan je in de gevangenis brengen.", text: "Hij fluistert: « Ze zeggen dat het een rechter uit Bordeaux is. Een zekere… Montesquieu. »",
            vraag: { q: "Waarom gebruikt de schrijver twee Perzen als ‘schrijvers’ van de brieven?", options: ["Zo kan hij kritiek geven zonder dat het lijkt alsof hij het zelf zegt", "Omdat hij zelf uit Perzië komt", "Omdat Perzisch makkelijker is"], answer: 0, explain: "De vreemde blik is een slimme vermomming: de Perzen zeggen wat een Fransman niet hardop mocht zeggen.", goto: "d" } },
          d: { place: "Het café, laat op de avond", text: "Aan een andere tafel ontstaat ruzie: zijn de oude Griekse schrijvers zoals Homerus beter dan de schrijvers van nu? Iedereen roept door elkaar. Jij glimlacht: precies zulke discussies beschrijft Montesquieu in zijn brief over de cafés (lettre XXXVI).", end: true } } },
        { type: "tour", title: "Belevenis — Waar Parijs nadenkt (en kletst)", intro: "Bezoek de plekken waar in de 18e eeuw over ideeën werd gepraat. Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/mo_procope.jpg", name: "1. Le café Procope (1686)", fr: "le café", text: "Het oudste café van Parijs. Koffie was nieuw en modieus. In het café lees je kranten, speel je schaak en praat je over boeken en politiek — iedereen mag binnenkomen die kan betalen.", fact: "Later kwamen hier Voltaire, Diderot en zelfs Benjamin Franklin. · Beeld: Jean-Marie Hullot · CC BY-SA 2.0 · Wikimedia Commons" },
            { img: "img/foto/mo_salon.jpg", name: "2. Le salon", fr: "het salon", text: "In de salons nodigen rijke vrouwen (les salonnières) schrijvers, wetenschappers en edelen uit voor gesprekken. Montesquieu kwam vaak in het salon van Madame de Lambert.", fact: "Dit schilderij (1812) toont het salon van Madame Geoffrin in 1755. · Beeld: Anicet Charles Gabriel Lemonnier · Public domain · Wikimedia Commons" },
            { img: "img/foto/mo_martin_p_92_93.jpg", name: "3. Le théâtre et la mode", fr: "het theater en de mode", text: "In het theater kijken mensen vooral naar elkaar: wie zit waar, wie draagt wat? Mode verandert razendsnel — Rica schrijft dat een vrouw die zes maanden weg was, terugkomt alsof ze dertig jaar weg is geweest.", fact: "Illustratie bij de Lettres persanes. · Beeld: Charles Martin · Public domain · Wikimedia Commons" },
            { img: "img/academie.jpg", name: "4. L'Académie française", fr: "de Franse Academie", text: "Veertig leden bewaken de Franse taal en werken aan een woordenboek. Rica vindt het een vreemde « rechtbank » die niemand respecteert (lettre LXXIII).", fact: "In 1721 vergaderde de Académie in het Louvre; dit gebouw (het Institut de France) is haar huis sinds 1805." },
            { img: "img/louis14.jpg", name: "5. Après Louis XIV", fr: "na Lodewijk XIV", text: "In 1715 sterft de Zonnekoning na 72 jaar regeren. Zijn achterkleinzoon is pas vijf, dus regeert een regent. Er komt meer vrijheid, maar ook chaos: in 1720 stort een systeem van papiergeld in en raken veel mensen alles kwijt.", fact: "Montesquieu spot in de brieven ook met dat papiergeld. · Beeld: Hyacinthe Rigaud (1701) · Public domain · Wikimedia Commons" }
          ] },
        { type: "fotospeur", title: "Fotospeurtocht — Le Pont-Neuf", intro: "Dit is de Pont-Neuf in Parijs, geschilderd in de 18e eeuw. Hier kwam iedereen samen: verkopers, toeschouwers, nieuwtjesjagers. Zoek minstens vijf dingen.",
          img: "img/foto/mo_pontneuf.jpg", credit: "Nicolas-Jean-Baptiste Raguenet, De Pont-Neuf en de Samaritaine (18e eeuw) — Public domain · Wikimedia Commons", needed: 5,
          spots: [
            { id: "samaritaine", x: 14, y: 42, label: "La Samaritaine", fr: "la pompe à eau", text: "Een gebouw met een waterpomp en een grote klok. Het pompte water uit de Seine voor de paleizen van de koning." },
            { id: "pont", x: 40, y: 68, label: "De Pont-Neuf", fr: "le pont", text: "De drukste plek van Parijs. Op de brug verkochten mensen boeken, liedjes en nieuwtjes. Rica zou hier ogen tekortkomen." },
            { id: "statue", x: 58, y: 57, label: "Het ruiterstandbeeld van Hendrik IV", fr: "la statue du roi", text: "Een standbeeld van een populaire koning. Koningen lieten zich overal in brons of steen zien — macht moest je zíen." },
            { id: "maisons", x: 42, y: 50, label: "De huizen van de Île de la Cité", fr: "les maisons", text: "Hoge huizen dicht op elkaar. Rica schrijft dat Parijs « een stad in de lucht » is: huizen op elkaar gestapeld (lettre XXIV)." },
            { id: "bateaux", x: 82, y: 88, label: "Vrachtboten op de Seine", fr: "les bateaux", text: "Hout, wijn en graan kwamen per boot de stad in. De Seine was de snelweg van Parijs." },
            { id: "promeneurs", x: 33, y: 89, label: "Wandelaars op de kade", fr: "les promeneurs", text: "Wandelen en gezien worden: dat deden de Parijzenaars graag. Kijk maar naar de lange jurken en de hoeden." },
            { id: "seine", x: 70, y: 72, label: "De Seine", fr: "la Seine", text: "De rivier dwars door Parijs. Er was geen kraanwater: waterdragers verkochten water uit de Seine op straat." }
          ] },
        { type: "perspective", title: "Keuzepad — Wie ben jij in Parijs, 1721?", intro: "Iedereen beleeft de nieuwe vrijheid anders. Kies een persoon en kijk door zijn of haar ogen.",
          options: [
            { id: "nouvelliste", label: "📰 Een nieuwtjesjager", fr: "le nouvelliste", desc: "Je zit elke dag in de tuin van de Tuilerieën en weet álles: oorlogen, ruzies, roddels — of je doet alsof.",
              questions: [{ q: "Waarom zou Montesquieu om jou lachen?", options: ["Je praat overal over zonder er echt iets van te weten", "Je bent heel verlegen", "Je leest nooit"], answer: 0, explain: "Net als de ‘man die alles wist’ (lettre LXXII): veel praten, weinig weten." }] },
            { id: "salonniere", label: "👒 Een salonvrouw", fr: "la salonnière", desc: "Elke dinsdag ontvang je schrijvers en geleerden in je huis. Jij bepaalt wie er mag komen en waarover gepraat wordt.",
              questions: [{ q: "Waarom waren salons zo belangrijk voor de Verlichting?", options: ["Er werden nieuwe ideeën besproken en schrijvers leerden elkaar kennen", "Er werd alleen gedanst", "De koning vergaderde er"], answer: 0, explain: "Salons waren netwerken van ideeën — en vrouwen speelden er een hoofdrol, terwijl ze aan de universiteit niet mochten studeren." }] },
            { id: "drukker", label: "🖨️ Een drukker in Amsterdam", fr: "l'imprimeur", desc: "Je drukt boeken die in Frankrijk misschien verboden zouden worden — zoals de Lettres persanes.",
              questions: [{ q: "Waarom werden veel Franse boeken in Nederland gedrukt?", options: ["Er was in de Republiek minder censuur", "Papier was er gratis", "Fransen konden niet drukken"], answer: 0, explain: "De Nederlandse Republiek was een vrijhaven voor boeken die elders verboden waren." }] }
          ] },
        { type: "quiz", title: "Leesopdracht — L'homme qui savait tout", intro: "Lees de oefentekst (naar lettre LXXII). Rica is op een avond in een Parijs gezelschap, zoals in een salon.", readFable: "oef_decisionnaire",
          summaryNl: "Rica ontmoet op een avond een man die over alles een mening heeft. Hij beslist in een kwartier over moraal, geschiedenis en natuurkunde. Als Rica over Perzië begint, spreekt de man hem tegen op basis van reisboeken. Rica besluit te zwijgen.",
          questions: [
            { q: "Over welk type salonbezoeker lacht Montesquieu hier?", options: ["Iemand die over alles een mening heeft maar niet luistert", "Iemand die nooit iets zegt", "Een buitenlander"], answer: 0, explain: "« Je n'ai jamais vu quelqu'un qui doute aussi peu. »" },
            { q: "Waarom is het grappig dat de man Rica tegenspreekt over Perzië?", options: ["Rica komt zelf uit Perzië; de man kent het alleen uit boeken", "De man is zelf een Pers", "Rica liegt"], answer: 0, explain: "De ‘vreemde blik’ draait om: de buitenstaander weet het beter dan de Parijzenaar." },
            { q: "Hoe reageert Rica?", options: ["Hij zwijgt — en dat is zijn kritiek", "Hij gaat schreeuwen", "Hij geeft de man gelijk"], answer: 0, explain: "Ironie: door te zwijgen laat Rica zien hoe absurd de man is." }
          ] },
        { type: "match", title: "Woordenschat — Les Lumières", intro: "Koppel het Franse woord aan de Nederlandse vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "les Lumières", right: "de Verlichting" }, { left: "le café", right: "het koffiehuis" }, { left: "le salon", right: "het salon" }, { left: "la censure", right: "de censuur" }, { left: "le nouvelliste", right: "de nieuwtjesjager" }, { left: "se moquer de", right: "spotten met" }] },
        { type: "reflect", title: "Jouw blik — Waar praat jij over ideeën?", intro: "Koppel de cultuur van de Verlichting aan de brieven en aan jezelf. Gebruik minstens één Frans woord uit dit hoofdstuk.",
          questions: ["In 1721 praatte men over ideeën in cafés en salons. Waar doen mensen dat nu (online, op school, thuis)? Wat is hetzelfde, wat is anders?", "Montesquieu liet zijn boek anoniem in Amsterdam drukken uit angst voor censuur. Bestaat er nu ook censuur? Geef een voorbeeld.", "Welke plek uit dit hoofdstuk (café, salon, theater, Pont-Neuf) zou jij met « vreemde ogen » beschrijven in je eigen lettre persane? Waarom?"] }
      ]
    },
    {
      id: "mo4", num: 4, badge: "m4", emoji: "🎭", title: "La mode et les Troglodytes", subtitle: "Spot en een fabel",
      goal: "Lees Rica's spot over de mode en Usbeks fabel over de Troglodieten: wat maakt een samenleving goed?",
      steps: [
        { type: "narrative", title: "Deux manières de critiquer",
          jean: ["Ik, Rica, lach om de <strong>mode</strong>: de Fransen veranderen elk seizoen van kleren en kapsels!",
                 "Usbek doet het anders: hij vertelt een <strong>fabel</strong> over een volkje in Arabië, de <strong>Troglodieten</strong>, om te laten zien wat een goede samenleving is."],
          readText: "<blockquote class=\"read-quote\">« Je trouve les caprices de la mode, chez les Français, étonnants. Ils ont oublié comment ils étaient habillés cet été ; ils ignorent encore plus comment ils le seront cet hiver. »</blockquote><p class=\"read-label\">🔑 <em>les caprices</em> = de grillen · <em>étonnant</em> = verbazingwekkend · <em>ils ignorent</em> = ze weten niet</p>",
          check: [{ v: "Wat zijn de Fransen vergeten?", options: ["Hoe ze deze zomer gekleed waren", "Hun naam", "Hun huis"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Een avond in de salon", "intro": "Je bent uitgenodigd in een deftige Parijse salon. Hier praat de elite over mode, roddels — en, heel voorzichtig, over nieuwe ideeën.", "start": "a", "nodes": {"a": {"place": "Een Parijse salon, 1715", "img": "img/foto/mo_salon.jpg", "cap": "Een literaire salon in Parijs — schilderij van Anicet Charles Gabriel Lemonnier. — Beeld: Anicet Charles Gabriel Lemonnier · Public domain · Wikimedia Commons", "text": "Kaarslicht in spiegels, zijden jurken, gepoederde pruiken. Iemand speelt klavecimbel. Een dame met een torenhoog kapsel komt op je af.", "speaker": {"name": "Een dame van de salon", "img": "img/personages/mo_dame.jpg"}, "fr": "Votre habit est démodé, mon cher ! Cette couleur, c'était l'été dernier !", "nl": "Uw kleding is uit de mode, lieve! Die kleur was van vorige zomer!", "woorden": [["démodé", "uit de mode"], ["l'habit", "de kleding"], ["l'été", "de zomer"]], "choices": [{"label": "« La mode change si vite ? »", "goto": "b"}, {"label": "« Et votre coiffure, madame ? Elle touche le plafond ! »", "goto": "b2"}]}, "b2": {"place": "De salon", "speaker": {"name": "Een dame van de salon", "img": "img/personages/mo_dame.jpg"}, "fr": "Bien sûr ! On a même dû agrandir les portes !", "nl": "Natuurlijk! Ze hebben zelfs de deuren groter moeten maken!", "choices": [{"label": "Verder ▶", "goto": "b"}], "img": "img/foto/mo_martin_p_92_93.jpg", "cap": "Parijse mode — illustratie van Charles Martin bij de « Lettres persanes ». — Beeld: Charles Martin · Public domain · Wikimedia Commons"}, "b": {"place": "De salon", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Ici, une femme qui part six mois à la campagne revient aussi démodée que si elle était partie trente ans !", "nl": "Hier komt een vrouw die zes maanden op het platteland was, terug alsof ze dertig jaar weg was!", "choices": [{"label": "👑 Luister naar het gesprek over de koning", "goto": "c"}]}, "c": {"place": "Bij de haard", "speaker": {"name": "Een heer van stand", "img": "img/personages/mo_heer.jpg"}, "fr": "Le roi est mort. Vive le roi ! Le nouveau roi n'a que cinq ans…", "nl": "De koning is dood. Leve de koning! De nieuwe koning is pas vijf…", "text": "Het is september 1715. Lodewijk XIV is net gestorven na 72 jaar regeren. Voor het eerst durven mensen een beetje vrijer te praten.", "vraag": {"q": "Waarom noemt Rica de koning in een brief een « magicien »?", "options": ["Omdat hij zelfs bepaalt wat zijn onderdanen denken", "Omdat hij kan toveren", "Omdat hij goochelt op feesten"], "answer": 0, "explain": "« il les fait penser comme il veut » — ironische kritiek op zijn macht.", "goto": "d"}}, "d": {"place": "In een rustig hoekje", "speaker": {"name": "Usbek", "img": "img/personages/mo_usbek.jpg"}, "fr": "Rica rit de tout. Moi, je me demande : qu'est-ce qui rend un peuple heureux ?", "nl": "Rica lacht om alles. Ik vraag me af: wat maakt een volk gelukkig?", "text": "Usbek begint een verhaal te vertellen over een klein volk in Arabië: de Troglodieten…", "end": true}}},
        { type: "quiz", title: "Leesopdracht — La mode", intro: "Lees de originele brief en beantwoord de vragen.", readFable: "mode",
          summaryNl: "Rica verbaast zich over de grillen van de mode. De Fransen weten niet meer wat ze deze zomer droegen, en nog minder wat ze deze winter dragen. Een vrouw die zes maanden op het platteland was, komt terug alsof ze er dertig jaar was. Kapsels worden steeds hoger, en architecten moeten zelfs de deuren aanpassen. Het hof bepaalt de mode van de stad, en de stad die van de provincie.",
          questions: [
            { q: "Hoe ziet een vrouw eruit die zes maanden op het platteland was?", options: ["Alsof ze er dertig jaar was: helemaal uit de mode", "Bruin van de zon", "Heel modern"], answer: 0, explain: "« en revient aussi antique […] que si elle s'y était oubliée trente ans »." },
            { q: "Welke zin is de grappigste overdrijving over kapsels?", options: ["« Les architectes ont été souvent obligés de hausser, de baisser et d'élargir les portes »", "« Je trouve les caprices de la mode étonnants »", "« cet hiver »"], answer: 0, explain: "De deuren moeten worden aangepast aan de kapsels!" },
            { q: "Wie bepaalt volgens de laatste zin de mode?", options: ["De vorst, via het hof", "De arme mensen", "De Perzen"], answer: 0, explain: "« Le prince imprime le caractère de son esprit à la Cour »." }
          ] },
        { type: "quiz", title: "Leesopdracht — Les Troglodytes", intro: "Lees het begin van Usbeks fabel en beantwoord de vragen.", readFable: "troglodytes",
          summaryNl: "In Arabië woonde een klein volk, de Troglodieten. Ze stamden af van oude Troglodieten die meer op dieren dan op mensen leken. Ze waren zo slecht en egoïstisch dat ze elkaar alleen maar schade deden — en daardoor gingen ze bijna allemaal ten onder.",
          questions: [
            { q: "Waar woonden de Troglodieten?", options: ["In Arabië", "In Parijs", "In Perzië"], answer: 0, explain: "« Il y avait en Arabie un petit peuple »." },
            { q: "Op wie leken hun voorouders?", options: ["Meer op dieren dan op mensen", "Op koningen", "Op engelen"], answer: 0, explain: "« ressemblaient plus à des bêtes qu'à des hommes »." },
            { q: "Wat is volgens jou de les van het begin van deze fabel?", options: ["Als iedereen alleen aan zichzelf denkt, gaat de groep ten onder", "Dieren zijn slimmer dan mensen", "Arabië is gevaarlijk"], answer: 0, explain: "Egoïsme vernietigt een samenleving." }
          ] },
        { type: "escape", title: "Escaperoom — De verborgen kritiek",
          story: "Een censor van de koning heeft de brieven van Rica in beslag genomen! Bewijs dat je de verborgen kritiek begrijpt. <strong>Lees het briefje</strong> en beantwoord de aanwijzingen. Elke goede aanwijzing geeft één letter.",
          reading: "<strong>📜 Briefje van Usbek:</strong><br><br>« Rica lacht om de Parijzenaars, die alleen naar <em>kleren</em> kijken. Hij noemt de koning een <em>tovenaar</em>, omdat die zelfs de gedachten van mensen stuurt. Hij spot met de <em>mode</em>, die elk seizoen verandert. En ik vertel over de Troglodieten: zij gingen ten onder door hun <em>egoïsme</em>. Alleen een volk met <em>deugd</em> (la vertu) wordt gelukkig. »",
          clues: [
            { ico: "👘", label: "Aanwijzing 1 — Comment peut-on être Persan ?", symbol: "R", question: "Waar kijken de Parijzenaars alleen naar?", options: ["Naar kleren", "Naar karakter", "Naar boeken"], answer: 0, explain: "Uiterlijk boven alles. Letter: R." },
            { ico: "🎩", label: "Aanwijzing 2 — De koning", symbol: "A", question: "Hoe noemt Rica de koning?", options: ["Een tovenaar", "Een held", "Een vriend"], answer: 0, explain: "« un grand magicien ». Letter: A." },
            { ico: "👗", label: "Aanwijzing 3 — De mode", symbol: "I", question: "Hoe vaak verandert de mode?", options: ["Elk seizoen", "Nooit", "Elke eeuw"], answer: 0, explain: "Zomer, winter… steeds anders. Letter: I." },
            { ico: "🏜️", label: "Aanwijzing 4 — De Troglodieten", symbol: "S", question: "Waardoor gingen de eerste Troglodieten ten onder?", options: ["Door hun egoïsme", "Door een overstroming", "Door een oorlog met Perzië"], answer: 0, explain: "Ieder voor zich = iedereen verliest. Letter: S." },
            { ico: "🌟", label: "Aanwijzing 5 — De les", symbol: "O", question: "Wat maakt een volk gelukkig volgens Usbek?", options: ["La vertu (de deugd)", "Veel goud", "Een sterke koning"], answer: 0, explain: "Rechtvaardigheid en zorg voor elkaar. Letter: O." },
            { ico: "🔑", label: "Aanwijzing 6 — Het geheim", symbol: "N", question: "Welke houding wil Montesquieu bij de lezer opwekken?", options: ["Zelf kritisch nadenken", "Blind gehoorzamen", "Alles vergeten"], answer: 0, explain: "Denk zelf! Dat is de Verlichting. Letter: N." }
          ],
          code: "RAISON", codeHint: "6 letters — het Franse woord voor « de rede », het sleutelwoord van de Verlichting.", success: "De censor is verslagen: jij hebt de verborgen kritiek ontrafeld! Je bent nu Satiricus." }
      ]
    },
    {
      id: "mo5", num: 5, badge: "m5", emoji: "✉️", title: "Ma lettre persane", subtitle: "Jouw wereld met vreemde ogen",
      goal: "Lees het slot van de Troglodieten-fabel en schrijf in het atelier je eigen lettre persane.",
      steps: [
        { type: "narrative", title: "La justice pour autrui",
          jean: ["Gelukkig loopt het verhaal van de Troglodieten goed af: twee rechtvaardige mannen beginnen opnieuw.",
                 "Hun les: « la justice pour autrui est une charité pour nous » — wie rechtvaardig is voor een ander, doet zichzelf een plezier. Lees het fragment in 📚 Brieven: « Les Troglodytes vertueux »."],
          readText: "<blockquote class=\"read-quote\">« Il y avait dans ce pays deux hommes bien singuliers : ils avaient de l'humanité ; ils connaissaient la justice ; ils aimaient la vertu […]. »</blockquote><p class=\"read-label\">🔑 <em>singulier</em> = bijzonder · <em>l'humanité</em> = de menselijkheid · <em>la vertu</em> = de deugd</p>",
          check: [{ v: "Wat hadden de twee mannen?", options: ["Menselijkheid, rechtvaardigheid en deugd", "Veel geld", "Een leger"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Het café en jouw brief", "intro": "Parijs, een koffiehuis vol filosofen en schrijvers. Hier word jij zelf een briefschrijver.", "start": "a", "nodes": {"a": {"place": "Parijs · Café Procope", "img": "img/foto/mo_procope.jpg", "cap": "Café Procope in Parijs, het oudste café van de stad (1686). — Beeld: Jean-Marie Hullot from France · CC BY-SA 2.0 · Wikimedia Commons", "text": "Het ruikt naar koffie, toen nog een modieuze nieuwigheid. Aan elk tafeltje wordt gediscussieerd, gelezen, geschreven.", "speaker": {"name": "Een jonge filosoof", "img": "img/personages/mo_filosoof.jpg"}, "fr": "Vous avez lu les « Lettres persanes » ? Tout Paris en parle !", "nl": "Heeft u de Lettres persanes gelezen? Heel Parijs praat erover!", "woorden": [["le café", "de koffie / het café"], ["lire", "lezen"]], "choices": [{"label": "« Oui ! C'est très drôle. »", "goto": "b"}, {"label": "« Non, c'est quoi ? »", "goto": "b2"}]}, "b2": {"place": "Café Procope", "speaker": {"name": "Een jonge filosoof", "img": "img/personages/mo_filosoof.jpg"}, "fr": "Deux Persans regardent Paris. Et nous découvrons que nous sommes ridicules !", "nl": "Twee Perzen kijken naar Parijs. En wij ontdekken dat wíj belachelijk zijn!", "choices": [{"label": "Verder ▶", "goto": "b"}]}, "b": {"place": "Café Procope", "speaker": {"name": "Een jonge filosoof", "img": "img/personages/mo_filosoof.jpg"}, "fr": "Le secret : regarder sa propre ville comme un étranger. Tout devient bizarre !", "nl": "Het geheim: naar je eigen stad kijken als een vreemdeling. Alles wordt raar!", "vraag": {"q": "Wat is de 'truc' van een lettre persane?", "options": ["Iets gewoons beschrijven alsof je het voor het eerst ziet", "Zo veel mogelijk moeilijke woorden gebruiken", "Alleen over Perzië schrijven"], "answer": 0, "explain": "De vreemde blik maakt het gewone zichtbaar — en kritiseerbaar.", "goto": "c"}}, "c": {"place": "Café Procope", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "À toi ! Imagine : tu es un Persan dans TON école. Qu'est-ce qui est étrange ?", "nl": "Jouw beurt! Stel je voor: jij bent een Pers in JOUW school. Wat is daar raar?", "choices": [{"label": "📱 Iedereen staart naar een klein scherm", "goto": "d"}, {"label": "🔔 Een bel en iedereen rent naar een ander lokaal", "goto": "d"}, {"label": "👟 Iedereen draagt dezelfde schoenen", "goto": "d"}]}, "d": {"place": "Café Procope", "speaker": {"name": "Rica", "img": "img/personages/mo_rica.jpg"}, "fr": "Parfait ! Commence ta lettre : « Cher Usbek… »", "nl": "Perfect! Begin je brief: « Beste Usbek… »", "text": "Rica schuift je een vel papier en een ganzenveer toe. Schrijf je brief in het brievenatelier.", "end": true}}},
        { type: "narrative", title: "Voorbeeld — zo ziet een sterke lettre persane eruit",
          jean: ["Eerst de hele taak: zo kan een lettre persane van nu eruitzien. Lees het voorbeeld en kijk waarom het werkt.", "Jij kiest zelf wat je met « vreemde ogen » bekijkt!"],
          readText: "<p class=\"read-label\">✉️ <em>Voorbeeld-eindproduct (geschreven voor deze les)</em></p><blockquote class=\"read-quote\"><strong>Rica à son ami Ibben, à Smyrne.</strong><br>Mon cher Ibben,<br>Je suis aux Pays-Bas depuis un mois. Les gens ici sont très étranges. Partout — dans le train, dans la rue et même à table — ils regardent un petit miroir noir qu'ils tiennent dans la main. Ils ne se parlent presque pas, mais ils envoient des messages à des amis qui sont très loin. Ils ont parfois mille « amis », et pourtant ils sont seuls.<br>Le matin, les jeunes vont dans une grande maison qu'on appelle « l'école ». Quand une cloche sonne, ils courent tous vers la porte, comme des oiseaux libérés.<br>Je t'écrirai bientôt d'autres choses étonnantes.<br><em>De Groningue, le 12 de la lune de Saphar, 2026.</em></blockquote><p class=\"read-label\">✅ <strong>Waarom is dit goed?</strong><br>① Aanhef aan een vriend (<em>Mon cher Ibben</em>) en slot met plaats en « Perzische » datum · ② iets gewoons beschreven alsof je het nooit eerder zag (de smartphone = <em>un petit miroir noir</em>) · ③ kritiek met ironie (<em>mille « amis », et pourtant ils sont seuls</em>) · ④ een vergelijking (<em>comme des oiseaux libérés</em>) · ⑤ tegenwoordige tijd · ⑥ woorden van Montesquieu (<em>étrange, étonnant</em>).</p>",
          check: [
            { v: "Wat is « un petit miroir noir »?", options: ["De smartphone, beschreven met vreemde ogen", "Een echte spiegel", "Een schoolbord"], correct: 0 },
            { v: "Waar zit de kritiek in deze brief?", options: ["Mensen hebben duizend ‘vrienden’ en zijn toch alleen", "De trein is te laat", "Smyrne is ver weg"], correct: 0 }
          ] },
        { type: "atelierstap", title: "Ma lettre persane — schrijf je brief in het atelier",
          intro: "Open het brievenatelier en kijk met vreemde ogen naar jouw wereld: je school, je stad of sociale media. Schrijf je lettre persane in het Frans (minimaal 50 woorden). Kom daarna hier terug en lever in.", knop: "Inleveren in mijn portfolio ✒️" },
        { type: "commission", title: "Le salon de Madame de Lambert — ontdek hoe jouw brief wordt gelezen" },
        { type: "peertip", title: "Tip voor een klasgenoot", intro: "Je hebt een lettre persane geschreven. Geef één tip aan een klasgenoot.", prompt: "Mijn tip voor een goede lettre persane:", placeholder: "Bijv: Beschrijf iets heel normaals alsof je het nog nooit hebt gezien…" },
      ]
    },
    {
      id: "mo6", num: 6, badge: "m6", emoji: "🏆", title: "Publication", subtitle: "Presenteer je brief en kijk terug",
      goal: "Publiceer je lettre persane, kijk terug op wat je over Montesquieu en de Verlichting hebt geleerd en haal je certificaat.",
      steps: [
        { type: "narrative", title: "Le grand final",
          jean: ["Mijn reis door Parijs zit erop. Wat heb ik geleerd? Dat « vreemd » afhangt van wie er kijkt.",
                 "Mijn beroemdste zin gaat eigenlijk over jou én over de Parijzenaars. Lees hem nog één keer:"],
          readText: "<p class=\"read-label\">📜 <em>Lettres persanes, lettre XXX</em></p><blockquote class=\"read-quote\">« Ah ! ah ! Monsieur est Persan ? c'est une chose bien extraordinaire ! Comment peut-on être Persan ? »</blockquote><p class=\"read-label\">🤔 De Parijzenaars vinden Rica vreemd. Maar in de brieven is het juist Parijs dat vreemd blijkt. Jouw brief doet hetzelfde met jouw wereld.</p>",
          check: [{ v: "Wat is de ironie van « Comment peut-on être Persan ? »", options: ["De Parijzenaars vinden een ander vreemd, maar zijn zelf het vreemdst", "Rica is echt heel vreemd", "Het is een vraag over aardrijkskunde"], correct: 0 }] },
        { type: "product", title: "Publicatie — Kies & upload je eindproduct",
          uitleg: "Kies in welke vorm je je lettre persane presenteert en upload je eindproduct (of een foto/screenshot ervan).",
          opties: [{ id: "brief", emoji: "✉️", name: "Handgeschreven brief" }, { id: "post", emoji: "📱", name: "Social-mediapost van Rica" }, { id: "podcast", emoji: "🎙️", name: "Voorgelezen brief" }, { id: "video", emoji: "🎬", name: "Video" }] },
        { type: "reflect", title: "Zelfevaluatie & eindreflectie", intro: "Kijk terug op je reis door de brieven én de cultuur van de Verlichting.",
          questions: ["Welke eis van het eindproduct lukte het best (aanhef en slot, iets gewoons met vreemde ogen, kritiek met humor, ± 100 woorden)? Geef een voorbeeldzin uit je eigen brief.", "Wat heb je geleerd over kritiek geven met humor — en over cafés, salons en censuur in de tijd van Montesquieu?", "Hoe lees jij nu een moeilijke Franse tekst anders dan aan het begin? Welke strategie neem je mee?"] },
        { type: "certificate", title: "Je eindcertificaat" }
      ]
    }
  ],
  texts: [
    {
      id: "persan", img: "img/foto/mo_martin_p_92_93.jpg", imgCredit: "Charles Martin, illustratie bij de Lettres persanes · Public domain", level: "B1", emoji: "👘", titleFr: "Comment peut-on être Persan ?", titleNl: "Hoe kan men nou Pers zijn?", auteur: "Montesquieu, Lettres persanes, Lettre XXX (Rica à Ibben)",
      predict: { scenario: "Rica komt aan in Parijs, in zijn Perzische kleren. De Parijzenaars hebben nog nooit een Pers gezien.", v: "Hoe denk je dat de Parijzenaars reageren? En wat gebeurt er als Rica Franse kleren aantrekt?" },
      lines: [
        { fr: "Les habitants de Paris sont d'une curiosité qui va jusqu'à l'extravagance.", w: [["les habitants", "de inwoners"], ["la curiosité", "de nieuwsgierigheid"], ["l'extravagance", "het buitensporige"]] },
        { fr: "Lorsque j'arrivai, je fus regardé comme si j'avais été envoyé du ciel : vieillards, hommes, femmes, enfants, tous voulaient me voir.", w: [["lorsque j'arrivai", "toen ik aankwam"], ["je fus regardé", "werd ik bekeken"], ["envoyé du ciel", "uit de hemel gezonden"], ["les vieillards", "de ouderen"]] },
        { fr: "Si je sortais, tout le monde se mettait aux fenêtres ; […] si j'étais aux spectacles, je trouvais d'abord cent lorgnettes dressées contre ma figure ;", w: [["si je sortais", "als ik naar buiten ging"], ["se mettre aux fenêtres", "voor het raam gaan staan"], ["la lorgnette", "de toneelkijker"], ["ma figure", "mijn gezicht"]] },
        { fr: "enfin jamais homme n'a tant été vu que moi. […] Chose admirable ! Je trouvais de mes portraits partout ;", w: [["jamais homme n'a tant été vu", "nooit werd iemand zo bekeken"], ["admirable", "verbazingwekkend"], ["partout", "overal"]] },
        { fr: "[…] car j'entrai tout à coup dans un néant affreux.", w: [["tout à coup", "plotseling"], ["le néant", "het niets"], ["affreux", "vreselijk"]] },
        { fr: "Mais, si quelqu'un, par hasard, apprenait à la compagnie que j'étais Persan, […] « Ah ! ah ! Monsieur est Persan ? c'est une chose bien extraordinaire ! Comment peut-on être Persan ? »", w: [["par hasard", "toevallig"], ["la compagnie", "het gezelschap"], ["comment peut-on", "hoe kan men"]] }
      ],
      linesSimple: [
        { fr: "Les Parisiens sont très, très curieux.", w: [["curieux", "nieuwsgierig"]] },
        { fr: "Quand j'arrive, tout le monde veut me voir.", w: [["tout le monde", "iedereen"]] },
        { fr: "Les gens me regardent par la fenêtre et au théâtre.", w: [["regarder", "kijken naar"]] },
        { fr: "Il y a des portraits de moi partout !", w: [["partout", "overal"]] },
        { fr: "Puis je porte des habits français. Personne ne me regarde plus.", w: [["les habits", "de kleren"], ["personne ne … plus", "niemand … meer"]] },
        { fr: "Mais si on dit que je suis Persan, les gens disent : « Comment peut-on être Persan ? »", w: [["comment peut-on", "hoe kan men"]] }
      ],
      moral: { fr: "Les Parisiens ne voient que l'apparence : sans son costume, Rica n'existe plus pour eux. Ils trouvent étrange ce qui est différent d'eux.", nl: "De Parijzenaars zien alleen het uiterlijk: zonder zijn kostuum bestaat Rica niet meer voor hen. Wat anders is dan zij, vinden ze vreemd." },
      vocab: [["la curiosité", "de nieuwsgierigheid"], ["la fenêtre", "het raam"], ["le portrait", "het portret"], ["partout", "overal"], ["le néant", "het niets"], ["extraordinaire", "buitengewoon"]],
      quiz: [
        { q: "Wat gebeurde er als Rica naar het theater ging?", options: ["Honderd toneelkijkers waren op zijn gezicht gericht", "Hij mocht niet naar binnen", "Hij speelde zelf mee"], answer: 0, explain: "« je trouvais d'abord cent lorgnettes dressées contre ma figure »." },
        { q: "Welke zin laat zien dat Rica zonder Perzische kleren « niemand » is?", options: ["« j'entrai tout à coup dans un néant affreux »", "« tous voulaient me voir »", "« Je trouvais de mes portraits partout »"], answer: 0, explain: "Plotseling verdwijnt hij in een vreselijk niets." },
        { q: "Waarom is « Comment peut-on être Persan ? » een domme vraag?", options: ["Miljoenen mensen zijn Pers — de Parijzenaars denken dat alleen hun eigen manier van leven normaal is", "Rica is helemaal geen Pers", "Perzië bestaat niet"], answer: 0, explain: "De vraag laat zien hoe beperkt en zelfingenomen de Parijzenaars zijn." }
      ],
      challenge: [{ q: "Wie wordt hier eigenlijk bespot: Rica of de Parijzenaars?", options: ["De Parijzenaars", "Rica", "Niemand"], answer: 0, explain: "De satire is gericht op de oppervlakkige nieuwsgierigheid van Parijs." }]
    },
    {
      id: "paris", img: "img/foto/mo_pontneuf.jpg", imgCredit: "N.-J.-B. Raguenet, de Pont-Neuf (18e eeuw) · Public domain", level: "A2", emoji: "🏙️", titleFr: "Une ville bâtie en l'air", titleNl: "Een stad in de lucht", auteur: "Montesquieu, Lettres persanes, Lettre XXIV (Rica à Ibben)",
      predict: { scenario: "Rica is net een maand in Parijs. Hij schrijft zijn vriend in Perzië hoe de stad eruitziet.", v: "Wat zou een bezoeker uit Ispahan het eerste opvallen aan Parijs?" },
      lines: [
        { fr: "Nous sommes à Paris depuis un mois, et nous avons toujours été dans un mouvement continuel.", w: [["depuis un mois", "sinds een maand"], ["le mouvement continuel", "voortdurende beweging"]] },
        { fr: "Paris est aussi grand qu'Ispahan : les maisons y sont si hautes, qu'on jugerait qu'elles ne sont habitées que par des astrologues.", w: [["aussi grand que", "even groot als"], ["si hautes", "zo hoog"], ["on jugerait", "je zou denken"], ["l'astrologue", "de sterrenwichelaar"]] },
        { fr: "Tu juges bien qu'une ville bâtie en l'air, qui a six ou sept maisons les unes sur les autres, est extrêmement peuplée ;", w: [["bâtie en l'air", "in de lucht gebouwd"], ["les unes sur les autres", "op elkaar"], ["peuplé", "bevolkt"]] },
        { fr: "et que, quand tout le monde est descendu dans la rue, il s'y fait un bel embarras.", w: [["descendu dans la rue", "de straat op gegaan"], ["un bel embarras", "een flink gedrang"]] },
        { fr: "Tu ne le croirais pas peut-être, depuis un mois que je suis ici, je n'y ai encore vu marcher personne.", w: [["tu ne le croirais pas", "je zou het niet geloven"], ["je n'ai vu marcher personne", "ik heb niemand zien wandelen"]] },
        { fr: "Il n'y a pas de gens au monde qui tirent mieux partie de leur machine que les Français ; ils courent, ils volent […].", w: [["tirer partie de", "optimaal gebruiken"], ["leur machine", "hun lichaam"], ["ils courent", "ze rennen"], ["ils volent", "ze vliegen"]] }
      ],
      linesSimple: [
        { fr: "Nous sommes à Paris depuis un mois.", w: [["depuis", "sinds"]] },
        { fr: "Paris est aussi grand qu'Ispahan.", w: [["aussi grand que", "even groot als"]] },
        { fr: "Les maisons sont très, très hautes.", w: [["haut", "hoog"]] },
        { fr: "Il y a beaucoup de monde dans les rues.", w: [["la rue", "de straat"]] },
        { fr: "Personne ne marche tranquillement. Les Français courent !", w: [["courir", "rennen"]] }
      ],
      moral: { fr: "Avec un regard étranger, Rica rend étrange une ville que les Parisiens trouvent normale : la hâte, la foule, les maisons trop hautes.", nl: "Met een vreemde blik maakt Rica een stad vreemd die de Parijzenaars normaal vinden: de haast, de drukte, de te hoge huizen." },
      vocab: [["depuis un mois", "sinds een maand"], ["haut(e)", "hoog"], ["la rue", "de straat"], ["l'embarras", "het gedrang"], ["marcher", "wandelen"], ["courir", "rennen"]],
      quiz: [
        { q: "Hoe lang is Rica al in Parijs?", options: ["Een maand", "Een jaar", "Een week"], answer: 0, explain: "« Nous sommes à Paris depuis un mois »." },
        { q: "Welke zin laat zien dat de Fransen altijd haast hebben?", options: ["« ils courent, ils volent »", "« Paris est aussi grand qu'Ispahan »", "« il s'y fait un bel embarras »"], answer: 0, explain: "Ze rennen, ze vliegen!" },
        { q: "Waarom lijkt het alsof alleen sterrenkijkers in de huizen wonen?", options: ["De huizen zijn zo hoog, dicht bij de sterren", "Er wonen echt alleen sterrenkijkers", "De huizen hebben telescopen"], answer: 0, explain: "Een grappige overdrijving over de hoge huizen." }
      ],
      challenge: [{ q: "Waarom noemt Rica het lichaam van de Fransen « leur machine »?", options: ["Om grappig te overdrijven: ze bewegen als machines", "Omdat ze robots zijn", "Omdat ze in machines rijden"], answer: 0, explain: "Rica kijkt als een buitenstaander — dat maakt alles een beetje vreemd en komisch." }]
    },
    {
      id: "magicien", img: "img/louis14.jpg", imgCredit: "Hyacinthe Rigaud, Lodewijk XIV (1701) · Public domain", level: "B1", emoji: "🎩", titleFr: "Le roi magicien", titleNl: "De koning-tovenaar", auteur: "Montesquieu, Lettres persanes, Lettre XXIV (Rica à Ibben)",
      predict: { scenario: "Rica beschrijft de koning van Frankrijk (Lodewijk XIV) en de paus. Maar hij doet dat op een heel vreemde manier: als « tovenaars ».", v: "Waarom zou Rica de koning een tovenaar noemen? Is dat een compliment?" },
      lines: [
        { fr: "Le roi de France est le plus puissant prince de l'Europe.", w: [["le plus puissant", "de machtigste"], ["le prince", "de vorst"]] },
        { fr: "Il n'a point de mines d'or comme le roi d'Espagne, son voisin ;", w: [["il n'a point de", "hij heeft geen"], ["les mines d'or", "de goudmijnen"], ["le voisin", "de buurman"]] },
        { fr: "mais il a plus de richesses que lui parce qu'il les tire de la vanité de ses sujets, plus inépuisable que les mines.", w: [["les richesses", "de rijkdommen"], ["il les tire de", "hij haalt ze uit"], ["la vanité", "de ijdelheid"], ["les sujets", "de onderdanen"], ["inépuisable", "onuitputtelijk"]] },
        { fr: "D'ailleurs ce roi est un grand magicien : il exerce son empire sur l'esprit même de ses sujets ; il les fait penser comme il veut.", w: [["d'ailleurs", "bovendien"], ["le magicien", "de tovenaar"], ["exercer son empire sur", "zijn macht uitoefenen over"], ["l'esprit", "de geest"]] },
        { fr: "Ce que je te dis de ce prince ne doit pas t'étonner : il y a un autre magicien, plus fort que lui, […]. Ce magicien s'appelle le Pape.", w: [["t'étonner", "je verbazen"], ["plus fort que lui", "sterker dan hij"], ["le Pape", "de paus"]] }
      ],
      linesSimple: [
        { fr: "Le roi de France est très puissant.", w: [["puissant", "machtig"]] },
        { fr: "Il n'a pas de mines d'or, mais il est très riche.", w: [["les mines d'or", "de goudmijnen"]] },
        { fr: "Son argent vient de la vanité de ses sujets.", w: [["la vanité", "de ijdelheid"]] },
        { fr: "C'est un magicien : il décide même ce que les gens pensent !", w: [["décider", "beslissen"]] },
        { fr: "Et il y a un magicien encore plus fort : le Pape.", w: [["le Pape", "de paus"]] }
      ],
      moral: { fr: "Sous l'humour, Montesquieu critique le pouvoir absolu du roi et de l'Église, qui contrôlent même la pensée des gens.", nl: "Onder de humor bekritiseert Montesquieu de absolute macht van koning en Kerk, die zelfs het denken van mensen beheersen." },
      vocab: [["puissant", "machtig"], ["la richesse", "de rijkdom"], ["la vanité", "de ijdelheid"], ["les sujets", "de onderdanen"], ["le magicien", "de tovenaar"], ["le Pape", "de paus"]],
      quiz: [
        { q: "Wat heeft de koning van Spanje dat de koning van Frankrijk niet heeft?", options: ["Goudmijnen", "Een leger", "Een paleis"], answer: 0, explain: "« Il n'a point de mines d'or comme le roi d'Espagne »." },
        { q: "Welke zin laat zien dat de koning zelfs gedachten beheerst?", options: ["« il les fait penser comme il veut »", "« Le roi de France est le plus puissant prince de l'Europe »", "« son voisin »"], answer: 0, explain: "Hij laat ze denken wat hij wil." },
        { q: "Waarom is de ijdelheid van de onderdanen « plus inépuisable que les mines »?", options: ["Mensen willen altijd meer betalen voor status en titels — dat raakt nooit op", "Mijnen zijn kapot", "IJdelheid is van goud"], answer: 0, explain: "Een scherpe kritiek: de koning verdient aan de ijdelheid van zijn volk." }
      ],
      challenge: [{ q: "Waarom kon Montesquieu dit niet gewoon rechtstreeks schrijven?", options: ["Kritiek op koning en paus werd gecensureerd en kon gevaarlijk zijn", "Hij mocht niet schrijven", "Hij vond de koning aardig"], answer: 0, explain: "Daarom verscheen het boek zonder zijn naam, en spreekt een « Pers »." }]
    },
    {
      id: "mode", img: "img/foto/mo_martin_page_de_garde.jpg", imgCredit: "Charles Martin, illustratie bij de Lettres persanes · Public domain", level: "B1", emoji: "👗", titleFr: "Les caprices de la mode", titleNl: "De grillen van de mode", auteur: "Montesquieu, Lettres persanes, Lettre XCIX (Rica à Rhédi)",
      predict: { scenario: "Rica kijkt naar de kleding en kapsels van de Parijzenaars. Elk seizoen is alles weer anders.", v: "Wat zou Rica vinden van hoe snel de mode verandert? Herken je dat?" },
      lines: [
        { fr: "Je trouve les caprices de la mode, chez les Français, étonnants.", w: [["les caprices", "de grillen"], ["étonnant", "verbazingwekkend"]] },
        { fr: "Ils ont oublié comment ils étaient habillés cet été ; ils ignorent encore plus comment ils le seront cet hiver.", w: [["oublié", "vergeten"], ["habillé", "gekleed"], ["ils ignorent", "ze weten niet"]] },
        { fr: "Mais, surtout, on ne saurait croire combien il en coûte à un mari pour mettre sa femme à la mode.", w: [["on ne saurait croire", "je kunt niet geloven"], ["combien il en coûte", "hoeveel het kost"], ["le mari", "de echtgenoot"]] },
        { fr: "Une femme qui quitte Paris pour aller passer six mois à la campagne en revient aussi antique […] que si elle s'y était oubliée trente ans.", w: [["quitter", "verlaten"], ["la campagne", "het platteland"], ["antique", "ouderwets"], ["trente ans", "dertig jaar"]] },
        { fr: "Quelquefois, les coiffures montent insensiblement, et une révolution les fait descendre […].", w: [["quelquefois", "soms"], ["la coiffure", "het kapsel"], ["insensiblement", "ongemerkt"], ["une révolution", "een omwenteling"]] },
        { fr: "Les architectes ont été souvent obligés de hausser, de baisser et d'élargir les portes, […] selon que les parures des femmes exigeaient d'eux ce changement.", w: [["obligé de", "gedwongen om"], ["hausser / baisser / élargir", "verhogen / verlagen / verbreden"], ["les parures", "de opschik"], ["exiger", "eisen"]] },
        { fr: "Le prince imprime le caractère de son esprit à la Cour ; […] la Cour, à la Ville, la Ville, aux provinces.", w: [["imprimer", "(in)drukken"], ["la Cour", "het hof"], ["les provinces", "de provincie"]] }
      ],
      linesSimple: [
        { fr: "La mode change très vite en France.", w: [["changer", "veranderen"]] },
        { fr: "Les Français oublient leurs habits de l'été.", w: [["oublier", "vergeten"]] },
        { fr: "La mode coûte très cher !", w: [["cher", "duur"]] },
        { fr: "Après six mois à la campagne, une femme est complètement démodée.", w: [["démodé", "uit de mode"]] },
        { fr: "Les coiffures sont si hautes qu'il faut changer les portes !", w: [["la porte", "de deur"]] },
        { fr: "Le roi décide la mode, et tout le monde l'imite.", w: [["imiter", "nadoen"]] }
      ],
      moral: { fr: "Montesquieu se moque de la vanité : les Français suivent aveuglément la mode, qui vient du roi et de la Cour.", nl: "Montesquieu spot met de ijdelheid: de Fransen volgen blind de mode, die van de koning en het hof komt." },
      vocab: [["la mode", "de mode"], ["les caprices", "de grillen"], ["habillé", "gekleed"], ["la campagne", "het platteland"], ["la coiffure", "het kapsel"], ["la Cour", "het hof"]],
      quiz: [
        { q: "Wat weten de Fransen niet meer?", options: ["Hoe ze deze zomer gekleed waren", "Waar ze wonen", "Hoe laat het is"], answer: 0, explain: "« Ils ont oublié comment ils étaient habillés cet été »." },
        { q: "Welke zin laat zien hoe snel je uit de mode raakt?", options: ["« en revient aussi antique […] que si elle s'y était oubliée trente ans »", "« Je trouve les caprices de la mode étonnants »", "« la Cour, à la Ville »"], answer: 0, explain: "Zes maanden weg = dertig jaar ouderwets!" },
        { q: "Wie bepaalt de mode volgens de laatste zin?", options: ["De vorst, en via het hof iedereen", "De Perzen", "De architecten"], answer: 0, explain: "« Le prince imprime le caractère de son esprit à la Cour »." }
      ],
      challenge: [{ q: "Welk woord gebruikt Rica grappig voor een kapsel dat weer laag wordt?", options: ["« une révolution »", "« une mode »", "« un caprice »"], answer: 0, explain: "Een « revolutie » — alsof een kapsel een staatsgreep is!" }]
    },
    {
      id: "troglodytes", img: "img/paysans.jpg", imgCredit: "Louis Le Nain, Boerenfamilie (ca. 1642) · Public domain", level: "A2", emoji: "🏜️", titleFr: "Les Troglodytes", titleNl: "De Troglodieten", auteur: "Montesquieu, Lettres persanes, Lettre XI (Usbek à Mirza)",
      predict: { scenario: "Usbeks vriend vraagt: wat maakt mensen gelukkig — plezier, of deugd (goed doen)? Usbek antwoordt met een verhaal over een klein volk in Arabië.", v: "Wat denk je: wat gebeurt er met een volk waar iedereen alleen aan zichzelf denkt?" },
      lines: [
        { fr: "Il y avait en Arabie un petit peuple, appelé Troglodyte,", w: [["il y avait", "er was eens"], ["le peuple", "het volk"], ["appelé", "genaamd"]] },
        { fr: "qui descendait de ces anciens Troglodytes qui, si nous en croyons les historiens, ressemblaient plus à des bêtes qu'à des hommes.", w: [["descendre de", "afstammen van"], ["ancien", "oud, vroeger"], ["si nous en croyons", "als we … mogen geloven"], ["ressembler à", "lijken op"], ["les bêtes", "de dieren"]] }
      ],
      linesSimple: [
        { fr: "En Arabie, il y a un petit peuple : les Troglodytes.", w: [["le peuple", "het volk"]] },
        { fr: "Leurs ancêtres ressemblent à des animaux.", w: [["les ancêtres", "de voorouders"], ["ressembler à", "lijken op"]] },
        { fr: "Chaque Troglodyte pense seulement à lui-même.", w: [["seulement", "alleen"], ["lui-même", "zichzelf"]] },
        { fr: "Personne n'aide personne.", w: [["aider", "helpen"]] },
        { fr: "À la fin, presque tout le peuple disparaît.", w: [["disparaître", "verdwijnen"]] }
      ],
      moral: { fr: "Un peuple où chacun ne pense qu'à soi se détruit lui-même : l'égoïsme rend tout le monde malheureux.", nl: "Een volk waarin ieder alleen aan zichzelf denkt, vernietigt zichzelf: egoïsme maakt iedereen ongelukkig." },
      vocab: [["le peuple", "het volk"], ["ancien", "vroeger"], ["l'historien", "de geschiedschrijver"], ["ressembler à", "lijken op"], ["la bête", "het dier"], ["l'homme", "de mens"]],
      quiz: [
        { q: "Waar woonde het volk van de Troglodieten?", options: ["In Arabië", "In Frankrijk", "In Perzië"], answer: 0, explain: "« Il y avait en Arabie un petit peuple »." },
        { q: "Welke zin laat zien hoe wild de vroegere Troglodieten waren?", options: ["« ressemblaient plus à des bêtes qu'à des hommes »", "« Il y avait en Arabie un petit peuple »", "« si nous en croyons les historiens »"], answer: 0, explain: "Ze leken meer op dieren dan op mensen." },
        { q: "Waarom vertelt Usbek dit verhaal?", options: ["Om te laten zien wat egoïsme met een samenleving doet", "Als sprookje voor kinderen", "Als geschiedenisles over Arabië"], answer: 0, explain: "Het is een fabel: een verhaal met een les over de samenleving." }
      ],
      challenge: [{ q: "Wat is het verschil tussen deze fabel en de fabels van La Fontaine?", options: ["Hier zijn het mensen, geen dieren — maar het is ook een verhaal met een les", "Er is geen verschil", "Deze fabel is in versvorm"], answer: 0, explain: "Usbek gebruikt het genre van de fabel om een filosofische vraag te beantwoorden." }]
    },
    {
      id: "vertueux", img: "img/personages/mo_wijnboer.jpg", imgCredit: "De verliefde wijngaardenier (Rijksmuseum) · Public domain", level: "B1", emoji: "🌟", titleFr: "Les Troglodytes vertueux", titleNl: "De deugdzame Troglodieten", auteur: "Montesquieu, Lettres persanes, Lettre XII (Usbek au même)",
      predict: { scenario: "Bijna alle Troglodieten zijn ten onder gegaan door hun egoïsme. Maar twee mannen hebben het overleefd. Zij zijn anders…", v: "Wat denk je dat deze twee mannen anders doen? Lukt het hen een nieuw, beter volk te stichten?" },
      lines: [
        { fr: "Il y avait dans ce pays deux hommes bien singuliers : ils avaient de l'humanité ; ils connaissaient la justice ; ils aimaient la vertu […].", w: [["bien singuliers", "heel bijzonder"], ["l'humanité", "de menselijkheid"], ["la justice", "de rechtvaardigheid"], ["la vertu", "de deugd"]] },
        { fr: "Ils leur faisaient surtout sentir que l'intérêt des particuliers se trouve toujours dans l'intérêt commun ; […] que la justice pour autrui est une charité pour nous.", w: [["faire sentir", "laten voelen"], ["l'intérêt des particuliers", "het belang van de individuen"], ["l'intérêt commun", "het algemeen belang"], ["pour autrui", "voor een ander"], ["une charité pour nous", "een weldaad voor onszelf"]] },
        { fr: "Le jeune peuple qui s'éleva sous leurs yeux s'accrut par d'heureux mariages : le nombre augmenta, l'union fut toujours la même ;", w: [["s'éleva", "opgroeide"], ["sous leurs yeux", "onder hun ogen"], ["s'accrut", "groeide"], ["augmenter", "toenemen"], ["l'union", "de eenheid"]] },
        { fr: "et la vertu, bien loin de s'affaiblir dans la multitude, fut fortifiée […].", w: [["bien loin de", "verre van"], ["s'affaiblir", "zwakker worden"], ["la multitude", "de grote menigte"], ["fortifié", "versterkt"]] }
      ],
      linesSimple: [
        { fr: "Deux hommes sont différents des autres.", w: [["différent", "anders"]] },
        { fr: "Ils sont justes, humains et bons.", w: [["juste", "rechtvaardig"]] },
        { fr: "Ils apprennent à leurs enfants : « Aider les autres, c'est aussi s'aider soi-même. »", w: [["apprendre à", "leren aan"], ["aider", "helpen"]] },
        { fr: "Le petit peuple grandit et reste uni.", w: [["grandir", "groeien"], ["uni", "verenigd"]] },
        { fr: "Plus ils sont nombreux, plus ils sont vertueux.", w: [["nombreux", "talrijk"], ["vertueux", "deugdzaam"]] }
      ],
      moral: { fr: "Le bonheur d'un peuple vient de la vertu : être juste envers les autres, c'est aussi se faire du bien à soi-même.", nl: "Het geluk van een volk komt uit de deugd: rechtvaardig zijn voor anderen is ook goed voor jezelf." },
      vocab: [["l'humanité", "de menselijkheid"], ["la justice", "de rechtvaardigheid"], ["la vertu", "de deugd"], ["autrui", "een ander"], ["l'intérêt commun", "het algemeen belang"], ["l'union", "de eenheid"]],
      quiz: [
        { q: "Wat hadden de twee bijzondere mannen?", options: ["Menselijkheid, rechtvaardigheid en deugd", "Goud en wapens", "Een kasteel"], answer: 0, explain: "« ils avaient de l'humanité ; ils connaissaient la justice ; ils aimaient la vertu »." },
        { q: "Welke zin is de kernles van het verhaal?", options: ["« la justice pour autrui est une charité pour nous »", "« Il y avait dans ce pays deux hommes »", "« le nombre augmenta »"], answer: 0, explain: "Rechtvaardig zijn voor een ander is goed voor jezelf." },
        { q: "Wat gebeurt er met de deugd als het volk groter wordt?", options: ["Die wordt juist sterker", "Die verdwijnt", "Die blijft gelijk"], answer: 0, explain: "« la vertu, bien loin de s'affaiblir dans la multitude, fut fortifiée »." }
      ],
      challenge: [{ q: "Wat is volgens deze brief de verhouding tussen eigenbelang en algemeen belang?", options: ["Ze vallen samen: wat goed is voor iedereen, is ook goed voor jou", "Ze zijn altijd tegengesteld", "Alleen eigenbelang telt"], answer: 0, explain: "« l'intérêt des particuliers se trouve toujours dans l'intérêt commun »." }]
    }
  ]
};

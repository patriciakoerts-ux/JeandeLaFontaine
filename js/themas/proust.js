/* =========================================================
   THEMA — Marcel Proust · À la recherche de la madeleine
   Niveau: havo 3–4 (A2–B1).
   Leesteksten = ORIGINELE fragmenten uit « Du côté de chez Swann » (1913, rechtenvrij),
   gecontroleerd tegen de editie van de Bibliothèque numérique romande. Weglatingen staan als […].
   Elk fragment heeft ook een makkelijkere versie (eigen bewerking).
   ========================================================= */
window.THEMA_PAKKETTEN = window.THEMA_PAKKETTEN || {};
THEMA_PAKKETTEN.proust = {
  id: "proust",
  naam: "Marcel Proust — op zoek naar de madeleine",
  kort: "Proust",
  emoji: "🧁",
  niveau: "havo 3–4 (A1–B1)",
  beschrijving: "Een ontdekkingstocht door Combray met de échte zinnen van Proust: het slapengaan, de toverlantaarn, tante Léonie, de aubépines en natuurlijk de madeleine. Eindopdracht: je eigen « madeleine-moment » in het Frans.",
  features: { atelier: true, banque: true, groeipad: true, immersive: true },
  auteur: { naam: "Marcel Proust (1871–1922)", img: "img/personages/auteur_proust.jpg" },
  gids: { naam: "Marcel", volledig: "Marcel Proust", img: "img/gids-proust.svg", emoji: "🧁" },
  badges: {
    p1: { name: "Bezoeker van Marcel", icon: "🎩" },
    p2: { name: "Wandelaar van Combray", icon: "⛪" },
    p2b: { name: "Flaneur van de Belle Époque", icon: "🗼" },
    p3: { name: "Speurder naar de madeleine", icon: "🧁" },
    p3b: { name: "Lezer als een schrijver", icon: "🔍" },
    p4: { name: "Herinneringsschrijver", icon: "✒️" },
    p5: { name: "Meester van de tijd", icon: "⏳" }
  },
  teksten: {
    titel: "À la recherche de la madeleine — Marcel Proust",
    seal: "MP",
    onboardingTitel: "À la recherche<br /><span>de la madeleine</span>",
    ondertitel: "Een ontdekkingstocht met Marcel Proust — Frans · Havo 3–4",
    welkom: "<em>« Bonjour ! Je suis <strong>Marcel</strong>. Un jour d'hiver, une petite madeleine trempée dans du thé m'a rendu toute mon enfance… Tu veux savoir comment ? Dis-moi d'abord qui tu es… »</em>",
    citaat: "« Longtemps, je me suis couché de bonne heure. » — Marcel Proust, Du côté de chez Swann (1913)",
    menuTeksten: "📚 Fragmenten",
    menuAtelier: "✒️ Atelier",
    klascodeEmoji: "🧁",
    klascodeTitel: "À la recherche de la madeleine",
    kaartIntro: "Volg het spoor van Marcel naar Combray en naar de madeleine. Voltooi elk hoofdstuk om het volgende te ontgrendelen.",
    tekstenKop: "📚 Fragmenten uit « Du côté de chez Swann »",
    tekstenIntro: "Échte zinnen van Proust, met woordhulp. Te moeilijk? Elk fragment heeft een makkelijkere versie. Begin je net? Kies dan een ✏️ oefentekst: een vereenvoudigd stuk uit de roman (A1/A2). Kies je niveau: 🟢 A1, 🟡 A2 of 🔴 B1.",
    tekstKaart: "📖 Het fragment (origineel, met Franse woordhulp)",
    quizKop: "❓ Begrijp je het fragment?",
    moraalKop: "💡 Wat is de kern?",
    moraalVraag: "Waar gaat dit fragment volgens jou écht over? Schrijf het eerst zelf op.",
    moraalPh: "Volgens mij gaat dit fragment over…",
    moraalPrefix: "L'essentiel : ",
    moraalVergelijk: "Vergelijk: lijkt jouw idee op deze kern?",
    moraalOnthul: "🔓 Toon de kern",
    moraalSlot: "🔒 Schrijf eerst zelf de kern op",
    doelOptie: "Het fragment begrijpen en de kern vinden",
    leesIntro: "📚 Leesroutine: je leest elk fragment in drie fasen. Zo leer je stap voor stap leesstrategieën — juist handig bij de lange zinnen van Proust.",
    voorkennisPh: "Wat weet je al over Marcel, over Combray of over herinneringen?",
    schemaHint: "Zet de belangrijkste informatie uit het fragment in het schema. Dit helpt je straks bij je eigen herinnering in het atelier.",
    rol: "Speurder van Marcel",
    certTekst: "met succes de ontdekkingstocht « À la recherche de la madeleine » heeft voltooid, alle hoofdstukken heeft afgerond en de titel verdient van:",
    certTitel: "⏳ Meester van de tijd",
    certOndertekening: "Marcel Proust",
    certPlaats: "Combray",
    wereldIntro: "Stap in de wereld van Marcel. Hij gidst je rond, jij klikt op de gloeiende plekken, praat met de personages en verzamelt Franse woorden voor je eigen herinnering.",
    bellevenisKlaar: "De Franse woorden die je bewaarde staan in je kit voor als je zelf je herinnering schrijft.",
    bewaarTitel: "Bewaar voor mijn herinnering",
    bewaardToast: "⭐ Bewaard in jouw kit",
    bewaarKort: "bewaar voor je herinnering",
    groeiKop: "🌱 Mijn groeipad naar mijn eigen madeleine-moment",
    groeiSchrijf: "Herinnering schrijven",
    prepKop: "🎯 Mijn voorbereiding",
    kitKop: "⭐ Mijn woordenkit",
    terugTeksten: "← Terug naar de fragmenten",
    leesVoor: "🔊 Lees het hele fragment voor",
    geenKlasgenoten: "Nog geen klasgenoten die dit fragment hebben gelezen. Bespreek je sleutelfragmenten met je buurman of buurvrouw.",
    eigenTekst: "herinnering",
    atelierPortfolio: "✒️ Mijn herinnering (uit het atelier)"
  },
  intro: {
    gids: "Marcel Proust était un écrivain français (1871–1922).\nIl a écrit un très long roman : « À la recherche du temps perdu ».\nDans ce roman, une petite madeleine réveille ses souvenirs d'enfance.",
    opdracht: "Échte fragmenten van Proust lezen in het Frans — met woordhulp en een makkelijkere versie.\nOntdekken hoe een geur of smaak een herinnering wakker maakt.\nJe eigen « madeleine-moment » schrijven in het Frans.",
    uitleg: "Ga naar de Leerreis — daar zie je alle hoofdstukken.\nStap in de belevenissen en praat met tante Léonie, Françoise en Swann.\nLees de Fragmenten met de leesroutine en schrijf je herinnering in het Atelier.\nVerdien veren en bekijk de Ranglijst.",
    chips: [["un souvenir", "een herinnering"], ["l'enfance", "de kindertijd"], ["une madeleine", "een madeleine (koekje)"], ["le thé", "de thee"], ["la tante", "de tante"], ["le temps perdu", "de verloren tijd"]]
  },
  prepVragen: [
    "Wat heb ik geleerd over hoe herinneringen werken?",
    "Welke nieuwe Franse woorden ken ik nu (zintuigen, gevoelens, plekken)?",
    "Welke geur, smaak of welk geluid brengt mij terug naar vroeger?",
    "Over welke plek en welke persoon wil ik schrijven?",
    "Welk gevoel hoort bij mijn herinnering?",
    "Welke zin van Proust vond ik mooi of verrassend, en waarom?"
  ],
  banqueBuckets: {},
  feedbackChapters: { ch2: "H2 — Combray", ch4: "H4 — Mijn madeleine", ch5: "H5 — Eindreflectie" },
  videoCategories: [
    { id: "fragmenten", label: "Voorgelezen fragmenten", desc: "Fragmenten uit « Du côté de chez Swann », voorgelezen of verfilmd.", icon: "🎬" },
    { id: "uitleg", label: "Uitlegvideo's", desc: "Uitleg over Proust, Combray en het geheugen.", icon: "🎓" },
    { id: "voorbeeld", label: "Voorbeeld-eindproducten", desc: "Voorbeelden van madeleine-momenten ter inspiratie.", icon: "⭐" }
  ],
  readPrior: {
    longtemps: "Denk aan H1: wie is Marcel, en hoe ziet zijn kamer eruit? Hoe ga jij zelf slapen?",
    baiser: "Denk aan H1 en aan jezelf: hoe ging het slapengaan vroeger bij jou thuis? Wat is « un baiser »?",
    lanterne: "Denk aan H2: de kamer van Marcel in Combray. Ken je een toverlantaarn of een beamer?",
    madeleine: "Denk aan H3: wat is « la mémoire involontaire »? Ken je zelf een geur of smaak die je meteen ergens naartoe brengt?",
    souvenir: "Denk aan het vorige fragment: Marcel proeft thee met madeleine en voelt geluk. Wat zou hij zich nu gaan herinneren?",
    cotes: "Denk aan H2: hoe ziet Combray eruit? Welke wandelingen maakt de familie?"
  },
  stratVoorbeeld: {
    S: "Marcel doet het voor bij « Le baiser du soir »: « Ik streep « maman viendrait m'embrasser » aan, want daar zit het gevoel van de hele tekst. « quand je montais me coucher » is minder belangrijk — dat is alleen het moment. »",
    Q: "Marcel bij « Le baiser du soir »: « Een zwakke vraag: Heeft Marcel een moeder? (te makkelijk). Een sterke vraag: Waarom is zo'n kort bonsoir voor Marcel « douloureux »? — dan moet je zijn gevoel snappen. »",
    M: "Marcel bij « Le baiser du soir »: « Personages: Marcel, maman. Eigenschap: Marcel is gevoelig. Wil: een nachtzoen. Probleem: maman gaat te snel weer weg. Afloop: hij is verdrietig. »"
  },
  vocab: {
    sens: { label: "Zintuigen", labelFr: "Les sens", icon: "👃", words: [
      { fr: "l'odeur", nl: "de geur", emoji: "👃" }, { fr: "le goût", nl: "de smaak", emoji: "👅" }, { fr: "le parfum", nl: "de geur, het parfum", emoji: "🌸" },
      { fr: "le bruit", nl: "het geluid", emoji: "🔔" }, { fr: "la musique", nl: "de muziek", emoji: "🎵" }, { fr: "la couleur", nl: "de kleur", emoji: "🎨" },
      { fr: "la lumière", nl: "het licht", emoji: "💡" }, { fr: "la douceur", nl: "de zachtheid", emoji: "🧸" } ] },
    verbes: { label: "Werkwoorden", labelFr: "Les verbes", icon: "✋", words: [
      { fr: "sentir", nl: "ruiken, voelen", emoji: "👃" }, { fr: "goûter", nl: "proeven", emoji: "😋" }, { fr: "entendre", nl: "horen", emoji: "👂" },
      { fr: "voir", nl: "zien", emoji: "👀" }, { fr: "toucher", nl: "aanraken", emoji: "✋" }, { fr: "tremper", nl: "dopen, soppen", emoji: "🍵" },
      { fr: "se souvenir de", nl: "zich herinneren", emoji: "🧠" }, { fr: "revenir", nl: "terugkomen", emoji: "🔁" } ] },
    objets: { label: "Voorwerpen", labelFr: "Les objets", icon: "🧁", words: [
      { fr: "la madeleine", nl: "de madeleine (koekje)", emoji: "🧁" }, { fr: "la tasse de thé", nl: "het kopje thee", emoji: "🍵" }, { fr: "la bougie", nl: "de kaars", emoji: "🕯️" },
      { fr: "la lanterne magique", nl: "de toverlantaarn", emoji: "🏮" }, { fr: "le lit", nl: "het bed", emoji: "🛏️" }, { fr: "le livre", nl: "het boek", emoji: "📕" },
      { fr: "la photo", nl: "de foto", emoji: "🖼️" }, { fr: "la crème solaire", nl: "de zonnebrandcrème", emoji: "🧴" }, { fr: "la soupe", nl: "de soep", emoji: "🍲" },
      { fr: "la glace", nl: "het ijsje", emoji: "🍦" }, { fr: "le gâteau", nl: "de taart, het koekje", emoji: "🍰" }, { fr: "la chanson", nl: "het liedje", emoji: "🎶" } ] },
    lieux: { label: "Plekken", labelFr: "Les lieux", icon: "🏡", words: [
      { fr: "la chambre", nl: "de slaapkamer", emoji: "🛏️" }, { fr: "la cuisine", nl: "de keuken", emoji: "🍳" }, { fr: "le jardin", nl: "de tuin", emoji: "🌳" },
      { fr: "l'église", nl: "de kerk", emoji: "⛪" }, { fr: "le village", nl: "het dorp", emoji: "🏘️" }, { fr: "la plage", nl: "het strand", emoji: "🏖️" },
      { fr: "l'école", nl: "de school", emoji: "🏫" }, { fr: "la maison de mes grands-parents", nl: "het huis van mijn grootouders", emoji: "🏡" }, { fr: "la rivière", nl: "de rivier", emoji: "🏞️" },
      { fr: "le chemin", nl: "het pad", emoji: "🛤️" }, { fr: "la forêt", nl: "het bos", emoji: "🌲" } ] },
    personnes: { label: "Personen", labelFr: "Les personnes", icon: "👵", words: [
      { fr: "maman", nl: "mama", emoji: "👩" }, { fr: "papa", nl: "papa", emoji: "👨" }, { fr: "ma grand-mère", nl: "mijn oma", emoji: "👵" },
      { fr: "mon grand-père", nl: "mijn opa", emoji: "👴" }, { fr: "ma tante", nl: "mijn tante", emoji: "👩‍🦳" }, { fr: "mon frère / ma sœur", nl: "mijn broer / zus", emoji: "🧒" },
      { fr: "mon ami(e)", nl: "mijn vriend(in)", emoji: "🧑‍🤝‍🧑" }, { fr: "la cuisinière", nl: "de kokkin", emoji: "🧑‍🍳" }, { fr: "le voisin", nl: "de buurman", emoji: "🏠" } ] },
    emotions: { label: "Gevoelens", labelFr: "Les émotions", icon: "😊", words: [
      { fr: "heureux / heureuse", nl: "gelukkig", emoji: "😊" }, { fr: "triste", nl: "verdrietig", emoji: "😢" }, { fr: "le bonheur", nl: "het geluk", emoji: "🌞" },
      { fr: "la joie", nl: "de vreugde", emoji: "🎉" }, { fr: "la tristesse", nl: "het verdriet", emoji: "🌧️" }, { fr: "la nostalgie", nl: "het heimwee", emoji: "💭" },
      { fr: "calme", nl: "rustig", emoji: "😌" }, { fr: "ému(e)", nl: "ontroerd", emoji: "🥹" }, { fr: "avoir peur", nl: "bang zijn", emoji: "😨" }, { fr: "surpris(e)", nl: "verrast", emoji: "😮" } ] },
    temps: { label: "Tijd & herinnering", labelFr: "Le temps", icon: "⏳", words: [
      { fr: "le souvenir", nl: "de herinnering", emoji: "💭" }, { fr: "l'enfance (f)", nl: "de kindertijd", emoji: "🧒" }, { fr: "oublier", nl: "vergeten", emoji: "❓" }, { fr: "autrefois", nl: "vroeger", emoji: "🕰️" }, { fr: "quand j'étais petit(e)", nl: "toen ik klein was", emoji: "👶" },
      { fr: "chaque dimanche", nl: "elke zondag", emoji: "📅" }, { fr: "un jour d'hiver", nl: "op een winterdag", emoji: "❄️" }, { fr: "tout à coup", nl: "plotseling", emoji: "⚡" }, { fr: "longtemps", nl: "lange tijd", emoji: "⏳" } ] }
  },
  phrases: [
    { cat: "Begin", fr: "Aujourd'hui, je sens l'odeur de…", nl: "Vandaag ruik ik de geur van…" },
    { cat: "Begin", fr: "Un jour d'hiver, je goûte…", nl: "Op een winterdag proef ik…" },
    { cat: "Begin", fr: "Tout à coup, j'entends…", nl: "Plotseling hoor ik…" },
    { cat: "Begin", fr: "Longtemps, j'ai oublié…", nl: "Lange tijd ben ik … vergeten." },
    { cat: "Gevoel", fr: "Tout à coup, je suis très heureux / heureuse.", nl: "Plotseling ben ik heel gelukkig." },
    { cat: "Gevoel", fr: "Je ne sais pas pourquoi.", nl: "Ik weet niet waarom." },
    { cat: "Gevoel", fr: "Je suis ému(e).", nl: "Ik ben ontroerd." },
    { cat: "Herinnering", fr: "Puis le souvenir arrive : …", nl: "Dan komt de herinnering: …" },
    { cat: "Herinnering", fr: "C'est l'été, j'ai … ans.", nl: "Het is zomer, ik ben … jaar." },
    { cat: "Herinnering", fr: "Je suis à … avec …", nl: "Ik ben in/bij … met …" },
    { cat: "Herinnering", fr: "Chaque dimanche, ma grand-mère…", nl: "Elke zondag … mijn oma …" },
    { cat: "Herinnering", fr: "Je me souviens de…", nl: "Ik herinner me…" },
    { cat: "Einde", fr: "Et tout mon passé sort de …", nl: "En mijn hele verleden komt uit …" },
    { cat: "Einde", fr: "Je ne l'oublierai jamais.", nl: "Ik zal het nooit vergeten." },
    { cat: "Einde", fr: "C'est comme ma madeleine à moi.", nl: "Het is als mijn eigen madeleine." }
  ],
  atelier: {
    titel: "✒️ L'Atelier du souvenir — schrijf je eigen madeleine-moment",
    intro: "Bouw stap voor stap je eigen herinnering, net als Marcel: een zintuig maakt een gevoel wakker, en dan komt de herinnering. Kies woorden, kies een openingszin en schrijf dan je tekst in het Frans.",
    dobbelHint: "Even geen idee? Laat het lot een zintuig, een plek en een gevoel voor je kiezen.",
    previewKop: "📜 Jouw herinnering tot nu toe",
    stappen: [
      { key: "sens", label: "Zintuig", titel: "Kies een zintuig", uitleg: "Bij Marcel was het <em>le goût</em> (de smaak). Wat is het bij jou?", type: "chips", bucket: "sens", max: 1 },
      { key: "objets", label: "Voorwerp", titel: "Kies het voorwerp", uitleg: "Wat ruik, proef, hoor of zie je? (Marcel: <em>la madeleine</em> en <em>la tasse de thé</em>)", type: "chips", bucket: "objets", max: 2 },
      { key: "emotion", label: "Gevoel", titel: "Kies het gevoel", uitleg: "Wat voel je plotseling, nog vóór de herinnering komt?", type: "chips", bucket: "emotions", max: 2 },
      { key: "lieu", label: "Plek", titel: "Waar speelt de herinnering?", uitleg: "Bij Marcel: Combray, de kamer van tante Léonie.", type: "chips", bucket: "lieux", max: 1 },
      { key: "personnes", label: "Personen", titel: "Met wie ben je?", uitleg: "Bij Marcel: <em>ma tante Léonie</em>.", type: "chips", bucket: "personnes", max: 2 },
      { key: "debut", label: "Begin", titel: "Kies je openingszin", uitleg: "Een goede eerste zin trekt de lezer meteen je herinnering in.", type: "zin", cat: "Begin" },
      { key: "story", label: "Schrijven", titel: "Schrijf je madeleine-moment", uitleg: "Schrijf in het Frans, met korte zinnen: <strong>zintuig → gevoel → herinnering</strong>. Je mag beginnen met je keuzes (knop hieronder) en ze daarna uitbreiden.", type: "tekst", placeholder: "Aujourd'hui, je sens… Tout à coup, je suis… Puis le souvenir arrive : …" }
    ],
    preview: function (g, ga) {
      const t = [], cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
      if (g("debut")) t.push(g("debut"));
      if (ga("sens").length) t.push(cap(ga("sens")[0]) + " de " + (ga("objets").join(" et ") || "…") + ".");
      else if (ga("objets").length) t.push(cap(ga("objets").join(" et ")) + ".");
      if (ga("emotion").length) t.push("Tout à coup, je suis " + ga("emotion").join(" et ") + ".");
      if (ga("lieu").length || ga("personnes").length) t.push("Puis le souvenir arrive : " + (ga("lieu")[0] || "…") + (ga("personnes").length ? ", avec " + ga("personnes").join(" et ") : "") + ".");
      return t.join("\n");
    },
    voorbeeld: "<p><strong>L'odeur de la crème solaire</strong><br>Aujourd'hui, je sens l'odeur de la crème solaire. Tout à coup, je suis très heureux, sans savoir pourquoi. Puis le souvenir arrive : c'est l'été, j'ai huit ans, je suis à la plage avec mon grand-père. Il fait chaud et nous mangeons une glace. C'est comme ma madeleine à moi.</p>",
    checklist: ["Ik noem een zintuig (geur, smaak of geluid)", "Ik beschrijf een gevoel (je suis heureux / triste / …)", "Ik vertel waar, wanneer en met wie de herinnering is", "Ik leg een link met Proust (Marcel, de madeleine, Combray…)", "Ik heb mijn tekst nog één keer overgelezen"],
    minWords: 40
  },
  commissie: {
    icoon: "📚", tekstNaam: "Jouw madeleine-moment",
    intro: ["Welkom bij het <strong>leescomité</strong>. In 1912 werd het manuscript van Proust door een uitgeverij nog afgewezen — nu lezen vier lezers jouw herinnering met de grootste aandacht. Je bent een <strong>schrijver die feedback krijgt</strong>.", "Zo ontdek je wat al sterk is en wat je nog beter kunt maken. De pen blijft van jou!"],
    reviewers: [
      { icon: "📖", name: "1. André Gide, lezer bij de NRF (1912)", sub: "Hij wees het boek van Proust eerst af — en kreeg daar spijt van", intro: "Deze keer lees ik héél goed…",
        checks: [
          { t: "woorden", n: 40, ok: "Je tekst is lang genoeg om je herinnering echt te laten voelen.", tip: "Schrijf minstens 40 woorden: neem de tijd voor je herinnering, zoals Proust." },
          { t: "bevat", w: ["comme"], ok: "Je gebruikt een vergelijking met « comme » — echt Proust!", tip: "Voeg een vergelijking toe met « comme », bijv. « la maison était chaude comme un nid »." }
        ] },
      { icon: "🍲", name: "2. Françoise, de keukenmeid uit Combray", sub: "Zij ruikt en proeft alles", intro: "Ik wil het kunnen ruiken en proeven!",
        checks: [
          { t: "bevat", w: ["odeur", "goût", "senti", "sent ", "sentir", "entendu", "bruit", "son ", "musique", "chanson", "couleur", "doux", "douce", "chaud", "froid", "parfum", "saveur", "goûté"], ok: "Je begint bij een zintuig: een geur, smaak, geluid of gevoel.", tip: "Begin bij een zintuig: « l'odeur de… », « le goût de… », « le bruit de… »." },
          { t: "veld", k: "lieu", ok: "Je kiest een duidelijke plek voor je herinnering.", tip: "Kies in het atelier een plek: waar was je toen?" }
        ] },
      { icon: "🛏️", name: "3. Tante Léonie, die vanuit haar raam alles ziet", sub: "Zij wil weten wíe er was en wat er gebeurde", intro: "Wie was erbij? En wat zag je precies?",
        checks: [
          { t: "bevat", w: ["mère", "père", "grand-mère", "grand-père", "frère", "sœur", "ami", "amie", "tante", "oncle", "cousin", "cousine", "famille", "maman", "papa", "mamie", "papi"], ok: "Er zijn mensen in je herinnering.", tip: "Noem de mensen uit je herinnering: ma grand-mère, mon ami…" },
          { t: "bevat", w: ["tout à coup", "soudain", "je me souviens", "souvenir", "j'avais", "quand j'étais", "autrefois", "avant"], ok: "Je laat goed zien dat je terugspringt naar vroeger.", tip: "Laat de sprong naar vroeger zien: « Tout à coup… », « Je me souviens… », « J'avais huit ans… »." }
        ] },
      { icon: "🧑‍🎓", name: "4. De lezer van nu", sub: "Een Franse scholier van jouw leeftijd", intro: "Voel ik wat jij voelde?",
        checks: [
          { t: "bevat", w: ["heureux", "heureuse", "triste", "content", "contente", "peur", "nostalg", "sécurité", "calme", "joie", "ému", "émue", "seul", "seule", "fier", "fière"], ok: "Je schrijft welk gevoel de herinnering geeft.", tip: "Schrijf welk gevoel de herinnering geeft: « Je me sentais heureux / triste / en sécurité… »." },
          { t: "bevat", w: ["madeleine", "marcel", "proust", "combray", "tante léonie", "belle époque", "tilleul"], ok: "Je legt een link met de wereld van Proust — zo verbind je jouw herinnering met de zijne.", tip: "Leg één keer een link met Proust: « Comme Marcel avec sa madeleine… » of « C'est ma madeleine à moi »." },
          { t: "bevat", w: ["étais", "était", "avais", "avait", "faisait", "pleuvait", "mangions", "jouais", "jouait"], ok: "Je gebruikt het imparfait voor de achtergrond van je herinnering.", tip: "Gebruik het imparfait voor de herinnering: « il faisait beau », « j'étais », « nous jouions »…" }
        ], vraag: "Wat is het kleinste detail in jouw tekst? Proust zou er nog één aan toevoegen — welk?" }
    ],
    extraTip: "Voeg één heel klein detail toe dat alleen jij kent: een kleur, een geluid, een woord dat iemand zei."
  },
  immersive: {
    ch1: { title: "De kamer van Marcel", subtitle: "Zijn echte bed en kamerscherm · Musée Carnavalet · Hoofdstuk 1", emoji: "🎩", pano: "img/foto/flat_proustkamer.jpg", flat: true, startX: 0.4, ambient: "study",
      attribution: "Echte foto: de slaapkamer van Marcel Proust, Musée Carnavalet, Parijs — Adoc · CC BY-SA 4.0 · Wikimedia Commons",
      guide: ["Bonsoir ! Dit is mijn échte bed en mijn kamerscherm — ze staan nu in het Musée Carnavalet in Parijs. Sleep over de foto.", "Mijn kamer aan de boulevard Haussmann was donker en stil, met muren van kurk. Klik op de gloeiende plekken (❓) en ontdek hoe ik daar 's nachts werkte."],
      hotspots: [
        { x: 80, y: 74, ico: "🛏️", card: { title: "Het bed", text: "Dit koperen bed is van Proust zelf. Hij schreef bijna alles <strong>liggend in bed</strong>, met zijn schrift op zijn knieën.", words: [["le lit", "het bed"], ["couché", "liggend"]] } },
        { x: 78, y: 22, ico: "🟫", card: { title: "Muren van kurk", text: "In zijn echte kamer waren de muren bekleed met <strong>kurk</strong> (le liège). Zo hoorde hij geen lawaai van de straat en kon hij rustig schrijven.", words: [["le liège", "de kurk"], ["le bruit", "het lawaai"]] } },
        { x: 40, y: 30, ico: "🏮", card: { title: "Het kamerscherm", text: "Een Chinees lakscherm met gouden tuintjes, bruggetjes en pagodes. Het stond om zijn bed, tegen de tocht en het licht.", words: [["le paravent", "het kamerscherm"], ["doré", "goudkleurig"]] } },
        { x: 64, y: 90, ico: "📜", card: { title: "Mijn papieren", text: "Ik schreef in schriften. Ik plakte er strookjes papier aan vast met nieuwe zinnen: soms meters lang! Ze heetten <em>paperoles</em>.", words: [["le cahier", "het schrift"], ["écrire", "schrijven"]] } },
        { x: 62, y: 12, ico: "🕯️", card: { title: "'s Nachts werken", text: "Overdag sliep ik vaak, en 's nachts werkte ik — bij het licht van een lamp. Door mijn <strong>astma</strong> ging ik weinig naar buiten.", words: [["la nuit", "de nacht"], ["la lumière", "het licht"]] } },
        { x: 58, y: 78, ico: "📚", card: { title: "Mijn boeken", text: "Mijn roman « À la recherche du temps perdu » heeft <strong>zeven delen</strong>. Het eerste deel, « Du côté de chez Swann », verscheen in 1913.", words: [["le roman", "de roman"], ["le volume", "het boekdeel"]], goto: "fables" } },
        { x: 12, y: 55, ico: "👩", type: "character", name: "Céleste, de huishoudster", img: "img/personages/pr_celeste.jpg", emoji: "👩", lines: [
          { text: "Bonsoir ! Je suis Céleste. Je m'occupe de Monsieur Proust.", lang: "fr-FR" },
          { text: "Ik zorg voor meneer Proust. Hij werkt de hele nacht en slaapt overdag.", lang: "nl-NL" },
          { text: "Monsieur écrit, écrit, écrit… et il colle des papiers partout !", lang: "fr-FR" },
          { text: "Wil je weten waarom hij zoveel schrijft? Lees de fragmenten van zijn boek!", lang: "nl-NL" } ] },
        { x: 92, y: 42, ico: "❓", type: "task", quiz: { q: "Waarom waren de muren van Prousts kamer van kurk?", options: ["Tegen het lawaai", "Omdat het mooi was", "Tegen de kou"], answer: 0, explain: "Juist! Kurk dempt geluid — zo kon hij rustig schrijven." } }
      ] },
    ch2: { title: "Het echte Combray", subtitle: "Illiers-Combray, vanuit de tuin · Hoofdstuk 2 · 360°", emoji: "⛪", pano: "img/pano/pano_illiers.jpg", ambient: "village",
      attribution: "Echte 360°-foto van Illiers-Combray — Benjamin Smith · CC BY-SA 4.0 · Wikimedia Commons",
      guide: ["Welkom in Illiers — het échte dorp achter mijn Combray! Zie je links de kerktoren? Sleep met je muis om rond te kijken.", "Klik op de gloeiende plekken en praat met de mensen van het dorp. Maak de opdracht om verder te komen."],
      hotspots: [
        { yaw: -140, pitch: 24, ico: "⛪", card: { title: "Le clocher de Saint-Hilaire", img: "img/foto/pr_illiers_kerk.jpg", text: "« Combray, de loin, […] ce n'était qu'une église résumant la ville » — van ver zag je alleen de kerktoren, die het hele dorp samenvatte.<br><small>📷 Oxxo · CC BY-SA 3.0 · Wikimedia Commons</small>", words: [["l'église", "de kerk"], ["le clocher", "de kerktoren"]] } },
        { yaw: -115, pitch: 2, ico: "🏠", card: { title: "Het huis van tante Léonie", img: "img/foto/pr_leonie_huis.jpg", text: "Mijn tante Léonie kwam bijna nooit meer uit haar kamer. Vanaf haar raam keek ze naar de straat en wist ze alles van iedereen.<br><small>📷 Tristram5 · CC BY-SA 4.0 · Wikimedia Commons</small>", words: [["la tante", "de tante"], ["la fenêtre", "het raam"]] } },
        { yaw: -60, pitch: -6, ico: "🧑‍🍳", type: "character", name: "Françoise, de kokkin", img: "img/personages/pr_francoise.jpg", emoji: "🧑‍🍳", lines: [
          { text: "Bonjour, petit ! Je suis Françoise, la cuisinière de Madame Léonie.", lang: "fr-FR" },
          { text: "Ik kook voor de hele familie: kip, asperges, en op zondag iets extra lekkers.", lang: "nl-NL" },
          { text: "Madame Léonie veut toujours savoir qui passe dans la rue !", lang: "fr-FR" },
          { text: "Tante Léonie wil altijd weten wie er langs het raam loopt. Niets ontgaat haar!", lang: "nl-NL" } ] },
        { yaw: 40, pitch: -4, ico: "🎩", type: "character", name: "Monsieur Swann", img: "img/personages/pr_swann.jpg", emoji: "🎩", lines: [
          { text: "Bonsoir. Je suis Charles Swann, un ami de la famille.", lang: "fr-FR" },
          { text: "Ik kom 's avonds vaak eten bij Marcels familie. Daarom komt zijn moeder dan niet naar boven voor de nachtzoen…", lang: "nl-NL" },
          { text: "Ma maison est d'un côté de Combray : on l'appelle « le côté de chez Swann ».", lang: "fr-FR" } ] },
        { yaw: 110, pitch: 4, ico: "🏘️", card: { title: "Combray bestaat (een beetje) echt", text: "Combray is gebaseerd op het dorp <strong>Illiers</strong>, bij Chartres. Sinds 1971 heet het dorp <strong>Illiers-Combray</strong> — naar het boek!", words: [["le village", "het dorp"], ["vrai", "echt"]] } },
        { yaw: 150, pitch: -8, ico: "❓", type: "task", quiz: { q: "Wie is Françoise?", options: ["De kokkin van tante Léonie", "De zus van Marcel", "De vrouw van Swann"], answer: 0, explain: "Juist! Françoise is de cuisinière." } }
      ] },
    ch3: { title: "Een winterdag met thee", subtitle: "Een 19e-eeuws salon · Hoofdstuk 3 · 360°", emoji: "🧁", pano: "img/pano/pano_wiesbaden.jpg", ambient: "study",
      attribution: "Sfeer-360°: 19e-eeuwse salons, Stadtschloss Wiesbaden — Martin Kraft · CC BY-SA 3.0 · Wikimedia Commons",
      guide: ["Het is winter. Ik kom koud en somber thuis… Sleep om rond te kijken.", "Op de tafel staat iets heel belangrijks. Klik op de plekken (❓) en ontdek wat er gebeurde."],
      hotspots: [
        { yaw: 55, pitch: -10, ico: "🍵", card: { title: "Une tasse de thé", img: "img/foto/pr_madeleines.jpg", text: "« ma mère, voyant que j'avais froid, me proposa de me faire prendre, contre mon habitude, un peu de thé. »<br><small>📷 Bernard Leprêtre · CC BY-SA 2.5 · Wikimedia Commons</small>", words: [["la tasse", "het kopje"], ["avoir froid", "het koud hebben"]] } },
        { yaw: 75, pitch: -12, ico: "🧁", card: { img: "img/foto/pr_madeleines.jpg", title: "La Petite Madeleine", text: "« un de ces gâteaux courts et dodus appelés Petites Madeleines qui semblent avoir été moulés dans la valve rainurée d'une coquille de Saint-Jacques. »<br><small>📷 Bernard Leprêtre · CC BY-SA 2.5 · Wikimedia Commons</small>", words: [["la coquille", "de schelp"], ["dodu", "mollig"]] } },
        { yaw: 35, pitch: -2, ico: "👩", type: "character", name: "Maman", img: "img/personages/pr_maman.jpg", emoji: "👩", lines: [
          { text: "Tu as froid, mon chéri ? Tiens, prends un peu de thé.", lang: "fr-FR" },
          { text: "Hij drinkt anders nooit thee… maar vandaag heeft hij het zo koud.", lang: "nl-NL" },
          { text: "Et voici une petite madeleine. Trempe-la dans ton thé !", lang: "fr-FR" } ] },
        { yaw: 95, pitch: 2, ico: "🔥", card: { title: "La morne journée", text: "« accablé par la morne journée et la perspective d'un triste lendemain » — Marcel is moe en somber, en denkt aan een saaie morgen.", words: [["morne", "somber, saai"], ["le lendemain", "de volgende dag"]] } },
        { yaw: 130, pitch: 12, ico: "❄️", card: { title: "Un jour d'hiver", text: "Buiten sneeuwt het. Het is een gewone, koude winterdag — en toch gebeurt er iets bijzonders.", words: [["l'hiver", "de winter"], ["la neige", "de sneeuw"]] } },
        { yaw: 10, pitch: 16, ico: "❓", type: "task", quiz: { q: "Wat voelt Marcel als de thee met madeleine zijn gehemelte raakt?", options: ["Un plaisir délicieux — een heerlijk geluk", "Pijn in zijn buik", "Niets bijzonders"], answer: 0, explain: "« Un plaisir délicieux m'avait envahi » — een heerlijk geluk overspoelt hem." } }
      ] },
    ch4: { title: "In een oud herenhuis", subtitle: "Kamers uit de 19e eeuw · Hoofdstuk 4 · 360°", emoji: "🏮", pano: "img/pano/pano_wiesbaden.jpg", ambient: "study",
      attribution: "Sfeer-360°: 19e-eeuwse salons, Stadtschloss Wiesbaden — Martin Kraft · CC BY-SA 3.0 · Wikimedia Commons",
      guide: ["Zo zagen de kamers eruit in de tijd van mijn jeugd. In zo'n huis wachtte ik elke avond op mama. Sleep om rond te kijken.", "Zoek de plekken (❓) — ze helpen je bij het schrijven van je eigen herinnering."],
      hotspots: [
        { yaw: -90, pitch: 22, ico: "🏮", card: { title: "La lanterne magique", img: "img/foto/pr_lanterne_kamer.jpg", text: "Om me af te leiden zette men een <strong>toverlantaarn</strong> op mijn lamp. Op de muur verschenen gekleurde beelden, « comme dans un vitrail vacillant » — als in een flakkerend glas-in-loodraam.<br><small>📷 Eric HOUDAS · CC BY-SA 4.0 · Wikimedia Commons</small>", words: [["la lanterne magique", "de toverlantaarn"], ["le mur", "de muur"]] } },
        { yaw: -60, pitch: -10, ico: "🛏️", card: { title: "Le lit", text: "« Ma seule consolation, quand je montais me coucher, était que maman viendrait m'embrasser quand je serais dans mon lit. »", words: [["la consolation", "de troost"], ["embrasser", "een kus geven"]] } },
        { yaw: -150, pitch: 0, ico: "🪜", card: { title: "L'escalier", text: "Als er bezoek was, kwam mama niet naar boven. Dan wachtte ik op de trap, in mijn pyjama…", words: [["l'escalier", "de trap"], ["attendre", "wachten"]] } },
        { yaw: -130, pitch: 10, ico: "🌙", card: { title: "La nuit", text: "Door het raam zie ik de maan. Iedereen beneden lacht en praat — en ik ben alleen.", words: [["la lune", "de maan"], ["seul(e)", "alleen"]] } },
        { yaw: -100, pitch: -4, ico: "👵", type: "character", name: "Grand-mère", img: "img/personages/pr_grandmere.jpg", emoji: "👵", lines: [
          { text: "Mon petit Marcel, tu ne dors pas encore ?", lang: "fr-FR" },
          { text: "Jij moet je eigen herinnering opschrijven? Begin met een geur of een smaak — dan komt de rest vanzelf.", lang: "nl-NL" },
          { text: "Ferme les yeux et pense à un parfum de ton enfance…", lang: "fr-FR" } ] },
        { yaw: -25, pitch: 0, ico: "✒️", card: { title: "Het atelier", text: "Klaar om zelf te schrijven? Ga naar het atelier en bouw stap voor stap je eigen madeleine-moment.", words: [["écrire", "schrijven"], ["le souvenir", "de herinnering"]], goto: "atelier" } },
        { yaw: -75, pitch: 12, ico: "❓", type: "task", quiz: { q: "Waar wachtte Marcel elke avond op?", options: ["Op de nachtzoen van mama", "Op het avondeten", "Op de post"], answer: 0, explain: "Juist! Le baiser du soir — de nachtzoen." } }
      ] },
    ch5: { title: "Les deux côtés", subtitle: "Een bloeiende tuin · Hoofdstuk 5 · 360°", emoji: "🌸", pano: "img/pano/tuin360.jpg", ambient: "forest",
      attribution: "Sfeer-360°: park (CC BY-SA, Wikimedia Commons)",
      guide: ["De laatste wandeling, langs de bloeiende meidoornhaag en de rivier. Sleep om rond te kijken.", "Klik op de plekken (❓) en kijk terug op je hele ontdekkingstocht."],
      hotspots: [
        { yaw: -75, pitch: -12, ico: "🌸", card: { title: "Les aubépines", img: "img/foto/pr_aubepines.jpg", text: "« Je le trouvai tout bourdonnant de l'odeur des aubépines. » — het pad zoemde van de geur van de meidoorns.<br><small>📷 Ввласенко · CC BY-SA 3.0 · Wikimedia Commons</small>", words: [["l'aubépine", "de meidoorn"], ["l'odeur", "de geur"]] } },
        { yaw: 0, pitch: -5, ico: "🪷", card: { title: "La Vivonne", text: "De rivier van Combray, met waterlelies (<em>les nymphéas</em>). Aan het eind van het madeleine-fragment « sortent » ook de nymphéas de la Vivonne uit Marcels kopje thee.", words: [["la rivière", "de rivier"], ["le nymphéa", "de waterlelie"]] } },
        { yaw: 60, pitch: 5, ico: "🏰", card: { title: "Le côté de Guermantes", text: "De lange wandeling langs de rivier naar het kasteel van de adellijke familie Guermantes. Voor Marcel waren zij « comme des personnages de légende ».", words: [["le château", "het kasteel"], ["la légende", "de legende"]] } },
        { yaw: -130, pitch: 0, ico: "🛤️", card: { title: "Le côté de chez Swann", text: "De kortere wandeling, langs het huis van Swann. Het eerste deel van de roman is ernaar genoemd: « Du côté de chez Swann ».", words: [["le côté", "de kant"], ["la promenade", "de wandeling"]] } },
        { yaw: -95, pitch: -5, ico: "👧", type: "character", name: "Gilberte", img: "img/personages/pr_gilberte.jpg", emoji: "👧", lines: [
          { text: "Bonjour ! Je suis Gilberte, la fille de Monsieur Swann.", lang: "fr-FR" },
          { text: "Marcel zag mij voor het eerst achter de meidoornhaag. Hij vergat het nooit meer!", lang: "nl-NL" },
          { text: "Tu vois ? Un souvenir, ça peut durer toute une vie.", lang: "fr-FR" } ] },
        { yaw: 120, pitch: -8, ico: "❓", type: "task", quiz: { q: "Hoeveel « côtés » (wandelingen) waren er rond Combray?", options: ["Twee", "Drie", "Eén"], answer: 0, explain: "Juist! Le côté de chez Swann en le côté de Guermantes." } }
      ] }
  },
  chapters: [
    {
      id: "pr1", num: 1, badge: "p1", emoji: "🎩", title: "Qui est Marcel Proust ?", subtitle: "Parijs, rond 1900",
      goal: "Maak kennis met Marcel Proust, zijn leven en zijn reusachtige roman.",
      steps: [
        { type: "narrative", title: "Bonjour, je suis Marcel",
          jean: ["Bonjour ! Ik ben <strong>Marcel Proust</strong>, geboren in <strong>1871</strong> in Parijs.",
                 "Ik schreef één enorm boek: <em>À la recherche du temps perdu</em> — « Op zoek naar de verloren tijd ». Het bestaat uit <strong>zeven delen</strong>.",
                 "Het begint met één van de beroemdste zinnen van de Franse literatuur. Lees maar — dit zijn mijn échte woorden."],
          readText: "<p class=\"read-label\">📜 <em>Marcel Proust — Du côté de chez Swann (1913), de eerste zinnen</em></p><blockquote class=\"read-quote\">« Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire : « Je m'endors. » »</blockquote><p class=\"read-label\">🔑 <em>longtemps</em> = lange tijd · <em>de bonne heure</em> = vroeg · <em>la bougie éteinte</em> = de kaars uit · <em>je m'endors</em> = ik val in slaap</p>",
          readTextSimple: "<p class=\"read-label\">📜 <em>Makkelijkere versie</em></p><blockquote class=\"read-quote\">Pendant longtemps, je suis allé au lit tôt.<br>J'éteins la bougie.<br>Je m'endors très vite.</blockquote>",
          check: [
            { v: "Wat betekent « de bonne heure »?", options: ["Vroeg", "Laat", "Goed"], correct: 0 },
            { v: "Wat gebeurt er als de kaars uit is?", options: ["Zijn ogen gaan heel snel dicht", "Hij gaat lezen", "Hij roept zijn moeder"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — Parijs, november 1913", "intro": "Je stapt door de tijd naar Parijs, 1913. Jij bent de nieuwe loopjongen van uitgeverij Grasset. Vandaag moet je iets ophalen bij een heel vreemde schrijver… Maak je keuzes en luister naar de personages.", "start": "a", "nodes": {"a": {"place": "Parijs · boulevard Haussmann, 1913", "img": "img/foto/pr_haussmann.jpg", "cap": "De boulevard Haussmann rond 1900. — Beeld: Agence Rol · Public domain · Wikimedia Commons", "text": "Het is ijskoud. Paardentrams en de eerste auto's rijden langs de hoge, crèmekleurige huizen. Je hebt een briefje in je hand: <strong>« 102, boulevard Haussmann — M. Marcel Proust. Manuscript ophalen. »</strong> Het is vier uur 's middags, maar de luiken van het appartement zijn dicht.", "choices": [{"label": "🔔 Aanbellen", "goto": "b"}, {"label": "⏳ Eerst wachten tot er licht brandt", "goto": "a2"}]}, "a2": {"place": "Parijs · voor de deur", "text": "Je wacht. Er gebeurt niets. Een voorbijganger lacht: « Monsieur Proust ? Il dort le jour et il travaille la nuit ! » — hij slaapt overdag en werkt 's nachts. Je besluit toch aan te bellen.", "woorden": [["le jour", "de dag"], ["la nuit", "de nacht"], ["il dort", "hij slaapt"]], "choices": [{"label": "🔔 Aanbellen", "goto": "b"}]}, "b": {"place": "102, boulevard Haussmann", "speaker": {"name": "Céleste", "img": "img/personages/pr_celeste.jpg"}, "fr": "Chut ! Parlez doucement. Monsieur se repose.", "nl": "Sst! Praat zachtjes. Meneer rust.", "text": "Een jonge vrouw doet open. Ze fluistert. Het is donker en warm in de gang, en het ruikt naar een vreemd soort rook — medicijn tegen astma.", "woorden": [["doucement", "zachtjes"], ["se reposer", "rusten"]], "choices": [{"label": "« Je viens chercher le manuscrit. »", "goto": "c"}, {"label": "« Pourquoi est-ce si sombre ? »", "goto": "c2"}]}, "c2": {"place": "De gang", "speaker": {"name": "Céleste", "img": "img/personages/pr_celeste.jpg"}, "fr": "Monsieur est malade. La lumière et le bruit lui font mal.", "nl": "Meneer is ziek. Licht en lawaai doen hem pijn. Daarom zijn de muren van zijn kamer ook van kurk.", "choices": [{"label": "« Je viens chercher le manuscrit. »", "goto": "c"}]}, "c": {"place": "De kurken kamer", "img": "img/foto/pr_kamer.jpg", "cap": "De (gereconstrueerde) slaapkamer van Proust, Musée Carnavalet, Parijs. — Beeld: Adoc · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Céleste", "img": "img/personages/pr_celeste.jpg"}, "fr": "Attendez ici. Monsieur colle encore des papiers sur son cahier…", "nl": "Wacht hier. Meneer plakt nog papiertjes op zijn schrift…", "text": "Door een kier zie je een bed vol schriften. Overal hangen lange stroken papier aan de bladzijden — zinnen die hij er later nog bij heeft geschreven. Céleste noemt ze <em>paperoles</em>.", "choices": [{"label": "Verder ▶", "goto": "d"}]}, "d": {"place": "De kurken kamer", "speaker": {"name": "Céleste", "img": "img/personages/pr_celeste.jpg"}, "fr": "Voilà. Le premier livre s'appelle « Du côté de chez Swann ». Ne le perdez pas !", "nl": "Alsjeblieft. Het eerste boek heet « Du côté de chez Swann ». Niet verliezen!", "text": "Ze geeft je een dik pak papier. Op de eerste bladzijde lees je één korte zin…", "vraag": {"q": "Wat is de beroemde eerste zin van het boek?", "options": ["« Longtemps, je me suis couché de bonne heure. »", "« Il était une fois un roi. »", "« Aujourd'hui, maman est morte. »"], "answer": 0, "explain": "Lange tijd ging ik vroeg naar bed.", "hint": "het gaat over slapen.", "goto": "e"}}, "e": {"place": "Parijs, november 1913", "text": "Je rent door de kou naar de uitgeverij. In je armen: het begin van een van de beroemdste boeken ter wereld. Wat je nog niet weet: in Combray, het dorp uit dat boek, begint jouw volgende reis.", "end": true}}},
        { type: "tour", title: "Belevenis — In de voetsporen van Marcel", intro: "Loop mee door het leven van Marcel: zijn kamer in Parijs, het dorp Combray en de plekken uit zijn boek. Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/pr_kamer.jpg", name: "1. De kamer in Parijs", fr: "la chambre de liège", text: "Proust schreef het grootste deel van zijn roman in bed, in een kamer met <strong>muren van kurk</strong>, aan de boulevard Haussmann in Parijs.", fact: "Kurk dempt geluid: Proust kon slecht tegen lawaai. · Beeld: Adoc · CC BY-SA 4.0 · Wikimedia Commons" },
            { img: "img/foto/pr_illiers_kerk.jpg", name: "2. Combray", fr: "le village de Combray", text: "In zijn jeugd ging Marcel met Pasen naar het dorpje <strong>Combray</strong>, waar zijn tante Léonie woonde.", fact: "Het echte dorp heet sinds 1971 Illiers-Combray. · Beeld: Oxxo · CC BY-SA 3.0 · Wikimedia Commons" },
            { img: "img/foto/pr_leonie_huis.jpg", name: "3. Het huis van tante Léonie", fr: "la maison de tante Léonie", text: "Tante Léonie kwam bijna nooit meer uit haar kamer. Op zondagochtend gaf ze Marcel een stukje madeleine in haar thee.", fact: "Het huis bestaat echt en is nu een museum. · Beeld: Tristram5 · CC BY-SA 4.0 · Wikimedia Commons" },
            { img: "img/foto/pr_madeleines.jpg", name: "4. De madeleine", fr: "la petite madeleine", text: "Jaren later proeft Marcel opnieuw een madeleine in thee — en zijn hele jeugd komt terug.", fact: "In Prousts kladversies was het eerst een beschuitje (une biscotte)! · Beeld: Bernard Leprêtre · CC BY-SA 2.5 · Wikimedia Commons" },
            { img: "img/foto/pr_aubepines.jpg", name: "5. De wandelingen", fr: "les deux côtés", text: "Rond Combray waren twee wandelingen: langs het huis van Swann, of langs de rivier naar het kasteel van de Guermantes.", fact: "Die twee « côtés » komen in de titels van twee delen van de roman terug. · Beeld: Ввласенко · CC BY-SA 3.0 · Wikimedia Commons" }
          ] },
        { type: "quiz", title: "Quiz — Het leven van Proust", intro: "Kies het juiste antwoord. Elk goed antwoord levert een veer op!",
          questions: [
            { q: "Hoe heet de grote roman van Proust?", options: ["Les Fables", "À la recherche du temps perdu", "Le Tour du monde en 80 jours"], answer: 1, explain: "« Op zoek naar de verloren tijd », in zeven delen." },
            { q: "Wat betekent « le temps perdu »?", options: ["De verloren tijd", "Het mooie weer", "De snelle tijd"], answer: 0, explain: "le temps = de tijd, perdu = verloren." },
            { q: "Welke ziekte had Proust al als kind?", options: ["Astma", "Waterpokken", "Hij was nooit ziek"], answer: 0, explain: "Hij had astma (l'asthme) en was vaak ziek." },
            { q: "Waarom liet Proust de muren van zijn slaapkamer met kurk bekleden?", options: ["Tegen het lawaai: hij wilde rust om te schrijven", "Omdat het mooi was", "Tegen de kou in de zomer"], answer: 0, explain: "Kurk dempt geluid — zo kon hij 's nachts rustig werken." }
          ],
          challenge: [{ q: "Welke grote prijs won Proust in 1919?", options: ["De prix Goncourt", "De Nobelprijs", "Een Oscar"], answer: 0, explain: "Hij kreeg de prix Goncourt voor het tweede deel van zijn roman." }] },
        { type: "order", title: "Tijdlijn — Het leven van Marcel", intro: "Zet de gebeurtenissen in de juiste volgorde.",
          items: [
            { year: "1871", label: "Marcel Proust wordt geboren in Parijs" },
            { year: "1881", label: "Zijn eerste zware astma-aanval, op negenjarige leeftijd" },
            { year: "1913", label: "Het eerste deel verschijnt: « Du côté de chez Swann »" },
            { year: "1919", label: "Hij wint de prix Goncourt" },
            { year: "1922", label: "Proust overlijdt in Parijs" },
            { year: "1927", label: "Het laatste deel van de roman verschijnt" }
          ] },
        { type: "escape", title: "Escaperoom — De verloren zin",
          story: "Céleste, de huishoudster, vindt een stapel papieren — maar de eerste zin van het boek is zoek! <strong>Lees het briefje</strong> en beantwoord de aanwijzingen. Elke goede aanwijzing geeft één letter.",
          reading: "<strong>📜 Briefje van Céleste:</strong><br><br>« Monsieur Proust werkt <em>'s nachts</em>, in bed. Zijn muren zijn van <em>kurk</em>, tegen het lawaai. Zijn roman heeft <em>zeven</em> delen. De eerste zin begint met het woord <em>« Longtemps »</em> en gaat over vroeg naar <em>bed</em> gaan. »",
          clues: [
            { ico: "🌙", label: "Aanwijzing 1 — Wanneer?", symbol: "L", question: "Wanneer schrijft Proust?", options: ["'s Nachts", "'s Ochtends", "Op school"], answer: 0, explain: "La nuit. Letter: L." },
            { ico: "🟫", label: "Aanwijzing 2 — De muren", symbol: "I", question: "Waarvan zijn de muren?", options: ["Van kurk", "Van glas", "Van goud"], answer: 0, explain: "Le liège. Letter: I." },
            { ico: "📚", label: "Aanwijzing 3 — Hoeveel delen?", symbol: "V", question: "Hoeveel delen heeft de roman?", options: ["Zeven", "Twee", "Honderd"], answer: 0, explain: "Sept volumes. Letter: V." },
            { ico: "🔤", label: "Aanwijzing 4 — Het eerste woord", symbol: "R", question: "Met welk woord begint het boek?", options: ["Longtemps", "Bonjour", "Il était une fois"], answer: 0, explain: "« Longtemps, je me suis couché de bonne heure. » Letter: R." },
            { ico: "🛏️", label: "Aanwijzing 5 — Waarover?", symbol: "E", question: "Waar gaat de eerste zin over?", options: ["Vroeg naar bed gaan", "Een reis", "Een feest"], answer: 0, explain: "Se coucher de bonne heure. Letter: E." }
          ],
          code: "LIVRE", codeHint: "5 letters — het Franse woord voor « boek ».", success: "De eerste zin is terug: « Longtemps, je me suis couché de bonne heure. » Je bent nu Bezoeker van Marcel!" },
        { type: "reflect", title: "Jouw blik — Een heel lang boek", intro: "Schrijf je antwoorden op. Gebruik minstens één Frans woord.",
          questions: ["Proust schreef zijn hele leven aan één boek. Wat vind jij daarvan?", "Waarom zou iemand een boek schrijven over zijn eigen herinneringen?"] }
      ]
    },
    {
      id: "pr2", num: 2, badge: "p2", emoji: "⛪", title: "Combray, le village", subtitle: "De vakanties bij tante Léonie",
      goal: "Ontdek Combray: de kerk, tante Léonie, Françoise, Swann — en het « drame du coucher ».",
      steps: [
        { type: "narrative", title: "Bienvenue à Combray",
          jean: ["Als kind ging ik met Pasen naar <strong>Combray</strong>. Daar woonde mijn <strong>tante Léonie</strong>, die bijna nooit uit haar kamer kwam.",
                 "Van ver zag je eerst de kerktoren. Zo beschreef ik het in mijn boek — let op hoe lang mijn zin is!"],
          readText: "<p class=\"read-label\">📜 <em>Du côté de chez Swann (1913)</em></p><blockquote class=\"read-quote\">« Combray, de loin, à dix lieues à la ronde, vu du chemin de fer quand nous y arrivions la dernière semaine avant Pâques, ce n'était qu'une église résumant la ville, la représentant, parlant d'elle et pour elle aux lointains […]. »</blockquote><p class=\"read-label\">🔑 <em>de loin</em> = van ver · <em>dix lieues à la ronde</em> = tot 40 km in de omtrek · <em>le chemin de fer</em> = de spoorweg · <em>Pâques</em> = Pasen</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Combray est un petit village.<br>De loin, on voit seulement l'église.<br>L'église représente tout le village.<br>Nous arrivons en train, avant Pâques.</blockquote>",
          check: [
            { v: "Wat zie je van Combray als je van ver komt?", options: ["Alleen de kerk", "Een kasteel", "Een station"], correct: 0 },
            { v: "Wanneer komt de familie aan?", options: ["In de week voor Pasen", "Met Kerst", "In de zomervakantie"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — Pasen in Combray, 1880", "intro": "Je bent een neefje of nichtje van Marcel en mag met de familie mee naar tante Léonie in Combray. Luister goed: iedereen in het dorp heeft wat te vertellen.", "start": "a", "nodes": {"a": {"place": "In de trein naar Combray · week voor Pasen", "img": "img/foto/pr_illiers_kerk.jpg", "cap": "De kerk Saint-Jacques in Illiers-Combray — Prousts « Saint-Hilaire ». — Beeld: Oxxo · CC BY-SA 3.0 · Wikimedia Commons", "speaker": {"name": "De kleine Marcel", "img": "img/personages/pr_kleinemarcel.jpg"}, "fr": "Regarde ! Le clocher ! C'est Combray !", "nl": "Kijk! De kerktoren! Dat is Combray!", "text": "Door het raampje zie je de vlakke velden. Dan, heel in de verte, één spitse toren boven de daken. Marcel drukt zijn neus tegen het glas.", "woorden": [["le clocher", "de kerktoren"], ["le train", "de trein"]], "choices": [{"label": "Uitstappen ▶", "goto": "b"}]}, "b": {"place": "Combray · de rue du Saint-Esprit", "img": "img/foto/pr_leonie_huis.jpg", "cap": "Het echte huis van « tante Léonie » in Illiers-Combray (nu het Musée Marcel Proust). — Beeld: Tristram5 · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Françoise", "img": "img/personages/pr_francoise.jpg"}, "fr": "Bonjour ! Vite, vite, entrez ! Madame Léonie vous attend.", "nl": "Goeiedag! Vlug, kom binnen! Mevrouw Léonie wacht op jullie.", "text": "Françoise, de kokkin, staat in de deuropening met haar witte muts. Uit de keuken ruik je kip en asperges.", "choices": [{"label": "🍳 Eerst even de keuken in", "goto": "c"}, {"label": "🛏️ Meteen naar tante Léonie", "goto": "d"}]}, "c": {"place": "De keuken van Françoise", "speaker": {"name": "Françoise", "img": "img/personages/pr_francoise.jpg"}, "fr": "Ce soir, il y a du poulet rôti. Et pour dimanche, une crème au chocolat !", "nl": "Vanavond is er geroosterde kip. En voor zondag chocoladevla!", "woorden": [["la cuisine", "de keuken"], ["le poulet", "de kip"], ["dimanche", "zondag"]], "choices": [{"label": "Naar boven, naar tante Léonie ▶", "goto": "d"}]}, "d": {"place": "De kamer van tante Léonie", "speaker": {"name": "Tante Léonie", "img": "img/personages/pr_leonie.jpg"}, "fr": "Ah, te voilà ! Dis-moi… qui est passé dans la rue ce matin ?", "nl": "Ah, daar ben je! Zeg eens… wie liep er vanochtend door de straat?", "text": "Tante Léonie ligt in bed, naast het raam. Op het tafeltje: medicijnen, een kopje thee met lindebloesem en… een madeleine.", "choices": [{"label": "« Madame Goupil, avec un parapluie. »", "goto": "e"}, {"label": "« Je ne sais pas, ma tante. »", "goto": "e2"}]}, "e2": {"place": "De kamer van tante Léonie", "speaker": {"name": "Tante Léonie", "img": "img/personages/pr_leonie.jpg"}, "fr": "Tu ne sais pas ? Mais il faut tout savoir, à Combray !", "nl": "Weet je dat niet? Maar in Combray moet je álles weten!", "choices": [{"label": "Verder ▶", "goto": "f"}]}, "e": {"place": "De kamer van tante Léonie", "speaker": {"name": "Tante Léonie", "img": "img/personages/pr_leonie.jpg"}, "fr": "Madame Goupil ? Avec un parapluie ? Il va pleuvoir… Françoise ! Françoise !", "nl": "Madame Goupil met een paraplu? Dan gaat het regenen… Françoise! Françoise!", "woorden": [["le parapluie", "de paraplu"], ["pleuvoir", "regenen"]], "choices": [{"label": "Verder ▶", "goto": "f"}]}, "f": {"place": "Combray · 's avonds in de tuin", "speaker": {"name": "Monsieur Swann", "img": "img/personages/pr_swann.jpg"}, "fr": "Bonsoir à tous ! Je suis venu dîner, si vous voulez bien.", "nl": "Goedenavond allemaal! Ik kom mee-eten, als het goed is.", "text": "Het hekje van de tuin klingelt. Het is meneer Swann. Marcel kijkt ineens heel verdrietig.", "vraag": {"q": "Waarom wordt Marcel verdrietig als Swann komt eten?", "options": ["Dan komt maman niet naar boven voor de nachtzoen", "Hij is bang voor Swann", "Hij moet afwassen"], "answer": 0, "explain": "Met bezoek blijft maman beneden — geen « baiser du soir ».", "goto": "g"}}, "g": {"place": "Combray · de trap, 's avonds laat", "speaker": {"name": "De kleine Marcel", "img": "img/personages/pr_kleinemarcel.jpg"}, "fr": "Maman ne viendra pas ce soir…", "nl": "Mama komt vanavond niet…", "text": "Je ziet Marcel in zijn nachthemd op de trap zitten, wachtend. Beneden lachen de volwassenen. Zo'n avond zal hij zijn hele leven niet vergeten — en jaren later schrijft hij er een boek over.", "end": true, "img": "img/foto/pr_lanterne_kamer.jpg", "cap": "De echte kamer van de kleine Marcel in het huis van tante Léonie — links de toverlantaarn. — Beeld: Eric HOUDAS · CC BY-SA 4.0 · Wikimedia Commons"}}},
        { type: "match", title: "Woordenschat — Het dorp", intro: "Koppel het Franse woord aan de vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "le village", right: "het dorp" }, { left: "l'église", right: "de kerk" }, { left: "le clocher", right: "de kerktoren" }, { left: "le chemin de fer", right: "de spoorweg" }, { left: "la fenêtre", right: "het raam" }, { left: "la cuisinière", right: "de kokkin" }] },
        { type: "perspective", title: "Keuzepad — Wie ben jij in Combray?", intro: "Kies een personage en bekijk Combray door zijn of haar ogen.",
          options: [
            { id: "leonie", label: "👩‍🦳 Tante Léonie", fr: "la tante", desc: "Je ligt de hele dag in bed, maar door je raam weet je alles wat er in het dorp gebeurt.",
              questions: [{ q: "Wat doet tante Léonie de hele dag?", options: ["Ze kijkt uit het raam en wil alles weten", "Ze werkt in de tuin", "Ze reist naar Parijs"], answer: 0, explain: "Vanaf haar raam houdt ze iedereen in de gaten." }] },
            { id: "francoise", label: "🧑‍🍳 Françoise", fr: "la cuisinière", desc: "Je bent de kokkin. Je kookt, je bent trouw aan Léonie en je hebt overal een mening over.",
              questions: [{ q: "Wat is het beroep van Françoise?", options: ["Kokkin", "Lerares", "Dokter"], answer: 0, explain: "« la cuisinière » = de kokkin." }] },
            { id: "marcel", label: "🧒 Le petit Marcel", fr: "l'enfant", desc: "Je bent een gevoelig kind. Het ergste moment van de dag: naar bed gaan.",
              questions: [{ q: "Wat is voor de kleine Marcel het moeilijkste moment van de dag?", options: ["Het slapengaan", "Het ontbijt", "De wandeling"], answer: 0, explain: "Le coucher — zonder mama voelt hij zich alleen." }] }
          ] },
        { type: "quiz", title: "Leesopdracht — Le baiser du soir", intro: "Lees het originele fragment in het Frans (met woordhulp) en beantwoord de vragen. Zoek bij elke vraag de zin die je antwoord bewijst.", readFable: "baiser",
          summaryNl: "Marcels enige troost als hij naar bed moet, is dat zijn moeder hem een nachtzoen komt geven. Maar dat duurt zo kort, en ze gaat zo snel weer naar beneden, dat het moment waarop hij haar hoort komen eigenlijk al pijn doet.",
          questions: [
            { q: "Wat is Marcels enige troost (consolation)?", options: ["Dat mama hem een nachtzoen komt geven", "Dat hij mag lezen", "Dat hij een snoepje krijgt"], answer: 0, explain: "« maman viendrait m'embrasser quand je serais dans mon lit »." },
            { q: "Welke zin laat zien waarom het moment toch pijnlijk is?", options: ["« Mais ce bonsoir durait si peu de temps, elle redescendait si vite »", "« quand je montais me coucher »", "« quand je serais dans mon lit »"], answer: 0, explain: "Het bonsoir duurt zo kort — ze gaat meteen weer naar beneden." },
            { q: "Wat betekent « embrasser » hier?", options: ["Een kus geven", "Omhelzen met de armen", "Uitlachen"], answer: 0, explain: "embrasser = een kus geven (en ook omhelzen)." }
          ] },
        { type: "reflect", title: "Jouw blik — Slapengaan", intro: "Schrijf je antwoorden op.",
          questions: ["Begrijp je waarom de kleine Marcel zo verdrietig is als zijn moeder niet naar boven komt? Leg uit.", "Had jij vroeger ook een vast ritueel voor het slapengaan? Beschrijf het (mag met een paar Franse woorden)."] }
      ]
    },
    {
      id: "pr2b", num: "2b", badge: "p2b", emoji: "🗼", title: "Paris, la Belle Époque", subtitle: "Salons, boulevards en nieuwe uitvindingen — rond 1900",
      goal: "Beleef het Parijs van Proust rond 1900: de salons, de grote boulevards, de nieuwe techniek — en ontdek hoe die wereld in zijn roman terechtkomt.",
      steps: [
        { type: "narrative", title: "Le petit clan des Verdurin",
          jean: ["Ik groeide op in <strong>Parijs</strong>, niet in Combray. Combray was voor de vakanties. In Parijs leefde ik in een wereld van <strong>salons</strong>: deftige avonden waar rijke mensen samenkwamen om te praten, muziek te luisteren en elkaar te bekijken.",
                 "In mijn roman lach ik om zo'n salon: dat van <strong>Madame Verdurin</strong>. Lees hoe het tweede deel van <em>Du côté de chez Swann</em> begint:"],
          readText: "<p class=\"read-label\">📜 <em>Du côté de chez Swann (1913), « Un amour de Swann » — de eerste zin</em></p><blockquote class=\"read-quote\">« Pour faire partie du « petit noyau », du « petit groupe », du « petit clan » des Verdurin, une condition était suffisante mais elle était nécessaire : il fallait adhérer tacitement à un Credo […]. »</blockquote><p class=\"read-label\">🔑 <em>faire partie de</em> = horen bij · <em>le petit clan</em> = het kleine groepje · <em>suffisante / nécessaire</em> = genoeg / nodig · <em>adhérer tacitement</em> = stilzwijgend instemmen · <em>un Credo</em> = een geloofsbelijdenis</p>",
          readTextSimple: "<blockquote class=\"read-quote\">Les Verdurin ont un petit groupe d'amis.<br>Pour être dans ce groupe, il y a une règle :<br>il faut penser comme Madame Verdurin !</blockquote>",
          check: [
            { v: "Wat moet je doen om bij het « petit clan » te horen?", options: ["Hetzelfde denken als de Verdurins", "Veel geld betalen", "Piano spelen"], correct: 0 },
            { v: "Waarom gebruikt Proust het woord « Credo » (geloofsbelijdenis)?", options: ["Hij lacht om de groep: het lijkt wel een geloof", "De Verdurins zijn priesters", "Het is een Latijnse les"], correct: 0 }
          ] },
        { type: "verhaal", title: "Tijdreis — Een avond in het salon, Parijs 1905", intro: "Parijs, 1905. Jij bent een jonge pianist die vanavond voor het eerst mag spelen in het salon van Madame Verdurin. Charles Swann komt ook…", start: "a", nodes: {
          a: { place: "Een boulevard in Parijs, 's avonds", img: "img/foto/pr_haussmann.jpg", cap: "Grote warenhuizen aan de boulevard Haussmann, Parijs, april 1914. — Beeld: Agence Rol · Public domain · Gallica (BnF)", text: "De boulevards zijn breed en vol licht. Er rijden paardenkoetsen — en al een paar automobielen die toeteren. Jij loopt met je bladmuziek onder de arm naar het huis van de Verdurins.", woorden: [["le boulevard", "de brede laan"], ["l'automobile", "de auto"], ["la partition", "de bladmuziek"]], choices: [{ label: "🔔 Bel aan", goto: "b" }] },
          b: { place: "Het salon van Madame Verdurin", speaker: { name: "Madame Verdurin", emoji: "👒" }, fr: "Ah, notre petit pianiste ! Entrez, entrez ! Ici, nous sommes entre amis : le petit clan !", nl: "Ah, ons pianistje! Kom binnen! Hier zijn we onder vrienden: het kleine clubje!", text: "Kroonluchters, fluwelen stoelen, bloemen. Iedereen lacht hard om elke grap van Madame Verdurin — ook als hij niet grappig is.", woorden: [["le salon", "de salon, ontvangstkamer"], ["entre amis", "onder vrienden"]], choices: [{ label: "🎹 Ga achter de piano zitten", goto: "c" }, { label: "👀 Kijk eerst rond", goto: "c2" }] },
          c2: { place: "Het salon", text: "Je ziet een elegante heer, een beetje apart van de rest. « C'est Monsieur Swann », fluistert iemand. « Il connaît des princes et des duchesses ! » Madame Verdurin kijkt jaloers.", choices: [{ label: "🎹 Nu spelen", goto: "c" }] },
          c: { place: "Bij de piano", speaker: { name: "Charles Swann", img: "img/personages/pr_swann.jpg" }, fr: "Cette petite phrase… je la connais ! Elle est si belle.", nl: "Dat kleine melodietje… dat ken ik! Het is zo mooi.", text: "Je speelt een sonate. Bij één kort melodietje sluit Swann zijn ogen. Proust noemt het in de roman « la petite phrase » van de componist Vinteuil.",
            vraag: { q: "Waarom is dit salon een goed voorbeeld van de Belle Époque?", options: ["Rijke Parijzenaars ontmoeten elkaar om te praten, muziek te luisteren en gezien te worden", "Arbeiders vergaderen er over hun loon", "Het is een school voor pianisten"], answer: 0, explain: "Salons waren het sociale centrum van de rijke burgerij en adel in Parijs rond 1900.", goto: "d" } },
          d: { place: "Buiten, laat in de nacht", text: "Om twee uur 's nachts loop je naar huis. In de verte rijdt de laatste tram. Je denkt aan Swann en aan de « petite phrase ». Later lees je dat Proust zelf ook zo'n salonbezoeker was — en dat hij alles wat hij zag in zijn boek stopte.", end: true } } },
        { type: "tour", title: "Belevenis — In het Parijs van Marcel", intro: "Wandel door het Parijs van rond 1900. Klik op ▶ Volgende.",
          rooms: [
            { img: "img/foto/pr_haussmann.jpg", name: "1. Le boulevard Haussmann", fr: "de boulevard Haussmann", text: "Prefect Haussmann liet Parijs ombouwen met brede boulevards en hoge, chique gebouwen. Proust woonde van 1907 tot 1919 op nummer 102 van deze boulevard — vlak bij de grote warenhuizen.", fact: "Hier schreef hij een groot deel van zijn roman. · Beeld: Agence Rol (1914) · Public domain · Gallica (BnF)" },
            { img: "img/foto/pr_kamer.jpg", name: "2. La chambre de liège", fr: "de kamer met kurk", text: "Proust was vaak ziek (astma) en had last van geluid. Hij liet de muren van zijn slaapkamer bekleden met kurk en schreef 's nachts in bed. Zijn echte bed staat nu in het museum Carnavalet in Parijs.", fact: "Hij sliep overdag en werkte 's nachts. · Beeld: Adoc · CC BY-SA 4.0 · Wikimedia Commons" },
            { img: "img/personages/pr_swann.jpg", name: "3. Les bourgeois dans la rue", fr: "de burgers op straat", text: "Hoge hoeden, paraplu's, lange jassen: de rijke burgerij (la bourgeoisie) laat zich graag zien op de boulevards. Dit schilderij van Caillebotte is uit 1877 — Marcel was toen zes jaar.", fact: "In de roman lijkt Swann op zo'n elegante heer. · Beeld: Gustave Caillebotte · Public domain · Wikimedia Commons" },
            { img: "img/personages/pr_papa.jpg", name: "4. La gare Saint-Lazare", fr: "het station", text: "Treinen brengen de Parijzenaars naar de zee en naar het platteland. In de roman droomt Marcel van de trein van 1 uur 22 naar Balbec, een badplaats aan zee.", fact: "Caillebotte schilderde de brug bij het station Saint-Lazare. · Beeld: Gustave Caillebotte · Public domain · Wikimedia Commons" },
            { img: "img/personages/pr_celeste.jpg", name: "5. Le journal et le théâtrophone", fr: "de krant en de « theatertelefoon »", text: "Proust schreef artikelen voor de krant Le Figaro. Thuis had hij een théâtrophone: via de telefoonlijn kon hij vanuit bed live naar de opera luisteren — een soort streaming in 1911!", fact: "In 1900 ging ook de eerste metrolijn van Parijs open. · Beeld: Pierre-Auguste Renoir · Public domain · Wikimedia Commons" }
          ] },
        { type: "fotospeur", title: "Fotospeurtocht — De boulevard Haussmann in 1914", intro: "Deze foto is gemaakt in april 1914, een paar maanden nadat Proust zijn boek publiceerde — een paar honderd meter van zijn huis. Zoek minstens vijf dingen uit de Belle Époque.",
          img: "img/foto/pr_haussmann.jpg", credit: "Agence Rol, boulevard Haussmann (1914) — Public domain · Gallica (BnF)", needed: 5,
          spots: [
            { id: "magasin", x: 31, y: 62, label: "Het warenhuis Galeries Lafayette", fr: "le grand magasin", text: "Grote warenhuizen waren nieuw: alles onder één dak, met vaste prijzen. De rijke Parijzenaars gingen er winkelen — en kijken." },
            { id: "lampe", x: 50, y: 40, label: "Een straatlantaarn", fr: "le réverbère", text: "Parijs heette « la Ville Lumière »: de stad van het licht, met gas- en elektrische lampen op de boulevards." },
            { id: "drapeaux", x: 70, y: 33, label: "Vlaggen en versiering", fr: "les drapeaux", text: "De gebouwen zijn versierd voor het bezoek van de Engelse koning en koningin. Een paar maanden later begint de Eerste Wereldoorlog — het einde van de Belle Époque." },
            { id: "auto", x: 80, y: 76, label: "Automobielen", fr: "les automobiles", text: "Rond 1900 verschijnen de eerste auto's tussen de paardenkoetsen. Proust huurde zelf vaak een chauffeur." },
            { id: "chapeau", x: 33, y: 79, label: "Heren met een hoed", fr: "le chapeau", text: "Niemand ging zonder hoed de straat op: een hoge hoed voor de rijken, een pet voor de arbeiders. Kleding liet zien bij welke klasse je hoorde." },
            { id: "echafaudage", x: 67, y: 55, label: "Een steiger", fr: "l'échafaudage", text: "Parijs groeit en verandert voortdurend: oude straatjes maken plaats voor nieuwe gebouwen. Proust schrijft juist over wat verdwijnt." },
            { id: "employee", x: 67, y: 86, label: "Een jonge vrouw met een schort", fr: "l'employée", text: "Niet iedereen op de boulevard was rijk: verkoopsters, koeriers en dienstmeisjes werkten lange dagen voor weinig geld." }
          ] },
        { type: "perspective", title: "Keuzepad — Wie ben jij in Parijs, 1900?", intro: "De Belle Époque was niet voor iedereen « belle ». Kies een persoon en kijk door zijn of haar ogen.",
          options: [
            { id: "salon", label: "👒 Een jonge vrouw uit de burgerij", fr: "une jeune bourgeoise", desc: "Je gaat naar salons, de opera en de warenhuizen. Maar studeren of werken mag je bijna niet.",
              questions: [{ q: "Wat is voor jou het belangrijkst in het salon?", options: ["Gezien worden en de juiste mensen kennen", "Geld verdienen", "Hard werken"], answer: 0, explain: "In de salons draaide alles om status: wie ken je, wie nodigt jou uit? Proust laat zien hoe snobistisch dat kon zijn." }] },
            { id: "bonne", label: "🧹 Een dienstmeisje", fr: "la bonne", desc: "Je komt van het platteland, zoals Françoise uit de roman. Je werkt van 's ochtends vroeg tot 's avonds laat in een rijk huis.",
              questions: [{ q: "Waar woon jij, als dienstmeisje in een Parijs herenhuis?", options: ["In een klein kamertje onder het dak", "In het salon", "In een eigen huis"], answer: 0, explain: "Personeel sliep in de « chambres de bonne », kleine kamertjes op de bovenste verdieping." }] },
            { id: "metro", label: "⛏️ Een arbeider bij de metro", fr: "l'ouvrier du métro", desc: "Je graaft de tunnels voor de nieuwe metro, die in 1900 opengaat voor de Wereldtentoonstelling.",
              questions: [{ q: "Wat zie jij níet in de salons van de roman?", options: ["Het zware werk dat de moderne stad mogelijk maakt", "De mooie kleren", "De muziek"], answer: 0, explain: "Proust beschrijft vooral de wereld van de rijken; arbeiders komen in zijn roman weinig voor." }] }
          ] },
        { type: "match", title: "Woordenschat — Paris 1900", intro: "Koppel het Franse woord aan de Nederlandse vertaling.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "le salon", right: "de ontvangstkamer, het salon" }, { left: "le boulevard", right: "de brede laan" }, { left: "le grand magasin", right: "het warenhuis" }, { left: "la bourgeoisie", right: "de (rijke) burgerij" }, { left: "la bonne", right: "het dienstmeisje" }, { left: "le métro", right: "de metro" }] },
        { type: "quiz", title: "Quiz — De Belle Époque en de roman", intro: "Combineer wat je over Parijs rond 1900 hebt geleerd met de roman van Proust.",
          questions: [
            { q: "Wat betekent « la Belle Époque »?", options: ["De mooie tijd: ca. 1890–1914, vóór de Eerste Wereldoorlog", "De tijd van Lodewijk XIV", "De tijd na 1945"], answer: 0, explain: "Pas ná de oorlog gingen mensen terugkijken op die tijd als « mooi »." },
            { q: "Waarom past « À la recherche du temps perdu » zo goed bij die tijd?", options: ["Proust beschrijft een wereld die door de oorlog verdween", "Het boek gaat over de oorlog zelf", "Het is een reisgids voor Parijs"], answer: 0, explain: "Zijn roman bewaart een verloren tijd — net als de madeleine een verloren herinnering." },
            { q: "Hoe kijkt Proust naar het salon van Madame Verdurin?", options: ["Met humor en ironie: hij lacht om de snobs", "Met bewondering: het is zijn droom", "Hij noemt het niet"], answer: 0, explain: "« Le petit clan » met zijn eigen « Credo » is een grappige kritiek op groepsdruk." },
            { q: "Welke uitvinding gebruikte Proust om vanuit bed naar de opera te luisteren?", options: ["De théâtrophone (via de telefoonlijn)", "De radio", "De grammofoon in de opera"], answer: 0, explain: "Een abonnement op de théâtrophone: live geluid via de telefoon." }
          ] },
        { type: "reflect", title: "Jouw blik — Salons toen en nu", intro: "Koppel de cultuur van 1900 aan het boek en aan jezelf. Gebruik minstens één Frans woord uit dit hoofdstuk.",
          questions: ["Het « petit clan » heeft een eigen « Credo »: je moet hetzelfde denken om erbij te horen. Ken jij zo'n groep (online of op school)? Hoe werkt dat daar?", "Rijke Parijzenaars, dienstmeisjes en arbeiders leefden in dezelfde stad, maar in verschillende werelden. Wat zegt het dat Proust vooral over de rijken schrijft?", "Welk detail uit Parijs rond 1900 (een geluid, een geur, een plek) zou jij in een herinneringstekst gebruiken?"] }
      ]
    },
    {
      id: "pr3", num: 3, badge: "p3", emoji: "🧁", title: "La madeleine", subtitle: "Een smaak maakt een herinnering wakker",
      goal: "Lees het beroemdste fragment van de Franse literatuur en begrijp « la mémoire involontaire ».",
      steps: [
        { type: "narrative", title: "Une tasse de thé",
          jean: ["Op een winterdag, jaren later, ben ik moe en somber. Mijn moeder geeft me thee en een <strong>petite madeleine</strong>.",
                 "Ik doop het koekje in de thee, neem een slok… en plotseling voel ik iets heel bijzonders. Een herinnering komt terug, zonder dat ik erom vroeg: <strong>la mémoire involontaire</strong>."],
          readText: "<p class=\"read-label\">📜 <em>Du côté de chez Swann (1913)</em></p><blockquote class=\"read-quote\">« Un plaisir délicieux m'avait envahi, isolé, sans la notion de sa cause. »<br><br>« Et tout d'un coup le souvenir m'est apparu. »</blockquote><p class=\"read-label\">🔑 <em>un plaisir délicieux</em> = een heerlijk genot · <em>m'avait envahi</em> = had me overspoeld · <em>sans la notion de sa cause</em> = zonder te weten waardoor · <em>tout d'un coup</em> = plotseling</p>",
          check: [
            { v: "Wat voelt Marcel eerst?", options: ["Een heerlijk genot, zonder te weten waarom", "Pijn", "Honger"], correct: 0 },
            { v: "Wat gebeurt er « tout d'un coup »?", options: ["De herinnering verschijnt", "Hij valt in slaap", "Hij gaat weg"], correct: 0 }
          ] },
        {"type": "verhaal", "title": "Tijdreis — Een winterdag, jaren later", "intro": "Je bent bij Marcel thuis in Parijs, op een koude winterdag. Hij is volwassen nu, moe en somber. Kijk goed wat er gebeurt.", "start": "a", "nodes": {"a": {"place": "Parijs · een winterdag", "text": "Het sneeuwt. Marcel komt binnen, zijn jas vol sneeuwvlokken. Hij rilt.", "speaker": {"name": "Maman", "img": "img/personages/pr_maman.jpg"}, "fr": "Tu as froid, mon chéri. Veux-tu un peu de thé ?", "nl": "Je hebt het koud, lieverd. Wil je een beetje thee?", "woorden": [["avoir froid", "het koud hebben"], ["le thé", "de thee"]], "choices": [{"label": "« Non merci, je ne bois jamais de thé. »", "goto": "b"}, {"label": "« Oui, avec plaisir. »", "goto": "b2"}]}, "b": {"place": "Het salon", "speaker": {"name": "Maman", "img": "img/personages/pr_maman.jpg"}, "fr": "Juste un peu. Et je fais chercher des madeleines.", "nl": "Een klein beetje maar. En ik laat madeleines halen.", "text": "Marcel zucht, maar knikt. Hij drinkt normaal nooit thee — « contre mon habitude », schrijft hij later.", "choices": [{"label": "Verder ▶", "goto": "c"}]}, "b2": {"place": "Het salon", "speaker": {"name": "Maman", "img": "img/personages/pr_maman.jpg"}, "fr": "Bien ! Et je fais chercher des madeleines.", "nl": "Goed zo! En ik laat madeleines halen.", "choices": [{"label": "Verder ▶", "goto": "c"}]}, "c": {"place": "Het salon", "img": "img/foto/pr_madeleines.jpg", "cap": "Madeleines — « moulés dans la valve rainurée d'une coquille de Saint-Jacques ». — Beeld: Bernard Leprêtre · CC BY-SA 2.5 · Wikimedia Commons", "text": "De meid komt binnen met een bordje: kleine, mollige cakejes in de vorm van een schelp. Marcel breekt er een stukje af en laat het in zijn lepel thee zacht worden.", "woorden": [["la madeleine", "de madeleine"], ["la coquille", "de schelp"], ["la cuillère", "de lepel"]], "choices": [{"label": "👀 Kijk naar Marcel als hij proeft", "goto": "d"}]}, "d": {"place": "Het salon", "text": "Hij brengt de lepel naar zijn mond. Dan… verstijft hij. Zijn ogen worden groot. Hij zet het kopje heel voorzichtig neer.", "speaker": {"name": "Marcel", "img": "img/personages/auteur_proust.jpg", "emoji": "🎩"}, "fr": "Un plaisir délicieux… mais pourquoi ?", "nl": "Een heerlijk geluk… maar waarom?", "vraag": {"q": "Wat voelt Marcel precies?", "options": ["Een groot geluk, zonder te weten waar het vandaan komt", "Pijn in zijn tand", "Dat de thee te heet is"], "answer": 0, "explain": "« Un plaisir délicieux m'avait envahi, isolé, sans la notion de sa cause. »", "goto": "e"}}, "e": {"place": "Het salon", "text": "Hij neemt een tweede slok. Een derde. Het gevoel wordt zwakker. Hij sluit zijn ogen en denkt na, en denkt na…", "choices": [{"label": "🤫 Wacht met hem mee", "goto": "f"}]}, "f": {"place": "In Marcels herinnering · Combray, zondagochtend", "img": "img/foto/pr_leonie_huis.jpg", "cap": "Het huis van tante Léonie in Illiers-Combray. — Beeld: Tristram5 · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Marcel", "img": "img/personages/auteur_proust.jpg", "emoji": "🎩"}, "fr": "C'est ma tante Léonie ! Le dimanche matin, elle me donnait un morceau de madeleine…", "nl": "Het is tante Léonie! Op zondagochtend gaf ze me een stukje madeleine…", "text": "En ineens is alles terug: het huis, de straat, de kerk, de tuin, de mensen van het dorp — <em>« tout Combray […] est sorti […] de ma tasse de thé »</em>.", "end": true}}},
        { type: "sort", title: "Sorteeropdracht — Zintuig, gevoel of herinnering?", intro: "Sleep elke zin naar de juiste categorie. Zo zie je hoe het « madeleine-moment » werkt.", categories: ["Sensation (zintuig)", "Émotion (gevoel)", "Souvenir (herinnering)"],
          items: [{ text: "le goût du thé et de la madeleine", correct: "Sensation (zintuig)" }, { text: "l'odeur des aubépines", correct: "Sensation (zintuig)" }, { text: "un plaisir délicieux", correct: "Émotion (gevoel)" }, { text: "je suis triste", correct: "Émotion (gevoel)" }, { text: "les dimanches chez tante Léonie", correct: "Souvenir (herinnering)" }, { text: "tout Combray et ses jardins", correct: "Souvenir (herinnering)" }, { text: "le bruit de la cloche", correct: "Sensation (zintuig)" }] },
        { type: "quiz", title: "Leesopdracht — La madeleine", intro: "Lees het originele fragment in het Frans en beantwoord de vragen. Proust schrijft lange zinnen: gebruik de woordhulp en zoek bij elke vraag de zin die je antwoord bewijst.", readFable: "madeleine",
          summaryNl: "Op een winterdag komt Marcel koud thuis. Zijn moeder biedt hem thee aan, wat hij anders nooit drinkt, en laat een madeleine halen: een mollig cakeje in de vorm van een schelp. Moe en somber neemt hij een lepel thee met een stukje madeleine. Op het moment dat het zijn gehemelte raakt, schrikt hij op: een heerlijk genot overspoelt hem, zonder dat hij weet waardoor.",
          questions: [
            { q: "Waarom biedt zijn moeder hem thee aan?", options: ["Ze ziet dat hij het koud heeft", "Het is zijn verjaardag", "Hij heeft honger"], answer: 0, explain: "« ma mère, voyant que j'avais froid »." },
            { q: "Welke zin laat zien dat Marcel normaal geen thee drinkt?", options: ["« me proposa de me faire prendre, contre mon habitude, un peu de thé »", "« Elle envoya chercher un de ces gâteaux »", "« je tressaillis »"], answer: 0, explain: "« contre mon habitude » = tegen zijn gewoonte in." },
            { q: "Hoe voelt Marcel zich vóór hij de thee drinkt?", options: ["Moe en somber", "Blij en energiek", "Boos"], answer: 0, explain: "« accablé par la morne journée et la perspective d'un triste lendemain »." },
            { q: "Wat bedoelt Proust met « la mémoire involontaire »?", options: ["Een herinnering die vanzelf terugkomt door een zintuig", "Iets uit je hoofd leren", "Een herinnering vergeten"], answer: 0, explain: "Je roept de herinnering niet bewust op: een smaak of geur doet het voor je." }
          ],
          challenge: [{ q: "In Prousts eerste kladversies was het geen madeleine. Wat was het wel?", options: ["Een beschuitje / geroosterd brood", "Een appel", "Een croissant"], answer: 0, explain: "In de kladversies was het een beschuitje of geroosterd brood. De madeleine maakte het verhaal beroemd!" }] },
        { type: "escape", title: "Escaperoom — Le souvenir perdu",
          story: "Marcel heeft een herinnering kwijt. Hij weet alleen dat die verstopt zit in een kopje thee. <strong>Lees de notitie</strong> en beantwoord de aanwijzingen. Elke goede aanwijzing geeft één letter.",
          reading: "<strong>📓 Uit Marcels schrift:</strong><br><br>« Het was <em>winter</em>. Ik was moe en somber. <em>Maman</em> gaf me thee met een koekje in de vorm van een <em>schelp</em>: een madeleine. Bij de eerste slok voelde ik een groot <em>geluk</em>. Pas daarna kwam de herinnering: de zondagochtenden bij <em>tante Léonie</em> in Combray. »",
          clues: [
            { ico: "❄️", label: "Aanwijzing 1 — Het seizoen", symbol: "T", question: "In welk seizoen gebeurt het?", options: ["Zomer", "Winter", "Lente"], answer: 1, explain: "C'est l'hiver. Letter: T." },
            { ico: "👩", label: "Aanwijzing 2 — Wie geeft de thee?", symbol: "E", question: "Wie geeft Marcel de thee?", options: ["Tante Léonie", "Maman", "Swann"], answer: 1, explain: "Maman. Letter: E." },
            { ico: "🐚", label: "Aanwijzing 3 — De vorm", symbol: "M", question: "Op welke vorm lijkt een madeleine?", options: ["Een ster", "Een schelp", "Een hart"], answer: 1, explain: "Une coquille Saint-Jacques. Letter: M." },
            { ico: "😊", label: "Aanwijzing 4 — Het gevoel", symbol: "P", question: "Wat voelt hij bij de eerste slok?", options: ["Groot geluk", "Pijn", "Honger"], answer: 0, explain: "Un plaisir délicieux. Letter: P." },
            { ico: "👵", label: "Aanwijzing 5 — De herinnering", symbol: "S", question: "Aan wie denkt hij daarna?", options: ["Aan tante Léonie in Combray", "Aan zijn leraar", "Aan Parijs"], answer: 0, explain: "Tante Léonie, op zondagochtend. Letter: S." }
          ],
          code: "TEMPS", codeHint: "5 letters — het Franse woord voor « tijd », zoals in « le ... perdu ».", success: "Het kopje begint te stralen: de verloren tijd is teruggevonden! Je bent nu Speurder naar de madeleine." },
        { type: "reflect", title: "Reflectie — Het onvrijwillige geheugen", intro: "Denk na en schrijf je antwoorden op.",
          questions: ["Welke geur, smaak of welk geluid brengt jou meteen terug naar vroeger?", "Welke leesstrategie hielp jou het meest bij de lange zinnen van Proust: sleutelfragmenten, zelf vragen bedenken of een schema? Waarom?", "Bij welke andere tekst (ook bij een ander vak of een andere taal) zou je die strategie weer gebruiken?"] }
      ]
    },
    {
      id: "pr3b", num: "3b", badge: "p3b", emoji: "🔍", title: "Lire comme un écrivain", subtitle: "De schrijfgeheimen van Proust ontdekken",
      goal: "Analyseer hoe Proust schrijft: zintuigen, vergelijkingen met « comme » en een gevoel dat moeilijk te vangen is. Die technieken gebruik jij straks zelf.",
      steps: [
        { type: "narrative", title: "Les secrets de Marcel",
          jean: ["Je hebt de madeleine gelezen. Nu kijken we <strong>als schrijver</strong>: hóé maak ik een herinnering voelbaar?",
                 "Ik gebruik drie gereedschappen: ① een <strong>zintuig</strong> (geur, smaak, geluid), ② een <strong>vergelijking</strong> met « comme », ③ een <strong>gevoel</strong> dat ik eerst zelf niet begrijp. Kijk hoe ze in mijn échte zin samenwerken:"],
          readText: "<p class=\"read-label\">📜 <em>Du côté de chez Swann (1913), het madeleine-fragment</em></p><blockquote class=\"read-quote\">« Ce goût, c'était celui du petit morceau de madeleine que le dimanche matin à Combray […] ma tante Léonie m'offrait après l'avoir trempé dans son infusion de thé ou de tilleul. »</blockquote><p class=\"read-label\">🔍 <strong>Ontleed de zin:</strong> ① zintuig = <em>ce goût</em> · ② de tijd = <em>le dimanche matin</em> · ③ de plek = <em>à Combray</em> · ④ de persoon = <em>ma tante Léonie</em> · ⑤ een detail = <em>trempé dans son infusion</em>. Eén smaak brengt plek, tijd én persoon terug!</p>",
          check: [
            { v: "Met welk zintuig begint de zin?", options: ["De smaak (ce goût)", "Het gehoor", "Het zicht"], correct: 0 },
            { v: "Wat brengt de smaak allemaal terug?", options: ["Een tijd, een plek en een persoon", "Alleen een kleur", "Niets"], correct: 0 }
          ] },
        { type: "quiz", title: "Analyse — Les aubépines", intro: "Lees de oefentekst « Les aubépines » (vereenvoudigd uit Combray). Zoek de gereedschappen van Proust.", readFable: "oef_aubepines",
          summaryNl: "Op het pad naar Swann ruikt de jongen bloeiende meidoorns. De geur doet hem denken aan de kerk in mei. Hoe langer hij kijkt, hoe minder hij zijn blije gevoel begrijpt. Dan ziet hij achter de haag Gilberte.",
          questions: [
            { q: "Welk zintuig speelt de hoofdrol?", options: ["Geur (le parfum)", "Smaak", "Gehoor"], answer: 0, explain: "« Leur parfum est doux et lourd »." },
            { q: "Welke vergelijking gebruikt Proust?", options: ["« comme dans l'église au mois de mai »", "« comme un château de cartes »", "« comme des moutons »"], answer: 0, explain: "De geur van buiten wordt vergeleken met de kerk: twee herinneringen komen samen." },
            { q: "Wat is het ‘moeilijke gevoel’ in deze tekst?", options: ["Hoe meer hij kijkt, hoe minder hij zijn vreugde begrijpt", "Hij is boos op zijn opa", "Hij is bang voor de bloemen"], answer: 0, explain: "« plus il regarde, moins il comprend » — typisch Proust." }
          ] },
        { type: "quiz", title: "Analyse — Les clochers de Martinville", intro: "Lees de oefentekst « Les clochers de Martinville ». Hier wordt de jongen zélf schrijver!", readFable: "oef_clochers",
          summaryNl: "In het rijtuig van dokter Percepied ziet de jongen drie kerktorens die door de bochten lijken te bewegen. Hij voelt dat er iets verborgen zit, leent potlood en papier en schrijft een kort stuk. Hij is zo blij dat hij zingt als een kip die een ei heeft gelegd.",
          questions: [
            { q: "Wat zet de jongen aan het schrijven?", options: ["Iets wat hij ziet en dat hem raakt (de bewegende torens)", "Een opdracht van school", "Een brief van Gilberte"], answer: 0, explain: "Goed schrijven begint bij goed kijken." },
            { q: "Welke grappige vergelijking staat aan het eind?", options: ["« comme une poule qui vient de pondre un œuf »", "« comme un roi »", "« comme la pluie »"], answer: 0, explain: "Proust lacht om zichzelf: schrijven voelt als een ei leggen!" },
            { q: "Wat leer jij hiervan voor je eigen tekst?", options: ["Schrijf meteen op wat je voelt bij iets concreets", "Wacht tot je thuis bent en vergeet het detail", "Schrijf alleen over grote gebeurtenissen"], answer: 0, explain: "De jongen schrijft in het rijtuig, terwijl het gevoel nog vers is." }
          ] },
        { type: "sort", title: "Sorteeropdracht — De gereedschappen van Proust", intro: "Sleep elke zin naar het juiste gereedschap.", categories: ["Zintuig", "Vergelijking (comme)", "Gevoel"],
          items: [
            { text: "Leur parfum est doux et lourd", correct: "Zintuig" },
            { text: "Ce goût, c'était celui du petit morceau de madeleine", correct: "Zintuig" },
            { text: "comme une poule qui vient de pondre un œuf", correct: "Vergelijking (comme)" },
            { text: "comme des moutons autour de la bergère", correct: "Vergelijking (comme)" },
            { text: "il est si heureux qu'il se met à chanter", correct: "Gevoel" },
            { text: "elles lui donnent tant de joie", correct: "Gevoel" }
          ] },
        { type: "match", title: "Woordenschat — Les mots du souvenir", intro: "Koppel de woorden die je nodig hebt voor je eigen herinnering.", leftLabel: "Français", rightLabel: "Nederlands",
          pairs: [{ left: "je me souviens", right: "ik herinner me" }, { left: "l'odeur", right: "de geur" }, { left: "le goût", right: "de smaak" }, { left: "comme", right: "zoals, als" }, { left: "autrefois", right: "vroeger" }, { left: "tout à coup", right: "plotseling" }] },
        { type: "reflect", title: "Reflectie — Jouw gereedschapskist", intro: "Je hebt geleerd lezen als een schrijver. Bereid je eigen tekst voor.",
          questions: ["Welk zintuig gebruik jij voor je eigen « madeleine »? Schrijf het Franse woord op (l'odeur de…, le goût de…, le bruit de…).", "Bedenk een vergelijking met « comme » voor je herinnering (bijv. « la maison sentait comme… »).", "Welk gereedschap van Proust vond je het mooist, en waarom?"] }
      ]
    },
    {
      id: "pr4", num: 4, badge: "p4", emoji: "✒️", title: "Ma madeleine à moi", subtitle: "Jouw eigen herinnering",
      goal: "Schrijf in het atelier je eigen « madeleine-moment »: een zintuig dat een herinnering wakker maakt.",
      steps: [
        { type: "narrative", title: "Et toi ?",
          jean: ["Iedereen heeft een « madeleine ». Misschien de geur van zonnebrandcrème, het geluid van een bepaald liedje, de smaak van oma's soep…",
                 "Kijk hoe ik het deed: eerst de <strong>smaak</strong>, dan het <strong>gevoel</strong>, en pas daarna de <strong>herinnering</strong>. Daarna ben jij aan de beurt in het atelier."],
          readText: "<p class=\"read-label\">📜 <em>Du côté de chez Swann (1913)</em></p><blockquote class=\"read-quote\">« Ce goût, c'était celui du petit morceau de madeleine que le dimanche matin à Combray […] ma tante Léonie m'offrait après l'avoir trempé dans son infusion de thé ou de tilleul. »</blockquote><p class=\"read-label\">🔑 <em>ce goût</em> = deze smaak · <em>le dimanche matin</em> = op zondagochtend · <em>trempé</em> = gedoopt · <em>le tilleul</em> = de lindebloesemthee</p>",
          check: [{ v: "Wie gaf Marcel vroeger een madeleine?", options: ["Tante Léonie", "Françoise", "Swann"], correct: 0 }] },
        {"type": "verhaal", "title": "Tijdreis — Op zoek naar jouw madeleine", "intro": "De grootmoeder van Marcel neemt jou mee door het huis in Combray. Zij weet hoe je herinneringen vindt. Daarna schrijf jij de jouwe.", "start": "a", "nodes": {"a": {"place": "Combray · de tuin, na de regen", "img": "img/foto/pr_pre_catelan.jpg", "cap": "« La barrière blanche » — het witte hek van het Pré-Catelan, het « park van Swann » in Illiers-Combray. — Beeld: Le Passant · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Grand-mère", "img": "img/personages/pr_grandmere.jpg"}, "fr": "Respire ! Tu sens l'odeur de la pluie sur la terre ?", "nl": "Adem in! Ruik je de regen op de aarde?", "text": "Grand-mère loopt altijd in de regen door de tuin, ook als de rest van de familie het raar vindt.", "woorden": [["respirer", "ademen"], ["la pluie", "de regen"], ["la terre", "de aarde"]], "choices": [{"label": "« Oui ! Ça sent comme… »", "goto": "b"}, {"label": "« Non, je ne sens rien. »", "goto": "b2"}]}, "b2": {"place": "De tuin", "speaker": {"name": "Grand-mère", "img": "img/personages/pr_grandmere.jpg"}, "fr": "Ferme les yeux. Encore une fois.", "nl": "Doe je ogen dicht. Nog een keer.", "choices": [{"label": "Ogen dicht… ▶", "goto": "b"}]}, "b": {"place": "De tuin", "speaker": {"name": "Grand-mère", "img": "img/personages/pr_grandmere.jpg"}, "fr": "Une odeur, un goût, une musique… ça ouvre une porte vers le passé.", "nl": "Een geur, een smaak, een liedje… dat opent een deur naar het verleden.", "vraag": {"q": "Volgens grand-mère kan een herinnering terugkomen door…", "options": ["een zintuig: geur, smaak of geluid", "hard nadenken", "een foto op je telefoon"], "answer": 0, "explain": "Precies: dat is la mémoire involontaire.", "goto": "c"}}, "c": {"place": "Combray · de oever van de Loir", "img": "img/foto/pr_loir.jpg", "cap": "De Loir bij Illiers — Prousts rivier « la Vivonne ». — Beeld: Benjamin Smith · CC BY-SA 4.0 · Wikimedia Commons", "speaker": {"name": "Grand-mère", "img": "img/personages/pr_grandmere.jpg"}, "fr": "Et toi ? Quel est ton souvenir ? Une odeur de crème solaire ? La soupe de ta grand-mère ?", "nl": "En jij? Wat is jouw herinnering? Een geur van zonnebrandcrème? De soep van je oma?", "choices": [{"label": "👃 Een geur", "goto": "d"}, {"label": "👅 Een smaak", "goto": "d"}, {"label": "🎵 Een liedje", "goto": "d"}]}, "d": {"place": "Combray", "speaker": {"name": "Grand-mère", "img": "img/personages/pr_grandmere.jpg"}, "fr": "Très bien. Écris-le en français : d'abord la sensation, puis l'émotion, puis le souvenir.", "nl": "Heel goed. Schrijf het in het Frans: eerst het zintuig, dan het gevoel, dan de herinnering.", "text": "Ze geeft je een schrift. Op de eerste bladzijde staat: <em>Mon souvenir</em>.", "end": true}}},
        { type: "narrative", title: "Voorbeeld — zo ziet een sterk madeleine-moment eruit",
          jean: ["Eerst de hele taak: zo kan een « madeleine-moment » eruitzien. Lees het voorbeeld en kijk waarom het werkt.", "Jouw herinnering is anders — kies iets wat jij écht hebt meegemaakt."],
          readText: "<p class=\"read-label\">📓 <em>Voorbeeld-eindproduct (geschreven voor deze les)</em></p><blockquote class=\"read-quote\"><strong>Ma madeleine à moi : l'odeur des crêpes</strong><br>Hier, je suis entré dans la cuisine. Ma mère faisait des crêpes. Tout à coup, j'ai senti l'odeur du beurre chaud… et je n'étais plus dans la cuisine ! J'avais huit ans, j'étais chez ma grand-mère, à la campagne. Il pleuvait. Ma grand-mère chantait une vieille chanson, et mon frère et moi, nous mangions des crêpes au sucre près de la fenêtre. La maison était chaude comme un nid. Je me sentais heureux et en sécurité.<br>J'avais oublié ce souvenir, mais une simple odeur l'a réveillé. Comme Marcel avec sa madeleine !</blockquote><p class=\"read-label\">✅ <strong>Waarom is dit goed?</strong><br>① Het begint bij een zintuig (<em>l'odeur du beurre chaud</em>) · ② <em>tout à coup</em>: de sprong naar vroeger · ③ plek en mensen (<em>chez ma grand-mère</em>) · ④ een vergelijking met « comme » (<em>chaude comme un nid</em>) · ⑤ een gevoel (<em>heureux et en sécurité</em>) · ⑥ passé composé voor het moment nu (<em>j'ai senti</em>), imparfait voor de herinnering (<em>il pleuvait</em>) · ⑦ een slot dat terugverwijst naar Proust.</p>",
          check: [
            { v: "Welk zintuig maakt de herinnering wakker?", options: ["De geur van warme boter", "Het geluid van regen", "De kleur van de keuken"], correct: 0 },
            { v: "Waarom staat « il pleuvait » in het imparfait?", options: ["Het beschrijft de achtergrond van de herinnering", "Het is een fout", "Het gebeurt morgen"], correct: 0 }
          ] },
        { type: "atelierstap", title: "Mon souvenir — schrijf je madeleine-moment in het atelier",
          intro: "Open het atelier, kies je woorden en schrijf je herinnering in het Frans (minimaal 40 woorden). Kom daarna hier terug en lever je tekst in.", knop: "Inleveren in mijn portfolio ✒️" },
        { type: "commission", title: "Le comité de lecture — ontdek hoe jouw herinnering wordt gelezen" },
        { type: "peertip", title: "Tip voor een klasgenoot", intro: "Je hebt je eigen madeleine-moment geschreven. Geef één tip aan een klasgenoot.", prompt: "Mijn tip om een herinnering op te schrijven:", placeholder: "Bijv: Kies eerst een geur die je echt kent, dan komt de herinnering vanzelf…" }
      ]
    },
    {
      id: "pr5", num: 5, badge: "p5", emoji: "⏳", title: "Le temps retrouvé", subtitle: "De tijd teruggevonden",
      goal: "Presenteer je herinnering en kijk terug op je ontdekkingstocht.",
      steps: [
        { type: "narrative", title: "Tout Combray sort de ma tasse",
          jean: ["Aan het eind van het madeleine-fragment komt álles terug: de huizen, de tuinen, de mensen, de kerk…", "Dat noemde ik de tijd terugvinden. Nu jij jouw herinnering hebt opgeschreven, heb jij ook een stukje « temps perdu » teruggevonden!"],
          readText: "<blockquote class=\"read-quote\">« […] et tout Combray et ses environs, tout cela qui prend forme et solidité, est sorti, ville et jardins, de ma tasse de thé. »</blockquote><p class=\"read-label\">🔑 <em>les environs</em> = de omgeving · <em>prend forme</em> = krijgt vorm · <em>est sorti de</em> = is gekomen uit</p>" },
        {"type": "verhaal", "title": "Tijdreis — De wandeling langs de meidoorns", "intro": "Het is mei in Combray. Je gaat met de familie wandelen, « du côté de chez Swann ». Onderweg gebeurt er iets dat Marcel nooit meer vergeet.", "start": "a", "nodes": {"a": {"place": "Combray · het tuinhek, mei", "speaker": {"name": "Papa", "img": "img/personages/pr_papa.jpg"}, "fr": "Par où allons-nous ? Du côté de chez Swann, ou du côté de Guermantes ?", "nl": "Welke kant gaan we op? Langs Swann, of naar Guermantes?", "choices": [{"label": "🌸 Du côté de chez Swann (kort)", "goto": "b"}, {"label": "🏰 Du côté de Guermantes (lang)", "goto": "a2"}], "img": "img/foto/pr_pre_catelan2.jpg", "cap": "Het Pré-Catelan in Illiers, de tuin die Proust gebruikte voor het park van Swann. — Beeld: Claurin · CC BY-SA 4.0 · Wikimedia Commons"}, "a2": {"place": "Combray", "speaker": {"name": "Papa", "img": "img/personages/pr_papa.jpg"}, "fr": "Guermantes ? C'est trop loin, il va pleuvoir. Allons chez Swann !", "nl": "Guermantes? Te ver, het gaat regenen. We gaan langs Swann!", "choices": [{"label": "Oké ▶", "goto": "b"}]}, "b": {"place": "Het pad langs het park van Swann", "img": "img/foto/pr_aubepines.jpg", "cap": "Bloeiende meidoorn (aubépine). — Beeld: Ввласенко · CC BY-SA 3.0 · Wikimedia Commons", "text": "Het pad <em>« bourdonnant de l'odeur des aubépines »</em> — het zoemt van de bijen en het ruikt naar amandel. De heg is één witte en roze muur van bloesem.", "woorden": [["l'aubépine", "de meidoorn"], ["l'odeur", "de geur"], ["la haie", "de heg"]], "choices": [{"label": "👃 Ruik aan de bloemen", "goto": "c"}, {"label": "👀 Kijk door de heg", "goto": "d"}]}, "c": {"place": "Bij de meidoornheg", "text": "Je ruikt een zoete, ietwat bittere geur — <em>« une odeur amère et douce d'amandes »</em>. Marcel staat er al minuten stil bij, alsof hij in een kerk is.", "choices": [{"label": "👀 Kijk door de heg", "goto": "d"}]}, "d": {"place": "Achter de heg", "speaker": {"name": "Gilberte", "img": "img/personages/pr_gilberte.jpg"}, "fr": "…", "nl": "", "text": "Achter de heg staat een meisje met rossig haar en een strohoed. Ze kijkt Marcel heel lang aan. Dan roept een stem: « Gilberte ! » en ze rent weg.", "choices": [{"label": "Verder ▶", "goto": "e"}]}, "e": {"place": "Op de terugweg", "speaker": {"name": "De kleine Marcel", "img": "img/personages/pr_kleinemarcel.jpg"}, "fr": "Gilberte… Je ne l'oublierai jamais.", "nl": "Gilberte… Ik zal haar nooit vergeten.", "vraag": {"q": "Wat maakt dit moment voor Marcel zo onvergetelijk?", "options": ["De geur van de meidoorns en de blik van Gilberte", "Dat het ging regenen", "Dat hij een kasteel zag"], "answer": 0, "explain": "Een geur en een gevoel — weer zo'n herinnering die altijd blijft.", "goto": "f"}}, "f": {"place": "Combray, nu", "img": "img/foto/pr_illiers_kerk.jpg", "cap": "Illiers-Combray vandaag. — Beeld: Oxxo · CC BY-SA 3.0 · Wikimedia Commons", "text": "Meer dan honderd jaar later bestaat het dorp nog steeds. Sinds 1971 heet het officieel <strong>Illiers-Combray</strong> — een van de weinige plaatsen ter wereld die naar een plek uit een roman zijn vernoemd. Jij hebt het gezien zoals Marcel het zag.", "end": true}}},
        { type: "product", title: "Publicatie — Kies & upload je eindproduct",
          uitleg: "Kies in welke vorm je je madeleine-moment presenteert en upload je eindproduct (of een foto/screenshot ervan).",
          opties: [{ id: "tekst", emoji: "📝", name: "Geschreven herinnering" }, { id: "collage", emoji: "🖼️", name: "Fotocollage met Franse tekst" }, { id: "podcast", emoji: "🎙️", name: "Voorgelezen (podcast)" }, { id: "video", emoji: "🎬", name: "Video" }] },
        { type: "reflect", title: "Reflectie — Wat heb je gevonden?", intro: "Denk na en schrijf je antwoorden op.",
          questions: ["Wat heb jij ontdekt over hoe herinneringen werken?", "Hoe lees jij nu een moeilijke Franse tekst anders dan aan het begin? Welke strategie neem je mee?"] },
        { type: "certificate", title: "Je eindcertificaat" }
      ]
    }
  ],
  texts: [
    {
      id: "longtemps", img: "img/foto/pr_kamer.jpg", imgCredit: "De slaapkamer van Proust (Musée Carnavalet) — Adoc · CC BY-SA 4.0", level: "A2", emoji: "🕯️", titleFr: "Longtemps…", titleNl: "Lange tijd…", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "Dit zijn de allereerste zinnen van een boek van ruim 3000 bladzijden. Een man vertelt over hoe hij vroeger in slaap viel.", v: "Waarom zou iemand een enorm boek beginnen met… slapengaan?" },
      lines: [
        { fr: "Longtemps, je me suis couché de bonne heure.", w: [["longtemps", "lange tijd"], ["je me suis couché", "ging ik naar bed"], ["de bonne heure", "vroeg"]] },
        { fr: "Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire : « Je m'endors. »", w: [["parfois", "soms"], ["à peine … éteinte", "nauwelijks uit"], ["la bougie", "de kaars"], ["se fermaient", "gingen dicht"], ["je m'endors", "ik val in slaap"]] },
        { fr: "Et, une demi-heure après, la pensée qu'il était temps de chercher le sommeil m'éveillait […].", w: [["une demi-heure après", "een half uur later"], ["la pensée", "de gedachte"], ["le sommeil", "de slaap"], ["m'éveillait", "maakte me wakker"]] }
      ],
      linesSimple: [
        { fr: "Pendant longtemps, je vais au lit tôt.", w: [["tôt", "vroeg"]] },
        { fr: "J'éteins la bougie.", w: [["éteindre", "uitdoen"], ["la bougie", "de kaars"]] },
        { fr: "Mes yeux se ferment très vite.", w: [["les yeux", "de ogen"]] },
        { fr: "Une demi-heure après, je me réveille.", w: [["je me réveille", "ik word wakker"]] },
        { fr: "Je pense : « Il faut dormir ! »", w: [["dormir", "slapen"]] }
      ],
      moral: { fr: "Le roman commence dans le noir, entre le sommeil et le réveil : là où les souvenirs se mélangent.", nl: "De roman begint in het donker, tussen slapen en waken: daar waar herinneringen door elkaar lopen." },
      vocab: [["longtemps", "lange tijd"], ["de bonne heure", "vroeg"], ["la bougie", "de kaars"], ["s'endormir", "in slaap vallen"], ["le sommeil", "de slaap"], ["éveiller", "wakker maken"]],
      quiz: [
        { q: "Wat betekent « Longtemps, je me suis couché de bonne heure »?", options: ["Lange tijd ging ik vroeg naar bed", "Ik sliep altijd lang uit", "Ik ging nooit naar bed"], answer: 0, explain: "longtemps = lange tijd, de bonne heure = vroeg." },
        { q: "Wat gebeurt er een half uur later?", options: ["De gedachte dat hij moet slapen maakt hem wakker", "Hij staat op om te eten", "Zijn moeder komt binnen"], answer: 0, explain: "Grappig en vreemd: juist de gedachte aan slapen maakt hem wakker." },
        { q: "Welke zin laat zien dat hij heel snel in slaap valt?", options: ["« mes yeux se fermaient si vite que je n'avais pas le temps de me dire : « Je m'endors. » »", "« Longtemps, je me suis couché de bonne heure. »", "« la pensée qu'il était temps de chercher le sommeil m'éveillait »"], answer: 0, explain: "Zo snel, dat hij niet eens kan denken: « ik val in slaap »." }
      ],
      challenge: [{ q: "Waarom is de eerste zin zo beroemd?", options: ["Hij is heel eenvoudig, terwijl de rest van het boek heel lang en ingewikkeld is", "Omdat hij grappig is", "Omdat hij in het Engels is"], answer: 0, explain: "Een kort, rustig begin van een enorm boek — iedere Franse lezer kent het." }]
    },
    {
      id: "baiser", img: "img/foto/pr_leonie_huis.jpg", imgCredit: "Het huis van tante Léonie, Illiers-Combray — Tristram5 · CC BY-SA 4.0", level: "A2", emoji: "😘", titleFr: "Le baiser du soir", titleNl: "De nachtzoen", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "Het is avond in Combray. De kleine Marcel moet naar bed, alleen, boven in zijn kamer. Beneden zitten zijn ouders.", v: "Waar zou Marcel naar uitkijken, of juist bang voor zijn?" },
      lines: [
        { fr: "Ma seule consolation, quand je montais me coucher, était que maman viendrait m'embrasser quand je serais dans mon lit.", w: [["ma seule consolation", "mijn enige troost"], ["je montais", "ik ging naar boven"], ["viendrait m'embrasser", "me een kus zou komen geven"], ["le lit", "het bed"]] },
        { fr: "Mais ce bonsoir durait si peu de temps, elle redescendait si vite,", w: [["ce bonsoir", "dit welterusten"], ["durait si peu de temps", "duurde zo kort"], ["elle redescendait", "ze ging weer naar beneden"]] },
        { fr: "que le moment où je l'entendais monter, puis où passait dans le couloir à double porte le bruit léger de sa robe de jardin […],", w: [["je l'entendais monter", "ik hoorde haar naar boven komen"], ["le couloir", "de gang"], ["le bruit léger", "het zachte geluid"], ["la robe", "de jurk"]] },
        { fr: "était pour moi un moment douloureux.", w: [["douloureux", "pijnlijk"]] }
      ],
      linesSimple: [
        { fr: "Le soir, je vais au lit.", w: [["le soir", "'s avonds"]] },
        { fr: "J'attends maman. Elle vient me donner un bisou.", w: [["j'attends", "ik wacht op"], ["un bisou", "een kusje"]] },
        { fr: "C'est ma seule consolation.", w: [["la consolation", "de troost"]] },
        { fr: "Mais elle repart très vite.", w: [["elle repart", "ze gaat weer weg"]] },
        { fr: "Quand je l'entends monter, je suis déjà triste.", w: [["monter", "naar boven komen"], ["triste", "verdrietig"]] }
      ],
      moral: { fr: "Pour le petit Marcel, le baiser du soir est si important qu'il fait déjà mal avant même de commencer.", nl: "Voor de kleine Marcel is de nachtzoen zo belangrijk dat hij al pijn doet voordat hij begint." },
      vocab: [["la consolation", "de troost"], ["embrasser", "een kus geven"], ["le bonsoir", "het welterusten"], ["le couloir", "de gang"], ["douloureux", "pijnlijk"], ["monter / descendre", "naar boven / beneden gaan"]],
      quiz: [
        { q: "Wat is Marcels enige troost?", options: ["Dat mama hem een kus komt geven", "Een boek lezen", "Zijn knuffel"], answer: 0, explain: "« Ma seule consolation […] était que maman viendrait m'embrasser »." },
        { q: "Waarom is het moment toch pijnlijk?", options: ["Het welterusten duurt zo kort", "Mama is boos", "Hij is ziek"], answer: 0, explain: "« ce bonsoir durait si peu de temps, elle redescendait si vite »." },
        { q: "Wat hoort Marcel in de gang?", options: ["Het zachte geluid van mama's jurk", "Muziek", "De hond"], answer: 0, explain: "« le bruit léger de sa robe de jardin »." }
      ],
      challenge: [{ q: "Waarom is het geluid van de jurk al « douloureux » (pijnlijk)?", options: ["Omdat het betekent dat het korte moment bijna voorbij is", "Omdat de jurk lelijk is", "Omdat het hard is"], answer: 0, explain: "Het geluid kondigt de kus aan — én dus ook het afscheid." }]
    },
    {
      id: "lanterne", img: "img/foto/pr_lanterne_kamer.jpg", imgCredit: "Kamer in het huis van tante Léonie — Eric Houdas · CC BY-SA 4.0", level: "B1", emoji: "🏮", titleFr: "La lanterne magique", titleNl: "De toverlantaarn", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "Omdat Marcel 's avonds zo verdrietig is, verzint zijn familie iets om hem af te leiden: een apparaatje dat gekleurde beelden op de muur van zijn kamer werpt.", v: "Denk je dat het werkt? Wordt Marcel er vrolijker van?" },
      lines: [
        { fr: "À Combray, tous les jours dès la fin de l'après-midi, longtemps avant le moment où il faudrait me mettre au lit […],", w: [["dès la fin de l'après-midi", "al vanaf het eind van de middag"], ["il faudrait", "het nodig zou zijn"], ["me mettre au lit", "me in bed leggen"]] },
        { fr: "ma chambre à coucher redevenait le point fixe et douloureux de mes préoccupations.", w: [["la chambre à coucher", "de slaapkamer"], ["redevenait", "werd weer"], ["les préoccupations", "de zorgen"]] },
        { fr: "On avait bien inventé, pour me distraire les soirs où on me trouvait l'air trop malheureux, de me donner une lanterne magique,", w: [["inventer", "bedenken"], ["me distraire", "me afleiden"], ["l'air trop malheureux", "er te ongelukkig uitzien"], ["la lanterne magique", "de toverlantaarn"]] },
        { fr: "dont, en attendant l'heure du dîner, on coiffait ma lampe […].", w: [["en attendant", "in afwachting van"], ["le dîner", "het avondeten"], ["coiffer", "(iets) op iets zetten"], ["la lampe", "de lamp"]] }
      ],
      linesSimple: [
        { fr: "À Combray, chaque après-midi, je pense déjà à ma chambre.", w: [["chaque", "elke"]] },
        { fr: "Le soir, je dois aller au lit. Ça me rend triste.", w: [["je dois", "ik moet"]] },
        { fr: "Ma famille me donne une lanterne magique.", w: [["la lanterne magique", "de toverlantaarn"]] },
        { fr: "On la met sur ma lampe, avant le dîner.", w: [["la lampe", "de lamp"]] },
        { fr: "Des images en couleur apparaissent sur le mur.", w: [["apparaissent", "verschijnen"], ["le mur", "de muur"]] }
      ],
      moral: { fr: "Même un beau jouet ne peut pas remplacer ce dont un enfant a vraiment besoin : la présence de sa mère.", nl: "Zelfs mooi speelgoed kan niet vervangen wat een kind echt nodig heeft: de aanwezigheid van zijn moeder." },
      vocab: [["la chambre à coucher", "de slaapkamer"], ["distraire", "afleiden"], ["malheureux", "ongelukkig"], ["la lanterne magique", "de toverlantaarn"], ["le dîner", "het avondeten"], ["la lampe", "de lamp"]],
      quiz: [
        { q: "Wanneer begint Marcel al aan zijn slaapkamer te denken?", options: ["Al aan het eind van de middag", "Pas om middernacht", "'s Ochtends"], answer: 0, explain: "« dès la fin de l'après-midi, longtemps avant le moment où il faudrait me mettre au lit »." },
        { q: "Waarom krijgt hij een toverlantaarn?", options: ["Om hem af te leiden als hij er ongelukkig uitziet", "Voor zijn verjaardag", "Omdat het donker is"], answer: 0, explain: "« pour me distraire les soirs où on me trouvait l'air trop malheureux »." },
        { q: "Welk woord laat zien hoe Marcel zich voelt bij zijn slaapkamer?", options: ["« douloureux »", "« magique »", "« dîner »"], answer: 0, explain: "De kamer is « le point fixe et douloureux » van zijn zorgen." }
      ],
      challenge: [{ q: "Wat betekent « on coiffait ma lampe »?", options: ["Men zette (de lantaarn) op mijn lamp", "Men kamde mijn haar", "Men deed de lamp uit"], answer: 0, explain: "coiffer = (letterlijk) een hoofddeksel opzetten — de lantaarn werd als een hoed op de lamp gezet." }]
    },
    {
      id: "madeleine", img: "img/foto/pr_madeleines.jpg", imgCredit: "Madeleines de Commercy — Bernard Leprêtre · CC BY-SA 2.5", level: "B1", emoji: "🧁", titleFr: "La petite madeleine", titleNl: "De kleine madeleine", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "Marcel is volwassen. Het is een koude winterdag en hij voelt zich moe en somber. Zijn moeder biedt hem thee aan — en een klein koekje in de vorm van een schelp.", v: "Wat denk je dat er gebeurt als Marcel het koekje in de thee proeft?" },
      lines: [
        { fr: "Il y avait déjà bien des années que, de Combray, tout ce qui n'était pas le théâtre et le drame de mon coucher, n'existait plus pour moi,", w: [["bien des années", "heel wat jaren"], ["le drame de mon coucher", "het drama van mijn slapengaan"], ["n'existait plus", "bestond niet meer"]] },
        { fr: "quand un jour d'hiver, comme je rentrais à la maison, ma mère, voyant que j'avais froid, me proposa de me faire prendre, contre mon habitude, un peu de thé.", w: [["un jour d'hiver", "op een winterdag"], ["je rentrais", "ik kwam thuis"], ["voyant que", "toen ze zag dat"], ["contre mon habitude", "tegen mijn gewoonte in"]] },
        { fr: "Elle envoya chercher un de ces gâteaux courts et dodus appelés Petites Madeleines qui semblent avoir été moulés dans la valve rainurée d'une coquille de Saint-Jacques.", w: [["envoya chercher", "liet halen"], ["court et dodu", "kort en mollig"], ["moulés", "gegoten (in een vorm)"], ["la coquille de Saint-Jacques", "de sint-jakobsschelp"]] },
        { fr: "Et bientôt, machinalement, accablé par la morne journée et la perspective d'un triste lendemain, je portai à mes lèvres une cuillerée du thé où j'avais laissé s'amollir un morceau de madeleine.", w: [["machinalement", "zonder nadenken"], ["accablé", "terneergeslagen"], ["morne", "somber"], ["le lendemain", "de volgende dag"], ["une cuillerée", "een lepel(vol)"], ["s'amollir", "zacht worden"]] },
        { fr: "Mais à l'instant même où la gorgée mêlée des miettes du gâteau toucha mon palais, je tressaillis, attentif à ce qui se passait d'extraordinaire en moi.", w: [["à l'instant même", "precies op het moment"], ["la gorgée", "de slok"], ["les miettes", "de kruimels"], ["le palais", "het gehemelte"], ["je tressaillis", "ik schrok op"]] },
        { fr: "Un plaisir délicieux m'avait envahi, isolé, sans la notion de sa cause.", w: [["un plaisir délicieux", "een heerlijk genot"], ["m'avait envahi", "had me overspoeld"], ["sans la notion de sa cause", "zonder te weten waardoor"]] }
      ],
      linesSimple: [
        { fr: "C'est l'hiver. Je rentre à la maison. J'ai froid.", w: [["j'ai froid", "ik heb het koud"]] },
        { fr: "Ma mère me propose du thé. D'habitude, je ne bois pas de thé.", w: [["d'habitude", "normaal gesproken"]] },
        { fr: "Elle me donne une madeleine : un petit gâteau en forme de coquille.", w: [["en forme de", "in de vorm van"], ["la coquille", "de schelp"]] },
        { fr: "Je suis fatigué et triste. Je bois une cuillère de thé avec un morceau de madeleine.", w: [["fatigué", "moe"], ["un morceau", "een stukje"]] },
        { fr: "Tout à coup, je sens quelque chose d'extraordinaire.", w: [["tout à coup", "plotseling"]] },
        { fr: "Je suis très heureux, mais je ne sais pas pourquoi.", w: [["heureux", "gelukkig"]] }
      ],
      moral: { fr: "Un simple goût peut réveiller en nous un bonheur que nous ne comprenons pas encore.", nl: "Een eenvoudige smaak kan in ons een geluk wakker maken dat we nog niet begrijpen." },
      vocab: [["un jour d'hiver", "een winterdag"], ["avoir froid", "het koud hebben"], ["la coquille", "de schelp"], ["la gorgée", "de slok"], ["les miettes", "de kruimels"], ["le plaisir", "het genot"]],
      quiz: [
        { q: "Waarom biedt zijn moeder thee aan?", options: ["Ze ziet dat hij het koud heeft", "Het is vier uur", "Hij vraagt erom"], answer: 0, explain: "« voyant que j'avais froid »." },
        { q: "Hoe ziet een madeleine eruit?", options: ["Kort en mollig, als een schelp", "Lang en dun", "Rond als een bal"], answer: 0, explain: "« courts et dodus », « moulés dans la valve rainurée d'une coquille de Saint-Jacques »." },
        { q: "Welke zin laat zien dat het geluk eerst komt, zonder uitleg?", options: ["« Un plaisir délicieux m'avait envahi, isolé, sans la notion de sa cause. »", "« Elle envoya chercher un de ces gâteaux »", "« ma mère, voyant que j'avais froid »"], answer: 0, explain: "Eerst het genot, « sans la notion de sa cause »; de herinnering komt pas later." }
      ],
      challenge: [
        { q: "Wat betekent « contre mon habitude »?", options: ["Tegen mijn gewoonte in", "Met mijn kleren aan", "Volgens mijn gewoonte"], answer: 0, explain: "Hij drinkt normaal géén thee — juist daarom is de smaak zo bijzonder." },
        { q: "Waarom gebruikt Proust zulke lange zinnen?", options: ["Ze bootsen het denken en herinneren na: alles hangt met alles samen", "Hij kon geen punten zetten", "De uitgever betaalde per woord"], answer: 0, explain: "De lange zinnen volgen de stroom van gedachten en herinneringen." }
      ]
    },
    {
      id: "souvenir", img: "img/foto/pr_loir.jpg", imgCredit: "De Loir bij Illiers-Combray (de « Vivonne ») — Benjamin Smith · CC BY-SA 4.0", level: "B1", emoji: "💭", titleFr: "Le souvenir", titleNl: "De herinnering", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "Marcel heeft net een heerlijk geluk gevoeld bij de thee met madeleine, maar hij weet niet waarom. Hij denkt na, en denkt na…", v: "Wat denk je dat Marcel zich plotseling herinnert?" },
      lines: [
        { fr: "Et tout d'un coup le souvenir m'est apparu.", w: [["tout d'un coup", "plotseling"], ["le souvenir", "de herinnering"], ["m'est apparu", "verscheen voor mij"]] },
        { fr: "Ce goût, c'était celui du petit morceau de madeleine que le dimanche matin à Combray (parce que ce jour-là je ne sortais pas avant l'heure de la messe),", w: [["ce goût", "deze smaak"], ["le dimanche matin", "op zondagochtend"], ["la messe", "de mis"]] },
        { fr: "quand j'allais lui dire bonjour dans sa chambre, ma tante Léonie m'offrait après l'avoir trempé dans son infusion de thé ou de tilleul.", w: [["lui dire bonjour", "haar goedendag zeggen"], ["m'offrait", "gaf me"], ["trempé", "gedoopt"], ["le tilleul", "de lindebloesemthee"]] },
        { fr: "[…] et tout Combray et ses environs, tout cela qui prend forme et solidité, est sorti, ville et jardins, de ma tasse de thé.", w: [["les environs", "de omgeving"], ["prend forme et solidité", "krijgt vorm en stevigheid"], ["est sorti de", "is gekomen uit"], ["la tasse", "het kopje"]] }
      ],
      linesSimple: [
        { fr: "Tout à coup, je me souviens !", w: [["je me souviens", "ik herinner het me"]] },
        { fr: "C'est le goût des dimanches à Combray.", w: [["le goût", "de smaak"]] },
        { fr: "Le dimanche matin, je dis bonjour à ma tante Léonie.", w: [["le dimanche matin", "op zondagochtend"]] },
        { fr: "Elle me donne un morceau de madeleine trempé dans son thé.", w: [["trempé", "gedoopt"]] },
        { fr: "Et tout Combray sort de ma tasse : les maisons, les jardins, l'église…", w: [["sortir de", "komen uit"]] }
      ],
      moral: { fr: "Le passé n'est pas perdu : il dort dans nos sens, et un goût peut tout réveiller.", nl: "Het verleden is niet verloren: het slaapt in onze zintuigen, en één smaak kan alles wakker maken." },
      vocab: [["le souvenir", "de herinnering"], ["tout d'un coup", "plotseling"], ["le goût", "de smaak"], ["tremper", "dopen, soppen"], ["les environs", "de omgeving"], ["la tasse", "het kopje"]],
      quiz: [
        { q: "Van wie kreeg Marcel vroeger de madeleine?", options: ["Van tante Léonie", "Van zijn moeder", "Van Françoise"], answer: 0, explain: "« ma tante Léonie m'offrait »." },
        { q: "Wanneer gebeurde dat?", options: ["Op zondagochtend", "Op maandagavond", "Met Kerst"], answer: 0, explain: "« le dimanche matin à Combray »." },
        { q: "Welke zin laat zien dat zijn hele jeugd terugkomt?", options: ["« tout Combray et ses environs […] est sorti, ville et jardins, de ma tasse de thé »", "« Ce goût, c'était celui du petit morceau de madeleine »", "« quand j'allais lui dire bonjour »"], answer: 0, explain: "Heel Combray komt « uit het kopje »: een beeld voor alle herinneringen tegelijk." }
      ],
      challenge: [{ q: "Waarom zegt Marcel dat Combray uit zijn kopje komt? Dat kan toch niet echt?", options: ["Het is beeldspraak: de herinneringen komen door de smaak van de thee", "Hij droomt", "Er ligt een foto in het kopje"], answer: 0, explain: "Het is een metafoor: de smaak opent de deur naar het verleden." }]
    },
    {
      id: "cotes", img: "img/foto/pr_pre_catelan2.jpg", imgCredit: "Park Pré Catelan, Illiers-Combray — Claurin · CC BY-SA 4.0", level: "B1", emoji: "🌸", titleFr: "Les deux côtés", titleNl: "De twee kanten", auteur: "Marcel Proust, Du côté de chez Swann (1913)",
      predict: { scenario: "In Combray maakt de familie van Marcel elke dag een wandeling. Er zijn twee routes, en ze gaan zelfs door verschillende deuren het huis uit!", v: "Welke twee wandelingen zouden het zijn, en wat verwacht je onderweg te ruiken of te zien?" },
      lines: [
        { fr: "Car il y avait autour de Combray deux « côtés » pour les promenades,", w: [["autour de", "rondom"], ["le côté", "de kant"], ["la promenade", "de wandeling"]] },
        { fr: "et si opposés qu'on ne sortait pas en effet de chez nous par la même porte, quand on voulait aller d'un côté ou de l'autre :", w: [["si opposés", "zo tegengesteld"], ["sortir de chez nous", "ons huis uitgaan"], ["la même porte", "dezelfde deur"]] },
        { fr: "le côté de Méséglise-la-Vineuse, qu'on appelait aussi le côté de chez Swann parce qu'on passait devant la propriété de M. Swann pour aller par là,", w: [["on appelait", "men noemde"], ["passer devant", "langs … lopen"], ["la propriété", "het landgoed"]] },
        { fr: "et le côté de Guermantes.", w: [] },
        { fr: "Je le trouvai tout bourdonnant de l'odeur des aubépines.", w: [["bourdonnant", "zoemend"], ["l'odeur", "de geur"], ["les aubépines", "de meidoorns"]] },
        { fr: "La haie formait comme une suite de chapelles […].", w: [["la haie", "de heg"], ["une suite de", "een rij"], ["la chapelle", "de kapel"]] }
      ],
      linesSimple: [
        { fr: "Autour de Combray, il y a deux promenades.", w: [["autour de", "rondom"]] },
        { fr: "On ne sort pas par la même porte !", w: [["la porte", "de deur"]] },
        { fr: "La première passe devant la maison de Swann : c'est « le côté de chez Swann ».", w: [["passer devant", "langskomen"]] },
        { fr: "La deuxième va vers le château des Guermantes.", w: [["le château", "het kasteel"]] },
        { fr: "Sur le chemin, les aubépines sentent très bon.", w: [["sentir bon", "lekker ruiken"]] },
        { fr: "La haie ressemble à une suite de petites églises.", w: [["la haie", "de heg"]] }
      ],
      moral: { fr: "Les lieux de l'enfance deviennent des mondes entiers dans notre mémoire.", nl: "De plekken uit je kindertijd worden hele werelden in je herinnering." },
      vocab: [["la promenade", "de wandeling"], ["le côté", "de kant"], ["la porte", "de deur"], ["la propriété", "het landgoed"], ["l'aubépine", "de meidoorn"], ["la haie", "de heg"]],
      quiz: [
        { q: "Hoeveel wandelingen (« côtés ») zijn er rond Combray?", options: ["Twee", "Eén", "Zeven"], answer: 0, explain: "« deux « côtés » pour les promenades »." },
        { q: "Welke zin laat zien hoe verschillend de twee wandelingen zijn?", options: ["« on ne sortait pas en effet de chez nous par la même porte »", "« et le côté de Guermantes »", "« La haie formait comme une suite de chapelles »"], answer: 0, explain: "Ze gaan zelfs door een andere deur het huis uit!" },
        { q: "Waarom heet de ene kant « le côté de chez Swann »?", options: ["Je loopt langs het landgoed van Swann", "Swann heeft hem aangelegd", "Swann wandelt daar altijd"], answer: 0, explain: "« parce qu'on passait devant la propriété de M. Swann »." }
      ],
      challenge: [
        { q: "Waarmee vergelijkt Proust de bloeiende heg?", options: ["Met een rij kapellen", "Met een rivier", "Met een trein"], answer: 0, explain: "« La haie formait comme une suite de chapelles » — de bloesem is plechtig, als in een kerk." },
        { q: "Hoe heet het eerste deel van Prousts roman, naar één van deze wandelingen?", options: ["Du côté de chez Swann", "Le Côté de Guermantes", "La Rivière"], answer: 0, explain: "Deel 1 heet « Du côté de chez Swann » (1913). Deel 3 heet « Le Côté de Guermantes »." }
      ]
    }
  ]
};

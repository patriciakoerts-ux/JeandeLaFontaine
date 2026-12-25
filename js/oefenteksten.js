/* =========================================================================
   OEFENTEKSTEN — per thema 1× A1, 1× A2 en 2× B1
   Elke oefentekst is een VEREENVOUDIGDE versie van een echte, bestaande tekst
   (fabel, romanfragment of brief). De bron staat bij « auteur ». De oorspronkelijke
   werken zijn rechtenvrij (zie fr.wikisource.org).
   In de app staan ze tussen de andere teksten met het label « ✏️ Oefentekst ».

   Zelf aanpassen of toevoegen? Kopieer een blok { … } en verander de tekst.
     auteur       – de bron: « Naar: schrijver, werk, hoofdstuk — vereenvoudigd »
     lines        – de tekst, zin voor zin;  w: [["frans woord", "vertaling"], …] = woordhulp
     moral        – de kern van de tekst (fr + nl)
     quiz         – meerkeuzevragen; answer = nummer van het goede antwoord (0 = eerste)
     waarOnwaar   – juist/onjuist-zinnen; juist: true of false
     woordzoeken  – ["Nederlands", "Frans zoals in de tekst", (andere goede antwoorden …)]
     schrijf      – schrijfopdracht: opdracht, hulp (zinnen om te gebruiken), min (aantal woorden)
   ========================================================================= */
(function () {
  "use strict";
  const OEF = {};

  /* ================================================================ LA FONTAINE */
  OEF.lafontaine = [
    {
      id: "oef_rats", oefen: true, level: "A1", emoji: "🐭",
      auteur: "Naar: La Fontaine, Fables I, 9 « Le Rat de ville et le Rat des champs » — vereenvoudigd",
      titleFr: "Le Rat de ville et le Rat des champs", titleNl: "De stadsrat en de veldrat",
      predict: { scenario: "Een rat uit de stad nodigt een rat van het platteland uit voor een duur diner. Er is heel lekker eten…", v: "Wie heeft volgens jou het beste leven: de rat in de stad of de rat op het platteland?" },
      lines: [
        { fr: "Le rat de ville invite le rat des champs.", w: [["la ville", "de stad"], ["invite", "nodigt uit"], ["les champs", "de velden, het platteland"]] },
        { fr: "Le dîner est sur un beau tapis.", w: [["le dîner", "het diner"], ["le tapis", "het tapijt"]] },
        { fr: "Il y a beaucoup de bonnes choses à manger.", w: [["il y a", "er is / er zijn"], ["beaucoup de", "veel"]] },
        { fr: "Les deux rats mangent. C'est la fête !", w: [["mangent", "eten"], ["la fête", "het feest"]] },
        { fr: "Mais tout à coup, il y a un bruit à la porte.", w: [["tout à coup", "plotseling"], ["un bruit", "een geluid"], ["la porte", "de deur"]] },
        { fr: "Les rats ont peur. Ils partent vite.", w: [["ont peur", "zijn bang"], ["partent", "gaan weg"], ["vite", "snel"]] },
        { fr: "Le rat des champs dit : « Viens chez moi demain. »", w: [["viens", "kom"], ["chez moi", "bij mij thuis"], ["demain", "morgen"]] },
        { fr: "« Chez moi, je mange peu, mais je mange tranquille. »", w: [["peu", "weinig"], ["tranquille", "rustig"]] }
      ],
      moral: { fr: "Un plaisir avec la peur n'est pas un vrai plaisir.", nl: "Plezier met angst erbij is geen echt plezier. (La Fontaine: « Fi du plaisir que la crainte peut corrompre ! »)" },
      vocab: [["la ville", "de stad"], ["les champs", "het platteland"], ["inviter", "uitnodigen"], ["le bruit", "het geluid"], ["avoir peur", "bang zijn"], ["tranquille", "rustig"]],
      quiz: [
        { q: "Wie nodigt wie uit?", options: ["De stadsrat nodigt de veldrat uit", "De veldrat nodigt de stadsrat uit", "Een kat nodigt de ratten uit"], answer: 0, explain: "« Le rat de ville invite le rat des champs. »" },
        { q: "Waarom gaan de ratten snel weg?", options: ["Ze horen een geluid bij de deur", "Het eten is op", "Het is te laat"], answer: 0, explain: "« Il y a un bruit à la porte. Les rats ont peur. »" },
        { q: "Wat vindt de veldrat belangrijk?", options: ["Rustig eten, ook al is het weinig", "Veel en duur eten", "In de stad wonen"], answer: 0, explain: "« Je mange peu, mais je mange tranquille. »" }
      ],
      waarOnwaar: [
        { s: "Het diner staat op een mooi tapijt.", juist: true, uitleg: "« Le dîner est sur un beau tapis. »" },
        { s: "Er is weinig te eten.", juist: false, uitleg: "Er is « beaucoup de bonnes choses »: veel lekkers." },
        { s: "De ratten zijn bang.", juist: true, uitleg: "« Les rats ont peur. »" },
        { s: "De veldrat wil in de stad blijven wonen.", juist: false, uitleg: "Hij nodigt de stadsrat juist uit bij hem thuis." }
      ],
      woordzoeken: [["de deur", "la porte", "porte"], ["morgen", "demain"], ["rustig", "tranquille"], ["plotseling", "tout à coup"]],
      schrijf: {
        opdracht: "Jij bent de veldrat. Schrijf 3 zinnen in het Frans: wat eet je thuis, waar woon je, en waarom is het fijn?",
        hulp: ["Chez moi, je mange …", "J'habite dans …", "C'est bien, parce que …"],
        min: 15
      }
    },
    {
      id: "oef_grenouille", oefen: true, level: "A2", emoji: "🐸",
      auteur: "Naar: La Fontaine, Fables I, 3 « La Grenouille qui se veut faire aussi grosse que le Bœuf » — vereenvoudigd",
      titleFr: "La Grenouille et le Bœuf", titleNl: "De kikker en de os",
      predict: { scenario: "Een kleine kikker ziet een enorme os in de wei. Ze is jaloers: zij wil net zo groot worden.", v: "Kan dat lukken? Hoe zal het aflopen?" },
      lines: [
        { fr: "Une grenouille voit un bœuf dans un pré.", w: [["la grenouille", "de kikker"], ["le bœuf", "de os"], ["le pré", "de wei"]] },
        { fr: "Le bœuf est très grand ; la grenouille est petite comme un œuf.", w: [["un œuf", "een ei"]] },
        { fr: "Elle est jalouse et elle veut devenir aussi grosse que lui.", w: [["jalouse", "jaloers"], ["devenir", "worden"], ["aussi grosse que", "even dik als"]] },
        { fr: "Alors elle respire très fort et elle gonfle son corps.", w: [["respire", "ademt"], ["fort", "hard"], ["gonfle", "blaast op"], ["le corps", "het lichaam"]] },
        { fr: "« Regarde bien, ma sœur, est-ce que c'est assez ? »", w: [["ma sœur", "mijn zus"], ["assez", "genoeg"]] },
        { fr: "« Non, pas encore », répond sa sœur.", w: [["pas encore", "nog niet"], ["répond", "antwoordt"]] },
        { fr: "La grenouille gonfle encore et encore…", w: [["encore et encore", "steeds weer"]] },
        { fr: "Et à la fin, elle éclate !", w: [["à la fin", "aan het eind"], ["éclate", "barst, knapt"]] }
      ],
      moral: { fr: "Beaucoup de gens veulent paraître plus importants qu'ils ne sont.", nl: "Veel mensen willen belangrijker lijken dan ze zijn. (La Fontaine: « Le monde est plein de gens qui ne sont pas plus sages. »)" },
      vocab: [["la grenouille", "de kikker"], ["le bœuf", "de os"], ["jaloux / jalouse", "jaloers"], ["gonfler", "opblazen"], ["assez", "genoeg"], ["éclater", "barsten"]],
      quiz: [
        { q: "Waarom blaast de kikker zich op?", options: ["Ze wil even groot worden als de os", "Ze wil de os bang maken", "Ze heeft het koud"], answer: 0, explain: "« Elle veut devenir aussi grosse que lui. »" },
        { q: "Wie zegt « Non, pas encore »?", options: ["De zus van de kikker", "De os", "De boer"], answer: 0, explain: "« Non, pas encore », répond sa sœur." },
        { q: "Hoe loopt het af?", options: ["De kikker barst", "De kikker wordt zo groot als de os", "De kikker geeft op"], answer: 0, explain: "« Et à la fin, elle éclate ! »" }
      ],
      waarOnwaar: [
        { s: "De os staat in een wei.", juist: true, uitleg: "« un bœuf dans un pré »" },
        { s: "De kikker is zo klein als een ei.", juist: true, uitleg: "« petite comme un œuf »" },
        { s: "De zus zegt meteen dat het genoeg is.", juist: false, uitleg: "Ze zegt « Non, pas encore »." },
        { s: "De kikker is tevreden met haar eigen grootte.", juist: false, uitleg: "Ze is « jalouse » en wil groter worden." }
      ],
      woordzoeken: [["de wei", "pré", "un pré", "le pré"], ["jaloers", "jalouse", "jaloux"], ["genoeg", "assez"], ["nog niet", "pas encore"]],
      schrijf: {
        opdracht: "Schrijf een korte moderne versie in 4 zinnen: iemand wil net zo cool, rijk of sterk zijn als een ander. Wat doet hij of zij, en hoe loopt het af?",
        hulp: ["… voit …", "Il/Elle est jaloux/jalouse.", "Il/Elle veut devenir aussi … que …", "À la fin, …"],
        min: 25
      }
    },
    {
      id: "oef_cigogne", oefen: true, level: "B1", emoji: "🦩",
      auteur: "Naar: La Fontaine, Fables I, 18 « Le Renard et la Cigogne » — vereenvoudigd",
      titleFr: "Le Renard et la Cigogne", titleNl: "De vos en de ooievaar",
      predict: { scenario: "De vos is gierig en houdt van grappen. Hij nodigt de ooievaar, een vogel met een heel lange snavel, uit voor het eten.", v: "Welke streek zou de vos kunnen uithalen? En wat zou de ooievaar terugdoen?" },
      lines: [
        { fr: "Un jour, le renard invite la cigogne à dîner chez lui.", w: [["le renard", "de vos"], ["la cigogne", "de ooievaar"]] },
        { fr: "Il n'a pas envie de dépenser beaucoup : il sert seulement une soupe très claire.", w: [["avoir envie de", "zin hebben om"], ["dépenser", "uitgeven"], ["sert", "serveert"], ["claire", "dun, helder"]] },
        { fr: "Et il la sert dans une assiette plate.", w: [["une assiette plate", "een plat bord"]] },
        { fr: "Avec son long bec, la cigogne ne peut rien manger, et le renard avale tout en un instant.", w: [["le bec", "de snavel"], ["avale", "slokt op"], ["en un instant", "in een oogwenk"]] },
        { fr: "Quelque temps après, la cigogne invite le renard à son tour.", w: [["quelque temps après", "een tijdje later"], ["à son tour", "op haar beurt"]] },
        { fr: "Le renard arrive avec un grand appétit ; il sent déjà la bonne odeur de la viande.", w: [["un grand appétit", "een grote honger"], ["sent", "ruikt"], ["l'odeur", "de geur"], ["la viande", "het vlees"]] },
        { fr: "Mais la cigogne sert le repas dans un vase au cou long et étroit.", w: [["le repas", "de maaltijd"], ["le cou", "de hals"], ["étroit", "smal"]] },
        { fr: "Son bec passe facilement, mais le museau du renard est trop gros.", w: [["passe", "past erdoor"], ["le museau", "de snuit"]] },
        { fr: "Le renard rentre chez lui à jeun, honteux, la queue entre les jambes.", w: [["à jeun", "met lege maag"], ["honteux", "beschaamd"], ["la queue", "de staart"]] }
      ],
      moral: { fr: "Trompeurs, c'est pour vous que j'écris : attendez-vous à la pareille.", nl: "Bedriegers, voor jullie schrijf ik dit: verwacht hetzelfde terug te krijgen. (Dit is de echte moraal van La Fontaine.)" },
      vocab: [["inviter", "uitnodigen"], ["une assiette plate", "een plat bord"], ["le bec", "de snavel"], ["à son tour", "op zijn/haar beurt"], ["étroit", "smal"], ["honteux", "beschaamd"]],
      quiz: [
        { q: "Waarom kan de ooievaar bij de vos niets eten?", options: ["De soep staat op een plat bord en haar snavel is lang", "Ze houdt niet van soep", "De vos geeft haar niets"], answer: 0, explain: "« Il la sert dans une assiette plate. » Met haar lange snavel lukt dat niet." },
        { q: "Hoe neemt de ooievaar wraak?", options: ["Ze serveert het eten in een vaas met een lange, smalle hals", "Ze nodigt de vos niet uit", "Ze eet het eten van de vos op"], answer: 0, explain: "« dans un vase au cou long et étroit »" },
        { q: "Wat betekent de moraal?", options: ["Wie anderen bedriegt, wordt zelf ook bedrogen", "Je moet altijd soep eten", "Vossen zijn slimmer dan vogels"], answer: 0, explain: "« Attendez-vous à la pareille » = verwacht hetzelfde terug." }
      ],
      waarOnwaar: [
        { s: "De vos geeft veel geld uit aan het diner.", juist: false, uitleg: "« Il n'a pas envie de dépenser beaucoup. »" },
        { s: "Bij de ooievaar ruikt de vos lekker vlees.", juist: true, uitleg: "« il sent déjà la bonne odeur de la viande »" },
        { s: "De snuit van de vos past in de vaas.", juist: false, uitleg: "« le museau du renard est trop gros »" },
        { s: "De vos gaat beschaamd en met lege maag naar huis.", juist: true, uitleg: "« à jeun, honteux »" }
      ],
      woordzoeken: [["een plat bord", "une assiette plate", "assiette plate"], ["op haar beurt", "à son tour"], ["smal", "étroit"], ["beschaamd", "honteux"]],
      schrijf: {
        opdracht: "Vertel de fabel na vanuit de ooievaar, in de ik-vorm (5–6 zinnen). Hoe voelde jij je bij de vos, en waarom bedacht je je wraak?",
        hulp: ["Un jour, le renard m'a invitée.", "Il a servi la soupe dans …", "Je ne pouvais rien manger, parce que …", "Alors, j'ai eu une idée : …", "À la fin, le renard …"],
        min: 50
      }
    },
    {
      id: "oef_laboureur", oefen: true, level: "B1", emoji: "🌾",
      auteur: "Naar: La Fontaine, Fables V, 9 « Le Laboureur et ses Enfants » — vereenvoudigd",
      titleFr: "Le Laboureur et ses Enfants", titleNl: "De boer en zijn kinderen",
      predict: { scenario: "Een rijke boer gaat bijna dood. Hij roept zijn kinderen bij zich en vertelt hun een geheim over hun land.", v: "Welk geheim zou hij vertellen? Is het echt waar, denk je?" },
      lines: [
        { fr: "Un riche laboureur sent qu'il va bientôt mourir.", w: [["le laboureur", "de boer (die het land ploegt)"], ["sent", "voelt"], ["bientôt", "binnenkort"], ["mourir", "sterven"]] },
        { fr: "Il fait venir ses enfants et il leur parle sans témoins.", w: [["fait venir", "laat komen"], ["sans témoins", "zonder getuigen"]] },
        { fr: "« Ne vendez jamais la terre que nos parents nous ont laissée : un trésor est caché dedans.", w: [["vendez", "verkoop"], ["la terre", "het land, de grond"], ["laissée", "nagelaten"], ["un trésor", "een schat"], ["caché", "verborgen"]] },
        { fr: "Je ne sais pas où il se trouve, mais avec un peu de courage, vous le trouverez.", w: [["il se trouve", "hij ligt"], ["le courage", "de moed, de inzet"], ["vous le trouverez", "jullie zullen hem vinden"]] },
        { fr: "Retournez le champ après la moisson ; creusez, fouillez, ne laissez aucun endroit. »", w: [["retournez", "keer om, spit om"], ["la moisson", "de oogst"], ["creusez", "graaf"], ["fouillez", "doorzoek"], ["aucun endroit", "geen enkele plek"]] },
        { fr: "Le père meurt. Ses fils retournent le champ partout, ici, là, et encore.", w: [["meurt", "sterft"], ["partout", "overal"]] },
        { fr: "Ils ne trouvent pas d'or ni d'argent caché.", w: [["l'or", "het goud"], ["l'argent", "het zilver / het geld"]] },
        { fr: "Mais à la fin de l'année, le champ, si bien travaillé, donne beaucoup plus de blé.", w: [["si bien travaillé", "zo goed bewerkt"], ["le blé", "het graan"]] },
        { fr: "Le père a été sage : il leur a montré, avant sa mort, que le travail est un trésor.", w: [["sage", "wijs"], ["la mort", "de dood"]] }
      ],
      moral: { fr: "Le travail est un trésor.", nl: "Werk is een schat. (Dit is letterlijk de laatste regel van La Fontaine.)" },
      vocab: [["le laboureur", "de boer"], ["un trésor", "een schat"], ["caché", "verborgen"], ["creuser", "graven"], ["la moisson", "de oogst"], ["sage", "wijs"]],
      quiz: [
        { q: "Wat vertelt de vader aan zijn kinderen?", options: ["Dat er een schat in hun land verborgen ligt", "Waar zijn geld in huis ligt", "Dat ze het land moeten verkopen"], answer: 0, explain: "« un trésor est caché dedans »" },
        { q: "Vinden de zonen goud?", options: ["Nee, maar het land geeft veel meer graan", "Ja, een kist vol goud", "Nee, en het land wordt slechter"], answer: 0, explain: "« Ils ne trouvent pas d'or… le champ… donne beaucoup plus de blé. »" },
        { q: "Wat was de echte ‘schat’?", options: ["Het harde werk", "Het graan dat ze verkochten", "Het huis van de vader"], answer: 0, explain: "« le travail est un trésor »" }
      ],
      waarOnwaar: [
        { s: "De vader weet precies waar de schat ligt.", juist: false, uitleg: "« Je ne sais pas où il se trouve. »" },
        { s: "De zonen moeten het land na de oogst omspitten.", juist: true, uitleg: "« Retournez le champ après la moisson. »" },
        { s: "De vader zegt dat ze het land mogen verkopen.", juist: false, uitleg: "« Ne vendez jamais la terre. »" },
        { s: "Aan het eind van het jaar levert het veld meer graan op.", juist: true, uitleg: "« le champ… donne beaucoup plus de blé »" }
      ],
      woordzoeken: [["een schat", "un trésor", "trésor"], ["verborgen", "caché"], ["de oogst", "la moisson", "moisson"], ["wijs", "sage"]],
      schrijf: {
        opdracht: "Wat is voor jou ‘een schat’ die je alleen krijgt door hard te werken (sport, muziek, school, een baantje)? Schrijf 5–6 zinnen in het Frans.",
        hulp: ["Pour moi, le vrai trésor, c'est …", "Pour l'avoir, il faut travailler dur.", "Chaque semaine, je …", "Au début, c'était difficile, mais …", "Maintenant, je sais que …"],
        min: 50
      }
    }
  ];

  /* ================================================================ VERNE */
  OEF.verne = [
    {
      id: "oef_pont", img: "img/foto/ve_illu_42.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", oefen: true, level: "A1", emoji: "🌉",
      auteur: "Naar: Jules Verne, Le Tour du monde en quatre-vingts jours, chap. XXVIII — vereenvoudigd",
      titleFr: "Le pont de Medicine-Bow", titleNl: "De brug van Medicine-Bow",
      predict: { scenario: "Phileas Fogg en Passepartout reizen met de trein door Amerika. Plotseling stopt de trein: de brug over de rivier is kapot.", v: "Wat zou jij doen: wachten, lopen, of toch over de brug rijden?" },
      lines: [
        { fr: "Le train traverse l'Amérique.", w: [["traverse", "reist door"]] },
        { fr: "Tout à coup, le train s'arrête.", w: [["tout à coup", "plotseling"], ["s'arrête", "stopt"]] },
        { fr: "Un homme dit : « Le pont n'est pas solide. »", w: [["le pont", "de brug"], ["solide", "stevig"]] },
        { fr: "Sous le pont, il y a une rivière.", w: [["sous", "onder"], ["la rivière", "de rivier"]] },
        { fr: "Le chauffeur du train a une idée : « On passe très vite ! »", w: [["le chauffeur", "de machinist"], ["une idée", "een idee"], ["très vite", "heel snel"]] },
        { fr: "Passepartout dit : « Non ! D'abord les gens à pied, après le train ! »", w: [["d'abord", "eerst"], ["à pied", "te voet"], ["après", "daarna"]] },
        { fr: "Personne n'écoute Passepartout.", w: [["personne n'écoute", "niemand luistert naar"]] },
        { fr: "Le train passe très vite. Derrière lui, le pont tombe dans la rivière !", w: [["derrière", "achter"], ["tombe", "valt"]] }
      ],
      moral: { fr: "Le train a eu de la chance, mais Passepartout avait une idée raisonnable.", nl: "De trein had geluk, maar Passepartout had een verstandig idee." },
      vocab: [["le train", "de trein"], ["s'arrêter", "stoppen"], ["le pont", "de brug"], ["la rivière", "de rivier"], ["d'abord", "eerst"], ["tomber", "vallen"]],
      quiz: [
        { q: "Waarom stopt de trein?", options: ["De brug is niet stevig", "Er ligt sneeuw", "Fogg wil uitstappen"], answer: 0, explain: "« Le pont n'est pas solide. »" },
        { q: "Wat is het idee van de machinist?", options: ["Heel snel over de brug rijden", "Terugrijden", "Een dag wachten"], answer: 0, explain: "« On passe très vite ! »" },
        { q: "Wat gebeurt er met de brug?", options: ["Hij valt in de rivier", "Hij blijft heel", "Hij wordt gerepareerd"], answer: 0, explain: "« le pont tombe dans la rivière »" }
      ],
      waarOnwaar: [
        { s: "Onder de brug is een rivier.", juist: true, uitleg: "« Sous le pont, il y a une rivière. »" },
        { s: "Iedereen luistert naar Passepartout.", juist: false, uitleg: "« Personne n'écoute Passepartout. »" },
        { s: "Passepartout wil dat de mensen eerst lopen.", juist: true, uitleg: "« D'abord les gens à pied, après le train ! »" },
        { s: "De trein valt in de rivier.", juist: false, uitleg: "De trein komt erover; daarna valt de brug." }
      ],
      woordzoeken: [["de brug", "le pont", "pont"], ["plotseling", "tout à coup"], ["eerst", "d'abord"], ["te voet", "à pied"]],
      schrijf: {
        opdracht: "Jij zit in de trein. Schrijf 3 zinnen in het Frans: wat zie je, wat voel je, wat wil je doen?",
        hulp: ["Je vois …", "J'ai peur.", "Je veux …"],
        min: 15
      }
    },
    {
      id: "oef_longsnez", oefen: true, level: "A2", emoji: "🎪",
      auteur: "Naar: Jules Verne, Le Tour du monde en quatre-vingts jours, chap. XXIII–XXIV — vereenvoudigd",
      titleFr: "Passepartout chez les Longs-Nez", titleNl: "Passepartout bij de Lange Neuzen",
      predict: { scenario: "In Japan is Passepartout zijn meester kwijt. Hij heeft geen geld en heeft honger. Dan ziet hij een affiche van een circus.", v: "Hoe zou Passepartout aan geld kunnen komen?" },
      lines: [
        { fr: "À Yokohama, au Japon, Passepartout est seul et il n'a pas d'argent.", w: [["seul", "alleen"], ["l'argent", "het geld"]] },
        { fr: "Il a très faim, mais il ne veut pas vendre sa montre.", w: [["avoir faim", "honger hebben"], ["vendre", "verkopen"], ["la montre", "het horloge"]] },
        { fr: "Alors il échange ses beaux vêtements contre de vieux habits japonais.", w: [["échange", "ruilt"], ["les vêtements", "de kleren"], ["vieux", "oud"]] },
        { fr: "Dans la rue, il voit une affiche : une troupe d'acrobates part bientôt pour l'Amérique.", w: [["une affiche", "een affiche, poster"], ["une troupe", "een groep artiesten"], ["bientôt", "binnenkort"]] },
        { fr: "« L'Amérique ! C'est exactement ce qu'il me faut ! » pense Passepartout.", w: [["exactement", "precies"], ["ce qu'il me faut", "wat ik nodig heb"]] },
        { fr: "Le directeur l'engage. Le soir, il joue dans le spectacle des Longs-Nez.", w: [["engage", "neemt aan (in dienst)"], ["le spectacle", "de voorstelling"], ["les Longs-Nez", "de Lange Neuzen"]] },
        { fr: "Les artistes ont des nez très longs et ils font une grande pyramide.", w: [["le nez", "de neus"]] },
        { fr: "Passepartout est en bas de la pyramide. Tout à coup, il voit son maître dans la salle !", w: [["en bas", "onderaan"], ["le maître", "de meester, baas"], ["la salle", "de zaal"]] },
        { fr: "Il quitte sa place, et toute la pyramide tombe comme un château de cartes.", w: [["quitte", "verlaat"], ["un château de cartes", "een kaartenhuis"]] }
      ],
      moral: { fr: "Passepartout ne perd jamais courage, et la chance l'aide à retrouver Fogg.", nl: "Passepartout geeft nooit op, en het geluk helpt hem Fogg terug te vinden." },
      vocab: [["seul", "alleen"], ["avoir faim", "honger hebben"], ["échanger", "ruilen"], ["une affiche", "een affiche"], ["engager", "in dienst nemen"], ["la salle", "de zaal"]],
      quiz: [
        { q: "Wat wil Passepartout níet verkopen?", options: ["Zijn horloge", "Zijn kleren", "Zijn koffer"], answer: 0, explain: "« il ne veut pas vendre sa montre »" },
        { q: "Waarom wil hij bij de artiesten?", options: ["Ze gaan binnenkort naar Amerika", "Hij wil beroemd worden", "Hij houdt van circus"], answer: 0, explain: "« une troupe d'acrobates part bientôt pour l'Amérique »" },
        { q: "Waarom valt de piramide om?", options: ["Passepartout ziet zijn meester en verlaat zijn plek", "Een artiest valt flauw", "Het publiek duwt"], answer: 0, explain: "« Il quitte sa place, et toute la pyramide tombe. »" }
      ],
      waarOnwaar: [
        { s: "Passepartout heeft in Yokohama veel geld.", juist: false, uitleg: "« il n'a pas d'argent »" },
        { s: "Hij ruilt zijn mooie kleren tegen oude Japanse kleren.", juist: true, uitleg: "« il échange ses beaux vêtements contre de vieux habits japonais »" },
        { s: "Passepartout staat bovenaan de piramide.", juist: false, uitleg: "Hij staat « en bas »: onderaan." },
        { s: "Hij ziet Fogg in de zaal.", juist: true, uitleg: "« il voit son maître dans la salle »" }
      ],
      woordzoeken: [["het horloge", "sa montre", "montre", "la montre"], ["een affiche", "une affiche", "affiche"], ["onderaan", "en bas"], ["een kaartenhuis", "un château de cartes", "château de cartes"]],
      schrijf: {
        opdracht: "Jij bent Passepartout. Schrijf een kort bericht (4 zinnen) aan een vriend in Frankrijk: waar ben je, wat is er gebeurd, en wat ga je doen?",
        hulp: ["Je suis à Yokohama, au Japon.", "Je n'ai pas d'argent, mais …", "Ce soir, je joue dans …", "Bientôt, je pars pour …"],
        min: 25
      }
    },
    {
      id: "oef_suez", img: "img/foto/ve_illu_13.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", oefen: true, level: "B1", emoji: "🕵️",
      auteur: "Naar: Jules Verne, Le Tour du monde en quatre-vingts jours, chap. VI — vereenvoudigd",
      titleFr: "Le détective Fix à Suez", titleNl: "Detective Fix in Suez",
      predict: { scenario: "In Londen is er geld gestolen uit de Bank van Engeland. Een Engelse detective wacht in de haven van Suez (Egypte) op een schip uit Europa.", v: "Wie zou de detective verdenken? En waarom juist in Suez?" },
      lines: [
        { fr: "Le 9 octobre, deux hommes se promènent sur le quai du port de Suez.", w: [["se promènent", "wandelen"], ["le quai", "de kade"], ["le port", "de haven"]] },
        { fr: "L'un est le consul anglais ; l'autre, un petit homme nerveux, s'appelle Fix.", w: [["le consul", "de consul"], ["nerveux", "zenuwachtig"]] },
        { fr: "Fix est un détective : il cherche le voleur qui a pris 55 000 livres à la Banque d'Angleterre.", w: [["cherche", "zoekt"], ["le voleur", "de dief"], ["la livre", "het pond (geld)"]] },
        { fr: "Si on le trouve, il recevra une belle récompense.", w: [["recevra", "zal krijgen"], ["une récompense", "een beloning"]] },
        { fr: "Il pense que le voleur voyage sur le bateau la Mongolia, qui doit arriver ce matin.", w: [["voyage", "reist"], ["le bateau", "het schip"], ["doit arriver", "moet aankomen"]] },
        { fr: "Le consul doute : « Les voleurs ne ressemblent pas toujours à des voleurs. »", w: [["doute", "twijfelt"], ["ressemblent à", "lijken op"]] },
        { fr: "Fix répond que les grands voleurs ressemblent toujours à d'honnêtes gens.", w: [["répond", "antwoordt"], ["d'honnêtes gens", "eerlijke mensen"]] },
        { fr: "Quand la Mongolia arrive, un domestique français demande à Fix où se trouve le consulat, pour faire viser le passeport de son maître.", w: [["un domestique", "een bediende"], ["demande", "vraagt"], ["faire viser", "laten afstempelen"]] },
        { fr: "Fix lit la description dans le passeport : c'est exactement l'homme qu'il cherche !", w: [["la description", "het signalement, de beschrijving"], ["exactement", "precies"]] }
      ],
      moral: { fr: "Fix croit avoir trouvé le voleur, mais il juge trop vite sur les apparences.", nl: "Fix denkt de dief gevonden te hebben, maar hij oordeelt te snel op de buitenkant." },
      vocab: [["le port", "de haven"], ["le voleur", "de dief"], ["une récompense", "een beloning"], ["douter", "twijfelen"], ["honnête", "eerlijk"], ["le passeport", "het paspoort"]],
      quiz: [
        { q: "Waarom wacht Fix in Suez?", options: ["Hij denkt dat de dief op de Mongolia zit", "Hij gaat zelf op reis", "Hij werkt voor de consul"], answer: 0, explain: "« Il pense que le voleur voyage sur le bateau la Mongolia. »" },
        { q: "Wat vindt Fix van grote dieven?", options: ["Ze lijken altijd op eerlijke mensen", "Ze zijn makkelijk te herkennen", "Ze reizen nooit per schip"], answer: 0, explain: "« les grands voleurs ressemblent toujours à d'honnêtes gens »" },
        { q: "Hoe ‘vindt’ Fix de verdachte?", options: ["Via het signalement in het paspoort dat de bediende laat zien", "Hij ziet hem iets stelen", "De consul wijst hem aan"], answer: 0, explain: "« Fix lit la description dans le passeport. »" }
      ],
      waarOnwaar: [
        { s: "Fix is een lange, rustige man.", juist: false, uitleg: "Hij is « un petit homme nerveux »." },
        { s: "Er is 55 000 pond gestolen.", juist: true, uitleg: "« 55 000 livres à la Banque d'Angleterre »" },
        { s: "De consul is meteen overtuigd.", juist: false, uitleg: "« Le consul doute. »" },
        { s: "De bediende zoekt het consulaat voor het paspoort van zijn meester.", juist: true, uitleg: "« pour faire viser le passeport de son maître »" }
      ],
      woordzoeken: [["de haven", "port", "le port"], ["de dief", "le voleur", "voleur"], ["een beloning", "une belle récompense", "récompense", "une récompense"], ["eerlijke mensen", "d'honnêtes gens", "honnêtes gens"]],
      schrijf: {
        opdracht: "Jij bent Fix. Schrijf een kort telegram/bericht aan de politie in Londen (5–6 zinnen): waar ben je, wie verdenk je, waarom, en wat heb je nodig?",
        hulp: ["Je suis à Suez.", "J'ai trouvé le voleur : il s'appelle …", "Je le reconnais grâce à …", "Il voyage vers …", "Envoyez-moi … (un mandat d'arrêt = arrestatiebevel)"],
        min: 50
      }
    },
    {
      id: "oef_henrietta", img: "img/foto/ve_illu_34.jpg", imgCredit: "Alphonse de Neuville / Léon Benett (1872) · Public domain", oefen: true, level: "B1", emoji: "🔥",
      auteur: "Naar: Jules Verne, Le Tour du monde en quatre-vingts jours, chap. XXXIII — vereenvoudigd",
      titleFr: "Phileas Fogg brûle son bateau", titleNl: "Phileas Fogg verbrandt zijn schip",
      predict: { scenario: "Fogg steekt de Atlantische Oceaan over op het stoomschip de Henrietta. Hij moet op tijd in Londen zijn, maar de steenkool raakt op.", v: "Wat kan Fogg doen als er geen brandstof meer is, midden op zee?" },
      lines: [
        { fr: "Sur l'océan Atlantique, la Henrietta avance à toute vapeur vers l'Angleterre.", w: [["avance", "vaart vooruit"], ["à toute vapeur", "op volle kracht (stoom)"]] },
        { fr: "Un jour, le mécanicien annonce une mauvaise nouvelle : il n'y aura bientôt plus de charbon.", w: [["le mécanicien", "de machinist"], ["une mauvaise nouvelle", "slecht nieuws"], ["le charbon", "de steenkool"]] },
        { fr: "Fogg reste calme : « Continuez à chauffer jusqu'au dernier morceau. »", w: [["reste calme", "blijft kalm"], ["chauffer", "stoken"], ["le dernier morceau", "het laatste stuk"]] },
        { fr: "Puis il fait venir le capitaine Speedy, très en colère d'être prisonnier sur son propre bateau.", w: [["en colère", "boos"], ["prisonnier", "gevangen"], ["propre", "eigen"]] },
        { fr: "« Je veux vous acheter votre bateau, dit Fogg, parce que je vais être obligé de le brûler. »", w: [["acheter", "kopen"], ["être obligé de", "moeten, gedwongen zijn"], ["brûler", "verbranden"]] },
        { fr: "Il propose soixante mille dollars, plus que le bateau ne vaut. Speedy accepte tout de suite.", w: [["propose", "biedt aan"], ["vaut", "waard is"], ["accepte", "accepteert"], ["tout de suite", "meteen"]] },
        { fr: "Alors Fogg ordonne aux marins de démolir tout ce qui est en bois et de le jeter dans le feu.", w: [["ordonne", "beveelt"], ["les marins", "de matrozen"], ["démolir", "afbreken"], ["en bois", "van hout"], ["le feu", "het vuur"]] },
        { fr: "Les cabines, les mâts, le pont : tout le bateau disparaît dans les machines.", w: [["les mâts", "de masten"], ["le pont", "het dek"], ["disparaît", "verdwijnt"]] },
        { fr: "À la fin, il ne reste presque que la coque en fer… mais la Henrietta arrive en vue de l'Irlande.", w: [["il ne reste que", "er blijft alleen over"], ["la coque en fer", "de ijzeren romp"], ["en vue de", "in zicht van"]] }
      ],
      moral: { fr: "Pour gagner son pari, Fogg est prêt à tout sacrifier, même un bateau entier.", nl: "Om zijn weddenschap te winnen wil Fogg alles opofferen, zelfs een heel schip." },
      vocab: [["le charbon", "de steenkool"], ["rester calme", "kalm blijven"], ["être obligé de", "moeten"], ["brûler", "verbranden"], ["démolir", "afbreken"], ["disparaître", "verdwijnen"]],
      quiz: [
        { q: "Wat is het probleem op de Henrietta?", options: ["De steenkool raakt op", "Er is een storm", "Het schip lekt"], answer: 0, explain: "« il n'y aura bientôt plus de charbon »" },
        { q: "Waarom koopt Fogg het schip?", options: ["Omdat hij het moet verbranden als brandstof", "Omdat hij kapitein wil worden", "Omdat Speedy het wilde verkopen"], answer: 0, explain: "« je vais être obligé de le brûler »" },
        { q: "Wat blijft er uiteindelijk over van het schip?", options: ["Bijna alleen de ijzeren romp", "Het hele schip", "Alleen de masten"], answer: 0, explain: "« il ne reste presque que la coque en fer »" }
      ],
      waarOnwaar: [
        { s: "Fogg raakt in paniek door het slechte nieuws.", juist: false, uitleg: "« Fogg reste calme. »" },
        { s: "Kapitein Speedy is boos omdat hij gevangen zit op zijn eigen schip.", juist: true, uitleg: "« très en colère d'être prisonnier sur son propre bateau »" },
        { s: "Fogg biedt minder dan het schip waard is.", juist: false, uitleg: "Hij biedt « plus que le bateau ne vaut »." },
        { s: "De matrozen gooien al het hout in het vuur.", juist: true, uitleg: "« démolir tout ce qui est en bois et de le jeter dans le feu »" }
      ],
      woordzoeken: [["de steenkool", "charbon", "le charbon"], ["verbranden", "brûler"], ["meteen", "tout de suite"], ["de ijzeren romp", "la coque en fer", "coque en fer"]],
      schrijf: {
        opdracht: "Jij bent kapitein Speedy. Schrijf in je logboek (5–6 zinnen): wat is er vandaag gebeurd, wat vind je van Fogg, en wat ga je doen met het geld?",
        hulp: ["Aujourd'hui, monsieur Fogg …", "D'abord, j'étais en colère parce que …", "Puis il m'a proposé …", "Mon bateau a disparu dans …", "Avec cet argent, je vais …"],
        min: 50
      }
    }
  ];

  /* ================================================================ PROUST */
  OEF.proust = [
    {
      id: "oef_eglise", img: "img/foto/pr_illiers_kerk.jpg", imgCredit: "Illiers-Combray met de kerk Saint-Jacques — Oxxo · CC BY-SA 3.0", oefen: true, level: "A1", emoji: "⛪",
      auteur: "Naar: Marcel Proust, Du côté de chez Swann, « Combray » II (de kerk van Combray) — vereenvoudigd",
      titleFr: "Combray, de loin", titleNl: "Combray, van ver",
      predict: { scenario: "Elk jaar met Pasen gaat de jongen met zijn familie met de trein naar het dorpje Combray. Wat ziet hij als eerste uit het raam?", v: "Wat zie jij als eerste als je in jouw dorp of stad aankomt?" },
      lines: [
        { fr: "Chaque année, à Pâques, la famille va à Combray.", w: [["chaque année", "elk jaar"], ["Pâques", "Pasen"]] },
        { fr: "Elle prend le train.", w: [["prend", "neemt"]] },
        { fr: "De loin, on ne voit pas la ville.", w: [["de loin", "van ver"], ["on ne voit pas", "je ziet niet"]] },
        { fr: "On voit seulement l'église.", w: [["seulement", "alleen"], ["l'église", "de kerk"]] },
        { fr: "Le clocher est haut et noir.", w: [["le clocher", "de kerktoren"], ["haut", "hoog"]] },
        { fr: "Les petites maisons grises sont autour de l'église.", w: [["gris(es)", "grijs"], ["autour de", "rondom"]] },
        { fr: "Elles sont comme des moutons autour de la bergère.", w: [["les moutons", "de schapen"], ["la bergère", "de herderin"]] }
      ],
      moral: { fr: "Pour l'enfant, l'église, c'est tout Combray.", nl: "Voor het kind is de kerk heel Combray." },
      vocab: [["chaque année", "elk jaar"], ["de loin", "van ver"], ["l'église", "de kerk"], ["le clocher", "de kerktoren"], ["autour de", "rondom"], ["le mouton", "het schaap"]],
      quiz: [
        { q: "Wanneer gaat de familie naar Combray?", options: ["Met Pasen", "Met Kerst", "In de zomer"], answer: 0, explain: "« Chaque année, à Pâques »" },
        { q: "Wat zie je van ver?", options: ["Alleen de kerk", "De hele stad", "Het station"], answer: 0, explain: "« On voit seulement l'église. »" },
        { q: "Waar lijken de huizen op?", options: ["Op schapen rond een herderin", "Op soldaten", "Op bomen"], answer: 0, explain: "« comme des moutons autour de la bergère »" }
      ],
      waarOnwaar: [
        { s: "De familie gaat met de auto.", juist: false, uitleg: "« Elle prend le train. »" },
        { s: "De kerktoren is hoog.", juist: true, uitleg: "« Le clocher est haut et noir. »" },
        { s: "De huizen zijn groot en wit.", juist: false, uitleg: "Ze zijn « petites » en « grises »." },
        { s: "De huizen staan rondom de kerk.", juist: true, uitleg: "« autour de l'église »" }
      ],
      woordzoeken: [["de kerk", "l'église", "église"], ["van ver", "de loin"], ["de kerktoren", "le clocher", "clocher"], ["de schapen", "moutons", "des moutons"]],
      schrijf: {
        opdracht: "Beschrijf jouw dorp of stad van ver in 3 zinnen in het Frans: wat zie je als eerste?",
        hulp: ["De loin, je vois …", "C'est grand / petit / haut.", "Autour, il y a …"],
        min: 15
      }
    },
    {
      id: "oef_leonie", img: "img/foto/pr_leonie_keuken.jpg", imgCredit: "Het huis van tante Léonie — Tristram5 · CC BY-SA 4.0", oefen: true, level: "A2", emoji: "🪟",
      auteur: "Naar: Marcel Proust, Du côté de chez Swann, « Combray » II (tante Léonie) — vereenvoudigd",
      titleFr: "Tante Léonie à sa fenêtre", titleNl: "Tante Léonie bij haar raam",
      predict: { scenario: "De oude tante Léonie komt nooit meer uit bed. Toch weet ze alles wat er in het dorp gebeurt.", v: "Hoe kan iemand die nooit buiten komt alles weten?" },
      lines: [
        { fr: "Depuis la mort de son mari, tante Léonie ne quitte plus sa chambre.", w: [["depuis", "sinds"], ["la mort", "de dood"], ["le mari", "de man (echtgenoot)"], ["ne quitte plus", "verlaat niet meer"]] },
        { fr: "Elle reste dans son lit, près de la fenêtre.", w: [["reste", "blijft"], ["près de", "dichtbij"], ["la fenêtre", "het raam"]] },
        { fr: "De là, elle regarde la rue Saint-Jacques toute la journée.", w: [["de là", "vandaar"], ["toute la journée", "de hele dag"]] },
        { fr: "Elle connaît tous les habitants de Combray, et même leurs chiens.", w: [["connaît", "kent"], ["les habitants", "de inwoners"], ["même", "zelfs"]] },
        { fr: "Un jour, elle voit passer un chien qu'elle ne connaît pas.", w: [["voit passer", "ziet voorbijkomen"]] },
        { fr: "C'est un grand problème ! Elle ne pense qu'à ça.", w: [["elle ne pense qu'à ça", "ze denkt alleen daaraan"]] },
        { fr: "Elle appelle Françoise, sa servante : « À qui est ce chien ? »", w: [["appelle", "roept"], ["la servante", "de dienstbode"], ["à qui", "van wie"]] },
        { fr: "Françoise va chercher la réponse dans le village. Tante Léonie est enfin tranquille.", w: [["va chercher", "gaat zoeken"], ["la réponse", "het antwoord"], ["enfin", "eindelijk"], ["tranquille", "gerust"]] }
      ],
      moral: { fr: "Dans un petit village, le moindre détail devient un grand événement.", nl: "In een klein dorp wordt het kleinste detail een grote gebeurtenis." },
      vocab: [["depuis", "sinds"], ["la fenêtre", "het raam"], ["toute la journée", "de hele dag"], ["connaître", "kennen"], ["les habitants", "de inwoners"], ["la réponse", "het antwoord"]],
      quiz: [
        { q: "Waarom komt tante Léonie haar kamer niet meer uit?", options: ["Sinds de dood van haar man", "Omdat ze ziek is van de kou", "Omdat het regent"], answer: 0, explain: "« Depuis la mort de son mari… »" },
        { q: "Wat doet ze de hele dag?", options: ["Ze kijkt naar de straat", "Ze leest boeken", "Ze kookt"], answer: 0, explain: "« elle regarde la rue Saint-Jacques toute la journée »" },
        { q: "Waarom is de hond een ‘groot probleem’?", options: ["Ze kent hem niet", "Hij blaft de hele nacht", "Hij bijt"], answer: 0, explain: "« un chien qu'elle ne connaît pas »" }
      ],
      waarOnwaar: [
        { s: "Het bed van tante Léonie staat bij het raam.", juist: true, uitleg: "« près de la fenêtre »" },
        { s: "Tante Léonie kent bijna niemand in Combray.", juist: false, uitleg: "Ze kent « tous les habitants », zelfs hun honden." },
        { s: "Françoise is de dochter van tante Léonie.", juist: false, uitleg: "Françoise is « sa servante »: haar dienstbode." },
        { s: "Françoise gaat in het dorp het antwoord zoeken.", juist: true, uitleg: "« Françoise va chercher la réponse dans le village. »" }
      ],
      woordzoeken: [["het raam", "la fenêtre", "fenêtre"], ["de hele dag", "toute la journée"], ["de inwoners", "habitants", "les habitants"], ["eindelijk", "enfin"]],
      schrijf: {
        opdracht: "Kijk (in gedachten) uit jouw raam. Schrijf 4 zinnen in het Frans: wat zie je, wie komt er voorbij, en wat vind je daarvan?",
        hulp: ["De ma fenêtre, je vois …", "Un homme / une femme passe avec …", "Je connais / je ne connais pas …", "C'est bizarre / normal, parce que …"],
        min: 25
      }
    },
    {
      id: "oef_aubepines", img: "img/foto/pr_aubepines.jpg", imgCredit: "Bloeiende meidoorn — Ввласенко · CC BY-SA 3.0", oefen: true, level: "B1", emoji: "🌸",
      auteur: "Naar: Marcel Proust, Du côté de chez Swann, « Combray » II (de meidoorns) — vereenvoudigd",
      titleFr: "Les aubépines", titleNl: "De meidoorns",
      predict: { scenario: "Op een wandeling langs het landgoed van meneer Swann blijft de jongen staan bij een haag vol bloeiende meidoorns. Hij kan er niet genoeg van krijgen.", v: "Heb jij ooit iets moois gezien of geroken dat je niet in woorden kon vangen?" },
      lines: [
        { fr: "Sur le chemin qui mène chez M. Swann, il y a une haie pleine d'aubépines en fleurs.", w: [["le chemin", "het pad"], ["mène", "leidt"], ["une haie", "een haag"], ["les aubépines", "de meidoorns"], ["en fleurs", "in bloei"]] },
        { fr: "Leur parfum est doux et lourd, comme dans l'église au mois de mai, où il y a aussi des aubépines sur l'autel.", w: [["le parfum", "de geur"], ["doux", "zacht, zoet"], ["lourd", "zwaar"], ["l'autel", "het altaar"]] },
        { fr: "Le garçon reste longtemps devant les fleurs ; il les respire, il les regarde encore et encore.", w: [["longtemps", "lang"], ["respire", "ademt in, ruikt"]] },
        { fr: "Il voudrait comprendre pourquoi elles lui donnent tant de joie.", w: [["il voudrait", "hij zou willen"], ["tant de", "zoveel"], ["la joie", "de vreugde"]] },
        { fr: "Mais plus il regarde, moins il comprend : le sentiment ne devient pas plus clair.", w: [["plus … moins", "hoe meer … hoe minder"], ["le sentiment", "het gevoel"], ["clair", "duidelijk"]] },
        { fr: "Il cache ses yeux avec ses mains pour les voir ensuite comme pour la première fois.", w: [["cache", "bedekt, verbergt"], ["ensuite", "daarna"], ["la première fois", "de eerste keer"]] },
        { fr: "Alors son grand-père lui montre une autre aubépine, rose cette fois, encore plus belle.", w: [["le grand-père", "de opa"], ["montre", "laat zien"], ["cette fois", "deze keer"]] },
        { fr: "Derrière la haie, dans le parc, une petite fille aux cheveux roux le regarde.", w: [["derrière", "achter"], ["les cheveux roux", "het rossige haar"]] },
        { fr: "C'est Gilberte, la fille de Swann ; il ne l'oubliera jamais.", w: [["la fille", "de dochter"], ["il ne l'oubliera jamais", "hij zal haar nooit vergeten"]] }
      ],
      moral: { fr: "Une émotion forte est difficile à expliquer : plus on la cherche, plus elle échappe.", nl: "Een sterke emotie is moeilijk uit te leggen: hoe meer je haar zoekt, hoe meer ze ontsnapt." },
      vocab: [["une haie", "een haag"], ["le parfum", "de geur"], ["longtemps", "lang"], ["la joie", "de vreugde"], ["le sentiment", "het gevoel"], ["oublier", "vergeten"]],
      quiz: [
        { q: "Waaraan doet de geur van de meidoorns denken?", options: ["Aan de kerk in de maand mei", "Aan de keuken van Françoise", "Aan de zee"], answer: 0, explain: "« comme dans l'église au mois de mai »" },
        { q: "Wat gebeurt er hoe langer hij kijkt?", options: ["Hij begrijpt zijn gevoel steeds minder", "Hij gaat zich vervelen", "Hij begrijpt alles"], answer: 0, explain: "« plus il regarde, moins il comprend »" },
        { q: "Wie ziet hij achter de haag?", options: ["Gilberte, de dochter van Swann", "Tante Léonie", "Zijn moeder"], answer: 0, explain: "« C'est Gilberte, la fille de Swann. »" }
      ],
      waarOnwaar: [
        { s: "De haag staat op het pad naar het huis van Swann.", juist: true, uitleg: "« Sur le chemin qui mène chez M. Swann »" },
        { s: "De jongen loopt snel door.", juist: false, uitleg: "« Le garçon reste longtemps devant les fleurs. »" },
        { s: "Zijn opa laat hem een roze meidoorn zien.", juist: true, uitleg: "« une autre aubépine, rose cette fois »" },
        { s: "Het meisje heeft zwart haar.", juist: false, uitleg: "Ze heeft « les cheveux roux »." }
      ],
      woordzoeken: [["een haag", "une haie", "haie"], ["de geur", "leur parfum", "parfum", "le parfum"], ["het gevoel", "le sentiment", "sentiment"], ["achter", "derrière"]],
      schrijf: {
        opdracht: "Beschrijf in 5–6 zinnen in het Frans een plek, bloem, geur of geluid die jou blij maakt. Probeer, net als Proust, uit te leggen wát je voelt — en waarom dat moeilijk is.",
        hulp: ["Quand je sens / vois / entends …, je …", "Cela me fait penser à …", "Je voudrais comprendre pourquoi …", "Plus je …, moins je …", "Je ne l'oublierai jamais."],
        min: 50
      }
    },
    {
      id: "oef_clochers", img: "img/foto/pr_pre_catelan.jpg", imgCredit: "Het pad naar « Tansonville », Illiers-Combray — Le Passant · CC BY-SA 4.0", oefen: true, level: "B1", emoji: "🐔",
      auteur: "Naar: Marcel Proust, Du côté de chez Swann, « Combray » II (de torens van Martinville) — vereenvoudigd",
      titleFr: "Les clochers de Martinville", titleNl: "De torens van Martinville",
      predict: { scenario: "De jongen droomt ervan schrijver te worden, maar hij heeft nooit een idee. Op een dag rijdt hij in de koets van de dokter en ziet hij in de verte drie kerktorens.", v: "Waar krijg jij je beste ideeën: op de fiets, onder de douche, in de trein…?" },
      lines: [
        { fr: "Le garçon rêve de devenir écrivain, mais il pense qu'il n'a aucun talent.", w: [["rêve de", "droomt ervan"], ["devenir", "worden"], ["un écrivain", "een schrijver"], ["aucun talent", "geen enkel talent"]] },
        { fr: "Un soir, il est assis à côté du cocher, dans la voiture du docteur Percepied.", w: [["est assis", "zit"], ["à côté de", "naast"], ["le cocher", "de koetsier"], ["la voiture", "het rijtuig"]] },
        { fr: "Au loin, il aperçoit les deux clochers de Martinville, puis un troisième, celui de Vieuxvicq.", w: [["au loin", "in de verte"], ["aperçoit", "ziet, ontwaart"], ["un troisième", "een derde"]] },
        { fr: "Avec les virages de la route, les clochers semblent bouger et changer de place.", w: [["les virages", "de bochten"], ["semblent", "lijken"], ["bouger", "bewegen"]] },
        { fr: "Il sent qu'il y a quelque chose de caché derrière ces formes, quelque chose qu'il doit trouver.", w: [["il sent", "hij voelt"], ["quelque chose de caché", "iets verborgens"], ["les formes", "de vormen"]] },
        { fr: "Il demande un crayon et du papier au docteur et, malgré les secousses de la voiture, il écrit un petit texte.", w: [["un crayon", "een potlood"], ["malgré", "ondanks"], ["les secousses", "het schudden, de schokken"]] },
        { fr: "Pour la première fois, les mots viennent facilement.", w: [["les mots", "de woorden"], ["facilement", "makkelijk"]] },
        { fr: "Quand il a fini, il est si heureux qu'il se met à chanter à tue-tête,", w: [["si heureux", "zo blij"], ["se met à", "begint te"], ["à tue-tête", "keihard, uit volle borst"]] },
        { fr: "comme une poule qui vient de pondre un œuf.", w: [["une poule", "een kip"], ["vient de pondre", "heeft net gelegd"], ["un œuf", "een ei"]] }
      ],
      moral: { fr: "L'inspiration arrive souvent quand on regarde le monde avec attention.", nl: "Inspiratie komt vaak als je aandachtig naar de wereld kijkt." },
      vocab: [["un écrivain", "een schrijver"], ["au loin", "in de verte"], ["bouger", "bewegen"], ["caché", "verborgen"], ["malgré", "ondanks"], ["facilement", "makkelijk"]],
      quiz: [
        { q: "Waarom lijken de torens te bewegen?", options: ["Door de bochten in de weg", "Door de wind", "Omdat hij moe is"], answer: 0, explain: "« Avec les virages de la route, les clochers semblent bouger. »" },
        { q: "Wat doet de jongen met het potlood en papier?", options: ["Hij schrijft een korte tekst", "Hij tekent de torens", "Hij schrijft een brief aan Gilberte"], answer: 0, explain: "« il écrit un petit texte »" },
        { q: "Waarmee vergelijkt hij zichzelf als hij klaar is?", options: ["Met een kip die net een ei heeft gelegd", "Met een vogel die vliegt", "Met een koning"], answer: 0, explain: "« comme une poule qui vient de pondre un œuf »" }
      ],
      waarOnwaar: [
        { s: "De jongen denkt eerst dat hij veel talent heeft.", juist: false, uitleg: "« il pense qu'il n'a aucun talent »" },
        { s: "Hij ziet in totaal drie torens.", juist: true, uitleg: "Twee van Martinville en « un troisième, celui de Vieuxvicq »." },
        { s: "Hij wacht tot hij thuis is om te schrijven.", juist: false, uitleg: "Hij schrijft in het rijtuig, « malgré les secousses »." },
        { s: "Voor het eerst komen de woorden makkelijk.", juist: true, uitleg: "« Pour la première fois, les mots viennent facilement. »" }
      ],
      woordzoeken: [["een schrijver", "écrivain", "un écrivain"], ["in de verte", "au loin"], ["ondanks", "malgré"], ["een kip", "une poule", "poule"]],
      schrijf: {
        opdracht: "Doe wat de jongen deed: kijk uit een raam (bus, trein, klas) en schrijf in 5–6 zinnen in het Frans wat je ziet bewegen en veranderen. Hoe voelde het om te schrijven?",
        hulp: ["Par la fenêtre, j'aperçois …", "Au loin, il y a …", "Avec …, … semble bouger.", "J'ai l'impression que …", "Après avoir écrit, je suis …"],
        min: 50
      }
    }
  ];

  /* ================================================================ MONTESQUIEU */
  OEF.montesquieu = [
    {
      id: "oef_cafe", img: "img/foto/mo_procope.jpg", imgCredit: "Le Procope, Parijs — Jean-Marie Hullot · CC BY-SA 2.0", oefen: true, level: "A1", emoji: "☕",
      auteur: "Naar: Montesquieu, Lettres persanes, lettre XXXVI — vereenvoudigd",
      titleFr: "Les cafés de Paris", titleNl: "De cafés van Parijs",
      predict: { scenario: "De Perzische reiziger Usbek ontdekt in Parijs een nieuwe plek waar veel mensen samenkomen: het café.", v: "Wat doen mensen volgens jou in een café in 1713?" },
      lines: [
        { fr: "À Paris, on boit beaucoup de café.", w: [["on boit", "men drinkt"], ["beaucoup de", "veel"]] },
        { fr: "Il y a beaucoup de maisons de café.", w: [["une maison de café", "een koffiehuis"]] },
        { fr: "Dans ces maisons, les gens parlent.", w: [["les gens", "de mensen"], ["parlent", "praten"]] },
        { fr: "Ils lisent aussi les nouvelles.", w: [["lisent", "lezen"], ["les nouvelles", "het nieuws"]] },
        { fr: "Dans un café, le café est très spécial.", w: [["spécial", "bijzonder"]] },
        { fr: "On dit que, quand on le boit, on a plus d'esprit !", w: [["on dit que", "men zegt dat"], ["l'esprit", "de geest, het verstand"]] },
        { fr: "Quand les gens sortent, ils pensent qu'ils sont très intelligents.", w: [["sortent", "gaan naar buiten"], ["intelligents", "slim"]] }
      ],
      moral: { fr: "Usbek se moque des Parisiens qui se croient intelligents au café.", nl: "Usbek lacht om de Parijzenaars die zich in het café heel slim voelen." },
      vocab: [["boire", "drinken"], ["le café", "de koffie / het café"], ["les gens", "de mensen"], ["parler", "praten"], ["les nouvelles", "het nieuws"], ["intelligent", "slim"]],
      quiz: [
        { q: "Wat doen de mensen in de koffiehuizen?", options: ["Praten en het nieuws lezen", "Slapen", "Dansen"], answer: 0, explain: "« les gens parlent. Ils lisent aussi les nouvelles. »" },
        { q: "Wat is er bijzonder aan één café?", options: ["De koffie zou je slimmer maken", "De koffie is gratis", "Er is geen koffie"], answer: 0, explain: "« quand on le boit, on a plus d'esprit »" },
        { q: "Wat denken de mensen als ze naar buiten gaan?", options: ["Dat ze heel slim zijn", "Dat ze moe zijn", "Dat ze te veel betaald hebben"], answer: 0, explain: "« ils pensent qu'ils sont très intelligents »" }
      ],
      waarOnwaar: [
        { s: "In Parijs drinkt men weinig koffie.", juist: false, uitleg: "« on boit beaucoup de café »" },
        { s: "In de koffiehuizen lezen mensen het nieuws.", juist: true, uitleg: "« Ils lisent aussi les nouvelles. »" },
        { s: "Usbek zegt dat de koffie je echt slimmer maakt.", juist: false, uitleg: "« On dit que… » — hij lacht erom." },
        { s: "In de koffiehuizen praten de mensen.", juist: true, uitleg: "« les gens parlent »" }
      ],
      woordzoeken: [["de mensen", "les gens", "gens"], ["het nieuws", "les nouvelles", "nouvelles"], ["men zegt dat", "on dit que"], ["slim", "intelligents", "intelligent"]],
      schrijf: {
        opdracht: "Beschrijf jouw favoriete plek om met vrienden te zijn in 3 zinnen in het Frans.",
        hulp: ["J'aime aller à …", "Là, on parle / on mange / on joue …", "C'est super, parce que …"],
        min: 15
      }
    },
    {
      id: "oef_theatre", img: "img/foto/mo_martin_p_92_93.jpg", imgCredit: "Charles Martin, illustratie bij de Lettres persanes · Public domain", oefen: true, level: "A2", emoji: "🎭",
      auteur: "Naar: Montesquieu, Lettres persanes, lettre XXVIII — vereenvoudigd",
      titleFr: "Rica au théâtre", titleNl: "Rica in het theater",
      predict: { scenario: "De Pers Rica gaat voor het eerst naar het theater in Parijs. Maar hij weet niet goed waar hij moet kijken…", v: "Wat zou een buitenlander vreemd vinden aan een voorstelling of een concert bij ons?" },
      lines: [
        { fr: "Hier, je suis allé au théâtre pour la première fois.", w: [["hier", "gisteren"], ["je suis allé", "ik ben gegaan"], ["la première fois", "de eerste keer"]] },
        { fr: "C'est une grande salle, et sur la scène, des acteurs jouent une pièce.", w: [["la salle", "de zaal"], ["la scène", "het toneel"], ["une pièce", "een toneelstuk"]] },
        { fr: "Mais personne ne les regarde vraiment !", w: [["personne ne", "niemand"], ["vraiment", "echt"]] },
        { fr: "Sur les côtés, dans les loges, des hommes et des femmes se font des signes.", w: [["les côtés", "de zijkanten"], ["les loges", "de loges (kleine balkons)"], ["se font des signes", "geven elkaar tekens"]] },
        { fr: "Ils jouent leur propre petite comédie, sans parler.", w: [["leur propre", "hun eigen"], ["sans parler", "zonder te praten"]] },
        { fr: "En bas, des gens debout se moquent des acteurs.", w: [["en bas", "beneden"], ["debout", "staand"], ["se moquent de", "lachen … uit"]] },
        { fr: "Et les acteurs rient des gens d'en bas !", w: [["rient", "lachen"]] },
        { fr: "Je ne sais plus qui est l'acteur et qui est le spectateur.", w: [["je ne sais plus", "ik weet niet meer"], ["le spectateur", "de toeschouwer"]] }
      ],
      moral: { fr: "À Paris, les spectateurs veulent être vus, comme les acteurs.", nl: "In Parijs willen de toeschouwers gezien worden, net als de acteurs." },
      vocab: [["la salle", "de zaal"], ["la scène", "het toneel"], ["la loge", "de loge"], ["se moquer de", "uitlachen"], ["debout", "staand"], ["le spectateur", "de toeschouwer"]],
      quiz: [
        { q: "Wat is vreemd volgens Rica?", options: ["Niemand kijkt echt naar de acteurs", "De acteurs spreken Perzisch", "Het theater is leeg"], answer: 0, explain: "« Mais personne ne les regarde vraiment ! »" },
        { q: "Wat doen de mensen in de loges?", options: ["Ze geven elkaar tekens, zonder te praten", "Ze slapen", "Ze zingen mee"], answer: 0, explain: "« des hommes et des femmes se font des signes »" },
        { q: "Wat is Rica's conclusie?", options: ["Hij weet niet meer wie acteur en wie toeschouwer is", "Hij wil zelf acteur worden", "Hij vindt het stuk saai"], answer: 0, explain: "« Je ne sais plus qui est l'acteur et qui est le spectateur. »" }
      ],
      waarOnwaar: [
        { s: "Rica is al vaak naar het theater geweest.", juist: false, uitleg: "« pour la première fois »" },
        { s: "Beneden staan de mensen.", juist: true, uitleg: "« En bas, des gens debout »" },
        { s: "De mensen beneden lachen de acteurs uit.", juist: true, uitleg: "« se moquent des acteurs »" },
        { s: "In de loges praten de mensen hard.", juist: false, uitleg: "Ze doen het « sans parler »." }
      ],
      woordzoeken: [["gisteren", "hier"], ["het toneel", "la scène", "scène"], ["staand", "debout"], ["de toeschouwer", "le spectateur", "spectateur"]],
      schrijf: {
        opdracht: "Jij bent Rica. Je gaat naar een voetbalwedstrijd, concert of bioscoop van nu. Schrijf 4 zinnen in het Frans: wat zie je en wat vind je vreemd?",
        hulp: ["Hier, je suis allé(e) à …", "Les gens …", "Personne ne …", "C'est bizarre, parce que …"],
        min: 25
      }
    },
    {
      id: "oef_decisionnaire", img: "img/foto/mo_salon.jpg", imgCredit: "A.C.G. Lemonnier, het salon van Madame Geoffrin (1812) · Public domain", oefen: true, level: "B1", emoji: "🤓",
      auteur: "Naar: Montesquieu, Lettres persanes, lettre LXXII — vereenvoudigd",
      titleFr: "L'homme qui savait tout", titleNl: "De man die alles wist",
      predict: { scenario: "Rica is op een feestje in Parijs. Daar ontmoet hij een man die over alles een mening heeft — zelfs over Perzië, waar Rica zelf vandaan komt.", v: "Ken jij iemand die overal alles van denkt te weten? Hoe reageer jij dan?" },
      lines: [
        { fr: "L'autre jour, dans une soirée, j'ai rencontré un homme très content de lui.", w: [["l'autre jour", "laatst"], ["une soirée", "een avond, feestje"], ["content de lui", "tevreden over zichzelf"]] },
        { fr: "En un quart d'heure, il a décidé trois questions de morale, quatre problèmes d'histoire et cinq points de physique.", w: [["un quart d'heure", "een kwartier"], ["a décidé", "heeft beslist"], ["la morale", "de moraal"], ["la physique", "de natuurkunde"]] },
        { fr: "Je n'ai jamais vu quelqu'un qui doute aussi peu.", w: [["quelqu'un", "iemand"], ["douter", "twijfelen"], ["aussi peu", "zo weinig"]] },
        { fr: "On a laissé les sciences et on a parlé des nouvelles du jour : il savait tout.", w: [["a laissé", "heeft gelaten"], ["les nouvelles du jour", "het nieuws van de dag"]] },
        { fr: "Alors j'ai voulu l'attraper : je lui ai parlé de la Perse, mon pays.", w: [["attraper", "betrappen, vangen"], ["mon pays", "mijn land"]] },
        { fr: "Après quatre mots, il m'a contredit deux fois, parce qu'il avait lu des livres de voyageurs.", w: [["il m'a contredit", "hij sprak me tegen"], ["deux fois", "twee keer"], ["les voyageurs", "de reizigers"]] },
        { fr: "« Bon Dieu ! ai-je pensé, il va bientôt connaître les rues d'Ispahan mieux que moi ! »", w: [["Bon Dieu", "Goeie god"], ["connaître", "kennen"], ["mieux que moi", "beter dan ik"]] },
        { fr: "J'ai décidé de me taire et de le laisser parler.", w: [["me taire", "zwijgen"], ["laisser parler", "laten praten"]] },
        { fr: "Il parle encore, je crois.", w: [["encore", "nog steeds"], ["je crois", "denk ik"]] }
      ],
      moral: { fr: "Celui qui croit tout savoir n'écoute jamais les autres.", nl: "Wie denkt alles te weten, luistert nooit naar anderen." },
      vocab: [["content de soi", "tevreden over zichzelf"], ["douter", "twijfelen"], ["contredire", "tegenspreken"], ["mieux que", "beter dan"], ["se taire", "zwijgen"], ["un quart d'heure", "een kwartier"]],
      quiz: [
        { q: "Wat is grappig aan de man?", options: ["Hij beslist over alles, zonder ooit te twijfelen", "Hij zegt niets", "Hij is verlegen"], answer: 0, explain: "« Je n'ai jamais vu quelqu'un qui doute aussi peu. »" },
        { q: "Hoe probeert Rica hem te betrappen?", options: ["Hij praat over Perzië, zijn eigen land", "Hij stelt een rekenvraag", "Hij vraagt naar zijn naam"], answer: 0, explain: "« je lui ai parlé de la Perse, mon pays »" },
        { q: "Wat doet Rica uiteindelijk?", options: ["Hij zwijgt en laat de man praten", "Hij wordt boos", "Hij gaat weg"], answer: 0, explain: "« J'ai décidé de me taire. »" }
      ],
      waarOnwaar: [
        { s: "De man is erg tevreden over zichzelf.", juist: true, uitleg: "« un homme très content de lui »" },
        { s: "De man is zelf in Perzië geweest.", juist: false, uitleg: "Hij heeft alleen « des livres de voyageurs » gelezen." },
        { s: "De man spreekt Rica twee keer tegen.", juist: true, uitleg: "« il m'a contredit deux fois »" },
        { s: "Rica wint de discussie.", juist: false, uitleg: "Hij zwijgt en laat de man praten." }
      ],
      woordzoeken: [["een kwartier", "un quart d'heure", "quart d'heure"], ["twijfelen", "doute", "douter"], ["beter dan ik", "mieux que moi"], ["zwijgen", "me taire", "taire"]],
      schrijf: {
        opdracht: "Schrijf een korte ‘lettre persane’ (5–6 zinnen) over een moderne ‘alweter’: iemand online of op school die overal een mening over heeft. Wat zegt hij/zij, en hoe reageer jij?",
        hulp: ["L'autre jour, j'ai vu / lu …", "Il/Elle était très content(e) de lui/d'elle.", "En cinq minutes, il/elle a …", "Je lui ai parlé de …, mais …", "Alors, j'ai décidé de …"],
        min: 50
      }
    },
    {
      id: "oef_academie", img: "img/academie.jpg", imgCredit: "Het Institut de France, Parijs", oefen: true, level: "B1", emoji: "📚",
      auteur: "Naar: Montesquieu, Lettres persanes, lettre LXXIII — vereenvoudigd",
      titleFr: "L'Académie française", titleNl: "De Académie française",
      predict: { scenario: "De Académie française bestaat nog steeds: 40 leden die de Franse taal bewaken en een woordenboek maken. Rica kijkt er in 1715 met verbaasde ogen naar.", v: "Wat denk je: is het nuttig dat een groep mensen bepaalt hoe een taal moet zijn?" },
      lines: [
        { fr: "J'ai entendu parler d'une sorte de tribunal qu'on appelle l'Académie française.", w: [["j'ai entendu parler de", "ik heb gehoord van"], ["une sorte de", "een soort"], ["un tribunal", "een rechtbank"]] },
        { fr: "Pourtant, il n'y a pas de tribunal moins respecté dans le monde.", w: [["pourtant", "toch"], ["moins respecté", "minder gerespecteerd"]] },
        { fr: "Elle est formée de quarante personnes, et elle veut décider comment on doit parler le français.", w: [["est formée de", "bestaat uit"], ["quarante", "veertig"], ["décider", "beslissen"]] },
        { fr: "Mais le peuple ne l'écoute pas : chaque fois qu'elle fait une règle, les gens la cassent.", w: [["le peuple", "het volk"], ["une règle", "een regel"], ["cassent", "breken"]] },
        { fr: "Les membres se font sans cesse des compliments les uns aux autres.", w: [["les membres", "de leden"], ["sans cesse", "voortdurend"], ["les uns aux autres", "aan elkaar"]] },
        { fr: "Quand un nouveau membre arrive, il fait un long discours plein d'éloges.", w: [["un discours", "een toespraak"], ["les éloges", "de lofprijzingen"]] },
        { fr: "Depuis des années, ils travaillent à un dictionnaire.", w: [["depuis des années", "al jaren"], ["un dictionnaire", "een woordenboek"]] },
        { fr: "Mais ils avancent si lentement que les mots changent avant la fin de leur travail.", w: [["avancent", "schieten op"], ["si lentement", "zo langzaam"], ["changent", "veranderen"]] },
        { fr: "Rica se moque d'eux : la langue appartient à ceux qui la parlent.", w: [["se moque de", "lacht … uit"], ["appartient à", "behoort toe aan"]] }
      ],
      moral: { fr: "Une langue vit et change, même si quarante savants veulent la contrôler.", nl: "Een taal leeft en verandert, ook al willen veertig geleerden haar controleren." },
      vocab: [["un tribunal", "een rechtbank"], ["pourtant", "toch"], ["une règle", "een regel"], ["sans cesse", "voortdurend"], ["un dictionnaire", "een woordenboek"], ["lentement", "langzaam"]],
      quiz: [
        { q: "Uit hoeveel leden bestaat de Académie?", options: ["Veertig", "Vier", "Honderd"], answer: 0, explain: "« Elle est formée de quarante personnes. »" },
        { q: "Wat doet het volk met de regels van de Académie?", options: ["Het breekt ze", "Het leert ze uit het hoofd", "Het schrijft ze op"], answer: 0, explain: "« chaque fois qu'elle fait une règle, les gens la cassent »" },
        { q: "Waarom is het woordenboek een probleem?", options: ["Ze werken zo langzaam dat de woorden al veranderen", "Het is te dik", "Niemand kan het kopen"], answer: 0, explain: "« les mots changent avant la fin de leur travail »" }
      ],
      waarOnwaar: [
        { s: "Rica vindt de Académie heel gerespecteerd.", juist: false, uitleg: "« il n'y a pas de tribunal moins respecté »" },
        { s: "De leden maken elkaar voortdurend complimenten.", juist: true, uitleg: "« se font sans cesse des compliments »" },
        { s: "Een nieuw lid houdt een korte, kritische toespraak.", juist: false, uitleg: "Het is « un long discours plein d'éloges »." },
        { s: "Volgens Rica is de taal van de mensen die haar spreken.", juist: true, uitleg: "« la langue appartient à ceux qui la parlent »" }
      ],
      woordzoeken: [["een rechtbank", "tribunal", "un tribunal"], ["voortdurend", "sans cesse"], ["een woordenboek", "un dictionnaire", "dictionnaire"], ["zo langzaam", "si lentement"]],
      schrijf: {
        opdracht: "Moet er een ‘Académie’ voor het Nederlands zijn die bepaalt welke woorden (bv. Engelse woorden of straattaal) mogen? Geef je mening in 5–6 zinnen in het Frans, met minstens één argument en één voorbeeld.",
        hulp: ["À mon avis, …", "D'un côté, … ; de l'autre côté, …", "Par exemple, les jeunes disent « … ».", "La langue appartient à …", "C'est pourquoi je pense que …"],
        min: 50
      }
    }
  ];

  /* ---------- toevoegen aan de bestaande tekstenlijsten ---------- */
  if (typeof FABLES !== "undefined" && Array.isArray(FABLES)) {
    OEF.lafontaine.forEach(function (t) { if (!FABLES.some(function (x) { return x.id === t.id; })) FABLES.push(t); });
  }
  const P = window.THEMA_PAKKETTEN || {};
  ["verne", "proust", "montesquieu"].forEach(function (id) {
    if (!P[id]) return;
    P[id].texts = P[id].texts || [];
    OEF[id].forEach(function (t) { if (!P[id].texts.some(function (x) { return x.id === t.id; })) P[id].texts.push(t); });
  });
  window.OEFENTEKSTEN = OEF;
})();

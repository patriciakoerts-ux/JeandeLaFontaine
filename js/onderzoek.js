/* =========================================================================
   ONDERZOEK & LEERPROCES — ontwerponderzoek 3Hb
   « Hoe kan een didactisch ontwerp bijdragen aan het toegankelijk maken van
     Franse literatuur en cultuur voor leerlingen van 3Hb? »

   Alles wat hier gemeten wordt, is ook een stap in het leerproces van de leerling:
   de leerling ziet zijn eigen antwoorden en groei terug.

   Onderdelen (per ontwerpprincipe):
   P1/P5  Drie vragen na elke tekst: boodschap · tijd · eigen mening   (in de leesroutine)
   P2     Leesroutine: begonnen / fase / afgemaakt (wordt al bijgehouden)
   P3     Gebruikte hulp: makkelijkere versie, voorlezen, banque (automatisch) + zelfrapportage
   P4     Cultuurvraag aan het eind van elk cultuurhoofdstuk          (CULTUURVRAAG)
   P5     Gespreksvraag per hoofdstuk + verslag in de app             (GESPREK)
   P6     Eindtekst met cultuurdetail (check in de export)            (CULTUURWOORDEN)
   P7     Keuzes van de leerling in de export; ranglijst instelbaar per klas
   Begin- en eindmeting (vragenlijst uit de probleemanalyse): AAN/UIT per klas
   (Klaswerk → ⚙️ Instellingen).

   Zelf aanpassen? Verander de teksten hieronder. Verander de id's niet meer
   zodra leerlingen zijn begonnen.
   ========================================================================= */
(function () {
  "use strict";
  const SCHAAL_LABELS = ["helemaal oneens", "oneens", "neutraal", "eens", "helemaal eens"];
  function el(tag, attrs, kids) {
    const e = document.createElement(tag);
    Object.keys(attrs || {}).forEach((k) => { if (k === "text") e.textContent = attrs[k]; else if (k === "html") e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach((c) => { if (c) e.append(c); });
    return e;
  }
  function csvCel(v) {
    if (v === undefined || v === null) return "";
    const s = Array.isArray(v) ? v.join(", ") : String(v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function download(naam, tekst) {
    const blob = new Blob([tekst], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = naam; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  const filled = (v) => typeof v === "string" && v.trim().length >= 2;

  /* ---------------------------------------------------------------------
     KLASINSTELLINGEN (door de docent in Klaswerk → ⚙️ Instellingen)
     meting: begin- en eindvragenlijst aan/uit · ranglijst: "aan" | "anoniem" | "uit"
     --------------------------------------------------------------------- */
  const STANDAARD_INST = { meting: false, ranglijst: "aan", gesprek: true, voorspelling: true, galerij: true, docentFeedback: false };
  const Klasinst = {
    get: function (code) {
      if (!code) return Object.assign({}, STANDAARD_INST);
      try { return Object.assign({}, STANDAARD_INST, JSON.parse(localStorage.getItem("flf_inst_klas_" + code) || "{}")); } catch (e) { return Object.assign({}, STANDAARD_INST); }
    },
    refresh: async function (code) {
      if (!code || typeof firebase === "undefined" || !firebase.firestore) return Klasinst.get(code);
      try {
        const d = await firebase.firestore().collection("klasmateriaal").doc(code).get();
        const inst = Object.assign({}, STANDAARD_INST, (d.exists && d.data().instellingen) || {});
        localStorage.setItem("flf_inst_klas_" + code, JSON.stringify(inst));
        return inst;
      } catch (e) { return Klasinst.get(code); }
    }
  };

  /* ---------------------------------------------------------------------
     P1/P5 — drie vragen na elke tekst (in de evaluatiefase van de leesroutine)
     --------------------------------------------------------------------- */
  const TEKSTVRAGEN = [
    { k: "tijd", tekst: "In welke tijd is deze tekst geschreven? Waaraan merk je dat in de tekst?", ph: "De tekst komt uit … Dat merk ik aan …" },
    { k: "mening", tekst: "Wat vind jíj van de boodschap van deze tekst? Leg uit waarom.", ph: "Ik vind … omdat …" }
  ];
  // (de boodschap zelf vraagt de leesroutine al: « Wat is de kern/moraal? »)

  /* ---------------------------------------------------------------------
     P3 — gebruikte hulp: tellen + terugkoppeling aan de leerling
     --------------------------------------------------------------------- */
  const HULP_LABELS = { simpel: "🟢 makkelijkere versie", voorlezen: "🔊 voorlezen", banque: "📖 Banque de mots", woordhulp: "📖 woordhulp", schema: "🗺️ schema" };
  // zelfrapportage na het lezen wordt als volgnummer opgeslagen (zelfde lijst als READ_DONE_OPTS in de app)
  const DONE_OPTS = ["Sleutelfragmenten aangestreept", "Zelf een vraag bedacht", "Schema ingevuld", "Woordhulp gebruikt", "Laten voorlezen (🔊)", "Makkelijkere versie gelezen", "Doorgelezen als ik iets niet snapte"];
  function doneLabels(v) { return (v || []).map((x) => typeof x === "number" ? (DONE_OPTS[x] || String(x)) : x); }
  function hulpTerugblik(answers, fid) {
    const a = answers || {}, r = (k) => a["read:" + fid + ":" + k];
    const gedaan = doneLabels(r("gedaan"));
    const gebruikt = [];
    if (r("simpel")) gebruikt.push("de 🟢 makkelijkere versie");
    if (r("voorlezen")) gebruikt.push("🔊 voorlezen (" + r("voorlezen") + "×)");
    if (gedaan.indexOf("Woordhulp gebruikt") !== -1) gebruikt.push("de 📖 woordhulp");
    if (gedaan.indexOf("Schema ingevuld") !== -1) gebruikt.push("het 🗺️ schema");
    if (r("banque")) gebruikt.push("de 📖 Banque de mots (" + r("banque") + "×)");
    const box = el("div", { class: "hulp-terugblik" });
    box.append(el("strong", { text: "🌱 Jouw hulp bij deze tekst: " }), document.createTextNode(gebruikt.length ? gebruikt.join(", ") + "." : "je las zonder extra hulp — knap!"));
    let tip = "";
    if (r("simpel")) tip = "Volgende stap: lees bij de volgende tekst eerst de gewone versie, en pak de makkelijkere versie pas als je vastloopt.";
    else if ((r("voorlezen") || 0) > 4) tip = "Volgende stap: lees eerst zelf een zin, en luister daarna pas naar de 🔊.";
    else if (gedaan.indexOf("Woordhulp gebruikt") !== -1) tip = "Volgende stap: probeer een woord eerst te raden uit de zin, en kijk daarna pas bij de woordhulp.";
    else if (!gebruikt.length) tip = "Volgende stap: probeer een tekst van een niveau hoger (🟡 → 🔴).";
    else tip = "Volgende stap: lees bij de volgende tekst eerst zelf een stukje, en pak de hulp pas als je echt vastloopt.";
    box.append(el("div", { class: "read-hint", text: "💡 " + tip }));
    return box;
  }
  function tel(answers, key, fid) {
    if (!answers) return;
    answers["hulp:" + key] = (answers["hulp:" + key] || 0) + 1;
    if (fid) answers["read:" + fid + ":" + key] = (typeof answers["read:" + fid + ":" + key] === "number" ? answers["read:" + fid + ":" + key] : 0) + 1;
  }

  /* ---------------------------------------------------------------------
     P4 — cultuurvraag aan het eind van elk cultuurhoofdstuk
     (wordt als extra vraag aan de reflectie van dat hoofdstuk toegevoegd)
     --------------------------------------------------------------------- */
  const CULTUURVRAAG = {
    ch2b: "Wat weet je nu over het leven en de cultuur in Frankrijk in de tijd van La Fontaine? Noem iets wat géén bekend feitje is (dus niet alleen « Versailles »), en vergelijk het met jouw leven.",
    ve2b: "Wat weet je nu over de wereld en de cultuur van 1872? Noem iets wat géén bekend feitje is, en vergelijk het met de wereld van nu.",
    pr2b: "Wat weet je nu over Parijs en de cultuur rond 1900? Noem iets wat géén bekend feitje is (dus niet alleen « de Eiffeltoren »), en vergelijk het met jouw leven.",
    mo3b: "Wat weet je nu over Parijs en de cultuur rond 1721? Noem iets wat géén bekend feitje is, en vergelijk het met jouw leven.",
    ca2: "Wat weet je nu over het leven en de cultuur in Algiers in de tijd van Camus? Noem iets wat géén bekend feitje is, en vergelijk het met jouw leven."
  };

  /* ---------------------------------------------------------------------
     P5 — gespreksvraag per hoofdstuk (bespreken met een klasgenoot + verslag)
     --------------------------------------------------------------------- */
  const GESPREK = {
    /* La Fontaine */
    ch1: "La Fontaine vertelt over mensen via dieren. Waarom zou je een les via dieren vertellen in plaats van direct? Ken jij zo'n verhaal (film, serie, game)?",
    ch2: "Aan het hof van Lodewijk XIV moest je de koning vleien om erbij te horen. Bestaat dat nu ook (op school, op sociale media)? Is vleien altijd slecht?",
    ch2b: "Het volk leefde in armoede terwijl het hof feestte. Hoe zou een boer naar Versailles kijken? Waar zie jij nu grote verschillen tussen arm en rijk?",
    ch3: "Kies samen een fabel die jullie gelezen hebben. Wat is de moraal — en klopt die volgens jullie nog in deze tijd?",
    ch4: "Vergelijk jullie moraal van dezelfde fabel. Hebben jullie hetzelfde gevonden? Waar verschillen jullie, en waarom?",
    ch5: "Vertel elkaar je idee voor je fabel. Snapt je klasgenoot de moraal zonder uitleg? Wat zou het verhaal sterker maken?",
    ch6: "Welke fabel uit deze leerreis onthoud je het langst, en waarom? Wat heeft die met jouw leven te maken?",
    /* Verne */
    ve1: "Verne reisde zelf weinig, maar schreef over de hele wereld. Kun je goed schrijven over een plek waar je nooit bent geweest? Hoe zou jij dat aanpakken?",
    ve2: "Fogg zet zijn fortuin op het spel voor een weddenschap. Zou jij zo'n risico nemen? Wat zegt dat over Fogg — en over jullie?",
    ve2b: "In 1872 maakten stoomboot en telegraaf de wereld kleiner. Welke uitvinding maakt jóuw wereld kleiner — en is dat alleen maar goed?",
    ve3: "Fogg ziet onderweg bijna niets van de landen, Passepartout wel. Reizen jullie liever als Fogg of als Passepartout? Waarom?",
    ve4: "Fogg wint zijn weddenschap, maar wat won hij nog meer op zijn reis? Wat is volgens jullie de echte boodschap van het boek?",
    ve5: "Vertel elkaar over je dagboekpagina. Voelt je klasgenoot zich in 1872? Welk detail maakt het echt?",
    ve6: "Zou jij in 80 dagen rond de wereld willen? Wat zou jij willen zien dat Fogg miste?",
    /* Proust */
    pr1: "Proust was vaak ziek en schreef in bed over zijn herinneringen. Waarom kunnen herinneringen voor iemand zo belangrijk worden?",
    pr2: "Combray is het dorp uit Marcels jeugd. Welke plek uit jouw jeugd zou jij beschrijven? Wat maakt die plek bijzonder?",
    pr2b: "In het salon moest je hetzelfde denken om bij het « petit clan » te horen. Ken je zo'n groep? Hoe ga jij daarmee om?",
    pr3: "Een smaak bracht Marcels jeugd terug. Welke geur of smaak brengt bij jou een herinnering terug? Vertel het elkaar.",
    pr3b: "Welk schrijfgereedschap van Proust (zintuig, vergelijking, gevoel) werkt bij jullie het best als lezer? Waarom?",
    pr4: "Vertel elkaar over je madeleine-moment. Kan je klasgenoot de herinnering « proeven »? Welk detail moet erbij?",
    pr5: "Proust zegt dat je de verloren tijd terugvindt in kleine dingen. Klopt dat voor jullie? Geef een voorbeeld.",
    /* Montesquieu */
    mo1: "Montesquieu vond dat macht verdeeld moet worden. Waarom is het gevaarlijk als één persoon alle macht heeft? Ken je een voorbeeld?",
    mo2: "« Comment peut-on être Persan ? » Wanneer werd jij (of iemand die je kent) als « vreemd » bekeken? Wat deed dat met je?",
    mo3: "Rica bekijkt Parijs met vreemde ogen. Wat zou een bezoeker van ver vreemd vinden aan jouw school of dorp?",
    mo3b: "In cafés en salons werd vrij gepraat, maar boeken konden verboden worden. Waar praat jij vrij over ideeën? Mag je overal alles zeggen?",
    mo4: "De Troglodyten gingen ten onder door egoïsme. Klopt die les volgens jullie? Geef een voorbeeld van nu.",
    mo5: "Vertel elkaar wat je in je lettre persane met « vreemde ogen » bekijkt. Raadt je klasgenoot wat je bedoelt? Is je kritiek grappig of gemeen?",
    mo6: "Wat heb je geleerd door je eigen wereld met « vreemde ogen » te bekijken? Zou je dat vaker doen?",
    /* Camus */
    ca1: "Meester Germain veranderde het leven van Camus. Wie heeft jou ooit echt geholpen? Vertel het elkaar.",
    ca2: "Algiers bestond uit twee werelden met ongelijke rechten. Waarom hebben de Arabische personages in het boek geen naam, denken jullie?",
    ca3: "Meursault huilt niet op de begrafenis van zijn moeder. Betekent dat dat hij niet van haar hield? Zijn jullie het met elkaar eens?",
    ca3b: "Camus legt bijna niets uit: je moet zelf nadenken. Vinden jullie dat prettig of lastig om te lezen? Waarom?",
    ca4: "Werd Meursault veroordeeld voor de moord, of omdat hij anders was? Kies allebei een kant en geef een argument.",
    ca5: "Vertel elkaar over je tekst. Herkent je klasgenoot het étranger-moment? Klinkt het als Camus?",
    ca6: "Voelde jij je weleens een « étranger » in een groep? Wat deed je toen?"
  };
  // stappen toevoegen aan de hoofdstukken (cultuurvraag + gesprek)
  function vulAan(chapters) {
    (chapters || []).forEach((c) => {
      if (CULTUURVRAAG[c.id]) {
        const rs = c.steps.filter((s) => s.type === "reflect");
        const r = rs[rs.length - 1];
        if (r && !r.cultuurvraag) { r.questions = (r.questions || []).concat([CULTUURVRAAG[c.id]]); r.cultuurvraag = r.questions.length - 1; }
      }
      if (LEESPLAN[c.id] && !c.steps.some((s) => s.type === "lees")) {
        const stap = { type: "lees", title: "Leesmoment", pool: LEESPLAN[c.id] };
        const pos = c.steps.findIndex((s) => s.type === "certificate");
        if (pos === -1) c.steps.push(stap); else c.steps.splice(pos, 0, stap);
      }
      if (GESPREK[c.id] && !c.steps.some((s) => s.type === "gesprek")) {
        const stap = { type: "gesprek", title: "Gesprek — bespreek het met een klasgenoot", vraag: GESPREK[c.id] };
        // achteraan, zodat de voortgang van leerlingen die al bezig zijn klopt
        // (stappen worden op volgnummer opgeslagen); in het laatste hoofdstuk vóór het certificaat
        const pos = c.steps.findIndex((s) => s.type === "certificate");
        if (pos === -1) c.steps.push(stap); else c.steps.splice(pos, 0, stap);
      }
    });
    // doorlopend verhaal: aan het eind van elk hoofdstuk (behalve het laatste) een voorspelling
    (chapters || []).forEach((c, ci) => {
      if (ci >= chapters.length - 1 || c.steps.some((s) => s.type === "voorspelling")) return;
      const vol = chapters[ci + 1], vor = ci > 0 ? chapters[ci - 1] : null;
      c.steps.push({ type: "voorspelling", title: "Wat gebeurt er nu?", vorige: vor ? vor.id : null, volgendeNum: vol.num, volgendeTitel: vol.title });
    });
  }
  /* ---------------------------------------------------------------------
     P1/P2/P3 — leesmoment per hoofdstuk: een echte tekst uit het werk, die past bij het
     hoofdstuk (verhaalvolgorde) én bij het niveau van de leerling (adaptieve route)
     --------------------------------------------------------------------- */
  const LEESPLAN = {
    /* La Fontaine — fabels die passen bij het hoofdstuk */
    ch1: ["corbeau", "raisins", "chene"], ch2: ["lion", "loup", "oef_cigogne"], ch2b: ["cigale", "oef_grenouille", "oef_laboureur"], ch3: ["lievre", "oef_rats"],
    /* Verne — in de volgorde van de reis */
    ve1: ["passepartout", "fogg"], ve2: ["depart", "pari"], ve2b: ["oef_pont", "oef_suez"], ve3: ["elephant", "oef_longsnez"], ve4: ["oef_henrietta", "jour"],
    /* Proust — van de slaapkamer naar de madeleine */
    pr1: ["longtemps", "lanterne"], pr2: ["oef_eglise", "oef_leonie", "cotes"], pr2b: ["baiser", "oef_aubepines"], pr3: ["madeleine"], pr3b: ["souvenir", "oef_clochers"],
    /* Montesquieu — van de Perzen in Parijs naar de Troglodieten */
    mo1: ["oef_cafe", "oef_theatre"], mo2: ["persan", "oef_decisionnaire"], mo3: ["paris", "magicien"], mo3b: ["oef_academie"], mo4: ["troglodytes", "mode", "vertueux"],
    /* Camus — in de volgorde van L'Étranger */
    ca1: ["telegramme"], ca2: ["dimanche"], ca3: ["veillee"], ca3b: ["marie", "plage"], ca4: ["proces"]
  };
  const NIV = { A1: 0, A2: 1, B1: 2 };
  // kies de tekst uit het hoofdstuk die het dichtst bij het niveau van de leerling ligt
  function kiesTekst(pool, teksten, rec) {
    const doel = NIV[rec] !== undefined ? NIV[rec] : 1;
    const kand = pool.map((id) => teksten.find((t) => t.id === id)).filter(Boolean);
    kand.sort((x, y) => Math.abs((NIV[x.level] || 1) - doel) - Math.abs((NIV[y.level] || 1) - doel));
    return kand[0] || null;
  }
  function leesKaart(ctx) {
    // ctx: { chId, chNum, step, answers, bewaar(), teksten[], niveau:{key,label,rec}, gids:{naam,img}, open(fid), klaar(fn|null), done }
    const a = ctx.answers, KEY = "lees:" + ctx.chId;
    const gestartVan = (fid) => Object.keys(a).some((k) => k.indexOf("read:" + fid + ":") === 0 && !/:(t0|voorlezen|banque)$/.test(k));
    let gekozen = ctx.teksten.find((t) => t.id === a[KEY]);
    if (!gekozen) { gekozen = kiesTekst(ctx.step.pool, ctx.teksten, ctx.niveau.rec); if (gekozen) { a[KEY] = gekozen.id; a[KEY + ":route"] = ctx.niveau.key; ctx.bewaar(); } }
    const card = el("div", { class: "activity-card lees-kaart" });
    if (!gekozen) { card.append(el("p", { class: "read-hint", text: "Voor dit hoofdstuk is geen tekst gevonden." })); return card; }
    const klaar = !!a["read:" + gekozen.id + ":klaar"];
    card.append(el("h3", { text: "📖 Leesmoment — hoofdstuk " + ctx.chNum }));
    // gids stelt de tekst voor
    const gids = el("div", { class: "lees-gids" });
    if (ctx.gids && ctx.gids.img) gids.append(el("img", { src: ctx.gids.img, alt: ctx.gids.naam || "" }));
    const lvl = { A1: "🟢 A1", A2: "🟡 A2", B1: "🔴 B1" }[gekozen.level] || gekozen.level;
    gids.append(el("div", { class: "lees-ballon" }, [
      el("p", { text: (ctx.gids && ctx.gids.naam ? ctx.gids.naam + ": " : "") + (klaar ? "« Bravo ! Je hebt deze tekst helemaal gelezen. »" : "« Ik heb een tekst voor je uitgekozen die bij dit hoofdstuk hoort — en bij jou. »") }),
      el("p", { class: "lees-titel", text: (gekozen.emoji || "📜") + " " + gekozen.titleFr + (gekozen.titleNl && gekozen.titleNl !== gekozen.titleFr ? " — " + gekozen.titleNl : "") }),
      el("p", { class: "read-hint", text: "Niveau " + lvl + " · gekozen bij jouw " + ctx.niveau.label + (gekozen.auteur ? " · " + gekozen.auteur : "") })
    ]));
    card.append(gids);
    // leesboek: stempels van alle leesmomenten
    const stempels = el("div", { class: "lees-stempels" });
    (ctx.hoofdstukken || Object.keys(LEESPLAN)).forEach((cid) => {
      if (!ctx.hoofdstukken && !a["lees:" + cid] && cid !== ctx.chId) return;
      const t = ctx.teksten.find((x) => x.id === a["lees:" + cid]);
      const ok = !!(t && a["read:" + t.id + ":klaar"]);
      stempels.append(el("span", { class: "lees-stempel" + (ok ? " ok" : "") + (cid === ctx.chId ? " nu" : ""), title: t ? t.titleFr : "nog te lezen", text: ok ? (t.emoji || "📜") : (t ? "○" : "·") }));
    });
    const nGelezen = (ctx.hoofdstukken || []).filter((cid) => { const t = ctx.teksten.find((x) => x.id === a["lees:" + cid]); return t && a["read:" + t.id + ":klaar"]; }).length;
    card.append(el("p", { class: "ok-vraag", text: "📚 Mijn leesboek" + (ctx.hoofdstukken ? " — " + nGelezen + " van " + ctx.hoofdstukken.length + " teksten gelezen" : "") }), stempels);
    if (!klaar) {
      card.append(el("p", { text: "Je leest de tekst in drie stappen: eerst voorspellen, dan lezen en de belangrijkste zinnen zoeken, en daarna terugkijken. Hulp nodig? Kies zelf: woordhulp, voorlezen, een makkelijkere versie of de Banque de mots." }));
      if (ctx.niveau.key === "steun" && gekozen.linesSimple) card.append(el("p", { class: "adapt-note steun", text: "🟢 Tip voor jou: begin gerust met de makkelijkere versie, en lees daarna de echte tekst." }));
      if (ctx.niveau.key === "uitdaging") card.append(el("p", { class: "adapt-note", text: "🔴 Uitdaging: lees de tekst eerst zónder hulp. Lukt het?" }));
      const open = el("button", { type: "button", class: "btn btn-gold big block", text: gestartVan(gekozen.id) ? "Verder lezen ▶" : "Open de tekst ▶" });
      open.addEventListener("click", () => ctx.open(gekozen.id));
      card.append(open);
      // keuze binnen een kader: een andere tekst uit dit hoofdstuk, zolang je nog niet bent begonnen
      const anders = ctx.step.pool.map((id) => ctx.teksten.find((t) => t.id === id)).filter((t) => t && t.id !== gekozen.id);
      if (anders.length && !gestartVan(gekozen.id)) {
        const d = el("details", { class: "leestips-block" }, [el("summary", { class: "leestips-summary", text: "Liever een andere tekst? (" + anders.length + ")" })]);
        anders.forEach((t) => { const b = el("button", { type: "button", class: "pick-chip", text: (t.emoji || "📜") + " " + t.titleFr + " · " + ({ A1: "🟢 A1", A2: "🟡 A2", B1: "🔴 B1" }[t.level] || t.level) });
          b.addEventListener("click", () => { a[KEY] = t.id; a[KEY + ":zelfgekozen"] = true; ctx.bewaar(); ctx.herteken(); }); d.append(b); });
        card.append(d);
      }
    } else {
      card.append(hulpTerugblik(a, gekozen.id));
      if (ctx.klaar) { const b = el("button", { type: "button", class: "btn btn-gold big block", text: "Stempel in mijn leesboek ✓" }); b.addEventListener("click", () => ctx.klaar()); card.append(b); }
      else card.append(el("div", { style: "text-align:center" }, [el("span", { class: "status-pill done", text: "✓ Gelezen" })]));
      const nog = el("button", { type: "button", class: "btn btn-ghost small", text: "Tekst nog eens bekijken" }); nog.addEventListener("click", () => ctx.open(gekozen.id)); card.append(nog);
    }
    return card;
  }

  // de voorspelling: (1) klopte je vorige voorspelling? (2) wat denk je dat er in het volgende hoofdstuk gebeurt?
  function voorspellingKaart(ctx) {
    // ctx: { chId, step, answers, bewaar(), klaar(fn|null) }
    const a = ctx.answers, st = ctx.step, K = (id, k) => "voorsp:" + id + (k ? ":" + k : "");
    const card = el("div", { class: "activity-card voorspelling-kaart" });
    card.append(el("h3", { text: "🔮 Wat gebeurt er nu?" }));
    let kloptKeuze = null;
    if (st.vorige && a[K(st.vorige)]) {
      card.append(el("div", { class: "gesprek-vraag", text: "Vorige keer voorspelde je: « " + a[K(st.vorige)] + " »" }),
        el("p", { class: "ok-vraag", text: "Klopte je voorspelling, nu je dit hoofdstuk hebt gedaan?" }));
      kloptKeuze = el("div", { class: "read-choice" });
      const teken = () => { kloptKeuze.innerHTML = ""; ["Ja", "Deels", "Nee"].forEach((o) => { const b = el("button", { type: "button", class: "filter-chip" + (a[K(st.vorige, "klopt")] === o ? " active" : ""), text: o }); b.addEventListener("click", () => { a[K(st.vorige, "klopt")] = o; ctx.bewaar(); teken(); }); kloptKeuze.append(b); }); };
      teken();
      const w = el("textarea", { class: "textarea-input", placeholder: "Wat was anders dan je dacht? (mag kort)", style: "min-height:44px" });
      w.value = a[K(st.vorige, "waarom")] || ""; w.addEventListener("input", () => { a[K(st.vorige, "waarom")] = w.value; ctx.bewaar(); });
      card.append(kloptKeuze, w);
    }
    card.append(el("p", { class: "ok-vraag", text: "Volgende keer: hoofdstuk " + st.volgendeNum + " — « " + st.volgendeTitel + " ». Wat denk jij dat er gaat gebeuren, of wat ga je ontdekken?" }));
    const ta = el("textarea", { class: "textarea-input", placeholder: "Ik denk dat … omdat …" });
    ta.value = a[K(ctx.chId)] || ""; ta.addEventListener("input", () => { a[K(ctx.chId)] = ta.value; ctx.bewaar(); });
    card.append(ta, el("p", { class: "read-hint", text: "In het volgende hoofdstuk kijk je terug: klopte het?" }));
    if (ctx.klaar) {
      const melding = el("p", { class: "read-hint", style: "color:var(--wine)" });
      const b = el("button", { type: "button", class: "btn btn-gold big block", text: "Voorspelling bewaard ✓" });
      b.addEventListener("click", () => {
        if (st.vorige && a[K(st.vorige)] && !a[K(st.vorige, "klopt")]) { melding.textContent = "Kies eerst of je vorige voorspelling klopte."; return; }
        if (ta.value.trim().length < 5) { melding.textContent = "Schrijf kort op wat je verwacht."; return; }
        ctx.bewaar(); ctx.klaar(); b.replaceWith(el("div", { style: "text-align:center" }, [el("span", { class: "status-pill done", text: "✓ Voorspelling bewaard" })]));
      });
      card.append(melding, b);
    }
    return card;
  }

  /* ---------------------------------------------------------------------
     P4 — Toen en nu + cultuurkaarten (bij elke ontdekte plek in een belevenis)
     --------------------------------------------------------------------- */
  const KAART = (chId, id) => "kaart:" + chId + ":" + id;
  function toenNu(ctx) {
    // ctx: { chId, id, card, answers, bewaar() } — verzamelt de kaart en vraagt: en bij jou?
    const a = ctx.answers, k = KAART(ctx.chId, ctx.id), nk = "nu:" + ctx.chId + ":" + ctx.id;
    const nieuw = !a[k];
    if (nieuw) { a[k] = [ctx.card.title || "Cultuurkaart", ctx.card.emoji || "🃏"].concat((ctx.card.words || []).map((w) => w[0])); ctx.bewaar(); }
    const box = el("div", { class: "toen-nu" });
    box.append(el("p", { class: "toen-nu-kaart", text: (nieuw ? "🃏 Nieuwe cultuurkaart: " : "🃏 Cultuurkaart: ") + (ctx.card.emoji || "") + " " + (ctx.card.title || "") + " — die kun je straks in je eindtekst gebruiken." }));
    box.append(el("label", { class: "ok-vraag", text: "🔁 Toen en nu — en bij jou? Hoe is dat nu, in jouw leven?" }));
    const ta = el("textarea", { class: "textarea-input", placeholder: "Bij mij / nu is dat … want …", style: "min-height:52px" });
    ta.value = a[nk] || ""; ta.addEventListener("input", () => { a[nk] = ta.value; ctx.bewaar(); });
    box.append(ta);
    return box;
  }
  function kaarten(answers) {
    return Object.keys(answers || {}).filter((k) => /^kaart:/.test(k) && Array.isArray(answers[k])).map((k) => ({ id: k.slice(6), titel: answers[k][0], emoji: answers[k][1], woorden: answers[k].slice(2) }));
  }
  // is een kaart verwerkt in de tekst? (een woord uit de titel van ≥ 4 letters, of een van de Franse woorden)
  function kaartVerwerkt(k, story) {
    const t = (story || "").toLowerCase();
    if (!t) return false;
    const kand = (k.titel || "").toLowerCase().split(/[^a-zà-ÿœæ']+/).filter((w) => w.length >= 4).concat((k.woorden || []).map((w) => String(w).toLowerCase().replace(/^(le|la|les|l'|un|une|des)\s+/, "")));
    return kand.some((w) => w && t.indexOf(w) !== -1);
  }
  function kaartenKiezer(ctx) {
    // ctx: { answers, bewaar(), story() } → element met .update()
    const a = ctx.answers, box = el("div", { class: "kaarten-kiezer" });
    const alle = kaarten(a);
    function teken() {
      box.innerHTML = "";
      box.append(el("h4", { text: "🃏 Jouw cultuurkaarten — kies er 2 voor je tekst" }));
      if (!alle.length) { box.append(el("p", { class: "read-hint", text: "Je hebt nog geen cultuurkaarten. Die verzamel je in de belevenissen: elke plek die je ontdekt, levert een kaart op." })); return; }
      const gekozen = Array.isArray(a["atelier:kaarten"]) ? a["atelier:kaarten"] : [];
      const rij = el("div", { class: "pick-grid" });
      alle.forEach((k) => {
        const sel = gekozen.indexOf(k.id) !== -1;
        const b = el("button", { type: "button", class: "pick-chip" + (sel ? " selected" : ""), text: (k.emoji || "") + " " + k.titel + (sel ? (kaartVerwerkt(k, ctx.story()) ? " ✅" : " ⬜") : "") });
        b.addEventListener("click", () => { let g = gekozen.slice(); if (sel) g = g.filter((x) => x !== k.id); else { if (g.length >= 2) g.shift(); g.push(k.id); } a["atelier:kaarten"] = g; ctx.bewaar(); teken(); });
        rij.append(b);
      });
      box.append(rij);
      gekozen.forEach((id) => { const k = alle.find((x) => x.id === id); if (k && k.woorden && k.woorden.length) box.append(el("p", { class: "read-hint", text: (k.emoji || "") + " " + k.titel + " — Franse woorden die je kunt gebruiken: " + k.woorden.join(", ") })); });
      const n = gekozen.filter((id) => { const k = alle.find((x) => x.id === id); return k && kaartVerwerkt(k, ctx.story()); }).length;
      box.append(el("p", { class: "read-hint", text: gekozen.length < 2 ? "Kies 2 kaarten. Verwerk ze daarna in je tekst: noem iets uit die kaart, of gebruik een woord ervan." : n + " van de 2 kaarten zie ik terug in je tekst" + (n < 2 ? " — verwerk ook de andere (✅ = verwerkt)." : ". Mooi! 🎉") }));
    }
    teken(); box.update = teken;
    return box;
  }

  /* ---------------------------------------------------------------------
     P5/P7 — klasgalerij: eindteksten anoniem delen, reageren met tip + compliment
     (reacties staan in de eigen voortgang van wie reageert: galerij:reactie:<code>)
     --------------------------------------------------------------------- */
  function galerij(ctx) {
    // ctx: { klas, naam, answers, bewaar(), laad(klas) → Promise<leerlingen> }
    const a = ctx.answers, mijn = leerlingCode({ classCode: ctx.klas, name: ctx.naam });
    const box = el("div", { class: "galerij" });
    box.append(el("h3", { text: "🖼️ Klasgalerij" }),
      el("p", { class: "read-hint", text: "Lees de eindteksten van klasgenoten (zonder naam) en geef bij twee teksten één tip en één compliment. Deel ook je eigen tekst." }));
    const story = (a["atelier:story"] || "").trim();
    const deel = el("label", { class: "read-check" });
    const cb = el("input", { type: "checkbox" }); cb.checked = !!a["galerij:gedeeld"];
    if (story.split(/\s+/).filter(Boolean).length < 20) { cb.disabled = true; deel.append(cb, document.createTextNode(" Deel mijn eindtekst anoniem (schrijf eerst minstens 20 woorden in het atelier)")); }
    else deel.append(cb, document.createTextNode(" Deel mijn eindtekst anoniem in de galerij"));
    cb.addEventListener("change", () => { a["galerij:gedeeld"] = cb.checked; ctx.bewaar(); });
    box.append(deel);
    const lijst = el("div", {}, [el("p", { class: "read-hint", text: "Galerij laden…" })]);
    box.append(lijst);
    Promise.resolve(ctx.laad(ctx.klas)).then((ll) => {
      lijst.innerHTML = "";
      const andere = (ll || []).filter((l) => (l.answers || {})["galerij:gedeeld"] && ((l.answers || {})["atelier:story"] || "").trim() && leerlingCode(l) !== mijn);
      // vaste, maar niet op naam gesorteerde volgorde
      andere.sort((x, y) => leerlingCode(x).localeCompare(leerlingCode(y)));
      const gedaan = () => Object.keys(a).filter((k) => /^galerij:reactie:/.test(k) && a[k]).length;
      const teller = el("p", { class: "galerij-teller" });
      const tel = () => { teller.textContent = "Je reageerde op " + gedaan() + " van de 2 teksten" + (gedaan() >= 2 ? " ✅" : ""); };
      lijst.append(teller); tel();
      if (!andere.length) lijst.append(el("p", { class: "read-hint", text: "Er zijn nog geen gedeelde teksten van klasgenoten." }));
      andere.forEach((l, i) => {
        const code = leerlingCode(l), rk = "galerij:reactie:" + code;
        const item = el("div", { class: "galerij-item" });
        item.append(el("h4", { text: "Tekst " + (i + 1) }), el("div", { class: "fabel-preview", text: l.answers["atelier:story"] }));
        const oud = (a[rk] || "").split(" || ");
        const tip = el("input", { class: "text-input", placeholder: "💡 Eén tip: …" }); tip.value = oud[0] || "";
        const comp = el("input", { class: "text-input", placeholder: "⭐ Eén compliment: …" }); comp.value = oud[1] || "";
        const ok = el("button", { type: "button", class: "btn btn-royal small", text: a[rk] ? "Reactie aanpassen" : "Reactie geven" });
        ok.addEventListener("click", () => { if (tip.value.trim().length < 3 || comp.value.trim().length < 3) { ok.textContent = "Vul tip én compliment in"; return; } a[rk] = tip.value.trim() + " || " + comp.value.trim(); ctx.bewaar(); ok.textContent = "✓ Bewaard"; tel(); });
        item.append(tip, comp, ok);
        lijst.append(item);
      });
      // reacties op mijn tekst
      const op = [];
      (ll || []).forEach((l) => { const r = (l.answers || {})["galerij:reactie:" + mijn]; if (r) op.push(r.split(" || ")); });
      const mij = el("div", { class: "galerij-mij" }, [el("h4", { text: "💌 Reacties op jouw tekst (" + op.length + ")" })]);
      if (!op.length) mij.append(el("p", { class: "read-hint", text: a["galerij:gedeeld"] ? "Nog geen reacties. Kom later terug!" : "Deel je tekst om reacties te krijgen." }));
      op.forEach((r) => mij.append(el("div", { class: "galerij-reactie" }, [el("p", { text: "💡 " + (r[0] || "") }), el("p", { text: "⭐ " + (r[1] || "") })])));
      lijst.append(mij);
    }).catch(() => { lijst.innerHTML = ""; lijst.append(el("p", { class: "read-hint", text: "De galerij kon niet geladen worden." })); });
    return box;
  }

  // het gesprek: vraag + korte instructie + verslag (wat zei ik / wat zei de ander / waar zijn we het (on)eens)
  function gesprekKaart(ctx) {
    // ctx: { chId, vraag, answers, bewaar(), klaar(fn|null), done }
    const a = ctx.answers, K = (k) => "gesprek:" + ctx.chId + ":" + k;
    const card = el("div", { class: "activity-card gesprek-kaart" });
    card.append(el("h3", { text: "💬 Gesprek — bespreek het met een klasgenoot" }),
      el("div", { class: "gesprek-vraag", text: ctx.vraag }),
      el("p", { class: "read-hint", text: "Praat 3 minuten met je buurman of buurvrouw (of in een groepje). Luister goed naar elkaar. Schrijf daarna kort op hoe het gesprek ging." }));
    const velden = [["ik", "Wat zei jij? Wat is jouw mening, en waarom?", "Ik zei dat … omdat …"], ["ander", "Wat zei je klasgenoot?", "Mijn klasgenoot vond …"], ["samen", "Waar waren jullie het (on)eens? Ben je van mening veranderd?", "We waren het eens/oneens over … Ik denk nu …"]];
    const tas = velden.map(([k, label, ph]) => {
      const ta = el("textarea", { class: "textarea-input", placeholder: ph });
      ta.value = a[K(k)] || "";
      ta.addEventListener("input", () => { a[K(k)] = ta.value; ctx.bewaar(); });
      card.append(el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: label }), ta]));
      return ta;
    });
    if (ctx.klaar) {
      const melding = el("p", { class: "read-hint", style: "color:var(--wine)" });
      const b = el("button", { type: "button", class: "btn btn-gold big block", text: "Gesprek opgeslagen ✓" });
      b.addEventListener("click", () => {
        if (tas.some((t) => t.value.trim().length < 3)) { melding.textContent = "Vul alle drie de vakjes kort in."; return; }
        ctx.bewaar(); ctx.klaar(); b.replaceWith(el("div", { style: "text-align:center" }, [el("span", { class: "status-pill done", text: "✓ Gesprek bewaard" })]));
      });
      card.append(melding, b);
    } else card.append(el("div", { style: "text-align:center" }, [el("span", { class: "status-pill done", text: "✓ Gesprek bewaard — je kunt je verslag nog aanpassen" })]));
    return card;
  }

  /* ---------------------------------------------------------------------
     P6 — cultuurdetail in de eindtekst (check per thema voor de export)
     --------------------------------------------------------------------- */
  const CULTUURWOORDEN = {
    lafontaine: ["roi", "versailles", "cour", "louis", "paysan", "château", "seigneur", "noble", "fable"],
    verne: ["1872", "suez", "bombay", "calcutta", "hong", "yokohama", "san francisco", "new york", "londres", "canal", "télégra", "vapeur", "paquebot", "inde", "japon", "colonie", "journal", "fogg", "passepartout"],
    proust: ["combray", "paris", "salon", "boulevard", "1900", "belle époque", "métro", "madeleine", "marcel", "proust", "tante", "tilleul", "église", "clocher"],
    montesquieu: ["perse", "persan", "ispahan", "paris", "rica", "usbek", "lune", "café", "salon", "roi"],
    camus: ["alger", "meursault", "camus", "casbah", "tram", "marengo", "méditerranée", "étranger", "plage", "mer"]
  };

  /* =========================================================================
     BEGIN- EN EINDMETING — letterlijk de vragenlijst uit de probleemanalyse
     (zelfde vragen vóór en na, zodat je kunt vergelijken). Alleen de eindmeting
     heeft twee extra vragen (e1, e2) en een terugblik op het eigen leerproces (e3).
     Pas de teksten aan als je wilt, maar verander de id's niet meer zodra
     leerlingen zijn begonnen.
     type: "open" = vrije tekst · "schaal" = 1 (helemaal oneens) t/m 5 (helemaal eens)
     ========================================================================= */
  const METING = [
    { id: "m1", type: "open", tekst: "Hoe vind je het om teksten in het Frans te lezen?" },
    { id: "m2", type: "open", tekst: "Wat gaat je goed af bij het lezen van Franse teksten?" },
    { id: "m3", type: "open", tekst: "Wat vind je lastig bij het lezen van Franse teksten?" },
    { id: "m4", type: "open", tekst: "Wat denk je meestal wanneer je een Franse tekst ziet in de les?" },
    { id: "m5", type: "open", tekst: "Wat heb je tot nu toe in de lessen geleerd over Frankrijk en de Franstalige cultuur?" },
    { id: "m6", type: "open", tekst: "Wat doet de docent volgens jou tijdens de lessen om het cultuurbewustzijn te vergroten?" },
    { id: "m7", type: "open", tekst: "Wat zou jou helpen om Franse teksten beter te begrijpen?" },
    { id: "m8", type: "schaal", tekst: "Ik vind Franse leesteksten moeilijk." },
    { id: "m9", type: "open", tekst: "Wat vind jij het lastigst bij Franse leesteksten?" },
    { id: "m10", type: "schaal", tekst: "Ik begrijp meestal waar een Franse tekst over gaat." },
    { id: "m11", type: "schaal", tekst: "In de lessen Frans leer ik over Frankrijk en de Franstalige cultuur." },
    { id: "m12", type: "open", tekst: "Ik heb tijdens de lessen Frans weleens een Frans verhaal, fabel of ander literair verhaal gelezen." }
  ];
  const METING_EIND = [
    { id: "e1", type: "open", tekst: "Welke literaire tekst(en) heb je in deze lessen gelezen? Noem de titel(s) en de schrijver." },
    { id: "e2", type: "open", tekst: "Waarom las je een tekst verder (of juist niet)? Bijvoorbeeld: ik was nieuwsgierig naar het verhaal, ik moest wel, de hulp maakte het makkelijk…" }
  ];
  const MK = (fase, id) => "meting:" + fase + ":" + id;
  function metingKlaar(answers, fase) { return !!(answers && answers[MK(fase, "klaar")]); }

  /* ctx: { fase: "begin"|"eind", answers, bewaar(), klaar() , naam } → DOM-element */
  function metingKaart(ctx) {
    const a = ctx.answers, fase = ctx.fase;
    const vragen = fase === "eind" ? METING.concat(METING_EIND) : METING;
    const card = el("div", { class: "activity-card meting-kaart" });
    card.append(el("h3", { text: fase === "begin" ? "🧭 Startmeting — waar sta jij nu?" : "🏁 Eindmeting — wat is er veranderd?" }),
      el("p", { html: fase === "begin"
        ? "Voordat je begint, kijk je even naar jezelf als lezer. Er zijn <strong>geen goede of foute antwoorden</strong>. Aan het eind van de leerreis beantwoord je dezelfde vragen opnieuw — dan zie je zelf wat je hebt geleerd."
        : "Je beantwoordt dezelfde vragen als aan het begin. Daarna zie je je antwoorden van toen en nu naast elkaar." }));
    const velden = [];
    vragen.forEach((v, i) => {
      const k = MK(fase, v.id);
      const rij = el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: (i + 1) + ". " + v.tekst })]);
      if (v.type === "schaal") {
        const knoppen = el("div", { class: "ok-schaal" });
        for (let n = 1; n <= 5; n++) {
          const b = el("button", { type: "button", class: "ok-knop" + (a[k] === n ? " gekozen" : ""), title: SCHAAL_LABELS[n - 1], text: String(n) });
          b.addEventListener("click", () => { a[k] = n; knoppen.querySelectorAll(".ok-knop").forEach((x) => x.classList.toggle("gekozen", x === b)); ctx.bewaar(); });
          knoppen.append(b);
        }
        rij.append(el("div", { class: "ok-schaalwrap" }, [el("span", { class: "ok-eind", text: "helemaal oneens" }), knoppen, el("span", { class: "ok-eind", text: "helemaal eens" })]));
        velden.push(() => typeof a[k] === "number");
      } else {
        const ta = el("textarea", { class: "textarea-input", rows: "2" });
        ta.value = a[k] || "";
        ta.addEventListener("input", () => { a[k] = ta.value; ctx.bewaar(); });
        rij.append(ta);
        velden.push(() => (a[k] || "").trim().length >= 2);
      }
      card.append(rij);
    });
    const melding = el("p", { class: "read-hint", style: "color:var(--wine)" });
    const knop = el("button", { type: "button", class: "btn btn-gold big block", text: fase === "begin" ? "Klaar — start mijn leerreis ✒️" : "Klaar — laat zien wat er veranderd is ✒️" });
    knop.addEventListener("click", () => {
      const leeg = velden.map((f, i) => f() ? 0 : i + 1).filter(Boolean);
      if (leeg.length) { melding.textContent = "Vul nog in: vraag " + leeg.join(", ") + "."; return; }
      a[MK(fase, "klaar")] = new Date().toISOString(); ctx.bewaar();
      card.replaceWith(fase === "begin" ? startpunt(a, ctx) : vergelijking(a, ctx));
    });
    card.append(melding, knop);
    if (metingKlaar(a, fase)) { return fase === "begin" ? startpunt(a, ctx) : vergelijking(a, ctx); }
    return card;
  }
  // na de beginmeting: jouw startpunt + passende hulp (gericht op het leerproces)
  function startpunt(a, ctx) {
    const moeilijk = a[MK("begin", "m8")], begrijp = a[MK("begin", "m10")];
    const card = el("div", { class: "activity-card meting-kaart" });
    card.append(el("h3", { text: "🧭 Jouw startpunt" }),
      el("p", { text: "Dit schreef je over jezelf als lezer. Aan het eind kijk je hier weer naar." }),
      el("div", { class: "meting-citaat" }, [el("strong", { text: "Wat ik lastig vind: " }), document.createTextNode(a[MK("begin", "m3")] || "")]),
      el("div", { class: "meting-citaat" }, [el("strong", { text: "Wat mij zou helpen: " }), document.createTextNode(a[MK("begin", "m7")] || "")]));
    const tips = [];
    if (moeilijk >= 4 || begrijp <= 2) tips.push("Begin bij een tekst met de 🟢 makkelijkere versie of een ✏️ oefentekst, en gebruik de woordhulp onder elke zin. Zet daarna een stap: probeer de gewone versie.");
    else tips.push("Probeer eerst de gewone versie van een tekst. Gebruik de woordhulp alleen als je echt vastloopt.");
    tips.push("Lees elke tekst in drie stappen: eerst voorspellen, dan lezen met een strategie, dan terugkijken. Zo geef je minder snel op.");
    tips.push("Kijk in de belevenissen goed rond: wat je daar over de cultuur ontdekt, helpt je de tekst te begrijpen.");
    card.append(el("h4", { text: "💡 Tips voor jouw leerreis" }), el("ul", {}, tips.map((t) => el("li", { text: t }))));
    if (ctx.verder) { const b = el("button", { type: "button", class: "btn btn-gold big block", text: "Naar mijn leerreis 🗺️" }); b.addEventListener("click", ctx.verder); card.append(b); }
    return card;
  }
  // na de eindmeting: toen en nu naast elkaar + reflectie op eigen leerproces
  function vergelijking(a, ctx) {
    const card = el("div", { class: "activity-card meting-kaart" });
    card.append(el("h3", { text: "🌱 Toen en nu — jouw groei als lezer" }));
    const tbl = el("table", { class: "ok-tabel" }, [el("tr", {}, [el("th", { text: "Stelling" }), el("th", { text: "Begin" }), el("th", { text: "Nu" })])]);
    METING.filter((v) => v.type === "schaal").forEach((v) => {
      const b = a[MK("begin", v.id)], e = a[MK("eind", v.id)];
      tbl.append(el("tr", {}, [el("td", { text: v.tekst }), el("td", { text: b ? b + " — " + SCHAAL_LABELS[b - 1] : "–" }), el("td", { text: e ? e + " — " + SCHAAL_LABELS[e - 1] : "–" })]));
    });
    card.append(tbl);
    [["m3", "Wat ik lastig vond / vind"], ["m5", "Wat ik weet over Frankrijk en de Franstalige cultuur"], ["m7", "Wat mij helpt"]].forEach(([id, label]) => {
      card.append(el("div", { class: "meting-citaat" }, [el("strong", { text: label }), el("div", { text: "Begin: " + (a[MK("begin", id)] || "–") }), el("div", { text: "Nu: " + (a[MK("eind", id)] || "–") })]));
    });
    const k = MK("eind", "e3");
    const ta = el("textarea", { class: "textarea-input", placeholder: "Ik zie dat ik … Dat komt doordat …" });
    ta.value = a[k] || "";
    ta.addEventListener("input", () => { a[k] = ta.value; ctx.bewaar(); });
    card.append(el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: "Wat zie je aan jezelf veranderen als lezer van Franse teksten? Wat hielp jou daarbij het meest?" }), ta]));
    if (ctx.klaar) {
      const b = el("button", { type: "button", class: "btn btn-gold big block", text: "Opslaan ✓" });
      b.addEventListener("click", () => { if ((ta.value || "").trim().length < 5) { ta.focus(); return; } ctx.bewaar(); ctx.klaar(); b.replaceWith(el("div", { style: "text-align:center" }, [el("span", { class: "status-pill done", text: "✓ Bewaard" })])); });
      card.append(b);
    }
    return card;
  }
  // eindmeting als stap vóór het certificaat in het laatste hoofdstuk
  function vulAanMeting(chapters) {
    const last = (chapters || [])[chapters.length - 1];
    if (!last || last.steps.some((s) => s.type === "meting")) return;
    const ci = last.steps.findIndex((s) => s.type === "certificate");
    const stap = { type: "meting", fase: "eind", title: "Eindmeting — wat is er veranderd?" };
    if (ci >= 0) last.steps.splice(ci, 0, stap); else last.steps.push(stap);
  }
  function metingCsv(leerlingen, info) {
    const sorted = leerlingen.slice().sort((x, y) => (x.classCode + x.name).localeCompare(y.classCode + y.name));
    const ids = METING.map((v) => v.id);
    const kop = ["klas", "thema", "leerling", "begin ingevuld", "eind ingevuld"].concat(ids.map((id) => "BEGIN " + id), ids.map((id) => "EIND " + id), ["EIND e1", "EIND e2", "EIND e3 (terugblik)"]);
    const lines = [kop.join(";"), ";;;;" + ";" + METING.map((v) => csvCel(v.tekst)).join(";") + ";" + METING.map((v) => csvCel(v.tekst)).join(";") + ";" + csvCel(METING_EIND[0].tekst) + ";" + csvCel(METING_EIND[1].tekst) + ";Wat zie je aan jezelf veranderen?"];
    sorted.forEach((l, li) => {
      const a = l.answers || {};
      if (!a[MK("begin", "klaar")] && !a[MK("eind", "klaar")]) return;
      const row = [l.classCode, info.themaVan(l.classCode), info.metNamen ? l.name : leerlingCode(l), (a[MK("begin", "klaar")] || "").slice(0, 10), (a[MK("eind", "klaar")] || "").slice(0, 10)]
        .concat(ids.map((id) => a[MK("begin", id)]), ids.map((id) => a[MK("eind", id)]), [a[MK("eind", "e1")], a[MK("eind", "e2")], a[MK("eind", "e3")]]);
      lines.push(row.map(csvCel).join(";"));
    });
    return "\ufeff" + lines.join("\r\n");
  }
  function metingSamenvatting(leerlingen) {
    const wrap = el("div", {});
    const schaal = METING.filter((v) => v.type === "schaal");
    const tel = (fase, id) => { let n = 0, eens = 0; leerlingen.forEach((l) => { const x = (l.answers || {})[MK(fase, id)]; if (typeof x === "number") { n++; if (x >= 4) eens++; } }); return { n, eens }; };
    const tbl = el("table", { class: "ok-tabel" }, [el("tr", {}, [el("th", { text: "Stelling" }), el("th", { text: "Begin: eens" }), el("th", { text: "Eind: eens" })])]);
    schaal.forEach((v) => { const b = tel("begin", v.id), e = tel("eind", v.id); tbl.append(el("tr", {}, [el("td", { text: v.tekst }), el("td", { text: b.eens + " van " + b.n }), el("td", { text: e.eens + " van " + e.n })])); });
    wrap.append(el("h4", { text: "🧭 Begin- en eindmeting" }), tbl, el("p", { class: "read-hint", text: "« Eens » = 4 (eens) of 5 (helemaal eens). De open antwoorden staan in de CSV." }));
    return wrap;
  }

  /* ---------------------------------------------------------------------
     EXPORT LEERPROCES — één rij per leerling per tekst / hoofdstuk / eindtekst
     info: { metNamen, themaVan(code), chapters(thema), teksten(thema) }
     --------------------------------------------------------------------- */
  function fase(a, fid) {
    const r = (k) => a["read:" + fid + ":" + k];
    if (r("klaar")) return 3;
    if (filled(r("moraal")) || r("klopt")) return 3;
    if (r("gestart") || (r("frag") || []).length) return 2;
    if (filled(r("onderwerp")) || filled(r("voorkennis"))) return 1;
    return 0;
  }
  /* vaste, anonieme code per leerling: blijft gelijk tussen exports (meting ↔ leerproces) */
  function leerlingCode(l) {
    const t = String(l.classCode || "") + "|" + String(l.name || "").trim().toLowerCase();
    let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0;
    return "L" + h.toString(36).toUpperCase().slice(-5).padStart(5, "0");
  }
  const dt = (ts) => (typeof ts === "number" ? new Date(ts).toISOString().slice(0, 16).replace("T", " ") : (ts ? "ja" : ""));
  const COLS = [
    ["klas", "klas"], ["thema", "thema"], ["leerling", "leerling"], ["soort", "soort (leerling · tekst · hoofdstuk · eindtekst)"], ["id", "id"], ["titel", "titel"],
    // leerling-overzicht
    ["route", "adaptieve route"], ["vaardigheid", "vaardigheidsscore (−6 t/m 8)"], ["meting", "begin-/eindmeting ingevuld"],
    // tekst
    ["volgnr", "volgorde (1 = eerste tekst)"], ["geopend", "geopend op"], ["gestart", "lezen gestart op"], ["klaarOp", "afgemaakt op"],
    ["fase", "verste fase (1 vóór · 2 tijdens · 3 na)"], ["afgemaakt", "afgemaakt"],
    ["onderwerp", "vóór: onderwerp"], ["voorkennis", "vóór: voorkennis"], ["verwachting", "vóór: verwachting"],
    ["sleutelzinnen", "tijdens: sleutelzinnen (aantal)"], ["klopt", "na: verwachting klopte?"], ["kloptWaarom", "na: waarom"],
    ["boodschap", "na: boodschap (eigen woorden)"], ["tijd", "na: tijd + waaraan je dat merkt"], ["mening", "na: eigen mening"],
    ["ervaring", "hoe ging het lezen?"], ["ervaringWaarom", "hoe ging het lezen — toelichting"],
    ["simpel", "hulp: makkelijkere versie"], ["voorlezen", "hulp: voorlezen (×)"], ["banque", "hulp: Banque de mots (×)"], ["zelfHulp", "hulp: zelf genoemd"],
    // hoofdstuk
    ["stappen", "stappen voltooid"], ["hstKlaar", "laatste stap op"], ["quiz", "quiz (goed/totaal)"], ["belevenis", "belevenis afgerond"],
    ["reflecties", "reflecties (vraag → antwoord)"], ["cultuurvraag", "cultuurvraag"],
    ["gesprekIk", "gesprek: ik"], ["gesprekAnder", "gesprek: klasgenoot"], ["gesprekSamen", "gesprek: samen"],
    ["leestekst", "leesmoment: tekst (niveau · route · zelf gekozen)"], ["kaarten", "cultuurkaarten verzameld"], ["toenNu", "toen en nu (en bij jou?)"], ["voorspelling", "voorspelling volgend hoofdstuk"], ["voorspKlopt", "klopte de voorspelling?"],
    // eindtekst
    ["eindtekst", "eindtekst"], ["woorden", "woorden"], ["cultuurdetail", "cultuurdetail in eindtekst"], ["kaartenGekozen", "gekozen cultuurkaarten (✓ = verwerkt)"], ["rollen", "keuzes (rollen)"],
    ["docentFeedback", "feedback van de docent"], ["galerijGedeeld", "galerij: tekst gedeeld"], ["galerijReacties", "galerij: reacties gegeven"], ["galerijOntvangen", "galerij: reacties ontvangen"]
  ];
  function leerprocesObjecten(leerlingen, info) {
    const sorted = leerlingen.slice().sort((x, y) => (x.classCode + x.name).localeCompare(y.classCode + y.name));
    const out = [];
    sorted.forEach((l) => {
      const a = l.answers || {};
      const thema = info.themaVan(l.classCode);
      const basis = { klas: l.classCode, thema: thema, leerling: info.metNamen ? l.name : leerlingCode(l) };
      const rij = (o) => out.push(Object.assign({}, basis, o));
      // leerling-overzicht
      const ab = l.ability || 0;
      rij({ soort: "leerling", route: l.routeLock ? l.routeLock + " (vastgezet)" : (ab <= -2 ? "steun" : ab >= 4 ? "uitdaging" : "basis"), vaardigheid: ab,
        meting: (a["meting:begin:klaar"] ? "begin" : "–") + " / " + (a["meting:eind:klaar"] ? "eind" : "–") });
      // teksten, op volgorde van openen
      const fids = [];
      Object.keys(a).forEach((k) => { const m = /^read:([^:]+):/.exec(k); if (m && fids.indexOf(m[1]) === -1) fids.push(m[1]); });
      const t0 = (fid) => a["read:" + fid + ":t0"] || Infinity;
      fids.sort((x, y) => t0(x) - t0(y));
      const tekst = (id) => ((info.teksten && info.teksten(thema)) || []).find((t) => t.id === id);
      fids.forEach((fid, n) => {
        const r = (k) => a["read:" + fid + ":" + k];
        const t = tekst(fid);
        rij({ soort: "tekst", id: fid, titel: t ? t.titleFr : "", volgnr: n + 1, geopend: dt(r("t0")), gestart: dt(r("t:gestart") || r("gestart")), klaarOp: dt(r("t:klaar") || r("klaar")),
          fase: fase(a, fid), afgemaakt: r("klaar") ? "ja" : "nee", onderwerp: r("onderwerp") || "", voorkennis: r("voorkennis") || "", verwachting: r("verwachting") || "",
          sleutelzinnen: (r("frag") || []).length, klopt: r("klopt") || "", kloptWaarom: r("kloptWaarom") || "",
          boodschap: r("moraal") || "", tijd: r("tijd") || "", mening: r("mening") || "", ervaring: r("ervaring") || "", ervaringWaarom: r("ervaringWaarom") || "",
          simpel: r("simpel") ? "ja" : "nee", voorlezen: r("voorlezen") || 0, banque: r("banque") || 0, zelfHulp: doneLabels(r("gedaan")) });
      });
      // hoofdstukken
      const sd = l.stepsDone || {};
      ((info.chapters && info.chapters(thema)) || []).forEach((c) => {
        let cv = ""; const refl = []; let gedaan = 0, laatst = 0;
        c.steps.forEach((s, i) => {
          if (sd[c.id + ":" + i]) gedaan++;
          const ts = a["tijd:" + c.id + ":" + i]; if (ts && ts > laatst) laatst = ts;
          if (s.type === "reflect") (s.questions || []).forEach((q, qi) => {
            const v = a[c.id + ":" + i + ":r" + qi];
            if (typeof s.cultuurvraag === "number" && qi === s.cultuurvraag) { cv = v || ""; return; }
            if (filled(v)) refl.push((typeof q === "string" ? q : (q && q.q) || "vraag " + (qi + 1)) + " → " + v);
          });
        });
        let ok = 0, tot = 0;
        Object.keys(a).forEach((k) => { if (k.indexOf("quiz:" + c.id + ":") === 0 && Array.isArray(a[k])) { tot++; if (a[k][0] === 1) ok++; } });
        const imm = Object.keys(a).some((k) => new RegExp("^imm:(?:[a-z]+:)?" + c.id + ":done$").test(k) && a[k]);
        const g = (k) => a["gesprek:" + c.id + ":" + k] || "";
        // belevenissen zijn per hoofdstuknummer opgeslagen (ch2), hoofdstukken per id (ca2)
        const pre = [c.id + ":", "ch" + c.num + ":"];
        const kk = kaarten(a).filter((k) => pre.some((p) => k.id.indexOf(p) === 0));
        const tn = Object.keys(a).filter((k) => pre.some((p) => k.indexOf("nu:" + p) === 0) && filled(a[k])).map((k) => { const kt = kaarten(a).find((x) => "nu:" + x.id === k); return (kt ? kt.titel : k.slice(3)) + " → " + a[k]; });
        if (!gedaan && !cv && !refl.length && !g("ik") && !kk.length && !a["lees:" + c.id]) return;
        rij({ soort: "hoofdstuk", id: c.id, titel: "H" + c.num + " " + c.title, stappen: gedaan + "/" + c.steps.length, hstKlaar: laatst ? dt(laatst) : "",
          quiz: tot ? ok + "/" + tot : "", belevenis: imm ? "ja" : "", reflecties: refl.join(" | "), cultuurvraag: cv, gesprekIk: g("ik"), gesprekAnder: g("ander"), gesprekSamen: g("samen"),
          leestekst: a["lees:" + c.id] ? a["lees:" + c.id] + ((info.teksten && (info.teksten(thema) || []).find((t) => t.id === a["lees:" + c.id])) ? " (" + (info.teksten(thema).find((t) => t.id === a["lees:" + c.id]).level) + ")" : "") + " · " + (a["lees:" + c.id + ":route"] || "") + (a["lees:" + c.id + ":zelfgekozen"] ? " · zelf gekozen" : "") + (a["read:" + a["lees:" + c.id] + ":klaar"] ? " · gelezen" : "") : "",
          kaarten: kk.length || "", toenNu: tn.join(" | "), voorspelling: a["voorsp:" + c.id] || "", voorspKlopt: a["voorsp:" + c.id + ":klopt"] ? a["voorsp:" + c.id + ":klopt"] + (a["voorsp:" + c.id + ":waarom"] ? " — " + a["voorsp:" + c.id + ":waarom"] : "") : "" });
      });
      // eindtekst + keuzes
      const story = (a["atelier:story"] || "").toString().trim();
      const cw = (CULTUURWOORDEN[thema] || []).filter((w) => story.toLowerCase().indexOf(w) !== -1);
      const rollen = Object.keys(a).filter((k) => /^persp:/.test(k)).map((k) => k.split(":").slice(1, 2)[0] + "=" + (a[k] || []).join("/"));
      const mijnCode = leerlingCode(l);
      const gekozen = (Array.isArray(a["atelier:kaarten"]) ? a["atelier:kaarten"] : []).map((id) => kaarten(a).find((k) => k.id === id)).filter(Boolean);
      const ontvangen = sorted.filter((x) => (x.answers || {})["galerij:reactie:" + mijnCode]).length;
      if (story || rollen.length) rij({ soort: "eindtekst", id: "atelier", eindtekst: story, woorden: story ? story.split(/\s+/).filter(Boolean).length : 0,
        cultuurdetail: story ? (cw.length ? "ja (" + cw.join(", ") + ")" : "nee") : "", rollen: rollen.join(" · "),
        kaartenGekozen: gekozen.map((k) => k.titel + (kaartVerwerkt(k, story) ? " ✓" : "")).join(" · "),
        docentFeedback: (l.docentFeedback && l.docentFeedback.tekst) || "", galerijGedeeld: a["galerij:gedeeld"] ? "ja" : "nee", galerijReacties: Object.keys(a).filter((k) => /^galerij:reactie:/.test(k)).length, galerijOntvangen: ontvangen });
    });
    return out;
  }
  function leerprocesCsv(leerlingen, info) {
    const R = leerprocesObjecten(leerlingen, info);
    const cel = (v) => csvCel(v === undefined ? "" : v);
    return "\ufeff" + [COLS.map((c) => csvCel(c[1])).join(";")].concat(R.map((r) => COLS.map((c) => cel(r[c[0]])).join(";"))).join("\r\n");
  }
  function leerprocesSamenvatting(leerlingen, info) {
    const R = leerprocesObjecten(leerlingen, Object.assign({}, info, { metNamen: false }));
    const wrap = el("div", {});
    const teksten = R.filter((r) => r.soort === "tekst");
    const begonnen = teksten.filter((r) => r.fase > 0).length, af = teksten.filter((r) => r.afgemaakt === "ja").length;
    const hulp = (r) => (r.simpel === "ja" ? 1 : 0) + (r.voorlezen > 0 ? 1 : 0) + (r.banque > 0 ? 1 : 0);
    const simpel = teksten.filter((r) => r.simpel === "ja").length, voor = teksten.filter((r) => r.voorlezen > 0).length, banq = teksten.filter((r) => r.banque > 0).length;
    const zelf = {}; teksten.forEach((r) => (r.zelfHulp || []).forEach((x) => { zelf[x] = (zelf[x] || 0) + 1; }));
    const top = Object.keys(zelf).sort((x, y) => zelf[y] - zelf[x]).slice(0, 4).map((x) => x + " (" + zelf[x] + "×)").join(" · ");
    // begin vs eind: eerste twee teksten van elke leerling vs. de rest
    const vroeg = teksten.filter((r) => r.volgnr <= 2), laat = teksten.filter((r) => r.volgnr > 2);
    const gem = (L) => L.length ? (L.reduce((s, r) => s + hulp(r), 0) / L.length).toFixed(1) : "–";
    const afp = (L) => L.length ? Math.round(100 * L.filter((r) => r.afgemaakt === "ja").length / L.length) + "%" : "–";
    const drie = teksten.filter((r) => filled(r.boodschap) && filled(r.tijd) && filled(r.mening)).length;
    const erv = {}; teksten.forEach((r) => { if (r.ervaring) erv[r.ervaring] = (erv[r.ervaring] || 0) + 1; });
    const hst = R.filter((r) => r.soort === "hoofdstuk");
    const eind = R.filter((r) => r.soort === "eindtekst" && r.eindtekst);
    const pct = (x, n) => n ? Math.round(100 * x / n) + "%" : "–";
    const lijst = [
      ["DV1 · leesfasen", begonnen + " teksten begonnen · " + af + " helemaal afgemaakt (" + pct(af, begonnen) + ") · afgemaakt bij de eerste 2 teksten: " + afp(vroeg) + ", daarna: " + afp(laat)],
      ["DV1 · hoe ging het lezen?", Object.keys(erv).length ? Object.keys(erv).map((k) => k + ": " + erv[k]).join(" · ") : "nog geen antwoorden"],
      ["DV1 · na het lezen", drie + " van " + teksten.length + " teksten met boodschap, tijd én eigen mening"],
      ["DV2 · hulp", "makkelijkere versie bij " + simpel + " · voorlezen bij " + voor + " · Banque bij " + banq + " teksten" + (top ? " · zelf genoemd: " + top : "")],
      ["DV2 · hulp begin → eind", "gemiddeld " + gem(vroeg) + " soorten hulp per tekst bij de eerste 2 teksten, " + gem(laat) + " daarna"],
      ["DV3 · cultuur", hst.filter((r) => filled(r.cultuurvraag)).length + " cultuurvragen beantwoord · " + hst.filter((r) => r.belevenis === "ja").length + " belevenissen afgerond · " + hst.reduce((n, r) => n + (r.kaarten || 0), 0) + " cultuurkaarten verzameld · " + hst.reduce((n, r) => n + (r.toenNu ? r.toenNu.split(" | ").length : 0), 0) + " keer « toen en nu » ingevuld"],
      ["DV1 · voorspellingen", hst.filter((r) => r.voorspelling).length + " voorspellingen · klopte: " + ["Ja", "Deels", "Nee"].map((o) => o.toLowerCase() + " " + hst.filter((r) => (r.voorspKlopt || "").indexOf(o) === 0).length).join(", ")],
      ["DV4 · gesprek en reflectie", hst.filter((r) => filled(r.gesprekSamen)).length + " gesprekken met verslag · " + hst.filter((r) => r.reflecties).length + " hoofdstukken met reflecties"],
      ["DV4 · eindtekst", eind.length + " eindteksten · " + eind.filter((r) => /^ja/.test(r.cultuurdetail)).length + " met een cultuurdetail · " + eind.filter((r) => (r.kaartenGekozen || "").split(" · ").filter((x) => / ✓$/.test(x)).length >= 2).length + " met 2 verwerkte cultuurkaarten"],
      ["DV4 · klasgalerij", R.filter((r) => r.galerijGedeeld === "ja").length + " teksten gedeeld · " + R.reduce((n, r) => n + (r.galerijReacties || 0), 0) + " reacties gegeven"],
      ["DV5 · houding", "zie 🧭 Begin- en eindmeting"]
    ];
    wrap.append(el("h4", { text: "📊 Leerproces van de klas" }), el("table", { class: "ok-tabel" }, lijst.map(([k, v]) => el("tr", {}, [el("td", { text: k }), el("td", { text: v })]))),
      el("p", { class: "read-hint", text: "Gebaseerd op " + leerlingen.length + " leerling(en). Alle antwoorden staan per leerling in de CSV, met een vaste code per leerling (dezelfde als in de meting-CSV)." }));
    return wrap;
  }

  /* ---------------------------------------------------------------------
     P7 — feedback van de docent op de eindtekst (alleen als de docent dit per klas aanzet)
     opgeslagen in het voortgangsdocument van de leerling: docentFeedback { tekst, datum }
     --------------------------------------------------------------------- */
  function docentFeedbackInvoer(ctx) {
    // ctx: { leerling, opslaan(tekst) → Promise }
    const box = el("div", { class: "docent-feedback" });
    const fb = ctx.leerling.docentFeedback || {};
    box.append(el("h4", { text: "💬 Jouw feedback op de eindtekst" }));
    const ta = el("textarea", { class: "textarea-input", placeholder: "Wat gaat goed, en wat is één ding om te verbeteren? De leerling ziet dit in het atelier en op het dashboard.", style: "min-height:70px" });
    ta.value = fb.tekst || "";
    const status = el("p", { class: "read-hint", text: fb.datum ? "Laatst opgeslagen: " + new Date(fb.datum).toLocaleDateString("nl-NL") : "" });
    const b = el("button", { type: "button", class: "btn btn-royal small", text: "💾 Feedback opslaan" });
    b.addEventListener("click", () => {
      if (ta.value.trim().length < 3) { status.textContent = "Schrijf eerst je feedback."; return; }
      b.disabled = true;
      Promise.resolve(ctx.opslaan(ta.value.trim())).then(() => { status.textContent = "✓ Opgeslagen — de leerling ziet dit de volgende keer dat hij de app opent."; }).catch(() => { status.textContent = "Opslaan mislukt."; }).then(() => { b.disabled = false; });
    });
    box.append(ta, b, status);
    return box;
  }
  function feedbackVoorLeerling(laad) {
    // laad: Promise<voortgangsdoc|null> → toont de feedback zodra die er is
    const box = el("div", { class: "docent-feedback-leerling", style: "display:none" });
    Promise.resolve(laad).then((d) => {
      const fb = d && d.docentFeedback;
      if (!fb || !fb.tekst) return;
      box.style.display = "";
      box.append(el("h3", { text: "💬 Feedback van je docent" }), el("p", { class: "docent-feedback-tekst", text: fb.tekst }),
        el("p", { class: "read-hint", text: (fb.datum ? new Date(fb.datum).toLocaleDateString("nl-NL") + " · " : "") + "Lees de feedback en verbeter je tekst in het atelier." }));
    }).catch(() => {});
    return box;
  }

  /* observatielogboek van de docent (alleen op dit apparaat, niet online) */
  const LOGKEY = (code) => "flf_logboek_" + (code || "alle");
  const Logboek = {
    lees: (code) => { try { return JSON.parse(localStorage.getItem(LOGKEY(code)) || "[]"); } catch (e) { return []; } },
    schrijf: (code, lijst) => { try { localStorage.setItem(LOGKEY(code), JSON.stringify(lijst)); } catch (e) {} },
    csv: (code) => "\ufeff" + ["datum;klas;les;begin aan tekst;hulp vragen;gesprekken;opvallend"].concat(Logboek.lees(code).map((r) => [r.datum, code, r.les, r.begin, r.hulp, r.gesprek, r.opvallend].map(csvCel).join(";"))).join("\r\n"),
    kaart: function (code) {
      const wrap = el("div", { class: "logboek" });
      const velden = [["les", "Les / hoofdstuk"], ["begin", "Hoe begonnen leerlingen aan de tekst?"], ["hulp", "Wanneer en waarvoor vroegen ze hulp?"], ["gesprek", "Hoe verliepen de gesprekken in tweetallen?"], ["opvallend", "Opvallende uitspraken of momenten"]];
      const inputs = {};
      const form = el("div", {});
      velden.forEach(([k, lbl]) => { const ta = el(k === "les" ? "input" : "textarea", { class: "textarea-input", placeholder: lbl }); if (k !== "les") ta.style.minHeight = "48px"; inputs[k] = ta; form.append(el("label", { text: lbl, style: "font-weight:600;display:block;margin:6px 0 2px" }), ta); });
      const lijst = el("div", {});
      function teken() {
        lijst.innerHTML = "";
        const L = Logboek.lees(code);
        if (!L.length) { lijst.append(el("p", { class: "read-hint", text: "Nog geen notities voor deze klas." })); return; }
        L.slice().reverse().forEach((r) => lijst.append(el("div", { class: "logboek-item" }, [el("strong", { text: r.datum + (r.les ? " · " + r.les : "") }), el("p", { text: [r.begin, r.hulp, r.gesprek, r.opvallend].filter(Boolean).join(" — ") })])));
      }
      const opslaan = el("button", { class: "btn btn-royal small", text: "💾 Notitie opslaan" });
      opslaan.addEventListener("click", () => {
        const r = { datum: new Date().toISOString().slice(0, 10) }; let iets = false;
        velden.forEach(([k]) => { r[k] = inputs[k].value.trim(); if (r[k]) iets = true; });
        if (!iets) return;
        const L = Logboek.lees(code); L.push(r); Logboek.schrijf(code, L);
        velden.forEach(([k]) => { inputs[k].value = ""; }); teken();
      });
      const dl = el("button", { class: "btn btn-gold small", text: "⬇️ Download logboek (CSV)" });
      dl.addEventListener("click", () => download("logboek_" + (code || "alle") + "_" + new Date().toISOString().slice(0, 10) + ".csv", Logboek.csv(code)));
      wrap.append(el("h4", { text: "📝 Observatielogboek" + (code ? " — " + code : "") }),
        el("p", { class: "read-hint", text: "Kort na elke les invullen. Dit wordt alleen op dit apparaat bewaard (niet online), dus download het af en toe." }),
        form, el("div", { style: "display:flex;gap:8px;margin:8px 0" }, [opslaan, dl]), lijst);
      teken();
      return wrap;
    }
  };

  window.Onderzoek = {
    Klasinst: Klasinst, TEKSTVRAGEN: TEKSTVRAGEN, hulpTerugblik: hulpTerugblik, tel: tel,
    vulAan: vulAan, gesprekKaart: gesprekKaart, CULTUURVRAAG: CULTUURVRAAG, GESPREK: GESPREK, CULTUURWOORDEN: CULTUURWOORDEN,
    METING: METING, metingKaart: metingKaart, metingKlaar: metingKlaar, vulAanMeting: vulAanMeting, metingCsv: metingCsv, metingSamenvatting: metingSamenvatting,
    leerprocesCsv: leerprocesCsv, leerprocesSamenvatting: leerprocesSamenvatting, leerlingCode: leerlingCode, Logboek: Logboek, voorspellingKaart: voorspellingKaart, leesKaart: leesKaart, LEESPLAN: LEESPLAN, docentFeedbackInvoer: docentFeedbackInvoer, feedbackVoorLeerling: feedbackVoorLeerling, toenNu: toenNu, kaarten: kaarten, kaartenKiezer: kaartenKiezer, galerij: galerij, download: download
  };
  // banque-gebruik tellen (P3)
  document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#banque-launcher") && window.__ozTel) window.__ozTel("banque"); }, true);
})();

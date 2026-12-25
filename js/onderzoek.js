/* =========================================================================
   ONDERZOEK — vaste terugblikvragen per hoofdstuk + export voor de docent
   Elk hoofdstuk eindigt met dezelfde korte terugblik, zodat je de antwoorden
   per hoofdstuk en per thema kunt vergelijken (ontwerponderzoek 3Hb:
   « Hoe kan een didactisch ontwerp bijdragen aan het toegankelijk maken van
   Franse literatuur en cultuur? »).

   Zelf aanpassen? Verander de teksten hieronder. Verander de « id » niet als
   er al leerlingen hebben ingevuld (dan klopt je export niet meer).
     schaal – stellingen 1 (helemaal oneens) t/m 5 (helemaal eens); {S} = de schrijver
     hulp   – wat hielp bij het begrijpen? (meerdere keuzes mogelijk)
     open   – open vragen (korte antwoorden)
   ========================================================================= */
(function () {
  "use strict";
  const VRAGEN = {
    schaal: [
      { id: "l1", tekst: "Ik begreep de Franse tekst(en) in dit hoofdstuk.", thema: "toegankelijk: begrip" },
      { id: "l2", tekst: "Ik weet nu meer over de tijd en de cultuur van {S}.", thema: "cultuur: kennis" },
      { id: "l3", tekst: "Ik vond dit hoofdstuk interessant.", thema: "betekenisvol: interesse" },
      { id: "l4", tekst: "Wat ik las, had iets te maken met mijn eigen leven of de wereld van nu.", thema: "betekenisvol: relevantie" },
      { id: "l5", tekst: "Ik durf nu beter zelf een Franse tekst te lezen.", thema: "toegankelijk: zelfvertrouwen" }
    ],
    hulp: {
      id: "hulp", tekst: "Wat hielp jou het meest om de tekst te begrijpen? (kies er één of meer)",
      opties: [
        { id: "woordhulp", label: "📖 De woordhulp onder de zinnen" },
        { id: "makkelijk", label: "🟢 De makkelijkere versie / oefentekst" },
        { id: "voorlezen", label: "🔊 Het voorlezen" },
        { id: "beelden", label: "🖼️ De beelden, foto's en de belevenis" },
        { id: "tijdreis", label: "⏳ De tijdreis / het keuzepad" },
        { id: "gids", label: "💬 De uitleg van de gids" },
        { id: "strategie", label: "🧭 De leesstrategie (sleutelzinnen, vragen, schema)" },
        { id: "samen", label: "👥 Overleggen met een klasgenoot of de docent" },
        { id: "niets", label: "🤷 Niets hielp echt" }
      ]
    },
    open: [
      { id: "o1", tekst: "Wat maakte de tekst of de cultuur moeilijk — of juist leuk? Leg kort uit.", ph: "Moeilijk/leuk vond ik … omdat …" }
    ]
  };
  const SCHAAL_LABELS = ["helemaal oneens", "oneens", "neutraal", "eens", "helemaal eens"];
  const K = (chId, id) => "onderzoek:" + chId + ":" + id;

  function el(tag, attrs, kids) {
    const e = document.createElement(tag);
    Object.keys(attrs || {}).forEach((k) => { if (k === "text") e.textContent = attrs[k]; else if (k === "html") e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach((c) => { if (c) e.append(c); });
    return e;
  }

  /* ---- het blok onder de reflectievragen ----
     ctx: { chId, answers, bewaar(), schrijver } → geeft { node, compleet() } */
  function blok(ctx) {
    const a = ctx.answers;
    const S = ctx.schrijver || "de schrijver";
    const box = el("div", { class: "onderzoek-blok" });
    box.append(el("h4", { text: "📊 Kort terugblikken" }),
      el("p", { class: "read-hint", text: "Deze vragen helpen je docent om de lessen beter te maken. Er zijn geen goede of foute antwoorden — wees eerlijk!" }));
    VRAGEN.schaal.forEach((v) => {
      const rij = el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: v.tekst.replace("{S}", S) })]);
      const knoppen = el("div", { class: "ok-schaal" });
      for (let i = 1; i <= 5; i++) {
        const b = el("button", { type: "button", class: "ok-knop" + (a[K(ctx.chId, v.id)] === i ? " gekozen" : ""), title: SCHAAL_LABELS[i - 1], text: String(i) });
        b.addEventListener("click", () => { a[K(ctx.chId, v.id)] = i; knoppen.querySelectorAll(".ok-knop").forEach((x) => x.classList.toggle("gekozen", x === b)); ctx.bewaar(); });
        knoppen.append(b);
      }
      rij.append(el("div", { class: "ok-schaalwrap" }, [el("span", { class: "ok-eind", text: "oneens" }), knoppen, el("span", { class: "ok-eind", text: "eens" })]));
      box.append(rij);
    });
    const hk = K(ctx.chId, VRAGEN.hulp.id);
    const gekozen = new Set(Array.isArray(a[hk]) ? a[hk] : []);
    const chips = el("div", { class: "ok-chips" });
    VRAGEN.hulp.opties.forEach((o) => {
      const c = el("button", { type: "button", class: "ok-chip" + (gekozen.has(o.id) ? " gekozen" : ""), text: o.label });
      c.addEventListener("click", () => {
        if (gekozen.has(o.id)) gekozen.delete(o.id); else gekozen.add(o.id);
        if (o.id === "niets" && gekozen.has("niets")) { [...gekozen].forEach((x) => { if (x !== "niets") gekozen.delete(x); }); }
        else if (o.id !== "niets") gekozen.delete("niets");
        chips.querySelectorAll(".ok-chip").forEach((x, i) => x.classList.toggle("gekozen", gekozen.has(VRAGEN.hulp.opties[i].id)));
        a[hk] = [...gekozen]; ctx.bewaar();
      });
      chips.append(c);
    });
    box.append(el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: VRAGEN.hulp.tekst }), chips]));
    VRAGEN.open.forEach((v) => {
      const ta = el("textarea", { class: "textarea-input", placeholder: v.ph || "" });
      ta.value = a[K(ctx.chId, v.id)] || "";
      ta.addEventListener("input", () => { a[K(ctx.chId, v.id)] = ta.value; ctx.bewaar(); });
      box.append(el("div", { class: "ok-rij" }, [el("div", { class: "ok-vraag", text: v.tekst }), ta]));
    });
    function compleet() {
      const okSchaal = VRAGEN.schaal.every((v) => typeof a[K(ctx.chId, v.id)] === "number");
      const okHulp = Array.isArray(a[hk]) && a[hk].length > 0;
      return okSchaal && okHulp;
    }
    return { node: box, compleet: compleet };
  }

  /* ---- hoofdstukken zonder reflectiestap krijgen er één (alleen de terugblik) ---- */
  function vulAan(chapters) {
    (chapters || []).forEach((c) => {
      if (!c.steps.some((s) => s.type === "reflect")) {
        c.steps.push({ type: "reflect", title: "Terugblik op dit hoofdstuk", intro: "Kijk even terug op wat je in dit hoofdstuk hebt gedaan.", questions: [], alleenOnderzoek: true });
      }
    });
  }
  function isLaatsteReflect(ch, idx) {
    let last = -1; ch.steps.forEach((s, i) => { if (s.type === "reflect") last = i; });
    return last === idx;
  }

  /* ---- export & samenvatting voor de docent ---- */
  function csvCel(v) {
    if (v === undefined || v === null) return "";
    const s = Array.isArray(v) ? v.join(", ") : String(v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  // leerlingen: [{name, classCode, answers}] · info: { themaVan(code), titelVan(thema, chId), metNamen }
  function rijen(leerlingen, info) {
    const sorted = leerlingen.slice().sort((x, y) => (x.classCode + x.name).localeCompare(y.classCode + y.name));
    const out = [];
    sorted.forEach((l, li) => {
      const a = l.answers || {};
      const code = "L" + String(li + 1).padStart(2, "0");
      const chIds = [];
      Object.keys(a).forEach((k) => { const m = /^onderzoek:([^:]+):/.exec(k); if (m && chIds.indexOf(m[1]) === -1) chIds.push(m[1]); });
      chIds.forEach((chId) => {
        const r = { klas: l.classCode, thema: info.themaVan(l.classCode), leerling: info.metNamen ? l.name : code, hoofdstuk: chId, titel: info.titelVan(info.themaVan(l.classCode), chId) };
        VRAGEN.schaal.forEach((v) => { r[v.id] = a[K(chId, v.id)]; });
        r.hulp = a[K(chId, "hulp")] || [];
        VRAGEN.open.forEach((v) => { r[v.id] = a[K(chId, v.id)] || ""; });
        // de inhoudelijke reflectieantwoorden van dit hoofdstuk erbij
        const refl = Object.keys(a).filter((k) => k.indexOf(chId + ":") === 0 && /:r\d+$/.test(k)).sort().map((k) => (a[k] || "").toString().trim()).filter(Boolean);
        r.reflectie = refl.join(" || ");
        out.push(r);
      });
    });
    return out;
  }
  function csv(leerlingen, info) {
    const R = rijen(leerlingen, info);
    const kop = ["klas", "thema", "leerling", "hoofdstuk", "titel"].concat(VRAGEN.schaal.map((v) => v.id + " " + v.tekst.replace("{S}", "de schrijver")), [VRAGEN.hulp.tekst], VRAGEN.open.map((v) => v.tekst), ["inhoudelijke reflectie"]);
    const lines = [kop.map(csvCel).join(";")];
    R.forEach((r) => {
      lines.push([r.klas, r.thema, r.leerling, r.hoofdstuk, r.titel].concat(VRAGEN.schaal.map((v) => r[v.id]), [r.hulp.map((id) => (VRAGEN.hulp.opties.find((o) => o.id === id) || { label: id }).label.replace(/^\S+\s/, ""))], VRAGEN.open.map((v) => r[v.id]), [r.reflectie]).map(csvCel).join(";"));
    });
    return "\ufeff" + lines.join("\r\n");
  }
  function download(naam, tekst) {
    const blob = new Blob([tekst], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = naam; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  // samenvatting: gemiddelde per hoofdstuk + top hulpmiddelen
  function samenvatting(leerlingen, info) {
    const R = rijen(leerlingen, Object.assign({}, info, { metNamen: false }));
    const wrap = el("div", { class: "onderzoek-samenvatting" });
    if (!R.length) { wrap.append(el("p", { class: "read-hint", text: "Nog geen terugblikken ingevuld." })); return wrap; }
    const groep = {};
    R.forEach((r) => { const g = r.thema + " · " + r.hoofdstuk; (groep[g] = groep[g] || { titel: r.titel, rows: [] }).rows.push(r); });
    const tbl = el("table", { class: "ok-tabel" });
    const th = el("tr", {}, [el("th", { text: "Hoofdstuk" }), el("th", { text: "n" })].concat(VRAGEN.schaal.map((v) => el("th", { title: v.tekst.replace("{S}", "de schrijver"), text: v.id.toUpperCase() })), [el("th", { text: "Hielp het meest" })]));
    tbl.append(th);
    Object.keys(groep).forEach((g) => {
      const rows = groep[g].rows;
      const gem = (id) => { const xs = rows.map((r) => r[id]).filter((x) => typeof x === "number"); return xs.length ? (xs.reduce((s, x) => s + x, 0) / xs.length).toFixed(1) : "–"; };
      const tel = {}; rows.forEach((r) => r.hulp.forEach((id) => { tel[id] = (tel[id] || 0) + 1; }));
      const top = Object.keys(tel).sort((x, y) => tel[y] - tel[x]).slice(0, 3).map((id) => ((VRAGEN.hulp.opties.find((o) => o.id === id) || { label: id }).label.split(" ")[0]) + " " + tel[id]).join("  ");
      tbl.append(el("tr", {}, [el("td", { text: g + (groep[g].titel && groep[g].titel !== g ? " — " + groep[g].titel : "") }), el("td", { text: String(rows.length) })].concat(VRAGEN.schaal.map((v) => el("td", { text: gem(v.id) })), [el("td", { text: top })])));
    });
    wrap.append(tbl, el("p", { class: "read-hint", text: "Gemiddelde op een schaal van 1–5. " + VRAGEN.schaal.map((v) => v.id.toUpperCase() + " = " + v.thema).join(" · ") }));
    return wrap;
  }

  window.Onderzoek = { VRAGEN: VRAGEN, blok: blok, vulAan: vulAan, isLaatsteReflect: isLaatsteReflect, csv: csv, download: download, samenvatting: samenvatting };
})();

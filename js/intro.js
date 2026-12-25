/* =========================================================
   intro.js — intropagina volgens « hele taak eerst »
   1. De eindopdracht (wat maak je, waaraan moet het voldoen)
   2. Een voorbeeld van het eindproduct
   3. De route: wat elk hoofdstuk oplevert voor de eindopdracht
   4. Kort: hoe werkt de app?
   Teksten: js/intro-standaard.js, per klas aan te passen in Klaswerk → 🏁 Intro
   (opgeslagen in Firestore: klasmateriaal/{klascode}.intro).
   ========================================================= */
(function () {
  "use strict";

  function h(tag, props) {
    const e = document.createElement(tag);
    props = props || {};
    for (const k in props) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "style" && typeof v === "string") e.style.cssText = v;
      else if (k.slice(0, 2) === "on" && typeof v === "function") e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "value") e.value = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    e.append = function () { Element.prototype.append.apply(this, [].slice.call(arguments).flat(5).filter(function (c) { return c != null && c !== false; })); };
    for (let i = 2; i < arguments.length; i++) [].concat(arguments[i]).flat(5).forEach(function (c) { if (c == null || c === false) return; e.appendChild(c.nodeType ? c : document.createTextNode(String(c))); });
    return e;
  }
  const db = (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore() : null;
  const STD = function (thema) { const s = window.INTRO_STANDAARD || {}; return s[thema] || s.lafontaine || {}; };
  const regels = (t) => String(t || "").split("\n").map((r) => r.trim()).filter(Boolean);
  const veilig = (u) => { u = String(u || "").trim(); return /^https?:\/\//i.test(u) ? u : ""; };
  function datumNL(iso) { const d = new Date(iso + "T12:00:00"); return isNaN(d) ? iso : d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" }); }

  /* Klasinstellingen over de standaard heen leggen (lege velden = standaard) */
  function samen(thema, eigen) {
    const s = JSON.parse(JSON.stringify(STD(thema)));
    eigen = eigen || {};
    ["eindTitel", "eindTaak", "deadline"].forEach(function (k) { if (eigen[k]) s[k] = eigen[k]; });
    if (eigen.eisen && eigen.eisen.length) s.eisen = eigen.eisen;
    if (eigen.app && eigen.app.length) s.app = eigen.app;
    s.voorbeeld = s.voorbeeld || {};
    if (eigen.voorbeeld) ["titel", "tekst", "link", "uitleg"].forEach(function (k) { if (eigen.voorbeeld[k] != null && eigen.voorbeeld[k] !== "") s.voorbeeld[k] = eigen.voorbeeld[k]; });
    s.route = Object.assign({}, s.route || {}, eigen.route || {});
    return s;
  }
  async function laadKlasIntro(code) {
    if (!db || !code) return null;
    try { const d = await db.collection("klasmateriaal").doc(code).get(); return d.exists ? (d.data().intro || null) : null; } catch (e) { return undefined; }
  }

  /* ---------- CSS ---------- */
  (function () {
    if (document.getElementById("intro-css")) return;
    const s = document.createElement("style"); s.id = "intro-css";
    s.textContent = `
.ti-eind{background:linear-gradient(135deg,#fffaf0,#f7ecd2);border:3px solid var(--gold,#c79a3b);border-radius:20px;padding:22px 24px;margin:0 0 18px;box-shadow:0 8px 24px rgba(40,25,10,.16)}
.ti-label{display:inline-block;background:var(--royal,#3a2c6d);color:#fff;font-family:var(--font-ui,sans-serif);font-weight:800;font-size:.78rem;letter-spacing:.6px;text-transform:uppercase;padding:4px 12px;border-radius:999px;margin-bottom:8px}
.ti-eind h2{font-family:var(--font-serif,serif);color:var(--royal,#3a2c6d);font-size:1.7rem;margin:4px 0 10px;line-height:1.2}
.ti-taak{font-size:1.08rem;line-height:1.6;color:var(--ink,#2b2119);margin:0 0 12px}
.ti-deadline{display:inline-flex;align-items:center;gap:6px;background:#fff;border:2px solid var(--wine,#8b2e3c);color:var(--wine,#8b2e3c);font-weight:800;font-family:var(--font-ui,sans-serif);padding:6px 14px;border-radius:999px;margin-bottom:12px}
.ti-eisen{background:#fff;border:1.5px solid var(--parchment-dark,#dcc38c);border-radius:14px;padding:12px 16px;margin-top:6px}
.ti-eisen h3{margin:0 0 6px;font-family:var(--font-ui,sans-serif);font-size:1rem;color:var(--royal,#3a2c6d)}
.ti-eisen ul{margin:0;padding-left:0;list-style:none}
.ti-eisen li{padding:5px 0 5px 28px;position:relative;line-height:1.45}
.ti-eisen li::before{content:"✓";position:absolute;left:4px;top:4px;width:18px;height:18px;border-radius:50%;background:#2e7d32;color:#fff;font-size:.72rem;display:grid;place-items:center;font-weight:900}
.ti-vb-tekst{white-space:pre-wrap;font-family:var(--font-serif,serif);font-size:1.08rem;line-height:1.65;background:#fffdf6;border-left:5px solid var(--gold,#c79a3b);border-radius:6px 14px 14px 6px;padding:16px 20px;margin:8px 0;box-shadow:inset 0 0 0 1px var(--parchment-dark,#dcc38c)}
.ti-vb-tekst::first-line{font-weight:800;color:var(--royal,#3a2c6d)}
.ti-note{font-size:.92rem;color:var(--ink-soft,#5b4a38);font-style:italic;margin:6px 0}
.ti-media{margin:10px 0}.ti-media img{max-width:100%;border-radius:12px;border:2px solid var(--parchment-dark,#dcc38c)}
.ti-frame{position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000}.ti-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ti-route{counter-reset:ti;margin:0;padding:0;list-style:none}
.ti-route li{display:flex;gap:14px;align-items:flex-start;padding:10px 12px;margin:8px 0;border-radius:12px;background:var(--cream,#fbf6ea);border:1px solid var(--parchment-dark,#dcc38c);cursor:pointer;transition:border-color .12s}
.ti-route li:hover{border-color:var(--gold,#c79a3b)}
.ti-route .ti-num{flex:0 0 40px;height:40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--gold-light,#e8c86a),var(--gold,#c79a3b));font-weight:900;font-family:var(--font-ui,sans-serif);font-size:1.15rem}
.ti-route .ti-hfd{font-weight:800;color:var(--royal,#3a2c6d);font-family:var(--font-ui,sans-serif)}
.ti-route .ti-lev{font-size:.95rem;color:var(--ink,#2b2119);margin-top:2px}
.ti-route li.ti-doel{border:2px solid var(--gold,#c79a3b);background:#fff6dc}
.ti-app{font-size:.95rem}
.ti-app ol{margin:4px 0 0;padding-left:22px}.ti-app li{margin:4px 0;line-height:1.45}
.ti-edit{display:block;margin-left:auto;margin-bottom:8px}
@media (max-width:640px){.ti-eind{padding:16px}.ti-eind h2{font-size:1.35rem}}
`;
    document.head.append(s);
  })();

  function media(link) {
    const u = veilig(link); if (!u) return null;
    let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (m) return h("div", { class: "ti-media ti-frame" }, h("iframe", { src: "https://www.youtube-nocookie.com/embed/" + m[1], title: "Voorbeeld", allowfullscreen: true, loading: "lazy" }));
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return h("div", { class: "ti-media ti-frame" }, h("iframe", { src: "https://player.vimeo.com/video/" + m[1], title: "Voorbeeld", allowfullscreen: true, loading: "lazy" }));
    if (/\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(u)) return h("div", { class: "ti-media" }, h("img", { src: u, alt: "Voorbeeld van een eindproduct" }));
    return h("div", { class: "ti-media" }, h("a", { class: "btn btn-gold", href: u, target: "_blank", rel: "noopener" }, "👀 Bekijk het voorbeeld"));
  }

  /* ---------- tekenen ---------- */
  function teken(view, ctx, d) {
    view.innerHTML = "";
    if (ctx.bewerk) view.append(h("button", { class: "btn btn-ghost small ti-edit", onClick: ctx.bewerk }, "✏️ Intro voor mijn klas aanpassen"));

    view.append(h("div", { class: "intro-hero" },
      ctx.gidsImg ? h("img", { src: ctx.gidsImg, alt: ctx.gidsNaam || "", class: "intro-portrait" }) : null,
      h("div", { class: "intro-hero-txt" }, h("h1", { class: "intro-title" }, "Bienvenue !"), h("p", { class: "intro-subtitle" }, "= Welkom! Dit ga je maken:"))));

    // 1. EINDOPDRACHT
    const eind = h("section", { class: "ti-eind", "data-ti": "eindopdracht" },
      h("span", { class: "ti-label" }, "🏁 Jouw eindopdracht"),
      h("h2", {}, d.eindTitel || "Eindopdracht"),
      h("p", { class: "ti-taak" }, d.eindTaak || ""),
      d.deadline ? h("div", { class: "ti-deadline" }, "⏰ Inleveren: " + datumNL(d.deadline)) : null);
    if ((d.eisen || []).length) eind.append(h("div", { class: "ti-eisen" }, h("h3", {}, "Je eindproduct is goed als…"), h("ul", {}, d.eisen.map((e) => h("li", {}, e)))));
    view.append(eind);

    // 2. VOORBEELD
    const vb = d.voorbeeld || {};
    const vbSec = h("section", { class: "activity-card intro-section", "data-ti": "voorbeeld" }, h("h2", { class: "intro-h2" }, "👀 " + (vb.titel || "Zo kan het eruitzien")));
    if (vb.tekst) vbSec.append(h("div", { class: "ti-vb-tekst" }, vb.tekst), ctx.speak ? h("button", { class: "btn btn-ghost small", onClick: function () { ctx.speak(vb.tekst.replace(/\n+/g, " "), "fr-FR"); } }, "🔊 Lees het voorbeeld voor") : null);
    vbSec.append(media(vb.link));
    if (vb.uitleg) vbSec.append(h("p", { class: "ti-note" }, vb.uitleg));
    if (!vb.tekst && !veilig(vb.link) && ctx.go) vbSec.append(h("button", { class: "btn btn-ghost small", onClick: function () { ctx.go("videotheque"); } }, "🎬 Naar de Vidéothèque"));
    view.append(vbSec);

    // 3. ROUTE
    const route = h("ol", { class: "ti-route" });
    const chs = ctx.chapters || [];
    chs.forEach(function (c, i) {
      const lev = (d.route || {})[c.id];
      const li = h("li", { class: i === chs.length - 1 ? "ti-doel" : null, onClick: function () { if (ctx.go) ctx.go("chapter", c.num); } },
        h("span", { class: "ti-num" }, c.emoji || String(c.num)),
        h("div", {}, h("div", { class: "ti-hfd" }, "H" + c.num + " · " + c.title), lev ? h("div", { class: "ti-lev" }, "→ " + lev) : null));
      route.append(li);
    });
    view.append(h("section", { class: "activity-card intro-section", "data-ti": "route" },
      h("h2", { class: "intro-h2" }, "🗺️ Zo kom je daar"),
      h("p", { class: "ti-note", style: "font-style:normal" }, "Elk hoofdstuk levert een stukje van je eindopdracht op. In het laatste hoofdstuk maak je hem af."),
      route));

    // 4. APP-UITLEG (kort)
    view.append(h("section", { class: "activity-card intro-section ti-app", "data-ti": "app" },
      h("h2", { class: "intro-h2" }, "ℹ️ Kort: hoe werkt de app?"),
      h("ol", {}, (d.app || []).map((r) => h("li", {}, r)))));

    view.append(h("div", { class: "intro-big" },
      h("span", { class: "intro-fin" }, "Tu es prêt(e) ? = Ben je klaar?"),
      h("p", {}, "Begin bij hoofdstuk 1 — op weg naar je eindopdracht!"),
      h("button", { class: "btn btn-gold big", onClick: function () { if (ctx.go) ctx.go("map"); } }, "🗺️ Commencer ! — Beginnen!")));
  }

  function render(view, ctx) {
    ctx = ctx || {};
    const thema = ctx.thema || "lafontaine";
    const cacheKey = "flf_intro_klas_" + (ctx.classCode || "");
    let eigen = null;
    try { eigen = JSON.parse(localStorage.getItem(cacheKey) || "null"); } catch (e) {}
    teken(view, ctx, samen(thema, eigen));
    if (!ctx.classCode) return;
    laadKlasIntro(ctx.classCode).then(function (nieuw) {
      if (nieuw === undefined) return;               // offline: cache houden
      const oud = JSON.stringify(eigen || null), nw = JSON.stringify(nieuw || null);
      try { if (nieuw) localStorage.setItem(cacheKey, nw); else localStorage.removeItem(cacheKey); } catch (e) {}
      if (oud !== nw && view.isConnected) teken(view, ctx, samen(thema, nieuw));
    });
  }

  /* ---------- bewerken (in Klaswerk, per klas) ---------- */
  function hoofdstukkenVan(thema) {
    if (thema !== "lafontaine" && window.THEMA_PAKKETTEN && window.THEMA_PAKKETTEN[thema]) return window.THEMA_PAKKETTEN[thema].chapters || [];
    if (thema === "lafontaine" && typeof CHAPTERS !== "undefined") return CHAPTERS;
    if (window.THEMA_PAKKETTEN && window.THEMA_PAKKETTEN.lafontaine && thema === "lafontaine") return window.THEMA_PAKKETTEN.lafontaine.chapters || [];
    return Object.keys(STD(thema).route || {}).map(function (id, i) { return { id: id, num: i + 1, title: id }; });
  }
  function editor(box, opt) {
    // opt: { thema, materiaal (wordt aangepast: .intro), opslaan(knop) }
    const thema = opt.thema || "lafontaine";
    const std = STD(thema);
    const m = opt.materiaal;
    const e = JSON.parse(JSON.stringify(m.intro || {}));
    e.voorbeeld = e.voorbeeld || {}; e.route = e.route || {};
    box.innerHTML = "";
    const kaart = h("div", { class: "kw-card" });
    box.append(kaart);
    kaart.append(h("h3", {}, "🏁 Intro voor deze klas"),
      h("p", { class: "kw-muted" }, "De intro volgt « hele taak eerst »: eerst de eindopdracht en een voorbeeld, dan de route, dan een korte uitleg van de app. Laat een veld leeg om de standaardtekst te houden (die staat lichtgrijs in het veld). Thema van deze klas: " + thema + "."));
    function veld(label, waarde, standaard, opties, zet) {
      const el = opties && opties.rij ? h("input", { type: opties.type || "text", style: "width:100%" }) : h("textarea", { style: "min-height:" + ((opties && opties.hoogte) || 80) + "px" });
      el.value = waarde || "";
      el.placeholder = standaard || "";
      el.addEventListener("input", function () { zet(el.value); });
      kaart.append(h("label", { style: "display:block;font-weight:800;margin:14px 0 4px;color:var(--royal)" }, label), el);
      return el;
    }
    veld("Titel van de eindopdracht", e.eindTitel, std.eindTitel, { rij: true }, (v) => e.eindTitel = v.trim());
    veld("Wat maakt de leerling, voor wie en waarom?", e.eindTaak, std.eindTaak, { hoogte: 100 }, (v) => e.eindTaak = v.trim());
    veld("Inleverdatum (optioneel)", e.deadline, "", { rij: true, type: "date" }, (v) => e.deadline = v);
    veld("Je eindproduct is goed als… (één eis per regel)", (e.eisen || []).join("\n"), (std.eisen || []).join("\n"), { hoogte: 120 }, (v) => e.eisen = regels(v));
    veld("Voorbeeld — kopje", e.voorbeeld.titel, (std.voorbeeld || {}).titel, { rij: true }, (v) => e.voorbeeld.titel = v.trim());
    veld("Voorbeeld — tekst van een eindproduct (bijv. een tekst van een oud-leerling, met toestemming)", e.voorbeeld.tekst, (std.voorbeeld || {}).tekst, { hoogte: 160 }, (v) => e.voorbeeld.tekst = v.trim());
    veld("Voorbeeld — link naar een video, PDF of afbeelding (YouTube/Vimeo wordt in de app getoond)", e.voorbeeld.link, (std.voorbeeld || {}).link || "https://…", { rij: true, type: "url" }, (v) => e.voorbeeld.link = v.trim());
    veld("Voorbeeld — toelichting (één zin)", e.voorbeeld.uitleg, (std.voorbeeld || {}).uitleg, { rij: true }, (v) => e.voorbeeld.uitleg = v.trim());
    kaart.append(h("label", { style: "display:block;font-weight:800;margin:16px 0 4px;color:var(--royal)" }, "Route — wat levert elk hoofdstuk op voor de eindopdracht?"));
    hoofdstukkenVan(thema).forEach(function (c) {
      const inp = h("input", { type: "text", style: "width:100%" });
      inp.value = e.route[c.id] || ""; inp.placeholder = (std.route || {})[c.id] || "";
      inp.addEventListener("input", function () { if (inp.value.trim()) e.route[c.id] = inp.value.trim(); else delete e.route[c.id]; });
      kaart.append(h("div", { class: "kw-row" }, h("span", { class: "kw-fix", style: "min-width:200px;font-weight:700" }, "H" + c.num + " · " + c.title), inp));
    });
    veld("Kort: hoe werkt de app? (één stap per regel)", (e.app || []).join("\n"), (std.app || []).join("\n"), { hoogte: 100 }, (v) => e.app = regels(v));
    const opslaan = h("button", { class: "kw-btn kw-btn-gold", "data-kw": "intro-opslaan" }, "💾 Intro opslaan");
    opslaan.addEventListener("click", function () {
      const schoon = JSON.parse(JSON.stringify(e));
      ["eindTitel", "eindTaak", "deadline"].forEach(function (k) { if (!schoon[k]) delete schoon[k]; });
      if (!schoon.eisen || !schoon.eisen.length) delete schoon.eisen;
      if (!schoon.app || !schoon.app.length) delete schoon.app;
      Object.keys(schoon.voorbeeld).forEach(function (k) { if (!schoon.voorbeeld[k]) delete schoon.voorbeeld[k]; });
      m.intro = schoon;
      opt.opslaan(opslaan);
    });
    const herstel = h("button", { class: "kw-btn kw-btn-rood" }, "↩️ Standaardtekst terugzetten");
    herstel.addEventListener("click", function () {
      if (!confirm("Alle aanpassingen aan de intro van deze klas wissen en de standaardtekst gebruiken?")) return;
      m.intro = {}; opt.opslaan(herstel); editor(box, opt);
    });
    kaart.append(h("div", { class: "kw-row", style: "margin-top:16px" }, opslaan, herstel));
    // voorbeeldweergave
    const vbBox = h("div", { style: "margin-top:18px;border-top:2px dashed var(--parchment-dark);padding-top:14px" });
    const toon = h("button", { class: "kw-btn" }, "👁️ Bekijk hoe leerlingen het zien");
    toon.addEventListener("click", function () { vbBox.innerHTML = ""; const v = h("div"); vbBox.append(v); teken(v, { chapters: hoofdstukkenVan(thema) }, samen(thema, e)); });
    kaart.append(toon, vbBox);
  }

  window.Intro = { render: render, editor: editor, standaard: STD, samen: samen };
})();

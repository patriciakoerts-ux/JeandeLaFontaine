/* =========================================================
   klaswerk.js — Klaswerk per klas
   - Docentaccounts (Firebase Authentication, e-mail + wachtwoord)
   - Elke klas heeft één eigenaar (docent); alleen die docent beheert
     planning, rubrics, video's en opdrachten, en ziet het ingeleverde werk.
   - Leerlingen zien het klaswerk van hún klas en leveren in.

   Firestore:
     klassen/{code}            { code, klasNaam, docentNaam, ownerUid, ownerEmail, created }
     klasmateriaal/{code}      { planning:[], planningLink, rubrics:[], videos:[], opdrachten:[], updated }
     inleveringen/{code__opdrachtId__uid}
                               { classCode, opdrachtId, uid, naam, tekst, link, ingeleverd, bijgewerkt, versie, beoordeling? }
   ========================================================= */
(function () {
  "use strict";

  /* ---------- basis ---------- */
  const hasFb = typeof firebase !== "undefined" && typeof firebase.firestore === "function";
  const db = hasFb ? firebase.firestore() : null;
  const auth = hasFb && typeof firebase.auth === "function" ? firebase.auth() : null;
  let user = null;            // ingelogde docent (Firebase-gebruiker) of null
  let authReady = !auth;      // zonder auth-SDK: meteen "klaar"
  const listeners = [];

  function h(tag, props) {
    const e = document.createElement(tag);
    props = props || {};
    for (const k in props) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k === "style" && typeof v === "string") e.style.cssText = v;
      else if (k.slice(0, 2) === "on" && typeof v === "function") e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "value") e.value = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    // append() van de browser maakt van null de tekst "null": filter lege kinderen eruit
    e.append = function () { Element.prototype.append.apply(this, [].slice.call(arguments).flat(5).filter(function (c) { return c != null && c !== false; })); };
    for (let i = 2; i < arguments.length; i++) {
      [].concat(arguments[i]).flat(5).forEach(function (c) {
        if (c == null || c === false) return;
        e.append(c.nodeType ? c : document.createTextNode(String(c)));
      });
    }
    return e;
  }
  function toast(msg) {
    if (typeof window.__kwToast === "function") return window.__kwToast(msg);
    let t = document.getElementById("kw-toast");
    if (!t) { t = h("div", { id: "kw-toast", class: "kw-toast" }); document.body.append(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  const uidNieuw = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function datumNL(iso) {
    if (!iso) return "";
    const d = new Date(iso + (iso.length === 10 ? "T12:00:00" : ""));
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "long" });
  }
  function tijdNL(ms) {
    if (!ms) return "";
    const d = new Date(ms);
    return d.toLocaleDateString("nl-NL", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  }
  function eindVanDag(iso) { const d = new Date(iso + "T23:59:59"); return isNaN(d) ? null : d.getTime(); }
  function dagenTot(iso) {
    const d = new Date(iso + "T12:00:00"); if (isNaN(d)) return null;
    const n = new Date(); n.setHours(12, 0, 0, 0);
    return Math.round((d.getTime() - n.getTime()) / 86400000);
  }
  function foutTekst(e) {
    const c = (e && e.code) || "";
    if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found") || c.includes("invalid-login")) return "E-mailadres of wachtwoord klopt niet.";
    if (c.includes("email-already-in-use")) return "Met dit e-mailadres bestaat al een account. Kies « Inloggen ».";
    if (c.includes("weak-password")) return "Kies een wachtwoord van minstens 8 tekens.";
    if (c.includes("invalid-email")) return "Dit is geen geldig e-mailadres.";
    if (c.includes("too-many-requests")) return "Te veel pogingen. Wacht even en probeer het opnieuw.";
    if (c.includes("operation-not-allowed")) return "Inloggen met e-mail staat nog uit in Firebase (zie de handleiding).";
    if (c.includes("permission-denied")) return "Geen toestemming: dit hoort bij een klas van een andere docent, of de beveiligingsregels zijn nog niet bijgewerkt.";
    if (c.includes("network")) return "Geen internetverbinding.";
    return (e && e.message) || "Er ging iets mis.";
  }

  /* ---------- auth ----------
     Een Firebase-account alleen is niet genoeg: een docent is pas « goedgekeurd » als er een
     document docenten/{uid} bestaat. Dat document kan alleen worden aangemaakt met de geheime
     docentcode die in Firestore staat (instellingen/docentcode) — Firebase controleert die code
     zelf in de beveiligingsregels; de code staat nergens in de app. */
  async function isGoedgekeurd(u) {
    if (!u || !db) return false;
    try { const d = await db.collection("docenten").doc(u.uid).get(); return d.exists; } catch (e) { return false; }
  }
  async function activeer(u, code, naam) {
    await db.collection("docenten").doc(u.uid).set({ code: String(code || "").trim(), naam: naam || naamVan(u), email: u.email || "", created: Date.now() });
  }
  let bevestigd = null;
  if (auth) {
    auth.onAuthStateChanged(async function (u) {
      let goed = null;
      if (u && !u.isAnonymous) goed = (bevestigd === u.uid || await isGoedgekeurd(u)) ? u : null;
      if (u && bevestigd === u.uid) goed = u;      // net goedgekeurd terwijl de controle liep
      if (!u) bevestigd = null;
      user = goed;
      authReady = true;
      listeners.forEach(function (cb) { try { cb(user); } catch (e) { console.warn(e); } });
    });
  }
  function onChange(cb) { listeners.push(cb); if (authReady) { try { cb(user); } catch (e) {} } }
  function naamVan(u) { return (u && (u.displayName || (u.email || "").split("@")[0])) || "Docent"; }
  function meldGoed(u) { bevestigd = u.uid; user = u; listeners.forEach(function (cb) { try { cb(user); } catch (e) {} }); }

  /* Stap 1 van docent-inloggen: de docentcode. Firebase controleert die zelf
     (regel « docentcode/{poging} » mag alleen gelezen worden als de poging de juiste code is);
     de code staat dus niet in de app. */
  async function codeKlopt(code) {
    code = String(code || "").trim();
    if (!code || code.length > 100 || /[\/]/.test(code)) return false;
    try { await db.collection("docentcode").doc(code).get(); return true; }
    catch (e) { if (String(e && e.code).includes("permission")) return false; throw e; }
  }

  function openLogin(onOk) {
    if (!auth) { toast("Docent-inloggen is niet beschikbaar (Firebase Auth niet geladen)."); return; }
    let modus = "code";        // code | in | nieuw
    let docentcode = "";
    const ov = h("div", { class: "kw-overlay", onClick: function (e) { if (e.target === ov) sluit(); } });
    const kaart = h("div", { class: "kw-login" });
    ov.append(kaart);
    document.body.append(ov);
    let wachtend = null;
    function sluit() { ov.remove(); if (wachtend && !user) auth.signOut().catch(function () {}); }
    function klaar(u) { wachtend = null; ov.remove(); meldGoed(u); toast("✅ Ingelogd als " + naamVan(u)); if (onOk) onOk(u); }
    function teken() {
      kaart.innerHTML = "";
      const fout = h("p", { class: "kw-fout" });
      if (modus === "code") {
        const code = h("input", { type: "password", placeholder: "Docentcode", autocomplete: "off", "data-kw": "docentcode" });
        const knop = h("button", { class: "kw-btn kw-btn-gold", type: "submit" }, "Verder →");
        const form = h("form", { class: "kw-form", onSubmit: async function (e) {
          e.preventDefault(); fout.textContent = "";
          if (!code.value.trim()) { fout.textContent = "Vul de docentcode in."; return; }
          knop.disabled = true; knop.textContent = "Controleren…";
          try {
            if (await codeKlopt(code.value)) { docentcode = code.value.trim(); modus = "in"; teken(); return; }
            fout.textContent = "Onjuiste docentcode.";
          } catch (err) { fout.textContent = foutTekst(err); }
          knop.disabled = false; knop.textContent = "Verder →";
        } }, code, fout, knop);
        kaart.append(h("div", { class: "kw-login-kop" }, "🔑 Docent"), h("p", { class: "kw-sub" }, "Vul eerst de docentcode in."), form,
          h("button", { class: "kw-link kw-sluit", type: "button", onClick: sluit }, "Annuleren"));
        setTimeout(function () { code.focus(); }, 30);
        return;
      }
      const tabs = h("div", { class: "kw-tabs" },
        h("button", { class: "kw-tab" + (modus === "in" ? " on" : ""), type: "button", onClick: function () { modus = "in"; teken(); } }, "Inloggen"),
        h("button", { class: "kw-tab" + (modus === "nieuw" ? " on" : ""), type: "button", onClick: function () { modus = "nieuw"; teken(); } }, "Account maken"));
      const naam = h("input", { type: "text", placeholder: "Je naam (bijv. Mevr. Jansen)", autocomplete: "name" });
      const mail = h("input", { type: "email", placeholder: "E-mailadres", autocomplete: "email" });
      const ww = h("input", { type: "password", placeholder: modus === "nieuw" ? "Wachtwoord (min. 8 tekens)" : "Wachtwoord", autocomplete: modus === "nieuw" ? "new-password" : "current-password" });
      const knopTekst = modus === "nieuw" ? "Account maken" : "Inloggen";
      const knop = h("button", { class: "kw-btn kw-btn-gold", type: "submit" }, knopTekst);
      const form = h("form", { class: "kw-form", onSubmit: async function (e) {
        e.preventDefault(); fout.textContent = ""; fout.style.color = "";
        if (modus === "nieuw" && naam.value.trim().length < 2) { fout.textContent = "Vul je naam in."; return; }
        if (modus === "nieuw" && ww.value.length < 8) { fout.textContent = "Kies een wachtwoord van minstens 8 tekens."; return; }
        knop.disabled = true; knop.textContent = "Even geduld…";
        try {
          if (modus === "nieuw") {
            const cred = await auth.createUserWithEmailAndPassword(mail.value.trim(), ww.value);
            const u = cred.user;
            try { await activeer(u, docentcode, naam.value.trim()); }
            catch (err) {
              try { if (u && u.delete) await u.delete(); } catch (e2) {}
              try { await auth.signOut(); } catch (e3) {}
              const x = new Error("code"); x.code = "kw/docentcode"; throw x;
            }
            if (u.updateProfile) await u.updateProfile({ displayName: naam.value.trim() });
            klaar(u);
          } else {
            const cred = await auth.signInWithEmailAndPassword(mail.value.trim(), ww.value);
            wachtend = cred.user;
            if (!(await isGoedgekeurd(cred.user))) {
              // account van vóór de docentcode: nu goedkeuren met de ingevulde code
              try { await activeer(cred.user, docentcode); }
              catch (err) { const x = new Error("code"); x.code = "kw/docentcode"; throw x; }
            }
            klaar(cred.user);
          }
        } catch (err) {
          if (err && err.code === "kw/docentcode") { fout.textContent = "De docentcode is niet geaccepteerd. Probeer opnieuw."; modus = "code"; setTimeout(teken, 1500); }
          else fout.textContent = foutTekst(err);
          knop.disabled = false; knop.textContent = knopTekst;
        }
      } });
      if (modus === "nieuw") form.append(naam);
      form.append(mail, ww, fout, knop);
      const vergeten = modus === "in" ? h("button", { class: "kw-link", type: "button", onClick: async function () {
        const adres = mail.value.trim();
        if (!adres) { fout.textContent = "Vul eerst je e-mailadres in."; return; }
        try { await auth.sendPasswordResetEmail(adres); fout.style.color = "#2e7d32"; fout.textContent = "📧 We hebben je een mail gestuurd om je wachtwoord opnieuw in te stellen."; }
        catch (err) { fout.textContent = foutTekst(err); }
      } }, "Wachtwoord vergeten?") : null;
      kaart.append(h("div", { class: "kw-login-kop" }, "🔑 Docent"),
        h("p", { class: "kw-sub" }, modus === "nieuw" ? "✅ Docentcode klopt. Maak nu je eigen docentaccount: jouw klassen en het ingeleverde werk zijn alleen voor jou zichtbaar." : "✅ Docentcode klopt. Log in met je docentaccount, of maak er een."),
        tabs, form, vergeten, h("button", { class: "kw-link kw-sluit", type: "button", onClick: sluit }, "Annuleren"));
      setTimeout(function () { (modus === "nieuw" ? naam : mail).focus(); }, 30);
    }
    teken();
  }
  async function logout() { if (auth) await auth.signOut(); user = null; }

  /* ---------- data ---------- */
  async function getKlas(code) {
    if (!db || !code) return null;
    try { const d = await db.collection("klassen").doc(code).get(); return d.exists ? d.data() : null; } catch (e) { return null; }
  }
  async function eigenKlassen() {
    if (!db || !user) return [];
    const snap = await db.collection("klassen").where("ownerUid", "==", user.uid).get();
    return snap.docs.map((d) => d.data()).sort((a, b) => (b.created || 0) - (a.created || 0));
  }
  async function claimKlas(code, meta) {
    if (!user) throw new Error("Log eerst in als docent.");
    const bestaand = await getKlas(code);
    if (bestaand && bestaand.ownerUid && bestaand.ownerUid !== user.uid) { const e = new Error("Deze klas is al van een andere docent."); e.code = "permission-denied"; throw e; }
    await db.collection("klassen").doc(code).set({
      code: code, klasNaam: (meta && meta.klasNaam) || code, docentNaam: (meta && meta.docentNaam) || naamVan(user),
      ownerUid: user.uid, ownerEmail: user.email || "", created: (meta && meta.created) || Date.now()
    });
  }
  async function verwijderKlasData(code) {
    if (!db || !user) return;
    try {
      const snap = await db.collection("inleveringen").where("classCode", "==", code).get();
      const b = db.batch(); snap.docs.forEach((d) => b.delete(d.ref)); if (snap.docs.length) await b.commit();
    } catch (e) {}
    try { await db.collection("klasmateriaal").doc(code).delete(); } catch (e) {}
    try { await db.collection("klassen").doc(code).delete(); } catch (e) {}
  }
  const leegMateriaal = () => ({ planning: [], planningLink: "", rubrics: [], videos: [], opdrachten: [], intro: {}, instellingen: { meting: false, ranglijst: "aan", gesprek: true, voorspelling: true, galerij: true, docentFeedback: false } });
  async function laadMateriaal(code) {
    if (!db) return leegMateriaal();
    try {
      const d = await db.collection("klasmateriaal").doc(code).get();
      return Object.assign(leegMateriaal(), d.exists ? d.data() : {});
    } catch (e) { return leegMateriaal(); }
  }
  async function bewaarMateriaal(code, m) {
    const schoon = JSON.parse(JSON.stringify({ planning: m.planning, planningLink: m.planningLink || "", rubrics: m.rubrics, videos: m.videos, opdrachten: m.opdrachten, intro: m.intro || {}, instellingen: Object.assign({ meting: false, ranglijst: "aan", gesprek: true, voorspelling: true, galerij: true, docentFeedback: false }, m.instellingen || {}) }));
    schoon.updated = Date.now();
    await db.collection("klasmateriaal").doc(code).set(schoon);
  }
  const inlId = (code, opdrId, uid) => code + "__" + opdrId + "__" + uid;
  async function laadInlevering(code, opdrId, uid) {
    try { const d = await db.collection("inleveringen").doc(inlId(code, opdrId, uid)).get(); return d.exists ? d.data() : null; } catch (e) { return undefined; }
  }

  /* ---------- video ---------- */
  function videoEmbed(url) {
    url = (url || "").trim();
    let m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (m) return "https://www.youtube-nocookie.com/embed/" + m[1];
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return "https://player.vimeo.com/video/" + m[1];
    return null;
  }
  function veiligeLink(url) { url = (url || "").trim(); return /^https?:\/\//i.test(url) ? url : ""; }
  function videoBlok(v) {
    const emb = videoEmbed(v.url);
    return h("div", { class: "kw-video" },
      h("div", { class: "kw-video-titel" }, "🎬 " + (v.titel || "Video")),
      v.uitleg ? h("p", { class: "kw-muted" }, v.uitleg) : null,
      emb ? h("div", { class: "kw-video-frame" }, h("iframe", { src: emb, title: v.titel || "video", allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen", allowfullscreen: true, loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin" }))
        : (veiligeLink(v.url) ? h("a", { class: "kw-btn", href: veiligeLink(v.url), target: "_blank", rel: "noopener" }, "▶ Open de video") : h("p", { class: "kw-muted" }, "(geen geldige link)")));
  }

  /* ---------- rubric weergave ---------- */
  function rubricMax(r) { const pts = (r.niveaus || []).map((n) => +n.punten || 0); return (r.criteria || []).length * (pts.length ? Math.max.apply(null, pts) : 0); }
  function rubricTabel(r, keuze, onKies) {
    const t = h("table", { class: "kw-rubric" });
    const kop = h("tr", {}, h("th", {}, "Criterium"));
    (r.niveaus || []).forEach((n) => kop.append(h("th", {}, n.naam, h("span", { class: "kw-pt" }, (+n.punten || 0) + " pt"))));
    t.append(h("thead", {}, kop));
    const body = h("tbody");
    (r.criteria || []).forEach(function (c, ci) {
      const tr = h("tr", {}, h("td", { class: "kw-crit" }, c.naam || ("Criterium " + (ci + 1))));
      (r.niveaus || []).forEach(function (n, ni) {
        const gekozen = keuze && keuze[ci] === ni;
        const td = h("td", { class: "kw-cel" + (gekozen ? " gekozen" : "") + (onKies ? " klikbaar" : "") }, (c.beschrijvingen || [])[ni] || "");
        if (onKies) td.addEventListener("click", function () { onKies(ci, ni); });
        tr.append(td);
      });
      body.append(tr);
    });
    t.append(body);
    return h("div", { class: "kw-rubric-wrap" }, t);
  }
  function standaardRubric() {
    return {
      id: "r" + uidNieuw(), titel: "Nieuwe rubric",
      niveaus: [{ naam: "Onvoldoende", punten: 1 }, { naam: "Voldoende", punten: 2 }, { naam: "Goed", punten: 3 }, { naam: "Uitstekend", punten: 4 }],
      criteria: [
        { naam: "Inhoud", beschrijvingen: ["Opdracht niet of nauwelijks uitgevoerd.", "De belangrijkste onderdelen zijn aanwezig.", "Alle onderdelen zijn aanwezig en goed uitgewerkt.", "Alles is aanwezig, origineel en zeer goed uitgewerkt."] },
        { naam: "Taalgebruik (Frans)", beschrijvingen: ["Veel fouten, moeilijk te begrijpen.", "Begrijpelijk, met fouten.", "Weinig fouten, gevarieerde woorden.", "Vrijwel foutloos en rijk taalgebruik."] }
      ]
    };
  }

  /* ---------- CSS ---------- */
  (function css() {
    if (document.getElementById("kw-css")) return;
    const s = document.createElement("style"); s.id = "kw-css";
    s.textContent = `
.kw-wrap{max-width:1000px;margin:0 auto}
.kw-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:4px 0 18px;padding:16px 20px;border-radius:18px;background:linear-gradient(135deg,rgba(58,44,109,.92),rgba(43,33,25,.92));border:2px solid var(--gold-deep,#9c7420);color:#f2e6c9}
.kw-head h2{margin:0;font-family:var(--font-script,serif);color:var(--gold-light,#e8c86a);font-size:1.7rem}
.kw-head .kw-sub{color:#e9dcc0;margin:2px 0 0}
.kw-head .kw-right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.kw-card{background:var(--cream,#fbf6ea);border:1.5px solid var(--parchment-dark,#dcc38c);border-radius:16px;padding:18px 20px;margin-bottom:16px;box-shadow:0 4px 14px rgba(40,25,10,.12);color:var(--ink,#2b2119)}
.kw-card h3{margin:0 0 10px;color:var(--royal,#3a2c6d);font-family:var(--font-ui,sans-serif);font-size:1.2rem}
.kw-muted{color:var(--ink-soft,#5b4a38);font-size:.92rem;margin:4px 0 8px}
.kw-sub{color:var(--ink-soft,#5b4a38);font-size:.92rem}
.kw-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;border:1.5px solid var(--royal,#3a2c6d);background:#fff;color:var(--royal,#3a2c6d);font-weight:700;font-family:var(--font-ui,sans-serif);font-size:.92rem;cursor:pointer;text-decoration:none}
.kw-btn:hover{background:#f3eefc}
.kw-btn:disabled{opacity:.55;cursor:default}
.kw-btn-gold{background:linear-gradient(135deg,var(--gold-light,#e8c86a),var(--gold,#c79a3b));border-color:var(--gold-deep,#9c7420);color:var(--ink,#2b2119)}
.kw-btn-gold:hover{filter:brightness(1.05);background:linear-gradient(135deg,var(--gold-light,#e8c86a),var(--gold,#c79a3b))}
.kw-btn-rood{border-color:#b03a2e;color:#b03a2e}
.kw-btn-klein{padding:4px 10px;font-size:.82rem}
.kw-link{background:none;border:none;color:var(--royal,#3a2c6d);text-decoration:underline;cursor:pointer;font:inherit;font-size:.9rem;padding:4px}
.kw-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.kw-tab{padding:8px 14px;border-radius:999px;border:1.5px solid var(--parchment-dark,#dcc38c);background:#fff;color:var(--ink,#2b2119);font-weight:700;font-family:var(--font-ui,sans-serif);cursor:pointer;font-size:.92rem}
.kw-tab.on{background:var(--royal,#3a2c6d);border-color:var(--royal,#3a2c6d);color:#fff}
.kw-fout{color:#b03a2e;font-size:.88rem;min-height:1.2em;margin:4px 0}
.kw-ok{color:#2e7d32}
.kw-form{display:flex;flex-direction:column;gap:8px}
.kw-wrap input[type=text],.kw-wrap input[type=url],.kw-wrap input[type=date],.kw-wrap input[type=number],.kw-wrap select,.kw-wrap textarea,.kw-login input{padding:9px 11px;border:1.5px solid var(--parchment-dark,#dcc38c);border-radius:9px;font-size:.95rem;font-family:var(--font-ui,sans-serif);background:#fff;color:var(--ink,#2b2119);box-sizing:border-box;max-width:100%}
.kw-wrap textarea{width:100%;min-height:90px;resize:vertical;font-family:var(--font-serif,serif);font-size:1rem;line-height:1.5}
.kw-overlay{position:fixed;inset:0;background:rgba(20,12,6,.6);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px}
.kw-login{background:var(--cream,#fbf6ea);border:2px solid var(--gold,#c79a3b);border-radius:18px;padding:24px;max-width:400px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.4);color:var(--ink,#2b2119)}
.kw-login-kop{font-family:var(--font-ui,sans-serif);font-weight:900;font-size:1.4rem;color:var(--royal,#3a2c6d);margin-bottom:4px}
.kw-login .kw-sluit{display:block;margin:6px auto 0}
.kw-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0}
.kw-row>*{flex:1 1 140px}
.kw-row>.kw-btn,.kw-row>.kw-fix{flex:0 0 auto}
.kw-tabel{width:100%;border-collapse:collapse;font-family:var(--font-ui,sans-serif);font-size:.93rem}
.kw-tabel th{background:var(--royal,#3a2c6d);color:#fff;text-align:left;padding:8px 10px}
.kw-tabel th:first-child{border-top-left-radius:10px}.kw-tabel th:last-child{border-top-right-radius:10px}
.kw-tabel td{padding:8px 10px;border-bottom:1px solid var(--parchment-dark,#dcc38c);vertical-align:top}
.kw-tabel tr.nu td{background:#fff4cf;font-weight:700}
.kw-rubric-wrap{overflow-x:auto}
.kw-rubric{border-collapse:separate;border-spacing:4px;width:100%;min-width:560px;font-family:var(--font-ui,sans-serif);font-size:.86rem}
.kw-rubric th{background:var(--royal,#3a2c6d);color:#fff;padding:8px;border-radius:8px;text-align:center}
.kw-pt{display:block;font-weight:400;font-size:.75rem;opacity:.85}
.kw-crit{font-weight:800;color:var(--royal,#3a2c6d);background:#f1e8d2;border-radius:8px;padding:8px;width:18%}
.kw-cel{background:#fff;border:1.5px solid var(--parchment-dark,#dcc38c);border-radius:8px;padding:8px;vertical-align:top;line-height:1.35}
.kw-cel.klikbaar{cursor:pointer}.kw-cel.klikbaar:hover{border-color:var(--gold,#c79a3b)}
.kw-cel.gekozen{background:#e8f4e5;border-color:#2e7d32;box-shadow:inset 0 0 0 2px #2e7d32;font-weight:700}
.kw-opdracht{border-left:6px solid var(--gold,#c79a3b)}
.kw-status{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.8rem;font-weight:800;font-family:var(--font-ui,sans-serif)}
.kw-s-open{background:#eee;color:#555}.kw-s-in{background:#dfeefb;color:#1f4e79}.kw-s-laat{background:#fde2dc;color:#9c2a1b}.kw-s-cijfer{background:#e2f3e0;color:#1d5e22}
.kw-dl{font-family:var(--font-ui,sans-serif);font-size:.88rem;color:var(--ink-soft,#5b4a38);margin:2px 0 8px}
.kw-dl.urgent{color:#b03a2e;font-weight:800}
.kw-feedback{background:#fff;border:1.5px solid #2e7d32;border-radius:12px;padding:12px 14px;margin-top:10px}
.kw-cijfer{font-size:2rem;font-weight:900;color:#1d5e22;font-family:var(--font-ui,sans-serif)}
.kw-video{margin-bottom:16px}
.kw-video-titel{font-weight:800;font-family:var(--font-ui,sans-serif);color:var(--royal,#3a2c6d)}
.kw-video-frame{position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000;margin-top:6px}
.kw-video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.kw-edit-item{background:#fff;border:1.5px dashed var(--parchment-dark,#dcc38c);border-radius:12px;padding:12px;margin-bottom:10px}
.kw-leerling{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;background:#fff;border:1px solid var(--parchment-dark,#dcc38c);margin-bottom:6px;flex-wrap:wrap}
.kw-leerling .kw-naam{font-weight:800;min-width:140px}
.kw-leerling .kw-btn{margin-left:auto}
.kw-tekst{white-space:pre-wrap;background:#fff;border:1px solid var(--parchment-dark,#dcc38c);border-radius:10px;padding:12px;font-family:var(--font-serif,serif);font-size:1.02rem;line-height:1.55;max-height:420px;overflow:auto}
.kw-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(30px);background:#2b2119;color:#fff;padding:10px 18px;border-radius:12px;opacity:0;transition:.25s;z-index:100001;font-family:var(--font-ui,sans-serif)}
.kw-toast.show{opacity:1;transform:translateX(-50%)}
.kw-leeg{padding:16px;text-align:center;color:var(--ink-soft,#5b4a38);font-style:italic}
.kw-teller{font-family:var(--font-ui,sans-serif);font-size:.8rem;color:var(--ink-soft,#5b4a38);text-align:right}
@media (max-width:640px){.kw-head{padding:14px}.kw-head h2{font-size:1.35rem}.kw-card{padding:14px}}
`;
    document.head.append(s);
  })();

  /* =========================================================
     LEERLING
     ========================================================= */
  async function renderLeerling(view, ctx) {
    const wrap = h("div", { class: "kw-wrap" });
    view.append(wrap);
    const code = ctx.classCode;
    if (!code) {
      wrap.append(h("div", { class: "kw-card" }, h("h3", {}, "📋 Klaswerk"), h("p", {}, "Je zit nog niet in een klas. Vraag je docent om de klascode.")));
      return;
    }
    wrap.append(h("div", { class: "kw-leeg" }, "Klaswerk laden…"));
    const [klas, m] = await Promise.all([getKlas(code), laadMateriaal(code)]);
    wrap.innerHTML = "";
    wrap.append(h("div", { class: "kw-head" },
      h("div", {}, h("h2", {}, "📋 Klaswerk"), h("div", { class: "kw-sub" }, "Klas " + ((klas && klas.klasNaam) || code) + (klas && klas.docentNaam ? " · " + klas.docentNaam : ""))),
      h("div", { class: "kw-right" }, ctx.docentLogin ? h("button", { class: "kw-link", style: "color:#e9dcc0", onClick: ctx.docentLogin }, "Docent? Log in") : null)));
    const leeg = !m.opdrachten.length && !m.planning.length && !m.planningLink && !m.videos.length && !m.rubrics.length;
    if (leeg) { wrap.append(h("div", { class: "kw-card kw-leeg" }, "Je docent heeft voor deze klas nog niets klaargezet.")); return; }

    let tab = m.opdrachten.length ? "opdr" : m.planning.length || m.planningLink ? "plan" : m.videos.length ? "vid" : "rub";
    const tabs = h("div", { class: "kw-tabs" });
    const inhoud = h("div");
    wrap.append(tabs, inhoud);
    const TABS = [["opdr", "📥 Opdrachten", m.opdrachten.length], ["plan", "📅 Planning", m.planning.length || m.planningLink], ["rub", "📏 Beoordeling", m.rubrics.length], ["vid", "🎬 Uitlegvideo's", m.videos.length]];
    function tekenTabs() {
      tabs.innerHTML = "";
      TABS.forEach(function (t) { if (t[2]) tabs.append(h("button", { class: "kw-tab" + (tab === t[0] ? " on" : ""), "data-kwtab": t[0], onClick: function () { tab = t[0]; tekenTabs(); teken(); } }, t[1])); });
    }
    function teken() {
      inhoud.innerHTML = "";
      if (tab === "plan") inhoud.append(planningLeerling(m));
      else if (tab === "rub") m.rubrics.forEach((r) => inhoud.append(h("div", { class: "kw-card" }, h("h3", {}, "📏 " + r.titel), h("p", { class: "kw-muted" }, "Maximaal " + rubricMax(r) + " punten."), rubricTabel(r))));
      else if (tab === "vid") inhoud.append(h("div", { class: "kw-card" }, h("h3", {}, "🎬 Uitlegvideo's"), m.videos.map(videoBlok)));
      else m.opdrachten.filter((o) => o.zichtbaar !== false).forEach((o) => inhoud.append(opdrachtLeerling(o, m, code, ctx)));
    }
    tekenTabs(); teken();
  }

  function planningLeerling(m) {
    const card = h("div", { class: "kw-card" }, h("h3", {}, "📅 Planning"));
    if (veiligeLink(m.planningLink)) card.append(h("p", {}, h("a", { class: "kw-btn", href: veiligeLink(m.planningLink), target: "_blank", rel: "noopener" }, "📄 Open de volledige planning")));
    if (m.planning.length) {
      const t = h("table", { class: "kw-tabel" }, h("thead", {}, h("tr", {}, h("th", {}, "Wanneer"), h("th", {}, "Wat doe je?"), h("th", {}, "Inleveren / deadline"))));
      const b = h("tbody");
      const nu = Date.now();
      let nuGezet = false;
      m.planning.forEach(function (r) {
        const tr = h("tr", {}, h("td", {}, r.wanneer || ""), h("td", {}, r.wat || ""), h("td", {}, r.deadline ? datumNL(r.deadline) : "—"));
        const e = r.deadline ? eindVanDag(r.deadline) : null;
        if (!nuGezet && e && e >= nu) { tr.classList.add("nu"); nuGezet = true; }
        b.append(tr);
      });
      t.append(b);
      card.append(h("div", { style: "overflow-x:auto" }, t), h("p", { class: "kw-muted" }, "De gele regel is de eerstvolgende deadline."));
    }
    return card;
  }

  function opdrachtLeerling(o, m, code, ctx) {
    const card = h("div", { class: "kw-card kw-opdracht" });
    const rub = m.rubrics.find((r) => r.id === o.rubricId);
    const dag = o.deadline ? dagenTot(o.deadline) : null;
    card.append(h("h3", {}, o.titel || "Opdracht"));
    if (o.deadline) card.append(h("div", { class: "kw-dl" + (dag != null && dag <= 2 && dag >= 0 ? " urgent" : "") }, "⏰ Inleveren vóór " + datumNL(o.deadline) + (dag == null ? "" : dag < 0 ? " (deadline voorbij)" : dag === 0 ? " — vandaag!" : dag === 1 ? " — morgen" : " — nog " + dag + " dagen")));
    if (o.uitleg) card.append(h("div", { class: "kw-muted", style: "white-space:pre-wrap;font-size:1rem;color:var(--ink)" }, o.uitleg));
    if (rub) {
      const rb = h("div", { style: "display:none;margin-top:8px" }, rubricTabel(rub));
      card.append(h("button", { class: "kw-link", onClick: function () { rb.style.display = rb.style.display === "none" ? "block" : "none"; } }, "📏 Bekijk hoe dit beoordeeld wordt"), rb);
    }
    const vak = h("div", { style: "margin-top:12px" }, h("div", { class: "kw-leeg" }, "…"));
    card.append(vak);
    const uid = ctx.profile && ctx.profile.uid;
    if (!uid) { vak.innerHTML = ""; vak.append(h("p", { class: "kw-muted" }, "Maak eerst je profiel af om in te leveren.")); return card; }
    laadInlevering(code, o.id, uid).then(function (inl) { tekenInleveren(vak, o, rub, code, ctx, inl); });
    return card;
  }

  function tekenInleveren(vak, o, rub, code, ctx, inl) {
    vak.innerHTML = "";
    if (inl === undefined) { vak.append(h("p", { class: "kw-fout" }, "Kon je inlevering niet laden (geen verbinding?).")); return; }
    const beoordeeld = inl && inl.beoordeling;
    if (inl) {
      const laat = o.deadline && inl.ingeleverd > eindVanDag(o.deadline);
      vak.append(h("div", { class: "kw-row" },
        h("span", { class: "kw-fix" }, h("span", { class: "kw-status " + (beoordeeld ? "kw-s-cijfer" : laat ? "kw-s-laat" : "kw-s-in") }, beoordeeld ? "✓ Beoordeeld" : laat ? "Te laat ingeleverd" : "✓ Ingeleverd")),
        h("span", { class: "kw-muted" }, "Op " + tijdNL(inl.bijgewerkt || inl.ingeleverd) + (inl.versie > 1 ? " · versie " + inl.versie : ""))));
    }
    if (beoordeeld) {
      const b = inl.beoordeling;
      vak.append(h("div", { class: "kw-feedback" },
        b.cijfer != null && b.cijfer !== "" ? h("div", {}, h("span", { class: "kw-muted" }, "Cijfer: "), h("span", { class: "kw-cijfer" }, String(b.cijfer).replace(".", ","))) : null,
        b.feedback ? h("div", { style: "white-space:pre-wrap;margin-top:6px" }, h("strong", {}, "Feedback van je docent:"), h("br"), b.feedback) : null,
        rub && b.scores ? h("div", { style: "margin-top:10px" }, h("p", { class: "kw-muted" }, "Zo is je werk beoordeeld" + (b.punten != null ? " (" + b.punten + " / " + rubricMax(rub) + " punten)" : "") + ":"), rubricTabel(rub, b.scores)) : null));
      vak.append(h("details", { style: "margin-top:10px" }, h("summary", { class: "kw-link" }, "Bekijk wat je hebt ingeleverd"),
        inl.tekst ? h("div", { class: "kw-tekst", style: "margin-top:6px" }, inl.tekst) : null,
        veiligeLink(inl.link) ? h("p", {}, h("a", { href: veiligeLink(inl.link), target: "_blank", rel: "noopener" }, "🔗 " + inl.link)) : null));
      return;
    }
    if (o.gesloten) { vak.append(h("p", { class: "kw-muted" }, inl ? "Inleveren is gesloten. Je werk is ontvangen." : "🔒 Inleveren is gesloten.")); if (!inl) return; }
    const tekst = h("textarea", { placeholder: "Schrijf hier je antwoord of plak je tekst…", "data-kw": "tekst" });
    tekst.value = (inl && inl.tekst) || "";
    const teller = h("div", { class: "kw-teller" });
    const telBij = () => { const w = tekst.value.trim() ? tekst.value.trim().split(/\s+/).length : 0; teller.textContent = w + " woorden"; };
    tekst.addEventListener("input", telBij); telBij();
    const link = h("input", { type: "url", placeholder: "Link naar je bestand (OneDrive, Google Drive…) — mag leeg", style: "width:100%", "data-kw": "link" });
    link.value = (inl && inl.link) || "";
    const fout = h("p", { class: "kw-fout" });
    const knop = h("button", { class: "kw-btn kw-btn-gold", "data-kw": "inleveren" }, inl ? "🔄 Nieuwe versie inleveren" : "📤 Inleveren");
    if (o.gesloten) { tekst.disabled = true; link.disabled = true; knop.disabled = true; }
    knop.addEventListener("click", async function () {
      fout.textContent = ""; fout.classList.remove("kw-ok");
      const t = tekst.value.trim(), l = link.value.trim();
      if (!t && !l) { fout.textContent = "Schrijf iets of plak een link naar je bestand."; return; }
      if (l && !veiligeLink(l)) { fout.textContent = "Een link begint met https://"; return; }
      if (t.length > 20000) { fout.textContent = "Je tekst is te lang (max. 20.000 tekens). Lever hem in als bestand via een link."; return; }
      if (inl && !confirm("Je hebt al iets ingeleverd. Wil je dat vervangen door deze nieuwe versie?")) return;
      knop.disabled = true; knop.textContent = "Bezig…";
      const nu = Date.now();
      const doc = { classCode: code, opdrachtId: o.id, uid: ctx.profile.uid, naam: ctx.profile.name || "Leerling", tekst: t, link: l, ingeleverd: (inl && inl.ingeleverd) || nu, bijgewerkt: nu, versie: ((inl && inl.versie) || 0) + 1 };
      try {
        await db.collection("inleveringen").doc(inlId(code, o.id, ctx.profile.uid)).set(doc);
        toast("📤 Ingeleverd! Je docent kan het nu zien.");
        tekenInleveren(vak, o, rub, code, ctx, doc);
      } catch (e) {
        fout.textContent = foutTekst(e);
        knop.disabled = false; knop.textContent = inl ? "🔄 Nieuwe versie inleveren" : "📤 Inleveren";
      }
    });
    vak.append(tekst, teller, link, fout, h("div", { class: "kw-row" }, knop, h("span", { class: "kw-muted" }, "Je kunt opnieuw inleveren tot je docent het heeft beoordeeld.")));
  }

  /* =========================================================
     DOCENT
     ========================================================= */
  const LS_KLAS = "kw_docent_klas";
  async function renderDocent(view, ctx) {
    const wrap = h("div", { class: "kw-wrap" });
    view.append(wrap);
    if (!auth) { wrap.append(h("div", { class: "kw-card" }, h("h3", {}, "📋 Klaswerk"), h("p", {}, "Firebase Authentication is niet geladen. Controleer of index.html het script firebase-auth-compat.js bevat."))); return; }
    if (!user) {
      wrap.append(h("div", { class: "kw-card", style: "text-align:center" }, h("h3", {}, "📋 Klaswerk voor docenten"),
        h("p", {}, "Log in met je eigen docentaccount om planning, rubrics, video's en opdrachten voor jouw klassen klaar te zetten en het ingeleverde werk te beoordelen."),
        h("button", { class: "kw-btn kw-btn-gold", onClick: function () { openLogin(function () { view.innerHTML = ""; renderDocent(view, ctx); }); } }, "🔑 Inloggen of account maken")));
      return;
    }
    wrap.append(h("div", { class: "kw-leeg" }, "Jouw klassen laden…"));
    let klassen = [];
    try { klassen = await eigenKlassen(); } catch (e) { wrap.innerHTML = ""; wrap.append(h("div", { class: "kw-card" }, h("p", { class: "kw-fout" }, foutTekst(e)))); return; }
    wrap.innerHTML = "";
    const klasSel = h("select", { "data-kw": "klas" });
    klassen.forEach((k) => klasSel.append(h("option", { value: k.code }, (k.klasNaam || k.code) + " (" + k.code + ")")));
    const bewaard = localStorage.getItem(LS_KLAS);
    if (klassen.some((k) => k.code === bewaard)) klasSel.value = bewaard;
    wrap.append(h("div", { class: "kw-head" },
      h("div", {}, h("h2", {}, "📋 Klaswerk"), h("div", { class: "kw-sub" }, "Ingelogd als " + naamVan(user) + " · " + (user.email || ""))),
      h("div", { class: "kw-right" }, klassen.length ? klasSel : null,
        h("button", { class: "kw-btn kw-btn-klein", onClick: async function () { await logout(); if (ctx.naUitloggen) ctx.naUitloggen(); else { view.innerHTML = ""; renderDocent(view, ctx); } } }, "Uitloggen"))));
    if (!klassen.length) {
      wrap.append(h("div", { class: "kw-card" }, h("h3", {}, "Nog geen klassen"),
        h("p", {}, "Maak eerst een klas aan in 🛠️ Beheer → Klassen beheren. Bestaande klassen van vóór de docentaccounts kun je daar « claimen »."),
        ctx.naarBeheer ? h("button", { class: "kw-btn kw-btn-gold", onClick: ctx.naarBeheer }, "🛠️ Naar Beheer") : null));
      return;
    }
    const inhoud = h("div");
    wrap.append(inhoud);
    let tab = localStorage.getItem("kw_tab") || "opdr";
    localStorage.removeItem("kw_tab");
    async function laadKlas() {
      const code = klasSel.value;
      localStorage.setItem(LS_KLAS, code);
      inhoud.innerHTML = ""; inhoud.append(h("div", { class: "kw-leeg" }, "Laden…"));
      const m = await laadMateriaal(code);
      let thema = "lafontaine";
      try { if (typeof fbValidateClass === "function") { const k = await fbValidateClass(code); if (k && k.thema) thema = k.thema; } } catch (e) {}
      inhoud.innerHTML = "";
      const tabs = h("div", { class: "kw-tabs" });
      const paneel = h("div");
      inhoud.append(tabs, paneel);
      const TABS = [["opdr", "📥 Opdrachten & inleveren"], ["plan", "📅 Planning"], ["rub", "📏 Rubrics"], ["vid", "🎬 Video's"], ["intro", "🏁 Intro"], ["inst", "⚙️ Instellingen"], ["kopie", "📑 Kopiëren"]];
      function tekenTabs() { tabs.innerHTML = ""; TABS.forEach((t) => tabs.append(h("button", { class: "kw-tab" + (tab === t[0] ? " on" : ""), "data-kwtab": t[0], onClick: function () { tab = t[0]; tekenTabs(); teken(); } }, t[1]))); }
      async function opslaan(knop) {
        if (knop) { knop.disabled = true; knop.textContent = "Opslaan…"; }
        try { await bewaarMateriaal(code, m); toast("💾 Opgeslagen — leerlingen van " + code + " zien het nu."); }
        catch (e) { toast("❌ " + foutTekst(e)); }
        if (knop) { knop.disabled = false; knop.textContent = "💾 Opslaan"; }
      }
      function teken() {
        paneel.innerHTML = "";
        if (tab === "plan") paneel.append(editPlanning(m, opslaan));
        else if (tab === "rub") paneel.append(editRubrics(m, opslaan));
        else if (tab === "vid") paneel.append(editVideos(m, opslaan));
        else if (tab === "intro") { if (window.Intro) window.Intro.editor(paneel, { thema: thema, materiaal: m, opslaan: opslaan }); else paneel.append(h("p", {}, "intro.js is niet geladen.")); }
        else if (tab === "inst") paneel.append(editInstellingen(m, opslaan));
        else if (tab === "kopie") paneel.append(kopieerPaneel(code, klassen, m, function () { tab = "opdr"; laadKlas(); }));
        else paneel.append(editOpdrachten(m, code, opslaan, ctx));
      }
      tekenTabs(); teken();
    }
    klasSel.addEventListener("change", laadKlas);
    laadKlas();
  }

  /* ---- instellingen per klas: onderzoek & ranglijst ---- */
  function editInstellingen(m, opslaan) {
    m.instellingen = Object.assign({ meting: false, ranglijst: "aan", gesprek: true, voorspelling: true, galerij: true, docentFeedback: false }, m.instellingen || {});
    const ins = m.instellingen;
    const card = h("div", { class: "kw-card" });
    card.append(h("h3", {}, "⚙️ Instellingen voor deze klas"),
      h("p", { class: "kw-muted" }, "Deze instellingen gelden alleen voor deze klas. Andere docenten en klassen merken er niets van."));
    const cb = h("input", { type: "checkbox", "data-kw": "meting" }); cb.checked = !!ins.meting;
    cb.addEventListener("change", function () { ins.meting = cb.checked; });
    card.append(h("div", { class: "kw-edit-item" },
      h("label", { style: "display:flex;gap:10px;align-items:flex-start;font-weight:700" }, cb, h("span", {}, "🧭 Begin- en eindvragenlijst (onderzoek)")),
      h("p", { class: "kw-muted", style: "margin:6px 0 0 28px" }, "Aan: leerlingen vullen vóór de leerreis een korte vragenlijst in over lezen en cultuur, en vlak vóór het certificaat dezelfde vragenlijst opnieuw. Daarna zien ze hun eigen groei (toen en nu). De resultaten vind je bij 🛠️ Beheer → 📊 Onderzoek. Uit: leerlingen krijgen geen vragenlijst.")));
    const vink = function (key, titel, uitleg) {
      const c = h("input", { type: "checkbox", "data-kw": key }); c.checked = ins[key] !== false && !!ins[key];
      c.addEventListener("change", function () { ins[key] = c.checked; });
      card.append(h("div", { class: "kw-edit-item", style: "margin-top:12px" },
        h("label", { style: "display:flex;gap:10px;align-items:flex-start;font-weight:700" }, c, h("span", {}, titel)),
        h("p", { class: "kw-muted", style: "margin:6px 0 0 28px" }, uitleg)));
    };
    card.append(h("h4", { style: "margin:16px 0 0" }, "Onderdelen van de leerreis"));
    vink("gesprek", "💬 Gespreksstap per hoofdstuk", "Leerlingen bespreken in tweetallen een vraag over de tekst en schrijven een kort verslag. Uit: de stap wordt overgeslagen.");
    vink("voorspelling", "🔮 Voorspelling aan het eind van elk hoofdstuk", "Leerlingen voorspellen wat er in het volgende hoofdstuk gebeurt en kijken daarna terug of het klopte. Uit: de stap wordt overgeslagen.");
    vink("galerij", "🖼️ Klasgalerij", "Leerlingen delen hun eindtekst anoniem en geven elkaar een tip en een compliment (op de pagina Klastips).");
    vink("docentFeedback", "✍️ Ik geef zelf feedback op de eindtekst", "Aan: in 🛠️ Beheer ziet u bij elke leerling een vak om feedback op de eindtekst te schrijven. De leerling ziet die feedback in het atelier en op het dashboard. Uit: alleen de automatische leescommissie geeft feedback.");
    const sel = h("select", { "data-kw": "ranglijst" },
      h("option", { value: "aan" }, "Aan — namen zichtbaar"),
      h("option", { value: "anoniem" }, "Anoniem — leerlingen zien alleen hun eigen naam"),
      h("option", { value: "uit" }, "Uit — geen ranglijst, alleen eigen groei"));
    sel.value = ins.ranglijst || "aan";
    sel.addEventListener("change", function () { ins.ranglijst = sel.value; });
    card.append(h("div", { class: "kw-edit-item", style: "margin-top:12px" },
      h("label", { style: "font-weight:700;display:block;margin-bottom:6px" }, "🏆 Ranglijst"), sel,
      h("p", { class: "kw-muted", style: "margin:6px 0 0" }, "Een ranglijst motiveert sommige leerlingen, maar kan zwakkere lezers ontmoedigen. Kies wat bij je klas past.")));
    card.append(h("div", { class: "kw-row", style: "margin-top:12px" }, opslaanKnop(opslaan)));
    return card;
  }

  function opslaanKnop(opslaan) { const b = h("button", { class: "kw-btn kw-btn-gold", "data-kw": "opslaan" }, "💾 Opslaan"); b.addEventListener("click", function () { opslaan(b); }); return b; }

  /* ---- planning ---- */
  function editPlanning(m, opslaan) {
    const card = h("div", { class: "kw-card" });
    card.append(h("h3", {}, "📅 Planning"),
      h("p", { class: "kw-muted" }, "Zet de planning per les of week in de tabel. Heb je de planning al als document (Word/PDF)? Zet het in OneDrive of Google Drive, deel het met « iedereen met de link » en plak de link hieronder."));
    const linkIn = h("input", { type: "url", placeholder: "Link naar planningsdocument (optioneel)", style: "width:100%", value: m.planningLink || "" });
    linkIn.addEventListener("input", function () { m.planningLink = linkIn.value.trim(); });
    card.append(linkIn);
    const lijst = h("div", { style: "margin-top:12px" });
    function teken() {
      lijst.innerHTML = "";
      if (!m.planning.length) lijst.append(h("p", { class: "kw-leeg" }, "Nog geen regels."));
      m.planning.forEach(function (r, i) {
        const w = h("input", { type: "text", placeholder: "Wanneer (bijv. Week 3 / les 5)", value: r.wanneer || "" });
        const wat = h("input", { type: "text", placeholder: "Wat doen de leerlingen?", value: r.wat || "" });
        const dl = h("input", { type: "date", value: r.deadline || "", title: "Deadline (optioneel)" });
        w.addEventListener("input", () => r.wanneer = w.value); wat.addEventListener("input", () => r.wat = wat.value); dl.addEventListener("change", () => r.deadline = dl.value);
        wat.style.flex = "3 1 220px";
        lijst.append(h("div", { class: "kw-row kw-edit-item" }, w, wat, dl,
          h("button", { class: "kw-btn kw-btn-klein", title: "Omhoog", disabled: i === 0, onClick: function () { m.planning.splice(i - 1, 0, m.planning.splice(i, 1)[0]); teken(); } }, "↑"),
          h("button", { class: "kw-btn kw-btn-klein kw-btn-rood", title: "Verwijderen", onClick: function () { m.planning.splice(i, 1); teken(); } }, "✕")));
      });
    }
    teken();
    card.append(lijst, h("div", { class: "kw-row" },
      h("button", { class: "kw-btn", onClick: function () { m.planning.push({ wanneer: "", wat: "", deadline: "" }); teken(); } }, "+ Regel toevoegen"),
      opslaanKnop(opslaan)));
    return card;
  }

  /* ---- rubrics ---- */
  function editRubrics(m, opslaan) {
    const box = h("div");
    function teken() {
      box.innerHTML = "";
      box.append(h("div", { class: "kw-card" }, h("h3", {}, "📏 Rubrics"),
        h("p", { class: "kw-muted" }, "Maak een rubric en koppel hem aan een opdracht. Leerlingen zien de rubric vooraf; jij klikt bij het beoordelen per criterium het niveau aan."),
        h("div", { class: "kw-row" }, h("button", { class: "kw-btn", "data-kw": "nieuwe-rubric", onClick: function () { m.rubrics.push(standaardRubric()); teken(); } }, "+ Nieuwe rubric"), opslaanKnop(opslaan))));
      m.rubrics.forEach(function (r, ri) { box.append(editRubric(r, function () { if (confirm("Rubric « " + r.titel + " » verwijderen?")) { m.rubrics.splice(ri, 1); m.opdrachten.forEach((o) => { if (o.rubricId === r.id) o.rubricId = ""; }); teken(); } }, opslaan)); });
    }
    teken();
    return box;
  }
  function editRubric(r, onDel, opslaan) {
    const card = h("div", { class: "kw-card" });
    function teken() {
      card.innerHTML = "";
      const titel = h("input", { type: "text", value: r.titel, style: "font-weight:800;width:100%" });
      titel.addEventListener("input", () => r.titel = titel.value);
      card.append(h("div", { class: "kw-row" }, titel, h("button", { class: "kw-btn kw-btn-klein kw-btn-rood kw-fix", onClick: onDel }, "🗑 Verwijder rubric")));
      const t = h("table", { class: "kw-rubric" });
      const kop = h("tr", {}, h("th", {}, "Criterium"));
      r.niveaus.forEach(function (n, ni) {
        const nn = h("input", { type: "text", value: n.naam, style: "width:100%;font-weight:700" });
        const np = h("input", { type: "number", value: n.punten, min: 0, max: 100, style: "width:70px", title: "Punten" });
        nn.addEventListener("input", () => n.naam = nn.value);
        np.addEventListener("input", () => n.punten = +np.value || 0);
        kop.append(h("th", { style: "background:#efe6cf;color:var(--ink)" }, nn, h("div", { style: "margin-top:4px;font-size:.78rem" }, np, " pt ",
          r.niveaus.length > 2 ? h("button", { class: "kw-link", title: "Niveau verwijderen", onClick: function () { r.niveaus.splice(ni, 1); r.criteria.forEach((c) => (c.beschrijvingen || []).splice(ni, 1)); teken(); } }, "✕") : null)));
      });
      t.append(h("thead", {}, kop));
      const body = h("tbody");
      r.criteria.forEach(function (c, ci) {
        const cn = h("textarea", { style: "min-height:60px;font-weight:700;font-family:var(--font-ui)" }); cn.value = c.naam || "";
        cn.addEventListener("input", () => c.naam = cn.value);
        const tr = h("tr", {}, h("td", { class: "kw-crit" }, cn, h("button", { class: "kw-link", onClick: function () { r.criteria.splice(ci, 1); teken(); } }, "✕ verwijder")));
        r.niveaus.forEach(function (n, ni) {
          c.beschrijvingen = c.beschrijvingen || [];
          const ta = h("textarea", { style: "min-height:70px;font-size:.85rem" }); ta.value = c.beschrijvingen[ni] || "";
          ta.addEventListener("input", () => c.beschrijvingen[ni] = ta.value);
          tr.append(h("td", { class: "kw-cel" }, ta));
        });
        body.append(tr);
      });
      t.append(body);
      card.append(h("div", { class: "kw-rubric-wrap" }, t), h("div", { class: "kw-row" },
        h("button", { class: "kw-btn", onClick: function () { r.criteria.push({ naam: "", beschrijvingen: r.niveaus.map(() => "") }); teken(); } }, "+ Criterium"),
        r.niveaus.length < 6 ? h("button", { class: "kw-btn", onClick: function () { r.niveaus.push({ naam: "Niveau " + (r.niveaus.length + 1), punten: r.niveaus.length + 1 }); teken(); } }, "+ Niveau") : null,
        h("span", { class: "kw-muted" }, "Max. " + rubricMax(r) + " punten"),
        opslaanKnop(opslaan)));
    }
    teken();
    return card;
  }

  /* ---- video's ---- */
  function editVideos(m, opslaan) {
    const card = h("div", { class: "kw-card" });
    function teken() {
      card.innerHTML = "";
      card.append(h("h3", {}, "🎬 Uitlegvideo's"), h("p", { class: "kw-muted" }, "Plak een link van YouTube of Vimeo; de video verschijnt direct in de app. Een andere link (bijv. een video in OneDrive of Teams) wordt een knop om de video te openen."));
      if (!m.videos.length) card.append(h("p", { class: "kw-leeg" }, "Nog geen video's."));
      m.videos.forEach(function (v, i) {
        const t = h("input", { type: "text", placeholder: "Titel", value: v.titel || "" });
        const u = h("input", { type: "url", placeholder: "https://www.youtube.com/watch?v=…", value: v.url || "" });
        const x = h("input", { type: "text", placeholder: "Korte uitleg (optioneel)", value: v.uitleg || "" });
        const voorbeeld = h("div", { style: "margin-top:8px" });
        const toon = () => { voorbeeld.innerHTML = ""; if (v.url) voorbeeld.append(videoBlok(v)); };
        t.addEventListener("input", () => v.titel = t.value); x.addEventListener("input", () => v.uitleg = x.value);
        u.addEventListener("change", () => { v.url = u.value.trim(); toon(); });
        u.style.flex = "2 1 260px";
        card.append(h("div", { class: "kw-edit-item" }, h("div", { class: "kw-row" }, t, u,
          h("button", { class: "kw-btn kw-btn-klein", disabled: i === 0, onClick: function () { m.videos.splice(i - 1, 0, m.videos.splice(i, 1)[0]); teken(); } }, "↑"),
          h("button", { class: "kw-btn kw-btn-klein kw-btn-rood", onClick: function () { m.videos.splice(i, 1); teken(); } }, "✕")), x, voorbeeld));
        toon();
      });
      card.append(h("div", { class: "kw-row" }, h("button", { class: "kw-btn", onClick: function () { m.videos.push({ titel: "", url: "", uitleg: "" }); teken(); } }, "+ Video toevoegen"), opslaanKnop(opslaan)));
    }
    teken();
    return card;
  }

  /* ---- kopiëren ---- */
  function kopieerPaneel(code, klassen, m, klaar) {
    const card = h("div", { class: "kw-card" }, h("h3", {}, "📑 Kopiëren uit een andere klas"),
      h("p", { class: "kw-muted" }, "Heb je meerdere klassen met hetzelfde programma? Kopieer planning, rubrics, video's en opdrachten uit een van je andere klassen naar " + code + ". Ingeleverd werk wordt niet gekopieerd."));
    const anderen = klassen.filter((k) => k.code !== code);
    if (!anderen.length) { card.append(h("p", { class: "kw-leeg" }, "Je hebt geen andere klassen.")); return card; }
    const sel = h("select");
    anderen.forEach((k) => sel.append(h("option", { value: k.code }, (k.klasNaam || k.code) + " (" + k.code + ")")));
    const knop = h("button", { class: "kw-btn kw-btn-gold" }, "📑 Kopieer naar " + code);
    knop.addEventListener("click", async function () {
      if (!confirm("Alles van " + code + " (planning, rubrics, video's, opdrachten) wordt vervangen door de inhoud van " + sel.value + ". Doorgaan?")) return;
      knop.disabled = true;
      try { const bron = await laadMateriaal(sel.value); await bewaarMateriaal(code, bron); toast("📑 Gekopieerd van " + sel.value + "."); klaar(); }
      catch (e) { toast("❌ " + foutTekst(e)); knop.disabled = false; }
    });
    card.append(h("div", { class: "kw-row" }, sel, knop));
    return card;
  }

  /* ---- opdrachten + inleveringen + beoordelen ---- */
  function editOpdrachten(m, code, opslaan, ctx) {
    const box = h("div");
    let inl = null, leerlingen = null;
    async function laadInl() {
      try { const s = await db.collection("inleveringen").where("classCode", "==", code).get(); inl = s.docs.map((d) => Object.assign({ _id: d.id }, d.data())); }
      catch (e) { inl = []; toast("❌ Inleveringen laden: " + foutTekst(e)); }
      try { leerlingen = typeof fbLoadAllProgress === "function" ? await fbLoadAllProgress(code) : []; } catch (e) { leerlingen = []; }
    }
    function teken() {
      box.innerHTML = "";
      box.append(h("div", { class: "kw-card" }, h("h3", {}, "📥 Opdrachten"),
        h("p", { class: "kw-muted" }, "Leerlingen leveren tekst in, eventueel met een link naar een eigen bestand (OneDrive, Google Drive). Alleen jij ziet het ingeleverde werk."),
        h("div", { class: "kw-row" }, h("button", { class: "kw-btn", "data-kw": "nieuwe-opdracht", onClick: function () { m.opdrachten.unshift({ id: "o" + uidNieuw(), titel: "Nieuwe opdracht", uitleg: "", deadline: "", rubricId: (m.rubrics[0] || {}).id || "", gesloten: false, zichtbaar: true, _open: true }); teken(); } }, "+ Nieuwe opdracht"), opslaanKnop(opslaan))));
      if (!m.opdrachten.length) box.append(h("div", { class: "kw-card kw-leeg" }, "Nog geen opdrachten."));
      m.opdrachten.forEach(function (o, oi) { box.append(opdrachtDocent(o, oi)); });
    }
    function opdrachtDocent(o, oi) {
      const card = h("div", { class: "kw-card kw-opdracht" });
      const mijn = (inl || []).filter((x) => x.opdrachtId === o.id);
      const aantal = mijn.length, beoord = mijn.filter((x) => x.beoordeling).length;
      const kop = h("h3", { style: "margin:0;flex:2 1 200px" }, (o.zichtbaar === false ? "🙈 " : "") + (o.titel || "Opdracht"));
      card.append(h("div", { class: "kw-row" },
        kop,
        h("span", { class: "kw-fix" }, h("span", { class: "kw-status kw-s-in" }, inl ? aantal + " ingeleverd" : "…"), " ", inl && aantal ? h("span", { class: "kw-status kw-s-cijfer" }, beoord + " beoordeeld") : null),
        h("button", { class: "kw-btn kw-btn-klein", "data-kw": "bewerk", onClick: function () { o._open = !o._open; o._inl = false; teken(); } }, o._open ? "Sluit bewerken" : "✏️ Bewerken"),
        h("button", { class: "kw-btn kw-btn-klein kw-btn-gold", "data-kw": "bekijk-inleveringen", onClick: function () { o._inl = !o._inl; o._open = false; teken(); } }, o._inl ? "Sluit" : "📥 Inleveringen")));
      if (o.deadline) card.append(h("div", { class: "kw-dl" }, "⏰ Deadline: " + datumNL(o.deadline) + (o.gesloten ? " · 🔒 inleveren gesloten" : "")));
      if (o._open) {
        const t = h("input", { type: "text", value: o.titel, style: "width:100%;font-weight:800" });
        const u = h("textarea", { placeholder: "Wat moeten de leerlingen doen? (instructie)" }); u.value = o.uitleg || "";
        const d = h("input", { type: "date", value: o.deadline || "" });
        const r = h("select"); r.append(h("option", { value: "" }, "— geen rubric —")); m.rubrics.forEach((x) => r.append(h("option", { value: x.id }, x.titel))); r.value = o.rubricId || "";
        const g = h("input", { type: "checkbox" }); g.checked = !!o.gesloten;
        const z = h("input", { type: "checkbox" }); z.checked = o.zichtbaar !== false;
        t.addEventListener("input", () => { o.titel = t.value; kop.textContent = (o.zichtbaar === false ? "🙈 " : "") + (o.titel || "Opdracht"); }); u.addEventListener("input", () => o.uitleg = u.value);
        d.addEventListener("change", () => o.deadline = d.value); r.addEventListener("change", () => o.rubricId = r.value);
        g.addEventListener("change", () => o.gesloten = g.checked); z.addEventListener("change", () => o.zichtbaar = z.checked);
        card.append(h("div", { class: "kw-edit-item" }, t, h("div", { style: "height:8px" }), u,
          h("div", { class: "kw-row" }, h("label", {}, "Deadline ", d), h("label", {}, "Rubric ", r)),
          h("div", { class: "kw-row" }, h("label", { class: "kw-fix" }, z, " Zichtbaar voor leerlingen"), h("label", { class: "kw-fix" }, g, " Inleveren gesloten")),
          h("div", { class: "kw-row" },
            h("button", { class: "kw-btn kw-btn-klein", disabled: oi === 0, onClick: function () { m.opdrachten.splice(oi - 1, 0, m.opdrachten.splice(oi, 1)[0]); teken(); } }, "↑ Omhoog"),
            h("button", { class: "kw-btn kw-btn-klein kw-btn-rood", onClick: function () { if (confirm("Opdracht « " + o.titel + " » verwijderen? Ingeleverd werk blijft bewaard maar is niet meer zichtbaar.")) { m.opdrachten.splice(oi, 1); teken(); } } }, "🗑 Verwijder"),
            opslaanKnop(opslaan))));
      }
      if (o._inl) card.append(inleverLijst(o));
      return card;
    }
    function inleverLijst(o) {
      const box2 = h("div", { style: "margin-top:10px" });
      if (!inl) { box2.append(h("p", { class: "kw-leeg" }, "Laden…")); return box2; }
      const rub = m.rubrics.find((r) => r.id === o.rubricId);
      const mijn = inl.filter((x) => x.opdrachtId === o.id);
      const perUid = {}; mijn.forEach((x) => perUid[x.uid] = x);
      const namen = (leerlingen || []).map((l) => ({ uid: l.uid || (l._id || "").split("__").pop(), naam: l.name }));
      mijn.forEach((x) => { if (!namen.some((n) => n.uid === x.uid)) namen.push({ uid: x.uid, naam: x.naam }); });
      namen.sort((a, b) => (a.naam || "").localeCompare(b.naam || ""));
      box2.append(h("div", { class: "kw-row" },
        h("span", { class: "kw-muted" }, mijn.length + " van " + namen.length + " leerlingen hebben ingeleverd."),
        h("button", { class: "kw-btn kw-btn-klein kw-fix", onClick: function () { exportCsv(o, rub, namen, perUid); } }, "⬇️ Cijfers als CSV"),
        h("button", { class: "kw-btn kw-btn-klein kw-fix", onClick: async function () { await laadInl(); teken(); } }, "🔄 Vernieuwen")));
      if (!namen.length) box2.append(h("p", { class: "kw-leeg" }, "Nog geen leerlingen in deze klas."));
      namen.forEach(function (n) {
        const x = perUid[n.uid];
        const laat = x && o.deadline && x.ingeleverd > eindVanDag(o.deadline);
        const rij = h("div", { class: "kw-leerling", "data-kwleerling": n.naam },
          h("span", { class: "kw-naam" }, n.naam || "?"),
          x ? h("span", { class: "kw-status " + (x.beoordeling ? "kw-s-cijfer" : laat ? "kw-s-laat" : "kw-s-in") }, x.beoordeling ? "Beoordeeld" + (x.beoordeling.cijfer != null && x.beoordeling.cijfer !== "" ? ": " + String(x.beoordeling.cijfer).replace(".", ",") : "") : laat ? "Te laat" : "Ingeleverd") : h("span", { class: "kw-status kw-s-open" }, "Niet ingeleverd"),
          x ? h("span", { class: "kw-muted" }, tijdNL(x.bijgewerkt || x.ingeleverd)) : null,
          x ? h("button", { class: "kw-btn kw-btn-klein", "data-kw": "beoordeel", onClick: function () { beoordeel(o, rub, x); } }, x.beoordeling ? "Bekijk / wijzig" : "✍️ Beoordelen") : null);
        box2.append(rij);
      });
      return box2;
    }
    function beoordeel(o, rub, x) {
      const b = JSON.parse(JSON.stringify(x.beoordeling || { scores: {}, cijfer: "", feedback: "" }));
      b.scores = b.scores || {};
      const ov = h("div", { class: "kw-overlay" });
      const kaart = h("div", { class: "kw-login kw-wrap", style: "max-width:900px;max-height:92vh;overflow:auto" });
      ov.append(kaart); document.body.append(ov);
      function sluit() { ov.remove(); }
      function teken2() {
        kaart.innerHTML = "";
        const pts = rub ? Object.keys(b.scores).reduce((s, ci) => s + (+((rub.niveaus[b.scores[ci]] || {}).punten) || 0), 0) : null;
        const max = rub ? rubricMax(rub) : 0;
        const alles = rub ? rub.criteria.every((c, ci) => b.scores[ci] != null) : false;
        const advies = rub && max && alles ? Math.round((1 + 9 * pts / max) * 10) / 10 : null;
        const cijfer = h("input", { type: "text", value: b.cijfer == null ? "" : String(b.cijfer).replace(".", ","), placeholder: "bijv. 7,5", style: "width:110px;font-size:1.2rem;font-weight:800", "data-kw": "cijfer" });
        cijfer.addEventListener("input", () => b.cijfer = cijfer.value);
        const fb = h("textarea", { placeholder: "Feedback voor de leerling (wat ging goed, wat kan beter?)", "data-kw": "feedback" }); fb.value = b.feedback || "";
        fb.addEventListener("input", () => b.feedback = fb.value);
        const fout = h("p", { class: "kw-fout" });
        const bewaar = h("button", { class: "kw-btn kw-btn-gold", "data-kw": "bewaar-beoordeling" }, "💾 Beoordeling opslaan");
        bewaar.addEventListener("click", async function () {
          const c = String(b.cijfer || "").trim().replace(",", ".");
          if (c && (isNaN(+c) || +c < 1 || +c > 10)) { fout.textContent = "Een cijfer ligt tussen 1 en 10."; return; }
          const doc = { scores: b.scores, punten: pts, cijfer: c ? +c : "", feedback: (b.feedback || "").trim(), door: naamVan(user), datum: Date.now() };
          bewaar.disabled = true;
          try {
            await db.collection("inleveringen").doc(x._id).set({ beoordeling: doc }, { merge: true });
            x.beoordeling = doc; toast("✅ Beoordeling opgeslagen — " + x.naam + " ziet hem nu."); sluit(); teken();
          } catch (e) { fout.textContent = foutTekst(e); bewaar.disabled = false; }
        });
        kaart.append(
          h("div", { class: "kw-row" }, h("div", { class: "kw-login-kop", style: "flex:2 1 300px" }, "✍️ " + (x.naam || "") + " — " + (o.titel || "")), h("button", { class: "kw-btn kw-btn-klein kw-fix", onClick: sluit }, "✕ Sluiten")),
          h("p", { class: "kw-muted" }, "Ingeleverd op " + tijdNL(x.ingeleverd) + (x.versie > 1 ? " · laatste versie (" + x.versie + ") op " + tijdNL(x.bijgewerkt) : "") + (o.deadline && x.ingeleverd > eindVanDag(o.deadline) ? " · ⚠️ na de deadline" : "")),
          x.tekst ? h("div", { class: "kw-tekst" }, x.tekst) : h("p", { class: "kw-muted" }, "(geen tekst)"),
          veiligeLink(x.link) ? h("p", {}, h("a", { class: "kw-btn", href: veiligeLink(x.link), target: "_blank", rel: "noopener" }, "🔗 Open het bestand van de leerling")) : null,
          rub ? h("div", { style: "margin-top:12px" }, h("h3", {}, "📏 " + rub.titel + " — klik per criterium een niveau"), rubricTabel(rub, b.scores, function (ci, ni) { b.scores[ci] = ni; teken2(); }),
            h("p", { class: "kw-muted" }, "Punten: " + pts + " / " + max + (advies != null ? " · voorstel cijfer: " + String(advies).replace(".", ",") : ""),
              advies != null ? h("button", { class: "kw-link", onClick: function () { b.cijfer = String(advies); teken2(); } }, "neem over") : null)) : null,
          h("div", { class: "kw-row", style: "margin-top:10px" }, h("label", { class: "kw-fix" }, "Cijfer ", cijfer)),
          fb, fout, h("div", { class: "kw-row" }, bewaar));
      }
      teken2();
    }
    function exportCsv(o, rub, namen, perUid) {
      const sep = ";";
      const kop = ["Naam", "Status", "Ingeleverd"].concat(rub ? rub.criteria.map((c) => c.naam || "criterium") : []).concat(rub ? ["Punten"] : []).concat(["Cijfer", "Feedback"]);
      const rijen = [kop];
      namen.forEach(function (n) {
        const x = perUid[n.uid]; const b = x && x.beoordeling;
        const r = [n.naam, x ? (b ? "beoordeeld" : "ingeleverd") : "niet ingeleverd", x ? tijdNL(x.ingeleverd) : ""];
        if (rub) { rub.criteria.forEach((c, ci) => r.push(b && b.scores && b.scores[ci] != null ? (rub.niveaus[b.scores[ci]] || {}).naam || "" : "")); r.push(b && b.punten != null ? b.punten : ""); }
        r.push(b && b.cijfer !== "" && b.cijfer != null ? String(b.cijfer).replace(".", ",") : "", b ? (b.feedback || "") : "");
        rijen.push(r);
      });
      const csv = "\ufeff" + rijen.map((r) => r.map((v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"').join(sep)).join("\r\n");
      const a = h("a", { href: URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), download: (code + " " + (o.titel || "opdracht")).replace(/[^\w\- ]+/g, "") + ".csv" });
      document.body.append(a); a.click(); a.remove();
    }
    teken();
    laadInl().then(teken);
    return box;
  }

  /* ---------- toegang van buiten ---------- */
  function render(view, ctx) {
    ctx = ctx || {};
    if (user) return renderDocent(view, ctx);
    return renderLeerling(view, ctx);
  }

  window.Klaswerk = {
    available: function () { return !!auth; },
    ready: function () { return authReady; },
    user: function () { return user; },
    naam: function () { return naamVan(user); },
    onChange: onChange,
    openLogin: openLogin,
    logout: logout,
    eigenKlassen: eigenKlassen,
    getKlas: getKlas,
    claimKlas: claimKlas,
    verwijderKlasData: verwijderKlasData,
    render: render,
    renderDocent: renderDocent,
    renderLeerling: renderLeerling
  };
})();

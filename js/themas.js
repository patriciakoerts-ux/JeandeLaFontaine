/* =========================================================
   THEMA-PAKKETTEN
   Elk thema (schrijver) is een pakket met hoofdstukken, leesteksten en instellingen.
   - La Fontaine gebruikt de bestaande data.js en data-fr.js (ongewijzigd).
   - Andere thema's staan in js/themas/<id>.js en registreren zich in THEMA_PAKKETTEN.
   De docent kiest per klas een thema; leerlingen krijgen automatisch het thema van hun klas.
   ========================================================= */
window.THEMA_PAKKETTEN = window.THEMA_PAKKETTEN || {};

THEMA_PAKKETTEN.lafontaine = {
  id: "lafontaine",
  naam: "Jean de La Fontaine — de fabel",
  kort: "La Fontaine",
  emoji: "🪶",
  niveau: "havo 3 (A1–B1)",
  beschrijving: "Leven aan het hof van de Zonnekoning, fabels lezen en je eigen fabel schrijven.",
  chapters: CHAPTERS,
  texts: FABLES,
  badges: BADGES,
  immersive: IMMERSIVE,
  vocab: VOCAB,
  phrases: PHRASES,
  features: { atelier: true, banque: true, groeipad: true, immersive: true },
  gids: { naam: "Jean", volledig: "Jean de La Fontaine", img: "img/jean_portrait.jpg", emoji: "🪶" }
  // teksten: geen → de app gebruikt de oorspronkelijke La Fontaine-teksten
};

// Volgorde in keuzelijsten
window.THEMA_VOLGORDE = ["lafontaine"].concat(Object.keys(THEMA_PAKKETTEN).filter(function (k) { return k !== "lafontaine"; }));

// Actief thema: gekozen via de klas (leerling) of het docent-keuzemenu. Standaard La Fontaine.
(function () {
  let id = null;
  try { id = JSON.parse(localStorage.getItem("flf_theme")); } catch (e) { id = null; }
  window.ACTIVE_THEMA = THEMA_PAKKETTEN[id] || THEMA_PAKKETTEN.lafontaine;
})();

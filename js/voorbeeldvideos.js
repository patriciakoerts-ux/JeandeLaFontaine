/* Voorbeeldvideo's per thema — getoond in de Vidéothèque voor alle leerlingen.
   Bestaande YouTube-video's van derden (uitleg in het Nederlands en makkelijke Franse video's). Een docent kan ze per apparaat
   verbergen; eigen video's voeg je toe via het docentformulier of Klaswerk. */
(function () {
  window.VOORBEELD_VIDEOS = {
    lafontaine: [
      { id: "vb-lf-3", cat: "fables", title: "De haas en de schildpad (fabel, Nederlands)", url: "https://www.youtube.com/watch?v=6-86SHQ0VwU", note: "Een fabel in het Nederlands. Welke dieren, welk probleem, welke moraal? Zo bouw je straks je eigen fabel op." },
      { id: "vb-lf-4", cat: "fables", title: "Le Corbeau et le Renard — met ondertiteling", url: "https://www.youtube.com/watch?v=otZvaJFuzoY", note: "Lees de Franse ondertiteling mee. Welke zin is de moraal?" },
      { id: "vb-lf-5", cat: "uitleg", title: "Le passé composé — uitleg in het Nederlands (havo/vwo)", url: "https://www.youtube.com/watch?v=et1-cSOjTcg", note: "Gebruik dit als je je fabel in de verleden tijd vertelt." }
    ],
    verne: [
      { id: "vb-ve-3", cat: "uitleg", title: "Le passé composé — uitleg in het Nederlands (havo/vwo)", url: "https://www.youtube.com/watch?v=et1-cSOjTcg", note: "In je reisdagboek vertel je wat je vandaag hebt gedaan: « Aujourd'hui, nous avons pris le bateau. »" },
      { id: "vb-ve-4", cat: "uitleg", title: "Le passé composé met être — uitleg in het Nederlands", url: "https://www.youtube.com/watch?v=Y6fcx33wtS8", note: "Reizen = vaak être: « Nous sommes arrivés à Suez. » Let op de -s en -e." }
    ],
    proust: [
      { id: "vb-pr-3", cat: "uitleg", title: "Imparfait of passé composé? — uitleg in het Nederlands", url: "https://www.youtube.com/watch?v=SfiCCBSqER4", note: "Je herinnering: imparfait voor hoe het vroeger was, passé composé voor wat er vandaag gebeurde." },
      { id: "vb-pr-4", cat: "uitleg", title: "L'imparfait — uitleg in het Nederlands", url: "https://www.youtube.com/watch?v=kSoXvBuRBe8", note: "« Quand j'étais petit, ma grand-mère faisait… » — zo begin je je herinnering." }
    ],
    montesquieu: [
      { id: "vb-mo-3", cat: "uitleg", title: "Informele brief in het Frans: hoe schrijf ik die?", url: "https://www.youtube.com/watch?v=hPG7zTuwjQU", note: "Jouw lettre persane is een brief: aanhef, datum en plaats, afsluiting." },
      { id: "vb-mo-4", cat: "uitleg", title: "Wat was de Verlichting? (Nederlands)", url: "https://www.youtube.com/watch?v=Vs_9cvJLMYU", note: "Montesquieu schreef in deze tijd. Wat wilden de denkers van de Verlichting veranderen?" },
      { id: "vb-mo-5", cat: "uitleg", title: "Trias politica uitgelegd in 2 minuten", url: "https://www.youtube.com/watch?v=JNGyGq39hH0", note: "Het bekendste idee van Montesquieu. Waarom is het slim om de macht te verdelen?" }
    ],
    camus: [
      { id: "vb-ca-3", cat: "uitleg", title: "Le passé composé met avoir — uitleg in het Nederlands", url: "https://www.youtube.com/watch?v=1VL79DR6G5U", note: "Meursault vertelt in korte zinnen in de passé composé: « J'ai pris le bus. » Doe het net zo." },
      { id: "vb-ca-4", cat: "uitleg", title: "Le passé composé met être — uitleg in het Nederlands", url: "https://www.youtube.com/watch?v=Y6fcx33wtS8", note: "« Je suis allé(e) à la plage. » Wanneer gebruik je être?" }
    ]
  };

  var VERBORGEN = "flf_videos_verborgen";
  function verborgen() { try { return JSON.parse(localStorage.getItem(VERBORGEN) || "[]"); } catch (e) { return []; } }
  window.VoorbeeldVideos = {
    voor: function (thema) { var h = verborgen(); return (window.VOORBEELD_VIDEOS[thema] || []).filter(function (v) { return h.indexOf(v.id) === -1; }).map(function (v) { return Object.assign({ voorbeeld: true }, v); }); },
    verberg: function (id) { var h = verborgen(); if (h.indexOf(id) === -1) h.push(id); try { localStorage.setItem(VERBORGEN, JSON.stringify(h)); } catch (e) {} },
    herstel: function () { try { localStorage.removeItem(VERBORGEN); } catch (e) {} },
    aantalVerborgen: function () { return verborgen().length; }
  };
})();

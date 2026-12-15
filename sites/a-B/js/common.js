/* Shared helpers used by every page that renders from data/stories.js */
(function () {
  var S = window.SITE;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function war(id) {
    for (var i = 0; i < S.wars.length; i++) if (S.wars[i].id === id) return S.wars[i];
    return S.wars[0];
  }

  function wordsOf(story) {
    var n = 0;
    story.body.forEach(function (b) {
      var t = typeof b === "string" ? b : (b.q || "");
      n += t.split(/\s+/).filter(Boolean).length;
    });
    return n;
  }

  function readingTime(story) {
    return Math.max(1, Math.round(wordsOf(story) / 220));
  }

  function cardHTML(s) {
    var w = war(s.war);
    return '<li class="war-' + s.war + '"><article class="card">' +
      window.Art.figure(s.art, { alt: "Image placeholder: " + s.art + " for the sample story " + s.title }) +
      '<div class="card-meta"><span class="war-chip">' + esc(w.label) + '</span><span class="sample-tag">Sample story</span></div>' +
      '<h3><a href="story.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + '</a></h3>' +
      '<p>' + esc(s.summary) + '</p>' +
      '<span class="read">' + readingTime(s) + ' min read &middot; ' + esc(s.years) + '</span>' +
      '</article></li>';
  }

  window.Util = { esc: esc, war: war, readingTime: readingTime, cardHTML: cardHTML };
})();

/* Story template: story.html?id=... renders any story from data/stories.js */
(function () {
  "use strict";
  var D = window.NZV, N = window.NZ;
  var root = document.getElementById("story");
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  D.stories.forEach(function (s, i) { if (s.id === id) idx = i; });

  if (idx < 0) {
    document.title = "Story not found — Aotearoa Service Stories (design preview)";
    root.innerHTML = '<div class="wrap narrow section"><h1>Story not found</h1>' +
      '<p>We could not find that story. It may have been renamed.</p>' +
      '<p><a class="btn" href="browse.html">Browse all stories</a></p></div>';
    return;
  }

  var s = D.stories[idx], w = N.warOf(s.war);
  document.title = s.title + " (sample story) — Aotearoa Service Stories";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", "Sample story: " + s.summary + " The person and quotations are invented.");
  document.body.setAttribute("data-war", s.war);

  function body(items) {
    var out = "", art2Done = false, h2s = 0;
    items.forEach(function (line, i) {
      if (line.indexOf("## ") === 0) {
        h2s++;
        // Place a second placeholder image after the second section heading's first paragraph
        out += "<h2>" + N.esc(line.slice(3)) + "</h2>";
      } else if (line.indexOf("> ") === 0) {
        var parts = line.slice(2).split(" | ");
        out += '<blockquote class="pull"><p>“' + N.esc(parts[0]) + "”</p>" +
          (parts[1] ? "<small>" + N.esc(parts[1]) + "</small>" : "") + "</blockquote>";
      } else {
        out += "<p>" + N.esc(line) + "</p>";
        if (!art2Done && h2s === 2) {
          out += '<div class="inline-art art-wrap">' + N.art(s.art2, s.title) + "</div>";
          art2Done = true;
        }
      }
    });
    return out;
  }

  var prev = D.stories[(idx - 1 + D.stories.length) % D.stories.length];
  var next = D.stories[(idx + 1) % D.stories.length];

  root.innerHTML =
    '<article>' +
    '<header class="story-hero"><div class="wrap">' +
      "<div>" +
        '<p class="crumbs"><a href="browse.html">Browse</a> / <a href="browse.html?war=' + s.war + '">' + N.esc(w.name) + "</a></p>" +
        '<div class="tags"><span class="tag">' + N.esc(w.name) + '</span><span class="tag sample">Sample story</span></div>' +
        '<h1 style="margin-top:1rem">' + N.esc(s.title) + "</h1>" +
        '<p class="dek">' + N.esc(s.dek) + "</p>" +
        '<div class="byline"><span><strong>' + N.esc(s.name) + "</strong></span><span>" + N.esc(s.role) +
        ", " + N.esc(s.years) + "</span><span>" + N.readMins(s) + " min read</span></div>" +
      "</div>" +
      '<div class="art-wrap">' + N.art(s.art, s.title) + "</div>" +
    "</div></header>" +
    '<div class="wrap">' +
      '<p class="sample-note"><strong>Sample story.</strong> This person, and every letter, diary line and quotation, is invented for this design preview. Historical context is general.</p>' +
      '<div class="prose">' + body(s.body) + "</div>" +
      '<aside class="context" aria-labelledby="ctx-h"><h2 id="ctx-h">Historical context</h2><p>' + N.esc(s.context) + "</p></aside>" +
      '<nav class="pager" aria-label="More stories">' +
        '<a class="prev" data-war="' + prev.war + '" href="story.html?id=' + encodeURIComponent(prev.id) + '" rel="prev"><small>← Previous story</small><strong>' + N.esc(prev.title) + "</strong></a>" +
        '<a class="next" data-war="' + next.war + '" href="story.html?id=' + encodeURIComponent(next.id) + '" rel="next"><small>Next story →</small><strong>' + N.esc(next.title) + "</strong></a>" +
      "</nav>" +
    "</div></article>";
})();

(function () {
  var N = window.NZV, H = window.NZH;
  var root = document.getElementById("story-root");
  var id = new URLSearchParams(location.search).get("id");
  var i = -1;
  N.stories.forEach(function (s, k) { if (s.id === id) i = k; });

  if (i < 0) {
    document.title = "Story not found — NZ Veterans’ History";
    root.innerHTML = '<div class="wrap prose" style="padding:3rem 1.25rem"><h1>Story not found</h1>' +
      '<p>We could not find that story. Try the <a href="browse.html">browse page</a>.</p></div>';
    return;
  }
  var s = N.stories[i], w = H.war(s.war);
  document.body.setAttribute("data-war", s.war);
  document.title = s.title + " (Sample story) — NZ Veterans’ History";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", "Sample story: " + s.summary);

  var inlineSlot = false;
  var body = s.body.map(function (b, k) {
    if (b.indexOf("## ") === 0) return "<h2>" + H.esc(b.slice(3)) + "</h2>";
    if (b.indexOf("> ") === 0) return "<blockquote><p>" + H.esc(b.slice(2)) + "</p></blockquote>";
    var html = "<p>" + H.esc(b) + "</p>";
    if (!inlineSlot && k > s.body.length / 2 - 1) { inlineSlot = true; html += H.slot(s.art2 || "document", { note: "illustrates this story" }); }
    return html;
  }).join("");

  var prev = N.stories[i - 1], next = N.stories[i + 1];
  function pg(x, cls, lab) {
    return x ? '<a class="' + cls + '" href="story.html?id=' + encodeURIComponent(x.id) + '"><small>' + lab + '</small>' + H.esc(x.title) + '<br><span class="meta">' + H.esc(H.war(x.war).name) + '</span></a>' : "<span></span>";
  }

  root.innerHTML =
    '<header class="story-head"><div class="wrap"><div>' +
    '<p class="crumbs"><a href="browse.html">Browse</a> / <a href="browse.html?war=' + s.war + '">' + H.esc(w.name) + '</a></p>' +
    '<div class="chips"><span class="chip">' + H.esc(w.name) + ' · ' + H.esc(w.years) + '</span><span class="chip sample">Sample story</span></div>' +
    '<h1 style="margin-top:.8rem">' + H.esc(s.title) + '</h1><p class="lede">' + H.esc(s.summary) + '</p>' +
    '<div class="byline"><span><b>' + H.esc(s.name) + '</b></span><span>' + H.esc(s.role) + ', ' + H.esc(s.years) + '</span><span>' + H.esc(s.place) + '</span><span>' + H.readTime(s) + ' min read</span></div>' +
    '</div>' + H.slot(s.art) + '</div></header>' +
    '<article class="article" aria-labelledby="story-title"><p class="sample-note"><strong>Sample story.</strong> The person in this story is fictional. It was written for this design preview and is not a record of a real veteran.</p>' +
    body + '</article>' +
    '<nav class="pager" aria-label="Previous and next story">' + pg(prev, "prev", "← Previous story") + pg(next, "next", "Next story →") + '</nav>';
  // give the headline an id for the article label
  var h1 = root.querySelector("h1"); h1.id = "story-title";
  document.title = s.title + " (Sample story) — NZ Veterans’ History";
})();

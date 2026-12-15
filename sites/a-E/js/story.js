(function () {
  var SR = window.SR, esc = SR.esc, host = document.getElementById("story");
  var id = new URLSearchParams(window.location.search).get("id");
  var idx = -1;
  SR.stories.forEach(function (s, i) { if (s.id === id) idx = i; });
  if (idx < 0) {
    document.title = "Story not found | Service Record";
    host.innerHTML = '<div class="container section"><h1>Story not found</h1><p class="lead">That story id is not in the collection.</p><div class="actions"><a class="btn btn-primary" href="browse.html">Browse all stories</a></div></div>';
    return;
  }
  var s = SR.stories[idx], w = SR.warById(s.war), mins = SR.readingTime(s);
  document.title = s.title + " (sample story) | Service Record";
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", "Sample story: " + s.summary);

  var body = s.body.map(function (b) {
    if (typeof b === "string") return "<p>" + esc(b) + "</p>";
    if (b.h) return "<h2>" + esc(b.h) + "</h2>";
    return "<blockquote><p>“" + esc(b.q) + "”</p></blockquote>";
  }).join("");

  var prev = SR.stories[idx - 1], next = SR.stories[idx + 1];
  function pg(t, cls, dir) {
    if (!t) return "";
    return '<a class="' + cls + '" data-war="' + t.war + '" href="story.html?id=' + encodeURIComponent(t.id) + '"><span class="dir">' + dir + '</span><span class="ttl">' + esc(t.title) + '</span></a>';
  }

  host.setAttribute("data-war", s.war);
  host.innerHTML =
    '<header class="story-head"><div class="container"><div>' +
    '<p class="crumb"><a class="text-link" href="browse.html?war=' + s.war + '">All ' + esc(w.name) + ' stories</a></p>' +
    '<p class="war-name">' + esc(w.name) + ', ' + esc(w.years) + '</p>' +
    '<h1>' + esc(s.title) + '</h1><p class="lead">' + esc(s.summary) + '</p>' +
    '<div class="story-meta"><span class="tag">Sample story</span><span>' + mins + ' minute read</span><span>' + esc(s.period) + '</span></div></div>' +
    SR.art(s) + '</div></header>' +
    '<div class="container story-layout">' +
    '<aside class="rail" aria-label="About this story"><dl><dt>Person</dt><dd>' + esc(s.name) + '</dd><dt>Conflict</dt><dd>' + esc(w.name) + '</dd><dt>Setting</dt><dd>' + esc(s.place) + '</dd><dt>Period</dt><dd>' + esc(s.period) + '</dd><dt>Reading time</dt><dd>' + mins + ' minutes</dd></dl></aside>' +
    '<article class="prose" aria-label="' + esc(s.title) + '">' + body +
    '<p class="sample-note"><strong>Sample story.</strong> The person in this story is fictional. The historical background is general and is included for context only.</p></article>' +
    '<aside aria-hidden="true"></aside></div>' +
    '<nav class="container pager" aria-label="Story navigation">' + pg(prev, "prev", "Previous story") + pg(next, "next", "Next story") + '</nav>';
})();

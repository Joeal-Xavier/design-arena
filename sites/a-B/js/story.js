/* One template for every story: story.html?id=<id> */
(function () {
  var S = window.SITE, U = window.Util, A = window.Art;
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  S.stories.forEach(function (s, i) { if (s.id === id) idx = i; });
  var root = document.getElementById("story");

  if (idx < 0) {
    document.title = "Story not found — " + S.name;
    root.innerHTML = '<div class="article" style="padding-block:4rem"><h1>We couldn’t find that story</h1>' +
      '<p>The link may be out of date. <a href="browse.html">Browse all stories</a>.</p></div>';
    return;
  }

  var s = S.stories[idx], w = U.war(s.war);
  document.body.className += " war-" + s.war;
  document.title = s.title + " — Sample story — " + S.name;
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", "Sample story: " + s.summary);

  var body = "";
  s.body.forEach(function (b) {
    if (typeof b === "string") body += "<p>" + U.esc(b) + "</p>";
    else if (b.h) body += "<h2>" + U.esc(b.h) + "</h2>";
    else if (b.q) body += '<blockquote class="pullquote"><p>“' + U.esc(b.q) + '”</p>' + (b.by ? "<footer>— " + U.esc(b.by) + "</footer>" : "") + "</blockquote>";
  });

  var prev = S.stories[(idx - 1 + S.stories.length) % S.stories.length];
  var next = S.stories[(idx + 1) % S.stories.length];

  root.innerHTML =
    '<header class="story-top"><div class="wrap"><div>' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="browse.html">All stories</a> / <a href="browse.html?war=' + s.war + '">' + U.esc(w.label) + '</a></nav>' +
      '<p class="sample-tag">Sample story</p>' +
      '<h1>' + U.esc(s.title) + '</h1>' +
      '<p class="dek">' + U.esc(s.summary) + '</p>' +
      '<dl class="story-facts">' +
        '<div><dt>Conflict</dt><dd>' + U.esc(w.label) + ' (' + U.esc(w.years) + ')</dd></div>' +
        '<div><dt>Person</dt><dd>' + U.esc(s.person) + '</dd></div>' +
        '<div><dt>Role</dt><dd>' + U.esc(s.role) + '</dd></div>' +
        '<div><dt>Reading time</dt><dd>' + U.readingTime(s) + ' min</dd></div>' +
      '</dl></div>' +
      A.figure(s.art, { alt: "Image placeholder: " + s.art + ". A drawn stand-in for the story image." }) +
    '</div></header>' +
    '<div class="prose">' + body + '</div>' +
    '<aside class="sample-note" aria-label="About this sample"><p><strong>Sample story.</strong> ' + U.esc(s.person) +
      ' is an invented person. This text is part of a design preview and is not a record of any real veteran. The wider history is described in general terms only.</p></aside>' +
    '<nav class="pager" aria-label="Story navigation">' +
      '<a class="prev war-' + prev.war + '" href="story.html?id=' + encodeURIComponent(prev.id) + '" rel="prev"><span class="dir">← Previous story</span><span class="t">' + U.esc(prev.title) + '</span></a>' +
      '<a class="next war-' + next.war + '" href="story.html?id=' + encodeURIComponent(next.id) + '" rel="next"><span class="dir">Next story →</span><span class="t">' + U.esc(next.title) + '</span></a>' +
    '</nav>';
  document.getElementById("story-h1-focus") && document.getElementById("story-h1-focus").focus();
})();

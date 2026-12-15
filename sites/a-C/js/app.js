/* Ribbon & Record: renders every page from data/stories.js (window.WARS, window.STORIES). */
(function () {
  "use strict";

  var WARS = window.WARS || [];
  var STORIES = window.STORIES || [];
  var WORDS_PER_MIN = 200;

  function warById(id) {
    for (var i = 0; i < WARS.length; i++) if (WARS[i].id === id) return WARS[i];
    return { id: id, name: id, short: id, years: "", blurb: "" };
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function plainWords(story) {
    var n = 0;
    story.body.forEach(function (b) {
      if (b.indexOf("## ") === 0) return;
      n += b.replace(/^> /, "").split(/\s+/).length;
    });
    return n;
  }
  function readMins(story) {
    return Math.max(1, Math.round(plainWords(story) / WORDS_PER_MIN));
  }

  /* ---------- Self-drawn placeholder art (inline SVG, uses CSS variables) ---------- */
  var LABELS = { portrait: "portrait", medal: "medal", map: "map", document: "document" };

  function artSvg(kind) {
    var inner = "";
    if (kind === "portrait") {
      inner =
        '<rect x="120" y="22" width="160" height="216" rx="80" fill="#fff" stroke="currentColor" stroke-width="3"/>' +
        '<circle cx="200" cy="108" r="36" fill="currentColor" opacity=".22"/>' +
        '<path d="M130 232c4-52 36-74 70-74s66 22 70 74z" fill="currentColor" opacity=".22"/>' +
        '<rect x="142" y="44" width="116" height="172" rx="58" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 5"/>' +
        '<path d="M40 40h30M40 40v30M360 220h-30M360 220v-30" stroke="currentColor" stroke-width="3" fill="none"/>';
    } else if (kind === "medal") {
      inner =
        '<path d="M160 20h80l22 96h-124z" class="rb" fill="var(--r2)"/>' +
        '<path d="M176 20h14l-2 96h-26z" fill="var(--r1)"/><path d="M210 20h14l8 96h-22z" fill="var(--r1)"/>' +
        '<path d="M190 20h20v96h-24z" fill="var(--r3)"/>' +
        '<circle cx="200" cy="162" r="58" fill="#fff" stroke="currentColor" stroke-width="4"/>' +
        '<circle cx="200" cy="162" r="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5"/>' +
        '<path d="M200 128l9 22 24 2-18 16 6 24-21-13-21 13 6-24-18-16 24-2z" fill="currentColor" opacity=".3"/>';
    } else if (kind === "map") {
      inner =
        '<g fill="none" stroke="currentColor" stroke-width="1.4" opacity=".35"><path d="M0 70h400M0 130h400M0 190h400M80 0v260M160 0v260M240 0v260M320 0v260"/></g>' +
        '<g fill="none" stroke="currentColor" stroke-width="2.2"><path d="M30 190c50-70 110-90 170-60s90 20 170-40" opacity=".9"/><path d="M60 220c60-60 120-70 170-40s80 20 120-10" opacity=".6"/><path d="M110 110c30-30 70-30 90-5s50 20 70 0" opacity=".45"/></g>' +
        '<path d="M60 205c40-20 70-60 120-50s70 10 110-35" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>' +
        '<g transform="translate(290 78)"><path d="M0 0c-14-16-22-26-22-38a22 22 0 0144 0c0 12-8 22-22 38z" fill="currentColor"/><circle cy="-38" r="8" fill="#fff"/></g>' +
        '<path d="M346 38l-6 22 6-5 6 5z" fill="currentColor"/>';
    } else {
      inner =
        '<g transform="rotate(-4 200 130)"><path d="M110 24h140l40 40v172H110z" fill="#fff" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M250 24v40h40" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="3"/>' +
        '<g stroke="currentColor" stroke-width="3" opacity=".4" stroke-linecap="round"><path d="M134 84h96M134 108h128M134 132h128M134 156h104M134 180h120"/></g>' +
        '<circle cx="256" cy="204" r="22" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="256" cy="204" r="12" fill="currentColor" opacity=".25"/></g>';
    }
    var label = LABELS[kind] || "image";
    return (
      '<svg viewBox="0 0 400 260" role="img" aria-label="Decorative placeholder drawing of a ' + label + '" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
      inner + "</svg>"
    );
  }
  function slot(kind) {
    var label = LABELS[kind] || "image";
    return '<figure class="slot">' + artSvg(kind) + "<figcaption>Image placeholder: " + label + "</figcaption></figure>";
  }

  /* ---------- Cards ---------- */
  function cardHtml(s) {
    var w = warById(s.war);
    return (
      '<li class="card" data-war="' + esc(s.war) + '">' +
      slot(s.art) +
      '<div class="card-body">' +
      '<div class="tags"><span class="tag">' + esc(w.short) + '</span><span class="tag sample">Sample story</span></div>' +
      '<h3><a href="story.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + "</a></h3>" +
      '<p class="who">' + esc(s.name) + ", " + esc(s.role.toLowerCase()) + "</p>" +
      '<p class="sum">' + esc(s.summary) + "</p>" +
      '<p class="foot">' + readMins(s) + " min read, " + esc(s.years) + "</p>" +
      "</div></li>"
    );
  }

  /* ---------- Home ---------- */
  function initHome() {
    var rib = document.getElementById("ribbons");
    if (rib) {
      rib.innerHTML = WARS.map(function (w) {
        var n = STORIES.filter(function (s) { return s.war === w.id; }).length;
        return (
          '<li data-war="' + w.id + '"><a href="browse.html?war=' + w.id + '">' +
          '<span class="tape ribbon-strip" aria-hidden="true"></span>' +
          '<span class="lab">' + esc(w.short) + "</span>" +
          '<span class="yrs">' + esc(w.years) + ", " + n + (n === 1 ? " story" : " stories") + "</span></a></li>"
        );
      }).join("");
    }
    var feat = document.getElementById("featured");
    if (feat) {
      var picks = [0, 1, 3, 5].map(function (i) { return STORIES[i]; }).filter(Boolean);
      feat.innerHTML = picks.map(cardHtml).join("");
    }
    var count = document.getElementById("story-count");
    if (count) count.textContent = STORIES.length;
  }

  /* ---------- Browse ---------- */
  function initBrowse() {
    var list = document.getElementById("results");
    var input = document.getElementById("q");
    var chipsBox = document.getElementById("chips");
    var status = document.getElementById("status");
    var empty = document.getElementById("empty");
    var clear = document.getElementById("clear");
    if (!list || !input || !chipsBox) return;

    var counts = {};
    STORIES.forEach(function (s) { counts[s.war] = (counts[s.war] || 0) + 1; });

    var html = '<button type="button" class="chip" data-filter="all" aria-pressed="true"><span>All wars</span></button>';
    WARS.forEach(function (w) {
      html += '<button type="button" class="chip" data-war="' + w.id + '" data-filter="' + w.id + '" aria-pressed="false"><span class="sw" aria-hidden="true"></span><span>' + esc(w.short) + " (" + (counts[w.id] || 0) + ")</span></button>";
    });
    chipsBox.innerHTML = html;

    var active = "all";
    var params = new URLSearchParams(window.location.search);
    if (params.get("war") && WARS.some(function (w) { return w.id === params.get("war"); })) active = params.get("war");
    if (params.get("q")) input.value = params.get("q");

    function haystack(s) {
      var w = warById(s.war);
      return (s.title + " " + s.name + " " + s.role + " " + s.place + " " + s.years + " " + s.summary + " " + w.name + " " + s.body.join(" ")).toLowerCase();
    }
    var index = STORIES.map(function (s) { return { s: s, h: haystack(s) }; });

    function render() {
      var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      var out = index.filter(function (e) {
        if (active !== "all" && e.s.war !== active) return false;
        return terms.every(function (t) { return e.h.indexOf(t) !== -1; });
      }).map(function (e) { return e.s; });

      list.innerHTML = out.map(cardHtml).join("");
      Array.prototype.forEach.call(chipsBox.querySelectorAll(".chip"), function (c) {
        c.setAttribute("aria-pressed", c.getAttribute("data-filter") === active ? "true" : "false");
      });
      var wname = active === "all" ? "" : " in " + warById(active).name;
      var q = input.value.trim() ? " matching “" + input.value.trim() + "”" : "";
      status.textContent = out.length + (out.length === 1 ? " story" : " stories") + " shown" + wname + q + ".";
      empty.hidden = out.length !== 0;
      list.hidden = out.length === 0;
    }

    chipsBox.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      active = b.getAttribute("data-filter");
      render();
    });
    input.addEventListener("input", render);
    document.getElementById("search-form").addEventListener("submit", function (e) { e.preventDefault(); render(); });
    if (clear) clear.addEventListener("click", function () { input.value = ""; active = "all"; render(); input.focus(); });
    render();
  }

  /* ---------- Story ---------- */
  function initStory() {
    var root = document.getElementById("story-root");
    if (!root) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var idx = -1;
    STORIES.forEach(function (s, i) { if (s.id === id) idx = i; });
    if (idx < 0) {
      document.title = "Story not found | Ribbon & Record";
      root.innerHTML = '<div class="wrap section"><h1>We could not find that story</h1><p>The link may be out of date. <a href="browse.html">Browse all stories</a> to find it.</p></div>';
      return;
    }
    var s = STORIES[idx];
    var w = warById(s.war);
    document.title = s.title + " (sample story) | Ribbon & Record";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", "Sample story: " + s.summary);
    document.body.setAttribute("data-war", s.war);

    var body = s.body.map(function (b) {
      if (b.indexOf("## ") === 0) return "<h2>" + esc(b.slice(3)) + "</h2>";
      if (b.indexOf("> ") === 0) return '<blockquote class="pull"><p>' + esc(b.slice(2)) + "</p><footer>Fictional quotation from a sample story</footer></blockquote>";
      return "<p>" + esc(b) + "</p>";
    }).join("");

    var prev = STORIES[idx - 1], next = STORIES[idx + 1];
    function pager(t, cls, label) {
      if (!t) return "";
      return '<a class="' + cls + '" rel="' + (cls === "prev" ? "prev" : "next") + '" href="story.html?id=' + encodeURIComponent(t.id) + '" data-war="' + t.war + '"><small>' + label + "</small><strong>" + esc(t.title) + "</strong><small>" + esc(warById(t.war).short) + "</small></a>";
    }

    root.innerHTML =
      '<header class="story-head"><div class="ribbon-rule ribbon-strip" aria-hidden="true"></div><div class="wrap"><div>' +
      '<p class="crumb"><a href="browse.html">All stories</a> / <a href="browse.html?war=' + s.war + '">' + esc(w.name) + "</a></p>" +
      '<div class="tags"><span class="tag">' + esc(w.name) + '</span><span class="tag sample">Sample story</span></div>' +
      "<h1>" + esc(s.title) + "</h1>" +
      '<p class="dek">' + esc(s.summary) + "</p>" +
      '<dl class="meta"><div><dt>Fictional veteran</dt><dd>' + esc(s.name) + "</dd></div>" +
      "<div><dt>Role</dt><dd>" + esc(s.role) + "</dd></div>" +
      "<div><dt>Years</dt><dd>" + esc(s.years) + "</dd></div>" +
      "<div><dt>Place</dt><dd>" + esc(s.place) + "</dd></div>" +
      "<div><dt>Reading time</dt><dd>" + readMins(s) + " minutes</dd></div></dl>" +
      "</div>" + slot(s.art) + "</div></header>" +
      '<article class="article" aria-label="' + esc(s.title) + '">' +
      '<div class="sample-note"><strong>Sample story.</strong> ' + esc(s.name) + " is a fictional person. This text shows how a real story would look on the site. The historical background is general.</div>" +
      body + "</article>" +
      '<nav class="pager" aria-label="More stories">' + pager(prev, "prev", "Previous story") + pager(next, "next", "Next story") + "</nav>";
  }

  var page = document.body.getAttribute("data-page");
  if (page === "home") initHome();
  else if (page === "browse") initBrowse();
  else if (page === "story") initStory();
})();

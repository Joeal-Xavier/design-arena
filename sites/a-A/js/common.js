/* Shared helpers: self-drawn SVG placeholder art, card rendering, utilities. */
(function () {
  var NZV = window.NZV;
  var A = "var(--accent)", T = "var(--tint)";

  var ART = {
    portrait: function () {
      return '<rect width="400" height="300" fill="' + T + '"/>' +
        '<rect x="110" y="26" width="180" height="248" rx="10" fill="#fff" stroke="' + A + '" stroke-width="4"/>' +
        '<rect x="122" y="38" width="156" height="224" rx="5" fill="none" stroke="' + A + '" stroke-opacity=".35" stroke-width="2"/>' +
        '<circle cx="200" cy="122" r="38" fill="' + A + '" fill-opacity=".85"/>' +
        '<path d="M130 262 C130 196 270 196 270 262 Z" fill="' + A + '" fill-opacity=".85"/>' +
        '<path d="M60 40 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="' + A + '" fill-opacity=".25"/>' +
        '<path d="M330 220 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2z" fill="' + A + '" fill-opacity=".25"/>';
    },
    medal: function () {
      return '<rect width="400" height="300" fill="' + T + '"/>' +
        '<path d="M150 20 L200 130 L250 20 Z" fill="' + A + '"/>' +
        '<path d="M175 20 L200 76 L225 20 Z" fill="#fff" fill-opacity=".85"/>' +
        '<circle cx="200" cy="190" r="78" fill="#fff" stroke="' + A + '" stroke-width="6"/>' +
        '<circle cx="200" cy="190" r="60" fill="none" stroke="' + A + '" stroke-width="3" stroke-dasharray="3 7"/>' +
        '<path d="M200 150 l11 24 26 3 -19 18 5 26 -23 -13 -23 13 5 -26 -19 -18 26 -3z" fill="' + A + '"/>';
    },
    map: function () {
      return '<rect width="400" height="300" fill="' + T + '"/>' +
        '<g fill="none" stroke="' + A + '" stroke-opacity=".3" stroke-width="2">' +
        '<path d="M0 60 Q100 20 200 70 T400 50"/><path d="M0 110 Q110 70 200 120 T400 100"/>' +
        '<path d="M0 160 Q90 130 200 170 T400 150"/><path d="M0 215 Q120 180 200 220 T400 205"/>' +
        '<path d="M60 0 Q90 150 50 300"/><path d="M200 0 Q230 150 190 300"/><path d="M340 0 Q370 150 330 300"/></g>' +
        '<path d="M90 200 C80 140 150 90 210 110 C270 130 320 100 330 160 C340 220 250 250 190 235 C150 225 100 250 90 200Z" fill="' + A + '" fill-opacity=".22" stroke="' + A + '" stroke-width="3"/>' +
        '<path d="M120 200 C160 160 200 190 240 150 S300 160 310 150" fill="none" stroke="' + A + '" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>' +
        '<circle cx="120" cy="200" r="7" fill="#fff" stroke="' + A + '" stroke-width="4"/>' +
        '<path d="M310 140 l12 14 -24 0z" fill="' + A + '"/>' +
        '<g transform="translate(350 40)"><circle r="22" fill="#fff" stroke="' + A + '" stroke-width="3"/><path d="M0 -17 L6 4 L0 0 L-6 4Z" fill="' + A + '"/></g>';
    },
    document: function () {
      return '<rect width="400" height="300" fill="' + T + '"/>' +
        '<g transform="rotate(-5 200 150)"><rect x="118" y="30" width="170" height="240" rx="6" fill="#fff" stroke="' + A + '" stroke-opacity=".4" stroke-width="2"/></g>' +
        '<rect x="105" y="26" width="180" height="248" rx="6" fill="#fff" stroke="' + A + '" stroke-width="4"/>' +
        '<rect x="125" y="50" width="90" height="12" rx="3" fill="' + A + '"/>' +
        '<g stroke="' + A + '" stroke-opacity=".5" stroke-width="5" stroke-linecap="round">' +
        '<path d="M125 90H265"/><path d="M125 112H265"/><path d="M125 134H245"/><path d="M125 156H265"/><path d="M125 178H230"/></g>' +
        '<circle cx="235" cy="234" r="22" fill="none" stroke="' + A + '" stroke-width="4"/><path d="M224 234l8 8 14-16" fill="none" stroke="' + A + '" stroke-width="4"/>';
    }
  };
  var LABEL = { portrait: "portrait", medal: "medal", map: "map", document: "document" };
  var DESC = {
    portrait: "a framed portrait with a simple silhouette",
    medal: "a service medal on a ribbon",
    map: "a map with contour lines and a dashed route",
    document: "a letter or record with lines of handwriting"
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* Returns a <figure class="slot"> with inline SVG art and a visible caption. */
  function slot(type, opts) {
    opts = opts || {};
    var t = ART[type] ? type : "portrait";
    var svg = '<svg viewBox="0 0 400 300" role="img" aria-label="Image placeholder: ' + DESC[t] + '" preserveAspectRatio="xMidYMid slice">' + ART[t]() + '</svg>';
    var cap = '<figcaption><strong>Image placeholder:</strong> ' + LABEL[t] + (opts.note ? " — " + esc(opts.note) : "") + '</figcaption>';
    return '<figure class="slot">' + svg + cap + '</figure>';
  }

  function war(id) { return NZV.wars.filter(function (w) { return w.id === id; })[0]; }
  function readTime(s) {
    var n = s.body.join(" ").split(/\s+/).length;
    return Math.max(1, Math.round(n / 220));
  }

  function card(s) {
    var w = war(s.war);
    return '<li><article class="card" data-war="' + s.war + '">' + slot(s.art) +
      '<div class="card-body"><div class="chips"><span class="chip">' + esc(w.name) + '</span><span class="chip sample">Sample story</span></div>' +
      '<h3><a href="story.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + '</a></h3>' +
      '<p>' + esc(s.summary) + '</p>' +
      '<p class="meta">' + esc(s.name) + ' · ' + readTime(s) + ' min read</p></div></article></li>';
  }

  window.NZH = { slot: slot, card: card, war: war, readTime: readTime, esc: esc };

  /* Mark the current nav link */
  var here = (location.pathname.split("/").pop() || "index.html");
  if (here === "story.html") here = "browse.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
})();

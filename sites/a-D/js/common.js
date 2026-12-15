/* Shared helpers: war lookup, reading time, placeholder art, card rendering. */
(function () {
  "use strict";
  var D = window.NZV;

  function warOf(id) {
    for (var i = 0; i < D.wars.length; i++) if (D.wars[i].id === id) return D.wars[i];
    return D.wars[0];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function words(story) {
    return story.body.join(" ").split(/\s+/).length;
  }
  function readMins(story) {
    return Math.max(1, Math.round(words(story) / 220));
  }

  /* Self-drawn placeholder art. Uses currentColor (the war accent) and the tint as ground. */
  var ART = {
    portrait: {
      label: "portrait",
      svg: '<rect width="400" height="260" fill="currentColor" opacity=".08"/>' +
        '<rect x="120" y="26" width="160" height="208" rx="6" fill="#fffdf8" stroke="currentColor" stroke-width="3"/>' +
        '<rect x="132" y="38" width="136" height="184" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<circle cx="200" cy="104" r="30" fill="currentColor" opacity=".85"/>' +
        '<path d="M146 214c0-40 24-64 54-64s54 24 54 64z" fill="currentColor" opacity=".85"/>' +
        '<path d="M170 98c4-22 56-22 60 0" fill="none" stroke="#fffdf8" stroke-width="3" opacity=".7"/>'
    },
    medal: {
      label: "medal",
      svg: '<rect width="400" height="260" fill="currentColor" opacity=".08"/>' +
        '<path d="M150 14h40l22 96h-40z" fill="currentColor" opacity=".9"/>' +
        '<path d="M250 14h-40l-22 96h40z" fill="currentColor" opacity=".55"/>' +
        '<path d="M199 14h2l4 96h-10z" fill="#fffdf8" opacity=".75"/>' +
        '<circle cx="200" cy="162" r="62" fill="#fffdf8" stroke="currentColor" stroke-width="5"/>' +
        '<circle cx="200" cy="162" r="48" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5"/>' +
        '<path d="M200 128l9.5 20 22 2.5-16 15 4.5 22-20-11-20 11 4.5-22-16-15 22-2.5z" fill="currentColor"/>'
    },
    map: {
      label: "map",
      svg: '<rect width="400" height="260" fill="currentColor" opacity=".08"/>' +
        '<g fill="none" stroke="currentColor" stroke-width="1" opacity=".35">' +
        '<path d="M0 52h400M0 104h400M0 156h400M0 208h400M66 0v260M133 0v260M200 0v260M266 0v260M333 0v260"/></g>' +
        '<path d="M52 196c28-60 50-30 76-70s26-60 66-64 56 30 86 22 52-26 70-4-8 46-32 66-58 8-84 34-52 28-86 14-70 18-96 2z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="2.5"/>' +
        '<path d="M92 176c34-14 56-50 98-56s70 30 118 4" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="8 7"/>' +
        '<circle cx="92" cy="176" r="7" fill="currentColor"/>' +
        '<path d="M308 124l-10-22a12 12 0 1 1 20 0z" fill="currentColor"/><circle cx="308" cy="98" r="4" fill="#fffdf8"/>' +
        '<g transform="translate(352 40)"><circle r="18" fill="#fffdf8" stroke="currentColor" stroke-width="2"/><path d="M0-14l5 14-5 14-5-14z" fill="currentColor"/></g>'
    },
    document: {
      label: "document",
      svg: '<rect width="400" height="260" fill="currentColor" opacity=".08"/>' +
        '<g transform="rotate(-5 200 130)"><rect x="104" y="30" width="190" height="210" rx="4" fill="#fffdf8" stroke="currentColor" stroke-width="2" opacity=".7"/></g>' +
        '<rect x="110" y="24" width="190" height="212" rx="4" fill="#fffdf8" stroke="currentColor" stroke-width="3"/>' +
        '<rect x="128" y="46" width="90" height="10" rx="2" fill="currentColor"/>' +
        '<g stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55">' +
        '<path d="M128 78h154M128 98h154M128 118h120M128 138h154M128 158h140M128 178h96"/></g>' +
        '<path d="M236 198c10-14 18 10 30-4s12-6 20-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="270" cy="60" r="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 3"/>'
    }
  };

  function art(type, title) {
    var a = ART[type] || ART.portrait;
    var cap = "Image placeholder: " + a.label;
    return '<figure class="art">' +
      '<svg viewBox="0 0 400 260" role="img" aria-label="' + esc(cap + (title ? " for " + title : "")) + '" focusable="false">' +
      a.svg + "</svg><figcaption>" + cap + "</figcaption></figure>";
  }

  function card(s, href) {
    var w = warOf(s.war);
    return '<li class="card" data-war="' + s.war + '">' + art(s.art, s.title) +
      '<div class="card-body"><div class="tags"><span class="tag">' + esc(w.short) +
      '</span><span class="tag sample">Sample story</span></div>' +
      '<h3><a href="story.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + "</a></h3>" +
      "<p>" + esc(s.summary) + "</p>" +
      '<p class="meta">' + esc(s.role) + ", " + esc(s.years) + " · " + readMins(s) + " min read</p></div></li>";
  }

  window.NZ = { warOf: warOf, esc: esc, readMins: readMins, art: art, card: card, words: words };
})();

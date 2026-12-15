/* Shared helpers: art, cards, reading time. Content comes only from data/stories.js */
(function () {
  var ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return ENT[c]; }); };
  var wars = window.WARS || [], stories = window.STORIES || [];
  var warById = function (id) { return wars.filter(function (w) { return w.id === id; })[0] || { id: id, name: id, years: "" }; };
  var words = function (s) {
    return s.body.map(function (b) { return typeof b === "string" ? b : (b.h || b.q || ""); }).join(" ").split(/\s+/).filter(Boolean).length;
  };
  var readingTime = function (s) { return Math.max(1, Math.round(words(s) / 200)); };

  var KINDS = {
    portrait: {
      label: "portrait",
      svg: '<rect class="s-tint" width="400" height="300"/><circle class="s-faint" cx="320" cy="60" r="90"/><circle class="s-faint" cx="320" cy="60" r="60"/>' +
        '<rect class="s-sheet" x="120" y="30" width="160" height="220" rx="2"/><rect class="s-line" x="128" y="38" width="144" height="204" rx="1"/>' +
        '<circle class="s-war" cx="200" cy="110" r="36"/><path class="s-war" d="M132 242 C132 180 168 160 200 160 C232 160 268 180 268 242 Z"/>' +
        '<rect class="s-ink" x="150" y="262" width="100" height="6"/><rect class="s-war" x="170" y="276" width="60" height="5"/>'
    },
    medal: {
      label: "medal",
      svg: '<rect class="s-tint" width="400" height="300"/><circle class="s-faint" cx="80" cy="250" r="110"/><circle class="s-faint" cx="80" cy="250" r="70"/>' +
        '<path class="s-war" d="M165 20 L200 105 L235 20 Z"/><path class="s-ink" d="M200 105 L235 20 L262 20 L222 112 Z"/><path class="s-sheet" d="M200 105 L165 20 L138 20 L178 112 Z"/>' +
        '<circle class="s-sheet" cx="200" cy="175" r="72"/><circle class="s-line" cx="200" cy="175" r="72"/><circle class="s-line" cx="200" cy="175" r="58"/>' +
        '<path class="s-war" d="M200 130 L212 163 L247 165 L219 186 L229 220 L200 200 L171 220 L181 186 L153 165 L188 163 Z"/>'
    },
    map: {
      label: "map",
      svg: '<rect class="s-tint" width="400" height="300"/>' +
        '<path class="s-faint" d="M0 80 C80 40 140 120 220 80 S340 40 400 90"/><path class="s-faint" d="M0 120 C80 80 140 160 220 120 S340 80 400 130"/><path class="s-faint" d="M0 160 C80 120 140 200 220 160 S340 120 400 170"/><path class="s-faint" d="M0 200 C80 160 140 240 220 200 S340 160 400 210"/>' +
        '<path class="s-war" d="M0 250 C60 230 90 260 140 250 C190 240 200 280 260 270 C320 262 360 250 400 262 V300 H0 Z"/>' +
        '<path class="s-dash" d="M60 215 C110 170 150 190 200 150 S300 120 340 70"/><circle class="s-ink" cx="60" cy="215" r="7"/><path class="s-war" d="M340 40 a22 22 0 0 1 22 22 c0 16 -22 38 -22 38 s-22 -22 -22 -38 a22 22 0 0 1 22 -22 Z"/><circle class="s-sheet" cx="340" cy="62" r="8"/>'
    },
    document: {
      label: "document",
      svg: '<rect class="s-tint" width="400" height="300"/><g transform="rotate(-4 200 150)"><rect class="s-faint" x="108" y="26" width="190" height="250"/></g>' +
        '<path class="s-sheet" d="M110 24 H260 L296 60 V272 H110 Z"/><path class="s-line" d="M110 24 H260 L296 60 V272 H110 Z"/><path class="s-war" d="M260 24 V60 H296 Z"/>' +
        '<rect class="s-war" x="132" y="64" width="90" height="10"/><rect class="s-ink" x="132" y="94" width="146" height="5"/><rect class="s-ink" x="132" y="110" width="146" height="5"/><rect class="s-ink" x="132" y="126" width="120" height="5"/><rect class="s-ink" x="132" y="142" width="146" height="5"/><rect class="s-ink" x="132" y="158" width="100" height="5"/>' +
        '<circle class="s-line" cx="236" cy="222" r="26"/><circle class="s-line" cx="236" cy="222" r="19"/><rect class="s-war" x="132" y="236" width="60" height="5"/>'
    }
  };

  var art = function (s) {
    var k = KINDS[s.kind] || KINDS.portrait;
    return '<figure class="art"><svg viewBox="0 0 400 300" role="img" aria-label="Placeholder artwork: a drawn ' + k.label + ' in the colours of ' + esc(warById(s.war).name) + '. Not a real photograph.">' + k.svg + '</svg>' +
      '<figcaption>Image placeholder: ' + k.label + '</figcaption></figure>';
  };

  var card = function (s, level) {
    var w = warById(s.war), h = level || "h3";
    return '<li class="card" data-war="' + s.war + '">' + art(s) +
      '<div class="card-body"><span class="tag">Sample story</span><span class="war-name">' + esc(w.name) + '</span>' +
      '<' + h + '><a href="story.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + '</a></' + h + '>' +
      '<p>' + esc(s.summary) + '</p>' +
      '<div class="meta"><span>' + esc(s.period) + '</span><span>' + readingTime(s) + ' min read</span></div></div></li>';
  };

  window.SR = { esc: esc, wars: wars, stories: stories, warById: warById, readingTime: readingTime, words: words, art: art, card: card };
})();

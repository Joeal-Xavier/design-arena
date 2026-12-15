(function () {
  var S = window.SITE, U = window.Util, A = window.Art;

  // Hero: four drawn placeholders, each in a different war's palette
  var tiles = [["ww1", "portrait"], ["korea", "map"], ["ww2", "medal"], ["peace", "document"]];
  document.getElementById("hero-art").innerHTML = tiles.map(function (t) {
    return '<div class="war-' + t[0] + '">' + A.figure(t[1], { alt: "Decorative drawing: " + t[1] + " placeholder" }) + "</div>";
  }).join("");

  // Conflicts index
  document.getElementById("war-list").innerHTML = S.wars.map(function (w) {
    var n = S.stories.filter(function (s) { return s.war === w.id; }).length;
    return '<li class="war-' + w.id + '"><a href="browse.html?war=' + w.id + '">' +
      '<span class="swatch" aria-hidden="true"></span>' +
      '<span class="name">' + U.esc(w.label) + '</span>' +
      '<span class="yrs">' + U.esc(w.years) + ' &middot; ' + n + (n === 1 ? ' sample' : ' samples') + '</span>' +
      '<span class="blurb">' + U.esc(w.blurb) + '</span></a></li>';
  }).join("");

  // Featured: first story of three different wars
  var seen = {}, picks = [];
  S.stories.forEach(function (s) { if (!seen[s.war] && picks.length < 3) { seen[s.war] = 1; picks.push(s); } });
  document.getElementById("featured").innerHTML = picks.map(U.cardHTML).join("");
})();

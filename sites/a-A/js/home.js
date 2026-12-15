(function () {
  var N = window.NZV, H = window.NZH;
  var feat = document.getElementById("featured");
  var picks = ["fenwick-saddle", "pruett-crete", "kimball-battery"].map(function (id) {
    return N.stories.filter(function (s) { return s.id === id; })[0];
  }).filter(Boolean);
  feat.innerHTML = picks.map(H.card).join("");
  var wars = document.getElementById("wars");
  wars.innerHTML = N.wars.map(function (w) {
    var n = N.stories.filter(function (s) { return s.war === w.id; }).length;
    return '<li data-war="' + w.id + '"><a class="war-tile" href="browse.html?war=' + w.id + '"><strong>' + H.esc(w.name) +
      '</strong><span>' + H.esc(w.years) + ' · ' + n + ' sample ' + (n === 1 ? 'story' : 'stories') + '</span><br><span>' + H.esc(w.blurb) + '</span></a></li>';
  }).join("");
})();

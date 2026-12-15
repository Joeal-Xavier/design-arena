(function () {
  var SR = window.SR, host = document.getElementById("featured");
  if (host) {
    var pick = ["the-horse-and-the-drought", "the-nurse-and-her-ledger", "cold-hills-warm-tea"];
    var list = pick.map(function (id) { return SR.stories.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
    if (list.length < 3) list = SR.stories.slice(0, 3);
    host.innerHTML = list.map(function (s) { return SR.card(s, "h3"); }).join("");
  }
  var r = document.getElementById("random-story");
  if (r) {
    r.addEventListener("click", function () {
      var s = SR.stories[Math.floor(Math.random() * SR.stories.length)];
      window.location.href = "story.html?id=" + encodeURIComponent(s.id);
    });
    r.hidden = false;
  }
})();

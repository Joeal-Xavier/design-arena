/* Browse page: keyword search + conflict filter, no server. */
(function () {
  "use strict";
  var D = window.NZV, N = window.NZ;
  var q = document.getElementById("q");
  var chips = document.getElementById("chips");
  var list = document.getElementById("results");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var war = "all";

  var params = new URLSearchParams(location.search);
  var initial = params.get("war");
  if (initial && D.wars.some(function (w) { return w.id === initial; })) war = initial;
  if (params.get("q")) q.value = params.get("q");

  function haystack(s) {
    return (s.title + " " + s.dek + " " + s.summary + " " + s.name + " " + s.role + " " +
      N.warOf(s.war).name + " " + s.years + " " + s.body.join(" ")).toLowerCase();
  }
  var index = D.stories.map(function (s) { return { s: s, h: haystack(s) }; });

  function buildChips() {
    var html = '<button type="button" class="chip all" data-war="all" aria-pressed="' + (war === "all") + '">All conflicts</button>';
    D.wars.forEach(function (w) {
      html += '<button type="button" class="chip" data-war="' + w.id + '" aria-pressed="' + (war === w.id) + '">' + N.esc(w.short) + "</button>";
    });
    chips.innerHTML = html;
    // Chips carry their own palette via data-war on the element
    Array.prototype.forEach.call(chips.querySelectorAll(".chip"), function (b) {
      if (b.dataset.war !== "all") b.setAttribute("data-war", b.dataset.war);
    });
  }

  function render() {
    var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var out = index.filter(function (e) {
      if (war !== "all" && e.s.war !== war) return false;
      return terms.every(function (t) { return e.h.indexOf(t) !== -1; });
    });
    list.innerHTML = out.map(function (e) { return N.card(e.s); }).join("");
    empty.hidden = out.length !== 0;
    var label = war === "all" ? "all conflicts" : N.warOf(war).name;
    count.textContent = out.length + (out.length === 1 ? " story" : " stories") + " shown, " + label +
      (terms.length ? ", matching “" + q.value.trim() + "”" : "") + ".";
  }

  chips.addEventListener("click", function (ev) {
    var b = ev.target.closest(".chip");
    if (!b) return;
    war = b.dataset.war;
    Array.prototype.forEach.call(chips.querySelectorAll(".chip"), function (c) {
      c.setAttribute("aria-pressed", String(c === b));
    });
    render();
  });
  q.addEventListener("input", render);
  document.getElementById("reset").addEventListener("click", function () {
    q.value = ""; war = "all"; buildChips(); render(); q.focus();
  });

  buildChips();
  render();
})();

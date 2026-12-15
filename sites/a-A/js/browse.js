(function () {
  var N = window.NZV, H = window.NZH;
  var input = document.getElementById("q");
  var filtersEl = document.getElementById("filters");
  var list = document.getElementById("results");
  var count = document.getElementById("result-count");
  var empty = document.getElementById("empty");
  var clear = document.getElementById("clear");
  var active = "all";

  var params = new URLSearchParams(location.search);
  if (params.get("war") && H.war(params.get("war"))) active = params.get("war");
  if (params.get("q")) input.value = params.get("q");

  function buildFilters() {
    var items = [{ id: "all", name: "All conflicts" }].concat(N.wars);
    filtersEl.innerHTML = items.map(function (w) {
      var n = w.id === "all" ? N.stories.length : N.stories.filter(function (s) { return s.war === w.id; }).length;
      return '<button type="button" class="filter" data-filter="' + w.id + '"' + (w.id !== "all" ? ' data-war="' + w.id + '"' : '') +
        ' aria-pressed="false">' + H.esc(w.name) + ' (' + n + ')</button>';
    }).join("");
  }

  function haystack(s) {
    return [s.title, s.name, s.role, s.place, s.summary, s.tags.join(" "), H.war(s.war).name, s.body.join(" ")].join(" ").toLowerCase();
  }
  var index = N.stories.map(function (s) { return { s: s, h: haystack(s) }; });

  function render() {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var out = index.filter(function (e) {
      if (active !== "all" && e.s.war !== active) return false;
      return terms.every(function (t) { return e.h.indexOf(t) !== -1; });
    }).map(function (e) { return e.s; });

    list.innerHTML = out.map(H.card).join("");
    var label = active === "all" ? "" : " in " + H.war(active).name;
    var txt = out.length + (out.length === 1 ? " story" : " stories") + " shown" + label +
      (terms.length ? " for “" + input.value.trim() + "”" : "") + ".";
    count.textContent = txt; /* inside role=status live region */
    empty.hidden = out.length !== 0;
    clear.hidden = !(terms.length || active !== "all");
    filtersEl.querySelectorAll(".filter").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === active ? "true" : "false");
    });
    var p = new URLSearchParams();
    if (active !== "all") p.set("war", active);
    if (input.value.trim()) p.set("q", input.value.trim());
    if (window.history.replaceState) {
      try { history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "")); } catch (e) {}
    }
  }

  buildFilters();
  filtersEl.addEventListener("click", function (e) {
    var b = e.target.closest(".filter");
    if (!b) return;
    active = b.getAttribute("data-filter");
    render();
  });
  input.addEventListener("input", render);
  document.getElementById("search-form").addEventListener("submit", function (e) { e.preventDefault(); render(); });
  function reset() { input.value = ""; active = "all"; render(); input.focus(); }
  clear.addEventListener("click", reset);
  document.getElementById("empty-reset").addEventListener("click", reset);
  render();
})();

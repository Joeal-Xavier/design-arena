/* Browse page: keyword search + war filter, no server. Announces the count politely. */
(function () {
  var S = window.SITE, U = window.Util;
  var list = document.getElementById("results");
  var status = document.getElementById("count");
  var input = document.getElementById("q");
  var chipsBox = document.getElementById("chips");
  var clearBtn = document.getElementById("clear");
  var empty = document.getElementById("empty");
  var active = "all";

  function hay(s) {
    var body = s.body.map(function (b) { return typeof b === "string" ? b : (b.h || b.q || ""); }).join(" ");
    return (s.title + " " + s.person + " " + s.summary + " " + s.role + " " + U.war(s.war).label + " " + s.years + " " + body).toLowerCase();
  }
  var index = S.stories.map(function (s) { return { s: s, h: hay(s) }; });

  function buildChips() {
    var html = '<button type="button" class="chip" data-war="all" aria-pressed="true">All conflicts</button>';
    S.wars.forEach(function (w) {
      var n = S.stories.filter(function (s) { return s.war === w.id; }).length;
      html += '<button type="button" class="chip war-' + w.id + '" data-war="' + w.id + '" aria-pressed="false">' +
        U.esc(w.label) + ' <span aria-hidden="true">(' + n + ')</span><span class="visually-hidden">, ' + n + (n === 1 ? ' story' : ' stories') + '</span></button>';
    });
    chipsBox.innerHTML = html;
  }

  function render(announce) {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var out = index.filter(function (e) {
      if (active !== "all" && e.s.war !== active) return false;
      return terms.every(function (t) { return e.h.indexOf(t) !== -1; });
    }).map(function (e) { return e.s; });

    list.innerHTML = out.map(U.cardHTML).join("");
    empty.hidden = out.length !== 0;
    var label = active === "all" ? "" : " in " + U.war(active).label;
    var kw = terms.length ? " for “" + input.value.trim() + "”" : "";
    status.textContent = out.length === 0
      ? "No stories found" + kw + label
      : "Showing " + out.length + (out.length === 1 ? " story" : " stories") + kw + label;
    clearBtn.hidden = !(terms.length || active !== "all");
    var p = new URLSearchParams();
    if (input.value.trim()) p.set("q", input.value.trim());
    if (active !== "all") p.set("war", active);
    var qs = p.toString();
    try { history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "")); } catch (e) { /* file:// may refuse */ }
  }

  function setActive(id) {
    active = id;
    Array.prototype.forEach.call(chipsBox.querySelectorAll(".chip"), function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-war") === id ? "true" : "false");
    });
  }

  buildChips();
  var params = new URLSearchParams(location.search);
  if (params.get("q")) input.value = params.get("q");
  var w0 = params.get("war");
  if (w0 && S.wars.some(function (w) { return w.id === w0; })) setActive(w0);

  chipsBox.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    setActive(b.getAttribute("data-war"));
    render();
  });
  input.addEventListener("input", function () { render(); });
  document.getElementById("finder").addEventListener("submit", function (e) { e.preventDefault(); });
  clearBtn.addEventListener("click", function () {
    input.value = ""; setActive("all"); render(); input.focus();
  });
  render();
})();

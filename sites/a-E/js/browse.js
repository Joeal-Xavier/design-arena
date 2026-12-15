(function () {
  var SR = window.SR;
  var input = document.getElementById("q"), chipHost = document.getElementById("chips"), out = document.getElementById("results");
  var status = document.getElementById("status"), clear = document.getElementById("clear");
  var war = "all", q = "";
  var params = new URLSearchParams(window.location.search);
  if (SR.wars.some(function (w) { return w.id === params.get("war"); })) war = params.get("war");
  q = params.get("q") || "";
  input.value = q;

  var counts = {};
  SR.stories.forEach(function (s) { counts[s.war] = (counts[s.war] || 0) + 1; });
  var chipHtml = '<button type="button" class="chip chip-all" data-war-id="all">All wars (' + SR.stories.length + ')</button>';
  SR.wars.forEach(function (w) {
    chipHtml += '<span data-war="' + w.id + '"><button type="button" class="chip" data-war-id="' + w.id + '">' + SR.esc(w.name) + ' (' + (counts[w.id] || 0) + ')</button></span>';
  });
  chipHost.innerHTML = chipHtml;

  function haystack(s) {
    var w = SR.warById(s.war);
    var text = s.body.map(function (b) { return typeof b === "string" ? b : (b.h || b.q); }).join(" ");
    return [s.title, s.name, s.place, s.period, s.summary, w.name, text].join(" ").toLowerCase();
  }
  var index = SR.stories.map(haystack);

  function render() {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = SR.stories.filter(function (s, i) {
      if (war !== "all" && s.war !== war) return false;
      return terms.every(function (t) { return index[i].indexOf(t) > -1; });
    });
    out.innerHTML = hits.map(function (s) { return SR.card(s, "h2"); }).join("");
    out.hidden = hits.length === 0;
    document.getElementById("empty").hidden = hits.length !== 0;
    var label = war === "all" ? "all wars" : SR.warById(war).name;
    status.textContent = hits.length + (hits.length === 1 ? " story" : " stories") + " shown" + (terms.length ? " for “" + q.trim() + "”" : "") + ", " + label + ".";
    Array.prototype.forEach.call(chipHost.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-war-id") === war));
    });
    clear.disabled = war === "all" && !terms.length;
    try {
      var p = new URLSearchParams();
      if (war !== "all") p.set("war", war);
      if (q.trim()) p.set("q", q.trim());
      history.replaceState(null, "", window.location.pathname + (p.toString() ? "?" + p.toString() : ""));
    } catch (e) { /* file:// may refuse; harmless */ }
  }
  function reset() { war = "all"; q = ""; input.value = ""; render(); input.focus(); }

  chipHost.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    war = b.getAttribute("data-war-id");
    render();
  });
  input.addEventListener("input", function () { q = input.value; render(); });
  clear.addEventListener("click", reset);
  document.getElementById("empty-clear").addEventListener("click", reset);
  document.getElementById("finder").addEventListener("submit", function (e) { e.preventDefault(); });
  render();
})();

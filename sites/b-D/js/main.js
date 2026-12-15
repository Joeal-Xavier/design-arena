(function () {
  "use strict";
  var PHONE = "919000000000";
  var KEY = "noyyal-lang";
  var TA = window.TA || {};
  var EN = {
    e_name: "Please enter your name.",
    e_phone: "Please enter a valid phone number (10 digits).",
    e_concern: "Please briefly describe the concern.",
    e_time: "Please choose a preferred time.",
    wa_hello: "Hello Noyyal Physio Studio, I would like to book a visit.",
    wa_hello_form: "Hello Noyyal Physio Studio, booking enquiry:",
    wa_name: "Name", wa_phone: "Phone", wa_concern: "Concern", wa_time: "Preferred time",
    today: "Today",
    toggle_aria: "Switch language to Tamil",
    toggle_label: "தமிழ்",
    title: "Noyyal Physio Studio, Coimbatore (Sample site)"
  };
  var lang = "en";
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  nodes.forEach(function (n) { n.setAttribute("data-en", n.textContent); });
  var errState = {};

  function t(k) { return (lang === "ta" && TA[k]) || EN[k] || ""; }

  function waLink(text) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }

  function markToday() {
    var d = String(new Date().getDay());
    document.querySelectorAll(".hours tr[data-day]").forEach(function (tr) {
      var th = tr.querySelector("th");
      var old = th.querySelector(".today-tag");
      if (old) old.remove();
      tr.classList.toggle("today", tr.getAttribute("data-day") === d);
      if (tr.getAttribute("data-day") === d) {
        var s = document.createElement("span");
        s.className = "today-tag";
        s.textContent = t("today");
        th.appendChild(s);
      }
    });
  }

  function updateLinks() {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = waLink(t("wa_hello"));
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  function showErrors() {
    Object.keys(errState).forEach(function (id) {
      var p = document.getElementById("e-" + id);
      if (p && errState[id]) p.textContent = t("e_" + id);
    });
  }

  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(function (n) {
      n.textContent = l === "ta" && TA[n.getAttribute("data-i18n")] ? TA[n.getAttribute("data-i18n")] : n.getAttribute("data-en");
    });
    var btn = document.getElementById("lang-toggle");
    btn.setAttribute("aria-label", t("toggle_aria"));
    var lbl = btn.querySelector("[data-lang-label]");
    lbl.textContent = t("toggle_label");
    lbl.setAttribute("lang", l === "ta" ? "en" : "ta");
    document.title = t("title");
    document.querySelectorAll(".brand span, .foot strong").forEach(function (n) { n.setAttribute("lang", "en"); });
    updateLinks();
    markToday();
    showErrors();
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }

  document.getElementById("lang-toggle").addEventListener("click", function () {
    apply(lang === "en" ? "ta" : "en");
  });

  /* form */
  var form = document.getElementById("enq");
  var f = {
    name: document.getElementById("f-name"),
    phone: document.getElementById("f-phone"),
    concern: document.getElementById("f-concern"),
    time: document.getElementById("f-time")
  };
  function valid(id) {
    var v = f[id].value.trim();
    if (id === "phone") return /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v) || /^(\+?91)?\d{10}$/.test(v.replace(/[\s-]/g, ""));
    if (id === "concern") return v.length >= 3;
    if (id === "name") return v.length >= 2;
    return v !== "";
  }
  function check(id) {
    var ok = valid(id);
    errState[id] = !ok;
    f[id].setAttribute("aria-invalid", ok ? "false" : "true");
    var p = document.getElementById("e-" + id);
    p.textContent = ok ? "" : t("e_" + id);
    return ok;
  }
  Object.keys(f).forEach(function (id) {
    f[id].addEventListener("blur", function () { if (f[id].value || errState[id] !== undefined) check(id); });
    f[id].addEventListener("input", function () { if (errState[id]) check(id); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = null;
    Object.keys(f).forEach(function (id) { if (!check(id) && !first) first = f[id]; });
    if (first) { first.focus(); return; }
    var timeLabel = f.time.options[f.time.selectedIndex].textContent;
    var msg = t("wa_hello_form") + "\n" +
      t("wa_name") + ": " + f.name.value.trim() + "\n" +
      t("wa_phone") + ": " + f.phone.value.trim() + "\n" +
      t("wa_concern") + ": " + f.concern.value.trim() + "\n" +
      t("wa_time") + ": " + timeLabel;
    window.open(waLink(msg), "_blank", "noopener");
  });

  /* hide floating button while the form is on screen */
  var fab = document.getElementById("fab");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      fab.classList.toggle("hide", en[0].isIntersecting);
    }, { rootMargin: "0px 0px -10% 0px" }).observe(form);
  }

  var saved = "en";
  try { saved = localStorage.getItem(KEY) || "en"; } catch (e) {}
  apply(saved === "ta" ? "ta" : "en");
})();

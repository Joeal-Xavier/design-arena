(function () {
  "use strict";
  var NUMBER = "919000000000";
  var TA = window.TA || {};
  var EN = {
    eName: "Please enter your name.",
    ePhone: "Enter a 10 digit mobile number, for example 98765 43210.",
    eConcern: "Please describe your concern in a few words.",
    eTime: "Please choose a preferred time.",
    fixErrors: "Please fix the highlighted fields.",
    openNow: "Open now (by sample timings)",
    closedNow: "Closed now (by sample timings)",
    msgHello: "Hello, Nalam Physio Studio (sample). I would like to book an appointment.",
    msgName: "Name", msgPhone: "Phone", msgConcern: "Concern", msgTime: "Preferred time",
    msgGeneral: "Hello, Nalam Physio Studio (sample). I would like to ask about an appointment."
  };
  var lang = "en";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Capture English from the markup so there is one source of truth. */
  $$("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in EN)) EN[k] = el.textContent;
  });
  $$("[data-i18n-attr]").forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (p) {
      var a = p.split(":");
      if (!(a[1] in EN)) EN[a[1]] = el.getAttribute(a[0]);
    });
  });
  document.title_en = document.title;

  function t(k) { return (lang === "ta" ? TA[k] : EN[k]) || EN[k] || ""; }

  function setLang(l, save) {
    lang = l === "ta" ? "ta" : "en";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (p) {
        var a = p.split(":"); el.setAttribute(a[0], t(a[1]));
      });
    });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    document.title = lang === "ta" ? "நலம் பிசியோ ஸ்டுடியோ, கோயம்புத்தூர் | மாதிரி தளம்" : document.title_en;
    refreshErrors();
    updateStatus();
    updateLinks();
    if (save) { try { localStorage.setItem("nalam-lang", lang); } catch (e) { /* storage blocked */ } }
  }

  /* WhatsApp links */
  function waUrl(text) { return "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(text); }
  function updateLinks() {
    $$("a[data-wa]").forEach(function (a) { a.href = waUrl(t("msgHello")); });
  }

  /* Open-now status, from the visitor's clock converted to India time. */
  var SLOTS = { 0: [[480, 720]], 1: [[420, 750], [990, 1230]] };
  function istNow() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { d: days[o.weekday], m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function updateStatus() {
    var el = $("#status"); if (!el) return;
    var n;
    try { n = istNow(); } catch (e) { return; }
    var slots = n.d === 0 ? SLOTS[0] : SLOTS[1];
    var open = slots.some(function (s) { return n.m >= s[0] && n.m < s[1]; });
    el.textContent = t(open ? "openNow" : "closedNow");
    el.classList.toggle("open", open);
    $$(".hours tr").forEach(function (r) { r.classList.toggle("today", Number(r.dataset.d) === n.d); });
  }

  /* Form */
  var form = $("#enq");
  var fields = [
    { id: "f-name", err: "e-name", key: "eName", ok: function (v) { return v.trim().length >= 2; } },
    { id: "f-phone", err: "e-phone", key: "ePhone", ok: function (v) { var d = v.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(d); } },
    { id: "f-concern", err: "e-concern", key: "eConcern", ok: function (v) { return v.trim().length >= 3; } },
    { id: "f-time", err: "e-time", key: "eTime", ok: function (v) { return v !== ""; } }
  ];
  function check(f, show) {
    var input = document.getElementById(f.id), box = document.getElementById(f.err);
    var good = f.ok(input.value);
    if (show) {
      input.setAttribute("aria-invalid", good ? "false" : "true");
      box.hidden = good;
      box.textContent = good ? "" : t(f.key);
    }
    return good;
  }
  function refreshErrors() {
    fields.forEach(function (f) {
      var box = document.getElementById(f.err);
      if (box && !box.hidden) box.textContent = t(f.key);
    });
  }
  fields.forEach(function (f) {
    var input = document.getElementById(f.id);
    input.addEventListener("blur", function () { if (input.value !== "" || input.getAttribute("aria-invalid")) check(f, true); });
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") check(f, true); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = fields.filter(function (f) { return !check(f, true); });
    if (bad.length) {
      $("#form-status").textContent = t("fixErrors");
      document.getElementById(bad[0].id).focus();
      return;
    }
    $("#form-status").textContent = "";
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var sel = $("#f-time");
    var msg = t("msgHello") + "\n" +
      t("msgName") + ": " + v("f-name") + "\n" +
      t("msgPhone") + ": " + v("f-phone") + "\n" +
      t("msgConcern") + ": " + v("f-concern") + "\n" +
      t("msgTime") + ": " + sel.options[sel.selectedIndex].textContent;
    window.open(waUrl(msg), "_blank", "noopener");
  });

  /* Hide floating button while the form is on screen so it never covers Submit. */
  var fab = $("#fab"), book = $("#book");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      var on = en[0].isIntersecting;
      fab.classList.toggle("away", on);
      fab.tabIndex = on ? -1 : 0;
      fab.setAttribute("aria-hidden", String(on));
    }, { threshold: 0.05 }).observe(book);
  }

  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });

  var saved = null;
  try { saved = localStorage.getItem("nalam-lang"); } catch (e) { /* ignore */ }
  setLang(saved === "ta" ? "ta" : "en", false);
  setInterval(updateStatus, 60000);
})();

(function () {
  "use strict";
  var I = window.HM_I18N || { ta: {}, dyn: { en: {}, ta: {} } };
  var WA = "919000000000";
  var KEY = "aravam-lang";
  var root = document.documentElement;
  var lang = "en";

  /* ---------- language ---------- */
  var textNodes = document.querySelectorAll("[data-i18n]");
  var attrNodes = document.querySelectorAll("[data-i18n-attr]");
  var titleEn = document.title;
  var descMeta = document.querySelector('meta[name="description"]');

  textNodes.forEach(function (el) { el.setAttribute("data-en", el.textContent); });
  attrNodes.forEach(function (el) {
    var saved = {};
    el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
      var p = pair.split(":");
      saved[p[0]] = el.getAttribute(p[0]);
    });
    el._en = saved;
  });

  function dyn(key) {
    var d = I.dyn[lang] || I.dyn.en;
    return d[key] != null ? d[key] : I.dyn.en[key];
  }

  function applyLang(next, persist) {
    lang = next === "ta" ? "ta" : "en";
    root.setAttribute("lang", lang);
    textNodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.textContent = lang === "ta" && I.ta[k] != null ? I.ta[k] : el.getAttribute("data-en");
    });
    attrNodes.forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var p = pair.split(":");
        el.setAttribute(p[0], lang === "ta" && I.ta[p[1]] != null ? I.ta[p[1]] : el._en[p[0]]);
      });
    });
    document.title = lang === "ta" ? I.ta.pageTitle : titleEn;
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (persist) { try { localStorage.setItem(KEY, lang); } catch (e) { /* storage may be blocked */ } }
    renderStatus();
    refreshErrors();
    refreshWaLinks();
  }

  document.querySelectorAll(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- opening status, computed from the sample hours and India time ---------- */
  function istNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: map[o.weekday], mins: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function toMins(s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  function fmt(m) {
    var h = Math.floor(m / 60), mm = m % 60, suffix = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + ":" + (mm < 10 ? "0" : "") + mm + " " + suffix;
  }
  var rows = Array.prototype.map.call(document.querySelectorAll(".hours tbody tr"), function (tr) {
    var ranges = (tr.getAttribute("data-ranges") || "").split(",").filter(Boolean).map(function (r) {
      var p = r.split("-"); return [toMins(p[0]), toMins(p[1])];
    });
    return { el: tr, days: tr.getAttribute("data-days").split(",").map(Number), ranges: ranges };
  });
  function rangesFor(day) {
    for (var i = 0; i < rows.length; i++) { if (rows[i].days.indexOf(day) > -1) return rows[i].ranges; }
    return [];
  }
  function renderStatus() {
    var el = document.getElementById("status");
    if (!el) return;
    var now = istNow();
    rows.forEach(function (r) { r.el.classList.toggle("is-today", r.days.indexOf(now.day) > -1); });
    var today = rangesFor(now.day), i;
    for (i = 0; i < today.length; i++) {
      if (now.mins >= today[i][0] && now.mins < today[i][1]) {
        el.setAttribute("data-state", "open");
        el.textContent = dyn("open").replace("{t}", fmt(today[i][1]));
        return;
      }
    }
    for (var add = 0; add < 8; add++) {
      var rs = rangesFor((now.day + add) % 7);
      for (i = 0; i < rs.length; i++) {
        if (add > 0 || rs[i][0] > now.mins) {
          var d = add === 0 ? dyn("today") : add === 1 ? dyn("tomorrow") : dyn("days")[(now.day + add) % 7];
          el.setAttribute("data-state", "closed");
          el.textContent = dyn("closed").replace("{d}", d).replace("{t}", fmt(rs[i][0]));
          return;
        }
      }
    }
    el.textContent = "";
  }

  /* ---------- enquiry form ---------- */
  var form = document.getElementById("enquiry-form");
  var summary = document.getElementById("form-error");
  var fallback = document.getElementById("fallback");
  var fallbackLink = document.getElementById("fallback-link");
  var fields = [
    { id: "f-name", err: "e-name", test: function (v) { return v.trim().length >= 2 ? "" : "eName"; } },
    { id: "f-phone", err: "e-phone", test: function (v) {
      if (!v.trim()) return "ePhoneEmpty";
      var d = v.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, "");
      return /^[6-9]\d{9}$/.test(d) ? "" : "ePhone";
    } },
    { id: "f-concern", err: "e-concern", test: function (v) { return v.trim().length >= 3 ? "" : "eConcern"; } },
    { id: "f-time", err: "e-time", test: function (v) { return v ? "" : "eTime"; } }
  ];
  var current = {};

  function show(f, key) {
    var input = document.getElementById(f.id), msg = document.getElementById(f.err);
    if (key) {
      current[f.id] = key;
      msg.textContent = dyn(key);
      msg.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      delete current[f.id];
      msg.hidden = true;
      msg.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }
  function refreshErrors() {
    fields.forEach(function (f) { if (current[f.id]) show(f, current[f.id]); });
    updateSummary(false);
  }
  function updateSummary(focus) {
    var bad = fields.filter(function (f) { return current[f.id]; });
    if (!bad.length) { summary.hidden = true; summary.textContent = ""; return; }
    summary.hidden = false;
    summary.textContent = dyn("errSummary") + " " + bad.map(function (f) {
      return document.querySelector('label[for="' + f.id + '"]').textContent;
    }).join(", ");
    if (focus) document.getElementById(bad[0].id).focus();
  }

  fields.forEach(function (f) {
    var input = document.getElementById(f.id);
    input.addEventListener("blur", function () { if (input.value || current[f.id]) { show(f, f.test(input.value)); updateSummary(false); } });
    input.addEventListener("input", function () { if (current[f.id]) { show(f, f.test(input.value)); updateSummary(false); } });
  });

  function buildMessage() {
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var d = I.dyn.en; /* the clinic reads English; the visitor may be reading Tamil */
    return [
      d.msgHello,
      d.mName + ": " + v("f-name"),
      d.mPhone + ": " + v("f-phone"),
      d.mConcern + ": " + v("f-concern"),
      d.mTime + ": " + v("f-time"),
      d.mSample
    ].join("\n");
  }
  function waUrl(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      fields.forEach(function (f) {
        var key = f.test(document.getElementById(f.id).value);
        show(f, key);
        if (key) ok = false;
      });
      updateSummary(true);
      if (!ok) { fallback.hidden = true; return; }
      var url = waUrl(buildMessage());
      fallbackLink.setAttribute("href", url);
      fallback.hidden = false;
      window.open(url, "_blank", "noopener");
    });
  }

  /* wa.me links carry the message in the visitor's language for the greeting only */
  function refreshWaLinks() {
    var href = waUrl(I.dyn.en.msgHello);
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.setAttribute("href", href);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
  }

  /* ---------- floating button steps aside over the primary actions ---------- */
  var fab = document.getElementById("fab");
  var zones = document.querySelectorAll("[data-fab-hide]");
  if (fab && zones.length && "IntersectionObserver" in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      fab.classList.toggle("is-away", seen.size > 0);
    }, { rootMargin: "0px 0px -8% 0px" });
    zones.forEach(function (z) { io.observe(z); });
  }

  /* ---------- start ---------- */
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  applyLang(saved === "ta" ? "ta" : "en", false);
  setInterval(renderStatus, 60000);
})();

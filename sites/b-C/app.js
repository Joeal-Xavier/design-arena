(function () {
  "use strict";
  var TA = window.TA || {};
  var KEY = "nalam-lang";
  var html = document.documentElement;
  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  var EN_TITLE = document.title;

  nodes.forEach(function (n) {
    EN[n.getAttribute("data-i18n")] = n.innerHTML;
  });
  EN.e_name = "Enter your name.";
  EN.e_phone = "Enter a 10-digit phone number.";
  EN.e_concern = "Briefly describe what is troubling you.";
  EN.e_time = "Choose a preferred time.";
  EN.e_sum = "Please fix the fields marked in red.";
  EN.langbtn_aria = "தமிழுக்கு மாறவும்";
  EN.fab_aria = "Book via WhatsApp";

  var lang = "en";
  var langbtn = document.getElementById("langbtn");
  var fab = document.getElementById("fab");

  function t(key) {
    return (lang === "ta" && TA[key]) || EN[key] || "";
  }

  function setLang(next, save) {
    lang = next;
    html.lang = lang;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      var v = t(k);
      if (v) n.innerHTML = v;
    });
    document.title = lang === "ta" ? TA.title : EN_TITLE;
    langbtn.textContent = lang === "ta" ? "English" : "தமிழ்";
    langbtn.setAttribute("lang", lang === "ta" ? "en" : "ta");
    langbtn.setAttribute("aria-label", lang === "ta" ? TA.langbtn_aria : EN.langbtn_aria);
    fab.setAttribute("aria-label", lang === "ta" ? TA.fab_aria : EN.fab_aria);
    // refresh any visible error messages
    document.querySelectorAll(".err:not([hidden])").forEach(function (e) {
      e.textContent = t(e.id.replace("e-", "e_"));
    });
    var sum = document.getElementById("errsum");
    if (!sum.hidden) sum.textContent = t("e_sum");
    if (save) {
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
  }

  langbtn.addEventListener("click", function () {
    setLang(lang === "ta" ? "en" : "ta", true);
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setLang(saved === "ta" ? "ta" : "en", false);

  /* Highlight today's row (device calendar day only; no open/closed claim) */
  var day = String(new Date().getDay());
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) {
    row.classList.add("today");
    row.setAttribute("aria-current", "date");
    document.getElementById("today-note").hidden = false;
  }

  /* Hide floating button while the form is on screen so it never covers Submit */
  var formSec = document.getElementById("book");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      fab.classList.toggle("is-hidden", es[0].isIntersecting);
    }, { threshold: 0.05 }).observe(formSec);
  }

  /* Form */
  var form = document.getElementById("enq");
  var fields = {
    name: document.getElementById("f-name"),
    phone: document.getElementById("f-phone"),
    concern: document.getElementById("f-concern"),
    time: document.getElementById("f-time")
  };

  function digits(v) {
    var d = v.replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  function check(name) {
    var el = fields[name];
    var v = el.value.trim();
    var ok = v !== "";
    if (name === "phone") ok = /^\d{10}$/.test(digits(v));
    var msg = document.getElementById("e-" + name);
    el.setAttribute("aria-invalid", ok ? "false" : "true");
    msg.hidden = ok;
    msg.textContent = ok ? "" : t("e_" + name);
    return ok;
  }

  Object.keys(fields).forEach(function (n) {
    fields[n].addEventListener("blur", function () {
      if (fields[n].value !== "") check(n);
    });
    fields[n].addEventListener("input", function () {
      if (fields[n].getAttribute("aria-invalid") === "true") check(n);
    });
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var first = null;
    Object.keys(fields).forEach(function (n) {
      if (!check(n) && !first) first = fields[n];
    });
    var sum = document.getElementById("errsum");
    if (first) {
      sum.hidden = false;
      sum.textContent = t("e_sum");
      first.focus();
      return;
    }
    sum.hidden = true;
    var msg = "Hello, I would like to book a physiotherapy appointment.\n" +
      "Name: " + fields.name.value.trim() + "\n" +
      "Phone: " + digits(fields.phone.value) + "\n" +
      "Concern: " + fields.concern.value.trim() + "\n" +
      "Preferred time: " + fields.time.value;
    var url = "https://wa.me/919000000000?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener");
  });
})();

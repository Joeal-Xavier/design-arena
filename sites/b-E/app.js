(function () {
  'use strict';
  var WA = '919000000000';
  var TA = window.TA || {};
  var root = document.documentElement;
  var lang = 'en';
  var EN = {};
  var EN_ARIA = {};
  var EN_PH = {};

  // Timetable cells share two keys
  document.querySelectorAll('tr[data-day] td').forEach(function (td) {
    td.setAttribute('data-i18n', td.parentNode.getAttribute('data-day') === '0' ? 't_sun' : 't_wk');
  });

  var nodes = document.querySelectorAll('[data-i18n]');
  nodes.forEach(function (el, i) { EN[i] = el.innerHTML; });
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  ariaNodes.forEach(function (el, i) { EN_ARIA[i] = el.getAttribute('aria-label'); });
  var enTitle = document.title;
  var enErr = {
    name: 'Please enter your name.',
    phone: 'Please enter a valid 10-digit mobile number.',
    concern: 'Please write a few words about what you need help with.',
    time: 'Please choose a preferred time.',
    sum: 'Some details need fixing. Please check the marked fields.',
    fb: 'If WhatsApp did not open, tap here:',
    fbLink: 'Open WhatsApp',
    hello: "Hello Marutham Physio Care, I'd like to book an appointment.",
    open: 'Open now',
    closed: 'Closed now'
  };

  function tk(key, fallbackKey) { return lang === 'ta' && TA[key] ? TA[key] : enErr[fallbackKey]; }

  function applyLang(next, save) {
    lang = next;
    root.setAttribute('lang', next);
    nodes.forEach(function (el, i) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (next === 'ta' && TA[key]) ? TA[key] : EN[i];
    });
    ariaNodes.forEach(function (el, i) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (next === 'ta' && TA[key]) ? TA[key] : EN_ARIA[i]);
    });
    document.title = next === 'ta' ? TA.title : enTitle;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === next ? 'true' : 'false');
    });
    // refresh any visible errors and the open status
    if (form.querySelector('.err:not([hidden])')) validate(false);
    updateStatus();
    if (save) { try { localStorage.setItem('lang', next); } catch (e) {} }
  }

  /* Open-now status, from the visitor's own clock (Asia/Kolkata hours as listed) */
  var SLOTS = { wk: [[9, 13], [16, 20]], sun: [[9, 12]] };
  function updateStatus() {
    var now = new Date();
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var slots = day === 0 ? SLOTS.sun : SLOTS.wk;
    var open = slots.some(function (s) { return mins >= s[0] * 60 && mins < s[1] * 60; });
    var el = document.getElementById('open-status');
    el.textContent = open ? tk('open_now', 'open') : tk('closed_now', 'closed');
    el.className = 'status ' + (open ? 'open' : 'closed');
    document.querySelectorAll('.hours tr').forEach(function (tr) {
      tr.classList.toggle('today', tr.getAttribute('data-day') === String(day));
    });
  }

  /* Form */
  var form = document.getElementById('enq');
  var fields = {
    name: document.getElementById('f-name'),
    phone: document.getElementById('f-phone'),
    concern: document.getElementById('f-concern'),
    time: document.getElementById('f-time')
  };

  function cleanPhone(v) {
    var d = v.replace(/[\s\-().]/g, '');
    if (/^\+?91/.test(d) && d.replace(/\D/g, '').length === 12) d = d.replace(/^\+?91/, '');
    else if (/^0\d{10}$/.test(d)) d = d.slice(1);
    return d;
  }
  var rules = {
    name: function (v) { return v.trim().length >= 2; },
    phone: function (v) { return /^[6-9]\d{9}$/.test(cleanPhone(v)); },
    concern: function (v) { return v.trim().length >= 3; },
    time: function (v) { return v !== ''; }
  };

  function setError(k, bad) {
    var input = fields[k];
    var msg = document.getElementById('e-' + k);
    if (bad) {
      msg.textContent = lang === 'ta' && TA['e_' + k] ? TA['e_' + k] : enErr[k];
      msg.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      msg.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  }

  function validate(focusFirst) {
    var first = null;
    Object.keys(rules).forEach(function (k) {
      var bad = !rules[k](fields[k].value);
      setError(k, bad);
      if (bad && !first) first = fields[k];
    });
    var sum = document.getElementById('e-sum');
    if (first) {
      sum.textContent = lang === 'ta' ? TA.e_sum : enErr.sum;
      sum.hidden = false;
      if (focusFirst) first.focus();
    } else {
      sum.hidden = true;
    }
    return !first;
  }

  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener('blur', function () {
      if (fields[k].value !== '' || fields[k].hasAttribute('aria-invalid')) setError(k, !rules[k](fields[k].value));
    });
    fields[k].addEventListener('input', function () {
      if (fields[k].hasAttribute('aria-invalid') && rules[k](fields[k].value)) setError(k, false);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(true)) return;
    var timeOpt = fields.time.options[fields.time.selectedIndex].value;
    var lines = [
      enErr.hello,
      'Name: ' + fields.name.value.trim(),
      'Phone: ' + cleanPhone(fields.phone.value),
      'Concern: ' + fields.concern.value.trim(),
      'Preferred time: ' + timeOpt,
      '(Sent from the sample website)'
    ];
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank', 'noopener');
    var fb = document.getElementById('fallback');
    fb.textContent = '';
    fb.appendChild(document.createTextNode((lang === 'ta' ? TA.fb : enErr.fb) + ' '));
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = lang === 'ta' ? TA.fb_link : enErr.fbLink;
    fb.appendChild(a);
    fb.hidden = !!w ? true : false;
  });

  /* Language toggle */
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
  });

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'ta') applyLang('ta', false); else updateStatus();
  setInterval(updateStatus, 60000);
})();

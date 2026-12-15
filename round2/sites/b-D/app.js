(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var EN_ERR = {
    'err.name': 'Please enter your name.',
    'err.phone': 'Please enter a valid 10-digit phone number.',
    'err.concern': 'Please describe your concern in a few words.',
    'ok': 'WhatsApp is opening in a new tab. Press send there.',
    'aria.lang': 'Switch language to Tamil', 'aria.menu': 'Menu'
  };
  var TA = window.TA || {};

  /* ---------- i18n ---------- */
  $$('[data-i18n]').forEach(function (el) { el.dataset.en = el.textContent; });
  $$('[data-i18n-html]').forEach(function (el) { el.dataset.enHtml = el.innerHTML; });
  $$('[data-i18n-alt]').forEach(function (el) { el.dataset.enAlt = el.getAttribute('alt'); });
  var lang = root.lang === 'ta' ? 'ta' : 'en';
  function t(key) { return lang === 'ta' ? (TA[key] || EN_ERR[key]) : EN_ERR[key]; }
  function apply(l) {
    lang = l; root.lang = l;
    $$('[data-i18n]').forEach(function (el) { el.textContent = l === 'ta' && TA[el.dataset.i18n] ? TA[el.dataset.i18n] : el.dataset.en; });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = l === 'ta' && TA[el.dataset.i18nHtml] ? TA[el.dataset.i18nHtml] : el.dataset.enHtml; });
    $$('[data-i18n-alt]').forEach(function (el) { el.alt = l === 'ta' && TA[el.dataset.i18nAlt] ? TA[el.dataset.i18nAlt] : el.dataset.enAlt; });
    $('#lang').setAttribute('aria-label', t('aria.lang'));
    $('#menuBtn').setAttribute('aria-label', t('aria.menu'));
    doc.title = l === 'ta' ? 'நொய்யல் மூவ்மென்ட் கிளினிக் · கோயம்புத்தூர் பிசியோதெரபி (மாதிரி இணையதளம்)' : 'Noyyal Movement Clinic · Physiotherapy in Coimbatore (sample website)';
    // refresh visible form errors
    $$('.err:not([hidden])').forEach(function (e) { e.textContent = t(e.dataset.key); });
  }
  if (lang === 'ta') apply('ta');
  $('#lang').addEventListener('click', function () {
    var n = lang === 'ta' ? 'en' : 'ta';
    apply(n);
    try { localStorage.setItem('noyyal-lang', n); } catch (e) {}
  });

  /* ---------- menu ---------- */
  var menu = $('#menu'), mbtn = $('#menuBtn');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    mbtn.setAttribute('aria-expanded', open);
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = $('a', menu); f && setTimeout(function () { f.focus(); }, 80); } else { mbtn.focus({ preventScroll: true }); }
  }
  mbtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); mbtn.setAttribute('aria-expanded', false); doc.body.style.overflow = ''; }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });
  menu.setAttribute('aria-hidden', 'false');

  /* ---------- reveals ---------- */
  var rvEls = $$('.svc-head,.svc,.visit-text .kicker,.visit-text h2,.steps li,.visit-collage,.team .wrap>*:not(.team-grid),.person,.price-grid>*,.rev,.time-grid>*,.enq-grid>*,.marq-t');
  rvEls.forEach(function (el) { el.classList.add('rv'); });
  function showAll() { rvEls.forEach(function (el) { el.classList.add('in'); }); }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(function (el) { io.observe(el); });
    setTimeout(showAll, 6000);
  } else { showAll(); }

  /* ---------- parallax ---------- */
  var par = $$('[data-par]');
  if (reduce) root.classList.add('no-par');
  var ticking = false;
  function upd() {
    ticking = false;
    var vh = window.innerHeight;
    par.forEach(function (img) {
      var p = img.parentElement, r = p.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var slack = (img.offsetHeight - p.offsetHeight) / 2;
      if (slack <= 0) return;
      var f = parseFloat(img.dataset.par);
      var d = (r.top + r.height / 2 - vh / 2) * f * -1;
      img.style.transform = 'translateY(' + (-slack + Math.max(-slack, Math.min(slack, d))) + 'px)';
    });
  }
  if (!reduce && par.length) {
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd); upd();
  }

  /* ---------- services pinned swap ---------- */
  var rows = $$('.svc'), imgs = $$('.svc-img'), cnt = $('#svcN');
  function setSvc(i) {
    rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); });
    imgs.forEach(function (m, k) { m.classList.toggle('is-on', k === i); });
    cnt.textContent = '0' + (i + 1);
  }
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setSvc(rows.indexOf(e.target)); });
    }, { rootMargin: '-42% 0px -48% 0px' });
    rows.forEach(function (r) { so.observe(r); });
  }
  setSvc(0);

  /* ---------- floating button hides over the form and footer ---------- */
  var fl = $('#floatWa'), hide = {};
  if ('IntersectionObserver' in window) {
    var fo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { hide[e.target.id || e.target.className.split(' ')[0]] = e.isIntersecting; });
      var a = Object.keys(hide).some(function (k) { return hide[k]; });
      fl.classList.toggle('away', a);
      fl.tabIndex = a ? -1 : 0;
    });
    fo.observe($('#form')); fo.observe($('.foot'));
    if (window.matchMedia('(min-width:900px)').matches) fo.observe($('.hero'));
  }

  /* ---------- form ---------- */
  var form = $('#form'), status = $('#status');
  function setErr(id, key) {
    var input = $('#f-' + id), e = $('#e-' + id);
    if (key) { e.dataset.key = key; e.textContent = t(key); e.hidden = false; input.setAttribute('aria-invalid', 'true'); }
    else { e.hidden = true; input.removeAttribute('aria-invalid'); }
    return !!key;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = $('#f-name').value.trim(), phone = $('#f-phone').value.trim(), concern = $('#f-concern').value.trim(), time = $('#f-time').value;
    var digits = phone.replace(/\D/g, ''); if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    var bad = [];
    if (setErr('name', name ? '' : 'err.name')) bad.push('name');
    if (setErr('phone', /^[6-9]\d{9}$/.test(digits) || /^\d{10}$/.test(digits) ? '' : 'err.phone')) bad.push('phone');
    if (setErr('concern', concern ? '' : 'err.concern')) bad.push('concern');
    if (bad.length) { status.textContent = ''; $('#f-' + bad[0]).focus(); return; }
    var msg = 'Hello Noyyal Movement Clinic, I would like to book a visit.\nName: ' + name + '\nPhone: ' + phone + '\nConcern: ' + concern + '\nPreferred time: ' + time;
    var url = 'https://wa.me/919000000000?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
    status.textContent = t('ok'); status.focus();
  });
  ['name', 'phone', 'concern'].forEach(function (id) {
    $('#f-' + id).addEventListener('input', function () { if (!$('#e-' + id).hidden) setErr(id, ''); });
  });
})();

(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TA = window.TA || {};
  var WA_NUM = '919000000000';

  /* ---------- i18n ---------- */
  var nodes = d.querySelectorAll('[data-t]');
  nodes.forEach(function (n) { n.__en = n.innerHTML; });
  var wordsEl = d.querySelector('[data-words]'), st = d.querySelector('.statement');
  var words = [];
  function splitWords() {
    var txt = wordsEl.textContent.trim();
    wordsEl.setAttribute('aria-label', txt);
    wordsEl.innerHTML = txt.split(/\s+/).map(function (w) {
      return '<span class="w" aria-hidden="true">' + w + '</span>';
    }).join(' ');
    words = Array.prototype.slice.call(wordsEl.querySelectorAll('.w'));
    scrollWords();
  }
  var lang = 'en';
  function setLang(l, persist) {
    lang = l;
    root.lang = l;
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-t');
      n.innerHTML = (l === 'ta' && TA[k]) ? TA[k] : n.__en;
    });
    d.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    var mb = d.querySelector('.menu-btn');
    mb.setAttribute('aria-label', l === 'ta' ? 'பட்டி' : 'Menu');
    d.title = l === 'ta' ? 'நிலை பிசியோ & மறுவாழ்வு, கோயம்புத்தூர் (மாதிரி இணையதளம்)' : 'Nilai Physio and Rehab, Coimbatore (sample website)';
    if (wordsEl) splitWords();
    if (persist) { try { localStorage.setItem('nilai-lang', l); } catch (e) {} }
  }
  d.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  var saved = null; try { saved = localStorage.getItem('nilai-lang'); } catch (e) {}
  if (saved === 'ta') setLang('ta', false); else if (wordsEl) splitWords();

  /* ---------- menu ---------- */
  var menu = d.getElementById('menu'), mbtn = d.querySelector('.menu-btn');
  function toggleMenu(open) {
    menu.classList.toggle('open', open);
    mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    d.body.style.overflow = open ? 'hidden' : '';
    if (open) { menu.removeAttribute('inert'); } else { menu.setAttribute('inert', ''); }
  }
  menu.setAttribute('inert', '');
  mbtn.addEventListener('click', function () { toggleMenu(!menu.classList.contains('open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); mbtn.focus(); } });

  /* ---------- reveals ---------- */
  var rev = d.querySelectorAll('.reveal, .mask');
  function showAll() { rev.forEach(function (e) { e.classList.add('in'); }); }
  if (reduce || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rev.forEach(function (e) { io.observe(e); });
    window.addEventListener('load', function () { setTimeout(showAll, 5000); });
  }

  /* ---------- scroll effects ---------- */
  var par = d.querySelectorAll('.par-img'), nav = d.querySelector('.nav');
  function scrollWords() {
    if (reduce || !words.length) return;
    var r = st.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.1)));
    var n = words.length;
    words.forEach(function (w, i) {
      var t = Math.min(1, Math.max(0, p * (n + 3) - i));
      if (t < (w.__t || 0)) t = w.__t; w.__t = t;
      w.style.opacity = (0.3 + 0.7 * t).toFixed(2);
    });
  }
  var tick = false;
  function onScroll() {
    nav.classList.toggle('stuck', window.scrollY > 40);
    if (!reduce) {
      var vh = window.innerHeight;
      par.forEach(function (img) {
        var box = img.parentElement.getBoundingClientRect();
        if (box.bottom < -50 || box.top > vh + 50) return;
        var prog = (box.top + box.height / 2 - vh / 2) / vh; // -1..1
        var extra = img.offsetHeight - box.height;
        img.style.transform = 'translateY(' + (-extra / 2 + prog * extra * -0.5).toFixed(1) + 'px)';
      });
      scrollWords();
    }
    tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- FAB hides over the hero (own CTA) and the form ---------- */
  var fab = d.getElementById('fab'), book = d.getElementById('book'), hero = d.querySelector('.hero');
  var hid = { b: false, h: true };
  function fabState() { fab.classList.toggle('hide', hid.b || hid.h); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hid.b = es[0].isIntersecting; fabState(); }, { threshold: 0.05 }).observe(book);
    new IntersectionObserver(function (es) { hid.h = es[0].intersectionRatio > 0.55; fabState(); }, { threshold: [0, 0.55, 1] }).observe(hero);
  }
  var bar = d.querySelector('.sample-bar');
  function setBar() { root.style.setProperty('--bar', bar.offsetHeight + 'px'); }
  setBar(); window.addEventListener('resize', setBar); if (d.fonts && d.fonts.ready) d.fonts.ready.then(setBar);

  /* ---------- form ---------- */
  var form = d.getElementById('form');
  var fields = [
    { id: 'f-name', err: 'e-name', ok: function (v) { return v.trim().length >= 2; } },
    { id: 'f-phone', err: 'e-phone', ok: function (v) { return /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^0/, '')) || /^[6-9]\d{4}\s?\d{5}$/.test(v.trim()); } },
    { id: 'f-concern', err: 'e-concern', ok: function (v) { return v.trim().length >= 3; } }
  ];
  fields.forEach(function (f) {
    var el = d.getElementById(f.id);
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true' && f.ok(el.value)) setErr(f, false); });
  });
  function setErr(f, bad) {
    var el = d.getElementById(f.id), er = d.getElementById(f.err);
    if (bad) { el.setAttribute('aria-invalid', 'true'); er.hidden = false; } else { el.removeAttribute('aria-invalid'); er.hidden = true; }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    fields.forEach(function (f) {
      var bad = !f.ok(d.getElementById(f.id).value);
      setErr(f, bad);
      if (bad && !first) first = d.getElementById(f.id);
    });
    if (first) { first.focus(); return; }
    var v = function (id) { return d.getElementById(id).value.trim(); };
    var msg = 'Hello Nilai Physio, I would like to book a visit.\nName: ' + v('f-name') + '\nPhone: ' + v('f-phone') + '\nConcern: ' + v('f-concern') + '\nPreferred time: ' + v('f-time');
    window.open('https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();

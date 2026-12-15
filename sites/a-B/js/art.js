/* Self-drawn placeholder art. Colours come from the CSS custom properties of the
   nearest .war-* class, so each conflict's palette carries into its images. */
(function () {
  var NAMES = { portrait: "portrait", medal: "medal", map: "map", document: "document" };

  function portrait() {
    return '<rect width="400" height="300" fill="var(--tint)"/>' +
      '<ellipse cx="200" cy="150" rx="104" ry="128" fill="none" stroke="var(--deep)" stroke-width="3" opacity=".55"/>' +
      '<ellipse cx="200" cy="150" rx="94" ry="118" fill="var(--paper)" opacity=".7"/>' +
      '<circle cx="200" cy="120" r="42" fill="var(--deep)" opacity=".85"/>' +
      '<path d="M112 262 C116 200 152 178 200 178 C248 178 284 200 288 262 Z" fill="var(--deep)" opacity=".85"/>' +
      '<path d="M178 180 L200 212 L222 180" fill="none" stroke="var(--paper)" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M30 30h36M30 30v36M370 30h-36M370 30v36M30 270h36M30 270v-36M370 270h-36M370 270v-36" stroke="var(--deep)" stroke-width="3" fill="none" opacity=".6"/>';
  }

  function medal() {
    return '<rect width="400" height="300" fill="var(--tint)"/>' +
      '<path d="M158 18 L200 150 L242 18 Z" fill="var(--deep)" opacity=".9"/>' +
      '<path d="M186 18 L200 62 L214 18 Z" fill="var(--paper)"/>' +
      '<path d="M158 18 L242 18" stroke="var(--deep)" stroke-width="6"/>' +
      '<circle cx="200" cy="190" r="74" fill="var(--paper)" stroke="var(--deep)" stroke-width="5"/>' +
      '<circle cx="200" cy="190" r="58" fill="none" stroke="var(--deep)" stroke-width="2.5" stroke-dasharray="3 6"/>' +
      '<circle cx="200" cy="190" r="40" fill="var(--deep)" opacity=".88"/>' +
      '<circle cx="200" cy="190" r="22" fill="none" stroke="var(--paper)" stroke-width="3"/>' +
      '<circle cx="200" cy="190" r="6" fill="var(--paper)"/>';
  }

  function map() {
    var c = "";
    for (var i = 0; i < 5; i++) {
      c += '<ellipse cx="' + (170 + i * 6) + '" cy="' + (150 - i * 3) + '" rx="' + (150 - i * 28) + '" ry="' + (96 - i * 17) + '" fill="none" stroke="var(--deep)" stroke-width="2" opacity="' + (0.25 + i * 0.1) + '" transform="rotate(-12 200 150)"/>';
    }
    return '<rect width="400" height="300" fill="var(--tint)"/>' +
      '<g stroke="var(--deep)" stroke-width="1" opacity=".22"><path d="M0 60H400M0 120H400M0 180H400M0 240H400M80 0V300M160 0V300M240 0V300M320 0V300"/></g>' +
      c +
      '<path d="M40 250 C100 210 130 240 190 190 S290 130 340 70" fill="none" stroke="var(--deep)" stroke-width="3.5" stroke-dasharray="3 9" stroke-linecap="round"/>' +
      '<circle cx="40" cy="250" r="7" fill="var(--paper)" stroke="var(--deep)" stroke-width="3"/>' +
      '<path d="M340 36 a20 20 0 0 1 20 20 c0 16 -20 34 -20 34 s-20 -18 -20 -34 a20 20 0 0 1 20 -20z" fill="var(--deep)"/>' +
      '<circle cx="340" cy="56" r="7" fill="var(--paper)"/>' +
      '<g transform="translate(46 44)" fill="none" stroke="var(--deep)" stroke-width="2.5"><circle r="20"/><path d="M0 -14 L5 4 L0 0 L-5 4 Z" fill="var(--deep)"/></g>';
  }

  function doc() {
    var lines = "";
    for (var i = 0; i < 9; i++) {
      var w = i === 8 ? 90 : (i % 3 === 2 ? 160 : 196);
      lines += '<rect x="108" y="' + (92 + i * 17) + '" width="' + w + '" height="5" rx="2.5" fill="var(--deep)" opacity=".4"/>';
    }
    return '<rect width="400" height="300" fill="var(--tint)"/>' +
      '<rect x="88" y="32" width="236" height="248" rx="4" fill="#000" opacity=".1" transform="translate(8 8)"/>' +
      '<path d="M88 32 H292 L324 64 V280 H88 Z" fill="var(--paper)" stroke="var(--deep)" stroke-width="2.5"/>' +
      '<path d="M292 32 V64 H324" fill="var(--tint)" stroke="var(--deep)" stroke-width="2.5"/>' +
      '<rect x="108" y="52" width="120" height="10" rx="2" fill="var(--deep)" opacity=".85"/>' +
      lines +
      '<g transform="rotate(-14 268 236)" opacity=".85"><circle cx="268" cy="236" r="26" fill="none" stroke="var(--deep)" stroke-width="3"/><circle cx="268" cy="236" r="19" fill="none" stroke="var(--deep)" stroke-width="1.5"/></g>';
  }

  var PAINT = { portrait: portrait, medal: medal, map: map, document: doc };

  /* Returns <figure> markup: SVG art plus visible caption. */
  function figure(type, opts) {
    opts = opts || {};
    var t = PAINT[type] ? type : "portrait";
    var label = "Image placeholder: " + NAMES[t];
    var alt = opts.alt || (label + ". Decorative drawing in this war's colours; a real image will replace it.");
    return '<figure class="ph"><div class="ph-frame"><svg viewBox="0 0 400 300" role="img" aria-label="' + alt.replace(/"/g, "&quot;") + '" preserveAspectRatio="xMidYMid slice">' +
      PAINT[t]() + '</svg></div><figcaption>' + label + '</figcaption></figure>';
  }

  window.Art = { figure: figure, types: Object.keys(PAINT) };
})();

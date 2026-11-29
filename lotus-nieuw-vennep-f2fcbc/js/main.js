(function () {
  var body = document.body;

  // header background after scrolling
  var bar = document.getElementById('top-bar');
  function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = !body.classList.contains('menu-open');
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // today in the opening hours + open now
  var now = new Date();
  var d = now.getDay();
  var row = document.querySelector('#uren tr[data-d="' + d + '"]');
  if (row) row.classList.add('today');
  var mins = now.getHours() * 60 + now.getMinutes();
  var openNow = document.getElementById('open-now');
  if (d !== 1 && mins >= 960 && mins < 1260) {
    openNow.textContent = 'Nu geopend, vandaag tot 21:00';
    openNow.parentNode.classList.add('is-open');
  } else if (d !== 1 && mins < 960) {
    openNow.textContent = 'Vandaag geopend van 16:00 tot 21:00';
  }

  // afhaalkaart
  var data = window.KAART || [];
  var kaart = document.getElementById('kaart');
  var cats = document.getElementById('cats');
  var geen = document.getElementById('geen');
  var zoek = document.getElementById('zoek');
  var filters = { g: false, v: false };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function icons(k) {
    var out = '';
    if (k.indexOf('g') > -1) out += '<span class="ico ico-g" title="glutenvrij" aria-label="glutenvrij"></span>';
    if (k.indexOf('v') > -1) out += '<span class="ico ico-v" title="vegetarisch" aria-label="vegetarisch"></span>';
    return out;
  }

  var html = '', chips = '';
  data.forEach(function (c) {
    chips += '<a href="#k-' + c.id + '">' + esc(c.t) + '</a>';
    html += '<div class="cat" id="k-' + c.id + '"><div class="cat-h"><h3>' + esc(c.t) + '</h3>' + (c.rijst ? '<small>met rijst</small>' : '') + '</div>';
    c.items.forEach(function (it) {
      var hay = (it[0] + ' ' + it[1] + ' ' + it[2]).toLowerCase();
      html += '<div class="gerecht" data-k="' + it[4] + '" data-s="' + esc(hay) + '">' +
        '<span class="nr">' + it[0] + '.</span>' +
        '<span class="naam">' + esc(it[1]) + icons(it[4]) + '</span>' +
        '<span class="prijs">€ ' + it[3] + '</span>' +
        (it[2] ? '<span class="oms">' + esc(it[2]) + '</span>' : '') +
        '</div>';
    });
    html += '</div>';
  });
  kaart.innerHTML = html;
  cats.innerHTML = chips;

  function apply() {
    var q = zoek.value.trim().toLowerCase();
    var any = false;
    kaart.querySelectorAll('.cat').forEach(function (cat) {
      var shown = 0;
      cat.querySelectorAll('.gerecht').forEach(function (g) {
        var k = g.getAttribute('data-k');
        var s = g.getAttribute('data-s');
        var ok = true;
        if (q) {
          if (/^\d+$/.test(q)) ok = s.split(' ')[0] === q;
          else ok = s.indexOf(q) > -1;
        }
        if (filters.g && k.indexOf('g') < 0) ok = false;
        if (filters.v && k.indexOf('v') < 0) ok = false;
        g.hidden = !ok;
        if (ok) shown++;
      });
      cat.hidden = shown === 0;
      if (shown) any = true;
    });
    geen.hidden = any;
  }
  zoek.addEventListener('input', apply);
  document.querySelectorAll('.filter').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      filters[f] = !filters[f];
      b.setAttribute('aria-pressed', String(filters[f]));
      apply();
    });
  });

  // highlight the category chip in view
  if ('IntersectionObserver' in window) {
    var links = {};
    cats.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          var a = links[e.target.id];
          if (a) { a.classList.add('active'); cats.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    kaart.querySelectorAll('.cat').forEach(function (c) { io.observe(c); });
  }
})();

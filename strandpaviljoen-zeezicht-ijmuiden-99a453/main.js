(function () {
  var top = document.querySelector('.top');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');

  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    menu.classList.toggle('open', open);
    top.classList.toggle('menu-open', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      burger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
      top.classList.remove('menu-open');
    }
  });

  // Hero slideshow
  var slides = document.querySelectorAll('.slide');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 6500);
  }

  // Current season: apr-sep hoogseizoen, okt-mrt laagseizoen
  var m = new Date().getMonth(); // 0 = jan
  var high = m >= 3 && m <= 8;
  var card = document.querySelector('.season-card[data-season="' + (high ? 'hoog' : 'laag') + '"]');
  if (card) card.classList.add('now');
  var s = document.getElementById('season');
  if (s) s.textContent = high
    ? 'Nu hoogseizoen: elke dag open vanaf 10:30'
    : 'Nu laagseizoen: vr, za en zo open vanaf 11:00';

  // Tabs
  var tabs = document.querySelectorAll('[role=tab]');
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, idx) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n); n.focus();
      }
    });
  });

  // Demo form
  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

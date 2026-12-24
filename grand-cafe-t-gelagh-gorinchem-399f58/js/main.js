(function () {
  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('is-solid', window.scrollY > 40 || nav.classList.contains('is-open')); };
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('is-open', open); onScroll();
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); onScroll(); }
  });

  function select(tabs, t, focus) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  }
  document.querySelectorAll('[data-tabs]').forEach(function (set) {
    var tabs = [].slice.call(set.querySelectorAll('[role=tab]'));
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(tabs, t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select(tabs, tabs[(i + 1) % tabs.length], true);
        if (e.key === 'ArrowLeft') select(tabs, tabs[(i - 1 + tabs.length) % tabs.length], true);
      });
    });
  });
  document.querySelectorAll('[data-open]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = document.querySelector('[aria-controls="' + a.getAttribute('data-open') + '"]');
      if (t) select([].slice.call(t.parentNode.querySelectorAll('[role=tab]')), t);
    });
  });

  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.querySelector('.form-msg').hidden = false; });
  });

  var slides = document.querySelectorAll('.slide');
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var i = 0;
    setInterval(function () { slides[i].classList.remove('is-on'); i = (i + 1) % slides.length; slides[i].classList.add('is-on'); }, 6500);
  }
})();

(function () {
  var b = document.querySelector('.burger');
  var n = document.getElementById('menu');
  b.addEventListener('click', function () {
    var open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    b.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    document.body.classList.toggle('nav-open', !open);
  });
  n.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { b.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); }
  });

  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function kies(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  var top = document.querySelector('.top');
  var s = function () { top.classList.toggle('vast', scrollY > 30); };
  addEventListener('scroll', s, { passive: true }); s();
})();

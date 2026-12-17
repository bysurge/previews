(function () {
  var body = document.body, top = document.querySelector('.top'), burger = document.querySelector('.burger');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  burger.addEventListener('click', function () {
    var open = body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { body.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  // Tabs on the menu card
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
    t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // Today in the opening hours (hours as published by the café)
  var hours = { 0: [10.5, 20], 1: [9.5, 24], 2: [9.5, 24], 3: [8, 24], 4: [9.5, 24], 5: [9.5, 25], 6: [9.5, 25] };
  function fmt(h) { h = h % 24; var m = Math.round((h % 1) * 60); return ('0' + Math.floor(h)).slice(-2) + ':' + ('0' + m).slice(-2); }
  var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.uren tr[data-d="' + d + '"]'); if (row) row.classList.add('is-today');
  var el = document.querySelector('[data-today]');
  if (el) {
    var y = (d + 6) % 7, yh = hours[y], h = hours[d], txt, closed = false;
    if (yh[1] > 24 && t < yh[1] - 24) txt = 'Nu open, tot ' + fmt(yh[1]);
    else if (t >= h[0] && t < h[1]) txt = 'Nu open, vandaag tot ' + fmt(h[1]);
    else if (t < h[0]) { txt = 'Vandaag open vanaf ' + fmt(h[0]); closed = true; }
    else { var n = hours[(d + 1) % 7]; txt = 'Morgen open vanaf ' + fmt(n[0]); closed = true; }
    el.textContent = txt; el.classList.toggle('closed', closed); el.hidden = false;
  }

  // Demo form: never sends anything
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = f.querySelector('.form-msg'); m.hidden = false;
    });
  });
})();

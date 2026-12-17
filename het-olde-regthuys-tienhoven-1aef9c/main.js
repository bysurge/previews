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

  // Today in the opening hours (as published: closed on Monday and Thursday)
  var hours = { 0: [12, 22], 1: null, 2: [12, 22], 3: [12, 22], 4: null, 5: [12, 22], 6: [12, 22] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  function fmt(h) { return ('0' + h).slice(-2) + ':00'; }
  var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.uren tr[data-d="' + d + '"]'); if (row) row.classList.add('is-today');
  var el = document.querySelector('[data-today]');
  if (el) {
    var h = hours[d], txt, closed = true;
    if (h && t >= h[0] && t < h[1]) { txt = 'Nu open, vandaag tot ' + fmt(h[1]); closed = false; }
    else if (h && t < h[0]) txt = 'Vandaag open vanaf ' + fmt(h[0]);
    else { var k = 1; while (!hours[(d + k) % 7]) k++; var n = (d + k) % 7; txt = (h ? 'Nu dicht' : 'Vandaag dicht') + ', ' + (k === 1 ? 'morgen' : names[n]) + ' vanaf ' + fmt(hours[n][0]); }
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

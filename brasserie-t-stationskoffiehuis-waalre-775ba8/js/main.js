(function () {
  // mobile menu
  var btn = document.querySelector('.menu-toggle');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  }
  btn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });
  document.querySelectorAll('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () { var t = document.getElementById('t-' + a.getAttribute('data-tab')); if (t) select(t); });
  });

  // today's hours on the plate
  var hours = { 0: ['10.30', '21.00'], 1: null, 2: ['12.00', '0.00'], 3: ['12.00', '0.00'], 4: ['12.00', '0.00'], 5: ['12.00', '0.00'], 6: ['15.00', '0.00'] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var d = new Date().getDay();
  var el = document.getElementById('today'), sub = document.getElementById('today-sub');
  if (hours[d]) {
    el.textContent = hours[d][0] + ' - ' + hours[d][1] + ' uur';
    sub.textContent = 'Open op ' + names[d];
  } else {
    el.textContent = 'Vandaag gesloten';
    sub.textContent = 'Dinsdag vanaf 12.00 uur weer open';
  }
  var row = document.querySelector('.uren tr[data-d="' + d + '"]');
  if (row) row.classList.add('vandaag');
})();

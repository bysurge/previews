(function () {
  // mobile menu
  var toggle = document.querySelector('.menu-toggle');
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // tabs (menukaart + beierkaart)
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('[role=tab]'));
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
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!n) return;
        var next = tabs[(i + n + tabs.length) % tabs.length];
        select(next); next.focus();
      });
    });
  });

  // highlight today in the opening-hours table
  var d = new Date().getDay();
  var rij = document.querySelector('tr[data-dag="' + d + '"]');
  if (rij) rij.classList.add('nu');

  // form selects
  var p = document.getElementById('personen'), t = document.getElementById('tijd');
  p.add(new Option('--', ''));
  for (var i = 2; i <= 20; i++) p.add(new Option(String(i), String(i)));
  t.add(new Option('--', ''));
  for (var m = 11 * 60 + 30; m <= 20 * 60; m += 15) {
    var s = Math.floor(m / 60) + '.' + ('0' + (m % 60)).slice(-2);
    t.add(new Option(s, s));
  }
  document.getElementById('res-form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-melding').hidden = false;
  });
})();

(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    burger.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    nav.classList.toggle('open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });

  // Quiz dates: hide dates that have passed
  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var left = 0;
  [].forEach.call(document.querySelectorAll('#quizdates li'), function (li) {
    var p = li.getAttribute('data-date').split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (d < today) li.hidden = true; else left++;
  });
  if (!left) {
    document.getElementById('quizdates').hidden = true;
    document.getElementById('quizlater').hidden = false;
  }

  // Open today (opening time only; no closing time is published)
  var open = { 4: '14.00', 5: '13.00', 6: '11.00', 0: '12.00' };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var wd = now.getDay();
  var row = document.querySelector('#hours tr[data-d="' + wd + '"]');
  if (row) row.classList.add('now');
  var el = document.getElementById('today');
  if (open[wd]) {
    el.innerHTML = '<span class="dot"></span>Vandaag open vanaf ' + open[wd] + ' uur, keuken ook open';
  } else {
    var n = 1; while (!open[(wd + n) % 7]) n++;
    var nd = (wd + n) % 7;
    el.innerHTML = '<span class="dot off"></span>Vandaag gesloten. Weer open op ' + names[nd] + ' vanaf ' + open[nd] + ' uur';
  }
})();

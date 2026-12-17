(function () {
  // mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // drink tabs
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
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return;
      var next = tabs[(n + tabs.length) % tabs.length];
      select(next); next.focus(); e.preventDefault();
    });
  });

  // opening hours: highlight today + status line (times as on their site)
  var hours = { 0: [12, 24], 1: [16, 23.5], 2: [16, 25], 3: [16, 25], 4: [16, 25], 5: [16, 27], 6: [12, 27] };
  var label = function (h) { h = h % 24; var m = Math.round((h % 1) * 60); return String(Math.floor(h)).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
  var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.hours tr[data-day="' + d + '"]');
  if (row) row.classList.add('today');
  var y = (d + 6) % 7, status;
  if (t < hours[y][1] - 24) status = 'Nu open tot ' + label(hours[y][1]);
  else if (t >= hours[d][0] && t < hours[d][1]) status = 'Nu open tot ' + label(hours[d][1]);
  else if (t >= hours[d][1]) status = 'Morgen weer open vanaf ' + label(hours[(d + 1) % 7][0]);
  else status = 'Vandaag open vanaf ' + label(hours[d][0]);
  document.getElementById('today').textContent = status;
})();

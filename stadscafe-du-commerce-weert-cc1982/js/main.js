(function () {
  // Mobile menu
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

  // Menu tabs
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

  // Open now (opening hours, in minutes; closing after midnight counts into next day)
  var hours = { 0: [660, 1380], 1: [600, 1380], 2: [600, 1380], 3: [600, 1500], 4: [600, 1500], 5: [600, 1560], 6: [600, 1560] };
  var fmt = function (m) { m = m % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); };
  var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  var row = document.querySelector('#hours tr[data-d="' + d + '"]');
  if (row) row.classList.add('now');
  var y = (d + 6) % 7, el = document.getElementById('today'), txt;
  if (m < hours[y][1] - 1440) txt = '<span class="dot"></span><strong>Nu open</strong>, tot ' + fmt(hours[y][1]) + ' uur';
  else if (m >= hours[d][0] && m < hours[d][1]) txt = '<span class="dot"></span><strong>Nu open</strong>, tot ' + fmt(hours[d][1]) + ' uur. Keuken tot 21.00 uur.';
  else if (m < hours[d][0]) txt = '<span class="dot off"></span>Vandaag open vanaf ' + fmt(hours[d][0]) + ' uur';
  else txt = '<span class="dot off"></span>Nu gesloten, morgen open vanaf ' + fmt(hours[(d + 1) % 7][0]) + ' uur';
  if (el) el.innerHTML = txt;
})();

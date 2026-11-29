(function () {
  // mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  }
  toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // tabs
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
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); select(n);
    });
  });
  document.querySelectorAll('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () { select(document.getElementById(a.getAttribute('data-tab'))); });
  });

  // jumbo rules
  document.querySelectorAll('.linkish').forEach(function (b) {
    b.addEventListener('click', function () {
      var el = document.getElementById(b.getAttribute('aria-controls'));
      el.hidden = !el.hidden;
      b.setAttribute('aria-expanded', el.hidden ? 'false' : 'true');
    });
  });

  // demo form
  document.querySelectorAll('.demo-form').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.querySelector('.form-msg').hidden = false; });
  });

  // today
  var now = new Date();
  var d = now.getDay();
  var row = document.querySelector('.hours tr[data-d="' + d + '"]');
  if (row) row.classList.add('is-today');
  var el = document.getElementById('today');
  var mins = now.getHours() * 60 + now.getMinutes();
  var m = now.getMonth(), date = now.getDate();
  var txt, closed = false;
  if (m === 0 && date === 1) { txt = 'Nieuwjaarsdag gesloten'; closed = true; }
  else if (m === 11 && date === 24) { txt = 'Kerstavond open van 11.00 tot 16.00 uur'; }
  else if (d === 1) { txt = 'Maandag gesloten, dinsdag vanaf 11.00 uur weer open'; closed = true; }
  else if (mins < 660) { txt = 'Vandaag open van 11.00 tot 22.00 uur'; }
  else if (mins < 1320) { txt = 'Nu open tot 22.00 uur, keuken tot 20.30 uur'; }
  else { txt = d === 0 ? 'Nu gesloten, dinsdag vanaf 11.00 uur weer open' : 'Nu gesloten, morgen vanaf 11.00 uur open'; closed = true; }
  el.textContent = txt;
  el.classList.toggle('closed', closed);
})();

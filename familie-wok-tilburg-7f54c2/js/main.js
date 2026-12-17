(function () {
  // mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Menu openen');
    }
  });

  // price tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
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
      select(n); n.focus();
    });
  });

  // today in opening hours + status line
  var now = new Date();
  var day = now.getDay();
  var row = document.querySelector('#hours tr[data-d="' + day + '"]');
  if (row) row.classList.add('is-today');
  var status = document.getElementById('status');
  var mins = now.getHours() * 60 + now.getMinutes();
  if (day === 1) {
    status.textContent = 'Vandaag (maandag) gesloten, behalve op feestdagen. Dinsdag weer open vanaf 16:30';
  } else if (mins < 16 * 60 + 30) {
    status.textContent = 'Vandaag open van 16:30 tot 22:00';
  } else if (mins < 22 * 60) {
    status.textContent = 'Nu open, tot 22:00';
    status.classList.add('is-open');
  } else {
    status.textContent = day === 0 ? 'Morgen gesloten (maandag), dinsdag weer open vanaf 16:30' : 'Morgen weer open vanaf 16:30';
  }
})();

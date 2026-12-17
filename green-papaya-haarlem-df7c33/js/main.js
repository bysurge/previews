(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    nav.classList.toggle('open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  // English descriptions
  var lang = document.querySelector('.lang-toggle');
  var kaart = document.getElementById('menukaart');
  lang.addEventListener('click', function () {
    var on = lang.getAttribute('aria-pressed') !== 'true';
    lang.setAttribute('aria-pressed', String(on));
    kaart.classList.toggle('show-en', on);
  });

  // Open now? Tue-Sun 17:00-22:00, Monday closed
  var now = new Date();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('today');
  var status = document.getElementById('open-status');
  var dot = document.querySelector('.hours-line .dot');
  if (day !== 1 && mins >= 1020 && mins < 1320) {
    status.textContent = 'Nu open, vandaag tot 22:00';
    dot.classList.add('open');
  } else if (day !== 1 && mins < 1020) {
    status.textContent = 'Vandaag open van 17:00 tot 22:00';
  } else {
    status.textContent = 'Dinsdag t/m zondag van 17:00 tot 22:00';
  }

  // Demo form: nothing is sent
  var form = document.querySelector('.res-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.form-msg').hidden = false;
  });
})();

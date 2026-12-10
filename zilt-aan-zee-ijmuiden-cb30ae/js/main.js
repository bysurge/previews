(function () {
  // Menu op telefoon/tablet
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  }
  toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Tabs menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  document.querySelectorAll('[data-open-tab]').forEach(function (a) {
    a.addEventListener('click', function () { select(document.getElementById(a.getAttribute('data-open-tab'))); });
  });

  // Vandaag open? (do t/m zo 10-17, ma-wo dicht behalve bij mooi weer)
  var now = new Date();
  var d = now.getDay();
  var h = now.getHours() + now.getMinutes() / 60;
  var status = document.getElementById('status');
  var row = document.querySelector('.uren tr[data-d="' + d + '"]');
  if (row) row.classList.add('vandaag');
  if (d >= 1 && d <= 3) {
    status.textContent = 'Vandaag gesloten, bij mooi wandelweer soms open';
  } else if (h >= 10 && h < 17) {
    status.textContent = 'Nu open, tot 17.00 uur';
    status.classList.add('is-open');
  } else if (h < 10) {
    status.textContent = 'Vandaag open van 10.00 tot 17.00 uur';
  } else {
    status.textContent = 'Vandaag open tot 17.00 uur, nu gesloten';
  }

  // Seizoensberichten verbergen na hun datum
  document.querySelectorAll('[data-until]').forEach(function (el) {
    if (now >= new Date(el.getAttribute('data-until') + 'T00:00:00')) el.remove();
  });

  // Formulier verstuurt niets
  var form = document.getElementById('contactform');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.form-msg').hidden = false;
  });
})();

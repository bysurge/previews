(function () {
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  btn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });

  // menu tabs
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

  // opening hours: highlight today and show a status line (hours from their own site)
  var hours = { 0: [12, 21], 1: null, 2: null, 3: [12, 21], 4: [12, 21], 5: [12, 22], 6: [12, 22] };
  var now = new Date(), day = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('now');
  var el = document.getElementById('today');
  var t = hours[day];
  if (!t) { el.textContent = 'Vandaag gesloten. Woensdag weer open vanaf 12:00'; el.classList.add('closed'); }
  else if (h < t[0]) { el.textContent = 'Vandaag open van ' + t[0] + ':00 tot ' + t[1] + ':00'; }
  else if (h < t[1]) { el.textContent = 'Nu open, tot ' + t[1] + ':00'; }
  else { el.textContent = 'Nu gesloten. Wo t/m zo open vanaf 12:00'; el.classList.add('closed'); }

  // preview form: never sends
  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

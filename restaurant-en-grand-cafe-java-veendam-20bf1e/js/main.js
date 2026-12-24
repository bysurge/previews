(function () {
  var top = document.querySelector('.top');
  var toggle = document.querySelector('.nav-toggle');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); });
  });

  // menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!n) return;
      var next = tabs[(i + n + tabs.length) % tabs.length]; select(next); next.focus();
    });
  });

  // opening status (0 = zondag)
  var hours = { 0: [16, 23], 3: [16, 23], 4: [16, 23], 5: [16, 26], 6: [16, 26] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var status = document.getElementById('status');
  var prev = (d + 6) % 7;
  var txt;
  if (hours[prev] && hours[prev][1] > 24 && h < hours[prev][1] - 24) txt = 'Nu open, tot 02.00 uur';
  else if (hours[d] && h >= hours[d][0] && h < hours[d][1]) txt = 'Nu open, tot ' + (hours[d][1] > 24 ? '02.00' : hours[d][1] + '.00') + ' uur';
  else if (hours[d] && h < hours[d][0]) txt = 'Vandaag open vanaf 16.00 uur';
  else { var n = 1; while (!hours[(d + n) % 7]) n++; txt = 'Weer open ' + (n === 1 ? 'morgen' : names[(d + n) % 7]) + ' vanaf 16.00 uur'; }
  status.textContent = txt;
  var rows = document.querySelectorAll('.hours tr');
  var row = rows[(d + 6) % 7]; if (row) row.classList.add('now');

  var f = document.getElementById('form');
  f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('form-msg').hidden = false; });
})();

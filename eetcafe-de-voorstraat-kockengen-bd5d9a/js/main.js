(function () {
  // mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) { p.hidden = !on; p.classList.toggle('show', on); }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // today's hours
  var hours = { 0: [12, 20], 1: null, 2: null, 3: [10, 22], 4: [10, 22], 5: [10, 24], 6: [11, 24] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.hours tr[data-day="' + d + '"]');
  if (row) row.classList.add('is-today');
  var el = document.querySelector('[data-today]');
  if (el) {
    var t = hours[d];
    if (t && h >= t[0] && h < t[1]) {
      el.textContent = 'Nu open, vandaag tot ' + (t[1] === 24 ? '24:00' : t[1] + ':00');
      el.classList.add('is-open');
    } else if (t && h < t[0]) {
      el.textContent = 'Vandaag open vanaf ' + t[0] + ':00';
    } else {
      for (var i = 1; i <= 7; i++) {
        var n = (d + i) % 7;
        if (hours[n]) { el.textContent = 'Nu gesloten, ' + (i === 1 ? 'morgen' : names[n]) + ' weer open vanaf ' + hours[n][0] + ':00'; break; }
      }
    }
  }
})();

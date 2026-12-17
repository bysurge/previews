(function () {
  // Menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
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
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  // Hero photos: slow crossfade
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var imgs = document.querySelectorAll('.hero-photos img');
  if (!reduce && imgs.length > 1) {
    var k = 0;
    setInterval(function () {
      imgs[k].classList.remove('is-on');
      k = (k + 1) % imgs.length;
      imgs[k].classList.add('is-on');
    }, 5500);
  }

  // Open now / today
  var hours = { 0: [600, 1020], 1: [660, 1020], 2: [570, 1020], 3: [570, 1020], 4: [570, 1020], 5: [570, 1020], 6: [570, 1020] };
  var now = new Date();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('today');
  var st = document.querySelector('[data-status]');
  if (st) {
    var h = hours[day];
    var fmt = function (m) { return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); };
    if (mins >= h[0] && mins < h[1]) {
      st.textContent = 'Nu open tot 17:00, Nieuwstraat 46, Breda';
      st.classList.add('open');
    } else if (mins < h[0]) {
      st.textContent = 'Vandaag open vanaf ' + fmt(h[0]) + ', Nieuwstraat 46, Breda';
    } else {
      var nd = hours[(day + 1) % 7];
      st.textContent = 'Morgen open vanaf ' + fmt(nd[0]) + ', Nieuwstraat 46, Breda';
    }
  }
})();

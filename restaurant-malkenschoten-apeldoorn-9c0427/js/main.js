(function () {
  var top = document.querySelector('.top');
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var callbar = document.querySelector('.callbar');

  function onScroll() {
    var y = window.scrollY;
    top.classList.toggle('solid', y > 40);
    if (callbar) callbar.classList.toggle('show', y > window.innerHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    top.classList.toggle('menu-open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      burger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      top.classList.remove('menu-open');
    }
  });

  // Tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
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
  // Links to the 3-course menu open that tab
  document.querySelectorAll('a[href="#drie-gangen"]').forEach(function (a) {
    a.addEventListener('click', function () { select(document.getElementById('t-3g')); });
  });

  // Open today
  var hours = { 0: [12, 20], 3: [16, 20], 4: [16, 20], 5: [16, 20], 6: [12, 20] };
  var now = new Date();
  var d = now.getDay();
  var row = document.querySelector('.hours-table tr[data-day="' + d + '"]');
  if (row) row.classList.add('is-today');
  var el = document.getElementById('today');
  var h = hours[d];
  var t = now.getHours() + now.getMinutes() / 60;
  if (h && t >= h[0] && t < h[1]) {
    el.textContent = 'Nu open, binnenkomen kan tot 20:00';
    el.classList.add('open');
  } else if (h && t < h[0]) {
    el.textContent = 'Vandaag open vanaf ' + h[0] + ':00 tot 20:00';
  } else {
    el.textContent = 'Wo t/m vr 16:00 tot 20:00, za en zo 12:00 tot 20:00';
  }

  // Form (preview only)
  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

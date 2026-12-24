(function () {
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('open', open);
    top.classList.add('solid');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Menu openen'); }
  });

  // Menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t, false); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0];
      if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  // Open now (regular hours; minutes since midnight, close may pass midnight)
  var hours = { 0: [600, 1500], 1: null, 2: [660, 1500], 3: [660, 1500], 4: [660, 1500], 5: [660, 1620], 6: [660, 1620] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  function fmt(m) { m = m % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  var el = document.getElementById('open-now'), text = '', closed = false;
  var yd = (d + 6) % 7, yh = hours[yd];
  if (yh && yh[1] > 1440 && m < yh[1] - 1440) text = 'Nu open tot ' + fmt(yh[1]);
  else if (hours[d] && m >= hours[d][0] && m < hours[d][1]) text = 'Nu open tot ' + fmt(hours[d][1]);
  else if (hours[d] && m < hours[d][0]) { text = 'Vandaag open vanaf ' + fmt(hours[d][0]); closed = true; }
  else {
    for (var i = 1; i <= 7; i++) { var nd = (d + i) % 7; if (hours[nd]) { text = (i === 1 ? 'Morgen' : 'Op ' + names[nd]) + ' weer open vanaf ' + fmt(hours[nd][0]); break; } }
    closed = true;
  }
  el.textContent = text;
  el.classList.toggle('closed', closed);
  var row = document.querySelector('.hours tr[data-day="' + d + '"]');
  if (row) row.classList.add('today');
})();

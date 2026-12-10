(function () {
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var toggle = document.querySelector('.top-toggle');
  var mm = document.getElementById('mobiel-menu');
  function closeMenu() { mm.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu'; }
  toggle.addEventListener('click', function () {
    var open = mm.hidden;
    mm.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Sluiten' : 'Menu';
    if (open) top.classList.add('scrolled'); else onScroll();
  });
  mm.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(name, focus) {
    tabs.forEach(function (t) {
      var on = t.id === 'tab-' + name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t.id.slice(4)); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n.id.slice(4), true);
    });
  });
  document.querySelectorAll('a[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () { select(a.getAttribute('data-tab')); });
  });
  var h = location.hash.slice(1);
  if (['lunch', 'diner', 'borrel', 'desserts'].indexOf(h) > -1) select(h);

  // open now (hours run past midnight)
  var hours = { 0: [10.5, 25], 1: [10.5, 25], 2: [10.5, 25], 3: [10.5, 25], 4: [10.5, 25], 5: [10.5, 26], 6: [9.5, 26] };
  function fmt(x) { x = x % 24; var hh = Math.floor(x), mm = Math.round((x - hh) * 60); return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm; }
  var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  var prev = (d + 6) % 7, msg, open = false;
  if (t < hours[prev][1] - 24) { open = true; msg = 'Nu open, tot ' + fmt(hours[prev][1]); }
  else if (t >= hours[d][0]) { open = true; msg = 'Nu open, vandaag tot ' + fmt(hours[d][1]); }
  else { msg = 'Vandaag open vanaf ' + fmt(hours[d][0]); }
  var st = document.getElementById('status');
  if (st) { st.innerHTML = '<span class="dot" aria-hidden="true"></span>' + msg; st.classList.toggle('closed', !open); }
  var today = (t < hours[prev][1] - 24) ? prev : d;
  document.querySelectorAll('.hours [data-days]').forEach(function (row) {
    if (row.getAttribute('data-days').split(',').indexOf(String(today)) > -1) row.classList.add('today');
  });
})();

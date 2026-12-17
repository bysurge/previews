(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // burger
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('open', open);
    top.classList.toggle('solid', open || window.scrollY > 40);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
    });
  });

  // slideshow
  var slides = document.querySelectorAll('.slides img'), si = 0;
  if (!reduce && slides.length > 1) {
    setInterval(function () {
      slides[si].classList.remove('on'); si = (si + 1) % slides.length; slides[si].classList.add('on');
    }, 6000);
  }

  // tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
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
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
  document.querySelectorAll('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = document.getElementById('t-' + a.getAttribute('data-tab'));
      if (t) select(t);
    });
  });

  // open now + dayparts
  var hours = { 0: [11, 17], 1: null, 2: [11, 20], 3: [11, 20], 4: [11, 20], 5: [9, 21], 6: [9, 21] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  function fmt(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return (hh < 10 ? '0' : '') + hh + '.' + (mm < 10 ? '0' : '') + mm; }
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var today = hours[d], open = today && h >= today[0] && h < today[1];
  var status = document.getElementById('status');
  if (open) {
    status.textContent = 'Nu open, vandaag tot ' + fmt(today[1]) + ' uur.';
    var parts = {
      ontbijt: (d >= 2 && d <= 6 && h < 12) || (d === 0 && h < 13),
      lunch: h < 16,
      hightea: d !== 6 && h >= 11.5 && h < 16,
      borrel: h >= 14.5,
      diner: h >= 17
    };
    Object.keys(parts).forEach(function (k) {
      if (parts[k]) document.querySelector('[data-part=' + k + ']').classList.add('now');
    });
  } else if (today && h < today[0]) {
    status.textContent = 'Vandaag open vanaf ' + fmt(today[0]) + ' uur.';
  } else {
    for (var i = 1; i < 8; i++) {
      var nd = (d + i) % 7;
      if (hours[nd]) {
        status.textContent = 'Nu gesloten. ' + (i === 1 ? 'Morgen' : names[nd].charAt(0).toUpperCase() + names[nd].slice(1)) + ' weer open vanaf ' + fmt(hours[nd][0]) + ' uur.';
        break;
      }
    }
  }
  var row = document.querySelector('#hours tr[data-d="' + d + '"]');
  if (row) row.classList.add('today');

  // reserveren (voorbeeld)
  var rb = document.getElementById('resbtn'), rm = document.getElementById('resmsg');
  rb.addEventListener('click', function () { rm.hidden = false; });
})();

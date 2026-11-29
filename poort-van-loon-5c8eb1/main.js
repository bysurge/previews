(function () {
  // mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }

  // tabs
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on);
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { var nt = tabs[(i + n + tabs.length) % tabs.length]; select(nt); nt.focus(); }
      });
    });
  });

  // date-bound content (kerstmenu)
  var now = new Date();
  document.querySelectorAll('[data-until]').forEach(function (el) {
    if (now > new Date(el.getAttribute('data-until') + 'T23:59:59')) el.remove();
  });

  // open today
  var d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  var row = document.querySelector('#hours tr[data-d="' + d + '"]');
  if (row) row.classList.add('now');
  var today = document.getElementById('today');
  if (today) {
    var openDay = d >= 3 || d === 0;
    if (openDay && mins >= 720 && mins < 1260) today.textContent = 'Nu open, vandaag tot 21:00';
    else if (openDay && mins < 720) today.textContent = 'Vandaag open van 12:00 tot 21:00';
    else {
      today.classList.add('closed');
      var next = (d === 0 || d === 1) ? 'woensdag' : 'morgen';
      today.textContent = 'Nu gesloten, ' + next + ' weer open vanaf 12:00';
    }
  }
})();

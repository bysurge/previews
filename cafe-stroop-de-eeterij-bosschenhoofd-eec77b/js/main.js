// Menu op telefoon
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
})();

// Tabs van de kaart
(function () {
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
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
    });
  });
})();

// Nu open? (woe t/m zo 11.30 tot ong. 0.30, gesloten 30-31 dec en 1 jan)
(function () {
  var el = document.querySelector('[data-status]');
  if (!el) return;
  var now = new Date();
  var m = now.getHours() * 60 + now.getMinutes();
  function openDay(d) {
    var md = (d.getMonth() + 1) * 100 + d.getDate();
    if (md === 1230 || md === 1231 || md === 101) return false;
    return d.getDay() >= 3 || d.getDay() === 0; // wo t/m zo
  }
  var yesterday = new Date(now.getTime() - 864e5);
  var open = (openDay(now) && m >= 690) || (m < 30 && openDay(yesterday));
  if (open) {
    el.classList.add('is-open');
    el.textContent = m >= 690 && m < 1260 ? 'Nu open, de keuken is open tot 21.00 uur' : 'Nu open, de keuken is gesloten';
  } else {
    el.textContent = openDay(now) && m < 690 ? 'Vandaag open vanaf 11.30 uur' : 'Woensdag t/m zondag open vanaf 11.30 uur';
  }
})();

// Agenda: alleen wat nog komt
(function () {
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var items = [].slice.call(document.querySelectorAll('.events li[data-date]'));
  var left = 0;
  items.forEach(function (li) {
    var d = new Date(li.getAttribute('data-date') + 'T00:00:00');
    if (d < today) li.hidden = true; else left++;
  });
  if (!left) { var e = document.querySelector('.board-empty'); if (e) e.hidden = false; }
})();

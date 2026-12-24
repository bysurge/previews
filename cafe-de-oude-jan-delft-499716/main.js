(function () {
  var nav = document.getElementById('nav');
  var burger = document.querySelector('.burger');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > 40 || document.body.classList.contains('nav-open')); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    document.body.classList.toggle('nav-open', open);
    onScroll();
  });
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () {
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open'); onScroll();
    });
  });

  // Hero slideshow
  var slides = document.querySelectorAll('.hero-slides img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 6000);
  }

  // Menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var next = tabs[(n + d + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });

  // Today's hours
  var hours = { 0: '11.00 – laat', 1: '11.00 – 01.00', 2: '11.00 – laat', 3: '11.00 – laat', 4: '11.00 – laat', 5: '11.00 – laat', 6: '11.00 – laat' };
  var day = new Date().getDay();
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('is-today');
  var today = document.getElementById('today');
  if (today) today.innerHTML = 'Vandaag open <b>' + hours[day] + '</b>, keuken tot 21.30';

  // Demo forms
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form-msg');
      msg.hidden = false;
    });
  });
})();

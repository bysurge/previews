(function () {
  // header turns solid after scrolling
  var top = document.getElementById('topbar');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // hero slideshow
  var slides = document.querySelectorAll('.hero-slides img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('on');
    }, 6000);
  }

  // menu tabs
  var tabs = document.querySelectorAll('[role=tab]');
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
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

  // opening hours today
  var hours = { 0: [16, 21], 1: null, 2: [16, 21], 3: [16, 22], 4: [16, 22], 5: [16, 22], 6: [16, 22] };
  var now = new Date();
  var d = now.getDay();
  var h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#hours [data-d="' + d + '"]');
  if (row) row.classList.add('now');
  var t = hours[d];
  var txt = document.getElementById('today-text');
  var wrap = document.getElementById('today');
  if (!t) {
    txt.textContent = 'Vandaag (maandag) gesloten. Morgen vanaf 16:00 weer open.';
  } else if (h < t[0]) {
    txt.textContent = 'Vandaag open van ' + t[0] + ':00 tot ' + t[1] + ':00';
  } else if (h < t[1]) {
    txt.textContent = 'Nu open, tot ' + t[1] + ':00';
    wrap.classList.add('open');
  } else {
    var nd = (d + 1) % 7;
    txt.textContent = 'Nu gesloten. ' + (hours[nd] ? 'Morgen open vanaf 16:00' : 'Dinsdag vanaf 16:00 weer open');
  }

  // demo form
  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

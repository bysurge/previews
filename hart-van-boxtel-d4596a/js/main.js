(function () {
  var top = document.getElementById('top');
  var onScroll = function () { top.classList.toggle('solid', window.scrollY > 40 || nav.classList.contains('open')); };

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    onScroll();
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); onScroll(); }
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero slideshow (calm crossfade)
  var slides = document.querySelectorAll('.hero-slides img');
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('on');
    }, 6000);
  }

  // Tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { var nt = tabs[(n + d + tabs.length) % tabs.length]; select(nt); nt.focus(); }
    });
  });

  // Today's hours
  var hours = { 0: [11, 'sluit'], 1: null, 2: [10, 'sluit'], 3: [10, 'sluit'], 4: [10, 'sluit'], 5: [10, '03:00'], 6: [11, '03:00'] };
  var now = new Date(), day = now.getDay(), h = hours[day];
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('now');
  var today = document.querySelector('[data-today]');
  if (today) {
    var txt;
    if (!h) { txt = 'Vandaag gesloten, dinsdag vanaf 10:00 weer open'; today.classList.add('closed'); }
    else if (now.getHours() < h[0]) { txt = 'Vandaag open vanaf ' + h[0] + ':00'; today.classList.add('closed'); }
    else { txt = 'Nu open, vandaag tot ' + h[1]; }
    today.innerHTML = '<span class="dot"></span>' + txt;
  }

  // Proeverij link picks the option in the form
  var soort = document.getElementById('soort');
  document.querySelectorAll('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { soort.selectedIndex = 1; });
  });

  // Demo form
  var form = document.getElementById('res-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

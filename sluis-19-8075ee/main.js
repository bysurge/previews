(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nav: solid after scrolling, burger menu
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = document.querySelector('.burger'), links = document.getElementById('navlinks');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); links.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    if (open) nav.classList.add('solid'); else onScroll();
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); nav.classList.remove('menu-open'); onScroll(); }
  });

  // hero slideshow
  var slides = document.querySelectorAll('.hero-slides img'), i = 0;
  if (!reduce && slides.length > 1) setInterval(function () {
    slides[i].classList.remove('on'); i = (i + 1) % slides.length; slides[i].classList.add('on');
  }, 5500);

  // menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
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

  // open today
  var hours = { 0: [12, 17], 1: null, 2: [16, 22], 3: [16, 22], 4: [16, 22], 5: [16, 22], 6: [12, 22] };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, today = document.getElementById('today');
  var row = document.querySelector('#hours tr[data-d="' + d + '"]'); if (row) row.classList.add('now');
  var t = hours[d];
  if (!t) today.textContent = 'Vandaag gesloten, morgen weer open vanaf 16:00';
  else if (h < t[0]) today.textContent = 'Vandaag open van ' + t[0] + ':00 tot ' + t[1] + ':00';
  else if (h < t[1]) { today.textContent = 'Nu open, tot ' + t[1] + ':00'; today.classList.add('is-open'); }
  else today.textContent = 'Nu gesloten, vandaag waren we open tot ' + t[1] + ':00';

  // demo form
  document.getElementById('resform').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('formmsg').textContent = 'Dit is een voorbeeld: er is niets verstuurd. Bel of mail Sluis 19 om echt te reserveren.';
  });
})();

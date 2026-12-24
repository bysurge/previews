(function () {
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    menu.classList.toggle('open', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  function select(t) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { select(b); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
    });
  });

  // vandaag + nu open (wo t/m ma 12-24, di dicht)
  var now = new Date(), day = now.getDay(), h = now.getHours();
  var row = document.querySelector('.uren tr[data-d="' + day + '"]');
  if (row) row.classList.add('today');
  var el = document.getElementById('now');
  if (day !== 2 && h >= 12) { el.textContent = 'Nu open, tot middernacht'; el.classList.add('is-open'); }
  else if (day === 2) { el.textContent = 'Vandaag (dinsdag) gesloten, morgen weer open vanaf 12.00 uur'; }
  else { el.textContent = 'Vandaag open vanaf 12.00 uur'; }
})();

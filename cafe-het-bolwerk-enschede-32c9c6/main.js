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

  // openingstijden: [open, dicht] in uren, dicht > 24 = na middernacht
  var hrs = { 0: [14, 20], 1: null, 2: [15, 22], 3: [14, 23], 4: [14, 25], 5: [14, 25], 6: [14, 25] };
  var label = { 20: '20.00', 22: '22.00', 23: '23.00', 25: '01.00' };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.uren tr[data-d="' + d + '"]');
  if (row) row.classList.add('today');
  var el = document.getElementById('now'), t = hrs[d], y = hrs[(d + 6) % 7];
  if (y && y[1] > 24 && h < y[1] - 24) { el.textContent = 'Nu open, tot 01.00 uur'; el.classList.add('is-open'); }
  else if (t && h >= t[0] && h < t[1]) { el.textContent = 'Nu open, tot ' + label[t[1]] + ' uur'; el.classList.add('is-open'); }
  else if (t && h < t[0]) { el.textContent = 'Vandaag open vanaf ' + t[0] + '.00 uur'; }
  else if (!t) { el.textContent = 'Maandag gesloten, dinsdag weer open vanaf 15.00 uur'; }
  else { el.textContent = 'Nu gesloten. Dinsdag tot en met zondag open vanaf de middag'; }
})();

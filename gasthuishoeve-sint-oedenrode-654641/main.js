(function () {
  // Kopbalk: donker zodra je scrolt
  var kop = document.getElementById('kop');
  function zet() { if (kop && !kop.classList.contains('altijd')) kop.classList.toggle('vast', window.scrollY > 40); }
  window.addEventListener('scroll', zet, { passive: true });
  zet();

  // Mobiel menu
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
      if (open && kop) kop.classList.add('vast');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Menu openen');
      }
    });
  }

  // Tabs menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role=tab]'));
  function kies(t) {
    tabs.forEach(function (b) {
      var aan = b === t;
      b.setAttribute('aria-selected', aan ? 'true' : 'false');
      b.tabIndex = aan ? 0 : -1;
      var p = document.getElementById(b.getAttribute('aria-controls'));
      if (p) p.hidden = !aan;
    });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { kies(b); });
    b.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); kies(n); n.focus(); }
    });
  });

  // Voorbeeldformulier: verstuurt niets
  var f = document.getElementById('demoform');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('bericht').hidden = false;
  });
})();

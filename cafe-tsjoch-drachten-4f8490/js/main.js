(function () {
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('vast', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // menu op de telefoon
  var knop = document.querySelector('.menu-knop'), menu = document.getElementById('menu');
  knop.addEventListener('click', function () {
    var open = knop.getAttribute('aria-expanded') === 'true';
    knop.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('open', !open);
    top.classList.add('vast');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { knop.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); }
  });

  // hero: terras overdag en de gevel bij avond
  var slides = document.querySelectorAll('.hero-foto .slide');
  var stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !stil) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-aan');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-aan');
    }, 6000);
  }

  // openingstijden van vandaag
  var tijden = { 0: ['16.00', '23.00'], 1: ['16.00', '23.00'], 2: ['16.00', '23.00'], 3: ['16.00', '23.00'], 4: ['16.00', '00.00'], 5: ['16.00', '02.00'], 6: ['16.00', '02.00'] };
  var dag = new Date().getDay();
  var rij = document.querySelector('.tijden tr[data-dag="' + dag + '"]');
  if (rij) rij.classList.add('vandaag-rij');
  var t = tijden[dag];
  var namen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  document.getElementById('vandaag-tekst').textContent = 'Vandaag (' + namen[dag] + ') open van ' + t[0] + ' tot ' + t[1] + ' uur';

  // bierkaart tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function kies(tab) {
    tabs.forEach(function (b) {
      var aan = b === tab;
      b.setAttribute('aria-selected', String(aan));
      b.tabIndex = aan ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !aan;
    });
  }
  tabs.forEach(function (b, n) {
    b.addEventListener('click', function () { kies(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var v = tabs[(n + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        kies(v); v.focus();
      }
    });
  });

  // formulier: voorbeeld, er wordt niets verstuurd
  document.getElementById('formulier').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('melding').hidden = false;
  });
})();

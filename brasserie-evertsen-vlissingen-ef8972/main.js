(function () {
  var knop = document.querySelector('.menuknop');
  var nav = document.getElementById('hoofdnav');
  knop.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    knop.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); }
  });

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function kies(tab) {
    tabs.forEach(function (t) {
      var sel = t === tab;
      t.setAttribute('aria-selected', sel);
      t.tabIndex = sel ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !sel;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); kies(n); n.focus(); }
    });
  });

  var fotos = document.querySelectorAll('.hero-foto img');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && fotos.length > 1) {
    var nu = 0;
    setInterval(function () {
      fotos[nu].classList.remove('actief');
      nu = (nu + 1) % fotos.length;
      fotos[nu].classList.add('actief');
    }, 5500);
  }

  // Openingstijden van vandaag
  var dag = new Date().getDay();
  var tijden = { 0: ['21.00', '20.00'], 5: ['22.00', '21.00'], 6: ['22.00', '21.00'] };
  var t = tijden[dag] || ['21.00', '20.00'];
  document.getElementById('vandaag').textContent = 'Vandaag open van 10.00 tot ' + t[0] + ', keuken van 12.00 tot ' + t[1];
  document.querySelectorAll('.tijden tr[data-dagen]').forEach(function (rij) {
    if (rij.getAttribute('data-dagen').split(',').indexOf(String(dag)) > -1) rij.classList.add('vandaag-rij');
  });

  document.querySelectorAll('form[data-voorbeeld]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.querySelector('.melding').textContent = 'Dit is een voorbeeld: er is niets verstuurd.';
    });
  });
})();

(function () {
  // Mobiel menu
  var knop = document.querySelector('.menu-knop');
  var nav = document.getElementById('nav');
  function sluit() { nav.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); }
  knop.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', sluit); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sluit(); });

  // Tabs menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function kies(tab, focus) {
    tabs.forEach(function (t) {
      var actief = t === tab;
      t.setAttribute('aria-selected', actief ? 'true' : 'false');
      t.tabIndex = actief ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !actief;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // Formulieren versturen niets
  document.querySelectorAll('form.formulier').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = f.querySelector('.melding');
      m.hidden = false;
    });
  });
})();

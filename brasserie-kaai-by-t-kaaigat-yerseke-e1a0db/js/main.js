(function () {
  var top = document.querySelector('.top');
  function vast() { top.classList.toggle('vast', window.scrollY > 60); }
  vast();
  window.addEventListener('scroll', vast, { passive: true });

  // menu op telefoon
  var toggle = document.querySelector('.menu-toggle');
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // tabs van de kaart
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function kies(tab) {
    tabs.forEach(function (t) {
      var aan = t === tab;
      t.setAttribute('aria-selected', aan ? 'true' : 'false');
      t.tabIndex = aan ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !aan;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return;
      var n = tabs[(j + tabs.length) % tabs.length];
      kies(n); n.focus(); e.preventDefault();
    });
  });

  // nieuwsbrief: voorbeeld, verstuurt niets
  var form = document.getElementById('nieuwsbrief');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.nb-melding').hidden = false;
  });
})();

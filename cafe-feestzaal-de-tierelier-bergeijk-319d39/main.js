(function () {
  var body = document.body;
  var burger = document.querySelector('.burger');
  burger.addEventListener('click', function () {
    var open = body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function kies(tab) {
    tabs.forEach(function (t) {
      var actief = t === tab;
      t.setAttribute('aria-selected', actief ? 'true' : 'false');
      t.tabIndex = actief ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !actief;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        kies(n); n.focus();
      }
    });
  });

  var form = document.getElementById('aanvraag');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.formulier-melding').hidden = false;
  });
})();

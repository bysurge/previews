(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // menukaart-tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });

  // fotowissel in de hero
  var photos = document.querySelectorAll('.hero-photos img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (photos.length > 1 && !reduce) {
    var k = 0;
    setInterval(function () {
      photos[k].classList.remove('is-on');
      k = (k + 1) % photos.length;
      photos[k].classList.add('is-on');
    }, 5200);
  }

  // vandaag open? (uit de openingstijden op de site)
  var open = { 3: ['12.00', '18.00'], 5: ['15.00', '20.00'], 6: ['10.00', '20.00'], 0: ['10.00', '20.00'] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var day = new Date().getDay();
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('today');
  var out = document.getElementById('vandaag');
  if (out) {
    out.textContent = open[day]
      ? 'Vandaag (' + names[day] + ') open van ' + open[day][0] + ' tot ' + open[day][1] + ' uur.'
      : 'Vandaag (' + names[day] + ') gesloten. Open op woensdag, vrijdag, zaterdag en zondag.';
  }

  var form = document.getElementById('contact');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

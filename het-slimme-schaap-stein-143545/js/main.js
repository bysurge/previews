(function () {
  var kop = document.getElementById('kop');
  var knop = kop.querySelector('.menuknop');
  function scroll() { kop.classList.toggle('vast', window.scrollY > 40); }
  window.addEventListener('scroll', scroll, { passive: true }); scroll();
  knop.addEventListener('click', function () {
    var open = kop.classList.toggle('open');
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
    knop.textContent = open ? 'Sluit' : 'Menu';
  });
  kop.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { kop.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); knop.textContent = 'Menu'; });
  });

  // Tabs menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function kies(t, focus) {
    tabs.forEach(function (x) {
      var aan = x === t;
      x.setAttribute('aria-selected', aan ? 'true' : 'false');
      x.tabIndex = aan ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !aan;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // Vandaag open?
  var el = document.getElementById('vandaag');
  if (el) {
    var nu = new Date(), dag = nu.getDay(), maand = nu.getMonth(), min = nu.getHours() * 60 + nu.getMinutes();
    var zomer = maand >= 3 && maand <= 8;
    var open = dag === 0 || dag === 3 || dag === 5 || dag === 6 || (zomer && dag === 4);
    var tekst, dicht = false;
    if (open && min < 660) tekst = 'Vandaag open vanaf 11:00, keuken tot 20:00';
    else if (open && min < 1260) tekst = 'Nu open tot 21:00' + (min < 1200 ? ', keuken tot 20:00' : '');
    else {
      dicht = true;
      var namen = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
      for (var i = 1; i <= 7; i++) {
        var d = (dag + i) % 7;
        if (d === 0 || d === 3 || d === 5 || d === 6 || (zomer && d === 4)) { tekst = (open ? 'Nu gesloten' : 'Vandaag gesloten') + ', weer open ' + (i === 1 ? 'morgen' : namen[d]) + ' vanaf 11:00'; break; }
      }
    }
    el.querySelector('span').textContent = tekst;
    el.classList.toggle('dicht', dicht);
  }

  // Formulier: alleen voorbeeld
  var f = document.getElementById('vraag');
  f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('melding').hidden = false; });
})();

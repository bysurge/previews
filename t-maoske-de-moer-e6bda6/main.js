(function () {
  // kopbalk wordt donker na het scrollen
  var kop = document.getElementById('kop');
  function scrol() { kop.classList.toggle('vast', window.scrollY > 40); }
  scrol(); window.addEventListener('scroll', scrol, { passive: true });

  // menu op telefoon
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    burger.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    menu.classList.toggle('open', !open);
    kop.classList.add('vast');
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); });
  });

  // tabbladen
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
    function kies(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { kies(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (n === null) return;
        var d = tabs[(n + tabs.length) % tabs.length]; kies(d); d.focus(); e.preventDefault();
      });
    });
  });

  // vandaag open?
  var uren = { 0: [10, 22], 1: null, 2: [11, 22], 3: [11, 22], 4: null, 5: [11, 22], 6: [10, 22] };
  var namen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var nu = new Date(), d = nu.getDay(), u = uren[d], el = document.getElementById('vandaag');
  var rij = document.querySelector('#uren tr[data-d="' + d + '"]'); if (rij) rij.classList.add('nu');
  if (el) {
    var h = nu.getHours() + nu.getMinutes() / 60, tekst, dicht = false;
    if (u && h >= u[0] && h < u[1]) tekst = 'Nu open, vandaag tot ' + u[1] + ':00';
    else if (u && h < u[0]) tekst = 'Vandaag open vanaf ' + u[0] + ':00';
    else {
      dicht = true;
      for (var i = 1; i < 8; i++) { var k = (d + i) % 7; if (uren[k]) { tekst = 'Nu gesloten, ' + (i === 1 ? 'morgen' : namen[k]) + ' weer open vanaf ' + uren[k][0] + ':00'; break; } }
    }
    el.innerHTML = '<span class="stip' + (dicht ? ' dicht' : '') + '"></span><b>' + tekst + '</b>';
  }

  // voorbeeldformulier
  var f = document.getElementById('resform');
  if (f) f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('melding').hidden = false; });
})();

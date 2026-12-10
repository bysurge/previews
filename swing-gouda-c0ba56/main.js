(function () {
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
        if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
      });
    });
  });

  // voorbeeldformulieren: er wordt niets verstuurd
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = f.querySelector('.form-msg');
      if (m) m.hidden = false;
    });
  });

  // open/dicht (Swing): zo-wo 10-24, do 10-01, vr/za 10-03:30
  var sluit = [24, 24, 24, 24, 25, 27.5, 27.5]; // per weekdag (0 = zondag), uren na middernacht van die dag
  var nu = new Date(), dag = nu.getDay(), uur = nu.getHours() + nu.getMinutes() / 60;
  var gisteren = (dag + 6) % 7;
  var open = false, tot = '';
  function fmt(h) { h = h % 24; var u = Math.floor(h), m = Math.round((h - u) * 60); return (u < 10 ? '0' : '') + u + ':' + (m < 10 ? '0' : '') + m; }
  if (uur < sluit[gisteren] - 24) { open = true; tot = fmt(sluit[gisteren]); }
  else if (uur >= 10 && uur < sluit[dag]) { open = true; tot = fmt(sluit[dag]); }
  var el = document.getElementById('open-nu');
  if (el) {
    if (open) el.textContent = 'Nu open tot ' + tot + ' · Markt 24, Gouda';
    else { el.textContent = 'Vandaag open vanaf 10:00 · Markt 24, Gouda'; el.classList.add('dicht'); }
  }
  document.querySelectorAll('#tijden [data-dagen]').forEach(function (r) {
    if (r.getAttribute('data-dagen').split(',').indexOf(String(dag)) > -1) r.classList.add('vandaag');
  });
})();

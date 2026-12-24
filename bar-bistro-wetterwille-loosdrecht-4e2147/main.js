(function () {
  // Kop krijgt een achtergrond zodra je scrolt
  var top = document.querySelector('.top');
  function kop() { top.classList.toggle('vast', window.scrollY > 40); }
  kop(); window.addEventListener('scroll', kop, { passive: true });

  // Menu op telefoon
  var knop = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  knop.addEventListener('click', function () {
    var open = knop.getAttribute('aria-expanded') !== 'true';
    knop.setAttribute('aria-expanded', open);
    knop.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('open', open);
    top.classList.add('vast');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { knop.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  // Tabs van de kaart
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function kies(t) {
    tabs.forEach(function (x) {
      var ja = x === t;
      x.setAttribute('aria-selected', ja);
      x.tabIndex = ja ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !ja;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { var v = tabs[(i + n + tabs.length) % tabs.length]; kies(v); v.focus(); }
    });
  });

  // Vandaag open?
  var uren = { 0: [13, 22], 1: [12, 22], 2: [12, 22], 3: null, 4: null, 5: [12, 23], 6: [12, 23] };
  var nu = new Date(), dag = nu.getDay(), u = nu.getHours() + nu.getMinutes() / 60;
  var rij = document.querySelector('.uren tr[data-dag="' + dag + '"]');
  if (rij) rij.classList.add('nu');
  var label = document.getElementById('vandaag');
  var r = uren[dag];
  if (!r) { label.textContent = 'Vandaag gesloten, groepen op reservering'; label.classList.add('dicht'); }
  else if (u < r[0]) { label.textContent = 'Vandaag open vanaf ' + r[0] + ':00'; }
  else if (u < r[1]) { label.textContent = 'Nu open, tot ' + r[1] + ':00'; }
  else { label.textContent = 'Nu gesloten'; label.classList.add('dicht'); }
  label.hidden = false;

  // Formulier verstuurt niets
  var f = document.getElementById('formulier');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-melding').hidden = false;
  });
})();

(function () {
  // Mobiel menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  function zet(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { zet(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) zet(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zet(false); });

  // Tabs menukaart
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function kies(tab, focus) {
    tabs.forEach(function (t) {
      var aan = t === tab;
      t.setAttribute('aria-selected', aan ? 'true' : 'false');
      t.tabIndex = aan ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !aan;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // Hero-fotos wisselen (rustig)
  var fotos = [].slice.call(document.querySelectorAll('.hero-fotos img'));
  var stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fotos.length > 1 && !stil) {
    var n = 0;
    setInterval(function () {
      fotos[n].classList.remove('actief');
      n = (n + 1) % fotos.length;
      fotos[n].classList.add('actief');
    }, 6000);
  }

  // Vandaag open?
  var uren = { 0: [9, 22], 1: [8, 22], 2: [8, 22], 3: [8, 22], 4: [8, 22], 5: [8, 24], 6: [8, 24] };
  var nu = new Date(), d = nu.getDay(), t = nu.getHours() + nu.getMinutes() / 60;
  var rij = document.querySelector('#tijden tr[data-d="' + d + '"]');
  if (rij) rij.classList.add('vandaag');
  var st = document.getElementById('status');
  var u = uren[d];
  var fmt = function (h) { return (h === 24 ? '00' : ('0' + h).slice(-2)) + '.00'; };
  if (t >= u[0] && t < u[1]) { st.textContent = 'Nu open, vandaag tot ' + fmt(u[1]) + ' uur'; }
  else if (t < u[0]) { st.textContent = 'Vandaag open vanaf ' + fmt(u[0]) + ' uur'; st.classList.add('dicht'); }
  else { var m = uren[(d + 1) % 7]; st.textContent = 'Nu gesloten, morgen weer open vanaf ' + fmt(m[0]) + ' uur'; st.classList.add('dicht'); }
  st.hidden = false;
})();

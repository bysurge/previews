(function () {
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

  // Open woensdag t/m zondag 15.00 - 01.00
  var open = { 0: 1, 3: 1, 4: 1, 5: 1, 6: 1 };
  var namen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var nu = new Date(), d = nu.getDay(), h = nu.getHours();
  var rij = document.querySelector('#tijden tr[data-d="' + d + '"]');
  if (rij) rij.classList.add('vandaag');
  var st = document.getElementById('status');
  var gisteren = (d + 6) % 7;
  if ((open[d] && h >= 15) || (h < 1 && open[gisteren])) {
    st.textContent = 'Nu open, tot 01.00 uur';
  } else if (open[d] && h < 15) {
    st.textContent = 'Vandaag open vanaf 15.00 uur'; st.classList.add('dicht');
  } else {
    var n = d; do { n = (n + 1) % 7; } while (!open[n]);
    st.textContent = 'Nu gesloten, ' + namen[n] + ' weer open vanaf 15.00 uur'; st.classList.add('dicht');
  }
  st.hidden = false;
})();

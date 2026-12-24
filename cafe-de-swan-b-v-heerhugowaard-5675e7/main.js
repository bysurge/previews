(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // Vandaag: openingstijd + markering in de week
  var tijden = { 0: 'open vanaf 15.00', 1: 'gesloten', 2: 'open vanaf 13.00', 3: 'open vanaf 09.00', 4: 'open vanaf 16.00', 5: 'open vanaf 13.00', 6: 'open vanaf 16.00' };
  var namen = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
  var d = new Date().getDay();
  document.getElementById('today-dag').textContent = 'Vandaag, ' + namen[d].toLowerCase();
  document.getElementById('today-tijd').textContent = tijden[d].charAt(0).toUpperCase() + tijden[d].slice(1);
  var row = document.querySelector('#tijden tr[data-day="' + d + '"]');
  if (row) row.classList.add('vandaag');
  var dagen = document.querySelectorAll('.week-grid .dag');
  var idx = (d + 6) % 7; // maandag = 0
  if (dagen[idx]) dagen[idx].classList.add('vandaag');

  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

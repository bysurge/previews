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

  // Volgende dinsdag (pubquiz elke dinsdag 19.30-23.00)
  var maanden = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var nu = new Date();
  var d = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
  var plus = (2 - d.getDay() + 7) % 7;
  if (plus === 0 && nu.getHours() >= 23) plus = 7;
  d.setDate(d.getDate() + plus);
  var tekst = plus === 0 ? 'vanavond, dinsdag ' + d.getDate() + ' ' + maanden[d.getMonth()] : 'dinsdag ' + d.getDate() + ' ' + maanden[d.getMonth()];
  document.getElementById('volgende').textContent = tekst;

  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

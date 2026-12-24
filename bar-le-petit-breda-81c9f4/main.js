(function () {
  var knop = document.querySelector('.menu-knop');
  var nav = document.getElementById('menu');
  function zet(open) {
    nav.classList.toggle('open', open);
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
    knop.textContent = open ? 'Sluiten' : 'Menu';
  }
  knop.addEventListener('click', function () { zet(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') zet(false); });

  document.getElementById('formulier').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('melding').hidden = false;
  });
})();

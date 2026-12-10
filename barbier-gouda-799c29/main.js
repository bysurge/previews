(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    burger.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    nav.classList.toggle('open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      burger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }
  });

  // Openingstijden van vandaag (ma=1 ... zo=0)
  var hours = { 1: '15:00 tot 00:00', 2: '12:00 tot 22:00', 3: '10:00 tot 00:00', 4: '10:00 tot 02:00', 5: '10:00 tot 02:00', 6: '10:00 tot 02:00', 0: '12:00 tot 00:00' };
  var d = new Date().getDay();
  var today = document.getElementById('today');
  if (today) today.textContent = hours[d];
  var rows = document.querySelectorAll('.hours tr');
  var idx = d === 0 ? 6 : d - 1;
  if (rows[idx]) rows[idx].classList.add('today');

  var form = document.getElementById('resForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.form-msg').hidden = false;
  });
})();

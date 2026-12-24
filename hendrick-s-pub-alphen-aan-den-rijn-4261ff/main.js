(function () {
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40 || document.body.classList.contains('menu-open')); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.querySelector('.burger');
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    onScroll();
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
      onScroll();
    });
  });

  // Vandaag open? Alleen bekende tijden; vr/za zonder vaste sluittijd.
  var el = document.getElementById('vandaag');
  var d = new Date().getDay();
  var txt = {
    0: 'Vandaag open van 14:00 tot 20:00',
    4: 'Vandaag open van 16:00 tot 23:00',
    5: 'Vandaag open vanaf 15:00',
    6: 'Vandaag open vanaf 14:00'
  };
  if (el) {
    var open = txt.hasOwnProperty(d);
    el.innerHTML = '<span class="dot" aria-hidden="true"></span>' + (open ? txt[d] : 'Vandaag gesloten, open donderdag tot en met zondag');
    if (!open) el.classList.add('dicht');
  }

  var form = document.getElementById('vraag');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

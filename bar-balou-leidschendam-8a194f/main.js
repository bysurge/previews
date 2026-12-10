(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
  });

  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('is-solid', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Opening hours as published: Thu 17-01, Fri 17-02, Sat 17-02. Other days are not stated.
  var hours = { 4: ['17:00', 25, '01:00'], 5: ['17:00', 26, '02:00'], 6: ['17:00', 26, '02:00'] };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var status = document.getElementById('status');
  var msg = null, open = false;
  if (hours[d] && h >= 17) { open = true; msg = 'Nu open, tot ' + hours[d][2]; }
  var prev = (d + 6) % 7;
  if (!open && hours[prev] && h + 24 < hours[prev][1]) { open = true; msg = 'Nu open, tot ' + hours[prev][2]; }
  if (!open && hours[d]) msg = 'Vandaag open vanaf 17:00';
  if (msg) status.textContent = msg;
  status.classList.toggle('is-open', open);
  var row = document.querySelector('#hours [data-day="' + d + '"]');
  if (row) row.classList.add('is-today');

  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('formNote').hidden = false;
  });
})();

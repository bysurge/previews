(function () {
  var top = document.getElementById('top');
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');

  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    top.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Sluiten' : 'Menu';
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      top.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
    }
  });

  // Openingstijden: vandaag markeren. Na middernacht hoort het nog bij de vorige dag.
  var close = { 0: '02:00', 1: '02:00', 2: '02:00', 3: '02:30', 4: '03:00', 5: '04:00', 6: '04:00' };
  var open = { 0: '10:00', 1: '10:00', 2: '10:00', 3: '10:00', 4: '10:00', 5: '09:00', 6: '09:00' };
  var now = new Date();
  var mins = now.getHours() * 60 + now.getMinutes();
  var day = now.getDay();
  var prev = (day + 6) % 7;
  function toMin(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }

  var row = document.querySelector('#hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('is-today');

  var msg;
  if (mins < toMin(close[prev])) msg = 'Nu open, tot ' + close[prev];
  else if (mins >= toMin(open[day])) msg = 'Vandaag open tot ' + close[day];
  else msg = 'Vandaag open vanaf ' + open[day];
  var m = now.getMonth(), d = now.getDate();
  if ((m === 11 && d >= 24) || (m === 0 && d <= 2)) msg = 'Feestdagen: zie de aangepaste tijden';
  var today = document.getElementById('today');
  today.textContent = msg;
  today.hidden = false;
})();

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // kop wordt donker bij scrollen
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // menu op telefoon
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('open', open);
    top.classList.add('solid');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  // diavoorstelling in de hero
  var slides = document.querySelectorAll('.slides img');
  if (!reduce && slides.length > 1) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('on');
    }, 5500);
  }

  // vandaag open?
  var d = new Date().getDay();
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var from = { 0: '11.00', 1: '16.00', 2: null, 3: '16.00', 4: '16.00', 5: '16.00', 6: '11.00' };
  var li = document.querySelector('#week li[data-d="' + d + '"]');
  if (li) li.classList.add('is-today');
  var rows = document.querySelectorAll('.hours tr');
  var row = rows[(d + 6) % 7];
  if (row) row.classList.add('is-today');
  var today = document.getElementById('today');
  today.textContent = from[d] ? 'Vandaag, ' + names[d] + ', open vanaf ' + from[d] : 'Vandaag, ' + names[d] + ', zijn we gesloten';

  // tabbladen menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      var nx = tabs[(n + k + tabs.length) % tabs.length];
      select(nx); nx.focus();
    });
  });
  document.querySelectorAll('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () { select(document.getElementById(a.getAttribute('data-tab'))); });
  });

  // nieuwsbrief: voorbeeld, niets versturen
  var form = document.getElementById('nieuwsbrief');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.nb-msg').hidden = false;
  });
})();

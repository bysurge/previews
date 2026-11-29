(function () {
  // mobiel menu
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { setNav(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });

  // menukaart-tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });

  // seizoen en "vandaag"
  var now = new Date();
  var m = now.getMonth(); // 0 = jan
  var winter = m >= 10 || m <= 2; // 1 nov t/m 31 mrt
  var day = now.getDay(); // 0 = zo
  var openDays = winter ? [0, 3, 4, 5, 6] : [0, 2, 3, 4, 5, 6];
  var card = document.querySelector('.tijd[data-season="' + (winter ? 'winter' : 'zomer') + '"]');
  if (card) card.classList.add('is-nu');
  var el = document.querySelector('[data-now]');
  if (el) {
    var range = winter ? 'woensdag t/m zondag' : 'dinsdag t/m zondag';
    el.innerHTML = (openDays.indexOf(day) > -1 ? '<b>Vandaag open van 10.00 tot 17.00 uur.</b> ' : '<b>Vandaag gesloten.</b> ') +
      (winter ? 'Wintertijden: ' : 'Zomertijden: ') + range + '.';
  }
})();

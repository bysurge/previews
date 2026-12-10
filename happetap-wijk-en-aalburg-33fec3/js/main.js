(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setNav(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    nav.classList.toggle('is-open', open);
  }
  burger.addEventListener('click', function () { setNav(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setNav(false); });

  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('is-solid', window.scrollY > 40 || nav.classList.contains('is-open')); }
  window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', onScroll);
  onScroll();

  // Tabs (menukaart en meeneemkaart)
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); select(tabs[(i + 1) % tabs.length], true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length], true); }
      });
    });
  });

  // Openingstijden zoals op hun site: ma-di gesloten, wo-do 11:30-21:00, vr-za 11:30-22:00, zo 12:00-20:00
  var H = { 0: [12, 20, '12:00', '20:00'], 3: [11.5, 21, '11:30', '21:00'], 4: [11.5, 21, '11:30', '21:00'], 5: [11.5, 22, '11:30', '22:00'], 6: [11.5, 22, '11:30', '22:00'] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var today = document.getElementById('today');
  var strong = today.querySelector('strong'), span = today.querySelector('span');
  if (H[d] && h >= H[d][0] && h < H[d][1]) {
    today.classList.add('is-open');
    strong.textContent = 'Nu open, tot ' + H[d][3];
    span.textContent = 'vandaag ' + H[d][2] + ' - ' + H[d][3];
  } else if (H[d] && h < H[d][0]) {
    strong.textContent = 'Vandaag open vanaf ' + H[d][2];
    span.textContent = 'tot ' + H[d][3];
  } else {
    var n = d;
    for (var i = 1; i <= 7; i++) { n = (d + i) % 7; if (H[n]) break; }
    strong.textContent = 'Nu gesloten';
    span.textContent = (n === (d + 1) % 7 ? 'morgen' : names[n]) + ' weer open vanaf ' + H[n][2];
  }
  document.querySelectorAll('#hours tr').forEach(function (tr) {
    var dd = +tr.getAttribute('data-d');
    if (dd === d) tr.classList.add('is-today');
    if (!H[dd]) tr.classList.add('is-closed');
  });

  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

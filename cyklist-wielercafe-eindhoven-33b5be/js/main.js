(function () {
  // mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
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
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { var nt = tabs[(i + n + tabs.length) % tabs.length]; select(nt); nt.focus(); }
    });
  });

  // opening hours: today
  var hours = { 0: [9, 21], 1: null, 2: [9, 18], 3: [9, 23], 4: [9, 23], 5: [9, 23], 6: [9, 23] };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var li = document.querySelector('.week li[data-day="' + d + '"]');
  if (li) li.classList.add('is-today');
  var el = document.querySelector('[data-today]');
  if (el) {
    var t = hours[d];
    if (t && h >= t[0] && h < t[1]) el.textContent = 'Nu open tot ' + t[1] + ':00';
    else if (t && h < t[0]) el.textContent = 'Vandaag open vanaf 09:00';
    else { el.textContent = d === 1 ? 'Maandag rustdag' : 'Nu gesloten'; el.classList.add('closed'); }
  }

  // hero photos: calm crossfade
  var imgs = document.querySelectorAll('.hero-photos img');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (imgs.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      imgs[i].classList.remove('is-on');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('is-on');
    }, 5500);
  }
})();

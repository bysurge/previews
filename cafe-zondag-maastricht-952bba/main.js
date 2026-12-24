(function () {
  var knop = document.querySelector('.menuknop'), nav = document.getElementById('nav');
  if (knop) {
    knop.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      knop.setAttribute('aria-expanded', open);
      knop.textContent = open ? 'Sluiten' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); knop.textContent = 'Menu'; }
    });
  }
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function kies(t) {
    tabs.forEach(function (x) {
      var aan = x === t;
      x.setAttribute('aria-selected', aan);
      x.tabIndex = aan ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !aan;
    });
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return;
      var n = tabs[(j + tabs.length) % tabs.length]; kies(n); n.focus();
    });
  });
})();
(function () {
  var f = document.getElementById('nieuwsbrief');
  if (f) f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('formbericht').hidden = false; });
})();

(function () {
  // mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { document.body.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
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
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n, true); e.preventDefault();
      }
    });
  });

  // links into a hidden tab (e.g. kids menu, breakfast) open the right tab first
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#m-"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    var panel = target.closest('[role=tabpanel]');
    if (panel && panel.hidden) {
      var tab = document.querySelector('[aria-controls="' + panel.id + '"]');
      if (tab) select(tab);
    }
  });

  // highlight today's opening hours
  var row = document.querySelector('.hours tr[data-day="' + new Date().getDay() + '"]');
  if (row) row.classList.add('today');
})();

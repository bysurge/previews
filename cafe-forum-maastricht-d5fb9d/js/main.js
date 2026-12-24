// Menu op telefoon
(function () {
  var knop = document.querySelector('.menu-knop');
  var menu = document.getElementById('hoofdmenu');
  if (!knop || !menu) return;
  knop.addEventListener('click', function () {
    var open = knop.getAttribute('aria-expanded') === 'true';
    knop.setAttribute('aria-expanded', String(!open));
    knop.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    menu.classList.toggle('open', !open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      knop.setAttribute('aria-expanded', 'false');
      knop.setAttribute('aria-label', 'Menu openen');
      menu.classList.remove('open');
    }
  });
})();

// Tabs (menukaart en drankenkaart)
document.querySelectorAll('[role="tablist"]').forEach(function (lijst) {
  var tabs = Array.prototype.slice.call(lijst.querySelectorAll('[role="tab"]'));
  function kies(tab, focus) {
    tabs.forEach(function (t) {
      var aan = t === tab;
      t.setAttribute('aria-selected', String(aan));
      t.tabIndex = aan ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !aan;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
});

(function () {
  // Mobiel menu
  const btn = document.querySelector('.menu-toggle');
  const kop = document.querySelector('.kop');
  btn.addEventListener('click', () => {
    const open = kop.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.kop-nav a').forEach(a => a.addEventListener('click', () => {
    kop.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
  }));

  // Schaduw onder de kop na scrollen
  const onScroll = () => kop.classList.toggle('gescrold', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Tabs wijnkaart
  const tabs = [...document.querySelectorAll('[role=tab]')];
  function kies(t, focus) {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
    t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => kies(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') kies(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') kies(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
})();

(() => {
  const top = document.querySelector('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    top.classList.toggle('scrolled', open || scrollY > 40);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); } });

  const tabs = [...document.querySelectorAll('[role=tab]')];
  const select = t => {
    tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });

  // Open today?
  const el = document.getElementById('vandaag');
  const now = new Date(); const day = now.getDay(); const h = now.getHours() + now.getMinutes() / 60;
  if (day !== 1) el.textContent = h >= 10 && h < 18 ? 'Nu open' : (h < 10 ? 'Vandaag open vanaf 10:00' : '');
  else el.textContent = 'Vandaag gesloten';

  const form = document.getElementById('resform');
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formmsg').textContent = 'Dit is een voorbeeld: er is niets verstuurd. Bel 0161-748012 of mail info@genietenbijbeum.nl om te reserveren.';
  });
})();

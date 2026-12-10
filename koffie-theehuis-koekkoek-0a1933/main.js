(() => {
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); } });

  const tabs = [...document.querySelectorAll('[role=tab]')];
  const select = t => tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });

  // Today's status, including the holiday closure (24 Dec 16:00, 25 Dec - 3 Jan)
  const el = document.getElementById('vandaag');
  const now = new Date(); const d = now.getDay(); const h = now.getHours() + now.getMinutes() / 60;
  const m = now.getMonth(), day = now.getDate();
  const holiday = (m === 11 && day >= 25) || (m === 0 && day <= 3);
  const close = (m === 11 && day === 24) ? 16 : 17;
  if (holiday) el.textContent = 'Met vakantie, vanaf woensdag 6 januari weer open';
  else if (d === 1 || d === 2) el.textContent = 'Vandaag gesloten · woensdag t/m zondag 10:00 - 17:00';
  else if (h >= 10 && h < close) { el.textContent = `Nu open, tot ${close}:00`; el.classList.add('open'); }
  else el.textContent = 'Woensdag t/m zondag 10:00 - 17:00';
})();

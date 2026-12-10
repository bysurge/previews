// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Sluiten' : 'Menu';
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A' && nav.classList.contains('open')) toggle.click();
});

// Tabs (menukaart and arrangementen), each tablist works on its own
document.querySelectorAll('[role=tablist]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const select = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });
});

// Today's opening hours (winter schedule from their site)
const hours = { 0: '12.00 tot 23.00', 4: '16.00 tot 23.00', 5: '16.00 tot 23.00', 6: '12.00 tot 23.00' };
const day = new Date().getDay();
const today = document.getElementById('today');
if (hours[day]) {
  today.textContent = 'Vandaag geopend van ' + hours[day];
} else {
  today.textContent = 'Vandaag gesloten. Donderdag vanaf 16.00 weer open';
  today.classList.add('closed');
}
const row = document.querySelector(`#hours tr[data-d="${day}"]`);
if (row) row.classList.add('now');

// Newsletter: preview only
document.getElementById('news').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('news-msg').hidden = false;
});

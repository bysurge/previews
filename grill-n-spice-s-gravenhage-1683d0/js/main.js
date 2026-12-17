// Mobile menu
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
});

// Menu tabs
const tabs = [...document.querySelectorAll('[role=tab]')];
function select(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = tabs[(i + d + tabs.length) % tabs.length];
    select(next); next.focus();
  });
});
document.querySelectorAll('[data-tab]').forEach(a => a.addEventListener('click', () => {
  const t = document.getElementById(a.dataset.tab); if (t) select(t);
}));

// Today's opening hours
const day = new Date().getDay();
const row = document.querySelector(`.uren tr[data-d="${day}"]`);
if (row) {
  row.classList.add('today');
  document.getElementById('vandaag').textContent = day === 3 ? 'woensdag gesloten' : 'open van 12:00 tot 21:30';
}

// Example forms: never send anything
[['res-form', '.res-msg'], ['nb-form', '.nb-msg']].forEach(([id, msg]) => {
  const f = document.getElementById(id);
  f.addEventListener('submit', e => { e.preventDefault(); f.querySelector(msg).hidden = false; });
});

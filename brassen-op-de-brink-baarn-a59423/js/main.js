// Menu op de telefoon
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('hoofdmenu');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
}));

// Tabs lunch / diner
const tabs = [...document.querySelectorAll('[role=tab]')];
function kies(tab, focus) {
  tabs.forEach(t => {
    const sel = t === tab;
    t.setAttribute('aria-selected', String(sel));
    t.tabIndex = sel ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !sel;
  });
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => kies(t));
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      kies(n, true);
    }
  });
});
// Links in het menu naar #lunch of #diner openen de juiste tab
function vanHash() {
  const t = tabs.find(x => '#' + x.getAttribute('aria-controls') === location.hash);
  if (t) kies(t);
}
window.addEventListener('hashchange', vanHash);
vanHash();

// Vandaag geopend?
const tijden = { 1: 'open van 11:00 tot 18:00', 2: 'open van 9:30 tot 18:00', 3: 'open van 10:00 tot 18:00', 4: 'gesloten', 5: 'open vanaf 10:00, keuken tot 20:30', 6: 'open van 10:00 tot 19:00', 0: 'gesloten' };
const dag = new Date().getDay();
document.getElementById('vandaag-tijd').textContent = tijden[dag];
const rij = document.querySelector(`tr[data-dag="${dag}"]`);
if (rij) rij.classList.add('is-vandaag');

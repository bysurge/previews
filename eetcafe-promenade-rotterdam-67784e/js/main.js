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

// Tabs van de kaart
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
      kies(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
    }
  });
});

// Vandaag
const tijden = { 1: 'Vandaag gesloten, woensdag weer open vanaf 12:00', 2: 'Vandaag gesloten, morgen weer open vanaf 12:00', 3: 'Vandaag open van 12:00 tot 01:00', 4: 'Vandaag open van 12:00 tot 01:00', 5: 'Vandaag open van 12:00 tot 02:00', 6: 'Vandaag open van 12:00 tot 02:00', 0: 'Vandaag open van 13:00 tot 01:00' };
const dag = new Date().getDay();
document.getElementById('vandaag').textContent = tijden[dag];
const rij = document.querySelector(`tr[data-dag="${dag}"]`);
if (rij) rij.classList.add('is-vandaag');

// Formulier: voorbeeld, verstuurt niets
const form = document.getElementById('res-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('form-melding').hidden = false;
});

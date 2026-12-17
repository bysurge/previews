// Menu op de telefoon
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Menu openen');
  nav.classList.remove('open');
}));

// Tabbladen van de menukaart
const tabs = [...document.querySelectorAll('[role="tab"]')];
function kies(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => kies(t));
  t.addEventListener('keydown', e => {
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
    if (j !== null) { e.preventDefault(); kies(tabs[j]); tabs[j].focus(); }
  });
});

// Nieuwsbrief: dit is een voorbeeld, er wordt niets verstuurd
document.getElementById('brief').addEventListener('submit', e => {
  e.preventDefault();
  e.target.querySelector('.brief-msg').textContent = 'Dit is een voorbeeld: er is niets verstuurd.';
});

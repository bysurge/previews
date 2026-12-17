// Karakter preview: tabs, mobile nav, header state.
const tabs = [...document.querySelectorAll('[role=tab]')];
function show(t, focus) {
  tabs.forEach(b => {
    const on = b === t;
    b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) t.focus();
  t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(t));
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(tabs[(i + 1) % tabs.length], true);
    if (e.key === 'ArrowLeft') show(tabs[(i - 1 + tabs.length) % tabs.length], true);
  });
});

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
}));

const bar = document.getElementById('top-bar');
const onScroll = () => bar.classList.toggle('solid', window.scrollY > 40 || nav.classList.contains('open'));
window.addEventListener('scroll', onScroll, { passive: true });
toggle.addEventListener('click', onScroll);
onScroll();

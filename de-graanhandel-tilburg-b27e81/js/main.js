(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header state
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // mobile menu
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    const set = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen'); };
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  }

  // tabs
  document.querySelectorAll('[role=tablist]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const select = t => tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
      });
    });
  });

  // hero slideshow
  const slides = [...document.querySelectorAll('.hero-arch .slide')];
  if (slides.length > 1 && !reduce) {
    let i = 0;
    setInterval(() => { slides[i].classList.remove('is-on'); i = (i + 1) % slides.length; slides[i].loading = 'eager'; slides[i].classList.add('is-on'); }, 5200);
  }

  // today in opening hours
  const today = document.querySelector(`.hours tr[data-d="${new Date().getDay()}"]`);
  if (today) today.classList.add('today');

  // demo forms
  document.querySelectorAll('.demo-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const m = f.querySelector('.demo-msg'); if (m) m.hidden = false;
  }));
})();

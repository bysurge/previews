(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero slideshow
  var slides = document.querySelectorAll('.hero-photos img');
  if (slides.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 5500);
  }

  // Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });

  // Tabs
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = list.querySelectorAll('[role=tab]');
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, idx) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!n) return;
        var next = tabs[(idx + n + tabs.length) % tabs.length];
        select(next); next.focus();
      });
    });
  });

  // Opening hours: highlight today, show open/closed
  var lang = 'nl';
  var hours = { 0: [16, 22], 1: [17, 23], 2: [17, 23], 3: [17, 23], 4: [17, 23], 5: [17, 23], 6: [17, 23] };
  function todayText() {
    var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, o = hours[d];
    var el = document.getElementById('today');
    var wrap = el.parentNode;
    var open = h >= o[0] && h < o[1];
    wrap.classList.toggle('is-open', open);
    if (lang === 'en') el.textContent = open ? 'Open now, until ' + o[1] + ':00' : (h < o[0] ? 'Open today from ' + o[0] + ':00' : 'Open for dinner every day');
    else el.textContent = open ? 'Nu open, tot ' + o[1] + ':00 uur' : (h < o[0] ? 'Vandaag open vanaf ' + o[0] + ':00 uur' : 'Elke dag open voor diner');
    var row = document.querySelector('.hours tr[data-day="' + d + '"]');
    if (row) row.classList.add('today');
  }
  todayText();

  // NL / EN
  var langBtn = document.getElementById('lang');
  var store = [];
  document.querySelectorAll('[data-en]').forEach(function (el) { store.push([el, el.innerHTML]); });
  langBtn.addEventListener('click', function () {
    lang = lang === 'nl' ? 'en' : 'nl';
    store.forEach(function (s) { s[0].innerHTML = lang === 'en' ? s[0].getAttribute('data-en') : s[1]; });
    document.documentElement.lang = lang;
    langBtn.textContent = lang === 'en' ? 'NL' : 'EN';
    langBtn.setAttribute('aria-label', lang === 'en' ? 'Naar Nederlands' : 'Switch to English');
    todayText();
  });

  // Booking form: preview only
  var form = document.getElementById('bookform');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('formmsg');
    msg.textContent = lang === 'en'
      ? 'This is a preview: nothing has been sent. In the live site your request goes straight to reserveren@cafecolette.nl.'
      : 'Dit is een voorbeeld: er is niets verstuurd. Op de echte site gaat je verzoek direct naar reserveren@cafecolette.nl.';
    msg.hidden = false;
  });
})();

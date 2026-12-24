(function () {
  var body = document.body, top = document.querySelector('.top'), toggle = document.querySelector('.menu-toggle');
  toggle.addEventListener('click', function () {
    var open = body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); });
  });
  function onScroll() { top.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Open of dicht, volgens de openingstijden op hun site (ma niet genoemd).
  var hours = { 2: [15, 26], 3: [15, 26], 4: [15, 28], 5: [15, 28], 6: [15, 28], 0: [15, 25] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  function fmt(h) { return String(h % 24).padStart(2, '0') + ':00'; }
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var el = document.getElementById('status'), txt = null, open = false;
  var prev = hours[(d + 6) % 7];
  if (prev && h < prev[1] - 24) { open = true; txt = 'Nu open, tot ' + fmt(prev[1]); }
  else if (hours[d] && h >= hours[d][0]) { open = true; txt = 'Nu open, tot ' + fmt(hours[d][1]); }
  else if (hours[d]) { txt = 'Vandaag open vanaf 15:00'; }
  else { txt = 'Dinsdag weer open vanaf 15:00'; }
  el.textContent = txt; if (open) el.classList.add('open');
  var row = document.querySelector('.uren tr[data-d="' + d + '"]'); if (row) row.classList.add('vandaag');

  // Agenda-filter
  var tabs = document.querySelectorAll('.filters [role=tab]'), gigs = document.querySelectorAll('.gig'), panel = document.getElementById('gigs');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === t ? 'true' : 'false'); });
      panel.setAttribute('aria-labelledby', t.id);
      var f = t.dataset.f;
      gigs.forEach(function (g) { g.hidden = !(f === 'alles' || g.dataset.soort.split(' ').indexOf(f) > -1); });
    });
  });

  // Formulier: voorbeeld, verstuurt niets
  var form = document.getElementById('aanvraag');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('form-note'); n.hidden = false; n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
})();

(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Agenda: hide evenings that have passed (keep everything if the list would end up empty)
  var now = new Date();
  var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gigs li'));
  var upcoming = items.filter(function (li) { return li.dataset.d >= today; });
  if (upcoming.length) items.forEach(function (li) { if (li.dataset.d < today) li.classList.add('past'); });
  else upcoming = items;

  var months = Array.prototype.slice.call(document.querySelectorAll('.month'));
  function apply(f) {
    items.forEach(function (li) {
      li.hidden = li.classList.contains('past') || (f !== 'alles' && li.dataset.t !== f);
    });
    months.forEach(function (m) {
      var any = m.querySelector('li:not([hidden])');
      var note = m.querySelector('.empty-month');
      m.hidden = !any && m.querySelectorAll('li:not(.past)').length === 0;
      if (!any && !m.hidden) {
        if (!note) { note = document.createElement('p'); note.className = 'empty-month'; note.textContent = 'Deze maand niets in deze categorie.'; m.appendChild(note); }
        note.hidden = false;
      } else if (note) note.hidden = true;
    });
  }
  var tabs = document.querySelectorAll('.filters [role=tab]');
  Array.prototype.forEach.call(tabs, function (t) {
    t.addEventListener('click', function () {
      Array.prototype.forEach.call(tabs, function (o) { o.setAttribute('aria-selected', o === t ? 'true' : 'false'); });
      apply(t.dataset.f);
    });
  });
  apply('alles');

  // Next evening in the hero
  var first = upcoming[0];
  if (first) {
    var d = new Date(first.dataset.d + 'T12:00:00');
    var dag = d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
    document.getElementById('next-what').textContent = first.querySelector('.g-title').textContent;
    document.getElementById('next-when').textContent = dag + ', ' + first.querySelector('.g-time').textContent + ' uur';
    document.getElementById('next').hidden = false;
  }

  // Today in the opening hours
  var row = document.querySelector('.hours tr[data-day="' + now.getDay() + '"]');
  if (row) row.classList.add('today');

  // Demo form
  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

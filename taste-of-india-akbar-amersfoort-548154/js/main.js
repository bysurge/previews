(function () {
  // mobiel menu
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { document.body.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  // vandaag open?
  var t = document.getElementById('today');
  var d = new Date(), day = d.getDay(), mins = d.getHours() * 60 + d.getMinutes();
  if (day === 1) { t.textContent = 'Vandaag (maandag) gesloten, dinsdag vanaf 17:00 weer open'; t.classList.add('closed'); }
  else if (mins < 17 * 60) { t.textContent = 'Vandaag open van 17:00 tot 22:00'; }
  else if (mins < 22 * 60) { t.textContent = 'Nu open, tot 22:00'; }
  else { t.textContent = (day === 0 ? 'Morgen gesloten, dinsdag vanaf 17:00 weer open' : 'Morgen weer open vanaf 17:00'); t.classList.add('closed'); }

  // menukaart
  var tabs = document.getElementById('tabs'), panels = document.getElementById('panels');
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  (window.AKBAR_MENU || []).forEach(function (cat, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + cat.id;
    b.setAttribute('aria-controls', 'p-' + cat.id); b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.tabIndex = i === 0 ? 0 : -1; b.textContent = cat.tab;
    tabs.appendChild(b);
    var p = document.createElement('div');
    p.className = 'panel'; p.id = 'p-' + cat.id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
    if (i !== 0) p.hidden = true;
    var html = cat.note ? '<p class="panel-note">' + esc(cat.note) + '</p>' : '';
    html += '<ul class="dishes">' + cat.items.map(function (it) {
      return '<li class="dish"><h3>' + esc(it[0]) + '</h3><span class="price">€ ' + it[3] + '</span>' +
        (it[1] ? '<p class="nl">' + esc(it[1]) + '</p>' : '') + (it[2] ? '<p class="en" lang="en">' + esc(it[2]) + '</p>' : '') + '</li>';
    }).join('') + '</ul>';
    p.innerHTML = html;
    panels.appendChild(p);
  });
  var all = [].slice.call(tabs.querySelectorAll('[role=tab]'));
  function select(b) {
    all.forEach(function (x) {
      var on = x === b;
      x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  all.forEach(function (b, i) {
    b.addEventListener('click', function () { select(b); });
    b.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return;
      var nb = all[(n + all.length) % all.length]; select(nb); nb.focus(); e.preventDefault();
    });
  });

  // formulier (voorbeeld)
  var f = document.getElementById('res-form');
  f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('form-msg').hidden = false; });
})();

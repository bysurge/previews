(function () {
  // mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  // menu cards
  var tabs = document.getElementById('tabs');
  var panels = document.getElementById('panels');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  window.KAART.forEach(function (k, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'tab-' + k.id; b.textContent = k.tab;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'panel-' + k.id);
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.tabIndex = i === 0 ? 0 : -1;
    tabs.appendChild(b);
    var p = document.createElement('div');
    p.className = 'panel'; p.id = 'panel-' + k.id;
    p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
    if (i) p.hidden = true;
    var h = k.intro ? '<p class="panel-intro">' + esc(k.intro) + '</p>' : '';
    k.groepen.forEach(function (g) {
      h += '<div class="groep"><h3>' + esc(g.t) + '</h3>' + (g.sub ? '<p class="sub">' + esc(g.sub) + '</p>' : '') + '<ul>';
      g.items.forEach(function (it) {
        h += '<li><span class="item-top"><span class="item-name">' + esc(it[0]) + (it[3] ? ' <span class="veg">vega mogelijk</span>' : '') +
          '</span><span class="item-price">' + esc(it[1]) + '</span></span>' + (it[2] ? '<span class="item-desc">' + esc(it[2]) + '</span>' : '') + '</li>';
      });
      h += '</ul></div>';
    });
    h += '<a class="pdf-link" href="' + k.pdf[0] + '" target="_blank" rel="noopener">' + esc(k.pdf[1]) + '</a>';
    p.innerHTML = h;
    panels.appendChild(p);
  });
  function select(id, focus) {
    [].forEach.call(tabs.children, function (b) {
      var on = b.id === 'tab-' + id;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) b.focus();
      if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) select(b.id.slice(4));
  });
  tabs.addEventListener('keydown', function (e) {
    var list = [].slice.call(tabs.children), i = list.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight') { select(list[(i + 1) % list.length].id.slice(4), true); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { select(list[(i - 1 + list.length) % list.length].id.slice(4), true); e.preventDefault(); }
  });
  document.querySelectorAll('[data-open]').forEach(function (a) {
    a.addEventListener('click', function () { select(a.getAttribute('data-open')); });
  });

  // opening hours: highlight today, show open/closed in hero
  var hours = { 0: [12, 22], 1: null, 2: [12, 22], 3: [12, 22], 4: [12, 22], 5: [12, 23], 6: [12, 23] };
  var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#hours [data-d="' + d + '"]');
  if (row) row.classList.add('is-today');
  var today = document.getElementById('today'), h = hours[d];
  if (!h) { today.textContent = 'Vandaag gesloten, dinsdag zijn we er weer vanaf 12.00 uur'; today.style.setProperty('--today', '#e0786f'); }
  else if (t < h[0]) today.textContent = 'Vandaag open van 12.00 tot ' + h[1] + '.00 uur';
  else if (t < h[1]) today.textContent = 'Nu open, vandaag tot ' + h[1] + '.00 uur';
  else { today.textContent = 'Vandaag waren we open tot ' + h[1] + '.00 uur'; today.style.setProperty('--today', '#e0786f'); }
  today.hidden = false;

  // preview form: nothing is sent
  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

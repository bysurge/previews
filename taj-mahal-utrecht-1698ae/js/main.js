(function () {
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // open of gesloten (dagelijks 17-23)
  var el = document.getElementById('open-now'), h = new Date().getHours();
  if (el) {
    if (h >= 17 && h < 23) { el.textContent = 'Nu open, vandaag tot 23:00 uur'; el.classList.add('is-open'); }
    else if (h < 17) el.textContent = 'Vandaag open van 17:00 tot 23:00 uur';
    else el.textContent = 'Nu gesloten, morgen weer open vanaf 17:00 uur';
  }

  // menukaart
  var K = window.KAART || [], tabs = document.getElementById('tabs'), panel = document.getElementById('kaart-panel');
  var namen = { 'menus': "Menu's", 'medium-curry': 'Medium curry', 'milde-curry': 'Milde curry' };
  var intro = {
    'menus': 'Drie gangen, om samen te delen of per persoon.',
    'tandoori': 'Uit onze klei-oven op echte houtskool.',
    'medium-curry': 'Per smaakstijl, met kip, lam, garnalen of grote garnalen.'
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chili(n) { return n ? '<span class="chili c' + n + '" role="img" aria-label="Pittigheid ' + n + ' van 3"><i></i><i></i><i></i></span>' : ''; }
  function veg(v) { return v ? '<span class="i-veg" role="img" aria-label="Vegetarisch"></span>' : ''; }
  function naam(s) { return esc(s.replace(/\s*!$/, '')); }
  function nl(s) { return esc(s.replace(/ or /g, ' of ')); }
  function row(nr, n, prijs, tags) {
    return '<div class="g-row">' + (nr !== null ? '<span class="g-nr">' + esc(nr) + '</span>' : '') + '<span class="g-naam">' + n +
      (tags ? '<span class="g-tags">' + tags + '</span>' : '') + '</span><span class="g-dots" aria-hidden="true"></span><span class="g-prijs">€ ' + esc(prijs) + '</span></div>';
  }
  function render(s) {
    var html = '<div class="panel-title"><h3>' + esc(namen[s.id] || s.t) + '</h3>' + ((intro[s.id] || s.intro) ? '<p>' + esc(intro[s.id] || s.intro) + '</p>' : '') + '</div>';
    if (s.kind === 'menus') {
      html += '<div class="menus">' + s.menus.map(function (m) {
        return '<article class="menu-kaartje"><h4>' + esc(m.naam) + veg(m.veg) + '</h4><p class="menu-prijs">€ ' + esc(m.prijs) + '</p>' +
          '<p class="menu-per">' + esc(m.per) + (m.chili ? ' ' + chili(m.chili) + esc(m.spicy) : '') + '</p><ul>' +
          m.gangen.map(function (g) { return '<li>' + nl(g) + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div><p class="menu-note">De nummers en letters verwijzen naar de gerechten op de kaart.</p>';
    } else if (s.kind === 'items') {
      html += '<ul class="gerechten">' + s.items.map(function (it) {
        var tags = veg(it.veg) + chili(it.chili) + (it.chef ? '<span class="chef-badge">Chef\'s specialty</span>' : '');
        return '<li class="gerecht">' + row(it.nr, naam(it.naam), it.prijs, tags) + (it.oms ? '<p class="g-oms">' + esc(it.oms) + '</p>' : '') + '</li>';
      }).join('') + '</ul>';
    } else if (s.kind === 'groups') {
      html += '<div class="groepen">' + s.groups.map(function (g) {
        return '<div class="groep"><h4>' + esc(g.naam) + chili(g.chili) + '</h4>' + (g.oms ? '<p>' + esc(g.oms) + '</p>' : '') + '<ul>' +
          g.items.map(function (it) { return '<li>' + row(it[0], esc(it[1]), it[2]) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>';
    } else if (s.kind === 'drinks') {
      html += '<div class="dranken">' + s.groups.map(function (g) {
        return '<div class="drank-groep"><h4>' + esc(g.naam) + '</h4><ul>' + g.items.map(function (it) {
          return '<li>' + row(null, esc(it[0]), it[1]) + (it[2] ? '<p class="g-oms">' + esc(it[2]) + '</p>' : '') + '</li>';
        }).join('') + '</ul></div>';
      }).join('') + '</div>';
    }
    if (s.tip) html += '<p class="tip">' + esc(s.tip.replace('Tip — ', '')) + '</p>';
    panel.innerHTML = html;
    Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b.dataset.id === s.id ? 'true' : 'false'); });
  }
  K.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.id = s.id; b.textContent = namen[s.id] || s.t;
    b.addEventListener('click', function () { render(s); });
    tabs.appendChild(b);
  });
  if (K.length) render(K[0]);
})();

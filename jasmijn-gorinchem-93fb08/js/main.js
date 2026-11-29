(function () {
  // mobiel menu
  var toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // openingstijden: vandaag + status
  var uren = { 0: [13, 21], 1: [15, 20.5], 2: null, 3: [15, 20.5], 4: [15, 20.5], 5: [13, 21], 6: [13, 21] };
  var dagen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var fmt = function (h) { var u = Math.floor(h), m = Math.round((h - u) * 60); return u + ':' + (m < 10 ? '0' : '') + m; };
  var nu = new Date(), d = nu.getDay(), t = nu.getHours() + nu.getMinutes() / 60;
  var rij = document.querySelector('#hours [data-d="' + d + '"]');
  if (rij) rij.classList.add('today');
  var st = document.getElementById('status'), tx = document.getElementById('status-text');
  var vandaag = uren[d];
  if (vandaag && t >= vandaag[0] && t < vandaag[1]) {
    st.classList.add('open');
    tx.textContent = 'Nu open, bestellen kan tot ' + fmt(vandaag[1]);
  } else if (vandaag && t < vandaag[0]) {
    tx.textContent = 'Vandaag open van ' + fmt(vandaag[0]) + ' tot ' + fmt(vandaag[1]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var dd = (d + i) % 7;
      if (uren[dd]) { tx.textContent = 'Nu gesloten, ' + (i === 1 ? 'morgen' : dagen[dd]) + ' weer open vanaf ' + fmt(uren[dd][0]); break; }
    }
  }

  // menukaart
  var K = window.KAART || [];
  var groepen = {
    chinees: ["Voordeelmenu's", 'Hoofdgerechten', 'Basis', 'Bijgerechten'],
    sushi: ['Maandbox', 'Sushi boxen', 'Pokebowl', 'Uramaki', 'Premium Special Rolls', 'Maki', 'Nigiri', 'Sashimi'],
    drinken: ['Bubble Tea', 'Dranken', 'Extra']
  };
  var labels = { 'Premium Special Rolls': 'Special rolls', 'Sushi boxen': 'Sushiboxen', 'Pokebowl': 'Pokébowls' };
  var notes = {
    'Sushi boxen': 'Prijzen zonder websitekorting: bestel je online, dan krijg je 5% korting op sushi.',
    'Uramaki': 'Prijzen zonder websitekorting. Bij een paar rolls staat de prijs alleen op de bestelsite.',
    'Pokebowl': 'Op woensdag (bowl-dag) kosten onder meer de salmon en tuna bowl € 10,00.',
    'Bubble Tea': 'Inclusief 1 popping naar keuze.',
    'Maandbox': 'Elke maand een andere box.'
  };
  ['Premium Special Rolls', 'Maki', 'Nigiri', 'Sashimi', 'Maandbox'].forEach(function (c) { if (!notes[c]) notes[c] = 'Prijzen zonder websitekorting: online bestellen geeft 5% korting op sushi.'; });
  var fotos = {
    'Kip generaal Tsou': 'kip-generaal', 'Kung Pao Kip': 'kungpao-kip', 'Babi Pangang': 'babi-pangang', 'Orange Chicken': 'orange-chicken',
    "Mini Loempia's": 'mini-loempia*', 'Gyoza': 'gyoza', 'Sate Ajam': 'sate-ajam*', 'Loempia jasmijn': 'loempia-jasmijn',
    'Salmon bowl': 'salmon-bowl*', 'Crispy chicken bowl': 'chicken-bowl*', 'Celebration box': 'celebration-box*', 'Fancy Dinner Box': 'fancy-box*',
    'Family Box': 'family-box*', 'Summer Box': 'summer-box*', 'Maki Box': 'maki-box*', 'Unagi Dragon Roll': 'unagi-dragon*',
    'Rainbow Roll': 'rainbow-roll*', 'Volcano Roll': 'volcano-roll*', 'Salmon nigiri': 'salmon-nigiri*', 'Sashimi mix': 'sashimi-mix',
    'Classic Milk Tea': 'milk-tea*', 'Peach Perfect': 'peach-perfect*', 'Ossenhaas met Broccoli': 'ossenhaas*', 'Tjauw mien': 'tjauw-mien*', 'Ebi fry': 'ebi-fry*'
  };
  var byCat = {}; K.forEach(function (c) { byCat[c.c] = c.i; });
  var sec = document.getElementById('kaart'), catsEl = document.getElementById('cats'), itemsEl = document.getElementById('items'), noteEl = document.getElementById('cat-note');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function toonCat(c) {
    [].forEach.call(catsEl.children, function (b) { b.setAttribute('aria-pressed', b.dataset.c === c ? 'true' : 'false'); });
    noteEl.textContent = notes[c] || '';
    var drank = c === 'Dranken';
    itemsEl.innerHTML = (byCat[c] || []).map(function (it) {
      var f = fotos[it.n], img = '';
      if (f) { var cut = f.slice(-1) === '*'; f = f.replace('*', ''); img = '<img class="item-img' + (cut ? ' cut' : '') + '" src="img/' + f + '.webp" alt="" loading="lazy" width="68" height="68">'; }
      var d = drank ? [] : it.d;
      return '<div class="item' + (img ? '' : ' noimg') + '">' + img +
        '<h3>' + esc(it.n) + (it.new ? '<span class="new">Nieuw</span>' : '') + '</h3>' +
        (it.p ? '<span class="item-p">€ ' + esc(it.p) + '</span>' : '<span class="item-p"></span>') +
        (d.length ? '<p class="item-d">' + d.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' : '') +
        '</div>';
    }).join('');
  }
  function toonGroep(g, cat) {
    sec.dataset.group = g;
    document.querySelectorAll('.group').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.g === g ? 'true' : 'false'); });
    catsEl.innerHTML = groepen[g].map(function (c) {
      return '<button type="button" class="cat" data-c="' + esc(c) + '" aria-pressed="false">' + esc(labels[c] || c) + '</button>';
    }).join('');
    toonCat(cat || groepen[g][0]);
  }
  document.querySelectorAll('.group').forEach(function (b) { b.addEventListener('click', function () { toonGroep(b.dataset.g); }); });
  catsEl.addEventListener('click', function (e) { var b = e.target.closest('.cat'); if (b) toonCat(b.dataset.c); });
  document.querySelectorAll('[data-goto]').forEach(function (a) { a.addEventListener('click', function () { toonGroep(a.dataset.goto, 'Maandbox'); }); });
  toonGroep('chinees');

  // maandbox-naam uit de kaart
  var mb = byCat['Maandbox'] && byCat['Maandbox'][0];
  if (mb) document.getElementById('maandnaam').textContent = mb.n;
})();

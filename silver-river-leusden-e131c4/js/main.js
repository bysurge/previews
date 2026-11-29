(function () {
  // mobiel menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('hoofdmenu');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { document.body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // menukaart opbouwen
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function render(id, data) {
    var box = document.getElementById(id);
    if (!box || !data) return;
    box.innerHTML = data.map(function (cat) {
      return '<details class="cat"' + (cat.open ? ' open' : '') + '><summary><span class="cat-t">' + esc(cat.t) + '</span>' +
        (cat.note ? '<span class="cat-n">' + esc(cat.note) + '</span>' : '') + '<span class="cat-c">' + cat.items.length + '</span></summary><ol class="dishes">' +
        cat.items.map(function (d) {
          return '<li><span class="no">' + esc(d[0]) + '</span><span class="dn"><b>' + esc(d[1]) + '</b>' + (d[2] ? '<small>' + esc(d[2]) + '</small>' : '') + '</span>' +
            (d[3] ? '<span class="pr">' + esc(d[3]) + '</span>' : '') + '</li>';
        }).join('') + '</ol></details>';
    }).join('');
  }
  render('kaart-ayce', window.SR_AYCE);
  render('kaart-afhaal', window.SR_AFHAAL);
  render('kaart-sushi', window.SR_SUSHI);

  // tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', on ? 'true' : 'false');
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });

  // vandaag: juiste prijsrij en openingstijd markeren
  var d = new Date().getDay(); // 0 = zo
  var groep = d === 2 ? 'di' : (d === 1 || d === 3) ? 'mawo' : 'dozo';
  var row = document.querySelector('[data-dag="' + groep + '"]');
  if (row) row.classList.add('is-vandaag');
  var days = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  [].forEach.call(document.querySelectorAll('[data-d="' + days[d] + '"]'), function (r) { r.classList.add('is-vandaag'); });
  var status = document.getElementById('vandaag');
  if (status) {
    var close = (d === 5 || d === 6) ? '22:30' : '22:00';
    status.textContent = d === 2 ? 'Vandaag (dinsdag) zijn we gesloten' : 'Vandaag open van 16:00 tot ' + close + ', keuken tot 21:30';
  }

  // formulier: voorbeeld, verstuurt niets
  var form = document.getElementById('res-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('res-msg').hidden = false;
  });
})();

(function () {
  // mobiel menu
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // open/gesloten + vandaag in tabel
  var tijden = { 0: [12, 21], 1: [16, 21], 2: [16, 21], 3: [16, 21], 4: [16, 21], 5: [12, 21], 6: [12, 21] };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#tijden tr[data-d="' + d + '"]');
  if (row) row.classList.add('vandaag');
  var el = document.getElementById('open-now'), t = tijden[d];
  if (el) {
    if (h >= t[0] && h < t[1]) { el.textContent = 'Nu open, vandaag tot 21:00'; el.classList.add('is-open'); }
    else if (h < t[0]) el.textContent = 'Vandaag open van ' + t[0] + ':00 tot 21:00';
    else { var m = tijden[(d + 1) % 7]; el.textContent = 'Nu gesloten, morgen open vanaf ' + m[0] + ':00'; }
  }

  // meeneemlijst
  var L = window.LIJST || [], tabs = document.getElementById('tabs'), out = document.getElementById('lijst-out');
  var zoek = document.getElementById('zoek'), note = document.getElementById('rijst-note');
  var cur = L.length ? L[0].id : null, lijstje = [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inLijst(nr) { return lijstje.some(function (x) { return x[0] === nr; }); }
  function itemHtml(it) {
    var on = inLijst(it[0]);
    return '<li class="item"><span class="nr">' + it[0] + '</span><span class="naam">' + esc(it[1]) +
      (it[2] ? '<small>' + esc(it[2]) + '</small>' : '') + '</span><span class="prijs">€ ' + it[3] + '</span>' +
      '<button type="button" class="plus' + (on ? ' on' : '') + '" data-nr="' + it[0] + '" aria-label="' + (on ? 'Haal ' : 'Zet ') + esc(it[1]) + (on ? ' van' : ' op') + ' uw lijstje">' + (on ? '✓' : '+') + '</button></li>';
  }
  function groepHtml(g, items) {
    return '<div class="groep"><h3>' + esc(g.t) + (g.rijst ? '<small>met witte rijst</small>' : '') + '</h3><ul class="items">' + items.map(itemHtml).join('') + '</ul></div>';
  }
  function render() {
    var q = (zoek.value || '').trim().toLowerCase(), html = '', rijst = false;
    if (q) {
      L.forEach(function (g) {
        var m = g.items.filter(function (it) { return String(it[0]) === q || (it[1] + ' ' + it[2]).toLowerCase().indexOf(q) > -1; });
        if (m.length) { html += groepHtml(g, m); if (g.rijst) rijst = true; }
      });
      if (!html) html = '<p class="leeg">Niets gevonden voor "' + esc(q) + '". Probeer een ander woord of nummer, of bel ons gerust.</p>';
    } else {
      L.forEach(function (g) { if (g.id === cur) { html = groepHtml(g, g.items); rijst = !!g.rijst; } });
    }
    out.innerHTML = html;
    note.hidden = !rijst;
    Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', !q && b.dataset.id === cur ? 'true' : 'false'); });
  }
  L.forEach(function (g) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.id = g.id; b.textContent = g.t;
    b.addEventListener('click', function () { cur = g.id; zoek.value = ''; render(); });
    tabs.appendChild(b);
  });
  zoek.addEventListener('input', render);

  var bestel = document.getElementById('bestel'), panel = document.getElementById('bestel-panel');
  var toggle = document.getElementById('bestel-toggle'), items = document.getElementById('bestel-items'), sum = document.getElementById('bestel-sum');
  function find(nr) { for (var i = 0; i < L.length; i++) for (var j = 0; j < L[i].items.length; j++) if (L[i].items[j][0] === nr) return L[i].items[j]; }
  function renderLijstje() {
    bestel.hidden = !lijstje.length;
    if (!lijstje.length) { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }
    var tot = 0;
    items.innerHTML = lijstje.map(function (it) {
      tot += parseFloat(it[3].replace(',', '.'));
      return '<li><span class="nr">' + it[0] + '</span><span>' + esc(it[1]) + '</span><span>€ ' + it[3] + '</span><button type="button" data-weg="' + it[0] + '" aria-label="Verwijder ' + esc(it[1]) + '">×</button></li>';
    }).join('');
    sum.textContent = lijstje.length + (lijstje.length === 1 ? ' gerecht' : ' gerechten') + ', ca. € ' + tot.toFixed(2).replace('.', ',');
  }
  out.addEventListener('click', function (e) {
    var b = e.target.closest('.plus'); if (!b) return;
    var nr = +b.dataset.nr;
    if (inLijst(nr)) lijstje = lijstje.filter(function (x) { return x[0] !== nr; });
    else lijstje.push(find(nr));
    render(); renderLijstje();
  });
  items.addEventListener('click', function (e) {
    var b = e.target.closest('[data-weg]'); if (!b) return;
    var nr = +b.dataset.weg;
    lijstje = lijstje.filter(function (x) { return x[0] !== nr; });
    render(); renderLijstje();
  });
  toggle.addEventListener('click', function () {
    var open = panel.hidden;
    panel.hidden = !open; toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  render();
})();

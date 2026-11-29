(function () {
  // Mobiel menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { document.body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Menukaart
  var data = window.JASMIJN_MENU || [];
  var tabs = document.getElementById('tabs');
  var board = document.getElementById('board');
  var q = document.getElementById('q');
  var count = document.getElementById('count');
  var current = 0;
  var pep = '<svg viewBox="0 0 16 20"><use href="#peper"/></svg>';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function row(it) {
    var heat = it[4] ? '<span class="pepers" title="' + (it[4] === 3 ? 'zeer pikant' : 'pittig') + '">' + new Array(it[4] + 1).join(pep) + '<span class="sr">' + (it[4] === 3 ? 'zeer pikant' : 'pittig') + '</span></span>' : '';
    return '<li><span class="nr">' + esc(it[0]) + '</span><span class="dish"><span class="dish-name">' + esc(it[1]) + heat + '</span>' +
      (it[2] ? '<span class="dish-desc">' + esc(it[2]) + '</span>' : '') + '</span><span class="pr">' + esc(it[3]) + '</span></li>';
  }
  function group(g, items) {
    return '<div class="grp"><h3>' + esc(g.name) + '</h3><ul>' + items.map(row).join('') + '</ul></div>';
  }
  data.forEach(function (t, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + i;
    b.setAttribute('aria-controls', 'board');
    b.textContent = t.tab;
    b.addEventListener('click', function () { current = i; q.value = ''; render(); });
    tabs.appendChild(b);
  });
  function render() {
    var term = q.value.trim().toLowerCase();
    [].forEach.call(tabs.children, function (b, i) {
      var sel = !term && i === current;
      b.setAttribute('aria-selected', sel ? 'true' : 'false');
      b.tabIndex = sel ? 0 : -1;
    });
    var html = '', n = 0;
    if (term) {
      data.forEach(function (t) {
        t.groups.forEach(function (g) {
          var hits = g.items.filter(function (it) { return (it[0] + ' ' + it[1] + ' ' + it[2]).toLowerCase().indexOf(term) > -1; });
          n += hits.length;
          if (hits.length) html += group(g, hits);
        });
      });
      count.textContent = n ? n + (n === 1 ? ' gerecht gevonden' : ' gerechten gevonden') : 'Geen gerecht gevonden voor "' + q.value + '". Probeer een nummer of een ander woord.';
    } else {
      data[current].groups.forEach(function (g) { html += group(g, g.items); });
      count.textContent = '';
    }
    board.innerHTML = html;
  }
  q.addEventListener('input', render);
  render();

  // Spaarkaart: 30 vakjes
  var st = document.getElementById('stempels');
  var s = '';
  for (var i = 1; i <= 30; i++) s += '<span class="vak' + (i <= 11 ? ' vol' : '') + '"><em>' + i + '</em></span>';
  st.innerHTML = s;

  // Openingstijden: vandaag markeren
  var d = new Date().getDay();
  [].forEach.call(document.querySelectorAll('#hours > div'), function (row) {
    if (row.getAttribute('data-days').split(',').indexOf(String(d)) > -1) row.classList.add('today');
  });
})();

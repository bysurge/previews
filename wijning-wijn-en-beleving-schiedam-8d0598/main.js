(function () {
  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
    if (open) top.classList.add('solid'); else onScroll();
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  // tabs (main + wine sub tabs)
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = Array.prototype.filter.call(list.children, function (b) { return b.getAttribute('role') === 'tab'; });
    function sel(t) {
      tabs.forEach(function (b) {
        var on = b === t;
        b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(b); });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (k) { var n = tabs[(i + k + tabs.length) % tabs.length]; sel(n); n.focus(); }
      });
    });
  });

  // open today
  var H = { 0: [16, 22], 3: [16, 22], 4: [16, 22], 5: [16, 24], 6: [16, 24] };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#hours tr[data-d="' + d + '"]'); if (row) row.classList.add('now');
  var t = document.getElementById('today'), fmt = function (x) { return (x === 24 ? '00' : x) + ':00'; };
  if (H[d]) {
    if (h < H[d][0]) t.innerHTML = 'Vandaag open van <b>' + fmt(H[d][0]) + ' tot ' + fmt(H[d][1]) + '</b>';
    else if (h < H[d][1]) t.innerHTML = 'Nu open, tot <b>' + fmt(H[d][1]) + '</b>';
    else t.textContent = 'Voor vandaag gesloten. Woensdag t/m zondag open vanaf 16:00.';
  } else t.textContent = 'Maandag en dinsdag gesloten. Woensdag t/m zondag open vanaf 16:00.';

  var f = document.getElementById('nform');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('formmsg').textContent = 'Dit is een voorbeeld: er is niets verstuurd.';
  });
})();

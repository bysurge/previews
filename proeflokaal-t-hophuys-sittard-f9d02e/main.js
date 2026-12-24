(function () {
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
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

  // regular opening hours (hours as decimal; 25 = 01:00 next day)
  var H = { 4: [12, 23], 5: [12, 25], 6: [12, 25], 0: [14, 19] };
  var fmt = function (x) { x = x % 24; return (x < 10 ? '0' : '') + x + ':00'; };
  var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('#hours tr[data-d="' + d + '"]'); if (row) row.classList.add('now');
  var t = document.getElementById('today'), y = (d + 6) % 7;
  if (H[y] && H[y][1] > 24 && h < H[y][1] - 24) t.innerHTML = 'Nu open, tot <b>' + fmt(H[y][1]) + '</b>';
  else if (H[d] && h < H[d][0]) t.innerHTML = 'Vandaag open van <b>' + fmt(H[d][0]) + ' tot ' + fmt(H[d][1]) + '</b>';
  else if (H[d] && h < H[d][1]) t.innerHTML = 'Nu open, tot <b>' + fmt(H[d][1]) + '</b>';
  else t.textContent = 'Open van donderdag tot en met zondag.';

  document.getElementById('cform').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('formmsg').textContent = 'Dit is een voorbeeld: er is niets verstuurd.';
  });
})();

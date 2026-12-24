(function () {
  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('is-solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var btn = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    menu.classList.toggle('is-open', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); }
  });

  // Opening hours: [open, close] in minutes after midnight; close past midnight counts on.
  var H = { 0: [960, 1260], 1: null, 2: null, 3: [960, 1320], 4: [960, 1500], 5: [960, 1500], 6: [960, 1500] };
  var fmt = function (m) { m = m % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };
  var now = new Date(), day = now.getDay(), min = now.getHours() * 60 + now.getMinutes();
  var row = document.querySelector('#hours [data-day="' + day + '"]');
  if (row) row.classList.add('is-today');

  var el = document.getElementById('today');
  var prev = H[(day + 6) % 7], t = H[day], msg;
  if (prev && prev[1] > 1440 && min < prev[1] - 1440) msg = '<strong>Nu open</strong>, tot ' + fmt(prev[1]) + ' uur.';
  else if (t && min >= t[0] && min < t[1]) msg = '<strong>Nu open</strong>, vandaag tot ' + fmt(t[1]) + ' uur.';
  else if (t && min < t[0]) msg = '<strong>Vandaag open</strong> van ' + fmt(t[0]) + ' tot ' + fmt(t[1]) + ' uur.';
  else {
    var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
    for (var i = 1; i <= 7; i++) { var d = (day + i) % 7; if (H[d]) { msg = '<strong>Nu gesloten.</strong> We zijn weer open ' + (i === 1 ? 'morgen' : names[d]) + ' vanaf ' + fmt(H[d][0]) + ' uur.'; break; } }
  }
  if (el && msg) el.innerHTML = msg;
})();

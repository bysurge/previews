(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      burger.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }

  // Openingstijden: vandaag markeren en een korte status in de hero.
  var hours = { 0: [15, 24], 1: null, 2: null, 3: [17, 24], 4: [15, 24], 5: [15, 24], 6: [15, 24] };
  var names = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var now = new Date();
  var d = now.getDay();
  var h = now.getHours() + now.getMinutes() / 60;
  var row = document.querySelector('.hours tr[data-d="' + d + '"]');
  if (row) row.classList.add('now');
  var el = document.getElementById('today');
  if (!el) return;
  var t = hours[d];
  if (t && h >= t[0] && h < t[1]) {
    el.innerHTML = '<strong>Nu open</strong>, vandaag tot 00:00.';
  } else if (t && h < t[0]) {
    el.innerHTML = 'Vandaag open vanaf <strong>' + t[0] + ':00</strong> tot 00:00.';
  } else {
    for (var i = 1; i <= 7; i++) {
      var nd = (d + i) % 7;
      if (hours[nd]) { el.innerHTML = 'Nu gesloten. ' + (i === 1 ? 'Morgen' : names[nd].charAt(0).toUpperCase() + names[nd].slice(1)) + ' weer open vanaf <strong>' + hours[nd][0] + ':00</strong>.'; break; }
    }
  }
})();

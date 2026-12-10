(function () {
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  // beer tabs
  var tabs = document.querySelectorAll('.tabs [role=tab]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', on ? 'true' : 'false');
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });

  // today
  var d = new Date().getDay();
  var row = document.querySelector('#hours tr[data-d="' + d + '"]');
  if (row) {
    row.classList.add('today');
    var extra = d === 2 ? ' Vanavond om 20.30 uur jamsessie.' : d === 0 ? ' Vanmiddag om 15.30 uur live muziek.' : '';
    document.getElementById('now').innerHTML = 'Vandaag open: <b>' + row.children[1].textContent.replace(' - ', ' tot ') + ' uur</b>.' + extra;
  }

  // demo forms
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.querySelector('.msg').classList.add('show');
    });
  });
})();

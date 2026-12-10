(function () {
  // Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // Hero slideshow (slow crossfade, off for reduced motion)
  var slides = document.querySelectorAll('.hero-slides img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 6000);
  }

  // Open today (Dutch time)
  try {
    var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Amsterdam' }));
    var dow = now.getDay(), d = now.getDate(), m = now.getMonth() + 1, mins = now.getHours() * 60 + now.getMinutes();
    var el = document.getElementById('today'), box = el.parentNode, txt;
    var holiday = (m === 12 && (d === 24 || d === 31)) || (m === 1 && d === 1);
    if (holiday) { txt = 'Vandaag gesloten'; box.classList.add('closed'); }
    else if (dow === 2) { txt = 'Dinsdag rustdag, morgen weer open vanaf 10.00'; box.classList.add('closed'); }
    else if (mins < 600) { txt = 'Vandaag open van 10.00 tot 21.00'; }
    else if (mins < 1200) { txt = 'Nu open, binnenlopen kan tot 20.00'; }
    else if (mins < 1260) { txt = 'Nu open tot 21.00, de keuken is dicht'; }
    else {
      var tomorrowShut = (m === 12 && (d === 23 || d === 30)) || (m === 12 && d === 31);
      txt = tomorrowShut ? 'Nu gesloten' : 'Nu gesloten, ' + (dow === 1 ? 'woensdag' : 'morgen') + ' weer open vanaf 10.00';
      box.classList.add('closed');
    }
    el.textContent = txt;
    var rows = document.querySelectorAll('.hours tr');
    var idx = (dow + 6) % 7; // monday = 0
    if (rows[idx]) rows[idx].classList.add('is-today');
  } catch (e) {}

  // Demo-only actions
  var demoMsg = document.getElementById('demo-msg');
  document.querySelectorAll('[data-demo]').forEach(function (b) {
    b.addEventListener('click', function () { demoMsg.hidden = false; });
  });
  var form = document.getElementById('groepsform');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

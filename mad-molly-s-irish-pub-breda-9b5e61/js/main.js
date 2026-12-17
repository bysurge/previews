(function () {
  // Menu on phones
  var toggle = document.querySelector('.top__toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Hero photos crossfade
  var imgs = document.querySelectorAll('.hero__photos img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (imgs.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      imgs[i].classList.remove('is-on');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('is-on');
    }, 5500);
  }

  // Opening hours: opening hour per weekday (0 = Sunday); always open until 2am
  var opens = { 0: 13, 1: 17, 2: 17, 3: 17, 4: 17, 5: 15, 6: 13 };
  var now;
  try {
    now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Amsterdam' }));
  } catch (e) { now = new Date(); }
  var day = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  var status = document.getElementById('status');
  var label = function (x) { return x > 12 ? (x - 12) + 'pm' : x + 'am'; };
  if (h < 2) {
    status.textContent = 'Open now, until 2am';
    status.classList.add('is-open');
  } else if (h >= opens[day]) {
    status.textContent = 'Open now, until 2am';
    status.classList.add('is-open');
  } else {
    status.textContent = 'Open today from ' + label(opens[day]) + ' until 2am';
  }
  document.querySelectorAll('.hours tr').forEach(function (tr) {
    if (tr.dataset.days.split(',').indexOf(String(day)) > -1) tr.classList.add('is-today');
  });

  // Preview form: sends nothing
  var form = document.getElementById('contact');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-note').hidden = false;
  });
})();

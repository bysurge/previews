// Brasserie Roezemoes preview: menu toggle, hero slideshow, menu tabs, demo form.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Slideshow
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var dotsBox = document.querySelector('.dots');
  var cur = 0, timer;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dots = slides.map(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Foto ' + (i + 1));
    b.setAttribute('aria-current', i === 0 ? 'true' : 'false');
    b.addEventListener('click', function () { show(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });
  function show(i) {
    slides[cur].classList.remove('is-on'); dots[cur].setAttribute('aria-current', 'false');
    cur = i;
    slides[cur].classList.add('is-on'); dots[cur].setAttribute('aria-current', 'true');
  }
  function restart() {
    clearInterval(timer);
    if (!reduce) timer = setInterval(function () { show((cur + 1) % slides.length); }, 5500);
  }
  restart();

  // Menu tabs
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });

  // Demo form: never sends anything
  var form = document.getElementById('reserveer-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = form.querySelector('.form-msg');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-msg';
      msg.setAttribute('role', 'status');
      form.appendChild(msg);
    }
    msg.textContent = 'Dit is een voorbeeld: er is niets verstuurd. Op de echte site komt je aanvraag hier bij Roezemoes binnen.';
  });
})();

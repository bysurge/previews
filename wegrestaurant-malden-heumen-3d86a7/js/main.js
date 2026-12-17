(function () {
  // mobile menu
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }

  // menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var next = tabs[(i + d + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });

  // hero photos
  var slides = document.querySelectorAll('.hero-photo .slide');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var cur = 0;
    setInterval(function () {
      slides[cur].classList.remove('is-on');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-on');
    }, 6000);
  }

  // open now? (ma-vr 5-23, za 6-21, zo 10-21)
  var hours = { 0: [10, 21], 1: [5, 23], 2: [5, 23], 3: [5, 23], 4: [5, 23], 5: [5, 23], 6: [6, 21] };
  var now = new Date();
  var day = now.getDay();
  var h = now.getHours() + now.getMinutes() / 60;
  var st = document.querySelector('[data-status]');
  if (st) {
    var span = hours[day];
    if (h >= span[0] && h < span[1]) {
      st.textContent = 'Nu open, tot ' + span[1] + ':00 uur';
      st.classList.add('open');
    } else {
      var nd = h < span[0] ? day : (day + 1) % 7;
      var label = nd === day ? 'vandaag' : 'morgen';
      st.textContent = 'Nu gesloten, ' + label + ' weer open vanaf ' + ('0' + hours[nd][0]).slice(-2) + ':00 uur';
      st.classList.add('closed');
    }
  }
  document.querySelectorAll('[data-days]').forEach(function (tr) {
    if (tr.getAttribute('data-days').split(',').indexOf(String(day)) > -1) tr.classList.add('today');
  });

  // demo form
  var form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-msg').hidden = false;
    });
  }
})();

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nav
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  // hero slides
  var wrap = document.getElementById('slides');
  var imgs = wrap.querySelectorAll('img');
  var dots = wrap.querySelector('.dots');
  var cur = 0, timer;
  imgs.forEach(function (img, i) {
    var b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Foto ' + (i + 1));
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.addEventListener('click', function () { show(i); restart(); });
    dots.appendChild(b);
  });
  function show(i) {
    imgs[cur].classList.remove('on'); dots.children[cur].setAttribute('aria-selected', 'false');
    cur = i;
    imgs[cur].classList.add('on'); dots.children[cur].setAttribute('aria-selected', 'true');
  }
  function restart() {
    clearInterval(timer);
    if (!reduce) timer = setInterval(function () { show((cur + 1) % imgs.length); }, 5500);
  }
  restart();

  // menu tabs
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
    row.classList.add('now');
    var txt = row.children[1].textContent.replace('*', '');
    document.getElementById('today').innerHTML = (d === 1 || d === 2)
      ? 'Vandaag gesloten. Woensdag zijn we er weer vanaf <b>10.00 uur</b>.'
      : 'Vandaag open: <b>' + txt + '</b>';
  }

  // reservation demo
  var rb = document.getElementById('resBtn');
  rb.addEventListener('click', function () { document.getElementById('resMsg').classList.add('show'); });
})();

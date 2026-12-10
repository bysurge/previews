(function () {
  // Header vast na scrollen + mobiele reserveerknop
  var top = document.querySelector('.top');
  var cta = document.querySelector('.mobiel-cta');
  var res = document.getElementById('reserveren');
  function opScroll() {
    var y = window.scrollY;
    top.classList.toggle('vast', y > 40);
    if (cta) {
      var r = res.getBoundingClientRect();
      var bijRes = r.top < window.innerHeight && r.bottom > 0;
      cta.classList.toggle('zichtbaar', y > window.innerHeight * 0.6 && !bijRes);
    }
  }
  window.addEventListener('scroll', opScroll, { passive: true });
  opScroll();

  // Mobiel menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('hoofdnav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  });

  // Prijzen + vleeskeuze
  var prijzen = document.querySelectorAll('.prijs[data-basis]');
  function euro(n) { return '€ ' + n.toFixed(2).replace('.', ','); }
  function zetPrijzen(meer, flits) {
    prijzen.forEach(function (p) {
      var vast = p.closest('.vast');
      var nieuw = parseFloat(p.dataset.basis) + (vast ? 0 : meer);
      var tekst = euro(nieuw);
      if (p.textContent !== tekst) {
        p.textContent = tekst;
        if (flits) { p.classList.add('flits'); setTimeout(function () { p.classList.remove('flits'); }, 700); }
      }
    });
  }
  zetPrijzen(0, false);
  var knoppen = document.querySelectorAll('.vk');
  var gekozen = document.getElementById('gekozen-vlees');
  knoppen.forEach(function (k) {
    k.addEventListener('click', function () {
      knoppen.forEach(function (b) { b.setAttribute('aria-pressed', String(b === k)); });
      gekozen.textContent = k.dataset.naam;
      zetPrijzen(parseFloat(k.dataset.meer), true);
    });
  });

  // Tabs menukaart
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function kies(tab) {
    tabs.forEach(function (t) {
      var aan = t === tab;
      t.setAttribute('aria-selected', String(aan));
      t.tabIndex = aan ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !aan;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { kies(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      kies(n); n.focus(); e.preventDefault();
    });
  });

  // Openingstijden: vandaag markeren + status in hero
  var uren = { 0: [16, 21.5], 1: null, 2: [16, 22], 3: [16, 22], 4: [16, 22], 5: [16, 22], 6: [16, 22] };
  var nu = new Date();
  var dag = nu.getDay();
  var rij = document.querySelector('.tijden tr[data-dag="' + dag + '"]');
  if (rij) rij.classList.add('vandaag');
  var st = document.getElementById('open-status');
  var u = uren[dag];
  var t = nu.getHours() + nu.getMinutes() / 60;
  function fmt(h) { var m = Math.round((h % 1) * 60); return Math.floor(h) + '.' + (m < 10 ? '0' : '') + m; }
  if (u && t >= u[0] && t < u[1]) { st.textContent = 'Nu open tot ' + fmt(u[1]); st.classList.add('is-open'); }
  else if (u && t < u[0]) { st.textContent = 'Vandaag open vanaf ' + fmt(u[0]) + ', tot ' + fmt(u[1]); }
  else { st.textContent = 'Dinsdag t/m zondag open vanaf 16.00, maandag gesloten'; }

  // Reserveerformulier: voorbeeld, verstuurt niets
  var form = document.querySelector('.res-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.res-melding').hidden = false;
  });
  var datum = form.querySelector('input[type=date]');
  if (datum) { var d = new Date(); datum.min = d.toISOString().slice(0, 10); }
})();

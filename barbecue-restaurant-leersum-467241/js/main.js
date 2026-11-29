(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { document.body.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  // vandaag: open of dicht (feestdagen niet meegerekend)
  var hours = { 0: [630, 1260], 4: [960, 1350], 5: [960, 1350], 6: [900, 1440] };
  var d = new Date(), day = d.getDay(), m = d.getHours() * 60 + d.getMinutes();
  var t = document.getElementById('today');
  function hm(x) { var h = Math.floor(x / 60) % 24, mm = x % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  var h = hours[day];
  if (!h) { t.textContent = 'Vandaag gesloten. Donderdag t/m zondag bent u welkom, buffet vanaf 17:00'; t.classList.add('closed'); }
  else if (m < h[0]) { t.textContent = 'Vandaag open van ' + hm(h[0]) + ' tot ' + hm(h[1]) + ', buffet vanaf 17:00'; }
  else if (m < h[1]) { t.textContent = 'Nu open, tot ' + hm(h[1]); }
  else { t.textContent = 'Nu gesloten. Donderdag t/m zondag bent u welkom, buffet vanaf 17:00'; t.classList.add('closed'); }
  [].forEach.call(document.querySelectorAll('#hours [data-d]'), function (row) {
    if (row.getAttribute('data-d').split(' ').indexOf(String(day)) > -1) row.classList.add('now');
  });
})();

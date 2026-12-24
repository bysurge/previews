(function () {
  var knop = document.querySelector('.menu-knop');
  var nav = document.getElementById('hoofdmenu');
  knop.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
    knop.textContent = open ? 'Sluiten' : 'Menu';
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); knop.textContent = 'Menu'; }
  });

  // openingstijden: [open, dicht] in minuten; dicht na middernacht = >1440
  var tijden = { 0: [840, 1320], 1: null, 2: [960, 1440], 3: [960, 1440], 4: [960, 1500], 5: [960, 1560], 6: [960, 1560] };
  function fmt(m) { m = m % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); }
  var nu = new Date(), dag = nu.getDay(), min = nu.getHours() * 60 + nu.getMinutes();
  var rij = document.querySelector('#tijden tr[data-dag="' + dag + '"]');
  if (rij) rij.classList.add('vandaag');
  var tekst = '';
  var gisteren = tijden[(dag + 6) % 7];
  if (gisteren && gisteren[1] > 1440 && min < gisteren[1] - 1440) {
    tekst = '<b>Nu open</b>, tot ' + fmt(gisteren[1]) + ' uur';
  } else if (tijden[dag] && min >= tijden[dag][0] && min < tijden[dag][1]) {
    tekst = '<b>Nu open</b>, vandaag tot ' + fmt(tijden[dag][1]) + ' uur';
  } else if (tijden[dag] && min < tijden[dag][0]) {
    tekst = 'Vandaag open vanaf <b>' + fmt(tijden[dag][0]) + ' uur</b>';
  } else {
    var d = (dag + 1) % 7;
    while (!tijden[d]) d = (d + 1) % 7;
    var namen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
    tekst = (d === (dag + 1) % 7 ? 'Morgen' : 'Weer open op ' + namen[d]) + ' vanaf <b>' + fmt(tijden[d][0]) + ' uur</b>';
  }
  document.getElementById('nu-open').innerHTML = tekst;

  var form = document.getElementById('aanvraag');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('melding').hidden = false;
  });
})();

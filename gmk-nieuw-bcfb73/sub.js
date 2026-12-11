// Mobiel menu + offerteformulier (opent een ingevulde e-mail naar GMK; later te vervangen door een formulierdienst).
(function () {
  var b = document.getElementById('menuBtn'), m = document.getElementById('mmenu'), nav = document.getElementById('nav');
  if (b && m) b.addEventListener('click', function () {
    var open = m.hidden; m.hidden = !open; b.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
  });
  var f = document.getElementById('form');
  if (!f) return;
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var n = document.getElementById('note'), req = f.querySelectorAll('[required]'), leeg = [];
    for (var i = 0; i < req.length; i++) { var x = req[i], l = !x.value.trim(); x.classList.toggle('err', l); if (l) leeg.push(x); }
    if (leeg.length) { n.textContent = 'Vul uw naam, e-mailadres en vraag in.'; n.className = 'note bad'; leeg[0].focus(); return; }
    var v = function (k) { var el = f.elements[k]; return el ? (el.value || '').trim() : ''; };
    var soort = (f.querySelector('input[name="soort"]:checked') || {}).value || 'Aanvraag';
    var body = 'Naam: ' + v('naam') + '\nPlaats: ' + v('plaats') + '\nE-mail: ' + v('email') + '\nTelefoon: ' + v('tel') + '\n\n' + v('bericht');
    location.href = 'mailto:info@dakonderhoudgmk.nl?subject=' + encodeURIComponent(soort + ' via de website') + '&body=' + encodeURIComponent(body);
    n.textContent = 'Uw e-mailprogramma opent met uw aanvraag. Komt er niets? Bel of app ons op 06 29 34 57 77.'; n.className = 'note ok';
  });
})();

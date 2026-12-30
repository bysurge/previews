// Mobiel menu + offerteformulier (verstuurt via aanvraag.php op de server van GMK).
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
    if (!f.elements.email.checkValidity()) { f.elements.email.classList.add('err'); n.textContent = 'Controleer uw e-mailadres.'; n.className = 'note bad'; f.elements.email.focus(); return; }
    if (!window.FORM_URL) { n.textContent = 'Dit is de voorbeeldversie: het formulier verstuurt hier nog niets.'; n.className = 'note ok'; return; }
    var knop = f.querySelector('button[type="submit"]'), bel = 'Bel of app ons op 06 29 34 57 77.';
    var fout = { land: 'Het formulier werkt alleen vanuit Nederland. ' + bel, vaak: 'U heeft al een paar aanvragen gestuurd. ' + bel, invoer: 'Controleer uw naam, e-mailadres en vraag.' };
    var klaar = function (goed, tekst) { knop.disabled = false; n.textContent = tekst; n.className = goed ? 'note ok' : 'note bad'; };
    knop.disabled = true; n.textContent = 'Uw aanvraag wordt verstuurd...'; n.className = 'note';
    fetch(window.FORM_URL, { method: 'POST', body: new FormData(f) }).then(function (r) { return r.json(); }).then(function (r) {
      if (r.ok) f.reset();
      klaar(r.ok, r.ok ? 'Bedankt! Uw aanvraag is verstuurd. We nemen zo snel mogelijk contact met u op.' : fout[r.reden] || 'Versturen is niet gelukt. ' + bel);
    }).catch(function () { klaar(false, 'Versturen is niet gelukt. ' + bel); });
  });
})();

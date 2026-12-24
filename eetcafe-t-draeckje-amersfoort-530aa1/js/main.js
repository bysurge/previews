// Formulier: voorbeeld, verstuurt niets
(function () {
  var f = document.getElementById('formulier');
  var m = document.getElementById('form-melding');
  if (!f || !m) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    m.hidden = false;
    m.focus && m.focus();
  });
})();

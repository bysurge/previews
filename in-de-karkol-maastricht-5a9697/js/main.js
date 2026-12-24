(function(){
  // menu
  var knop = document.querySelector('.menuknop'), nav = document.getElementById('nav');
  knop.addEventListener('click', function(){
    var o = nav.classList.toggle('open'); knop.setAttribute('aria-expanded', o);
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click', function(){nav.classList.remove('open'); knop.setAttribute('aria-expanded', false);});});

  // vandaag open: ma-wo 12-24, do-zo 12-02
  var nu = new Date(), d = nu.getDay();
  var rij = document.querySelector('#tijden tr[data-d="'+d+'"]');
  if (rij) rij.classList.add('vandaag');
})();

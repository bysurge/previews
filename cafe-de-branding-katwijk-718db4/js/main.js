(function () {
  var b = document.querySelector('.burger'), n = document.getElementById('menu');
  if (b && n) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      b.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
      document.body.classList.toggle('nav-open', !open);
    });
    n.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { b.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); }
    });
  }
  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('vast', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

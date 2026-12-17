(function(){
  var top=document.querySelector('.top'), btn=document.querySelector('.menu-btn'), nav=document.getElementById('nav');
  function onScroll(){ top.classList.toggle('solid', window.scrollY>60); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  btn.addEventListener('click', function(){
    var open = btn.getAttribute('aria-expanded')!=='true';
    btn.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', function(e){
    if(e.target.tagName==='A'){ btn.setAttribute('aria-expanded','false'); nav.classList.remove('open'); document.body.style.overflow=''; }
  });
  var form=document.getElementById('form');
  form.addEventListener('submit', function(e){ e.preventDefault(); form.querySelector('.form-msg').hidden=false; });
})();

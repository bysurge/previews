(function(){
  var burger=document.querySelector('.burger'), nav=document.getElementById('nav');
  burger.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');});});

  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){
    tabs.forEach(function(b){
      var on=b===t; b.setAttribute('aria-selected',on?'true':'false'); b.tabIndex=on?0:-1;
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t);});
    t.addEventListener('keydown',function(e){
      var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!d)return;
      var n=tabs[(i+d+tabs.length)%tabs.length]; select(n); n.focus();
    });
  });

  var slides=document.querySelectorAll('.slide'), k=0;
  if(slides.length>1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(function(){slides[k].classList.remove('is-on');k=(k+1)%slides.length;slides[k].classList.add('is-on');},5500);
  }
})();

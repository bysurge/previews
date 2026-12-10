(function(){
  // mobile menu
  var burger=document.querySelector('.burger');
  burger.addEventListener('click',function(){
    var open=document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded',open?'true':'false');
  });
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){
    document.body.classList.remove('nav-open');burger.setAttribute('aria-expanded','false');
  });});

  // menu tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){
    tabs.forEach(function(o){
      var on=o===t;o.setAttribute('aria-selected',on?'true':'false');o.tabIndex=on?0:-1;
      document.getElementById(o.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t);});
    t.addEventListener('keydown',function(e){
      var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!n)return;
      var x=tabs[(i+n+tabs.length)%tabs.length];select(x);x.focus();e.preventDefault();
    });
  });

  // today in opening hours
  var d=new Date().getDay();
  document.querySelectorAll('.hours [data-days]').forEach(function(r){
    if(r.getAttribute('data-days').split(',').indexOf(String(d))>-1)r.classList.add('today');
  });

  // hero slideshow
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slides=document.querySelectorAll('.hero-slides img'),k=0;
  if(!reduce&&slides.length>1){setInterval(function(){
    slides[k].classList.remove('on');k=(k+1)%slides.length;slides[k].classList.add('on');
  },5500);}
})();

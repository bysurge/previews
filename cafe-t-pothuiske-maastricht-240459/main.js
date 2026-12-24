(function(){
  var top=document.getElementById('top');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40);}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  var tog=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
  tog.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    tog.setAttribute('aria-expanded',open?'true':'false');
    tog.textContent=open?'Sluiten':'Menu';
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){nav.classList.remove('open');tog.setAttribute('aria-expanded','false');tog.textContent='Menu';}
  });

  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){
    tabs.forEach(function(b){
      var on=b===t;
      b.setAttribute('aria-selected',on?'true':'false');
      b.tabIndex=on?0:-1;
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){select(b);});
    b.addEventListener('keydown',function(e){
      var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(!d)return;
      var n=tabs[(i+d+tabs.length)%tabs.length];select(n);n.focus();
    });
  });
})();

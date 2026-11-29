(function(){
  var top=document.getElementById('top'),burger=document.getElementById('burger'),nav=document.getElementById('nav');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40||nav.classList.contains('open'));}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  function setMenu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');document.body.style.overflow=open?'hidden':'';onScroll();}
  burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open'))setMenu(false);});

  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});}
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){select(b);});
    b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var n=tabs[(i+d+tabs.length)%tabs.length];select(n);n.focus();});
  });

  var slides=[].slice.call(document.querySelectorAll('.hero-slides img'));
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(slides.length>1&&!reduce){var k=0;setInterval(function(){slides[k].classList.remove('on');k=(k+1)%slides.length;slides[k].classList.add('on');},6000);}

  var form=document.getElementById('ask');
  form.addEventListener('submit',function(e){e.preventDefault();document.getElementById('form-msg').hidden=false;});
})();

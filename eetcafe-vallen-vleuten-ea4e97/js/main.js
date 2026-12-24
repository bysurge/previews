(function(){
  var top=document.querySelector('.top');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var tgl=document.querySelector('.menu-toggle'),nav=document.getElementById('hoofdmenu');
  tgl.addEventListener('click',function(){
    var open=tgl.getAttribute('aria-expanded')!=='true';
    tgl.setAttribute('aria-expanded',String(open));
    tgl.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
    nav.classList.toggle('open',open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){tgl.setAttribute('aria-expanded','false');nav.classList.remove('open');}
  });

  // today's opening hours
  var d=new Date().getDay();
  var close={0:'20.00',1:'20.00',2:'00.00',3:'00.00',4:'00.00',5:'01.00',6:'01.00'}[d];
  var t=document.getElementById('vandaag');
  if(t)t.textContent='Vandaag open van 14.00 tot '+close+' uur';
  var row=document.querySelector('.hours tr[data-d="'+d+'"]');
  if(row)row.classList.add('today');

  // gentle hero slideshow
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(slides.length>1&&!reduce){
    var i=0;
    setInterval(function(){slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on');},5500);
  }
})();

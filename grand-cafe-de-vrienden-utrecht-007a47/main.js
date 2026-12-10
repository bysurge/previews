(function(){
  var top=document.querySelector('.top'), burger=document.querySelector('.burger'), nav=document.getElementById('menu');
  function onScroll(){top.classList.toggle('is-solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  burger.addEventListener('click',function(){
    var open=burger.getAttribute('aria-expanded')!=='true';
    burger.setAttribute('aria-expanded',open); nav.classList.toggle('is-open',open);
    burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');nav.classList.remove('is-open');});});

  var slides=document.querySelectorAll('.hero__slides img'), i=0;
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && slides.length>1){
    setInterval(function(){slides[i].classList.remove('is-on');i=(i+1)%slides.length;slides[i].classList.add('is-on');},5500);
  }

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){
    tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
  }
  tabs.forEach(function(t,n){
    t.addEventListener('click',function(){select(t);});
    t.addEventListener('keydown',function(e){
      var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!k)return;
      var nt=tabs[(n+k+tabs.length)%tabs.length]; select(nt); nt.focus();
    });
  });

  // demo forms
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.form-msg').hidden=false;});
  });

  // today (night counts until 06:00 as the previous evening)
  var now=new Date(); var d=now.getDay(); if(now.getHours()<6) d=(d+6)%7;
  var row=document.querySelector('.tijden tr[data-d="'+d+'"]'); if(row) row.classList.add('is-today');
  var card=document.querySelector('.week li[data-d="'+d+'"]'); if(card) card.classList.add('is-today');
  var open={3:'23.00',4:'23.00',5:'22.00',6:'22.00',0:'22.00'}, el=document.getElementById('open');
  el.textContent = open[d] ? 'Vanavond open vanaf '+open[d]+' uur' : 'Vandaag gesloten, wo t/m zo open';
})();

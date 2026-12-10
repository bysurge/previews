(function(){
  var top=document.querySelector('.top'), burger=document.querySelector('.burger'), nav=document.getElementById('menu');
  function onScroll(){top.classList.toggle('is-solid', window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  burger.addEventListener('click',function(){
    var open=burger.getAttribute('aria-expanded')!=='true';
    burger.setAttribute('aria-expanded',open); nav.classList.toggle('is-open',open);
    burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');nav.classList.remove('is-open');});});

  // hero slideshow
  var slides=document.querySelectorAll('.hero__slides img'), i=0;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && slides.length>1){
    setInterval(function(){slides[i].classList.remove('is-on'); i=(i+1)%slides.length; slides[i].classList.add('is-on');},5500);
  }

  // open now + today in the table
  var hours={0:null,1:null,2:[16,25],3:[16,25],4:[15,28],5:[15,28],6:[15,28]};
  var now=new Date(), d=now.getDay(), h=now.getHours()+now.getMinutes()/60, open=false;
  var t=hours[d]; if(t && h>=t[0]) open=true;
  var prev=hours[(d+6)%7]; if(prev && h+24<prev[1]) open=true;
  var row=document.querySelector('.tijden tr[data-d="'+d+'"]'); if(row) row.classList.add('is-today');
  var el=document.getElementById('nu'), txt=document.getElementById('nu-tekst');
  if(open){txt.textContent='Nu open';}
  else{el.classList.add('is-closed'); txt.textContent= t ? 'Vandaag open vanaf '+t[0]+':00' : 'Vandaag gesloten, di t/m za open';}
})();

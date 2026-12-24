(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('nav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Menu sluiten':'Menu openen');});
  n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false');});});

  var tabs=[].slice.call(document.querySelectorAll('.mtabs [role=tab]'));
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(t);});
    t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var nx=tabs[(i+k+tabs.length)%tabs.length];sel(nx);nx.focus();}});
  });

  // slideshow
  var imgs=document.querySelectorAll('.slides img'),k=0;
  if(imgs.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(function(){imgs[k].classList.remove('on');k=(k+1)%imgs.length;imgs[k].classList.add('on');},6000);
  }

  // hours
  var now=new Date(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60;
  var row=document.querySelector('#hours tr[data-d="'+d+'"]');if(row)row.classList.add('today');
  var close=d===0?0:(d===6?18:17),el=document.getElementById('open-now');
  if(d!==0&&h>=10&&h<close){el.classList.add('is-open');el.textContent='Nu open, vandaag tot '+close+'.00 uur';}
  else if(d!==0&&h<10){el.textContent='Vandaag open van 10.00 tot '+close+'.00 uur';}

  var f=document.getElementById('news');
  f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('news-msg').hidden=false;});
})();

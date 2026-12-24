(function(){
  var top=document.getElementById('top'), btn=document.querySelector('.menu-btn'), nav=document.getElementById('nav');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  btn.addEventListener('click',function(){
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',String(!open));
    btn.setAttribute('aria-label',open?'Menu openen':'Menu sluiten');
    nav.classList.toggle('open',!open);top.classList.toggle('menu-open',!open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){btn.setAttribute('aria-expanded','false');nav.classList.remove('open');top.classList.remove('menu-open');}
  });
  // elke dag 12:00-02:00
  var now=new Date(), h=now.getHours(), d=now.getDay(), st=document.getElementById('status');
  if(h>=12||h<2){st.textContent='Nu open tot 02:00';}
  else{st.textContent='Vandaag open vanaf 12:00 tot 02:00';}
  var row=document.querySelector('#hours tr[data-day="'+(h<2?(d+6)%7:d)+'"]');
  if(row) row.classList.add('today');
})();

(function(){
  var burger=document.querySelector('.burger'), nav=document.getElementById('nav');
  burger.addEventListener('click',function(){
    var open=burger.getAttribute('aria-expanded')!=='true';
    burger.setAttribute('aria-expanded',open);
    burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
    nav.classList.toggle('open',open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){burger.setAttribute('aria-expanded','false');nav.classList.remove('open');}
  });

  // Today's opening time
  var d=new Date().getDay();
  var row=document.querySelector('#hours tr[data-d="'+d+'"]');
  if(row) row.classList.add('is-today');
  var t=document.getElementById('today');
  var msg={0:'Vandaag open vanaf 14.00 uur',1:'Maandag zijn we gesloten. Morgen vanaf 19.00 uur weer open.'};
  t.textContent=msg[d]||'Vandaag open vanaf 19.00 uur';
  t.hidden=false;
})();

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

  // Vandaag: openingstijden (restaurant en afhalen gelijk)
  var close={0:'21:00',1:'21:00',2:'21:00',3:'21:00',4:'21:00',5:'21:30',6:'21:30'};
  var now=new Date(), d=now.getDay(), mins=now.getHours()*60+now.getMinutes();
  var c=close[d].split(':'), cm=+c[0]*60+ +c[1];
  var row=document.querySelector('#hours tr[data-d="'+d+'"]'); if(row) row.classList.add('is-today');
  var el=document.getElementById('today');
  if(el){
    if(mins<720) el.textContent='Vandaag open van 12:00 tot '+close[d];
    else if(mins<cm) el.textContent='Nu open, vandaag tot '+close[d];
    else el.textContent='Morgen weer open vanaf 12:00';
  }
})();

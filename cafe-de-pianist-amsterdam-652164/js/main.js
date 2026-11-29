(function(){
  var btn=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
  btn.addEventListener('click',function(){
    var open=btn.getAttribute('aria-expanded')!=='true';
    btn.setAttribute('aria-expanded',open);nav.classList.toggle('open',open);
    btn.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
  });
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){btn.setAttribute('aria-expanded','false');nav.classList.remove('open');}});

  document.querySelectorAll('[role=tablist]').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function select(tab){
      tabs.forEach(function(t){
        var on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;
        document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
      });
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(t)});
      t.addEventListener('keydown',function(e){
        var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(k){var n=tabs[(i+k+tabs.length)%tabs.length];select(n);n.focus();}
      });
    });
  });

  // vandaag: na middernacht telt nog als de vorige avond
  var now=new Date(),d=now.getDay(),h=now.getHours();
  var close={0:24,1:24,2:25,3:25,4:25,5:27,6:27};
  var prev=(d+6)%7,el=document.getElementById('today');
  var row=document.querySelector('.day[data-d="'+d+'"]');if(row)row.classList.add('today');
  function fmt(x){if(x===24)return '24:00';x=x%24;return (x<10?'0':'')+x+':00';}
  if(h<close[prev]-24){el.textContent='Nu open, tot '+fmt(close[prev]);}
  else if(h>=15){el.textContent='Vandaag open tot '+fmt(close[d]);}
  else{el.textContent='Vandaag open van 15:00 tot '+fmt(close[d]);}
})();

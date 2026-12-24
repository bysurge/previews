(function(){
  // header
  var top=document.querySelector('.top');
  function onScroll(){top.classList.toggle('scrolled',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var tgl=document.querySelector('.nav-toggle'),nav=document.getElementById('nav');
  tgl.addEventListener('click',function(){
    var o=nav.classList.toggle('open');tgl.setAttribute('aria-expanded',o);tgl.textContent=o?'Sluiten':'Menu';
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    nav.classList.remove('open');tgl.setAttribute('aria-expanded','false');tgl.textContent='Menu';
  });});

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){
    tabs.forEach(function(b){
      var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){select(b);});
    b.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){e.preventDefault();select(n);n.focus();}
    });
  });

  // open status (do 16-24, vr/za 16-01, zo alleen bij events, ma-wo dicht)
  var now=new Date(),d=now.getDay(),m=now.getHours()*60+now.getMinutes();
  var st=document.getElementById('status'),txt,open=false;
  var prev=(d+6)%7;
  if(m<60&&(prev===5||prev===6)){open=true;txt='Nu open, tot 01:00';}
  else if(d===4){ if(m>=960){open=true;txt='Nu open, tot middernacht';} else txt='Vandaag open vanaf 16:00'; }
  else if(d===5||d===6){ if(m>=960){open=true;txt='Nu open, tot 01:00';} else txt='Vandaag open vanaf 16:00'; }
  else if(d===0){txt='Zondag alleen open bij events';}
  else {txt='Vandaag gesloten, donderdag weer open vanaf 16:00';}
  st.textContent=txt;st.classList.toggle('is-open',open);
  document.querySelectorAll('.hours tr').forEach(function(r){
    if((' '+r.getAttribute('data-d')+' ').indexOf(' '+d+' ')>-1)r.classList.add('today');
  });
})();

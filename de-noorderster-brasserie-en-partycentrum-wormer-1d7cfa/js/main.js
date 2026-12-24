(function(){
  var top=document.querySelector('.top');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40);document.body.classList.toggle('scrolled',window.scrollY>window.innerHeight*.8);}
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

  document.querySelectorAll('[role=tablist]').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t){
      tabs.forEach(function(x){
        var on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;
        document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
      });
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(t);});
      t.addEventListener('keydown',function(e){
        var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(d){var n=tabs[(i+d+tabs.length)%tabs.length];select(n);n.focus();}
      });
    });
  });

  var form=document.getElementById('form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();form.querySelector('.form-msg').hidden=false;
  });
})();

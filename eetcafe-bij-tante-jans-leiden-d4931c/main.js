(function(){
  var body=document.body, t=document.querySelector('.menu-toggle');
  t.addEventListener('click',function(){var o=body.classList.toggle('menu-open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Menu sluiten':'Menu openen');});
  document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){body.classList.remove('menu-open');t.setAttribute('aria-expanded','false');});});
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(b){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){sel(b);});
    b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];sel(n);n.focus();}});
  });
  document.querySelectorAll('[data-tab]').forEach(function(a){a.addEventListener('click',function(){var b=document.getElementById(a.dataset.tab);if(b)sel(b);});});
  var f=document.getElementById('res-form');
  f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('res-msg').hidden=false;});
})();

(function(){
  var head=document.getElementById('head'),burger=document.getElementById('burger'),nav=document.getElementById('nav');
  function onScroll(){head.classList.toggle('solid',window.scrollY>40)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')!=='true';burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Menu sluiten':'Menu openen');head.classList.toggle('open',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){burger.setAttribute('aria-expanded','false');head.classList.remove('open')}});

  // hero: rustige wissel tussen eigen foto's
  var imgs=[].slice.call(document.querySelectorAll('.slides img')),i=0;
  if(imgs.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(function(){imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on')},6500);
  }

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t,focus){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
  tabs.forEach(function(b,k){b.addEventListener('click',function(){select(b)});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();select(tabs[(k+d+tabs.length)%tabs.length],true)}})});

  // vandaag open?
  var hrs={0:[11,22],1:null,2:null,3:[12,22],4:[12,22],5:[11,22],6:[11,22]};
  var now=new Date(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60,el=document.getElementById('today');
  var row=document.querySelector('#hours tr[data-d="'+d+'"]');if(row)row.classList.add('is-today');
  var vacStart=new Date(2026,11,28),vacEnd=new Date(2027,0,6);
  var t=hrs[d],txt;
  if(now>=vacStart&&now<vacEnd){txt='Gesloten wegens vakantie, vanaf 6 januari weer open'}
  else if(t&&h>=t[0]&&h<t[1]){txt='Nu open tot '+t[1]+'.00 uur';el.classList.add('open')}
  else if(t&&h<t[0]){txt='Open van '+t[0]+'.00 tot '+t[1]+'.00 uur'}
  else{var n=(d+1)%7;while(!hrs[n])n=(n+1)%7;var names=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];txt='Nu gesloten, '+(n===(d+1)%7?'morgen':names[n])+' vanaf '+hrs[n][0]+'.00 uur open'}
  el.querySelector('span').textContent=txt;

  var f=document.getElementById('news-form');
  f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('news-msg').hidden=false});
})();

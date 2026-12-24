(function(){
  var btn=document.querySelector('.menu-btn'), nav=document.getElementById('nav');
  btn.addEventListener('click',function(){
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',String(!open));
    btn.setAttribute('aria-label',open?'Menu openen':'Menu sluiten');
    nav.classList.toggle('open',!open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){btn.setAttribute('aria-expanded','false');nav.classList.remove('open');}
  });

  // open/gesloten: ma, do-zo 16:00-21:00
  var openDays=[0,1,4,5,6], names=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
  var now=new Date(), d=now.getDay(), m=now.getHours()*60+now.getMinutes();
  var st=document.getElementById('status');
  if(openDays.indexOf(d)>-1 && m>=960 && m<1260){st.textContent='Nu open tot 21:00';st.classList.add('open');}
  else{
    var n=d,add=0;
    if(openDays.indexOf(d)>-1 && m<960){st.textContent='Vandaag open vanaf 16:00';}
    else{
      do{n=(n+1)%7;add++;}while(openDays.indexOf(n)<0);
      st.textContent='Nu gesloten, '+(add===1?'morgen':names[n])+' weer open vanaf 16:00';
    }
  }
  document.querySelectorAll('#hours tr').forEach(function(tr){
    var day=+tr.getAttribute('data-day');
    if(openDays.indexOf(day)<0) tr.classList.add('closed');
    if(day===d) tr.classList.add('today');
  });

  var form=document.getElementById('form'), msg=document.getElementById('form-msg');
  form.addEventListener('submit',function(e){e.preventDefault();msg.hidden=false;});
  var fab=document.querySelector('.call-fab'), hero=document.querySelector('.hero');
  function fabCheck(){fab.classList.toggle('show',window.scrollY>hero.offsetHeight-80);}
  window.addEventListener('scroll',fabCheck,{passive:true});fabCheck();
})();

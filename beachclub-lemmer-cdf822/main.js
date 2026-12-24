(function(){
  var kop=document.querySelector('.kop');
  var b=document.querySelector('.burger');
  if(b){
    b.addEventListener('click',function(){
      var open=document.body.classList.toggle('menu-open');
      b.setAttribute('aria-expanded',open?'true':'false');
    });
    document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');b.setAttribute('aria-expanded','false');});});
  }
  if(kop&&!kop.classList.contains('licht')){
    var s=function(){kop.classList.toggle('vast',scrollY>40);};
    addEventListener('scroll',s,{passive:true});s();
  }

  /* tabs */
  document.querySelectorAll('[role=tablist]').forEach(function(lijst){
    var tabs=[].slice.call(lijst.querySelectorAll('[role=tab]'));
    function kies(t){
      tabs.forEach(function(x){
        var on=x===t;
        x.setAttribute('aria-selected',on?'true':'false');
        x.tabIndex=on?0:-1;
        document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
      });
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){kies(t);});
      t.addEventListener('keydown',function(e){
        var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(n){e.preventDefault();var nt=tabs[(i+n+tabs.length)%tabs.length];kies(nt);nt.focus();}
      });
    });
  });

  /* hero: rustige diavoorstelling */
  var dias=[].slice.call(document.querySelectorAll('.hero .dia'));
  var stil=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(dias.length>1&&!stil){
    var i=0;
    setInterval(function(){dias[i].classList.remove('aan');i=(i+1)%dias.length;dias[i].classList.add('aan');},6000);
  }

  /* voorbeeldformulier: verstuurt niets */
  document.querySelectorAll('form.demo').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var m=f.querySelector('.melding');
      m.hidden=false;
      m.textContent='Dit is een voorbeeld: er is niets verstuurd. In de echte site komt hier jullie eigen reserveringssysteem.';
    });
  });
})();

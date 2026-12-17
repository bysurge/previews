(function(){
  // menu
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

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  function tabs(tabEl,panelEl,groups,render,prefix){
    groups.forEach(function(g,i){
      var b=document.createElement('button');
      b.type='button';b.setAttribute('role','tab');b.id=prefix+'-t-'+g.id;
      b.setAttribute('aria-controls',prefix+'-p-'+g.id);
      b.setAttribute('aria-selected',i===0?'true':'false');
      b.tabIndex=i===0?0:-1;
      b.textContent=g.naam;
      tabEl.appendChild(b);
      var p=document.createElement('div');
      p.className='panel';p.id=prefix+'-p-'+g.id;p.setAttribute('role','tabpanel');
      p.setAttribute('aria-labelledby',b.id);
      if(i!==0)p.hidden=true;
      p.innerHTML=render(g);
      panelEl.appendChild(p);
    });
    var btns=[].slice.call(tabEl.querySelectorAll('[role=tab]'));
    function select(b){
      btns.forEach(function(x){
        var on=x===b;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;
        document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
      });
    }
    btns.forEach(function(b,i){
      b.addEventListener('click',function(){select(b);});
      b.addEventListener('keydown',function(e){
        var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;
        if(n===null)return;n=(n+btns.length)%btns.length;btns[n].focus();select(btns[n]);
      });
    });
  }

  tabs(document.getElementById('bier-tabs'),document.getElementById('bier-panels'),window.BIER,function(g){
    var h='<p class="panel-intro">'+esc(g.intro)+'</p><ul class="beers">';
    g.bieren.forEach(function(b){
      var sizes=b[6]||[];
      h+='<li class="beer"><span class="nr">'+(b[0]!==null?esc(b[0]):'')+'</span><span class="nm">'+esc(b[1])+'</span>';
      if(sizes.length===1){h+='<span class="pr">€ '+esc(sizes[0][1])+'</span>';}else{h+='<span></span>';}
      h+='<span class="meta">'+esc(b[2])+', '+esc(b[3])+(b[4]?', '+esc(b[4])+' IBU':'')+'. '+esc(b[5])+(sizes.length===1?'. '+esc(sizes[0][0]):'')+'</span>';
      if(sizes.length>1){h+='<span class="sizes">'+sizes.map(function(s){return '<span>'+esc(s[0])+'<b>€ '+esc(s[1])+'</b></span>';}).join('')+'</span>';}
      if(b[7])h+='<span class="note">'+esc(b[7])+'</span>';
      h+='</li>';
    });
    return h+'</ul>';
  },'bier');

  tabs(document.getElementById('ck-tabs'),document.getElementById('ck-panels'),window.COCKTAILS,function(g){
    var h='<div class="ck-head"><h3>'+esc(g.naam)+(g.sub?'<small>'+esc(g.sub)+'</small>':'')+'</h3>'+(g.prijs?'<span class="p">€ '+esc(g.prijs)+'</span>':'')+'</div><ul class="cks">';
    g.items.forEach(function(c){
      h+='<li><b>'+esc(c[0])+'</b>'+(c[2]?'<span class="pp">€ '+esc(c[2])+'</span>':'<span></span>')+(c[1]?'<span class="i">'+esc(c[1])+'</span>':'')+'</li>';
    });
    return h+'</ul>';
  },'ck');

  // opening status
  var H={0:[9*60,22*60],1:[16*60,24*60],2:[16*60,24*60],3:[16*60,24*60],4:[690,25*60+30],5:[690,27*60],6:[690,27*60]};
  var L={0:'22:00',1:'24:00',2:'24:00',3:'24:00',4:'01:30',5:'03:00',6:'03:00'};
  var O={0:'09:00',1:'16:00',2:'16:00',3:'16:00',4:'11:30',5:'11:30',6:'11:30'};
  var now=new Date(),d=now.getDay(),m=now.getHours()*60+now.getMinutes();
  var row=document.querySelector('#hours tr[data-d="'+d+'"]');if(row)row.classList.add('is-today');
  var s=document.getElementById('status'),txt;
  var prev=(d+6)%7;
  if(H[prev][1]>1440 && m<H[prev][1]-1440){txt='Nu open, tot '+L[prev];}
  else if(m>=H[d][0]&&m<H[d][1]){txt='Nu open, tot '+L[d];}
  else if(m<H[d][0]){txt='Vandaag open vanaf '+O[d];}
  else{txt='Morgen open vanaf '+O[(d+1)%7];}
  s.textContent=txt;s.hidden=false;
})();

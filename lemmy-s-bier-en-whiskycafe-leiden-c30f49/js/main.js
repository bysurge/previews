(function(){
  var K = window.KAART;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function prijzen(sz){
    return sz.split(', ').map(function(p){
      var m = p.match(/^(.*?)\s*€\s*([\d,]+)$/);
      return m ? '<small>'+esc(m[1])+'</small>€'+m[2] : esc(p);
    }).join('<br>');
  }

  // tapbord
  var taps = document.getElementById('taps');
  taps.innerHTML = K.tap.map(function(b,i){
    var abv = parseFloat(b.abv.replace(',','.'));
    var w = Math.min(100, Math.round(abv/13*100));
    return '<li><span class="nr">'+(i+1)+'</span><div><div class="naam">'+esc(b.n)+'</div>'+
      '<div class="info">'+esc(b.br)+', '+esc(b.st)+', '+esc(b.abv)+'</div>'+
      '<span class="sterk" title="Alcohol '+esc(b.abv)+'"><i style="width:'+w+'%"></i></span></div>'+
      '<div class="prijs">'+prijzen(b.sz)+'</div></li>';
  }).join('');

  function rij(b){
    return '<li data-g="'+(b.g||'')+'" data-z="'+esc((b.n+' '+b.br+' '+b.st).toLowerCase())+'"><b>'+esc(b.n)+'</b>'+
      '<span class="p">'+prijzen(b.sz)+'</span><span class="s">'+esc(b.br)+', '+esc(b.st)+', '+esc(b.abv)+'</span></li>';
  }
  document.getElementById('lijst-fles').innerHTML = K.fles.map(rij).join('');
  document.getElementById('lijst-groot').innerHTML = K.groot.map(rij).join('');
  document.getElementById('lijst-cider').innerHTML = K.cider.map(rij).join('');

  // filter
  var zoek = document.getElementById('zoek'), soort = '', leeg = document.getElementById('leeg');
  var items = document.querySelectorAll('#lijst-fles li');
  function filter(){
    var q = zoek.value.trim().toLowerCase(), n = 0;
    items.forEach(function(li){
      var ok = (!soort || li.dataset.g === soort) && (!q || li.dataset.z.indexOf(q) > -1);
      li.hidden = !ok; if(ok) n++;
    });
    leeg.hidden = n > 0;
  }
  zoek.addEventListener('input', filter);
  document.querySelectorAll('#soorten button').forEach(function(b){
    b.addEventListener('click', function(){
      soort = b.dataset.g;
      document.querySelectorAll('#soorten button').forEach(function(x){x.setAttribute('aria-pressed', x===b);});
      filter();
    });
  });

  // tabs
  var tabs = document.querySelectorAll('.tabs button');
  function open(naam){
    tabs.forEach(function(t){t.setAttribute('aria-selected', t.dataset.tab===naam);});
    document.querySelectorAll('.paneel').forEach(function(p){p.hidden = p.dataset.paneel!==naam;});
  }
  tabs.forEach(function(t){t.addEventListener('click', function(){open(t.dataset.tab);});});
  document.querySelectorAll('[data-open]').forEach(function(a){a.addEventListener('click', function(){open(a.dataset.open);});});

  // menu
  var knop = document.querySelector('.menuknop'), nav = document.getElementById('nav');
  knop.addEventListener('click', function(){
    var o = nav.classList.toggle('open'); knop.setAttribute('aria-expanded', o);
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click', function(){nav.classList.remove('open'); knop.setAttribute('aria-expanded', false);});});

  // formulier
  document.getElementById('formulier').addEventListener('submit', function(e){
    e.preventDefault(); document.getElementById('melding').hidden = false;
  });
})();

(function(){
  var top = document.querySelector('.top');
  function onScroll(){ top.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var burger = document.querySelector('.burger');
  var menu = document.getElementById('mobmenu');
  function setMenu(open){
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    menu.hidden = !open;
    if (open) top.classList.add('solid'); else onScroll();
  }
  burger.addEventListener('click', function(){ setMenu(menu.hidden); });
  menu.addEventListener('click', function(e){ if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  // Openingstijden in minuten sinds middernacht; sluiten na middernacht = > 1440
  var hours = {0:[780,1560],1:null,2:[960,1440],3:[960,1560],4:[960,1560],5:[780,1560],6:[780,1560]};
  var kitchen = {0:[1050,1260],2:[1050,1260],3:[1050,1260],4:[1050,1260],5:[1050,1290],6:[1050,1260]};
  function fmt(m){ m = m % 1440; var h = Math.floor(m/60), mm = m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm; }
  var now = new Date(), d = now.getDay(), m = now.getHours()*60 + now.getMinutes();
  var row = document.querySelector('.hours tr[data-day="'+d+'"]');
  if (row) row.classList.add('today');

  var status = document.getElementById('status'), text, open = false;
  var prev = (d+6)%7, ph = hours[prev];
  if (ph && ph[1] > 1440 && m < ph[1]-1440){ open = true; text = 'Nu open tot ' + fmt(ph[1]); }
  else if (hours[d] && m >= hours[d][0] && m < hours[d][1]){
    open = true;
    var k = kitchen[d];
    if (k && m < k[0]) text = 'Nu open, keuken vanaf 17:30';
    else if (k && m < k[1]) text = 'Nu open, keuken tot ' + fmt(k[1]);
    else text = 'Nu open tot ' + fmt(hours[d][1]);
  } else if (hours[d] && m < hours[d][0]) { text = 'Vandaag open vanaf ' + fmt(hours[d][0]); }
  else {
    var nd = (d+1)%7; if (!hours[nd]) nd = (nd+1)%7;
    var names = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
    text = 'Gesloten, ' + (nd === (d+1)%7 ? 'morgen' : names[nd]) + ' weer open vanaf ' + fmt(hours[nd][0]);
  }
  if (status && text){ status.textContent = text; if (!open) status.classList.add('closed'); }
})();

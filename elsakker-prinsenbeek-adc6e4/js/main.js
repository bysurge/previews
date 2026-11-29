(function(){
  // mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function(e){
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
    });
  }

  // menu tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus){
    tabs.forEach(function(t){
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({block:'nearest', inline:'nearest'});
  }
  tabs.forEach(function(t, i){
    t.addEventListener('click', function(){ select(t); });
    t.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  // open today?
  var names = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
  var now = new Date();
  var d = now.getDay();
  var row = document.querySelector('.hours tr[data-day="' + d + '"]');
  if (row) row.classList.add('is-today');
  var el = document.getElementById('today');
  if (el) {
    var openDay = d !== 1 && d !== 2;
    var mins = now.getHours() * 60 + now.getMinutes();
    if (openDay && mins >= 600 && mins < 1320) {
      el.textContent = 'Nu open, vandaag tot 22:00';
    } else if (openDay && mins < 600) {
      el.textContent = 'Vandaag open van 10:00 tot 22:00';
    } else {
      var next = d === 1 || d === 2 ? 'woensdag' : (d === 0 ? 'woensdag' : names[(d + 1) % 7]);
      el.textContent = 'Nu gesloten. Weer open ' + next + ' vanaf 10:00';
      el.classList.add('closed');
    }
  }
})();

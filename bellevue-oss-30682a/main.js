(function(){
  var burger=document.querySelector('.burger');
  burger.addEventListener('click',function(){
    var open=document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded',open?'true':'false');
  });
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){
    document.body.classList.remove('nav-open');burger.setAttribute('aria-expanded','false');
  });});

  // today in hours
  var now=new Date(),day=now.getDay();
  var row=document.querySelector('.hours tr[data-day="'+day+'"]');if(row)row.classList.add('today');

  // hide agenda items that have passed
  var today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  document.querySelectorAll('.event[data-date]').forEach(function(ev){
    var p=ev.getAttribute('data-date').split('-');
    if(new Date(+p[0],+p[1]-1,+p[2])<today)ev.hidden=true;
  });

  // preview form: nothing is sent
  var form=document.getElementById('form');
  form.addEventListener('submit',function(e){
    e.preventDefault();form.querySelector('.form-msg').hidden=false;
  });
})();

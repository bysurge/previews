(function () {
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var list = function (items) {
    return '<ul class="dishes">' + items.map(function (it) {
      return '<li><span class="nr">' + esc(it[0]) + '</span><span class="dish"><span class="nm">' + esc(it[1]) + '</span>' +
        (it[2] ? '<span class="ds">' + esc(it[2]) + '</span>' : '') + '</span></li>';
    }).join('') + '</ul>';
  };

  var tt = document.getElementById('menu-tabs'), tp = document.getElementById('menu-panels');
  (window.MENU || []).forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'mt' + i; b.setAttribute('aria-controls', 'mp' + i);
    b.setAttribute('aria-selected', i === 0); b.tabIndex = i ? -1 : 0; b.textContent = s.t; tt.appendChild(b);
    var p = document.createElement('div');
    p.className = 'menu-panel'; p.id = 'mp' + i; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 'mt' + i); p.hidden = i !== 0;
    p.innerHTML = s.groups
      ? s.groups.map(function (g) { return '<h3 class="grp">' + esc(g.h) + '</h3>' + list(g.items); }).join('')
      : list(s.items);
    tp.appendChild(p);
  });
  var tabs = Array.prototype.slice.call(tt.querySelectorAll('[role=tab]'));
  function sel(t) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    if (t.scrollIntoView && tt.scrollWidth > tt.clientWidth) { tt.scrollTo({ left: t.offsetLeft - 16, behavior: 'smooth' }); }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { sel(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
      var n = tabs[(i + k + tabs.length) % tabs.length]; sel(n); n.focus(); e.preventDefault();
    });
  });

  var btn = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open); document.body.classList.toggle('nav-open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', false); document.body.classList.remove('nav-open'); }
  });

  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

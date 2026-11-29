// Afhaalmenu Merlina (bron: afhaalmenu augustus 2025)
var AFHAAL = [
  { t: 'Soepen en voorgerechten', items: [
    ['Miso soep', '', '5,00'], ['Soto ajam', '', '5,00'], ['Soep Szechuan', '', '5,00'], ['Chinese tomatensoep', '', '5,00'],
    ['Wantansoep', '', '7,50'], ['Kroepoek', '', '4,50'], ['Mini loempia', '8 stuks', '5,00'],
    ['Pisang goreng', '6 stuks', '6,00'], ['Pangsit goreng', '6 stuks', '6,00'] ] },
  { t: 'Bijgerechten', items: [
    ['Saté ajam', '4 stokjes', '8,00'], ['Saté daging', '4 stokjes', '9,00'], ['Satésaus', '', '4,50'],
    ['Babi pangang saus', '', '4,50'], ['Atjar', '', '4,50'], ['Patat frites', '', '4,00'], ['Witte rijst', '', '4,50'] ] },
  { t: 'Nasi en bami', items: [
    ['Nasi goreng', '', '8,50'], ['Nasi jawa', '', '9,50'],
    ['Nasi mix', 'met babi pangang, foe yong hai en saté', '19,50'],
    ['Nasi compleet', 'met babi pangang, koe loe kai en saté', '19,50'],
    ['Bami goreng', '', '8,50'],
    ['Bami mix', 'met babi pangang, foe yong hai en saté', '19,50'],
    ['Bami compleet', 'met babi pangang, koe loe kai en saté', '19,50'] ] },
  { t: 'Vlees, groenten en ei', items: [
    ['Babi pangang', '', '17,50'], ['Babi ketjap', 'vlees in ketjapsaus', '17,50'], ['Cha sieuw', 'gemarineerd vlees in honing', '17,50'],
    ['Tjap tjoy met kip', '', '17,50'], ['Tjap tjoy met ossenhaas', '', '19,50'], ['Tjap tjoy met garnalen', '', '21,50'],
    ['Foe yong hai met vlees', '', '17,50'], ['Foe yong hai met kip', '', '17,50'], ['Foe yong hai met garnalen', '', '21,50'] ] },
  { t: 'Kip', items: [
    ['Mee tjan kai', 'kipfilet met paprika, ananas in zoete saus', '17,50'],
    ['Tjim yim kai', 'kipfilet met five spices, iets pittig', '17,50'],
    ['Teppan kai', 'kipfilet met uien in OK-saus', '17,50'],
    ['Thaise kip curry', 'kipfilet met Thaise groene curry', '17,50'],
    ['Koe loe kai', 'kipfilet in zoetzure saus', '17,50'],
    ['Szechuan kai', 'kipfilet in hoisinsaus', '17,50'],
    ['Tausi kai', 'kipfilet in zwarte bonensaus', '17,50'] ] },
  { t: 'Ossenhaas en garnalen', items: [
    ['Ossenhaas Szechuan', 'ossenhaas in hoisinsaus', '19,50'],
    ['Ossenhaas tipan', 'ossenhaas met uien en OK-saus', '19,50'],
    ['Ossenhaas tausi', 'ossenhaas in zwarte bonensaus', '19,50'],
    ['Garnalen Szechuan', 'garnalen in hoisinsaus', '21,50'],
    ['Garnalen met vruchten', '', '21,50'],
    ['Garnalen tausi', 'garnalen in zwarte bonensaus', '21,50'],
    ['Tjiu yim ha', 'garnalen met diverse kruiden', '21,50'] ] },
  { t: 'Indonesisch', items: [
    ['Daging smoor', 'gestoofd rundvlees', '16,00'],
    ['Rendang', 'gestoofd rundvlees in kruiden', '16,00'],
    ['Nasi rames', 'nasi met smoor, sambal boontjes, saté, ajam ketjap, telor en kroepoek', '18,00'],
    ['Bami rames', 'bami met smoor, sambal boontjes, saté, ajam ketjap, telor en kroepoek', '18,00'],
    ['Ajam ketjap', 'gegrilde kip met ketjapsaus', '17,00'],
    ['Gado gado', 'groenten in satésaus', '15,00'],
    ['Ikan pedis', 'gepaneerde vis in sambalsaus', '17,50'] ] },
  { t: 'Japans', items: [
    ['Gyu niku yaki', 'gebakken ossenhaaspuntjes met teriyakisaus', '21,50'],
    ['Tori katsu', 'Japanse kipschnitzel', '15,00'],
    ['Edamame', '', '7,50'],
    ['Ebi tempura', '8 stuks, gefrituurde tempura garnalen', '13,50'],
    ['Yaki tori', '4 stokjes, Japanse kipspies', '8,00'] ] },
  { t: 'Vegetarisch', items: [
    ['Tahoe Szechuan', '', '15,00'], ['Tahoe kerry', '', '15,00'], ['Tahoe mee tjan', '', '15,00'] ] },
  { t: "Menu's", menus: [
    { n: 'Menu Algemeen', s: 'minimaal 2 personen', p: '19,50 p.p.', d: ['Kroepoek', 'Gebakken banaan', 'Babi pangang', 'Foe yong hai', 'Tjap tjoy', 'Koe loe kai', 'Saté ajam'] },
    { n: 'Menu Indonesia', s: 'minimaal 2 personen', p: '19,50 p.p.', d: ['Kroepoek', 'Gebakken banaan', 'Babi pangang', 'Saté ajam', 'Daging smoor', 'Sambal boontjes', 'Ajam ketjap', 'Gado gado', 'Sambal goreng telor'] },
    { n: 'Menu Japan', s: 'minimaal 2 personen', p: '21,50 p.p.', d: ['Sushi set (met maguro, ebi, california maki, sake, tamago, kani maki)', 'Ebi en yasai tempura (gepaneerde garnalen en groenten)', 'Yaki tori (Japanse kipspies, 4 stokjes)', 'Teri yaki (ossenhaas met teriyakisaus)', 'Yaki udon (Japanse dikke udon mie)'] },
    { n: 'Poke Bowl Menu', s: 'voor 2 personen', p: '22,50', d: ['Poke bowl (voor 2 personen om te delen)', 'Tori katsu (Japanse kipschnitzel)', 'Yaki tori (Japanse kipspies, 4 stokjes)'] } ] }
];

(function () {
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // Mobiel menu
  var tog = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  tog.addEventListener('click', function () {
    var open = tog.getAttribute('aria-expanded') !== 'true';
    tog.setAttribute('aria-expanded', open);
    document.body.classList.toggle('nav-open', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { tog.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); }
  });

  // Header bij scrollen
  var bar = document.getElementById('top-bar');
  var onScroll = function () { bar.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Afhaalmenu tabs
  var tl = document.getElementById('afh-tabs'), pw = document.getElementById('afh-panels');
  AFHAAL.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'at' + i; b.setAttribute('aria-controls', 'ap' + i);
    b.setAttribute('aria-selected', i === 0); b.tabIndex = i ? -1 : 0; b.textContent = c.t;
    tl.appendChild(b);
    var p = document.createElement('div');
    p.className = 'afh-panel'; p.id = 'ap' + i; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 'at' + i); p.hidden = i !== 0;
    if (c.menus) {
      p.innerHTML = '<div class="menu-grid">' + c.menus.map(function (m) {
        return '<article class="menu-box"><header><h3>' + esc(m.n) + '</h3><p class="pr">€ ' + esc(m.p) + '</p></header><p class="sub">' + esc(m.s) + '</p><ul>' +
          m.d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div>';
    } else {
      p.innerHTML = '<ul class="afh-list">' + c.items.map(function (it) {
        return '<li><span class="nm">' + esc(it[0]) + (it[1] ? '<span class="ds">' + esc(it[1]) + '</span>' : '') + '</span><span class="dots" aria-hidden="true"></span><span class="pr">€ ' + esc(it[2]) + '</span></li>';
      }).join('') + '</ul>';
    }
    pw.appendChild(p);
  });
  var tabs = Array.prototype.slice.call(tl.querySelectorAll('[role=tab]'));
  function sel(t) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { sel(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
      var n = tabs[(i + k + tabs.length) % tabs.length]; sel(n); n.focus(); e.preventDefault();
    });
  });

  // Formulier: voorbeeld, verstuurt niets
  var f = document.getElementById('vraag');
  f.addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('form-msg').hidden = false; });
})();

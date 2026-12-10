(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu op de telefoon */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
    document.body.classList.toggle('nav-open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
  });

  /* Maan: foto's wisselen rustig */
  var slides = document.querySelectorAll('.moon-disc img');
  if (!reduce && slides.length > 1) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 5200);
  }

  /* De kaart */
  var KAART = window.KAART || [];
  var tabsEl = document.getElementById('kaart-tabs');
  var catsEl = document.getElementById('cat-tabs');
  var body = document.getElementById('kaart-body');
  var zoek = document.getElementById('zoek');
  var state = { k: 0, c: 0 };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

  function rij(it) {
    var code = it[0] ? '<span class="nr">' + esc(it[0]) + '</span>' : '<span class="nr"></span>';
    var extra = it[4] ? '<span class="desc">' + esc(it[4]) + '</span>' : '';
    return '<li class="gerecht">' + code +
      '<span class="naam"><b>' + esc(it[2]) + '</b><i lang="en">' + esc(it[3]) + '</i>' + extra + '</span>' +
      '<span class="prijs">' + esc(it[1]) + '</span></li>';
  }

  function menuKaart(it) {
    var gangen = esc(it[4]).split(' / ');
    var inhoud = gangen.length > 1
      ? '<ol class="gangen">' + gangen.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol>'
      : '<p class="desc">' + gangen[0] + '</p>';
    return '<li class="menu-kaart"><div class="mk-kop"><span class="nr">' + esc(it[0]) + '</span><b>' + esc(it[2]) + '</b><span class="prijs">' + esc(it[1]) + '</span></div>' +
      '<p class="mk-sub">' + esc(it[3]) + '</p>' + inhoud + '</li>';
  }

  function catHtml(cat) {
    var verhaal = cat.verhaal ? '<p class="verhaal">' + esc(cat.verhaal) + '</p>' : '';
    var lijst = cat.menus
      ? '<ul class="menus">' + cat.items.map(menuKaart).join('') + '</ul>'
      : '<ul class="gerechten">' + cat.items.map(rij).join('') + '</ul>';
    return '<div class="cat"><h3><span class="zh" lang="zh-Hant">' + esc(cat.zh || '') + '</span>' + esc(cat.titel) + '</h3>' + verhaal + lijst + '</div>';
  }

  /* Knoppen een keer tekenen; daarna alleen de status bijwerken */
  tabsEl.innerHTML = KAART.map(function (k, n) {
    return '<button type="button" role="tab" aria-selected="false" data-k="' + n + '"><b>' + esc(k.naam) + '</b><small>' + esc(k.sub) + '</small></button>';
  }).join('');
  catsEl.innerHTML = KAART.map(function (k, n) {
    return '<div class="cat-groep" data-groep="' + n + '">' + k.cats.map(function (c, m) {
      return '<button type="button" role="tab" aria-selected="false" data-k="' + n + '" data-c="' + m + '">' + esc(c.titel) + '</button>';
    }).join('') + '</div>';
  }).join('');

  function toon() {
    zoek.value = '';
    catsEl.hidden = false;
    [].forEach.call(tabsEl.querySelectorAll('[data-k]'), function (b) { b.setAttribute('aria-selected', String(+b.getAttribute('data-k') === state.k)); });
    [].forEach.call(catsEl.querySelectorAll('.cat-groep'), function (g) { g.hidden = +g.getAttribute('data-groep') !== state.k; });
    [].forEach.call(catsEl.querySelectorAll('[data-c]'), function (b) {
      b.setAttribute('aria-selected', String(+b.getAttribute('data-k') === state.k && +b.getAttribute('data-c') === state.c));
    });
    var k = KAART[state.k];
    body.innerHTML = catHtml(k.cats[state.c]) +
      '<p class="pdf-link">Liever de originele kaart? <a href="' + esc(k.pdf) + '">' + esc(k.naam) + ' als PDF</a></p>';
  }

  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]');
    if (!b) return;
    state.k = +b.getAttribute('data-k'); state.c = 0; toon();
  });
  catsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    state.k = +b.getAttribute('data-k'); state.c = +b.getAttribute('data-c'); toon();
    var r = catsEl.getBoundingClientRect();
    if (r.top < 0 || r.top > window.innerHeight * 0.5) catsEl.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  });

  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  zoek.addEventListener('input', function () {
    var q = norm(zoek.value.trim());
    if (q.length < 2) { if (!q) toon(); return; }
    var gezien = {}, uit = [];
    KAART.forEach(function (k) {
      k.cats.forEach(function (c) {
        c.items.forEach(function (it) {
          var hay = norm(it.slice(0, 5).join(' '));
          var key = it[0] + it[2];
          if (hay.indexOf(q) > -1 && !gezien[key]) { gezien[key] = 1; uit.push(c.menus ? ['' + it[0], it[1], it[2], it[3]] : it); }
        });
      });
    });
    catsEl.hidden = true;
    body.innerHTML = '<div class="cat"><h3>' + uit.length + (uit.length === 1 ? ' gerecht' : ' gerechten') + ' gevonden</h3>' +
      (uit.length ? '<ul class="gerechten">' + uit.map(rij).join('') + '</ul>' : '<p class="verhaal">Niets gevonden. Probeer een ander woord, zoals eend, garnaal of tofu.</p>') + '</div>';
  });

  toon();

  /* Catering-buffetten */
  var BUFFETTEN = [
    ['Aziatische streetfood borrel', '15,50', 30, ['Kroepoek', 'Vegan mini loempia', 'Vegan shiitake paddestoelen dumpling', 'Vegan groentedumpling (gyoza)', 'Kiploempia', 'Krokante kip dumpling (siu mai)', 'Gebakken groentedumpling met garnalen en varkensvlees', 'Gestoomde cha siu bao (BBQ pork bun)', 'Zout en peper kippenvleugels']],
    ['Full Moon Budget', '19,50', 45, ['Vegan mini loempia', 'Vegan groentedumpling (gyoza)', 'Kiploempia', 'Krokante kip dumpling (siu mai)', 'Chinese groenten in oestersaus', 'Foe yong hai vegetarisch', 'Kipfilet in zoetzure saus', 'Cha siu (geroosterd varkensvlees)', 'Vega rijst', 'Vega bami']],
    ['Full Moon', '23,50', 25, ['Vega mini loempia', 'Vegan groentedumpling (gyoza)', 'Kiploempia', 'Krokante kip dumpling (siu mai)', 'Cha siu (geroosterd varkensvlees)', 'Chinese groenten in oestersaus', 'Kong pao kip: kipfilet met pinda’s en groenten in pikante saus', 'Honing-peper kip met walnoten', 'Vega rijst', 'Vega bami']],
    ['Full Moon Royaal', '25,50', 25, ['Vegan mini loempia', 'Vegan groentedumpling (gyoza)', 'Krokante kip dumpling (siu mai)', 'Zout en peper kippenvleugels', 'Geroosterde eend & cha siu', 'Honing-peper kip met walnoten', 'Chinese groenten in oestersaus', 'Rundvlees in zwarte bonensaus', 'Kong pao kip', 'Vega rijst', 'Vega bami']],
    ['Full Moon Compleet', '28,50', 25, ['Vegan loempia’s', 'Krokante kip dumpling (siu mai)', 'Gestoomde cha siu bao (BBQ pork bun)', 'Zout en peper kippenvleugels', 'Geroosterde eend & cha siu', 'Ma po tofu: tofu in pittige chilisaus', 'Honing-peper rundvlees', 'Kipfilet in zoetzure saus', 'Garnalen in zout en peper', 'Chinese groenten in oestersaus', 'Vega rijst', 'Vega bami']],
    ['Full Moon dim sum buffet', '29,50', 25, ['Gefrituurde garnalendumpling (shui kau)', 'Gestoomde garnalen en varkensvlees dumpling (siu mai)', 'Gefrituurde garnalen bonenvelrol', 'Gestoomd kippenbroodje', 'Gestoomd BBQ varkensvleesbroodje', 'Gestoomde kip met lotusrijst', 'Sesamballetjes met rode bonen', 'Zoet custard broodje', 'Vegetarische loempia', 'Gewokte Chinese groente mix', 'Koe loe kip (zoetzuur)', 'Honing-peper rundvlees met walnoten', 'Vega rijst', 'Vega bami']],
    ['Full Moon Speciaal', '35,00', 25, ['Garnalen loempia', 'Har gow, gestoomde garnalen dumplings', 'Gebakken groentedumpling met garnalen en varkensvlees', 'Zout & peper kippenvleugels', 'Gestoomd BBQ varkensvleesbroodje', 'Geroosterde eend & cha siu', 'Geroosterde Iberico spareribs met honing', 'Chinese groenten in oestersaus', 'Kong bao kip', 'Garnalen in peper en zout', 'Honing-peper rundvlees met walnoten', 'Vega nasi', 'Vega bami']]
  ];
  var bEl = document.getElementById('buffetten');
  bEl.innerHTML = BUFFETTEN.map(function (b, n) {
    var id = 'buffet-' + n;
    return '<article class="buffet">' +
      '<button type="button" class="buffet-kop" aria-expanded="false" aria-controls="' + id + '">' +
      '<span class="b-naam">' + esc(b[0]) + '</span><span class="b-min">vanaf ' + b[2] + ' personen</span>' +
      '<span class="b-prijs">' + b[1] + '<small> p.p.</small></span><span class="b-plus" aria-hidden="true"></span></button>' +
      '<ul id="' + id + '" hidden>' + b[3].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
  }).join('');
  bEl.addEventListener('click', function (e) {
    var k = e.target.closest('.buffet-kop');
    if (!k) return;
    var open = k.getAttribute('aria-expanded') === 'true';
    k.setAttribute('aria-expanded', String(!open));
    document.getElementById(k.getAttribute('aria-controls')).hidden = open;
  });

  /* Nieuwsbrief: voorbeeld, verstuurt niets */
  document.getElementById('nb-form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('nb-msg').hidden = false;
  });
})();

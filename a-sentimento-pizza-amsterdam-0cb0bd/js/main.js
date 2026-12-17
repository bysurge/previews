// A Sentimento preview: menu data (from their 13-page menu PDF), tabs, nav, demo forms.
const ASK = 'vraag ernaar';
const MENU = {
  antipasti: { photo: 'img/antipasti.webp', groups: [
    { h: 'Antipasti', items: [
      ['Classic Carpaccio', 'Dun gesneden rundvlees, rucola, Parmezaanse kaas, extra vergine olijfolie', '12,50'],
      ['Ragù Supplì', 'Rijstkroket van carnaroli-rijst met rundvleesragù en gesmolten mozzarella', '7,75'],
      ['Vegetarian Supplì', 'Vegetarische rijstkroket', ASK],
      ['Nonna’s Zucchini Flowers', 'Gefrituurde courgettebloemen, gevuld met mozzarella en ansjovis', '7,50'],
      ['Italian Seasonal Dips', 'Basilicumpesto, Siciliaanse pesto en truffelmayo, met warme reepjes vers gebakken zuurdesem', '8,50'],
      ['Italian Seasonal Platter', 'Drie Italiaanse kazen, drie Italiaanse vleeswaren, drie gegrilde groenten. Ook vegetarisch of vegan', '21,00'],
      ['Seasonal Soup (V)', 'Soep van het seizoen', ASK],
      ['Trittico', 'Vraag het ons team', ASK],
    ]},
    { h: 'Insalate', items: [
      ['Buffalo Salad', 'Verse tomaat, buffelmozzarella, wilde rucola, balsamico, basilicum', '14,00'],
      ['Mediterranean Salad (vegan)', 'Komkommer, slamix, taggiasca-olijven, maïs, zongedroogde tomaat, olijfolie', '12,50'],
    ]},
    { h: 'Sides & i fritti', items: [
      ['Sour Dough Bread', 'Fare la scarpetta! Reepjes van ons vers gebakken zuurdesembrood met olijfolie en rozemarijn', '3,50'],
      ['Seasoned Fries', 'Krokante friet met zeezout en oregano, met mayo, ketchup of mosterd', '5,50'],
    ]},
    { h: 'Dips en extra’s', small: true, items: [
      ['San Marzano-tomatensaus & basilicum', '', '+3,50'],
      ['Basilicumpesto', '', '+2,50'],
      ['Siciliaanse pesto', '', '+2,50'],
      ['Truffelmayo', '', '+2,50'],
      ['Basilicum-olijfolie', '', '+3,50'],
      ['Witte-truffel-olijfolie', '', '+1,50'],
      ['Knoflook-olijfolie', '', '+2,50'],
      ['Olijven', '', '+3,50'],
    ]},
  ]},
  pizza: { photo: 'img/pizza-rucola.webp', groups: [
    { h: 'Pizze rosse', sub: 'met San Marzano-tomatensaus', items: [
      ['Queen Margherita (V)', 'Tomatensaus, fior di latte, basilicum, olijfolie', '13,50'],
      ['Marinara (vegan)', 'Tomatensaus, knoflookolie, oregano, basilicum', '13,00'],
      ['Ortolana (V)', 'Tomatensaus, gegrilde aubergine, paprika, courgette, olijfolie', '17,50'],
      ['Summer Time (V)', 'Tomatensaus, buffelmozzarella, gegrilde aubergine, zongedroogde tomaat, basilicumpesto', '16,50'],
      ['Bufala Perfume (V)', 'Tomatensaus, fior di latte, buffelmozzarella, verse ricotta, basilicum, olijfolie', '17,50'],
      ['Diavola', 'Tomatensaus, fior di latte, Calabrese ventricina-salami, ’nduja, taggiasca-olijven', '17,50'],
      ['Quattro Stagioni', 'Tomatensaus, fior di latte, artisjok, olijven, parmaham, champignons, spinazie', '21,00'],
      ['Carpaccio Pizza', 'Tomatensaus, fior di latte, runder-carpaccio, rucola, balsamico, Parmezaanse kaas', '17,50'],
      ['Beef Salami (halal)', 'Tomatensaus, fior di latte, rundersalami, rucola, balsamico, Parmezaanse kaas', '18,50'],
      ['La Siciliana (tonno)', 'Tomatensaus, fior di latte, oregano, geelvintonijn, Siciliaanse kappertjes, olijfolie', '17,50'],
      ['Pizza rossa van de dag', 'Vraag het ons team', ASK],
    ]},
    { h: 'Pizze bianche', sub: 'zonder tomatensaus', items: [
      ['Winter Pizza', 'Fior di latte, buffelmozzarella, Toscaanse venkelworst, champignons, tijm, olijfolie', '19,50'],
      ['Mortazza', 'Fior di latte, buffelmozzarella, mortadella IGP, basilicumpesto', '17,50'],
      ['Quattro Formaggi +1', 'Fior di latte, buffelmozzarella, gorgonzola, Parmezaanse kaas, verse ricotta, zwarte peper', '18,50'],
      ['White Truffle & Parma Ham', 'Fior di latte, buffelmozzarella, witte-truffelolie, parmaham, Parmezaanse kaas, rucola', '18,50'],
      ['Pizza bianca van de dag', 'Vraag het ons team', ASK],
    ]},
  ]},
  pasta: { photo: 'img/pasta.webp', groups: [
    { h: 'Pasta', items: [
      ['Classic Lasagna', 'Rundvleesragù, bechamelsaus, fior di latte, verse lasagnebladen, Parmezaanse kaas', '15,50'],
      ['Parmigiana di Melanzane (V)', 'Laagjes gegrilde aubergine, San Marzano-tomatensaus, fior di latte, Parmezaanse kaas, basilicum', '14,50'],
      ['Pasta Bolognese', 'Penne of tagliatelle met bolognesesaus, Parmezaanse kaas en basilicum', '15,50'],
      ['Pasta van de dag', 'Vraag het ons team', ASK],
    ]},
    { h: 'Dolci', items: [
      ['Er Mejo Tiramisù', 'Lange vingers gedrenkt in Italiaanse espresso, romige mascarpone, cacao', '7,50'],
      ['Panna Cotta', 'Klassiek gekoeld roomdessert met vanille, met verse bessencompote of pure chocolade', '6,50'],
      ['Affogato al Caffè', 'Italiaans vanille-ijs, een shot hete espresso, verse slagroom', '8,00'],
      ['Muiz Artigianale Gelato', 'Ambachtelijk ijs', ASK],
      ['Dessert van de dag', 'Vraag het ons team', ASK],
    ]},
  ]},
  panini: { photo: 'img/caprese.webp', groups: [
    { h: 'I panini', sub: 'allemaal € 12,00', items: [
      ['Caprese (V)', 'Buffelmozzarella, verse tomaat, basilicumpesto, rucola, olijfolie', '12,00'],
      ['Grilled Veggies (V)', 'Buffelmozzarella, aubergine, paprika, courgette, zongedroogde tomaat, babyspinazie, olijfolie. Ook vegan', '12,00'],
      ['Ignorante (Il Selvaggio)', 'Buffelmozzarella, Toscaanse venkelworst, champignons, friarielli, truffelmayo', '12,00'],
      ['Prosciutto Cotto', 'Fior di latte, prosciutto cotto, gegrilde artisjok, champignons, olijfolie', '12,00'],
      ['Mortazza', 'Buffelmozzarella, mortadella, basilicumpesto, rucola', '12,00'],
      ['Piccante', 'Buffelmozzarella, Calabrese ventricina-salami, taggiasca-olijven, ’nduja, rucola, olijfolie', '12,00'],
      ['Il Macellaio', 'Fior di latte, rundersalami, rucola, Parmezaanse kaas, olijfolie', '12,00'],
      ['Vegan Panino', 'Vegan mozzarella, paprika, aubergine, courgette, sla', '12,00'],
    ]},
  ]},
  bambini: { photo: 'img/pizza-pomodorini.webp', groups: [
    { h: 'Pizza bambino', sub: 'als konijntje gevormd: + € 3,50', items: [
      ['Mini Margherita', 'Tomatensaus, fior di latte, basilicum, olijfolie', '9,50'],
      ['Mini Prosciutto', 'Tomatensaus, fior di latte, prosciutto, olijfolie', '10,50'],
      ['Mini Beef Salami (halal)', 'Tomatensaus, fior di latte, rundersalami, olijfolie', '10,50'],
      ['Mini Bianca', 'Fior di latte, buffelmozzarella, Parmezaanse kaas, olijfolie', '10,50'],
    ]},
    { h: 'Pasta, sides en dolci', items: [
      ['Mini Pasta', 'Penne of tagliatelle, met tomatensaus, kaassaus of bolognese', '8,00'],
      ['Mini Fries', 'Krokante friet met mayo, ketchup of mosterd', '3,75'],
      ['Mini Salad', 'Slamix, komkommer, tomaat, olijfolie', '6,25'],
      ['Chocolate Pizza Balls', 'Gefrituurde pizzabolletjes met suiker en gesmolten chocolade', '7,50'],
      ['Mini Muiz Gelato', 'Ambachtelijk ijs', ASK],
    ]},
    { h: 'Drinken voor kids', small: true, items: [
      ['Biologische sinaasappelsap', '', '3,75'],
      ['Appelsap', '', '3,50'],
      ['Melk', '', '2,00'],
      ['Klein bruisend water', '', '3,00'],
      ['Babyccino', 'Koemelk (biologisch), soja- of havermelk met chocoladepoeder', '3,75'],
    ]},
  ]},
  vegan: { photo: 'img/salades.webp', groups: [
    { h: 'Vegan menu', sub: 'alles volledig plantaardig', items: [
      ['Italian Grill Veggies Platter', 'Paprika, aubergine, courgette, rucola', '8,50'],
      ['Shared Large Vegan Seasonal Italian Platter', 'Zongedroogde tomaat, artisjok, paprika, aubergine, courgette, rucola, taggiasca-olijven', ASK],
      ['Seasonal Soup', 'Soep van het seizoen', ASK],
      ['Vegan Panino', 'Vegan mozzarella, paprika, aubergine, courgette, sla', '12,00'],
      ['Mediterranea Salad', 'Komkommer, slamix, taggiasca-olijven, maïs, zongedroogde tomaat, olijfolie', '12,50'],
      ['Marinara', 'San Marzano-tomatensaus, knoflookolie, oregano, basilicum', '13,00'],
      ['Vegan Summer Time', 'Tomatensaus, vegan mozzarella, gegrilde aubergine, zongedroogde tomaat, kappertjes, rucola', '17,00'],
      ['Vegan pasta van de dag', 'Vraag het ons team', ASK],
      ['Vegan dessert van de dag', 'Vraag het ons team', ASK],
    ]},
  ]},
  drinken: { photo: 'img/gelato.webp', groups: [
    { h: 'Caffetteria', items: [
      ['Espresso', '', '3,20'],
      ['Dubbele espresso', '', '3,20'],
      ['Italian Style American Coffee', '', '3,20'],
      ['Latte macchiato', '', '3,20'],
      ['Cappuccino', '', '3,75'],
      ['Warme chocolademelk', 'Koemelk (biologisch), soja- of havermelk. Slagroom + € 0,50', '3,50'],
      ['Thee', 'Earl grey, munt, gember, mango, groene thee, chai, kamille, rooibos, verse munt', '3,75'],
    ]},
    { h: 'Frisdrank en water', items: [
      ['Coca-Cola / Coca-Cola Zero', '', '3,20'],
      ['Fanta / Sprite Zero', '', '3,20'],
      ['Red Bull', '', '3,75'],
      ['San Pellegrino', 'Orange, lemonade, red orange, clementina, chinotto', '3,50'],
      ['Crodino', '', '3,00'],
      ['Biologische sinaasappelsap', '', '3,75'],
      ['Appelsap', '', '3,50'],
      ['Estathé perzik of citroen', 'Italiaanse ijsthee', '3,75'],
      ['Panna of San Pellegrino 0,5 l', '', '3,00'],
      ['Panna of San Pellegrino 0,75 l', '', '4,50'],
    ]},
    { h: 'Cocktails', items: [
      ['Aperol Spritz', '', '11,00'],
      ['Limoncello Spritz', '', '11,00'],
      ['Espresso Martini', '', '11,00'],
      ['Sgroppino', '', '11,50'],
      ['Negroni', '', '11,00'],
    ]},
    { h: 'Wijn per glas', items: [
      ['Merlot', '', '5,50'],
      ['Pinot Grigio', '', '5,50'],
      ['Pinot Grigio rosé', '', '5,50'],
      ['Zoete wijn Zibibbo (Sicilië)', '', '5,50'],
      ['Prosecco', '', '7,00'],
    ]},
    { h: 'Amari', items: [
      ['Frangelico', '', '7,50'],
      ['Grappa Barrique', '', '7,50'],
      ['Averna', '', ASK],
      ['Klassieke Italiaanse amari', 'Vraag naar wat er is', ASK],
    ]},
  ]},
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const panels = document.getElementById('panels');
Object.entries(MENU).forEach(([key, tab], i) => {
  const p = document.createElement('div');
  p.className = 'panel'; p.id = 'tab-' + key; p.setAttribute('role', 'tabpanel');
  p.setAttribute('aria-labelledby', 't-' + key); p.tabIndex = 0;
  if (i) p.hidden = true;
  p.innerHTML = tab.groups.map(g => `
    <div class="group${g.small ? ' small' : ''}">
      <h3>${esc(g.h)}${g.sub ? `<span>${esc(g.sub)}</span>` : ''}</h3>
      <ul>${g.items.map(([n, d, pr]) => `
        <li><div class="row"><span class="dish">${esc(n)}</span><span class="lead" aria-hidden="true"></span><span class="price${pr === ASK ? ' ask' : ''}">${pr === ASK ? ASK : (pr.startsWith('+') ? '+ € ' + pr.slice(1) : '€ ' + pr)}</span></div>${d ? `<p>${esc(d)}</p>` : ''}</li>`).join('')}
      </ul>
    </div>`).join('');
  panels.appendChild(p);
});

const tabs = [...document.querySelectorAll('[role=tab]')];
const photo = document.getElementById('menu-photo');
function show(t, focus) {
  tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  const key = t.getAttribute('aria-controls').slice(4);
  if (photo && MENU[key]) photo.src = MENU[key].photo;
  if (focus) t.focus();
  t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(t));
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(tabs[(i + 1) % tabs.length], true);
    if (e.key === 'ArrowLeft') show(tabs[(i - 1 + tabs.length) % tabs.length], true);
  });
});

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); document.body.classList.remove('nav-open');
}));

// Header shadow after scrolling
const bar = document.getElementById('top-bar');
const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Demo forms: nothing is sent
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.querySelector('.form-msg').textContent = 'Dit is een voorbeeld: er is niets verstuurd.';
}));

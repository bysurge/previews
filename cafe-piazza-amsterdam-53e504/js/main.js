(function () {
  // mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // ---------- menu data (from cafepiazza.nl, descriptions translated) ----------
  // [name, description, price, recommended]
  var STD = [
    { id: 'voor', label: 'Voorgerechten', items: [
      ['Carpaccio Classico', 'Runder­carpaccio met rucola en Parmezaanse kaas', 16.5],
      ['Beef Tartar', 'Handgesneden rundvlees van topkwaliteit met eidooier en klassieke garnituren', 18],
      ['Burrata con Pesto', 'Romige, zachte burrata met huisgemaakte basilicumpesto, tomatengranita en een scheutje balsamico', 14.2],
      ['Crispy Calamari', 'Verse inktvisringen met citroenmayonaise', 14.5],
      ['Zuppa del Giorno', 'Soep van de dag', 8.9],
      ['Gathering of small fish', 'Verse, krokant gebakken ansjovis in een kruidig beslag', 15.2],
      ['Bruschetta', 'Geroosterd brood met tomaat, verse basilicum en knoflook, met olijfolie en zout', 8.9],
      ['Crispy bread', 'Krokant brood met knoflookboter en tapenade', 6.6]
    ]},
    { id: 'vlees', label: 'Vlees & vis', items: [
      ['Succosa con Formaggio', 'Rolletjes varkenshaas met mozzarella in Parmaham en verse salie, in een zachte saus met balsamico; met geroosterde krieltjes en verse salade', 31.2],
      ['Saltimbocca alla Romana', 'Gebakken kalfsschnitzels met prosciutto en salie, gestoofd in boter en droge rode wijn; met krieltjes en een frisse groene salade', 31.5],
      ['Pollo al funghi', 'Gebakken kipfilet met romige champignonsaus, met friet en verse salade', 29.5],
      ["Costolette d'agnello in crosta di pistacchi", 'Lamskoteletjes in een korst van pistache, met krieltjes en verse salade', 33.2],
      ['Pork cutlet', 'Gepaneerde varkenskotelet met een goudbruin korstje en mals vlees; met geroosterde krieltjes en seizoensgroenten uit de oven', 36],
      ['Confit de Canard', 'Langzaam gegaarde eendenbout, mals en vol van smaak; met krieltjes en gekaramelliseerde wortel', 35, true],
      ['Salmone con Gamberi', 'Zalmfilet in verse boter gebakken, met garnalen, peterselie en kappertjes; met krieltjes en rucolasalade met tomaat en balsamico', 29.2]
    ]},
    { id: 'salade', label: 'Salades', items: [
      ['Caesar Salad', 'Groene salade met ansjovis, kip en croutons, aromatische dressing en Parmezaanse kaas', 19.9],
      ['Goat cheese Salad', 'Seizoenssla met geitenkaas en sappige peer, licht rokerige walnoten en honing, afgemaakt met olijfolie', 19.2],
      ['Greek Salad', 'Feta, verse tomaat, rode ui, olijven en kruiden op knapperige sla', 18.1],
      ['Tuna Salad', 'Gemengde sla met tonijn, tomaat, zwarte olijven en een beetje ui, met Franse dressing', 16.4],
      ['Piazza Salad', 'Gemengde sla met appel, spek, rode ui, noten en zongedroogde tomaat, met onze vinaigrette', 18.7]
    ]},
    { id: 'pasta', label: "Pasta's", items: [
      ['Spaghetti al tartufo', 'Spaghetti met romige truffelsaus, verse rucola en Parmezaanse kaas', 22.1],
      ['Spaghetti al Parmigiano Reggiano', 'Spaghetti al dente, afgemaakt in een wiel gerijpte Parmigiano Reggiano met boter en room, voor een zijdezachte saus. Een tijdloze Italiaanse klassieker', 26.5, true],
      ['Tagliatelle di Gamberetti', 'Verse pasta met garnalen en courgette in een romige roze tomatensaus, met Parmezaanse kaas', 23.2],
      ['Penne alla Arabiata', 'Pasta in pittige tomatensaus met Parmezaanse kaas', 16.5],
      ['Ravioli Verde', 'Gevulde pasta met spinazie en ricotta in een romige saus met spek, champignons en Parmezaanse kaas', 19.9],
      ['Spaghetti alla bolognese', 'Pasta met traditionele bolognesesaus en Parmezaanse kaas', 20.1],
      ['Homemade Lasagne', 'Huisgemaakte lasagne bolognese met premium rundvlees, verse wortel en selderij', 22.1],
      ['Penne Carbonara', 'Pasta carbonara met spek, ei, kaas, doperwten, verse peterselie en Parmezaanse kaas', 20.5],
      ['Pierogi', 'Oost-Europese huisgemaakte pasta: een volle bord dumplings met spek, gebakken ui en crème fraîche. Vraag naar de vulling van vandaag', 21.8]
    ]},
    { id: 'pizza', label: "Pizza's", items: [
      ['Pizza di Parma', 'Tomatensaus, mozzarella, Parmaham, rucola en Parmezaanse kaas', 20],
      ['Piazza Pizza Suprema', 'Het meesterstuk van onze koks: onze eigen bodem met romige mozzarella, biologisch vlees en zoete ui', 25.9],
      ['Pizza Sienna', 'Onze must-try, heerlijk kazig: room, champignons, sappige peer, gorgonzola en walnoten', 19.9],
      ['Pizza Verdura', 'Vegetarisch, met tomatensaus, een mix van kazen en groenten van de lokale markt', 18],
      ['Pizza Peperoni', 'Tomatensaus, mozzarella en pittige peperoni', 19],
      ['Pizza al Tonno', 'Tomatensaus, mozzarella, tonijn en verse rode ui', 19],
      ['Pizza al Formaggio', 'Tomatensaus met verschillende Italiaanse kazen', 18]
    ]},
    { id: 'dessert', label: 'Desserts', items: [
      ['Mono dessert', 'Het mysterie-dessert: vraag ons wat we vandaag hebben gemaakt', 12, true],
      ['Gelato Misto', 'Italiaans ijs met slagroom', 7.9],
      ['Cheese platter', 'Een zorgvuldig gekozen selectie fijne kazen, met gedroogde dadels en pruimen', 14.2],
      ['Torta di Formaggio al limone', 'Volledig huisgemaakte cheesecake met citroen en Italiaanse meringue, met aardbeien', 9.5, true],
      ['Tiramisu', 'Koffiedessert met lange vingers, amaretto en een romige kaaslaag (bevat alcohol)', 8.9],
      ['Panna Cotta', 'Originele huisgemaakte Noord-Italiaanse pudding met fruitsaus en notengranola', 8.9]
    ]},
    { id: 'dranken', label: 'Dranken', drinks: true }
  ];

  var GF = [
    { id: 'gvoor', label: 'Voorgerechten', items: [
      ['Carpaccio Classico', 'Runder­carpaccio met rucola en Parmezaanse kaas', 17],
      ['Caprese', 'Mozzarella met tomaat, basilicum en balsamico', 14.2],
      ['Rucola Salad', 'Rucolasalade met Parmezaanse kaas', 8.7],
      ['Beef Tartar', 'Handgesneden rundvlees van topkwaliteit met eidooier en klassieke garnituren', 18],
      ['Soup', 'Soep van de dag', 10.5],
      ['Bruschetta', 'Geroosterd brood met tomaat, verse basilicum en knoflook, met olijfolie en zout', 10.2]
    ]},
    { id: 'gpizza', label: "Pizza's", warn: true, items: [
      ['Pizza di Carne', 'Tomatensaus, mozzarella, salami, ham en pittige peperoni', 24],
      ['Pizza di Parma', 'Tomatensaus, mozzarella, Parmaham, rucola en Parmezaanse kaas', 23],
      ['Pizza Peperoni', 'Tomatensaus, mozzarella en pittige peperoni', 22],
      ['Pizza Sienna', 'Onze must-try, heerlijk kazig: room, champignons, sappige peer, gorgonzola en walnoten', 20],
      ['Pizza di Capra', 'Room, mozzarella, geitenkaas, Parmaham, zwarte olijven, zongedroogde tomaat en rucola', 20]
    ]},
    { id: 'gvlees', label: 'Vlees & vis', items: [
      ['Succosa con Formaggio', 'Rolletjes varkenshaas met mozzarella in Parmaham en verse salie, in een zachte saus met balsamico; met verse salade en glutenvrije pasta of quinoa', 30],
      ['Pollo al funghi', 'Gebakken kipfilet met romige champignonsaus; met verse salade en glutenvrije pasta of quinoa', 30],
      ['Confit de Canard', 'Langzaam gegaarde eendenbout met krieltjes en gekaramelliseerde wortel. Een verfijnde klassieker, hartig en zoet in balans', 35, true],
      ["Costolette d'agnello in crosta di pistacchi", 'Lamskoteletjes in een korst van pistache, met krieltjes en verse salade', 35],
      ['Salmone con Gamberi', 'Zalmfilet in verse boter gebakken, met garnalen, peterselie en kappertjes; met glutenvrije pasta of quinoa en rucolasalade met tomaat en balsamico', 31]
    ]},
    { id: 'gsalade', label: 'Salades', items: [
      ['Caesar salad', 'Gemengde groene salade met ansjovis en kip, Parmezaanse kaas en onze Caesar-dressing', 22],
      ['Goat cheese salad', 'Seizoenssla met geitenkaas en sappige peer, licht rokerige walnoten en honing, afgemaakt met olijfolie', 20],
      ['Greek salad', 'Feta, verse tomaat, rode ui, olijven en kruiden op knapperige sla', 19],
      ['Tuna Salad', 'Gemengde sla met tonijn, tomaat, zwarte olijven en ui, met onze Franse dressing', 19],
      ['Piazza Salad', 'Gemengde sla met spinazie, appel, spek, rode ui, noten en zongedroogde tomaat, een vleugje cheddar en onze vinaigrette', 20]
    ]},
    { id: 'gpasta', label: "Pasta's", intro: "Kies je glutenvrije pasta: penne, fusilli of spaghetti.", items: [
      ['Roman Aglio Olio e Peperoncino', 'Traditionele Italiaanse pasta met verse knoflook, olijfolie en rode peper, met peterselie en Parmezaanse kaas', 20],
      ['Pasta di Gamberetti', 'Pasta met garnalen en courgette in een romige roze tomatensaus, met Parmezaanse kaas', 23],
      ['Pasta alla Arabiata', 'Pasta in pittige tomatensaus met Parmezaanse kaas', 19],
      ['Pasta Cacio e Pepe', 'De Romeinse eenvoud: pasta in een romige pecorinosaus met zwarte peper en Parmezaanse kaas, met serranoham en Parmezaanse chips', 25, true],
      ['Pasta alla bolognese', 'Pasta met traditionele bolognesesaus en Parmezaanse kaas', 22],
      ['Verde Pasta', 'Pasta met huisgemaakte pesto, zongedroogde tomaat en Parmezaanse kaas', 22],
      ['Pasta al Tartufo', 'Pasta met romige truffelsaus, verse rucola en Parmigiano Reggiano', 24],
      ['Homemade Lasagne', 'Huisgemaakte lasagne bolognese met rundvlees, verse wortel en selderij', 24],
      ['Roman Pasta Carbonara', 'Romeinse carbonara met spek, ei, kaas, doperwten, verse peterselie en Parmezaanse kaas', 22]
    ]},
    { id: 'gdessert', label: 'Desserts', items: [
      ['Sgroppino', 'Beroemde Venetiaanse specialiteit: een frisse, romige sorbetdrank (bevat alcohol)', 10.7],
      ['Gelato Misto', 'Italiaans ijs met slagroom', 9.7],
      ['Panna Cotta', 'Originele huisgemaakte Noord-Italiaanse pudding met fruitsaus', 10.7],
      ['Tartufo Nero', 'Chocoladetruffeldessert met drie soorten chocolade', 10.7],
      ['Caffè Speciale Italian', 'Met amaretto en slagroom', 10.3],
      ['Caffè Speciale Irish', 'Met Jameson whisky en slagroom', 10.3],
      ['Caffè Speciale Jamaica', 'Met Tia Maria en slagroom', 10.3],
      ['Dolci senza glutine', 'Vraag naar het glutenvrije dessert van vandaag', null]
    ]}
  ];

  // drinks: [name, price, note]
  var DRINKS = [
    ['Fris', [
      ['Coca-Cola', '3,30'], ['Coca-Cola Light', '3,30'], ['Fanta', '3,30'], ['Fanta Cassis', '3,30'], ['Sprite', '3,30'],
      ['Tonic', '3,30'], ['Bitter Lemon', '3,30'], ['Sparkling Lipton Ice Tea', '3,30'], ['Green Lipton Ice Tea', '3,30'], ['Nestea', '3,30'],
      ['Appelsap', '3,30'], ['Jus d\'orange', '3,30'], ['Fristi', '3,30'],
      ['Bio perensap De Perelaere', '3,30', 'Mild, van verschillende perenrassen, met stukjes fruit'],
      ['Red Bull', '6,50'],
      ['Acqua Panna 0,3 l', '3,30'], ['Acqua Panna 0,75 l', '6,00'], ['San Pellegrino 0,3 l', '3,30'], ['San Pellegrino 0,75 l', '6,00']
    ]],
    ['Rode wijn', [
      ["Montepulciano d'Abruzzo (Italië)", 'glas 5,20 · karaf 21,00 · fles 26,00'],
      ['Principesco Merlot del Venezie (Italië)', 'glas 5,60 · karaf 22,50 · fles 28,00'],
      ["Gambino Feu d'O Rosso (Italië)", 'fles 29,00'],
      ['Poggio al Casone, Chianti Superiore (Italië)', 'fles 35,00'],
      ['Villa Sopita Sangiovese di Puglia (Italië)', 'fles 28,00'],
      ['Torre del Falasco Valpolicella Superiore (Italië)', 'fles 49,00'],
      ['Chianti Castellani Pontadera (Italië)', 'fles 32,00'],
      ['Amarone della Valpolicella (Italië)', 'fles 68,00'],
      ['Barolo Neirano (Italië)', 'fles 50,00'],
      ["Barbera d'Asti Ricossa Antica (Italië)", 'fles 45,00'],
      ['Monte Rosso Sweet (Italië)', 'fles 24,00'],
      ['Les Foncanelles Merlot (Frankrijk)', 'fles 26,00'],
      ['Eagle Creek Ruby Cabernet (Californië)', 'fles 24,00']
    ]],
    ['Rosé', [
      ['Fedele Rosé Sangiovese Rubicone (Italië)', 'glas 5,20 · karaf 21,00 · fles 26,00'],
      ['Pasqua Pinot Grigio Rosé Mater Anna (Italië)', 'fles 26,00'],
      ['Valpantena Bardolino Chiaretto (Italië)', 'fles 30,00']
    ]],
    ['Witte wijn', [
      ['Orvieto Classico (Italië)', 'glas 5,20 · karaf 21,00 · fles 26,00'],
      ["Trebbiano d'Abruzzo (Italië)", 'glas 5,20 · karaf 21,00 · fles 26,00'],
      ["Gambino Feu d'O Bianco (Italië)", 'fles 29,00'],
      ['Couleurs du Sud Sauvignon Blanc', 'fles 27,00'],
      ['Principesco Chardonnay del Venezie (Italië)', 'fles 24,00'],
      ['Torre del Falasco Soave Classico (Italië)', 'fles 33,00'],
      ['Bio Rebe Pinot Grigio (Italië)', 'fles 24,00'],
      ['Mosketto Sweet', 'fles 26,50'],
      ["Anne de Laweis Riesling d'Alsace (Frankrijk)", 'fles 28,00'],
      ['Vinus Chardonnay Montagnac (Frankrijk)', 'fles 30,00'],
      ['Eagle Creek Chardonnay (Californië)', 'fles 24,00']
    ]],
    ['Bubbels', [
      ['Prosecco Villa Cornaro (Italië)', 'glas 5,00 · fles 27,00'],
      ["Poggio Reale Lambrusco dell'Emilia (Italië)", 'glas 4,20 · karaf 19,00 · fles 22,50']
    ]],
    ['Bier van de tap', [
      ['Warsteiner', '0,3 l 4,30 · 0,5 l 6,50'],
      ['Bavaria', '0,3 l 4,30 · 0,5 l 6,50'],
      ['Seizoensbier: La Trappe Witte Trappist', '5,50']
    ]],
    ['Bier op fles', [
      ['Corona', '5,70'], ['Peroni', '4,50'], ['Zywiec (Polen) 0,5 l', '6,00'], ['Zlaty Bazant (Slowakije)', '6,00'],
      ['La Trappe Bruin', '5,30'], ['Cornet Blond Oaked', '5,30'], ['Bird of Prey IPA', '5,00'], ['Rodenbach Fruitage', '5,40'],
      ['Bavaria Radler', '5,00'], ['Strongbow Cider', '5,00'], ['Bier 0%', '4,70'],
      ['Daura 4,5%', '5,20', 'Glutenvrij']
    ]],
    ['Aperitief', [
      ['Aperol Spritz', '10,00'], ['Spritz Campari', '10,00'], ['Martini Bianco / Rosso', '5,50'], ['Porto', '5,50']
    ]],
    ['Sterke drank en likeur', [
      ['Grappa Chardonnay', '5,50'], ['Limoncello', '5,20'], ['Sambuca', '5,20'], ['Averna', '5,50'], ['Ramazzotti', '5,50'],
      ['Disaronno Amaretto', '5,50'], ['Frangelico', '5,20'], ['Baileys', '5,20'], ['Kahlua', '5,20'], ['Tia Maria', '5,20'],
      ['Cointreau', '5,20'], ['Grand Marnier', '5,30'], ['Drambuie', '5,50'], ['Malibu', '5,50'], ['Licor 43', '5,50'],
      ['Vodka (Smirnoff, Wyborowa)', '5,50'], ['Vodka Pravda', '6,50'], ['Vodka Belvedere', '7,50'], ['Zubrowka', '5,50'],
      ['Soplica kers of zwarte bes', '5,50'],
      ['Gin Gordon\'s', '5,50'], ['Gin Bombay Sapphire', '6,50'], ['Gin Hendrick\'s', '7,50'],
      ['Bacardi', '5,50'], ['Captain Morgan Jamaica Rum', '5,00'], ['Tequila', '5,20'], ['Tequila Don Julio', '10,50'],
      ['VAT 69', '4,90'], ['The Famous Grouse', '5,00'], ['Johnnie Walker Red Label', '5,20'], ['Jack Daniel\'s', '5,70'],
      ['Ballantine\'s', '5,70'], ['Jim Beam', '5,70'], ['Jameson', '5,70'], ['Balvenie 12 jaar', '9,00'], ['Lagavulin 16 jaar', '10,00'],
      ['Cognac Joseph Guy', '6,20'], ['Cognac Rémy Martin VSOP', '7,50'], ['Armagnac Sauval VSOP', '7,80']
    ]]
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function price(p) { return p == null ? '' : p.toFixed(2).replace('.', ','); }

  function itemsHtml(sec) {
    var h = '';
    if (sec.warn) h += '<p class="panel-warn"><strong>Let op:</strong> onze glutenvrije pizzabodem is niet veilig bij coeliakie, want hij wordt in dezelfde oven gebakken als de gewone pizza\'s. Alle andere gerechten op deze kaart zijn wel veilig bij coeliakie.</p>';
    if (sec.intro) h += '<p class="panel-intro">' + esc(sec.intro) + '</p>';
    h += '<ul class="items">';
    sec.items.forEach(function (it) {
      h += '<li class="item"><div class="item-top"><span class="item-name">' + esc(it[0]) + (it[3] ? '<span class="tip">aanrader</span>' : '') +
        '</span><span class="item-price">' + price(it[2]) + '</span></div><p class="item-desc">' + esc(it[1]) + '</p></li>';
    });
    return h + '</ul>';
  }
  function drinksHtml() {
    var h = '<div class="drinks">';
    DRINKS.forEach(function (g) {
      h += '<div class="dgroup"><h3>' + esc(g[0]) + '</h3>';
      g[1].forEach(function (d) {
        h += '<div class="drow"><span>' + esc(d[0]) + (d[2] ? '<small>' + esc(d[2]) + '</small>' : '') + '</span><span>' + esc(d[1]).split(' · ').join('<br>') + '</span></div>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  var tabs = document.getElementById('tabs');
  var panels = document.getElementById('panels');
  var note = document.getElementById('gf-note');
  var swStd = document.getElementById('sw-std');
  var swGf = document.getElementById('sw-gf');

  var sets = {};
  function build(card, data) {
    var row = document.createElement('div');
    row.className = 'tabs'; row.setAttribute('role', 'tablist');
    row.setAttribute('aria-label', card === 'gf' ? 'Onderdelen van de glutenvrije kaart' : 'Onderdelen van de kaart');
    var box = document.createElement('div');
    data.forEach(function (sec, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 't-' + sec.id;
      b.setAttribute('aria-controls', 'p-' + sec.id);
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.textContent = sec.label;
      b.addEventListener('click', function () { select(row, box, sec.id); });
      row.appendChild(b);
      var p = document.createElement('div');
      p.className = 'panel'; p.id = 'p-' + sec.id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
      if (i !== 0) p.hidden = true;
      p.innerHTML = sec.drinks ? drinksHtml() : itemsHtml(sec);
      box.appendChild(p);
    });
    tabs.parentNode.insertBefore(row, tabs);
    panels.appendChild(box);
    sets[card] = [row, box];
  }
  build('std', STD); build('gf', GF);
  tabs.parentNode.removeChild(tabs);
  function render(card) {
    ['std', 'gf'].forEach(function (k) { sets[k][0].hidden = k !== card; sets[k][1].hidden = k !== card; });
    swStd.setAttribute('aria-selected', card === 'std' ? 'true' : 'false');
    swGf.setAttribute('aria-selected', card === 'gf' ? 'true' : 'false');
    note.hidden = card !== 'gf';
  }
  function select(row, box, id) {
    row.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b.id === 't-' + id ? 'true' : 'false'); });
    box.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.id !== 'p-' + id; });
  }
  swStd.addEventListener('click', function () { render('std'); });
  swGf.addEventListener('click', function () { render('gf'); });
  document.querySelectorAll('[data-open-gf]').forEach(function (a) { a.addEventListener('click', function () { render('gf'); }); });
  render('std');

  // demo form
  var form = document.getElementById('res-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').hidden = false;
  });
})();

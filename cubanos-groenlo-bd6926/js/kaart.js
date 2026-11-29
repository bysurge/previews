// Menukaarten van Cubanos (overgenomen uit hun eigen PDF's, sept 2026 / juli 2026 / mei 2026)
// item: [naam, prijs, omschrijving, vegaMogelijk]
window.KAART = [
  {
    id: 'diner', tab: 'Diner',
    pdf: ['https://cubanos.nl/wp-content/uploads/2026/10/V4-Menukaart-cubanos-September-2026-1.pdf', 'Menukaart (PDF)'],
    groepen: [
      { t: 'To share', items: [
        ['Nacho Cubanos', '11,50', 'Met tomatensalsa, crème fraîche, guacamole, geraspte kaas, maïs, rode ui, jalapeños, cheddar. + 2,50 pulled chicken, pulled pork, rundergehakt of vega gehakt', 1],
        ['Broodplankje', '8,-', 'Met truffelmayo, pesto, kruidenboter'],
        ['Caribbean garlic bread', '11,50', 'Met cajunboter, kaas, chimichurri, balsamico'],
        ['Borrelplank', '16,50', 'Parmaham, chorizo, albondigas, cajun wings, manchego, brood met dips']
      ]},
      { t: 'Voorgerechten', items: [
        ['Tomaat-paprikasoep', '8,-', 'Met crème fraîche'],
        ['Bonensoep', '8,50', 'Diverse bonen, rundvlees, spekjes'],
        ['Vegan empanada\'s', '11,50', 'Met chipotle alioli'],
        ['Salade gamba', '16,50', 'Spinazie, pijnboompitten, manchego, gamba, truffel-sojadressing'],
        ['Salade crispy chicken', '15,50', 'Sla, guacamole, komkommer, rode ui, maïs, honing-mosterd, crispy chicken of crispy bloemkool', 1],
        ['Carpaccio', '16,-', 'Manchego, rucola, pijnboompitten, zongedroogde tomaten, truffelmayo'],
        ['Quesadilla', '14,50', 'Gevuld met maïs, rode ui, kidneybonen, runder- of vega gehakt, cheddar', 1],
        ['Steak tartaar', '16,50', 'Augurk, kappertjes, ui, mosterd, tabasco, worcestershiresaus, eidooier, 2 stukjes geroosterd brood'],
        ['Gamba\'s al ajillo', '15,50', 'In knoflook-chili-olie'],
        ['Taste of Cuba', '15,50 p.p.', 'Vanaf 2 personen: tomaat-paprikasoep, carpaccio, nacho\'s, vegan empanada\'s']
      ]},
      { t: 'Hoofdgerechten', sub: 'Alle hoofdgerechten worden geserveerd met frites en mayonaise.', items: [
        ['Burrito', '24,50', 'Gevuld met guacamole, tomatensalsa, groente, kaas. Keuze uit: rund (langzaam gegaard draadjesvlees), pulled chicken (Mexicaans gekruid), pulled pork (slow cooked procureur uit de oven) of vega (vegetarisch gehakt)', 1],
        ['Taco trio', '24,50', 'Drie maïstaco\'s gevuld met pulled chicken, pulled pork en rundergehakt, met guacamole, tomatensalsa, groente, kaas'],
        ['Soft shell', '27,-', 'Drie zachte taco\'s met guacamole, maïssalsa, pico de gallo en chipotlemayonaise. Keuze uit gamba, crispy chicken, pulled pork of crispy bloemkool', 1],
        ['Risotto', '25,50', 'Met eekhoorntjesbrood, champignons, spinazie, manchego'],
        ['Cheeseburger', '23,50', 'Runderburger met chipotlemayonaise, sla, tomaat, augurk, rode ui, bacon, cheddar', 1],
        ['Chicken burger', '23,50', 'Kipburger met sla, guacamole, tomaat, rode ui, bacon, cheddar, chipotlemayonaise', 1],
        ['Cuban BBQ burger', '23,50', 'Runderburger met bbq-saus, cheddar, bacon, crispy onions en jalapeño', 1],
        ['Tournedos', '33,50', 'Ossenhaasbiefstuk met groene asperges, pepersaus'],
        ['Chateaubriand', '79,50', '+/- 600 g, mals middendeel van de ossenhaas, geserveerd met pepersaus, cajunboter, chimichurri'],
        ['Caribbean spareribs', '27,50', 'Keuze uit mild of pittig, met chimichurri, chilisaus, knoflooksaus'],
        ['Mixto Cubanos', '31,50', 'Biefstuk, kipdij, spareribs en gegrilde groente. Keuze uit chimichurri, pepersaus of cajunboter'],
        ['Ropa vieja', '26,50', 'Langzaam gegaard rundvlees met verschillende groenten, geserveerd met rijst'],
        ['Vis trio', '27,50', 'Victoriabaars, kabeljauw, zalm, wittewijnsaus, groene asperges'],
        ['Curry de pescado', '27,50', 'Caribische viscurry met gamba\'s, witvis, paprika, courgette, kokos, geserveerd met rijst'],
        ['Coconut chicken', '25,50', 'Met romige kokos-chilisaus, rijst'],
        ['Taste of Havana', '35,- p.p.', 'Vanaf 2 personen: soft taco gamba, tournedos, ropa vieja, coconut chicken']
      ]},
      { t: 'Extra bij te bestellen', items: [
        ['Rijst', '4,50'], ['Extra friet', '4,50'], ['Salade', '4,50'], ['Gegrilde groente', '4,50']
      ]},
      { t: 'Desserts', items: [
        ['Taste of Trinidad', '11,- p.p.', 'Vanaf 2 personen: churros, pastel de nata, lava cake, ijs en slagroom'],
        ['Churro', '9,50', 'Gefrituurd tarwedeeg, bestrooid met kaneelsuiker, met chocoladesaus, vanille-ijs, slagroom'],
        ['Lava cake', '9,50', 'Chocoladetaartje met chocovulling, slagroom, vanille-ijs'],
        ['Crema catalana', '8,50', 'Crème brûlée met slagroom, vanille-ijs'],
        ['Pastel de nata', '9,50', 'Taartje van bladerdeeg met een zoete romige vulling, met slagroom, kaneel, vanille-ijs'],
        ['Baileys cheesecake', '10,50', 'Cheesecake van Baileys met slagroom, vanille-ijs'],
        ['Dame blanche', '8,50', '3 bollen vanille-ijs met chocoladesaus, slagroom'],
        ['Appelcrumble', '8,50', 'Gebakken appel met krokante kruimellaag, vanillesaus, slagroom, vanille-ijs']
      ]},
      { t: 'Kids', items: [
        ['Tomaat-paprikasoep', '5,50'],
        ['Nacho', '7,50', 'Met tomatensalsa, crème fraîche, maïs, geraspte kaas'],
        ['Frikandel, kroket of kipnuggets', '10,50', 'Met friet, appelmoes'],
        ['Kidsburger', '12,50', 'Met sla, tomaat, kaas'],
        ['Spareribs', '12,50', 'Met friet, appelmoes'],
        ['Burrito of taco', '12,50', 'Keuze uit pulled chicken, rundergehakt, pulled pork of vega gehakt'],
        ['Bambino ijsje', '4,50', 'Bolletje vanille-ijs met slagroom, smarties']
      ]},
      { t: 'Special coffees', items: [
        ['Irish coffee', '9,-', 'Koffie met Ierse whisky, slagroom'],
        ['Brazilian coffee', '9,-', 'Koffie met Kahlua, slagroom'],
        ['Spanish coffee', '9,-', 'Koffie met Licor 43, slagroom'],
        ['French coffee', '9,-', 'Koffie met Grand Marnier, slagroom'],
        ['Italian coffee', '9,-', 'Koffie met Amaretto, slagroom'],
        ['Baileys coffee', '9,-', 'Koffie met Baileys, slagroom'],
        ['Kiss of fire', '9,-', 'Koffie met Tia Maria, Cointreau, slagroom']
      ]}
    ]
  },
  {
    id: 'lunch', tab: 'Lunch & borrel',
    pdf: ['https://cubanos.nl/wp-content/uploads/2026/10/V2-Lunch-borrelkaart-cubanos-september-2026-gecomprimeerd.pdf', 'Lunch- en borrelkaart (PDF)'],
    groepen: [
      { t: 'Lunch', items: [
        ['Tomaat-paprikasoep', '8,-', 'Met crème fraîche'],
        ['Bonensoep', '8,50', 'Diverse bonen, rundvlees, spekjes'],
        ['Vegan empanada\'s', '11,50', 'Met chipotle alioli'],
        ['Salade gamba', '16,50', 'Spinazie, pijnboompitten, manchego, gamba, truffel-sojadressing'],
        ['Salade crispy chicken', '15,50', 'Sla, guacamole, komkommer, rode ui, maïs, honing-mosterd, crispy chicken of crispy bloemkool', 1],
        ['12 uurtje', '14,50', 'Gebakken ei, ham en kaas, tomaat-paprikasoep, rundvleeskroket', 1],
        ['Kroketten op brood', '12,50', 'Twee rundvleeskroketten, op wit of bruin brood'],
        ['Tosti ham kaas', '9,50', 'Met tortillachips, chilisaus, ketchup', 1],
        ['Tosti pulled pork', '13,50', 'Met pulled pork, rode ui, cheddar, tortillachips, chilisaus'],
        ['Tosti Cubanos', '13,50', 'Met rundergehakt, maïs, kidneybonen, rode ui, cheddar, tortillachips en chilisaus', 1],
        ['Tuna melt', '13,50', 'Tonijnsalade, cheddar'],
        ['Uitsmijter', '13,50', 'Met ham en kaas, op wit of bruin brood', 1],
        ['Cheeseburger', '23,50', 'Runderburger met chipotlemayonaise, sla, tomaat, augurk, rode ui, bacon, cheddar', 1],
        ['Chicken burger', '23,50', 'Kipburger met sla, guacamole, tomaat, rode ui, bacon, cheddar, chipotlemayonaise', 1],
        ['Cuban BBQ burger', '23,50', 'Runderburger met bbq-saus, cheddar, bacon, crispy onions, jalapeño', 1],
        ['Caribbean spareribs', '27,50', 'Keuze uit mild of pittig, met chimichurri, chilisaus, knoflooksaus'],
        ['Steak tartaar', '16,50', 'Augurk, kappertjes, ui, mosterd, tabasco, worcestershiresaus, eidooier, 2 stukjes geroosterd brood']
      ]},
      { t: 'Broodjes', items: [
        ['Carpaccio', '14,50', 'Rucola, manchego, pijnboompitten, truffelmayo, zontomaat'],
        ['Cubanos', '14,-', 'Mosterd, augurk, kaas, ham en pulled pork, uit de oven'],
        ['Steak cheese', '15,-', 'Sla, biefstuk, rode ui, cheddar, chipotlemayo'],
        ['Crispy chicken', '14,-', 'Sla, komkommer, tomaat, guacamole, dille-yoghurtdressing', 1],
        ['Parmaham', '14,50', 'Sla, pesto, mozzarella, tomaat en balsamico', 1],
        ['Gerookte zalm', '14,50', 'Rucola, avocado, komkommer, honing-mosterddressing'],
        ['Avocado', '14,50', 'Gepocheerd ei, sla, manchego, tomaat en rode ui'],
        ['Chorizo cheese', '14,50', 'Tomatensalsa, chorizo, mozzarella, manchego, rode ui. Uit de oven', 1]
      ]},
      { t: 'Bij de koffie', items: [
        ['Appeltaart', '4,50', 'Huisgemaakt'],
        ['Pastel de nata', '5,50', 'Taartje van bladerdeeg met een zoete romige vulling, met slagroom'],
        ['Lava cake', '5,50', 'Chocoladetaartje met chocovulling en slagroom']
      ]},
      { t: 'Borrel', items: [
        ['Borrelmix (12 stuks)', '13,-', 'Mix van gefrituurde hapjes'],
        ['Kwekkeboom bitterballen (8 stuks)', '9,50', 'Met mosterd'],
        ['Loaded fries', '9,50', 'Friet, pulled chicken, kaassaus, knoflooksaus', 1],
        ['Nacho Cubanos', '11,50', 'Met tomatensalsa, crème fraîche, guacamole, geraspte kaas, maïs, rode ui, jalapeños, cheddar. + 2,50 pulled chicken, pulled pork, rundergehakt of vega gehakt', 1],
        ['Broodplankje', '8,-', 'Met truffelmayo, pesto, kruidenboter'],
        ['Caribbean garlic bread', '11,50', 'Met cajunboter, kaas, chimichurri, balsamico'],
        ['Borrelplank', '16,50', 'Parmaham, chorizo, albondigas, cajun wings, manchego, brood met dips']
      ]}
    ]
  },
  {
    id: 'takeaway', tab: 'Take-away',
    intro: 'Bestellen en afhalen van 12.00 tot 21.00 uur via 0544-762928. Alle hoofdgerechten worden geserveerd met frites en mayonaise.',
    pdf: ['https://cubanos.nl/wp-content/uploads/2026/07/takeawaykaart-cubanos-juli2026-3.pdf', 'Take-awaykaart (PDF)'],
    groepen: [
      { t: 'Lunch · 12 tot 17 uur', sub: 'Broodjes', items: [
        ['Carpaccio', '14,-', 'Rucola, manchego, pijnboompitten, truffelmayo, zontomaat'],
        ['Cubanos', '13,50', 'Mosterd, augurk, kaas, ham en pulled pork, uit de oven'],
        ['Steak cheese', '14,50', 'Mesclun, biefstuk, rode ui, cheddar en chipotlemayo'],
        ['Parmaham', '14,-', 'Sla, pesto, mozzarella, tomaat en balsamico', 1],
        ['Crispy chicken', '13,50', 'Mesclun, komkommer, tomaat, avocado en dille-yoghurtdressing', 1],
        ['Gerookte zalm', '14,-', 'Rucola, avocado, komkommer, honing-mosterddressing'],
        ['Avocado', '13,50', 'Sla, manchego, tomaat en rode ui'],
        ['Chorizo cheese', '14,-', 'Tomatensalsa, chorizo, mozzarella, manchego en rode ui, uit de oven'],
        ['Hummus', '14,-', 'Spinazie, gegrilde groente, olijven, zongedroogde tomaten en pijnboompitten']
      ]},
      { t: 'Salades', sub: 'Met brood en kruidenboter', items: [
        ['Salade vega', '14,50', 'Spinazie, rode ui, komkommer, olijven, zongedroogde tomaten, frisse dille-yoghurtdressing, hummus, falafel'],
        ['Salade gamba', '15,50', 'Spinazie, pijnboompitten, manchego, gamba en truffel-sojadressing'],
        ['Salade crispy chicken', '14,50', 'Mesclun, avocado, komkommer, rode ui, maïs, honing-mosterd en crispy chicken of crispy bloemkool', 1]
      ]},
      { t: 'Hoofdgerechten', sub: 'Lunch en diner (diner 17 tot 21 uur)', items: [
        ['Burrito', '21,50', 'Gevuld met guacamole, tomatensalsa, groente en kaas. Keuze uit rund (langzaam gegaard draadjesvlees), pulled chicken (Mexicaans gekruid), pulled pork (slow cooked procureur uit de oven) of vega (vegetarisch gehakt)', 1],
        ['Cheeseburger', '19,50', 'Runderburger met chipotlemayonaise, sla, tomaat, augurk, rode ui, bacon en cheddar', 1],
        ['Chicken burger', '19,50', 'Kipburger, guacamole, tomaat, rode ui, bacon, cheddar en chipotlemayonaise', 1],
        ['Caribbean spareribs', '24,50', 'Keuze uit mild of pittig, met chimichurri, chilisaus en knoflooksaus']
      ]},
      { t: 'Alleen bij diner', sub: '17 tot 21 uur', items: [
        ['Zoete aardappel', '21,50', 'Gevuld met kidneybonen, maïs, rode ui en cheddar. Getopt met tomatensalsa, guacamole en crème fraîche'],
        ['Satay de pollo', '22,50', 'Saté van kipdij met pinda-limoensaus, maïssalsa en cassave'],
        ['Tournedos', '28,50', 'Ossenhaasbiefstuk met pepersaus']
      ]}
    ]
  },
  {
    id: 'dranken', tab: 'Dranken',
    pdf: ['https://cubanos.nl/wp-content/uploads/2026/07/drankenkaart-3luik-mei2026.pdf', 'Drankenkaart (PDF)'],
    groepen: [
      { t: 'Bier van de tap', items: [
        ['Grolsch Pils 5%', '0,2 l 3,75 · 0,5 l 7,95', 'Een stevig goudblond bier met een volle smaak'],
        ['Grolsch Weizen 5,1%', '0,3 l 6,25 · 0,5 l 8,95', 'Krachtig, volfris, met de frisheid van citroen'],
        ['Grimbergen Blanche 6%', '6,50', 'Ongefilterd, licht troebel abdijbier met frisfruitige tonen'],
        ['Texels Skuumkoppe 6%', '6,50', 'Ambachtelijk gebrouwen donker witbier met een volle smaak'],
        ['Tripel Karmeliet 8,4%', '6,75', 'Blond, pittig, zacht en fruitig 3-granenbier'],
        ['Homemade rosébier', '6,25', 'Met rood fruit']
      ]},
      { t: 'Bier op fles', items: [
        ['Grolsch 0,0%', '4,50'], ['Grolsch Radler 0,0% of 2,0%', '4,50'], ['Grolsch Weizen 0,0%', '5,75'],
        ['Texels Skuumkoppe 0,0%', '6,-'], ['Desperados 0,0%', '6,-'],
        ['Desperados 5,9%', '6,25', 'Bucket 6 stuks 32,50'],
        ['Corona Extra 5,4%', '6,25', 'Bucket 6 stuks 32,50'],
        ['Viper bucket 6 stuks', '29,50'],
        ['Vedett IPA Extra 5,5%', '6,25', 'Fruitige IPA met de geur van citrusfruit'],
        ['La Chouffe 8%', '6,50', 'Goudgeel blond bier, doordrinkbaar en kruidig'],
        ['Mongozo Mango 3,5%', '6,50', 'Licht bier met een zoete, frisse smaak van mango'],
        ['Gouden Carolus Dubbel 8,5%', '6,50', 'Donker, met karamel en aromatische mouten']
      ]},
      { t: 'Wit', items: [
        ['Pinot Grigio, Castelnuovo · Italië', 'glas 6,- · fles 32,50', 'Rijk aan fruit met een minerale afdronk; peer, meloen, citrus en perzik'],
        ['Verdejo, José Galo · Rueda, Spanje', 'glas 6,50 · fles 35,50', 'Exotisch fruit, citrus, grapefruit, met een licht bittere toets'],
        ['Carta Vieja Sauvignon Blanc · Chili', 'glas 6,50 · fles 35,50', 'Witte aalbes, kruisbes, groene kruiden en limoen'],
        ['Chardonnay, Wente Morning Fog · USA', 'glas 6,95 · fles 37,50', 'Rode appel, vanille en mooi geïntegreerd hout'],
        ['Vino Bianco Sweet Life · Italië', 'glas 6,- · fles 32,50', 'Halfzoet uit de Garda-streek, met tonen van ananas']
      ]},
      { t: 'Rood', items: [
        ['Garnacha, Ainzón · Spanje', 'glas 6,- · fles 32,50', 'Intens fruit: bosbes, zwarte bes, framboos en aardbei'],
        ['Malbec, Andeluna Raíces · Argentinië', 'glas 6,75 · fles 36,50', 'Zwart en blauw fruit, stevige body, zachte tannine'],
        ['Nero di Troia · Italië', 'glas 6,50 · fles 35,50', 'Vanille, kruiden en rood fruit, warme lange afdronk'],
        ['Rioja Crianza, Carpess de Egomei · Spanje', 'glas 6,95 · fles 37,50', '100% tempranillo; wild fruit, vanille en kaneel'],
        ['Amarone Re Pazzo DOCG · Italië', 'fles 70,-', 'Complex, corpulent en fluweelzacht']
      ]},
      { t: 'Rosé en bubbels', items: [
        ['Selva Volpina Rosato · Italië', 'glas 6,- · fles 32,50', 'Fris en fruitig, aardbei en rijpe bramen'],
        ['Bardolino Chiaretto · Italië', 'glas 6,75 · fles 36,50', 'Klassieke rosé van het Gardameer, wilde aardbei en framboos'],
        ['Prosecco, Corte Nova · Italië', 'glas 6,75 · fles 36,50', 'Appel, grapefruit, citrus en acaciabloemen'],
        ['Sofiavento Vino Spumante Brut · Italië', 'fles 47,50', 'Lichtroze spumante van sangiovese, fijne bubbels']
      ]},
      { t: 'Frisdrank', items: [
        ['Pepsi Cola, Pepsi Zero, Sinas, 7Up, Cassis', '3,75'],
        ['Bitter Lemon, Tonic, Rivella, Ginger Ale, Ice Tea / Green', '3,75'],
        ['Sourcy rood', '3,25'], ['Sourcy rood groot', '7,95'],
        ['Sourcy blauw', '3,25'], ['Sourcy blauw groot', '7,50'],
        ['Dubbelfris, appelsap, jus d\'orange, Fristi', '3,75'],
        ['Chocomel (koud), melk', '3,75'], ['Schulp jus', '4,95']
      ]},
      { t: 'Koffie en thee', items: [
        ['Koffie', '3,50'], ['Cappuccino', '3,75'], ['Espresso', '3,50'], ['Dubbele espresso', '5,50'],
        ['Latte macchiato', '4,50'], ['Thee', '3,30'], ['Verse muntthee', '4,30'], ['Verse gemberthee', '4,30'],
        ['Warme chocolademelk', '4,75'], ['Special coffees', '9,-', 'Irish, Brazilian, Spanish, French, Italian, Baileys of Kiss of fire']
      ]},
      { t: 'Gedistilleerd', items: [
        ['Whiskey\'s', '7,50', 'Jameson, Ballantine\'s, Chivas Regal, Buffalo Trace bourbon'],
        ['Jenevers', '4,75', 'Jonge, oude of bessenjenever'],
        ['Tequila Tiscaz Blanco', '6,-'], ['Tequila Don Julio Blanco', '9,95'], ['Sierra Tequila Gold', '6,-'],
        ['Havana Club Cuban Spiced', '6,50'], ['Havana Club White 3 yo', '6,-'], ['Bacardi Carta Blanca', '6,-'],
        ['Bacardi Reserva Ocho 8 yo', '8,50'], ['Captain Morgan Spiced Gold', '6,-'],
        ['Cognac', '7,50', 'Joseph Guy, Rémy Martin'],
        ['P.S.V.', '5,50', 'Rode port, rode port tawny, sherry dry, sherry medium, Martini Bianco, Martini Rosso'],
        ['Likeuren', '5,50', 'Kahlua, Tia Maria, Amaretto, Grand Marnier, Cointreau, Baileys, Limoncello, Licor 43, Campari']
      ]}
    ]
  },
  {
    id: 'cocktails', tab: 'Cocktails',
    intro: 'A journey into the world of cocktails.',
    pdf: ['https://cubanos.nl/wp-content/uploads/2026/07/cocktailkaart-mei2026_.pdf', 'Cocktailkaart (PDF)'],
    groepen: [
      { t: 'Revolución de Cuba', items: [
        ['Sangria 0,75 l', '27,50', 'Heerlijk Spaans, zomers drankje'],
        ['Gin tonic', '11,-', 'Keuze uit komkommer, ananas, limoen of rood fruit'],
        ['Aperol spritz', '9,50', 'Prosecco, Aperol en bruiswater'],
        ['Limoncello spritz', '9,50', 'Prosecco, limoncello en bruiswater'],
        ['Hugo spritz', '9,50', 'Prosecco, vlierbloesem en bruiswater'],
        ['Lillet spritz', '9,50', 'Prosecco, Lillet en bruiswater'],
        ['Mojito classic', '11,-', 'Witte rum, suikersiroop, limoen, munt en bruiswater'],
        ['Mojito rood fruit', '11,-', 'Witte rum, suikersiroop, limoen, munt, bruiswater en rood fruit'],
        ['Mojito ananas', '11,-', 'Witte rum, suikersiroop, limoen, munt, bruiswater en ananas'],
        ['Strawberry daiquiri', '11,-', 'Witte rum, limoen, suikersiroop en aardbei'],
        ['Piña colada', '11,-', 'Malibu, ananas en kokos'],
        ['Cuba libre', '11,-', 'Captain Morgan Spiced Gold, cola en limoensap'],
        ['Culto a la vida', '11,-', 'Bruine rum, cranberry, limoen en suikersiroop'],
        ['Rainbow paradise', '11,50', 'Malibu, blue curaçao, grenadine en ananassap'],
        ['Blue lagoon', '11,-', 'Wodka, blue curaçao, limoensap en 7Up'],
        ['Blue Hawaii', '11,50', 'Wodka, witte rum, blue curaçao, ananassap, limoensap en suikersiroop'],
        ['Sex on the beach', '11,-', 'Wodka, perziklikeur, sinaasappelsap en cranberrysap'],
        ['Long Island iced tea', '13,50', 'Witte rum, wodka, gin, triple sec, tequila, citroen en cola'],
        ['Tequila sunrise', '11,-', 'Tequila, sinaasappelsap en grenadine'],
        ['Pornstar martini', '12,-', 'Wodka, vanille, eiwit, limoen en passievrucht'],
        ['Espresso martini', '12,-', 'Wodka, espresso en Tia Maria'],
        ['Bahama mama', '12,-', 'Witte rum, Malibu, bruine rum, sinaasappelsap, ananassap en grenadine'],
        ['Amaretto sour', '11,50', 'Amaretto, ananassap en limoensap'],
        ['Lemon cheesecake', '12,-', 'Limoncello, Likeur 43, citroensap en room'],
        ['Split', '12,-', 'Likeur 43, sinaasappelsap en room']
      ]},
      { t: 'Cocktail tree', items: [
        ['Spritz tree, 8 of 12 stuks', '70,- / 100,-', 'Keuze uit Aperol, Limoncello, Hugo en Lillet spritz. Combineren mogelijk'],
        ['Cocktail tree, 8 of 12 stuks', '85,- / 120,-', 'Keuze uit pornstar martini, espresso martini en sex on the beach. Combineren mogelijk']
      ]},
      { t: 'Alcoholvrij', items: [
        ['Vir-gin tonic', '8,50', 'Keuze uit komkommer, ananas, limoen of rood fruit'],
        ['Nada colada', '8,50', 'Ananas en kokos'],
        ['Nojito', '8,50', 'Limoen, munt en 7Up'],
        ['Safe sex on the beach', '8,50', 'Sinaasappel, ananas, cranberry en perzik'],
        ['Caribbean swirl', '8,50', 'Passievruchtsap, limoen, suikersiroop en munt'],
        ['Shirley Temple', '8,50', 'Grenadine, 7Up en ginger ale'],
        ['Sunrise', '8,50', 'Grenadine, sinaasappel en 7Up'],
        ['Rainbow', '8,50', 'Grenadine, ananassap en blue curaçao-siroop']
      ]}
    ]
  }
];

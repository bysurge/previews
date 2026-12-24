// Menukaarten Proeflokaal Gorissen, overgenomen uit hun pdf's (diner 11/26, lunch, kinder, borrel, bier, dranken, cocktails 07/26, winter 11/26)
// Item: [nummer, naam, omschrijving, prijs, klassieker?]
window.KAART = [
 { id:'diner', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Dinermenu-4-2026.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Dinner-menu-English-4-2026.pdf'], label:"Diner: Oma's Küche",
   intro:"Geïnspireerd op de goede, lekkere en eenvoudige keuken van onze oosterburen, met de Gorissen-klassiekers verspreid over de kaart. De kaart wordt doorlopend vernieuwd.",
   meta:["Donderdag en vrijdag 17.00 - 20.00 uur","Zaterdag en zondag 16.00 - 20.00 uur","Maandag t/m woensdag geen diner"],
   note:"✦ = Gorissen-klassieker. Bij het delen van een gerecht geldt een servicetoeslag van € 2,50; de saladebar bij een gedeelde maaltijd kost € 3,00. Bij groepen groter dan 10 personen vragen we wat extra geduld: alles wordt vers bereid. Grotere gezelschappen graag vooraf reserveren en eventueel de gerechtkeuze doorgeven.",
   groups:[
    { t:'Brood', items:[[1,'Spaans breekbrood','Warm breekbrood om samen te delen, met tomatentapenade, aioli en pesto-basilicumtapenade.','7,50']]},
    { t:'Soepen', items:[
      [2,'Italiaanse tomatensoep','Lichtzoete roomsoep met basilicumolie en broodcroutons. Met landbrood en boter.','7,80'],
      [3,'Kippensoep','Heldere kippensoep met soepgroenten. Met landbrood en boter.','7,80'],
      [4,'Franse uiensoep','Volgens authentiek Frans recept, gegratineerd met kaas. Met landbrood en kruidenboter.','9,50']]},
    { t:'Koude voorgerechten', items:[
      [5,'Salade caprese','Dun gesneden tomaat met mozzarella, rucola en aceto di balsamico.','7,50'],
      [6,'Knolselderijcarpaccio','Met rucola, Parmezaanse kaas, pijnboompitten, kappertjes, zongedroogde tomaat en romige truffelmayonaise.','11,50'],
      [7,'Rundercarpaccio','Met rucola, Parmezaanse kaas, pijnboompitten, kappertjes, zongedroogde tomaat en romige truffelmayonaise.','11,50']]},
    { t:'Schnitzels', sub:'Met verse friet of Bratkartoffeln (+ € 1,50). Saladebar inbegrepen.', items:[
      [8,'Schnitzel Wiener Art','Met citroen.','16,90'],
      [9,'Selderijschnitzel','Schnitzel van knolselderij met jagerroomsaus.','17,40'],
      [10,'Schnitzel met champignonroomsaus','Met romige champignonroomsaus.','17,90'],
      [11,'Schnitzel met vierseizoenenpepersaus','','17,90'],
      [12,'Schnitzel met stroganoffsaus','','17,90'],
      [13,'Schnitzel met Hongaarse saus (zig... saus)','Met een rode, zoetzure saus.','17,90'],
      [14,'Schnitzel met paprikaroomsaus','Met een mild pittige paprikaroomsaus en champignons.','17,90'],
      [15,'Schnitzel met jagersaus','Met een romige, donkere jagersaus en champignons.','17,90'],
      [16,'Schnitzel Gorissen','Met gebakken uien, spek en een spiegelei.','18,40'],
      [17,'Schnitzel Hawaii','Met gebakken ananas, gegratineerd met kaas.','18,40'],
      [18,'Schnitzel Hellas','Met Metaxa-roomsaus, knoflook, champignons en paprika.','18,40'],
      [19,'Schnitzel met gebakken champignons','','18,40'],
      [20,'Schnitzel Caesar','Met sla, croutons, Parmezaanse kaas en dressing.','18,90']]},
    { t:'Spareribs', sub:'Met een maïskolf en verse friet of Bratkartoffeln (+ € 1,50). Saladebar inbegrepen.', items:[
      [21,'Spareribs Gorissen Classic','500 g spareribs met BBQ-saus.','24,90',1],
      [22,'Spareribs Gorissen Classic XL','850 g spareribs met BBQ-saus.','29,90',1]]},
    { t:'Rundvlees', sub:'Met verse friet of Bratkartoffeln (+ € 1,50). Saladebar inbegrepen.', items:[
      [23,'Limburgs zuurvlees','Traditioneel Limburgs stoofpotje met rode kool en appeltjes.','18,90'],
      [24,'Big cheeseburger','Stevige 100% Angusburger met gesmolten kaas, huisgemaakte burgersaus en gekaramelliseerde ui.','18,90'],
      [25,'Gorissen-pannetje','Malse ossenhaaspuntjes in een rijkgevulde stroganoffsaus, in een traditioneel pannetje.','23,90'],
      [26,'Bavette met kruidenboter','220 g malse bavette met ambachtelijke kruidenboter.','22,90'],
      [27,'Bavette met champignonroomsaus','220 g malse bavette met romige champignonroomsaus.','24,90'],
      [28,'Bavette met vierseizoenenpepersaus','220 g malse bavette met pittige vierseizoenenpepersaus.','24,90'],
      [29,'Bavette met groenten en chimichurri','250 g bavette met een warme, gebakken groentemix, notenmelange en frisse chimichurri.','26,90']]},
    { t:'Kip', sub:'Met verse friet of Bratkartoffeln (+ € 1,50). Saladebar inbegrepen.', items:[
      [30,'Kipgyros','Met Metaxa-roomsaus, gegratineerd met kaas, in een pannetje.','18,40'],
      [31,'Kip stroganoff','Kip met stroganoffsaus.','18,90'],
      [32,'Gebakken kipfilet','Op een bedje van groenten, met champignonsaus.','18,90'],
      [33,'Bretonse kip','Kipfilets gewikkeld in spek, gegratineerd met brie, honing en aceto di balsamico. Met rösti en cherrytomaten (geen keuze voor friet of Bratkartoffeln).','20,90',1],
      [34,'Kipsaté','200 g / 2 stokjes, met huisgemaakte pindasaus, atjar en kroepoek.','19,90',1],
      [35,'Kipsaté XL','300 g / 3 stokjes, met huisgemaakte pindasaus, atjar en kroepoek.','22,40',1],
      [36,'Kipsaté XXL','400 g / 4 stokjes, met huisgemaakte pindasaus, atjar en kroepoek.','24,90',1]]},
    { t:'Vis', sub:'Saladebar inbegrepen.', items:[
      [37,'Fish & chips','Krokant gebakken visstukken met verse friet en remouladesaus.','17,90'],
      [38,'Gebakken kabeljauwfilet','Met romige vissaus, aardappelgratin en broccoli.','19,90'],
      [39,'Scampi in olijfolie','Circa 750 g scampi in de schaal, gebakken in olijfolie met knoflook, peterselie en citroen.','21,90']]},
    { t:"Pasta's", sub:'Saladebar inbegrepen.', items:[
      [40,'Pasta tartufo','Romige pasta met truffel, afgewerkt met Parmezaanse kaas.','16,90'],
      [41,'Pasta bolognese','Gegratineerd met kaas. Met brood en boter.','17,40',1],
      [42,'Pasta pesto','Pasta met pesto en kipfilet.','18,90'],
      [43,'Pasta scampi','Met scampi en romige kreeftensaus. Met brood en kruidenboter.','19,90',1]]},
    { t:'Wraps', sub:'Saladebar inbegrepen.', items:[
      [44,'Wrap met gebakken groenten','Met crème fraîche, gegratineerd met kaas en afgewerkt met salsasaus.','16,40',1],
      [45,'Wrap met rundergehakt','Met gebakken groenten en crème fraîche, gegratineerd met kaas, met salsasaus.','17,90',1],
      [46,'Wrap met kip','Met kipfilet, gebakken groenten en crème fraîche, gegratineerd met kaas, met salsasaus.','18,90',1]]},
    { t:'Seniorenmenu', sub:'Vertrouwde gerechten in een seniorenportie. Met verse friet of Bratkartoffeln (+ € 1,50), saladebar inbegrepen. Bretonse kip met rösti.', items:[
      [47,'Schnitzel Wiener Art','Met citroen.','15,90'],
      [48,'Schnitzel met champignonroomsaus','','16,90'],
      [49,'Schnitzel met vierseizoenenpepersaus','','16,90'],
      [50,'Schnitzel met stroganoffsaus','','16,90'],
      [51,'Schnitzel met Hongaarse saus (zig..saus)','Met een rode, zoetzure saus.','16,90'],
      [52,'Schnitzel met paprikaroomsaus','Mild pittig, met champignons.','16,90'],
      [53,'Schnitzel met jagersaus','Romig en donker, met champignons.','16,90'],
      [54,'Schnitzel Gorissen','Met gebakken uien, spek en een spiegelei.','17,40'],
      [55,'Schnitzel Hawaii','Met gebakken ananas, gegratineerd met kaas.','17,40'],
      [56,'Schnitzel Hellas','Met Metaxa-roomsaus, knoflook, champignons en paprika.','17,40'],
      [57,'Schnitzel met gebakken champignons','','17,40'],
      [58,'Schnitzel Caesar','Met sla, croutons, Parmezaanse kaas en dressing.','17,90'],
      [59,'Kip stroganoff','','15,00'],
      [60,'Kipgyros','Met Metaxa-roomsaus, gegratineerd met kaas, in een pannetje.','17,40'],
      [61,'Bretonse kip','Kipfilets in spek met brie, honing en aceto di balsamico. Met rösti en cherrytomaten.','19,90'],
      [62,'Spareribs Gorissen Classic','350 g spareribs met BBQ-saus.','19,90']]},
    { t:'Extra sauzen', items:[
      [63,'Mayonaise','','1,25'],[64,'Curry','','1,25'],[65,'Mosterd','','1,25'],[66,'Tomatenketchup','','1,25'],
      [67,'Pindasaus','','2,50'],[68,'Champignonroomsaus','','2,50'],[69,'Vierseizoenenpepersaus','','2,50'],[70,'Stroganoffsaus','','2,50'],
      [71,'Hongaarse saus (zig... saus)','','2,50'],[72,'Paprikaroomsaus','','2,50'],[73,'Jagersaus','','2,50'],[74,'Metaxa-roomsaus','','3,00']]},
    { t:'Bijgerechten', items:[
      [75,'Gebakken champignons','Een extra portie.','2,50'],[76,'Tuut verse friet','','3,00'],[77,'Bratkartoffeln','Gebakken aardappelen met spek en uien.','3,00'],
      [78,'Saladebar','Gebruik van de saladebar.','3,00'],[79,'Tuut verse friet XL','','5,00'],[80,'Bratkartoffeln XL','Gebakken aardappelen met spek en uien.','5,00']]},
    { t:'Desserts', items:[
      [81,'Dessert van de Cheffin','Laat je verrassen door een creatieve dessertcreatie van onze cheffin. Iedere keer net even anders.','8,00'],
      [82,'Vlammende crème brûlée','Klassiek vanilledessert met een geflambeerd suikerlaagje.','8,00'],
      [83,'IJstapas','Drie smaken ijs met een toef slagroom.','8,00'],
      [84,'Dame blanche','Vanilleroomijs verstopt onder een chocoladeplaat, met een toef slagroom.','8,50'],
      [85,'Kaasplankje','Drie zorgvuldig geselecteerde kazen met noten, stroop en druiven.','10,50']]}
   ]},
 { id:'lunch', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Lunch-Menu.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Lunch-Menu-1.pdf'], label:'Ontbijt & lunch',
   intro:'Ontbijten, een proefplankje, een tosti of een uitsmijter: de lunchkaart.',
   meta:['Op openingsdagen van 11.00 tot 17.00 uur (volgens de lunchkaart)'],
   groups:[
    { t:'Ontbijten', items:[
      ['','Engels ontbijt heavy weight','Twee spiegeleieren, twee Engelse worstjes, twee Engels spek, bloedworst, gebakken champignons, twee gefrituurde rösti\'s, witte bonen in tomatensaus, gepelde tomaat, twee toast met boter.','17,95'],
      ['','Engels ontbijt light weight','Eén spiegelei, één Engels worstje, één Engels spek, bloedworst, gebakken champignons, één gefrituurde rösti, witte bonen in tomatensaus, gepelde tomaat, één toast met boter.','15,50'],
      ['','Nederlands ontbijt groot','Koffie, thee of cappuccino; jus d\'orange, appelsap, Chocomel, Fristi of melk; omelet of spiegelei; landbrood, croissant, mini chocoladebroodje, ham, kaas, jam, stroop en hagelslag.','14,50'],
      ['','Frans ontbijtje klein','Croissant met ham en/of kaas, met jam en boter.','3,50']]},
    { t:'Soepen', items:[
      ['','Italiaanse tomatensoep','Met room en basilicumolie.','9,50'],
      ['','Seizoenssoep','Vraag aan de bediening welke soep er is.','9,25'],
      ['','Kippensoep','Met soepgroenten.','9,50'],
      ['','Franse uiensoep','Met uienring en uienbroodje.','9,75']]},
    { t:'Proefplankjes / 12 uurtjes', sub:'Kies drie gerechtjes voor € 16,50, met een frisse salade of vers fruit als garnituur. Extra gerecht € 4,95. Standaard op bruin landbrood.', items:[
      ['','Soepen','Tomatensoep, kippensoep, de beroemde uiensoep van Gorissen of de seizoenssoep.',''],
      ['','Landbrood','Carpaccio met aceto di balsamico en rucola, vitello tonnato met tonijncrème en rucola, of kroket met mosterd.',''],
      ['','Warme gerechten','Omelet met kaas, burger op briochebrood, 3 scampi\'s tempura in kreeftenmayonaise, 3 scampi\'s in knoflookolie met tomaat, of chebureki met kippengehakt en groenten.',''],
      ['','Koude gerechten','Bruschetta met tomaat en basilicum, bruschetta met gerookte zalm, of omgevallen garnalencocktail met cocktailsaus en salade.','']]},
    { t:"Tosti's", items:[
      ['','Ham & kaas','Met tomatenketchup.','8,25'],
      ['','Double Dutch','Met kaas en tomatenketchup.','8,25'],
      ['','Hawaii','Met ananas.','9,25'],
      ['','Wentelteef tosti','Met ham & kaas in een eierroombeslag.','9,75'],
      ['','Gorissen','Met ham & kaas, gebakken paprika, champignons en uien.','11,95'],
      ['','Pratsjgek','Met ham & kaas, overdekt met salsa, verse frieten, mayonaise, ketchup en een gebakken ei.','12,95']]},
    { t:'Broodjes', items:[
      ['','Hollands broodje gezond','Kaas, ham, salade, tomaat, paprika, komkommer, ei, witte kool en roomkaas.','9,95'],
      ['','Baguette Espagnol','Met gebraden groenten, gehakt, gegratineerd met kaas.','12,75'],
      ['','Baguette American','Met pulled pork en ui.','12,95'],
      ['','Baguette Italia','Carpaccio, Parmezaanse kaas, truffelmayonaise, pijnboompitten, rucola en aceto di balsamico.','13,50'],
      ['','Croissant Noorwegen','Noorse zalm, roomkaas, ui, salade en aceto di balsamico.','15,50']]},
    { t:'Eiergerechten', items:[
      ['','Ei Benedict','Spek, hollandaisesaus en gepocheerd ei op briochebrood.','12,95'],
      ['','Boerenomelet','Met gebakken groenten en spek, wit of bruin landbrood.','14,50'],
      ['','Uitsmijter ham & kaas','Wit of bruin landbrood.','10,95'],
      ['','Uitsmijter ham','Wit of bruin landbrood.','10,50'],
      ['','Uitsmijter kaas','Wit of bruin landbrood.','10,50'],
      ['','Spek & ei op landbrood','Wit of bruin landbrood.','10,95']]},
    { t:'Salades', items:[
      ['','Salade Tok Tok','Kip, spekjes, tomaat, ei, croutons, komkommer, paprika en dressing.','18,50'],
      ['','Vegetarische salade','Verrassingssalade met dressing.','17,95']]},
    { t:'Pannenkoeken', items:[
      ['','Naturel','','8,95'],['','Appel kaneel','','10,95'],['','Kaas','','10,95'],['','Spek','','10,95'],['','Spek & kaas','','11,50'],
      ['','Versier-pannenkoek (kids)','Versier je eigen pannenkoek met snoepjes en chocolaatjes, en grijp daarna een verrassing uit de grabbelton.','8,95']]},
    { t:'Bijzonderheden', items:[
      ['','Hollandse kroketten','Twee kroketten met mosterd, wit of bruin landbrood.','10,50'],
      ['','Burger op briochebrood','Gekarameliseerde uien, salade, huisgemaakte burgersaus en een gepocheerd ei.','15,95'],
      ['','Cheeseburger','Kaas, augurk, ui, salade, tomaat en huisgemaakte burgersaus.','16,95'],
      ['','Limburgs zuurvlees','Met verse friet.','17,50'],
      ['','Kipsaté met verse friet','Huisgemaakte satésaus met atjar en gebakken uitjes.','18,75'],
      ['','Wrap vega','Gebakken groenten, gegratineerd met kaas, crème fraîche en salsasaus.','14,95'],
      ['','Wrap gehakt','Gebakken groenten, gegratineerd met kaas, crème fraîche en salsasaus.','16,75'],
      ['','Wrap kip','Gebakken groenten, gegratineerd met kaas, crème fraîche en salsasaus.','18,95']]},
    { t:'Voor erbij', items:[['','Verse friet XL','','4,95'],['','Kleine verse friet','','3,50'],['','Oliehoorn frietsaus','','1,25']]},
    { t:'Vers roomijs & gebak', items:[
      ['','Kinderijs','Fristi-roomijs met slagroom en discodip.','5,95'],
      ['','Coupe Limburg','Rijstepap-roomijs, pudding-greumele-roomijs en vanilleroomijs met slagroom en kaneelsuiker.','8,95'],
      ['','Coupe karamel','Twee bollen Tony\'s karamel-zeezoutroomijs, één bol vanille, slagroom en stukjes karamel.','8,95'],
      ['','Coupe fruit','Bananen-, amarenakersen- en vanilleroomijs met vers fruit en slagroom.','8,95'],
      ['','Warm appelgebak','Met slagroom, poedersuiker en vanillesaus.','6,25']]}
   ]},
 { id:'kids', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Kindermenu-dinermenu-4-2026.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Childrens-menu-dinner-menu-4-English-2026.pdf'], label:'Kindermenu',
   intro:'Kwekcal kookt! Op de achterkant van de kinderkaart staat een kleurplaat: neem hem mee naar huis of geef hem af aan de bar, dan hangen we hem op in het proeflokaal.',
   groups:[
    { t:'Voorgerechten', items:[['K1','Tomatensoepje','','4,00'],['K2','Kippensoepje','','4,00']]},
    { t:'Hoofdgerechten', items:[['K3','Pasta bolognese','','6,50'],['K4','Frietjes met Hollandse snack','Kies uit frikandel, kroket, bitterballen, kipfingers of een vegetarische snack.','7,50']]},
    { t:'Dessert', items:[['K5','Kinderijsje met een verrassing','','5,00']]}
   ]},
 { id:'borrel', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Borrel-Menu.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Snacks-Menu.pdf'], label:'Borrel',
   intro:'Voor bij de speciaalbieren.',
   note:'Brood met smeersels, tapasplanken, nacho\'s en verse friet kunnen tot 20.00 uur worden besteld.',
   groups:[
    { t:'Borrelkaart', items:[
      ['','Brood met smeersels','','7,50'],['','Oude kaassticks (8 stuks)','','9,75'],['','Frikandelletjes (15 stuks)','','8,75'],
      ['','Bitterballen (10 stuks)','','8,50'],['','Bitterballen (20 stuks)','','15,95'],['','Luxe bittergarnituur (15 stuks)','','13,50'],
      ['','Luxe bittergarnituur (30 stuks)','','25,50'],['','Verse friet XL','','4,95'],['','Kipfingers (15 stuks)','','9,95'],
      ['','Calamarisringen (10 stuks)','','8,50'],['','Uienringen (10 stuks)','','7,95'],['','Gorissen taco nacho\'s','','17,95'],
      ['','Gorissen vega nacho\'s','','14,95'],['','Kleine tapasplank','','16,50'],['','Grote tapasplank','','22,95'],
      ['','Lay\'s paprika','','1,85'],['','Lay\'s naturel','','1,85']]}
   ]},
 { id:'bier', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Bier-Menu.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Beer-Menu.pdf'], label:'Bier',
   intro:'Brand bier al sinds 1947 aan de tap, Gorissen Blond en Gorissen Tripel van het vat en drie wisselbieren. Vraag ook naar de speciaalbierproefplank met unieke speciaalbieren die vaak wisselen.',
   groups:[
    { t:'Pilsener', items:[['','Brand Pils 30 cl','','4,20'],['','Brand Sjoes 30 cl','','4,20'],['','Brand Half om 30 cl','','4,20'],['','Brand Oud Bruin 30 cl','','4,20'],['','Brand Pils 50 cl','','6,50']]},
    { t:'Witbieren', items:[['','Gulpener Korenwolf','','4,95'],['','Brand Weizen fles','','4,95']]},
    { t:'Fruitig', items:[['','Liefmans Fruitesse','','4,50'],['','Kasteel Rouge','','5,95'],['','Bacchus Framboise','','6,25']]},
    { t:'Blond', items:[['','Gorissen Blond','op tap','5,50'],['','Omer','','5,95'],['','Brugse Zot','','5,95']]},
    { t:'Sterk blond', items:[['','Duvel','','5,95'],['','La Chouffe','','5,95']]},
    { t:'Amber', items:[['','Orval','','5,75'],['','Pauwel Kwak','','5,95'],['','La Trappe Isid\'or','','5,95']]},
    { t:'Dubbel', items:[['','Kompel Ondergronds','','5,95'],['','Kasteel Donker','','6,25']]},
    { t:'Tripel', items:[['','Gorissen Tripel','op tap','5,50'],['','Tripel Karmeliet','','5,95'],['','Le Fort Tripel','','5,95'],['','Westmalle','','5,95']]},
    { t:'IPA', items:[['','Brand IPA','','4,95'],['','Chouffe Houblon','','5,95']]},
    { t:'Quadrupel', items:[['','La Trappe Quadrupel','','6,25'],['','Gouden Carolus Whisky Infused','','6,25']]},
    { t:'Stout', items:[['','Guinness pint','','7,60']]},
    { t:'Alcoholvrij', items:[['','Brand Weizen','','4,75'],['','Affligem Blond','','4,75'],['','Bavaria','','4,35'],['','Liefmans Fruitesse','','4,35'],['','Amstel Radler','','4,50'],['','Desperados Virgin','','4,75']]},
    { t:'Ciders', items:[['','Apple Bandit','','4,75'],['','Somersby Apple','','5,95'],['','Magners Berry','','6,25']]},
    { t:'Overig', items:[['','Desperados','','5,25'],['','Corona Extra','','5,25']]}
   ]},
 { id:'dranken', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Dranken-Menu.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2024/11/Drinks-Menu.pdf'], label:'Dranken',
   groups:[
    { t:'Koffie & thee', items:[['','Koffie','','3,00'],['','Cappuccino','','3,30'],['','Latte verkeerd','','3,50'],['','Latte macchiato','','4,00'],['','Americano','','4,50'],['','Decafé','','+ 0,40'],['','Caffè espresso','','3,00'],['','Caffè doppio','','3,95'],['','Flavored macchiato','Caramel, hazelnoot, kaneel, vanille of witte chocolade, met slagroom.','4,95'],['','Thee','Full English Blend, Bright Tropical Fruit, Full Rooibos, Full Earl Grey, Bright Green Tea Jasmine, Pure Green of Spicy Chai.','3,00'],['','Verse thee','Verse munt of verse gember.','3,85']]},
    { t:'Variété coffee', items:[['','Irish coffee','Koffie met Jameson en slagroom.','8,75'],['','IJskoffie','Warme koffie met een bolletje vanilleroomijs en slagroom.','5,30']]},
    { t:'Melkdranken & sappen', items:[['','Glas melk','','2,95'],['','Glas Fristi','','3,30'],['','Glas Chocomel','','3,30'],['','Warme Chocomel','','3,95'],['','Warme Chocomel met slagroom','','4,40'],['','Sinalco Apfelschorle','','3,20'],['','Glas appelsap','','3,30'],['','Glas jus d\'orange','','3,30'],['','Royal Club tomatensap','','3,30'],['','Warm appelgebak','Met slagroom, poedersuiker en vanillesaus.','6,25']]},
    { t:'Frisdranken & water', items:[['','Pepsi Cola, Coca-Cola, Coca-Cola Zero, Sinalco Cola','','3,20'],['','Fanta Orange, 7-Up, Sinalco Apfelschorle','','3,20'],['','Ice tea regular of green','','3,20'],['','Sourcy blauw of rood','','3,20'],['','Royal Club ginger ale, ginger beer, bitter lemon, tonic, cassis','','3,30'],['','Rivella Original','','3,30'],['','Blikje Red Bull','','4,20'],['','Sourcy blauw of rood 75 cl','','8,25']]},
    { t:'Wijnen', items:[['','Sauvignon blanc','karaf 8,20','fles 24,25'],['','Mosel zoet','karaf 7,50','fles 23,75'],['','Virginie rosé','karaf 8,20','fles 24,25'],['','Tempranillo rood','karaf 9,95','fles 27,25']]},
    { t:'Aperitief, prosecco & porto', items:[['','Campari Bitter, Martini Bianco, Martini Rosso','','3,95'],['','Sandeman Sherry Dry, Domecq Sherry Medium','','3,95'],['','Scavi & Ray 20 cl','','9,95'],['','Porta Leone Frizzante','','21,95'],['','Porto Cruz rood of wit','','3,95']]},
    { t:'Nederlands', items:[['','Flugel, Zwarte Kip advocaat, Sonnema Berenburg, Coebergh bessenjenever, Boswandeling, Dropshot, Els La Vera, Bols jonge jenever, Bols oude jenever, Hoppe Vieux','','3,20']]},
    { t:'Buitenlands', items:[['','Jägermeister, Ouzo 12','','3,25'],['','Bacardi Carta Negra, Carta Blanca, Spiced, Limón, Razz','','5,25'],['','Captain Morgan Spiced, Ricard Pastis, Smirnoff Red Vodka, Tequila Sierra Blanco','','5,25']]},
    { t:'Likeuren', items:[['','Bols Blue Curaçao, Bols Strawberry, Berentzen Apfelkorn, Isolabella Limoncello, Isolabella Sambuca, Rocketshot, Fireman, Pisang Ambon','','3,20'],['','Disaronno Amaretto, Baileys, Licor 43, Malibu, Passoã, De Kuyper Triple Sec, Peachtree, Safari, Sheridan\'s, Southern Comfort, Tia Maria','','5,20'],['','Cointreau, Grand Marnier','','5,70'],['','Shotjes Kroko','Drinkspel met de krokodil: 10 shotjes, gekozen door de bediening. Gebeten? Dan neem je een shotje!','29,95']]},
    { t:"Whisky's", items:[['','The Famous Grouse, Grant\'s Family Reserve','','5,95'],['','Jack Daniel\'s No. 7, Honey, Apple, Fire','','6,50'],['','Jameson Irish','','6,50'],['','Four Roses, Chivas Regal 12 years','','6,75']]},
    { t:"Special whisky's", items:[['','Glen Moray Classic, Quiet Man Traditional, Glen Parker, Glen Talloch, Big Peat Small Batch, Jura Origin','','6,95'],['','Benromach 10 years, Gouden Carolus Malt, Glenlossie 10 years','','7,25'],['','Glenfiddich 12 years, Ballechin 10 years, Edradour 10 years','','7,75'],['','Michter\'s Single Barrel','','8,25'],['','Michter\'s Small Batch','','8,75'],['','Singleton Glendullan, Dalwhinnie 2006/2021','','10,25'],['','Limburgse Wiskie','','10,75'],['','Glenfarclas 15 years','','11,95'],['','Springbank 10 years','','15,95'],['','Aberfeldy 18 years','','18,95']]},
    { t:'Cognacs, brandies & digestieven', items:[['','Asbach Uralt 3 jr.','','5,95'],['','Joseph Guy V.S.','','6,50'],['','Metaxa *****','','6,95'],['','Rémy Martin VSOP','','7,75'],['','Busnel Calvados','','7,75'],['','Grappa Julia Superiore, Ramazzotti Amaro','','5,25'],['','Drambuie','','5,75']]}
   ]},
 { id:'cocktails', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2026/07/Cocktails-juli-2026-website.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2026/07/Cocktails-juli-2026-Engels-website.pdf'], label:'Cocktails',
   groups:[
    { t:'Cocktails', items:[['','Gorissen Pour','','7,95'],['','Sunrise on the Terrace','','8,95'],['','Sex on the Vijverpark','','8,95'],['','Mojito','','9,25']]},
    { t:'Aperitieven', items:[['','Limoncello Spritz','','7,95'],['','Aperol Spritz','','7,95'],['','French Kiss','','7,95'],['','Cuba Libre','','8,95'],['','Hola 43','','9,25']]},
    { t:'Gin tonics', items:[['','Gin Tonic','','8,75'],['','Gin Tonic Pink','','8,75']]},
    { t:'Mocktails 0,0%', items:[['','Nojito','','7,25'],['','No Sex on the Vijverpark','','7,25'],['','Fluère Gin Tonic','','7,95']]}
   ]},
 { id:'winter', pdf:['https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Winterdranken-website-2026.pdf','https://proeflokaalgorissen.nl/wp-content/uploads/2026/12/Winter-drinks-English-website-2026.pdf'], label:'Winterdranken',
   intro:'Proef de winter: warme winterdranken bij Proeflokaal Gorissen.',
   note:'Smaken voor je latte macchiato of warme Chocomel: marshmallow, herfstgloed, amandel, kaneelbroodje, karamel, kaneel, chocolade cookie, winterkruiden, vanille, hazelnoot, witte chocolade.',
   groups:[
    { t:'Warm', items:[['','Flavoured latte macchiato','Met een smaak naar keuze, slagroom en chocolade.','4,95'],['','Warme Chocomel klassiek','','3,95'],['','Warme Chocomel met een smaak naar keuze','','4,80'],['','Warme Chocomel met Baileys, Licor 43 of Amaretto','','9,15'],['','Slagroom en chocolade','','+ 0,45'],['','Glühwein klassiek','','4,60'],['','Glühwein met amaretto','','9,80'],['','Glühwein met Licor 43','','9,80']]},
    { t:'Koffiespecials', items:[['','Italian coffee','Amaretto','8,20'],['','French coffee','Grand Marnier of Cointreau','8,70'],['','Irish coffee','Jameson','8,75'],['','Spanish coffee','Licor 43','8,20'],['','Limburgse koffie','Els La Vera','6,20'],['','Jamaican coffee','Witte rum','8,25']]}
   ]}
];

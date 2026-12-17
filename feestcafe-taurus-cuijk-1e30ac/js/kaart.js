// Bierkaart (stand Untappd 31 oktober) en cocktailkaart van Café Taurus.
// Bier: [nummer, naam, stijl, alcohol, IBU, brouwerij, [[maat, prijs], ...]]
window.BIER = [
  { id: 'kastelein', naam: 'Keuze van de Kastelein', intro: 'Tien aanraders van het huis en de kastelein, van witbier tot quadrupel. Voor wie moeite heeft met kiezen.', bieren: [
    [43, 'Taurus Winterbier', 'Winter Ale', '8,5%', '', 'De Grieze, Oostrum', [['330 ml fles', '5,95']], 'Gebrouwen ter gelegenheid van het 10-jarig bestaan van Taurus.'],
    [1, 'Tripel Tauros', 'Belgian Tripel', '8,4%', '', 'Brouwerij Maasdorst, Uden', [['330 ml fles', '6,50']]],
    [28, '1125 Vlierbeek Grand Cru', 'Belgian Strong Golden Ale', '8,5%', '36', 'Brouwerij Broeder Jacob, Tongeren-Borgloon', [['330 ml fles', '6,75']]],
    [102, 'Rodenbach Grand Cru', 'Flanders Red Ale', '6%', '35', 'Brouwerij Rodenbach, Roeselare', [['330 ml fles', '5,90']]],
    [36, 'Tripelke', 'Belgian Tripel', '7,5%', '38', 'Brouwerij Toebes, Cuijk', [['330 ml fles', '5,95']]],
    [19, 'Abt 12', 'Belgian Quadrupel', '10%', '20', 'Brouwerij St. Bernardus, Poperinge', [['330 ml fles', '5,60']]],
    [22, "Tripel d'Anvers", 'Belgian Tripel', '8%', '23', 'Brouwerij De Koninck, Antwerpen', [['330 ml fles', '5,45']]],
    [126, 'Fun House Non Alcoholic NEIPA', 'IPA, New England', '0,5%', '20', 'vandeStreek bier, Utrecht', [['330 ml blik', '5,55']]],
    [139, 'Val-Dieu Fruitée', 'Fruit Beer', '8%', '17', "Brasserie de l'Abbaye du Val-Dieu, Aubel", [['330 ml fles', '5,90']]],
    [140, 'Kwakende Quad', 'Belgian Quadrupel', '10%', '', 'Brouwerij Maasdorst, Uden', [['330 ml fles', '6,60']]]
  ]},
  { id: 'tap', naam: 'Van de tap', intro: 'Bieren en wisselbieren van de tap. Het assortiment wisselt elke maand.', bieren: [
    [null, 'Grolsch Premium Lager', 'Pilsner', '5%', '18', 'Koninklijke Grolsch, Enschede', [['200 ml', '3,20'], ['400 ml', '4,95'], ['600 ml', '7,40'], ['Pitcher', '15,50'], ['Tower', '27,50']]],
    [null, 'Chouffe Bok 6666', 'Bock', '6,7%', '19', "Brasserie d'Achouffe, Houffalize", [['250 ml', '5,25']]],
    [null, 'Filou', 'Belgian Tripel', '8,5%', '18', 'Kasteel Brouwerij Vanhonsebrouck, Izegem', [['250 ml', '4,50']]],
    [null, 'Puur Weizen', 'Hefeweizen', '5,1%', '11', 'Koninklijke Grolsch, Enschede', [['300 ml', '4,25'], ['500 ml', '7,45']]],
    [null, 'Fruitesse', 'Fruit Beer', '3,8%', '10', 'Brouwerij Liefmans, Oudenaarde', [['250 ml', '3,95'], ['500 ml', '9,90'], ['1,8 l pitcher', '24,50']]],
    [null, 'La Chouffe Blonde', 'Belgian Strong Golden Ale', '8%', '20', "Brasserie d'Achouffe, Houffalize", [['250 ml', '5,25']]],
    [null, 'Hangende Harry IPA', 'White IPA', '5,9%', '25', 'Ondersteboven, Enschede', [['250 ml', '4,70']]],
    [null, 'Rijke Herfstbok', 'Bock', '6,6%', '33', 'Koninklijke Grolsch, Enschede', [['330 ml', '5,95']]],
    [null, 'Texelse Bock', 'Doppelbock', '7%', '', 'Texelse Bierbrouwerij, Oudeschild', [['330 ml', '5,95']]],
    [null, 'Grimbergen Blanche', 'Witbier', '6%', '13', 'Brouwerij Alken-Maes, Alken', [['250 ml', '4,50']]],
    [null, 'Tripel LeFort', 'Belgian Tripel', '8,8%', '20', 'Omer Vander Ghinste, Kortrijk', [['250 ml', '4,95']]],
    [null, 'Grimbergen Dubbel', 'Belgian Dubbel', '6,5%', '22', 'Brouwerij Alken-Maes, Alken', [['250 ml', '4,25']]],
    [null, 'Guinness Draught', 'Irish Dry Stout', '4,2%', '45', 'Guinness, Dublin', [['300 ml', '4,10'], ['500 ml', '7,40']]]
  ]},
  { id: 'wit', naam: 'Wit', intro: 'Witbier wordt gebrouwen met gerstemout én tarwemout, soms ook haver. Meestal ongefilterd en troebel, rond de 5 tot 6 procent.', bieren: [
    [112, 'IJwit', 'Witbier', '6,5%', '21', "Brouwerij 't IJ, Amsterdam", [['330 ml', '5,45']]],
    [70, 'La Trappe Witte Trappist', 'Witbier', '5,5%', '14', 'Bierbrouwerij de Koningshoeven, Berkel-Enschot', [['330 ml', '5,10']]],
    [135, 'Wit', 'Witbier', '5%', '15', 'Brouwerij St. Bernardus, Poperinge', [['330 ml fles', '4,95']]],
    [4, 'Hoegaarden Wit / Blanche', 'Witbier', '4,9%', '15', 'Brouwerij Hoegaarden, Hoegaarden', [['330 ml fles', '4,75']]],
    [49, 'Gans Wit', 'Witbier', '5,1%', '15', 'Brouwerij Ganzenliefde', [['330 ml fles', '6,15']]],
    [37, 'Baptist Wit / Blanche', 'Witbier', '5%', '15', 'Brouwerij Van Steenberge, Evergem', [['330 ml fles', '5,00']]],
    [47, 'Inedit Damm', 'Witbier', '4,8%', '11', 'Damm, Barcelona', [['330 ml fles', '5,70']]]
  ]},
  { id: 'fruit', naam: 'Fruit', intro: 'Fruit gaat aan het eind van het brouwproces mee in de gisting: van kriek en framboos tot perzik en banaan.', bieren: [
    [116, 'Bacchus Frambozenbier', 'Flanders Oud Bruin', '5%', '10', 'Kasteel Brouwerij Vanhonsebrouck, Izegem', [['375 ml fles', '6,50']]],
    [60, 'Mongozo Banana', 'Fruit Beer', '3,6%', '', 'Mongozo, Melle', [['330 ml fles', '5,45']]],
    [21, 'Mongozo Coconut', 'Fruit Beer', '3,6%', '5', 'Mongozo, Melle', [['330 ml fles', '5,45']]],
    [7, 'Kriek', 'Lambic, Kriek', '3,5%', '18', 'Brouwerij Lindemans, Sint-Pieters-Leeuw', [['250 ml fles', '4,95']]],
    [54, 'Kasteel Rouge', 'Fruit Beer', '8%', '', 'Kasteel Brouwerij Vanhonsebrouck, Izegem', [['330 ml fles', '5,50']]],
    [114, 'Timmermans Pêche Lambicus', 'Lambic, Fruit', '4%', '', 'Brouwerij Timmermans, Rixensart', [['250 ml', '5,30']]],
    [74, 'Bleuette', 'Fruit Beer', '4,2%', '15', 'Brasserie Lupulus, Gouvy', [['330 ml blik', '6,30']]],
    [139, 'Val-Dieu Fruitée', 'Fruit Beer', '8%', '17', "Brasserie de l'Abbaye du Val-Dieu, Aubel", [['330 ml fles', '5,90']]],
    [51, 'Kasteel Tropical', 'Fruit Beer', '7%', '6', 'Kasteel Brouwerij Vanhonsebrouck, Izegem', [['330 ml fles', '6,05']]],
    [57, 'Kriek Max', 'Lambic, Kriek', '3,5%', '', 'Omer Vander Ghinste, Kortrijk', [['250 ml fles', '5,20']]]
  ]},
  { id: 'cider', naam: 'Cider', intro: 'Gemaakt van vergist vruchtensap, vooral van appels.', bieren: [
    [20, 'Somersby Apple Cider', 'Cider, Sweet', '4,5%', '', 'Carlsberg Group, Kopenhagen', [['330 ml fles', '5,50']]]
  ]},
  { id: 'blond', naam: 'Blond', intro: 'Een greep uit de blonde bieren. De rest van de lijst staat op Untappd.', bieren: [
    [123, 'Cuijks Goud', 'Blonde', '6,9%', '26', 'Brouwerij Toebes, Cuijk', [['330 ml fles', '6,05']]],
    [78, 'Budels Honing', 'Honey Beer', '4,5%', '14', 'Budelse Brouwerij, Budel', [['300 ml fles', '4,85']]],
    [73, 'Brugse Zot', 'Belgian Blonde', '6%', '23', 'Brouwerij De Halve Maan, Brugge', [['330 ml', '5,50']]],
    [46, 'Delirium Tremens', 'Belgian Strong Golden Ale', '8,5%', '24', 'Huyghe Brewery, Melle', [['330 ml', '5,60']]],
    [13, 'Duvel', 'Belgian Strong Golden Ale', '8,5%', '33', 'Duvel Moortgat, Puurs-Sint-Amands', [['330 ml', '5,50']]],
    [35, 'Grimbergen Blonde', 'Belgian Blonde', '6,7%', '22', 'Brouwerij Alken-Maes, Alken', [['330 ml', '5,05']]],
    [63, 'Kwaremont Pittig Blond', 'Belgian Blonde', '6,6%', '25', 'Brouwerij De Brabandere, Harelbeke', [['330 ml', '5,30']]],
    [64, 'La Chouffe Blonde', 'Belgian Strong Golden Ale', '8%', '20', "Brasserie d'Achouffe, Houffalize", [['330 ml', '5,50']]],
    [67, "La Trappe Isid'or", 'Belgian Strong Golden Ale', '7,5%', '27', 'Bierbrouwerij de Koningshoeven, Berkel-Enschot', []]
  ]}
];

// Cocktails: categorie, prijs voor de hele groep (of per drankje), [naam, ingrediënten, eigen prijs]
window.COCKTAILS = [
  { id: 'classics', naam: 'Classics', prijs: '9,95', items: [
    ['Sex on the beach', 'vodka, peach tree, sinaasappelsap & cranberrysap'],
    ['Margarita', 'tequila, triple sec & limoensap'],
    ['Daiquiri', 'rum, limoensap & suikersiroop'],
    ['Clover Club', 'gin, frambozenpuree & limoensap']]},
  { id: 'mojitos', naam: "Mojito's", prijs: '9,95', items: [
    ['Mojito', 'rum, suiker, soda, limoensap & munt'],
    ['Mojito Mango', 'rum, suiker, mangopuree, soda, limoensap & munt'],
    ['Mojito Strawberry', 'rum, aardbeiensiroop, soda, limoensap & munt'],
    ['Mojito Passion', 'rum, suiker, soda, passievruchtsap, limoensap & munt']]},
  { id: 'spritz', naam: 'Spritz', prijs: '9,95', items: [
    ['Homemade Spritz', 'prosecco, triple sec & passievrucht'],
    ['Limoncello Raspberry Spritz', 'prosecco, limoncello, frambozenpuree & soda'],
    ['Martini Spritz', 'limoensap, soda & prosecco'],
    ['Raspberry Spritz', 'prosecco, frambozenpuree & soda']]},
  { id: 'creamy', naam: 'Creamy', prijs: '9,95', items: [
    ['Mango coconut', 'rum, mangopuree, sinaasappelsap & kokosmelk'],
    ['Piña colada', 'rum, ananassap & kokosmelk'],
    ['Coco passion Bonita', 'vodka, passievruchtsap, suikersiroop & kokosmelk']]},
  { id: 'trendy', naam: 'Trendy', prijs: '9,95', items: [
    ['Bring me back to Ibiza', 'vodka, rum, ananassap, passievruchtsap & frambozenpuree'],
    ['Sweet Flower', 'grenadine, peach tree, sinaasappelsap & limoensap'],
    ["Thank god it's Friday", 'gin, tequila, vodka, limoensap, sinaasappelsap & passievruchtsap'],
    ['Pornstar Martini', 'vodka, passievruchtsap & vanille']]},
  { id: 'heavy', naam: 'Heavy', prijs: '', items: [
    ['Long island iced tea', 'rum, gin, vodka, tequila, limoensap & cola', '9,95'],
    ['Gin Fizz', 'gin, limoensap, suikersiroop & soda', '9,95'],
    ['Hurricane', 'rum, passievruchtsap, limoensap, sinaasappelsap & ananassap', '9,95'],
    ['Sexy Weizen', 'vodka, peach tree, weizenbier & cranberrysap', '12,50']]},
  { id: 'mocktails', naam: 'Mocktails', prijs: '8,50', items: [
    ['Virgin pornstar Martini', 'passievruchtsap, vanille & suikersiroop'],
    ['Strawberry Mojito', 'aardbeiensiroop, cranberrysap & passievruchtsap'],
    ['Virgin Mojito mango', 'mangopuree, suikersiroop, limoensap & soda']]},
  { id: 'pop', naam: 'Taurus Pop', prijs: '4,50', sub: 'alcoholvrij', items: [
    ['Raspberry Fuse', ''], ['Minty Lime', ''], ['Mango Passion', ''], ['Ocean Waves', '']]}
];

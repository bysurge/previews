// Wijnkaart van ô bistro, overgenomen uit hun eigen PDF (Wine-Menu-o-bistro-Amsterdam.pdf).
// Fles: [wijn, maker, jaar, druif, streek, prijs per fles]
window.WIJN = {
  bubbels: [
    ['Champagne Rosé', 'Diebolt-Vallois', '', 'Chardonnay, Pinot Noir', 'Champagne', '70'],
    ['Horizon, Blanc de Blanc', 'Pascal Doquet', '', 'Chardonnay', 'Champagne', '83'],
    ['La Parcelle', 'Chevreux-Bournazel', '2019', 'Pinot Meunier', 'Champagne', '120'],
    ['Les Béguines', 'La Closerie', 'LB22', 'Pinot Meunier', 'Champagne', '190'],
    ['Brut Tradition', 'La Taille aux Loups', '', 'Chenin Blanc', 'Loire', '52'],
    ['Triple Zéro', 'La Taille aux Loups', '', 'Chenin Blanc', 'Loire', '58'],
    ['Cidre, Monovariétal Extra-Brut', 'Cidrerie Aminima', '2021', 'Appel', 'Normandie', '37']
  ],
  wit: [
    ['Pinot Blanc', 'Paul Ginglinger', '2022', 'Pinot Blanc', 'Alsace', '43'],
    ['Wineck-Schlossberg, Grand Cru', 'Jean-Marc Bernhard', '2021', 'Riesling', 'Alsace', '59'],
    ['Hellebore', 'Vignobles Pueyo', '2018', 'Sémillon (maceratie)', 'Bordeaux', '78'],
    ['Bourgogne, Pinot Beurrot', 'Violot-Guillemard', '2023', 'Pinot Gris', 'Bourgogne', '65'],
    ['Bourgogne, Bouzeron', 'Domaine A&P de Villaine', '2024', 'Aligoté', 'Bourgogne', '70'],
    ['Chablis', "Domaine de l'Enclos", '2025', 'Chardonnay', 'Bourgogne', '56'],
    ['Hautes Côtes de Beaune, Champ Perdrix', 'J-Y Devevey', '2022', 'Chardonnay', 'Bourgogne', '68'],
    ['Mâcon-Verzé, Le Bien Heureux', 'Nicolas Delfaud', '2023', 'Chardonnay', 'Bourgogne', '53'],
    ['Meursault, Meix Chavaux', 'Violot-Guillemard', '2023', 'Chardonnay', 'Bourgogne', '125'],
    ['Pouilly-Fuissé, Clos Varambon', 'Château des Rontets', '2022', 'Chardonnay', 'Bourgogne', '72'],
    ["Rully blanc, 'Les Maizières'", 'François de Nicolay', '2020', 'Chardonnay', 'Bourgogne', '65'],
    ['Dessimis', 'Vie di Romans', '2024', 'Pinot Grigio', 'Friuli', '69'],
    ['Friuli, Colli Orientali', 'Marco Sara', '2023', 'Ribolla Gialla', 'Friuli', '45'],
    ['Piere', 'Vie di Romans', '2023', 'Sauvignon Blanc', 'Friuli', '64'],
    ['GPS', 'Domaine Pignier', '2023', 'Chardonnay, Poulsard, Savagnin', 'Jura', '59'],
    ['Savagnin', 'Domaine Pignier', '2018', 'Savagnin', 'Jura', '90'],
    ['Altrove', 'Walter de Battè', '2017/18', 'Lokale assemblage (maceratie)', 'Liguria', '75'],
    ['Cour-Cheverny Blanc', 'Philippe Tessier', '2022', 'Romorantin', 'Loire', '48'],
    ['Menetou-Salon, Expression', 'Domaine Jean Teiller', '2023', 'Sauvignon Blanc', 'Loire', '48'],
    ['Menetou-Salon, Rencontre', 'Domaine Jean Teiller', '2022', 'Sauvignon Blanc', 'Loire', '58'],
    ['Montlouis, Les Haut de Husseau', 'La Taille aux Loups', '2020', 'Chenin Blanc', 'Loire', '67'],
    ['Muscadet S&M sur lie, "Amphibolite"', 'Jo Landron', '2021', 'Melon de Bourgogne', 'Loire', '50'],
    ['Sancerre Blanc', 'François Crochet', '2025', 'Sauvignon Blanc', 'Loire', '62'],
    ['Savennières, Roche aux Moines', 'Domaine Laroche', '2020', 'Chenin Blanc', 'Loire', '63'],
    ['Touraine', 'Domaine Desloges', '2024', 'Sauvignon Blanc', 'Loire', '38'],
    ['Vouvray sec, Haut Lieu', 'Domaine Huet', '2023', 'Chenin Blanc', 'Loire', '59'],
    ['Vouvray, Clos de Venise', 'La Taille aux Loups', '2022', 'Chenin Blanc', 'Loire', '75'],
    ['Offida, Petraiae', 'Mario Recchi Franceschini', '2022', 'Pecorino', 'Marche', '47'],
    ['Roero', 'Tibaldi', '2024', 'Arneis', 'Piemonte', '39'],
    ['Crozes-Hermitage, Aux Bêtises', 'Domaine les Bruyères', '2023', 'Marsanne, Roussanne', 'Rhône', '64'],
    ['Rosé Bandol', "Château Val d'Arenc", '2024', 'Mourvèdre', 'Provence', '50'],
    ['Les Contours De Deponcis', 'François Villard', '2023', 'Viognier', 'Rhône', '55'],
    ['Vigna ai Sassi', 'Le Calcinaie - Simone Santini', '2023', 'Vernaccia di S. Gimignano', 'Toscana', '52'],
    ['Fontanasanta Nosiola', 'Foradori', '2023', 'Nosiola (maceratie, amfora)', 'Trentino', '64'],
    ['Weissburgunder, "Praesulis"', 'Gump Hof', '2024', 'Pinot Blanc', 'Trentino', '57'],
    ['Soave Superiore, "Il Casale"', 'Vicentini Agostino', '2024', 'Garganega', 'Veneto', '49']
  ],
  rood: [
    ['Pinot Noir', 'Paul Ginglinger', '2023', 'Pinot Noir', 'Alsace', '47'],
    ['Beaujolais Villages', 'Alex Foillard', '2022', 'Gamay', 'Beaujolais', '47'],
    ['Beaujolais Villages', 'Anthony Thevenet', '2022', 'Gamay', 'Beaujolais', '46'],
    ['Brouilly, Vieilles Vignes', 'Georges Descombes', '2022', 'Gamay', 'Beaujolais', '58'],
    ['Chénas', 'Anthony Thevenet', '2019', 'Gamay', 'Beaujolais', '49'],
    ['Morgon, Corcelette', 'Jean Foillard', '2023', 'Gamay', 'Beaujolais', '63'],
    ['Morgon', 'Lapierre', '2025', 'Gamay', 'Beaujolais', '58'],
    ["P'tit Max", 'Guy Breton', '2024', 'Gamay', 'Beaujolais', '69'],
    ['Saintem', 'Denis Durantou', '2018', 'Merlot', 'Bordeaux', '55'],
    ['Château Sociando Mallet', '', '2011', 'Merlot, Cabernet F. et S.', 'Bordeaux', '78'],
    ['La Fleur Garderose', 'Vignobles Pueyo', '2021', 'Merlot, Cabernet Franc', 'Bordeaux', '49'],
    ['Bourgogne, Agrius', 'La Vigne Mouton', '2022', 'Pinot Noir', 'Bourgogne', '55'],
    ['Bourgogne, Antonin', 'Jérôme Galeyrand', '2023', 'Pinot Noir', 'Bourgogne', '72'],
    ['Bourgogne, "Clos des Boilles"', 'Philippe Garrey', '2022', 'Pinot Noir', 'Bourgogne', '61'],
    ['Bourgogne, "Les Maison-Dieu"', 'Violot-Guillemard', '2021', 'Pinot Noir', 'Bourgogne', '68'],
    ['Givry, 1er Cru Clos du Cellier Aux Moines', 'Domaine Joblot', '2015', 'Pinot Noir', 'Bourgogne', '65'],
    ["Marsannay, 'Clos du Roy'", 'Jérôme Galeyrand', '2022', 'Pinot Noir', 'Bourgogne', '150'],
    ['Nuits-Saint-Georges, "Les Terrasses de Vallerots"', 'M. de Gramont', '2020', 'Pinot Noir', 'Bourgogne', '80'],
    ['Pernand-Vergelesses, 1er Cru Ile de Vergelesses', 'C. de Briailles', '2020', 'Pinot Noir', 'Bourgogne', '155'],
    ['Terra di Lavoro', 'Galardi', '2019', 'Aglianico', 'Campania', '82'],
    ['Ile de Beauté, "Tranoï"', 'Domaine Santamaria', '2022', 'Grenache, Niellucciu', 'Corsica', '46'],
    ['Trousseau', 'Domaine Pignier', '2022', 'Trousseau', 'Jura', '71'],
    ['Bourgueil, Haut de la Butte', 'Domaine de la Butte', '2020', 'Cabernet Franc', 'Loire', '59'],
    ['Chinon, Montet', 'Grosbois', '2020', 'Cabernet Franc', 'Loire', '72'],
    ['Sancerre Rouge', 'François Crochet', '2022', 'Pinot Noir', 'Loire', '65'],
    ['Irouléguy', 'Domaine Ilarria', '2021', 'Tannat, Cabernet Franc', 'Pays Basque', '55'],
    ['Barolo, "La Morra"', 'Lapo Berti', '2021', 'Nebbiolo', 'Piemonte', '95'],
    ['Lessona', 'Colombera & Garella', '2021', 'Nebbiolo, Vespolina', 'Piemonte', '65'],
    ['Dogliani, San Luigi', 'Pecchenino', '2022', 'Dolcetto', 'Piemonte', '43'],
    ['Langhe', 'Spirito Agricolo Ballarin', '2022', 'Nebbiolo', 'Piemonte', '50'],
    ['Saint-Joseph, "350m"', 'Domaine les Bruyères', '2024', 'Syrah', 'Rhône', '67'],
    ['Côtes du Rhône, Petit Ours', 'Matthieu Barret', '2024', 'Syrah', 'Rhône', '48'],
    ['Collioure, "Puig Oriol"', 'La Tour Vieille', '2024', 'Syrah, Grenache, Carignan', 'Roussillon', '52'],
    ['Côtes Catalanes, "Pilou"', 'Olivier Pithon', '2022', 'Carignan', 'Roussillon', '75'],
    ['Côtes Catalanes, La Garrigue', 'Domaine Benastra', '2021', 'Mourvèdre, Carignan, Grenache', 'Roussillon', '48'],
    ['Corinto Nero', 'Tenute di Castellaro', '2020', 'Corinto Nero', 'Sicilia', '71'],
    ['Cahors, La Fage', 'Domaine Cosse-Maisonneuve', '2020', 'Malbec', 'Sud-Ouest', '52'],
    ['Bolgheri, Ai Confini del Bosco', 'Mulini di Segalari', '2020', 'Cabernet Merlot', 'Toscana', '56'],
    ['Brunello di Montalcino', 'Ridolfi', '2019', 'Sangiovese', 'Toscana', '80'],
    ['Chianti Classico', 'Monteraponi', '2023', 'Sangiovese', 'Toscana', '58'],
    ['Morei "Cilindrica"', 'Foradori', '2019', 'Teroldego (amfora)', 'Trentino', '65']
  ]
};

(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  for (const key of Object.keys(window.WIJN)) {
    const box = document.querySelector('[data-wijn="' + key + '"]');
    if (!box) continue;
    let html = '', streek = '';
    for (const [w, maker, jaar, druif, reg, prijs] of window.WIJN[key]) {
      if (reg !== streek) { html += '<li class="w-streek">' + esc(reg) + '</li>'; streek = reg; }
      html += '<li class="w-rij"><span class="w-naam">' + esc(w) + (jaar ? ' <em>' + esc(jaar) + '</em>' : '') +
        '<small>' + esc([maker, druif].filter(Boolean).join(', ')) + '</small></span><span class="w-prijs">' + prijs + '</span></li>';
    }
    box.innerHTML = html;
  }
})();

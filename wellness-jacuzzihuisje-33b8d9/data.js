// Jacuzzihuisje.nl (Zelhem): alle inhoud van jacuzzihuisje.nl (crawl 10-12-2026). Huurprijzen staan alleen in hun
// boeksysteem (boeken.jacuzzihuisje.nl, voor onze crawler geblokkeerd) en zijn dus weggelaten. Google 4,8 / 46 staat ook op hun site.
// Foto's: allemaal van hun eigen site. Buitenfoto per huisje zoals zij die tonen; binnenfoto's zijn niet per huisje benoemd.
const BOEK = h => `https://boeken.jacuzzihuisje.nl/vakantiehuizen/${h}`;
const INCL = 'Jacuzzi, sauna, whirlpool en stoomdouche horen gewoon bij je huisje';
window.SITE = {
  naam: 'Jacuzzihuisje.nl',
  kortNaam: 'Jacuzzihuisje',
  plaats: 'Zelhem',
  titelExtra: 'Vakantiehuisjes met jacuzzi en sauna in de Achterhoek',
  slogan: 'Een oase van rust & gastvrijheid in de Achterhoek. Herbert en Jolanda Beeftink',
  email: 'info@jacuzzihuisje.nl',
  telefoon: '06 14 39 13 36',
  telefoonIntl: '31614391336',
  whatsapp: false,
  adres: 'Haitinkweg 6, 7021 KB Zelhem',

  kleuren: { kalk: '#f3eee8', berk: '#e9e0d6', papier: '#fbf8f4', brand: '#3b2337', 'brand-2': '#4d2f48', accent: '#a5743c', inkt: '#241b22', zacht: '#665a62' },

  boeken: { url: 'https://boeken.jacuzzihuisje.nl/zoek-en-boek', tekst: 'Nu boeken' },
  google: { score: '4,8', aantal: 46, url: 'https://maps.google.com/?cid=15163628110604592262' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'Twee gasten proosten in de buitenjacuzzi, met koeien in de wei erachter',
    fotoPos: '50% 55%', fotoPosMobiel: '58% 55%',
    plek: 'Zelhem, in het hart van de Achterhoek',
    titel: 'Je eigen jacuzzi, met uitzicht over de weilanden',
    tekst: 'Vier royale vakantiehuisjes voor 6 personen, elk met een eigen buitenjacuzzi, Finse sauna, whirlpool en stoomdouche. Midden in de natuur, op ruime afstand van onze kleinschalige biologische boerderij.',
    knop: 'Bekijk beschikbaarheid'
  },

  intro: {
    titel: 'Even helemaal weg van de bewoonde wereld',
    tekst: [
      'Kom onthaasten in een vakantiehuisje met wellness. Laat het dagelijks leven even achter je: vanaf het terras kijk je uit over de weilanden waar de koeien grazen.',
      'Kom met je gezin, met vrienden of romantisch met z\'n tweeën. De wellness deel je met niemand, en het dorp Zelhem met terrasjes, winkels en een overdekt zwembad ligt op een kilometer lopen.'
    ],
    feiten: [
      { icoon: 'jacuzzi', tekst: 'Een echte Jacuzzi® J-375, voor je komst vers en warm gevuld' },
      { icoon: 'sauna', tekst: 'Privé Finse sauna, ook te gebruiken als Turks stoombad' },
      { icoon: 'boom', tekst: 'Uitzicht over de weilanden, op afstand van de boerderij' },
      { icoon: 'bed', tekst: 'Drie slaapkamers, voor maximaal 6 personen' }
    ]
  },

  ruimtes: {
    anker: 'huisjes', navNaam: 'Huisjes',
    titel: 'Vier huisjes, elk met eigen wellness',
    intro: 'Jasmijn, Lavendel, Klaproos en Korenbloem hebben ieder drie slaapkamers en een moderne open keuken. Ze verschillen vooral in uitstraling, ligging en details.',
    knop: 'Bekijk en boek',
    items: [
      {
        id: 'jasmijn', naam: 'Jasmijn', plaats: '6 personen, 3 slaapkamers',
        foto: 'img/jasmijn-1.jpg', fotos: ['img/jasmijn-2.jpg', 'img/jasmijn-3.jpg', 'img/jasmijn-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Geniet van de jacuzzi®, de Finse sauna en natuurlijk het prachtige privéterras.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Buitenjacuzzi® met 5 zitplekken en 1 ligplek' },
          { icoon: 'sauna', tekst: 'Finse sauna en 2-persoons stoomcabine' },
          { icoon: 'boom', tekst: 'Overdekte veranda met hangmat en loungeset' },
          { icoon: 'haard', tekst: 'Ruime woonkamer met gashaard' },
          { icoon: 'vink', tekst: 'Zonder drempels, met grote inloopdouche' }
        ],
        inbegrepen: INCL, boekUrl: BOEK('jasmijn'), knop: 'Boek Jasmijn'
      },
      {
        id: 'lavendel', naam: 'Lavendel', plaats: '6 personen, 3 slaapkamers',
        foto: 'img/lavendel-1.jpg', fotos: ['img/lavendel-2.jpg', 'img/lavendel-3.jpg', 'img/lavendel-4.jpg'], fotoPos: '50% 50%',
        sfeer: 'Ervaar het mooie uitzicht over de omgeving, gewoon vanuit de jacuzzi®.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Buitenjacuzzi® met uitzicht' },
          { icoon: 'sauna', tekst: 'Finse sauna en 2-persoons stoomcabine' },
          { icoon: 'boom', tekst: 'Overdekte veranda met hangmat en picknicktafel' },
          { icoon: 'haard', tekst: 'Ruime woonkamer met gashaard' },
          { icoon: 'vink', tekst: 'Zonder drempels, met grote inloopdouche' }
        ],
        inbegrepen: INCL, boekUrl: BOEK('lavendel'), knop: 'Boek Lavendel'
      },
      {
        id: 'klaproos', naam: 'Klaproos', plaats: '6 personen, 3 slaapkamers',
        foto: 'img/klaproos-1.jpg', fotos: ['img/klaproos-2.jpg', 'img/klaproos-3.jpg', 'img/klaproos-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Hier staat de buitenjacuzzi® sfeervol onder het prieeltje.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Buitenjacuzzi® onder een prieel' },
          { icoon: 'sauna', tekst: 'Finse sauna met sterrenhemel voor kleurentherapie' },
          { icoon: 'handdoek', tekst: '1-persoons stoomcabine en duo-whirlpool' },
          { icoon: 'boom', tekst: 'Luifel met een luxe tuinset voor 6' },
          { icoon: 'haard', tekst: 'Ruime woonkamer met gashaard' }
        ],
        inbegrepen: INCL, boekUrl: BOEK('klaproos'), knop: 'Boek Klaproos'
      },
      {
        id: 'korenbloem', naam: 'Korenbloem', plaats: '6 personen, 3 slaapkamers',
        foto: 'img/korenbloem-1.jpg', fotos: ['img/korenbloem-2.jpg', 'img/korenbloem-3.jpg', 'img/korenbloem-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Geniet van de Finse sauna met sterrenhemel of neem plaats in de buitenjacuzzi®.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Buitenjacuzzi® met 5 zitplekken en 1 ligplek' },
          { icoon: 'sauna', tekst: 'Finse sauna met sterrenhemel voor kleurentherapie' },
          { icoon: 'handdoek', tekst: '1-persoons stoomcabine en duo-whirlpool' },
          { icoon: 'boom', tekst: 'Luifel met een luxe tuinset voor 6' },
          { icoon: 'haard', tekst: 'Ruime woonkamer met gashaard' }
        ],
        inbegrepen: INCL, boekUrl: BOEK('korenbloem'), knop: 'Boek Korenbloem'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Ontbijt',
    titel: 'Boerenontbijt in je eigen huisje',
    intro: 'Begin de dag goed, in alle rust en midden in de natuur. Met verse producten van de boerderij.',
    items: [
      { naam: 'Boerenontbijt', prijs: 25, eenheid: 'per volwassene',
        inbegrepen: ['Diverse soorten broodjes en beleg', 'Een gekookt eitje', 'Koffie, thee en vruchtensap', 'Melk van onze eigen koeien'],
        extra: 'Kinderen van 4 t/m 12 jaar € 10, kinderen t/m 3 jaar gratis.',
        knop: 'Vraag het ontbijt aan', boekUrl: 'mailto:info@jacuzzihuisje.nl?subject=Boerenontbijt' }
    ]
  },

  tijdsloten: {
    modus: 'kalender',
    titel: 'Bekijk welk huisje vrij is',
    tekst: 'Vink geheel vrijblijvend je huisje, periode en aantal personen aan. Het boeksysteem laat je meteen de huurprijs zien.',
    knop: 'Vrije data',
    inUit: [['Inchecken', 'vanaf 16.00 uur'], ['Uitchecken', 'tot 10.00 uur']]
  },

  verloop: {
    titel: 'Zo boek je',
    stappen: [
      { titel: 'Kies huisje en periode', tekst: 'In het boeksysteem zie je direct welke data vrij zijn en wat je verblijf kost.' },
      { titel: 'Bevestiging per mail', tekst: 'Je krijgt een gespecificeerde bevestiging. Je betaalt 50% direct en 50% twee weken voor aankomst.' },
      { titel: 'Waarborgsom', tekst: 'Bij de reservering voldoe je € 150 waarborg. Na controle en schoonmaak krijg je die binnen een week terug.' },
      { titel: 'Welkom vanaf 16.00 uur', tekst: 'De jacuzzi is vers gevuld en opgewarmd tot maximaal 40 graden. Vertrek uiterlijk om 10.00 uur.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'In je huisje',
    aanwezig: [
      { icoon: 'bed', tekst: 'Bij aankomst zijn de bedden opgemaakt' },
      { icoon: 'keuken', tekst: 'Een moderne open keuken' },
      { icoon: 'koffie', tekst: 'Een 10-kops snelfilterkoffiezetapparaat' },
      { icoon: 'vink', tekst: 'Gratis wifi' },
      { icoon: 'auto', tekst: 'Eigen parkeerplaats bij het huisje' }
    ],
    meenemenTitel: 'Bij te boeken',
    meenemen: [
      { icoon: 'handdoek', tekst: 'Handdoeken: bij het boeken of tijdens je verblijf' },
      { icoon: 'koffie', tekst: 'Boerenontbijt met melk van de eigen koeien' },
      { icoon: 'baby', tekst: 'Oppas voor de kinderen: vraag gerust naar de mogelijkheden' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'dier', tekst: 'Huisdieren zijn niet toegestaan' },
      { icoon: 'vuur', tekst: 'Roken is niet toegestaan' },
      { icoon: 'stil', tekst: 'Vanwege de rust geen jongerengroepen' },
      { icoon: 'euro', tekst: 'Een annuleringsverzekering via je eigen verzekeraar is aan te raden' }
    ]
  },

  reviews: {
    items: [
      { tekst: 'Rolluiken, horren, heerlijke bedden en daarnaast de sauna en de jacuzzi met uitzicht over het weiland, echt prachtig.', naam: 'Peter Q', bron: 'Google, verbleef in Lavendel' },
      { tekst: 'Wat een bijzondere plek is dit! (...) Inmiddels zijn we hier al negen keer geweest. Blijft heerlijk.', naam: 'Vincent van Asperen', bron: 'Google' },
      { tekst: 'Heerlijk comfortabel huisje, vloerverwarming, gashaard en elk huisje z\'n eigen jacuzzi. Komen zeker nog een keer terug!', naam: 'Marnix Hamann', bron: 'Google' }
    ]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Heb je een vraag over je verblijf, het ontbijt of de omgeving? Mail of bel ons gerust, wij helpen je graag verder.',
    adressenTitel: 'Adres',
    adressen: [{ naam: 'Jacuzzihuisje.nl', adres: 'Haitinkweg 6, 7021 KB Zelhem' }],
    parkeren: 'Eén parkeerplaats bij elk huisje, plus een algemene parkeerplaats op het terrein voor extra auto\'s.'
  },

  faq: [
    { v: 'Zijn de jacuzzi en sauna inbegrepen?', a: 'Ja. Ieder huisje heeft standaard een eigen buitenjacuzzi, Finse sauna, whirlpool en stoomdouche. Daar betaal je geen aparte gebruikskosten voor.' },
    { v: 'Wat maakt de jacuzzi® bijzonder?', a: 'De jacuzzi heeft 5 zitplekken en 1 ligplek, met gepatenteerde massagestralen die op iedere zitplaats roterend masseren. Hij staat het hele jaar, 24 uur per dag voor je klaar.' },
    { v: 'Hoeveel privacy heb je?', a: 'De wellness hoort bij je eigen huisje. De sauna zit binnen, buiten heb je een eigen terras en tuin met jacuzzi. De tuinen zijn omheind en de jacuzzi is afgeschermd.' },
    { v: 'Wat zijn de verschillen tussen de huisjes?', a: 'Lavendel en Jasmijn hebben een overdekte veranda met hangmat, loungeset en picknicktafel en een 2-persoons stoomcabine. Klaproos en Korenbloem hebben een luifel met een luxe tuinset voor 6, een 1-persoons stoomcabine en een sauna met sterrenhemel.' },
    { v: 'Zijn de huisjes geschikt voor mindervaliden?', a: 'Lavendel en Jasmijn wel: ze hebben geen drempels en een grote inloopdouche.' },
    { v: 'Zijn kinderen welkom?', a: 'Ja. Het hele erf is omheind, er is een speeltuin met skelters en buitenspeelgoed, en kinderen kunnen kennismaken met het boerenleven.' },
    { v: 'Kun je handdoeken huren?', a: 'Ja, die boek je bij het reserveren als artikel bij. Tijdens je verblijf kun je ze ook nog extra bijboeken.' },
    { v: 'Hoe ver is het centrum van Zelhem?', a: 'Het dorp ligt op loopafstand, zo\'n 1 km. Er zijn terrasjes en eetgelegenheden, supermarkten, bakkerijen, boetiekjes en een overdekt zwembad. Fietsen huren kan ook in het dorp.' },
    { v: 'Zijn huisdieren toegestaan?', a: 'Helaas zijn huisdieren niet toegestaan in onze jacuzzihuisjes.' }
  ],

  slotTitel: 'Even helemaal weg, in de Achterhoek?'
};

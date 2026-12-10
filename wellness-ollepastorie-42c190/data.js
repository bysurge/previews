// B&B-Sauna D'Olle Pastorie (Vierhuizen): alle inhoud van ollepastorie.nl (gelezen 10-12-2026).
// Prijzen zoals op hun eigen pagina's: kamers "Tarieven 2026", sauna's per dagdeel, arrangementen "Prijzen 2026",
// groepsaccommodatie "Tarieven 2025/2026". Vakantiehuis: alleen prijzen 2025 op de site, daarom hier geen prijs.
// Telefoon: 06 27 13 41 31 = nummer van de huidige eigenaren (Harro & Anouk, sinds juli 2026) op contact/reserveren.
// Google-score en aantal: aangeleverd (4,9 / 110). Boeken: hun eigen beschikbaarheidskalender op /reserveren/.
const RES = 'https://ollepastorie.nl/reserveren/';
const KAMER_INCL = 'Rijk ontbijt, koffie, thee, drankjes en toeristenbelasting inbegrepen';
window.SITE = {
  naam: "B&B-Sauna D'Olle Pastorie",
  kortNaam: "D'Olle Pastorie",
  plaats: 'Vierhuizen',
  titelExtra: 'B&B en sauna in Vierhuizen, aan het Lauwersmeer',
  slogan: "G'woon relaxed genieten.",
  email: 'info@ollepastorie.nl',
  telefoon: '06 27 13 41 31',
  telefoonIntl: '31627134131',
  waTekst: 'Hallo, ik heb een vraag over een verblijf.',
  adres: 'Hoofdstraat 28, 9975 VS Vierhuizen',

  kleuren: { kalk: '#eeece5', berk: '#e2ddd1', papier: '#f8f6f1', brand: '#24363b', 'brand-2': '#2f454b', accent: '#9a6f3c', inkt: '#1c2426', zacht: '#57636a' },

  boeken: { url: RES, tekst: 'Reserveer' },
  google: { score: '4,9', aantal: 110, url: "https://www.google.com/maps/search/?api=1&query=B%26B+Sauna+D'Olle+Pastorie+Vierhuizen" },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: "D'Olle Pastorie in Vierhuizen, met de tuin en het terras ervoor",
    fotoPos: '50% 45%', fotoPosMobiel: '42% 45%',
    plek: 'Vierhuizen, aan het Lauwersmeer',
    titel: 'De serene rust van een oude pastorie',
    tekst: 'Vier stijlvolle kamers, een vakantiehuis met sauna en een privé saunacomplex, aan de rand van Nationaal Park Lauwersmeer. Zodat u ontspannen en vol energie weer naar huis gaat.',
    vanaf: { prijs: 115, eenheid: 'per nacht', noot: 'Voor 2 personen, met rijk ontbijt, drankjes en toeristenbelasting. Bij één nacht € 10 toeslag per kamer.' },
    knop: 'Bekijk vrije data'
  },

  intro: {
    titel: 'Een pastorie uit de jaren twintig, midden op de wierde',
    tekst: [
      'Midden op de Vierhuizer Wierde staan het twaalfde-eeuwse kerkje en de pastorie. Architect Willem Reitsema ontwierp het huis in de Groninger variant van de Amsterdamse School. Geniet van de sauna, de sfeervolle woonkamer, de tuin met zitjes en de glas-in-loodramen.',
      "Sinds juli 2026 ontvangen Harro en Anouk u hier, met thee van De Theefabriek, huisgemaakte lekkernijen en streekproducten. Vanuit Vierhuizen bent u zo in Zoutkamp, op het Lauwersmeer of op Schiermonnikoog, en 's nachts wandelt u onder de sterren van het Dark Sky Park."
    ],
    feiten: [
      { icoon: 'sauna', tekst: 'Saunacomplex en Patiosauna, altijd privé' },
      { icoon: 'bed', tekst: 'Vier kamers, elk met eigen badkamer' },
      { icoon: 'koffie', tekst: 'Rijk ontbijt, koffie, thee en drankjes inbegrepen' },
      { icoon: 'boom', tekst: 'Aan de rand van Nationaal Park Lauwersmeer' }
    ]
  },

  ruimtes: {
    anker: 'verblijf', navNaam: 'Sauna & kamers',
    titel: 'Sauneren en slapen in de pastorie',
    intro: 'De sauna staat in een bijgebouw van de B&B en is ook per dagdeel te huren als u niet bij ons overnacht. Is het saunacomplex bezet, dan is er de Patiosauna.',
    eenheid: 'per nacht voor 2', knop: 'Bekijk vrije data',
    items: [
      {
        id: 'saunacomplex', naam: 'Saunacomplex', plaats: 'Privé, per dagdeel van 4 uur',
        foto: 'img/saunacomplex-1.jpg', fotos: ['img/saunacomplex-2.jpg', 'img/saunacomplex-3.jpg', 'img/saunacomplex-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Opwarmen in de ruime Finse sauna op hout, afkoelen in het dompelbad en wegdommelen in de zithoek bij het haardvuur.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Houtgestookte Finse sauna voor 8' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna voor 3' },
          { icoon: 'jacuzzi', tekst: 'Koud dompelbad, stortemmer en regendouches' },
          { icoon: 'haard', tekst: 'Rustruimte met haardvuur' },
          { icoon: 'boom', tekst: 'Beschutte saunatuin' }
        ],
        inbegrepen: 'Koffie en thee inbegrepen. Zelf eten en drinken meenemen mag.',
        vanaf: 35, eenheid: 'p.p.', boekUrl: 'https://wa.me/31627134131?text=' + encodeURIComponent('Hallo, ik wil graag het saunacomplex huren. Wanneer is er plek?'), knop: 'Vraag een dagdeel aan'
      },
      {
        id: 'patiosauna', naam: 'Patiosauna', plaats: 'Privé, per dagdeel van 3 uur',
        foto: 'img/patiosauna-1.jpg', fotos: ['img/patiosauna-2.jpg', 'img/patiosauna-3.jpg', 'img/patiosauna-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een elektrisch verwarmde sauna met eigen rustruimte en een volledig afgeschermde patio met koude douche.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Sauna voor maximaal 4 personen' },
          { icoon: 'koffie', tekst: 'Nespresso, waterkoker en koelkast met drankjes' },
          { icoon: 'boom', tekst: 'Afgeschermde patio met zitje en koude douche' }
        ],
        inbegrepen: 'Koffie en thee inbegrepen',
        vanaf: 20, eenheid: 'p.p.', boekUrl: 'https://wa.me/31627134131?text=' + encodeURIComponent('Hallo, ik wil graag de Patiosauna huren. Wanneer is er plek?'), knop: 'Vraag een dagdeel aan'
      },
      {
        id: 'vakantiehuis', naam: 'Vakantiehuis met sauna', plaats: 'Vrijstaand, naast de pastorie',
        foto: 'img/vakantiehuis-1.jpg', fotos: ['img/vakantiehuis-2.jpg', 'img/vakantiehuis-3.jpg', 'img/vakantiehuis-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'In de volgroeide tuin van de pastorie, met een eigen besloten tuin, een overdekt zitje en ligbedden in de zon.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Houtgestookte Finse sauna voor 8' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna, dagelijks te gebruiken' },
          { icoon: 'bed', tekst: '2 slaapkamers met boxsprings' },
          { icoon: 'keuken', tekst: 'Volledig uitgeruste keuken, eettafel voor 6' },
          { icoon: 'haard', tekst: 'Zithoek rond de saunakachel' }
        ],
        inbegrepen: 'Opgemaakte bedden, handdoeken, saunabadlaken en badjas inbegrepen',
        boekUrl: RES, knop: 'Bekijk vrije data'
      },
      {
        id: 'de-wierde', naam: 'De Wierde', plaats: 'Familiekamer, 2 tot 4 personen',
        foto: 'img/wierde-1.jpg', fotos: ['img/wierde-2.jpg', 'img/wierde-3.jpg', 'img/wierde-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Veruit de grootste kamer. Van de slaapbank maken we in een handomdraai twee extra slaapplaatsen: ideaal voor gezinnen.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Twee boxsprings, ook als tweepersoonsbed' },
          { icoon: 'bed', tekst: 'Slaapbank voor 2 (140 × 200 cm)' },
          { icoon: 'handdoek', tekst: 'Badkamer met inloopdouche, badjassen' }
        ],
        inbegrepen: KAMER_INCL, vanaf: 130, boekUrl: RES
      },
      {
        id: 't-wad', naam: "'t Wad", plaats: 'Tweepersoonskamer',
        foto: 'img/wad-1.jpg', fotos: ['img/wad-2.jpg', 'img/wad-3.jpg'], fotoPos: '50% 60%',
        sfeer: 'Een lichte kamer aan de zuidoostkant, met uitzicht op het kerkje van Vierhuizen.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Twee boxsprings of één tweepersoonsbed' },
          { icoon: 'handdoek', tekst: 'Badkamer met inloopdouche, badjassen' },
          { icoon: 'baby', tekst: 'Babybedje mogelijk' }
        ],
        inbegrepen: KAMER_INCL, vanaf: 115, boekUrl: RES
      },
      {
        id: 'de-klai', naam: 'De Klai', plaats: 'Tweepersoonskamer',
        foto: 'img/klai-1.jpg', fotos: ['img/klai-2.jpg', 'img/klai-3.jpg', 'img/klai-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Aan de noordoostkant van de pastorie en daardoor in de zomer lang heerlijk koel.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Twee boxsprings of één tweepersoonsbed' },
          { icoon: 'handdoek', tekst: 'Badkamer met inloopdouche, badjassen' },
          { icoon: 'dier', tekst: 'Honden welkom in overleg' }
        ],
        inbegrepen: KAMER_INCL, vanaf: 115, boekUrl: RES
      },
      {
        id: 't-groan', naam: "'t Groan", plaats: 'Twee- of driepersoonskamer',
        foto: 'img/groan-1.jpg', fotos: ['img/groan-2.jpg', 'img/groan-3.jpg', 'img/groan-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Met een gezellig zitje, aan de boomrijke noordwestkant van het huis.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Twee boxsprings of één tweepersoonsbed' },
          { icoon: 'bed', tekst: 'Extra bijzetbed voor een derde persoon' },
          { icoon: 'handdoek', tekst: 'Badkamer met inloopdouche, badjassen' }
        ],
        inbegrepen: KAMER_INCL, vanaf: 115, boekUrl: RES
      },
      {
        id: 'groep', naam: 'De hele pastorie', plaats: 'Groepsaccommodatie, tot 10 personen',
        foto: 'img/groep-1.jpg', fotos: ['img/groep-2.jpg', 'img/groep-3.jpg', 'img/groep-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Met vrienden of familie een weekend of midweek weg: alle vier de kamers, de woonkamer en eetkamer in alle privacy.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Vier kamers, elk met eigen badkamer' },
          { icoon: 'keuken', tekst: 'Ruime keuken met 7-pits gasstel en vier ovens' },
          { icoon: 'koffie', tekst: 'Ontbijt bij te bestellen' }
        ],
        inbegrepen: 'Tot 8 personen: koffie, thee, opgemaakte bedden, eindschoonmaak en toeristenbelasting inbegrepen',
        vanaf: 925, eenheid: 'voor 2 nachten', boekUrl: RES
      }
    ]
  },

  arrangementen: {
    navNaam: 'Arrangementen',
    titel: 'Arrangementen',
    intro: 'Er even tussenuit, zonder zelf alles uit te zoeken. Harro is restaurantkok, dus ook wie binnen blijft eet goed.',
    items: [
      { naam: 'Vuur & Vlam', duur: '2 nachten, woensdag tot en met zondag', prijs: 140, eenheid: 'p.p.',
        inbegrepen: ['2 nachten met uitgebreid ontbijt', '3 uur privé in de Patiosauna, met badjas en handdoeken', 'Een 3-gangenmenu of kaasfondue', 'Drankjes en een lunchzakje'],
        extra: 'Van november 2026 tot en met maart 2027, niet tijdens de kerst. Op basis van 2 personen.',
        boekUrl: 'mailto:info@ollepastorie.nl?subject=' + encodeURIComponent('Vuur & Vlam arrangement'), knop: 'Boek per mail' },
      { naam: 'Zen en Zijn aan de Wadden', duur: 'Weekend, 2 nachten', prijs: 725, eenheid: 'p.p.',
        inbegrepen: ['Volledige verzorging met eten uit de regio', 'Wandelen, meditatie en creatieve expressie', 'Houtgestookte sauna en open haard'],
        extra: '2 - 4 april en 24 - 26 september 2027. Prijs bij een gedeelde kamer; eenpersoonskamer € 795.',
        boekUrl: 'mailto:info@ollepastorie.nl?subject=' + encodeURIComponent('Zen en Zijn aan de Wadden'), knop: 'Meld u aan per mail' },
      { naam: 'Eilandarrangement', duur: '3 nachten, met een dag Schiermonnikoog', prijs: 269.5, vanaf: true, eenheid: 'p.p.',
        inbegrepen: ['3 nachten met luxe ontbijt', 'Veerboot en fietshuur op Schiermonnikoog', 'Lunch bij Hotel Van der Werff', '3-gangendiner in Zoutkamp of Molenrij'],
        extra: 'Bij aankomst van 1 april tot 1 oktober € 289,50 p.p.' }
    ],
    voetnoot: 'Arrangementen op basis van 2 personen per kamer. Ter plaatse betaalt u contant of via een betaalverzoek; pinnen is niet mogelijk.'
  },

  tijdsloten: {
    modus: 'kalender',
    titel: 'Bekijk wanneer er plek is',
    tekst: 'Klik in de beschikbaarheidskalender op uw aankomstdatum en reserveer direct. U krijgt eerst een automatische bevestiging van de aanvraag en daarna een mail met de betaalgegevens.',
    knop: 'Vrije data',
    inUit: [['Inchecken B&B', '16.30 - 18.00 uur'], ['Uitchecken B&B', 'uiterlijk 10.30 uur'], ['Inchecken huis en groep', 'vanaf 15.00 uur'], ['Uitchecken huis en groep', 'uiterlijk 10.00 uur']],
    items: [
      { naam: 'B&B-kamers', plaats: "De Wierde, 't Wad, De Klai en 't Groan", url: RES },
      { naam: 'Vakantiehuis met sauna', plaats: 'Weekend, midweek of week', url: RES },
      { naam: 'De hele pastorie', plaats: 'Groepsaccommodatie', url: RES }
    ]
  },

  verloop: {
    titel: 'Zo verloopt uw verblijf',
    stappen: [
      { titel: 'Reserveren', tekst: 'Kies uw aankomstdatum in de kalender. Andere wensen? Neem contact op, misschien kunnen we schuiven.' },
      { titel: 'Betalen', tekst: 'Voor een B&B-kamer betaalt u binnen 3 dagen na de bevestiging, uiterlijk de dag voor aankomst.' },
      { titel: 'Welkom', tekst: 'We ontvangen u tussen 16.30 en 18.00 uur. Later? Laat het ons even weten.' },
      { titel: 'Ontbijt en vertrek', tekst: 'Ontbijt tussen 7.30 en 9.30 uur, uitchecken uiterlijk om 10.30 uur.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor u klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Badjassen, handdoeken, föhn, shampoo en douchegel' },
      { icoon: 'koffie', tekst: 'Koffie, thee en drankjes in de eet- en woonkamer' },
      { icoon: 'tas', tekst: 'Een lunchzakje om bij het ontbijt zelf samen te stellen' },
      { icoon: 'baby', tekst: 'Twee babybedjes en een kinderbedje' }
    ],
    meenemenTitel: 'Neem zelf mee',
    meenemen: [
      { icoon: 'tas', tekst: 'Badslippers voor de sauna' },
      { icoon: 'handdoek', tekst: 'Geen B&B-gast? Eigen badjas en handdoeken, of huur ze voor € 12,50 p.p.' },
      { icoon: 'euro', tekst: 'Contant geld of uw telefoon voor een betaalverzoek: pinnen kan niet' }
    ],
    regelsTitel: 'Spelregels',
    regels: [
      { icoon: 'handdoek', tekst: 'In de rustruimte van het saunacomplex draagt u een badjas' },
      { icoon: 'dier', tekst: 'Honden zijn welkom in overleg' },
      { icoon: 'kalender', tekst: 'Annuleren B&B: vanaf 2 weken voor aankomst 50%, vanaf 1 week 100%' }
    ]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Een vraag, een andere aankomstdag of een wens voor het eten? Stuur ons een bericht via WhatsApp of mail, of bel ons.',
    adressenTitel: 'Adres',
    adressen: [{ naam: "D'Olle Pastorie", adres: 'Hoofdstraat 28, 9975 VS Vierhuizen' }]
  },

  faq: [
    { v: 'Kan ik de sauna huren als ik niet in de B&B slaap?', a: 'Ja. Het saunacomplex (4 uur, € 35 p.p.) en de Patiosauna (3 uur, € 20 p.p.) zijn per dagdeel privé te huren. Neem zelf badjas, handdoeken en badslippers mee, of huur badjas en handdoeken voor € 12,50 p.p. B&B-gasten betalen € 40 p.p. voor het saunacomplex, met badjas, handdoeken en drankjes.' },
    { v: 'Kunnen we bij u eten?', a: 'Ja, in overleg en uiterlijk een dag van tevoren gereserveerd: een eenvoudig huisgemaakt 3-gangenmenu (soep, quiche met salade en dessert) voor € 32,50 of kaasfondue met brood en salade voor € 25. Vegetarisch, veganistisch, gluten- of lactosevrij en koolhydraatarm kan ook.' },
    { v: 'Kan ik ter plaatse pinnen?', a: 'Nee. Extra\'s betaalt u contant of via een betaalverzoek; pinnen en creditcard zijn niet mogelijk.' },
    { v: 'Zijn kinderen welkom?', a: 'Ja. We hebben twee babybedjes en een kinderbedje. Voor een baby jonger dan 2 jaar rekenen we € 10 per nacht. In De Wierde maken we van de slaapbank twee extra slaapplaatsen.' },
    { v: 'Wat zit er bij het vakantiehuis inbegrepen?', a: 'Opgemaakte bedden, handdoeken, een saunabadlaken en badjas, koffie, thee en de wasmachine. De infraroodsauna gebruikt u dagelijks. De houtgestookte sauna is 1 keer inbegrepen per weekend of midweek en 2 keer per week; vaker kan voor € 30 per keer.' },
    { v: 'Wat zijn de annuleringsvoorwaarden?', a: 'Voor B&B-kamers betaalt u bij annuleren vanaf 2 weken voor aankomst 50% en vanaf 1 week 100%. Voor het vakantiehuis en de groepsaccommodatie gelden langere termijnen. We raden een annuleringsverzekering aan.' },
    { v: 'Wat is er te doen in de buurt?', a: 'Fietsen en wandelen in Nationaal Park Lauwersmeer, sterren kijken in het Dark Sky Park, een dag naar Schiermonnikoog of vis eten in Zoutkamp en Lauwersoog. Vanaf het kerkje naast de pastorie starten vier routes van Het Ziltepad.' }
  ],

  slotTitel: 'Ontspannen en vol energie weer naar huis?'
};

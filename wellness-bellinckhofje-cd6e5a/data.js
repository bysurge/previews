// Wellnessboerderij 't Bellinckhofje: alle inhoud en prijzen van bellinckhofje.nl (gelezen 10-12-2026).
// Foto's: hun eigen foto's van bellinckhofje.nl. Google-score en aantal: aangeleverd (4,9 / 50).
// Losse behandelprijzen staan bij hen in een xlagenda-widget die niet te lezen was; alleen prijzen van gewone pagina's gebruikt.
// Duo-behandelingen, massages en arrangementen zijn volgens hun site niet online te boeken: appen of bellen. Daarom WhatsApp per arrangement.
const WA = '31541661354';
const app = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const vraag = naam => app(`Hallo, ik wil graag het arrangement "${naam}" reserveren. Wanneer is er plek?`);
window.SITE = {
  naam: "Wellnessboerderij 't Bellinckhofje",
  kortNaam: "'t Bellinckhofje",
  plaats: 'Weerselo',
  titelExtra: 'Dagarrangementen, sauna en schoonheidsbehandelingen in Weerselo',
  slogan: 'We leggen u graag in de watten.',
  email: 'info@bellinckhofje.nl',
  telefoon: '0541 66 13 54',
  telefoonIntl: WA,
  whatsapp: true,
  waTekst: 'Hallo, ik heb een vraag over een arrangement.',
  adres: 'Bellinckhofweg 7, 7595 LL Weerselo',

  // warm boerderijpalet: donker eikenhout, rode dakpan, lichte kalk
  kleuren: { kalk: '#f1ece4', berk: '#e6ddd0', papier: '#faf7f2', brand: '#3d2f27', 'brand-2': '#54423a', accent: '#b0603c', inkt: '#2a211c', zacht: '#6b5d55' },

  boeken: { tekst: 'Reserveer' },
  google: { score: '4,9', aantal: 50, url: "https://www.google.com/maps/search/?api=1&query=Wellnessboerderij+'t+Bellinckhofje+Weerselo" },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'Twee gasten in badjas genieten van de zon op het balkon van de wellnessboerderij',
    fotoPos: '60% 40%', fotoPosMobiel: '62% 40%',
    plek: 'Weerselo, Twente',
    titel: 'Een dag in de watten, op een echte boerderij',
    tekst: 'Dagarrangementen met sauna, stoomcabine, massages en een heerlijke lunch, tussen de weilanden bij Weerselo. Sinds 2000 staan Angela en haar team graag voor u klaar.',
    vanaf: { prijs: 95, eenheid: 'per persoon', noot: 'Relax-Time arrangement. Een hele dag met lunch vanaf € 189 p.p.' },
    knop: 'Bekijk de arrangementen'
  },

  intro: {
    titel: 'Wellness en een vleesveeboerderij op één erf',
    tekst: [
      "Angela Stevelink begon in 2000 met 't Bellinckhofje. In 2007 groeide de schoonheidssalon uit tot Wellnessboerderij. Behalve wellness is het ook nog steeds een vleesveeboerderij, met Lakenvelder koeien, kalveren en stieren.",
      'Samen met Femke, Lauren, Jet en Lotte streeft Angela naar perfectie bij elke behandeling. Van gezichtsbehandeling en headspa tot pedicure en hotstone massage: we leggen u graag in de watten.'
    ],
    feiten: [
      { icoon: 'sauna', tekst: 'Finse sauna en stoomcabine op de bovenverdieping' },
      { icoon: 'handdoek', tekst: 'Badjas, sloffen en handdoeken liggen klaar' },
      { icoon: 'koffie', tekst: 'Ontvangst met koffie of thee en iets lekkers' },
      { icoon: 'boom', tekst: 'Een echte boerderij met Lakenvelder koeien' }
    ]
  },

  ruimtes: {
    anker: 'arrangementen', navNaam: 'Arrangementen',
    titel: 'Dagarrangementen',
    intro: 'Elk arrangement begint met een warme ontvangst en eindigt met een afscheidsdrankje. Voor de heren is er steeds een aangepaste versie. Reserveren gaat via WhatsApp of telefoon.',
    eenheid: 'per persoon', knop: 'Reserveer',
    items: [
      {
        id: 'paardebloem', naam: 'De Paardebloem', plaats: 'Vanaf 2 personen',
        foto: 'img/lunch-badjas.jpg', fotos: ['img/boerderij.jpg', 'img/voorgevel.jpg'], fotoPos: '50% 55%',
        sfeer: 'Gezichtsbehandeling, rugmassage, sauna en lunch, en tussendoor uitwaaien of genieten van de zon op het balkon.',
        faciliteiten: [
          { icoon: 'koffie', tekst: 'Ontvangst met koffie of thee en iets lekkers' },
          { icoon: 'vink', tekst: 'Gezichtsbehandeling met massage en masker' },
          { icoon: 'vink', tekst: 'Ontspannende rugmassage' },
          { icoon: 'keuken', tekst: 'Heerlijke lunch met vruchtensap' },
          { icoon: 'sauna', tekst: 'Finse sauna en stoomcabine' }
        ],
        inbegrepen: 'Badjas, slippers en handdoeken inbegrepen',
        vanaf: 189, boekUrl: vraag('De Paardebloem')
      },
      {
        id: 'zonnebloem', naam: 'De Zonnebloem', plaats: 'Vanaf 2 personen',
        foto: 'img/behandelruimte.jpg', fotos: ['img/lunch.jpg', 'img/erf.jpg'], fotoPos: '50% 60%',
        sfeer: 'Lichaamspeeling en massage, een uur gezichtsbehandeling naar keuze, lunch en een rasul in de stoomcabine.',
        faciliteiten: [
          { icoon: 'vink', tekst: 'Lichaamspeeling en 40 minuten lichaamsmassage' },
          { icoon: 'vink', tekst: '1 uur gelaatsbehandeling naar keuze' },
          { icoon: 'keuken', tekst: 'Heerlijke lunch met verse jus' },
          { icoon: 'sauna', tekst: 'Finse sauna, stoomcabine en rasulbehandeling' }
        ],
        inbegrepen: 'Badjas, sloffen en handdoeken inbegrepen',
        vanaf: 229.5, boekUrl: vraag('De Zonnebloem')
      },
      {
        id: 'chocolade', naam: 'Chocoladearrangement', plaats: '2 tot 8 personen, ruim 3,5 uur',
        foto: 'img/chocolade.jpg', fotoPos: '50% 50%',
        sfeer: 'Een chocolademasker, een chocolade rugpakking en tussendoor warme chocolademelk met slagroom.',
        faciliteiten: [
          { icoon: 'vink', tekst: '30 minuten gelaatsbehandeling met chocolademasker' },
          { icoon: 'sauna', tekst: 'Finse sauna en stoomcabine' },
          { icoon: 'koffie', tekst: 'Warme chocolademelk met slagroom en iets lekkers' },
          { icoon: 'vink', tekst: 'Rugpeeling en chocolade rugpakking' },
          { icoon: 'handdoek', tekst: 'Badjas, sloffen en handdoeken' }
        ],
        inbegrepen: 'Met 2 of 3 personen € 127,50 p.p., vanaf 4 personen € 112,50 p.p.',
        vanaf: 112.5, boekUrl: vraag('Chocoladearrangement')
      },
      {
        id: 'lelietje', naam: 'Lelietje van Dalen "De Luxe"', plaats: '3 uur',
        foto: 'img/massage.jpg', fotoPos: '50% 35%',
        sfeer: 'Een scrub van top tot teen, ruim 30 minuten hotstone massage en een gezichtsbehandeling. U voelt zich als herboren.',
        faciliteiten: [
          { icoon: 'vink', tekst: 'Lichaamspeeling met fijne korrelcrème' },
          { icoon: 'vuur', tekst: 'Hotstone massage van rug en benen' },
          { icoon: 'koffie', tekst: 'Koffie of thee met iets lekkers' },
          { icoon: 'vink', tekst: 'Gezichtsbehandeling met massage' }
        ],
        inbegrepen: 'In juli en augustus een gewone lichaamsmassage in plaats van hotstone',
        vanaf: 149.5, boekUrl: vraag('Lelietje van Dalen')
      },
      {
        id: 'neusje', naam: '"Neusje van de Zalm"', plaats: 'Een hele dag',
        foto: 'img/lunch.jpg', fotos: ['img/voeten.jpg', 'img/behandelruimte.jpg'], fotoPos: '50% 50%',
        sfeer: 'Het meest uitgebreide dagarrangement: van luxe gelaatsbehandeling en pedicure tot lunch, massage, manicure en make-up.',
        faciliteiten: [
          { icoon: 'vink', tekst: 'Luxe gelaatsbehandeling en pedicure' },
          { icoon: 'keuken', tekst: '2 gangen lunch met verse jus' },
          { icoon: 'vink', tekst: 'Lichaamspeeling en 30 minuten massage' },
          { icoon: 'vink', tekst: 'Rug gelpakking met warme compressen' },
          { icoon: 'vink', tekst: 'Manicure en verzorgde dag make-up' }
        ],
        inbegrepen: 'Tip: neem een bikinibroekje of zwembroek en slippers mee',
        vanaf: 310, boekUrl: vraag('Neusje van de Zalm')
      },
      {
        id: 'headspa', naam: 'Headspa à la Bellinckhofje', plaats: 'Ruim 80 minuten',
        foto: 'img/headspa-2.jpg', fotos: ['img/headspa-1.jpg'], fotoPos: '50% 45%',
        sfeer: 'Verzorgingsrituelen voor uw hoofdhuid, een massage van hoofdhuid, nek en schouders en tot slot uw haren föhnen.',
        faciliteiten: [
          { icoon: 'vink', tekst: 'Intensieve reiniging van het gelaat' },
          { icoon: 'vink', tekst: 'Hoofdhuid-, nek- en schoudermassage' },
          { icoon: 'vink', tekst: 'Gezichtsmasker en handmassage' }
        ],
        inbegrepen: 'Ook als Duo Headspa & Massage, 85 minuten, € 115 p.p.',
        vanaf: 110, eenheid: 'per behandeling', boekUrl: 'https://bellinckhofje.nl/headspa-', knop: 'Online inplannen'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Korter genieten',
    titel: 'Even ertussenuit',
    intro: 'Minder tijd? Deze arrangementen duren korter, maar u gaat net zo ontspannen naar huis.',
    items: [
      { naam: 'Warm duo-arrangement', duur: 'Voor 2 personen', prijs: 130, eenheid: 'voor 2 samen',
        inbegrepen: ['Ontvangst met koffie of thee en lekkernijen', 'Finse sauna en stoomcabine', 'Duo rugmassage', 'Badjas, handdoeken en afscheidsdrankje'],
        extra: 'Lukt duo niet in de planning, dan na elkaar.', knop: 'Reserveer via WhatsApp', boekUrl: vraag('Warm duo-arrangement') },
      { naam: 'Relax-Time', duur: 'Ook met z\'n tweeën of drieën', prijs: 95, eenheid: 'per persoon',
        inbegrepen: ['Rugmassage, rugpeeling en rugpakking (45 min.)', 'Gezichtsbehandeling met 5 minuten masker', 'Nagenieten in de relaxruimte met koffie of thee'],
        knop: 'Reserveer via WhatsApp', boekUrl: vraag('Relax-Time') },
      { naam: 'Winters Wellness', duur: 'Ruim 2,5 uur', prijs: 149, eenheid: 'per persoon',
        inbegrepen: ['Wellness stone treatment voor gezicht en voeten', 'Hotstone rugmassage en rugpakking (40 min.)', 'Koffie, thee of warme chocolademelk'],
        extra: 'Te boeken van oktober tot en met mei.', knop: 'Reserveer via WhatsApp', boekUrl: vraag('Winters Wellness') }
    ],
    voetnoot: 'Prijzen zoals vermeld op bellinckhofje.nl. Nog meer arrangementen staan onderaan bij de veelgestelde vragen.'
  },

  cadeaubon: {
    titel: 'Origineel om te geven, heerlijk om te krijgen',
    tekst: 'Geef een arrangement of behandeling cadeau. Bestel de cadeaubon via WhatsApp, mail of telefoon.',
    info: 'Feestelijk verpakt ophalen bij de boerderij, of per post voor € 2 verzendkosten.',
    knop: 'Bestel een cadeaubon'
  },

  verloop: {
    titel: 'Zo verloopt uw dag',
    stappen: [
      { titel: 'Welkom', tekst: 'We ontvangen u met koffie of thee en iets lekkers.' },
      { titel: 'Badjas aan', tekst: 'U krijgt een badjas, sloffen en handdoeken van ons.' },
      { titel: 'Genieten', tekst: 'Behandelingen, sauna en stoomcabine op de bovenverdieping, en bij de dagarrangementen een lunch.' },
      { titel: 'Afscheidsdrankje', tekst: 'Nagenieten in de relaxruimte, en we sluiten af met een drankje.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor u klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Badjas, sloffen en handdoeken' },
      { icoon: 'koffie', tekst: 'Koffie, thee en lekkernijen tussendoor' }
    ],
    meenemenTitel: 'Neem zelf mee',
    meenemen: [
      { icoon: 'tas', tekst: 'Een bikinibroekje of zwembroek en slippers' }
    ],
    regelsTitel: 'Reserveren',
    regels: [
      { icoon: 'klok', tekst: 'Losse behandelingen kunt u online inplannen' },
      { icoon: 'kalender', tekst: 'Arrangementen, massages en duo-behandelingen via WhatsApp of telefoon' },
      { icoon: 'vuur', tekst: 'Hotstone massage van september tot en met juni' }
    ]
  },

  tijden: {
    titel: 'Openingstijden',
    rijen: [['Maandag', '09.00 - 17.00'], ['Dinsdag', 'gesloten'], ['Woensdag', '09.00 - 21.00'], ['Donderdag', '08.30 - 21.00'], ['Vrijdag', '08.30 - 17.00'], ['Zaterdag', '08.30 - 16.30'], ['Zondag', 'gesloten']],
    open: { 0: null, 1: ['09:00', '17:00'], 2: null, 3: ['09:00', '21:00'], 4: ['08:30', '21:00'], 5: ['08:30', '17:00'], 6: ['08:30', '16:30'] }
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Vragen of een arrangement reserveren? Stuur een WhatsApp of bel naar 0541 66 13 54, of mail ons. We staan graag voor u klaar.',
    adressenTitel: 'Adres',
    adressen: [{ naam: "Wellnessboerderij 't Bellinckhofje", adres: 'Bellinckhofweg 7, 7595 LL Weerselo' }]
  },

  faq: [
    { v: 'Welke arrangementen zijn er nog meer?', a: 'Het Twente arrangement (€ 152,50 p.p.), Puur Genieten (€ 298 p.p.), het Bruidsarrangement (€ 245) en het 25-jarig Jubileum-arrangement van ruim 4,5 uur (€ 225 p.p.). Vraag gerust wat er precies in zit.' },
    { v: 'Hebben jullie ook kortere behandelingen?', a: 'Ja. Bijvoorbeeld de Twentse Heerlijkheid voor voeten en gezicht (€ 120), Zomerse Verrassing met headspa (€ 110 p.p.), Puur Ontspannend (€ 74,50 p.p.) en het Vakantie Relax Moment (€ 75 p.p.). Een gezichtsbehandeling van 50 minuten is er vanaf € 62,50.' },
    { v: 'Kan ik online reserveren?', a: 'Losse behandelingen kunt u online inplannen. Een duo-behandeling, massage of arrangement reserveert u via WhatsApp of telefoon: 0541 66 13 54.' },
    { v: 'Zijn de arrangementen ook voor mannen?', a: 'Zeker. Voor de heren is er een aangepaste versie, bijvoorbeeld een pedicure in plaats van make-up. Er is ook de Relax Man!, een gezichtsbehandeling speciaal voor mannen (€ 79,50).' },
    { v: 'Wanneer kan ik een hotstone behandeling boeken?', a: 'Hotstone massage en de Wellness Stone Treatment kunt u reserveren van september tot en met juni.' },
    { v: 'Hoe bestel ik een cadeaubon?', a: 'Via WhatsApp, mail of telefoon. U kunt de bon feestelijk verpakt ophalen, of we sturen hem op voor € 2 verzendkosten.' }
  ],

  slotTitel: 'Zin in een dag in de watten?'
};

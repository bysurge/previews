// Spa Eska: alle inhoud van spaeska.nl (10-12-2026, one-page site). Prijzen = hun prijslijst ("NU"-prijzen, actie).
// Geen online boeksysteem: zij laten reserveren via WhatsApp, dus de planner maakt een WhatsApp-aanvraag.
// Google-score en aantal: aangeleverd (4,8 / 46).
const INCL = 'Handdoeken, badjassen en badslippers inbegrepen';
window.SITE = {
  naam: 'Spa Eska',
  plaats: 'Oirsbeek',
  titelExtra: 'Privé spa met zwembad, jacuzzi en sauna in Oirsbeek',
  slogan: 'Kom tot rust in privé & luxe!',
  email: 'info@spaeska.nl',
  telefoon: '06 45 54 34 83',
  telefoonIntl: '31645543483',
  waTekst: 'Hallo, ik ben geïnteresseerd in Spa Eska.',
  adres: 'Oirsbekerweg 27, 6438 HA Oirsbeek',
  boeken: { url: '#beschikbaarheid', tekst: 'Reserveer' },
  google: { score: '4,8', aantal: 46, url: 'https://www.google.com/maps/search/?api=1&query=Spa+Eska+Oirsbekerweg+27+Oirsbeek' },

  kleuren: {
    kalk: '#efeae4', berk: '#e4dcd2', papier: '#f9f6f2',
    brand: '#2a2026', 'brand-2': '#3b2e35', accent: '#a07838',
    inkt: '#231c20', zacht: '#6a5d62',
    serif: "'Marcellus', Georgia, serif"
  },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'Het verlichte zwembad en terras van Spa Eska in de avond',
    fotoPos: '50% 60%', fotoPosMobiel: '45% 60%',
    plek: 'Oirsbeek, Zuid-Limburg',
    titel: 'Kom tot rust in privé & luxe',
    tekst: 'Ruim 500 m² privé genot met zwembad, jacuzzi, sauna en een luxe suite. Geheel afgesloten van de buitenwereld, alleen voor u.',
    vanaf: { prijs: 120, eenheid: '2½ uur voor 2', noot: 'Handdoeken, badjassen en badslippers inbegrepen. Elke extra persoon € 50.' },
    knop: 'Reserveer uw moment'
  },

  intro: {
    titel: 'Een uitgebreide spa, helemaal voor uzelf',
    tekst: [
      'Kom tot rust in onze uitgebreide spa, weg van alle afleidingen en geheel privé. Maak gebruik van de luxe faciliteiten om lichaam en geest te verzorgen.',
      'Uw privacy staat voorop. U parkeert uw auto binnen, op onze eigen privé parkeerplaats, en daarna is alles van u: zwembad, jacuzzi, sauna, bar en suite.'
    ],
    feiten: [
      { icoon: 'stil', tekst: 'Meer dan 500 m², volledig privé' },
      { icoon: 'klok', tekst: 'Elke dag open van 10:00 tot 01:00' },
      { icoon: 'handdoek', tekst: 'Handdoeken, badjassen en badslippers liggen klaar' },
      { icoon: 'auto', tekst: 'Parkeren binnen, op een privé parkeerplaats' }
    ]
  },

  ruimtes: {
    anker: 'faciliteiten', navNaam: 'Faciliteiten',
    titel: 'Alles wat u ziet, is van u',
    intro: 'U reserveert niet één ruimte, maar de hele spa. Dit staat tijdens uw bezoek voor u klaar.',
    knop: 'Reserveer',
    items: [
      {
        id: 'zwembad', naam: 'Groot zwembad', plaats: 'Buiten',
        foto: 'img/zwembad-1.jpg', fotos: ['img/zwembad-2.jpg', 'img/zwembad-3.jpg', 'img/zwembad-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een groot zwembad tot uw beschikking, perfect op temperatuur.',
        faciliteiten: [
          { icoon: 'vink', tekst: 'Perfecte waterwaardes gegarandeerd' },
          { icoon: 'boom', tekst: 'Tuin en terras' }
        ],
        inbegrepen: INCL
      },
      {
        id: 'wellness', naam: 'Jacuzzi en sauna', plaats: 'Wellness',
        foto: 'img/spa-1.jpg', fotos: ['img/spa-2.jpg', 'img/spa-3.jpg', 'img/spa-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Maak gebruik van onze sauna, jacuzzi, voetenbad en (koude) douche om weer helemaal tot rust te komen.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Whirlpool jacuzzi met verlichting, uitgebreid in te stellen' },
          { icoon: 'sauna', tekst: 'Luxe sauna, naar wens in te stellen' },
          { icoon: 'handdoek', tekst: 'Voetenbad, (koude) douche en koud bad' }
        ],
        inbegrepen: INCL
      },
      {
        id: 'bar', naam: 'Grote barruimte', plaats: 'Bar en lounge',
        foto: 'img/bar-1.jpg', fotos: ['img/bar-2.jpg', 'img/bar-3.jpg', 'img/bar-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een luxe bar met zitplaatsen, ook de plek voor een privéfeest.',
        faciliteiten: [
          { icoon: 'koffie', tekst: 'Luxe bar met zitplaatsen' },
          { icoon: 'vuur', tekst: 'Luxe barbecue bij een privéfeest' }
        ]
      },
      {
        id: 'suite', naam: 'Ultra Deluxe Suite', plaats: 'Suite',
        foto: 'img/suite-1.jpg', fotos: ['img/suite-2.jpg', 'img/suite-3.jpg', 'img/suite-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een luxe slaapvoorziening waarbij aan al uw wensen is gedacht.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Luxe slaapkamer' },
          { icoon: 'koffie', tekst: 'Minibar en televisie' }
        ]
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Prijslijst',
    intro: 'De prijzen zijn voor 2 personen. Voor elke extra persoon komt er € 50 bij.',
    items: [
      { naam: 'Spa 2½ uur', duur: '2½ uur privé', prijs: 120, eenheid: 'voor 2 personen',
        inbegrepen: ['De hele spa voor u alleen', 'Zwembad, jacuzzi en sauna', 'Handdoeken, badjassen en badslippers'],
        extra: '3 uur € 140 · 3½ uur € 170', knop: 'Kies uw moment' },
      { naam: 'Spa 4 uur', duur: '4 uur privé', prijs: 195, eenheid: 'voor 2 personen',
        inbegrepen: ['De hele spa voor u alleen', 'Zwembad, jacuzzi en sauna', 'Handdoeken, badjassen en badslippers'],
        extra: '4½ uur € 220 · 5 uur € 245', knop: 'Kies uw moment' },
      { naam: 'Privéfeest', duur: 'Van 10:00 tot 01:00', prijs: 495,
        inbegrepen: ['De hele spa, de hele dag', 'Luxe barbecue en statafels', 'Eten en drinken neemt u zelf mee'],
        knop: 'Vraag naar een feest', boekUrl: 'https://wa.me/31645543483?text=' + encodeURIComponent('Hallo, ik wil graag een privéfeest bij Spa Eska aanvragen.') }
    ],
    voetnoot: 'Overnachten (van 20:00 tot 10:00, met de luxe overnachtingskamer) is tijdelijk niet mogelijk.'
  },

  tijdsloten: {
    modus: 'slots',
    titel: 'Kies uw moment',
    tekst: 'Reserveren gaat via WhatsApp. Kies hieronder hoe lang u wilt blijven, met hoeveel personen, de dag en uw gewenste begintijd: uw bericht staat dan al klaar.',
    noot: 'Spa Eska is elke dag open van 10:00 tot 01:00. Via WhatsApp hoort u of uw moment vrij is.',
    wat: 'Spa Eska reserveren',
    duur: [
      { label: '2½ uur', prijs: 120 }, { label: '3 uur', prijs: 140 }, { label: '3½ uur', prijs: 170 },
      { label: '4 uur', prijs: 195 }, { label: '4½ uur', prijs: 220 }, { label: '5 uur', prijs: 245 }
    ],
    duurStart: 0,
    personen: { start: 2, min: 2, toeslag: 'Prijzen voor 2 personen, elke extra persoon € 50' },
    tijden: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
    url: ''
  },

  verloop: {
    titel: 'Zo verloopt uw bezoek',
    stappen: [
      { titel: 'Reserveer via WhatsApp', tekst: 'Laat weten wanneer u wilt komen, hoe lang en met hoeveel personen.' },
      { titel: 'Parkeer binnen', tekst: 'Uw auto zet u binnen, op onze privé parkeerplaats.' },
      { titel: 'Alles ligt klaar', tekst: 'Handdoeken, badjassen en badslippers zijn inbegrepen.' },
      { titel: 'Helemaal privé', tekst: 'Zwembad, jacuzzi, sauna en bar zijn voor u alleen, geheel afgesloten van de buitenwereld.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor u klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Handdoeken en badjassen' },
      { icoon: 'vink', tekst: 'Badslippers' },
      { icoon: 'koffie', tekst: 'Minibar en televisie in de suite' }
    ],
    meenemenTitel: 'Bij een privéfeest',
    meenemen: [
      { icoon: 'vuur', tekst: 'De luxe barbecue en statafels staan klaar' },
      { icoon: 'tas', tekst: 'Eten voor de barbecue neemt u zelf mee' }
    ]
  },

  tijden: {
    titel: 'Openingstijden',
    rijen: [['Maandag t/m zondag', '10:00 - 01:00']]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Een vraag, of graag meer foto\'s ontvangen? Stuur ons een WhatsApp of een mailtje.',
    adressenTitel: 'Adres',
    adressen: [{ naam: 'Spa Eska', adres: 'Oirsbekerweg 27, 6438 HA Oirsbeek' }],
    parkeren: 'U parkeert binnen, op onze privé parkeerplaats.'
  },

  faq: [
    { v: 'Is de spa echt helemaal privé?', a: 'Ja. U hebt de hele spa voor uzelf, geheel afgesloten van de buitenwereld. Ook uw auto parkeert u binnen op onze privé parkeerplaats.' },
    { v: 'Hoe reserveer ik?', a: 'Via WhatsApp op 06 45 54 34 83. Er komt een verbeterde online reserveringsplanner; tot die tijd plant u uw bezoek met ons in via WhatsApp.' },
    { v: 'Wat kost een extra persoon?', a: 'De prijzen zijn voor 2 personen. Voor elke extra persoon komt er € 50 bij.' },
    { v: 'Wat is inbegrepen?', a: 'Het gebruik van alle faciliteiten, plus handdoeken, badjassen en badslippers.' },
    { v: 'Kan ik blijven overnachten?', a: 'Overnachten (van 20:00 tot 10:00, met de luxe overnachtingskamer) is tijdelijk niet beschikbaar.' },
    { v: 'Kan ik er een feest geven?', a: 'Ja. Een privéfeest van 10:00 tot 01:00 kost € 495, inclusief luxe barbecue en statafels. De etenswaren neemt u zelf mee.' },
    { v: 'Wanneer zijn jullie open?', a: 'Elke dag, van maandag tot en met zondag, van 10:00 tot 01:00.' }
  ],

  slotTitel: 'Tijd om tot rust te komen?'
};

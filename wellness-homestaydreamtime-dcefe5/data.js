// Wellness Centre Homestay Dreamtime: alle inhoud van homestaydreamtime.nl (gecrawld 10-12-2026, notities in ../crawl/).
// Kamerprijzen = hun pagina "Tarieven 2026". Arrangementen = hun pagina "Arrangementen" (de actieprijs, niet de doorgestreepte).
// Sauna/zwembad = pagina "Zwembad en sauna". Reviews = hun eigen gastenboek. Google-score en aantal: aangeleverd (4,7 / 15).
// Boeken: hun eigen reserveringssysteem (iBook van bedandbreakfast.nl, staat op hun reserveerpagina).
const IBOOK = 'https://www.bedandbreakfast.nl/nl/ibook/v2/4500/pink';
const MAIL = onderwerp => 'mailto:info@homestaydreamtime.nl?subject=' + encodeURIComponent(onderwerp);
window.SITE = {
  naam: 'Wellness Centre Homestay Dreamtime',
  kortNaam: 'Homestay Dreamtime',
  plaats: 'Deventer',
  titelExtra: 'Bed and Breakfast met sauna in Deventer',
  slogan: 'Tijd om te slapen en te dromen, en vooral te genieten van de rust.',
  email: 'info@homestaydreamtime.nl',
  telefoon: '06 53 86 56 06',
  telefoonIntl: '31653865606',
  whatsapp: false,
  adres: 'Groenestraatje 12, 7419 CS Deventer',
  kvk: '08172548',

  kleuren: {
    kalk: '#f1edeb', berk: '#e6dedd', papier: '#faf8f6',
    brand: '#3b2b40', 'brand-2': '#4d3953', accent: '#b07a4a',
    inkt: '#241c26', zacht: '#665a68',
    serif: "'Fraunces', Georgia, serif"
  },

  boeken: { url: IBOOK, tekst: 'Reserveer' },
  google: { score: '4,7', aantal: 15, url: 'https://www.google.com/maps/search/?api=1&query=Homestay+Dreamtime+Groenestraatje+12+Deventer' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'De tuin van Homestay Dreamtime met het zwembad tussen de bloemen',
    fotoPos: '50% 60%', fotoPosMobiel: '55% 60%',
    plek: 'De Worp, Deventer',
    titel: 'Een plek om helemaal bij jezelf te komen',
    tekst: 'Bed and Breakfast met een eigen sauna en zwembad in de tuin, aan de overkant van de IJssel en op 10 minuten lopen van het centrum van Deventer.',
    vanaf: { prijs: 75, eenheid: 'per nacht', noot: 'Inclusief uitgebreid ontbijt. Kamer DREAM voor 1 persoon.' },
    knop: 'Bekijk vrije kamers'
  },

  intro: {
    titel: 'Gastvrij, rustig en vlak bij de stad',
    tekst: [
      'Onze Bed and Breakfast ligt in de Worp, een rustige woonwijk aan de overzijde van de IJssel, vlak bij het historische centrum van Deventer. In de buurt liggen prachtige natuurgebieden. We ontvangen je hartelijk in onze drie kamers: alle knus, sfeervol en volledig ingericht.',
      'Daarnaast hebben we een kleinschalig wellnesscentrum: een eigen sauna, een klein zwembad (in de zomer) en een holistische praktijk. Je kunt je verblijf dus uitbreiden met een saunabezoek in onze achtertuin of een behandeling. Je wordt ontvangen door José en Antoine, in hun eigen huis.'
    ],
    feiten: [
      { icoon: 'sauna', tekst: 'Finse sauna en zwembad in de tuin' },
      { icoon: 'koffie', tekst: 'Uitgebreid ontbijt naar wens, ook vegetarisch' },
      { icoon: 'boom', tekst: 'Centrum op loopafstand, de IJssel om de hoek' },
      { icoon: 'auto', tekst: 'Gratis parkeren in de buurt en gratis wifi' }
    ]
  },

  ruimtes: {
    anker: 'kamers', navNaam: 'Kamers',
    titel: 'Drie kamers en een sauna in de tuin',
    intro: 'Ons huis is een 2-onder-1-kapwoning uit 1938. HOME en DREAM liggen in het woonhuis, de studio STAY achter in de tuin met een eigen ingang. Daartussen liggen het zwembad, het zonneterras en de sauna.',
    eenheid: 'per nacht', knop: 'Bekijk vrije data',
    items: [
      {
        id: 'stay', naam: 'Studio STAY', plaats: 'Achter in de tuin, eigen ingang',
        foto: 'img/stay-1.jpg', fotos: ['img/stay-2.jpg', 'img/stay-3.jpg', 'img/stay-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een zelfstandige studio van 35 m² met een eigen besloten terras en een complete kitchenette. Ook fijn voor een langer verblijf, en het dichtst bij de sauna.',
        faciliteiten: [
          { icoon: 'bed', tekst: '2 boxspringbedden, voor 1 tot 4 personen' },
          { icoon: 'handdoek', tekst: 'Eigen badkamer met inloopdouche' },
          { icoon: 'keuken', tekst: 'Kitchenette met koelkast en combimagnetron' },
          { icoon: 'boom', tekst: 'Eigen terras met zon en schaduw' },
          { icoon: 'euro', tekst: '1 persoon € 95, 2 personen € 110 per nacht' }
        ],
        inbegrepen: 'Ontbijt, beddengoed, badjas en handdoeken inbegrepen',
        vanaf: 95, boekUrl: IBOOK
      },
      {
        id: 'home', naam: 'Balkonkamer HOME', plaats: 'In het woonhuis',
        foto: 'img/home-1.jpg', fotos: ['img/home-2.jpg', 'img/home-3.jpg', 'img/home-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een sfeervolle kamer met een luxe badkamer en een ruim balkon met middagzon en uitzicht op de tuin met zwembad.',
        faciliteiten: [
          { icoon: 'bed', tekst: '2 boxspringbedden, voor 1 of 2 personen' },
          { icoon: 'handdoek', tekst: 'Eigen badkamer met regendouche' },
          { icoon: 'boom', tekst: 'Balkon met tuinuitzicht, ontbijt kan daar ook' },
          { icoon: 'koffie', tekst: 'Aanrechtblok met koelkast, magnetron en koffie' },
          { icoon: 'euro', tekst: '1 persoon € 85, 2 personen € 100 per nacht' }
        ],
        inbegrepen: 'Ontbijt, beddengoed, badjas en handdoeken inbegrepen',
        vanaf: 85, boekUrl: IBOOK
      },
      {
        id: 'dream', naam: 'Zolderkamer DREAM', plaats: 'In het woonhuis',
        foto: 'img/dream-1.jpg', fotos: ['img/dream-2.jpg', 'img/dream-3.jpg', 'img/dream-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Een ruime, lichte zolderkamer voor één of twee nachten, onlangs voorzien van boxspringbedden en een comfortabele eethoek.',
        faciliteiten: [
          { icoon: 'bed', tekst: '2 boxspringbedden, samen of apart' },
          { icoon: 'handdoek', tekst: 'Eigen wastafel, badkamer deel je alleen met ons' },
          { icoon: 'koffie', tekst: 'Koffiehoek met koelkast en magnetron' },
          { icoon: 'vink', tekst: 'Via een steile vaste trap, maximaal 2 nachten' },
          { icoon: 'euro', tekst: '1 persoon € 75, 2 personen € 90 per nacht' }
        ],
        inbegrepen: 'Ontbijt, beddengoed en handdoeken inbegrepen',
        vanaf: 75, boekUrl: IBOOK
      },
      {
        id: 'sauna', naam: 'Sauna en zwembad', plaats: 'In de achtertuin',
        foto: 'img/sauna-1.jpg', fotos: ['img/sauna-2.jpg', 'img/sauna-3.jpg', 'img/sauna-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een Finse sauna met drie ligbanken, met daarnaast een koude buitendouche. In de zomer kun je afkoelen in ons zwembad.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Finse sauna voor maximaal 4 personen' },
          { icoon: 'handdoek', tekst: 'Koude buitendouche naast de sauna' },
          { icoon: 'jacuzzi', tekst: 'Zwembad van 4 meter, alleen in de zomer' },
          { icoon: 'vink', tekst: 'Zwembad gratis voor gasten, tijden in overleg' }
        ],
        inbegrepen: 'Voor 1 gast € 25. Neem zelf een saunahanddoek en badslippers mee.',
        vanaf: 17.5, eenheid: 'p.p., vanaf 2 personen',
        boekUrl: MAIL('Sauna reserveren'), knop: 'Vraag de sauna aan'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Arrangementen',
    titel: 'Logeren met een behandeling of een wandeling',
    intro: 'Logeer in onze B&B en ontvang tegelijk een behandeling uit onze holistische praktijk naar keuze: intuïtieve massage, holistic pulsing, aurareading en healing of coaching.',
    items: [
      { naam: 'Nachtarrangement', duur: '1 nacht in HOME', prijs: 240, eenheid: 'voor 2 personen',
        inbegrepen: ['Vervoer van en naar station Deventer', 'Uitgebreid ontbijt', 'Per persoon één behandeling naar keuze', 'Gebruik van het zwembad (in de zomer)'],
        extra: 'Voor 1 persoon € 155. In STAY € 20 toeslag.', knop: 'Vraag aan', boekUrl: MAIL('Nachtarrangement') },
      { naam: 'Weekendarrangement', duur: '2 nachten in HOME', prijs: 325, eenheid: 'voor 2 personen', populair: 'Populair',
        inbegrepen: ['Vervoer van en naar station Deventer', 'Uitgebreid ontbijt', 'Per persoon één behandeling naar keuze', 'Eén keer gebruik van de sauna', 'Gebruik van het zwembad (in de zomer)'],
        extra: 'Voor 1 persoon € 255. In STAY € 20 toeslag.', knop: 'Vraag aan', boekUrl: MAIL('Weekendarrangement') },
      { naam: 'Wandel- of fietsarrangement', duur: '2 nachten in DREAM', prijs: 265, eenheid: 'voor 2 personen',
        inbegrepen: ['Ontvangst met koffie of thee en gebak', '2x ontbijt, 3x lunchpakket', 'Eén keer diner bij ons thuis', 'Gratis vervoer van en naar het station', 'Routebeschrijvingen met kaart'],
        extra: 'Voor 1 persoon € 195. In HOME € 20, in STAY € 40 toeslag.', knop: 'Vraag aan', boekUrl: MAIL('Wandel- of fietsarrangement') }
    ],
    voetnoot: 'Kamerprijzen 2026 zijn inclusief ontbijt en exclusief € 1,25 toeristenbelasting per persoon per nacht. Vanaf 3 nachten krijg je korting, oplopend tot 25% bij een week of langer.'
  },

  tijdsloten: {
    modus: 'kalender',
    titel: 'Bekijk welke kamer vrij is',
    tekst: 'Kies je data in ons reserveringssysteem: je ziet meteen of er een kamer vrij is, en welke. Je stuurt ons dan een vrijblijvende aanvraag. Bellen mag natuurlijk ook.',
    knop: 'Vrije data',
    inUit: [['Aankomst', 'tussen 17.00 en 22.00 uur'], ['Vertrek', 'tussen 10.00 en 11.00 uur']],
    items: [
      { naam: 'Studio STAY', plaats: '1 tot 4 personen', url: IBOOK },
      { naam: 'Balkonkamer HOME', plaats: '1 of 2 personen', url: IBOOK },
      { naam: 'Zolderkamer DREAM', plaats: '1 of 2 personen', url: IBOOK }
    ]
  },

  verloop: {
    titel: 'Zo verloopt je verblijf',
    stappen: [
      { titel: 'Aanvraag', tekst: 'Kies je kamer en data in het reserveringssysteem, of bel ons. Je ziet meteen welke kamer vrij is.' },
      { titel: 'Betaling', tekst: 'Boek je meer dan een week vooruit, dan vragen we ongeveer 25% aanbetaling. De rest betaal je vooraf via de bank of contant bij aankomst.' },
      { titel: 'Aankomst', tekst: 'Je bent welkom tussen 17.00 en 22.00 uur. In overleg kun je eerder je bagage brengen en de sleutel ophalen.' },
      { titel: 'Ontbijt', tekst: 'De avond ervoor bespreken we je wensen. Je ontbijt op je kamer, of bij mooi weer buiten in de tuin.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor je klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Beddengoed en handdoeken, in HOME en STAY ook een badjas' },
      { icoon: 'koffie', tekst: 'Koffiezetapparaat, waterkoker, gratis koffie en thee' },
      { icoon: 'keuken', tekst: 'Koelkast en magnetron op elke kamer' },
      { icoon: 'vink', tekst: 'Gratis wifi en uitgebreide toeristische informatie' }
    ],
    meenemenTitel: 'Neem zelf mee',
    meenemen: [
      { icoon: 'tas', tekst: 'Voor de sauna: saunahanddoek en badslippers' },
      { icoon: 'kalender', tekst: 'Tijdens het Charles Dickensfestijn en Deventer op Stelten: minimaal 2 nachten' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'vuur', tekst: 'Binnen niet roken, buiten op het balkon of terras mag wel' },
      { icoon: 'dier', tekst: 'Huisdieren zijn niet toegestaan' },
      { icoon: 'euro', tekst: 'Annuleren binnen 2 weken: 25%, binnen 1 week: 50%, binnen 1 dag: 100%' },
      { icoon: 'handdoek', tekst: 'Bij een langer verblijf laat je de kamer netjes achter' }
    ]
  },

  reviews: {
    items: [
      { tekst: 'Wij zijn ontzettend gastvrij ontvangen in jullie prachtige B&B. Veel mogelijkheden bij het ontbijt, volop genoeg, het was heerlijk!', naam: 'Elselien en Frank', bron: 'Gastenboek' },
      { tekst: 'Wij hebben heerlijk bij jullie verbleven tijdens ons bezoek aan Deventer. Fijn zo makkelijk op de fiets naar de stad.', naam: 'Ilonka en Harald', bron: 'Gastenboek' },
      { tekst: 'Wij hebben afgelopen weekend enorm genoten van jullie gastvrijheid. De locatie was perfect!', naam: 'O. Curuc', bron: 'Gastenboek' }
    ]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Te voet ben je in 15 tot 20 minuten in het centrum, met de fiets in 5 à 6 minuten: over de spoorbrug, de Wilhelminabrug of met het pontje over de IJssel. Voor € 8 per rit halen we je op van station Deventer of Twello, of brengen we je weg.',
    adressenTitel: 'Adres',
    adressen: [{ naam: 'Wellness Centre Homestay Dreamtime', adres: 'Groenestraatje 12, 7419 CS Deventer' }],
    parkeren: 'Gratis parkeren in de buurt, bijvoorbeeld in de Leliestraat.'
  },

  faq: [
    { v: 'Is het ontbijt inbegrepen?', a: 'Ja, een uitgebreid ontbijt is standaard inbegrepen (niet bij een verblijf van een maand of langer). We houden rekening met vegetariërs. Je kiest zelf of je samen met anderen of apart ontbijt.' },
    { v: 'Kan ik bij jullie dineren?', a: 'In overleg kun je mee-eten met de dagmaaltijd, afgestemd op jouw wensen. Dat kost € 15 per persoon, inclusief een drankje.' },
    { v: 'Kan ik de sauna ook zonder overnachting huren?', a: 'Ja, we verhuren de sauna ook per dagdeel van 3 uur: € 30 voor 1 persoon en € 40 voor 2 personen. Voor € 20 extra reserveer je tijdens het saunabezoek een kamer met toilet en warme douche. Neem zelf een saunahanddoek, badslippers en badjas mee.' },
    { v: 'Wat is de holistische praktijk?', a: 'José en Antoine geven individuele sessies holistic pulsing, intuïtieve massage, aurareading en healing en coaching. Een losse sessie kost € 85. Logeer je erbij, dan betaal je € 72 per sessie (bij 1 nacht) of € 64 (bij 2 nachten).' },
    { v: 'Kan ik langere tijd blijven?', a: 'Ja. Verblijf voor langere tijd kan, bijvoorbeeld voor stagiairs, studenten of mensen die een paar weken in en rond Deventer werken. Voor een regelmatig of langdurig verblijf maken we een prijs op maat. Stuur ons gerust een mail.' },
    { v: 'Kan ik met het openbaar vervoer komen?', a: 'De bus rijdt helaas niet meer naar onze wijk. Vanaf het station loop je in 25 tot 30 minuten naar ons toe, je kunt een taxi nemen, of wij halen je op voor € 8 per rit.' },
    { v: 'Hoe kan ik betalen?', a: 'Vooraf via de bank of contant bij aankomst. Bij boekingen langer dan een week voor aankomst vragen we een aanbetaling van ongeveer 25%. Op een aanbetaling geven we geen restitutie.' }
  ],

  slotTitel: 'Zin in een droomtijd in Deventer?'
};

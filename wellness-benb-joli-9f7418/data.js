// B&B Joli (Wemeldinge): alle inhoud van benb-joli.nl (10-12-2026): home/de kamer, privé wellness, info en prijzen,
// omgeving, algemene voorwaarden. Prijzen = hun eigen prijslijst (info en prijzen). Beschikbaarheid = hun Huurkalender;
// reserveren gaat bij hen per mail ("Boekings aanvraag"). Google-score en aantal: aangeleverd (5,0 / 23). Geen telefoon/WhatsApp op de site.
const KALENDER = 'https://www.huurkalender.nl/vacancy/benbjoli-14964.html';
const MAIL = 'mailto:benbjoli2023@gmail.com?subject=' + encodeURIComponent('Boekingsaanvraag B&B Joli');
window.SITE = {
  naam: 'B&B Joli',
  plaats: 'Wemeldinge',
  titelExtra: 'B&B met privé wellness in Wemeldinge',
  slogan: 'Wellness is taking time to relax your body and mind',
  email: 'benbjoli2023@gmail.com',
  whatsapp: false,
  adres: 'Prinses Julianastraat 1, 4424 AT Wemeldinge',
  kvk: '91450233',

  // kleuren uit hun logo: terracotta op saliegroen
  kleuren: { kalk: '#f1eee7', berk: '#e5e3d8', papier: '#faf8f3', brand: '#2e4a3d', 'brand-2': '#3b5a4b', accent: '#c06f49', inkt: '#1f2823', zacht: '#5b6860' },

  boeken: { tekst: 'Reserveer' },
  google: { score: '5,0', aantal: 23, url: 'https://www.google.com/maps/search/?api=1&query=B%26B+Joli+Wemeldinge' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'De overdekte jacuzzi en het dompelbad in de privé wellness achter in de tuin',
    fotoPos: '50% 55%', fotoPosMobiel: '45% 55%',
    plek: 'Wemeldinge, aan de Oosterschelde',
    titel: 'Maak er een mini relax vakantie van',
    tekst: 'Een gezellige B&B-kamer met eigen entree en terras, en achter in de tuin een wellness die helemaal privé is voor jullie twee. Op 600 meter van het strandje aan de Oosterschelde.',
    vanaf: { prijs: 85, eenheid: 'per nacht', noot: 'Kamer voor 2 personen. Ontbijt en privé wellness kun je erbij boeken.' },
    knop: 'Bekijk de kamer'
  },

  intro: {
    titel: 'Uniek en gezellig, met een eigen stijl',
    tekst: [
      'De naam Joli is afgeleid van onze namen, Johnny en Lilian. In het Frans betekent het "leuk", en dat is precies wat we met onze B&B willen zijn.',
      'Om je overnachting helemaal compleet te maken, kun je ontbijt en/of privé wellness bijboeken. Heerlijk ontspannen, tot rust komen, tijd en aandacht voor elkaar.'
    ],
    feiten: [
      { icoon: 'jacuzzi', tekst: 'Privé wellness met jacuzzi en Finse sauna' },
      { icoon: 'boom', tekst: 'Eigen entree en terrasje met uitzicht op de tuin' },
      { icoon: 'bed', tekst: 'Luxe boxspring en eigen badkamer' },
      { icoon: 'koffie', tekst: 'Ontbijt erbij te boeken' }
    ]
  },

  ruimtes: {
    anker: 'verblijf', navNaam: 'Kamer & wellness',
    titel: 'Jullie kamer en jullie eigen wellness',
    intro: 'De kamer is geschikt voor 2 gasten. De wellness boek je bij je overnachting, en dan is hij helemaal van jullie.',
    items: [
      {
        id: 'kamer', naam: 'De kamer', plaats: 'Voor 2 personen',
        foto: 'img/kamer-1.jpg', fotos: ['img/kamer-2.jpg', 'img/kamer-3.jpg', 'img/kamer-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Met een eigen entree en een terrasje met meubilair, waar je in de zomer heerlijk zit met uitzicht op de tuin.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Luxe boxspring' },
          { icoon: 'handdoek', tekst: 'Ruime badkamer met douche en toilet' },
          { icoon: 'koffie', tekst: 'Gratis koffie en thee, koelkastje' },
          { icoon: 'keuken', tekst: 'Zitje om te ontbijten, met borden en bestek' },
          { icoon: 'vink', tekst: 'Gratis wifi, smart tv met Netflix en NLZiet' }
        ],
        inbegrepen: 'Linnengoed, toeristenbelasting en btw inbegrepen',
        vanaf: 85, eenheid: 'per nacht', boekUrl: KALENDER, knop: 'Bekijk vrije data'
      },
      {
        id: 'wellness', naam: 'Privé wellness', plaats: 'Achter in de tuin',
        foto: 'img/wellness-1.jpg', fotos: ['img/wellness-2.jpg', 'img/wellness-3.jpg', 'img/wellness-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Helemaal privé voor jullie twee: opwarmen in de jacuzzi, de sauna in, afkoelen in de buitenlucht en daarna rusten bij de haard.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Overdekte jacuzzi' },
          { icoon: 'sauna', tekst: 'Finse sauna voor 4 personen' },
          { icoon: 'handdoek', tekst: 'Regendouche buiten en dompelbad' },
          { icoon: 'haard', tekst: 'Relaxruimte met ligstoelen bij de haard' },
          { icoon: 'boom', tekst: 'Terras met overkapping' }
        ],
        inbegrepen: 'Slippers, badjassen, hammamdoeken, vers muntwater en fruit',
        vanaf: 60, eenheid: 'voor 3 uur', boekUrl: MAIL, knop: 'Boek bij je overnachting'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Prijzen',
    intro: 'Je boekt de kamer en stelt zelf je verblijf samen: met ontbijt, met privé wellness, of allebei.',
    items: [
      { naam: 'Overnachting', duur: 'Kamer voor 2 personen', prijs: 85, eenheid: 'per nacht',
        inbegrepen: ['Eigen entree en terrasje', 'Badkamer met douche en toilet', 'Koffie, thee en wifi'],
        extra: 'Inclusief toeristenbelasting en btw.', boekUrl: KALENDER, knop: 'Bekijk vrije data' },
      { naam: 'Ontbijt', duur: 'Vanaf 8.30 uur', prijs: 15, eenheid: 'per persoon',
        inbegrepen: ['Erbij te boeken bij je overnachting', 'Andere tijd kan in overleg'], boekUrl: MAIL, knop: 'Vraag het aan' },
      { naam: 'Privé wellness', duur: '3 uur', prijs: 60,
        inbegrepen: ['Overdekte jacuzzi en Finse sauna', 'Regendouche, douche binnen en dompelbad', 'Relaxruimte en terras met overkapping', 'Slippers, badjassen en hammamdoeken', 'Vers muntwater en fruit'],
        extra: 'De minibar is gevuld met lekkers: je betaalt wat je nuttigt.', boekUrl: MAIL, knop: 'Vraag het aan' }
    ],
    voetnoot: 'Prijzen zoals op de prijslijst van B&B Joli. Bij de boeking maak je het volledige bedrag over; je reservering is definitief zodra je een bevestiging hebt.'
  },

  tijdsloten: {
    modus: 'kalender',
    titel: 'Bekijk wanneer de kamer vrij is',
    tekst: 'In de kalender zie je meteen welke nachten nog vrij zijn. Stuur daarna een boekingsaanvraag per mail, met je data en of je ontbijt en privé wellness erbij wilt.',
    knop: 'Vrije data',
    inUit: [['Inchecken', 'tussen 15.00 en 17.00 uur'], ['Uitchecken', 'tot 11.00 uur'], ['Ontbijt', 'vanaf 8.30 uur']],
    items: [
      { naam: 'De kamer', plaats: 'Beschikbaarheidskalender', url: KALENDER }
    ]
  },

  verloop: {
    titel: 'Zo verloopt jullie wellness',
    stappen: [
      { titel: 'Badjas aan', tekst: 'Na het douchen op de kamer loop je op badslippers en in de badjassen die voor jullie klaarliggen naar de wellness.' },
      { titel: 'Opwarmen in de jacuzzi', tekst: 'Zelfs een kort bad van een paar minuten laat je hele lichaam ontspannen. Je hoofd is zo leeg.' },
      { titel: 'De Finse sauna', tekst: 'De sauna is op temperatuur en is voor 4 personen, dus met z\'n tweetjes heb je lekker de ruimte.' },
      { titel: 'Afkoelen en rusten', tekst: 'Onder de regendouche en in het dompelbad op het terras, daarna op de ligstoelen bij de haard. Drankje en hapje erbij uit de minibar.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor jullie klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Badjassen, slippers, handdoeken en hammamdoeken' },
      { icoon: 'koffie', tekst: 'Vers muntwater en fruit in de wellness' },
      { icoon: 'euro', tekst: 'Een gevulde minibar: betaal wat je nuttigt' },
      { icoon: 'keuken', tekst: 'Koffie en thee, koelkastje, borden en bestek op de kamer' }
    ],
    regelsTitel: 'Regels privé wellness',
    regels: [
      { icoon: 'handdoek', tekst: 'Douchen voor de wellness en na iedere saunagang' },
      { icoon: 'sauna', tekst: 'Leg in de sauna altijd een handdoek of hammamdoek onder je' },
      { icoon: 'jacuzzi', tekst: 'Geen badkleding in de jacuzzi; sluit hem af met de cover als je hem niet gebruikt' },
      { icoon: 'vink', tekst: 'Geen glaswerk in de wellness, kunststof glazen zijn er' }
    ],
    meenemenTitel: 'Huisregels B&B',
    meenemen: [
      { icoon: 'stil', tekst: 'Rusttijden van 23.00 tot 6.00 uur' },
      { icoon: 'vuur', tekst: 'Roken alleen buiten, op de aangewezen plekken' },
      { icoon: 'dier', tekst: 'Geen huisdieren, tenzij in overleg' },
      { icoon: 'auto', tekst: 'Parkeren op de plekken die daarvoor bestemd zijn' }
    ]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Heb je een vraag of wil je reserveren? Stuur ons een mail, we helpen je graag verder.',
    adressenTitel: 'Adres',
    adressen: [{ naam: 'B&B Joli', adres: 'Prinses Julianastraat 1, 4424 AT Wemeldinge' }]
  },

  faq: [
    { v: 'Hoe reserveer ik?', a: 'Kijk in de beschikbaarheidskalender welke nachten vrij zijn en stuur een boekingsaanvraag per mail. Je reservering is definitief zodra je een bevestiging van ons hebt; bij de boeking maak je het volledige bedrag over.' },
    { v: 'Is de wellness echt privé?', a: 'Ja. De wellness ligt achter in de tuin en is tijdens jullie 3 uur helemaal privé voor jullie twee.' },
    { v: 'Kan ik later inchecken?', a: 'Inchecken kan tussen 15.00 en 17.00 uur, uitchecken tot 11.00 uur. Lukt dat niet, laat het ons dan zo snel mogelijk weten; in overleg kan er van afgeweken worden.' },
    { v: 'Kan ik annuleren?', a: 'Tot uiterlijk 1 maand voor aankomst annuleer je kosteloos. Daarna worden 100% annuleringskosten in rekening gebracht. Annuleren kan alleen schriftelijk, per mail.' },
    { v: 'Wat is er te doen in de buurt?', a: 'Het strandje aan de Oosterschelde ligt op 600 meter. In Wemeldinge vind je de beschermde Dorpsstraat met 148 lindebomen, de jachthaven met terrasjes en de molens Aeolus en De Hoop. Op 6,5 km ligt Yerseke, het mossel- en oesterdorp, en in een kwartiertje rijd je naar Goes om te winkelen.' },
    { v: 'Zijn de prijzen inclusief toeristenbelasting?', a: 'Ja, de tarieven zijn inclusief toeristenbelasting en btw.' }
  ],

  slotTitel: 'Tijd en aandacht voor elkaar?'
};

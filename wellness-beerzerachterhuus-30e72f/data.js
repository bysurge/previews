// 't Beerzerachterhuus: alle inhoud van beerzerachterhuus.nl (gecrawld 10-12-2026, zie ../crawl/pages.txt).
// Wellnessprijzen = "huidig tarief" van hun pagina Privé wellness (per 1-1-2027 elk € 5 hoger, staat in de voetnoot).
// Huurprijs van de woning staat niet op hun site (alleen in de huurkalender na kiezen van data): daarom geen prijs bij de woning.
// Google-score en aantal: aangeleverd (5,0 / 47). Boeken: woning via Huurkalender, wellness via SuperSaaS (beide van hun eigen site).
const HUURKALENDER = 'https://www.huurkalender.nl/vacancy/beerzerachterhuus-14093.html';
const WELLNESS = "https://www.supersaas.nl/schedule/Beerzerachterhuus/Wellness_%27t_Beerzerachterhuus";
window.SITE = {
  naam: "'t Beerzerachterhuus",
  plaats: 'Beerze',
  titelExtra: 'Vakantiewoning met privéwellness in Beerze, gemeente Ommen',
  slogan: 'Landelijk overnachten en samen genieten van privéwellness in het Vechtdal.',
  email: 'beerzerachterhuus@hotmail.com',
  telefoon: '06 46 13 56 98',
  telefoonIntl: '31646135698',
  waTekst: 'Hallo, ik heb een vraag over de vakantiewoning of de privéwellness.',
  adres: 'Zwarteweg 1, 7736 PR Beerze',

  kleuren: {
    kalk: '#efebe3', berk: '#e3dccd', papier: '#faf8f3',
    brand: '#2e3a2b', 'brand-2': '#3b4a37', accent: '#b26a37',
    inkt: '#22251f', zacht: '#616356',
    serif: "'Fraunces', Georgia, serif"
  },

  boeken: { tekst: 'Reserveer' },
  google: { score: '5,0', aantal: 47, url: 'https://www.google.com/maps/search/?api=1&query=%27t+Beerzerachterhuus+Zwarteweg+1+Beerze' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'De privéwellness met jacuzzi, Finse sauna en infraroodsauna',
    fotoPos: '50% 55%', fotoPosMobiel: '30% 55%',
    plek: 'Beerze, gemeente Ommen',
    titel: 'Even helemaal ontspannen, samen genieten en tijd voor elkaar',
    tekst: 'Een sfeervolle, landelijke vakantiewoning voor 6 personen, met daaronder een eigen privéwellness: Finse sauna, infraroodsauna, stoomcabine en jacuzzi. De wellness is ook zonder overnachting te boeken.',
    vanaf: { prijs: 95, eenheid: 'privéwellness voor 2', noot: '2,5 uur overdag. Een nachtje weg met 3 uur wellness: € 245 voor 2.' },
    knop: 'Bekijk en reserveer'
  },

  intro: {
    titel: 'Rust, ruimte en natuur, midden in het Vechtdal',
    tekst: [
      "Wij, Arjan en Daniëlla, wonen met onze dochter Amber in het voorhuis en delen graag dit bijzondere plekje met onze gasten. 't Beerzerachterhuus is het achterste gedeelte van onze twee-onder-een-kapwoning, met een eigen entree en veel privacy.",
      'Vanuit de woning kijk je over de weide met grazende paarden, en het bos ligt op loopafstand. Of je nu een romantisch nachtje weg plant, iets te vieren hebt of gewoon even samen wilt ontspannen: bij ons draait het om tijd voor elkaar.'
    ],
    feiten: [
      { icoon: 'sauna', tekst: 'Finse sauna, infraroodsauna en stoomcabine' },
      { icoon: 'jacuzzi', tekst: 'Jacuzzi met 2 zitplaatsen en 1 ligplaats' },
      { icoon: 'bed', tekst: 'Woning voor 2 tot 6 personen, 3 slaapkamers' },
      { icoon: 'boom', tekst: 'Op loopafstand van het bos, uitzicht over de weide' }
    ]
  },

  ruimtes: {
    anker: 'verblijf', navNaam: 'Woning & wellness',
    titel: 'Een vakantiewoning met eigen wellness',
    intro: 'De wellness ligt in het souterrain onder de vakantiewoning en is vanuit de woning bereikbaar. Hij heeft ook een eigen ingang, zodat je hem los kunt boeken.',
    knop: 'Bekijk vrije data',
    items: [
      {
        id: 'wellness', naam: 'De privéwellness', plaats: 'Met of zonder overnachting',
        foto: 'img/wellness-1.jpg', fotos: ['img/wellness-2.jpg', 'img/wellness-3.jpg', 'img/wellness-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een sfeervolle wellness alleen voor jullie: begin met een voetenbad, wissel sauna en jacuzzi af en kom bij in de relaxruimte.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Traditionele Finse sauna' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna' },
          { icoon: 'jacuzzi', tekst: 'Jacuzzi en stoomcabine' },
          { icoon: 'handdoek', tekst: 'Dubbele regendouche met scrubzout' },
          { icoon: 'vink', tekst: 'Voetenbaden en een relaxruimte' },
          { icoon: 'koffie', tekst: 'Koffie en thee' }
        ],
        inbegrepen: 'Badjassen, handdoeken en hamamdoeken inbegrepen',
        vanaf: 95, eenheid: 'voor 2, 2,5 uur',
        boekUrl: WELLNESS, knop: 'Reserveer de wellness'
      },
      {
        id: 'woning', naam: 'De vakantiewoning', plaats: '2 tot 6 personen',
        foto: 'img/woning-1.jpg', fotos: ['img/woning-2.jpg', 'img/woning-3.jpg', 'img/woning-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Een lichte, ruime woning met openslaande deuren naar een eigen terras en vrij uitzicht over de weide.',
        faciliteiten: [
          { icoon: 'bed', tekst: '3 slaapkamers, boxspring 180 × 210' },
          { icoon: 'keuken', tekst: 'Volledig ingerichte open keuken' },
          { icoon: 'handdoek', tekst: 'Badkamer met bad en aparte douche' },
          { icoon: 'haard', tekst: 'Vloerverwarming in de hele woning' },
          { icoon: 'baby', tekst: 'Speeltoestel, trampoline en kinderbedje' },
          { icoon: 'vink', tekst: 'Gratis wifi (glasvezel) en smart-tv' }
        ],
        inbegrepen: 'Bedden opgemaakt bij aankomst, wellness optioneel bij te boeken',
        boekUrl: HUURKALENDER, knop: 'Bekijk vrije data'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Privéwellness, met of zonder overnachting',
    intro: 'Prijzen voor 2 personen, met Finse sauna, infraroodsauna, stoomcabine, jacuzzi, voetenbaden en relaxruimte.',
    items: [
      { naam: 'Dagarrangement', duur: 'Overdag, 09.00 – 17.00 uur', prijs: 95, vanaf: true, eenheid: 'voor 2, 2,5 uur',
        inbegrepen: ['Alle wellnessfaciliteiten privé', 'Koffie en thee', 'Badjassen, handdoeken en hamamdoeken'],
        extra: '3 uur € 100 · 3,5 uur € 115 · 4 uur € 125', knop: 'Reserveer', boekUrl: WELLNESS },
      { naam: 'Avondarrangement', duur: "'s Avonds, 17.00 – 22.30 uur", prijs: 100, vanaf: true, eenheid: 'voor 2, 2,5 uur',
        inbegrepen: ['Alle wellnessfaciliteiten privé', 'Koffie en thee', 'Badjassen, handdoeken en hamamdoeken'],
        extra: '3 uur € 110 · 3,5 uur € 125 · 4 uur € 140', knop: 'Reserveer', boekUrl: WELLNESS },
      { naam: 'Nachtje weg met wellness', duur: '1 overnachting + 3 uur wellness', prijs: 245, eenheid: 'voor 2',
        inbegrepen: ['Overnachting in de vakantiewoning', 'Privéwellness van 19.00 tot 22.00 uur', 'Inchecken vanaf 16.00 uur'],
        extra: 'Ontbijt voor 2 € 30. Extra nacht zonder wellness € 105, buiten de schoolvakanties.',
        knop: 'Mail je datum', boekUrl: "mailto:beerzerachterhuus@hotmail.com?subject=Nachtje%20weg%20met%20wellness&body=Gewenste%20datum%3A%20%0AAantal%20personen%3A%20%0AOntbijt%20of%20late%20check-out%3A%20" }
    ],
    voetnoot: 'Tarieven tot en met 31 december 2026; per 1 januari 2027 wordt elk wellnessarrangement € 5 duurder. Infraroodwellness zonder Finse sauna: 2,5 uur € 90, 3 uur € 100. Extra persoon vanaf 12 jaar € 25. Eén nacht kan in januari t/m april en oktober t/m december, behalve feestdagen en schoolvakanties.'
  },

  tijdsloten: {
    modus: 'slots',
    titel: 'Kies je wellnessmoment',
    tekst: 'In de agenda kies je zelf een dag en een tijd binnen de beschikbare uren, en daarna het dag- of avondarrangement. Je kunt van 2 tot 25 dagen vooruit reserveren.',
    noot: 'De prijzen bij de duur gelden overdag; \'s avonds is het € 5 tot € 15 meer. Na het reserveren krijg je een bevestigingsmail; kijk ook even in je spamfilter. Eerder of later boeken? Stuur ons een WhatsApp of mail.',
    wat: 'de privéwellness reserveren',
    duur: [{ label: '2,5 uur', prijs: 95 }, { label: '3 uur', prijs: 100 }, { label: '3,5 uur', prijs: 115 }, { label: '4 uur', prijs: 125 }], duurStart: 0,
    personen: { start: 2, min: 1, max: 6, toeslag: 'Extra persoon vanaf 12 jaar € 25. Los geboekt is de wellness voor max. 2 personen.' },
    tijden: ['Overdag', "'s Avonds"],
    dichtOp: [1],
    url: WELLNESS
  },

  verloop: {
    titel: 'Zo verloopt je wellnessmoment',
    stappen: [
      { titel: 'Reserveren', tekst: 'Kies in de agenda een dag en tijd, en daarna het dag-, avond- of infraroodarrangement.' },
      { titel: 'Bevestiging', tekst: 'Je ontvangt een bevestigingsmail. Op het afgesproken tijdstip staat alles voor je klaar.' },
      { titel: 'Aankomst', tekst: 'De wellness heeft een eigen ingang. Logeer je in de woning, dan loop je er vanuit huis naartoe.' },
      { titel: 'Genieten', tekst: 'Eerst douchen, dan sauna, jacuzzi en stoomcabine. Tussendoor bijkomen met koffie of thee in de relaxruimte.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor je klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Badjassen, handdoeken en hamamdoeken' },
      { icoon: 'vink', tekst: 'Douchefris, shampoo, conditioner en scrubzout' },
      { icoon: 'koffie', tekst: 'Koffie en thee; drankjes uit de minibar tegen betaling' },
      { icoon: 'bed', tekst: 'In de woning: opgemaakte bedden, bad- en keukenlinnen' }
    ],
    meenemenTitel: 'Neem zelf mee',
    meenemen: [
      { icoon: 'tas', tekst: 'Slippers' },
      { icoon: 'handdoek', tekst: 'Badkleding als je wilt: dat is vrij (de jacuzzi bevat chloor)' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'id', tekst: 'Geen toegang tot de wellness voor kinderen onder de 12 jaar' },
      { icoon: 'sauna', tekst: 'Eerst douchen, en in de sauna altijd op een hamamdoek zitten' },
      { icoon: 'vuur', tekst: 'Geen eigen geurolie, massageolie of badproducten' },
      { icoon: 'dier', tekst: 'De woning is rookvrij en huisdiervrij' }
    ]
  },

  reviews: {
    items: [
      { tekst: 'De wellness bij het huis is fantastisch, heel professioneel.', naam: 'Gast, november 2023', bron: 'Natuurhuisje' },
      { tekst: 'Wat perfect dat er een wellness beneden zit. Hierdoor kon onze dochter lekker slapen en wij lekker ontspannen, maar waren er toch dichtbij.', naam: 'Gast, december 2024', bron: 'Natuurhuisje' },
      { tekst: 'Een fantastisch verblijf op een prachtige plek waar je heel privé kunt verblijven.', naam: 'Marry', bron: 'Micazu' }
    ]
  },

  tijden: {
    titel: 'Openingstijden wellness',
    rijen: [['Maandag', 'gesloten'], ['Dinsdag', '19.00 – 22.00'], ['Woensdag', '09.00 – 22.00'], ['Donderdag', '09.00 – 22.00'], ['Vrijdag', '14.00 – 22.30'], ['Zaterdag', '12.30 – 22.30'], ['Zondag', '11.00 – 22.00']],
    noot: 'Op afspraak. Andere tijden in overleg, als de planning het toelaat.'
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Je vindt ons in het buitengebied van de gemeente Ommen, tussen Ommen en Hardenberg. Heb je vragen of speciale wensen? Neem gerust contact met ons op, we denken graag met je mee.',
    adressen: [{ naam: "'t Beerzerachterhuus", adres: 'Zwarteweg 1, 7736 PR Beerze' }]
  },

  faq: [
    { v: 'Kan ik de wellness boeken zonder te overnachten?', a: 'Ja. De wellness heeft een eigen ingang en is los te boeken voor maximaal 2 personen. In combinatie met de vakantiewoning kan het met maximaal 6 personen.' },
    { v: 'Hoe laat kan ik inchecken en uitchecken?', a: 'Aankomst is tussen 16.00 en 18.00 uur, vertrek voor 10.00 uur. Inchecken vanaf 12.30 uur kost € 30, een late check-out tot 13.00 uur € 30 en tot 17.00 uur € 55, als er die dag geen andere gasten aankomen of vertrekken. In het hoogseizoen kan dat helaas niet.' },
    { v: 'Welke kosten komen er bij de huur van de woning?', a: 'Eindschoonmaak € 95 per verblijf, bedlinnen en handdoeken € 14 per persoon, toeristenbelasting € 1,30 per persoon per nacht en een borg van € 150, die binnen 7 dagen na vertrek wordt teruggestort. Er zijn geen boekingskosten.' },
    { v: 'Hoe werkt reserveren en betalen?', a: 'Kies een begindatum in de huurkalender. Je boeking is definitief na onze bevestiging en een aanbetaling van 25% binnen 5 dagen. Het restant betaal je uiterlijk 6 weken voor aankomst.' },
    { v: 'Kan ik één nacht blijven?', a: 'Ja, met het arrangement Nachtje weg met wellness, in januari t/m april en oktober t/m december (niet in feestdagen en schoolvakanties). In de overige periodes is het minimum twee nachten. Mail voor één of twee nachten naar beerzerachterhuus@hotmail.com met je datum, het aantal personen en je wensen voor ontbijt of late check-out.' },
    { v: 'Is er ontbijt?', a: 'Je kunt een ontbijt voor 2 bijboeken voor € 30 (extra persoon € 15). Het staat klaar in de koelkast, met onder andere afbakbroodjes, beleg, jus d\'orange en eieren, en je maakt het zelf klaar.' },
    { v: 'Mag mijn hond mee?', a: 'Nee, de vakantiewoning is huisdiervrij, omdat onze eigen hond op het erf rondloopt.' },
    { v: 'Kan mijn paard mee op vakantie?', a: 'Ja. Je paard staat in een ruime open stal (3,5 × 3,2 m) bij onze overburen, met onbeperkt hooi en dagelijkse weidegang, en je kunt de verlichte rijbak van 20 × 40 m gebruiken. Een nacht kost € 27,50, een week € 175. Kies bij het reserveren "paardenstal".' },
    { v: 'Is de woning geschikt voor kinderen?', a: 'Ja. Er zijn een speeltoestel met glijbaan, schommel en zandbak, een ingegraven trampoline, speelgoed en spelletjes, en een kinderstoel, kinderbedje en box. Kinderen onder de 12 jaar mogen niet in de wellness.' },
    { v: 'Wat als ik moet annuleren?', a: 'Meer dan 3 maanden voor aankomst is annuleren kosteloos. Tussen 90 en 60 dagen betaal je 25%, tussen 59 en 30 dagen 50% en daarna 100% van de huurprijs. Annuleren bevestig je altijd per mail.' }
  ],

  slotTitel: 'Tijd voor elkaar?'
};

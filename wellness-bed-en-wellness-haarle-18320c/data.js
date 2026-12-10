// Bed & Wellness Haarle: alle inhoud van bed-en-wellness-haarle.nl (10-12-2026), incl. prijslijst, support-pagina's,
// huisregels en reserveringsmodule (Privesauna.nl / Special Moments Group). Prijzen = hun eigen prijslijst (/prices).
// Google-score en aantal: aangeleverd (5,0 / 17). Foto's: hun eigen foto's van de site.
const BOEK = 'https://www.bed-en-wellness-haarle.nl/1084';
window.SITE = {
  naam: 'Bed & Wellness Haarle',
  plaats: 'Haarle',
  titelExtra: 'Privé wellness met jacuzzi en barrelsauna in Salland',
  slogan: 'Kalmte en care van deze prachtige privé wellness in Salland.',
  email: 'info@bed-en-wellness-haarle.nl',
  telefoon: '06 22 00 82 87',
  telefoonIntl: '31622008287',
  waTekst: 'Hallo, ik heb een vraag over de wellness.',
  adres: 'Haarlerveldweg 14, 7448 PR Haarle',
  kvk: '42106638',

  kleuren: {
    kalk: '#f1ede6', berk: '#e7e0d4', papier: '#fbf9f5',
    brand: '#262b33', 'brand-2': '#353c47', accent: '#b0802c',
    inkt: '#1f2227', zacht: '#5d6067',
    serif: "'Fraunces', Georgia, serif"
  },

  boeken: { url: BOEK, tekst: 'Reserveer' },
  google: { score: '5,0', aantal: 17, url: 'https://www.google.com/maps/search/?api=1&query=Bed+%26+Wellness+Haarle' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'De jacuzzi onder de pergola bij schemering, met de barrelsauna achter in de tuin',
    fotoPos: '50% 60%', fotoPosMobiel: '58% 60%',
    plek: 'Haarle, Salland',
    titel: 'Even helemaal weg van alles',
    tekst: 'Een eigen jacuzzi, Finse barrelsauna en afgeschermde tuin in het Sallandse boerenland, met een romantische kamer erbij. Voor een paar uur of een hele nacht, helemaal privé.',
    vanaf: { prijs: 139, eenheid: 'voor 2 personen, 3 uur', noot: 'Overnachten vanaf € 279' },
    knop: 'Reserveer je moment'
  },

  intro: {
    titel: 'Een oase van rust, alleen voor jullie',
    tekst: [
      'Welkom bij onze privé wellness in Salland: een oase van rust, omringd door natuur, discretie en luxe. Hier ontsnap je even volledig aan de wereld en geniet je van stilte, sfeer en ultieme ontspanning.',
      'Perfect voor een romantisch moment samen of een verwenverblijf met volledige privacy. Tijdens jouw reservering zijn er geen andere gasten aanwezig.'
    ],
    feiten: [
      { icoon: 'jacuzzi', tekst: 'Jacuzzi en Finse barrelsauna van Red Cedar' },
      { icoon: 'boom', tekst: 'Totaal afgeschermde privétuin met loungebedden' },
      { icoon: 'vink', tekst: 'Geen lichtvervuiling: ideaal voor de sterrenhemel' },
      { icoon: 'bed', tekst: 'Romantische kamer met kingsize bed en ligbad' }
    ]
  },

  ruimtes: {
    anker: 'wellness', navNaam: 'De wellness',
    titel: 'Buiten de wellnesstuin, binnen een romantische kamer',
    intro: 'Je reserveert het geheel: tuin, kamer en badkamer, met een eigen ingang. De locatie is zo ingericht dat je kunt genieten van binnen en buiten.',
    knop: 'Bekijk vrije tijden',
    items: [
      {
        id: 'tuin', naam: 'De wellnesstuin', plaats: 'Buiten',
        foto: 'img/tuin-1.jpg', fotos: ['img/tuin-2.jpg', 'img/tuin-3.jpg', 'img/tuin-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'In de besloten tuin kun je ongestoord ontspannen, met frisse buitenlucht en uitzicht op de sterren.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Jacuzzi onder de pergola' },
          { icoon: 'sauna', tekst: 'Originele Red Cedar barrelsauna' },
          { icoon: 'handdoek', tekst: 'Buitenregendouche en handdouche (koud)' },
          { icoon: 'boom', tekst: 'Loungeset, ligbedden en eettafel buiten' },
          { icoon: 'vink', tekst: 'Hypwater: extra zacht, zuiverend water' },
          { icoon: 'vuur', tekst: 'Eigen rookplek buiten' }
        ],
        inbegrepen: 'Jacuzzi- en saunahanddoeken, badjassen en slippers inbegrepen'
      },
      {
        id: 'kamer', naam: 'Kamer en badkamer', plaats: 'Binnen',
        foto: 'img/kamer-1.jpg', fotos: ['img/kamer-2.jpg', 'img/kamer-3.jpg', 'img/kamer-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Een romantisch ingerichte kamer met kingsize bed en relaxsofa, en een aparte badkamer.',
        faciliteiten: [
          { icoon: 'bed', tekst: 'Kingsize bed en relaxsofa' },
          { icoon: 'handdoek', tekst: 'Badkamer met ligbad en regendouche' },
          { icoon: 'vink', tekst: 'Smart TV met Chromecast en JBL speaker' },
          { icoon: 'koffie', tekst: 'Gratis koffie en thee' },
          { icoon: 'vink', tekst: 'Airco en gratis wifi' },
          { icoon: 'euro', tekst: 'Minibar met drankjes en snacks' }
        ],
        inbegrepen: '4 badkamerhanddoeken en een föhn liggen klaar'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Een paar uur of de hele nacht',
    intro: 'Kies zelf hoe lang je blijft. Prijzen zijn op basis van twee personen, met gebruik van alle faciliteiten.',
    items: [
      { naam: 'Wellness', duur: '3 tot 8 uur, per half uur', prijs: 139, vanaf: true, eenheid: 'voor 3 uur',
        inbegrepen: ['Jacuzzi, sauna, tuin en kamer privé', 'Badjassen, slippers en handdoeken', 'Gratis koffie en thee'],
        extra: '4 uur € 169, 5 uur € 199, 6 uur € 229, 8 uur € 289. Extra persoon € 50.', knop: 'Kies je tijd' },
      { naam: 'Overnachten', duur: '19.00 tot 11.00 uur', prijs: 279, vanaf: true, eenheid: 'per nacht',
        inbegrepen: ['De hele avond en nacht alle faciliteiten', 'Kingsize bed en badkamer met ligbad', 'Ontbijt op de kamer bij te boeken'],
        extra: 'Extra persoon € 110, maximaal 3 personen.', knop: 'Kies je nacht' },
      { naam: 'Huwelijksarrangement', duur: 'Bij je verblijf', prijs: 130, eenheid: 'extra',
        inbegrepen: ['Wellness romantisch ingericht met bloemen', 'Gekoelde fles bubbels en verse aardbeien', 'In de ochtend een royaal ontbijt met bubbels'],
        extra: 'Los bij te boeken: royaal ontbijt op de kamer € 30 p.p., met bubbels € 40 p.p.', knop: 'Reserveer' }
    ],
    voetnoot: 'Standaardtarieven uit onze prijslijst. Op feestdagen of in speciale periodes kan de prijs afwijken; de exacte prijs zie je bij het reserveren. Ook bij te boeken: een opgemaakt bed bij een dagbezoek (€ 50) en een fles wijn (vanaf € 24,50).'
  },

  tijdsloten: {
    modus: 'slots',
    titel: 'Kies je moment',
    tekst: 'Kies hoe lang je blijft en wanneer je wilt beginnen. In de reserveringsmodule zie je precies wat er op die dag nog vrij is.',
    noot: 'Beginnen kan elk kwartier tussen 9.00 en 19.00 uur, zolang er plek is. Overnachten is van 19.00 tot 11.00 uur.',
    wat: 'de privé wellness reserveren',
    duur: [
      { label: '3 uur', prijs: 139 }, { label: '4 uur', prijs: 169 }, { label: '5 uur', prijs: 199 },
      { label: '6 uur', prijs: 229 }, { label: '8 uur', prijs: 289 }, { label: 'Overnachting', prijs: 279 }
    ],
    duurStart: 0,
    personen: { start: 2, min: 1, max: 3, toeslag: 'Derde persoon: € 50 per dagdeel, € 110 bij overnachting' },
    tijden: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
    url: BOEK
  },

  cadeaubon: {
    titel: 'Geef een privé wellness cadeau',
    tekst: 'Gun je geliefde, vrienden, familie of je favoriete collega een onvergetelijk verblijf. Je personaliseert de giftcard met een eigen boodschap.',
    bedragen: [50, 100, 139, 279], start: 2,
    info: 'Kies zelf een bedrag tussen € 5 en € 400. Een jaar geldig, in delen te besteden, en direct per mail als pdf.',
    url: 'https://www.bed-en-wellness-haarle.nl/giftcards/order',
    knop: 'Bestel een giftcard'
  },

  verloop: {
    titel: 'Zo verloopt je bezoek',
    stappen: [
      { titel: 'Online reserveren', tekst: 'Kies je datum, duur en starttijd. Je krijgt je reserveringsnummer per mail en sms.' },
      { titel: 'Warm welkom', tekst: 'Je parkeert gratis voor de deur. De gastvrouw of gastheer geeft je een korte uitleg van de faciliteiten.' },
      { titel: 'Helemaal privé', tekst: 'Daarna is alles van jullie: jacuzzi, sauna, tuin en kamer, zonder andere gasten.' },
      { titel: 'Op tijd weer weg', tekst: 'Na elk verblijf maken we de wellness weer piekfijn in orde. Na een overnachting check je uit om 11.00 uur.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor je klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Badjassen, slippers en jacuzzi- en saunahanddoeken' },
      { icoon: 'handdoek', tekst: '4 fluffy badkamerhanddoeken en een föhn' },
      { icoon: 'koffie', tekst: 'Gratis koffie en thee' },
      { icoon: 'euro', tekst: 'Minibar met gekoelde drankjes en snacks, af te rekenen bij vertrek' }
    ],
    meenemenTitel: 'Zelf meenemen mag',
    meenemen: [
      { icoon: 'tas', tekst: 'Eigen eten en drinken, of laat iets bezorgen' },
      { icoon: 'vink', tekst: 'Je eigen muziek of Netflix via Chromecast of de JBL speaker (geen eigen box)' },
      { icoon: 'handdoek', tekst: 'Badkleding als je dat fijn vindt: het mag, het hoeft niet' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'id', tekst: 'Vanaf 18 jaar: kinderen zijn niet toegestaan' },
      { icoon: 'handdoek', tekst: 'Badslippers zijn verplicht, vanwege de hygiëne' },
      { icoon: 'sauna', tekst: 'Geen eigen geuren, oliën of maskers in sauna of jacuzzi' },
      { icoon: 'vuur', tekst: 'Niet roken binnen (boete € 150) en geen kaarsen of open vuur' },
      { icoon: 'dier', tekst: 'Huisdieren zijn niet toegestaan' }
    ],
    bevestiging: 'Met je reservering ga je akkoord met de huisregels. Is er iets niet in orde, meld het dan meteen aan de gastvrouw of gastheer.'
  },

  reviews: {
    items: [
      { tekst: 'Wij huren regelmatig een wellness huisje maar zo goed als deze hebben we nog niet eerder gehad! Super fijn ontvangen en goede uitleg gekregen.', naam: 'Tilly', bron: 'Gastenreview' },
      { tekst: 'Sfeervolle wellness tuin met jacuzzi en sauna. Volop privacy en mogelijkheden om te ontspannen. Uitstekend ontbijt op basis van natuurlijke lokale producten.', naam: 'Harald', bron: 'Gastenreview' },
      { tekst: 'Even weg van thuis en fijn met z\'n tweeën ontspannen. Complimenten voor de netheid en voorbereiding van gastheer en gastvrouw!', naam: 'Marlous', bron: 'Gastenreview' }
    ]
  },

  tijden: {
    titel: 'Bereikbaar',
    rijen: [['WhatsApp', 'dagelijks 09.00 - 22.00'], ['Bellen ma t/m do', '09.00 - 18.30'], ['Bellen vr t/m zo', '09.00 - 21.00']],
    noot: 'Per mail antwoorden we gemiddeld binnen een uur, vaak sneller. Bezoek alleen op afspraak.'
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Reserveren gaat online. Kom je er niet uit, of heb je een vraag? Stuur ons gerust een bericht.',
    adressenTitel: 'Adres',
    adressen: [{ naam: 'Bed & Wellness Haarle', adres: 'Haarlerveldweg 14, 7448 PR Haarle' }],
    parkeren: 'Gratis privé parkeren voor de deur, met eigen ingang. 15 minuten vanaf de A1 bij Lochem; geen ov op loopafstand.'
  },

  faq: [
    { v: 'Is de wellness helemaal privé?', a: 'Ja. Je verblijft alleen met het gezelschap waarvoor je hebt gereserveerd. Bij aankomst krijg je een korte uitleg van de gastvrouw of gastheer, daarna is alles privé. In de wellness hangen geen camera\'s.' },
    { v: 'Is badkleding verplicht?', a: 'Nee. Hoe gekleed je gebruikmaakt van de faciliteiten bepaal je zelf. Badkleding mag, maar er wordt niet naar gevraagd.' },
    { v: 'Met hoeveel personen kan ik komen?', a: 'De prijzen zijn voor twee personen. Een derde persoon kan erbij voor € 50 per dagdeel of € 110 bij een overnachting. Kinderen zijn niet toegestaan.' },
    { v: 'Kan ik ontbijten?', a: 'Bij een overnachting kun je een royaal ontbijt bijboeken (€ 30 p.p., met bubbels € 40 p.p.). Het wordt op een afgesproken tijd tussen 9.00 en 10.00 uur op je kamer gebracht.' },
    { v: 'Kan ik een tijd boeken die niet op de site staat?', a: 'Nee. De reserveringsmodule laat precies zien wat er nog vrij is. Wil je na je reservering langer blijven, neem dan even contact op met je reserveringsnummer erbij.' },
    { v: 'Kan ik annuleren of verzetten?', a: 'Tot 14 dagen voor check-in kost annuleren 25% van het totaalbedrag, daarna 50%, en binnen 2 dagen 100%. Verzetten kost € 15 en kan tot 48 uur voor check-in, via de link in je bevestiging.' },
    { v: 'Kan ik een optie nemen?', a: 'Nee, we werken niet met opties. Reserveer je toch en wil je later verzetten, dan kan dat tot 48 uur voor check-in voor € 15.' },
    { v: 'Kan ik in de sauna of jacuzzi als ik zwanger ben?', a: 'Daar kunnen wij geen medisch advies over geven. Vraag het je verloskundige of huisarts.' }
  ],

  slotTitel: 'Zin in kalmte en care?'
};

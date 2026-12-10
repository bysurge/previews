// Secret Wellness: alle inhoud van secretwellness.nl (10-12-2026). Prijzen = "vanaf"-prijzen uit hun eigen
// boekingskalender (huurkalender.nl), december 2026 t/m februari 2027. Google-score en aantal: aangeleverd (4,7 / 148).
const HK = slug => `https://www.huurkalender.nl/vacancy/secret-wellness--${slug}.html`;
const INCL = 'Handdoeken, badjassen en onbeperkt gebruik van de wellness inbegrepen';
window.SITE = {
  naam: 'Secret Wellness',
  plaats: 'Holten',
  titelExtra: 'Vakantiehuizen met jacuzzi en sauna in Holten en Lonneker',
  slogan: "Vakantie op z'n mooist!",
  email: 'info@secretwellness.nl',
  telefoon: '06 38 01 33 55',
  telefoonIntl: '31638013355',
  waTekst: 'Hallo, ik heb een vraag over een verblijf.',
  boeken: { tekst: 'Reserveer' },
  google: { score: '4,7', aantal: 148, url: 'https://www.google.com/maps/search/?api=1&query=Secret+Wellness+Holten' },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'Overdekte jacuzzi in de tuin van Boszicht, tussen de bomen',
    fotoPos: '50% 55%', fotoPosMobiel: '62% 60%',
    plek: 'Holten en Lonneker',
    titel: 'Ontsnap aan de drukte. Even weg, helemaal samen.',
    tekst: 'Zes vrijstaande vakantiehuizen met een eigen jacuzzi en sauna, in de bossen bij Holten en het buitengebied van Lonneker. Alles alleen voor u.',
    vanaf: { prijs: 199, eenheid: 'per nacht', noot: 'Voor het hele huis, wellness inbegrepen. Geen bijkomende kosten.' },
    knop: 'Kies uw huis'
  },

  intro: {
    titel: 'Geen vakantiepark, maar een eigen huis in het bos',
    tekst: [
      'Bij Secret Wellness boekt u een ruim en luxe vakantiehuis op een groot privéperceel. Rust, ruimte en privacy staan voorop: de jacuzzi en sauna gebruikt u alleen met uw eigen gezelschap, uw hele verblijf lang.',
      'Kom voor een week vakantie of voor één ontspannen nachtje weg. Elk huis is volledig ingericht, met een eigen keuken, en u hebt persoonlijk contact met ons.'
    ],
    feiten: [
      { icoon: 'jacuzzi', tekst: 'Jacuzzi en sauna alleen voor uw eigen gezelschap' },
      { icoon: 'boom', tekst: 'Elk huis op een eigen perceel van meer dan 1.000 m²' },
      { icoon: 'kalender', tekst: 'Ook één nacht reserveren kan' },
      { icoon: 'handdoek', tekst: 'Handdoeken en badjassen liggen klaar' }
    ]
  },

  ruimtes: {
    anker: 'huizen', navNaam: 'Huizen',
    titel: 'Zes huizen, elk met eigen wellness',
    intro: 'Vijf huizen liggen in de bossen rond de Holterberg en de Sallandse Heuvelrug, één in het groene buitengebied van Lonneker. De jacuzzi wordt voor elke reservering grondig schoongemaakt.',
    eenheid: 'per nacht', knop: 'Bekijk vrije data',
    items: [
      {
        id: 'boszicht', naam: 'Boszicht', plaats: 'Holten',
        foto: 'img/boszicht-1.jpg', fotos: ['img/boszicht-2.jpg', 'img/boszicht-3.jpg', 'img/boszicht-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Aan een oprijlaan midden in het bos, met een houtgestookte Finse sauna in de omheinde tuin.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Overdekte jacuzzi voor 5' },
          { icoon: 'sauna', tekst: 'Finse sauna op hout, buiten' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna met kleurentherapie' },
          { icoon: 'bed', tekst: '2 slaapkamers met boxspring' },
          { icoon: 'haard', tekst: 'Sfeerhaard in de woonkamer' },
          { icoon: 'auto', tekst: 'Eigen parkeerplaats' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('boszicht-10018')
      },
      {
        id: 'droombos', naam: 'Droombos', plaats: 'Holten',
        foto: 'img/droombos-1.jpg', fotos: ['img/droombos-2.jpg', 'img/droombos-3.jpg', 'img/droombos-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Helemaal omgeven door bos, met een zonnige, omheinde tuin en beide sauna\'s binnen.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Overdekte jacuzzi voor 6' },
          { icoon: 'sauna', tekst: 'Finse sauna, binnen' },
          { icoon: 'infrarood', tekst: 'Red Cedar infraroodsauna' },
          { icoon: 'bed', tekst: '2 slaapkamers met boxspring' },
          { icoon: 'haard', tekst: 'Gaskachel in de woonkamer' },
          { icoon: 'auto', tekst: 'Parkeren achter het landhek' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('droombos-10020')
      },
      {
        id: 'puur-natuur', naam: 'Puur Natuur', plaats: 'Holten',
        foto: 'img/puur-natuur-1.jpg', fotos: ['img/puur-natuur-2.jpg', 'img/puur-natuur-3.jpg', 'img/puur-natuur-4.jpg'], fotoPos: '50% 60%',
        sfeer: 'Een groot, zonnig perceel vol bloemen en planten, met een overdekte lounge bij de jacuzzi.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Jacuzzi voor 6 onder de veranda' },
          { icoon: 'infrarood', tekst: 'Ruime Red Cedar infraroodsauna' },
          { icoon: 'handdoek', tekst: 'Badkamer met massagedouche' },
          { icoon: 'bed', tekst: 'Slaapkamers met boxspring' },
          { icoon: 'haard', tekst: 'Sfeerhaard in de woonkamer' },
          { icoon: 'boom', tekst: 'Twee terrassen in een natuurlijke tuin' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('puur-natuur-10021')
      },
      {
        id: 'oase', naam: 'Oase', plaats: 'Holten',
        foto: 'img/oase-1.jpg', fotos: ['img/oase-2.jpg', 'img/oase-3.jpg', 'img/oase-4.jpg'], fotoPos: '50% 50%',
        sfeer: 'Een weelderige tuin en een ruime Finse sauna van rood cederhout, met plek voor vier.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Overdekte jacuzzi voor 6' },
          { icoon: 'sauna', tekst: 'Finse sauna voor 4, cederhout' },
          { icoon: 'bed', tekst: '2 slaapkamers, bedden 160 × 200' },
          { icoon: 'haard', tekst: 'Sfeerhaard in de woonkamer' },
          { icoon: 'auto', tekst: 'Parkeren op eigen terrein' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('oase-10388')
      },
      {
        id: 'heidezicht', naam: 'Heidezicht', plaats: 'Holten',
        foto: 'img/heidezicht-1.jpg', fotos: ['img/heidezicht-2.jpg', 'img/heidezicht-3.jpg', 'img/heidezicht-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Via de schuifpui stapt u zo het terras op, met uitzicht over de bostuin.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Massagejacuzzi voor 5' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna met kleurentherapie' },
          { icoon: 'bed', tekst: '2 slaapkamers, bedden 160 × 200' },
          { icoon: 'auto', tekst: 'Parkeerplaats voor 2 auto\'s' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('heidezicht-19303')
      },
      {
        id: 'lonneker', naam: 'Lonneker', plaats: 'Lonneker, Twente',
        foto: 'img/lonneker-1.jpg', fotos: ['img/lonneker-2.jpg', 'img/lonneker-3.jpg', 'img/lonneker-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Vrij gelegen met weids uitzicht over de velden, waar reeën, hazen en fazanten lopen.',
        faciliteiten: [
          { icoon: 'jacuzzi', tekst: 'Hotspring jacuzzi voor 6' },
          { icoon: 'sauna', tekst: 'Finse barrelsauna op hout' },
          { icoon: 'bed', tekst: '1 slaapkamer en een slaapbank voor 2' },
          { icoon: 'boom', tekst: 'Golfbaan Rijk van Sybrook in de buurt' }
        ],
        inbegrepen: INCL, vanaf: 199, boekUrl: HK('lonneker-13130')
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Een nacht, een weekend of een midweek',
    intro: 'U huurt altijd het hele huis. De prijs in de boekingskalender is de totaalprijs, met onbeperkt gebruik van jacuzzi en sauna.',
    items: [
      { naam: 'Eén nacht', duur: 'Zondag tot en met donderdag', prijs: 199, vanaf: true, eenheid: 'per nacht',
        inbegrepen: ['Het hele huis voor uw gezelschap', 'Jacuzzi en sauna onbeperkt', 'Handdoeken en badjassen'],
        extra: 'Een vrijdagnacht vanaf € 249, een zaterdagnacht vanaf € 389.', knop: 'Kies uw huis' },
      { naam: 'Weekend', duur: 'Vrijdag tot zondag, 2 nachten', prijs: 638, vanaf: true, eenheid: 'totaal',
        inbegrepen: ['Het hele huis voor uw gezelschap', 'Jacuzzi en sauna onbeperkt', 'Handdoeken en badjassen'],
        extra: 'Een lang weekend van 3 nachten vanaf € 837.', knop: 'Kies uw huis' },
      { naam: 'Midweek', duur: 'Maandag tot vrijdag, 4 nachten', prijs: 796, vanaf: true, eenheid: 'totaal',
        inbegrepen: ['Het hele huis voor uw gezelschap', 'Jacuzzi en sauna onbeperkt', 'Handdoeken en badjassen'],
        extra: 'Een hele week vanaf € 1.633.', knop: 'Kies uw huis' }
    ],
    voetnoot: 'Prijzen zoals in de boekingskalender. Rond feestdagen en in drukke periodes kan de prijs hoger liggen.'
  },

  tijdsloten: {
    modus: 'kalender',
    titel: 'Bekijk wanneer uw huis vrij is',
    tekst: 'Elk huis heeft een eigen boekingskalender. Kies uw data, reken direct af en u krijgt automatisch een bevestiging.',
    knop: 'Vrije data',
    inUit: [['Inchecken', 'vanaf 15.00 uur'], ['Uitchecken', 'tot 11.00 uur']]
  },

  verloop: {
    titel: 'Zo boekt u',
    stappen: [
      { titel: 'Kies huis en datum', tekst: 'In de boekingskalender ziet u meteen welke dagen vrij zijn en wat uw verblijf kost.' },
      { titel: 'Direct afrekenen', tekst: 'Na het reserveren gaat u meteen door naar de betaalpagina.' },
      { titel: 'Bevestiging', tekst: 'Zodra de betaling binnen is, krijgt u automatisch een bevestiging.' },
      { titel: 'Welkom vanaf 15.00 uur', tekst: 'De jacuzzi is voor uw komst grondig schoongemaakt. Uitchecken doet u uiterlijk om 11.00 uur.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Ligt voor u klaar',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Handdoeken en badjassen' },
      { icoon: 'koffie', tekst: 'Filterkoffie, waterkoker, koffie, thee, melk en suiker' },
      { icoon: 'keuken', tekst: 'Een complete keuken om zelf te koken' },
      { icoon: 'hout', tekst: 'Hout voor de houtgestookte sauna\'s' }
    ],
    meenemenTitel: 'Neem zelf mee',
    meenemen: [
      { icoon: 'tas', tekst: 'Eten en drinken: er wordt geen ontbijt of diner geserveerd' },
      { icoon: 'baby', tekst: 'Een babybedje of kinderstoel, als u die nodig hebt' },
      { icoon: 'vuur', tekst: 'Eventueel een eigen barbecue (niet in de zomer in Holten)' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'dier', tekst: 'Alle huizen zijn huisdiervrij, zonder uitzondering' },
      { icoon: 'stil', tekst: 'Geen feesten, en buiten geen muziek' },
      { icoon: 'vuur', tekst: 'In de zomer geen vuur of kolen in Holten: bosbrandgevaar' },
      { icoon: 'euro', tekst: 'Annuleren geeft geen restitutie; omboeken kan in overleg tot 4 weken vooraf' }
    ]
  },

  reviews: {
    items: [{ tekst: 'Wat hebben wij genoten van de locatie in Lonneker. Alle ruimte voor ons om te relaxen, en de kinderen om buiten te spelen.', naam: 'Loes, Kilian, Madé & Timon', bron: 'Te gast in Lonneker' }]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Heeft u een vraag of zoekt u een tip voor een restaurant in de buurt? Stuur ons een bericht via WhatsApp of mail. We antwoorden zo snel mogelijk.',
    adressenTitel: 'Adressen',
    adressen: [
      { naam: 'Boszicht', adres: 'Vianenweg 241, Holten' },
      { naam: 'Droombos', adres: 'Heideweg 62, Holten' },
      { naam: 'Puur Natuur', adres: 'Vianenweg 207, Holten' },
      { naam: 'Oase', adres: 'Pannenweg 9, Holten' },
      { naam: 'Heidezicht', adres: 'Heideweg 39, Holten' },
      { naam: 'Lonneker', adres: 'Assinkskloosterweg 1, Lonneker' }
    ]
  },

  faq: [
    { v: 'Zijn alle wellnessfaciliteiten privé?', a: 'Ja. De jacuzzi en sauna\'s worden tijdens uw verblijf alleen door uw eigen gezelschap gebruikt.' },
    { v: 'Liggen de huizen op een park?', a: 'Nee. Alle huizen liggen helemaal vrij, op een eigen perceel van meer dan 1.000 m².' },
    { v: 'Zijn huisdieren toegestaan?', a: 'Nee, alle huizen zijn huisdiervrij. Neemt u toch een huisdier mee, dan wordt het verblijf direct beëindigd en worden extra kosten in rekening gebracht.' },
    { v: 'Zijn kinderen welkom?', a: 'Ja, natuurlijk. De huizen zijn vooral ingericht op volwassenen, dus een babybedje of kinderstoel staat niet standaard klaar. Die kunt u zelf meenemen.' },
    { v: 'Is ontbijt of diner inbegrepen?', a: 'Nee, u reserveert alleen het verblijf. Elk huis heeft een volledig ingerichte keuken, en we geven u graag tips voor ontbijt of diner in de buurt.' },
    { v: 'Is er een barbecue?', a: 'Nee, maar u mag er zelf een meenemen als u voorzichtig bent met hete kolen en as. In de zomer is barbecueën met vuur of kolen in Holten niet toegestaan, omdat de huizen in bosbrandgevaargebied liggen.' },
    { v: 'Kan ik mijn verblijf annuleren?', a: 'Bij annuleren krijgt u het bedrag niet terug. Omboeken kan in overleg tot 4 weken voor aankomst; vraag gerust naar de voorwaarden.' },
    { v: 'Mag ik buiten muziek afspelen?', a: 'Nee. De omgeving is heel rustig, daarom is buiten muziek draaien nooit toegestaan.' }
  ],

  slotTitel: 'Even weg, helemaal samen?'
};

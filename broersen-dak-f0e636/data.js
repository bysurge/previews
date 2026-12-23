// Broersen Dakwerken (Beverwijk). Bron: broersendakwerken.nl + Google (23-12, 5,0 / 15). Stockfoto's van hun site niet gebruikt.
// Adres weggelaten: site zegt Staalstraat 97 Velsen-Noord, Google Louis Davidslaan 2 Beverwijk.
window.SITE = {
  naam: "Broersen Dakwerken", kortNaam: "Broersen Dakwerken", plaats: "Beverwijk", vak: "Dakdekker",
  titelExtra: "Dakdekker in Beverwijk en omstreken",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoHoogte: 50,
  kleuren: { brand: "#26282c", accent: "#e0201b", ink: "#17181b", bg: "#f5f4f2", paper: "#fdfcfb", sand: "#eae7e3", line: "#dcd8d2", muted: "#67635e" },
  telefoon: "06 48 12 73 39", telefoonIntl: "31648127339", telBel: "+31648127339",
  email: "info@broersendakwerken.nl", kvk: "68378904",
  google: { score: "5,0", aantal: "15" },
  navCta: "Offerte aanvragen", ctaTekst: "Gratis offerte", waTekst: "Stuur een WhatsApp", waContact: "Stuur een foto van uw dak",
  voetTekst: "Broersen Dakwerken is uw dakdekker in Beverwijk en omstreken. Voor renovatie, onderhoud en nieuwbouw.",

  hero: {
    regels: ["Strak dak,", "zorgeloos wonen."],
    tekst: "Broersen Dakwerken vernieuwt, repareert en onderhoudt platte en hellende daken in Beverwijk en omstreken.",
    foto: "img/hero.jpg", fotoPos: "50% 78%", fotoPosMobiel: "50% 74%",
    fotoAlt: "Woning met nieuwe rode dakpannen", donker: true,
    punten: ["Platte en hellende daken", "Prijs vooraf afgesproken", "Van A tot Z geregeld"]
  },
  marquee: ["Platte daken", "Pannendaken", "Bitumen", "EPDM", "Dakgoten", "Leiwerk", "Gevelwerk", "Dakisolatie", "Zonnepanelen"],
  spoed: { titel: "Lekkage?", tekst: "Bel of stuur een foto. Vocht in huis wordt snel schimmel, dus wacht niet te lang." },
  intro: {
    kicker: "Dakdekkers uit Beverwijk",
    tekst: "Wij vinden dakdekker zijn gewoon een mooi vak. We staan met een lach op het dak, en een opdracht is pas klaar als u tevreden bent."
  },
  diensten: {
    titel: "Wat we doen", tekst: "Van een snelle reparatie tot een compleet nieuw dak.", knop: "Offerte aanvragen",
    items: [
      { naam: "Hellende daken", foto: "img/nok.jpg", pos: "50% 45%", tekst: "Nieuwe pannen, een nieuwe nok of een reparatie. Uw pannendak weer dicht en mooi in het zicht.",
        punten: ["Pannendaken", "Repareren en vervangen", "Dakramen"] },
      { naam: "Platte daken", foto: "img/wit.jpg", pos: "50% 60%", tekst: "Bitumen of EPDM voor uw woning, garage of bedrijfspand. Strak gelegd en waterdicht afgewerkt.",
        punten: ["Bitumen", "EPDM", "Dakterras en garage"] },
      { naam: "Lekkage en reparatie", foto: "img/luik.jpg", pos: "50% 50%", tekst: "Een lek dak willen we snel dicht hebben. We zoeken de oorzaak op en vertellen vooraf wat het kost.",
        punten: ["Dakinspectie", "Oorzaak opsporen", "Prijs vooraf"], knop: "Lekkage melden" },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "35% 50%", tekst: "Wordt uw dak toch vernieuwd, dan is dat het moment om te isoleren. Warmer in de winter, koeler in de zomer.",
        punten: ["Platte daken", "Mee te nemen bij renovatie", "Meer comfort"] },
      { naam: "Dakgoten", foto: "img/goot.jpg", pos: "50% 60%", tekst: "Een nieuwe goot of een reparatie, zodat het regenwater gaat waar het hoort.",
        punten: ["Vervangen", "Repareren", "Netjes aangesloten"] },
      { naam: "Zonnepanelen", foto: "img/panelen.jpg", pos: "60% 45%", tekst: "Zelf stroom opwekken op uw eigen dak. We geven advies, plaatsen de panelen en blijven bereikbaar voor onderhoud.",
        punten: ["Advies", "Plaatsing", "Onderhoud en service"] }
    ],
    meer: [
      { naam: "Leiwerk", tekst: "Ook voor daken met leien kunt u bij ons terecht." },
      { naam: "Gevelwerk", tekst: "Gevels nemen we graag mee, los of samen met uw dak." }
    ]
  },
  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Ons werk in beeld", tekst: "Woonhuizen, bedrijfsdaken en af en toe iets heel anders.",
    items: [
      { foto: "img/lift.jpg", label: "Nieuwe pannen op een woonhuis", sub: "Met de pannenlift" },
      { foto: "img/silo.jpg", label: "Rond dak op hoogte", sub: "Industrie" },
      { foto: "img/oranje.jpg", label: "Pannendaken met kilgoot", sub: "Nieuwe dakpannen" },
      { foto: "img/wit2.jpg", label: "Groot plat dak", sub: "Lichte dakbedekking" },
      { foto: "img/amsterdam.jpg", label: "Lang dak vol doorvoeren", sub: "Tijdens het werk" },
      { foto: "img/kil.jpg", label: "Goot langs het pannendak", sub: "Zinkkleurige afwerking" },
      { foto: "img/schuur.jpg", label: "Zonnepanelen", sub: "Van bovenaf gezien" },
      { foto: "img/plat.jpg", label: "Plat dak tussen de pannen", sub: "Bitumen" },
      { foto: "img/aanbouw.jpg", label: "Dak van een aanbouw", sub: "Bitumen" },
      { foto: "img/opbouw.jpg", label: "Dak in opbouw", sub: "Klaar voor de isolatie" }
    ]
  },
  werkwijze: {
    titel: "Van eerste appje tot droog dak", tekst: "U weet vooraf waar u aan toe bent.",
    foto: "img/lift.jpg", fotoAlt: "Woonhuis waarvan het pannendak wordt vernieuwd", fotoPos: "60% 45%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Kijken en adviseren", tekst: "We bekijken uw dak en vertellen eerlijk wat er nodig is." },
      { naam: "Prijs afspreken", tekst: "U krijgt een gratis offerte. De prijs staat vast voordat we beginnen." },
      { naam: "Aan de slag", tekst: "We regelen alles van A tot Z. Klaar zijn we pas als u tevreden bent." }
    ]
  },
  reviews: { titel: "Wat klanten zeggen", items: [
    { tekst: "Vriendelijke ervaren jongens en snelle service! … Ons dak is weer mooi strak en keurig waterdicht!", naam: "Jose K." },
    { tekst: "Binnen 30 minuten stond hij al bij ons voor de deur, echt top. … De lekkage is vakkundig verholpen. Een echte vakman die snel schakelt en weet waar hij het over heeft.", naam: "Pascal V." },
    { tekst: "We kregen eerlijk advies en ze denken echt met je mee. Wij raden ze zeker aan.", naam: "Carla S." }
  ] },
  over: {
    kicker: "Over ons", titel: "Met een lach op het dak", rol: "Broersen Dakwerken, Beverwijk",
    tekst: [
      "Broersen Dakwerken is een dakdekkersbedrijf uit Beverwijk. We doen vooral renovatie en onderhoud, en daarnaast werken we ook in de nieuwbouw.",
      "Voor we een opdracht aannemen, spreken we de prijs met u af. Zo valt het achteraf niet duurder uit dan u had verwacht."
    ],
    foto: "img/oranje.jpg", fotoPos: "50% 40%", fotoAlt: "Twee nieuwe pannendaken met een goot ertussen", knop: "Neem contact op"
  },
  werkgebied: { titel: "Beverwijk en omstreken", tekst: "We werken in Beverwijk en de plaatsen eromheen.", plaatsen: ["Beverwijk", "Heemskerk", "Alkmaar"] },
  faq: [
    { v: "Is een offerte gratis?", a: "Ja. We bekijken uw dak en u krijgt een gratis offerte, zonder verplichtingen." },
    { v: "Kan de prijs achteraf hoger uitvallen?", a: "We spreken de prijs met u af voordat we de opdracht aannemen. Zo komt u niet voor verrassingen te staan." },
    { v: "Welke dakbedekking gebruiken jullie op platte daken?", a: "Vooral bitumen en EPDM. We leggen u graag uit wat bij uw dak past." },
    { v: "Plaatsen jullie ook zonnepanelen?", a: "Ja. Van advies tot plaatsing, en ook voor onderhoud en service." }
  ],
  band: { foto: "img/panelen.jpg", fotoPos: "50% 40%", titel: "Uw dak weer in orde?", tekst: "Bel of app gerust. We denken graag met u mee." },
  contact: {
    titel: "Gratis offerte", tekst: "Vertel kort wat er aan uw dak speelt, of stuur een WhatsApp met een foto.",
    onderwerpen: ["Hellende daken", "Platte daken", "Lekkage en reparatie", "Dakisolatie", "Dakgoten", "Zonnepanelen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de schoorsteen", belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

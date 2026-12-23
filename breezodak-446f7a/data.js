// Breezodak B.V. (Maurik). Bron: breezodak.nl (23-12) + Google (5,0 / 19).
// Hun site noemt 35 en 40 jaar ervaring door elkaar, dus geen getal genoemd.
window.SITE = {
  naam: "Breezodak B.V.",
  kortNaam: "Breezodak",
  plaats: "Maurik",
  vak: "Dakdekker",
  titelExtra: "Specialist in PVC-daken uit Maurik",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 48,
  kleuren: { brand: "#26335c", accent: "#9db4f0", ink: "#151b2e", bg: "#f4f5f8", paper: "#fcfcfe", sand: "#e6e9f0", line: "#d5d9e3", muted: "#5f6678" },
  telefoon: "06 53 50 44 66",
  telefoonIntl: "31653504466",
  email: "zoelen@breezodak.nl",
  adres: ["Doejenburg 201", "4021 HR Maurik"],
  google: { score: "5,0", aantal: "19" },
  navCta: "Afspraak maken",
  ctaTekst: "Afspraak maken",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Kunststof dakbedekking voor bedrijven en particulieren. Leggen, renoveren, repareren en inspecteren.",

  hero: {
    regels: ["Een dak dat", "dicht blijft."],
    tekst: "Breezodak uit Maurik is gespecialiseerd in PVC-dakbedekking. Van garagedak tot distributiecentrum, nieuw of renovatie.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "60% 50%",
    fotoAlt: "Nieuw PVC-dak van Breezodak tussen de velden",
    punten: ["VCA-gecertificeerd", "Zonder open vuur gelegd", "Particulier en zakelijk"]
  },

  marquee: ["PVC-dakbedekking", "Nieuwe daken", "Dakrenovatie", "Grinddaken", "Dakinspectie", "Dakreparatie", "Cool roofing"],

  intro: {
    kicker: "Specialist in kunststof daken",
    tekst: "Een PVC-dak is licht, sterk en waterdicht, en gaat gemiddeld 25 tot 30 jaar mee. Wij kijken naar de grootte, de vorm en de omgeving van uw dak en zoeken daar de juiste oplossing bij.",
    stats: [
      { getal: "25-30", label: "Jaar gaat een PVC-dak gemiddeld mee" },
      { getal: "10 jaar", label: "Standaard fabrieksgarantie op de dakfolie" },
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "1", label: "Vast aanspreekpunt voor al uw vragen" }
    ]
  },

  diensten: {
    titel: "Van nieuw dak tot kleine reparatie",
    tekst: "Voor bedrijfshallen en distributiecentra, maar net zo goed voor uw garage of uitbouw.",
    knop: "Afspraak maken",
    items: [
      { naam: "Kunststof dakbedekking", foto: "img/pvc.jpg", tekst: "PVC-folie voor platte en licht hellende daken. De banen worden met hete lucht aan elkaar gelast.", punten: ["Onderhoudsvriendelijk", "Recyclebaar", "In veel kleuren"] },
      { naam: "Nieuwe daken", foto: "img/nieuw.jpg", tekst: "Een compleet nieuw dak op maat. Kiest u wit, dan kaatst het zonlicht terug en blijft het binnen koeler.", punten: ["Industrie en nieuwbouw", "Cool roofing", "Ook voor groene daken"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", tekst: "Is uw dakbedekking op? We vernieuwen bestaande daken en beperken de overlast tot een minimum.", punten: ["Woningen en bedrijven", "Zonder grote apparatuur"] },
      { naam: "Grinddaken", foto: "img/grind.jpg", tekst: "Grind houdt de dakbedekking op zijn plek en beschermt tegen zon, storm en hagel.", punten: ["Goede afwatering", "Dempt geluid"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", tekst: "We controleren folie, lasnaden, dakranden en aansluitingen. U krijgt een schriftelijk rapport.", punten: ["Voorkomt lekkage", "Met offerte als er iets moet gebeuren"] },
      { naam: "Dakreparatie", foto: "img/lassen.jpg", tekst: "Scheur of lekkage in uw PVC-dak? Met hete lucht herstellen we de schade precies en veilig.", punten: ["Uitleg in gewone taal", "Vaak direct een kostenindicatie"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Hier liggen onze daken",
    tekst: "Een paar van de projecten waar we aan hebben gewerkt.",
    items: [
      { foto: "img/p-vantuijl.jpg", label: "Van Tuijl, Dodewaard", sub: "Bedrijfshal", pos: "60% 50%" },
      { foto: "img/p-eyescan.jpg", label: "Eyescan, Utrecht", sub: "Nieuwbouw", pos: "62% 50%" },
      { foto: "img/p-babypark.jpg", label: "Babypark, Kesteren", sub: "Groot bedrijfspand", pos: "45% 50%" },
      { foto: "img/p-rotterdam.jpg", label: "Rotterdam", sub: "Groot plat dak", pos: "72% 50%" },
      { foto: "img/p-roeven.jpg", label: "Dak met roeven", sub: "PVC met de uitstraling van zink" },
      { foto: "img/p-woning.jpg", label: "Particulier", sub: "Dak bij een woonhuis", pos: "55% 50%" }
    ]
  },

  garantie: {
    titel: "Een dak waar u jaren geen omkijken naar heeft",
    tekst: "De kunststof dakfolie heeft standaard 10 jaar fabrieksgarantie. Voor een langere periode kan dat worden aangevuld met een verzekerde garantie.",
    lijst: { titel: "Waarom PVC?", punten: ["Gemiddeld 25 tot 30 jaar mee", "UV-bestendig en waterdicht", "Licht en toch sterk", "Recyclebaar materiaal", "Geen open vuur op uw dak"] }
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eén aanspreekpunt, van eerste vraag tot oplevering.",
    foto: "img/werk.jpg", fotoPos: "70% 50%", fotoAlt: "Lasapparatuur van Breezodak op een PVC-dak",
    stappen: [
      { naam: "Kennismaken", tekst: "Bel, app of mail ons. We bespreken wat er speelt en wat u wilt." },
      { naam: "Dak bekijken", tekst: "We beoordelen de grootte, de vorm en het materiaal van uw dak." },
      { naam: "Advies en offerte", tekst: "U krijgt een oplossing die past bij uw pand, met een vrijblijvende offerte." },
      { naam: "Uitvoeren", tekst: "Onze VCA-gecertificeerde vakmensen leggen het dak en houden rekening met uw werk of thuis." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Nav een behoorlijke lekkage aan het dak van onze woning, snel contact kunnen leggen met Breezodak BV. Daarbij netjes en professioneel te woord gestaan en van goed advies voorzien. Na dakinspectie is het dak direct gerepareerd.", naam: "Frank P." },
      { tekst: "Top service, uitstekend werk geleverd van de mannen van Breezodak. Komen afspraken na & reageren snel. Zeker een aanrader!", naam: "J van der V." },
      { tekst: "Komt zijn afspraken na en zorgt dat je dak probleem snel en goed wordt opgelost. Fijne service, om die reden raad ik Breezodak dan ook van harte aan!", naam: "E. v G." }
    ]
  },

  over: {
    titel: "Elke dag op een PVC-dak",
    rol: "Breezodak B.V., Maurik",
    tekst: [
      "Wij werken uitsluitend met kunststof daken. Daardoor kennen we het materiaal en de lastechniek door en door, en zien we snel waar een probleem zit.",
      "Vanuit Maurik werken we voor bedrijven, aannemers en particulieren. U krijgt eerlijk advies en uitleg in begrijpelijke taal."
    ],
    foto: "img/bus.jpg", fotoPos: "75% 50%", fotoAlt: "De bus en mensen van Breezodak bij een nieuwbouwproject",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Hoe lang gaat een PVC-dak mee?", a: "Gemiddeld 25 tot 30 jaar. Kiest u voor een dikkere folie, dan kan het nog langer zijn." },
    { v: "Komt er vuur aan te pas?", a: "Nee. De folie wordt met hete lucht gelast. Dat is veilig en geeft weinig overlast." },
    { v: "Is een PVC-dak geschikt voor een groen dak?", a: "Ja, het materiaal is wortelbestendig en dus ook geschikt onder een groen dak." },
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Denk aan een garagedak, een uitbouw of een grinddak." }
  ],

  band: { foto: "img/grind.jpg", fotoPos: "50% 35%", titel: "Vragen over uw dak?", tekst: "Leg ze gerust aan ons voor. We denken graag met u mee." },

  contact: {
    titel: "Maak een afspraak",
    tekst: "Vertel kort om wat voor dak het gaat, of stuur een foto via WhatsApp. We zijn bereikbaar op werkdagen van 8.00 tot 18.00 uur en op zaterdag van 9.00 tot 14.00 uur.",
    formTitel: "Uw aanvraag",
    onderwerpen: ["Kunststof dakbedekking", "Nieuwe daken", "Dakrenovatie", "Grinddaken", "Dakinspectie", "Dakreparatie"],
    voorbeeld: "Bijvoorbeeld: plat dak van de garage vernieuwen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Blijham Dakwerk B.V. (Steenwijk). Bron: blijhamdakwerk.nl + Google (4,1 / 7). Zie content.md.
// Alle foto's eigen (fotoshoot op hun site). Geen 06 gevonden: kanaal e-mail, geen WhatsApp-knoppen.
// Geen reviewblok: op Google staat alleen "Goede service" (4 sterren) als bruikbare tekst.
window.SITE = {
  naam: "Blijham Dakwerk",
  kortNaam: "Blijham",
  plaats: "Steenwijk",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#0f2a45", accent: "#1d9bb0" },
  telefoon: "0521 52 14 66",
  telBel: "+31521521466",
  whatsapp: false,
  email: "info@blijhamdakwerk.nl",
  adres: ["Nieuwe Onnastraat 78", "8331 MC Steenwijk"],
  kvk: "05065533",
  google: { score: "4,1", aantal: "7" },
  ctaTekst: "Offerte aanvragen",
  navCta: "Offerte",
  voetTekst: "Dakbedekkingsbedrijf uit Steenwijk. Bitumen, kunststof en EPDM, isolatie en dakranden. Voor nieuwbouw, renovatie en onderhoud.",

  hero: {
    regels: ["Geen klus", "te groot voor", "onze vakmensen."],
    tekst: "Platte daken van Blijham Dakwerk uit Steenwijk. Bitumen, kunststof of EPDM, met isolatie en strak afgewerkte randen. Voor nieuwbouw, renovatie en onderhoud.",
    foto: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "42% 50%",
    fotoAlt: "Een dakdekker van Blijham last de naden van een kunststof dakbedekking op een groot plat dak",
    donker: true,
    punten: ["10 jaar waterdichtheidsgarantie", "Lid van VEBIDAK", "Reactie binnen 24 uur"]
  },

  marquee: ["Bitumineuze dakbedekking", "Kunststof dakbedekking", "EPDM", "Isolatie", "Dampremmende lagen", "Dakrandafwerking", "Dakdoorvoeren", "Goten inplakken", "Nieuwbouw", "Renovatie", "Onderhoud"],

  intro: {
    kicker: "Over Blijham",
    tekst: "Wij zorgen voor uw dak. Met vijf eigen vakmensen en moderne apparatuur leggen we platte daken die jaren meegaan, van een kleine aanbouw tot een dak van ruim 200 m².",
    stats: [
      { getal: "10 jaar", label: "Waterdichtheidsgarantie" },
      { getal: "5", tel: 5, label: "Eigen vakmensen" },
      { getal: "24 uur", label: "Streeftijd voor een reactie op uw aanvraag" }
    ]
  },

  diensten: {
    titel: "Alles voor het platte dak",
    tekst: "Wij leveren en verwerken alle lagen van uw dak, van dampremmende laag tot dakrand.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen", soort: "Bitumineuze dakbedekking", foto: "img/bitumen.jpg", pos: "50% 50%", tekst: "Bitumineuze dakbedekking, vakkundig gebrand en strak aangesloten. Voor nieuwbouw en renovatie.",
        punten: ["Nieuwbouw en renovatie", "Hoogwaardige materialen", "10 jaar waterdicht"] },
      { naam: "Kunststof en EPDM", soort: "Kunststof en EPDM", foto: "img/kunststof.jpg", pos: "50% 55%", tekst: "Kunststof en EPDM dakbedekkingen: licht, duurzaam en naadloos verwerkt met moderne apparatuur.",
        punten: ["Kunststof dakbedekking", "EPDM", "Moderne apparatuur"] },
      { naam: "Isolatie", soort: "Isolatie en dampremming", foto: "img/isolatie.jpg", pos: "50% 45%", tekst: "Een goed geïsoleerd dak begint met de juiste opbouw. Wij leggen dampremmende lagen en isolatie, onderbouwd met bouwfysische berekeningen.",
        punten: ["Dampremmende lagen", "Dakisolatie", "Bouwfysische berekeningen"] },
      { naam: "Afwerking", soort: "Dakranden en doorvoeren", foto: "img/doorvoer.jpg", pos: "50% 50%", tekst: "Het verschil zit in de details: dakrandafwerkingen, dakdoorvoeren en ingeplakte goten die waterdicht blijven.",
        punten: ["Dakrandafwerking", "Dakdoorvoeren", "Goten inplakken"] }
    ],
    meer: [
      { naam: "Nieuwbouw", tekst: "Een nieuw plat dak, van advies over de opbouw tot de laatste dakrand." },
      { naam: "Renovatie", tekst: "Uw bestaande dak weer waterdicht, als u wilt met extra isolatie." },
      { naam: "Onderhoud", tekst: "Met goed onderhoud gaat uw dak langer mee." },
      { naam: "Advies", tekst: "Vrijblijvend advies over de juiste dakconstructie, met windweerstandsberekening." }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Ons werk", kicker: "Ons werk",
    titel: "Vakwerk op het dak",
    tekst: "Een kijkje bij onze vakmensen aan het werk.",
    items: [
      { foto: "img/brander.jpg", label: "Bitumen", sub: "Branden en aansluiten", pos: "50% 45%" },
      { foto: "img/dak.jpg", label: "Plat dak", sub: "Strak afgewerkt", pos: "50% 50%" },
      { foto: "img/werk.jpg", label: "Dakrand", sub: "Afwerking van de rand", pos: "50% 45%" },
      { foto: "img/dakrand.jpg", label: "Details", sub: "Waterdicht tot in de hoek", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    kicker: "Zo werken we",
    titel: "Van aanvraag tot waterdicht dak",
    tekst: "U weet steeds waar u aan toe bent.",
    foto: "img/bus-man.jpg", fotoPos: "60% 50%", fotoAlt: "Een vakman van Blijham haalt een rol dakbedekking uit de bus",
    stappen: [
      { naam: "Aanvraag", tekst: "Vertel ons wat u wilt: nieuwbouw of renovatie, de grootte van het dak, isolatie of afvoer. We streven ernaar binnen 24 uur te reageren." },
      { naam: "Afspraak", tekst: "We bellen u om een afspraak te maken." },
      { naam: "Advies op maat", tekst: "We adviseren over de juiste dakconstructie, onderbouwd met bouwfysische en windweerstandsberekeningen." },
      { naam: "Uitvoering", tekst: "Onze eigen vakmensen leggen het dak met hoogwaardige materialen, met 10 jaar waterdichtheidsgarantie." }
    ]
  },

  garantie: {
    kicker: "Kwaliteit", navNaam: "Kwaliteit",
    titel: "10 jaar waterdichtheidsgarantie",
    tekst: "We werken met hoogwaardige materialen. Daarom krijgt u op ons werk 10 jaar garantie op waterdichtheid. Als lid van VEBIDAK houden we medewerkers, organisatie en werk steeds up-to-date.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "10 jaar waterdichtheidsgarantie",
        "Aangesloten bij VEBIDAK",
        "Vijf eigen vakmensen",
        "Moderne apparatuur",
        "Bouwfysische en windweerstandsberekeningen",
        "Nieuwbouw, renovatie en onderhoud"
      ]
    }
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Wij zorgen voor uw dak",
    rol: "Blijham Dakwerk B.V., Steenwijk",
    tekst: [
      "Blijham Dakwerk is een dakbedekkingsbedrijf uit Steenwijk, met vijf gemotiveerde vakmensen. We leveren en verwerken alles voor het platte dak: dampremmende lagen, isolatie, bitumen, kunststof en EPDM, dakranden, doorvoeren en goten.",
      "We zijn flexibel, werken met de modernste apparatuur en denken vrijblijvend mee over de juiste dakconstructie. Kwaliteit voorop, tegen een scherpe prijs."
    ],
    foto: "img/bus.jpg", fotoPos: "50% 55%", fotoAlt: "De bus van Blijham Dakwerk",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Hoe snel hoor ik iets na mijn aanvraag?", a: "We streven ernaar uw aanvraag binnen 24 uur te beantwoorden. We bellen u om een afspraak te maken." },
    { v: "Welke garantie krijg ik?", a: "Op ons werk krijgt u 10 jaar waterdichtheidsgarantie." },
    { v: "Kunnen jullie ook isolatie aanbrengen?", a: "Ja. We leggen dampremmende lagen en isolatie, en adviseren over de juiste opbouw met bouwfysische berekeningen." },
    { v: "Doen jullie ook kleine daken?", a: "Ja. Van minder dan 8 m² tot meer dan 200 m²: geen klus is ons te groot." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vraag vrijblijvend een offerte aan. We nemen snel contact met u op."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Laat een bericht achter of bel ons op 0521 52 14 66. We streven ernaar binnen 24 uur te reageren.",
    formTitel: "Aanvraag",
    onderwerpen: ["Nieuwbouw", "Renovatie", "Isolatie", "Hemelwaterafvoer", "Onderhoud", "Advies"],
    voorbeeld: "Bijvoorbeeld: het platte dak van onze aanbouw lekt, ongeveer 20 m²",
    belofte: "We streven ernaar binnen 24 uur te reageren."
  }
};

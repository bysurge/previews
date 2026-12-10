// SB Dakwerken, Zeist. Bron: sbdakwerken.nl (JS-site, headless gecrawld 10-12) + Google (4,9 uit 36). Zie content.md en google.md.
// Cijfers op hun site zijn tegenstrijdig (15+ / 14+ / 10+ jaar ervaring, 500+ / 498+ klanten, 5.0 / 4.0 rating): weggelaten.
// Reviews op hun eigen site lijken voorbeeldteksten ("Familie de Vries"): niet gebruikt, alleen echte Google-reviews.
// Adres: site schrijft "Kwikstraatlaan", Google "Kwikstaartlaan" (bestaande straat in Zeist): Google-spelling gebruikt.
window.SITE = {
  naam: "SB Dakwerken",
  kortNaam: "SB Dakwerken",
  plaats: "Zeist",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zeist en Utrecht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#141d18", accent: "#3aa356" },
  telefoon: "06 43 98 35 92",
  telefoonIntl: "31643983592",
  telBel: "+31643983592",
  email: "info@sbdakwerken.nl",
  adres: ["Kwikstaartlaan 42", "3704 GS Zeist"],
  kvk: "90830970",
  google: { score: "4,9", aantal: "36" },
  navCta: "Gratis inspectie",
  ctaTekst: "Plan gratis inspectie",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Zeist voor pannendaken, bitumen daken, lekkages, schoorstenen en loodwerk. Actief in de provincie Utrecht en omstreken.",

  hero: {
    regels: ["Vakwerk op", "elk dak."],
    tekst: "Van complete dakrenovaties tot spoedherstel na storm of lekkage. SB Dakwerken uit Zeist werkt transparant, met A-kwaliteit materialen en tot 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "40% 50%",
    fotoAlt: "Team van SB Dakwerken legt een nieuw pannendak",
    donker: true,
    punten: ["Gratis inspectie en offerte", "Tot 10 jaar garantie", "24/7 spoedservice"]
  },

  marquee: ["Dakrenovatie", "Pannendaken", "Bitumen daken", "Daklekkage", "Stormschade", "Schoorsteen", "Lood vervangen", "Nokvorsten", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade? 24/7 bereikbaar.",
    tekst: "Na storm of onweer staan we klaar voor spoedherstel. We sporen de oorzaak snel op en zorgen voor een duurzame oplossing. Stuur gerust eerst een foto via WhatsApp.",
    knop: "Bel 06 43 98 35 92"
  },

  intro: {
    kicker: "SB Dakwerken",
    tekst: "Bij SB Dakwerken staan vakmanschap, duidelijkheid en duurzame oplossingen centraal. We werken aan platte en hellende daken, voor particulieren én bedrijven, in Zeist, Utrecht en de rest van de provincie.",
    stats: [
      { getal: "4,9", label: "Uit 36 Google-reviews" },
      { getal: "10 jaar", label: "Garantie op het werk" },
      { getal: "€ 0", label: "Inspectie en offerte" },
      { getal: "24/7", label: "Spoedservice" }
    ]
  },

  diensten: {
    titel: "Van reparatie tot complete renovatie",
    tekst: "Eerst een gratis inspectie, daarna een offerte met transparante prijzen. Zo weet u vooraf waar u aan toe bent.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/d-pannen.jpg", pos: "50% 50%",
        tekst: "Het leggen, repareren en vervangen van pannendaken met hoogwaardige materialen. Inclusief nieuw onderdak, panlatten en isolatie waar nodig.",
        punten: ["Renovatie of herstel", "Nieuw onderdak en panlatten", "Dakramen meegenomen"] },
      { naam: "Bitumen en platte daken", foto: "img/d-bitumen.jpg", pos: "50% 55%",
        tekst: "Specialist in bitumen dakbedekking voor platte daken. Duurzaam, waterdicht en vakkundig gebrand, van dakkapel tot bedrijfspand.",
        punten: ["Dakkapel en aanbouw", "Afgoten en daktrimmen", "Ook bedrijfsdaken"] },
      { naam: "Daklekkage en stormschade", foto: "img/d-lekkage.jpg", pos: "50% 50%",
        tekst: "Last van een lekkend dak of schade na storm? We sporen de oorzaak snel op en zorgen voor een duurzame oplossing, 24/7.",
        punten: ["24/7 spoedservice", "Oorzaak opgespoord", "Duurzaam hersteld"] },
      { naam: "Schoorsteen en lood", foto: "img/d-schoorsteen.jpg", pos: "50% 40%",
        tekst: "Complete schoorsteenrenovatie, van metselwerk tot loodaansluiting. Verouderd lood vervangen we vakkundig, want daar beginnen veel lekkages.",
        punten: ["Schoorsteenrenovatie", "Loodslabben vervangen", "Metselwerk hersteld"] },
      { naam: "Nokvorstrenovatie", foto: "img/d-nok.jpg", pos: "50% 50%",
        tekst: "Losse of verweerde nokvorsten opnieuw vastgezet en afgewerkt, met nette nokventilatie. Zo blijft uw pannendak weer jaren dicht.",
        punten: ["Nokvorsten vernieuwd", "Nokventilatie", "Strak afgewerkt"] },
      { naam: "Dakinspectie", foto: "img/d-inspectie.jpg", pos: "50% 45%",
        tekst: "Een grondige inspectie voorkomt problemen voordat ze beginnen. Gratis en vrijblijvend, met heldere uitleg over wat uw dak nodig heeft.",
        punten: ["Gratis en vrijblijvend", "Heldere uitleg", "Advies op maat"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons vakmanschap in actie",
    tekst: "Van kleine reparaties tot complete dakrenovaties.",
    items: [
      { foto: "img/p-drone.jpg", label: "Dakrenovatie in uitvoering, van boven gezien", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p-lift.jpg", label: "Steiger en daklift bij een complete renovatie", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p-folie.jpg", label: "Nieuw onderdak met tengels en panlatten", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p-leien.jpg", label: "Leien gevelwerk", sub: "Bijzonder", pos: "50% 50%" },
      { foto: "img/p-pannen.jpg", label: "Nieuwe pannen met strakke afwerking", sub: "Pannendak", pos: "50% 60%" }
    ]
  },

  garantie: {
    kicker: "Transparant en verzekerd",
    titel: "Tot 10 jaar garantie",
    tekst: "Volledige garantie op materialen en vakmanschap, en na oplevering lopen we samen het resultaat door. Prijzen zonder verrassingen.",
    lijst: {
      titel: "Waarom SB Dakwerken",
      punten: ["Gratis inspectie en offerte", "Transparante prijzen zonder verrassingen", "A-kwaliteit materialen", "VCA-gecertificeerd en verzekerd", "24/7 bereikbaar bij spoed"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ben heeft samen met zijn collega's ons dak gerenoveerd en voorzien van isolatie. Voor, tijdens en na het proces hebben wij het als zeer fijn ervaren. Duidelijke uitleg over de werkzaamheden en goede communicatie.", naam: "Thijs L." },
      { tekst: "Onlangs de bitumen bekleding van onze dakkapel en de bijbehorende afgoot en daktrimmen laten vervangen vanwege een lekkage. Zeer tevreden, hele nette ervaren vakman die mooi op tijd was en in goed overleg alle afspraken is nagekomen. …", naam: "Mike V." },
      { tekst: "Eerdere ervaringen gehad met dakdekkers, een verademing om met dit team kennis te maken. Bij mij een totale renovatie laten verrichten van m'n dak. Een vakkundig en leuk team om over de vloer te hebben. …", naam: "John" },
      { tekst: "Ben en zijn team hebben bij ons het dak aangepakt en we zijn ontzettend tevreden met het resultaat. Vanaf het eerste contact was de communicatie duidelijk en vriendelijk, en ze dachten echt met ons mee over de beste oplossing. …", naam: "Jordy J." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap en betrouwbaarheid",
    tekst: [
      "SB Dakwerken is een dakdekkersbedrijf uit Zeist, actief in de provincie Utrecht en omstreken. We werken aan platte en hellende daken, voor particulieren én bedrijven.",
      "Met ervaren, gecertificeerde vakmensen, een transparante werkwijze en eerlijke prijzen. En bij spoed zijn we 24/7 bereikbaar."
    ],
    foto: "img/over.jpg", fotoPos: "50% 35%", fotoAlt: "Vakman van SB Dakwerken legt nieuwe panlatten",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Van contact tot resultaat",
    tekst: "Een transparant proces, van eerste contact tot nazorg.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Wij reageren zo snel mogelijk." },
      { naam: "Gratis inspectie", tekst: "Onze specialist komt langs voor een grondige inspectie, volledig vrijblijvend." },
      { naam: "Offerte op maat", tekst: "Een gedetailleerde offerte met transparante prijzen en heldere uitleg." },
      { naam: "Uitvoering en nazorg", tekst: "Vakkundig uitgevoerd, samen opgeleverd en tot 10 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "Gevestigd in Zeist, actief in de regio",
    tekst: "Vanuit Zeist werken we in de hele provincie Utrecht en omstreken. Staat uw plaats er niet bij? Vraag het gerust.",
    plaatsen: ["Zeist", "Utrecht", "Amersfoort", "Hilversum", "Nieuwegein", "Veenendaal", "Woerden", "De Bilt"]
  },

  faq: [
    { v: "Wat kost een inspectie?", a: "Niets. De inspectie en de offerte zijn gratis en vrijblijvend." },
    { v: "Geven jullie garantie op het werk?", a: "Ja, tot 10 jaar garantie op materialen en vakmanschap." },
    { v: "Zijn jullie ook buiten kantoortijd bereikbaar?", a: "Op werkdagen zijn we bereikbaar van 07:00 tot 18:00. Voor spoed, zoals lekkage of stormschade, 24/7." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, we werken voor particulieren én bedrijven, aan platte en hellende daken." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 40%",
    titel: "Klaar om uw dak aan te pakken?",
    tekst: "Vraag een gratis inspectie aan. We komen langs en geven advies op maat, zonder verplichting."
  },

  contact: {
    titel: "Vraag een gratis inspectie aan",
    tekst: "Vertel kort wat er speelt. Een foto via WhatsApp mag ook, dan kijken we direct mee.",
    onderwerpen: ["Daklekkage", "Stormschade", "Pannendak", "Bitumen / plat dak", "Schoorsteen / lood", "Nokvorsten", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de dakkapel na de laatste storm",
    belofte: "Snelle reactie, ook via WhatsApp."
  }
};

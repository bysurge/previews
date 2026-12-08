// Bruil Dakdekkers en Timmerbedrijf (Westervoort / Duiven). Bron: bruildak.nl + Google (zie content.md, google.md).
// Alle foto's zijn eigen foto's van hun site (team, bus, eigen projecten). Geen stock: VELUX-interieurs, boormachine en
// sedum-close-ups van hun site bewust niet gebruikt.
window.SITE = {
  naam: "Bruil Dakdekkers",
  kortNaam: "Bruil",
  plaats: "Westervoort",
  vak: "Dakdekker",
  titelExtra: "Dakdekker en timmerbedrijf in Westervoort en Duiven",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-op-foto.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 48,
  kleuren: { brand: "#1a1714", accent: "#e0661c" },
  telefoon: "06 53 13 04 35",
  telefoonIntl: "31653130435",
  telefoon2: "06 18 86 38 99",
  email: "info@bruildak.nl",
  adres: ["Het Ambacht 74", "6931 EZ Westervoort"],
  google: { score: "4,8", aantal: "133" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App ons",
  voetTekst: "Dakdekker en timmerbedrijf sinds 1995. Renovaties, reparaties en nieuwe daken in Westervoort, Duiven, Arnhem en omgeving.",

  hero: {
    regels: ["Uw dak in", "vaste handen,", "sinds 1995."],
    tekst: "Vader, zoon en een vast team. Pannendaken, platte daken, zinkwerk en timmerwerk, van een lekkage tot een compleet nieuw dak.",
    foto: "img/hero.jpg", fotoPos: "50% 35%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    donker: true,
    fotoAlt: "Dakdekkers van Bruil aan het werk op een pannendak",
    punten: ["Sinds 1995", "Gespecialiseerd in renovaties", "Snel bij lekkage"]
  },

  marquee: ["Dakrenovatie", "Dakpannen", "Bitumen", "EPDM", "Zink- en loodwerk", "Dakkapellen", "VELUX dakramen", "Sedumdaken", "Timmerwerk"],

  spoed: {
    titel: "Lekkage? Bel of app ons",
    tekst: "Snelle respons bij daklekkage en noodgevallen. Stuur gerust een foto, dan weten we meteen wat er nodig is.",
    knop: "Bel 06 53 13 04 35"
  },

  intro: {
    kicker: "Bruil Dakdekkers en Timmerbedrijf",
    tekst: "Al meer dan 30 jaar een vertrouwd adres in de Liemers en rond Arnhem. We kijken eerst goed naar uw dak, geven duidelijk advies over het systeem dat erbij past en doen daarna het werk zelf: van dakpan tot dakkapel.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "133", label: "Google-reviews" },
      { getal: "1995", label: "Opgericht" },
      { getal: "Ma–za", label: "Open van 07:00 tot 17:00" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Klein of groot, hellend of plat. U krijgt een duidelijk advies en een offerte op maat.",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Ons specialisme. Oude pannen of dakbedekking eraf, waar nodig isolatie erbij, en een dak dat weer jaren meegaat.",
        punten: ["Pannen, leien en shingles", "Inclusief goten en schoorsteen", "Isoleren in één keer mee"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Bitumen of EPDM, voor garage, aanbouw of bedrijfspand. Van reparatie tot compleet nieuw.",
        punten: ["Bitumen dakbedekking", "EPDM", "Sedumdaken"] },
      { naam: "Zink- en loodwerk", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Zinken dakgoten, lood rond de schoorsteen en langs de muur. Lood wordt na jaren dun en gaat scheuren: dan is het tijd om te vernieuwen.",
        punten: ["Zinken dakgoten", "Schoorsteen- en loodreparatie", "Boeiboorden"] },
      { naam: "Dakkapellen en timmerwerk", foto: "img/timmerwerk.jpg", pos: "50% 50%",
        tekst: "Als dakdekker én timmerbedrijf doen we ook de constructie zelf: dakkapellen, daksparren, dakbeschot en VELUX dakramen.",
        punten: ["Dakkapellen", "VELUX dakramen", "Dakconstructies"] }
    ],
    meer: [
      { naam: "Daklekkage", tekst: "We zoeken de oorzaak en lossen het snel op, zodat de schade niet verergert." },
      { naam: "Dakisolatie", tekst: "Een warmer huis en een lagere energierekening, vaak mee te nemen bij een renovatie." },
      { naam: "Dakreiniging", tekst: "Mos en vuil eraf, zodat uw dak er weer netjes bij ligt en langer meegaat." },
      { naam: "Voor bedrijven", tekst: "Met bestek en tekeningen brengen we op korte termijn een passende offerte uit." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk in de regio",
    tekst: "Een greep uit onze recente daken rond Westervoort, Duiven en Arnhem.",
    items: [
      { foto: "img/leien.jpg", label: "Nieuw leien dak met dakkapel", sub: "Renovatie", pos: "50% 45%" },
      { foto: "img/kraan.jpg", label: "Dakrenovatie met de kraan", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/zink.jpg", label: "Dakkapel afgewerkt in zink", sub: "Zink- en loodwerk", pos: "50% 50%" },
      { foto: "img/dakramen.jpg", label: "Pannendak met nieuwe dakramen", sub: "VELUX", pos: "50% 50%" },
      { foto: "img/schoorsteen.jpg", label: "Schoorsteen opnieuw ingelood", sub: "Loodwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Geen verrassingen: u weet vooraf wat er gebeurt en wat het kost.",
    foto: "img/steiger.jpg", fotoPos: "50% 50%", fotoAlt: "Steiger en dakwerk van Bruil Dakdekkers aan een rijtjeshuis",
    stappen: [
      { naam: "Opnemen", tekst: "We komen langs en bekijken uw dak, ook als er nu iets lekt." },
      { naam: "Advies en offerte", tekst: "Duidelijk advies over het daksysteem dat bij uw huis past, met een heldere prijs." },
      { naam: "Bouwen", tekst: "Ons eigen team voert het werk uit, met duurzame en nieuwe materialen." },
      { naam: "Opleveren", tekst: "We lopen alles samen na en laten de boel netjes achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vader en zoon Bruil hebben een prachtige volledige dak renovatie uitgevoerd op ons jaren 50 pand. … De communicatie was prettig en snel, hierdoor hebben wij last minute alsnog kunnen besluiten om te isoleren. Dit was voor Bruil geen probleem.", naam: "Frans W." },
      { tekst: "We hadden last van lekkages, Sergio gebeld. Kwam zelfde dag nog langs om te kijken en het probleem te vinden. Lekkage gestopt en paar weken later ons plat dak van garage vervangen.", naam: "Dennis W." },
      { tekst: "Je weet wat je aan ze hebt en ze werken secuur en netjes. En ook nog snel. Door de mensen bij ons in de straat werd ook wel “met militaire precisie” gezegd.", naam: "K P" },
      { tekst: "Keurig onze daken gebrand, ligt er nog steeds super strak op naar meer dan 10 jaar.", naam: "Majella V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een familiebedrijf met een vast team",
    rol: "Bruil Dakdekkers en Timmerbedrijf, sinds 1995",
    tekst: [
      "Bruil is al meer dan 30 jaar een vertrouwd adres voor particulieren en bedrijven. Het dak én het timmerwerk doen we zelf, dus u heeft één vast aanspreekpunt van begin tot eind.",
      "We werken uitsluitend met duurzame, nieuwe materialen en de nieuwste daksystemen. Kleine klussen en grote werken zijn bij ons in goede handen."
    ],
    foto: "img/bus.jpg", fotoPos: "40% 50%", fotoAlt: "Medewerker van Bruil Dakdekkers met een rol dakbedekking bij de bus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Westervoort, Duiven en Arnhem",
    tekst: "Vanuit Westervoort en Duiven werken we in de hele regio. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Westervoort", "Duiven", "Arnhem", "Zevenaar", "Rheden", "Oosterbeek", "Driebergen"]
  },

  faq: [
    { v: "Doen jullie ook timmerwerk?", a: "Ja. We zijn dakdekker én timmerbedrijf: dakkapellen, daksparren, dakbeschot en dakramen doen we zelf." },
    { v: "Welke dakbedekking doen jullie?", a: "Keramische en betonnen pannen, natuursteen en kunststof leien, shingles, bitumen, EPDM en sedum. We adviseren welk systeem bij uw dak past." },
    { v: "Wat doe ik bij een lekkage?", a: "Bel of app ons. Stuur gerust een foto mee. We reageren snel, zodat de schade niet verergert." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker. Met een duidelijke aanvraag, bestek en tekeningen brengen we op korte termijn een passende offerte uit." }
  ],

  band: {
    foto: "img/team.jpg", fotoPos: "50% 60%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vraag vrijblijvend een offerte aan. We komen langs en geven eerlijk advies."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook: maandag t/m zaterdag van 07:00 tot 17:00.",
    onderwerpen: ["Dakrenovatie", "Platte dak", "Daklekkage", "Zink- en loodwerk", "Dakkapel of timmerwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: pannendak uit de jaren 50, wil graag nieuwe pannen en isolatie",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

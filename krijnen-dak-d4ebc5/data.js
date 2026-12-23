// Krijnen Dak & Zinkwerk (Steenbergen). Bron: krijnendak-zinkwerk.nl (23-12) + Google (4,9 / 12).
// Weggelaten: tellers (200+ klanten e.d., lijken van het thema), stockfoto's, "heel Nederland" (elders staat West-Brabant).
window.SITE = {
  naam: "Krijnen Dak & Zinkwerk",
  kortNaam: "Krijnen",
  plaats: "Steenbergen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Steenbergen",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 48,
  kleuren: { brand: "#1d1f23", accent: "#dc1f26", ink: "#17191c", bg: "#f5f5f4", paper: "#fdfdfc", sand: "#e9e9e7", line: "#d9d9d6", muted: "#62656a" },
  telefoon: "06 43 80 27 95", telefoonIntl: "31643802795", telBel: "+31643802795",
  email: "info@krijnendak-zinkwerk.nl",
  adres: ["Koudenberg 33", "4651 JR Steenbergen"], kvk: "84349212",
  google: { score: "4,9", aantal: 12 },
  navCta: "Offerte", ctaTekst: "Offerte aanvragen",
  waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker en zinkwerker in Steenbergen, voor heel West-Brabant.",

  hero: { donker: true,
    regels: ["Dak en zink,", "vakkundig", "gedaan."],
    tekst: "Een nieuw dak, een lekkage of een zinken goot. Krijnen uit Steenbergen helpt u in heel West-Brabant.",
    foto: "img/hero.jpg", fotoPos: "50% 12%", fotoPosMobiel: "50% 14%",
    fotoAlt: "Dakdekker aan het werk op een schuin dak met nieuwe pannen",
    punten: ["Tot 15 jaar garantie", "Vrijblijvende offerte", "Heldere prijsafspraken"]
  },

  marquee: ["Dakrenovatie", "Platte daken", "Dakpannen", "Zinkwerk", "Dakgoten", "Loodwerk", "Nokvorsten", "Dakkapellen"],

  spoed: { titel: "Lekkage?", tekst: "Bij spoed zijn we binnen 24 uur bij u." },

  intro: {
    kicker: "Dak en zinkwerk",
    tekst: "We kijken samen met u wat uw dak nodig heeft en welk materiaal daarbij past. U weet vooraf waar u aan toe bent, en daarna gaan we aan de slag.",
    stats: [{ getal: "24 uur", label: "Reactie op uw aanvraag" }, { getal: "15 jaar", label: "Maximale garantie" }, { getal: "6 dagen", label: "Per week bereikbaar, ma t/m za" }]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van een losse nokvorst tot een compleet nieuw dak.",
    items: [
      { naam: "Dakrenovatie", foto: "img/hero.jpg", pos: "50% 25%",
        tekst: "Is uw dak oud, of wilt u zonnepanelen? We kijken wat er nodig is en welk materiaal bij u past.",
        punten: ["Dakpannen", "Nokvorsten", "Dakisolatie"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 50%",
        tekst: "Blijft er water staan, of wilt u de garage isoleren? We controleren het dak en vernieuwen het als dat nodig is.",
        punten: ["Garage en aanbouw", "Dak van de dakkapel", "Isolatie"] },
      { naam: "Zink- en koperwerk", foto: "img/zink.jpg", pos: "50% 40%",
        tekst: "Zink gaat lang mee en staat mooi, op een oud huis en op nieuwbouw.",
        punten: ["Dakgoten", "Regenpijpen", "Gevelbekleding"] },
      { naam: "Daklekkage", foto: "img/pannen.jpg", pos: "50% 45%",
        tekst: "Een lek wilt u snel opgelost hebben. We zoeken de oorzaak en maken het dak weer dicht.",
        punten: ["Ook bij spoed", "Stormschade", "Losse of kapotte pannen"] }
    ],
    meer: [
      { naam: "Lood- en voegwerk", tekst: "Nieuw lood en voegwerk, bijvoorbeeld bij de schoorsteen." },
      { naam: "Dakkapellen", tekst: "Een nieuwe dakkapel, of alleen het dak ervan vervangen." },
      { naam: "Sloopwerk", tekst: "Kleine en grote sloopklussen, netjes en veilig uitgevoerd." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten", titel: "Van goot tot nok",
    tekst: "Een greep uit het werk van Krijnen.",
    items: [
      { foto: "img/aanbouw.jpg", label: "Plat dak op een aanbouw", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/goot.jpg", label: "Dakgoot", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/isolatie.jpg", label: "Dakisolatie", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/wit.jpg", label: "Schuin dak met dakrand", sub: "Dakpannen", pos: "60% 40%" },
      { foto: "img/steiger.jpg", label: "Dakkapel in de steigers", sub: "Werk op hoogte", pos: "60% 45%" }
    ]
  },

  werkwijze: {
    titel: "Zo gaat het",
    tekst: "Duidelijk, van de eerste vraag tot het dak weer dicht is.",
    foto: "img/rol.jpg", fotoAlt: "Plat dak waar de nieuwe dakbedekking wordt aangebracht", fotoPos: "50% 25%",
    stappen: [
      { naam: "Uw aanvraag", tekst: "Bel, app of mail ons. We nemen binnen 24 uur contact met u op." },
      { naam: "Kijken", tekst: "We stellen gerichte vragen en komen langs om te zien wat er nodig is." },
      { naam: "Offerte", tekst: "U krijgt een heldere offerte, afgestemd op uw dak." },
      { naam: "Aan het werk", tekst: "We voeren het werk uit en laten alles netjes achter." }
    ]
  },

  reviews: {
    titel: "Klanten vertellen",
    items: [
      { tekst: "Het lek in onze garage is netjes, snel en goed verholpen. Davy komt op tijd, komt netjes de afspraken die je maakt na. Wij zijn er dik tevreden over …", naam: "Dmj Vd B." },
      { tekst: "Kundige en vriendelijke medewerkers die weten waar ze mee bezig zijn. Dak is weer netjes dicht en ziet er weer prima uit. Dit bedrijf is echt een aanrader.", naam: "Serge van E." },
      { tekst: "… Kwalitatief leveren ze mooi werk af en werken netjes. Ik beveel Krijnen Dak en Zinkwerk dus bij iedereen aan.", naam: "Marc C." }
    ]
  },

  over: {
    titel: "Uw dakdekker in Steenbergen",
    rol: "Krijnen Dak & Zinkwerk, Koudenberg 33",
    tekst: [
      "Krijnen doet dakwerk en zinkwerk aan huizen en bedrijfspanden. Klein herstel hoort daar net zo goed bij als een compleet nieuw dak.",
      "Niet elk huis is hetzelfde. Daarom adviseren we u eerst over het materiaal dat bij uw woning past, en pas daarna maken we een offerte."
    ],
    foto: "img/zink.jpg", fotoPos: "50% 45%", fotoAlt: "Zinken regenpijp en goot naast een pannendak",
    knop: "Stuur een bericht"
  },

  werkgebied: { titel: "Heel West‑Brabant", tekst: "Vanuit Steenbergen werken we in heel West-Brabant, ook in de dorpen eromheen." },

  faq: [
    { v: "Hoe snel kunnen jullie komen bij een lekkage?", a: "Bij spoed zijn we binnen 24 uur bij u. Stuur gerust alvast een foto via WhatsApp." },
    { v: "Waarom zou ik voor zink kiezen?", a: "Zink is duurzaam, vraagt weinig onderhoud en kan tegen alle soorten weer. Het gaat tientallen jaren mee." },
    { v: "Moet mijn hele dakkapel vervangen worden?", a: "Lang niet altijd. Vaak is het genoeg om alleen het platte dak van de dakkapel te vernieuwen." },
    { v: "Kan ik ook eerst advies krijgen?", a: "Ja. We bespreken de mogelijkheden en vertellen wat in uw situatie het beste is." }
  ],

  band: { foto: "img/bitumen.jpg", fotoPos: "50% 60%", titel: "Toe aan een goed dak?", tekst: "Vraag vrijblijvend een offerte aan. Bellen of appen mag ook." },

  contact: {
    titel: "Vertel wat er speelt",
    tekst: "Beschrijf kort uw dak of lekkage, of stuur direct een WhatsApp met een foto.",
    formTitel: "Offerte aanvragen",
    onderwerpen: ["Dakrenovatie", "Platte daken", "Zink- en koperwerk", "Daklekkage"],
    voorbeeld: "Bijvoorbeeld: de dakgoot aan de achterkant lekt",
    belofte: "We nemen binnen 24 uur contact met u op."
  }
};

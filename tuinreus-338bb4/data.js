// De Tuinreus (Groningen). Bron: detuinreus.nl (29-11-2026) + Google (5,0 uit 5, 2 reviews met tekst).
// Foto's: eigen foto's van hun site (projecten, diensten, slider). Geen eigenaarsnaam op de site -> bedrijfsnaam + "jullie".
// Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer. KvK op hun site ("011725") lijkt onvolledig -> weggelaten.
window.SITE = {
  naam: "De Tuinreus",
  kortNaam: "De Tuinreus",
  vak: "Hovenier",
  plaats: "Groningen",
  titelExtra: "Hovenier in Groningen en omgeving",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 54,
  kleuren: { brand: "#26402a", accent: "#86a12a" },
  telefoon: "050 527 70 39",
  telBel: "+31505277039",
  whatsapp: false,
  email: "info@detuinreus.nl",
  adres: ["Peizerweg 262", "9744 BD Groningen"],
  google: { score: "5,0", aantal: 5 },
  ctaTekst: "Mail De Tuinreus",
  voetTekst: "Hoveniersbedrijf in Groningen en omgeving. Tuinaanleg, onderhoud, snoeien en bomen kappen. Netjes, creatief en praktisch.",

  hero: {
    regels: ["Uw tuin,", "netjes en", "*helemaal af.*"],
    tekst: "Een verzorgde tuin of juist iets heel anders? De Tuinreus helpt u met aanleg, onderhoud, snoeien en het kappen van bomen, in Groningen en omgeving.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "40% 60%",
    fotoAlt: "Nieuw aangelegde boerenerftuin met klinkerpad, terras en weilanden op de achtergrond",
    badge: "De Tuinreus maakt de klus af",
    punten: ["Materialen en afvoer geregeld", "Kapvergunning voor u aangevraagd"]
  },

  marquee: ["Tuinaanleg", "Tuinonderhoud", "Snoeien", "Bomen kappen en rooien", "Terrassen en vlonders", "Schuttingen", "Overkappingen"],

  intro: {
    kicker: "Over De Tuinreus",
    tekst: "Wij werken *netjes, creatief en praktisch.* Of uw tuin er gewoon verzorgd bij moet liggen of u wilt eens iets heel anders: u kunt bij ons terecht voor alle werkzaamheden in uw tuin.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "Alles", label: "Voor uw tuin, van aanleg tot kappen" },
      { getal: "Groot", label: "Ook lastige bomen zijn geen probleem" },
      { getal: "Advies", label: "We komen graag bij u langs" }
    ]
  },

  diensten: {
    titel: "Alles voor uw tuin, *van plan tot boom*",
    tekst: "Van een complete nieuwe tuin tot die ene boom die weg moet. Vertel wat u wilt, dan denken we met u mee.",
    items: [
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 55%",
        tekst: "We beginnen met een plan, samen met u. Uw wensen en ideeën zijn de basis; wij adviseren hoe uw tuin een sfeervolle, functionele en eigen plek wordt.",
        punten: ["Plan op basis van uw wensen", "Inkoop van materialen", "Afval voeren wij af"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Uw tuin is door weer en seizoen altijd in beweging. Met onderhoud op maat blijft hij het hele jaar netjes, en voorkomt u later grote, dure klussen.",
        punten: ["Voor- en najaarsbeurt", "Gazon in conditie", "Onderhoudsprogramma op maat"] },
      { naam: "Snoeien", foto: "img/snoeien.jpg", pos: "50% 45%",
        tekst: "Snoeien houdt bomen en struiken op maat, haalt zieke of dode takken weg en geeft ze een mooiere vorm. En vaak: meer zon in huis en tuin.",
        punten: ["Bomen en struiken", "Zieke en dode takken eruit", "Meer licht in uw tuin"] },
      { naam: "Kappen en rooien", foto: "img/kappen.jpg", pos: "50% 40%",
        tekst: "Ook grote bomen of bomen op lastige plekken halen wij veilig weg. Takken versnipperen we ter plaatse, stammen worden verzaagd en de wortelkluit kan er helemaal uit.",
        punten: ["Kapvergunning voor u aangevraagd", "Versnipperen ter plaatse", "Wortelkluit verwijderen"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Hier zijn we *mee bezig*",
    tekst: "Een greep uit tuinen die De Tuinreus aanlegde. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/p-verlengstuk.jpg", label: "Verlengstuk van uw woning", sub: "Met uw ontbijt zo naar buiten" },
      { foto: "img/p-water.jpg", label: "Terras aan het water", sub: "Vlonder om zo het water op te gaan" },
      { foto: "img/p-buitenkamer.jpg", label: "Buitenkamer", sub: "Ook genieten als het regent" },
      { foto: "img/p-schutting.jpg", label: "Stijlvolle erfafscheiding", sub: "Een tuin met veel privacy" },
      { foto: "img/p-strand.jpg", label: "Strand in de achtertuin", sub: "Idee van de klant, door ons gemaakt" },
      { foto: "img/p-border.jpg", label: "Border met keienrand", sub: "Tuinaanleg", pos: "50% 60%" },
      { foto: "img/p-pergola.jpg", label: "Pergola met picknickplek", sub: "Tuinaanleg" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we *het aan*",
    tekst: "Eerst goed luisteren, dan een plan, en daarna maken we de klus af.",
    stappen: [
      { naam: "Kennismaken", tekst: "Mail of bel ons. We komen graag langs om uw tuin te bekijken en u te adviseren." },
      { naam: "Samen een plan", tekst: "Uw wensen en ideeën zijn de basis. Wij denken mee over wat werkt en wat mooi is." },
      { naam: "Aan de slag", tekst: "Wij kopen de materialen in en voeren het afval af. U heeft er geen omkijken naar." },
      { naam: "Netjes bijhouden", tekst: "Wilt u dat uw tuin mooi blijft? Dan zorgen we voor onderhoud op maat." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "ArLiSi", tekst: "Vakmannen! Werken hard en netjes. Prettig in omgang. Betrouwbaar." },
      { naam: "Marieke A.", tekst: "Werkt netjes en geeft top advies!" }
    ]
  },

  over: {
    kicker: "Wie zijn wij", navNaam: "Over ons",
    titel: "De Tuinreus *maakt de klus af*",
    rol: "Hoveniersbedrijf in Groningen en omgeving",
    tekst: [
      "Wij zijn een enthousiast hoveniersbedrijf uit Groningen. Van een nieuwe tuin tot onderhoud, snoeiwerk of een boom die weg moet: u kunt bij ons terecht voor alle werkzaamheden in uw tuin.",
      "We werken netjes, creatief en praktisch, en we denken graag met u mee. Wilt u informatie of advies? Neem gerust contact met ons op."
    ],
    foto: "img/team.jpg", fotoPos: "45% 35%", fotoAlt: "Het team van De Tuinreus in de herfst",
    knop: "Mail De Tuinreus"
  },

  werkgebied: {
    titel: "Groningen en omgeving",
    tekst: "Vanuit de Peizerweg in Groningen werken we in de stad en de omgeving. Twijfelt u of we bij u komen? Vraag het gerust."
  },

  faq: [
    { v: "Komen jullie langs voor advies?", a: "Ja, graag. We bekijken uw tuin en bespreken samen wat u wilt." },
    { v: "Moet ik zelf een kapvergunning aanvragen?", a: "Nee, dat kunnen wij voor u regelen als er een vergunning nodig is." },
    { v: "Wat gebeurt er met takken en afval?", a: "Takken kunnen we ter plaatse versnipperen en stammen verzagen. Afval voeren wij af, daar heeft u geen omkijken naar." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Zeker. Van een voor- of najaarsbeurt tot een vast onderhoudsprogramma dat bij uw tuin past." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Iets *heel anders* met uw tuin?",
    tekst: "Mail of bel De Tuinreus. We komen graag langs om met u mee te denken."
  },

  contact: {
    titel: "Mail of bel *De Tuinreus*",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen snel contact met u op en komen graag langs voor advies.",
    onderwerpen: ["Tuinaanleg", "Tuinonderhoud", "Snoeien", "Kappen en rooien", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: nieuw terras met vlonder in de achtertuin, of een grote boom die weg moet"
  }
};

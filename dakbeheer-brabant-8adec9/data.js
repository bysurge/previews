// Dakbeheer Brabant, Oss. Bron: dakbeheerbrabant.nl (10-12) + Google (4,3 uit 34: score NIET getoond, < 4,5). Zie content.md.
// Alleen eigen foto's (hun site image000xx + Google-profiel). Stockfoto's op hun site (kappen, bitumen brander, gevel) niet gebruikt. Aanspreekvorm "u".
window.SITE = {
  naam: "Dakbeheer Brabant",
  kortNaam: "Dakbeheer Brabant",
  plaats: "Oss",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Oss en Noord-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#25272b", accent: "#2b5cc8" },
  telefoon: "06 31917913",
  telefoonIntl: "31631917913",
  telefoon2: "0412 250 078",
  email: "info@dakbeheerbrabant.nl",
  adres: ["Zeeheld 200", "5342 VX Oss"],
  kvk: "58816151",
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Oss voor platte daken, pannendaken, dakgoten, lood- en zinkwerk en schoorstenen. 24/7 bereikbaar bij lekkage.",

  hero: {
    regels: ["Uw dak in", "goede handen."],
    tekst: "Platte daken, pannendaken, dakgoten en schoorstenen. Dakbeheer Brabant werkt met A-kwaliteit materialen, scherpe offertes en is 24/7 bereikbaar bij lekkage.",
    foto: "img/hero.jpg", fotoPos: "60% 40%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekker van Dakbeheer Brabant legt nieuwe dakpannen op een woning",
    donker: true,
    punten: ["24/7 bij lekkage", "A-kwaliteit materialen", "Vrijblijvende offerte"]
  },

  marquee: ["Platte daken", "Pannendaken", "Dakgoten", "Daklekkage", "Lood- en zinkwerk", "Schoorsteenkappen", "Voeg- en metselwerk", "Stormschade", "Dakonderhoud", "Dak- en gevelreiniging"],

  spoed: {
    titel: "Daklekkage? Bel de spoedlijn",
    tekst: "Lekkages verhelpen is ons vak. Meld een lekkage 24 uur per dag, 7 dagen per week.",
    knop: "Bel 06 31917913"
  },

  intro: {
    kicker: "Dakbeheer Brabant",
    tekst: "Dakbeheer Brabant is gespecialiseerd in het bedekken van daken met vele soorten dakbedekking. U weet altijd vooraf waar u aan toe bent: snelle service, goede kwaliteit en betaalbare prijzen.",
    stats: [
      { getal: "24/7", label: "Bereikbaar bij lekkage" },
      { getal: "A-kwaliteit", label: "Materialen" },
      { getal: "Op maat", label: "Vrijblijvende offerte" }
    ]
  },

  diensten: {
    titel: "Wat wij voor uw dak doen",
    tekst: "Vervangen, repareren en onderhouden, voor particulieren.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Elk plat dak heeft een lichte helling om het regenwater af te voeren. Wij leggen nieuwe dakbedekking die weer jaren meegaat.",
        punten: ["Nieuwe dakbedekking", "Bitumen", "Lichtkoepels inwerken"] },
      { naam: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 50%",
        tekst: "Door weer en slijtage verliezen pannen hun functie. Wij vervangen kapotte pannen of leggen het dak opnieuw.",
        punten: ["Pannen vervangen", "Nokvorsten en gevelpannen", "Dak opnieuw leggen"] },
      { naam: "Dakgoten", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Een goede dakgoot voert het regenwater af. Laat hem jaarlijks reinigen en vervang hem op tijd, dan voorkomt u lekkage.",
        punten: ["Reinigen", "Repareren", "Zinken goten vervangen"] },
      { naam: "Lood- en zinkwerk", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Lood zorgt voor de waterdichte aansluiting tussen dak en schoorsteen of dakkapel. Hoog op het dak krijgt het alles te verduren.",
        punten: ["Loodaansluitingen", "Zinkwerk", "Dakkapellen"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Opnieuw voegen, lood vernieuwen en een kap tegen vogels en regen. Zo blijft uw schoorsteen droog.",
        punten: ["Voeg- en metselwerk", "Schoorsteenkappen", "Schoorsteen vegen"] },
      { naam: "Daklekkage en stormschade", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Een lek dak wacht niet. We maken het eerst veilig dicht en geven daarna een eerlijk advies over herstel.",
        punten: ["24/7 spoedlijn", "Noodreparatie", "Algemeen dakonderhoud"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Daken in Brabant en verder",
    tekst: "Een greep uit recent werk van Dakbeheer Brabant.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuwe oranje pannen op een rij woningen", sub: "Pannendaken", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Pannendak met dakramen", sub: "Pannendaken", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Dak opnieuw gelegd, met de kraan", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Strak gelegde pannen langs de dakkapel", sub: "Pannendaken", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Lichtkoepels in een nieuw plat dak", sub: "Platte daken", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Eerst duidelijkheid, dan pas aan het werk",
    tekst: "U weet altijd vooraf waar u aan toe bent. Snelle service en goede kwaliteit, met de bijbehorende garanties, tegen betaalbare prijzen.",
    lijst: {
      titel: "Dit mag u van ons verwachten",
      punten: ["Vrijblijvende offerte op maat", "A-kwaliteit materialen", "24/7 bereikbaar bij lekkage", "Scherpe prijs-kwaliteitverhouding", "Voor particulieren in heel Brabant en daarbuiten"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Steven komt zijn afspraken na, werkt netjes en levert vakwerk. … eerst het werk netjes afronden en pas daarna betalen. Dat geeft vertrouwen.", naam: "K. L." },
      { tekst: "Steven was een topper, legde vooraf duidelijk uit wat er nodig was en waarom. De kapotte en losse pannen zijn vervangen en opnieuw goed gelegd.", naam: "Arnoud" },
      { tekst: "Vakkundig werk geleverd, daarom ook gevraagd voor een offerte voor ons plat dak. … Uitvoering werkzaamheden volgens offerte uitgevoerd.", naam: "Annie S." },
      { tekst: "De vriendelijkheid en snelheid die geboden werd was top, er werd tijdelijk een nood reparatie uitgevoerd tegen een schappelijke prijs.", naam: "Jeffrey v. d. H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakbeheer Brabant staat voor u klaar",
    tekst: [
      "Dakbeheer Brabant vervangt dakbedekking, lood- en zinkwerk, pannendaken, boeiboorden en schoorstenen voor particulieren. Ook voor reparaties en onderhoud aan uw dak kunt u bij ons terecht.",
      "We werken met A-kwaliteit materialen en staan bekend om scherpe offertes. Lekkages zijn onze specialiteit: u kunt ons 24/7 bellen voor reparatie."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "De bus van Dakbeheer Brabant, 24/7 service",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Snel duidelijkheid, zonder verrassingen.",
    stappen: [
      { naam: "Aanvraag", tekst: "Vertel wat er speelt, of stuur een foto via WhatsApp." },
      { naam: "Offerte op maat", tekst: "U krijgt snel een offerte. Wij komen vrijblijvend langs om alles te bekijken." },
      { naam: "Uitvoering", tekst: "Met A-kwaliteit materialen, netjes en volgens afspraak." },
      { naam: "Oplevering", tekst: "Het werk netjes afgerond, met de bijbehorende garanties." }
    ]
  },

  werkgebied: {
    titel: "Vooral in Noord-Brabant",
    tekst: "We werken vooral in de provincie Noord-Brabant. Staat uw plaats er niet bij? We komen toch graag. Onder andere in:",
    plaatsen: ["Oss", "Den Bosch", "Boxtel", "Eindhoven", "Tilburg", "Waalwijk", "Breda", "Helmond", "Roosendaal", "Nijmegen", "Beuningen", "Arnhem", "Tiel", "Utrecht", "Nieuwegein"]
  },

  faq: [
    { v: "Kan ik u bellen bij een lekkage?", a: "Ja. Onze spoedlijn 06 31917913 is 24 uur per dag, 7 dagen per week bereikbaar." },
    { v: "Is een offerte vrijblijvend?", a: "Ja. We komen vrijblijvend langs voor een offerte op maat. U kiest zelf wanneer." },
    { v: "Werken jullie ook buiten Oss?", a: "Ja. We werken vooral in Noord-Brabant, maar komen ook graag daarbuiten." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een offerte aan of laat uw dak inspecteren. Wij komen vrijblijvend langs."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort waarmee we u kunnen helpen. Een foto via WhatsApp sturen mag ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Offerte", "Daklekkage", "Plat dak", "Pannendak", "Dakgoot", "Schoorsteen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er liggen dakpannen los en het lekt bij de schoorsteen",
    belofte: "Altijd vrijblijvend. Bij lekkage 24/7 bereikbaar."
  }
};

// R.V.O. Dakwerken (Lepelstraat, regio Bergen op Zoom). Bron: rvodakwerkenbergenopzoom.nl (8-12) + Google (4,6 / 61). Zie content.md.
// Alleen eigen foto's (eigen site /media/ + Google-profiel). Template-plaatjes van hun site (assets/images, stock) bewust niet gebruikt.
window.SITE = {
  naam: "R.V.O. Dakwerken",
  kortNaam: "RVO Dakwerken",
  plaats: "Bergen op Zoom",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Bergen op Zoom en Zeeland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo.png",
  logoOpFoto: "img/logo.png",
  logoHoogte: 56,
  kleuren: { brand: "#1d1b18", accent: "#b0905f" },
  telefoon: "06 24 20 08 80",
  telefoonIntl: "31624200880",
  telBel: "+31624200880",
  email: "info@rvodakwerkenbergenopzoom.nl",
  adres: ["Kladde 42", "4664 TC Lepelstraat"],
  google: { score: "4,6", aantal: "61" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Lepelstraat. Pannendaken, bitumen, lood en dakgoten in Bergen op Zoom, West-Brabant en Zeeland. 24/7 hulp bij lekkage.",

  hero: {
    regels: ["Uw dak,", "vakkundig", "vernieuwd."],
    tekst: "Pannendaken, bitumen, lood en dakgoten voor particulieren en bedrijven. Van Bergen op Zoom tot diep in Zeeland, en bij lekkage dag en nacht bereikbaar.",
    foto: "img/hero.jpg", fotoPos: "50% 72%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Villa met een door R.V.O. Dakwerken vernieuwd dak, van bovenaf gezien",
    donker: true,
    punten: ["24/7 hulp bij lekkage", "Vrijblijvende inspectie en offerte", "Bergen op Zoom en Zeeland"]
  },

  marquee: ["Pannendaken", "Bitumen dakbedekking", "Loodwerk", "Dakgoten", "Dakrenovatie", "EPDM", "Zinkwerk", "Daklekkage 24/7"],

  spoed: {
    titel: "Lekkage? Bel direct.",
    tekst: "Een daklekkage kan snel grote schade geven. Wij komen zo snel mogelijk, nemen noodmaatregelen en herstellen waar het kan meteen.",
    knop: "Bel 06 24 20 08 80"
  },

  intro: {
    kicker: "Uw dakwerkspecialist",
    tekst: "Vakwerk, goede service en duidelijke afspraken. We bekijken het werk altijd eerst met u en herstellen alleen wat nodig is.",
    stats: [
      { getal: "4,6", label: "Uit 61 Google-reviews" },
      { getal: "24/7", label: "Bereikbaar bij lekkage" },
      { getal: "Gratis", label: "Vrijblijvende inspectie of offerte" },
      { getal: "Alle daken", label: "Schuin, plat en groendak" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Schuin dak, plat dak of de goot erlangs: we komen kijken, vertellen eerlijk wat er nodig is en u krijgt een duidelijke offerte zonder verrassingen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Daklekkage 24/7", foto: "img/lekkage.jpg", pos: "50% 40%",
        tekst: "We sporen de oorzaak gericht op, nemen direct noodmaatregelen en lossen het duurzaam op. Ook voor schuren en bedrijfspanden.",
        punten: ["Bitumen en pannendaken", "Dakgoot en schoorsteen", "Snel ter plaatse"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Nieuwe pannen, panlatten en dakfolie, of één onderdeel van het dak vernieuwen. Bij oudere daken adviseren we eerlijk of renovatie loont.",
        punten: ["Pannen en panlatten", "Dakfolie en isolatie", "Dakramen plaatsen"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 45%",
        tekst: "Plaatsen, repareren en renoveren van pannendaken. Kapotte pannen vervangen, nokvorsten herstellen en schade na een storm verhelpen.",
        punten: ["Kapotte pannen vervangen", "Nokvorsten herstellen", "Stormschade"] },
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 55%",
        tekst: "Sterk en waterdicht voor platte daken. Nieuwe bitumen daken, oude dakbedekking vervangen en scheuren of blazen repareren.",
        punten: ["Nieuwe platte daken", "Dakbedekking vervangen", "Ook EPDM"] },
      { naam: "Lood vervangen", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Gescheurd of uitgedroogd lood rond schoorsteen, dakraam, dakkapel of gevel vervangen we, correct ingeslepen en waterdicht afgewerkt.",
        punten: ["Schoorstenen", "Dakramen en dakkapellen", "Aansluitingen dak en gevel"] },
      { naam: "Dakgoten", foto: "img/goot.jpg", pos: "50% 55%",
        tekst: "Zinken, PVC en aluminium dakgoten, bakgoten en mastgoten. Met goed afschot, stevige beugels en nette aansluitingen op dak en regenpijp.",
        punten: ["Zink, PVC en aluminium", "Bak- en mastgoten", "Boeidelen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent op het dak",
    tekst: "Een greep uit ons werk in Bergen op Zoom, West-Brabant en Zeeland.",
    items: [
      { foto: "img/p1.jpg", label: "Pannendak vervangen", sub: "Dakrenovatie", pos: "50% 45%" },
      { foto: "img/p2.jpg", label: "Plat dak met nieuwe daktrim", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "700 m² EPDM op 20 garageboxen, Breda", sub: "EPDM", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Strak afgewerkte dakrand", sub: "Dakwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Heldere communicatie en duidelijke offertes. U weet vooraf precies waar u aan toe bent.",
    foto: "img/werk.jpg", fotoPos: "50% 40%", fotoAlt: "Nieuw oranje pannendak, gelegd door R.V.O. Dakwerken",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons. Een foto van uw dak via WhatsApp helpt al een eind op weg." },
      { naam: "Inspectie", tekst: "We komen kijken en bespreken met u wat er nodig is. Niet meer, niet minder." },
      { naam: "Offerte", tekst: "U krijgt een duidelijke offerte zonder verrassingen." },
      { naam: "Uitvoering", tekst: "Vakkundig uitgevoerd met goede materialen, en we laten alles netjes achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ik had op zolder lekkage en al heel wat bedrijven gebeld, maar namen niet op of doen geen daken met helling. Ronald wel! Hij heeft op heel professionele wijze de onder-nokpannen en al het lood rondom de schoorsteen vernieuwd.", naam: "Elise B." },
      { tekst: "Na vele dakreparaties van mijn garantie Dak reparatie bedrijf … lukte het steeds niet om mijn garagedak waterdicht te krijgen. De heer van Ooijen is geweest, in twee uur tijd heeft hij mijn dakranden vernieuwd … en het is eindelijk droog.", naam: "Ulrike G." },
      { tekst: "Ronald was bereid gelijk de volgende dag het dak dicht te leggen, hij komt zijn afspraken na, prettig in omgang, en werkt zeer netjes.", naam: "Dave H." },
      { tekst: "Na het constateren van een lekkage … hebben wij besloten om gelet op de toekomst het gehele dak van een nieuwe laag te voorzien. Ronald heeft ons hierbij zeer snel en tot volle tevredenheid geholpen.", naam: "H. Braet" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakwerk met oog voor detail",
    rol: "R.V.O. Dakwerken, Lepelstraat",
    tekst: [
      "R.V.O. Dakwerken is de dakspecialist uit de regio Bergen op Zoom voor alle soorten dakwerk: schuine daken, platte daken en groendaken. Voor particulieren en bedrijven, van een losse pan tot een compleet nieuw dak.",
      "We werken met hoogwaardige materialen die tegen het Nederlandse klimaat kunnen, en we hechten aan open communicatie en duidelijke afspraken. Zo kiest u voor een betrouwbare partner en volledige gemoedsrust."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw pannendak van R.V.O. Dakwerken, van bovenaf",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "West-Brabant en Zeeland",
    tekst: "Vanuit Lepelstraat zijn we snel bij u in de buurt. Woont u net buiten deze plaatsen? Neem gerust contact op, we denken met u mee.",
    plaatsen: ["Bergen op Zoom", "Halsteren", "Lepelstraat", "Roosendaal", "Steenbergen", "Hoogerheide", "Ossendrecht", "Tholen", "Breda", "Zeeland", "Zeeuws-Vlaanderen"]
  },

  faq: [
    { v: "Hoe snel kunnen jullie komen bij een lekkage?", a: "Bij lekkage zijn we 24/7 bereikbaar op 06 24 20 08 80. We komen zo snel mogelijk, nemen noodmaatregelen en herstellen waar het kan direct." },
    { v: "Wat kost een nieuw pannendak?", a: "Dat hangt af van het type dakpan, de oppervlakte, de staat van de dakconstructie en de bereikbaarheid. Na een inspectie krijgt u een duidelijke offerte zonder verrassingen." },
    { v: "Werken jullie ook in Zeeland?", a: "Ja. We werken dagelijks in Bergen op Zoom en omgeving, maar ook in de provincie Zeeland en Zeeuws-Vlaanderen." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker. We werken voor particulieren en bedrijven, van woonhuis en schuur tot bedrijfspand." },
    { v: "Is mijn dak toe aan vervanging?", a: "Niet altijd. We inspecteren uw dak en herstellen alleen wat nodig is. Bij oudere daken adviseren we eerlijk of renovatie rendabel is." }
  ],

  band: {
    foto: "img/p5.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een vrijblijvende inspectie of offerte aan."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Daklekkage of spoed", "Dakrenovatie", "Pannendak", "Bitumen / plat dak", "Lood vervangen", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de schoorsteen, het lood lijkt gescheurd",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

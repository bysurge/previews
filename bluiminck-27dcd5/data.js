// Hoveniersbedrijf Bluiminck (Lichtenvoorde). Bron: bluiminck.nl (29-11-2026) + Google (4,2 uit 6).
// Google-score bewust niet getoond (4,2; sjabloon toont altijd 5 volle sterren). Twee korte Google-reviews letterlijk.
// Foto's: eigen foto's van hun site (referenties) + Google-profiel (bedrijfsterrein). Geen stockfoto's.
// Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer. Reynier Bluiminck staat als contactpersoon op hun site.
window.SITE = {
  naam: "Hoveniersbedrijf Bluiminck",
  kortNaam: "Bluiminck",
  vak: "Hovenier",
  plaats: "Lichtenvoorde",
  titelExtra: "Hovenier in Lichtenvoorde en omgeving",
  logo: "img/logo-groen.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#2b3a22", accent: "#8aa52b" },
  telefoon: "0544 373 953",
  telBel: "+31544373953",
  whatsapp: false,
  email: "info@bluiminck.nl",
  adres: ["Van Eedenstraat 11", "7131 PM Lichtenvoorde"],
  ctaTekst: "Mail Reynier",
  voetTekst: "Ontwerp, aanleg en onderhoud van tuinen in Lichtenvoorde en omgeving. Voor particulieren, bedrijven, overheden en instellingen.",

  hero: {
    regels: ["Tuindromen", "laten", "*uitkomen.*"],
    tekst: "Hoveniersbedrijf Bluiminck ontwerpt, legt aan en onderhoudt tuinen in Lichtenvoorde en omgeving. Van schets tot onderhoudsadvies.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "45% 60%",
    fotoAlt: "Bloeiende border met siergrassen langs een gazon",
    punten: ["Ruim 35 jaar in het groen", "Aangesloten bij VHG"],
    donker: true
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Bedrijfstuinen", "Groot groenonderhoud", "Hydroseeding", "Gladheidsbestrijding"],

  intro: {
    kicker: "Hoveniersbedrijf Bluiminck",
    tekst: "Een solide basis in het groen, een *gemotiveerd hoveniersteam* en een up-to-date machinepark. Zo maken we uw tuindroom waar, van eerste schets tot onderhoud.",
    stats: [
      { getal: "35+", label: "Jaar ervaring in het groen" },
      { getal: "VHG", label: "Aangesloten bij de branchevereniging" },
      { getal: "NL + D", label: "Ook actief in Duitsland" },
      { getal: "Op maat", label: "Heldere offerte vooraf" }
    ]
  },


  diensten: {
    titel: "Van eerste schets tot *jarenlang plezier*",
    tekst: "Voor particulieren, bedrijven, overheden en instellingen. U bepaalt waar de behoefte zit, wij ondersteunen.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 60%", tekst: "Het begint bij uw tuindroom. We maken een schetsontwerp, bespreken het samen en werken het uit tot een uniek definitief ontwerp.",
        punten: ["Beplantingsplan", "Verlichtingsplan", "Beregeningsplan"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%", tekst: "Vakbekwame hoveniers leggen de tuin aan volgens een duidelijk plan en een vaste planning. Met vragen of extra wensen kunt u tijdens het werk gewoon bij hen terecht.",
        punten: ["Duidelijke planning", "Heldere werkomschrijving", "Korte lijnen met de hoveniers"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%", tekst: "Tuinonderhoud op maat: van een onderhoudsadvies als u zelf aan de slag wilt, tot het volledige onderhoud uit handen.",
        punten: ["Voorjaars- en najaarsbeurt", "Snoeiwerk", "Gazon verticuteren en bemesten", "Vakantieonderhoud"] },
      { naam: "Bedrijven en overheden", foto: "img/bedrijven.jpg", pos: "50% 60%", tekst: "Een totaalconcept in groot groenaanleg en groenonderhoud, op gezette tijden uitgevoerd volgens het afgesproken beeldbestek.",
        punten: ["Groenaanleg en onderhoud", "Volgens beeldbestek", "Gladheidsbestrijding in de winter"] },
      { naam: "Hydroseeding", foto: "img/hydroseeding.jpg", pos: "50% 60%", tekst: "Met onze eigen machine spuiten we graszaad of bloemenmengsel in een kleverig mengsel dat niet wegspoelt. Al duizenden vierkante meters ingezaaid in Nederland en Duitsland.",
        punten: ["Elk type graszaad", "Bloemenmengsels", "Ook op taluds"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Referenties",
    titel: "Tuinen van *Bluiminck*",
    tekst: "Een greep uit projecten voor particulieren en bedrijven.",
    items: [
      { foto: "img/p1.jpg", label: "Landelijke tuin met bloeiende borders", sub: "Ontwerp en aanleg", pos: "50% 65%" },
      { foto: "img/p2.jpg", label: "Natuurstenen muurtje en border", sub: "Aanleg", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Strak terras met plantenbak", sub: "Bestrating", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Kastanjepalen en siergrassen", sub: "Aanleg" },
      { foto: "img/p5.jpg", label: "Tuin met watergoot", sub: "Aanleg", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo wordt uw tuindroom *werkelijkheid*",
    tekst: "Van schets tot onderhoudsadvies, met volledige duidelijkheid over de kosten.",
    stappen: [
      { naam: "Uw tuindroom", tekst: "We bespreken samen wat u wilt: de bestaande tuin aanpakken of een compleet nieuwe tuin." },
      { naam: "Schets en ontwerp", tekst: "Het schetsontwerp bespreken we in een vervolgafspraak en werken we uit tot een definitief ontwerp." },
      { naam: "Heldere offerte", tekst: "Een overzichtelijke offerte en een planning, zodat u weet wanneer de eerste spade de grond in gaat." },
      { naam: "Aanleg en nazorg", tekst: "Onze hoveniers leggen de tuin aan. Daarna helpen we met onderhoud op maat." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { tekst: "Goede hovenier, net bedrijf.", naam: "Wilco V." },
      { tekst: "Goede en snelle service", naam: "Jos D.", sterren: 4 }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Hoveniersbedrijf *Bluiminck*",
    rol: "Lichtenvoorde, Oost Gelre",
    tekst: [
      "In ruim 35 jaar heeft Bluiminck een solide basis in het groen gelegd. Met een up-to-date machinepark en een gemotiveerd hoveniersteam zorgen we voor een professionele uitvoering.",
      "We leggen tuinen aan in Lichtenvoorde en omgeving, en zijn ook actief in Duitsland en de rest van Nederland. Als lid van branchevereniging VHG staan we voor helderheid, kwaliteit en professionaliteit."
    ],
    foto: "img/bedrijf.jpg", fotoPos: "88% 60%", fotoAlt: "Bedrijfsterrein van Hoveniersbedrijf Bluiminck met bord",
    knop: "Mail Reynier"
  },

  werkgebied: {
    titel: "Lichtenvoorde en *verder*",
    tekst: "Vanuit Lichtenvoorde werken we in de regio, en voor grotere projecten ook in de rest van Nederland en in Duitsland.",
    plaatsen: ["Lichtenvoorde", "Oost Gelre", "Doetinchem", "Rijssen", "Rest van Nederland", "Duitsland"]
  },

  faq: [
    { v: "Kan ik ook zelf aan de slag?", a: "Ja. We maken dan een tuinontwerp en adviseren over beplanting en materialen. Die kopen we gunstig in en leveren we op het afgesproken moment." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Zeker. Van eenmalig onderhoud of vakantieonderhoud tot een vast onderhoudscontract: u bepaalt waar de behoefte zit." },
    { v: "Werken jullie ook voor bedrijven en gemeenten?", a: "Ja. Voor bedrijven, overheden en instellingen bieden we een totaalconcept in groenaanleg en onderhoud, eventueel met gladheidsbestrijding." },
    { v: "Wat is hydroseeding?", a: "Een manier van inzaaien waarbij graszaad of een bloemenmengsel met water, mulch en meststof wordt verspoten. Het mengsel kleeft, zodat het zaad niet wegspoelt." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Klaar voor uw *eigen tuindroom?*",
    tekst: "Maak een afspraak. Reynier denkt graag met u mee."
  },

  contact: {
    titel: "Maak een *afspraak*",
    tekst: "Vertel kort waar we u mee kunnen helpen. Reynier neemt contact met u op, of bel direct.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Bedrijfstuin of groenonderhoud", "Hydroseeding", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 10 bij 15 meter, nieuw terras en borders"
  }
};

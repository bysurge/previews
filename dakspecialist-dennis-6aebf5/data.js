// Dakspecialist Dennis, Eindhoven. Bron: dakspecialistdennis.nl (10-12) + Google (4,8 uit 29). Zie content.md.
// Alleen eigen foto's (site + Google-profiel); de AI-afbeelding van hun site is NIET gebruikt. Aanspreekvorm "je" (zoals op hun site).
window.SITE = {
  naam: "Dakspecialist Dennis",
  kortNaam: "Dakspecialist Dennis",
  plaats: "Eindhoven",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Eindhoven en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-opfoto.png",
  logoHoogte: 40,
  kleuren: { brand: "#0c2c48", accent: "#e8602c" },
  telefoon: "06 14 17 78 66",
  telefoonIntl: "31614177866",
  email: "dakspecialist-dennis@hotmail.com",
  adres: ["Clematisstraat 19", "5644 CV Eindhoven"],
  google: { score: "4,8", aantal: "29" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan een gratis dakinspectie",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Eindhoven voor platte en hellende daken. Ruim 22 jaar ervaring, direct contact met Dennis zelf.",

  hero: {
    regels: ["Platte en hellende daken.", "Al 22 jaar vakwerk."],
    tekst: "Dennis begon als pannendekker en werkt inmiddels aan elk type dak: van bitumen en EPDM tot pannen, dakkapellen en schoorstenen. In Eindhoven, Geldrop, Nuenen, Best en omgeving.",
    foto: "img/hero.jpg", fotoPos: "50% 75%",
    fotoMobiel: "img/hero-mob.jpg", fotoPosMobiel: "50% 55%",
    fotoAlt: "Groot plat dak in Eindhoven",
    donker: true,
    punten: ["Gratis dakinspectie", "Ruim 22 jaar ervaring", "VCA Vol gecertificeerd"]
  },

  marquee: ["Platte daken", "Bitumen", "EPDM", "PVC", "Plasticol", "Pannendaken", "Dakkapellen", "Schoorsteenrenovatie", "Dakgoten", "Boeiboorden", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Vanuit Eindhoven zijn we snel ter plaatse bij spoedklussen zoals lekkages en herstelwerk. Stuur gerust een foto, dan kijken we meteen mee.",
    knop: "Bel 06 14 17 78 66"
  },

  intro: {
    kicker: "Je dak, zijn vak",
    tekst: "Als je al 22 jaar dagelijks op het dak staat, weet je precies wat je doet. Dakspecialist Dennis is een klein team met korte lijnen: je hebt direct contact met Dennis zelf, ook bij kleine klussen. En als repareren slimmer is dan vervangen, hoor je dat eerlijk.",
    stats: [
      { getal: "22+ jaar", label: "Ervaring op het dak" },
      { getal: "Gratis", label: "Dakinspectie" },
      { getal: "VCA Vol", label: "Veilig werken op hoogte" },
      { getal: "4,8", label: "Op Google, 29 reviews" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd vakwerk",
  keurmerken: [
    { naam: "VCA Vol", sub: "Veilig werken op hoogte" },
    { naam: "Stichting Opleiding Hellendaken", sub: "Erkende scholing pannendaken" },
    { naam: "Tectum", sub: "Gezonde, veilige dakbedekking" }
  ],

  diensten: {
    titel: "Wat we voor je dak doen",
    tekst: "Platte en hellende daken, van een kleine reparatie tot een complete renovatie.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Nieuwe dakbedekking, renovatie en reparatie van platte daken. We werken met bitumen, EPDM, PVC en plasticol, passend bij je dak.",
        punten: ["Bitumen en EPDM", "PVC en plasticol", "Lichtkoepels netjes ingewerkt"] },
      { naam: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 40%",
        tekst: "Dennis begon als pannendekker. Van losse of kapotte pannen tot een compleet nieuw pannendak.",
        punten: ["Pannen vervangen", "Nieuw pannendak", "Nok en aansluitingen"] },
      { naam: "Dakkapellen", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Een nieuwe dakkapel laten plaatsen, of een bestaande dakkapel laten renoveren en weer waterdicht maken.",
        punten: ["Plaatsen", "Renoveren", "Nieuwe dakbedekking"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 45%",
        tekst: "Een beschadigde of verouderde schoorsteen kan lekkages en vochtschade geven. We herstellen het voeg- en loodwerk.",
        punten: ["Lood en afdekking", "Lekkage verhelpen", "Vochtschade voorkomen"] },
      { naam: "Dakgoten", foto: "img/dakgoot.jpg", pos: "50% 55%",
        tekst: "Een kapotte of lekkende dakgoot geeft al snel schade aan je gevel. We repareren of vervangen goten en regenpijpen.",
        punten: ["Goten repareren", "Regenpijpen", "Zink en koper"] },
      { naam: "Boeiboorden", foto: "img/boeiboord.jpg", pos: "50% 50%",
        tekst: "We bekleden boeiboorden met duurzame materialen zoals kunststof of trespa. Nooit meer schilderen.",
        punten: ["Kunststof", "Trespa", "Strak afgewerkt"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk in de regio",
    tekst: "Een greep uit de daken waar we de afgelopen tijd aan werkten.",
    items: [
      { foto: "img/g1.jpg", label: "Dennis aan het werk op een plat dak", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/g2.jpg", label: "Pannendak in de steigers", sub: "Pannendak", pos: "50% 40%" },
      { foto: "img/g3.jpg", label: "Dakkapel strak afgewerkt", sub: "Dakkapel", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Pannendak bij een rijwoning", sub: "Pannendak", pos: "50% 40%" },
      { foto: "img/g5.jpg", label: "Nieuwe dakbedekking op een aanbouw", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Vakwerk met oplevergarantie",
    tekst: "We werken met duurzame materialen en leveren met garantie op. Vooraf weet je precies wat we gaan doen, en na afloop laten we zien wat er gedaan is.",
    jaren: [
      { jaar: "22 jaar", tekst: "Ervaring met platte en hellende daken" },
      { jaar: "Gratis", tekst: "Dakinspectie, met eerlijk advies zonder verplichtingen" }
    ],
    lijst: {
      titel: "Dit mag je van ons verwachten",
      punten: ["Direct contact met Dennis zelf", "Persoonlijke service, ook bij kleine klussen", "Eerlijk advies: repareren als dat slimmer is", "Duurzame materialen", "Oplevergarantie", "Klein team, korte lijnen"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Hele fijne en snelle service, Dennis kwam een dakinspectie uitvoeren. Snel te woord via telefoon voor afspraak en ook keurig op tijd. Was heel duidelijk in hoe en wat hij allemaal bekeek.", naam: "Deborah B." },
      { tekst: "Binnen een half uur was hij terug en heeft lekkage verholpen. … Dennis is een betrouwbare dak specialist die ik voor de 100procent kan aanbevelen.", naam: "René" },
      { tekst: "Keurig gewerkt en na afloop heeft hij de foto's gemaakt tijdens het werk doorgestuurd ter controle. … Deze service kom je niet meer vaak tegen.", naam: "Joost S." },
      { tekst: "Communiceert duidelijk, snelle afspraak en goede service! Heeft de dakgoot snel gerepareerd.", naam: "Renee van den Broek" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Op z'n 15e begonnen als pannendekker",
    tekst: [
      "Dennis staat al meer dan 22 jaar dagelijks op het dak. Hij begon op z'n 15e als pannendekker en groeide uit tot allround dakdekker voor alle soorten dakbedekking, plat en hellend.",
      "We zijn een klein team en kennen elk project tot in detail. Veilig werken is vanzelfsprekend, met VCA Vol, Tectum en de opleiding van de Stichting Opleiding Hellendaken. Voor particulieren én bedrijven, in Eindhoven en heel Zuid-Nederland."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Steiger met het bord van Dakspecialist Dennis bij een woning",
    knop: "Bel Dennis gerust"
  },

  werkwijze: {
    titel: "Eerst kijken, dan pas werken",
    tekst: "Zo weet je vooraf waar je aan toe bent.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "Dennis komt langs, bekijkt je dak en brengt eventuele problemen helder in kaart." },
      { naam: "Eerlijk advies", tekst: "Je hoort wat er nodig is, en of repareren slimmer is dan vervangen." },
      { naam: "Vakkundig uitgevoerd", tekst: "Met duurzame materialen en oog voor detail, veilig en netjes." },
      { naam: "Oplevering met garantie", tekst: "Na afloop zie je wat er gedaan is, met oplevergarantie." }
    ]
  },

  werkgebied: {
    titel: "Dakdekker in Eindhoven en omgeving",
    tekst: "Vanuit Eindhoven werken we in Noord-Brabant en Limburg, onder andere in:",
    plaatsen: ["Eindhoven", "Geldrop", "Nuenen", "Best", "Helmond"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. Dennis bekijkt je dak, legt helder uit wat hij ziet en geeft eerlijk advies. Je zit nergens aan vast." },
    { v: "Doen jullie ook kleine klussen?", a: "Zeker. Ook een losse pan, een lekkende goot of een stukje lood krijgt dezelfde persoonlijke aandacht." },
    { v: "Welke dakbedekking past bij mijn platte dak?", a: "Dat hangt af van je dak en wensen. We werken met bitumen, EPDM, PVC en plasticol en adviseren wat het beste past." },
    { v: "Kan ik een foto van mijn dak sturen?", a: "Ja, graag. Stuur een foto via WhatsApp, dan kijkt Dennis mee en weet hij vooraf wat er speelt." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, voor particulieren én bedrijven, in Eindhoven en heel Zuid-Nederland." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "60% 60%",
    titel: "Een dak waar je op kunt bouwen.",
    tekst: "Plan een gratis dakinspectie. Dennis kijkt, adviseert en jij beslist."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er met je dak speelt. Een foto via WhatsApp helpt om het vooraf goed in te schatten.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage", "Plat dak", "Pannendak", "Dakkapel", "Schoorsteen", "Dakgoot of boeiboord", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er komt water binnen bij de dakkapel",
    belofte: "Altijd vrijblijvend. Direct contact met Dennis."
  }
};

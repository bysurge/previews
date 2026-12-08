// Dakkersland (Breda). Bron: dakkersland.nl (8-12) + Google (4,7 / 63). Zie content.md.
// Alleen eigen foto's (eigen site + Google-profiel). Mogelijke stockfoto's (brander-close-ups 612px) bewust niet gebruikt.
window.SITE = {
  naam: "Dakkersland",
  plaats: "Breda",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Breda en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#151618", accent: "#c8352c" },
  telefoon: "06 49 02 90 27",
  telefoonIntl: "31649029027",
  telBel: "+31649029027",
  email: "service@dakkersland.nl",
  adres: ["Minervum 7290 L", "4817 ZM Breda"],
  kvk: "86413031",
  google: { score: "4,7", aantal: "63" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Breda, gespecialiseerd in bitumen en platte daken. Voor particulieren, bedrijven en VvE's in Breda en omgeving.",

  hero: {
    regels: ["Platte daken", "die jaren", "droog blijven."],
    tekst: "Specialist in bitumen en platte daken in Breda en omgeving. Vakopgeleide, VCA-gecertificeerde dakdekkers en standaard 10 jaar garantie op een dakrenovatie.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuw plat dak van Dakkersland op een bedrijfspand",
    donker: true,
    punten: ["10 jaar garantie op dakrenovaties", "Gratis dakinspectie", "24/7 bereikbaar bij spoed"]
  },

  marquee: ["Bitumen dakbedekking", "Platte daken", "Daklekkage", "Dakrenovatie", "Dakinspectie", "Dakisolatie", "EPDM", "Loodwerk", "Dakgoten"],

  spoed: {
    titel: "Lekkage? Wij komen snel.",
    tekst: "Een kleine lekkage kan snel een grote kostenpost worden. We zijn 24/7 bereikbaar en zoeken eerst uit waar het water binnenkomt.",
    knop: "Bel 06 49 02 90 27"
  },

  intro: {
    kicker: "Dakdekkersbedrijf in Breda",
    tekst: "Een eerlijke prijs, duidelijke afspraken en een gespecificeerde offerte. U betaalt alleen voor het werk dat echt wordt uitgevoerd.",
    stats: [
      { getal: "4,7", label: "Uit 63 Google-reviews" },
      { getal: "10 jaar", label: "Garantie op een dakrenovatie" },
      { getal: "12", label: "Medewerkers, allemaal VCA" },
      { getal: "2017", label: "Opgericht in Breda" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een spoedlekkage tot een compleet nieuw dak op uw woning, aanbouw, dakkapel of bedrijfspand. We beginnen altijd met een gratis inspectie.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 45%",
        tekst: "We zoeken eerst uit waar het water binnenkomt en herstellen dan de oorzaak, niet alleen het gevolg. Op platte, hellende en bitumen daken.",
        punten: ["Lekdetectie", "Spoedhulp, 24/7", "Duurzaam herstel"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dakbedekking op? We vervangen hem door een nieuw bitumen dak, met standaard 10 jaar garantie en een opleverrapport voor uw administratie.",
        punten: ["10 jaar garantie", "Opleverrapport", "Woning, aanbouw of dakkapel"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Gratis en vrijblijvend. We beoordelen dakbedekking, randen, aansluitingen, afvoeren en doorvoeren, zodat u weet waar u aan toe bent.",
        punten: ["Gratis", "Bij aan- of verkoop", "Eerlijk advies"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Losliggende banen, scheurtjes, blazen of lekkende aansluitingen rond lichtkoepels: we maken uw dak weer volledig waterdicht.",
        punten: ["Bitumen en EPDM", "Lichtkoepels en doorvoeren", "Lood vervangen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Drukvaste isolatieplaten bovenop het bestaande dak, of een renovatie met nieuwe isolatie. Minder warmteverlies en meer wooncomfort.",
        punten: ["Isolatie op bestaand dak", "Advies over subsidies", "10 jaar garantie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit onze projecten voor particulieren, bedrijven en VvE's.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak op bedrijfspand", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Winkelpand met woningen", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Nieuwe bitumen toplaag", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Dak op een overkapping", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Plat dak op kantoorpand", sub: "Dakrenovatie", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Een eerlijke prijs, duidelijke afspraken en een gespecificeerde offerte. Zo weet u vooraf precies waar u aan toe bent.",
    foto: "img/werk.jpg", fotoPos: "50% 30%", fotoAlt: "Dakdekker van Dakkersland bij een project",
    stappen: [
      { naam: "Aanvraag", tekst: "Stuur een bericht, bel of app. We proberen binnen 24 uur te reageren." },
      { naam: "Gratis inspectie", tekst: "We komen langs en bekijken de staat van uw dak, zonder verplichtingen." },
      { naam: "Heldere offerte", tekst: "U krijgt een gespecificeerde offerte. U betaalt alleen voor wat echt wordt uitgevoerd." },
      { naam: "Oplevering", tekst: "Vakkundig gelegd, met projectfoto's, een opleverrapport en 10 jaar garantie op een renovatie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Op zaterdag avond een bericht gestuurd naar dakkersland, nog dezelfde avond contact en een afspraak gemaakt voor de volgende werkdag! … Tijdens de plaatsing waren de mannen aardig en precies.", naam: "Martijn G." },
      { tekst: "Hele goede ervaring met Dakkersland. Het enige bedrijf wat pas na echt een fysieke inspectie van het dak een offerte uitbracht en met ons meedacht qua kostenefficiëntie.", naam: "Joëlle B." },
      { tekst: "Wij hadden in het weekend een flinke lekkage bij onze dakkapel. Maandag zijn ze meteen gekomen met een oplossing.", naam: "Astrid" },
      { tekst: "Dakkersland heeft bij ons het volledige plat dak van ons huis vervangen. Ze dachten goed mee en reageerden altijd snel op vragen … De communicatie was top.", naam: "Henk" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Lokaal, en dus snel",
    rol: "Dakkersland.nl B.V., Breda",
    tekst: [
      "Dakkersland is opgericht in 2017 en gespecialiseerd in bitumen dakbedekking en platte daken. Met twaalf medewerkers werken we vanuit ons kantoor aan het Minervum in Breda, binnen een straal van zo'n 35 kilometer.",
      "Al onze dakdekkers zijn VCA-gecertificeerd. We hebben eigen vervoer, gereedschap dat jaarlijks wordt gekeurd en een uitgebreide verzekering die ook werken met open vuur dekt. Voor particulieren, aannemers, vastgoedbeheerders en VvE's."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Bus van Dakkersland bij een bedrijfspand",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Breda en omgeving",
    tekst: "Vanuit Breda werken we binnen een straal van zo'n 35 kilometer. Staat uw plaats er niet bij? Vraag het gerust.",
    plaatsen: ["Breda", "Etten-Leur", "Oosterhout", "Roosendaal", "Tilburg", "Dordrecht", "Prinsenbeek", "Teteringen", "Rijen"]
  },

  faq: [
    { v: "Is een dakinspectie echt gratis?", a: "Ja. We bieden een gratis en vrijblijvende dakinspectie aan, zodat u eerst duidelijkheid heeft over de staat van uw dak." },
    { v: "Hoeveel garantie krijg ik?", a: "Op een dakrenovatie en op bitumen dakisolatie krijgt u standaard 10 jaar garantie, inclusief een opleverrapport voor uw administratie." },
    { v: "Hoe snel kunnen jullie komen bij een lekkage?", a: "We zijn 24/7 bereikbaar voor spoedklussen op 06 49 02 90 27 en plannen zo snel mogelijk een bezoek in." },
    { v: "Werken jullie ook voor bedrijven en VvE's?", a: "Zeker. Naast particulieren werken we voor aannemers, vastgoedbeheerders, non-profitorganisaties en Verenigingen van Eigenaren." },
    { v: "Werken jullie ook met EPDM?", a: "Ja. We zijn gespecialiseerd in bitumen, maar voeren ook werkzaamheden aan EPDM-daken uit." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie of een vrijblijvende offerte aan."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Daklekkage of spoed", "Dakrenovatie", "Gratis dakinspectie", "Dakreparatie", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de aanbouw, er blijft water op staan",
    belofte: "We proberen binnen 24 uur te reageren."
  }
};

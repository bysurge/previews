// Wildhagen Daktechniek & Onderhoud (Breda). Bron: wildhagen-dakdekkers.nl + Google (4,6 / 39). Zie content.md.
// Alleen eigen foto's (Google-profiel + projectfoto's van hun site); stockfoto's van hun site niet gebruikt.
// Geen 06 gevonden: kanaal e-mail, geen WhatsApp-knoppen.
window.SITE = {
  naam: "Wildhagen Dakdekkers",
  kortNaam: "Wildhagen",
  plaats: "Breda",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Breda en West-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 52,
  kleuren: { brand: "#2a1416", accent: "#b0222f" },
  telefoon: "076 700 27 90",
  telBel: "+31767002790",
  whatsapp: false,
  email: "info@wildhagen-dakdekkers.nl",
  adres: ["Weidehek 66 C", "4824 AS Breda"],
  kvk: "61169412",
  google: { score: "4,6", aantal: "39" },
  ctaTekst: "Vraag een offerte aan",
  navCta: "Offerte",
  voetTekst: "Kleinschalig dakdekkersbedrijf uit Breda. Reparatie, onderhoud en renovatie van platte daken en pannendaken in West-Brabant, sinds 2016.",

  hero: {
    regels: ["Uw dak in", "goede handen."],
    tekst: "Wildhagen Dakdekkers uit Breda repareert, onderhoudt en vernieuwt platte daken en pannendaken in heel West-Brabant. Een lokale vakman, geen landelijke keten.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "40% 55%",
    fotoAlt: "Dakkapel met zinken afwerking op een pannendak, door Wildhagen",
    donker: true,
    punten: ["Sinds 2016 in Breda", "10 jaar garantie op nieuwe dakwerken", "Bij spoed 24/7 bereikbaar"]
  },

  spoed: {
    titel: "Lekkage? Bel direct",
    tekst: "Bij spoed zijn we 24/7 bereikbaar. Een forse lekkage krijgt bij ons de hoogste prioriteit."
  },

  marquee: ["Daklekkage", "Platte daken", "Pannendaken", "Nokvorst reparatie", "Schoorsteenrenovatie", "Lood- en zinkwerk", "Dakisolatie", "Dakinspectie", "Dakrenovatie", "Gevelrenovatie"],

  intro: {
    kicker: "Over Wildhagen",
    tekst: "Een dak laat u niet vervangen door de eerste de beste. Wij kijken eerst waar het probleem echt zit, en lossen het dan in één keer goed op. Zo voorkomen we dat het terugkomt.",
    stats: [
      { getal: "2016", label: "Dakdekker in Breda sinds" },
      { getal: "10 jaar", label: "Garantie op nieuwe dakwerken" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Wat we voor u doen",
    tekst: "Gespecialiseerd in reparatie en onderhoud van platte daken en pannendaken. Ook voor renovatie en isolatie.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Daklekkage verhelpen", soort: "Daklekkage", foto: "img/pannendak2.jpg", pos: "50% 50%", tekst: "Een lekkage lijkt soms klein, maar vocht tast snel isolatie en houtwerk aan. We zoeken de oorzaak, niet alleen het gevolg, zodat het niet terugkomt.",
        punten: ["Snel ter plaatse", "Oorzaak eerst", "Ook stormschade"] },
      { naam: "Platte daken", soort: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%", tekst: "Platte daken vragen kennis van waterafvoer, detaillering en materiaal. We werken met duurzame bitumen systemen die tegen weer en wind kunnen.",
        punten: ["Reparatie en vervanging", "Bitumen dakbedekking", "Woningen en bedrijfspanden"] },
      { naam: "Pannendaken", soort: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 50%", tekst: "Kapotte of verschoven dakpannen, een lekkende nokvorst of een dak dat aan vernieuwing toe is. We repareren waar het kan en renoveren waar het moet.",
        punten: ["Dakpannen vervangen", "Nokvorst reparatie", "Complete renovatie"] },
      { naam: "Schoorsteenrenovatie", soort: "Schoorsteenrenovatie", foto: "img/schoorsteen2.jpg", pos: "50% 45%", tekst: "Afhankelijk van de staat van uw schoorsteen voegen we opnieuw, vernieuwen we de afdekplaat of het loodwerk, of bouwen we hem deels opnieuw op.",
        punten: ["Voegwerk en afdekplaat", "Lood rond de schoorsteen", "Inspectie vooraf"] }
    ],
    meer: [
      { naam: "Lood- en zinkwerk", tekst: "Dakgoten, aansluitingen en loodslabben, netjes en waterdicht afgewerkt." },
      { naam: "Dakisolatie", tekst: "Voor platte daken en pannendaken. Onze isolatie-expert geeft u gratis advies over de beste oplossing." },
      { naam: "Dakinspectie", tekst: "Is uw dak ouder dan 5 jaar? Een periodieke inspectie vangt slijtage op tijd af, met een eerlijk advies." },
      { naam: "Gevelrenovatie", tekst: "Ook voor uw gevel kunt u bij ons terecht." }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Ons werk",
    titel: "Daken in Breda en omgeving",
    tekst: "Een greep uit ons werk.",
    items: [
      { foto: "img/dakkapel.jpg", label: "Dakkapel", sub: "Plat dak en zinkwerk op een dakkapel", pos: "50% 50%" },
      { foto: "img/luchtfoto.jpg", label: "Platte daken", sub: "Nieuwe dakbedekking op de aanbouw", pos: "50% 50%" },
      { foto: "img/schoorsteen3.jpg", label: "Schoorsteen", sub: "Nieuwe afdekking", pos: "50% 50%" },
      { foto: "img/zink.jpg", label: "Zinkwerk", sub: "Strak afgewerkte dakrand", pos: "50% 60%" },
      { foto: "img/gevel.jpg", label: "Gevelrenovatie", sub: "Gevel weer als nieuw", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    kicker: "Zo werken we",
    titel: "Eerst kijken, dan doen",
    tekst: "Duidelijke afspraken en een eerlijk advies, afgestemd op de staat van uw dak.",
    foto: "img/bus-huis.jpg", fotoPos: "50% 50%", fotoAlt: "Bus van Wildhagen bij een woning in Breda",
    stappen: [
      { naam: "Contact", tekst: "Bel ons of laat een bericht achter. Bij lekkage helpen we u zo snel mogelijk." },
      { naam: "Inspectie", tekst: "We bekijken uw dak, zoeken de oorzaak en vertellen eerlijk wat er nodig is." },
      { naam: "Heldere offerte", tekst: "U krijgt een transparante offerte, zonder verrassingen achteraf." },
      { naam: "Vakwerk met garantie", tekst: "We voeren het werk uit met A-merk materialen. Op nieuwe dakwerken krijgt u 10 jaar garantie." }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "Tot 10 jaar garantie",
    tekst: "Op reparatie en onderhoud krijgt u 3 maanden tot 10 jaar garantie, afhankelijk van het werk. Op nieuwe dakwerken altijd 10 jaar. Daarnaast geldt de fabrieksgarantie op materialen, zoals 30 jaar op de meeste dakpannen en op EPDM.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Sinds 2016 dakdekker in Breda",
        "Direct contact met uw dakdekker",
        "Transparante offertes zonder verrassingen",
        "Alleen A-merk materialen",
        "Jaarlijks bijgeschoold in nieuwe technieken",
        "Bij spoed 24/7 bereikbaar"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wij hadden een flinke lekkage die nacht. Heb in de ochtend meerdere bedrijven gebeld, helaas was iedereen vol gepland of nam niet op. Wildhagen belde me heel snel terug. En stond binnen een halfuur op mijn stoep … Die nacht weer regen en alles bleef droog.", naam: "Machteld den B." },
      { tekst: "Klantvriendelijk, hebben mij voorzien van goede en duidelijke informatie. Zijn professioneel en netjes te werk gegaan. Ook sneller klaar dan ik had verwacht.", naam: "Kris N." },
      { tekst: "Het dak van het huis van mijn broer lekte ernstig door onregelmatig onderhoud. Dit werd deskundig en professioneel afgehandeld … Wij zijn zeer tevreden over de geleverde service en kwaliteit.", naam: "Mark van der E." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een lokale vakman, geen keten",
    rol: "Wildhagen Daktechniek & Onderhoud, Breda",
    tekst: [
      "Wildhagen is een kleinschalig dakdekkersbedrijf uit Breda, gespecialiseerd in reparatie en onderhoud van platte daken en pannendaken. Onze visie: doe waar je goed in bent.",
      "Omdat stilstand achteruitgang is, volgen we elk jaar opleidingen in de nieuwste technieken. En we zijn er trots op dat steeds meer klanten ons vinden via mond-tot-mondreclame."
    ],
    foto: "img/bussen.jpg", fotoPos: "50% 50%", fotoAlt: "De bussen van Wildhagen Dak & Geveltechniek",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Werkgebied",
    tekst: "We werken in een afgebakend gebied rond Breda. Zo zijn we snel bij u en houden we de reiskosten laag.",
    plaatsen: ["Breda", "Oosterhout", "Tilburg", "Roosendaal", "Waalwijk", "Etten-Leur", "Bergen op Zoom", "Dongen", "Prinsenbeek", "Gilze en Rijen", "Zundert", "Gorinchem"]
  },

  faq: [
    { v: "Ik heb een lekkage. Wat nu?", a: "Bel ons op 076 700 27 90. Bij spoed zijn we 24/7 bereikbaar en een forse lekkage krijgt de hoogste prioriteit." },
    { v: "Hoeveel garantie krijg ik?", a: "Op reparatie en onderhoud 3 maanden tot 10 jaar, afhankelijk van het werk. Op nieuwe dakwerken 10 jaar. Daarnaast geldt de fabrieksgarantie op materialen." },
    { v: "Wanneer is een dakinspectie verstandig?", a: "Is uw dak ouder dan 5 jaar, dan adviseren we een periodieke inspectie. Zo signaleren we slijtage vroeg en voorkomt u grote kosten." },
    { v: "In welke plaatsen werken jullie?", a: "In West-Brabant, onder meer Breda, Oosterhout, Tilburg, Roosendaal, Waalwijk en Etten-Leur. Twijfelt u? Vraag het ons gerust." }
  ],

  band: {
    foto: "img/platdak.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Neem vrijblijvend contact op. We kijken graag met u mee."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Laat een bericht achter of bel ons op 076 700 27 90. We nemen zo snel mogelijk contact met u op.",
    formTitel: "Aanvraag",
    onderwerpen: ["Daklekkage", "Plat dak", "Pannendak", "Schoorsteen", "Lood- en zinkwerk", "Dakisolatie", "Dakinspectie", "Anders"],
    voorbeeld: "Bijvoorbeeld: na de storm lekt het bij de schoorsteen, kunnen jullie komen kijken?",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

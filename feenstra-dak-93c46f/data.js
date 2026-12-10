// Feenstra Dakbeheer (Hoorn). Bron: feenstra-dakbeheer.nl (10-12, one-pager + privacy) + Google (4,9 / 92). Zie content.md.
// Vindbaar-lead: hun site is al redelijk. Eigenaar (Jordy) staat alleen in Google-reviews, niet op hun site -> bedrijfsnaam + "jullie".
// Logo = hun eigen inline-SVG (kleur vervangen door hun groen / wit). Kleuren uit hun eigen CSS (groen #2A3D34, goud #A08C69).
// Alleen eigen foto's (site + Google-profiel); foto's zijn max 1100px breed.
window.SITE = {
  naam: "Feenstra Dakbeheer",
  kortNaam: "Feenstra Dakbeheer",
  plaats: "Hoorn",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Hoorn en heel Noord-Holland",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoHoogte: 38,
  kleuren: { brand: "#2A3D34", accent: "#A08C69", ink: "#1E2B25" },
  telefoon: "06 41438308",
  telefoonIntl: "31641438308",
  telBel: "+31641438308",
  email: "info@feenstra-dakbeheer.nl",
  adres: ["Tjalk 3", "1625 EA Hoorn"],
  kvk: "66357306",
  google: { score: "4,9", aantal: 92 },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Hoorn, sinds 2016 op daken in heel Noord-Holland. Dakrenovatie, dakisolatie, lood- en zinkwerk en spoedreparatie bij lekkage, met 10 jaar garantie op volledige renovaties.",

  hero: {
    regels: ["Een dak", "waar u weer", "op kunt bouwen."],
    tekst: "Dakrenovatie, dakisolatie en spoedreparatie bij lekkage. Van een losse nokvorst tot een compleet nieuw plat dak, in Hoorn en heel Noord-Holland.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoPosMobiel: "35% 50%",
    fotoAlt: "Nieuw plat dak met nieuwe nokvorsten in de voorgrond, gelegd door Feenstra Dakbeheer",
    donker: true,
    punten: ["10 jaar garantie op renovaties", "Geen voorrijkosten in Noord-Holland", "Sinds 2016"]
  },

  spoed: {
    titel: "Lekkage? Wij komen snel.",
    tekst: "Bij spoed daklekkage zorgen we eerst voor een noodreparatie, daarna plannen we het herstel. In heel Noord-Holland."
  },

  marquee: ["Hellende daken", "Platte daken", "EPDM", "Bitumen", "Nokvorsten", "Dakisolatie", "Lood- en zinkwerk", "Dakgoten", "Lekkageservice"],

  intro: {
    kicker: "Dakdekker in Hoorn",
    tekst: "Wij bouwen op vertrouwen en kwaliteit. Een eerlijke offerte zonder voorrijkosten, duidelijke afspraken en een dak dat weer jaren droog blijft.",
    stats: [
      { getal: "2016", label: "Sinds dat jaar op daken in Noord-Holland" },
      { getal: "10 jaar", label: "Garantie op volledige renovaties" },
      { getal: "€ 0", label: "Voorrijkosten voor inspectie en offerte" },
      { getal: "4,9", label: "Uit 92 Google-reviews" }
    ]
  },

  diensten: {
    titel: "Onze dakdiensten",
    tekst: "Hellend of plat, klein of groot: wij zorgen voor een complete en duurzame oplossing, met de focus op waterdichte zekerheid.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakbedekking en renovatie", foto: "img/plat.jpg", pos: "50% 60%",
        tekst: "Van hellende daken tot platte daken met EPDM en bitumen. Wij garanderen een complete, duurzame renovatie.",
        punten: ["EPDM (Resitrix) en bitumen", "Hellende en platte daken", "10 jaar garantie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Een goed geïsoleerd dak bespaart energie en verhoogt het comfort. Wij plaatsen hoogwaardige isolatie volgens de nieuwste standaarden.",
        punten: ["Minder warmteverlies", "Meer wooncomfort", "Volgens de nieuwste standaarden"] },
      { naam: "Onderhoud en lekkageservice", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Voorkom grote schade met preventief onderhoud en dakinspecties. Bij spoed daklekkage zijn we er snel, in heel Noord-Holland.",
        punten: ["Dakinspectie", "Spoedreparatie bij lekkage", "Nokvorsten vervangen"] }
    ],
    meer: [
      { naam: "Nokvorsten", tekst: "Nokvorst vervangen of renoveren op hellende daken, strak en waterdicht." },
      { naam: "Lood- en zinkwerk", tekst: "Goten, slabben, kilgoten en schoorstenen: vakkundig vernieuwd." },
      { naam: "Kunststof dakbedekking", tekst: "EPDM Resitrix voor platte daken en dakkapellen, nieuw of als renovatie." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Onze gerealiseerde dakprojecten",
    tekst: "Eigen werk, in en rond Hoorn.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak tussen de daken", sub: "Bitumen dakbedekking", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Strak afgewerkte dakrand", sub: "EPDM Resitrix", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Nieuwe nokvorst", sub: "Hellende daken", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Goot en dakrand", sub: "Lood- en zinkwerk", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Strak afgewerkt plat dak", sub: "Nieuw en renovatie", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, van de eerste foto tot de oplevering.",
    stappen: [
      { naam: "Stuur een foto of bel", tekst: "Via WhatsApp, telefoon of e-mail. Zo weten we meteen waar het om gaat." },
      { naam: "Inspectie en offerte", tekst: "We komen kijken zonder voorrijkosten binnen Noord-Holland en u krijgt een duidelijke offerte." },
      { naam: "Vakkundig uitgevoerd", tekst: "Op de afgesproken datum gaan we aan de slag. Bij lekkage eerst een noodreparatie." },
      { naam: "10 jaar garantie", tekst: "Op volledige dakrenovaties krijgt u 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Voor ons monumentale pand zochten we met spoed een dakdekker omdat we lekkage hadden … Alles verliep zoals besproken. … Zoek je een betrouwbare, kundige en hardwerkende dakdekker, dan is Jordy de juiste man!", naam: "Bibi T." },
      { tekst: "Zeer kundig persoon. Alles volgens afspraak en tot uiterste tevredenheid uitgevoerd. Je merkt dat dit echt een professional is, met veel passie voor zijn werk.", naam: "Frank B." },
      { tekst: "Wat ik fijn vind, is dat hij eerlijk zegt, als hij het druk heeft. En je niet aan 'n lijntje houdt met beloftes die hij niet na kan komen zoals velen in de bouw.", naam: "Afra G." }
    ]
  },

  over: {
    kicker: "Waarom Feenstra", navNaam: "Waarom wij",
    titel: "Wij bouwen op vertrouwen en kwaliteit",
    rol: "Feenstra Dakbeheer, Hoorn",
    tekst: [
      "Sinds 2016 werken we op daken in heel Noord-Holland: van losse nokvorsten tot een compleet nieuw plat dak.",
      "Zekerheid staat voorop. Daarom krijgt u op al onze volledige dakrenovaties 10 jaar garantie, en rekenen we binnen Noord-Holland geen voorrijkosten voor inspecties en offertes."
    ],
    foto: "img/over.jpg", fotoPos: "50% 55%", fotoAlt: "Nieuw EPDM-dak op een dakkapel, gelegd door Feenstra Dakbeheer",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Hoorn en heel Noord-Holland",
    tekst: "Vanuit Hoorn werken we in de hele regio en in heel Noord-Holland.",
    plaatsen: ["Hoorn", "Zwaag", "Blokker", "Berkhout", "Enkhuizen", "Medemblik", "Purmerend", "Alkmaar"]
  },

  faq: [
    { v: "Rekenen jullie voorrijkosten?", a: "Nee. Binnen Noord-Holland rekenen we geen voorrijkosten voor inspecties en offertes." },
    { v: "Hoeveel garantie krijg ik?", a: "Op al onze volledige dakrenovaties krijgt u 10 jaar garantie." },
    { v: "Ik heb een lekkage. Kunnen jullie snel komen?", a: "Bij spoed daklekkage bieden we snelle service in heel Noord-Holland. Stuur gerust een foto via WhatsApp." },
    { v: "Werken jullie aan platte én hellende daken?", a: "Ja. Van nokvorsten en dakpannen op hellende daken tot EPDM en bitumen op platte daken." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Stuur een foto via WhatsApp of bel. We komen kijken zonder voorrijkosten."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er speelt, dan nemen we snel contact met u op. Een foto via WhatsApp helpt ons meteen op weg.",
    onderwerpen: ["Lekkage of spoed", "Dakrenovatie", "Plat dak (EPDM / bitumen)", "Nokvorsten", "Dakisolatie", "Lood- en zinkwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: nokvorsten liggen los en er lekt water op zolder",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

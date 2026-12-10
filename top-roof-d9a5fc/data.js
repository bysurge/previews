// Top-Roof, Eindhoven. Bron: top-roof.nl (10-12) + Google (4,9 uit 68). Zie content.md en google.md.
// Alle foto's eigen (site + Google-profiel). Stockfoto's en AI-beeld van hun site niet gebruikt.
// Review "Topservice van Top-Roof!" staat op hun site onder een andere naam dan op Google: niet gebruikt.
window.SITE = {
  naam: "Top-Roof",
  kortNaam: "Top-Roof",
  plaats: "Eindhoven",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Eindhoven, specialist in platte daken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 36,
  kleuren: { brand: "#171f2e", accent: "#c4573a" },
  telefoon: "06 50 96 41 79",
  telefoonIntl: "31650964179",
  telBel: "+31650964179",
  email: "info@top-roof.nl",
  adres: ["De Greefstraat 2", "5622 GJ Eindhoven"],
  google: { score: "4,9", aantal: "68" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekker uit Eindhoven, gespecialiseerd in platte daken. Reparatie, renovatie, isolatie en lekkages, met eigen vakmensen en 10 tot 20 jaar garantie.",

  hero: {
    regels: ["Platte daken.", "Daar zijn we goed in."],
    tekst: "Top-Roof repareert, isoleert en renoveert platte daken in Eindhoven en de dorpen eromheen. Met eigen vakmensen, een eerlijk advies en 10 tot 20 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Dakdekkers van Top-Roof op een nieuw opgeleverd plat dak",
    donker: true,
    punten: ["Specialist in platte daken sinds 1998", "Geen voorrijkosten", "10 tot 20 jaar garantie"]
  },

  marquee: ["Plat dak", "Dakrenovatie", "Dakreparatie", "Daklekkage", "Dakisolatie", "Bitumen", "Dakinspectie", "Lood- en zinkwerk", "Houtwerk", "Dakgoten"],

  spoed: {
    titel: "Daklekkage? Wij zijn snel ter plaatse.",
    tekst: "Lekt uw dak bij regen? Bel of app ons direct. Stuur gerust eerst een paar foto's via WhatsApp, dan weten we meteen wat we mee moeten nemen.",
    knop: "Bel 06 50 96 41 79"
  },

  intro: {
    kicker: "Top-Roof",
    tekst: "Wij focussen ons op platte daken, voor particulieren en bedrijven. Dakwerk, isolatie, hout, zinkwerk en goten: alles in eigen beheer, door een vast team dat elkaar door en door kent.",
    stats: [
      { getal: "2500+", label: "Projecten afgerond" },
      { getal: "10-20", label: "Jaar garantie op ons werk" },
      { getal: "€ 0", label: "Voorrijkosten" },
      { getal: "Gratis", label: "Dakinspectie vooraf" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Eigenaar Danny komt zelf langs om uw dak te inspecteren, op te meten en u eerlijk te adviseren. Daarna krijgt u een offerte op maat.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "Toe aan een compleet nieuw plat dak? Wij verzorgen de renovatie met het beste materiaal en met garantie.",
        punten: ["Oude bedekking eraf", "Nieuwe isolatie mogelijk", "10 tot 20 jaar garantie"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Beschadiging, slijtage of een aanpassing aan het huis? Wij repareren uw dak vakkundig en met garantie.",
        punten: ["Scheuren en blazen", "Aansluitingen en randen", "Ook hout en lood"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 55%",
        tekst: "Last van een lekkage? Wij zijn snel ter plaatse om de oorzaak te vinden en het op te lossen, tegen een eerlijke prijs.",
        punten: ["Snel ter plaatse", "Oorzaak opgespoord", "Eerlijke prijs"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 45%",
        tekst: "Een goed geïsoleerd plat dak houdt de warmte binnen en verlaagt uw energierekening. Wij isoleren en dekken in één keer af.",
        punten: ["Isolatie op het dak", "Direct nieuwe bedekking", "Lagere energiekosten"] },
      { naam: "Plat dak onderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Met tijdig onderhoud gaat uw plat dak jaren langer mee. Wij controleren en herstellen kleine gebreken voordat het lekt.",
        punten: ["Controle en herstel", "Ook daken met grind", "Dakgoten en afvoeren"] },
      { naam: "Gratis dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Twijfelt u over de staat van uw dak? Wij komen gratis kijken en vertellen eerlijk wat er nodig is, zonder verplichting.",
        punten: ["Gratis en vrijblijvend", "Eerlijk advies", "Geen voorrijkosten"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit ons werk in Eindhoven en de dorpen eromheen.",
    items: [
      { foto: "img/p-wit.jpg", label: "Groot plat dak, strak afgewerkt", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p-pir.jpg", label: "Nieuwe isolatie op het dak", sub: "Dakisolatie", pos: "50% 50%" },
      { foto: "img/p-osb.jpg", label: "Nieuw dakbeschot onder de bedekking", sub: "Houtwerk", pos: "50% 50%" },
      { foto: "img/p-banner.jpg", label: "Isoleren en dekken in één keer", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p-licht.jpg", label: "Lichte toplaag op een plat dak", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "10 tot 20 jaar garantie op ons werk",
    tekst: "Wij voeren alle werkzaamheden in eigen beheer uit en werken alleen met gecertificeerde materialen. Omdat we brandveilig werken, kiezen steeds meer partijen voor ons. Kunnen we onverhoopt iets niet zelf, dan overleggen we dat altijd eerst met u.",
    lijst: {
      titel: "Waarom Top-Roof",
      punten: ["Alleen eigen vakmensen", "Danny komt zelf langs voor advies", "Geen voorrijkosten", "Netjes en volgens afspraak", "Voor particulieren en bedrijven"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "6 jaar geleden dak vernieuwd, maar recent een vochtprobleem bij de dakdoorvoer van de wasdroger. Supersnel na telefonisch contact al aan de deur voor inspectie en probleem opgelost.", naam: "Mandy R." },
      { tekst: "Goed, betrouwbaar en professioneel. Gewoon een dikke 10. Heeft meerdere daken gedaan hier op het Sprookjesbosch in Eindhoven.", naam: "Corné M." },
      { tekst: "Een klein weekje 2 toppers op het dak gehad die mijn hele dak geïsoleerd hebben en nieuwe dakbedekking hebben aangebracht. … Professioneel advies, denken in oplossingen en hebben hart voor het vak. Mooi resultaat!", naam: "Patrick V." },
      { tekst: "Zelfs tussen de feestdagen, oudejaarsdag en op zaterdag tussen de vele regenbuien door werd de klus gedaan. Mooi werk!", naam: "Jan V.", sterren: 4 }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Klein bedrijf, direct contact",
    tekst: [
      "Top-Roof is een kleinschalig bedrijf met een team van ervaren vakspecialisten. Eigenaar Danny Knipa zit al ruim twintig jaar in het vak en staat in Eindhoven en omgeving bekend als betrouwbare dakdekker.",
      "Vraagt u een offerte aan, dan komt Danny persoonlijk langs om uw dak te inspecteren, op te meten en u eerlijk te adviseren. Ons team is goed op elkaar ingespeeld: dat zorgt voor een snel en strak resultaat."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Woning met steiger en bord van Top-Roof",
    knop: "Bel Danny gerust"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Helder, persoonlijk en zonder verrassingen.",
    stappen: [
      { naam: "Contact", tekst: "U belt, appt of vult het formulier in. Foto's sturen mag ook." },
      { naam: "Inspectie bij u thuis", tekst: "Danny komt langs, bekijkt en meet uw dak op. Gratis en zonder voorrijkosten." },
      { naam: "Offerte op maat", tekst: "U krijgt een eerlijk advies en een duidelijke offerte." },
      { naam: "Uitvoering met garantie", tekst: "Ons eigen team voert het werk netjes uit, met 10 tot 20 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "Eindhoven en de dorpen eromheen",
    tekst: "Vanuit onze bedrijfshal in Eindhoven werken we in de hele regio. Twijfelt u of we bij u langskomen? Vraag het gerust.",
    plaatsen: ["Eindhoven", "Veldhoven", "Best", "Oirschot", "Oostelbeers", "Middelbeers", "Nuenen", "Valkenswaard", "Son en Breugel"]
  },

  faq: [
    { v: "Rekenen jullie voorrijkosten?", a: "Nee, wij rekenen geen voorrijkosten. Ook de dakinspectie is gratis en vrijblijvend." },
    { v: "Hoeveel garantie krijg ik?", a: "U krijgt 10 tot 20 jaar garantie op de uitgevoerde werkzaamheden, afhankelijk van het werk en het materiaal." },
    { v: "Werken jullie met eigen mensen?", a: "Ja. We sturen alleen ons eigen personeel. Zo kennen en vertrouwen we iedereen die bij u op het dak staat." },
    { v: "Doen jullie ook hout- en zinkwerk?", a: "Ja. Is uw houtwerk of loodwerk aan vernieuwing toe, dan nemen we dat mee. Zo is alles in één keer goed." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker, we werken voor zowel particuliere als zakelijke klanten." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "Plan een gratis dakinspectie. Geen voorrijkosten, wel eerlijk advies."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er aan uw dak speelt. Foto's via WhatsApp maken het inschatten makkelijker.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Dakrenovatie", "Dakreparatie", "Dakisolatie", "Onderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij harde regen",
    belofte: "Altijd vrijblijvend, zonder voorrijkosten."
  }
};

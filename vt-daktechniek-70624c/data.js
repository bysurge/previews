// VT Daktechniek, Woerden. Bron: vtdaktechniek.nl (10-12, one-page site) + Google (4,9 uit 27, Leidekkersweg 30 Woerden). Zie content.md.
// Alle foto's eigen (projectfoto's van hun site + Google-profiel). Geen KvK op hun site gevonden: weggelaten.
window.SITE = {
  naam: "VT Daktechniek",
  kortNaam: "VT Daktechniek",
  plaats: "Woerden",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Woerden, specialist in bitumen, zink en lood",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 62,
  kleuren: { brand: "#161616", accent: "#c62a2f" },
  telefoon: "06 18 02 05 30",
  telefoonIntl: "31618020530",
  telBel: "+31618020530",
  email: "info@vtdaktechniek.nl",
  adres: ["Leidekkersweg 30", "3449 JJ Woerden"],
  google: { score: "4,9", aantal: "27" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "Offerte via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Woerden. Bitumen dakbedekking, dakisolatie, zink- en loodwerk, houtrotherstel en dakonderhoud voor VvE's.",

  hero: {
    regels: ["Specialist in dak,", "zink en renovatie."],
    tekst: "VT Daktechniek is uw dakdekker in Woerden. Voor particulieren, VvE's en bedrijven: van een kleine reparatie tot een complete dakrenovatie, betrouwbaar en tot in detail afgewerkt.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekker van VT Daktechniek legt bitumen op een groot plat dak",
    donker: true,
    punten: ["10+ jaar garantie", "Geen voorrijkosten", "VCA-gecertificeerd"]
  },

  marquee: ["Bitumen dakbedekking", "Dakisolatie", "Zinkwerk", "Voeglood vervangen", "Houtrot herstel", "VvE-onderhoud", "Daklekkage", "Dakrenovatie", "Groendak voorbereiding"],

  spoed: {
    titel: "Daklekkage of stormschade? Bel direct.",
    tekst: "We staan paraat om verdere waterschade te voorkomen. Bel ons, of stuur eerst een paar foto's via WhatsApp.",
    knop: "Bel 06 18 02 05 30"
  },

  intro: {
    kicker: "VT Daktechniek",
    tekst: "Geen smoesjes en geen verborgen kosten. We komen onze beloftes na, werken uitsluitend met A-merken en leveren elk dak strak en waterdicht op, met een garantiecertificaat op materialen en montage.",
    stats: [
      { getal: "10+", label: "Jaar ervaring" },
      { getal: "10+ jaar", label: "Garantie" },
      { getal: "4,9", label: "Op Google" },
      { getal: "€ 0", label: "Voorrijkosten" }
    ]
  },

  diensten: {
    titel: "Alles voor een dak dat jaren meegaat",
    tekst: "Van bitumen en zinkwerk tot houtrot en VvE-onderhoud. U krijgt vooraf een heldere offerte met een vaste prijs.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Dubbellaagse dakrollen van A-merken, naadloos gebrand. Onderhoudsvrij en bestand tegen hitte, vorst en zware regen.",
        punten: ["Waterdicht en UV-bestendig", "Levensduur van 25 tot 30 jaar", "Strakke randen en hemelwaterafvoer"] },
      { naam: "Zinkwerk", foto: "img/zink.jpg", pos: "50% 60%",
        tekst: "Dakgoten, regenpijpen, deklijsten en zijwangen, volledig op maat gemaakt en gesoldeerd. Strak, luxe en tot 40 jaar mee.",
        punten: ["Zinken dakgoten op maat", "Regenpijpen en deklijsten", "Nauwelijks onderhoud"] },
      { naam: "Voeglood vervangen", foto: "img/goot.jpg", pos: "50% 50%",
        tekst: "Vochtplekken onder het dak of bij de schoorsteen? Meestal is het oude voeglood de boosdoener. We vervangen het door zwaar lood en voegen netjes af.",
        punten: ["Schadevrij uitslijpen", "Zwaar lood, code 18 of hoger", "Afgevoegd met specie op kleur"] },
      { naam: "Houtrot herstel", foto: "img/houtrot.jpg", pos: "50% 50%",
        tekst: "Aangetast hout halen we volledig weg. We versterken de constructie en bouwen het dakbeschot weer veilig op, vóór er nieuw bitumen overheen gaat.",
        punten: ["Rot hout volledig verwijderd", "Draagbalken versterkt", "Nieuw dakbeschot van OSB"] },
      { naam: "Dakisolatie", foto: "img/naden.jpg", pos: "50% 50%",
        tekst: "Tot 30% van de warmte verdwijnt via een ongeïsoleerd dak. Met PIR- of EPS-platen verlaagt u uw energierekening en woont u comfortabeler.",
        punten: ["Hoge Rc-waarde", "Warm in de winter, koel in de zomer", "Wortelwerend voor een groendak"] },
      { naam: "VvE-dakonderhoud", foto: "img/vve.jpg", pos: "50% 50%",
        tekst: "Voor VvE-besturen en beheerders: heldere rapportages die aansluiten op uw MJOP, en uitvoering met minimale overlast voor bewoners.",
        punten: ["Inspectie en MJOP-advies", "Veilig volgens VCA en ARBO", "Duidelijke communicatie naar bewoners"] }
    ],
    meer: [
      { naam: "Gratis dakinspectie", tekst: "We kijken kosteloos naar uw dak en brengen de aandachtspunten eerlijk in kaart." },
      { naam: "Daklekkage", tekst: "Snel ter plaatse bij lekkage of stormschade, om verdere waterschade te voorkomen." },
      { naam: "Groendak voorbereiding", tekst: "Wortelwerende dakbedekking als stevige basis voor een sedumdak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Recent opgeleverd",
    titel: "Strak tot in de details",
    tekst: "Een greep uit onze recent opgeleverde daken en zinkwerk.",
    items: [
      { foto: "img/lichtkoepels.jpg", label: "Plat dak met lichtkoepels", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/dakrand.jpg", label: "Dakrand en aansluiting op pannendak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/platdak.jpg", label: "Nieuw dak op een stadspand", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/aanbouw.jpg", label: "Dakkapel en aanbouw", sub: "Afwerking", pos: "50% 50%" },
      { foto: "img/schuur.jpg", label: "Nieuw dak en daklijsten", sub: "Schuur", pos: "50% 55%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid voorop",
    titel: "Garantie, zwart op wit",
    tekst: "U krijgt van ons een garantiecertificaat op materialen en montage. En we bespreken vooraf het budget en de materialen tot in detail, dus geen verrassingen achteraf.",
    jaren: [
      { jaar: "10+ jaar", tekst: "Garantie op materialen en montage, met certificaat" }
    ],
    lijst: {
      titel: "Waarom klanten voor ons kiezen",
      punten: ["Geen voorrijkosten", "Gratis dakinspectie", "Vaste, eerlijke prijzen", "Uitsluitend A-merken", "Spoedservice bij lekkage"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De communicatie was vanaf het begin prettig en duidelijk. Afspraken worden nagekomen en er wordt eerlijk en vakkundig advies gegeven. … Alles is netjes en vakkundig uitgevoerd en de werkplek werd keurig achtergelaten.", naam: "Nien" },
      { tekst: "Prettig contact, mooi en zeer vakkundig werk geleverd. Vakmensen met liefde voor hun vak! Zeker aan te raden.", naam: "Sam A." },
      { tekst: "Hij communiceert duidelijk, denkt goed met je mee en komt met passende oplossingen. Hij bespreekt alles netjes vooraf en legt goed uit wat hij gaat doen, zodat je precies weet waar je aan toe bent.", naam: "Amine" },
      { tekst: "Heel net bedrijf dat keurig werk levert. Ik heb het dak van mijn dubbele garage laten vervangen en alle onverwachte issues werden keurig opgelost. 100% tevreden en scherp geprijsd.", naam: "Stephan A." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Langdurige relaties, gewoon door beloftes na te komen",
    tekst: [
      "VT Daktechniek is gespecialiseerd in dakwerk, isolatie, zink- en loodwerk. Met meer dan tien jaar vakmanschap werken we voor particulieren, VvE's en zakelijke klanten.",
      "We komen langs, meten alles nauwkeurig in en leggen eerlijk uit wat er nodig is. Tijdens het werk houden we de overlast zo klein mogelijk, en we leveren bezemschoon op."
    ],
    foto: "img/team.jpg", fotoPos: "50% 50%", fotoAlt: "Werkkleding van VT Daktechniek op een dak in uitvoering",
    knop: "Bel of app ons"
  },

  werkwijze: {
    titel: "Geen verrassingen achteraf",
    tekst: "Een strak proces, van de eerste inspectie tot de oplevering.",
    stappen: [
      { naam: "De inspectie", tekst: "We komen langs, meten uw dak nauwkeurig in en beoordelen de technische staat. Kosteloos." },
      { naam: "Plan van aanpak", tekst: "U krijgt een duidelijke offerte met de materialen die we gebruiken en een vaste prijs." },
      { naam: "Vakkundige uitvoering", tekst: "We werken volgens de hoogste normen, met minimale overlast." },
      { naam: "Oplevering", tekst: "Bezemschoon opgeleverd, met garantie op materialen en montage." }
    ]
  },

  werkgebied: {
    titel: "Dakdekker in Woerden en omstreken",
    tekst: "Vanuit Woerden zijn we actief in Amsterdam, Utrecht, Den Haag, Rotterdam, Almere en omstreken. Twijfelt u of we bij u langskomen? Vraag het gerust."
  },

  faq: [
    { v: "Rekenen jullie voorrijkosten?", a: "Nee. We rekenen geen kosten om bij u te komen kijken. U betaalt pas als we een klus of reparatie uitvoeren." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Een goed gelegd bitumen dak van A-merken gaat ruim 25 tot 30 jaar mee. Is de constructie goed, dan kan een bestaand dak vaak worden overlaagd." },
    { v: "Welke garantie krijg ik?", a: "U krijgt meer dan 10 jaar garantie op materialen en montage, met een garantiecertificaat." },
    { v: "Ik heb vochtplekken bij de schoorsteen. Wat kan het zijn?", a: "In 90% van de gevallen is verouderd of gescheurd voeglood de oorzaak. We vervangen het door zwaar lood en voegen het weer netjes af." },
    { v: "Werken jullie ook voor VvE's?", a: "Ja. We maken inspecties en rapportages die aansluiten op uw meerjarenonderhoudsplan (MJOP), en voeren het werk uit met minimale overlast voor bewoners." }
  ],

  band: {
    foto: "img/bitumen.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Vraag een gratis dakinspectie aan. We brengen de aandachtspunten eerlijk in kaart, zonder voorrijkosten."
  },

  contact: {
    titel: "Direct een offerte of afspraak",
    tekst: "Acute lekkage, een verbouwing of een VvE-project? Vertel kort wat er speelt. Via WhatsApp kunt u meteen foto's sturen.",
    onderwerpen: ["Daklekkage", "Bitumen dakbedekking", "Dakisolatie", "Zinkwerk", "Voeglood", "Houtrot", "VvE-onderhoud", "Gratis dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek bij de schoorsteen, plat dak van de aanbouw",
    belofte: "Geen voorrijkosten, gratis dakinspectie."
  }
};

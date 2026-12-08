// Sluijter Dakwerken (Utrecht). Bron: sluijter-dakwerken.nl (8-12) + Google (4,8 / 43). Zie content.md.
// Foto's: Google-profiel (groot) + eigen site (klein, alleen in kaarten). Voor/na = hun eigen gesplitste foto van een pannendak.
window.SITE = {
  naam: "Sluijter Dakwerken",
  kortNaam: "Sluijter Dakwerken",
  plaats: "Utrecht",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Utrecht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 38,
  kleuren: { brand: "#161c15", accent: "#6fa833" },
  telefoon: "030 227 0351",
  telBel: "+31302270351",
  telefoonIntl: "31620082378",
  email: "info@sluijterdakwerken.nl",
  adres: ["2e Daalsedijk 8D", "3551 EJ Utrecht"],
  kvk: "51362953",
  google: { score: "4,8", aantal: "43" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Ervaren dakdekkers voor platte en schuine daken in de regio Utrecht. Renoveren, repareren, isoleren en onderhouden. 24/7 bereikbaar bij spoed.",

  hero: {
    regels: ["Je dak in", "goede handen", "in Utrecht."],
    tekst: "Renoveren, repareren of isoleren van je platte of schuine dak? Sluijter Dakwerken helpt je met een gediplomeerd team, eerlijk advies en de beste materialen.",
    foto: "img/hero.jpg", fotoPos: "60% 50%",
    fotoPosMobiel: "78% 50%",
    fotoAlt: "Dakdekker van Sluijter Dakwerken aan het werk op een plat dak",
    donker: true,
    punten: ["Gediplomeerde dakdekkers", "Gratis dakinspectie", "24/7 bereikbaar bij spoed"]
  },

  marquee: ["Bitumen", "Dakpannen", "Dakisolatie", "Dakrenovatie", "Dakreparatie", "Nokvorsten", "Dakgoten", "Stormschade", "Daklekkage", "Dakonderhoud"],

  spoed: {
    titel: "Daklekkage of stormschade? 24/7 bereikbaar.",
    tekst: "Bel direct of stuur een foto via WhatsApp. We komen snel langs en voorkomen verdere schade.",
    knop: "Bel 030 227 0351"
  },

  intro: {
    kicker: "Sluijter Dakwerken",
    tekst: "Problemen met je dak, of wil je het verbeteren? Onze ervaren dakdekkers lossen het snel en goed op. Eerlijk advies staat voorop: we adviseren wat het beste is voor jou, niet voor ons.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "43", tel: 43, label: "Google-reviews" },
      { getal: "24/7", label: "Bereikbaar bij spoed" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  voorNa: {
    titel: "Dakpannen vervangen",
    tekst: "Links de nieuwe pannen, rechts de oude. Schuif om het verschil te zien.",
    items: [
      { naam: "Pannendak", voor: "img/pannen-voor.jpg", na: "img/pannen-na.jpg" }
    ]
  },

  diensten: {
    titel: "Alles voor je dak",
    tekst: "Voor platte en schuine daken, kleine reparaties en grote projecten. Altijd met vrijblijvend advies op maat.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Je platte dak renoveren, onderhouden of repareren met bitumen dakbedekking. Strak gelegd en netjes afgewerkt.",
        punten: ["Renovatie", "Reparatie", "Onderhoud"] },
      { naam: "Dakpannen vervangen", foto: "img/dakpannen.jpg", pos: "50% 50%",
        tekst: "Bij slijtage of schade vervangen we je dakpannen. Je dak is weer waterdicht en je huis krijgt een frisse uitstraling.",
        punten: ["Losse pannen", "Compleet pannendak", "Nokvorsten renoveren"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Een geïsoleerd dak geeft een constante temperatuur in huis en lagere energiekosten. We isoleren platte en schuine daken.",
        punten: ["Plat dak isoleren", "Hoger wooncomfort", "Lagere energiekosten"] },
      { naam: "Daklekkage en reparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Een lekkage moet snel opgelost worden. We zoeken de oorzaak, doen zo nodig eerst een noodreparatie en maken het daarna goed.",
        punten: ["Snel ter plaatse", "Noodreparatie", "Stormschade"] },
      { naam: "Dakrenovatie", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Is je dak aan het eind van zijn levensduur? Met een renovatie is het weer jaren in topconditie, plat of schuin.",
        punten: ["Platte daken", "Schuine daken", "Advies op maat"] },
      { naam: "Dakonderhoud en dakgoten", foto: "img/nokvorsten.jpg", pos: "50% 50%",
        tekst: "Met een jaarlijks onderhoudscontract inspecteren en onderhouden we je dak regelmatig. Ook dakgoten repareren we.",
        punten: ["Onderhoudscontract", "Dakgoten repareren", "Geen verrassingen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk in de regio",
    tekst: "Platte daken, pannendaken en sedum: een greep uit onze projecten.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakbedekking op een plat dak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Sedumdak", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Lichtkoepel netjes ingewerkt", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Plat dak tussen de pannen", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Onderweg naar de volgende klus", sub: "Sluijter Dakwerken", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Transparant en zonder kleine lettertjes.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker aan het werk aan de dakrand van een plat dak",
    stappen: [
      { naam: "Aanvraag", tekst: "Bel, app of vul het formulier in met zoveel mogelijk informatie." },
      { naam: "Gratis dakinspectie", tekst: "We komen langs en bekijken je dak op locatie." },
      { naam: "Advies op maat", tekst: "Na de inspectie krijg je eerlijk advies en een vrijblijvende offerte." },
      { naam: "Uitvoering", tekst: "Bij akkoord gaan we snel aan de slag en laten we alles netjes achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "William heeft op ons dak een kleine reparatie gedaan en gaf, in tegenstelling tot collega bedrijven, adviezen die het beste voor ons waren en niet voor het bedrijf.", naam: "Rob C." },
      { tekst: "Mijn dakpannen laten vervangen. Nette prijs voor deze klus gevraagd. … Contact gezocht omdat ik bij het schoonmaken van de dakgoot 2 beschadigde dakpannen zag … Deze werden op korte termijn kosteloos vervangen. Wat een service!!", naam: "Dennis V." },
      { tekst: "Snelle service bij lekkage. Volgende dag al een noodreparatie gedaan. … Werken netjes, alles is mogelijk. Een aanrader voor dakwerken.", naam: "Eddy D." },
      { tekst: "Na geconstateerde dakschade goed en snel geholpen. Alles gemaakt voor een fatsoenlijke prijs dit volgens afspraak. En alles werd schoon en netjes achtergelaten.", naam: "Andre K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een gediplomeerd team uit Utrecht",
    tekst: [
      "Sluijter Dakwerken is al jaren de vertrouwde dakdekker in de regio Utrecht. Ons team bestaat uit goed opgeleide, gecertificeerde dakdekkers die elke klus met zorg en precisie uitvoeren.",
      "We luisteren naar je wensen en kiezen een oplossing die past bij je dak en je budget. Met spoed een dakdekker nodig? Bel William direct."
    ],
    foto: "img/over.jpg", fotoPos: "50% 92%", fotoAlt: "Het team van Sluijter Dakwerken bij een klus met hoogwerker",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We komen vrijblijvend langs voor een dakinspectie en je krijgt daarna advies op maat." },
    { v: "Kan ik bellen bij een lekkage?", a: "Ja, we zijn 24/7 bereikbaar in geval van spoed. Vaak kunnen we snel een noodreparatie doen." },
    { v: "Werken jullie aan platte en schuine daken?", a: "Ja. Van bitumen op een plat dak tot dakpannen en nokvorsten op een schuin dak." },
    { v: "Hebben jullie een onderhoudscontract?", a: "Ja. Met een jaarlijks onderhoudscontract wordt je dak regelmatig geïnspecteerd en onderhouden." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Benieuwd hoe je dak ervoor staat?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs, adviseren eerlijk en je krijgt een vrijblijvende offerte."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er aan je dak speelt. We nemen zo snel mogelijk contact met je op.",
    onderwerpen: ["Daklekkage of spoed", "Stormschade", "Bitumen / plat dak", "Dakpannen", "Dakisolatie", "Dakrenovatie", "Dakgoot", "Onderhoudscontract", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de dakkapel na de storm",
    belofte: "We nemen zo snel mogelijk contact met je op."
  }
};

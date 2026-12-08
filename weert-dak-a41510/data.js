// Van der Weert Dakwerken (Urmond). Bron: vanderweertdakwerken.nl (8-12) + Google (5,0 / 83). Zie content.md.
// Alleen eigen foto's van hun Google-profiel + hun portretfoto van de eigen site. Geen stock of AI-beelden van hun site.
window.SITE = {
  naam: "Van der Weert Dakwerken",
  plaats: "Urmond",
  vak: "Dakdekker",
  titelExtra: "Plat dak specialist in Zuid-Limburg",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#1b1914", accent: "#c99a2e" },
  telefoon: "06 25 35 95 97",
  telefoonIntl: "31625359597",
  telBel: "+31625359597",
  email: "info@vanderweertdakwerken.nl",
  adres: ["Burgemeester Kurversstraat 18", "6129 KC Urmond"],
  kvk: "93472048",
  google: { score: "5,0", aantal: "83" },
  navCta: "Gratis offerte",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "WhatsApp Dennis",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Plat dak specialist uit Urmond. Bitumen dakbedekking, dakrenovatie, reparaties en onderhoud in Geleen, Sittard, Stein, Beek, Maastricht, Heerlen en omgeving.",

  hero: {
    regels: ["Uw platte dak,", "weer jaren", "zorgeloos."],
    tekst: "Renovatie, reparatie en nieuwe bitumen dakbedekking in heel Zuid-Limburg. U heeft rechtstreeks contact met de vakman die op uw dak staat.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 45%",
    fotoAlt: "Plat dak met bitumen en lichtstraten, afgewerkt door Van der Weert Dakwerken",
    donker: true,
    punten: ["Tot 10 jaar garantie", "VCA-gecertificeerd", "Bijna 12 jaar ervaring"]
  },

  marquee: ["Bitumen dakbedekking", "Plat dak renoveren", "Daklekkage", "Spoedreparatie", "Dakinspectie", "Dakafvoer", "Dakisolatie", "Dakgoten reinigen", "Lichtstraten", "Dakkapellen"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bel direct. Bij een spoedreparatie staan we binnen 24 uur bij u op locatie om verdere schade te voorkomen.",
    knop: "Bel 06 25 35 95 97"
  },

  intro: {
    kicker: "Plat dak specialist",
    tekst: "Van der Weert Dakwerken helpt particulieren en bedrijven met het renoveren, repareren en vervangen van platte daken. Eerst kijken wat er écht nodig is, dan een eerlijk advies en een nette, duurzame afwerking.",
    stats: [
      { getal: "5,0", label: "Uit 83 Google-reviews" },
      { getal: "10 jaar", label: "Garantie op geschikte werkzaamheden" },
      { getal: "24 uur", label: "Bij spoed op locatie" },
      { getal: "Bijna 12", label: "Jaar ervaring als dakdekker" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Of het nu gaat om een lekkage, verouderde dakbedekking of een complete renovatie: we bekijken eerst de situatie en adviseren dan de oplossing die past.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 60%",
        tekst: "Sterk, waterdicht en goed te onderhouden. We leggen nieuwe APP-bitumen dakbedekking en vernieuwen bestaande daklagen, met een afwerking die tegen weer en wind kan.",
        punten: ["Nieuw en renovatie", "Hoogwaardig APP-bitumen", "Lange levensduur"] },
      { naam: "Plat dak renoveren", foto: "img/renovatie.jpg", pos: "50% 60%",
        tekst: "Scheuren, loslatende naden, blazen of een verweerd dak? Soms is plaatselijk herstel genoeg, soms is vernieuwen slimmer. U krijgt een duidelijk advies, niet meer dan nodig.",
        punten: ["Eerst de staat beoordelen", "Herstel of vernieuwen", "Dakranden en aansluitingen"] },
      { naam: "Dakreparatie en lekkage", foto: "img/p2.jpg", pos: "50% 60%",
        tekst: "Bij een lekkage telt elke dag. We zoeken de oorzaak, maken het dak eerst waterdicht en zorgen daarna voor een passende, blijvende reparatie.",
        punten: ["Binnen 24 uur bij spoed", "Oorzaak eerst", "Ook na stormschade"] },
      { naam: "Service en onderhoud", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Reinigen van dakkapellen, dakgoten, boeiboorden en zonnepanelen met de hogedrukreiniger, met vaste tarieven. Zo blijft uw dak langer in topconditie.",
        punten: ["Dakkapellen en dakgoten", "Zonnepanelen reinigen", "Vaste, heldere prijzen"] },
      { naam: "Dakinspectie", foto: "img/lichtstraat.jpg", pos: "50% 50%",
        tekst: "Een grondige controle van dakbedekking, naden, dakranden en afvoer. Het liefst één keer per jaar, in het voorjaar of najaar, en zeker na een zware storm.",
        punten: ["Kleine schade op tijd zien", "Advies op maat", "Langer plezier van uw dak"] },
      { naam: "Dakafvoer en isolatie", foto: "img/afvoer.jpg", pos: "50% 50%",
        tekst: "Een goede afvoer voorkomt plassen en lekkage. En met dakisolatie bespaart u energie en wordt het binnen comfortabeler. Slim te combineren met een renovatie.",
        punten: ["Afvoeren en doorvoeren", "Isolatie volgens de nieuwste normen", "Combineren met renovatie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit onze platte daken in Zuid-Limburg.",
    items: [
      { foto: "img/p1.jpg", label: "Plat dak met lichtstraten", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Nieuwe dakbedekking op een aanbouw", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strakke dakrand met grind", sub: "Afwerking", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Lichtstraat netjes ingewerkt", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Nette aansluiting langs de muur", sub: "Loodwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Persoonlijk contact en duidelijke afspraken, zodat u niet voor verrassingen komt te staan.",
    foto: "img/werk.jpg", fotoPos: "50% 55%", fotoAlt: "Dennis brandt nieuwe bitumen dakbedekking op een plat dak",
    stappen: [
      { naam: "Kijken", tekst: "We bekijken de staat van uw dak: dakbedekking, naden, randen en afvoer. Een foto via WhatsApp is een prima eerste stap." },
      { naam: "Advies en offerte", tekst: "U hoort eerlijk wat nodig is en wat niet. De offerte heeft u meestal binnen 24 uur (op werkdagen)." },
      { naam: "Uitvoering", tekst: "Degelijke materialen, een goede voorbereiding en een nette afwerking. U spreekt steeds dezelfde vakman." },
      { naam: "Garantie", tekst: "Op daarvoor geschikte werkzaamheden krijgt u tot 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wegens stormschade een waterlekkage gekregen. Van der weert dakwerken gecontacteerd en zelfs op zondag staat hij nog voor je klaar met uitstekende service en oplossing.", naam: "Debbie V." },
      { tekst: "Vanwege een lekkage aan onze dakkapel namen we contact op met Dennis en hij kon snel komen kijken voor een noodoplossing. Daarna hebben we vanwege de spoed binnen een week een definitieve oplossing gekregen. Super!", naam: "Thom J." },
      { tekst: "Dennis geeft eerlijk advies, denkt goed mee en is altijd behulpzaam. Afspraken worden netjes nagekomen en ik ben goed geholpen.", naam: "Kyra B." },
      { tekst: "Dennis heeft bij ons de lekkende dakgoot gerepareerd. Dennis is een vriendelijk en kundig persoon … komt zijn afspraken na en heeft een goede prijs/kwaliteit.", naam: "Michael C." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dennis van der Weert",
    rol: "Eigenaar en dakdekker",
    tekst: [
      "Al bijna 12 jaar werkt Dennis met veel plezier als dakdekker, met een sterke focus op platte daken, dakrenovaties en bitumen dakbedekking.",
      "Met Van der Weert Dakwerken kiest hij bewust voor kwaliteit, duidelijke afspraken en goed vakwerk. Geen ingewikkelde verhalen, maar eerlijk advies. Van een kleine reparatie tot een complete renovatie: elke klus krijgt dezelfde aandacht."
    ],
    foto: "img/over.jpg", fotoPos: "50% 25%", fotoAlt: "Dennis van der Weert aan het werk op een plat dak",
    knop: "App Dennis"
  },

  werkgebied: {
    titel: "Zuid-Limburg en omgeving",
    tekst: "Vanuit Urmond werken we in heel Zuid-Limburg. Staat uw plaats er niet bij? Vraag het gerust, grote kans dat we ook bij u komen.",
    plaatsen: ["Urmond", "Stein", "Geleen", "Sittard", "Beek", "Maastricht", "Heerlen"]
  },

  faq: [
    { v: "Hoe snel heb ik mijn offerte?", a: "We streven ernaar om uw offerte binnen 24 uur (op werkdagen) klaar te hebben." },
    { v: "Ik heb met spoed een reparatie nodig, wat nu?", a: "Bel ons direct. Bij een spoedreparatie staan we binnen 24 uur bij u op locatie." },
    { v: "Wat kost het renoveren van een plat dak?", a: "Dat hangt af van de grootte van het dak, de staat van de huidige dakbedekking en wat er moet gebeuren. Daarom kijken we het liefst eerst, en daarna krijgt u een duidelijke offerte." },
    { v: "Hoe lang gaat bitumen mee?", a: "Dat hangt af van het materiaal, de verwerking, de ligging en het onderhoud. Goed aangelegd gaat bitumen jarenlang mee." },
    { v: "Krijg ik garantie?", a: "Ja, op daarvoor geschikte werkzaamheden geven we tot 10 jaar garantie." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw platte dak ervoor?",
    tekst: "Vraag een vrijblijvende offerte aan. Meestal heeft u die binnen 24 uur."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Plat dak renoveren", "Bitumen dakbedekking", "Lekkage of spoedreparatie", "Dakinspectie", "Reinigen en onderhoud", "Dakafvoer of isolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de dakrand, ongeveer 20 m²",
    belofte: "Meestal heeft u binnen 24 uur (op werkdagen) een offerte."
  }
};

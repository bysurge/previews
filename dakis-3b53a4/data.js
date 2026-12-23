// DAKIS, Dak & Isolatie Service (Haarlem). Bron: dakis.nl (23-12) + Google (5,0 / 38).
// Tellers op hun site (117 daken per jaar, 96 klanten, 6 jaar) spreken elkaar tegen: niet gebruikt.
window.SITE = {
  naam: "DAKIS Dak & Isolatie Service",
  kortNaam: "DAKIS",
  plaats: "Haarlem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Haarlem en omgeving",
  logo: "img/logo.png",
  logoOpFoto: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#2b2c30", accent: "#f07a26", ink: "#1b1c1f", bg: "#f5f4f2", paper: "#fdfcfb", sand: "#e9e6e1", line: "#dad6d0", muted: "#65625e" },
  telefoon: "06 20 28 49 62",
  telefoonIntl: "31620284962",
  email: "info@dakis.nl",
  adres: ["Berlagelaan 5k", "2033 XS Haarlem"],
  google: { score: "5,0", aantal: "38" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakwerk en isolatie in Haarlem, Heemstede en omgeving. Met 10 jaar garantie.",

  hero: { donker: true,
    regels: ["Uw dak dicht,", "uw huis warm."],
    tekst: "DAKIS repareert, vernieuwt en isoleert daken in Haarlem en omgeving. Platte daken, pannendaken en al het zink- en loodwerk.",
    foto: "img/hero.jpg", fotoPos: "60% 24%", fotoPosMobiel: "60% 42%",
    fotoAlt: "Dakdekker in shirt van DAKIS aan het werk op een plat dak",
    punten: ["10 jaar garantie", "24/7 bereikbaar bij spoed", "Offerte zonder verborgen kosten"]
  },

  marquee: ["Platte daken", "Pannendaken", "Dakisolatie", "Zink- en loodwerk", "Lekkages", "Dakrenovatie", "Dakinspectie"],

  spoed: {
    titel: "Lekkage? Wij zijn 24/7 bereikbaar",
    tekst: "Losgewaaide pannen of water binnen: bel direct, of stuur alvast een foto."
  },

  intro: {
    kicker: "Dakdekker uit Haarlem",
    tekst: "Een goed dak merkt u niet op. Het houdt regen buiten en warmte binnen. Wij zorgen dat het zo blijft, en lossen bij problemen ook de oorzaak op."
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van één losse pan tot een compleet nieuw dak met isolatie.",
    items: [
      { naam: "Platte daken", foto: "img/raam.jpg", pos: "50% 60%",
        tekst: "Reparatie, renovatie of een nieuw dak. Ook aansluitingen rond een lichtkoepel of dakraam maken we netjes af.",
        punten: ["Bitumen", "EPDM"] },
      { naam: "Pannendaken", foto: "img/zitten.jpg", pos: "50% 40%",
        tekst: "Kapotte pannen vervangen of het hele dak vernieuwen, van onderdak tot nok.",
        punten: ["Reparatie", "Compleet vernieuwen"] },
      { naam: "Zink en lood", foto: "img/goot.jpg", pos: "50% 60%", soort: "Zink of lood",
        tekst: "De afwerking bepaalt of een dak dicht blijft. We plaatsen en onderhouden zink- en loodwerk.",
        punten: ["Plaatsing", "Onderhoud"] },
      { naam: "Dakisolatie", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Een geïsoleerd dak houdt de warmte binnen en scheelt stookkosten. Slim om mee te nemen als het dak toch open gaat.",
        punten: ["Lagere energiekosten", "Meer comfort"] }
    ],
    meer: [
      { naam: "Dakinspectie", tekst: "We controleren uw dak op slijtage en schade, zodat u niet voor verrassingen komt te staan." },
      { naam: "Stormschade", tekst: "Pannen los of dakbedekking beschadigd? We herstellen het, van een paar pannen tot een groter stuk dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/rij.jpg", label: "Nieuw pannendak", sub: "Met dakdoorvoer en goot", pos: "50% 50%" },
      { foto: "img/bus.jpg", label: "In de steigers", sub: "Met onze eigen bus voor de deur", pos: "40% 70%" },
      { foto: "img/onderdak.jpg", label: "Onderdak en panlatten", sub: "Tijdens de renovatie", pos: "50% 60%" },
      { foto: "img/platdak.jpg", label: "Plat dak met dakraam", sub: "Nieuwe dakbedekking", pos: "50% 50%" },
      { foto: "img/schoorsteen.jpg", label: "Plat dak in de stad", sub: "Aansluiting op de schoorsteen", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    kicker: "Zo werken wij",
    titel: "Van inspectie tot oplevering",
    tekst: "U weet vooraf wat we doen, met welke materialen en wat het kost.",
    foto: "img/doorvoer.jpg", fotoAlt: "Dakdoorvoer met loodwerk in een pannendak", fotoPos: "50% 45%",
    stappen: [
      { naam: "Inspectie en advies", tekst: "We bekijken uw dak en geven eerlijk advies over de beste oplossing." },
      { naam: "Offerte op maat", tekst: "Een duidelijke offerte zonder verborgen kosten, afgestemd op uw wensen en budget." },
      { naam: "Uitvoering", tekst: "Onze vakmensen gaan aan de slag, met goede materialen en oog voor detail." },
      { naam: "Oplevering en nazorg", tekst: "We lopen het werk samen na. Daarna heeft u 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Klanten geven ons een 5,0",
    items: [
      { tekst: "Een strak gebrand bitumen dak, met daarin een nieuwe lichtkoepel en een nieuwe doorvoer voor bekabeling van zonnepanelen. Ze werkte netjes, kwamen afspraken na en dachten heel fijn met me mee.", naam: "Justin T." },
      { tekst: "Snelle offerte en uitvoering. Buitengewoon deskundige, voorkomende, lokale en aardige mannen. Extra werkzaamheden bij plaatselijke verrotte afdeklatten uitgevoerd zonder meerprijs maar als service.", naam: "Bert L." },
      { tekst: "Het project was extra ingewikkeld omdat we alles moesten afstemmen met de buren en de VvE, maar ze waren in elke fase geduldig en behulpzaam bij de planning. … We zijn erg blij met het eindresultaat.", naam: "Sam" }
    ]
  },

  over: {
    kicker: "Over ons",
    titel: "Een dakdekker uit de buurt",
    rol: "DAKIS, Haarlem",
    tekst: [
      "DAKIS staat voor Dak & Isolatie Service. Ons team werkt elke dag aan daken in Haarlem, Heemstede en de dorpen eromheen. Daardoor kunnen we snel bij u zijn.",
      "We werken met goede materialen, leggen vooraf uit wat we gaan doen en geven 10 jaar garantie op ons werk."
    ],
    foto: "img/bus.jpg", fotoPos: "22% 80%", fotoAlt: "Bus van DAKIS bij een woning in de steigers",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Haarlem en omgeving",
    tekst: "We zitten in Haarlem en zijn snel ter plaatse in de omliggende plaatsen.",
    plaatsen: ["Haarlem", "Heemstede", "Aerdenhout", "Bennebroek"]
  },
  faq: [
    { v: "Zijn jullie ook buiten werktijd bereikbaar?", a: "Bij spoed wel, dag en nacht. Voor andere vragen zijn we er van maandag tot en met zaterdag van 8.00 tot 18.00 uur." },
    { v: "Krijg ik garantie?", a: "Ja, we geven 10 jaar garantie." },
    { v: "Kan de isolatie mee als het dak vernieuwd wordt?", a: "Ja, dat is juist een goed moment. We vertellen u welke mogelijkheden er zijn voor uw dak." },
    { v: "Weet ik vooraf wat het kost?", a: "Ja. In de offerte staat wat we doen, welke materialen we gebruiken en wat het kost." }
  ],

  band: { foto: "img/rij.jpg", fotoPos: "50% 40%", titel: "Laat ons eens naar uw dak kijken", tekst: "U krijgt eerlijk advies en een duidelijke offerte." },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Plat dak", "Pannendak", "Lekkage", "Dakisolatie", "Zink of lood", "Dakinspectie"],
    voorbeeld: "Bijvoorbeeld: plat dak van de uitbouw vernieuwen en isoleren",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

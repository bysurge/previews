// Hessels & Van Bruggen Daktechniek (Amersfoort). Bron: hvbamersfoort.nl + Google (4,4 / 48, dakdekkers/google/hessels.json). Zie content.md.
// Alle foto's zijn eigen foto's van hun site en Google-profiel, geen stock. Score 4,4 < 4,5: bewust geen google-veld (sjabloon toont 5 sterren).
window.SITE = {
  naam: "Hessels & Van Bruggen Daktechniek",
  kortNaam: "HVB",
  plaats: "Amersfoort",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#12283c", accent: "#e07b39" },
  telefoon: "033 200 3193",
  telBel: "+31332003193",
  whatsapp: false,
  email: "info@hvbamersfoort.nl",
  adres: ["Amersfoortsestraat 44-A/B", "3821 CC Amersfoort"],
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Dakdekker voor platte daken in Amersfoort en omgeving. Gespecialiseerd in bitumen en kunststof dakbedekking, door Tectum opgeleid.",

  hero: {
    regels: ["Platte daken,", "vakkundig", "waterdicht."],
    tekst: "Dakrenovatie, isolatie, onderhoud en lekkages in en rondom Amersfoort. Gespecialiseerd in bitumen en kunststof, voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "52% 50%",
    donker: true,
    fotoAlt: "Gerenoveerd plat dak met half rond dak in kopergroen PVC, door Hessels & Van Bruggen",
    punten: ["10 jaar garantie", "Door Tectum opgeleide dakdekkers", "Expert in platte daken"]
  },

  marquee: ["Dakrenovatie", "Bitumen", "Kunststof (PVC)", "Dakisolatie", "Daklekkage", "Dakonderhoud", "Nieuwbouw", "Zonnepanelen"],

  spoed: {
    titel: "Last van een daklekkage?",
    tekst: "Met onze 24-uursservice staat er binnen 24 uur een monteur bij u op de stoep. Hij zoekt de lekkage en repareert die direct.",
    knop: "Bel 033 200 3193"
  },

  intro: {
    kicker: "Over Hessels & Van Bruggen",
    tekst: "Uw vaste lokale partner voor dakbedekking, lekkages en dakrenovatie. Een hecht team van gediplomeerde dakdekkers, met meer dan 20 jaar ervaring op platte daken. We werken alleen met A-merken, voor particulieren en bedrijven.",
    stats: [
      { getal: "20+ jaar", label: "Ervaring met dakbedekking" },
      { getal: "10 jaar", label: "Fabrieksgarantie" },
      { getal: "24 uur", label: "Monteur bij lekkage" },
      { getal: "2 weken", label: "Offerte altijd binnen" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd en opgeleid",
  keurmerken: [
    { naam: "VCA", sub: "Veilig werken op hoogte", logo: "img/vca.png" },
    { naam: "Tectum", sub: "Opgeleid voor dakvakmanschap", logo: "img/tectum.png" }
  ],

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Eerst bekijken we het dak en bespreken we uw wensen. Daarna ontvangt u een vrijblijvende offerte, altijd binnen 2 weken.",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Een oude dakbedekking vervangen is vaak slimmer dan steeds kleine reparaties. Na een grondige inspectie kiezen we voor een nieuwe dakbedekking of een overzetdak.",
        punten: ["Bitumen en kunststof", "Ook overzetdaken", "Gratis spoedreparaties bij renovatie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Veel warmte verdwijnt via het dak. Met isolatieplaten bovenop het dak stookt u minder en woont u comfortabeler.",
        punten: ["PIR-isolatieplaten", "PIR-afschotisolatie tegen plassen", "Woning en bedrijfspand"] },
      { naam: "Dakonderhoud en inspectie", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Periodiek onderhoud verlengt de levensduur van uw dak. We controleren de dakbedekking, isolatie en alle details, en sturen na elke ronde een rapportage.",
        punten: ["Reinigen van dak en dakgoten", "Kleine reparaties direct", "Ook zonnepanelen en valbeveiliging"] },
      { naam: "Zonnepanelen", foto: "img/zonnepanelen.jpg", pos: "50% 50%",
        tekst: "Samen met Solar Charged Solutions: eerst een nieuw dak, direct daarna de panelen. Liggen er al panelen? Dan halen we ze tijdelijk weg en plaatsen ze terug.",
        punten: ["Eén aanspreekpunt", "Strak achter elkaar gepland", "Panelen tijdelijk verwijderen"] }
    ],
    meer: [
      { naam: "Daklekkage", tekst: "Binnen 24 uur een monteur die de lekkage zoekt en direct repareert." },
      { naam: "Nieuwbouw", tekst: "Complete nieuwbouwdaken, met lichtkoepels, valbeveiliging, groendaken en dakbestrating." },
      { naam: "Bedrijfspanden", tekst: "Ook zakelijk, zoals voor McDonald's Amersfoort en Dierenpark Amersfoort." },
      { naam: "Geen pannendaken", tekst: "We zijn gespecialiseerd in bitumen en kunststof op platte daken." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Projecten waar we trots op zijn",
    tekst: "Een greep uit ons werk in Amersfoort en omgeving.",
    items: [
      { foto: "img/kattenbroek.jpg", label: "Half rond dak in kopergroen PVC", sub: "Kattenbroek, Amersfoort", pos: "50% 50%" },
      { foto: "img/nieuwland.jpg", label: "Wit reflecterend bitumen", sub: "Nieuwland, Amersfoort" },
      { foto: "img/hilversum.jpg", label: "Afschot met PIR en 2-laags bitumen", sub: "Hilversum" },
      { foto: "img/pvc-rond.jpg", label: "Rond dak, nieuwe PVC-bedekking", sub: "Kattenbroek, Amersfoort" },
      { foto: "img/lichtkoepels.jpg", label: "Plat dak met lichtkoepels", sub: "Amersfoort e.o." }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vooraf, netjes uitgevoerd. U weet altijd waar u aan toe bent.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker van Hessels & Van Bruggen aan het werk op een plat dak",
    stappen: [
      { naam: "Kijken en bespreken", tekst: "We bekijken de situatie, meten het dak op en maken foto's. Is er een reparatie nodig? Dan doen we die meteen." },
      { naam: "Offerte binnen 2 weken", tekst: "U ontvangt een duidelijke, vrijblijvende offerte." },
      { naam: "Binnen 24 uur gebeld", tekst: "Na akkoord bellen we binnen 24 uur om de uitvoering in te plannen." },
      { naam: "Vakkundig uitgevoerd", tekst: "Door gediplomeerde dakdekkers, met A-merken en 10 jaar fabrieksgarantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Als je op vrijdagmiddag een lekkage constateert schiet je goed in de stress. Gelukkig werden we direct professioneel en vriendelijk te woord gestaan … en werd de maandag na het weekend direct een stijger geplaatst en de lekkage verholpen.", naam: "S. Krooshof" },
      { tekst: "Wij en de buren zijn heel erg tevreden over het vervangen en isoleren van de garage- en bergingendaken. … Werd ook steeds netjes opgeruimd, dus geen slingerende troep. … Het was duidelijk dat ze plezier in en eer van hun werk hadden.", naam: "Rob van der K." },
      { tekst: "Twee collega’s kwamen langs om de situatie te bekijken en dachten actief mee over de beste oplossing voor het creëren van afschot in ons keukendak. … absoluut een aanrader!", naam: "Yuri H." },
      { tekst: "Ze hebben bij ons het dak van de overkapping vervangen. Het dak lekte en is opnieuw gelegd. Prettig contact, goede prijs en de mannen hebben vooral super kwaliteit werk afgeleverd!", naam: "Jelmer F." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een jong bedrijf met ervaren vakmensen",
    rol: "Hessels & Van Bruggen Daktechniek, Amersfoort",
    tekst: [
      "Vanuit Amersfoort werken we al tientallen jaren aan daken. In 2020 bundelden we onze krachten onder de naam Hessels & Van Bruggen Daktechniek. U heeft één vaste contactpersoon, en we denken in oplossingen.",
      "Als gecertificeerd leerbedrijf leiden we ook de volgende generatie dakdekkers op. Onze leerling Karel Visser werd door Tectum uitgeroepen tot leerling van het jaar."
    ],
    foto: "img/pand.jpg", fotoPos: "50% 50%", fotoAlt: "Het pand en de bussen van Hessels & Van Bruggen Daktechniek in Amersfoort",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Amersfoort en omgeving",
    tekst: "Door onze centrale ligging zijn we snel bij u, ook bij spoed. Staat uw woonplaats er niet bij? Vraag het gerust.",
    plaatsen: ["Amersfoort", "Almere", "Baarn", "Barneveld", "Ede", "Hilversum", "Leusden", "Nijkerk", "Soest", "Soesterberg", "Utrecht", "Veenendaal"]
  },

  faq: [
    { v: "Doen jullie ook pannendaken?", a: "Nee. We zijn gespecialiseerd in platte daken met bitumen en kunststof dakbedekking." },
    { v: "Hoe snel komen jullie bij een lekkage?", a: "Met onze 24-uursservice staat er binnen 24 uur een monteur bij u. Hij zoekt de lekkage en repareert die direct. Is de dakbedekking op, dan doen we een noodreparatie en adviseren we over de volgende stap." },
    { v: "Hoe snel krijg ik een offerte?", a: "Eerst bekijken we het dak en bespreken we uw wensen. De offerte ontvangt u altijd binnen 2 weken. Na akkoord bellen we binnen 24 uur om de uitvoering in te plannen." },
    { v: "Kunnen mijn zonnepanelen blijven liggen?", a: "We halen ze tijdelijk weg en plaatsen ze na het vervangen van het dak terug. Ook nieuwe panelen regelen we, samen met Solar Charged Solutions." },
    { v: "Geven jullie garantie?", a: "Ja, 10 jaar fabrieksgarantie. We werken alleen met A-merken." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Laat het vrijblijvend bekijken. U krijgt eerlijk advies en binnen 2 weken een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of mailen kan ook.",
    onderwerpen: ["Dakrenovatie", "Daklekkage", "Dakisolatie", "Dakonderhoud", "Zonnepanelen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 25 m², er blijft water op staan",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

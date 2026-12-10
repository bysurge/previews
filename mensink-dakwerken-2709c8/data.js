// Mensink Dakwerken (Enschede). Bron: mensinkdakwerken.nl (10-12, 13 pagina's) + Google (5,0 / 91). Zie content.md.
// Vindbaar-lead: hun site is al redelijk. Dave en Susan staan als oprichters op hun "Over ons" -> bericht aan Dave (06 + e-mailadres zijn van hem).
// Geen reviewteksten beschikbaar (Google gaf er geen, hun widget laadt via JS) -> geen reviewblok, wel score.
// Logo heeft een illustratie: op de foto en in de footer op een wit kaartje (logo-kaart.png) i.p.v. een wit silhouet.
window.SITE = {
  naam: "Mensink Dakwerken",
  kortNaam: "Mensink Dakwerken",
  plaats: "Enschede",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Enschede en Twente, specialist in platte daken",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-kaart.png",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoWit: "img/logo-kaart.png",
  logoHoogte: 52,
  kleuren: { brand: "#23272b", accent: "#c0352b", ink: "#16191c" },
  telefoon: "06 53574005",
  telefoonIntl: "31653574005",
  telBel: "+31653574005",
  email: "davemensink_dakwerken@outlook.com",
  adres: ["Frederikastraat 9b", "7545 GM Enschede"],
  google: { score: "5,0", aantal: 91 },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Enschede, al ruim 20 jaar specialist in bitumen en PVC dakbedekking. Voor particulier en zakelijk in Twente en Berkelland, met 10 jaar garantie op nieuwe daken.",

  hero: {
    regels: ["Uw platte dak,", "eerlijk en", "vakkundig."],
    tekst: "Al ruim 20 jaar specialist in bitumen en PVC dakbedekking. Eerlijk advies, duidelijke communicatie en vakwerk waar u jarenlang op kunt vertrouwen.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "40% 50%",
    fotoAlt: "Nieuw bitumen dak met lichtkoepels, gelegd door Mensink Dakwerken",
    donker: true,
    punten: ["10 jaar garantie op nieuwe daken", "Gratis dakinspectie", "Duidelijke offerte vooraf"]
  },

  spoed: {
    titel: "Daklekkage? Snel geholpen.",
    tekst: "Lekkage of een beschadigd dak? Neem gelijk contact op, dan komen we zo spoedig mogelijk langs."
  },

  marquee: ["Bitumen daken", "PVC daken", "Daklekkage", "Dakreparatie", "Dakrenovatie", "Dakisolatie", "Dak klaar voor zonnepanelen", "Plastisol afwerking"],

  intro: {
    kicker: "Dakdekker in Twente",
    tekst: "Een dakprobleem is al vervelend genoeg. Daarom weet u bij ons precies waar u aan toe bent: geen verrassingen, geen onduidelijke offertes en geen halve oplossingen. Gewoon vakwerk dat jarenlang meegaat.",
    stats: [
      { getal: "20+", tel: 20, label: "Jaar specialist in platte daken" },
      { getal: "10 jaar", label: "Garantie op nieuwe daken" },
      { getal: "Gratis", label: "Dakinspectie met foto's en uitleg" },
      { getal: "5,0", label: "Uit 91 Google-reviews" }
    ]
  },

  diensten: {
    titel: "Specialist in platte daken",
    tekst: "Wij werken met bitumen en PVC, voor woningen, garages, aanbouwen en bedrijfspanden. Van een kleine reparatie tot een complete renovatie.",
    knop: "Inspectie aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 55%",
        tekst: "Duurzame bitumen dakbedekking, vakkundig aangebracht voor een waterdicht resultaat. Een goed gelegd bitumen dak gaat 20 tot 30 jaar mee.",
        punten: ["Nieuw bitumen dak", "Vervangen en repareren", "Onderhoud en inspectie"] },
      { naam: "Kunststof PVC daken", foto: "img/pvc.jpg", pos: "50% 55%",
        tekst: "Sterk, licht en bestand tegen UV en weer. Onderhoudsarm, met een strakke afwerking die 25 tot 40 jaar meegaat.",
        punten: ["Nieuw PVC dak", "Vervangen en repareren", "Ideaal voor nieuwbouw en renovatie"] },
      { naam: "Daklekkage en reparatie", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "We sporen de oorzaak zorgvuldig op en zorgen voor een duurzame reparatie, ook na stormschade. Waar het kan, kiezen we eerst voor repareren.",
        punten: ["Lekkage opsporen", "Stormschade herstellen", "Preventief onderhoud"] }
    ],
    meer: [
      { naam: "Dakrenovatie", tekst: "Is uw dak toe aan vernieuwing? We renoveren bitumen en PVC daken met hoogwaardige materialen." },
      { naam: "Dakisolatie", tekst: "Meer wooncomfort en lagere energiekosten, voor woning of bedrijfspand." },
      { naam: "Dak klaar voor zonnepanelen", tekst: "Een goed dak is de basis. We maken het geschikt met de juiste voorbereiding, reparatie of renovatie vooraf." },
      { naam: "Plastisol afwerking", tekst: "Een nette, duurzame afwerking van dakranden in de kleur die bij uw woning past." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Gerealiseerde projecten",
    tekst: "Een selectie van ons werk in Twente en Berkelland.",
    items: [
      { foto: "img/p1.jpg", label: "PVC dak in uitvoering", sub: "Kunststof PVC", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Plat dak van een bedrijfspand", sub: "Zakelijk", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Bitumen dak met lichtkoepels", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Strak PVC dak met lichtkoepel", sub: "Kunststof PVC", pos: "50% 55%" },
      { foto: "img/p5.jpg", label: "Nieuw plat dak op een nieuwbouwwoning", sub: "Nieuwbouw", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Hoe we werken",
    tekst: "U weet vooraf precies wat er gebeurt en wat het kost.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We inspecteren uw dak zorgvuldig en laten met foto's en uitleg zien wat de situatie is." },
      { naam: "Duidelijke offerte", tekst: "Een overzichtelijke offerte waarin precies staat wat we doen. Geen verrassingen achteraf." },
      { naam: "Vakkundige uitvoering", tekst: "Met hoogwaardige materialen, en we houden de werkplek netjes." },
      { naam: "Oplevering en garantie", tekst: "We controleren samen het resultaat en u krijgt garantie op het werk." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Eerlijke dakdekkers, geen gedoe",
    rol: "Dave en Susan, Mensink Dakwerken",
    tekst: [
      "Mensink Dakwerken is ontstaan vanuit een passie voor het vak. Dave en Susan begonnen samen met één doel: laten zien dat dakwerk ook anders kan. Geen loze beloftes of onduidelijke offertes, maar zeggen wat nodig is en doen wat we afspreken.",
      "Wat begon als een klein familiebedrijf is uitgegroeid tot een team dat elk jaar tientallen dakprojecten realiseert. We vervangen nooit iets dat nog goed is, en laten de werkplek altijd schoon achter."
    ],
    foto: "img/over.jpg", fotoPos: "45% 40%", fotoAlt: "Twee dakdekkers van Mensink Dakwerken aan het werk op een dak",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Twente en Berkelland",
    tekst: "Vanuit Enschede werken we voornamelijk in Twente, Berkelland en de omliggende plaatsen."
  },

  faq: [
    { v: "Werken jullie alleen met bitumen en PVC?", a: "Ja. We zijn gespecialiseerd in platte daken met bitumen en PVC dakbedekking." },
    { v: "Moet mijn dak gerepareerd of vervangen worden?", a: "Tijdens een gratis dakinspectie beoordelen we de staat van uw dak en adviseren we eerlijk. Waar het kan, kiezen we eerst voor een duurzame reparatie." },
    { v: "Geven jullie garantie?", a: "Ja. Op nieuwe daken krijgt u tot 10 jaar garantie." },
    { v: "Is PVC beter dan bitumen?", a: "Beide hebben hun voordelen. Tijdens de inspectie adviseren we eerlijk wat het beste past bij uw situatie." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met zaterdag van 07:00 tot 20:00, via telefoon of WhatsApp op 06 53574005." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "Vraag een gratis dakinspectie aan. U krijgt foto's, uitleg en eerlijk advies."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er speelt. We nemen zo snel mogelijk contact met u op. Bellen of WhatsAppen kan ook: maandag tot en met zaterdag, 07:00 tot 20:00.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Bitumen dak", "PVC dak", "Dakrenovatie", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: bitumen dak op de garage is oud en lekt bij harde regen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

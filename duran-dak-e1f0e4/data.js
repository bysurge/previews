// Duran Dak (Venray). Bron: durandak.nl (8-12) + Google (5,0 / 49). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). De bus-foto op hun site (s28) lijkt een render: niet gebruikt.
// Geen voornaam eigenaar op hun site -> bedrijfsnaam + "jullie".
window.SITE = {
  naam: "Duran Dak",
  kortNaam: "Duran Dak",
  plaats: "Venray",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Venray, Limburg, Brabant en Gelderland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 46,
  kleuren: { brand: "#141b15", accent: "#5fb547", ink: "#101511" },
  telefoon: "06 48 79 98 50",
  telefoonIntl: "31648799850",
  telBel: "+31648799850",
  email: "info@durandak.nl",
  adres: ["Kaardebol 37", "5803 HX Venray"],
  google: { score: "5,0", aantal: "49" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis offerte",
  waTekst: "App Duran Dak",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Venray voor Limburg, Brabant en Gelderland: dakrenovatie, dakreparatie, daklekkage, platte daken, dakisolatie, dakgoten, dakramen en onderhoud.",

  hero: {
    regels: ["Een nieuw dak,", "strak en", "duurzaam."],
    tekst: "Duran Dak is een hecht team van ervaren dakdekkers uit Venray. Van een lekkage tot een compleet nieuw dak met isolatie: we werken netjes en ruimen elke dag op.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "38% 50%",
    fotoAlt: "Volledig vernieuwd pannendak met steigers, door Duran Dak",
    donker: true,
    punten: ["Gratis dakinspectie", "24/7 bereikbaar voor spoed", "Hellende en platte daken"]
  },

  marquee: ["Dakrenovatie", "Dakreparatie", "Daklekkage", "Platte daken", "EPDM en bitumen", "Dakisolatie", "Dakgoten", "Dakramen", "Onderhoud", "Limburg, Brabant en Gelderland"],

  spoed: {
    titel: "Lekkage of stormschade? We zijn 24/7 bereikbaar.",
    tekst: "Stuur een foto van het dak via WhatsApp of bel direct. Dan denken we meteen met u mee.",
    knop: "Bel 06 48 79 98 50"
  },

  intro: {
    kicker: "Dakdekker in Venray",
    tekst: "Dakwerk is voor ons altijd vakwerk. We zijn een hecht team, op elkaar ingespeeld, en maken vooraf duidelijke afspraken. Zo heeft u zelf nergens omkijken naar.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "49", tel: 49, label: "Google-reviews" },
      { getal: "Gratis", label: "Dakinspectie en offerte" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor particulieren en bedrijven, op hellende en platte daken. Eerst een inspectie, dan een eerlijke offerte.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Een compleet nieuw dak, met nieuwe pannen en isolatie op elke gewenste waarde. Vooraf komen we kijken, zodat we goed kunnen adviseren.",
        punten: ["Nieuwe dakpannen", "Isolatie meenemen", "Advies vooraf"] },
      { naam: "Dakreparatie en lekkage", foto: "img/reparatie.jpg", pos: "50% 55%",
        tekst: "Lekkage, losse of gebroken pannen, scheuren in bitumen of EPDM: we sporen de oorzaak op en herstellen het waterdicht.",
        punten: ["Lekkage opsporen", "Pannen vervangen", "Stormschade"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Aanleg, reparatie, renovatie en onderhoud van platte daken, met EPDM, bitumen of PVC.",
        punten: ["EPDM", "Bitumen", "PVC"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Een goed geïsoleerd dak houdt de warmte binnen in de winter en uw huis koel in de zomer.",
        punten: ["Bij een dakrenovatie", "Lager energieverbruik", "Aangenamer woonklimaat"] },
      { naam: "Dakgoten", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Dakgoten zorgen dat regenwater snel wordt afgevoerd en niet langs uw gevel loopt. We repareren en vervangen ze.",
        punten: ["Zinken goten", "Goot vervangen", "Lekkende goot"] },
      { naam: "Dakramen", foto: "img/dakraam.jpg", pos: "50% 45%",
        tekst: "Een dakraam geeft veel licht in een aanbouw of op de overloop. We plaatsen het waterdicht in uw dak.",
        punten: ["Plaatsen", "Vervangen", "Waterdicht ingewerkt"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Nieuwe daken in Venray en omstreken.",
    items: [
      { foto: "img/p1.jpg", label: "Strak nieuw pannendak", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Woning met nieuw dak en dakkapel", sub: "Dakrenovatie", pos: "50% 45%" },
      { foto: "img/p3.jpg", label: "Rode pannen op een vrijstaand huis", sub: "Nieuw dak", pos: "50% 40%" },
      { foto: "img/p4.jpg", label: "Pannendak met dakraam", sub: "Dakraam", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Appartementen met nieuw dak", sub: "Zakelijk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, zonder verrassingen achteraf.",
    stappen: [
      { naam: "Aanvraag", tekst: "Bel, app of vul het formulier in. We nemen zo snel mogelijk contact met u op." },
      { naam: "Inspectie", tekst: "Meestal komen we eerst langs, zodat we een eerlijke berekening kunnen maken." },
      { naam: "Offerte en planning", tekst: "Gaat u akkoord, dan plannen we het werk in goed overleg. Onze agenda past zich aan die van u aan." },
      { naam: "Netjes opgeleverd", tekst: "We werken snel en netjes en ruimen aan het eind van elke werkdag alles op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Zij hebben ons gehele dak gerenoveerd, van isolatie en nieuwe pannen voorzien. Het resultaat mag er wezen! … Ook onze buren waren onder de indruk dat op het einde van elke werkdag alles weer netjes werd opgeruimd.", naam: "Christine", sterren: 4 },
      { tekst: "Ze werken super netjes, leveren vakwerk en denken mee … zodat het weer lang mee kan gaan. … Kort gezegd ze leveren vakwerk en ze houden zich aan hun woord!", naam: "Walter v.d.B." },
      { tekst: "Zeer tevreden over het werk van Duran Dak. Hele fijne eigenaar die vooraf duidelijke afspraken maakt en goed meedenkt.", naam: "Ron P." },
      { tekst: "Ons dak kan weer 100 jaar mee! Duran dak heeft ons dak geheel vervangen, aan de rand van de binnenstad. Uitdagende locatie met een dak met allerlei rare hoeken. Werken hard, netjes en communiceren prima.", naam: "Wendy F." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een hecht team met liefde voor het vak",
    rol: "Duran Dak, Venray",
    tekst: [
      "Duran Dak is een dakdekkersbedrijf uit Venray, gespecialiseerd in hellende en platte daken. Met jarenlange ervaring en kennis van alle soorten dakmateriaal helpen we u bij lekkage, reparatie en renovatie.",
      "Is uw dak niet geïsoleerd, dan geven we het een nieuwe opbouw met de isolatiewaarde die u wilt. Gediplomeerd, op elkaar ingespeeld en altijd voor het beste resultaat."
    ],
    foto: "img/team.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van Duran Dak op een dak in aanbouw",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Limburg, Brabant en Gelderland",
    tekst: "Vanuit Venray werken we in de wijde omgeving.",
    plaatsen: ["Venray", "Venlo", "Horst", "Boxmeer", "Roermond", "Nijmegen", "Eindhoven", "Helmond"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. De inspectie en de offerte zijn gratis en zonder verplichtingen." },
    { v: "Ik heb nu een lekkage. Wat moet ik doen?", a: "Bel of app direct, het liefst met een foto. Voor spoed zijn we 24/7 bereikbaar." },
    { v: "Werken jullie ook aan platte daken?", a: "Ja, met EPDM, bitumen of PVC: van een reparatie tot een compleet nieuw plat dak." },
    { v: "Hoe vaak moet een dak onderhouden worden?", a: "Een of twee keer per jaar, zeker na de herfst. Dan voorkomt u verrassingen." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Klaar voor een dak dat er weer jaren tegen kan?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs en maken een eerlijke offerte."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen zo snel mogelijk contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Daklekkage", "Nieuw dak", "Dakrenovatie", "Plat dak", "Dakisolatie", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: pannendak uit de jaren '70, graag nieuw met isolatie",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Fixdak Dakdekkers (Vuren). Bron: fixdak.nl (8-12) + Google (5,0 / 26). Zie content.md.
// Foto's: alleen eigen Google-profielfoto's (de site zelf heeft alleen stock/AI-beelden, niet gebruikt).
window.SITE = {
  naam: "Fixdak Dakdekkers",
  kortNaam: "Fixdak",
  plaats: "Vuren",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Vuren",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 40,
  kleuren: { brand: "#10223b", accent: "#f4a62a" },
  telefoon: "06 85 18 19 64",
  telefoonIntl: "31685181964",
  telBel: "+31685181964",
  email: "info@fixdak.nl",
  adres: ["Industrieweg 11-02", "4214 KZ Vuren"],
  google: { score: "5,0", aantal: "26" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Platte en hellende daken, isolatie, onderhoud en lekkages. Vanuit Vuren, maandag tot en met zaterdag bereikbaar.",

  hero: {
    regels: ["Een dak", "waar u weer", "op kunt bouwen."],
    tekst: "Fixdak Dakdekkers uit Vuren legt, herstelt en onderhoudt platte en hellende daken. Van een lastige lekkage tot een compleet nieuwe dakbedekking.",
    foto: "img/hero.jpg", fotoPos: "50% 62%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 55%",
    fotoAlt: "Nieuwe bitumen dakbedekking op een plat dak, gelegd door Fixdak Dakdekkers",
    donker: true,
    punten: ["5,0 op Google", "Plat én hellend dak", "Ook op zaterdag"]
  },

  marquee: ["Plat dak", "Bitumen", "EPDM", "Dakpannen", "Leien", "Dakisolatie", "Daklekkage", "Dakreparatie", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Dakconstructie"],

  spoed: {
    titel: "Lekkage? Bel of app ons direct.",
    tekst: "Een lekkage kan snel schade geven. We sporen de oorzaak op en verhelpen het, zodat verdere schade wordt voorkomen. Stuur gerust eerst een foto.",
    knop: "Bel 06 85 18 19 64"
  },

  intro: {
    kicker: "Over Fixdak",
    tekst: "Jarenlange ervaring op het dak, met oog voor nieuwe werktechnieken. We denken mee, geven eerlijk advies en werken snel en netjes. Precies wat klanten in hun reviews steeds weer noemen.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "26", tel: 26, label: "Google-reviews" },
      { getal: "Plat", label: "én hellend dak" },
      { getal: "Ma–za", label: "Bereikbaar" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Nieuwbouw, renovatie, onderhoud of herstel. U krijgt eerst deskundig advies en een duidelijke offerte.",
    items: [
      { naam: "Platte daken", foto: "img/p6.jpg", pos: "50% 60%",
        tekst: "Aanleggen en onderhouden van platte daken met bitumen, EPDM of andere moderne dakbedekking. Duurzaam en waterdicht.",
        punten: ["Bitumen", "EPDM", "Nieuw of vervangen"] },
      { naam: "Daklekkage en reparatie", foto: "img/p2.jpg", pos: "50% 50%",
        tekst: "Een lekkage vraagt om snel handelen. We sporen de oorzaak op en herstellen het vakkundig, zodat uw dak weer droog is.",
        punten: ["Lekkage opsporen", "Snel hersteld", "Verdere schade voorkomen"] },
      { naam: "Hellende daken", foto: "img/p3.jpg", pos: "50% 40%",
        tekst: "Installatie en reparatie van hellende daken met dakpannen, leien of andere materialen. Met oog voor detail, voor jaren bescherming.",
        punten: ["Dakpannen", "Leien", "Aansluitingen en goten"] },
      { naam: "Dakisolatie", foto: "img/p4.jpg", pos: "50% 55%",
        tekst: "Isolatie op maat voor platte daken, hellende daken en dakconstructies. Een comfortabeler huis en een lagere energierekening.",
        punten: ["Plat en hellend", "Energiezuinig", "Advies op maat"] },
      { naam: "Onderhoud en inspectie", foto: "img/p5.jpg", pos: "50% 60%",
        tekst: "Preventief onderhoud, grondige inspecties en snelle reparaties. Ook reiniging en een onderhoudsplan, zodat uw dak langer meegaat.",
        punten: ["Dakinspectie", "Reinigen", "Onderhoudsplan"] },
      { naam: "Dakconstructie en renovatie", foto: "img/p1.jpg", pos: "50% 55%",
        tekst: "Voor nieuwbouw of renovatie zorgen we voor een solide en veilige dakconstructie die aan alle bouwnormen voldoet.",
        punten: ["Nieuwbouw", "Renovatie", "Volgens bouwnormen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Strak gelegd, netjes opgeleverd",
    tekst: "Een greep uit recent werk van Fixdak.",
    items: [
      { foto: "img/p6.jpg", label: "Nieuwe dakbedekking met lichtstraat", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p1.jpg", label: "Plat dak tussen de pannendaken", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Strak afgewerkt in de zon", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Dakluik netjes ingewerkt", sub: "Detailwerk", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Aansluiting goot en pannendak", sub: "Reparatie", pos: "50% 40%" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Topservice van Fixdak! Ze kwamen hun afspraken na, werkten ontzettend netjes en het ziet er weer als nieuw uit. Zeker een aanrader voor iedereen die een betrouwbare dakdekker zoekt.", naam: "Harm W." },
      { tekst: "De vakmannen van Fixdak werkten snel, netjes en met zichtbaar vakmanschap. Ze dachten actief mee over duurzame oplossingen en gaven eerlijk advies zonder onnodige verkooppraatjes.", naam: "Jeremy S." },
      { tekst: "Hele goede ervaring, vriendelijke en open over wat ze gaan doen. Ze konden snel aan de slag. Ze denken mee, kwaliteit en prijs komen over een.", naam: "Everdien L." },
      { tekst: "Prima advies en snel geholpen bij een lastige lekkage van de aansluiting tussen pannendak en goot.", naam: "Andrew de G." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Ervaring met een frisse blik",
    tekst: [
      "Fixdak Dakdekkers combineert jarenlange ervaring met de ambitie om steeds nieuwere werktechnieken toe te passen op het dak. Zo pakken we projecten van elke omvang aan, met kwaliteit en klanttevredenheid voorop.",
      "U krijgt eerlijk advies over wat wel en niet nodig is, een duidelijke offerte en vakmensen die netjes werken en hun afspraken nakomen."
    ],
    foto: "img/p5.jpg", fotoPos: "50% 30%", fotoAlt: "Plat dak van Fixdak Dakdekkers",
    knop: "Neem contact op"
  },

  band: {
    foto: "img/p4.jpg", fotoPos: "50% 60%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Bel, app of mail ons. We kijken met u mee en geven eerlijk advies, met een duidelijke offerte."
  },

  contact: {
    titel: "Offerte of advies aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. Een foto helpt ons om snel mee te denken.",
    onderwerpen: ["Daklekkage", "Plat dak", "Hellend dak", "Dakisolatie", "Onderhoud of inspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de aansluiting van de goot",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

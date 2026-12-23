window.SITE = {
  naam: "Garage Meinema",
  vak: "Autogarage",
  plaats: "Haarlem",
  kleuren: { merk: "#5fcb1f" },
  logo: "img/logo.png", logoHoogte: 48,
  telefoon: "023 525 5957",
  whatsapp: false,
  email: "info@garagejmeinema.nl",
  kvk: "62502522",
  adres: ["Sparrenstraat 30", "2023 WX Haarlem"],
  ctaTekst: "Afspraak maken",

  openingstijden: {
    ma: ["08:00", "17:30"], di: ["08:00", "17:30"], wo: ["08:00", "17:30"], do: ["08:00", "17:30"], vr: ["08:00", "17:00"],
    za: "op afspraak", zo: null
  },
  gesloten: [{ van: "2026-12-23", tot: "2027-01-03", reden: "Vakantie" }],

  hero: {
    regels: ["Voor uw dagelijkse auto", "en uw klassieker"],
    tekst: "APK, onderhoud en reparatie in Haarlem. Voor alle merken en jaartallen.",
    foto: "img/hero.jpg", fotoPos: "75% 55%", fotoPosMobiel: "80% 50%",
    fotoAlt: "De werkplaats van Garage Meinema met een groene klassieker en een Porsche op de brug",
    punten: ["Sinds 1976 in de Sparrenstraat", "Reparatie altijd na overleg", "3 maanden garantie op reparaties", "Ook kleine bestelauto's"]
  },

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/motorblok.jpg", fotoPos: "40% 50%", fotoAlt: "Motorblok hangt in de takel in de werkplaats",
    noot: "We geven vooraf een zo goed mogelijke schatting van de kosten. Op reparaties krijgt u 3 maanden garantie, op onderdelen en arbeid.",
    items: [
      { naam: "APK", tekst: "De jaarlijkse keuring van uw auto." },
      { naam: "Onderhoud", tekst: "Van olie verversen tot een algehele onderhoudsbeurt." },
      { naam: "Reparatie", tekst: "Uitlaat, accu, banden of elektronica. Ook voor kleine bestelauto's." },
      { naam: "Klassiekers", tekst: "Reparatie en onderhoud van klassieke auto's. Wij verkopen ook EcoMaxx Classic Car Fuel." },
      { naam: "Airco", tekst: "Diagnose, leeghalen en vullen. En reinigen als het vies ruikt." },
      { naam: "Schade", tekst: "Schadereparatie op afspraak, samen met uw verzekering." },
      { naam: "Auto kopen of verkopen", tekst: "We kopen en verkopen gebruikte auto's. Staat uw auto er niet bij, dan zoeken we er een voor u." }
    ]
  },

  werkplaats: {
    titel: "In de werkplaats",
    tekst: "Modern of klassiek, er staat hier van alles op de brug.",
    items: [
      { foto: "img/werkplaats.jpg", label: "De werkplaats aan de Sparrenstraat", pos: "55% 50%" },
      { foto: "img/lamborghini.jpg", label: "Rode Lamborghini", pos: "50% 50%" },
      { foto: "img/mercedes.jpg", label: "Klassieke Mercedes", pos: "50% 50%" },
      { foto: "img/motorruimte.jpg", label: "Motor eruit", pos: "50% 50%" },
      { foto: "img/bruggen.jpg", label: "Terreinwagens op de brug", pos: "85% 60%" }
    ]
  },

  over: {
    titel: "Ouderwetse service en persoonlijke aandacht",
    foto: "img/stephan.jpg", fotoPos: "50% 30%", fotoPosMobiel: "50% 12%", fotoAlt: "Stephan van Wallinga voor een Mercedes",
    tekst: [
      "Garage Meinema begon op 1 januari 1976 in de Sparrenstraat. Sinds 1 februari 2015 is Stephan van Wallinga de eigenaar. Hij nam het bedrijf over van Jinne Meinema.",
      "We werken met modern gereedschap en moderne apparatuur, zodat we ook nieuwe techniek goed aankunnen.",
      "U bent altijd welkom om binnen te kijken in de garage en de showroom."
    ],
    team: [{ naam: "Stephan van Wallinga", rol: "Eigenaar" }]
  },

  google: { score: "4,9", aantal: 92 },
  reviews: {
    titel: "Wat klanten zeggen",
    link: "https://www.google.com/maps/search/?api=1&query=Garage+Meinema+Haarlem&query_place_id=ChIJn8zH4J_vxUcRYPbXJ8ATD7w",
    items: [
      { naam: "Kirby", tekst: "Top service. Hebben me ter plekke uit de brand geholpen toen ik in de buurt met een lekke band stond. Werd direct geholpen en was in 5 minuten weer op weg. Super!", sterren: 5 },
      { naam: "Karin", tekst: "Prima garage, goede service en goudeerlijk. Hier kan je met een gerust hart je auto laten repareren en APK-keuren. Ik kom hier al jaren tot volle tevredenheid.", sterren: 5 },
      { naam: "Hans", tekst: "Top bedrijf! Geen poespas, geen onzin. Oprecht vakmanschap met aandacht voor de klant en zijn wensen. Wat wil je nog meer?", sterren: 5 }
    ]
  },

  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bel ons of vul het formulier in. Op zaterdag kunt u alleen op afspraak terecht.",
    belofte: "We nemen contact met u op om een dag en tijd af te spreken."
  }
};

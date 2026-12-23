// Garage Remko, Eindhoven. Bron: garageremko.nl en hun Google-profiel (23-12-2026). Logo komt van hun gevelbord.
window.SITE = {
  naam: "Garage Remko",
  vak: "Autogarage",
  plaats: "Eindhoven",
  kleuren: { merk: "#c4161f" },
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 32,
  telefoon: "040 290 4494",
  whatsapp: false,
  email: "info@garageremko.nl",
  adres: ["Hoppenkuil 29", "5626 DD Eindhoven"],
  adresExtra: "Op industrieterrein Kapelbeemd.",
  ctaTekst: "Afspraak maken",
  openingstijden: {
    ma: ["08:30", "17:30"], di: ["08:30", "17:30"], wo: ["08:30", "17:30"], do: ["08:30", "17:30"], vr: ["08:30", "17:30"],
    za: null, zo: null
  },
  gesloten: [{ van: "2026-12-19", tot: "2027-01-03", reden: "Vakantie" }],
  hero: {
    regels: ["De familiegarage van", "Eindhoven sinds 1984"],
    tekst: "Onderhoud, reparatie en APK voor personenauto's, bedrijfswagens en campers. U hoort vooraf wat het kost.",
    foto: "img/hero.jpg", fotoPos: "50% 68%", fotoPosMobiel: "42% 65%",
    fotoAlt: "Het team van Garage Remko voor de garage in Eindhoven",
    punten: ["Alle merken", "Zes maanden garantie op reparaties", "Gratis leenauto"]
  },
  keurmerken: [{ naam: "BOVAG", sub: "erkend garagebedrijf" }],
  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "50% 75%", fotoAlt: "Monteur van Garage Remko werkt onder een auto",
    items: [
      { naam: "APK", tekst: "Voor auto's, bedrijfswagens en campers tot 3.500 kilo. We keuren er zo'n 850 per jaar." },
      { naam: "Kleine beurt", tekst: "Nieuwe olie en oliefilter, en controle van vloeistoffen, accu, banden, remmen en verlichting." },
      { naam: "Grote beurt", tekst: "Volgens het schema van de fabrikant. De APK is er gratis bij, u betaalt alleen de afmeldkosten." },
      { naam: "Storing zoeken", tekst: "We hebben uitleesapparatuur voor veel merken en zoeken uit wat er echt aan de hand is." },
      { naam: "Remmen en koppeling", tekst: "Piept het, trilt het of schakelt hij zwaar? Wij kijken het na." },
      { naam: "Automaat spoelen", tekst: "Schakelt uw automaat schokkerig? Spoelen met verse olie helpt vaak." },
      { naam: "Camper", tekst: "Dankzij onze lange werkput kan elke camper terecht, hoe groot hij ook is." },
      { naam: "Airco en banden", tekst: "Airco controleren en bijvullen. Banden wisselen, vervangen en balanceren." }
    ]
  },
  werkplaats: {
    titel: "Hier staat uw auto",
    tekst: "Vier hefbruggen en een werkput van twintig meter lang.",
    items: [
      { foto: "img/werkplaats-1.jpg", label: "Onze werkplaats aan de Hoppenkuil", pos: "50% 60%" },
      { foto: "img/werkplaats-2.jpg", label: "Remmen nakijken", pos: "50% 50%" },
      { foto: "img/werkplaats-3.jpg", label: "Auto uitlezen", pos: "65% 50%" },
      { foto: "img/werkplaats-4.jpg", label: "Druk controleren", pos: "50% 50%" }
    ]
  },
  over: {
    titel: "Een echt familiebedrijf",
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoPosMobiel: "50% 35%", fotoAlt: "Een band wordt op spanning gebracht",
    tekst: [
      "We begonnen in 1984 in Son met het onderhoud van bedrijfswagens. Sinds 1998 zitten we op Kapelbeemd in Eindhoven en helpen we iedereen met een auto, bus of camper.",
      "De laatste twintig jaar zijn we gespecialiseerd in auto-elektronica en storingen. Ook andere garages vragen ons om hulp."
    ],
    team: [
      { naam: "Wim van Dijk", rol: "Directeur, diagnose en APK", foto: "img/team-wim-2.jpg" },
      { naam: "Arno van Melis", rol: "Monteur, diagnose en APK", foto: "img/team-arno.jpg" },
      { naam: "Bram Aldenhoven", rol: "Monteur en diagnose", foto: "img/team-bram.jpg" },
      { naam: "Jan van Dijk", rol: "Monteur", foto: "img/team-jan.jpg" },
      { naam: "Robby Karthaus", rol: "Monteur", foto: "img/team-robbie.jpg" },
      { naam: "Thijs van Dijk", rol: "Klantcontact en verkoop", foto: "img/team-thijs.jpg" },
      { naam: "Germa van Dijk", rol: "Administratie", foto: "img/team-germa.jpg" },
      { naam: "Wim Abbenes", rol: "Overige werkzaamheden", foto: "img/team-wim.jpg" }
    ]
  },
  google: { score: "4,7", aantal: 68 },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { naam: "Hans G.", tekst: "… Ze vervangen niet zomaar onderdelen maar denken mee in oplossingen. … Dit, na een snelle en effectieve analyse van wat echt het probleem is. Daar hadden eerder al 3 andere garages naar gekeken zonder resultaat maar wel met hoge kosten. …", sterren: 5 },
      { naam: "Michael", tekst: "Camper weg gebracht voor een beurt en APK. Netjes te woord gestaan en eventuele reparaties wordt je netjes gebeld met een prijs opgaaf. Bij ophalen van de camper, alle slechte onderdelen laten zien, waarom ze vervangen zijn. Top service.", sterren: 5 },
      { naam: "Anne", tekst: "Super garage! Breng mijn auto hier nu al 4 jaar en keer op keer tevreden: vriendelijke medewerkers, goede service & eerlijke prijzen!", sterren: 5 }
    ]
  },
  faq: [
    { v: "Moet ik altijd een afspraak maken?", a: "Voor een lampje vervangen, olie bijvullen of uitlezen kunt u zonder afspraak langskomen. Voor ander werk maken we een afspraak." },
    { v: "Krijg ik garantie?", a: "Ja, zes maanden BOVAG-garantie op alle reparaties en onderhoud." },
    { v: "Hoe vroeg mag ik de APK laten doen?", a: "Vanaf twee maanden voor de vervaldatum. De nieuwe datum telt dan gewoon door vanaf de oude, dus u verliest niets." },
    { v: "Vervalt mijn fabrieksgarantie als ik hier kom?", a: "Nee. We werken volgens de voorschriften van de fabrikant, met behoud van de fabrieksgarantie." },
    { v: "Kan ik met een leaseauto komen?", a: "Bij de meeste leasemaatschappijen wel. Wij regelen alles met hen, van de aanvraag tot de factuur." }
  ],
  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bellen gaat het snelst. Liever niet? Vul het formulier in, dan bellen wij u.",
    belofte: "We bellen u terug om een dag en tijd af te spreken."
  }
};

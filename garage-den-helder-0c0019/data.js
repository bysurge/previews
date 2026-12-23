window.SITE = {
  naam: "Garage Den Helder",
  vak: "Autogarage",
  plaats: "Den Haag",
  kleuren: { merk: "#c9252b" },
  logo: "img/logo.png", logoWit: "img/logo.png", logoHoogte: 52, logoMetNaam: true,
  telefoon: "070 323 3561",
  whatsapp: false,
  email: "info@garagedenhelder.nl",
  adres: ["Den Helderstraat 25", "2547 SB Den Haag"],
  ctaTekst: "Afspraak maken",

  openingstijden: {
    ma: ["08:30", "17:00"], di: ["08:30", "17:00"], wo: ["08:30", "17:00"], do: ["08:30", "17:00"], vr: ["08:30", "17:00"],
    za: "op afspraak", zo: null
  },

  hero: {
    regels: ["Uw garage in Den Haag,", "zonder verrassingen achteraf"],
    tekst: "Onderhoud, reparatie en APK voor alle merken. U hoort vooraf wat het kost.",
    foto: "img/hero.jpg", fotoPos: "50% 4%", fotoPosMobiel: "70% 20%",
    fotoAlt: "Vinod van Garage Den Helder bij een auto met open motorkap",
    punten: ["Alle merken, ook hybride", "Altijd eerst overleg over de prijs", "Sinds 2005 in Den Haag"]
  },

  keurmerken: [{ naam: "RDW", sub: "erkend bedrijf" }],

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "50% 50%", fotoAlt: "Laswerk onder een auto op de brug bij Garage Den Helder",
    items: [
      { naam: "APK", tekst: "Voor benzine, diesel, LPG en hybride. Bij een diesel is de roetmeting gratis." },
      { naam: "Kleine beurt", tekst: "Nieuwe olie en een nieuw filter. We controleren alle vloeistoffen en vullen ze bij." },
      { naam: "Grote beurt", tekst: "Een complete veiligheidscheck, met nieuwe olie en filters." },
      { naam: "Reparatie", tekst: "We maken de auto pas als u akkoord bent met de prijs." },
      { naam: "Laswerk", tekst: "Een uitlaat lassen als een nieuwe de moeite niet waard is. Ook laswerk voor de APK." },
      { naam: "Storing uitlezen", tekst: "Brandt er een lampje of hoort u iets geks? We zoeken uit wat het is." },
      { naam: "Airco", tekst: "Vullen, reinigen en repareren. Vaak kan het met een ruildeel, dat is voordeliger." },
      { naam: "Banden en uitlijnen", tekst: "Zomer- en winterbanden, monteren en balanceren. Een lekke band kunnen we meestal repareren." }
    ]
  },

  werkplaats: {
    titel: "Hier staat uw auto",
    items: [
      { foto: "img/pand.jpg", label: "Den Helderstraat 25, bij de deuren met APK", pos: "50% 60%" },
      { foto: "img/werkplaats.jpg", label: "In de werkplaats", pos: "60% 50%" },
      { foto: "img/bord.jpg", label: "Het kantoor, met de sleutels aan de wand", pos: "60% 50%" },
      { foto: "img/onder.jpg", label: "Een auto van onderen bekeken", pos: "50% 50%" }
    ]
  },

  over: {
    titel: "Autorijden hoeft niet duur te zijn",
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoPosMobiel: "50% 45%", fotoAlt: "Achter de balie bij Garage Den Helder",
    tekst: [
      "Met dat idee zijn we in 2005 begonnen. We bespreken vooraf wat er nodig is, wat het kost en of het ook anders kan.",
      "Komen we tijdens het werk iets tegen, dan bellen we u eerst. Zonder uw toestemming vervangen we niets."
    ],
    team: [{ naam: "Vinod", rol: "Eigenaar en automonteur" }]
  },

  google: { score: "4,6", aantal: 102 },
  reviews: {
    titel: "Wat klanten zeggen",
    link: "https://www.google.com/maps/place/Garage+Den+Helder/data=!4m7!3m6!1s0x47c5b1222d4d822b:0xc8ee2782ee40b49a!8m2!3d52.0657868!4d4.2697283!16s%2Fg%2F1tfrlj0z!19sChIJK4JNLSKxxUcRmrRA7oIn7sg",
    items: [
      { naam: "Dion F.", tekst: "De apk van mijn auto was verlopen en ik kon (tussendoor) gelukkig de volgende dag al terecht bij garage Den Helder. Werd netjes in de middag gebeld dat de auto klaar was … Dankjewel Vinod.", sterren: 5 },
      { naam: "Saskia M.", tekst: "Mijn koplamp was kapot dus ik belde of ze mij vandaag konden helpen. Ik kon gelijk terecht en binnen 10 minuten zat er een nieuwe lamp in. Snelle en goede service!", sterren: 5 },
      { naam: "Sha D.", tekst: "Uitstekende ervaring bij deze garage. Alles werd duidelijk uitgelegd en professioneel uitgevoerd. …", sterren: 5 }
    ]
  },

  faq: [
    { v: "Vervalt mijn fabrieksgarantie als ik hier kom?", a: "Nee. We onderhouden uw auto volgens het voorschrift van de fabrikant. De garantie blijft dan gewoon gelden." },
    { v: "Wat als mijn auto niet door de APK komt?", a: "Dan hoort u eerst wat er moet gebeuren en wat het kost. We repareren niets zonder uw toestemming." },
    { v: "Ik heb een lekke band. Kan ik vandaag nog komen?", a: "Bel ons even. We proberen u dezelfde dag te helpen. Vaak kunnen we de band repareren." },
    { v: "Kan ik op zaterdag komen?", a: "Ja, op zaterdag werken we op afspraak. Bel ons van tevoren." }
  ],

  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bellen gaat het snelst. Liever niet? Vul het formulier in, dan bellen wij u."
  }
};

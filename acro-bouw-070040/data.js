// Acro Bouw B.V., Leeuwarden. Bron: acrobouw.nl en Google-profiel (23-12-2026). Alle foto's zijn van het bedrijf zelf.
window.SITE = {
  naam: "Acro Bouw",
  vak: "Bouwbedrijf",
  plaats: "Leeuwarden",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoHoogte: 52,
  kleuren: { accent: "#0b5cab", brand: "#12263b" },
  telefoon: "058 213 0377",
  email: "info@acrobouw.nl",
  adres: ["Ampèrestraat 14C", "8912 AD Leeuwarden"],
  openingstijden: "Maandag t/m vrijdag 07:30 - 17:00",
  voetTekst: "Verbouw, renovatie, restauratie en onderhoud in Leeuwarden en Noord-Nederland.",

  hero: {
    titel: "Wij bouwen aan uw wensen, al sinds 2004",
    tekst: "Acro Bouw verbouwt, renoveert en restaureert woningen, winkels en oude panden in Leeuwarden en omgeving. Met een eigen timmerwerkplaats.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Rij oude winkelpanden met versierde gevels in Leeuwarden",
    foto2: "img/hero-2.jpg", foto2Pos: "42% 45%", foto2Alt: "Steiger met een doek van Acro Bouw voor een gevel aan de Willemskade",
    project: { label: "Art Nouveau", sub: "winkelpand in Leeuwarden" },
    punten: ["35 medewerkers", "Eigen timmerwerkplaats", "Eigen ontwerp- en adviesbureau"]
  },
  google: { score: "4,5", aantal: 11 },

  projecten: {
    titel: "Kijk mee van begin tot eind",
    tekst: "Klik op de fases en zie hoe het werk er onderweg uitzag.",
    items: [
      {
        naam: "Nieuwe woning met houten gevel",
        tekst: "Dit huis bouwden we vanaf de grond op. U ziet de fundering, de kap, het dichte dak en de woning met houten gevel en zonnepanelen.",
        plaats: "Ryptsjerk",
        fotos: [
          { foto: "img/ryptsjerk-1.jpg", fase: "Fundering", alt: "Fundering van witte blokken in een weiland" },
          { foto: "img/ryptsjerk-2.jpg", fase: "Kap", alt: "Houten kap in de steigers met een doek van Acro Bouw" },
          { foto: "img/ryptsjerk-3.jpg", fase: "Dak dicht", alt: "Woning met dakpannen, nog in de steigers" },
          { foto: "img/ryptsjerk-4.jpg", fase: "Klaar", pos: "50% 55%", alt: "Woning met houten gevel, puntdak en zonnepanelen" }
        ]
      },
      {
        naam: "Uitbouw over de hele achtergevel",
        tekst: "De oude achterkant ging eruit. Er kwam een brede uitbouw voor terug, met een houten gevel en glazen schuifdeuren naar de tuin.",
        plaats: "Leeuwarden",
        fotos: [
          { foto: "img/uitbouw-1.jpg", fase: "Sloop", alt: "Puin achter het huis, de gevel staat op stempels" },
          { foto: "img/uitbouw-2.jpg", fase: "Van binnen", alt: "Lege ruimte met open achterkant naar de tuin" },
          { foto: "img/uitbouw-3.jpg", fase: "Klaar", pos: "45% 60%", alt: "Uitbouw met houten gevel en vier glazen deuren" }
        ]
      },
      {
        naam: "Aanbouw met zwarte houten delen",
        tekst: "Naast het bestaande bakstenen pand kwam een aanbouw met zwarte houten delen en witte kozijnen.",
        plaats: "Leeuwarden",
        fotos: [
          { foto: "img/aditech-1.jpg", fase: "In aanbouw", pos: "50% 45%", alt: "Houten wand met blauwe folie en een nieuw raam" },
          { foto: "img/aditech-2.jpg", fase: "Klaar", alt: "Aanbouw met zwarte houten gevel en witte kozijnen" }
        ]
      }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/los-appel.jpg", label: "Winkelpand Appel & Ei", sub: "Leeuwarden", alt: "Winkelpanden met oude gevels in het centrum" },
      { foto: "img/los-dakkapel.jpg", label: "Dakkapel", sub: "Tytsjerk", alt: "Witte dakkapel met drie ramen op een pannendak" },
      { foto: "img/los-boksum.jpg", label: "Badkamer", sub: "Boksum", alt: "Badkamer met donker wastafelmeubel en ronde spiegel" },
      { foto: "img/los-wytgaard.jpg", label: "Badkamer", sub: "Wytgaard", alt: "Badkamer met houten wastafelmeubel" },
      { foto: "img/los-vredeman.jpg", label: "Vredeman de Vriesstraat", sub: "Leeuwarden", alt: "Rode bakstenen gevel met witte erker en balkon" },
      { foto: "img/los-blitsaerd.jpg", label: "Nieuwe woning", sub: "Blitsaerd", alt: "Woning met puntgevel en houten delen" }
    ]
  },

  diensten: {
    titel: "Waarvoor u ons kunt bellen",
    tekst: "Voor kleine en grote projecten, bij u thuis of in uw bedrijfspand.",
    foto: "img/werk.jpg", fotoAlt: "Vakman in een pand dat wordt verbouwd", fotoPos: "50% 55%",
    items: [
      { naam: "Verbouw", tekst: "Een uitbouw, een dakkapel of een nieuwe badkamer. Ook winkels en horeca verbouwen we." },
      { naam: "Renovatie", tekst: "Een pand weer goed en bruikbaar maken. Zo maakten we van een oud pakhuis in Leeuwarden een wijnbar." },
      { naam: "Restauratie", tekst: "Oude panden vragen om zorg. In de binnenstad van Leeuwarden pakten we een verwaarloosd rijksmonument aan." },
      { naam: "Onderhoud", tekst: "Ook voor onderhoud aan uw woning of pand kunt u bij ons terecht." },
      { naam: "Timmerwerk uit eigen werkplaats", kort: "Timmerwerk", tekst: "We hebben een eigen machinale werkplaats. Daar maken we uiteenlopend timmerwerk voor onze projecten." }
    ]
  },

  over: {
    titel: "Begonnen met zeven man, nu met 35",
    tekst: [
      "Acro Bouw werd op 13 december 2004 opgericht. Inmiddels werken er 35 mensen, een mix van jonge en ervaren vakmensen. Gosse Romkes en Mark Hendriks leiden het bedrijf samen.",
      "Bij ons heeft u korte lijnen en wordt er snel geschakeld. We zijn ook erkend leerbedrijf."
    ],
    foto: "img/over.jpg", fotoPos: "84% 60%", fotoAlt: "Het pand van Acro Bouw aan de Ampèrestraat in Leeuwarden",
    naam: "Gosse Romkes en Mark Hendriks", rol: "Acro Bouw B.V."
  },
  keurmerken: [
    { naam: "Bouwend Nederland" }, { naam: "VCA" }, { naam: "Erkend leerbedrijf" }
  ],

  reviews: {
    titel: "Wat klanten op Google schrijven",
    items: [
      { tekst: "Alleen maar goed contact gehad en alleen maar goed werk zien leveren! Tevreden.", naam: "Mitch D.", sterren: 5 },
      { tekst: "Aanbouw gebouwd, we zijn erg tevreden!", naam: "Fardou D.", sterren: 5 },
      { tekst: "Het beste... Absoluut topklasse.", naam: "Tom W.", sterren: 5 }
    ]
  },

  contact: {
    titel: "Vertel ons wat u wilt verbouwen",
    tekst: "Een paar zinnen over uw plan is genoeg. U kunt ons ook bellen of mailen."
  }
};

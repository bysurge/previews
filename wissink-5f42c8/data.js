// Hoveniersbedrijf Erik Wissink (Enschede). Bron: hovenierwissink.nl (29-11-2026, WordPress-thema uit 2015, slider laadt niet) + Google (4,6 uit 11).
// Foto's: eigen werkfoto's van hun site (1000x750, niet groter beschikbaar). Google-foto's NIET gebruikt (o.a. orchideeën en bruggenbouw, niet van deze zaak).
// Geen 06 op de site -> whatsapp:false. Voornaam Erik staat op hun eigen site.
window.SITE = {
  naam: "Hoveniersbedrijf Erik Wissink",
  kortNaam: "Wissink",
  vak: "Hovenier",
  plaats: "Enschede",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 48,
  kleuren: { brand: "#24402f", accent: "#a5743f" },
  telefoon: "053 428 20 06",
  telBel: "+31534282006",
  whatsapp: false,
  email: "info@hovenierwissink.nl",
  adres: "Wissinksdijk 114, 7548 PD Enschede",
  google: { score: "4,6", aantal: 11 },
  ctaTekst: "Vraag Erik om advies",
  voetTekst: "Hovenier in Enschede sinds 1994. Tuinaanleg, renovatie, onderhoud, boomverzorging en beplanting voor particulieren en bedrijven.",

  hero: {
    regels: ["Vakwerk in", "uw tuin,", "*sinds 1994.*"],
    tekst: "Hoveniersbedrijf Erik Wissink legt tuinen aan, onderhoudt ze en verzorgt bomen en beplanting. Vakkundig, met de juiste machines, en altijd in nauw overleg met u.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "62% 60%", donker: true,
    fotoAlt: "Gazon met bloeiende rododendrons onder een pergola met blauweregen",
    punten: ["Sinds 1994 in Enschede", "Voor particulieren en bedrijven"]
  },

  marquee: ["Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Boomverzorging", "Snoeiwerk", "Stobben frezen", "Beplanting", "Bestrating"],

  intro: {
    kicker: "Hoveniersbedrijf Erik Wissink",
    tekst: "De kracht van ons bedrijf? *Vakkundigheid en enthousiasme,* voor en tijdens het werk. We werken in nauw overleg met u, want is de klant tevreden, dan zijn wij het ook.",
    stats: [
      { getal: "1994", label: "Hovenier sinds" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "Ma-vr", label: "Bereikbaar van 8 tot 5" }
    ]
  },

  diensten: {
    titel: "Van aanleg tot *boomverzorging*",
    tekst: "Alles voor uw tuin uit één hand, voor particuliere tuinen en bedrijven.",
    items: [
      { naam: "Tuinaanleg en renovatie", foto: "img/graafwerk.jpg", pos: "50% 55%",
        tekst: "Een nieuwe tuin of uw tuin vernieuwen? Met een tekening of schets laten we concreet zien wat er mogelijk is. Uw eigen ideeën zijn natuurlijk welkom.",
        punten: ["Bestrating", "Pergola's, schuttingen en (Frans) hekwerk", "Vijvers, tuinhuisjes en tuinverlichting"] },
      { naam: "Tuinonderhoud", foto: "img/spitten.jpg", pos: "50% 45%",
        tekst: "Bij ons is uw tuin in goede en deskundige handen. We hebben de kennis en de juiste machines om het werk vakkundig te doen.",
        punten: ["Snoeien en bemesten", "Borders onkruidvrij houden", "Maaien, verticuteren en doorzaaien"] },
      { naam: "Boomverzorging en snoeiwerk", foto: "img/boom-snoeien.jpg", pos: "50% 40%",
        tekst: "Bomen en grote struiken verwijderen, op- of uitsnoeien en stobben wegfrezen. Takken versnipperen we, en de snippers kunt u weer in uw tuin gebruiken.",
        punten: ["Bomen snoeien en verwijderen", "Stobben frezen", "Takken versnipperen"] },
      { naam: "Beplanting", foto: "img/boom-planten.jpg", pos: "50% 50%",
        tekst: "We leveren en planten diverse soorten en maten, en denken graag met u mee over de juiste keuze voor uw tuin.",
        punten: ["Bomen, leibomen en fruitbomen", "Heesters en vaste planten", "Bos- en haagplantsoen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Tuinen in en rond *Enschede*",
    tekst: "Een greep uit tuinen die we aanlegden en onderhouden.",
    items: [
      { foto: "img/boom-gazon.jpg", label: "Ruime tuin met gazon en solitaire boom", sub: "Tuinonderhoud", pos: "50% 55%" },
      { foto: "img/rondpad.jpg", label: "Rond klinkerpad met zonnewijzer", sub: "Tuinaanleg" },
      { foto: "img/buxustuin.jpg", label: "Formele tuin met buxusvakken", sub: "Snoeiwerk" },
      { foto: "img/plantenbak.jpg", label: "Zomerbeplanting in een stenen schaal", sub: "Beplanting" },
      { foto: "img/stobben.jpg", label: "Stobben frezen", sub: "Boomverzorging" }
    ]
  },

  werkwijze: {
    titel: "Zo werken *wij*",
    tekst: "In nauw overleg, van het eerste idee tot het laatste snoeiwerk.",
    stappen: [
      { naam: "Kennismaken", tekst: "U belt of mailt, en we bespreken wat u wilt met uw tuin." },
      { naam: "Tekening of schets", tekst: "Waar nodig laten we met een tekening of schets concreet zien wat er mogelijk is." },
      { naam: "Uitvoering", tekst: "We voeren het werk vakkundig uit, met de juiste machines voor elke klus." },
      { naam: "Onderhoud", tekst: "Ook daarna houden we uw tuin, bomen en beplanting graag in topconditie." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Marian van't Hof", tekst: "Erik is een vakman die echt van zijn werk houdt. Samen met zijn medewerker levert hij vakwerk. … Door zijn vakmanschap komt er altijd een perfecte oplossing voor iedere vraag." },
      { naam: "Iris", tekst: "Meedenkend, vriendelijk en zeer professioneel. Mooie leilindebomen laten planten. Bedankt!" },
      { naam: "SvM", tekst: "Vakman, vriendelijk en zeer professioneel! Ik raad dit aan!" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Erik *Wissink*",
    rol: "Hovenier en eigenaar",
    tekst: [
      "Sinds 1994 werkt Hoveniersbedrijf Erik Wissink in tuinaanleg, tuinonderhoud, boomverzorging en snoeiwerk, voor bedrijven en particulieren.",
      "Is een boom te hoog om zelf veilig te doen? Dan werken we nauw samen met professionele boomverzorgers. Zo bent u altijd verzekerd van vakwerk."
    ],
    foto: "img/wals.jpg", fotoPos: "40% 65%", fotoAlt: "Trilwals op een gazon bij de aanleg van een tuin",
    knop: "Mail Erik"
  },

  faq: [
    { v: "Kunnen jullie laten zien hoe mijn tuin wordt?", a: "Ja. Met een tekening of schets laten we concreet zien wat er mogelijk is. Uw eigen ideeën nemen we daarin mee." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker. We werken zowel voor bedrijven als voor particuliere klanten." },
    { v: "Kunnen jullie een boomstronk verwijderen?", a: "Ja, we frezen stobben weg en versnipperen takken. De snippers kunt u eventueel weer in uw tuin gebruiken." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Van maandag tot en met vrijdag van 8.00 tot 17.00 uur. Mailen kan altijd." }
  ],

  band: {
    foto: "img/boom-gazon.jpg", fotoPos: "50% 45%",
    titel: "Plannen voor *uw tuin?*",
    tekst: "Bel of mail ons gerust. Erik denkt graag met u mee, ook over de juiste beplanting."
  },

  contact: {
    titel: "Vraag Erik om *advies*",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Tuinaanleg en renovatie", "Tuinonderhoud", "Boomverzorging en snoeiwerk", "Beplanting"],
    voorbeeld: "Bijvoorbeeld: twee grote coniferen weghalen en er leilindes voor in de plaats"
  }
};

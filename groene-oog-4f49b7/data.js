// Het Groene Oog (Den Haag). Bron: hetgroeneoog.nl (29-11-2026, één pagina) + Google (4,2 uit 5).
// Foto's: eigen projectfoto's van hun site. Geen eigenaarsnaam op de site -> bedrijfsnaam + "jullie".
// Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer.
window.SITE = {
  naam: "Het Groene Oog",
  kortNaam: "Het Groene Oog",
  vak: "Ecologisch hovenier",
  plaats: "Den Haag",
  titelExtra: "Ecologisch hovenier in Den Haag",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "icoon",
  logoMetNaam: true,
  logoHoogte: 38,
  kleuren: { brand: "#1e3d2f", accent: "#8a9a2e" },
  telefoon: "070 346 54 74",
  telBel: "+31703465474",
  whatsapp: false,
  email: "info@hetgroeneoog.nl",
  adres: ["Da Costastraat 85", "2513 RP Den Haag"],
  google: { score: "4,2", aantal: 5 },
  ctaTekst: "Mail Het Groene Oog",
  voetTekst: "Ecologisch hovenier in Den Haag. Tuinontwerp, aanleg, boomverzorging, natuurlijke tuinmeubelen en onderhoud.",

  hero: {
    regels: ["Een tuin die", "leeft, voor", "*mens en dier.*"],
    tekst: "Het Groene Oog legt uw tuin ecologisch aan en houdt hem bij. Met inheemse planten, natuurlijke materialen en een ontwerp dat past bij u en uw tuin.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "40% 50%", donker: true,
    fotoAlt: "Weelderige tuin met borders, hosta's en een gazon",
    badge: "Natuurlijk tuinen",
    punten: ["Inheemse planten", "Geen onnodige bestrijdingsmiddelen"]
  },

  marquee: ["Tuinontwerp", "Ecologische tuinaanleg", "Boomverzorging", "Natuurlijke tuinmeubelen", "Tuinonderhoud", "Daktuinen", "Vijvers"],

  intro: {
    kicker: "Ecologisch hovenier",
    tekst: "Inheemse planten, natuurlijke materialen en een ontwerp dat past bij *de stand van uw tuin.* Zo ontstaat een groene plek die het hele jaar mooi is, en waardevol voor mens, dier en bodem.",
    stats: [
      { getal: "Inheems", label: "Planten die hier thuishoren" },
      { getal: "Natuurlijk", label: "Hout, steen en grind" },
      { getal: "Levend", label: "Voor vogels, insecten en bodem" },
      { getal: "Den Haag", label: "Van stadstuin tot daktuin" }
    ]
  },

  diensten: {
    titel: "Alles voor een *groene tuin*",
    tekst: "Van ontwerp tot boomverzorging, en van tuinmeubelen tot onderhoud. Alles onder één dak.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 55%",
        tekst: "Een persoonlijk ontwerp op maat, afgestemd op licht, bodem en hoe u de tuin gebruikt.",
        punten: ["Afgestemd op licht en bodem", "Past bij hoe u leeft", "Ook voor kleine stadstuinen"] },
      { naam: "Ecologische aanleg", foto: "img/aanleg.jpg", pos: "50% 55%",
        tekst: "Van eerste schets tot bloeiende tuin. We leggen aan met inheemse planten en natuurlijke materialen, zoals gestapelde muurtjes, houten palen en grind.",
        punten: ["Inheemse beplanting", "Gestapelde muren en paden", "Vijvers en daktuinen"] },
      { naam: "Boomverzorging", foto: "img/bomen.jpg", pos: "50% 40%",
        tekst: "Snoei, kroonreductie en verzorging van bomen, door ervaren handen.",
        punten: ["Snoeien", "Kroonreductie", "Verzorging van bomen"] },
      { naam: "Natuurlijke tuinmeubelen", foto: "img/meubels.jpg", pos: "50% 60%",
        tekst: "Duurzame tuinmeubelen van natuurlijk hout, op maat gemaakt zodat ze echt bij uw tuin passen.",
        punten: ["Natural edge banken", "Palenbakken met bank", "Oppottafel van eikenhout"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Het hele jaar rond: snoeien, aanplanten, bemesten en de tuin klaarmaken voor het volgende seizoen. Zonder onnodige bestrijdingsmiddelen.",
        punten: ["Structureel of per seizoen", "Snoeien en aanplanten", "Bemesting"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Tuinen van *Het Groene Oog*",
    tekst: "Een greep uit tuinen, muurtjes, banken en daktuinen die we maakten. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-palenbak.jpg", label: "Daktuin met palenbak en bank", sub: "Daktuin" },
      { foto: "img/g-bank.jpg", label: "Gestapelde muur met bankje", sub: "Aanleg" },
      { foto: "img/g-trap.jpg", label: "Tuintrap met stapelmuur", sub: "Aanleg" },
      { foto: "img/g-brug.jpg", label: "Brug met balustrade", sub: "Houtwerk" },
      { foto: "img/g-klinker.jpg", label: "Klinkerterras", sub: "Bestrating" },
      { foto: "img/g-schuur.jpg", label: "Schuur met pergola", sub: "Houtwerk" },
      { foto: "img/g-duin.jpg", label: "Duintuin", sub: "Ontwerp en aanleg" },
      { foto: "img/g-fiets.jpg", label: "Fietsberging in het groen", sub: "Aanleg" },
      { foto: "img/g-muur.jpg", label: "Omvorming tegelmuur", sub: "Aanleg" },
      { foto: "img/g-sedum.jpg", label: "Sedumdak", sub: "Onderhoud" }
    ]
  },

  werkwijze: {
    titel: "Zo groeit *uw tuin*",
    tekst: "Rustig beginnen bij wat er al is, en dan stap voor stap naar een tuin die leeft.",
    stappen: [
      { naam: "Kennismaken", tekst: "U mailt of belt, en we kijken samen naar uw tuin en uw wensen." },
      { naam: "Ontwerp op maat", tekst: "Een plan dat past bij licht, bodem en hoe u de tuin wilt gebruiken." },
      { naam: "Natuurlijke aanleg", tekst: "Met inheemse planten en natuurlijke materialen, van muurtje tot bank." },
      { naam: "Onderhoud", tekst: "Het hele jaar rond, zodat de tuin met elk seizoen sterker wordt." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Hein B.", tekst: "… tuin aangelegd en nu sporadisch onderhoud. Supertuin!" },
      { naam: "Olli P.", tekst: "Super veel locale know-how en veel enthousiasme." }
    ]
  },

  over: {
    kicker: "Natuurlijk tuinen", navNaam: "Over ons",
    titel: "Een groen oog *voor uw tuin*",
    rol: "Ecologisch hovenier in Den Haag",
    tekst: [
      "Het Groene Oog maakt tuinen die goed zijn voor mens, dier en bodem. Met inheemse planten, natuurlijke materialen en houtwerk dat bij de tuin past.",
      "Van een kleine stadstuin of binnentuin tot een daktuin: we denken mee over een ontwerp dat bij u en uw plek past, en houden de tuin daarna graag bij."
    ],
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Tuin in aanleg met nieuwe paden en een gestapelde muur",
    knop: "Mail Het Groene Oog"
  },

  faq: [
    { v: "Wat maakt een tuin ecologisch?", a: "We werken met inheemse planten en natuurlijke materialen, en gebruiken geen onnodige bestrijdingsmiddelen. Zo wordt uw tuin waardevol voor vogels, insecten en de bodem." },
    { v: "Doen jullie ook kleine stadstuinen?", a: "Ja, veel van onze tuinen zijn stadstuinen, binnentuinen en daktuinen in Den Haag." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Zeker. Structureel of per seizoen: snoeien, aanplanten, bemesten en de tuin klaarmaken voor het volgende seizoen." },
    { v: "Maken jullie ook tuinmeubelen?", a: "Ja, duurzame en natuurlijke tuinmeubelen, zoals banken van boomstammen en een oppottafel van eikenhout." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Zin in een tuin *die leeft?*",
    tekst: "Mail of bel Het Groene Oog. We horen graag van u."
  },

  contact: {
    titel: "Mail of bel *Het Groene Oog*",
    tekst: "Vertel kort wat u voor ogen heeft. We horen graag van u en nemen snel contact op.",
    onderwerpen: ["Tuinontwerp", "Ecologische aanleg", "Boomverzorging", "Tuinmeubelen", "Tuinonderhoud"],
    voorbeeld: "Bijvoorbeeld: stadstuin van 6 bij 8 meter, minder tegels en meer inheemse planten"
  }
};

// JVH Dakwerken B.V. (Uden). Bron: jvhdakwerken.nl (10-12, 20 pagina's) + Google (5,0 / 84). Zie content.md.
// Vindbaar-lead: hun site is al redelijk. Jorick staat op hun "Over ons" als man achter het bedrijf -> "Hoi Jorick!".
// Reviews = Google-reviews die op hun eigen site (Trustindex) staan, ingekort met "…".
// Tellers op hun site staan op 0 (kapot) en "jarenlange ervaring" zonder jaartal -> geen jaartallen of aantallen getoond.
window.SITE = {
  naam: "JVH Dakwerken",
  kortNaam: "JVH Dakwerken",
  plaats: "Uden",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Uden voor renovatie, reparatie en steigerbouw",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 54,
  kleuren: { brand: "#1c1d20", accent: "#d21f2b", ink: "#111214" },
  telefoon: "06 28943863",
  telefoonIntl: "31628943863",
  telBel: "+31628943863",
  email: "info@jvhdakwerken.nl",
  adres: ["Horgetouw 14", "5404 MB Uden"],
  kvk: "82043094",
  google: { score: "5,0", aantal: 84 },
  navCta: "Gratis offerte",
  ctaTekst: "Vraag gratis een offerte aan",
  waTekst: "WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "JVH Dakwerken & Steigerbouw uit Uden: dakrenovatie, dakreparatie, pannendaken, platte daken, schoorstenen en steigerbouw voor particulieren, bedrijven en VvE's in de regio.",

  hero: {
    regels: ["Uw dak", "in goede handen."],
    tekst: "Dakrenovaties, dakreparaties, pannendaken en platte daken voor particulieren en bedrijven. Vanuit Uden, met eigen steigerbouw.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "50% 40%",
    fotoAlt: "Woning met een nieuw pannendak, gelegd door JVH Dakwerken",
    donker: true,
    punten: ["100% tevredenheidsgarantie", "24/7 bereikbaar", "Eigen steigerbouw"]
  },

  spoed: {
    titel: "Lekkage of schade aan uw dak?",
    tekst: "We zijn 24/7 bereikbaar. Bel direct, of stuur een foto via WhatsApp."
  },

  marquee: ["Pannendaken", "Platte daken", "Bitumen", "EPDM", "Dakrenovatie", "Dakreparatie", "Schoorsteenrenovatie", "Steigerbouw", "VvE-daken", "Nieuwbouw"],

  intro: {
    kicker: "Dakdekker in Uden",
    tekst: "Wat begon met één man, een busje en wat gereedschap, is uitgegroeid tot een no-nonsense team voor dak- en steigerwerk. Duidelijke afspraken, eerlijk advies en werk dat netjes en veilig wordt opgeleverd.",
    stats: [
      { getal: "5,0", label: "Uit 84 Google-reviews" },
      { getal: "100%", label: "Tevredenheidsgarantie" },
      { getal: "24/7", label: "Bereikbaar" },
      { getal: "Gratis", label: "Offerte, vrijblijvend" }
    ]
  },

  diensten: {
    titel: "Onze dakwerken in Uden en omgeving",
    tekst: "Van een kleine reparatie tot een complete dakrenovatie, voor particulieren, bedrijven en VvE's.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Nieuwbouw, renovatie of losse dakpannen vervangen. Met keramische en betonnen pannen en een duurzame, waterdichte afwerking.",
        punten: ["Keramische en betonnen pannen", "Panlatten, tengels en isolatie", "Nokvorsten en reparaties"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 55%",
        tekst: "Complete platte daken en renovatie met bitumen en EPDM, inclusief isolatie, dakranden en lichtkoepels.",
        punten: ["Bitumen en EPDM", "Dakranden en lichtkoepels", "Volledig waterdicht"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak verouderd? We vernieuwen het compleet of vervangen gericht wat nodig is, en verbeteren meteen de isolatie.",
        punten: ["Dakbeschot vernieuwen", "Isolatie verbeteren", "Lood- en zinkwerk"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Voegwerk, metselwerk en loodwerk hersteld, zodat uw schoorsteen weer veilig en waterdicht is.",
        punten: ["Voeg- en metselwerk", "Loodwerk vervangen", "Schoorsteenkappen"] },
      { naam: "Steigerbouw", foto: "img/steiger.jpg", pos: "50% 50%",
        tekst: "Veilige steigers voor onze eigen dakwerken, maar ook los voor ander werk op hoogte. Montage en demontage volgens de geldende normen.",
        punten: ["Gevelsteigers en rolsteigers", "Montage en demontage", "Gecertificeerde materialen"] }
    ],
    meer: [
      { naam: "Nieuwbouw", tekst: "Het hele daktraject voor uw nieuwe woning, aanbouw of bedrijfspand: van constructie en isolatie tot afwerking." },
      { naam: "VvE-dakrenovatie", tekst: "Dakrenovatie voor appartementencomplexen, met één aanspreekpunt voor de vereniging." },
      { naam: "Dakonderhoud", tekst: "Inspecteren, reinigen en herstellen waar nodig, zodat uw dak langer meegaat." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk in de regio",
    tekst: "Pannendaken, platte daken en steigers: allemaal eigen werk.",
    items: [
      { foto: "img/p1.jpg", label: "Dakrenovatie met eigen steiger en lift", sub: "Renovatie", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Pannendak met dakkapel", sub: "Pannendaken", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Nieuw plat dak met lichtkoepels", sub: "Platte daken", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Strak gelegde dakpannen", sub: "Pannendaken", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Steiger rond een appartementencomplex", sub: "VvE en steigerbouw", pos: "50% 50%" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vakkundige en snelle service. Jorick is eerst op locatie geweest om de oorzaak van de lekkage te inspecteren. … Ook de demontage en montage van de zonnepanelen werd geregeld. Jorick regelt het echt van A tot Z.", naam: "Stan R." },
      { tekst: "Mijn dak is prachtig vernieuwd, alle benodigde aanpassingen zijn netjes uitgevoerd en ook de nieuwe dakgoot en regenpijpen zijn vakkundig geplaatst. Fijn contact, vriendelijk personeel, goed werk en een mooi eindresultaat.", naam: "Marie-Louise C." },
      { tekst: "Jorick en zijn team hebben bij ons fantastisch werk geleverd. Heel goede communicatie en het is een heel fijn team. Werken heel netjes en afspraak = afspraak.", naam: "Jeroen Z." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Achter JVH staat Jorick",
    rol: "Jorick, JVH Dakwerken & Steigerbouw",
    tekst: [
      "Vakman en ondernemer met een passie voor eerlijk werk. Wat begon met een busje, wat gereedschap en de overtuiging om het vak goed te doen, is uitgegroeid tot een groeiend bedrijf in dak- en steigerwerk.",
      "Geen half werk en geen loze beloftes. Zien we risico's in een opdracht, dan zeggen we dat eerlijk en denken we mee over een oplossing. Tot die tijd zeggen we hier in Brabant: houdoe!"
    ],
    foto: "img/over.jpg", fotoPos: "50% 45%", fotoAlt: "Woning in de steigers voor een dakrenovatie door JVH Dakwerken",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Uden en omgeving",
    tekst: "Vanuit Uden werken we in een groot deel van de regio, voor particulieren en bedrijven.",
    plaatsen: ["Uden", "Veghel", "Volkel", "Odiliapeel", "Nistelrode", "Heeswijk-Dinther", "Schijndel", "Mariaheide", "Erp", "Boekel", "Mill", "Cuijk", "Grave", "Nijmegen"]
  },

  faq: [
    { v: "Is een offerte gratis?", a: "Ja. Bespreek uw wensen met ons en u krijgt vrijblijvend een passende offerte." },
    { v: "Doen jullie ook de steiger?", a: "Ja. We bouwen onze eigen steigers, en leveren ze ook los voor ander werk op hoogte." },
    { v: "Werken jullie ook voor VvE's en bedrijven?", a: "Ja. We werken voor particulieren, bedrijven en VvE's, van een kleine reparatie tot een complete renovatie." },
    { v: "Ik heb een lekkage. Wanneer kunnen jullie komen?", a: "We zijn 24/7 bereikbaar. Bel of stuur een foto via WhatsApp, dan kijken we wat er nodig is." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Uw dak toe aan onderhoud of renovatie?",
    tekst: "Bespreek uw wensen met ons en ontvang vrijblijvend een passende offerte."
  },

  contact: {
    titel: "Vraag gratis een offerte aan",
    tekst: "Vertel kort wat er speelt, dan nemen we snel contact met u op. Een foto via WhatsApp helpt ons meteen op weg.",
    onderwerpen: ["Lekkage of reparatie", "Dakrenovatie", "Pannendak", "Plat dak", "Schoorsteen", "Steigerbouw", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dakpannen zijn verschoven na de storm en het lekt bij de schoorsteen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

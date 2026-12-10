// Dakbedekking Van Eerd B.V. (Tilburg). Bron: dakbedekking-vaneerd.nl (10-12) + Google (4,9 / 170). Zie content.md.
// Insteek "vindbaar": diensten, werkgebied en vragen helder in hun eigen woorden. Geen 06: whatsapp uit, vast nummer.
// Adres: site zegt Aphroditestraat 35, Google Hart van Brabantlaan 12 -> site-adres aangehouden (Marco: even checken).
window.SITE = {
  naam: "Dakbedekking Van Eerd",
  kortNaam: "Van Eerd",
  plaats: "Tilburg",
  vak: "Dakdekker",
  titelExtra: "Platte en hellende daken in Tilburg en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#26282b", accent: "#f2c200", ink: "#1a1b1d" },
  telefoon: "013 207 6748",
  telBel: "+31132076748",
  whatsapp: false,
  email: "info@dakbedekking-vaneerd.nl",
  adres: ["Aphroditestraat 35", "5047 TW Tilburg"],
  kvk: "82373167",
  google: { score: "4,9", aantal: 170 },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  voetTekst: "Dakdekkersbedrijf uit Tilburg voor platte en hellende daken. Renovatie, reparatie, onderhoud en isolatie, voor particulieren en bedrijven. 24/7 bereikbaar bij spoed.",

  hero: {
    regels: ["Uw dak,", "goed gedaan.", "Vanuit Tilburg."],
    tekst: "We renoveren, repareren en isoleren platte en hellende daken van woningen en bedrijfspanden. Altijd eerst een gratis dakinspectie, zonder voorrijkosten.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "45% 50%",
    fotoAlt: "Dakdekkers van Van Eerd leggen nieuwe dakpannen",
    donker: true,
    punten: ["10 jaar garantie op renovaties", "VCA-gediplomeerd", "Gratis dakinspectie"]
  },

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "We zijn 24/7 bereikbaar en komen zo snel mogelijk.",
    knop: "Bel 013 207 6748"
  },

  marquee: ["Dakrenovatie", "Pannendaken", "Dakpannen vervangen", "Bitumen daken", "Dakisolatie", "Dakramen en lichtkoepels", "Loodwerk", "Zinkwerk", "Schoorstenen", "Vogelwering", "Daklekkage", "Stormschade"],

  intro: {
    kicker: "Dakdekker in Tilburg",
    tekst: "Eén aanspreekpunt van de eerste inspectie tot de oplevering. Zo weet u wie er aan uw dak werkt en waar u aan toe bent: een heldere prijs vooraf, zonder verrassingen achteraf.",
    stats: [
      { getal: "10+", label: "Jaar daken vanuit Tilburg" },
      { getal: "4,9", label: "Uit 170 Google-reviews" },
      { getal: "10 jaar", label: "Garantie op renovaties" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd en met A-merken",
  keurmerken: [
    { naam: "VCA", sub: "Gediplomeerd", logo: "img/k-vca.png" },
    { naam: "SBB", sub: "Erkend leerbedrijf", logo: "img/k-sbb.png" },
    { naam: "BMI Icopal", logo: "img/k-icopal.png" },
    { naam: "BMI Monier", logo: "img/k-monier.png" },
    { naam: "Koramic", logo: "img/k-koramic.png" }
  ],

  diensten: {
    titel: "Van één pan tot een heel nieuw dak",
    tekst: "Voor platte en hellende daken, voor particulieren en bedrijven. U begint altijd met een gratis dakinspectie.",
    knop: "Inspectie aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Blijft uw dak lekken of is de zolder ijskoud? We vernieuwen dakbedekking, ondergrond en isolatie in één keer.",
        punten: ["Plat en hellend", "Isolatie meteen mee", "10 jaar garantie"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Gebroken of poreuze pannen vervangen per stuk, per dakvlak of het hele dak. Of het hele pannendak opnieuw opbouwen.",
        punten: ["Panlatten en folie", "Nieuwe pannen van A-merken", "Ook losse pannen"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Blazen, scheuren of plassen op uw platte dak? We vervangen bitumen op woningen, uitbouwen, garages en bedrijfspanden.",
        punten: ["Woning, garage, uitbouw", "Bedrijfspanden", "10 jaar garantie bij vervanging"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Een koude zolder en hoge stookkosten aanpakken. Platte daken isoleren we aan de buitenkant, hellende daken onder de pannen.",
        punten: ["Plat en hellend dak", "Lagere stookkosten", "Combineren met renovatie"] }
    ],
    meer: [
      { naam: "Lood- en zinkwerk", tekst: "Gescheurd lood bij schoorsteen of dakkapel vervangen, en lekkende goten herstellen of vernieuwen." },
      { naam: "Schoorstenen", tekst: "Uitgesleten voegen vernieuwen, een lekkende schoorsteen herstellen of veilig verwijderen." },
      { naam: "Dakramen en lichtkoepels", tekst: "Meer licht in huis, of een lekkende koepel vervangen en waterdicht aansluiten." },
      { naam: "Vogelwering", tekst: "Vogels weren onder uw dakpannen en zonnepanelen, zonder schade aan het dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Op de klus",
    titel: "Elke dag op het dak",
    tekst: "Onze bussen rijden elke dag uit naar daken in Brabant en ver daarbuiten.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe bitumen dakbedekking", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nieuwe pannen het dak op", sub: "Pannendak", pos: "50% 40%" },
      { foto: "img/p3.jpg", label: "Perronoverkapping", sub: "Nachtwerk", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Nieuw pannendak", sub: "Dakrenovatie", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Dakpan op maat geslepen", sub: "Vakwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eerst kijken, dan een helder voorstel. Pas daarna gaan we aan de slag.",
    stappen: [
      { naam: "Aanvraag", tekst: "Bel, mail of vraag online een gratis dakinspectie aan. We reageren snel." },
      { naam: "Gratis inspectie", tekst: "Een dakdekker bekijkt het hele dak en vertelt eerlijk wat er nodig is, en wat niet." },
      { naam: "Helder voorstel", tekst: "U krijgt een duidelijke offerte met een vaste prijs. 100% vrijblijvend." },
      { naam: "Vakwerk en oplevering", tekst: "Met eigen bus en steiger op locatie, netjes afgewerkt en opgeruimd." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Reageren uiterst snel en komen hun afspraken na. Daarnaast in mijn optiek vakwerk geleverd. Ligt er snaarstrak en netjes in.", naam: "Berrie V." },
      { tekst: "Eerlijke prijs en echt vakwerk geleverd. Denk zelfs dat ze iets meer gedaan hebben dan op de offerte stond en dat zonder extra kosten.", naam: "Wolter S." },
      { tekst: "Daklekkage gemeld en op zelfs zondag kwamen ze kijken. Meteen een afspraak gemaakt en lekkage is vakkundig verholpen.", naam: "Ferrie05" },
      { tekst: "Voor de renovatie van ons platte dak. En wat een prettige partij, zowel de communicatie als de werkzaamheden zijn op en top. … Ik ben super tevreden!", naam: "Pepijn R." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakwerk van begin tot eind in één hand",
    rol: "Dakbedekking Van Eerd B.V., Tilburg",
    tekst: [
      "Al ruim tien jaar repareren, vernieuwen en isoleren we platte en hellende daken van woningen en bedrijfspanden. Van een lekkende dakkapel tot het platte dak van een bedrijfspand.",
      "We werken met gecertificeerde materialen van onder meer BMI Icopal, BMI Monier en Koramic, en onze vakmensen zijn VCA-gediplomeerd. Veilig werken op hoogte en een nette afwerking horen er gewoon bij. Ook een onderhoudscontract is mogelijk."
    ],
    foto: "img/over.jpg", fotoPos: "35% 25%", fotoAlt: "Dakdekker van Van Eerd bij de bedrijfsbus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Tilburg en ver daarbuiten",
    tekst: "Vanuit Tilburg werken we in een straal van 75 kilometer. Grotere projecten pakken we door heel Nederland op.",
    plaatsen: ["Tilburg", "Breda", "Den Bosch", "Eindhoven", "Waalwijk", "Oosterhout", "Vught", "Rosmalen", "Oss", "Etten-Leur", "Roosendaal", "Bergen op Zoom", "Dordrecht", "Gorinchem", "Rotterdam", "Nijmegen"]
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. De dakinspectie is gratis en vrijblijvend en we rekenen geen voorrijkosten. U krijgt eerlijk advies over de staat van uw dak." },
    { v: "Hoe snel zijn jullie er bij spoed?", a: "Bij acute lekkage of stormschade komen we zo snel mogelijk. We zijn 24/7 bereikbaar op 013 207 6748." },
    { v: "Welke garantie krijg ik?", a: "Op dakrenovaties en op een complete vervanging van bitumen dakbedekking krijgt u 10 jaar garantie." },
    { v: "Wanneer is renoveren beter dan repareren?", a: "Zodra het probleem niet meer op één plek zit: lekt het dak steeds ergens anders of laat de bitumen over grote stukken los, dan blijft u met losse reparaties achter de feiten aanlopen. Tijdens de inspectie zeggen we eerlijk wat zinvol is." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Laat het nakijken voordat een klein probleem groot wordt. De inspectie is gratis."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er speelt. U krijgt eerlijk advies en een helder voorstel, 100% vrijblijvend. Bij spoed: bel 24/7.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage of stormschade", "Dakrenovatie", "Dakpannen of pannendak", "Bitumen plat dak", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek op het zolderplafond na een regenbui",
    belofte: "We reageren snel."
  }
};

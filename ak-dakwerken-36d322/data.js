// A&K Dakwerken (Soest). Bron: akdakwerken.nl (23-12) + Google (5,0 / 15). Zie content.md.
// Geen namen op hun site -> bedrijfsnaam + "jullie". De man met de gele helm op hun site is een stockfoto: niet gebruikt.
window.SITE = {
  naam: "A&K Dakwerken",
  kortNaam: "A&K Dakwerken",
  plaats: "Soest",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Soest en omgeving",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 44,
  kleuren: { brand: "#15303f", accent: "#35ade6", ink: "#12232d", bg: "#f3f6f7", paper: "#fbfcfd", sand: "#e3eaed", line: "#d3dde2", muted: "#5a6a73" },
  telefoon: "06 39 38 18 70", telefoonIntl: "31639381870", telBel: "+31639381870",
  telefoon2: "06 41 43 01 14",
  email: "info@akdakwerken.nl",
  kvk: "77064097",
  google: { score: "5,0", aantal: "15" },
  navCta: "Gratis offerte", ctaTekst: "Gratis offerte aanvragen",
  waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "A&K Dakwerken uit Soest: pannendaken, bitumen daken, lood en zink. Voor particulieren en bedrijven.",

  hero: { donker: true,
    regels: ["Een nieuw dak,", "netjes gelegd."],
    tekst: "A&K Dakwerken renoveert, isoleert en onderhoudt daken. Pannendaken, platte daken en al het lood- en zinkwerk dat erbij hoort.",
    foto: "img/hero.jpg", fotoPos: "52% 50%", fotoPosMobiel: "55% 40%",
    fotoAlt: "Dakrenovatie door A&K Dakwerken: nieuwe folie en panlatten, huis in de steigers",
    punten: ["Gratis offerte", "Voor particulier en bedrijf", "Pannen, bitumen, lood en zink"]
  },

  marquee: ["Dakrenovatie", "Pannendaken", "Bitumen daken", "Dakisolatie", "Lood en zink", "Dakonderhoud"],

  intro: {
    kicker: "Dakdekker in Soest",
    tekst: "Een dak moet jaren mee, bij zon, storm en regen. Daarom werken we met goed materiaal, maken we een offerte waar alles in staat en zorgen we voor een nette afwerking tot aan de nok."
  },

  voorNa: {
    titel: "Schuif en zie het verschil",
    tekst: "Twee van onze eigen klussen: een huis dat nieuwe pannen kreeg, en een plat dak met een nieuwe bitumen laag.",
    items: [
      { naam: "Pannendak", voor: "img/voor1.jpg", na: "img/na1.jpg" },
      { naam: "Plat dak", voor: "img/voor2.jpg", na: "img/na2.jpg" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Van één lekkende plek tot een compleet nieuw dak.",
    items: [
      { naam: "Dakrenovatie", foto: "img/folie.jpg", pos: "50% 50%",
        tekst: "We kijken eerst hoe uw dak erbij ligt. Daarna vernieuwen we wat nodig is: dakbedekking, houtwerk en isolatie.",
        punten: ["Inspectie vooraf", "Versleten hout vervangen", "Nieuwe dakbedekking"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 45%",
        tekst: "Keramische of betonnen dakpannen, nieuw gelegd of gerepareerd, met een strakke nok en kilgoot.",
        punten: ["Nieuw leggen", "Reparatie", "Onderhoud"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 25%",
        tekst: "Waterdicht en sterk, vooral voor platte daken. Een goed gelegd bitumen dak kan tot wel 30 jaar mee.",
        punten: ["Platte daken", "Nieuw of renovatie"] },
      { naam: "Lood en zink", foto: "img/lood.jpg", pos: "50% 45%",
        tekst: "De naden en aansluitingen maken het verschil. We vernieuwen lood en zink bij goten, schoorstenen en dakranden.",
        punten: ["Goten", "Schoorstenen", "Aansluitingen"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Minder warmteverlies, een lagere energierekening en een prettiger huis in elk seizoen." },
      { naam: "Dakonderhoud", tekst: "We vervangen kapotte dakpannen en lossen kleine problemen op voordat het gaat lekken." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk", titel: "Daken die we legden",
    tekst: "Alle foto's zijn van onze eigen klussen.",
    items: [
      { foto: "img/kap.jpg", label: "Kap met nieuwe folie", sub: "Klaar voor de pannen", pos: "50% 50%" },
      { foto: "img/oranje.jpg", label: "Nieuw pannendak", sub: "Oranje dakpannen", pos: "65% 50%" },
      { foto: "img/kiel.jpg", label: "Kilgoot", sub: "Strak tussen twee dakvlakken", pos: "50% 40%" },
      { foto: "img/plat.jpg", label: "Plat dak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/nok.jpg", label: "Nokvorsten", sub: "Netjes doorgelegd", pos: "40% 50%" }
    ]
  },

  werkwijze: {
    titel: "Van aanvraag tot nieuw dak",
    tekst: "U weet vooraf wat we doen en wat het kost.",
    foto: "img/huis.jpg", fotoAlt: "Huis waar A&K Dakwerken aan het dak werkte", fotoPos: "50% 40%",
    stappen: [
      { naam: "Aanvraag", tekst: "Bel, app of vul het formulier in. Een paar foto's van uw dak helpen al veel." },
      { naam: "Offerte", tekst: "We proberen binnen 48 uur te reageren. In de offerte staan materiaal, arbeid en andere kosten apart." },
      { naam: "Doornemen", tekst: "Gaat u akkoord, dan lopen we alle details nog één keer samen door." },
      { naam: "Uitvoering", tekst: "Onze dakdekkers leggen uw dak en werken alles netjes af." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Met vier man hebben ze in drie dagen de oude dakpannen en latten eraf gehaald en het vernieuwd met dampwerende folie, loodvervanger, nieuwe pannenlatten en dakpannen en hebben ze alles netjes afgewerkt.", naam: "Bas" },
      { tekst: "Prettige communicatie, vakkundige mensen. Goed bereikbaar en ze nemen de tijd voor uitleg en overleg. Wij zijn blij met ons nieuwe dak!", naam: "M. Braam" },
      { tekst: "Het team was bekwaam en efficiënt, en ze maakten gebruik van hoogwaardige materialen. Het dak ziet er geweldig uit en ik heb er alle vertrouwen in dat het lang meegaat.", naam: "Luuk V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een team dat van daken houdt",
    rol: "A&K Dakwerken, Soest",
    tekst: [
      "Bij A&K Dakwerken werkt een team van ervaren dakdekkers. We leggen pannendaken en platte daken, en doen ook het lood- en zinkwerk zelf.",
      "Duidelijk zijn vinden we belangrijk. Daarom is onze offerte zo precies mogelijk en nemen we de tijd om alles uit te leggen."
    ],
    foto: "img/na1.jpg", fotoPos: "50% 30%", fotoAlt: "Huis met een nieuw pannendak van A&K Dakwerken",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Van Soest tot Amsterdam",
    tekst: "We werken in Utrecht, het Gooi, Flevoland en rond Amsterdam. Onder andere in:",
    plaatsen: ["Soest", "Baarn", "Amersfoort", "Hilversum", "Bussum", "Huizen", "Utrecht", "Nijkerk", "Barneveld", "Almere", "Lelystad", "Amsterdam", "Diemen", "Hoofddorp", "Haarlem", "Zaandam", "Purmerend", "Apeldoorn"]
  },

  faq: [
    { v: "Wat staat er in de offerte?", a: "Al het materiaal, de arbeid en andere kosten die bij uw dak horen. Zo ziet u precies waar u voor betaalt." },
    { v: "Hoe snel krijg ik antwoord?", a: "We proberen binnen 48 uur te reageren. Bij een grote klus kan de offerte iets langer duren." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Goed gelegd en goed onderhouden kan het tot wel 30 jaar mee." },
    { v: "Hoe vaak moet ik mijn dak laten nakijken?", a: "Kijk ongeveer twee keer per jaar of er pannen kapot zijn, mos groeit of een goot verstopt zit. Twijfelt u, stuur dan een foto." }
  ],

  band: { foto: "img/folie.jpg", fotoPos: "50% 50%", titel: "Tijd voor een nieuw dak?", tekst: "Vraag een gratis offerte aan. Een foto via WhatsApp is een goed begin." },

  contact: {
    titel: "Gratis offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur direct een WhatsApp met een foto.",
    formTitel: "Offerte aanvragen",
    onderwerpen: ["Dakrenovatie", "Pannendaken", "Bitumen daken", "Lood en zink", "Dakisolatie", "Dakonderhoud"],
    voorbeeld: "Bijvoorbeeld: dakpannen vervangen van een hoekwoning",
    belofte: "We proberen binnen 48 uur te reageren."
  }
};

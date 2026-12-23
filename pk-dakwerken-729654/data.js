// PK Dakwerken (Noord-Brabant en Limburg). Bron: pkdakwerken.nl (23-12) + Google (4,9 / 15). Alleen eigen foto's (site + Google-profiel).
// Geen vestigingsplaats: hun site en Google noemen alleen het werkgebied. Geen voornaam: staat niet op hun eigen site.
window.SITE = {
  naam: "PK Dakwerken",
  plaats: "Noord-Brabant en Limburg",
  vak: "Dakdekker",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoHoogte: 58,
  kleuren: { brand: "#2a2320", accent: "#f47a2a", ink: "#1d1917", bg: "#f6f3f0", paper: "#fdfbf9", sand: "#ebe4dd", line: "#ddd4cb", muted: "#6a605a" },
  telefoon: "06 30 66 63 63",
  telefoonIntl: "31630666363",
  email: "info@pkdakwerken.nl",
  kvk: "64340724",
  google: { score: "4,9", aantal: "15" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakrenovatie, reparatie en onderhoud in Noord-Brabant en Limburg. Sinds 2015.",

  hero: { donker: true,
    regels: ["Van lekkage", "tot een compleet", "nieuw dak."],
    tekst: "PK Dakwerken vernieuwt en repareert pannendaken, platte daken, schoorstenen en dakgoten in Noord-Brabant en Limburg.",
    foto: "img/top.jpg", fotoMobiel: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "50% 30%",
    fotoAlt: "Dakrenovatie met nieuwe panlatten",
    punten: ["Sinds 2015", "Gratis dakinspectie", "Particulier en zakelijk"]
  },

  marquee: ["Pannendaken", "Platte daken", "Dakrenovatie", "Lekkage", "Schoorstenen", "Dakgoten", "Boeiboorden"],

  spoed: { titel: "Lekkage aan uw dak?", tekst: "Bel of stuur een foto via WhatsApp. Dan kijken we wat er nodig is." },

  intro: {
    kicker: "Over PK Dakwerken",
    tekst: "Is een reparatie genoeg, of is uw dak aan vernieuwing toe? We komen kijken, leggen uit wat we zien en maken duidelijke afspraken. Daarna gaan we aan het werk.",
    stats: [
      { getal: "2015", label: "Opgericht" },
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Vernieuwen als het moet, repareren als het kan.",
    knop: "Inspectie aanvragen",
    items: [
      { naam: "Pannendak", foto: "img/pannen.jpg", pos: "50% 60%", tekst: "Losse of gebroken pannen, een lekkage of een dak dat op is. We herstellen het of leggen een compleet nieuw pannendak.",
        punten: ["Reparatie van kleine gebreken", "Volledige vernieuwing", "Mogelijkheid tot betere isolatie"] },
      { naam: "Plat dak", foto: "img/plat.jpg", pos: "50% 65%", tekst: "Laat de dakbedekking los of komt er vocht binnen? We bekijken of herstellen genoeg is of dat vernieuwen beter is.",
        punten: ["Reparatie en onderhoud", "Nieuwe dakbedekking", "Woning en bedrijf"] },
      { naam: "Lekkage", foto: "img/lekkage.jpg", pos: "50% 50%", tekst: "Vochtplekken op het plafond of de muur? We zoeken de oorzaak op en maken uw dak weer waterdicht.",
        punten: ["Pannendak en plat dak", "Dakgoot en afvoer", "Garagedak"], knop: "Lekkage melden" },
      { naam: "Dakgoot", foto: "img/goot.jpg", pos: "50% 60%", tekst: "Een lekkende of losse goot geeft vocht in de muren. We repareren de goot of plaatsen een nieuwe.",
        punten: ["Lekkende goten", "Losse goten", "Verstopte afvoeren"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 30%", tekst: "Een schoorsteen staat altijd in weer en wind. We herstellen scheuren en lekkages voordat het erger wordt.",
        punten: ["Reparatie", "Renovatie"] },
      { naam: "Boeiboorden", foto: "img/boeideel.jpg", pos: "35% 40%", tekst: "Zijn uw boeiboorden aan vervanging toe? We renoveren of vernieuwen ze, strak langs de hele dakrand.",
        punten: ["Renoveren", "Vernieuwen"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Ons werk in beeld",
    tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/renovatie.jpg", label: "Dakrenovatie", sub: "Nieuwe panlatten en dakpannen", pos: "50% 55%" },
      { foto: "img/dakkapel.jpg", label: "Dakkapel", sub: "Strak afgewerkte dakrand", pos: "45% 80%" },
      { foto: "img/zwart.jpg", label: "Zwart pannendak", sub: "Nok en dakdoorvoer", pos: "50% 60%" },
      { foto: "img/hanggoot.jpg", label: "Dakgoot", sub: "Langs een nieuwe dakrand" },
      { foto: "img/nok.jpg", label: "Oranje dakpannen", sub: "Tot aan de schoorsteen", pos: "50% 60%" },
      { foto: "img/koepel.jpg", label: "Opening in een plat dak", sub: "Opstand in dakbedekking", pos: "50% 45%" },
      { foto: "img/isolatie.jpg", label: "Dak in opbouw", sub: "Folie en panlatten", pos: "40% 80%" },
      { foto: "img/vlak.jpg", label: "Pannendak", sub: "Rechte lijnen tot de nok", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "U weet vooraf waar u aan toe bent.",
    foto: "img/zinkgoot.jpg", fotoAlt: "Nieuwe zinken dakgoot onder dakpannen",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt." },
      { naam: "Gratis dakinspectie", tekst: "We komen langs en bekijken de staat van uw dak." },
      { naam: "Advies en afspraken", tekst: "U hoort of repareren genoeg is of dat vernieuwen beter is." },
      { naam: "Uitvoering", tekst: "We voeren het werk netjes uit, van klein herstel tot complete renovatie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ze konden meteen langskomen voor een opname. De zelfde dag nog kreeg ik een eerlijke en transparante offerte. Vijf dagen later hadden ze de klus naar alle tevredenheid geklaard. Aanrader!", naam: "Bart U." },
      { tekst: "Schoorsteen verwijderd en dak volledig vernieuwd, alles netjes gedaan. … ze zijn zaterdag vroeg gekomen om alles af te maken. Aanrader", naam: "Cedric S." },
      { tekst: "Heldere en snelle communicatie. Helder qua prijs en geen extra/onverwachte kosten achteraf. Denkt ook mee over opties en alternatieven …", naam: "Steven M." }
    ]
  },

  over: {
    kicker: "Over ons",
    titel: "Vakwerk en duidelijke afspraken",
    rol: "PK Dakwerken, sinds 2015",
    tekst: [
      "PK Dakwerken is opgericht in 2015. We helpen particulieren en bedrijven met dakwerk van A tot Z: van een lekkage of onderhoud tot een complete renovatie.",
      "Is er meer nodig dan alleen dakwerk? Dankzij ons netwerk van vakmensen vinden we een oplossing die past, zonder onnodig gedoe."
    ],
    foto: "img/rijwoning.jpg", fotoPos: "50% 40%", fotoAlt: "Rijwoning met een nieuw pannendak en een ladder tegen de gevel",
    knop: "Stuur een bericht"
  },

  werkgebied: { titel: "Noord-Brabant en Limburg", tekst: "We werken in heel Noord-Brabant en Limburg. Twijfelt u of we bij u in de buurt komen? Stuur gerust een appje." },

  faq: [
    { v: "Wanneer is mijn pannendak aan vervanging toe?", a: "Een pannendak gaat meestal 30 tot 50 jaar mee. Vochtplekken, losse of gebroken pannen en slechte isolatie zijn tekenen dat uw dak aandacht nodig heeft." },
    { v: "Hoe lang gaat een plat dak mee?", a: "Meestal 20 tot 30 jaar, afhankelijk van de dakbedekking en het onderhoud. Laat het nakijken als de dakbedekking loslaat of als u vochtplekken ziet." },
    { v: "Is repareren niet goedkoper dan vernieuwen?", a: "Bij kleine gebreken vaak wel, en uw dak gaat er langer door mee. Is het dak echt verouderd of beschadigd, dan is vernieuwen verstandiger." },
    { v: "Wat kost een dakinspectie?", a: "Niets. U kunt vrijblijvend een gratis dakinspectie aanvragen." }
  ],

  band: { foto: "img/dakkapel.jpg", fotoPos: "50% 85%", titel: "Weten hoe uw dak ervoor staat?", tekst: "Vraag een gratis dakinspectie aan. We komen kijken en geven duidelijk advies." },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er speelt, of stuur direct een foto via WhatsApp.",
    formTitel: "Inspectie of offerte aanvragen",
    onderwerpen: ["Pannendak", "Plat dak", "Lekkage", "Dakgoot", "Schoorsteen", "Boeiboorden"],
    voorbeeld: "Bijvoorbeeld: een paar pannen zijn verschoven en er zit een vochtplek op zolder"
  }
};

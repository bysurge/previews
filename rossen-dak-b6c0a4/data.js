// Rossen Lei-Dakdekkersbedrijf (Cuijk). Bron: leien-dak.nl (8-12) + Google (4,9 / 30). Zie content.md.
// Specialist in natuurleien; alleen eigen foto's (site + Google-profiel). Wim Rossen staat op de eigen site (blog, NEC-bericht).
window.SITE = {
  naam: "Rossen Lei-Dakdekkersbedrijf",
  kortNaam: "Rossen Lei & Dak",
  plaats: "Cuijk",
  vak: "Leidekker",
  titelExtra: "Leidekker en dakdekker uit Cuijk",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 30,
  kleuren: { brand: "#1f262d", accent: "#c4553f", ink: "#161b20" },
  telefoon: "06 46 39 60 06",
  telefoonIntl: "31646396006",
  telBel: "+31646396006",
  adres: ["Zilveresdoorn 47", "5432 KH Cuijk"],
  kvk: "17188676",
  google: { score: "4,9", aantal: "30" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  waTekst: "App Wim",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Rossen Lei-Dakdekkersbedrijf uit Cuijk: natuurleien daken, gevelbekleding, renovatie, asbestsanering, isolatie en lood-, zink- en koperwerk. Sinds 2005, in heel Nederland.",

  hero: {
    regels: ["Leien daken", "voor generaties."],
    tekst: "Rossen is gespecialiseerd in natuurleien. Van een leien dakkapel tot de spits van een kerktoren: ambachtelijk gelegd, met al het lood, zink en koper erbij.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 45%",
    fotoAlt: "Leien torenspits gedekt door Rossen Lei-Dakdekkersbedrijf",
    donker: true,
    punten: ["Specialist in natuurleien", "Sinds 2005", "In heel Nederland"]
  },

  marquee: ["Natuurleien", "Leien gevels", "Kerk- en torendaken", "Dakrenovatie", "Asbestsanering", "Dakisolatie", "Lood, zink en koper", "Dakramen", "Dakgoten", "Stormschade"],

  intro: {
    kicker: "Ambachtelijk leidekkersbedrijf",
    tekst: "Natuurleien gaan generaties mee, als ze goed gelegd zijn. Sinds 2005 dekt Rossen leien daken voor particulieren, bedrijven en beheerders: woonhuizen en dakkapellen, maar ook kerktorens en het Concertgebouw in Amsterdam.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "30", tel: 30, label: "Google-reviews" },
      { getal: "2005", label: "Opgericht" },
      { getal: "NL", label: "Werkgebied: heel Nederland" }
    ]
  },

  diensten: {
    titel: "Wat we doen",
    tekst: "Leien zijn ons vak, maar we doen al het werk aan uw dak: van nieuw dak tot onderhoud.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Natuurleien daken", foto: "img/leien.jpg", pos: "50% 50%",
        tekst: "Echte natuurleien, vezelcement- of kunstleien. Nieuw gelegd of vernieuwd, in de dekwijze die bij het pand past.",
        punten: ["Natuurleien", "Ruit- en steensverband", "Ook pannendaken"] },
      { naam: "Kerken en monumenten", foto: "img/toren.jpg", pos: "50% 40%",
        tekst: "Torens, spitsen en steile kappen vragen om een andere aanpak. Traditioneel vakmanschap met oog voor elk detail.",
        punten: ["Kerktorens", "Monumentale panden", "Lood- en koperwerk"] },
      { naam: "Renovatie en asbestsanering", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Een compleet nieuw dak, of asbesthoudende leien vervangen door duurzame natuurleien.",
        punten: ["Complete dakrenovatie", "Asbest leien vervangen", "Nieuwe onderconstructie"] },
      { naam: "Isolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Bij een nieuw dak of renovatie isoleren we het dak meteen mee, ook bij een bestaand leien dak.",
        punten: ["Dakisolatie", "Bij nieuwbouw en renovatie", "Bestaande leien daken"] },
      { naam: "Dakkapellen, gevels en schoorstenen", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Leien bekleding voor dakkapellen, schoorstenen en gevels. Strak en onderhoudsarm.",
        punten: ["Dakkapel bekleden", "Leien gevelbekleding", "Schoorsteenbekleding"] },
      { naam: "Onderhoud en herstel", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Herstel na stormschade, dakgoten en dakramen vervangen en uw leien dak reinigen.",
        punten: ["Stormschade", "Zinken dakgoten", "Dakramen en dakvensters"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Van woonhuis tot kerktoren",
    tekst: "Een greep uit ons werk. Alle foto's zijn van eigen projecten.",
    items: [
      { foto: "img/hero-m.jpg", label: "Leien torenspits", sub: "Leiwerk", pos: "50% 40%" },
      { foto: "img/dome.jpg", label: "Dubbele dome-woning met leien dak", sub: "Natuurleien", pos: "50% 50%" },
      { foto: "img/mansarde.jpg", label: "Leien mansardekap", sub: "Natuurleien", pos: "50% 50%" },
      { foto: "img/villa.jpg", label: "Villa met leien daken", sub: "Natuurleien", pos: "50% 50%" },
      { foto: "img/zonnepanelen.jpg", label: "Leien dak met zonnepanelen en dakramen", sub: "Dakbedekking", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken en tussendoor updates.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Bekijken en advies", tekst: "We bekijken het dak en denken mee over de beste oplossing." },
      { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte met heldere afspraken." },
      { naam: "Uitvoering", tekst: "We werken netjes en houden u tussendoor op de hoogte, tot de oplevering." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Zeer goede ervaring met Wim en zijn team bij het vervangen van ons dak. Wim maakt duidelijke en prettige afspraken en komt deze na. Hij en zijn team denken goed mee. Zeer prettig in de omgang. Aanrader!", naam: "Nicole D." },
      { tekst: "Volledig dak laten vervangen door Wim. Uitermate prettige ervaring. Communiceert duidelijk geeft veel updates tussendoor en overlegd. Beveel dit bedrijf en met name Wim Rossen zeer aan!", naam: "M. van Schaik" },
      { tekst: "Wim en collega’s zijn zeer prettig in de omgang en hebben vakwerk geleverd. Leien dak van 250m2 vervangen, inclusief isolatiedeken eronder. … Wij zijn zeer tevreden.", naam: "Niels de B." },
      { tekst: "Na het laten verwijderen van de asbestleien, van mijn jaren 30 woning heeft Wim en zijn team een nieuwe leiendak gemaakt met een dakraam erin. … De foto's spreken voor zich. Zeer tevreden over het resultaat.", naam: "Teun T." }
    ]
  },

  over: {
    kicker: "Over Rossen", navNaam: "Over ons",
    titel: "Leien zijn ons vak",
    rol: "Rossen Lei-Dakdekkersbedrijf, Cuijk",
    tekst: [
      "Rossen Lei-Dakdekkersbedrijf bestaat sinds 2005 en is uitgegroeid tot een vertrouwd adres voor leien daken en ander dakwerk. We zijn gespecialiseerd in natuurlei en werken in heel Nederland.",
      "We dekken met evenveel plezier uw leien dakkapel als de grote daken van een kerktoren, en gaan details en creatieve vormen niet uit de weg. Lood-, zink- en koperwerk nemen we gelijk mee, zodat u één aanspreekpunt heeft."
    ],
    foto: "img/team.jpg", fotoPos: "50% 50%", fotoAlt: "Leidekkers van Rossen aan het werk op een leien dak",
    knop: "Stuur Wim een bericht"
  },

  werkgebied: {
    titel: "In heel Nederland",
    tekst: "Vanuit Cuijk werken we door heel Nederland. Recente projecten waren onder meer in:",
    plaatsen: ["Cuijk", "Haps", "Amsterdam", "Spaarndam", "Hilversum", "Dinteloord"]
  },

  faq: [
    { v: "Werken jullie alleen met leien?", a: "Natuurleien zijn onze specialiteit, maar we leggen ook vezelcement- en kunstleien en pannen, en doen onderhoud, goten, dakramen en isolatie." },
    { v: "Kunnen jullie asbesthoudende leien vervangen?", a: "Ja. We vervangen asbest leien daken door duurzame natuurleien, inclusief een nieuwe onderlaag en isolatie als u dat wilt." },
    { v: "Werken jullie ook aan kerken en monumenten?", a: "Ja. We hebben onder meer kerktorens en het Concertgebouw in Amsterdam van nieuwe daken voorzien." },
    { v: "Is een offerte vrijblijvend?", a: "Ja. Onze aanbiedingen en offertes zijn vrijblijvend." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 40%",
    titel: "Een leien dak dat weer generaties meegaat?",
    tekst: "Vraag een vrijblijvende offerte aan. We bekijken uw dak en denken met u mee."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We reageren zo spoedig mogelijk, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Leien dak", "Renovatie", "Asbest leien", "Isolatie", "Onderhoud of schade", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: asbest leien vervangen door natuurleien, graag met isolatie",
    belofte: "We reageren zo spoedig mogelijk."
  }
};

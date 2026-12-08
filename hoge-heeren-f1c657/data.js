// Hoge Heeren B.V. (Woerden). Bron: hogeheeren.nl (8-12) + Google (4,9 / 54). Zie content.md.
// Alleen eigen foto's (eigen site, o.a. hero-foto van de broers, + Google-profiel). Webp's omgezet naar jpg (src/conv/).
window.SITE = {
  naam: "Hoge Heeren",
  kortNaam: "Hoge Heeren",
  plaats: "Woerden",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 52,
  kleuren: { brand: "#141a3c", accent: "#c08b4a" },
  telefoon: "06 10 58 61 34",
  telefoonIntl: "31610586134",
  telBel: "+31610586134",
  email: "info@hogeheeren.nl",
  adres: ["Jan de Bakkerstraat 52", "3441 EE Woerden"],
  kvk: "96057858",
  google: { score: "4,9", aantal: "54" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Advies of offerte",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf van de broers Yannick en Marnix ter Steege uit Woerden. Platte daken, pannendaken, dakrenovaties, lood- en zinkwerk en verduurzaming.",

  hero: {
    regels: ["Dakwerk", "zoals het", "hoort."],
    tekst: "Hoge Heeren is een dakdekkersbedrijf uit Woerden, opgericht door twee broers die zelf nog dagelijks op het dak staan. Vakmanschap, duidelijke communicatie en een strak resultaat.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Wit Cool Roof-dak van Hoge Heeren onder een wolkenlucht in Woerden",
    donker: true,
    punten: ["Familiebedrijf sinds 2018", "Erkend leerbedrijf", "Spoed bij lekkage"]
  },

  marquee: ["Platte daken", "EPDM", "Polyurethaan", "Pannendaken", "Dakrenovaties", "Lood en zink", "Cool Roof", "Dakisolatie", "Sedumdaken", "Onderhoud"],

  spoed: {
    titel: "Spoed bij lekkage? Bel direct.",
    tekst: "Bel of app ons direct. We proberen zo snel mogelijk te helpen, ook als het dak eerst provisorisch dicht moet.",
    knop: "Bel 06 10 58 61 34"
  },

  intro: {
    kicker: "Dakspecialisten in Woerden",
    tekst: "Geen mooie praatjes, maar gewoon goed werk. We bekijken wat uw dak nodig heeft, niet meer en niet minder, en zorgen voor een strakke uitvoering waar we zelf achter staan.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "54", label: "Google-reviews" },
      { getal: "2018", label: "Opgericht door twee broers" },
      { getal: "50+ jaar", label: "Levensduur van een goed EPDM-dak" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Voor particulieren, bedrijven en vastgoedbeheerders. Van herstel tot nieuwbouw, met één aanspreekpunt voor uw hele dak.",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Nieuwe platte daken, renovatie en lekkageherstel in EPDM en polyurethaan. We werken uitsluitend met gewapend Europees EPDM: strak, kreukvrij en thermisch verlijmd.",
        punten: ["Gewapend Europees EPDM", "Naadloos polyurethaan", "Partner VM Building Solutions"] },
      { naam: "Schuine daken", foto: "img/schuin.jpg", pos: "50% 50%",
        tekst: "Nieuwe pannendaken, pannen vervangen en herstel van constructie, panlatten en folie. Met ervaring in historische en monumentale panden.",
        punten: ["Nieuwe pannendaken", "Constructie en onderlagen", "Monumentale panden"] },
      { naam: "Dakrenovaties", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Is een dak technisch afgeschreven, dan vernieuwen we het compleet: constructie, isolatie, dak, lood en zink. We nemen het hele traject uit handen.",
        punten: ["Volledige renovatie", "Eén aanspreekpunt", "Duidelijke planning"] },
      { naam: "Lood- en zinkwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken dakgoten, dakranden en loodwerk bij schoorstenen en aansluitingen. Maatwerk dat technisch klopt én er strak uitziet.",
        punten: ["Zinken goten", "Loodwerk schoorstenen", "Maatwerk"] },
      { naam: "Cool Roof", foto: "img/coolroof.jpg", pos: "50% 45%",
        tekst: "Een polyurethaan basislaag met reflecterende witte UV-toplaag over uw bestaande dak. Tot wel 10°C koeler binnen en een langere levensduur, zonder ingrijpende renovatie.",
        punten: ["Tot 10°C koeler", "Langere levensduur", "Over bestaand bitumen"] },
      { naam: "Onderhoudsabonnement", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Voorkom lekkages en hoge herstelkosten. Dakgootreiniging, controle van dak en aansluitingen en een heldere rapportage, eenmalig of periodiek.",
        punten: ["Dakgootreiniging", "Inspectie en rapportage", "Op maat"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Portfolio",
    titel: "Werk in Woerden en omgeving",
    tekst: "Veel van onze opdrachten komen via via. Dat zien we als het grootste compliment.",
    items: [
      { foto: "img/p1.jpg", label: "Cool Roof tussen de pannendaken", sub: "Polyurethaan", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Wit dak aan het water", sub: "Cool Roof", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strak EPDM-dak met zinken rand", sub: "EPDM", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Nieuwe dakbedekking op weg naar het dak", sub: "Plat dak", pos: "50% 35%" },
      { foto: "img/p5.jpg", label: "Dakrand veilig afgezet", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Geen snelle oplossingen, maar degelijk werk.",
    stappen: [
      { naam: "Inspectie", tekst: "We beginnen met een goede inspectie van uw dak." },
      { naam: "Eerlijk advies", tekst: "We adviseren wat technisch en financieel het meest zinvol is." },
      { naam: "Duidelijke afspraken", tekst: "Heldere offerte en planning, en afspraken die we nakomen." },
      { naam: "Strakke uitvoering", tekst: "We werken veilig, netjes en ruimen alles op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Toen wij problemen hadden kwamen ze binnen enkele uren kijken en het probleem provisorisch verhelpen… Alles werd zeer netjes uitgelegd, afgehandeld en ook nog wat extra werkzaamheden verricht.", naam: "Rene v. T." },
      { tekst: "Ontzettend vriendelijk, netjes, ruimen hun rommel op en werken veilig. Een jong bedrijf met een veelbelovende toekomst.", naam: "Nathasja N." },
      { tekst: "Attent, professioneel en daadkrachtig! Daarnaast was het contact snel en toegankelijk, en dacht hij al over de telefoon mee naar de eerste oplossing voor een kleine lekkage.", naam: "Frits B." },
      { tekst: "Wat een uitzonderlijk goede service. Bij lekkage komen ze direct langs en de uiteindelijke reparatie is ook snel gedaan.", naam: "Tineke G." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Twee broers die zelf op het dak staan",
    tekst: [
      "Hoge Heeren is een familiebedrijf, in 2018 opgericht door de broers Yannick en Marnix ter Steege uit Woerden. Vanaf het begin hebben we één doel: gewoon goed werk leveren, zonder gedoe.",
      "We staan allebei nog dagelijks op het dak, dus we weten precies wat er speelt. We zijn opgegroeid in Woerden en werken vooral in de regio. Je komt elkaar altijd weer tegen, dus het moet gewoon goed zijn. Als erkend leerbedrijf geven we ons vak ook door."
    ],
    foto: "img/over.jpg", fotoPos: "50% 30%", fotoAlt: "Yannick en Marnix ter Steege van Hoge Heeren op een dak",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Waarom gewapend EPDM?", a: "Goedkoop ongewapend EPDM gaat plooien en is afhankelijk van kitnaden. Gewapend Europees EPDM blijft maatvast, ligt strak en is ontworpen voor een levensduur van 50 jaar of langer." },
    { v: "Wat is een Cool Roof?", a: "Een polyurethaan laag met een reflecterende witte UV-toplaag over uw bestaande dak. Het dak blijft koeler, binnen kan het tot 10°C koeler zijn en de dakbedekking gaat langer mee." },
    { v: "Doen jullie ook dakisolatie en sedumdaken?", a: "Ja. Met goede isolatie of een sedumdak bespaart u energie en wordt het binnen comfortabeler. We kijken eerst wat technisch en financieel het meest interessant is." },
    { v: "Komen jullie ook bij spoed?", a: "Ja. Bel direct bij lekkage, we proberen zo snel mogelijk te helpen." },
    { v: "Werken jullie aan monumentale panden?", a: "Ja, we hebben ervaring met historische en monumentale panden en houden rekening met originele details, regelgeving en uitstraling." }
  ],

  contact: {
    titel: "Advies of een offerte?",
    tekst: "Vertel kort wat er aan uw dak speelt, dan denken we graag met u mee.",
    onderwerpen: ["Lekkage", "Plat dak", "Pannendak", "Dakrenovatie", "Cool Roof", "Onderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de uitbouw lekt, ongeveer 20 m², bitumen van zo'n 25 jaar oud",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

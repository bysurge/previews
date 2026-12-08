// Dakdekkersbedrijf Cakir (Almere). Bron: dakdekkersbedrijf-cakir.nl (8-12) + Google (5,0 / 112, dakdekkers/google/cakir-dak.json). Zie content.md.
// Alleen eigen foto's (site + Google-profiel), geen stock.
window.SITE = {
  naam: "Dakdekkersbedrijf Cakir",
  plaats: "Almere",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Almere en Flevoland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#161d3f", accent: "#4a63c9" },
  telefoon: "06 85 57 82 20",
  telefoonIntl: "31685578220",
  telBel: "+31685578220",
  email: "cakirdakdekkers@gmail.com",
  adres: ["Breckelenkampstraat 7", "1333 SJ Almere"],
  kvk: "65314158",
  google: { score: "5,0", aantal: "112" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Almere voor dakreparatie, dakrenovatie, dakonderhoud en inspectie. Actief in heel Flevoland.",

  hero: {
    regels: ["Geen gedoe.", "Gewoon een", "goed dak."],
    tekst: "Dakreparatie, renovatie en onderhoud in Almere en heel Flevoland. Vakmanschap, eerlijke prijzen en werk dat op tijd af is, met 10 jaar productgarantie.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuwe bitumen dakbedekking op een groot plat dak met steigers, door Dakdekkersbedrijf Cakir",
    donker: true,
    punten: ["10 jaar productgarantie", "Ook op zondag bereikbaar", "Eerlijke prijzen"]
  },

  marquee: ["Dakreparatie", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Bitumen", "Dakisolatie", "Lekkage", "Platte daken", "Dakkapellen", "Lichtkoepels"],

  intro: {
    kicker: "Over Cakir",
    tekst: "Bij Cakir kennen we daken door en door. Een nieuw dak, een lekkage of goed onderhoud: we zitten al jaren in het vak, werken met allerlei materialen en lossen elke dakuitdaging op. Geen halve maatregelen, gewoon kwaliteit waar je op kunt vertrouwen.",
    stats: [
      { getal: "5,0", label: "Uit 112 Google-reviews" },
      { getal: "10 jaar", label: "Productgarantie op ons werk" },
      { getal: "7 dagen", label: "Per week bereikbaar" },
      { getal: "Almere", label: "Werkgebied heel Flevoland" }
    ]
  },

  diensten: {
    titel: "Wat we voor je dak doen",
    tekst: "Van een snelle reparatie tot een compleet nieuw dak, met hoogwaardige materialen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Een lekkend dak, kapotte dakpannen of schade na een storm? We sporen de oorzaak nauwkeurig op en herstellen het snel en duurzaam.",
        punten: ["Lekkages opsporen", "Stormschade", "Hoogwaardige materialen"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is je dak aan het einde van zijn levensduur? We vernieuwen het van A tot Z: dakbedekking, isolatie en waar nodig de dakconstructie. Met een plan op maat, passend bij je woning én budget.",
        punten: ["Nieuwe dakbedekking", "Isolatie", "10 jaar productgarantie"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Goed onderhoud verlengt de levensduur van je dak en voorkomt onverwachte kosten. We controleren op slijtage, schade, verstoppingen en beginnende lekkages.",
        punten: ["Jaarlijks of op afspraak", "Afvoeren vrij", "Voorbereid op elk seizoen"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Veel schade ontstaat geleidelijk en wordt pas laat opgemerkt. Met een inspectie sporen we problemen vroeg op, voordat ze voor dure verrassingen zorgen.",
        punten: ["Vroeg problemen zien", "Eerlijk advies", "Duidelijke uitleg"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Daken van Cakir",
    tekst: "Een greep uit ons werk in Almere en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe isolatie en dakbedekking", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Opnieuw geplakt plat dak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Aan het werk op het dak", sub: "Dakrenovatie" },
      { foto: "img/p4.jpg", label: "Isolatie op een groot dak", sub: "Dakisolatie" },
      { foto: "img/p5.jpg", label: "Dakopstand afgewerkt", sub: "Bitumen" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Snel, duidelijk en netjes.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuwe isolatieplaten op een plat dak",
    stappen: [
      { naam: "Contact", tekst: "Bel of app ons, stuur gerust een paar foto's van je dak mee." },
      { naam: "Bekijken", tekst: "We komen kijken, sporen de oorzaak op en vertellen eerlijk wat er nodig is." },
      { naam: "Plan en prijs", tekst: "Samen kiezen we de oplossing en de materialen, passend bij je woning en budget." },
      { naam: "Uitvoering", tekst: "We werken netjes en zorgen dat het werk op tijd af is. Met 10 jaar productgarantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De mannen van Dakdekkersbedrijf Cakir waren dezelfde dag nog langs gekomen om te controleren. … volgende dag konden ze er al mee aan de slag en dezelfde dag nog klaar. Top werk, we zijn nu een jaar verder en het ziet er nog perfect uit.", naam: "Amado" },
      { tekst: "In goed overleg met de opdrachtnemer alle materialen gekozen op basis van mijn wensen. Ze hebben super werk geleverd, werken zelfstandig en professioneel een echte aanrader.", naam: "Matthijs O." },
      { tekst: "Cakir kon heel snel nadien het dak vervangen. Of het ook op zondag kon? Ja hoor! … Ze werken erg netjes, ik had er weinig rommel van.", naam: "Ernst-Jan Z.", sterren: 4 },
      { tekst: "Echt vakmanschap! En ook erg vriendelijk, dat zie je niet vaak meer.", naam: "Nicky H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekker uit Almere",
    rol: "Dakdekkersbedrijf Cakir, Almere",
    tekst: [
      "Dakdekkersbedrijf Cakir is gespecialiseerd in dakbedekking, dakreparatie en dakonderhoud: dakbedekkingen vervangen, dakconstructies herstellen en daksystemen onderhouden.",
      "Ons team werkt hard, let op de details en zorgt dat elk dak stevig en duurzaam is. We communiceren makkelijk via WhatsApp en zijn zeven dagen per week bereikbaar, ook op zondag."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Bedrijfsbus van Dakdekkersbedrijf Cakir",
    knop: "App ons"
  },

  werkgebied: {
    titel: "Almere en heel Flevoland",
    tekst: "Vanuit Almere werken we in heel Flevoland. Twijfel je of we bij jou komen? Stuur gerust een berichtje.",
    plaatsen: ["Almere", "Lelystad", "Zeewolde", "Dronten", "Emmeloord", "Urk"]
  },

  faq: [
    { v: "Hoeveel garantie krijg ik?", a: "We geven 10 jaar productgarantie op al onze werkzaamheden." },
    { v: "Kan ik ook in het weekend terecht?", a: "Ja. We zijn maandag tot en met zaterdag bereikbaar van 07:00 tot 22:00, en op zondag van 10:00 tot 22:00." },
    { v: "Mijn dak lekt, wat nu?", a: "App of bel ons, het liefst met een paar foto's. We komen zo snel mogelijk kijken en sporen de oorzaak op." },
    { v: "Repareren of vervangen?", a: "Dat hangt van de staat van je dak af. We kijken eerst en vertellen eerlijk of een reparatie volstaat of dat vervangen verstandiger is." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat jouw dak ervoor?",
    tekst: "Stuur een foto via WhatsApp of vraag een offerte aan. We denken graag met je mee."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan je dak moet gebeuren. Appen of bellen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Lekkage of reparatie", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dakkapel lekt, bitumen is oud, ongeveer 15 m²",
    belofte: "We reageren snel, ook in het weekend."
  }
};

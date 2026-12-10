// De Echte Dakdekker, Schijndel. Bron: deechtedakdekker.nl (10-12) + Google (4,8 uit 60). Zie content.md.
// Alleen eigen foto's (fotoshoot op hun site + projectfoto's + Google-profiel). Geen stock/AI-beelden.
window.SITE = {
  naam: "De Echte Dakdekker",
  kortNaam: "De Echte Dakdekker",
  plaats: "Schijndel",
  vak: "Dakdekker",
  titelExtra: "Dakdekker uit Schijndel, actief in heel Nederland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 38,
  kleuren: { brand: "#121a3a", accent: "#2b7fd4" },
  telefoon: "06 40 09 35 26",
  telefoonIntl: "31640093526",
  telBel: "+31640093526",
  email: "info@deechtedakdekker.nl",
  adres: ["Tulpstraat 9", "5482 RC Schijndel"],
  google: { score: "4,8", aantal: "60" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur foto's via WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekker uit Schijndel voor nieuwbouw, renovatie, onderhoud, isolatie en groene daken. Ruim 35 jaar ervaring, minimaal 10 jaar garantie, in heel Nederland.",

  hero: {
    regels: ["Uw dak,", "onze zorg."],
    tekst: "Plat, schuin of hellend. Zink, EPDM, bitumen of beton. Adi en zijn vaste team pakken elk dak aan, met ruim 35 jaar ervaring en eerlijk advies vooraf.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekkers van De Echte Dakdekker aan het werk op een plat dak",
    donker: true,
    punten: ["35+ jaar ervaring", "Minimaal 10 jaar garantie", "Gratis dakinspectie"]
  },

  marquee: ["Nieuwbouw", "Dakrenovatie", "Onderhoud", "Daklekkage", "Dakisolatie", "Groen dak", "Schoorsteen", "Nokvorst", "Bitumen", "EPDM", "Zink"],

  spoed: {
    titel: "Acuut probleem met uw dak?",
    tekst: "Maak gebruik van onze 24/7 spoedservice. Lekkages sporen we meestal binnen 30 minuten op, ook bij grote of complexe daken.",
    knop: "Bel 06 40 09 35 26"
  },

  intro: {
    kicker: "De Echte Dakdekker",
    tekst: "Wij staan voor een dak dat doet wat het moet doen: bescherming bieden, jaar na jaar. Met eerlijk advies, de beste materialen en nette uitvoering weet u waar u aan toe bent. Nu én in de toekomst.",
    stats: [
      { getal: "35+", label: "Jaar ervaring" },
      { getal: "10 jaar", label: "Minimale garantie" },
      { getal: "24/7", label: "Spoedservice" },
      { getal: "1 dag", label: "Offerte na inspectie" }
    ]
  },

  diensten: {
    titel: "Alle soorten daken, alle materialen",
    tekst: "We beginnen altijd met een gratis dakinspectie. Binnen 1 dag daarna heeft u een heldere, vrijblijvende offerte.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak op leeftijd? Wij renoveren platte en hellende daken, en vernieuwen ook schoorstenen, nokvorsten en goten.",
        punten: ["Plat en hellend dak", "Schoorsteen en nokvorst", "Waar nodig met nieuwe isolatie"] },
      { naam: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 50%",
        tekst: "Complete dakopbouw voor nieuwe woningen, van constructie tot afwerking. We slaan geen detail over.",
        punten: ["Pannen, leien, bitumen of EPDM", "Dakranden, doorvoeren en aansluitingen", "Afgestemd op ontwerp en gebruik"] },
      { naam: "Onderhoud en reparatie", foto: "img/onderhoud.jpg", pos: "50% 40%",
        tekst: "Kleine reparaties, reiniging en lekkage-inspectie. Wie op tijd onderhoudt, voorkomt hoge kosten later.",
        punten: ["Bitumen- en EPDM-daken", "Pannen, lood en aansluitingen", "Ook spoedreparaties"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 60%",
        tekst: "We zoeken niet alleen het lek, maar ook de oorzaak. Met goed gereedschap en foto's laten we precies zien wat er speelt.",
        punten: ["Lek vaak binnen 30 minuten gevonden", "24/7 spoedservice", "Duurzaam opgelost"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Aan de binnen- of buitenzijde, bij platte en hellende daken. Meer comfort en een lagere energierekening.",
        punten: ["Alleen hoogwaardige materialen", "Eerlijk advies per dak", "Vaak te combineren met renovatie"] },
      { naam: "Groen dak", foto: "img/groendak.jpg", pos: "50% 55%",
        tekst: "Sedum, kruiden of gras: we bouwen het complete systeem op, van waterdichte basis tot beplanting.",
        punten: ["Extensief en intensief", "Eerst check op draagkracht", "Isoleert en buffert water"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Vakwerk op het dak",
    tekst: "Een kijkje bij Adi en het team aan het werk.",
    items: [
      { foto: "img/g1.jpg", label: "Dakbedekking strak afgewerkt", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Bitumen branden langs de gevel", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Nieuwe onderlaag vastgezet", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Nieuw dakbeschot en dakranden", sub: "Nieuwbouw", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Samen aan de slag", sub: "Het team", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Minimaal 10 jaar garantie, en we komen terug",
    tekst: "Na de oplevering lopen we alles samen met u door. Na 6 weken en na 1 jaar controleren we ons werk opnieuw, gratis. Zo weet u zeker dat alles nog is zoals het hoort.",
    lijst: {
      titel: "Wat u van ons mag verwachten",
      punten: ["Geen voorrijkosten", "Gratis inspectie en projectadvies", "Inzicht met foto's en video's", "Zeer ervaren in grote dakoppervlakken", "Ook afspraken 's avonds of in het weekend", "VCA-gecertificeerd"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ons plat dak lekte na een regenbui. … Hij kwam meteen kijken en besprak met ons de mogelijkheden. Zeer vakkundige adviezen gekregen. … Er wordt zeer netjes gewerkt en alles keurig opgeruimd! Zelden zo'n service gezien!", naam: "Sylvia" },
      { tekst: "Super tevreden met het werk van Adi! Een eerlijke en echte vakman. Hij heeft een prachtig groen dak aangelegd … En hij staat voor zijn werk, want na paar weken komt hij terug voor een inspectie.", naam: "Haitske D." },
      { tekst: "Contact opgenomen voor Kinderopvang de Plu wegens lekkage, Adi gaf aan ik ben er binnen een uur en dat was inderdaad zo … Alles wordt uitgelegd en met foto's en filmpjes aangetoond.", naam: "Monique E." },
      { tekst: "Wat hebben wij een prachtig dak gekregen, volledig geïsoleerd. Vakwerk hebben jullie geleverd en ons voorzien van goed advies tijdens de renovatie van het dak.", naam: "Hans F." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "De Echte Dakdekker. Dat is Adi.",
    tekst: [
      "Met ruim 35 jaar internationale ervaring, van Nederland tot Koeweit en Libanon, van het Verenigd Koninkrijk tot de Verenigde Arabische Emiraten, weet Adi precies welke oplossing bij welk dak past.",
      "Hij werkt met een vast team van ervaren vakmensen en schakelt bij grotere projecten specialisten uit zijn netwerk in. Zo is elk dak in vertrouwde handen, van de eerste inspectie tot lang na de oplevering. Twijfelt u over eerder dakwerk? Ook voor een eerlijke second opinion kunt u bij Adi terecht."
    ],
    foto: "img/over.jpg", fotoPos: "48% 35%", fotoAlt: "Dakdekker van De Echte Dakdekker brandt bitumen op een plat dak",
    knop: "Bel Adi gerust"
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Duidelijk vanaf het eerste contact tot lang na de oplevering.",
    stappen: [
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak en denken met u mee. Vrijblijvend en zonder kosten." },
      { naam: "Duidelijke offerte", tekst: "Binnen 1 dag een heldere offerte, eerlijk uitgelegd. U weet waar u aan toe bent." },
      { naam: "Netjes aan de slag", tekst: "Duidelijke afspraken, we houden u op de hoogte en laten elke dag alles schoon achter." },
      { naam: "Oplevering en nazorg", tekst: "Samen lopen we alles door. Na 6 weken en na 1 jaar controleren we ons werk." }
    ]
  },

  werkgebied: {
    titel: "In heel Nederland",
    tekst: "De Echte Dakdekker zit in Schijndel en werkt door heel Nederland. Vragen over uw dak, een lekkage of een gratis dakinspectie? Neem gerust contact op."
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. De inspectie en het advies zijn gratis en vrijblijvend, en we rekenen geen voorrijkosten. We maken pas een offerte na een inspectie ter plaatse, zodat de prijs klopt." },
    { v: "Hoe snel heb ik een offerte?", a: "Binnen 1 dag na de gratis dakinspectie ontvangt u een vrijblijvende offerte." },
    { v: "Kunnen jullie ook met spoed komen?", a: "Ja. Bij een acuut probleem kunt u gebruikmaken van onze 24/7 spoedservice." },
    { v: "Hoeveel garantie krijg ik?", a: "Minimaal 10 jaar. Daarnaast controleren we ons werk gratis na 6 weken en na 1 jaar." },
    { v: "Wanneer is een dakinspectie verstandig?", a: "Bij een plat dak vanaf ongeveer 10 jaar, bij een hellend dak vanaf ongeveer 15 jaar. Slijtage is vaak niet direct zichtbaar, dus op tijd kijken voorkomt lekkages en hoge kosten." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Plan een gratis en vrijblijvende dakinspectie. U ziet met foto's en video's precies wat wij zien."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er speelt. Foto's sturen via WhatsApp mag ook, dan kan Adi sneller inschatten wat er nodig is.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage", "Renovatie", "Nieuwbouw", "Onderhoud", "Isolatie of groen dak", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de dakrand",
    belofte: "Altijd vrijblijvend. Ook 's avonds of in het weekend te plannen."
  }
};

// DKU Dakwerken (Nieuw-Buinen, bij Stadskanaal). Bron: dku-dakwerken.nl (23-12) + Google (5,0 / 25). Alleen eigen foto's.
// 06-13152576 staat op Google en op hun bus; de contactpagina noemt een ander nummer (06-12884643).
window.SITE = {
  naam: "DKU Dakwerken",
  kortNaam: "DKU",
  plaats: "Nieuw-Buinen",
  vak: "Dakdekker",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 46,
  kleuren: { brand: "#14251c", accent: "#5cc983", ink: "#131b17", bg: "#f4f6f3", paper: "#fcfdfb", sand: "#e4e9e3", line: "#d3dad2", muted: "#5a665f" },
  telefoon: "06 13 15 25 76",
  telefoonIntl: "31613152576",
  email: "info@dku-dakwerken.nl",
  adres: ["Meidoornlaan 6", "9521 EK Nieuw-Buinen"],
  google: { score: "5,0", aantal: "25" },
  navCta: "Offerte",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "App Dennis",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakbedekking voor particulieren, bedrijven en instellingen. Sinds 2011 vanuit Nieuw-Buinen.",

  hero: { donker: true,
    regels: ["Een dak waar", "u op bouwt."],
    tekst: "Dennis Kuipers en zijn team vernieuwen, isoleren en onderhouden platte daken. Voor particulieren, bedrijven en instellingen.",
    foto: "img/bus.jpg", fotoPos: "50% 50%",
    fotoAlt: "De zwarte bus van DKU Dakwerken",
    punten: ["10 jaar garantie", "Sinds 2011", "Gratis dakinspectie"]
  },

  marquee: ["Bitumen", "Resitrix", "Dakisolatie", "Lichtkoepels", "Renovatie", "Nieuwbouw", "Onderhoud", "Gratis dakinspectie"],

  spoed: {
    titel: "Lekkage?",
    tekst: "Bel Dennis of stuur een foto van de plek, dan kijkt hij met u mee."
  },

  intro: {
    kicker: "Dakwerk sinds 2011",
    tekst: "Afspraak is afspraak. U krijgt vrijblijvend advies, een duidelijke offerte en een dak dat jarenlang waterdicht blijft.",
    stats: [
      { getal: "2011", label: "Sinds dit jaar actief" },
      { getal: "10 jaar", label: "Garantie op waterdichtheid" },
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Bitumen en kunststof dakbedekking zijn ons specialisme. Van een kleine reparatie tot een compleet nieuw dak.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/dak1.jpg", pos: "50% 45%",
        tekst: "Een nieuw dak, of oude lagen vervangen en renoveren. Met toplagen die een KOMO-certificaat hebben.",
        punten: ["Nieuw leggen", "Oude deklagen vervangen", "Lekkages wegwerken"] },
      { naam: "Resitrix", foto: "img/kapschuur.jpg", pos: "50% 60%",
        tekst: "Liever kunststof dan bitumen op uw dak? We leggen Resitrix en doen ook het onderhoud.",
        punten: ["Kunststof dakbedekking", "Aanleggen en onderhouden"] },
      { naam: "Dakisolatie", foto: "img/dak2.jpg", pos: "50% 40%",
        tekst: "Wordt uw dak toch vernieuwd? Dan is dit het moment om meteen isolatie mee te nemen.",
        punten: ["Isolatie onder nieuwe dakbedekking", "Voor woning en bedrijf"] },
      { naam: "Lichtkoepels", foto: "img/koepels.jpg", pos: "45% 50%",
        tekst: "Meer daglicht in uw aanbouw, garage of bedrijfspand. We plaatsen de koepel en werken het dak eromheen af.",
        punten: ["Lichtkoepels plaatsen", "Aansluiting waterdicht afgewerkt"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Daken van DKU",
    tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/kapschuur.jpg", label: "Kapschuur", sub: "Nieuwe dakbedekking", pos: "50% 60%" },
      { foto: "img/koepels.jpg", label: "Plat dak met lichtkoepels", pos: "45% 50%" },
      { foto: "img/dak1.jpg", label: "Plat dak", sub: "Bitumen banen", pos: "50% 40%" },
      { foto: "img/dak2.jpg", label: "Groot plat dak", sub: "Strakke dakrand", pos: "50% 30%" }
    ]
  },

  garantie: {
    titel: "10 jaar garantie op waterdichtheid",
    tekst: "Op een nieuw dak geven we standaard 10 jaar garantie op de waterdichtheid. Goed onderhouden gaat uw dak nog vele jaren langer mee.",
    lijst: {
      titel: "Daar kunt u op rekenen",
      punten: ["Toplagen met KOMO-certificaat", "Productgarantie op de dakbanen, met certificaat", "All-in garantie van 10 jaar mogelijk op verzoek"]
    }
  },

  werkwijze: {
    titel: "Zo werkt Dennis",
    tekst: "Korte lijnen en heldere afspraken.",
    foto: "img/brander.jpg", fotoAlt: "Brander op een plat dak tijdens het werk", fotoPos: "50% 50%",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We komen vrijblijvend naar uw dak kijken." },
      { naam: "Duidelijke offerte", tekst: "Gedetailleerd, met heldere voorwaarden en garanties." },
      { naam: "Aan het werk", tekst: "Vakmensen met ieder hun eigen specialisatie." },
      { naam: "Klaar, met garantie", tekst: "U krijgt een waterdicht dak met 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Lekkage, en dan? … Belde, werd direct teruggebeld en ze stonden binnen een uur voor mijn deur. … Nu, 24 uur later, is alles opgelost. Een topteam, vakkundig, en dus alle begrip voor mijn acute probleem.", naam: "Frank W." },
      { tekst: "Dku dakwerken daar kun je op vertrouwen! Geven goede informatie en advies. Hebben een strakke planning. Komen gemaakte afspraken correct na. Leveren vakwerk af.", naam: "Cees F." },
      { tekst: "Ons nieuwe bitumen dak ligt er goed bij. Heel tevreden over het nette werk van DKU", naam: "Marin E." }
    ]
  },

  over: {
    kicker: "Over DKU", navNaam: "Over ons",
    titel: "Dennis Kuipers",
    rol: "Eigenaar van DKU Dakwerken",
    tekst: [
      "Dennis begon DKU Dakwerken in maart 2011. Inmiddels staat er een team van vakmensen, ieder met een eigen specialisatie.",
      "Kwaliteit staat voorop: vrijblijvend advies, een duidelijke offerte en werk waar u jaren plezier van hebt."
    ],
    foto: "img/bus.jpg", fotoPos: "62% 50%", fotoAlt: "De bus van DKU Dakwerken",
    knop: "Stuur Dennis een bericht"
  },

  werkgebied: {
    titel: "Vanuit Nieuw-Buinen, door heel Nederland",
    tekst: "We werken onder andere in deze plaatsen.",
    plaatsen: ["Groningen", "Assen", "Eindhoven", "Maastricht"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja, een dakinspectie is gratis en vrijblijvend." },
    { v: "Hoeveel garantie krijg ik?", a: "Op een nieuw dak standaard 10 jaar garantie op de waterdichtheid. Op verzoek is ook een all-in garantie mogelijk." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, voor particulieren, bedrijven en instellingen." }
  ],

  band: { foto: "img/kapschuur.jpg", fotoPos: "50% 45%", titel: "Weten hoe uw dak erbij ligt?", tekst: "Vraag een gratis dakinspectie aan. Bellen of appen mag ook." },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur Dennis een WhatsApp met een foto.",
    formTitel: "Aanvraag",
    onderwerpen: ["Gratis dakinspectie", "Bitumen dakbedekking", "Resitrix", "Dakisolatie", "Lichtkoepels", "Lekkage"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw vernieuwen en isoleren",
    belofte: "Dennis neemt zo snel mogelijk contact met u op."
  }
};

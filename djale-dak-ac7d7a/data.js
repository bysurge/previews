// Djale Dak & Onderhoud (Geldrop). Bron: djaledak.nl (8-12) + Google (5,0 / 33). Zie content.md.
// Alleen eigen foto's (Djale-shirt, drone, bus, Google-profiel); de vele stockfoto's van hun site NIET gebruikt.
// Voornaam Djale staat op hun eigen site (over ons / contact).
window.SITE = {
  naam: "Djale Dak & Onderhoud",
  kortNaam: "Djale Dak",
  plaats: "Geldrop",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Geldrop, Eindhoven en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-foto.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 36,
  kleuren: { brand: "#141d3a", accent: "#e03a32", ink: "#11182e" },
  telefoon: "06 40 21 84 40",
  telefoonIntl: "31640218440",
  telBel: "+31640218440",
  email: "info@djaledak.nl",
  adres: ["Baffinstraat 11", "5665 VV Geldrop"],
  google: { score: "5,0", aantal: "33" },
  navCta: "Gratis offerte",
  ctaTekst: "Gratis offerte",
  waTekst: "App Djale",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Geen woorden maar daken. Familiebedrijf uit Geldrop voor platte daken, pannendaken, lekkages, dakgoten en schoorstenen, met 10 jaar garantie.",

  hero: {
    regels: ["Geen woorden,", "maar daken."],
    tekst: "Djale Dak & Onderhoud is een familiebedrijf uit Geldrop. Van een lekkage tot een compleet nieuw plat dak: we werken met duurzame materialen en geven standaard 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuw plat dak op een appartementencomplex, van bovenaf gezien",
    donker: true,
    punten: ["10 jaar garantie", "Offerte binnen 24 uur", "Gratis dakinspectie"]
  },

  marquee: ["Platte daken", "Bitumen en EPDM", "Daklekkage", "Dakreparaties", "Pannendaken", "Dakgoten", "Schoorsteenrenovatie", "Wandbekleding", "Geldrop en Eindhoven"],

  spoed: {
    titel: "Lekkage of stormschade? We komen snel.",
    tekst: "Bij spoed zijn we vaak al binnen 24 uur ter plaatse. Stuur een foto via WhatsApp of bel direct.",
    knop: "Bel 06 40 21 84 40"
  },

  intro: {
    kicker: "Dakdekker in Geldrop",
    tekst: "Dakwerk zit al meer dan zestig jaar in onze familie. Daarom staan we persoonlijk garant voor elk dak waar onze naam op staat: duidelijk afgesproken, netjes uitgevoerd en gemaakt om jaren mee te gaan.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "33", tel: 33, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op ons werk" },
      { getal: "24 uur", label: "Heldere offerte" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor particulieren en bedrijven in Geldrop en omgeving. We komen kosteloos kijken en adviseren de beste aanpak.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Bitumen of EPDM: we sporen scheuren, blazen en losse naden op, of leggen een compleet nieuw dak. Isolatie kan direct mee.",
        punten: ["Bitumen en EPDM", "Renovatie met isolatie", "Strakke, waterdichte afwerking"] },
      { naam: "Daklekkage en reparatie", foto: "img/reparatie.jpg", pos: "50% 35%",
        tekst: "Vochtplek, losse pannen of stormschade? We zoeken de oorzaak en lossen het op. Kleine reparaties doen we vaak meteen.",
        punten: ["Lekkage opsporen", "Stormschade", "Hulp bij schaderapport"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Veilig en duurzaam, met oog voor detail: nieuw voegwerk, loodwerk en aansluitingen op het dak.",
        punten: ["Voegwerk", "Loodwerk", "Waterdichte aansluiting"] }
    ],
    meer: [
      { naam: "Pannendaken", tekst: "Nieuw pannendak, oude pannen vervangen of herstel na een storm. Snel en netjes, met minimale overlast." },
      { naam: "Dakgoten", tekst: "Reinigen, repareren of vervangen, zodat regenwater weer goed wordt afgevoerd." },
      { naam: "Wandbekleding", tekst: "Duurzame en strakke afwerking van gevels en dakkapellen." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Platte daken in Geldrop, Eindhoven en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakbedekking op een appartementencomplex", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Groot plat dak in uitvoering", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Nieuwe dakrand en bedekking", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Dakgoot en pannen netjes afgewerkt", sub: "Dakgoten", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Onderweg naar de volgende klus", sub: "Djale Dak", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Transparant en efficiënt, van aanvraag tot oplevering.",
    stappen: [
      { naam: "Offerte en inspectie", tekst: "We komen kosteloos bij u langs, inspecteren uw dak en adviseren de beste aanpak." },
      { naam: "Heldere offerte", tekst: "Binnen 24 uur een duidelijke offerte. Geen verrassingen achteraf." },
      { naam: "Vakwerk", tekst: "Ons team voert het werk uit met duurzame materialen en de nieuwste technieken." },
      { naam: "Controle en oplevering", tekst: "We controleren alles en leveren netjes op. Met standaard 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wij hadden van de week ineens flinke lekkage. In de ochtend een bericht gestuurd en ik werd dezelfde ochtend meteen teruggebeld. Djale stond dezelfde middag al op ons dak om het probleem te verhelpen.", naam: "Cokkie B." },
      { tekst: "Wij hebben ons volledige dak laten vernieuwen … Van de eerste offerte tot de laatste dakpan verliep alles zoals afgesproken. De communicatie was duidelijk, de planning werd netjes gevolgd en de mannen werkten met veel zorg en precisie.", naam: "Yara S." },
      { tekst: "Het werk is vakkundig en netjes uitgevoerd. Er is duidelijk aandacht besteed aan de afwerking en het resultaat ziet er gewoon uitstekend uit.", naam: "Alphons G." },
      { tekst: "Ze kwamen snel langs voor een inspectie en gaven duidelijk advies over wat er moest gebeuren. Alles werd netjes uitgevoerd en het dak ziet er weer top uit. Ze werken proper en betrouwbaar, echt vaklui.", naam: "Joris V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakwerk zit in de familie",
    rol: "Djale, eigenaar Djale Dak & Onderhoud",
    tekst: [
      "Ik ben Djale en sta inmiddels ruim acht jaar op het dak. Het vak heb ik niet van vreemden: dakwerk zit al meer dan zestig jaar in onze familie. Van jongs af aan keek ik mee met mijn vader en grootvader.",
      "Na jaren bij andere bedrijven ben ik voor mezelf begonnen. Zo ontstond Djale Dak & Onderhoud: een familiebedrijf met een team van ervaren, betrouwbare jongens die allemaal hetzelfde willen. Elke dag perfect werk afleveren."
    ],
    foto: "img/team.jpg", fotoPos: "50% 35%", fotoAlt: "Dakdekker van Djale Dak aan het werk op een plat dak",
    knop: "Stuur Djale een bericht"
  },

  werkgebied: {
    titel: "Geldrop en omgeving",
    tekst: "Een lokaal dakdekkersbedrijf, actief in:",
    plaatsen: ["Geldrop", "Eindhoven", "Mierlo", "Someren", "Heeze", "Lierop"]
  },

  faq: [
    { v: "Is de offerte gratis?", a: "Ja. We komen kosteloos bij u langs en u krijgt binnen 24 uur een heldere offerte." },
    { v: "Ik heb een lekkage. Hoe snel kunnen jullie komen?", a: "Bij spoed proberen we zo snel mogelijk ter plaatse te zijn, vaak al binnen 24 uur. Waar mogelijk doen we direct een noodreparatie." },
    { v: "Wordt een daklekkage vergoed door mijn verzekering?", a: "Dat hangt af van de oorzaak en uw polis. Bij stormschade vaak wel. We helpen u graag met een schaderapport." },
    { v: "Krijg ik garantie?", a: "Ja, we geven standaard 10 jaar garantie op ons werk." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 40%",
    titel: "Klaar voor een dak dat weer jaren meegaat?",
    tekst: "Vraag een gratis offerte aan. We komen langs en adviseren eerlijk wat er nodig is."
  },

  contact: {
    titel: "Gratis offerte aanvragen",
    tekst: "Omschrijf kort uw klus. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Daklekkage", "Plat dak", "Pannendak", "Schoorsteen", "Dakgoot", "Wandbekleding", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: bitumen op de garage laat los, graag een offerte voor nieuw dakleer",
    belofte: "Binnen 24 uur een heldere offerte."
  }
};

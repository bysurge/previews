// René Pisters Dakwerken B.V., Roermond. Bron: renepistersdakwerken.nl (10-12) + Google (4,9 / 45). Zie content.md.
// Soort "vindbaar": hun site is al redelijk. Deze versie: rustiger en groter in beeld, hun eigen projectfoto's groot,
// vragen en antwoorden + LocalBusiness-gegevens (JSON-LD) voor Google en AI-zoekmachines.
// Niet genoemd: garantietermijn (staat niet op hun site), Facebook-score (alleen Google gebruikt).
window.SITE = {
  naam: "René Pisters Dakwerken",
  kortNaam: "René Pisters Dakwerken",
  plaats: "Roermond",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Roermond en heel Limburg",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoWit: "img/logo-wit.png",
  logoHoogte: 48,
  logoMetNaam: false,
  kleuren: { brand: "#0f2a5c", accent: "#f2a516" },
  telefoon: "06 23 65 00 58",
  telefoonIntl: "31623650058",
  email: "info@renepistersdakwerken.nl",
  adres: ["Veldweg 6", "6075 NL Roermond"],
  kvk: "75236737",
  google: { score: "4,9", aantal: "45" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een foto",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Platte daken, pannendaken, dakkapellen, zinkwerk en dakreparatie. Vanuit Roermond in heel Limburg.",

  hero: {
    regels: ["Vakwerk", "op elk dak", "in Limburg."],
    tekst: "René Pisters Dakwerken repareert, renoveert en plaatst platte daken en pannendaken. Van één kapotte pan tot een compleet nieuw dak met isolatie, dakkapel of zinkwerk.",
    foto: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "50% 50%", fotoMobiel: "img/zink.jpg",
    fotoAlt: "Nieuw pannendak in aanbouw, met de pannen klaar op de panlatten",
    donker: true,
    punten: ["25+ jaar dakdekker", "Gratis inspectie", "Heldere offerte vooraf"]
  },

  marquee: ["Plat dak", "Dakpannen", "Dakrenovatie", "Dakkapellen", "Lichtkoepels", "Zinkwerk", "Schoorsteen", "Dakgoten", "Gevelbekleding", "Overkapping en carport", "Daklekkage", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade? Bel direct.",
    tekst: "Bij spoed proberen we snel ter plaatse te zijn in Roermond en omgeving. Stuur gerust een foto via WhatsApp, dan weten we meteen wat er aan de hand is.",
    knop: "Bel 06 23 65 00 58"
  },

  intro: {
    kicker: "René Pisters Dakwerken",
    tekst: "Al meer dan 25 jaar op en om het dak. We kijken eerst naar de staat van uw dak, adviseren eerlijk of repareren nog zin heeft, en spreken vooraf duidelijk af wat het kost. Daarna werkt het team snel, netjes en veilig.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "45", tel: 45, label: "Reviews op Google" },
      { getal: "25+", label: "Jaar dakdekker" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  keurmerkenTitel: "Veilig en vakkundig",
  keurmerken: [
    { naam: "VCA", sub: "Veilig werken", logo: "img/vca.jpg" },
    { naam: "Erkend leerbedrijf", logo: "img/erkend-leerbedrijf.png" },
    { naam: "BHV", sub: "Bedrijfshulpverlening" }
  ],

  diensten: {
    titel: "Alles op en om het dak",
    tekst: "Particulieren en bedrijven in heel Limburg komen bij ons voor onderhoud en reparatie, maar ook voor een nieuw dak, een dakkapel of strak zinkwerk.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/plat-dak.jpg", tekst: "Nieuwe dakbedekking in bitumen, EPDM of PVC. Eerst de oude laag eraf en de ondergrond controleren, daarna waterdicht en netjes afgewerkt. Isoleren kan in één keer mee.",
        punten: ["Woning, aanbouw of garage", "Dakisolatie meenemen", "Lichtstraat of lichtkoepel"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", tekst: "Kapotte of verschoven pannen vervangen, of een compleet nieuw pannendak met nieuwe folie en panlatten. We kijken altijd naar het hele systeem onder de pannen.",
        punten: ["Keramisch of beton", "Reparatie na stormschade", "Complete renovatie"] },
      { naam: "Dakkapellen en dakramen", foto: "img/dakkapel.jpg", tekst: "Meer licht en ruimte op zolder. We plaatsen dakkapellen, dakramen en lichtkoepels en werken ze strak af, ook de aansluiting op het bestaande dak.",
        punten: ["Dakkapel op maat", "Dakramen en lichtkoepels", "Zolder isoleren"] },
      { naam: "Zinkwerk en afwerking", foto: "img/zink.jpg", tekst: "Schoorsteenbekleding, dakgoten, boeiboorden en gevelbekleding in zink. Strakke details die er jaren goed uitzien en het water buiten houden.",
        punten: ["Schoorsteenbekleding", "Zinken dakgoten", "Gevelbekleding"] }
    ],
    meer: [
      { naam: "Dakreparatie en lekkage", tekst: "We zoeken waar de lekkage echt ontstaat en lossen het bij de bron op. Geen tijdelijke lapmiddelen." },
      { naam: "Woninguitbreiding", tekst: "Zolderverbouwing en isolatie, tuinoverkappingen en carports, met vakmanschap gebouwd." },
      { naam: "Onderhoud en inspectie", tekst: "Dakonderhoud, dakinspectie, schoorsteen verwijderen of laten vegen." }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Afgeronde projecten",
    titel: "Werk uit de regio",
    tekst: "Een greep uit de dakkapellen, platte daken, pannendaken en het zinkwerk van de afgelopen jaren.",
    items: [
      { foto: "img/steiger.jpg", label: "Pannendak vernieuwd", sub: "Het team aan het werk op de steiger", pos: "50% 45%" },
      { foto: "img/dakkapel-3.jpg", label: "Dakkapel", sub: "Strak ingepast in een rood pannendak" },
      { foto: "img/plat-dak-3.jpg", label: "Plat dak", sub: "Nieuwe bitumen dakbedekking" },
      { foto: "img/schoorsteen.jpg", label: "Schoorsteen", sub: "Bekleed met zink", pos: "50% 40%" },
      { foto: "img/lichtkoepel.jpg", label: "Lichtkoepel", sub: "In een plat dak met grind" }
    ]
  },

  werkwijze: {
    titel: "Van eerste vraag tot oplevering",
    tekst: "Heldere afspraken vooraf, en daarna snel aan de slag.",
    foto: "img/team.jpg", fotoPos: "50% 50%", fotoAlt: "Het team van René Pisters plaatst een dakkapel, met de bus voor de deur",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van het dak helpt ons alvast op weg." },
      { naam: "Inspectie", tekst: "We komen kijken, beoordelen de staat van het dak en adviseren eerlijk: repareren of vernieuwen." },
      { naam: "Duidelijke offerte", tekst: "U krijgt een heldere offerte, zonder verrassingen achteraf." },
      { naam: "Uitvoering", tekst: "Het team werkt snel, netjes en veilig, en laat de werkplek elke dag opgeruimd achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten schrijven",
    items: [
      { tekst: "We kregen van Rene het eerlijke advies dat het beter was dit oude jaren 30' dak te vervangen… Zijn team van vakmensen heeft alles snel en vakkundig vernieuwd.", naam: "Dhr. Rabeling" },
      { tekst: "Vakwerk geleverd door een geweldig goed team! Netjes alles opgeruimd en vooral vriendelijke werknemers.", naam: "Karin D." },
      { tekst: "Vorige week dakkapel van 9,5 meter geplaatst door René Pisters dakwerken. René maakt eerlijke duidelijke afspraken met je en denkt mee.", naam: "Francis B." },
      { tekst: "Werkwijze; vakkundig, snel, netjes, secuur… Iedere dag werd de werkplek netjes en schoon achtergelaten.", naam: "Camille V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een team dat hard werkt",
    rol: "René Pisters Dakwerken B.V., Roermond",
    tekst: [
      "Vanuit Roermond helpen we particulieren en bedrijven in heel Limburg met alles op en om het dak. René bespreekt vooraf met u wat er moet gebeuren en wat het kost; daarna gaat het team aan de slag.",
      "Met meer dan 25 jaar ervaring kennen we elk type dak, van een oud pannendak uit de jaren dertig tot een strak plat dak met zinken randen. We werken met duurzame materialen en moderne technieken."
    ],
    foto: "img/bus.jpg", fotoPos: "50% 85%", fotoAlt: "Bus van René Pisters Dakwerken voor een woning met nieuwe dakkapel",
    badge: "img/logo.png", badgeVrij: true,
    knop: "App René"
  },

  werkgebied: {
    titel: "Roermond en heel Limburg",
    tekst: "Ons bedrijf zit aan de Veldweg in Roermond. We werken door heel Limburg, onder andere in Roermond, Weert en Sittard. Twijfelt u of we bij u langskomen? Bel of app even."
  },

  faq: [
    { v: "Wanneer moet een dakconstructie worden vernieuwd?", a: "Als er verzakking, houtrot, lekkage of verouderde materialen worden ontdekt. Ook bij een nieuwe dakopbouw of extra belasting kan vernieuwing nodig zijn." },
    { v: "Is een dakrenovatie goedkoper dan volledige vervanging?", a: "In veel gevallen wel. Vaak kunnen we delen van de huidige constructie behouden en gericht versterken, wat kosten bespaart." },
    { v: "Hoe lang gaat een plat dak mee?", a: "Platte daken gaan gemiddeld 20 tot 30 jaar mee, hellende daken met pannen vaak 40 jaar of langer. Het hangt vooral af van onderhoud, materiaal en de constructie eronder. Bij de inspectie krijgt u een eerlijke inschatting." },
    { v: "Wat kost het verhelpen van een daklekkage?", a: "Dat hangt af van de oorzaak, de omvang van de schade en het type dak. Kleine herstelwerkzaamheden beginnen vaak bij een paar honderd euro. We doen altijd eerst een inspectie, zodat u vooraf weet waar u aan toe bent." },
    { v: "Kunnen jullie ook isolatie en afwerking meenemen?", a: "Ja. We verzorgen dakisolatie, zinkwerk, goten, dakramen en afwerking in één project." },
    { v: "Bitumen of EPDM, wat is beter?", a: "Beide worden veel gebruikt en hebben hun eigen voordelen. We werken met bitumen, EPDM en PVC en adviseren wat het beste bij uw dak past." },
    { v: "In welke plaatsen werken jullie?", a: "Vanuit Roermond in heel Limburg, onder andere in Weert en Sittard. Twijfelt u, bel dan even naar 06 23 65 00 58." }
  ],

  band: {
    foto: "img/pannen.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Stuur een foto via WhatsApp of bel even. We denken graag met u mee."
  },

  contact: {
    titel: "Vertel wat er speelt",
    tekst: "Bel, stuur een foto via WhatsApp of vul het formulier in. Dan nemen we snel contact met u op.",
    onderwerpen: ["Daklekkage of reparatie", "Plat dak", "Pannendak", "Dakkapel of dakraam", "Zinkwerk of schoorsteen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: na de storm liggen er een paar pannen scheef boven de achtergevel",
    belofte: "We nemen snel contact met u op."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "René Pisters Dakwerken B.V.", telephone: "+31623650058", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Veldweg 6", postalCode: "6075 NL", addressLocality: "Roermond", addressCountry: "NL" },
    areaServed: ["Roermond", "Weert", "Sittard", "Limburg"],
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

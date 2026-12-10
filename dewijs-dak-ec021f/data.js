// De Wijs Dakbedekkingen, Made. Bron: dewijsdakbedekkingen.nl (one-pager, 10-12) + Google (4,9 uit 37). Zie content.md en google.md.
// Oprichter Ian de Wijs staat zelf op de site. Geen KvK op de site gevonden. Werkgebied alleen "Noord-Brabant en omstreken": geen plaatsenlijst.
// Dienstfoto's op hun site lijken stock/AI (helm, laars in water): niet gebruikt; alleen eigen foto's + Google-foto's.
// Garantie zonder aantal jaren op hun site (één review noemt 12 jaar): geen jaren genoemd.
window.SITE = {
  naam: "De Wijs Dakbedekkingen",
  kortNaam: "De Wijs",
  plaats: "Made",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Made en Noord-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#1e1214", accent: "#c4865d" },
  telefoon: "06 84 24 39 49",
  telefoonIntl: "31684243949",
  telBel: "+31684243949",
  email: "info@dewijsdakbedekkingen.nl",
  adres: ["Nieuwelaan 14B", "4921 ZH Made"],
  google: { score: "4,9", aantal: "37" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Made voor lekkages, reparaties, renovaties, isolatie en onderhoud van platte en hellende daken. 24/7 bereikbaar in Noord-Brabant en omstreken.",

  hero: {
    regels: ["Eerlijk dakwerk", "dat jaren meegaat."],
    tekst: "Dakreparaties, lekkages, renovatie en onderhoud, aan daken van elk formaat en materiaal. Snel, veilig en volgens afspraak, en dag en nacht bereikbaar.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoPosMobiel: "55% 50%",
    fotoAlt: "Strak gelegd pannendak met nieuw dakraam door De Wijs Dakbedekkingen",
    donker: true,
    punten: ["Gratis dakinspectie", "24/7 spoedservice", "VCA-gecertificeerd"]
  },

  marquee: ["Daklekkage", "Dakreparatie", "Dakrenovatie", "Bitumen", "Pannendaken", "Dakisolatie", "Dakonderhoud", "Goten en afvoer", "24/7 spoed"],

  spoed: {
    titel: "Lekkage of stormschade? Dag en nacht bereikbaar.",
    tekst: "Bij acute dakproblemen staan we 24/7 klaar en zijn we snel ter plaatse om verdere schade te voorkomen. Stuur gerust eerst een foto via WhatsApp.",
    knop: "Bel 06 84 24 39 49"
  },

  intro: {
    kicker: "De Wijs Dakbedekkingen",
    tekst: "Wij geloven in vakmanschap dat jaren meegaat. Elk dak dat we maken of repareren moet veilig, duurzaam en netjes afgewerkt zijn. Klanten waarderen ons om duidelijke afspraken, snelle service en eerlijke prijzen.",
    stats: [
      { getal: "4,9", label: "Uit 37 Google-reviews" },
      { getal: "24/7", label: "Bereikbaar bij spoed" },
      { getal: "€ 0", label: "Dakinspectie" },
      { getal: "VCA", label: "Volledig gecertificeerd" }
    ]
  },

  diensten: {
    titel: "Specialist in platte daken en pannendaken",
    tekst: "Van een snelle reparatie tot een compleet nieuw dak. U krijgt eerst een gratis inspectie en een duidelijke prijs.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Daklekkage en spoed", foto: "img/d-lekkage.jpg", pos: "50% 50%",
        tekst: "Snelle en effectieve reparatie bij lekkage, zodat waterschade wordt voorkomen. Bij acute dakproblemen zijn we 24/7 bereikbaar.",
        punten: ["24/7 spoedservice", "Ook bij stormschade", "Snel ter plaatse"] },
      { naam: "Dakreparatie", foto: "img/d-reparatie.jpg", pos: "50% 50%",
        tekst: "Herstel van beschadigde dakbedekking, nokvorsten of isolatie, met oog voor kwaliteit en een nette afwerking.",
        punten: ["Dakbedekking hersteld", "Nokvorsten", "Schoorsteen en lood"] },
      { naam: "Dakrenovatie", foto: "img/d-renovatie.jpg", pos: "50% 50%",
        tekst: "Volledige vernieuwing of opknapbeurt van uw dak, voor jarenlange zekerheid. Oud dak eraf, isolatie erin, nieuwe bedekking erop.",
        punten: ["Plat en hellend", "Bitumen, pannen, shingles", "A-kwaliteit materialen"] },
      { naam: "Dakisolatie", foto: "img/d-isolatie.jpg", pos: "50% 50%",
        tekst: "Vakkundige isolatie van hellende en platte daken, vaak in één keer mee bij een renovatie. Voor isolatie is subsidie mogelijk.",
        punten: ["Plat en hellend dak", "Mee bij renovatie", "Subsidie mogelijk"] },
      { naam: "Pannendaken", foto: "img/d-pannen.jpg", pos: "50% 50%",
        tekst: "Toe- en omlegging van pannendaken, het vervangen van kapotte pannen en het afwerken van dakkapellen en dakramen.",
        punten: ["Pannen vervangen", "Dakkapellen", "Dakramen"] },
      { naam: "Onderhoud, goten en afvoer", foto: "img/d-onderhoud.jpg", pos: "50% 50%",
        tekst: "Regelmatige inspectie en preventief onderhoud voorkomen grote herstelkosten. Ook reiniging, reparatie of vervanging van goten en afvoeren.",
        punten: ["Preventief onderhoud", "Dakgoten en afvoeren", "Grote kosten voorkomen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Onze projecten",
    tekst: "Een greep uit ons werk in Noord-Brabant en omstreken.",
    items: [
      { foto: "img/p-team.jpg", label: "Nieuw bitumen dak, met het hele team", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p-huis.jpg", label: "Pannendak en dakkapel vernieuwd", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p-grind.jpg", label: "Plat dak met grindlaag", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p-schuur.jpg", label: "Nieuwe dakbedekking op een tuinhuis", sub: "Plat dak", pos: "50% 40%" },
      { foto: "img/p-steiger.jpg", label: "Steiger voor dakwerk aan een herenhuis", sub: "Renovatie", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Veilig en duurzaam",
    titel: "Onze garantie op uw dak",
    tekst: "Wij zijn volledig VCA-gecertificeerd en werken uitsluitend met A-kwaliteit materialen van betrouwbare merken. Na oplevering controleren we alles grondig, en u krijgt garantie op arbeid en materialen.",
    lijst: {
      titel: "Waarom De Wijs",
      punten: ["Gratis dakinspectie", "Transparante offerte, geen verborgen kosten", "VCA-gecertificeerd", "A-kwaliteit materialen", "Garantie op arbeid en materialen"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wat een toppers! Door weersomstandigheden kon eerste afspraak niet doorgaan, maar ze hadden binnen diezelfde week tijd om mijn platte dak alsnog helemaal te renoveren. Oud dak er af, balken gelegd met isolatie er tussen en nieuw bitumen er op. Alles netjes weer opgeruimd. …", naam: "Marjolein D. B." },
      { tekst: "Onze schoorsteen had last van lekkage en dit is snel en vakkundig door hen verholpen. Wat wij daarnaast erg waarderen, is dat ze ook na een aantal weken met veel regen nog even controleren of alles goed is en er geen problemen meer zijn. …", naam: "Marlot D. K." },
      { tekst: "Goede en snelle hulp gehad. Binnen een dag het dak van het dakkapel gemaakt. … Ook leuke gasten. 5 sterren.", naam: "Thijs v.d. W." },
      { tekst: "Keurig netjes vervangen en uitermate eerlijk. Erg vriendelijke en behulpzame mensen die zeer zeker betrouwbaar zijn en hun vak zeker waardig zijn. Een aanrader.", naam: "Denis W." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Eerlijk, duurzaam en kwalitatief",
    rol: "Ian de Wijs, oprichter",
    tekst: [
      "“Ons doel is om eerlijk, duurzaam en kwalitatief dakwerk te leveren, elke keer opnieuw.” Dat is waar oprichter Ian de Wijs en zijn team voor staan.",
      "Wij willen dat elke klant zorgeloos kan wonen onder een goed dak. Daarom combineren we vakkennis met hoogwaardige materialen en persoonlijke service bij elke klus, met duidelijke afspraken en eerlijke prijzen."
    ],
    foto: "img/over.jpg", fotoPos: "50% 30%", fotoAlt: "Het team van De Wijs Dakbedekkingen op een plat dak",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Hoe wij werken",
    tekst: "Van de eerste inspectie tot de laatste controle: duidelijke communicatie en vakwerk.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We beoordelen uw dak en geven direct inzicht in de staat, eventuele schade en de beste vervolgstappen." },
      { naam: "Transparante offerte", tekst: "Een duidelijke en eerlijke prijsopgave zonder verborgen kosten, afgestemd op uw situatie." },
      { naam: "Vakkundige uitvoering", tekst: "Ervaren dakdekkers voeren het werk veilig en professioneel uit, met hoogwaardige materialen." },
      { naam: "Eindcontrole en garantie", tekst: "Na oplevering controleren we alles grondig. U krijgt garantie op arbeid en materialen." }
    ]
  },

  faq: [
    { v: "Bieden jullie een spoedservice bij lekkage?", a: "Ja, wij zijn 24/7 bereikbaar voor noodgevallen zoals daklekkages of stormschade, en snel ter plaatse om verdere schade te voorkomen." },
    { v: "Wat kost een dakinspectie?", a: "Niets. De dakinspectie is gratis; u krijgt direct inzicht in de staat van uw dak." },
    { v: "Werken jullie met alle soorten dakbedekking?", a: "Wij zijn specialist in platte daken en pannendaken, en werken met bitumen, pannen en shingles." },
    { v: "Waar zijn jullie actief?", a: "Vanuit Made werken we in Noord-Brabant en omstreken. Twijfelt u of we bij u komen? Vraag het gerust." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Plan een gratis dakinspectie. U krijgt direct inzicht en eerlijk advies."
  },

  contact: {
    titel: "Vraag gratis een offerte aan",
    tekst: "Vertel kort wat er speelt. Foto's via WhatsApp mogen ook, dan kijken we direct mee.",
    onderwerpen: ["Daklekkage / spoed", "Dakreparatie", "Dakrenovatie", "Dakisolatie", "Pannendak", "Onderhoud / goten", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek bij de schoorsteen na de regen",
    belofte: "Snel persoonlijk contact, ook via WhatsApp."
  }
};

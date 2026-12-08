// Dakdekkersbedrijf Wijnen (Utrecht). Bron: dakdekkerwijnen.nl (8-12) + Google (5,0 / 38). Zie content.md.
// Alleen foto's van hun Google-profiel (de beelden op hun site zijn AI-renders, niet gebruikt). Voornaam Ricardo staat op eigen site.
window.SITE = {
  naam: "Dakdekkersbedrijf Wijnen",
  kortNaam: "Wijnen",
  plaats: "Utrecht",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Utrecht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#1c1d20", accent: "#d4502f" },
  telefoon: "06 29 46 44 33",
  telefoonIntl: "31629464433",
  telBel: "+31629464433",
  email: "info@dakdekkerwijnen.nl",
  adres: ["Celsiuslaan 14", "3553 HM Utrecht"],
  google: { score: "5,0", aantal: "38" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Utrecht onder leiding van Ricardo. Bitumen daken, dakkapellen, uitbouwen en dakgoten, voor particulieren en bedrijven.",

  hero: {
    regels: ["Perfecte", "bitumendaken.", "Tot in detail."],
    tekst: "Dakdekkersbedrijf Wijnen legt, vernieuwt en repareert platte daken in Utrecht. Voor particulieren en bedrijven, met oog voor elk detail.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 60%",
    fotoAlt: "Garage met nieuwe bitumen dakbedekking",
    donker: true,
    punten: ["Gediplomeerd dakdekker", "Particulieren en bedrijven", "Reparatie, renovatie en nieuw"]
  },

  marquee: ["Bitumen daken", "Platte daken", "Dakkapellen", "Uitbouwen", "Garagedaken", "Dakgoten", "Daktrimmen", "Reparaties", "Renovaties"],

  intro: {
    kicker: "Dakdekker uit Utrecht",
    tekst: "Bij Dakdekkersbedrijf Wijnen staat kwaliteit voorop. Of het nu gaat om een reparatie, een renovatie of een nieuw dak: we werken netjes, leggen duidelijk uit wat we zien en doen geen concessies aan de afwerking.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "38", tel: 38, label: "Google-reviews" },
      { getal: "Bitumen", label: "Ons specialisme" },
      { getal: "Utrecht", label: "Hier zitten we" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Van een nieuw dak op uw uitbouw tot nieuwe dakgoten. We komen eerst kijken en vertellen eerlijk wat er nodig is.",
    items: [
      { naam: "Bitumen daken", foto: "img/platdak.jpg", pos: "50% 60%",
        tekst: "Een nieuwe bitumen dakbedekking voor uw platte dak: strak gelegd, waterdicht en netjes aangesloten op randen en doorvoeren.",
        punten: ["Nieuw of vervangen", "Ook kabeldoorvoer voor zonnepanelen", "Daktrimmen in uw kleur"] },
      { naam: "Dakkapel, uitbouw en garage", foto: "img/dakkapel.jpg", pos: "50% 55%",
        tekst: "Het dak van uw dakkapel, uitbouw of garage vernieuwd met bitumen, inclusief aansluitingen en lichtkoepels.",
        punten: ["Dakkapellen", "Uitbouwen en garages", "Rond lichtkoepels"] },
      { naam: "Dakgoten", foto: "img/dakgoten.jpg", pos: "50% 50%",
        tekst: "Nieuwe dakgoten voor en achter, vakkundig geplaatst. We kijken meteen mee of de rest van het dak nog in orde is.",
        punten: ["Plaatsen en vervangen", "Meteen een dakcheck"] },
      { naam: "Reparaties", tekst: "Lekkage of schade aan uw dak? We sporen het op en repareren het, zodat u weer droog zit." },
      { naam: "Renovaties", tekst: "Is uw dak aan vervanging toe? We vernieuwen het in één keer, ook als het nu deels uit ander materiaal bestaat." },
      { naam: "Voor bedrijven", tekst: "Ook voor bedrijfspanden leveren we hoogwaardige dakoplossingen." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Een greep uit onze klussen: platte daken, uitbouwen en dakgoten.",
    items: [
      { foto: "img/garage.jpg", label: "Nieuwe bitumen dakbedekking", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/platdak.jpg", label: "Plat dak strak afgewerkt", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/dakkapel.jpg", label: "Plat dak met lichtkoepel", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/goot.jpg", label: "Goot en dakrand", sub: "Dakgoten", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke uitleg vooraf en afspraken die we nakomen.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Aan het werk op een plat dak",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons. Een foto van uw dak helpt al veel." },
      { naam: "Kijken en uitleg", tekst: "We komen langs en leggen duidelijk uit wat we zien en wat we willen doen." },
      { naam: "Offerte", tekst: "U krijgt een duidelijke offerte met een eerlijke prijs." },
      { naam: "Uitvoering", tekst: "We plannen het werk snel in en werken het strak en netjes af." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ricardo en Rudi hebben bij mij voor en achter nieuwe dakgoten geplaatst. Goede communicatie en snel antwoord als je vragen hebt. … Ze zagen ook dat er een bal verrot was en een dakpan miste, ben erg blij dat ze dat verteld hebben. Echt een aanrader.", naam: "Petra de G." },
      { tekst: "Een jonge, hardwerkende vakman die open en eerlijk communiceert. Hij komt zijn afspraken na, geeft duidelijke uitleg en hanteert eerlijke prijzen. … Het eindresultaat is strak, netjes en vakkundig afgewerkt.", naam: "Esra K." },
      { tekst: "Ricardo heeft mijn dak van de dakkapel gemaakt. Nadat ik hem bericht had, kon hij diezelfde middag nog komen kijken. … Een week later lag er een nieuw bitumen dak op.", naam: "Ilona S." },
      { tekst: "Ricardo heeft vandaag ons garagedak voorzien van een nieuwe bitumen laag met een kabeldoorvoer vanwege de zonnepanelen. Hij werkt secuur en is professioneel.", naam: "Robert V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap onder leiding van Ricardo",
    tekst: [
      "Dakdekkersbedrijf Wijnen staat onder leiding van oprichter Ricardo, een ervaren en gediplomeerde dakdekker. Zijn technische kennis en drang om steeds beter te worden vormen ons fundament.",
      "Of het nu gaat om een reparatie, een renovatie of een nieuw dak: we werken met integriteit, betrokkenheid en transparantie. Uw dak beschermt uw huis, dus we doen geen concessies aan kwaliteit."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker op de ladder aan het werk aan een woning",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Werken jullie voor particulieren en bedrijven?", a: "Ja, we leveren dakoplossingen voor zowel particulieren als bedrijven." },
    { v: "Wat voor daken doen jullie?", a: "Vooral platte daken met bitumen: op woningen, dakkapellen, uitbouwen en garages. Daarnaast plaatsen we dakgoten en doen we reparaties." },
    { v: "Kan ik eerst een foto sturen?", a: "Graag. Stuur een WhatsApp met een foto van uw dak, dan kijken we mee en komen we zo nodig langs." }
  ],

  band: {
    foto: "img/hero.jpg", fotoPos: "50% 35%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vraag vrijblijvend een offerte aan. We komen kijken, leggen uit wat er nodig is en u krijgt een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen zo snel mogelijk contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Nieuw bitumen dak", "Dakkapel of uitbouw", "Garagedak", "Dakgoten", "Reparatie of lekkage", "Anders"],
    voorbeeld: "Bijvoorbeeld: het dak van onze uitbouw lekt bij de lichtkoepel",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

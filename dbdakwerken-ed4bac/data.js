// DB Dakwerken, Westzaan. Bron: dbdakwerken.nl (10-12) + Google (4,9 uit 32). Zie content.md.
// Alle foto's eigen (site + Google-profiel). Hun AI-achtige beelden (man bij ontluchting/isolatieplaten/pannendak, boeidelen) NIET gebruikt.
window.SITE = {
  naam: "DB Dakwerken",
  kortNaam: "DB Dakwerken",
  plaats: "Westzaan",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Westzaan, de Zaanstreek en IJmond",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-opfoto.png",
  logoOpFoto: "img/logo-opfoto.png",
  logoHoogte: 50,
  kleuren: { brand: "#17283d", accent: "#4fc3e3" },
  telefoon: "06 31 77 16 57",
  telefoonIntl: "31631771657",
  telBel: "+31631771657",
  email: "info@dbdakwerken.nl",
  adres: ["Veldweg 213", "1551 PN Westzaan"],
  kvk: "83415491",
  google: { score: "4,9", aantal: "32" },
  navCta: "Gratis inspectie",
  ctaTekst: "Plan een gratis inspectie",
  waTekst: "Stuur foto's via WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekker uit Westzaan, gespecialiseerd in platte daken. Vaste prijs na een gratis inspectie en 10 jaar garantie op ons werk.",

  hero: {
    regels: ["Uw platte dak,", "goed voor jaren."],
    tekst: "DB Dakwerken renoveert, isoleert en repareert platte daken in de Zaanstreek, de IJmond en Kennemerland. Eerst zoeken we uit waar het écht misgaat, daarna krijgt u een vaste prijs.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuw plat bitumen dak naast een pannendak, gelegd door DB Dakwerken",
    donker: true,
    punten: ["10 jaar garantie", "Gratis inspectie en offerte", "Bij spoed binnen 1 uur contact"]
  },

  marquee: ["Dakrenovatie", "Bitumen dakbedekking", "Daklekkage", "Dakisolatie", "Witte dakbedekking", "Lood- en zinkwerk", "Dakgoten", "Stormschade", "Lichtkoepels", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade? Bel direct.",
    tekst: "Bij spoed hoort u binnen een uur van ons, ook 's avonds en in het weekend. Stuur gerust eerst een paar foto's via WhatsApp.",
    knop: "Bel 06 31 77 16 57"
  },

  intro: {
    kicker: "DB Dakwerken",
    tekst: "Een plat dak staat of valt met de voorbereiding. Daarom primen we de ondergrond zorgvuldig, zodat de nieuwe dakbedekking goed hecht en jaren meegaat. En daarom durven we 10 jaar garantie te geven.",
    stats: [
      { getal: "4,9", label: "Uit 32 Google-reviews" },
      { getal: "10 jaar", label: "Garantie, digitaal vastgelegd" },
      { getal: "1 uur", label: "Contact bij spoed" },
      { getal: "1000+", label: "Klussen uitgevoerd" }
    ]
  },

  diensten: {
    titel: "Waarmee kunnen we u helpen?",
    tekst: "Van een snelle lekkagereparatie tot een complete renovatie van uw platte dak: we doen het met eigen handen en geven er garantie op.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "We slopen de oude lagen, herstellen het beschot, isoleren opnieuw en branden uw platte dak dicht met bitumen. Een renovatie die tientallen jaren meegaat.",
        punten: ["Houtrot hersteld", "Nieuw dakbeschot waar nodig", "10 jaar garantie"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Water op zolder of een vochtplek op het plafond? We sporen de oorzaak op en verhelpen de lekkage, ook 's avonds en in het weekend.",
        punten: ["Oorzaak opsporen", "Bij spoed binnen 1 uur contact", "Geen plakwerk, maar een oplossing"] },
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 55%",
        tekst: "Een nieuwe bitumen dakbedekking, zorgvuldig gebrand op een goed voorbereide ondergrond. Strak langs dakranden, afvoeren en lichtkoepels.",
        punten: ["Ondergrond eerst geprimed", "Lichtkoepels waterdicht ingewerkt", "Zonnepanelen eraf en terug"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 55%",
        tekst: "Een geïsoleerd plat dak houdt de warmte binnen en scheelt flink in de stookkosten. Ideaal om mee te nemen bij een renovatie.",
        punten: ["Mee te nemen bij renovatie", "Warmer en zuiniger", "Ook nieuwe lichtkoepel mogelijk"] },
      { naam: "Witte dakbedekking", foto: "img/wit.jpg", pos: "50% 55%",
        tekst: "Een lichte dakbedekking kaatst de zon terug en houdt de ruimte eronder koeler. Ook als overlaging op een bestaand dak.",
        punten: ["Koeler in de zomer", "Ook als overlaging", "Netjes afgewerkt"] },
      { naam: "Lood, zink en goten", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken dakranden, loodaansluitingen tegen de muur en dakgoten die weer goed afvoeren. Het detail maakt het dak.",
        punten: ["Zinken dakrandhoeken", "Loodaansluitingen", "Dakgoten vervangen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Portfolio",
    titel: "Recent uitgevoerde daken",
    tekst: "Een greep uit ons werk in IJmuiden, Beverwijk, Velsen-Noord, Santpoort en de Zaanstreek.",
    items: [
      { foto: "img/p1.jpg", label: "Houtrot hersteld en dak dichtgebrand", sub: "IJmuiden", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Lichte dakbedekking, strak tot aan de rand", sub: "Witte dakbedekking", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Plat dak opnieuw overlaagd", sub: "IJmuiden", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Platte daken met lichtkoepels", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Lichtkoepel ingewerkt in nieuw dak", sub: "Bitumen", pos: "50% 55%" }
    ]
  },

  garantie: {
    kicker: "Garantie",
    titel: "Garantie die we kunnen waarmaken",
    tekst: "We geven 10 jaar garantie op het werk dat we uitvoeren. Dat kan omdat we de voorbereiding nooit overslaan. Na de oplevering ontvangt u de garantie digitaal. Ligt de oorzaak van een probleem buiten ons werk, dan zeggen we dat ook eerlijk.",
    jaren: [
      { jaar: "10", tekst: "Jaar garantie op ons werk, digitaal vastgelegd" }
    ],
    lijst: {
      titel: "Waarom DB Dakwerken",
      punten: ["Gespecialiseerd in platte daken", "Vaste prijs na een gratis inspectie", "10 jaar garantie, digitaal vastgelegd", "Bij spoed binnen 1 uur contact", "VCA-gecertificeerde vakmensen", "Meer dan 1000 klussen uitgevoerd"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "DB Dakwerken heeft in oktober 2026 de dakbedekking op ons gehele dak vernieuwd (158 m2). … Yari informeerde ons tussentijds steeds over de voorbereidingen en de voortgang. We zijn erg te spreken over de manier waarop alles is verlopen.", naam: "Tom B." },
      { tekst: "Op zaterdagochtend 15/8 direct gekomen na melding van daklekkage en dit supersnel opgelost.", naam: "Ivo T." },
      { tekst: "Ze dachten mee met het bestellen van de juiste materialen en goed overleg over de afwerking. Verder waren ze netjes op tijd en geen verrassingen met de prijs afspraak.", naam: "Walter v. W." },
      { tekst: "Ik had een langere tijd last van lekkage vanuit het dak. Toen kwam ik bij deze super gepassioneerde en vakkundige dakdekkers terecht. … Ik zou het iedereen aanraden!!", naam: "Demi V." }
    ]
  },

  over: {
    kicker: "Wie zijn wij", navNaam: "Over ons",
    titel: "Yari de Boer en zijn ploeg",
    tekst: [
      "DB Dakwerken is het dakdekkersbedrijf van Yari de Boer, sinds 2021 gevestigd in Westzaan. Yari begon als zonnepanelenmonteur en liep via een vriend mee bij een dakdekkersbedrijf. Daar ontdekte hij dat een plat dak staat of valt met de voorbereiding.",
      "Inmiddels werken we met een vaste ploeg vakmensen in de Zaanstreek, de IJmond en Kennemerland. Wat ons anders maakt, merkt u bij het eerste bezoek: we zoeken eerst uit waar een lekkage écht vandaan komt, in plaats van alleen het zichtbare plekje dicht te maken."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van DB Dakwerken brandt een plat dak bij zonsondergang",
    knop: "Bel Yari gerust"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eerst kijken, dan een vaste prijs.",
    stappen: [
      { naam: "Contact", tekst: "Bel, mail of app. Bij spoed hoort u binnen een uur van ons." },
      { naam: "Gratis inspectie", tekst: "Yari komt langs, bekijkt uw dak en zoekt de oorzaak van het probleem." },
      { naam: "Vaste prijs", tekst: "U krijgt een offerte met een vaste prijs. Pas na uw akkoord beginnen we." },
      { naam: "Oplevering en garantie", tekst: "Samen lopen we het resultaat na. Daarna ontvangt u digitaal uw 10 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "Vanuit Westzaan in de hele regio",
    tekst: "We werken in de hele Zaanstreek, de IJmond en Kennemerland. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Westzaan", "Zaandam", "Krommenie", "Assendelft", "Wormer", "IJmuiden", "Beverwijk", "Heemskerk", "Uitgeest", "Akersloot", "Velserbroek", "Wijk aan Zee", "Bloemendaal", "Zandvoort"]
  },

  faq: [
    { v: "Kost een inspectie iets?", a: "Nee. De inspectie en de offerte zijn gratis en vrijblijvend. U krijgt een vaste prijs." },
    { v: "En als er tijdens het werk iets tevoorschijn komt?", a: "Alleen bij iets wat niemand kon zien, zoals houtrot onder de dakbedekking, overleggen we eerst met u voordat we verdergaan." },
    { v: "Hoe snel zijn jullie er bij lekkage?", a: "Bij spoed nemen we binnen een uur contact met u op, ook 's avonds en in het weekend. Bij lekkage of stormschade komen we zo snel mogelijk." },
    { v: "Hoe zit het met de garantie?", a: "U krijgt 10 jaar garantie op ons werk, digitaal na de oplevering. Ligt de oorzaak van een probleem buiten ons werk, dan zeggen we dat eerlijk." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw platte dak?",
    tekst: "Vraag een gratis inspectie aan. U krijgt eerlijk advies en een vaste prijs, zonder verrassingen."
  },

  contact: {
    titel: "Gratis inspectie en offerte",
    tekst: "Vertel kort wat er aan uw dak speelt. We bellen u terug en plannen een moment. Foto's via WhatsApp sturen mag ook.",
    onderwerpen: ["Daklekkage", "Dakrenovatie", "Bitumen dakbedekking", "Dakisolatie", "Witte dakbedekking", "Lood, zink of goten", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er staat water op het platte dak van de uitbouw",
    belofte: "Bij spoed binnen 1 uur contact."
  }
};

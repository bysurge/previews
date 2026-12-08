// Turbo Dakwerken (Zaltbommel). Bron: turbo-dakwerken.nl (8-12) + Google (5,0 / 34). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). Geen voornaam op eigen site -> bedrijfsnaam + "jullie".
window.SITE = {
  naam: "Turbo Dakwerken",
  kortNaam: "Turbo Dakwerken",
  plaats: "Zaltbommel",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zaltbommel, de Bommelerwaard en Utrecht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#0e1f3a", accent: "#2f86d6", ink: "#0d1a2e" },
  telefoon: "06 82 43 47 01",
  telefoonIntl: "31682434701",
  telBel: "+31682434701",
  email: "info@turbo-dakwerken.nl",
  adres: ["Unieweg 5", "5301 KS Zaltbommel"],
  google: { score: "5,0", aantal: "34" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "App Turbo Dakwerken",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Jong team dakdekkers uit Zaltbommel: pannendaken, bitumen, schoorstenen, nokvorsten, dakgoten en dakreiniging. Gratis dakinspectie en 10 jaar garantie.",

  hero: {
    regels: ["Een dak dat", "weer jaren", "mee kan."],
    tekst: "Turbo Dakwerken is een jong team dakdekkers. We renoveren pannendaken, leggen bitumen en knappen schoorstenen en nokvorsten op, met oog voor detail.",
    foto: "img/band.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Vernieuwd pannendak met dakkapel en dakterras, door Turbo Dakwerken",
    donker: true,
    punten: ["Gratis dakinspectie", "10 jaar garantie", "24/7 spoedservice"]
  },

  marquee: ["Pannendaken", "Bitumen daken", "Schoorsteenrenovatie", "Nokvorsten", "Dakgoten", "Dakreiniging", "Daklekkage", "Dakinspectie", "Zaltbommel en omstreken"],

  spoed: {
    titel: "Lekkage of dakschade? Wij helpen snel.",
    tekst: "Voor noodreparaties zijn we 24/7 bereikbaar. Stuur een foto via WhatsApp of bel direct.",
    knop: "Bel 06 82 43 47 01"
  },

  intro: {
    kicker: "Dakdekker in Zaltbommel",
    tekst: "Een goed dak beschermt uw huis. Daarom werken we snel en zorgvuldig, met goede materialen en duidelijke afspraken.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "34", tel: 34, label: "Google-reviews" },
      { getal: "6+", label: "Dakdekkers in het team" },
      { getal: "10 jaar", label: "Garantie" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor platte en hellende daken, bij woningen en bedrijven. Eerst een gratis inspectie, dan een vrijblijvende offerte.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendak renovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Van kapotte pannen vervangen tot een compleet nieuw pannendak, met herstel van de onderliggende constructie en betere isolatie.",
        punten: ["Nieuwe dakpannen", "Herstel dakconstructie", "Waterdicht resultaat"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Voor platte en licht hellende daken: nieuw leggen, renoveren of een lekkage snel verhelpen.",
        punten: ["Nieuw plat dak", "Renovatie", "Lekkage verhelpen"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "We herstellen scheuren, vernieuwen voegen en loodwerk, en plaatsen zo nodig een nieuwe kap.",
        punten: ["Voegwerk", "Loodwerk", "Inspectie"] },
      { naam: "Nokvorsten", foto: "img/nokvorst.jpg", pos: "50% 50%",
        tekst: "Poreuze of losse nokvorsten zijn een veelvoorkomende oorzaak van lekkage. We zetten ze vast, renoveren of vervangen ze.",
        punten: ["Vastzetten", "Renoveren", "Vervangen"] },
      { naam: "Dakgoten", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Lekkende of verzakte goot? We repareren met kit, soldeerwerk of nieuwe beugels, of vervangen de hele goot.",
        punten: ["Reparatie", "Nieuwe dakgoot", "Afvoeren"] },
      { naam: "Dak- en gootreiniging", foto: "img/reiniging.jpg", pos: "50% 40%",
        tekst: "We verwijderen mos, algen en vuil van dak, goot en gevel. Dat voorkomt lekkage en uw huis ziet er weer fris uit.",
        punten: ["Dakreiniging", "Gootreiniging", "Gevelreiniging"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Een greep uit onze eigen klussen.",
    items: [
      { foto: "img/p1.jpg", label: "Strak pannendak met gerenoveerde schoorsteen", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nieuw bitumen dak op een aanbouw", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Gerenoveerde schoorsteen", sub: "Schoorsteen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Pannendak rond de zonnepanelen", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Pannen naar boven met de ladderlift", sub: "Onderweg", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Persoonlijk contact, duidelijke afspraken en transparante prijzen.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We controleren uw dak, goten, nokvorsten en schoorsteen en zoeken de zwakke plekken." },
      { naam: "Eerlijk advies", tekst: "U hoort direct wat er nodig is en hoe we lekkage en schade voorkomen." },
      { naam: "Vrijblijvende offerte", tekst: "Een duidelijke prijs vooraf, zodat u niet voor verrassingen komt te staan." },
      { naam: "Netjes opgeleverd", tekst: "We werken snel en zorgvuldig, met minimale overlast. En met 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Mijn platte dak is volledig gerenoveerd en er is ook isolatie geplaatst. Het resultaat ziet er netjes en professioneel uit en alles is keurig afgewerkt. Daarnaast waren het ook gewoon aardige en vriendelijke kerels …", naam: "Erik H." },
      { tekst: "Wij zijn heel tevreden. Goede communicatie, alle afspraken zijn nagekomen, netjes gewerkt. En ook nog hele vriendelijke sociale mannen die goed zijn met de buren.", naam: "Sophie S." },
      { tekst: "De mannen van Turbo dakwerken zijn pas weg, wanneer de klant en ze ook zelf tevreden zijn met het resultaat. … Vakmensen met oog voor detail en perfectie, voor een schappelijke prijs.", naam: "Dennis O." },
      { tekst: "Superfijne partij om mee samen te werken! Erg vriendelijk en helder in communicatie en denken goed mee!", naam: "Tiemen v.D." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een jong team met oog voor detail",
    rol: "Turbo Dakwerken, Zaltbommel",
    tekst: [
      "Turbo Dakwerken is een jong, dynamisch team dakdekkers met een frisse en persoonlijke aanpak. We zijn gespecialiseerd in pannendaken, bitumen, schoorstenen, nokvorsten en dakgoten.",
      "Een stevig, veilig en goed onderhouden dak is belangrijk voor uw woning of bedrijfspand. Daarom zetten we alles op alles voor de beste oplossing, met goede materialen en 10 jaar garantie."
    ],
    foto: "img/team.jpg", fotoPos: "50% 35%", fotoAlt: "Dakdekker van Turbo Dakwerken op het dak",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Bommelerwaard, Betuwe en Utrecht",
    tekst: "Vanuit Zaltbommel werken we onder meer in:",
    plaatsen: ["Zaltbommel", "Tiel", "Geldermalsen", "Beesd", "Gorinchem", "Leerdam", "Vianen", "Houten", "Nieuwegein", "Utrecht", "Zeist", "Amersfoort"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We controleren uw platte of hellende dak, goten, nokvorsten en schoorsteen, en adviseren direct. Gratis en vrijblijvend." },
    { v: "Ik heb nu een lekkage. Wat moet ik doen?", a: "Bel of app direct, het liefst met een foto. Voor noodreparaties zijn we 24/7 bereikbaar." },
    { v: "Wat kost een nieuw dak?", a: "Dat hangt af van het soort dakbedekking, de grootte en de staat van uw dak. Na een inspectie krijgt u een duidelijke, vrijblijvende offerte." },
    { v: "Krijg ik garantie?", a: "Ja, u krijgt 10 jaar garantie op ons werk." }
  ],

  band: {
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    titel: "Benieuwd hoe uw dak erbij ligt?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs en vertellen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Gratis dakinspectie", "Pannendak", "Bitumen dak", "Schoorsteen", "Nokvorsten", "Dakgoot", "Reiniging", "Lekkage"],
    voorbeeld: "Bijvoorbeeld: nokvorsten zitten los en er komt water op zolder",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

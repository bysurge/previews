// TVM Dakspecialist, Maurik. Bron: tvmdakspecialist.nl (10-12) + Google (5,0 uit 38). Zie content.md.
// Alle foto's eigen (projectfoto's site + Google-profiel); stockbeelden van hun thema niet gebruikt.
window.SITE = {
  naam: "TVM Dakspecialist",
  kortNaam: "TVM Dakspecialist",
  plaats: "Maurik",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Maurik, Tiel en de Betuwe",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-opfoto.png",
  logoOpFoto: "img/logo-opfoto.png",
  logoHoogte: 30,
  kleuren: { brand: "#1d1b1c", accent: "#d63031" },
  telefoon: "06 81 56 29 26",
  telefoonIntl: "31681562926",
  telBel: "+31681562926",
  telefoon2: "06 42 67 24 40",
  email: "info@tvmdakspecialist.nl",
  adres: ["Prunuslaan 14", "Maurik"],
  kvk: "93366981",
  google: { score: "5,0", aantal: "38" },
  navCta: "Gratis inspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur foto's via WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakspecialist uit Maurik voor bitumen daken, pannendaken, zinkwerk en boeiboorden. Vader en zoon, met gratis inspectie en geen kosten achteraf.",

  hero: {
    regels: ["Mooi en lekvrij.", "TVM is erbij."],
    tekst: "Van een lekkend schuurdak tot een compleet nieuw dak: TVM Dakspecialist legt bitumen en pannendaken, vernieuwt zinkwerk en boeiboorden. Eerlijk advies, een nette prijs en vakwerk tot in de hoeken.",
    foto: "img/hero.jpg", fotoPos: "50% 62%",
    fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuw plat bitumen dak onder een strakblauwe lucht, gelegd door TVM Dakspecialist",
    donker: true,
    punten: ["Gratis dakinspectie", "Geen kosten achteraf", "Gecertificeerde producten"]
  },

  marquee: ["Bitumen dakbedekking", "Pannendak renovatie", "Zinken dakgoten", "Boeiboorden", "Lichtkoepels", "Dakisolatie", "Voeglood", "Houtrot herstellen", "Dakonderhoud", "Spoedreparatie"],

  spoed: {
    titel: "Lekkage of stormschade? Bel direct.",
    tekst: "Bij een lekkage proberen we zo snel mogelijk ter plaatse te zijn, om verdere schade te beperken. Stuur gerust eerst een paar foto's via WhatsApp.",
    knop: "Bel 06 81 56 29 26"
  },

  intro: {
    kicker: "TVM Dakspecialist",
    tekst: "Vader en zoon, samen op het dak. Wij helpen particulieren en bedrijven met reparatie, renovatie en nieuwbouw, en denken vooraf mee over de beste aanpak. Snel gepland, netjes uitgevoerd en geen kleine lettertjes.",
    stats: [
      { getal: "5,0", label: "Uit 38 Google-reviews" },
      { getal: "Gratis", label: "Dakinspectie en offerte" },
      { getal: "€ 0", label: "Kosten achteraf" },
      { getal: "Ma–za", label: "Bereikbaar van 9 tot 18 uur" }
    ]
  },

  diensten: {
    titel: "Waarmee kunnen we u helpen?",
    tekst: "Ieder dak is anders. We bekijken eerst gratis wat er speelt en stellen dan de beste aanpak voor uw klus vast.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 60%",
        tekst: "Voor platte en licht hellende daken. Onder- en toplaag naadloos ingebrand, met strakke dakranden en goede afvoeren.",
        punten: ["APP of SBS, per dak gekozen", "Levensduur van 30 jaar of meer", "Isolatie direct mee te nemen"] },
      { naam: "Pannendak renovatie", foto: "img/pannendak.jpg", pos: "50% 50%",
        tekst: "Een klassiek pannendak met moderne bescherming. We vernieuwen pannen, lood en aansluitingen, zodat het dak weer jaren meekan.",
        punten: ["Nieuwe dakpannen", "Loodaansluitingen vernieuwd", "Nette nok en randen"] },
      { naam: "Zinken dakgoten", foto: "img/goten.jpg", pos: "50% 50%",
        tekst: "Stijlvolle zinken goten, deklijsten en regenpijpen op maat, voor een duurzame en efficiënte waterafvoer.",
        punten: ["Zinken deklijsten", "Hemelwaterafvoer zink, pvc of koper", "Voeglood bij gevel en schoorsteen"] },
      { naam: "Boeiboorden", foto: "img/boeiboord.jpg", pos: "50% 40%",
        tekst: "Rotte of verouderde boeidelen vervangen we door hout, kunststof of Trespa. Strak afgewerkt en weer jaren onderhoudsarm.",
        punten: ["Hout, kunststof of Trespa", "Houtrot hersteld", "Nieuwe gootjes mee te nemen"] },
      { naam: "Lichtkoepels", foto: "img/koepels.jpg", pos: "50% 60%",
        tekst: "Natuurlijk daglicht in uw woning of bedrijfspand. We plaatsen lichtkoepels en lichtstraten, waterdicht ingebouwd in het nieuwe dak.",
        punten: ["Plaatsen en vervangen", "Ook lichtstraten", "Waterdicht ingebouwd"] },
      { naam: "Inspectie en onderhoud", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Een gratis dakinspectie laat zien waar u aan toe bent. Met periodiek onderhoud voorkomt u dat kleine gebreken grote problemen worden.",
        punten: ["Inspectierapport met foto's", "Onderhoudsabonnement mogelijk", "Kleine gebreken direct hersteld"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit onze projecten, van Tiel en Ingen tot Druten, Eck en Wiel en Alphen aan de Maas.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak met zinken deklijsten", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Lichtkoepels in een nieuw dak", sub: "Lichtkoepels", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Pannendak en dakkapel", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Zinken deklijst strak in de hoek", sub: "Zinkwerk", pos: "50% 55%" },
      { foto: "img/p5.jpg", label: "Uitbouw opnieuw bedekt", sub: "Bitumen", pos: "50% 55%" }
    ]
  },

  garantie: {
    kicker: "Waarom TVM",
    titel: "Duidelijke taal, geen kleine lettertjes",
    tekst: "We werken uitsluitend met gecertificeerde producten en stemmen elk project vooraf met u af. U weet wat we doen en wat het kost, zonder extra kosten achteraf.",
    lijst: {
      titel: "Wat u van ons mag verwachten",
      punten: ["Gratis inspectie en opsporen van lekkage", "Gratis offerte, geen voorrijkosten", "Ieder project op maat", "Uitsluitend gecertificeerde producten", "Open communicatie, ook tijdens het werk"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wat een geweldig vakmanschap van vader en zoon van TVM Dakspecialist. Ze werken zeer professioneel en precies. Alles verliep keurig volgens afspraak. Het garagedak is perfect vernieuwd. Echte harde werkers!", naam: "Lisette v.d. M." },
      { tekst: "Na bijna 130 jaar was het dak van onze mooie Meiblom in Ingen hard toe aan nieuwe dakpannen. En wat een verschil! … Eerlijkheid en vakmanschap zijn voor ons de twee woorden die TVM Dakspecialist het beste omschrijven.", naam: "Brian E." },
      { tekst: "Snel contact kunnen leggen en dezelfde dag nog een inspectie. Offerte was snel gemaakt en de werkzaamheden zijn binnen zeer korte tijd en na volledige tevredenheid uitgevoerd. Beide heren (vader en zoon) zijn echte vaklui.", naam: "Jeffrey v. I." },
      { tekst: "De mannen werken hard door en stuurden meerdere foto's als update. Ze waarderen het kopje koffie en zijn prettig in de omgang.", naam: "Susan v. B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Denkt u aan een dak, dan denkt u aan TVM",
    tekst: [
      "TVM Dakspecialist uit Maurik is een betrouwbare partner voor al uw dakwerk. Of het nu gaat om een reparatie, de dakkapel of een compleet nieuw dak: we geven passend advies en pakken het netjes aan.",
      "Van particulier tot bedrijf en van nieuwbouw tot renovatie en onderhoud. Klanten kennen ons als vader en zoon die hard doorwerken, meedenken en afspraken nakomen."
    ],
    foto: "img/bus.jpg", fotoPos: "50% 60%", fotoAlt: "De bus van TVM Dakspecialist",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Snel gepland, duidelijk afgesproken.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Bij lekkage komen we zo snel mogelijk." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak, zonder voorrijkosten, en bespreken wat nodig is." },
      { naam: "Offerte op maat", tekst: "U krijgt een duidelijke offerte, zonder kleine lettertjes of kosten achteraf." },
      { naam: "Vakkundig uitgevoerd", tekst: "We werken netjes en houden u op de hoogte, ook met foto's van de voortgang." }
    ]
  },

  werkgebied: {
    titel: "Vanuit Maurik in de hele regio",
    tekst: "We werken vanuit de Betuwe in Gelderland, Utrecht en Noord-Brabant, voor particulieren en bedrijven. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Maurik", "Tiel", "Ingen", "Eck en Wiel", "Oosterhout", "Druten", "Alphen aan de Maas", "Zeist", "Utrecht", "Amersfoort", "Rotterdam"]
  },

  faq: [
    { v: "Kost een dakinspectie iets?", a: "Nee. Bij het aanvragen van een offerte is de dakinspectie gratis en rekenen we geen voorrijkosten. U zit nergens aan vast." },
    { v: "Hoe snel kunnen jullie komen bij lekkage?", a: "Bij een lekkage proberen we zo snel mogelijk ter plaatse te zijn. Soms doen we eerst een tijdelijke noodreparatie en volgt het definitieve herstel later." },
    { v: "Welke bitumen kiezen jullie?", a: "Dat hangt van uw dak af. APP-bitumen is hittebestendig, SBS is elastischer en hecht beter bij kou. We adviseren per situatie wat het beste past." },
    { v: "Bieden jullie een onderhoudscontract?", a: "Ja. Met een onderhoudsabonnement komen we periodiek langs, controleren en reinigen het dak en verhelpen kleine gebreken direct." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker. We werken voor particulieren, bedrijven en VvE's, van een schuurdak tot 450 m² bedrijfsdak." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Vraag een gratis dakinspectie aan. U zit nergens aan vast en weet daarna precies waar u aan toe bent."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er aan uw dak speelt. Foto's via WhatsApp sturen mag ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Daklekkage", "Gratis dakinspectie", "Plat dak (bitumen)", "Pannendak", "Zinkwerk of goten", "Boeiboorden", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het dak van de uitbouw lekt bij harde regen",
    belofte: "Snel reactie, altijd vrijblijvend."
  }
};

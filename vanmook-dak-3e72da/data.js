// Van Mook Dakbedekking, Made (Oosterhout). Bron: vanmookdakbedekking.nl (10-12) + Google (5,0 uit 42).
// Geen eigenaarsnaam op de eigen site (Mike alleen in reviews) -> in teksten "wij"/bedrijfsnaam. KvK staat niet op hun site.
// Stockfoto's van hun site (pixabay: oranje pannendak, kapot dak met groen net) bewust NIET gebruikt. Alle foto's eigen.
window.SITE = {
  naam: "Van Mook Dakbedekking",
  kortNaam: "Van Mook",
  plaats: "Oosterhout",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Oosterhout, Made en Breda",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 44,
  kleuren: { brand: "#123326", accent: "#2f9461" },
  telefoon: "06 28 84 06 07",
  telefoonIntl: "31628840607",
  email: "info@vanmookdakbedekking.nl",
  adres: ["Haasdijk 23", "4921 CK Made"],
  google: { score: "5,0", aantal: 42 },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag gratis dakinspectie aan",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Made voor platte daken, pannendaken, zinkwerk en dakreparaties in Oosterhout, Breda en omgeving. 10 jaar garantie op ieder dak.",

  hero: {
    badge: "Gratis inspectie binnen 24 uur",
    regels: ["Een passende aanpak", "voor uw dak."],
    tekst: "Van Mook Dakbedekking legt, vernieuwt en repareert platte daken en pannendaken in Oosterhout, Made, Breda en omgeving. Wij komen binnen 24 uur gratis bij u kijken.",
    foto: "img/hero.jpg", fotoPos: "45% 35%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 30%",
    fotoAlt: "Dakdekker van Van Mook Dakbedekking met een rol bitumen op de schouder",
    donker: true,
    punten: ["10 jaar garantie", "Geen voorrijkosten", "Meer dan 10 jaar ervaring"]
  },

  marquee: ["Platte daken", "Bitumen", "Pannendaken", "Zinkwerk", "Dakgoten", "Dakisolatie", "Groene daken", "Schoorstenen", "Stormschade", "Dakreparaties"],

  spoed: {
    titel: "Lekkage of stormschade? Wij helpen u snel.",
    tekst: "Bij een lekkend dak of stormschade wilt u niet lang wachten. Bel ons direct, of stuur een foto van de schade via WhatsApp.",
    knop: "Bel 06 28 84 06 07"
  },

  intro: {
    kicker: "Van Mook Dakbedekking",
    tekst: "Wij zijn een team van gediplomeerde dak- en zinkwerkers uit Made. Al meer dan tien jaar werken wij aan daken van particulieren, aannemers en VvE's, van nieuwbouw tot renovatie.",
    stats: [
      { getal: "10 jaar", label: "Garantie op ieder dak" },
      { getal: "24 uur", label: "Gratis dakinspectie" },
      { getal: "1 dag", label: "Reactie binnen 1 werkdag" },
      { getal: "€ 0", label: "Geen voorrijkosten" }
    ]
  },

  diensten: {
    titel: "Uw dak is ons vak",
    tekst: "Plat of hellend, groot of klein. Wij bekijken eerst gratis uw dak en vertellen u eerlijk wat er nodig is.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Wij zijn gespecialiseerd in bitumineuze dakbedekking: voor platte daken vaak de beste oplossing. Strak gelegd en jarenlang waterdicht.",
        punten: ["Bitumen dakbedekking", "Renovatie en nieuwbouw", "Aanbouw, garage en schuur"] },
      { naam: "Dakreparaties", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Vocht dat blijft staan maakt een lekkage alleen maar erger. Wij sporen het lek op en repareren het, voordat er meer schade ontstaat.",
        punten: ["Lekkage opsporen", "Snel ter plaatse", "Hulp bij noodreparaties"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 45%",
        tekst: "Door weer en slijtage kan een pannendak gaan lekken. Wij repareren waar het kan en vernieuwen het dak als dat verstandiger is.",
        punten: ["Nokvorsten renoveren", "Pannen vervangen", "Compleet nieuw pannendak"] },
      { naam: "Zinkwerk en dakgoten", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinkwerk vraagt specialistische kennis. Wij renoveren en plaatsen dakgoten en hemelwaterafvoeren, vakkundig gesoldeerd.",
        punten: ["Zinken bakgoten", "Hemelwaterafvoeren", "Zinken erkers en dakranden"] },
      { naam: "Isoleren en groene daken", foto: "img/branden.jpg", pos: "50% 50%",
        tekst: "Vervangt u uw platte dak? Dan is dat hét moment om te isoleren. Lagere energiekosten en meer wooncomfort. Ook een groen dak is mogelijk.",
        punten: ["Plat dak isoleren", "Groene daken", "Gratis duurzaamheidscheck"] },
      { naam: "Stormschade en schoorstenen", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Stormschade is vervelend, daarom helpen wij u zo snel mogelijk. Ook een schoorsteen die niet meer nodig is, halen wij weg.",
        punten: ["Snel bij stormschade", "Schoorsteen verwijderen", "Dak weer waterdicht"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk", navNaam: "Ons werk",
    titel: "Daken die er weer jaren tegen kunnen",
    tekst: "Een greep uit ons eigen werk in Made, Oosterhout en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Plat dak vernieuwd met bitumen", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Pannendak met nieuwe zinken goot", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Renovatie zinken bakgoot", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Lichtkoepels strak ingewerkt", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Nieuw dak op een aanbouw", sub: "Aanbouw", pos: "50% 50%" }
    ]
  },

  garantie: {
    jaren: [{ jaar: "10 jaar", tekst: "garantie op ieder dak, op materiaal en uitvoering" }],
    kicker: "Wat wij bieden",
    titel: "10 jaar garantie op ieder dak",
    tekst: "Wij werken uitsluitend met kwaliteitsproducten die zich in de praktijk hebben bewezen. Daarom geven wij met een gerust hart 10 jaar garantie. Gaat er toch iets mis door materiaal of uitvoering, dan lossen wij het snel en kosteloos op.",
    lijst: {
      titel: "Waarom Van Mook",
      punten: ["Gratis dakinspectie binnen 24 uur", "Geen voorrijkosten", "Scherpe, eerlijke prijzen", "Gediplomeerde dak- en zinkwerkers", "Voor particulieren, aannemers en VvE's"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ik ben heel spaarzaam in reviews plaatsen, maar dit bedrijf verdient een podium en dikke complimenten. Ons complete dak is gerenoveerd door Van Mook Dakbedekking. … Veel mensen uit de buurt hebben complimenten gemaakt over het nieuwe dak.", naam: "Kaarina S." },
      { tekst: "Nadat onze regengoot langdurig had gelekt en meerdere bedrijven het probleem niet konden verhelpen, heeft Mike de volledige regengoot vervangen. Sindsdien is de lekkage eindelijk opgelost.", naam: "Inge H." },
      { tekst: "Vanaf het begin werd er goed meegedacht om alles zo netjes mogelijk op te lossen. … Daarnaast is er netjes gewerkt en hebben ze na afloop alles keurig opgeruimd en schoon achtergelaten.", naam: "Michael E." },
      { tekst: "Mike en Maikel hebben bij ons onlangs 3 platte daken vernieuwd waarvan 2 geïsoleerd. Vanaf het begin is er vakkundig mee gedacht over de mogelijkheden.", naam: "Kevin" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekkers uit Made, met oog voor detail",
    tekst: [
      "Al meer dan tien jaar zijn wij actief als dakdekker. In die tijd hebben we veel ervaring opgebouwd, van nieuwbouw tot renovatie en van platte daken tot pannendaken.",
      "Elk project zien wij als een kans om kwaliteit te leveren. Wij komen eerst kijken, leggen helder uit wat er moet gebeuren en ruimen na afloop alles netjes op. Klanttevredenheid, veiligheid en degelijk werk staan altijd voorop."
    ],
    foto: "img/wagen.jpg", fotoPos: "64% 50%", fotoAlt: "De groene bedrijfsbus van Van Mook Dakbedekking",
    knop: "Bel of app ons gerust"
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "Helder en zonder verrassingen.",
    stappen: [
      { naam: "Contact", tekst: "U belt, appt of vult het formulier in. Binnen 1 werkdag hoort u van ons." },
      { naam: "Gratis inspectie", tekst: "Binnen 24 uur komen we kijken, zonder voorrijkosten." },
      { naam: "Duidelijke offerte", tekst: "U krijgt een passend voorstel tegen een eerlijke prijs." },
      { naam: "Vakwerk", tekst: "Wij voeren het werk netjes uit, met 10 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "Made, Oosterhout en omgeving",
    tekst: "Vanuit Made werken wij in de hele regio, voor particulieren, aannemers en VvE's.",
    plaatsen: ["Made", "Oosterhout", "Breda", "Tilburg", "Rijen", "Dongen", "Raamsdonkveer", "Geertruidenberg"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. Wij komen binnen 24 uur gratis en vrijblijvend bij u langs, zonder voorrijkosten. Daarna weet u precies hoe uw dak ervoor staat." },
    { v: "Geven jullie garantie op daken?", a: "Ja, wij geven 10 jaar garantie op ieder dak. Gaat er in die periode iets mis door materiaal of uitvoering, dan lossen wij het snel en kosteloos op." },
    { v: "Hoe lang gaat dakbedekking mee?", a: "Gemiddeld 20 tot 40 jaar, afhankelijk van materiaal en aanleg. Bitumen daken gaan meestal zo'n 20 tot 25 jaar mee. Goed onderhoud verlengt de levensduur flink." },
    { v: "Wat vergoedt de verzekering bij stormschade?", a: "De opstalverzekering vergoedt meestal schade door storm, brand, bliksem of hevige regen, maar niet door slijtage of achterstallig onderhoud. Meld de schade direct en maak foto's. Check altijd uw polis." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Weet u niet wat uw dak nodig heeft?",
    tekst: "Wij komen binnen 24 uur gratis kijken en vertellen u eerlijk wat er moet gebeuren."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er met uw dak aan de hand is. Een foto via WhatsApp mag ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage of stormschade", "Plat dak", "Pannendak", "Zinkwerk / dakgoten", "Isoleren", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het garagedak lekt na een flinke regenbui",
    belofte: "Reactie binnen 1 werkdag, altijd vrijblijvend."
  }
};

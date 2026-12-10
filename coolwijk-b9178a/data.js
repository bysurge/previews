// Coolwijk Onderhoud, Barneveld. Bron: coolwijkonderhoud.nl (10-12) + Google (4,9 uit 49). Zie content.md.
// Alleen eigen foto's van hun site (geen illustraties/AI-beelden van hun site gebruikt). Aanspreekvorm "u", zoals op hun site.
window.SITE = {
  naam: "Coolwijk Onderhoud",
  kortNaam: "Coolwijk",
  plaats: "Barneveld",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Barneveld en regio Utrecht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#14213d", accent: "#f2b705" },
  telefoon: "06 8216 8030",
  telefoonIntl: "31682168030",
  email: "info@coolwijkonderhoud.nl",
  adres: ["Baron van Nagellstraat 136", "3771 LL Barneveld"],
  kvk: "82577625",
  google: { score: "4,9", aantal: "49" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie aanvragen",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker vanuit Barneveld voor platte en hellende daken in de regio Utrecht en Midden-Nederland. Gratis dakinspectie, 24/7 bereikbaar bij spoed.",

  hero: {
    regels: ["Dak lek of versleten?", "Wij maken het goed."],
    tekst: "Ervaren, gecertificeerde dakdekkers uit Barneveld voor platte en hellende daken. We komen gratis kijken en vertellen eerlijk wat nu moet en wat kan wachten.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Pannendak van een rijtjeswoning in Barneveld van bovenaf, met de ladderlift van Coolwijk Onderhoud",
    donker: true,
    punten: ["Gratis dakinspectie", "Tot 10 jaar garantie", "24/7 bij spoed"]
  },

  marquee: ["Daklekkage", "Dakrenovatie", "Platte daken", "Dakpannen", "Nokvorsten", "Schoorsteen", "Lood en zink", "Dakgoten", "Dakisolatie", "Stormschade", "Vogelwering"],

  spoed: {
    titel: "Daklekkage of stormschade?",
    tekst: "Bel ons dag en nacht. Bij daklekkage proberen we nog dezelfde dag te komen en maken we uw dak eerst weer dicht.",
    knop: "Bel 06 8216 8030"
  },

  intro: {
    kicker: "Coolwijk Onderhoud",
    tekst: "Geen verrassingen achteraf. U weet vooraf wat er aan uw dak moet gebeuren, wat het kost en hoe lang het duurt. Onze eigen dakdekkers komen in de Coolwijk-bus, met de ladderlift en alles wat nodig is om veilig en snel te werken.",
    stats: [
      { getal: "24/7", label: "Bereikbaar bij spoed" },
      { getal: "10 jaar", label: "Garantie op renovatie, tot" },
      { getal: "1-3 dagen", label: "Meestal op uw dak" },
      { getal: "4,9", label: "Op Google, 49 reviews" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Plat of hellend, een snelle reparatie of een complete renovatie. Twijfelt u? We komen eerst gratis kijken.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Daklekkage repareren", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "We zoeken waar het water echt binnenkomt en maken het dicht. Bij daklekkage proberen we dezelfde dag te komen.",
        punten: ["Oorzaak opsporen", "Lood en aansluitingen", "Stormschade"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 40%",
        tekst: "Is het dak op? Dan pakken we het in één keer goed aan. Een renovatie duurt meestal 3 tot 5 werkdagen.",
        punten: ["Nieuwe latten en folie", "Nieuwe dakpannen", "Tot 10 jaar garantie"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Water dat blijft staan of naden die loslaten? Nieuwe dakbedekking die er weer jaren tegen kan.",
        punten: ["Bitumen", "Overlagen of vervangen", "Met isolatie"] },
      { naam: "Dakpannen vervangen", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Gebroken of verschoven dakpannen laten regen en wind onder uw dak. Hoe eerder dat dicht is, hoe beter.",
        punten: ["Losse of kapotte pannen", "Hele dakvlakken", "Strak in lijn"] },
      { naam: "Nokvorsten en dakgoten", foto: "img/nokvorst.jpg", pos: "50% 50%",
        tekst: "Losse nokvorsten opnieuw vastgezet en lekkende goten hersteld of vernieuwd, met lood en zink dat weer jaren meegaat.",
        punten: ["Nokvorsten renoveren", "Dakgoot reparatie", "Lood- en zinkwerk"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Isoleren aan de binnen- of buitenzijde, het liefst meteen bij een nieuw dak. Zo blijft de warmte binnen.",
        punten: ["Binnen- of buitenzijde", "Plat en hellend", "Samen met renovatie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Opgeleverd werk",
    titel: "Daken in Barneveld en de regio",
    tekst: "Een greep uit het werk van onze dakdekkers.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuw rood pannendak op een vrijstaande woning", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Ladderlift en steiger staan klaar", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Strak opgeleverd pannendak", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Vogelwering onder de pannen", sub: "Vogelwering", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "De Coolwijk-bus voor de deur", sub: "Onderweg", pos: "50% 60%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Tot 10 jaar garantie",
    tekst: "Tot 10 jaar garantie op renovatiewerk, afhankelijk van het soort werk, plus de fabrieksgarantie op de materialen. Het oude materiaal nemen we mee.",
    lijst: {
      titel: "Dit mag u van ons verwachten",
      punten: ["Gratis dakinspectie, geen voorrijkosten", "Binnen 24 uur contact na uw aanvraag", "Duidelijke offerte zonder verborgen kosten", "Ervaren, gecertificeerde dakdekkers", "Elke dag netjes opgeruimd", "24/7 bereikbaar bij daklekkage en stormschade"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Topservice van Coolwijk! Onze schoorsteenlekkage is snel en vakkundig verholpen … Omdat ze zo scherp meekeken, ontdekten en repareerden ze ook direct een lekkage aan de dakgoot.", naam: "Niels S." },
      { tekst: "Klaar in 1/2 dag. En alles keurig opgeruimd. 5 man sterk en gewoon doorgaan.", naam: "Richard V." },
      { tekst: "Toen ik dit bedrijf belde, reageerde ze zeer vlot, kwamen vlot kijken en de dag van reparatie was zeer goed. Personeel zeer beleefd … werken zeer zorgvuldig en super netjes.", naam: "Charles d. G." },
      { tekst: "Vooraf snelle reactie en is afspraken goed nagekomen, communicatie vooraf was goed en een super service, heel klantgericht. Een aanrader.", naam: "Indy K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Wie er bij u op het dak staat",
    tekst: [
      "Op uw dak staan onze eigen dakdekkers: ervaren en gecertificeerd, met het gereedschap en de ladderlift om het werk veilig en snel te doen. U herkent ze aan de Coolwijk-bus en de werkkleding met ons logo.",
      "We werken aan platte en hellende daken, van woningen in de wijk tot vrijstaande huizen. Een losse dakpan, een lekkende goot of een dak dat helemaal opnieuw moet: het begint altijd met kijken wat er echt aan de hand is."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekkers van Coolwijk Onderhoud aan het werk op een pannendak",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "In vier stappen van aanvraag tot oplevering.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "Binnen 24 uur contact. Meestal staan we binnen 1 tot 3 werkdagen op uw dak, zonder voorrijkosten." },
      { naam: "Advies en offerte", tekst: "We leggen uit wat nodig is en wat nog kan wachten. U krijgt een duidelijke offerte, vrijblijvend." },
      { naam: "Uitvoering", tekst: "Onze eigen dakdekkers gaan aan de slag. Een renovatie duurt meestal 3 tot 5 werkdagen." },
      { naam: "Oplevering met garantie", tekst: "Tot 10 jaar garantie op renovatiewerk. Het oude materiaal nemen we mee." }
    ]
  },

  werkgebied: {
    titel: "Barneveld en Midden-Nederland",
    tekst: "Vanuit Barneveld werken we in de regio Utrecht en Midden-Nederland, onder andere in:",
    plaatsen: ["Barneveld", "Ede", "Veenendaal", "Amersfoort", "Nijkerk", "Voorthuizen", "Lunteren", "Leusden", "Wageningen", "Scherpenzeel", "Putten", "Utrecht", "Zeist", "De Bilt", "Nieuwegein", "Houten", "Woudenberg", "Ermelo", "Harderwijk", "Bunschoten-Spakenburg", "Bennekom", "Baarn"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. Een dakdekker komt gratis kijken, zonder voorrijkosten. De inspectie en de offerte zijn vrijblijvend." },
    { v: "Hoe snel kunt u komen kijken?", a: "Meestal binnen 1 tot 3 werkdagen. Bij een daklekkage proberen we nog dezelfde dag te komen." },
    { v: "Wat doe ik bij daklekkage of stormschade?", a: "Bel 06 8216 8030. Bij daklekkage en stormschade zijn we 24/7 bereikbaar." },
    { v: "Hoeveel garantie krijg ik?", a: "Tot 10 jaar garantie op renovatiewerk, afhankelijk van het soort werk, plus de fabrieksgarantie op de materialen." },
    { v: "Hoe lang duurt een dakrenovatie?", a: "Meestal 3 tot 5 werkdagen. Na de inspectie hoort u wat dat voor uw dak betekent." },
    { v: "Wanneer hoor ik iets na mijn aanvraag?", a: "Binnen 24 uur nemen we contact met u op om een afspraak te maken." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw dak?",
    tekst: "We komen gratis kijken en vertellen eerlijk wat nu moet en wat kan wachten."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er aan de hand is. We bellen u binnen 24 uur terug en plannen een moment dat u past. Een foto via WhatsApp mag ook.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Dakrenovatie", "Plat dak", "Dakpannen", "Schoorsteen", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er zit een vochtplek op het plafond onder de dakkapel",
    belofte: "Inspectie en offerte vrijblijvend. Geen voorrijkosten."
  }
};

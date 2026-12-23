// Onderhoudsbedrijf van Esch ('s-Hertogenbosch). Bron: onderhoudsbedrijf-vanesch.nl (23-12) + Google (4,5 / 53).
// Alleen foto's van hun Google-profiel: op hun eigen site staan uitsluitend stockfoto's (Shutterstock).
window.SITE = {
  naam: "Onderhoudsbedrijf van Esch",
  kortNaam: "Van Esch",
  plaats: "'s-Hertogenbosch",
  vak: "Dakdekker",
  titelExtra: "Dakwerk en onderhoud uit Den Bosch",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 48,
  kleuren: { brand: "#262321", accent: "#f28c1e", ink: "#211e1c", bg: "#f6f4f1", paper: "#fdfcfa", sand: "#ebe6df", line: "#ddd6cc", muted: "#69625b" },
  telefoon: "06 31 91 99 10",
  telefoonIntl: "31631919910",
  telBel: "+31631919910",
  telefoon2: "073 203 22 16",
  email: "onderhoudsbedrijfvanesch@gmail.com",
  adres: ["Molenbeekstraat 24", "5215 BH 's-Hertogenbosch"],
  google: { score: "4,5", aantal: "53" },
  navCta: "Gratis dakcontrole",
  ctaTekst: "Gratis dakcontrole",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Onderhoudsbedrijf van Esch uit Den Bosch: platte daken, nokvorsten en schoorstenen, en ook schilder- en stucwerk.",

  hero: { donker: true,
    regels: ["Uw dak weer", "in orde."],
    tekst: "Onderhoudsbedrijf van Esch uit Den Bosch repareert, vernieuwt en onderhoudt daken. Van bitumen dakbedekking tot nokvorsten en schoorsteen.",
    foto: "img/top.jpg", fotoMobiel: "img/rollen.jpg", fotoPos: "50% 40%", fotoPosMobiel: "50% 40%",
    fotoAlt: "Plat dak met nieuwe bitumen dakbedekking",
    punten: ["Ruim 34 jaar actief", "Gratis dakcontrole", "Vrijblijvende offerte"]
  },

  marquee: ["Platte daken", "Bitumen dakbedekking", "Nokvorsten", "Schoorstenen", "Dakinspectie", "Gratis dakcontrole", "Schilderwerk", "Stucwerk"],

  spoed: {
    titel: "Lekkage of schade aan uw dak?",
    tekst: "Wacht niet te lang, dan blijft de schade beperkt. Bel of stuur een foto."
  },

  intro: {
    kicker: "Dakwerk uit Den Bosch",
    tekst: "Een dak krijgt vaak pas aandacht als het lekt. Zonde, want met een controle op tijd voorkomt u veel schade. We komen graag bij u langs om te kijken hoe uw dak erbij ligt."
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Repareren als het kan, vernieuwen als het moet.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/ploeg.jpg", pos: "50% 50%",
        tekst: "We leggen nieuwe bitumen dakbedekking en renoveren of repareren het dak dat er al ligt.",
        punten: ["Nieuw aanleggen", "Renoveren", "Repareren"] },
      { naam: "Nokvorsten", foto: "img/doorvoer.jpg", pos: "50% 90%",
        tekst: "Losse of gescheurde nokvorsten geven lekkage en verschoven pannen. We zetten ze opnieuw vast met Flemix, een mortel die meebeweegt met het weer.",
        punten: ["Vastzetten en vernieuwen", "Flexibele dakmortel"] },
      { naam: "Schoorstenen", foto: "img/brander.jpg", pos: "50% 45%",
        tekst: "Wind en weer laten voegen afbrokkelen, en dan kan het gaan lekken. We herstellen en renoveren uw schoorsteen op het dak.",
        punten: ["Onderhoud", "Reparatie", "Renovatie"] },
      { naam: "Dakcontrole", foto: "img/rand.jpg", pos: "50% 40%", soort: "Gratis dakcontrole",
        tekst: "We komen gratis langs om uw dak te controleren op scheuren, losse randen, mos en andere zwakke plekken.",
        punten: ["Gratis", "Bij u langs", "Eerlijk advies"], knop: "Controle aanvragen" }
    ],
    meer: [
      { naam: "Schilderwerk", tekst: "Onze schilders verzorgen ook uw schilderwerk, bijvoorbeeld nadat een muur gestuct is." },
      { naam: "Stucwerk", tekst: "Muur opfrissen? Onze stukadoors maken hem mooi glad, klaar om te behangen of te verven." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Zo ziet dat eruit",
    tekst: "Foto's van onze eigen klussen op platte daken.",
    items: [
      { foto: "img/rollen.jpg", label: "Nieuwe dakbedekking", sub: "Tijdens het werk", pos: "50% 35%" },
      { foto: "img/dak.jpg", label: "Plat dak met rookkanaal", sub: "Bitumen dakbedekking", pos: "50% 40%" },
      { foto: "img/rand.jpg", label: "Dakrand", sub: "Hoek en opstand", pos: "50% 45%" },
      { foto: "img/doorvoer.jpg", label: "Dakdoorvoer", sub: "Netjes ingewerkt", pos: "50% 45%" },
      { foto: "img/brander.jpg", label: "Groot plat dak", sub: "Met lichtkoepels en rookkanaal", pos: "50% 55%" }
    ]
  },

  garantie: {
    kicker: "Zelf een oogje houden", navNaam: "Dakcheck",
    titel: "Kijk twee keer per jaar naar uw dak",
    tekst: "Het voorjaar en het najaar zijn de beste momenten. Bitumen wordt zacht als het warm is en juist hard als het koud is, en dat vraagt veel van een dak. Ziet u iets wat niet klopt? Dan komen we vrijblijvend langs voor een offerte.",
    lijst: {
      titel: "Let hier op",
      punten: ["Scheuren in de dakbedekking", "Randen die loslaten", "Plassen water op het dak", "Mos of vuil dat zich ophoopt", "Vochtplekken of een lek binnen"]
    }
  },

  werkwijze: {
    titel: "Van eerste appje tot droog dak",
    tekst: "Korte lijnen en duidelijke afspraken.",
    foto: "img/dak.jpg", fotoAlt: "Plat dak met nieuwe dakbedekking", fotoPos: "50% 40%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "We komen kijken", tekst: "We controleren uw dak en vertellen wat er nodig is." },
      { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte." },
      { naam: "Aan het werk", tekst: "Na uw akkoord plannen we het werk in en maken we uw dak in orde." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Danny en zijn mannen hebben mijn twee platte daken van isolatie en bitumen voorzien. Dit zijn efficient werkende professionals die helder communiceren en degelijk werk leveren voor een eerlijke prijs.", naam: "Hans V." },
      { tekst: "Bitumendak gedaan bij ons en tot zover erg blij mee. Komen professioneel over en konden binnen een redelijk tijdsbestek het dak komen maken. … goede afspraken, alles optijd en alles zoals afgesproken.", naam: "Jeroen van L." },
      { tekst: "Firma van Esch heeft ons dak voorzien van nieuw bitumen. Heel erg snel en professioneel gereageerd en uitermate keurig uitgevoerd. Zeer tevreden over het resultaat en een nette prijs aangeboden.", naam: "Mascha K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Al ruim 34 jaar aan het werk",
    rol: "Onderhoudsbedrijf van Esch, 's-Hertogenbosch",
    tekst: [
      "Onderhoudsbedrijf van Esch is een bekend onderhoudsbedrijf uit Den Bosch. Platte daken, nokvorsten en schoorstenen zijn ons dagelijks werk.",
      "We werken met een vakbekwaam team. Moet er na het dakwerk ook geschilderd of gestuct worden? Dat doen we ook."
    ],
    foto: "img/ploeg.jpg", fotoPos: "22% 50%", fotoAlt: "Twee dakdekkers van Van Esch op een plat dak",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Is de dakcontrole echt gratis?", a: "Ja. We komen bij u langs om uw dak te controleren. Vraag hem aan via het formulier, of stuur een appje." },
    { v: "Hoe vaak moet ik mijn platte dak nakijken?", a: "Ongeveer twee keer per jaar, het liefst in het voorjaar en het najaar." },
    { v: "Waarom gebruiken jullie geen cement voor nokvorsten?", a: "Cement kan na verloop van tijd scheuren of afbrokkelen. Flemix dakmortel zet uit en krimpt mee met het weer." },
    { v: "Is een offerte vrijblijvend?", a: "Ja, we komen vrijblijvend langs voor een offerte." }
  ],

  band: { foto: "img/dak.jpg", fotoPos: "50% 30%", titel: "Weten hoe uw dak erbij ligt?", tekst: "Vraag een gratis dakcontrole aan. Bellen of appen mag ook." },

  contact: {
    titel: "Gratis dakcontrole of offerte",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    formTitel: "Aanvraag",
    onderwerpen: ["Gratis dakcontrole", "Platte daken", "Nokvorsten", "Schoorstenen", "Schilderwerk", "Stucwerk"],
    voorbeeld: "Bijvoorbeeld: plat dak van de garage laten nakijken",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

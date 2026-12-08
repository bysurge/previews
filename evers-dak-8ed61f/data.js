// Evers Dak & Geveltechniek (Zevenaar). Bron: eversdak-geveltechniek.nl (8-12) + Google (4,8 / 38). Zie content.md.
// Foto's: eigen projectfoto's van hun site (team in Evers-kleding, platte daken) + Google-profiel.
// Stock van hun site (dakdekkers met helm/geruite blouse, silhouet, Keralit-folderfoto) bewust NIET gebruikt.
window.SITE = {
  naam: "Evers Dak & Geveltechniek",
  kortNaam: "Evers Dak & Geveltechniek",
  plaats: "Zevenaar",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zevenaar en de regio Arnhem",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-op-foto.png",
  logoHoogte: 38,
  kleuren: { brand: "#17121a", accent: "#d81b62" },
  telefoon: "06 45 37 67 67",
  telefoonIntl: "31645376767",
  telBel: "+31645376767",
  email: "evolvedgroup.bv@gmail.com",
  adres: ["Edisonstraat 36B", "6902 PK Zevenaar"],
  kvk: "60599642",
  google: { score: "4,8", aantal: "38" },
  navCta: "Vrijblijvende offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Allround dakdekkersbedrijf uit Zevenaar, gespecialiseerd in platte daken. Dakbedekking, renovatie, isolatie, zinkwerk en Keralit-gevelbekleding in de regio Arnhem. 10 jaar garantie.",

  hero: {
    regels: ["Platte daken,", "strak en", "waterdicht."],
    tekst: "Evers Dak & Geveltechniek is een allround dakdekkersbedrijf uit Zevenaar. Voor nieuwbouw, renovatie en onderhoud, met KOMO-gecertificeerde materialen en gediplomeerde vakmensen.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 60%",
    fotoAlt: "Nieuw plat dak met lichtkoepel, gelegd door Evers Dak & Geveltechniek",
    donker: true,
    punten: ["10 jaar garantie", "KOMO-gecertificeerde materialen", "Gediplomeerde vakmensen"]
  },

  marquee: ["Dakbedekking", "Plat dak", "Dakrenovatie", "Dakisolatie", "Daklekkage", "Dakleer", "Zinkwerk", "Keralit gevelbekleding", "Nieuwbouw", "Onderhoud"],

  spoed: {
    titel: "Lekkage in je dak? We staan voor je klaar.",
    tekst: "Bij een lekkage is snel handelen belangrijk. Zo blijft de schade beperkt. Bel of app ons en we komen kijken.",
    knop: "Bel 06 45 37 67 67"
  },

  intro: {
    kicker: "Over Evers",
    tekst: "Eerst samen het probleem bekijken, onder het genot van een bak koffie. Daarna zoeken we de juiste oplossing en krijg je een duidelijke offerte vooraf. Zo kom je nooit voor verrassingen te staan.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "38", tel: 38, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op ons werk" },
      { getal: "10+ jaar", label: "Werkervaring" }
    ]
  },

  diensten: {
    titel: "Alles voor je dak",
    tekst: "Voor particulieren en bedrijven. Van een reparatie tot een compleet nieuw plat dak, met bestekken en tekeningen als dat nodig is.",
    items: [
      { naam: "Dakbedekking", foto: "img/dakbedekking.jpg", pos: "50% 50%",
        tekst: "Een goede dakbedekking beschermt je woning tegen weer en wind. Lekkage of schade? We repareren het snel, zodat de schade beperkt blijft.",
        punten: ["Nieuw dakleer", "Reparatie bij lekkage", "Platte daken"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Is de dakbedekking verouderd of na een storm flink beschadigd? Dan is renoveren een slimme investering. We vernieuwen het dak vakkundig.",
        punten: ["Bij ouderdom of stormschade", "Geheel of gedeeltelijk", "Nieuwbouw en renovatie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Dakisolatie werkt als een deken: kou en warmte blijven buiten. Je bespaart op energie en verbetert het energielabel van je woning.",
        punten: ["Lagere energiekosten", "Beter energielabel", "Meer wooncomfort"] },
      { naam: "Keralit montage", foto: "img/gevel.jpg", pos: "60% 50%",
        tekst: "Kunststof gevelbekleding van Keralit is onderhoudsarm en hoeft nooit meer geschilderd te worden. Duurzaam en goed recyclebaar.",
        punten: ["Onderhoudsarm", "Nooit meer schilderen", "Renovatie en nieuwbouw"] },
      { naam: "Zinkwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zink voor dakranden, dakgoten en erkers met soldeerwerk. We werken onder meer met Titaan, Nova, Qwartz en gepatineerd zink.",
        punten: ["Dakranden en dakgoten", "Erkers en soldeerwerk", "100% recyclebaar"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Vakwerk in beeld",
    tekst: "Een greep uit onze platte daken in de regio.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakbedekking op een uitbouw", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Platte daken van garage en aanbouw", sub: "Dakbedekking", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strak afgewerkte dakrand", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Nieuw plat dak met dakdoorvoer", sub: "Dakrenovatie", pos: "50% 55%" },
      { foto: "img/nick.jpg", label: "Dakbedekking vakkundig gebrand", sub: "Aan het werk", pos: "50% 40%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, van de eerste kop koffie tot de oplevering.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Evers Dak & Geveltechniek aan het werk op een dak",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons. We plannen snel een afspraak." },
      { naam: "Samen kijken", tekst: "We bekijken het probleem samen en geven eerlijk advies." },
      { naam: "Offerte vooraf", tekst: "Je krijgt een uitgebreide offerte op maat, zonder verrassingen." },
      { naam: "Vakwerk met garantie", tekst: "Gediplomeerde vakmensen, netjes opgeleverd, 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Klasse bedrijf! Rekent een eerlijke prijs en levert top werk. … Ze werken netjes en hebben onze daken goed en professioneel voorzien van nieuw dakleer.", naam: "T. Aarsen" },
      { tekst: "We hebben een deel van ons (platte) dak laten vervangen en een aantal reparaties laten uitvoeren. Je krijgt een goed advies waarbij gekeken wordt wat op dat moment nodig is. … Heel tevreden!", naam: "Rianne S." },
      { tekst: "We hebben een top dak gekregen, strak afgewerkt. Ze hebben met ons meegedacht en hebben onverwachte problemen opgelost!", naam: "Monique H." },
      { tekst: "Dak van erker laten isoleren en opnieuw bekleed. Goed werk geleverd, heel precies en netjes. … Een aanrader voor regio Zevenaar.", naam: "Ans B." }
    ]
  },

  over: {
    kicker: "Wie is Evers", navNaam: "Over ons",
    titel: "Een jonge zaak met vele jaren ervaring",
    tekst: [
      "Evers Dak & Geveltechniek is een groeiende, jonge onderneming met meer dan 10 jaar werkervaring. We richten ons vooral op dakbedekking voor platte daken.",
      "We werken met KOMO-gecertificeerde materialen en uitsluitend met gediplomeerde vakmensen. Particulieren en bedrijven kunnen bij ons terecht voor deskundig advies en een offerte op maat."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van Evers Dak & Geveltechniek aan het werk",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Hoeveel garantie krijg ik?", a: "We geven 10 jaar garantie op ons werk." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja. Bedrijven en particulieren kunnen bij ons terecht, ook voor een offerte op basis van aangeleverde bestekken en tekeningen." },
    { v: "Met welke materialen werken jullie?", a: "We werken met KOMO-gecertificeerde materialen en uitsluitend met gediplomeerde vakmensen." },
    { v: "In welke regio werken jullie?", a: "Vanuit Zevenaar werken we in de regio Arnhem." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een nieuw plat dak?",
    tekst: "Neem contact op voor een vrijblijvende offerte. We bekijken samen wat je dak nodig heeft."
  },

  contact: {
    titel: "Vrijblijvende offerte",
    tekst: "Vertel kort wat er aan je dak speelt. We nemen snel contact met je op.",
    onderwerpen: ["Daklekkage", "Dakbedekking", "Dakrenovatie", "Dakisolatie", "Keralit gevelbekleding", "Zinkwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de dakrand",
    belofte: "We nemen zo snel mogelijk contact met je op."
  }
};

// Vos Dakprojecten, Doetinchem (eigenaar Jeffrey Vos). Bron: vosdakprojecten.nl (10-12) + Google (5,0 uit 41).
// Hun eigen site noemt "4.9/5 | 50+ reviews": strijdig met Google, dus alleen het Google-cijfer getoond.
// Alle foto's eigen (professionele fotoshoot op hun site + Google-profiel). Garantie zonder jaartal (hangt bij hen af van het werk).
window.SITE = {
  naam: "Vos Dakprojecten",
  kortNaam: "Vos Dakprojecten",
  plaats: "Doetinchem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Doetinchem en de Achterhoek",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo.svg",
  logoOpFoto: "img/logo.svg",
  logoHoogte: 30,
  kleuren: { brand: "#1e1e1e", accent: "#e8692a" },
  telefoon: "06 25 12 16 19",
  telefoonIntl: "31625121619",
  email: "info@vosdakprojecten.nl",
  adres: ["Bezelhorstweg 102", "7009 NE Doetinchem"],
  google: { score: "5,0", aantal: 41 },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag gratis dakinspectie aan",
  waTekst: "Stuur Jeffrey een foto",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Doetinchem voor platte daken, pannendaken, dakrenovatie en zinkwerk in de hele Achterhoek. Jeffrey komt zelf langs.",

  hero: {
    badge: "Meer dan 15 jaar dakvakmanschap",
    regels: ["Strak dakwerk.", "Eerlijke prijs."],
    tekst: "Vos Dakprojecten repareert, renoveert en isoleert platte daken en pannendaken in Doetinchem en de hele Achterhoek. Eigenaar Jeffrey Vos komt zelf bij u langs en denkt met u mee.",
    foto: "img/hero.jpg", fotoPos: "60% 40%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "45% 40%",
    fotoAlt: "Jeffrey Vos met een rol dakbedekking op zijn schouder",
    donker: true,
    punten: ["15+ jaar ervaring", "Gratis dakinspectie", "Afspraak is afspraak"]
  },

  marquee: ["Plat dak", "Bitumen", "EPDM", "Pannendaken", "Dakrenovatie", "Dakisolatie", "Zinkwerk", "Schoorstenen", "Nokvorsten", "Daklekkage", "Nieuwbouw daken"],

  spoed: {
    titel: "Lekkage? Wij zijn er zo snel mogelijk.",
    tekst: "Bij een acute lekkage kijken we samen wat de snelste oplossing is, om verdere schade te voorkomen. Bel direct of stuur een foto via WhatsApp.",
    knop: "Bel 06 25 12 16 19"
  },

  intro: {
    kicker: "Vos Dakprojecten",
    tekst: "Geen loze beloftes, maar strak werk en eerlijke prijzen. Al meer dan 15 jaar werkt Jeffrey Vos met zijn team aan daken van particulieren en bedrijven in de Achterhoek.",
    stats: [
      { getal: "15+", label: "Jaar ervaring als dakdekker" },
      { getal: "Gratis", label: "Dakinspectie en offerte" },
      { getal: "2-5", label: "Werkdagen voor een gemiddeld dakproject" },
      { getal: "2025", label: "Top Score op Dakdekkersgids.nl" }
    ]
  },

  diensten: {
    titel: "Voor al uw dakprojecten",
    tekst: "Van een kapotte dakpan tot een compleet nieuw dak, voor woningen en bedrijfspanden. Wij beginnen altijd met een grondige inspectie en een heldere offerte vooraf.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Plat dak", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Scheuren, blazen of lekkage in uw platte dak? Wij repareren gericht of vervangen de dakbedekking, met bitumen of EPDM.",
        punten: ["Bitumen en EPDM", "Reparatie of vervanging", "Vaak binnen één werkdag klaar"] },
      { naam: "Pannendak", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Losse, verschoven of gebroken pannen vervangen we in kleur en profiel passend bij uw dak. Ook nokpannen, killen en randen.",
        punten: ["Pannen repareren of vervangen", "Nokvorsten herstellen", "Ook bij stormschade"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Toe aan een compleet nieuw dak? Wij strippen de oude dakbedekking en leggen een dak dat weer tientallen jaren meegaat.",
        punten: ["Inclusief isolatie", "Ventilatie goed geregeld", "Particulier en zakelijk"] },
      { naam: "Dakisolatie", foto: "img/isoleren.jpg", pos: "50% 50%",
        tekst: "Zo'n 30% van de warmte verdwijnt via het dak. Met goede isolatie stookt u minder en is het binnen comfortabeler, zomer en winter.",
        punten: ["Plat en schuin dak", "Lagere stookkosten", "Meer wooncomfort"] },
      { naam: "Schoorstenen en zinkwerk", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Wij repareren en bekleden schoorstenen, werken lood opnieuw in en leveren goten, kilgoten en dakranden in zink.",
        punten: ["Loodwerk en schoorsteenkap", "Zinken goten en kilgoten", "Hemelwaterafvoeren"] },
      { naam: "Nieuwbouw en valbeveiliging", foto: "img/nieuwbouw.jpg", pos: "50% 50%",
        tekst: "Complete dakconstructies voor nieuwbouw en aanbouw, alles uit één hand. Ook ankers, lijnsystemen en dakladders volgens NEN-normen.",
        punten: ["Nieuwbouw en aanbouw", "Bedrijfspanden", "Dak- en valbeveiliging"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten", navNaam: "Projecten",
    titel: "Recent werk in de Achterhoek",
    tekst: "Van woonhuis tot bedrijfspand en zorgboerderij: een greep uit onze projecten.",
    items: [
      { foto: "img/p1.jpg", label: "Plat dak bij De Houtbouwers", sub: "Zelhem", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Plat dak met lichtkoepels", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strak afgewerkte dakrand", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Dakbedekking bedrijfspand", sub: "Zakelijk", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Met de kraan materiaal op het dak", sub: "Dakrenovatie", pos: "50% 40%" }
    ]
  },

  garantie: {
    kicker: "Waarom Vos",
    titel: "Afspraak is afspraak",
    tekst: "Op tijd, binnen budget en zonder verrassingen. Op al ons werk geeft Vos Dakprojecten garantie; welke precies hangt af van het werk en de materialen, en dat spreken we vooraf duidelijk met u af.",
    lijst: {
      titel: "Wat u van ons krijgt",
      punten: ["Jeffrey komt zelf langs", "Gratis inspectie, heldere offerte vooraf", "Garantie op al ons werk", "Eerlijk advies: repareren als het kan", "Voor particulieren en bedrijven"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Jeffrey Vos en maat Fokke hebben ons bestaande platdak nageïsoleerd, lood opnieuw ingewerkt en een nokvorstrenovatie uitgevoerd en dat boven verwachting goed gedaan. Prima kerels die hun afspraken nakomen …", naam: "Sander B." },
      { tekst: "Jeffrey is een jaar geleden bij ons gekomen om ons te adviseren over ons dak. Hierbij eerlijk advies gekregen dat het nog een tijdje mee kan. … Hierbij prachtig resultaat geleverd, nog mooier dan dat we hadden verwacht.", naam: "Sarah R." },
      { tekst: "Deskundig advies, stevig werk. Jeffrey is betrouwbaar. Het platte dak ligt er mooi bij met als extra nieuwe loodslabben. Klasse!", naam: "Erik B." },
      { tekst: "Jeffrey is een fantastische vakman: betrouwbaar, duidelijk in de communicatie en met een keurige, heldere offerte.", naam: "Fons R." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Jeffrey Vos, uw dakdekker in de Achterhoek",
    tekst: [
      "Bij Vos Dakprojecten staan vakmanschap en betrouwbaarheid centraal. Al meer dan 15 jaar helpt Jeffrey Vos met zijn ervaren team particulieren en bedrijven aan een dak waar ze op kunnen rekenen.",
      "Jeffrey komt zelf bij u langs, neemt de tijd en denkt met u mee. Van het eerste advies tot de oplevering weet u waar u aan toe bent. We werken met betrouwbare materialen en bewezen methodes, tot in de lastigste hoeken strak afgewerkt."
    ],
    foto: "img/jeffrey.jpg", fotoPos: "45% 40%", fotoAlt: "Jeffrey Vos voor de bus van Vos Dakprojecten",
    knop: "Bel of app Jeffrey"
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Duidelijk vooraf, strak opgeleverd.",
    stappen: [
      { naam: "Contact", tekst: "U belt, appt of vult het formulier in. Een foto van uw dak helpt al." },
      { naam: "Gratis inspectie", tekst: "Jeffrey komt langs en brengt de staat van uw dak in kaart." },
      { naam: "Heldere offerte", tekst: "Een eerlijk voorstel vooraf, zonder verborgen kosten." },
      { naam: "Uitvoering", tekst: "Op de afgesproken dag, netjes en waterdicht opgeleverd." }
    ]
  },

  werkgebied: {
    titel: "Doetinchem en de hele Achterhoek",
    tekst: "Vanuit Doetinchem werken we in de Achterhoek en de Liemers, voor woningen en bedrijfspanden.",
    plaatsen: ["Doetinchem", "Gaanderen", "Terborg", "Zelhem", "Hengelo (Gld)", "Wehl", "Varsseveld", "Ulft", "Aalten", "Winterswijk", "'s-Heerenberg", "Doesburg", "Didam"]
  },

  faq: [
    { v: "Wat kost een nieuw dak of dakrenovatie?", a: "Dat hangt af van het type dak, de materialen en de grootte. Wij komen graag vrijblijvend langs en maken een offerte op maat." },
    { v: "Hoe lang duurt een dakproject?", a: "Gemiddeld 2 tot 5 werkdagen, afhankelijk van de omvang. De meeste plat dak reparaties zijn binnen één werkdag klaar. We stemmen de planning altijd vooraf met u af." },
    { v: "Geven jullie garantie?", a: "Ja, op al ons werk. De precieze voorwaarden hangen af van het soort dakwerk en de materialen; dat bespreken we vooraf duidelijk met u." },
    { v: "Werken jullie ook buiten Doetinchem?", a: "Jazeker. We werken in de hele Achterhoek en omstreken, zoals Zelhem, Hengelo (Gld), Wehl, 's-Heerenberg en Winterswijk." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Jeffrey komt gratis kijken en vertelt u eerlijk of repareren volstaat of renoveren verstandiger is."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er met uw dak aan de hand is. Een foto via WhatsApp mag ook, dan kan Jeffrey sneller inschatten wat er nodig is.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Plat dak", "Pannendak", "Dakrenovatie", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er zitten blazen in het platte dak van de aanbouw",
    belofte: "Altijd vrijblijvend, met eerlijk advies."
  }
};

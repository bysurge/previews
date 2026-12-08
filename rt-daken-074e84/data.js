// RT-Daken (Rosmalen, werkt in Zuid- en Midden-Nederland). Bron: rt-daken.nl (8-12) + Google (5,0 / 74). Zie content.md.
// Alleen eigen foto's (eigen site: PHOTO-/IMG-/WhatsApp-foto's; Google-profiel). Stockfoto's van hun site (jumpstory/iStock/pixabay) bewust niet gebruikt.
window.SITE = {
  naam: "RT-Daken",
  plaats: "Rosmalen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zuid- en Midden-Nederland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#0f2233", accent: "#2f8fd0" },
  telefoon: "06 209 29 942",
  telefoonIntl: "31620929942",
  telBel: "+31620929942",
  email: "info@rt-daken.nl",
  adres: ["De Josselin de Jongstraat 3", "5246 EA Rosmalen"],
  kvk: "67994806",
  google: { score: "5,0", aantal: "74" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Gecertificeerde dakdekkers uit Rosmalen. Pannendaken, platte daken, loodwerk, schoorstenen en lekkages in Zuid- en Midden-Nederland.",

  hero: {
    regels: ["Een goed dak", "boven uw hoofd.", "Gegarandeerd."],
    tekst: "Van een losse dakpan tot een compleet nieuw plat dak. Gecertificeerde vakmensen, duidelijke afspraken vooraf en standaard 5 tot 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 42%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 30%",
    fotoAlt: "Dakdekker van RT-Daken aan het werk op een dak",
    donker: true,
    punten: ["5 tot 10 jaar garantie", "Ruim 30 jaar ervaring", "24/7 bereikbaar bij spoed"]
  },

  marquee: ["Dakreparatie", "Daklekkage", "Loodwerk", "Dakpannen", "Bitumen dakbedekking", "Plat dak vervangen", "Schoorsteenrenovatie", "Dakinspectie", "Nokvorsten"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Wacht niet tot het erger wordt. Onze spoedlijn is 24 uur per dag, 7 dagen per week bereikbaar.",
    knop: "Bel 06 209 29 942"
  },

  intro: {
    kicker: "Gecertificeerd dakdekker",
    tekst: "RT-Daken zorgt dat uw dak weer jaren meegaat. Voor particulieren en bedrijven, op platte en hellende daken. Vooraf een heldere offerte, achteraf geen verrassingen: u betaalt alleen voor het werk en het materiaal dat echt nodig is.",
    stats: [
      { getal: "5,0", label: "Uit 74 Google-reviews" },
      { getal: "5-10 jaar", label: "Garantie op onze werkzaamheden" },
      { getal: "30+ jaar", label: "Ervaring in het dakdekkersvak" },
      { getal: "24/7", label: "Spoedlijn bij lekkage" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Lekt er iets, moet de dakbedekking vervangen worden of wilt u gewoon weten hoe uw dak ervoor staat? We komen kijken en vertellen eerlijk wat nodig is.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Gebroken pannen, losse nokvorsten of een verstopte goot. We verhelpen het snel en kijken meteen of er elders iets aandacht nodig heeft.",
        punten: ["Pannen en nokvorsten", "Goten en kilgoten", "Snel ingepland"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Een lekkage geeft wateroverlast en gevolgschade zoals houtrot. We zoeken de oorzaak, maken het dicht en leggen met foto's vast wat we gedaan hebben.",
        punten: ["24/7 spoedlijn", "Oorzaak eerst", "Foto's voor de verzekeraar"] },
      { naam: "Loodwerk", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Gescheurd of versleten lood rond schoorsteen, dakkapel of muur vervangen we door nieuw, dik lood. Zo blijft uw dak jarenlang waterdicht.",
        punten: ["Lood vervangen", "Nieuw loodwerk aanbrengen", "Platte en schuine daken"] },
      { naam: "Dakpannen", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Voor hellende daken adviseren we welke pan het beste bij uw huis past en leggen we die vakkundig. Ook voor losse pannen en nokvorsten.",
        punten: ["Advies op maat", "Pannen leggen en vervangen", "Nokvorsten vastzetten"] },
      { naam: "Plat dak vervangen", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "We vervangen platte daken met bitumen, EPDM of PVC. Inclusief nette aansluitingen rond dakranden, lichtkoepels en afvoeren.",
        punten: ["Bitumen, EPDM of PVC", "Dakranden en lichtkoepels", "Ook isolatie mogelijk"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 35%",
        tekst: "Voegen uitslijpen en opnieuw voegen, nieuw lood en een gerenoveerde bovenplaat. Uw schoorsteen weer strak en waterdicht.",
        punten: ["Voegwerk", "Nieuw lood", "Bovenplaat herstellen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent op het dak",
    tekst: "Een greep uit ons werk in Brabant, Gelderland en Utrecht.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw dak op aanbouw en dakkapel", sub: "Hellend en plat dak", pos: "50% 45%" },
      { foto: "img/p3.jpg", label: "Strak afgewerkte dakkapel", sub: "Dakkapel", pos: "50% 40%" },
      { foto: "img/p4.jpg", label: "Pannendak met schoorstenen", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Schoorsteen met nieuw lood", sub: "Loodwerk", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Onderweg naar de volgende klus", sub: "RT-Daken", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken vooraf, zodat u weet waar u aan toe bent. Geen kleine lettertjes en geen kosten achteraf.",
    foto: "img/werk.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van RT-Daken brengt loodwerk aan langs een muur",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons. Een foto van uw dak via WhatsApp helpt ons al een eind op weg." },
      { naam: "Inspectie en offerte", tekst: "We bekijken uw dak en u krijgt een heldere offerte, met precies wat er moet gebeuren." },
      { naam: "Uitvoering", tekst: "Gecertificeerde vakmensen, goede materialen en een nette afwerking. We maken foto's van voor en na." },
      { naam: "Garantie", tekst: "Op onze werkzaamheden krijgt u standaard 5 tot 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Meerdere bedrijven konden pas na een week komen kijken maar RT Daken had de volgende dag al tijd … Na overleg is lekkage binnen een mum van tijd snel en vakkundig verholpen! Je krijgt goed en eerlijk advies en ze denken met je mee.", naam: "Joost van K." },
      { tekst: "Bij ons aanbouw project hebben deze mannen er voor gezorgd dat alles prachtig werd afgewerkt. Zowel het dak van de aanbouw als het dak van de dakkapel zijn prachtig maar nog belangrijker, na 3 jaar nog altijd in perfecte staat.", naam: "Bo K." },
      { tekst: "1 dag na mijn mailtje stond hij zoals afgesproken op de stoep om de verstopping in de verholen goot te verhelpen. Meteen op eigen initiatief 2 gebroken pannen vervangen en het dak geïnspecteerd.", naam: "Taco L." },
      { tekst: "Het ging om zeven woningen voor nokvorsten renovatie en schoorsteen nieuw lood … keurig netjes gedaan en dat namens alle bewoners. Vanaf de offerte goed contact, alles gebeurt in overleg.", naam: "Jurgen v.d. H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Iedereen een goed dak",
    rol: "RT-Daken, Rosmalen",
    tekst: [
      "Met ruim dertig jaar ervaring in het dakdekkersvak hebben we al heel wat daken aangelegd, onderhouden en (met spoed) gerepareerd. Voor particulieren en bedrijven, op platte en hellende daken.",
      "Al onze mensen zijn gecertificeerd dakdekker. We weten met welke materialen je wel, en juist niet, moet werken. Kunnen we u zelf niet helpen? Dan zoeken we in ons netwerk de juiste partij voor u."
    ],
    foto: "img/over.jpg", fotoPos: "50% 35%", fotoAlt: "Dakdekker van RT-Daken bij de bedrijfsbus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Zuid- en Midden-Nederland",
    tekst: "Vanuit Rosmalen rijden we door heel Brabant, Gelderland en Utrecht. Geen klus is ons te ver: staat uw plaats er niet bij, vraag het gerust.",
    plaatsen: ["Den Bosch", "Rosmalen", "Oss", "Nijmegen", "Arnhem", "Tiel", "Eindhoven", "Tilburg", "Breda", "Helmond", "Waalwijk", "Amersfoort"]
  },

  faq: [
    { v: "Hoe snel kunnen jullie komen bij een lekkage?", a: "Onze spoedlijn is 24/7 bereikbaar. Bel 06 209 29 942, dan plannen we zo snel mogelijk een bezoek in." },
    { v: "Is een dakinspectie gratis?", a: "Ja. Wilt u weten of uw dak nog in goede staat is, vraag dan een gratis dakinspectie aan. We controleren uw dak uitvoerig en u krijgt eerlijk advies." },
    { v: "Krijg ik garantie?", a: "Ja, op onze werkzaamheden geven we standaard 5 tot 10 jaar garantie." },
    { v: "Komen er achteraf nog kosten bij?", a: "Nee. We maken vooraf duidelijke afspraken en u betaalt alleen voor het werk en het materiaal dat echt nodig is." },
    { v: "Werken jullie ook voor bedrijven?", a: "Zeker. We werken voor particulieren en bedrijven, op platte en hellende daken." }
  ],

  band: {
    foto: "img/bitumen.jpg", fotoPos: "50% 60%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie of een vrijblijvende offerte aan."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Daklekkage of spoed", "Dakreparatie", "Loodwerk", "Dakpannen", "Plat dak vervangen", "Schoorsteenrenovatie", "Gratis dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de schoorsteen, het lood lijkt gescheurd",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

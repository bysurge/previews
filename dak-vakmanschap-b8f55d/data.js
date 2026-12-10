// Dak-vakmanschap, Apeldoorn. Bron: dak-vakmanschap.nl (10-12) + Google (5,0 uit 35). Zie content.md.
// Alleen eigen projectfoto's van hun site (stockfoto's schoorsteen/dakgoot op hun site niet gebruikt). Aanspreekvorm "u", zoals op hun site.
window.SITE = {
  naam: "Dak-vakmanschap",
  kortNaam: "Dak-vakmanschap",
  plaats: "Apeldoorn",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Apeldoorn en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo.png",
  logoOpFoto: "img/logo.png",
  logoHoogte: 58,
  kleuren: { brand: "#1d1d20", accent: "#d32f2f" },
  telefoon: "06 17406972",
  telefoonIntl: "31617406972",
  email: "info@dak-vakmanschap.nl",
  adres: ["Talingweg", "7331 GR Apeldoorn"],
  google: { score: "5,0", aantal: "35" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Apeldoorn voor platte en hellende daken: bitumen, EPDM, pannendaken, isolatie en lood- en zinkwerk. 17 jaar ervaring, 10 jaar garantie op nieuwe daken.",

  hero: {
    regels: ["Vakmanschap", "voor ieder dak."],
    tekst: "Dakreparatie, lekkage of een compleet nieuw dak in Apeldoorn en omgeving. Eerst kijken we waar het probleem echt zit, daarna krijgt u een duidelijke offerte.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "38% 50%",
    fotoAlt: "Dakdekkers van Dak-vakmanschap branden nieuwe bitumen dakbedekking op een plat dak in Apeldoorn",
    donker: true,
    punten: ["Gratis dakinspectie", "10 jaar garantie op nieuwe daken", "17 jaar ervaring"]
  },

  marquee: ["Dakreparatie", "Daklekkage", "Dakrenovatie", "Bitumen", "EPDM", "Pannendaken", "Nokvorsten", "Dakisolatie", "Dakgoten", "Schoorstenen", "Lood- en zinkwerk", "Boeibeplating"],

  intro: {
    kicker: "Dak-vakmanschap",
    tekst: "We proberen niet zoveel mogelijk te vervangen. Eerst kijken we naar de oorzaak en de staat van het dak. Soms is een gerichte reparatie genoeg, soms is renovatie de logischere keuze. Zorgvuldig werken en afspraken nakomen, daar draait het om.",
    stats: [
      { getal: "17 jaar", label: "Ervaring met daken" },
      { getal: "10 jaar", label: "Garantie op nieuwe daken" },
      { getal: "Gratis", label: "Dakinspectie" },
      { getal: "5,0", label: "Op Google, 35 reviews" }
    ]
  },

  diensten: {
    titel: "Alles voor een betrouwbaar dak",
    tekst: "Platte en hellende daken, van acute lekkage tot renovatie en isolatie.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Nieuwe dakbedekking op woningen, uitbouwen, garages en carports. Reparatie of renovatie, afhankelijk van de staat van het dak.",
        punten: ["Bitumen daken", "EPDM daken", "Dakranden en boeibeplating"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "De lekkage zit niet altijd boven de plek waar het water binnenkomt. We zoeken eerst de oorzaak en pakken die aan.",
        punten: ["Oorzaak opsporen", "Rotte delen vervangen", "Snel weer dicht"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is het dak op meerdere plekken versleten? Dan bekijken we welke onderdelen vernieuwd moeten worden, tot en met het dakbeschot.",
        punten: ["Nieuw dakbeschot", "Nieuwe dakbedekking", "10 jaar garantie"] },
      { naam: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 50%",
        tekst: "Beschadigde of verschoven dakpannen, aansluitingen en nokvorsten op hellende daken.",
        punten: ["Dakpannen vervangen", "Nokvorsten", "Aansluitingen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Bij werk aan het dak kijken we ook naar de isolatie. Zo beperkt u warmteverlies en woont u comfortabeler.",
        punten: ["PIR-isolatie", "Mee in één keer", "Plat en hellend"] },
      { naam: "Lood- en zinkwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Dakgoten, schoorsteenaansluitingen en zinken afdekkingen, netjes waterdicht afgewerkt.",
        punten: ["Dakgoten", "Schoorstenen", "Zinken dakkapellen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken in Apeldoorn en omgeving",
    tekst: "Een greep uit het werk van Dak-vakmanschap.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuwe lichte dakbedekking op een uitbouw", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Plat dak strak aangesloten op de gevel", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Uitbouw opnieuw bedekt", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Dakkapel met lichtstraat", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Nieuwe dakrand op een aanbouw", sub: "Boeibeplating", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "10 jaar garantie op nieuwe daken",
    tekst: "Na de werkzaamheden controleren we het uitgevoerde werk en leveren we het dak netjes op. Op nieuwe daken krijgt u 10 jaar garantie.",
    lijst: {
      titel: "Waarom Dak-vakmanschap",
      punten: ["17 jaar ervaring met daken", "Gratis dakinspectie", "Duidelijke offerte vooraf", "Platte en hellende daken: bitumen, EPDM en pannen", "Eerst de oorzaak, dan de oplossing", "Afspraken nakomen"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Dak was lek wij konden het niet achterhalen maar Alex wel. … Duidelijke communicatie en dak heeft de looks van een nieuw dak weer kortom top werk.", naam: "Rogier S." },
      { tekst: "Alex kwam dezelfde dag nog langs om de situatie te bekijken, wat direct vertrouwen gaf. … Het werk is netjes uitgevoerd en de communicatie was helder en eerlijk, zonder gedoe.", naam: "Jan B." },
      { tekst: "Professioneel ons garage dak vervangen inclusief nieuw dakisolatie (pir). … Komt afspraken na en is duidelijk. Geen verassingen.", naam: "Richard" },
      { tekst: "Wij kunnen Alex van harte aanbevelen! Hij was erg fijn in de communicatie, komt zijn woord, denkt echt met je mee en kon ook nog eens super snel onze lekkage verhelpen.", naam: "Laura S." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Zorgvuldig vakwerk uit Apeldoorn",
    tekst: [
      "Dak-vakmanschap is gespecialiseerd in dakwerk in Apeldoorn en omgeving. Met 17 jaar ervaring werken we aan platte en hellende daken: pannendaken, bitumen en EPDM, en daarnaast nokvorsten, dakgoten, schoorstenen en lood- en zinkwerk.",
      "U hoeft zelf niet te bepalen welke oplossing nodig is. Tijdens een dakinspectie bekijken we de situatie en adviseren we een passende aanpak, zodat u vooraf weet waar u aan toe bent."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Bungalow met nieuwe dakrand en dakbedekking door Dak-vakmanschap",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "Van dakinspectie tot oplevering.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken de staat van het dak en zoeken waar de schade echt zit, niet alleen waar u het ziet." },
      { naam: "Duidelijk advies", tekst: "U weet welke werkzaamheden nodig zijn en wat het kost, voordat er iets gebeurt." },
      { naam: "Uitvoering", tekst: "Na akkoord voeren we het werk zorgvuldig uit, van gerichte reparatie tot renovatie." },
      { naam: "Controle", tekst: "We controleren het werk en leveren netjes op. 10 jaar garantie op nieuwe daken." }
    ]
  },

  werkgebied: {
    titel: "Apeldoorn en omgeving",
    tekst: "Apeldoorn is onze thuisbasis. Daarnaast werken we onder andere in:",
    plaatsen: ["Apeldoorn", "Lochem", "Vaassen", "Zutphen", "Deventer", "Gorssel"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We bekijken gratis de staat van uw dak en vertellen welke aanpak past." },
    { v: "Moet mijn hele dak vervangen worden?", a: "Niet altijd. Bij een plaatselijke beschadiging kan een gerichte reparatie genoeg zijn. Bij een sterk verouderd dak is renovatie vaak logischer. Dat bepalen we na de inspectie." },
    { v: "Welke garantie krijg ik?", a: "Op nieuwe daken krijgt u 10 jaar garantie." },
    { v: "Werken jullie met bitumen en EPDM?", a: "Ja. Voor platte daken werken we onder andere met bitumen en EPDM. Ook pannendaken, nokvorsten, dakgoten, schoorstenen en lood- en zinkwerk." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Laat uw dak gratis inspecteren. We kijken, adviseren en u beslist."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er speelt. Een foto via WhatsApp sturen mag ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Dakreparatie", "Plat dak", "Pannendak", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het dak van onze uitbouw lekt bij de dakrand",
    belofte: "Altijd vrijblijvend, met een duidelijke offerte vooraf."
  }
};

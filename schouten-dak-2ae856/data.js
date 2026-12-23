// Dakwerken Schouten (Heerhugowaard). Bron: dakwerkenschouten.nl (23-12) + Google (4,1 / 17: score niet getoond, onder 4,5).
// Stockfoto (masthead.jpg) en "2300+ daken / 25+ tevreden klanten" bewust weggelaten.
window.SITE = {
  naam: "Dakwerken Schouten", kortNaam: "Schouten", plaats: "Heerhugowaard", vak: "Dakdekker",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 40,
  kleuren: { brand: "#15303d", accent: "#2ca9e0", ink: "#13242d", bg: "#f3f6f8", paper: "#fbfdfe", sand: "#e2eaef", line: "#d0dce3", muted: "#58686f" },
  telefoon: "06 53 44 25 88", telefoonIntl: "31653442588", telBel: "+31653442588", telefoon2: "072 574 64 33",
  adres: ["Aquamarijn 77", "1703 AE Heerhugowaard"], kvk: "37142763",
  navCta: "Offerte", ctaTekst: "Vraag een offerte aan", waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakwerken Schouten uit Heerhugowaard: dakpannen, platte daken en schoorstenen in heel Noord-Holland.",

  hero: { donker: true,
    regels: ["Uw dak is in", "goede handen."],
    tekst: "Dakwerken Schouten uit Heerhugowaard vernieuwt, repareert en onderhoudt daken in heel Noord-Holland. Van dakpannen en bitumen tot de schoorsteen.",
    foto: "img/man.jpg", fotoMobiel: "img/hero.jpg", fotoPos: "50% 30%", fotoPosMobiel: "68% 50%",
    fotoAlt: "Dakdekker van Dakwerken Schouten legt nieuwe dakpannen",
    punten: ["Meer dan 30 jaar ervaring", "VCA-gecertificeerd", "Heel Noord-Holland"]
  },

  marquee: ["Dakpannen vernieuwen", "Platte daken", "Bitumen", "Nokvorsten", "Schoorsteenrenovatie", "Schoorsteen vegen", "Dakonderhoud", "Dakisolatie", "Dakgoten"],

  spoed: { titel: "Lekkage of een kapotte dakpan?", tekst: "Bel ons, of stuur een foto van de plek. Dan kijken we wat er nodig is." },

  intro: {
    kicker: "Dakwerk uit Heerhugowaard",
    tekst: "Een goed dak begint bij wat u niet ziet: een stevig onderdak en rechte latten. Pas daarna leggen we de pannen, zodat uw dak droog blijft en de wind er geen vat op krijgt."
  },

  diensten: {
    titel: "Wat we voor uw dak doen", tekst: "Eén vaste partij voor het dak en alles wat erop staat.",
    items: [
      { naam: "Dakpannen", foto: "img/renovatie.jpg", pos: "50% 72%", tekst: "Versleten of poreuze pannen vervangen we door beton, keramiek of leien. Met nieuwe latten en onderdak als dat nodig is.", punten: ["Dakpannen vernieuwen", "Panlatten en onderdak", "Nokvorsten vastzetten"] },
      { naam: "Platte daken", foto: "img/bitumen.jpg", pos: "50% 60%", tekst: "We werken met APP-bitumen met leislag. Dat blijft soepel bij hitte en kou en kan goed tegen de zon.", punten: ["Nieuwe dakbedekking", "Reparatie van lekkages", "Advies over het materiaal"] },
      { naam: "Schoorstenen", foto: "img/villa.jpg", pos: "95% 30%", tekst: "Een oude schoorsteen metselen we opnieuw op, met een nieuwe loodrand. Ook vegen en onderhoud doen we zelf.", punten: ["Renovatie en voegwerk", "Nieuwe loodrand", "Vegen, met bewijs"] },
      { naam: "Dakonderhoud", foto: "img/plat.jpg", pos: "50% 25%", tekst: "We controleren op scheuren, losse pannen en slijtage en maken goten en afvoeren schoon. Zo voorkomt u een dure lekkage.", punten: ["Dakinspectie", "Goten schoonmaken", "Mos en algen verwijderen"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Een goed moment is als de pannen er toch af gaan. Dat scheelt in de energiekosten." },
      { naam: "Dakgoten en afvoeren", tekst: "We plaatsen dakgoten en regenafvoeren, zodat het water netjes weg kan." }
    ]
  },

  galerij: {
    vorm: "mozaiek", titel: "Daken waar we aan werkten", tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/rij.jpg", label: "Nieuwe pannen naast oude", sub: "Links nieuw, rechts het dak van de buren", pos: "50% 30%" },
      { foto: "img/villa.jpg", label: "Pannendak met dakkapel", sub: "Dakpannen", pos: "50% 45%" },
      { foto: "img/latten.jpg", label: "Nieuw onderdak en latten", sub: "Tijdens de renovatie", pos: "50% 60%" },
      { foto: "img/plat.jpg", label: "Plat dak", sub: "Bitumen dakbedekking", pos: "50% 40%" },
      { foto: "img/schoorsteen.jpg", label: "Klaar voor de pannen", sub: "Dakrenovatie", pos: "50% 45%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan", tekst: "Duidelijk vooraf, netjes achteraf.",
    foto: "img/man.jpg", fotoAlt: "Dakpannen leggen op nieuw onderdak", fotoPos: "62% 50%",
    stappen: [
      { naam: "U neemt contact op", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt." },
      { naam: "We bekijken uw dak", tekst: "We controleren op schade, lekkage en slijtage." },
      { naam: "U krijgt een offerte", tekst: "Met advies over het materiaal dat bij uw dak past." },
      { naam: "We gaan aan de slag", tekst: "Een nieuw pannendak duurt een paar dagen tot ongeveer een week." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Schouten heeft 6 woningen in ons blok van nieuwe panlatten, dakpannen en nokvorsten voorzien. Prettige manier van communiceren, er werd goed meegedacht en advies gegeven. … Na iedere werkdag werd er keurig opgeruimd en gedag gezegd. Aanrader.", naam: "C. Kuijper" },
      { tekst: "Wij hebben onze dakpannen laten vervangen. Communicatie was erg fijn. Ook tijdens de werkzaamheden. Ze hebben vlot en netjes gewerkt en daarna alles netjes weer achter gelaten.", naam: "Danielle T." },
      { tekst: "Ik had lekkage en dit bedrijf kwam dezelfde dag nog kijken en heeft het direct opgelost. Zorgvuldig, vriendelijk en deskundig.", naam: "Carla" }
    ]
  },

  over: {
    titel: "Meer dan 30 jaar op het dak", rol: "Dakwerken Schouten, Heerhugowaard",
    tekst: [
      "Dakwerken Schouten plaatst, onderhoudt en repareert dakbedekking van dakpannen, bitumen en leien. We zoeken de oorzaak van een lekkage en maken het dak weer waterdicht.",
      "Onze mensen zijn VCA-gecertificeerd en worden elk jaar bijgeschoold. We werken in heel Noord-Holland."
    ],
    foto: "img/man.jpg", fotoPos: "58% 50%", fotoAlt: "Vakman van Dakwerken Schouten aan het werk", knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Wanneer moeten dakpannen vervangen worden?", a: "Als ze oud, versleten, poreus of beschadigd zijn. Poreuze pannen nemen regenwater op en kunnen gaan scheuren." },
    { v: "Hoe vaak moet ik mijn dak laten nakijken?", a: "Minstens één keer per jaar. Dan zijn kleine problemen nog goed op te lossen." },
    { v: "Hoe vaak moet de schoorsteen geveegd worden?", a: "Minimaal één keer per jaar, en vaker als u veel stookt. U krijgt een bewijs voor de brandweer en de verzekering." },
    { v: "Hoe lang gaat bitumen mee?", a: "Ongeveer 25 jaar, als het goed is aangebracht en onderhouden wordt." }
  ],

  band: { foto: "img/band.jpg", titel: "Iets aan de hand met uw dak?", tekst: "Vertel ons wat u ziet, dan helpen we u verder." },

  contact: {
    titel: "Laat ons naar uw dak kijken", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto.",
    onderwerpen: ["Dakpannen", "Platte daken", "Schoorstenen", "Dakonderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dakpannen van een rijwoning vernieuwen"
  }
};

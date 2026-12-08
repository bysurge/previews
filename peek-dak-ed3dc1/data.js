// Peek Dakbedekking (Oosterhout). Bron: peek-dakbedekking.nl (8-12) + Google (4,8 / 118, dakdekkers/google/peek-dak.json). Zie content.md.
// Alleen eigen foto's (site + Google-profiel), geen stock.
window.SITE = {
  naam: "Peek Dakbedekking",
  plaats: "Oosterhout",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Oosterhout, Breda en Tilburg",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 54,
  kleuren: { brand: "#15334f", accent: "#2f9fc4" },
  telefoon: "06 83 82 99 92",
  telefoonIntl: "31683829992",
  telBel: "+31683829992",
  telefoon2: "0162 211 773",
  email: "info@peek-dakbedekking.nl",
  adres: ["Damweg 47S", "4905 BS Oosterhout"],
  google: { score: "4,8", aantal: "118" },
  navCta: "Gratis offerte",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Oosterhout voor platte daken, pannendaken, dakreparaties, isolatie, schoorstenen en zink- en loodwerk. Actief in Oosterhout, Breda, Tilburg en omstreken.",

  hero: {
    regels: ["Een nieuw dak,", "10 jaar", "zorgeloos."],
    tekst: "Platte daken, pannendaken en reparaties in Oosterhout, Breda en Tilburg. Vakwerk met materialen van Royal, en op elk nieuw dak 10 jaar garantie met certificaat.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuw zwart pannendak met steigers, gelegd door Peek Dakbedekking",
    donker: true,
    punten: ["10 jaar garantie op elk nieuw dak", "Sinds 2015", "Team van acht dakdekkers"]
  },

  marquee: ["Bitumen dakbedekking", "Dakpannen", "Dakreparaties", "Daklekkage", "Dakisolatie", "Schoorsteenrenovatie", "Zink en lood", "Dakgoten", "Lichtkoepels", "Dakterrassen"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bij ernstige schade aan uw dak zijn we 24/7 bereikbaar. We komen direct in actie om verdere schade te voorkomen.",
    knop: "Bel 06 83 82 99 92"
  },

  intro: {
    kicker: "Over Peek Dakbedekking",
    tekst: "Kwaliteit, service en vakwerk. Daar draait het om sinds Lars Peek in 2015 zijn eigen dakdekkersbedrijf begon. Met een vast team van ervaren dakdekkers leggen we daken die tientallen jaren meegaan.",
    stats: [
      { getal: "4,8", label: "Uit 118 Google-reviews" },
      { getal: "10 jaar", label: "Garantie op elk nieuw dak" },
      { getal: "8", label: "Ervaren dakdekkers in ons team" },
      { getal: "2015", label: "Sinds dit jaar ons eigen bedrijf" }
    ]
  },

  keurmerkenTitel: "Erkend en aangesloten",
  keurmerken: [
    { naam: "Erkend leerbedrijf", sub: "SBB", logo: "img/sbb.png" },
    { naam: "Gebouwschil Nederland", sub: "Aangesloten bij GNL", logo: "img/gnl.png" }
  ],

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van een gescheurde dakpan tot een compleet nieuw plat dak. Voor particulieren, aannemers en installatiebedrijven.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Sterk, waterdicht en goed isolerend. Een bitumen dak gaat tientallen jaren mee en is bestand tegen vrijwel alle Nederlandse weersomstandigheden.",
        punten: ["Platte en licht hellende daken", "Materialen van Royal", "10 jaar garantie"] },
      { naam: "Dakpannen", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Een nieuw pannendak of de renovatie van uw huidige dak. Keramisch of beton, strak gelegd en passend bij de stijl van uw woning.",
        punten: ["Nieuwbouw en renovatie", "Losse pannen vervangen", "Advies over soort en kleur"] },
      { naam: "Dakreparaties", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Lekkage na een storm of een flinke regenbui? We sporen de oorzaak op en herstellen het vakkundig, op pannen, bitumen, EPDM en shingles.",
        punten: ["Bij ernstige schade 24/7", "Vooraf duidelijke prijs", "Alle soorten daken"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "De meeste warmte verdwijnt via het dak. Met goede isolatie wordt uw huis comfortabeler en gaat de stookrekening omlaag. Het slimst combineert u het met een dakrenovatie.",
        punten: ["Binnen, buiten of ertussen", "Beter energielabel", "Persoonlijk advies"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Kapotte stenen, losse voegen of een schoorsteen die niet goed trekt? We herstellen het metselwerk en het lood, zodat hij weer stevig en waterdicht staat.",
        punten: ["Metselwerk en voegen", "Lood rondom", "Inspectie vooraf"] },
      { naam: "Zink en lood", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Op kwetsbare plekken als de schoorsteen, dakkapel en dakgoot houdt zink en lood het water buiten. We controleren, herstellen en vervangen het.",
        punten: ["Dakgoten en regenpijpen", "Loodslabben", "Controle van het hele dak"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit onze daken in Oosterhout en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak met zinken dakrand", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nieuw pannendak", sub: "Dakrenovatie", pos: "50% 40%" },
      { foto: "img/p3.jpg", label: "Aanbouw met lichtkoepel", sub: "Bitumen" },
      { foto: "img/p4.jpg", label: "Strak gelegde dakpannen", sub: "Pannendak" },
      { foto: "img/p5.jpg", label: "Plat dak in nieuwbouw", sub: "Bitumen" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, van de eerste blik op uw dak tot het garantiecertificaat.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw licht plat dak met zinken randen bij zonsondergang",
    stappen: [
      { naam: "Kijken", tekst: "We komen langs en beoordelen de situatie op het dak. Een foto via WhatsApp mag ook als eerste stap." },
      { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte met een duidelijke prijs, zodat u niet voor verrassingen komt te staan." },
      { naam: "Uitvoering", tekst: "Ons eigen team werkt netjes en efficiënt, met kwaliteitsmaterialen van Royal." },
      { naam: "Garantie", tekst: "Op elk nieuw dak krijgt u 10 jaar garantie, vastgelegd op een garantiecertificaat." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wat me vooral verbaasde was hoe efficient er gewerkt werd door het team. De mannen zijn stuk voor stuk erg vriendelijk, gecoördineerd en kundig. Buren uit de straat hebben ons zelfs nog aangesproken over hoe helpend en netjes ze waren tijdens de klus.", naam: "Trevor H." },
      { tekst: "Er was lekkage bij onze dakkapel en dakgoot. Lars heeft de oorzaak opgespoord en herstelmaatregelen getroffen. Verder ook meegedacht aan eventuele toekomstige dakvernieuwing.", naam: "Edward de G." },
      { tekst: "Communicatie was zeer vlot, vriendelijk en correct op inhoud … uitvoer netjes gedaan door twee vriendelijke jongens, hebben kwalitatieve materialen gebruikt.", naam: "Dylan P." },
      { tekst: "Een makkelijk herstel en vooral de reactie en maken van een afspraak ging snel! Bij andere is het gauw 4 weken wachttijd.", naam: "C. van der K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekker uit Oosterhout",
    rol: "Lars Peek, eigenaar",
    tekst: [
      "Lars Peek is een ervaren dakdekker die in 2015 na jaren in loondienst zijn eigen bedrijf startte. Vanaf dag één waren kwaliteit, service en vakwerk de kernwoorden.",
      "Inmiddels bestaat het team uit acht ervaren, gecertificeerde dakdekkers. Voor grote klussen halen we extra mensen bij, zodat ook een grotere opdracht op tijd wordt opgeleverd. En als erkend leerbedrijf leiden we nieuwe dakdekkers zelf op."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Nieuw plat dak in aanbouw bij een bedrijfspand",
    knop: "App ons"
  },

  werkgebied: {
    titel: "Oosterhout en omstreken",
    tekst: "Vanuit Oosterhout werken we in heel de regio. Staat uw plaats er niet bij? Vraag het gerust.",
    plaatsen: ["Oosterhout", "Breda", "Tilburg", "Made", "Terheijden", "Geertruidenberg", "Raamsdonksveer", "Raamsdonk", "Dongen", "Rijen", "Den Hout", "Dorst"]
  },

  faq: [
    { v: "Hoeveel garantie krijg ik?", a: "Op elk nieuw dak dat wij maken krijgt u 10 jaar garantie op het gehele dak, met een garantiecertificaat als bewijs." },
    { v: "Wat als mijn dak nu lekt?", a: "Bel of app ons direct. Bij ernstige schade zijn we 24/7 bereikbaar en komen we in actie om verdere schade te voorkomen." },
    { v: "Doen jullie platte daken én pannendaken?", a: "Ja. Bitumen op platte en licht hellende daken, en dakpannen op schuine daken. Ook zink en lood, schoorstenen en isolatie." },
    { v: "Werken jullie ook voor aannemers?", a: "Ja, we werken voor particulieren, aannemers en installatiebedrijven." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met zaterdag van 08:00 tot 20:00. Zondag zijn we gesloten, behalve bij ernstige schade." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een vrijblijvende offerte aan. We nemen binnen 1 werkdag contact met u op."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Gratis dakinspectie", "Bitumen dakbedekking", "Dakpannen", "Dakreparatie of lekkage", "Dakisolatie", "Schoorsteen", "Zink en lood", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw is aan vervanging toe, ongeveer 25 m²",
    belofte: "We nemen binnen 1 werkdag contact met u op."
  }
};

// Hoveniersbedrijf Oltmans B.V. (Rijswijk). Bron: oltmanshoveniers.nl (29-11-2026, Strato-sitebouwer) + Google (4,6 uit 10).
// Foto's: eigen foto's uit hun fotoalbum (grote versies). Geen logo-bestand op hun site -> naam als tekst (leeg.svg).
// Geen eigenaarsnaam op de site -> bedrijfsnaam + "jullie". Geen 06 -> whatsapp:false, telBel voor het vaste nummer.
window.SITE = {
  naam: "Hoveniersbedrijf Oltmans",
  kortNaam: "Oltmans Hoveniers",
  vak: "Hovenier",
  plaats: "Rijswijk",
  titelExtra: "Hovenier in Rijswijk en omgeving",
  logo: "img/leeg.svg", logoVorm: "icoon",
  kleuren: { brand: "#233d2c", accent: "#5e9a32" },
  telefoon: "070 390 84 67",
  telBel: "+31703908467",
  whatsapp: false,
  email: "info@oltmanshoveniers.nl",
  adres: ["Sir Winston Churchilllaan 231a", "2282 JS Rijswijk"],
  google: { score: "4,6", aantal: 10 },
  ctaTekst: "Mail Oltmans",
  voetTekst: "Familiebedrijf uit Rijswijk, al drie generaties. Ontwerp, aanleg en onderhoud van tuinen voor particulieren, bedrijven en VvE's. Bezoek op afspraak.",

  hero: {
    regels: ["Drie generaties", "hoveniers voor", "*uw tuin.*"],
    tekst: "Van ontwerp tot aanleg en onderhoud: Hoveniersbedrijf Oltmans is al jaren een begrip in Rijswijk en omstreken. Wat u ook wenst, wij denken met u mee.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "30% 60%", donker: true,
    fotoAlt: "Houten overkapping met stoelen en een bloeiende border",
    badge: "Familiebedrijf uit Rijswijk",
    punten: ["Ruim 45 jaar ervaring", "Team van 6 vakbekwame hoveniers", "Erkend opleidingsbedrijf"]
  },

  marquee: ["Tuinontwerp", "Sierbestrating", "Overkappingen", "Schuttingen", "Pergola's", "Gras en kunstgras", "Tuinverlichting", "Vijvers", "Vlonders", "Tuinonderhoud"],

  intro: {
    kicker: "Hoveniersbedrijf Oltmans",
    tekst: "Het zit *in onze genen.* Al drie generaties is Oltmans het adres voor uw tuin. Een veilige tuin waar de kinderen kunnen spelen, of liever een stukje luxe met een overkapping en sfeerverlichting? Wij zijn pas tevreden als u buiten heerlijk kunt genieten.",
    stats: [
      { getal: "3", label: "Generaties familiebedrijf" },
      { getal: "45+", label: "Jaar ervaring" },
      { getal: "6", label: "Vakbekwame hoveniers" },
      { getal: "4,6", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Van ontwerp tot *onderhoud*",
    tekst: "Iedereen is anders, dus elke tuin is anders. We komen altijd tot een plan dat past bij wat u in gedachten heeft.",
    items: [
      { naam: "Tuinontwerp en aanleg", foto: "img/ontwerp.jpg", pos: "50% 55%",
        tekst: "Van het eerste ontwerp tot de realisatie. Een tuin om in te spelen, te loungen of gewoon te genieten, helemaal afgestemd op uw wensen.",
        punten: ["Tuinontwerp", "Complete aanleg", "Voor- en achtertuinen"] },
      { naam: "Sierbestrating", foto: "img/bestrating.jpg", pos: "50% 55%",
        tekst: "Terrassen, paden en opritten in klinkers, keramiek of natuursteen, strak gelegd en mooi afgewerkt.",
        punten: ["Terrassen en paden", "Klinkers en keramiek", "Opritten"] },
      { naam: "Houtwerk en overkappingen", foto: "img/houtwerk.jpg", pos: "50% 55%",
        tekst: "Overkappingen, schuttingen, pergola's, bergingen en vlonders. Ook met sfeerverlichting, zodat u ook 's avonds buiten zit.",
        punten: ["Overkappingen", "Schuttingen en pergola's", "Vlonders en tuinverlichting"] },
      { naam: "Beplanting, gras en vijvers", foto: "img/beplanting.jpg", pos: "50% 60%",
        tekst: "Borders vol planten, een nieuw gazon of juist kunstgras, en vijvers die de tuin tot leven brengen.",
        punten: ["Beplanting", "Gras en kunstgras", "Vijvers"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Geen tijd of geen groene vingers? Wij onderhouden alles wat u zelf niet kunt of waar u niet aan toe komt. Eenmalig of op jaarbasis.",
        punten: ["Snoeien en hagen knippen", "Eenmalig of op jaarbasis", "Bomen snoeien of rooien"] },
      { naam: "Bedrijven en VvE's", foto: "img/bedrijf.jpg", pos: "50% 60%",
        tekst: "Ook voor bedrijfstuinen en Verenigingen van Eigenaren verzorgen we aanleg en vast onderhoud.",
        punten: ["Bedrijfstuinen", "Verenigingen van Eigenaren", "Vast onderhoud"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Fotoalbum",
    titel: "Tuinen van *Oltmans*",
    tekst: "Een greep uit particuliere tuinen, houtwerk, bestrating en bedrijfstuinen. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-pad.jpg", label: "Achtertuin met slingerpad", sub: "Particuliere tuin" },
      { foto: "img/g-pergola.jpg", label: "Terras met pergola", sub: "Voor- en achtertuin compleet" },
      { foto: "img/g-avond.jpg", label: "Tuin met sfeerverlichting", sub: "Tuinverlichting" },
      { foto: "img/g-border.jpg", label: "Verhoogde borders", sub: "Beplanting" },
      { foto: "img/g-terras.jpg", label: "Strak terras met plantenbakken", sub: "Bestrating" },
      { foto: "img/g-lounge.jpg", label: "Loungetuin met kunstgras", sub: "Particuliere tuin" },
      { foto: "img/g-schuur.jpg", label: "Berging en klinkerpad", sub: "Houtwerk en bestrating" },
      { foto: "img/g-pergola2.jpg", label: "Houten pergola", sub: "Houtwerk" },
      { foto: "img/g-cortenstaal.jpg", label: "Cortenstalen plantenbak", sub: "Beplanting" },
      { foto: "img/g-vve.jpg", label: "Binnentuin van een VvE", sub: "VvE en bedrijfstuinen" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Meedenken, eerlijk advies en netjes afwerken. Zo werken we al drie generaties.",
    stappen: [
      { naam: "Kennismaken", tekst: "U neemt vrijblijvend contact op. Bezoek aan ons bedrijf is altijd op afspraak." },
      { naam: "Plan op maat", tekst: "We denken mee en komen tot een plan dat past bij wat u in gedachten heeft." },
      { naam: "Aanleg", tekst: "Ons team van vakbekwame hoveniers legt de tuin aan en werkt alles netjes af." },
      { naam: "Onderhoud", tekst: "Eenmalig of op jaarbasis, zodat uw tuin klaar is voor elk seizoen." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Jim D.", tekst: "De hoveniers hebben heel netjes en snel gewerkt en ze waren heel vriendelijk. Ook dachten ze ter plekke goed mee met onze wensen … Het is allemaal nog mooier geworden dan dat we zelf hadden gehoopt." },
      { naam: "rajshri86", tekst: "Er werd meteen meegedacht en geadviseerd. … Inmiddels genieten we allemaal ontzettend van beide tuinen! De kinderen willen alleen maar buiten zijn!" },
      { naam: "J. Duijverman", tekst: "Fijn hoveniersbedrijf met hard werkende mensen. Ze denken met je mee, hebben goede ideeën en leveren goed werk." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Het zit *in onze genen*",
    rol: "Familiebedrijf uit Rijswijk, drie generaties",
    tekst: [
      "Al drie generaties is Hoveniersbedrijf Oltmans het adres voor uw tuin. Het familiebedrijf uit Rijswijk heeft een perfect op elkaar afgestemd team.",
      "Met ruim 45 jaar ervaring, het juiste gereedschap en een enthousiast team van 6 vakbekwame hoveniers hebben we de kennis en het vakmanschap om de meest gevarieerde tuinen te ontwerpen en aan te leggen.",
      "Oltmans is een erkend opleidingsbedrijf in de groene sector, met plek voor leerlingen die de BOL- of BBL-opleiding voor het hoveniersvak volgen."
    ],
    foto: "img/pand.jpg", fotoPos: "50% 55%", fotoAlt: "Het pand van Hoveniersbedrijf Oltmans in Rijswijk",
    knop: "Mail Oltmans"
  },

  werkgebied: {
    titel: "Rijswijk en omgeving",
    tekst: "Vanuit Rijswijk werken we overal in de omgeving. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Rijswijk", "Den Haag", "Voorburg", "Leidschendam", "Delft"]
  },

  faq: [
    { v: "Kan ik langskomen?", a: "Zeker, bezoek aan ons bedrijf aan de Sir Winston Churchilllaan in Rijswijk is altijd op afspraak." },
    { v: "Doen jullie ook alleen onderhoud?", a: "Ja. Eenmalig tuinonderhoud of onderhoud op jaarbasis, ook van tuinen die wij niet zelf hebben aangelegd." },
    { v: "Werken jullie ook voor bedrijven en VvE's?", a: "Ja, we verzorgen aanleg en onderhoud voor particulieren, bedrijven en Verenigingen van Eigenaren." },
    { v: "Kunnen jullie ook bomen snoeien of rooien?", a: "Ja, het snoeien en rooien van bomen hoort bij ons tuinonderhoud." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Een heerlijk *buitengevoel?*",
    tekst: "Vertel ons wat u voor ogen heeft. We denken graag vrijblijvend met u mee."
  },

  contact: {
    titel: "Mail of bel *Oltmans*",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk contact met u op. Bezoek aan ons bedrijf is op afspraak.",
    onderwerpen: ["Tuinontwerp en aanleg", "Sierbestrating", "Houtwerk en overkappingen", "Beplanting en gras", "Tuinonderhoud", "Bedrijf of VvE"],
    voorbeeld: "Bijvoorbeeld: achtertuin opnieuw aanleggen met terras, overkapping en een plek om te spelen"
  }
};

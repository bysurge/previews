// Sydak Dak- en Geveltechniek B.V. (Papendrecht). Bron: sydak.nl (17-12-2026) + Google (5,0 uit 4; 1 review met tekst).
// Foto's: eigen projectfoto's van hun site. Geen stockfoto's. Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer.
// Geen voornaam/eigenaar op de site -> bedrijfsnaam + "jullie". Plaatsnamen bij projecten komen uit hun eigen bijschriften.
window.SITE = {
  naam: "Sydak Dak- en Geveltechniek B.V.",
  kortNaam: "Sydak",
  vak: "Dak- en geveltechniek",
  plaats: "Papendrecht",
  titelExtra: "Dak- en geveltechniek in Papendrecht",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 36,
  kleuren: { brand: "#17305c", accent: "#e0a21b" },
  telefoon: "0180 491 300",
  telBel: "+31180491300",
  whatsapp: false,
  email: "info@sydak.nl",
  adres: ["Nieuwland Parc 66", "3351 LJ Papendrecht"],
  google: { score: "5,0", aantal: 4 },
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Dak- en geveltechniek in Papendrecht. Nieuwbouw, renovatie en onderhoud voor bedrijfs- en woongebouwen.",

  hero: {
    regels: ["Daken en gevels", "die jaren", "meegaan."],
    tekst: "Sydak verzorgt dak- en geveltechniek voor nieuwbouw, renovatie en onderhoud, voor bedrijfspanden en woningen. Eerlijk advies en werk volgens de montagevoorschriften van de fabriek.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuw sandwichpanelendak met een strakke nok bij zonsondergang",
    punten: ["5 jaar garantie op arbeid", "10 jaar garantie op materiaal", "Garantiecertificaat na oplevering"],
    donker: true
  },

  marquee: ["Sandwichpanelen", "Golfplaten", "Staalplaten", "Geïsoleerde dakpanpanelen", "Lichtstraten en lichtkoepels", "Dakgoten", "Leien", "Gevelbekleding"],

  intro: {
    kicker: "Sydak Dak- en Geveltechniek",
    tekst: "Wij bouwen niet alleen daken en gevels, wij bouwen vertrouwen en relaties. Met eerlijk advies, vakmanschap en materialen die lang meegaan.",
    stats: [
      { getal: "5 jaar", label: "Garantie op arbeid" },
      { getal: "10 jaar", label: "Garantie op materiaal" },
      { getal: "5,0", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Dak en gevel, van A tot Z",
    tekst: "Van het eerste advies tot de oplevering en nazorg. Voor bedrijven, instellingen, agrarische gebouwen en woningen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 55%", tekst: "Complete dak- en gevelmaterialen voor nieuwbouw, volgens de tekeningen van architecten en hoofdaannemers.",
        punten: ["Volgens tekening", "Voor architecten en aannemers", "Bedrijfs- en woongebouwen"] },
      { naam: "Renovatie", foto: "img/renovatie.jpg", pos: "50% 55%", tekst: "Bestaande daken en gevels vernieuwen en verbeteren, voor een frisse uitstraling en een hogere waarde van het pand.",
        punten: ["Dak en gevel in één keer", "Frisse uitstraling", "Waardeverhogend"] },
      { naam: "Onderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%", tekst: "Controles en preventief onderhoud voorkomen problemen en verlengen de levensduur van dak en gevel.",
        punten: ["Controles", "Preventief onderhoud", "Langere levensduur"] },
      { naam: "Sandwichpanelen", foto: "img/gevel.jpg", pos: "50% 55%", tekst: "Geïsoleerde sandwichpanelen voor dak en gevel: een strakke afwerking en een goed geïsoleerd gebouw.",
        punten: ["Voor dak en gevel", "Geïsoleerd", "Ook voor kantoorgedeelten"] },
      { naam: "Golfplaten en staalplaten", foto: "img/golfplaten.jpg", pos: "50% 25%", tekst: "Vezelcement golfplaten, enkelwandige staalplaten en geïsoleerde dakpanpanelen. Vaak ook als asbest eerst is gesaneerd.",
        punten: ["Golfplaten (vezelcement)", "Enkel staalplaten", "Geïsoleerde dakpanpanelen"] },
      { naam: "Lichtstraten en lichtkoepels", foto: "img/lichtstraten.jpg", pos: "50% 50%", tekst: "Nieuwe of vernieuwde lichtstraten en lichtkoepels, ook met ventilatiemogelijkheden.",
        punten: ["Nieuw of vernieuwd", "Met ventilatie mogelijk", "Meer daglicht"] },
      { naam: "Dakgoten en afwerking", foto: "img/goten.jpg", pos: "50% 55%", tekst: "Dakgoten, stalen afwerking en leien: het geheel netjes af, zodat dak en gevel goed op elkaar aansluiten.",
        punten: ["Dakgoten", "Stalen afwerking", "Leien"] }
    ]
  },

  voorNa: {
    titel: "Zie het verschil",
    tekst: "Sleep over de foto. Links hoe het was, rechts hoe Sydak het achterliet.",
    items: [
      { naam: "Voorgevel", voor: "img/voor-gevel.jpg", na: "img/na-gevel.jpg" },
      { naam: "Dak met glazen kap", voor: "img/voor-dak.jpg", na: "img/na-dak.jpg" },
      { naam: "Dak na stormschade", voor: "img/voor-storm.jpg", na: "img/na-storm.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk van Sydak",
    tekst: "Een greep uit dak- en gevelprojecten, van bedrijfspanden tot boerderijen.",
    items: [
      { foto: "img/p1.jpg", label: "Bedrijfspand met geïsoleerde sandwichpanelen", sub: "Renovatie, Utrecht", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Dak gerenoveerd met sinusbeplating", sub: "Kaatsheuvel", pos: "50% 55%" },
      { foto: "img/p3.jpg", label: "Boerderij", sub: "Nieuw- en Sintjoosland", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Oude schuur met nieuwe aanbouw", sub: "Groot-Ammers", pos: "50% 55%" },
      { foto: "img/p5.jpg", label: "Nieuwe daklijsten en raamlijsten", sub: "Barendrecht", pos: "50% 55%" }
    ]
  },

  werkwijze: {
    titel: "Zo werkt Sydak",
    tekst: "Partnerschap, eerlijke advisering en een heldere aanpak.",
    stappen: [
      { naam: "Kennismaking en advies", tekst: "We luisteren naar uw project en geven eerlijk advies over wat mogelijk is en wat het beste past." },
      { naam: "Offerte", tekst: "U krijgt een duidelijk voorstel, waarin zowel de voordelen als de mogelijke uitdagingen openlijk worden benoemd." },
      { naam: "Uitvoering", tekst: "Het werk wordt uitgevoerd volgens de erkende montagevoorschriften van de fabriek." },
      { naam: "Oplevering en nazorg", tekst: "Na afronding ontvangt u in overleg een garantiecertificaat, dat arbeid en materiaal dekt." }
    ]
  },

  garantie: {
    titel: "Garantie op arbeid én materiaal",
    tekst: "Sydak werkt volgens de erkende montagevoorschriften van de fabriek en biedt uitgebreide garanties.",
    jaren: [
      { jaar: "5 jaar", tekst: "garantie op al het uitgevoerde werk" },
      { jaar: "10 jaar", tekst: "garantie op nieuwe materialen" }
    ],
    lijst: {
      titel: "Dat staat vast",
      punten: ["Werk volgens de fabrieksvoorschriften", "Garantiecertificaat na oplevering", "Garantie op arbeid en materiaal"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Een prettig bedrijf met een hart voor oplossingen aanbieden om droog en warm onder een dak of achter een gevel ze verblijven.", naam: "Jacco B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Sydak Dak- en Geveltechniek",
    rol: "Papendrecht",
    tekst: [
      "Bij Sydak draait alles om partnerschap, eerlijke advisering en maatschappelijke verantwoordelijkheid. Samen met onze klanten streven we naar het beste resultaat.",
      "Onze platte organisatie en focus op duurzame oplossingen zorgen ervoor dat u altijd optimaal wordt bediend: van de eerste kennismaking tot de oplevering en nazorg."
    ],
    foto: "img/pand.jpg", fotoPos: "50% 40%", fotoAlt: "Het bedrijfspand van Sydak in Papendrecht",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Aan het werk in de regio en verder",
    tekst: "Recente projecten van Sydak, uit de bijschriften op hun eigen projectfoto's.",
    plaatsen: ["Barendrecht", "Goes", "Groot-Ammers", "Hendrik-Ido-Ambacht", "Kaatsheuvel", "Klaaswaal", "Utrecht", "Zaltbommel", "Zonnemaire"]
  },

  faq: [
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Naast bedrijfspanden, scholen en agrarische gebouwen vernieuwt Sydak ook daken van woningen, bijvoorbeeld met sandwichpanelen, golfplaten, geïsoleerde dakpanpanelen of leien." },
    { v: "Welke garantie krijg ik?", a: "5 jaar op de uitgevoerde werkzaamheden en 10 jaar op de nieuwe materialen. Na afronding wordt in overleg een garantiecertificaat opgemaakt." },
    { v: "Kunnen jullie ook een dak met asbest vervangen?", a: "Bij agrarische daken werkt Sydak vaak samen met de asbestsaneerder. Neem contact op, dan bekijken we wat er bij uw dak nodig is." },
    { v: "Doen jullie ook alleen onderhoud?", a: "Ja. Controles en preventief onderhoud voorkomen problemen en verlengen de levensduur van dak en gevel." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Een dak of gevel vernieuwen?",
    tekst: "Vraag vrijblijvend een offerte aan. Sydak denkt graag met u mee."
  },

  contact: {
    titel: "Vraag vrijblijvend een offerte aan",
    tekst: "Vertel kort om welk gebouw het gaat. Sydak neemt contact met u op, of bel direct.",
    onderwerpen: ["Nieuwbouw", "Renovatie dak", "Renovatie gevel", "Onderhoud", "Lichtstraten", "Anders"],
    voorbeeld: "Bijvoorbeeld: schuur van 20 bij 40 meter, dak vervangen met sandwichpanelen"
  }
};

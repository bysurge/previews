// De Vaan Dakonderhoud (Utrecht). Bron: devaandakonderhoud.nl + Google (5,0 / 3). Zie content.md.
// Alle foto's eigen (hun site + Google-profiel). Geen 06: kanaal e-mail, geen WhatsApp-knoppen.
window.SITE = {
  naam: "De Vaan Dakonderhoud",
  kortNaam: "De Vaan",
  plaats: "Utrecht",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#2c2420", accent: "#4a82c0" },
  telefoon: "030 227 2322",
  telBel: "+31302272322",
  whatsapp: false,
  email: "info@devaandakonderhoud.nl",
  adres: ["Euclideslaan 171", "3584 BS Utrecht"],
  kvk: "69670285",
  google: { score: "5,0", aantal: "3" },
  ctaTekst: "Gratis dakinspectie",
  navCta: "Dakinspectie",
  voetTekst: "Onderhoud, reparatie, renovatie en isolatie van platte daken en pannendaken. Voor particulieren en bedrijven, vanuit Utrecht.",

  hero: {
    regels: ["Uw dak,", "onze zorg."],
    tekst: "Dakreparatie, dakrenovatie en dakonderhoud voor platte daken en pannendaken. We komen gratis kijken, ook écht zonder voorrijkosten.",
    foto: "img/hero.jpg", fotoPos: "60% 45%", fotoPosMobiel: "78% 50%",
    fotoAlt: "Een vakman van De Vaan Dakonderhoud legt nieuwe nokvorsten op een pannendak",
    donker: true,
    punten: ["Gratis dakinspectie", "Gemiddeld 10 jaar garantie", "24/7 bereikbaar"]
  },

  spoed: {
    titel: "Daklekkage?",
    tekst: "We zijn 24/7 bereikbaar en snel op locatie.",
    knop: "Bel 030 227 2322"
  },

  marquee: ["Platte daken", "Bitumen", "EPDM", "Pannendaken", "Daklekkage", "Dakgoten", "Loodwerk", "Dakisolatie", "Schoorstenen", "Stormschade", "Vogelwering"],

  intro: {
    kicker: "Dakonderhoud en dakreparatie",
    tekst: "Jarenlange ervaring in alles wat met dakonderhoud en dakreparatie te maken heeft. Een mooi stuk werk is ons visitekaartje: we nemen er de tijd voor, maken heldere afspraken en geven gemiddeld 10 jaar garantie.",
    stats: [
      { getal: "€0", label: "Dakinspectie, ook geen voorrijkosten" },
      { getal: "10", label: "Jaar garantie, gemiddeld" },
      { getal: "24/7", label: "Bereikbaar" },
      { getal: "5,0", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Alles op en aan het dak",
    tekst: "Specialist in platte daken en pannendaken, en in alles eromheen: dakkapellen, schoorstenen en dakgoten.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", soort: "Bitumen en EPDM", foto: "img/bitumen.jpg", pos: "40% 50%",
        tekst: "Onderhoud, renovatie en isolatie van platte daken, met bitumen of EPDM. Van een uitbouw tot een bedrijfspand.",
        punten: ["Bitumen en EPDM", "Renovatie en isolatie", "Bedrijven en particulieren"] },
      { naam: "Pannendaken", soort: "Hellende daken", foto: "img/pannendak.jpg", pos: "50% 50%",
        tekst: "Kapotte of verschoven pannen, nokvorsten opnieuw leggen of het hele pannendak renoveren.",
        punten: ["Reparatie en renovatie", "Nokvorsten", "Stormschade"] },
      { naam: "Daklekkage", soort: "Reparatie", foto: "img/plat-dak.jpg", pos: "50% 60%",
        tekst: "We sporen de oorzaak op en verhelpen elke daklekkage vakkundig, of het nu om een plat dak of een pannendak gaat.",
        punten: ["24/7 bereikbaar", "Snel op locatie", "Oorzaak opsporen"] },
      { naam: "Dakgoten", soort: "Zink", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Zinken goten gaan na zo'n 30 jaar scheuren. We maken de goot schoon, zetten losse randen vast en maken met 2-componenten vloeibaar zink een nieuwe bak in de oude goot.",
        punten: ["Goedkoper dan vervangen", "Weer tientallen jaren mee", "Scheurtjes dichten"] },
      { naam: "Loodwerk", soort: "Lood en zink", foto: "img/loodwerk.jpg", pos: "50% 50%",
        tekst: "Oud loodwerk rond schoorstenen, dakkapellen en aansluitingen vervangen we vakkundig, zodat alles weer waterdicht is.",
        punten: ["Schoorstenen", "Dakkapellen", "Aansluitingen"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Isolatie van platte daken en pannendaken, voor minder warmteverlies." },
      { naam: "Schoorstenen", tekst: "Onderhoud en reparatie, en schoorsteenkappen tegen regen en vogels." },
      { naam: "Vogelwerende dakdelen", tekst: "Profielen onder de pannen zodat vogels er niet meer nestelen." },
      { naam: "Boeidelen", tekst: "Ook boeidelen van een uitbouw vervangen we strak en netjes." }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Ons werk",
    titel: "Een greep uit ons werk",
    tekst: "Platte daken, pannendaken en alles daaromheen.",
    items: [
      { foto: "img/wit-dak.jpg", label: "Plat dak bedrijfspand", sub: "Nieuwe dakbedekking", pos: "50% 60%" },
      { foto: "img/boeidelen.jpg", label: "Boeidelen", sub: "Strak afgewerkt", pos: "50% 50%" },
      { foto: "img/grinddak.jpg", label: "Plat dak met grind", sub: "Lichtkoepels en afwerking", pos: "50% 55%" },
      { foto: "img/lood.jpg", label: "Dakkapel en loodwerk", sub: "Reparatie", pos: "50% 50%" },
      { foto: "img/plat-dak.jpg", label: "Plat dak uitbouw", sub: "Bitumen", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    kicker: "Zo werken we",
    titel: "Eerst kijken, dan pas een offerte",
    tekst: "U kunt zelf moeilijk inschatten wat er met uw dak aan de hand is. Daarom komen we eerst gratis kijken.",
    foto: "img/hero.jpg", fotoPos: "80% 50%", fotoAlt: "Een dakdekker van De Vaan aan het werk op een pannendak",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "Onze vakman bekijkt uw dak op locatie. Echt 100% gratis, zonder voorrijkosten." },
      { naam: "Duidelijke offerte", tekst: "We denken mee over een betaalbare oplossing en u krijgt vrijblijvend een heldere offerte." },
      { naam: "Vakwerk", tekst: "Heldere afspraken, een goede planning en een mooi stuk werk." },
      { naam: "Garantie", tekst: "We geven gemiddeld 10 jaar garantie op ons dakwerk." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vanaf het eerste contact verliep de communicatie soepel en helder. De vakmannen hebben het werk snel, netjes en professioneel uitgevoerd. Het resultaat ziet er strak uit …", naam: "Eric F." },
      { tekst: "De Vaan Dakonderhoud had snel plek in de agenda, en hebben uitstekend werk geleverd. Ik heb goed advies gehad over de werkzaamheden en staat van het dak. …", naam: "Tommie M." },
      { tekst: "Ze reageerden snel op mijn aanvraag en gaven een heldere offerte zonder verborgen kosten. … Het team werkte netjes, kwam afspraken na en liet alles schoon achter.", naam: "C. K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een vakman op uw dak",
    rol: "De Vaan Dakonderhoud, hoofdkantoor Utrecht",
    tekst: [
      "De Vaan Dakonderhoud heeft jarenlange ervaring in dakonderhoud en dakreparatie. We zijn specialist in onderhoud, renovatie en isolatie van platte daken (bitumen en EPDM) en pannendaken.",
      "Met uitgebreide vakkennis, veel ervaring en goede materialen leveren we gegarandeerd vakwerk. We werken voor particulieren en bedrijven, vanuit Utrecht en met vaste nummers in Amersfoort en Zaltbommel."
    ],
    foto: "img/woning.jpg", fotoPos: "50% 50%", fotoAlt: "Een woning met pannendak waaraan De Vaan heeft gewerkt",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Midden-Nederland en verder",
    tekst: "We werken in de provincies Utrecht, Flevoland, Gelderland, Noord-Holland, Zuid-Holland en Brabant, op aanvraag ook daarbuiten.",
    plaatsen: ["Utrecht", "Amersfoort", "Baarn", "Soest", "De Bilt", "Bunschoten", "Hoevelaken", "Leusden", "Maarssen", "Nieuwegein", "Nijkerk", "Woudenberg"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. De dakinspectie is 100% gratis en u betaalt ook geen voorrijkosten." },
    { v: "Welke garantie krijg ik?", a: "We nemen de tijd voor het werk en geven gemiddeld 10 jaar garantie op ons dakwerk." },
    { v: "Mijn dakgoot lekt. Moet hij vervangen worden?", a: "Vaak niet. We maken met 2-componenten vloeibaar zink een nieuwe bak in de oude goot. Dat is goedkoper dan vervangen en de goot kan weer tientallen jaren mee." },
    { v: "Komen jullie ook bij mij?", a: "We werken in Utrecht, Flevoland, Gelderland, Noord-Holland, Zuid-Holland en Brabant. Twijfelt u? Neem gerust contact op." }
  ],

  band: {
    foto: "img/bitumen.jpg", fotoPos: "50% 50%",
    titel: "Uw dak weer in topconditie",
    tekst: "Vraag een gratis dakinspectie aan. We nemen zo spoedig mogelijk contact met u op."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Omschrijf uw vraag of de gewenste werkzaamheden, of bel 030 227 2322. U krijgt normaal gesproken binnen 1 werkdag reactie.",
    formTitel: "Aanvraag",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Plat dak", "Pannendak", "Dakgoten", "Loodwerk", "Anders"],
    voorbeeld: "Bijvoorbeeld: er lekt water bij de dakkapel en de dakgoot is oud",
    belofte: "Normaal gesproken binnen 1 werkdag een reactie."
  }
};

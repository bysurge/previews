// Haagsche Dakwerken (Den Haag). Bron: haagschedakwerken.nl (8-12) + Google (4,7 / 35). Zie content.md.
// Alleen eigen foto's (referentiepagina + Google-profiel); de site zelf gebruikt vooral stock, die is weggelaten.
// Geen voornaam op eigen site -> bedrijfsnaam + "jullie".
window.SITE = {
  naam: "Haagsche Dakwerken",
  kortNaam: "Haagsche Dakwerken",
  plaats: "Den Haag",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Den Haag en heel Zuid-Holland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-foto.png",
  logoWit: "img/logo-foto.png",
  logoHoogte: 52,
  kleuren: { brand: "#1b1d21", accent: "#d9a21b", ink: "#16181c" },
  telefoon: "06 26 15 81 00",
  telefoonIntl: "31626158100",
  telBel: "+31626158100",
  telefoon2: "070 762 00 32",
  email: "info@haagschedakwerken.nl",
  adres: ["Strijpkade 16", "2548 AH Den Haag"],
  google: { score: "4,7", aantal: "35" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "App Haagsche Dakwerken",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Den Haag voor bitumen, pannen, leien, zinkwerk en schoorstenen. Gratis dakinspectie, geen voorrijkosten en bereikbaar voor noodreparaties.",

  hero: {
    regels: ["Haags dakwerk,", "vakkundig en", "op tijd."],
    tekst: "Van een lekkende goot tot een compleet nieuw dak: Haagsche Dakwerken werkt aan alle soorten daken in Den Haag en heel Zuid-Holland. Netjes, volgens afspraak en voor een eerlijke prijs.",
    foto: "img/hero.jpg", fotoPos: "50% 80%",
    fotoPosMobiel: "80% 85%",
    fotoAlt: "Dakdekker van Haagsche Dakwerken aan het werk aan zinkwerk boven een Haagse straat",
    donker: true,
    punten: ["Gratis dakinspectie", "Geen voorrijkosten", "In regio Den Haag binnen 1 uur bij u"]
  },

  marquee: ["Bitumen daken", "Dakpannen", "Leien daken", "Shingles", "Zink- en koperwerk", "Dakkapellen", "Dakvensters", "Schoorstenen", "Dakgoten", "Stormschade", "Den Haag en Zuid-Holland"],

  spoed: {
    titel: "Lekkage of stormschade? Wij komen snel.",
    tekst: "In de regio Den Haag zijn we vaak binnen een uur bij u op het dak. Bel direct of stuur een foto via WhatsApp.",
    knop: "Bel 06 26 15 81 00"
  },

  intro: {
    kicker: "Dakdekker in Den Haag",
    tekst: "Wij besteden de grootste zorg en aandacht aan uw dak, volgens de geldende vaknormen. Met garantie op materiaal én uitvoering.",
    stats: [
      { getal: "4,7", label: "Gemiddeld op Google" },
      { getal: "35", tel: 35, label: "Google-reviews" },
      { getal: "5000+", label: "Klanten gingen u voor" },
      { getal: "1 uur", label: "In regio Den Haag bij u" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor woningen en bedrijfspanden, platte en hellende daken. Eerst een gratis dakinspectie, dan een vrijblijvende offerte.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Nieuwe bitumen dakbedekking op uw platte dak, of een lekkage snel en vakkundig verholpen.",
        punten: ["Nieuw plat dak", "Reparatie", "Daklekkage"] },
      { naam: "Dakpannen", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Kapotte pannen vervangen of een complete pannenkap vernieuwen, waterdicht en strak afgewerkt.",
        punten: ["Pannen vervangen", "Nieuwe pannenkap", "Nokvorsten"] },
      { naam: "Leien en shingles", foto: "img/leien.jpg", pos: "50% 50%",
        tekst: "Een nieuw leien dak of shingles leggen, of uw bestaande leien dak herstellen.",
        punten: ["Leien dak", "Shingles", "Herstel"] },
      { naam: "Zink- en koperwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken dakgoten, afdeklijsten, borstweringen en zinken daken van dakkapellen, ook in titaanzink.",
        punten: ["Dakgoten", "Afdeklijsten", "Zinken daken"] },
      { naam: "Dakkapellen en dakvensters", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Een dakkapel plaatsen of vernieuwen, of een VELUX-dakraam plaatsen of vervangen.",
        punten: ["Dakkapellen", "VELUX-dakramen", "Boeiboorden"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen.jpg", pos: "50% 30%",
        tekst: "Schoorsteen vegen, inspecteren en repareren, zodat hij veilig en waterdicht blijft.",
        punten: ["Vegen", "Inspectie", "Reparatie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Referenties",
    titel: "Eigen werk in de regio",
    tekst: "Een greep uit onze afgeronde projecten.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak met zinken randafwerking", sub: "Bitumen en zink", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Plat dak met zinken daklijsten", sub: "Den Haag", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Shingles op een nieuwe ondergrond", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Steiger staat, het werk begint", sub: "Op locatie", pos: "50% 40%" },
      { foto: "img/p5.jpg", label: "Altijd gratis dakinspectie", sub: "Onderweg", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken en een eerlijke prijs, van eerste bezoek tot oplevering.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We komen langs en bekijken uw dak. Geen voorrijkosten." },
      { naam: "Eerlijk advies", tekst: "U hoort wat er echt nodig is, en wat niet." },
      { naam: "Vrijblijvende offerte", tekst: "Een duidelijke prijs vooraf, zonder verrassingen achteraf." },
      { naam: "Netjes opgeleverd", tekst: "We werken netjes, volgens afspraak, met garantie op materiaal en uitvoering." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Deze mannen stellen ouderwets eer in hun werk. Geen houtreparatie met afwijkend materiaal, maar perfect op maat gemaakte schroten, zodat de reparatie nagenoeg onzichtbaar is.", naam: "Peter S." },
      { tekst: "Ik ken de mannen van Haagsche Dakwerken al enkele jaren. Zij leveren altijd fantastisch werk, en zijn zeer betrouwbare en bekwame vaklui.", naam: "Jasper G." },
      { tekst: "Keurig en stipt, goede afspraken gemaakt en heel correct alles afgehandeld …", naam: "Jos en Astrid G." },
      { tekst: "Fijn bedrijf dat z'n afspraken nakomt en de goede bereikbaarheid van de eigenaar was een verademing. Het afgeleverde werk was dik in orde en binnen de prijs die we afgesproken hadden.", naam: "Ben v.d. V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekkers uit Den Haag",
    rol: "Haagsche Dakwerken, Den Haag",
    tekst: [
      "Haagsche Dakwerken is een dakdekkersbedrijf uit Den Haag, gespecialiseerd in alle voorkomende werkzaamheden aan daken: van bitumen, pannen en leien tot zinkwerk, dakkapellen en schoorstenen.",
      "We werken netjes en volgens de gemaakte afspraken, voor particulieren en bedrijven in heel Zuid-Holland. Heeft u van uw gemeente een onderhoudsrapport gekregen? Ook dan denken we graag met u mee.",
      "Toen Hart van Nederland (SBS 6) wilde laten zien wat de storm van januari 2018 met daken deed, gingen ze met ons mee het dak op."
    ],
    foto: "img/team.jpg", fotoPos: "50% 35%", fotoAlt: "Twee dakdekkers van Haagsche Dakwerken op een dak met nieuwe pannen",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Den Haag en heel Zuid-Holland",
    tekst: "Vanuit Den Haag werken we onder meer in:",
    plaatsen: ["Den Haag", "Rijswijk", "Voorburg", "Leidschendam", "Wassenaar", "Delft", "Zoetermeer", "Pijnacker", "Nootdorp", "Leiden", "Katwijk", "Noordwijk", "Voorschoten", "Rotterdam", "Schiedam"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We komen gratis en vrijblijvend langs, en u betaalt geen voorrijkosten." },
    { v: "Ik heb nu een lekkage of stormschade. Wat moet ik doen?", a: "Bel of app direct, het liefst met een foto. In de regio Den Haag zijn we vaak binnen een uur ter plaatse." },
    { v: "Ik heb een onderhoudsrapport van de gemeente gekregen.", a: "Neem gerust contact op. We maken een afspraak voor gratis advies en een vrijblijvende offerte." },
    { v: "Krijg ik garantie?", a: "Ja, u krijgt garantie op zowel het materiaal als de uitvoering." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 40%",
    titel: "Benieuwd hoe uw dak erbij ligt?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs en vertellen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage", "Stormschade", "Bitumen dak", "Pannendak", "Leien of shingles", "Zinkwerk of dakgoot", "Schoorsteen", "Dakkapel of dakraam"],
    voorbeeld: "Bijvoorbeeld: na de storm liggen er pannen los en lekt het bij de schoorsteen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

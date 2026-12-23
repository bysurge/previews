// Peter ter Hark Dakbedekking (Pijnacker). Bron: terharkdakbedekking.nl (23-12) + Google (4,6 / 13). Alleen eigen foto's (site + Google-profiel).
// Bewust weggelaten: prijs dakinspectie (home zegt EUR 249, inspectiepagina zegt kosteloos), "15 jaar ervaring" (oude tekst).
window.SITE = {
  naam: "Ter Hark Dakbedekking",
  kortNaam: "Ter Hark",
  plaats: "Pijnacker",
  vak: "Dakdekker",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoHoogte: 42,
  kleuren: { brand: "#232a30", accent: "#e2553f", ink: "#171c20", bg: "#f3f4f4", paper: "#fbfcfc", sand: "#e3e6e8", line: "#d3d8db", muted: "#5c666d" },
  telefoon: "06 22 25 20 23",
  telefoonIntl: "31622252023",
  email: "info@terharkdakbedekking.nl",
  adres: ["Oude Leedeweg 60", "2641 NS Pijnacker"],
  google: { score: "4,6", aantal: "13" },
  waTekst: "App Peter",
  waContact: "Stuur Peter een foto van uw dak",
  voetTekst: "Pannendaken, platte daken en zink-, lood- en koperwerk in Pijnacker en omgeving.",

  hero: { donker: true,
    regels: ["Goed dakwerk.", "Persoonlijk", "geregeld."],
    tekst: "Peter ter Hark is uw dakdekker in Pijnacker en omgeving. Voor pannendaken, platte daken en vakkundig zinkwerk, ook als het om een kleine klus gaat.",
    foto: "img/hero.jpg", fotoPos: "45% 20%", fotoPosMobiel: "50% 0%",
    fotoAlt: "Vakman van Ter Hark Dakbedekking werkt aan een zinken felsdak",
    punten: ["Direct contact met de vakman", "VCA-gecertificeerd", "Ook kleine klussen"]
  },

  marquee: ["Pannendaken", "Natuurleien", "Zinkwerk", "Loodwerk", "Koperwerk", "Felsdaken", "Roevendaken", "EPDM", "Bitumen", "Dakisolatie"],

  spoed: { titel: "Lekkage of stormschade?", tekst: "Bel Peter. Hij komt snel kijken wat er aan de hand is." },

  intro: {
    kicker: "Peter ter Hark",
    tekst: "U heeft rechtstreeks contact met mij als vakman. Korte lijnen, duidelijke afspraken en werk dat netjes wordt afgemaakt. Van een compleet nieuw pannendak tot een kleine reparatie.",
    stats: [
      { getal: "15 jaar", label: "Garantie op een compleet nieuw daksysteem" },
      { getal: "10 jaar", label: "Garantie op nieuw zinkwerk" },
      { getal: "4,6", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Waar ik u mee help",
    tekst: "Schuin of plat, nieuw of aan herstel toe. Ook voor een kleine klus bent u welkom.",
    items: [
      { naam: "Pannendaken", foto: "img/na.jpg", pos: "60% 45%", tekst: "Een nieuw pannendak, een renovatie of herstel. In beton of keramiek, en zelfs met gebruikte pannen.",
        punten: ["Complete nieuwe daksystemen", "Dakbeschot vervangen", "Velux-dakvensters"] },
      { naam: "Zink, lood en koper", foto: "img/dakrand.jpg", pos: "50% 75%", tekst: "Maatwerk in zink, van een goot tot de bekleding van uw dakkapel. Met nette aansluitingen in lood.",
        punten: ["Dakgoten op maat", "Felsdaken en roevendaken", "Regenpijpen en vergaarbakken"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 35%", tekst: "Een nieuw plat dak, vernieuwen of repareren. Met EPDM of bitumen, duurzaam en waterdicht afgewerkt.",
        punten: ["EPDM", "Bitumen", "Reparatie en onderhoud"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 35%", tekst: "Ik isoleer uw dak vanaf de buitenkant. Zo blijft het binnen zoals het is en verliest u geen ruimte.",
        punten: ["Geen ruimteverlies", "Geen onderbrekingen in de isolatie", "Te combineren met nieuwe pannen"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen.jpg", pos: "50% 50%", tekst: "De schoorsteen is het hoogste en kwetsbaarste punt van uw dak. Ik herstel het voeg- en loodwerk.",
        punten: ["Nieuw voegwerk", "Loodaansluitingen", "Impregneren"] },
      { naam: "Inspectie en onderhoud", foto: "img/inspectie.jpg", pos: "50% 35%", tekst: "Weten hoe uw dak ervoor staat, of dat van een huis dat u wilt kopen? U krijgt een duidelijk rapport.",
        punten: ["Inspectie op locatie", "Overzichtelijke rapportage", "Prijsindicatie voor herstel"], knop: "Inspectie aanvragen" }
    ],
    meer: [
      { naam: "Natuurleien", tekst: "Leggen, onderhouden en repareren van daken met natuurleien." },
      { naam: "Dakkapellen", tekst: "Plaatsen, renoveren of bekleden met zink." }
    ]
  },

  voorNa: {
    titel: "Van steiger naar strak dak", tekst: "Dezelfde woning, tijdens en na de renovatie. Schuif en zie het verschil.",
    items: [{ naam: "Dakrenovatie", voor: "img/schuif-tijdens.jpg", na: "img/schuif-na.jpg" }]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Een greep uit mijn werk",
    tekst: "Foto's van daken waar ik aan heb gewerkt.",
    items: [
      { foto: "img/oranje.jpg", label: "Pannendak met dakkapel", sub: "Oranje dakpannen en zink" },
      { foto: "img/steiger.jpg", label: "Dakrenovatie", sub: "In de steigers", pos: "50% 40%" },
      { foto: "img/na.jpg", label: "Dezelfde woning, klaar", sub: "Nieuwe rode dakpannen", pos: "60% 40%" },
      { foto: "img/lichtstraat.jpg", label: "Lichtstraat in een plat dak", sub: "Tijdens het werk", pos: "50% 45%" },
      { foto: "img/bitumen.jpg", label: "Plat dak", sub: "Met zinken dakrand", pos: "50% 55%" },
      { foto: "img/straat.jpg", label: "Pannendak op een rijwoning", sub: "Oranje dakpannen", pos: "50% 45%" },
      { foto: "img/dakraam.jpg", label: "Dakraam", sub: "In een nieuw pannendak", pos: "35% 50%" },
      { foto: "img/lood.jpg", label: "Dak in opbouw", sub: "Panlatten en loodaansluiting" },
      { foto: "img/koepel.jpg", label: "Daglicht in een plat dak", sub: "Rondom afgewerkt", pos: "50% 45%" }
    ]
  },

  garantie: {
    titel: "Garantie op het werk",
    tekst: "Goed dakwerk moet jaren meegaan. Daarom krijgt u garantie op mijn werk.",
    jaren: [
      { jaar: "15 jaar", tekst: "op een compleet nieuw daksysteem" },
      { jaar: "10 jaar", tekst: "op nieuw zinkwerk" },
      { jaar: "25 à 30 jaar", tekst: "productgarantie op nieuwe dakpannen" }
    ],
    lijst: {
      titel: "Langer plezier van zinkwerk",
      tekst: "Bladeren en vuil houden water vast en tasten het zink aan. Met een beetje onderhoud gaat uw goot veel langer mee.",
      punten: ["Laat uw goot elk jaar reinigen", "Zinkwerk kan dan wel 30 jaar meegaan", "Reinigen kan ik ook voor u doen"]
    }
  },


  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Peter ter Hark is een echte meedenkende vakman. Ons gehele pannendak van het huis is vernieuwd waarbij tevens isolatie is aangebracht. … Altijd netjes op tijd en geen kunst- en vliegwerk …", naam: "Diana en Otto F." },
      { tekst: "Erg professioneel en netjes uitgevoerd. … Vroeg beginnen, hard werken en heel netjes aan het einde van de dag het werk achterlaten.", naam: "Robert V." },
      { tekst: "Goede communicatie, eerlijk advies, scherpe prijs en het allerbelangrijkste; vakwerk!", naam: "B.C.N." }
    ]
  },

  over: {
    kicker: "Over Peter", navNaam: "Over Peter",
    titel: "Peter ter Hark",
    rol: "Dakdekker uit Oude Leede, Pijnacker",
    tekst: [
      "Ik ben gespecialiseerd in zink-, lood- en koperwerk, felsdaken, roevendaken, natuurleien en platte daken met EPDM en bitumen. Ook voor pannendaken en kleinere reparaties kunt u bij mij terecht.",
      "Ik kom bij u langs, we nemen uw wensen samen door en daarna krijgt u een vrijblijvende offerte. Ik werk voor particulieren, bedrijven en VvE's en ben VCA-gecertificeerd."
    ],
    foto: "img/lichtstraat.jpg", fotoPos: "50% 40%", fotoAlt: "Aan het werk aan een lichtstraat op een plat dak",
    knop: "Stuur Peter een bericht"
  },

  werkgebied: {
    titel: "Pijnacker en omgeving",
    tekst: "Ik werk voor particulieren, bedrijven en VvE's in Zuid-Holland, vooral in deze plaatsen.",
    plaatsen: ["Pijnacker", "Nootdorp", "Ypenburg", "Berkel en Rodenrijs", "Bergschenhoek", "Delfgauw", "Bleiswijk", "Zoetermeer", "Delft", "Den Haag"]
  },

  faq: [
    { v: "Komt u ook voor een kleine klus?", a: "Ja. Ook voor kleinere dakwerkzaamheden en reparaties bent u van harte welkom." },
    { v: "Kan elke dakpan op mijn dak?", a: "Nee, dat hangt onder andere af van de helling van uw dak. Ik leg u graag uit wat er bij uw dak past." },
    { v: "Waarom isoleren vanaf de buitenkant?", a: "Dan blijft de binnenkant van uw huis zoals het is en verliest u geen ruimte. De isolatie loopt bovendien door, zodat er geen koudebruggen ontstaan." },
    { v: "Is een offerte vrijblijvend?", a: "Ja. Ik kom langs, we bespreken uw wensen en u krijgt een vrijblijvende offerte." }
  ],

  band: { foto: "img/na.jpg", fotoPos: "50% 32%", titel: "Plannen met uw dak?", tekst: "Bel of app Peter. U krijgt direct de vakman zelf." },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur Peter een foto via WhatsApp.",
    onderwerpen: ["Pannendak", "Plat dak", "Zink- en loodwerk", "Dakisolatie", "Schoorsteen", "Inspectie of onderhoud"],
    voorbeeld: "Bijvoorbeeld: de zinken goot aan de achterkant is lek en moet vervangen worden",
    belofte: "Peter neemt zo snel mogelijk contact met u op."
  }
};

// Facebook en Instagram (het sjabloon heeft hier geen veld voor): links in de footer.
addEventListener("DOMContentLoaded", () => {
  const kol = document.querySelectorAll(".ft-cols > div")[1];
  if (kol) kol.insertAdjacentHTML("beforeend", '<a href="https://www.instagram.com/dakdekker_p.terhark/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/dakenonderhoudsbedrijfpterhark/" target="_blank" rel="noopener">Facebook</a>');
});

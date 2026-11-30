// Schildersbedrijf Fa. J. van Eijk en Zn. (Delft). Bron: schildersbedrijfvaneijk.nl (gecrawld 30-11). Zie content.md.
// Google: 5,0 met maar 1 review -> geen score en geen reviewblok. Alle foto's van hun eigen site, geen stock.
window.SITE = {
  naam: "Schildersbedrijf J. van Eijk en Zn.",
  kortNaam: "Van Eijk en Zn.",
  plaats: "Delft",
  vak: "Schilder",
  titelExtra: "Schildersbedrijf in Delft sinds 1921",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  kleuren: { brand: "#1c2550", accent: "#c4a052" },
  telefoon: "015 261 6424",
  telBel: "+31152616424",
  whatsapp: false,
  email: "info@schildersbedrijfvaneijk.nl",
  adres: ["Wilhelminalaan 137", "2625 LH Delft"],
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Onderhoudsschilderwerk, hout- en marmerimitaties en historische panden in Delft. Sinds 1921, bij Koninklijke beschikking Hofleverancier.",

  hero: {
    regels: ["Delfts", "schilderwerk", "sinds 1921."],
    tekst: "Al ruim honderd jaar een begrip in de Delftse binnenstad. Voor onderhoudsschilderwerk in en om uw huis, en om historische panden weer te laten schitteren.",
    donker: true,
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-mobiel.jpg", fotoPosMobiel: "50% 55%",
    fotoAlt: "Winkelpui in Delft in de steiger voor een nieuwe houtimitatie",
    punten: ["Hofleverancier sinds 2021", "Meesterschilder", "Koen komt persoonlijk langs"]
  },

  marquee: ["Buitenschilderwerk", "Binnenschilderwerk", "Houtimitatie", "Marmerimitatie", "Ornamentenplafonds", "Deuren in de lak", "Historische panden"],

  intro: {
    kicker: "Over Van Eijk en Zn.",
    tekst: "Een klein familiebedrijf met een lange geschiedenis. Door de jaren heen hebben we de kennis opgedaan om ook historische panden, binnen en buiten, weer te laten schitteren. U heeft persoonlijk contact met Koen, van offerte tot oplevering.",
    stats: [
      { getal: "1921", label: "Opgericht in Delft" },
      { getal: "2021", label: "Predicaat Hofleverancier" },
      { getal: "Meester", label: "Meesterschilder-diploma" }
    ]
  },

  keurmerkenTitel: "Erkend vakmanschap",
  keurmerken: [
    { naam: "Hofleverancier", sub: "Predicaat bij Koninklijke beschikking, 2021" },
    { naam: "Meesterschilder", sub: "Schildersvakschool Utrecht" },
    { naam: "Hout- en marmerimitatie", sub: "Gespecialiseerd vakmanschap" }
  ],

  diensten: {
    titel: "Vakwerk, binnen en buiten",
    tekst: "Van onderhoudsschilderwerk tot ambachtelijke imitaties. Vraagt u een offerte aan, dan komt Koen persoonlijk langs om het werk op te nemen.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/steiger.jpg", pos: "50% 40%",
        tekst: "Onderhoud aan uw huis of winkelpand, ook aan historische panden. De steiger plaatsen we in overleg.",
        punten: ["Kozijnen, ramen en gevels", "Voor- en achterdeur blijven begaanbaar", "Winkels blijven bereikbaar voor klanten"] },
      { naam: "Binnenschilderwerk", foto: "img/woonkamer-na.jpg",
        tekst: "Alles wordt netjes afgedekt en waar nodig plakken we kozijnen af. Desgewenst met kleur- en materiaaladvies.",
        punten: ["Wanden, plafonds en houtwerk", "Glasweefsel en wandafwerking", "Kleur- en materiaaladvies"] },
      { naam: "Hout- en marmerimitatie", foto: "img/houtimitatie.jpg",
        tekst: "Een specialisme van Koen. Oude lagen eraf, schuren, gronden, plamuren en lakken, dan de imitatie en twee lagen vernis.",
        punten: ["Winkelpuien en deuren", "Houtimitatie en marmerimitatie", "Afgewerkt met beschermende vernis"] },
      { naam: "Deuren en ornamenten", foto: "img/deur-blauw.jpg", pos: "50% 40%",
        tekst: "(Voor)deuren weer strak in de lak. Staat er tekst op de deur, dan komt die daarna weer netjes terug. Ook ornamentenplafonds herstellen we in oude glorie.",
        punten: ["Voordeuren strak in de lak", "Tekst op deuren opnieuw aangebracht", "Ornamentenplafonds herstellen"] }
    ]
  },

  voorNa: {
    titel: "Zie het verschil",
    tekst: "Sleep over de foto. Links hoe we het aantroffen, rechts hoe we het achterlieten.",
    items: [
      { naam: "Woonkamer", voor: "img/woonkamer-voor.jpg", na: "img/woonkamer-na.jpg" },
      { naam: "Slaapkamer", voor: "img/slaapkamer-voor.jpg", na: "img/slaapkamer-na.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten",
    titel: "Ons werk in Delft",
    tekst: "Een greep uit ons werk, van houtimitatie tot voordeuren.",
    items: [
      { foto: "img/houtimitatie.jpg", label: "Houtimitatie", sub: "Winkelpui aan het Vrouw Jutteland" },
      { foto: "img/houtimitatie-hoek.jpg", label: "Houtimitatie", sub: "Opnieuw opgebouwd en gevernist" },
      { foto: "img/deur-zwart.jpg", label: "Voordeur", sub: "Strak in de lak" },
      { foto: "img/deur-voor-na.jpg", label: "Voor en na", sub: "Voordeur weer als nieuw" },
      { foto: "img/wandafwerking.jpg", label: "Wandafwerking", sub: "Revolution glasweefsel" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Door de kleinschaligheid heeft u persoonlijk contact. We willen alleen maar tevreden klanten.",
    stappen: [
      { naam: "Opname bij u thuis", tekst: "Koen komt persoonlijk langs om het werk op te nemen, zodat u een goede offerte krijgt." },
      { naam: "Kleur- en materiaaladvies", tekst: "Als u dat op prijs stelt, denkt Koen mee over kleur en materiaal." },
      { naam: "Netjes afdekken", tekst: "Binnen wordt alles afgedekt en waar nodig plakken we de kozijnen af." },
      { naam: "Steiger in overleg", tekst: "Buiten plaatsen we de steiger in overleg. Deuren en winkels blijven bereikbaar." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Koen van Eijk",
    rol: "Meesterschilder en eigenaar, sinds 2015",
    tekst: [
      "Het bedrijf werd in februari 1921 opgericht door J. van Eijk in de Kerkstraat in Delft. In 1989 nam Ton van Eijk het over, en sinds 2015 zet zijn zoon Koen het voort. Koen haalde zijn meesterschilder-diploma aan de schildersvakschool in Utrecht en specialiseerde zich daarna in hout- en marmerimitaties.",
      "Op 1 oktober 2021 nam Koen het Predicaat bij Koninklijke beschikking Hofleverancier in ontvangst uit handen van de Commissaris van de Koning. Gabi, zijn vrouw, doet de administratie."
    ],
    foto: "img/koen-predicaat.jpg", fotoPos: "35% 40%", fotoAlt: "Koen van Eijk met het predicaat Hofleverancier",
    knop: "Neem contact op"
  },

  band: {
    foto: "img/bus.jpg", fotoPos: "50% 60%",
    titel: "Toe aan een nieuwe verflaag?",
    tekst: "Vraag een offerte aan. Koen komt persoonlijk langs om het werk op te nemen."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. Koen neemt zo snel mogelijk contact met u op. Bellen of mailen kan natuurlijk ook.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Hout- of marmerimitatie", "Deuren", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: kozijnen en voordeur buiten schilderen, graag ook kleuradvies"
  }
};

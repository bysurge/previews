// Roks Daktechniek (Oudenbosch). Bron: roksdaktechniek.nl (8-12, Wix-originelen) + Google (5,0 / 38). Zie content.md.
// Foto's: allemaal eigen projectfoto's van hun site (projectenpagina). Hero = plat dak met zicht op de Basiliek van Oudenbosch.
window.SITE = {
  naam: "Roks Daktechniek",
  kortNaam: "Roks Daktechniek",
  plaats: "Oudenbosch",
  vak: "Dakdekker",
  titelExtra: "Dakdekker en zinkwerk in Oudenbosch",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#111a2e", accent: "#4f74d6" },
  telefoon: "06 15 52 71 63",
  telefoonIntl: "31615527163",
  telBel: "+31615527163",
  email: "info@roksdaktechniek.nl",
  adres: ["Groene Woud 27", "4731 GT Oudenbosch"],
  kvk: "88948420",
  google: { score: "5,0", aantal: "38" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Voor al uw dak- en zinkwerk. Platte daken, dakreparatie, zinkwerk en loodwerk vanuit Oudenbosch. 24/7 bereikbaar, 10 jaar garantie.",

  hero: {
    regels: ["Dak- en zinkwerk", "met oog", "voor detail."],
    tekst: "Roks Daktechniek uit Oudenbosch legt platte daken, maakt zinkwerk op maat in de eigen werkplaats en verzorgt al het loodwerk. Van een kleine reparatie tot een compleet nieuw dak.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 60%",
    fotoAlt: "Nieuw plat dak van Roks Daktechniek met uitzicht op de Basiliek van Oudenbosch",
    donker: true,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "24/7 bereikbaar"]
  },

  marquee: ["Plat dak", "Bitumen", "PVC-dakbedekking", "Daklekkage", "Dakreparatie", "Dakisolatie", "Zinken dakgoten", "Hemelwaterafvoer", "Loodwerk", "Schoorsteenrenovatie", "Dakpannen", "Dakshingles"],

  spoed: {
    titel: "Daklekkage? Bel direct, we zijn 24/7 bereikbaar.",
    tekst: "Hoe sneller een lekkage verholpen is, hoe minder schade aan uw woning en inboedel. Bel of app ons, dan komen we zo snel mogelijk.",
    knop: "Bel 06 15 52 71 63"
  },

  intro: {
    kicker: "Over Roks Daktechniek",
    tekst: "De klant staat bij ons altijd voorop. We denken met u mee, werken met A-kwaliteit materialen en zorgen dat het werk naar ieders tevredenheid wordt uitgevoerd. Strak, netjes en dicht.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "38", tel: 38, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie" },
      { getal: "24/7", label: "Bereikbaar" }
    ]
  },

  diensten: {
    titel: "Voor al uw dak- en zinkwerk",
    tekst: "Renovatie, nieuwbouw en onderhoud. Altijd eerst een grondige inspectie, daarna een advies op maat.",
    items: [
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Bitumen of PVC-dakbedekking, nieuw aangelegd of vervangen. Voor aanbouwen, garages, bungalows en woningen. Strak gelegd en perfect op afschot.",
        punten: ["Bitumen (dakleer)", "PVC-dakbedekking", "Lichtkoepels ingewerkt"] },
      { naam: "Dakisolatie en renovatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Verouderde dakbedekking vervangen en meteen goed isoleren. Waar nodig herstellen of vernieuwen we ook de onderliggende dakconstructie.",
        punten: ["Nieuwe isolatielaag", "Dakconstructie hersteld", "Klaar voor 25 tot 30 jaar"] },
      { naam: "Daklekkage en reparatie", foto: "img/reparatie.jpg", pos: "50% 40%",
        tekst: "Gaatjes, scheurtjes of een lekkende doorvoer? We sporen de oorzaak op en herstellen het meestal meteen, zodat het houtwerk droog blijft.",
        punten: ["Snel ter plaatse", "Oorzaak opgespoord", "Ook dakonderhoud"] },
      { naam: "Zinkwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Alles wordt nauwkeurig opgemeten en in onze eigen werkplaats op maat gemaakt. Daarna monteren we het vakkundig, met oog voor elke hoek.",
        punten: ["Mast- en bakgoten", "Hemelwaterafvoer", "Deklijsten en muurafdekkers"] },
      { naam: "Loodwerk en schoorstenen", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Schoorstenen zijn kwetsbare plekken in het dak. We vernieuwen loodwerk en voegwerk, of renoveren de schoorsteen helemaal.",
        punten: ["Nieuw loodwerk", "Schoorsteenrenovatie", "Loden doorvoeren"] },
      { naam: "Zinken gevels en dakkapellen", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Zink geeft een tijdloze uitstraling, voor monumenten én moderne gevels. Felssystemen en gevelbekleding, strak uitgevoerd.",
        punten: ["Gevelbekleding", "Felssystemen", "Maatwerk"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Vakwerk in beeld",
    tekst: "Een greep uit onze projecten: platte daken, zinkwerk en loodwerk.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak met lichtkoepel", sub: "Plat dak", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Dak met nieuwe koepel bij zonsondergang", sub: "Plat dak", pos: "50% 55%" },
      { foto: "img/p3.jpg", label: "Strak gelegde dakbedekking", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Lichte dakbedekking op een aanbouw", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Zinken bakgoot op maat", sub: "Zinkwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, van de eerste inspectie tot de oplevering.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw plat dak door Roks Daktechniek",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons. Bent u ons niet direct kwijt? Dan reageren we snel." },
      { naam: "Gratis dakinspectie", tekst: "We komen langs en bekijken pannen, dakbedekking, lood, zink en afvoeren." },
      { naam: "Advies op maat", tekst: "U hoort eerst wat er wel en niet nodig is, met een vrijblijvende offerte." },
      { naam: "Vakwerk met garantie", tekst: "Netjes uitgevoerd met A-kwaliteit materialen en 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Kevin heeft op ons platte dak dakbedekking gelegd en heeft dat uitstekend gedaan. Hij werkt hard, werkt zeer netjes en is ambitieus. … Komt zijn afspraken na.", naam: "Jordi de Q." },
      { tekst: "Kevin is professioneel, duidelijk en mega vriendelijk. … Een hele nieuwe toplaag van ons plat dak gemaakt met een goede laag isolatie, perfect op afschot! Ook de nieuwe, perfect op maat, koepels zijn keurig ingewerkt.", naam: "Axel S." },
      { tekst: "Een goede prijs voor fantastisch werk op onze aanbouw. Ze komen de afspraken na en het werk is perfectionistisch te noemen; strak, netjes, mooi en dicht.", naam: "Niwaki-Tuinbonsai" },
      { tekst: "Nieuwe hemelwaterafvoeren gemaakt met zinken regenpijpen. Het dak van de aanbouw was toe aan een nieuwe toplaag, deze is ook vakkundig gebrand. … Echt een vakman in hart en nieren.", naam: "Marijke G." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap tot in elke naad",
    tekst: [
      "Roks Daktechniek is uw specialist voor dak- en zinkwerk, voor particulieren en bedrijven. We werken met A-kwaliteit bouwmaterialen, stellen hoge eisen aan ons werk en hebben oog voor detail.",
      "Door samen te werken met andere vakmensen blijven we onszelf uitdagen en leren we nog steeds bij. Zo worden onze diensten steeds beter en helpen we u nog gerichter."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Vakman van Roks Daktechniek soldeert een zinken goot",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. We komen vrijblijvend en kosteloos langs. Zijn er gebreken, dan bespreken we eerst samen wat wel en niet nodig is." },
    { v: "Hoeveel garantie krijg ik?", a: "We geven 10 jaar garantie op ons werk." },
    { v: "Kan ik terecht bij een lekkage?", a: "Ja, we zijn 24/7 bereikbaar. Bel of app ons, dan komen we zo snel mogelijk." },
    { v: "In welke regio werken jullie?", a: "We zitten in Oudenbosch en zijn actief in heel Nederland." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "Plan een gratis dakinspectie. We komen langs, bekijken uw dak grondig en geven eerlijk advies."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Plat dak", "Dakisolatie", "Zinkwerk", "Loodwerk of schoorsteen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: toplaag van de aanbouw is aan vervanging toe",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

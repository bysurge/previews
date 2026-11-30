// Florissant Tuinen (Oosteind / Oosterhout). Bron: florissanttuinen.nl (30-11-2026) + Google ("Florissant tuinen", 4,7 uit 71).
// Reviews letterlijk van Google (ingekort met …). Foto's: allemaal eigen projectfoto's van hun site (geen stock, geen AI-beelden).
// Geen 06/WhatsApp op de site -> whatsapp:false, telBel voor het vaste nummer. Teamgrootte bewust niet genoemd (site zegt 14 én ruim 20).
window.SITE = {
  naam: "Florissant Tuinen",
  kortNaam: "Florissant Tuinen",
  vak: "Hovenier",
  plaats: "Oosterhout",
  titelExtra: "Hovenier in Oosterhout, Breda en Tilburg",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoHoogte: 44,
  kleuren: { brand: "#2c3f26", accent: "#8a8a2c" },
  telefoon: "0162 782 520",
  telBel: "+31162782520",
  whatsapp: false,
  email: "info@florissanttuinen.nl",
  adres: ["Provincialeweg 29a", "Oosteind"],
  ctaTekst: "Plan een kennismaking",
  navCta: "Offerte",
  google: { score: "4,7", aantal: 71 },
  voetTekst: "Sfeermakers van nature. Tuinontwerp, tuinaanleg en tuinonderhoud voor particulieren en bedrijven, in en rond Oosterhout.",

  hero: {
    regels: ["Sfeermakers", "van *nature.*"],
    tekst: "Florissant Tuinen ontwerpt, legt aan en onderhoudt tuinen in Oosterhout, Breda, Tilburg en omgeving. Van eerste 3D-ontwerp tot de laatste plant.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "62% 55%",
    fotoAlt: "Tuin met zwembad en gazon, gezien vanuit een houten overkapping",
    punten: ["Ontwerp in 3D", "Ruim 20 jaar ervaring"],
    donker: true
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Vijvers", "Zwembaden en wellness", "Overkappingen", "Bestrating", "Verlichting en beregening", "Bedrijfstuinen"],

  intro: {
    kicker: "Florissant Tuinen",
    tekst: "Een tuin is om van te *genieten.* Daarom kijken we niet alleen naar hoe hij eruitziet, maar ook naar hoe u hem gebruikt en hoeveel onderhoud u wilt.",
    stats: [
      { getal: "20+", label: "Jaar ervaring in het groen" },
      { getal: "3D", label: "Ontwerp, zodat u uw tuin vooraf ziet" },
      { getal: "1", label: "Vast aanspreekpunt tijdens de aanleg" },
      { getal: "4,7", label: "Gemiddeld op Google, 71 reviews" }
    ]
  },

  diensten: {
    titel: "Van eerste schets tot *jaarrond verzorgd*",
    tekst: "Ontwerp, aanleg en onderhoud uit één hand. Voor kleine stadstuinen, grote tuinen en bedrijfsterreinen.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", tekst: "Onze ontwerper, opgeleid in tuin- en landschapsarchitectuur, komt bij u langs, meet de tuin op en vertaalt uw wensen naar een compleet tuinplan in 3D.",
        punten: ["Oriëntatiegesprek bij u thuis", "Tekeningen in 3D", "Beplantings- en materialenplan"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 55%", tekst: "Van vijverbouw tot bestrating en van beregening tot verlichting: we hebben alle kennis in huis. Bij wijzigingen hoort u het meteen.",
        punten: ["Bestrating en grondwerk", "Verlichting en beregening", "Ook grote bomen verwijderen"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 40%", tekst: "Losse beurten, twee keer per jaar of maandelijks. Kies het onderhoud dat bij uw tuin past, wij doen het werk op het juiste moment.",
        punten: ["Voorjaarsbeurt en snoei", "Hagen knippen", "Jaarrond verzorgd"] },
      { naam: "Vijvers en wellness", foto: "img/water.jpg", pos: "50% 60%", tekst: "Een vijver, zwemvijver of zwembad dat helemaal opgaat in de tuin, met beplanting en bestrating die erbij passen.",
        punten: ["Vijvertuinen", "Zwembaden en spa's", "Waterpartijen"] },
      { naam: "Overkappingen", foto: "img/overkapping.jpg", pos: "50% 45%", tekst: "Een houten overkapping of buitenkeuken als echte buitenkamer, ontworpen en gebouwd als onderdeel van de tuin.",
        punten: ["Houten overkappingen", "Buitenkeuken", "Op maat"] },
      { naam: "Bedrijfstuinen", foto: "img/bedrijf.jpg", pos: "50% 55%", tekst: "Een groen visitekaartje voor uw bedrijf. Als partner van NL Greenlabel maken we uw terrein ook meetbaar duurzamer, bijvoorbeeld met een sedumdak.",
        punten: ["Ontwerp, aanleg en onderhoud", "Sedumdaken", "NL Greenlabel-partner"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen waar we *trots op zijn*",
    tekst: "Een greep uit tuinen die we ontwierpen en aanlegden.",
    items: [
      { foto: "img/p1.jpg", label: "Tuin met zwembad", sub: "Ontwerp en aanleg", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Vijvertuin", sub: "Beplanting en water" },
      { foto: "img/p3.jpg", label: "Lounge onder de overkapping", sub: "Buitenkamer", pos: "50% 70%" },
      { foto: "img/p4.jpg", label: "Voortuin vol bloei", sub: "Aanleg en beplanting", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Natuurlijke vijver", sub: "Wellness", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Van het eerste gesprek tot de oplevering overleggen we veel met u.",
    stappen: [
      { naam: "Kennismaken", tekst: "Een vrijblijvend gesprek bij u thuis, met een bak koffie. We bekijken de tuin en meten hem op." },
      { naam: "Ontwerp in 3D", tekst: "Uw wensen worden een compleet tuinplan in 3D, dat we uitgebreid met u doornemen." },
      { naam: "Heldere offerte", tekst: "Een duidelijke, gespecificeerde offerte, zodat u precies weet waar u aan toe bent." },
      { naam: "Aanleg", tekst: "Na uw akkoord plannen we de aanleg in. Sem is in die fase uw vaste aanspreekpunt." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { tekst: "Van zandvlakte tot sfeervolle tuin zonder zorgen. … De bestrating, niet simpel door de ronde vormen, is super strak gelegd. Echt vakwerk.", naam: "Cor R." },
      { tekst: "De mannen van Florisant hebben onze hele tuin aangepakt. Van samen ontwerpen tot tijdens de aanleg oplossingen vinden voor dingen die we tegen kwamen. Er is netjes gewerkt en alles steeds schoon achtergelaten.", naam: "Maaike van den B." },
      { tekst: "Na een aangenaam kennismakingsgesprek … kregen we een duidelijke offerte welke vergezeld ging met kleurrijke afdrukken hoe onze tuin zou worden. … Wij zijn erg blij met het resultaat.", naam: "Frits van B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een vaste ploeg *vakmensen*",
    rol: "Eigenaren Mark Vlasman en Sem Loonen",
    tekst: [
      "Mark Vlasman is oprichter en ontwerper. Hij laat zich inspireren door de natuur, architectuur en de verhalen van mensen, en vertaalt dat naar een doordacht ontwerp.",
      "Sem Loonen begon als voorman en is nu mede-eigenaar. Hij vormt de schakel tussen ontwerp en uitvoering, maakt de offertes en de planning, en is tijdens de aanleg uw vaste aanspreekpunt. Samen met een vaste ploeg vakmensen, met een flinke dosis Brabantse gezelligheid."
    ],
    foto: "img/team.jpg", fotoPos: "50% 35%", fotoAlt: "Hovenier van Florissant Tuinen aan het werk met de heggenschaar",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Oosterhout en omgeving",
    tekst: "Vanuit Oosteind werken we in een straal van zo'n 25 kilometer rond Oosterhout.",
    plaatsen: ["Oosterhout", "Breda", "Tilburg", "Etten-Leur", "Oosteind"]
  },

  faq: [
    { v: "Komen jullie vrijblijvend langs?", a: "Ja. In een vrijblijvend oriëntatiegesprek bij u thuis bespreken we uw ideeën en bekijken we de tuin." },
    { v: "Kan ik alleen een ontwerp laten maken?", a: "Zeker. Na het ontwerp kiest u zelf: de aanleg in eigen beheer, of door Florissant Tuinen." },
    { v: "Hoe werkt het onderhoud?", a: "U kiest uit drie pakketten: één voorjaarsbeurt per jaar, twee beurten inclusief hagen, of 8 tot 12 beurten per jaar zodat de tuin altijd netjes is." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja. We ontwerpen, leggen aan en onderhouden bedrijfstuinen, en denken mee over verduurzaming en subsidies." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Klaar voor een tuin *om in te leven?*",
    tekst: "Plan een vrijblijvende kennismaking. We komen graag bij u langs."
  },

  contact: {
    titel: "Vraag een *vrijblijvende* offerte aan",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen snel contact met u op, of bel ons direct.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Vijver of wellness", "Overkapping", "Bedrijfstuin"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 10 bij 15 meter, nieuw terras, overkapping en beplanting"
  }
};

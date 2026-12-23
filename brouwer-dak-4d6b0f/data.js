// Brouwer Dakdekkers (Wateringen). Bron: brouwerdakdekkers.nl (23-12) + Google (4,9 / 38).
window.SITE = {
  naam: "Brouwer Dakdekkers",
  plaats: "Wateringen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in het Westland, familiebedrijf sinds 1963",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 56,
  kleuren: { brand: "#232224", accent: "#ec4a42", ink: "#171618", bg: "#f5f4f3", paper: "#fdfcfc", sand: "#e8e6e4", line: "#d9d6d3", muted: "#66625f" },
  telefoon: "06 42 81 28 50",
  telefoonIntl: "31642812850",
  telefoon2: "0174 251 023",
  email: "info@brouwerdakdekkers.nl",
  adres: ["'s-Gravenzandseweg 16 D", "2291 PE Wateringen"],
  google: { score: "4,9", aantal: "38" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf uit Wateringen. Platte daken, pannendaken, leien, zink, koper en lood in het Westland en omstreken.",

  hero: { donker: true,
    regels: ["Voor een", "betrouwbaar dak."],
    tekst: "Al ruim 60 jaar vertrouwen mensen in het Westland hun dak toe aan onze familie. Van bitumen en pannen tot leien en zinkwerk.",
    foto: "img/hero.jpg", fotoPos: "4% 45%", fotoPosMobiel: "8% 70%",
    fotoAlt: "Zwarte bussen van Brouwer Dakdekkers voor het bedrijfspand",
    punten: ["Sinds 1963", "10 jaar garantie", "Geen voorrijkosten"]
  },

  marquee: ["Bitumen daken", "Pannendaken", "Leiendaken", "Groendaken", "Zinkwerk", "Koperwerk", "Loodwerk", "Dakgoten"],

  intro: {
    kicker: "Familiebedrijf uit het Westland",
    tekst: "In 1963 begon Henk Brouwer met 500 gulden van zijn schoonvader. Nu runnen zijn zoon Toon en kleinzoons Wesley en Jack de zaak. Het werk is veranderd, de zorg waarmee we het doen niet.",
    stats: [
      { getal: "1963", label: "het jaar waarin Henk Brouwer begon" },
      { getal: "10 jaar", label: "garantie op ons werk en onze materialen" },
      { getal: "3e", label: "generatie in het familiebedrijf" }
    ]
  },

  keurmerkenTitel: "Aangesloten bij",
  keurmerken: [{ naam: "Koninklijke Metaalunie", sub: "Ondernemersorganisatie voor de metaal" }],

  diensten: {
    titel: "Voor elk dak een passende oplossing",
    tekst: "De ene dag een kerkdak, de andere dag een schuur. We werken alleen met A-kwaliteit materialen.",
    items: [
      { naam: "Zink, koper en lood", foto: "img/zinkgoot.jpg", pos: "50% 60%",
        tekst: "Dakgoten, dakkapellen, gevels en hele daken van zink of koper. Ambachtelijk werk waar we in gespecialiseerd zijn.",
        punten: ["Dakgoten en regenpijpen", "Roeven- en felsdaken", "Loodwerk bij schoorsteen en gevel"], soort: "Zink, koper of lood" },
      { naam: "Bitumen daken", foto: "img/ploeg.jpg", pos: "50% 30%",
        tekst: "Voor platte daken. We kijken naar de hele opbouw, dus ook naar isolatie, condens en windbelasting.",
        punten: ["Nieuw of renovatie", "Met isolatie"], soort: "Plat dak" },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 40%",
        tekst: "Keramische of betonnen pannen, voor een renovatie of een nieuwbouwwoning. We helpen u graag kiezen.",
        punten: ["Keramisch", "Beton"], soort: "Pannendak" },
      { naam: "Leiendaken", foto: "img/leien.jpg", pos: "50% 45%",
        tekst: "Natuurleien gaan een leven lang mee en vragen weinig onderhoud. Kunstleien zijn een voordeliger alternatief.",
        punten: ["Natuurleien", "Kunstleien"], soort: "Leiendak" }
    ],
    meer: [
      { naam: "Groendaken", tekst: "Duurzaam, goed voor het milieu en isolerend. We leggen ze in verschillende systemen en opbouwen." },
      { naam: "Lekkage", tekst: "Gele kringen of schimmel op het plafond? Wacht niet te lang, dan blijft de schade beperkt." }
    ]
  },

  galerij: {
    kicker: "Projecten", vorm: "recht",
    titel: "Daar zijn we trots op",
    tekst: "Van kerkdak tot veranda, in het Westland en Den Haag.",
    items: [
      { foto: "img/leien.jpg", label: "Leiendak", sub: "Den Haag" },
      { foto: "img/kerk.jpg", label: "Renovatie kerk", sub: "Honselersdijk" },
      { foto: "img/ronde.jpg", label: "Rond dakraam in zink", sub: "Nieuwbouw Naaldwijk" },
      { foto: "img/groendak.jpg", label: "Groendak op veranda", sub: "Naaldwijk", pos: "45% 50%" },
      { foto: "img/maassluis.jpg", label: "Nieuw pannendak", sub: "Maassluis", pos: "60% 50%" },
      { foto: "img/denhaag.jpg", label: "Bitumen dak", sub: "Den Haag", pos: "25% 50%" },
      { foto: "img/zinkgoot2.jpg", label: "Zinken goot", sub: "Naaldwijk", pos: "40% 50%" },
      { foto: "img/rol.jpg", label: "Dakrenovatie", sub: "Monster", pos: "50% 40%" }
    ]
  },

  garantie: {
    titel: "10 jaar garantie op uw dak",
    tekst: "We willen dat u zo lang mogelijk plezier heeft van uw dak. Is er toch iets aan de hand? Dan lossen we het op. De garantie geldt voor ons werk én voor de materialen.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: ["Alleen A-kwaliteit materialen", "Advies na een bezoek op locatie", "Vrijblijvende offerte op maat", "Geen voorrijkosten"]
    }
  },

  werkwijze: {
    titel: "Van aanvraag tot nieuw dak",
    foto: "img/dakkapel.jpg", fotoAlt: "Leiendak met zinken dakkapellen", fotoPos: "50% 50%",
    stappen: [
      { naam: "Uw aanvraag", tekst: "Bel, app of vul het formulier in. Een foto van het dak helpt." },
      { naam: "We komen kijken", tekst: "Onze vakmannen bekijken de situatie bij u thuis. Zonder voorrijkosten." },
      { naam: "Advies en offerte", tekst: "U krijgt passend advies en een vrijblijvende offerte op maat." },
      { naam: "Aan de slag", tekst: "Ons eigen team legt uw dak, met 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Dit zeggen klanten",
    items: [
      { tekst: "Het werk is perfect uitgevoerd, volgens de vooraf gemaakte afspraken en de afgesproken prijs. Zowel Toon Brouwer als zijn zoons en ook de overige medewerkers zijn zeer kundig en correct en plezierig in de communicatie.", naam: "Fam. van Veen" },
      { tekst: "Hun reputatie maken ze volledig waar. … Ze werken snel maar ook zorgvuldig en netjes. Ik ben zéér tevreden over het geleverde werk voor een nette prijs.", naam: "Kees S." },
      { tekst: "Recent onze dakgoot van 40 jaar oud vervangen en de dakbedekking van onze schuur. Topwerk met vakmensen. Snel en zorgvuldig uitgevoerd.", naam: "John W." }
    ]
  },

  over: {
    kicker: "Over ons",
    titel: "Drie generaties Brouwer",
    rol: "Toon, Wesley en Jack Brouwer",
    tekst: [
      "Henk Brouwer begon in 1963 een loodgietersbedrijf in Honselersdijk. In 1985 nam zijn zoon Toon het over. Het bedrijf groeide door tot dertig man.",
      "Met zoveel mensen bleef er weinig tijd over voor het vak zelf. Daarom begon Toon in 2017 samen met zijn zoons Wesley en Jack opnieuw, met waar hun hart ligt: daken."
    ],
    foto: "img/maassluis.jpg", fotoPos: "70% 60%", fotoAlt: "Dakdekker in shirt van Brouwer op de steiger",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "In het Westland en omstreken",
    tekst: "Woont u net buiten het Westland? Dan komen we ook graag kijken.",
    plaatsen: ["Naaldwijk", "Monster", "Wateringen", "Maassluis", "Den Haag", "Westland"]
  },
  faq: [
    { v: "Rekenen jullie voorrijkosten?", a: "Nee. We komen bij u langs om het dak te bekijken en daarna krijgt u een vrijblijvende offerte." },
    { v: "Hoe zit het met garantie?", a: "U krijgt tien jaar garantie op ons werk en op de materialen die we leveren." },
    { v: "Natuurleien of kunstleien?", a: "Natuurleien zijn duurder, maar gaan een leven lang mee. Kunstleien kosten minder en zijn na ongeveer twintig jaar aan vervanging toe." },
    { v: "Doen jullie ook nieuwbouw?", a: "Ja, we werken aan renovaties en aan nieuwbouw." }
  ],

  band: { foto: "img/denhaag.jpg", fotoPos: "50% 45%", titel: "Toe aan een nieuw dak?", tekst: "We komen graag bij u kijken, zonder voorrijkosten." },

  contact: {
    titel: "Vertel ons over uw dak",
    tekst: "Vul het formulier in of stuur een WhatsApp met een foto. Bellen kan natuurlijk ook.",
    onderwerpen: ["Plat dak", "Pannendak", "Leiendak", "Zink, koper of lood", "Groendak", "Lekkage"],
    voorbeeld: "Bijvoorbeeld: zinken dakgoot vervangen en schuurdak vernieuwen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

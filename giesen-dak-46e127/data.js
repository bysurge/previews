// Dakdekkersbedrijf Giesen (Venlo). Bron: dakdekkersbedrijfgiesen.nl (8-12) + Google (4,8 / 40). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). Hero = nieuw pannendak met dakkapel (Google-profiel).
window.SITE = {
  naam: "Dakdekkersbedrijf Giesen",
  kortNaam: "Giesen",
  plaats: "Venlo",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Venlo en omstreken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#191c22", accent: "#d42a1f" },
  telefoon: "06 48 40 92 55",
  telefoonIntl: "31648409255",
  telBel: "+31648409255",
  email: "info@dakdekkersbedrijfgiesen.nl",
  adres: ["Amber 9", "5912 PS Venlo"],
  google: { score: "4,8", aantal: "40" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Venloos familiebedrijf sinds 1990. Pannendaken, dakrenovatie, dakkapellen, dakramen, zinken dakgoten en platte daken, alles in eigen beheer.",

  hero: {
    regels: ["Een dak", "waar u op", "kunt bouwen."],
    tekst: "Dakdekkersbedrijf Giesen is een Venloos familiebedrijf. Nieuwe daken, dakrenovatie, dakkapellen, dakramen en dakgoten, alles in eigen beheer.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuw pannendak met strakke dakkapel",
    donker: true,
    punten: ["Familiebedrijf sinds 1990", "Alles in eigen beheer", "Vrijblijvende offerte op maat"]
  },

  marquee: ["Dakpannen", "Leien", "Dakrenovatie", "Dakisolatie", "Dakkapellen", "Dakramen", "Zinken dakgoten", "Hemelwaterafvoer", "Platte daken", "Dakplaten"],

  intro: {
    kicker: "Familiebedrijf uit Venlo",
    tekst: "Al meer dan dertig jaar staan we voor service, zekerheid en eerlijk advies. We werken voor particulieren, aannemers, projectontwikkelaars en woningstichtingen, en doen alles in eigen beheer. Zo weet u zeker dat de kwaliteit klopt.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "40", tel: 40, label: "Google-reviews" },
      { getal: "1990", label: "Familiebedrijf sinds" },
      { getal: "30+", label: "Jaar ervaring" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van een nieuw pannendak tot een zinken dakgoot. We komen eerst kijken en geven eerlijk advies.",
    items: [
      { naam: "Nieuw dak", foto: "img/daken.jpg", pos: "50% 50%",
        tekst: "Duurzame, hoogwaardige daken met dakpannen of leien, die jarenlang bescherming bieden en passen bij uw woning.",
        punten: ["Dakpannen en leien", "Ook prefab dakconstructies", "Passend bij uw woning"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Is uw dak toe aan vernieuwing? We vervangen het dakbeschot door goed geïsoleerde dakplaten en leggen nieuwe pannen. Zo gaat uw dak weer jaren mee en bespaart u op energie.",
        punten: ["Betere isolatie", "Ook bij asbest dakbeschot", "Zonnepanelen de- en hermonteren"] },
      { naam: "Dakkapel", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Een dakkapel op maat voor meer ruimte en licht. Met plat dak of met een pannendak in de stijl van uw woning, volledig in eigen beheer.",
        punten: ["Volledig op maat", "Plat of schuin dak", "Plaatsen en vervangen"] },
      { naam: "Dakramen", foto: "img/dakraam.jpg", pos: "50% 45%",
        tekst: "VELUX-dakramen en dakramen op maat, voor meer daglicht en ventilatie. Ook rolluiken, zonwering en raamdecoratie.",
        punten: ["VELUX en maatwerk", "Rolluiken en zonwering", "Advies ter plaatse"] },
      { naam: "Dakgoten en zinkwerk", foto: "img/dakgoten.jpg", pos: "50% 50%",
        tekst: "Bakgoten, mastgoten en kilgoten in zink, koper en lood, plus de hemelwaterafvoer. Ook voor het schoonmaken van uw dakgoten.",
        punten: ["Zink, koper en lood", "Hemelwaterafvoer", "Dakgoten schoonmaken"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Bitumen dakbedekking voor uw aanbouw, serre, schuur of dakkapel. Sterk, waterdicht en jarenlang bestand tegen weer en wind.",
        punten: ["Bitumen dakleer", "Aanbouw, serre of schuur", "Ook dakisolatie"] }
    ]
  },

  voorNa: {
    titel: "Zie het verschil",
    tekst: "Sleep over de foto. Links het oude dak, rechts het nieuwe pannendak.",
    items: [
      { naam: "Nieuw pannendak", voor: "img/voor.jpg", na: "img/na.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk in en rond Venlo",
    tekst: "Een greep uit onze projecten, van woonhuis tot de bijzondere dakvorm van Bakkerij 'Ut Bruedje' in Venlo-West.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw dak met dakkapel en zonnepanelen", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Pannendak vernieuwd", sub: "Nieuw dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Bakkerij 'Ut Bruedje', Venlo-West", sub: "Bijzondere dakvorm", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Woonhuis met nieuw dak", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Dakkapel strak afgewerkt", sub: "Dakkapel", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken vooraf, en die komen we na.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Dakkapel in aanbouw met steiger",
    stappen: [
      { naam: "Contact", tekst: "U neemt contact met ons op voor een vrijblijvende offerte." },
      { naam: "Bezoek", tekst: "We komen bij u langs om het werk te bekijken en te bespreken." },
      { naam: "Offerte op maat", tekst: "U ontvangt een duidelijke offerte, zonder verrassingen achteraf." },
      { naam: "Inplannen", tekst: "Daarna plannen we de werkzaamheden samen met u in." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vanaf het eerste contact een duidelijke, no-nonsense offerte zonder verrassingen. Afspraak is afspraak en alles is uitgevoerd zoals vooraf besproken. … Na afloop werd alles keurig opgeruimd achtergelaten.", naam: "Dennis van H." },
      { tekst: "Volledige dakrenovatie (isolatie, dakramen, verwijderen van schoorstenen, dakgoot, aftimmeren dakgevel en goot, zonnepanelen de-/monteren) laten uitvoeren. Vakkundig, net, vriendelijk, gezellig team.", naam: "Tessa S." },
      { tekst: "Samen om de tafel gezeten met de offerte maken en precies wat op de offerte stond zijn ze na gekomen. … Van dak tot dakgoot en ook het timmerwerk is echt mooi geworden.", naam: "Dave van R." },
      { tekst: "Relaxte, nette en sociale vakmannen. Ze hebben ons dak voorzien van nieuwe folie, latten en pannen. … Van begin tot eind fijn contact gehad, werk goed uitgevoerd en alles netjes achter gelaten.", naam: "Rik T." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een familiebedrijf uit Venlo",
    tekst: [
      "Dakdekkersbedrijf J. Giesen en Zn. is sinds 1990 een vertrouwd adres in Venlo en omstreken. We staan voor service, zekerheid en een open en eerlijke aanpak.",
      "Ons team, met onder anderen Gerard, John en Sven, doet alles in eigen beheer: van dakpannen en leien tot dakkapellen, dakramen en zinkwerk. Een aparte loodgieter inschakelen is niet nodig.",
      "Ook voor reparaties en onderhoud aan uw dak staan we graag voor u klaar."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Gerard, John en Sven van Dakdekkersbedrijf Giesen",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Venlo en omstreken",
    tekst: "We werken vooral in Venlo en omgeving, voor particulieren, aannemers, projectontwikkelaars en woningstichtingen.",
    plaatsen: ["Venlo", "Venlo-West", "Omstreken"]
  },

  faq: [
    { v: "Met welke materialen werken jullie?", a: "Dakpannen, natuur- en kunstleien, dakplaten en bitumen, en voor dakgoten zink, koper en lood." },
    { v: "Plaatsen jullie ook dakkapellen?", a: "Ja, volledig op maat en in eigen beheer, met een plat dak of met een pannendak in de stijl van uw woning. Voor een dakkapel met een schuin dak is altijd een vergunning nodig." },
    { v: "Kunnen jullie mijn dak ook isoleren?", a: "Ja. Bij een dakrenovatie vervangen we het dakbeschot door goed geïsoleerde dakplaten. Dat bespaart energie en maakt uw woning comfortabeler." },
    { v: "Hoe vaak moeten mijn dakgoten schoon?", a: "Minimaal één keer per jaar. Zo voorkomt u verstoppingen, onkruid en lekkage. We maken ze graag voor u schoon." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 45%",
    titel: "Is uw dak toe aan vernieuwing?",
    tekst: "Vraag een vrijblijvende offerte aan. We komen langs, bespreken het werk en u krijgt een duidelijke offerte op maat."
  },

  contact: {
    titel: "Vraag vrijblijvend een offerte aan",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Nieuw dak", "Dakrenovatie", "Dakkapel", "Dakraam", "Dakgoten", "Plat dak", "Reparatie of onderhoud"],
    voorbeeld: "Bijvoorbeeld: pannendak van ca. 1970, we willen het laten vernieuwen en isoleren",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

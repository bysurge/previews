// Fast and Top (Rosmalen). Bron: fastandtop.nl (23-12) + Google (5,0 / 30). Alleen eigen foto's; de stock/AI-beelden van hun site zijn niet gebruikt.
window.SITE = {
  naam: "Fast and Top",
  plaats: "Rosmalen",
  vak: "Dakspecialist",
  titelExtra: "Dakonderhoud en dakrestauratie in Brabant",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 54,
  kleuren: { brand: "#262321", accent: "#f5821f", ink: "#211e1c", bg: "#f6f4f1", paper: "#fdfcfa", sand: "#ebe6df", line: "#ddd6cc", muted: "#69625b" },
  telefoon: "06 11 27 11 97",
  telefoonIntl: "31611271197",
  email: "info@fastandtop.nl",
  adres: ["Kruisstraatse Akkers 21, A3", "5249 JM Rosmalen"],
  google: { score: "5,0", aantal: "30" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App Jack",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakonderhoud, dakreparatie en schoorstenen in Noord-Brabant. De juiste man op de juiste plaats.",

  hero: { donker: true,
    regels: ["Uw dak weer", "als nieuw."],
    tekst: "Jack Kunkels reinigt, coat en herstelt pannendaken in heel Brabant. Met eerlijk advies, ook als iets niet hoeft.",
    foto: "img/hero.jpg", fotoPos: "12% 50%", fotoPosMobiel: "16% 50%",
    fotoAlt: "Jack Kunkels voor de bus van Fast and Top",
    punten: ["Vrijblijvende offerte", "Garantie op herstelwerk", "VCA-gediplomeerd"]
  },

  marquee: ["Dakpannen reinigen", "Impregneren", "Dakpannen coaten", "Nokvorsten", "Dakreparatie", "Dakinspectie", "Dakgoten", "Schoorsteenvegen"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "De spoedservice is 24/7 bereikbaar. Bel direct of stuur een foto."
  },

  intro: {
    kicker: "Dakonderhoud uit Rosmalen",
    tekst: "Een verweerd dak hoeft lang niet altijd vervangen te worden. Dakpannen gaan tientallen jaren mee, als je ze op tijd reinigt, beschermt en herstelt."
  },

  diensten: {
    titel: "Alles om uw dak goed te houden",
    tekst: "Van een schone dakgoot tot een compleet gecoat pannendak. U hoort eerst wat er nodig is, en wat niet.",
    items: [
      { naam: "Dakpannen reinigen", foto: "img/reinigen.jpg", pos: "50% 50%",
        tekst: "Mos en algen houden vocht vast en versnellen de slijtage. Na een grondige reiniging kan uw dak er weer jaren tegen.",
        punten: ["Mos, algen en groene aanslag weg", "Minder kans op vorstschade"] },
      { naam: "Dakpannen impregneren", foto: "img/impregneren.jpg", pos: "72% 50%",
        tekst: "Een waterafstotende laag die blijft ademen. Zo blijft uw dak na de reiniging langer schoon.",
        punten: ["Eerst reinigen en laten drogen", "Vuil en vocht hechten minder snel"] },
      { naam: "Dakpannen coaten", foto: "img/coaten.jpg", pos: "42% 50%",
        tekst: "Een sterke beschermlaag die de kleur van uw dak meteen opfrist. Uw huis ziet er weer verzorgd uit.",
        punten: ["Bescherming tegen regen, vorst en zon", "Kleur opgefrist of vernieuwd"] },
      { naam: "Nokvorsten", foto: "img/nok.jpg", pos: "50% 45%",
        tekst: "Oude specie wordt bros en dan komen nokvorsten los te liggen. We schroeven ze waterdicht vast of plaatsen een nieuwe, ventilerende nok.",
        punten: ["Vastzetten of opnieuw aansmeren", "Ventilerende nok met rvs-schroeven"] },
      { naam: "Dakreparatie en inspectie", foto: "img/reparatie.jpg", pos: "50% 50%", soort: "Reparatie of inspectie",
        tekst: "Kapotte pannen, een lekkage of gewoon twijfel over uw dak? We kijken alles na en herstellen wat nodig is.",
        punten: ["Pannendak, hellend dak en plat dak", "Nok, lood, goten en schoorsteen nagekeken"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Grondig geveegd en netjes achtergelaten. Met camera-inspectie als u wilt weten hoe het kanaal erbij ligt.",
        punten: ["Vegen met veegbewijs", "Camera-inspectie", "Schoorsteenkap plaatsen"] }
    ],
    meer: [
      { naam: "Dakgoten reinigen", tekst: "Goten leeg en schoon, en meteen gecontroleerd op slijtage en schade." },
      { naam: "Zonnepanelen schoonmaken", tekst: "Vuil en aanslag eraf, zodat uw panelen weer goed hun werk doen." }
    ]
  },

  voorNa: {
    titel: "Halverwege en klaar",
    tekst: "Sleep over de foto. Links is de helft van het dak nog niet gecoat, rechts is het af.",
    items: [{ naam: "Pannendak gecoat", voor: "img/half.jpg", na: "img/klaar.jpg" }],
    paar: { voor: "img/denhaag-voor.jpg", na: "img/denhaag-na.jpg", tekst: "Monumentaal pand in Den Haag: gereinigd, geïmpregneerd en gecoat." }
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Van rijtjeshuis tot kasteel",
    tekst: "Een paar daken waar we aan gewerkt hebben, in Nederland en België.",
    items: [
      { foto: "img/huy.jpg", label: "Château du Fond l'Évêque", sub: "Huy, België", pos: "45% 50%" },
      { foto: "img/denhaag-na.jpg", label: "Monumentaal pand", sub: "Den Haag", pos: "40% 50%" },
      { foto: "img/hoogwerker.jpg", label: "Pannendak gecoat", sub: "Met de hoogwerker", pos: "50% 50%" },
      { foto: "img/bus.jpg", label: "Aan het werk", sub: "Pannendak reinigen", pos: "55% 50%" },
      { foto: "img/woning.jpg", label: "Vrijstaande woning", sub: "Dakpannen gecoat", pos: "45% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo gaat het in zijn werk",
    tekst: "U weet vooraf wat er gebeurt en ziet op foto's wat we op uw dak aantreffen.",
    foto: "img/leien.jpg", fotoAlt: "Leien dak met kleine dakkapellen", fotoPos: "45% 50%",
    stappen: [
      { naam: "Kijken", tekst: "We komen vrijblijvend langs en bekijken uw dak." },
      { naam: "Eerlijk advies", tekst: "U hoort wat nodig is en krijgt een duidelijke offerte." },
      { naam: "Aan het werk", tekst: "Reinigen, laten drogen en daarna impregneren, coaten of herstellen." },
      { naam: "Samen nakijken", tekst: "We controleren het resultaat en laten alles netjes achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Leistenen dak gereinigd, ontmost en gecoat door Fast and Top! Jack is een echte vakman. Hij reageert snel op vragen en de offerte was duidelijk en snel ontvangen. Afspraken worden netjes nagekomen.", naam: "Anouk B." },
      { tekst: "Tijdens het vegen bleek dat de nokvorsten niet vastzaten en dat er een kapotte dakpan op het dak lag. … Alles werd duidelijk vastgelegd met foto's en video's. … Transparant, betrouwbaar en vakbekwaam.", naam: "Joël L." },
      { tekst: "Jack heeft onze dak gereinigd en gecoat! Wat een verschil, Jack is echt een vakman, komt afspraken na, geeft goed advies, neemt je mee in het proces. … ons huis lijkt weer als nieuw.", naam: "Narges K." }
    ]
  },

  over: {
    kicker: "Over Jack", navNaam: "Over Jack",
    titel: "Jack Kunkels",
    rol: "De man achter Fast and Top",
    tekst: [
      "Jack komt uit een kermisfamilie van vijf generaties en is zijn hele leven al ondernemer. In 2018 schoolde hij zich om naar schoorsteen- en daktechniek, omdat hij graag buiten werkt en graag problemen van mensen oplost.",
      "Zijn uitgangspunt is simpel: de klant helpen. U krijgt eerlijk advies, ook als dat betekent dat iets helemaal niet nodig is."
    ],
    foto: "img/jack.jpg", fotoPos: "72% 50%", fotoAlt: "Jack Kunkels bij zijn bus",
    knop: "Stuur Jack een bericht"
  },

  werkgebied: {
    titel: "Vooral in Noord-Brabant",
    tekst: "Vanuit Rosmalen werken we dagelijks in Brabant. Voor grotere dakprojecten komen we door heel Nederland."
  },

  faq: [
    { v: "Moet mijn oude dak vervangen worden?", a: "Vaak niet. Dakpannen gaan tientallen jaren mee. Met reinigen en de juiste behandeling is vervangen in veel gevallen niet nodig." },
    { v: "Wat is het verschil tussen impregneren en coaten?", a: "Impregneren is een waterafstotende laag die blijft ademen. Een coating sluit de pannen af en frist ook de kleur van uw dak op." },
    { v: "Hoe vaak moet ik mijn dak laten nakijken?", a: "Ongeveer om de vijf jaar. Zo ziet u losse pannen of aangetast hout op tijd." },
    { v: "Krijg ik garantie?", a: "Ja, u krijgt garantie op het herstelwerk dat we uitvoeren." }
  ],

  band: { foto: "img/denhaag-na.jpg", fotoPos: "50% 40%", titel: "Benieuwd wat uw dak nodig heeft?", tekst: "Stuur een foto of bel even. Jack komt vrijblijvend kijken." },

  contact: {
    titel: "Vertel over uw dak",
    tekst: "Is Jack aan het werk, dan neemt hij niet altijd direct op. Stuur een WhatsApp of vul het formulier in, dan hoort u snel van hem.",
    onderwerpen: ["Dakpannen reinigen", "Dakpannen impregneren", "Dakpannen coaten", "Nokvorsten", "Reparatie of inspectie", "Schoorsteen"],
    voorbeeld: "Bijvoorbeeld: pannendak met mos laten reinigen en coaten",
    belofte: "Jack neemt zo snel mogelijk contact met u op."
  }
};

// Autobedrijf Doornink, Deventer. Bronnen: autobedrijfdoornink.nl en hun Google-profiel (23-12-2026).
// Foto's: 360-graden-foto's van hun Google-profiel, omgezet naar gewone foto's.
// APK-prijs bewust weggelaten: hun site noemt op de ene pagina 45 euro en op de andere 35 euro.
window.SITE = {
  naam: "Autobedrijf Doornink",
  kortNaam: "Doornink",
  vak: "Autogarage",
  plaats: "Deventer",
  kleuren: { merk: "#0d4da1" },
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 48,
  telefoon: "0570 623 227",
  whatsapp: false,
  email: "info@autobedrijfdoornink.nl",
  kvk: "08121381",
  adres: ["Elbingstraat 6", "7418 EP Deventer"],
  adresExtra: "Op industrieterrein Kloosterlanden.",
  ctaTekst: "Afspraak maken",

  openingstijden: {
    ma: [["08:00", "12:30"], ["13:00", "17:30"]], di: [["08:00", "12:30"], ["13:00", "17:30"]], wo: [["08:00", "12:30"], ["13:00", "17:30"]],
    do: [["08:00", "12:30"], ["13:00", "17:30"]], vr: [["08:00", "12:30"], ["13:00", "17:30"]], za: null, zo: null
  },

  keurmerken: [{ naam: "BOVAG", sub: "Erkend bedrijf" }, { naam: "RDW", sub: "Erkend" }],

  hero: {
    regels: ["Eerlijk onderhoud", "voor elke auto"],
    tekst: "APK, onderhoud en reparatie voor alle merken, bij Erik en Jessica Doornink in Deventer.",
    foto: "img/hero.jpg", fotoPos: "60% 55%", fotoPosMobiel: "72% 50%",
    fotoAlt: "De werkplaats van Autobedrijf Doornink met een blauwe auto op de brug",
    punten: ["Universeel garagebedrijf", "Leenfiets, of een leenauto in overleg", "In Deventer sinds 2004"]
  },

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "50% 35%", fotoAlt: "Blauwe auto op de brug in de werkplaats",
    noot: "Wilt u vooraf een prijs weten? Vraag ons gerust om een vrijblijvende prijsopgave.",
    items: [
      { naam: "APK", tekst: "Alleen op afspraak. Moet er iets gemaakt worden voor de keuring, dan overleggen we dat altijd eerst met u." },
      { naam: "Grote beurt", tekst: "Hetzelfde onderhoudsprogramma als bij de dealer. Neemt u de APK erbij, dan betaalt u daarvan alleen de afmeldkosten." },
      { naam: "Kleine beurt", tekst: "Samen met een APK krijgt u 15% korting op de APK." },
      { naam: "Reparatie", tekst: "Voor alle reparaties, ook aan de elektronica. We hebben moderne uitleesapparatuur." },
      { naam: "Airco", tekst: "Ook voor de airco-service van uw auto kunt u bij ons terecht." },
      { naam: "Wintercheck", tekst: "Controle op meer dan 30 punten. We kijken ook naar de accu en de motor." }
    ]
  },

  werkplaats: {
    titel: "Hier staat uw auto",
    items: [
      { foto: "img/werkplaats-1.jpg", label: "Onze werkplaats aan de Elbingstraat", pos: "50% 55%" },
      { foto: "img/werkplaats-2.jpg", label: "Auto op de brug", pos: "45% 45%" },
      { foto: "img/werkplaats-3.jpg", label: "Ruimte voor meerdere auto's tegelijk", pos: "50% 50%" },
      { foto: "img/werkplaats-4.jpg", label: "Motorkap open", pos: "50% 60%" },
      { foto: "img/werkplaats-5.jpg", label: "De balie", pos: "50% 60%" }
    ]
  },

  over: {
    titel: "Het bedrijf van Erik en Jessica",
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoPosMobiel: "50% 40%", fotoAlt: "Het pand van Autobedrijf Doornink aan de Elbingstraat in Deventer",
    tekst: [
      "Erik was monteur en later chef werkplaats bij dealers in de regio. In 2004 begon hij voor zichzelf aan de Ceintuurbaan in Deventer. Samen met zijn vrouw Jessica bouwde hij het bedrijf op.",
      "Dat pand werd te klein. Sinds 2010 zitten we aan de Elbingstraat 6. Wat niet veranderde: een persoonlijke benadering, goede service en eerlijkheid.",
      "We doen niet aan stuntprijzen voor de APK. Zo hoeven we u ook niets te verkopen wat niet nodig is."
    ],
    team: [{ naam: "Erik Doornink", rol: "Eigenaar" }, { naam: "Jessica Doornink", rol: "Runt samen met Erik het bedrijf" }]
  },

  google: { score: "4,7", aantal: 77 },
  reviews: {
    titel: "Wat klanten zeggen",
    link: "https://www.google.com/maps/search/?api=1&query=Autobedrijf+Doornink+Deventer",
    items: [
      { naam: "Edwin S.", tekst: "Vriendelijk, meedenkend, betrouwbaar, vakkennis, eerlijk prijs. In Deventer en omgeving de beste keuze voor een goede garage!", sterren: 5 },
      { naam: "Lei R.", tekst: "Gewoon een normale en eerlijke maar zeldzame garage … Ik ben pas klant maar direct goed gevoel !", sterren: 5 },
      { naam: "T.P. B.", tekst: "Al een paar jaar wordt ik elke keer goed en praktisch geholpen. Ze doen echt hen best om te helpen, zelfs als het heel druk is.", sterren: 5 }
    ]
  },

  occasions: {
    titel: "Op zoek naar een andere auto?",
    tekst: "Onze occasions zijn vaak al verkocht voordat ze op de website staan. Bel dus gerust om te vragen wat er binnen is.",
    knop: "Bekijk de occasions",
    link: "https://www.autobedrijfdoornink.nl/occasions/"
  },

  faq: [
    { v: "Is de APK goedkoper bij een beurt?", a: "Ja. Bij een grote beurt betaalt u voor de APK alleen de afmeldkosten. Bij een kleine beurt krijgt u 15% korting op de APK." },
    { v: "Wat als mijn auto niet door de APK komt?", a: "Dan overleggen we altijd eerst met u voordat we iets repareren. Zo komt u bij het afrekenen niet voor verrassingen te staan." },
    { v: "Kan ik vervangend vervoer krijgen?", a: "U kunt een leenfiets gebruiken. Een leenauto kan ook, in overleg en op afspraak." },
    { v: "Werken jullie aan alle merken?", a: "Ja, we zijn een universeel garagebedrijf. Bij elke beurt volgen we hetzelfde onderhoudsprogramma als de dealer." }
  ],

  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bel ons of vul het formulier in. Wilt u een beurt of een check voor uw vakantie, plan die dan op tijd."
  }
};

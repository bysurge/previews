// Munter Tuinprojecten (Ridderkerk). Bron: muntertuinprojecten.nl (29-11-2026, WordPress-thema uit ~2015, iconen kapot) + Google.
// Foto's: eigen projectfoto's van hun site. De Living-pool-/zwemvijverfoto's uit 2016/03 NIET gebruikt (lijken leveranciersbeeld).
// Geen 06/WhatsApp op site (alleen 078-682 08 25) -> whatsapp:false. Jan Arie Munter = directeur (staat op hun site).
// Google-score 4,1 bewust niet getoond (sjabloon toont 5 volle sterren).
window.SITE = {
  naam: "Munter Tuinprojecten",
  kortNaam: "Munter",
  vak: "Hovenier",
  plaats: "Ridderkerk",
  titelExtra: "Hovenier en tuinontwerper in Ridderkerk",
  logo: "img/logo.svg",
  logoOpFoto: "img/logo-opfoto.svg",
  logoWit: "img/logo-opfoto.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 46,
  kleuren: { brand: "#38443f", accent: "#8f9a2e" },
  telefoon: "078 682 08 25",
  telBel: "+31786820825",
  whatsapp: false,
  email: "info@muntertuinprojecten.nl",
  adres: ["Oudelande 9", "2986 AG Ridderkerk"],
  ctaTekst: "Bespreek uw tuin",
  voetTekst: "Sinds 1940 creatieve hoveniers in Ridderkerk. Tuinontwerp, aanleg, onderhoud en natuurlijke zwemvijvers. Munter. Je eigen wereld.",

  hero: {
    regels: ["Munter.", "Je eigen", "*wereld.*"],
    tekst: "Creatieve hoveniers voor het ontwerp, de aanleg en het onderhoud van uw tuin. Al sinds 1940, vanuit Ridderkerk.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "45% 55%", donker: true,
    fotoAlt: "Villatuin met lange vijver, stapstenen en een breed gazon",
    punten: ["Sinds 1940", "Eigen ontwerpbureau", "22 vaste medewerkers"],
    notitie: { tekst: "Najaarssnoei, bemesten en de tuin winterklaar maken" }
  },

  marquee: ["Tuinontwerp", "Beplantingsplannen", "Tuinaanleg", "Tuinonderhoud", "Zwemvijvers", "Natuurlijke zwembaden", "Tuinverlichting", "Pergola's en tuinmuren"],

  intro: {
    kicker: "Munter Tuinprojecten",
    tekst: "Een tuin met karakter vraagt om *gevoel voor vorm.* Wij ontwerpen, leggen aan en onderhouden, zodat het ontwerp ook over tien jaar nog klopt.",
    stats: [
      { getal: "1940", label: "Opgericht door opa Munter" },
      { getal: "3", label: "Generaties Munter" },
      { getal: "22", label: "Vaste medewerkers" },
      { getal: "2015", label: "Genomineerd voor Tuin van het Jaar" }
    ]
  },

  diensten: {
    titel: "Van eerste schets tot *haarscherpe haag*",
    tekst: "Ontwerp en uitvoering onder één dak, met eigen machines en een vast team.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 55%", tekst: "Ons ontwerpbureau zoekt de harmonie met het huis, het landschap en uw interieur. Spanning en rust, natuur en strakke lijnen, zodat uw tuin een ziel krijgt.",
        punten: ["Schets- en definitief ontwerp", "Verlichtingsplan", "Ook in 3D"] },
      { naam: "Beplantingsplannen", foto: "img/beplanting.jpg", pos: "50% 60%", tekst: "Een gedetailleerd plan met alle planten die in uw tuin komen. Bij complexe plannen zetten we de planten bij de aanleg zelf uit. Ook los, voor uw bestaande tuin.",
        punten: ["Voor nieuwe en bestaande tuinen", "Planten zelf uitgezet", "Ook voor hoveniers en architecten"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 50%", tekst: "We vertalen een krachtig ontwerp in een sprekende tuin. Compleet: van grondwerk en materiaalafvoer tot beplanting en bestrating.",
        punten: ["Bestrating en tuinmuren", "Pergola's en erfafscheidingen", "Verlichting en beregening"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%", tekst: "Vakkundig onderhoud, planmatig of op afroep. Snoeien, bemesten, gazon verzorgen en winterklaar maken. En als een haag deel is van het ontwerp, knippen we hem haarscherp.",
        punten: ["Onderhoudsplan op maat", "Ook alleen specialistisch werk", "Voorjaar en najaar"] },
      { naam: "Zwemvijvers en natuurlijke zwembaden", foto: "img/zwemvijver.jpg", pos: "50% 55%", tekst: "Glashelder water zonder chloor. Een zwemvijver met speelse oevers, een biologisch zwembad, of uw bestaande chloorzwembad omgebouwd.",
        punten: ["Zwemvijvers", "Living-pool", "Ombouw chloorzwembad"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen van *Munter*",
    tekst: "Een greep uit tuinen die we ontwierpen, aanlegden en onderhouden, van stadstuin tot villatuin.",
    items: [
      { foto: "img/g1.jpg", label: "Strakke architectuur", sub: "Ontwerp en aanleg", pos: "50% 75%" },
      { foto: "img/g2.jpg", label: "Klassieke villatuin", sub: "Aanleg" },
      { foto: "img/g3.jpg", label: "Weelderige beplanting", sub: "Recent gerealiseerd" },
      { foto: "img/g4.jpg", label: "Veelzijdige vijvertuin", sub: "Ontwerp en aanleg" },
      { foto: "img/g5.jpg", label: "Weelderige achtertuin", sub: "Aanleg" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Van een eerste gesprek aan de keukentafel tot het onderhoud dat volgt.",
    foto: "img/werkwijze.jpg", fotoPos: "50% 50%", fotoAlt: "Hovenier zet planten uit bij de aanleg",
    stappen: [
      { naam: "Kennismaken bij u thuis", tekst: "We bespreken uw wensen en ideeën en krijgen een beeld van uw woonstijl." },
      { naam: "Schetsontwerp", tekst: "Met foto's en stalen laten we zien welke beplanting en materialen we voor ogen hebben." },
      { naam: "Definitief ontwerp", tekst: "Inclusief beplantings- en verlichtingsplan, en een betrouwbare kostenindicatie." },
      { naam: "Aanleg en onderhoud", tekst: "Ons eigen team legt de tuin aan, en houdt hem daarna in topvorm." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Drie generaties *Munter*",
    rol: "Jan Arie Munter, directeur",
    tekst: [
      "Het begon in 1940: opa Munter ging met de bakfiets langs zijn klanten. Later nam zijn zoon het over, en in 1998 kleinzoon Jan Arie. Sinds 2014 werken we vanuit de Oudelande in Ridderkerk.",
      "Met tweeëntwintig vaste medewerkers en eigen machines, van tractor tot graafmachine, voeren we alles in eigen beheer uit. Naast het hoveniersbedrijf hebben we een eigen tuinontwerpbureau."
    ],
    foto: "img/team.jpg", fotoPos: "50% 25%", fotoAlt: "Het team van Munter Tuinprojecten",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Vanuit Ridderkerk",
    tekst: "Vanuit Ridderkerk werken we voor particulieren en bedrijven in de regio en daarbuiten. Vraag gerust of we bij u komen.",
    plaatsen: ["Ridderkerk", "Barendrecht", "Rotterdam", "Hendrik-Ido-Ambacht", "Zwijndrecht", "Dordrecht", "Alblasserdam", "Krimpen aan den IJssel"]
  },

  faq: [
    { v: "Moet ik ook de aanleg door jullie laten doen?", a: "Nee. U bent na een ontwerp van ons ontwerpbureau vrij in de keuze voor een hovenier. Maar ons eigen team kent het ontwerp natuurlijk het best." },
    { v: "Kan ik alleen een beplantingsplan laten maken?", a: "Ja. Vorm en indeling van uw tuin laten we dan ongemoeid; met een nieuwe beplantingskeuze krijgt de tuin een nieuw karakter." },
    { v: "Doen jullie ook alleen het onderhoud?", a: "Zeker. Planmatig of op afroep, het volledige onderhoud of alleen het specialistische werk." },
    { v: "Kan mijn chloorzwembad een natuurzwembad worden?", a: "Ja. Met een biologisch filtersysteem bouwen we uw bestaande zwembad om, of maken we er een zwemvijver met waterplanten van." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Sluit onze visie aan *op uw wensen?*",
    tekst: "Bespreek uw project met ons. We komen graag bij u langs."
  },

  contact: {
    titel: "Bespreek uw *project*",
    tekst: "Bel of mail ons, of laat hieronder een bericht achter. We nemen snel contact met u op.",
    onderwerpen: ["Tuinontwerp", "Beplantingsplan", "Tuinaanleg", "Tuinonderhoud", "Zwemvijver of natuurlijk zwembad"],
    voorbeeld: "Bijvoorbeeld: nieuwe achtertuin met terras en vijver, en daarna vast onderhoud"
  }
};

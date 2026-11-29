// Egbert Veldhuis Kwekerij & Hovenier (Vaassen). Bron: veldhuishovenier.nl (29-11-2026, alle dienstpagina's) + Google (4,6 uit 11, geen reviewteksten opgehaald).
// Foto's: eigen projectfoto's van hun site (jpg; de webp-albums niet gebruikt). Schetsjes (tuinontwerp-tekening) niet gebruikt: mogelijk stock.
// Voornaam Egbert staat op de site (bedrijfsnaam + Over ons). 06 van Egbert staat alleen op de vacaturepagina's -> niet gebruikt, whatsapp:false.
window.SITE = {
  naam: "Egbert Veldhuis Kwekerij & Hovenier",
  kortNaam: "Veldhuis Hovenier",
  vak: "Hovenier",
  plaats: "Vaassen",
  titelExtra: "Kwekerij en hovenier in Vaassen",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 54,
  kleuren: { brand: "#26422a", accent: "#5f9b2c" },
  telefoon: "0578 57 68 99",
  telBel: "+31578576899",
  whatsapp: false,
  email: "info@veldhuishovenier.nl",
  adres: ["Poelweg 68", "8171 NG Vaassen"],
  google: { score: "4,6", aantal: 11 },
  ctaTekst: "Mail Egbert",
  voetTekst: "Kwekerij en hoveniersbedrijf in Vaassen, sinds 1993. Ontwerp, aanleg, renovatie en onderhoud, met planten van onze eigen kwekerij.",

  hero: {
    regels: ["Een tuin die", "verrast, boeit", "*en inspireert.*"],
    tekst: "Van ontwerp tot aanleg en onderhoud, met planten en bomen van onze eigen kwekerij in Vaassen. Voor particulieren en bedrijven in Vaassen en omgeving.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "45% 60%", donker: true,
    fotoAlt: "Tuin met strakke vijver, natuurstenen terras en houten pergola",
    badge: "Eigen kwekerij sinds 1993",
    punten: ["Eigen kwekerij", "Garantie op producten", "Eerlijk tuinadvies op maat"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Bestrating", "Overkappingen", "Vijvers", "Eigen kwekerij"],

  intro: {
    kicker: "Kwekerij & hovenier",
    tekst: "Een van de weinige hoveniers in de regio *met een eigen kwekerij.* Daardoor kiest u uit een grote voorraad planten en bomen, en weten we precies wat er in uw tuin goed groeit.",
    stats: [
      { getal: "1993", label: "Begonnen met kweken" },
      { getal: "6", label: "Vakmensen in dienst" },
      { getal: "Eigen", label: "Kwekerij in Vaassen" },
      { getal: "4,6", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Het complete *tuinpakket*",
    tekst: "Gespecialiseerd in complete tuinverzorging: van het eerste ontwerp tot vast onderhoud, en alles wat daartussen hoort.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 60%",
        tekst: "We komen persoonlijk bij u langs en bespreken wat u wilt bereiken. Daarna maken we een ontwerp, stemmen het samen af en kiezen de materialen. Zo krijgt u een offerte op maat.",
        punten: ["Persoonlijk bij u thuis", "Ontwerp samen afgestemd", "Offerte op maat"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%",
        tekst: "Van grondwerk en afvoer tot bestrating, schuttingen en tuinhuisjes, en daarna hagen, bomen, planten en graszoden. Met de focus op duurzaam vakwerk.",
        punten: ["Grondwerk en afvoer", "Bestrating en houtwerk", "Beplanting en graszoden"] },
      { naam: "Tuinrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "We nemen de tuin flink onder handen, maar behouden wat bruikbaar is. Het resultaat: een frisse tuin die toch vertrouwd voelt.",
        punten: ["Behoud van het goede", "Alles in overleg", "Fris en vertrouwd"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%",
        tekst: "Wekelijks, maandelijks of per seizoen: flexibele onderhoudspakketten op maat. Snoeien, bemesten, wieden en zorg voor een gezonde bodem.",
        punten: ["Periodiek onderhoud", "Specialistische zorg", "Milieuvriendelijk"] },
      { naam: "Bestrating", foto: "img/bestrating.jpg", pos: "50% 60%",
        tekst: "Een terras voor zomeravonden of een pad naar de voordeur. Stevig en vlak gelegd, zodat er niets verzakt of blijft staan.",
        punten: ["Terrassen en paden", "Grind, keien en klinkers", "Sfeerverlichting"] },
      { naam: "Overkappingen", foto: "img/overkapping.jpg", pos: "50% 55%",
        tekst: "Wij ontwerpen en bouwen overkappingen helemaal naar uw wens. Zo geniet u het hele jaar van uw tuin, ook als het regent.",
        punten: ["Ontwerp en bouw", "Het hele jaar buiten", "Bescherming voor tuinmeubels"] },
      { naam: "Vijvers", foto: "img/hero.jpg", pos: "55% 75%",
        tekst: "Van een kleine waterpartij tot een grote, moderne vijver. Strak of organisch, met vissen of alleen beplanting, passend bij de stijl van uw tuin.",
        punten: ["Ontwerp en aanleg", "Strak of natuurlijk", "Onderhoud"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Recente *projecten*",
    tekst: "Een greep uit tuinen die we ontwierpen, aanlegden en vernieuwden. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-villa.jpg", label: "Tuin bij een rietgedekte villa", sub: "Ontwerp en aanleg" },
      { foto: "img/g-overkapping.jpg", label: "Overkapping met gazon", sub: "Overkapping" },
      { foto: "img/g-gazon.jpg", label: "Achtertuin met tuinkamer", sub: "Aanleg" },
      { foto: "img/g-renovatie.jpg", label: "Stadstuin na renovatie", sub: "Tuinrenovatie" },
      { foto: "img/g-terras.jpg", label: "Terras met keramische tegels", sub: "Bestrating" },
      { foto: "img/g-trap.jpg", label: "Entree met trap en klinkers", sub: "Bestrating" },
      { foto: "img/g-tegels.jpg", label: "Tegelpad met grind en buxus", sub: "Ontwerp en aanleg" }
    ]
  },

  werkwijze: {
    titel: "In fases naar *uw droomtuin*",
    tekst: "Eerst samen een ontwerp en een duidelijke offerte, daarna pas aan de slag.",
    stappen: [
      { naam: "We komen langs", tekst: "Belt of mailt u voor een ontwerp, dan komen we persoonlijk kijken en bespreken uw wensen." },
      { naam: "Ontwerp en materialen", tekst: "We maken het ontwerp, passen het samen aan en kiezen de materialen. U krijgt een offerte op maat." },
      { naam: "Aanleg", tekst: "Grondwerk, bestrating en houtwerk, daarna de beplanting. Zorgvuldig en duurzaam." },
      { naam: "Afwerking en nazorg", tekst: "De laatste details, en advies over onderhoud zodat u jarenlang plezier heeft." }
    ]
  },

  over: {
    kicker: "Over Egbert", navNaam: "Over ons",
    titel: "Begonnen *met kweken*",
    rol: "Egbert Veldhuis, eigenaar",
    tekst: [
      "Egbert Veldhuis begon in 1993 met het kweken van coniferen en planten, naast zijn werk bij een tuincentrum. Ook deed hij al het onderhoud van een paar tuinen. Het werd snel zo druk dat hij in 1994 drie dagen per week voor zichzelf begon.",
      "In 1998 ging hij helemaal voor zichzelf, in 2001 kwam de eerste werknemer erbij. Inmiddels werken er 6 vakmensen bij Egbert, en heeft het bedrijf nog altijd een eigen kwekerij aan de Poelweg in Vaassen."
    ],
    foto: "img/kwekerij.jpg", fotoPos: "50% 60%", fotoAlt: "De kwekerij van Egbert Veldhuis met rijen coniferen",
    knop: "Mail Egbert"
  },

  werkgebied: {
    titel: "Vaassen en omgeving",
    tekst: "Vanuit Vaassen werken we voor particulieren en bedrijven in de regio.",
    plaatsen: ["Vaassen", "Epe", "Apeldoorn", "Twello", "Deventer", "Zwolle"]
  },

  faq: [
    { v: "Kan ik langskomen op de kwekerij?", a: "Ja, graag op afspraak. Mail naar info@veldhuishovenier.nl of bel 0578 57 68 99, dan hebben we alle tijd voor u." },
    { v: "Hoe gaat een tuinontwerp in zijn werk?", a: "We komen langs en bespreken uw wensen. Daarna maken we een ontwerp, passen het samen aan en kiezen de materialen. Op basis daarvan krijgt u een offerte op maat." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Zeker. We bieden flexibele onderhoudspakketten: wekelijks, maandelijks of per seizoen." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, we bieden het complete tuinpakket voor particulieren en bedrijven in Vaassen en omgeving." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een *nieuwe tuin?*",
    tekst: "Vertel Egbert wat uw wensen zijn. We komen graag langs voor eerlijk advies."
  },

  contact: {
    titel: "Mail of bel *Egbert*",
    tekst: "Bent u toe aan een nieuwe invulling van uw tuin, of wilt u inspiratie opdoen? Vertel kort wat u voor ogen heeft, dan nemen we snel contact met u op.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Bestrating", "Overkapping", "Vijver"],
    voorbeeld: "Bijvoorbeeld: achtertuin renoveren met een nieuw terras en een overkapping"
  }
};

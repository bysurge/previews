// Dick de Jong Hoveniers V.O.F. (Rotterdam, grens Barendrecht). Bron: dickdejonghoveniers.nl (29-11-2026, WordPress uit 2018, lege slider bovenaan) + Google (4,5 uit 12).
// Foto's: eigen projectfoto's uit hun mediabibliotheek (originele grote versies). Geen Google-foto's beschikbaar. Pexels-/icoonplaatjes van de site NIET gebruikt.
// Geen 06 op home/contact -> whatsapp:false. LET OP: verse 1-sterreview (3 mnd, schade aan schutting) op Google.
window.SITE = {
  naam: "Dick de Jong Hoveniers",
  kortNaam: "Dick de Jong",
  vak: "Hovenier",
  plaats: "Rotterdam",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 52,
  kleuren: { brand: "#2c3d26", accent: "#b5682c" },
  telefoon: "010 419 69 64",
  telBel: "+31104196964",
  whatsapp: false,
  email: "info@dickdejonghoveniers.nl",
  adres: "Kooiwalweg 74, 3076 JJ Rotterdam",
  google: { score: "4,5", aantal: 12 },
  ctaTekst: "Plan een afspraak in uw tuin",
  voetTekst: "Hoveniersbedrijf sinds 1988, op de grens van Rotterdam en Barendrecht. Tuinontwerp, aanleg, renovatie en onderhoud voor ieder budget.",

  hero: {
    regels: ["Uw tuin, uw", "eigen", "*vakantieoord.*"],
    tekst: "Dick de Jong Hoveniers ontwerpt, legt aan, renoveert en onderhoudt tuinen in Rotterdam en omgeving. Met een eigen ontwerpafdeling en een vast team, al sinds 1988.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "55% 60%",
    fotoAlt: "Terras van natuursteen met twee gele tuinstoelen tussen weelderig groen", donker: true,
    punten: ["Ervaring sinds 1988", "Tuinen voor ieder budget"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Sierbestrating", "Houtwerk", "Vijvers", "Beplanting", "Tuinverlichting"],

  intro: {
    kicker: "Dick de Jong Hoveniers",
    tekst: "Geen files, geen andere gasten: *uw tuin is uw dichtstbijzijnde vakantieoord.* Mediterraan, Frans, Zweeds of gewoon lekker Hollands, wij maken en houden hem zoals u hem wilt.",
    stats: [
      { getal: "1988", label: "Hovenier in Rotterdam sinds" },
      { getal: "10+", label: "Jaar werkt het meeste personeel al bij ons" },
      { getal: "4,5", label: "Gemiddeld op Google" },
      { getal: "Eigen", label: "Ontwerpafdeling, aanleg in eigen beheer" }
    ]
  },

  diensten: {
    titel: "Alles in *één hand*",
    tekst: "Van grondwerk tot sierbestrating, houtwerk, metselwerk en beplanting. Voor particuliere tuinen, bedrijfstuinen, kantoortuinen en daktuinen.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp-3d.jpg", pos: "50% 50%",
        tekst: "Een romantische tuin vol kleur en geur, een tuin om uit te oogsten of juist onderhoudsarm? Ons ontwerp vertaalt uw wensen naar zon, grond, ruimte en budget.",
        punten: ["Eigen ontwerpafdeling", "Strak, landelijk, oosters of natuurlijk", "Voor ieder budget"] },
      { naam: "Tuinaanleg", foto: "img/terras-houtrek.jpg", pos: "50% 55%",
        tekst: "Na het ontwerp zorgen onze hoveniers voor een probleemloze aanleg. De meeste van onze mensen werken al ruim tien jaar bij ons: ze weten wat er van ze verwacht wordt.",
        punten: ["Sierbestrating en grind", "Houtwerk, hekwerk en tuinhuizen", "Vijvers en tuinverlichting"] },
      { naam: "Tuinrenovatie", foto: "img/trap-border.jpg", pos: "50% 50%",
        tekst: "Een tuin van de vorige bewoners, of past hij niet meer bij u? Vaak kunnen we veel hergebruiken. Met een schets of ontwerp ziet u vooraf precies hoe uw nieuwe tuin wordt.",
        punten: ["Behouden wat goed is", "Prairietuin of natuurlijke vijver", "Onderhoudsarm maken"] },
      { naam: "Tuinonderhoud", foto: "img/planten.jpg", pos: "50% 45%",
        tekst: "Een bloeiende lavendelhaag, een strakke beukenhaag, fruitbomen die goed dragen: dat vraagt vakkundig onderhoud. Wij maken een onderhoudsplan op maat.",
        punten: ["Jaarrond of voor- en najaarsbeurt", "Hagen knippen en snoeien", "Gazon- en vijveronderhoud"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen die we *maakten*",
    tekst: "Een greep uit tuinen die we in Rotterdam en omgeving ontwierpen en aanlegden.",
    items: [
      { foto: "img/gazon-borders.jpg", label: "Ruime tuin met gazon en borders", sub: "Ontwerp en aanleg", pos: "50% 60%" },
      { foto: "img/pergola-terras.jpg", label: "Terras onder een pergola met druif", sub: "Tuinaanleg" },
      { foto: "img/vlonder-gazon.jpg", label: "Vlonder, gazon en plantenbak", sub: "Houtwerk" },
      { foto: "img/tuinhuis.jpg", label: "Zitbank, borders en tuinhuis", sub: "Tuinrenovatie" },
      { foto: "img/daktuin.jpg", label: "Daktuin met houten zitplek", sub: "Daktuin" }
    ]
  },

  werkwijze: {
    titel: "Stap voor stap naar *uw nieuwe tuin*",
    tekst: "Alle aspecten van uw nieuwe tuin nemen we persoonlijk met u door.",
    foto: "img/ontwerp.jpg", fotoPos: "50% 50%", fotoAlt: "Getekend tuinontwerp van Dick de Jong Hoveniers",
    stappen: [
      { naam: "Afspraak in uw tuin", tekst: "We maken vrijblijvend een afspraak bij u thuis en horen en zien wat u belangrijk en mooi vindt." },
      { naam: "Tuinontwerp", tekst: "Onze ontwerpafdeling maakt een ontwerp in uw stijl, passend bij zon, grond, ruimte en budget." },
      { naam: "Aanleg in eigen beheer", tekst: "Ons eigen vaste team legt de tuin aan, met specialistische machines voor een snelle, vakkundige uitvoering." },
      { naam: "Onderhoud op maat", tekst: "Met een onderhoudsplan blijft uw tuin mooi, en groeit hij elk jaar verder." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Vince", tekst: "In de loop der jaren hebben ze bij ons twee tuinen ontworpen en aangelegd, en beide keren is het resultaat prachtig geworden. De tuin is inmiddels echt het hoogtepunt van onze woning. … Absoluut een aanrader!" },
      { naam: "Nikola Faber", tekst: "Vandaag voor de tweede maal onze pinus pinea bomen gesnoeid. Ziet er weer prachtig uit. Zou zelf niet weten waar te beginnen. Kundig." },
      { naam: "Joost Oegema", tekst: "Prettig om zaken mee te doen, kundig!" }
    ]
  },

  over: {
    kicker: "Uw hovenier", navNaam: "Over ons",
    titel: "Passie voor *tuinen*",
    rol: "Dick de Jong Hoveniers, Rotterdam",
    tekst: [
      "Een grasmat als een biljartlaken, wuivende siergrassen, appelbloesem, geurende rozen en stromend water: dat mogen wij elke dag bedenken, aanleggen en onderhouden. Is dat niet een geweldig vak?",
      "Sinds 1988 zitten we in Rotterdam, op de grens met Barendrecht. We zijn een vertrouwd adres voor tuinontwerp, aanleg, renovatie, onderhoud, bestrating en seniorentuinen."
    ],
    foto: "img/onderhoud.jpg", fotoPos: "50% 50%", fotoAlt: "Hovenier van Dick de Jong maakt bestrating onkruidvrij, bus op de achtergrond",
    knop: "Mail ons"
  },

  faq: [
    { v: "Komen jullie vrijblijvend langs?", a: "Ja. We maken graag een vrijblijvende afspraak in uw tuin om uw wensen te bespreken." },
    { v: "Is een nieuwe tuin ook mogelijk met een kleiner budget?", a: "Zeker. Door jarenlange ervaring kunnen we voor elk budget een nieuwe tuin maken. We adviseren u welke kwaliteit past binnen uw budget." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, we werken voor particuliere tuinen, bedrijfstuinen, kantoortuinen en daktuinen." },
    { v: "Kan ik een onderhoudscontract afsluiten?", a: "Ja. In overleg maken we een onderhoudsplan en -contract op maat, afgestemd op uw tijd, budget en wensen." }
  ],

  band: {
    foto: "img/gazon-polder.jpg", fotoPos: "50% 60%",
    titel: "Graag tot ziens *in uw tuin!*",
    tekst: "Bel of mail ons voor een vrijblijvende afspraak. We denken graag met u mee."
  },

  contact: {
    titel: "Plan een afspraak *in uw tuin*",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud"],
    voorbeeld: "Bijvoorbeeld: tuin van de vorige bewoners opknappen, met een nieuw terras en minder onderhoud"
  }
};

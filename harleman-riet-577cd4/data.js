// Rietdekkersbedrijf Harleman V.o.f. (Middel, gem. Olst-Wijhe). Bron: rietdekkersbedrijfharleman.nl + Google (5,0 / 3). Zie content.md.
// Alle foto's eigen (projectfoto's van hun site + hun Google-profiel). Geen 06: kanaal e-mail, geen WhatsApp-knoppen.
window.SITE = {
  naam: "Rietdekkersbedrijf Harleman",
  kortNaam: "Harleman",
  plaats: "Olst",
  vak: "Rietdekker",
  titelExtra: "Rietdekker in Olst-Wijhe en Salland",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-op-foto.svg",
  logoHoogte: 46,
  kleuren: { brand: "#2b2215", accent: "#b8891c" },
  telefoon: "0570 53 18 12",
  telBel: "+31570531812",
  whatsapp: false,
  email: "info@rietdekkersbedrijfharleman.nl",
  adres: ["Kloosterstraat 11", "8121 RV Olst"],
  kvk: "62448552",
  google: { score: "5,0", aantal: "3" },
  ctaTekst: "Vraag advies of offerte",
  navCta: "Contact",
  voetTekst: "Familiebedrijf in rieten daken sinds 1929. Nieuwe rieten daken, onderhoud en reparatie, vanuit Middel in Olst-Wijhe.",

  hero: {
    regels: ["Vakmanschap", "in rieten daken,", "sinds 1929."],
    tekst: "Nieuwe rieten daken, onderhoud en reparatie. Een familiebedrijf uit Olst-Wijhe, voor boerderijen, landhuizen en nieuwbouw in Salland en omstreken.",
    foto: "img/hero-schuur.jpg", fotoPos: "50% 55%", fotoPosMobiel: "45% 60%",
    fotoAlt: "Een net gedekte rieten schuur onder een blauwe lucht",
    donker: true,
    punten: ["Familiebedrijf sinds 1929", "Ca. 12 nieuwe rieten daken per jaar", "Vrijblijvend advies"]
  },

  marquee: ["Nieuwe rieten daken", "Schroefdak", "Traditioneel gebonden", "Extra isolatie", "Onderhoud", "Riet bijstoppen", "Mos- en algenbehandeling", "Boerderijen", "Landhuizen", "Nieuwbouw"],

  intro: {
    kicker: "Familiebedrijf",
    tekst: "Al bijna honderd jaar dekt de familie Harleman rieten daken. Wat in 1929 begon met Willem Harleman, zetten Hans en zijn zoon Stefan vandaag voort, met traditioneel vakmanschap en moderne technieken.",
    stats: [
      { getal: "1929", label: "Opgericht door Willem Harleman" },
      { getal: "±12", label: "Nieuwe rieten daken per jaar" },
      { getal: "5,0", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Alles voor uw rieten dak",
    tekst: "Van een compleet nieuwe rieten kap tot onderhoud en reparatie van uw huidige dak.",
    knop: "Vraag advies",
    items: [
      { naam: "Schroefdak", soort: "Nieuw rieten dak", foto: "img/dekken-2.jpg", pos: "50% 50%",
        tekst: "Eerst komen er (isolatie)platen op het dak, daarna het riet. Een gesloten constructie: minder brandgevoelig, tochtwerend en vaak een flink lagere verzekeringspremie.",
        punten: ["Meestal 18 mm watervaste underlayment", "Extra isolatiefolie aan te raden", "Onze voorkeur, en die van de verzekering"] },
      { naam: "Traditioneel gebonden", soort: "Nieuw rieten dak", foto: "img/wesepe-werk.jpg", pos: "50% 50%",
        tekst: "De klassieke methode: het riet wordt met RVS-draad op panlatten gebonden. Een open constructie, waarbij u van binnen rechtstreeks op het riet kijkt.",
        punten: ["Ambachtelijke methode", "Riet zichtbaar van binnenuit", "Advies over de beste keuze voor uw pand"] },
      { naam: "Onderhoud", soort: "Onderhoud", foto: "img/boerderij.jpg", pos: "50% 50%",
        tekst: "Ligt een rieten dak te lang onder mos, alg, bladeren of naalden, dan droogt het niet meer op en gaat het rotten. Periodiek schoonmaken verlengt de levensduur flink.",
        punten: ["Schoonmaken van het rieten dak", "Mos- en algenbehandeling", "Liefst elk jaar"] },
      { naam: "Reparatie", soort: "Reparatie", foto: "img/detail-raam.jpg", pos: "50% 40%",
        tekst: "Riet slijt en de laag wordt dunner. Met bijstoppen repareren we het dak voordat er lekkage ontstaat, ook als de draden zichtbaar worden.",
        punten: ["Riet bijstoppen", "Voorkomt lekkage", "Ook als de draden zichtbaar zijn"] }
    ],
    meer: [
      { naam: "Extra isolatie", tekst: "Bij een schroefdak brengen we onder de platen een isolatiefolie aan, voor het ultieme wooncomfort." },
      { naam: "Spuittechniek", tekst: "Mos en algen behandelen met de spuittechniek, in samenwerking met spuitbedrijf Van de Kamp." },
      { naam: "Kap vervangen", tekst: "Een oude gebonden kap vervangen door een geïsoleerd schroefdak, zoals op de Elshof." }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten",
    titel: "Daken waar we trots op zijn",
    tekst: "Van boerderijen en landhuizen tot moderne nieuwbouw: elk dak is maatwerk.",
    items: [
      { foto: "img/villa-riet.jpg", label: "Woonhuis met rieten kap", sub: "Nieuw rieten dak", pos: "50% 50%" },
      { foto: "img/heeten-2.jpg", label: "Heeten", sub: "Nieuwbouwwoning, laag voor laag gedekt", pos: "50% 50%" },
      { foto: "img/wijhe-1.jpg", label: "Wijhe", sub: "Nieuw rieten dak", pos: "50% 45%" },
      { foto: "img/nieuwbouw-gevel.jpg", label: "Moderne nieuwbouw", sub: "Riet met strakke details", pos: "50% 40%" },
      { foto: "img/diepenveen.jpg", label: "Diepenveen", sub: "Boerderij", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    kicker: "Zo werken we",
    titel: "Traditie en techniek",
    tekst: "Onze rietdekkers combineren traditionele ambachten met hedendaagse technieken, voor daken die mooi zijn én lang meegaan.",
    foto: "img/dekken-1.jpg", fotoPos: "50% 50%", fotoAlt: "Rietdekkers van Harleman aan het werk op een nieuw rieten dak",
    stappen: [
      { naam: "Advies", tekst: "We bekijken uw pand en uw wensen en adviseren over gebonden of schroefdak, platen en isolatie." },
      { naam: "Offerte op maat", tekst: "U krijgt een vrijblijvende offerte, afgestemd op uw dak." },
      { naam: "Dekken", tekst: "Met oog voor detail brengen we het riet laag voor laag aan." },
      { naam: "Onderhoud", tekst: "Daarna houden we uw dak graag mooi, met schoonmaak en waar nodig bijstoppen." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vaklui die hun werk verstaan. Harde werkers die kwaliteit leveren en fijn in de omgang.", naam: "Bas de R." },
      { tekst: "Snelle en vakkundige service.", naam: "Corné B." }
    ]
  },

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Bijna een eeuw rieten daken",
    tekst: "Van Willem in 1929 tot Hans en Stefan vandaag: vakmanschap dat van generatie op generatie is doorgegeven."
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een familiebedrijf sinds 1929",
    rol: "Hans en Stefan Harleman",
    tekst: [
      "Willem Harleman richtte het bedrijf op in 1929. Begin jaren zeventig nam zijn zoon Wim het over, en in 2006 droeg Wim het stokje over aan zijn neef Hans, die toen al twintig jaar meewerkte.",
      "Hans is nog altijd (mede)eigenaar. Zijn zoon Stefan werkt sinds 2007 in het bedrijf en is er in 2014 bij gekomen. Sinds 2010 zitten we aan de Kloosterstraat in Middel, met een ervaren rietdekker en een leerling-rietdekker in het team."
    ],
    foto: "img/over-ons.jpg", fotoPos: "50% 50%", fotoAlt: "Een nieuwbouwwoning met rieten kap naast een rieten schuur",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Olst-Wijhe en omstreken",
    tekst: "We werken vooral in de regio Olst-Wijhe, Raalte, Heeten en Diepenveen. Andere regio's zijn in overleg mogelijk.",
    plaatsen: ["Olst", "Wijhe", "Middel", "Raalte", "Heeten", "Diepenveen", "Deventer", "Holten", "Wesepe"]
  },

  faq: [
    { v: "Wat is het verschil tussen een gebonden dak en een schroefdak?", a: "Bij een gebonden dak wordt het riet met RVS-draad op panlatten gebonden: een open constructie. Bij een schroefdak komen er eerst (isolatie)platen op het dak. Dat is minder brandgevoelig, tochtwerend en de verzekeringspremie valt vaak lager uit." },
    { v: "Kan er extra isolatie in mijn rieten dak?", a: "Bij een schroefdak is dat goed mogelijk en sterk aan te raden: er komt dan een isolatiefolie onder de platen, over de sporen." },
    { v: "Hoe onderhoud ik mijn rieten dak?", a: "Houd het dak schoon. Mos, alg, bladeren en naalden zorgen ervoor dat het riet niet meer opdroogt en gaat rotten. Een jaarlijkse behandeling tegen mos en algen houdt het dak mooi." },
    { v: "De draden worden zichtbaar in mijn dak. Wat nu?", a: "Dan is het riet dunner geworden. Met bijstoppen repareren we het dak, zodat er geen lekkage ontstaat." }
  ],

  contact: {
    titel: "Neem contact op",
    tekst: "Voor vrijblijvend advies of een offerte op maat. Bel 0570 53 18 12 of laat een bericht achter.",
    formTitel: "Aanvraag",
    onderwerpen: ["Nieuw rieten dak", "Kap vervangen", "Onderhoud", "Reparatie", "Mos en algen", "Anders"],
    voorbeeld: "Bijvoorbeeld: ons rieten dak is zo'n 25 jaar oud en we twijfelen tussen reparatie en een nieuw schroefdak",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

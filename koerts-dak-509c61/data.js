// Koerts Dakwerken B.V. (Nieuwe Pekela). Bron: koertsdakwerken.nl (8-12) + Google (4,4 / 35). Zie content.md.
// Google-score < 4,5: niet getoond. Geen 06 op de site: whatsapp uit, vast nummer om te bellen.
// Geen voornaam eigenaar op hun site -> bedrijfsnaam + "jullie". Alleen eigen foto's (site + Google-profiel).
window.SITE = {
  naam: "Koerts Dakwerken",
  kortNaam: "Koerts Dakwerken",
  plaats: "Nieuwe Pekela",
  vak: "Dakdekker",
  titelExtra: "Specialist in platte daken uit Nieuwe Pekela",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#15204a", accent: "#e8743b", ink: "#111a36" },
  telefoon: "0597 612 243",
  telBel: "+31597612243",
  whatsapp: false,
  email: "info@koertsdakwerken.nl",
  adres: ["Holland Marsh 18", "9663 AV Nieuwe Pekela"],
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  voetTekst: "Dakdekker uit Nieuwe Pekela, al 35 jaar specialist in platte daken: bitumen en EPDM, renovatie, onderhoud, isolatie en lichtkoepels. Polygum Erkenningshouder met 10 jaar all-in verzekerde garantie.",

  hero: {
    regels: ["Al 35 jaar", "specialist op", "het platte dak."],
    tekst: "Met ongeveer 20 vakmensen leggen, repareren en renoveren we platte daken met bitumen en EPDM. Voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "62% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "55% 50%",
    fotoAlt: "Dakdekkers van Koerts Dakwerken leggen isolatie op een plat dak",
    donker: true,
    badge: "Polygum Erkenningshouder",
    punten: ["10 jaar all-in verzekerde garantie", "Gratis dakinspectie", "Binnen 1 dag waterdicht"]
  },

  marquee: ["Bitumen daken", "EPDM", "Nieuwe platte daken", "Renovatie", "Dakonderhoud", "Dakisolatie", "Lichtkoepels", "Lichtstraten", "Valbeveiliging", "Groene daken"],

  intro: {
    kicker: "Dakdekker in Nieuwe Pekela",
    tekst: "Een plat dak moet gewoon droog blijven. Daarom werken we alleen met de beste materialen, geven we eerlijk advies na een gratis inspectie en is uw dak bij elke klus binnen één dag waterdicht.",
    stats: [
      { getal: "35", tel: 35, label: "Jaar actief op het platte dak" },
      { getal: "±20", label: "Vakmensen in dienst" },
      { getal: "10 jaar", label: "All-in verzekerde garantie" },
      { getal: "Gratis", label: "Dakinspectie met advies" }
    ]
  },

  keurmerkenTitel: "Erkend en aangesloten",
  keurmerken: [
    { naam: "Polygum", sub: "Erkenningshouder" },
    { naam: "Vebidak", sub: "Brancheorganisatie platte daken" },
    { naam: "Volandis", sub: "Erkend leerbedrijf" },
    { naam: "VCA", sub: "Gecertificeerd" }
  ],

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een kleine reparatie tot een compleet nieuw dak met isolatie. Zowel kleine als grote projecten, voor particulier en zakelijk.",
    knop: "Inspectie aanvragen",
    items: [
      { naam: "Nieuwe daken", foto: "img/nieuw.jpg", pos: "50% 55%",
        tekst: "Bitumen of EPDM, strak gelegd door onze eigen dakdekkers. Met Polygum krijgt u standaard 10 jaar all-in verzekerde garantie.",
        punten: ["Bitumen en EPDM", "Binnen 1 dag waterdicht", "10 jaar verzekerde garantie"] },
      { naam: "Onderhoud en renovatie", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Regelmatig onderhoud voorkomt schade. Met het Dakgarantieplan komen we elk jaar langs, maken we het dak schoon en verhelpen we gebreken met korting.",
        punten: ["Dakgarantieplan", "Meerjarige onderhoudsplannen", "Lekkage verhelpen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 55%",
        tekst: "Isoleren aan de buitenkant is de beste manier voor een plat dak. We kiezen samen voor een omgekeerd dak of een warm dak.",
        punten: ["Lagere energiekosten", "Warm-dak constructie", "Omgekeerd-dak constructie"] }
    ],
    meer: [
      { naam: "Lichtkoepels en lichtstraten", tekst: "Tot 50% meer daglicht dan een raam van dezelfde grootte, en tegenwoordig stil in de regen." },
      { naam: "Valbeveiliging", tekst: "Veilig werken op uw platte dak, met valbeveiliging van REZ." },
      { naam: "Groene daken", tekst: "Sedum of planten op het dak houden regenwater vast en isoleren. We adviseren of uw dak geschikt is." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Vakwerk op het platte dak",
    tekst: "Onze eigen mensen, aan het werk in de regio.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak op een garage", sub: "Nieuwe daken", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Bitumen branden op een woning", sub: "Renovatie", pos: "50% 45%" },
      { foto: "img/p3.jpg", label: "Materiaal naar boven met de lift", sub: "Nieuw dak", pos: "50% 40%" },
      { foto: "img/p4.jpg", label: "Strak afgewerkte dakbedekking", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/polygum.jpg", label: "Polygum dakbedekking", sub: "Erkenningshouder", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "10 jaar all-in verzekerde garantie",
    tekst: "Als Polygum Erkenningshouder werken we volgens het Polygum Roof Engineering-concept. Daardoor krijgt u op nieuwe Polygum-daken een all-in garantie op product én plaatsing, 10 jaar lang verzekerd.",
    lijst: {
      titel: "Een goed dak heeft vijf dingen nodig",
      punten: ["Het juiste dakbedekkingssysteem", "Kwalitatieve en duurzame dakbedekking", "Plaatsing volgens de regels van de kunst", "Projectbegeleiding en opvolging", "Onderhoud"]
    },
    merken: ["Polygum"],
    merkenTekst: "Onze dakdekkers zijn opgeleid in de ATAB-dakschool en werken met"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eerst kijken, dan pas een offerte. Zo weet u precies waar u aan toe bent.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken de dakbedekking, naden, afvoeren en dakdoorvoeren. Kosteloos en zonder verplichtingen." },
      { naam: "Eerlijk advies", tekst: "U krijgt een gedetailleerd verslag van de staat van uw dak en een objectief advies." },
      { naam: "Duidelijke offerte", tekst: "Heldere voorwaarden en een gedetailleerde offerte. Klein onderhoud doen we vaak meteen." },
      { naam: "Snel waterdicht", tekst: "Door onze planning kunnen we op korte termijn beginnen. Uw dak is binnen één dag waterdicht." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Afgelopen week heeft de firma Koerts ons plat dak … voorzien van nieuwe isolatie en dakleer etc. en mooie kunststof boeidelen rondom. Alles is keurig afgewerkt en netjes opgeleverd volgens de offerte. Het personeel was deskundig en er werd goed overlegd met ons.", naam: "Frans L." },
      { tekst: "Dakleer van onze aanbouw vervangen en een reparatie veroorzaakt door lekkage. Uitgevoerd door 2 vakmannen die zorgvuldig en netjes de klus geklaard hebben. Rekening was exact volgens de offerte.", naam: "Egbert W." },
      { tekst: "Dakisolatie laten aanbrengen. Netjes volgens afspraak. Professioneel te werk gegaan. Zeer tevreden!!!", naam: "B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekkers in al zijn vormen",
    rol: "Koerts Dakwerken B.V., Nieuwe Pekela",
    tekst: [
      "Koerts Dakwerken mag zich al 35 jaar de specialist op het platte dak noemen. Met een team van ongeveer 20 mensen werken we met de nieuwste technieken en materialen, van particulier tot zakelijk.",
      "Door onze organisatie kunnen we het hele jaar door snel service bieden. En als Volandis erkend leerbedrijf leiden we ook de dakdekkers van morgen op."
    ],
    foto: "img/team.jpg", fotoPos: "62% 45%", fotoAlt: "Twee medewerkers van Koerts Dakwerken voor het bedrijfspand",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. De inspectie is kosteloos en verplicht u tot niets. U krijgt een verslag van de staat van uw dak en een eerlijk advies." },
    { v: "Wat houdt de 10 jaar verzekerde garantie in?", a: "Op nieuwe Polygum-daken krijgt u een all-in garantie op product en plaatsing, 10 jaar lang verzekerd. Dat kan alleen via erkende dakdekkers zoals wij." },
    { v: "Hoe snel is mijn dak weer waterdicht?", a: "Bij al onze klussen zorgen we dat uw dak binnen één dag waterdicht is." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Op werkdagen van 8:00 tot 17:00 op 0597 612 243, of mail naar info@koertsdakwerken.nl." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Twijfelt u over de staat van uw platte dak?",
    tekst: "Vraag een gratis dakinspectie aan. Dan weet u direct waar u aan toe bent."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Laat uw gegevens achter en vertel kort wat er speelt. We bellen u zo snel mogelijk voor een afspraak. Bellen kan ook: werkdagen van 8:00 tot 17:00.",
    onderwerpen: ["Gratis dakinspectie", "Nieuw plat dak", "Lekkage of reparatie", "Dakisolatie", "Onderhoud / Dakgarantieplan", "Lichtkoepel", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: bitumen dak op de aanbouw is 20 jaar oud, graag een inspectie",
    belofte: "We bellen u zo snel mogelijk voor een afspraak."
  }
};

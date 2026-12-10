// KurekDak, Kerkrade. Bron: kurekdak.nl (10-12, JS-site, headless gelezen) + Google (5,0 uit 30). Zie content.md.
// Alleen eigen projectfoto's (site + Google-profiel). Teamfoto en losse portretfoto van hun site niet gebruikt (studiofoto's, twijfel of het echt hun team is). Aanspreekvorm "u".
window.SITE = {
  naam: "KurekDak",
  kortNaam: "KurekDak",
  plaats: "Kerkrade",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Kerkrade en Zuid-Limburg",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#121a3a", accent: "#d08a2e" },
  telefoon: "06 22 38 97 31",
  telefoonIntl: "31622389731",
  email: "info@kurekdak.nl",
  adres: ["Massabiellestraat 5", "6465 BH Kerkrade"],
  kvk: "85969044",
  google: { score: "5,0", aantal: "30" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Kerkrade. Dakrenovatie, reparatie en onderhoud in heel Limburg, met meer dan 18 jaar ervaring.",

  hero: {
    regels: ["Vakwerk op elk dak.", "Uit Kerkrade."],
    tekst: "KurekDak is gespecialiseerd in dakrenovatie, reparatie en onderhoud. Meer dan 18 jaar ervaring, persoonlijk advies en een netjes resultaat, voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/hero-mob.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Woning in Zuid-Limburg met een nieuw donker pannendak van KurekDak",
    donker: true,
    punten: ["18+ jaar ervaring", "Dakinspectie op locatie", "Binnen 24 uur reactie"]
  },

  marquee: ["Dakrenovatie", "Plat dak en bitumen", "Dakkapellen", "Dakramen", "Lichtkoepels", "Schoorsteen", "Dakgoten", "Warmte-isolatie", "Zinkwerk", "Loodwerk", "Dakterras"],

  spoed: {
    titel: "Dakschade? Bel direct.",
    tekst: "Lekkage of stormschade wacht niet. We staan ook buiten kantooruren voor u klaar en zijn snel ter plaatse in Kerkrade en omgeving.",
    knop: "Bel 06 22 38 97 31"
  },

  intro: {
    kicker: "Dakdekkersbedrijf in Kerkrade",
    tekst: "Geen callcenter, maar direct contact met de eigenaar. Eigenaar Arkadiusz combineert jarenlange praktijkervaring met een persoonlijke aanpak. Van inspectie tot oplevering zorgen we voor een dak waar u jarenlang zorgeloos van kunt genieten.",
    stats: [
      { getal: "18+ jaar", label: "Ervaring in het dakvak" },
      { getal: "24 uur", label: "Reactie op uw aanvraag" },
      { getal: "5,0", label: "Op Google, 30 reviews" }
    ]
  },

  diensten: {
    titel: "Compleet dakwerk, van nok tot goot",
    tekst: "Voor particulieren en bedrijven, met garantie op materiaal en arbeid.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Een compleet nieuw dak of een grondige renovatie van uw dakbedekking, inclusief de dakconstructie.",
        punten: ["Pannendaken en leien", "Nieuw onderdak en tengels", "Ook monumentale panden"] },
      { naam: "Plat dak en bitumen", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Aanleg, reparatie en onderhoud van platte daken met bitumen dakbedekking, ook met nieuwe isolatie.",
        punten: ["Bitumen", "Isolatie meenemen", "Dakterrassen"] },
      { naam: "Dakkapel", foto: "img/dakkapel.jpg", pos: "50% 40%",
        tekst: "Plaatsing, vervanging en reparatie van dakkapellen, voor extra ruimte en lichtinval.",
        punten: ["Plaatsen", "Vervangen", "Repareren"] },
      { naam: "Dakramen en lichtkoepels", foto: "img/dakraam.jpg", pos: "50% 50%",
        tekst: "Plaatsing en vervanging van dakramen en lichtkoepels voor meer daglicht, netjes ingewerkt.",
        punten: ["Dakramen", "Lichtkoepels", "Waterdichte aansluiting"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 35%",
        tekst: "Schoorsteen metselen, repareren en renoveren, inclusief het loodwerk rondom de schoorsteen.",
        punten: ["Metselwerk", "Loodwerk", "Schoorsteenvegen"] },
      { naam: "Dakgoten en regenpijpen", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Reparatie, reiniging en vervanging van dakgoten en regenwaterafvoer.",
        punten: ["Goten vervangen", "Regenpijpen", "Reinigen"] },
      { naam: "Warmte-isolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Dakisolatie voor schuine en platte daken: een lagere energierekening en meer wooncomfort.",
        punten: ["PIR-platen", "Minerale wol", "Advies over subsidie"] },
      { naam: "Zinkwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken dakranden, kilgoten, mastgoten en afsluitend werk, vakkundig afgewerkt.",
        punten: ["Kilgoten", "Mastgoten", "Dakranden"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recente projecten",
    tekst: "Van een nieuw plat dak tot een complete renovatie van een monumentaal pand.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuwe bitumen dakbedekking op een plat dak", sub: "Plat dak", pos: "50% 55%" },
      { foto: "img/g2.jpg", label: "Nieuw dak voor een monumentaal pand", sub: "Dakrenovatie", pos: "50% 40%" },
      { foto: "img/g3.jpg", label: "Nieuw onderdak met panlatten", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Plat dak met groene toplaag", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/g5.jpg", label: "Woning met nieuw plat dak", sub: "Plat dak", pos: "50% 45%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Garantie op materiaal en arbeid",
    tekst: "We staan achter ons vakwerk. Na de oplevering controleren we samen het resultaat en u krijgt garantie op materiaal en arbeid. KurekDak is KvK-geregistreerd, volledig verzekerd en geverifieerd op Werkspot.",
    jaren: [
      { jaar: "18+ jaar", tekst: "Ervaring in de dakdekkersbranche" },
      { jaar: "24 uur", tekst: "Binnen 24 uur reactie op uw aanvraag" }
    ],
    lijst: {
      titel: "Waarom KurekDak",
      punten: ["Direct contact met de eigenaar", "Inspectie op locatie en vrijblijvend advies", "Transparante prijzen, geen verrassingen", "Garantie op materiaal en arbeid", "Volledig verzekerd", "Geen klus te groot of te klein"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Een geheel nieuw dak voor een monumentaal pand. Ingewikkelde klus omdat bij dit soort oude gebouwen niets recht is … Ze werken snel en accuraat, houden de bouwplaats schoon en hebben een goede planning.", naam: "Rudolf P." },
      { tekst: "Na ernstige problemen en lekkages door slecht uitgevoerd dakwerk van een vorig bedrijf heb ik Kurekdak ingeschakeld voor de volledige renovatie van mijn platte dak. … Ik kan Kurekdak zeker aanbevelen!", naam: "Sigitas M." },
      { tekst: "Het dak, dakgoten en nieuwe boeiboord zien er erg mooi uit. Goede prijs en goede communicatie! Ze houden zich aan afspraken. Echte vakmannen!", naam: "Yvonne H." },
      { tekst: "Zeer tevreden over Kurekdak. Professioneel, correct en vakkundig onze dakkapellen gerenoveerd.", naam: "Maud S." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Eerlijk advies en degelijk vakwerk",
    tekst: [
      "KurekDak is opgericht in 2022 en gevestigd in Kerkrade. Eigenaar Arkadiusz heeft meer dan 18 jaar ervaring in de dakdekkersbranche en combineert die praktijkervaring met een persoonlijke aanpak.",
      "Geen klus is ons te groot of te klein. Of het nu gaat om een lekkende goot of een nieuw dak voor een monumentaal pand: we pakken elk project aan met dezelfde toewijding en oog voor detail."
    ],
    foto: "img/over.jpg", fotoPos: "50% 35%", fotoAlt: "Dakdekkers van KurekDak aan het werk op een pannendak",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "Duidelijk vanaf de eerste afspraak.",
    stappen: [
      { naam: "Inspectie", tekst: "We komen langs voor een grondige inspectie en beoordeling van de situatie." },
      { naam: "Advies en offerte", tekst: "U krijgt eerlijk advies en een duidelijke offerte, zonder verborgen kosten." },
      { naam: "Uitvoering", tekst: "Ons team voert het werk vakkundig uit, met kwalitatieve materialen en volgens planning." },
      { naam: "Oplevering", tekst: "Na oplevering controleren we samen het resultaat. U krijgt garantie op ons werk." }
    ]
  },

  werkgebied: {
    titel: "Actief in heel Limburg",
    tekst: "Vanuit Kerkrade werken we in heel Limburg en de wijde omgeving, ook in België, Duitsland en Luxemburg. Onder andere in:",
    plaatsen: ["Kerkrade", "Heerlen", "Landgraaf", "Brunssum", "Sittard", "Geleen", "Maastricht", "Valkenburg", "Beek", "Stein", "Roermond", "Venlo", "Weert", "Eindhoven", "Aken"]
  },

  faq: [
    { v: "Wat gebeurt er tijdens een dakinspectie?", a: "We komen bij u langs, bekijken de staat van uw dak en bespreken de mogelijkheden. Daarna krijgt u eerlijk advies en een duidelijke offerte." },
    { v: "Hoe snel reageren jullie?", a: "Binnen 24 uur. Bij lekkage of stormschade staan we ook buiten kantooruren voor u klaar." },
    { v: "Hoe lang gaat een pannendak mee?", a: "Bij goed onderhoud gemiddeld 40 tot 60 jaar. We vervangen losse of beschadigde pannen en leggen complete pannendaken aan." },
    { v: "Welke dakbedekking past bij een plat dak?", a: "Dat hangt af van de constructie en het gewenste resultaat. We werken met bitumen, EPDM en PVC en adviseren wat bij uw dak past." },
    { v: "Kan dakisolatie worden meegenomen?", a: "Ja, voor schuine en platte daken. We adviseren over PIR-platen of minerale wol, en over subsidies zoals de ISDE-regeling." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Een dak waar u jaren op kunt rekenen.",
    tekst: "Vraag een vrijblijvende offerte aan. Binnen 24 uur hoort u van ons."
  },

  contact: {
    titel: "Start uw offerte",
    tekst: "Vertel kort wat er met uw dak speelt. Een foto via WhatsApp helpt ons om uw situatie vooraf goed in te schatten.",
    onderwerpen: ["Dakrenovatie", "Plat dak", "Dakkapel", "Dakramen", "Schoorsteen", "Dakgoten", "Isolatie", "Lekkage", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: na de storm liggen er pannen los",
    belofte: "Vrijblijvend. Binnen 24 uur reactie."
  }
};

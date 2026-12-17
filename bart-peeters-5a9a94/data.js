// Bart Peeters Hoveniers (Swalmen / Reuver, Limburg). Bron: bartpeetershoveniers.nl + Google (4,1 / 25: score niet getoond, onder 4,5), 17-12-2026.
// Foto's: eigen website (projecten) + eigen Google-profiel. Geen stock.
window.SITE = {
  naam: "Bart Peeters Hoveniers",
  kortNaam: "Bart Peeters",
  vak: "Hovenier",
  plaats: "Swalmen",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#27402a", accent: "#6b8f23" },
  telefoon: "077 782 02 26",
  telBel: "+31777820226",
  whatsapp: false,
  email: "info@bartpeetershoveniers.nl",
  adres: ["Rijksweg Noord 118", "6071 KZ Swalmen"],
  voetTekst: "Tuinontwerp, tuinaanleg, onderhoud, vijvers en overkappingen voor particulieren en bedrijven.",

  hero: {
    regels: ["Laat uw tuin", "tot leven", "*komen.*"],
    tekst: "Bart Peeters Hoveniers ontwerpt, legt aan en onderhoudt tuinen en bedrijfsterreinen. Eén vast aanspreekpunt, van de eerste schets tot de oplevering.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "40% 50%", donker: true,
    fotoAlt: "Houten vlonder met loungeset boven een strakke vijver met grind",
    badge: "Vrijblijvend adviesgesprek",
    punten: ["Ontwerp, aanleg en onderhoud", "Particulier en zakelijk"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg en renovatie", "Tuinonderhoud", "Vijveraanleg", "Overkappingen", "Grondwerk", "Bedrijfsonderhoud", "Gladheidsbestrijding"],

  intro: {
    kicker: "Over Bart Peeters",
    tekst: "Heldere afspraken, *geen verrassingen* achteraf. We vertalen uw leefstijl, smaak en budget naar een buitenruimte waar u elk seizoen van geniet.",
    stats: [
      { getal: "Eén", label: "Aanspreekpunt, van grondwerk tot groen" },
      { getal: "Ook zakelijk", label: "Bedrijfsterreinen en gladheidsbestrijding" }
    ]
  },

  keurmerkenTitel: "Erkend",
  keurmerken: [
    { naam: "TuinKeur", sub: "Gecertificeerd", logo: "img/tuinkeur.png" }
  ],

  diensten: {
    titel: "Van losse ideeën naar *uw droomtuin*",
    tekst: "Tuin en terrein uit één hand. Vraag gerust een vrijblijvend adviesgesprek of een heldere offerte aan.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", tekst: "Een slim, creatief ontwerp op basis van uw leefstijl, smaak en budget, met oog voor zon, zichtlijnen en privacy.",
        punten: ["Wenseninventarisatie", "Vlakkenplan, materiaal- en beplantingsplan", "Heldere, vrijblijvende offerte"] },
      { naam: "Tuinaanleg en renovatie", foto: "img/aanleg.jpg", tekst: "Een complete nieuwe tuin of een tweede leven voor wat er staat. Van grondwerk en bestrating tot beplanting en afwerking.",
        punten: ["Grondwerk en drainage", "Keramische tegels, vlonders en schuttingen", "Gazon en beplanting"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", tekst: "Periodiek, eenmalig of tijdens uw vakantie: uw tuin blijft het hele jaar gezond en strak. Al het groenafval nemen we mee.",
        punten: ["Voorjaars- en najaarsbeurt", "Gazon, hagen en borders", "Snoeiwerk en boomverzorging"] },
      { naam: "Vijveraanleg", foto: "img/vijver.jpg", tekst: "Vijvers op maat, van natuurlijke vijver of biopool tot strakke spiegelvijver, koivijver en zwemvijver.",
        punten: ["Ontwerp en grondwerk", "Pomp, filter en verlichting", "Beplanting en waterbalans"] },
      { naam: "Overkappingen", foto: "img/overkapping.jpg", tekst: "Overkappingen en buitenverblijven op maat in natuurlijke materialen, met fundering, elektra en bestrating eromheen.",
        punten: ["Eiken, lariks of douglas", "Berging en loungehoek", "Sedum- of pannendak"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen waar we *trots op zijn*",
    tekst: "Een greep uit gerealiseerde projecten, van strakke stadstuinen tot gezinstuinen.",
    items: [
      { foto: "img/p-vlonder.jpg", label: "Vlonder boven een vijver", sub: "Aanleg" },
      { foto: "img/p-zwembad.jpg", label: "Tuin met zwembad in Venlo", sub: "Aanleg" },
      { foto: "img/p-japans.jpg", label: "Japanse tuin in Tegelen", sub: "Overkapping en vijver" },
      { foto: "img/p-terras.jpg", label: "Terras met strak gazon", sub: "Bestrating" },
      { foto: "img/p-bank.jpg", label: "Zitbank in een stadstuin", sub: "Ontwerp en aanleg" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Een strak en transparant proces, zonder ingewikkelde verhalen.",
    stappen: [
      { naam: "Wenseninventarisatie", tekst: "We gaan samen om de tafel: wat vindt u mooi, hoe gebruikt u de tuin en hoeveel onderhoud wilt u?" },
      { naam: "Ontwerp en plan", tekst: "Vlakkenplan, materiaal- en beplantingsplan, met een heldere en vrijblijvende offerte." },
      { naam: "Aanleg", tekst: "Grondwerk, bestrating, bouwkundige elementen, gazon en beplanting, door één partij." },
      { naam: "Oplevering en uitleg", tekst: "We lopen samen de tuin door en leggen uit hoe u de beplanting verzorgt. Alles blijft netjes achter." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { tekst: "Inmiddels al een jaar geleden onze achtertuin laten leeghalen, en compleet nieuw laten aanleggen door Bart. En nog steeds heel veel plezier van! Bart had goede ideeën bij het ontwerp, waar we nu nog steeds blij mee zijn.", naam: "Roy Goossens" },
      { tekst: "Bart heeft voor ons een paar jaar geleden een prachtige speeltuin aangelegd. Hij is erg creatief en kwam met goede ideeën. De communicatie was goed.", naam: "Simone Heeren" },
      { tekst: "In een project dat de nodige organisatie nodig had, hebben wij zeer prettig samengewerkt met Bart Peeters hoveniers. Bart regelt, denkt mee en denkt vooruit. …", naam: "Jos Smeets" }
    ]
  },

  over: {
    kicker: "Over Bart Peeters", navNaam: "Over ons",
    titel: "Passie voor groen, *ambachtelijk vakmanschap*",
    rol: "Hovenier voor particulieren en bedrijven",
    tekst: [
      "Bij Bart Peeters Hoveniers combineren we passie voor groen met vakmanschap en een transparante werkwijze. Van creatief tuinontwerp en aanleg tot onderhoud en winterse gladheidsbestrijding.",
      "Afspraak is afspraak: duidelijke communicatie, heldere stappen en een vrijblijvende offerte vooraf. We komen graag bij u langs voor een kennismaking."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Tuin met bakstenen zuil, haag en gazon",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Komen jullie vrijblijvend langs?", a: "Ja. We komen graag langs voor een adviesgesprek op uw locatie en sturen daarna een heldere, vrijblijvende offerte." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Zeker, periodiek (wekelijks, maandelijks of per kwartaal) of eenmalig, en ook tijdens uw vakantie." },
    { v: "Doen jullie ook bedrijfsterreinen?", a: "Ja. Van gazon en bestrating tot snoeiwerk en winterdienst, afgestemd op uw bedrijfstijden." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Klaar om uw tuinplannen *waar te maken?*",
    tekst: "Vraag een vrijblijvend adviesgesprek of offerte aan. Bel 077 782 02 26 of stuur een bericht."
  },

  contact: {
    titel: "Vraag een *offerte* aan",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk persoonlijk contact met u op.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg en renovatie", "Tuinonderhoud", "Vijveraanleg", "Overkapping", "Bedrijfsonderhoud of gladheid"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 8 bij 12 meter, nieuw terras en een overkapping"
  }
};

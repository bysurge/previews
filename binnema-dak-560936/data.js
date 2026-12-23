// Binnema Dakwerk (Wolvega). Bron: binnemadakwerk.nl (23-12) + Google (4,8 / 20).
// De vuurfoto op hun site is Adobe Stock en is bewust niet gebruikt.
window.SITE = {
  naam: "Binnema Dakwerk",
  kortNaam: "Binnema",
  plaats: "Wolvega",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 68,
  kleuren: { brand: "#1d4a2a", accent: "#7cc48a", ink: "#17211a", bg: "#f4f5f1", paper: "#fcfdfa", sand: "#e6eae1", line: "#d6dccf", muted: "#5d675e" },
  telefoon: "06 18 89 27 97",
  telefoonIntl: "31618892797",
  waTekst: "App Ronnie",
  waContact: "Stuur een foto van uw dak",
  email: "info@binnemadakwerk.nl",
  adres: ["Spoorsingel 57", "8471 AP Wolvega"],
  kvk: "82553270",
  google: { score: "4,8", aantal: "20" },
  voetTekst: "Familiebedrijf uit Wolvega voor platte daken: nieuwe dakbedekking, renovatie, isolatie, onderhoud en lekkages.",

  hero: { donker: true,
    regels: ["Dakdekkers,", "van vader", "op zoon."],
    tekst: "Binnema Dakwerk uit Wolvega legt, isoleert en onderhoudt platte daken. Voor huizen en bedrijven, nieuw of toe aan een opknapbeurt.",
    foto: "img/top.jpg", fotoMobiel: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "50% 24%",
    fotoAlt: "Bitumen dakbedekking wordt gebrand",
    punten: ["10 jaar garantie op een nieuw dak", "24/7 bij spoed", "Vrijblijvende offerte"]
  },

  marquee: ["Bitumen dakbedekking", "Dakrenovatie", "Nieuw dak", "Dakisolatie", "Dakinspectie", "Jaarlijks onderhoud", "Spoedservice"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "We zijn 24/7 bereikbaar. Lukt het niet in één keer, dan leggen we een noodvoorziening."
  },

  intro: {
    kicker: "Familiebedrijf uit Wolvega",
    tekst: "Ronnie leerde het vak van jongs af aan van zijn vader. Samen het dak op, meekijken en meewerken. Vandaag de dag werken vader en zoon nog steeds samen.",
    stats: [
      { getal: "30+", label: "Jaar dakdekkers in de familie" },
      { getal: "10 jaar", label: "Garantie op een compleet nieuw dak" },
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een lek dichten tot een compleet nieuw dak, met één aanspreekpunt.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/rollen.jpg", pos: "60% 50%",
        tekst: "Met de brandmethode leggen we een dak dat goed aansluit en tegen weer en wind kan. Ook PVC, TPO en EPDM zijn mogelijk.",
        punten: ["Gaat 25 tot 30 jaar mee", "Voor platte en licht hellende daken"] },
      { naam: "Dakrenovatie en nieuw dak", foto: "img/ploeg.jpg", pos: "70% 50%",
        tekst: "Soms kan er een nieuwe laag overheen, soms moet alles eraf. We kijken wat uw dak nodig heeft en regelen het van sloop tot oplevering.",
        punten: ["Overlagen of vervangen", "Ook nieuw houtwerk", "10 jaar garantie op een nieuw dak"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 40%",
        tekst: "Warmte stijgt en verdwijnt via het dak. Met goede isolatie is het 's winters warmer, 's zomers koeler en stookt u minder.",
        punten: ["Bestaande isolatie verbeteren", "Of nieuw aanbrengen"] },
      { naam: "Jaarlijks onderhoud", foto: "img/strak.jpg", pos: "50% 30%", soort: "Onderhoud",
        tekst: "We halen vuil, mos en blad weg, controleren naden en doorvoeren en doen kleine reparaties meteen.",
        punten: ["Vanaf € 95 excl. btw", "Voor platte daken rond Wolvega"], knop: "Onderhoud aanvragen" }
    ],
    meer: [
      { naam: "Dakinspectie", tekst: "We zoeken naar slijtage, scheuren, blazen en losse naden, voordat het lekt." },
      { naam: "Voor aannemers en bedrijven", tekst: "Als onderaannemer verzorgen we het dakwerk op kleine en grote projecten, volgens uw planning." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Van garage tot bedrijfshal",
    tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/groot.jpg", label: "Groot bedrijfsdak", sub: "Tijdens het werk", pos: "50% 40%" },
      { foto: "img/strak.jpg", label: "Nieuw plat dak", sub: "Klaar", pos: "50% 40%" },
      { foto: "img/baan.jpg", label: "Baan voor baan", sub: "Bitumen dakbedekking", pos: "30% 60%" },
      { foto: "img/garage.jpg", label: "Strak tegen de gevel", sub: "Bitumen dakbedekking", pos: "50% 60%" },
      { foto: "img/bus.jpg", label: "Onze bus", sub: "Te herkennen aan de zeshoek", pos: "40% 60%" }
    ]
  },

  garantie: {
    titel: "10 jaar garantie op uw nieuwe dak",
    tekst: "Vervangen we uw complete dak, dan krijgt u standaard 10 jaar garantie. We werken alleen met gecertificeerde producten en staan achter ons werk.",
    lijst: { titel: "Waar u op kunt rekenen", punten: ["Eén aanspreekpunt, korte lijnen", "Advies van begin tot eind", "Alles in overleg met u", "Afspraak is afspraak"] }
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Vooraf weet u wat er gebeurt en wat het kost.",
    foto: "img/bus2.jpg", fotoAlt: "Bus van Binnema Dakwerk", fotoPos: "50% 45%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "We bekijken uw dak", tekst: "We controleren de staat van het dak en geven advies over de beste oplossing." },
      { naam: "Duidelijke offerte", tekst: "Vrijblijvend, en zonder verrassingen achteraf." },
      { naam: "Aan het werk", tekst: "We regelen het van het weghalen van de oude laag tot de oplevering." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Binnema was de 4e dakdekker die kwam voor onze lekkage. De andere 3 probeerden ons een nieuw dak aan te smeren óf vonden het lek niet. De Binnema's kwamen, zagen en overwonnen, waardoor ze nu onze hofleverancier zijn.", naam: "Onno H." },
      { tekst: "Een zeer vakkundige dakdekker die je zeer vriendelijk te woord staat en erg snel komt om een reparatie uit te voeren voor een eerlijke prijs.", naam: "Reina V." },
      { tekst: "Recent door dit top bedrijf mijn dak gezamenlijk met de buurman compleet laten vernieuwen. Zeer professioneel, vriendelijk en stipt.", naam: "Ruben V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Ronnie Binnema",
    rol: "Oprichter van Binnema Dakwerk",
    tekst: [
      "Ronnie ging als jongen al met zijn vader het dak op. Op zijn 17e volgde hij de dakdekkersopleiding bij Tectum in Nieuwegein.",
      "Nu werken vader en zoon samen, met meer dan 30 jaar ervaring in de familie. Voor particulieren en bedrijven, bij nieuwbouw, renovatie en reparaties."
    ],
    foto: "img/bus.jpg", fotoPos: "35% 50%", fotoAlt: "Zwarte bus van Binnema Dakwerk",
    knop: "Stuur Ronnie een bericht"
  },

  faq: [
    { v: "Wat kost een onderhoudsbeurt?", a: "Vanaf € 95 exclusief btw, afhankelijk van de grootte van uw dak. Dat geldt voor platte bitumen daken binnen 15 km rondom Wolvega. Daarbuiten rekenen we voorrijkosten." },
    { v: "Moet mijn oude dakbedekking eraf?", a: "Niet altijd. Soms kan er een nieuwe laag overheen. Liggen er al meerdere lagen of wilt u isoleren, dan is helemaal vervangen vaak verstandiger." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Reken op 25 tot 30 jaar. Goed onderhoud helpt daarbij." },
    { v: "Kan ik ook 's avonds of in het weekend bellen?", a: "Bij spoed wel. Voor lekkage en stormschade zijn we 24/7 bereikbaar." }
  ],

  band: { foto: "img/groot.jpg", fotoPos: "50% 30%", titel: "Toe aan een goed dak?", tekst: "Vraag een vrijblijvende offerte aan. Bellen of appen mag ook." },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Bitumen dakbedekking", "Dakrenovatie en nieuw dak", "Dakisolatie", "Onderhoud", "Dakinspectie", "Lekkage"],
    voorbeeld: "Bijvoorbeeld: plat dak van de garage vernieuwen, ongeveer 20 m²"
  }
};

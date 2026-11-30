// Steging Dakbedekkingen (Oud Gastel / West-Brabant). Bron: stegingdakbedekkingen.nl + Google (4,9 / 22, dakdekkers/google/steging.json). Zie content.md.
// Alleen eigen foto's van hun site en Google-profiel (de veelgebruikte "rollen met brander"-foto bewust niet gebruikt: mogelijk stock).
window.SITE = {
  naam: "Steging Dakbedekkingen",
  kortNaam: "Steging",
  plaats: "Oud Gastel",
  vak: "Dakdekker",
  titelExtra: "Dakdekker platte daken in West-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-op-foto.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#14261b", accent: "#1f6b34" },
  telefoon: "0165 513 797",
  telBel: "+31165513797",
  whatsapp: false,
  email: "info@stegingdakbedekkingen.nl",
  adres: ["Rolleweg 36", "4751 VB Oud Gastel"],
  kvk: "59568305",
  google: { score: "4,9", aantal: "22" },
  navCta: "Offerte",
  ctaTekst: "Vraag gratis een offerte aan",
  voetTekst: "Familiebedrijf in platte daken sinds 1987. Renovatie, reparatie, onderhoud en nieuwbouw in Roosendaal, Breda, Bergen op Zoom en heel West-Brabant.",

  hero: {
    regels: ["Platte daken,", "strak en", "waterdicht."],
    tekst: "Renovatie, reparatie en onderhoud van platte daken in West-Brabant. Een familiebedrijf, van vader op zoon, sinds 1987.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "40% 50%",
    donker: true,
    fotoAlt: "Nieuw bitumen plat dak, afgewerkt door Steging Dakbedekkingen",
    punten: ["Sinds 1987", "VEBIDAK erkend", "10 jaar garantie", "1200+ klanten"]
  },

  marquee: ["Dakrenovatie", "Daklekkage", "Dakonderhoud", "Bitumen dakbedekking", "Dakisolatie", "Nieuwbouw daken", "Lichtkoepels", "Dakadvies"],

  spoed: {
    titel: "Lekkage? Wij hebben een 24-uurs noodservice.",
    tekst: "Snel ingrijpen voorkomt schade aan uw huis of pand. Bel ons, ook buiten kantoortijd.",
    knop: "Bel 0165 513 797"
  },

  intro: {
    kicker: "Over Steging",
    tekst: "Bij een lekkage of een versleten plat dak begint het met de oorzaak. We beoordelen eerlijk of plaatselijk herstel volstaat, of dat renovatie, eventueel met extra isolatie, beter is.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "1987", label: "Familiebedrijf sinds" },
      { getal: "10 jaar", label: "Verzekerde garantie" },
      { getal: "1200+", label: "Tevreden klanten" }
    ]
  },

  keurmerkenTitel: "Erkend vakmanschap",
  keurmerken: [
    { naam: "VEBIDAK", sub: "Partner van de Vereniging Dakbedekkingsbranche Nederland", logo: "img/vebidak.png" }
  ],

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Wij zijn gespecialiseerd in platte daken. Na een inspectie weet u precies waar u aan toe bent.",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Uw platte dak vernieuwd, en meteen de kans om het te isoleren. Tijdig renoveren voorkomt een compleet nieuw dak.",
        punten: ["Gratis dakinspectie", "Maatwerk per dak", "Ook monumentale daken"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "We sporen de oorzaak op en repareren uw platte dak gericht. Bij spoed staat onze 24-uurs noodservice klaar.",
        punten: ["Oorzaak opsporen", "Gerichte reparatie", "24-uurs noodservice"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "We controleren naden, dakranden, doorvoeren en afvoeren, zodat slijtage vroeg wordt ontdekt. Ook met onderhoudscontract.",
        punten: ["Periodieke controle", "Onderhoudscontract", "Voor huis, bedrijf of schuur"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Met PIR-platen: dun, licht, sterk en goed beloopbaar. Meer wooncomfort en minder gasverbruik.",
        punten: ["PIR-isolatie", "Opstanden en dorpels gecontroleerd", "Verdient zich snel terug"] }
    ],
    meer: [
      { naam: "Bitumen dakbedekking", tekst: "Sterk, waterdicht en tientallen jaren houdbaar. Met grindlaag of in het wit." },
      { naam: "Nieuwbouw daken", tekst: "De complete dakopbouw, van dakbeschot tot afwerking. Ook voor aannemers." },
      { naam: "Lichtkoepels", tekst: "Netjes ingewerkt in de dakbedekking, bij renovatie en nieuwbouw." },
      { naam: "Dakadvies", tekst: "Scheuren, blazen of losse randen? We vertellen u eerlijk wat nodig is." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Uitgevoerde daken",
    tekst: "Een greep uit ons werk aan woningen en bedrijfspanden in West-Brabant.",
    items: [
      { foto: "img/bedrijfspand.jpg", label: "Plat dak bedrijfspand", sub: "Bitumen dakbedekking", pos: "50% 50%" },
      { foto: "img/lichtkoepels.jpg", label: "Lichtkoepels ingewerkt", sub: "Dakrenovatie" },
      { foto: "img/lichtstraat.jpg", label: "Dak met lichtstraat", sub: "Bitumen" },
      { foto: "img/aanbouw.jpg", label: "Aanbouwdak", sub: "Nieuwe dakbedekking" },
      { foto: "img/nieuwbouw.jpg", label: "Plat dak met grindrand", sub: "Bosschenhoofd", pos: "20% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Bij ieder project bespreken we vooraf de staat van het dak, de oplossing en de materialen. Zo weet u wat er gebeurt.",
    foto: "img/lichtkoepels.jpg", fotoPos: "50% 50%", fotoAlt: "Gerenoveerd plat dak van Steging Dakbedekkingen",
    stappen: [
      { naam: "Gratis inspectie", tekst: "We kijken naar de dakbedekking, aansluitingen en afwatering." },
      { naam: "Eerlijk advies", tekst: "We leggen uit wat nodig is en welke alternatieven passen. U betaalt alleen voor wat nodig is." },
      { naam: "Vakkundig uitgevoerd", tekst: "Door ervaren, gecertificeerde dakdekkers. Afspraak is afspraak." },
      { naam: "Garantie en nazorg", tekst: "Standaard 10 jaar verzekerde garantie, met certificaat." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Robin heeft bij ons alle daken gebrand en het ziet er uitstekend uit. Hij en zijn werknemers hebben zeer netjes gewerkt, alles opgeruimd en de communicatie was altijd goed en duidelijk. … Wij zijn zeer tevreden!", naam: "Luc" },
      { tekst: "Steging heeft bij ons in juli het plat dak en erker voorzien van een nieuwe laag bitumen inclusief nieuwe aluminium lijsten en vernieuwen afvoer. Ze komen hun afspraken goed na. Resultaat ziet er strak uit.", naam: "Corne" },
      { tekst: "Wij hadden een daklekkage die snel verholpen moest worden. … Gelijk een afspraak gemaakt, en ze hebben dit gelijk opgelost. Robin (de eigenaar) kwam zelf.", naam: "Van Dulst Watersport" },
      { tekst: "Steging Dakbedekkingen stond binnen 24 uur bij ons op de stoep om het dak te inspecteren. Kortom, fijn bedrijf om mee te werken, en komen hun afspraken na.", naam: "CBD Olie online" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Van vader op zoon, sinds 1987",
    rol: "Robin Steging, eigenaar",
    tekst: [
      "Steging Dakbedekkingen is een familiebedrijf uit Oud Gastel, opgericht in 1987 en inmiddels in de tweede generatie. Al die jaren renoveren en leggen we platte daken aan, met goede service en nazorg.",
      "We zijn aangesloten bij VEBIDAK, de brancheorganisatie die de kwaliteitsnormen in de dakbranche bewaakt. Eigenaar Robin komt vaak zelf langs."
    ],
    foto: "img/bus.jpg", fotoPos: "20% 0%", fotoAlt: "De bus van Steging Dakbedekkingen bij een gerenoveerd plat dak",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Heel West-Brabant",
    tekst: "Vanuit Oud Gastel werken we in de hele regio. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Roosendaal", "Breda", "Bergen op Zoom", "Oudenbosch", "Rucphen", "Sprundel", "Bosschenhoofd", "Zegge", "Sint Willebrord", "Oud Gastel"]
  },

  faq: [
    { v: "Reparatie of renovatie?", a: "Is alleen een naad, dakbaan of aansluiting kapot en is de rest nog goed, dan volstaat herstel vaak. Bij terugkerende lekkage of vocht in de dakopbouw adviseren we eerst een inspectie." },
    { v: "Wat houdt de garantie in?", a: "U krijgt standaard 10 jaar verzekerde garantie op waterdichtheid, met een certificaat. Dit zit al bij de prijs inbegrepen." },
    { v: "Wat kost een dakrenovatie?", a: "Er is geen standaardprijs: het hangt af van het probleem, de vierkante meters, de materialen en de tijd. Na een gratis inspectie krijgt u een duidelijke offerte." },
    { v: "Kunnen jullie het dak meteen isoleren?", a: "Ja. Bij een renovatie bekijken we of isoleren kan, en controleren we of opstanden, lood en dorpels hoog genoeg zitten." }
  ],

  band: {
    foto: "img/avond.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Vraag een gratis inspectie aan. U krijgt eerlijk advies en een duidelijke offerte."
  },

  contact: {
    titel: "Vraag gratis een offerte aan",
    tekst: "Vertel ons wat er aan uw dak moet gebeuren. Liever eerst overleggen? Bel 0165 513 797.",
    onderwerpen: ["Dakrenovatie", "Daklekkage", "Dakonderhoud", "Dakisolatie", "Nieuwbouw", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 20 m², er komt water binnen bij de lichtkoepel",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

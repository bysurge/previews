// Heesmans Dakwerken B.V. (Mierlo). Bron: heesmansdakwerken.nl (17-12) + Google (4,2 uit 9, niet getoond). Zie google.md.
// Alle foto's eigen (van hun site). Geen eigenaarsnaam op de site: bedrijfsnaam + "jullie".
window.SITE = {
  naam: "Heesmans Dakwerken B.V.",
  kortNaam: "Heesmans Dakwerken",
  plaats: "Mierlo",
  vak: "Dakdekker",
  titelExtra: "Specialist in platte daken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#0b2559", accent: "#62b22c" },
  telefoon: "0492 66 42 45",
  telBel: "+31492664245",
  whatsapp: false,
  email: "info@heesmansdakwerken.nl",
  adres: ["Industrieweg 25", "5731 HP Mierlo"],
  kvk: "17140478",
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  voetTekst: "Gespecialiseerd dakdekkersbedrijf uit Mierlo, al ruim 50 jaar actief. Nieuwbouw, onderhoud en renovatie van platte daken, groendaken en energiedaken, voor heel Nederland.",

  hero: {
    regels: ["Een dak waar", "u op kunt bouwen."],
    tekst: "Heesmans Dakwerken is al ruim 50 jaar gespecialiseerd in platte daken: nieuwbouw, onderhoud en renovatie, voor woningbouw, zorg, industrie en particulieren door heel Nederland.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/p15.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Plat dak met lichtkoepel, aangebracht door Heesmans Dakwerken",
    donker: true,
    punten: ["Ruim 50 jaar ervaring", "10 jaar garantie op een nieuw dak", "VCA-gecertificeerd"]
  },

  marquee: ["Dakrenovatie", "Daklekkage", "Dakonderhoud", "Bitumen", "Kunststof dakbedekking", "Groendaken", "Zonnepanelen", "Valbeveiliging", "Duurzame daken", "Nieuwbouw"],

  spoed: {
    titel: "Daklekkage? Wij staan 24/7 klaar.",
    tekst: "Onze spoedservice is er voor lekkages en calamiteiten. Met een onderhoudscontract voorkomt u ze liever dan dat u ze moet oplossen.",
    knop: "Bel 0492 66 42 45"
  },

  intro: {
    kicker: "Dakdekker in Mierlo",
    tekst: "Van een kleine renovatie tot een complex bedrijfsdak: een vast team van gecertificeerde vaklieden, goede materialen met keurmerken en korte lijntjes. U hoeft zich nergens zorgen over te maken.",
    stats: [
      { getal: "50+", label: "Jaar ervaring" },
      { getal: "1983", label: "Lid van Vebidak" },
      { getal: "10 jaar", label: "Garantie op een nieuw dak" },
      { getal: "24/7", label: "Spoedservice" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Bitumineuze en kunststof dakbedekking, inclusief permanente valbeveiliging, groendaken en energiedaken.",
    items: [
      { naam: "Dakrenovatie", foto: "img/werk1.jpg", pos: "50% 50%",
        tekst: "Is uw dak versleten? Na een inspectie krijgt u een helder plan: de hele dakconstructie vernieuwen of alleen een nieuwe dakbedekking, afhankelijk van het dak, de staat en uw budget.",
        punten: ["Grote en kleine projecten", "Plan van aanpak vooraf", "10 jaar garantie"] },
      { naam: "Daklekkage", foto: "img/doorvoer.jpg", pos: "50% 50%",
        tekst: "Een lekkage komt altijd onverwacht. Onze spoedservice staat 24/7 klaar en is snel ter plaatse, zodat u dezelfde dag geholpen wordt.",
        punten: ["24/7 spoedservice", "Snel ter plaatse", "Onderhoudscontract mogelijk"] },
      { naam: "Dakonderhoud", foto: "img/p43.jpg", pos: "50% 40%",
        tekst: "Jaarlijks onderhoud verlengt de levensduur van uw dak. Met een onderhoudscontract komen we een paar keer per jaar langs en betaalt u een vast bedrag.",
        punten: ["Dakinspecties", "Vast bedrag per jaar", "Kleine reparaties direct"] },
      { naam: "Duurzame daken", foto: "img/solar.jpg", pos: "50% 50%",
        tekst: "Groendaken, zonnepanelen, isolatie en witte, koelende dakbedekking: een dak dat energie bespaart en bijdraagt aan een beter milieu.",
        punten: ["Groendaken", "Zonnepanelen", "Isolatieverbetering"] },
      { naam: "Dakveiligheid", foto: "img/metaal.jpg", pos: "50% 50%",
        tekst: "Advies over valbeveiliging en dakankers, inclusief de verplichte jaarlijkse keuring, met een duidelijk onderhoudscontract.",
        punten: ["Valbeveiliging", "Dakankers", "Jaarlijkse keuring"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken waar wij aan werkten",
    tekst: "Een greep uit onze projecten, van zorg en industrie tot woningbouw.",
    items: [
      { foto: "img/p12.jpg", label: "Gezondheidscentrum", sub: "Project", pos: "50% 50%" },
      { foto: "img/p13.jpg", label: "Beuningen", sub: "Project", pos: "50% 60%" },
      { foto: "img/p14.jpg", label: "Aviation Cosmetics, Malta", sub: "Project", pos: "50% 50%" },
      { foto: "img/p15.jpg", label: "Senzer Direct Werk", sub: "Project", pos: "50% 50%" },
      { foto: "img/p44.jpg", label: "Plat dak met installaties", sub: "Dakrenovatie", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Korte lijntjes, heldere afspraken en een snelle service.",
    stappen: [
      { naam: "Dakinspectie", tekst: "We komen langs voor een grondige inspectie van uw dak en leggen onze bevindingen vast in een rapportage." },
      { naam: "Advies en offerte", tekst: "U krijgt advies op maat met een duidelijke offerte waarin uw wensen zijn meegenomen." },
      { naam: "Uitvoering", tekst: "Gecertificeerde vaklieden voeren het werk uit, op een veilige manier en volgens de gemaakte afspraken." },
      { naam: "Garantie en onderhoud", tekst: "Op een nieuw dak krijgt u 10 jaar garantie, en met een onderhoudscontract blijft het dak in conditie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Heesmans Dakwerken ingeschakeld voor de renovatie aan ons dak. Een vakkundige service. Het eindresultaat overtrof onze verwachtingen.", naam: "F. van Els, Mierlo" },
      { tekst: "Goede service, fijn personeel en vakkundig advies. Alles wat we zochten hebben wij bij Heesmans Dakwerken gevonden. Heel erg tevreden.", naam: "M. Veldman, Nijmegen" },
      { tekst: "Er werd een dak inspectie uitgevoerd waarbij alles duidelijk werd benoemd en uitgelegd. Monteur was zeer correct en vakkundig. Alle afval werd keurig opgeruimd.", naam: "Guus van Bavel", sterren: 4 },
      { tekst: "Snelle service, gebruik gemaakt toen wij een lekkage hadden. Dakdekker komt eerlijk en kundig over.", naam: "Mark Raats" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Al ruim 50 jaar dakwerk uit Mierlo",
    tekst: [
      "Wat begon met het aanleggen van bitumen dakbedekking is uitgegroeid tot een gespecialiseerd dakdekkersbedrijf met diverse diensten. Heesmans Dakwerken is al sinds 1983 lid van branchevereniging Vebidak.",
      "We werken voor woningbouw, industrie, zorg, horeca en particulieren, met gecertificeerde vaklieden die al jaren bij ons zijn. Korte lijntjes, heldere afspraken en snelle service staan bij ons nog altijd voorop."
    ],
    foto: "img/werk2.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker legt bitumen dakbedekking op een plat dak",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Vanuit Mierlo, door heel Nederland",
    tekst: "We werken voor opdrachtgevers in de regio en voor grotere projecten door het hele land.",
    plaatsen: ["Mierlo", "Helmond", "Eindhoven", "Nuland", "Nijmegen", "Arnhem", "Beuningen", "Heel Nederland"]
  },

  faq: [
    { v: "Wat doen jullie bij een lekkage?", a: "Onze spoedservice staat 24/7 klaar en komt snel langs, vaak dezelfde dag. Daarna bespreken we hoe de lekkage blijvend wordt opgelost." },
    { v: "Welke daken doen jullie?", a: "Vooral platte daken met bitumineuze of kunststof dakbedekking, inclusief groendaken en energiedaken met zonnepanelen." },
    { v: "Is er garantie op een nieuw dak?", a: "Ja, op een nieuw dak geven we 10 jaar garantie." },
    { v: "Wat is een onderhoudscontract?", a: "We komen een aantal keren per jaar langs om uw dak te inspecteren en te onderhouden. Kleine reparaties zijn zo gedekt en u betaalt een vast bedrag." },
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Van een grote complexe opdracht tot een kleinschalig project: u kunt bij ons terecht." }
  ],

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. Bij een acute lekkage kunt u ons 24/7 bellen.",
    onderwerpen: ["Daklekkage", "Dakrenovatie", "Dakonderhoud", "Duurzaam dak", "Valbeveiliging", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van ongeveer 120 m², lekkage bij de lichtkoepel",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

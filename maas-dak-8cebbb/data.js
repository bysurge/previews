// Maas Dakbedekking, Sprang-Capelle. Bron: maasdakbedekking.nl (10-12) + Google (5,0 uit 26). Zie content.md.
// Alle foto's eigen (site + Google-profiel). Geen voornaam: eigenaar staat niet bij naam op de eigen site.
window.SITE = {
  naam: "Maas Dakbedekking",
  kortNaam: "Maas Dakbedekking",
  plaats: "Sprang-Capelle",
  vak: "Dakdekker",
  titelExtra: "Dakdekker voor platte daken in Waalwijk, Kaatsheuvel en Tilburg",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-foto.svg",
  logoHoogte: 40,
  kleuren: { brand: "#1f2124", accent: "#c8372d" },
  telefoon: "06 81 35 90 91",
  telefoonIntl: "31681359091",
  telBel: "+31681359091",
  email: "info@maasdakbedekking.nl",
  adres: ["Tinus van der Sijdestraat 11H", "5161 CD Sprang-Capelle"],
  google: { score: "5,0", aantal: "26" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "WhatsApp",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Specialist in platte daken in Midden-Brabant. Bitumen, kunststof (PVC) en zinken dakgoten, voor nieuwbouw, renovatie, onderhoud en lekkage. Ervaring sinds 2006.",

  hero: {
    regels: ["Platte daken,", "strak en waterdicht."],
    tekst: "Maas Dakbedekking legt en vernieuwt platte daken in Midden-Brabant: bitumen, PVC en zinken dakgoten. Sinds 2006, met één vast aanspreekpunt van offerte tot oplevering.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoPosMobiel: "40% 60%",
    fotoAlt: "Nieuw bitumen plat dak met schoorsteen, gelegd door Maas Dakbedekking",
    donker: true,
    punten: ["Ervaring sinds 2006", "Alleen A-merken", "Bij lekkage 7 dagen per week bereikbaar"]
  },

  marquee: ["Bitumen daken", "PVC dakbedekking", "Resitrix", "Zinken dakgoten", "Dakrenovatie", "Dakisolatie", "Nieuwbouw", "Lekkage", "Onderhoud", "Dakkapellen"],

  spoed: {
    titel: "Daklekkage? Wacht niet, bel direct.",
    tekst: "We repareren ter plekke of maken een noodreparatie en plannen daarna het herstel. Bij lekkage zijn we zeven dagen per week bereikbaar.",
    knop: "Bel 06 81 35 90 91"
  },

  intro: {
    kicker: "Specialist platte daken · Midden-Brabant",
    tekst: "Ieder dak leggen we met vakmanschap en oog voor detail, met materialen van grote fabrikanten. En je hebt altijd één aanspreekpunt, van opname tot oplevering.",
    stats: [
      { getal: "2006", label: "Sinds dit jaar actief" },
      { getal: "5,0", label: "Op Google, 26 reviews" },
      { getal: "20-30 jr", label: "Levensduur bitumen dak" },
      { getal: "7 dagen", label: "Bereikbaar bij lekkage" }
    ]
  },

  keurmerkenTitel: "We werken met materialen van",
  keurmerken: [
    { naam: "Icopal", sub: "Bitumen dakbedekking", logo: "img/merk-icopal.png" },
    { naam: "Renolit Alkorplan", sub: "PVC dakbedekking", logo: "img/merk-renolit.png" },
    { naam: "Soprema", sub: "Dakbedekkingssystemen", logo: "img/merk-soprema.png" }
  ],

  diensten: {
    titel: "Alles voor een waterdicht plat dak",
    tekst: "Nieuw dak, renovatie, onderhoud of een lekkage: we komen eerst kijken en maken dan een offerte op maat, zodat je vooraf weet waar je aan toe bent.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Sterk, waterdicht en een goede prijs-kwaliteit. We werken met APP-bitumen (goed tegen zon en hitte) en SBS-bitumen (extra soepel, ook bij kou).",
        punten: ["APP en SBS bitumen", "Levensduur 20 tot 30 jaar", "Soms over de oude laag heen"] },
      { naam: "Kunststof daken (PVC)", foto: "img/pvc-dak.jpg", pos: "50% 55%",
        tekst: "Licht, sterk en onderhoudsvriendelijk. De banen worden met hete lucht gelast, zonder open vuur. We werken met PVC, Resitrix en Universal.",
        punten: ["PVC, Resitrix en Universal", "Naden heteluchtgelast", "Levensduur ca. 25 tot 30 jaar"] },
      { naam: "Dakrenovatie en isolatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is je dak verouderd? We brengen het naar de huidige Rc-waarde met isolatie van bovenaf en maken het weer helemaal waterdicht.",
        punten: ["Isolatie van bovenaf", "Rc-waarde 3,64 bij renovatie", "Waterdichtheid hersteld"] },
      { naam: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 50%",
        tekst: "Een aanbouw, opbouw, dakkapel of complete woning? Na een gesprek over je wensen krijg je een offerte op maat voor het platte dak.",
        punten: ["Aanbouw en opbouw", "Dakkapellen", "Complete woningen"] },
      { naam: "Zinken dakgoten", foto: "img/zinkgoot.jpg", pos: "50% 50%",
        tekst: "Op maat gemaakte goten van hoogwaardig walszink. Een goed geplaatste zinken goot gaat gemakkelijk 40 tot 50 jaar mee.",
        punten: ["Mastgoten en bakgoten", "Zinken hemelwaterafvoeren", "Precies passend op maat"] },
      { naam: "Lekkage en onderhoud", foto: "img/lassen.jpg", pos: "50% 50%",
        tekst: "Lekkage? We repareren ter plekke of maken een noodreparatie. Voor onderhoud aan dak en goten stellen we graag een onderhoudscontract op maat op.",
        punten: ["Snel ter plaatse bij lekkage", "Noodreparatie waar nodig", "Onderhoudscontract op maat"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Werk in beeld",
    titel: "Een greep uit ons werk",
    tekst: "Bitumen en PVC, met strak randwerk, lichtkoepels en zink. Allemaal eigen projecten.",
    items: [
      { foto: "img/pvc-rand.jpg", label: "PVC dak met strakke dakrand", sub: "Kunststof dak", pos: "50% 55%" },
      { foto: "img/lichtkoepels.jpg", label: "Nieuwe dakbedekking rond lichtkoepels", sub: "Nieuwbouw", pos: "50% 50%" },
      { foto: "img/zonnepanelen.jpg", label: "PVC dak klaar voor zonnepanelen", sub: "Kunststof dak", pos: "50% 50%" },
      { foto: "img/zinkdak.jpg", label: "Zinken dak en dakrand", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/uitzicht.jpg", label: "Bitumen dak, netjes afgewerkt", sub: "Renovatie", pos: "50% 60%" }
    ]
  },

  garantie: {
    kicker: "Kwaliteit", navNaam: "Kwaliteit",
    titel: "Materialen die lang meegaan",
    tekst: "We werken alleen met merken van grote fabrikanten. Zo heb je bij een garantievraag altijd de zekerheid dat het opgelost kan worden. Met goed onderhoud haal je deze levensduur gemakkelijk.",
    jaren: [
      { jaar: "20-30 jaar", tekst: "Bitumen dakbedekking, bij goede aanleg en onderhoud" },
      { jaar: "25-30 jaar", tekst: "PVC dakbedekking, afhankelijk van materiaal en dikte" },
      { jaar: "40-50 jaar", tekst: "Een goed geplaatste zinken dakgoot van walszink" }
    ],
    lijst: {
      titel: "Waarom Maas Dakbedekking",
      punten: ["Ervaring sinds 2006 met alle soorten platte daken", "Eén aanspreekpunt voor je hele project", "Inspectie op het dak vóór de offerte", "Eerlijk advies: reparatie waar het kan", "Alles netjes en opgeruimd achtergelaten", "Ook randwerk, lood en zink"]
    },
    merken: ["Icopal", "Renolit", "Soprema"],
    merkenTekst: "We werken onder andere met"
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Voor het uitbrengen van een offerte kwam Maas zelf inspecteren zodat de offerte klopt, geen addertjes onder het gras of tegenvallers achteraf. Reageert snel, geeft een eerlijk en betrouwbaar advies, komt afspraken perfect na, levert vakwerk en laat alles netjes en opgeruimd achter!", naam: "Walter v.d. W." },
      { tekst: "Ons dak was 30 jaar oud en omdat we lekkages voor wilden zijn zochten wij een lokaal bedrijf om ons dak te renoveren. … Van offerte tot uitvoering keurig en correct ons bitumen dakbedekking overlaagd. Rustige mensen die echt de tijd nemen om een mooi stuk werk te maken.", naam: "JP S." },
      { tekst: "Reageert snel, komt zijn afspraken na en is betrouwbaar. Nu bij een nieuwe lekkage wederom snel en prettig contact.", naam: "Lisanne V." },
      { tekst: "In goed overleg kwam Maas dezelfde dag nog langs en heeft na inspectie gelijk een nieuwe nokpan geplaatst. Klantvriendelijk helder en transparant in communicatie en kosten.", naam: "Gerrit d. V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Allround dakdekker, thuis op het platte dak",
    tekst: [
      "Al sinds 2006 werken we aan duurzame en waterdichte daken. Vanuit Sprang-Capelle verzorgt Maas Dakbedekking complete dakprojecten in Midden-Brabant.",
      "We zijn gespecialiseerd in bitumen (APP en SBS) en kunststof dakbedekking (PVC, Resitrix en Universal), inclusief al het randwerk. Ieder dak wordt gelegd met vakmanschap en oog voor detail, en je hebt van begin tot eind één vast aanspreekpunt."
    ],
    foto: "img/bus.jpg", fotoPos: "55% 50%", fotoAlt: "Bus en aanhanger van Maas Dakbedekking",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Van opname tot uitvoering, zonder verrassingen achteraf.",
    stappen: [
      { naam: "Contact", tekst: "Je belt, appt of mailt. Stuur gerust een foto van je dak mee." },
      { naam: "Opname", tekst: "We inspecteren je dak grondig, zodat de oplossing past bij wat je nodig hebt." },
      { naam: "Offerte", tekst: "Een duidelijke prijsopgave op maat, met de kosten en het plan van aanpak." },
      { naam: "Uitvoering", tekst: "Vakkundig gelegd met hoogwaardige materialen, en alles netjes achtergelaten." }
    ]
  },

  werkgebied: {
    titel: "Dakdekker in Midden-Brabant",
    tekst: "Vanuit Sprang-Capelle werken we in Kaatsheuvel, Waalwijk, Tilburg en de hele regio, van 's-Hertogenbosch tot Breda en Eindhoven. Twijfel je of we bij jou langskomen? Vraag het gerust.",
    plaatsen: ["Sprang-Capelle", "Waalwijk", "Kaatsheuvel", "Tilburg", "'s-Hertogenbosch", "Breda", "Eindhoven"]
  },

  faq: [
    { v: "Wat is beter voor mijn platte dak: bitumen of PVC?", a: "Dat hangt af van je dakconstructie, de ondergrond, de bestaande dakbedekking en je budget. Bitumen is sterk met een goede prijs-kwaliteit; PVC is licht, onderhoudsvriendelijk en wordt zonder open vuur gelast. We kijken eerst naar je dak en adviseren dan eerlijk." },
    { v: "Hoe lang gaat een plat dak mee?", a: "Een goed gelegd bitumen dak gaat doorgaans 20 tot 30 jaar mee, PVC ongeveer 25 tot 30 jaar. Een zinken dakgoot kan 40 tot 50 jaar meegaan. Regelmatig onderhoud helpt om die levensduur te halen." },
    { v: "Moet mijn hele dak vervangen worden?", a: "Niet altijd. Scheuren, blazen, losse naden of steeds terugkerende lekkages wijzen op slijtage, maar soms is een gerichte reparatie genoeg. Soms kan nieuwe dakbedekking zelfs over de bestaande laag. We bekijken het en adviseren wat echt nodig is." },
    { v: "Wat kost een nieuw plat dak?", a: "Dat hangt af van de oppervlakte, de bestaande dakbedekking, de werkzaamheden en eventuele isolatie. Omdat ieder dak anders is, maken we na een opname een offerte op maat. Zo weet je vooraf precies waar je aan toe bent." },
    { v: "Ik heb een lekkage. Hoe snel kunnen jullie komen?", a: "Bel direct. We repareren ter plekke of maken een noodreparatie en plannen daarna het herstel. Bij lekkage zijn we zeven dagen per week bereikbaar." },
    { v: "In welke plaatsen werken jullie?", a: "In Midden-Brabant: onder andere Sprang-Capelle, Waalwijk, Kaatsheuvel en Tilburg, en verder richting 's-Hertogenbosch, Breda en Eindhoven." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vraag een vrijblijvende offerte aan. We komen eerst kijken, zodat de prijs klopt en er achteraf geen verrassingen zijn."
  },

  contact: {
    titel: "Vrijblijvende offerte aanvragen",
    tekst: "Vertel kort wat er aan je dak speelt, dan nemen we zo snel mogelijk contact op. Liever direct contact? Bel of app gerust.",
    onderwerpen: ["Offerte nieuw dak", "Daklekkage", "Dakrenovatie / isolatie", "Bitumen dak", "PVC / kunststof dak", "Zinken dakgoten", "Nieuwbouw of dakkapel", "Onderhoudscontract", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ca. 25 m², lekt bij de lichtkoepel",
    belofte: "Altijd vrijblijvend, met één vast aanspreekpunt."
  }
};

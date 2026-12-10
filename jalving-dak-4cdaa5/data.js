// Jalving BV Dakdekkersbedrijf, Emmen. Bron: jalving.nl (10-12) + Google (4,0 uit 41: score NIET getoond, < 4,5). Zie content.md.
// Insteek "vindbaar": duidelijke diensten, projecten, werkgebied en veelgestelde vragen in hun eigen woorden.
// Jaartal weggelaten: site zegt zowel "sinds 1968" als "30 jaar in het vak" (tegenstrijdig).
// Alle foto's eigen (site + Google-profiel). Geen 06/WhatsApp: whatsapp false, bellen via vast nummer.
window.SITE = {
  naam: "Dakdekkersbedrijf Jalving",
  kortNaam: "Jalving",
  plaats: "Emmen",
  vak: "Dakdekker",
  titelExtra: "Specialist in platte daken, Emmen",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-wit.svg",
  logoHoogte: 40,
  kleuren: { brand: "#123a2f", accent: "#7fb13a" },
  telefoon: "0591 668 120",
  telBel: "+31591668120",
  whatsapp: false,
  email: "info@jalving.nl",
  adres: ["Roald Amundsenstraat 4", "7825 AT Emmen"],
  kvk: "04068872",
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Dakdekkersbedrijf uit Emmen, gespecialiseerd in platte en licht hellende daken met bitumen, kunststof en EPDM. Voor bedrijven en particulieren, met standaard 10 jaar garantie.",

  hero: {
    regels: ["Specialist in", "platte daken."],
    tekst: "Jalving maakt, renoveert en onderhoudt platte en licht hellende daken met bitumen, kunststof en EPDM. Voor bedrijven én particulieren: of het nu om 8 m² gaat of om 80.000 m².",
    foto: "img/hero.jpg", fotoPos: "40% 40%",
    fotoPosMobiel: "62% 40%",
    fotoAlt: "Dakdekker van Jalving op een bouwproject bij zonsopkomst",
    donker: true,
    badge: "Team van 70 dakprofessionals",
    punten: ["10 jaar garantie", "ISO 9001 en VCA", "Bedrijven en particulieren"]
  },

  marquee: ["Platte daken", "Bitumen", "Kunststof", "EPDM", "Nieuwbouw", "Renovatie", "Dakonderhoud", "Dakreparatie", "Lichtkoepels", "Dakisolatie", "Duurzame daken"],

  spoed: {
    titel: "Lekkage? Bel ons direct.",
    tekst: "We doen er alles aan om u zo snel mogelijk te helpen. Bel en vertel kort wat er aan de hand is.",
    knop: "Bel 0591 668 120"
  },

  intro: {
    kicker: "Dakdekkersbedrijf Jalving",
    tekst: "Wij zijn gespecialiseerd in platte en licht hellende daken, voor nieuwbouw en renovatie, in heel Nederland en daarbuiten. Met een team van 70 vakmensen, de beste materialen en de nieuwste duurzame dakconcepten.",
    stats: [
      { getal: "70", label: "Dakprofessionals" },
      { getal: "300.000", label: "m² nieuwbouwdak per jaar" },
      { getal: "200.000", label: "m² dak in onderhoud per jaar" },
      { getal: "10 jaar", label: "Garantie, uit te breiden tot 25" }
    ]
  },

  keurmerkenTitel: "Certificaten en waarborgen",
  keurmerken: [
    { naam: "VCA", sub: "Veiligheid, gezondheid en milieu", logo: "img/vca.png" },
    { naam: "ISO 9001", sub: "Kwaliteitsmanagement", logo: "img/iso9001.png" },
    { naam: "ISO 14001", sub: "Milieumanagement", logo: "img/iso14001.jpg" },
    { naam: "BRL 4702", sub: "Verwerkingsrichtlijn", logo: "img/brl4702.png" }
  ],

  diensten: {
    titel: "Van nieuwbouw tot reparatie",
    tekst: "Bitumen, kunststof of EPDM: we adviseren welk dakpakket het beste past, op korte én lange termijn. U krijgt altijd een offerte op maat met alle materialen en kosten op een rij.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 50%",
        tekst: "Van woningbouw tot distributiecentrum. Hoe eerder we betrokken zijn, hoe sneller, goedkoper en soepeler het project loopt.",
        punten: ["Advies in een vroeg stadium", "Ervaren in bouwteams", "Meer dan 300.000 m² per jaar"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Uw bestaande platte dak vernieuwd met het dakpakket dat bij uw gebouw past. Vakmanschap en goed toezicht tijdens het hele proces.",
        punten: ["Bitumen, kunststof of EPDM", "Meer dan 100.000 m² per jaar", "10 jaar garantie"] },
      { naam: "Dakonderhoud en inspectie", foto: "img/onderhoud.jpg", pos: "50% 45%",
        tekst: "We reinigen het dak, voeren vuil af en signaleren zwakke plekken op tijd. Zo voorkomt u schade en gaat uw dak zo lang mogelijk mee.",
        punten: ["Dakinspectie op locatie", "Onderhoudscontract op maat", "Voor bedrijven en particulieren"] },
      { naam: "Dakreparatie en lekkage", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Lekt uw dak? Bel ons, dan doen we er alles aan om u zo snel mogelijk te helpen en het dak weer waterdicht te maken.",
        punten: ["Snel ter plaatse", "Oorzaak opgespoord", "Duurzaam hersteld"] },
      { naam: "Duurzame daken", foto: "img/duurzaam.jpg", pos: "50% 50%",
        tekst: "Groene daken, retentiedaken en daken voor zonnepanelen. Witte dakbedekking onder zonnepanelen levert zelfs een hoger rendement op.",
        punten: ["Isolatie met PIR, steenwol of EPS", "Geschikt voor zonnepanelen", "Recyclebare materialen"] },
      { naam: "Lichtkoepels en dakisolatie", foto: "img/lichtkoepel.jpg", pos: "50% 50%",
        tekst: "Meer daglicht met een lichtkoepel of dakluik, en een warmer huis met goede dakisolatie. Netjes en waterdicht ingewerkt in uw platte dak.",
        punten: ["Lichtkoepels en dakluiken", "Dakisolatie", "Waterdicht afgewerkt"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken die wij hebben gemaakt",
    tekst: "Van een circulair dak in Heerenveen tot een parkeergarage op Schiphol: een greep uit onze projecten.",
    items: [
      { foto: "img/p-schiphol.jpg", label: "Parkeergarage P3 Schiphol", sub: "2-laags bitumen, mechanisch bevestigd", pos: "50% 50%" },
      { foto: "img/p-woonfabriek.jpg", label: "Van Wijnen Woonfabriek, Heerenveen", sub: "Circulair, herbruikbaar daksysteem", pos: "50% 50%" },
      { foto: "img/p-hema.jpg", label: "HEMA DC Utrecht", sub: "Renovatie, bitumen", pos: "50% 50%" },
      { foto: "img/p-seaports.jpg", label: "Datacenters", sub: "10.000 tot 45.000 m² per dak", pos: "50% 50%" },
      { foto: "img/p-banner.jpg", label: "Jalving aan het werk", sub: "Op locatie", pos: "50% 40%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Standaard 10 jaar garantie",
    tekst: "Op elk nieuw of vernieuwd dak krijgt u standaard 10 jaar all-in garantie. Afhankelijk van het dakpakket is die uit te breiden tot 25 jaar. We werken met duurzame materialen van de beste leveranciers, zoals Sika, Rockwool, Unidek en Royal Roofing Materials.",
    lijst: {
      titel: "Waarom kiezen voor Jalving",
      punten: ["Eerlijk en persoonlijk advies", "Offerte op maat, u ziet direct wat het kost", "Eigen team van 70 vakmensen", "VCA, ISO 9001, ISO 14001 en BRL 4702", "Periodiek onderhoud, ook na oplevering"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Op maandag gebeld wegens dak lekkage, en de volgende dag al gerepareerd. We zijn super tevreden en ze waren heel vriendelijk aan de telefoon. Rekening valt reuze mee. Wij raden ze zeker aan.", naam: "Lenie B." },
      { tekst: "Al meerdere keren dakwerk door Jalving laten uitvoeren. Altijd weer vakkundig uitgevoerd, ook het plannen van de afspraken gaat stipt.", naam: "Sietse Zeeman, Zeeman Electro" },
      { tekst: "Ik wil Jalving bedanken voor de snelle en deskundige hulp. Bovendien is de servicemonteur een zeer vriendelijke en plezierige medewerker om thuis te ontvangen.", naam: "B. Wieringh" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Wij zijn Jalving",
    tekst: [
      "Vanuit Emmen maken, renoveren en onderhouden we daken in heel Nederland en daarbuiten. Inmiddels zijn we uitgegroeid tot een van de grootste dakdekkersbedrijven van Nederland, met een team van 70 professionals.",
      "We selecteren de beste mensen in ons vak en leiden zelf mensen op. Zo krijgt elk dak, groot of klein, dezelfde aandacht: van een woning tot een datacenter van 45.000 m²."
    ],
    foto: "img/team.jpg", fotoPos: "50% 40%", fotoAlt: "Het team van Jalving op een plat dak",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Zo zorgen we voor uw dak",
    tekst: "Met u als klant centraal, van het eerste gesprek tot jaren na de oplevering.",
    stappen: [
      { naam: "Uw wensen", tekst: "We luisteren naar uw verhaal, stellen de juiste vragen en denken meteen met u mee." },
      { naam: "Inspectie en advies", tekst: "Gaat het om een bestaand dak? Dan komen we langs en geven eerlijk advies over alle opties." },
      { naam: "Offerte en uitvoering", tekst: "Alle materialen en technieken in een overzicht, daarna vakkundige uitvoering met goed toezicht." },
      { naam: "Garantie en onderhoud", tekst: "Standaard 10 jaar garantie. Met periodiek onderhoud gaat uw dak zo lang mogelijk mee." }
    ]
  },

  werkgebied: {
    titel: "Vanuit Emmen, door heel Nederland",
    tekst: "Ons bedrijf zit in Emmen, maar we werken in heel Nederland en daarbuiten. Voor particulieren in de regio en voor bedrijven, corporaties, overheden en zorginstellingen door het hele land.",
    plaatsen: ["Emmen", "Groningen", "Heerenveen", "Almelo", "Utrecht", "Schiphol"]
  },

  faq: [
    { v: "Welke daken maken jullie?", a: "We zijn gespecialiseerd in platte en licht hellende daken met bitumen, kunststof of EPDM dakbedekking, voor nieuwbouw en renovatie." },
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Of het nu om 8 m² of om 80.000 m² gaat, we hebben aandacht voor ieder dak. Particulieren kunnen bij ons terecht voor dakreparatie, dakinspectie, onderhoud, dakisolatie, lichtkoepels en dakluiken." },
    { v: "Hoeveel garantie krijg ik?", a: "Op nieuwe en vernieuwde daken krijgt u standaard 10 jaar garantie. Afhankelijk van het dakpakket kan die worden uitgebreid tot 25 jaar." },
    { v: "Mijn dak lekt. Hoe snel kunnen jullie komen?", a: "Bel ons op 0591 668 120. We doen er alles aan om u zo snel mogelijk te helpen." },
    { v: "Kan ik zonnepanelen op mijn platte dak laten leggen?", a: "Ja. Is de dakbedekking ouder dan 10 jaar, dan is het vaak verstandig die eerst te vervangen en extra te isoleren. Witte dakbedekking geeft onder zonnepanelen bovendien een hoger rendement. We adviseren u graag." },
    { v: "Welke certificaten hebben jullie?", a: "Jalving is VCA-gecertificeerd en werkt volgens ISO 9001 (kwaliteit), ISO 14001 (milieu) en de verwerkingsrichtlijn BRL 4702." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 45%",
    titel: "Een project in gedachten?",
    tekst: "Hoe eerder we betrokken zijn, hoe sneller, goedkoper en soepeler het loopt. Wij denken graag mee."
  },

  contact: {
    titel: "Offerte of advies voor uw dak",
    tekst: "Vertel kort wat u van plan bent of wat er aan uw dak speelt. Wij nemen vrijblijvend contact met u op.",
    onderwerpen: ["Nieuwbouw", "Dakrenovatie", "Dakonderhoud of inspectie", "Lekkage of reparatie", "Duurzaam dak", "Lichtkoepel of dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van onze garage, ongeveer 20 m², lekt bij regen",
    belofte: "Altijd vrijblijvend."
  }
};

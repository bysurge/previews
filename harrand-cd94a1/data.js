// Harrand Dakbedekking (Roosendaal). Bron: harranddakbedekking.nl (8-12) + Google (4,9 / 39). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). Geen logo-bestand op hun site: eenvoudig woordmerk in hun kleuren (geel/leisteen).
// Vast nummer 0165 55 52 43 (bellen), WhatsApp-knop op hun site naar 06 58 84 39 39.
window.SITE = {
  naam: "Harrand Dakbedekking",
  kortNaam: "Harrand",
  plaats: "Roosendaal",
  vak: "Dakdekker",
  titelExtra: "Specialist in platte daken in Roosendaal",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-wit.svg",
  logoHoogte: 42,
  kleuren: { brand: "#252a38", accent: "#e0a800" },
  telefoon: "0165 55 52 43",
  telefoonIntl: "31658843939",
  telBel: "+31165555243",
  email: "info@harranddakbedekking.nl",
  adres: ["Langeveld 51", "4702 XW Roosendaal"],
  google: { score: "4,9", aantal: "39" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stel uw vraag via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Specialist in platte daken uit Roosendaal. Bitumen en kunststof dakbedekking, reparatie, daklekkage, renovatie, lichtkoepels, dakterrassen en onderhoud. Ruim 30 jaar ervaring.",

  hero: {
    regels: ["Platte daken,", "al ruim", "30 jaar."],
    tekst: "Harrand Dakbedekking is dé specialist in platte daken uit Roosendaal. Bitumen en kunststof dakbedekking, reparatie en renovatie, voor bedrijven en particulieren.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekker brandt bitumen dakbedekking vast bij de schoorsteen",
    donker: true,
    punten: ["Ruim 30 jaar ervaring", "Bitumen en kunststof", "Garantie en onderhoud"]
  },

  marquee: ["Bitumen dakbedekking", "Kunststof dakbedekking", "Platte daken", "Daklekkage", "Dakreparatie", "Dakrenovatie", "Lichtkoepels", "Solartubes", "Dakterrassen", "Onderhoud"],

  spoed: {
    titel: "Lekkage aan uw platte dak?",
    tekst: "We hebben veel ervaring met het opsporen en herstellen van daklekkages. Weet u waar de lekkage zit, dan kunt u direct een offerte voor de reparatie aanvragen.",
    knop: "Bel 0165 55 52 43"
  },

  intro: {
    kicker: "Uw dakdekker in Roosendaal",
    tekst: "We zijn gespecialiseerd in platte daken en werken met de beste materialen en de modernste technieken. Of het nu gaat om nieuwbouw, renovatie of reparatie: u krijgt een oplossing op maat, en ook in de jaren daarna kunt u op ons rekenen.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "39", tel: 39, label: "Google-reviews" },
      { getal: "30+", label: "Jaar ervaring" },
      { getal: "Plat dak", label: "Onze specialiteit" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Voor bedrijven en particulieren, groot of klein. We adviseren u eerst over het juiste daksysteem.",
    items: [
      { naam: "Dakbedekking", foto: "img/dakbedekking.jpg", pos: "50% 50%",
        tekst: "Bitumen (dakleer) en kunststof dakbedekking voor nieuwbouw en renovatie. Een goed dak begint bij de juiste opbouw: ondergrond, onderlaag, isolatie en toplaag moeten allemaal kloppen.",
        punten: ["Bitumen en kunststof", "Volgens de huidige stand der techniek", "Advies over het juiste systeem"] },
      { naam: "Reparatie en daklekkage", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Een lekkage is vaak lastig te vinden. We hebben veel ervaring met het opsporen en herstellen van daklekkages op platte daken, voordat er meer schade ontstaat.",
        punten: ["Lekkage opsporen", "Vakkundig herstel", "Direct offerte als u weet waar het lekt"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak op? Na een inspectie krijgt u uitgebreid advies en een open, complete offerte. Zo komt u nooit voor verrassingen te staan.",
        punten: ["Inspectie op locatie", "Open en complete offerte", "Vernieuwen van oude dakbedekking"] },
      { naam: "Lichtkoepels en Solartubes", foto: "img/lichtkoepel.jpg", pos: "50% 50%",
        tekst: "Meer daglicht onder uw platte dak, bijvoorbeeld in de aanbouw. We hebben de complete range daglichtproducten, onder andere van Jet Bik.",
        punten: ["Lichtkoepels", "Solartubes voor kleine ruimtes", "Waterdicht ingewerkt"] },
      { naam: "Dakterras", foto: "img/dakterras.jpg", pos: "50% 55%",
        tekst: "Maak uw dak beloopbaar met dreentegels en creëer extra leefruimte. Naast grijs zijn er veel andere kleuren, voor een persoonlijk tintje.",
        punten: ["Dreentegels", "Diverse kleuren", "Extra leefruimte"] },
      { naam: "Garantie en onderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Op alle dakbedekking die we aanbrengen krijgt u garantie. Met een onderhoudscontract reinigen we uw dak jaarlijks, voeren we herstellend onderhoud uit en kijken we het na.",
        punten: ["Garantie op elk systeem", "Jaarlijkse reiniging", "Inspectie en herstel"] }
    ]
  },

  voorNa: {
    titel: "Zie het verschil",
    tekst: "Sleep over de foto. Links hoe we het dak aantroffen, rechts hoe we het opleverden.",
    items: [
      { naam: "Plat dak vernieuwd", voor: "img/voor-dak.jpg", na: "img/na-dak.jpg" },
      { naam: "Nieuwe lichtkoepel", voor: "img/voor-koepel.jpg", na: "img/na-koepel.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Platte daken in en rond Roosendaal",
    tekst: "Een greep uit ons werk, van garage tot aanbouw.",
    items: [
      { foto: "img/p1.jpg", label: "Groot plat dak strak opgeleverd", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Aanbouw met nieuwe dakbedekking", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Plat dak met lichtkoepels", sub: "Daglicht", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Rode dakbedekking", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Aan het werk", sub: "Afwerking dakrand", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Open, duidelijk en zonder verrassingen.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Bitumen dakbedekking wordt met de brander aangebracht langs de gevel",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in, eventueel met een foto van uw dak." },
      { naam: "Inspectie en advies", tekst: "We bekijken uw dak op locatie en adviseren welk daksysteem het beste past." },
      { naam: "Open offerte", tekst: "Een complete offerte, gericht op uw wensen. U weet precies wat u kunt verwachten." },
      { naam: "Uitvoering en nazorg", tekst: "Vakkundig gelegd, met garantie, en desgewenst jaarlijks onderhoud." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "We kregen op dezelfde dag dat Geert is komen kijken al een offerte. Snel een afspraak gemaakt voor de reparatie. Alle afspraken die gemaakt werden, werden ook nagekomen.", naam: "Marleen van P." },
      { tekst: "Geert is een zeer vriendelijke, eerlijke en betrouwbare dakdekker! Hij legt alles duidelijk en begrijpelijk uit, denkt goed mee en komt zijn afspraken na.", naam: "Linda K." },
      { tekst: "Na ons eerste contact, kreeg ik snel een offerte voor het vervangen van mijn schuurdak. Deze was duidelijk, volledig en met een nette prijs. … Het werk is snel en goed uitgevoerd.", naam: "Carol L." },
      { tekst: "Vanaf het eerste contact had ik een goed gevoel bij dit bedrijf. Goed geïnformeerd over de aanpak en oplossing. Offerte snel, compleet en naar tevredenheid ontvangen.", naam: "Jacques B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Zorgeloos genieten van uw dak",
    tekst: [
      "Harrand Dakbedekking staat al ruim 30 jaar voor duurzaamheid en kwaliteit. We werken uitsluitend met bitumineuze en kunststof dakbedekking voor platte daken, en stellen daarbij de hoogste eisen.",
      "Op ons kunt u rekenen, van de start tot de oplevering en ook in de vele jaren daarna. Met nazorg en onderhoud zorgen we dat u jarenlang geen omkijken heeft naar uw dak."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "De bus van Harrand Dakbedekking",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Roosendaal en omgeving",
    tekst: "Vanuit Roosendaal werken we in de hele regio.",
    plaatsen: ["Roosendaal", "Wouw", "Nispen", "Heerle", "Rucphen", "Schijf", "St. Willebrord", "Oud Gastel", "Oudenbosch", "Etten-Leur"]
  },

  faq: [
    { v: "Welke dakbedekking gebruiken jullie?", a: "We werken uitsluitend met bitumineuze dakbedekking (dakleer) en kunststof dakbedekking, voor platte daken." },
    { v: "Krijg ik garantie?", a: "Ja, op alle door ons aangebrachte dakbedekkingssystemen. De exacte garantieperiode hangt af van het type dakbedekking en de materialen. Preventief onderhoud hoort bij de garantiebepalingen." },
    { v: "Kost een inspectie op locatie geld?", a: "Voor een bezoek en inspectie op locatie rekenen we kosten. Weet u precies waar de lekkage zit, dan kunt u ook direct een offerte voor de reparatie aanvragen." },
    { v: "Wat houdt een onderhoudscontract in?", a: "We reinigen uw dak jaarlijks, voeren herstellend onderhoud uit en kijken het na op mogelijke gebreken, met aandacht voor waterdichtheid en duurzaamheid." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een nieuw plat dak?",
    tekst: "Vraag een offerte aan of stel uw vraag via WhatsApp. U krijgt eerlijk advies en een open, complete offerte."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak speelt, eventueel met een foto. We nemen snel contact met u op.",
    onderwerpen: ["Daklekkage", "Reparatie", "Nieuwe dakbedekking", "Renovatie", "Lichtkoepel", "Dakterras", "Onderhoud"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de lichtkoepel, ongeveer 15 m²",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

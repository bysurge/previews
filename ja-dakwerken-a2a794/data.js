// JA Dakwerken (Halsteren, West-Brabant). Bron: jadakwerken.com (8-12) + Google (4,7 / 63). Zie content.md.
// Alleen eigen foto's (eigen site + Google-profiel, o.a. teamfoto). Handschoen-foto (s50-52, vermoedelijk stock) bewust niet gebruikt.
window.SITE = {
  naam: "JA Dakwerken",
  plaats: "Halsteren",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in West-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 70,
  kleuren: { brand: "#18232a", accent: "#6f9aa8" },
  telefoon: "06 38 98 08 66",
  telefoonIntl: "31638980866",
  telBel: "+31638980866",
  email: "info@ja-dakwerken.nl",
  adres: ["Koningsspil 1 F", "4661 TW Halsteren"],
  google: { score: "4,7", aantal: "63" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Halsteren. Dakrenovatie, dakreparatie, schoorstenen, nokvorsten en dakisolatie in West-Brabant en omstreken. 24/7 bereikbaar.",

  hero: {
    regels: ["Dé specialist", "voor al", "uw daken."],
    tekst: "Een team van VCA-gecertificeerde dakdekkers uit Halsteren. Snel ter plaatse in West-Brabant en omstreken, 24/7 bereikbaar en minimaal 10 jaar garantie op een renovatie.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuwe oranje nokvorsten op een dak, gelegd door JA Dakwerken",
    donker: true,
    punten: ["10+ jaar garantie op renovaties", "Gratis dakinspectie", "24/7 bereikbaar"]
  },

  marquee: ["Dakrenovatie", "Dakreparatie", "Pannendaken", "Nokvorsten", "Schoorsteenonderhoud", "Dakisolatie", "Lekkages", "Gratis dakinspectie"],

  spoed: {
    titel: "Lekkage? Wij staan paraat.",
    tekst: "Bij een lekkage of ander urgent probleem zijn we 24/7 bereikbaar, op ieder uur van de dag, en snel ter plaatse.",
    knop: "Bel 06 38 98 08 66"
  },

  intro: {
    kicker: "Uw dakdekker in West-Brabant",
    tekst: "Dakbedekking, reparatie en renovatie, afgestemd op uw dak. We bespreken alles vooraf en beginnen pas na uw goedkeuring. Geen verborgen kosten.",
    stats: [
      { getal: "4,7", label: "Uit 63 Google-reviews" },
      { getal: "10+ jaar", label: "Garantie op renovaties" },
      { getal: "17", label: "Medewerkers in ons team" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van een losse nokvorst tot een compleet nieuw pannendak. We beginnen met een gratis inspectie en geven eerlijk advies.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Beschadigde of ontbrekende pannen vervangen, de dakconstructie herstellen waar nodig en zorgen voor goede waterdichting en isolatie.",
        punten: ["Nieuwe pannen en folie", "Constructie herstellen", "10+ jaar garantie"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Lekkage, stormschade of kapotte pannen. We sporen het probleem op en zorgen voor een snelle, duurzame en waterdichte reparatie.",
        punten: ["Lekkages", "Stormschade", "Kilgoten"] },
      { naam: "Schoorsteenonderhoud", foto: "img/schoorsteen.jpg", pos: "50% 45%",
        tekst: "Opnieuw voegen, nieuw lood en een kunststof bovenplaat die beter bestand is tegen vorst en regen dan de oude cementen plaat.",
        punten: ["Voegwerk", "Loodwerk", "Kunststof bovenplaat"] },
      { naam: "Nokvorsten", foto: "img/nokvorst.jpg", pos: "50% 50%",
        tekst: "Oude, met cement vastgezette nokvorsten gaan scheuren. Wij zetten ze opnieuw vast met flexibele dakmortel of een kliksysteem.",
        punten: ["Oude vorsten verwijderen", "Opnieuw bevestigen", "Kapotte vervangen"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 55%",
        tekst: "Pannendak vervangen of herstellen? We kiezen samen de juiste pan en leggen hem waterdicht en duurzaam.",
        punten: ["Advies over dakpannen", "Vervangen en herstellen", "Nette afwerking"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Isolatie voor platte en hellende daken. Minder warmteverlies, een lagere energierekening en een prettiger binnenklimaat.",
        punten: ["Plat en hellend dak", "Lagere energiekosten", "Meer wooncomfort"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent op het dak",
    tekst: "Een greep uit ons werk in West-Brabant en omstreken.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw pannendak op een rijwoning", sub: "Dakrenovatie", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Pannendak vervangen", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Aan het werk op een rijtje woningen", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Nieuwe pannen op een rij woningen", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Kilgoot en pannen hersteld", sub: "Dakreparatie", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "In vier stappen",
    tekst: "Geen verborgen kosten. We bespreken alles vooraf met u en beginnen pas na uw goedkeuring.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw onderdak met dakraam, gelegd door JA Dakwerken",
    stappen: [
      { naam: "Inspectie", tekst: "Onze vakmensen inspecteren uw dak grondig, voor een volledig beeld van de situatie." },
      { naam: "Uw wensen", tekst: "In een persoonlijk gesprek nemen we de tijd om uw wensen te bespreken." },
      { naam: "Gratis offerte", tekst: "Een duidelijke, vrijblijvende offerte met deskundig advies en heldere kosten." },
      { naam: "Planning", tekst: "Na uw akkoord plannen we het werk in en voeren het vlot uit, binnen de afgesproken tijd." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ze konden erg snel langs komen om de lekkage te bekijken … Dag 1 in de stromende regen stonden ze ons dak dicht te maken. Dag 2 gingen ze alles netjes oppakken en oplossen.", naam: "Zoë M." },
      { tekst: "Vanaf het eerste contact met Jamie werd er snel gereageerd (tijdens de lunch kwamen ze al kijken!) … Tijdens de uitvoering een paar weken later, ontvingen we regelmatig foto’s van de voortgang, wat veel vertrouwen gaf.", naam: "Ruben B." },
      { tekst: "Onze schoorstenen zien er weer als nieuw uit en kunnen er weer jaren tegenaan. Wat ons ook in positieve zin opviel, is hoe netjes alles na afloop werd opgeruimd.", naam: "N." },
      { tekst: "Ze komen hun afspraken na, werken snel en leveren vakwerk van hoge kwaliteit. Het team is niet alleen deskundig, maar ook netjes en respectvol.", naam: "Onno v.d. L." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een team dat paraat staat",
    rol: "JA Dakwerken, Halsteren",
    tekst: [
      "Bij JA Dakwerken weten we dat dakproblemen stress geven. Daarom staan we altijd paraat, of het nu gaat om een dringende reparatie of een eenvoudige vraag.",
      "Vanuit Halsteren werken we met een team van zeventien vakmensen in West-Brabant, Zeeland en daarbuiten. Onze dakdekkers zijn VCA-gecertificeerd en we werken met eerlijke tarieven en oog voor detail."
    ],
    foto: "img/over.jpg", fotoPos: "50% 90%", fotoAlt: "Het team van JA Dakwerken bij de bedrijfsbus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "West-Brabant en omstreken",
    tekst: "Gevestigd in Halsteren, actief in de wijde omgeving en zelfs daarbuiten. Staat uw plaats er niet bij? Vraag het gerust.",
    plaatsen: ["Halsteren", "Bergen op Zoom", "Roosendaal", "Breda", "Zeeland", "Middelburg", "Rotterdam", "Den Haag"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. U plant de dakinspectie gratis en vrijblijvend in. Daarna krijgt u een duidelijke offerte." },
    { v: "Hoeveel garantie krijg ik?", a: "Op uitgevoerde renovaties geven we standaard minimaal 10 jaar garantie." },
    { v: "Hoe snel kunnen jullie komen bij een lekkage?", a: "We zijn 24/7 bereikbaar op 06 38 98 08 66 en komen zo snel mogelijk ter plaatse." },
    { v: "Komen er achteraf nog kosten bij?", a: "Nee. We bespreken alles vooraf met u en beginnen pas na uw goedkeuring. Geen verborgen kosten." },
    { v: "Waarom zijn mijn nokvorsten gescheurd?", a: "Vroeger werden nokvorsten met cement vastgezet. Dat scheurt na verloop van tijd. Wij zetten ze opnieuw vast met flexibele dakmortel of een kliksysteem." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Plan uw dakinspectie gratis in."
  },

  contact: {
    titel: "Plan een gratis dakinspectie",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Lekkage of spoed", "Dakrenovatie", "Dakreparatie", "Schoorsteen", "Nokvorsten", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er liggen een paar pannen scheef en het lekt bij de schoorsteen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

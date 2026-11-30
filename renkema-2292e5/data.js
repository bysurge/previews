// Renkema Tuinen (Kolham, Groningen). Bron: renkematuinen.nl (30-11-2026) + Google (5,0 uit 38).
// Foto's: alleen eigen foto's van hun site (projectpagina's, volle resolutie) en hun Google-profiel. Geen stockfoto's;
// de zwembad-/zwemvijver-/3D-beelden van hun site bewust niet gebruikt (niet zeker eigen werk).
// Geen 06/WhatsApp op de site -> whatsapp:false, telBel voor 085. Voornaam Lars staat op hun site (eigenaar).
window.SITE = {
  naam: "Renkema Tuinen",
  kortNaam: "Renkema Tuinen",
  vak: "Hovenier",
  plaats: "Kolham",
  titelExtra: "Hovenier in Groningen en Drenthe",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#34453b", accent: "#b07a4a" },
  telefoon: "085 487 3033",
  telBel: "+31854873033",
  whatsapp: false,
  email: "info@renkematuinen.nl",
  adres: ["A. Einsteinlaan 24", "9615 TR Kolham"],
  google: { score: "5,0", aantal: "38" },
  ctaTekst: "Vraag een offerte aan",
  navCta: "Offerte",
  voetTekst: "Hoveniersbedrijf uit Kolham. Tuinontwerp, aanleg, houtbouw en onderhoud in Groningen en Drenthe, van het eerste gesprek tot het laatste plantje.",

  hero: {
    regels: ["Uw huis is", "pas echt af", "met een *tuin.*"],
    tekst: "Lars Renkema en zijn team ontwerpen, bouwen en onderhouden tuinen in Groningen en Drenthe. Van het eerste gesprek tot het laatste plantje.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "38% 50%",
    fotoAlt: "Tuin in Bedum met houten pergola, lounge en volle borders, aangelegd door Renkema Tuinen",
    punten: ["Tuinkeur gecertificeerd", "Ontwerp, aanleg en onderhoud"],
    donker: true
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Overkappingen en houtbouw", "Sierbestrating", "Beplanting", "Vijvers en zwemvijvers", "Tuinonderhoud"],

  intro: {
    kicker: "Renkema Tuinen",
    tekst: "Een tuin moet *functioneel én mooi* zijn: met plek in de zon, het juiste aantal terrassen en planten die echt aanslaan. Daar denken we vanaf het eerste bakje koffie over mee.",
    stats: [
      { getal: "5,0", label: "Gemiddeld uit 38 Google-reviews" },
      { getal: "1", label: "Vast aanspreekpunt, van ontwerp tot aanleg" },
      { getal: "Eigen", label: "Grondwerk en houtbouw door eigen mensen" },
      { getal: "Nazorg", label: "Ook na de oplevering blijven we langskomen" }
    ]
  },

  keurmerken: [
    { naam: "Tuinkeur", sub: "Gecertificeerd hovenier", logo: "img/tuinkeur.png" },
    { naam: "Erkend leerbedrijf", sub: "Wij leiden vakmensen op", logo: "img/erkend-leerbedrijf.jpg" }
  ],

  diensten: {
    titel: "Van eerste schets tot *laatste plantje*",
    tekst: "Alles in en rond de tuin, uit één hand. Kies waar u hulp bij wilt.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 55%", tekst: "We komen kennismaken, luisteren naar uw wensen en tekenen een ontwerp waarin alles terugkomt: zon, kinderen, terrassen en meubilair. Ook in 3D.",
        punten: ["Kennismaking aan huis", "Ontwerp in 3D", "Beplantingsplan"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 50%", tekst: "Met een uitgestippeld plan zien we uw tuin elke dag een stukje dichter bij het ontwerp komen. We werken secuur en gaan pas weg als zelfs de kleinste details kloppen.",
        punten: ["Eigen grondwerk", "Sierbestrating in alle vormen", "Beplanting en verlichting"] },
      { naam: "Tuinrenovatie", foto: "img/renovatie.jpg", pos: "50% 60%", tekst: "Een bestaande tuin die niet meer past? We maken hem opnieuw: nieuwe indeling, nieuwe bestrating en borders, vaak met meer ruimte dan u dacht.",
        punten: ["Nieuwe indeling", "Terrassen en paden", "Ook kleine stadstuinen"] },
      { naam: "Overkappingen en houtbouw", foto: "img/houtbouw.jpg", pos: "50% 55%", tekst: "Houten overkappingen, bergingen en tuinkamers: we bouwen ze zelf, precies zoals u wilt. Met elkaar hebben we veel ervaring in houtbouw.",
        punten: ["Overkappingen", "Bergingen en schuren", "Luxe tuinkamers"] },
      { naam: "Luxe buitenkamer", foto: "img/buitenkamer.jpg", pos: "50% 55%", tekst: "Een stijlvolle plek waar u het hele jaar buiten zit: voor een rustig ontbijt in de ochtendzon of een borrel onder de sfeerverlichting.",
        punten: ["Overkapping met lounge", "Sfeerverlichting", "Op maat gebouwd"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "60% 40%", tekst: "Een nieuwe tuin verdient jaren aandacht. We houden hem in vorm, zodat u ervan geniet in plaats van onkruid te wieden.",
        punten: ["Snoeien en hagen", "Onkruid en borders", "Nazorg na aanleg"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen van *Renkema*",
    tekst: "Een greep uit tuinen die we in Groningen en Drenthe ontwierpen, aanlegden en bouwden.",
    items: [
      { foto: "img/p1.jpg", label: "Exclusieve buitenruimte", sub: "Eelderwolde", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Tuinaanleg nieuwbouw", sub: "Veendam", pos: "50% 60%" },
      { foto: "img/pergola.jpg", label: "Pergola met eettafel", sub: "Complete aanleg" },
      { foto: "img/p3.jpg", label: "Zithoek in grind", sub: "Hoogezand", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Houten overkapping", sub: "Groningen", pos: "50% 55%" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot stand*",
    tekst: "Persoonlijk contact vinden we het belangrijkst. Lars is uw aanspreekpunt, van begin tot eind.",
    foto: "img/team.jpg", fotoPos: "50% 35%", fotoAlt: "Twee hoveniers van Renkema Tuinen aan het werk",
    stappen: [
      { naam: "Kennismaken", tekst: "We komen langs, luisteren naar uw ideeën en bespreken de mogelijkheden." },
      { naam: "Ontwerp en kosten", tekst: "In een tweede gesprek nemen we het ontwerp en het kostenplaatje samen door." },
      { naam: "Aanleg", tekst: "Volgens een vast plan, netjes en secuur, tot de kleinste details kloppen." },
      { naam: "Nazorg", tekst: "Ook na de oplevering blijven we betrokken, bijvoorbeeld met snoeiwerk en onderhoud." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { tekst: "Een heel fijn bedrijf, Lars heeft het goed voor elkaar. Ze komen de afspraken na, werken nauwkeurig en netjes, en daarnaast ook nog eens hele plezierige werknemers.", naam: "Jacqy de R." },
      { tekst: "Renkema heeft in het voorjaar een prachtige berging, verhoogde overkapping en terras bij ons aangelegd. Lars denkt mee en communiceert helder. Het hele team werkt snel en de afwerking is erg mooi.", naam: "Boudewijn H." },
      { tekst: "Wij hadden vooraf zelf een idee, maar kregen het niet op papier. Na ons eerste gesprek met Lars voelde het meteen goed … Het resultaat: een prachtig aangelegde tuin waar we heerlijk kunnen genieten van alles wat groeit en bloeit.", naam: "Anja K." },
      { tekst: "Ze hebben bij ons een prachtige overkapping van maar liefst 12 meter geplaatst, inclusief schuur. … De medewerkers zijn vriendelijk, behulpzaam en denken graag mee.", naam: "Lenny G." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Lars *Renkema*",
    rol: "Eigenaar en hovenier in hart en nieren",
    tekst: [
      "Van jongs af aan wilde Lars een eigen hoveniersbedrijf. Die droom is uitgekomen: Renkema Tuinen is uitgegroeid tot een stabiel en creatief hoveniersbedrijf in het noorden.",
      "Al de jongens in het team hebben hun eigen specialiteit, en samen zijn we van alle markten thuis. We staan bekend om creativiteit, kwaliteit, persoonlijkheid én humor.",
      "Gevestigd in Kolham, en vaak aan het werk in Groningen, Haren, Assen, Zuidlaren en omstreken."
    ],
    foto: "img/lars.jpg", fotoPos: "50% 30%", fotoAlt: "Lars Renkema, eigenaar van Renkema Tuinen",
    knop: "Neem contact op met Lars"
  },

  werkgebied: {
    titel: "Groningen en *Drenthe*",
    tekst: "Vanuit Kolham werken we in een groot deel van Groningen en Drenthe. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Groningen", "Haren", "Ten Boer", "Hoogezand", "Sappemeer", "Veendam", "Harkstede", "Kropswolde", "Winschoten", "Winsum", "Zuidlaren", "Assen", "Gieten", "Annen", "Eelde", "Paterswolde", "Glimmen", "Rolde"]
  },

  faq: [
    { v: "Komen jullie eerst langs?", a: "Ja. In een kennismakingsgesprek bij u thuis luisteren we naar uw wensen en bespreken we de mogelijkheden." },
    { v: "Maken jullie ook het ontwerp?", a: "Zeker. We tekenen een ontwerp, ook in 3D, en bespreken dat samen met de kosten voordat we beginnen." },
    { v: "Bouwen jullie ook overkappingen en bergingen?", a: "Ja, houtbouw doen we veel en zelf: overkappingen, schuren, bergingen en tuinkamers, helemaal op maat." },
    { v: "Kunnen jullie ook een zwemvijver of zwembad aanleggen?", a: "Ja. We leggen natuurlijke zwemvijvers en zwembaden aan die passen bij uw tuin en uw wensen." },
    { v: "Doen jullie ook onderhoud?", a: "Ja. Een nieuwe tuin verdient jaren aandacht. We verzorgen onderhoud en nazorg, zodat de tuin altijd op zijn best is." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Zin in een tuin om *buiten te leven?*",
    tekst: "Neem vrijblijvend contact op. Lars en zijn team staan voor u klaar."
  },

  contact: {
    titel: "Vraag *vrijblijvend* een offerte aan",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk contact met u op, of bel ons direct.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Overkapping of houtbouw", "Luxe buitenkamer", "Zwemvijver of zwembad", "Tuinonderhoud"],
    voorbeeld: "Bijvoorbeeld: nieuwbouwtuin van 10 bij 12 meter, terras, overkapping en borders"
  }
};

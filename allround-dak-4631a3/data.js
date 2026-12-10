// All-Round Dakwerken B.V., Kerkdriel (gem. Maasdriel). Bron: allrounddakwerken.nl (10-12) + Google (4,7 / 490). Zie content.md.
// Soort "vindbaar": extra veel vragen/antwoorden en werkgebied, plus LocalBusiness-gegevens (JSON-LD) onderaan.
// Garantietermijnen op hun site spreken elkaar tegen (5 / 10 / 15 jaar) -> geen getal genoemd.
window.SITE = {
  naam: "All-Round Dakwerken",
  kortNaam: "All-Round",
  plaats: "Kerkdriel",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zuid- en Midden-Nederland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 40,
  kleuren: { brand: "#10283f", accent: "#e8742a" },
  telefoon: "(0418) 63 91 15",
  telBel: "+31418639115",
  telefoonIntl: "31651258603",
  telefoon2: "06 51 25 86 03",
  email: "allrounddakservice@gmail.com",
  adres: ["Nijverheidsstraat 11", "5331 PT Kerkdriel"],
  kvk: "16082139",
  google: { score: "4,7", aantal: "490" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakreparatie, onderhoud en vernieuwing door gediplomeerde, VCA-gecertificeerde dakdekkers. Al ruim 30 jaar, in Zuid- en Midden-Nederland.",

  hero: {
    regels: ["Uw dak in", "vertrouwde handen.", "Al ruim 30 jaar."],
    tekst: "All-Round Dakwerken repareert, onderhoudt en vernieuwt daken in Zuid- en Midden-Nederland. Pannen, bitumen, lood, goten en schoorstenen, met 24-uurs spoedservice bij lekkage.",
    foto: "img/hero.jpg", fotoPos: "55% 40%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekkers van All-Round Dakwerken leggen nieuwe dakpannen",
    donker: true,
    punten: ["Gratis dakinspectie", "Reactie binnen 48 uur", "24/7 spoedservice"]
  },

  marquee: ["Dakreparatie", "Dakpannen vervangen", "Bitumen dakbedekking", "Dakrenovatie", "Daklekkage", "Stormschade", "Loodwerk", "Dakgoten", "Schoorsteenrenovatie", "Vogelwering", "Dakisolatie", "Nokvorsten"],

  spoed: {
    titel: "Lekkage of stormschade? Wij zijn 24 uur per dag bereikbaar.",
    tekst: "Bel direct voor spoedhulp, ook 's avonds en in het weekend. Of app eerst een foto van de schade.",
    knop: "Bel (0418) 63 91 15"
  },

  intro: {
    kicker: "All-Round Dakwerken",
    tekst: "Nette jongens, duidelijke afspraken en vakmanschap. We leggen altijd uit wat we doen en waarom, zodat u precies weet waar u aan toe bent. En als we klaar zijn, ruimen we alles netjes op.",
    stats: [
      { getal: "30+", tel: 30, label: "Jaar ervaring met daken" },
      { getal: "4,7", label: "Gemiddeld op Google" },
      { getal: "490", tel: 490, label: "Reviews op Google" },
      { getal: "48 uur", label: "En u heeft reactie" }
    ]
  },

  diensten: {
    titel: "Alles op en rond het dak",
    tekst: "Van één kapotte dakpan tot een compleet nieuw dak met isolatie. Na een gratis dakinspectie krijgt u een duidelijke offerte, zonder verborgen kosten.",
    items: [
      { naam: "Dakpannen en dakrenovatie", foto: "img/schoorsteen-pannen.jpg", tekst: "Kapotte of verschoven pannen vervangen, een nieuwe nok, of het hele pannendak vernieuwen, desgewenst met isolatie.",
        punten: ["Dakpannen vervangen", "Nokvorsten herstellen", "Complete dakrenovatie"] },
      { naam: "Platte daken en bitumen", foto: "img/bitumen-brander.jpg", tekst: "Bitumen en APP-dakleer op garages, uitbouwen en platte daken. Netjes gebrand, met strakke randen en aansluitingen.",
        punten: ["Bitumen dakbedekking", "Dakleer leggen", "Trespa dakkapel bekleding"] },
      { naam: "Lekkage en stormschade", foto: "img/stormschade.jpg", tekst: "We sporen de oorzaak van een lekkage op en lossen hem op. De afhandeling met uw verzekering kunnen we voor u regelen.",
        punten: ["Daklekkage repareren", "Lekkend dakraam", "Stormschade, ook met spoed"] },
      { naam: "Schoorsteen, lood en goten", foto: "img/schoorsteen.jpg", tekst: "Als gecertificeerd schoorsteenbouwer voegen, repareren en renoveren we schoorstenen. Ook loodwerk en dakgoten.",
        punten: ["Schoorsteen voegen en renoveren", "Loodwerk aanbrengen of repareren", "Dakgoten vervangen"] },
      { naam: "Vogelwering", foto: "img/vogelwering.jpg", tekst: "Vogelnesten onder de pannen of onder de zonnepanelen? We halen ze weg en plaatsen vogelwering, zodat het dak schoon blijft.",
        punten: ["Vogelwering onder dakpannen", "Vogelwering voor zonnepanelen", "Nesten verwijderen"] },
      { naam: "Dakisolatie en zonnepanelen", foto: "img/zonnepanelen.jpg", tekst: "Een geïsoleerd dak bespaart stookkosten. We helpen ook met de subsidieaanvraag voor dakisolatie.",
        punten: ["Dakisolatie", "Hulp bij subsidieaanvraag", "Zonnepanelen op het dak"] }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Ons werk",
    titel: "Daken waar we trots op zijn",
    tekst: "Een greep uit recente klussen van onze ploegen.",
    items: [
      { foto: "img/drone-dak.jpg", label: "Nieuw pannendak", sub: "Woning met dakkapel", pos: "50% 45%" },
      { foto: "img/renovatie-drone.jpg", label: "Dakrenovatie", sub: "Hoekwoning, van bovenaf" },
      { foto: "img/pannen-drone.jpg", label: "Pannen rond de schoorsteen", sub: "Vervangen en waterdicht aangesloten" },
      { foto: "img/kerk-dak.jpg", label: "Dakwerk in de dorpskern", sub: "Met de kerk op de achtergrond" },
      { foto: "img/bitumen.jpg", label: "Plat dak", sub: "Nieuwe bitumen dakbedekking" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Vier heldere stappen, van eerste blik tot oplevering. U weet vooraf precies waar u aan toe bent.",
    foto: "img/steiger.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekkers van All-Round op de steiger",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We beoordelen de staat van uw dak en adviseren over de beste oplossing." },
      { naam: "Duidelijke offerte", tekst: "Een transparante offerte zonder verborgen kosten, die we stap voor stap met u doornemen." },
      { naam: "Vakkundige uitvoering", tekst: "Onze dakdekkers gaan snel en netjes aan de slag, en ruimen na afloop alles op." },
      { naam: "Oplevering met garantie", tekst: "We lopen het werk samen met u na en u krijgt garantie op de uitgevoerde werkzaamheden." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ze hebben op een kundige manier in drie dagen tijd het volledige balkon vervangen en veilig en waterdicht opgeleverd. … Het zijn fijne lui met een hart voor de zaak.", naam: "Merlinde Z." },
      { tekst: "Fantastisch werk geleverd. Beschadigde pannen vernieuwd. Vogelnesten verwijderd, ontsmet, schimmel verwijderd en overal vogelwering geplaatst. Ook rondom de zonnepanelen. Helemaal TOP", naam: "Theo Q." },
      { tekst: "Wij hadden binnen enkele dagen (soms zelfs binnen een dag) al iemand die langs kon komen om het dak te repareren. Daarnaast werd ik van te voren goed geïnformeerd over de kosten en opties.", naam: "Pascal T." },
      { tekst: "Dit is allemaal netjes en kundig vervangen. Ze denken goed mee, dragen oplossingen aan en communiceren goed. … Ze hebben keurig werk afgeleverd.", naam: "Brian T.", sterren: 4 }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Harde werkers die alles netjes achterlaten",
    rol: "All-Round Dakwerken B.V., al ruim 30 jaar",
    tekst: [
      "All-Round Dakwerken is gespecialiseerd in dak- en schoorsteenwerk en alles wat daarbij komt kijken. Onze gediplomeerde, VCA-gecertificeerde dakdekkers werken vanuit Kerkdriel in heel Zuid- en Midden-Nederland.",
      "Waarom klanten voor ons kiezen? Goede communicatie, nette jongens en duidelijke afspraken. Vriendelijke vakmensen die met u meedenken en ook de kleinste problemen direct oplossen."
    ],
    foto: "img/team.jpg", fotoPos: "50% 45%", fotoAlt: "Het team van All-Round Dakwerken op de steiger",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Actief in Zuid- en Midden-Nederland",
    tekst: "Vanuit Kerkdriel werken we in een groot deel van het land. Twijfelt u of we bij u komen? Bel of app gerust.",
    plaatsen: ["Kerkdriel", "Zaltbommel", "Oss", "Uden", "Eindhoven", "Helmond", "Arnhem", "Apeldoorn", "Hengelo"]
  },

  faq: [
    { v: "Hoe verloopt een aanvraag bij All-Round Dakwerken?", a: "We beginnen met een gratis dakinspectie. Daarna krijgt u een transparante offerte zonder verborgen kosten. Gaat u akkoord, dan voeren onze dakdekkers het werk uit en lopen we het bij de oplevering samen met u na." },
    { v: "Bieden jullie spoedservice bij lekkage of stormschade?", a: "Ja. Bij lekkage of stormschade zijn we 24 uur per dag, zeven dagen per week bereikbaar op (0418) 63 91 15." },
    { v: "Hoe snel krijg ik reactie op mijn aanvraag?", a: "Binnen 48 uur nemen we contact met u op. Bij spoed belt u direct." },
    { v: "Kunnen jullie de lekkage afhandelen met mijn verzekering?", a: "Ja. We sporen de lekkage op, lossen hem op en kunnen de financiële afhandeling met uw verzekering voor u regelen." },
    { v: "Helpen jullie met subsidie voor dakisolatie?", a: "Ja, we helpen u bij de subsidieaanvraag voor dakisolatie." },
    { v: "Repareren jullie ook schoorstenen?", a: "Ja. All-Round Dakwerken is gecertificeerd schoorsteenbouwer (SBAO). We voegen, repareren en renoveren schoorstenen en verhelpen schoorsteenlekkages." },
    { v: "Wat zijn de openingstijden?", a: "Maandag tot en met zaterdag van 08:00 tot 17:00 en zondag van 08:00 tot 13:00. Voor spoed zijn we 24 uur per dag bereikbaar." }
  ],

  band: {
    foto: "img/renovatie-drone.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Vraag een gratis dakinspectie aan. We kijken, adviseren eerlijk en u krijgt een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er speelt. Binnen 48 uur hoort u van ons, of app direct een foto van uw dak.",
    onderwerpen: ["Dakreparatie", "Lekkage of stormschade", "Dakpannen of renovatie", "Plat dak / bitumen", "Schoorsteen of lood", "Vogelwering", "Dakisolatie"],
    voorbeeld: "Bijvoorbeeld: na de storm liggen er pannen los boven de dakkapel",
    belofte: "We nemen binnen 48 uur contact met u op."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "All-Round Dakwerken B.V.", telephone: "+31418639115", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Nijverheidsstraat 11", postalCode: "5331 PT", addressLocality: "Kerkdriel", addressCountry: "NL" },
    areaServed: S.werkgebied.plaatsen,
    openingHours: ["Mo-Sa 08:00-17:00", "Su 08:00-13:00"],
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

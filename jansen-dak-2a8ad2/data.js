// Jansen Dak Herstel, Arnhem (eigenaar Leonard Jansen). Bron: jansendakherstel.nl (10-12) + Google (4,9 / 429). Zie content.md.
// Soort "vindbaar": hun site is al modern; deze versie is in kleur (hun site is zwart-wit), met de foto direct bovenaan,
// meer vragen/antwoorden en LocalBusiness-gegevens (JSON-LD) onderaan. Reviews: de citaten die zij zelf letterlijk van Google tonen.
// Garantie: hun site noemt geen termijn -> niet genoemd. Openingstijden: op hun site nog "te bevestigen" -> weggelaten.
window.SITE = {
  naam: "Jansen Dak Herstel",
  kortNaam: "Jansen Dak Herstel",
  plaats: "Arnhem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Arnhem",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoOpFoto: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 38,
  kleuren: { brand: "#161616", accent: "#f2b632" },
  telefoon: "06 34 22 97 87",
  telefoonIntl: "31634229787",
  email: "jansendakherstel@hotmail.com",
  adres: ["Hanzestraat 142", "6826 MT Arnhem"],
  kvk: "89479750",
  google: { score: "4,9", aantal: "429" },
  navCta: "Prijs aanvragen",
  ctaTekst: "Vraag een prijs aan",
  waTekst: "Stuur een foto",
  waContact: "Stuur een foto van het lek",
  voetTekst: "Lekkage opsporen en herstellen, platte en hellende daken, schoorsteen, lood en zink. In Arnhem en omgeving.",

  hero: {
    regels: ["Wij vinden", "het lek dat anderen", "laten zitten."],
    tekst: "Jansen Dak Herstel spoort daklekkages op en herstelt platte en hellende daken in Arnhem en omgeving. Water loopt, dus de vlek op je plafond zit zelden onder het gat. Daarom zoeken wij eerst de oorzaak.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "40% 50%",
    fotoAlt: "Compleet nieuw plat dak met bitumen, met een ladder over de pannen",
    donker: true,
    punten: ["Meestal dezelfde of volgende dag", "Vaste prijs vooraf", "Foto's van wat we vinden"]
  },

  marquee: ["Daklekkage", "Plat dak", "Bitumen", "Dakpannen", "Nok en kilgoten", "Schoorsteen", "Lood en zink", "Dakgoten", "Dakisolatie", "Noodvoorziening bij storm"],

  spoed: {
    titel: "Regent het naar binnen? Bel of app Leonard.",
    tekst: "Bij een acute lekkage zetten we eerst een noodvoorziening, zodat het binnen droog blijft tot het echte herstel.",
    knop: "Bel 06 34 22 97 87"
  },

  intro: {
    kicker: "Jansen Dak Herstel",
    tekst: "Het begint bijna altijd met een vochtplek of een muffe lucht op zolder. Wij zoeken de oorzaak, niet alleen de natte plek. Je krijgt foto's van wat we op het dak aantreffen, dus zelf de ladder op hoeft niet.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "429", tel: 429, label: "Reviews op Google" },
      { getal: "1 dag", label: "Meestal al langs" },
      { getal: "Vast", label: "Prijs vooraf afgesproken" }
    ]
  },

  diensten: {
    titel: "Alles aan het dak",
    tekst: "Van één gebroken pan tot een compleet nieuw plat dak. Ongeveer negentig procent van het werk is bij mensen thuis, in Arnhem en omgeving.",
    knop: "Vraag een prijs aan",
    items: [
      { naam: "Lekkage opsporen en herstellen", foto: "img/lekkage-lood.jpg", tekst: "Het lek zit vaak meters verderop: bij een aansluiting, een kilgoot of een schoorsteen. We volgen het water naar de echte oorzaak en herstellen het.",
        punten: ["Eerst zoeken, dan repareren", "Noodvoorziening bij spoed", "Foto's van wat we vinden"] },
      { naam: "Platte daken en bitumen", foto: "img/plat-dak-brander.jpg", tekst: "Onderhoud, herstel en volledige vervanging van bitumen. Afvoeren vrij, scheuren en blaren dicht, dakranden weer strak.",
        punten: ["Woonhuizen en uitbouwen", "Garages en schuurdaken", "Eerlijk: repareren of vervangen"] },
      { naam: "Hellende daken, pannen en nok", foto: "img/pannen.jpg", tekst: "Pannen nalopen en recht leggen, gebroken pannen vervangen, mos weghalen. De nok opnieuw zetten waar vocht doorkomt.",
        punten: ["Losse pannen vervangen", "Nok en kilgoten", "Mos en onderhoud"] },
      { naam: "Schoorsteen, lood en zink", foto: "img/schoorsteen-lood.jpg", tekst: "Voegwerk en lood rond de schoorsteen vernieuwen, kapjes plaatsen. Zinken goten, hemelwaterafvoeren en alle aansluitingen tussen dak en muur.",
        punten: ["Lood en voegwerk", "Schoorsteenkappen", "Zinken goten en afvoeren"] }
    ],
    meer: [
      { naam: "En verder", tekst: "Dakgoten schoonmaken, dakisolatie, trespa dakranden, een noodvoorziening bij storm en een dakinspectie in overleg." }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Werk in beeld",
    titel: "Een greep uit het werk",
    tekst: "Platte daken, schoorsteen- en loodwerk, en Leonard zelf aan het werk op locatie.",
    items: [
      { foto: "img/plat-dak-rol.jpg", label: "Nieuwe bitumen", sub: "Plat dak met grindrand", pos: "50% 40%" },
      { foto: "img/schoorsteenkap.jpg", label: "Schoorsteen afgedekt", sub: "Met nieuwe kap" },
      { foto: "img/balkon.jpg", label: "Balkon", sub: "Nieuwe dakbedekking langs het hek" },
      { foto: "img/opstand.jpg", label: "Lasnaad bij een opstand", sub: "Waterdicht dichtgebrand" },
      { foto: "img/straat.jpg", label: "Over de daken", sub: "Na oplevering" }
    ]
  },

  werkwijze: {
    titel: "Van telefoontje tot vaste prijs",
    tekst: "Geen omweg. Van het eerste contact tot een prijs waar je op kunt rekenen.",
    foto: "img/offerte.jpg", fotoPos: "50% 50%", fotoAlt: "Leonard maakt aantekeningen voor een offerte",
    stappen: [
      { naam: "Eerste contact", tekst: "Je belt of stuurt een foto. Leonard reageert meestal dezelfde dag." },
      { naam: "Kijken op locatie", tekst: "Hij komt kijken en zoekt de oorzaak, niet alleen de plek waar het water binnenkomt." },
      { naam: "Vaste prijs", tekst: "Je krijgt een vaste prijsafspraak, zodat je vooraf weet waar je aan toe bent." },
      { naam: "Herstel, met foto's", tekst: "We herstellen het lek en je krijgt foto's van wat er op het dak zat en wat we hebben gedaan." }
    ]
  },

  reviews: {
    titel: "Wat klanten schrijven",
    items: [
      { tekst: "Woensdag gebeld, donderdag offerte en zaterdag al herstel uitgevoerd. Binnen vier dagen van probleem naar oplossing.", naam: "Samira" },
      { tekst: "Er bleek meer lek te zijn dan op het eerste zicht was geconstateerd, maar er werd heel open en duidelijk gecommuniceerd over oplossingen.", naam: "Lynn R." },
      { tekst: "Hij ziet snel de knelpunten en bedenkt slimme oplossingen. Samen met zijn medewerker hebben ze voor een mooie prijs heel goed werk geleverd.", naam: "Marijke L." },
      { tekst: "Leonard is snel ter plaatse, en pas tevreden als het is opgelost.", naam: "Arnee H." }
    ]
  },

  over: {
    kicker: "Wie het doet", navNaam: "Over Leonard",
    titel: "Leonard Jansen",
    rol: "Eigenaar van Jansen Dak Herstel",
    tekst: [
      "Leonard komt zelf kijken op locatie, zoekt de oorzaak van het lek en spreekt een vaste prijs met je af voordat het werk begint.",
      "Bij een acute lekkage zet hij eerst een noodvoorziening, zodat het binnen droog blijft. Daarna volgt het echte herstel, en je krijgt foto's van wat er op het dak zat en wat er is gedaan."
    ],
    foto: "img/leonard.jpg", fotoPos: "50% 35%", fotoAlt: "Leonard Jansen op een plat dak met de brander",
    badge: "img/logo.png", badgeVrij: true,
    knop: "App Leonard"
  },

  werkgebied: {
    titel: "Arnhem en omgeving",
    tekst: "Het bedrijf staat ingeschreven aan de Hanzestraat in Arnhem. Het werk gebeurt op locatie, dus bellen of appen werkt sneller dan langskomen. Twijfel je of je adres in het gebied valt? Bel even."
  },

  faq: [
    { v: "Hoe snel kan Jansen Dak Herstel langskomen?", a: "Meestal dezelfde of de volgende dag. Bij een acute lekkage kan er eerst een noodvoorziening op, zodat het binnen droog blijft tot het echte herstel." },
    { v: "Waarom vindt de een het lek wel en de ander niet?", a: "Water loopt. De plek waar het binnenkomt is bijna nooit de plek waar het naar binnen gaat. Een lek bij een schoorsteenaansluiting of een kilgoot kan meters verderop op het plafond verschijnen. Daarom begint elke klus met zoeken naar de oorzaak." },
    { v: "Wat kost een dakreparatie?", a: "Je krijgt vooraf een vaste prijsafspraak, zodat je weet waar je aan toe bent over tijd, geld en wat er precies gebeurt." },
    { v: "Kan mijn platte dak nog gerepareerd worden of moet het eraf?", a: "Dat hangt af van de staat van de bedekking. We beoordelen het ter plaatse en zeggen eerlijk of repareren nog zin heeft." },
    { v: "Waar zit een lek bij een hellend dak meestal?", a: "Vaak bij de nok, een kilgoot of de aansluiting van een dakkapel. Daar zoeken we als eerste." },
    { v: "Werken jullie voor particulieren of voor bedrijven?", a: "Ongeveer negentig procent van het werk is bij particulieren thuis: woonhuizen, uitbouwen, garages, schuren en dakkapellen." },
    { v: "In welke plaatsen werken jullie?", a: "In Arnhem en omgeving. Twijfel je of je adres binnen het gebied valt, bel dan even naar 06 34 22 97 87." }
  ],

  band: {
    foto: "img/plat-dak-rol.jpg", fotoPos: "50% 60%",
    titel: "Vochtplek op het plafond?",
    tekst: "Stuur een foto via WhatsApp of bel even. Dan hoor je meteen of het iets voor ons is."
  },

  contact: {
    titel: "Vertel wat je ziet",
    tekst: "Kun je niet bellen? Stuur dan een foto via WhatsApp, of vul het formulier in. Leonard reageert meestal dezelfde dag.",
    onderwerpen: ["Daklekkage", "Plat dak", "Pannen of nok", "Schoorsteen, lood of zink", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: na regen een bruine kring op het plafond van de slaapkamer",
    belofte: "Leonard reageert meestal dezelfde dag."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "Jansen Dak Herstel", telephone: "+31634229787", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Hanzestraat 142", postalCode: "6826 MT", addressLocality: "Arnhem", addressCountry: "NL" },
    areaServed: "Arnhem en omgeving",
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

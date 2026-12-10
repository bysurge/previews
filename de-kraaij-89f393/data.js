// De Kraaij Dakdekkers, Harderwijk. Bron: de-kraaij.com (10-12) + Google (4,9 / 223). Zie content.md.
// Soort "vindbaar": extra vragen/antwoorden + werkgebied, plus LocalBusiness-gegevens (JSON-LD) onderaan.
// Alleen hun eigen foto's (drone- en werkfoto's); de stockfoto's van hun site (handen, airco, isolatie met mondkapje) bewust niet gebruikt.
// Teller "263+ klanten" / "10.2465 m bitumen" op hun site is kapot -> weggelaten.
window.SITE = {
  naam: "De Kraaij Dakdekkers",
  kortNaam: "De Kraaij",
  plaats: "Harderwijk",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Harderwijk en omstreken",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 40,
  kleuren: { brand: "#1c2024", accent: "#f08a2c" },
  telefoon: "06 36 22 09 58",
  telefoonIntl: "31636220958",
  telefoon2: "0341 78 36 89",
  email: "info@de-kraaij.com",
  adres: ["Pascalstraat 35", "3846 AL Harderwijk"],
  google: { score: "4,9", aantal: "223" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "App Dennis",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf in dakwerk uit Harderwijk. Dakbedekking, dakrenovatie, reparatie en onderhoud, met 10 jaar garantie en 24/7 spoedservice.",

  hero: {
    regels: ["Dakwerk uit", "Harderwijk,", "strak afgewerkt."],
    tekst: "De Kraaij is het dakdekkersbedrijf uit Harderwijk voor nieuwe daken, renovatie, reparatie en onderhoud. Bitumen, kunststof, dakpannen of shingles, met 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "55% 45%", fotoPosMobiel: "60% 50%",
    fotoAlt: "Dronefoto van een vernieuwd pannendak met dakkapel door De Kraaij",
    donker: true,
    punten: ["Gratis dakinspectie", "10 jaar garantie", "24/7 spoedservice"]
  },

  marquee: ["Bitumen dakbedekking", "Kunststof / EPDM", "Dakpannen", "Shingles", "Dakrenovatie", "Dakreparatie", "Daklekkage", "Dakisolatie", "Dakonderhoud", "Lood- en zinkwerk"],

  spoed: {
    titel: "Lekkage? Ook 's nachts staat er een dakdekker klaar.",
    tekst: "Met onze 24/7 spoedservice komen we bij waterschade, stormschade of een plotselinge lekkage. Snel ingrijpen scheelt gevolgschade.",
    knop: "Bel 06 36 22 09 58"
  },

  intro: {
    kicker: "De Kraaij",
    tekst: "Elk dak begint bij ons met kijken. Tijdens een gratis dakinspectie stellen we vast wat uw dak werkelijk nodig heeft, en niet wat het meest oplevert. Soms is dat een nieuw dak, vaak veel minder.",
    stats: [
      { getal: "30+", tel: 30, label: "Jaar ervaring in het team" },
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "223", tel: 223, label: "Reviews op Google" },
      { getal: "10 jaar", label: "Garantie op ons dakwerk" }
    ]
  },

  diensten: {
    titel: "Dakwerk voor elk type dak",
    tekst: "Voor woningen en bedrijfspanden, nieuwbouw en bestaande daken. U krijgt altijd een vrijblijvende offerte op maat.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/team-dak.jpg", tekst: "Twee lagen dakleer, aangebrand tot één waterdicht geheel. Met goed onderhoud gaat een bitumen dak 25 jaar of langer mee.",
        punten: ["APP- en SBS-bitumen", "A-merken", "Platte en licht hellende daken"] },
      { naam: "Kunststof dakbedekking", foto: "img/kunststof.jpg", tekst: "EPDM en PVC in grote banen, met weinig naden. Duurzaam, zeer sterk en in verschillende kleuren.",
        punten: ["EPDM en PVC", "Weinig naden", "Ook voor bedrijfspanden"] },
      { naam: "Dakpannen", foto: "img/pannendak.jpg", tekst: "De klassieke keuze voor woonhuizen: lang mee en per stuk te vervangen. Van een paar pannen tot een compleet nieuw pannendak.",
        punten: ["Pannendak vernieuwen", "Latten en folie", "Zinken goten en regenpijpen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", tekst: "Isoleren aan de buitenzijde onder de nieuwe dakbedekking, of aan de binnenzijde. We adviseren wat in uw situatie verstandig is.",
        punten: ["Platte en hellende daken", "Buiten- of binnenzijde", "Bespaart stookkosten"] },
      { naam: "Lood- en zinkwerk", foto: "img/zinkwerk.jpg", tekst: "Rond de schoorsteen, langs de gevel, bij een dakkapel en in de kilgoot: daar lekt een dak het eerst. We vernieuwen loodslabben en zinken goten.",
        punten: ["Loodslabben", "Zinken goten", "Waterdichte aansluitingen"] },
      { naam: "Reparatie en onderhoud", foto: "img/onderhoud.jpg", tekst: "Een scheur in de bitumen of een losgeraakte loodslab is vaak gewoon te repareren. Met periodiek onderhoud voorkomt u grote schade.",
        punten: ["Daklekkage opsporen", "Dakreparatie", "Onderhoud volgens vast schema"] }
    ],
    meer: [
      { naam: "Shingles", tekst: "Een licht en voordelig alternatief voor dakpannen, ideaal voor tuinhuizen, overkappingen, garages en schuren." },
      { naam: "Airconditioning", tekst: "Omdat we toch op en rond het dak werken, plaatsen we ook airco's, met een waterdicht afgewerkte doorvoer." }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Projecten",
    titel: "Daken van bovenaf",
    tekst: "Een greep uit ons werk in Harderwijk en omgeving, gefotografeerd met de drone.",
    items: [
      { foto: "img/project-1.jpg", label: "Pannendak met zonnepanelen", sub: "Woning met eigen parkeerplaats" },
      { foto: "img/project-2.jpg", label: "Plat dak, moderne villa", sub: "Nieuwe dakbedekking" },
      { foto: "img/project-3.jpg", label: "Platte daken", sub: "Woning met aanbouwen" },
      { foto: "img/project-4.jpg", label: "Pannendak", sub: "Met dakkapel" },
      { foto: "img/project-5.jpg", label: "Dakrenovatie", sub: "Vrijstaande woning" }
    ]
  },

  werkwijze: {
    titel: "Zo verloopt een dakproject",
    tekst: "Duidelijk vooraf, netjes tijdens het werk en samen nalopen bij de oplevering.",
    foto: "img/dakkapel-plat.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw plat dak naast een pannendak met dakkapel",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We komen langs, bekijken de staat van uw dak en geven eerlijk advies over wat nodig is en wat niet." },
      { naam: "Offerte op maat", tekst: "U krijgt een vrijblijvende offerte: wat we doen, met welke materialen en in hoeveel dagen." },
      { naam: "Planning en uitvoering", tekst: "Na akkoord plannen we het werk in en laten we u weten op welke dag we komen." },
      { naam: "Samen nalopen", tekst: "We lopen het dak met u na, ruimen het werkterrein op en u krijgt 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Afgelopen nacht hadden wij ineens een flinke lekkage. … Gelukkig kregen we bij deze dakdekker wel direct iemand te pakken. Ze waren ontzettend snel ter plaatse en hebben de lekkage midden in de nacht eerst vakkundig tijdelijk opgelost.", naam: "Vlera H." },
      { tekst: "Dennis heeft in het voortraject alle tijd genomen om onze vragen te beantwoorden en werkzaamheden uit te leggen. … Het eindresultaat is heel mooi geworden en hier zijn we ontzettend blij mee!", naam: "Meinke K." },
      { tekst: "Het team van De Kraaij heeft bij ons een prachtig pannendak gelegd. Harde werkers ondanks de hitte! Wij zijn super tevreden met het resultaat en de nieuwe zinken regenpijpen maken het af!", naam: "Wolffgramm" },
      { tekst: "Wat een fijne en hardwerkende mannen! Ondanks de wisselende weersomstandigheden werd er flink doorgewerkt en lag ons dak er verrassend snel weer helemaal strak bij.", naam: "Jacqueline S." }
    ]
  },

  over: {
    kicker: "Over De Kraaij", navNaam: "Over ons",
    titel: "Dennis Kraaij",
    rol: "Dakdekker in hart en nieren, met een team van ruim 30 jaar ervaring",
    tekst: [
      "\"Dakdekken is voor mij puur ambacht: je werkt met je handen, je voelt de materialen en je ziet meteen het resultaat. Ik ben pas tevreden als het dak weer 100% betrouwbaar is.\"",
      "De Kraaij is een familiebedrijf met een eigen team van ervaren dakdekkers, met dakdekkersdiploma en VCA. We volgen elk jaar bijscholing, zodat we werken met de nieuwste methodes en de beste materialen."
    ],
    foto: "img/dakdekker.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van De Kraaij brandt bitumen op een plat dak",
    knop: "App Dennis"
  },

  werkgebied: {
    titel: "Vanuit Harderwijk, door heel Nederland",
    tekst: "We werken het vaakst in Harderwijk en omstreken, op de Veluwe en in Gelderland, Flevoland, Utrecht en Noord-Holland. Daarbuiten? Vraag het gerust.",
    plaatsen: ["Harderwijk", "Veluwe", "Gelderland", "Flevoland", "Utrecht", "Amsterdam", "Noord-Holland"]
  },

  faq: [
    { v: "Is een dakinspectie bij De Kraaij gratis?", a: "Ja. We komen langs, stellen vast wat uw dak werkelijk nodig heeft en geven een eerlijk advies. Daarna krijgt u een vrijblijvende offerte op maat." },
    { v: "Hoeveel garantie krijg ik op het dakwerk?", a: "Op het uitgevoerde dakwerk geeft De Kraaij 10 jaar garantie." },
    { v: "Zijn jullie ook 's nachts en in het weekend bereikbaar?", a: "Ja, met onze 24/7 spoedservice staat er ook 's nachts en in het weekend een dakdekker klaar voor noodreparatie bij waterschade, stormschade of lekkage. Bel 06 36 22 09 58." },
    { v: "Bitumen of kunststof op mijn platte dak?", a: "Bitumen bestaat uit twee lagen die we aanbranden tot één geheel. Kunststof gaat als folie in grote banen over het dak, met minder naden. Welke past hangt af van de vorm van het dak, het aantal doorvoeren en wat er nu op ligt." },
    { v: "Wanneer is mijn dak aan vervanging toe?", a: "Er is geen vaste leeftijd. Wel zijn er signalen die samen een duidelijk beeld geven. Herkent u er meerdere, laat het dak dan nakijken voordat de eerste lekkage komt." },
    { v: "Waarom zit de lekkage niet recht onder de natte plek?", a: "De natte plek binnen ligt zelden recht onder de plek waar het water binnenkomt. We sporen de doorgang op, herstellen die en controleren of het dak nog meer zwakke plekken heeft." },
    { v: "Wat zijn jullie werktijden?", a: "Maandag tot en met vrijdag van 08:00 tot 17:00, zaterdag op afspraak. Voor spoed zijn we 24/7 bereikbaar." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Benieuwd wat uw dak nodig heeft?",
    tekst: "Vraag een gratis dakinspectie aan. We vertellen eerlijk wat er moet gebeuren, en wat niet."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er speelt. We nemen zo snel mogelijk contact met u op. Kan het niet wachten? Bel dan direct.",
    onderwerpen: ["Nieuw dak", "Renovatie", "Reparatie of lekkage", "Dakonderhoud", "Dakisolatie", "Lood- en zinkwerk"],
    voorbeeld: "Bijvoorbeeld: het platte dak van de uitbouw lekt bij de dakrand",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "De Kraaij Dakdekkers", telephone: "+31341783689", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Pascalstraat 35", postalCode: "3846 AL", addressLocality: "Harderwijk", addressCountry: "NL" },
    areaServed: S.werkgebied.plaatsen,
    openingHours: ["Mo-Fr 08:00-17:00"],
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

// Dakdekkers bedrijf Lantang de Groot B.V., Dordrecht. Bron: dakdekkersbedrijflantangdegroot.nl (10-12) + Google (4,9 / 285). Zie content.md.
// Soort "vindbaar": extra vragen/antwoorden + volledig werkgebied, plus LocalBusiness-gegevens (JSON-LD) onderaan.
// Naam: op hun site wisselend "Lantang"/"Langtang"; logo + Google = "Lantang de Groot". Eigenaar (Mike) staat alleen in reviews -> niet als eigenaar genoemd.
// Voor/na: hun eigen collagefoto's (boven = na, onder = voor) in helften geknipt.
window.SITE = {
  naam: "Dakdekkersbedrijf Lantang de Groot",
  kortNaam: "Lantang de Groot",
  plaats: "Dordrecht",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Dordrecht en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#0e3a39", accent: "#8fd6cf" },
  telefoon: "06 17 05 43 98",
  telefoonIntl: "31617054398",
  email: "info@dakdekkersbedrijflantangdegroot.nl",
  adres: ["Wieldrechtseweg 32a", "3316 BG Dordrecht"],
  google: { score: "4,9", aantal: "285" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Pannendaken, platte daken, zinkwerk, lekkages en zonnepanelen in Dordrecht en de Drechtsteden. Met 10 jaar garantie op al ons werk.",

  hero: {
    regels: ["Een dak dat", "weer jaren", "meegaat."],
    tekst: "Dakdekkersbedrijf Lantang de Groot vervangt, herstelt en onderhoudt daken in Dordrecht en omgeving. Van een kleine reparatie tot een complete dakrenovatie, met 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 62%", fotoMobiel: "img/dak-werk.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Pannendak in renovatie met nieuwe panlatten en steigers, bus van Lantang de Groot ervoor",
    donker: true,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "Zes vaste dakdekkers"]
  },

  marquee: ["Pannendak vervangen", "Platte daken", "Bitumen", "Zinkwerk", "Dakgoten", "Daklekkage", "Dakinspectie", "Dakisolatie", "Zonnepanelen", "Nokvorsten"],

  spoed: {
    titel: "Lekkage? Wij helpen snel.",
    tekst: "Bij een daklekkage zijn we snel ter plaatse in de regio Dordrecht. Bel direct, of stuur eerst een foto via WhatsApp.",
    knop: "Bel 06 17 05 43 98"
  },

  intro: {
    kicker: "Lantang de Groot",
    tekst: "Heldere communicatie, snelle service en vakmanschap. Geen verrassingen, maar duidelijke afspraken en een resultaat waar u op kunt vertrouwen, voor particulieren en bedrijven.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "285", tel: 285, label: "Reviews op Google" },
      { getal: "10 jaar", label: "Garantie op ons werk" },
      { getal: "6", tel: 6, label: "Vaste dakdekkers" }
    ]
  },

  diensten: {
    titel: "Onze dakdiensten",
    tekst: "Van complete dakvervanging tot een snelle reparatie. We werken uitsluitend met A-kwaliteit materialen.",
    items: [
      { naam: "Pannendaken", foto: "img/pannendak-nieuw.jpg", tekst: "Pannendak vervangen of renoveren, met nieuwe A-kwaliteit dakpannen die passen bij uw huis. We letten op panlatten, isolatie en waterdichtheid.",
        punten: ["Pannendak vervangen of renoveren", "Nokvorsten en panlatten", "Isolatie onder het dakbeschot"] },
      { naam: "Platte daken en bitumen", foto: "img/bitumen-rol.jpg", tekst: "Een nieuw plat dak aanleggen of het oude vervangen. Bitumen is slijtvast, waterdicht en goed bestand tegen temperatuurwisselingen.",
        punten: ["Nieuwe bitumen dakbedekking", "Aanbouw, garage en balkon", "Spoedreparatie bij lekkage"] },
      { naam: "Zinkwerk en dakgoten", foto: "img/goot.jpg", tekst: "Van een zinken dakgoot vervangen tot een complete zinken afwerking. Strak gemonteerd en waterdicht afgewerkt.",
        punten: ["Zinken dakgoten", "Kilgoten en deklijsten", "Zinken afvoeren"] },
      { naam: "Daklekkage", foto: "img/nok.jpg", tekst: "Een lekkage los je het liefst meteen op. We komen snel kijken, zoeken de oorzaak en herstellen het vakkundig.",
        punten: ["Snel ter plaatse", "Oorzaak opsporen", "Nokken en aansluitingen herstellen"] },
      { naam: "Dakinspectie en onderhoud", foto: "img/dak-werk.jpg", tekst: "Twijfelt u over uw dak? We komen gratis kijken en geven eerlijk advies: repareren waar het kan, vervangen waar het moet.",
        punten: ["Gratis dakinspectie", "Eerlijk advies", "Periodiek onderhoud"] },
      { naam: "Zonnepanelen", foto: "img/plat-dak.jpg", tekst: "Zonnepanelen plaatsen op uw dak. Ook als het dak eronder vervangen moet: panelen eraf, nieuw dak, panelen er weer op.",
        punten: ["Zonnepanelen plaatsen", "Dak vervangen onder panelen", "Netjes en werkend opgeleverd"] }
    ]
  },

  voorNa: {
    titel: "Van oud naar strak",
    tekst: "Sleep over de foto. Links het oude pannendak, rechts het resultaat na de renovatie.",
    items: [
      { naam: "Woning met dakkapellen", voor: "img/voor-1.jpg", na: "img/na-1.jpg" },
      { naam: "Dakkapel en pannen", voor: "img/voor-2.jpg", na: "img/na-2.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Projecten",
    titel: "Projecten waar we trots op zijn",
    tekst: "Pannendaken, platte daken en zinkwerk in Dordrecht en de regio.",
    items: [
      { foto: "img/steiger-pannen.jpg", label: "Pannendak renovatie", sub: "Nieuwe pannen, steiger rondom" },
      { foto: "img/panlatten.jpg", label: "Nieuw dak in opbouw", sub: "Folie en panlatten" },
      { foto: "img/isolatie.jpg", label: "Plat dak met isolatie", sub: "Isolatieplaten onder de bitumen" },
      { foto: "img/aanbouw.jpg", label: "Aanbouw", sub: "Nieuwe dakbedekking" },
      { foto: "img/pannen-nok.jpg", label: "Nok en pannen", sub: "Strak afgewerkt" }
    ]
  },

  werkwijze: {
    titel: "Ons stappenplan naar een perfect dak",
    tekst: "Geen verrassingen: u weet vooraf wat we doen, wanneer en wat het kost.",
    foto: "img/bus.jpg", fotoPos: "50% 55%", fotoAlt: "Bus van Dakdekkersbedrijf Lantang de Groot",
    stappen: [
      { naam: "Aanvraag", tekst: "Bel, app of vul het formulier in. We reageren snel." },
      { naam: "Inspectie op locatie", tekst: "We bekijken uw dak gratis en geven eerlijk advies." },
      { naam: "Offerte en planning", tekst: "Een heldere offerte zonder verrassingen en een strakke planning." },
      { naam: "Uitvoering en oplevering", tekst: "Nette uitvoering, alles opgeruimd, met 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Mijn platte dak, waar zonnepanelen op liggen, moest na bijna 20 jaar vervangen worden. … In een dag werden de panelen van het dak gehaald, het dak vervangen en panelen weer teruggelegd en werkend achtergelaten. Rommel keurig opgeruimd.", naam: "Michel en Jetty P." },
      { tekst: "We hebben ons dak volledig laten vernieuwen, laten isoleren en voorzien van nieuwe dakpannen. … Er werd hard en netjes gewerkt en het resultaat mag er absoluut zijn.", naam: "Marit P." },
      { tekst: "Nieuwe dakbedekking op de aanbouw laten plaatsen. Zeer vakkundig gedaan, personeel denkt ook met je mee en zijn ook gezellig. Zijn ook harde werkers, binnen een dag waren ze klaar.", naam: "Leo H." },
      { tekst: "Keurig werk afgeleverd en nog extra meegedacht door de stormkraag van het rookkanaal niet alleen goed in de kit te zetten, maar ook flexibel lood er overheen te plaatsen.", naam: "Joey T." }
    ]
  },

  over: {
    kicker: "Ons team", navNaam: "Over ons",
    titel: "Het team achter uw dak",
    rol: "Zes vaste dakdekkers uit de regio Dordrecht",
    tekst: [
      "Achter elk goed dak staat een sterk team. Onze zes vaste dakdekkers werken dagelijks aan grote en kleine projecten in de regio Dordrecht.",
      "We geloven in eerlijk advies, duidelijke communicatie en werk waar we trots op zijn. Persoonlijk contact en korte lijnen, en u herkent ons altijd op locatie."
    ],
    foto: "img/na-1.jpg", fotoPos: "50% 45%", fotoAlt: "Gerenoveerd pannendak met nieuwe oranje dakpannen",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Dordrecht en omgeving",
    tekst: "We werken in een straal van ongeveer 50 kilometer rond Dordrecht, dus we zijn altijd snel ter plaatse.",
    plaatsen: ["Dordrecht", "Zwijndrecht", "Papendrecht", "Sliedrecht", "Hendrik-Ido-Ambacht", "Barendrecht", "Ridderkerk", "Alblasserdam", "Gorinchem", "Hardinxveld-Giessendam", "Rotterdam", "Capelle aan den IJssel", "Spijkenisse", "Vlaardingen", "Oud-Beijerland", "Werkendam"]
  },

  faq: [
    { v: "Wanneer moet een pannendak vervangen worden?", a: "Vaak bij beschadigde of verschoven dakpannen, lekkages of vochtproblemen, ouderdom en slijtage, of loszittende nokvorsten en kapotte panlatten. Bij een gratis dakinspectie hoort u of renoveren volstaat of vervangen nodig is." },
    { v: "Is een dakinspectie gratis?", a: "Ja. We komen vrijblijvend langs, bekijken uw dak en geven eerlijk advies, zodat u weet wat er echt nodig is." },
    { v: "Hoeveel garantie krijg ik?", a: "U krijgt 10 jaar garantie op de uitgevoerde werkzaamheden." },
    { v: "Kunnen jullie mijn platte dak vervangen als er zonnepanelen op liggen?", a: "Ja. We halen de panelen van het dak, vervangen de dakbedekking en leggen de panelen er weer op." },
    { v: "In welke plaatsen werken jullie?", a: "In een straal van ongeveer 50 kilometer rond Dordrecht, onder andere in Zwijndrecht, Papendrecht, Sliedrecht, Hendrik-Ido-Ambacht, Barendrecht, Ridderkerk, Gorinchem en Rotterdam." },
    { v: "Werken jullie voor particulieren en bedrijven?", a: "Ja, we helpen zowel particulieren als bedrijven bij alle soorten dakwerk." }
  ],

  band: {
    foto: "img/na-2.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Vraag een gratis dakinspectie aan. We komen kijken en geven een eerlijk advies op maat."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Heeft u een lekkage, wilt u een dakrenovatie of gewoon advies? Vertel kort wat er speelt, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Pannendak", "Plat dak / bitumen", "Zinkwerk of dakgoot", "Daklekkage", "Dakinspectie", "Zonnepanelen"],
    voorbeeld: "Bijvoorbeeld: er komt water binnen bij de dakkapel na flinke regen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "Dakdekkers bedrijf Lantang de Groot B.V.", telephone: "+31617054398", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Wieldrechtseweg 32a", postalCode: "3316 BG", addressLocality: "Dordrecht", addressCountry: "NL" },
    areaServed: S.werkgebied.plaatsen,
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

// Dakwerken Oost Nederland (Eibergen). Bron: dakwerkenoostnederland.nl (10-12) + Google (5,0 / 13). Zie content.md.
// WhatsApp-knop op hun eigen site: +31 6 12094444. Vast nummer 0545 796 041.
// Geen voornaam als eigenaar op hun site -> bedrijfsnaam + "jullie". Alleen eigen projectfoto's (geen fabrieksplaatjes).
window.SITE = {
  naam: "Dakwerken Oost Nederland",
  kortNaam: "Dakwerken Oost Nederland",
  plaats: "Eibergen",
  vak: "Dakdekker",
  titelExtra: "Specialist in bitumen daken uit Eibergen",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 58,
  kleuren: { brand: "#1d1f24", accent: "#c8161d", ink: "#16181c" },
  telefoon: "0545 796 041",
  telBel: "+31545796041",
  telefoonIntl: "31612094444",
  waTekst: "WhatsApp ons",
  waContact: "06 12 09 44 44",
  email: "info@dakwerkenoostnederland.nl",
  adres: ["Eikenlaan 25", "7151 WZ Eibergen"],
  google: { score: "5,0", aantal: "13" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  voetTekst: "Dakdekker uit Eibergen, gespecialiseerd in bitumen daken. Ook voor dakinspectie, lekdetectie, dakisolatie, onderhoud en lichtkoepels. 10 jaar garantie.",

  hero: {
    regels: ["Voor een", "strak dak."],
    tekst: "Wij zijn gespecialiseerd in bitumen daken. Van een lekkage verhelpen tot een compleet nieuw, geïsoleerd plat dak: netjes en veilig gedaan.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "40% 60%",
    fotoAlt: "Nieuw bitumen plat dak in een woonwijk, gelegd door Dakwerken Oost Nederland",
    donker: true,
    punten: ["10 jaar garantie", "Gratis levensduurcheck bitumen", "Afval wordt gerecycled"]
  },

  marquee: ["Bitumen daken", "Dakrenovatie", "Dakinspectie", "Lekdetectie", "Dakisolatie", "Dakonderhoud", "Lichtkoepels", "Lichtstraten"],

  spoed: {
    titel: "Lekkage? Bel ons direct.",
    tekst: "Lekt je dak? We sporen de oorzaak op en herstellen het met zo min mogelijk onnodig werk. Stuur gerust een foto via WhatsApp.",
    knop: "Spoed: 0545 796 041"
  },

  intro: {
    kicker: "Dakdekker in Eibergen",
    tekst: "Een bitumen dak gaat ongeveer 20 jaar mee. Wij controleren gratis hoe lang het jouwe nog meekan, verhelpen kleine gebreken op tijd en vernieuwen het dak als dat echt nodig is. Altijd met een vrijblijvende offerte vooraf, zodat je weet waar je aan toe bent.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "10 jaar", label: "Garantie op bitumen" },
      { getal: "Gratis", label: "Levensduurcheck van je bitumen dak" },
      { getal: "24 uur", label: "Reactie op je offerte-aanvraag" }
    ]
  },

  keurmerkenTitel: "Veilig en verantwoord",
  keurmerken: [
    { naam: "VOL-VCA", sub: "Oprichter gecertificeerd" },
    { naam: "10 jaar garantie", sub: "Op bitumen en isolatie" },
    { naam: "Afval recyclen", sub: "Bij elke klus" }
  ],

  diensten: {
    titel: "Alles voor je platte dak",
    tekst: "Gespecialiseerd in bitumen, en daarnaast alles wat erbij hoort: inspectie, isolatie, onderhoud en lichtkoepels.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/hero.jpg", pos: "50% 75%",
        tekst: "Kleine gebreken zoals haarscheurtjes repareren we. Bij scheuren en gaten adviseren we een dakrenovatie met een nieuwe laag bitumen.",
        punten: ["Levensduur gratis gecontroleerd", "Reparatie of renovatie", "10 jaar garantie"] },
      { naam: "Dakisolatie", foto: "img/p5.jpg", pos: "50% 55%",
        tekst: "Een geïsoleerd dak houdt de temperatuur binnen op peil. We adviseren over de juiste isolatie, zodat je energie en geld bespaart.",
        punten: ["Professioneel advies", "Bespaar energie", "10 jaar garantie"] },
      { naam: "Dakinspectie en onderhoud", foto: "img/p6.jpg", pos: "50% 60%",
        tekst: "Met een jaarlijkse inspectie vinden we kleine gebreken op tijd, zodat je dak zo lang mogelijk meegaat. Ook belangrijk voor je verzekering.",
        punten: ["Gebreken tijdig ontdekt", "Snel verholpen", "Haal het maximale uit je dak"] }
    ],
    meer: [
      { naam: "Lekdetectie en verzekering", tekst: "Vermoed je een lekkage? We sporen de oorzaak op en herstellen de schade met zo min mogelijk onnodig werk." },
      { naam: "Lichtkoepels en lichtstraten", tekst: "Meer licht in je aanbouw of carport. We plaatsen ze in platte daken en vertellen je of er een vergunning nodig is." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Strak afgewerkte platte daken",
    tekst: "Eigen werk in Eibergen en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw bitumen dak op een aanbouw", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Plat dak met nieuwe dakrand", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Renovatie tussen de woningen", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p7.jpg", label: "Afgewerkt dak met ontluchting", sub: "Onderhoud", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Geen verrassingen achteraf: eerst een duidelijke offerte, dan pas aan de slag.",
    stappen: [
      { naam: "Aanvraag", tekst: "Vertel ons wat voor dak je hebt, hoe groot het ongeveer is en wat er moet gebeuren." },
      { naam: "Offerte binnen 24 uur", tekst: "Je krijgt een vrijblijvende offerte met een duidelijk beeld van de werkzaamheden." },
      { naam: "Netjes en veilig uitgevoerd", tekst: "Onze ervaren dakdekkers werken veilig en ruimen alles op. Afval wordt gerecycled." },
      { naam: "10 jaar garantie", tekst: "Op je nieuwe bitumen dak krijg je 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vanmorgen de renovatie van het dak van 114 m2 gereed. Snel en goed afgewerkt, alles weer op en top, geen rommel achter gelaten. … Vakmensen, vriendelijk en lol in hun vak.", naam: "Bert B., Eibergen" },
      { tekst: "Deze mannen leveren heel goed werk af, ze zijn heel aardig, en werken netjes! Ook als er een probleempje is, komen ze dat gelijk oplossen!", naam: "Annemieke v. L." },
      { tekst: "Uitstekend bedrijf dat ons snel en vakkundig van de lekkage heeft afgeholpen. Het bitumen is vervangen en we hebben weer een strak dak. Competente, betrouwbare en sympathieke mannen die doen wat ze beloven voor een prima prijs.", naam: "Winand B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Begonnen als zzp'er in Eibergen",
    rol: "Dakwerken Oost Nederland, Eibergen",
    tekst: [
      "Dakwerken Oost Nederland is begonnen als zzp'er in en rond Eibergen. Inmiddels doen onze ervaren medewerkers het dakwerk, gespecialiseerd in bitumen daken.",
      "Veilig werken staat voorop: de oprichter is VOL-VCA gecertificeerd. We werken netjes en veilig, zodat je het beste resultaat kunt verwachten."
    ],
    foto: "img/p4.jpg", fotoPos: "50% 60%", fotoAlt: "Afgewerkt plat dak door Dakwerken Oost Nederland",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Eibergen en omgeving",
    tekst: "Vanuit Eibergen werken we aan platte daken in de buurt. Hier waren we onder meer al aan het werk:",
    plaatsen: ["Eibergen", "Haaksbergen", "Groenlo", "Enschede", "Doetinchem"]
  },

  faq: [
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Ongeveer 20 jaar. We controleren gratis hoe lang jouw dak nog meegaat, zodat je lekkages voor bent." },
    { v: "Repareren of vervangen?", a: "Kleine gebreken zoals haarscheurtjes repareren we. Bij grotere scheuren en gaten adviseren we een dakrenovatie." },
    { v: "Heb ik een vergunning nodig voor een lichtkoepel?", a: "Soms wel. Wij vertellen je wanneer dat nodig is." },
    { v: "Hoe snel hoor ik iets?", a: "Na je offerte-aanvraag hoor je binnen 24 uur van ons. Bij spoed kun je direct bellen: 0545 796 041." }
  ],

  band: {
    foto: "img/p5.jpg", fotoPos: "50% 55%",
    titel: "Hoe lang gaat jouw dak nog mee?",
    tekst: "Laat de levensduur van je bitumen dak gratis controleren en voorkom lekkages."
  },

  contact: {
    titel: "Vrijblijvende offerte aanvragen",
    tekst: "Vertel ons kort over je dak en wat er moet gebeuren. Je hoort binnen 24 uur van ons. Spoed? Bel direct 0545 796 041.",
    onderwerpen: ["Bitumen dak / renovatie", "Lekkage of reparatie", "Dakinspectie", "Dakisolatie", "Lichtkoepel of lichtstraat", "Onderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 30 m², lekt bij de rand",
    belofte: "Je hoort binnen 24 uur van ons."
  }
};

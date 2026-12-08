// Burak Dak-Roof (Almere). Bron: burakdakroof.com (8-12) + Google (5,0 / 51). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). De "klantbeoordelingen" en cijfers op hun referentiepagina
// (500+ klanten, 98%, 15+ jaar, Sarah Johnson e.d.) zijn NIET gebruikt: niet te controleren. Wel echte Google-reviews.
window.SITE = {
  naam: "Burak Dak-Roof",
  kortNaam: "Burak Dak-Roof",
  plaats: "Almere",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Almere, specialist in platte daken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#173a5e", accent: "#e2ab3b", ink: "#0f1f30" },
  telefoon: "06 29 18 86 88",
  telefoonIntl: "31629188688",
  telBel: "+31629188688",
  email: "info@burakdakroof.com",
  adres: ["Dwangmolenstraat 103", "1333 GX Almere"],
  google: { score: "5,0", aantal: "51" },
  navCta: "Gratis inspectie",
  ctaTekst: "Gratis offerte",
  waTekst: "App Burak",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Almere en Flevoland, gespecialiseerd in platte daken: dakbedekking, bitumen, dakreparatie, lekkage, renovatie en onderhoud.",

  hero: {
    regels: ["Platte daken,", "strak en", "waterdicht."],
    tekst: "Burak Dak-Roof is uw dakdekker in Almere. Van een kleine daklekkage tot een volledig nieuwe bitumen dakbedekking: zorgvuldig, snel en met vakmanschap.",
    foto: "img/hero.jpg", fotoPos: "50% 42%", fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuw plat dak met bitumen dakbedekking onder een blauwe lucht, door Burak Dak-Roof",
    donker: false,
    punten: ["Gratis inspectie", "Spoed: 24/7 bereikbaar", "Specialist in platte daken"]
  },

  marquee: ["Platte daken", "Bitumen dakbedekking", "Daklekkage", "Dakreparatie", "Dakrenovatie", "Dakonderhoud", "Lekdetectie", "Almere en Flevoland"],

  spoed: {
    titel: "Lekkage? Stuur een foto, Burak denkt direct mee.",
    tekst: "Voor schade, lekkage of een prijsindicatie is WhatsApp de snelste route. Voor spoed zijn we 24/7 bereikbaar.",
    knop: "Bel 06 29 18 86 88"
  },

  intro: {
    kicker: "Dakdekker in Almere",
    tekst: "Een plat dak moet gewoon droog blijven, jaar na jaar. Daarom werken we zorgvuldig, komen we afspraken na en laten we alles schoon achter. U heeft één aanspreekpunt: Burak zelf.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "51", tel: 51, label: "Google-reviews" },
      { getal: "Gratis", label: "Inspectie en offerte" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Duidelijk advies vooraf en vakwerk met kwaliteitsmaterialen, afgestemd op het Nederlandse klimaat.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 60%",
        tekst: "Is uw platte dak aan vernieuwing toe? We verwijderen de oude dakbedekking en brengen een duurzame bitumen dakbedekking aan.",
        punten: ["Duurzame bitumenlaag", "Gebrand aangebracht", "Maximale waterdichtheid"] },
      { naam: "Daklekkage en reparatie", foto: "img/lekdetectie.jpg", pos: "50% 45%",
        tekst: "We sporen scheuren en beschadigde delen op en repareren ter plaatse. Snel en effectief, ook na stormschade.",
        punten: ["Lekdetectie", "Snelle reparatie ter plaatse", "Vervangen waar nodig"] },
      { naam: "Dakbedekking", foto: "img/bitumen.jpg", pos: "50% 60%",
        tekst: "Voor een nieuw of vernieuwd plat dak plaatsen we duurzame, hoogwaardige bitumen dakbedekking voor jarenlange bescherming.",
        punten: ["Woningen en bedrijfspanden", "Aanbouw, garage en dakkapel", "Strak afgewerkte randen"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Regelmatig onderhoud verlengt de levensduur van uw dak. We inspecteren, reinigen en herstellen kleine punten voordat ze groot worden.",
        punten: ["Seizoens- of jaarlijkse inspectie", "Reiniging", "Kleine reparaties"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Platte daken in Almere en omstreken, van reparatie tot complete renovatie.",
    items: [
      { foto: "img/p1.jpg", label: "Plat dak met nieuwe dakbedekking", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Dakbedekking wordt gebrand aangebracht", sub: "Renovatie", pos: "50% 45%" },
      { foto: "img/p3.jpg", label: "Afgewerkt plat dak", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Lang plat dak opnieuw bekleed", sub: "Renovatie", pos: "50% 55%" },
      { foto: "img/p5.jpg", label: "Nieuwe isolatieplaten op het dak", sub: "Renovatie", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Snel geschakeld, duidelijk vooraf.",
    stappen: [
      { naam: "Stuur een foto", tekst: "App een foto van uw dak of bel even. Dan denken we direct met u mee." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak ter plaatse en zoeken de oorzaak van het probleem." },
      { naam: "Eerlijk advies", tekst: "U hoort wat er echt nodig is en wat het kost. Zonder onnodige werkzaamheden." },
      { naam: "Netjes opgeleverd", tekst: "We werken zorgvuldig, houden ons aan de planning en nemen al het afval mee." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Hij kon zelfde dag nog komen om de lekkage te verhelpen en het inspecteren. … Burak is heel vriendelijk, komt afspraken na, goede prijsopgave voor de reparatie, werkt netjes, schoon en neemt al het vuil van de werkzaamheden mee.", naam: "H.K." },
      { tekst: "Ik heb direct contact opgenomen met Burak en hij kon dezelfde dag nog langskomen. … Snelle service, vakwerk, duidelijke communicatie en een eerlijke prijs. Precies zoals je het hoopt.", naam: "Anoeska R." },
      { tekst: "Ik heb mijn dak laten renoveren. Ik werd goed en vlot geholpen tegen een mooie prijs. Wanneer het weer nodig is schakel ik Burak dak-roof zeker weer in.", naam: "MVDT" },
      { tekst: "Top dakdekker! Vakkundig, betrouwbaar en professioneel. Komt afspraken na, werkt netjes en levert uitstekend werk.", naam: "Jake C." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over Burak",
    titel: "Burak Uğur",
    rol: "Oprichter van Burak Dak-Roof",
    tekst: [
      "Burak Dak-Roof is een dakdekkersbedrijf uit Almere, gespecialiseerd in platte daken. Dakbedekking, reparatie, renovatie en onderhoud: Burak en zijn team doen het zelf, met eigen bus en materiaal.",
      "Persoonlijk contact staat voorop. Stuur een foto van uw dak via WhatsApp, dan denkt Burak direct met u mee en hoort u eerlijk wat er nodig is."
    ],
    foto: "img/bus.jpg", fotoPos: "40% 55%", fotoAlt: "De bus van Burak Dak-Roof",
    knop: "Stuur Burak een bericht"
  },

  werkgebied: {
    titel: "Almere en heel Flevoland",
    tekst: "Vanuit Almere werken we voor particulieren en bedrijven in Almere en de rest van Flevoland."
  },

  faq: [
    { v: "Is de inspectie echt gratis?", a: "Ja. We bekijken uw dak, zoeken de oorzaak van het probleem en geven een passend advies met een vrijblijvende offerte." },
    { v: "Ik heb nu een lekkage. Wat moet ik doen?", a: "Stuur een foto via WhatsApp of bel direct. Voor spoed zijn we 24/7 bereikbaar." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 07:00 tot 17:00. Voor spoed 24/7." },
    { v: "Hoe vaak moet een plat dak onderhouden worden?", a: "Een seizoens- of jaarlijkse inspectie is verstandig. Kleine punten zijn dan snel verholpen, voordat ze tot lekkage leiden." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Klaar voor een dak dat droog blijft?",
    tekst: "Vraag een gratis inspectie aan. Burak komt langs, kijkt mee en geeft eerlijk advies."
  },

  contact: {
    titel: "Gratis inspectie of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. Burak neemt snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Daklekkage", "Dakreparatie", "Dakrenovatie", "Dakbedekking", "Dakonderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de lichtkoepel op de aanbouw, plat dak van ca. 20 m²",
    belofte: "Burak neemt zo snel mogelijk contact met u op."
  }
};

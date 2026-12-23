// Smeets Klus en Dakwerk (Geleen). Bron: smeetsklusendakwerk.nl (23-12) + Google-reviews.
// Google-score is 4,4 (onder 4,5) en staat daarom bewust NIET op de site. Straat weggelaten: hun site en Google noemen een ander adres.
// Beelden van 1536x1024 op hun site/Google (drone, witte villa, kap) lijken met AI bewerkt en zijn niet gebruikt.
window.SITE = {
  naam: "Smeets Klus en Dakwerk",
  kortNaam: "Smeets Dakwerk",
  plaats: "Geleen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Geleen en heel Limburg",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoOpFoto: "img/logo-geel.png", logoWit: "img/logo-geel.png", logoHoogte: 56,
  kleuren: { brand: "#17181a", accent: "#f7d417", ink: "#141517", bg: "#f4f4f1", paper: "#fcfcfa", sand: "#e8e7e1", line: "#dad9d2", muted: "#62625e" },
  telefoon: "06 29 36 21 95",
  telefoonIntl: "31629362195",
  email: "info@smeetsklusendakwerk.nl",
  adres: ["Geleen"],
  kvk: "69117764",
  waTekst: "WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Platte daken, pannendaken, schoorstenen, boeiboorden en isolatie. Vanuit Geleen, door heel Limburg.",

  hero: {
    badge: "Dakwerk door heel Limburg",
    regels: ["Uw dak weer", "in topvorm."],
    tekst: "Van bitumen en dakpannen tot isolatie en renovatie. Eén vakbedrijf voor platte en hellende daken.",
    foto: "img/hero.jpg", fotoPos: "50% 38%", fotoPosMobiel: "34% 50%",
    fotoAlt: "Bus van Smeets Klus en Dakwerk bij een woning met pannendak",
    donker: true,
    punten: ["20 jaar ervaring", "Geen voorrij- of inspectiekosten", "VCA-gecertificeerd"]
  },

  marquee: ["Bitumen", "EPDM", "PVC", "Pannendaken", "Schoorsteenrenovatie", "Boeiboorden", "Dakisolatie"],

  intro: {
    kicker: "Dakdekkers uit Geleen",
    tekst: "Een nieuw plat dak, een pannendak dat toe is aan vernieuwing of een schoorsteen die lekt. We komen kijken, geven eerlijk advies en leveren het netjes op.",
    stats: [
      { getal: "20 jaar", label: "Ervaring" },
      { getal: "€ 0", label: "Voorrij- en inspectiekosten" },
      { getal: "VCA", label: "Gecertificeerd" },
      { getal: "Limburg", label: "Werkgebied" }
    ]
  },

  diensten: {
    titel: "Voor elk soort dak",
    tekst: "Plat of hellend, reparatie of volledige renovatie. Plus alles eromheen.",
    items: [
      { naam: "Bitumen daken", foto: "img/plat5.jpg", tekst: "Sterk, waterdicht en voordelig. We leggen, vervangen en repareren bitumen dakbedekking.", punten: ["Gaat 20 tot 30 jaar mee", "Plaatselijk te repareren", "Woning, garage of bedrijf"] },
      { naam: "EPDM en PVC", foto: "img/pvc.jpg", tekst: "Onderhoudsarme dakbedekking met een lange levensduur. We adviseren wat bij uw dak past.", punten: ["EPDM: 40 tot 50 jaar", "PVC: 20 tot 30 jaar", "Weinig onderhoud"] },
      { naam: "Pannendaken", foto: "img/oranje.jpg", pos: "50% 55%", tekst: "Van een paar kapotte pannen tot een volledig nieuw pannendak, stevig en waterdicht.", punten: ["Pannen vervangen", "Nieuwe panlatten en folie", "Keramisch of beton"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 35%", tekst: "Een beschadigde schoorsteen is vaak de oorzaak van lekkage. We herstellen het voegwerk en het lood.", punten: ["Voeg- en metselwerk", "Loodslabben", "Lekkage verhelpen"] },
      { naam: "Boeiboorden", foto: "img/boeiboord.jpg", pos: "50% 40%", tekst: "Nieuwe bekleding beschermt uw dakrand en geeft de woning een frisse, strakke uitstraling.", punten: ["Trespa, Rockpanel of plastisol", "In meerdere kleuren", "Weinig onderhoud"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", tekst: "Minder warmteverlies in de winter en koeler in de zomer. Handig om te combineren met een nieuw dak.", punten: ["Platte en hellende daken", "Onder de dakbedekking", "Lagere energiekosten"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Ons werk in beeld",
    tekst: "Een greep uit de daken die we hebben gemaakt.",
    items: [
      { foto: "img/garage.jpg", label: "Garage met nieuwe dakrand", sub: "Plat dak en boeiboord" },
      { foto: "img/onderdak.jpg", label: "Pannendak in opbouw", sub: "Nieuwe folie, latten en pannen" },
      { foto: "img/plat3.jpg", label: "Plat dak bij een woning", sub: "Bitumen dakbedekking" },
      { foto: "img/woning.jpg", label: "Donker pannendak", sub: "Vrijstaande woning", pos: "50% 45%" },
      { foto: "img/panlatten.jpg", label: "Nieuwe panlatten", sub: "Klaar voor de pannen" },
      { foto: "img/plat2.jpg", label: "Groot plat dak", sub: "Bitumen dakbedekking" },
      { foto: "img/boeiboord2.jpg", label: "Strakke dakrand", sub: "Boeiboordbekleding" },
      { foto: "img/plat1.jpg", label: "Dak met randbeveiliging", sub: "Veilig werken op hoogte" }
    ]
  },

  werkwijze: {
    titel: "Van eerste appje tot nieuw dak",
    tekst: "Duidelijke afspraken, en u weet steeds waar u aan toe bent.",
    foto: "img/bus2.jpg", fotoPos: "70% 60%", fotoAlt: "Bus van Smeets bij een pand in de steigers",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Inspectie", tekst: "We komen kijken en meten het dak in. Dat kost u niets." },
      { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte met een oplossing die bij uw dak past." },
      { naam: "Uitvoering", tekst: "We gaan aan de slag en leveren het dak netjes op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Michael en zijn team hebben bij ons echt vakwerk afgeleverd bij het vernieuwen van een drietal platte daken. … Alles is van begin tot eind precies conform afspraak uitgevoerd en het werk is super netjes opgeleverd.", naam: "Arjan G." },
      { tekst: "De enige dakdekker die na inmeten ook een offerte heeft gemaakt en super snel reageerde! … Bij montage waren de monteurs elke dag mooi op tijd en alles is netjes achtergelaten.", naam: "Jasmijn N." },
      { tekst: "Zéér vakkundig en secuur werk geleverd! Communicatie van begin tot eind super, ook tijdens werkzaamheden. 's Morgens al om 6 uur begonnen om de klus toch op 1 dag te kunnen klaren.", naam: "Ed C." }
    ]
  },

  over: {
    kicker: "Over ons",
    titel: "Eén vakbedrijf voor het hele dak",
    rol: "Smeets Klus en Dakwerk, Geleen",
    tekst: [
      "Met ruim 20 jaar ervaring en een eigen team doen we al het werk aan uw dak: dakbedekking, pannen, schoorsteen, dakrand en isolatie.",
      "We werken met goede materialen en geven advies waar u iets aan heeft. Zo krijgt u een dak waar u trots op kunt zijn."
    ],
    foto: "img/bus.jpg", fotoPos: "45% 45%", fotoAlt: "Bus en aanhanger van Smeets Klus en Dakwerk"
  },

  faq: [
    { v: "Wat kost het als jullie komen kijken?", a: "Niets. We rekenen geen voorrijkosten en geen inspectiekosten. De offerte is vrijblijvend." },
    { v: "Bitumen of EPDM, wat is beter?", a: "Bitumen is meestal voordeliger en makkelijk plaatselijk te repareren. EPDM gaat langer mee. Wat het beste past, hangt af van uw dak, uw wensen en uw budget." },
    { v: "Wanneer is een pannendak aan vernieuwing toe?", a: "Als pannen kapot, verschoven of poreus zijn, of als er steeds opnieuw lekkage is. Laat het op tijd nakijken, dan voorkomt u grotere schade." },
    { v: "Kan mijn schoorsteen de oorzaak van een lekkage zijn?", a: "Ja, dat komt vaak voor. Door scheuren, versleten voegen of beschadigd lood kan regenwater naar binnen komen." },
    { v: "Kan ik mijn dak tegelijk laten isoleren?", a: "Ja. Bij een plat dak brengen we de isolatie aan onder de nieuwe dakbedekking. Dat is dus een goed moment." }
  ],

  band: {
    foto: "img/plat5.jpg", fotoPos: "50% 40%",
    titel: "Benieuwd hoe uw dak eraan toe is?",
    tekst: "We komen gratis langs voor een inspectie, door heel Limburg."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er moet gebeuren, of stuur een foto via WhatsApp.",
    onderwerpen: ["Bitumen daken", "EPDM en PVC", "Pannendaken", "Schoorsteenrenovatie", "Boeiboorden", "Dakisolatie"],
    voorbeeld: "Bijvoorbeeld: plat dak van de garage vernieuwen, ongeveer 25 m²"
  }
};

// Fladderak Dakbeheer (Zevenhuizen, regio Den Haag). Bron: fladderak-dakbeheer.nl (8-12) + Google (4,7 / 31). Zie content.md.
// Alleen eigen foto's (projectpagina's + Google-profiel). Geen voornaam op eigen site -> bedrijfsnaam + "jullie".
// Adres komt van hun Google-profiel (staat niet op de site). Referenties van hun site niet gebruikt (lijken placeholders).
window.SITE = {
  naam: "Fladderak Dakbeheer",
  kortNaam: "Fladderak Dakbeheer",
  plaats: "Zevenhuizen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zevenhuizen en de regio Den Haag",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-foto.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#17241b", accent: "#5c9f5a", ink: "#121a14" },
  telefoon: "06 24 34 93 65",
  telefoonIntl: "31624349365",
  telBel: "+31624349365",
  email: "info@fladderak-dakbeheer.nl",
  adres: ["Koning Willem-Alexanderlaan 11", "2761 HK Zevenhuizen"],
  google: { score: "4,7", aantal: "31" },
  navCta: "Gratis dakscan",
  ctaTekst: "Gratis dakscan aanvragen",
  waTekst: "App Fladderak",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker voor platte en hellende daken in Den Haag en omstreken: bitumen, pannendaken, dakisolatie, zink- en loodwerk en schoorstenen. Gratis dakinspectie.",

  hero: {
    regels: ["Uw dak in", "goede handen."],
    tekst: "Fladderak Dakbeheer inspecteert, repareert en vernieuwt platte en hellende daken in Den Haag en omstreken. Van een lekkend balkon tot 1.950 m² dakrenovatie voor een VvE.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Nieuw bitumen dak met dakkoepels tussen de daken van de stad, door Fladderak Dakbeheer",
    donker: true,
    punten: ["Gratis dakinspectie", "Platte en hellende daken", "Particulier, bedrijf en VvE"]
  },

  marquee: ["Bitumen daken", "Pannendaken", "Dakisolatie", "Zinkwerk", "Loodwerk", "Shingles en leien", "Schoorsteenreparatie", "Dakkoepels", "Daklekkage", "Den Haag en omstreken"],

  spoed: {
    titel: "Daklekkage? Wij handelen snel.",
    tekst: "Lekt uw dak, balkon of schoorsteen? Stuur een foto via WhatsApp of bel direct, dan kijken we wat er nodig is.",
    knop: "Bel 06 24 34 93 65"
  },

  intro: {
    kicker: "Dakdekker in de regio Den Haag",
    tekst: "Kwaliteit leveren met een persoonlijke touch. We luisteren naar uw wensen en kiezen samen de oplossing die past bij uw dak en uw budget.",
    stats: [
      { getal: "4,7", label: "Gemiddeld op Google" },
      { getal: "31", tel: 31, label: "Google-reviews" },
      { getal: "1.950 m²", label: "Grootste dakrenovatie" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Platte en schuine daken, woningen, bedrijfspanden en VvE's. We starten altijd met een gratis inspectie en een offerte op maat.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen en platte daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Nieuwe bitumen dakbedekking, renovatie of reparatie van uw platte dak, vakkundig ingebrand en strak afgewerkt.",
        punten: ["Nieuw plat dak", "Renovatie", "Reparatie"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Een pannendak gaat tientallen jaren mee. Wij herstellen, vervangen of leggen een compleet nieuwe pannenkap.",
        punten: ["Nieuwe pannenkap", "Herstel", "Nokvorsten"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Isolatie volgens de nieuwste eisen, zoals SF40BB voor pannendaken en PIR voor platte daken. Vaak met subsidie.",
        punten: ["Pannendaken", "Platte daken", "Subsidie mogelijk"] },
      { naam: "Zink- en loodwerk", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken daken, goten en afwerking, en loodwerk rond schoorstenen en dakkapellen voor een waterdichte aansluiting.",
        punten: ["Zinkwerk", "Loodwerk", "Dakgoten"] },
      { naam: "Lekkage en reparatie", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Lekkage bij uw dak, balkon of schoorsteen? We zoeken de oorzaak en lossen het snel en duurzaam op.",
        punten: ["Daklekkage", "Balkons", "Schoorstenen"] },
      { naam: "Dakkoepels", foto: "img/koepel.jpg", pos: "50% 45%",
        tekst: "Nieuwe dakkoepels leveren en monteren, waterdicht ingebrand in de dakbedekking. Ook bij grote projecten.",
        punten: ["Ronde en vierkante koepels", "Met doorloopluik", "Waterdicht ingebrand"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Vakmanschap in beeld",
    tekst: "Een greep uit onze eigen projecten.",
    items: [
      { foto: "img/p1.jpg", label: "1.950 m² dakrenovatie voor een VvE", sub: "Nieuwe K14 dakbedekking", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Zinkwerk op maat gemaakt", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Pannendak vernieuwd", sub: "Op locatie", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Balkon met nieuwe bitumen en zinkrand", sub: "Balkon", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "21 dakkoepels geleverd en gemonteerd", sub: "VvE-project", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, eerlijke prijzen en geen verborgen kosten.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken uw dak, van binnen en van buiten, en delen wat we zien." },
      { naam: "Offerte op maat", tekst: "Een vrijblijvende offerte, afgestemd op uw dak en uw budget." },
      { naam: "Aan de slag", tekst: "Ervaren vakmensen en kwalitatief goede materialen. Afspraak is afspraak." },
      { naam: "Onderhoud", tekst: "Met goed onderhoud gaat uw dak zo 20 tot 30 jaar mee." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "We zaten met een flinke lekkage en ze hebben ons supergoed en snel geholpen. Ondanks hun drukke agenda hebben ze op korte termijn toch tijd voor ons vrijgemaakt. Het werk is netjes en vakkundig uitgevoerd.", naam: "Carlijne K." },
      { tekst: "Het team legde goed uit wat ze gingen doen en werkte precies. Ze controleerden alles na afloop en namen nog even de opties door voor eventuele nazorg, dat gaf vertrouwen.", naam: "Thom H." },
      { tekst: "Na de afgegeven offerte voor het hele dak is eerst een lekkage opgelost op korte termijn. Daarna is in redelijke tijd erna mijn dak opnieuw gedaan en dit in één dag. Kundig en vriendelijk geholpen.", naam: "Regina B." },
      { tekst: "Het werk is netjes uitgevoerd en alles is schoon achtergelaten. Prettig contact en een mooi resultaat. Zeker een aanrader!", naam: "Linn d.W." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Uw dakspecialist in de regio Den Haag",
    rol: "Fladderak Dakbeheer",
    tekst: [
      "Fladderak Dakbeheer is uw partner in dakbeheer in Den Haag en omstreken. Van periodieke inspecties en preventief onderhoud tot complexe reparaties en volledige dakrenovaties.",
      "We werken met de nieuwste technieken en materialen, zodat uw dak in topconditie blijft. Met transparante communicatie en eerlijke prijzen weet u altijd waar u aan toe bent. Geen dakklus is ons te veel."
    ],
    foto: "img/team.jpg", fotoPos: "35% 88%", fotoAlt: "Dakdekker van Fladderak Dakbeheer bij de bus",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We starten met een gratis dakinspectie en maken daarna een vrijblijvende offerte op maat." },
    { v: "Is er onderhoud nodig na een dakrenovatie?", a: "Ja, regelmatig onderhoud verlengt de levensduur van uw dak. Wij bieden ook onderhoud aan." },
    { v: "Heeft het zin om mijn dak te isoleren?", a: "Vaak wel. We werken met systemen als SF40BB voor pannendaken en PIR voor platte daken, die voldoen aan de laatste eisen. U kunt er vaak subsidie voor krijgen." },
    { v: "Hoe weet ik of mijn dak vervangen moet worden?", a: "Dat hangt af van de staat van het dak. Na een inspectie geven we u eerlijk advies." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Benieuwd hoe uw dak erbij ligt?",
    tekst: "Vraag een gratis dakscan aan. We komen langs en vertellen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Gratis dakscan of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Gratis dakscan", "Lekkage", "Bitumen / plat dak", "Pannendak", "Dakisolatie", "Zink- of loodwerk", "Shingles en leien", "Schoorsteen", "Anders"],
    voorbeeld: "Bijvoorbeeld: ons balkon lekt bij de zinken rand",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

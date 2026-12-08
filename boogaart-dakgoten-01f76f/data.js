// Boogaart Dakgoten (Leerdam). Bron: boogaartdakgoten.nl (8-12) + Google (5,0 / 45). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). Logo nagetekend als SVG (origineel op hun site is maar 78px).
window.SITE = {
  naam: "Boogaart Dakgoten",
  kortNaam: "Boogaart Dakgoten",
  plaats: "Leerdam",
  vak: "Dakgoten en zinkwerk",
  titelExtra: "Specialist in zink, koper, lood en EPDM in Leerdam",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-wit.svg",
  logoHoogte: 46,
  kleuren: { brand: "#1d1f22", accent: "#c8763a", ink: "#141518" },
  telefoon: "06 39 82 57 14",
  telefoonIntl: "31639825714",
  telBel: "+31639825714",
  email: "info@boogaartdakgoten.nl",
  adres: ["Sperwerlaan 33", "4143 AM Leerdam"],
  kvk: "70404089",
  google: { score: "5,0", aantal: "45" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "App Arjan",
  waContact: "Stuur een foto van uw goten of dak",
  voetTekst: "Specialist in zink, koper, lood en EPDM uit Leerdam: dakgoten, hemelwaterafvoeren, zinken dakkapellen, platte daken en houtrot.",

  hero: {
    regels: ["Zinkwerk", "dat jaren", "meegaat."],
    tekst: "Boogaart Dakgoten vernieuwt en repareert dakgoten, hemelwaterafvoeren en platte daken. Ambachtelijk vakwerk in zink, koper, lood en EPDM, voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "40% 50%",
    fotoAlt: "Boogaart Dakgoten monteert een nieuwe zinken dakgoot",
    donker: true,
    punten: ["Tot 10 jaar garantie", "Gratis en vrijblijvende offerte", "Sinds 2017 gespecialiseerd"]
  },

  marquee: ["Zinken dakgoten", "Koperen dakgoten", "Hemelwaterafvoeren", "Zinken dakkapellen", "Deklijsten", "Loodwerk", "EPDM", "Houtrot herstellen", "Schoorsteen renovatie"],

  intro: {
    kicker: "Vakmanschap uit Leerdam",
    tekst: "Werken met zink, koper en lood vraagt precisie. Een goot moet goed afwateren, naden en aansluitingen moeten kloppen. Arjan van den Boogaart neemt de tijd om het goed te doen, denkt mee en gaat pas weg als u tevreden bent.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "45", tel: 45, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie, tot wel" },
      { getal: "2017", label: "Gespecialiseerd sinds" }
    ]
  },

  diensten: {
    titel: "Onze specialismen",
    tekst: "Voor renovatie en nieuwbouw, bij particulieren, bedrijven, VvE's en woningcorporaties. Altijd maatwerk.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Zinken en koperen dakgoten", foto: "img/d-goten.jpg", pos: "50% 60%",
        tekst: "Nieuwe dakgoten of vervanging van versleten goten, ook bij monumentale panden. Zorgvuldig gedemonteerd en strak op maat gemaakt.",
        punten: ["Mastgoten en bakgoten", "Kil- en verholen goten", "Hemelwaterafvoeren in zink, koper of pvc"] },
      { naam: "Zinken dakkapellen en deklijsten", foto: "img/d-zink.jpg", pos: "50% 40%",
        tekst: "Een dakkapel bekleed met zink of koper is onderhoudsarm, gaat lang mee en geeft uw woning een strakke uitstraling.",
        punten: ["Nieuwbouw en renovatie", "Zinken en koperen deklijsten", "Ook gepatineerd zink"] },
      { naam: "EPDM platte daken", foto: "img/d-epdm.jpg", pos: "50% 70%",
        tekst: "Voor platte daken werken we met EPDM, vanwege de bewezen lange levensduur. Bestand tegen UV, hitte en vorst.",
        punten: ["Aanleggen en renoveren", "Levensduur van 40 jaar en meer"] },
      { naam: "Lekkage, lood en houtrot", foto: "img/d-lood.jpg", pos: "50% 40%",
        tekst: "We sporen dak- en gootlekkages op en lossen ze op. Ook vervangen we lood, renoveren we schoorstenen en herstellen we de houten bak van de goot.",
        punten: ["Dak- en gootlekkages", "Schoorsteen renovatie", "Houtrot vervangen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Een selectie uit onze projecten, van een monumentaal pand tot een nieuwe goot aan de schuur.",
    items: [
      { foto: "img/p1.jpg", label: "Monumentaal pand", sub: "Dakgoten", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Dakgoten en hemelwaterafvoeren vervangen", sub: "Dalem", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Nieuwe goten aan een houten woning", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Karakteristieke woning", sub: "Dakgoten", pos: "50% 45%" },
      { foto: "img/p5.jpg", label: "Dakgoten en hemelwaterafvoeren geplaatst", sub: "'s-Gravenmoer", pos: "50% 45%" }
    ]
  },

  werkwijze: {
    titel: "Ons stappenplan",
    tekst: "Duidelijk vooraf, vakwerk tijdens, tevreden achteraf.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Op maat gemaakte zinken goot met uitloop",
    stappen: [
      { naam: "Visuele inspectie", tekst: "We komen bij u langs, bekijken de situatie en bespreken uw wensen." },
      { naam: "Maatwerk offerte", tekst: "U krijgt een uitgewerkte offerte, zodat u precies weet welk werk tegen welke prijs gebeurt." },
      { naam: "Vakkundig uitgevoerd", tekst: "Met de beste materialen, secuur en netjes. We gaan pas weg als u tevreden bent." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wij hebben de dakgoten aan de aanbouw laten vervangen door Arjan. … Arjan is zeer sociaal, profesioneel en erg prettig in de omgang. Werkt hard, secuur en netjes.", naam: "Frank van M." },
      { tekst: "Arjan heeft bij ons rondom ons huis alle hemelwaterafvoeren vervangen voor zinken regenpijpen. Echt vakwerk, ons huis is er echt van opgeknapt!", naam: "Anco van T." },
      { tekst: "Arjan heeft voor mij 2 dakgoten vernieuwd en hout vervangen. Dat is heel goed uitgevoerd door hem en zijn collega. Ik ben zeer tevreden over het werk en zijn manier van communicatie.", naam: "M.J. Gravesteijn" },
      { tekst: "Goten schoon laten maken door Arjan. Pakt gelijk de lijst even mee plus aantal kapotte pannen vervangen. Werkt secuur, is niet bang voor wat meerwerk en geeft vakkundig advies.", naam: "Theo van H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over Arjan",
    titel: "Arjan van den Boogaart",
    rol: "Eigenaar van Boogaart Dakgoten",
    tekst: [
      "Sinds 2017 is Arjan gespecialiseerd in werken met zink, koper, lood en EPDM. Het ambacht leerde hij in de praktijk van ervaren vakmannen.",
      "Zijn ervaring: kwaliteit wordt bepaald door de monteur. Daarom staan eerlijk advies en maatwerk voorop, en werkt Boogaart Dakgoten alleen met de beste materialen."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Boogaart Dakgoten bij een opgeleverd project",
    knop: "Stuur Arjan een bericht"
  },

  werkgebied: {
    titel: "Leerdam, Zuid-Holland en Midden-Nederland",
    tekst: "Vanuit Leerdam werken we in Zuid-Holland en de aangrenzende gebieden in Midden-Nederland, onder andere in:",
    plaatsen: ["Leerdam", "Leerbroek", "Loosdorp", "Meerkerk", "Middelkoop", "Schoonrewoerd"]
  },

  faq: [
    { v: "Is een offerte aanvragen gratis?", a: "Ja, volledig gratis en vrijblijvend. U zit nergens aan vast en beslist in alle rust." },
    { v: "Werken jullie met garantie?", a: "Ja, op materialen én uitvoering. U krijgt tot wel 10 jaar garantie op onze werkzaamheden." },
    { v: "Hebben jullie ervaring met monumentale panden?", a: "Ja. We houden rekening met de eisen en de uitstraling van het pand, zodat materialen en afwerking passen bij de stijl." },
    { v: "Hoe lang gaat een zinken dakgoot mee?", a: "Gemiddeld 20 tot 30 jaar, en bij goed onderhoud nog langer. Zink is duurzaam en heeft weinig onderhoud nodig." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 45%",
    titel: "Toe aan nieuwe dakgoten?",
    tekst: "Arjan komt vrijblijvend langs, bekijkt de situatie en geeft eerlijk advies op maat."
  },

  contact: {
    titel: "Vrijblijvende offerte aanvragen",
    tekst: "Vertel kort wat u wilt laten doen. Arjan neemt snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Dakgoten vervangen", "Hemelwaterafvoer", "Zinken dakkapel", "EPDM plat dak", "Lekkage of houtrot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: zinken goot aan de voorkant lekt, houten bak is rot",
    belofte: "Arjan neemt zo snel mogelijk contact met u op."
  }
};

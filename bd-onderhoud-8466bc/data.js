// BD Onderhoud (Krimpen aan den IJssel). Bron: bdonderhoud.nl (23-12) + Google (4,9 / 21). Alleen eigen foto's.
window.SITE = {
  naam: "BD Onderhoud", kortNaam: "BD Onderhoud", plaats: "Krimpen aan den IJssel", vak: "Dakdekker",
  titelExtra: "Dakdekker in Krimpen aan den IJssel",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 54,
  kleuren: { brand: "#25211d", accent: "#f0922a", ink: "#1f1b18", bg: "#f6f3ef", paper: "#fdfbf8", sand: "#ebe4db", line: "#ddd4c9", muted: "#6a625a" },
  telefoon: "06 13 32 78 65", telefoonIntl: "31613327865", telBel: "+31613327865",
  email: "b.d.onderhoud@gmail.com", adres: ["Tuinstraat 68", "2921 XL Krimpen aan den IJssel"],
  google: { score: "4,9", aantal: "21" },
  navCta: "Gratis dakinspectie", ctaTekst: "Gratis dakinspectie", waTekst: "App Benjamin", waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakrenovatie, platte daken, isolatie, schoorstenen en lood- en zinkwerk in Krimpen aan den IJssel en omstreken.",

  hero: {
    regels: ["Uw dak in", "vertrouwde handen."],
    tekst: "Dakrenovatie, platte daken en reparaties in Krimpen aan den IJssel en omstreken. Voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "50% 50%", fotoPosMobiel: "58% 50%",
    fotoAlt: "Nieuw pannendak met strakke nokvorsten, gelegd door BD Onderhoud", donker: true,
    punten: ["Gratis dakinspectie", "24/7 bereikbaar", "Transparante afspraken"]
  },
  marquee: ["Dakrenovatie", "Pannendaken", "Platte daken", "Dakisolatie", "Schoorstenen", "Nokvorsten", "Lood- en zinkwerk", "Dakgoten", "Daklekkage"],
  spoed: { titel: "Lekkage? Bel direct.", tekst: "We zijn 24/7 bereikbaar. Snel handelen voorkomt grotere schade." },

  intro: {
    kicker: "Dakdekker uit Krimpen",
    tekst: "Een pannendak, een plat dak, de schoorsteen en de goten: BD Onderhoud pakt het in één keer goed aan. En ligt uw dak toch open, dan nemen we de isolatie meteen mee."
  },

  diensten: {
    titel: "Wat we doen", tekst: "Van een snelle reparatie tot een compleet nieuw dak, inclusief isolatie.", knop: "Inspectie aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/leggen.jpg", pos: "45% 40%", tekst: "Is uw dak op leeftijd? We vernieuwen het compleet, van dakbeschot en folie tot de laatste pan.", punten: ["Oude pannen eraf", "Dakbeschot waar nodig", "Nieuwe pannen en goten"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 15%", tekst: "Nieuwe bitumen dakbedekking voor uw aanbouw, dakkapel of garage. Overlagen als het kan, slopen als het moet.", punten: ["Bitumen dakbedekking", "Nieuwe daktrim", "Ook met isolatie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "60% 50%", tekst: "De meeste warmte verdwijnt via het dak. Bij een renovatie isoleren we het van buitenaf.", punten: ["Van buitenaf", "Minder stookkosten", "Direct bij de renovatie"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 45%", tekst: "Losse stenen, slechte voegen of vocht? We herstellen het metselwerk en vernieuwen het lood.", punten: ["Metsel- en voegwerk", "Nieuw lood", "Schoorsteenkap"] },
      { naam: "Nokvorsten", foto: "img/nok.jpg", pos: "40% 25%", tekst: "Losse of gescheurde vorsten laten water door. We verwijderen ze en zetten nieuwe stevig vast.", punten: ["Oude specie weg", "Stevig bevestigd", "Waterdicht afgewerkt"] },
      { naam: "Lood- en zinkwerk", foto: "img/zink.jpg", pos: "50% 55%", tekst: "Dakgoten, dakkapellen, schoorstenen en dakranden. Op maat gemaakt en netjes aangesloten.", punten: ["Zinken dakgoten", "Loodslabben", "Op maat"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Ons werk in beeld", tekst: "Pannendaken en platte daken die we hebben vernieuwd.",
    items: [
      { foto: "img/dakramen.jpg", label: "Nieuw pannendak met dakramen", sub: "Dakrenovatie", pos: "60% 50%" },
      { foto: "img/latten.jpg", label: "Isolatie en panlatten", sub: "Tijdens het werk" },
      { foto: "img/oranje.jpg", label: "De laatste pannen erop", sub: "Bijna klaar" },
      { foto: "img/dakkapel.jpg", label: "Zinken zijkant van een dakkapel", sub: "Lood- en zinkwerk" },
      { foto: "img/nieuw.jpg", label: "Nieuw dak naast het oude", sub: "Pannendak vervangen" },
      { foto: "img/platgroot.jpg", label: "Plat dak", sub: "Bitumen dakbedekking" },
      { foto: "img/goot.jpg", label: "Pannendak met nieuwe goot", sub: "Zinkwerk" },
      { foto: "img/rood.jpg", label: "Rood pannendak", sub: "Van bovenaf", pos: "45% 50%" },
      { foto: "img/lood.jpg", label: "Lood rond de schoorsteen", sub: "Loodwerk" }
    ]
  },

  werkwijze: {
    titel: "Zo gaan we te werk", tekst: "U weet vooraf wat er moet gebeuren en wat het kost.",
    foto: "img/zwart.jpg", fotoAlt: "Woning met een donker pannendak en dakramen", fotoPos: "50% 40%",
    stappen: [
      { naam: "Gratis inspectie", tekst: "We komen langs en bekijken de staat van uw dak." },
      { naam: "Uitleg en offerte", tekst: "We laten zien wat er nodig is en maken een duidelijke offerte." },
      { naam: "Uitvoering", tekst: "Na uw akkoord gaan we aan de slag, met goede materialen." },
      { naam: "Oplevering", tekst: "Na controle van het dak laten we u direct het eindresultaat zien." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Prachtige dakrenovatie laten uitvoeren! … Wat een fantastisch werk heeft Benjamin met zijn team geleverd. Alles klopte van voorbereiding tot aan oplevering!", naam: "Laurens Z." },
      { tekst: "Hierbij werd in oplossingen gedacht en niet in problemen. Ik kon snel bij ze terecht en het werk is goed uitgevoerd waarbij er geen troep is achter gebleven.", naam: "Vincent G." },
      { tekst: "Aanbouw dak en dakkapel laten voorzien van nieuwe bitumen. Werken netjes en fijne communicatie", naam: "A-070" }
    ]
  },

  over: {
    titel: "Goed werk, zonder gedoe", rol: "Benjamin Drenth, BD Onderhoud",
    tekst: [
      "BD Onderhoud is het dakdekkersbedrijf van Benjamin Drenth uit Krimpen aan den IJssel. Hij werkt met zijn team voor particulieren en bedrijven.",
      "Heeft u een groter project, ook buiten Zuid-Holland? Dan werken we samen met zorgvuldig gekozen partners, elk met hun eigen specialisatie."
    ],
    foto: "img/team.jpg", fotoPos: "38% 40%", fotoAlt: "Dakdekker aan het werk op de nok van een woning", knop: "Stuur Benjamin een bericht"
  },

  werkgebied: { titel: "Krimpen en de regio Rijnmond", tekst: "We werken in Krimpen aan den IJssel en omliggende plaatsen.", plaatsen: ["Krimpen aan den IJssel", "Capelle aan den IJssel", "Rotterdam", "Barendrecht", "Ridderkerk", "Heerjansdam"] },
  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. We bekijken uw dak gratis en vertellen u wat er nodig is." },
    { v: "Kan er een nieuwe laag over mijn oude platte dak?", a: "Vaak wel. Bitumen kan een paar keer worden overlaagd. Is dat al eerder gebeurd, dan halen we eerst de oude lagen weg." },
    { v: "Hoe lang gaat een pannendak mee?", a: "Gemiddeld 30 tot 50 jaar. Dat hangt af van het type dakpan en het weer. Kapotte pannen, vocht of een doorzakkend dak zijn tekenen dat het tijd is." },
    { v: "Kunnen jullie meteen isoleren?", a: "Ja. Als het dak toch open ligt, brengen we de isolatie van buitenaf aan, tussen het dakbeschot en de panlatten." }
  ],

  band: { foto: "img/skyline.jpg", fotoPos: "50% 40%", titel: "Benieuwd hoe uw dak ervoor staat?", tekst: "Bel of app voor een gratis dakinspectie." },
  contact: {
    titel: "Gratis dakinspectie", tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.", formTitel: "Inspectie aanvragen",
    onderwerpen: ["Dakrenovatie", "Platte daken", "Dakisolatie", "Schoorsteen", "Nokvorsten", "Lood- en zinkwerk", "Daklekkage"],
    voorbeeld: "Bijvoorbeeld: pannendak van een tussenwoning vernieuwen, met isolatie"
  }
};

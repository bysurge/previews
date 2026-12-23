// Dakvast Dakdekkers (Haarlem). Bron: dakvast.nl (23-12) + Google (5,0 / 25). Alleen eigen foto's (site + Google-profiel).
window.SITE = {
  naam: "Dakvast Dakdekkers",
  kortNaam: "Dakvast",
  plaats: "Haarlem",
  vak: "Dakdekker",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 62,
  kleuren: { brand: "#1f2327", accent: "#f7981d", ink: "#1b1e21", bg: "#f5f5f3", paper: "#fdfdfc", sand: "#e8e7e3", line: "#d9d8d3", muted: "#61656a" },
  telefoon: "06 19 14 78 92",
  telefoonIntl: "31619147892",
  email: "info@dakvast.nl",
  adres: ["Zwaardstraat 26", "2033 GJ Haarlem"],
  kvk: "80928536",
  google: { score: "5,0", aantal: "25" },
  navCta: "Offerte",
  ctaTekst: "Gratis dakadvies",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf uit Haarlem voor pannendaken, schoorstenen en dakbedekking. Zeker van je dak.",

  hero: { donker: true,
    regels: ["Zeker van", "uw dak."],
    tekst: "Dakvast is een familiebedrijf uit Haarlem. We vernieuwen pannendaken, verwijderen schoorstenen en vinden lekkages.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "50% 60%",
    fotoAlt: "Woning met een strak nieuw pannendak en dakramen",
    punten: ["10 jaar garantie", "Gratis dakadvies", "Vrijblijvende offerte"]
  },

  marquee: ["Pannendaken", "Schoorsteen verwijderen", "Dakisolatie", "Bitumen en EPDM", "Nokherstel", "Loodwerk", "Velux dakramen", "Schuurdaken"],

  spoed: {
    titel: "Stormschade of lekkage?",
    tekst: "Bel ons of stuur een foto. We helpen u snel, zodat de schade niet groter wordt."
  },

  intro: {
    kicker: "Van vader op zoon",
    tekst: "Geen snelle lapmiddelen, maar vakwerk dat tientallen jaren meegaat. We behandelen ieder dak alsof het van ons eigen huis is."
  },

  diensten: {
    titel: "Waar we goed in zijn",
    tekst: "Pannendaken en schoorstenen zijn onze specialiteit. Ook voor plat dak, isolatie en dakramen kunt u bij ons terecht.",
    items: [
      { naam: "Pannendak vernieuwen", foto: "img/latten.jpg", pos: "50% 45%",
        tekst: "Oude pannen eraf, nieuwe folie en panlatten, en daarna strak nieuwe dakpannen. We regelen het hele dak.",
        punten: ["A-kwaliteit dakpannen", "Nieuwe panlatten en folie", "Dakbeschot waar nodig vervangen"] },
      { naam: "Schoorsteen verwijderen", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Schoorsteen niet meer in gebruik? We halen hem weg en werken dak en vloeren af alsof hij er nooit gestaan heeft.",
        punten: ["Vaste all-in tarieven", "Puin wordt afgevoerd", "Dak en vloeren netjes hersteld"] },
      { naam: "Plat dak", foto: "img/bitumen.jpg", pos: "50% 30%",
        tekst: "Nieuwe dakbedekking van bitumen, EPDM of PVC. Isolatie kan in één keer mee.",
        punten: ["Vervangen of nieuw aanleggen", "Met of zonder extra isolatie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 45%",
        tekst: "Warm in de winter en koeler in de zomer. We isoleren met drukvaste PIR-platen.",
        punten: ["Hellende en platte daken", "Lagere energierekening"] },
      { naam: "Schoorsteen renoveren", foto: "img/schoorstenen.jpg", pos: "50% 22%",
        tekst: "Uitslijpen, opnieuw voegen, nieuw lood en een beschermende laag. Zo kan uw schoorsteen weer jaren mee.",
        punten: ["Voegwerk en lood", "Impregneren en topcoating"] },
      { naam: "Velux dakramen", foto: "img/dakraam.jpg", pos: "50% 60%",
        tekst: "Meer daglicht en frisse lucht op zolder, netjes en waterdicht in uw dak geplaatst.",
        punten: ["Nieuwe dakramen plaatsen", "Lekkage rond een dakraam oplossen"] }
    ],
    meer: [
      { naam: "Nokherstel", tekst: "Een stevige, waterdichte nok." },
      { naam: "Loodwerk", tekst: "Rond kozijnen, dakkapellen en schoorstenen." },
      { naam: "Gootreiniging", tekst: "Voorkomt verstopping en schade." },
      { naam: "Schuurdak vernieuwen", tekst: "Een solide nieuw dak op uw schuur." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Daken van Dakvast",
    tekst: "Eigen klussen, tijdens het werk en als het klaar is.",
    items: [
      { foto: "img/pannen.jpg", label: "Nieuw pannendak", sub: "Bijna klaar", pos: "50% 45%" },
      { foto: "img/zwart.jpg", label: "Zwarte dakpannen", sub: "Met dakraam", pos: "50% 45%" },
      { foto: "img/schoorstenen.jpg", label: "Dakraam tussen twee schoorstenen", sub: "Pannen worden gelegd", pos: "50% 38%" },
      { foto: "img/nok.jpg", label: "Dakelement plaatsen", sub: "Met de kraan", pos: "35% 50%" },
      { foto: "img/container.jpg", label: "Oude pannen eraf", sub: "Netjes afgevoerd", pos: "50% 55%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid", navNaam: "Garantie",
    titel: "10 jaar garantie",
    tekst: "U weet precies waar u aan toe bent: een duidelijke offerte, een heldere planning en geen verborgen kosten.",
    lijst: {
      titel: "Zo werkt een nieuw pannendak",
      punten: ["Pannen en onderliggend hout nagekeken", "Kapotte pannen en oude latten eraf", "Onderdak hersteld of nieuwe folie", "Nieuwe panlatten en dakpannen", "Randen, nok en doorvoeren strak afgewerkt", "Alles opgeruimd en gecontroleerd"]
    }
  },

  werkwijze: {
    titel: "Van advies tot nieuw dak",
    tekst: "Eerlijk over wat nodig is. Niets meer, niets minder.",
    foto: "img/vakman.jpg", fotoAlt: "Dakdekker van Dakvast aan het werk op de steiger", fotoPos: "55% 50%",
    stappen: [
      { naam: "Gratis dakadvies", tekst: "Bel, app of mail. Een paar foto's van uw dak helpen al veel." },
      { naam: "Inspectie", tekst: "Woont u in Haarlem of omgeving, tot zo'n 15 km? Dan komen we gratis kijken." },
      { naam: "Offerte", tekst: "Binnen 48 uur een duidelijke, vrijblijvende offerte." },
      { naam: "Uitvoering", tekst: "We doen het werk en leveren uw dak netjes op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Mijn schoorsteen is netjes verwijderd en je ziet er niks meer van – het dak ligt er weer perfect bij. Alles verliep soepel, de communicatie was top en ze waren supersnel klaar.", naam: "Romy K." },
      { tekst: "Ik had een lekkage rond een VELUX dakraam waar een andere partij de oorzaak niet kon vinden. … Wat ik vooral waardeerde was dat er echt naar de oorzaak werd gezocht in plaats van meteen een grote reparatie of vervanging voor te stellen.", naam: "Sanjay N." },
      { tekst: "Correcte omgang, vakkennis aanwezig en vooral eerlijk advies. Het dak is vakkundig hersteld en alles werd netjes achtergelaten. Complimenten aan het team.", naam: "Jony D." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een familiebedrijf met hart voor daken",
    rol: "Dakvast Dakdekkers, Haarlem",
    tekst: [
      "Bij Dakvast is het vak van vader op zoon doorgegeven. Dat merkt u aan hoe we samenwerken en hoe we met klanten omgaan: eerlijk, betrokken en met aandacht voor details.",
      "Of het nu om een kleine reparatie gaat, een compleet nieuw dak of een schoorsteen die weg mag."
    ],
    foto: "img/gevel.jpg", fotoPos: "50% 60%", fotoAlt: "Dakdekker in Dakvast-shirt aan het werk",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Haarlem en omgeving",
    tekst: "Binnen ongeveer 15 kilometer van Haarlem komen we gratis bij u langs voor een dakinspectie."
  },

  faq: [
    { v: "Is het dakadvies echt gratis?", a: "Ja. U krijgt een helder beeld van uw dak en eerlijk advies over wat nodig is, zonder verplichtingen." },
    { v: "Hoe snel krijg ik een offerte?", a: "Binnen 48 uur. Missen we nog gegevens, dan nemen we contact met u op." },
    { v: "Wat gebeurt er met het gat na het verwijderen van een schoorsteen?", a: "We werken het dak en ook de verdiepingsvloeren af, of die nu van beton, hout of gipsplaat zijn." },
    { v: "Kunnen mijn dakpannen opnieuw gebruikt worden?", a: "Als ze nog in goede staat zijn wel. Dan leggen we ze terug op nieuwe panlatten." }
  ],

  band: { foto: "img/band.jpg", fotoPos: "60% 50%", titel: "Twijfelt u over uw dak?", tekst: "Vraag gratis dakadvies aan, dan weet u waar u aan toe bent." },

  contact: {
    titel: "Vraag gratis dakadvies aan",
    tekst: "Vertel kort wat er speelt of stuur een WhatsApp met een paar foto's.",
    formTitel: "Gratis dakadvies",
    onderwerpen: ["Pannendak vernieuwen", "Schoorsteen verwijderen", "Plat dak", "Dakisolatie", "Lekkage of stormschade", "Velux dakramen"],
    voorbeeld: "Bijvoorbeeld: oude schoorsteen laten verwijderen en het dak dichtmaken",
    belofte: "We nemen snel contact met u op."
  }
};

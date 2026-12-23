// Solide Dakbeheer (Bussum). Eigen site is opgeschort (JouwWeb, 23-12). Bron: Google (5,0 / 16, laatste review 2 weken oud)
// + oude versie van hun site op web.archive.org (26-3-2025). Adres (Torenlaan 5B) staat alleen op die oude versie -> weggelaten.
window.SITE = {
  naam: "Solide Dakbeheer",
  kortNaam: "Solide Dakbeheer",
  plaats: "Bussum",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Bussum",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 46,
  kleuren: { brand: "#20211f", accent: "#f28a2a", ink: "#1c1d1b", bg: "#f5f4f0", paper: "#fdfcf9", sand: "#e9e6de", line: "#dbd6cb", muted: "#66625a" },
  telefoon: "06 81 86 28 42", telefoonIntl: "31681862842", telBel: "+31681862842",
  email: "info@solidedakbeheer.nl",
  google: { score: "5,0", aantal: "16" },
  navCta: "Gratis inspectie", ctaTekst: "Gratis inspectie plannen",
  waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Solide Dakbeheer uit Bussum: platte daken, dakpannen, schoorstenen en lood- en zinkwerk.",

  hero: { donker: true,
    regels: ["Een solide", "dak boven", "uw hoofd."],
    tekst: "Solide Dakbeheer repareert en vernieuwt platte en schuine daken. We komen gratis kijken en vertellen u wat er nodig is.",
    foto: "img/hero.jpg", fotoPos: "100% 50%", fotoPosMobiel: "60% 50%",
    fotoAlt: "Twee dakdekkers van Solide Dakbeheer leggen nieuwe dakbedekking",
    punten: ["Gratis inspectie", "Persoonlijk advies", "Platte en schuine daken"]
  },

  marquee: ["Platte daken", "Dakpannen", "Daklekkage", "Schoorstenen", "Lood en zink", "Nokvorsten", "Dakisolatie", "Dakinspectie"],

  spoed: { titel: "Lekkage? Wacht niet te lang", tekst: "Hoe eerder u belt, hoe minder schade. Een foto sturen kan ook." },

  intro: {
    kicker: "Dakdekker in Bussum",
    tekst: "We beginnen met een grondige inspectie en een persoonlijk advies. Daarna maken we een plan, voeren we het netjes uit en laten we alles schoon achter."
  },

  diensten: {
    titel: "Voor elk dak een oplossing",
    tekst: "Plat, schuin of rond de schoorsteen.",
    knop: "Inspectie aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 55%",
        tekst: "Versleten dakbedekking geeft lekkage en warmteverlies. We vervangen hem door een nieuwe laag die bij uw dak past.",
        punten: ["Dakbedekking vervangen", "Lichtkoepels inwerken"] },
      { naam: "Schuine daken", foto: "img/latten.jpg", pos: "50% 55%",
        tekst: "We vervangen kapotte dakpannen, zetten nokvorsten vast en verbeteren de isolatie.",
        punten: ["Keramische en betonnen pannen", "Nokvorsten", "Isolatie"] },
      { naam: "Schoorstenen", foto: "img/rond.jpg", pos: "50% 45%",
        tekst: "Slecht voegwerk of oud lood laat vocht door. We herstellen uw schoorsteen, zodat hij weer veilig en droog is.",
        punten: ["Voegwerk", "Lood vervangen", "Reiniging"] },
      { naam: "Lood en zink", foto: "img/goot.jpg", pos: "50% 30%",
        tekst: "Door een klein scheurtje komt al water binnen. We repareren of vervangen loodslabben, kilgoten en regenpijpen.",
        punten: ["Loodslabben", "Kilgoten", "Regenpijpen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten", titel: "Een greep uit ons werk",
    tekst: "Foto's van onze eigen projecten.",
    items: [
      { foto: "img/mechanisch.jpg", label: "Nieuwe dakbedekking", sub: "Tijdens het werk", pos: "40% 50%" },
      { foto: "img/oranje.jpg", label: "Pannendak", sub: "Oranje dakpannen", pos: "50% 60%" },
      { foto: "img/koepel.jpg", label: "Plat dak", sub: "Met lichtkoepels", pos: "50% 60%" },
      { foto: "img/ramen.jpg", label: "Dakramen", sub: "Waterdicht ingewerkt", pos: "50% 60%" },
      { foto: "img/bezig.jpg", label: "Aan het werk", sub: "Plat dak vernieuwen", pos: "50% 85%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "U weet bij elke stap waar u aan toe bent.",
    foto: "img/schoorsteen.jpg", fotoAlt: "Schoorsteen die toe is aan onderhoud", fotoPos: "50% 35%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Stuur gerust een foto mee." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak ter plaatse en geven persoonlijk advies." },
      { naam: "Plan en offerte", tekst: "U krijgt een duidelijk plan van aanpak met een offerte." },
      { naam: "Uitvoering", tekst: "We doen het werk netjes en leveren pas op als elk detail klopt." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ze werken vakkundig, komen hun afspraken na en denken goed met je mee. Het werk is netjes uitgevoerd en alles werd keurig achtergelaten.", naam: "Hidde de J." },
      { tekst: "Deze jongens zijn echt top. Ze konden snel en adequaat ons hele dak vernieuwen. Goede communicatie en service, en verder ook gewoon hele normale, vriendelijke gasten.", naam: "Harm H." },
      { tekst: "Makkelijke communicatie, komt afspraken na en voorziet zelfs van extra advies inclusief foto's van eventuele toekomstige werkzaamheden.", naam: "Joey van L." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Goed kijken, dan pas beginnen",
    rol: "Solide Dakbeheer, Bussum",
    tekst: [
      "Bij Solide Dakbeheer werken we volgens een vast plan: inspectie, advies, uitvoering en oplevering. Zo weet u wat er gebeurt en waarom.",
      "We denken met u mee en leggen duidelijk uit wat uw dak nodig heeft."
    ],
    foto: "img/bezig.jpg", fotoPos: "50% 90%", fotoAlt: "Dakdekkers van Solide Dakbeheer op een plat dak",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Is de inspectie echt gratis?", a: "Ja. We komen vrijblijvend bij u kijken en vertellen wat er aan uw dak moet gebeuren." },
    { v: "Ik denk dat ik een lekkage heb. Wat nu?", a: "Wacht niet te lang en bel of app ons. Hoe sneller we erbij zijn, hoe kleiner de schade blijft." },
    { v: "Welke dakpannen gebruiken jullie?", a: "Keramische en betonnen dakpannen. Die gaan lang mee en staan mooi op het dak." },
    { v: "Kan isolatie meteen mee?", a: "Ja, als we uw dak vernieuwen kan isolatie vaak in dezelfde klus mee. Dat scheelt warmteverlies in de winter en hitte in de zomer." }
  ],

  band: { foto: "img/plat.jpg", fotoPos: "50% 50%", titel: "Weten hoe uw dak erbij ligt?", tekst: "Plan een gratis inspectie. Bellen of appen mag ook." },

  contact: {
    titel: "Plan een gratis inspectie",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    formTitel: "Aanvraag",
    onderwerpen: ["Daklekkage", "Platte daken", "Dakpannen", "Schoorstenen", "Lood en zink", "Dakisolatie"],
    voorbeeld: "Bijvoorbeeld: dakbedekking van mijn garage vervangen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

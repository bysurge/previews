// CVT Dakwerken (Zaltbommel). Bron: cvt-dakwerken.nl (23-12) + Google (4,9 / 11).
// Garantie niet genoemd: homepage zegt 10 jaar, hun garantievoorwaarden zeggen 5 jaar.
// Voornaam (Christiaan) staat alleen in een review, daarom bedrijfsnaam + "jullie". Alleen eigen foto's.
window.SITE = {
  naam: "CVT Dakwerken", kortNaam: "CVT Dakwerken", plaats: "Zaltbommel", vak: "Dakdekker",
  titelExtra: "Dakdekker uit Zaltbommel",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoHoogte: 44,
  kleuren: { brand: "#12305c", accent: "#f0b545", ink: "#101f38", bg: "#f3f5f8", paper: "#fbfcfe", sand: "#e3e8f0", line: "#d4dbe6", muted: "#58657a" },
  telefoon: "0418 232 000", telefoonIntl: "31639075794", telBel: "+31418232000", telefoon2: "06 39 07 57 94",
  email: "info@cvt-dakwerken.nl", adres: ["Hoveniersland 35", "5301 VD Zaltbommel"], kvk: "68707975",
  google: { score: "4,9", aantal: "11" },
  navCta: "Gratis dakinspectie", ctaTekst: "Gratis dakinspectie", waTekst: "WhatsApp", waContact: "Stuur een foto van uw dak",
  voetTekst: "Allround dakdekkersbedrijf uit Zaltbommel voor platte en hellende daken, schoorstenen, isolatie en boeiboorden.",
  hero: {
    regels: ["Een dak dat", "weer jaren", "meekan."],
    tekst: "Platte daken, pannendaken, schoorstenen en isolatie. Voor particulieren, bedrijven en VvE's in Midden- en Zuid-Nederland.",
    foto: "img/hero.jpg", fotoPos: "50% 20%", fotoMobiel: "img/huis.jpg", fotoPosMobiel: "60% 85%",
    fotoAlt: "Huis met een nieuw pannendak en dakramen", donker: true,
    punten: ["15 jaar ervaring", "Gratis dakinspectie", "Vrijblijvende offerte"]
  },
  marquee: ["Pannendaken", "Platte daken", "Bitumen", "PVC", "Nokrenovatie", "Dakisolatie", "Dakramen", "Schoorstenen", "Boeiboorden", "Stormschade"],
  spoed: { titel: "Lekkage of stormschade?", tekst: "Bel ons direct. Kan het niet meteen gerepareerd worden, dan dichten we het dak eerst tijdelijk af." },
  intro: {
    kicker: "Dakdekker in Zaltbommel",
    tekst: "We komen eerst kijken, gratis en vrijblijvend. Daarna hoort u eerlijk wat uw dak nodig heeft: een kleine reparatie, een nieuwe nok of een complete renovatie."
  },
  diensten: {
    titel: "Alles voor uw dak", tekst: "Van een losse dakpan tot een compleet nieuw dak met isolatie.", knop: "Inspectie aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/glans.jpg", pos: "50% 60%", tekst: "Nieuwe pannen, panlatten en waar nodig dakbeschot. Een goed moment om ook te isoleren.", punten: ["Dakpannen vervangen", "Nieuwe panlatten", "Dakramen"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "55% 50%", tekst: "Bitumen of PVC, nieuw of als renovatie. We leggen uit welk materiaal het beste past.", punten: ["Bitumen en PVC", "Overlagen of vervangen", "Lichtkoepels"] },
      { naam: "Nokrenovatie", foto: "img/nok.jpg", pos: "50% 50%", tekst: "Oud cement laat na verloop van tijd los. Wij zetten de nok stormvast met een ruiterrol en schroeven.", punten: ["Ruiterrol in plaats van cement", "Stormvast geschroefd", "Onderhoudsarm"] },
      { naam: "Dakisolatie", foto: "img/folie.jpg", pos: "50% 60%", tekst: "Isoleren van buitenaf, met folie of platen. Zonder rommel binnen in huis.", punten: ["Plat en hellend dak", "Folie of platen", "Uitleg over ISDE-subsidie"] },
      { naam: "Lekkage en stormschade", foto: "img/pvc.jpg", pos: "50% 40%", tekst: "We zoeken uit waar het water echt binnenkomt en herstellen het dak.", punten: ["Oorzaak opsporen", "Losgewaaide pannen", "Kapot loodwerk"], knop: "Schade melden" },
      { naam: "Schoorsteen en dakrand", foto: "img/woning.jpg", pos: "50% 45%", tekst: "Schoorsteen renoveren of weghalen, en boeiboorden en gevelbekleding op maat.", punten: ["Voegwerk en lood", "Trespa, Keralit of kunststof", "Diverse kleuren"] }
    ]
  },
  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Daken die we maakten", tekst: "Allemaal eigen werk, van constructie tot de laatste pan.",
    items: [
      { foto: "img/huis.jpg", label: "Nieuw pannendak", sub: "Met twee dakramen", pos: "60% 70%" },
      { foto: "img/steiger.jpg", label: "Halverwege het werk", sub: "Folie en panlatten erop", pos: "50% 80%" },
      { foto: "img/antraciet.jpg", label: "Glanzende dakpannen", sub: "Hellend dak" },
      { foto: "img/pvc.jpg", label: "Licht plat dak", sub: "Met lichtkoepel" },
      { foto: "img/nok2.jpg", label: "Nieuwe nokvorsten", sub: "Nokrenovatie" },
      { foto: "img/kap.jpg", label: "Nieuwe dakconstructie", sub: "Van bovenaf gezien" },
      { foto: "img/schuur.jpg", label: "Nieuwe pannen op een schuur", sub: "Hellend dak" },
      { foto: "img/isolatie.jpg", label: "Isolatie op een plat dak", sub: "Tijdens het werk" },
      { foto: "img/woning.jpg", label: "Woning met nieuw dak", sub: "Glanspannen", pos: "50% 50%" },
      { foto: "img/bitumen.jpg", label: "Plat dak in bitumen", sub: "Strakke dakrand", pos: "50% 40%" }
    ]
  },
  werkwijze: {
    titel: "Zo pakken we het aan", tekst: "U weet vooraf wat er gebeurt en wat het kost.",
    foto: "img/steiger.jpg", fotoAlt: "Dak in renovatie met steiger en nieuwe panlatten", fotoPos: "50% 80%",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken de staat van uw dak en bespreken uw wensen." },
      { naam: "Vrijblijvende offerte", tekst: "U krijgt een duidelijke offerte met de besproken opties." },
      { naam: "Planning en uitvoering", tekst: "We stemmen de dagen, het materiaal en de container met u af." },
      { naam: "Oplevering", tekst: "U heeft weer een stevig, goed geïsoleerd dak boven uw hoofd." }
    ]
  },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "We hadden een lekkage en deze heeft Christiaan snel opgelost. Duidelijke informatie over wat er moet gebeuren en advies wat de beste aanpak is. Ook eerlijk over de kosten.", naam: "Ricky J." },
      { tekst: "De nieuwe ruiterrol op de nok van ons dak is vakkundig vervangen en de werkzaamheden zijn netjes volgens afspraak uitgevoerd. … Absoluut een aanrader.", naam: "Bart D." },
      { tekst: "Een zeer goede service, mooie afwerking, scherpe prijs, ze zijn eerlijk en denken mee. Kortom helemaal super.", naam: "Etienne v.d. W." }
    ]
  },
  over: {
    kicker: "Over CVT", navNaam: "Over ons", titel: "Allround dakdekkers uit Zaltbommel", rol: "CVT Dakwerken",
    tekst: [
      "We zijn een allround dakdekkersbedrijf met jarenlange ervaring in pannendaken, platte daken en schoorstenen. Van een reparatie tot een renovatie.",
      "U kunt ook bij ons terecht voor isolatie, vogelwering, een schoorsteenkap, gevelbekleding en boeiboorden. We werken voor particulieren, bedrijven en VvE's."
    ],
    foto: "img/kap.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuwe dakconstructie van bovenaf", knop: "Stuur ons een bericht"
  },
  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. De inspectie is gratis en vrijblijvend. Daarna krijgt u een helder advies en als het nodig is een offerte." },
    { v: "Hoe lang gaan dakpannen mee?", a: "Betonpannen gaan ongeveer 30 tot 50 jaar mee, keramische pannen ongeveer 50 tot 75 jaar." },
    { v: "Bitumen of PVC op mijn platte dak?", a: "Bitumen is betrouwbaar en budgetvriendelijk. PVC is duurder, maar onderhoudsarm, in meer kleuren verkrijgbaar en het weerkaatst zonlicht. We denken graag met u mee." },
    { v: "Moet het oude platte dak er altijd af?", a: "Nee. Soms kan er een nieuwe laag over de bestaande dakbedekking. Dat is vaak voordeliger. Tijdens de inspectie bekijken we of het kan." },
    { v: "Waarom een ruiterrol in plaats van cement?", a: "Cement kan scheuren en afbrokkelen, waardoor nokpannen los komen te liggen. Met een ruiterrol en schroeven blijven ze ook bij storm beter liggen." }
  ],
  band: { foto: "img/antraciet.jpg", fotoPos: "50% 50%", titel: "Benieuwd hoe uw dak ervoor staat?", tekst: "We komen gratis kijken en geven eerlijk advies." },
  contact: {
    titel: "Gratis dakinspectie aanvragen", formTitel: "Aanvraag", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Pannendaken", "Platte daken", "Nokrenovatie", "Dakisolatie", "Lekkage en stormschade", "Schoorsteen en dakrand"],
    voorbeeld: "Bijvoorbeeld: nokvorsten liggen los, graag een keer laten nakijken"
  }
};

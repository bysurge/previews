// Hoveniersbedrijf "De Paashoef" (Gemert). Bron: depaashoef.nl (29-11-2026, alle menupagina's) + Google (4,6 uit 14).
// Foto's: eigen projectfoto's van hun site (Kuppens Fotografie, Keen Systems) en eigen 3D-ontwerpen (Enscape). Logo: hun eigen PNG.
// Geen voornaam op eigen site (Danny staat alleen in Google-reviews) -> bericht aan "De Paashoef" / jullie. Geen 06 -> whatsapp:false.
window.SITE = {
  naam: "Hoveniersbedrijf De Paashoef",
  kortNaam: "De Paashoef",
  vak: "Hovenier",
  plaats: "Gemert",
  titelExtra: "Hovenier in Gemert: ontwerp, aanleg en onderhoud",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-op-foto.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 46,
  kleuren: { brand: "#2b3f2c", accent: "#a8743a" },
  telefoon: "0492 476 178",
  telBel: "+31492476178",
  whatsapp: false,
  email: "info@depaashoef.nl",
  adres: ["Lodderdijk 29", "5421 XB Gemert"],
  kvk: "59165162",
  google: { score: "4,6", aantal: 14 },
  ctaTekst: "Mail ons",
  voetTekst: "Allround hoveniersbedrijf uit Gemert. Tuinontwerp in 3D, aanleg, onderhoud en groendaken: uw tuin van A tot Z.",

  hero: {
    regels: ["Hoveniers", "van", "*nature.*"],
    tekst: "Een allround hoveniersbedrijf uit Gemert dat uw tuin van A tot Z verzorgt: een nieuw ontwerp, de aanleg en het onderhoud daarna.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "12% 50%", donker: true,
    fotoAlt: "Tuin met ronde doorkijk, cortenstalen waterbak en weelderige beplanting",
    punten: ["Ontwerp vooraf in 3D", "Ontwerp, aanleg en onderhoud", "Erkend leerbedrijf"]
  },

  marquee: ["Tuinontwerp in 3D", "Tuinaanleg", "Tuinonderhoud", "Snoeien en hagen", "Waterpartijen", "Bestrating en pergola's", "Tuinverlichting", "Groendaken"],

  intro: {
    kicker: "Over De Paashoef",
    tekst: "Of het nu gaat om een nieuw ontwerp, de aanleg of het onderhoud van een bestaande tuin: wij staan voor iedere klant klaar met *betrouwbaar en vakkundig* tuinadvies.",
    stats: [
      { getal: "A tot Z", label: "Ontwerp, aanleg en onderhoud" },
      { getal: "3D", label: "Zie uw tuin al vóór de aanleg" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "Erkend", label: "Leerbedrijf voor hoveniers" }
    ]
  },

  keurmerken: [
    { naam: "Erkend leerbedrijf", sub: "SBB, stageplekken op alle niveaus", logo: "img/sbb.png" }
  ],
  keurmerkenTitel: "Wij leiden vakmensen op",

  diensten: {
    titel: "Uw tuin *van A tot Z*",
    tekst: "Alles voor de tuin uit één hand, van de eerste tekening tot het snoeiwerk jaren later.",
    items: [
      { naam: "Tuinontwerp in 3D", foto: "img/ontwerp.jpg", pos: "50% 55%",
        tekst: "Veel ontwerpen presenteren we driedimensionaal. Zo ziet u vooraf precies hoe uw tuin er in het echt uit komt te zien.",
        punten: ["Ontwerp op maat", "3D-presentatie", "Duidelijke offerte"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 50%",
        tekst: "Van grondwerk en drainage tot beplanting, gazon en graszoden. Netjes en vakkundig uitgevoerd door ons eigen team.",
        punten: ["Grondwerk en drainage", "Bomen, heesters en vaste planten", "Gazon en graszoden"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Onderhoud op het moment dat het u uitkomt. U geeft zelf aan in welke periode u ons werk graag ingepland ziet.",
        punten: ["Voor- en najaarsbeurt", "Verticuteren en bemesten", "Winterklaar maken"] },
      { naam: "Snoeien en hagen", foto: "img/snoeien.jpg", pos: "50% 50%",
        tekst: "Hagen strak in vorm, heesters en bomen op het juiste moment gesnoeid, zodat de tuin gezond blijft.",
        punten: ["Hagen knippen", "Snoeien van heesters en bomen", "Afvoer van snoeiafval"] },
      { naam: "Waterpartijen en vijvers", foto: "img/water.jpg", pos: "50% 60%",
        tekst: "Een waterelement brengt rust en beweging in de tuin. We leggen vijvers en waterpartijen aan, inclusief drainage en randafwerking.",
        punten: ["Natuurvijvers", "Waterelementen", "Beregening"] },
      { naam: "Bestrating, pergola's en verlichting", foto: "img/verlichting.jpg", pos: "50% 55%",
        tekst: "Terrassen, paden, pergola's en tuinverlichting die uw tuin ook 's avonds een plek maken om te zijn.",
        punten: ["Sierbestrating en terrassen", "Pergola's en overkappingen", "Tuinverlichting"] },
      { naam: "Groendaken", foto: "img/groendak.jpg", pos: "50% 60%",
        tekst: "Groen op een schuur, carport, fietsenstalling of zelfs op het huis. Goed voor isolatie, waterberging en biodiversiteit. Veel gemeenten geven er subsidie voor.",
        punten: ["Betere isolatie", "Waterberging", "Meer biodiversiteit"] }
    ]
  },

  seizoenen: {
    kicker: "Onderhoud op planning",
    titel: "Het juiste werk *op het juiste moment*",
    tekst: "Wij betrekken u graag bij de planning. Zo krijgt u onze service op een moment dat u goed uitkomt.",
    knop: "Plan onderhoud in",
    items: [
      { naam: "Lente", maanden: "maart – mei", foto: "img/lente.jpg", pos: "50% 60%", titel: "Een *goede start*",
        tekst: "Het gazon en de borders klaarmaken voor het groeiseizoen.",
        punten: ["Verticuteren en bemesten van het gazon", "Voorjaarsbeurt", "Planten en borders aanvullen"] },
      { naam: "Zomer", maanden: "juni – augustus", foto: "img/zomer.jpg", pos: "40% 50%", titel: "Alles *netjes in vorm*",
        tekst: "U geniet van de tuin, wij houden hagen en heesters strak.",
        punten: ["Hagen knippen", "Snoeien", "Onkruid verwijderen"] },
      { naam: "Herfst", maanden: "september – november", foto: "img/herfst.jpg", pos: "50% 45%", titel: "De tuin *winterklaar*",
        tekst: "Blad ruimen en de tuin voorbereiden op de koude maanden.",
        punten: ["Najaarsbeurt", "Winterklaar maken van de tuin", "Doorblazen van de beregening"] },
      { naam: "Winter", maanden: "december – februari", foto: "img/winter.jpg", pos: "50% 60%", titel: "Tijd voor *nieuwe plannen*",
        tekst: "Het ideale moment om een nieuwe tuin te laten ontwerpen, zodat we in het voorjaar kunnen beginnen.",
        punten: ["Tuinontwerp in 3D", "Offerte voor de aanleg", "Planning voor het voorjaar"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Sfeerbeelden",
    titel: "Tuinen die *wij maakten*",
    tekst: "Een greep uit door ons gerealiseerde tuinen. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-cirkel.jpg", label: "Doorkijk naar de lounge", sub: "Ontwerp en aanleg" },
      { foto: "img/g-bungalow.jpg", label: "Siergrassen bij een bungalow", sub: "Ontwerp en aanleg" },
      { foto: "img/g-pergola.jpg", label: "Overkapping met buitenkeuken", sub: "Aanleg" },
      { foto: "img/g-zwembad.jpg", label: "Zwembad met vlonder", sub: "Ontwerp en aanleg" },
      { foto: "img/g-voortuin.jpg", label: "Voortuin met gebakken klinkers", sub: "Aanleg" },
      { foto: "img/g-strak.jpg", label: "Strakke tuin bij moderne woning", sub: "Ontwerp en aanleg" },
      { foto: "img/g-hortensia.jpg", label: "Hortensia's langs het pad", sub: "Beplanting" },
      { foto: "img/g-schuur.jpg", label: "Tuin rond een houten schuur", sub: "Aanleg" },
      { foto: "img/g-avond.jpg", label: "Cortenstaal en verlichting", sub: "Bestrating en verlichting" },
      { foto: "img/g-schaak.jpg", label: "Terras met tuinschaakbord", sub: "Aanleg en onderhoud" },
      { foto: "img/g-rietdak.jpg", label: "Beplanting bij een rietgedekte villa", sub: "Beplanting" },
      { foto: "img/g-stadstuin.jpg", label: "Tuin met strakke hagen", sub: "Ontwerp en aanleg" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Duidelijke afspraken, van het eerste gesprek tot het onderhoud.",
    stappen: [
      { naam: "Kennismaken", tekst: "We bespreken uw wensen en kijken naar uw tuin: zon, ruimte en hoe u hem wilt gebruiken." },
      { naam: "Ontwerp in 3D", tekst: "U krijgt een ontwerp, vaak in 3D, zodat u vooraf ziet hoe het eindresultaat wordt." },
      { naam: "Aanleg", tekst: "Ons team legt de tuin vakkundig en netjes aan, volgens heldere afspraken." },
      { naam: "Onderhoud", tekst: "Daarna houden we de tuin mooi, ingepland op een moment dat u past." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Paul C.", sterren: 4, tekst: "We zochten creativiteit in het aanleggen van onze kleine voor- en achtertuin. … Danny denkt goed mee, geeft adviezen waar we mee vooruit kunnen. Laat in een 3D presentatie een goede impressie zien van het eindresultaat." },
      { naam: "Arlan Smit", tekst: "Super bedrijf met duidelijke afspraken. Mooi 3D tekeningen en gaan echt voor kwaliteit. Personeel is zeer netjes." },
      { naam: "Arjan en Yvonne", tekst: "Duidelijke afspraken en een gedetailleerde tekening, Danny luistert echt naar de wens van zijn klant en heeft daar waar nodig een goed advies. Met een fantastische tuin als resultaat." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Hoveniers *van nature*",
    rol: "Hoveniersbedrijf De Paashoef, Gemert",
    tekst: [
      "De Paashoef is een allround hoveniersbedrijf voor ontwerp, aanleg en onderhoud van tuinen. Kwaliteit en service staan bij ons hoog in het vaandel.",
      "Als hovenier staan we dicht bij de natuur. We kiezen steeds vaker voor inheemse bloemen en kruiden, en als het nodig is voor biologische bestrijdingsmiddelen. Zo dragen we bij aan de biodiversiteit in uw tuin.",
      "Als erkend leerbedrijf bieden we stageplekken op alle niveaus en geven we ons vak graag door."
    ],
    foto: "img/over.jpg", fotoPos: "60% 40%", fotoAlt: "Hovenier van De Paashoef aan het werk",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Kan ik vooraf zien hoe mijn tuin wordt?", a: "Ja. Veel ontwerpen presenteren we driedimensionaal, zodat u een goed beeld krijgt van hoe de tuin er in werkelijkheid uit komt te zien." },
    { v: "Kan ik het onderhoud zelf inplannen?", a: "Graag zelfs. Geef aan wanneer en in welke periode u ons werk wilt, bijvoorbeeld voor snoeien, verticuteren of de najaarsbeurt. Bel ons of mail naar planning@depaashoef.nl." },
    { v: "Leggen jullie ook groendaken aan?", a: "Ja, op een schuur, carport, fietsenstalling of op het huis. Veel gemeenten geven subsidie voor groendaken." },
    { v: "Kan ik bij jullie stage lopen?", a: "Ja. Als erkend leerbedrijf bieden we stageplekken op alle niveaus. Kijk op stagemarkt.nl of neem direct contact met ons op." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Zin in een tuin *om in te leven?*",
    tekst: "Vertel ons uw wensen. Wij denken mee en laten u in 3D zien wat er mogelijk is."
  },

  contact: {
    titel: "Vertel ons over *uw tuin*",
    tekst: "Bel ons, mail naar info@depaashoef.nl of stuur hieronder een bericht. Voor het inplannen van onderhoud kunt u ook mailen naar planning@depaashoef.nl.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Snoeien en hagen", "Waterpartij of vijver", "Groendak"],
    voorbeeld: "Bijvoorbeeld: kleine achtertuin opnieuw aanleggen, onderhoudsarm, met een zonnig terras"
  }
};

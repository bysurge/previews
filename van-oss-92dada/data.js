// Dakonderhoud van Oss (Rosmalen, regio Oss). Bron: dakonderhoudvanoss.com (8-12) + Google (4,9 / 43). Zie content.md.
// Foto's: eigen voor/na-foto's van hun site + Google-profiel. Geen stock.
window.SITE = {
  naam: "Dakonderhoud van Oss",
  kortNaam: "Dakonderhoud van Oss",
  plaats: "Oss",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in de regio Oss",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#122642", accent: "#3a86e0" },
  telefoon: "06 53 85 56 64",
  telefoonIntl: "31653855664",
  telBel: "+31653855664",
  email: "info@dakonderhoudvanoss.com",
  adres: ["Kattenbosch 71", "5243 SH Rosmalen"],
  kvk: "91556244",
  google: { score: "4,9", aantal: "43" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakonderhoud, dakrenovatie en reparatie van platte en pannendaken in de regio Oss en ver daarbuiten. 10 jaar garantie en 24/7 bereikbaar.",

  hero: {
    regels: ["Je dak weer", "jaren", "zorgeloos."],
    tekst: "Van plat dak en pannendak tot schoorsteen, goten en zinkwerk. Dakonderhoud van Oss renoveert en onderhoudt je dak vakkundig, met eerlijke prijzen en duidelijke afspraken.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "62% 50%",
    fotoAlt: "Twee dakdekkers van Dakonderhoud van Oss leggen nieuwe bitumen op een plat dak",
    donker: true,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "24/7 bereikbaar"]
  },

  marquee: ["Plat dak", "Bitumen", "Pannendaken", "Nokvorsten", "Schoorstenen", "Dakgoten", "Zinkwerk", "Coating", "Houtrot", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade? We zijn 24/7 bereikbaar.",
    tekst: "Een dakprobleem wacht niet tot maandag. Bel of app ons, dan komen we zo snel mogelijk kijken.",
    knop: "Bel 06 53 85 56 64"
  },

  intro: {
    kicker: "Dakonderhoud van Oss",
    tekst: "Een goed onderhouden dak beschermt je huis en gaat langer mee. Ons team van ervaren dakdekkers pakt alles aan, van een losse nokvorst tot een compleet nieuw dak. We luisteren eerst, adviseren eerlijk en communiceren helder tijdens de klus.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "43", tel: 43, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  voorNa: {
    titel: "Het verschil zie je meteen",
    tekst: "Echte klussen van ons, voor en na. Schuif om het verschil te zien.",
    items: [
      { naam: "Plat dak", voor: "img/platdak-voor.jpg", na: "img/platdak-na.jpg" },
      { naam: "Schoorsteen", voor: "img/schoorsteen-voor.jpg", na: "img/schoorsteen-na.jpg" },
      { naam: "Dakgoot", voor: "img/goot-voor.jpg", na: "img/goot-na.jpg" }
    ]
  },

  diensten: {
    titel: "Alles voor je dak",
    tekst: "Renovatie, reparatie en onderhoud. Altijd na een grondige inspectie, zodat je weet waar je aan toe bent.",
    items: [
      { naam: "Plat dak renovatie", foto: "img/platdak.jpg", pos: "50% 45%",
        tekst: "Geef je platte dak een tweede leven. Nieuwe bitumen dakbedekking beschermt tegen lekkages en slijtage, en waar nodig isoleren we meteen mee.",
        punten: ["Bitumen dakbedekking", "Reparatie of vernieuwing", "Isolatie mogelijk"] },
      { naam: "Pannendak renovatie", foto: "img/pannendak.jpg", pos: "60% 50%",
        tekst: "Beschadigde of verschoven pannen veroorzaken lekkages. Met een renovatie gaat je pannendak weer jaren mee en ziet je huis er beter uit.",
        punten: ["Pannen vervangen", "Volledige renovatie", "Kwaliteitsmaterialen"] },
      { naam: "Nokvorsten", foto: "img/nokvorst.jpg", pos: "50% 50%",
        tekst: "Losse of poreuze nokvorsten laten water door. We vernieuwen ze, zodat de nok weer waterdicht is.",
        punten: ["Opnieuw vastzetten", "Vernieuwen", "Waterdicht afgewerkt"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Een schoorsteen in slechte staat geeft lekkage en schade. We herstellen hem, zodat hij weer veilig en netjes is.",
        punten: ["Schoorsteenrenovatie", "Lood- en aansluitwerk", "Lekkage voorkomen"] },
      { naam: "Goten en coating", foto: "img/coating.jpg", pos: "50% 50%",
        tekst: "Goten voeren het regenwater af. We inspecteren en repareren ze, en met een coating gaan goot en dak langer mee.",
        punten: ["Goten repareren", "Coating", "Bladvangers"] },
      { naam: "Zinkwerk en houtrot", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken goten en daklijsten zijn duurzaam en mooi. Ook houtrot en schimmel pakken we aan, voordat er meer schade ontstaat.",
        punten: ["Zinken goten en daklijsten", "Houtrot herstellen", "Schimmel aanpakken"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Aan het werk",
    tekst: "Een greep uit onze klussen, van plat dak tot pannendak.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakbedekking op een plat dak", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Royal bitumen, strak gelegd", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Materiaal geleverd met de kraan", sub: "Pannendak", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Pannendak onder handen", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Plat dak naast een pannendak", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vanaf het eerste contact tot de oplevering.",
    foto: "img/inspectie.jpg", fotoPos: "50% 60%", fotoAlt: "Uitzicht vanaf een pannendak tijdens een dakinspectie",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail. Je krijgt binnen 24 uur reactie." },
      { naam: "Gratis dakinspectie", tekst: "We bekijken je dak grondig en vertellen eerlijk wat er nodig is." },
      { naam: "Offerte op maat", tekst: "Een duidelijke offerte, met eerlijke prijzen en vaste afspraken." },
      { naam: "Vakwerk met garantie", tekst: "Netjes uitgevoerd en opgeleverd, met 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De mannen werkten heel prettig en professioneel. Ze moesten regelmatig door ons huis, maar we hebben totaal geen last van ze gehad en ze lieten alles steeds netjes achter. … echte vakmannen!", naam: "Sophie D." },
      { tekst: "Dakrenovatie van woonhuis uit 1934 laten uitvoeren, nieuwe dakpannen, dakisolatie, renovatie van dakkapel, voegen en impregneren van schoorsteen en coating van goten. Snelle en goede communicatie. Komen afspraken goed na.", naam: "Erwin R." },
      { tekst: "Ze werken snel, netjes en professioneel. Alles werd duidelijk uitgelegd, er werd meegedacht en het resultaat is topkwaliteit. Echt vakmanschap voor een eerlijke prijs.", naam: "Max D." },
      { tekst: "Snel en netjes uitgevoerd met een prima team die vakkundig het dak weer van nieuwe pannen, daklatten folie hebben voorzien.", naam: "Huub H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Jouw dak, ons vakmanschap",
    tekst: [
      "Dakonderhoud van Oss is je vaste dakdekker in de regio Oss en ver daarbuiten. Ons team bestaat uit vakbekwame dakdekkers met jarenlange ervaring, van kleine reparaties tot grote dakrenovaties.",
      "We werken met hoogwaardige materialen en modern gereedschap, communiceren helder en houden ons aan de afspraken. En heb je een acuut probleem, dan zijn we 24/7 bereikbaar."
    ],
    foto: "img/over.jpg", fotoPos: "92% 50%", fotoAlt: "Dakdekker van Dakonderhoud van Oss op de nok van een pannendak",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. We komen vrijblijvend langs, bekijken je dak grondig en geven eerlijk advies over wat er nodig is." },
    { v: "Hoeveel garantie krijg ik?", a: "We geven 10 jaar garantie." },
    { v: "Wat als ik een lekkage heb?", a: "We zijn 24/7 bereikbaar. Bel of app ons, dan komen we zo snel mogelijk." },
    { v: "Hoe snel hoor ik iets na een aanvraag?", a: "Je krijgt binnen 24 uur reactie op je offerteaanvraag." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Benieuwd hoe je dak ervoor staat?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs, kijken eerlijk mee en je krijgt een offerte op maat."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er aan je dak speelt. Je krijgt binnen 24 uur reactie.",
    onderwerpen: ["Lekkage of spoed", "Plat dak", "Pannendak", "Nokvorsten", "Schoorsteen", "Goten of coating", "Zinkwerk", "Houtrot of schimmel", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de aanbouw lekt bij de dakrand",
    belofte: "Je krijgt binnen 24 uur reactie."
  }
};

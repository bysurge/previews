// Uitstekenddak (Sittard). Bron: uitstekenddak.nl + Google (4,9 / 87). Zie content.md.
// Alleen eigen werkfoto's (site + Google). Reviews op hun site zijn sjabloon-reviews -> alleen echte Google-reviews gebruikt.
window.SITE = {
  naam: "Uitstekend Dak",
  kortNaam: "Uitstekend Dak",
  plaats: "Sittard",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-foto.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#1a1f1c", accent: "#2f9e44" },
  telefoon: "06 14 73 00 52",
  telefoonIntl: "31614730052",
  email: "info@uitstekenddak.nl",
  adres: ["Bergerweg 61", "6135 KD Sittard"],
  google: { score: "4,9", aantal: "87" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App ons",
  voetTekst: "Professionele dakdekkers in Sittard en heel Limburg. Dakrenovatie, reparatie, bitumen, lood en schoorstenen.",

  hero: {
    regels: ["Uw dak in", "goede handen."],
    tekst: "Uitstekend Dak renoveert, repareert en onderhoudt daken in Sittard en heel Limburg. Vakwerk, duidelijke afspraken en geen verrassingen achteraf.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "40% 50%",
    donker: true,
    fotoAlt: "Nieuw zinken goot langs een pannendak, afgewerkt door Uitstekend Dak",
    punten: ["Ruim 30 jaar ervaring", "Gratis dakinspectie", "24/7 bereikbaar"]
  },

  marquee: ["Dakrenovatie", "Dakreparatie", "Bitumen daken", "Nokvorsten", "Loodwerk", "Schoorstenen", "Stormschade", "Dakgoten", "Vogelwering"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Onze spoedservice is 24/7 bereikbaar. Bel of app, en stuur gerust een foto van de schade mee.",
    knop: "Bel 06 14 73 00 52"
  },

  intro: {
    kicker: "Dé dakexpert van Limburg",
    tekst: "Een dak beschermt alles wat eronder ligt. Daarom kijken we eerst goed, geven we eerlijk advies over wat écht nodig is, en werken we met duurzame materialen. Van een losse nokvorst tot een compleet nieuw dak.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "87", label: "Google-reviews" },
      { getal: "30+ jaar", label: "Ervaring in dakwerk" },
      { getal: "24/7", label: "Bereikbaar bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Plat of hellend, klein herstel of complete renovatie. Altijd met een duidelijke offerte vooraf.",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak op leeftijd, lekt het vaker of wilt u beter isoleren? We vernieuwen pannen, herstellen de constructie en maken uw dak weer toekomstbestendig.",
        punten: ["Nieuwe dakpannen en panlatten", "Herstel dakconstructie", "Betere isolatie"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 60%",
        tekst: "Lekkages, losse dakpannen of scheuren in de dakbedekking: we sporen het probleem op en lossen het snel en blijvend op.",
        punten: ["Lekkages verhelpen", "Gebroken pannen vervangen", "Scheuren in dakbedekking"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Waterdicht, flexibel en goed te repareren. Met goed onderhoud gaat een bitumen dak 20 tot 30 jaar mee, voor woningen en bedrijfspanden.",
        punten: ["Nieuwe dakbedekking", "Platte daken en aanbouwen", "Woningen en bedrijfspanden"] },
      { naam: "Nokvorsten en lood", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Losse nokvorsten of versleten lood rond schoorsteen en dakkapel zijn vaak de bron van lekkage. We zetten alles weer stevig en waterdicht vast.",
        punten: ["Nokvorsten opnieuw vastzetten", "Loodreparaties", "Rond schoorsteen en dakkapel"] },
      { naam: "Schoorsteenreparatie", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Brokkelend voegwerk, losse stenen of lekkende loodslabben: we brengen uw schoorsteen weer in topconditie, voordat vorst de schade groter maakt.",
        punten: ["Voegwerk herstellen", "Loodslabben vernieuwen", "Inspectie en onderhoud"] },
      { naam: "Dakgoten en vogelwering", foto: "img/vogel.jpg", pos: "50% 50%",
        tekst: "Schone dakgoten voorkomen verstoppingen en waterschade. Met vogelwering onder de pannen houdt u vogels en vuil buiten.",
        punten: ["Dakgootreiniging", "Controle op lekkages", "Vogelwering plaatsen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk op de daken",
    tekst: "Een greep uit onze klussen in Sittard en de rest van Limburg.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe bitumen dakbedekking", sub: "Plat dak", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Pannendak en aanbouw", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Plat dak vernieuwd", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Schoorsteen gerestaureerd", sub: "Schoorsteenwerk", pos: "50% 45%" },
      { foto: "img/p5.jpg", label: "Dak van de uitbouw", sub: "Plat dak", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijke afspraken en een vakkundige uitvoering, zonder verrassingen achteraf.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuwe nokvorsten op een pannendak",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We komen langs en bekijken de staat van uw dak." },
      { naam: "Eerlijk advies en offerte", tekst: "U hoort wat echt nodig is, met een offerte op maat." },
      { naam: "Snelle uitvoering", tekst: "We werken netjes en efficiënt, met zo min mogelijk overlast." },
      { naam: "Garantie", tekst: "Op onze werkzaamheden krijgt u garantie, voor extra zekerheid." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Volledige renovatie van ons pannendak laten uitvoeren. Ondanks een aantal onverwachte zaken (waaronder een rotte balk in het dak) zijn we erg tevreden over de service. Er werd snel meegedacht en direct naar een goede oplossing gezocht.", naam: "Tim H." },
      { tekst: "Vanaf het eerste contact verliep alles duidelijk en professioneel… Het team werkte snel, nauwkeurig en liet alles netjes achter. Ook gaven ze eerlijk advies over wat écht nodig was.", naam: "Jana M." },
      { tekst: "UitstekendDak heeft voor mijn bedrijf een nieuw dak geplaatst en ik ben enorm tevreden over het resultaat. Ze werken zeer zorgvuldig en bespreken alles van A tot Z, zodat je precies weet waar je aan toe bent.", naam: "Said F." },
      { tekst: "De dakdekkers werken snel, netjes en met zichtbaar vakmanschap. Het nieuwe dak ziet er top uit en alles werd keurig opgeruimd achtergelaten.", naam: "Jan" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap uit Sittard",
    tekst: [
      "Uitstekend Dak is een dakdekkersbedrijf uit Sittard met meer dan 30 jaar ervaring in dakwerken. Ons team van ervaren dakdekkers doet alles: van een spoedreparatie na een storm tot een complete dakrenovatie.",
      "We luisteren naar uw wensen, geven eerlijk advies en werken met hoogwaardige materialen. Geen verrassingen achteraf, maar duidelijke afspraken en een dak waar u weer jaren tegenaan kunt."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Spandoek van Uitstekend Dak op de steiger bij een klus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Dakspecialist in heel Limburg",
    tekst: "We werken in een straal van ongeveer 50 kilometer rond Sittard. Woont u daarbuiten? Neem gerust contact op.",
    plaatsen: ["Sittard", "Geleen", "Echt", "Maastricht", "Heerlen", "Kerkrade", "Landgraaf", "Roermond", "Weert", "Venlo"]
  },

  faq: [
    { v: "Hoe vaak moet ik mijn dak laten inspecteren?", a: "We raden aan om uw dak minstens één keer per jaar te laten inspecteren, en zeker na zware stormen of extreem weer." },
    { v: "Wanneer is een dakrenovatie nodig?", a: "Als uw dak ouder is dan 20 jaar, er regelmatig lekkages zijn of er structurele schade zichtbaar is. Ook als u energie wilt besparen met betere isolatie, is renoveren een goede investering." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Gemiddeld 20 tot 30 jaar, afhankelijk van de aanleg en het onderhoud. Regelmatig onderhoud verlengt de levensduur flink." },
    { v: "Geven jullie garantie?", a: "Ja, we geven standaard garantie op onze dakwerkzaamheden. De duur hangt af van de gekozen oplossing en materialen." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie aan. We kijken goed, en zeggen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook.",
    onderwerpen: ["Dakrenovatie", "Dakreparatie / lekkage", "Bitumen dak", "Nokvorsten of lood", "Schoorsteen", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de dakrand, ongeveer 15 m²",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

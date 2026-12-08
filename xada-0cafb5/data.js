// Xada Dakwerken (Nijmegen). Bron: xada-dakwerken.nl + Google (5,0 / 175, dakdekkers/google/xada.json). Zie content.md.
// Alle foto's zijn eigen foto's van hun site en Google-profiel, geen stock.
window.SITE = {
  naam: "Xada Dakwerken",
  kortNaam: "Xada Dakwerken",
  plaats: "Nijmegen",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoWit: "img/logo-wit.png",
  logoHoogte: 30,
  kleuren: { brand: "#16304d", accent: "#1d8bd1" },
  telefoon: "06 46 58 61 56",
  telefoonIntl: "31646586156",
  email: "info@xada-dakwerken.nl",
  adres: ["Zwanenveld 3025", "6538 ZV Nijmegen"],
  kvk: "68984723",
  google: { score: "5,0", aantal: "175" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App Dave",
  voetTekst: "Specialist in platte en hellende daken: bitumen, PVC, EPDM en groendaken. Ruim 20 jaar ervaring, 10 jaar garantie, vanuit Nijmegen.",

  hero: {
    regels: ["Een dak dat", "gewoon", "waterdicht blijft."],
    tekst: "Bitumen, PVC, EPDM en groendaken voor woningen en bedrijven in Nijmegen en omgeving. Vaste prijs vooraf, 10 jaar garantie achteraf.",
    foto: "img/hero.jpg", fotoPos: "40% 45%", fotoPosMobiel: "42% 50%",
    donker: true,
    fotoAlt: "Dakdekker van Xada Dakwerken brandt een dakgoot af met bitumen",
    punten: ["10 jaar garantie", "Vaste prijs vooraf", "24/7 spoedservice"]
  },

  marquee: ["Bitumen", "PVC", "EPDM", "Groendaken", "Dakrenovatie", "Dakonderhoud", "Lekkage", "Dakisolatie", "Timmerwerk"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Onze spoedservice is 24 uur per dag, 7 dagen per week bereikbaar. We komen zo snel mogelijk.",
    knop: "Bel 06 46 58 61 56"
  },

  intro: {
    kicker: "Xada Dakwerken",
    tekst: "Ruim 20 jaar ervaring met platte en hellende daken. We werken met duurzame materialen, spreken vooraf een vaste prijs af en laten uw dak en tuin netjes achter. Voor particulieren én bedrijven.",
    stats: [
      { getal: "20+", label: "Jaar ervaring in het vak" },
      { getal: "10", label: "Jaar garantie op ons werk" },
      { getal: "5,0", label: "Op Google, 175 reviews" },
      { getal: "24/7", label: "Spoedservice bij lekkage" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Van een nieuw bitumen dak op de aanbouw tot een complete renovatie met isolatie. U krijgt eerlijk advies en een heldere offerte met vaste prijs.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "50% 60%",
        tekst: "Een van de meest gebruikte materialen voor platte en licht hellende daken: duurzaam, waterdicht en bestand tegen elk weer. Voor woningen en bedrijfspanden.",
        punten: ["Platte en hellende daken", "Materialen van hoge kwaliteit", "10 jaar garantie"] },
      { naam: "EPDM en PVC", foto: "img/epdm.jpg", pos: "50% 50%",
        tekst: "EPDM is flexibel rubber dat ruim 50 jaar mee kan. PVC is uv-bestendig, onderhoudsvriendelijk en volledig recyclebaar. We adviseren wat het best bij uw dak past.",
        punten: ["Lange levensduur", "Weinig onderhoud", "Ook groendaken"] },
      { naam: "Dakrenovatie en isolatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "We halen de oude dakbedekking eraf, brengen nieuwe isolatie en waterdichting aan, en verzorgen het timmerwerk eromheen. Een dak dat weer jaren meekan.",
        punten: ["Van oud naar nieuw", "Lagere energiekosten", "Inclusief timmerwerk"] },
      { naam: "Onderhoud en reparatie", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Lekkage of stormschade? We zoeken de oorzaak en lossen die blijvend op. Met periodiek onderhoud voorkomt u dure reparaties later.",
        punten: ["Snel ter plaatse", "Oorzaak eerst", "Inspectie en reiniging"] }
    ],
    meer: [
      { naam: "Groendaken", tekst: "Duurzaam, isolerend en goed voor het milieu. We leggen de waterdichte basis en het groendak erop." },
      { naam: "24/7 spoedservice", tekst: "Bij acute lekkage of stormschade staan we dag en nacht klaar, ook in het weekend." },
      { naam: "Timmerwerk", tekst: "Dakconstructies, betimmeringen en houtwerk rondom het dak, in één keer meegenomen." },
      { naam: "Zakelijk", tekst: "Bedrijfspanden en grotere platte daken: dezelfde zorg, dezelfde garantie." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Strak afgewerkt, netjes opgeruimd",
    tekst: "Een greep uit de daken die we de afgelopen tijd hebben gelegd in Nijmegen en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak", sub: "Met uitzicht op de tuin", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Bitumen dakbedekking", sub: "Strak tot in de hoeken", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Platte daken", sub: "Meerdere woningen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Dakrenovatie", sub: "Oude bedekking eraf, nieuw erop", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Plat dak in uitvoering", sub: "Nieuwe ondergrond", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "In 4 stappen naar een goed dak",
    tekst: "Duidelijk vooraf, vakkundig uitgevoerd.",
    foto: "img/bus.jpg", fotoPos: "50% 60%", fotoAlt: "De bus van Xada Dakwerken",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail ons voor een vrijblijvende offerte of dakinspectie." },
      { naam: "Inspectie", tekst: "We komen langs en bekijken uw dak grondig." },
      { naam: "Offerte met vaste prijs", tekst: "U krijgt een heldere offerte. Prijs is prijs, geen verrassingen achteraf." },
      { naam: "Uitvoering", tekst: "We leggen het dak, ruimen alles op en u krijgt 10 jaar garantie." }
    ]
  },

  garantie: {
    kicker: "Zekerheid", navNaam: "Garantie",
    titel: "Waar u op kunt rekenen",
    tekst: "We zijn pas klaar als u tevreden bent. Daarom staan we op papier voor ons werk.",
    lijst: {
      titel: "Onze beloftes",
      punten: ["100% tevredenheidsgarantie: niet tevreden, dan lossen we het op", "100% waterdichtheidsgarantie", "Prijs = prijs: vaste prijs vooraf", "10 jaar garantie op al ons werk"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Donderdagavond kwamen we er ineens achter dat we een lekkage hadden. … Vrijdagochtend kwam hij al langs en heeft hij de lekkage direct verholpen. Fijn om iemand te hebben die zijn afspraken nakomt, duidelijk communiceert en snel handelt.", naam: "Cheylene" },
      { tekst: "Tijdens de uitvoering werkten Dave en zijn collega netjes, professioneel en vakkundig. … Het eindresultaat mag er absoluut zijn: een strak afgewerkt dak waar we de komende jaren weer met vertrouwen op kunnen rekenen.", naam: "Richard van O." },
      { tekst: "Hebben bij ons het dak van de overkapping gedaan en we zijn erg tevreden. Super netjes gedaan, echt vakmensen. Ook snelle en duidelijke communicatie, laten geen rommel achter.", naam: "Floor B." },
      { tekst: "Voor een goede prijs kwalitatief prima werk is tegenwoordig een uitzondering. Bij Xada dakwerken is dit echt het geval, tevens snel contact en komt afspraken na.", naam: "Marcel V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap met passie",
    rol: "Xada Dakwerken, Nijmegen",
    tekst: [
      "Xada Dakwerken is gespecialiseerd in platte en hellende bitumen daken en dakconstructies. Met ruim 20 jaar ervaring in het vak werken we met professionele en duurzame materialen.",
      "Sinds 2017 zijn we een vertrouwd adres voor particulieren en bedrijven in de regio Nijmegen. Onder leiding van eigenaar D. Bartels staan kwaliteit en tevreden klanten altijd voorop."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker van Xada Dakwerken aan het werk op een plat dak",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Nijmegen en omgeving",
    tekst: "Vanuit Nijmegen werken we dagelijks in de regio. Project buiten ons werkgebied? Neem gerust contact op, we denken graag mee.",
    plaatsen: ["Nijmegen", "Wijchen", "Beuningen", "Malden", "Berg en Dal", "Regio Gelderland"]
  },

  faq: [
    { v: "Wat kost een nieuw plat dak?", a: "Dat hangt af van de grootte, het materiaal en de staat van de ondergrond. Na een inspectie krijgt u een heldere offerte met een vaste prijs: prijs is prijs." },
    { v: "Welk materiaal past bij mijn dak?", a: "Bitumen, EPDM en PVC hebben elk hun voordelen. We kijken naar uw dak en adviseren wat het langst meegaat voor uw situatie." },
    { v: "Hoeveel garantie krijg ik?", a: "10 jaar garantie op al ons uitgevoerde werk, plus een waterdichtheids- en tevredenheidsgarantie." },
    { v: "Kunnen jullie snel komen bij lekkage?", a: "Ja, onze spoedservice is 24/7 bereikbaar. Bel 06 46 58 61 56 en we komen zo snel mogelijk." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 08:00 tot 17:00, zaterdag op afspraak. Voor spoed 24/7." }
  ],

  band: {
    foto: "img/hero-breed.jpg", fotoPos: "50% 55%",
    titel: "Uw dak, onze zorg.",
    tekst: "Vraag een gratis dakinspectie of vrijblijvende offerte aan. Stuur gerust een foto via WhatsApp."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook.",
    onderwerpen: ["Nieuw plat dak", "Lekkage / reparatie", "Dakrenovatie", "Dakonderhoud", "Groendak", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 20 m², bitumen is aan vervanging toe",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

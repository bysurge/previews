// Van Dommelen Dakbedekking (Tilburg). Bron: vandommelendakbedekking.nl (8-12) + Google (4,8 / 44). Zie content.md.
// Foto's: eigen projectfoto's van hun site + Google-profiel. Geen stock. Logo van zwarte achtergrond vrijgemaakt.
window.SITE = {
  naam: "Van Dommelen Dakbedekking",
  kortNaam: "Van Dommelen",
  plaats: "Tilburg",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Tilburg en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#17191c", accent: "#c8262b" },
  telefoon: "06 22 92 82 47",
  telefoonIntl: "31622928247",
  telBel: "+31622928247",
  email: "info@vandommelendakbedekking.nl",
  adres: ["Spaubeekstraat 95-29", "5035 JV Tilburg"],
  google: { score: "4,8", aantal: "44" },
  navCta: "Vrijblijvende offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Sinds 2010 specialist in platte en hellende daken, gespecialiseerd in kunststof daken (EPDM). Tilburg en omgeving, 24 uur service bij lekkage.",

  hero: {
    regels: ["Een dak dat", "decennia", "droog blijft."],
    tekst: "Van Dommelen Dakbedekking is sinds 2010 de allround specialist voor platte en hellende daken in Tilburg, met kunststof daken (EPDM) als specialiteit.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoMobiel: "img/hero-mobiel.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Strak gelegd kunststof plat dak onder een blauwe lucht",
    donker: true,
    punten: ["Sinds 2010", "Standaard 10 jaar garantie", "24 uur service bij lekkage"]
  },

  marquee: ["Kunststof daken", "EPDM", "TPO", "Platte daken", "Hellende daken", "Dakrenovatie", "Lekkage", "Dakonderhoud", "Dakgoten", "Zonnepanelen"],

  spoed: {
    titel: "Lekkage of stormschade? 24 uur per dag paraat.",
    tekst: "Lekkages zijn vaak lastig op te sporen. Wij vinden de oorzaak en lossen het op, ook bij storm, harde wind en regen.",
    knop: "Bel 06 22 92 82 47"
  },

  intro: {
    kicker: "Van Dommelen Dakbedekking",
    tekst: "Perfecte dichtheid, goede isolatie en goed onderhoud: daarmee gaat een dak lang mee. We werken met deskundig personeel en zijn niet gebonden aan leveranciers, dus we kiezen per project het materiaal dat het beste past.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "44", tel: 44, label: "Google-reviews" },
      { getal: "2010", label: "Actief sinds" },
      { getal: "10 jaar", label: "Standaard garantie" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor woningen en bedrijfspanden, nieuwbouw, renovatie en onderhoud. We adviseren graag over de beste oplossing voor uw dak en budget.",
    items: [
      { naam: "Kunststof dakbedekking", foto: "img/kunststof.jpg", pos: "50% 50%",
        tekst: "Onze specialiteit. EPDM en andere kunststof dakbedekking is flexibel, bestand tegen UV en extreme temperaturen en gaat ruim 25 jaar mee.",
        punten: ["EPDM en TPO", "Vaak naadloos aangebracht", "Onderhoudsarm"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak aan vervanging toe? We renoveren het complete dak, zodat het weer helemaal in orde is. We komen graag eerst kijken.",
        punten: ["Platte en hellende daken", "Inclusief isolatie", "Advies op maat"] },
      { naam: "Lekkage en reparatie", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Wacht niet te lang bij schade: een kleine breuk wordt snel een grote lekkage. We sporen de oorzaak op en verhelpen het blijvend.",
        punten: ["Lekkage opsporen", "Noodreparaties", "24 uur service"] },
      { naam: "Onderhoud en inspectie", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Met een tijdige inspectie voorkomt u onverwachte kosten. Kies voor een onderhoudscontract met jaarlijkse inspectie en schoonmaak.",
        punten: ["Dakinspectie", "Onderhoudscontract", "Jaarlijkse schoonmaak"] },
      { naam: "Dakgoten", foto: "img/dakgoten.jpg", pos: "50% 50%",
        tekst: "Door uw dakgoot tijdig te laten reinigen en inspecteren voorkomt u lekkages. We reinigen, onderhouden en vervangen alle soorten goten.",
        punten: ["Reinigen", "Onderhouden", "Vervangen"] },
      { naam: "Zonnepanelen", foto: "img/zonnepanelen.jpg", pos: "50% 50%",
        tekst: "Ook voor zonnepanelen op uw dak kunt u bij ons terecht. Met een goede dakbedekking eronder liggen ze er jaren zorgeloos op.",
        punten: ["Op uw dak", "Goede ondergrond", "Advies op maat"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken waar we trots op zijn",
    tekst: "Van woonhuis tot bedrijfspand: een greep uit onze projecten.",
    items: [
      { foto: "img/p1.jpg", label: "Kunststof dak midden in de stad", sub: "Bedrijfspand", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Groot plat dak in uitvoering", sub: "Kunststof", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Nieuwe dakbedekking op een lang plat dak", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Grinddak", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Strak afgewerkte dakranden", sub: "Kunststof", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, van de eerste inspectie tot de oplevering.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Isolatie op een plat dak tijdens het werk",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. We reageren snel." },
      { naam: "Inspectie", tekst: "We komen langs en bekijken hoe uw dak er echt voor staat." },
      { naam: "Offerte", tekst: "Een vrijblijvende offerte met het materiaal dat het beste past." },
      { naam: "Vakwerk met garantie", tekst: "Netjes gelegd en opgeruimd, standaard met 10 jaar garantie." }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "Zekerheid op uw dak",
    tekst: "Op onze daken geven we standaard 10 jaar garantie. Daarnaast werken we met dakgarantie, waarbij een onafhankelijke instantie de kwaliteit van de producten en het leggen van het dak controleert.",
    lijst: {
      titel: "Daarbij kunt u rekenen op",
      punten: ["Standaard 10 jaar garantie", "Onafhankelijke controle via dakgarantie", "Hulp bij verzekeringszaken", "Onderhoudscontract mogelijk"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ons kunststof dak van 150 m2 is compleet gerenoveerd. Alle problemen en verborgen gebreken die andere dakdekkers hadden veroorzaakt zijn opgelost. Zeer tevreden!", naam: "Lineke" },
      { tekst: "Uitzonderlijk mooi dak geplaatst door van Dommelen, correcte prijsopgave met duidelijke afspraken over eventuele meerwerk kosten. … Heb het adres al doorgespeeld aan mijn buren!!", naam: "Gerard" },
      { tekst: "Van Dommelen is een zeer professioneel en betrouwbaar bedrijf. Echte vakmannen. Ze hebben een keurig PVC-dak gelegd en lekkage verholpen. Goede prijs/kwaliteit.", naam: "Annerieke K." },
      { tekst: "Prima werk geleverd complete dakrenovatie isolatie en bitumenlaag en grind daktrim en mooie zinken regenpijpen … goede communicatie en komen controleren of het dak niet lekt en alles naar wens is.", naam: "Ad V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekkersbedrijf uit Tilburg",
    tekst: [
      "Van Dommelen Dakbedekking is sinds 2010 allround specialist in platte en hellende daken, met kunststof daken als specialiteit. Service en kwaliteit staan bij ons voorop.",
      "We zijn niet gebonden aan leveranciers en kiezen per project het beste materiaal: kunststof, EPDM, TPO, Universal, brandrol of dakpannen. En heeft u schade, dan regelen we het ook met uw verzekeraar."
    ],
    foto: "img/over.jpg", fotoPos: "40% 50%", fotoAlt: "Spandoek van Van Dommelen Dakbedekking aan de dakrand van een project",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Waarom een kunststof dak?", a: "Een standaard bitumen dak gaat vaak niet langer dan 15 jaar mee. Een kunststof dak gaat ruim 25 jaar mee, blijft waterdicht en is bovendien betaalbaar." },
    { v: "Hoeveel garantie krijg ik?", a: "Standaard 10 jaar garantie op daken. Daarnaast werken we met dakgarantie met onafhankelijke controle." },
    { v: "Kan ik bellen bij een lekkage?", a: "Ja. Bij stormschade, harde wind en regen staan we 24 uur paraat. Bel 06 22 92 82 47." },
    { v: "Helpen jullie met de verzekering?", a: "Ja. In overleg met de verzekeraar kijken we wat vergoed wordt en regelen we dat samen met u." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een dak dat weer jaren meegaat?",
    tekst: "Vraag een vrijblijvende offerte aan. We komen langs, kijken mee en adviseren eerlijk."
  },

  contact: {
    titel: "Vrijblijvende offerte",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Lekkage of spoed", "Kunststof / EPDM-dak", "Dakrenovatie", "Dakreparatie", "Onderhoud of inspectie", "Dakgoten", "Zonnepanelen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt, ongeveer 20 m2",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

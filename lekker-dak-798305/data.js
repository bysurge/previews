// Lekker Dakdekker (Aalsmeer). Bron: lekkerdakdekker.nl (8-12) + Google (5,0 / 264, dakdekkers/google/lekker-dak.json). Zie content.md.
// Alleen eigen foto's (site + Google-profiel), geen stock.
window.SITE = {
  naam: "Lekker Dakdekker",
  plaats: "Aalsmeer",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Aalsmeer, Amstelveen en Amsterdam",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#1d1b1b", accent: "#d0262d" },
  telefoon: "06 12 87 99 42",
  telefoonIntl: "31612879942",
  telBel: "+31612879942",
  email: "lekkerdakdekker@gmail.com",
  adres: ["Burgemeester Hoffscholteweg 5-016", "1431 DN Aalsmeer"],
  kvk: "84656646",
  google: { score: "5,0", aantal: "264" },
  navCta: "Gratis offerte",
  ctaTekst: "Gratis dakofferte",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Aalsmeer voor dakrenovatie, platte daken, daklekkage en spoedreparaties. Actief in Aalsmeer, Amstelveen, Amsterdam, Haarlem en omgeving.",

  hero: {
    regels: ["Lek dak?", "Wij zijn", "onderweg."],
    tekst: "Van een lekkend plat dak tot een compleet nieuw pannendak. Netjes gedaan, duidelijk uitgelegd, en bij lekkage snel ter plaatse.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Dakdekkers van Lekker Dakdekker leggen nieuwe panlatten op een pannendak",
    donker: true,
    punten: ["Gratis dakinspectie", "Spoedservice bij lekkage", "Meer dan 12 jaar ervaring"]
  },

  marquee: ["Dakrenovatie", "Platte daken", "Bitumen", "EPDM", "Dakpannen", "Daklekkage", "Schoorstenen", "Lood- en zinkwerk", "Dakisolatie", "FAKRO-dakramen"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bel of app ons direct. Bij acute dakschade staan we 24/7 klaar en komen we zo snel mogelijk langs.",
    knop: "Bel 06 12 87 99 42"
  },

  intro: {
    kicker: "Over Lekker Dakdekker",
    tekst: "Een goed dak is meer dan een laag bitumen of een rij pannen. We kijken naar het hele dak: onderconstructie, isolatie, afvoer, ventilatie en aansluitingen. Zo lossen we het in één keer goed op.",
    stats: [
      { getal: "5,0", label: "Uit 264 Google-reviews" },
      { getal: "12+", label: "Jaar ervaring als dakdekker" },
      { getal: "24/7", label: "Spoedhulp bij lekkage" },
      { getal: "400+", label: "Foto's van ons werk online" }
    ]
  },

  keurmerkenTitel: "Officieel partner",
  keurmerken: [
    { naam: "FAKRO", sub: "Gecertificeerde dakraam-installateurs", logo: "img/fakro.png" }
  ],

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Platte daken en pannendaken, van een snelle reparatie tot een complete renovatie.",
    knop: "Gratis offerte",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Poreuze of verschoven pannen, of een dak dat steeds weer lekt? We vernieuwen het dak compleet, en controleren meteen panlatten, nokvorsten, loodwerk en ventilatie.",
        punten: ["Pannendaken en schuine daken", "Nieuwe isolatie mogelijk", "Uitvoering met garantie"] },
      { naam: "Platte daken", foto: "img/plat-dak.jpg", pos: "50% 50%",
        tekst: "Bitumen en EPDM (Resitrix), inclusief isolatie, dakranden, afvoeren en dakdetails. Voor de aanbouw, de garage of het hele huis.",
        punten: ["Bitumen en EPDM", "Dakranden en afvoeren", "Lichtkoepels en luiken"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "We sporen de oorzaak op en maken het dak weer waterdicht. Met foto's laten we zien wat er aan de hand was en wat we gedaan hebben.",
        punten: ["Gratis inspectie", "Eerlijk advies", "Spoedservice bij nood"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 45%",
        tekst: "Nieuw lood, nieuwe voegen, een beschermende coating bovenop en impregneren. Of de schoorsteen er netjes af, als hij niet meer nodig is.",
        punten: ["Lood vervangen", "Voegen herstellen", "Impregneren"] },
      { naam: "Dakramen en lichtkoepels", foto: "img/lichtkoepel.jpg", pos: "50% 50%",
        tekst: "Als officieel FAKRO-partner plaatsen en vervangen we dakramen, waterdicht en goed geïsoleerd. Ook lichtkoepels in het platte dak.",
        punten: ["FAKRO-partner", "Waterdichte montage", "Ook lichtkoepels"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 40%",
        tekst: "We controleren pannen, dakbedekking, goten, afvoeren en aansluitingen. Zo vangen we kleine problemen op voordat het grote worden.",
        punten: ["Gratis en vrijblijvend", "Heldere uitleg", "Duidelijke prijsinschatting"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Een warmer huis en een lagere energierekening, voor platte en schuine daken." },
      { naam: "Lood- en zinkwerk", tekst: "Afdichtingen rond schoorstenen, dakkapellen en goten, nauwkeurig en duurzaam." },
      { naam: "Nokvorsten", tekst: "Losse of gebroken nokvorsten vervangen en weer stormvast vastzetten." },
      { naam: "Trespa", tekst: "Onderhoudsarme Trespa-afwerking voor dakkapellen, boeidelen en gevels." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit ons werk, van pannendak tot plat dak.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw pannendak", sub: "Den Haag", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Plat dak met lichtkoepels", sub: "Bitumen" },
      { foto: "img/p3.jpg", label: "Nieuwe dakbedekking", sub: "Hellend dak" },
      { foto: "img/p4.jpg", label: "Pannen leggen", sub: "Dakrenovatie" },
      { foto: "img/p6.jpg", label: "Groot plat dak", sub: "Dakrenovatie" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Van dakinspectie tot een waterdicht dak.",
    foto: "img/band.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuwe folie en panlatten op een pannendak",
    stappen: [
      { naam: "Inspectie", tekst: "We komen kijken en controleren pannen, dakbedekking, afvoeren, goten en aansluitingen." },
      { naam: "Advies", tekst: "U hoort eerlijk of repareren genoeg is, of dat gedeeltelijk of helemaal vernieuwen beter is." },
      { naam: "Offerte", tekst: "We maken het werk concreet, inclusief materiaalkeuze. Gratis en vrijblijvend." },
      { naam: "Uitvoering", tekst: "Netjes, veilig en met aandacht voor elke aansluiting. Na afloop ruimen we alles op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ze hebben eerst (kosteloos en notabene op een zondagochtend) de lekkage tijdelijk verholpen voordat de renovatie van start ging. Geweldige service.", naam: "Milton W." },
      { tekst: "Wat ik vooral prettig vond, was dat hij alles duidelijk uitlegde en met foto's liet zien wat er aan de hand was. Dit gaf mij een eerlijk en betrouwbaar gevoel.", naam: "Bryan" },
      { tekst: "Alles is top verzorgd, van communicatie tot klantvriendelijkheid en kwaliteit. … Daarnaast werken ze netjes, snel en houden ze je op de hoogte tijdens de werkzaamheden dmv foto's en video's.", naam: "Mattijs" },
      { tekst: "Om 09:00 stonden twee vrolijke heren op de stoep en zijn ze aan de slag gegaan. Nadat de werkzaamheden waren gedaan hebben ze alles weer keurig opgeruimd.", naam: "Alyssa te R." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Dakdekker uit Aalsmeer",
    rol: "Lekker Dakdekker, Aalsmeer",
    tekst: [
      "Lekker Dakdekker is een dakdekkersbedrijf uit Aalsmeer, met meer dan 12 jaar ervaring in dakbedekking, dakisolatie en renovatie. Met een team van meerdere dakdekkers pakken we kleine reparaties én complete renovaties aan.",
      "Heldere communicatie vinden we de basis: u weet vooraf wat er gebeurt en wat het kost. En we spreken uw taal: Nederlands, Engels en Pools."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van Lekker Dakdekker aan het werk op een plat dak",
    knop: "App ons"
  },

  werkgebied: {
    titel: "Aalsmeer en omgeving",
    tekst: "Vanuit Aalsmeer werken we in heel de regio. Staat uw plaats er niet bij? Grote kans dat we u ook kunnen helpen.",
    plaatsen: ["Aalsmeer", "Kudelstaart", "Amstelveen", "Amsterdam", "Hoofddorp", "Nieuw-Vennep", "Haarlem", "Uithoorn", "De Kwakel", "Mijdrecht", "Hillegom", "Rijsenhout"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. We komen kijken, zoeken de oorzaak van het probleem en geven eerlijk advies. Daarna krijgt u een vrijblijvende offerte." },
    { v: "Wat als mijn dak nu lekt?", a: "Bel of app ons direct. Bij acute dakschade staan we 24/7 klaar en komen we zo snel mogelijk langs." },
    { v: "Doen jullie platte daken én pannendaken?", a: "Ja. Bitumen en EPDM op platte daken, en dakpannen, nokvorsten, lood en zink op schuine daken." },
    { v: "Kan ik een foto van mijn dak sturen?", a: "Graag. Stuur via WhatsApp een paar foto's, dan kijken we meteen mee." },
    { v: "In welke talen kan ik terecht?", a: "In het Nederlands, Engels en Pools." }
  ],

  band: {
    foto: "img/p4.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie aan. U krijgt eerlijk advies en een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een gratis dakofferte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Daklekkage", "Dakrenovatie", "Plat dak", "Schoorsteen", "Dakraam of lichtkoepel", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de lichtkoepel, ongeveer 20 m²",
    belofte: "We nemen snel contact met u op."
  }
};

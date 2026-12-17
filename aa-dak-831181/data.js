// AA-Dak B.V., Den Dungen. Bron: aa-dak.nl (17-12) + Google (4,0 uit 25; score bewust niet getoond, onder 4,5). Zie content.md.
// Eigen foto's van hun site. Voornaam: Dennis (Dennis van der Aa, directeur, op hun over-ons-pagina).
// Bellen: 073 594 3680 (geen 06 / WhatsApp). E-mail: info@aa-dak.nl
window.SITE = {
  naam: "AA-Dak B.V.",
  kortNaam: "AA-Dak",
  plaats: "Den Dungen",
  vak: "Dakdekker",
  titelExtra: "Pannendaken en leipannen in heel Nederland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 38,
  kleuren: { brand: "#0d1b4c", accent: "#e8821a" },
  telefoon: "073 594 3680",
  telBel: "+31735943680",
  whatsapp: false,
  email: "info@aa-dak.nl",
  adres: ["Litserstraat 66", "5275 BX Den Dungen"],
  kvk: "17156436",
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  voetTekst: "Dé hellend dak specialist uit Den Dungen: dakpannen en leipannen in nieuwbouw en renovatie, met zink- en loodwerk, isolatie en steiger uit één hand.",

  hero: {
    regels: ["Onze ervaring,", "uw zekerheid."],
    tekst: "AA-Dak is dé specialist in hellende daken. Dakpannen en leipannen in nieuwbouw en renovatie, voor particulieren en bedrijven. Als wij klaar zijn, heeft u geen omkijken meer naar uw dak.",
    foto: "img/hero.jpg", fotoPos: "50% 38%",
    fotoMobiel: "img/hero-mobiel.jpg",
    fotoPosMobiel: "50% 50%",
    fotoAlt: "Zwart pannendak met dakkapel op een baksteen woning",
    donker: true,
    punten: ["Sinds 2003", "Heel Nederland en België", "Alles uit één hand"]
  },

  marquee: ["Dakpannen", "Leipannen", "Nieuwbouw", "Renovatie", "Zinkwerk", "Loodwerk", "Dakisolatie", "Dakkapellen", "Nokvorsten", "Kapconstructies"],

  intro: {
    kicker: "Hellend dak specialist · Den Dungen",
    tekst: "Onze focus ligt op de pannenbedekking van daken, maar we denken graag mee in het totaalplaatje: van de onderconstructie tot de afwerking rondom het dak. Zo hoeft u maar met één partij te praten.",
    stats: [
      { getal: "2003", label: "Opgericht in Den Dungen" },
      { getal: "NL + BE", label: "Werkgebied" },
      { getal: "1 partij", label: "Dak, zink, lood en isolatie" }
    ]
  },

  diensten: {
    titel: "Dakpannen, leipannen en alles eromheen",
    tekst: "Van een volledige dakrenovatie tot het vervangen van de nok of een paar kapotte pannen. We denken mee over de juiste materialen en verwerking.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuwbouw en renovatie", foto: "img/woning.jpg", pos: "50% 40%",
        tekst: "Dakpannen en constructies voor nieuwbouw en renovatie. Bij renovatie verwijderen we ook de oude pannen, leveren we zo nodig isolatieplaten en zetten we de steiger.",
        punten: ["Oude pannen afgevoerd", "Steiger inbegrepen", "Ook gedeeltelijk dak"] },
      { naam: "Leipannen", foto: "img/leipannen.jpg", pos: "50% 40%",
        tekst: "Daken met leipannen zijn een specialistische tak van sport. Dankzij onze jarenlange ervaring krijgt een villadak, inclusief dakkapellen en kilkepers, een bijzondere uitstraling.",
        punten: ["Speciale hulpstukken", "Dakkapellen en kilkepers", "Fraai totaalbeeld"] },
      { naam: "Zink- en loodwerk", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Samen met gerenommeerde loodgietersbedrijven doen we het complete zinkwerk van je dak: goten, verholen goten en kilgoten.",
        punten: ["Goten vervangen", "Verholen goten", "Kilgoten"] },
      { naam: "Isolatie en onderconstructie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Dakplaten, prefab kapconstructies en isolatie-dakplaten bij renovatie. Een goed geïsoleerd dak scheelt in de stookkosten.",
        punten: ["Isolatie-dakplaten", "Prefab kapconstructies", "Timmerwerk rondom het dak"] },
      { naam: "Reparatie en hergebruik", foto: "img/oudepannen.jpg", pos: "50% 50%",
        tekst: "Alleen de nok vervangen of kapotte pannen herstellen kan ook. En de oude pannen zijn in veel gevallen nog goed genoeg om opnieuw te gebruiken.",
        punten: ["Nok vervangen", "Kapotte pannen vervangen", "Pannen hergebruiken"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Een greep uit ons werk",
    tekst: "Van villa's en woonblokken tot een museum: dakwerk met oog voor detail.",
    items: [
      { foto: "img/kleur.jpg", label: "Pannendak met kleurenmix", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/museum.jpg", label: "Renovatie Scheepvaartmuseum, Amsterdam", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/drone.jpg", label: "Dak van een villa, van bovenaf", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/woonblok.jpg", label: "Renovatie woonblok", sub: "Dakpannen", pos: "50% 50%" },
      { foto: "img/nieuwbouw.jpg", label: "Nieuw dak, landhuis met garage", sub: "Nieuwbouw", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Waarom AA-Dak", navNaam: "Waarom wij",
    titel: "Een perfect eindresultaat, zonder omkijken",
    tekst: "Wij blijven achter onze producten en diensten staan en zorgen er elke keer voor dat iedere klant tevreden is. Een goed eindresultaat begint met een goede voorbereiding en het juiste advies.",
    jaren: [
      { jaar: "Sinds 2003", tekst: "Dakdekkersbedrijf in Den Dungen" },
      { jaar: "NL en BE", tekst: "Werkgebied: Nederland en België" }
    ],
    lijst: {
      titel: "Waarom AA-Dak",
      punten: ["Specialist in dakpannen en leipannen", "Advies over materialen en verwerking vooraf", "Altijd met steigers rondom het gebouw", "Zink- en loodwerk via vaste loodgietersbedrijven", "Voor particulieren en zakelijke klanten", "Alles netjes opgeruimd"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Afgelopen jaar ons dak laten vernieuwen door dit bedrijf. Geweldig werk! Ik had 1000 vragen en werd telkens netjes en geduldig te woord gestaan door de klantenservice. De mannen die het werk deden waren enorm netjes en hebben alle materialen netjes opgeruimd.", naam: "Justina" },
      { tekst: "Hier kunnen alle bedrijven een voorbeeld aan nemen, persoonlijk vakmanschap en meedenken van begin tot eind met een glimlach.", naam: "John Vorstenbosch" },
      { tekst: "Professioneel bedrijf, doet hun werk zoals het hoort. Komt gemaakte afspraken na. Aanrader!", naam: "Cas Hegeraat" },
      { tekst: "En keurige mensen, die mijn dak uitgevoerd hebben. Ook nadat ze klaar waren hebben ze alles netjes opgeruimd. Totaal geen omkijken naar gehad.", naam: "Fam. Gooijaers, Den Dungen" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een dakdekker die u echt ontzorgt",
    tekst: [
      "AA-Dak B.V. is opgericht op 12 juni 2003 en wordt geleid door Dennis van der Aa. We staan voor kwaliteit, voor de zakelijke markt én voor particulieren.",
      "Wanneer wij klaar zijn met onze werkzaamheden, heeft u geen omkijken meer naar uw dak. Dat is de kracht van AA-Dak: één partij voor het dak, de onderconstructie en de afwerking rondom."
    ],
    foto: "img/huis.jpg", fotoPos: "50% 50%", fotoAlt: "Woning met nieuw zwart pannendak van AA-Dak",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eerst goed adviseren, dan strak uitvoeren.",
    stappen: [
      { naam: "Offerte", tekst: "Op basis van uw wensen en Google Maps geven we vaak al een richtprijs." },
      { naam: "Advies op locatie", tekst: "We bespreken de ins en outs en helpen u de juiste materialen kiezen." },
      { naam: "Uitvoering", tekst: "Veilig werken met steigers, met oude pannen afvoer en zo nodig isolatie." },
      { naam: "Geen omkijken", tekst: "Netjes opgeleverd, zodat u er jaren niet meer aan hoeft te denken." }
    ]
  },

  werkgebied: {
    titel: "Dakdekker voor heel Nederland en België",
    tekst: "Ons werkgebied omvat Nederland en België. Van een woonboerderij in Den Dungen tot woonblokken in Amsterdam en projecten in Den Haag.",
    plaatsen: ["Den Dungen", "Amsterdam", "Den Haag", "Heel Nederland", "België"]
  },

  faq: [
    { v: "Zijn mijn oude pannen nog bruikbaar?", a: "In veel gevallen wel. Ze zijn vaak nog van voldoende kwaliteit om opnieuw te gebruiken, en er zijn ook veel gebruikte pannen in omloop." },
    { v: "Wat is jullie werkgebied?", a: "Heel Nederland en België." },
    { v: "Bespaar ik geld als ik mijn dak isoleer?", a: "Ja. Hoeveel is niet vooraf te zeggen, maar met een geïsoleerd dak verlies je minder warme lucht en scheelt het in de stookkosten." },
    { v: "Wordt mijn dak dikker met isolatie?", a: "Ja, bij isolatie op het dak wordt het dak dikker. Meestal is dat geen probleem; alleen loodaansluitingen bij dakkapellen en schoorstenen moeten soms worden aangepast." },
    { v: "Werken jullie veilig?", a: "Ja. We werken altijd met steigers rondom het gebouw om valongelukken te voorkomen." },
    { v: "Wat is het verschil tussen een lei en een leipan?", a: "Een lei is van natuursteen, zoals bij kerken. Een leipan is eigenlijk een heel kleine dakpan van klei." }
  ],

  band: {
    foto: "img/drone.jpg", fotoPos: "50% 50%",
    titel: "Een nieuw dak nodig?",
    tekst: "Vraag een vrijblijvende offerte aan. Vaak kunnen we al een richtprijs geven."
  },

  contact: {
    titel: "Vrijblijvende offerte aanvragen",
    tekst: "Vertel kort wat er moet gebeuren aan uw dak, dan nemen we contact met u op. Liever bellen? Dat kan op 073 594 3680.",
    onderwerpen: ["Pannendak", "Leipannendak", "Renovatie", "Nieuwbouw", "Zink- en loodwerk", "Isolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: nieuw pannendak op onze woonboerderij",
    belofte: "Vrijblijvend en met eerlijk advies."
  }
};

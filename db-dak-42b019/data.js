// DB Dakbedekkingen (Dordrecht). Bron: dbdakbedekkingen.nl + Google (4,8 / 131, dakdekkers/google/db-dak.json). Zie content.md.
// Alle foto's zijn eigen werkfoto's van hun site en Google-profiel. De stockfoto's op hun site (steden, molen, skyline) bewust niet gebruikt.
// Geen eigenaarsnaam op de site (alleen "Rens" in reviews), dus "jullie"/"we".
window.SITE = {
  naam: "DB Dakbedekkingen",
  kortNaam: "DB",
  plaats: "Dordrecht",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#132231", accent: "#2b9ad2" },
  telefoon: "06 46 61 47 26",
  telefoonIntl: "31646614726",
  email: "info@dbdakbedekkingen.nl",
  adres: ["Esdoornlaan 9", "3319 XD Dordrecht"],
  google: { score: "4,8", aantal: "131" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App ons",
  voetTekst: "Dakdekker voor platte en hellende daken. Begonnen in Dordrecht, nu actief in de Drechtsteden, Rotterdam, Breda en daarbuiten.",

  hero: {
    regels: ["Een dak waar", "u jaren op", "kunt bouwen."],
    tekst: "Platte daken en pannendaken in Dordrecht en omstreken. Een ervaren team, goed bereikbaar, en 10 jaar garantie op ons dakwerk.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-vol.jpg", fotoPosMobiel: "40% 30%",
    donker: true,
    fotoAlt: "Nieuw pannendak, gelegd door DB Dakbedekkingen",
    punten: ["10 jaar garantie", "Ervaren team", "Platte daken en pannendaken"]
  },

  marquee: ["Dakrenovatie", "Bitumen", "EPDM", "Pannendaken", "Zinkwerk", "Lichtstraten en koepels", "Schoorsteenrenovatie", "Rookdetectie", "Gevelbekleding"],

  spoed: {
    titel: "Lekkage? App of bel ons",
    tekst: "Bij een daklekkage staan we snel voor u klaar. Stuur gerust een foto, dan kijken we meteen mee.",
    knop: "Bel 06 46 61 47 26"
  },

  intro: {
    kicker: "Over DB Dakbedekkingen",
    tekst: "Van het balkondak van een rijtjeshuis tot ruim 2.000 m² bedrijfsdak. We werken met drie pijlers: ervaring, kwaliteit en service. Samen met u zoeken we de beste oplossing voor uw dak, plat of hellend.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "131", label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op dakwerk" },
      { getal: "10+ jaar", label: "Ervaring van het team" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Plat of hellend, reparatie of compleet nieuw. Na een gesprek op locatie krijgt u een nette, duidelijke offerte.",
    items: [
      { naam: "Dakrenovatie", foto: "img/d035.jpg", pos: "50% 50%",
        tekst: "Is uw dak aan vernieuwing toe? Overlagen, isoleren of meer licht in het pand: we kijken samen wat het beste past.",
        punten: ["Platte daken en pannendaken", "Isoleren in één keer mee", "Lichtstraten en koepels"] },
      { naam: "Bitumen en EPDM", foto: "img/p003.jpg", pos: "50% 50%",
        tekst: "Voor huis, garage, schuur of bedrijfspand. EPDM is blijvend elastisch, onderhoudsvrij en wordt koud verlijmd, dus zonder brandgevaar.",
        punten: ["Bitumen dakbedekking", "EPDM, ook in dakgoten", "Kleine en grote daken"] },
      { naam: "Lekkage en onderhoud", foto: "img/d025.jpg", pos: "50% 50%",
        tekst: "Lekkage zit vaak bij versleten lood, een schoorsteen of een afvoer. We vinden de oorzaak, desnoods met rookdetectie, en lossen het snel op.",
        punten: ["Dakreparatie", "Rookdetectie", "Periodiek onderhoud"] },
      { naam: "Pannendaken en zinkwerk", foto: "img/g01.jpg", pos: "50% 55%",
        tekst: "Nieuwe pannen, nokrenovatie, zinken dakgoten en schoorsteenrenovatie, op maat en netjes afgewerkt.",
        punten: ["Nok- en schoorsteenrenovatie", "Zinken dakgoten", "Lood vervangen"] }
    ],
    meer: [
      { naam: "Nieuwbouw", tekst: "Als vertrouwde onderaannemer, van schuurtje of dakkapel tot bedrijfshal." },
      { naam: "Gevelbekleding", tekst: "Trespa, Keralit of rabatdelen voor een frisse, onderhoudsarme gevel." },
      { naam: "Lichtstraten en koepels", tekst: "Meer daglicht in uw pand, waterdicht aangesloten op het dak." },
      { naam: "Dakinspectie", tekst: "Periodiek laten controleren verlengt de levensduur van uw dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk op de daken",
    tekst: "Een greep uit recente klussen, van woonhuis tot bedrijfspand.",
    items: [
      { foto: "img/g06.jpg", label: "Dakwerk in een historische binnenstad", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/d012.jpg", label: "Bedrijfsdak met lichtstraten", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p001.jpg", label: "Platte daken van een rij woningen", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/g04.jpg", label: "Nieuw pannendak", sub: "Woonhuis", pos: "50% 50%" },
      { foto: "img/g05.jpg", label: "Plat dak bij zonsondergang opgeleverd", sub: "Bitumen", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijk vanaf het eerste gesprek tot de laatste factuur.",
    foto: "img/g07.jpg", fotoPos: "50% 50%", fotoAlt: "Plat dak in uitvoering met materiaal van DB Dakbedekkingen",
    stappen: [
      { naam: "Gesprek op locatie", tekst: "We bekijken uw dak en denken mee over alle opties." },
      { naam: "Nette offerte", tekst: "Een duidelijke offerte, zonder verrassingen achteraf." },
      { naam: "Vakkundig uitgevoerd", tekst: "Hard en netjes gewerkt. Niet thuis? Dan houden we u op de hoogte met foto's." },
      { naam: "Keurig opgeleverd", tekst: "Alles opgeruimd, afval mee, en 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Het resultaat is top geworden! Rens denkt fijn mee over alle opties, is sterk in communicatie en goed bereikbaar. Het team werkt hard en netjes en er hangt een goede sfeer.", naam: "Maxime d.H." },
      { tekst: "Het werk is naar deze verwachtingen goed en netjes uitgevoerd waar ik niet bij aanwezig kon zijn. Tijdens het werk werd ik via foto's op de hoogte gehouden. Na afloop was alles keurig opgeruimd en het afval meegenomen.", naam: "Joke" },
      { tekst: "Het balkondak laten vervangen door deze vakmensen. Mooi en goed werk, alles volgens afspraak, net gewerkt en goed meegedacht toen het houtwerk eronder tegenviel. Echt blij mee.", naam: "Frans M." },
      { tekst: "Topbedrijf, goeie, vriendelijke gasten en leveren goed en netjes werk af en komen afspraken na. Ze hebben bij ons op het bedrijf ruim 2000m2 in relatief korte tijd vernieuwd.", naam: "Jochen S." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Ervaring, kwaliteit en service",
    rol: "DB Dakbedekkingen, Dordrecht",
    tekst: [
      "DB Dakbedekkingen is begonnen in Dordrecht en omstreken en werkt inmiddels door heel Nederland, met de Drechtsteden als thuisbasis. We zijn gespecialiseerd in platte daken én pannendaken.",
      "Ons ervaren team werkt met hoogwaardige materialen en zoekt samen met u naar de beste oplossing. Op ons dakwerk geven we standaard 10 jaar garantie."
    ],
    foto: "img/g09.jpg", fotoPos: "50% 60%", fotoAlt: "Plat dak bij een flat, vernieuwd door DB Dakbedekkingen",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Dordrecht en ver daarbuiten",
    tekst: "Vanuit Dordrecht werken we vooral in Zuid-Holland, en voor grotere projecten door heel het land.",
    plaatsen: ["Dordrecht", "Zwijndrecht", "Papendrecht", "Sliedrecht", "Alblasserdam", "Hendrik-Ido-Ambacht", "Ridderkerk", "Barendrecht", "'s-Gravendeel", "Puttershoek", "Rotterdam", "Breda"]
  },

  faq: [
    { v: "Hoe lang geven jullie garantie?", a: "We geven standaard 10 jaar garantie op onze dakwerkzaamheden." },
    { v: "Wat doe ik bij een daklekkage?", a: "Neem direct contact op. Onze dakdekkers zijn snel ter plaatse om de lekkage te inspecteren en te verhelpen." },
    { v: "Wat is rookdetectie?", a: "Met een rookmachine blazen we rook onder de dakbedekking. Waar de rook naar buiten komt, zit het lek. Zo repareren we snel en gericht." },
    { v: "Waarom EPDM?", a: "EPDM is synthetisch rubber: blijvend elastisch van -35 tot +120 graden, ongevoelig voor uv en onderhoudsvrij. Het wordt koud verlijmd, dus zonder brandgevaar." }
  ],

  band: {
    foto: "img/p034.jpg", fotoPos: "50% 45%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Vraag een vrijblijvend adviesgesprek aan. We komen langs en denken met u mee."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Appen of bellen kan ook.",
    onderwerpen: ["Dakrenovatie", "Plat dak (bitumen/EPDM)", "Daklekkage", "Pannendak of zinkwerk", "Gevelbekleding", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de afvoer, ongeveer 20 m²",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// KA Dakonderhoud & Renovaties (Tilburg). Bron: ka-renovaties.nl (23-12) + Google (4,9 / 53).
// Alleen eigen foto's van hun site en Google-profiel.
window.SITE = {
  naam: "KA Dakonderhoud & Renovaties",
  kortNaam: "KA Dakrenovaties",
  plaats: "Tilburg",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#2a2b62", accent: "#f07d00", ink: "#1b1c42", bg: "#f5f5f9", paper: "#fcfcfe", sand: "#e7e7f0", line: "#d9d9e6", muted: "#5d5e78" },
  telefoon: "06 28 39 69 94",
  telefoonIntl: "31628396994",
  telBel: "+31628396994",
  email: "info@ka-renovaties.nl",
  adres: ["Metslawierstraat 4", "5045 EC Tilburg"],
  google: { score: "4,9", aantal: "53" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  waTekst: "App ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Tilburg en omgeving. Voor nieuwe dakbedekking, renovatie, reparatie en onderhoud van platte en hellende daken.",

  hero: { donker: true,
    regels: ["De beste zorg", "voor uw dak."],
    tekst: "Uw dakdekker in Tilburg en omgeving. Voor aanleg, renovatie, onderhoud en reparatie van platte en hellende daken.",
    foto: "img/hero.jpg", fotoPos: "80% 0%", fotoPosMobiel: "75% 0%",
    fotoAlt: "Dakdekker van KA brandt bitumen dakbedekking vast",
    punten: ["Gratis dakinspectie", "24/7 bereikbaar bij nood", "Vrijblijvende offerte"]
  },

  marquee: ["Bitumen daken", "Dakrenovatie", "Dakreparatie", "Dakinspectie", "Dakonderhoud", "Dakpannen", "Dakgoten", "Dakreiniging", "Dakisolatie"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bij noodgevallen zijn we dag en nacht bereikbaar, zeven dagen per week."
  },

  intro: {
    kicker: "Dakdekker in Tilburg",
    tekst: "Een goed dak begint met goed kijken. We komen kosteloos langs, laten zien wat er aan de hand is en zeggen eerlijk wat nodig is. Soms is dat een kleine reparatie, soms een nieuw dak."
  },

  diensten: {
    titel: "Wat we doen",
    tekst: "Van een klein lek tot een compleet nieuw dak, voor woningen en bedrijfspanden.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/rollen.jpg", pos: "50% 60%",
        tekst: "Nieuwe bitumen dakbedekking voor uw woning, aanbouw, garage of tuinhuis. Gaat bij goed leggen tot wel 30 jaar mee.",
        punten: ["Platte en licht hellende daken", "Soms over de oude laag", "Vakkundig gebrand"] },
      { naam: "Dakreparatie", foto: "img/scheur.jpg", pos: "50% 45%", soort: "Lekkage of reparatie",
        tekst: "Van een gaatje dichtbranden tot het vervangen van een deel van uw dak. Ook met spoed na storm of bij lekkage.",
        punten: ["Daklekkages", "Stormschade", "Ook spoed"], knop: "Lekkage melden" },
      { naam: "Dakinspectie", foto: "img/vlak.jpg", pos: "50% 55%",
        tekst: "We controleren dakbedekking, goten, schoorsteen, loodwerk en dakranden. U krijgt een duidelijk advies.",
        punten: ["Kosteloos en vrijblijvend", "Plat en hellend", "Ook bij aankoop van een woning"], knop: "Inspectie aanvragen" },
      { naam: "Dakpannen", foto: "img/pannen.jpg", pos: "50% 60%",
        tekst: "Nieuwe dakpannen leggen of kapotte en verschoven pannen vervangen. We kijken meteen de constructie na.",
        punten: ["Keramisch en beton", "Renovatie en nieuwbouw", "Herstel na storm"] },
      { naam: "Onderhoud en reiniging", foto: "img/nok-na.jpg", pos: "50% 75%", soort: "Dakonderhoud",
        tekst: "Mos, algen en vuil eraf en kleine gebreken op tijd hersteld. Zo blijft uw dak langer goed.",
        punten: ["Preventief onderhoud", "Dakreiniging", "Kleine reparaties"] },
      { naam: "Dakgoten", foto: "img/goot.jpg", pos: "50% 40%", soort: "Iets anders",
        tekst: "Lekt uw goot, hangt hij los of zit hij verstopt? We maken hem dicht, schoon en weer stevig vast.",
        punten: ["Lekkages dichten", "Delen vervangen", "Goten reinigen"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Warmer in de winter, koeler in de zomer. We adviseren wat bij uw dak past." },
      { naam: "Dakranden en aansluitingen", tekst: "Rond lichtkoepels, schoorstenen en opstanden werken we alles waterdicht af." }
    ]
  },

  voorNa: {
    titel: "Van mos naar een frisse nok",
    tekst: "Een dakreiniging geeft uw woning een frisse uitstraling en mos en algen hechten zich daarna minder goed. Schuif om het verschil te zien.",
    items: [{ naam: "Dakreiniging", voor: "img/nok-voor.jpg", na: "img/nok-na.jpg" }]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Ons werk in beeld",
    tekst: "Een selectie van daken waar we aan hebben gewerkt.",
    items: [
      { foto: "img/zonnepanelen.jpg", label: "Dakrand langs zonnepanelen", sub: "Bitumen dakbedekking" },
      { foto: "img/vierkant.jpg", label: "Vernieuwd plat dak", sub: "Bitumen dakbedekking" },
      { foto: "img/koepel.jpg", label: "Ronde lichtkoepel", sub: "Rondom waterdicht aangesloten" },
      { foto: "img/bedrijf.jpg", label: "Groot bedrijfsdak", sub: "Tijdens het werk" },
      { foto: "img/schuur.jpg", label: "Dak met opstaande randen", sub: "Bitumen dakbedekking", pos: "60% 40%" },
      { foto: "img/rol.jpg", label: "Nieuwe laag branden", sub: "Tijdens het werk" },
      { foto: "img/grijs.jpg", label: "Plat dak met afvoer", sub: "Strakke naden", pos: "50% 30%" },
      { foto: "img/pannen2.jpg", label: "Pannendak", sub: "Donkere dakpannen" },
      { foto: "img/onderlaag.jpg", label: "Onderlaag", sub: "Mechanisch bevestigd" },
      { foto: "img/avond.jpg", label: "Plat dak in het avondlicht", sub: "Bitumen dakbedekking" }
    ]
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "U weet vooraf wat er gebeurt en wat het kost.",
    foto: "img/branden.jpg", fotoAlt: "Dakrand wordt vastgebrand", fotoPos: "60% 50%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Kosteloos kijken", tekst: "We komen langs en controleren de staat van uw dak." },
      { naam: "Offerte op maat", tekst: "U krijgt helder advies en een vrijblijvende offerte." },
      { naam: "Aan de slag", tekst: "We doen het werk en ruimen alles netjes op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Zoals mijn man zei: \"het lijkt wel een tennisbaan zo strak als het dak eruit ziet\". Ook het afvoeren van het materiaal is netjes gedaan.", naam: "Marieke van N." },
      { tekst: "We hadden last van een vervelende lekkage. KA DAK renovaties kwam gelijk dezelfde dag nog voor een dakinspectie. Dezelfde week nog een nieuwe laag bitumen op het dak voor een mooie prijs.", naam: "Manuel R." },
      { tekst: "Ik ben vooral blij dat ze niet onnodig voor de duurste oplossing gingen, maar echt naar een passende oplossing hebben gezocht.", naam: "Mohamed H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Uit Tilburg, met bus en brander",
    rol: "KA Dakonderhoud & Renovaties",
    tekst: [
      "Wij zijn een dakdekkersbedrijf uit Tilburg, gespecialiseerd in dakreparatie, dakonderhoud, dakinspectie en dakrenovatie.",
      "Of het nu gaat om een schuurtje of een bedrijfspand: we denken mee en kiezen de oplossing die bij uw dak past."
    ],
    foto: "img/bus.jpg", fotoPos: "42% 50%", fotoAlt: "Dakdekker van KA snijdt dakbedekking op maat bij de bedrijfsbus",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. We inspecteren uw dak kosteloos en geheel vrijblijvend, en u hoort direct wat er nodig is." },
    { v: "Kan er een nieuwe laag over mijn oude dak?", a: "Dat kan soms. Tijdens de inspectie kijken we of dat bij uw dak kan." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Goed aangebracht tot wel 30 jaar. Regelmatig onderhoud helpt daarbij." },
    { v: "Wanneer laat ik mijn dak nakijken?", a: "Bij lekkage of vochtplekken, na een storm, als het dak ouder is dan tien jaar, of voor de aankoop of verkoop van een woning." },
    { v: "Hoe snel hoor ik iets?", a: "Uiterlijk binnen twee werkdagen nemen we contact met u op. Is er haast bij? Bel ons dan direct." }
  ],

  band: {
    foto: "img/groot.jpg", fotoPos: "50% 40%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "We komen kosteloos kijken en geven u eerlijk advies."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Bitumen daken", "Lekkage of reparatie", "Dakinspectie", "Dakpannen", "Dakonderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dak van de aanbouw vernieuwen, ongeveer 20 m²",
    belofte: "Uiterlijk binnen twee werkdagen nemen we contact met u op."
  }
};

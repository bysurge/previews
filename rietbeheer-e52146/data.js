// Rietbeheer b.v., Ermelo. Bron: rietbeheer.nl (17-12) + Google (5,0 uit 63). Zie content.md.
// Eigen foto's: Google-profiel + eigen site. Voornamen Jeroen en Boelie (Jeroen van Spijk & Boelie van de Beek, vacaturepagina eigen site).
// Bellen: 0341 252 556 (geen 06 / WhatsApp). E-mail: info@rietbeheer.nl
window.SITE = {
  naam: "Rietbeheer",
  kortNaam: "Rietbeheer",
  plaats: "Ermelo",
  vak: "Rietdekker",
  titelExtra: "Rietdekker voor onderhoud in Ermelo en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#14233a", accent: "#d9692f" },
  telefoon: "0341 252 556",
  telBel: "+31341252556",
  whatsapp: false,
  email: "info@rietbeheer.nl",
  adres: ["Slagsteeg 32 a", "3853 MB Ermelo"],
  kvk: "88479730",
  google: { score: "5,0", aantal: "63" },
  navCta: "Prijsopgave",
  ctaTekst: "Vrijblijvende prijsopgave",
  voetTekst: "Rietdekkersbedrijf uit Ermelo, volledig gespecialiseerd in het onderhoud van rieten daken: jaarlijks onderhoud, dakschuim tegen mos en algen, scheren en doordekken.",

  hero: {
    regels: ["Een rieten dak dat", "jaren meegaat."],
    tekst: "Rietbeheer dekt geen nieuwe daken meer. We doen één ding: het onderhoud van je rietendak, zodat het mooi blijft en zo lang mogelijk meegaat. Je hoeft er zelf niet aan te denken, wij bellen jou.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero.jpg",
    fotoPosMobiel: "45% 50%",
    fotoAlt: "Rieten dak van een woning, onderhouden door Rietbeheer",
    donker: true,
    punten: ["Ruim 2050 rieten daken in beheer", "Eigen Dakschuim®", "Erkend leerbedrijf"]
  },

  marquee: ["Jaarlijks onderhoud", "Dakschuim®", "Mos en algen", "Scheren", "Bijstoppen", "Doordekken", "Nokvorsten", "Vonkenvanger", "Schoorsteenvegen", "Rietendak"],

  intro: {
    kicker: "Specialist in onderhoud · Ermelo",
    tekst: "Bij ons is onderhoud geen bijzaak maar hoofdzaak. Al 19 jaar doen we niets anders dan rieten daken onderhouden, en inmiddels hebben we er zelf tien mensen voor opgeleid tot rietbeheerder.",
    stats: [
      { getal: "2050+", label: "Rieten daken in beheer" },
      { getal: "19 jaar", label: "Alleen onderhoud" },
      { getal: "+10 jaar", label: "Langer mee met jaarlijks schuimen" },
      { getal: "5,0", label: "Op Google, 63 reviews" }
    ]
  },

  keurmerken: [{ naam: "Erkend leerbedrijf" }, { naam: "Gecertificeerd schoorsteenveger" }],

  diensten: {
    titel: "Alles voor het onderhoud van je rietendak",
    tekst: "Van de jaarlijkse inspectie tot een complete restauratie. Je dak blijft droog, schoon en mooi, en je krijgt geen onverwachte grote kosten.",
    knop: "Prijsopgave aanvragen",
    items: [
      { naam: "Jaarlijks onderhoud", foto: "img/ladder.jpg", pos: "50% 40%",
        tekst: "Twee keer per jaar bellen wij jou voor een vrijblijvende afspraak. We inspecteren het dak en herstellen kleine schade voordat het grote schade wordt.",
        punten: ["Nokvorsten gecontroleerd", "Vogelschade hersteld", "Vonkenvanger schoongemaakt"] },
      { naam: "Mos en algen bestrijden", foto: "img/schuimen.jpg", pos: "50% 40%",
        tekst: "Met ons zelf ontwikkelde Dakschuim® behandelen we je dak in 2 tot 3 uur. Een dak dat jaarlijks wordt geschuimd gaat tot 10 jaar langer mee.",
        punten: ["Reukloos", "100% biologisch afbreekbaar", "Inclusief ramen wassen"] },
      { naam: "Scheren en bijstoppen", foto: "img/scheren.jpg", pos: "50% 50%",
        tekst: "Is de toplaag verteerd, dan scheren we het dak. Ingesleten plekken vullen we aan met nieuw riet en alles wordt weer glad en strak geklopt.",
        punten: ["Eerst scheren na 12 tot 14 jaar", "Ingesleten plekken bijgevuld", "Strak afgewerkt"] },
      { naam: "Doordekken", foto: "img/bijstoppen.jpg", pos: "50% 40%",
        tekst: "Is het dak versleten, dan hoeft er vaak geen nieuw dak op. We restaureren het bestaande riet met nieuw riet, zodat je dak 10 tot 15 jaar langer meegaat.",
        punten: ["Bijna een nieuw dak", "Tuin afgedekt met zeil", "Veel goed riet blijft behouden"] },
      { naam: "Schoorsteenvegen", foto: "img/terras.jpg", pos: "50% 30%",
        tekst: "Onze rietdekkers zijn ook gecertificeerd schoorsteenveger. We vegen elektrisch en controleren meteen de vonkenvanger op je rieten dak.",
        punten: ["Elektrisch en bijna stofvrij", "Vonkenvanger gecontroleerd", "Alleen rieten daken"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Een greep uit ons werk",
    tekst: "Rieten daken in Ermelo en de wijde omgeving, van schoon onderhoud tot complete restauratie.",
    items: [
      { foto: "img/hero.jpg", label: "Rieten dak met nieuwe toplaag", sub: "Restauratie", pos: "50% 55%" },
      { foto: "img/drone.jpg", label: "Rieten dak van boven", sub: "Onderhoud", pos: "50% 50%" },
      { foto: "img/wit.jpg", label: "Landhuis met rieten dak", sub: "Onderhoud", pos: "50% 50%" },
      { foto: "img/bus.jpg", label: "Rietbeheer bij een rieten boerderij", sub: "Onderhoud", pos: "50% 60%" },
      { foto: "img/koepel.jpg", label: "Rieten dak met ronde dakrand", sub: "Restauratie", pos: "50% 40%" }
    ]
  },

  garantie: {
    kicker: "Waarom Rietbeheer", navNaam: "Waarom wij",
    titel: "Wij bellen jou, je hoeft nergens aan te denken",
    tekst: "Een rietdekker die zorgt dat je dak mooi blijft, zo lang mogelijk meegaat en je geen onverwachte kosten bezorgt. Zonder verplicht onderhoudscontract: jij bepaalt of je gebruikmaakt van onze service.",
    jaren: [
      { jaar: "19 jaar", tekst: "Alleen onderhoud van rieten daken" },
      { jaar: "2050+", tekst: "Rieten daken in beheer" }
    ],
    lijst: {
      titel: "Waarom Rietbeheer",
      punten: ["Wij nemen zelf contact met je op", "Geen verplicht onderhoudscontract", "Eigen Dakschuim® tegen mos en algen", "Kleine schade direct hersteld", "Tuin netjes achtergelaten", "Rietdekker en gecertificeerd schoorsteenveger in één"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De mannen van Rietbeheer hebben ons dak uitstekend gerenoveerd. Het ziet er weer prachtig uit en we kunnen er weer jaren tegenaan. Ook waren ze prettig in de omgang en werd alles dagelijks keurig opgeruimd.", naam: "Ben B." },
      { tekst: "Wat een vakmensen die mannen van Rietbeheer. Ze verzorgen al jaren ons rieten dak, riet bijwerken, schuimen en dit jaar een flinke rieten dak renovatie. Keurig en hardwerkende vriendelijke mannen.", naam: "Rudi W." },
      { tekst: "Respect voor deze harde werkers. Echte vakmensen met veel plezier in hun werk. Het dak van ons huis is weer prachtig geworden. We hebben al jaren ons reguliere onderhoud bij Rietbeheer.", naam: "Cisca B." },
      { tekst: "Corné, Niels en Daniël hebben fantastisch werk geleverd. Toppers zijn het, zelfs in de regen werken ze door. Het rietendak ziet er weer als nieuw uit.", naam: "Hennie K." },
      { tekst: "Wat een vakmanschap! Excellent werk van Corne en Gerco. Conform afspraken gewerkt, alles netjes weer achtergelaten. Het dak ziet er weer uit als nieuw.", naam: "Roland T." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Rietdekkers die er gek op zijn",
    tekst: [
      "Rietbeheer is een rietdekkersbedrijf uit Ermelo, geleid door Jeroen van Spijk en Boelie van de Beek. Negentien jaar geleden stopten we met het dekken van nieuwe daken, omdat we ons volledig wilden specialiseren in onderhoud.",
      "Inmiddels beheren we ruim 2050 rieten daken en hebben we zelf tien mensen opgeleid tot rietbeheerder. We luisteren goed naar wat klanten willen: een dak dat lang meegaat, mooi blijft en geen verrassingen geeft."
    ],
    foto: "img/eigenaren.jpg", fotoPos: "50% 30%", fotoAlt: "Jeroen en Boelie van Rietbeheer in Ermelo",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Rustig en duidelijk, jaar na jaar.",
    stappen: [
      { naam: "Wij bellen jou", tekst: "Jaarlijks nemen wij twee keer vrijblijvend contact op voor een afspraak." },
      { naam: "Inspectie en herstel", tekst: "We inspecteren je dak, herstellen schade en maken de vonkenvanger schoon." },
      { naam: "Schuimen", tekst: "Met Dakschuim® houden we mos en algen weg, in 2 tot 3 uur." },
      { naam: "Netjes achtergelaten", tekst: "We dekken de tuin af met een zeil en laten alles schoon achter." }
    ]
  },

  werkgebied: {
    titel: "Rietdekker in Ermelo en omgeving",
    tekst: "Vanuit Ermelo werken we binnen ongeveer 45 minuten rijden: een groot deel van Gelderland, Flevoland, Utrecht, het Gooi en een stukje Overijssel.",
    plaatsen: ["Ermelo", "Harderwijk", "Putten", "Nunspeet", "Barneveld", "Apeldoorn", "Amersfoort", "Soest", "Hilversum", "Laren", "Almere", "Zeewolde", "Zwolle", "Epe"]
  },

  faq: [
    { v: "Dekken jullie ook nieuwe rieten daken?", a: "Nee. Negentien jaar geleden zijn we daarmee gestopt om ons volledig te specialiseren in het onderhoud van bestaande rieten daken." },
    { v: "Waarom is mos en algen bestrijden belangrijk?", a: "Mos en algen sluiten de buitenkant van het riet af, waardoor het dak veel te lang nat blijft. Daar hebben schimmels profijt van. Een schoon dak droogt snel en gaat langer mee." },
    { v: "Hoe lang duurt een schuimbehandeling?", a: "Gemiddeld 2 tot 3 uur, inclusief het wassen van de ramen. Het schuim is reukloos en 100% biologisch afbreekbaar." },
    { v: "Moet ik een onderhoudscontract afsluiten?", a: "Nee. We nemen jaarlijks contact met je op voor inspectie en onderhoud, maar jij bepaalt of je gebruikmaakt van onze service." },
    { v: "Wanneer moet een rieten dak geschoren worden?", a: "Bij jaarlijks schuimen meestal voor het eerst na 12 tot 14 jaar. Wordt er niet geschuimd, dan vaak al na 7 tot 8 jaar." },
    { v: "Doen jullie ook schoorsteenvegen?", a: "Ja, uitsluitend bij rieten daken. We vegen elektrisch en controleren meteen de vonkenvanger." }
  ],

  band: {
    foto: "img/team-dak.jpg", fotoPos: "50% 50%",
    titel: "Een mooi en gezond rietendak?",
    tekst: "Vraag een vrijblijvende prijsopgave aan. Wij komen graag bij je langs."
  },

  contact: {
    titel: "Vrijblijvende prijsopgave aanvragen",
    tekst: "Vertel kort wat je wilt laten doen aan je rietendak, dan nemen we snel contact met je op. Liever direct bellen? Dat kan op 0341 252 556.",
    onderwerpen: ["Jaarlijks onderhoud", "Mos en algen", "Scheren", "Doordekken", "Schoorsteenvegen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: mijn rietendak wordt groen, kunnen jullie komen kijken?",
    belofte: "Vrijblijvend, geen verplicht onderhoudscontract."
  }
};

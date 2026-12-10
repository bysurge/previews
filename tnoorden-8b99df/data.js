// Dakbedrijf 't Noorden, Groningen. Bron: dakbedrijftnoorden.nl (10-12) + Google (5,0 uit 25). Zie content.md.
// Alle foto's eigen (site-portfolio + Google-profiel). vans.jpeg (lijkt AI-render) NIET gebruikt. Geen voornaam (niet op de site).
window.SITE = {
  naam: "Dakbedrijf 't Noorden",
  kortNaam: "'t Noorden",
  plaats: "Groningen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Groningen en heel Noord-Nederland",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoMetNaam: true,
  logoHoogte: 46,
  kleuren: { brand: "#0f1c2d", accent: "#4f8acb" },
  telefoon: "06 12 37 08 53",
  telefoonIntl: "31612370853",
  telBel: "+31612370853",
  email: "info@dakbedrijftnoorden.nl",
  adres: ["Leonard Springerlaan 35", "9727 KB Groningen"],
  google: { score: "5,0", aantal: "25" },
  navCta: "Gratis inspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Groningen voor dakrenovatie, dakreparatie en daklekkage. Actief in heel Noord-Nederland, met 10 jaar garantie op al ons dakwerk. Ma-vr 07:30-17:30, za 08:00-13:00.",

  hero: {
    regels: ["Vakmanschap", "boven alles."],
    tekst: "Dakbedrijf 't Noorden is je dakdekker in Groningen, voor renovatie, reparatie en lekkage. Vanuit de stad werken we in heel Noord-Nederland, met 10 jaar garantie op al ons dakwerk.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-mobiel.jpg",
    fotoPosMobiel: "50% 50%",
    fotoAlt: "Dakdekker van Dakbedrijf 't Noorden aan het werk op een plat dak in Groningen",
    donker: true,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "24/7 spoedservice"]
  },

  marquee: ["Dakrenovatie", "Bitumen daken", "Nokvorsten", "Schoorsteenonderhoud", "Loodreparaties", "Dakgootreiniging", "Daklekkage", "Dakisolatie", "Vogelwering", "Dakinspectie"],

  spoed: {
    titel: "Lekkage of stormschade? Bel 24/7.",
    tekst: "Bij lekkage en stormschade zijn we zo snel mogelijk ter plaatse, ook in het weekend. Stuur gerust eerst een foto via WhatsApp.",
    knop: "Bel 06 12 37 08 53"
  },

  intro: {
    kicker: "Dakdekker in Groningen · Noord-Nederland",
    tekst: "We beoordelen je dak kosteloos en adviseren eerlijk over de beste aanpak. Daarna krijg je een heldere offerte met een vaste prijs: wat erin staat, is wat je betaalt.",
    stats: [
      { getal: "10 jaar", label: "Garantie op ons dakwerk" },
      { getal: "5,0", label: "Op Google, 25 reviews" },
      { getal: "24/7", label: "Spoedservice" },
      { getal: "Gratis", label: "Dakinspectie vooraf" }
    ]
  },

  diensten: {
    titel: "Alles voor een waterdicht dak",
    tekst: "Van een verschoven dakpan tot een compleet nieuw dak. We komen eerst gratis kijken en vertellen je eerlijk wat er nodig is.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Complete renovatie van plat of hellend dak: van inspectie en reparatie tot volledige vernieuwing, met aandacht voor isolatie en een lange levensduur.",
        punten: ["Nieuw pannendak", "Nieuwe folie en panlatten", "Isolatie meegenomen"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Installatie, reparatie, renovatie en onderhoud van bitumen daken, voor woningen en bedrijfspanden. Met hoogwaardige materialen.",
        punten: ["Nieuwe dakbedekking", "Reparatie en renovatie", "Ook EPDM"] },
      { naam: "Daklekkage en reparatie", foto: "img/werk.jpg", pos: "50% 50%",
        tekst: "Losse pannen, stormschade of een lekkend dak. We zoeken de echte oorzaak en lossen die duurzaam op, met foto's van wat we gedaan hebben.",
        punten: ["Snel ter plaatse", "Oorzaak opgespoord", "24/7 bij spoed"] },
      { naam: "Nokvorsten", foto: "img/nokvorsten.jpg", pos: "50% 50%",
        tekst: "Reparatie of vervanging van nokvorsten, voor een stevige en waterdichte afwerking van de nok van je dak.",
        punten: ["Nokvorstrenovatie", "Opnieuw vastgezet", "Waterdicht afgewerkt"] },
      { naam: "Schoorsteen en lood", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Schoorsteenonderhoud en loodreparaties: voegwerk en loodwerk hersteld en gecontroleerd op scheuren, zodat het rond de schoorsteen droog blijft.",
        punten: ["Schoorsteenlood vervangen", "Voegwerk hersteld", "Loodbeslag boven ramen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Plat dak, hellend dak of zolder isoleren: een warmer huis en lagere stookkosten. We bekijken eerst wat er bij jouw dak mogelijk is.",
        punten: ["Plat en hellend dak", "Lagere stookkosten", "Advies vooraf"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Portfolio",
    titel: "Een greep uit ons werk",
    tekst: "Platte daken, pannendaken en renovaties, in de stad Groningen en verder in het Noorden.",
    items: [
      { foto: "img/platdak-tuin.jpg", label: "Nieuw plat dak op de aanbouw", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/pannen-haven.jpg", label: "Nieuw pannendak aan het water", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/zonsondergang.jpg", label: "Plat dak in de avondzon", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/platdak.jpg", label: "Strak afgewerkt plat dak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/huis.jpg", label: "Dakrenovatie aan de achterkant", sub: "Renovatie", pos: "50% 40%" }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "10 jaar garantie op al ons dakwerk",
    tekst: "We staan achter ons werk. Na afronding controleren we het dak opnieuw en krijg je een garantiecertificaat op het uitgevoerde werk.",
    jaren: [
      { jaar: "10 jaar", tekst: "Garantie op al onze dakwerkzaamheden" },
      { jaar: "24/7", tekst: "Spoedservice bij lekkage en stormschade, ook in het weekend" }
    ],
    lijst: {
      titel: "Waarom 't Noorden",
      punten: ["Gratis dakinspectie en eerlijk advies", "Heldere offerte met vaste prijs", "Je spreekt direct met de dakdekker", "Geen onderaannemers of callcenter", "Garantiecertificaat na oplevering", "Volledig verzekerd"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Er kwamen 2 vriendelijke jonge mannen langs die kundig de dakgoten en het dak hebben gecontroleerd. De oorzaak van de lekkage bleek een verschoven dakpan te zijn … de controle en goed leggen van dakpan hebben ze gratis gedaan. Top service!", naam: "Edwin B." },
      { tekst: "Onlangs een compleet nieuw pannendak laten plaatsen en ik ben echt meer dan tevreden met het eindresultaat. … De werkzaamheden zijn strak en vakkundig uitgevoerd. Je ziet echt dat er oog is voor detail en dat er met kwaliteit gewerkt wordt.", naam: "Chantal O." },
      { tekst: "Dit bedrijf heeft ons fantastisch geholpen met loodbeslagvernieuwing boven ons voorraam. De offerte was duidelijk en het werk is netjes opgeleverd.", naam: "Roy K." },
      { tekst: "Heldere communicatie en snelle hulp. Had lekkage. Schoorsteenlood vervangen en nokvorstrenovatie uitgevoerd. … Tot zover dik tevreden.", naam: "Jeroen W." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een dakbedrijf uit Groningen, voor het hele Noorden",
    tekst: [
      "Dakbedrijf 't Noorden zit aan de Leonard Springerlaan in Groningen. Van daaruit werken we dagelijks aan daken in stad en provincie, en verder in Friesland, Drenthe en de regio Zwolle.",
      "Ons team van vakmensen staat garant voor duurzame kwaliteit en eerlijk werk. Bij lekkage en stormschade zijn we snel ter plaatse, en we werken met heldere offertes zonder verrassingen achteraf."
    ],
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker van 't Noorden aan het werk op een nieuw plat dak",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Geen verrassingen. Van eerste belletje tot opgeleverd dak.",
    stappen: [
      { naam: "Contact", tekst: "Je belt, appt of vult het formulier in. Bij spoed reageren we zo snel mogelijk." },
      { naam: "Gratis inspectie", tekst: "We komen langs, beoordelen het dak grondig en bespreken de mogelijkheden." },
      { naam: "Vaste prijs", tekst: "Je krijgt een transparante offerte, zonder verborgen kosten of meerwerk-verrassingen." },
      { naam: "Uitvoering en garantie", tekst: "We werken netjes en op tijd, controleren het dak na afloop en je krijgt een garantiecertificaat." }
    ]
  },

  werkgebied: {
    titel: "Dakdekker in Groningen en het Noorden",
    tekst: "We zijn gevestigd in de stad Groningen en werken in de hele provincie, in Friesland, Drenthe en de regio Zwolle. Twijfel je of je plaats binnen ons werkgebied valt? Bel of app gerust.",
    plaatsen: ["Groningen", "Haren", "Hoogezand", "Leek", "Zuidhorn", "Veendam", "Delfzijl", "Winschoten", "Stadskanaal", "Assen", "Emmen", "Zwolle"]
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. We beoordelen je dak kosteloos en adviseren eerlijk over de beste aanpak. Daarna krijg je een offerte met een vaste prijs." },
    { v: "Hoe snel zijn jullie er bij een lekkage?", a: "Bij lekkage en stormschade zijn we zo snel mogelijk ter plaatse, ook in het weekend. Onze spoedservice is 24/7 bereikbaar." },
    { v: "Krijg ik garantie?", a: "Ja. Op al onze dakwerkzaamheden geven we 10 jaar garantie. Na afronding controleren we het dak opnieuw en krijg je een garantiecertificaat." },
    { v: "Werken jullie met onderaannemers?", a: "Nee. Geen onderaannemers en geen callcenter: je spreekt direct met de dakdekker." },
    { v: "In welke plaatsen werken jullie?", a: "In de stad en provincie Groningen (onder andere Haren, Hoogezand, Leek, Zuidhorn, Veendam, Delfzijl, Winschoten en Stadskanaal), in Friesland, in Drenthe (waaronder Assen en Emmen) en in de regio Zwolle." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 07:30 tot 17:30 en zaterdag van 08:00 tot 13:00. Voor spoed zijn we 24/7 bereikbaar." }
  ],

  band: {
    foto: "img/hero-mobiel.jpg", fotoPos: "50% 40%",
    titel: "Twijfel over je dak?",
    tekst: "Vraag een gratis dakinspectie aan. We komen langs, kijken eerlijk wat er nodig is, en je zit nergens aan vast."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er aan je dak speelt, dan nemen we snel contact met je op. Liever direct contact? Bel of app gerust.",
    onderwerpen: ["Gratis dakinspectie", "Daklekkage", "Dakrenovatie", "Bitumen / plat dak", "Nokvorsten", "Schoorsteen of lood", "Dakgootreiniging", "Dakisolatie", "Vogelwering", "Spoed", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek op de slaapkamer bij harde regen",
    belofte: "Gratis advies, altijd vrijblijvend."
  }
};

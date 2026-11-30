// Dak Voor Mekaar (Bovensmilde). Bron: dakvoormekaar.nl + Google (5,0 / 14), 30-11-2026. Zie content.md.
// Alleen e-mail (geen 06/WhatsApp op site). Foto's: eigen site (klein) + Google-profiel (drone). Mogelijke stockfoto's van hun site niet gebruikt.
window.SITE = {
  naam: "Dak Voor Mekaar",
  kortNaam: "Dak Voor Mekaar",
  plaats: "Bovensmilde",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Drenthe",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false,
  logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 62,
  kleuren: { brand: "#1e1f22", accent: "#e8892c" },
  telefoon: "0592 785 994",
  telBel: "+31592785994",
  whatsapp: false,
  email: "ikwil@dakvoormekaar.nl",
  adres: ["Schoolstraat 2", "9421 SM Bovensmilde"],
  google: { score: "5,0", aantal: "14" },
  navCta: "Offerte",
  ctaTekst: "Vrijblijvend advies",
  voetTekst: "Familiebedrijf voor platte daken in Drenthe. Kunststof en bitumen, zinkwerk en shingles. Nieuwbouw, renovatie, service en onderhoud.",

  hero: {
    regels: ["Wij maken het", "dak voor mekaar."],
    tekst: "Familiebedrijf voor platte daken in Drenthe. Eerlijk advies, duurzame daksystemen en bij oplevering een certificaat. Voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Dakdekker op een plat dak, van bovenaf gefotografeerd",
    donker: true,
    punten: ["5,0 op Google", "Certificaat bij oplevering", "Kunststof en bitumen"]
  },

  marquee: ["Platte daken", "Kunststof daken", "Bitumen", "Renovatie", "Nieuwbouw", "Daklekkage", "Onderhoud", "Zinkwerk", "Shingles", "Sedumdaken"],

  spoed: {
    titel: "Spoed of een lekkage?",
    tekst: "Bel ons direct, op werkdagen van 8.00 tot 17.00 uur. We sporen het lek op en vertellen eerlijk hoe het ontstond."
  },

  intro: {
    kicker: "Over Dak Voor Mekaar",
    tekst: "Bij veel daken valt meer te halen. We kijken objectief naar uw dak, adviseren het systeem dat het langst meegaat en werken zo veel mogelijk brandveilig en fossielvrij.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "2021", label: "Opgericht door Martijn en Naomi" },
      { getal: "Certificaat", label: "Bij elke oplevering" },
      { getal: "Gratis", label: "Vrijblijvend advies" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Van een nieuw daksysteem tot onderhoud aan uw huidige dak. Altijd met eerlijk advies vooraf.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuwbouw", soort: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 45%", tekst: "Voor nieuwbouw adviseren we vaak een wit kunststof dak: licht van gewicht, onderhoudsvriendelijk en klaar voor zonnepanelen of sedum.",
        punten: ["Kunststof of bitumen", "Geschikt voor zonnepanelen", "Klaar voor een groendak"] },
      { naam: "Renovatie", soort: "Renovatie", foto: "img/renovatie.jpg", pos: "50% 50%", tekst: "We bekijken uw dak eerst en zetten alle mogelijkheden op een rij. Soms kan het oude dak blijven liggen en bespaart u op slopen.",
        punten: ["Eerst kijken, dan offerte", "Overlagen waar het kan", "Oude mastiek eraf"] },
      { naam: "Service en onderhoud", soort: "Onderhoud", foto: "img/onderhoud.jpg", pos: "50% 40%", tekst: "Periodiek onderhoud verlengt de levensduur van uw dak. Bij de factuur krijgt u foto's, advies en de verwachte levensduur.",
        punten: ["Lekkage opsporen", "Foto's en advies", "Verwachte levensduur"] },
      { naam: "Kunststof daken", soort: "Kunststof", foto: "img/kunststof.jpg", pos: "50% 50%", tekst: "Gelast met hete lucht, zonder open vlam. Wit, dus het weerkaatst zonlicht en houdt de ruimte eronder koeler.",
        punten: ["Geen brandgevaar", "Lichtgewicht", "Makkelijk schoon te houden"] },
      { naam: "Bitumen daken", soort: "Bitumen", foto: "img/bitumen.jpg", pos: "50% 50%", tekst: "Ook in bitumen leggen we de beste systemen, bijvoorbeeld een geïsoleerd 2-laags dak of een wortelwerende toplaag voor sedum.",
        punten: ["2-laags systemen", "Met isolatie", "Wortelwerend voor sedum"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten",
    titel: "Daken van bovenaf",
    tekst: "Een greep uit ons werk in Drenthe en Groningen.",
    items: [
      { foto: "img/p-sedum.jpg", label: "Dakrenovatie", sub: "Plat dak op een woning", pos: "50% 50%" },
      { foto: "img/p-blauw.jpg", label: "Uitbouw", sub: "Nieuw plat dak", pos: "50% 50%" },
      { foto: "img/p-nieuwbouw.jpg", label: "Bedrijfspand", sub: "Platte daken op meerdere niveaus", pos: "40% 50%" },
      { foto: "img/p-schuur.jpg", label: "Renovatie", sub: "Oud dak gestript", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Eerlijk en duidelijk, zodat u weet hoe uw dak ervoor staat.",
    foto: "img/lekkage.jpg", fotoPos: "50% 50%", fotoAlt: "Een plat dak wordt geïnspecteerd",
    stappen: [
      { naam: "Kennismaken", tekst: "Bel of mail ons. We komen vrijblijvend langs om uw dak te bekijken." },
      { naam: "Objectief advies", tekst: "We zetten alle mogelijkheden op een rij en u krijgt een heldere offerte." },
      { naam: "Vakwerk", tekst: "We leggen het dak netjes en volgens afspraak, met A-producten." },
      { naam: "Certificaat", tekst: "Bij oplevering krijgt u een certificaat, zodat u weet wat er op uw dak ligt." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "We hadden lekkage in de serre en Martijn stond de volgende dag al op de stoep om de lekkage te verhelpen. … Na dat de werkzaamheden klaar waren hebben we naast de factuur ook een garantie certificaat meegekregen voor de duur van 10 jaar.", naam: "Arjan B." },
      { tekst: "Door Dak Voor Mekaar heb ik mijn dak weer goed geïsoleerd en voorzien van nieuw dakleer. Mannen werken super netjes en komen hun afspraken na.", naam: "Caroline K." },
      { tekst: "Inmiddels ook een tweede dak laten beplakken met EPDM. Werkt netjes en volgens afspraak. Echte aanrader.", naam: "Haris L." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Martijn en Naomi Bouma",
    rol: "Oprichters van Dak Voor Mekaar, sinds 2021",
    tekst: [
      "Martijn en Naomi begonnen Dak Voor Mekaar op 1 april 2021. Martijn testte door de jaren heen zelf materialen van verschillende leveranciers op kwaliteit en slijtage, en bouwde daar zijn eigen aanpak op.",
      "Het doel: lokaal een sterke partij zijn voor duurzame platte daken, zinkwerk en shingles. We leiden onze mensen goed op, zijn overal voor verzekerd en kiezen waar het kan voor loodvrij en fossielvrij."
    ],
    foto: "img/over.jpg", fotoPos: "40% 30%", fotoAlt: "Dakdekker van Dak Voor Mekaar aan het werk op een plat dak",
    knop: "Stuur Martijn een bericht"
  },

  werkgebied: {
    titel: "Drenthe en Groningen",
    tekst: "Vanuit Bovensmilde werken we voor particulieren en bedrijven in de regio, van Assen tot Groningen."
  },

  faq: [
    { v: "Kunststof of bitumen, wat is beter?", a: "Dat hangt van uw dak af. Voor nieuwbouw adviseren we vaak kunststof: licht, wit en zonder open vlam gelegd. Bitumen passen we nog steeds toe waar dat beter past. We adviseren objectief." },
    { v: "Moet mijn oude dak er helemaal af?", a: "Niet altijd. Een goed liggend bitumen dak kan soms gerenoveerd worden zonder het hele pakket te slopen. Dat scheelt kosten. We kijken altijd eerst." },
    { v: "Wat krijg ik na een reparatie?", a: "Bij de factuur leveren we foto's en advies, zodat u weet hoe het probleem ontstond en hoe lang uw dak nog meegaat." },
    { v: "Kan mijn dak een sedumdak of zonnepanelen dragen?", a: "Een kunststof daksysteem is lichter, waardoor dat later makkelijker kan. Voor sedum leggen we een wortelwerende toplaag." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe lang gaat uw dak nog mee?",
    tekst: "Vraag vrijblijvend advies aan. Martijn komt kijken en vertelt u eerlijk wat er nodig is."
  },

  contact: {
    titel: "Vertel wat er met uw dak is",
    tekst: "Vul het formulier in of bel ons op werkdagen. We nemen snel contact met u op.",
    formTitel: "Advies of offerte",
    onderwerpen: ["Nieuwbouw", "Renovatie", "Daklekkage", "Onderhoud", "Kunststof dak", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het platte dak van de aanbouw lekt en is al oud",
    belofte: "Bereikbaar ma t/m vr 08.00-17.00."
  }
};

// Van Gelderen Bouw & Dakservice (Leeuwarden). Bron: vangelderenbouwendakservice.nl (23-12) + Google (4,4 / 15: score niet getoond).
// Zijn site is in de ik-vorm, maar zonder naam. "Diego" staat alleen in reviews -> niet als aanhef. Hero-foto op zijn eigen site is stock: niet gebruikt.
window.SITE = {
  naam: "Van Gelderen Bouw & Dakservice",
  kortNaam: "Van Gelderen",
  plaats: "Leeuwarden",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Leeuwarden",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png",
  logoVorm: "breed", logoMetNaam: false, logoHoogte: 56,
  kleuren: { brand: "#221f1f", accent: "#e2403a", ink: "#1d1a1a", bg: "#f6f4f3", paper: "#fdfcfb", sand: "#ebe6e4", line: "#dcd5d2", muted: "#685f5d" },
  telefoon: "06 43 73 48 38", telefoonIntl: "31643734838", telBel: "+31643734838",
  email: "info@vangelderenbouwendakservice.nl",
  adres: ["Marsweg 26", "8938 AM Leeuwarden"],
  navCta: "Offerte", ctaTekst: "Offerte aanvragen",
  waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Van Gelderen Bouw & Dakservice uit Leeuwarden: dakrenovatie, dakreparatie, isolatie en nieuwbouw.",

  hero: { donker: true,
    regels: ["Afspraak is", "afspraak. Ook", "op het dak."],
    tekst: "Van Gelderen uit Leeuwarden repareert, vernieuwt en isoleert daken. Met eerlijk advies en een duidelijke offerte vooraf.",
    foto: "img/bezig.jpg", fotoPos: "50% 60%", fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Van Gelderen brandt nieuwe dakbedekking op een aanbouw",
    badge: "Dakdekker in Leeuwarden",
    punten: ["Sinds 2018", "Eerlijk advies", "Reparatie met garantie"]
  },

  marquee: ["Dakrenovatie", "Dakreparatie", "Dakisolatie", "Nieuwbouw", "Platte daken", "Aanbouw en dakkapel"],

  spoed: { titel: "Lekkage?", tekst: "Ik reageer snel, vaak dezelfde dag nog. Bel of stuur een foto." },

  intro: {
    kicker: "Bouw en dakservice",
    tekst: "Ik kijk eerst goed naar uw dak en vertel eerlijk wat er nodig is. U krijgt een heldere offerte, ik houd me aan de afspraak en ik ga pas weg als alles is nagekeken.",
    stats: [{ getal: "2018", label: "Gestart als Van Gelderen" }, { getal: "65+", label: "Opdrachten per jaar" }]
  },

  diensten: {
    titel: "Waar u me voor belt",
    tekst: "Van een lek in de keuken tot het dak van een nieuwe aanbouw.",
    items: [
      { naam: "Dakrenovatie", foto: "img/plat.jpg", pos: "50% 55%",
        tekst: "Is uw dak op, of lekt het steeds opnieuw? Na een grondige inspectie hoort u wat de beste oplossing is.",
        punten: ["Inspectie vooraf", "Heldere planning", "Materiaal dat lang meegaat"] },
      { naam: "Dakreparatie", foto: "img/opstand.jpg", pos: "50% 60%",
        tekst: "Ik zoek waar het lek vandaan komt en pak het daar aan. Zo voorkomt u meer schade.",
        punten: ["Snelle reactie", "Geen onnodig werk", "Met garantie"] },
      { naam: "Dakisolatie", foto: "img/dakkapel.jpg", pos: "50% 45%",
        tekst: "Goed isoleren houdt de warmte binnen. Handig om mee te nemen als het dak toch open gaat.",
        punten: ["Minder warmteverlies", "Combineren met renovatie"] },
      { naam: "Nieuwbouw", foto: "img/hout.jpg", pos: "50% 50%",
        tekst: "Een aanbouw, dakkapel of overkapping? Ik zorg voor een strak en waterdicht dak.",
        punten: ["Aanbouw", "Dakkapel", "Overkapping"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten", titel: "Kijk maar van boven",
    tekst: "Een paar daken die ik heb gemaakt.",
    items: [
      { foto: "img/uitbouw.jpg", label: "Aanbouw met lichtkoepel", sub: "Nieuw plat dak", pos: "50% 45%" },
      { foto: "img/overkapping.jpg", label: "Overkapping", sub: "Strak afgewerkt", pos: "50% 45%" },
      { foto: "img/huis.jpg", label: "Garage en aanbouw", sub: "Nieuwe dakbedekking", pos: "40% 55%" },
      { foto: "img/keuken.jpg", label: "Buitenkeuken", sub: "Ook kleine daken", pos: "50% 60%" },
      { foto: "img/hout.jpg", label: "Aanbouw met houten gevel", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werk ik",
    tekst: "Duidelijk en persoonlijk, van begin tot eind.",
    foto: "img/plat.jpg", fotoAlt: "Plat dak met nieuwe dakbedekking", fotoPos: "50% 50%",
    stappen: [
      { naam: "Inspectie", tekst: "Ik kom kijken en leg uit wat er aan de hand is." },
      { naam: "Offerte", tekst: "U krijgt een heldere offerte, zonder verrassingen achteraf." },
      { naam: "Uitvoering", tekst: "Ik werk met goed materiaal en houd u op de hoogte." },
      { naam: "Controle", tekst: "Ik lever pas op als alles is nagekeken en klopt." }
    ]
  },

  reviews: {
    titel: "Klanten vertellen",
    items: [
      { tekst: "Hij komt zijn afspraken netjes na en legt alles duidelijk uit, zodat er achteraf geen verrassingen zijn. Echt een vakman!", naam: "Joost" },
      { tekst: "Super snel mijn dak gerepareerd had een kleine lekkage in de keuken. Al snel was ik aan de beurt echt super geregeld en alles netjes afgewerkt!", naam: "Keeve S." },
      { tekst: "Wij hadden met de zaak lekkage, Van Gelderen heeft het netjes gemaakt hardstikke blij mee!", naam: "Van der Kolk Vloerenshop" }
    ]
  },

  over: {
    kicker: "Over mij", navNaam: "Over mij",
    titel: "Eén vakman, korte lijnen",
    rol: "Van Gelderen Bouw & Dakservice, Leeuwarden",
    tekst: [
      "In 2018 begon ik met Van Gelderen. Sindsdien doe ik ruim 65 opdrachten per jaar, van kleine reparaties tot complete renovaties.",
      "Ik luister naar wat u wilt, denk mee en geef eerlijk advies. Aan de planning en het budget houd ik me gewoon."
    ],
    foto: "img/hero-m.jpg", fotoPos: "45% 50%", fotoAlt: "Van Gelderen legt dakbedekking op een aanbouw",
    knop: "Stuur een bericht"
  },

  faq: [
    { v: "Hoe snel kunt u komen bij een lekkage?", a: "Ik reageer snel, vaak dezelfde dag nog. Stuur gerust alvast een foto via WhatsApp." },
    { v: "Weet ik vooraf wat het kost?", a: "Ja. Na de inspectie krijgt u een duidelijke offerte, zonder verrassingen achteraf." },
    { v: "Krijg ik garantie op een reparatie?", a: "Ja, op dakreparaties krijgt u garantie. De voorwaarden bespreek ik vooraf met u." },
    { v: "Doet u ook kleine klussen?", a: "Ja, van een kleine reparatie tot een compleet nieuw dak." }
  ],

  band: { foto: "img/uitbouw.jpg", fotoPos: "50% 45%", titel: "Klaar voor een goed dak?", tekst: "Vraag direct een offerte aan. Bellen of appen mag ook." },

  contact: {
    titel: "Vertel wat er speelt",
    tekst: "Beschrijf kort uw dak of lekkage, of stuur direct een WhatsApp met een foto.",
    formTitel: "Offerte aanvragen",
    onderwerpen: ["Dakreparatie", "Dakrenovatie", "Dakisolatie", "Nieuwbouw"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de afvoer van mijn dakkapel",
    belofte: "Ik neem zo snel mogelijk contact met u op."
  }
};

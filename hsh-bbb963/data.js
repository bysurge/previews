// HSH Schilderwerken B.V. (Hoofddorp). Bron: hshschilderwerken.nl + Google (4,6 / 15). Zie content.md.
// Alle foto's eigen (headers + projectpagina's van hun site). Geen 06 of WhatsApp: kanaal e-mail, geen WhatsApp-knoppen.
// Eén 1-sterreview (verf liet los) niet getoond; alleen de positieve reviews met tekst.
window.SITE = {
  naam: "HSH Schilderwerken",
  kortNaam: "HSH Schilderwerken",
  plaats: "Hoofddorp",
  vak: "Schilder",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoWit: "img/logo-wit.png",
  logoHoogte: 42,
  kleuren: { brand: "#0f2c47", accent: "#1f8a68" },
  telefoon: "023 562 0753",
  telBel: "+31235620753",
  whatsapp: false,
  email: "info@hshschilderwerken.nl",
  adres: ["Debbemeerstraat 10", "2131 HE Hoofddorp"],
  google: { score: "4,6", aantal: "15" },
  voetTekst: "Schildersbedrijf uit Hoofddorp, sinds 1997. Binnen- en buitenschilderwerk, onderhoud, glaszetten, wandafwerking en spuitwerk in Noord-Holland en omstreken.",

  hero: {
    regels: ["Schilderwerk", "met korte", "lijnen."],
    tekst: "Sinds 1997 schilderwerk, glas en spuitwerk voor woningen, villa's, kantoren, scholen en ziekenhuizen in Noord-Holland.",
    foto: "img/hero-spuitwerk.jpg", fotoPos: "50% 40%", fotoPosMobiel: "72% 50%", donker: true,
    fotoAlt: "Schilder van HSH spuit een witte trap",
    punten: ["Sinds 1997", "VCA-gecertificeerd", "Lid van OnderhoudNL"]
  },

  marquee: ["Buitenschilderwerk", "Binnenschilderwerk", "Onderhoud", "Glaszetten", "Wandafwerking", "Spuitwerk op locatie", "Eigen spuitcabine"],

  intro: {
    kicker: "Over HSH",
    tekst: "Een directeur, een projectleider en zo'n dertig vakmensen. Korte lijnen, heldere afspraken en schilderwerk waar we trots op zijn.",
    stats: [
      { getal: "1997", label: "Opgericht" },
      { getal: "±30", label: "Medewerkers" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "VCA", label: "Veilig gecertificeerd" }
    ]
  },

  keurmerken: [
    { naam: "OnderhoudNL", sub: "Aangesloten lid", logo: "img/onderhoudnl.png" },
    { naam: "VCA", sub: "Veiligheid Checklist Aannemers", logo: "img/vca.png" },
    { naam: "Vrije Universiteit", sub: "Preferred supplier schilder- en glaswerk" }
  ],
  keurmerkenTitel: "Erkend en vertrouwd",

  diensten: {
    titel: "Alles voor uw pand, binnen en buiten",
    tekst: "Van één woning tot een compleet kantorencomplex. U krijgt altijd advies op maat over kleuren en materialen.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/buiten.jpg", pos: "50% 60%",
        tekst: "Goed schilderwerk verlengt de levensduur van uw gevel, kozijnen en deuren. Tijdig onderhoud voorkomt zorgen later.",
        punten: ["Advies over kleur en materiaal", "Woningen en villa's", "Kantoren en bedrijfspanden"] },
      { naam: "Binnenschilderwerk", foto: "img/binnen.jpg",
        tekst: "Kleur en materiaal bepalen de sfeer. We gaan met u aan tafel en stellen samen een advies op maat op.",
        punten: ["Muren, plafonds, deuren en kozijnen", "Woning, kantoor of zorginstelling", "Advies over kleur en sfeer"] },
      { naam: "Onderhoud", foto: "img/kerk-hoogwerker.jpg", pos: "50% 55%",
        tekst: "Degelijk schilderwerk verlengt de levensduur en verlaagt op termijn de kosten. Met een meerjarencontract bent u ervan af.",
        punten: ["Meerjarencontract mogelijk", "Voor VvE's en vastgoedbeheerders", "Ook kerken en zorggebouwen"] },
      { naam: "Glaszetten", foto: "img/glas.jpg", pos: "60% 40%",
        tekst: "We leveren en plaatsen alle soorten glas, van glasschade tot het projectmatig plaatsen van beglazing.",
        punten: ["Isolerende en brandwerende beglazing", "Enkel glas en glas in lood", "Van glasschade tot projecten"] },
      { naam: "Wandafwerking", foto: "img/wand.jpg",
        tekst: "De wandafwerking bepaalt de sfeer van uw huis. We maken een advies op maat uit de enorme keuze aan kleuren en materialen.",
        punten: ["Schilderen en behangen", "Vliesbehang", "Advies op maat"] },
      { naam: "Spuitwerk", foto: "img/spuitcabine.jpg",
        tekst: "In onze moderne spuitcabine of bij u op locatie: wanden, kozijnen, ramen en deuren in elke kleur en glans.",
        punten: ["Eigen spuitcabine", "Spuitwerk op locatie", "Speciaal opgeleide spuiters"] }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Een greep uit ons werk",
    tekst: "Van een nieuwbouwvilla in Aalsmeer tot de medische faculteit van de VU.",
    items: [
      { foto: "img/p-aalsmeer.jpg", label: "Nieuwbouw woning", sub: "Aalsmeer, voor NOWA architecten", pos: "40% 50%" },
      { foto: "img/p-kerk.jpg", label: "Willem de Zwijgerkerk", sub: "Amsterdam, buitenschilderwerk", pos: "45% 50%" },
      { foto: "img/p-trap.jpg", label: "Trap en hal", sub: "Nieuwbouw woning Aalsmeer" },
      { foto: "img/p-paardenstal.jpg", label: "Paardenstal", sub: "Voor Johlex bouw", pos: "45% 50%" },
      { foto: "img/p-villa-amsterdam.jpg", label: "Villa", sub: "Amsterdam" },
      { foto: "img/p-olvg.jpg", label: "OLVG-west bijgebouw", sub: "Buitenschilderwerk gevels", pos: "60% 50%" },
      { foto: "img/p-noordwijk.jpg", label: "Villa", sub: "Noordwijk, binnen en buiten" },
      { foto: "img/p-vu.jpg", label: "VU Medische Faculteit", sub: "5e en 6e verdieping geschilderd", pos: "40% 50%" }
    ]
  },

  reviews: {
    titel: "Wat opdrachtgevers zeggen",
    items: [
      { tekst: "Uiterst professioneel bedrijf met oog voor detail. Goede communicatie, denkt met klant mee.", naam: "Erik" },
      { tekst: "Een top bedrijf! Kwalitatief hoogstaand en goede afspraken mee te maken.", naam: "Arno S." },
      { tekst: "Mooi bedrijf en superstrak werk!", naam: "Eric S." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Van schilder tot eigenaar",
    rol: "Özkan Sahingöz, directeur sinds 2009",
    tekst: [
      "HSH werd in 1997 opgericht door Paul Huurman. In 2009 nam Özkan Sahingöz het bedrijf over; hij werkte er toen zelf als schilder.",
      "Inmiddels werken er zo'n dertig mensen, vast en flexibel. Op kantoor zitten de directeur, de calculator en projectleider en de administratie. Dat zorgt voor korte lijnen en heldere communicatie met onze opdrachtgevers.",
      "We investeren continu in onze medewerkers, want gemotiveerde en goed opgeleide vakmensen maken het verschil."
    ],
    foto: "img/schilder-vu.jpg", fotoPos: "50% 40%", fotoAlt: "Schilder van HSH aan het werk in een kantoorruimte",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Noord-Holland en omstreken",
    tekst: "Vanuit Hoofddorp werken we in de hele regio. Hier waren we onder andere aan het werk:",
    plaatsen: ["Hoofddorp", "Amsterdam", "Aalsmeer", "Amstelveen", "Uithoorn", "De Kwakel", "Kudelstaart", "Heemstede", "Lisse", "Noordwijk", "Warmond", "Roelofarendsveen"]
  },

  faq: [
    { v: "Werken jullie voor particulieren én bedrijven?", a: "Ja. Onze opdrachtgevers zijn kantoren, scholen, ziekenhuizen, VvE-beheerders en aannemers, maar ook particulieren met een woning of villa." },
    { v: "Kunnen jullie het onderhoud voor ons regelen?", a: "Zeker. Met een meerjarencontract nemen we het schilderwerk van uw pand of complex helemaal uit handen." },
    { v: "Doen jullie ook glas?", a: "Ja, we leveren en plaatsen alle soorten glas: isolerend, brandwerend, enkel glas en glas in lood, van glasschade tot hele projecten." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Plannen voor uw pand?",
    tekst: "Vraag een offerte aan of stel uw vraag. We denken graag met u mee."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Onderhoud / meerjarencontract", "Glaszetten", "Wandafwerking", "Spuitwerk"]
  }
};

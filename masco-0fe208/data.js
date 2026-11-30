// Masco Schilders BV (Maastricht). Bron: mascoschilders.nl + Google (4,6 / 9). Zie content.md en google.md.
// Foto's: eigen site + eigen Google-profiel. Geen 06 / WhatsApp: kanaal e-mail, vast nummer als bel-knop.
window.SITE = {
  naam: "Masco Schilders",
  kortNaam: "Masco",
  plaats: "Maastricht",
  vak: "Schilder",
  titelExtra: "Schildersbedrijf in Maastricht",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#1b2a38", accent: "#1d9ad6" },
  telefoon: "043 362 55 79",
  telBel: "+31433625579",
  whatsapp: false,
  email: "info@mascoschilders.nl",
  adres: ["Sortieweg 66a", "6219 NT Maastricht"],
  kvk: "14616947",
  google: { score: "4,6", aantal: "9" },
  ctaTekst: "Offerte aanvragen",
  navCta: "Offerte",
  voetTekst: "Familiebedrijf voor binnen- en buitenschilderwerk, restauratie en onderhoud in Maastricht. Vakmanschap is meesterschap.",

  hero: {
    regels: ["Vakmanschap", "is meesterschap."],
    tekst: "Allround schildersbedrijf uit Maastricht: onderhoud, wandafwerking en restauratie. Van woonhuis tot kasteel en rijksmonument.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/burght.jpg", fotoPosMobiel: "45% 50%",
    fotoAlt: "Gerenoveerde salon met kroonluchters en lijstwerk",
    donker: true,
    punten: ["Familiebedrijf, drie generaties", "Ruim 50 jaar ervaring", "Ook ecologische verf"]
  },

  marquee: ["Binnenschilderwerk", "Buitenschilderwerk", "Restauratie", "Decoratief schilderwerk", "Behang", "Winterschilder", "Vloer- en dakcoatings", "Ecologische verf"],

  intro: {
    kicker: "Masco Schilders",
    tekst: "Met een team van enthousiaste, geschoolde vaklieden leveren we een compleet pakket: van advies tot uitvoering. Voor particulieren, bedrijven, VvE's, kerken en monumenten.",
    stats: [
      { getal: "50+", tel: 50, label: "Jaar ervaring" },
      { getal: "3", label: "Generaties familiebedrijf" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "10 jaar", label: "GlansGarant" }
    ]
  },

  diensten: {
    titel: "Van woonkamer tot monument",
    tekst: "We passen waar het kan de nieuwste technieken toe, zoals lak- en latexspuiten en nevelarm spuitwerk.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Binnenschilderwerk", foto: "img/binnen.jpg", pos: "50% 40%",
        tekst: "Muren, plafonds, deuren en kozijnen strak afgewerkt. Ook in de winter, als winterschilder.",
        punten: ["Muren en plafonds", "Lak- en latexspuitwerk", "Winterschilder"] },
      { naam: "Buitenschilderwerk", foto: "img/particulier.jpg", pos: "50% 50%",
        tekst: "Gevels, kozijnen en deuren beschermd en weer als nieuw, van woonhuis tot horecapand.",
        punten: ["Gevels en kozijnen", "Particulier en zakelijk", "VvE's ontzorgd"] },
      { naam: "Restauratie en decoratief", foto: "img/restauratie.jpg", pos: "50% 40%",
        tekst: "Monumentaal binnen- en buitenschilderwerk, ornamenten, decoratieve technieken en bladgoud vergulden.",
        punten: ["(Rijks)monumenten en kerken", "Ornamenten en decoratief werk", "Bladgoud vergulden"] },
      { naam: "Behang", foto: "img/behang.jpg", pos: "50% 50%",
        tekst: "Voor alle soorten behangwerk kunt u ook bij ons terecht, van rustig dessin tot fotobehang.",
        punten: ["Alle soorten behang", "Fotobehang", "Woning en bedrijf"] },
      { naam: "Ecologische verf", foto: "img/particulier-2.jpg", pos: "50% 50%",
        tekst: "Natuurverf op basis van lijnolie, plantaardige en minerale grondstoffen: beter voor milieu en gezondheid, en het hout blijft jarenlang beschermd.",
        punten: ["Lijnolie- en minerale verf", "Duurzaam en gezond", "Lang beschermd hout"] },
      { naam: "Onderhoud en GlansGarant", foto: "img/vve.jpg", pos: "50% 50%",
        tekst: "Meerjarige onderhoudsplannen en -abonnementen. Met GlansGarant heeft u 10 jaar een perfect geschilderd huis, zonder geregel.",
        punten: ["Meerjaren-onderhoudsplan", "GlansGarant", "Ook vloer- en dakcoatings"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten",
    titel: "Werk waar we trots op zijn",
    tekst: "Van een kasteel in een slotgracht tot de crypte van de Onze Lieve Vrouwebasiliek.",
    items: [
      { foto: "img/burght-2.jpg", label: "Kasteel de Burght", sub: "Renovatie", pos: "50% 45%" },
      { foto: "img/crypte.jpg", label: "Crypte OLV-basiliek", sub: "Restauratie", pos: "50% 50%" },
      { foto: "img/wapen.jpg", label: "Familiewapen", sub: "Restauratief schilderwerk", pos: "50% 50%" },
      { foto: "img/horeca.jpg", label: "Horeca", sub: "Buitenschilderwerk", pos: "50% 50%" },
      { foto: "img/crypte-werk.jpg", label: "Crypte OLV-basiliek", sub: "Vakwerk met de hand", pos: "50% 40%" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De schilders waren zeer professioneel. Werkte zeer netjes, na het einde van de klus lag er geen enkele druppel verf in de woning. … Op dit bedrijf kun je bouwen.", naam: "Brigitte P." },
      { tekst: "Prima bedrijf, zeer aan te bevelen. Goed advies zowel in het voortraject als tijdens de uitvoering. Er wordt vakwerk geleverd!!", naam: "Marcel W." },
      { tekst: "Heel tevreden over kwaliteit en snelheid waarmee het werk is uitgevoerd.", naam: "Marc C." }
    ]
  },

  over: {
    kicker: "Historie", navNaam: "Over ons",
    titel: "Maastrichtse Schilders Combinatie",
    rol: "Familiebedrijf, drie generaties",
    tekst: [
      "MASCO staat voor MAastrichtse SChilders COmbinatie. Het familiebedrijf werd drie generaties geleden opgericht, toen vooral voor particulieren. Kwaliteit stond toen al voorop.",
      "Inmiddels zijn we een allround bedrijf met ruim 50 jaar ervaring, dat waar mogelijk de nieuwste technieken toepast. Foto's van uw pand kunnen we ter plaatse digitaal inkleuren, zodat u het eindresultaat al ziet."
    ],
    foto: "img/bus-kasteel.jpg", fotoPos: "40% 60%", fotoAlt: "Bus van Masco Schilders bij een kasteel",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Werken jullie ook in de winter?", a: "Ja. Binnenschilderwerk doen we ook graag in de winter, als winterschilder." },
    { v: "Wat is GlansGarant?", a: "Een onderhoudsabonnement: 10 jaar een perfect geschilderd huis, zonder geregel en zonder financiële verrassingen." },
    { v: "Kunnen jullie met ecologische verf werken?", a: "Ja. We werken met natuurverf op basis van lijnolie, plantaardige en minerale grondstoffen." },
    { v: "Doen jullie ook monumenten?", a: "Zeker. Kerken, kastelen en rijksmonumenten, inclusief decoratieve technieken en bladgoud vergulden." }
  ],

  band: {
    foto: "img/bus-plein.jpg", fotoPos: "50% 55%",
    titel: "Een kleurrijke oplossing voor uw pand",
    tekst: "Vraag een vrijblijvende offerte of adviesgesprek aan."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen snel contact met u op.",
    formTitel: "Aanvraag",
    onderwerpen: ["Binnenschilderwerk", "Buitenschilderwerk", "Restauratief/decoratief", "Behang", "Ecologische verf", "GlansGarant", "Vloer- en dakcoatings"],
    voorbeeld: "Bijvoorbeeld: onze kozijnen en voordeur zijn toe aan een nieuwe verflaag",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

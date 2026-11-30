// Kleverwal Schilderwerken B.V. (Apeldoorn). Bron: kleverwal.nl (projecten, vakwerk, onderhoudsplan). Zie content.md.
// Google 5,0 uit maar 2 reviews: bewust geen score of reviewblok. Alle foto's zijn eigen projectfoto's van hun site, geen stock.
window.SITE = {
  naam: "Kleverwal Schilderwerken",
  kortNaam: "Kleverwal",
  plaats: "Apeldoorn",
  vak: "Schilder",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#2f1d3a", accent: "#7fae4f" },
  telefoon: "055 541 5140",
  telBel: "+31555415140",
  whatsapp: false,
  email: "info@kleverwal.nl",
  adres: ["Loudonstraat 75", "7332 BA Apeldoorn"],
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Kleurrijk & kwaliteit. Schilderwerk, wandafwerking, glaszetten en onderhoud voor particulieren, bedrijven en overheden in Apeldoorn en omgeving.",

  hero: {
    regels: ["Kleurrijk", "& kwaliteit."],
    tekst: "Vakbekwame schilders en glaszetters uit Apeldoorn. Van één deur tot het oude stadhuis: binnen, buiten, gevels en bijzondere wandafwerkingen.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "50% 55%",
    donker: true,
    fotoAlt: "Klassiek bakstenen pand met vers geschilderde kozijnen en groene deur",
    punten: ["Binnen, buiten en gevelwerk", "Eigen steigers en hoogwerkers", "Ook klein werk"]
  },

  marquee: ["Binnenschilderwerk", "Buitenschilderwerk", "Gevelwerk", "Spuitwerk", "Behang en wandafwerking", "Glaszetten", "Houtrotherstel", "Vergulden en marmeren", "Meerjarig onderhoud"],

  intro: {
    kicker: "Over Kleverwal",
    tekst: "De basis van Kleverwal Schilderwerken zijn de mensen: vakbekwame schilders en glaszetters die weten wat er van hen verwacht wordt en de wensen van de klant kennen. Gesteund door een degelijke organisatie."
  },

  diensten: {
    titel: "Vakwerk in elke vorm",
    tekst: "Voor particulieren, horeca, VvE's, kerken en overheden. Wij beschikken over kamersteigers, opbouwsteigers, spuitinstallaties en hoogwerkers, dus werken op hoogte is geen probleem.",
    items: [
      { naam: "Schilderwerk", foto: "img/schilder-werk.jpg", pos: "50% 40%",
        tekst: "Binnen en buiten, van kozijnen en deuren tot complete gevels en appartementencomplexen.",
        punten: ["Binnen- en buitenschilderwerk", "Gevelwerk en spuitwerk", "Ook klein werk: één deur, raam of plafond"] },
      { naam: "Wandafwerking", foto: "img/groene-wand.jpg", pos: "50% 50%",
        tekst: "Hierin mogen we ons met recht specialisten noemen: veel verschillende afwerkingen, kennis en creatief inzicht.",
        punten: ["Traditioneel behangwerk", "Glasweefsel wandbekleding", "Speciaal behang"] },
      { naam: "Oude technieken", foto: "img/trap-goud.jpg", pos: "50% 50%",
        tekst: "Verschillende medewerkers beheersen ambachtelijke technieken die je nog maar weinig ziet.",
        punten: ["Vergulden en verzilveren", "Marmeren", "Houtimitaties"] },
      { naam: "Glas en houtrot", foto: "img/luiken.jpg", pos: "50% 50%",
        tekst: "Glaszetten is onze tweede specialiteit. En houtrot herstellen we vakkundig, zodat de verf weer jaren blijft zitten.",
        punten: ["Glaszetten en kleine beglazing", "Houtrotherstel", "Verzekeringswerk"] }
    ],
    meer: [
      { naam: "Afschermen", tekst: "Panden afgeschermd met heaters, zodat we in de juiste temperatuur en vochtigheid kunnen schilderen. Ervaring voor o.a. Rijksgebouwendienst en Gemeente Apeldoorn." },
      { naam: "Meerjarig onderhoud", tekst: "Samen met GlansGarant: uw huis blijvend in topconditie, zonder hoge uitgaven ineens." },
      { naam: "Klein werk", tekst: "Een nieuw geplaatste deur of een kozijn met een beschadiging? Bel of mail het gewoon door." }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Ons werk in Apeldoorn",
    tekst: "Van horeca tot het oude stadhuis. Sleep door de foto's.",
    items: [
      { foto: "img/stadhuis.jpg", label: "Oude gemeentehuis Apeldoorn", sub: "Binnen/buiten, gevelwerk" },
      { foto: "img/rembrandt.jpg", label: "Rembrandt", sub: "Behang, binnen, spuitwerk" },
      { foto: "img/villa.jpg", label: "Kozijnen en gevel", sub: "Buitenschilderwerk" },
      { foto: "img/notaris.jpg", label: "Grand café De Notaris", sub: "Voorgevel en houtwerk" },
      { foto: "img/kerk.jpg", label: "Wilhelminakerk Beemte Broekland", sub: "Binnenschilderwerk" },
      { foto: "img/appartementen.jpg", label: "Appartementencomplex", sub: "Kozijnen en gevelwerk" },
      { foto: "img/prive-trap.jpg", label: "Privéwoning", sub: "Hoogglans binnenschilderwerk" },
      { foto: "img/jules-verne.jpg", label: "Restaurant Jules Verne", sub: "Buitenschilderwerk" },
      { foto: "img/marktstraat-wand.jpg", label: "Marktstraat", sub: "Bijzondere kleuren, behang en spuitwerk" },
      { foto: "img/steigerdoek.jpg", label: "Steiger Regentesselaan", sub: "Groot steigerdoek" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk en degelijk, met het juiste materiaal voor elke klus.",
    foto: "img/behang.jpg", fotoPos: "50% 40%", fotoAlt: "Strak afgewerkte hal met stalen spanten",
    stappen: [
      { naam: "Afspraak", tekst: "We komen graag langs om te laten zien wat Kleverwal voor u kan betekenen." },
      { naam: "Voorbereiding", tekst: "Steigers, hoogwerkers of afscherming: we zorgen voor de juiste omstandigheden." },
      { naam: "Vakwerk", tekst: "Schilders, behangers en glaszetters die hun vak verstaan." },
      { naam: "Oplevering", tekst: "Een pand dat er weer mooi en verzorgd uitziet." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmensen met een degelijke organisatie",
    rol: "Kleverwal Schilderwerken B.V., Apeldoorn",
    tekst: [
      "Bij Kleverwal draait alles om de mensen: vakbekwame schilders en glaszetters die weten wat er van hen verwacht wordt. Een aantal van hen beheerst ook oude technieken als vergulden, marmeren en houtimitaties.",
      "We werken voor particulieren, horeca, VvE's, kerken en overheden, met opdrachtgevers als de Rijksgebouwendienst en de Gemeente Apeldoorn."
    ],
    foto: "img/schilder-werk-2.jpg", fotoPos: "40% 50%", fotoAlt: "Schilder van Kleverwal aan het werk",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Doen jullie ook kleine klussen?", a: "Ja. Het schilderen van een deur, raam of plafond, bijvoorbeeld na het plaatsen van een nieuwe deur. Geef het telefonisch of per e-mail door." },
    { v: "Kunnen jullie op hoogte werken?", a: "Zeker. We hebben kamersteigers, opbouwsteigers, spuitinstallaties en diverse hoogwerkers." },
    { v: "Werken jullie voor verzekeringen?", a: "Ja, ook voor verzekeringswerkzaamheden zijn we inzetbaar." },
    { v: "Bieden jullie meerjarig onderhoud?", a: "Ja, samen met GlansGarant: een meerjarig onderhoudsplan zodat uw huis blijvend in topconditie is." }
  ],

  band: {
    foto: "img/stadhuis-2.jpg", fotoPos: "50% 50%",
    titel: "Uw pand weer mooi en verzorgd?",
    tekst: "Neem contact op. We maken graag een afspraak om te laten zien wat we voor u kunnen doen."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen zo snel mogelijk contact met u op. Bellen of mailen kan natuurlijk ook.",
    onderwerpen: ["Binnenschilderwerk", "Buitenschilderwerk", "Wandafwerking", "Glas of houtrot", "Klein werk"],
    voorbeeld: "Bijvoorbeeld: kozijnen en voordeur aan de voorkant schilderen"
  }
};

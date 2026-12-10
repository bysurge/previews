// TK Daktechniek, Bussum (het Gooi). Bron: tkdaktechniek.nl (10-12) + Google (4,9 uit 56). Zie content.md.
// Alleen eigen foto's (dronefoto's en werkfoto's van hun site + Google-profiel).
window.SITE = {
  naam: "TK Daktechniek",
  kortNaam: "TK Daktechniek",
  plaats: "Bussum",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in het Gooi en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 56,
  kleuren: { brand: "#17181c", accent: "#e3b324" },
  telefoon: "06 44 40 10 57",
  telefoonIntl: "31644401057",
  telBel: "+31644401057",
  email: "info@tkdaktechniek.nl",
  adres: ["Landstraat 81", "1404 JH Bussum"],
  google: { score: "4,9", aantal: "56" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur foto's via WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekker voor platte en hellende daken, lood- en zinkwerk, onderhoud en verduurzaming. Ook 24/7 bij lekkage en stormschade.",

  hero: {
    regels: ["Uw dak,", "zonder zorgen."],
    tekst: "Dé specialist in platte en hellende daken. Thierry en zijn team combineren ambachtelijk vakmanschap met moderne technieken, voor een dak waar u jarenlang op kunt vertrouwen.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "40% 50%",
    fotoAlt: "Wit huis met een nieuw oranje pannendak, gerenoveerd door TK Daktechniek",
    donker: true,
    punten: ["Plat en hellend dak", "24/7 bij spoed", "Reactie binnen 24 uur"]
  },

  marquee: ["Hellend dak", "Plat dak", "Bitumen", "Dakpannen", "Lood en zink", "Dakgoten", "Lekkage", "Stormschade", "Onderhoud", "Isolatie"],

  spoed: {
    titel: "Lekkage of stormschade? Wij komen direct.",
    tekst: "Wij zijn 24/7 bereikbaar en plaatsen zo nodig eerst een noodafdichting. Voor uw verzekering leveren we foto's en een rapport aan.",
    knop: "Bel 06 44 40 10 57"
  },

  intro: {
    kicker: "TK Daktechniek",
    tekst: "Goed dakwerk maakt het verschil tussen een huis dat simpelweg staat en een woning die écht beschermd is. Daarom krijgt elk dak, groot of klein, bij ons de aandacht die het verdient. Met eerlijk advies en zonder verrassingen achteraf.",
    stats: [
      { getal: "4,9", label: "Op Google (56 reviews)" },
      { getal: "24/7", label: "Bereikbaar bij spoed" },
      { getal: "24 uur", label: "Reactie op uw aanvraag" },
      { getal: "A-kwaliteit", label: "Materialen" }
    ]
  },

  diensten: {
    titel: "Complete dakoplossingen",
    tekst: "Voor woningen en bedrijfspanden. Van een losse dakpan tot een volledige dakvernieuwing, altijd met A-kwaliteit materialen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Hellend dak", foto: "img/hellend.jpg", pos: "50% 50%",
        tekst: "Aanleg, renovatie en reparatie van pannendaken, met keramische of betonnen pannen en een strakke afwerking.",
        punten: ["Nieuwe pannendaken", "Renovatie en lekkageherstel", "Isolatie binnen of buiten"] },
      { naam: "Plat dak", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Waterdichte platte daken voor woningen, aanbouwen, garages en bedrijfspanden. Bitumen, of kunststof als branden niet mag.",
        punten: ["Bitumen dakbedekking", "Kunststof zonder open vuur", "Met de juiste isolatie"] },
      { naam: "Spoed dakdekker", foto: "img/spoed.jpg", pos: "50% 40%",
        tekst: "Lekkage door storm of zware regen? We komen zo snel mogelijk, dichten het af en herstellen daarna definitief.",
        punten: ["24/7 bereikbaar", "Directe noodafdichting", "Hulp bij uw verzekeringsclaim"] },
      { naam: "Lood- en zinkwerk", foto: "img/zink.jpg", pos: "50% 45%",
        tekst: "Loodslabben, zinken dakgoten, kilgoten en hemelwaterafvoer. Maatwerk voor een waterdichte aansluiting.",
        punten: ["Loodslabben bij schoorsteen en dakkapel", "Zinken goten en regenpijpen", "Herstel van bestaand werk"] },
      { naam: "Periodiek onderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "We controleren dak, goten, schoorsteen en aansluitingen, en herstellen kleine gebreken voordat ze groot worden.",
        punten: ["Dakinspectie en controle", "Dak en goten reinigen", "Behoud van uw garantie"] },
      { naam: "Verduurzaming", foto: "img/verduurzaming.jpg", pos: "50% 50%",
        tekst: "Isolatie voor platte en hellende daken, en uw dak klaar voor zonnepanelen. Comfortabeler wonen, lagere energiekosten.",
        punten: ["Dakisolatie", "Voorbereiding zonnepanelen", "Te combineren met renovatie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons vakwerk in de praktijk",
    tekst: "Van complete dakrenovaties in Soest, Hilversum en Bussum tot lekkageherstel en nieuwe dakbedekking.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuw pannendak van bovenaf", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Renovatie hoekwoning", sub: "Hellend dak", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Nieuwe folie en panlatten", sub: "Tijdens de renovatie", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Steiger staat, dak gaat eraf", sub: "Dakvernieuwing", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Strak afgewerkt pannendak", sub: "Oplevering", pos: "50% 30%" }
    ]
  },

  garantie: {
    kicker: "Transparant",
    titel: "Van start tot oplevering weet u waar u aan toe bent",
    tekst: "Duidelijke afspraken, heldere communicatie en een vaste planning. Van de eerste inspectie tot de oplevering houden we u op de hoogte van elke stap.",
    lijst: {
      titel: "Waarom kiezen voor TK Daktechniek",
      punten: ["Transparante prijzen, geen verborgen kosten", "Advies op maat voor ieder type dak", "Snelle reactie, ook bij spoed", "Ervaren dakdekkers, veilig werken", "Foto's meesturen voor een snelle prijsindicatie"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "'s Ochtends contact opgenomen mbt daklekkage en wateroverlast na de storm … dezelfde dag zijn ze nog langsgekomen. Het dak werd snel en zorgvuldig geïnspecteerd, het probleem direct verholpen en helder advies gegeven.", naam: "Thomas R." },
      { tekst: "TK heeft mijn dak en dakkapel volledig gedaan, flinke klus maar het is gelukt. En het resultaat mag er zeker zijn! … altijd direct reactie of een belletje, weekend of niet.", naam: "Jules L." },
      { tekst: "Een dakpan was van het dak gewaaid en een andere dakpan zat helemaal los. Ondanks dat het waarschijnlijk geen interessante klus was heeft Thierry dit op zeer korte termijn naar tevredenheid opgelost.", naam: "Nick V." },
      { tekst: "Topper! 's avonds contact opgenomen, volgende dag komen kijken en een paar dagen later onze lichtkoepels vervangen. Snel, beleefd en een meer dan prima prijs.", naam: "Eefje B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Kwalitatief dakwerk, voor iedereen bereikbaar",
    tekst: [
      "Vanuit die overtuiging is TK Daktechniek opgericht. Thierry en zijn team van ervaren dakdekkers combineren ambachtelijk vakmanschap met moderne technieken, en werken veilig, efficiënt en met materialen die jarenlang meegaan.",
      "We luisteren naar uw wensen, bekijken elke situatie nauwkeurig en houden ons aan afspraken. Geen verrassingen en geen onnodige kosten: alleen eerlijk dakwerk."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Bus van TK Daktechniek bij een klus",
    knop: "Bel Thierry gerust"
  },

  werkwijze: {
    titel: "Zo gaat het in zijn werk",
    tekst: "Snel duidelijkheid, zonder gedoe.",
    stappen: [
      { naam: "Aanvraag", tekst: "U vult het formulier in of appt foto's van uw dak. We reageren doorgaans binnen 24 uur." },
      { naam: "Beoordeling", tekst: "We bekijken uw situatie en bellen zo nodig even voor extra details." },
      { naam: "Prijs of inspectie", tekst: "U krijgt een duidelijke prijsindicatie, of we plannen een dakinspectie." },
      { naam: "Uitvoering", tekst: "Bij akkoord plannen we het werk in op een moment dat u uitkomt." }
    ]
  },

  werkgebied: {
    titel: "Actief in het Gooi en ver daarbuiten",
    tekst: "We werken door heel Nederland, en regelmatig in deze plaatsen. Woont u ergens anders? Geen probleem, we komen ook graag bij u langs.",
    plaatsen: ["Bussum", "Hilversum", "Naarden", "Laren", "Blaricum", "Baarn", "Soest", "Loosdrecht", "Weesp", "Muiden", "Almere", "Amsterdam", "Diemen", "Utrecht", "Bilthoven", "Zeist", "Maarssen", "Breukelen", "Mijdrecht", "Amersfoort", "Nijkerk"]
  },

  faq: [
    { v: "Hoe snel reageren jullie op een offerteaanvraag?", a: "Doorgaans binnen 24 uur. Stuur gerust foto's mee, dan kunnen we nauwkeuriger adviseren." },
    { v: "Kunnen jullie met spoed komen bij lekkage?", a: "Ja, we zijn 24/7 bereikbaar. Zo nodig plaatsen we eerst een tijdelijke oplossing om verdere schade te voorkomen." },
    { v: "Helpen jullie met de verzekering?", a: "Ja. We kunnen foto's, rapporten en omschrijvingen aanleveren voor uw schadeclaim." },
    { v: "Bitumen of kunststof op mijn platte dak?", a: "Bitumen passen we in zo'n 90% van onze projecten toe: sterk, waterdicht en lang mee. Mag er geen open vuur gebruikt worden, dan kiezen we kunststof dat met hete lucht wordt verwerkt." },
    { v: "Waarom periodiek onderhoud?", a: "Kleine beschadigingen verergeren ongemerkt. Regelmatig onderhoud houdt uw dak waterdicht en is vaak ook nodig om de garantie op dakbedekking te behouden." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Klaar om uw dak in topconditie te brengen?",
    tekst: "Eerlijk advies en een oplossing die precies past bij uw dak. Vraag vandaag nog een vrijblijvende offerte aan."
  },

  contact: {
    titel: "Vrijblijvende offerte",
    tekst: "Vertel kort wat er speelt. Foto's via WhatsApp maken het inschatten makkelijker.",
    onderwerpen: ["Lekkage of spoed", "Hellend dak", "Plat dak", "Lood en zink", "Onderhoud", "Isolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dakpannen losgewaaid na de storm",
    belofte: "Doorgaans binnen 24 uur reactie, altijd vrijblijvend."
  }
};

// Sosef Schilderwerken BV / Sosef Totaalonderhoud (Almere). Bron: sosef-schilderwerken.nl + Google (4,8 / 22), 30-11-2026.
// Alleen e-mail (vast nummer 036, geen 06/WhatsApp). Alle foto's van hun eigen site (projecten + voor/na), geen stock.
window.SITE = {
  naam: "Sosef Schilderwerken",
  kortNaam: "Sosef",
  plaats: "Almere",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoHoogte: 40,
  kleuren: { brand: "#17314f", accent: "#e0aa2a" },
  telefoon: "036 529 63 01",
  telBel: "+31365296301",
  whatsapp: false,
  email: "info@sosef-totaalonderhoud.nl",
  adres: ["Randstad 22-16", "1316 BX Almere"],
  google: { score: "4,8", aantal: "22" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Schilderwerk en vastgoedonderhoud voor woningen, VvE's en bedrijven. Eigen schilders en timmermannen, vanuit Almere. Sinds 2002.",

  hero: {
    regels: ["Wij denken", "in generaties,", "niet in kwartalen."],
    tekst: "Onderhoudsschilderwerk binnen en buiten, met eigen schilders en timmermannen. Voor woningen, VvE's en bedrijfspanden. Voorspelbaar onderhoud, zonder zorgen.",
    foto: "img/hero-complex.jpg", fotoPos: "50% 55%", fotoPosMobiel: "62% 55%", donker: true,
    fotoAlt: "Appartementencomplex met groene binnentuin onder een blauwe lucht",
    punten: ["Sinds 2002", "Eigen schilders en timmermannen", "Eén vast aanspreekpunt"]
  },

  marquee: ["Onderhoudsschilderwerk", "Binnen en buiten", "Spuitwerk", "Behang en glasweefsel", "Meerjarenonderhoudsplannen", "Klein bouwkundig onderhoud", "Isolatieglas"],

  intro: {
    kicker: "Over Sosef",
    tekst: "Geen vestigingen, afdelingen of managementlagen. Bij Sosef spreekt u altijd direct de mensen die uw onderhoud regelen, van de eerste inspectie tot de laatste kwast.",
    stats: [
      { getal: "2002", label: "Opgericht door Edwin Sosef" },
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "22", tel: 22, label: "Reviews op Google" },
      { getal: "Eigen", label: "Schilders en timmermannen" }
    ]
  },

  keurmerkenTitel: "Erkend en aangesloten",
  keurmerken: [
    { naam: "VCA", sub: "Gecertificeerd", logo: "img/km-vca.png" },
    { naam: "OnderhoudNL", sub: "Garantie", logo: "img/km-onderhoudnl.png" },
    { naam: "VvE Belang", logo: "img/km-vvebelang.png" }
  ],

  diensten: {
    titel: "Onderhoud voor het hele gebouw",
    tekst: "Naast traditioneel schilderwerk pakt Sosef al het onderhoud aan de binnen- en buitenschil op. Eén partij, één aanspreekpunt.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/na-001.jpg", pos: "50% 45%", soort: "Buitenschilderwerk",
        tekst: "Gevels, kozijnen en deuren weer strak in de verf, zodat uw pand jaren beschermd is tegen weer en wind." },
      { naam: "Binnenschilderwerk", foto: "img/na-005.jpg", pos: "50% 50%", soort: "Binnenschilderwerk",
        tekst: "Wanden, plafonds, deuren en trappenhuizen. Voor woningen, kantoren en scholen." },
      { naam: "Spuitwerk en wandafwerking", foto: "img/na-003.jpg", pos: "50% 40%", soort: "Spuitwerk en wandafwerking",
        tekst: "Strak spuitwerk en verschillende soorten wandafwerking, zoals behang en glasweefsel." },
      { naam: "Meerjarenonderhoudsplannen", foto: "img/kantoor-gevel.jpg", pos: "50% 50%", soort: "Meerjarenonderhoudsplan (MJOP)",
        tekst: "Sosef stelt uw MJOP op en bewaakt het. Zo weet u vooraf wat er moet gebeuren en wat het kost." },
      { naam: "Klein bouwkundig onderhoud", foto: "img/woonblok.jpg", pos: "50% 50%", soort: "Klein bouwkundig onderhoud",
        tekst: "Eigen timmermannen voor herstelwerk, plus servicewerk na lekkages en inbraakschade." },
      { naam: "Isolatieglas", foto: "img/complex-speeltuin.jpg", pos: "50% 50%", soort: "Isolatieglas",
        tekst: "Leveren en plaatsen of vervangen van isolatieglas, mooi te combineren met het schilderwerk." }
    ],
    meer: [
      { naam: "Samen met ketenpartners", tekst: "Ook stucwerk, elektra, cv, dakbedekking, groenvoorziening en zonwering, geregeld via één aanspreekpunt." },
      { naam: "Reiniging en glasbewassing", tekst: "Een schoon gebouw blijft langer mooi. Ook dat neemt Sosef uit handen." }
    ]
  },

  voorNa: {
    titel: "Het Sosef Effect",
    tekst: "Sleep over de foto. Links zoals het was, rechts nadat Sosef is geweest.",
    items: [
      { naam: "Gevel", voor: "img/voor-001.jpg", na: "img/na-001.jpg" },
      { naam: "Lokaal", voor: "img/voor-005.jpg", na: "img/na-005.jpg" },
      { naam: "Trappenhuis", voor: "img/voor-008.jpg", na: "img/na-008.jpg" },
      { naam: "Interieur", voor: "img/voor-003.jpg", na: "img/na-003.jpg" }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Uit ons werk",
    tekst: "Van appartementencomplexen tot winkelpanden en kantoren: een greep uit het werk van Sosef.",
    items: [
      { foto: "img/aan-het-water.jpg", label: "Appartementen aan het water" },
      { foto: "img/complex-groen.jpg", label: "Woongebouw met binnentuin" },
      { foto: "img/bankgebouw.jpg", label: "Kantoorpand" },
      { foto: "img/winkelpassage.jpg", label: "Winkelpassage" },
      { foto: "img/bibliotheek.jpg", label: "Bibliotheek" },
      { foto: "img/woonblok.jpg", label: "Woonblok" }
    ]
  },

  werkwijze: {
    kicker: "Resultaatgericht onderhoud",
    titel: "Voorspelbaar onderhoud zonder zorgen",
    tekst: "Met Resultaatgericht Vastgoed Onderhoud (RVGO) houdt Sosef uw gebouw in topconditie, tegen de laagste kosten op langere termijn.",
    foto: "img/aan-het-water.jpg", fotoPos: "50% 40%", fotoAlt: "Appartementencomplex aan het water",
    stappen: [
      { naam: "Inventariseren", tekst: "We brengen uw wensen en eisen in kaart en maken ze meetbaar." },
      { naam: "Kostenraming", tekst: "U krijgt een globale kostenraming, die we samen bespreken en zo nodig bijstellen." },
      { naam: "Onderhoudsplan", tekst: "Een onderhoudsscenario met activiteitenplan, inclusief keuring en inspectie." },
      { naam: "Uitvoeren en bewaken", tekst: "Wij voeren uit, bewaken de kwaliteit en handelen reparatieverzoeken af. Minder werk van het werk voor u." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vooraf een duidelijke prijsopgaaf en die ook tijdens de werkzaamheden gevolgd wordt. … De opgewekte en eerlijke schilders leveren kwaliteit waardoor alles er weer voor vele jaren tip top uit ziet.", naam: "Peter S." },
      { tekst: "Zeer professioneel bedrijf, Sosef schilderwerken maakt echt kwaliteit! … Flexibele werknemers, die niet te beroerd zijn om iets extra's te doen. Aanrader!", naam: "Franco A." },
      { tekst: "Fantastische partij. Leveren kwaliteit werk tegen een scherpe prijs! Inmiddels al meerdere keren gebruik gemaakt van hun diensten, kan ze iedereen aanbevelen!", naam: "Alex B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Edwin Sosef",
    rol: "Directeur en eigenaar sinds de oprichting in 2002",
    tekst: [
      "Edwin is het vaste aanspreekpunt: hij houdt de dagelijkse leiding over de werkzaamheden en is eindverantwoordelijk. Samen met projectleider Robin Steur zorgt hij voor het juiste onderhoud op het juiste moment.",
      "Robin calculeert, bereidt voor en begeleidt projecten tot de oplevering, en is gespecialiseerd in kleinere klussen, ook voor particulieren. Korte lijnen, geen managementlagen."
    ],
    foto: "img/complex-groen.jpg", fotoPos: "50% 50%", fotoAlt: "Woongebouw met binnentuin",
    badge: "img/logo-icoon.png", badgeVrij: true,
    knop: "Neem contact op"
  },

  faq: [
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Naast VvE's en bedrijven helpt Sosef ook particulieren. Projectleider Robin is gespecialiseerd in kleinere projecten." },
    { v: "Wat is een MJOP?", a: "Een meerjarenonderhoudsplan: een planning van het onderhoud aan uw gebouw voor de komende jaren, met de kosten erbij. Sosef stelt het op en bewaakt het." },
    { v: "Wat is RVGO?", a: "Resultaatgericht Vastgoed Onderhoud. In plaats van losse klussen spreken we vooraf de gewenste kwaliteit af en houden we uw gebouw daar op, ook met langdurige prestatiecontracten." },
    { v: "Kunnen jullie ook ander onderhoud regelen?", a: "Ja. Sosef heeft eigen schilders en timmermannen, en regelt met vaste ketenpartners ook stucwerk, elektra, cv, dakbedekking, groenvoorziening en zonwering." }
  ],

  band: {
    foto: "img/hero-complex.jpg", fotoPos: "50% 45%",
    titel: "Onderhoud waar u niet meer naar om hoeft te kijken?",
    tekst: "Vraag een offerte aan of laat Sosef u terugbellen. U spreekt direct de juiste mensen."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er moet gebeuren. Sosef neemt zo snel mogelijk contact met u op. Liever bellen? Dat kan natuurlijk ook.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Spuitwerk en wandafwerking", "Meerjarenonderhoudsplan (MJOP)", "Klein bouwkundig onderhoud", "Isolatieglas", "Anders"],
    voorbeeld: "Bijvoorbeeld: kozijnen en voordeur van ons appartementencomplex schilderen",
    belofte: "Sosef neemt zo snel mogelijk contact met u op."
  }
};

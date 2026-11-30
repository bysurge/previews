// Zwiggelaar Dakwerken (Enschede). Bron: zwiggelaardakwerken.nl (alle menupagina's) + Google (5,0 / 24), opgehaald 30-11-2026. Zie content.md.
// Alle foto's zijn eigen foto's (hun site + hun Google-profiel). Geen 06/WhatsApp -> whatsapp: false. Adres alleen van Google.
window.SITE = {
  naam: "Zwiggelaar Dakwerken",
  kortNaam: "Zwiggelaar",
  plaats: "Enschede",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 40,
  kleuren: { brand: "#17191c", accent: "#d08a2e" },
  telefoon: "053 78 10 051",
  telBel: "+31537810051",
  whatsapp: false,
  email: "info@zwiggelaardakwerken.nl",
  adres: ["Atletenstraat 26", "7535 AV Enschede"],
  google: { score: "5,0", aantal: "24" },
  ctaTekst: "Gratis dakinspectie",
  navCta: "Offerte",
  voetTekst: "Dakdekker in Enschede en omgeving, gespecialiseerd in bitumen daken. Voor particulieren en bedrijven. Bereikbaar ma t/m vr van 08:00 tot 17:00.",

  hero: {
    regels: ["Een plat dak", "waar u jaren", "op bouwt."],
    tekst: "Dakdekker in Enschede voor particulieren en bedrijven. Lekkage, reparatie, renovatie of een compleet nieuw bitumen dak: vakkundig gelegd en met garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-mobiel.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Dronefoto van een groot bedrijfsdak met nieuwe bitumen dakbedekking",
    donker: true,
    punten: ["Gratis dakinspectie", "24/7 spoedservice bij lekkage", "15+ jaar ervaring"]
  },

  marquee: ["Bitumen", "Daklekkage", "Dakreparatie", "Dakrenovatie", "Nieuwe dakbedekking", "PIR-isolatie", "Dakinspectie", "Onderhoud", "Particulier en zakelijk"],

  spoed: {
    titel: "Lekkage? Bel direct.",
    tekst: "Onze spoedservice staat dag en nacht klaar. Eerst een tijdelijke afdichting, daarna een duurzame reparatie."
  },

  intro: {
    kicker: "Zwiggelaar Dakwerken",
    tekst: "Of het nu om een kleine reparatie gaat of een volledig nieuw dak: wij staan klaar voor particulieren én bedrijven in Enschede en omgeving. Met vakmanschap, snelheid en eerlijke prijzen.",
    stats: [
      { getal: "15+", label: "Jaar ervaring met platte daken" },
      { getal: "500+", label: "Klanten geholpen" },
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "Gratis", label: "Dakinspectie met duidelijke rapportage" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een snelle reparatie tot een compleet vernieuwd dak. Specialist in bitumen, met of zonder leislag.",
    items: [
      { naam: "Daklekkage verhelpen", soort: "Spoed", foto: "img/lekkage.jpg", pos: "50% 60%",
        tekst: "Een lekkage komt altijd onverwacht. We komen direct langs, dichten eerst tijdelijk af om schade te beperken en herstellen het dak daarna duurzaam.",
        punten: ["24/7 spoedservice", "Gratis eerste inspectie", "Advies om herhaling te voorkomen"], knop: "Lekkage melden" },
      { naam: "Dakreparaties", soort: "Reparatie", foto: "img/reparatie.jpg", pos: "50% 55%",
        tekst: "Scheuren, blazen of loslatende naden? We sporen zwakke plekken op en repareren uw bitumendak met hoogwaardige materialen.",
        punten: ["Controle van naden en afvoeren", "Reparatie met hoogwaardig bitumen", "Garantie op de reparatie"] },
      { naam: "Dakrenovatie", soort: "Renovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "Is repareren niet meer genoeg, dan vernieuwen we de dakbedekking én waar nodig het houtbeschot eronder. Zo krijgt uw dak een tweede leven.",
        punten: ["Oude dakbedekking eraf", "Aangetast houtbeschot vervangen", "Garantie op materiaal en vakmanschap"] },
      { naam: "Nieuwe dakbedekking", soort: "Nieuw dak", foto: "img/nieuw.jpg", pos: "50% 55%",
        tekst: "Voor een woonhuis, loods of groot bedrijfspand. We adviseren over materiaal en isolatie en zorgen voor een strak resultaat dat jaren meegaat.",
        punten: ["Bitumen, kunststof of andere oplossingen", "PIR-isolatie voor platte daken", "Fabrieks- en uitvoeringsgarantie"] },
      { naam: "Dakinspectie en onderhoud", soort: "Onderhoud", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Met regelmatige controle ziet u problemen aankomen voordat ze ontstaan. Kleine gebreken lossen we meteen op.",
        punten: ["Gratis dakinspectie met rapportage", "Periodiek onderhoudsplan op maat", "Persoonlijk advies"] }
    ]
  },

  voorNa: {
    titel: "Een dak maakt het verschil",
    tekst: "Hoe we het aantroffen, en hoe we het achterlieten.",
    items: [
      { naam: "Golfplaten vervangen", voor: "img/voor1.jpg", na: "img/na1.jpg" },
      { naam: "Oud leislagdak vernieuwd", voor: "img/voor2.jpg", na: "img/na2.jpg" },
      { naam: "Rot houtbeschot hersteld", voor: "img/voor3.jpg", na: "img/na3.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Ons werk",
    titel: "Daken die er weer jaren tegen kunnen",
    tekst: "Van bedrijfspand tot uitbouw: een greep uit ons werk in Enschede en omgeving.",
    items: [
      { foto: "img/p1.jpg", label: "Bedrijfsdak", sub: "Nieuwe dakbedekking, klaar voor zonnepanelen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Bedrijfspand", sub: "Compleet vernieuwd plat dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Woonhuis", sub: "Bitumen rond dakkapel en lichtstraten", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Uitbouw", sub: "Strak afgewerkt plat dak", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "PIR-isolatie", sub: "Geïsoleerd vóór de nieuwe dakbedekking", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijk vanaf het eerste contact. Korte lijnen, eerlijke communicatie.",
    foto: "img/werkwijze.jpg", fotoPos: "50% 50%", fotoAlt: "Plat dak met nieuwe dakbedekking en lichtkoepel bij een woonhuis",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken uw dak, sporen zwakke plekken op en vertellen eerlijk wat er nodig is." },
      { naam: "Advies en offerte", tekst: "Persoonlijk advies over materiaal en aanpak, met een duidelijke offerte." },
      { naam: "Vakkundige uitvoering", tekst: "Onze vakmensen leggen uw dak strak en netjes, en laten alles schoon achter." },
      { naam: "Garantie", tekst: "Op al onze werkzaamheden krijgt u garantie. Zo weet u zeker dat uw dak goed zit." }
    ]
  },

  garantie: {
    kicker: "Waarom wij", navNaam: "Waarom wij",
    titel: "Betrouwbaar, ook als het spoed is",
    tekst: "Wij zorgen voor zekerheid, veiligheid en kwaliteit: altijd eerlijk en transparant, met heldere communicatie en snel handelen wanneer het erop aankomt.",
    lijst: {
      titel: "Daarom Zwiggelaar",
      punten: [
        "Meer dan 15 jaar ervaring met dakwerk",
        "Spoedservice: snel ter plaatse bij lekkage",
        "Garantie op onze werkzaamheden",
        "Gratis en vrijblijvende dakinspectie",
        "Persoonlijk advies en oplossingen op maat",
        "Voor particulieren en bedrijven"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Zwiggelaar Dakwerken heeft bij ons fantastisch werk geleverd. Vanaf het eerste contact verlopen de lijnen kort en helder. … Ze werken netjes, laten alles schoon achter en de communicatie is eerlijk en transparant.", naam: "Niels Tangenberg" },
      { tekst: "Professionals! Heldere communicatie, vakkundig advies en heeft de juiste oplossing, zelfs bij wijzigingen vlak voor en tijdens de renovatie. Leveren strak werk en alles wordt keurig achtergelaten.", naam: "Twan Boeijink" },
      { tekst: "Ricardo denkt goed mee, komt zijn afspraken na en heeft scherpe tarieven. Aanrader!", naam: "Ricky Wierink" },
      { tekst: "Zeer tevreden over het werk van Zwiggelaar dakwerken, houdt goed contact. Prijs is prima, kwaliteit is top. Denkt overal in mee en heeft alles snel geregeld voor ons.", naam: "Arjan Van Nunen" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap met een doel",
    rol: "Dakdekker voor particulieren en bedrijven, vanuit Enschede",
    tekst: [
      "Zwiggelaar Dakwerken is opgericht met één doel: dakwerk leveren waar mensen écht op kunnen vertrouwen. Elke dag werken onze vakmensen aan duurzame en veilige daken.",
      "We combineren precisie en betrouwbaarheid met een persoonlijke aanpak. Geen half werk, maar een dak waar u de komende jaren geen omkijken meer naar heeft."
    ],
    foto: "img/over.jpg", fotoPos: "45% 60%", fotoAlt: "Bus van Zwiggelaar Dakwerken",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Neem contact op"
  },

  faq: [
    { v: "Mijn bitumendak heeft scheuren of blazen. Wat nu?", a: "Zon en temperatuurwisselingen laten bitumen uitdrogen en scheuren, en opgesloten lucht of vocht geeft blazen. Kleine schade kan tot lekkage leiden. Laat het op tijd bekijken: de dakinspectie is gratis." },
    { v: "Er blijft water op mijn platte dak staan. Is dat erg?", a: "Stilstaand water versnelt de veroudering van bitumen en vergroot de kans op lekkage. Vaak ligt het aan een verstopte afvoer of te weinig afschot. Wij zoeken de oorzaak en lossen het op." },
    { v: "Repareren of renoveren?", a: "Bij losse scheuren of naden is een reparatie vaak genoeg. Heeft het dak zijn levensduur bereikt of is het houtbeschot aangetast, dan is een renovatie verstandiger. Na de inspectie adviseren we eerlijk." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja. Van woonhuis en uitbouw tot loods en groot bedrijfspand: we werken voor particulieren en bedrijven in Enschede en omgeving." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie aan. U krijgt een duidelijke rapportage en eerlijk advies."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort waar het om gaat. We nemen zo snel mogelijk contact met u op. Bij spoed: bel direct.",
    formTitel: "Offerte aanvragen",
    onderwerpen: ["Daklekkage", "Dakreparatie", "Dakrenovatie", "Nieuwe dakbedekking", "Dakinspectie en onderhoud", "Anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op onze uitbouw, er staan blazen in en na regen blijft water staan",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

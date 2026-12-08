// D. Klander DAK (Echt). Bron: dklanderdak.nl (8-12) + Google (5,0 / 35). Zie content.md en google.md.
// Voornaam eigenaar staat alleen in reviews (Dennis), niet als eigenaar op hun site: daarom overal "D. Klander DAK".
// Geen KvK en geen werkgebied op hun site: weggelaten. Alleen eigen foto's (site + Google).
window.SITE = {
  naam: "D. Klander DAK",
  kortNaam: "Klander DAK",
  plaats: "Echt",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#0f2438", accent: "#4f9ad8", ink: "#0c1c2c" },
  telefoon: "06 16 49 11 26",
  telefoonIntl: "31616491126",
  telBel: "+31616491126",
  email: "info@dklanderdak.nl",
  adres: ["Dijkveldstraat 53", "6102 VP Echt"],
  google: { score: "5,0", aantal: "35" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis offerte",
  waTekst: "Stuur een bericht",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "D. Klander DAK uit Echt: familiebedrijf in platte daken (bitumen en PVC), pannendaken en dakonderhoud. Ma t/m vr 7.30 - 17.30, za 9.00 - 17.30.",

  hero: {
    regels: ["Platte daken,", "vakkundig gelegd."],
    tekst: "Familiebedrijf met ruim 15 jaar ervaring in bitumen en PVC daken, pannendaken en dakonderhoud. Met 10 jaar garantie en een gratis dakinspectie.",
    foto: "img/hero.jpg", fotoPos: "50% 62%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "55% 40%",
    fotoAlt: "Nieuw plat dak met bitumen dakbedekking, gelegd door D. Klander DAK",
    donker: true,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "VCA-VOL gecertificeerd"]
  },

  marquee: ["Platte daken", "Bitumen APP en SBS", "PVC-dakbedekking", "Pannendaken", "Dakonderhoud", "Dakreparaties", "Garages en aanbouwen", "Dakkapellen", "Bedrijfshallen"],

  intro: {
    kicker: "Over D. Klander DAK",
    tekst: "Een familiebedrijf dat u ontzorgt en hoogstaand vakwerk levert. We werken alleen met topsegment dakmaterialen en nemen altijd binnen 24 uur contact met u op.",
    stats: [
      { getal: "15+", tel: 15, label: "Jaar ervaring" },
      { getal: "10 jaar", label: "Garantie" },
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "24 uur", label: "Altijd binnen 24 uur contact" }
    ]
  },

  diensten: {
    titel: "Gespecialiseerd in platte daken",
    tekst: "Van woningen en garages tot bedrijfshallen en flatgebouwen. Nieuw dak, renovatie of onderhoud: we beginnen met een gratis dakinspectie.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Een compleet nieuw daksysteem of uw bestaande dak renoveren of overlagen, met APP- of SBS-bitumen. Wind- en waterdicht voor minstens 15 tot 20 jaar.",
        punten: ["Nieuw daksysteem", "Renoveren of overlagen", "APP en SBS"] },
      { naam: "PVC-dakbedekking", foto: "img/pvc.jpg", pos: "50% 50%",
        tekst: "PVC is duurzaam, sterk, waterdicht en uv-bestendig, en vraagt weinig onderhoud. We leggen het aan en repareren het.",
        punten: ["Aanleg", "Reparatie", "Weinig onderhoud"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 45%",
        tekst: "Compleet nieuwe pannendaken en renovatie van bestaande, met keramische of betonnen pannen. Ook gebarsten of poreuze pannen vervangen we.",
        punten: ["Nieuwe pannendaken", "Renovatie", "Pannen vervangen"] },
      { naam: "Onderhoud en reparatie", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Dakgoten schoonmaken, dakafvoeren vrijmaken, nokvorsten en schoorsteen nakijken en kleine reparaties. Zo voorkomt u lekkages.",
        punten: ["Periodiek onderhoud", "Kleine reparaties", "Dakgoten en afvoeren"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Een greep uit daken die we de afgelopen tijd hebben gelegd.",
    items: [
      { foto: "img/p1.jpg", label: "Groot plat dak strak afgewerkt", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Plat dak op een aanbouw vernieuwd", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Plat dak met lichtkoepel", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Pannendak op een dakkapel", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Rond plat dak netjes afgewerkt", sub: "Bitumen", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid", navNaam: "Garantie",
    titel: "10 jaar garantie",
    tekst: "U krijgt 10 jaar garantie op ons werk. We zijn VCA-VOL gecertificeerd en werken uitsluitend met topsegment dakmaterialen en gecertificeerde vakmensen.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Gratis dakinspectie en offerte",
        "Altijd binnen 24 uur contact",
        "Service voor, tijdens en na het werk",
        "VCA-VOL gecertificeerd",
        "Topsegment dakmaterialen"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Hij heeft ons complete platte dak vernieuwd, inclusief nieuw dakbeschot, isolatie, verbeterde hemelwaterafvoer … Alles is netjes, vakkundig en toekomstbestendig uitgevoerd.", naam: "Maarten B." },
      { tekst: "Dennis Klander heeft de werkzaamheden (145m2 platdak) naar volle tevredenheid en professioneel uitgevoerd. Hij maakt duidelijke afspraken, is flexibel, denkt mee en werkt netjes.", naam: "Wim S." },
      { tekst: "Het hele traject is heel prettig verlopen. Vanaf het eerste bezoek om te kijken wat er allemaal gedaan moest worden, tot en met het eindresultaat. Ik ben heel tevreden.", naam: "Monique S." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Betrouwbaar, deskundig en professioneel",
    rol: "D. Klander DAK, Echt",
    tekst: [
      "D. Klander DAK is een familiebedrijf met ruim 15 jaar ervaring. Onze missie: u ontzorgen en hoogstaand vakwerk leveren.",
      "We zijn gespecialiseerd in platte daken van woningen, bedrijfshallen, flatgebouwen, garages, aanbouwen, dakkapellen, carports en tuinhuisjes. En we blijven ons ontwikkelen in producten en innovatieve daksystemen."
    ],
    foto: "img/over.jpg", fotoPos: "50% 30%", fotoAlt: "De eigenaar van D. Klander DAK",
    knop: "Stuur een bericht"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. We brengen de staat van uw dak gratis en deskundig in kaart. Daarna krijgt u een vrijblijvende offerte." },
    { v: "Wat is het verschil tussen APP en SBS?", a: "APP-bitumen is eenvoudig te verwerken en goed bestand tegen hoge temperaturen. SBS is soepeler, rekt mee met de constructie en hecht erg goed. We adviseren wat het beste bij uw dak past." },
    { v: "Hoe lang gaat een nieuw plat dak mee?", a: "Met nieuwe bitumen of PVC dakbedekking kunt u minstens 15 tot 20 jaar zorgeloos van uw dak genieten. Daarbij krijgt u 10 jaar garantie." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 7.30 tot 17.30 uur en zaterdag van 9.00 tot 17.30 uur. We nemen altijd binnen 24 uur contact met u op." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Dakdekker nodig?",
    tekst: "Vraag snel en eenvoudig een gratis dakinspectie aan. Ma t/m za staan we voor u klaar."
  },

  contact: {
    titel: "Gratis offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen altijd binnen 24 uur contact met u op.",
    onderwerpen: ["Nieuw plat dak", "Dak renoveren", "Pannendak", "Onderhoud", "Lekkage", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het platte dak van de garage moet vernieuwd worden",
    belofte: "We nemen binnen 24 uur contact met u op."
  }
};

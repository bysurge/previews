// HS Dakwerken (Best). Bron: hsdakwerken.nl (8-12) + Google (4,8 / 118). Eigenaar Harrie (genoemd in een review op hun eigen homepage).
// Alleen eigen foto's (site + Google-profiel). Logo = hun eigen PNG, wit gemaakt voor de footer.
window.SITE = {
  naam: "HS Dakwerken",
  plaats: "Best",
  vak: "Dakdekker",
  titelExtra: "Platte daken, lekkages en dakisolatie in Best en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 58,
  logoWit: "img/logo-wit.png",
  kleuren: { brand: "#16222e", accent: "#2b8fd0" },
  telefoon: "06 26 57 56 65",
  telefoonIntl: "31626575665",
  email: "info@hsdakwerken.nl",
  adres: ["Jan de Rijpstraat 17", "5684 ED Best"],
  google: { score: "4,8", aantal: "118" },
  ctaTekst: "Gratis dakinspectie",
  navCta: "Dakinspectie",
  waTekst: "Stuur een foto",
  voetTekst: "Allround dakdekkersbedrijf uit Best, sinds 2008. Platte daken, pannendaken, dakisolatie en dakkapellen, met minimaal 12,5 jaar garantie op een nieuw plat dak.",

  hero: {
    regels: ["Altijd een", "waterdichte oplossing."],
    tekst: "HS Dakwerken uit Best repareert lekkages, isoleert en vervangt platte en hellende daken. Snel geschakeld, een eerlijke prijs en netjes opgeleverd.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Nieuw plat dak van HS Dakwerken van bovenaf gezien",
    donker: true,
    punten: ["Gratis dakinspectie", "12,5 jaar garantie op een nieuw plat dak", "Sinds 2008"]
  },

  marquee: ["Daklekkage", "Dakisolatie", "Dakreparatie", "Plat dak vervangen", "Bitumen", "Pannendaken", "Dakkapellen", "Dakkoepels", "Gratis dakinspectie"],

  spoed: {
    titel: "Daklekkage? We zijn 24/7 bereikbaar",
    tekst: "Bel direct, of app een foto van de lekkage. We schakelen snel om verdere schade te voorkomen."
  },

  intro: {
    kicker: "Over HS Dakwerken",
    tekst: "Een allround dakdekkersbedrijf waar service en vakkennis voorop staan. Particulieren en ondernemers komen bij ons terug, en vertellen het door.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google, uit 118 reviews" },
      { getal: "12,5 jaar", label: "Garantie op een nieuw plat dak" },
      { getal: "2008", label: "Eigen bedrijf, in het vak sinds 1998" },
      { getal: "24/7", label: "Bereikbaar bij daklekkage" }
    ]
  },

  diensten: {
    titel: "Alles op en rond uw dak",
    tekst: "Van een kleine reparatie tot een compleet nieuw dak. Het begint altijd met een gratis inspectie.",
    items: [
      { naam: "Daklekkage", soort: "Daklekkage", foto: "img/lekkage.jpg", pos: "40% 50%",
        tekst: "Lekkage op een plat dak of pannendak? We sporen de oorzaak op en repareren snel en duurzaam, van scheuren tot dakdoorvoeren en randafwerking.",
        punten: ["24/7 bereikbaar", "Platte daken en pannendaken", "Snelle reactie"] },
      { naam: "Plat dak vervangen", soort: "Plat dak vervangen", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Een nieuw bitumen dak met nieuwe dakranden, afgestemd op uw dak. Met hoogwaardige materialen van gerenommeerde leveranciers.",
        punten: ["Minimaal 12,5 jaar garantie", "Eigen garantiecertificaat", "Ook dakkoepels"] },
      { naam: "Dakisolatie", soort: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Bespaar op stookkosten en houd kou en hitte buiten. We isoleren uw dak, ook met dunne isolatiefolie als het dakniveau niet omhoog kan.",
        punten: ["Lager energieverbruik", "Geen gedoe met dakhoogte", "Comfortabel binnenklimaat"] },
      { naam: "Dakreparatie", soort: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 40%",
        tekst: "Loodflappen, boeiboorden, dakpannen of een versleten dakkapel: we repareren het vakkundig en volgens afspraak.",
        punten: ["Lood- en zinkwerk", "Boeiboorden vervangen", "Pannendaken"] },
      { naam: "Dakkapellen", soort: "Dakkapel", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Meer ruimte en daglicht op zolder. Een prefab dakkapel, in één dag geplaatst, of een dakkapel helemaal op maat.",
        punten: ["Prefab in 1 dag geplaatst", "Ook op maat", "15 jaar garantie op prefab"] },
      { naam: "Gratis dakinspectie", soort: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Voordat we beginnen, controleren we uw dak gratis en vrijblijvend: isolatie, pannen, dakbedekking en aansluitingen.",
        punten: ["Gratis en vrijblijvend", "Eerlijk advies", "Duidelijke offerte"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken van HS Dakwerken",
    tekst: "Voor particulieren, bedrijven, woningbouwverenigingen en aannemers in Best en omgeving.",
    items: [
      { foto: "img/p-overkapping.jpg", label: "Overkapping en lekkage", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p-luchtfoto.jpg", label: "Nieuw plat dak", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p-groot.jpg", label: "Groot plat dak", sub: "Zakelijk project", pos: "50% 50%" },
      { foto: "img/p-lift.jpg", label: "Pannendak", sub: "Met daklift", pos: "50% 50%" },
      { foto: "img/p-metaal.jpg", label: "Strak afgewerkt", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Snel geschakeld en duidelijk vooraf.",
    foto: "img/werk.jpg", fotoPos: "50% 35%", fotoAlt: "Dakdekker van HS Dakwerken aan het werk op een plat dak",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail. We reageren snel en plannen een inspectie." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak en geven eerlijk advies." },
      { naam: "Duidelijke offerte", tekst: "Een overzichtelijke offerte met een eerlijke prijs." },
      { naam: "Netjes uitgevoerd", tekst: "Volgens afspraak, en alles netjes opgeleverd." }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "Minimaal 12,5 jaar garantie",
    tekst: "HS Dakwerken geeft eigen garantiecertificaten uit. Zo heeft u altijd een passende garantie en onderhoudscontract op het dak dat wij leggen.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Gratis en vrijblijvende dakinspectie",
        "Minimaal 12,5 jaar garantie op een nieuw plat dak",
        "Eigen garantiecertificaat",
        "Hoogwaardige materialen",
        "24/7 bereikbaar bij lekkage",
        "Beste prijs-kwaliteitverhouding"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Op een donderdagavond contact opgenomen, op vrijdag een reactie met voorstel voor een inspectie op maandag. … Hij zorgde voor een waterdicht dak voorafgaand aan de regen.", naam: "Andy v.d. V." },
      { tekst: "Harrie is vriendelijk en rekent een eerlijke prijs. Er werd netjes gewerkt en alles gebeurde volgens afspraak.", naam: "Elise H." },
      { tekst: "Ze hebben het dak van onze overkapping vakkundig gemaakt en daarnaast een lekkage netjes verholpen. … Een betrouwbaar bedrijf dat ik zeker kan aanbevelen.", naam: "Geert V." },
      { tekst: "Harrie en zijn collega’s zijn professioneel, betrouwbaar en vriendelijk en ze werken netjes en goed.", naam: "Jolanda v. D.", sterren: 4 }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Sinds 2008 een eigen dakdekkersbedrijf",
    rol: "Harrie, eigenaar van HS Dakwerken",
    tekst: [
      "Sinds 1998 in de dakdekkersbranche, en in 2008 begonnen met een eigen bedrijf, met eigen ideeën over hoe het beter kan.",
      "Dagelijks werken we aan verschillende soorten daken en materialen, voor particulieren, bedrijven, woningbouwverenigingen en aannemers. Gevestigd in Best, en een langere afstand is geen probleem."
    ],
    foto: "img/team.jpg", fotoPos: "40% 55%", fotoAlt: "De bussen van HS Dakwerken bij een klus",
    knop: "App Harrie"
  },

  werkgebied: {
    titel: "Best en omgeving",
    tekst: "We werken vooral in de regio Best en Eindhoven. Een langere afstand is geen probleem: bel of app gerust.",
    plaatsen: ["Best", "Eindhoven en omgeving", "Ook verder weg"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. Voordat we beginnen, controleren we uw dak gratis en vrijblijvend." },
    { v: "Hoeveel garantie krijg ik op een nieuw plat dak?", a: "Minimaal 12,5 jaar, met een eigen garantiecertificaat van HS Dakwerken." },
    { v: "Wat doe ik bij een lekkage?", a: "Bel of app ons direct, ook met een foto. We zijn 24/7 bereikbaar voor daklekkages." },
    { v: "Kan mijn dak geïsoleerd worden zonder dat het hoger wordt?", a: "Vaak wel, met dunne thermo-reflecterende isolatiefolie. Zo voorkomt u hoogteverschillen met de buren." },
    { v: "Plaatsen jullie ook dakkapellen?", a: "Ja, een prefab dakkapel in één dag, of een dakkapel helemaal op maat." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Benieuwd hoe uw dak erbij ligt?",
    tekst: "Vraag een gratis en vrijblijvende dakinspectie aan."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort om wat voor dak het gaat. We nemen snel contact met u op.",
    formTitel: "Uw aanvraag",
    onderwerpen: ["Daklekkage", "Plat dak vervangen", "Dakisolatie", "Dakreparatie", "Dakkapel", "Dakinspectie", "Anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de garage van ongeveer 20 m², lekt bij de dakrand",
    belofte: "We nemen snel contact met u op."
  }
};

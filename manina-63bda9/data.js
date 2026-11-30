// Manina BV, pannenleggers & timmerbedrijf (Meppel). Bron: manina.nl + Google ("Dakdekker Meppel", Groeneveld 6: 4,5 / 8). Zie content.md.
// Alle foto's eigen (hun site). Geen 06 / WhatsApp: kanaal e-mail, vast nummer 0522 als bel-knop.
window.SITE = {
  naam: "Manina BV",
  kortNaam: "Manina",
  plaats: "Meppel",
  vak: "Dakdekker",
  titelExtra: "Pannenleggers & timmerbedrijf in Meppel",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#1a2440", accent: "#c8692e" },
  telefoon: "0522 - 24 10 39",
  telBel: "+31522241039",
  whatsapp: false,
  email: "info@manina.nl",
  adres: ["Groeneveld 6", "7942 JX Meppel"],
  google: { score: "4,5", aantal: "8" },
  ctaTekst: "Offerte aanvragen",
  navCta: "Offerte",
  voetTekst: "Pannenleggers en timmerlieden voor renovatie en nieuwbouw van hellende daken. Sinds 1983, in Meppel sinds 1998.",

  hero: {
    regels: ["Daken die", "weer jaren", "meegaan."],
    tekst: "Pannenleggers en timmerlieden voor de renovatie en nieuwbouw van hellende daken. Van dakelementen tot de laatste pan.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/hero-mobiel.jpg", fotoPosMobiel: "62% 50%",
    fotoAlt: "Straat met nieuw gelegde oranje pannendaken",
    donker: true,
    punten: ["Sinds 1983", "VCA en KOMO gecertificeerd", "Offerte binnen twee weken"]
  },

  marquee: ["Dakrenovatie", "Nieuwbouwdaken", "Prefab dakelementen", "Dakpannen", "Zinkwerk en goten", "Dakkapellen", "Dakvensters", "Overstekken"],

  intro: {
    kicker: "Manina BV",
    tekst: "Manina legt complete daken: van de dakconstructie en prefab elementen tot alle soorten dakpannen. Samen met u zoeken we de beste oplossing, zodat uw dak weer jarenlang regen, sneeuw en wind weerstaat.",
    stats: [
      { getal: "1983", label: "Opgericht in Enschede" },
      { getal: "1998", label: "Vestiging in Meppel" },
      { getal: "4,5", label: "Gemiddeld op Google" },
      { getal: "2 weken", label: "Advies en offerte" }
    ]
  },

  keurmerken: [
    { naam: "VCA", sub: "Veilig werken", logo: "img/vca-gecertificeerd.png" },
    { naam: "KOMO", sub: "Werkt volgens BRL 1513", logo: "img/komo-gecertificeerd.png" },
    { naam: "Het Hellende Dak", sub: "Vereniging van dakdekkersbedrijven", logo: "img/het-hellende-dak.png" },
    { naam: "Stichting Dakmeester", sub: "Aangesloten", logo: "img/dakmeester.png" }
  ],

  diensten: {
    titel: "Het hele dak, van één partij",
    tekst: "Pannen, hout, zink en isolatie: wij verzorgen het complete dak. Naar wens leveren we ook alle materialen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", soort: "Renovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Uw dak laten vernieuwen? We komen eerst bij u thuis kijken. Binnen twee weken krijgt u een passend advies en een duidelijke offerte.",
        punten: ["Steiger en sloopwerk", "Opbouw met dakelementen en/of folie", "Nieuwe pannen, goten en overstekken"] },
      { naam: "Nieuwbouw", soort: "Nieuwbouw", foto: "img/nieuwbouw.jpg", pos: "50% 45%",
        tekst: "Complete daken voor nieuw te bouwen panden. Stuur ons de tekeningen, dan maken we een vrijblijvende offerte.",
        punten: ["Prefab daken", "Traditionele dakelementen", "Ook levering van materialen"] },
      { naam: "Dakelementen en constructie", soort: "Timmerwerk", foto: "img/prefab.jpg", pos: "50% 50%",
        tekst: "Onze timmerlieden plaatsen dakconstructies, prefab kappen en losse dakelementen, goed geïsoleerd voor een zuinig huis.",
        punten: ["Prefab kappen", "Losse dakelementen", "Geïsoleerd dak"] },
      { naam: "Pannen, zink en afwerking", soort: "Pannenleggen", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Alle soorten dakpannen, beton en keramisch, strak gelegd en netjes afgewerkt met zinkwerk en goten.",
        punten: ["Betonnen en keramische pannen", "Zinkwerk en goten", "Dakkapellen, dakvensters en zonnecollectoren"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten",
    titel: "Een greep uit ons werk",
    tekst: "Van een kerk in Voorthuizen tot hele rijen woningen. Hier zijn we trots op.",
    items: [
      { foto: "img/kerk.jpg", label: "Kerk Voorthuizen", sub: "Dakwerk", pos: "50% 50%" },
      { foto: "img/reitdiep.jpg", label: "Reitdiep, Groningen", sub: "Dakwerk", pos: "50% 45%" },
      { foto: "img/emmen.jpg", label: "94 woningen, Emmen", sub: "Renovatie met prefab kappen", pos: "50% 55%" },
      { foto: "img/project-pannen.jpg", label: "Woningen", sub: "Nieuwe pannendaken", pos: "50% 50%" },
      { foto: "img/woningen.jpg", label: "Rijwoningen", sub: "Complete daken", pos: "50% 45%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijk vooraf, netjes uitgevoerd.",
    foto: "img/kerk-2.jpg", fotoPos: "50% 50%", fotoAlt: "Dak van de kerk in Voorthuizen in de steigers",
    stappen: [
      { naam: "Opname bij u thuis", tekst: "We komen langs en bekijken uw dak en uw wensen." },
      { naam: "Advies en offerte", tekst: "Binnen twee weken een passend advies en een duidelijke offerte. Naar wens lichten we die persoonlijk toe." },
      { naam: "Plan van aanpak", tekst: "Na uw opdracht bespreken we samen hoe en wanneer we het werk uitvoeren." },
      { naam: "Uitvoering", tekst: "Onze eigen pannenleggers en timmerlieden leggen uw nieuwe dak." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Toppers.. altijd even vriendelijk en gezellig", naam: "Dave R." }
    ]
  },

  over: {
    kicker: "Over Manina", navNaam: "Over ons",
    titel: "Al ruim veertig jaar op het dak",
    rol: "Manina BV, pannenleggers & timmerbedrijf",
    tekst: [
      "Manina werd in 1983 opgericht in Enschede. In 1998 opende de vestiging in Meppel. Directeur Henk Bouwman werkt sinds 1985 bij Manina.",
      "Ons team bestaat uit vakbekwame timmerlieden en pannenleggers met jarenlange ervaring. We zijn aangesloten bij Het Hellende Dak en Stichting Dakmeester, VCA en KOMO gecertificeerd en werken volgens BRL 1513."
    ],
    foto: "img/woningen-2.jpg", fotoPos: "50% 50%", fotoAlt: "Rij woningen met nieuwe pannendaken",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Hoe snel krijg ik een offerte?", a: "Na de opname bij u thuis ontvangt u binnen twee weken een passend advies met een duidelijke offerte. Naar wens komen we die persoonlijk toelichten." },
    { v: "Kunnen jullie ook de materialen leveren?", a: "Ja. Naar wens leveren we alle materialen voor uw dak." },
    { v: "Ik bouw nieuw. Hoe vraag ik een offerte aan?", a: "Stuur ons de tekeningen per post of e-mail, dan maken we een vrijblijvende offerte." },
    { v: "Zijn jullie gecertificeerd?", a: "Manina is VCA en KOMO gecertificeerd, werkt volgens BRL 1513 en is aangesloten bij Het Hellende Dak en Stichting Dakmeester." }
  ],

  band: {
    foto: "img/nieuwbouw-2.jpg", fotoPos: "50% 50%",
    titel: "Uw huis weer de uitstraling die het verdient",
    tekst: "Vraag een vrijblijvende offerte aan. We komen graag bij u langs."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen, of stuur ons uw tekeningen. We nemen snel contact met u op.",
    formTitel: "Aanvraag",
    onderwerpen: ["Dakrenovatie", "Nieuwbouw", "Dakelementen", "Pannen en zinkwerk", "Anders"],
    voorbeeld: "Bijvoorbeeld: ons pannendak is aan vervanging toe",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

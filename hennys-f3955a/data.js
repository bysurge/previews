// Henny's Totaalbouw (Assen). Bron: hennystotaalbouw.nl + Google (4,9 / 87). Zie content.md.
// Alleen echte foto's (Google + 1 van site). AI-beelden en stockfoto's van hun site NIET gebruikt.
// Geen 06: alleen vast nummer -> whatsapp: false, telBel.
window.SITE = {
  naam: "Henny's Totaalbouw",
  kortNaam: "Henny's",
  plaats: "Assen",
  vak: "Dakdekker",
  logo: "img/logo-zwart.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-geel.png",
  logoWit: "img/logo-geel.png",
  logoHoogte: 46,
  kleuren: { brand: "#141414", accent: "#d4b21c" },
  telefoon: "0592 201 176",
  telefoonIntl: "31592201176",
  telBel: "+31592201176",
  whatsapp: false,
  email: "info@hennystotaalbouw.nl",
  adres: ["Stationsplein 10", "9401 LB Assen"],
  google: { score: "4,9", aantal: "87" },
  navCta: "Gratis inspectie",
  ctaTekst: "Gratis dakinspectie aanvragen",
  voetTekst: "Dakrenovatie en lekkageherstel in heel Noord-Nederland. Vaste prijzen, eerlijk advies en garantie op materiaal en montage.",

  hero: {
    regels: ["Een dak dat", "weer jaren", "droog blijft."],
    tekst: "Henny's Totaalbouw is dé specialist in dakrenovatie en lekkageherstel in Noord-Nederland. Snel ter plaatse, vaste prijzen en geen verrassingen achteraf.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "62% 50%",
    donker: true,
    fotoAlt: "Nieuw pannendak op een boerderijwoning, gelegd door Henny's Totaalbouw",
    punten: ["Ruim 15 jaar ervaring", "Gratis dakinspectie", "24/7 spoedservice"]
  },

  marquee: ["Dakrenovatie", "Lekkageherstel", "Pannendaken", "Bitumen", "EPDM", "Dakinspectie", "Dakgoten", "Dakkapellen"],

  spoed: {
    titel: "Lekkage? Bel direct.",
    tekst: "Bij spoed krijg je bij ons altijd een vakman aan de lijn. Geen wachttijd, geen callcenter, 24/7.",
    knop: "Bel 0592 201 176"
  },

  intro: {
    kicker: "No-nonsense dakdekkers",
    tekst: "Je zoekt een dakdekker die doet wat hij belooft. Wij werken met een hecht, vast team, zonder onderaannemers. We denken mee, werken netjes en leveren werk af waar we zelf trots op zijn.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "87", label: "Google-reviews" },
      { getal: "15+ jaar", label: "Ervaring" },
      { getal: "24/7", label: "Spoedservice" }
    ]
  },

  diensten: {
    titel: "Wat we voor je dak doen",
    tekst: "Voor particulieren en bedrijven in heel Noord-Nederland. Vooraf een gratis inspectie en een duidelijke prijs, zonder verborgen kosten.",
    items: [
      { naam: "Lekkage en dakreparatie", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Lekkage of schade aan je dak? We lossen het snel en vakkundig op, of het nu bitumen, een pannendak of EPDM is. Inclusief garantie op het herstel.",
        punten: ["24/7 spoedservice", "Bitumen, pannen en EPDM", "Garantie op herstel"] },
      { naam: "Dakinspectie met adviesrapport", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Voorkom verrassingen. Binnen 24 uur contact, en we controleren je dak gratis op lekkage, slijtage en risico's. Met foto's en eerlijk advies.",
        punten: ["Gratis en vrijblijvend", "Binnen 24 uur contact", "Foto's en adviesrapport"] },
      { naam: "Dakrenovatie en nieuw dak", foto: "img/renovatie.jpg", pos: "50% 60%",
        tekst: "Is je dak toe aan vernieuwing? We leveren complete dakrenovaties en nieuwe daken, van planning tot oplevering.",
        punten: ["Pannendak vervangen", "Complete renovatie", "Garantie op materiaal en montage"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Een gescheurde of versleten dakbedekking op uitbouw, garage of dakkapel vervangen we door een strak, waterdicht nieuw dak.",
        punten: ["Bitumen", "EPDM", "Dakkapellen en uitbouwen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk in Noord-Nederland",
    tekst: "Van een lekkende hoekwoning in Dokkum tot een schuurcomplex van 500 m² in Leek.",
    items: [
      { foto: "img/p1.jpg", label: "Pannendak gestript voor renovatie", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nok en vorsten vernieuwd", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Plat dak langs de gevel", sub: "Bitumen", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijke afspraken, nette afwerking en eerlijk advies.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken precies wat er nodig is, volledig kosteloos." },
      { naam: "Vaste prijs", tekst: "Je betaalt alleen voor wat écht nodig is. Geen verborgen kosten." },
      { naam: "Vakwerk", tekst: "Ons eigen team werkt alsof het hun eigen dak is." },
      { naam: "Garantie", tekst: "Op materiaal en montage, omdat we achter ons werk staan." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ivm lekkage via het plafond in de keuken gebeld. Binnen een uur stond hier iemand op de stoep, het dak opgegaan en een tijdelijke noodoplossing gemaakt… Toen de lekkage erger werd zaterdag, hebben ze super snel geschakeld en zondagochtend zijn ze begonnen.", naam: "Diny v. L." },
      { tekst: "Nieuw plat dak met isolatie laten plaatsen door deze mannen! Er werd niet zomaar wat gedaan. Wat niet goed aan het dak was zeiden ze en hadden ze direct een oplossing voor… Echt een aanrader!", naam: "Rob P." },
      { tekst: "Op korte termijn kon mijn pannendak totaal worden vervangen. Met z'n vieren vier dagen bezig geweest en zeer strak resultaat geleverd. Daarnaast de tuin ook netjes aangeveegd achtergelaten.", naam: "Nick" },
      { tekst: "Ze zijn niet de goedkoopste, maar kwaliteit en betrouwbaarheid vinden wij belangrijker dan een prijsvechter. Ze zijn goed bereikbaar, korte communicatielijnen via de telefoon en whatsapp. Geen wachttijd.", naam: "Wilma A." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een hecht team, geen snelle jongens",
    tekst: [
      "Henny's Totaalbouw is een no-nonsense bouwbedrijf met hart voor het dak en oog voor de klant. Met een hecht team van ervaren dakdekkers staan we iedere dag klaar om kwaliteit te leveren.",
      "Geen onderaannemers, geen snelle jongens: alleen vakmensen die doen wat ze beloven. We reageren snel bij spoed, maar nemen altijd de tijd voor kwaliteit."
    ],
    foto: "img/over.jpg", fotoPos: "70% 40%", fotoAlt: "Het team van Henny's Totaalbouw bij hun bedrijfsbus",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Actief in heel Noord-Nederland",
    tekst: "Van Assen tot Emmen, Hoogeveen en de kleinste dorpen ertussen: we staan dag en nacht klaar.",
    plaatsen: ["Assen", "Groningen", "Emmen", "Hoogeveen", "Meppel", "Drachten", "Heerenveen", "Leeuwarden", "Beilen", "Zuidlaren", "Stadskanaal", "Rolde"]
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. De inspectie is gratis en vrijblijvend. Je krijgt binnen 24 uur contact, en na afloop foto's en eerlijk advies." },
    { v: "Hoe snel zijn jullie er bij lekkage?", a: "We hebben een 24/7 spoedservice. Bel ons en je krijgt direct een vakman aan de lijn, geen callcenter." },
    { v: "Werken jullie met vaste prijzen?", a: "Ja. Vooraf krijg je een duidelijke prijs, en je betaalt alleen voor wat écht nodig is." },
    { v: "Geven jullie garantie?", a: "Ja, op materiaal en montage, op al onze werkzaamheden." }
  ],

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er aan je dak speelt. We reageren altijd snel. Bellen kan ook, 24/7.",
    onderwerpen: ["Daklekkage", "Dakinspectie", "Dakrenovatie", "Plat dak", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage boven de keuken, plat dak van de uitbouw, ongeveer 20 m²",
    belofte: "We nemen zo snel mogelijk contact met je op."
  }
};

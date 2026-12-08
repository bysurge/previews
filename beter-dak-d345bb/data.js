// BeterDak (Heemstede / Haarlem e.o.). Bron: beter-dak.nl (8-12) + Google (4,9 / 57). Zie content.md.
// Alleen eigen foto's (Google-profiel + echte klusfoto's van hun site). AI-/stockbeelden van hun site
// (schoorsteen-illustratie, "een sterk dak"-banner, dakpannen met zon) bewust NIET gebruikt.
window.SITE = {
  naam: "Beter Dak",
  kortNaam: "Beter Dak",
  plaats: "Heemstede",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Haarlem en Heemstede",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#171a3a", accent: "#5b54e0" },
  telefoon: "06 27 55 44 10",
  telefoonIntl: "31627554410",
  telBel: "+31627554410",
  email: "info@beter-dak.nl",
  adres: ["Ringvaartlaan 26", "2103 XW Heemstede"],
  kvk: "91000726",
  google: { score: "4,9", aantal: "57" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Haarlem, Heemstede en omstreken. Pannendaken, platte daken, lood- en zinkwerk, schoorstenen en dakisolatie, met 10 jaar garantie.",

  hero: {
    regels: ["Voor een", "verbeterd", "dak."],
    tekst: "Beter Dak is uw dakdekker in Haarlem, Heemstede en omstreken. Van een snelle lekkage-reparatie tot een complete dakrenovatie, met 10 jaar garantie op ons werk.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 60%",
    fotoAlt: "Dakdekkers van Beter Dak aan het werk op een pannendak, met de Beter Dak-banner op de steiger",
    donker: false,
    punten: ["10 jaar garantie", "Gratis dakinspectie", "Ervaring sinds 1983"]
  },

  marquee: ["Pannendaken", "Platte daken", "Bitumen", "Lood en zink", "Daklekkage", "Dakrenovatie", "Dakisolatie", "Schoorstenen", "Dakgoten"],

  spoed: {
    titel: "Lekkage? Spoedservice voor € 120.",
    tekst: "Inclusief voorrijkosten, 1,5 uur arbeid en klein materiaal. Is er meer nodig, dan krijgt u eerst een vrijblijvende prijsopgave.",
    knop: "Bel 06 27 55 44 10"
  },

  intro: {
    kicker: "Alles voor uw dak onder één dak",
    tekst: "Een team van harde werkers met passie voor daken. Wij zien uw dak als ons visitekaartje: vakkundig uitgevoerd, netjes achtergelaten en met afspraken die we nakomen.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "57", label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op ons werk" },
      { getal: "1983", label: "Ervaring sinds" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Voor particulieren en bedrijven, voor schuine en platte daken. Eerlijk advies vooraf, garantie achteraf.",
    items: [
      { naam: "Daklekkage en spoedservice", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Een lekkend dak of een ander probleem? We sporen de oorzaak snel op en verhelpen het vakkundig. Dakreparaties doen we bijna dagelijks.",
        punten: ["Spoedtarief € 120", "Inclusief 1,5 uur arbeid", "Vrijblijvende prijsopgave"] },
      { naam: "Gratis dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Twijfelt u over de staat van uw dak? Onze specialist controleert dakbedekking, goten, schoorsteen en ventilatie, en geeft eerlijk advies.",
        punten: ["Gratis en vrijblijvend", "Geen voorrijkosten", "Snelle afspraak mogelijk"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Een geheel of gedeeltelijk nieuw dak, met dakpannen of bitumen. Soms is renoveren genoeg; dat zien we bij de inspectie.",
        punten: ["Pannendak of plat dak", "Geheel of gedeeltelijk", "10 jaar garantie"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Tot 30% van de warmte kan via het dak verloren gaan. Met goede isolatie stijgt uw wooncomfort en daalt uw energierekening.",
        punten: ["Lagere energiekosten", "Meer wooncomfort", "Vaak meer woningwaarde"] },
      { naam: "Schoorsteenrenovatie", foto: "img/schoorsteen.jpg", pos: "50% 45%",
        tekst: "Een beschadigde schoorsteen kan lekkage en vochtproblemen geven. We herstellen, voegen en sluiten hem weer waterdicht aan met lood.",
        punten: ["Herstel en vervangen", "Loodwerk", "Ook slopen"] },
      { naam: "Dakgoten en zinkwerk", foto: "img/goten.jpg", pos: "50% 50%",
        tekst: "Bladeren en vuil zorgen vaak voor verstopte goten en lekkage. We controleren en reinigen uw goten en vernieuwen lood- en zinkwerk.",
        punten: ["Goten reinigen", "Zinkwerk vernieuwen", "Lekkage voorkomen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk in de regio",
    tekst: "Platte daken, pannendaken en schoorstenen in Haarlem, Heemstede en omstreken.",
    items: [
      { foto: "img/p1.jpg", label: "Plat dak met nieuwe dakbedekking", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Groot bedrijfsdak opnieuw bekleed", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Schoorsteen met nieuw loodwerk", sub: "Schoorsteen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Pannendak met nieuw zinkwerk", sub: "Lood en zink", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Plat dak met lichtkoepel", sub: "Bitumen", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vanaf het eerste contact.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vraag een terugbelafspraak aan. We plannen snel een afspraak." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak, zonder voorrijkosten en zonder verplichtingen." },
      { naam: "Duidelijke offerte", tekst: "U weet vooraf precies wat er moet gebeuren en wat het kost." },
      { naam: "Vakwerk met garantie", tekst: "We werken netjes, ruimen alles op en geven 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Super tevreden over de service van BeterDak. Vanaf het eerste contact werd er duidelijk en netjes gecommuniceerd. De werkzaamheden zijn vakkundig uitgevoerd en alles werd netjes achtergelaten.", naam: "Mickey K." },
      { tekst: "Wij hebben ons kleine platte dak laten renoveren met buitenisolatie. Het contact was makkelijk en prettig, afspraken werden goed nagekomen en het werk is professioneel en netjes uitgevoerd.", naam: "Jaron G." },
      { tekst: "Beter Dak is direct teruggekomen om het op te lossen en heeft meteen nog een ander probleem aan ons dak gerepareerd. Goede service en prettig contact.", naam: "Milan S." },
      { tekst: "Super goed geholpen, eerlijk advies en kunnen mega snel schakelen!! Wij zijn super tevreden!", naam: "Sascha R." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Uw dak is ons visitekaartje",
    tekst: [
      "Bij Beter Dak vindt u een team van zeer ervaren dakdekkers, gespecialiseerd in pannendaken, platte daken, bitumen en lood- en zinkwerk. We werken efficiënt en met de nieuwste technieken.",
      "Ons hoogste doel is kwaliteitswerk voor tevreden klanten. Daarom staan we achter ons werk met 10 jaar garantie. Uw dak, onze zorg."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Dakdekker van Beter Dak aan het werk bij een schoorsteen",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Actief in Haarlem en omstreken",
    tekst: "Vanuit Heemstede werken we in de regio's Noord- en Zuid-Holland.",
    plaatsen: ["Haarlem", "Heemstede", "Bloemendaal", "Hoofddorp", "Zandvoort", "Velserbroek", "Santpoort", "Aerdenhout", "Hillegom"]
  },

  faq: [
    { v: "Wat kost de spoedservice?", a: "€ 120, inclusief voorrijkosten, 1,5 uur arbeid en klein materiaal. Is er daarna meer werk nodig, dan krijgt u eerst een vrijblijvende prijsopgave." },
    { v: "Is de dakinspectie echt gratis?", a: "Ja. Geen voorrijkosten, geen verplichtingen. U krijgt eerlijk advies over de staat van uw dak." },
    { v: "Hoe vaak moet ik mijn dak laten inspecteren?", a: "Minstens één keer per jaar, en extra na een zware storm, als u waterplekken op het plafond ziet of als u een woning koopt." },
    { v: "Welke garantie geven jullie?", a: "We geven 10 jaar garantie op onze werkzaamheden." }
  ],

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt, of geef een moment door waarop we u mogen terugbellen.",
    onderwerpen: ["Daklekkage", "Dakinspectie", "Dakrenovatie", "Dakisolatie", "Schoorsteen", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de schoorsteen, pannendak, graag na 17:00 terugbellen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Van Empel Dakservice (Utrecht). Bron: dakservice-vanempel.nl + Google (4,8 / 42, 23-12-2026). Alle foto's van hun eigen site en Google-profiel.
// Bellen = 085 (staat overal op hun site), WhatsApp = 06 uit hun eigen WhatsApp-knop.
window.SITE = {
  naam: "Van Empel Dakservice", kortNaam: "Van Empel", plaats: "Utrecht", vak: "Dakdekker",
  titelExtra: "Dakdekker in Utrecht en omgeving",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoHoogte: 50,
  kleuren: { brand: "#0b2a5e", ink: "#0a1f45", accent: "#1f62d0" },
  telefoon: "085 115 51 12", telBel: "+31851155112", telefoonIntl: "31647095639", waTekst: "WhatsApp",
  email: "info@vanempel-dakservice.nl", adres: ["Rijnzathe 12", "3454 PV Utrecht"], kvk: "84064870",
  google: { score: "4,8", aantal: "42" },
  ctaTekst: "Gratis dakinspectie", navCta: "Offerte",
  voetTekst: "Familiebedrijf in dakwerk. Platte daken, pannendaken, nokvorsten en schoorstenen in Utrecht en omgeving.",
  hero: { donker: true,
    regels: ["Vader en zoons", "op uw dak."],
    tekst: "Een familiebedrijf met meer dan 25 jaar ervaring. Voor lekkages, reparaties en complete dakrenovaties in Utrecht en omgeving.",
    foto: "img/hero.jpg", fotoPos: "50% 30%", fotoPosMobiel: "50% 28%", fotoAlt: "Dakdekker van Van Empel schroeft panlatten vast op blauwe dakfolie",
    punten: ["Meer dan 25 jaar ervaring", "Gratis dakinspectie", "Eén aanspreekpunt"]
  },
  marquee: ["Dakrenovatie", "Daklekkage", "Pannendaken", "Bitumen", "Nokvorsten", "Schoorstenen", "Dakinspectie", "Dakreparatie"],
  spoed: { titel: "Lekkage? Wacht niet te lang.", tekst: "Bel ons, dan zoeken we uit waar het water binnenkomt." },
  intro: {
    kicker: "Familie Van Empel",
    tekst: "Het vak gaat bij ons van generatie op generatie. Daarom werken we aan elk huis alsof het van onszelf is.",
    stats: [
      { getal: "25+ jaar", label: "Ervaring op het dak" }, { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "Gratis", label: "Dakinspectie" }, { getal: "Familie", label: "Vader en zoons samen" }
    ]
  },
  diensten: {
    titel: "Eén adres voor uw hele dak", tekst: "Voor woningen, bedrijven en VvE's. Soms is een reparatie genoeg, en dan zeggen we dat ook.",
    items: [
      { naam: "Pannendak", foto: "img/pannendak.jpg", pos: "50% 45%", soort: "Pannendak", tekst: "Losse of kapotte pannen, of een compleet nieuw pannendak. We kijken ook naar wat eronder ligt.", punten: ["Reparatie", "Complete vernieuwing"] },
      { naam: "Plat dak met bitumen", foto: "img/platdak.jpg", pos: "50% 45%", soort: "Plat dak", tekst: "Waterdicht en sterk. Een goed aangelegd bitumen dak gaat gemiddeld twintig tot dertig jaar mee.", punten: ["Aanbouw en garage", "Bedrijfspanden"] },
      { naam: "Nokvorsten", foto: "img/nokvorsten.jpg", pos: "60% 45%", soort: "Nokvorsten", tekst: "De nok krijgt het meeste weer te verduren. Een klein scheurtje in het voegwerk kan al een lekkage geven.", punten: ["Herstellen", "Vervangen"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 30%", soort: "Schoorsteen", tekst: "Bij oudere huizen vraagt de schoorsteen vaak als eerste aandacht. We kijken het voegwerk en het lood na.", punten: ["Voegwerk", "Loodwerk"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 30%", soort: "Lekkage of reparatie", tekst: "Water komt vaak ergens anders binnen dan waar u de vlek ziet. We zoeken eerst de oorzaak en herstellen die.", punten: ["Lekkage opsporen", "Gericht herstel"] },
      { naam: "Dakrenovatie", foto: "img/team.jpg", pos: "60% 30%", soort: "Dakrenovatie", tekst: "Komen de reparaties steeds sneller terug? Dan is vernieuwen vaak voordeliger. U krijgt vooraf een duidelijke offerte.", punten: ["Platte en schuine daken", "Heldere afspraken"] }
    ]
  },
  galerij: {
    vorm: "mozaiek", navNaam: "Projecten", kicker: "Projecten", titel: "Daken die weer jaren meekunnen", tekst: "Eigen klussen uit Utrecht en omgeving.",
    items: [
      { foto: "img/woning.jpg", label: "Pannendak", sub: "Met dakkapel", pos: "50% 35%" },
      { foto: "img/oranje.jpg", label: "Oranje pannen", sub: "Vrijstaande woning", pos: "50% 45%" },
      { foto: "img/lichtkoepels.jpg", label: "Plat dak", sub: "Met drie lichtkoepels", pos: "50% 60%" },
      { foto: "img/boerderij.jpg", label: "Woning aan het water", sub: "Donkere dakpannen", pos: "50% 40%" },
      { foto: "img/bus.jpg", label: "Onderweg", sub: "Onze bus bij een klus", pos: "50% 55%" }
    ]
  },
  werkwijze: {
    titel: "Zo gaan we te werk", tekst: "Korte lijnen en geen verrassingen achteraf.",
    foto: "img/vakman.jpg", fotoAlt: "Dakdekker van Van Empel werkt een dakrand af", fotoPos: "50% 35%",
    stappen: [
      { naam: "Contact en inspectie", tekst: "We bekijken uw dak zorgvuldig en bespreken uw wensen." },
      { naam: "Advies en prijs", tekst: "U krijgt helder advies en een duidelijke offerte." },
      { naam: "Uitvoering", tekst: "We doen het werk zelf, met de familie. Geen wisselende teams." },
      { naam: "Onderhoud en nazorg", tekst: "Na afloop vertellen we hoe uw dak in goede staat blijft." }
    ]
  },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Absolute gunfactor is dat het een familiebedrijf is waar vader en drie zoons hard werken.", naam: "Maurizio B." },
      { tekst: "Alle moeite gedaan om een zo mooi mogelijk resultaat te krijgen, niet afraffelen, maar de volgende ochtend toch nog even terugkomen om de boel 100% netjes te maken.", naam: "Marco B." },
      { tekst: "Vriendelijke en nette mensen, die bijvoorbeeld aanbieden hun schoenen uit te doen als ze binnen willen komen.", naam: "Freek H." }
    ]
  },
  over: {
    kicker: "Over ons", navNaam: "Over ons", titel: "Onze naam staat op de bus", rol: "Familie Van Empel, Utrecht",
    tekst: [
      "Wat begon met één generatie, is nu een bedrijf waarin vader en zoons samen op het dak staan. Zo blijft de kennis in de familie.",
      "Als uw eigen naam op de bus staat, wilt u het goed doen. Veel van ons werk komt dan ook van vaste klanten en van mensen die ons aanraden."
    ],
    foto: "img/bus.jpg", fotoPos: "50% 60%", fotoAlt: "Bus van Van Empel Dakservice voor een woning", knop: "Stuur ons een bericht"
  },
  werkgebied: { titel: "In Utrecht en omgeving", tekst: "We werken dagelijks in en rond Utrecht.", plaatsen: ["Utrecht", "Nieuwegein", "Houten", "Zeist", "Woerden", "Maarssen", "De Bilt", "Bilthoven", "IJsselstein", "Vianen", "Soest", "Amersfoort"] },
  faq: [
    { v: "Hoe snel kunnen jullie beginnen?", a: "Dat hangt af van het werk en onze planning. Bij een lekkage proberen we zo snel mogelijk te schakelen." },
    { v: "Heeft mijn dak onderhoud nodig?", a: "Ja, elk dak. We raden aan om het minimaal één keer per jaar te laten nakijken. Zo voorkomt u grotere problemen." },
    { v: "Krijg ik garantie?", a: "Ja. Hoe lang hangt af van het werk en de materialen, dat hoort u bij de offerte. Op een tijdelijke noodreparatie geven we geen garantie." },
    { v: "Werken jullie ook voor VvE's en bedrijven?", a: "Ja. We werken voor woningeigenaren, bedrijven en Verenigingen van Eigenaren." }
  ],
  band: { foto: "img/band.jpg", fotoPos: "50% 40%", titel: "Zullen we even komen kijken?", tekst: "Een dakinspectie is gratis. Bel of app gerust." },
  contact: {
    titel: "Vraag een vrijblijvende offerte aan", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Lekkage of reparatie", "Dakrenovatie", "Pannendak", "Plat dak", "Nokvorsten", "Schoorsteen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er zit een vochtplek op zolder bij de schoorsteen", belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

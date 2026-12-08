// KVB Daktechniek en Onderhoud (Doetinchem). Bron: kvb-onderhoud.nl (8-12-2026) + Google (5,0 / 70, uit de zoeklijst; Maps gaf op 8-12 geen score terug). Zie content.md.
// Alleen eigen foto's (eigen site + Google-profiel). De dienst-plaatjes op hun site (s02-s18) zijn stockfoto's: niet gebruikt.
// Reviews letterlijk van Google (ingekort met …).
window.SITE = {
  naam: "KVB Daktechniek en Onderhoud",
  kortNaam: "KVB",
  plaats: "Doetinchem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Doetinchem en de Achterhoek",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 50,
  kleuren: { brand: "#26272a", accent: "#c8161d" },
  telefoon: "06 43 21 07 68",
  telefoonIntl: "31643210768",
  telBel: "+31643210768",
  email: "kvb-onderhoud@outlook.com",
  adres: ["Soembastraat 1", "7009 EX Doetinchem"],
  kvk: "59608889",
  google: { score: "5,0", aantal: "70" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp Kees",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekker uit Doetinchem, sinds 2014. Renovatie, reparatie, lekkages, onderhoud en reiniging van pannendaken, platte daken en bitumen daken. 24/7 bereikbaar, geen voorrijkosten.",

  hero: {
    regels: ["Uw dak in", "goede handen.", "Al sinds 2014."],
    tekst: "Kees Verbeucken en zijn team repareren, renoveren en onderhouden daken in Doetinchem, de Achterhoek en de rest van Gelderland. Pannendak of plat dak, groot of klein.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Kees Verbeucken brandt dakbedekking op een dakrand",
    donker: true,
    punten: ["Gratis dakinspectie", "Geen voorrijkosten", "24/7 bereikbaar"]
  },

  marquee: ["Dakrenovatie", "Dakreparatie", "Daklekkage", "Platte daken", "Bitumen", "Dakpannen", "Dak reinigen", "Dakgoten", "Schoorsteenreparatie", "Onderhoudscontract"],

  spoed: {
    titel: "Last van een daklekkage?",
    tekst: "We zijn 24/7 bereikbaar en komen zo snel mogelijk langs. Eerst sporen we de oorzaak op, daarna repareren we het vakkundig.",
    knop: "Bel 06 43 21 07 68"
  },

  keurmerkenTitel: "Erkend en geselecteerd",
  keurmerken: [
    { naam: "VCA", sub: "Veilig werken", logo: "img/vca.png" },
    { naam: "Top 30 vakbedrijf", sub: "Geselecteerd 2026-2027", logo: "img/top30.png" }
  ],

  intro: {
    kicker: "Dakdekker in Doetinchem",
    tekst: "Ervaren, betrouwbaar en servicegericht. Voor de kleinste klus, zoals uw dakgoten schoonmaken, tot een compleet nieuw dak. En altijd eerlijk advies dat past bij uw budget.",
    stats: [
      { getal: "5,0", label: "Uit 70 Google-reviews" },
      { getal: "2014", label: "Eigen dakdekkersbedrijf sinds" },
      { getal: "€ 0", label: "Voorrijkosten" },
      { getal: "24/7", label: "Bereikbaar, ook bij spoed" }
    ]
  },

  diensten: {
    titel: "Alles rondom uw dak",
    tekst: "Schuine daken, platte daken, bitumen en dakpannen. Kies waar u hulp bij zoekt, of vraag eerst een gratis dakinspectie aan.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Dakpannen vervangen of een nieuw plat of bitumen dak. We komen langs, maken samen met u een renovatieplan dat past bij uw budget en werken alleen met materialen van hoge kwaliteit.",
        punten: ["Nieuwe dakpannen", "Plat dak of bitumen", "Nazorg en garantie"] },
      { naam: "Dakreparatie en onderhoud", foto: "img/reparatie.jpg", pos: "50% 45%",
        tekst: "We inspecteren uw dak eerst nauwkeurig en vertellen vooraf wat het kost. Daarna repareren we netjes en vakkundig, met garantie op veel werkzaamheden.",
        punten: ["Eerst inspectie", "Vooraf duidelijke kosten", "Geen voorrijkosten"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 40%",
        tekst: "Waar zit het lek precies? Dat is vaak onduidelijk. Met onze ervaring sporen we de oorzaak nauwkeurig op en repareren we de lekkage binnen korte tijd.",
        punten: ["Oorzaak opsporen", "Snel ter plaatse", "Minder schade en kosten"] },
      { naam: "Platte daken en bitumen", foto: "img/platdak.jpg", pos: "50% 55%",
        tekst: "Nieuwe bitumen dakbedekking of herstel van uw platte dak, op garages, aanbouwen en woningen. Netjes afgewerkt, ook rond lichtkoepels en dakranden.",
        punten: ["Bitumen dakbedekking", "Lichtkoepels ingewerkt", "Renovatie en reparatie"] },
      { naam: "Dak reinigen en impregneren", foto: "img/reinigen.jpg", pos: "50% 45%",
        tekst: "We reinigen uw dak met heet water onder hoge druk en spuiten daarna een anti-mos- en algenmiddel. Daarna kunt u de pannen kleurloos laten impregneren.",
        punten: ["Mos en zwarte aanslag weg", "Anti-mos en algen", "Kleurloos impregneren"] },
      { naam: "Dakgoten", foto: "img/dakgoot.jpg", pos: "50% 50%",
        tekst: "Lekkende zinken goten repareren we vaak onzichtbaar met vloeibare zinkcoating. Is vervangen beter, dan plaatsen we een nieuwe goot. We geven eerlijk advies.",
        punten: ["Reparatie met zinkcoating", "Nieuwe dakgoot", "Regenpijpen"] },
      { naam: "Dakgoten schoonmaken", foto: "img/gootschoon.jpg", pos: "50% 50%",
        tekst: "Bladeren, mos en takjes uit uw goot, tegen een klein bedrag. Geen dure ladder nodig, en we kijken meteen naar de staat van uw goot en regenpijp.",
        punten: ["Gunstig tarief", "Inspectie inbegrepen", "Ook periodiek"] },
      { naam: "Schoorsteenreparatie", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Problemen met loodwerk, voegwerk, metselwerk of de dekplaat? We komen direct in actie, met een oplossing die past bij uw budget.",
        punten: ["Lood- en voegwerk", "Dekplaten", "Preventief onderhoud"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent opgeleverd",
    tekst: "Een greep uit daken die we in Doetinchem en omgeving renoveerden.",
    items: [
      { foto: "img/p1.jpg", label: "Rijwoningen in de steigers, nieuwe pannen", sub: "Dakrenovatie", pos: "50% 45%" },
      { foto: "img/p2.jpg", label: "Gevel in de steigers voor een nieuw dak", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strak nieuw pannendak", sub: "Dakpannen vervangen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Woonhuis met steiger en bouwlift", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Aan het werk op een schuin dak", sub: "Dakreparatie", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vanaf de eerste afspraak, en ook daarna staan we voor u klaar.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw plat bitumen dak met lichtkoepel",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "Vaak al op korte termijn komen we kennismaken en bekijken we uw dak. Meestal gratis; op grotere afstand hoort u vooraf of er een kleine bijdrage geldt." },
      { naam: "Plan en offerte", tekst: "We maken samen een plan dat past bij uw budget, met een offerte op maat." },
      { naam: "Vakkundig uitgevoerd", tekst: "We werken netjes en vakkundig, met materialen van de hoogste kwaliteit." },
      { naam: "Nazorg en garantie", tekst: "Na afloop blijven we bereikbaar, met nazorg en garantie voor een resultaat dat jaren meegaat." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "In de 'dakdekkersbranche' zijn veel prutsers actief maar Kees is een ambassadeur voor de branche.", naam: "Iptv" },
      { tekst: "Kees en zijn zoon hebben perfect werk afgeleverd. Ze werkten snel en netjes. Ze kwamen alle afspraken na en de communicatie verliep heel prettig.", naam: "Lesley G." },
      { tekst: "De dakpannen waren slecht en Kees onderbouwde dat met foto's. Na overleg afgesproken om het dak te vervangen en gelijk te isoleren.", naam: "Pepijn P." },
      { tekst: "Respect voor de mannen dat zij ondanks de hoge temperaturen toch vroeg in de ochtend aan de gang gingen! … een prachtig nieuw dak opgeleverd.", naam: "Leo B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Kees Verbeucken",
    rol: "Dakdekker en eigenaar",
    tekst: [
      "Kees is een ervaren dakdekker uit Doetinchem. Na de Technische School werkte hij bij een dakdekkersbedrijf in Duitsland, en in 2014 begon hij zijn eigen bedrijf: KVB Daktechniek en Onderhoud. Dat runt hij nog altijd met veel plezier.",
      "Klanttevredenheid staat voorop. Dat zie je terug in de vele uitstekende reviews op Google en Werkspot."
    ],
    foto: "img/over.jpg", fotoPos: "60% 40%", fotoAlt: "Kees Verbeucken op de ladder bij een bord 'Hier werkt KVB'",
    knop: "App Kees"
  },

  werkgebied: {
    titel: "Vanuit Doetinchem, door heel Gelderland",
    tekst: "We zijn het meest actief in Gelderland, maar voor de meeste klussen komen we door heel Nederland.",
    plaatsen: ["Doetinchem", "Gaanderen", "Zelhem", "Lichtenvoorde", "Wehl", "Didam", "Doesburg", "Zevenaar", "Duiven", "Westervoort", "Winterswijk", "Lochem", "Zutphen", "Arnhem", "Nijmegen", "Apeldoorn"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "In de meeste gevallen wel. Alleen bij inspecties op grotere afstand van Doetinchem kan een kleine bijdrage gelden; dat hoort u altijd vooraf." },
    { v: "Rekenen jullie voorrijkosten?", a: "Nee, we rekenen geen voorrijkosten." },
    { v: "Hoe werkt het onderhoudscontract?", a: "Twee keer per jaar maken we uw dakgoten schoon en inspecteren we pannendak, platte daken en regenpijpen. U krijgt een verslag van de staat van uw dak. Af te sluiten voor 1, 3 of 5 jaar." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "24/7. Bel, mail of stuur een WhatsApp-bericht, dan nemen we zo snel mogelijk contact met u op." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Plan een gratis dakinspectie. Kees vertelt u eerlijk wat er nodig is."
  },

  contact: {
    titel: "Plan een gratis dakinspectie",
    tekst: "Vertel kort wat er speelt. Bellen of appen kan ook, stuur gerust een foto mee.",
    onderwerpen: ["Gratis dakinspectie", "Offerte aanvragen", "Daklekkage", "Dakrenovatie", "Dak reinigen", "Dakgoten", "Onderhoudscontract", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er zit mos op de pannen en de goot loopt over bij regen",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

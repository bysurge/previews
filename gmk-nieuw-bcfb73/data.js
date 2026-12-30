// Dak Onderhoud GMK B.V. (Amsterdam). Bron: dakonderhoudgmk.nl (8-12) + Google (5,0 / 54). Zie content.md.
// Alleen eigen foto's: Google-profiel + WhatsApp-foto's van hun site. De "Untitled design"-beelden op hun site
// (deels duidelijk stock, o.a. "Best price guarantee") bewust NIET gebruikt.
window.SITE = {
  naam: "Dak Onderhoud GMK",
  kortNaam: "GMK",
  plaats: "Amsterdam",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 66,
  kleuren: { brand: "#1b2629", accent: "#c8913a" },
  telefoon: "06 29 34 57 77",
  telefoonIntl: "31629345777",
  telBel: "+31629345777",
  email: "info@dakonderhoudgmk.nl",
  adres: ["Nieuwe Hemweg 4C", "1013 BG Amsterdam"],
  kvk: "87822032",
  google: { score: "5,0", aantal: "54" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "WhatsApp ons",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Amsterdam voor particulieren, VvE's en bedrijven. Dakreparatie, dakonderhoud en dakrenovatie, 24/7 bereikbaar bij spoed.",

  hero: {
    regels: ["Bescherming", "en kwaliteit", "voor elk dak."],
    tekst: "Dak Onderhoud GMK is uw dakdekker in Amsterdam. Van een losse dakpan tot een compleet nieuw plat dak: we komen snel langs, geven eerlijk advies en leveren werk met garantie.",
    foto: "img/hero.webp", fotoPos: "50% 60%",
    fotoMobiel: "img/hero-m.webp", fotoPosMobiel: "50% 50%",
    fotoAlt: "Nieuw bitumen dak op een bedrijfspand, gelegd door Dak Onderhoud GMK",
    donker: true,
    punten: ["Tot 10 jaar garantie", "Gratis dakinspectie", "24/7 spoedservice"]
  },

  marquee: ["Dakreparatie", "Dakonderhoud", "Plat dak vervangen", "Bitumen", "EPDM", "Pannendaken", "Lood en zink", "Dakgoten", "VvE-inspecties", "Dakrenovatie"],

  spoed: {
    titel: "Daklekkage? Wij komen snel.",
    tekst: "Dag en nacht bereikbaar, ook 's avonds en in het weekend. We maken uw dak eerst waterdicht en bespreken daarna de definitieve reparatie.",
    knop: "Bel 06 29 34 57 77"
  },

  intro: {
    kicker: "Dakdekker in Amsterdam",
    tekst: "Onze vakmensen kennen de Amsterdamse bouw, van grachtenpanden en portiekflats tot moderne nieuwbouw en bedrijfshallen. Met de beste materialen, duidelijke afspraken en eerlijk advies.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "54", label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op nieuwe dakbedekking" },
      { getal: "24/7", label: "Spoedservice" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor particulieren, VvE's en bedrijven. Eerst een gratis inspectie, daarna een vaste prijs in een duidelijke offerte.",
    items: [
      { naam: "Dakreparatie en lekkage", foto: "img/g-dakwerker.webp", pos: "40% 50%",
        tekst: "Dak lek, losse pannen of schade na een storm? We sporen de oorzaak op en lossen het blijvend op. Bij stormschade maken we foto's en een verslag voor uw verzekeraar.",
        punten: ["24/7 spoed", "Bitumen, EPDM en pannen", "Verslag voor de verzekeraar"] },
      { naam: "Plat dak vervangen", foto: "img/g-aan-het-werk.webp", pos: "50% 22%",
        tekst: "Lekt uw platte dak steeds vaker, of is de bedekking ouder dan 20 jaar? We vervangen het met bitumen of EPDM, op verzoek meteen met isolatie.",
        punten: ["Bitumen of EPDM", "Inclusief isolatie mogelijk", "Tot 10 jaar garantie"] },
      { naam: "Pannendaken en nokvorsten", foto: "img/g-pannendak.webp", pos: "50% 45%",
        tekst: "Dakpannen vervangen, verschoven pannen terugleggen, nokvorsten opnieuw vastzetten en vogelprofielen plaatsen.",
        punten: ["Pannen herstellen", "Nokvorsten vastzetten", "Vogelprofielen"] },
      { naam: "Lood, zink en dakgoten", foto: "img/zink.webp", pos: "50% 45%",
        tekst: "Lood- en zinkwerk rond schoorstenen, dakkapellen en muren, en dakgoten en regenpijpen reinigen, repareren of vervangen.",
        punten: ["Zinken goten", "Loodaansluitingen", "Regenpijpen"] },
      { naam: "Dakonderhoud en VvE-inspecties", foto: "img/inspectie.webp", pos: "50% 40%",
        tekst: "Periodieke inspectie en onderhoud, waar nodig met een hoogwerker. Met een helder rapport met foto's, ook voor het meerjarenonderhoudsplan van uw VvE.",
        punten: ["Rapport met foto's", "Voor VvE's en beheerders", "Minimaal 1x per jaar"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.webp", pos: "40% 40%",
        tekst: "Is uw dak aan het eind van zijn levensduur? We renoveren het compleet, van folie en panlatten tot de laatste pan. Ook voor VvE's en bedrijfspanden.",
        punten: ["Complete renovatie", "Dakkapellen en VELUX", "Dakterrassen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Van een aanbouw in de tuin tot een bedrijfsdak van honderden vierkante meters.",
    items: [
      { foto: "img/g-platdak-groot.webp", label: "Groot plat dak in aanleg", sub: "Plat dak", pos: "50% 45%" },
      { foto: "img/p2.webp", label: "Dakkapel met nieuw zinkwerk", sub: "Lood en zink", pos: "50% 50%" },
      { foto: "img/g-stad.webp", label: "Plat dak met lichtkoepel", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/g-overkapping.webp", label: "Overkapping en schuur met plat dak", sub: "Plat dak", pos: "45% 50%" },
      { foto: "img/p5.webp", label: "Pannendak met steiger", sub: "Pannendak", pos: "50% 40%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Geen verrassingen achteraf: u weet vooraf precies waar u aan toe bent.",
    stappen: [
      { naam: "Contact", tekst: "U belt, appt of vult het formulier in. Bij spoed reageren we direct." },
      { naam: "Gratis dakinspectie", tekst: "We bekijken het dak op locatie, waar nodig met een hoogwerker, en maken foto's." },
      { naam: "Heldere offerte", tekst: "U krijgt vooraf een vaste, duidelijke prijs." },
      { naam: "Uitvoering met garantie", tekst: "We voeren het werk netjes uit, lopen het samen na en u ontvangt garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vreemde lekkage, lastig te vinden maar wel erg vervelend. Kwamen langs en hebben meerdere punten aangepakt. Logisch, gestructureerd, duidelijk gecommuniceerd. Dit zijn de mensen die je op je dak wilt hebben.", naam: "Joost B." },
      { tekst: "Glenn en zijn collega's hebben laten zien hoe ze al die goede reviews hebben verdiend bij het vervangen van mijn natte dak: snel te hulp komen, duidelijke en eerlijke kosten, keihard hun best doen voor een mooi resultaat.", naam: "M. Mansveld" },
      { tekst: "Er is sprake van een open dialoog waarin wordt besproken wat de mogelijkheden zijn en in geen enkel geval wordt gepusht tot duurdere werkzaamheden.", naam: "Alan v.d. L." },
      { tekst: "…Vandaag het team van GMK op bezoek gehad, stipt om 8.30 uur waren de mannen volgens afspraak aanwezig, keurig werden de werkzaamheden uitgelegd en resultaat was geweldig!", naam: "Mischa B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een vast team dat Amsterdamse daken kent",
    tekst: [
      "Dak Onderhoud GMK is gespecialiseerd in dakreparaties, dakonderhoud en renovaties. Onze vakmensen hebben jarenlange ervaring met alle soorten daken: bitumen, EPDM, pannen, lood en zink.",
      "We leggen de lat hoog. Daarvoor werken we samen met u: transparant, met goede communicatie en duidelijke afspraken. Zo weet u altijd waar u aan toe bent."
    ],
    foto: "img/g-over.webp", fotoPos: "46% 50%", fotoAlt: "Dakdekker van Dak Onderhoud GMK op een plat dak met uitzicht over de stad",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "In heel Amsterdam en omgeving",
    tekst: "In alle stadsdelen en de omliggende gemeenten. Voor grotere projecten komen we door heel Nederland.",
    plaatsen: ["Centrum", "West", "Nieuw-West", "Noord", "Oost", "Zuid", "Zuidoost", "Amstelveen", "Diemen", "Zaandam", "Haarlem", "Almere"]
  },

  faq: [
    { v: "Wat kost een dakdekker?", a: "Dat hangt af van het soort dak, de bereikbaarheid en de omvang van het werk. Na een gratis dakinspectie krijgt u een vaste prijs in een duidelijke offerte." },
    { v: "Hoe snel kunnen jullie langskomen?", a: "Bij spoed, zoals een acute lekkage, komen we zo snel mogelijk, vaak dezelfde dag. Onderhoud en renovatie plannen we in overleg." },
    { v: "Wat moet ik doen bij een lekkage?", a: "Zet emmers neer, leg handdoeken op de vloer en haal waardevolle spullen weg. Bel ons daarna direct. Ga bij storm of gladheid niet zelf het dak op." },
    { v: "Werken jullie ook voor VvE's?", a: "Ja. We doen dakinspecties, onderhoud en renovaties voor VvE's, met duidelijke rapportages en offertes voor het bestuur of de beheerder." },
    { v: "Hoe vaak moet ik mijn dak laten inspecteren?", a: "Minimaal één keer per jaar, het liefst in het najaar na de bladval. Na een zware storm is een extra controle verstandig." }
  ],

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. Bij spoed kunt u ons 24/7 bellen. Ma t/m vr 06:00 tot 22:00, za 10:00 tot 15:00.",
    onderwerpen: ["Daklekkage", "Dakinspectie", "Plat dak vervangen", "Pannendak", "Lood en zink", "VvE", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage boven de slaapkamer, plat dak van ongeveer 30 m², 3e verdieping",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// MvW Daktechniek B.V. (Zuidland / Spijkenisse). Bron: mvw-daktechniek.nl (10-12) + Google (5,0 / 10). Zie content.md + google.md.
// Geen 06 op de site: whatsapp uit, vast nummer om te bellen. Geen voornaam eigenaar op hun site -> bedrijfsnaam + "jullie".
// Alleen eigen foto's (site + Google-profiel).
window.SITE = {
  naam: "MvW Daktechniek",
  kortNaam: "MvW Daktechniek",
  plaats: "Zuidland",
  vak: "Dakdekker",
  titelExtra: "Dakdekker voor Voorne-Putten, Rotterdam en Zuid-Holland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 42,
  kleuren: { brand: "#1c1a3d", accent: "#8a7ee0", ink: "#15142c" },
  telefoon: "0181 322 591",
  telBel: "+31181322591",
  whatsapp: false,
  email: "info@mvw-daktechniek.nl",
  adres: ["Harregatplein 23a", "3214 VP Zuidland"],
  kvk: "87344750",
  google: { score: "5,0", aantal: 10 },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  voetTekst: "Dakdekker voor platte en hellende daken in Zuid-Holland. Bitumen, PVC, EPDM en dakpannen, lood- en zinkwerk, inspectie en onderhoud. Werkt volgens VCA, met 10 jaar garantie.",

  hero: {
    regels: ["Een heldere", "blik op", "uw dak."],
    tekst: "Dakinspectie, onderhoud, reparatie en complete renovatie van platte en hellende daken. Voor particulieren en bedrijven in heel Zuid-Holland.",
    foto: "img/hero.jpg", fotoPos: "40% 60%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 55%",
    fotoAlt: "Dakdekker van MvW Daktechniek brandt nieuwe bitumen dakbedekking op een plat dak",
    donker: true,
    punten: ["10 jaar garantie", "Werkt volgens VCA", "Particulier en zakelijk"]
  },

  spoed: {
    titel: "Daklekkage?",
    tekst: "Bij lekkage zijn we er snel en persoonlijk bij. Bel ons direct, dan kijken we wat er nodig is."
  },

  marquee: ["Bitumen daken", "PVC en EPDM", "Dakpannen", "Dakinspectie", "Dakonderhoud", "Dakreparatie", "Dakrenovatie", "Dakisolatie", "Lichtkoepels", "Lood- en zinkwerk", "Dakgoten"],

  intro: {
    kicker: "Dakdekker in Zuid-Holland",
    tekst: "Een goed dak begint met een eerlijke blik. We inspecteren, adviseren en maken uw dak met de beste en meest duurzame materialen, volgens de geldende normen. En daarna blijven we betrokken, met onderhoud op maat.",
    stats: [
      { getal: "10 jaar", label: "Garantie op een dak van ons" },
      { getal: "5,0", label: "Google-score van klanten" },
      { getal: "VCA", label: "Veilig werken op elk dak" },
      { getal: "A", label: "Kwaliteit materialen, met KOMO-attest" }
    ]
  },

  keurmerkenTitel: "Partners en keurmerken",
  keurmerken: [
    { naam: "Royal Roofing Materials", sub: "Partner", logo: "img/royal.png" },
    { naam: "Zinkunie", sub: "Partner", logo: "img/zinkunie.png" },
    { naam: "VCA", sub: "Werkt volgens VCA-richtlijnen" },
    { naam: "KOMO", sub: "Attesten op onze producten" }
  ],

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Plat of hellend, particulier of zakelijk, nieuwbouw of renovatie. We bekijken per dak wat de beste oplossing is.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/denhaag.jpg", pos: "50% 55%",
        tekst: "Bitumineuze dakbedekking (APP en SBS), te verwerken op drie manieren en per gebouw anders opgebouwd. Daarom altijd een aanbieding op maat.",
        punten: ["Renovatie en nieuwbouw", "Warm gebrand of verlijmd", "10 jaar garantie"] },
      { naam: "PVC en EPDM", foto: "img/kunststof.jpg", pos: "50% 40%",
        tekst: "Kunststof dakbedekking van PVC, EPDM of Resitrix, met hete lucht of lijm naadloos verbonden. We leggen u eerst goed uit wat bij uw dak past.",
        punten: ["PVC, EPDM en Resitrix", "Hete-lucht verbinding", "Persoonlijk advies"] },
      { naam: "Inspectie en onderhoud", foto: "img/hellevoetsluis.jpg", pos: "50% 55%",
        tekst: "Voorkomen is beter dan een lekkage. We inspecteren uw dak, geven eerlijk advies en bieden onderhoudscontracten op maat.",
        punten: ["Dakinspectie met advies", "Preventief onderhoud", "Onderhoudscontract op maat"] }
    ],
    meer: [
      { naam: "Dakreparatie en lekkage", tekst: "Snelle, persoonlijke aanpak als uw dak lekt." },
      { naam: "Dakrenovatie en isolatie", tekst: "Een compleet nieuw dak, en meteen beter geïsoleerd." },
      { naam: "Lood- en zinkwerk", tekst: "Voeg- en spouwlood aanbrengen, bestaande loketten conserveren, dakgoten." },
      { naam: "Lichtkoepels en dakramen", tekst: "Meer daglicht, netjes en waterdicht ingewerkt." },
      { naam: "Dakpannen", tekst: "Ook voor hellende daken met dakpannen kunt u bij ons terecht." },
      { naam: "Valbeveiliging", tekst: "Vaste hekken of veilige looproutes op het dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Referenties",
    titel: "Daken die we maakten",
    tekst: "Van een woning in Hellevoetsluis tot complete renovaties in Rotterdam en Den Haag.",
    items: [
      { foto: "img/p1.jpg", label: "Renovatie", sub: "Rotterdam", pos: "50% 60%" },
      { foto: "img/delft.jpg", label: "Nieuwbouw daktuin met waterbuffering", sub: "Delft", pos: "50% 50%" },
      { foto: "img/leiden.jpg", label: "Verduurzaming", sub: "Leiden", pos: "50% 60%" },
      { foto: "img/rozenburg.jpg", label: "Dakbedekking vernieuwd", sub: "Rozenburg", pos: "50% 50%" },
      { foto: "img/transport.jpg", label: "Transport en verduurzaming", sub: "Den Haag", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "10 jaar garantie op uw dak",
    tekst: "We geloven in ons product. Daarom krijgt u op al onze dakwerkzaamheden 10 jaar waterdicht-garantie. Wel zo belangrijk: laat het dak elk jaar volgens de richtlijnen onderhouden, dan blijft het dat ook.",
    lijst: {
      titel: "Zo maken we het verschil",
      punten: ["Alleen de beste en meest duurzame materialen", "Aangebracht volgens de geldende normen en richtlijnen", "Desgewenst A-testen en garantiebewijzen", "Veilig gewerkt volgens VCA", "Nazorg en onderhoud op maat"]
    },
    merken: ["Royal Roofing Materials", "Zinkunie"],
    merkenTekst: "We werken onder andere met"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Geen dak is hetzelfde. Daarom eerst kijken, dan pas een voorstel.",
    stappen: [
      { naam: "Inspectie", tekst: "We bekijken uw dak en brengen in kaart wat er speelt, ook de veiligheid op het dak." },
      { naam: "Persoonlijk advies", tekst: "We leggen uit welke dakbedekking en opbouw het beste bij uw gebouw past." },
      { naam: "Aanbieding op maat", tekst: "Een duidelijke offerte, afgestemd op uw dak en uw wensen." },
      { naam: "Vakkundig uitgevoerd", tekst: "Netjes, veilig en volgens de normen. Met 10 jaar garantie en onderhoud als u dat wilt." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Goed advies bij de inspectie van de 2 dakkapellen. … De vervanging van de dakbedekking aan de twee dakkapellen is kort daarna perfect uitgevoerd, binnen de afgesproken tijd, en tegen een concurrerende prijs!", naam: "Nico" },
      { tekst: "Professionele service. Hele prettige ervaring met deze mannen gehad. Goede communicatie, dit verliep goed. De renovatie was goed betaalbaar en van hoge kwaliteit! Netjes afgewerkt.", naam: "Noëlle G." },
      { tekst: "… Omdat ik liever een lekkage wil voorkomen … heb ik weer onderhoud laten doen aan mijn dak en gekozen voor MvW Daktechniek vanwege de goede ervaringen dat ik met ze heb. Never change a winning team zou ik zeggen!", naam: "Joan v." },
      { tekst: "Hele goede service, adviseren en denken met je mee. Daarnaast zeer vakkundig tegen een marktconforme prijs.", naam: "Rob B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een eigen visie op dakgebied",
    rol: "MvW-Daktechniek B.V., Zuidland",
    tekst: [
      "MvW Daktechniek is opgericht in Ridderkerk. Na jarenlange ervaring in verschillende werkvelden binnen de daktechniek was het tijd voor een eigen visie op dakgebied.",
      "Vakkundigheid, service en veiligheid staan bij ons voorop. We werken voor particulieren en bedrijven, op platte en hellende daken, van een dakkapel tot grote projecten in Rotterdam en Den Haag."
    ],
    foto: "img/erasmus.jpg", fotoPos: "75% 88%", fotoAlt: "Dakdekkers van MvW Daktechniek aan het werk op een dak bij de Erasmusbrug in Rotterdam",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Voorne-Putten, Rotterdam en Zuid-Holland",
    tekst: "Onze dakdekkers zijn actief in de hele regio Zuid-Holland.",
    plaatsen: ["Zuidland", "Spijkenisse", "Hellevoetsluis", "Rotterdam", "Ridderkerk"]
  },

  faq: [
    { v: "Hoeveel garantie krijg ik?", a: "Op al onze dakwerkzaamheden geven we 10 jaar garantie. Voorwaarde is dat het dak jaarlijks volgens de richtlijnen wordt onderhouden; dat kunnen we ook voor u doen." },
    { v: "Welke dakbedekking past bij mijn dak?", a: "Dat hangt af van het gebouw. We werken met bitumen (APP en SBS), PVC, EPDM, Resitrix en dakpannen, en adviseren u persoonlijk na een inspectie." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja. We werken voor zowel particulieren als de zakelijke markt, bij nieuwbouw en renovatie. Ook onderhoudscontracten op maat zijn mogelijk." },
    { v: "Hoe bereik ik jullie?", a: "Bel 0181 322 591, mail naar info@mvw-daktechniek.nl of laat hieronder uw gegevens achter." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "Vraag een inspectie of offerte aan. Dan weet u precies waar u aan toe bent."
  },

  contact: {
    titel: "Offerte of inspectie aanvragen",
    tekst: "Laat uw gegevens achter en vertel kort wat er speelt. Een foto van het dak helpt ons al een eind op weg. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Dakinspectie", "Lekkage of reparatie", "Dakrenovatie", "Onderhoud / onderhoudscontract", "Lood- en zinkwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de aanbouw lekt bij de dakrand, graag een inspectie",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

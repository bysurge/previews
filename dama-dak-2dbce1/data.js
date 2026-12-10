// Dama Dakbedekkingen (Arnhem). Bron: dama-dakbedekkingen.nl (10-12) + Google (4,9 / 107). Zie content.md.
// Insteek "vindbaar": diensten, werkgebied en vragen helder in hun eigen woorden. Geen 06: whatsapp uit, 0800-nummer.
// Geen voornaam eigenaar op de site. Reviews = echte Google-reviews (zoals ook op hun eigen site staan).
window.SITE = {
  naam: "Dama Dakbedekkingen",
  kortNaam: "Dama",
  plaats: "Arnhem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Arnhem en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#1d1e21", accent: "#d8232a", ink: "#141518" },
  telefoon: "0800 0200 826",
  telBel: "+318000200826",
  whatsapp: false,
  email: "info@dama-dakbedekkingen.nl",
  adres: ["Leemansweg 33B", "6827 BX Arnhem"],
  google: { score: "4,9", aantal: 107 },
  navCta: "Dakopname aanvragen",
  ctaTekst: "Plan een dakopname",
  voetTekst: "Dakdekkersbedrijf uit Arnhem. Met eigen ploegen al meer dan 20 jaar daken, dakgoten, schoorstenen en gevels in Arnhem en omgeving. Lid van VEBIDAK en De Geschillencommissie.",

  hero: {
    regels: ["Ruim 20 jaar", "daken in", "Arnhem."],
    tekst: "Met onze eigen ploegen. We komen persoonlijk langs en maken vooraf een duidelijke offerte: geen verrassingen achteraf.",
    foto: "img/hero.jpg", fotoPos: "60% 45%", fotoPosMobiel: "72% 50%",
    fotoAlt: "Twee dakdekkers van Dama aan het werk op een plat dak",
    donker: true,
    punten: ["Lid van VEBIDAK", "KOMO-gecertificeerde materialen", "Offerte vooraf op papier"]
  },

  spoed: {
    titel: "Lekkage?",
    tekst: "Lekkages pakken we met voorrang op. Bel ons, dan bespreken we meteen wat er nodig is.",
    knop: "Bel 0800 0200 826"
  },

  marquee: ["Platte daken", "Bitumen", "EPDM", "Dakpannen", "Dakrenovatie", "Dakisolatie", "Daklekkage", "Zinken dakgoten", "Schoorsteentechniek", "Geveltechniek", "VvE en bedrijfspanden"],

  intro: {
    kicker: "Dakdekker in Arnhem",
    tekst: "Wat ooit begon met kleine dakreparaties, groeide uit tot een dakdekkersbedrijf met een sterke reputatie. Het doel is hetzelfde gebleven: duidelijke communicatie, eerlijke service en duurzaam vakmanschap.",
    stats: [
      { getal: "20+", label: "Jaar dakdekker in Arnhem" },
      { getal: "4,9", label: "Uit 107 Google-reviews" },
      { getal: "Eigen", label: "Ploegen vanuit Arnhem" },
      { getal: "Vooraf", label: "Offerte op papier" }
    ]
  },

  keurmerkenTitel: "Aangesloten bij",
  keurmerken: [
    { naam: "VEBIDAK", sub: "Brancheorganisatie dakdekkers", logo: "img/k-vebidak.png" },
    { naam: "De Geschillencommissie", sub: "Onafhankelijke regeling" },
    { naam: "KOMO", sub: "Gecertificeerde materialen" }
  ],

  diensten: {
    titel: "Dak, goot, schoorsteen en gevel",
    tekst: "Kies uw klus. Twijfelt u? Plan een dakopname, dan bepalen we het samen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 50%",
        tekst: "Het grootste deel van ons werk. Oude laag eraf, nieuwe erop, met bitumen of EPDM. Meteen isoleren kan in dezelfde klus.",
        punten: ["Bitumen en EPDM", "Garagedaken en uitbouwen", "Meedenken over subsidie"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Dakpannen leggen, het dak renoveren met uw eigen pannen of vervangen als ze op zijn. Folie, panlatten en zo nodig het dakbeschot erbij.",
        punten: ["Losse pannen vervangen", "Dakrenovatie", "Ook monumentale woningen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "We isoleren uw dak aan de buitenkant: op een plat dak onder de nieuwe dakbedekking, op een pannendak onder de pannen.",
        punten: ["Plat dak en pannendak", "PIR-platen", "ISDE-subsidie mogelijk"] },
      { naam: "Schoorsteen en gevel", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Lekkage verhelpen, nieuw lood, opnieuw voegen en waterdicht maken. En aan de gevel: scheuren herstellen, voegen, reinigen en impregneren.",
        punten: ["Lood en loodslabben", "Voegwerk", "Metselwerk herstellen"] }
    ],
    meer: [
      { naam: "Zinken dakgoten", tekst: "Repareren, vervangen of op maat gemaakt." },
      { naam: "Daklekkage", tekst: "We sporen eerst de oorzaak op en herstellen dan precies die plek." },
      { naam: "Dakonderhoud", tekst: "Periodiek onderhoud, zodat u de staat van uw dak in beeld houdt." },
      { naam: "VvE en bedrijfspanden", tekst: "Een eigen afdeling voor grote platte daken, met open begroting en informatie aan de bewoners." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk in Arnhem en omgeving",
    tekst: "Stevig, strak en met oog voor kwaliteit.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe lichte dakbedekking", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Renovatie pannendak", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Nieuw lood rond de schoorsteen", sub: "Schoorsteentechniek", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Dak isoleren met PIR-platen", sub: "Dakisolatie", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Nieuwe zinken dakgoot", sub: "Zinkwerk", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Alles vooraf op papier. Pas na uw akkoord plannen we in.",
    stappen: [
      { naam: "Wij bellen u terug", tekst: "We nemen uw vraag door en stellen een paar vragen over uw dak." },
      { naam: "Dakopname", tekst: "Bij een grotere klus komen we langs en meten we alles op." },
      { naam: "Offerte op papier", tekst: "U weet vooraf waar u aan toe bent. Pas na uw akkoord plannen we in." },
      { naam: "Eigen ploeg aan het werk", tekst: "Komt er iets onverwachts aan het licht, dan overleggen we eerst met u." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Prijs is prijs en geen verrassingen achteraf. Werkzaamheden worden keurig netjes gedaan en omgeving opgeruimd achtergelaten.", naam: "Francois W." },
      { tekst: "Had een lekkage in het weekend. Zondagochtend gebeld en een uur later op de stoep. Meteen verholpen …", naam: "Gert-Jan H." },
      { tekst: "Onze VvE heeft dit jaar Dama gekozen om ons dak te vernieuwen. Dat is een heel goede keuze geweest. Erg fijn bedrijf, prettige medewerkers en het werk is prima uitgevoerd.", naam: "Gina A." },
      { tekst: "Nieuw pannendak gelegd door DaMa en de schoorsteen van nieuwe loodslabben voorzien. Later de zinken goten laten vervangen door dit bedrijf. Resultaat: Vaklui!", naam: "Rob de W." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Uw dak is bij ons in goede handen",
    rol: "Dama Dakbedekkingen, Leemansweg Arnhem",
    tekst: [
      "Met eigen ploegen vervangen, repareren en isoleren we daken van woningen, VvE's en bedrijfspanden in Arnhem en omgeving. Groot of klein, we werken met zorg aan elk dak.",
      "Elk detail telt, van de eerste inspectie tot de laatste afwerking. We zijn aangesloten bij VEBIDAK en De Geschillencommissie: komen we er samen niet uit, dan is er een onafhankelijke regeling."
    ],
    foto: "img/over.jpg", fotoPos: "55% 90%", fotoAlt: "Bedrijfspand en bussen van Dama Dakbedekkingen aan de Leemansweg",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Arnhem en omgeving",
    tekst: "Ons bedrijf zit aan de Leemansweg in Arnhem. Van daaruit rijden onze ploegen naar heel Arnhem en de plaatsen eromheen. Woont u net buiten dit gebied? Bel of mail ons gerust.",
    plaatsen: ["Arnhem", "Velp", "Oosterbeek", "Duiven", "Westervoort", "Elst", "Huissen", "Nijmegen"]
  },

  faq: [
    { v: "Is de offerte vrijblijvend?", a: "Ja. U krijgt de offerte op papier en weet vooraf waar u aan toe bent. Pas na uw akkoord plannen we in." },
    { v: "Wat als er tijdens het werk iets onverwachts opduikt?", a: "Dan overleggen we eerst met u. Geen verrassingen achteraf." },
    { v: "Kan ik subsidie krijgen voor dakisolatie?", a: "Als eigenaar-bewoner krijgt u vaak een deel terug via de ISDE. We denken graag met u mee." },
    { v: "Werken jullie ook voor VvE's en bedrijven?", a: "Ja. Voor grote platte daken hebben we een eigen afdeling. We nemen het hele traject over, inclusief de communicatie met uw bewoners." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Plan een vrijblijvende dakopname. Stuur gerust foto's van uw dak mee."
  },

  contact: {
    titel: "Vraag een dakopname of offerte aan",
    tekst: "Geef kort aan waarmee we u kunnen helpen. We bellen u terug. Stuur gerust foto's van uw dak mee.",
    onderwerpen: ["Daklekkage", "Plat dak of bitumen", "Dakpannen", "Dakisolatie", "Zinken dakgoot", "Schoorsteen", "Gevel", "Weet ik niet, kom kijken"],
    voorbeeld: "Bijvoorbeeld: blazen in de dakbedekking van de uitbouw",
    belofte: "We bellen u terug."
  }
};

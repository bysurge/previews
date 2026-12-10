// Teulings Onderhoud, Zaltbommel. Bron: teulingsonderhoud.nl (10-12) + Google (5,0 uit 41). Zie content.md en google.md.
// Geen eigenaarsnaam op de site. Garantie zonder aantal jaren op hun site: geen jaren genoemd. Logo = hun inline-SVG.
// LET OP: andere zaak dan "teuling" (Teuling Totaalonderhoud, Zwijndrecht, 06 54291750) die al in data/vakmensen.json staat.
window.SITE = {
  naam: "Teulings Onderhoud",
  kortNaam: "Teulings",
  plaats: "Zaltbommel",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zaltbommel voor pannendaken en platte daken",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-opfoto.svg",
  logoHoogte: 30,
  kleuren: { brand: "#0f1b35", accent: "#f2801f" },
  telefoon: "06 25 57 52 28",
  telefoonIntl: "31625575228",
  telBel: "+31625575228",
  email: "info@teulingsonderhoud.nl",
  adres: ["Fiep Westendorpplein 38", "5302 TA Zaltbommel"],
  kvk: "84086475",
  google: { score: "5,0", aantal: "41" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Zaltbommel. We repareren, onderhouden en vernieuwen pannendaken en platte daken in de Bommelerwaard, de Betuwe en omgeving.",

  hero: {
    regels: ["Dak lek", "of versleten?"],
    tekst: "Van een lekkende schoorsteen tot een compleet nieuw dak: wij repareren, onderhouden en vernieuwen uw dak. U begint met een gratis dakinspectie en weet vooraf precies wat het kost.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "62% 50%",
    fotoAlt: "Twee dakdekkers van Teulings Onderhoud aan het werk op een dak in Zaltbommel",
    donker: true,
    punten: ["Gratis dakinspectie", "Binnen twee dagen contact", "Heldere prijs vooraf"]
  },

  marquee: ["Daklekkage", "Dakreparatie", "Dakrenovatie", "Pannendaken", "Bitumen", "Nokvorsten", "Schoorsteenrenovatie", "Zinken goten", "Dakisolatie", "Dakonderhoud"],

  spoed: {
    titel: "Storm of lekkage? Bel ons, 24/7.",
    tekst: "De vochtplek zit zelden recht onder het lek. Wij zoeken waar het water echt binnenkomt en lossen het op. Stuur gerust eerst een foto via WhatsApp.",
    knop: "Bel 06 25 57 52 28"
  },

  intro: {
    kicker: "Vakwerk op uw dak",
    tekst: "Bij dakwerk maken de details het verschil. Daarom combineren we traditioneel vakmanschap met moderne technieken, voor platte daken en pannendaken. We zeggen eerlijk wat er nodig is, en doen niet meer dan dat.",
    stats: [
      { getal: "€ 0", label: "Dakinspectie met direct advies" },
      { getal: "2 dagen", label: "Binnen die tijd contact" },
      { getal: "5,0", label: "Uit 41 Google-reviews" },
      { getal: "24/7", label: "Bereikbaar bij storm of lekkage" }
    ]
  },

  keurmerkenTitel: "Beoordeeld door klanten",
  keurmerken: [
    { naam: "Trustoo Top Pro 2025", sub: "Beoordeeld door klanten", logo: "img/trustoo.png" },
    { naam: "Gecertificeerde materialen", sub: "Voor een dak dat jarenlang meegaat" }
  ],

  diensten: {
    titel: "Pannendak of plat dak, klein of compleet",
    tekst: "Last van lekkage of schade, toe aan iets nieuws, of wilt u zeker weten dat het goed zit? Wij helpen u verder.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Daklekkage", foto: "img/d-lekkage.jpg", pos: "50% 50%",
        tekst: "We zoeken waar het water echt binnenkomt, want de vochtplek op het plafond zit zelden recht onder het lek. Daarna maken we het blijvend dicht.",
        punten: ["Oorzaak opgespoord", "24/7 bij storm of lekkage", "Ook na stormschade"] },
      { naam: "Dakrenovatie", foto: "img/d-renovatie.jpg", pos: "50% 40%",
        tekst: "Uw dak in één keer vernieuwd: oude pannen en panlatten eraf, nieuwe folie, nieuwe pannen. Een compleet nieuw dak, snel opgeleverd.",
        punten: ["Nieuwe folie en panlatten", "Zinken goten en boeiboorden", "Snel opgeleverd"] },
      { naam: "Pannendak", foto: "img/d-pannen.jpg", pos: "50% 50%",
        tekst: "Kapotte of poreuze pannen vervangen, of een compleet nieuw pannendak. Mos en witte vlekken zijn vaak een eerste teken.",
        punten: ["Herstel of nieuw", "Pannen in overleg gekozen", "Nauwkeurig gelegd"] },
      { naam: "Bitumen dakbedekking", foto: "img/d-bitumen.jpg", pos: "50% 60%",
        tekst: "Een plat dak dat weer droog blijft. Bobbels in de bitumen betekenen vocht of lucht onder de dakbedekking; wij vervangen het vakkundig.",
        punten: ["Aanbouw, garage, balkon", "Oude laag volledig eraf", "Nieuwe daktrim en afvoer"] },
      { naam: "Nokvorsten en schoorsteen", foto: "img/d-schoorsteen.jpg", pos: "50% 45%",
        tekst: "Losse nokvorsten weer vast en waterdicht. Voegwerk, lood en kap van de schoorsteen vernieuwd, want daar zit vaak de zwakste plek van een pannendak.",
        punten: ["Nokvorsten vastzetten", "Lood- en voegwerk", "Schoorsteenrenovatie"] },
      { naam: "Dakisolatie en onderhoud", foto: "img/d-isolatie.jpg", pos: "50% 50%",
        tekst: "Een warmere zolder en lagere stookkosten met dakisolatie. En met onderhoud verhelpen we kleine gebreken op tijd, voordat het een dure reparatie wordt.",
        punten: ["Warmere zolder", "Kleine gebreken op tijd", "Check vóór zonnepanelen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Onze projecten spreken voor zich",
    tekst: "Een paar daken waar we onlangs aan werkten, in Zaltbommel en omgeving.",
    items: [
      { foto: "img/p-dakkapel.jpg", label: "Compleet nieuw dak binnen één week", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p-steiger.jpg", label: "Steiger en daklift in de binnenstad", sub: "Dakrenovatie", pos: "50% 40%" },
      { foto: "img/p-platdak.jpg", label: "Dakbedekking vervangen in de Spoorwiel", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p-panlatten.jpg", label: "Nieuwe folie en panlatten", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p-straat.jpg", label: "Pannendak vernieuwd, van boven gezien", sub: "Pannendak", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Geen verrassingen achteraf",
    titel: "Eerst kijken, dan een eerlijke prijs",
    tekst: "Pas bij uw akkoord gaan we aan de slag. In de offerte staat precies wat we doen, en op ons dakwerk krijgt u garantie.",
    lijst: {
      titel: "Waarom Teulings Onderhoud",
      punten: ["Gratis dakinspectie vooraf", "Heldere, gespecificeerde offerte", "Gecertificeerde materialen", "Binnen twee dagen contact", "Garantie op ons dakwerk"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ons huis in De Waluwe kreeg een volledige dakrenovatie. Teulings Onderhoud heeft de oude pannen en panlatten verwijderd en nieuwe folie gelegd. Daarna gingen er nieuwe pannen op en zijn de zinken goten en boeiboorden ook vervangen. …", naam: "Bert J." },
      { tekst: "Bitumen dak van onze aanbouw laten vervangen en isoleren. De oude laag is helemaal verwijderd en er ligt nu nieuw dakleer op. Het werk was in twee dagen klaar en de tuin werd schoon achtergelaten.", naam: "Fleur v. D." },
      { tekst: "Onlangs nok en schoorsteen renovatie laten uitvoeren door Teulings Onderhoud ivm lekkage. Deze jongens verstaan hun vak tot in detail! Zijn eerlijk, transparant en denken graag met u mee.", naam: "Astrid H." },
      { tekst: "Netjes en correct gewerkt! Als er problemen zijn, lossen ze het netjes op en nemen ze hun verantwoordelijkheid! Hebben ons epdm balkon dak vervangen voor pvc dakbedekking.", naam: "Rien v. d. H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Eerlijk advies, vakwerk tot in detail",
    tekst: [
      "Teulings Onderhoud is een dakdekkersbedrijf uit Zaltbommel. We werken aan pannendaken en platte daken, van een kleine reparatie tot een complete renovatie.",
      "Zink is een specialistisch materiaal dat gesoldeerd moet worden, een vak apart, maar precies waar wij in uitblinken. En we nemen de tijd om alles helder uit te leggen, zodat u precies weet waar u aan toe bent."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van Teulings Onderhoud aan het werk bij de nok",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Uw dak in 4 stappen",
    tekst: "Binnen 60 seconden aangevraagd. Daarna houden we het simpel en duidelijk.",
    stappen: [
      { naam: "Aanvraag", tekst: "Vul het formulier in of bel ons. Hoe meer u vertelt, hoe beter we u helpen." },
      { naam: "Gratis dakinspectie", tekst: "We plannen een adviesgesprek of kosteloze inspectie op een moment dat u past." },
      { naam: "Heldere prijs", tekst: "Uit de inspectie volgt een eerlijke prijs voor het werk dat echt nodig is." },
      { naam: "Uitvoering", tekst: "Bij akkoord plannen we het werk samen in en leveren we het netjes op." }
    ]
  },

  werkgebied: {
    titel: "Vanuit Zaltbommel snel bij u",
    tekst: "We werken in de Bommelerwaard, de Betuwe, rond Gorinchem en Leerdam en in Brabant.",
    plaatsen: ["Zaltbommel", "Gameren", "Hedel", "Kerkdriel", "Tiel", "Geldermalsen", "Gorinchem", "Leerdam", "Raamsdonksveer", "Rijen"]
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. De dakinspectie is gratis en vrijblijvend. U krijgt direct helder advies over de staat van uw dak." },
    { v: "Hoe snel nemen jullie contact op?", a: "Binnen twee dagen na uw aanvraag nemen we contact met u op om een adviesgesprek of inspectie in te plannen." },
    { v: "Waarom zit de vochtplek niet onder het lek?", a: "Water loopt vaak een eind over het dakbeschot of langs balken voordat het zichtbaar wordt. Daarom zoeken we eerst de echte oorzaak." },
    { v: "Moet ik mijn dak laten nakijken voor zonnepanelen?", a: "Dat is verstandig. Liggen er oude dakpannen, dan voorkomt een controle vooraf dat u later dubbele kosten maakt." },
    { v: "Krijg ik garantie op het werk?", a: "Ja, op ons dakwerk krijgt u garantie. In de offerte staat precies wat we doen." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 35%",
    titel: "Twijfelt u over uw dak? Laat het gratis nakijken.",
    tekst: "Een vochtplek, losse nokvorsten of mos op de pannen? We komen langs en vertellen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Vraag vrijblijvend uw offerte aan",
    tekst: "Vertel kort wat er speelt. Een foto via WhatsApp mag ook, dan kijken we direct mee.",
    onderwerpen: ["Daklekkage", "Dakrenovatie", "Pannendak", "Bitumen / plat dak", "Nok of schoorsteen", "Dakisolatie", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek op zolder na de laatste storm",
    belofte: "Binnen twee dagen nemen we contact met u op."
  }
};

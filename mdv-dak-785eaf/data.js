// MDV Dakwerken (Woerden). Bron: mdv-dakwerken.nl (8-12) + Google (4,9 / 47). Zie content.md.
// Alleen eigen foto's (Google-profiel + eigen projectfoto's van de site). Stockfoto's van hun site (dakleer-rol,
// zonnepanelen, isolatie, zolder) NIET gebruikt. Voornaam eigenaar (Milo) staat alleen in reviews, niet als eigenaar op de site.
window.SITE = {
  naam: "MDV Dakwerken",
  kortNaam: "MDV Dakwerken",
  plaats: "Woerden",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Woerden en omstreken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#1c1916", accent: "#e8892c", ink: "#151210" },
  telefoon: "06 47 47 37 07",
  telefoonIntl: "31647473707",
  telBel: "+31647473707",
  email: "info@mdv-dakwerken.nl",
  adres: ["Trasmolenlaan 12", "3447 GZ Woerden"],
  google: { score: "4,9", aantal: "47" },
  navCta: "Gratis inspectie",
  ctaTekst: "Vrijblijvende offerte",
  waTekst: "App MDV",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Woerden en heel Midden-Nederland: dakreparatie, daklekkage, pannendaken, platte daken (bitumen en EPDM), schoorstenen, lood- en zinkwerk en dakisolatie.",

  hero: {
    regels: ["Sterk in", "dakwerk."],
    tekst: "Van een losse nokvorst tot een compleet nieuw pannendak. De eigenaar staat zelf op het dak, met een vast team van ervaren vakmensen.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "78% 50%",
    fotoAlt: "Het team van MDV Dakwerken aan het werk op een oranje pannendak in Woerden",
    donker: true,
    punten: ["Tot 10 jaar garantie", "Meer dan 14 jaar ervaring", "Gratis dakinspectie"]
  },

  marquee: ["Dakreparatie", "Daklekkage", "Pannendaken", "Bitumen en EPDM", "Schoorsteenrenovatie", "Nokvorsten", "Loodslabben", "Dakgoten", "Dakisolatie", "Woerden en omstreken"],

  spoed: {
    titel: "Lekkage na een storm? Stuur een foto.",
    tekst: "Bij een daklekkage of stormschade komen we snel kijken. App een foto van het dak of bel direct, dan denken we meteen mee.",
    knop: "Bel 06 47 47 37 07"
  },

  intro: {
    kicker: "Dakdekker in Woerden",
    tekst: "Persoonlijke service en vakwerk op het dak. U heeft één aanspreekpunt, krijgt eerlijk advies en weet vooraf waar u aan toe bent. Zo hebben we in Woerden en omstreken een trouwe klantenkring opgebouwd.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "47", tel: 47, label: "Google-reviews" },
      { getal: "14+", label: "Jaar ervaring" },
      { getal: "10 jaar", label: "Garantie op werkzaamheden" }
    ]
  },

  diensten: {
    titel: "Alles op en rond het dak",
    tekst: "Hellend of plat, groot of klein, voor particulieren en bedrijven. Eerst een inspectie, dan een duidelijke offerte.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie en pannendaken", foto: "img/pannen.jpg", pos: "50% 40%",
        tekst: "Dakpannen vervangen, opnieuw leggen of een compleet nieuw pannendak, inclusief isolatie en folie.",
        punten: ["Dakpannen vervangen", "Nieuw pannendak", "Vogelwering"] },
      { naam: "Daklekkage en stormschade", foto: "img/lekkage.jpg", pos: "50% 60%",
        tekst: "We sporen de oorzaak van de lekkage op en lossen hem vakkundig op, op een hellend of plat dak.",
        punten: ["Lekkage opsporen", "Spoedreparatie", "Loodslabben vervangen"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 60%",
        tekst: "Bitumen dakleer branden of een EPDM-dakbedekking: we repareren, renoveren of leggen een nieuw plat dak.",
        punten: ["Bitumen dakbedekking", "EPDM", "Plat dak isoleren"] },
      { naam: "Schoorsteen en nokvorsten", foto: "img/schoorsteen2.jpg", pos: "50% 45%",
        tekst: "Schoorstenen voegen, herstellen en impregneren. Losse nokvorsten zetten we weer stevig vast.",
        punten: ["Schoorsteen voegen", "Nokvorst vastzetten", "Lood- en zinkwerk"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Een goed geïsoleerd dak houdt de warmte binnen. We isoleren schuine en platte daken, van binnen of van buiten.",
        punten: ["Schuin dak isoleren", "Plat dak isoleren", "Bij een dakrenovatie"] },
      { naam: "Dakgoten", foto: "img/steiger.jpg", pos: "50% 60%",
        tekst: "Lekkende, losse of verstopte dakgoten repareren we, of we vervangen ze door een nieuwe goot.",
        punten: ["Goot repareren", "Goot vervangen", "Regenpijp"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Pannendaken, platte daken en schoorstenen in Woerden en omstreken.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuw plat dak met strakke randen", sub: "Plat dak", pos: "50% 55%" },
      { foto: "img/p6.jpg", label: "Nieuwe panlatten en isolatie op een lang dak", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Pannendak opnieuw gelegd met isolatie", sub: "Dakrenovatie", pos: "50% 45%" },
      { foto: "img/p2.jpg", label: "Plat dak aan de rivier", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Platte daken op een rij", sub: "Bitumen", pos: "50% 40%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vooraf, netjes opgeleverd.",
    stappen: [
      { naam: "Neem contact op", tekst: "Bel, app of vul het formulier in. We plannen een afspraak wanneer het u schikt." },
      { naam: "Inspectie", tekst: "We komen langs, bekijken het dak en maken foto's, zodat u ziet wat er aan de hand is." },
      { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte. Gaat u akkoord, dan gaan we aan de slag." },
      { naam: "Garantie", tekst: "Na oplevering krijgt u tot 10 jaar garantie op onze werkzaamheden, met bewijs." }
    ]
  },

  garantie: {
    kicker: "Waarom MDV",
    navNaam: "Garantie",
    titel: "Tot 10 jaar garantie",
    tekst: "Pas als u tevreden bent, zijn wij dat ook. Daarom krijgt u op onze werkzaamheden tot 10 jaar garantie, met bijbehorend bewijs.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Meer dan 14 jaar ervaring",
        "De eigenaar staat zelf op het dak",
        "Voor particulieren én bedrijven",
        "Persoonlijke service en eerlijk advies",
        "Binnen 2 werkdagen reactie op uw aanvraag"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ons pannendak had op meerdere plaatsen lekkage. Milo heeft het dak goed geïnspecteerd en foto's gemaakt, die hij naar ons gestuurd heeft. Een offerte gemaakt, met een nette prijs. Zeker niet het gevoel dat het vel ons van de neus wordt gehaald.", naam: "Annemiek V." },
      { tekst: "Onze schoorsteen was in behoorlijk slechte staat, de voegen lieten overal los. Na de renovatie en het plaatsen van een nieuwe kap ziet het er weer als nieuw uit en trekt de kachel ook veel beter.", naam: "Harri P." },
      { tekst: "Ik had geen idee waar de lekkage vandaan kwam, maar na de gratis dakinspectie was het al snel duidelijk. … Ze hebben het direct vervangen en nu is alles weer waterdicht.", naam: "Ansgar A." },
      { tekst: "Naar alle tevredenheid het dak laten overlagen. Milo denkt mee in de mogelijkheden voor isoleren. Goede prijs/kwaliteit.", naam: "Marc K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "De eigenaar staat zelf op het dak",
    rol: "MDV Dakwerken, Woerden",
    tekst: [
      "Bij MDV Dakwerken combineren we vakmanschap met persoonlijke service. De eigenaar staat zelf op het dak, zodat u altijd één aanspreekpunt heeft en zeker weet dat het werk met zorg wordt uitgevoerd.",
      "Samen met een vast team van ervaren vakmensen doen we elke klus, van een kleine reparatie tot een complete dakrenovatie. Afspraak is afspraak."
    ],
    foto: "img/schoorsteen.jpg", fotoPos: "70% 40%", fotoAlt: "Vakman van MDV Dakwerken op een schoorsteen",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Woerden en heel Midden-Nederland",
    tekst: "Ons klantenbestand is opgebouwd in Woerden, maar we werken in de wijde omgeving.",
    plaatsen: ["Woerden", "Utrecht", "Gouda", "Bodegraven", "Montfoort", "Oudewater", "Nieuwerbrug", "Harmelen", "Kamerik", "Zegveld"]
  },

  faq: [
    { v: "Is de dakinspectie gratis?", a: "Ja. We komen langs, bekijken uw dak en maken een vrijblijvende offerte." },
    { v: "Ik heb een lekkage. Wat nu?", a: "Bel of app direct, het liefst met een foto. Bij een lekkage of stormschade komen we zo snel mogelijk." },
    { v: "Hoeveel garantie krijg ik?", a: "Op onze werkzaamheden krijgt u tot 10 jaar garantie, met bijbehorend bewijs." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, voor particulieren en zakelijke klanten, op hellende en platte daken, groot en klein." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Klaar voor een dak waar u weer jaren tegen kunt?",
    tekst: "Vraag een gratis inspectie aan. We komen langs en geven eerlijk advies."
  },

  contact: {
    titel: "Gratis inspectie of offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. U hoort binnen 2 werkdagen van ons, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Daklekkage", "Dakreparatie", "Pannendak", "Plat dak", "Schoorsteen", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de schoorsteen, pannendak uit de jaren '70",
    belofte: "U hoort binnen 2 werkdagen van ons."
  }
};

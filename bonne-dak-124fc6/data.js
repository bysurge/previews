// Bonné Dakonderhoud (Tilburg). Bron: bonnedak.nl (10-12) + Google (4,7 / 207). Zie content.md.
// Alleen eigen foto's (site + Google). Logo = hun eigen SVG (wit/groen voor op foto, donkergroen voor lichte nav).
window.SITE = {
  naam: "Bonné Dakonderhoud",
  kortNaam: "Bonné",
  plaats: "Tilburg",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Tilburg en Midden-Brabant",
  logo: "img/logo.svg",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoOpFoto: "img/logo-foto.svg",
  logoWit: "img/logo-foto.svg",
  logoHoogte: 48,
  kleuren: { brand: "#14301c", accent: "#6ebf6b", ink: "#131a15" },
  telefoon: "06 26 93 71 70",
  telefoonIntl: "31626937170",
  email: "info@bonnedak.nl",
  google: { score: "4,7", aantal: "207" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf uit Tilburg voor dakonderhoud, dakreparatie en dakrenovatie. Gratis dakinspectie, geen voorrijkosten en 10 jaar garantie op dakrenovaties.",

  hero: {
    regels: ["Een dak", "dat jaren later", "nog net zo ligt."],
    tekst: "Bonné Dakonderhoud is een familiebedrijf uit Tilburg dat al ruim twintig jaar daken doet. Van een lekkage tot een compleet nieuw dak, in heel Midden- en West-Brabant.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "68% 60%",
    fotoAlt: "Dakdekker van Bonné Dakonderhoud brandt bitumen dakbedekking op een plat dak in Tilburg",
    donker: true,
    punten: ["Gratis dakinspectie", "Geen voorrijkosten", "10 jaar garantie op renovaties"]
  },

  marquee: ["Dakinspectie", "Daklekkage", "Pannendaken", "Bitumen", "EPDM", "Schoorstenen", "Nokvorsten", "Dakgoten", "Dakisolatie", "Dak vervangen", "Tilburg en omgeving"],

  spoed: {
    titel: "Lekkage? Ook 's avonds en in het weekend.",
    tekst: "Bij een lekkage nemen we ook buiten kantoortijd spoedgevallen aan in Tilburg en omgeving. Bel direct, of stuur een foto via WhatsApp.",
    knop: "Bel 06 26 93 71 70"
  },

  intro: {
    kicker: "Dakdekker in Tilburg",
    tekst: "Wat wij aanbrengen, moet er jaren later nog net zo bij liggen. Daarom maken we foto's en video's van uw dak, zodat u zelf ziet wat er speelt.",
    stats: [
      { getal: "4,7", label: "Gemiddeld op Google" },
      { getal: "207", tel: 207, label: "Google-reviews" },
      { getal: "9,7", label: "Op Trustoo" },
      { getal: "20+", label: "Jaar ervaring" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Platte daken en pannendaken, voor particulieren en bedrijven. Altijd eerst een gratis dakinspectie.",
    knop: "Gratis dakinspectie",
    items: [
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "We sporen het lek snel op en repareren het vakkundig, ook bij de schoorsteen. U krijgt vooraf een duidelijke prijsindicatie.",
        punten: ["Lek opsporen", "Schoorsteenlekkage", "Spoed"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Verzakte of gebroken pannen, een versleten nok of loslatend lood: van panlatten en folie tot kilgoten, alles waterdicht afgewerkt.",
        punten: ["Pannen vervangen", "Loodwerk", "Kilgoten"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Bitumen dakbedekking aanbrengen en onderhouden, en EPDM-daken repareren. Nieuw plat dak of een gerichte reparatie.",
        punten: ["Bitumen", "EPDM", "Onderhoud"] },
      { naam: "Schoorstenen en nokvorsten", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Schoorstenen opnieuw voegen of renoveren, en nokvorsten weer strak en vast over de volle lengte.",
        punten: ["Voegwerk", "Renovatie", "Nokvorsten"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Gaat uw dakbedekking eraf, laat dan meteen de isolatie meenemen. Apart laten doen betekent later opnieuw steiger en sloopwerk.",
        punten: ["Plat dak", "Schuin dak", "Advies"] },
      { naam: "Dak vervangen", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Is uw dak op? We vervangen het compleet, met 10 jaar garantie op onze dakrenovaties.",
        punten: ["Compleet nieuw dak", "Pannendak", "10 jaar garantie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent werk in en rond Tilburg",
    tekst: "Nieuw, hersteld en strak afgewerkt.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe rode pannen, strak tot aan de gevel", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nieuw plat dak, klaar voor de afwerking", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Waterdicht loodwerk rond de schoorsteen", sub: "Schoorsteen", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Waar twee dakvlakken samenkomen: dicht en gecoat", sub: "Kilgoot", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Dakbedekking branden, naad voor naad", sub: "Plat dak", pos: "50% 40%" }
    ]
  },

  werkwijze: {
    titel: "Al uw dakklussen zó geregeld",
    tekst: "Geen voorrijkosten, ook niet als u verder weg woont.",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We inspecteren uw dak grondig en maken foto's en video's van wat we zien." },
      { naam: "Advies en prijsindicatie", tekst: "U ontvangt een adviesrapport en een transparante prijsindicatie." },
      { naam: "Uitvoering", tekst: "Werkzaamheden en planning stemmen we in overleg met u af." },
      { naam: "Nazorg en garantie", tekst: "Na afloop krijgt u onderhoudsadvies en garantie op het uitgevoerde werk." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vanaf de eerste kennismaking tot aan de oplevering: vakmanschap zoals je het hoopt te vinden! … Een bedrijf waar je met een goed gevoel je dak aan toevertrouwt.", naam: "Frits G." },
      { tekst: "Dit bedrijf is zeer kundig en heeft hele fijne mensen in dienst. Ze zijn echte vakmensen. Zowel voor plat dak als voor pannendak. Wat ze beloven maken ze waar.", naam: "Petra B." },
      { tekst: "Het patroon werd helemaal hersteld, nieuw lood gelegd en het bitumen dak volledig vervangen. … Wij zijn erg tevreden met dit top bedrijf.", naam: "Christiaan F." },
      { tekst: "Net na de werkzaamheden vielen er een aantal flinke buien waardoor het direct een mooie test was of alles weer waterdicht was. Geen lekkage dus prima werk.", naam: "Stephan M." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Familiebedrijf uit Tilburg",
    rol: "Bonné Dakonderhoud, Tilburg",
    tekst: [
      "Bonné Dakonderhoud is een familiebedrijf uit Tilburg dat hier al ruim twintig jaar daken doet. Inmiddels gingen meer dan 1500 klanten u voor.",
      "Van wat we op uw dak aantreffen maken we foto's en video's, zodat u met eigen ogen ziet wat er speelt, ook op de plek waar u zelf nooit komt.",
      "Hoe goed we ons werk doen, bepalen onze klanten. Op Trustoo staan we gemiddeld op een 9,7, op Google op een 4,7."
    ],
    foto: "img/over.jpg", fotoPos: "50% 25%", fotoAlt: "Twee mannen van Bonné Dakonderhoud bij de bedrijfsbus",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Midden- en West-Brabant",
    tekst: "Vanuit Tilburg komen we onder meer in:",
    plaatsen: ["Tilburg", "Goirle", "Oisterwijk", "Hilvarenbeek", "Gilze", "Moergestel", "Udenhout", "Rijen", "Dongen", "Waalwijk", "Kaatsheuvel", "Riel", "Loon op Zand", "Breda", "Eindhoven", "Helmond"]
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. De dakinspectie is gratis en we rekenen geen voorrijkosten, ook niet als u verder weg woont." },
    { v: "Ik heb nu een lekkage. Wat moet ik doen?", a: "Bel direct. Ook 's avonds en in het weekend nemen we spoedgevallen aan. Zet ondertussen een emmer neer en haal spullen weg bij de natte plek." },
    { v: "Krijg ik garantie?", a: "Ja. Op onze dakrenovaties en -installaties geven we tien jaar garantie, en ook op reparaties krijgt u garantie." },
    { v: "Kan ik de isolatie meteen laten meenemen?", a: "Dat raden we aan. Gaat de dakbedekking er toch af, dan scheelt het later opnieuw betalen voor steiger en sloopwerk." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Hoe ligt uw dak erbij?",
    tekst: "Vraag een gratis dakinspectie aan. U krijgt foto's, advies en een eerlijke prijsindicatie."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Laat uw gegevens achter en vertel kort wat er speelt. We nemen binnen 24 uur contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Gratis dakinspectie", "Lekkage", "Pannendak", "Plat dak", "Schoorsteen", "Nokvorsten", "Dakgoot", "Dakisolatie", "Dak vervangen"],
    voorbeeld: "Bijvoorbeeld: er zit een vochtplek op het plafond onder de schoorsteen",
    belofte: "We nemen binnen 24 uur contact met u op."
  }
};

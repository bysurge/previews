// Boosten Dakwerken, Venray (Oostrum). Bron: boostendakwerken.nl (Lovable-site, gerenderd 10-12) + Google (4,8 uit 59).
// Cijfers op hun site zijn tegenstrijdig (1000+ / 815 / 656+ klanten, "12 jr" vs "10 jaar" garantie): ALLE aantallen en garantiejaren weggelaten.
// Stock/AI-beelden van hun site (dakdekker bij zonsondergang, luchtfoto's, dakkapellen) niet gebruikt. Alleen eigen foto's (site + Google).
window.SITE = {
  naam: "Boosten Dakwerken",
  kortNaam: "Boosten Dakwerken",
  plaats: "Venray",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Venray, Noord-Limburg en Noord-Brabant",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 62,
  kleuren: { brand: "#1c1d1f", accent: "#f2b81c" },
  telefoon: "06 38 04 40 47",
  telefoonIntl: "31638044047",
  telBel: "+31638044047",
  email: "boosten.dakwerken@hotmail.com",
  adres: ["De Voorde 3-21", "5807 EZ Venray"],
  kvk: "93893728",
  google: { score: "4,8", aantal: "59" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag gratis offerte aan",
  waTekst: "Stuur een WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Venray voor dakrenovatie, nieuwe daken, onderhoud en lekkages in Noord-Limburg en Noord-Brabant. VCA-gecertificeerd en volledig verzekerd.",

  hero: {
    regels: ["Uw dak.", "Vakwerk dat staat."],
    tekst: "Dakrenovatie, nieuwe daken, onderhoud en spoedhulp bij lekkage in Venray en omgeving. Eerlijk advies, een vaste prijs vooraf en garantie op werk en materiaal.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 30%",
    fotoAlt: "Woning met een nieuw pannendak van Boosten Dakwerken",
    donker: true,
    punten: ["Gratis dakinspectie", "Vaste prijs vooraf", "VCA-gecertificeerd"]
  },

  marquee: ["Dakrenovatie", "Nieuwe daken", "Pannendaken", "Bitumen", "EPDM", "Lichtkoepels", "Loodwerk", "Dakgoten", "Daklekkage", "Dakonderhoud"],

  spoed: {
    titel: "Lekt uw dak door de regen? Vaak dezelfde dag geholpen.",
    tekst: "Bij lekkage zijn we 24/7 bereikbaar. We sporen het probleem op, maken zo nodig eerst een noodreparatie en lossen het daarna definitief op. Stuur gerust eerst een foto via WhatsApp.",
    knop: "Bel 06 38 04 40 47"
  },

  intro: {
    kicker: "Boosten Dakwerken",
    tekst: "Echte dakdekkers, geen tussenpersonen. U praat direct met de mensen die het werk doen: korte lijnen, eerlijk advies en werk dat staat. Of het nu om een spoedlekkage gaat of een complete dakrenovatie.",
    stats: [
      { getal: "24/7", label: "Lekkagedienst" },
      { getal: "Gratis", label: "Dakinspectie bij offerte" },
      { getal: "Eigen", label: "Vaste ploeg, geen onderaannemers" },
      { getal: "VCA", label: "Gecertificeerd en verzekerd" }
    ]
  },

  diensten: {
    titel: "Van reparatie tot nieuw dak",
    tekst: "We werken met A-merken als Monier, Koramic, Firestone EPDM en Rockwool. Elke klus begint met een gratis inspectie en een heldere offerte met vaste prijs.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 45%",
        tekst: "Volledige renovatie van uw bestaande dak: oude pannen en latten eraf, nieuwe isolatie en een strak nieuw dak.",
        punten: ["Duurzame A-merk materialen", "Ervaren eigen dakdekkers", "Netjes opgeleverd"] },
      { naam: "Nieuwe daken", foto: "img/nieuw.jpg", pos: "50% 50%",
        tekst: "Hellend dak, plat dak of een bijzondere constructie. Maatwerk van A tot Z, met begeleiding van begin tot eind.",
        punten: ["Pannen, bitumen of EPDM", "Begeleiding van A tot Z", "Strak eindresultaat"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 40%",
        tekst: "24/7 spoedhulp bij lekkage. Wij sporen het probleem op en lossen het op, waar het kan in één bezoek.",
        punten: ["24/7 bereikbaar", "Noodreparatie indien nodig", "Definitieve oplossing"] },
      { naam: "Platte daken", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Nieuw bitumen of EPDM op uw platte dak, met loodwerk, dakgoten en aansluitingen in één keer waterdicht afgewerkt.",
        punten: ["Bitumen en EPDM", "Ook vlamloos werken", "Lood en dakgoten mee"] },
      { naam: "Lichtkoepels en daklichten", foto: "img/koepel.jpg", pos: "50% 55%",
        tekst: "Een oude, lekkende lichtkoepel vervangen we door een nieuwe, strak aangesloten op de dakbedekking.",
        punten: ["Koepel vervangen", "Waterdicht aangesloten", "Meer licht binnen"] },
      { naam: "Dakinspectie en onderhoud", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Periodiek onderhoud voorkomt dure reparaties. U krijgt een helder rapport met foto's en advies.",
        punten: ["Rapport met foto's", "Reinigen en klein herstel", "Gratis bij offerte"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Echt werk. Echte daken.",
    tekst: "Een greep uit recente klussen in Noord-Limburg en Noord-Brabant.",
    items: [
      { foto: "img/p-plat.jpg", label: "Nieuwe dakbedekking op een aanbouw", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p-detail.jpg", label: "Strak afgewerkte randen", sub: "Detail", pos: "50% 50%" },
      { foto: "img/p-licht.jpg", label: "Nieuwe lichtstraat", sub: "Daklicht", pos: "50% 50%" },
      { foto: "img/p-strook.jpg", label: "Bitumen op een smalle dakstrook", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p-dakkapel.jpg", label: "Voorbereiding langs de gevel", sub: "Voorbereiding", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Garantie op werk én materiaal",
    tekst: "U krijgt een vaste prijs vooraf en na de oplevering onze schriftelijke garantie. We zijn VCA-gecertificeerd en volledig verzekerd, en de werkplek ruimen we elke dag netjes op.",
    lijst: {
      titel: "Waarom Boosten Dakwerken",
      punten: ["Eigen vaste ploeg, geen onderaannemers", "Gratis dakinspectie bij offerte", "Vaste prijs, geen verrassingen", "Nazorg en garantie schriftelijk vastgelegd", "Binnen 24 uur reactie"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ik ben onlangs verhuisd en helaas kreeg ik kort daarna te maken met een lekkage. … Gelukkig heb ik na mijn contact met hen meteen ervaren hoe goed en snel er werd gereageerd. … Een groot compliment voor de snelle, vriendelijke en betrokken service.", naam: "Shivan H." },
      { tekst: "Ondanks dat het door onmacht ff was uitgesteld, hebben de heren topwerk geleverd!!! We hadden een afschuwelijke lichtkoepel en een super lelijke groene dakdekking wat los lag en daardoor continue lekkages gaf. …", naam: "Familie Manberg" },
      { tekst: "Vroeg hier (06.00 uur), in de zon, in de hitte, keihard gebikkeld. … Alles ziet er piekfijn uit. Klasse gewerkt, heren!!", naam: "Huub G." },
      { tekst: "Goede vakmannen en netjes werk afgeleverd en ondanks 30 graden toch afgemaakt. Snelle offerte en goede materialen en doet wat die zegt en meer!", naam: "Andre B.", sterren: 4 }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Nuchter, eerlijk en vakkundig",
    tekst: [
      "Boosten Dakwerken is een dakdekkersbedrijf uit Venray. Wat begon met kleine onderhoudsklussen, groeide uit tot een gespecialiseerd team waar klanten in heel Noord-Limburg en Noord-Brabant op vertrouwen.",
      "Onze aanpak is simpel: vakwerk leveren, eerlijk adviseren en netjes opleveren. Geen gladde verkooppraatjes en geen onnodig werk. Wij adviseren wat ú nodig heeft, niet wat ons het meeste oplevert."
    ],
    foto: "img/bus.jpg", fotoPos: "40% 50%", fotoAlt: "Bedrijfsbus van Boosten Dakwerken",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Van aanvraag tot oplevering",
    tekst: "In vier heldere stappen.",
    stappen: [
      { naam: "Aanvraag", tekst: "U belt, appt of vult het formulier in. Binnen 24 uur reageren wij." },
      { naam: "Inspectie en offerte", tekst: "Gratis dakinspectie ter plaatse en een heldere offerte met vaste prijs." },
      { naam: "Uitvoering", tekst: "Onze eigen dakdekkers voeren het werk netjes en veilig uit." },
      { naam: "Oplevering en garantie", tekst: "Alles opgeruimd opgeleverd, met onze schriftelijke garantie." }
    ]
  },

  werkgebied: {
    titel: "Noord-Limburg en Noord-Brabant",
    tekst: "Vanuit Venray werken we in de hele regio. Twijfelt u of we bij u langskomen? Vraag het gerust.",
    plaatsen: ["Venray", "Oostrum", "Leunen", "Deurne", "Horst", "Venlo", "Uden", "Oss", "Veghel", "Helmond", "Eindhoven"]
  },

  faq: [
    { v: "Hoe snel kunnen jullie komen bij lekkage?", a: "Onze lekkagedienst is 24/7 bereikbaar. Vaak helpen we u nog dezelfde dag, eventueel eerst met een noodreparatie." },
    { v: "Is de dakinspectie gratis?", a: "Ja, bij een offerte is de dakinspectie gratis en vrijblijvend. U krijgt een helder advies met foto's." },
    { v: "Werken jullie met onderaannemers?", a: "Nee. U werkt rechtstreeks met onze eigen vaste ploeg, de mensen die het werk ook echt uitvoeren." },
    { v: "Met welke materialen werken jullie?", a: "Met A-merken zoals Monier, Koramic, Firestone EPDM en Rockwool, zodat uw dak decennialang meegaat." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met zaterdag van 08:00 tot 17:00. Voor lekkages zijn we 24/7 bereikbaar." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Klaar voor een dak zonder zorgen?",
    tekst: "Vraag een gratis inspectie en offerte aan. Binnen 24 uur hoort u van ons."
  },

  contact: {
    titel: "Gratis offerte of dakinspectie",
    tekst: "Vertel kort wat er speelt. Foto's via WhatsApp mogen ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Daklekkage", "Dakrenovatie", "Nieuw dak", "Plat dak", "Lichtkoepel", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: oude lichtkoepel lekt bij harde regen",
    belofte: "Binnen 24 uur reactie, altijd vrijblijvend."
  }
};

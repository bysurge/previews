// B.V. Bouwbedrijf B. Kooi, Groningen. Bronnen: bkooi.nl en Google (23-12-2026).
window.SITE = {
  naam: "Bouwbedrijf B. Kooi", vak: "Bouwbedrijf", plaats: "Groningen",
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 62,
  kleuren: { accent: "#b01519", brand: "#0b3157" },
  telefoon: "050 313 65 65", telBel: "+31503136565", email: "info@bkooi.nl",
  adres: ["Duinkerkenstraat 14", "9723 BR Groningen"],
  voetTekst: "Verbouw en onderhoud in Groningen, sinds 1961.",
  google: { score: "4,8", aantal: 13 },
  hero: {
    titel: "Van dakkapel tot bungalow",
    tekst: "Bouwbedrijf B. Kooi verbouwt en onderhoudt huizen en gebouwen, voor particulieren en bedrijven. Al drie generaties vanuit Groningen.",
    foto: "img/hero.jpg", fotoPos: "0% 60%", fotoPosMobiel: "0% 60%", fotoAlt: "Bedrijfspand van Bouwbedrijf B. Kooi met rode deuren",
    project: { label: "Ons bedrijfspand", sub: "Duinkerkenstraat, Groningen" },
    punten: ["Familiebedrijf sinds 1961", "Eigen werkplaats", "Vaste vakmensen"]
  },
  projecten: {
    titel: "Een greep uit ons werk",
    tekst: "Klik op de knoppen onder een foto om meer van hetzelfde project te zien.",
    items: [
      { naam: "Nieuw dak en nieuwe dakgoten", plaats: "Emmen", tekst: "Het oude pannendak en de dakgoten van deze woning zijn helemaal vervangen.",
        fotos: [
          { foto: "img/emmen-1.jpg", fase: "Oude dak", alt: "Woning met oud, begroeid pannendak" },
          { foto: "img/emmen-2.jpg", fase: "Dakgoot", alt: "Nieuwe witte dakgoot onder nieuwe pannen" },
          { foto: "img/emmen-3.jpg", fase: "Nieuw dak", alt: "Woning met nieuw pannendak en nieuwe dakgoten" }] },
      { naam: "Groot onderhoud aan het Hereplein", plaats: "Groningen", tekst: "Onderhoud aan een statig pand, van de voordeur tot het metselwerk buiten.",
        fotos: [
          { foto: "img/here-1.jpg", fase: "Metselwerk", alt: "Gemetselde hoek van de tuinmuur met hekwerk" },
          { foto: "img/here-2.jpg", fase: "Voordeur", alt: "Groene dubbele voordeur" },
          { foto: "img/here-3.jpg", fase: "Het pand", alt: "Statig pand aan het Hereplein met rode en witte gevel" }] },
      { naam: "Houtrot hersteld", tekst: "Bij deze voordeur was de onderdorpel verrot. We hebben hem vervangen.",
        fotos: [
          { foto: "img/rot-1.jpg", fase: "Vooraf", alt: "Voordeur met verrotte onderdorpel" },
          { foto: "img/rot-2.jpg", fase: "Hersteld", alt: "Dezelfde voordeur met nieuwe onderdorpel" }] }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/hunze.jpg", label: "Dakopbouwen", sub: "De Hunze", alt: "Rij woningen met grijze dakopbouwen" },
      { foto: "img/heredwinger.jpg", label: "Groot onderhoud Heredwinger", sub: "Groningen", alt: "Appartementengebouw met balkons" },
      { foto: "img/vismarkt.jpg", label: "Verbouwing Febo", sub: "Vismarkt", alt: "Pand aan de Vismarkt met spandoek van Bouwbedrijf B. Kooi" }
    ]
  },
  diensten: {
    titel: "Waarvoor u ons kunt bellen",
    tekst: "Van een nieuwe deurkruk tot een complete gevel. Voor stucwerk en schilderwerk komen onze vaste onderaannemers.",
    foto: "img/gereedschap.jpg", fotoAlt: "Werkbank met schaven en houtgereedschap",
    items: [
      { naam: "Uitbouw of serre", kort: "Uitbouw", tekst: "Meer leefruimte, op maat gemaakt en geplaatst." },
      { naam: "Dakkapel", tekst: "We maken de dakkapel in onze eigen werkplaats en plaatsen hem in één dag." },
      { naam: "Keuken en badkamer", tekst: "Een oude keuken of badkamer helemaal vernieuwd." },
      { naam: "Kozijnen en houtrot", kort: "Kozijnen", tekst: "Nieuwe kozijnen in hout of kunststof, of herstel van houtrot." },
      { naam: "Gelijkvloers wonen", tekst: "We maken bijvoorbeeld van uw garage een slaapkamer met badkamer." },
      { naam: "Onderhoud, ook voor VvE's", kort: "Onderhoud", tekst: "Van klein onderhoud tot een meerjarenplan voor meerdere gebouwen." },
      { naam: "Aardbevingsschade", tekst: "Onze mensen zijn bijgeschoold om deze schade te herstellen." }
    ]
  },
  over: {
    titel: "De derde generatie Kooi",
    tekst: ["Barteld Kooi begon het bedrijf in 1961. Zijn zoon Leo nam het in de jaren 80 over en nu staat kleinzoon Bart aan het roer.",
      "De meeste van onze mensen werken hier al jaren. U ziet dus vaak dezelfde gezichten en de lijnen zijn kort. We werken ook voor vaste opdrachtgevers, zoals het Martini Ziekenhuis."],
    foto: "img/vroeger.jpg", fotoPos: "50% 30%", fotoAlt: "Oude zwart-witfoto van de werkplaats met het bord B. Kooi, timmer- en aannemersbedrijf"
  },
  keurmerken: [{ naam: "BouwGarant", logo: "img/bouwgarant.png" }, { naam: "Bouwend Nederland", logo: "img/bouwend.png" }, { naam: "Erkend leerbedrijf", logo: "img/leerbedrijf.png" }],
  reviews: {
    titel: "Wat klanten zeggen", tekst: "Reviews van Google.",
    items: [
      { tekst: "Fijne aannemer met een goede visie!", naam: "Hans G." },
      { tekst: "Goede service en altijd goed werk leveren", naam: "Semko" }
    ]
  },
  contact: { titel: "Vertel ons wat u wilt verbouwen", tekst: "Een paar zinnen is genoeg. Bellen of mailen kan ook.", voorbeeld: "Bijvoorbeeld: een dakkapel aan de achterkant en nieuwe kozijnen" }
};

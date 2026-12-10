// Hofstra Dakwerken (Kampen). Bron: hofstradakwerken.nl (10-12) + Google (5,0 / 175). Zie content.md.
// Alleen eigen foto's (site + Google). Logo: hun witte logo; donkere versie zelf afgeleid (wit -> antraciet, rood blijft).
window.SITE = {
  naam: "Hofstra Dakwerken",
  kortNaam: "Hofstra",
  plaats: "Kampen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Kampen, Zwolle en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-foto.png",
  logoWit: "img/logo-foto.png",
  logoHoogte: 46,
  kleuren: { brand: "#1a1d22", accent: "#e01f2b", ink: "#15171b" },
  telefoon: "06 83 21 66 88",
  telefoonIntl: "31683216688",
  email: "info@hofstradakwerken.nl",
  adres: ["Ooievaarsstraat 5", "8262 AM Kampen"],
  google: { score: "5,0", aantal: "175" },
  navCta: "Vraag een offerte",
  ctaTekst: "Vraag een offerte",
  waTekst: "App Ben direct",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf uit Kampen, specialist in bitumen daken: onderhoud, nieuwbouw en renovatie. Standaard 10 jaar garantie op alle daken.",

  hero: {
    regels: ["Platte daken,", "perfect", "afgeleverd."],
    tekst: "Hofstra Dakwerken is specialist in bitumen dakbedekking: voor schuren, aanbouwen, garages en veranda's, en voor hellende daken. Nieuwbouw en renovatie, vanuit Kampen.",
    foto: "img/hero.jpg", fotoPos: "50% 30%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Ben Hofstra rolt nieuwe bitumen dakbedekking uit op een groot plat dak",
    donker: true,
    punten: ["Standaard 10 jaar garantie", "5,0 op Google", "Particulier en zakelijk"]
  },

  marquee: ["Bitumen daken", "Daklekkage", "Dakinspectie", "Dakonderhoud", "Dakrenovatie", "Dakreparatie", "Dak vervangen", "Schuren en aanbouwen", "Garages en veranda's", "Kampen en omgeving"],

  intro: {
    kicker: "Dakdekker in Kampen",
    tekst: "\"Als de klant tevreden is, ben ik dat ook.\" Ben Hofstra praat niet alleen over kwaliteit, hij levert het ook. Voor een eerlijke prijs.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "175", tel: 175, label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op alle daken" },
      { getal: "12+", label: "Jaar ervaring als dakdekker" }
    ]
  },

  diensten: {
    titel: "Specialist in dakbedekking",
    tekst: "Voor nieuwbouw en bestaande daken, met of zonder isolatie. Wij werken niet met dakpannen: we doen één ding, en dat goed.",
    knop: "Vraag een offerte",
    items: [
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Bitumen is uiterst waterdicht en hecht op vrijwel elke ondergrond. De logische keuze als u jarenlang zekerheid wilt.",
        punten: ["Nieuwbouw", "Met of zonder isolatie", "Ook hellende daken"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Hoe langer een lekkage blijft, hoe groter de schade. Laat een lekkage daarom direct opsporen en vakkundig herstellen.",
        punten: ["Lek opsporen", "Snel hersteld", "Erger voorkomen"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Laat uw dak op tijd controleren. Zo ziet u problemen aankomen voordat ze geld kosten.",
        punten: ["Controle", "Eerlijk advies", "Onderhoudsplan"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%",
        tekst: "Tijdig onderhoud voorkomt dure schade en houdt uw dak jarenlang in topconditie.",
        punten: ["Naden en randen", "Doorvoeren", "Afvoer"] },
      { naam: "Dakrenovatie en dak vervangen", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak versleten? Een nieuw dak voorkomt lekkages, isoleert beter en verhoogt de waarde van uw huis of pand.",
        punten: ["Oude laag eraf", "Nieuwe isolatie", "10 jaar garantie"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Schade aan uw dak? We repareren het snel en vakkundig, zodat het niet erger wordt.",
        punten: ["Scheuren en blazen", "Randen en trim", "Stormschade"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Portfolio",
    titel: "Daken die we opleverden",
    tekst: "Van een schuurdak tot zeer grote daken.",
    items: [
      { foto: "img/p1.jpg", label: "Groot plat dak naast het sportveld", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Nieuwe dakbedekking aan het water", sub: "Renovatie", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Plat dak met twee lichtkoepels", sub: "Strak afgewerkt", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Aanbouw met nieuwe daktrim", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Plat dak met dakraam", sub: "Nieuw dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Persoonlijk contact met Ben, van eerste vraag tot oplevering.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail. Stuur gerust een foto van uw dak mee." },
      { naam: "Advies en offerte", tekst: "We denken met u mee en geven een eerlijke prijs." },
      { naam: "Uitvoering", tekst: "Afspraak is afspraak. We werken netjes en ruimen alles op." },
      { naam: "10 jaar garantie", tekst: "Op elk dak dat we leggen krijgt u standaard 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Contact was wederom erg goed. Meedenkend … we hadden het geluk dat door een meevaller in de planning nog dezelfde week onze lekkage kon worden verholpen. Alles naar grote tevredenheid en tegen een eerlijke prijs. Super!", naam: "Fam van der H" },
      { tekst: "Ben heeft uitstekend werk geleverd! Komt zijn afspraken na, werkt netjes en is erg vriendelijk. Zeker een aanrader als je een goede dakdekker zoekt!", naam: "Anita D." },
      { tekst: "Ik had verwacht dat het de hele dag zou duren, maar binnen een paar uur had ik een nieuw dak op de schuur.", naam: "Lizzy V." },
      { tekst: "Dakbedekking van ons platte dak is vakkundig vervangen. Ben Hofstra komt zijn afspraken na, werkt zeer netjes en is een echte vakman.", naam: "Ronald d.H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Ben Hofstra, dakdekker uit Kampen",
    rol: "Eigenaar Hofstra Dakwerken",
    tekst: [
      "Ben Hofstra begon ruim 12 jaar geleden als dakdekker in loondienst. Bij verschillende dakdekkersbedrijven werkte hij met allerlei materialen en daken, van kleine klussen tot zeer grote daken.",
      "In 2021 begon Ben voor zichzelf. Hofstra Dakwerken staat bekend om perfectionisme bij de aflevering van daken, en dat zie je terug in de reviews.",
      "We werken vooral voor particulieren, en daarnaast voor andere dakbedekkingsbedrijven en aannemers."
    ],
    foto: "img/over.jpg", fotoPos: "45% 30%", fotoAlt: "Ben Hofstra lachend op een dak",
    knop: "Stuur Ben een bericht"
  },

  werkgebied: {
    titel: "Kampen en omgeving",
    tekst: "Vanuit Kampen werken we onder meer in:",
    plaatsen: ["Kampen", "IJsselmuiden", "Zwolle", "Genemuiden", "Dronten", "Urk", "Emmeloord", "Almere"]
  },

  faq: [
    { v: "Welke garantie krijg ik?", a: "Op alle daken die we leggen geven we standaard 10 jaar garantie." },
    { v: "Werken jullie ook met dakpannen?", a: "Nee. We zijn specialist in dakbedekking (bitumen) voor platte en hellende daken, en werken niet met dakpannen." },
    { v: "Ik heb een lekkage. Hoe snel kunnen jullie komen?", a: "Neem direct contact op, het liefst met een foto via WhatsApp. Hoe eerder het lek is verholpen, hoe minder schade." },
    { v: "Doen jullie ook kleine daken?", a: "Zeker. Van een schuurdak of veranda tot een aanbouw, garage of zeer groot dak." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vertel ons wat er speelt. Ben denkt met u mee en geeft een eerlijke prijs."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen snel contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Nieuw bitumen dak", "Daklekkage", "Dakinspectie", "Dakonderhoud", "Dakrenovatie", "Dakreparatie", "Schuur of garage", "Aanbouw of veranda"],
    voorbeeld: "Bijvoorbeeld: het platte dak van onze aanbouw lekt bij de rand",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

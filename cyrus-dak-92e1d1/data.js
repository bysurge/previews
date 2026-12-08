// Cyrus Dakdekkersbedrijf (Amsterdam). Bron: cyrusdakdekkers.nl (8-12) + Google (4,9 / 28). Zie content.md.
// Alleen echte eigen foto's: veel beelden op hun Wix-site zijn AI/stock en zijn bewust niet gebruikt.
// Site-reviews lijken voorbeeldteksten; alleen Google-reviews gebruikt. Geen adres: staat niet op hun site.
window.SITE = {
  naam: "Cyrus Dakdekkersbedrijf",
  kortNaam: "Cyrus",
  plaats: "Amsterdam",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Amsterdam en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-op-foto.png",
  logoOpFoto: "img/logo-op-foto.png",
  logoHoogte: 64,
  kleuren: { brand: "#14211a", accent: "#4fbf4a", ink: "#111a14" },
  telefoon: "06 23 34 50 98",
  telefoonIntl: "31623345098",
  telBel: "+31623345098",
  email: "Cyrus.dakdekkers@gmail.com",
  google: { score: "4,9", aantal: "28" },
  navCta: "Gratis inspectie",
  ctaTekst: "Gratis inspectie",
  waTekst: "Stuur een foto",
  waContact: "Stuur foto's via WhatsApp",
  voetTekst: "Cyrus Dakdekkersbedrijf uit Amsterdam: platte daken en bitumen, dakreparatie, dakgoten, schoorstenen en nokvorsten. Ma-vr 08:00-18:00, za-zo 12:00-18:00.",

  hero: {
    regels: ["Eerlijk", "dakwerk."],
    tekst: "Dakreparatie, platte daken, dakgoten en schoorstenen in Amsterdam en omgeving. Gratis inspectie en altijd een vaste prijs op papier, vooraf.",
    foto: "img/hero.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Dakgoot langs een pannendak aan het water, door Cyrus Dakdekkersbedrijf",
    donker: true,
    punten: ["Gratis inspectie", "Vaste prijs vooraf", "Tot 15 jaar garantie"]
  },

  marquee: ["Dakreparatie", "Plat dak", "Bitumen", "Dakgoten", "Dakgootcoating", "Schoorstenen", "Nokvorsten", "Stormschade", "Dakinspectie"],

  spoed: {
    titel: "Daklekkage? Stuur een foto.",
    tekst: "Een lekkend dak wacht niet. Bij noodsituaties zijn we 24/7 bereikbaar binnen 60 km van Amsterdam. Zo nodig dichten we eerst tijdelijk af.",
    knop: "Bel 06 23 34 50 98"
  },

  intro: {
    kicker: "Dakdekker in Amsterdam",
    tekst: "U heeft rechtstreeks contact met degene die verantwoordelijk is voor uw dak. Eerlijk advies: repareren waar het kan, renoveren alleen als het echt nodig is. En van elke klus krijgt u foto's van vóór, tijdens en na.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "1060+", label: "Daken uitgevoerd" },
      { getal: "1250+", label: "Dakgoten uitgevoerd" },
      { getal: "15 jaar", label: "Vakervaring" }
    ]
  },

  diensten: {
    titel: "Wat we doen",
    tekst: "Voor particulieren en VvE's. Na de inspectie krijgt u een vaste prijs op papier, voordat er wordt begonnen.",
    knop: "Gratis inspectie",
    items: [
      { naam: "Dakreparatie en lekkage", foto: "img/p3.jpg", pos: "50% 60%",
        tekst: "Lekkage, losse pannen, scheuren of slijtage? We sporen de oorzaak op en herstellen het dak vakkundig.",
        punten: ["Lekkage opsporen", "Stormschade", "Tijdelijk dichten bij slecht weer"] },
      { naam: "Plat dak en bitumen", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Nieuw bitumen dak of renovatie, met materiaal van Soprema. Tot 15 jaar garantie, op papier vastgelegd.",
        punten: ["Nieuw dak", "Renovatie", "Soprema bitumen"] },
      { naam: "Dakgoten", foto: "img/goot.jpg", pos: "50% 50%",
        tekst: "Zink, PVC of een houten bakgoot: met een coating of PVC-bekleding voorkomen we vaak dat de goot vervangen moet worden.",
        punten: ["Reparatie", "Coating in één of twee lagen", "Goten reinigen"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen.jpg", pos: "50% 50%",
        tekst: "Voegwerk, metselwerk en de aansluiting met het dak: we maken uw schoorsteen weer waterdicht.",
        punten: ["Voegwerk", "Metselwerk", "Aansluiting met het dak"] },
      { naam: "Nokvorsten", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Losse of vervuilde nokvorsten herstellen we, zodat de nok weer recht ligt en goed is afgewerkt.",
        punten: ["Nokpannen", "Nokvorst renovatie", "Dakinspectie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent werk",
    tekst: "Foto's van ons eigen werk, zoals het is uitgevoerd.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakgoot langs het groen", sub: "Dakgoten", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Plat dak in opbouw", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Vers aangebracht bitumen", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p6.jpg", label: "Plat dak vernieuwd", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Nok opnieuw afgewerkt", sub: "Nokvorst", pos: "50% 50%" }
    ]
  },

  garantie: {
    titel: "Garantie, zwart op wit",
    tekst: "De garantie hangt af van het werk. Hij staat altijd in de offerte en wordt herhaald op de factuur.",
    jaren: [
      { jaar: "5 jaar", tekst: "Coating in één laag en kleinere reparaties, zoals lekkage, schoorsteen en nokvorst" },
      { jaar: "10 jaar", tekst: "Coating in twee lagen, of een houten bakgoot met PVC-bekleding" },
      { jaar: "10-15 jaar", tekst: "Een compleet bitumen dak" }
    ],
    lijst: {
      titel: "Altijd inbegrepen",
      punten: ["Gratis inspectie en offerte", "Vaste prijs op papier, vooraf", "Foto's van vóór, tijdens en na", "Merk en leverancier van het materiaal op de factuur"]
    },
    merken: ["Soprema", "Zinkunie"],
    merkenTekst: "We werken met materiaal van"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vooraf, zichtbaar achteraf.",
    stappen: [
      { naam: "Bellen of appen", tekst: "Een korte uitleg is genoeg. Stuur gerust foto's van het dak, de goot of de schoorsteen via WhatsApp." },
      { naam: "Inspectie", tekst: "We komen kijken en beoordelen de situatie ter plaatse. Gratis." },
      { naam: "Vaste prijs", tekst: "U krijgt een vaste prijs op papier, voordat er wordt begonnen." },
      { naam: "Uitvoering met foto's", tekst: "We fotograferen vóór, tijdens en na. Bij de factuur ziet u precies wat er is gebeurd." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Erg tevreden over de service! Ik had al langere tijd last van een lekkage aan mijn dak, die ondanks een eerdere reparatie door een andere dakdekker niet was opgelost. De dakdekker heeft duidelijk uitgelegd wat het probleem was en wat er nodig was om het goed te herstellen. …", naam: "PT 020" },
      { tekst: "Uitstekende vakmannen, die 1e klas materiaal gebruiken én goede service verleenden bij een complete dakvernieuwing.", naam: "Eric V." },
      { tekst: "Prima vakwerk, hardwerkende mannen, heel vriendelijk. Vorig jaar een groot plat dak bij ons vernieuwd; naar volle tevredenheid. … Aanrader, dit bedrijf!", naam: "Tanja B.", sterren: 4 },
      { tekst: "Echt goed man. Hij heeft uitstekende ervaring en is zeer punctueel.", naam: "Mohammad D." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Rechtstreeks contact met de vakman",
    rol: "Cyrus Dakdekkersbedrijf, sinds 2021",
    tekst: [
      "Cyrus Dakdekkersbedrijf is sinds 2021 actief in Amsterdam en omgeving, met ruim 15 jaar vakervaring. U spreekt direct met degene die verantwoordelijk is voor uw dak. Bij grotere projecten werken we met een of twee vaste zelfstandige vakmensen, zodat het werk goed en op tijd klaar is.",
      "Voor VvE's leveren we een schriftelijke offerte die u ongewijzigd in de vergadering kunt voorleggen, en na afloop een fotorapportage per stap."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Werk aan een plat dak en dakgoot, door Cyrus Dakdekkersbedrijf",
    knop: "Stuur ons een bericht"
  },

  werkgebied: {
    titel: "Amsterdam en 60 km daaromheen",
    tekst: "We helpen particulieren en VvE's in Amsterdam en een straal van 60 kilometer, onder andere in:",
    plaatsen: ["Amsterdam", "Haarlem", "Zaandam", "Almere", "Hoofddorp", "Hilversum", "Purmerend", "Amstelveen", "Diemen", "Weesp", "Lelystad", "Aalsmeer", "Uithoorn", "Bussum"]
  },

  faq: [
    { v: "Is de inspectie of offerte gratis?", a: "Ja. De inspectie en de offerte zijn altijd gratis, voor elke klus." },
    { v: "Kan mijn goot gerepareerd worden, of moet hij vervangen?", a: "Dat blijkt uit de inspectie. Is de goot nog gezond, dan volstaat coaten of bekleden meestal. Is hij te ver heen, dan is vervangen verstandiger." },
    { v: "Werken jullie ook in de winter?", a: "Ja, maar niet bij vorst of aanhoudende regen: coating en lijm hechten dan niet goed. Bij een lekkage dichten we zo nodig eerst tijdelijk af." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot vrijdag van 08:00 tot 18:00, in het weekend van 12:00 tot 18:00. Bij noodsituaties 24/7." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Dak, goot of schoorsteen?",
    tekst: "Bel of app ons. We komen kijken en u krijgt een vaste prijs vooraf."
  },

  contact: {
    titel: "Gratis inspectie aanvragen",
    tekst: "Een korte uitleg van het probleem is genoeg. Heeft u foto's van het dak, de goot of de schoorsteen? Stuur ze mee via WhatsApp, dan denken we vooraf al mee.",
    onderwerpen: ["Lekkage", "Plat dak", "Dakgoot", "Schoorsteen", "Nokvorst", "Stormschade", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: de zinken goot aan de achterkant lekt bij de naden",
    formTitel: "Inspectie aanvragen",
    belofte: "U krijgt altijd een vaste prijs vooraf."
  }
};

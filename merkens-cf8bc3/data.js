// Merkens Hoveniers (Langbroek, gem. Wijk bij Duurstede). Bron: merkenshoveniers.nl (29-11-2026, alle dienst-, project- en wie-zijn-wij-pagina's) + Google "Merkens Beheer" (zelfde adres Margrietlaan 15, 5,0 uit 3).
// Foto's: allemaal eigen projectfoto's en teamfoto's van hun site. Logo: hun eigen PNG (wit transparant gemaakt) + witte versie.
// Eigenaren Wim en Geert-Willem Merkens (namen op eigen site). Geen 06 / WhatsApp op de site -> whatsapp:false, alleen vast nummer.
window.SITE = {
  naam: "Merkens Hoveniers",
  kortNaam: "Merkens",
  vak: "Hovenier",
  plaats: "Langbroek",
  titelExtra: "Hovenier in Langbroek en de Utrechtse Heuvelrug",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 50,
  kleuren: { brand: "#243d29", accent: "#8c2f27" },
  telefoon: "0343 57 21 11",
  telBel: "+31343572111",
  whatsapp: false,
  email: "info@merkenshoveniers.nl",
  adres: ["Margrietlaan 15", "3947 ML Langbroek"],
  google: { score: "5,0", aantal: 3 },
  ctaTekst: "Offerte aanvragen",
  voetTekst: "Familiebedrijf sinds 1979. Tuinontwerp, aanleg, onderhoud, gazon en boomverzorging in Langbroek en de regio Utrechtse Heuvelrug.",

  hero: {
    regels: ["Al ruim veertig", "jaar thuis in", "*uw tuin.*"],
    tekst: "Ontwerp, aanleg en onderhoud vanuit Langbroek. Een vast team van hoveniers dat uw tuin kent, van het gazon tot de hoogste boom.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "40% 55%",
    fotoAlt: "Aangelegde tuin in Leersum met gazon, borders en een houten bruggetje",
    punten: ["Sinds 1979", "Vrijblijvende offerte"],
    notitie: { label: "Nu in de planning", tekst: "Bloembollen planten, najaarsonderhoud en (ver)planten van bomen en heesters" }
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Gazononderhoud", "Boomverzorging", "Snoeien en kappen", "Beregening"],

  intro: {
    kicker: "Over Merkens",
    tekst: "Wim en zijn hoveniers werken sinds 1979 in de tuinen rond Langbroek. Bij veel klanten komen we al jaren over de vloer, en dat voelt *vertrouwd.*",
    stats: [
      { getal: "1979", label: "Opgericht door Wim Merkens" },
      { getal: "± 700", label: "Klanten in de regio" },
      { getal: "2", label: "Generaties: Wim en Geert-Willem" },
      { getal: "Elektrisch", label: "Het meeste gereedschap: stil en schoon" }
    ]
  },

  diensten: {
    titel: "Alles voor uw tuin, *uit één hand*",
    tekst: "Van de eerste schets tot het wekelijkse onderhoud. Kies waar u hulp bij wilt, dan maken we een vrijblijvende offerte.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", tekst: "Samen met u of uw tuinarchitect ontwerpen we een droomtuin die ook realistisch is: passend bij uw huis, de zon en de grond.",
        punten: ["Wat vindt u mooi?", "Welke planten passen bij de grondsoort?", "Hoeveel onderhoud wilt u straks?"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", tekst: "Bij de aanleg komt het ontwerp tot leven. Wij regelen planten en materialen en bereiden de grond goed voor.",
        punten: ["Bestrating, schuttingen en bouwwerken", "Gazon, borders en vijvers", "Beregening en elektra"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 45%", tekst: "In een tuin is het werk nooit klaar. U bepaalt zelf hoe vaak we langskomen en voor welke klus.",
        punten: ["Groot onderhoud in voor- en najaar", "Vakantieservice", "Borders, goten en straten"] },
      { naam: "Gazononderhoud", foto: "img/gazon.jpg", tekst: "Een mooi groen gazon met 100% organische DCM-meststoffen, en zo nodig een gestreept of geblokt maaipatroon.",
        punten: ["Bemesten en maaien", "Beluchten en verticuteren", "Advies over beregening"] },
      { naam: "Boomverzorging", foto: "img/bomen.jpg", pos: "50% 35%", tekst: "Gediplomeerde boomklimmers met hoogwerker en klimtechniek. We snoeien op tijd, voor de gezondheid van de boom en voor uw veiligheid.",
        punten: ["Snoeien en kappen", "Kapvergunning aanvragen", "Haardhout of versnipperen"] }
    ]
  },

  seizoenen: {
    kicker: "Het hele jaar",
    titel: "Elk seizoen *zijn eigen werk*",
    tekst: "Bij elk seizoen horen een paar klussen. Wij helpen u er graag bij.",
    items: [
      { naam: "Lente", maanden: "maart – mei", foto: "img/lente.jpg", titel: "Alles gaat *weer groeien*",
        tekst: "Groot voorjaarsonderhoud en een goede start voor het gazon.",
        punten: ["Groot voorjaarsonderhoud", "Gazon verticuteren en bemesten", "Borders bijwerken"] },
      { naam: "Zomer", maanden: "juni – augustus", foto: "img/zomer.jpg", pos: "50% 50%", titel: "U geniet, *wij houden het bij*",
        tekst: "Het gras groeit waar u bij staat. Ook als u op vakantie bent zorgen wij voor uw tuin.",
        punten: ["Regelmatig maaien", "Vakantieservice", "Beregening goed afstellen"] },
      { naam: "Herfst", maanden: "september – november", foto: "img/onderhoud.jpg", pos: "50% 45%", titel: "De tuin *klaar voor de winter*",
        tekst: "Najaarsonderhoud, bloembollen in de grond en kalk op het gazon, zodat de tuin in het voorjaar meteen mooi is.",
        punten: ["Groot najaarsonderhoud", "Bloembollen planten", "Planten en verplanten"] },
      { naam: "Winter", maanden: "december – februari", foto: "img/bomen.jpg", pos: "50% 35%", titel: "Rustig in de tuin, *druk in de bomen*",
        tekst: "Tijd om te snoeien, bomen te verplanten en de tuin winterklaar te houden.",
        punten: ["Snoeien en kappen van bomen", "Gladheidsbestrijding en sneeuwruimen", "Tuin winterklaar maken"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Impressies",
    titel: "Tuinen waar we *trots op zijn*",
    tekst: "Een greep uit tuinen die we ontwierpen, aanlegden of onderhouden in de regio.",
    items: [
      { foto: "img/p1.jpg", label: "Oranjestein", sub: "Aanleg en onderhoud", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Tuin met overkapping", sub: "Ontwerp en aanleg" },
      { foto: "img/p3.jpg", label: "Driebergen", sub: "Aanleg en onderhoud" },
      { foto: "img/p4.jpg", label: "Tuin Doorn", sub: "Beplanting" },
      { foto: "img/p5.jpg", label: "Nieuw aangelegde tuin, Doorn", sub: "Tuinaanleg" }
    ]
  },

  werkwijze: {
    titel: "Van tekentafel *tot tuin*",
    tekst: "Een nieuwe tuin begint met goede vragen. Daarna weet u precies waar u aan toe bent: afspraak is afspraak.",
    foto: "img/werkwijze.jpg", fotoPos: "50% 60%", fotoAlt: "Nieuw aangelegde tuin in Zeist met borders en gazon",
    stappen: [
      { naam: "Kennismaken", tekst: "We kijken samen naar uw wensen, uw huis en hoe de zon in de tuin valt." },
      { naam: "Ontwerp", tekst: "Met vakkennis en jarenlange ervaring tekenen we een tuin die bij u past, ook qua onderhoud." },
      { naam: "Aanleg", tekst: "Grond voorbereiden, bestraten, planten en eventueel beregening of elektra." },
      { naam: "Onderhoud", tekst: "Als u wilt, houden we de tuin daarna mooi. U bepaalt hoe vaak we komen." }
    ]
  },

  reviews: {
    titel: "Klanten *over ons*",
    items: [
      { naam: "Fit4all Fysiotherapie & Sport", tekst: "Vriendelijke personeel en professionele hoveniers. Ze werken netjes en maken van te voren duidelijke afspraken. Prettige samenwerking gehad bij onderhoud rond ons pand." }
    ]
  },

  over: {
    kicker: "Wie zijn wij", navNaam: "Over ons",
    titel: "Een familiebedrijf *uit Langbroek*",
    rol: "Wim en Geert-Willem Merkens, eigenaren",
    tekst: [
      "Wim Merkens begon in 1979 op de boerderij van zijn ouders aan de Gooijerdijk. Inmiddels runt hij het bedrijf samen met zijn zoon Geert-Willem, die sinds 2009 meewerkt.",
      "Hovenier Ton is er al sinds 1980 bij en werkt elke vrijdag nog bij dezelfde klant. Zo'n lange samenwerking schept vertrouwen: u weet wie er over de vloer komt en wat voor kwaliteit we leveren.",
      "We zijn rechtdoorzee en weten wat we kunnen. Afspraak is afspraak."
    ],
    foto: "img/team.jpg", fotoPos: "50% 40%", fotoAlt: "Het team van Merkens Hoveniers",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Langbroek en de Utrechtse Heuvelrug",
    tekst: "Wie in de regio Utrechtse Heuvelrug hulp in de tuin nodig heeft, hoeft niet lang te zoeken. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Langbroek", "Wijk bij Duurstede", "Doorn", "Driebergen", "Leersum", "Zeist"]
  },

  faq: [
    { v: "Kan ik zelf bepalen hoe vaak jullie komen?", a: "Ja. U bepaalt zelf hoe vaak we langskomen en voor welke klus, van wekelijks onderhoud tot een grote beurt in het voor- of najaar." },
    { v: "Werken jullie ook als wij op vakantie zijn?", a: "Zeker. Met onze vakantieservice zorgen wij voor uw tuin terwijl u weg bent." },
    { v: "Moet er een boom gekapt worden?", a: "Dan kunt u bij ons terecht. Is er een kapvergunning nodig, dan vragen wij die voor u aan. Van het hout maken we haardhout, of we versnipperen het en voeren het af." },
    { v: "Werken jullie met een tuinarchitect?", a: "Dat kan. We ontwerpen samen met u of met uw eigen tuinarchitect." },
    { v: "Maken jullie veel lawaai?", a: "Nee. Het grootste deel van ons gereedschap is elektrisch: geen lawaai en geen vieze uitstoot. Wel zo prettig voor u en voor ons." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Zin in een tuin waar u *elk seizoen* van geniet?",
    tekst: "Vraag vrijblijvend een offerte aan. We denken graag met u mee."
  },

  contact: {
    titel: "Vraag een *vrijblijvende offerte* aan",
    tekst: "Vertel kort wat u voor ogen heeft, dan nemen we snel contact met u op. Bellen kan natuurlijk ook: 0343 57 21 11.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Gazononderhoud", "Boomverzorging"],
    voorbeeld: "Bijvoorbeeld: achtertuin opnieuw aanleggen met nieuw gazon en een border, of vast onderhoud om de twee weken"
  }
};

// Hendriks Dakdekkers (Rotterdam). Bron: hendriks-dakdekkers.nl (23-12) + Google (4,4 / 17: score niet getoond, onder 4,5).
// Alleen eigen foto's (Ons werk, bedrijfskleding/bus, Google-profiel); de stockfoto's van hun site zijn niet gebruikt.
window.SITE = {
  naam: "Hendriks Dakdekkers", kortNaam: "Hendriks", plaats: "Rotterdam", vak: "Dakdekker",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 62,
  kleuren: { brand: "#231a15", accent: "#eb6109", ink: "#1e1713", bg: "#f7f4f1", paper: "#fefcfa", sand: "#ece5df", line: "#ded4cb", muted: "#6b6059" },
  telefoon: "06 45 83 11 69", telefoonIntl: "31645831169", telBel: "+31645831169", telefoon2: "010 843 60 88", email: "info@hendriks-dakdekkers.nl",
  adres: ["Hekendorpstraat 36", "3079 DX Rotterdam"], kvk: "24390531",
  navCta: "Gratis inspectie", ctaTekst: "Gratis dakinspectie", waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Hendriks Dakdekkers uit Rotterdam: pannendaken, platte daken, dakkapellen en 24/7 spoedservice.",

  hero: { donker: true,
    regels: ["Dakdekkers", "uit Rotterdam,", "sinds 1962."],
    tekst: "Van een lekkage tot een compleet nieuw dak. Hendriks Dakdekkers komt eerst gratis kijken en vertelt u eerlijk waar u aan toe bent.",
    foto: "img/top.jpg", fotoPos: "50% 40%", fotoPosMobiel: "45% 50%",
    fotoAlt: "Dakrenovatie met dakkapellen in de steigers",
    punten: ["10 jaar garantie", "Gratis dakinspectie", "Binnen 24 uur een offerte"]
  },

  marquee: ["Pannendaken", "Bitumen daken", "Leien daken", "Dakrenovatie", "Dakkapellen", "Dakisolatie", "Dakgoten", "Nokvorsten", "Schoorstenen", "Zink- en koperwerk"],

  spoed: { titel: "Lekkage of stormschade? 24/7 bereikbaar", tekst: "In de omgeving van Rotterdam staan we binnen een uur op uw dak." },

  intro: {
    kicker: "Uw dakspecialist",
    tekst: "Elk dak is anders. Daarom komen we altijd eerst kijken, leggen we uit wat we zien en weet u vooraf wat het kost."
  },

  keurmerkenTitel: "Gecertificeerd", keurmerken: [{ naam: "Gecertificeerde dakdekkers", sub: "SGS", logo: "img/sgs.png" }],

  diensten: {
    titel: "Waar we u mee helpen", tekst: "Repareren, onderhouden of helemaal vernieuwen.", knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "60% 40%", tekst: "Nieuwe dakpannen van beton of keramiek, in de kleur en het model dat bij uw huis past.", punten: ["Advies over de pan", "Nokvorsten", "Nieuwbouw en renovatie"] },
      { naam: "Platte daken", foto: "img/branden.jpg", pos: "50% 60%", tekst: "Bitumen voor uw aanbouw, garage of bedrijfspand. Nieuw, of over de oude laag heen.", punten: ["Nieuwe dakbedekking", "Isolatie", "Reparatie en onderhoud"] },
      { naam: "Dakkapellen", foto: "img/dakkapel.jpg", pos: "50% 45%", tekst: "Meer ruimte en licht op zolder. In hout, kunststof of polyester, en meteen goed aangesloten op het dak.", punten: ["Prefab of op maat", "Met nieuwe dakpannen"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "40% 50%", tekst: "Is het dak versleten of ontbreekt het onderdak? We vernieuwen wat nodig is, van dakpan tot constructie.", punten: ["Nieuw onderdak", "Dakisolatie"] },
      { naam: "Lekkage en storm", foto: "img/team.jpg", pos: "30% 40%", soort: "Lekkage of stormschade", tekst: "We zoeken de bron en stellen een plan op, met de kosten erbij. Bij stormschade regelen we het samen met uw verzekeraar.", punten: ["24/7 spoedservice", "Hulp bij de verzekering"], knop: "Direct hulp vragen" },
      { naam: "Gratis dakinspectie", foto: "img/steiger.jpg", pos: "45% 40%", tekst: "Twijfelt u of uw dak nog goed is? We komen langs en controleren het, zonder verplichting.", punten: ["Gratis", "Vrijblijvend"], knop: "Inspectie aanvragen" }
    ],
    meer: [
      { naam: "Dakgoten en zinkwerk", tekst: "Goten, regenpijpen en ander zink- en koperwerk: plaatsen, repareren en onderhouden." },
      { naam: "Schoorstenen", tekst: "Controleren, vegen en herstellen, zodat er geen regen naar binnen komt." },
      { naam: "Leien en shingles", tekst: "Voor een dak met een eigen uitstraling." }
    ]
  },

  galerij: {
    vorm: "mozaiek", titel: "Recent opgeleverd", tekst: "Foto's van onze eigen projecten.",
    items: [
      { foto: "img/blauw.jpg", label: "Dakkapellen en nieuw pannendak", sub: "Onderdak en latten liggen klaar", pos: "40% 40%" },
      { foto: "img/nieuwbouw.jpg", label: "Nieuwbouw", sub: "Woningen met pannendak", pos: "50% 40%" },
      { foto: "img/plat.jpg", label: "Plat dak", sub: "Bitumen dakbedekking", pos: "50% 35%" },
      { foto: "img/kapellen.jpg", label: "Dakkapellen", sub: "Met nieuwe dakpannen", pos: "50% 40%" },
      { foto: "img/groot.jpg", label: "Groot dak vernieuwd", sub: "Bitumen", pos: "50% 60%" }
    ]
  },

  garantie: {
    titel: "10 jaar garantie",
    tekst: "We vinden het belangrijk dat u weet waar u aan toe bent. Voor, tijdens en na het werk.",
    lijst: { titel: "Waarom Hendriks", punten: ["10 jaar garantie", "Gecertificeerde en ervaren dakdekkers", "Binnen 24 uur een offerte op maat", "Kosten vooraf duidelijk", "24/7 bereikbaar bij spoed"] }
  },

  werkwijze: {
    titel: "Van inspectie tot nieuw dak",
    foto: "img/bus.jpg", fotoAlt: "Bus van Hendriks Dakdekkers bij een klus", fotoPos: "70% 60%",
    stappen: [
      { naam: "Gratis inspectie", tekst: "We komen langs en bekijken de staat van uw dak." },
      { naam: "Offerte binnen 24 uur", tekst: "Op maat, met duidelijke kosten." },
      { naam: "Aan het werk", tekst: "Onze dakdekkers voeren het werk vlot en netjes uit." },
      { naam: "Klaar, met garantie", tekst: "U krijgt 10 jaar garantie." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wij hebben ons plat dak laten vernieuwen en isoleren. Heel erg tevreden! Het proces liep heel soepel, alles werd goed uitgelegd, de kosten waren vooraf transparant en alle vragen werden duidelijk beantwoord.", naam: "Rebecca M." },
      { tekst: "Hendriks Dakdekkers heeft onze goten vervangen. Snelle reactie na opvraag offerte. Denkt met je mee en gingen al snel aan de slag. Aardige gasten en alles werd netjes opgeruimd.", naam: "Debbie H." },
      { tekst: "Zeer fijne samenwerking, communicatie en zeer fijne nette en vlugge werknemers. Wij zijn blij met ons nieuwe pannendak en dakkapel.", naam: "Miranda V." }
    ]
  },

  over: {
    titel: "Op het dak sinds 1962", rol: "Hendriks Dakdekkers, Rotterdam",
    tekst: [
      "Bij Hendriks Dakdekkers kunt u terecht voor alles rond het dak: van spoedservice tot dakbedekking en van inspectie tot renovatie.",
      "Waar het ons om gaat: goed werk, duidelijk contact en een klant die weet wat er gebeurt."
    ],
    foto: "img/team.jpg", fotoPos: "35% 40%", fotoAlt: "Dakdekkers van Hendriks op de steiger", knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. We komen vrijblijvend langs om uw dak te controleren." },
    { v: "Hoe snel zijn jullie er bij spoed?", a: "In de omgeving van Rotterdam binnen een uur. Woont u verder weg, dan komen we zo snel mogelijk." },
    { v: "Vergoedt de verzekering stormschade?", a: "Vaak wel. Na de reparatie regelen we het schadebedrag samen met uw verzekeraar." },
    { v: "Werken jullie ook in België?", a: "Ja, we hebben ook een vestiging in België: 0494 89 57 00." }
  ],

  band: { foto: "img/blauw.jpg", fotoPos: "50% 35%", titel: "Weten hoe uw dak ervoor staat?", tekst: "Vraag een gratis dakinspectie aan. Bellen of appen mag ook." },

  contact: {
    titel: "Gratis inspectie of offerte", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto.", formTitel: "Aanvraag",
    onderwerpen: ["Gratis dakinspectie", "Pannendaken", "Platte daken", "Dakkapellen", "Dakrenovatie", "Lekkage of stormschade"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de dakkapel aan de achterkant", belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

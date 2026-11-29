// H&J Broda Tuinadvies (Heemskerk). Bron: broda.nl (29-11-2026) + Google ("Harald Broda", 4,3 uit 8, 3 reviews met tekst).
// Google-score bewust niet getoond (4,3; sjabloon toont altijd 5 volle sterren). Reviews letterlijk van Google.
// Foto's: eigen foto's van hun site (project 2023 in hoge resolutie + oudere dienstfoto's) en hun Google-profiel. Geen stockfoto's.
// Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer. Voornaam Harald staat op hun contactpagina.
window.SITE = {
  naam: "H&J Broda Tuinadvies",
  kortNaam: "Broda",
  vak: "Hovenier",
  plaats: "Heemskerk",
  titelExtra: "Tuinontwerp, aanleg en onderhoud in Heemskerk",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#24402a", accent: "#a8743f" },
  telefoon: "0251 237 457",
  telBel: "+31251237457",
  whatsapp: false,
  email: "info@broda.nl",
  adres: ["Debora Bakelaan 43b", "1962 XN Heemskerk"],
  ctaTekst: "Mail Harald",
  voetTekst: "Tuinadviesbureau in Heemskerk. Ontwerp, aanleg, renovatie en onderhoud van tuinen, voor particulieren en bedrijven.",

  hero: {
    regels: ["Een tuin", "die blijft", "*boeien.*"],
    tekst: "Harald Broda ontwerpt, legt aan en onderhoudt tuinen in Heemskerk en omgeving. Met rust, harmonie en een goede ruimteverdeling, aangepast aan uw huis.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "55% 50%",
    fotoAlt: "Nieuw aangelegde achtertuin met patroontegels, verhoogde plantenbakken en een tuinhuis",
    punten: ["Ontwerp, aanleg en onderhoud", "Voor particulieren en bedrijven"],
    donker: true
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Vijvers", "Tuinverlichting", "Tuinberegening", "Schuttingen", "Tuinhuizen en overkappingen"],

  intro: {
    kicker: "Tuinadviesbureau H&J Broda",
    tekst: "Een tuin moet u *telkens weer boeien:* in alle vier de jaargetijden, en ook nog na drie of vijftien jaar. Daar begint elk ontwerp mee.",
    stats: [
      { getal: "1", label: "Aanspreekpunt van ontwerp tot onderhoud" },
      { getal: "9", label: "Diensten, van vijver tot verlichting" },
      { getal: "Op maat", label: "Offerte na een vrijblijvend gesprek" },
      { getal: "4", label: "Seizoenen tuinplezier, ook na jaren" }
    ]
  },

  diensten: {
    titel: "Alles voor uw tuin, *uit één hand*",
    tekst: "Van het eerste ontwerp tot het jaarlijkse snoeiwerk. Kies waar u hulp bij wilt.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 60%", tekst: "Samen brengen we uw wensen en budget in kaart. Daarna volgt een uitgebalanceerd ontwerp dat past bij de stijl van uw huis en de omgeving.",
        punten: ["Rust en harmonie", "Evenwichtige ruimteverdeling", "Ook voor bedrijfstuinen"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%", tekst: "Na een akkoord op ontwerp en offerte leggen we de tuin aan. Ook tijdens de aanleg blijven uw ideeën welkom: hoe eerder u ze noemt, hoe makkelijker ze mee te nemen zijn.",
        punten: ["Bestrating en terrassen", "Plantenbakken en borders", "Korte lijnen tijdens het werk"] },
      { naam: "Tuinrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%", tekst: "Niet tevreden over uw huidige tuin? Met een paar aanpassingen, zoals nieuwe beplanting of andere bestrating, krijgt hij een heel ander aanzicht.",
        punten: ["Nieuwe beplanting", "Andere bestrating", "Advies over de mogelijkheden"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%", tekst: "Goed onderhoud houdt uw tuin mooi en voorkomt ziekten en plagen. Voor particulieren en bedrijven, los of het hele jaar door.",
        punten: ["Snoeien", "Voor- en najaarsbeurt", "Jaarcontract voor bedrijfstuinen"] },
      { naam: "Vijvers", foto: "img/vijver.jpg", pos: "50% 60%", tekst: "Een waterpartij die aansluit bij de vormgeving van uw tuin, groot of klein. Met kwalitatief goede materialen en beplanting die erbij past.",
        punten: ["Vijveraanleg", "Beplanting rond het water", "Vijver schoonmaken"] },
      { naam: "Tuinverlichting", foto: "img/verlichting.jpg", pos: "50% 60%", tekst: "Licht zorgt ’s avonds voor sfeer. In 12 of 230 volt, en desgewenst met een schemerschakelaar of bewegingsmelder.",
        punten: ["12 of 230 volt", "Aan bij schemer", "Aan bij beweging"] },
      { naam: "Tuinberegening", foto: "img/beregening.jpg", pos: "50% 55%", tekst: "Ondergrondse leidingen en sproeikoppen die nauwelijks opvallen. Volledig te programmeren, handig als u op vakantie gaat.",
        punten: ["Via waterleiding of bron", "Programmeerbaar", "Gazon en borders"] },
      { naam: "Schuttingen en afscheidingen", foto: "img/schutting.jpg", pos: "50% 55%", tekst: "Een schutting voor directe privacy, of een open hekwerk of begroeide afscheiding. In geïmpregneerd hout of hardhout, op maat.",
        punten: ["Schuttingen", "Houten hekwerk", "Begroeibare matten"] },
      { naam: "Tuinhuizen en overkappingen", foto: "img/overkapping.jpg", pos: "50% 55%", tekst: "Een kant-en-klaar tuinhuis of overkapping, of zelfbouw precies op maat. We bekijken samen wat het best in uw tuin past.",
        punten: ["Alle modellen", "Zelfbouw op maat", "Meegenomen in het ontwerp"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen van *H&J Broda*",
    tekst: "Een greep uit tuinen die we ontwierpen en aanlegden.",
    items: [
      { foto: "img/p1.jpg", label: "Achtertuin met patroontegels", sub: "Ontwerp en aanleg", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Terras en plantenbakken", sub: "Tuinaanleg", pos: "50% 60%" },
      { foto: "img/p3.jpg", label: "Terras met verhoogde borders", sub: "Bestrating en beplanting" },
      { foto: "img/p4.jpg", label: "Terras in keramische tegels", sub: "Bestrating", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Achtertuin met schutting", sub: "Aanleg", pos: "50% 55%" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot stand*",
    tekst: "Duidelijk vanaf het eerste gesprek.",
    stappen: [
      { naam: "Eerste bezoek", tekst: "We bespreken bij u thuis de mogelijkheden en bepalen samen welke uitstraling uw tuin krijgt." },
      { naam: "Ontwerp", tekst: "Uw wensen werken we uit tot een eigen ontwerp, dat we daarna met u doornemen." },
      { naam: "Offerte op maat", tekst: "Is het ontwerp naar wens, dan ontvangt u een offerte die precies past bij uw plan." },
      { naam: "Aanleg", tekst: "Na uw akkoord leggen we de tuin aan, en blijven we in gesprek over uw opmerkingen en ideeën." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { tekst: "Harald en zijn zoon hebben bij ons een prachtig terras aangelegd. Keurig werk geleverd voor een goede prijs. … Maar ook onze beregening doet het prima!", naam: "Karin W." },
      { tekst: "Toppers leuke ideeën voor de tuin die ze ook nog netjes uitvoeren.", naam: "Martin M." },
      { tekst: "Goed bedrijf en ze maken mooie tuinen", naam: "Rens V." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Harald *Broda*",
    rol: "Tuinadviesbureau H&J Broda",
    tekst: [
      "Of het nu gaat om een ontwerp, de aanleg of het onderhoud van uw tuin: door jarenlange ervaring kunnen we van iedere tuin het gewenste resultaat maken.",
      "Kenmerkend voor de ontwerpen zijn rust, harmonie en een evenwichtige ruimteverdeling. Met gevoel voor sfeer en oog voor detail leggen we de basis voor vele jaren tuinplezier."
    ],
    foto: "img/harald.jpg", fotoPos: "50% 45%", fotoAlt: "Harald Broda en zijn zoon op een tuinbank in een aangelegde tuin",
    knop: "Mail Harald"
  },

  faq: [
    { v: "Komt u eerst langs?", a: "Ja. Het eerste bezoek is om de mogelijkheden te bespreken. U zit nergens aan vast." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja. Op basis van een jaarcontract onderhouden we ook bedrijfstuinen, zodat uw pand het hele jaar verzorgd oogt." },
    { v: "Kan ik alleen snoeiwerk of een seizoensbeurt laten doen?", a: "Zeker. U kunt kiezen voor losse werkzaamheden zoals snoeien, een voor- of najaarsbeurt, of onderhoud het hele jaar door." },
    { v: "Kunnen jullie ook een tuinhuis of overkapping plaatsen?", a: "Ja, een kant-en-klaar model of zelfbouw op maat. We nemen het mee in het ontwerp van de tuin." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Toe aan een tuin *om van te genieten?*",
    tekst: "Neem vrijblijvend contact op. Harald denkt graag met u mee."
  },

  contact: {
    titel: "Vraag *vrijblijvend* advies",
    tekst: "Vertel kort wat u voor ogen heeft. Harald neemt contact met u op, of bel direct.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud", "Vijver", "Verlichting of beregening", "Schutting, tuinhuis of overkapping"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 6 bij 10 meter, nieuw terras en een paar plantenbakken"
  }
};

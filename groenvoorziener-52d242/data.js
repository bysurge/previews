// De Groenvoorziener (Sneek, ook Bolsward en Joure). Teksten en projectfoto's van groenvoorziener.com (eigen werk). Logo = hun slider-logo (700x240, transparant).
// Eigenaar: Geert Brouwer, sinds 1995 (staat op hun Over ons-pagina). Google: 5,0 uit 1 review (review gaat over verkeer, niet gebruikt; geen score getoond).
window.SITE = {
  naam: "De Groenvoorziener",
  kortNaam: "De Groenvoorziener",
  vak: "Hovenier",
  plaats: "Sneek",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 54,
  logoWit: "img/logo-wit.png",
  kleuren: { brand: "#1f4a32", accent: "#9a7a4c" },
  telefoon: "0515 - 56 91 02",
  telefoonIntl: "31515569102",
  telBel: "+31515569102",
  whatsapp: false,
  email: "info@groenvoorziener.com",
  adres: ["Smidsstraat 13", "8601 WB Sneek"],
  voetTekst: "Hoveniersbedrijf voor tuinontwerp, aanleg, bestrating en onderhoud. Voor particulieren en bedrijven in Sneek, Bolsward, Joure en omgeving.",

  hero: {
    regels: ["Uw tuin als", "verlengde van", "*uw huis.*"],
    tekst: "Hoveniersbedrijf uit Sneek voor ontwerp, aanleg, bestrating en onderhoud. Alles in eigen hand, van de eerste schets tot het snoeiwerk.",
    foto: "img/hero.jpg", fotoPos: "50% 80%", fotoPosMobiel: "70% 70%",
    fotoAlt: "Nieuw aangelegde tuin met terras, stapstenen in het gazon en strakke haag",
    punten: ["Sinds 1995", "Particulier en zakelijk"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Bestrating", "Tuinonderhoud", "Boomverzorging", "Vlonders en vijvers", "Bedrijfstuinen", "VvE's"],

  intro: {
    kicker: "Hoveniersbedrijf De Groenvoorziener",
    tekst: "Een tuin die past bij *hoe u leeft.* De een tuiniert graag, de ander wil een onderhoudsarme tuin. Wij ontwerpen, leggen aan en onderhouden, met een vakbekwaam team en alles in eigen hand.",
    stats: [
      { getal: "1995", label: "Geert Brouwer eigenaar sinds" },
      { getal: "20+", label: "Jaar ervaring met tuinen" },
      { getal: "Eén", label: "Partij voor ontwerp tot onderhoud" },
      { getal: "Ook", label: "Bedrijven, VvE's en gemeenten" }
    ]
  },

  diensten: {
    titel: "Van ontwerp tot *onderhoud*",
    tekst: "Het voordeel van De Groenvoorziener: we doen alles zelf. U zaakt met één partij.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 50%",
        tekst: "Samen met u, of met een tuinarchitect, maken we een ontwerp dat past bij uw wensen en uw begroting.",
        punten: ["Beplantingsplan", "Verlichtingsplan", "Bestratingsplan"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%",
        tekst: "Het ontwerp komt tot leven. Van drainage en een goede ondergrond tot terras, vlonder of tuinhuis: alle kennis is in huis.",
        punten: ["Vlonders en terrassen", "Vijvers en damwand", "Schuttingen en schermen", "Gazon en kunstgras"] },
      { naam: "Bestrating", foto: "img/terras.jpg", pos: "50% 60%",
        tekst: "Terrassen, paden en opritten, van gewone betonklinkers tot natuursteen, gebakken waaltjes of tegels.",
        punten: ["Natuursteen en tegels", "Gebakken klinkers", "Grind op splitplaten"] },
      { naam: "Tuinonderhoud", foto: "img/hagen.jpg", pos: "50% 55%",
        tekst: "Geen tijd of zin om te tuinieren? Wij houden de tuin bij, per seizoen, per maand of als losse klus.",
        punten: ["Voorjaars- en najaarsbeurt", "Maaien en onkruid wieden", "Blad ruimen"] },
      { naam: "Boomverzorging", foto: "img/boom.jpg", pos: "50% 40%",
        tekst: "Snoeien, kappen of verplanten, klimmend met een klimset of met een hoogwerker. De stobbe frezen we ook weg.",
        punten: ["Snoeien", "Kappen en vellen", "Stobbe frezen"] },
      { naam: "Bedrijven en VvE's", foto: "img/boothuis.jpg", pos: "50% 60%",
        tekst: "Een totaaloplossing voor bedrijfstuinen en gemeenschappelijke tuinen, met een onderhoudscontract waarbij u de kosten vooraf kent.",
        punten: ["Bedrijven en gemeenten", "Vakantieparken", "Verenigingen van Eigenaren"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Tuinen die we *hebben gemaakt*",
    tekst: "Een greep uit ons werk, voor particulieren en bedrijven.",
    items: [
      { foto: "img/renovatie.jpg", label: "Tuinrenovatie", sub: "Hout, steen, water en cortenstaal", pos: "50% 60%" },
      { foto: "img/ameland.jpg", label: "Duinvilla's op Ameland", sub: "Terrassen, schanskorven en vlonder" },
      { foto: "img/zwemspa.jpg", label: "Heerhugowaard", sub: "Tuin met vijver, zwemspa en terrassen" },
      { foto: "img/boothuis.jpg", label: "Boothuis", sub: "Bestrating en beplanting" },
      { foto: "img/damwand.jpg", label: "Damwand", sub: "Langs het water" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Eén partij van begin tot eind. Dat scheelt gedoe.",
    foto: "img/pad.jpg", fotoPos: "50% 60%", fotoAlt: "Tuin met pad van grote tegels, grind en beplanting",
    stappen: [
      { naam: "Uw wensen", tekst: "We bespreken hoe u de tuin wilt gebruiken, en wat u wilt besteden." },
      { naam: "Ontwerp", tekst: "Een beplantings-, verlichtings- en bestratingsplan, rekening houdend met uw begroting." },
      { naam: "Aanleg", tekst: "Ons eigen team voert alles uit, van drainage tot de laatste plant." },
      { naam: "Onderhoud", tekst: "Als u wilt houden we de tuin daarna voor u bij." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Geert Brouwer *en team*",
    rol: "Eigenaar sinds 1995",
    tekst: [
      "Geert Brouwer is sinds 1995 eigenaar van De Groenvoorziener. In de loop der jaren is het uitgegroeid tot een gerenommeerd hoveniersbedrijf, met een team van vakbekwame en enthousiaste hoveniers.",
      "De meeste klanten zijn particulieren die hoge eisen stellen aan vakmanschap en creativiteit. Maar ook bedrijven, instellingen en overheid rekenen op ons. Voor ontwerpen werken we samen met Frits Schuil en Marijke Hulzenga."
    ],
    foto: "img/vlonder.jpg", fotoPos: "50% 55%", fotoAlt: "Tuin met houten vlonder en ligstoelen",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Sneek, Bolsward en Joure",
    tekst: "Vanuit Sneek werken we in de wijde omgeving, en ook daarbuiten. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Sneek", "Bolsward", "Joure", "Akkrum", "Ameland"]
  },

  faq: [
    { v: "Werken jullie met een tuinarchitect?", a: "Dat kan. We maken het ontwerp zelf of samen met een tuinarchitect, rekening houdend met uw wensen en begroting." },
    { v: "Kan ik ook alleen een aanpassing laten doen?", a: "Ja. Niet iedereen wil een complete nieuwe tuin. Denk aan kunstgras, een vlonder, damwand, schutting of een nieuw gazon." },
    { v: "Hoe vaak komen jullie voor onderhoud?", a: "Dat hangt af van uw tuin en wensen: een voorjaars- of najaarsbeurt, maandelijks, wekelijks of eenmalig." },
    { v: "Doen jullie ook bedrijfstuinen?", a: "Ja, voor bedrijven, VvE's, begraafplaatsen, gemeenten, vakantieparken, banken en kinderdagverblijven. Met een onderhoudscontract kent u de kosten vooraf." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 70%",
    titel: "Zin in een tuin om *buiten te leven?*",
    tekst: "Vraag vrijblijvend advies. We denken graag met u mee, van een nieuw terras tot een complete tuin."
  },

  contact: {
    titel: "Vraag vrijblijvend *advies*",
    tekst: "Vertel kort wat u voor ogen heeft. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Bestrating", "Tuinonderhoud", "Boomverzorging", "Bedrijfstuin of VvE"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 10 bij 12 meter, nieuw terras en een vlonder langs het water"
  }
};

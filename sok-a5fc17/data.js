// Sok Schilderwerken BV (Amsterdam). Bron: sokschilderwerken.nl + Google (5,0 / 66, google/sok.json). Zie content.md.
// Alle foto's zijn eigen projectfoto's van hun site (portfolio-map), geen stock.
window.SITE = {
  naam: "Sok Schilderwerken",
  kortNaam: "Sok Schilderwerken",
  plaats: "Amsterdam",
  vak: "Schilder",
  titelExtra: "Interieurspecialisten in schilderwerk",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoOpFoto: "img/logo.png",
  logoWit: "img/logo.png",
  logoHoogte: 44,
  kleuren: { brand: "#2b2925", accent: "#b48a5e" },
  telefoon: "020 261 4796",
  telBel: "+31202614796",
  whatsapp: false,
  email: "info@sokschilderwerken.nl",
  adres: ["Edmond Halleylaan 60B", "1086 ZV Amsterdam"],
  google: { score: "5,0", aantal: "66" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Interieurspecialisten in schilderwerk. Ambachtelijk binnenschilderwerk met oog voor detail, in Amsterdam en omgeving.",

  hero: {
    regels: ["Thuis voelen", "in je eigen", "huis."],
    tekst: "Interieurschilders uit Amsterdam, bekend om hun aandacht voor detail. Van kleuradvies tot een strak afgewerkt interieur, en uw huis blijft schoon.",
    donker: true,
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Lichte woonkamer met hoge stalen ramen, strak geschilderd",
    punten: ["Genomineerd voor de Schildersvakprijs", "Lid van OnderhoudNL"]
  },

  marquee: ["Binnenschilderwerk", "Wanden en plafonds", "Deuren, kozijnen en plinten", "Kleur- en stijladvies", "Buitenschilderwerk", "Interieurs in het hogere segment"],

  intro: {
    kicker: "Over Sok Schilderwerken",
    tekst: "Wij zijn een interieurschildersbedrijf, bekend om ambachtelijke aandacht voor detail. We denken mee over kleur, textuur en verfsoort, en laten uw huis achter zoals we het aantroffen: alleen mooier.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "66", tel: 66, label: "Reviews op Google" },
      { getal: "2020", label: "Genomineerd voor de Schildersvakprijs" }
    ]
  },

  keurmerkenTitel: "Erkend vakmanschap",
  keurmerken: [
    { naam: "Lid van OnderhoudNL", sub: "De brancheorganisatie voor schilders" },
    { naam: "Schildersvakprijs 2020", sub: "Genomineerd met een interieur in Wognum" },
    { naam: "Werkt met Sikkens", sub: "En andere kwaliteitsmerken", logo: "img/sikkens.png" }
  ],

  diensten: {
    titel: "Specialist in interieurs",
    tekst: "Van één kamer tot een compleet huis. We werken vooral voor particulieren, en voor aannemers en interieurarchitecten die een strakke afwerking zoeken.",
    items: [
      { naam: "Binnenschilderwerk", foto: "img/blauw-woonkamer.jpg", pos: "50% 60%",
        tekst: "Muren, plafonds en al het houtwerk, strak afgewerkt. Alles wordt netjes afgeplakt en beschermd.",
        punten: ["Wanden en plafonds", "Plinten, deuren en kozijnen", "Trappen en stalen deuren"] },
      { naam: "Kleur- en stijladvies", foto: "img/zolder-blauw.jpg",
        tekst: "We helpen u de beste kleuren, texturen en verfsoorten te kiezen: warme natuurlijke tinten met een fris contrast.",
        punten: ["Advies bij u thuis", "Passend bij de ruimte en uw stijl", "Samen met uw interieurarchitect"] },
      { naam: "Kozijnen en buitenwerk", foto: "img/vensterbank.jpg", pos: "50% 60%",
        tekst: "Ook buiten en aan de kozijnen leveren we hetzelfde precieze werk, zodat alles weer glanst als nieuw.",
        punten: ["Kozijnen binnen en buiten", "Vakkundige beoordeling vooraf", "Duurzame kwaliteitsverf"] }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Interieurs die we afwerkten",
    tekst: "Een greep uit ons werk in en rond Amsterdam. Sleep door de foto's.",
    items: [
      { foto: "img/eetkamer-balken.jpg", label: "Eetkamer met houten balken" },
      { foto: "img/blauw-eetkamer.jpg", label: "Donkerblauwe accentwand" },
      { foto: "img/keuken-zwart.jpg", label: "Open keuken, strak in het wit" },
      { foto: "img/badkamer.jpg", label: "Badkamer onder de kap" },
      { foto: "img/trap.jpg", label: "Trap en paneeldeur" },
      { foto: "img/slaapkamer.jpg", label: "Slaapkamer met spanten" },
      { foto: "img/roze-wand.jpg", label: "Tweekleurige wand in oudroze" },
      { foto: "img/keuken-balken.jpg", label: "Woonkeuken met balken" },
      { foto: "img/woonkamer-visgraat.jpg", label: "Woonkamer met visgraatvloer" },
      { foto: "img/stalen-deur.jpg", label: "Stalen deur en lichte wanden" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Openheid, betrokkenheid en eerlijkheid. U weet vooraf wat er gebeurt.",
    foto: "img/keuken-hout.jpg", fotoPos: "50% 50%", fotoAlt: "Strak geschilderde open keuken",
    stappen: [
      { naam: "Kennismaken", tekst: "We stellen vragen vanuit verschillende invalshoeken en ontdekken zo welke stijl bij u past." },
      { naam: "Advies en offerte", tekst: "Kleuren, texturen en verfsoorten op maat van de ruimte, met een duidelijke offerte." },
      { naam: "Zorgvuldig schilderen", tekst: "Alles wordt beschermd. Geen verf op plekken waar die niet hoort." },
      { naam: "Schoon opgeleverd", tekst: "We ruimen op, voeren het afval af en laten uw huis achter zoals we het aantroffen." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Er werd vanaf het begin heel fijn meegedacht over de aanpak en kleurkeuzes, wat ons direct veel vertrouwen gaf. … We zijn inmiddels een half jaar verder en ik kan volmondig zeggen dat we nog steeds elke dag supertevreden zijn met het strakke resultaat.", naam: "Joost R." },
      { tekst: "Tom en Ellard werkten heel netjes en zeer professioneel. Ze hebben echt liefde voor het vak en denken met je mee. Van kleuradvies tot aanpak en tips. Aanrader dus!", naam: "Francel" },
      { tekst: "Na het schilderwerk van SOK schilderwerken glimmen onze kozijnen weer als nieuw. We zijn heel tevreden over de vakkundige beoordeling van het werk en de latere uitvoering.", naam: "Harke K." },
      { tekst: "Heldere afspraken, prettige omgang en bijzonder netjes in uitvoering. We hopen in de toekomst zeker vaker gebruik te mogen maken van hun vakbekwaamheid. 5++ sterren.", naam: "Frederiek" }
    ]
  },

  over: {
    kicker: "Over Tom", navNaam: "Over ons",
    titel: "Tom",
    rol: "Sok Schilderwerken, interieurspecialisten",
    tekst: [
      "Tom leerde het schildersvak in de praktijk en op managementniveau (MBO 4, Nimeto Utrecht), volgde daarna de HBO Leraar Bouwtechniek met als specialisatie Afwerking, en werd als schilder opgeleid bij Tino Takken Interieurs.",
      "Die aandacht voor detail en kwaliteit zie je terug in elk project. Naast particulieren werken we al jaren samen met vaste aannemers en interieurarchitecten in Amsterdam en de regio Hoorn."
    ],
    foto: "img/tom.jpg", fotoPos: "50% 35%", fotoAlt: "Tom van Sok Schilderwerken",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Neem contact op"
  },

  faq: [
    { v: "Werken jullie ook voor aannemers en interieurarchitecten?", a: "Ja. Naast particulieren werken we al jaren voor vaste aannemers en interieurarchitecten, en verzorgen we de afwerking van hun verbouwingen." },
    { v: "Helpen jullie met kleurkeuze?", a: "Zeker. We denken mee over kleuren, texturen en verfsoorten, passend bij de ruimte, uw stijl en de trends." },
    { v: "Blijft mijn huis tijdens het werk schoon?", a: "Elk huis behandelen we met zorg en respect. Alles wordt beschermd, we ruimen op en voeren het afval af." }
  ],

  band: {
    foto: "img/eetkamer-balken.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een interieur dat klopt?",
    tekst: "Vertel ons over uw huis en uw wensen. We denken graag met u mee."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen zo snel mogelijk contact met u op. Bellen of mailen kan natuurlijk ook.",
    onderwerpen: ["Binnenschilderwerk", "Kleur- en stijladvies", "Kozijnen en buitenwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: woonkamer en hal schilderen, graag ook advies over kleuren"
  }
};

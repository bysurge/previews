// van der Aar Tuinen (Haarlem). Teksten en projectfoto's van vanderaar-tuinen.nl (eigen werk, 800x800). Hun homepage gebruikt stockfoto's; die zijn hier NIET gebruikt.
// Eigenaar: Edwin van der Aar (handtekening op hun site). Google: 5,0 uit 2 reviews. Keurmerken op hun site: VHG en Tuinkeur.
window.SITE = {
  naam: "van der Aar Tuinen",
  kortNaam: "van der Aar Tuinen",
  vak: "Hovenier",
  plaats: "Haarlem",
  logo: "img/schild.png",
  logoVorm: "icoon",
  logoOpFoto: "img/schild.png",
  logoWit: "img/logo-wit.png",
  kleuren: { brand: "#2c3b28", accent: "#a07c4f" },
  telefoon: "023 - 540 27 29",
  telefoonIntl: "31235402729",
  telBel: "+31235402729",
  whatsapp: false,
  email: "info@vanderaar-tuinen.nl",
  adres: ["Zuidpolderstraat 229", "2032 PE Haarlem"],
  google: { score: "5,0", aantal: "2" },
  voetTekst: "Full-service hoveniersbedrijf uit Haarlem. Advies, ontwerp, aanleg, onderhoud en renovatie in Haarlem, Heemstede, Bloemendaal en Amsterdam.",

  hero: {
    regels: ["Uw tuin,", "met zorg", "*aangelegd.*"],
    tekst: "Hoveniersbedrijf uit Haarlem voor aanleg, onderhoud en renovatie. Van het eerste advies tot de laatste graszode, alles uit één hand.",
    foto: "img/achtertuin.jpg", fotoPos: "50% 60%", fotoPosMobiel: "40% 60%",
    fotoAlt: "Nieuw aangelegde achtertuin in Haarlem met gazon, borders en zitje",
    punten: ["Tuinkeur-gecertificeerd", "Lid van VHG"]
  },

  marquee: ["Tuinaanleg", "Tuinonderhoud", "Tuinrenovatie", "Vlonders op maat", "Groendaken", "Kunstgras", "Straatwerk en beplanting"],

  intro: {
    kicker: "Hovenier uit Haarlem",
    tekst: "Een full-service hoveniersbedrijf voor *particulieren, bedrijven en non-profit.* Advies, ontwerp, aanleg, onderhoud en renovatie, met een eigen team en een uitgebreid machinepark.",
    stats: [
      { getal: "5,0", label: "Op Google" },
      { getal: "Tuinkeur", label: "Gecertificeerd hoveniersbedrijf" },
      { getal: "Eigen", label: "Machinepark voor elke klus" },
      { getal: "Vrijblijvend", label: "Adviesgesprek over uw tuin" }
    ]
  },

  keurmerken: [
    { naam: "VHG", sub: "Branchevereniging hoveniers", logo: "img/vhg.png" },
    { naam: "Tuinkeur", sub: "Gecertificeerd", logo: "img/tuinkeur.png" }
  ],
  keurmerkenTitel: "Aangesloten bij",

  diensten: {
    titel: "Aanleg, onderhoud *en renovatie*",
    tekst: "Alles voor de tuin uit één hand. Vertel wat u wilt, dan komt Edwin langs voor een vrijblijvend adviesgesprek.",
    items: [
      { naam: "Tuinaanleg", foto: "img/vlonder-zagen.jpg", pos: "50% 50%",
        tekst: "Een nieuwe tuin, in nauwkeurig overleg met u aangelegd. Van beplanting tot straatwerk, en dankzij ons eigen machinepark kunnen we elke klus aan, groot of klein.",
        punten: ["Ontwerp en advies", "Straatwerk en beplanting", "Vlonders op maat"] },
      { naam: "Tuinonderhoud", foto: "img/raamsingel.jpg", pos: "88% 85%",
        tekst: "Elke tuin vraagt het juiste onderhoud. Onze hoveniers werken professioneel en efficiënt, in overleg en afgestemd op uw budget.",
        punten: ["Periodiek of eenmalig", "Afgestemd op uw budget", "Ook voor bedrijven"] },
      { naam: "Tuinrenovatie", foto: "img/heemstede.jpg", pos: "50% 60%",
        tekst: "Tuin toe aan een opknapbeurt? Door bestaande beplanting en bestrating opnieuw in te zetten, krijgt uw tuin een metamorfose voor een voordeliger tarief.",
        punten: ["Inventarisatie vooraf", "Hergebruik van materialen", "Nieuwe hagen en bomen"] },
      { naam: "Groendaken", foto: "img/groendak.jpg", pos: "50% 55%",
        tekst: "Een groendak koelt de woning in de zomer en isoleert in de winter. Duurzaam, en een stuk mooier om op uit te kijken.",
        punten: ["Verkoeling in de zomer", "Isolatie in de winter"] },
      { naam: "Kunstgras", foto: "img/kunstgras.jpg", pos: "50% 60%",
        tekst: "Weinig tijd voor het gazon? Kunstgras is altijd groen, en de kinderen kunnen er gewoon op spelen.",
        punten: ["Strak gelegd op een goede ondergrond", "Geen maaiwerk"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent *gerealiseerd*",
    tekst: "Een greep uit tuinen die we in en rond Haarlem hebben aangelegd en vernieuwd.",
    items: [
      { foto: "img/achtertuin-2.jpg", label: "Achtertuin Haarlem", sub: "Nieuw ontwerp met vlonder op maat", pos: "50% 60%" },
      { foto: "img/raamsingel.jpg", label: "Raamsingel, Haarlem", sub: "Compleet nieuwe tuin, binnen een week en binnen budget", pos: "88% 85%" },
      { foto: "img/heemstede-10.jpg", label: "Renovatie Heemstede", sub: "Nieuwe haag Elaeagnus en steeneiken" },
      { foto: "img/groendak-2.jpg", label: "Groendak", sub: "Ter verkoeling van de woning" },
      { foto: "img/kunstgras.jpg", label: "Kunstgras Amsterdam", sub: "Speelgazon zonder onderhoud" }
    ]
  },

  werkwijze: {
    titel: "Zo komt uw tuin *tot leven*",
    tekst: "Duidelijk vanaf het eerste gesprek: u weet wat we doen en wat het kost.",
    foto: "img/straatwerk.jpg", fotoPos: "50% 50%", fotoAlt: "Hovenier van van der Aar Tuinen legt de opsluitband van een pad",
    stappen: [
      { naam: "Vrijblijvend adviesgesprek", tekst: "We komen langs, bekijken de tuin en luisteren naar uw wensen." },
      { naam: "Ontwerp en budget", tekst: "U krijgt een functioneel ontwerp en een voorstel dat past bij uw budget." },
      { naam: "Aanleg", tekst: "Ons eigen team gaat aan de slag, met eigen machines. Ook in smalle stadstuinen." },
      { naam: "Onderhoud, als u wilt", tekst: "Periodiek of eenmalig, zodat de tuin mooi blijft." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Edwin van der Aar *en team*",
    rol: "Eigenaar van der Aar Tuinen",
    tekst: [
      "Van der Aar Tuinen is het hoveniersbedrijf uit Haarlem voor particulieren, bedrijven en non-profitorganisaties. Met een team van gespecialiseerde hoveniers verzorgen we aanleg, onderhoud en renovatie in Haarlem, Heemstede, Bloemendaal en Amsterdam.",
      "Alles gebeurt in overleg. Zoekt u een partner voor het ontwerp van uw droomtuin, of gewoon iemand die de tuin goed bijhoudt? Neem vrijblijvend contact op voor een kennismaking."
    ],
    foto: "img/planten.jpg", fotoPos: "50% 40%", fotoAlt: "Hoveniers van van der Aar Tuinen aan het werk in een border",
    knop: "Neem contact op"
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Fred de L.", tekst: "Top bedrijf en zeer kundig!! Niks is te veel voor ze en komen de gemaakte afspraken na. Dit bedrijf raad ik zeker aan!!!" }
    ]
  },

  werkgebied: {
    titel: "Haarlem en omgeving",
    tekst: "Vanuit Haarlem werken we in de hele regio. Twijfelt u of we bij u komen? Vraag het gerust.",
    plaatsen: ["Haarlem", "Heemstede", "Bloemendaal", "Amsterdam"]
  },

  faq: [
    { v: "Komen jullie vrijblijvend langs?", a: "Ja. We plannen graag een vrijblijvend adviesgesprek om uw tuin en wensen te bekijken." },
    { v: "Kan een tuinrenovatie voordeliger?", a: "Vaak wel. Door bestaande beplanting of bestrating opnieuw in te zetten, wordt een metamorfose een stuk voordeliger. We maken vooraf een goede inventarisatie." },
    { v: "Kan ik alleen onderhoud afnemen?", a: "Ja. Onderhoud kan periodiek of eenmalig, altijd in overleg en afgestemd op uw budget." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, voor particulieren, bedrijven en non-profitorganisaties." }
  ],

  band: {
    foto: "img/achtertuin-2.jpg", fotoPos: "50% 60%",
    titel: "Zin in een tuin om *van te genieten?*",
    tekst: "Vraag een vrijblijvend adviesgesprek aan. We denken graag met u mee."
  },

  contact: {
    titel: "Vraag een *offerte* aan",
    tekst: "Vertel kort wat u voor ogen heeft: aanleg, onderhoud of renovatie. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Tuinaanleg", "Tuinonderhoud", "Tuinrenovatie", "Groendak", "Kunstgras", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 6 bij 10 meter, nieuw gazon en een vlonder"
  }
};

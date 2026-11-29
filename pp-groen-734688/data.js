// P&P Groenprojecten (Elsendorp/Gemert, ook Weert). Bron: ppgroenprojecten.nl (29-11-2026, alle menupagina's + projecten) + Google (5,0 uit 2: te weinig, niet getoond).
// Foto's: eigen projectfoto's van hun site (projecten 2026 + oudere bouw-/steenprojecten). Logo: hun eigen P&P-blok (PNG).
// Peer Verhappen staat op hun site (RTL4-item), maar niet duidelijk als eigenaar -> bericht aan "P&P Groenprojecten" / jullie. Geen 06 -> whatsapp:false.
window.SITE = {
  naam: "P&P Groenprojecten",
  kortNaam: "P&P Groenprojecten",
  vak: "Hovenier",
  plaats: "Elsendorp",
  titelExtra: "Hovenier in Elsendorp en Weert: tuinen, steen- en bouwprojecten",
  logo: "img/logo.png",
  logoOpFoto: "img/logo.png",
  logoWit: "img/logo.png",
  logoVorm: "icoon",
  logoMetNaam: false,
  logoHoogte: 48,
  kleuren: { brand: "#2e3529", accent: "#8a9a5b" },
  telefoon: "0492 792 426",
  telBel: "+31492792426",
  whatsapp: false,
  email: "info@ppgroenprojecten.nl",
  adres: ["Diepertseweg 14", "Elsendorp"],
  ctaTekst: "Mail ons",
  voetTekst: "Van tuinarchitectuur en aanleg tot verzorging en onderhoud. Met een eigen bouwteam en specialisme in Flagstones en Geopietra. Elsendorp en Weert.",

  hero: {
    regels: ["Wij zijn", "thuis in", "*tuinen.*"],
    tekst: "Een nieuwe generatie hoveniers met een gediplomeerd team. Van tuinontwerp en aanleg tot steenwerk, poolhouses en het onderhoud daarna.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "62% 50%", donker: true,
    fotoAlt: "Natuurlijke tuin met zwemvijver, siergrassen en grote zwerfkei bij een houten woning",
    badge: "Bekend van RTL4 Lifestyle Xperience",
    punten: ["Alles in eigen beheer", "Specialist in Flagstones en Geopietra", "Ook vergunningstraject"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Flagstones", "Geopietra", "Poolhouses", "Overkappingen", "Tuinhuizen"],

  intro: {
    kicker: "Over P&P",
    tekst: "Niet alleen een professioneel oog voor het eindresultaat, maar ook *aandacht voor details* onderweg. Mooie materialen, verrassende constructies en een tuin die met de jaren alleen maar mooier wordt.",
    stats: [
      { getal: "Totaal", label: "Tuin, steen- en bouwwerk uit één hand" },
      { getal: "Eigen", label: "Bouwteam, geen inhuur van derden" },
      { getal: "2", label: "Vestigingen: Elsendorp en Weert" },
      { getal: "RTL4", label: "Te zien in Lifestyle Xperience" }
    ]
  },

  diensten: {
    titel: "Een tuin die *écht af is*",
    tekst: "P&P denkt met u mee over een tuin voor nu en later, en levert desgewenst het complete buitenproject.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 60%",
        tekst: "Een beschermd zonneterras, een fijne buitenkeuken, een veilige speelplek of een eigentijdse moestuin. We ontwerpen een tuin die past bij uw gezin, nu en later.",
        punten: ["Ontwerp op maat", "Advies over ruimte en materialen", "Passend binnen uw budget"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%",
        tekst: "Snelheid, heldere afspraken en een nette manier van werken. Daarom raden veel klanten ons aan bij vrienden en familie.",
        punten: ["Goed georganiseerde aanleg", "Gedegen constructies", "Duurzame materialen"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Zaaien, snoeien, mesten, maaien: van een jaarlijkse snoeibeurt tot het volledige onderhoud van uw tuin.",
        punten: ["Jaarlijkse snoeibeurt", "Volledig onderhoud", "Ook na de aanleg"] },
      { naam: "Flagstones", foto: "img/steen.jpg", pos: "50% 60%",
        tekst: "Onregelmatig gevormde natuursteen voor paden en wanden. Als omlijsting van een zwembad komt dit steenwerk extra tot zijn recht.",
        punten: ["Paden en terrassen", "Wanden", "Zwembadranden"] },
      { naam: "Geopietra", foto: "img/geopietra.jpg", pos: "50% 50%",
        tekst: "Luxe steenstrips en wandbekleding voor muren, perken, vijvers en haarden. Stoer, elegant, modern of klassiek.",
        punten: ["Wandbekleding", "Haarden", "Perken en vijvers"] },
      { naam: "Bouwprojecten", foto: "img/bouw.jpg", pos: "50% 50%",
        tekst: "Tuinhuizen, poolhouses, overkappingen en erfafscheidingen, op maat gemaakt door ons eigen bouwteam. Indien nodig regelen we ook de vergunning.",
        punten: ["Poolhouses en overkappingen", "Tuinhuizen en schuren", "Vergunningstraject"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Portfolio",
    titel: "Tuinen van *P&P*",
    tekst: "Een greep uit onze projecten, van natuurtuin tot landgoed. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-zwemvijver.jpg", label: "Thuiskomen in de natuur", sub: "Zwemvijver en vlonder" },
      { foto: "img/g-villa.jpg", label: "Tijdloze allure", sub: "Tuin bij een herenhuis" },
      { foto: "img/g-grind.jpg", label: "Thuiskomen in de natuur", sub: "Grindpaden en beplanting" },
      { foto: "img/g-oprijlaan.jpg", label: "Tijdloze allure", sub: "Oprijlaan en gracht" },
      { foto: "img/g-stadsoase.jpg", label: "Groene stadsoase", sub: "Pad van kinderkopjes" },
      { foto: "img/g-natuurtuin.jpg", label: "Thuiskomen in de natuur", sub: "Zwemvijver bij de woning" },
      { foto: "img/g-vijver.jpg", label: "Tijdloze allure", sub: "Vijver en klinkerpaden" },
      { foto: "img/g-boulder.jpg", label: "Thuiskomen in de natuur", sub: "Siergrassen en zwerfkeien" },
      { foto: "img/g-poolhouse.jpg", label: "Poolhouse met lounge", sub: "Bouwproject" },
      { foto: "img/g-zwembad.jpg", label: "Zwembad met overkapping", sub: "Tuin en bouwproject" },
      { foto: "img/g-border.jpg", label: "Thuiskomen in de natuur", sub: "Gazon en borders" }
    ]
  },

  werkwijze: {
    titel: "Van begin tot eind *met u in gesprek*",
    tekst: "Maatwerk vraagt om mensenkennis en goede communicatie. Daarom blijven we gedurende de hele opdracht met u in gesprek.",
    stappen: [
      { naam: "Kennismaken", tekst: "We bespreken uw wensen: hoe u de tuin wilt gebruiken, nu en later." },
      { naam: "Ontwerp", tekst: "Een ontwerp afgestemd op uw wensen en passend binnen uw budget." },
      { naam: "Aanleg en bouw", tekst: "Alles in eigen beheer, zodat planningen niet in de war raken door derden." },
      { naam: "Nazorg", tekst: "Van een jaarlijkse snoeibeurt tot het volledige onderhoud." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Passie, liefde *en vakmanschap*",
    rol: "Een Brabants team van gediplomeerde hoveniers",
    tekst: [
      "P&P Groenprojecten staat voor een nieuwe generatie hoveniers: ondernemend, gepassioneerd en altijd nieuwsgierig naar de laatste ontwikkelingen. Door onze flexibiliteit gaan we door waar anderen stoppen.",
      "Het bouwteam maakt alles met eigen hand op maat, van poolhouse tot Geopietra-haard. De kroon op ons werk: dat u zich thuis voelt in een tuin die met de jaren nog mooier wordt."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Vakman van P&P bekleedt een zuil met natuursteen",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Doen jullie ook het bouwkundige deel?", a: "Ja. Ons eigen bouwteam maakt tuinhuizen, poolhouses, overkappingen, schuurtjes en erfafscheidingen op maat. Indien nodig verzorgen we ook het vergunningstraject." },
    { v: "Wat zijn Flagstones en Geopietra?", a: "Flagstones zijn onregelmatig gevormde stukken natuursteen voor paden en wanden. Geopietra zijn luxe steenstrips voor wandbekleding van muren, perken, vijvers en haarden. We zijn in beide gespecialiseerd." },
    { v: "Kan ik ook alleen onderhoud afnemen?", a: "Ja, van een jaarlijkse snoeibeurt tot het volledige onderhoud van uw tuin." },
    { v: "Hebben jullie een brochure?", a: "Ja. Vraag hem gratis aan, dan sturen we hem direct naar uw mailbox." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Een tuin die *met de jaren* mooier wordt?",
    tekst: "Vertel ons wat u voor ogen heeft. We denken graag met u mee."
  },

  contact: {
    titel: "We staan *voor u klaar*",
    tekst: "Met passie en kennis om het mooiste van uw tuin te maken. Bel, mail of stuur hieronder een bericht. U vindt ons in Elsendorp (Diepertseweg 14) en Weert (Graafschaphornelaan 163).",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Tuinonderhoud", "Flagstones of Geopietra", "Poolhouse of overkapping", "Brochure aanvragen"],
    voorbeeld: "Bijvoorbeeld: achtertuin opnieuw aanleggen met een overkapping en een pad van natuursteen"
  }
};

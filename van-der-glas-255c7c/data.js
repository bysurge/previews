// Van der Glas Hoveniers (Dordrecht). Bron: vanderglashoveniers.nl (29-11-2026, YOOtheme, grijs, kleine teksten) + Google (4,6 uit 26).
// Foto's: eigen site-foto's (Btd5-pano, onderhoud-banners, 3D-ontwerp v3-14) + eigen Google-foto's. Snoeischaar/bloem-foto's van de site NIET gebruikt (stock-achtig).
// Geen 06 op home/contact -> whatsapp:false. Telefoon: site noemt 078-616 40 13 (footer/wie zijn wij) en eenmaal 078-616 42 77; Google 078 616 4013 -> 4013 gebruikt.
window.SITE = {
  naam: "Van der Glas Hoveniers",
  kortNaam: "Van der Glas",
  vak: "Hovenier",
  plaats: "Dordrecht",
  logo: "img/logo.svg",
  logoOpFoto: "img/logo-wit.svg",
  logoWit: "img/logo-wit.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#2f4434", accent: "#b5563a" },
  telefoon: "078 616 40 13",
  telBel: "+31786164013",
  whatsapp: false,
  email: "info@vanderglashoveniers.nl",
  adres: "Zuidendijk 519A, 3329 LD Dordrecht",
  google: { score: "4,6", aantal: 26 },
  ctaTekst: "Plan een vrijblijvend gesprek",
  voetTekst: "Hoveniersbedrijf in Dordrecht sinds 1972. Tuinontwerp, tuinaanleg, renovatie en onderhoud voor particulieren en bedrijven.",

  hero: {
    regels: ["Een tuin die", "bij u past,", "*sinds 1972.*"],
    tekst: "Van der Glas Hoveniers uit Dordrecht ontwerpt, legt aan en onderhoudt tuinen. We beginnen bij uw wensen en voegen daar ons vakmanschap en creativiteit aan toe.",
    foto: "img/hero.jpg", fotoPos: "45% 60%",
    fotoMobiel: "img/loungeterras.jpg", fotoPosMobiel: "40% 60%",
    fotoAlt: "Loungeterras met witte tuinset tussen lavendel en grassen", donker: true,
    punten: ["Sinds 1972 in Dordrecht", "Eén aanspreekpunt van begin tot eind"]
  },

  marquee: ["Tuinontwerp", "Tuinadvies", "Tuinaanleg", "Tuinrenovatie", "Bestrating", "Beplanting", "Tuinonderhoud", "Bedrijfstuinen"],

  intro: {
    kicker: "Van der Glas Hoveniers",
    tekst: "Wat doet u graag in de tuin, welke stijl vindt u mooi en wat past bij uw huis? *Vanuit die vraag gaan wij aan de slag,* met materialen en leveranciers die aan onze eigen hoge eisen voldoen.",
    stats: [
      { getal: "1972", label: "Opgericht in Dordrecht" },
      { getal: "1", label: "Aanspreekpunt bij de aanleg" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "Gratis", label: "Eerste gesprek, vrijblijvend" }
    ]
  },

  diensten: {
    titel: "Alles voor uw tuin, *uit één hand*",
    tekst: "Door ons totaalpakket hoeft u maar één bedrijf in te schakelen, voor de complete aanleg én het onderhoud.",
    items: [
      { naam: "Tuinontwerp en advies", foto: "img/ontwerp-3d.jpg", pos: "50% 55%",
        tekst: "Een tuinontwerp begint bij uw wensen. We kijken naar uw huis en de omgeving, maken een eerste schets en werken die samen met u uit tot een ontwerp dat helemaal klopt.",
        punten: ["Vrijblijvend eerste gesprek", "Schets, daarna het definitieve ontwerp", "Advies over materialen"] },
      { naam: "Tuinaanleg", foto: "img/terras-pergola.jpg", pos: "50% 60%",
        tekst: "Modern, exclusief of landelijk: onze hoveniers leggen uw tuin aan met de grootste zorg, in nauw overleg met u. Met één vast aanspreekpunt dat van begin tot eind bij de uitvoering is.",
        punten: ["Bestrating en terrassen", "Vlonders, pergola's en tuinhuizen", "Beplanting en gazon"] },
      { naam: "Tuinrenovatie", foto: "img/plantenbakken.jpg", pos: "50% 55%",
        tekst: "De basis van uw tuin blijft grotendeels staan, maar we kijken kritisch naar beplanting, onderhoud en herstel. Zo wordt een bestaande tuin weer helemaal van nu.",
        punten: ["Bestaande tuin opnieuw indelen", "Nieuwe beplanting", "Herstelwerk"] },
      { naam: "Tuinonderhoud", foto: "img/border.jpg", pos: "50% 50%",
        tekst: "Geen tijd, of is uw tuin te groot? Wij nemen het onderhoud graag uit handen, eenmalig of periodiek. Vooraf bespreken we uw wensen en krijgt u een vrijblijvende offerte.",
        punten: ["Eenmalige beurt of periodiek", "Particulieren en bedrijfstuinen", "Afgestemd op uw tuin"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Een impressie van *onze tuinen*",
    tekst: "Een greep uit tuinen die we in en rond Dordrecht ontwierpen en aanlegden.",
    items: [
      { foto: "img/loungeterras.jpg", label: "Loungeterras met keramische tegels", sub: "Tuinaanleg", pos: "50% 60%" },
      { foto: "img/vlonder.jpg", label: "Vlonder met overkapping aan het water", sub: "Houtwerk", pos: "50% 60%" },
      { foto: "img/kunstgras.jpg", label: "Speelgazon met palissaden", sub: "Tuinaanleg" },
      { foto: "img/tuinhuis.jpg", label: "Terras met tuinhuis", sub: "Bestrating en houtwerk", pos: "50% 55%" },
      { foto: "img/bestrating.jpg", label: "Klinkerpaden en borders", sub: "Bestrating en beplanting" }
    ]
  },

  werkwijze: {
    titel: "Zo komen we tot *uw tuin*",
    tekst: "Duidelijke afspraken vooraf, en pas een offerte als het ontwerp helemaal naar wens is.",
    stappen: [
      { naam: "Vrijblijvend gesprek", tekst: "We bespreken wat u in de tuin wilt doen, welke stijl u mooi vindt, en kijken naar uw huis en de omgeving." },
      { naam: "Eerste schets", tekst: "Daarna maken we een schets. In een tweede gesprek bespreken we de details en adviseren we over materialen." },
      { naam: "Ontwerp en offerte", tekst: "Is het ontwerp helemaal naar wens, dan krijgt u een offerte waarin precies staat wat we voor dat bedrag doen." },
      { naam: "Planning en aanleg", tekst: "We plannen het werk samen in. Tijdens de aanleg heeft u één vast aanspreekpunt." }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Thomas de Klerk", tekst: "Het begon met een mooi ontwerp waar wij zelf nooit op gekomen waren. … De communicatie tijdens het project was erg fijn en ze hebben erg netjes en schoon gewerkt." },
      { naam: "Esther Soeteman", tekst: "De afspraken zijn vooraf duidelijk en worden echt nageleefd. … De tuin is alles geworden wat ik er van gehoopt had. Top bedrijf!" },
      { naam: "Jacqueline Sneep-Faes", tekst: "Van der Glas heeft op basis van onze smaak een mooi ontwerp gemaakt voor onze voor- en achtertuin. Het resultaat is nog mooier dan we ons hadden kunnen voorstellen!" },
      { naam: "Coen de Heer", tekst: "Tijdens de realisatie is steeds goed meegedacht en werden we betrokken alvorens optimalisaties of wijzigingen werden aangebracht. … Er wordt netjes en zorgvuldig gewerkt." }
    ]
  },

  over: {
    kicker: "Wie zijn wij", navNaam: "Over ons",
    titel: "Een hovenier met *passie voor groen*",
    rol: "Van der Glas Hoveniers, Dordrecht",
    tekst: [
      "Al sinds 1972 zijn we gevestigd in Dordrecht en maken we elke dag de wereld een beetje groener. Vakmanschap en passie staan bij ons voorop; dat ziet u terug in onze projecten en in de waardering van onze klanten.",
      "Alle denkbare werkzaamheden in de tuin kunnen we voor u uitvoeren, met oog voor detail. Wat uw tuinwensen ook zijn: we werken met plezier in elke tuin."
    ],
    foto: "img/veranda.jpg", fotoPos: "50% 50%", fotoAlt: "Veranda met vlonder en klimplanten",
    knop: "Mail ons"
  },

  faq: [
    { v: "Is het eerste gesprek vrijblijvend?", a: "Ja. We bespreken uw wensen en kijken naar uw huis en tuin. Daarna maken we een eerste schets, zonder verplichtingen." },
    { v: "Wanneer krijg ik een offerte?", a: "Pas als het ontwerp helemaal naar wens is. In de offerte staan alle werkzaamheden die we voor dat bedrag uitvoeren." },
    { v: "Doen jullie ook alleen onderhoud?", a: "Zeker. U kunt ons inschakelen voor een eenmalige onderhoudsbeurt of voor periodiek onderhoud, voor particuliere tuinen en bedrijfstuinen." },
    { v: "Kunnen jullie mijn bestaande tuin opknappen?", a: "Ja. Bij een renovatie blijft de basis grotendeels bewaard en kijken we kritisch naar beplanting, onderhoud en herstel." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Zin in een tuin om *van te genieten?*",
    tekst: "Bel of mail ons gerust. We plannen graag een vrijblijvend gesprek over uw tuin."
  },

  contact: {
    titel: "Vertel ons over *uw tuin*",
    tekst: "U kunt ons altijd vrijblijvend bellen of mailen. We nemen zo snel mogelijk contact met u op.",
    onderwerpen: ["Tuinontwerp en advies", "Tuinaanleg", "Tuinrenovatie", "Tuinonderhoud"],
    voorbeeld: "Bijvoorbeeld: achtertuin opnieuw indelen met een terras en meer groen"
  }
};

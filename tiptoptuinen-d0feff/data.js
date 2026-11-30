// Tip Top Tuinen (Hedel, regio Den Bosch). Bron: tiptoptuinen.nl (30-11-2026) + Google (4,9 uit 96).
// Foto's: eigen Google-profiel + eigen site (labels van de site weggesneden) + teamfoto van hun site. Geen stockfoto's.
// Reviews: letterlijk van Google (ingekort met …). Kiyoh 9,7 uit 183 staat zo op hun eigen site.
// Geen 06 op de site -> whatsapp:false, telBel voor het vaste nummer. Geen voornaam eigenaar op de site.
window.SITE = {
  naam: "Tip Top Tuinen",
  kortNaam: "Tip Top Tuinen",
  vak: "Hovenier",
  plaats: "Hedel",
  titelExtra: "Hovenier in Hedel en regio Den Bosch",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 46,
  kleuren: { brand: "#24352f", accent: "#c2652f" },
  telefoon: "073 888 2679",
  telBel: "+31738882679",
  whatsapp: false,
  email: "info@tiptoptuinen.nl",
  adres: ["De Steegen 8d", "5321 JZ Hedel"],
  kvk: "93367384",
  google: { score: "4,9", aantal: 96 },
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Hoveniersbedrijf uit Hedel. Tuinontwerp, aanleg en renovatie, bestrating, graszoden, kunstgras, schuttingen en overkappingen in de regio Den Bosch.",

  hero: {
    regels: ["Jouw tuin,", "van A tot Z", "*tip top.*"],
    tekst: "Van ontwerp tot de laatste graszode: een team van tien hoveniers maakt jouw droomtuin, op korte termijn en voor ieder budget.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "55% 55%",
    fotoAlt: "Aangelegde tuin met gebogen pad van klinkers, gazon en paviljoen",
    punten: ["Vrijblijvend langs om in te meten", "Team van 10 vakmensen", "Kiyoh 9,7 uit 183 beoordelingen"]
  },

  marquee: ["Tuinontwerp", "Tuinaanleg", "Tuinrenovatie", "Sierbestrating", "Graszoden", "Kunstgras", "Schuttingen", "Overkappingen", "Grondwerk"],

  intro: {
    kicker: "Tip Top Tuinen",
    tekst: "Jong, fris en met een grote liefde voor tuinen. Wij bedenken het plan *én* voeren het uit, zodat je tuin van begin tot eind in één hand ligt.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "9,7", label: "Op Kiyoh, uit 183 beoordelingen" },
      { getal: "10", label: "Vakmensen in ons team" },
      { getal: "14 dagen", label: "Een nieuw gazon binnen twee weken" }
    ]
  },

  diensten: {
    titel: "Alles voor je tuin, *uit één hand*",
    tekst: "Je hoeft niet te schakelen tussen verschillende partijen. Wij doen het ontwerp, het grondwerk en de afwerking.",
    items: [
      { naam: "Tuinontwerp en aanleg", foto: "img/tuinaanleg.jpg", tekst: "We komen vrijblijvend langs, bespreken je wensen en meten de tuin in. Daarna maken we een plan en een heldere offerte. Heb je zelf al een ontwerp? Ook prima.",
        punten: ["Gratis inmeten aan huis", "Plan op maat", "Voor ieder budget"] },
      { naam: "Tuinrenovatie", foto: "img/renovatie.jpg", tekst: "Is je tuin toe aan vernieuwing? We kijken samen wat blijft en wat anders mag, en blazen de tuin nieuw leven in.",
        punten: ["Herinrichting", "Nieuwe beplanting", "Van plan tot oplevering"] },
      { naam: "Sierbestrating", foto: "img/bestrating.jpg", tekst: "Terras, oprit of tuinpad, vakkundig gelegd op een goede ondergrond. Wij helpen je kiezen uit alle soorten en maten.",
        punten: ["Keramische tegels", "Natuursteen en Chinees hardsteen", "Gebakken klinkers en betontegels"] },
      { naam: "Graszoden", foto: "img/graszoden.jpg", tekst: "Premium speelgazon: minstens 14 maanden gegroeid, dik en stevig. Binnen twee weken geniet je van een nieuw gazon.",
        punten: ["Premium speelgazon", "Binnen 14 dagen gelegd", "Oude grasmat verwijderen"] },
      { naam: "Kunstgras", foto: "img/avond.jpg", tekst: "Het beste Nederlandse kunstgras, strak aangelegd en altijd groen. We nemen proefstukken mee zodat je het kunt zien en voelen.",
        punten: ["Gratis inmeetservice", "10 jaar garantie op het assortiment", "Dier- en kindvriendelijk"] },
      { naam: "Schuttingen en hekwerk", foto: "img/schutting.jpg", tekst: "Houten schutting, hout-beton of stalen hekwerk, met een bijpassende poort als je wilt. Of liever een groene haag.",
        punten: ["Hout en hout-beton", "Stalen hekwerk", "Hagen en poorten"] },
      { naam: "Overkappingen", foto: "img/overkapping.jpg", tekst: "Een houten veranda, terrasoverkapping, pergola of tuinkamer op maat, door ons eigen team gemonteerd.",
        punten: ["Veranda en terrasoverkapping", "Pergola's", "Tuinkamers"] },
      { naam: "Grondwerk", foto: "img/grondwerk.jpg", tekst: "Een goed begin is het halve werk. We zorgen voor een stevige, vruchtbare basis onder je nieuwe tuin.",
        punten: ["Machinaal grondwerk", "Ophogen en egaliseren", "Kennis van alle ondergronden"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Tuinen die we *opleverden*",
    tekst: "Een greep uit tuinen die we aanlegden in de regio.",
    items: [
      { foto: "img/pergola.jpg", label: "Achtertuin met pergola en gazon", sub: "Tuinaanleg", pos: "50% 60%" },
      { foto: "img/terras.jpg", label: "Verhoogd terras", sub: "Bestrating" },
      { foto: "img/achtertuin.jpg", label: "Terras en speelplek", sub: "Tuinaanleg" },
      { foto: "img/velddriel.jpg", label: "Tuin in Velddriel", sub: "Kunstgras en beplanting" },
      { foto: "img/tuinaanleg.jpg", label: "Strak terras", sub: "Tuinaanleg" }
    ]
  },

  reviews: {
    titel: "Wat klanten *zeggen*",
    items: [
      { naam: "Marc van L.", tekst: "Dit bedrijf weet echt nog wat service en klantgericht werken inhoudt. Totaal vijf verschillende medewerkers in de tuin gehad en stuk voor stuk netjes en zorgvuldig gewerkt." },
      { naam: "Ton G.", tekst: "Bij mij zijn begin mei 50 m2 graszoden gelegd en ik moet zeggen Tip Top Tuinen doet zijn naam eer aan. Het project is 14 dagen na de opdracht tip top opgeleverd…" },
      { naam: "Amy v. B.", tekst: "Van a tot z super geregeld, snelle offerte en een goede prijs kwaliteit verhouding. Vriendelijke hardwerkende jongens die weten wat ze doen. Het is super mooi geworden…" },
      { naam: "Jonathan", tekst: "Ik ontving snel een passende offerte en de opvolgende communicatie was vriendelijk en snel… Daarbij kregen wij direct een goed advies." },
      { naam: "Jantje B.", tekst: "Van meet af aan goed contact gehad met hen en ik was vooral verrast door de uiterst serieuze aanpak. Ook het goede overleg en het advies dat werd gegeven onderscheidde zich van de concurrentie." }
    ]
  },

  werkwijze: {
    titel: "Zo maken we jouw tuin *tip top*",
    tekst: "Duidelijk vanaf het eerste contact.",
    stappen: [
      { naam: "Vrijblijvend langs", tekst: "We bespreken je wensen, opties en ideeën en meten de tuin meteen in." },
      { naam: "Plan en offerte", tekst: "Je krijgt een plan dat past bij hoe jij je tuin wilt gebruiken, met een heldere offerte." },
      { naam: "Aanleg", tekst: "Ons eigen team gaat aan de slag, van grondwerk tot de laatste plant." },
      { naam: "Genieten", tekst: "We leveren netjes op. Vragen achteraf? Bel ons gerust." }
    ]
  },

  over: {
    kicker: "Even voorstellen", navNaam: "Over ons",
    titel: "Het team van *Tip Top Tuinen*",
    rol: "Hoveniersbedrijf uit Hedel",
    tekst: [
      "Tip Top Tuinen is een jong en fris bedrijf met een grote liefde voor tuinen. Ons team bestaat uit tien enthousiaste vakmensen, zodat we snel kunnen schakelen en jouw tuin op korte termijn kunnen maken.",
      "Door jouw wensen te combineren met onze creativiteit maken we van elke tuin weer een plaatje. Heldere en snelle communicatie, en pas klaar als jij tevreden bent."
    ],
    foto: "img/team.jpg", fotoPos: "50% 60%", fotoAlt: "Het team van Tip Top Tuinen voor de bedrijfsbussen",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Hedel, Den Bosch en *omgeving*",
    tekst: "Vanuit Hedel werken we in de hele regio. Twijfel je of we bij jou komen? Vraag het gerust.",
    plaatsen: ["Hedel", "Den Bosch", "Rosmalen", "Vught", "Vlijmen", "Zaltbommel", "Kerkdriel", "Den Dungen", "Oss", "Tilburg", "Eindhoven"]
  },

  faq: [
    { v: "Komen jullie vrijblijvend langs?", a: "Ja. We bespreken je wensen en meten de tuin gratis in. Daarna krijg je een heldere offerte, je zit nergens aan vast." },
    { v: "Ik heb zelf al een ontwerp. Kan dat?", a: "Zeker. Ook met je eigen ontwerp of een duidelijk idee staan we voor je klaar." },
    { v: "Hoe snel ligt mijn nieuwe gazon er?", a: "Graszoden en kunstgras leggen we meestal binnen twee weken na de opdracht." },
    { v: "Geven jullie garantie op kunstgras?", a: "Ja, op ons hele kunstgrasassortiment geven we standaard 10 jaar garantie." }
  ],

  band: {
    foto: "img/pergola.jpg", fotoPos: "50% 60%",
    titel: "Toe aan een *Tip Top tuin?*",
    tekst: "Vraag vrijblijvend een offerte aan. We komen langs, denken met je mee en maken een plan op maat."
  },

  contact: {
    titel: "Vraag een *offerte* aan",
    tekst: "Vertel kort wat je voor ogen hebt. We nemen snel contact met je op voor een afspraak bij jou thuis.",
    onderwerpen: ["Tuinontwerp en aanleg", "Tuinrenovatie", "Sierbestrating", "Graszoden", "Kunstgras", "Schutting of hekwerk", "Overkapping", "Grondwerk"],
    voorbeeld: "Bijvoorbeeld: achtertuin van 8 bij 12 meter, nieuw terras en graszoden"
  }
};

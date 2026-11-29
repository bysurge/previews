// detuinenvanbosch (Twello, bij Deventer). Bron: detuinenvanbosch.nl (29-11-2026, alle dienst-/over-ons-pagina's) + Google (4,9 uit 10).
// Foto's: eigen projectfoto's van hun site (met hun eigen watermerk). Logo: hun eigen PNG (wit) + donkere versie gemaakt door het wit te verkleuren.
// Eigenaar Michiel Bosch (naam op eigen site). 06 van Michiel staat alleen op "Werken bij" -> niet gebruikt, whatsapp:false.
window.SITE = {
  naam: "detuinenvanbosch",
  kortNaam: "detuinenvanbosch",
  vak: "Hovenier en tuinontwerp",
  plaats: "Twello",
  titelExtra: "Tuinontwerp en hovenier in Twello en Deventer",
  logo: "img/logo.png",
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 52,
  kleuren: { brand: "#1f2e25", accent: "#86a83a" },
  telefoon: "0571 27 04 73",
  telBel: "+31571270473",
  whatsapp: false,
  email: "info@detuinenvanbosch.nl",
  adres: ["Koppelstraat 42", "7391 AK Twello"],
  google: { score: "4,9", aantal: 10 },
  ctaTekst: "Mail Michiel",
  voetTekst: "Persoonlijk hoveniersbedrijf én ontwerpstudio sinds 1998. Eigentijdse tuinen, zwemvijvers en onderhoud. Bezoek op locatie uitsluitend op afspraak.",

  hero: {
    regels: ["Geen tuin van", "dertien in", "*een dozijn.*"],
    tekst: "Ontwerpstudio én hoveniersbedrijf sinds 1998. Voor mensen die iets bijzonders van hun tuin willen maken: helder lijnenspel, duurzame materialen en rustige beplanting.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "35% 60%", donker: true,
    fotoAlt: "Moderne villatuin met loungeset, vlonder en jonge bomen",
    badge: "Ontwerpstudio én hovenier sinds 1998",
    punten: ["Eén aanspreekpunt van A tot Z", "Specialist in zwemvijvers", "Duurzame materialen"]
  },

  marquee: ["Tuinontwerp", "Beplantingsplan", "Tuinaanleg", "Zwemvijvers", "Dakterrassen", "Buitenkeukens", "Verlichting", "Tuinonderhoud"],

  intro: {
    kicker: "Ontwerpstudio én hovenier",
    tekst: "Een helder lijnenspel, een doordacht ontwerp en rustige beplanting maken van uw tuin *een tijdloos geheel.* Alles in eigen beheer, met één aanspreekpunt van eerste schets tot oplevering.",
    stats: [
      { getal: "1998", label: "Ontwerpstudio en hovenier sinds" },
      { getal: "A tot Z", label: "Alles in eigen beheer" },
      { getal: "6 dagen", label: "Per week telefonisch bereikbaar" },
      { getal: "4,9", label: "Gemiddeld op Google" }
    ]
  },

  diensten: {
    titel: "Van ontwerp tot *zwemvijver*",
    tekst: "Eigentijdse, niet alledaagse tuinen, die naadloos aansluiten op hoe u wilt leven. Wij ontwerpen, leggen aan en onderhouden.",
    items: [
      { naam: "Tuinontwerp", foto: "img/ontwerp.jpg", pos: "50% 60%",
        tekst: "Samen met u ontwerpen we een buitenkamer die past bij uw woning en uw wensen. Optioneel met een 3D-visualisatie, zodat u vooraf al ziet hoe het wordt.",
        punten: ["Ontwerp op maat", "Beplantingsplan per seizoen", "Optioneel 3D-visualisatie"] },
      { naam: "Tuinaanleg", foto: "img/aanleg.jpg", pos: "50% 60%",
        tekst: "Grondwerk, bestrating, beplanting, gazon, schuttingen, pergola's en vlonders. Alles in eigen beheer gerealiseerd, met kwaliteit en duurzaamheid voorop.",
        punten: ["Bestrating en vlonders", "Beplanting en gazon", "Pergola's en erfafscheidingen"] },
      { naam: "Zwemvijvers", foto: "img/zwemvijver.jpg", pos: "50% 60%",
        tekst: "Onderhoudsvriendelijke zwemvijvers: puur natuur, zonder chloor. Ook als er niet in gezwommen wordt een rustig en mooi waterelement in uw tuin.",
        punten: ["Zonder chemicaliën", "Weinig onderhoud", "Ecolan EPDM vijverfolie"] },
      { naam: "Dakterrassen", foto: "img/dakterras.jpg", pos: "50% 55%",
        tekst: "Ook hoog boven de stad maken we een buitenruimte om van te genieten, van stadstuin bij een herenhuis tot dakterras met wellness.",
        punten: ["Dakterrassen", "Stadstuinen", "Wellnesstuinen"] },
      { naam: "Buitenkeukens en verlichting", foto: "img/buitenkamer.jpg", pos: "50% 55%",
        tekst: "De tuin als volwaardige buitenkamer: met een buitenkeuken, buitenmeubilair en verlichting die de mooiste plekken 's avonds laat uitkomen.",
        punten: ["Buitenkeukens", "Tuinmeubels", "Tuinverlichting"] },
      { naam: "Tuinonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%",
        tekst: "Een onderhoudsplan op maat, van twee keer per jaar tot wekelijks. Ook als wij uw tuin niet hebben aangelegd. Voor particulieren, bedrijven, scholen en zorginstellingen.",
        punten: ["Abonnement op maat", "Van 2x per jaar tot wekelijks", "Ook bedrijfstuinen en parken"] }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Tuinen van *detuinenvanbosch*",
    tekst: "Villatuinen, parktuinen, stadstuinen en dakterrassen in Deventer, Twello, Epe en verder. Sleep of gebruik de pijlen.",
    items: [
      { foto: "img/g-vlonder.jpg", label: "Zwemvijver met vlonder", sub: "Zwemvijvers" },
      { foto: "img/g-heide.jpg", label: "Heide langs het terras", sub: "Ontwerp en aanleg" },
      { foto: "img/g-strak.jpg", label: "Strakke tuin met waterpartij", sub: "Ontwerp en aanleg" },
      { foto: "img/g-villa.jpg", label: "Villatuin met zwembad", sub: "Ontwerp en aanleg" },
      { foto: "img/g-veranda.jpg", label: "Veranda met lounge", sub: "Buitenkamer" },
      { foto: "img/g-stadstuin.jpg", label: "Stadstuin met moestuinbakken", sub: "Stadstuin" },
      { foto: "img/g-cortenstaal.jpg", label: "Cortenstalen border", sub: "Ontwerp en aanleg" },
      { foto: "img/g-natuur.jpg", label: "Natuurlijke vijver", sub: "Vijvers en waterelementen" },
      { foto: "img/g-dakterras.jpg", label: "Groen dakterras", sub: "Dakterrassen" }
    ]
  },

  werkwijze: {
    titel: "Zo wordt het *uw tuin*",
    tekst: "Eén aanspreekpunt, van het eerste gesprek tot de laatste plant.",
    stappen: [
      { naam: "Brainstormen", tekst: "We maken een afspraak en praten samen over uw tuinwensen. Een moodboard helpt om de sfeer te bepalen." },
      { naam: "Ontwerp", tekst: "Michiel maakt een ontwerp met beplantingsplan, desgewenst met 3D-visualisatie. Kosten zijn altijd goed bespreekbaar." },
      { naam: "Aanleg in eigen beheer", tekst: "Ons eigen team en machinepark realiseren alles, met duurzame materialen." },
      { naam: "Onderhoud", tekst: "Een onderhoudsplan op maat houdt uw tuin het hele jaar in topconditie." }
    ]
  },

  reviews: {
    titel: "Klanten *over ons*",
    items: [
      { naam: "Familie Beentjes, Deventer", tekst: "Na een eerste gesprek kwam Michiel met een ontwerp waar we meteen verliefd op waren. De uitvoering en begeleiding van het project waren absoluut naar tevredenheid." },
      { naam: "Theo de Haan", tekst: "Michiel is in staat om samen met de opdrachtgever tot een creatief ontwerp te komen, waarbij ook de kosten altijd goed bespreekbaar zijn. Bosch is een betrouwbaar bedrijf dat zijn afspraken nakomt." },
      { naam: "Gerry K.", tekst: "Degelijk bedrijf met moderne uitstraling, mooie machines en werknemers die passie en verstand van zaken hebben." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een klein bedrijf *met grote ideeën*",
    rol: "Michiel Bosch en team, Twello",
    tekst: [
      "Michiel Bosch begon in 1998 met detuinenvanbosch: een persoonlijk hoveniersbedrijf én ontwerpstudio. Sander is er sinds 1999 bij en Bert sinds 2006, samen met een heel uitgebreid machinepark.",
      "We werken het liefst met duurzame materialen en kiezen bewust voor een milieuvriendelijke aanpak, tot en met de zonnepanelen op onze onderhoudsbus. En we staan bekend als een goed leerbedrijf voor jonge hoveniers."
    ],
    foto: "img/over.jpg", fotoPos: "50% 55%", fotoAlt: "Parkachtige villatuin met grote boom en gazon",
    knop: "Mail Michiel"
  },

  werkgebied: {
    titel: "Twello, Deventer en verder",
    tekst: "Vanuit Twello werken we in Deventer, Epe, Epse en de wijde omgeving, en voor bijzondere projecten ook verder weg. Bezoek op locatie is uitsluitend op afspraak.",
    plaatsen: ["Twello", "Deventer", "Epse", "Epe", "Diepenveen"]
  },

  faq: [
    { v: "Kan ik ook alleen een ontwerp laten maken?", a: "Ja. En ook als wij uw tuin niet hebben ontworpen of aangelegd, geven we graag advies op maat." },
    { v: "Is een zwemvijver veel onderhoud?", a: "Nee, goed aangelegd is er amper onderhoud nodig. Een zwemvijver werkt zonder chloor of andere chemicaliën." },
    { v: "Doen jullie ook onderhoud van bestaande tuinen?", a: "Zeker. We maken samen een onderhoudsplan op maat, van twee keer per jaar tot wekelijks." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 7:30 tot 18:00 uur, en zaterdag van 9:00 tot 12:00 uur." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Iets *bijzonders* van uw tuin maken?",
    tekst: "Maak een afspraak met Michiel en brainstorm samen over uw tuinwensen."
  },

  contact: {
    titel: "Brainstorm met *Michiel*",
    tekst: "Vanzelfsprekend maakt Michiel graag een afspraak om samen over uw tuinwensen te brainstormen. Bel, mail of stuur hieronder een bericht.",
    onderwerpen: ["Tuinontwerp", "Tuinaanleg", "Zwemvijver", "Dakterras", "Buitenkeuken of verlichting", "Tuinonderhoud"],
    voorbeeld: "Bijvoorbeeld: achtertuin opnieuw ontwerpen met een zwemvijver en een overdekte loungeplek"
  }
};

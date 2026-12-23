// Lamers Bouw BV, Arnhem. Bron: lamersbouw.nl en Google-profiel (23-12-2026). Alleen eigen foto's.
window.SITE = {
  naam: "Lamers Bouw",
  vak: "Aannemer",
  plaats: "Arnhem",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoHoogte: 46,
  kleuren: { accent: "#0b76a6", brand: "#1d3341" },
  telefoon: "026 443 65 84",
  telBel: "+31264436584",
  email: "info@lamersbouw.nl",
  adres: ["Conradweg 16", "6827 BZ Arnhem"],
  voetTekst: "Renovatie, aanbouw en onderhoud in de regio Arnhem.",

  hero: {
    titel: "Verbouwen met één aanspreekpunt",
    tekst: "Lamers Bouw is al drie generaties aannemer in de regio Arnhem. Wij verzorgen uw verbouwing van het eerste ontwerp tot en met de oplevering, met eigen mensen.",
    foto: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Nieuwe glazen achterpui met trap naar een groene tuin",
    foto2: "img/spanten.jpg", foto2Pos: "45% 50%", foto2Alt: "Houten spanten van een aanbouw tijdens de bouw",
    project: { label: "Nieuwe achterpui", sub: "woning uit 1900" },
    punten: ["Drie generaties", "Eigen vakmensen", "Eigen werkplaats", "Aangesloten bij BouwGarant"]
  },

  projecten: {
    titel: "Zo ging het bij andere huizen",
    tekst: "Bekijk per project ook hoe het er tijdens het werk uitzag.",
    items: [
      {
        naam: "Houten aanbouw met groen dak",
        tekst: "De bewoners wilden thuis kunnen sporten en schilderen. Tijdens het proces werd het een slaapkamer met badkamer, zodat ze hier ook later kunnen blijven wonen. De aanbouw is gemaakt van hout en heel goed geïsoleerd.",
        feiten: [{ label: "Gevel en kozijnen", tekst: "Accoya-hout" }, { label: "Dak", tekst: "Groendak" }],
        fotos: [
          { foto: "img/hout-1.jpg", fase: "Fundering", alt: "Fundering van de aanbouw naast het huis" },
          { foto: "img/hout-2.jpg", fase: "Spanten staan", alt: "Houten spanten in de steigers" },
          { foto: "img/hout-3.jpg", fase: "Wanden dicht", alt: "De aanbouw met dichte wanden en dakbalken" },
          { foto: "img/hout-4.jpg", fase: "Klaar", alt: "Houten aanbouw met groen dak naast het bakstenen huis" }
        ]
      },
      {
        naam: "Van loods naar stadsappartement",
        tekst: "Een oude loods in het centrum. Alleen de fundering en de muren bleven staan. Nu is het een ruim, volledig geïsoleerd appartement.",
        plaats: "Arnhem",
        fotos: [
          { foto: "img/loods-1.jpg", fase: "Leeggehaald", alt: "Lege loods met puin op de vloer" },
          { foto: "img/loods-2.jpg", fase: "Klaar", alt: "Witte keuken in het nieuwe appartement" }
        ]
      },
      {
        naam: "Jarendertigwoning met aanbouw",
        tekst: "Helemaal gerenoveerd, met een aanbouw voor de keuken en eetkamer. Op zolder kwam een grote dakkapel, met twee slaapkamers en een badkamer.",
        fotos: [
          { foto: "img/jaren30-1.jpg", fase: "Begin", alt: "Achterkant van het huis met steiger en bouwmateriaal" },
          { foto: "img/jaren30-2.jpg", fase: "Gevel open", alt: "Open achtergevel met stutten en een stalen balk" },
          { foto: "img/jaren30-3.jpg", fase: "Klaar", alt: "Nieuwe witte pui met openslaande deuren" }
        ]
      },
      {
        naam: "Uitbouw met woonkeuken",
        tekst: "De oude aanbouw ging eraf. Daarvoor in de plaats kwam een uitbouw met een rij hoge ramen, waar nu een grote woonkeuken in zit.",
        fotos: [
          { foto: "img/keuken-1.jpg", fase: "Gesloopt", alt: "Achtergevel nadat de oude aanbouw is weggehaald" },
          { foto: "img/keuken-2.jpg", fase: "Vloer gestort", alt: "Nieuwe betonvloer achter het huis" },
          { foto: "img/keuken-3.jpg", fase: "Kozijnen erin", alt: "Uitbouw met witte houten kozijnen, nog zonder dakafwerking" },
          { foto: "img/keuken-4.jpg", fase: "Klaar", alt: "Woonkeuken met houten kasten, lange tafel en ramen rondom" }
        ]
      }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/ensuite.jpg", label: "Kamer en suite", alt: "Witte en-suitekasten met schuifdeuren en boekenplanken" },
      { foto: "img/balkon.jpg", label: "Houten balkonhek", alt: "Wit houten balkon met spijlen aan een bakstenen gevel" },
      { foto: "img/zolder.jpg", label: "Zolderkamer", alt: "Lichte zolderkamer met bureau en schuin dak" },
      { foto: "img/badkamer.jpg", label: "Badkamer", alt: "Badkamer met twee zwarte waskommen op een houten blad" },
      { foto: "img/haard.jpg", label: "Keuken met haard", alt: "Open keuken met een haard in de witte wand" }
    ]
  },

  diensten: {
    titel: "Waarvoor u ons kunt bellen",
    tekst: "Van een aanbouw tot een nieuw toilet. Ook loodgieterswerk, tegelwerk en stucwerk.",
    foto: "img/kozijnen.jpg", fotoPos: "40% 50%", fotoAlt: "Nieuwe kozijnen in de werkplaats van Lamers Bouw",
    items: [
      { naam: "Renovatie en verbouwing", kort: "Renovatie", tekst: "Een hele woning, of alleen de badkamer, keuken of zolder." },
      { naam: "Aanbouw", tekst: "Een grotere keuken of woonkamer, of een slaapkamer en badkamer op de begane grond." },
      { naam: "Dak en dakkapel", kort: "Dak of dakkapel", tekst: "Dakkapellen, dakramen, pannendaken, platte daken en isolatie. Ook lekkages." },
      { naam: "Kozijnen en maatwerk", kort: "Kozijnen", tekst: "In onze werkplaats in Arnhem maken we kozijnen, balkonhekken, en-suitekasten en lijstwerk." },
      { naam: "Aangepast wonen", tekst: "Drempels weg, beugels, een traplift of een complete aanbouw, zodat u thuis kunt blijven wonen." },
      { naam: "Onderhoud", tekst: "Voor woningen, bedrijfspanden en VvE's. Eenmalig of volgens een plan voor meerdere jaren." }
    ]
  },

  werkwijze: {
    titel: "Van eerste schets tot oplevering",
    tekst: "Alles wordt vastgelegd, zodat u niet voor verrassingen komt te staan.",
    foto: "img/tekening.jpg", fotoAlt: "Bouwtekening van een woning",
    stappen: [
      { naam: "Bezoek", tekst: "We komen bij u langs, bekijken de mogelijkheden en bespreken uw wensen." },
      { naam: "Schets", tekst: "U krijgt een eerste schets met een globale raming van de kosten." },
      { naam: "Ontwerp en offerte", tekst: "Het definitieve ontwerp, met een duidelijke offerte op papier." },
      { naam: "Bouw", tekst: "Vooraf lopen we het stappenplan met u door, zodat u zo min mogelijk overlast heeft." },
      { naam: "Oplevering", tekst: "We leveren het werk op en verzorgen ook de nazorg." }
    ]
  },

  over: {
    titel: "Al drie generaties aannemer in Arnhem",
    tekst: [
      "Bij Lamers Bouw heeft u één aanspreekpunt voor uw hele project. We werken met een hecht team van eigen mensen en met vaste onderaannemers.",
      "Tekeningen, berekeningen en de vergunning kunnen we ook verzorgen. Zo zit alles in één hand. Wilt u tijdens het werk iets veranderen, dan kijken we samen hoe dat kan.",
      "Lamers Bouw is aangesloten bij BouwGarant."
    ],
    foto: "img/kraan.jpg", fotoPos: "55% 50%", fotoAlt: "Kraan tilt houten spanten van een vrachtwagen bij avondlicht"
  },

  reviews: {
    titel: "Wat klanten op Google schrijven",
    items: [
      { tekst: "Niet de goedkoopste, maar komt afspraken na en geen verassingen achteraf. Net en goed werk conform planning afgeleverd en ook de kleine restpunten achteraf worden tijdig opgepakt.", naam: "Jeroen G." },
      { tekst: "Ik heb tijdje gewacht maar m’n badkamer wordt nu echt super mooi! Vaklui en fijne werklui.", naam: "Philip K." },
      { tekst: "De lijntjes zijn kort, krijgt meteen antwoord op al je vragen. Werken keihard, … denken heel erg met je mee.", naam: "Max W." },
      { tekst: "Korte lijnen en komt afspraken na. Levert goed werk en is niet te beroerd om nog een paar kleine dingen op te pakken.", naam: "Sjoerd" }
    ]
  },

  faq: [
    { v: "Regelt u ook de vergunning?", a: "Ja. We kunnen de tekeningen, de berekeningen en de hele aanvraag voor u verzorgen." },
    { v: "Kan ik tijdens het werk nog iets veranderen?", a: "Vaak wel. We zijn flexibel en passen veranderingen zo veel mogelijk in." },
    { v: "Is de offerte vrijblijvend?", a: "Ja. We komen bij u langs om de mogelijkheden te bekijken en daarna krijgt u een offerte op papier." },
    { v: "Maakt u kozijnen op maat?", a: "Ja, in onze eigen werkplaats. Ook ronde kozijnen zijn mogelijk. Kunststof en aluminium kunnen we leveren." }
  ],

  werkgebied: { titel: "Waar we werken", tekst: "In Arnhem en de regio daaromheen." },

  contact: {
    titel: "Vertel ons wat u wilt verbouwen",
    tekst: "Een paar zinnen is genoeg. Bellen mag natuurlijk ook.",
    belofte: "De offerte is vrijblijvend."
  }
};

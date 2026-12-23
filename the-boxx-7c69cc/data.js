// The Boxx, Noordwijk. Bron: theboxx.nl en Google-profiel (23-12-2026). Alleen eigen foto's.
window.SITE = {
  naam: "The Boxx",
  vak: "Bouwbedrijf",
  plaats: "Noordwijk",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoHoogte: 62,
  kleuren: { accent: "#ec9436", brand: "#232123" },
  telefoon: "071 751 06 06",
  telBel: "+31717510606",
  email: "info@theboxx.nl",
  adres: ["Trompstraat 2", "2202 KP Noordwijk"],
  voetTekst: "Nieuwbouw, renovatie en onderhoud. Bouwen met passie.",
  google: { score: "4,6", aantal: 18 },

  hero: {
    titel: "Van ontwerp tot afwerking in één hand",
    tekst: "The Boxx is een bouwbedrijf voor nieuwbouw, renovatie en onderhoud. Wij denken en ontwerpen met u mee, regelen de vakmensen en blijven uw aanspreekpunt.",
    foto: "img/hero.jpg", fotoPos: "50% 38%", fotoPosMobiel: "0% 40%",
    fotoAlt: "Zwarte bus van The Boxx bij een loods, met een hoogwerker aan de dakrand",
    foto2: "img/stucwerk.jpg", foto2Pos: "50% 30%", foto2Alt: "Twee vakmensen op ladders werken aan plafond en muur",
    project: { label: "Dakwerk aan een loods", sub: "met de hoogwerker" },
    punten: ["Eén aanspreekpunt", "Sterk team van zzp'ers", "Sinds 2010"]
  },

  projecten: {
    titel: "Werk van The Boxx",
    tekst: "Van een winkel die helemaal opnieuw is ontworpen tot werk op grote hoogte.",
    items: [
      {
        naam: "Oerbakker de Witt",
        tekst: "De bakker vroeg ons om een gietvloer. Het werd een heel nieuwe winkel. Wij maakten het ontwerp, met oranje en hout, en zetten de bakkerij in het zicht. Bakker Willem staat nu in de winkel te bakken. Ook het nieuwe logo komt van ons.",
        feiten: [{ label: "Gedaan", tekst: "Ontwerp, vloer, inrichting en logo" }],
        fotos: [
          { foto: "img/bakkerij-oven.jpg", fase: "De oven", alt: "Oven in de winkel met daarnaast de wand met het woord Oer" },
          { foto: "img/bakkerij-toonbank.jpg", fase: "De toonbank", alt: "Toonbank met gebak en een houten meubel met brood" },
          { foto: "img/bakkerij-winkel.jpg", fase: "De winkel", pos: "50% 45%", alt: "Bakkerswinkel met oranje wand, houten schappen vol brood en zwarte hanglampen" }
        ]
      },
      {
        naam: "Dakwerk aan een loods",
        tekst: "Een grote loods tussen de velden. Met de hoogwerker komen we overal bij.",
        fotos: [
          { foto: "img/loods-binnen.jpg", fase: "Van binnen", pos: "50% 30%", alt: "Loods van binnen, met lichtplaten in het dak en een hoogwerker" },
          { foto: "img/loods-buiten.jpg", fase: "Van buiten", pos: "50% 60%", alt: "Loods met een hoogwerker boven de nok" }
        ]
      },
      {
        naam: "Pannendak met zinkwerk",
        tekst: "Donkere pannen, met zink langs de randen. Het zink- en loodwerk nemen we zo nodig meteen mee.",
        fotos: [
          { foto: "img/zinkwerk.jpg", fase: "Het zinkwerk", alt: "Rand van zink langs donkere dakpannen" },
          { foto: "img/pannendak.jpg", fase: "Het dak", alt: "Pannendak met steiger en de vlag van The Boxx, uitzicht over de daken" }
        ]
      }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/plat-dak.jpg", label: "Plat dak", alt: "Groot plat dak met zwarte dakbedekking en witte opstaande rand" },
      { foto: "img/toilet.jpg", label: "Toilet met gladde wanden", alt: "Zwevend toilet tegen een grijze naadloze wand" },
      { foto: "img/horeca.jpg", label: "Horeca", alt: "Zaak met een bar van baksteen en houten blad" },
      { foto: "img/woonkamer-klaar.jpg", label: "Woonkamer", alt: "Lichte woonkamer met houten vloer en blauwe bank" },
      { foto: "img/tegelwerk.jpg", label: "Aan het werk in huis", alt: "Vakman geknield aan het werk bij een houten kast en groene tegels" }
    ]
  },

  diensten: {
    titel: "Waarvoor u bij ons terechtkunt",
    tekst: "Een klus die al lang blijft liggen of juist iets heel anders dan anderen: van klein tot groot.",
    foto: "img/woonkamer.jpg", fotoPos: "50% 62%", fotoAlt: "Woonkamer tijdens de verbouwing, vloer afgedekt en gereedschap klaar",
    items: [
      { naam: "Aanbouw en uitbouw", kort: "Aanbouw", tekst: "Meer ruimte aan uw huis, met het metsel- en voegwerk erbij." },
      { naam: "Renovatie en onderhoud", kort: "Renovatie", tekst: "Van een los kozijn tot een hele woning. Ook loodgieterswerk en elektra." },
      { naam: "Dak en dakkapel", kort: "Dak of dakkapel", tekst: "Pannendaken en platte daken in bitumen, kunststof of EPDM. Ook isolatie en groene daken." },
      { naam: "Keuken en badkamer", tekst: "Wij leveren en plaatsen uw nieuwe keuken of badkamer." },
      { naam: "Stuc- en schilderwerk", tekst: "Stucen, sauzen, schilderen en spuitwerk, zodat alles netjes is afgewerkt." },
      { naam: "Ontwerp en tekeningen", kort: "Ontwerp", tekst: "3D-tekeningen, werktekeningen en interieuradvies. Ook de aanvraag van de vergunning." }
    ]
  },

  werkwijze: {
    titel: "Samen werken aan een totaalplan",
    tekst: "U bedenkt en ontwerpt met ons mee. Wij houden het overzicht.",
    foto: "img/tekening.jpg", fotoPos: "50% 60%", fotoAlt: "Bouwtekeningen van een woning op tafel",
    stappen: [
      { naam: "Uw idee", tekst: "U vertelt wat u wilt. Wij denken mee over wat kan en wat bij u past." },
      { naam: "Ontwerp", tekst: "We werken het plan uit in tekeningen en vragen zo nodig de vergunning aan." },
      { naam: "Vakmensen", tekst: "Voor elk onderdeel zetten we de juiste vakman in. U betaalt alleen voor de mensen die u nodig heeft." },
      { naam: "Uitvoering", tekst: "Wij sturen het werk aan, tot en met de afwerking. U heeft één aanspreekpunt." }
    ]
  },

  over: {
    titel: "Een team waarin ieder zijn vak kent",
    tekst: [
      "The Boxx zit in Noordwijk en bestaat sinds 2010. We werken met een sterk team van zzp'ers, die allemaal hun eigen specialiteit hebben.",
      "Zo hoeft u niet zelf te zoeken naar een metselaar, stukadoor en loodgieter. Wij houden alles in de hand en u belt met ons."
    ],
    foto: "img/team.jpg", fotoPos: "45% 50%", fotoAlt: "Twee vakmensen van The Boxx zagen een plaat op maat"
  },

  reviews: {
    titel: "Wat klanten op Google schrijven",
    items: [
      { tekst: "Daarna regelde ze alles: échte vakmensen, de superstrakke planning, het binnenlaten van de mensen vroeg in de ochtend, het aansturen en het controleren van het werk. … Ze heeft mij volledig ontzorgd tijdens deze verbouwing.", naam: "Yvette V." },
      { tekst: "De offerte was helder uitgesplitst en transparant. Het werk begon en verliep volgens planning. … Het dak en de dakkapellen zien er weer strak uit!", naam: "Jeroen" },
      { tekst: "Supergoede aannemer. Aardig, op tijd, professioneel. Echt enorme aanrader. Mijn nieuwe keuken kan zo in een woonblad.", naam: "Tica P." },
      { tekst: "Bijzonder prettige samenwerking. Afspraken werden altijd nagekomen. Grote klasse!", naam: "John H." }
    ]
  },

  faq: [
    { v: "Doet u ook kleine klussen?", a: "Ja, van klein tot groot. Ook een klus die thuis al een tijd blijft liggen." },
    { v: "Kunt u het ontwerp maken?", a: "Ja. We maken 3D-tekeningen en werktekeningen en geven advies over het interieur. U ontwerpt zelf met ons mee." },
    { v: "Regelt u de vergunning?", a: "Ja, we kunnen de aanvraag voor u doen, bijvoorbeeld voor een dakkapel." },
    { v: "Werkt u ook voor winkels en horeca?", a: "Ja. Voor Oerbakker de Witt maakten we bijvoorbeeld het ontwerp én de nieuwe winkel." }
  ],

  contact: {
    titel: "Vertel ons wat u wilt verbouwen",
    tekst: "Een paar zinnen is genoeg. Bellen mag natuurlijk ook.",
    voorbeeld: "Bijvoorbeeld: nieuwe badkamer en het plafond opnieuw stucen"
  }
};

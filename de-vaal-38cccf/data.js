// Schildersbedrijf E. de Vaal B.V. (Amersfoort). Bron: devaal.nl (10-12-2026) + Google (4,3 uit 86).
// Google-score bewust NIET getoond (4,3; sjabloon toont 5 volle sterren). Reviews letterlijk van Google (5 sterren, ingekort met …).
// Geen 06/WhatsApp op site -> e-mail-lead, whatsapp:false, telBel vaste nummer. Geen voornaam op site.
// Foto's: alleen eigen foto's van hun site (lage resolutie, max ~960px). "Schilder.jpg" (man met kwast) en behangfoto's niet gebruikt: ogen als stock.
window.SITE = {
  naam: "Schildersbedrijf De Vaal",
  kortNaam: "De Vaal",
  plaats: "Amersfoort",
  titelExtra: "Schilder, glaszetter en verfwinkel in Amersfoort",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#1b4a32", accent: "#7fae5b" },
  telefoon: "033 472 0595",
  telBel: "+31334720595",
  whatsapp: false,
  email: "schildersbedrijf@devaal.nl",
  adres: ["Nijverheidsweg-Noord 64", "3812 PM Amersfoort"],
  navCta: "Offerte",
  voetTekst: "Familiebedrijf sinds 1903. Binnen- en buitenschilderwerk, behang, glas en houtrotreparatie, met een eigen verfwinkel in Amersfoort.",

  hero: {
    regels: ["Schilderwerk", "met vakmanschap", "sinds 1903."],
    tekst: "Familiebedrijf uit Amersfoort voor onderhoud, renovatie en nieuwbouw. Schilders, glaszetters en een eigen verfwinkel onder één dak.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Schilders van De Vaal op een hoogwerker bij een appartementencomplex",
    badge: "Familiebedrijf sinds 1903",
    punten: ["Eigen hoogwerkers en steigers", "Erkend glaszetter", "Eigen verfwinkel met kleuradvies"],
    donker: true
  },

  marquee: ["Buitenschilderwerk", "Binnenschilderwerk", "Behangen", "VvE-onderhoud", "Houtrotreparatie", "Dubbele beglazing", "Glaszetten", "Glashandel", "Verfwinkel en kleuradvies"],

  intro: {
    kicker: "Over De Vaal",
    tekst: "Wat in 1903 begon als huisschilder en decorateur op de Kamp in Amersfoort, is uitgegroeid tot een schildersbedrijf met eigen schilders, glaszetters en een verfwinkel. Voor woonhuizen, VvE's, scholen, kantoren en monumenten.",
    stats: [
      { getal: "1903", label: "Opgericht in Amersfoort" },
      { getal: "100+", tel: 100, label: "Jaar ervaring in het vak" },
      { getal: "Eigen", label: "Hoogwerkers, steigers en spuitapparatuur" },
      { getal: "1", tel: 1, label: "Adres voor verf, glas en schilderwerk" }
    ]
  },

  keurmerken: [
    { naam: "Erkend glaszetter", sub: "Glas zetten, leveren en adviseren" },
    { naam: "Topmerken verf", sub: "Sikkens, Sigma, Wijzonol, Farrow & Ball, Little Greene, Hermadix" }
  ],
  keurmerkenTitel: "Vakmanschap en topmerken",

  diensten: {
    titel: "Alles voor uw pand, uit één hand",
    tekst: "Van een voordeur tot een appartementencomplex. U krijgt een overzichtelijke offerte op maat.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/buiten.jpg", pos: "50% 60%", tekst: "Houten delen beschermd tegen zon en regen, zodat er geen achterstallig onderhoud ontstaat. Voor woonhuizen, kantoren, scholen en monumenten.",
        punten: ["Kozijnen, deuren en gevels", "Gemiddeld eens per vijf jaar", "Ook kerken en overheidsgebouwen"] },
      { naam: "Binnenschilderwerk", foto: "img/binnen.jpg", pos: "50% 55%", tekst: "Schilderwerk bepaalt de sfeer in huis en beschermt hout en muren. Met topmerken verf en kleuradvies uit onze eigen winkel.",
        punten: ["Muren, plafonds en kozijnen", "Verf, latex en glasweefsel", "Kleuradvies in de winkel"] },
      { naam: "VvE en zakelijk", foto: "img/vve.jpg", pos: "50% 50%", tekst: "Ruime ervaring met het onderhoud van appartementencomplexen, voor VvE's, vastgoedbeheerders, verhuurders en woningstichtingen.",
        punten: ["Planmatig onderhoud", "Met eigen hoogwerkers", "Vaste uitvoerder als aanspreekpunt"] },
      { naam: "Houtrotreparatie", foto: "img/houtrot.jpg", pos: "50% 50%", tekst: "We pakken eerst de oorzaak aan en kiezen dan de juiste methode: repareren of vervangen, afhankelijk van de ernst.",
        punten: ["Oorzaak en oplossing in kaart", "Repareren of vervangen", "Daarna goed beschermd"] },
      { naam: "Glaszetten", foto: "img/glas.jpg", pos: "50% 40%", tekst: "Als erkend glaszetter plaatsen we uw nieuwe glas en adviseren we welke glassoort het best past, ook over subsidieregelingen.",
        punten: ["Dubbele beglazing", "Brandvertragend en figuurglas", "Advies vooraf"] },
      { naam: "Glashandel", foto: "img/glashandel.jpg", pos: "50% 50%", tekst: "Snel een ruit vervangen? Enkelglas snijden we in de winkel direct op maat. Ook hardglazen deuren, spiegels en geslepen glas.",
        punten: ["Direct op maat gesneden", "Hardglazen deuren", "Spiegels en geslepen glas"] }
    ],
    meer: [
      { naam: "Behangen", tekst: "Behang is terug, als accent of als basis. Van glasweefsel tot een full-size poster: behangen is een vak apart." },
      { naam: "Verfwinkel", tekst: "De Vaal Voor Verf: alle topmerken, mengrobots en kleurenscanners voor precies de kleur die u zoekt." },
      { naam: "Onderhoud", tekst: "Met de juiste materialen gaat uw schilderwerk, behang en glas zo lang mogelijk mee." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Van hotel tot monument",
    tekst: "Hotels, woonhuizen, appartementencomplexen en monumenten: elk project krijgt dezelfde zorg.",
    items: [
      { foto: "img/hotel.jpg", label: "Hotel", sub: "Buitenschilderwerk met hoogwerker", pos: "50% 50%" },
      { foto: "img/monument.jpg", label: "Monument", sub: "Ornamenten en lijstwerk", pos: "50% 35%" },
      { foto: "img/hero.jpg", label: "Appartementencomplex", sub: "VvE-onderhoud", pos: "60% 50%" },
      { foto: "img/buiten.jpg", label: "Woonhuis", sub: "Buitenschilderwerk", pos: "50% 60%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Inzicht vooraf en duidelijke afspraken over de planning.",
    foto: "img/band.jpg", fotoPos: "50% 40%", fotoAlt: "Schilder van De Vaal op een hoogwerker bij een hotel",
    stappen: [
      { naam: "Opname en advies", tekst: "We bekijken de staat van uw pand, de bereikbaarheid en uw wensen voor materiaal en kleur." },
      { naam: "Offerte op maat", tekst: "Een gedegen calculatie, overzichtelijk opgebouwd, zodat u de juiste keuzes kunt maken." },
      { naam: "Planning", tekst: "We stemmen een duidelijke tijdlijn met u af, voor een gestroomlijnd proces." },
      { naam: "Uitvoering", tekst: "Een uitvoerder houdt toezicht op het werk en is uw vaste aanspreekpunt." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wat een top winkel: mooie merken, geweldig eerlijk advies, denkt echt mee en flexibel in de service. Dit is precies waarom je naar een expert gaat en niet naar de Gamma.", naam: "Katinka K." },
      { tekst: "Prima bedrijf met veel kennis. Vlakglas wordt nog gewoon direct voor je gesneden. Ook op het gebied van verf topkwaliteit. Goede vakkennis, zeer behulpzaam en vriendelijk. Top.", naam: "Gert v.d. K." },
      { tekst: "Uitstekende service, deskundigheid en oprechte klantvriendelijkheid! … Wat mij vooral positief verraste, was de moeite die werd genomen om toch een passende oplossing te vinden.", naam: "Jos H." }
    ]
  },

  over: {
    kicker: "Sinds 1903", navNaam: "Over ons",
    titel: "Een familiebedrijf met geschiedenis",
    rol: "Schildersbedrijf E. de Vaal B.V., Amersfoort",
    tekst: [
      "De Vaal begon in december 1903 op de Kampstraat, de huidige Kamp, in Amersfoort als huisschilder en decorateur. Inmiddels werken er schilders, glaszetters en een team in de eigen winkel.",
      "Onze klanten zijn particulieren, VvE's, vastgoedbeheerders, woningstichtingen en overheden, zoals gemeentes en monumentenzorg. Met eigen hoogwerkers, steigers en spuitapparatuur werken we kwalitatief en concurrerend."
    ],
    foto: "img/pand.jpg", fotoPos: "50% 40%", fotoAlt: "Historische foto van een oud pand in Amersfoort",
    knop: "Mail De Vaal"
  },

  faq: [
    { v: "Wanneer is mijn buitenschilderwerk aan de beurt?", a: "Gemiddeld eens per vijf jaar. Gevels op het zuiden en westen eerder dan op het noorden en oosten. Ziet u blaasjes of scheurtjes, vooral op vensterbanken, dan is het tijd." },
    { v: "Wat kost schilderwerk?", a: "Dat is altijd maatwerk: het hangt af van de materialen, de staat van uw pand, de bereikbaarheid en de uren. U krijgt een overzichtelijke offerte op maat." },
    { v: "Kan ik ook langskomen voor verf of glas?", a: "Ja, in de winkel aan de Nijverheidsweg-Noord 64. Maandag tot en met vrijdag 08:00 – 17:30 en zaterdag 08:30 – 17:00." },
    { v: "Werken jullie ook voor VvE's?", a: "Ja. Voor het buitenschilderwerk van een appartement is toestemming van de VvE nodig. Voor een heel complex maken we graag een offerte." }
  ],

  band: {
    foto: "img/binnen.jpg", fotoPos: "50% 55%",
    titel: "Toe aan een frisse schilderbeurt?",
    tekst: "Bel of mail ons. We maken een offerte op maat voor uw pand."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen snel contact met u op, of bel direct.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Behangen", "VvE of zakelijk", "Houtrotreparatie", "Glas"],
    voorbeeld: "Bijvoorbeeld: kozijnen en voordeur van een jaren-30-woning, buitenkant"
  }
};

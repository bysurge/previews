// HBM Dakbedekking (Barendrecht). Bron: hbmdakbedekking.nl (10-12) + Google (4,6 / 35). Zie content.md.
// Insteek "vindbaar": duidelijke diensten, werkgebied en veelgestelde vragen in hun eigen woorden.
// Geen 06 op de site: whatsapp uit, vast nummer. Jaartallen op hun site spreken elkaar tegen (1947/1948, 75/77/79 jaar):
// alleen "bijna 80 jaar" (hun eigen woorden) en de historie uit de over-pagina gebruikt.
window.SITE = {
  naam: "HBM Dakbedekking",
  kortNaam: "HBM Dakbedekking",
  plaats: "Barendrecht",
  vak: "Dakdekker",
  titelExtra: "Platte en licht hellende daken in Barendrecht en de regio Rijnmond",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoHoogte: 40,
  kleuren: { brand: "#22262d", accent: "#e8661c", ink: "#16191e" },
  telefoon: "0180 - 619 000",
  telBel: "+31180619000",
  whatsapp: false,
  email: "info@hbmdakbedekking.nl",
  adres: ["Oosteinde 4A", "2991 LG Barendrecht"],
  google: { score: "4,6", aantal: 35 },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Familiebedrijf uit Barendrecht, al bijna 80 jaar specialist in platte en licht hellende daken. Erkend Dakmerk-bedrijf en IKO Premium Partner.",

  hero: {
    regels: ["Platte daken", "in vertrouwde", "handen."],
    tekst: "Al bijna 80 jaar een familiebedrijf in Barendrecht. Onderhoud, renovatie en nieuwbouw van platte en licht hellende daken, voor particulier en zakelijk.",
    foto: "img/hero.jpg", fotoPos: "72% 55%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Dronefoto van een groen dak op een bedrijfspand",
    donker: true,
    punten: ["10 jaar Dakmerk-garantie", "IKO Premium Partner", "Eerlijk en gratis advies"]
  },

  spoed: {
    titel: "Lekkage?",
    tekst: "Bij een calamiteit zijn we er vaak nog dezelfde dag. Bel op werkdagen van 7.00 tot 17.30 uur.",
    knop: "Bel 0180 - 619 000"
  },

  marquee: ["Bitumen dakbedekking", "Kunststof dakbedekking", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Groendaken", "Zonnepanelen op het dak", "Nieuwbouw", "Valbeveiliging"],

  intro: {
    kicker: "Dakdekker in Barendrecht",
    tekst: "Of u nu een lekkage heeft of een nieuw waterdicht dak wilt: u krijgt altijd een eerlijk advies. Want een eerlijk advies duurt het langst. Heeft u al offertes van anderen? Dan helpen we u ze eerlijk te vergelijken.",
    stats: [
      { getal: "25", tel: 25, label: "Specialisten in dienst" },
      { getal: "421", tel: 421, label: "Projecten opgeleverd in 2024" },
      { getal: "10 jaar", label: "Verzekerde Dakmerk-garantie" },
      { getal: "4,6", label: "Gemiddeld op Google" }
    ]
  },

  keurmerkenTitel: "Erkend en opgeleid",
  keurmerken: [
    { naam: "Dakmerk", sub: "Erkend kwaliteitskeurmerk" },
    { naam: "IKO", sub: "Premium Partner" },
    { naam: "Tectum", sub: "Onze dakdekkers worden hier opgeleid" }
  ],

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Voor particulieren, bedrijven, VvE's, woningcorporaties, scholen en gemeenten. Bitumen, kunststof, groendaken en zonnepanelen.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Uw dak in één keer weer jaren waterdicht. Vaak met extra isolatie en duurzame dakbedekking van IKO, met 10 jaar Dakmerk-garantie.",
        punten: ["Bitumen en kunststof", "Extra isolatie mogelijk", "10 jaar verzekerde garantie"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 55%",
        tekst: "Met een onderhoudsabonnement komen we 1 of 2 keer per jaar langs. We maken het dak en de afvoeren schoon, controleren de dakbedekking en doen kleine reparaties direct.",
        punten: ["Flexibel contract", "Elk jaar opzegbaar", "Kleine reparaties direct"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "We controleren uw dak op meerdere punten. Daarna krijgt u een uitgebreid inspectierapport met de conditie van het dak en onze aanbevelingen.",
        punten: ["Uitgebreid rapport", "Eerlijk advies", "Herstel desgewenst direct"] },
      { naam: "Groendaken en zonnepanelen", foto: "img/groendak.jpg", pos: "50% 50%",
        tekst: "Een vegetatiedak houdt regenwater vast en geeft uw pand een groene uitstraling. Ook zonnepanelen passen we goed in op uw dak.",
        punten: ["Sedum- en vegetatiedaken", "A-kwaliteit zonnepanelen", "Advies over de constructie"] }
    ],
    meer: [
      { naam: "Nieuwbouw", tekst: "We denken vanaf het begin mee over isolatie, afschot en de juiste dakbedekking, op hout of beton." },
      { naam: "Lekkage", tekst: "We zoeken de oorzaak, leggen uit wat er nodig is en maken uw dak duurzaam waterdicht." },
      { naam: "Valbeveiliging", tekst: "Een permanent systeem om uw dak veilig te betreden en te belopen." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken in de regio",
    tekst: "Een greep uit ons werk, van VvE tot bedrijfshal.",
    items: [
      { foto: "img/p1.jpg", label: "Witte dakbedekking met zonnepanelen", sub: "Bedrijfspand", pos: "50% 55%" },
      { foto: "img/p2.jpg", label: "Vegetatiedak", sub: "Groen dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Bedrijfspanden aan het water", sub: "Platte daken", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Appartementen met zonnepanelen", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Clubgebouw rugbyclub Sparta", sub: "Capelle aan den IJssel", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "10 jaar verzekerde Dakmerk-garantie",
    tekst: "Als erkend Dakmerk-bedrijf werken we volgens strikte kwaliteitsrichtlijnen. Ieder werk wordt gecontroleerd. Goedgekeurde daken krijgen een garantiecertificaat: 10 jaar garantie op waterdichtheid, ook als het dakbedekkingsbedrijf onverhoopt in gebreke blijft. Dan neemt het Dakmerk Waarborgfonds het over.",
    lijst: {
      titel: "Dit krijgt u altijd",
      punten: ["Goede service", "Kwaliteit", "Eerlijk advies", "Snelle offerte", "Ervaren specialisten", "Compleet dakadvies"]
    },
    merken: ["IKO", "Dakmerk"],
    merkenTekst: "Wij werken met"
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "John kwam netjes op tijd, gaf goed advies en nog geen week later werd de dakbedekking vervangen. De jongens … gaven duidelijke uitleg wat ze gingen doen en hebben alles keurig achtergelaten.", naam: "Joyce M." },
      { tekst: "Professioneel bedrijf, wat zijn afspraken nakomt. Reparatie is keurig netjes en goed uitgevoerd.", naam: "Wilbert B." },
      { tekst: "Bij deze willen we jullie nog bedanken voor het voorspoedige verloop van onze dakrenovatie in Rotterdam. We zijn erg tevreden over het eindresultaat! Complimenten voor de dakwerkers.", naam: "H. Scheepers, VvE in Rotterdam" },
      { tekst: "Perfecte service van HBM, welke jaarlijks ook het onderhoud doet van ons kantoorpand. Wij zijn er blij mee.", naam: "R. van Grevenbroek" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een familiebedrijf sinds de jaren veertig",
    rol: "Nick van Loenen en Richard Hoving, directie",
    tekst: [
      "HBM Dakbedekking werd opgericht door de heer Broekhuizen en zit sinds 1981 aan het Oosteinde in Barendrecht. In 1989 namen Aad van Loenen en Albert Hoving het over; zij stonden ook aan de wieg van Dakmerk.",
      "Inmiddels leiden hun zoons het bedrijf. Richard begon in 1988 als dakdekker en bewaakt als technisch directeur de kwaliteit op de daken. Nick adviseert klanten en is commercieel directeur.",
      "Onze dakdekkers worden continu opgeleid door Tectum, en veilig werken op hoogte heeft bij ons altijd voorrang."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Het team van HBM Dakbedekking met de bussen voor het bedrijfspand",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Barendrecht en de regio Rijnmond",
    tekst: "Vanuit Barendrecht komen we graag naar u toe. Ook grotere projecten elders pakken we op.",
    plaatsen: ["Barendrecht", "Ridderkerk", "Rotterdam", "Zwijndrecht", "Hendrik-Ido-Ambacht", "Dordrecht", "Rhoon"]
  },

  faq: [
    { v: "Wat voor garantie krijg ik op een nieuw dak?", a: "Op een nieuw dak geven we 10 jaar Dakmerk-garantie. Mochten wij de garantie onverhoopt niet meer kunnen nakomen, dan neemt het Dakmerk Waarborgfonds die over." },
    { v: "Werken jullie voor particulieren of voor bedrijven?", a: "Allebei. We werken voor particulieren, bedrijven en overheden, zoals VvE's, woningcorporaties, zorginstellingen, scholen en gemeenten." },
    { v: "Hoe snel zijn jullie er bij lekkage?", a: "Bij een calamiteit kunnen we vaak nog dezelfde dag langskomen. We vertellen u wat de oorzaak is en wat er nodig is voor een duurzaam waterdicht dak." },
    { v: "Kunnen jullie mijn offertes vergelijken?", a: "Ja. Heeft u meerdere offertes ontvangen, dan helpen we u ze eerlijk te vergelijken." },
    { v: "Hoe werkt een onderhoudsabonnement?", a: "We komen 1 of 2 keer per jaar langs, maken dak en afvoeren schoon en controleren de dakbedekking. Het contract is afgestemd op uw wensen en elk jaar opzegbaar." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Wilt u ook een duurzaam dak?",
    tekst: "Vraag een vrijblijvend advies of offerte aan. We komen graag kijken."
  },

  contact: {
    titel: "Vraag een offerte of advies aan",
    tekst: "Vertel kort wat er speelt. We nemen snel contact met u op. Bellen kan op werkdagen van 7.00 tot 17.30 uur.",
    onderwerpen: ["Offerte", "Lekkage", "Dakinspectie", "Onderhoudsabonnement", "Dakrenovatie", "Groendak of zonnepanelen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de aanbouw lekt bij harde regen",
    belofte: "We nemen snel contact met u op."
  }
};

// ALCO Landgraaf BV / Alco Dakdekkersbedrijf (Landgraaf). Bron: alcodakdekkersbedrijf.nl (10-12) + Google (4,6 / 131). Zie content.md.
// Vindbaar-lead: nieuwe site, maar hero leeg zonder JS. Geen 06/WhatsApp: whatsapp uit, vast nummer bellen.
// Geen voornaam op hun site -> bedrijfsnaam + "jullie". Alleen eigen foto's van hun site.
window.SITE = {
  naam: "ALCO Dakdekkersbedrijf",
  kortNaam: "ALCO",
  plaats: "Landgraaf",
  vak: "Dakdekker",
  titelExtra: "Dakspecialist in Zuid-Limburg sinds 1993",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#123a5c", accent: "#2b8ac6", ink: "#0f2232" },
  telefoon: "045 532 5524",
  telBel: "+31455325524",
  whatsapp: false,
  email: "info@alcodakdekkersbedrijf.nl",
  adres: ["Havikweg 12", "6374 AZ Landgraaf"],
  google: { score: "4,6", aantal: "131" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  voetTekst: "Dakdekker uit Landgraaf, al meer dan 30 jaar op daken in heel Zuid-Limburg. Platte daken, pannendaken, dakkapellen, dakramen, zonnepanelen en bijzonder vakwerk.",

  hero: {
    regels: ["Vakmanschap", "op hoogte, in heel", "Zuid-Limburg."],
    tekst: "Al meer dan 30 jaar verzorgen we dakwerk voor woningen, bedrijfspanden en bijzondere projecten. Van een kleine lekkage tot een compleet nieuw dak.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "40% 50%",
    fotoAlt: "Project van ALCO bij GaiaZOO",
    donker: true,
    badge: "Sinds 1993",
    punten: ["Ruim 30 jaar ervaring", "Eigen hoogwerker", "Duidelijke tarieven vooraf"]
  },

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bel ons direct, of vraag online een reparatie aan. We nemen zo snel mogelijk contact met u op."
  },

  marquee: ["Platte daken", "Bitumen", "EPDM en PVC", "Pannendaken", "Dakkapellen", "Dakramen", "Zonnepanelen", "Zinkwerk", "Koper", "Groendaken", "Monumenten", "Bedrijfspanden"],

  intro: {
    kicker: "Dakdekker in Landgraaf",
    tekst: "Wat in 1993 begon als een klein bedrijf aan de Heerlenseweg, is uitgegroeid tot een ervaren dakspecialist voor heel Zuid-Limburg. Met dezelfde mentaliteit: kwalitatief werk, duidelijke afspraken en een dak dat jaren meegaat.",
    stats: [
      { getal: "1993", label: "Opgericht in Landgraaf" },
      { getal: "30+", label: "Jaar op daken in Zuid-Limburg" },
      { getal: "4,6", label: "Op Google, uit 131 reviews" },
      { getal: "Eigen", label: "Hoogwerker voor hoge projecten" }
    ]
  },

  diensten: {
    titel: "Alles voor een goed en betrouwbaar dak",
    tekst: "Van een nieuw dak tot onderhoud en reparatie. Voor particulieren, bedrijven, VvE's en vastgoedbeheerders.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 50%",
        tekst: "Nieuwe dakbedekking, renovatie en onderhoud voor woningen, aanbouwen en bedrijfspanden. We adviseren welke dakbedekking het best bij uw dak past.",
        punten: ["Bitumen", "Kunststof (EPDM en PVC)", "Onderhoud en reparatie"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 55%",
        tekst: "Een pannendak dat tegen een stootje kan. We plaatsen nieuwe pannendaken, vervangen beschadigde pannen en herstellen storm- en lekkageschade.",
        punten: ["Nieuwe pannendaken", "Dakpannen vervangen", "Reparatie na schade"] },
      { naam: "Dakkapellen", foto: "img/dakkapel.jpg", pos: "50% 50%",
        tekst: "Meer ruimte en licht op de bovenverdieping. Maatwerk dat technisch goed aansluit op uw dak en netjes wordt afgewerkt.",
        punten: ["Plaatsing en verwijdering", "Maatwerk en advies", "Afwerking in meerdere materialen"] },
      { naam: "Dakramen", foto: "img/dakraam.jpg", pos: "50% 50%",
        tekst: "Meer daglicht en ventilatie op zolder. We plaatsen nieuwe dakramen en vervangen oude, met een waterdichte aansluiting op het dak.",
        punten: ["Dakraam plaatsen", "Dakraam vervangen", "Waterdichte afwerking"] },
      { naam: "Zonnepanelen", foto: "img/zon.jpg", pos: "50% 50%",
        tekst: "Als dakdekker kijken we eerst naar de staat van uw dak, en monteren de panelen daarna veilig en netjes. Op pannendaken, platte daken en bedrijfspanden.",
        punten: ["Eerst de dakbedekking checken", "Veilige montage", "Nette afwerking"] },
      { naam: "Bijzonder vakwerk", foto: "img/bijzonder.jpg", pos: "50% 45%",
        tekst: "Koper, zink, een groendak of een bijzondere dakvorm: bij maatwerk zit het verschil in de details. Zoals bij onze daken voor GaiaZOO.",
        punten: ["Koper en zink", "Groendaken", "Monumenten"] }
    ],
    meer: [
      { naam: "Dakinspectie", tekst: "Schriftelijke rapportage, NEN 2767-keuring of periodieke inspectie op locatie." },
      { naam: "Bedrijfspanden en scholen", tekst: "Dakwerk en periodiek onderhoud voor bedrijven, scholen en VvE's." },
      { naam: "Trespa en zinkwerk", tekst: "Dakgoten, boeidelen en gevelafwerking, netjes geïntegreerd." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Project in de kijker",
    titel: "Van woonhuis tot GaiaZOO",
    tekst: "Een selectie van ons recente werk in Zuid-Limburg.",
    items: [
      { foto: "img/p1.jpg", label: "Koperen spits en zinkwerk", sub: "GaiaZOO", pos: "50% 45%" },
      { foto: "img/p2.jpg", label: "Dakonderhoud voor een school", sub: "Onderhoud scholen", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Strak zinkwerk op een dakopbouw", sub: "Zink", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Leien dak op een overkapping", sub: "Bijzonder vakwerk", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Groendak", sub: "Platte daken", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "We bekijken de situatie, geven duidelijk advies en zorgen voor een vakkundige uitvoering.",
    stappen: [
      { naam: "Aanvraag", tekst: "Vraag een offerte of reparatie aan via het formulier, of bel ons." },
      { naam: "Bekijken en advies", tekst: "We komen kijken, bespreken de mogelijkheden en adviseren welke aanpak en materialen het best passen." },
      { naam: "Duidelijke offerte", tekst: "U weet vooraf waar u aan toe bent. Ook onze reparatietarieven staan gewoon online." },
      { naam: "Vakkundige uitvoering", tekst: "Onze vakmensen werken netjes en daadkrachtig, tot en met de laatste afwerking." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Tussen alle cowboys in dakdekkerland is het fijn om te zien dat er toch een bedrijf is dat wél afspraken nakomt, op tijd komt, vakwerk levert en eerlijk advies geeft en dat tegen een heel faire prijs.", naam: "Peter S." },
      { tekst: "Begin 2023 heeft ALCO bij ons een bijna 50 jaar oud dak (huis + aanbouw) geheel vervangen en voorzien van een goede isolatielaag. Het resultaat mag er zijn. … Niets dan lof voor ALCO! Een echte aanrader!", naam: "Patrick H." },
      { tekst: "Van oud naar een nieuw dak. Ik ben zeer tevreden met jullie geleverde werk. Alles conform afspraak, en geen extra kosten voor het meerwerk aan de schoorsteen.", naam: "Frans V." }
    ]
  },

  over: {
    kicker: "Over ALCO", navNaam: "Over ons",
    titel: "Al meer dan 30 jaar op daken in Zuid-Limburg",
    rol: "ALCO Landgraaf BV, Havikweg 12",
    tekst: [
      "In 1993 opende ALCO de deuren aan de Heerlenseweg in Landgraaf. Met meer materiaal konden we steeds grotere projecten aan, en in 2003 werd de loods te klein: we verhuisden naar industriegebied Abdissenbosch.",
      "In 2019 kwam er een eigen hoogwerker bij, zodat we veiliger, sneller en efficiënter werken aan grotere en hogere projecten. Nog altijd werken we vanuit Landgraaf, met dezelfde mentaliteit: kwalitatief werk, duidelijke afspraken en een duurzaam resultaat."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "De hoogwerker van ALCO voor het bedrijfspand aan de Havikweg",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Dakdekker in heel Zuid-Limburg",
    tekst: "Vanuit Landgraaf werken we in heel Zuid-Limburg, voor particulieren, bedrijven en vastgoedbeheerders.",
    plaatsen: ["Landgraaf", "Regio Parkstad", "Heel Zuid-Limburg"]
  },

  faq: [
    { v: "Wat kost een reparatie?", a: "Onze tarieven staan gewoon online. In regio Parkstad is het starttarief € 55, daarbuiten in Zuid-Limburg € 70, plus € 69,70 per uur per persoon en materiaal. Alle bedragen zijn exclusief btw." },
    { v: "Kunnen jullie mijn dak keuren?", a: "Ja. We doen dakinspecties met schriftelijke rapportage, ook als aankoopkeuring of als NEN 2767-keuring." },
    { v: "Welke dakbedekking is het best voor mijn platte dak?", a: "Dat hangt af van uw dak. We werken onder andere met bitumen en kunststof (EPDM en PVC) en adviseren welke oplossing het beste past." },
    { v: "Werken jullie ook voor bedrijven en VvE's?", a: "Ja. We werken voor particulieren, bedrijven, scholen, VvE's en vastgoedbeheerders, van onderhoud tot complete renovatie." },
    { v: "Hoe neem ik contact op?", a: "Bel 045 532 5524, mail naar info@alcodakdekkersbedrijf.nl of vul het formulier in. Voor spoed belt u het best." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een nieuw dak?",
    tekst: "Vertel ons over uw project. We bekijken de situatie en bespreken graag de mogelijkheden."
  },

  contact: {
    titel: "Offerte of reparatie aanvragen",
    tekst: "Vertel kort waar u hulp bij nodig heeft, dan nemen we zo snel mogelijk contact met u op. Voor spoed kunt u ons ook bellen.",
    onderwerpen: ["Offerte nieuw dak", "Reparatie / lekkage", "Stormschade", "Dakkapel", "Dakraam", "Zonnepanelen", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: pannendak uit 1975, graag een offerte voor vervangen met isolatie",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

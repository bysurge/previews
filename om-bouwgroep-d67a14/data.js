window.SITE = {
  naam: "OM Bouwgroep",
  vak: "Bouwbedrijf",
  plaats: "Zaandam",
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 54,
  kleuren: { accent: "#8a1a6e", brand: "#0a1e6e" },
  telefoon: "075 616 40 68", telBel: "+31756164068",
  email: "info@ombouwgroep.nl",
  adres: ["Sluispolderweg 11a-28", "1505 HJ Zaandam"],
  voetTekst: "Nieuwbouw, verbouw en restyling vanuit Zaandam.",

  hero: {
    titel: "Bouwen en verbouwen, van Zaans tot modern",
    tekst: "Wij bouwen woningen, breiden huizen uit en vernieuwen bestaande panden. U krijgt een goede voorbereiding en een duidelijke offerte.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "60% 50%",
    fotoAlt: "Zwart houten bijgebouw naast een Zaans huis met witte sierlijsten",
    foto2: "img/hero-2.jpg", foto2Pos: "50% 60%", foto2Alt: "Zwarte schuifpui met zicht op een nieuwe keuken",
    project: { label: "Nieuw bijgebouw", sub: "Lagedijk, Zaandijk" },
    punten: ["BouwGarant gecertificeerd", "Lid van Bouwend Nederland", "VCA"]
  },

  projecten: {
    titel: "Van fundering tot eindresultaat",
    tekst: "Bekijk per project hoe het eruitziet, van buiten en van binnen.",
    items: [
      { naam: "Grote uitbreiding aan de tuin", tekst: "Dit woonhuis in Zaandam kreeg een uitbreiding met veel glas en een breed overstek. Op de foto's ziet u de bouw vanaf de fundering.",
        plaats: "Zaandam", jaar: "2021", feiten: [{ label: "Ontwerp", tekst: "Hansen Architect" }],
        fotos: [
          { foto: "img/zaandam-1.jpg", fase: "Fundering", alt: "Houten bekisting voor de fundering achter het huis" },
          { foto: "img/zaandam-2.jpg", fase: "Staal", alt: "Een kraan plaatst de stalen balken" },
          { foto: "img/zaandam-3.jpg", fase: "Spanten", alt: "Houten dakspanten op de nieuwe uitbreiding" },
          { foto: "img/zaandam-4.jpg", fase: "Klaar", pos: "50% 55%", alt: "Uitbreiding met glazen puien, terras en overstek" }
        ] },
      { naam: "Bijgebouw in Zaandijk", tekst: "Een nieuw bijgebouw naast het woonhuis. Het is gasloos en wordt verwarmd met een luchtwarmtepomp.",
        plaats: "Zaandijk", jaar: "2020", feiten: [{ label: "Ontwerp", tekst: "FKG aan de Zaan" }],
        fotos: [
          { foto: "img/lagedijk-1.jpg", fase: "Gevel", alt: "Zwarte houten gevel met grote ramen" },
          { foto: "img/lagedijk-2.jpg", fase: "Tuinkant", alt: "Het zwarte bijgebouw gezien vanuit de tuin" }
        ] },
      { naam: "Uitbreiding met woonkeuken", tekst: "Een woonhuis in Hilversum kreeg een aanbouw met een lichte keuken en grote ramen.",
        plaats: "Hilversum",
        fotos: [
          { foto: "img/hilversum-1.jpg", fase: "Buiten", alt: "Bakstenen aanbouw met hoekraam en plat dak" },
          { foto: "img/hilversum-2.jpg", fase: "Eethoek", alt: "Keukeneiland met zicht op de eethoek" },
          { foto: "img/hilversum-3.jpg", fase: "Keuken", alt: "Donkere keuken met wit blad en roze krukken" }
        ] },
      { naam: "Villa in de stijl van Rietveld", tekst: "Deze villa is ooit ontworpen door een leerling van architect Rietveld. Wij hebben het huis gerenoveerd en helemaal verduurzaamd.",
        plaats: "Utrecht", jaar: "2021",
        fotos: [
          { foto: "img/utrecht-1.jpg", fase: "Binnen", alt: "Wand met strakke kasten en een doorgang" },
          { foto: "img/utrecht-2.jpg", fase: "Buiten", pos: "50% 60%", alt: "Witte villa met glazen gevel aan een groot gazon" }
        ] },
      { naam: "Van stal naar zorgwoning", tekst: "Een stal werd een zorgwoning. Ook de fundering is hersteld.",
        plaats: "Oostzaan", jaar: "2019",
        fotos: [
          { foto: "img/stal-1.jpg", fase: "Onder de kap", alt: "Hoge ruimte met witte kap en stalen spanten" },
          { foto: "img/stal-2.jpg", fase: "Badkamer", alt: "Badkamer met twee wastafels en spiegels" },
          { foto: "img/stal-3.jpg", fase: "Buiten", alt: "De verbouwde stal aan het water" }
        ] },
      { naam: "Nieuwe woning in Oostzaan", tekst: "Een nieuwbouwwoning voor een particuliere opdrachtgever, met veel aandacht voor duurzaamheid.",
        plaats: "Oostzaan", jaar: "2024",
        fotos: [
          { foto: "img/oostzaan-1.jpg", fase: "Badkamer", alt: "Badkamer met vrijstaand bad" },
          { foto: "img/oostzaan-2.jpg", fase: "Buiten", alt: "Witte woning met donker pannendak en erker" }
        ] }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/castricum.jpg", label: "Bed and Breakfast", sub: "Castricum", alt: "Houten vakantiewoning met een boom op het terras" },
      { foto: "img/bentveld.jpg", label: "Nieuwbouw villa", sub: "Bentveld", alt: "Woonkamer met visgraatvloer en hangende haard" }
    ]
  },

  diensten: {
    titel: "Wat we voor u doen",
    tekst: "We werken met een vast team van onderaannemers. Zij kennen ons en elkaar.",
    foto: "img/bijkeuken.jpg", fotoAlt: "Houten kasten met een doorkijk naar de keuken",
    items: [
      { naam: "Verbouw en uitbreiding", kort: "Verbouwen", tekst: "Meer ruimte in uw huis of bedrijfspand. Momenten van overlast bespreken we vooraf met u." },
      { naam: "Nieuwbouw", tekst: "Uw eigen huis, van ontwerp tot oplevering. We hebben goede contacten met verschillende architecten." },
      { naam: "Restyling", tekst: "Een woning, winkel of kantoor opnieuw ingedeeld en afgewerkt." },
      { naam: "Verduurzamen", tekst: "Isolatie, warmtepomp en zonnepanelen meegenomen in de verbouwing." },
      { naam: "Onderhoud en schadeherstel", kort: "Onderhoud", tekst: "Kozijnen, metselwerk, badkamers en herstel na water of storm. Dit doet onze OM Onderhoudsgroep." },
      { naam: "Bedrijven en industrie", kort: "Bedrijfspand", tekst: "Bouw en verbouw van bedrijfsruimtes en productiepanden." }
    ]
  },

  over: {
    titel: "De directie staat zelf midden in het werk",
    tekst: [
      "OM Bouwgroep ontstond in 2017 uit HCB-Bouw en Aannemersbedrijf Marcel Schaap. In 2020 kwam daar OM Onderhoudsgroep bij, voor onderhoud en schadeherstel.",
      "De directie kent de opdrachtgevers en de mensen op de bouw. Calculatie en werkvoorbereiding houden elkaar steeds op de hoogte, zodat we snel kunnen inspelen op een wijziging."
    ],
    foto: "img/klink.jpg", fotoAlt: "Deurklink op een nieuwe witte deur met glas"
  },
  keurmerken: [{ naam: "BouwGarant", sub: "Gecertificeerd" }, { naam: "Bouwend Nederland", sub: "Lid" }, { naam: "VCA", sub: "Veilig werken" }],

  reviews: {
    titel: "Wat klanten zeggen",
    tekst: "Reviews van Google.",
    items: [
      { tekst: "Communicatie, service, snelheid en kwaliteit van werk is heel goed! Aanrader!", naam: "M. vd B.", sterren: 5 },
      { tekst: "De monteurs Dennis en Thijs waren vriendelijk en dachten goed mee met de spoed die ik had vanwege een verhuizing. Top service!", naam: "TeoP", sterren: 5 }
    ]
  },

  faq: [
    { v: "Ik heb al een tekening. Kan ik bij jullie terecht?", a: "Ja. Is er al een plan of ontwerp, dan sluiten wij daar graag op aan." },
    { v: "Ik heb nog geen ontwerp. Wat nu?", a: "We werken met verschillende architecten, ieder met een eigen stijl. We brengen u graag met een van hen in contact." },
    { v: "Weet ik vooraf wat het kost?", a: "We brengen de kosten meteen in kaart en u krijgt een duidelijke offerte." }
  ],
  werkgebied: { titel: "Waar we werken", tekst: "Vanuit Zaandam, tot ver buiten de Zaanstreek. We bouwden onder meer in Oostzaan, Castricum, Amsterdam, Hilversum en Utrecht." },

  contact: {
    titel: "Vertel ons wat u wilt bouwen",
    tekst: "Beschrijf uw plan in een paar zinnen. Een tekening is nog niet nodig.",
    voorbeeld: "Bijvoorbeeld: uitbreiding aan de achterkant met een nieuwe keuken"
  }
};

window.SITE = {
  naam: "Domus Bouw",
  vak: "Bouwbedrijf",
  plaats: "Zwolle",
  logo: "img/logo.jpg", logoVorm: "icoon", logoHoogte: 56,
  kleuren: { accent: "#fbc14c", brand: "#00527d" },
  telefoon: "038 460 89 86", telBel: "+31384608986",
  email: "info@domusbouw.nl",
  adres: ["Nervistraat 10", "8013 RS Zwolle"],
  voetTekst: "Nieuwbouw, verbouw, renovatie en onderhoud in Oost-Nederland.",

  hero: {
    titel: "Bouwen begint bij goed luisteren",
    tekst: "Domus Bouw doet nieuwbouw, verbouw, renovatie en onderhoud in Oost-Nederland. We denken met u mee, stap voor stap tot de oplevering.",
    foto: "img/hero.jpg", fotoPos: "45% 60%", fotoPosMobiel: "50% 45%",
    fotoAlt: "Twee vakmannen van Domus metselen een schoorsteen op een dak",
    project: { label: "Nieuwe schoorsteen", sub: "ons eigen team aan het werk" },
    punten: ["Duidelijke offerte", "Heldere planning", "VCA en ISO 14001"]
  },

  projecten: {
    titel: "Herstellen, verbouwen en opnieuw opbouwen",
    tekst: "Van een nieuwe schuur tot een huis na een brand.",
    items: [
      { naam: "Huis hersteld na brand", tekst: "Het woonhuis van een familie in Winschoten werd door brand getroffen. We hebben een half jaar hard gewerkt, zodat ze weer terug konden naar hun vertrouwde huis.",
        plaats: "Winschoten", duur: "Een half jaar", foto: "img/winschoten.jpg", alt: "Nieuwe dakspanten op een woonhuis, van bovenaf gezien" },
      { naam: "Woning na brand vernieuwd", tekst: "Na forse brandschade hebben we het huis van binnen helemaal gerenoveerd. Er kwamen geïsoleerde voorzetwanden, een nieuwe keuken en trap, en een nieuwe aanbouw met vloerverwarming.",
        plaats: "Appelscha",
        fotos: [
          { foto: "img/appelscha-1.jpg", fase: "De aanbouw", alt: "Nieuwe bakstenen aanbouw met plat dak" },
          { foto: "img/appelscha-2.jpg", fase: "Het huis", alt: "Bakstenen woonhuis met oranje pannendak en aanbouw" }
        ] },
      { naam: "Nieuwe schuur na storm", tekst: "De oude schuur van de familie Wolthuizen stortte in na een voorjaarsstorm. We bouwden een nieuwe, naar een ontwerp van de bewoners zelf.",
        foto: "img/schuur.jpg", alt: "Zwarte houten schuur met schuin dak in het bos" },
      { naam: "Verbouwing van C&A", tekst: "In het centrum van Eindhoven voerden we de verbouwing van de C&A uit, aan het 18 Septemberplein.",
        plaats: "Eindhoven", duur: "15 weken", foto: "img/cena.jpg", pos: "50% 60%", alt: "Gevel van de C&A in Eindhoven" }
    ],
    losTitel: "Meer foto's van het werk",
    los: [
      { foto: "img/groen.jpg", label: "Groene schuur", alt: "Groene schuur met dubbele deur" },
      { foto: "img/kraan.jpg", label: "Kraan boven het dak", alt: "Gele kraan boven een pannendak met uitzicht op weiland" },
      { foto: "img/pui.jpg", label: "Pui in aanbouw", alt: "Glazen pui tijdens de verbouwing met hoogwerker" }
    ]
  },

  diensten: {
    titel: "Waarvoor u ons kunt bellen",
    tekst: "Voor uw huis, kantoor of winkel. Voor ontwerp, installaties en afbouw werken we met vaste, sterke partners.",
    items: [
      { naam: "Verbouw", tekst: "Extra woonruimte of meer comfort. Van een verbouwing binnen tot een flinke uitbouw." },
      { naam: "Renovatie en restauratie", kort: "Renovatie", tekst: "Een ouder pand weer bij de tijd, of klaar voor een nieuwe functie." },
      { naam: "Nieuwbouw", tekst: "Een woning, bedrijfsruimte, kantoor of winkel naar uw eigen ideeën." },
      { naam: "Onderhoud", tekst: "Met goed onderhoud blijft uw pand in orde en houdt het zijn waarde." },
      { naam: "Herstel na schade", kort: "Schade", tekst: "Na brand, storm of lekkage maken we uw huis weer in orde." }
    ]
  },

  werkwijze: {
    titel: "Eerlijk in bouwen",
    tekst: "Ons recept heeft drie ingrediënten.",
    stappen: [
      { naam: "Luisteren en meedenken", tekst: "U krijgt eerlijk advies, ook over nadelen, gevolgen en alternatieven." },
      { naam: "Open over de kosten", tekst: "Een duidelijke offerte met zicht op uren en materialen. We houden niet van stelposten." },
      { naam: "Doen wat we beloven", tekst: "We werken met een heldere planning, zonder open eindjes." }
    ]
  },

  over: {
    titel: "Een hecht team met korte lijnen",
    tekst: [
      "Domus is Latijn voor huis. We vergelijken onszelf graag met mieren: sterke, slimme bouwers die goed samenwerken en na het werk de rommel opruimen.",
      "Voorman timmerman Marius Stegeman over zijn klanten: “Ze komen vaak kijken en worden elke keer blijer. Dat doet me wel wat, je huis is toch een heel emotioneel bezit.”"
    ],
    foto: "img/wad.jpg", fotoPos: "45% 60%", fotoAlt: "Groep mensen loopt samen over het wad"
  },
  keurmerken: [{ naam: "VCA", sub: "Veilig werken" }, { naam: "ISO 14001", sub: "Milieu" }],

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Domus bouw heeft bij ons een prachtige verbouwing gerealiseerd binnen de afgesproken tijd en budget. Wij zijn erg blij met het resultaat. Het huis waar we al 43 jaar wonen is ons droomhuis weer geworden.", naam: "Theo S." },
      { tekst: "Een echte vakman super netjes de keuken en badkamer gemaakt . Ook de stijl van arbeid alles weer keurig opgeruimd verdient een pluim", naam: "Karin S., via Google", sterren: 5 },
      { tekst: "Ze werkten heel netjes en leverden goed degelijk werk. Wij zijn blij met het eindresultaat", naam: "Niels K., via Google", sterren: 5 }
    ]
  },

  faq: [
    { v: "Mijn plan is nog niet helemaal rond. Kan ik al bellen?", a: "Ja, juist dan. We kijken samen wat kan, wat verstandig is en hoe het mooier of slimmer kan." },
    { v: "Krijg ik een duidelijke prijs?", a: "Ja. U ziet in de offerte de uren en de materialen die we gebruiken, zodat u niet voor verrassingen komt te staan." },
    { v: "Werken jullie ook voor bedrijven?", a: "Ja, we bouwen en verbouwen ook kantoren, winkels en bedrijfsruimtes." }
  ],
  werkgebied: { titel: "Waar we werken", tekst: "We werken in heel Oost-Nederland. U bereikt ons ook in Groningen op 050 744 00 00 en in Hardenberg op 0523 23 36 20." },

  contact: {
    titel: "Vertel ons wat u wilt bouwen",
    tekst: "Een idee is genoeg. We denken graag mee over de uitwerking.",
    voorbeeld: "Bijvoorbeeld: uitbouw aan de achterkant en een nieuwe keuken"
  }
};

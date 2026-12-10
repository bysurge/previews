// Mitch Dakwerken, Maastricht. Bron: mitchdakwerken.nl (10-12) + Google (4,6 uit 28). Zie content.md.
// Alleen eigen foto's (projectfoto's van hun site + Google-profiel). De sfeerfoto's op hun site zijn stockfoto's: NIET gebruikt. Aanspreekvorm "u" (zoals op hun site).
window.SITE = {
  naam: "Mitch Dakwerken",
  kortNaam: "Mitch Dakwerken",
  plaats: "Maastricht",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Maastricht en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 64,
  kleuren: { brand: "#1b2836", accent: "#c27a3e" },
  telefoon: "06 48 09 68 05",
  telefoonIntl: "31648096805",
  email: "mitchdakwerken@hotmail.com",
  adres: ["Oude Zeepweg 12", "Maastricht"],
  google: { score: "4,6", aantal: "28" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker in Maastricht en omgeving. Dakreparaties, onderhoud en renovaties met aandacht voor een verzorgde afwerking.",

  hero: {
    regels: ["Sterk dakwerk.", "Zorgeloos wonen."],
    tekst: "Mitch Dakwerken helpt u met dakreparaties, onderhoud en complete dakrenovaties in Maastricht en omgeving. Met een praktische aanpak, duidelijke afspraken en een nette afwerking.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "35% 50%",
    fotoAlt: "Dakwerk in de avond bij een woning in Maastricht, met steiger en kraan",
    donker: true,
    punten: ["Sinds 2022 eigen bedrijf", "Duidelijke offerte vooraf", "Nette oplevering"]
  },

  marquee: ["Dakreparatie", "Daklekkage", "Dakonderhoud", "Dakrenovatie", "Pannendaken", "Platte daken", "Dakkapellen", "Dakramen", "Zinkwerk", "Dakgoten", "Regenpijpen"],

  intro: {
    kicker: "Vakmanschap voor ieder dak",
    tekst: "Goed dakwerk begint bij goed luisteren. Mitch denkt mee over de mogelijkheden, legt de stappen uit en houdt het overzichtelijk. Van een lekkende dakkapel tot een compleet nieuw plat dak: u weet vooraf waar u aan toe bent.",
    stats: [
      { getal: "2022", label: "Eigen bedrijf sinds 1 april" },
      { getal: "Vooraf", label: "Een duidelijke offerte" },
      { getal: "4,6", label: "Op Google, 28 reviews" }
    ]
  },

  diensten: {
    titel: "Alles voor een dak in topconditie",
    tekst: "Bekijk welke aanpak past bij uw woning.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "Last van een daklekkage of beschadigde dakpannen? Mitch bekijkt de situatie en bespreekt welke reparatie nodig is om verdere schade te voorkomen.",
        punten: ["Lekkages", "Kapotte of verschoven pannen", "Schoorsteenaansluitingen"] },
      { naam: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 40%",
        tekst: "Herstellen, onderhouden en vernieuwen van pannendaken, met een goede aansluiting en nette afwerking.",
        punten: ["Pannen vervangen", "Onderhoud", "Compleet vernieuwen"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 60%",
        tekst: "Slijtage, lekkage of stilstaand water? We bekijken de dakbedekking en de waterafvoer en bespreken onderhoud, herstel of vernieuwing.",
        punten: ["Dakbedekking", "Waterafvoer", "Herstel of vernieuwing"] },
      { naam: "Dakkapellen", foto: "img/dakkapel.jpg", pos: "50% 45%",
        tekst: "Een dakkapel laten plaatsen, opknappen of onderhouden. Ook de ramen in uw dakkapel kunnen we vervangen.",
        punten: ["Plaatsen", "Opknappen", "Nieuwe ramen"] },
      { naam: "Zinkwerk en dakgoten", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken dakgoten, regenpijpen, dakranden en loodwerk, zodat regenwater weer goed wordt afgevoerd.",
        punten: ["Dakgoten vernieuwen", "Regenpijpen", "Loodwerk"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dak toe aan vernieuwing? We beoordelen de bestaande situatie en bespreken wat gerenoveerd of vervangen moet worden.",
        punten: ["Eerlijke beoordeling", "Degelijk materiaal", "Verzorgde afwerking"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Uit de praktijk",
    titel: "Ons werk in beeld",
    tekst: "Projectfoto's van dakwerk in Maastricht en omgeving.",
    items: [
      { foto: "img/g1.jpg", label: "Dakwerk met steiger aan de voorzijde", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Woning met vernieuwd pannendak", sub: "Pannendak", pos: "50% 30%" },
      { foto: "img/g3.jpg", label: "Bus en aanhanger klaar voor de klus", sub: "Onderweg", pos: "50% 60%" },
      { foto: "img/g4.jpg", label: "Steiger met het bord van Mitch Dakwerken", sub: "Project", pos: "50% 40%" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wij hadden een lekkage in de uitbouw en hebben Mitch gebeld. Hij kwam diezelfde avond nog langs om te kijken, en de dag erna was het probleem al opgelost.", naam: "Dave R." },
      { tekst: "Nette, eerlijke prijs vooraf besproken, dak bleek iets meer werk dan gedacht maar daar wilde hij geen euro extra voor aannemen. … Nog net geen militaire preciesie zo netjes en strak gemaakt.", naam: "Nance B." },
      { tekst: "Mitch komt zijn afspraken allemaal na. Als er iets onvoorziens tussenkomt wordt dit tijdig en goed gecommuniceerd. … Het is duidelijk dat Mitch trots is op het werk dat hij uitvoert.", naam: "Quincy C." },
      { tekst: "Was prettig in omgang, werkt netjes, en de prijsopgave was eerlijk. Een tevreden klant!", naam: "Danielle van Rijn" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een eigen bedrijf, met plezier en toewijding",
    tekst: [
      "Na jaren ervaring bij verschillende dakdekkersbedrijven begon Mitch op 1 april 2022 zijn eigen onderneming. Voor hem is dakdekken meer dan werk: het is een ambacht dat hij met plezier en toewijding uitvoert.",
      "Die persoonlijke motivatie ziet u terug in de zorg en aandacht voor ieder project. Persoonlijk dakwerk, duidelijke afspraken en een vertrouwd gevoel, in Maastricht en omgeving."
    ],
    foto: "img/over.jpg", fotoPos: "50% 55%", fotoAlt: "De bedrijfsbus van Mitch Dakwerken",
    knop: "Bel Mitch gerust"
  },

  werkwijze: {
    titel: "Van eerste contact tot een verzorgd dak",
    tekst: "Een helder traject, met aandacht voor uw wensen.",
    stappen: [
      { naam: "Kennismaking en inspectie", tekst: "U vertelt wat er speelt. Indien nodig bekijken we de situatie ter plaatse en adviseren we een passende oplossing." },
      { naam: "Duidelijke offerte", tekst: "U krijgt een overzicht van de werkzaamheden en de kosten. Zo weet u vooraf waar u aan toe bent." },
      { naam: "Vakkundige uitvoering", tekst: "Na akkoord plannen we het werk in, met aandacht voor kwaliteit, veiligheid en een nette afwerking." },
      { naam: "Controle en oplevering", tekst: "Na afloop controleren we het werk en bespreken we het resultaat samen met u." }
    ]
  },

  faq: [
    { v: "Komen jullie eerst kijken?", a: "Ja, indien nodig bekijken we de situatie ter plaatse. We beoordelen de staat van het dak en adviseren over een passende oplossing." },
    { v: "Weet ik vooraf wat het kost?", a: "Ja. U ontvangt een overzicht van de voorgestelde werkzaamheden en de bijbehorende kosten, voordat we beginnen." },
    { v: "Kan ik foto's van mijn dak meesturen?", a: "Graag. Foto's helpen om uw aanvraag te verduidelijken. Stuur ze gerust via WhatsApp." },
    { v: "Doen jullie ook kleine reparaties?", a: "Zeker. Van een paar verschoven pannen of een lekkende dakgoot tot een complete renovatie." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 45%",
    titel: "Uw dak verdient de beste aandacht.",
    tekst: "Heeft u plannen voor uw dak of is er een reparatie nodig? Mitch denkt graag met u mee."
  },

  contact: {
    titel: "Vraag vrijblijvend een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Foto's via WhatsApp helpen om uw situatie goed in te schatten.",
    onderwerpen: ["Offerte aanvragen", "Lekkage melden", "Dakreparatie", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er lekt water bij de dakkapel",
    belofte: "Vrijblijvend. We nemen contact met u op."
  }
};

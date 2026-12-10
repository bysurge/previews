// Freds Dakwerken, Lelystad. Bron: fredsdakwerken.nl (10-12) + Google (5,0 uit 52). Zie content.md.
// Alleen eigen projectfoto's (site + Google-profiel). Adres weggelaten: site en Google noemen verschillende adressen.
window.SITE = {
  naam: "Freds Dakwerken",
  kortNaam: "Freds Dakwerken",
  plaats: "Lelystad",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Lelystad en heel Flevoland",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#1d1b1c", accent: "#c3332f" },
  telefoon: "06 185 79 108",
  telefoonIntl: "31618579108",
  telBel: "+31618579108",
  email: "info@fredsdakwerken.nl",
  google: { score: "5,0", aantal: "52" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur foto's via WhatsApp",
  waContact: "Stuur foto's van uw dak",
  voetTekst: "Dakdekker uit Lelystad voor bitumen daken, lichtkoepels, zinkwerk, isolatie en onderhoud. Actief in heel Flevoland, 24/7 bij spoed.",

  hero: {
    regels: ["Uw specialist", "in dakwerken."],
    tekst: "Renovatie, reparatie of onderhoud: Freds Dakwerken staat voor kwaliteit en betrouwbaarheid. No-nonsense, met één vast aanspreekpunt en vooraf heldere kosten.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "40% 50%",
    fotoAlt: "Nieuw bitumen dak met dakkapel op een woonboot, gemaakt door Freds Dakwerken",
    donker: true,
    punten: ["5,0 op Google", "Meestal 10 jaar garantie", "Gratis dakinspectie"]
  },

  marquee: ["Bitumen dak", "Lichtkoepels", "Lichtstraten", "Zinkwerk", "Dakgoten", "Dakinspectie", "Dakisolatie", "Onderhoud", "Boeidelen", "Spoed"],

  spoed: {
    titel: "Lekkage of stormschade? Wij staan voor u klaar.",
    tekst: "Onze spoedservice is 24/7 bereikbaar in heel Flevoland. Bel direct, of stuur eerst een paar foto's via WhatsApp.",
    knop: "Bel 06 185 79 108"
  },

  intro: {
    kicker: "Freds Dakwerken",
    tekst: "Een gedreven bedrijf met een no-nonsense mentaliteit. Van een losse dakdop na een storm tot een compleet nieuw dak: wij zorgen dat u jarenlang zonder zorgen onder een droog dak zit.",
    stats: [
      { getal: "5,0", label: "Op Google (52 reviews)" },
      { getal: "10 jaar", label: "Garantie in de meeste gevallen" },
      { getal: "24/7", label: "Spoedservice" },
      { getal: "Gratis", label: "Dakinspectie" }
    ]
  },

  diensten: {
    titel: "Alles voor een droog en veilig dak",
    tekst: "Specialist in platte en hellende daken, met KOMO-gekeurde materialen. U krijgt vooraf een transparante offerte, zonder verborgen kosten.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen dak", foto: "img/bitumen.jpg", pos: "50% 50%",
        tekst: "Onze specialiteit. We repareren, vervangen en onderhouden bitumen daken op woningen, garages, schuren en bedrijfspanden.",
        punten: ["Nieuw dak of overlagen", "Vakkundig en brandveilig", "Gaat 20 tot 30 jaar mee"] },
      { naam: "Lichtkoepels en lichtstraten", foto: "img/lichtkoepel.jpg", pos: "50% 50%",
        tekst: "Meer daglicht binnen. We plaatsen en onderhouden lichtkoepels en lichtstraten, met afdichtingen die echt waterdicht zijn.",
        punten: ["Plaatsen en vervangen", "Afdichtingen en kitranden", "Onderhoud en reiniging"] },
      { naam: "Zinkwerk en goten", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Zinken deklijsten, goten, lood en hemelwaterafvoer, strak afgewerkt zodat het water weer goed wegloopt.",
        punten: ["Deklijsten en dakranden", "Loodslabben vernieuwen", "Regenpijpen en afvoeren"] },
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Twijfelt u over uw dak? We inspecteren gratis en geven eerlijk advies. Is er niets aan de hand, dan hoort u dat ook.",
        punten: ["Gratis en vrijblijvend", "Rapport met foto's", "Extra aandacht voor zwakke plekken"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 60%",
        tekst: "Reinigen, mos en algen verwijderen, kleine reparaties en zo nodig een coating. Zo gaat uw dak veel langer mee.",
        punten: ["Reinigen en repareren", "Coating of impregneren", "Voorkomt lekkage"] },
      { naam: "Boeidelen", foto: "img/boeidelen.jpg", pos: "50% 50%",
        tekst: "Verrotte boeidelen vervangen we door onderhoudsvrij Trespa of multiplex op maat, in de kleur die u wilt.",
        punten: ["Trespa: nooit meer schilderen", "Op maat gemaakt", "Van timmerwerk tot dakwerk"] }
    ]
  },

  voorNa: {
    titel: "Voor en na",
    tekst: "Sleep over de foto: links hoe we het aantroffen, rechts hoe we het achterlieten.",
    items: [
      { naam: "Nieuw bitumen dak", voor: "img/voor-dak.jpg", na: "img/na-dak.jpg" },
      { naam: "Dakrand en deklijst", voor: "img/voor-rand.jpg", na: "img/na-rand.jpg" },
      { naam: "Boeidelen schuur", voor: "img/voor-schuur.jpg", na: "img/na-schuur.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Geen klus te gek",
    tekst: "Van een woonhuis op het water tot de bovendaken van twee huizen tegelijk.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuwe toplaag met afvoeren en ontluchting", sub: "Overlagen", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Weer een nieuw bitumen dak", sub: "Schuur", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Zorgeloos voor de komende jaren", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Grinddak strak afgewerkt", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Nieuwe boeidelen in Trespa", sub: "Onderhoudsvrij", pos: "50% 30%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "In de meeste gevallen 10 jaar garantie",
    tekst: "Op zowel het materiaal als ons vakmanschap. We werken met hoogwaardige, KOMO-gekeurde materialen, zodat u verzekerd bent van kwaliteit en duurzaamheid.",
    lijst: {
      titel: "Waarom Freds Dakwerken",
      punten: ["Eén vast aanspreekpunt", "Vooraf heldere kosten", "Gratis dakinspectie en advies", "24/7 spoedservice", "Voor particulieren, bedrijven en overheid"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Mijn ventilatie dakdop was door de storm er van af gerold. … Hij heeft mij gerust gesteld en naar t weerbericht gekeken … Dan hoef ik u geen zondag tarief te berekenen. Nou dat is schaars hoor.", naam: "Kaylee K." },
      { tekst: "Gebeld vanwege lekkage bij onze uitbouw. Hij kon vrijwel direct langskomen en heeft het probleem meteen gevonden en opgelost. Heel fijn geholpen en snel geregeld.", naam: "Suzanne E." },
      { tekst: "Ze kwamen op dezelfde dag met een hele goede analyse, probleem snel verholpen tegenover een hele fatsoenlijke prijs. Bij dakproblemen schakel ik hen in.", naam: "Kris V." },
      { tekst: "Heel goed vakkundig werk geleverd. Na een bijna traumatische ervaring met een ander bedrijf, nu een super goed gevoel en erg tevreden. Bedankt mannen :-).", naam: "Iris K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "No-nonsense dakwerk uit Lelystad",
    tekst: [
      "Bij Freds Dakwerken kunt u terecht voor al uw dakwerk: onderhoud en renovatie, dakbedekking, isolatie en reparaties. Onze ervaren vakmensen werken vakkundig en duurzaam, zodat uw dak in topconditie blijft.",
      "We hechten aan duidelijke communicatie en een persoonlijke aanpak. U heeft altijd één vast aanspreekpunt en weet vooraf wat het kost. Zo komt u nooit voor verrassingen te staan."
    ],
    foto: "img/pannen.jpg", fotoPos: "50% 50%", fotoAlt: "Pannendak met nieuwe aansluiting, door Freds Dakwerken",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Eerst kijken, dan pas een prijs.",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Bij spoed zijn we 24/7 bereikbaar." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak en letten extra op zwakke plekken zoals schoorsteen en goten." },
      { naam: "Heldere offerte", tekst: "U krijgt een transparant voorstel, zonder verborgen kosten." },
      { naam: "Vakwerk", tekst: "We voeren het werk netjes uit, in de meeste gevallen met 10 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "Lelystad, Flevoland en omstreken",
    tekst: "Freds Dakwerken zit in Lelystad en werkt in heel Flevoland en omstreken. Benieuwd of we bij u langskomen? Vraag het gerust."
  },

  faq: [
    { v: "Krijg ik garantie op mijn dak?", a: "In de meeste gevallen krijgt u maar liefst 10 jaar garantie op zowel het materiaal als ons vakmanschap." },
    { v: "Moet de oude dakbedekking er eerst af?", a: "Niet altijd. Soms kan er een nieuwe laag bitumen over de bestaande dakbedekking (overlagen). Dat is vaak goedkoper. We beoordelen het altijd op locatie." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Gemiddeld 20 tot 30 jaar, mits goed aangelegd en onderhouden." },
    { v: "Hoe onderhoud ik een bitumen dak?", a: "Laat het jaarlijks inspecteren. Wij controleren op scheuren, blazen, verstopte afvoeren en losliggende naden." },
    { v: "Kan ik terecht voor spoed?", a: "Zeker. Bel ons of vul het spoedformulier in, dan komen we direct in actie. We zijn 24/7 bereikbaar." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Plan een gratis dakinspectie. Een tijdige inspectie voorkomt lekkages, slijtage en onverwachte kosten."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort wat er speelt. Foto's via WhatsApp mogen ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Lekkage of spoed", "Gratis dakinspectie", "Bitumen dak", "Lichtkoepel", "Zinkwerk of goten", "Boeidelen", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de lichtkoepel op de uitbouw",
    belofte: "Altijd vrijblijvend, vooraf heldere kosten."
  }
};

// Garage Van der Velden, Groningen. Bron: garagevandervelden.nl en hun Google-profiel (23-12-2026).
window.SITE = {
  naam: "Garage Van der Velden",
  vak: "Autogarage",
  plaats: "Groningen",
  kleuren: { merk: "#1616b4" },
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 46,
  telefoon: "050 525 7329",
  whatsapp: false,
  email: "info@garagevandervelden.nl",
  adres: ["Peizerweg 154", "9727 AR Groningen"],
  ctaTekst: "Afspraak maken",
  openingstijden: {
    ma: ["08:30", "18:00"], di: ["08:30", "18:00"], wo: ["08:30", "18:00"], do: ["08:30", "18:00"], vr: ["08:30", "18:00"],
    za: null, zo: null
  },
  openingNoot: "De werkplaats is open tot 17:00 uur.",
  gesloten: [{ van: "2026-12-23", tot: "2027-01-03", reden: "Feestdagen" }],
  hero: {
    regels: ["Uw dorpsgarage", "in de stad"],
    tekst: "Onderhoud, reparatie en APK voor alle merken. We leggen uit wat er nodig is, u bepaalt wat we doen.",
    foto: "img/hero.jpg", fotoPos: "48% 45%", fotoPosMobiel: "42% 45%",
    fotoAlt: "Het pand van Garage Van der Velden aan de Peizerweg in Groningen",
    punten: ["Alle merken, specialist in Volvo", "Gratis leenfiets", "Koffie en wifi als u wacht"]
  },
  keurmerken: [{ naam: "RDW", sub: "erkend" }],
  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "45% 50%", fotoAlt: "Monteur van Garage Van der Velden werkt aan een wielnaaf",
    items: [
      { naam: "APK", tekst: "De keuring van uw auto. U kunt erop wachten met een kop koffie." },
      { naam: "Onderhoud", tekst: "Periodiek onderhoud voor alle merken. Vaste klanten krijgen vanzelf een uitnodiging." },
      { naam: "Reparatie", tekst: "We overleggen eerst met u wat nodig is en wat kan wachten." },
      { naam: "Storing zoeken", tekst: "Lampje aan of een vreemd geluid? We lezen de auto uit en zoeken de oorzaak." },
      { naam: "Airco", tekst: "Service voor oude en nieuwe systemen (R134a en R1234yf)." },
      { naam: "Inlaat en injectoren", tekst: "We stralen de inlaat schoon met walnootkorrels en reinigen en testen de injectoren." },
      { naam: "Banden", tekst: "Nieuwe banden, wisselen en balanceren." },
      { naam: "Aankoopkeuring", tekst: "Zelf een auto gevonden? Wij kijken hem na voordat u hem koopt." }
    ]
  },
  werkwijze: {
    titel: "Zo gaat het bij ons",
    tekst: "U weet vooraf waar u aan toe bent.",
    stappen: [
      { naam: "U brengt de auto", tekst: "Wachten kan in onze kantine. Of u gaat verder op een gratis leenfiets." },
      { naam: "Wij leggen uit", tekst: "We vertellen wat we zien, zodat we samen bepalen wat belangrijk is." },
      { naam: "U beslist", tekst: "Wij voeren alleen uit wat u met ons heeft afgesproken." }
    ]
  },
  werkplaats: {
    titel: "Hier staat uw auto",
    items: [
      { foto: "img/werkplaats-1.jpg", label: "Uitlaat los, op de brug", pos: "60% 40%" },
      { foto: "img/werkplaats-2.jpg", label: "Wielen balanceren", pos: "50% 50%" },
      { foto: "img/werkplaats-3.jpg", label: "De kantine, met koffie en wifi", pos: "35% 60%" },
      { foto: "img/werkplaats-4.jpg", label: "Airco controleren", pos: "70% 50%" },
      { foto: "img/werkplaats-5.jpg", label: "Een van onze leenfietsen", pos: "50% 60%" }
    ]
  },
  over: {
    titel: "Aan de Peizerweg begonnen in 1985",
    foto: "img/over.jpg", fotoPos: "88% 50%", fotoPosMobiel: "60% 50%", fotoAlt: "De garage aan de Peizerweg in 1985, met pompstation",
    tekst: [
      "Vincent van der Velden begon in 1985 in zijn eentje aan de Peizerweg, toen nog met een pompstation en wasboxen erbij. Daarna zat de garage dertien jaar in Peizermade, waar Volvo onze specialiteit werd.",
      "Nu zitten we weer aan de Peizerweg. Vincents zoon Pim nam de garage in januari 2015 over. We werken hier met drie mensen en kennen veel klanten al jaren."
    ]
  },
  google: { score: "4,5", aantal: 69 },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { naam: "R. Dogger", tekst: "Zeer vakkundige garage, met nog een “dorps” gevoel. Persoonlijke aandacht en meedenken in belang van de klant en niet alleen de eigen portemonnee. Aanrader!", sterren: 5 },
      { naam: "Tineke", tekst: "Fijne garage. Altijd goed overleg alvorens een reparatie. Eerlijke mening. Vaak een leenauto of fiets beschikbaar. Maken snel tijd voor je. …", sterren: 5 },
      { naam: "Jan B.", tekst: "Had spontaan een lekke band, na een belletje kon ik heel snel terecht. Er werd meteen gekeken, een band besteld en binnen no time kon ik weer verder rijden. Top service.", sterren: 5 }
    ]
  },
  occasions: {
    titel: "Op zoek naar een andere auto?",
    tekst: "Onze occasions kennen we vaak al, omdat we ze zelf in onderhoud hadden. Staat uw auto er niet bij? Dan zoeken we met u mee.",
    knop: "Bekijk de occasions",
    link: "https://www.garagevandervelden.nl/occasions/"
  },
  faq: [
    { v: "Kan ik een leenfiets of leenauto krijgen?", a: "Ja. We hebben twee leenfietsen, die zijn gratis. Een leenauto kost € 15 per dag, zonder brandstof. Reserveer hem het liefst meteen als u de afspraak maakt." },
    { v: "Kan ik wachten terwijl jullie bezig zijn?", a: "Ja, in onze kantine. Er is koffie en gratis wifi." },
    { v: "Werken jullie alleen aan Volvo's?", a: "Nee. Volvo is onze specialiteit, maar we werken aan alle merken. Ook met een oldtimer kunt u hier terecht." },
    { v: "Kunnen jullie een auto voor mij zoeken?", a: "Ja. U vertelt ons wat u zoekt, wij beoordelen of een auto goed is en onderhandelen voor u over de prijs." }
  ],
  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bellen gaat het snelst. Liever niet? Vul het formulier in, dan bellen wij u.",
    belofte: "We bellen u terug om een dag en tijd af te spreken."
  }
};

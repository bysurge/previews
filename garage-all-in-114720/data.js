window.SITE = {
  naam: "Garagebedrijf All-in",
  vak: "Autogarage",
  plaats: "Tilburg",
  kleuren: { merk: "#cf1020" },
  logo: "img/logo.png", logoHoogte: 50,
  telefoon: "013 460 06 14",
  whatsapp: false,
  email: "info@garage-all-in.nl",
  adres: ["J. Asselbergsweg 7", "5026 RP Tilburg"],
  ctaTekst: "Afspraak maken",

  openingstijden: {
    ma: ["08:00", "17:30"], di: ["08:00", "17:30"], wo: ["08:00", "17:30"], do: ["08:00", "17:30"], vr: ["08:00", "17:30"],
    za: null, zo: null
  },

  hero: {
    regels: ["Uitblinkers in service,", "voor elk merk auto"],
    tekst: "APK, onderhoud en reparatie in Tilburg. U hoort vooraf wat we gaan doen, en ook als we iets tegenkomen.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "42% 50%",
    fotoAlt: "Twee monteurs aan het werk in de werkplaats van Garagebedrijf All-in",
    punten: ["Alle merken, ook elektrisch", "Gratis taxiservice tijdens de reparatie", "APK zonder afspraak"]
  },

  keurmerken: [{ naam: "RDW erkend", sub: "APK-keuringsstation" }],

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "50% 35%", fotoAlt: "Bruggen en rekken met banden in de werkplaats",
    items: [
      { naam: "APK", tekst: "Een onafhankelijke keuring, ook zonder afspraak. U krijgt altijd een rapport en advies over eventuele reparaties." },
      { naam: "Kleine beurt", tekst: "Verse olie en controle van banden, uitlaat, accu, schokdempers, remmen en verlichting." },
      { naam: "Grote beurt", tekst: "We kijken grondig in, onder en om de auto. Onderdelen vervangen we na overleg." },
      { naam: "Remmen en schokdempers", tekst: "Controle en vervanging, zodat uw auto goed remt en stevig op de weg ligt." },
      { naam: "Airco", tekst: "Controle, onderhoud en reiniging. Dit zit niet standaard in een beurt." },
      { naam: "Banden en uitlijnen", tekst: "Nieuwe en gebruikte banden. We balanceren en lijnen alle vier de wielen uit." },
      { naam: "Distributieriem", tekst: "We zoeken voor u op wanneer de riem bij uw auto aan vervanging toe is." },
      { naam: "Accu en uitlaat", tekst: "Een accutest voorkomt pech in de winter. Uitlaten repareren en vervangen we ook." }
    ]
  },

  werkwijze: {
    titel: "Zo gaat het bij ons",
    tekst: "U weet waar u aan toe bent.",
    stappen: [
      { naam: "U brengt de auto", tekst: "Voor een lampje of kleine reparatie mag dat zonder afspraak. Voor grotere klussen plannen we een dag." },
      { naam: "U hoort wat we gaan doen", tekst: "We overleggen voordat we beginnen. Komen we tijdens het werk iets tegen, dan hoort u dat ook." },
      { naam: "U kunt weer op weg", tekst: "Kleine klussen zijn klaar terwijl u wacht, met een kop koffie. Bij een reparatie kunt u onze gratis taxiservice gebruiken." }
    ]
  },

  werkplaats: {
    titel: "Hier staat uw auto",
    items: [
      { foto: "img/werk-1.jpg", label: "Ons bord boven de werkplaats", pos: "45% 45%" },
      { foto: "img/werk-4.jpg", label: "Ons pand aan de J. Asselbergsweg", pos: "50% 50%" },
      { foto: "img/werk-2.jpg", label: "Onze eigen bus op het terrein", pos: "40% 50%" },
      { foto: "img/werk-3.jpg", label: "De werkplaats met de bruggen vol", pos: "50% 30%" }
    ]
  },

  over: {
    titel: "Een garage waar u op kunt vertrouwen",
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoPosMobiel: "50% 75%", fotoAlt: "Auto op het terrein bij de vlaggen van Garagebedrijf All-in",
    tekst: [
      "Welk merk u ook rijdt, u kunt er bij ons mee terecht. Ook elektrische auto's onderhouden en repareren we.",
      "Onze werkplaats is compleet uitgerust, met moderne testapparatuur. De monteurs volgen steeds nieuwe scholing, zodat ze bijblijven met de techniek.",
      "We werken voor particulieren en voor bedrijven."
    ]
  },

  google: { score: "4,7", aantal: 209 },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { naam: "Thimo", tekst: "…Airco werkt weer naar behoren en goed en snel gerepareerd zelf 1 dag eerder dan verwacht! Ook krijg je uitleg over wat er kapot is en laten ze dit zelfs zien…", sterren: 5 },
      { naam: "Kamil", tekst: "Ik beveel deze garage aan, goede service. Ik ben de afgelopen 10 jaar bij verschillende garages geweest, maar deze is eerlijk en zeker een aanrader.", sterren: 5 },
      { naam: "Daan H.", tekst: "Uitlaat+katalysator kapot een paar uur later meteen vervangen en gerepareerd!", sterren: 5 }
    ]
  },

  faq: [
    { v: "Moet ik altijd een afspraak maken?", a: "Nee. Een APK kan zonder afspraak, en voor een kapot lampje of een kleine reparatie kunt u ook zo langskomen. Twijfelt u, bel dan even. Voor grotere klussen maken we graag een afspraak." },
    { v: "Hoe kom ik thuis als de auto bij jullie staat?", a: "Tijdens de reparatie kunt u gebruikmaken van onze gratis taxiservice. Vraag ernaar als u de afspraak maakt." },
    { v: "Weet ik vooraf wat het gaat kosten?", a: "U kunt een offerte aanvragen, bellen of langskomen. We overleggen met u voordat we beginnen, en ook als we tijdens het werk iets tegenkomen." },
    { v: "Hoe vroeg kan ik mijn auto laten keuren?", a: "Tot twee maanden voor de uiterste keuringsdatum. U houdt dan gewoon uw oude datum." },
    { v: "Werkt u ook aan elektrische auto's?", a: "Ja, voor onderhoud en reparatie." }
  ],

  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bel ons gerust. Liever niet bellen? Vul het formulier in.",
    belofte: "We nemen contact met u op om een dag en tijd af te spreken."
  }
};

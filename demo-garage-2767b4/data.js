// DEMO sjabloon autogarage. Garage Tolweide is VERZONNEN: naam, mensen, prijzen, tijden en adres bestaan niet.
// Nep telefoonnummer, mailadres op .example, geen KvK. Foto's: Unsplash, zie fotobronnen.md.
window.SITE = {
  naam: "Garage Tolweide",
  vak: "Autogarage",
  plaats: "Schiedam",
  kleuren: { merk: "#1c4c8c" },
  telefoon: "010 123 45 67",
  whatsapp: false,
  email: "werkplaats@garagetolweide.example",
  adres: ["Voorbeeldstraat 12", "Schiedam"],
  adresExtra: "Parkeren kan voor de deur. Buiten openingstijden kunt u de sleutel in de brievenbus doen.",
  ctaTekst: "Afspraak maken",

  openingstijden: {
    ma: ["08:00", "17:30"], di: ["08:00", "17:30"], wo: ["08:00", "17:30"], do: ["08:00", "17:30"], vr: ["08:00", "17:30"],
    za: ["09:00", "13:00"], zo: null
  },

  hero: {
    regels: ["De garage waar u", "de monteur zelf spreekt"],
    tekst: "APK, onderhoud en reparatie voor alle merken. U hoort vooraf wat het kost.",
    foto: "img/hero.jpg", fotoPos: "50% 58%", fotoPosMobiel: "62% 50%",
    fotoAlt: "Monteur met werkhandschoenen zet een wiel op een auto",
    punten: ["Alle merken, ook hybride", "Leenauto als het langer duurt", "Bij een APK kunt u wachten"]
  },

  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "50% 30%", fotoAlt: "Monteur werkt onder de motorkap",
    noot: "Prijzen zijn inclusief btw. Komen we iets anders tegen, dan bellen we u voordat we verdergaan.",
    items: [
      { naam: "APK", tekst: "Keuring op afspraak. Kleine punten lossen we meteen op, als u dat goed vindt.", prijs: "€ 39" },
      { naam: "Kleine beurt", tekst: "Nieuwe olie en oliefilter, en een controle van remmen, banden en verlichting.", prijsVoor: "vanaf", prijs: "€ 149" },
      { naam: "Grote beurt", tekst: "Volgens het schema van de fabrikant, met filters, bougies en vloeistoffen.", prijsVoor: "vanaf", prijs: "€ 279" },
      { naam: "Reparatie", tekst: "Remmen, koppeling, uitlaat, distributieriem of iets wat u nog niet kunt plaatsen." },
      { naam: "Banden", tekst: "Nieuwe banden, wisselen, balanceren en opslag van uw andere set.", prijsVoor: "wisselen", prijs: "€ 45" },
      { naam: "Airco", tekst: "Bijvullen, controleren op lekkage en reinigen als het muf ruikt.", prijsVoor: "vanaf", prijs: "€ 89" },
      { naam: "Storing uitlezen", tekst: "Brandt er een lampje? We lezen de auto uit en leggen uit wat het betekent.", prijs: "€ 35" }
    ]
  },

  werkwijze: {
    titel: "Een dag bij ons in de werkplaats",
    tekst: "U weet de hele dag waar u aan toe bent.",
    stappen: [
      { tijd: "08:00", naam: "U brengt de auto", tekst: "We lopen samen even om de auto heen en u vertelt wat u merkt." },
      { tijd: "10:30", naam: "Wij bellen u", tekst: "U hoort wat er nodig is en wat het kost. U beslist wat we doen." },
      { tijd: "16:30", naam: "De auto staat klaar", tekst: "We laten zien wat we hebben vervangen. De oude onderdelen liggen er nog." }
    ]
  },

  werkplaats: {
    titel: "Hier staat uw auto",
    items: [
      { foto: "img/werkplaats-1.jpg", label: "De werkplaats met twee bruggen", pos: "60% 50%" },
      { foto: "img/werkplaats-2.jpg", label: "Zoeken naar een lekkage", pos: "45% 40%" },
      { foto: "img/werkplaats-3.jpg", label: "Uitlaat los, van onderaf", pos: "50% 45%" },
      { foto: "img/werkplaats-4.jpg", label: "Remschijf en remklauw", pos: "60% 50%" },
      { foto: "img/werkplaats-5.jpg", label: "Gewoon goed gereedschap", pos: "50% 60%" }
    ]
  },

  over: {
    titel: "Klein genoeg om uw auto te kennen",
    foto: "img/over.jpg", fotoPos: "50% 55%", fotoPosMobiel: "50% 62%", fotoAlt: "Monteur kijkt onder een auto op de brug",
    tekst: [
      "We werken met drie mensen. Wie u aan de balie spreekt, staat even later ook onder uw auto.",
      "Is een reparatie de moeite niet meer waard, dan zeggen we dat. Kan iets nog een jaar wachten, dan hoort u dat ook."
    ],
    team: [
      { naam: "Henk", rol: "Eigenaar en APK-keurmeester" },
      { naam: "Samira", rol: "Monteur, elektra en storingen" },
      { naam: "Joost", rol: "Monteur, banden en onderhoud" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    voorbeeld: true,
    items: [
      { naam: "Mevrouw De Wit", tekst: "Ik kwam voor een nieuwe uitlaat. Het bleek een los klemmetje. Tien minuten later reed ik weer weg.", sterren: 5 },
      { naam: "Karim", tekst: "Ze belden met de prijs voordat ze begonnen. Aan het eind klopte het bedrag precies.", sterren: 5 },
      { naam: "Anneke", tekst: "Auto om acht uur gebracht, om vier uur opgehaald. Ik kreeg ook uitleg over mijn banden.", sterren: 5 }
    ]
  },

  occasions: {
    titel: "Op zoek naar een andere auto?",
    tekst: "We hebben soms een paar occasions staan die we zelf hebben nagekeken.",
    knop: "Bekijk de occasions",
    link: "https://garagetolweide.example/occasions"
  },

  faq: [
    { v: "Hoe snel kan ik terecht?", a: "Voor een APK meestal binnen een paar dagen. Staat u stil of is het niet veilig om te rijden, bel dan even. Dan kijken we wat er vandaag nog kan." },
    { v: "Kan ik wachten tijdens de APK?", a: "Ja. De keuring duurt ongeveer drie kwartier. Er is koffie en wifi." },
    { v: "Wat als mijn auto wordt afgekeurd?", a: "Dan bellen we u met de punten en de prijs. U kiest of wij het maken. Daarna melden we de auto opnieuw aan." },
    { v: "Vervalt mijn fabrieksgarantie als ik hier kom?", a: "Nee. Wij werken volgens het schema van de fabrikant en houden het onderhoudsboekje bij." },
    { v: "Hoe kan ik betalen?", a: "Met pin of contant als u de auto ophaalt. Bedrijven kunnen op rekening betalen." }
  ],

  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bellen gaat het snelst. Liever niet? Vul het formulier in, dan bellen wij u.",
    belofte: "We bellen u dezelfde werkdag terug om een dag en tijd af te spreken."
  }
};

/* ============================ VELDEN VAN DIT SJABLOON ============================
Alleen wat het bedrijf zelf noemt invullen. Een veld of blok weglaten = het verdwijnt netjes van de pagina.

VERPLICHT
  naam              volledige bedrijfsnaam
  telefoon          zoals het op de pagina moet staan; vast of mobiel

STERK AANGERADEN
  plaats, adres     adres = ["Straat 1", "1234 AB Plaats"]; hieruit komt vanzelf de routeknop (opent Google Maps)
  openingstijden    { ma: ["08:00","17:30"], ... zo: null }. Altijd uu:mm. Middagpauze: [["08:00","12:00"],["13:00","17:30"]].
                    Tekst mag ook: za: "op afspraak". Weglaten = geen "nu open" en geen tijden.
  hero.foto         breed, minstens 1600 px. Zonder hero.foto wordt de eerste werkplaatsfoto gebruikt.
  diensten.items    [{ naam, tekst? , prijs?, prijsVoor? ("vanaf") }]

OPTIONEEL, ALGEMEEN
  kortNaam          korte naam voor het logo zonder afbeelding
  vak               standaard "Autogarage"; titelExtra = eigen tekst achter de naam in de paginatitel
  kleuren.merk      hoofdkleur als #rrggbb. Tekstkleur en contrast worden zelf uitgerekend, ook bij geel of lichtblauw
                    (dan worden de grote vlakken donker en blijft de kleur op knoppen en roldeur).
  logo              logo voor lichte achtergrond; logoVorm "breed" (standaard) of "icoon"; logoMetNaam: true zet de naam ernaast;
                    logoHoogte in px (standaard 44); logoWit = versie voor de donkere voet (anders de naam in tekst)
  telefoonIntl      "31612345678", alleen bij een 06: geeft WhatsApp-knoppen. whatsapp: false zet die uit. waTekst = knoptekst
  telBel            nummer om te bellen als dat anders is dan telefoon; telefoon2 = tweede nummer in contact
  email, kvk, btw   verschijnen in contact en onderaan
  adresExtra        regel onder het adres (parkeren, sleutelkluis); routeLink = eigen Google Maps-link
  gesloten          [{ van: "2026-12-24", tot: "2027-01-02", reden: "Kerstvakantie" }] telt mee in "nu open"
  feestdagenOpen    true = feestdagen tellen als gewone dag. Standaard: officiële feestdagen (zonder 5 mei en Goede Vrijdag) = gesloten
  openingNoot       regel onder de openingstijden
  ctaTekst          tekst van de afspraakknoppen (kort houden)
  keurmerken        [{ naam, sub?, logo? }] ALLEEN wat het bedrijf aantoonbaar heeft (BOVAG, RDW-erkend). keurmerkenTitel?

OPTIONEEL, PER BLOK
  hero              regels[1-2], tekst, fotoAlt, fotoPos, fotoPosMobiel, fotoMobiel (andere uitsnede), punten[2-4]
  diensten          titel, tekst, foto (staand), fotoPos, fotoAlt, noot, zonderPrijs (tekst als alleen deze dienst geen prijs heeft)
  werkwijze         titel, tekst, stappen[2-4] { naam, tekst?, tijd? }; zonder tijd komt er 1, 2, 3 te staan
  werkplaats        titel, tekst, items[1-6] { foto, label?, pos?, alt? }. Past zich aan op 1 t/m 6 foto's
  over              titel, tekst[], foto (staand), fotoPos, fotoPosMobiel, team[{ naam, rol?, foto? }]
  google            { score: "4,8", aantal: 63 }: alleen echt, wordt pas getoond vanaf 4,5 en alleen naast reviews
  reviews           titel, link (naar alle reviews), items[{ naam, tekst, sterren?, sub? }]. voorbeeld: true = label "voorbeeldreview" (demo)
  occasions         link (verplicht voor dit blok), titel, tekst, knop, foto
  faq               [{ v, a }]; faqTitel?
  afspraak          titel, tekst, onderwerpen[] (standaard de diensten), voorbeeld (grijze tekst), knop, belofte
=================================================================================== */

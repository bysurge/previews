// A. van Diessen Dakbedekkingen B.V., Valkenswaard. Bron: vandiessendak.nl (volledige crawl 10-12). Zie content.md.
// Google 4,1 uit 13: NIET getoond (onder 4,5), geen reviewteksten beschikbaar -> geen reviewblok.
// Alleen eigen foto's (dronefoto's van projecten, team, Robin). Projectnamen alleen waar de bestandsnaam het project noemt.
window.SITE = {
  naam: "Van Diessen Dakbedekkingen",
  kortNaam: "Van Diessen",
  plaats: "Valkenswaard",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Valkenswaard, specialist in platte daken sinds 1984",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 60,
  kleuren: { brand: "#14233f", accent: "#d0121b" },
  telefoon: "040 253 07 52",
  telefoonIntl: "31652212556",
  telBel: "+31402530752",
  email: "info@vandiessendak.nl",
  adres: ["Dragonder 33b", "5554 GM Valkenswaard"],
  kvk: "17083482",
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  waTekst: "App Robin",
  waContact: "App Robin, gerust met foto's",
  voetTekst: "Dakdekkers met een passie, sinds 1984. Platte daken in bitumen en kunststof, groendaken, zinkwerk en dakbeveiliging, voor particulieren en bedrijven.",

  hero: {
    regels: ["Platte daken,", "met passie gemaakt."],
    tekst: "Van een dakkapel tot een bedrijfshal van tienduizenden vierkante meters: A. van Diessen Dakbedekkingen maakt platte daken in bitumen en kunststof. Een familiebedrijf uit Valkenswaard, sinds 1984.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoPosMobiel: "50% 50%",
    fotoAlt: "Groendak tussen glazen gevels, aangelegd door Van Diessen Dakbedekkingen",
    donker: true,
    punten: ["Sinds 1984", "10 jaar garantie", "Zo'n 25 vakmensen"]
  },

  marquee: ["Bitumen", "PVC-dakbedekking", "Groendaken", "Daktuinen", "Zinkwerk", "Valbeveiliging", "Dakinspectie", "Onderhoudscontracten", "Lekkage service"],

  spoed: {
    titel: "Daklekkage? Meld het direct.",
    tekst: "Een lekkage komt altijd onverwacht. We repareren hem, maar kijken eerst goed naar de oorzaak, zodat het niet opnieuw gebeurt.",
    knop: "Bel 040 253 07 52"
  },

  intro: {
    kicker: "Dakdekkers met een passie",
    tekst: "Vakmanschap en service staan bij ons voorop. Voor particulieren en bedrijven maken we platte daken: nieuwbouw, renovatie en onderhoud.",
    stats: [
      { getal: "1984", label: "Opgericht" },
      { getal: "10 jaar", label: "Waterdichtheidsgarantie" },
      { getal: "± 25", label: "Medewerkers" },
      { getal: "2e", label: "Generatie" }
    ]
  },

  diensten: {
    titel: "Specialist in platte daken",
    tekst: "Onze kerntaak: platte daken in bitumen en kunststof, van kleine dakkapellen tot enorme bedrijfshallen. Pannendaken, schoorstenen, golfplaten en shingles doen we bewust niet.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen daken", foto: "img/branden.jpg", pos: "50% 60%",
        tekst: "Bitumen rollen, met speciale branders op het dak gebrand. Dat vraagt vakmanschap, en levert een dak met een lange levensduur.",
        punten: ["APP- en SBS-gemodificeerd bitumen", "Nieuwbouw en renovatie", "Van aanbouw tot bedrijfshal"] },
      { naam: "Kunststof daken (PVC)", foto: "img/pvc.jpg", pos: "50% 50%",
        tekst: "De meest gebruikte kunststof voor weerbestendige daken: sterk, UV-bestendig en in verschillende kleuren leverbaar.",
        punten: ["Wortelvast, ook voor daktuinen", "Beperkt onderhoud", "Lange levensduur en recyclebaar"] },
      { naam: "Groendaken en daktuinen", foto: "img/groendak.jpg", pos: "50% 50%",
        tekst: "Een daktuin kan tot wel 99% van het regenwater bufferen en ontlast zo het riool. Sedum, kruiden en mos, of zelfs struiken op de juiste constructie.",
        punten: ["Wortelbestendige onderlaag", "Extensief en intensief", "Dakbedekking gaat langer mee"] },
      { naam: "Zinkwerken", foto: "img/aanbouw.jpg", pos: "50% 55%",
        tekst: "Zinken deklijsten, met of zonder kraal, en zinken dakgoten en hemelwaterafvoeren bij nieuwbouw en renovatie.",
        punten: ["Deklijsten", "Dakgoten", "Hemelwaterafvoeren"] },
      { naam: "Dakinspectie en onderhoud", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Dakbehoud vraagt jaarlijks onderhoud. Na een inspectie krijgt u een overzichtelijke rapportage, en met een onderhoudscontract heeft u er geen omkijken meer naar.",
        punten: ["Jaarlijkse inspectie", "Heldere rapportage", "Onderhoudscontract"] },
      { naam: "Valbeveiliging", foto: "img/pvc2.jpg", pos: "50% 50%",
        tekst: "Railsystemen, staalkabeltrajecten, dakankers en hekwerken: we leveren, onderhouden en inspecteren valbeveiliging, op maat voor elk dak.",
        punten: ["Dakrandbeveiliging", "Inspectie en onderhoud", "Volgens de geldende normen"] }
    ],
    meer: [
      { naam: "Lekkage service", tekst: "Snel herstel, en eerst goed zoeken naar de oorzaak." },
      { naam: "Daglichtsystemen", tekst: "Natuurlijk daglicht via een lichtkoepel, tot wel 10 meter diep het gebouw in." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Projecten die het verschil maken",
    tekst: "Van het distributiecentrum van Bol.com tot een bungalow in Riethoven.",
    items: [
      { foto: "img/bol.jpg", label: "Bol.com", sub: "Waalwijk", pos: "50% 50%" },
      { foto: "img/groendak-glas.jpg", label: "Groendak tussen glasgevels", sub: "Bedrijfsproject", pos: "50% 60%" },
      { foto: "img/beauty.jpg", label: "Beauty Company", sub: "Veldhoven", pos: "50% 50%" },
      { foto: "img/riethoven.jpg", label: "Bungalow", sub: "Riethoven", pos: "50% 50%" },
      { foto: "img/echt.jpg", label: "Aanbouw", sub: "Echt", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Omdat wij staan voor kwaliteit",
    titel: "10 jaar garantie, op papier",
    tekst: "We werken met kwalitatief hoogwaardige producten. Daarom krijgt u na oplevering van een nieuw of gerenoveerd dak een garantiecertificaat, plus een onderhoudsaanbieding.",
    jaren: [
      { jaar: "10 jaar", tekst: "Waterdichtheidsgarantie op materiaal en uitvoering" }
    ],
    lijst: {
      titel: "Waarom kiezen voor Van Diessen",
      punten: ["Familiebedrijf sinds 1984", "Platte daken als specialisme", "Garantiecertificaat na oplevering", "Onderhoudscontracten mogelijk", "Particulier en zakelijk"]
    }
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Familiebedrijf, nu in de tweede generatie",
    tekst: [
      "In september 1984 begon Ad van Diessen zijn droom: een eigen dakdekkersbedrijf. Eerst vanuit twee garages in Veldhoven, met Marja aan de keukentafel voor de administratie. Via Zeelst verhuisde het bedrijf in 2008 naar de Dragonder in Valkenswaard.",
      "Zoon Robin begon met klusjes na schooltijd, werd dakdekker, voorman, uitvoerder en directeur, en zet het bedrijf sinds 2023 als eigenaar voort. Met zo'n 25 vakmensen, en dezelfde passie voor het vak."
    ],
    foto: "img/team.jpg", fotoPos: "50% 50%", fotoAlt: "Het team van Van Diessen Dakbedekkingen bij de bedrijfsbus",
    knop: "Neem contact op"
  },

  werkwijze: {
    titel: "Van inspectie tot garantiecertificaat",
    tekst: "Zo pakken we uw dak aan.",
    stappen: [
      { naam: "Kennismaking", tekst: "U vertelt wat er speelt. Bel, mail of stuur ons een bericht met foto's." },
      { naam: "Inspectie en advies", tekst: "We bekijken uw dak en vertellen wat er op korte en lange termijn moet gebeuren." },
      { naam: "Uitvoering", tekst: "Vakkundig en veilig uitgevoerd, met hoogwaardige materialen." },
      { naam: "Garantie en onderhoud", tekst: "U ontvangt een garantiecertificaat en een onderhoudsaanbieding." }
    ]
  },

  werkgebied: {
    titel: "Vanuit Valkenswaard, ook ver daarbuiten",
    tekst: "Een greep uit de plaatsen waar we daken maakten:",
    plaatsen: ["Valkenswaard", "Eindhoven", "Veldhoven", "Helmond", "Geldrop", "Hapert", "Bergeijk", "Riethoven", "Den Bosch", "Breda", "Waalwijk", "Maastricht"]
  },

  faq: [
    { v: "Doen jullie ook pannendaken?", a: "Nee. Onze kerntaak is platte daken in bitumen en kunststof, plus zinkwerk, groendaken en dakbeveiliging. Pannendaken, schoorstenen, golfplaten en shingles doen we niet." },
    { v: "Welke garantie krijg ik?", a: "Op een nieuw of gerenoveerd dak krijgt u 10 jaar waterdichtheidsgarantie op materiaal en uitvoering, vastgelegd in een garantiecertificaat." },
    { v: "Werken jullie ook voor particulieren?", a: "Ja. Naast bedrijven, gemeenten en woningbouwbedrijven werken we ook voor particulieren, van een aanbouw tot een bungalow." },
    { v: "Waarom jaarlijks onderhoud?", a: "Achterstallig onderhoud veroorzaakt slijtage en kan tot grote problemen leiden. Jaarlijks reinigen en kleine reparaties verlengen de levensduur van uw dak en verkleinen de kans op lekkage." },
    { v: "Ik heb een lekkage. Wat nu?", a: "Bel ons op 040 253 07 52 of mail info@vandiessendak.nl. We repareren de lekkage en zoeken eerst goed naar de oorzaak." }
  ],

  band: {
    foto: "img/hal.jpg", fotoPos: "50% 50%",
    titel: "Dakbehoud vraagt jaarlijks onderhoud",
    tekst: "Voor bedrijven, eigenaren van grote panden en VvE's is een jaarlijkse dakinspectie een must. Vraag een inspectie of onderhoudscontract aan."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er speelt: nieuwbouw, renovatie, onderhoud of een lekkage. Foto's van uw dak helpen ons om u snel verder te helpen.",
    onderwerpen: ["Nieuw dak", "Dakrenovatie", "Groendak of daktuin", "Zinkwerk", "Dakinspectie of onderhoud", "Valbeveiliging", "Lekkage", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw vervangen, ca. 25 m²",
    belofte: "10 jaar garantie op materiaal en uitvoering."
  }
};

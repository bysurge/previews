// RB Daktechniek (Alphen aan den Rijn). Bron: rbdaktechniek.nl (8-12) + Google (5,0 / 141, google.md). Zie content.md.
// Alleen eigen foto's (site-originelen + Google-profiel), geen stock.
window.SITE = {
  naam: "RB Daktechniek",
  plaats: "Alphen aan den Rijn",
  vak: "Dakdekker",
  titelExtra: "Platte daken in Alphen aan den Rijn en Zuid-Holland",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 50,
  logoOpFoto: "img/logo-op-foto.svg",
  logoWit: "img/logo-wit.svg",
  kleuren: { brand: "#0c2230", accent: "#1aa0d8" },
  telefoon: "06 52 04 52 81",
  telefoonIntl: "31652045281",
  telBel: "+31652045281",
  email: "info@rbdaktechniek.nl",
  adres: ["Van Velzenstraat 4", "2405 CV Alphen aan den Rijn"],
  kvk: "28101029",
  google: { score: "5,0", aantal: "141" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "WhatsApp",
  voetTekst: "Dakdekker in Alphen aan den Rijn, gespecialiseerd in platte en licht hellende daken met bitumineuze dakbedekking. Voor particulieren, bedrijven en VvE's in Zuid-Holland.",

  hero: {
    regels: ["Platte daken", "die weer jaren", "meegaan."],
    tekst: "RB Daktechniek uit Alphen aan den Rijn renoveert, repareert en onderhoudt platte daken met hoogwaardige bitumen. Van aanbouw tot universiteitsgebouw.",
    foto: "img/hero.jpg", fotoPos: "50% 62%", fotoPosMobiel: "50% 60%",
    fotoAlt: "Vernieuwd plat dak met zonnepanelen bij de Erasmus Universiteit Rotterdam",
    donker: true,
    punten: ["10 jaar garantie", "Ruim 25 jaar ervaring", "Eén vast aanspreekpunt"]
  },

  marquee: ["Dakrenovatie", "Bitumen", "APP en SBS", "Daklekkage", "Dakinspectie", "Dakonderhoud", "Dakkapellen", "Witte daken", "Voorbereid op zonnepanelen"],

  spoed: {
    titel: "Lekkage aan uw platte dak?",
    tekst: "Lekkagemeldingen krijgen bij ons voorrang. Bel direct, of stuur een foto van de situatie via WhatsApp.",
    knop: "Bel 06 52 04 52 81"
  },

  intro: {
    kicker: "Over RB Daktechniek",
    tekst: "Echt gevestigd in Alphen aan den Rijn, en daardoor snel ter plaatse. We werken uitsluitend met bitumineuze dakbedekking: daar zit al onze kennis en ervaring in. U heeft één aanspreekpunt, van de eerste inspectie tot de oplevering.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google, uit 141 reviews" },
      { getal: "10 jaar", label: "Garantie op het geleverde werk" },
      { getal: "25+", label: "Jaar ervaring in dakbedekking" },
      { getal: "KOMO", label: "Gecertificeerde materialen" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Voor particulieren, bedrijven en Verenigingen van Eigenaren. Eerlijk advies over wat uw dak écht nodig heeft.",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "Is uw dakbedekking op of wilt u beter isoleren? We overlagen het bestaande dak als dat kan, of bouwen het helemaal opnieuw op, met hoogwaardige APP- of SBS-bitumen.",
        punten: ["Vaak tweelaags, extra zekerheid", "PIR-isolatie volgens de huidige normen", "Klaar voor zonnepanelen"] },
      { naam: "Daklekkage", foto: "img/lekkage.jpg", pos: "50% 50%",
        tekst: "Waar het binnen lekt, zit het lek vaak niet. We zoeken de echte oorzaak en repareren die duurzaam, zodat het probleem niet terugkomt.",
        punten: ["Lekkages krijgen voorrang", "Herstel én advies om nieuwe lekkage te voorkomen"] },
      { naam: "Inspectie en onderhoud", foto: "img/inspectie.jpg", pos: "50% 45%",
        tekst: "Een goed onderhouden bitumen dak gaat 25 jaar of langer mee. Met een onderhoudscontract komen we (half)jaarlijks langs en houden we uw dak in topconditie.",
        punten: ["Dakvlak en afvoeren reinigen", "Naden, randen en loodslabben nalopen", "Advies over de resterende levensduur"] },
      { naam: "Aanbouw, dakkapel en garage", foto: "img/aanbouw.jpg", pos: "50% 50%",
        tekst: "Kleine daken vragen net zoveel precisie. Een aanbouw overlagen we vaak in één werkdag, terwijl u gewoon thuis blijft.",
        punten: ["Strak afgewerkt met aluminium daktrimmen", "Minder afval door overlagen"] }
    ],
    meer: [
      { naam: "Witte dakbedekking", tekst: "Reflecterend bitumen houdt de bovenverdieping koeler en is ideaal onder zonnepanelen." },
      { naam: "Wortelwerend dak", tekst: "De juiste basis voor een sedum- of groendak, zonder risico op wortelschade." },
      { naam: "Zakelijk en VvE", tekst: "Van winkelpand tot bedrijfshal van 1800 m²: scherpe prijzen bij grote oppervlakten." },
      { naam: "Voorbereiding zonnepanelen", tekst: "Eerst een dak dat er weer jaren tegen kan, dan pas de panelen erop." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken waar we trots op zijn",
    tekst: "Van het clubhuis om de hoek tot de daken van een universiteit.",
    items: [
      { foto: "img/erasmus.jpg", label: "Erasmus Universiteit", sub: "Rotterdam, meerdere daken op hoogte", pos: "50% 55%" },
      { foto: "img/ah-katwijk.jpg", label: "Albert Heijn", sub: "Katwijk, winkel en magazijn", pos: "50% 40%" },
      { foto: "img/tean.jpg", label: "Tennisvereniging TEAN", sub: "Alphen aan den Rijn", pos: "50% 45%" },
      { foto: "img/witte-daken.jpg", label: "Drie woningen, wit bitumen", sub: "Alphen aan den Rijn", pos: "50% 40%" },
      { foto: "img/leiden.jpg", label: "Woning, compleet nieuw dak", sub: "Leiden", pos: "50% 45%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijk vooraf, netjes uitgevoerd.",
    foto: "img/zonnepanelen.jpg", fotoPos: "50% 50%", fotoAlt: "Vernieuwd plat dak van een woonhuis in Alphen aan den Rijn, klaar voor zonnepanelen",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of mail. Stuur gerust een paar foto's van uw dak mee." },
      { naam: "Inspectie", tekst: "We komen langs, bekijken het hele dak en vertellen eerlijk wat er nodig is." },
      { naam: "Offerte op maat", tekst: "Snel een overzichtelijke offerte, zonder verrassingen achteraf." },
      { naam: "Uitvoering", tekst: "Op de afgesproken dag, netjes en veilig. Na afloop ruimen we alles op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Op zaterdag lekkage gemeld en op maandagochtend stond Ralph op de stoep. … Had snel een offerte voor een redelijke prijs. En binnen twee weken had ik een nieuw dak.", naam: "Ton van der P." },
      { tekst: "Ralph heeft de laatste jaren meerdere renovatie projecten uitgevoerd bij ons op de EUR waarover wij zeer tevreden zijn. … Kortom: betrouwbare en vakkundige dakdekker die je prima een opdracht kan meegeven.", naam: "Mattijs Doorten, Van Wijnen Vastgoedbeheer" },
      { tekst: "Bij Ralph hadden we meteen een goed gevoel door zijn ruime ervaring en fijne manier van communiceren, en hij maakte een aantrekkelijke offerte voor ons op. We zijn erg blij met het eindresultaat.", naam: "Koepel" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Uw dakdekker uit Alphen aan den Rijn",
    rol: "RB Daktechniek, Van Velzenstraat 4",
    tekst: [
      "Met ruim vijfentwintig jaar ervaring in dakbedekking weten we precies hoe een plat dak moet worden opgebouwd. We kiezen bewust voor bitumen: robuust, goed te repareren en met een lange levensduur.",
      "We luisteren naar uw wensen, houden rekening met uw budget en werken alleen met materialen met een KOMO-attest. Op ons werk krijgt u 10 jaar garantie."
    ],
    foto: "img/ralph.jpg", fotoPos: "50% 60%", fotoAlt: "Dakdekker van RB Daktechniek aan het werk op een plat dak",
    knop: "Stuur een bericht"
  },

  faq: [
    { v: "Werken jullie ook met EPDM of PVC?", a: "Nee, we hebben ons bewust gespecialiseerd in bitumineuze dakbedekking (APP en SBS). Vaak leggen we een tweelaags systeem: raakt de toplaag beschadigd, dan is het dak nog steeds waterdicht." },
    { v: "Moet mijn oude dak er helemaal af?", a: "Niet altijd. Is de bestaande dakbedekking nog in redelijke staat, dan kunnen we overlagen. Dat is sneller, goedkoper en geeft minder afval. Bij de inspectie vertellen we eerlijk wat het beste is." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Met een goede opbouw, vakkundige verwerking en regelmatig onderhoud zo'n 25 tot 40 jaar. Dat is een indicatie: de staat van het dak bepaalt wanneer renovatie nodig is." },
    { v: "Kunnen er daarna zonnepanelen op?", a: "Ja. We bereiden het dak er vaak direct op voor, bijvoorbeeld met APP-bitumen met leislag of witte reflecterende dakbedekking." },
    { v: "Doen jullie ook kleine klussen?", a: "Zeker. Een dakkapel, garage of schuurdak krijgt dezelfde zorg als een groot bedrijfsdak." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 55%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Laat het nakijken voordat het gaat lekken. U krijgt eerlijk advies en een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, foto's sturen helpt ons op weg.",
    onderwerpen: ["Dakrenovatie", "Lekkage", "Dakinspectie", "Onderhoudscontract", "Dakkapel of aanbouw", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 20 m², lekt bij de lichtkoepel",
    belofte: "We nemen snel contact met u op."
  }
};

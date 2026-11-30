// Heko Dakbedekkingsbedrijf (Hendrik-Ido-Ambacht). Bron: heko.nl + Google (4,1 / 15, dakdekkers/google/heko.json). Zie content.md.
// Alle foto's zijn eigen foto's van hun site en Google-profiel, geen stock. Score 4,1 < 4,5: bewust geen google-veld (sjabloon toont 5 sterren).
window.SITE = {
  naam: "Heko Dakbedekkingsbedrijf",
  kortNaam: "Heko",
  plaats: "Hendrik-Ido-Ambacht",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 34,
  kleuren: { brand: "#0f2a44", accent: "#2b9ad6" },
  telefoon: "078 681 35 38",
  telBel: "+31786813538",
  whatsapp: false,
  email: "info@heko.nl",
  adres: ["Veersedijk 49", "3341 LL Hendrik-Ido-Ambacht"],
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  voetTekst: "Familiebedrijf in dakbedekking sinds 1964. Platte daken in bitumen, EPDM en PVC, groendaken, onderhoud en renovatie. Met eigen dakwinkel in Hendrik-Ido-Ambacht.",

  hero: {
    regels: ["IJzersterk", "in waterdichte", "daken."],
    tekst: "Inspectie, onderhoud en renovatie van platte daken. Voor particulieren, bedrijven en overheid, vanuit Hendrik-Ido-Ambacht.",
    foto: "img/hero.jpg", fotoPos: "50% 55%", fotoPosMobiel: "62% 50%",
    donker: true,
    fotoAlt: "Het pand van Heko Dakbedekkingsbedrijf aan de Veersedijk in Hendrik-Ido-Ambacht",
    punten: ["Sinds 1964", "IKO® Premium Partner", "VCA en KOMO BRL 4702"]
  },

  marquee: ["Bitumen", "EPDM", "PVC", "Groendaken", "Dakinspectie", "Dakonderhoud", "Dakrenovatie", "Zonnepanelen", "Dakwinkel"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bel ons direct, ook voor spoed. Buiten kantoortijd kunt u de voicemail inspreken; die luisteren we regelmatig af.",
    knop: "Bel 078 681 35 38"
  },

  intro: {
    kicker: "Over Heko",
    tekst: "Al sinds 1964 maken we daken waterdicht. Wat begon met drie man is nu een team van ruim tien ervaren dakdekkers. Van een garagedak tot een gemeentehuis: elk dak krijgt dezelfde aandacht en hetzelfde vakmanschap.",
    stats: [
      { getal: "1964", label: "Familiebedrijf sinds" },
      { getal: "10+", label: "Ervaren vakmensen" },
      { getal: "14", label: "Dakspecialisten samen in Toplevel" },
      { getal: "06:00", label: "Op werkdagen al bereikbaar" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd en aangesloten",
  keurmerken: [
    { naam: "VCA", sub: "Veilig werken", logo: "img/vca.png" },
    { naam: "KOMO", sub: "Procescertificaat BRL 4702", logo: "img/komo.png" },
    { naam: "Toplevel", sub: "14 dakspecialisten in Nederland", logo: "img/toplevel.png" },
    { naam: "Vebidak", sub: "Vereniging Dakbedekkingsbranche", logo: "img/vebidak.png" }
  ],

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Eerlijk en objectief advies, en een offerte waarin tot in detail staat wat er gebeurt. Zo komt u niet voor verrassingen te staan.",
    items: [
      { naam: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "Twijfelt u aan uw dak, of koopt u een woning of bedrijfspand? We bekijken de staat van het dak, controleren op lekkage en condens en schatten de resterende levensduur.",
        punten: ["Rapport met aanbevelingen", "Rookmachine voor verborgen lekkages", "Daarna een vrijblijvende offerte"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Wie zijn dak op tijd laat nakijken, voorkomt schade en dure renovaties. Bij een onderhoudscontract komen we in de afgesproken periode vanzelf langs.",
        punten: ["Dak schoonmaken, afvoeren ontstoppen", "Kleine reparaties direct", "Bijzonderheden schriftelijk gemeld"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 40%",
        tekst: "Complete renovaties, van één woning tot een heel woningblok. Naast de dakbedekking regelen we ook het loodgieters-, steiger- en timmerwerk.",
        punten: ["Eén aanspreekpunt", "Bouwfysische en windbelastingsberekening", "Ook historische gebouwen"] },
      { naam: "Bitumen, EPDM en PVC", foto: "img/kunststof.jpg", pos: "50% 50%",
        tekst: "We werken met de daksystemen van IKO en Soprema. Voor bitumen kiezen we bij voorkeur APP: uv-bestendig en lang mee. Ook EPDM en PVC leggen we vakkundig.",
        punten: ["IKO® Premium Partner", "Carrara-toplaag onder zonnepanelen", "Advies over het juiste systeem"] }
    ],
    meer: [
      { naam: "Groendaken", tekst: "Samen met vaste hoveniers leggen we sedum- en daktuinen aan, voor particulier, VvE en aannemer." },
      { naam: "Zonnepanelen", tekst: "Als we toch op uw dak staan: we regelen ook de zonnepanelen en rekenen de terugverdientijd met u door." },
      { naam: "Dakwinkel", tekst: "Dakmaterialen afhalen in Hendrik-Ido-Ambacht, op werkdagen van 06:00 tot 17:00. Gereedschap huren kan ook." },
      { naam: "Zakelijk en overheid", tekst: "Aannemers, gemeenten, woningcorporaties en overheidsinstellingen werken al jaren met ons." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Referenties",
    titel: "Daken waar we trots op zijn",
    tekst: "Een greep uit ons werk, van gemeentehuis tot vestingwerk.",
    items: [
      { foto: "img/lansingerland.jpg", label: "Gemeentehuis, PVC", sub: "Lansingerland", pos: "50% 50%" },
      { foto: "img/fort-altena.jpg", label: "Fort Altena, EPDM", sub: "Werkendam" },
      { foto: "img/zoetermeer.jpg", label: "Welzijnscluster, EPDM en groendak", sub: "Zoetermeer" },
      { foto: "img/hulst.jpg", label: "Basiliek", sub: "Hulst" },
      { foto: "img/breda.jpg", label: "Jong Wonen, EPDM", sub: "Breda" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk vooraf, vakkundig uitgevoerd.",
    foto: "img/pand.jpg", fotoPos: "50% 60%", fotoAlt: "De bussen van Heko voor het pand in Hendrik-Ido-Ambacht",
    stappen: [
      { naam: "Contact", tekst: "Bel of mail ons. Stuur gerust de grootte van uw dak en foto's van voor- en achterzijde mee." },
      { naam: "Inspectie", tekst: "We bekijken het dak en leggen de staat vast in een rapport met aanbevelingen." },
      { naam: "Uitgebreide offerte", tekst: "U krijgt tot in detail te zien welke werkzaamheden nodig zijn. Vrijblijvend." },
      { naam: "Uitvoering", tekst: "Door onze eigen vakmensen, met materialen van IKO en Soprema." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Top bedrijf die ons super hebben geholpen na gigantische stormschade. Hebben tijd gemaakt voor ons om een hele goede noodreparatie uit te voeren. Betrouwbaar, snel en aanpakkers. Aanrader!", naam: "Max R." },
      { tekst: "Vanochtend gebeld met de vraag of er iemand langs kon komen omdat onze dakgoot … behoorlijk lek bleek te zijn. … Nog vanmiddag is er een monteur geweest die het probleem meteen heeft verholpen.", naam: "Jan H." },
      { tekst: "Beste en eerlijk bedrijf. Dóen wat ze beloven voor heel redelijke prijs.", naam: "Arie van L." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Familiebedrijf sinds 1964",
    rol: "Heko Dakbedekkingsbedrijf, Hendrik-Ido-Ambacht",
    tekst: [
      "In 1964 begon Lambert Luchies Heko in Hendrik-Ido-Ambacht, met drie medewerkers. Sindsdien groeide het bedrijf gestaag tot een team van ruim tien vakmensen met veel ervaring.",
      "We werken voor aannemers, gemeenten, woningcorporaties en overheid, en houden een aantal historische gebouwen elk jaar in onderhoud. Maar een dakkapel of garage krijgt bij ons evenveel aandacht als een groot project."
    ],
    foto: "img/vroeger.jpg", fotoPos: "50% 60%", fotoAlt: "Bestelbussen van Heko voor een oud pand",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Doen jullie ook kleine klussen voor particulieren?", a: "Ja. Een dakkapel, garage of schuur krijgt evenveel aandacht en vakmanschap als een groot project." },
    { v: "Wat houdt een dakinspectie in?", a: "We bekijken de staat van het dak, controleren op lekkage en condens en schatten de resterende levensduur. Verborgen lekkages zoeken we zo nodig met een rookmachine. U krijgt een rapport met aanbevelingen en een vrijblijvende offerte." },
    { v: "Wat doen jullie bij een servicebeurt?", a: "We maken het dak schoon, ontstoppen de afvoeren, inspecteren op gebreken en voeren kleine reparaties direct uit. Voor grotere reparaties nemen we eerst contact met u op." },
    { v: "Kan ik bij jullie ook dakmaterialen kopen?", a: "Ja, in onze dakwinkel in Hendrik-Ido-Ambacht, op werkdagen van 06:00 tot 17:00. Van dakrollen en isolatieplaten tot loodband en hemelwaterafvoer. Gereedschap huren kan ook." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 06:00 tot 17:00. Daarbuiten kunt u de voicemail inspreken, of mailen naar service@heko.nl." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Laat het vakkundig inspecteren. U krijgt eerlijk advies en een duidelijke, vrijblijvende offerte."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of mailen kan ook.",
    onderwerpen: ["Dakinspectie", "Lekkage", "Dakonderhoud", "Dakrenovatie", "Groendak", "Dakwinkel", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw, ongeveer 25 m², er blijft water op staan",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

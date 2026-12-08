// Bubberman Dakbedekking B.V. (Rijswijk). Bron: bubbermandakbedekking.nl (8-12) + Google (4,4 / 57, score bewust niet getoond). Zie content.md.
// Alleen eigen foto's (site + Google-profiel). Geen 06 op de site: geen WhatsApp-knoppen.
window.SITE = {
  naam: "Bubberman Dakbedekking",
  kortNaam: "Bubberman",
  plaats: "Rijswijk",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Rijswijk en regio Haaglanden",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo.svg",
  logoHoogte: 48,
  kleuren: { brand: "#6e0f18", accent: "#f2d31b" },
  telefoon: "070 390 59 52",
  telefoonIntl: "31703905952",
  telBel: "+31703905952",
  whatsapp: false,
  email: "info@bubbermandakbedekking.nl",
  adres: ["Cobbenhagenstraat 8", "2288 ET Rijswijk"],
  navCta: "Offerte aanvragen",
  ctaTekst: "Vrijblijvende offerte",
  voetTekst: "Familiebedrijf sinds 1992. Nieuwe daken, dakrenovatie, onderhoud en reparatie, van platte daken tot leien en zink. Lid van VEBIDAK. Werkgebied regio Haaglanden.",

  hero: {
    regels: ["Daken maken,", "sinds 1992."],
    tekst: "Van een lekkend plat dak tot een monumentaal leien dak: het familiebedrijf Bubberman pakt het met plezier en vakmanschap aan. Voor woningen, bedrijven en VvE's in heel Haaglanden.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Bussen en kraan van Bubberman bij een herenhuis in Den Haag",
    donker: true,
    punten: ["Familiebedrijf sinds 1992", "Lid van VEBIDAK", "Heldere offerte met garantie per onderdeel"]
  },

  marquee: ["Dakrenovatie", "Nieuwe daken", "Leien daken", "Zink en roevendaken", "Groendaken", "Dakinspectie", "Witte daken", "Dakterrassen", "Valbeveiliging"],

  spoed: {
    titel: "Lekkage? Meld het direct.",
    tekst: "Bel ons of stuur een melding met foto's. Binnen 48 uur heeft u een voorstel voor een afspraak.",
    knop: "Bel 070 390 59 52"
  },

  intro: {
    kicker: "Dakdekker in Haaglanden",
    tekst: "Al meer dan dertig jaar is het dak ons werkterrein. We werken aan allerlei soorten daken, in de nieuwbouw en in de renovatie. Vakkennis, goed materiaal en een geweldig team.",
    stats: [
      { getal: "1992", label: "Familiebedrijf sinds" },
      { getal: "30+ jaar", label: "Ervaring met daken" },
      { getal: "48 uur", label: "Voorstel bij een lekkage" },
      { getal: "VEBIDAK", label: "Lid van de branchevereniging" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Van gewone daken tot groendaken, van roevendaken tot leien daken en van zonnepanelen tot witte daken.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "Is het dak aan het eind van zijn levensduur? Eerst inspecteren we grondig. Soms is reparatie genoeg, anders vernieuwen we het dak en kunt u weer tientallen jaren vooruit.",
        punten: ["Plat en hellend", "Eerst inspectie", "Garantie per onderdeel"] },
      { naam: "Nieuwe daken", foto: "img/nieuw.jpg", pos: "50% 50%",
        tekst: "Platte of hellende daken voor nieuwbouw. We denken mee over isolatie, dakbedekking en extra's als een groendak, dakterras of zonnepanelen.",
        punten: ["Meedenkend advies", "Isolatie", "Groendak of dakterras"] },
      { naam: "Leien daken", foto: "img/leien.jpg", pos: "50% 45%",
        tekst: "Klassiek of modern, in natuurlei of kunstlei. Duurzaam, weer- en windbestendig en in meer kleuren dan alleen grijs.",
        punten: ["Natuurleien", "Kunstleien", "Monumentale panden"] },
      { naam: "Zink en roevendaken", foto: "img/zink.jpg", pos: "50% 50%",
        tekst: "Ambachtelijk zinkwerk, van roevendaken op statige panden tot goten, dakkapellen en ornamenten.",
        punten: ["Roevendaken", "Zinken details", "Ambachtelijk"] },
      { naam: "Dakinspectie en asbest", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "We kijken naar dakopbouw, isolatie, materialen, bevestiging, dakbedekking en randstroken. Asbest? We regelen het hele traject, van inventarisatie tot nieuw dak.",
        punten: ["Onderhoud plannen", "Asbestinventarisatie", "Sanering en nieuw dak"] },
      { naam: "Groendaken", foto: "img/groen.jpg", pos: "50% 55%",
        tekst: "Een groen dak houdt water vast, isoleert een beetje en brengt natuur terug in de stad. Ook witte daken en dakterrassen horen bij ons werk.",
        punten: ["Groendaken", "Witte daken", "Dakterrassen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk in Haaglanden",
    tekst: "Van torenspits tot bedrijfsdak: een greep uit onze projecten.",
    items: [
      { foto: "img/p1.jpg", label: "Leien en zink op een torenspits", sub: "Leien dak", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Pannendak met nieuw plat dak", sub: "Dakrenovatie", pos: "50% 55%" },
      { foto: "img/p3.jpg", label: "Zinken ornament, ambachtelijk gemaakt", sub: "Zinkwerk", pos: "50% 50%" },
      { foto: "img/p4.jpg", label: "Zinkwerk rond lichtkoepels", sub: "Zink", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Groot bedrijfsdak in uitvoering", sub: "Plat dak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijkheid en transparantie lopen als een rode draad door ons werk. Verrassingen sluiten we uit.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekkers van Bubberman aan het werk op een dak",
    stappen: [
      { naam: "Vrijblijvend advies", tekst: "We komen langs, bekijken uw dak en bespreken wat er mogelijk is." },
      { naam: "Heldere offerte", tekst: "Per onderdeel ziet u of er garantie op zit en voor hoe lang. Zo weet u precies waar u aan toe bent." },
      { naam: "Vakkundig uitgevoerd", tekst: "Onze eigen dakdekkers voeren het werk uit, veilig en met goed materiaal." },
      { naam: "Nazorg", tekst: "Na afloop bellen we na over het resultaat. Zo hoort het." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Plat dak vervangen en geïsoleerd. Heldere offerte, uitstekend team van vakmensen die de klus klaren. Factuur precies conform offerte. Goed bereikbaar en heldere communicatie.", naam: "Jan van R." },
      { tekst: "Prima communicatie vooraf over de te verrichten werkzaamheden en de planning, maar ook de nazorg achteraf door na te bellen over het bereikte resultaat is gewoon echt goed.", naam: "Kees H." },
      { tekst: "Wij hebben ons dak in het Statenkwartier weer in ere hersteld met een mooi leien dak. Voor de start van het project kregen wij goed en professioneel advies over de oplossingsmogelijkheden.", naam: "Ferdinand L." },
      { tekst: "Ze werken goed, snel en bovendien netjes. Alles na de klus keurig opgeruimd en de oude goot afgevoerd. De communicatie met het kantoor verliep eveneens goed.", naam: "Tieny B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Samen daken maken",
    rol: "Familiebedrijf sinds 1992",
    tekst: [
      "Bubberman Dakbedekking bestaat al meer dan dertig jaar. Als familiebedrijf maken we kwalitatief hoogwaardige daken, van nieuwe daken en renovatie tot het volledige onderhoud en reparatie.",
      "Ons werkgebied is de regio Haaglanden, maar voor mooie projecten gaan we ook graag daarbuiten. We werken voor particulieren, bedrijven, VvE's en woningcorporaties, en we zijn lid van de branchevereniging VEBIDAK."
    ],
    foto: "img/over.jpg", fotoPos: "50% 60%", fotoAlt: "Bedrijfsbussen van Bubberman Dakbedekking"
  },

  werkgebied: {
    titel: "Regio Haaglanden",
    tekst: "Vanuit Rijswijk werken we in de hele regio Haaglanden. Voor interessante projecten maken we graag een uitstap daarbuiten.",
    plaatsen: ["Rijswijk", "Den Haag", "Regio Haaglanden"]
  },

  faq: [
    { v: "Moet mijn dak helemaal vernieuwd worden?", a: "Niet altijd. We doen eerst een uitgebreide inspectie. Soms is een reparatie voldoende; is dat geen oplossing, dan adviseren we een renovatie." },
    { v: "Krijg ik garantie?", a: "Ja. In de offerte staat per onderdeel of er garantie op zit en voor welke periode. Bij een dakrenovatie bijvoorbeeld tien jaar." },
    { v: "Wat doen jullie bij een lekkage?", a: "Meld de lekkage telefonisch of via het formulier, gerust met foto's. Binnen 48 uur krijgt u een voorstel voor een afspraak." },
    { v: "Verwijderen jullie ook asbest?", a: "Ja. We verzorgen het hele traject: asbestinventarisatie en rapport, sloopvergunning, sanering en afvoer, en het nieuwe dak." },
    { v: "Werken jullie ook voor VvE's en bedrijven?", a: "Zeker. Particulieren, bedrijven, VvE's en woningcorporaties weten wat ze aan ons hebben." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Benieuwd wat we voor uw dak kunnen doen?",
    tekst: "Plan een vrijblijvende afspraak. We komen langs en maken een heldere offerte."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen kan ook.",
    onderwerpen: ["Lekkage", "Dakrenovatie", "Nieuw dak", "Leien dak", "Zinkwerk", "Dakinspectie", "Asbest", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: ons platte dak is ruim 25 jaar oud en lekt bij de dakrand",
    belofte: "Bij een lekkage binnen 48 uur een voorstel voor een afspraak."
  }
};

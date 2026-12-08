// Dakdekkersbedrijf Hans Top en Zoon (Groningen). Bron: hanstop.nl (8-12) + Google (4,4 / 40, score niet getoond want < 4,5).
// Alleen eigen foto's (site + Google-profiel). Hero = dakdekker aan het branden langs de gevel.
window.SITE = {
  naam: "Dakdekkersbedrijf Hans Top en Zoon",
  kortNaam: "Hans Top en Zoon",
  plaats: "Groningen",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Groningen, Friesland en Drenthe",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.svg",
  logoOpFoto: "img/logo-wit.svg",
  logoHoogte: 46,
  kleuren: { brand: "#17191d", accent: "#d81e1e" },
  telefoon: "06 12 84 27 19",
  telefoonIntl: "31612842719",
  telBel: "+31612842719",
  email: "info@hanstop.nl",
  adres: ["Melisseweg 79", "9731 BM Groningen"],
  kvk: "64955486",
  navCta: "Offerte aanvragen",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App Hans",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dé dakdekkers uit Groningen. Bitumen dakbedekking, dakreparatie, onderhoud, inspectie, isolatie en lichtkoepels. 10 jaar garantie met certificaat.",

  hero: {
    regels: ["Uw dak", "is ons vak."],
    tekst: "Vader en zoon, Hans en Ruben Top: al meer dan 40 jaar dakwerk in Groningen, Friesland en Drenthe. Platte daken, reparaties en onderhoud, met 10 jaar garantie.",
    foto: "img/hero.jpg", fotoPos: "50% 45%",
    fotoPosMobiel: "38% 50%",
    fotoAlt: "Nieuwe dakbedekking wordt langs de gevel vastgebrand",
    donker: true,
    badge: "10 jaar garantie met certificaat",
    punten: ["Meer dan 40 jaar ervaring", "Gratis dakinspectie", "Offerte binnen drie werkdagen"]
  },

  marquee: ["Bitumen dakbedekking", "Platte daken", "Dakreparatie", "Daklekkage", "Dakonderhoud", "Dakinspectie", "Dakisolatie", "Lichtkoepels", "Dakramen", "Zinken daken"],

  spoed: {
    titel: "Lekkage? Wacht er niet mee.",
    tekst: "Een kleine lekkage kan snel grote schade geven. Neem zo snel mogelijk contact op, dan komen we kijken en herstellen het. Na de reparatie krijgt u een certificaat met tot 10 jaar garantie.",
    knop: "Bel 06 12 84 27 19"
  },

  intro: {
    kicker: "Dé dakdekkers uit Groningen",
    tekst: "Een hecht familiebedrijf dat feilloos op elkaar is ingewerkt. Er is weinig wat we als dakdekkers nog niet hebben gezien of gelegd. Daarom komen we eerst kijken, maken we een eerlijke berekening en stemmen we onze agenda af op die van u.",
    stats: [
      { getal: "40+", label: "Jaar ervaring" },
      { getal: "10 jaar", label: "Garantie met certificaat" },
      { getal: "Gratis", label: "Dakinspectie" },
      { getal: "3 dagen", label: "Offerte in huis" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Voor particulieren en bedrijven, van een garagedak tot een groot bedrijfspand.",
    items: [
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 40%",
        tekst: "Storm, regen, vorst of gewoon ouderdom: een dak kan altijd gaan lekken. We komen zo snel mogelijk om de lekkage te herstellen, voordat het erger wordt.",
        punten: ["Snel ter plaatse", "Ook bij schimmel of vochtgeur", "Certificaat na reparatie"] },
      { naam: "Bitumen dakbedekking", foto: "img/dakbedekking.jpg", pos: "50% 50%",
        tekst: "Nieuwbouw of renovatie: we leggen platte en licht hellende daken met bitumen (APP of SBS), en ook kunststof dakbedekking. Volgens de laatste regels en technieken.",
        punten: ["10 jaar garantie met certificaat", "Woning of bedrijfspand", "Duidelijke offerte vooraf"] },
      { naam: "Gratis dakinspectie", foto: "img/inspectie.jpg", pos: "50% 40%",
        tekst: "Twijfelt u of uw dak nog mee kan? We komen gratis kijken, maken foto's van eventuele gebreken en laten u precies zien wat er speelt.",
        punten: ["Gratis en vrijblijvend", "Met foto's van gebreken", "Offerte binnen drie werkdagen"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 40%",
        tekst: "Met een onderhoudscontract inspecteren we uw dak elk jaar en halen we bladeren en vuil weg. Zo gaat uw dak veel langer mee, ook als wij het niet hebben gelegd.",
        punten: ["Jaarlijkse controle", "Kleine gebreken direct hersteld", "Ook voor bestaande daken"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 55%",
        tekst: "Een goed geïsoleerd plat dak houdt de warmte binnen. We isoleren uw dak volgens de geldende isolatiewaarden, zodat u flink bespaart op de energierekening.",
        punten: ["Lagere energiekosten", "Volgens de wettelijke waarden", "Woning, aanbouw of bijgebouw"] },
      { naam: "Lichtkoepels en dakramen", foto: "img/lichtkoepel.jpg", pos: "50% 45%",
        tekst: "Meer daglicht in uw aanbouw, overloop of keuken. Lichtkoepels en dakramen in kunststof of hout, in veel maten, en altijd waterdicht ingewerkt.",
        punten: ["Kunststof of hout", "Dubbelwandig, goed isolerend", "Waterdicht ingewerkt"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Op de daken van Groningen",
    tekst: "Een greep uit ons werk, van de binnenstad tot de dorpen eromheen.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe dakbedekking in de binnenstad", sub: "Bitumen", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Dakbedekking branden", sub: "Plat dak", pos: "50% 50%" },
      { foto: "img/p3.jpg", label: "Groot plat dak in uitvoering", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/p4.jpg", label: "Hoog boven de stad", sub: "Onderhoud", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Strak opgeleverd", sub: "Aanbouw", pos: "50% 55%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Duidelijk, eerlijk en in overleg. Onze agenda past zich aan op die van u.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Bitumen dakbedekking wordt met de brander vastgezet",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. We nemen zo snel mogelijk contact met u op." },
      { naam: "We komen kijken", tekst: "Meestal komen we eerst langs, zodat we de huidige en gewenste situatie goed voor ogen hebben." },
      { naam: "Heldere offerte", tekst: "Binnen drie werkdagen een duidelijke offerte, zonder verrassingen achteraf." },
      { naam: "Vakwerk met garantie", tekst: "We plannen het werk in overleg, ook 's avonds of op zaterdag. Met 10 jaar garantie en certificaat." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "'S middags kwamen ze langs voor een inspectie. En 's avonds de offerte in de mail. Waar vind je deze snelle service nog. … Het is snel, professioneel en superstrak uitgevoerd.", naam: "Roel de H." },
      { tekst: "Ruben heeft bij ons de schuur en uitbouw voorzien van een perfecte nieuwe dakbedekking die er niet alleen superstrak bij ligt, maar waar we de komende 10 jaar ook gewoon nog garantie op hebben.", naam: "Lo" },
      { tekst: "Ze reageren onmiddellijk op meldingen omtrent lekkages e.d. En komen hun afspraken na, zeer betrouwbaar. … Hun naam is Top, en ze zijn ook Top", naam: "Harry A." },
      { tekst: "We zijn er zeer tevreden over, deze heren werken keihard door, en hebben een zeer net dak afgeleverd!", naam: "Eduard P." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een man een man, een woord een woord",
    tekst: [
      "Dat is het motto van Hans Top. Met meer dan 40 jaar ervaring heeft hij zo'n beetje elk soort dak en goot in handen gehad. \"Elk dak is weer anders. Als je zegt dat je iets goed doet, dan moet je dat ook nakomen.\"",
      "Zoon Ruben werkt sinds 2011 als dakdekker in het bedrijf, na zijn opleiding installatietechniek met als specialisatie dakbedekkingen. Sinds 2016 heet het bedrijf Dakdekkersbedrijf Hans Top en Zoon.",
      "Omdat niet iedereen overdag thuis kan zijn, komen we ook 's avonds of op zaterdag uw dak leggen of repareren."
    ],
    foto: "img/over.jpg", fotoPos: "40% 60%", fotoAlt: "Het team van Hans Top en Zoon bij het bedrijfspand met de bussen",
    knop: "Stuur Hans een bericht"
  },

  werkgebied: {
    titel: "Groningen, Friesland en Drenthe",
    tekst: "Vanuit Groningen werken we in het hele noorden, ook in Assen.",
    plaatsen: ["Groningen", "Assen", "Friesland", "Drenthe"]
  },

  faq: [
    { v: "Hoeveel jaar garantie krijg ik?", a: "We geven 10 jaar garantie op de daken die wij leggen, met een certificaat dat u ook echt in handen krijgt. We raden één onderhoudsbeurt per jaar aan." },
    { v: "Kan er een nieuwe laag over mijn bestaande dakbedekking?", a: "Dat kan, als de huidige onderlaag daarvoor geschikt is. We komen eerst kijken in welke staat uw dak is." },
    { v: "Maken jullie ook zinken daken?", a: "Ja. Die brengen we aan in samenwerking met zink- en koperspecialist Idéfix uit Groningen." },
    { v: "Wat houdt een onderhoudscontract in?", a: "We komen uw dak elk jaar controleren en schoonmaken, en herstellen kleine gebreken direct. Dat kan ook als uw dak niet door ons is gelegd." },
    { v: "Hoe zit het met brandveiligheid?", a: "We zijn goed geschoold in brandveiligheid en worden daarin regelmatig bijgeschoold. We nemen alle regels uiterst serieus." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 35%",
    titel: "Benieuwd hoe uw dak ervoor staat?",
    tekst: "Vraag een gratis dakinspectie aan. We brengen eventuele gebreken in kaart en u heeft binnen drie werkdagen een heldere offerte."
  },

  contact: {
    titel: "Vraag een offerte of gratis inspectie aan",
    tekst: "Vertel kort wat er aan uw dak speelt. We nemen zo snel mogelijk contact met u op, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Daklekkage", "Dakreparatie", "Nieuwe dakbedekking", "Gratis dakinspectie", "Onderhoudscontract", "Dakisolatie", "Lichtkoepel of dakraam"],
    voorbeeld: "Bijvoorbeeld: plat dak van de garage lekt, ongeveer 20 m²",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

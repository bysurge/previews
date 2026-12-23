// Dakbeheer Snellen (Breda). Bron: dakbeheersnellen.nl (23-12) + Google (4,3 / 20: score bewust niet getoond).
// Reviews komen van Google; de "Fam."-reviews en stockachtige foto's van hun eigen site zijn niet gebruikt.
window.SITE = {
  naam: "Dakbeheer Snellen",
  kortNaam: "Snellen",
  plaats: "Breda",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 58,
  kleuren: { brand: "#25272b", accent: "#e8452f", ink: "#1d1f22", bg: "#f5f4f2", paper: "#fdfcfb", sand: "#eae7e3", line: "#dcd8d2", muted: "#666462" },
  telefoon: "06 82 66 22 33",
  telefoonIntl: "31682662233",
  waTekst: "Stuur een appje",
  waContact: "Stuur een foto van uw dak",
  email: "info@dakbeheersnellen.nl",
  adres: ["Paardeweide 3", "4824 EH Breda"],
  kvk: "68531346",
  navCta: "Gratis offerte",
  ctaTekst: "Gratis offerte",
  voetTekst: "Dakdekker uit Breda voor platte daken, pannendaken, dakgoten, isolatie en onderhoud.",

  hero: { donker: true,
    badge: "Uw vaste dakdekker uit de regio",
    regels: ["Uw probleem,", "ons", "specialisme."],
    tekst: "Dakbeheer Snellen uit Breda repareert, vernieuwt en onderhoudt daken. Plat of met pannen, en de dakgoot nemen we meteen mee.",
    foto: "img/hero.jpg", fotoPos: "48% 0%", fotoPosMobiel: "46% 0%",
    fotoAlt: "Dakdekker van Dakbeheer Snellen klimt met een rol dakbedekking het dak op",
    punten: ["Gratis dakinspectie", "Geen voorrijkosten", "Eerst een duidelijke offerte"]
  },

  marquee: ["Platte daken", "Pannendaken", "Daklekkage", "Dakgoten", "Dakisolatie", "Dakinspectie", "Onderhoud", "Schoorstenen"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "We komen met spoed naar u toe om de schade te beperken."
  },

  intro: {
    kicker: "Dakdekker uit Breda",
    tekst: "Een goed dak houdt uw huis droog, warm en gezond. Daarom kijken we het graag op tijd na, en maken we het goed als er iets mis is."
  },

  diensten: {
    titel: "Voor alles op en rond uw dak",
    tekst: "Van een kleine reparatie tot een compleet nieuw dak.",
    items: [
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "60% 60%",
        tekst: "We halen de oude laag weg, herstellen wat nodig is en leggen nieuwe bitumen dakbedekking met een goede afwatering.",
        punten: ["Gaat 25 tot 30 jaar mee", "Met garantie"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 25%",
        tekst: "Toe aan nieuwe pannen? We vernieuwen uw pannendak, en isoleren het meteen als u dat wilt.",
        punten: ["Vernieuwen", "Renoveren", "Repareren"] },
      { naam: "Lekkage en reparatie", foto: "img/rollen.jpg", pos: "70% 50%",
        tekst: "We sporen het lek op en hebben de meeste onderdelen al bij ons, zodat het vaak in één bezoek klaar is.",
        punten: ["Met spoed bij u", "Ook dakgoot en regenpijp"] },
      { naam: "Dakinspectie", foto: "img/ladder.jpg", pos: "30% 60%", soort: "Gratis dakinspectie",
        tekst: "We gaan uw dak op, brengen alles in kaart en vertellen wat er moet gebeuren en wat nog kan wachten.",
        punten: ["Gratis", "Plat of hellend dak"], knop: "Inspectie aanvragen" }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Het beste moment om te isoleren is als het dak toch open ligt. We bespreken het altijd met u." },
      { naam: "Dakgoten en regenpijpen", tekst: "Repareren, reinigen, vernieuwen en onderhouden." },
      { naam: "Onderhoud", tekst: "Twee keer per jaar, in het voor- en najaar. Uw dak is dan weer klaar voor het seizoen." }
    ]
  },

  voorNa: {
    titel: "Van aanpak tot eindresultaat",
    tekst: "Sleep over de foto. Links tijdens het werk, rechts als we klaar zijn.",
    items: [
      { naam: "Plat dak met schoorsteen", voor: "img/voor2.jpg", na: "img/na2.jpg" },
      { naam: "Aanbouw", voor: "img/voor1.jpg", na: "img/na1.jpg" }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Daken die we deden",
    tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/plat.jpg", label: "Plat dak met lichtkoepel", sub: "Bitumen dakbedekking", pos: "50% 50%" },
      { foto: "img/dakkapel.jpg", label: "Pannendak met dakkapel", sub: "Rode dakpannen", pos: "50% 20%" },
      { foto: "img/groot.jpg", label: "Groot plat dak", sub: "Bitumen dakbedekking", pos: "50% 50%" },
      { foto: "img/pannen.jpg", label: "Vernieuwd pannendak", sub: "Naast het oude dak van de buren", pos: "50% 20%" },
      { foto: "img/bus.jpg", label: "Onze bus", sub: "Dakbeheer Snellen", pos: "40% 50%" }
    ]
  },

  werkwijze: {
    titel: "U weet vooraf waar u aan toe bent",
    tekst: "Geen extra kosten achteraf.",
    foto: "img/ladder.jpg", fotoAlt: "Dakdekker met ladder bij een plat dak", fotoPos: "25% 50%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Gratis inspectie", tekst: "We komen kijken en vertellen wat er nodig is." },
      { naam: "Complete offerte", tekst: "Daarop staat wat u betaalt en waarvoor. U zit nergens aan vast." },
      { naam: "Aan het werk", tekst: "Onze vakmensen voeren het uit. We zijn pas klaar als u tevreden bent." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ik heb al enkele jaren geleden voor het eerst het dak van de garage en de carport door dit bedrijf laten vernieuwen en ben daar tot nu toe nog steeds zeer tevreden over. … Dit is nu in één dag uitgevoerd door een team van Snellen waarbij het een genoegen was om deze groep als een geoliede machine te zien werken.", naam: "Martin van M." },
      { tekst: "Wij hadden lekkage en zij waren snel ter plaatse. Vervolgens hebben ze mij goed geadviseerd over de oorzaak en mogelijke oplossingen en hebben de week erna meteen alles opgelost.", naam: "Walter N" },
      { tekst: "Snellen heeft met heel aangenaam gezelschap (personeel) onze daken en onze goten zowel in BREDA als in EINDHOVEN snel, vakkundig en met veel plezier vervangen. Alles netjes opgeruimd en achter gelaten.", naam: "Rens ten H." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Betrouwbaar, vakkundig en betaalbaar",
    rol: "Dakbeheer Snellen, Breda",
    tekst: [
      "Na al die jaren op het dak is er weinig dat we nog niet hebben meegemaakt. U kunt bij ons terecht voor uw dak, uw dakgoot en uw schoorsteen.",
      "We werken met ervaren, gediplomeerde dakdekkers. Zij nemen de belangrijkste onderdelen mee, zodat uw probleem vaak in één bezoek is opgelost."
    ],
    foto: "img/bus2.jpg", fotoPos: "50% 60%", fotoAlt: "Bus van Dakbeheer Snellen bij een klus",
    knop: "Stuur ons een bericht"
  },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja, en we rekenen ook geen voorrijkosten." },
    { v: "Zit ik ergens aan vast met een offerte?", a: "Nee. U ziet precies wat het kost en beslist daarna zelf." },
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Ongeveer 25 tot 30 jaar, als u er goed voor zorgt. Met onderhoud voorkomt u grote gebreken." },
    { v: "Kan ik mijn dak meteen laten isoleren?", a: "Ja. Als het dak toch open ligt, is isoleren goedkoper dan wanneer u het later los laat doen." }
  ],

  band: { foto: "img/groot.jpg", fotoPos: "50% 40%", titel: "Weten hoe uw dak erbij ligt?", tekst: "Vraag een gratis dakinspectie aan. Bellen of appen mag ook." },

  contact: {
    titel: "Gratis inspectie of offerte",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    formTitel: "Aanvraag",
    onderwerpen: ["Gratis dakinspectie", "Platte daken", "Pannendaken", "Lekkage en reparatie", "Dakisolatie", "Dakgoten"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw lekt bij de dakgoot"
  }
};

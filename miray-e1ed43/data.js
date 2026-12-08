// Miray Dakdekkers (Almere). Bron: miraydakdekkers.nl + Google (5,0 / 77). Zie content.md en google.md.
// Alleen eigen werkfoto's van hun site (stock/AI-beelden van hun site bewust niet gebruikt).
window.SITE = {
  naam: "Miray Dakdekkers",
  kortNaam: "Miray Dakdekkers",
  plaats: "Almere",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 46,
  kleuren: { brand: "#121c2e", accent: "#2f6fd6" },
  telefoon: "06 11 43 79 94",
  telefoonIntl: "31611437994",
  email: "miraydakdekkers@gmail.com",
  adres: ["Loogkruidstraat 5", "1313 JE Almere"],
  google: { score: "5,0", aantal: "77" },
  navCta: "Offerte",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "App ons",
  voetTekst: "Dakdekker in Almere voor dakbedekking, dakreparatie, onderhoud, renovatie en isolatie. Voor particulieren, VvE's en bedrijven.",

  hero: {
    regels: ["Een dak waar u", "jaren op bouwt."],
    tekst: "Miray Dakdekkers legt, repareert en onderhoudt daken in Almere en ver daarbuiten. Eerst een gratis inspectie, dan een vaste prijs op papier. Zonder verrassingen achteraf.",
    foto: "img/hero.jpg", fotoPos: "50% 60%",
    fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 40%",
    donker: true,
    fotoAlt: "Groot plat dak met nieuwe bitumen dakbedekking, gelegd door Miray Dakdekkers",
    punten: ["Gratis dakinspectie", "Vaste prijs op papier", "Garantie op materiaal en arbeid"]
  },

  marquee: ["Dakbedekking", "Bitumen", "EPDM", "Dakreparatie", "Daklekkage", "Dakonderhoud", "Dakrenovatie", "Dakisolatie", "Dakkapellen", "Dakgoten"],

  spoed: {
    titel: "Daklekkage of stormschade?",
    tekst: "We zijn 7 dagen per week bereikbaar, van 07:00 tot 21:00. Bij acute lekkage proberen we dezelfde dag nog langs te komen.",
    knop: "Bel 06 11 43 79 94"
  },

  intro: {
    kicker: "Dakdekker in Almere",
    tekst: "Een nieuw dak is niet altijd nodig. Daarom kijken we eerst wat er echt aan de hand is en zeggen we eerlijk of een reparatie volstaat. Pas als u akkoord bent met de prijs, gaan we aan de slag.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "77", label: "Google-reviews" },
      { getal: "7 dagen", label: "Per week bereikbaar" },
      { getal: "€ 0", label: "Voorrijkosten" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Plat of hellend, woning of bedrijfspand. Altijd eerst een gratis inspectie en een duidelijke offerte.",
    items: [
      { naam: "Dakbedekking", foto: "img/bedekking.jpg", pos: "50% 55%",
        tekst: "Nieuwe dakbedekking voor platte en hellende daken, dakkapellen en bijgebouwen. We adviseren het materiaal dat past bij uw dak en uw budget.",
        punten: ["Bitumen (APP en SBS)", "EPDM", "Dakpannen, leien en shingles"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", pos: "50% 55%",
        tekst: "Lekkage, scheuren, blaren of losse naden? We zoeken de echte oorzaak en herstellen het snel, zodat de schade niet groter wordt.",
        punten: ["Daklekkage verhelpen", "Bitumen en EPDM herstellen", "Aansluitingen en loodwerk"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", pos: "50% 50%",
        tekst: "Met vast onderhoud gaat uw dak jaren langer mee. Na elke beurt krijgt u een rapportage van de staat van uw dak.",
        punten: ["Inspectie van naden en dakrand", "Goten en afvoeren reinigen", "Mos en algen verwijderen"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 50%",
        tekst: "Is uw dakbedekking aan het einde van zijn levensduur? Dan vernieuwen we het complete dak, van de eerste inspectie tot de oplevering.",
        punten: ["Volledig nieuwe dakbedekking", "Renovatie en isolatie in één keer", "Zinken dakranden en goten"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Tot 30% van de warmte verdwijnt via een slecht geïsoleerd dak. We isoleren platte en hellende daken en vertellen u welke subsidie mogelijk is.",
        punten: ["PIR- en EPS-platen", "Isolatie hellende daken", "Advies over ISDE-subsidie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Ons werk op de daken",
    tekst: "Een greep uit onze recente klussen: van woonhuis tot groot bedrijfsdak.",
    items: [
      { foto: "img/p1.jpg", label: "Nieuwe bitumen dakbedekking", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p2.jpg", label: "Dak met nieuwe isolatie", sub: "Renovatie", pos: "50% 55%" },
      { foto: "img/p3.jpg", label: "Plat dak vernieuwd", sub: "Bitumen", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Dakbedekking in uitvoering", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p5.jpg", label: "Opstand strak afgewerkt", sub: "Detailwerk", pos: "50% 55%" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Duidelijke afspraken vooraf, netjes werk en alles op papier.",
    foto: "img/werk.jpg", fotoPos: "50% 50%", fotoAlt: "Nieuw gelegde dakbedekking op een dakterras",
    stappen: [
      { naam: "Gratis dakinspectie", tekst: "We bekijken uw dak grondig en zoeken de oorzaak van het probleem." },
      { naam: "Vaste prijs op papier", tekst: "U krijgt een duidelijke offerte zonder verborgen kosten." },
      { naam: "Vakkundige uitvoering", tekst: "We werken netjes en laten alles schoon achter." },
      { naam: "Garantie en rapportage", tekst: "U krijgt een verslag van het werk en garantie op materiaal en arbeid." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ons nieuwe platte dak is prachtig geworden. De afwerking is strak, degelijk en van hoge kwaliteit. Tijdens de werkzaamheden werd alles netjes achtergelaten en er werd duidelijk gecommuniceerd over de voortgang.", naam: "Han v.d. S." },
      { tekst: "We hadden al een tijdje last van een lekkage bij de dakkapel… Hij kwam snel langs om te kijken, legde duidelijk uit waar het probleem zat en heeft daarna de aansluiting en het loodwerk netjes hersteld. Sinds de reparatie hebben we geen lekkage meer gehad.", naam: "Melikhan D." },
      { tekst: "Het dak van onze keukenuitbouw had op meerdere plekken lekkage. Na contact opgenomen te hebben, werd er snel een afspraak ingepland en binnen één dag een volledig nieuw dak gelegd.", naam: "hazal71" },
      { tekst: "Vriendelijk en professioneel in de communicatie, komt alle gemaakte afspraken stipt na en werkt gestructureerd, netjes en efficiënt. De werkzaamheden zijn vakkundig uitgevoerd tegen een eerlijke en betaalbare prijs.", naam: "Y. K." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakwerk uit Almere",
    tekst: [
      "Miray Dakdekkers helpt particulieren, VvE's en bedrijven met alles rond het dak: van een kleine lekkage tot een compleet nieuw dak. We werken met bewezen materialen zoals bitumen, EPDM en dakpannen.",
      "We zijn nuchter en transparant. U weet vooraf wat het kost, we komen onze afspraken na en op materiaal én arbeid krijgt u garantie. Ook voor VvE's maken we meerjarenonderhoudsplannen."
    ],
    foto: "img/over.jpg", fotoPos: "50% 40%", fotoAlt: "Dakdekker van Miray Dakdekkers brandt bitumen op een plat dak",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Vanuit Almere, door heel Nederland",
    tekst: "We zijn gevestigd in Almere en werken door het hele land. Staat uw plaats er niet bij? Neem gerust contact op.",
    plaatsen: ["Almere", "Amsterdam", "Lelystad", "Hilversum", "Zeewolde", "Utrecht", "Naarden", "Bussum", "Huizen", "Muiden", "Weesp", "Enkhuizen", "Nijkerk", "Amersfoort"]
  },

  faq: [
    { v: "Hoe snel kunnen jullie komen?", a: "In veel gevallen dezelfde dag nog. We zijn 7 dagen per week bereikbaar van 07:00 tot 21:00, ook in het weekend en op feestdagen, via telefoon en WhatsApp." },
    { v: "Rekenen jullie voorrijkosten?", a: "Nee. De dakinspectie en de offerte zijn gratis en vrijblijvend. U betaalt pas als u akkoord gaat met de offerte." },
    { v: "Werken jullie ook voor VvE's en bedrijfspanden?", a: "Ja. We werken voor particulieren, VvE's en bedrijven. Voor VvE's maken we ook meerjarenonderhoudsplannen, met duidelijke documentatie na afloop." },
    { v: "Hoe lang duurt een dakrenovatie?", a: "Een gemiddelde renovatie van een woonhuis duurt 1 tot 3 werkdagen. Grotere projecten of een combinatie met dakisolatie kunnen tot een week duren. We houden u altijd op de hoogte van de planning." },
    { v: "Kan ik subsidie krijgen voor dakisolatie?", a: "Vaak wel, via de ISDE-subsidie van de RVO of een regeling van uw gemeente. Samen met nieuwe dakbedekking is dat extra voordelig. We vertellen u graag wat er nu mogelijk is." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 60%",
    titel: "Hoe staat uw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie aan. We kijken goed, en zeggen eerlijk wat er nodig is."
  },

  contact: {
    titel: "Vraag een gratis dakinspectie aan",
    tekst: "Vertel kort wat er aan uw dak moet gebeuren. Bellen of appen kan ook, 7 dagen per week van 07:00 tot 21:00.",
    onderwerpen: ["Dakbedekking", "Dakreparatie / lekkage", "Dakonderhoud", "Dakrenovatie", "Dakisolatie", "VvE of bedrijfspand", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: dak van de uitbouw lekt bij harde regen, ongeveer 20 m²",
    belofte: "We nemen binnen 24 uur contact met u op."
  }
};

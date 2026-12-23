// Garant Dakbedekkingen (Veghel). Bron: garantdakbedekkingen.nl (23-12) + Google (4,7 / 23). Tutoyeert, net als hun eigen site.
// Stockfoto's van hun site (inspecteur met helm, vochtplafond) zijn niet gebruikt.
window.SITE = {
  naam: "Garant Dakbedekkingen", kortNaam: "Garant", plaats: "Veghel", vak: "Dakdekker", titelExtra: "Platte daken en dakbedekking in Veghel",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoHoogte: 44,
  kleuren: { brand: "#1b1b1d", accent: "#c4161f", ink: "#161618", bg: "#f5f5f5", paper: "#fdfdfd", sand: "#e7e7e8", line: "#d8d8da", muted: "#606067" },
  telefoon: "06 53 77 45 40", telefoonIntl: "31653774540", telBel: "+31653774540", telefoon2: "0413 354 499", email: "info@garantdakbedekkingen.nl",
  adres: ["Doornhoek 3905", "5465 TC Veghel"], kvk: "17201163",
  google: { score: "4,7", aantal: "23" },
  navCta: "Offerte aanvragen", ctaTekst: "Offerte aanvragen", waTekst: "Stuur een appje", waContact: "Stuur een foto van je dak",
  voetTekst: "Garant Dakbedekkingen uit Veghel: nieuwe dakbedekking, onderhoud en lekkageservice, 24 uur per dag.",
  hero: { donker: true,
    regels: ["Daar staan", "wij Garant", "voor."],
    tekst: "Nieuwe dakbedekking voor je woning, schuur of bedrijfspand. Met standaard 10 jaar garantie op elk nieuw dak.",
    foto: "img/hero.jpg", fotoPos: "64% 50%", fotoPosMobiel: "60% 60%", fotoAlt: "Bussen van Garant Dakbedekkingen",
    punten: ["10 jaar garantie", "24/7 bereikbaar bij lekkage", "Erkend leerbedrijf"]
  },
  marquee: ["Bitumen", "EPDM", "PVC", "Shingles", "Zinkwerk", "Koper en lood", "Dakisolatie", "Dakonderhoud", "Lekkageservice"],
  spoed: { titel: "Lekkage? We zijn 24 uur per dag bereikbaar", tekst: "Ook 's avonds en in het weekend. Er komt zo snel mogelijk iemand kijken." },
  intro: {
    kicker: "Dakbedekking uit Veghel",
    tekst: "We leggen daken voor een woonhuis in Uden, een kerk in Den Bosch en een bioscoop in Veghel. Hoe groot de klus ook is, we werken met hetzelfde materiaal en dezelfde garantie."
  },
  diensten: {
    titel: "Welk dak past bij jou?", tekst: "We werken met alle gangbare soorten dakbedekking en adviseren eerlijk wat bij jouw dak past.", knop: "Offerte aanvragen",
    items: [
      { naam: "Bitumen", foto: "img/branden.jpg", pos: "50% 48%", tekst: "Duurzaam en geschikt voor bijna elke dakvorm. Voor veel platte en licht hellende daken de ideale oplossing.", punten: ["Nieuwbouw en renovatie", "Ook voor lastige vormen"] },
      { naam: "EPDM", foto: "img/koepel.jpg", pos: "50% 40%", tekst: "Een kunststof dakbedekking die je platte dak perfect waterdicht maakt.", punten: ["Voor platte daken", "Woning en aanbouw"] },
      { naam: "PVC", foto: "img/zorg.jpg", pos: "50% 45%", tekst: "Een duurzaam, milieuvriendelijk en betaalbaar dak. Veel gekozen voor bedrijfspanden.", punten: ["Milieuvriendelijk", "Ook voor grote daken"] },
      { naam: "Shingles", foto: "img/shingles.jpg", pos: "50% 45%", tekst: "Mooi om te zien en snel gelegd. Voor woonhuizen, tuinhuisjes en overkappingen.", punten: ["Decoratief", "Voor hellende daken"] },
      { naam: "Koper, lood en zink", foto: "img/zink.jpg", pos: "50% 35%", tekst: "Voor goten, regenpijpen, deklijsten en ander loodwerk ben je ook bij ons aan het juiste adres.", punten: ["Goten en afvoeren", "Deklijsten"] },
      { naam: "Onderhoud", foto: "img/son.jpg", pos: "50% 60%", tekst: "Met een onderhoudscontract controleren we je dak regelmatig. Zo gaat het langer mee en heb je er geen omkijken naar.", punten: ["Randen en naden controleren", "Dak schoonvegen", "Gebreken op tijd zien"], knop: "Onderhoud aanvragen" }
    ]
  },
  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Een greep uit ons werk", tekst: "Woningen, bedrijfspanden en een paar bijzondere gebouwen in de regio.",
    items: [
      { foto: "img/kerk.jpg", label: "Heilig Hartenkerk", sub: "'s-Hertogenbosch, 350 m²", pos: "50% 25%" },
      { foto: "img/bioscoop.jpg", label: "Bioscoop Industry", sub: "Veghel", pos: "35% 50%" },
      { foto: "img/shingles2.jpg", label: "Woonhuis met shingles", sub: "Uden" },
      { foto: "img/uden.jpg", label: "Bedrijfspand Beek Collection", sub: "Uden, 825 m²", pos: "50% 70%" },
      { foto: "img/zorg.jpg", label: "Zorgwoning", sub: "Udenhout, 350 m²" },
      { foto: "img/woningen.jpg", label: "18 woningen", sub: "Son en Breugel, 650 m²", pos: "50% 70%" },
      { foto: "img/zink.jpg", label: "Zinkwerk", sub: "Woonhuis Deurne", pos: "50% 30%" },
      { foto: "img/gevels.jpg", label: "Plat dak tussen de gevels", sub: "Strakke aansluiting" }
    ]
  },
  garantie: {
    kicker: "Onze garantie", titel: "De naam zegt het al",
    tekst: "We zijn overtuigd van ons werk. Daarom krijg je op elk nieuw dak standaard 10 jaar garantie. Daar hoef je niet om te vragen.",
    jaren: [{ jaar: "10 jaar", tekst: "Garantie op elk nieuw dak, standaard." }, { jaar: "24/7", tekst: "Bereikbaar bij lekkage en spoed." }],
    lijst: { titel: "Waar je op kunt rekenen", punten: ["Eersteklas materiaal", "Veilig en vakkundig gewerkt", "Alles netjes achtergelaten", "Afspraak is afspraak", "Waar het kan duurzaam en recyclebaar"] }
  },
  werkwijze: {
    titel: "Zo gaan we te werk", tekst: "Je weet vooraf wat we doen en wat het kost.", foto: "img/helling.jpg", fotoAlt: "Dakdekker van Garant aan het werk op een hellend dak", fotoPos: "50% 20%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van je dak helpt al veel." },
      { naam: "Dak bekijken", tekst: "We controleren de constructie, de dakbedekking en de afwatering." },
      { naam: "Advies en offerte", tekst: "Je krijgt eerlijk advies en een vrijblijvende offerte, zonder verborgen kosten." },
      { naam: "Uitvoering", tekst: "Onze dakdekkers leggen je dak en leveren het schoon op." }
    ]
  },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "De jongens van Garant Dakbedekkingen hebben bij ons een nieuwe lichtstraat netjes waterdicht gemaakt en meteen ons hele platte dak overlaagd. Alles is keurig afgewerkt …", naam: "Kerim K." },
      { tekst: "Wat enorm fijn dat Dave meteen is gekomen en met spoed de lekkage gaat verhelpen. Een geweldig snelle reactie en kundig advies.", naam: "Karin van der S." },
      { tekst: "Wij zijn vanaf het begin tot het eind prettig en professioneel geholpen door Dave en zijn team. Ik beveel het bedrijf 100% aan.", naam: "Jan F." }
    ]
  },
  over: {
    kicker: "Over ons", navNaam: "Over ons", titel: "Dakbedekking is ons vak", rol: "Dave Kiliaan en team, Veghel",
    tekst: ["Garant Dakbedekkingen werkt voor particulieren en bedrijven. We houden van duidelijke afspraken, werken netjes en gebruiken alleen materiaal waar we achter staan.", "We zijn ook erkend leerbedrijf. Zo leiden we zelf de dakdekkers van morgen op."],
    foto: "img/kerk.jpg", fotoPos: "50% 22%", fotoAlt: "Dakdekker van Garant aan het werk bij de Heilig Hartenkerk", badge: "img/sbb.png", badgeVrij: true, knop: "Stuur Dave een bericht"
  },
  werkgebied: { titel: "Veghel en omgeving", tekst: "We werken onder andere in:", plaatsen: ["Veghel", "Uden", "Schijndel", "Sint-Oedenrode", "Boekel", "Erp", "Nistelrode", "Beek en Donk"] },
  faq: [
    { v: "Hoe snel zijn jullie er bij een lekkage?", a: "Er komt zo snel mogelijk iemand kijken, als het nodig is ook 's avonds of in het weekend. Kan het niet meteen definitief worden opgelost, dan doen we eerst een noodreparatie." },
    { v: "Wat gebeurt er bij een onderhoudsbeurt?", a: "We controleren de dakranden, aansluitingen, naden en het dakvlak op scheuren en blazen. Daarna vegen we het dak schoon en nemen we het vuil mee." },
    { v: "Onderhouden jullie ook daken van een ander?", a: "Ja. Ook als een andere dakdekker je dak heeft gelegd, houden we het graag voor je in de gaten." },
    { v: "Is een offerte vrijblijvend?", a: "Ja. We komen kijken en maken daarna een vrijblijvende offerte." }
  ],
  band: { foto: "img/bioscoop.jpg", fotoPos: "50% 45%", titel: "Een dak waar je op kunt rekenen?", tekst: "Bel of app gerust. We denken graag met je mee." },
  contact: {
    titel: "Offerte aanvragen", tekst: "Vertel kort wat er aan je dak moet gebeuren, of stuur een WhatsApp met een foto.",
    onderwerpen: ["Nieuwe dakbedekking", "Lekkage", "Onderhoud", "Koper, lood en zink", "Dakisolatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw vernieuwen, ongeveer 20 m²", belofte: "We nemen zo snel mogelijk contact met je op."
  }
};
for (const d of window.SITE.diensten.items) if (["Bitumen", "EPDM", "PVC", "Shingles"].includes(d.naam)) d.soort = "Nieuwe dakbedekking";

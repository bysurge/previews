// HW Dak (Leiderdorp). Bron: hwdak.nl (23-12) + Google. Score 4,3 bewust niet getoond. Stock-/AI-hero van hun site niet gebruikt.
window.SITE = {
  naam: "HW Dakbedekking", kortNaam: "HW Dak", plaats: "Leiderdorp", vak: "Dakdekker",
  titelExtra: "Dakdekker in Leiderdorp sinds 1995",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoHoogte: 56,
  kleuren: { brand: "#123f77", accent: "#4f9ae6", ink: "#0d2340", bg: "#f2f5f8", paper: "#fafcfd", sand: "#e1e8f0", line: "#d2dbe5", muted: "#556475" },
  telefoon: "06 21 86 39 03", telefoonIntl: "31621863903", telBel: "+31621863903", telefoon2: "06 52 64 84 65",
  email: "info@hwdak.nl", adres: ["Achthovenerweg 15", "2351 AX Leiderdorp"], kvk: "28067101",
  navCta: "Offerte aanvragen", ctaTekst: "Offerte aanvragen", waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "HW Dak uit Leiderdorp werkt sinds 1995 aan platte en hellende daken, voor particulieren en bedrijven in Leiden en omgeving.",

  hero: {
    badge: "Sinds 1995 in Leiderdorp",
    regels: ["Puur", "dakmanschap."],
    tekst: "Al sinds 1995 werken we aan platte en hellende daken in Leiden, Leiderdorp en omgeving. Van nieuwe dakbedekking tot zinkwerk, voor particulieren en bedrijven.",
    foto: "img/hero.jpg", fotoPos: "36% 40%", fotoPosMobiel: "40% 20%", fotoAlt: "Dakdekker van HW Dak werkt aan een zinken goot", donker: true,
    punten: ["Platte en hellende daken", "Zinkwerk in eigen hand", "Gecertificeerd voor Kedge-valbeveiliging"]
  },
  marquee: ["Bitumen", "EPDM", "PVC", "Pannendaken", "Dakshingles", "Zinkwerk", "Dakisolatie", "Dakramen"],

  intro: { kicker: "Dakdekkers uit Leiderdorp",
    tekst: "Geen dak is hetzelfde. Daarom kijken we eerst naar wat er ligt en wat u wilt, en kiezen dan de dakbedekking die erbij past. Het loodgieterswerk dat erbij hoort doen we zelf. Zo heeft u één aanspreekpunt." },

  diensten: { titel: "Voor plat en schuin", tekst: "Van een garagedak tot een appartementencomplex, nieuwbouw en renovatie.", knop: "Offerte aanvragen",
    items: [
      { naam: "Platte daken", foto: "img/koepel.jpg", pos: "50% 70%", soort: "Plat dak", tekst: "Nieuwe dakbedekking van bitumen, EPDM of PVC. We leggen uit wat bij uw dak het beste past.", punten: ["Bitumen (APP en SBS)", "EPDM rubber", "PVC"] },
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%", soort: "Hellend dak", tekst: "We plaatsen en vervangen keramische en betonnen dakpannen, met advies over model, kleur en isolatie.", punten: ["Keramisch en beton", "Nieuw of vervangen", "Isolatie meenemen"] },
      { naam: "Zinkwerk", foto: "img/zinkman.jpg", pos: "50% 45%", tekst: "Van dakgoten en dakkapellen tot een compleet zinken dak. Zink gaat minimaal 30 jaar mee.", punten: ["Dakgoten", "Dakkapellen en daklijsten", "Zinken of koperen afvoeren"] },
      { naam: "Dakisolatie", foto: "img/rug.jpg", pos: "45% 45%", tekst: "Warmte stijgt op. Met een goed geïsoleerd dak blijft die binnen en bespaart u op uw stookkosten.", punten: ["EPS", "PUR", "PIR"] },
      { naam: "Dakramen", foto: "img/zaandam.jpg", pos: "60% 45%", tekst: "Meer daglicht in huis. We leveren en plaatsen dakramen van VELUX en FAKRO, en ook ramen op maat.", punten: ["VELUX en FAKRO", "Standaard en maatwerk"] },
      { naam: "Dakshingles", foto: "img/leiden.jpg", pos: "20% 60%", soort: "Hellend dak", tekst: "Lichter dan dakpannen en flexibel. Daardoor ook geschikt voor daken met een lastige vorm.", punten: ["Licht van gewicht", "Van nature waterdicht", "Veel kleuren en vormen"] }
    ] },

  galerij: { vorm: "recht", kicker: "Uitgevoerd werk", titel: "Van schuurdak tot zwembad", tekst: "Een greep uit de daken die we hebben gemaakt en gerenoveerd.",
    items: [
      { foto: "img/zaandam.jpg", label: "Zinken dak met dakramen", sub: "Renovatie, Zaandam" },
      { foto: "img/leiden.jpg", label: "Plat dak en shingles", sub: "Renovatie, Leiden" },
      { foto: "img/schuur.jpg", label: "Aan het werk op een schuurdak", sub: "Zinken daklijst rondom" },
      { foto: "img/garage.jpg", label: "Het resultaat", sub: "Strak afgewerkt schuurdak" },
      { foto: "img/zwembad.jpg", label: "Dak van een zwembad", sub: "Nieuwbouw, Alphen aan den Rijn" },
      { foto: "img/sliedrecht.jpg", label: "Appartementencomplex", sub: "Nieuwbouw, Sliedrecht" },
      { foto: "img/stad.jpg", label: "Groot plat dak in de stad", sub: "Bitumen dakbedekking" },
      { foto: "img/balkon.jpg", label: "Balkon in zink", sub: "Zinkwerk" },
      { foto: "img/goot.jpg", label: "Zinken goot", sub: "Aansluiting op het pannendak" },
      { foto: "img/pannen.jpg", label: "Pannendak in opbouw", sub: "Renovatie, Amsterdam" }
    ] },

  garantie: { kicker: "Welke dakbedekking?", navNaam: "Materialen", titel: "Drie soorten voor een plat dak",
    tekst: "Is uw platte dak aan vervanging toe? Dan kiest u meestal uit deze drie. Wij helpen u de juiste keuze maken.",
    jaren: [ { jaar: "Bitumen", tekst: "Robuust en eenvoudig te repareren. Gaat goed aangebracht minimaal 20 jaar mee." }, { jaar: "EPDM", tekst: "Synthetisch rubber met een zeer lange levensduur. Ook geschikt onder een groendak." }, { jaar: "PVC", tekst: "Kunststof die waterdicht, UV-bestendig, recyclebaar en onderhoudsvrij is." } ],
    lijst: { titel: "Veilig op het dak", tekst: "We zijn leverancier van Kedge-valbeveiliging en gecertificeerd om die aan te brengen.", punten: ["Professioneel geschoolde dakdekkers", "Loodgieterswerk doen we zelf", "Onderhoudscontract mogelijk", "Eén aanspreekpunt"] } },

  werkwijze: { titel: "Zo pakken we het aan", tekst: "Duidelijk vooraf, netjes tijdens en na het werk.", foto: "img/plat.jpg", fotoAlt: "Plat dak met lichtstraten", fotoPos: "60% 50%",
    stappen: [ { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." }, { naam: "Dak bekijken", tekst: "We kijken naar het dak, de situatie en wat u wilt." }, { naam: "Offerte", tekst: "U krijgt een offerte waarin staat wat we gaan doen." }, { naam: "Uitvoering", tekst: "We leggen het dak en doen ook het zink- en loodgieterswerk dat erbij hoort." } ] },

  reviews: { titel: "Wat klanten zeggen", items: [
      { tekst: "Ze kwamen netjes op tijd, werkten snel en efficiënt, en lieten alles schoon achter. De kwaliteit van het werk is uitstekend …", naam: "Cheyenne H." },
      { tekst: "Het dak van onze nieuwe uitbouw moest gedekt worden en je ziet het vakwerk is … Daarnaast waren ze duidelijk, vriendelijk en snel. Ook ruimden ze alles netjes op.", naam: "Albert W." },
      { tekst: "Wij zijn heel tevreden met ons vernieuwde pannendak. En de bitumen dak van onze garage. … Aardige en professionele vakmensen", naam: "Mario" } ] },

  over: { kicker: "Over HW Dak", navNaam: "Over ons", titel: "Al sinds 1995 op het dak", rol: "HW Dak, Leiderdorp",
    tekst: [ "HW Dak begon in april 1995, klein. Inmiddels werken we met professioneel geschoolde vakmensen aan daken, vooral in Zuid-Holland. Nieuwbouw en renovatie.", "We werken voor particulieren, bedrijven en aannemers, maar ook voor woningbouwverenigingen, scholen en gemeenten." ],
    foto: "img/schuur.jpg", fotoPos: "35% 40%", fotoAlt: "Dakdekker van HW Dak op een schuurdak", knop: "Stuur ons een bericht" },

  werkgebied: { titel: "Leiden en omgeving", tekst: "Vanuit Leiderdorp werken we onder meer in deze plaatsen.", plaatsen: ["Leiden", "Leiderdorp", "Alphen aan den Rijn", "Katwijk", "Noordwijk", "Oegstgeest", "Rijnsburg", "Wassenaar", "Zoetermeer"] },
  faq: [
    { v: "Welke dakbedekking past bij mijn platte dak?", a: "Dat hangt af van het dak en het gebruik. Bitumen is robuust en makkelijk te repareren, EPDM gaat heel lang mee en PVC is licht en onderhoudsvrij. We adviseren u graag." },
    { v: "Kan ik mijn dak meteen laten isoleren?", a: "Ja. Nieuwe dakbedekking is een goed moment om ook naar isolatie, goten en afvoeren te kijken." },
    { v: "Plaatsen jullie ook dakramen?", a: "Ja, van VELUX en FAKRO. Ook een dakraam op maat is mogelijk." },
    { v: "Werken jullie ook voor bedrijven en scholen?", a: "We werken voor particulieren, bedrijven en aannemers, en ook voor woningbouwverenigingen, scholen en overheden." } ],
  band: { foto: "img/stad.jpg", fotoPos: "50% 40%", titel: "Wat heeft uw dak nodig?", tekst: "Leg het ons voor. We denken graag met u mee." },
  contact: { titel: "Offerte aanvragen", tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur een WhatsApp met een foto.", onderwerpen: ["Plat dak", "Hellend dak", "Zinkwerk", "Dakisolatie", "Dakramen", "Iets anders"], voorbeeld: "Bijvoorbeeld: plat dak van de garage vernieuwen, ongeveer 20 m²" }
};

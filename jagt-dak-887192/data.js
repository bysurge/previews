// Van der Jagt Dak en Montage (Druten). Bron: jagt-dakbedekkingen.nl (23-12) + Google (4,8 / 11).
// Voornaam (Martijn) staat alleen in reviews, daarom bedrijfsnaam + "jullie". Alleen eigen foto's (site + Google-profiel);
// de portretfoto's bij de reviews op hun site zijn stockfoto's en niet gebruikt.
window.SITE = {
  naam: "Van der Jagt Dak en Montage", kortNaam: "Van der Jagt", plaats: "Druten", vak: "Dakdekker",
  titelExtra: "Dakdekker uit Druten",
  logo: "img/logo.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoOpFoto: "img/logo-wit.png", logoHoogte: 56,
  kleuren: { brand: "#22292f", accent: "#e0935f", ink: "#171c20", bg: "#f4f4f2", paper: "#fcfcfb", sand: "#e7e6e2", line: "#d9d8d3", muted: "#5f666b" },
  telefoon: "06 46 15 77 49", telefoonIntl: "31646157749", telBel: "+31646157749",
  email: "info@jagt-dakbedekkingen.nl", adres: ["Nijenkamp 22", "6651 HA Druten"],
  google: { score: "4,8", aantal: "11" },
  navCta: "Offerte aanvragen", ctaTekst: "Offerte aanvragen", waTekst: "WhatsApp", waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Druten, gespecialiseerd in platte en licht hellende daken. Bitumen, EPDM, zink en lood.",
  hero: {
    regels: ["U het dak,", "wij de", "bedekking."],
    tekst: "Van der Jagt is gespecialiseerd in platte en licht hellende daken. Met ruim 25 jaar ervaring in bitumen, EPDM, zink en lood.",
    foto: "img/hero.jpg", fotoPos: "50% 12%", fotoMobiel: "img/hero-m.jpg", fotoPosMobiel: "50% 20%",
    fotoAlt: "Dakdekker van Van der Jagt legt bitumen op een plat dak", donker: true,
    punten: ["Ruim 25 jaar ervaring", "Sinds 2017", "Advies op maat"]
  },
  marquee: ["Platte daken", "Bitumen", "EPDM", "Zinkwerk", "Loodwerk", "Dakrenovatie", "Nieuwbouw", "Lekkage", "Dakinspectie", "Onderhoud"],
  spoed: { titel: "Lekt uw dak?", tekst: "Wacht er niet te lang mee. Snel handelen voorkomt extra schade en hogere kosten." },
  intro: {
    kicker: "Dakdekker in Druten",
    tekst: "Kwaliteit zit niet alleen in een waterdicht dak, maar ook in hoe het is gelegd. Strakke banen, nette randen en zinkwerk dat precies past."
  },
  diensten: {
    titel: "Waar we voor komen", tekst: "Platte en licht hellende daken, met alles wat daarbij hoort.", knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/dakrand.jpg", pos: "50% 45%", tekst: "Is uw dakbedekking ouder dan 15 jaar? Dan is de kans groot dat vervangen binnenkort nodig is. We kijken graag mee.", punten: ["Nieuwe dakbedekking", "Randen opnieuw afgewerkt", "Advies op maat"] },
      { naam: "Nieuwbouw", foto: "img/aanbouw.jpg", pos: "65% 50%", tekst: "Dakbedekking voor uw nieuwbouw of aanbouw. Vakkundig gelegd en netjes afgewerkt.", punten: ["Woning en bedrijf", "Aanbouw en veranda", "Lichtkoepels ingewerkt"] },
      { naam: "Lekkage", foto: "img/lekkage.jpg", pos: "60% 60%", tekst: "Een lek, of een vermoeden daarvan? Stuur een appje met een foto, dan weten we snel waar het om gaat.", punten: ["Dakinspectie", "Reparatie", "Onderhoud"], knop: "Lekkage melden" },
      { naam: "Bitumen dakbedekking", foto: "img/bitumen.jpg", pos: "60% 50%", tekst: "IJzersterk, waterdicht en goed te combineren met isolatie. Ook geschikt voor schuren, veranda's en dakkapellen.", punten: ["Weinig onderhoud", "Snel te herstellen", "Recyclebaar"] },
      { naam: "EPDM dakbedekking", foto: "img/epdm.jpg", pos: "50% 60%", tekst: "Rubber dakbedekking, op maat gemaakt voor uw dak. Gaat gemiddeld 40 tot 50 jaar mee.", punten: ["Zonder vuur geplaatst", "Zeer elastisch", "Geschikt voor een groendak"] },
      { naam: "Zink- en loodwerk", foto: "img/zinkhoek.jpg", pos: "50% 60%", tekst: "Goten, dakranden en aansluitingen in zink en lood. Duurzaam en mooi om te zien.", punten: ["Zinken goten op maat", "Dakranden", "Loodaansluitingen"] }
    ]
  },
  galerij: {
    vorm: "recht", kicker: "Projecten", titel: "Werk waar we trots op zijn", tekst: "Allemaal eigen werk, van bedrijfsdak tot koperen goot.",
    items: [
      { foto: "img/koper.jpg", label: "Koperen goot", sub: "Langs een pannendak", pos: "45% 50%" },
      { foto: "img/aanbouw.jpg", label: "Plat dak met lichtkoepels", sub: "Bitumen", pos: "70% 50%" },
      { foto: "img/zinkgoot.jpg", label: "Zinken goot op maat", sub: "Met gesoldeerde hoek", pos: "50% 60%" },
      { foto: "img/bedrijf.jpg", label: "Dak van een bedrijfshal", sub: "Met zonnepanelen", pos: "50% 50%" },
      { foto: "img/kozijn.jpg", label: "Zinken kaders en dakrand", sub: "Aanbouw", pos: "60% 50%" },
      { foto: "img/shingles.jpg", label: "Dak met shingles", sub: "Licht hellend dak", pos: "60% 50%" },
      { foto: "img/lood.jpg", label: "Loodaansluiting op de gevel", sub: "Loodwerk" },
      { foto: "img/afvoer.jpg", label: "Goot en regenpijp in zink", sub: "Zinkwerk", pos: "50% 60%" },
      { foto: "img/zwart.jpg", label: "Dak met grote koepel", sub: "Bitumen", pos: "40% 50%" }
    ]
  },
  garantie: {
    kicker: "Materialen", navNaam: "Materialen", titel: "Bitumen of EPDM?",
    tekst: "Allebei goed voor een plat dak, maar niet voor elk dak hetzelfde. Wilt u erop kunnen lopen, komt er een groendak of kijkt u vooral naar de prijs? We leggen u persoonlijk uit wat het beste past.",
    jaren: [
      { jaar: "Bitumen", tekst: "Voordeliger dan EPDM, stabiel bij hoge temperaturen en vlot te herstellen of te vervangen." },
      { jaar: "EPDM", tekst: "Gaat gemiddeld 40 tot 50 jaar mee, scheurt niet en heeft geen onderhoud nodig." }
    ],
    lijst: { titel: "Goed om te weten", punten: ["EPDM wordt zonder open vuur geplaatst", "EPDM kan over bijna alle soorten dakbedekking", "Bitumen is goed te combineren met isolatie", "Allebei UV-bestendig en recyclebaar"] }
  },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Martijn heeft bij ons alle zinken dakgoten vervangen, allemaal maatwerk/speciaal zetwerk en tevens het bitumen dak met afwerking van onze nieuwe aanbouw geleverd. Vakwerk met een glimlach, zeker aan te raden.", naam: "Jan-Willem A." },
      { tekst: "Dak is voorzien van een nieuwe laag en de randen opnieuw afgewerkt. Prima werk afgeleverd door Martijn.", naam: "Bart van T" },
      { tekst: "Snelle reactie op mijn app over lekkage. En ook snel komen kijken. Top!", naam: "Rita L." }
    ]
  },
  over: {
    kicker: "Over ons", titel: "Vakmanschap vanaf dag één", rol: "Van der Jagt Dak en Montage, Druten",
    tekst: [
      "We hebben ruim 25 jaar ervaring in het vak, vooral met platte en licht hellende daken. Sinds 2017 doen we dat onder onze eigen naam.",
      "Nieuwe producten en technieken houden we bij met cursussen. Zo krijgt u altijd een advies dat klopt voor uw dak."
    ],
    foto: "img/rollen.jpg", fotoPos: "12% 50%", fotoAlt: "Rollen bitumen klaar op een plat dak", knop: "Stuur ons een bericht"
  },
  faq: [
    { v: "Wanneer moet mijn platte dak vervangen worden?", a: "Is de dakbedekking ouder dan 15 jaar, dan bestaat de kans dat vervangen niet lang meer op zich laat wachten. Laat het op tijd nakijken." },
    { v: "Hoe lang gaat een EPDM dak mee?", a: "Gemiddeld 40 tot 50 jaar. Een beschadiging is meestal makkelijk te herstellen." },
    { v: "Kan ik op mijn platte dak lopen?", a: "Een EPDM dak is stabiel en u kunt erop lopen. Laat ons vooraf weten wat u met het dak wilt, dan houden we er rekening mee." },
    { v: "Wat doet loodwerk aan mijn dak?", a: "Lood dicht de aansluiting tussen het dak en de gevel af, zodat er geen regenwater naar binnen kan." }
  ],
  band: { foto: "img/koper.jpg", fotoPos: "50% 40%", titel: "Plannen met uw dak?", tekst: "Bel, app of mail ons. We denken graag met u mee." },
  contact: {
    titel: "Offerte aanvragen", tekst: "Vertel kort wat er moet gebeuren, of stuur een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Dakrenovatie", "Nieuwbouw", "Lekkage", "Bitumen dakbedekking", "EPDM dakbedekking", "Zink- en loodwerk"],
    voorbeeld: "Bijvoorbeeld: nieuw dak op de aanbouw, ongeveer 30 m², met zinken dakrand"
  }
};

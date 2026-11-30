// Schaepmeester Schilderwerken (Wijchen). Bron: schaepmeester.nl + Google (4,6 / 10). Zie content.md.
// Alle foto's eigen (site + Google-profiel). Geen 06 of WhatsApp op de site: kanaal e-mail, geen WhatsApp-knoppen.
// Stockfoto's van hun site (iStock, kleuradvies, verfkosten) bewust niet gebruikt.
window.SITE = {
  naam: "Schaepmeester Schilderwerken",
  kortNaam: "Schaepmeester",
  plaats: "Wijchen",
  vak: "Schilder",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#2a2623", accent: "#e8742c" },
  telefoon: "024 - 37 85 543",
  telBel: "+31243785543",
  whatsapp: false,
  email: "info@schaepmeester.nl",
  adres: ["Bijsterhuizen 31-41", "6604 LV Wijchen"],
  google: { score: "4,6", aantal: "10" },
  voetTekst: "Allround schildersbedrijf uit Wijchen. Binnen- en buitenschilderwerk, plafond- en wandafwerking, houtrot, glas en betonreparaties, voor particulier en zakelijk.",

  hero: {
    regels: ["Lakwerk", "dat jaren", "mooi blijft."],
    tekst: "Al meer dan 35 jaar binnen- en buitenschilderwerk in Wijchen, Nijmegen en omstreken. Voor particulieren en bedrijven.",
    foto: "img/hero-schilder.jpg", fotoPos: "50% 62%", fotoPosMobiel: "30% 60%",
    fotoAlt: "Schilder van Schaepmeester lakt een deur in een groene gevel", donker: true,
    punten: ["35+ jaar ervaring", "Vrijblijvende offerte", "Particulier en zakelijk"]
  },

  marquee: ["Buitenschilderwerk", "Binnenschilderwerk", "Lakwerk", "Plafond- en wandafwerking", "Houtrot sanering", "Glas", "Betonreparaties", "Renovaties"],

  intro: {
    kicker: "Over Schaepmeester",
    tekst: "Ons visitekaartje is prachtig lakwerk. Kozijnen, deuren en trapleuningen vragen de meeste precisie, en daar ziet u het vakmanschap het best.",
    stats: [
      { getal: "35+", label: "Jaar ervaring" },
      { getal: "4,6", label: "Gemiddeld op Google" },
      { getal: "30 km", label: "Rond Nijmegen" },
      { getal: "Gratis", label: "Vrijblijvende offerte" }
    ]
  },

  diensten: {
    titel: "Alles voor uw schilderwerk",
    tekst: "Van één binnendeur tot een compleet VvE-complex. U krijgt vooraf een duidelijke, vrijblijvende offerte.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/steiger.jpg", pos: "50% 40%",
        tekst: "Goed buitenschilderwerk beschermt uw huis tegen vocht en houtrot en geeft het een frisse uitstraling.",
        punten: ["Kozijnen, deuren en daklijsten", "Houtrot direct meegenomen", "Materialen van de beste kwaliteit"] },
      { naam: "Binnenschilderwerk", foto: "img/trap.jpg", pos: "50% 45%",
        tekst: "Muren, plafonds, deuren en trappen strak geschilderd of gespoten, zonder gedoe met afplakken en strepen.",
        punten: ["Muren en plafonds schilderen of spuiten", "Krasvaste lak die niet vergeelt", "Trappen, plinten en radiatoren"] },
      { naam: "Plafond- en wandafwerking", foto: "img/wand.jpg", pos: "60% 50%",
        tekst: "Gaten, scheuren en oneffenheden weggewerkt, daarna geschilderd, behangen of gespoten zoals u wilt.",
        punten: ["Advies over de beste afwerking", "Ieder gewenst effect", "Woning en bedrijfspand"] }
    ],
    meer: [
      { naam: "Houtrot sanering", tekst: "Aangetast hout verwijderd, hersteld met pinnen en vulmiddel, onzichtbaar overschilderd." },
      { naam: "Glas", tekst: "Leveren, plaatsen en vervangen van glas, met advies op maat." },
      { naam: "Betonreparaties", tekst: "Betonrot hersteld en galerijen gecoat tegen nieuwe schade." },
      { naam: "Renovaties", tekst: "Complete renovaties: een oud pand weer als nieuw." }
    ]
  },

  werkwijze: {
    kicker: "Houtrot",
    titel: "Zo herstellen we houtrot",
    tekst: "Op tijd ingrijpen scheelt veel geld. Zo pakken we aangetast houtwerk aan.",
    foto: "img/balkon.jpg", fotoPos: "50% 15%", fotoAlt: "Schilder van Schaepmeester op een balkon",
    stappen: [
      { naam: "Inspectie", tekst: "We controleren het hout met een priem en meten het vochtgehalte." },
      { naam: "Verwijderen", tekst: "De oude verflaag en al het aangetaste hout gaan eruit, het gat wordt schoongemaakt." },
      { naam: "Herstellen", tekst: "Speciale pinnen versterken het gave hout, een vulmiddel vult het gat volledig op." },
      { naam: "Afwerken", tekst: "Glad geschuurd, onzichtbaar en klaar om te schilderen." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Geweldig vakmanschap, ons huis is niet meer te herkennen zo mooi! En het zijn nog gezellige gasten ook.", naam: "Jordy W." },
      { tekst: "Zeer vakkundig gedaan, waarbij we veel complimenten kregen vanuit verschillende eigenaren binnen de VVE over de goede manier van werken en het fijne contact tussen de schilders en de bewoners.", naam: "Tim J." },
      { tekst: "Het schilderwerk is strak en professioneel uitgevoerd. Er werd netjes gewerkt, afspraken werden nagekomen en de communicatie verliep prettig.", naam: "Radny BV" },
      { tekst: "Ter plaatse wordt gekeken hoe de huidige staat is en waar nodig wordt er service gericht advies gegeven… Het schilderwerk zag er top uit!", naam: "Tommy E." },
      { tekst: "Uitstekende snel werkende vakmensen, netjes en vriendelijk bovendien!", naam: "Alphons L." }
    ]
  },

  over: {
    kicker: "Over ons",
    titel: "Schilders uit Wijchen",
    tekst: [
      "Schaepmeester Schilderwerken is een allround schildersbedrijf met ruim 35 jaar ervaring, gevestigd op Bijsterhuizen in Wijchen.",
      "We werken voor particulieren, woningbouwverenigingen en VvE's, en voor bedrijven: scholen, kantoren, winkelcentra en fabrieken. Ons personeel wordt regelmatig bijgeschoold in nieuwe technieken."
    ],
    foto: "img/busjes.jpg", fotoPos: "50% 60%", fotoAlt: "De busjes van Schaepmeester voor het pand in Wijchen",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Wijchen, Nijmegen en omstreken",
    tekst: "Vanuit Wijchen werken we in een straal van zo'n 30 kilometer.",
    plaatsen: ["Wijchen", "Nijmegen", "Beuningen", "Elst", "Bemmel", "Lent", "Malden", "Groesbeek", "Arnhem", "Huissen", "Zevenaar", "Dieren", "Tiel", "Oss", "Uden", "Veghel", "Cuijk", "Boxmeer"]
  },

  faq: [
    { v: "Is een offerte vrijblijvend?", a: "Ja. Met een nauwkeurige omschrijving van de werkzaamheden maken we een gedetailleerde offerte. Daarna beslist u pas of u het werk aan ons geeft." },
    { v: "Werken jullie ook voor bedrijven en VvE's?", a: "Zeker. Naast particulieren werken we voor woningbouwverenigingen, VvE's, scholen, kantoren, winkelcentra en fabrieken." },
    { v: "Wat als er houtrot in mijn kozijnen zit?", a: "Dan nemen we de houtrot sanering mee als onderdeel van het schilderwerk, zodat de nieuwe verflaag weer jaren meegaat." }
  ],

  band: {
    foto: "img/kantoor-wit.jpg", fotoPos: "50% 50%",
    titel: "Tijd voor een frisse verflaag?",
    tekst: "Vraag een vrijblijvende offerte aan. We kijken ter plaatse en geven eerlijk advies."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen snel contact met u op.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Plafond- en wandafwerking", "Houtrot sanering", "Glas", "Betonreparaties", "Renovatie"]
  }
};

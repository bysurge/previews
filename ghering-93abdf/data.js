// Schildersbedrijf Ghering (Tilburg). Bron: ghering.nl (+ Google 5,0 / 1 review, niet getoond). Zie content.md.
// Alle foto's eigen (hun site), alleen 640px: daarom hero met donker verloop. Geen 06/WhatsApp: kanaal e-mail.
window.SITE = {
  naam: "Schildersbedrijf Ghering",
  kortNaam: "Ghering",
  plaats: "Tilburg",
  vak: "Schilder",
  logo: "img/logo.png",
  logoOpFoto: "img/logo.png",
  logoWit: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 46,
  kleuren: { brand: "#2b2620", accent: "#a8865a" },
  telefoon: "013 455 11 35",
  telBel: "+31134551135",
  whatsapp: false,
  email: "info@ghering.nl",
  adres: ["Saal van Zwanenbergweg 4", "5026 RN Tilburg"],
  ctaTekst: "Offerte aanvragen",
  navCta: "Offerte",
  voetTekst: "Tilburgs familiebedrijf sinds 1891, nu in de vierde generatie. Onderhoudsschilderwerk voor particulieren, bedrijven en instellingen.",

  hero: {
    regels: ["Schilderwerk", "sinds 1891."],
    tekst: "Een Tilburgs familiebedrijf in de vierde generatie. Van een tussenwoning tot een monumentaal pand: binnen en buiten, met oog voor een perfecte afwerking.",
    foto: "img/hero-villa.jpg", fotoPos: "50% 45%",
    fotoMobiel: "img/enschede-monument.jpg", fotoPosMobiel: "50% 40%",
    fotoAlt: "Geschilderde villa met erker en witte kozijnen",
    donker: true,
    punten: ["Familiebedrijf sinds 1891", "VCA en OnderhoudNL", "10 jaar GlansGarant"]
  },

  marquee: ["Buitenschilderwerk", "Binnenschilderwerk", "Monumenten", "Totaalonderhoud", "Glaszetten", "Gevelreiniging", "Betonreparatie", "Winterschilder", "Interieuradvies"],

  intro: {
    kicker: "Over Ghering",
    tekst: "In 1891 begon Johannes Ghering in Tilburg met zes knechts. Vier generaties later leidt Pieter Ghering het bedrijf, met dezelfde neus voor een perfecte afwerking en een goed gevoel voor wat de klant wil.",
    stats: [
      { getal: "1891", label: "Opgericht in Tilburg" },
      { getal: "4e", label: "Generatie Ghering" },
      { getal: "130", tel: 130, label: "GlansGarant-contracten" },
      { getal: "10 jaar", label: "Onderhoud gegarandeerd" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd",
  keurmerken: [
    { naam: "OnderhoudNL", sub: "Aangesloten", logo: "img/onderhoudnl.png" },
    { naam: "VCA*", sub: "Kiwa-gecertificeerd", logo: "img/vca.jpg" },
    { naam: "AF Erkend", sub: "Kwaliteitsmerk", logo: "img/af-erkend.png" }
  ],

  diensten: {
    titel: "Vakwerk, binnen en buiten",
    tekst: "Onderhoudsschilderwerk is onze hoofdzaak. Daaromheen regelen we alles wat uw pand verder nodig heeft.",
    items: [
      { naam: "Buitenschilderwerk", foto: "img/villa-erker.jpg", pos: "50% 50%", tekst: "Kozijnen, ramen, luiken en gevels, voor woonhuizen, bedrijfspanden en scholen. Met superieure lakken en veilig steigerwerk.",
        punten: ["Woonhuizen en landhuizen", "Bedrijfspanden en scholen", "Periodiek onderhoud"] },
      { naam: "Binnenschilderwerk", foto: "img/theater.jpg", pos: "50% 50%", tekst: "Van een woonkamer tot de zaal van een theater: binnenwerk voor particulieren, bedrijven en instellingen.",
        punten: ["Woningen en kantoren", "Theaters en scholen", "Zorginstellingen"] },
      { naam: "Monumenten", foto: "img/enschede-monument.jpg", pos: "50% 40%", tekst: "Restauratie en onderhoud van monumentale panden, met respect voor de details die het gebouw bijzonder maken.",
        punten: ["Restaureren en onderhouden", "Monumentale panden", "Oog voor perfecte afwerking"] },
      { naam: "Totaalonderhoud", foto: "img/hoogwerker.jpg", pos: "50% 50%", tekst: "Komt u bij het schilderwerk meer tegen? Onder regie van Ghering regelen we ook glas zetten, gevelreiniging, betonreparatie en klein bouwkundig onderhoud.",
        punten: ["Glas zetten", "Gevelreiniging en betonreparatie", "Eén aanspreekpunt"] },
      { naam: "Winterschilder", foto: "img/schilder-ladder.jpg", pos: "50% 50%", tekst: "Met producten die bij lage temperaturen doorwerken, afscherming en stralingsbronnen schilderen we ook in de winter. Binnenwerk in de winter levert bovendien interessante kortingen op.",
        punten: ["Buitenwerk ook in de winter", "Afscherming en verwarming", "Korting op binnenwerk"] },
      { naam: "Interieuradvies", foto: "img/behang-bloemen.jpg", pos: "50% 50%", tekst: "Onze stylisten adviseren particulieren, bedrijven en instellingen over kleur, inrichting, meubilair, stoffering en vloeren.",
        punten: ["Kleuradvies", "Inrichting en stoffering", "Samen met architecten"] }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Een greep uit ons werk",
    tekst: "Van Interpolis tot een monumentaal kantoorpand in Enschede. Veel van deze panden houden we al jaren in onderhoud.",
    items: [
      { foto: "img/enschede-zij.jpg", label: "Kantoorpand Enschede", sub: "Binnen en buiten geschilderd" },
      { foto: "img/interpolis-kraan.jpg", label: "Interpolis Tilburg", sub: "P-frames op het dak" },
      { foto: "img/lange-schijfstraat.jpg", label: "Lange Schijfstraat, Tilburg", sub: "Voormalige wolfabriek" },
      { foto: "img/durendael.jpg", label: "Durendael, Oisterwijk", sub: "Periodiek onderhoud" },
      { foto: "img/wit-herenhuis.jpg", label: "Herenhuis", sub: "Buitenschilderwerk" },
      { foto: "img/glas-in-lood.jpg", label: "Winkelpui met glas-in-lood", sub: "Restauratie" },
      { foto: "img/villa-entree.jpg", label: "Villa", sub: "Buitenschilderwerk" },
      { foto: "img/appartementen.jpg", label: "Appartementen", sub: "Onderhoud" }
    ]
  },

  garantie: {
    kicker: "GlansGarant", navNaam: "GlansGarant",
    titel: "10 jaar uw huis perfect in de verf",
    tekst: "Met het meerjarenonderhoudsplan van GlansGarant schilderen we uw woning in het eerste jaar compleet, en onderhouden we hem daarna elk jaar tegen een vooraf afgesproken tarief. Een huis in topconditie, zonder hoge uitgaven ineens.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Familiebedrijf sinds 1891",
        "10 jaar onderhoud gegarandeerd met GlansGarant",
        "Vooraf afgesproken tarief",
        "VCA* (Kiwa) gecertificeerd",
        "Aangesloten bij OnderhoudNL",
        "Professionals die regelmatig worden bijgeschoold"
      ]
    }
  },

  over: {
    kicker: "Over Pieter", navNaam: "Over ons",
    titel: "Pieter Ghering",
    rol: "Eigenaar, vierde generatie, sinds 1991",
    tekst: [
      "Pieter begon na zijn opleiding onderaan in de zaak van zijn vader Jan, en werkte zelf jaren als schilder mee. Bij het honderdjarig bestaan in 1991 nam hij de leiding over.",
      "Inmiddels werken we voor particulieren, aannemers, bedrijven, woningbouwverenigingen, zorginstellingen en scholen. Veel van hen al jarenlang."
    ],
    foto: "img/theater-schilder.jpg", fotoPos: "50% 50%", fotoAlt: "Schilder van Ghering aan het werk in een theaterzaal",
    badge: "img/logo.png", badgeVrij: true,
    knop: "Stuur Pieter een bericht"
  },

  werkgebied: {
    titel: "Tilburg en Brabant",
    tekst: "Vanuit Tilburg werken we in heel Noord-Brabant, en voor grotere projecten ook daarbuiten.",
    plaatsen: ["Tilburg", "Oisterwijk", "Berkel-Enschot", "Goirle", "Rijen", "Breda", "Eindhoven", "'s-Hertogenbosch", "Enschede"]
  },

  faq: [
    { v: "Hoe werkt GlansGarant?", a: "In het eerste jaar schilderen we uw woning compleet. Daarna onderhouden we hem elk jaar, tien jaar lang, tegen een vooraf afgesproken tarief." },
    { v: "Kunnen jullie ook in de winter schilderen?", a: "Ja. Met producten die bij lage temperaturen doorwerken, afscherming en stralingsbronnen kan buitenwerk ook in de winter. Binnenwerk in de winter levert bovendien korting op." },
    { v: "Doen jullie meer dan schilderen?", a: "Ja. Onder regie van Ghering regelen we ook glas zetten, gevelreiniging, betonreparatie en klein bouwkundig onderhoud. Zo heeft u één aanspreekpunt." }
  ],

  band: {
    foto: "img/interpolis-dak.jpg", fotoPos: "50% 50%",
    titel: "Toe aan een schilderbeurt?",
    tekst: "Vraag een vrijblijvende offerte aan. We kijken graag mee en geven eerlijk advies."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen snel contact met u op.",
    onderwerpen: ["Buitenschilderwerk", "Binnenschilderwerk", "Monument", "GlansGarant", "Totaalonderhoud", "Interieuradvies"]
  }
};

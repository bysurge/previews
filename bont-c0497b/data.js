// Schildersbedrijf Bont B.V. (Amsterdam). Bron: schildersbedrijfbont.nl + Google (4,2 / 18; score niet getoond, < 4,5). Zie content.md.
// Alle foto's eigen projectfoto's van hun site. Geen 06/WhatsApp: kanaal e-mail, geen WhatsApp-knoppen.
window.SITE = {
  naam: "Schildersbedrijf Bont",
  kortNaam: "Bont",
  plaats: "Amsterdam",
  vak: "Schilder",
  logo: "img/logo.png",
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 40,
  kleuren: { brand: "#1d1d1f", accent: "#d42a20" },
  telefoon: "020 497 4066",
  telBel: "+31204974066",
  whatsapp: false,
  email: "info@schildersbedrijfbont.nl",
  adres: ["Van Slingelandtstraat 10", "1051 CH Amsterdam"],
  ctaTekst: "Offerte aanvragen",
  navCta: "Offerte",
  voetTekst: "Schildersbedrijf uit Amsterdam voor particulieren, bedrijven, horeca, VvE's en instellingen. Binnen- en buitenschilderwerk, in heel Nederland.",

  hero: {
    regels: ["Schilderwerk", "met karakter."],
    tekst: "Van een grachtenpand in de steigers tot een complete brasserie: Schildersbedrijf Bont uit Amsterdam schildert binnen en buiten, voor particulieren en bedrijven.",
    foto: "img/hero-restaurant.jpg", fotoPos: "50% 50%",
    fotoMobiel: "img/gracht-steiger.jpg", fotoPosMobiel: "50% 50%",
    fotoAlt: "Geschilderd restaurantinterieur met glazen dak in Amsterdam",
    donker: true,
    punten: ["Vrijblijvende offerte op maat", "Verftechnisch rapport", "Garantie"]
  },

  marquee: ["Binnenschilderwerk", "Buitenschilderwerk", "Horeca", "Kantoren", "VvE's", "Woningbouw", "Restauratie", "Renovatie", "Houtrot"],

  intro: {
    kicker: "Over Bont",
    tekst: "Een jong, professioneel schildersbedrijf uit Amsterdam. Met kennis van zaken, vakmanschap en capaciteit pakken we zeer uiteenlopende opdrachten aan: van restauratie, onderhoud en renovatie tot woning- en utiliteitsbouw."
  },

  diensten: {
    titel: "Binnen, buiten en alles ertussen",
    tekst: "Klein of groot: van één kamer tot een complete woning, een kantoorpand of een horecazaak.",
    items: [
      { naam: "Binnenschilderwerk", foto: "img/interieur-wit.jpg", pos: "50% 50%", tekst: "Woonkamer, slaapkamer, badkamer of kantoor: we helpen met het totale binnenschilderwerk van uw woning of pand.",
        punten: ["Woningen en kantoren", "Klein en groot schilderwerk", "Schilderadvies vooraf"] },
      { naam: "Buitenschilderwerk", foto: "img/steiger-gevel.jpg", pos: "50% 45%", tekst: "De buitenkant van woningen, kantoren en bedrijfspanden schilderen is een specialisme van Bont. Ook houtrot lossen we op.",
        punten: ["Gevels, kozijnen en deuren", "Houtrot herstellen", "Ook in de steigers"] },
      { naam: "Horeca", foto: "img/brasserie-zaal.jpg", pos: "50% 50%", tekst: "Restaurants, brasseries, bars en clubs: we schilderden al heel wat horecazaken in Amsterdam en Amstelveen.",
        punten: ["Restaurants en brasseries", "Bars en nachtclubs", "Samen met ontwerpers"] },
      { naam: "Zakelijk", foto: "img/winkelstrip.jpg", pos: "50% 50%", tekst: "Schilderwerk en onderhoud van kantoorruimtes en panden, voor bedrijven, woningbouwverenigingen, zorginstellingen en overheden.",
        punten: ["Kantoren en winkels", "Woningbouwverenigingen", "Zorg en overheid"] },
      { naam: "VvE's", foto: "img/portiekwoningen.jpg", pos: "50% 50%", tekst: "Schilderwerk en onderhoud voor Verenigingen van Eigenaren, met een duidelijke offerte vooraf.",
        punten: ["Appartementencomplexen", "Onderhoudsadvies", "Verftechnisch rapport"] },
      { naam: "Onderhoud", foto: "img/gracht.jpg", pos: "50% 50%", tekst: "We zorgen dat uw pand er altijd goed bij staat, en pakken houtrot en andere problemen aan voor ze groter worden.",
        punten: ["Onderhoudsadvies", "Houtrotreparatie", "Garantie op ons werk"] }
    ]
  },

  galerij: {
    vorm: "recht", navNaam: "Projecten", kicker: "Projecten",
    titel: "Gerealiseerde projecten",
    tekst: "Een greep uit ons werk, van Amsterdamse grachten tot horeca en kantoren.",
    items: [
      { foto: "img/restaurant-dak.jpg", label: "Restaurant", sub: "Amsterdam" },
      { foto: "img/gracht-steiger.jpg", label: "Grachtenpand", sub: "In de steigers" },
      { foto: "img/lounge.jpg", label: "Lounge", sub: "Binnenschilderwerk" },
      { foto: "img/hoekpand.webp", label: "Hoekpand", sub: "Buitenschilderwerk" },
      { foto: "img/restaurant-planten.jpg", label: "Restaurant", sub: "Horeca" },
      { foto: "img/koepel.jpg", label: "Koepelzaal", sub: "Restauratie" },
      { foto: "img/winkel-leiden.jpg", label: "Winkel", sub: "Leiden" },
      { foto: "img/woonblok.jpg", label: "Woonblok", sub: "Buitenschilderwerk" }
    ]
  },

  garantie: {
    kicker: "Zekerheid", navNaam: "Werkwijze",
    titel: "Een scherpe prijs, zonder concessies",
    tekst: "Doordat we landelijk werken, hebben we contracten met verfleveranciers. Dat voordeel geven we door. U krijgt een vrijblijvende offerte op maat, eerlijk advies en garantie op ons werk.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Vrijblijvende offerte op maat",
        "Onderhoudsadvies",
        "Verftechnische rapporten van Sigma en/of Sikkens",
        "Garantie",
        "Uitsluitend vakkundige schilders in dienst",
        "Klein en groot schilderwerk"
      ]
    },
    merken: ["Sigma", "Sikkens"],
    merkenTekst: "Verftechnische rapporten van"
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Ondertussen heeft schildersbedrijf Bont al meerdere projecten voor ons uitgevoerd. Zeer content met zowel de communicatie als de uitvoering van de werkzaamheden … Een echte aanrader voor uw schilderwerk!", naam: "Tim O." },
      { tekst: "De schilders werken hard en netjes, ruimen na afloop alles weer op en het verfwerk ziet er prachtig uit. Vriendelijke mensen, uitstekende communicatie.", naam: "C.M. van R." },
      { tekst: "Wij hebben door dit bedrijf ons trappenhuis laten schilderen. Wij zijn zeer tevreden over de kwaliteit en ook de schilders zijn echte toppers! Er wordt heel netjes, secuur en hard gewerkt …", naam: "Irma" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Schildersbedrijf Bont",
    rol: "Schildersbedrijf uit Amsterdam",
    tekst: [
      "Bont is begonnen in de regio Amsterdam en werkt inmiddels in heel Nederland. We volgen de technische ontwikkelingen op de voet en adviseren u graag over alle mogelijkheden.",
      "Met genoeg ideeën en ervaring maken we iets bijzonders van uw ruimte, of het nu gaat om uw woning, kantoor of horecazaak."
    ],
    foto: "img/zaal-plafond.jpg", fotoPos: "50% 50%", fotoAlt: "Zaal met geschilderd plafond",
    badge: "img/beeldmerk.webp", badgeVrij: true,
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Amsterdam en heel Nederland",
    tekst: "Vanuit Amsterdam werken we in Noord-Holland en, voor grotere projecten, door het hele land.",
    plaatsen: ["Amsterdam", "Amstelveen", "Noord-Holland", "Leiden", "Heel Nederland"]
  },

  faq: [
    { v: "Is de offerte vrijblijvend?", a: "Ja. U krijgt een vrijblijvende offerte op maat, met onderhoudsadvies." },
    { v: "Doen jullie ook kleine klussen?", a: "Zeker. Van het schilderen van één kamer tot uw volledige woning of een groot project." },
    { v: "Werken jullie ook buiten Amsterdam?", a: "Ja. We zijn begonnen in de regio Amsterdam en werken inmiddels in heel Nederland." }
  ],

  band: {
    foto: "img/brasserie-zaal-2.jpg", fotoPos: "50% 50%",
    titel: "Klaar voor een nieuwe kleur?",
    tekst: "Vraag een vrijblijvende offerte aan. We denken graag met u mee."
  },

  contact: {
    titel: "Vraag een vrijblijvende offerte aan",
    tekst: "Vertel kort wat u wilt laten doen. We nemen snel contact met u op.",
    onderwerpen: ["Binnenschilderwerk", "Buitenschilderwerk", "Horeca", "Kantoor of bedrijfspand", "VvE", "Onderhoud"]
  }
};

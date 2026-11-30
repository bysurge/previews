// Future Installations (Schagen). Bron: futureinstallations.nl + Google (5,0 / 23, google/future-dak.json). Zie content.md.
// Alle foto's zijn eigen foto's van hun site (team, bus, daken), geen stock. Teamfoto's zonder namen (onbekend wie wie is).
window.SITE = {
  naam: "Future Installations",
  plaats: "Schagen",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 40,
  kleuren: { brand: "#10302a", accent: "#1f9a73" },
  telefoon: "085 060 9988",
  telBel: "+31850609988",
  whatsapp: false,
  email: "info@futureinstallations.nl",
  adres: ["De Lus 7", "1742 PH Schagen"],
  kvk: "76920976",
  google: { score: "5,0", aantal: "23" },
  navCta: "Offerte",
  ctaTekst: "Vraag een gratis offerte aan",
  voetTekst: "Dakdekkers voor lekkage, platte daken, isolatie en renovatie. Eén vast aanspreekpunt, van inspectie tot oplevering. Maandag t/m zaterdag bereikbaar van 07.00 tot 19.00 uur.",

  hero: {
    regels: ["Uw dak,", "vakkundig", "geregeld."],
    tekst: "Lekkage, platte daken, isolatie en complete renovaties. Eén vast aanspreekpunt, heldere uitleg en een offerte zonder verborgen kosten.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "58% 40%",
    donker: true,
    fotoAlt: "Dakdekker van Future Installations brandt bitumen op een plat dak",
    punten: ["Gratis inspectie bij lekkage", "Bereikbaar ma t/m za, 07.00-19.00", "Transparante prijzen"]
  },

  marquee: ["Lekkage", "Platte daken", "Dakisolatie", "Dakrenovatie", "Dakgoten", "Schoorstenen", "Nokvorsten", "Stormschade", "Vogelwering"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Snel handelen voorkomt vervolgschade. We herstellen direct of zorgen voor een noodreparatie.",
    knop: "Bel 085 060 9988"
  },

  intro: {
    kicker: "Over Future Installations",
    tekst: "Van een kleine lekkage tot een volledige renovatie met isolatie: u heeft één aanspreekpunt voor al uw dakwerk. We nemen de tijd om uit te leggen hoe we te werk gaan, zodat u precies weet waar u aan toe bent.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "23", tel: 23, label: "Reviews op Google" },
      { getal: "Gratis", label: "Inspectie bij lekkage" },
      { getal: "6 dagen", label: "Bereikbaar per week" }
    ]
  },

  diensten: {
    titel: "Alles voor uw dak",
    tekst: "Pannendak of plat dak, reparatie of renovatie. Na een inspectie krijgt u eerlijk advies en een duidelijke offerte.",
    items: [
      { naam: "Lekkage", foto: "img/pannendak.jpg", pos: "50% 30%",
        tekst: "Vochtplekken, schimmel of druppels: na een inspectie repareren we vaak direct. Is er meer aan de hand, dan volgt eerst een noodreparatie.",
        punten: ["Gratis inspectie", "Vaak direct gerepareerd", "Vrijblijvende offerte"] },
      { naam: "Platte daken", foto: "img/renovatie-plat.jpg",
        tekst: "Bitumen, EPDM of Resitrix. We inspecteren eerst de dakconstructie en adviseren wat het beste past bij uw situatie.",
        punten: ["Bitumen", "EPDM", "Resitrix"] },
      { naam: "Dakisolatie", foto: "img/isolatie-plat.jpg",
        tekst: "Volgens de warme dakmethode: PIR-isolatie bovenop het dakbeschot, afgewerkt met een water- en luchtdichte dakbedekking.",
        punten: ["Minder warmteverlies", "Geen vocht en schimmel", "Lagere energiekosten"] },
      { naam: "Dakrenovatie", foto: "img/drone-woningen.jpg",
        tekst: "Uw dak van A tot Z aangepakt, zodat u de komende jaren geen zorgen meer heeft. Van inspectie tot oplevering één vast aanspreekpunt.",
        punten: ["Kosteloze inspectie", "Pannendaken en platte daken", "Strak totaalplaatje"] }
    ],
    meer: [
      { naam: "Dakgoten", tekst: "Vernieuwen, repareren en reinigen van dakgoten." },
      { naam: "Schoorstenen", tekst: "Herstellen of verwijderen van schoorstenen." },
      { naam: "Nokvorsten", tekst: "Nokvorsten opnieuw vastzetten en afdichten." },
      { naam: "Stormschade", tekst: "Snel herstel, met foto's en offertes voor uw verzekering." },
      { naam: "Vogelwering", tekst: "Ook onder zonnepanelen." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Op het dak",
    tekst: "Een greep uit onze klussen, van platte daken tot dakgoten en schoorstenen.",
    items: [
      { foto: "img/hero.jpg", label: "Bitumen op een plat dak", pos: "50% 40%" },
      { foto: "img/isolatie-hellend.jpg", label: "Hellend dak isoleren" },
      { foto: "img/schoorsteen.jpg", label: "Schoorsteen herstellen" },
      { foto: "img/dakgoot-zonnepanelen.jpg", label: "Nieuwe dakgoot" },
      { foto: "img/nokvorsten.jpg", label: "Nokvorsten" }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Geen stress en geen verrassingen: we werken nauw met u samen.",
    foto: "img/team-2.jpg", fotoPos: "50% 25%", fotoAlt: "Dakdekker van Future Installations bij de bus",
    stappen: [
      { naam: "Inspectie", tekst: "We komen kijken en leggen in begrijpelijke taal uit wat er aan de hand is." },
      { naam: "Duidelijke offerte", tekst: "Een gedetailleerde offerte met transparante prijzen, zonder verborgen kosten." },
      { naam: "Vakkundig uitgevoerd", tekst: "Met hoogwaardige materialen en een flexibele planning." },
      { naam: "Nette oplevering", tekst: "We lopen alles samen na. U heeft het hele traject één vast aanspreekpunt." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Future Installations was de enige die de moeite nam om te komen kijken en direct in Jip en Janneke taal zeer vakkundig uit te leggen wat er nu aan de hand was. … Toppers zijn het.", naam: "Jero D." },
      { tekst: "Mike heeft het dak van mijn vakantiehuisje hersteld. Hij dacht vanaf het begin heel goed mee, was flexibel en kwam alle afspraken na. … Een vakman!", naam: "Mariel" },
      { tekst: "Future Installations heeft bij ons het platte dak gerenoveerd. Het contact vooraf was erg goed. … Het werk is snel en vakkundig uitgevoerd.", naam: "Sander S." },
      { tekst: "Snel contact, ondanks meerdere aanpassingen van mijn kant erg flexibel en dezelfde week de klus nog geklaard. Nette offerte van te voren voor een vaste prijs.", naam: "Maurice W." }
    ]
  },

  over: {
    kicker: "Het team", navNaam: "Over ons",
    titel: "De gezichten achter het bedrijf",
    rol: "Allround dakdekkers Mike, Justin en Ian",
    tekst: [
      "Prettig om te weten met wie je in zee gaat. Ons team van allround dakdekkers doet het werk zelf, van de eerste inspectie tot de oplevering.",
      "Dakwerk brengt soms wat zorgen met zich mee. Daarom nemen we de tijd om uit te leggen hoe we te werk gaan. Klanten waarderen die openheid, en ervaren vaak nauwelijks overlast."
    ],
    foto: "img/team-4.jpg", fotoPos: "50% 30%", fotoAlt: "Dakdekker van Future Installations bij de bus",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Hoe lang duurt een nieuw dak?", a: "Dat hangt af van de omvang, het materiaal en het weer. Gemiddeld streven we naar een paar dagen tot een week." },
    { v: "Welke materialen gebruiken jullie?", a: "Onder meer bitumen, EPDM, Resitrix, lood, dakpannen en zinkwerk. We helpen u kiezen wat past bij uw wensen en budget." },
    { v: "Helpen jullie bij stormschade met de verzekering?", a: "Ja. We blijven in contact en leveren de juiste foto's, omschrijvingen en offertes voor uw verzekeraar." },
    { v: "Geven jullie garantie?", a: "Ja, op zowel materialen als vakmanschap. De duur hangt af van het soort werk en de gebruikte materialen." }
  ],

  band: {
    foto: "img/drone-woningen.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Laat het vrijblijvend controleren. U krijgt eerlijk advies en een duidelijke offerte."
  },

  contact: {
    titel: "Vraag een gratis offerte aan",
    tekst: "Vertel kort wat er speelt. We nemen binnen één werkdag contact met u op. Bellen of mailen kan ook: maandag t/m zaterdag van 07.00 tot 19.00 uur.",
    onderwerpen: ["Lekkage", "Platte daken", "Dakisolatie", "Dakrenovatie", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: vochtplek op de slaapkamer onder het platte dak",
    belofte: "We nemen binnen één werkdag contact met u op."
  }
};

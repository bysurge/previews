// RERO Dakdekkers, Barendrecht. Bron: rerodakdekkers.nl (10-12, home + contact) + Google (5,0 uit 17). Zie content.md / google.md.
// Alle foto's eigen (projectfoto's van hun site + Google-profiel). Geen straatadres op hun site: alleen plaats + KvK.
// WhatsApp loopt via hun vaste nummer (zelf een WhatsApp-knop op hun site).
window.SITE = {
  naam: "RERO Dakdekkers",
  kortNaam: "RERO",
  plaats: "Barendrecht",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Barendrecht, specialist in platte daken en bitumen",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 46,
  kleuren: { brand: "#161616", accent: "#d0121b" },
  telefoon: "0180 23 41 03",
  telefoonIntl: "31180234103",
  telBel: "+31180234103",
  email: "info@rerodakdekkers.nl",
  adres: ["Barendrecht, Zuid-Holland"],
  kvk: "97205869",
  google: { score: "5,0", aantal: "17" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Gratis dakinspectie",
  waTekst: "Stuur ons een WhatsApp",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekker uit Barendrecht. Platte daken, bitumen, EPDM, dakisolatie, zink- en loodwerk en spoedreparaties bij lekkage.",

  hero: {
    regels: ["Duurzame daken.", "Eerlijke afspraken."],
    tekst: "RERO Dakdekkers is specialist in platte daken en bitumen. Van een snelle lekkagereparatie tot een complete dakrenovatie: vakkundig uitgevoerd, en u weet altijd waar u aan toe bent.",
    foto: "img/hero.jpg", fotoPos: "40% 60%",
    fotoPosMobiel: "38% 50%",
    fotoAlt: "Dakdekker van RERO brandt bitumen op een plat dak in Rotterdam",
    donker: true,
    punten: ["5 jaar garantie", "Gratis dakinspectie", "Heldere offertes"]
  },

  marquee: ["Platte daken", "Bitumen", "EPDM", "Dakisolatie", "Zinkwerk", "Loodwerk", "Lekkage", "Sedumdak", "Dakrenovatie"],

  spoed: {
    titel: "Lekkage? Wij zijn snel ter plaatse.",
    tekst: "We sporen de lekkage op en verhelpen hem duurzaam, zodat de schade aan uw woning of pand niet verder oploopt. Bel, of stuur eerst een paar foto's via WhatsApp.",
    knop: "Bel 0180 23 41 03"
  },

  intro: {
    kicker: "RERO Dakdekkers",
    tekst: "Bij RERO staan duidelijke communicatie en betrouwbaarheid centraal. U krijgt eerlijk advies en een heldere offerte, en we komen onze afspraken na. Voor particulieren, bedrijven en VvE's.",
    stats: [
      { getal: "5,0", label: "Op Google" },
      { getal: "5 jaar", label: "Garantie" },
      { getal: "€ 0", label: "Dakinspectie" },
      { getal: "6 dagen", label: "Per week bereikbaar" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een lekkage die vandaag nog gestopt moet worden tot een compleet nieuw dak, op maat en vakkundig afgewerkt.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Lekkages en spoedreparaties", foto: "img/balkon.jpg", pos: "50% 50%",
        tekst: "Snel ter plaatse om de lekkage op te sporen en duurzaam te verhelpen. Zo voorkomt u verdere schade aan uw woning of bedrijfspand.",
        punten: ["Snel ter plaatse", "Eerst de oorzaak opsporen", "Duurzaam hersteld"] },
      { naam: "Dakrenovatie", foto: "img/jori.jpg", pos: "50% 60%",
        tekst: "Is uw dak aan vervanging toe? We vernieuwen het volledig op maat, met bitumen of EPDM, strak afgewerkt tot in de hoekjes.",
        punten: ["Bitumen en EPDM", "Nieuwe daktrimmen en randen", "Op maat voor uw dak"] },
      { naam: "Gratis dakinspectie", foto: "img/stad.jpg", pos: "50% 55%",
        tekst: "We kijken kosteloos naar uw dak en geven eerlijk advies, met een duidelijke rapportage en een vrijblijvende offerte. Zo weet u precies waar u aan toe bent.",
        punten: ["Kosteloos en vrijblijvend", "Duidelijke rapportage", "Eerlijk advies"] },
      { naam: "Dakisolatie", foto: "img/woonhuis.jpg", pos: "50% 60%",
        tekst: "Een goed geïsoleerd dak houdt de warmte binnen in de winter en buiten in de zomer. We isoleren mee bij een renovatie of nieuwe dakbedekking.",
        punten: ["Mee te nemen bij renovatie", "Comfortabeler wonen", "Lagere energierekening"] },
      { naam: "Zink- en loodwerk", foto: "img/lichtstraat.jpg", pos: "50% 50%",
        tekst: "Dakgoten, randen en aansluitingen in zink en lood, netjes op maat gemaakt en waterdicht aangesloten op uw dak.",
        punten: ["Op maat gemaakt", "Waterdichte aansluitingen", "Netjes afgewerkt"] },
      { naam: "Sedumdaken", foto: "img/groendak.jpg", pos: "50% 60%",
        tekst: "Een groen dak met sedum op een stevige, waterdichte basis. Mooi om naar te kijken en duurzaam.",
        punten: ["Waterdichte onderlaag", "Groen en duurzaam", "Nieuwbouw en bestaand"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Een selectie uit ons werk",
    titel: "Strak en waterdicht opgeleverd",
    tekst: "Platte daken, balkons en sedumdaken, van woonhuis tot pand in de stad.",
    items: [
      { foto: "img/rotterdam.jpg", label: "Nieuw dak op een pand in de stad", sub: "Dakrenovatie", pos: "50% 55%" },
      { foto: "img/jori.jpg", label: "Compleet nieuw bitumen dak", sub: "Dakrenovatie", pos: "50% 60%" },
      { foto: "img/groendak.jpg", label: "Sedumdak", sub: "Nieuwbouw", pos: "50% 60%" },
      { foto: "img/grind.jpg", label: "Plat dak met grindrand", sub: "Afwerking", pos: "50% 55%" },
      { foto: "img/terras.jpg", label: "Dakterras met nieuwe dakbedekking", sub: "Renovatie", pos: "50% 60%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid voorop",
    titel: "Eerlijke afspraken, zwart op wit",
    tekst: "U krijgt vooraf een heldere offerte, zonder verrassingen achteraf. En op ons werk geven we garantie.",
    jaren: [
      { jaar: "5 jaar", tekst: "Garantie op onze werkzaamheden" }
    ],
    lijst: {
      titel: "Waarom klanten voor RERO kiezen",
      punten: ["Gratis dakinspectie en eerlijk advies", "Duidelijke communicatie", "Heldere offertes", "Snel ter plaatse bij lekkage", "Ook op zaterdagochtend bereikbaar"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Wat een vakmannen. Duidelijke communicatie vooraf en afspraken perfect nagekomen. … Ze hebben extra lang doorgewerkt om het dak dezelfde dag nog waterdicht te maken, en alles met een glimlach.", naam: "Jori V." },
      { tekst: "We hebben twee daken laten vernieuwen en alles is super verlopen. Ze konden op korte termijn al aan de slag, wat voor ons heel fijn was. … Ook de prijs was erg netjes, zeker voor het werk dat geleverd is.", naam: "Nick B." },
      { tekst: "Lekkage van ons dak hebben ze perfect verholpen. Naast dat het ontzettend vriendelijke jongens zijn, konden ze snel ter plekke zijn en was de prijs dik in orde!", naam: "Brigit D." },
      { tekst: "De mannen werken netjes, komen hun afspraken na en weten duidelijk waar ze mee bezig zijn. Er wordt goed meegedacht en alles wordt vakkundig afgewerkt.", naam: "Deryn R." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakwerk met eerlijke afspraken",
    tekst: [
      "RERO Dakdekkers is specialist in platte daken en bitumen. Of het nu gaat om een lekkage, een inspectie of een complete dakrenovatie: we leggen eerlijk uit wat er nodig is en u krijgt een heldere offerte.",
      "Tijdens het werk houden we u op de hoogte, we werken netjes en we komen onze afspraken na. Zo weet u altijd waar u aan toe bent."
    ],
    foto: "img/hero.jpg", fotoPos: "40% 60%", fotoAlt: "Dakdekker van RERO aan het werk op een plat dak",
    knop: "Bel of app ons"
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Van het eerste contact tot een waterdicht dak.",
    stappen: [
      { naam: "Contact", tekst: "Bel, mail of app ons, gerust met een paar foto's van uw dak of het probleem." },
      { naam: "Gratis inspectie", tekst: "We kijken kosteloos naar uw dak en geven eerlijk advies." },
      { naam: "Heldere offerte", tekst: "U krijgt een duidelijke, vrijblijvende offerte. Geen verrassingen achteraf." },
      { naam: "Vakkundig uitgevoerd", tekst: "Netjes gewerkt en waterdicht opgeleverd, met 5 jaar garantie." }
    ]
  },

  faq: [
    { v: "Kost een dakinspectie iets?", a: "Nee. De dakinspectie is gratis. U krijgt eerlijk advies, een duidelijke rapportage en een vrijblijvende offerte." },
    { v: "Ik heb een lekkage. Hoe snel kunnen jullie komen?", a: "Bij lekkage zijn we snel ter plaatse om de oorzaak op te sporen en de schade te beperken. Bel ons, of stuur een WhatsApp met een paar foto's." },
    { v: "Welke garantie krijg ik?", a: "Op onze werkzaamheden krijgt u 5 jaar garantie." },
    { v: "Werken jullie ook voor bedrijven en VvE's?", a: "Ja. We werken voor particulieren, bedrijven en VvE's." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 07:00 tot 17:00 en op zaterdag van 08:00 tot 13:00." }
  ],

  band: {
    foto: "img/rotterdam.jpg", fotoPos: "50% 55%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Vraag een gratis dakinspectie aan. We vertellen u eerlijk wat er nodig is, en wat niet."
  },

  contact: {
    titel: "Vraag vrijblijvend een offerte aan",
    tekst: "Een vraag, een lekkage of plannen voor uw dak? Vertel kort wat er speelt, liefst met de geschatte dakoppervlakte. Via WhatsApp kunt u meteen foto's sturen.",
    onderwerpen: ["Lekkage of dakreparatie", "Dakrenovatie of nieuwe dakbedekking", "Dakinspectie of onderhoud", "Dakisolatie", "Zink- of loodwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: lekkage bij de dakrand, plat dak van ca. 30 m²",
    belofte: "Gratis dakinspectie, eerlijk advies."
  }
};

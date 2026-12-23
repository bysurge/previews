// Van den Wijngaard Dakbedekkingen (Uden). Bron: wijngaard-dakbedekkingen.nl (23-12) + Google (4,6 / 10).
// Er is maar 1 eigen foto (576 px); die staat ingelijst in de hero. Verder bewust geen foto's.
window.SITE = {
  naam: "Van den Wijngaard Dakbedekkingen", kortNaam: "Van den Wijngaard", plaats: "Uden", vak: "Dakdekker",
  titelExtra: "Specialist in platte daken uit Uden",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoHoogte: 38,
  kleuren: { brand: "#26282c", accent: "#ff4a24", ink: "#1b1d20", bg: "#f4f3f1", paper: "#fdfcfb", sand: "#e8e5e1", line: "#dbd7d2", muted: "#625f5c" },
  telefoon: "06 53 45 69 89", telefoonIntl: "31653456989", telBel: "+31653456989",
  email: "info@wijngaard-dakbedekkingen.nl", adres: ["Vaarzenhof 106", "5403 TT Uden"], kvk: "92205801",
  google: { score: "4,6", aantal: "10" },
  navCta: "Offerte aanvragen", ctaTekst: "Offerte aanvragen", waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Van den Wijngaard Dakbedekkingen uit Uden is specialist in platte daken: nieuwbouw, renovatie, isolatie en onderhoud.",

  hero: { regels: ["Specialist in", "platte daken."],
    tekst: "Een nieuw dak, een lekkage of onderhoud? Vanuit Uden werken we voor particulieren, aannemers en woningcorporaties.",
    foto: "img/hero.jpg", fotoPos: "50% 50%", fotoAlt: "Gebogen dak met nieuwe dakbedekking op een bouwproject",
    punten: ["Gecertificeerde dakdekkers", "Van woning tot hallenbouw", "Deskundig en eerlijk advies"] },
  marquee: ["Bitumen", "EPDM", "PVC", "TPO", "FPO", "Groendak", "Dakisolatie", "Zink zetwerk"],
  spoed: { titel: "Lekkage aan uw dak?", tekst: "Bel of stuur een foto. We zoeken de oorzaak en maken het dak weer waterdicht." },

  intro: { kicker: "Dakdekkers uit Uden", tekst: "Van een garage tot een grote hal: een plat dak moet vooral jarenlang droog blijven. Daarom kijken we goed naar uw dak, geven we eerlijk advies en werken we strikt volgens de veiligheidsnormen." },

  diensten: { titel: "Complete service voor uw dak", tekst: "Nieuwbouw, renovatie of onderhoud. Wij nemen het hele dak uit handen.", knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuw dak", soort: "Nieuw dak of renovatie", tekst: "Dakbedekking voor nieuwbouw en renovatie. We adviseren welk materiaal bij uw dak en gebruik past.", punten: ["Particuliere woningen", "Hallenbouw", "Woningcorporaties"] },
      { naam: "Isolatie", tekst: "Een goed geïsoleerd dak geeft meer comfort in huis en lagere energiekosten.", punten: ["Meer comfort", "Lagere energiekosten"] },
      { naam: "Onderhoud", tekst: "Laat uw dak regelmatig controleren. Zo blijft het waterdicht en voorkomt u verrassingen.", punten: ["Controle op schade", "Naden en doorvoeren", "Dak en afvoeren schoon"] },
      { naam: "Lekkage", tekst: "Water binnen? We zoeken uit waar het vandaan komt en herstellen het, ook het loodwerk.", punten: ["Oorzaak zoeken", "Herstel van het dak"], knop: "Lekkage melden" }
    ] },

  garantie: { kicker: "Soorten dakbedekking", navNaam: "Dakbedekking", titel: "Zes manieren om droog te blijven",
    tekst: "Elk materiaal heeft zijn eigen sterke punten. We leggen u graag uit wat voor uw dak slim is.",
    jaren: [
      { jaar: "Bitumen", tekst: "Sterk en duurzaam. Ideaal voor intensief belaste daken en renovaties." },
      { jaar: "EPDM", tekst: "Rubber dat tientallen jaren meegaat. Aangebracht zonder open vuur." },
      { jaar: "PVC", tekst: "Licht en sterk. Goed bij strenge eisen aan brandveiligheid." },
      { jaar: "TPO", tekst: "Weerkaatst de zon en kan goed tegen warmte. Voor energiezuinige daken." },
      { jaar: "FPO", tekst: "Flexibel, met een lange levensduur en zonder weekmakers." },
      { jaar: "Groendak", tekst: "Houdt regenwater vast, isoleert en verlengt de levensduur van het dak." } ],
    lijst: { titel: "Waarom Van den Wijngaard", punten: ["Gecertificeerde dakdekkers", "Actuele kennis van materialen", "Strikt volgens de veiligheidsnormen", "Kleine en grote projecten"] } },

  werkwijze: { titel: "Zo gaan we te werk", tekst: "Van eerste vraag tot waterdicht dak.",
    stappen: [ { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." }, { naam: "Advies", tekst: "We bekijken uw dak en vertellen eerlijk wat nodig is." }, { naam: "Offerte", tekst: "U krijgt een offerte op maat voor uw dak." }, { naam: "Uitvoering", tekst: "We werken veilig, netjes en ruimen alles op." } ] },

  reviews: { titel: "Netjes en volgens afspraak", items: [
      { tekst: "Zeer tevreden over het geleverde werk. Werken goed, snel, netjes en ruimen alles op. … Lekkage schoorsteen goed verholpen. … Een aanrader.", naam: "Carla V." },
      { tekst: "Netjes en volgens afspraak. Aan te raden!", naam: "Rodieke T." },
      { tekst: "Leveren netjes werk!", naam: "Nicky van den B." } ] },

  faq: [
    { v: "Werken jullie ook voor particulieren?", a: "Ja. We werken voor particulieren, aannemers en woningcorporaties. Van een dak aan huis tot grote hallenbouw." },
    { v: "Kan mijn dak zonder open vuur worden gelegd?", a: "Ja. EPDM brengen we volledig zonder open vuur aan." },
    { v: "Wat houdt onderhoud in?", a: "We controleren het dak op beschadigingen, kijken naar naden en dakdoorvoeren en maken het dak en de afvoeren schoon." },
    { v: "Welke dakbedekking is het duurzaamst?", a: "EPDM scoort hoog: het gaat lang mee en is goed recyclebaar. Een groendak verlengt de levensduur van het dak. We kijken graag wat bij u past." } ],
  contact: { titel: "Offerte aanvragen", tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur een WhatsApp met een foto.", onderwerpen: ["Nieuw dak of renovatie", "Isolatie", "Onderhoud", "Lekkage", "Iets anders"], voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw vernieuwen en isoleren" }
};

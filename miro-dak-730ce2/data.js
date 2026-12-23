// Miro Dakwerken (Den Helder). Bron: mirodakwerken.nl (23-12) + Google (4,5 / 25).
// Stockfoto's van hun site (Pexels: shingles, staalplaat, vochtplafond) zijn niet gebruikt.
window.SITE = {
  naam: "Miro Dakwerken", kortNaam: "Miro", plaats: "Den Helder", vak: "Dakdekker", titelExtra: "Dakdekker in Den Helder en op Texel",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoWit: "img/logo-wit.png", logoHoogte: 56,
  kleuren: { brand: "#17405f", accent: "#9acb4f", ink: "#12303f", bg: "#f3f6f7", paper: "#fcfdfd", sand: "#e3eaed", line: "#d2dce1", muted: "#566a75" },
  telefoon: "06 11 75 54 10", telefoonIntl: "31611755410", telBel: "+31611755410", email: "info@mirodakwerken.nl",
  adres: ["Brouwerstraat 29", "1781 TK Den Helder"], kvk: "77591712",
  google: { score: "4,5", aantal: "25" },
  navCta: "Offerte aanvragen", ctaTekst: "Gratis offerte aanvragen", waTekst: "App Mikey", waContact: "Stuur een foto van uw dak",
  voetTekst: "Miro Dakwerken uit Den Helder: dakrenovatie, lekkages en onderhoud in Den Helder, op Texel en omgeving.",
  hero: { donker: true,
    regels: ["Een dak dat", "tegen de", "wind kan."],
    tekst: "Miro Dakwerken renoveert, repareert en onderhoudt daken in Den Helder en op Texel. Al sinds 2013.",
    foto: "img/hero.jpg", fotoPos: "56% 20%", fotoPosMobiel: "56% 35%", fotoAlt: "Dakdekker van Miro Dakwerken brandt een rol bitumen op een plat dak",
    punten: ["Meer dan 500 daken geholpen", "VCA-gecertificeerd", "Gratis offerte"]
  },
  marquee: ["Bitumen daken", "Kunststof daken", "Pannendaken", "Lekkages", "Stormschade", "Lood- en zinkwerk", "Dakgoten", "Dakisolatie", "Sedumdaken", "Solartubes", "Dakinspectie"],
  spoed: { titel: "Lekkage of stormschade?", tekst: "Wacht niet te lang, dan blijft de schade beperkt. Bel direct of stuur een foto." },
  intro: {
    kicker: "Dakdekker uit Den Helder",
    tekst: "Mikey groeide op in een familie van dakdekkers, hier in Den Helder. Hij weet wat wind, zout en regen met een dak doen. Samen met Romy begon hij Miro Dakwerken, en zorgt hij dat u droog zit."
  },
  diensten: {
    titel: "Waar we u mee helpen", tekst: "Voor woningen en bedrijven. We komen eerst kijken en bespreken dan wat de beste oplossing is.", knop: "Offerte aanvragen",
    items: [
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 55%", tekst: "Is uw dak op? We vernieuwen het helemaal, en kunnen meteen de isolatie verbeteren of een ander soort dak leggen.", punten: ["Bitumen of kunststof", "Nieuwe dakpannen", "Isolatie erbij"] },
      { naam: "Lekkage opsporen", foto: "img/scheur.jpg", pos: "50% 70%", soort: "Lekkage of schade", tekst: "Vochtplekken op het plafond, maar geen idee waar het vandaan komt? Wij zoeken het lek en maken het dicht, vaak zonder hak- en breekwerk.", punten: ["Dakkapel en schoorsteen", "Goten en afvoeren", "Stormschade"], knop: "Lekkage melden" },
      { naam: "Dakkapel en aanbouw", foto: "img/dakkapel.jpg", pos: "50% 50%", tekst: "Nieuwe dakbedekking op uw dakkapel, aanbouw of garage, met een strakke rand eromheen.", punten: ["Bitumen dakbedekking", "Dakranden", "Garagedaken"] },
      { naam: "Inspectie en onderhoud", foto: "img/plat.jpg", pos: "50% 45%", tekst: "Laat uw dak regelmatig nakijken. Kleine problemen lossen we op voordat het grote worden.", punten: ["Onafhankelijke inspectie", "Periodiek onderhoud"], knop: "Inspectie aanvragen" }
    ],
    meer: [
      { naam: "Lood, zink en goten", tekst: "Dakgoten, hemelwaterafvoeren, voeglood en ander lood- en zinkwerk." },
      { naam: "Solartubes", tekst: "Echt daglicht in een donkere ruimte, thuis of op kantoor." },
      { naam: "Sedumdak", tekst: "Een groen dak met planten." },
      { naam: "Nieuwbouw", tekst: "Een nieuw plat dak voor uw nieuwbouw." }
    ]
  },
  voorNa: {
    titel: "Van mos en plassen naar strak en droog", tekst: "Ditzelfde dak aan het water kreeg een nieuwe laag bitumen, met nieuwe doorvoeren en een nette rand. Schuif en zie het verschil.",
    items: [{ naam: "Dak aan het water", voor: "img/voor.jpg", na: "img/na.jpg" }]
  },
  galerij: {
    vorm: "mozaiek", kicker: "Ons werk", titel: "Daken in de Kop en op Texel", tekst: "Foto's van onze eigen klussen.",
    items: [
      { foto: "img/water.jpg", label: "Plat dak aan het water", sub: "Texel", pos: "50% 45%" },
      { foto: "img/oranje.jpg", label: "Plat dak naast pannendak", sub: "Den Helder" },
      { foto: "img/aanbouw.jpg", label: "Dak van een aanbouw", sub: "Texel" },
      { foto: "img/plat.jpg", label: "Nieuwe dakbedekking", sub: "Bitumen", pos: "50% 60%" }
    ]
  },
  werkwijze: {
    titel: "Eerst kijken, dan pas doen", tekst: "Elk dak is anders. Daarom komen we altijd eerst langs.", foto: "img/hero.jpg", fotoAlt: "Dakdekker aan het werk op een plat dak", fotoPos: "56% 45%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Spoed? Dan is bellen het snelst." },
      { naam: "Langskomen", tekst: "We bekijken uw dak ter plekke en zien wat er aan de hand is." },
      { naam: "Opties bespreken", tekst: "U hoort wat er kan en krijgt een prijs, voordat we beginnen." },
      { naam: "Uitvoeren", tekst: "We doen het werk. En zien we onderweg nog iets, dan hoort u dat." }
    ]
  },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "In de snijdende, koude noordenwind en tussen de buien door hebben ze zonder ook maar één keer te klagen keihard doorgewerkt. Echte vakmensen met verstand van zaken die hun afspraken nakomen.", naam: "Nicolaas B." },
      { tekst: "Aardige en betrouwbare dakdekker! Levert goed werk, vertelt wat hij, en waarom doet. … Reageert snel en komt zijn afspraken na.", naam: "Willem B." },
      { tekst: "Woensdag gebeld en donderdag ochtend langs gekomen. Leuke ontmoeting en direct werd de lekkage gezien én meteen opgelost.", naam: "Niels N." }
    ]
  },
  over: {
    kicker: "Over ons", navNaam: "Over ons", titel: "Opgegroeid in het vak", rol: "Mikey en Romy, Miro Dakwerken",
    tekst: ["Mikey is geboren en getogen in Den Helder. Hij volgde een vierjarige dakopleiding, haalde zijn VCA-diploma en deed jarenlang ervaring op. Samen met Romy richtte hij Miro Dakwerken op.", "Particulier of zakelijk, een kleine reparatie of een compleet nieuw dak: uw dak staat bij ons op één."],
    foto: "img/water.jpg", fotoPos: "50% 45%", fotoAlt: "Nieuw plat dak aan het water op Texel", badge: "img/vca.png", badgeVrij: true, knop: "Stuur Mikey een bericht"
  },
  faq: [
    { v: "Wat kost het als jullie schade komen opnemen?", a: "Voor het opnemen van schade rekenen we €75. Mogen we de schade herstellen, dan gaat dat bedrag van de factuur af." },
    { v: "Is een offerte gratis?", a: "Ja. Weet u al waar het lek zit? Omschrijf het in uw aanvraag, dan kunnen we vaak direct een prijs sturen." },
    { v: "Heb ik een renovatie nodig of is repareren genoeg?", a: "Bij een paar verschoven pannen of kleine scheurtjes is een reparatie genoeg. Een renovatie raden we alleen aan als het echt nodig is." },
    { v: "Komen jullie ook buiten Den Helder?", a: "Ja, we werken ook op Texel en in de omgeving van Den Helder." }
  ],
  band: { foto: "img/renovatie.jpg", fotoPos: "50% 50%", titel: "Weer zeker van een droog huis?", tekst: "Bel of app Mikey, dan kijken we samen naar uw dak." },
  contact: {
    titel: "Gratis offerte aanvragen", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto van uw dak.",
    onderwerpen: ["Dakrenovatie", "Lekkage of schade", "Dakkapel en aanbouw", "Inspectie en onderhoud", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: nieuwe dakbedekking op de dakkapel", belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

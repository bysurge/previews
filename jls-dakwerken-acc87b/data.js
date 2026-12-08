// JLS Dakwerken (Arnhem). Bron: jlsdakwerken.nl (8-12) + Google (4,9 / 37). Zie content.md en google.md.
// Eigenaar Kobus Soering (staat op hun over-ons-pagina). Alleen eigen foto's (site + Google).
window.SITE = {
  naam: "JLS Dakwerken",
  kortNaam: "JLS",
  plaats: "Arnhem",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Arnhem, Velp en omstreken",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-foto.png",
  logoHoogte: 50,
  kleuren: { brand: "#1d1b1b", accent: "#d0342c", ink: "#181616" },
  telefoon: "06 51 09 33 80",
  telefoonIntl: "31651093380",
  telBel: "+31651093380",
  email: "jlsdakwerken@hotmail.com",
  adres: ["Malsenlaan 6", "6825 BZ Arnhem"],
  kvk: "87041758",
  google: { score: "4,9", aantal: "37" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  waTekst: "App Kobus",
  waContact: "App ons, liefst met een foto",
  voetTekst: "JLS Dakwerken: familiebedrijf voor onderhoud, reparatie en renovatie van daken, goten en schoorstenen in Arnhem, Velp en heel Gelderland.",

  hero: {
    regels: ["Uw dak in", "goede handen."],
    tekst: "Familiebedrijf voor onderhoud, reparatie en renovatie. Van een lekkend bitumen dak tot een compleet nieuw pannendak, in Arnhem, Velp en heel Gelderland.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "28% 50%",
    fotoAlt: "Woning met een nieuw pannendak, met de steiger van JLS Dakwerken",
    donker: true,
    punten: ["Familiebedrijf", "Meer dan 30 jaar ervaring", "Elke dag bereikbaar via app"]
  },

  marquee: ["Pannendaken", "Bitumen daken", "Schoorsteen vegen", "Schoorsteenreparatie", "Schoorsteenkappen", "Dakramen", "Dakgoten", "Lood- en zinkwerk", "Dakisolatie", "Groendaken", "Dakinspectie"],

  spoed: {
    titel: "Lekkage? App een foto.",
    tekst: "We zijn elke dag bereikbaar via app en mail. Stuur een foto van het probleem, dan nemen we snel contact met u op.",
    knop: "Bel 06 51 09 33 80"
  },

  intro: {
    kicker: "Familiebedrijf Soering",
    tekst: "Geen grote logge organisatie, maar een klein familiebedrijf met passie voor het vak. Persoonlijk vakmanschap, eerlijk advies en een dak waar u weer jaren mee vooruit kunt.",
    stats: [
      { getal: "30+", tel: 30, label: "Jaar ervaring in het vak" },
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "37", tel: 37, label: "Reviews op Google" },
      { getal: "Elke dag", label: "Bereikbaar via app en mail" }
    ]
  },

  diensten: {
    titel: "Alles voor dak, goot en schoorsteen",
    tekst: "Onderhoud, reparatie en renovatie. Klein of groot: u krijgt een duidelijke offerte of een snelle raming vooraf.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/pannen.jpg", pos: "50% 50%",
        tekst: "Kapotte pannen vervangen of het hele dak opnieuw: folie, panlatten en nieuwe dakpannen.",
        punten: ["Dakpannen vervangen", "Dakrenovatie", "Nokvorsten"] },
      { naam: "Bitumen daken", foto: "img/bitumen.jpg", pos: "50% 55%",
        tekst: "Lekkage op een plat dak, aanbouw of overkapping? We repareren het bitumen of branden een nieuwe laag.",
        punten: ["Lekkage verhelpen", "Dak vervangen", "Groendaken"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen.jpg", pos: "50% 45%",
        tekst: "Vegen, repareren en kappen plaatsen. Zodat de schoorsteen weer lekker én veilig trekt.",
        punten: ["Schoorsteen vegen", "Reparatie", "Schoorsteenkappen"] },
      { naam: "Dakgoten", foto: "img/goot.jpg", pos: "50% 50%",
        tekst: "Lekt de dakgoot? We repareren hem, zodat het water weer netjes wegloopt.",
        punten: ["Dakgoot reparatie", "Lekkages"] },
      { naam: "Lood en doorvoeren", foto: "img/lood.jpg", pos: "50% 50%",
        tekst: "Daklood vervangen of repareren en dakdoorvoeren waterdicht afwerken, zoals het hoort.",
        punten: ["Daklood", "Lood inslijpen", "Dakdoorvoeren"] },
      { naam: "Dakramen en isolatie", foto: "img/dakraam.jpg", pos: "50% 50%",
        tekst: "Meer licht op zolder of een warmer huis: we plaatsen dakramen en isoleren uw dak.",
        punten: ["Dakramen", "Dakisolatie", "Dakinspectie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Ons werk",
    titel: "Recent werk",
    tekst: "Een greep uit daken die we in Arnhem en omgeving hebben aangepakt.",
    items: [
      { foto: "img/p1.jpg", label: "Pannendak vernieuwd, met nieuwe folie en panlatten", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/p2.jpg", label: "Dakwerk in het centrum van Arnhem", sub: "Pannendak", pos: "50% 40%" },
      { foto: "img/p3.jpg", label: "Nieuw bitumen dak op een aanbouw", sub: "Plat dak", pos: "50% 60%" },
      { foto: "img/p4.jpg", label: "Loodwerk aan de schoorsteen", sub: "Loodwerk", pos: "50% 50%" },
      { foto: "img/p5.jpg", label: "Pannendak met dakkapel", sub: "Pannendak", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "In een handomdraai geregeld",
    tekst: "Zo gaat het bij ons, van eerste bericht tot droog dak.",
    stappen: [
      { naam: "Bellen of appen", tekst: "U belt, appt of mailt ons. We nemen snel contact met u op." },
      { naam: "Even kijken", tekst: "We maken een afspraak en komen zo nodig op locatie de situatie bekijken." },
      { naam: "Offerte of raming", tekst: "U krijgt een offerte, of als het snel moet een vlotte raming van de kosten." },
      { naam: "Uitvoering", tekst: "In overleg plannen we een datum en lossen we het netjes voor u op." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Voor het verhelpen van een lekkage aan mijn bitumen dak heeft Kobus van JLS Dakwerken mij enorm goed en snel geholpen. … Geen ingewikkelde verhalen of onnodige poespas, maar deskundig advies, meedenken in oplossingen en gewoon goed vakwerk leveren.", naam: "Bob van R." },
      { tekst: "Jlsdakwerken heeft bij ons het hele dak voorzien van dampopenfolie, … nieuwe panlatten en nieuwe dakpannen! Ook hebben ze 2 dakramen geplaatst! Ons dak ziet er weer top uit en kan er weer 60 jaar tegenaan!", naam: "Dorsilla K." },
      { tekst: "Ik had een grote lekkage aan het dak van de aanbouw. Het dak bleek aan vervanging toe te zijn. JLS heeft het dak naar grote tevredenheid vervangen. Communicatie prima, harde werkers, persoonlijke aanpak.", naam: "Marion B." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Vakmanschap van vader op zoon",
    rol: "Kobus Soering, eigenaar",
    tekst: [
      "Kobus leerde het vak van zijn vader, leermeester Driekus Soering, die meer dan 40 jaar dakdekker was. Kobus nam het bedrijf met trots over en zet de familietraditie voort.",
      "Van zijn vader leerde hij ook: behandel anderen zoals je zelf behandeld wilt worden. Daarom staan duidelijke communicatie en een respectvolle aanpak bij ons net zo hoog als goed vakwerk."
    ],
    foto: "img/over.jpg", fotoPos: "50% 55%", fotoAlt: "Steiger van JLS Dakwerken bij een dakrenovatie",
    knop: "App Kobus"
  },

  werkgebied: {
    titel: "Arnhem, Velp en heel Gelderland",
    tekst: "We zijn gevestigd aan de voet van de Posbank, op de rand van Velp (Rheden) en Arnhem, en werken in de hele regio Gelderland en omstreken."
  },

  faq: [
    { v: "Ik heb een lekkage. Wat nu?", a: "App of bel ons, het liefst met een foto. We zijn elke dag bereikbaar via app en mail en komen zo snel mogelijk kijken." },
    { v: "Wat kost het?", a: "Dat hangt af van de klus. U krijgt vooraf een offerte, of als het snel moet een vlotte raming van de kosten." },
    { v: "Vegen jullie ook schoorstenen?", a: "Ja. We vegen en repareren schoorstenen en plaatsen schoorsteenkappen, zodat alles weer veilig werkt." },
    { v: "Werken jullie ook buiten Arnhem?", a: "Zeker. We werken in Arnhem, Velp en de hele regio Gelderland en omstreken." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Droog en warm, ook over een aantal jaren",
    tekst: "Vertel ons wat er aan uw dak speelt. We denken mee en lossen het voor u op."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak, goot of schoorsteen speelt. Een foto helpt ons enorm.",
    onderwerpen: ["Lekkage", "Pannendak", "Bitumen dak", "Schoorsteen", "Dakgoot", "Dakraam", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: het dak van de aanbouw lekt bij de muur",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

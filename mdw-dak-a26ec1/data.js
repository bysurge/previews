// Dakdekkersbedrijf MDW (Brunssum). Bron: dakdekkersbedrijfmdw.nl (23-12) + Google (4,6 / 10).
// Prijs onderhoudsplan weggelaten: hun site noemt zowel 69 als 79 euro.
window.SITE = {
  naam: "Dakdekkersbedrijf MDW", kortNaam: "MDW", plaats: "Brunssum", vak: "Dakdekker",
  logo: "img/logo.png", logoOpFoto: "img/logo-wit.png", logoWit: "img/logo-wit.png", logoVorm: "breed", logoMetNaam: false, logoHoogte: 46,
  kleuren: { brand: "#0b3d63", accent: "#b5cf2f", ink: "#0a2a45", bg: "#f3f5f3", paper: "#fbfcfa", sand: "#e3e8e2", line: "#d5dcd6", muted: "#566570" },
  telefoon: "06 17 77 49 19", telefoonIntl: "31617774919", telBel: "+31617774919",
  email: "info@dakdekkersbedrijfmdw.nl", adres: ["Schiethouwer 17a", "Brunssum"], kvk: "75980886",
  google: { score: "4,6", aantal: "10" },
  navCta: "Gratis inspectie", ctaTekst: "Gratis dakinspectie", waTekst: "Stuur een appje", waContact: "Stuur een foto van uw dak",
  voetTekst: "Dakdekkersbedrijf MDW uit Brunssum voor platte daken, pannendaken, zinkwerk, schoorstenen en boeiboorden.",

  hero: { regels: ["Uw dak tot in", "de puntjes."],
    tekst: "Platte daken, pannendaken, zinkwerk en boeiboorden. We komen gratis kijken en vertellen u eerlijk wat uw dak nodig heeft.",
    foto: "img/hero.jpg", fotoPos: "50% 20%", fotoPosMobiel: "50% 22%", fotoAlt: "Nieuwe witte dakrand met zinken goot op een oud huis", donker: true,
    punten: ["Eerlijk advies", "10 jaar garantie op nieuwe daken", "Vrijblijvende offerte"] },
  marquee: ["Pannendaken", "Platte daken", "Zink- en loodwerk", "Boeiboorden", "Schoorstenen", "Daklekkage", "Onderhoud"],
  spoed: { titel: "Lekkage? Bel direct", tekst: "We helpen u zo snel mogelijk. Een offerte heeft u binnen 24 uur." },

  intro: { kicker: "Dakdekker uit Brunssum", tekst: "Klimt u zelf liever niet het dak op? Dat doen wij. De eerste afspraak is altijd gratis: we controleren het hele dak en u krijgt een eerlijk advies." },

  diensten: { titel: "Alles voor uw dak", tekst: "Voor particulieren, bedrijven en overheidsinstanties.", knop: "Offerte aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/huis.jpg", pos: "50% 25%", tekst: "Een nieuw pannendak, een renovatie of een reparatie na storm. We adviseren welke pan bij uw huis past.", punten: ["Beton, klei en leien", "Renovatie en reparatie", "10 jaar garantie op nieuw"] },
      { naam: "Platte daken", foto: "img/plat.jpg", pos: "50% 60%", tekst: "Voor woningen en bedrijfspanden, in de drie materialen die zich het beste hebben bewezen.", punten: ["Bitumen", "EPDM", "PVC"] },
      { naam: "Zink- en loodwerk", foto: "img/lood.jpg", pos: "50% 75%", tekst: "Goten, randen en de aansluiting rond de schoorsteen. Keurig afgewerkt, met oog voor detail.", punten: ["Zinken goten", "Lood vervangen", "Aansluitingen"] },
      { naam: "Boeiboorden", foto: "img/hoek.jpg", pos: "40% 50%", tekst: "Klaar met schilderen? Met onderhoudsarm materiaal heeft u er jarenlang geen omkijken naar.", punten: ["Onderhoudsarm", "Slijtvast", "Vuilafstotend"] },
      { naam: "Schoorstenen", foto: "img/schoorsteen2.jpg", pos: "50% 45%", soort: "Schoorsteen", tekst: "Renoveren is vaak beter dan vervangen. We herstellen uw schoorsteen of bouwen hem opnieuw op.", punten: ["Uitkappen en voegen", "Impregneren", "Lood en kop"] },
      { naam: "Onderhoudsplan", foto: "img/erker.jpg", pos: "45% 45%", soort: "Onderhoud", tekst: "Ieder jaar een blik op uw dak. Zo blijft het langer goed en voorkomt u lekkages.", punten: ["Schone dakgoten", "Periodieke inspectie", "Snellere hulp bij lekkage"], knop: "Plan aanvragen" }
    ] },

  galerij: { vorm: "recht", kicker: "Projecten", titel: "Onze projecten, onze trots", tekst: "Ieder project is maatwerk. Een greep uit ons eigen werk.",
    items: [
      { foto: "img/gevel.jpg", label: "Nieuwe dakrand en goot", sub: "Boeiboord en zinkwerk" },
      { foto: "img/huis.jpg", label: "Pannendak met dakraam", sub: "Pannendak en boeiboord" },
      { foto: "img/werk.jpg", label: "Panlatten langs de gevel", sub: "Pannendak in opbouw" },
      { foto: "img/plat2.jpg", label: "Plat dak aan huis", sub: "Bitumen dakbedekking" },
      { foto: "img/schoorsteen.jpg", label: "Nieuw lood rond de schoorsteen", sub: "Loodwerk", pos: "50% 60%" },
      { foto: "img/hoek.jpg", label: "Strakke boeiboorden", sub: "Onderhoudsarm" },
      { foto: "img/garage2.jpg", label: "Dakrand van een garage", sub: "Boeiboord" },
      { foto: "img/loodhoek.jpg", label: "Lood op maat gezet", sub: "Loodwerk", pos: "50% 60%" }
    ] },

  garantie: { kicker: "Garantie", titel: "Altijd 10 jaar garantie op een nieuw dak", tekst: "Of u nu een plat dak of een pannendak laat leggen. We werken met A-kwaliteit materiaal en staan achter ons werk.",
    lijst: { titel: "Gratis dakinspectie", tekst: "Bij de eerste afspraak controleren we onder andere:", punten: ["Dakpannen en dakleer", "Nokvorsten en kantpannen", "Dakgoten", "Hout- en zinkwerk"] } },

  werkwijze: { titel: "Van inspectie tot nieuw dak", tekst: "U zit nergens aan vast tot u ja zegt.", foto: "img/werk.jpg", fotoAlt: "Pannendak in opbouw", fotoPos: "50% 60%",
    stappen: [ { naam: "Aanvraag", tekst: "Bel, app of vul het formulier in. Binnen 24 uur nemen we contact op voor een afspraak." }, { naam: "Gratis inspectie", tekst: "We komen langs en bekijken uw dak van goot tot nok." }, { naam: "Vrijblijvende offerte", tekst: "U weet precies wat er moet gebeuren en wat het kost." }, { naam: "Uitvoering", tekst: "We doen het werk netjes en ruimen alles op." } ] },

  reviews: { titel: "Eerlijk advies, net werk", items: [
      { tekst: "We kregen eerlijk en betrouwbaar advies, met een duidelijke onderbouwing van de bevindingen. … Geen onnodige werkzaamheden of kosten, maar gewoon een eerlijk verhaal.", naam: "Eric P." },
      { tekst: "Ons dak is volledig vernieuwd en het resultaat mag er zeker zijn. De werkzaamheden zijn vakkundig en netjes uitgevoerd.", naam: "Mandy B." },
      { tekst: "Het werk is geweldig goed uitgevoerd. Niet alleen is het resultaat perfect, maar ook de nette manier van werken …", naam: "Mariette de B." } ] },

  over: { kicker: "Over ons", navNaam: "Over ons", titel: "Oog voor de afwerking", rol: "Dakdekkersbedrijf MDW, Brunssum",
    tekst: [ "Een goed dak zie je aan de randen: de goot, het lood, de boeiboorden. Daar nemen we de tijd voor.", "We werken voor particulieren, bedrijven en overheidsinstanties. En is een nieuw dak nog niet nodig? Dan zeggen we dat ook." ],
    foto: "img/gevel.jpg", fotoPos: "60% 40%", fotoAlt: "Witte dakrand met zinken goot langs een gevel", knop: "Stuur ons een bericht" },

  faq: [
    { v: "Is de dakinspectie echt gratis?", a: "Ja. De eerste afspraak is altijd gratis en vrijblijvend." },
    { v: "Welke dakpan gaat het langst mee?", a: "Kleipannen gaan gemiddeld 50 jaar mee, leien ongeveer 40 en betonpannen ongeveer 30. We adviseren u graag welke pan bij uw huis past." },
    { v: "Ik zie gele kringen op mijn plafond. Wat nu?", a: "Dat wijst vaak op een lekkage. Bel ons direct, dan zoeken we uit waar het water binnenkomt." },
    { v: "Moet een oude schoorsteen altijd weg?", a: "Nee. Renoveren is vaak de beste oplossing. Zo voorkomt u meer schade en blijft het bestaande kanaal bruikbaar." } ],
  band: { foto: "img/erker.jpg", fotoPos: "50% 35%", titel: "Weten hoe uw dak ervoor staat?", tekst: "Vraag een gratis dakinspectie aan. Vrijblijvend." },
  contact: { titel: "Gratis inspectie aanvragen", formTitel: "Aanvraag", tekst: "Vertel kort wat er speelt, of stuur een WhatsApp met een foto van uw dak.", onderwerpen: ["Gratis dakinspectie", "Pannendaken", "Platte daken", "Zink- en loodwerk", "Boeiboorden", "Schoorsteen", "Onderhoud"], voorbeeld: "Bijvoorbeeld: boeiboorden vervangen en de goot nakijken", belofte: "We nemen binnen 24 uur contact met u op." }
};

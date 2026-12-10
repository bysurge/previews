// AVR Daktotaal, Zeist. Bron: avrdaktotaal.nl (10-12) + Google (4,7 uit 39). Zie content.md.
// Alleen eigen foto's (projectfoto's op hun site + Google-profiel). Geen stock/AI-beelden. Aanspreekvorm "je", zoals op hun site.
window.SITE = {
  naam: "AVR Daktotaal",
  kortNaam: "AVR Daktotaal",
  plaats: "Zeist",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Zeist, Utrecht en de Utrechtse Heuvelrug",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo-wit.png",
  logoHoogte: 52,
  kleuren: { brand: "#1a2130", accent: "#c99a2e" },
  telefoon: "030 340 3612",
  telefoonIntl: "31640381537",
  telBel: "+31303403612",
  email: "info@avrdaktotaal.nl",
  adres: ["Kwikstaartlaan 42", "3704 GS Zeist"],
  google: { score: "4,7", aantal: "39" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Plan gratis dakinspectie",
  waTekst: "Stuur een foto via WhatsApp",
  waContact: "Stuur een foto van je dak",
  voetTekst: "Dakdekkers uit Zeist voor pannendaken, platte daken, dakisolatie, nokvorsten en schoorstenen. VCA-gecertificeerd, tot 15 jaar garantie, in de hele provincie Utrecht.",

  keurmerkenTitel: "Erkend en gecertificeerd",
  keurmerken: [
    { naam: "VCA-gecertificeerd", sub: "Veilig werken op het dak", logo: "img/vca.png" },
    { naam: "Keurmerk Kwaliteitsvakman", logo: "img/kwaliteitsvakman.png" }
  ],

  hero: {
    regels: ["Een goed dak", "boven je hoofd."],
    tekst: "Van een kleine reparatie tot een compleet nieuw pannendak. AVR Daktotaal komt gratis kijken, adviseert eerlijk en werkt het tot in de puntjes af.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoPosMobiel: "70% 50%",
    fotoAlt: "Nieuw antraciet pannendak met dakkapel, gelegd door AVR Daktotaal",
    donker: true,
    punten: ["Gratis dakinspectie", "Tot 15 jaar garantie", "VCA-gecertificeerd"]
  },

  marquee: ["Pannendaken", "Platte daken", "Bitumen", "EPDM", "Dakisolatie", "Nokvorsten", "Schoorsteen", "Dakgoten", "Dakreparatie", "Daklekkage"],

  spoed: {
    titel: "Lekkage of stormschade?",
    tekst: "Bel direct. We staan 7 dagen per week klaar voor noodreparaties en zijn vaak binnen enkele uren ter plaatse. Eerst een veilige noodoplossing, daarna herstel.",
    knop: "Bel 030 340 3612"
  },

  intro: {
    kicker: "AVR Daktotaal",
    tekst: "Bij ons draait alles om één ding: een goed dak boven je hoofd. Geen anoniem landelijk bedrijf, maar een betrokken team dakdekkers uit Zeist dat de daken in de regio van binnen en van buiten kent.",
    stats: [
      { getal: "500+", label: "Succesvolle projecten" },
      { getal: "15 jaar", label: "Garantie, tot wel" },
      { getal: "7 dagen", label: "Per week spoedhulp" },
      { getal: "4,7", label: "Op Google, 39 reviews" }
    ]
  },

  diensten: {
    titel: "Alles onder één dak",
    tekst: "We beginnen altijd met een gratis dakinspectie aan huis. Daarna krijg je een duidelijke offerte, zonder gedoe.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Pannendaken", foto: "img/pannendak.jpg", pos: "50% 50%",
        tekst: "Onderhoud, renovatie of een compleet nieuw pannendak, met dampopen folie, nieuwe tengels, panlatten en pannen.",
        punten: ["Dak vervangen", "Losse pannen vastzetten", "Aansluitingen rond dakkapellen"] },
      { naam: "Platte daken", foto: "img/platdak.jpg", pos: "50% 60%",
        tekst: "Bitumen en EPDM voor woningen, uitbouwen, garages en bedrijfspanden. Waterdicht en lang mee.",
        punten: ["Bitumen dakbedekking", "EPDM", "Ook met zonnepanelen"] },
      { naam: "Dakreparatie en lekkage", foto: "img/reparatie.jpg", pos: "50% 50%",
        tekst: "We pakken niet alleen het lek aan, maar zoeken de oorzaak, zodat het probleem niet terugkomt.",
        punten: ["Stormschade", "Daklekkage", "Dakgoten repareren of vervangen"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 50%",
        tekst: "Tot wel 30% van de warmte gaat via het dak verloren. Met goede isolatie bespaar je direct en woon je comfortabeler.",
        punten: ["Binnen- of buitenzijde", "Pannendak en plat dak", "Mooi te combineren met renovatie"] },
      { naam: "Nokvorsten", foto: "img/nokvorsten.jpg", pos: "50% 50%",
        tekst: "Losse of verweerde nokvorsten opnieuw vastgezet en waterdicht afgewerkt.",
        punten: ["Preventief onderhoud", "Nokconstructie herstellen", "Strak in lijn"] },
      { naam: "Schoorsteen", foto: "img/schoorsteen.jpg", pos: "50% 40%",
        tekst: "Schoorsteen herstellen, opnieuw aansluiten of verwijderen, netjes passend bij je dak.",
        punten: ["Herstel en voegwerk", "Lood en aansluitingen", "Verwijderen"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Daken in Zeist en omgeving",
    tekst: "Een greep uit recente projecten, van Zeist tot Driebergen.",
    items: [
      { foto: "img/g1.jpg", label: "Nieuwe pannen op een karakteristiek dak", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/g2.jpg", label: "Pannendak vernieuwd, steiger staat", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g3.jpg", label: "Strak opgeleverd", sub: "Pannendak", pos: "50% 50%" },
      { foto: "img/g4.jpg", label: "Hoekpand in de steigers", sub: "Dakrenovatie", pos: "50% 50%" },
      { foto: "img/g5.jpg", label: "Nieuwe rode pannen", sub: "Pannendak", pos: "50% 50%" }
    ]
  },

  garantie: {
    kicker: "Zekerheid",
    titel: "Tot 15 jaar garantie op ons werk",
    tekst: "We leveren werk waar je op kunt bouwen. Duidelijke offertes, eerlijke prijzen en geen loze beloftes. Klein meerwerk? Daar doen we niet moeilijk over.",
    lijst: {
      titel: "Dit mag je van ons verwachten",
      punten: ["Persoonlijk advies aan huis, gratis en vrijblijvend", "Duidelijke offerte zonder gedoe", "Tot 15 jaar garantie", "VCA-gecertificeerde dakdekkers", "Specialist in pannendaken, platte daken, nokvorsten en schoorstenen", "Nette, betrouwbare vakmensen"]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Vanaf het eerste contact duidelijke communicatie, eerlijke prijsopgave en geen loze beloftes. … Geen haastklus, maar netjes gewerkt en alles tot in de puntjes afgewerkt.", naam: "Talha O." },
      { tekst: "De heren Ali, Khalid en Marius zijn erg kundig en hebben het folie en de pannen heel strak op het dak gelegd. … Binnen 3 dagen was alles afgerond.", naam: "Sander L." },
      { tekst: "Na knoeiwerk van een andere dakdekker heeft AVR Daktotaal een nieuw goed kwalitatief dak afgeleverd. Ze waren helder in hun offerte en communicatie.", naam: "Chris P." },
      { tekst: "Hartstikke gezellige kerels en goed werk afgeleverd. … Hele dak laten vervangen tot en met de latten. Ziet er weer prachtig uit en geen lekkages meer.", naam: "Daan D." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Betrokken vakmensen uit de buurt",
    tekst: [
      "AVR Daktotaal is een team van ervaren dakdekkers uit Zeist, voor particuliere en zakelijke klanten. We kennen de woningen in de regio: van jaren-30 woningen in het centrum van Zeist tot naoorlogse twee-onder-een-kappers op de Utrechtse Heuvelrug.",
      "Door die lokale kennis schakelen we snel, adviseren we gericht en weten we welke daktypen, isolatiemogelijkheden en problemen er in jouw buurt spelen. Dat merk je van het eerste gesprek tot de oplevering."
    ],
    foto: "img/over.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekker van AVR Daktotaal bij een woning met nieuw pannendak",
    knop: "Bel ons gerust"
  },

  werkwijze: {
    titel: "Zo werken wij",
    tekst: "Helder en eerlijk, van inspectie tot oplevering.",
    stappen: [
      { naam: "Gratis inspectie", tekst: "We komen langs, bekijken je dak en beantwoorden al je vragen." },
      { naam: "Rapport en offerte", tekst: "Je krijgt snel een duidelijke offerte met een eerlijke prijs." },
      { naam: "Vakkundig aan de slag", tekst: "Duidelijke communicatie tijdens het werk, ook als het weer tegenzit." },
      { naam: "Strak opgeleverd", tekst: "Alles tot in de puntjes afgewerkt, met tot 15 jaar garantie." }
    ]
  },

  werkgebied: {
    titel: "In de hele provincie Utrecht",
    tekst: "Vanuit Zeist werken we door de hele provincie Utrecht. Onder andere in:",
    plaatsen: ["Zeist", "Utrecht", "Amersfoort", "Soest", "Nieuwegein", "Houten", "Leusden", "Baarn", "Bilthoven", "De Bilt", "Bunnik", "Driebergen", "Wijk bij Duurstede", "Vianen"]
  },

  faq: [
    { v: "Wat kost een dakinspectie?", a: "Niets. We komen gratis en vrijblijvend langs en bekijken je dak. Daarna krijg je een duidelijke offerte." },
    { v: "Kunnen jullie met spoed komen?", a: "Ja. We staan 7 dagen per week klaar voor noodreparaties en zijn vaak binnen enkele uren ter plaatse." },
    { v: "Hoeveel garantie krijg ik?", a: "Tot 15 jaar garantie op onze werkzaamheden." },
    { v: "Werken jullie ook met bitumen en EPDM?", a: "Ja. We werken met vrijwel alle soorten dakbedekking: dakpannen, bitumen, EPDM, shingles en meer. Ook daken met zonnepanelen." },
    { v: "Wanneer zijn jullie open?", a: "Maandag tot en met vrijdag van 08.30 tot 17.00 uur, zaterdag van 08.30 tot 13.00 uur. Voor spoed kun je ook daarbuiten bellen." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 40%",
    titel: "Hoe staat jouw dak ervoor?",
    tekst: "Vraag een gratis dakinspectie aan. We kijken, adviseren en jij beslist."
  },

  contact: {
    titel: "Gratis dakinspectie of offerte",
    tekst: "Vertel kort waarmee we je kunnen helpen. Een foto via WhatsApp sturen mag ook, dan kunnen we sneller inschatten wat er nodig is.",
    onderwerpen: ["Gratis dakinspectie", "Dakreparatie", "Dak vervangen", "Dakisolatie", "Schoorsteen", "Dakgoot", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: er liggen dakpannen los na de storm",
    belofte: "Altijd vrijblijvend. Ma t/m vr 08.30-17.00, za 08.30-13.00."
  }
};

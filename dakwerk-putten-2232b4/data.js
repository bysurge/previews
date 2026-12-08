// Dakwerk (Putten). Bron: dakwerk.nl + Google (4,9 / 104, dakdekkers/google/dakwerk-putten.json). Zie content.md.
// Alleen eigen foto's (hun fotoshoot, drone en werkfoto's). Stockfoto's van hun site bewust niet gebruikt.
// Geen eigenaarsnaam op de site, dus "we"/"jullie". Hun site spreekt de klant aan met "je", dat houden we aan.
window.SITE = {
  naam: "Dakwerk",
  kortNaam: "Dakwerk",
  plaats: "Putten",
  vak: "Dakdekker",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoOpFoto: "img/logo-wit.png",
  logoWit: "img/logo-wit.png",
  logoHoogte: 44,
  kleuren: { brand: "#1f2b33", accent: "#5b97b8" },
  telefoon: "06 20 93 39 34",
  telefoonIntl: "31620933934",
  email: "info@dakwerk.nl",
  adres: ["Vurenboomweg 6a", "3882 LH Putten"],
  kvk: "80248217",
  google: { score: "4,9", aantal: "104" },
  navCta: "Offerte",
  ctaTekst: "Vraag een offerte aan",
  waTekst: "App ons",
  voetTekst: "Dakbedekking, isolatie en zinkwerk. Vanuit Putten actief in heel Midden-Nederland, voor particulier en zakelijk.",

  hero: {
    regels: ["Een dak", "waar je jaren", "op bouwt."],
    tekst: "Platte en hellende daken, van aanbouw tot bedrijfspand. Een ruim team vaste dakdekkers uit Putten, en 10 jaar garantie op al onze dakbedekkingen.",
    foto: "img/hero.jpg", fotoPos: "50% 40%",
    fotoMobiel: "img/s03h.jpg", fotoPosMobiel: "42% 50%",
    donker: true,
    fotoAlt: "Dakdekkers van Dakwerk aan het werk op een dak",
    punten: ["10 jaar garantie", "12+ jaar ervaring", "Afspraak is afspraak"]
  },

  marquee: ["Bitumen", "EPDM", "PVC", "Rhepanol", "Dakpannen", "Dakshingles", "Dakisolatie", "Zinkwerk", "Lichtkoepels en lichtstraten", "Dakreparatie"],

  spoed: {
    titel: "Lekkage? Meestal zijn we er binnen 48 uur",
    tekst: "Bel of app ons direct. Stuur gerust een foto mee, dan weten we meteen wat we mee moeten nemen.",
    knop: "Bel 06 20 93 39 34"
  },

  intro: {
    kicker: "Over Dakwerk",
    tekst: "Van een stacaravan of aanbouw tot een enorme loods. Ieder dak is anders, dus we beginnen altijd met eerlijk advies over het materiaal en het werk. Daarna gaan we veilig en zorgvuldig aan de slag, met goede materialen en een vaste ploeg.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "104", label: "Google-reviews" },
      { getal: "10 jaar", label: "Garantie op dakbedekking" },
      { getal: "48 uur", label: "Meestal ter plaatse bij lekkage" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd",
  keurmerken: [
    { naam: "Rhepanol-specialist", sub: "Gecertificeerd ambassador", logo: "img/rhepanol.png" }
  ],

  diensten: {
    titel: "Alles voor je dak",
    tekst: "Plat of hellend, nieuw, renovatie of reparatie. We leggen eerlijk uit wat bij jouw dak past.",
    items: [
      { naam: "Bitumen dakbedekking", foto: "img/s15.jpg", pos: "50% 60%",
        tekst: "De bewezen, waterdichte keuze voor platte daken op aanbouwen, garages, schuren en bedrijfspanden.",
        punten: ["SBS-bitumen", "Nieuwbouw en renovatie", "10 jaar garantie"] },
      { naam: "Kunststof en Rhepanol", foto: "img/s71.jpg", pos: "50% 50%",
        tekst: "EPDM, PVC en Rhepanol: sterk, licht en onderhoudsarm. Ook als witte dakbedekking voor grote dakvlakken.",
        punten: ["EPDM, PVC en ECB", "Gecertificeerd Rhepanol-specialist", "Witte dakbedekking"] },
      { naam: "Dakpannen en shingles", foto: "img/s34.jpg", pos: "50% 50%",
        tekst: "Hellende daken vernieuwen we met dakpannen of dakshingles, netjes en voor lange tijd afgewerkt.",
        punten: ["Nieuwe pannendaken", "Dakshingles", "Lood en aansluitingen mee"] },
      { naam: "Dakreparatie en lekkage", foto: "img/s105.jpg", pos: "50% 45%",
        tekst: "We zoeken altijd de oorzaak, niet alleen het symptoom. Zo voorkom je dat hetzelfde lek straks terugkomt.",
        punten: ["Spoed en noodreparatie", "Alle soorten dakbedekking", "Schaderapport voor je verzekeraar"] }
    ],
    meer: [
      { naam: "Dakisolatie", tekst: "Plat of hellend, met PIR, PUR of steenwol. Slim om mee te nemen als je dak toch open ligt." },
      { naam: "Zinkwerk", tekst: "Deklijsten, dakgoten en regenpijpen op maat, waar nodig gesoldeerd." },
      { naam: "Zonnepanelen op komst?", tekst: "We vernieuwen je dak vooraf en werken de draagconstructie waterdicht af." },
      { naam: "Lichtkoepels en lichtstraten", tekst: "Meer daglicht, waterdicht aangesloten op je dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Van woonhuis tot bedrijfspand",
    tekst: "Een greep uit ons werk in Midden-Nederland.",
    items: [
      { foto: "img/s11.jpg", label: "Groot plat dak op een kantoorcomplex", sub: "Dakbedekking", pos: "50% 50%" },
      { foto: "img/s72.jpg", label: "Bedrijfsdak, doorgewerkt tot zonsondergang", sub: "Bitumen", pos: "50% 55%" },
      { foto: "img/s32.jpg", label: "Woonhuis met nieuwe dakkapellen", sub: "Renovatie", pos: "50% 50%" },
      { foto: "img/s25.jpg", label: "Appartementencomplex", sub: "Kunststof", pos: "50% 50%" },
      { foto: "img/s50.jpg", label: "Lang pannendak vanaf de steiger", sub: "Dakpannen", pos: "50% 50%" }
    ]
  },

  werkwijze: {
    titel: "Zo gaan we te werk",
    tekst: "Geen druk en geen verborgen kosten. Wel een dak om op te bouwen.",
    foto: "img/s88.jpg", fotoPos: "50% 50%", fotoAlt: "Dakdekkers van Dakwerk op de steiger bij een dakkapel",
    stappen: [
      { naam: "Kijken op locatie", tekst: "We bekijken de dakbedekking, de onderconstructie en de isolatie." },
      { naam: "Eerlijk advies", tekst: "Repareren of vervangen? We zeggen het eerlijk, en je krijgt een duidelijke offerte." },
      { naam: "Vakkundig gelegd", tekst: "We beginnen pas als jij akkoord bent. Afspraak is afspraak." },
      { naam: "10 jaar garantie", tekst: "Lekt het binnen 10 jaar toch? Dan komen we het kosteloos verhelpen." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "We hadden een vervelende lekkage. Omdat wij ook een groen dak hebben werd al snel door een andere dakexpert naar het groene dak als oorzaak gewezen. Dit bleek het helemaal niet te zijn en Dakwerk heeft de lekkage professioneel gerepareerd.", naam: "Esmee S." },
      { tekst: "Het was een fijn team dat hieraan heeft gewerkt, vanwege veel nokken en schuine zijde was het een flinke precisie klus, maar dat is zorgvuldig uitgevoerd. Ook werd er goed meegedacht.", naam: "Chantal V." },
      { tekst: "Vandaag, in de hitte, hebben de dakdekkers de spoedklus bij mijn oude pand in de binnenstad van Harderwijk perfect afgehandeld wegens lekkage. Ik ben ontzettend onder de indruk van het vakwerk dat is geleverd.", naam: "Jeanny" },
      { tekst: "Komt de afspraken na en de dakleggers werken keihard om niet alleen snel maar vooral vakkundig hun werk te doen. Fijn contact en ziet er prima uit.", naam: "Marco M." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een vertrouwd gezicht in de regio",
    rol: "Dakwerk, Putten",
    tekst: [
      "Al meer dan 12 jaar leggen, renoveren en repareren we daken vanuit Putten. Door goed werk hebben we een grote, vaste klantenkring opgebouwd, particulier en zakelijk.",
      "We werken met een ruim team eigen dakdekkers. Daardoor zijn we bij lekkage snel ter plaatse en hebben we de capaciteit voor grote projecten. En op al onze dakbedekkingen krijg je 10 jaar garantie."
    ],
    foto: "img/s103.jpg", fotoPos: "50% 50%", fotoAlt: "De bus van Dakwerk",
    knop: "Neem contact op"
  },

  werkgebied: {
    titel: "Putten en heel Midden-Nederland",
    tekst: "We zijn thuis in Putten en werken veel in de regio. Voor grotere projecten komen we ook verder.",
    plaatsen: ["Putten", "Harderwijk", "Ermelo", "Nijkerk", "Zeewolde", "Barneveld", "Amersfoort", "Utrecht", "Apeldoorn"]
  },

  faq: [
    { v: "Hoe snel zijn jullie er bij lekkage?", a: "In de meeste gevallen staan we binnen 48 uur bij je op de stoep. Bel bij spoed direct 06 20 93 39 34." },
    { v: "Hoeveel garantie krijg ik?", a: "Op al onze dakbedekkingen zit 10 jaar garantie. Lekt het binnen die tijd, dan maken we een afspraak en verhelpen we het kosteloos." },
    { v: "Repareren of een nieuw dak?", a: "Is de dakbedekking verder in goede staat en zit het probleem op één plek, dan is repareren genoeg. Is het dak oud en lekt het vaker, dan is een nieuw dak op termijn goedkoper. We adviseren je eerlijk." },
    { v: "Ik wil zonnepanelen. Waar moet ik op letten?", a: "Laat eerst je dak controleren: zonnepanelen gaan 20 tot 30 jaar mee. Na de montage werken wij de draagconstructie waterdicht af, zodat je garantie blijft gelden." },
    { v: "Vergoedt mijn verzekering de reparatie?", a: "Bij storm- of hagelschade vaak wel. We maken een schadeoverzicht dat je bij je verzekeraar kunt indienen." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Twijfel je over je dak?",
    tekst: "Vraag een vrijblijvende offerte aan. We komen langs en geven eerlijk advies."
  },

  contact: {
    titel: "Vraag een offerte aan",
    tekst: "Vertel kort wat er aan je dak moet gebeuren. Bellen of appen kan ook.",
    onderwerpen: ["Nieuwe dakbedekking", "Daklekkage of reparatie", "Dakpannen of shingles", "Dakisolatie", "Zinkwerk", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak op de aanbouw, ongeveer 25 m², lekt bij de afvoer",
    belofte: "We nemen zo snel mogelijk contact met je op."
  }
};

// Sjabloon heeft vaste u-vorm in het formulierlabel; deze site gebruikt je/jij (zoals hun eigen site).
document.addEventListener('DOMContentLoaded', () => setTimeout(() => {
  document.querySelectorAll('label').forEach(l => { const t = l.firstChild; if (t && t.nodeType === 3 && /Wat wilt u laten doen\?/.test(t.textContent)) t.textContent = 'Wat wil je laten doen?'; });
}, 0));

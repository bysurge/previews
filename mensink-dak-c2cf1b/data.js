// Mensink Dakbeheer (Julianadorp). Bron: mensink-dakbeheer.nl + Google (5,0 / 2). Zie content.md.
// Alle foto's eigen (hun site + Google-profiel). Geen telefoonnummer op de site en geen 06: kanaal e-mail, geen WhatsApp-knoppen.
// Het sjabloon gaat uit van een telefoonnummer; hieronder (onderaan) worden de lege bel-links na het opbouwen weggehaald.
window.SITE = {
  naam: "Mensink Dakbeheer",
  kortNaam: "Mensink",
  plaats: "Julianadorp",
  vak: "Dakdekker",
  titelExtra: "Dakdekker voor platte daken in Julianadorp",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoOpFoto: "img/logo.png",
  logoHoogte: 52,
  kleuren: { brand: "#15243a", accent: "#e08a12" },
  telefoon: "",
  whatsapp: false,
  email: "info@mensink-dakbeheer.nl",
  adres: ["Kruiszwin", "Julianadorp"],
  google: { score: "5,0", aantal: "2" },
  ctaTekst: "Neem contact op",
  navCta: "Contact",
  voetTekst: "Dakdekker voor platte daken: renovatie, onderhoud, inspectie en reparatie. Vanuit Julianadorp.",

  hero: {
    regels: ["Uw partner", "in dakbeheer."],
    tekst: "Dakdekker voor platte daken. Of het nu gaat om renovatie, onderhoud, inspectie of een reparatie: ik sta klaar voor al uw dakbehoeften.",
    foto: "img/hero.jpg", fotoPos: "50% 55%",
    fotoMobiel: "img/aan-het-werk.jpg", fotoPosMobiel: "40% 40%",
    fotoAlt: "Een nieuw plat dak met bitumen tussen de woningen",
    donker: true,
    punten: ["Specialist in platte daken", "Vrijblijvend contact", "5,0 op Google"]
  },

  marquee: ["Platte daken", "Dakrenovatie", "Dakonderhoud", "Dakinspectie", "Reparaties", "Bitumen", "Aanbouwen", "Garages"],

  intro: {
    kicker: "Mensink Dakbeheer",
    tekst: "Mensink Dakbeheer is gespecialiseerd in platte daken. Ik richt me op kwaliteit en tevreden klanten, en help u graag uw dak in topconditie te houden.",
    stats: [
      { getal: "5,0", label: "Gemiddeld op Google" },
      { getal: "100%", label: "Gericht op platte daken" }
    ]
  },

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "Van een nieuwe bedekking op uw aanbouw tot een jaarlijkse inspectie.",
    knop: "Neem contact op",
    items: [
      { naam: "Renovatie", soort: "Renovatie", foto: "img/renovatie.jpg", pos: "50% 55%",
        tekst: "Professionele renovaties van platte daken die de levensduur van uw dak verlengen. Bijvoorbeeld een aanbouw die opnieuw wordt voorzien van nieuwe bedekking.",
        punten: ["Nieuwe dakbedekking", "Aanbouwen en garages", "Langere levensduur"] },
      { naam: "Onderhoud", soort: "Onderhoud", foto: "img/dak-2.jpg", pos: "50% 60%",
        tekst: "Regelmatig onderhoud houdt uw dak in optimale conditie en voorkomt problemen in de toekomst.",
        punten: ["Optimale conditie", "Problemen voorkomen", "Langere levensduur"] },
      { naam: "Inspectie", soort: "Inspectie", foto: "img/dak-1.jpg", pos: "50% 55%",
        tekst: "Een grondige inspectie spoort schade vroegtijdig op, zodat u niet voor verrassingen komt te staan.",
        punten: ["Schade vroeg opsporen", "Lekkages voorkomen", "Grondig"] },
      { naam: "Reparaties", soort: "Reparatie", foto: "img/aan-het-werk.jpg", pos: "50% 30%",
        tekst: "Een lekkage of beschadiging op uw platte dak? Ik kom snel kijken en los het in goed overleg op.",
        punten: ["Snel ter plaatse", "In goed overleg", "Vakkundig"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", navNaam: "Werk", kicker: "Mijn werk",
    titel: "Platte daken, strak afgewerkt",
    tekst: "Een greep uit recent werk.",
    items: [
      { foto: "img/dak-3.jpg", label: "Plat dak", sub: "Nieuwe bitumen dakbedekking", pos: "50% 60%" },
      { foto: "img/dak-4.jpg", label: "Garagedaken", sub: "Renovatie", pos: "50% 55%" },
      { foto: "img/dak-5.jpg", label: "Aanbouw", sub: "Nieuwe bedekking", pos: "50% 45%" },
      { foto: "img/dak-2.jpg", label: "Uitbouw", sub: "Lichte toplaag", pos: "50% 60%" },
      { foto: "img/renovatie.jpg", label: "Dakterras", sub: "Renovatie in uitvoering", pos: "50% 50%" }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Voor ons nieuwe huis de aanbouw opnieuw voorzien van nieuwe bedekking. Kon snel komen en deed alles in goed overleg.", naam: "Arjen E." },
      { tekst: "Goede vakman.", naam: "Damian R." }
    ]
  },

  over: {
    kicker: "Over Mensink Dakbeheer", navNaam: "Over",
    titel: "Uw specialist voor platte daken",
    rol: "Mensink Dakbeheer, Julianadorp",
    tekst: [
      "Mensink Dakbeheer is gespecialiseerd in dakbeheer voor platte daken. Ik bied renovatie, onderhoud, inspecties en reparaties.",
      "Mijn focus ligt op kwaliteit en klanttevredenheid. Heeft u vragen of wilt u meer informatie? Neem vrijblijvend contact op, ik help u graag."
    ],
    foto: "img/aan-het-werk.jpg", fotoPos: "50% 35%", fotoAlt: "Aan het werk aan de dakrand van een plat dak",
    knop: "Neem contact op"
  },

  faq: [
    { v: "Werkt u alleen aan platte daken?", a: "Ja, Mensink Dakbeheer is gespecialiseerd in platte daken: renovatie, onderhoud, inspectie en reparatie." },
    { v: "Waarom is onderhoud aan een plat dak nodig?", a: "Regelmatig onderhoud houdt uw dak in optimale conditie en voorkomt problemen in de toekomst. Zo gaat uw dak langer mee." },
    { v: "Hoe neem ik contact op?", a: "Stuur een e-mail naar info@mensink-dakbeheer.nl of vul het formulier in. Ik neem zo snel mogelijk contact met u op." }
  ],

  band: {
    foto: "img/dak-4.jpg", fotoPos: "50% 60%",
    titel: "Uw dak in topconditie",
    tekst: "Twijfel niet en neem vrijblijvend contact op."
  },

  contact: {
    titel: "Neem contact op",
    tekst: "Twijfel niet en neem vrijblijvend contact op via het formulier of per e-mail.",
    formTitel: "Aanvraag",
    onderwerpen: ["Renovatie", "Onderhoud", "Inspectie", "Reparatie", "Anders"],
    voorbeeld: "Bijvoorbeeld: de bedekking op onze aanbouw is aan vervanging toe",
    belofte: "Ik neem zo snel mogelijk contact met u op!"
  }
};

// Geen telefoonnummer: lege bel-knoppen en -regels weghalen nadat main.js de pagina heeft opgebouwd.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    var li = a.closest('li');
    (li || a).remove();
  });
});

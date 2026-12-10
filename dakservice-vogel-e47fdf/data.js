// Dakservice Vogel (Ruben Vogel), Cruquius. Bron: dakservicevogel.nl (10-12) + Google (4,8 / 43). Zie content.md.
// Soort "vindbaar": hun site is al modern. Deze versie: rustiger, Ruben en zijn eigen werk centraal, meer vragen en
// antwoorden + LocalBusiness-gegevens (JSON-LD). Ervaring op hun site tegenstrijdig (30+ / bijna 30 / ruim twee decennia /
// sinds 2005) -> geen jaartal genoemd. Postcode site (2142 EW) wijkt af van Google (2136 LX) -> alleen straat + plaats.
// Weinig eigen foto's (8 + 2 Google): bericht vraagt om extra foto's.
window.SITE = {
  naam: "Dakservice Vogel",
  kortNaam: "Dakservice Vogel",
  plaats: "Cruquius",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Haarlem, Heemstede en Hoofddorp",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoWit: "img/logo-wit.png",
  logoMetNaam: false,
  logoHoogte: 44,
  kleuren: { brand: "#0e2233", accent: "#1a86c8" },
  telefoon: "06 36 19 14 21",
  telefoonIntl: "31636191421",
  email: "info@dakservicevogel.nl",
  adres: ["Cruquiuszoom 470", "Cruquius"],
  google: { score: "4,8", aantal: "43" },
  navCta: "Gratis offerte",
  ctaTekst: "Vraag een gratis offerte aan",
  waTekst: "App Ruben",
  waContact: "Stuur Ruben een foto van het lek",
  voetTekst: "Daklekkage, dakreparatie, gootwerk en nieuwe daken. Vanuit Cruquius in Haarlem, Heemstede, Hoofddorp en de rest van Kennemerland.",

  hero: {
    regels: ["Uw dak,", "behandeld als", "dat van mezelf."],
    tekst: "Dakservice Vogel lost daklekkages op, repareert pannen- en platte daken en legt complete nieuwe daken. Direct contact met Ruben zelf, de vakman die ook het werk doet.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "30% 50%",
    fotoAlt: "Ruben Vogel aan het werk aan de dakgoot van een overkapping",
    donker: true,
    punten: ["24/7 bereikbaar bij spoed", "Gratis inspectie", "10 jaar garantie op uitvoering"]
  },

  marquee: ["Daklekkage", "Dakreparatie", "Pannendaken", "Bitumen", "Zinken daken", "Gootwerk", "Loodwerk", "Nieuw dak", "Stormschade", "Dakisolatie"],

  spoed: {
    titel: "Lekt het nu? Bel Ruben, ook 's nachts.",
    tekst: "Bij acute lekkage zijn we 24/7 bereikbaar. Geen wachtrij, geen antwoordapparaat: u krijgt de vakman zelf aan de lijn.",
    knop: "Bel 06 36 19 14 21"
  },

  intro: {
    kicker: "Ruben Vogel, eigenaar en vakman",
    tekst: "Al vanaf mijn twintigste sta ik op daken. Vakmanschap en eerlijkheid staan bij mij voorop. Als eigenaar ben ik persoonlijk betrokken bij elk project, en alles gebeurt in eigen hand, zonder onderaannemers.",
    stats: [
      { getal: "4,8", label: "Gemiddeld op Google" },
      { getal: "43", tel: 43, label: "Reviews op Google" },
      { getal: "24/7", label: "Bereikbaar bij spoed" },
      { getal: "10 jaar", label: "Garantie op uitvoering" }
    ]
  },

  diensten: {
    titel: "Alles boven uw hoofd",
    tekst: "Van één losse pan tot een volledig nieuw dak. Wat er ook nodig is, u hoort eerst eerlijk wat het beste is.",
    knop: "Gratis offerte aanvragen",
    items: [
      { naam: "Daklekkage", foto: "img/lekkage.jpg", tekst: "Natte plekken binnen? Ruben spoort de echte oorzaak op, vaak meters verderop dan waar u het ziet, en repareert het direct waar dat kan.",
        punten: ["Oorzaak dezelfde dag bepaald", "Directe reparatie waar mogelijk", "Uitleg na elk bezoek"] },
      { naam: "Dakreparatie", foto: "img/reparatie.jpg", tekst: "Storm, vorst en ouderdom: van losse pan tot volledig herstel. Pannendaken, bitumen platte daken en zinken daken.",
        punten: ["Losse of gebroken pannen", "Bitumen herstellen", "Storm- en vorstschade"] },
      { naam: "Gootwerk", foto: "img/goot.jpg", tekst: "Water hoort in de goot, niet langs uw gevel. Reinigen, herstellen en vervangen in zink, aluminium of kunststof, ook loodwerk rond schoorstenen.",
        punten: ["Reiniging en ontstopping", "Nieuwe goten in zink", "Loodwerk en zinken slabben"] },
      { naam: "Nieuw dak", foto: "img/nieuw-dak.jpg", tekst: "Loont repareren niet meer, dan regelt Ruben het complete traject: advies, materiaalkeuze, plaatsing en afwerking, met 10 jaar garantie.",
        punten: ["Pannendak, bitumen of zink", "Inclusief moderne isolatie", "10 jaar garantie"] }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Werk in beeld",
    titel: "Recent opgeleverd",
    tekst: "Platte daken, zinkwerk en reparaties in Kennemerland en de Haarlemmermeer.",
    items: [
      { foto: "img/nieuw-dak.jpg", label: "Nieuw plat dak", sub: "Met zinken daktrim rondom", pos: "50% 50%" },
      { foto: "img/plat-dak-groen.jpg", label: "Uitbouw", sub: "Nieuwe bitumen dakbedekking" },
      { foto: "img/goot.jpg", label: "Zinkwerk", sub: "Goot en aansluiting vernieuwd", pos: "50% 60%" },
      { foto: "img/plat-dak.jpg", label: "Plat dak", sub: "Opnieuw gelegd" },
      { foto: "img/bus.jpg", label: "Onderweg", sub: "Elektrisch naar uw adres" }
    ]
  },

  werkwijze: {
    titel: "Zo pakt Ruben het aan",
    tekst: "Geen quick fixes, maar een oplossing die blijft.",
    foto: "img/reparatie.jpg", fotoPos: "50% 50%", fotoAlt: "Plat dak in reparatie met gasfles en brander",
    stappen: [
      { naam: "U belt of appt", tekst: "Direct contact met de vakman zelf, geen callcenter of tussenpersoon." },
      { naam: "Gratis inspectie", tekst: "Ruben bekijkt het dak en zoekt waar het water echt binnenkomt." },
      { naam: "Duidelijke offerte", tekst: "U krijgt eerst een vrijblijvende offerte met een heldere prijs. Geen verrassingen achteraf." },
      { naam: "Vakwerk", tekst: "Het werk wordt netjes uitgevoerd en de werkplek opgeruimd achtergelaten." }
    ]
  },

  reviews: {
    titel: "Wat klanten schrijven",
    items: [
      { tekst: "Ruben reageert snel, komt z'n afspraken na, geeft goed en duidelijk advies, en klaart vervolgens de klus snel en vakkundig. Aanbevolen!", naam: "Jan G." },
      { tekst: "Bij een daklekkage kwam Ruben snel kijken en de lekkage verhelpen. Ruben werkt snel, hard en professioneel en komt de afspraken strikt na.", naam: "M. Laurentius" },
      { tekst: "Ruben is een zeer vriendelijke en bekwame dakdekker. Hij werkt netjes en laat de werkplek ook weer opgeruimd achter.", naam: "Matthijs van den B." },
      { tekst: "Ik ben erg blij met de snelheid, de prijs-kwaliteit verhouding en de prettige communicatie van Ruben. Ik raad hem zeker aan!", naam: "Sacha B." }
    ]
  },

  over: {
    kicker: "Over Ruben", navNaam: "Over Ruben",
    titel: "Ruben Vogel",
    rol: "Eigenaar en vakspecialist",
    tekst: [
      "Elk dak behandel ik alsof het mijn eigen huis is. Mijn specialiteiten zijn dakrenovatie, nieuwe daken en dakbedekking, lekkages verhelpen en lood- en zinkwerk.",
      "Dakservice Vogel zit in Cruquius, tussen Haarlem, Heemstede en Hoofddorp. Ik rijd elektrisch: geen uitstoot bij u in de straat en minder geluid voor de buren als we vroeg beginnen."
    ],
    foto: "img/ruben.jpg", fotoPos: "50% 30%", fotoAlt: "Ruben Vogel op een dak naast een nieuwe zinken goot",
    badge: "img/logo.png", badgeVrij: true,
    knop: "App Ruben"
  },

  werkgebied: {
    titel: "Kennemerland en de Haarlemmermeer",
    tekst: "Vanuit Cruquius werken we in Haarlem, Heemstede, Hoofddorp, Aerdenhout, Bennebroek, Bloemendaal, Nieuw-Vennep, IJmuiden, Amstelveen, Zandvoort, Zwanenburg en omgeving. Staat uw plaats er niet bij? Bel gerust, in de meeste gevallen kunnen we u gewoon helpen."
  },

  faq: [
    { v: "Wat moet ik doen bij een acute daklekkage?", a: "Bel direct. Bij spoed zijn we 24/7 bereikbaar, zonder wachtrij of antwoordapparaat. Hoe sneller het lek gedicht is, hoe minder schade aan isolatie, plafond en constructie." },
    { v: "Waarom zit de natte plek niet onder het lek?", a: "Water zoekt zijn weg. De oorzaak ligt vaak meters verwijderd van waar u de lekkage ziet, bijvoorbeeld bij een aansluiting, schoorsteen of goot. Daarom begint elke reparatie met een grondige inspectie." },
    { v: "Repareren of een nieuw dak?", a: "Komen lekkages steeds terug, of is het dak aan het einde van zijn levensduur, dan is vervangen vaak verstandiger. Bitumen gaat gemiddeld 20 tot 30 jaar mee, een pannendak 40 tot 50 jaar. U krijgt altijd eerlijk advies." },
    { v: "Hoeveel garantie krijg ik?", a: "Op uitgevoerd werk aan een nieuw dak krijgt u 10 jaar garantie." },
    { v: "Werken jullie met onderaannemers?", a: "Nee. Alles gebeurt in eigen hand, en u heeft direct contact met de vakman zelf." },
    { v: "Rijdt Dakservice Vogel elektrisch?", a: "Ja. We komen met een elektrische bedrijfswagen, dus zonder uitstoot bij u in de straat en met minder geluid voor de buren." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 08:00 tot 18:00 en zaterdag van 09:00 tot 17:00. Voor spoedreparaties 24/7." }
  ],

  band: {
    foto: "img/nieuw-dak.jpg", fotoPos: "50% 40%",
    titel: "Twijfelt u over uw dak?",
    tekst: "Stuur Ruben een foto via WhatsApp. U hoort snel wat er aan de hand is."
  },

  contact: {
    titel: "Vraag een gratis offerte aan",
    tekst: "Bel, app of vul het formulier in. Gratis en vrijblijvend, en u krijgt binnen 24 uur reactie.",
    onderwerpen: ["Daklekkage", "Dakreparatie", "Gootwerk", "Nieuw dak", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: na de storm druppelt het bij de schoorsteen op zolder",
    belofte: "U krijgt binnen 24 uur reactie."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "Dakservice Vogel", founder: "Ruben Vogel", telephone: "+31636191421", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Cruquiuszoom 470", addressLocality: "Cruquius", addressCountry: "NL" },
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-17:00"],
    areaServed: ["Haarlem", "Heemstede", "Hoofddorp", "Aerdenhout", "Bennebroek", "Bloemendaal", "Nieuw-Vennep", "IJmuiden", "Amstelveen"],
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

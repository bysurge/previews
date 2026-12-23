// RJ Solvo Bouw, Eindhoven. Bron: rjbouw.nl en Google-profiel (23-12-2026). Alle foto's zijn van het bedrijf zelf.
window.SITE = {
  naam: "RJ Solvo Bouw",
  vak: "Aannemer",
  plaats: "Eindhoven",
  logo: "img/logo.png",
  logoVorm: "icoon",
  logoHoogte: 54,
  kleuren: { accent: "#1f7f73", brand: "#143a63" },
  telefoon: "040 303 8476",
  email: "info@solvobouw.nl",
  adres: ["Swalmstraat 41", "5626 DM Eindhoven"],
  voetTekst: "Verbouw, aanbouw, renovatie, transformatie en nieuwbouw in Eindhoven en omgeving.",

  hero: {
    titel: "Uw verbouwing of nieuwe huis, van plan tot oplevering",
    tekst: "RJ Solvo Bouw verbouwt, bouwt aan en bouwt nieuw in Eindhoven en omgeving. Wij bereiden het werk zelf voor en voeren het zelf uit.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "72% 50%",
    fotoAlt: "Veranda met houten palen, eettafel en gekleurde stoelen aan een vijver",
    foto2: "img/hero-2.jpg", foto2Pos: "60% 40%", foto2Alt: "Twee mannen bekijken een nieuwe voordeur in een bakstenen gevel",
    project: { label: "Luxe veranda", sub: "een van onze verbouwingen" },
    punten: ["Ruim 25 jaar ervaring", "Eigen allround vakmensen", "Erkend leerbedrijf"]
  },
  google: { score: "4,9", aantal: 11 },

  projecten: {
    titel: "Van fundering tot eindresultaat",
    tekst: "Klik op de fases en zie hoe het werk er onderweg uitzag.",
    items: [
      {
        naam: "Uitbouw aan een woonboerderij",
        tekst: "Langs de achterkant van de boerderij kwam een nieuwe uitbouw. Eerst de fundering en de vloer, daarna de wanden met zwarte houten delen en grote ramen naar de tuin.",
        plaats: "Veulen",
        fotos: [
          { foto: "img/veulen-1.jpg", fase: "Fundering", alt: "Wapening in de bekisting achter de boerderij" },
          { foto: "img/veulen-2.jpg", fase: "Vloer gestort", alt: "Vers gestorte betonvloer van de uitbouw" },
          { foto: "img/veulen-3.jpg", fase: "Klaar", pos: "50% 45%", alt: "Uitbouw met zwarte houten gevel aan een terras en gazon" }
        ]
      },
      {
        naam: "Verbouwing en uitbouw, bouwjaar 1929",
        tekst: "Achter dit huis in Stratum kwam een uitbouw met een lichtstraat. De deuren hebben glas-in-lood in de bovenramen.",
        plaats: "Eindhoven",
        fotos: [
          { foto: "img/stratum-1.jpg", fase: "Gevel open", alt: "Achtergevel op stempels met een stalen balk" },
          { foto: "img/stratum-2.jpg", fase: "Ruwbouw", alt: "Kale ruimte met lichtstraat en nieuwe tuindeuren" },
          { foto: "img/stratum-3.jpg", fase: "Klaar", pos: "50% 60%", alt: "Lichte keuken met kookeiland, lichtstraat en tuindeuren" }
        ]
      },
      {
        naam: "Extra ruimte boven op de aanbouw",
        tekst: "Op de bestaande aanbouw kwam een verdieping. De nieuwe steen sluit aan bij de kleur van het huis.",
        plaats: "Geldrop",
        fotos: [
          { foto: "img/geldrop-1.jpg", fase: "Vooraf", alt: "Achterkant van het huis met alleen een aanbouw beneden" },
          { foto: "img/geldrop-2.jpg", fase: "Muren", alt: "Eerste rijen kalkzandsteen op het dak van de aanbouw" },
          { foto: "img/geldrop-3.jpg", fase: "Isolatie", alt: "Isolatieplaten en nieuwe kozijnen" },
          { foto: "img/geldrop-4.jpg", fase: "Klaar", alt: "Nieuwe verdieping met lichte baksteen en twee ramen" }
        ]
      },
      {
        naam: "Vrijstaand huis, helemaal nieuw",
        tekst: "Een nieuwbouwwoning met garage. U ziet het dak in opbouw, de pannen erop en het huis zoals het nu is.",
        plaats: "Nuenen",
        fotos: [
          { foto: "img/nuenen-1.jpg", fase: "Dak dicht", alt: "Huis in de steigers met oranje dakfolie" },
          { foto: "img/nuenen-2.jpg", fase: "Pannen erop", alt: "Dakpannen worden gelegd op de kap" },
          { foto: "img/nuenen-3.jpg", fase: "Klaar", pos: "50% 45%", alt: "Vrijstaand bakstenen huis met puntgevel en garage" }
        ]
      }
    ],
    losTitel: "Ook door ons gebouwd en verbouwd",
    los: [
      { foto: "img/los-optopping.jpg", label: "Optopping woonhuis", sub: "Eindhoven", alt: "Modern huis met een houten opbouw" },
      { foto: "img/los-mierlo.jpg", label: "Monumentaal pand", sub: "Mierlo", alt: "Bakstenen monument met leien kap" },
      { foto: "img/los-serre.jpg", label: "Vrijstaande woning", sub: "Brandevoort", alt: "Glazen serre achter een nieuwbouwhuis" },
      { foto: "img/los-fruittuin.jpg", label: "Philips Fruittuin", sub: "Eindhoven", alt: "Keuken en bar met gekleurde tegels" },
      { foto: "img/los-villa.jpg", label: "Verbouwing villa", alt: "Villa met nieuw rieten dak" },
      { foto: "img/los-woonhuis.jpg", label: "Verbouw en uitbouw", sub: "Eindhoven", alt: "Eettafel voor een stalen binnendeur met glas" }
    ]
  },

  diensten: {
    titel: "Wat we voor u bouwen",
    tekst: "Van een dakkapel tot een compleet nieuw huis. Ook voor bedrijfspanden.",
    foto: "img/vloer.jpg", fotoAlt: "Vakman stort een betonvloer in een woonhuis", fotoPos: "50% 6%",
    items: [
      { naam: "Verbouw en renovatie", kort: "Verbouwing", tekst: "Een complete opknapbeurt, een raam in een monumentaal dak of een kelder onder uw huis. Het blijft altijd maatwerk." },
      { naam: "Aanbouw en opbouw", kort: "Aanbouw of opbouw", tekst: "Meer ruimte beneden of juist bovenop. Ook dakkapellen en overkappingen achter het huis." },
      { naam: "Nieuwbouw", tekst: "Uw eigen huis laten bouwen? Wij helpen vanaf het zoeken van een architect en constructeur tot en met de nazorg." },
      { naam: "Transformatie", tekst: "Een leegstaand pand krijgt een nieuwe bestemming, bijvoorbeeld van kantoor naar woningen." },
      { naam: "Bouwmanagement", tekst: "Wij bewaken planning, budget en kwaliteit en houden contact met iedereen die aan uw project werkt." }
    ]
  },

  werkwijze: {
    titel: "Zo pakken we het aan",
    tekst: "Wij houden het graag persoonlijk en zijn duidelijk over waar we staan.",
    stappen: [
      { naam: "Plan en ontwerp", tekst: "We bespreken uw wensen. Heeft u nog geen architect of constructeur? Dan helpen we zoeken." },
      { naam: "Kosten op een rij", tekst: "Als u wilt maken we eerst een kostenraming. Zo weet u of het plan haalbaar is." },
      { naam: "Bouwen", tekst: "Onze eigen vakmensen voeren het werk uit. Wij houden tijd en budget in de gaten." },
      { naam: "Oplevering en nazorg", tekst: "We begeleiden u ook tijdens en na de oplevering." }
    ]
  },

  over: {
    titel: "Twee bouwbedrijven, nu onder één naam",
    tekst: [
      "RJ Bouw & Vastgoed en Solvo Bouw & Management uit Eindhoven zijn samen verdergegaan als RJ Solvo Bouw. In ruim vijfentwintig jaar zijn we gegroeid tot een veelzijdig bouwbedrijf.",
      "Onze mensen zijn allround vakmensen die zelfstandig werken. We zijn ook erkend leerbedrijf: jonge vakgenoten leren het vak bij ons in de praktijk."
    ],
    foto: "img/over.jpg", fotoPos: "70% 60%", fotoAlt: "Bouwhekken met doeken van RJ Bouw voor een monumentaal pand"
  },

  reviews: {
    titel: "Wat klanten op Google schrijven",
    items: [
      { tekst: "Alles verliep soepel. We hadden korte lijntjes qua communicatie. … En uiteindelijk waren we zelfs minder kwijt aan kosten, dan waar we op hadden gerekend. Dat geld werd netjes terug gestort.", naam: "Marielle C.", sterren: 5 },
      { tekst: "De kwaliteit van het werk is top, alles is tot in de puntjes afgewerkt en het ziet er prachtig uit.", naam: "Ingrid R.", sterren: 5 },
      { tekst: "Komen afspraken na, denken op constructieve wijze met je mee en staan garant voor kwaliteit!", naam: "Yvette V.", sterren: 5 },
      { tekst: "Korte lijnen, snel schakelen en pro-actief meedenken.", naam: "André D.", sterren: 5 }
    ]
  },

  contact: {
    titel: "Vertel ons wat u wilt bouwen",
    tekst: "Een paar zinnen over uw plan is genoeg. We nemen zo snel mogelijk contact met u op."
  }
};

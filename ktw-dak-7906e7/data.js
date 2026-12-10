// KTW Dakbedekkingen, Nieuwegein. Bron: ktwdakbedekkingen.nl (10-12) + Google (4,9 / 47). Zie content.md.
// Soort "vindbaar": hun site is al goed. Deze versie: rustiger, grotere eigen foto's, verhaal van de drie broers centraal,
// meer vragen en antwoorden + LocalBusiness-gegevens (JSON-LD) voor Google en AI-zoekmachines.
// Hun site zegt 5,0 bij de reviews; Google staat nu op 4,9 (47) -> live Google-cijfer gebruikt.
window.SITE = {
  naam: "KTW Dakbedekkingen",
  kortNaam: "KTW Dakbedekkingen",
  plaats: "Nieuwegein",
  vak: "Dakdekker",
  titelExtra: "Dakdekker in Nieuwegein en omgeving",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoWit: "img/logo-wit.png",
  logoMetNaam: false,
  logoHoogte: 30,
  kleuren: { brand: "#221e1a", accent: "#a88b5b" },
  telefoon: "06 18 08 46 06",
  telefoonIntl: "31618084606",
  email: "info@ktwdakbedekkingen.nl",
  adres: ["Hof van Vronestein 224", "3439 WD Nieuwegein"],
  kvk: "93491522",
  google: { score: "4,9", aantal: "47" },
  navCta: "Gratis dakinspectie",
  ctaTekst: "Vraag een gratis dakinspectie aan",
  waTekst: "Stuur een foto",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Familiebedrijf in platte daken: reparatie, renovatie, onderhoud en lood- en zinkwerk. Liefde voor daken.",

  hero: {
    regels: ["Liefde", "voor daken."],
    tekst: "KTW Dakbedekkingen is een familiebedrijf uit Nieuwegein, gespecialiseerd in platte daken. Van een enkele lekkage tot een compleet nieuw dakpakket met isolatie.",
    foto: "img/hero.jpg", fotoPos: "50% 42%", fotoPosMobiel: "50% 55%",
    fotoAlt: "Nieuw plat dak bij zonsondergang",
    donker: true,
    punten: ["Tot 10 jaar garantie", "Vaste prijs vooraf", "Geen voorrijkosten"]
  },

  marquee: ["Dakreparatie", "Daklekkage", "Dakrenovatie", "Bitumen", "Kunststof dakbedekking", "Dakisolatie", "Lood- en zinkwerk", "Lichtkoepels", "Dakonderhoud", "VvE- en bedrijfsdaken"],

  spoed: {
    titel: "Lekkage of stormschade? Bel ons.",
    tekst: "Bij acute lekkage proberen we dezelfde dag langs te komen. Een telefoontje werkt sneller dan het formulier.",
    knop: "Bel 06 18 08 46 06"
  },

  intro: {
    kicker: "Drie broers, één vak",
    tekst: "Onze opa was dakdekker. Als jongens gingen we mee het dak op: rollen sjouwen, naden nakijken, opruimen. Wat hij ons leerde is simpel: je legt een dak zoals je het op je eigen huis zou willen hebben. Dat is nog steeds de maatstaf.",
    stats: [
      { getal: "4,9", label: "Gemiddeld op Google" },
      { getal: "47", tel: 47, label: "Reviews op Google" },
      { getal: "10 jaar", label: "Garantie, op papier" },
      { getal: "100%", label: "Eigen vakmensen" }
    ]
  },

  keurmerkenTitel: "Gecertificeerd",
  keurmerken: [
    { naam: "KOMO", sub: "Gecertificeerd", logo: "img/komo.png" },
    { naam: "VCA", sub: "Veilig werken" },
    { naam: "Open vuur", sub: "Gecertificeerd voor werken met open vuur" }
  ],

  diensten: {
    titel: "Alles voor uw platte dak",
    tekst: "We werken met A-merk materialen en controleren elke naad voordat we het dak opleveren.",
    knop: "Gratis inspectie aanvragen",
    items: [
      { naam: "Dakreparatie en lekkage", foto: "img/reparatie.jpg", tekst: "We zoeken de echte oorzaak, niet alleen de plek waar het water binnenkomt. Scheuren, blazen en losse naden worden snel en netjes hersteld.",
        punten: ["Spoed mogelijk", "Eerlijk advies", "Nette afwerking"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", tekst: "Oude lagen eraf, ondergrond controleren, isolatie vernieuwen en een compleet nieuw dakpakket erop. U hoort vooraf wat we verwachten tegen te komen.",
        punten: ["Sloop en afvoer inbegrepen", "Houtwerk gecontroleerd", "Isolatie meenemen"] },
      { naam: "Dakonderhoud", foto: "img/onderhoud.jpg", tekst: "Periodieke controle, dakgoten reinigen en klein herstel. Zo voorkomt u lekkages en gaat uw dak langer mee.",
        punten: ["Gratis inspectie", "Voorkomt lekkages", "Langere levensduur"] },
      { naam: "Lood- en zinkwerk", foto: "img/lood.jpg", tekst: "Nieuwe goten, kilgoten, schoorsteenaansluitingen en dakranden. Strak en waterdicht afgewerkt in lood en zink.",
        punten: ["Waterdicht afgewerkt", "Strak vakwerk", "Duurzaam materiaal"] }
    ],
    meer: [
      { naam: "Voor bedrijven en VvE's", tekst: "Grotere platte daken voor VvE's en bedrijven. Duidelijke offerte, nette communicatie met bewoners en oplevering met garantie." },
      { naam: "Dakisolatie", tekst: "Bij een renovatie brengen we direct de juiste isolatie aan. Dat bespaart op de energierekening en verhoogt het wooncomfort." },
      { naam: "Lichtkoepels", tekst: "Meer daglicht binnen: we plaatsen lichtkoepels en sluiten ze waterdicht aan op het nieuwe dak." }
    ]
  },

  galerij: {
    vorm: "mozaiek",
    kicker: "Projecten",
    titel: "Werk waar we trots op zijn",
    tekst: "Van kleine woningdaken en tuinhuizen tot bedrijfsdaken van honderden vierkante meters.",
    items: [
      { foto: "img/tuinhuis.jpg", label: "Tuinhuis", sub: "Nieuwe dakbedekking met strakke dakrand", pos: "50% 55%" },
      { foto: "img/bedrijven.jpg", label: "Bedrijfsdak", sub: "Groot plat dak vernieuwd" },
      { foto: "img/lichtkoepels.jpg", label: "Detail", sub: "Lichtkoepels geplaatst" },
      { foto: "img/goot.jpg", label: "Woning", sub: "Plat dak vernieuwd" },
      { foto: "img/aanbouw.jpg", label: "Uitbouw", sub: "Nieuw dak in opbouw" }
    ]
  },

  werkwijze: {
    titel: "In vier stappen naar een dak zonder zorgen",
    tekst: "Geen kleine lettertjes, geen verrassingen.",
    foto: "img/branden.jpg", fotoPos: "50% 50%", fotoAlt: "Twee dakdekkers van KTW branden bitumen op een plat dak",
    stappen: [
      { naam: "U neemt contact op", tekst: "Bel, app of vul het formulier in. We plannen snel een moment om langs te komen." },
      { naam: "Gratis inspectie", tekst: "We bekijken uw dak, sporen het probleem op en leggen uit wat er nodig is." },
      { naam: "Vaste prijs", tekst: "U ontvangt een heldere offerte met materialen en planning. Geen voorrijkosten." },
      { naam: "Uitvoering en garantie", tekst: "We voeren het werk netjes uit, leveren het dak keurig op en u krijgt het garantiebewijs op papier." }
    ]
  },

  reviews: {
    titel: "Wat klanten schrijven",
    items: [
      { tekst: "De broers luisteren tot in de kleinste details naar onze wensen, denken actief mee en houden je gedurende het hele traject goed op de hoogte.", naam: "Peter de V." },
      { tekst: "Geweldig goed team met oog voor details en doen geen concessie aan kwaliteit… Topklasse geleverd door KTW.", naam: "R. Muller" },
      { tekst: "Na een grondig vooronderzoek waarin de oorzaak van de lekkage snel werd gevonden is alles weer professioneel en netjes hersteld.", naam: "Joost de J." },
      { tekst: "Fijne samenwerking en wederzijdse vertrouwen opgebouwd. Alles netjes afgeleverd.", naam: "Saquita G." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Geleerd van onze opa",
    rol: "Familiebedrijf uit Nieuwegein",
    tekst: [
      "KTW is opgericht door drie broers. Onze opa was jarenlang dakdekker en nam ons al jong mee het dak op. Door zijn voorbeeld wisten we al snel dat we dit ambacht wilden voortzetten.",
      "We combineren ouderwets vakmanschap met de technieken van nu. We werken niet met onderaannemers: u ziet dezelfde gezichten van inspectie tot oplevering. Eerlijk advies, ook als een reparatie voldoende is en een nieuw dak nog niet nodig."
    ],
    foto: "img/ktw-pet.jpg", fotoPos: "50% 60%", fotoAlt: "Pet met KTW-logo op een net opgeleverd plat dak",
    knop: "App ons"
  },

  werkgebied: {
    titel: "Nieuwegein en omgeving",
    tekst: "Dichtbij, dus snel ter plaatse: Nieuwegein, IJsselstein, Houten, Vianen, Zeist, Maarssen, Woerden, Bunnik, Amersfoort, Zaltbommel, Bruchem en Kerkwijk. Voor een reparatie rijden we ook verder."
  },

  faq: [
    { v: "Wat kost een nieuw plat dak?", a: "Dat hangt af van de oppervlakte, de staat van de ondergrond en of er geïsoleerd moet worden. Na de gratis inspectie krijgt u een vaste prijs per m², inclusief sloop en afvoer." },
    { v: "Ik heb een lekkage, kunnen jullie snel komen?", a: "Bij acute lekkage proberen we dezelfde dag langs te komen. Bel ons direct, een telefoontje werkt sneller dan het formulier." },
    { v: "Hoeveel garantie geven jullie?", a: "Op een compleet nieuw dakpakket geven we tot 10 jaar garantie op materiaal én uitvoering. U ontvangt bij oplevering een garantiebewijs op papier." },
    { v: "Werken jullie met onderaannemers?", a: "Nee. We zijn een familiebedrijf en staan zelf op het dak. U ziet dezelfde gezichten van inspectie tot oplevering." },
    { v: "Hoe lang gaat een plat dak mee?", a: "Gemiddeld 20 tot 30 jaar, maar ouderdom of slecht onderhoud kan dat flink verkorten. Let op vochtplekken, scheurtjes of blazen in de dakbedekking en hoge energierekeningen." },
    { v: "Rekenen jullie voorrijkosten?", a: "Nee, we rekenen nooit voorrijkosten." },
    { v: "Wanneer zijn jullie bereikbaar?", a: "Maandag tot en met vrijdag van 07:00 tot 17:00 en zaterdag van 09:00 tot 15:00. Zondag zijn we gesloten." }
  ],

  band: {
    foto: "img/tuinhuis-zon.jpg", fotoPos: "50% 50%",
    titel: "Twijfelt u over de staat van uw dak?",
    tekst: "Laat het gratis en vrijblijvend inspecteren. Stuur een foto via WhatsApp of bel even."
  },

  contact: {
    titel: "Gratis dakinspectie aanvragen",
    tekst: "Vragen, advies of een offerte? Bel, app of vul het formulier in. Wij staan voor u klaar.",
    onderwerpen: ["Lekkage / spoed", "Plat dak vervangen", "Dakonderhoud / inspectie", "Lood- en zinkwerk", "VvE of bedrijfsdak", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: na de laatste regenbui een vochtplek op het plafond van de uitbouw",
    belofte: "We nemen snel contact met u op."
  }
};

// Vindbaarheid: bedrijfsgegevens voor Google en AI-zoekmachines (alleen feiten van hun eigen site).
(function () {
  const S = window.SITE;
  const ld = {
    "@context": "https://schema.org", "@type": "RoofingContractor",
    name: "KTW Dakbedekkingen", telephone: "+31618084606", email: S.email,
    address: { "@type": "PostalAddress", streetAddress: "Hof van Vronestein 224", postalCode: "3439 WD", addressLocality: "Nieuwegein", addressCountry: "NL" },
    openingHours: ["Mo-Fr 07:00-17:00", "Sa 09:00-15:00"],
    areaServed: ["Nieuwegein", "IJsselstein", "Houten", "Vianen", "Zeist", "Maarssen", "Woerden", "Bunnik", "Amersfoort", "Zaltbommel"],
    description: S.hero.tekst
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(f => ({ "@type": "Question", name: f.v, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  for (const o of [ld, faq]) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
})();

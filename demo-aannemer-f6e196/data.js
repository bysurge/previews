// DEMO aannemer-sjabloon. VERZONNEN bedrijf: Wevelaar Verbouwingen bestaat niet (gezocht op 23-12-2026, niets gevonden).
// Nummer, e-mail, personen, projecten en reviews zijn verzonnen. Foto's: Unsplash, zie fotobronnen.md.
// Uitleg van alle velden staat onderaan dit bestand.
window.SITE = {
  naam: "Wevelaar Verbouwingen",
  vak: "Aannemer",
  plaats: "Zoetermeer",
  logo: "img/logo.svg",
  logoVorm: "icoon",
  kleuren: { accent: "#f4c21f", brand: "#24353f" },
  telefoon: "06 12 34 56 78",
  telefoonIntl: "31612345678",
  email: "info@wevelaar-verbouwingen.example",
  voetTekst: "Aanbouw, dakkapel en renovatie in Zoetermeer en omgeving.",

  hero: {
    titel: "Eén vaste ploeg voor uw hele verbouwing",
    tekst: "Wij bouwen aanbouwen en dakkapellen en renoveren woningen. U weet vooraf wat het kost, wanneer we beginnen en wie er over de vloer komt.",
    foto: "img/hero.jpg", fotoPos: "50% 62%", fotoPosMobiel: "70% 50%",
    fotoAlt: "Lichte woonkeuken met houten kookeiland, eettafel en een schuifpui naar de tuin",
    foto2: "img/hero-2.jpg", foto2Pos: "50% 45%", foto2Alt: "Timmerman meet een houten stijl op met een rolmaat",
    project: { label: "Woonkeuken met schuifpui", sub: "Voorburg, 9 weken werk" },
    punten: ["Vaste prijs op papier", "Tekening en vergunning geregeld", "Eigen timmerlieden"]
  },

  projecten: {
    titel: "Zo ging het bij andere huizen",
    tekst: "Een verbouwing is meer dan de laatste foto. Bekijk per project ook hoe het er tijdens het werk uitzag.",
    items: [
      {
        naam: "Aanbouw over twee verdiepingen",
        tekst: "Het gezin wilde beneden een grote keuken en boven een extra slaapkamer. We hebben de achtergevel opengebroken en in één keer twee lagen aangebouwd. De familie bleef in het huis wonen, met een tijdelijke keuken in de voorkamer.",
        plaats: "Zoetermeer", duur: "16 weken",
        feiten: [{ label: "Erbij gekomen", tekst: "38 m² woonruimte" }],
        fotos: [
          { foto: "img/aanbouw-1.jpg", fase: "Muren staan", pos: "50% 40%", alt: "Achterkant van het huis met steiger en nieuwe muren van betonblokken" },
          { foto: "img/aanbouw-2.jpg", fase: "Dak is dicht", pos: "50% 45%", alt: "De aanbouw met nieuw pannendak, nog in de steigers" },
          { foto: "img/aanbouw-3.jpg", fase: "Opgeleverd", pos: "50% 60%", alt: "Nieuwe keuken met groen kookeiland en een deur naar de tuin" }
        ]
      },
      {
        naam: "Slaapkamer onder een nieuwe dakkapel",
        tekst: "De zolder was donker en alleen geschikt voor opslag. Met een dakkapel en isolatie is het een volwaardige kamer geworden.",
        plaats: "Pijnacker", duur: "3 weken",
        fotos: [
          { foto: "img/zolder-1.jpg", fase: "Raamwerk", alt: "Houten raamwerk van de dakkapel met uitzicht op het groen" },
          { foto: "img/zolder-2.jpg", fase: "Opgeleverd", pos: "50% 60%", alt: "Lichte slaapkamer met schuin dak en houten vloer" }
        ]
      },
      {
        naam: "Twee kamers werden er één",
        tekst: "De muur tussen voor- en achterkamer droeg de verdieping. We hebben die gestut, er een stalen balk in gelegd en de vloer doorgetrokken.",
        plaats: "Delft", duur: "5 weken",
        fotos: [
          { foto: "img/muur-1.jpg", fase: "Muur eruit", alt: "Gestripte kamer met stalen stutten onder het plafond" },
          { foto: "img/muur-2.jpg", fase: "Opgeleverd", alt: "Ruime woonkamer met houten vloer, houtkachel en grote ramen" }
        ]
      }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/los-trap.jpg", label: "Trap bekleed met eiken", sub: "Leidschendam", alt: "Draaitrap met eiken treden en witte leuning" },
      { foto: "img/los-keuken.jpg", label: "Keuken met stalen pui", sub: "Rijswijk", alt: "Donkere keuken met stalen deuren naar de tuin" },
      { foto: "img/los-badkamer.jpg", label: "Badkamer", sub: "Zoetermeer", alt: "Badkamer met houten wastafelmeubel en ronde spiegel" }
    ]
  },

  diensten: {
    titel: "Waarvoor u ons kunt bellen",
    tekst: "Van fundering tot plint. Voor stucwerk, elektra en loodgieterswerk komen mensen met wie we al jaren samenwerken.",
    foto: "img/balk.jpg", fotoAlt: "Hand met rolmaat op een houten balk",
    items: [
      { naam: "Aanbouw en uitbouw", kort: "Aanbouw", tekst: "Fundering, muren, dak en pui. We zorgen dat de overgang met uw huidige huis netjes en goed geïsoleerd is." },
      { naam: "Dakkapel", tekst: "Op maat gemaakt, met kozijnen die bij uw huis passen. Meestal is het dak binnen een dag weer dicht." },
      { naam: "Complete renovatie", kort: "Renovatie", tekst: "Een ouder huis van boven tot onder aangepakt. Wij plannen alle vakmensen, u heeft één aanspreekpunt." },
      { naam: "Muur doorbreken", tekst: "Meer ruimte en licht beneden. De constructeur rekent de balk uit, wij plaatsen hem en werken alles af." },
      { naam: "Kozijnen en deuren", tekst: "Vervangen of herstellen, in hout of kunststof, met isolerend glas." }
    ]
  },

  werkwijze: {
    titel: "Van eerste gesprek tot sleutel terug",
    tekst: "U weet bij elke stap wat er gebeurt en wat wij van u nodig hebben.",
    foto: "img/tekening.jpg", fotoAlt: "Potlood op een bouwtekening met maten",
    stappen: [
      { naam: "Gesprek bij u thuis", duur: "1 uur", tekst: "We bekijken het huis, bespreken uw wensen en zeggen eerlijk wat kan." },
      { naam: "Tekening en offerte", duur: "2 tot 3 weken", tekst: "U krijgt een tekening en een vaste prijs, per onderdeel uitgeschreven." },
      { naam: "Bouw", duur: "3 tot 16 weken", tekst: "Elke vrijdag lopen we samen door het werk. Aan het eind van de dag vegen we alles schoon." },
      { naam: "Oplevering", duur: "1 ochtend", tekst: "We lopen alles met u na. De laatste termijn betaalt u pas als de punten zijn opgelost." }
    ]
  },

  over: {
    titel: "Joris Wevelaar staat zelf op de bouw",
    tekst: [
      "Ik begon als timmerman en heb sinds 2012 mijn eigen bedrijf. We zijn met z'n vieren en doen één grote verbouwing tegelijk. Zo blijft de ploeg bij u tot het klaar is.",
      "U belt met mij, niet met een kantoor. Zit er iets tegen, dan hoort u dat dezelfde dag, met een voorstel om het op te lossen."
    ],
    foto: "img/vakman.jpg", fotoPos: "50% 40%", fotoAlt: "Timmerman met gele pet zaagt hout op maat in de werkplaats",
    naam: "Joris Wevelaar", rol: "Eigenaar en timmerman"
  },

  reviews: {
    titel: "Hoe klanten erop terugkijken",
    items: [
      { tekst: "We zagen op tegen de rommel, maar elke middag was alles opgeruimd. De aanbouw was een week eerder klaar dan gepland.", naam: "Familie de B.", plaats: "Zoetermeer", noot: "Voorbeeldreview" },
      { tekst: "De prijs op de offerte was ook de prijs op de rekening.", naam: "Karin", plaats: "Pijnacker", noot: "Voorbeeldreview" },
      { tekst: "Joris belde zelf toen de balk later kwam. Dat vond ik prettig.", naam: "Meneer V.", plaats: "Delft", noot: "Voorbeeldreview" }
    ]
  },

  faq: [
    { v: "Heb ik een vergunning nodig?", a: "Vaak niet voor een aanbouw of dakkapel aan de achterkant, maar het hangt af van de maten en uw gemeente. We zoeken het voor u uit voordat we een prijs maken." },
    { v: "Kan ik thuis blijven wonen?", a: "Meestal wel. We bouwen eerst zo veel mogelijk van buitenaf en maken de doorbraak pas als de aanbouw dicht is." },
    { v: "Wat als er meerwerk is?", a: "Dan krijgt u eerst een prijs op papier. We beginnen pas als u akkoord bent." },
    { v: "Hoe snel kunt u beginnen?", a: "Een dakkapel past vaak binnen twee maanden. Voor een aanbouw of renovatie plannen we meestal drie tot vijf maanden vooruit." }
  ],

  werkgebied: {
    titel: "Waar we werken",
    tekst: "Tot ongeveer een half uur rijden van Zoetermeer:",
    plaatsen: ["Pijnacker", "Delft", "Leidschendam", "Voorburg", "Rijswijk", "Den Haag"]
  },

  contact: {
    titel: "Vertel ons wat u wilt verbouwen",
    tekst: "Een paar zinnen is genoeg. We bellen u binnen twee werkdagen om een afspraak te maken.",
    belofte: "Het eerste gesprek en de offerte zijn gratis."
  }
};

/* ------------------------------------------------------------------------------------------------
VELDEN. Alles is optioneel, behalve de vier met (nodig). Weglaten = dat onderdeel verdwijnt netjes.
Vul alleen in wat het bedrijf zelf zegt of laat zien. Nooit reviews, jaartallen, garanties of duur verzinnen.

ALGEMEEN
  naam (nodig)            volledige bedrijfsnaam
  plaats (nodig)          staat in de paginatitel en, zonder logo, onder de naam
  kortNaam                kortere naam voor bij het logo in de menubalk
  vak                     standaard "Aannemer"; bijv. "Verbouwbedrijf"
  titelExtra              eigen paginatitel in plaats van "vak in plaats"
  logo                    pad naar logo. Weglaten = nette tekstvariant met naam en vak
  logoVorm                "icoon" (beeldmerk, naam komt ernaast) of "breed" (naam zit al in het logo)
  logoMetNaam             true/false om dat zelf te bepalen
  logoHoogte              hoogte in px, standaard 44
  logoWit                 lichte versie voor de donkere onderkant; bestandsnaam moet "wit" bevatten
  kleuren                 { accent, brand } als #rrggbb. accent = knoppen en maatlijnen; tekst erop wordt vanzelf
                          licht of donker. brand = donkere vlakken, moet donker genoeg zijn voor witte tekst
  ctaTekst, navCta        tekst van de offerteknoppen
  voetTekst, adres (tekst of lijst), kvk

BEREIKBAAR (telefoon of email is nodig)
  telefoon                zoals het op de site staat
  telefoonIntl            "31612345678". Alleen bij een 06-nummer verschijnt WhatsApp
  whatsapp: false         06 wel bellen, geen WhatsApp
  telBel                  nummer voor de belknop bij een vast nummer, bijv. "+31791234567"
  telefoon2, email, waTekst, waContact

HERO (bovenkant)
  titel (nodig)           maximaal ongeveer 8 woorden
  tekst                   een of twee zinnen
  foto                    liefst 1600 px of breder; ontbreekt hij, dan de eerste projectfoto
  fotoPos, fotoPosMobiel  uitsnede, bijv. "50% 30%"; fotoMobiel = andere foto op telefoon; fotoAlt
  foto2, foto2Pos, foto2Alt   tweede foto rechts (alleen computer), liefst staand en van het werk zelf.
                          Zonder foto2 komt de tekst links en de foto rechts: beste keuze bij foto's onder 1400 px
  project: { label, sub } bijschrift op de maatlijn onder de foto
  punten                  korte feiten in de strook eronder
  google (los veld): { score, aantal }   alleen echt; wordt pas getoond vanaf 4,5

PROJECTEN               { titel, tekst, items, losTitel, los }
  items[]                 { naam, tekst, plaats, duur, jaar, feiten: [{ label, tekst }], foto of fotos }
    fotos[]               { foto, fase, pos, alt } op volgorde van de bouw. De LAATSTE is het eindresultaat en staat
                          eerst in beeld. Twee tot vier fases werkt het best. Een foto kan ook: foto: "img/x.jpg"
    Zonder tekst, duur of tweede foto schuift een project vanzelf door naar het fotoraster.
    Is de foto smaller dan 1500 px, dan komt het grote project vanzelf naast de tekst te staan.
  los[]                   { foto, label, sub, alt } of alleen "img/x.jpg"; maximaal 9, liggend en staand door elkaar mag

DIENSTEN                { titel, tekst, foto, fotoAlt, fotoPos, items: [{ naam, tekst, kort }] }
                          kort = kortere naam voor de keuzes in het formulier
WERKWIJZE               { titel, tekst, foto, fotoAlt, fotoPos, stappen: [{ naam, tekst, duur }] }   4 stappen is ideaal, 3 tot 6 kan
OVER                    { titel, tekst (tekst of lijst), foto, fotoAlt, fotoPos, naam, rol, navNaam }
keurmerken[]            { naam, logo, sub } staat in het blok Over (bijv. BouwGarant, VCA, erkend leerbedrijf)
REVIEWS                 { titel, tekst, items: [{ tekst, naam, plaats, sterren, noot }] }   maximaal 4, de eerste staat groot
faq[]                   { v, a }     faqTitel = andere kop
WERKGEBIED              { titel, tekst, plaatsen }
CONTACT                 { titel, tekst, voorbeeld, belofte, knop, onderwerpen }   onderwerpen = eigen keuzes in het formulier
openingstijden          tekst of lijst, staat bij contact
------------------------------------------------------------------------------------------------ */
